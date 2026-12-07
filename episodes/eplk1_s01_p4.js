// Titik Sejarah – Episod Latihan Kertas 1 · Set 01 · Bahagian 4/5 (Soalan 25–32)
import { makeEpisode } from './k1lib.js';
import qs from './k1set01_data4.js';
export default makeEpisode({
  set: 1, ep: 4, pack: true,
  id: 'lk1_s01_p4', file: 'LK1_Set01_Bahagian4_Soalan_25-32',
  title: 'Latihan Kertas 1 · Set 01 · Soalan 25–32',
  music: { key: 60, bpm: 100, variant: 0 },
  next: { say: 'Bahagian seterusnya: soalan tiga puluh tiga hingga empat puluh. Jumpa lagi!', card: 'Soalan 33–40' },
}, qs);
