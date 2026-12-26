// Form 5 scene kit (from 26 Dec 2026). One scene spec draws itself in BOTH formats: 9:16 (TikTok) and native 16:9 (YouTube full chapter).
// Doodle-notebook look, brand palette. Text sizes are fitted to their box by measuring the real font (fitText), so nothing overflows.
// Cue format: 0 | 1.5 | [line, 'word', delay?]  -> appears when that word is spoken (throws if the word is not in the line).
import { NAVY, GOLD, RED, PAPER, NOW } from './b4lib.js';
export { NAVY, GOLD, RED, PAPER, NOW };
export const CREAM = '#F3EBDD', GREY = '#B8BFCC', WOOD = '#B98A5A', GREEN = '#5E7D3A';
export const SRC5 = (bab, sub) => `Sumber: Buku Teks Sejarah Tingkatan 5 KSSM, Bab ${bab}${sub ? ` (${sub})` : ''}`;
const obj = (l) => (typeof l === 'string' ? { text: l } : l);
export const plain = (t) => t.replace(/\*\*|~~/g, '');
export const bare = (h) => h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

let ctx = null;
// largest font size at which `html` wraps inside w x h
export function fitText(html, o) {
  const { w, h, max = 60, min = 26, font = 'Hand', lh = 1.16 } = o;
  ctx = ctx || document.createElement('canvas').getContext('2d');
  const paras = html.split(/<br\s*\/?>/).map((p) => p.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, '\u00a0').split(/ +/).filter(Boolean));
  let fs = max;
  for (; fs > min; fs -= 2) {
    ctx.font = `${fs}px ${font}`;
    const sp = ctx.measureText(' ').width; let n = 0, ok = true;
    for (const ws of paras) {
      let x = 0; n++;
      for (const wd of ws) { const l = ctx.measureText(wd).width * 1.03; if (l > w) ok = false; if (x && x + sp + l > w) { n++; x = l; } else x += (x ? sp : 0) + l; }
    }
    if (ok && n * fs * lh <= h) break;
  }
  return `<div style="font-family:${font};font-size:${fs}px;line-height:${lh};text-align:${o.a || 'left'};color:${o.c || 'inherit'}">${html}</div>`;
}
export const land = (S) => S.W > S.H;
export const area = (S) => (land(S) ? { x: 60, y: 104, w: 1800, h: 770 } : { x: 50, y: 285, w: 980, h: 1055 });
// a drawing scaled to fit a w x h box
export const pic = (svg, w, h) => `<div style="width:${w}px;height:${h}px;flex:none">${svg.replace(/<svg ([^>]*)>/, (m, a) => `<svg ${a.replace(/ ?(width|height|style)="[^"]*"/g, '')} style="display:block;width:${w}px;height:${h}px">`)}</div>`;
const ink = (color) => (color === 'navy' || color === 'red' ? CREAM : NAVY);

export function head(S, html, o = {}) {
  const a = area(S), L = land(S), h = L ? 92 : (o.h || 124);
  S.add(`<div style="height:${h}px;display:flex;align-items:center;justify-content:center">${fitText(html, { w: a.w - 20, h, max: L ? 76 : 80, min: 40, font: 'Marker', lh: 1.06, a: 'center' })}</div>`, { anim: 'wipe', x: a.x, y: a.y - (L ? 0 : 6), w: a.w, at: 0, d: -0.35, ...o.rec });
  return { x: a.x, y: a.y + h + (L ? 14 : 16), w: a.w, h: a.h - h - (L ? 14 : 16) };
}
// a full-body person inside a card is cropped to head and shoulders, so the face stays readable on a phone
const bust = (svg) => (/viewBox="-30 -10 260 340"/.test(svg) ? svg.replace('viewBox="-30 -10 260 340"', 'viewBox="14 0 172 172" data-bust="1"') : svg);
// one picture card. Wide boxes put the picture on the left, tall boxes on top.
export function cell(S, b, { ic, t, sub, color = '', num, at, d = -0.12, anim = 'pop', out, max, sfx, rot = 0, k = 0.36 }) {
  const side = ic && b.w / b.h > 1.55, P = 18, iw = side ? Math.min(b.w * k, (b.h - 2 * P) * 1.25) : b.w - 2 * P, ih = side ? b.h - 2 * P - 8 : (b.h - 2 * P) * (t ? 0.54 : 0.96);
  const tw = side ? b.w - iw - 3 * P - 14 : b.w - 2 * P - 12, th = (side || !ic ? b.h - 2 * P - 12 : b.h - ih - 2 * P - 22) - (sub ? 46 : 0);
  const n = num ? `<div style="position:absolute;left:-14px;top:-18px;width:70px;height:70px;border-radius:50%;background:${RED};border:5px solid ${NAVY};color:${CREAM};font-family:Marker;font-size:42px;display:flex;align-items:center;justify-content:center;z-index:2">${num}</div>` : '';
  const txt = t ? `<div style="width:${tw}px">${fitText(t, { w: tw, h: th, max: max || (land(S) ? 58 : 60), a: side ? 'left' : 'center', c: ink(color) })}${sub ? `<div style="font-family:Caveat;font-weight:700;font-size:38px;line-height:1.1;color:${color === 'red' || color === 'navy' ? GOLD : RED};text-align:${side ? 'left' : 'center'}">${sub}</div>` : ''}</div>` : '';
  S.add(`<div class="card notape ${color}" style="height:${b.h}px;padding:${P}px;display:flex;flex-direction:${side ? 'row' : 'column'};align-items:center;justify-content:${side ? 'flex-start' : 'space-evenly'};gap:${side ? P : 6}px">${n}${ic ? pic(bust(ic), iw, ih).replace(/(data-bust="1"[^>]*style=")/, '$1overflow:hidden;') : ''}${txt}</div>`, { anim, x: b.x, y: b.y, w: b.w, at, d, out, sfx, rot });
}
// split a box into a grid of n cells
export function split(b, n, cols, gap = 24) {
  const rows = Math.ceil(n / cols), w = (b.w - gap * (cols - 1)) / cols, h = (b.h - gap * (rows - 1)) / rows;
  return Array.from({ length: n }, (_, i) => { const last = Math.floor(i / cols) === rows - 1, rest = n - cols * (rows - 1), off = last && rest < cols ? ((cols - rest) * (w + gap)) / 2 : 0; return { x: b.x + off + (i % cols) * (w + gap), y: b.y + Math.floor(i / cols) * (h + gap), w, h }; });
}
const ghost = (S, b, at) => S.add(`<div style="height:${b.h}px;box-sizing:border-box;border:5px dashed rgba(23,44,99,.25);border-radius:22px"></div>`, { anim: 'fade', x: b.x, y: b.y, w: b.w, at, d: -0.2, sfx: false });

// ---------------------------------------------------------------- scenes
const mk = (o, draw) => ({ gap: 0.42, tail: 0.7, ...o, lines: (o.lines || []).map(obj), kitDraw: draw });
export const compile = (s) => {
  if (!s.kitDraw) return s;
  const { kitDraw, ...r } = s;
  const cue = (c) => {
    if (!Array.isArray(c)) return c;
    const t = plain(r.lines[c[0]].text), p = t.toLowerCase().indexOf(c[1].toLowerCase());
    if (p < 0) throw new Error(`scene ${r.id}: "${c[1]}" not in "${t}"`);
    return c[0] + Math.min(0.985, p / t.length) + (c[2] || 0);
  };
  return { ...r, board: r.board || { name: r.id, visual: bare(r.head || r.id) }, draw(S, TS) { kitDraw(S, TS.D, cue, TS); } };
};
// HOOK: complete picture on frame 1. ic: [[svgFn, xFrac, wFrac]], stamp appears on a cue
export const hook = (o) => mk({ id: 'hook', bg: 'dots', chrome: false, lead: 0.15, kitHook: { title: o.title, ic: o.ic, stamp: o.stamp }, ...o }, (S, D, q) => {
  const L = land(S), n = o.ic.length;
  const T = L ? { x: 100, y: 120, w: 1720, h: 330 } : { x: 40, y: 215, w: 1000, h: 400 };
  S.add(`<div style="height:${T.h}px;display:flex;align-items:center;justify-content:center">${fitText(o.title, { w: T.w, h: T.h, max: L ? 170 : 176, min: 60, font: 'Marker', lh: 1.04, a: 'center' })}</div>`, { ...NOW, x: T.x, y: T.y, w: T.w, sfx: false });
  const B = L ? { x: 160, y: 470, w: 1600, h: 390 } : { x: 40, y: 640, w: 1000, h: 430 };
  split(B, n, n, 20).forEach((b, i) => S.add(pic(o.ic[i](D), b.w, b.h), { ...NOW, x: b.x, y: b.y, w: b.w, sfx: false, wob: { a: 2.2, f: 0.55 + i * 0.12 }, pulse: o.pulse && o.pulse[i] != null ? [{ at: q(o.pulse[i]) }] : undefined }));
  if (o.stamp) { const fs = Math.min(L ? 92 : 90, Math.floor((L ? 1500 : 1380) / bare(o.stamp).length)); const sw = L ? Math.min(1500, Math.round(bare(o.stamp).length * fs * 0.68 + 110)) : 940; const so = { x: L ? 960 - sw / 2 : 70, y: L ? 700 : 1130, w: sw, at: q(o.stampAt ?? 1), d: 0.05, style: 'text-align:center;white-space:nowrap', z: 6 };
    if (L) S.add(`<span class="rstamp" style="font-size:${fs}px;background:${PAPER}">${o.stamp}</span>`, { anim: 'stamp', sfx: 'stamp', rot: -5, ...so }); else S.stamp(o.stamp, { fs, ...so }); }
});
// subtopic title card
export const tajuk = (no, title, icon, o = {}) => mk({ id: 'tajuk', transition: 'wipe', bg: 'navy', chrome: false, lines: [o.say || `Subtopik ${no}: **${bare(title)}**.`], sayNo: no, tag: 'tajuk', ...o }, (S, D) => {
  const L = land(S);
  S.add(`<div style="font-family:Marker;font-size:${L ? 280 : 300}px;line-height:1;color:${GOLD};text-align:center">${no}</div>`, { anim: 'pop', x: L ? 100 : 40, y: L ? 300 : 260, w: L ? 640 : 1000, at: 0, d: -0.3 });
  const b = L ? { x: 760, y: 220, w: 1060, h: 320 } : { x: 60, y: 600, w: 960, h: 270 };
  S.add(`<div style="height:${b.h}px;display:flex;align-items:center;justify-content:${L ? 'flex-start' : 'center'}">${fitText(title, { w: b.w, h: b.h, max: 116, font: 'Marker', lh: 1.08, a: L ? 'left' : 'center', c: CREAM })}</div>`, { anim: 'wipe', x: b.x, y: b.y, w: b.w, at: 0, d: 0 });
  const c = L ? { x: 960, y: 560, w: 520, h: 300 } : { x: 240, y: 910, w: 600, h: 400 };
  S.add(`<div style="background:${CREAM};border:6px solid ${GOLD};border-radius:30px;padding:20px;box-sizing:border-box">${pic(icon(D), c.w - 52, c.h - 52)}</div>`, { anim: 'pop', x: c.x, y: c.y, w: c.w, at: 0, d: 0.45 });
});
// picture cards, each on its own word. items: [svgFn|null, html, cue, color?, sub?]
export const kad = (o) => mk({ transition: 'paper', bg: 'grid', ...o }, (S, D, q) => {
  const b = head(S, o.head), n = o.items.length, L = land(S), cols = L ? (o.wc || (n <= 5 ? n : Math.ceil(n / 2))) : (o.pc || (n <= 4 ? 1 : 2));
  const B = L && n <= 2 ? { ...b, x: b.x + 160, w: b.w - 320 } : b;
  split(B, n, cols, L ? 30 : 24).forEach((c, i) => {
    const [ic, t, at, color, sub] = o.items[i];
    if (o.ghost !== false && n > 1) ghost(S, c, 0);
    cell(S, c, { ic: ic && ic(D), t, sub, color: color || '', num: o.num ? i + 1 : 0, at: q(at), anim: o.anim || 'pop', max: o.max, k: o.k });
  });
  if (o.extra) o.extra(S, D, q);
});
// two sides compared. A/B: { t, ic, color, at, items: [[html, cue]] }
export const banding = (o) => mk({ transition: 'paper', bg: 'grid', ...o }, (S, D, q) => {
  const b = head(S, o.head), L = land(S), V = 46;
  const [x, y] = split(b, 2, 2, L ? 90 : 34);
  [[x, o.A], [y, o.B]].forEach(([c, s], k) => {
    const hh = L ? 210 : 330, col = s.color || (k ? 'gold' : 'navy');
    cell(S, { ...c, h: hh }, { ic: s.ic && s.ic(D), t: `<span style="font-family:Marker">${s.t}</span>`, color: col, at: q(s.at ?? 0), d: k ? -0.1 : -0.3, anim: k ? 'slideR' : 'slideL', max: L ? 64 : 58, k: 0.34 });
    const r = { x: c.x, y: c.y + hh + 24, w: c.w, h: c.h - hh - 24 }, m = s.items.length;
    split(r, m, 1, 18).forEach((e, i) => cell(S, e, { t: s.items[i][0], at: q(s.items[i][1]), anim: k ? 'slideR' : 'slideL', max: o.max || (L ? 54 : 50) }));
  });
  if (o.vs !== false) S.add(`<div style="width:${V * 2}px;height:${V * 2}px;border-radius:50%;background:${RED};border:6px solid ${NAVY};color:${CREAM};font-family:Marker;font-size:38px;display:flex;align-items:center;justify-content:center;box-sizing:border-box">VS</div>`, { anim: 'stamp', x: b.x + b.w / 2 - V, y: b.y + (L ? 60 : 118), w: V * 2, at: q(o.B.at ?? 0), d: 0.2, z: 5 });
});
// events in order, joined by a road. items: [year, html, cue, svgFn?]
export const masa = (o) => mk({ transition: 'paper', bg: 'grid', ...o }, (S, D, q) => {
  const b = head(S, o.head), n = o.items.length, L = land(S), g = L ? 40 : 26, cs = split(b, n, L ? n : 1, g);
  o.items.forEach(([yr, t, at, ic], i) => {
    const c = cs[i], yh = L ? 96 : c.h, yw = L ? c.w : 250;
    S.add(`<div style="height:${L ? yh : c.h}px;background:${i % 2 ? GOLD : RED};border:5px solid ${NAVY};border-radius:18px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:6px">${fitText(L ? yr.replace(/<br\s*\/?>/g, ' ') : yr, { w: yw - 26, h: (L ? yh : c.h) - 24, max: 72, min: 30, font: 'Marker', lh: 1.02, a: 'center', c: i % 2 ? NAVY : CREAM })}</div>`, { anim: 'pop', x: c.x, y: c.y, w: yw, at: q(at), d: -0.15 });
    const r = L ? { x: c.x, y: c.y + yh + 16, w: c.w, h: c.h - yh - 16 } : { x: c.x + yw + 16, y: c.y, w: c.w - yw - 16, h: c.h };
    cell(S, r, { ic: ic && ic(D), t, at: q(at), d: 0.05, anim: 'slideR', k: 0.3, sfx: false });
    if (i) S.add(`<div style="font-family:Marker;font-size:44px;line-height:1;color:${RED};text-align:center">${L ? '➜' : '⬇'}</div>`, { anim: 'pop', x: L ? c.x - g - 4 : c.x + yw / 2 - 25, y: L ? c.y + 24 : c.y - g - 10, w: 50, at: q(at), d: -0.25, sfx: false, z: 5 });
  });
});
// one big picture + short notes around it. notes: [html, cue, color?]
export const besar = (o) => mk({ transition: 'zoom', bg: 'lined', ...o }, (S, D, q, TS) => {
  const b = head(S, o.head), L = land(S), n = o.notes.length, f = o.f ?? (L ? 0.5 : n > 2 ? 0.46 : 0.56);
  const p = L ? { ...b, w: b.w * f - 30 } : { ...b, h: b.h * f - 12 }, r = L ? { x: b.x + b.w * f, y: b.y, w: b.w * (1 - f), h: b.h } : { x: b.x, y: b.y + b.h * f + 12, w: b.w, h: b.h * (1 - f) - 12 };
  if (o.scene) o.scene(S, D, q, p, TS); else S.add(pic(o.ic(D), p.w, p.h), { anim: o.icAnim || 'pop', x: p.x, y: p.y, w: p.w, at: q(o.at ?? 0), d: -0.2, wob: o.still ? undefined : { a: 1.4, f: 0.5 } });
  split(r, n, 1, 20).forEach((c, i) => cell(S, c, { t: o.notes[i][0], at: q(o.notes[i][1]), color: o.notes[i][2] || '', anim: i % 2 ? 'slideR' : 'slideL', max: 62 }));
});
// "how to remember it" page. words: [big, small, cue]
export const ingat = (o) => mk({ id: 'ingat', transition: 'flip', bg: 'gold', chrome: false, ...o }, (S, D, q) => {
  const L = land(S), a = area(S);
  S.add(`<div style="display:flex;align-items:center;justify-content:center;gap:24px"><div style="width:110px">${D.bulb()}</div>${fitText(o.head, { w: a.w - 190, h: 150, max: 88, min: 50, font: 'Marker', a: 'left' })}</div>`, { anim: 'pop', x: a.x, y: a.y - 20, w: a.w, at: 0, d: -0.3 });
  const b = { x: a.x, y: a.y + 170, w: a.w, h: a.h - 170 }, n = o.words.length;
  split(b, n, L ? n : 1, 24).forEach((c, i) => {
    const [big, small, at] = o.words[i];
    if (i || L) ghost(S, c, 0);
    S.add(`<div class="card notape" style="height:${c.h}px;display:flex;flex-direction:${L ? 'column' : 'row'};align-items:center;justify-content:${L ? 'center' : 'flex-start'};gap:${L ? 14 : 26}px;padding:14px 26px">${L ? fitText(`<span class="red">${big}</span>`, { w: c.w - 60, h: c.h * 0.42, max: 96, font: 'Marker', lh: 1.05, a: 'center' }) : `<div style="width:${o.bw || 330}px;flex:none">${fitText(`<span class="red">${big}</span>`, { w: o.bw || 330, h: c.h - 40, max: 84, font: 'Marker', lh: 1.05 })}</div>`}<div style="${L ? '' : 'flex:1'}">${fitText(small, { w: L ? c.w - 60 : c.w - (o.bw || 330) - 86, h: L ? c.h * 0.4 : c.h - 40, max: 56, a: L ? 'center' : 'left' })}</div></div>`, { anim: 'slideU', x: c.x, y: c.y, w: c.w, at: q(at), d: -0.12 });
  });
});
// closing open question for the comments
export const tanya = (o) => mk({ id: 'tanya', transition: 'zoom', bg: 'grid', tail: 0.9, tag: 'tanya', ...o }, (S, D, q) => {
  const L = land(S), a = area(S);
  S.add(`<div style="text-align:center"><span class="pill" style="font-size:52px">SOALAN UNTUK ANDA</span></div>`, { anim: 'pop', x: a.x, y: a.y + 10, w: a.w, at: 0, d: -0.3 });
  const b = L ? { x: 160, y: 230, w: 1600, h: 280 } : { x: 60, y: 420, w: 960, h: 420 };
  S.add(`<div class="card gold notape" style="height:${b.h}px;display:flex;align-items:center;justify-content:center;padding:24px 36px">${fitText(o.q, { w: b.w - 90, h: b.h - 60, max: 92, font: 'Marker', lh: 1.1, a: 'center' })}</div>`, { anim: 'pop', x: b.x, y: b.y, w: b.w, at: 0, d: 0.1 });
  S.mascot({ x: L ? 420 : 90, y: L ? 550 : 900, w: L ? 310 : 400, at: 0, d: 0.5 });
  S.add(`<div class="bubble" style="font-size:${L ? 62 : 58}px;text-align:center;line-height:1.15">${o.bubble || 'Tulis jawapan<br>di <b class="red">KOMEN!</b>'}</div>`, { anim: 'pop', x: L ? 800 : 530, y: L ? 600 : 970, w: L ? 640 : 470, at: q(o.at ?? 0.5), pulse: [{ at: q(o.at ?? 0.5), d: 1 }] });
});
// ---------------------------------------------------------------- quiz: lines [question (pause), answer, why?]
export const soalan = (k, n, Q) => mk({ id: `q${k}`, tag: 'kuiz', bg: 'grid', transition: k === 1 ? 'wipe' : 'paper', gap: 0.25, tail: 0.5, lines: [{ text: Q.say || Q.q, pause: Q.pause || 3.2 }, ...[].concat(Q.a)], quiz: Q }, (S, D, q) => {
  const L = land(S), a = area(S), m = Q.opts.length, W = L ? 1220 : a.w, OX = a.x;
  for (let i = 0; i < n; i++) S.add(`<div style="width:62px;height:62px;border-radius:50%;box-sizing:border-box;border:5px solid ${NAVY};background:${i < k - 1 ? GOLD : i === k - 1 ? RED : PAPER};color:${i === k - 1 ? CREAM : NAVY};font-family:Marker;font-size:36px;display:flex;align-items:center;justify-content:center">${i + 1}</div>`, { ...NOW, x: (L ? 1560 - n * 38 : 540 - n * 38) + i * 76, y: a.y, w: 62, sfx: false });
  const qh = L ? 200 : 300, qy = L ? a.y + 36 : a.y + 80;
  S.add(`<div class="card tear" style="height:${qh}px;display:flex;align-items:center;justify-content:center;padding:14px 34px 30px">${fitText(Q.q, { w: W - 80, h: qh - 50, max: 66, font: 'Marker', lh: 1.1, a: 'center' })}</div>`, { anim: 'slideU', x: OX, y: qy, w: W, at: 0, d: -0.25, style: 'filter:drop-shadow(6px 7px 0 rgba(23,44,99,.85))' });
  const oy = qy + qh + 24, oh = m === 2 ? (L ? 160 : 170) : L ? 126 : (m > 3 ? 116 : 136), og = 18, ow = W;
  Q.opts.forEach((t, i) => {
    const y = oy + i * (oh + og), box = (bg) => `<div class="card notape ${bg}" style="height:${oh}px;display:flex;align-items:center;gap:24px;padding:8px 26px"><div style="font-family:Marker;font-size:58px;color:${RED};width:52px">${'ABCD'[i]}</div>${fitText(t, { w: ow - 230, h: oh - 26, max: 54 })}</div>`;
    S.add(box(''), { anim: 'slideR', x: OX, y, w: ow, at: 0, d: 0.35 + i * 0.22, sfx: i ? false : 'swish' });
    if (i === Q.ans) { S.add(box('gold'), { anim: 'pop', x: OX, y, w: ow, at: 1, d: 0.1, sfx: 'ding', z: 3 }); S.add(D.check(), { anim: 'stamp', x: OX + ow - 116, y: y + oh / 2 - 45, w: 90, at: 1, d: 0.25, z: 4, sfx: false }); }
    else S.add(`<div style="height:${oh}px;background:rgba(243,235,221,.78);border-radius:22px"></div>`, { anim: 'fade', x: OX, y, w: ow, at: 1, d: 0.2, z: 3, sfx: false });
  });
  const ty = oy + m * (oh + og) + 8, tb = L ? { x: 1330, y: 230, w: 510, h: 300 } : { x: OX, y: ty, w: W, h: 64 };
  // timer: draining bar + 3-2-1
  if (!L) {
    S.add(`<div style="height:44px;border:5px solid ${NAVY};border-radius:24px;background:${PAPER}"></div>`, { anim: 'fade', x: tb.x, y: tb.y + 10, w: tb.w, at: 0.999, sfx: false, out: { at: 1 } });
    S.add(`<div style="height:32px;border-radius:18px;background:${RED}"></div>`, { anim: 'drain', dur: Q.pause || 3.2, x: tb.x + 8, y: tb.y + 18, w: tb.w - 16, at: 0.999, sfx: false, out: { at: 1 } });
  }
  ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:${L ? 280 : 200}px;height:${L ? 280 : 200}px;border-radius:50%;background:${GOLD};border:9px solid ${NAVY};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${L ? 170 : 120}px;color:${NAVY}">${c}</div>`, { anim: 'pop', x: L ? 1445 : 440, y: L ? 330 : ty + 80, w: L ? 280 : 200, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 0.95 + i }, sfx: 'tick' }));
  const wb = L ? { x: 1320, y: 220, w: 520, h: 640 } : { x: OX, y: ty + 4, w: W, h: Math.max(150, 1340 - ty - 10) };
  cell(S, wb, { ic: L && Q.ic ? Q.ic(D) : L ? D.star() : Q.ic ? Q.ic(D) : null, t: Q.why, color: 'navy', at: q(Q.whyAt ?? 1.35), anim: 'slideU', max: 58, k: 0.24 });
});

// ---------------------------------------------------------------- Kertas 2: one part of the question, every point worth a mark
// o: { no: '(a)', q: html, m: 4, items: [[html, cue, mark?]], tip?: [html, cue], kbat? }
export const jawab = (o) => mk({ transition: 'paper', bg: 'lined', tag: 'jawab', ...o }, (S, D, q) => {
  const L = land(S), a0 = area(S), a = L ? { ...a0, y: a0.y + 28, h: a0.h - 28 } : a0, hh = L ? 160 : 230, n = o.items.length, xk = o.no.length > 3 ? 160 : 0;
  S.add(`<div class="card gold notape" style="height:${hh}px;display:flex;align-items:center;gap:22px;padding:12px 24px"><div style="font-family:Marker;font-size:78px;color:${RED};flex:none">${o.no}</div><div style="width:${a.w - 350 - xk}px">${fitText(o.q, { w: a.w - 360 - xk, h: hh - 36, max: 52, font: 'Hand' })}</div></div>`, { anim: 'wipe', x: a.x, y: a.y, w: a.w, at: 0, d: -0.35 });
  S.add(`<div style="width:150px;height:150px;border-radius:50%;background:${RED};border:6px solid ${NAVY};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Marker;color:${CREAM};line-height:1"><span style="font-size:64px">${o.m}</span><span style="font-size:26px">MARKAH</span></div>`, { anim: 'stamp', x: a.x + a.w - 176, y: a.y + hh / 2 - 75, w: 150, at: 0, d: 0.1, z: 4 });
  const th = o.tip ? (L ? 110 : 150) : 0, b = { x: a.x, y: a.y + hh + 26, w: a.w, h: a.h - hh - 26 - (th ? th + 24 : 0) };
  split(b, n, L && n > 3 ? 2 : 1, 18).forEach((c, i) => {
    const [t, at, mk1 = 1] = o.items[i];
    S.add(`<div class="card notape" style="height:${c.h}px;display:flex;align-items:center;gap:20px;padding:10px 22px"><div style="width:${c.w - (mk1 ? 220 : 60)}px">${fitText(t, { w: c.w - (mk1 ? 230 : 70), h: c.h - 34, max: 54 })}</div></div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: c.x, y: c.y, w: c.w, at: q(at), d: -0.1 });
    if (mk1) S.add(`<div style="background:${NAVY};color:${GOLD};font-family:Marker;font-size:44px;border-radius:16px;padding:6px 0;text-align:center">✓ ${mk1}</div>`, { anim: 'stamp', x: c.x + c.w - 146, y: c.y + c.h / 2 - 38, w: 120, at: q(at), d: 0.55, z: 3, sfx: i ? 'pop' : 'ding' });
  });
  if (th) S.add(`<div class="card notape navy" style="height:${th}px;display:flex;align-items:center;gap:18px;padding:8px 22px"><div style="width:74px;flex:none">${D.bulb()}</div>${fitText(o.tip[0], { w: a.w - 190, h: th - 30, max: 48, c: CREAM })}</div>`, { anim: 'slideU', x: a.x, y: a.y + a.h - th, w: a.w, at: q(o.tip[1]), d: 0 });
});
// half-way score check for Kertas 1
export const mk1 = () => mk({ id: 'separuh', tag: 'separuh', bg: 'grid', transition: 'wipe', chrome: false, lines: ['Separuh jalan! Dapat berapa markah setakat ini?'], tail: 0.5 }, (S, D) => {
  S.add(fitText('SEPARUH <span class="hl">JALAN!</span>', { w: 1000, h: 200, max: 128, font: 'Marker', a: 'center' }), { anim: 'pop', x: 40, y: 330, w: 1000, at: 0, d: -0.3 });
  S.add(`<div class="card gold" style="height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-family:Marker;font-size:64px">MARKAH ANDA</div><div style="font-family:Marker;font-size:190px;line-height:1;color:${RED}">?/4</div></div>`, { anim: 'pop', x: 140, y: 570, w: 800, at: 0.3, pulse: [{ at: 0.75 }] });
  S.add(pic(D.star(), 180, 180), { anim: 'pop', x: 110, y: 1010, w: 180, at: 0.5, wob: { a: 6, f: 0.7 } }); S.add(pic(D.crown(), 220, 180), { anim: 'pop', x: 430, y: 1010, w: 220, at: 0.6, wob: { a: 4, f: 0.6 } }); S.add(pic(D.star(), 180, 180), { anim: 'pop', x: 790, y: 1010, w: 180, at: 0.7, wob: { a: -6, f: 0.7 } });
});
// ---------------------------------------------------------------- closing: product + follow/subscribe (voice from the CTA bank, 0 credits)
import { ctaLine, PRICE } from './epcta5.js';
const NAME = { b1: 'PAKEJ NOTA', b2: 'PAKEJ KERTAS 1', b3: 'PAKEJ KERTAS 2', b4: 'BANK SOALAN LENGKAP', b5: 'PAKEJ PETA MINDA', b6: 'NOTA + BANK SOALAN', b7: 'PAKEJ LENGKAP' };
const book = (D, x, y, c, l1, l2, r = 0) => `<g transform="rotate(${r} ${x + 130} ${y + 170})">${D.R.rect(x, y, 260, 340, { fill: c, strokeWidth: 6 })}${D.R.rect(x + 26, y + 44, 208, 120, { fill: PAPER, strokeWidth: 4 })}<text x="${x + 130}" y="${y + 98}" font-family="Marker" font-size="40" text-anchor="middle" fill="${NAVY}">${l1}</text><text x="${x + 130}" y="${y + 142}" font-family="Marker" font-size="32" text-anchor="middle" fill="${RED}">${l2}</text>${[210, 244, 278].map((v) => D.R.line(x + 40, y + v, x + 220, y + v, { strokeWidth: 5, stroke: c === GOLD ? NAVY : CREAM })).join('')}</g>`;
const mind = (D, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${[[60, 60], [340, 60], [60, 280], [340, 280]].map(([a, b], i) => `<path d="M200 170 Q${(a + 200) / 2} ${b} ${a} ${b}" fill="none" stroke="${[RED, GOLD, GOLD, RED][i]}" stroke-width="12"/>`).join('')}${D.R.ellipse(200, 170, 190, 100, { fill: NAVY, strokeWidth: 5 })}<text x="200" y="184" font-family="Marker" font-size="40" text-anchor="middle" fill="${CREAM}">BAB</text>${[[60, 60], [340, 60], [60, 280], [340, 280]].map(([a, b], i) => D.R.ellipse(a, b, 112, 74, { fill: i % 3 ? GOLD : PAPER, strokeWidth: 5 })).join('')}</g>`;
export const produkSvg = (D, b) => {
  const W = (s) => `<svg viewBox="0 0 640 400">${s}</svg>`;
  if (b === 'b1') return W(book(D, 80, 30, GOLD, 'NOTA', 'TING. 4', -6) + book(D, 300, 30, RED, 'NOTA', 'TING. 5', 5));
  if (b === 'b5') return W(D.R.rect(70, 14, 500, 372, { fill: PAPER, strokeWidth: 6 }) + mind(D, 120, 30, 1));
  if (b === 'b2') return W(book(D, 80, 30, GOLD, 'KERTAS 1', 'TING. 4', -6) + book(D, 300, 30, RED, 'KERTAS 1', 'TING. 5', 5));
  if (b === 'b3') return W(book(D, 80, 30, GOLD, 'KERTAS 2', 'STRUKTUR', -6) + book(D, 300, 30, RED, 'KERTAS 2', 'ESEI', 5));
  if (b === 'b4') return W(book(D, 80, 30, GOLD, 'KERTAS 1', 'OBJEKTIF', -6) + book(D, 300, 30, RED, 'KERTAS 2', 'ESEI', 5));
  if (b === 'b6') return W(book(D, 80, 30, GOLD, 'NOTA', 'T4 + T5', -6) + book(D, 300, 30, RED, 'BANK', 'SOALAN', 5));
  return W(book(D, 20, 34, GOLD, 'NOTA', 'T4 + T5', -7) + book(D, 360, 34, RED, 'BANK', 'SOALAN', 7) + D.R.rect(190, 90, 260, 220, { fill: PAPER, strokeWidth: 6 }) + mind(D, 210, 108, 0.55));
};
export const produk = (key) => {
  const l = ctaLine(key), b = { y1: 'b1', y5: 'b5', y2: 'b2', y3: 'b3', y4: 'b4', y7: 'b7' }[key] || key.slice(0, 2), yt = key[0] === 'y';
  const t = l.text, f = (w, d = 0) => Math.min(0.97, Math.max(0, t.indexOf(w)) / t.length) + d;
  return mk({ id: 'produk', tag: 'produk', bg: 'dots', transition: 'paper', chrome: false, lead: 0.45, tail: 0.35, lines: [l], product: b }, (S, D) => {
    const L = land(S);
    S.add(`<div style="height:130px;display:flex;align-items:center;justify-content:center">${fitText(`Bantuan <span class="red">ulang kaji</span>`, { w: L ? 1700 : 960, h: 130, max: 96, font: 'Marker', a: 'center' })}</div>`, { anim: 'wipe', x: L ? 100 : 60, y: L ? 100 : 230, w: L ? 1720 : 960, at: 0, d: -0.3 });
    const p = L ? { x: 120, y: 250, w: 900, h: 560 } : { x: 90, y: 380, w: 900, h: 480 };
    S.add(pic(produkSvg(D, b), p.w, p.h), { anim: 'pop', x: p.x, y: p.y, w: p.w, at: 0, d: 0.15, wob: { a: 1.2, f: 0.5 } });
    const c = L ? { x: 1080, w: 740 } : { x: 60, w: 960 };
    S.add(`<div class="card notape" style="height:120px;display:flex;align-items:center;justify-content:center">${fitText(NAME[b], { w: c.w - 80, h: 90, max: 78, font: 'Marker', a: 'center' })}</div>`, { anim: 'slideU', x: c.x, y: L ? 270 : 890, w: c.w, at: f('Pakej') || f('Bank') || 0.3 });
    S.add(`<div style="display:flex;justify-content:center"><div style="background:${RED};border:6px solid ${NAVY};border-radius:26px;padding:8px 54px;font-family:Marker;font-size:110px;line-height:1.1;color:${CREAM};box-shadow:8px 9px 0 ${NAVY}">${PRICE[b]}</div></div>`, { anim: 'pop', x: c.x, y: L ? 440 : 1040, w: c.w, at: f(PRICE[b], -0.02) });
    S.add(`<div style="text-align:center;white-space:nowrap"><span class="pill" style="font-size:${L ? 46 : 52}px">PM ${yt ? 'di TikTok: ' : ''}@titiksejarah.my</span></div>`, { anim: 'pop', x: c.x, y: L ? 650 : 1215, w: c.w, at: Math.max(f('PM kami'), f('Mesej kami'), 0.5) });
  });
};
export const akhir = (key) => mk({ id: 'akhir', tag: 'akhir', chrome: false, bg: 'lined', transition: 'zoom', lead: 0.7, tail: 0.9, lines: [ctaLine(key)] }, (S, D) => {
  const yt = key[0] === 's', L = land(S);
  S.endCard({ cta: yt ? 'Subscribe' : 'Follow' });
  const heart = `<svg viewBox="0 0 60 60"><path d="M30 52 C6 34 4 14 18 10 C26 8 30 16 30 18 C30 16 34 8 42 10 C56 14 54 34 30 52 Z" fill="${RED}"/></svg>`, save = `<svg viewBox="0 0 60 60"><path d="M14 6 H46 V54 L30 40 L14 54 Z" fill="${NAVY}"/></svg>`, share = `<svg viewBox="0 0 60 60"><path d="M34 8 L56 28 L34 48 V36 C18 36 10 42 4 52 C6 32 16 22 34 20 Z" fill="${NAVY}"/></svg>`, say = `<svg viewBox="0 0 60 60"><path d="M6 8 H54 V42 H28 L14 55 V42 H6 Z" fill="${NAVY}"/></svg>`;
  const it = yt ? [[heart, 'LIKE'], [say, 'KOMEN'], [share, 'KONGSI']] : [[heart, 'LIKE'], [save, 'SIMPAN'], [share, 'KONGSI']];
  it.forEach(([ic, t], i) => S.add(`<div class="card gold notape" style="height:92px;padding:6px 18px;display:flex;align-items:center;justify-content:center;gap:14px"><div style="width:52px">${ic}</div><div style="font-family:Marker;font-size:40px">${t}</div></div>`, { anim: 'pop', x: (L ? 880 : 60) + i * 326, y: L ? 740 : 160, w: 308, at: 0, d: 0.5 + i * 0.35, sfx: i ? false : 'pop' }));
});
// ---------------------------------------------------------------- episode
export const TEMPO = 1.14;   // engine default (Bab 10) is 1.10; local time-stretch, free to change later
// kind: 't' teaching/intro/revision (TikTok), 'q' quiz. o.close = [product key, follow key]
export function makeT5(o) {
  const sb = o.short || o.sub || '', pf = { chip: o.chip || `T5 BAB ${o.bab}${o.no ? ` • ${o.no}` : ''}`, sub: sb };
  if (sb.length > 28) throw new Error(`${o.id}: header text too long (${sb.length} > 28): ${sb}`);
  return {
    id: o.id, file: o.file, title: o.title, header: pf, src: o.src || SRC5(o.bab, o.no), voice: { tempo: TEMPO, ...(o.voice || {}) }, sfxSet: 'b', t5: { bab: o.bab, no: o.no, close: o.close, name: o.name, cap: o.cap, hook: o.scenes[0].kitHook, chip: o.coverChip || `SEJARAH TING. 5 · BAB ${o.bab}`, badge: o.badge || (o.id[0] === 'q' ? ['KUIZ', o.no] : o.no ? ['TOPIK', o.no] : /uk$/.test(o.id) ? ['ULANG', 'KAJI'] : ['BAB', String(o.bab)]), coverSub: o.coverSub || o.sub },
    lead: 0.75, music: { key: 60, bpm: 104, variant: 0, ...(o.music || {}) }, introSfx: o.introSfx === undefined ? 'intro' : o.introSfx,
    scenes: [...o.scenes, produk(o.close[0]), akhir(o.close[1])].map(compile),
  };
}
