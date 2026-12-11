// Titik Sejarah – Episod Latihan Kertas 1 · Set 02 · Bahagian 2/5 (Soalan 9–16)
import { makeEpisode } from './k1lib.js';
import qs from './k1set02_data2.js';
export default makeEpisode({
  set: 2, ep: 2, pack: true,
  id: 'lk1_s02_p2', file: 'LK1_Set02_Bahagian2_Soalan_09-16',
  title: 'Latihan Kertas 1 · Set 02 · Soalan 9–16',
  music: { key: 62, bpm: 100, variant: 1 },
  next: { say: 'Bahagian seterusnya: soalan tujuh belas hingga dua puluh empat. Jumpa lagi!', card: 'Soalan 17–24', label: 'Seterusnya · Set 02' },
}, qs);
