// Bab 7 full chapter, version 2: script b7v2_script.js + drawings b7v2_draw.js. See v2make.js.
import { makeV2 } from './v2make.js';
import { SCRIPT } from './b7v2_script.js';
import { DRAW, OPT } from './b7v2_draw.js';
import e1 from './epb7_01.js';
import e2 from './epb7_02.js';
import e3 from './epb7_03.js';
import e4 from './epb7_04.js';
import e5 from './epb7_05.js';
import e6 from './epb7_06.js';
import e7 from './epb7_07.js';
export default makeV2({ bab: 7, name: 'Usaha ke Arah Kemerdekaan', file: 'Bab7_Usaha_ke_Arah_Kemerdekaan_PENUH_16x9', intro: 'Satu syarat kemerdekaan – pengenalan',
  eps: [e1, e2, e3, e4, e5, e6, e7], subs: [e2, e3, e4, e5, e6].map((e) => e.title), SCRIPT, DRAW, OPT });
