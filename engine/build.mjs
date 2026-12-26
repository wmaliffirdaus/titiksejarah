#!/usr/bin/env node
// Titik Sejarah – build pipeline: script -> TTS -> timeline -> audio -> frames -> MP4 + SRT + storyboard.
// Usage:
//   node engine/build.mjs all                 build all six episodes
//   node engine/build.mjs 01 03               build selected episodes
//   node engine/build.mjs 02 --stills 5,20    only render PNG stills at given seconds (design check)
//   options: --workers 3  --fps 30  --docs (only regenerate SRT/storyboards, needs prior TTS cache)
//            --check-tts (count cached vs new voice lines and estimated credits, then stop: no API call, no render)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(ROOT, 'build');
const OUT = path.join(ROOT, 'output');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const flag = (name) => args.includes('--' + name);
const FPS = Number(opt('fps', 30));
const WORKERS = Number(opt('workers', 3));
const AF = 'loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.80:level=false:attack=3:release=60';
const ENGINE = process.env.TS_TTS || (fs.existsSync('/usr/share/mbrola/ma1/ma1') ? 'mbrola' : 'espeak');
const ALL = ['01', '02', '03', '04', '05', '06'];
const SILENT = ENGINE === 'silent';
// Rough spoken length of a Malay line: ~6.3 syllables/s (calibrated on the stored Asyraf lines of EP3 short-form, 1.1x tempo) plus short punctuation pauses.
const estSpeech = (say) => {
  const p = say.replace(/\*\*|~~/g, '').toLowerCase();
  const syl = (p.match(/[aeiou]/g) || []).length - (p.match(/(ai|au|oi)\b/g) || []).length;
  return Math.max(0.6, syl / 6.3 + 0.22 * (p.match(/[,.!?…]/g) || []).length);
};
let eps = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!eps.length || eps.includes('all')) eps = ALL;

// Pronunciation fixes applied to the spoken text only (subtitles keep correct spelling).
const SAY = [
  [/Westphalia/g, 'Westfalia'], [/\bOc Eo\b/g, 'Ok Eo'], [/\bMy Son\b/g, 'Mi Son'], [/Bab 1\b/g, 'Bab satu'],
  [/\bM\b/g, 'Masihi'], [/\bSM\b/g, 'Sebelum Masihi'],
  [/49\.3 peratus/g, 'empat puluh sembilan perpuluhan tiga peratus'], [/17\.1 peratus/g, 'tujuh belas perpuluhan satu peratus'], [/\b7\.2 peratus/g, 'tujuh perpuluhan dua peratus'], [/Tun Dr\. Mahathir/g, 'Tun Doktor Mahathir'], [/P'an-p'an/g, 'Pan-pan'], [/Chih-t'u/g, 'Chi-tu'], [/\b3K\b/g, 'tiga K'], [/\*\*Dr\. Jemilah/g, '**Doktor Jemilah'], [/\bIMT-GT\b/g, 'I M T, G T'], [/\bMSPO\b/g, 'M S P O'],
];
const plain = (s) => s.replace(/\*\*|~~/g, '').replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1$2');
// Spoken text keeps **keyword** markup (the mbrola engine stresses keywords; other engines strip it).
const toSay = (s) => { let x = s.replace(/~~/g, ''); for (const [a, b] of SAY) x = x.replace(a, b); return x; };

function serve() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const srv = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}

function run(cmd, a, input) {
  return execFileSync(cmd, a, { input, maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'inherit'] }).toString();
}

function splitSubs(text, start, end, maxLen = 62) {
  const words = text.split(/\s+/).filter(Boolean);
  const segs = [];
  let cur = [];
  const len = (arr) => plain(arr.join(' ')).length;
  for (const w of words) {
    if (cur.length && len([...cur, w]) > maxLen) { segs.push(cur); cur = []; }
    cur.push(w);
    if (/[.!?]$/.test(w) && len(cur) > maxLen * 0.55) { segs.push(cur); cur = []; }
  }
  if (cur.length) segs.push(cur);
  // balance a very short tail
  if (segs.length > 1 && len(segs[segs.length - 1]) < 14) { const t = segs.pop(); segs[segs.length - 1].push(...t); }
  // keep **highlight** pairs balanced per segment
  let open = false;
  const texts = segs.map((sg) => {
    let s = sg.join(' ');
    if (open) s = '**' + s;
    const n = (s.match(/\*\*/g) || []).length;
    if (n % 2 === 1) { s += '**'; open = true; } else open = false;
    if (open && n % 2 === 0) open = false;
    return s.replace(/~~/g, '');
  });
  const total = texts.reduce((a, s) => a + plain(s).length, 0);
  let t = start;
  return texts.map((s) => { const d = ((end - start) * plain(s).length) / total; const o = { start: t, end: t + d, text: s }; t += d; return o; });
}

// Word-synced caption chunks (1–2 words, TikTok style). Keywords wrapped in **…** are flagged.
function captionChunks(text, say, words, start, end) {
  const disp = text.split(/\s+/).filter(Boolean);
  const sayN = say.split(/\s+/).filter(Boolean).length; // same token count => use exact word times
  let times;
  if (words && words.length === disp.length && sayN === disp.length && words.every((w) => w != null)) {
    times = words.map((w) => start + w);
  } else {
    const L = disp.map((w) => Math.max(2, plain(w).length));
    const tot = L.reduce((a, b) => a + b, 0);
    let acc = 0;
    times = L.map((l) => { const t = start + ((end - start) * acc) / tot; acc += l; return t; });
  }
  let kw = false;
  const toks = disp.map((w, i) => {
    let k = kw;
    const n = (w.match(/\*\*/g) || []).length;
    if (w.startsWith('**')) k = true;
    if (n % 2 === 1) kw = !kw;
    return { w: w.replace(/\*\*|~~/g, '').replace(/^\*|\*(?=[.,!?:;]*$)/g, ''), k: k || (n === 2), t: times[i] };
  });
  const chunks = [];
  let cur = [];
  const flush = () => { if (cur.length) chunks.push(cur); cur = []; };
  for (const tk of toks) {
    const len = cur.reduce((a, c) => a + c.w.length + 1, 0) + tk.w.length;
    if (cur.length && (cur.length >= 2 || len > 15)) flush();
    cur.push(tk);
    if (/[.,!?:;]$/.test(tk.w)) flush();
  }
  flush();
  return chunks.map((c, i) => ({
    start: c[0].t, end: i + 1 < chunks.length ? chunks[i + 1][0].t : end + 0.12,
    html: c.map((x) => (x.k ? `<b>${x.w}</b>` : x.w)).join(' '),
  }));
}

// layout check run in the page on a still: text that leaves its box or the picture area, and text hidden behind another element
function layoutLint() {
  const out = [], H = window.innerHeight, W = window.innerWidth, land = W > H, bottom = land ? 888 : 1920;
  for (const el of document.querySelectorAll('.scene .el')) {
    const sc = el.closest('.scene');
    if (sc.style.display === 'none' || !el.offsetWidth || parseFloat(getComputedStyle(el).opacity) < 0.7 || getComputedStyle(el).visibility === 'hidden') continue;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, t = n.textContent.trim(); if (!t || n.parentElement.tagName === 'STYLE') continue;
      const r = document.createRange(); r.selectNodeContents(n);
      const svg = n.parentElement.closest('svg');
      const b = svg ? n.parentElement.getBoundingClientRect() : r.getBoundingClientRect(); if (!b.width) continue;
      const tag = `"${t.slice(0, 40)}"`;
      if (b.left < 8 || b.right > W - 8) out.push(`${tag} leaves the screen (x ${Math.round(b.left)}-${Math.round(b.right)})`);
      if (land && b.bottom > bottom && !sc.querySelector('[src*="titik-sejarah-dp"]') && getComputedStyle(sc).display !== 'none' && !el.closest('.endcard')) out.push(`${tag} reaches the caption area (y ${Math.round(b.bottom)})`);
      let a = n.parentElement;
      while (a && a !== el.parentElement && !svg) {
        const cs = getComputedStyle(a), boxed = (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.display !== 'inline') || parseFloat(cs.borderTopWidth) > 0;
        if (boxed) { const c = a.getBoundingClientRect(); if (b.right > c.right + 3 || b.left < c.left - 3 || b.bottom > c.bottom + 6 + b.height * 0.2 || b.top < c.top - 6 - b.height * 0.2) out.push(`${tag} overflows its box`); break; }
        a = a.parentElement;
      }
      if (svg) { const c = svg.getBoundingClientRect(); if (b.right > c.right + 2 || b.left < c.left - 2) out.push(`${tag} overflows its drawing`); }
      for (const q of [0.12, 0.5, 0.88]) {
        const hit = document.elementFromPoint(b.left + b.width * q, b.top + b.height * 0.5), top = hit && hit.closest('.el');
        if (!top || top === el || top.contains(el) || !sc.contains(top) || top.textContent.includes(n.textContent.trim())) continue;
        const cs = getComputedStyle(hit), svgHit = hit.ownerSVGElement && cs.fill !== 'none';
        if (svgHit || cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || (hit.childNodes.length && [...hit.childNodes].some((k) => k.nodeType === 3 && k.textContent.trim()))) { out.push(`${tag} is covered by "${(top.textContent || '').trim().slice(0, 30) || 'a drawing'}"`); break; }
      }
    }
  }
  return [...new Set(out)];
}
const srtTime = (t) => { const ms = Math.round(t * 1000); const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

const srcCache = {};
function srcItems(id) {
  if (!srcCache[id]) {
    // durable copy in voice/keys/ (build/ is not committed), else the last local build of that episode
    let f = path.join(ROOT, 'voice', 'keys', `ep${id}.json`);
    if (!fs.existsSync(f)) f = path.join(BUILD, 'ep' + id, 'tts.json');
    const j = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : null;
    // ignore a local build made with another voice engine (e.g. a TS_TTS=silent layout check): its keys are not ElevenLabs keys
    srcCache[id] = new Map(j && (!j.engine || j.engine === ENGINE) ? j.items.map((it) => [it.id, it]) : []);
  }
  return srcCache[id];
}

// TS_SCALE=2 exports the 1920x1080 stage at 3840x2160 (4K); the drawings are vectors, so they get sharper, not just bigger.
const SCALE = Number(process.env.TS_SCALE || 1);
async function buildEpisode(id, srv, browser) {
  const t0 = Date.now();
  const epFile = path.join(ROOT, 'episodes', `ep${id}.js`);
  const ep = (await import(pathToFileURL(epFile).href + '?v=' + Date.now())).default;
  const dir = path.join(BUILD, 'ep' + id);
  fs.mkdirSync(dir, { recursive: true });
  // ---- lines + TTS
  // per-episode ElevenLabs voice settings (e.g. faster, more energetic short-form delivery)
  const savedEnv = {};
  for (const [k, v] of Object.entries(ep.voice || {})) {
    const key = 'TS_ELEVEN_' + k.toUpperCase();
    savedEnv[key] = process.env[key];
    if (process.env[key] === undefined) process.env[key] = String(v);
  }
  const items = [];
  const scenes = ep.scenes.map((s) => ({ ...s, L: (s.lines || []).map((l) => (typeof l === 'string' ? { text: l } : l)) }));
  scenes.forEach((s, si) => s.L.forEach((l, li) => {
    l.say = l.say || toSay(l.text);
    l.id = `${id}-${String(si + 1).padStart(2, '0')}-${li + 1}`;   // line code used in the recording script
    const voiceTag = ENGINE === 'eleven' ? ['', process.env.TS_ELEVEN_VOICE || 'NHFTLozDZneDWyQjRGAO', process.env.TS_ELEVEN_MODEL || 'eleven_multilingual_v2', process.env.TS_ELEVEN_TAG || '', String(l.tempo || process.env.TS_ELEVEN_TEMPO || '1.10'), process.env.TS_ELEVEN_STYLE || '', process.env.TS_ELEVEN_SPEED || '', 'v2s35y35', process.env.TS_ELEVEN_STABILITY || ''].join('|') : '';
    l.key = crypto.createHash('sha1').update(ENGINE + '|' + l.say + voiceTag + (ENGINE === 'human' ? '|' + l.id : '')).digest('hex').slice(0, 16);
    // compilation scenes reuse the exact audio of their source episode (same text, same stored voice line)
    // (a line may carry its own source in mixed scenes: { text, src: ['b5_02', sceneIdx, lineIdx] })
    const ref = l.src || (s.srcEp ? [s.srcEp, s.srcIdx, li] : null);
    if (ref) {
      const src = srcItems(ref[0]).get(`${ref[0]}-${String(ref[1] + 1).padStart(2, '0')}-${ref[2] + 1}`);
      if (src && src.text === l.say) l.key = src.key;
      else console.warn(`  ! ${l.id}: no stored source line for "${l.say.slice(0, 50)}"`);
    }
    items.push({ key: l.key, text: l.say, id: l.id, tempo: l.tempo || 0 });
  }));
  // credit guard never call the paid voice API unless the user approved the spend and --allow-new-tts is given.
  // Every episode, not only compilations. eleven_multilingual_v2 costs about 0.4 credit per character (measured, build/credits.csv).
  if (ENGINE === 'eleven') {
    const missing = items.filter((it) => !fs.existsSync(path.join(BUILD, 'tts-cache', `eleven_${it.key}.wav`)) && !fs.existsSync(path.join(ROOT, 'voice', 'lines', `eleven_${it.key}.flac`)));
    const chars = missing.reduce((a, m) => a + m.text.length, 0), cost = Math.ceil(chars * 0.4);
    console.log(`  ${items.length} lines, ${items.length - missing.length} reused from cache, ${missing.length} new (${chars} characters, ~${cost} ElevenLabs credits)`);
    if (missing.length && !flag('allow-new-tts')) {
      console.error(`CREDIT GUARD: ep${id} needs ${missing.length} new lines, ~${cost} credits. Ask the user first, then rerun with --allow-new-tts.`);
      for (const m of missing) console.error(`  new: ${m.id}  ${m.text}`);
      process.exit(3);
    }
  }
  if (flag('check-tts')) { console.log(`ep${id}: check-tts only (no voice calls, no render)`); return { id, duration: 0 }; }
  // neighbouring lines as context (keeps intonation flowing across separately generated lines)
  items.forEach((it, i) => { it.prev = i ? items[i - 1].text : ''; it.next = i + 1 < items.length ? items[i + 1].text : ''; });
  const jobF = path.join(dir, 'tts.json');
  fs.writeFileSync(jobF, JSON.stringify({ engine: ENGINE, outdir: path.join(BUILD, 'tts-cache'), recordings: path.join(ROOT, 'recordings'), items }));
  // TS_TTS=silent: no voice yet (e.g. ElevenLabs credits paused). Each line gets an estimated spoken length so the
  // animation keeps the pacing of the future voiceover; no narration audio, no captions. Re-run with TS_TTS=eleven later.
  const tts = SILENT ? Object.fromEntries(items.map((it) => [it.key, { dur: estSpeech(it.text), words: null, file: null }]))
    : JSON.parse(run('python3', [path.join(ROOT, 'engine/tts.py'), jobF]));
  for (const [k, v] of Object.entries(savedEnv)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  // ---- timeline
  let t = 0;
  const tl = { episodeUrl: `/episodes/ep${id}.js`, header: ep.header, scenes: [], subs: [], caps: [] };
  const WIDE = ep.landscape || ep.format === 'wide';   // landscape: B1-style compilation; format 'wide': Bab 3 style
  const VW = WIDE ? 1920 : 1080, VH = WIDE ? 1080 : 1920;
  const narration = [];
  scenes.forEach((s, i) => {
    const start = t;
    let tt = start + (s.lead ?? (i === 0 ? 0.4 : ep.lead ?? 0.7));
    const lineStarts = [], lineEnds = [];
    for (const l of s.L) {
      const d = tts[l.key].dur;
      lineStarts.push(tt); lineEnds.push(tt + d);
      if (!SILENT) {
        narration.push({ t: tt, file: tts[l.key].file });
        tl.subs.push(...splitSubs(l.text, tt, tt + d));
        if (ep.captions !== false) tl.caps.push(...captionChunks(l.text, l.say, tts[l.key].words, tt, tt + d));
      }
      tt += d + (l.pause ?? s.gap ?? ep.gap ?? 0.36);
    }
    if (!s.L.length) { lineStarts.push(tt); lineEnds.push(tt); }
    let end = tt + (s.tail ?? ep.tail ?? 0.4);
    if (s.minDur) end = Math.max(end, start + s.minDur);
    if (s.hold) end += s.hold;
    tl.scenes.push({ id: s.id, sec: s.section ?? 0, start, end, lineStarts, lineEnds, src: s.src || ep.src || 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 1' });
    t = end;
  });
  tl.duration = t;
  fs.writeFileSync(path.join(dir, 'timeline.json'), JSON.stringify(tl, null, 1));
  // ---- browser: events (sfx) + stills/frames
  const base = `http://127.0.0.1:${srv.address().port}/engine/player.html`;
  const openPage = async (br) => {
    const page = await br.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: SCALE });
    page.on('pageerror', (e) => console.error('[page error]', e.message));
    page.on('console', (m) => { if (m.type() === 'error') console.error('[console]', m.text()); });
    await page.goto(base);
    await page.waitForFunction(() => window.__ready === true);
    await page.evaluate(async (tl) => { await window.TS.load(tl); }, tl);
    return page;
  };
  const page = await openPage(browser);
  const events = await page.evaluate(() => window.TS.events());
  // brand stings
  if (ep.introSfx !== null) events.push({ t: 0.0, sfx: ep.introSfx || 'intro' });
  const endScene = tl.scenes[tl.scenes.length - 1];
  if (ep.outroSfx !== null) events.push({ t: endScene.start + 0.1, sfx: ep.outroSfx || 'outro' });
  // compilation: brand sting at every section divider
  if (ep.sections) tl.scenes.forEach((s) => { if (s.id.startsWith('bahagian-')) events.push({ t: s.start + 0.3, sfx: 'intro' }); });
  events.sort((a, b) => a.t - b.t);

  const stills = opt('stills', null);
  if (stills) {
    const list = stills === 'lines' ? tl.scenes.flatMap((s) => [...s.lineEnds.slice(0, -1).map((x) => x - 0.05), s.end - 0.3]) : stills === 'scenes' ? tl.scenes.map((s) => s.end - 0.3) : stills.split(',').map(Number);
    fs.mkdirSync(path.join(BUILD, 'stills'), { recursive: true });
    for (const s of list) {
      await page.evaluate((x) => window.TS.seek(x), s);
      if (flag('lint')) for (const m of await page.evaluate(layoutLint)) console.log(`  LINT ${mmss(s)} scene ${tl.scenes.findIndex((c) => s < c.end)}: ${m}`);
      const f = path.join(BUILD, 'stills', `ep${id}_${s.toFixed(1).padStart(6, '0')}.jpg`);
      await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
    }
    await page.close();
    console.log(`ep${id}: stills done (${tl.duration.toFixed(1)}s total)`);
    return { id, duration: tl.duration };
  }
  await page.close();

  writeDocs(id, ep, scenes, tl, events, VW, VH);
  if (ep.sections) writeChapters(ep, tl);
  if (flag('docs')) return { id, duration: tl.duration };

  // ---- patch: re-render only some scenes of an already finished video and splice them in at keyframes (picture only: same timeline, same sound)
  const patch = opt('patch', null);
  if (patch) {
    const outF = path.join(OUT, ep.file + '.mp4'), tmp = path.join(dir, 'patch');
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    const keys = run('ffprobe', ['-v', 'error', '-select_streams', 'v', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', outF]).split('\n').map((x) => Math.round(parseFloat(x) * FPS)).filter((x) => x >= 0);
    const N = Number(run('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', outF]));
    if (Math.abs(N - Math.ceil(tl.duration * FPS)) > 2) throw new Error(`patch: timeline (${Math.ceil(tl.duration * FPS)} frames) does not match ${outF} (${N} frames)`);
    // scene numbers (0-based), widened to the nearest keyframes, overlapping ranges merged
    const R = [];
    for (const n of patch.split(',').map(Number).sort((a, b) => a - b)) {
      const s = tl.scenes[n], a = Math.max(0, ...keys.filter((k) => k <= Math.floor((s.start - 0.05) * FPS))), b = Math.min(N, ...keys.filter((k) => k >= Math.ceil((s.end + 0.75) * FPS)));
      if (R.length && a <= R[R.length - 1][1]) R[R.length - 1][1] = Math.max(b, R[R.length - 1][1]); else R.push([a, b]);
    }
    const cuts = [...new Set(R.flat())].filter((x) => x > 0 && x < N).sort((a, b) => a - b), edge = [0, ...cuts, N];
    run('ffmpeg', ['-y', '-v', 'error', '-i', outF, '-map', '0:v', '-c', 'copy', '-f', 'segment', '-segment_frames', cuts.join(','), '-reset_timestamps', '1', path.join(tmp, 'p%03d.mp4')]);
    const parts = edge.slice(0, -1).map((a, i) => ({ a, b: edge[i + 1], f: path.join(tmp, `p${String(i).padStart(3, '0')}.mp4`), redo: R.some(([x, y]) => a >= x && edge[i + 1] <= y) }));
    const todo = parts.filter((p) => p.redo);
    console.log(`  patch: ${todo.map((p) => `${mmss(p.a / FPS)}-${mmss(p.b / FPS)}`).join(', ')} (${todo.reduce((x, p) => x + p.b - p.a, 0)} of ${N} frames)`);
    await Promise.all(Array.from({ length: Math.min(WORKERS, todo.length) }, async () => {
      const br = await chromium.launch(), pg = await openPage(br);
      for (let p; (p = todo.shift());) {
        const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(process.env.TS_CRF || 20), '-pix_fmt', 'yuv420p', '-r', String(FPS), '-threads', '1', p.f], { stdio: ['pipe', 'inherit', 'inherit'] });
        const done = new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r() : j(new Error('ffmpeg ' + c)))));
        let last = null, buf = null;
        for (let f = p.a; f < p.b; f++) {
          const sig = await pg.evaluate((x) => window.TS.seek(x), f / FPS);
          if (sig !== last) { buf = await pg.screenshot({ type: 'jpeg', quality: 90 }); last = sig; }
          if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
        }
        ff.stdin.end(); await done;
      }
      await br.close();
    }));
    fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map((p) => `file '${p.f}'`).join('\n'));
    const vid = path.join(tmp, 'video.mp4'), fin = path.join(tmp, 'final.mp4');
    run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', vid]);
    run('ffmpeg', ['-y', '-v', 'error', '-i', vid, '-i', outF, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', fin]);
    const M = Number(run('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', fin]));
    if (M !== N) throw new Error(`patch: ${M} frames instead of ${N}; ${outF} left unchanged`);
    fs.renameSync(fin, outF); fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`ep${id}: patched ${outF} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    return { id, duration: tl.duration, file: outF };
  }

  // ---- audio
  const audioJob = path.join(dir, 'audio.json');
  const wav = path.join(dir, 'audio.wav');
  // compilation: each section keeps its own episode's music bed
  const musicSegments = ep.sections ? ep.sections.map((sec, k) => {
    const ss = tl.scenes.filter((s) => s.sec === k);
    return { t0: ss[0].start, t1: ss[ss.length - 1].end, ...sec.music };
  }) : undefined;
  fs.writeFileSync(audioJob, JSON.stringify({ duration: tl.duration, narration, events, out: wav, ...(ep.music || {}), sfxSet: ep.sfxSet, musicSegments }));
  run('python3', [path.join(ROOT, 'engine/audio.py'), audioJob]);
  // ---- sound: remix only, after --patch moved cues (picture copied untouched)
  if (flag('sound')) {   // check the peak afterwards: must be <= -1 dBTP (Bab 6 needed limit=0.76)
    const outF = path.join(OUT, ep.file + '.mp4'), tmpF = path.join(dir, 'sound.mp4');
    run('ffmpeg', ['-y', '-v', 'error', '-i', outF, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
      '-af', AF, '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', tmpF]);
    fs.renameSync(tmpF, outF);
    console.log(`ep${id}: new sound in ${outF} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    return { id, duration: tl.duration, file: outF };
  }

  // ---- frames (parallel workers, each its own browser process)
  const nFrames = Math.ceil(tl.duration * FPS);
  const per = Math.ceil(nFrames / WORKERS);
  const segs = [];
  await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
    const f0 = w * per, f1 = Math.min(nFrames, f0 + per);
    if (f0 >= f1) return;
    const br = await chromium.launch();
    const pg = await openPage(br);
    const seg = path.join(dir, `seg${w}.mp4`);
    segs[w] = seg;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(process.env.TS_CRF || 20), '-pix_fmt', 'yuv420p', '-r', String(FPS), '-threads', '1', seg], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r() : j(new Error('ffmpeg ' + c)))));
    let last = null, buf = null, shots = 0;
    for (let f = f0; f < f1; f++) {
      const sig = await pg.evaluate((x) => window.TS.seek(x), f / FPS);
      if (sig !== last) { buf = await pg.screenshot({ type: 'jpeg', quality: 90 }); last = sig; shots++; }
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (w === 0 && f % 300 === 0) process.stdout.write(`  ep${id} frame ${f}/${f1} (${shots} shots)\r`);
    }
    ff.stdin.end();
    await done;
    await br.close();
  }));
  const list = path.join(dir, 'segs.txt');
  fs.writeFileSync(list, segs.filter(Boolean).map((s) => `file '${s}'`).join('\n'));
  const video = path.join(dir, 'video.mp4');
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', video]);
  fs.mkdirSync(OUT, { recursive: true });
  const outF = path.join(OUT, ep.file + '.mp4');
  run('ffmpeg', ['-y', '-v', 'error', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', AF, '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outF]);
  console.log(`\nep${id}: ${outF} (${mmss(tl.duration)}) in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  return { id, duration: tl.duration, file: outF };
}

const TRANS = {
  none: 'Tiada (adegan pembuka).', paper: 'Helaian kertas baharu meluncur masuk dari kanan (paper slide).',
  flip: 'Halaman buku nota diselak ke kiri (page flip).', slideUp: 'Halaman baharu naik dari bawah (slide up).',
  zoom: 'Zoom masuk lembut dengan fade.', wipe: 'Sapuan pen penanda kuning dari kiri ke kanan (marker wipe).',
};
const SFXN = { pencil: 'lakaran pensel', scribble: 'tulisan tangan', pop: 'pop lembut', stamp: 'cop/stamp', swish: 'swish ringan', ding: 'ding penekanan', tick: 'detik jam', riser: 'riser tegang', paper: 'kertas', page: 'selak halaman', whoosh: 'whoosh', intro: 'sting jenama (pembuka)', outro: 'sting jenama (penutup)' };

function writeChapters(ep, tl) {
  const rows = [];
  ep.sections.forEach((sec, k) => {
    const ss = tl.scenes.filter((s) => s.sec === k);
    rows.push([k === 0 ? 0 : ss[0].start, sec.yt]);
    const q = ss.find((s) => s.id === 'q1');
    if (q) rows.push([q.start, `Kuiz – ${ss.filter((s) => /^q\d$/.test(s.id)).length} Soalan`]);
    const end = ss.find((s) => s.id === 'penutup' && k === ep.sections.length - 1);
    if (end) rows.push([end.start, 'Penutup']);
  });
  const txt = rows.map(([t, n]) => `${mmss(t)} ${n}`).join('\n') + '\n';
  fs.writeFileSync(path.join(OUT, ep.file + '_chapters.txt'), txt);
  console.log(txt);
}

function writeDocs(id, ep, scenes, tl, events, VW = 1080, VH = 1920) {
  fs.mkdirSync(path.dirname(path.join(OUT, 'subtitles', ep.file)), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'docs', 'storyboard'), { recursive: true });
  if (!tl.subs.length) return writeBoard(id, ep, scenes, tl, events, VW, VH);
  const srt = tl.subs.map((s, i) => `${i + 1}\n${srtTime(s.start)} --> ${srtTime(s.end)}\n${plain(s.text)}\n`).join('\n');
  fs.writeFileSync(path.join(OUT, 'subtitles', ep.file + '.srt'), srt);
  writeBoard(id, ep, scenes, tl, events, VW, VH);
}

function writeBoard(id, ep, scenes, tl, events, VW = 1080, VH = 1920) {
  let md = `# Storyboard – Episod ${id}: ${ep.title}\n\n`;
  md += `> Fail: \`output/${ep.file}.mp4\` · Tempoh sebenar: **${mmss(tl.duration)}** (${tl.duration.toFixed(1)} s) · ${VW}×${VH}, ${VW > VH ? '16:9' : '9:16'}, ${FPS} fps\n\n`;
  md += `**Muzik latar (keseluruhan episod):** ${ep.musicNote || 'Muzik pendidikan asli (marimba lembut + pad), dikecilkan (ducking) secara automatik semasa narasi.'}\n\n`;
  scenes.forEach((s, i) => {
    const st = tl.scenes[i];
    const b = s.board || {};
    const sf = [...new Set(events.filter((e) => e.t >= st.start - 0.01 && e.t < st.end).map((e) => SFXN[e.sfx] || e.sfx))];
    md += `## Adegan ${i + 1} – ${b.name || s.id}\n\n`;
    md += `| Perkara | Butiran |\n|---|---|\n`;
    md += `| Masa | ${mmss(st.start)} – ${mmss(st.end)} (${(st.end - st.start).toFixed(1)} s) |\n`;
    md += `| Narasi | ${s.L.length ? s.L.map((l) => plain(l.text)).join(' ') : '— (tiada narasi)'} |\n`;
    md += `| Visual | ${b.visual || ''} |\n`;
    md += `| Ilustrasi doodle | ${b.doodle || ''} |\n`;
    md += `| Teks & kata kunci di skrin | ${b.text || ''} |\n`;
    md += `| Animasi | ${b.anim || ''} |\n`;
    md += `| Transisi masuk | ${TRANS[s.transition || (i === 0 ? 'none' : 'paper')]} |\n`;
    md += `| Kesan bunyi | ${sf.join(', ') || '—'} |\n`;
    md += `| Muzik latar | ${b.music || 'Muzik latar diteruskan, rendah di bawah narasi.'} |\n\n`;
  });
  fs.writeFileSync(path.join(ROOT, 'docs', 'storyboard', `EP${id}_storyboard.md`), md);
}

const srv = await serve();
const browser = await chromium.launch();
const results = [];
try {
  for (const id of eps) results.push(await buildEpisode(id, srv, browser));
} finally {
  await browser.close();
  srv.close();
}
console.log(JSON.stringify(results.map((r) => ({ id: r.id, dur: mmss(r.duration) }))));
