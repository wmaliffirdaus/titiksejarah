// Titik Sejarah – Episod Latihan Kertas 1 · Set 01 · Bahagian 5/5 (Soalan 33–40)
import { makeEpisode } from './k1lib.js';
import qs from './k1set01_data5.js';
export default makeEpisode({
  set: 1, ep: 5, pack: true,
  id: 'lk1_s01_p5', file: 'LK1_Set01_Bahagian5_Soalan_33-40',
  title: 'Latihan Kertas 1 · Set 01 · Soalan 33–40',
  music: { key: 60, bpm: 100, variant: 1 },
  next: { say: 'Itu dia, Set 01 selesai! Tonton semula bahagian satu hingga empat, dan nantikan Set 02. Jumpa lagi!', card: 'Set 02 · Soalan 1–8', label: 'Akan datang' },
}, qs);
