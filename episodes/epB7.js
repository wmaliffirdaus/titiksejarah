// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb7_01.js';
import e2 from './epb7_02.js';
import e3 from './epb7_03.js';
import e4 from './epb7_04.js';
import e5 from './epb7_05.js';
import e6 from './epb7_06.js';
import e7 from './epb7_07.js';

export default makeBab({ bab: 7, name: 'Usaha ke Arah Kemerdekaan', file: 'Bab7_Usaha_ke_Arah_Kemerdekaan_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 7', title: 'Usaha ke Arah Kemerdekaan', yt: 'Pengenalan – Usaha ke Arah Kemerdekaan' },
  { ep: e2, tag: '7.1', label: '7.1 Idea Negara Merdeka', title: e2.title, yt: '7.1 ' + e2.title },
  { ep: e3, tag: '7.2', label: '7.2 Hubungan Antara Kaum (CLC)', title: e3.title, yt: '7.2 ' + e3.title },
  { ep: e4, tag: '7.3', label: '7.3 Sistem Ahli', title: e4.title, yt: '7.3 ' + e4.title },
  { ep: e5, tag: '7.4', label: '7.4 Pendidikan Kebangsaan', title: e5.title, yt: '7.4 ' + e5.title },
  { ep: e6, tag: '7.5', label: '7.5 Penubuhan Parti Politik', title: e6.title, yt: '7.5 ' + e6.title },
  { ep: e7, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 7', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 7' },
] });
