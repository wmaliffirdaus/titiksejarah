// Titik Sejarah – Episod Latihan Kertas 1 · Set 02 · Bahagian 4/5 (Soalan 25–32)
import { makeEpisode } from './k1lib.js';
import qs from './k1set02_data4.js';
export default makeEpisode({
  set: 2, ep: 4, pack: true,
  id: 'lk1_s02_p4', file: 'LK1_Set02_Bahagian4_Soalan_25-32',
  title: 'Latihan Kertas 1 · Set 02 · Soalan 25–32',
  music: { key: 62, bpm: 100, variant: 3 },
  next: { say: 'Bahagian seterusnya: soalan tiga puluh tiga hingga empat puluh. Jumpa lagi!', card: 'Soalan 33–40', label: 'Seterusnya · Set 02' },
}, qs);
