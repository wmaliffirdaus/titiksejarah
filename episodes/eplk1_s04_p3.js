import { makeEpisodeV3, PICK } from './k1v3.js';
import qs from './k1set04_data3.js';
export default makeEpisodeV3({
  set: 4, ep: 3, id: 'lk1_s04_p3', file: 'LK1_Set04_Episod3_Soalan_17-24', title: 'Latihan Kertas 1 · Set 04 · Episod 3 · Soalan 17–24',
  hook: { n: 19, fs: 84, say: 'Dasar Ekonomi Baru, dibuat pada awal merdeka. Betul ke salah?', big: '<span class="red">DASAR EKONOMI BARU</span><br>AWAL <span class="hl">MERDEKA?</span>', draw: PICK('coins', 'BETUL', 'SALAH') },
  next: { say: 'Banyak lagi set latihan akan datang. Follow Titik Sejarah supaya tak terlepas!', card: 'Set latihan<br>akan datang', label: 'Titik Sejarah' },
  music: { key: 64, bpm: 104, variant: 0 },
}, qs);
