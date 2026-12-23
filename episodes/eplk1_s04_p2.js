import { makeEpisodeV3, VS } from './k1v3.js';
import qs from './k1set04_data2.js';
export default makeEpisodeV3({
  set: 4, ep: 2, id: 'lk1_s04_p2', file: 'LK1_Set04_Episod2_Soalan_09-16', title: 'Latihan Kertas 1 · Set 04 · Episod 2 · Soalan 9–16',
  hook: { n: 10, fs: 104, say: 'Sarawak diserahkan pada satu Julai 1946. Sabah pula, bila?', big: '<span class="red">SABAH</span> DISERAHKAN<br><span class="hl">BILA?</span>', draw: VS(['1/7','SARAWAK 1946'],['?','SABAH 1946'],'Boleh ingat tarikhnya?') },
  next: { say: 'Episod seterusnya, soalan tujuh belas hingga dua puluh empat. Follow supaya tak terlepas!', card: 'Soalan 17–24', label: 'Set 04 · Episod 3' },
  music: { key: 57, bpm: 104, variant: 1 },
}, qs);
