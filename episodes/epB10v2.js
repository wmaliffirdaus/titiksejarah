// Bab 10 full chapter, version 2: script b10v2_script.js + drawings b10v2_draw.js. See v2make.js.
import { makeV2 } from './v2make.js';
import { SCRIPT } from './b10v2_script.js';
import { DRAW, OPT } from './b10v2_draw.js';
import e1 from './epb10_01.js';
import e2 from './epb10_02.js';
import e3 from './epb10_03.js';
import e4 from './epb10_04.js';
import e5 from './epb10_05.js';
import e6 from './epb10_06.js';
import e7 from './epb10_07.js';
export default makeV2({ bab: 10, name: 'Pemasyhuran Kemerdekaan', file: 'Bab10_Pemasyhuran_Kemerdekaan_PENUH_16x9', intro: 'Tengah malam 31 Ogos – pengenalan',
  eps: [e1, e2, e3, e4, e5, e6, e7], subs: [e2, e3, e4, e5, e6].map((e) => e.title), SCRIPT, DRAW, OPT });
