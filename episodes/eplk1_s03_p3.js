import { makeEpisodeV3, BIG } from './k1v3.js';
import qs from './k1set03_data3.js';
export default makeEpisodeV3({
  set: 3, ep: 3, id: 'lk1_s03_p3', file: 'LK1_Set03_Episod3_Soalan_17-24', title: 'Latihan Kertas 1 · Set 03 · Episod 3 · Soalan 17–24',
  hook: { n: 24, fs: 92, say: 'Siapa orang nombor dua dalam Persekutuan? Perdana Menteri ke?', big: 'SIAPA <span class="hl">NOMBOR 2</span><br>DALAM <span class="red">PERSEKUTUAN?</span>', draw: BIG([['1','Yang di-Pertuan Agong','gold'],['?','???','red'],['3','Raja-raja']]) },
  next: { say: 'Episod seterusnya, soalan dua puluh lima hingga tiga puluh dua. Follow supaya tak terlepas!', card: 'Soalan 25–32', label: 'Set 03 · Episod 4' },
  music: { key: 57, bpm: 104, variant: 2 },
}, qs);
