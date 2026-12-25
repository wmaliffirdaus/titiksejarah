import { makeEpisodeV3, VS } from './k1v3.js';
import qs from './k1set04_data5.js';
export default makeEpisodeV3({
  set: 4, ep: 5, id: 'lk1_s04_p5', file: 'LK1_Set04_Episod5_Soalan_33-40', title: 'Latihan Kertas 1 · Set 04 · Episod 5 · Soalan 33–40',
  hook: { n: 36, fs: 88, say: 'Proton ke Perodua, yang mana ditubuhkan pada 1983?', big: '<span class="red">PROTON</span> KE <span class="hl">PERODUA?</span><br>DITUBUHKAN 1983', draw: VS(['?', 'PROTON'], ['?', 'PERODUA']) },
  next: { say: 'Tamat Set empat! Esok, lima lagi soalan perangkap Kertas 1. Follow supaya tak terlepas!', card: '5 lagi soalan<br>PERANGKAP', label: 'Esok' },
  music: { key: 60, bpm: 104, variant: 2 },
}, qs);
