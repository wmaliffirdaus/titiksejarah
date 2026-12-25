import { makeEpisodeV3, PICK, VS } from './k1v3.js';
import qs from './k1set05_data1.js';
export default makeEpisodeV3({
  set: 5, ep: 1, id: 'lk1_s05_p1', file: 'LK1_Set05_Episod1_Soalan_01-08', title: 'Latihan Kertas 1 · Set 05 · Episod 1 · Soalan 1–8',
  hook: { n: 4, fs: 88, say: 'Seluruh Tanah Melayu jatuh ke tangan Jepun. 1941 ke 1942?', big: 'TANAH MELAYU <span class="red">JATUH</span><br>KE TANGAN <span class="hl">JEPUN</span>', draw: PICK('swords', '1941', '1942') },
  next: { say: 'Esok, Set lima Episod dua, soalan sembilan hingga enam belas. Follow supaya tak terlepas!', card: 'Set 05 Episod 2<br>Soalan 9–16', label: 'Esok' },
  music: { key: 65, bpm: 104, variant: 0 },
}, qs);
