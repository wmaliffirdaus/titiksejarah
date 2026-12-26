// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb9_01.js';
import e2 from './epb9_02.js';
import e3 from './epb9_03.js';
import e4 from './epb9_04.js';
import e5 from './epb9_05.js';
import e6 from './epb9_06.js';

export default makeBab({ bab: 9, name: 'Perlembagaan Persekutuan Tanah Melayu 1957', file: 'Bab9_Perlembagaan_PTM_1957_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 9', title: 'Perlembagaan Persekutuan Tanah Melayu 1957', yt: 'Pengenalan – Perlembagaan Persekutuan Tanah Melayu 1957' },
  { ep: e2, tag: '9.1', label: '9.1 Usaha Rundingan Kemerdekaan', title: e2.title, yt: '9.1 ' + e2.title },
  { ep: e3, tag: '9.2', label: '9.2 Suruhanjaya Perlembagaan', title: e3.title, yt: '9.2 ' + e3.title },
  { ep: e4, tag: '9.3', label: '9.3 Penggubalan Perlembagaan', title: e4.title, yt: '9.3 ' + e4.title },
  { ep: e5, tag: '9.4', label: '9.4 Perjanjian PTM 1957', title: e5.title, yt: '9.4 ' + e5.title },
  { ep: e6, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 9', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 9' },
] });
