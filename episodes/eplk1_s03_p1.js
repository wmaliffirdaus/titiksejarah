import { makeEpisodeV3, VS } from './k1v3.js';
import qs from './k1set03_data1.js';
export default makeEpisodeV3({
  set: 3, ep: 1, id: 'lk1_s03_p1', file: 'LK1_Set03_Episod1_Soalan_01-08', title: 'Latihan Kertas 1 · Set 03 · Episod 1 · Soalan 1–8',
  hook: { n: 8, fs: 96, say: 'Sarawak diserahkan, beza tiga undi sahaja! Apa maksudnya?', big: '<span class="red">SARAWAK</span> DISERAHKAN,<br>BEZA <span class="hl">3 UNDI</span> SAHAJA!', draw: VS(['19','SOKONG'],['16','TENTANG'],'Apa maksud keputusan ini?') },
  next: { say: 'Episod seterusnya, soalan sembilan hingga enam belas. Follow supaya tak terlepas!', card: 'Soalan 9–16', label: 'Set 03 · Episod 2' },
  music: { key: 60, bpm: 104, variant: 1 },
}, qs);
