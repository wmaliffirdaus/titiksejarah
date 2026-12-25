import { makeEpisodeV3, PICK, VS } from './k1v3.js';
import qs from './k1set05_data3.js';
export default makeEpisodeV3({
  set: 5, ep: 3, id: 'lk1_s05_p3', file: 'LK1_Set05_Episod3_Soalan_17-24', title: 'Latihan Kertas 1 · Set 05 · Episod 3 · Soalan 17–24',
  hook: { n: 18, fs: 92, say: 'Sir William McKell dari Suruhanjaya Reid. Orang Britain ke Australia?', big: '<span class="red">SURUHANJAYA REID</span><br>McKELL DARI <span class="hl">MANA?</span>', draw: PICK('globe', 'BRITAIN', 'AUSTRALIA') },
  next: { say: 'Esok, lima tarikh yang paling mudah tertukar dalam Kertas 1. Follow supaya tak terlepas!', card: '5 tarikh yang<br>mudah tertukar', label: 'Esok' },
  music: { key: 60, bpm: 104, variant: 1 },
}, qs);
