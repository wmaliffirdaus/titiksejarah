// Bab 5 full chapter, version 2. DRAFT: lines are final candidates (episodes/b5v2_script.js), drawings still to be made scene by scene.
import { SCRIPT } from './b5v2_script.js';
import e1 from './epb5_01.js';
import e2 from './epb5_02.js';
import e3 from './epb5_03.js';
import e4 from './epb5_04.js';
import e5 from './epb5_05.js';
import e6 from './epb5_06.js';
const EP = { '01': e1, '02': e2, '03': e3, '04': e4, '05': e5, '06': e6 };
const obj = (l) => (typeof l === 'string' ? { text: l } : l);

export default {
  id: 'B5v2', file: '_draf_Bab5_v2', title: 'Bab 5 – Persekutuan Tanah Melayu 1948 (v2)', landscape: true, header: e1.header, src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 5',
  scenes: SCRIPT.map(([sec, vis, L], n) => ({
    id: `${sec}-${n + 1}`, native: true, bg: 'grid',
    lines: L.flatMap((l) => {
      if (typeof l === 'string') return [l];
      const ep = EP[l[0]], i = ep.scenes.findIndex((s) => s.id === l[1]);
      return ep.scenes[i].lines.map((x, k) => ({ ...obj(x), src: [ep.id, i, k], k })).filter((x) => !l[2] || l[2].includes(x.k));
    }),
    board: { name: vis },
    draw(S) { S.text(vis, { size: 'h2', x: 110, y: 300, w: 1700, at: 'start' }); },
  })),
};
