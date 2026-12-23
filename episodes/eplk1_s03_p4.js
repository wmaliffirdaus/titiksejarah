import { makeEpisodeV3, PICK } from './k1v3.js';
import qs from './k1set03_data4.js';
export default makeEpisodeV3({
  set: 3, ep: 4, id: 'lk1_s03_p4', file: 'LK1_Set03_Episod4_Soalan_25-32', title: 'Latihan Kertas 1 · Set 03 · Episod 4 · Soalan 25–32',
  hook: { n: 32, fs: 92, say: 'MAGERAN dipengerusikan oleh Tunku Abdul Rahman. Betul ke salah?', big: '<span class="red">MAGERAN</span><br>DIPENGERUSIKAN<br><span class="hl">TUNKU?</span>', draw: PICK('question', 'BETUL', 'SALAH') },
  next: { say: 'Episod seterusnya, lapan soalan terakhir Set 3. Follow supaya tak terlepas!', card: 'Soalan 33–40', label: 'Set 03 · Episod akhir' },
  music: { key: 64, bpm: 104, variant: 1 },
}, qs);
