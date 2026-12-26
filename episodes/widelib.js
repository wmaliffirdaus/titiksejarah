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
export const calendar = (D, day, month) => `<svg viewBox="0 0 320 340">${D.R.rect(12, 30, 296, 296, { fill: PAPER, strokeWidth: 6 })}${D.R.rect(12, 30, 296, 74, { fill: RED, strokeWidth: 6 })}${[80, 240].map((x) => D.R.rect(x - 8, 8, 16, 48, { fill: GOLD, strokeWidth: 3 })).join('')}${mk(160, 82, month, 40, { c: CREAM })}${mk(160, 262, day, 160)}</svg>`;
// one stretch of road between two stops, with a dashed centre line. Absolute 1920x1080 coordinates.
export const road = (D, d) => `<svg viewBox="0 0 1920 1080"><path d="${d}" fill="none" stroke="${NAVY}" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CREAM}" stroke-width="42" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 22" data-nodraw="1" class="fadein"/></svg>`;
// representative (kept generic, always shown with an ILUSTRASI label)
export const wakilRaja = (D, i = 0) => D.person({ hat: 'tengkolok', hatColor: [GOLD, RED][i % 2], shirt: PAPER, samping: [RED, GOLD][i % 2] });
export const wakilUmno = (D) => D.person({ hat: 'songkok', shirt: '#3F5DA8', samping: GOLD });
export const wakilBritish = (D) => D.person({ hat: 'hair', shirt: '#F3EBDD', pants: NAVY, sash: RED });

// scene that reuses stored narration: same text and voice as scene `idx` of a finished episode (0 credits), new native drawing
export const reuse = (ep, idx, o) => ({ ...ep.scenes[idx], transition: 'paper', header: ep.header, src: ep.src, srcEp: ep.id, srcIdx: idx, native: true, ...o });
