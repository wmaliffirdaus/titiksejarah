// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb10_01.js';
import e2 from './epb10_02.js';
import e3 from './epb10_03.js';
import e4 from './epb10_04.js';
import e5 from './epb10_05.js';
import e6 from './epb10_06.js';
import e7 from './epb10_07.js';

export default makeBab({ bab: 10, name: 'Pemasyhuran Kemerdekaan', file: 'Bab10_Pemasyhuran_Kemerdekaan_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 10', title: 'Pemasyhuran Kemerdekaan', yt: 'Pengenalan – Pemasyhuran Kemerdekaan' },
  { ep: e2, tag: '10.1', label: '10.1 Pengertian Kemerdekaan', title: e2.title, yt: '10.1 ' + e2.title },
  { ep: e3, tag: '10.2', label: '10.2 Persediaan Menyambut', title: e3.title, yt: '10.2 ' + e3.title },
  { ep: e4, tag: '10.3', label: '10.3 Detik Pemasyhuran', title: e4.title, yt: '10.3 ' + e4.title },
  { ep: e5, tag: '10.4', label: '10.4 Kesan Kemerdekaan', title: e5.title, yt: '10.4 ' + e5.title },
  { ep: e6, tag: '10.5', label: '10.5 Prinsip Kedaulatan', title: e6.title, yt: '10.5 ' + e6.title },
  { ep: e7, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 10', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 10' },
] });
