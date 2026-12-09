// HARI 3 (utama) – Kuiz 5 soalan, 3 saat setiap soalan
import { ep, hook, mcq, rows, cta, MUSIC, NOW, RED } from './wk1lib.js';
const Q = [
  ['Berapakah jumlah kerusi yang dipertandingkan dalam PRU 1955?', ['77', '52', '100', '131'], 1, 'Jawapannya: B! Lima puluh dua kerusi.'],
  ['Berapakah bilangan memorandum yang diterima Suruhanjaya Reid?', ['118', '77', '100', '131'], 3, 'Jawapannya: D! Seratus tiga puluh satu memorandum.'],
  ['Communities Liaison Committee (CLC) ditubuhkan pada…', ['Januari 1949', 'Oktober 1954', 'April 1946', 'Ogos 1957'], 0, 'Jawapannya: A! Januari 1949.'],
  ['Malayan Union dilaksanakan pada…', ['31 Ogos 1957', '1 April 1948', '1 April 1946', '5 Ogos 1957'], 2, 'Jawapannya: C! Satu April 1946.'],
  ['Sistem Ahli dilaksanakan dalam tempoh…', ['1946 hingga 1948', 'April 1951 hingga Jun 1955', '1948 hingga 1951', '1955 hingga 1957'], 1, 'Jawapannya: B! April 1951 hingga Jun 1955.'],
];
const W = ['satu', 'dua', 'tiga', 'empat', 'lima'];
export default ep({
  id: 'wk1_d3', file: 'W1D3_Kuiz_5_Soalan_Kertas1', title: 'Kuiz 5 Soalan – Berapa Markah Anda?', chip: 'KUIZ KERTAS 1', sub: '5 Soalan · 3 Saat', music: MUSIC(64, 2),
  scenes: [
    hook({
      say: 'Kuiz **lima soalan**! Anda ada **tiga saat** untuk setiap soalan. Berani cuba?',
      title: 'KUIZ<br><span class="red">5 SOALAN</span>', stamp: 'TIGA SAAT SETIAP SOALAN', stampY: 1190,
      draw(S, { D }) { S.add(D.question(), { ...NOW, x: 160, y: 780, w: 190, rot: -8 }); S.add(D.star(), { ...NOW, x: 660, y: 780, w: 220, pulse: [{ at: 0, d: 0.5 }] }); },
    }),
    ...Q.map(([q, opts, ans, aSay], i) => mcq({ id: `q${i + 1}`, label: `SOALAN ${i + 1}/5`, q, opts, ans, qSay: `Soalan ${W[i]}: ${q}`, aSay, trans: i === 0 ? 'wipe' : 'paper' })),
    rows({
      id: 'markah', bg: 'grid', title: 'Berapa <span class="hl">markah</span> anda?',
      lines: ['Itu dia! Lima daripada lima? **Hebat!** Tiga atau empat? **Bagus!** Kurang daripada tiga? Ulang kaji semula, dan cuba lagi esok!'],
      items: [{ l: '5 / 5', r: 'HEBAT!', at: 0, d: 1.0 }, { l: '3–4', r: 'BAGUS', at: 0, d: 3.2 }, { l: '0–2', r: 'ULANG KAJI', at: 0, d: 5.4, rf: 48 }],
      stamp: { t: 'KOMEN MARKAH ANDA', y: 1230, at: 0, d: 7.4 },
    }),
    cta({ say: 'Tag kawan yang ambil ulang Kertas 1, dan lihat siapa dapat markah paling tinggi!', stamp: 'TAG KAWAN ANDA' }),
  ],
});
