import { makeEpisodeV3, BIG } from './k1v3.js';
import qs from './k1set03_data5.js';
export default makeEpisodeV3({
  set: 3, ep: 5, id: 'lk1_s03_p5', file: 'LK1_Set03_Episod5_Soalan_33-40', title: 'Latihan Kertas 1 · Set 03 · Episod 5 · Soalan 33–40',
  hook: { n: 36, fs: 100, say: 'Tahun 1970, hampir separuh rakyat miskin. Tahun 1990, berapa?', big: 'KADAR <span class="red">KEMISKINAN</span><br>TAHUN <span class="hl">1990?</span>', draw: BIG([['49.3%','1970'],['?','1990','red'],['7.2%','2000']]) },
  next: { say: 'Set 3 dah habis! Lepas ni, Set 4 pula. Follow supaya tak terlepas!', card: 'Set 04<br>Soalan 1–8', label: 'Set baharu!' },
  music: { key: 60, bpm: 104, variant: 0 },
}, qs);
