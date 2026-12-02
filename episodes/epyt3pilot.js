// YouTube 16:9 PILOT – Bab 3: Pengenalan + Subtopik 3.1 as one continuous lesson (for approval before the full chapter).
import intro from './epyt301.js';
import s31 from './epyt302.js';
import { chapterVideo } from './bab3.js';

export default chapterVideo({ id: 'yt3pilot', file: 'YT_Bab3_PILOT_Intro_3.1', title: 'Bab 3 YouTube 16:9 – Pilot (Pengenalan + 3.1)' }, [
  { ep: intro },
  { ep: s31, peta: [1, 'Nasionalisme Sebelum Perang Dunia'] },
]);
