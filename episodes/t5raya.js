// HOLIDAY QUIZZES (8–12 Mac 2027, Hari Raya week): 5 questions per chapter, recut from the subtopic quizzes. New voice: the hook, and questions 4–5 (new number).
import { makeT5, hook, RED, NAVY, GOLD } from './t5lib.js';
import { soalanSemula } from './t5yt.js';
import * as A from './t5art.js';
import { raja, tunku } from './v2cast.js';
const ketupat = (D) => `<svg viewBox="0 0 220 260">${D.R.path('M110 20 V60', { strokeWidth: 8 })}${D.R.poly([[110, 50], [190, 130], [110, 210], [30, 130]], { fill: '#8DB255', strokeWidth: 6 })}${[[70, 90], [110, 130], [150, 170], [150, 90], [70, 170]].map(([x, y]) => `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" transform="rotate(45 ${x} ${y})" fill="${GOLD}" stroke="${NAVY}" stroke-width="4"/>`).join('')}<path d="M96 212 L84 250 M124 212 L136 250" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/></svg>`;
const C = {
  1: ['Kedaulatan Negara', (D) => A.jalur(D), [['q5_01_01', 'q1'], ['q5_01_02', 'q2'], ['q5_01_03', 'q3'], ['q5_01_04', 'q1'], ['t5_01_uk', 'q2']], 'b2a'],
  2: ['Perlembagaan Persekutuan', (D) => A.kertas(D, '1957', RED, { seal: 1 }), [['q5_02_01', 'q1'], ['q5_02_02', 'q2'], ['q5_02_03', 'q3'], ['q5_02_04', 'q1'], ['t5_02_uk', 'q1']], 'b2b'],
  3: ['Raja dan Parlimen', (D) => raja(D), [['q5_03_01', 'q1'], ['q5_03_02', 'q2'], ['q5_03_03', 'q3'], ['q5_03_04', 'q2'], ['q5_03_05', 'q1']], 'b2a'],
  4: ['Sistem Persekutuan', (D) => A.parlimen(D), [['q5_04_01', 'q1'], ['q5_04_02', 'q2'], ['q5_04_03', 'q3'], ['q5_04_04', 'q1'], ['t5_04_uk', 'q3']], 'b2b'],
  5: ['Pembentukan Malaysia', (D) => tunku(D), [['q5_05_01', 'q1'], ['q5_05_02', 'q2'], ['q5_05_03', 'q3'], ['q5_05_04', 'q1'], ['q5_05_06', 'q2']], 'b2a'],
};
const B = {}; for (const n of [1, 2, 3, 4, 5]) {
  const E = (await import(`./t5b0${n}.js`)).default, [name, ic, qs, close] = C[n];
  B[`r5_${n}`] = makeT5({ bab: n, id: `r5_${n}`, file: `T5_Bab${n}_Kuiz_Raya`, title: `T5 Kuiz Raya Bab ${n}: ${name}`, name, sub: 'Kuiz Raya', coverSub: `Kuiz Raya: ${name}`, badge: ['KUIZ', 'RAYA'], close: [close, 'fq1'], music: { key: [60, 62, 65, 57, 60][n - 1], bpm: 108, variant: n % 3 },
    scenes: [hook({ title: `KUIZ RAYA:<br>BAB ${n}<br><span class="red">DAPAT 5/5?</span>`, ic: [ketupat, (D) => D.question(), ic], stamp: '5 SOALAN!', stampAt: [0, 'Lima'], lines: [`Kuiz Raya! **Lima** soalan, Bab ${['satu', 'dua', 'tiga', 'empat', 'lima'][n - 1]}. Boleh dapat lima per lima?`], tail: 0.25 }), ...qs.map(([e, id], i) => soalanSemula(E[e], id, i + 1, 5))] });
}
export default B;
