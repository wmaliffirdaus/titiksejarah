// Titik Sejarah – Episod Latihan Kertas 1 · Set 01 · Bahagian 3/5 (Soalan 17–24)
import { makeEpisode } from './k1lib.js';
import qs from './k1set01_data3.js';
export default makeEpisode({
  set: 1, ep: 3, pack: true,
  id: 'lk1_s01_p3', file: 'LK1_Set01_Bahagian3_Soalan_17-24',
  title: 'Latihan Kertas 1 · Set 01 · Soalan 17–24',
  music: { key: 60, bpm: 100, variant: 2 },
  next: { say: 'Bahagian seterusnya: soalan dua puluh lima hingga tiga puluh dua. Jumpa lagi!', card: 'Soalan 25–32' },
}, qs);
