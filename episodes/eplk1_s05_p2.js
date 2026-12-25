import { makeEpisodeV3, PICK, VS } from './k1v3.js';
import qs from './k1set05_data2.js';
export default makeEpisodeV3({
  set: 5, ep: 2, id: 'lk1_s05_p2', file: 'LK1_Set05_Episod2_Soalan_09-16', title: 'Latihan Kertas 1 · Set 05 · Episod 2 · Soalan 9–16',
  hook: { n: 12, fs: 92, say: 'Siapa bersama Tunku di Rundingan Baling? Tun Razak ke David Marshall?', big: '<span class="red">RUNDINGAN BALING</span><br>SIAPA BERSAMA <span class="hl">TUNKU?</span>', draw: PICK('treaty', 'TUN RAZAK', 'DAVID MARSHALL') },
  next: { say: 'Esok, Set lima Episod tiga, soalan tujuh belas hingga dua puluh empat. Follow supaya tak terlepas!', card: 'Set 05 Episod 3<br>Soalan 17–24', label: 'Esok' },
  music: { key: 62, bpm: 104, variant: 2 },
}, qs);
