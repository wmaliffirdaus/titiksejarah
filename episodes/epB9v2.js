// Bab 9 full chapter, version 2: script b9v2_script.js + drawings b9v2_draw.js. See v2make.js.
import { makeV2 } from './v2make.js';
import { SCRIPT } from './b9v2_script.js';
import { DRAW, OPT } from './b9v2_draw.js';
import e1 from './epb9_01.js';
import e2 from './epb9_02.js';
import e3 from './epb9_03.js';
import e4 from './epb9_04.js';
import e5 from './epb9_05.js';
import e6 from './epb9_06.js';
export default makeV2({ bab: 9, name: 'Perlembagaan Persekutuan 1957', file: 'Bab9_Perlembagaan_Persekutuan_1957_PENUH_16x9', intro: 'Lima orang asing – pengenalan',
  eps: [e1, e2, e3, e4, e5, e6], subs: [e2, e3, e4, e5].map((e) => e.title), SCRIPT, DRAW, OPT });
