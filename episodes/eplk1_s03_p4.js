import { makeEpisodeV3, PICK } from './k1v3.js';
import qs from './k1set03_data4.js';
export default makeEpisodeV3({
  set: 3, ep: 4, id: 'lk1_s03_p4', file: 'LK1_Set03_Episod4_Soalan_25-32', title: 'Latihan Kertas 1 · Set 03 · Episod 4 · Soalan 25–32',
  hook: { n: 27, fs: 108, say: 'FELDA dengan FELCRA. Yang mana pulihkan tanah terbiar?', big: 'SIAPA <span class="red">PULIHKAN</span><br><span class="hl">TANAH TERBIAR?</span>', draw: PICK('padi', 'FELDA', 'FELCRA') },
  next: { say: 'Episod seterusnya, lapan soalan terakhir Set 3. Follow supaya tak terlepas!', card: 'Soalan 33–40', label: 'Set 03 · Episod akhir' },
  music: { key: 64, bpm: 104, variant: 1 },
}, qs);
