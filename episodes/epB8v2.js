// Bab 8 full chapter, version 2: script b8v2_script.js + drawings b8v2_draw.js. See v2make.js.
import { makeV2 } from './v2make.js';
import { SCRIPT } from './b8v2_script.js';
import { DRAW, OPT } from './b8v2_draw.js';
import e1 from './epb8_01.js';
import e2 from './epb8_02.js';
import e3 from './epb8_03.js';
import e4 from './epb8_04.js';
import e5 from './epb8_05.js';
import e6 from './epb8_06.js';
export default makeV2({ bab: 8, name: 'Pilihan Raya', file: 'Bab8_Pilihan_Raya_PENUH_16x9', intro: 'Gelang emas ke London – pengenalan',
  eps: [e1, e2, e3, e4, e5, e6], subs: [e2, e3, e4, e5].map((e) => e.title), SCRIPT, DRAW, OPT });
