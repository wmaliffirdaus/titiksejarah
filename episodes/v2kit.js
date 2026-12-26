// Drawing helpers shared by the version-2 chapters (Bab 6 onward). Doodle-notebook look, brand palette + established doodle greys/greens.
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, ALL, BORNEO } from './b4lib.js';
import { nb, mkr, pill, head, road } from './widelib.js';
export const CREAM = '#F3EBDD', GREY = '#B8BFCC', WOOD = '#B98A5A', GREEN = '#5E7D3A', LN = '#3F5DA8';
export { NAVY, GOLD, RED, PAPER, NOW, MALAYA, ALL, BORNEO };
const mk = (x, y, s, size, c = NAVY, a = 'middle') => `<text x="${x}" y="${y}" font-family="Marker" font-size="${size}" fill="${c}" text-anchor="${a}">${s}</text>`;

export const body = (t, fs = 44, a = 'left', c = NAVY) => `<div class="t-body" style="font-size:${fs}px;line-height:1.14;text-align:${a};color:${c}">${nb(t)}</div>`;
export const card = (html, o = {}) => `<div class="card notape ${o.color || ''}" style="padding:${o.pad || '18px 26px'};box-sizing:border-box;${o.h ? `height:${o.h}px;display:flex;flex-direction:column;justify-content:center;` : ''}">${html}</div>`;
export const bubble = (t, fs = 46) => `<div class="bubble" style="font-size:${fs}px;text-align:center">${t}</div>`;
export const num = (t, fs = 200, c = RED, a = 'left') => `<div class="t-big" data-fit="4" style="font-family:Marker;font-size:${fs}px;color:${c};white-space:nowrap;line-height:1;text-align:${a}">${t}</div>`;
export const slab = (t, fs = 150, c = RED) => `<div style="background:${c};border:8px solid ${c === RED ? CREAM : NAVY};outline:5px solid ${NAVY};border-radius:16px;padding:12px 24px;color:${c === GOLD ? NAVY : CREAM};text-align:center;white-space:nowrap"><div data-fit="70" style="font-family:Marker;font-size:${fs}px;line-height:1.1">${t}</div></div>`;
// one-line Marker text that shrinks to fit the element width minus `pad`
export const one = (t, fs, c = NAVY, a = 'left', pad = 0) => `<div data-fit="${pad}" style="font-family:Marker;font-size:${fs}px;line-height:1.1;white-space:nowrap;color:${c};text-align:${a}">${t}</div>`;
// cream stage so navy hair, songkok and trousers stay visible on a navy page
export const stage = (S, x, y, w, h, o = {}) => S.add(`<div style="height:${h}px;box-sizing:border-box;background:${CREAM};border:6px solid ${GOLD};border-radius:26px"></div>`, { anim: 'pop', x, y, w, sfx: false, z: 0, ...o });
export const ground = (S, o = {}) => S.add(`<div style="height:10px;background:${NAVY};border-radius:6px"></div>`, { anim: 'fade', x: 40, y: 858, w: 1840, at: 'start', d: -0.2, sfx: false, ...o });
// a row of people (or any drawings) sliding in one after another
export const row = (S, list, o) => list.forEach((p, i) => S.add(p, { anim: 'slideU', x: o.x + i * o.step, y: o.y, w: o.w, at: o.at, d: (o.d || 0) + i * (o.gap ?? 0.12), sfx: i ? false : 'pop', out: o.out, z: o.z }));
// drawing + name label underneath, in one element
export const who = (svg, name, sub, w = 260, fs = 38) => `<div style="display:flex;flex-direction:column;align-items:center"><div style="width:${w}px">${svg}</div><div class="ntag" style="margin-top:-10px;text-align:center"><div class="n" style="font-size:${fs}px">${name}</div>${sub ? `<div class="s" style="font-size:${Math.round(fs * 0.82)}px">${sub}</div>` : ''}</div></div>`;
// picture on the left, text on the right, inside one card
export const line = (ic, iw, t, fs = 44, o = {}) => `<div class="card notape ${o.color || ''}" style="display:flex;align-items:center;gap:24px;padding:${o.pad || '14px 24px'};box-sizing:border-box;${o.h ? `height:${o.h}px` : ''}"><div style="width:${iw}px;flex:none">${ic}</div><div class="t-body" style="font-size:${fs}px;line-height:1.12">${nb(t)}</div></div>`;
// a stack of such cards, each on its own cue. items: [svg, iconWidth, html, cue, color?]
export const stack = (S, items, o) => items.forEach(([ic, iw, t, at, color], i) => S.add(line(ic, iw, t, o.fs || 46, { h: o.h, color }), { anim: o.anim || 'slideR', x: o.x, y: o.y + i * (o.h + (o.gap ?? 20)), w: o.w, at, out: o.out }));
// numbered progress board: circles 1..n, `cur` highlighted at cue. Shows the viewer where we are in a long list.
export const steps = (S, n, cur, cue, o = {}) => {
  const c = (i, on) => `<div style="width:62px;height:62px;border-radius:50%;box-sizing:border-box;border:5px solid ${NAVY};background:${i === cur && on ? RED : i < cur || (i === cur && on) ? GOLD : PAPER};color:${i === cur && on ? CREAM : NAVY};font-family:Marker;font-size:34px;display:flex;align-items:center;justify-content:center">${i}</div>`;
  S.add(`<div style="display:flex;gap:9px;justify-content:flex-end">${Array.from({ length: n }, (_, i) => c(i + 1, true)).join('')}</div>`, { anim: 'fade', x: o.x ?? 1210, y: o.y ?? 108, w: o.w ?? 640, at: cue, d: o.d ?? -0.1, sfx: false, out: o.out });
};
// before | after split with a dashed line between
export const vsplit = (S, o = {}) => S.add(`<div style="height:${o.h ?? 640}px;border-left:7px dashed ${NAVY}"></div>`, { anim: 'fade', x: o.x ?? 956, y: o.y ?? 220, w: 10, at: o.at ?? 'start', sfx: false, out: o.out });

// ---------- doodles ----------
export const fire = () => `<svg viewBox="0 0 160 200"><path d="M80 192 C 20 188 6 140 34 100 C 40 122 52 122 54 108 C 48 70 74 44 82 8 C 98 40 134 66 132 110 C 142 104 142 92 140 84 C 164 130 146 188 80 192 Z" fill="${RED}" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round"/><path d="M80 186 C 52 184 44 158 60 134 C 66 148 74 142 76 124 C 96 142 112 162 104 174 C 98 184 90 186 80 186 Z" fill="${GOLD}"/></svg>`;
export const boom = (D, t = '') => `<svg viewBox="0 0 300 260"><path d="M150 8 L178 66 L238 30 L226 94 L292 110 L236 146 L270 206 L200 190 L176 250 L142 194 L82 236 L88 172 L16 176 L66 130 L10 84 L82 84 L70 24 L124 62 Z" fill="${GOLD}" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round"/>${t ? mk(152, 148, t, 44, RED) : ''}</svg>`;
export const moon = () => `<svg viewBox="0 0 200 200"><path d="M130 14 A90 90 0 1 0 186 130 A72 72 0 0 1 130 14 Z" fill="${GOLD}" stroke="${NAVY}" stroke-width="6"/></svg>`;
export const phone = (D) => `<svg viewBox="0 0 240 200">${D.R.path('M40 180 L60 90 L180 90 L200 180 Z', { fill: NAVY, strokeWidth: 5 })}${D.R.circle(120, 136, 62, { fill: PAPER, strokeWidth: 5 })}${D.R.path('M20 70 Q20 26 120 26 Q220 26 220 70 L220 90 L170 90 L166 66 L74 66 L70 90 L20 90 Z', { fill: RED, strokeWidth: 5 })}</svg>`;
export const pipe = (D) => `<svg viewBox="0 0 300 180">${D.R.rect(10, 60, 120, 50, { fill: GREY, strokeWidth: 5 })}${D.R.rect(170, 60, 120, 50, { fill: GREY, strokeWidth: 5 })}${D.R.rect(112, 50, 24, 70, { fill: RED, strokeWidth: 4 })}${D.R.rect(164, 50, 24, 70, { fill: RED, strokeWidth: 4 })}<path d="M136 70 Q150 20 146 8 M150 76 Q158 30 170 16 M150 100 Q146 150 134 172 M156 100 Q166 146 178 168" stroke="#6E8BC8" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`;
export const lorry = (D, c = RED) => `<svg viewBox="0 0 360 220">${D.R.rect(14, 50, 210, 116, { fill: c, strokeWidth: 5 })}${D.R.path('M226 80 L296 80 L340 126 L340 166 L226 166 Z', { fill: GOLD, strokeWidth: 5 })}${D.R.rect(250, 94, 44, 34, { fill: '#DCE3EE', strokeWidth: 4 })}${[70, 180, 288].map((x) => D.R.circle(x, 174, 56, { fill: NAVY, strokeWidth: 5 }) + D.R.circle(x, 174, 20, { fill: PAPER })).join('')}</svg>`;
export const planeDrop = (D) => `<svg viewBox="0 0 420 300">${D.R.path('M30 100 Q60 70 150 74 L300 74 Q350 78 380 60 L396 20 L412 20 L404 84 Q392 112 320 116 L120 118 Q50 122 30 100 Z', { fill: GREY, strokeWidth: 5 })}${D.R.path('M170 96 L250 170 L280 170 L240 96 Z', { fill: NAVY, strokeWidth: 5 })}${[[90, 170], [150, 210], [70, 240], [200, 230], [250, 262], [140, 270], [310, 200], [350, 250]].map(([x, y], i) => `<g transform="rotate(${i * 23} ${x} ${y})">${D.R.rect(x - 14, y - 10, 28, 20, { fill: PAPER, strokeWidth: 3 })}</g>`).join('')}</svg>`;
export const moneybag = (D, t = '$') => `<svg viewBox="0 0 220 240">${D.R.path('M80 60 Q20 110 20 170 Q20 230 110 230 Q200 230 200 170 Q200 110 140 60 Z', { fill: GOLD, strokeWidth: 6 })}${D.R.path('M76 14 Q110 34 144 14 L140 60 L80 60 Z', { fill: GOLD, strokeWidth: 6 })}${D.R.line(74, 60, 146, 60, { strokeWidth: 10, stroke: RED })}${mk(110, 178, t, t.length > 1 ? 56 : 96, RED)}</svg>`;
export const fort = (D) => `<svg viewBox="0 0 300 260">${D.R.rect(40, 130, 220, 116, { fill: WOOD, strokeWidth: 5 })}${D.R.rect(96, 40, 108, 90, { fill: PAPER, strokeWidth: 5 })}${D.R.poly([[80, 44], [150, 6], [220, 44]], { fill: RED, strokeWidth: 5 })}${D.R.rect(126, 66, 48, 34, { fill: NAVY, strokeWidth: 3 })}${D.R.rect(128, 176, 44, 70, { fill: NAVY, strokeWidth: 4 })}${[60, 86, 204, 230].map((x) => D.R.line(x, 134, x, 242, { strokeWidth: 3 })).join('')}</svg>`;
export const cassava = (D) => `<svg viewBox="0 0 260 180">${[[30, 60, 10], [60, 100, -6], [40, 138, 4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 90} ${y})">${D.R.path(`M${x} ${y} Q${x + 60} ${y - 26} ${x + 150} ${y - 6} Q${x + 190} ${y} ${x + 150} ${y + 8} Q${x + 60} ${y + 26} ${x} ${y} Z`, { fill: WOOD, strokeWidth: 5 })}</g>`).join('')}</svg>`;
export const ladder = (D, n = 5) => `<svg viewBox="0 0 200 ${n * 70 + 40}">${D.R.line(40, 10, 40, n * 70 + 30, { strokeWidth: 12, stroke: WOOD })}${D.R.line(160, 10, 160, n * 70 + 30, { strokeWidth: 12, stroke: WOOD })}${Array.from({ length: n }, (_, i) => D.R.line(40, 50 + i * 70, 160, 50 + i * 70, { strokeWidth: 12, stroke: WOOD })).join('')}</svg>`;
export const speaker = (D) => `<svg viewBox="0 0 240 200">${D.R.path('M20 76 L80 76 L190 20 L190 180 L80 124 L20 124 Z', { fill: RED, strokeWidth: 6 })}${D.R.rect(50, 124, 34, 60, { fill: NAVY, strokeWidth: 4 })}<path d="M206 66 Q226 100 206 134" stroke="${NAVY}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
export const flag = (D, c1 = RED, t = '') => `<svg viewBox="0 0 280 260">${D.R.line(24, 10, 24, 254, { strokeWidth: 9 })}${D.R.rect(28, 16, 236, 130, { fill: c1, strokeWidth: 5 })}${t ? mk(146, 98, t, Math.min(56, Math.floor(330 / t.length)), c1 === GOLD || c1 === PAPER ? NAVY : CREAM) : ''}</svg>`;
export const sheet = (D, title, n = 6, o = {}) => `<svg viewBox="0 0 420 520">${D.R.rect(14, 14, 392, 492, { fill: o.fill || PAPER, strokeWidth: 6 })}${D.R.rect(14, 14, 392, 84, { fill: o.c || NAVY, strokeWidth: 5 })}${mk(210, 72, title, Math.min(48, Math.floor(610 / title.length)), GOLD)}${Array.from({ length: n }, (_, i) => D.R.line(50, 146 + i * 56, i % 3 === 2 ? 270 : 370, 146 + i * 56, { strokeWidth: 5, stroke: GREY, roughness: 0.8 })).join('')}</svg>`;
export const mapIcon = (S, D, w = 300) => D.map({ bounds: MALAYA, w, land: S.land }).svg;

// final score card, shown over the quiz board on TEN_END (line 4 of the last quiz scene)
export const score = (S, D, at) => {
  S.add(`<div class="card gold notape" style="padding:30px">${mkr('MARKAH ANDA', 84, NAVY, 'center')}<div style="font-family:Marker;font-size:300px;line-height:1.1;text-align:center;color:${RED}">?/10</div></div>`, { anim: 'pop', x: 110, y: 210, w: 800, at: 4.02, d: 0.1, sfx: 'ding' });
  S.add(bubble('Tulis di<br><b class="red">KOMEN</b>', 56), { anim: 'pop', x: 960, y: 260, w: 340, at: at(4, 'markah') });
  S.add(`<div class="card notape">${mkr('Kongsi dengan<br><span class="red">rakan sekelas!</span>', 44, NAVY, 'center')}</div>`, { anim: 'pop', x: 940, y: 540, w: 400, at: at(4, 'kongsikan') });
};
// winding road with stops drawn one by one. stops: [x, y, label, text, cue, icon svg, icon width, icon height above the stop, last?]
export const trail = (S, D, stops, o = {}) => {
  S.svg(road(D, `M-40 ${stops[0][1] + 60} C 40 ${stops[0][1] + 60} ${stops[0][0] - 80} ${stops[0][1]} ${stops[0][0]} ${stops[0][1]}`), { ...NOW, ...(o.from != null ? { at: o.from, d: 0, anim: 'draw' } : {}), x: 0, y: 0, w: 1920, sfx: false });
  stops.forEach(([x, y, yr, t, c, ic, iw, dy], i) => {
    if (i) { const [a, b] = stops[i - 1]; S.svg(road(D, `M${a} ${b} C ${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`), { x: 0, y: 0, w: 1920, at: c, d: -0.35, dur: 0.6, sfx: 'pencil', z: 1 }); }
    const tw = o.tw || 300, lx = Math.max(20, Math.min(x - tw / 2, 1900 - tw));
    S.add(`<div style="width:58px;height:58px;border-radius:50%;background:${i === stops.length - 1 ? GOLD : RED};border:7px solid ${NAVY}"></div>`, { anim: 'pop', x: x - 36, y: y - 36, w: 72, at: c, z: 4 });
    S.add(pill(yr, o.pfs || 46), { anim: 'pop', x: x - 150, y: y + 44, w: 300, at: c, d: 0.05, sfx: false, z: 4 });
    if (t) S.add(body(t, o.fs || 38, 'center'), { anim: 'fade', x: lx, y: y + 138, w: tw, at: c, d: 0.2, sfx: false, z: 4 });
    if (ic) S.add(ic, { anim: 'pop', x: Math.min(x - iw / 2, 1880 - iw), y: y - dy, w: iw, at: c, d: 0.15, sfx: false, z: 4 });
  });
};
// "count your marks" card with ten empty circles (line l)
export const tenIntro = (S, l, at) => {
  S.add(mkr('Kira markah anda!', 110, GOLD, 'center'), { anim: 'pop', x: 100, y: 130, w: 1720, at: l });
  for (let i = 0; i < 10; i++) S.add(`<div style="width:134px;height:134px;box-sizing:border-box;border-radius:50%;background:${CREAM};border:8px solid ${GOLD};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:66px;color:${NAVY}">${i + 1}</div>`, { anim: 'pop', x: 120 + i * 171, y: 360, w: 134, at: at(l, 'sepuluh'), d: i * 0.07, sfx: i % 3 ? false : 'pop' });
  S.add(mkr('10 soalan kuiz sepanjang video ini', 76, CREAM, 'center'), { anim: 'wipe', x: 100, y: 600, w: 1720, at: at(l, 'kuiz') });
};
export const TEN_START = { text: 'Kira markah anda: ada **sepuluh soalan** kuiz sepanjang video ini!', src: ['B6v2', 0, 3] };
// recap page header "7.1  Title", leaves when the next line starts (last = stays)
export const recap = (S, k, n, t, last) => S.add(`<div style="display:flex;align-items:center;gap:30px;white-space:nowrap"><span class="pill" style="font-size:56px">${n}</span>${mkr(t, 60)}</div>`, { anim: 'wipe', x: 100, y: 100, w: 1700, at: k, d: k ? 0 : -0.3, out: last ? undefined : { at: k + 1, d: -0.15 }, sfx: false });
// ten key words: [word, clue, cue]
export const keywords = (S, L, l, at, title) => {
  head(S, title || `${L.length} kata kunci <span class="red">wajib ingat</span>`, { at: l, d: l ? 0 : -0.3 });
  L.forEach(([k, s, w], i) => S.add(`<div class="card notape ${i % 3 ? '' : 'gold'}" style="height:118px;padding:8px 26px;display:flex;align-items:center;justify-content:space-between;white-space:nowrap">${mkr(k, 44)}<span class="t-label red" style="font-size:40px">${s}</span></div>`, { anim: 'pop', x: 80 + (i % 2) * 895, y: 210 + Math.floor(i / 2) * 134, w: 870, at: at(l, w) }));
};
// three or four people sitting behind the negotiating table, all in one element
export const people = (list, w = 180, gap = 0) => `<div style="display:flex;justify-content:center;gap:${gap}px">${list.map((p) => `<div style="width:${w}px;flex:none">${p}</div>`).join('')}</div>`;
export const O = (k) => ({ at: k, d: -0.15 });
export { nb, mkr, pill, head };
