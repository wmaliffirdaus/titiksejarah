// Semakan data Latihan Kertas 1 (format v3) sebelum TTS. Guna: node engine/k1lint.mjs s04_p4 s04_p5 ... [--keys fail.json]
// Semak: kunci = skema, sebutan "Jawapannya X", tanda I–IV, kronologi, pangkah, doodle, muat susun atur, bilangan aksara.
import fs from 'node:fs';
import { D } from './doodles.js';
import { _layout3 } from '../episodes/k1v3.js';
const args = process.argv.slice(2), ki = args.indexOf('--keys');
const keys = ki >= 0 ? JSON.parse(fs.readFileSync(args[ki + 1], 'utf8')) : null;
const L = 'ABCD', ROM = ['I', 'II', 'III', 'IV'], NUM = ['satu', 'dua', 'tiga', 'empat'];
let bad = 0, total = 0;
for (const id of args.filter((a, i) => /^s\d+_p\d+$/.test(a))) {
  const [, s, p] = id.match(/^s(\d+)_p(\d+)$/);
  const qs = (await import(`../episodes/k1set${s}_data${p}.js`)).default, ep = (await import(`../episodes/eplk1_${id}.js`)).default;
  const err = (n, m) => { bad++; console.log(`  ✗ ${id} S${n}: ${m}`); };
  if (qs.length !== 8) err('-', `ada ${qs.length} soalan`);
  qs.forEach((q, i) => {
    if (q.n !== (p - 1) * 8 + i + 1) err(q.n, 'nombor soalan tidak berturutan');
    if (keys && keys[s]?.[q.n - 1] !== L[q.ans]) err(q.n, `kunci ${L[q.ans]} ≠ skema ${keys[s]?.[q.n - 1]}`);
    const a = q.say.a, all = a.map((l) => l.t).join(' ');
    if (!a[0].t.startsWith(`Jawapannya ${L[q.ans]}!`)) err(q.n, `sebutan: ${a[0].t}`);
    const cr = a.flatMap((l) => l.cross || []).sort().join(), want = [0, 1, 2, 3].filter((x) => x !== q.ans).join();
    if (cr !== want) err(q.n, `cross ${cr} ≠ ${want}`);
    if (q.trap === q.ans) err(q.n, 'trap = jawapan');
    if (!a.at(-1).tip) err(q.n, 'tiada tip di hujung');
    if (!D[q.dd]) err(q.n, `doodle ${q.dd} tiada`);
    if (q.opts.length !== 4) err(q.n, 'bukan 4 pilihan');
    if (q.pre && q.pre[0][0] === 'I') {
      const o = q.opts[q.ans].replace(' dan ', ', ').split(', ');
      ROM.forEach((r, k) => { if (!!q.marks[k].ok !== o.includes(r)) err(q.n, `tanda ${r} tidak sepadan`); });
      const said = a[0].t.toLowerCase().replace(/^.*?! /, ''); ROM.forEach((r, k) => { if (new RegExp(`\\b${NUM[k]}\\b`).test(said) !== o.includes(r)) err(q.n, `sebutan nombor: ${said}`); });
      q.marks.forEach((m) => { if (m.at >= a.length) err(q.n, 'marks.at melebihi baris'); });
    }
    if (q.seq) {
      const o = q.seq.map((x) => x[0]).join(', ');
      if (o !== q.opts[q.ans]) err(q.n, `seq ${o} ≠ ${q.opts[q.ans]}`);
      if (!a[0].t.includes(o)) err(q.n, 'sebutan kronologi');
      if (q.seqAts.length !== 4) err(q.n, 'seqAts');
    }
    const { q: lq, a: la, max } = _layout3(q);
    if (lq.end > max) err(q.n, `kad soalan melimpah ${lq.end} > ${max}`); if (la.end > max) err(q.n, `kad jawapan melimpah ${la.end} > ${max}`);
    if (lq.cap < 0.85 || la.cap < 0.78) console.log(`  · ${id} S${q.n}: huruf kecil (soalan ${lq.cap}, jawapan ${la.cap})`);
  });
  const ans = qs.findIndex((q) => q.n === ep.hookN); if (ans > 3) err(ep.hookN, 'hook dijawab lewat');
  const ch = ep.scenes.flatMap((x) => x.lines || []).reduce((t, l) => t + (typeof l === 'string' ? l : l.say || l.text).length, 0); total += ch;
  console.log(`${id}: ${qs.map((q) => q.n + L[q.ans]).join(' ')} · ${ch} aksara`);
}
console.log(bad ? `${bad} MASALAH` : 'SEMUA LULUS', '· jumlah', total, 'aksara'); process.exit(bad ? 1 : 0);
