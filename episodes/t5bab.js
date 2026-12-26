// Short makers shared by every Form 5 chapter from Bab 3 on.
import { makeT5, hook, soalan } from './t5lib.js';
export function bab(n, NAME) {
  const nn = String(n).padStart(2, '0'), two = (no) => no.split('.')[1].padStart(2, '0');
  return {
    intro: (o) => makeT5({ bab: n, sub: NAME, name: NAME, id: `t5_${nn}_00`, file: `T5_Bab${n}_00_Pengenalan`, title: `T5 Bab ${n} Pengenalan: ${NAME}`, ...o }),
    T: (no, sub, short, o) => makeT5({ bab: n, no, sub, short, name: NAME, id: `t5_${nn}_${two(no)}`, file: `T5_Bab${n}_${two(no)}_Subtopik_${no}`, title: `T5 Bab ${no} ${sub}`, ...o }),
    uk: (k, o) => makeT5({ bab: n, sub: `Ulang Kaji Bab ${n}`, name: NAME, id: `t5_${nn}_uk`, file: `T5_Bab${n}_${String(k).padStart(2, '0')}_Ulang_Kaji`, title: `T5 Bab ${n} Ulang Kaji: ${NAME}`, ...o }),
    // quiz: [title, icons, spoken intro (must contain "tiga soalan")], 3 questions
    Q: (no, sub, close, [t, ic, say], qs, music) => makeT5({ bab: n, no, sub: `Kuiz: ${sub}`, short: `Kuiz ${no}`, name: NAME, id: `q5_${nn}_${two(no)}`, file: `T5_Bab${n}_Kuiz_${no}`, title: `T5 Kuiz ${no} ${sub}`, close, music: { bpm: 108, ...music },
      scenes: [hook({ title: t, ic, stamp: '3 SOALAN!', stampAt: [0, 'tiga'], lines: [say], tail: 0.25 }), ...qs.map((q, i) => soalan(i + 1, qs.length, q))] }),
  };
}
// question shorthand: q(text on card, spoken, options, index, [answer lines], why html, why word)
export const q = (card, say, opts, ans, a, why, w) => ({ q: card, say, opts, ans, a: [a.join(' ')], why, whyAt: w ? [1, w] : 1.6 });
