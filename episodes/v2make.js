// Shared builder for the version-2 full chapters (Bab 6 onward): script + native 16:9 drawings -> one landscape episode.
// SCRIPT row: [section, visual note, lines]. A string = NEW narration. ['02', 'jk'] = stored narration of scene "jk" in epb<bab>_02 (0 credits);
// a third item picks lines. { text, src: [ep, sceneIdx, lineIdx] } = one stored line from another finished video.
// DRAW[n](S, { D }, at): at(line, 'word') = the cue where that word is spoken (throws when the word is not in the line).
import { END } from './b4lib.js';
import { opener } from './widelib.js';

const obj = (l) => (typeof l === 'string' ? { text: l } : l);
export const plain = (t) => t.replace(/\*\*|~~/g, '');
// generic lines paid for once and reused in every chapter
export const TEN_END = { text: 'Cukup sepuluh soalan! Tulis **markah anda** di komen, dan **kongsikan** video ini dengan rakan sekelas anda.', src: ['B5v2', 31, 4] };

export function linesOf(L, eps) {
  return L.flatMap((l) => {
    if (!Array.isArray(l)) return [obj(l)];
    const ep = eps[Number(l[0]) - 1], i = ep.scenes.findIndex((s) => s.id === l[1]);
    if (i < 0) throw new Error(`no stored scene ${l}`);
    return ep.scenes[i].lines.map((x, j) => ({ ...obj(x), src: [ep.id, i, j], k: j })).filter((x) => !l[2] || l[2].includes(x.k));
  });
}

export function makeV2({ bab, name, file, eps, subs, intro, SCRIPT, DRAW, OPT = {} }) {
  const n = subs.length, SEC = ['BUKA', ...subs.map((_, i) => `${bab}.${i + 1}`), 'TUTUP'];
  const YT = [intro, ...subs.map((t, i) => `${bab}.${i + 1} ${t}`), 'Jawapan, ulang kaji dan kuiz akhir'];
  const HDR = [{ chip: `BAB ${bab}`, sub: name }, ...subs.map((t, i) => ({ chip: `${bab}.${i + 1}`, sub: t })), { chip: `BAB ${bab}`, sub: 'Ulang kaji' }];
  if (DRAW.length !== SCRIPT.length) console.warn(`  ! Bab ${bab}: ${SCRIPT.length} scenes, ${DRAW.length} drawings`);
  const scenes = SCRIPT.map(([sec, vis, L], i) => {
    const k = SEC.indexOf(sec), first = k > 0 && k <= n && SCRIPT[i - 1][0] !== sec, lines = linesOf(L, eps);
    const at = (l, w, d = 0) => {
      if (w === undefined) return l;
      const t = plain(lines[l].text), p = t.toLowerCase().indexOf(w.toLowerCase());
      if (p < 0) throw new Error(`Bab ${bab} scene ${i} line ${l}: "${w}" not in "${t}"`);
      return l + Math.min(0.985, p / t.length) + d;
    };
    return {
      id: `s${i}`, section: k, native: true, bg: 'grid', transition: first ? 'flip' : 'paper', header: HDR[k],
      src: `Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab ${bab}${k > 0 && k <= n ? ` (${sec})` : ''}`,
      ...(OPT[i] || {}), ...(first ? { lead: 2.9 } : {}), lines, board: { name: vis, visual: vis },
      draw(S, TS) { (DRAW[i] || (() => {}))(S, TS, at); if (first) opener(S, sec, subs[k - 1]); },
    };
  });
  scenes.push({ ...END, section: n + 1, minDur: 9, header: HDR[n + 1], draw(S) { S.endCard({ cta: 'Subscribe' }); } });
  return {
    id: `B${bab}v2`, file, title: `Bab ${bab} ${name} – Video Penuh`, landscape: true, header: HDR[0],
    sections: SEC.map((s, k) => ({ tag: s, label: YT[k], title: YT[k], yt: YT[k], header: HDR[k], music: { key: 57, bpm: 100, variant: 2, ...(eps[Math.min(k, eps.length - 1)].music || {}) } })),
    scenes,
  };
}
