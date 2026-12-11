// Titik Sejarah – Episod Latihan Kertas 1 · Set 02 · Bahagian 3/5 (Soalan 17–24)
import { makeEpisode } from './k1lib.js';
import qs from './k1set02_data3.js';
export default makeEpisode({
  set: 2, ep: 3, pack: true,
  id: 'lk1_s02_p3', file: 'LK1_Set02_Bahagian3_Soalan_17-24',
  title: 'Latihan Kertas 1 · Set 02 · Soalan 17–24',
  music: { key: 62, bpm: 100, variant: 2 },
  next: { say: 'Bahagian seterusnya: soalan dua puluh lima hingga tiga puluh dua. Jumpa lagi!', card: 'Soalan 25–32', label: 'Seterusnya · Set 02' },
}, qs);
