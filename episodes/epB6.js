// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb6_01.js';
import e2 from './epb6_02.js';
import e3 from './epb6_03.js';
import e4 from './epb6_04.js';
import e5 from './epb6_05.js';
import e6 from './epb6_06.js';

export default makeBab({ bab: 6, name: 'Ancaman Komunis dan Perisytiharan Darurat', file: 'Bab6_Ancaman_Komunis_dan_Darurat_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 6', title: 'Ancaman Komunis dan Perisytiharan Darurat', yt: 'Pengenalan – Ancaman Komunis dan Perisytiharan Darurat' },
  { ep: e2, tag: '6.1', label: '6.1 Kemasukan Pengaruh Komunis', title: e2.title, yt: '6.1 ' + e2.title },
  { ep: e3, tag: '6.2', label: '6.2 Ancaman Komunis', title: e3.title, yt: '6.2 ' + e3.title },
  { ep: e4, tag: '6.3', label: '6.3 Usaha Menangani Ancaman', title: e4.title, yt: '6.3 ' + e4.title },
  { ep: e5, tag: '6.4', label: '6.4 Kesan Zaman Darurat', title: e5.title, yt: '6.4 ' + e5.title },
  { ep: e6, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 6', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 6' },
] });
