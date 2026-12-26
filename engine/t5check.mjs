// Pre-publish check for Form 5 episodes (exit 1 on any problem):  node engine/t5check.mjs [--script] <id>...
// --script = before voicing/rendering (text only). Without it the MP4, cover, SRT, loudness and voice pace are checked too.
import fs from 'node:fs'; import { execFileSync, spawnSync } from 'node:child_process';
const pre = process.argv.includes('--script'), ids = process.argv.slice(2).filter((a) => a[0] !== '-');
const caps = JSON.parse(fs.readFileSync('plan/t5_captions.json', 'utf8')), prog = JSON.parse(fs.readFileSync('plan/t5_progress.json', 'utf8'));
export const TAGS = '#TitikSejarah #SejarahSPM #SPM2027 #SejarahTingkatan5';
const BAN = [[/ramalan|bocor|soalan sebenar|soalan spm sebenar/i, 'claim'], [/promosi|50 ?%|diskaun|harga asal|17\.45|7\.95|24\.95|22\.45|12\.45/i, 'old price / promo wording'], [/tingkatan 4 kssm/i, 'Form 4 source'], [/#SPM2026/, 'old hashtag'], [/lorem|TODO|undefined|NaN/, 'placeholder']];
const OKP = ['RM17.90', 'RM15.90', 'RM24.90', 'RM34.90', 'RM12.90', 'RM44.90', 'RM49.90'];
const Y = fs.existsSync('youtube/t5.json') ? JSON.parse(fs.readFileSync('youtube/t5.json')) : {}; for (const i in Y) caps[i] = Y[i].desc.replace(/\n\n#[^\n]*$/, '');
let bad = 0;
for (const id of ids) {
  const e = []; const ep = (await import(`../episodes/ep${id}.js`)).default, sc = ep.scenes, tag = (t) => sc.find((s) => s.tag === t);
  const lines = sc.flatMap((s) => s.lines.map((l) => (typeof l === 'string' ? l : l.text))), all = [ep.title, ep.src, ...lines, ...sc.map((s) => s.head || s.title || ''), caps[id] || ''].join(' \n ');
  if (!prog[id]) e.push('not in tracker');
  if (!tag('produk')) e.push('no product scene'); if (sc.at(-1).tag !== 'akhir' || !/follow|subscribe/i.test(lines.at(-1))) e.push('no follow/subscribe ending');
  for (const [r, m] of BAN) if (r.test(all) && !(Y[id] && m === 'Form 4 source')) e.push(`${m}: ${all.match(r)[0]}`);
  for (const m of all.match(/RM\d+\.\d\d/g) || []) if (!OKP.includes(m)) e.push('price ' + m);
  if (!Y[id] && !/Tingkatan 5|Set Latihan/.test(ep.src)) e.push('source line'); if (ep.sfxSet !== 'b') e.push('sound set');
  if (!caps[id]) e.push('no caption'); else if ((caps[id].match(/#/g) || []).length) e.push('hashtags belong in the script, not the caption file');
  for (const s of sc) if (s.quiz) { const Q = s.quiz, a = Q.opts[Q.ans]; if (!a || new Set(Q.opts).size !== Q.opts.length) e.push(`${s.id} options`); const say = (s.lines[1].text || '').replace(/\*/g, '').toLowerCase().replace(/^jawapannya, /, ''); if (!say.startsWith(a.toLowerCase().replace(/<[^>]+>/g, ''))) e.push(`${s.id}: spoken answer "${say.slice(0, 40)}" is not option ${'ABCD'[Q.ans]} "${a}"`); }
  let info = `${lines.join('').length} chars`;
  if (!pre) {
    const f = `output/${ep.file}.mp4`, long = Y[id]?.kind === 'long', c = long ? Y[id].cover : `output/covers/${ep.file}_cover.jpg`;
    if (!fs.existsSync(c)) e.push('no cover'); if (!fs.existsSync(`output/subtitles/${ep.file}.srt`)) e.push('no srt');
    if (!fs.existsSync(f)) e.push('no mp4');
    else {
      const p = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,codec_name,pix_fmt:format=duration,size', '-of', 'json', f])), v = p.streams.find((s) => s.codec_type === 'video'), tl = JSON.parse(fs.readFileSync(`build/ep${id}/timeline.json`));
      if (v.width !== (long ? 2560 : 1080) || v.height !== (long ? 1440 : 1920)) e.push(`size ${v.width}x${v.height}`); if (Math.abs(p.format.duration - tl.duration) > 0.6) e.push(`length ${p.format.duration} vs ${tl.duration}`);
      const r = spawnSync('ffmpeg', ['-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1e9 }).stderr, t = r.slice(r.lastIndexOf('Summary:')), I = +t.match(/I:\s+(-?[\d.]+) LUFS/)[1], P = +t.match(/Peak:\s+(-?[\d.]+) dBFS/)[1];
      if (/error|corrupt/i.test(r.slice(0, r.lastIndexOf('Summary:')).split('\n').filter((l) => !/configuration|--enable/.test(l)).join(' '))) e.push('decode errors');
      if (Math.abs(I + 14) > 1.5) e.push(`loudness ${I}`); if (P > -0.9) e.push(`peak ${P}`);
      info += ` · ${Math.floor(p.format.duration / 60)}:${String(Math.round(p.format.duration % 60)).padStart(2, '0')} · ${I} LUFS · peak ${P}`;
    }
  }
  if (e.length) bad++; console.log(`${e.length ? 'FAIL' : 'ok  '} ${id} · ${info}${e.map((x) => '\n     - ' + x).join('')}`);
}
process.exit(bad ? 1 : 0);
