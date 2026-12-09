// Titik Sejarah – Episod Latihan Kertas 1 · Set 02 · Bahagian 1/5 (Soalan 1–8)
import { makeEpisode } from './k1lib.js';
import qs from './k1set02_data1.js';
export default makeEpisode({
  set: 2, ep: 1, pack: true,
  id: 'lk1_s02_p1', file: 'LK1_Set02_Bahagian1_Soalan_01-08',
  title: 'Latihan Kertas 1 · Set 02 · Soalan 1–8',
  music: { key: 62, bpm: 100, variant: 1 },
  next: { say: 'Bahagian seterusnya: soalan sembilan hingga enam belas. Jumpa lagi!', card: 'Soalan 9–16', label: 'Seterusnya · Set 02' },
}, qs);
