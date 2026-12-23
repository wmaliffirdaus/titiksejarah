import { makeEpisodeV3, PICK } from './k1v3.js';
import qs from './k1set04_data1.js';
export default makeEpisodeV3({
  set: 4, ep: 1, id: 'lk1_s04_p1', file: 'LK1_Set04_Episod1_Soalan_01-08', title: 'Latihan Kertas 1 · Set 04 · Episod 1 · Soalan 1–8',
  hook: { n: 6, fs: 108, say: 'Cerita Tekukur dalam akhbar 1920. Dongeng, atau mesej rahsia?', big: 'CERITA <span class="red">TEKUKUR</span><br>TAHUN <span class="hl">1920</span>', draw: PICK('scroll', 'DONGENG<br>KANAK-KANAK', 'MESEJ<br>RAHSIA') },
  next: { say: 'Episod seterusnya, soalan sembilan hingga enam belas. Follow supaya tak terlepas!', card: 'Soalan 9–16', label: 'Set 04 · Episod 2' },
  music: { key: 62, bpm: 104, variant: 2 },
}, qs);
