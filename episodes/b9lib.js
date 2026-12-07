// Extra doodles for the Bab 9 series (Perlembagaan Persekutuan Tanah Melayu 1957). Brand palette + established greys only.
import { NAVY, GOLD, RED, PAPER } from './b4lib.js';
// aeroplane (side view)
export const plane = (D) => `<svg viewBox="0 0 300 140">${D.R.path('M20 70 Q20 50 60 50 L230 50 Q280 56 285 70 Q280 84 230 88 L60 88 Q20 88 20 70 Z', { fill: PAPER })}${D.R.poly([[110, 50], [170, 6], [200, 6], [170, 50]], { fill: GOLD })}${D.R.poly([[110, 88], [170, 134], [200, 134], [170, 88]], { fill: GOLD })}${D.R.poly([[30, 52], [14, 18], [44, 18], [62, 52]], { fill: RED })}${[90, 125, 160, 195].map((x) => D.R.circle(x, 68, 14, { fill: NAVY })).join('')}</svg>`;
