// Klip Set 02 – Soalan 10 (jadual MU vs PTM 1948)
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_s02_c1', file: 'SET02_Klip_Jadual_MU_vs_PTM1948', title: 'Soalan Jadual: MU vs PTM 1948', chip: 'KUIZ KERTAS 1', sub: 'Jadual MU vs PTM', music: MUSIC(64, 2),
  scenes: [
    mcq({
      id: 'q', label: 'SOALAN JADUAL', first: true, count: 4,
      q: 'Taraf <b>Malayan Union</b> = tanah jajahan.<br>Taraf <b>Persekutuan 1948</b> = X.<br>Apakah X?',
      opts: ['Negeri naungan', 'Tanah jajahan mahkota', 'Negara merdeka', 'Negeri-negeri Selat'], ans: 0,
      qSay: 'Soalan jadual! Taraf Malayan Union ialah tanah jajahan. Apakah taraf di bawah Persekutuan Tanah Melayu 1948?',
      aSay: 'Jawapannya A, negeri naungan! Kedaulatan Raja-raja Melayu dikembalikan. Malayan Union jajahan, Persekutuan naungan!',
    }),
    cta({ say: 'Betul? Komen jawapan anda! Soalan penuh Set Dua ada di video latihan.', stamp: 'SET LATIHAN 02' }),
  ],
});
