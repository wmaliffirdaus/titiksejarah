// YouTube 16:9 full chapter, see episodes/ytbab.js
import { makeBab } from './ytbab.js';
import e1 from './epb8_01.js';
import e2 from './epb8_02.js';
import e3 from './epb8_03.js';
import e4 from './epb8_04.js';
import e5 from './epb8_05.js';
import e6 from './epb8_06.js';

export default makeBab({ bab: 8, name: 'Pilihan Raya', file: 'Bab8_Pilihan_Raya_PENUH_16x9', parts: [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 8', title: 'Pilihan Raya', yt: 'Pengenalan – Pilihan Raya' },
  { ep: e2, tag: '8.1', label: '8.1 Perkembangan Pilihan Raya', title: e2.title, yt: '8.1 ' + e2.title },
  { ep: e3, tag: '8.2', label: '8.2 Proses PRU Pertama', title: e3.title, yt: '8.2 ' + e3.title },
  { ep: e4, tag: '8.3', label: '8.3 Majlis Perundangan Persekutuan', title: e4.title, yt: '8.3 ' + e4.title },
  { ep: e5, tag: '8.4', label: '8.4 Kabinet Pertama', title: e5.title, yt: '8.4 ' + e5.title },
  { ep: e6, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 8', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 8' },
] });
