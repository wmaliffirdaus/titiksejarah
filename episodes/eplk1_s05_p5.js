import { makeEpisodeV3, PICK, VS } from './k1v3.js';
import qs from './k1set05_data5.js';
export default makeEpisodeV3({
  set: 5, ep: 5, id: 'lk1_s05_p5', file: 'LK1_Set05_Episod5_Soalan_33-40', title: 'Latihan Kertas 1 · Set 05 · Episod 5 · Soalan 33–40',
  hook: { n: 34, fs: 88, say: 'Dasar Ekonomi Baru ada berapa Rancangan Malaysia? Tiga ke empat?', big: '<span class="red">DASAR EKONOMI BARU</span><br>BERAPA <span class="hl">RANCANGAN?</span>', draw: PICK('coins', 'TIGA', 'EMPAT') },
  next: { say: 'Tamat Set lima, dan peperiksaan dah dekat! Esok, cara bahagi masa untuk empat puluh soalan. Follow supaya tak terlepas!', card: '40 soalan, 1 jam:<br>bahagi masa', label: 'Esok' },
  music: { key: 62, bpm: 104, variant: 0 },
}, qs);
