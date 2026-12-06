// YouTube 16:9 – Bab 3 full chapter: Pengenalan ➜ 3.1–3.9 (each with its own quiz) ➜ Ulang Kaji + Kuiz Bab 3.
// Same narration as the 9:16 series (0 new voice credits); a chapter-progress card opens each subtopic.
import intro from './epyt301.js';
import s31 from './epyt302.js';
import s32 from './epyt303.js';
import s33 from './epyt304.js';
import s34 from './epyt305.js';
import s35 from './epyt306.js';
import s36 from './epyt307.js';
import s37 from './epyt308.js';
import s38 from './epyt309.js';
import s39 from './epyt310.js';
import rev from './epyt311.js';
import { chapterVideo } from './bab3.js';

export default chapterVideo({ id: 'yt3', file: 'YT_Bab3_Konflik_Dunia_dan_Pendudukan_Jepun_FULL', title: 'Bab 3 Sejarah Tingkatan 4 – Konflik Dunia dan Pendudukan Jepun (Lengkap)' }, [
  { ep: intro },
  { ep: s31, peta: [1, 'Nasionalisme Sebelum Perang Dunia'] },
  { ep: s32, peta: [2, 'Latar Belakang Perang Dunia'] },
  { ep: s33, peta: [3, 'Perang Dunia Kedua'] },
  { ep: s34, peta: [4, 'PD2 di Asia Pasifik'] },
  { ep: s35, peta: [5, 'Faktor Kedatangan Jepun'] },
  { ep: s36, peta: [6, 'Dasar Pendudukan Jepun'] },
  { ep: s37, peta: [7, 'Perjuangan Menentang Jepun'] },
  { ep: s38, peta: [8, 'Nasionalisme Tempatan'] },
  { ep: s39, peta: [9, 'Selepas Kekalahan Jepun'] },
  { ep: rev, peta: [10, 'Bab 3 + Kuiz'] },
]);
