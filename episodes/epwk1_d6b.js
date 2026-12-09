// HARI 6 (bonus) – Teaser Set Latihan 02, soalan 1 (jawapan di video penuh)
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_d6b', file: 'W1D6b_Teaser_Set02_Soalan1', title: 'Teaser Set Latihan 02 – Soalan 1', chip: 'LATIHAN K1 • SET 02', sub: 'Soalan 1', music: MUSIC(62, 2),
  scenes: [
    mcq({
      id: 'q', label: 'SET 02 · SOALAN 1', first: true, count: 5, reveal: false,
      q: 'Undang-Undang Laut Melaka yang diusahakan oleh Nakhoda Jenal, Nakhoda Diri dan Nakhoda Sahak telah diperkenan oleh…',
      opts: ['Sultan Mahmud Shah', 'Sultan Muzaffar Shah', 'Sultan Mansur Shah', 'Sultan Alauddin Riayat Shah'], ans: 0,
      qSay: 'Soalan satu, Set Latihan Titik Sejarah kedua. Undang-Undang Laut Melaka yang diusahakan oleh Nakhoda Jenal, Nakhoda Diri dan Nakhoda Sahak, telah diperkenan oleh siapa?',
      aSay: 'Jawapan dan penerangan penuh ada dalam video latihan Set dua, bahagian satu!',
    }),
    cta({ say: 'Tonton video penuh, soalan satu hingga lapan, di profil kami. Komen jawapan anda dahulu!', stamp: 'TONTON VIDEO PENUH' }),
  ],
});
