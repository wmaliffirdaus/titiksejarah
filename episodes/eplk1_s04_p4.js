import { makeEpisodeV3, PICK } from './k1v3.js';
import qs from './k1set04_data4.js';
export default makeEpisodeV3({
  set: 4, ep: 4, id: 'lk1_s04_p4', file: 'LK1_Set04_Episod4_Soalan_25-32', title: 'Latihan Kertas 1 · Set 04 · Episod 4 · Soalan 25–32',
  hook: { n: 26, fs: 88, say: 'Majlis Raja-Raja yang lantik Perdana Menteri. Betul ke salah?', big: '<span class="red">MAJLIS RAJA-RAJA</span><br>LANTIK <span class="hl">PM?</span>', draw: PICK('crown', 'BETUL', 'SALAH') },
  next: { say: 'Esok, episod terakhir Set empat, soalan tiga puluh tiga hingga empat puluh. Follow supaya tak terlepas!', card: 'Set 04 Episod 5<br>Soalan 33–40', label: 'Esok' },
  music: { key: 62, bpm: 104, variant: 1 },
}, qs);
