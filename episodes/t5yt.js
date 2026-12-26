// YouTube makers for Form 5: full chapters (16:9) and Shorts (9:16), assembled from the finished TikTok episodes.
// Reused scenes keep the stored voice (0 credits); only the opening, the closing answer and the Shorts hooks are new lines.
import { compile, hook, soalan, besar, produk, akhir, fitText, land, area, pic, plain, CREAM, SRC5, TEMPO, NAVY, GOLD, RED, PAPER, NOW } from './t5lib.js';
const obj = (l) => (typeof l === 'string' ? { text: l } : { ...l });
// scenes of a finished episode, by id
export const take = (ep, ids, o = {}) => ids.map((id) => {
  const i = ep.scenes.findIndex((s) => s.id === id); if (i < 0) throw new Error(`${ep.id}: no scene "${id}" (${ep.scenes.map((s) => s.id).join(' ')})`);
  const s = ep.scenes[i];
  return { ...s, ...o, header: ep.header, src: s.src || ep.src, lines: s.lines.map((l, li) => ({ ...obj(l), src: obj(l).src || [ep.id, i, li] })) };
});
const ONES = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh', 'sebelas'];
export const bilang = (n) => (n < 12 ? ONES[n] : n < 20 ? `${ONES[n - 10]} belas` : n < 100 ? `${ONES[Math.floor(n / 10)]} puluh ${ONES[n % 10]}`.trim() : String(n));
// "Ini Titik Sejarah!" page: name of the channel, chapter, what the viewer gets
const buka = (n, NAME, nt, nq, say) => compile({ id: 'buka', transition: 'wipe', bg: 'navy', chrome: false, gap: 0.42, tail: 0.6, board: { name: 'Pembuka', visual: 'Titik Sejarah' },
  lines: [{ text: `Ini Titik Sejarah! Ulang kaji penuh Bab ${n}: **${say || NAME}**.` }, { text: `**${bilang(nt)} subtopik**, dan **${bilang(nq)} soalan** kuiz. Kira markah anda!`.replace(/^\*\*./, (m) => m.toUpperCase()) }],
  kitDraw(S, D, q) {
    S.add(`<div style="background:${CREAM};border:6px solid ${GOLD};border-radius:20px;padding:14px"><img src="/assets/brand/titik-sejarah-dp-square.jpg" style="display:block;width:100%"></div>`, { anim: 'pop', x: 110, y: 170, w: 520, at: 0, d: -0.4 });
    S.add(`<div style="font-family:Marker;font-size:128px;line-height:1;color:${CREAM}">TITIK <span style="color:${GOLD}">SEJARAH</span></div>`, { anim: 'pop', x: 720, y: 160, w: 1150, at: 0, d: -0.2 });
    S.add(`<div style="font-family:Marker;font-size:56px;color:${GOLD}">Sejarah Tingkatan 5 · Bab ${n}</div>`, { anim: 'wipe', x: 720, y: 320, w: 1100, at: 0.25 });
    S.add(`<div style="height:220px;display:flex;align-items:center">${fitText(NAME, { w: 1090, h: 220, max: 104, font: 'Marker', lh: 1.08, a: 'left', c: CREAM })}</div>`, { anim: 'wipe', x: 720, y: 400, w: 1100, at: 0.45 });
    [[`${nt} subtopik`, 0.02], [`${nq} soalan kuiz`, 0.35]].forEach(([t, d], i) => S.add(`<div class="card gold notape" style="height:130px;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:58px">${t}</div>`, { anim: 'pop', x: 720 + i * 560, y: 670, w: 530, at: 1 + d }));
  } });
// o: { n, name, say?, eps (default export of t5bNN), nq (questions per subtopic), open (intro scenes), drop: ['t5_02_03:ingat'], akhir: { ic, head, lines, notes }, close }
export function makeLong(o) {
  const { n, name, eps } = o, nn = String(n).padStart(2, '0'), E = Object.values(eps), subs = E.filter((e) => new RegExp(`^t5_${nn}_(?!00|uk)`).test(e.id)), quiz = (e) => eps['q' + e.id.slice(1)], nq = o.nq || 3;
  const intro = eps[`t5_${nn}_00`], uk = eps[`t5_${nn}_uk`], total = subs.length * nq, L = [], sections = ['Pengenalan'];
  const add = (a, section) => a.forEach((s) => L.push({ ...s, section }));
  const body = (e, skip) => e.scenes.map((s) => s.id).filter((id) => !['produk', 'akhir', 'tanya', ...skip].includes(id) && !(o.drop || []).includes(`${e.id}:${id}`));
  add(take(intro, ['hook']), 0); add([buka(n, name, subs.length, total, o.say)], 0); add(take(intro, body(intro, ['hook'])), 0);
  subs.forEach((e, i) => { sections.push(`${e.t5.no} ${e.title.replace(/^T5 Bab [\d.]+ /, '')}`); add(take(e, body(e, ['hook'])), i + 1); add(take(quiz(e), ['q1', 'q2', 'q3'].slice(0, nq)).map((s, k) => ({ ...compile(soalan(k + 1, nq, s.quiz)), header: s.header, src: s.src, lines: s.lines })), i + 1); });
  sections.push('Rumusan bab dan jawapan'); const k = sections.length - 1;
  add(take(uk, body(uk, ['hook', 'q1', 'q2', 'q3'])), k);
  add([besar({ id: 'jawapan', ...o.akhir }), produk(o.close?.[0] || 'y7'), akhir(o.close?.[1] || 'sL')].map(compile), k);
  return { id: `T5B${n}`, file: `T5_Bab${n}_PENUH_16x9`, title: `T5 Bab ${n} penuh: ${name}`, format: 'wide', header: { chip: `T5 BAB ${n}`, sub: 'Sejarah Tingkatan 5' }, src: SRC5(n), voice: { tempo: TEMPO }, sfxSet: 'b', lead: 0.75, music: { key: 60, bpm: 100, variant: n % 3 }, introSfx: 'intro', sections, scenes: L, t5: { bab: n, name, hook: intro.scenes[0].kitHook } };
}
// Short: new hook + reused (or new) scenes + product + subscribe
export function makeShort({ id, bab, title, ic, stamp, stampAt, lines, scenes, close, chip, sub, src, music }) {
  const h = compile(hook({ title, ic, stamp, stampAt: stampAt ?? 0.55, lines, tail: 0.3 }));
  return { id, file: `youtube/shorts/${id}`, title: plain(lines.map((l) => l.text || l).join(' ')), header: { chip: chip || `T5 BAB ${bab}`, sub: sub || '' }, src: src || SRC5(bab), voice: { tempo: TEMPO }, sfxSet: 'b', lead: 0.7, music: { key: 60, bpm: 106, variant: 1, ...(music || {}) }, introSfx: 'intro',
    t5: { bab, hook: h.kitHook, chip: chip || `SEJARAH TING. 5 · BAB ${bab}`, badge: ['60', 'SAAT'], coverSub: sub || '' }, scenes: [h, ...scenes, ...[produk(close[0]), akhir(close[1])].map(compile)] };
}
// one quiz question from a finished episode, as question k of n. The spoken number is fixed when it does not fit (only that line is new voice).
export const soalanSemula = (ep, id, k, n) => {
  const s = take(ep, [id])[0], old = s.lines[0].text, bare = old.replace(/^(Uji diri! )?Soalan \w+\. /, ''), want = n === 1 ? '' : `Soalan ${bilang(k)}. `;
  if (bare === old) throw new Error(`${ep.id}:${id} question line has no number`);
  const lines = s.lines.map((l, i) => { if (i || (want && old.startsWith(want))) return l; const { src, say, ...r } = l; return { ...r, text: want + bare }; });
  return { ...compile(soalan(k, n, s.quiz)), lines, header: { ...s.header, sub: 'Kuiz' }, src: s.src };
};
