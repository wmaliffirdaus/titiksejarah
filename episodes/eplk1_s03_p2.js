import { makeEpisodeV3, BIG } from './k1v3.js';
import qs from './k1set03_data2.js';
export default makeEpisodeV3({
  set: 3, ep: 2, id: 'lk1_s03_p2', file: 'LK1_Set03_Episod2_Soalan_09-16', title: 'Latihan Kertas 1 · Set 03 · Episod 2 · Soalan 9–16',
  hook: { n: 16, fs: 112, say: 'Seratus ahli majlis. Boleh cari nombor yang hilang?', big: 'CARI NOMBOR<br><span class="red">YANG HILANG!</span>', draw: BIG([['52','dipilih'],['35','dilantik'],['?','Menteri Besar','red'],['2','Negeri Selat']]) },
  next: { say: 'Episod seterusnya, soalan tujuh belas hingga dua puluh empat. Follow supaya tak terlepas!', card: 'Soalan 17–24', label: 'Set 03 · Episod 3' },
  music: { key: 62, bpm: 104, variant: 0 },
}, qs);
