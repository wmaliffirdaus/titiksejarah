// Titik Sejarah – Episod Latihan Kertas 1: shared renderer for objective-question revision episodes.
// One question = two scenes: (Q) question card + think time, (A) reveal + elimination + exam tip.
// Question data lives in episodes/k1set01_data*.js. Brand palette only; doodle-notebook look as Chapter 1.
import { NAVY, GOLD, RED, PAPER, NOW, END } from './b4lib.js';
import { introScenes, promoScenes } from './k1promo.js';

const LET = 'ABCD';
const CWH = 0.5, CWM = 0.64;                       // avg glyph width / font-size: 'Hand' body, 'Marker' headings
const plain = (s) => String(s).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, 'x');
const nlines = (s, fs, w, cw = CWH) => Math.max(1, Math.ceil(plain(s).length * fs * cw / w));
const BOTTOM = 1345;                               // subtitles occupy y 1372–1502
const X = 50, W = 980;

const letterBadge = (l, c = NAVY, col = GOLD, sz = 58) => `<div style="flex:none;width:${sz}px;height:${sz}px;border-radius:50%;background:${c};border:4px solid ${NAVY};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${Math.round(sz * 0.55)}px;color:${col}">${l}</div>`;

// ---- option rows (shared geometry for Q and A scenes) --------------------------------------------------------
function optRows(q, fs, y0, gap, minH, badge) {
  const rows = []; let y = y0;
  q.opts.forEach((o, i) => {
    const pair = Array.isArray(o);
    const lw = pair ? Math.round(W * 0.33) : W - badge - 90 - 80, rw = pair ? Math.round(W * 0.42) : 0;
    const ln = pair ? Math.max(nlines(o[0], fs, lw), nlines(o[1], fs, rw)) : nlines(o, fs, lw);
    const h = Math.max(minH, Math.round(ln * fs * 1.28 + 22));
    rows.push({ i, y, h, fs, lw, rw, pair, badge });
    y += h + 8 + gap;
  });
  return { rows, end: y - gap };
}
const rowHtml = (q, r) => {
  const o = q.opts[r.i];
  const body = r.pair
    ? `<div class="t-body" style="font-size:${r.fs}px;width:${r.lw}px;flex:none">${o[0]}</div><div class="t-body" style="font-size:${r.fs}px;border-left:3px dashed #172C63;padding-left:16px;padding-right:78px">${o[1]}</div>`
    : `<div class="t-body" style="font-size:${r.fs}px;padding-right:78px">${o}</div>`;
  return `<div style="height:${r.h}px;display:flex;align-items:center;gap:16px">${letterBadge(LET[r.i], NAVY, GOLD, r.badge)}${body}</div>`;
};

// ---- statements (I–IV) / events (P–S) ------------------------------------------------------------------------
function extraRows(q, fs, labW) {
  let y = 0; const out = [];
  q.pre.forEach(([lab, txt], i) => {
    const ln = nlines(txt, fs, W - labW - 70);
    const h = Math.round(ln * fs * 1.25 + 14);
    out.push({ i, lab, txt, y, h }); y += h + 12;
  });
  return { rows: out, h: y, fs };
}
function tableHtml(t, fs) {
  const th = (c) => `<th style="font-family:Marker;font-size:${fs}px;background:#172C63;color:#F5C928;padding:6px 14px;text-align:left;font-weight:400">${c}</th>`;
  const td = (c, last) => `<td class="t-body" style="font-size:${fs}px;padding:6px 14px;border-top:2px solid #172C63;${last ? '' : 'border-right:2px dashed #172C63;'}">${c}</td>`;
  return `<table style="width:100%;border-collapse:collapse;table-layout:fixed"><tr>${t.head.map(th).join('')}</tr>${t.rows.map((r) => `<tr>${r.map((c, j) => td(c, j === r.length - 1)).join('')}</tr>`).join('')}</table>`;
}
const tableH = (t, fs) => {
  const colW = (W - 44) / t.head.length - 28;
  return Math.round(fs * 1.5 + t.rows.reduce((a, r) => a + Math.max(...r.map((c) => nlines(c, fs, colW))) * fs * 1.25 + 18, 0));
};

// ---- Scene Q: stem + statements/table + options (+ countdown) -------------------------------------------------
function layoutQ(q, cap) {
  const stemFs = Math.round(46 * cap), optFs = Math.round(40 * cap), preFs = Math.round(35 * cap), tabFs = Math.round(32 * cap);
  let y = 378; const g = { cap, stemFs, optFs };
  g.stemH = Math.round(nlines(q.stem, stemFs, W - 60, CWM) * stemFs * 1.28 + 44); g.stemY = y; y += g.stemH + 20;
  if (q.pre) { g.ex = extraRows(q, preFs, 64); g.preY = y; y += g.ex.h + 8; }
  if (q.table) { g.tabFs = tabFs; g.tabH = tableH(q.table, tabFs); g.tabY = y; y += g.tabH + 22; }
  if (q.pairHead) { g.headY = y; y += 46; }
  g.og = optRows(q, optFs, y, Math.round(8 * cap), Math.round(74 * cap), Math.round(60 * cap));
  g.end = g.og.end;
  return g;
}
function qScene(q, ctx) {
  const first = ctx.first;
  let g = null;
  for (const cap of [1.4, 1.3, 1.2, 1.1, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]) { g = layoutQ(q, cap); if (g.end <= BOTTOM) break; }
  const lines = [{ ...(typeof spk(q.say.q) === 'string' ? { text: q.say.q } : spk(q.say.q)), pause: ctx.think }];
  const st = first ? { anim: 'none', at: 'start', d: -0.35 } : null;
  return {
    id: `q${q.n}`, bg: ctx.n % 2 ? 'grid' : 'dots', transition: first ? undefined : 'paper', chrome: true,
    lines,
    board: { name: `Soalan ${q.n} – kad soalan`, visual: `Kad soalan ${q.n}/40 (${q.bab}); empat pilihan A–D; jam undur 5-4-3-2-1; isyarat "pause & cuba jawab".`, doodle: 'Kad kertas koyak, bulatan huruf.', text: `SOALAN ${q.n} · ${q.stem}${q.pre ? ' · ' + q.pre.map((p) => p.join(' ')).join(' · ') : ''}${q.table ? ' · [JADUAL] ' + q.table.head.join(' | ') + ' · ' + q.table.rows.map((r) => r.join(' | ')).join(' · ') : ''} · ${q.opts.map((o, i) => LET[i] + '. ' + (Array.isArray(o) ? o.join(' — ') : o)).join(' · ')}`, anim: 'Kad soalan naik; pilihan meluncur; undur 5–1 semasa masa berfikir.' },
    draw(S, { D }) {
      const a = (anim, d, extra = {}) => (st ? { ...st, ...extra } : { anim, at: 0, d, ...extra });
      S.add(`<span class="pill" style="font-size:38px">SOALAN ${q.n}/40</span>`, { ...a('pop', -0.3), x: 50, y: 288, w: 400 });
      S.add(`<span class="pill" style="font-size:27px;background:#FFFDF7">⏸ PAUSE &amp; CUBA JAWAB</span>`, { ...a('pop', 0.1), x: 470, y: 298, w: 420 });
      S.card(`<div class="t-h3" style="font-size:${g.stemFs}px;line-height:1.28">${q.stem}</div>`, { tear: true, ...a('slideU', 0.1), x: 50, y: g.stemY, w: W });
      if (q.pre) g.ex.rows.forEach((r) => S.card(`<div style="display:flex;align-items:center;gap:16px;min-height:${r.h}px">${letterBadge(r.lab, RED, PAPER, 56)}<div class="t-body" style="font-size:${g.ex.fs}px">${r.txt}</div></div>`, { notape: true, pad: '2px 18px', ...a('slideL', 0.3 + r.i * 0.15, { sfx: false }), x: 50, y: g.preY + r.y, w: W }));
      if (q.table) S.card(tableHtml(q.table, g.tabFs), { notape: true, pad: '0', ...a('slideU', 0.3), x: 50, y: g.tabY, w: W });
      if (q.pairHead) S.text(q.pairHead, { size: 'label', ...a('fade', 0.4), x: 50, y: g.headY, w: W, style: 'font-size:34px' });
      g.og.rows.forEach((r) => S.card(rowHtml(q, r), { notape: true, pad: '0 20px', ...a('slideR', 0.6 + r.i * 0.25, { sfx: first ? false : (r.i ? false : 'swish') }), x: X, y: r.y, w: W }));
      ['5', '4', '3', '2', '1'].forEach((c, i) => S.add(`<div style="width:120px;height:120px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:70px;color:#172C63">${c}</div>`, { anim: 'pop', x: 905, y: 262, w: 120, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
    },
  };
}

// ---- Scene A: reveal + elimination + why + tip ----------------------------------------------------------------
function layoutA(q, cap, tipLine) {
  const optFs = Math.round(33 * cap), exFs = Math.round(31 * cap), whyFs = Math.round(34 * cap), tipFs = Math.round(32 * cap);
  const g = { cap, optFs, whyFs, tipFs }; let y = 300;
  g.top = y; y += 72; g.label = y; y += 48;
  if (q.seq) { g.seq = y; g.seqH = Math.round(190 * cap); y += g.seqH + 14; }
  else if (q.pre) { g.ex = extraRows(q, exFs, 56); g.pre = y; y += g.ex.h + 4; }
  else if (q.table) { g.tabFs = Math.round(28 * cap); g.tab = y; y += tableH(q.table, g.tabFs) + 14; }
  g.og = optRows(q, optFs, y, 4, Math.round(60 * cap), Math.round(50 * cap)); y = g.og.end + 16;
  g.why = y; g.whyH = Math.round(nlines(q.why, whyFs, W - 190) * whyFs * 1.28 + 28); y += g.whyH + 14;
  g.tip = y; g.tipH = Math.round(nlines(q.tip, tipFs, W - 200) * tipFs * 1.28 + 34); y += g.tipH;
  g.end = y;
  return g;
}
// spoken forms for names with apostrophes (screen/subtitles keep the textbook spelling; same word count -> word-synced captions)
const PHON = [[/P'an-p'an/g, 'Pan-pan'], [/Chih-t'u/g, 'Chi-tu'], [/Mu'adzam/g, 'Muadzam']];
const spk = (t) => { let o = t; for (const [re, r] of PHON) o = o.replace(re, r); return o === t ? t : { text: t, say: o }; };
function aScene(q, ctx) {
  const lns = q.say.a;
  const tipLine = Math.max(0, lns.findIndex((l) => l.tip));
  let g = null;
  for (const cap of [1.35, 1.25, 1.15, 1.05, 1.0, 0.92, 0.85, 0.78, 0.72, 0.66]) { g = layoutA(q, cap, tipLine); if (g.end <= BOTTOM) break; }
  return {
    id: `a${q.n}`, bg: ctx.n % 2 ? 'dots' : 'grid', transition: 'flip', chrome: true,
    lines: lns.map((l) => spk(l.t)),
    board: { name: `Soalan ${q.n} – jawapan & penjelasan`, visual: `Pilihan ${LET[q.ans]} diserlahkan (emas + tanda semak); pilihan salah dipudarkan + pangkah mengikut penerangan; kad "kenapa" dan kad "tip SPM"; sukatan: ${q.bab}.`, doodle: q.dd ? `Doodle: ${q.dd}.` : 'Tanda semak, pangkah, mentol tip.', text: `JAWAPAN: ${LET[q.ans]} · ${plain(q.why)} · TIP: ${plain(q.tip)} · ${q.bab}`, anim: 'Jawapan diserlah pada ayat pertama; pangkah muncul serentak dengan penerangan setiap pilihan salah; kad tip di hujung.' },
    draw(S, { D }) {
      S.add(`<span class="pill" style="font-size:38px;background:#F5C928">JAWAPAN ${q.n}: <span style="color:#C93436">${LET[q.ans]}</span></span>`, { anim: 'pop', x: 50, y: g.top, w: 470, at: 0, d: 0.1 });
      S.add(`<span class="pill" style="font-size:27px;background:#FFFDF7">Aras: ${q.level}</span>`, { anim: 'pop', x: 545, y: g.top + 10, w: 300, at: 0, d: 0.4, sfx: false });
      if (q.dd && D[q.dd]) S.add(D[q.dd](), { anim: 'pop', x: 880, y: g.top - 20, w: 130, at: 0, d: 0.5, sfx: false });
      S.text(q.bab, { size: 'label', x: 50, y: g.label, w: W, at: 0, d: 0.3, anim: 'fade', style: 'font-size:30px;white-space:nowrap' });
      if (q.seq) {
        const n = q.seq.length, cw = Math.floor((W - (n - 1) * 40) / n);
        q.seq.forEach(([lab, txt, dt], i) => {
          S.card(`<div style="text-align:center"><div style="display:flex;justify-content:center">${letterBadge(lab, i === 0 || i === n - 1 ? RED : NAVY, PAPER, 56)}</div><div class="t-body" style="font-size:${Math.round(25 * g.cap)}px;line-height:1.1;margin-top:6px">${txt}</div><div class="t-label red" style="font-size:${Math.round(27 * g.cap)}px;margin-top:4px">${dt || ''}</div></div>`, { notape: true, pad: '10px 4px', anim: 'pop', x: 50 + i * (cw + 40), y: g.seq, w: cw, at: q.seqAt ?? 1, d: 0.15 + i * 0.9, sfx: i ? false : 'pop' });
          if (i) S.add('<div class="t-h3" style="color:#C93436;font-size:44px">➜</div>', { anim: 'pop', x: 50 + i * (cw + 40) - 38, y: g.seq + g.seqH / 2 - 26, w: 40, at: q.seqAt ?? 1, d: 0.15 + i * 0.9, sfx: false });
        });
      } else if (q.pre) {
        g.ex.rows.forEach((r) => {
          const mk = (q.marks || [])[r.i];
          S.card(`<div style="display:flex;align-items:center;gap:14px;min-height:${r.h}px">${letterBadge(r.lab, RED, PAPER, 50)}<div class="t-body" style="font-size:${g.ex.fs}px;flex:1">${r.txt}</div><div style="width:58px;flex:none"></div></div>`, { notape: true, pad: '2px 14px', anim: 'none', x: 50, y: g.pre + r.y, w: W, at: 'start', d: -0.35 });
          if (mk) S.add(mk.ok ? D.check() : D.cross(), { anim: 'pop', x: 50 + W - 82, y: g.pre + r.y + Math.max(0, (r.h - 54) / 2), w: 54, at: mk.at, d: mk.d ?? 0.2, sfx: mk.ok ? 'ding' : false });
        });
      } else if (q.table) S.card(tableHtml(q.table, g.tabFs), { notape: true, pad: '0', anim: 'none', x: 50, y: g.tab, w: W, at: 'start', d: -0.35 });
      g.og.rows.forEach((r) => {
        S.card(rowHtml(q, r), { notape: true, pad: '0 20px', anim: 'none', x: X, y: r.y, w: W, at: 'start', d: -0.35 });
        if (r.i === q.ans) {
          S.add(`<div style="width:100%;height:100%;border:9px solid #F5C928;border-radius:24px;background:rgba(245,201,40,.28);box-sizing:border-box"></div>`, { anim: 'pop', x: X - 4, y: r.y - 3, w: W + 8, h: r.h + 14, at: 0, d: 0.25, sfx: 'ding' });
          S.add(D.check(), { anim: 'pop', x: X + W - 84, y: r.y + (r.h - 58) / 2, w: 60, at: 0, d: 0.45, sfx: false });
        } else {
          const li = lns.findIndex((l) => (l.cross || []).includes(r.i));
          const at = li < 0 ? Math.max(1, lns.length - 2) : li;
          S.add(`<div style="width:100%;height:100%;background:rgba(243,235,221,.82);border-radius:22px"></div>`, { anim: 'fade', x: X, y: r.y, w: W, h: r.h + 8, at, d: 0.15, sfx: false });
          S.add(D.cross(), { anim: 'stamp', x: X + W - 82, y: r.y + (r.h - 56) / 2, w: 56, at, d: 0.25, sfx: false });
        }
      });
      S.card(`<div style="display:flex;align-items:center;gap:14px"><div class="t-h3" style="color:#C93436;font-size:${Math.round(32 * g.cap)}px;flex:none">KENAPA?</div><div class="t-body" style="font-size:${g.whyFs}px">${q.why}</div></div>`, { color: 'gold', notape: true, pad: '12px 20px', anim: 'slideL', x: 50, y: g.why, w: W, at: 0, d: 1.0 });
      S.card(`<div style="display:flex;align-items:center;gap:16px"><div style="width:70px;flex:none">${D.bulb()}</div><div><div class="t-label red" style="font-size:${Math.round(28 * g.cap)}px">TIP SPM</div><div class="t-body" style="font-size:${g.tipFs}px">${q.tip}</div></div></div>`, { notape: true, pad: '10px 20px', anim: 'slideU', x: 50, y: g.tip, w: W, at: tipLine, d: 0.3 });
    },
  };
}

// ---- Part wrapper ------------------------------------------------------------------------------------------
export function makeEpisode(meta, qs) {
  const a = qs[0].n, b = qs[qs.length - 1].n;
  const scenes = [];
  const withIntro = meta.set != null;
  if (withIntro) scenes.push(...introScenes({ set: meta.set, ep: meta.ep, a, b, pack: !!meta.pack }));
  qs.forEach((q, i) => {
    const ctx = { first: i === 0 && !withIntro, n: q.n, think: 6.2 };
    const s1 = qScene(q, ctx);
    if (i === 0 && withIntro) s1.transition = 'wipe';
    scenes.push(s1, aScene(q, ctx));
  });
  const keyRow = qs.map((q) => `<span class="tw" style="font-size:34px">${q.n}</span> <b class="red" style="font-size:40px">${LET[q.ans]}</b>`);
  scenes.push({
    id: 'kunci', bg: 'grid', transition: 'paper',
    lines: [`Itu dia soalan ${a} hingga ${b}! Semak kunci jawapan anda, dan **komen markah** anda!`],
    board: { name: 'Kunci jawapan bahagian ini', visual: 'Grid kad nombor soalan + huruf jawapan; cop "BERAPA MARKAH?".', doodle: 'Kad, cop.', text: `KUNCI: ${qs.map((q) => q.n + LET[q.ans]).join(' · ')}`, anim: 'Kad pop satu demi satu; cop dihentak.' },
    draw(S, { D }) {
      S.text(`Kunci <span class="hl">Soalan ${a}–${b}</span>`, { size: 'h2', x: 50, y: 300, w: W, align: 'center', at: 0, d: -0.2 });
      qs.forEach((q, i) => S.card(`<div style="text-align:center"><div class="t-label" style="font-size:34px">Soalan ${q.n}</div><div class="t-big" style="font-size:96px;color:#C93436;line-height:1">${LET[q.ans]}</div></div>`, { notape: true, pad: '10px 6px', color: i % 3 === 0 ? 'gold' : '', anim: 'pop', x: 50 + (i % 4) * 250, y: 420 + Math.floor(i / 4) * 250, w: 230, at: 0, d: 1.0 + i * 0.35, sfx: i % 2 ? false : 'pop' }));
      S.stamp('BERAPA MARKAH ANDA?', { x: 90, y: 960, w: 900, at: 0, d: 4.2, fs: 62, style: 'text-align:center;white-space:nowrap' });
    },
  });
  if (meta.next) scenes.push({
    id: 'seterusnya', bg: 'grid', transition: 'zoom', tail: 0.8,
    lines: [meta.next.say],
    board: { name: 'Bahagian seterusnya', visual: 'Maskot rasmi dan kad bahagian seterusnya.', doodle: 'Pelekat maskot, anak panah.', text: meta.next.card, anim: 'Maskot pop; kad pop.' },
    draw(S) {
      S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
      S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
      S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
      S.card(`<div class="t-label red">${meta.next.label || 'Seterusnya · Set 01'}</div><div class="t-h3">${meta.next.card}</div>`, { x: 500, y: 920, w: 500, at: 0, d: 0.9 });
    },
  });
  if (withIntro) scenes.push(...promoScenes({ v2: !!meta.pack }));
  scenes.push(END);
  return {
    id: meta.id, file: meta.file, title: meta.title,
    header: { chip: `LATIHAN K1 • SET 0${meta.set || 1}`, sub: `Soalan ${a}–${b}` },
    src: 'Sumber: Set Latihan Titik Sejarah · Buku Teks KSSM',
    music: meta.music || { key: 60, bpm: 100, variant: 0 },
    scenes,
  };
}

export const _layout = { layoutQ, layoutA, BOTTOM };
export const _kit = { LET, X, W, BOTTOM, plain, nlines, letterBadge, optRows, rowHtml, extraRows, tableHtml, tableH, spk };
