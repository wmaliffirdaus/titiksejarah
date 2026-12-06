// Titik Sejarah – Episod Latihan Kertas 1 · Set 01 · Bahagian 1/5 (Soalan 1–8)
import { makeEpisode } from './k1lib.js';
import qs from './k1set01_data1.js';
export default makeEpisode({
  set: 1, ep: 1,
  id: 'lk1_s01_p1', file: 'LK1_Set01_Bahagian1_Soalan_01-08',
  title: 'Latihan Kertas 1 · Set 01 · Soalan 1–8',
  music: { key: 60, bpm: 100, variant: 0 },
  next: { say: 'Bahagian seterusnya: soalan sembilan hingga enam belas. Jumpa lagi!', card: 'Soalan 9–16' },
}, qs);
