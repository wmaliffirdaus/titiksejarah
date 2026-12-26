// Native 16:9 scene kit for the upgraded full-chapter videos (Bab 5 onward): one big picture per scene, filling 1920x1080.
// Doodle-notebook look and brand palette only. Content area x 60-1860, y 100-880 (captions sit at y 892-1012).
import { NAVY, GOLD, RED, PAPER } from './b4lib.js';
const WOOD = '#B98A5A', CREAM = '#F3EBDD';
const mk = (x, y, s, size, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Marker'}" font-size="${size}" font-weight="${o.w || 400}" fill="${o.c || NAVY}" text-anchor="${o.a || 'middle'}">${s}</text>`;

// agreement document: title lines (split by |), text rows, dashed signature line. viewBox 420x540
export const doc = (D, title, o = {}) => {
  const L = title.split('|');
  const rows = Array.from({ length: o.rows ?? 5 }, (_, i) => D.R.line(56, 90 + L.length * 44 + i * 34, i % 3 === 2 ? 270 : 364, 90 + L.length * 44 + i * 34, { strokeWidth: 3, stroke: '#B8BFCC', roughness: 0.8 })).join('');
  return `<svg viewBox="0 0 420 540">${D.R.rect(14, 14, 392, 512, { fill: o.fill || PAPER, strokeWidth: 5 })}${L.map((l, i) => mk(210, 82 + i * 46, l, o.fs || 38, { c: o.c || NAVY })).join('')}${rows}${D.R.line(60, 462, 300, 462, { strokeWidth: 3 })}${mk(62, 498, 'Tandatangan', 28, { font: 'Caveat', w: 700, a: 'start' })}${o.seal ? D.R.circle(346, 452, 78, { fill: RED, strokeWidth: 4 }) + mk(346, 464, o.seal, 26, { c: GOLD }) : ''}</svg>`;
};
// generic pen signature (a scribble, not anyone's real signature)
export const sign = (c = RED) => `<svg viewBox="0 0 260 90"><path d="M8 62 C 30 6 52 10 46 56 C 42 84 64 58 78 40 C 92 20 98 66 112 56 C 130 40 132 30 146 50 C 158 68 172 42 186 46 C 206 52 216 34 252 26" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`;
// long negotiating table seen from the front. viewBox 1800x330
export const longTable = (D) => `<svg viewBox="0 0 1800 330">${D.R.path('M60 40 L1740 40 L1790 110 L10 110 Z', { fill: WOOD, strokeWidth: 5 })}${D.R.rect(20, 110, 1760, 200, { fill: NAVY, strokeWidth: 5 })}${D.R.line(24, 150, 1776, 150, { stroke: GOLD, strokeWidth: 9 })}</svg>`;
export const chair = (D, c = RED) => `<svg viewBox="0 0 200 280">${D.R.rect(34, 14, 132, 150, { fill: c, strokeWidth: 5 })}${D.R.rect(20, 160, 160, 34, { fill: WOOD, strokeWidth: 5 })}${D.R.line(36, 196, 30, 270, { strokeWidth: 9 })}${D.R.line(164, 196, 170, 270, { strokeWidth: 9 })}</svg>`;
// shophouse; the shutter is a separate drawing so it can roll down on the spoken word. viewBox 340x500
export const shop = (D, name, c = GOLD, goods = 0) => {
  const g = [
    () => [0, 1, 2, 3].map((i) => D.R.circle(80 + i * 60, 402, 44, { fill: i % 2 ? GOLD : RED, strokeWidth: 3 })).join(''),
    () => [0, 1, 2].map((i) => D.R.path(`M${60 + i * 80} 424 L${66 + i * 80} 372 L${114 + i * 80} 372 L${120 + i * 80} 424 Z`, { fill: PAPER, strokeWidth: 3 })).join(''),
    () => [0, 1, 2, 3].map((i) => D.R.rect(56 + i * 60, 352, 40, 72, { fill: [RED, GOLD, PAPER, NAVY][i], strokeWidth: 3 })).join(''),
  ][goods % 3]();
  return `<svg viewBox="0 0 340 500">${D.R.rect(14, 60, 312, 430, { fill: CREAM, strokeWidth: 5 })}${D.R.poly([[4, 64], [40, 12], [300, 12], [336, 64]], { fill: c === RED ? NAVY : RED, strokeWidth: 5 })}${[70, 210].map((x) => D.R.rect(x, 88, 60, 74, { fill: '#DCE3EE', strokeWidth: 4 }) + D.R.line(x + 30, 88, x + 30, 162, { strokeWidth: 3 })).join('')}${D.R.rect(26, 182, 288, 50, { fill: c, strokeWidth: 4 })}${mk(170, 218, name, name.length > 10 ? 27 : 32, { c: c === GOLD || c === PAPER ? NAVY : CREAM })}${D.R.rect(36, 246, 268, 240, { fill: '#172C63', strokeWidth: 4 })}${D.R.rect(40, 424, 260, 60, { fill: WOOD, strokeWidth: 4 })}${g}</svg>`;
};
export const shutter = (D) => `<svg viewBox="0 0 276 246">${D.R.rect(4, 4, 268, 238, { fill: '#B8BFCC', strokeWidth: 5 })}${[34, 64, 94, 124, 154, 184, 214].map((y) => D.R.line(8, y, 268, y, { strokeWidth: 3 })).join('')}${D.R.circle(138, 222, 16, { fill: NAVY })}</svg>`;
// tear-off calendar page
export const calendar = (D, day, month) => `<svg viewBox="0 0 320 340">${D.R.rect(12, 30, 296, 296, { fill: PAPER, strokeWidth: 6 })}${D.R.rect(12, 30, 296, 74, { fill: RED, strokeWidth: 6 })}${[80, 240].map((x) => D.R.rect(x - 8, 8, 16, 48, { fill: GOLD, strokeWidth: 3 })).join('')}${mk(160, 82, month, 40, { c: CREAM })}${mk(160, String(day).length > 2 ? 244 : 262, day, String(day).length > 2 ? 104 : 160)}</svg>`;
// one stretch of road between two stops, with a dashed centre line. Absolute 1920x1080 coordinates.
export const road = (D, d) => `<svg viewBox="0 0 1920 1080"><path d="${d}" fill="none" stroke="${NAVY}" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CREAM}" stroke-width="42" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 22" data-nodraw="1" class="fadein"/></svg>`;
// representative (kept generic, always shown with an ILUSTRASI label)
export const wakilRaja = (D, i = 0) => D.person({ hat: 'tengkolok', hatColor: [GOLD, RED][i % 2], shirt: PAPER, samping: [RED, GOLD][i % 2] });
export const wakilUmno = (D) => D.person({ hat: 'songkok', shirt: '#3F5DA8', samping: GOLD });
export const wakilBritish = (D) => D.person({ hat: 'hair', shirt: '#F3EBDD', pants: NAVY, sash: RED });

// scene that reuses stored narration: same text and voice as scene `idx` of a finished episode (0 credits), new native drawing
export const reuse = (ep, idx, o) => ({ ...ep.scenes[idx], transition: 'paper', header: ep.header, src: ep.src, srcEp: ep.id, srcIdx: idx, native: true, ...o });

// ---------- layout helpers ----------
export const nb = (t) => String(t).replace(/(Raja-raja|Raja-Raja|Negeri-negeri|PUTERA-AMCJA|al-Helmi|al-Baqir|Se-Malaya)/g, '<span style="white-space:nowrap">$1</span>');
export const pill = (t, fs = 40) => `<div style="text-align:center"><span class="pill" style="font-size:${fs}px;white-space:nowrap">${t}</span></div>`;
export const mkr = (t, fs, c = NAVY, a = 'left') => `<div style="font-family:Marker;font-size:${fs}px;line-height:1.1;color:${c};text-align:${a}">${nb(t)}</div>`;
export const head = (S, html, o = {}) => S.add(`<div style="font-family:Marker;font-size:${o.fs || 66}px;line-height:1.1;white-space:nowrap;color:${o.c || NAVY}">${html}</div>`, { anim: 'wipe', x: 110, y: o.y ?? 100, w: 1700, at: 'start', d: -0.2, sfx: false, ...o });
// Row/grid of picture panels. Dashed empty frames show how many are coming; each fills on its spoken word.
// items: [svg, icon width, html text, cue, colour?]
export function strip(S, items, o = {}) {
  const cols = o.cols || items.length, gap = o.gap ?? 24, x0 = o.x ?? 60, W = o.w ?? 1800, y0 = o.y ?? 230;
  const rows = Math.ceil(items.length / cols), H = o.h ?? 630, w = (W - gap * (cols - 1)) / cols, h = (H - gap * (rows - 1)) / rows;
  items.forEach(([ic, iw, t, at, color], i) => {
    const x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap);
    if (o.ghost !== false) S.add(`<div style="height:${h}px;box-sizing:border-box;border:5px dashed rgba(23,44,99,.28);border-radius:22px"></div>`, { anim: 'fade', x, y, w, at: o.from ?? 'start', d: 0.1, sfx: false, out: { at, d: 0.1 } });
    const num = o.num === false ? '' : `<div style="position:absolute;left:18px;top:8px;font-family:Marker;font-size:${o.nfs || 64}px;color:${color === 'red' || color === 'navy' ? GOLD : RED}">${i + (o.first || 1)}</div>`;
    S.add(`<div class="card notape ${color || ''}" style="height:${h}px;padding:16px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly">${num}<div style="width:${iw}px">${ic}</div><div class="t-body" style="font-size:${o.fs || 42}px;line-height:1.12;text-align:center">${nb(t)}</div></div>`,
      { anim: 'pop', x, y, w, at, out: o.out, sfx: 'pop' });
  });
}
// Section opener: subtopic number + full textbook title, then the page is revealed. Use with scene lead 3.0.
export function opener(S, tag, title) {
  S.add(`<div style="width:1920px;height:1080px;background:${NAVY};display:flex;align-items:center;justify-content:center;gap:70px"><div style="font-family:Marker;font-size:300px;color:${GOLD};line-height:1">${tag}</div><div style="width:10px;height:360px;background:${RED}"></div><div style="font-family:Marker;font-size:84px;line-height:1.15;color:${CREAM};width:980px">${title}</div></div>`,
    { anim: 'none', at: 'start', d: -0.36, x: 0, y: 0, w: 1920, z: 60, sfx: false, out: { at: 'start', d: 2.05 } });
}
export const tick10 = (done) => `<div style="display:grid;grid-template-columns:repeat(5,74px);gap:14px;justify-content:center">${Array.from({ length: 10 }, (_, i) => `<div style="width:74px;height:74px;box-sizing:border-box;border-radius:50%;border:5px solid ${NAVY};background:${i < done ? GOLD : PAPER};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:34px;color:${NAVY}">${i + 1}</div>`).join('')}</div>`;
// two stored quiz questions in one scene: lines [q, a, q, a]. n0 = number of the first question (1-10), round = 1-5
export function quizPair(S, D, round, n0, qs) {
  head(S, `KUIZ <span class="red">PUSINGAN ${round}</span>`, { fs: 66 });
  S.add(`<div class="card notape" style="padding:24px 20px 30px">${mkr('SOALAN', 44, NAVY, 'center')}<div style="height:18px"></div><div style="height:162px"></div></div>`, { anim: 'pop', x: 1370, y: 200, w: 480, at: 'start', d: 0, sfx: false });
  [n0 - 1, n0, n0 + 1].forEach((k, i) => S.add(tick10(k), { anim: 'none', x: 1370, y: 296, w: 480, at: i === 0 ? 'start' : (i - 1) * 2 + 1, d: i ? 0.05 : -0.1, out: i < 2 ? { at: i * 2 + 1, d: 0.05 } : undefined, sfx: false }));
  S.add(mkr('Kira markah anda!', 46, RED, 'center'), { anim: 'fade', x: 1370, y: 800, w: 480, at: 'start', d: 0.4, sfx: false });
  qs.forEach(([q, a, opts], k) => {
    const L = k * 2, out = k === 0 ? { at: 1.999, d: 0.12 } : (S.tl.lineStarts.length > 4 ? { at: 3.999, d: 0.12 } : undefined), ai = opts.indexOf(a);
    S.add(`<div class="card tear" style="padding:30px 34px 44px">${mkr(`SOALAN ${k + 1}`, 34, RED)}${mkr(q, q.length > 60 ? 50 : 58)}</div>`, { anim: 'slideU', x: 80, y: 200, w: 1230, at: L, d: -0.15, out, style: 'filter:drop-shadow(6px 7px 0 rgba(23,44,99,.85))' });
    opts.forEach((o, i) => S.add(`<div class="card notape" style="padding:10px 30px;height:116px;display:flex;align-items:center;gap:28px">${mkr('ABC'[i], 64, RED)}<div class="t-body" style="font-size:52px">${o}</div></div>`, { anim: 'slideR', x: 120, y: 470 + i * 134, w: 1150, at: L, d: 0.7 + i * 0.25, sfx: 'swish', out }));
    ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:230px;height:230px;border-radius:50%;background:${GOLD};border:9px solid ${NAVY};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:140px;color:${NAVY}">${c}</div>`, { anim: 'pop', x: 1495, y: 530, w: 230, at: L + 0.999, d: 0.2 + i, out: { at: L + 0.999, d: 1.0 + i }, sfx: 'tick' }));
    S.add(`<div class="card gold notape" style="padding:10px 30px;height:116px;display:flex;align-items:center;gap:28px">${mkr('ABC'[ai], 64, RED)}<div class="t-body" style="font-size:52px"><b>${a}</b></div></div>`, { anim: 'pop', x: 120, y: 470 + ai * 134, w: 1150, at: L + 1, sfx: 'ding', out });
    S.add(D.check(), { anim: 'stamp', x: 1140, y: 474 + ai * 134, w: 100, at: L + 1, d: 0.1, sfx: false, out });
    S.add(`<div style="width:300px">${D.star()}</div>`, { anim: 'pop', x: 1460, y: 510, w: 300, at: L + 1, d: 0.15, sfx: false, out });
  });
}

// ---------- more doodles ----------
export const newspaper = (D, name) => `<svg viewBox="0 0 460 560">${D.R.rect(14, 14, 432, 532, { fill: PAPER, strokeWidth: 6 })}${mk(230, 92, name, 50)}${D.R.line(36, 116, 424, 116, { strokeWidth: 6, stroke: RED })}${D.R.rect(40, 140, 180, 150, { fill: GOLD, strokeWidth: 4 })}${[150, 180, 210, 240, 270].map((y) => D.R.line(246, y, 420, y, { strokeWidth: 4, stroke: '#B8BFCC' })).join('')}${[320, 352, 384, 416, 448, 480, 512].map((y) => D.R.line(40, y, 214, y, { strokeWidth: 4, stroke: '#B8BFCC' }) + D.R.line(246, y, 420, y, { strokeWidth: 4, stroke: '#B8BFCC' })).join('')}</svg>`;
export const hall = (D, label, c = RED) => `<svg viewBox="0 0 460 340">${D.R.poly([[20, 110], [230, 14], [440, 110]], { fill: c, strokeWidth: 5 })}${D.R.rect(40, 110, 380, 56, { fill: GOLD, strokeWidth: 5 })}${mk(230, 150, label, Math.min(36, Math.floor(560 / label.length)))}${[60, 144, 228, 312, 372].map((x) => D.R.rect(x, 170, 30, 130, { fill: CREAM, strokeWidth: 4 })).join('')}${D.R.rect(24, 300, 412, 30, { fill: '#B8BFCC', strokeWidth: 5 })}</svg>`;
export const letter = (D) => `<svg viewBox="0 0 300 200">${D.R.rect(10, 10, 280, 180, { fill: PAPER, strokeWidth: 6 })}${D.R.path('M14 16 L150 112 L286 16', { strokeWidth: 6, fill: CREAM })}${D.R.circle(150, 112, 54, { fill: RED, strokeWidth: 4 })}</svg>`;
export const door = (D, label, c = RED, open = false) => `<svg viewBox="0 0 420 620">${D.R.rect(10, 80, 400, 530, { fill: WOOD, strokeWidth: 6 })}${D.R.rect(10, 10, 400, 66, { fill: NAVY, strokeWidth: 6 })}${mk(210, 56, label, Math.min(38, Math.floor(610 / label.length)), { c: GOLD })}${open ? D.R.rect(40, 106, 340, 500, { fill: PAPER, strokeWidth: 5 }) + D.R.poly([[40, 106], [110, 140], [110, 606], [40, 606]], { fill: c, strokeWidth: 5 }) + D.R.poly([[380, 106], [310, 140], [310, 606], [380, 606]], { fill: c, strokeWidth: 5 }) : D.R.rect(40, 106, 168, 500, { fill: c, strokeWidth: 5 }) + D.R.rect(212, 106, 168, 500, { fill: c, strokeWidth: 5 }) + D.R.circle(188, 370, 22, { fill: GOLD }) + D.R.circle(232, 370, 22, { fill: GOLD })}</svg>`;
export const flagRW = (D) => `<svg viewBox="0 0 300 240">${D.R.line(24, 10, 24, 234, { strokeWidth: 9 })}${D.R.rect(28, 16, 250, 72, { fill: RED, strokeWidth: 5 })}${D.R.rect(28, 88, 250, 72, { fill: PAPER, strokeWidth: 5 })}</svg>`;
export const lock = (D) => `<svg viewBox="0 0 200 240">${D.R.path('M50 110 L50 70 Q50 16 100 16 Q150 16 150 70 L150 110', { strokeWidth: 14 })}${D.R.rect(24, 106, 152, 120, { fill: GOLD, strokeWidth: 6 })}${D.R.circle(100, 156, 30, { fill: NAVY })}${D.R.rect(94, 160, 12, 36, { fill: NAVY })}</svg>`;
export const idCard = (D, t = 'WARGANEGARA') => `<svg viewBox="0 0 340 220">${D.R.rect(10, 10, 320, 200, { fill: PAPER, strokeWidth: 6 })}${D.R.rect(10, 10, 320, 50, { fill: NAVY, strokeWidth: 4 })}${mk(170, 46, t, 30, { c: GOLD })}${D.R.circle(80, 118, 56, { fill: '#EFC39A', strokeWidth: 4 })}${D.R.path('M36 196 Q80 134 124 196 Z', { fill: RED, strokeWidth: 4 })}${[96, 126, 156, 186].map((y) => D.R.line(154, y, 306, y, { strokeWidth: 5, stroke: '#B8BFCC' })).join('')}</svg>`;
export const envoy = (D, i) => [D.person({ hat: 'songkok', shirt: '#3F5DA8', samping: GOLD }), D.person({ hat: 'hair', shirt: PAPER, pants: NAVY }), D.person({ hat: 'serban', shirt: GOLD, pants: NAVY }), D.person({ tudung: RED, shirt: GOLD, dress: true }), D.person({ hat: 'hair', shirt: RED, pants: NAVY })][i % 5];
export const boat = (D) => D.ship();
export const ROAD57 = 'M-40 800 C 260 800 330 560 620 560 C 900 560 960 760 1200 740 C 1420 720 1450 470 1700 430';
