// Bab 5 full chapter, version 2 ("Dua tandatangan"): script b5v2_script.js + native 16:9 drawings b5v2_draw.js.
import { SCRIPT } from './b5v2_script.js';
import { DRAW, OPT } from './b5v2_draw.js';
import { opener } from './widelib.js';
import { END } from './b4lib.js';
import e1 from './epb5_01.js';
import e2 from './epb5_02.js';
import e3 from './epb5_03.js';
import e4 from './epb5_04.js';
import e5 from './epb5_05.js';
import e6 from './epb5_06.js';
const EP = { '01': e1, '02': e2, '03': e3, '04': e4, '05': e5, '06': e6 };
const obj = (l) => (typeof l === 'string' ? { text: l } : l);
const SEC = ['BUKA', '5.1', '5.2', '5.3', '5.4', 'TUTUP'];
const YT = ['Dua tandatangan – pengenalan', ...[e2, e3, e4, e5].map((e, i) => `5.${i + 1} ${e.title}`), 'Jawapan, ulang kaji dan kuiz akhir'];
const HDR = [{ chip: 'BAB 5', sub: 'Persekutuan Tanah Melayu 1948' }, ...[e2, e3, e4, e5].map((e, i) => ({ chip: `5.${i + 1}`, sub: e.title })), { chip: 'BAB 5', sub: 'Ulang kaji' }];

const scenes = SCRIPT.map(([sec, vis, L], n) => {
  const k = SEC.indexOf(sec), first = k > 0 && k < 5 && SCRIPT[n - 1][0] !== sec;
  const chrome = { header: HDR[k], src: k > 0 && k < 5 ? `Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 5 (${sec})` : 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 5' };
  return {
    id: `s${n}`, section: k, native: true, bg: 'grid', transition: first ? 'flip' : 'paper', ...chrome, ...(OPT[n] || {}), ...(first ? { lead: 2.9 } : {}),
    lines: L.flatMap((l) => {
      if (typeof l === 'string') return [l];
      const ep = EP[l[0]], i = ep.scenes.findIndex((s) => s.id === l[1]);
      return ep.scenes[i].lines.map((x, j) => ({ ...obj(x), src: [ep.id, i, j], k: j })).filter((x) => !l[2] || l[2].includes(x.k));
    }),
    board: { name: vis, visual: vis },
    draw(S, TS) { DRAW[n](S, TS); if (first) opener(S, sec, EP['0' + (k + 1)].title); },
  };
});
scenes.push({ ...END, section: 5, minDur: 9, header: HDR[5], draw(S) { S.endCard({ cta: 'Subscribe' }); } });

export default {
  id: 'B5v2', file: 'Bab5_Persekutuan_Tanah_Melayu_1948_PENUH_16x9', title: 'Bab 5 Persekutuan Tanah Melayu 1948 – Video Penuh', landscape: true,
  header: HDR[0], sections: SEC.map((s, k) => ({ tag: s, label: YT[k], title: YT[k], yt: YT[k], header: HDR[k], music: { key: 57, bpm: 100, variant: 2, ...([e1, e2, e3, e4, e5, e6][k].music || {}) } })),
  scenes,
};
