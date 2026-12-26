// Weekend practice for the Form 5 series. Kertas 1 = 8 questions from the user's own topical paper (interactive V3 cards), Kertas 2 = step-by-step answer.
import { makeT5, kad, mk1 } from './t5lib.js';
import { _v3 } from './k1v3.js';
const strip = (s) => ({ ...s, lead: s.lead ?? 0.6, lines: s.lines.map((l) => { if (typeof l === 'string') return l; const o = { ...l }; delete o.tempo; return o; }) });
export function makeK1(o, qs) {
  const h = o.hook, scenes = [h];
  qs.forEach((q, i) => {
    if (i === 4) scenes.push(mk1());
    scenes.push(strip(_v3.qScene(q, { i, n: 8 })), strip(_v3.aScene(q, { i })));
  });
  scenes.push(strip(_v3.scoreScene(qs, 1, 8)));
  const e = makeT5({ ...o, id: `k5_1_${o.n}`, file: `T5_K1_${o.n}_${o.slug}`, title: `T5 Kertas 1 #${+o.n}`, chip: `T5 KERTAS 1 • #${+o.n}`, sub: o.sub, badge: ['KERTAS', '1'], src: 'Sumber: Set Latihan Titik Sejarah · Buku Teks Sejarah Tingkatan 5 KSSM', close: o.close || ['b2a', 'fk'], voice: { tempo: 1.05 }, scenes });
  e.k1 = qs; return e;
}
export const makeK2 = (o) => makeT5({ ...o, id: `k5_2_${o.n}`, file: `T5_K2_${o.n}_${o.slug}`, title: `T5 Kertas 2 #${+o.n}`, chip: `T5 KERTAS 2 • #${+o.n}`, badge: ['KERTAS', '2'], src: 'Sumber: Set Latihan Titik Sejarah · Buku Teks Sejarah Tingkatan 5 KSSM', close: o.close || ['b3a', 'fk'], voice: { tempo: 1.1 } });
