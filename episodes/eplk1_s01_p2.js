// Titik Sejarah – Episod Latihan Kertas 1 · Set 01 · Bahagian 2/5 (Soalan 9–16)
import { makeEpisode } from './k1lib.js';
import qs from './k1set01_data2.js';
export default makeEpisode({
  set: 1, ep: 2,
  id: 'lk1_s01_p2', file: 'LK1_Set01_Bahagian2_Soalan_09-16',
  title: 'Latihan Kertas 1 · Set 01 · Soalan 9–16',
  music: { key: 60, bpm: 100, variant: 1 },
  next: { say: 'Bahagian seterusnya: soalan tujuh belas hingga dua puluh empat. Jumpa lagi!', card: 'Soalan 17–24' },
}, qs);
