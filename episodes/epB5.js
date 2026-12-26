// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb5_01.js';
import e2 from './epb5_02.js';
import e3 from './epb5_03.js';
import e4 from './epb5_04.js';
import e5 from './epb5_05.js';
import e6 from './epb5_06.js';

export default makeBab({ bab: 5, name: 'Persekutuan Tanah Melayu 1948', file: 'Bab5_Persekutuan_Tanah_Melayu_1948_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 5', title: 'Persekutuan Tanah Melayu 1948', yt: 'Pengenalan – Persekutuan Tanah Melayu 1948' },
  { ep: e2, tag: '5.1', label: '5.1 Latar Belakang Penubuhan', title: e2.title, yt: '5.1 ' + e2.title },
  { ep: e3, tag: '5.2', label: '5.2 Faktor Penubuhan', title: e3.title, yt: '5.2 ' + e3.title },
  { ep: e4, tag: '5.3', label: '5.3 Ciri-ciri PTM 1948', title: e4.title, yt: '5.3 ' + e4.title },
  { ep: e5, tag: '5.4', label: '5.4 Kesan Penubuhan', title: e5.title, yt: '5.4 ' + e5.title },
  { ep: e6, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 5', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 5' },
] });
