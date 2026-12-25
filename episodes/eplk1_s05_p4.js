import { makeEpisodeV3, PICK, VS } from './k1v3.js';
import qs from './k1set05_data4.js';
export default makeEpisodeV3({
  set: 5, ep: 4, id: 'lk1_s05_p4', file: 'LK1_Set05_Episod4_Soalan_25-32', title: 'Latihan Kertas 1 · Set 05 · Episod 4 · Soalan 25–32',
  hook: { n: 27, fs: 92, say: 'Majlis Perbandaran di bawah siapa? Kerajaan Persekutuan ke Kerajaan Negeri?', big: '<span class="red">KERAJAAN TEMPATAN</span><br>DI BAWAH <span class="hl">SIAPA?</span>', draw: PICK('scales', 'PERSEKUTUAN', 'NEGERI') },
  next: { say: 'Esok, episod terakhir Set lima, soalan tiga puluh tiga hingga empat puluh. Follow supaya tak terlepas!', card: 'Set 05 Episod 5<br>Soalan 33–40', label: 'Esok' },
  music: { key: 64, bpm: 104, variant: 1 },
}, qs);
