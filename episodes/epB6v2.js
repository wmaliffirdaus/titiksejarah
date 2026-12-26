// Bab 6 full chapter, version 2: script b6v2_script.js + drawings b6v2_draw.js. See v2make.js.
import { makeV2 } from './v2make.js';
import { SCRIPT } from './b6v2_script.js';
import { DRAW, OPT } from './b6v2_draw.js';
import e1 from './epb6_01.js';
import e2 from './epb6_02.js';
import e3 from './epb6_03.js';
import e4 from './epb6_04.js';
import e5 from './epb6_05.js';
import e6 from './epb6_06.js';
export default makeV2({ bab: 6, name: 'Ancaman Komunis dan Perisytiharan Darurat', file: 'Bab6_Ancaman_Komunis_dan_Darurat_PENUH_16x9', intro: 'Dua belas tahun Darurat – pengenalan',
  eps: [e1, e2, e3, e4, e5, e6], subs: [e2, e3, e4, e5].map((e) => e.title), SCRIPT, DRAW, OPT });
