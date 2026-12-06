// Shared doodles + settings for Bab 3 episodes (Chapter 1 notebook style and pacing).
export const NAVY = '#172C63', GOLD = '#F5C928', RED = '#C93436', PAPER = '#FFFDF7';
export const BIG = (t, o = {}) => `<div style="font-family:Marker;font-size:${o.fs || 96}px;line-height:1.02;text-align:center;color:${o.color || NAVY}">${t}</div>`;
export const NOW = { anim: 'none', at: 'start', d: -0.35 };   // visible from the very first frame

// Burung tekukur dalam sangkar emas (doodle).
export function cage(D) {
  const R = D.R;
  let s = R.circle(200, 34, 40, { stroke: NAVY, strokeWidth: 5 });
  s += R.path('M60 230 Q60 64 200 56 Q340 64 340 230', { stroke: NAVY, strokeWidth: 5, fill: 'none' });
  // perch + bird
  s += R.line(90, 400, 310, 400, { stroke: NAVY, strokeWidth: 7 });
  s += R.path('M248 356 L320 392 L312 404 L240 376 Z', { fill: '#EAE0CC', strokeWidth: 3 });
  s += R.ellipse(200, 356, 150, 92, { fill: PAPER, strokeWidth: 3.5 });
  s += R.path('M168 344 Q214 318 262 356 Q218 372 172 368 Z', { fill: '#EAE0CC', strokeWidth: 2.5 });
  s += R.path('M120 316 Q126 352 152 360 L158 324 Z', { fill: NAVY, strokeWidth: 2 });
  s += R.circle(136, 300, 60, { fill: PAPER, strokeWidth: 3.5 });
  s += R.poly([[108, 304], [86, 316], [110, 318]], { fill: GOLD, strokeWidth: 2.5 });
  s += R.circle(128, 296, 9, { fill: NAVY, strokeWidth: 1 });
  s += R.path('M126 306 Q122 322 126 330', { stroke: '#3F5DA8', strokeWidth: 4 });            // air mata
  s += R.line(186, 400, 182, 416, { stroke: RED, strokeWidth: 5 }) + R.line(214, 400, 218, 416, { stroke: RED, strokeWidth: 5 });
  // golden bars over the bird
  for (let x = 72; x <= 328; x += 32) s += R.path(`M200 58 Q${x} 80 ${x} 230 L${x} 460`, { stroke: GOLD, strokeWidth: 7, roughness: 0.6 });
  s += R.ellipse(200, 230, 284, 34, { stroke: GOLD, strokeWidth: 7, fill: 'none' });
  s += R.rect(44, 456, 312, 46, { fill: GOLD, strokeWidth: 4 });
  s += R.rect(74, 502, 252, 22, { fill: GOLD, strokeWidth: 3.5 });
  return `<svg viewBox="0 0 400 540" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}

// Akhbar Melayu lama (doodle).
export function akhbar(D, head, o = {}) {
  const R = D.R;
  let s = R.rect(10, 10, 380, 480, { fill: PAPER, strokeWidth: 4 });
  s += R.rect(28, 28, 344, 80, { fill: NAVY, strokeWidth: 3 });
  s += D.txt(200, 82, head, { font: 'Marker', weight: 400, size: o.hs || 40, color: GOLD });
  s += D.txt(200, 146, o.sub || 'AKHBAR MELAYU', { font: 'Caveat', size: 34, color: RED });
  for (let c = 0; c < 3; c++) for (let r = 0; r < 10; r++) {
    const x = 34 + c * 116, y = 186 + r * 28, w = 92 - ((r * 7 + c * 11) % 30);
    s += R.line(x, y, x + w, y, { strokeWidth: 3, stroke: '#3F5DA8', roughness: 0.7 });
  }
  return `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}


// Chapter 1 pacing + natural, fluent narration (no extra speed-up, steadier delivery).
export const CH1 = {
  music: { key: 60, bpm: 104, variant: 0 },
  voice: { style: 0.3, stability: 0.45, speed: 1.0, tempo: 1.06, maxpause: 0.24 },   // maxpause: hesitation pauses trimmed (0 credits)
  introSfx: 'whoosh',
  lead: 0.55, gap: 0.4, tail: 0.45,
  transition: 'paper',
  cam: [1.0, 1.04],
};

// ---------------------------------------------------------------------------------------------
// Chapter 1 LONG-FORM format (user choice): Intro · one 3–4 min episode per subtopic · Revision.
// Same notebook look as episodes/ep01–ep06; pacing/voice = CH1 above.
const LRED = '#EBA9A3', LNAVY = '#3F5DA8', STONE = '#E2D7C0', KHAKI = '#C9B98A';

// Page heading (top of the notebook page).
export const head = (S, html, o = {}) => S.wide
  ? S.text(html, { size: 'h2', x: 70, y: 130, w: 1780, at: 0, d: -0.3, ...o, ...(o.wide || {}) })
  : S.text(html, { size: 'h2', x: 70, y: 295, w: 940, at: 0, d: -0.3, ...o });

// "Ini Titik Sejarah, Subtopik 3.x: …" title card with the official mascot (DP image, unaltered).
export function titleCard(S, D, no, html, o = {}) {
  if (S.wide) {   // 16:9: mascot left, pill + title right
    S.mascot({ x: 200, y: 230, w: 400, at: 0, d: 0.6 });
    S.add(`<span class="pill">${no}</span>`, { anim: 'pop', x: 720, y: 230, w: 1100, at: 0, d: -0.3 });
    const nl = (html.match(/<br>/g) || []).length + 1, fsz = Math.round((o.fs || 66) * 1.05);
    S.text(`<span style="font-size:${fsz}px;line-height:1.1">${html}</span>`, { size: 'h2', x: 720, y: 330, w: 1120, at: 0, dur: 1.4 });
    S.svg(D.underline(560), { x: 720, y: o.wuy || Math.round(350 + nl * fsz * 1.12), w: 560, at: 0, d: 1.3, dur: 0.5 });
    if (o.sub) S.text(o.sub, { size: 'label', x: 720, y: (o.wuy || 640) + 60, w: 1120, at: 0, d: 0.9, style: 'font-size:40px' });
    return;
  }
  S.add(`<div style="text-align:center"><span class="pill">${no}</span></div>`, { anim: 'pop', x: 40, y: 330, w: 1000, at: 0, d: -0.3 });
  S.text(`<span style="font-size:${o.fs || 66}px;line-height:1.1">${html}</span>`, { size: 'h2', x: 40, y: 430, w: 1000, align: 'center', at: 0, dur: 1.4 });
  S.svg(D.underline(520), { x: 280, y: o.uy || 720, w: 520, at: 0, d: 1.3, dur: 0.5 });
  S.mascot({ x: 380, y: o.my || 790, w: 320, at: 0, d: 0.6 });
}

// Numbered rows (list / timeline). items: [badge, html, at, color?]. Badge in a circle (short) or pill (dates).
export function rows(S, items, o = {}) {
  if (S.wide) {   // 16:9: one column up to 5 rows, otherwise two columns; fits y 240–880 unless o.wide overrides
    const w = o.wide || {}, n = items.length, cols = w.cols || (n > 5 ? 2 : 1), per = Math.ceil(n / cols);
    const x0 = w.x0 ?? 70, W = w.w ?? 1780, y0 = w.y0 ?? 250, colW = (W - (cols - 1) * 40) / cols;
    const gap = w.gap ?? Math.min(150, (w.h ?? 630) / per), bw = w.bw ?? Math.min(o.bw ?? 200, 260), fs = w.fs ?? o.fs ?? 40;
    items.forEach(([b, html, at, c], i) => {
      const col = Math.floor(i / per), y = y0 + (i % per) * gap, x = x0 + col * (colW + 40), clr = c || (i % 2 ? NAVY : RED);
      S.add(`<div style="width:${bw}px;min-height:${Math.min(96, gap - 14)}px;border-radius:${bw > 140 ? '22px' : '50%'};background:${clr};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Marker;font-size:${b.length > 9 ? 30 : 38}px;line-height:1.05;color:#F5C928;padding:6px;box-sizing:border-box">${b}</div>`, { anim: 'pop', x, y, w: bw, at, d: o.d ?? 0 });
      S.card(`<div class="t-body" style="font-size:${fs}px;line-height:1.15">${TSfmt(html)}</div>`, { anim: 'slideR', x: x + bw + 20, y: y - 6, w: colW - bw - 20, at, d: (o.d ?? 0) + 0.15, pad: '12px 22px', rot: i % 2 ? 0.6 : -0.6, sfx: 'swish' });
    });
    return;
  }
  const y0 = o.y0 ?? 410, gap = o.gap ?? 165, bw = o.bw ?? 200, fs = o.fs ?? 40;
  items.forEach(([b, html, at, c], i) => {
    const y = y0 + i * gap, col = c || (i % 2 ? NAVY : RED);
    S.add(`<div style="width:${bw}px;min-height:96px;border-radius:${bw > 140 ? '22px' : '50%'};background:${col};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Marker;font-size:${b.length > 9 ? 30 : 38}px;line-height:1.05;color:#F5C928;padding:6px;box-sizing:border-box">${b}</div>`, { anim: 'pop', x: 60, y, w: bw, at, d: o.d ?? 0 });
    S.card(`<div class="t-body" style="font-size:${fs}px;line-height:1.15">${TSfmt(html)}</div>`, { anim: 'slideR', x: 80 + bw, y: y - 6, w: 940 - bw, at, d: (o.d ?? 0) + 0.15, pad: '14px 22px', rot: i % 2 ? 0.8 : -0.8, sfx: 'swish' });
  });
}
const TSfmt = (s) => String(s).replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>').replace(/~~(.+?)~~/g, '<span class="red">$1</span>');

// Two-column comparison cards.
export function duo(S, a, b, o = {}) {
  if (S.wide) {
    const w = o.wide || {}, y = w.y ?? 250, x0 = w.x0 ?? 70, W = w.w ?? 1780, cw = (W - 60) / 2, fs = w.fs ?? (o.fs || 38) + 4;
    S.card(`<div class="t-h3 red" style="text-align:center">${a[0]}</div><div class="t-body" style="font-size:${fs}px;line-height:1.18">${TSfmt(a[1])}</div>`, { anim: 'slideL', x: x0, y, w: cw, at: a[2], rot: -1 });
    S.card(`<div class="t-h3 red" style="text-align:center">${b[0]}</div><div class="t-body" style="font-size:${fs}px;line-height:1.18">${TSfmt(b[1])}</div>`, { anim: 'slideR', x: x0 + cw + 60, y, w: cw, at: b[2], rot: 1 });
    return;
  }
  const y = o.y ?? 420, h = o.h ?? '';
  S.card(`<div class="t-h3 red" style="text-align:center">${a[0]}</div><div class="t-body" style="font-size:${o.fs || 38}px;line-height:1.18">${TSfmt(a[1])}</div>`, { anim: 'slideL', x: 50, y, w: 480, at: a[2], rot: -1.2, style: h });
  S.card(`<div class="t-h3 red" style="text-align:center">${b[0]}</div><div class="t-body" style="font-size:${o.fs || 38}px;line-height:1.18">${TSfmt(b[1])}</div>`, { anim: 'slideR', x: 550, y, w: 480, at: b[2], rot: 1.2, style: h });
}

// Conclusion page: keyword pills + navy summary card + mascot + "Seterusnya" card.
export function kesimpulan(S, D, pills, summary, next, o = {}) {
  head(S, 'Kesimpulan');
  if (S.wide) {   // 16:9: pills + summary left, mascot + "Seterusnya" right
    pills.forEach(([k, at], i) => S.add(`<span class="pill" style="font-size:${k.length > 16 ? 28 : 32}px;white-space:nowrap;background:${i % 2 ? '#FFFDF7' : '#F5C928'}">${k}</span>`, { anim: 'pop', x: 70 + (i % 3) * 380, y: 250 + Math.floor(i / 3) * 96, w: 380, at }));
    const yS = 280 + Math.ceil(pills.length / 3) * 96;
    S.card(`<div class="t-h3" style="text-align:center;color:#F5C928;font-size:46px">${summary[0]}</div>`, { color: 'navy', anim: 'stamp', x: 70, y: yS, w: 1110, at: summary[1] });
    if (next) {
      S.mascot({ x: 1340, y: 190, w: 330, at: next[1], d: -0.2 });
      S.card(`<div class="t-label red">Seterusnya</div><div class="t-h3" style="font-size:46px">${next[0]}</div>`, { x: 1250, y: 600, w: 600, at: next[1], d: 0.3 });
    }
    return;
  }
  pills.forEach(([k, at], i) => S.add(`<span class="pill" style="font-size:${k.length > 14 ? 26 : 30}px;white-space:nowrap;background:${i % 2 ? '#FFFDF7' : '#F5C928'}">${k}</span>`, { anim: 'pop', x: 50 + (i % 3) * 335, y: 400 + Math.floor(i / 3) * 92, w: 335, at }));
  const yS = 420 + Math.ceil(pills.length / 3) * 92;
  S.card(`<div class="t-h3" style="text-align:center;color:#F5C928;font-size:44px">${summary[0]}</div>`, { color: 'navy', anim: 'stamp', x: 80, y: yS, w: 920, at: summary[1] });
  if (next) {
    S.mascot({ x: 70, y: yS + 190, w: 280, at: next[1], d: -0.2 });
    S.card(`<div class="t-label red">Seterusnya</div><div class="t-h3" style="font-size:44px">${next[0]}</div>`, { x: 380, y: yS + 240, w: 620, at: next[1], d: 0.3 });
  }
}

// Silent official brand end card (exactly like Chapter 1).
export const END = { id: 'akhir', chrome: false, transition: 'zoom', lines: [], minDur: 4.6, board: { name: 'Penutup jenama rasmi', visual: 'Gambar profil rasmi Titik Sejarah (imej asal, tidak diubah) di tengah skrin, latar sinar kuning.', doodle: '—', text: 'TITIK SEJARAH · "Kenali sejarah, fahami masa kini." · "Follow untuk lebih banyak ilmu sejarah."', anim: 'Imej DP fade + zoom-in lembut; nama jenama pop; slogan ditulis; butang follow pop.', music: 'Sting jenama penutup; muzik fade-out.' }, draw(S) { S.endCard(); } };

// ---- war-time doodles (rough.js, brand palette) ----
const sv = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
export function plane(D, color = NAVY) {
  const R = D.R;
  let s = R.path('M20 70 Q60 52 250 56 Q290 60 296 70 Q290 80 250 84 Q60 88 20 70 Z', { fill: color });
  s += R.path('M120 64 L170 8 L196 8 L170 64 Z', { fill: color }) + R.path('M120 76 L170 132 L196 132 L170 76 Z', { fill: color });
  s += R.path('M24 70 L6 34 L26 34 L52 62 Z', { fill: color }) + R.circle(150, 70, 18, { fill: RED, strokeWidth: 2 });
  return sv(300, 140, s);
}
export function bomb(D) {
  const R = D.R;
  let s = R.ellipse(70, 110, 90, 150, { fill: NAVY }) + R.poly([[40, 30], [100, 30], [90, 52], [50, 52]], { fill: NAVY });
  s += R.line(70, 176, 70, 196, { stroke: RED, strokeWidth: 5 });
  return sv(140, 200, s);
}
export function tank(D, color = LNAVY) {
  const R = D.R;
  let s = R.rect(20, 100, 280, 60, { fill: NAVY }) + R.path('M40 100 L70 60 L250 60 L280 100 Z', { fill: color });
  s += R.rect(120, 30, 110, 40, { fill: color }) + R.line(230, 46, 320, 40, { strokeWidth: 10 });
  for (let x = 50; x <= 270; x += 44) s += R.circle(x, 130, 34, { fill: STONE, strokeWidth: 2.5 });
  return sv(330, 170, s);
}
export function soldier(D, color = KHAKI, o = {}) {
  const p = D.person({ hat: 'none', shirt: color, pants: o.pants || NAVY, prop: o.prop || 'spear', pose: o.pose || 'hold' });
  const helmet = D.R.path('M50 74 Q50 20 100 18 Q150 20 150 74 Q100 60 50 74 Z', { fill: o.helmet || color }) + D.R.line(40, 74, 160, 74, { strokeWidth: 6 });
  return p.replace(/<\/svg>$/, helmet + '</svg>');
}
export function banknote(D, txt = '10', o = {}) {
  const R = D.R;
  let s = R.rect(10, 10, 300, 150, { fill: o.fill || '#DCE3EE', strokeWidth: 4 }) + R.rect(26, 26, 268, 118, { fill: 'none', strokeWidth: 2 });
  s += D.txt(160, 104, o.label || 'DOLLARS', { font: 'Marker', weight: 400, size: 30, color: NAVY });
  s += D.txt(56, 64, txt, { font: 'Marker', weight: 400, size: 30, color: RED }) + D.txt(264, 136, txt, { font: 'Marker', weight: 400, size: 30, color: RED });
  if (o.tree) s += R.path('M200 60 Q220 30 250 40 M220 58 L224 132', { stroke: '#3A8A4A', strokeWidth: 5 });
  return sv(320, 170, s);
}
export function train(D) {
  const R = D.R;
  let s = R.rect(30, 50, 140, 90, { fill: RED }) + R.rect(170, 80, 120, 60, { fill: NAVY }) + R.rect(200, 40, 30, 40, { fill: NAVY });
  for (const x of [70, 140, 210, 270]) s += R.circle(x, 150, 40, { fill: STONE, strokeWidth: 3 });
  s += R.line(0, 172, 320, 172, { strokeWidth: 5 });
  for (let x = 10; x < 320; x += 30) s += R.line(x, 166, x + 12, 180, { strokeWidth: 3 });
  return sv(320, 190, s);
}
export function flagJP(D) {   // Japanese flag (white field, red disc) – icon only
  const R = D.R;
  return sv(240, 170, R.rect(14, 14, 212, 142, { fill: '#FFFFFF', strokeWidth: 4 }) + R.circle(120, 85, 80, { fill: RED, stroke: RED }) + R.line(14, 14, 14, 168, { strokeWidth: 6 }));
}
export function riceBowl(D) {
  const R = D.R;
  let s = R.path('M20 80 Q140 70 260 80 Q250 170 140 176 Q30 170 20 80 Z', { fill: LNAVY });
  s += R.path('M40 80 Q80 30 140 34 Q200 30 240 80', { fill: '#FFFFFF', strokeWidth: 3 });
  return sv(280, 190, s);
}
export function atom(D) {
  const R = D.R;
  let s = R.circle(150, 150, 40, { fill: RED });
  for (const a of [0, 60, 120]) s += `<g transform="rotate(${a} 150 150)">` + R.ellipse(150, 150, 270, 90, { fill: 'none', stroke: NAVY, strokeWidth: 5 }) + '</g>';
  return sv(300, 300, s);
}
export function radio(D) {
  const R = D.R;
  let s = R.rect(20, 60, 240, 140, { fill: '#C27B3A' }) + R.circle(90, 130, 90, { fill: STONE }) + R.rect(160, 90, 80, 30, { fill: GOLD, strokeWidth: 2 });
  s += R.line(200, 60, 250, 6, { strokeWidth: 4 }) + R.circle(220, 160, 26, { fill: NAVY, strokeWidth: 2 });
  return sv(280, 210, s);
}

// ---------------------------------------------------------------------------------------------
// END-OF-EPISODE QUIZ (user rule, 17 Nov 2026): every subtopic episode ends with a 3-question quiz on THAT subtopic,
// placed after Kesimpulan and before the silent end card. Same look as the Chapter 1 / Bab 3 revision quiz:
// question card, options A–C, 3-2-1 countdown during a 3.4 s pause, tick on the right answer, answer stamp.
// items: [{ q: question (spoken + shown), opts: [A, B, C], a: correct option text, say?: spoken answer }]
export function quiz(S, D, n, q, a, opts, total = 3) {
  if (S.wide) {   // 16:9: question across the top, options below, countdown top-right
    S.add(`<span class="pill" style="font-size:36px">KUIZ · SOALAN ${n}/${total}</span>`, { anim: 'pop', x: 70, y: 135, w: 600, at: 0, d: -0.3 });
    S.card(`<div class="t-h3" style="font-size:${q.length > 80 ? 46 : 52}px">${q}</div>`, { tear: true, anim: 'slideU', x: 70, y: 220, w: 1560, at: 0, d: 0.1 });
    opts.forEach((o, i) => S.card(`<div class="t-body" style="font-size:44px"><b>${'ABC'[i]}.</b> ${o}</div>`, { anim: 'slideR', x: 160, y: 470 + i * 118, w: 1300, at: 0, d: 1.2 + i * 0.3, pad: '10px 24px', notape: true, sfx: 'swish' }));
    ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:150px;height:150px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:88px;color:#172C63">${c}</div>`, { anim: 'pop', x: 1690, y: 200, w: 150, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
    const ai = opts.indexOf(a);
    S.add(D.check(), { anim: 'pop', x: 1480, y: 474 + ai * 118, w: 90, at: 1, sfx: 'ding' });
    const lab = `JAWAPAN: ${'ABC'[ai]} · ${a}`;
    S.stamp(lab, { x: 160, y: 830, w: 1300, at: 1, d: 0.1, fs: lab.length > 40 ? 40 : 46, rot: -2, style: 'text-align:center;white-space:nowrap' });
    return;
  }
  S.add(`<span class="pill" style="font-size:36px">KUIZ · SOALAN ${n}/${total}</span>`, { anim: 'pop', x: 60, y: 300, w: 520, at: 0, d: -0.3 });
  S.card(`<div class="t-h3" style="font-size:${q.length > 80 ? 44 : 50}px">${q}</div>`, { tear: true, anim: 'slideU', x: 60, y: 390, w: 960, at: 0, d: 0.1 });
  opts.forEach((o, i) => S.card(`<div class="t-body" style="font-size:40px"><b>${'ABC'[i]}.</b> ${o}</div>`, { anim: 'slideR', x: 100, y: 700 + i * 130, w: 880, at: 0, d: 1.2 + i * 0.3, pad: '10px 22px', notape: true, sfx: 'swish' }));
  ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:130px;height:130px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:76px;color:#172C63">${c}</div>`, { anim: 'pop', x: 860, y: 260, w: 130, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
  const ai = opts.indexOf(a);
  S.add(D.check(), { anim: 'pop', x: 900, y: 710 + ai * 130, w: 80, at: 1, sfx: 'ding' });
  const lab = `JAWAPAN: ${'ABC'[ai]} · ${a}`;
  S.stamp(lab, { x: 40, y: 1110, w: 1000, at: 1, d: 0.1, fs: lab.length > 36 ? 27 : lab.length > 30 ? 32 : lab.length > 22 ? 38 : 46, style: 'text-align:center;white-space:nowrap' });
}
const NUM = ['satu', 'dua', 'tiga'];
export function quizScenes(items) {
  return items.map((it, i) => ({
    id: 'kuiz' + (i + 1), bg: 'grid', transition: i ? 'paper' : 'wipe', tail: i === items.length - 1 ? 0.8 : undefined,
    lines: [
      { text: `${i ? '' : 'Sebelum itu, jom uji kefahaman anda! '}Soalan ${NUM[i]}: ${it.q}`, pause: 3.4 },
      `Jawapannya: ${it.say || it.a}!${i === items.length - 1 ? ' Berapa markah anda? Kongsi di ruangan komen.' : ''}`,
    ],
    board: { name: `Kuiz ${i + 1}/${items.length}`, visual: 'Kad soalan kertas koyak; tiga pilihan A–C; undur 3-2-1 semasa jeda; tanda semak pada jawapan betul; cop jawapan.', doodle: 'Bulatan undur masa, tanda semak, cop.', text: `SOALAN ${i + 1}/${items.length} · ${it.q} · ${it.opts.map((o, k) => 'ABC'[k] + '. ' + o).join(' · ')} · JAWAPAN: ${'ABC'[it.opts.indexOf(it.a)]}`, anim: 'Soalan naik; pilihan meluncur; undur 3-2-1; jawapan dicop dengan ding.' },
    draw(S, { D }) { quiz(S, D, i + 1, it.q, it.a, it.opts, items.length); },
  }));
}

// ---------------------------------------------------------------------------------------------
// 16:9 YouTube adaptation (user, 2 Dec 2026): reuse an episode's scenes and narration lines UNCHANGED (cached voice = 0 credits)
// and give every scene a widescreen draw. Scenes whose draw only uses wide-aware helpers may be listed in `auto`.
const AUTO = new Set(['tajuk', 'kesimpulan', 'kuiz1', 'kuiz2', 'kuiz3', 'akhir']);
export function widescreen(base, draws, o = {}) {
  const scenes = base.scenes.map((s) => {
    if (draws[s.id]) return { ...s, draw: draws[s.id] };
    if (AUTO.has(s.id) || (o.auto || []).includes(s.id)) return s;
    throw new Error(`widescreen(${base.id}): no 16:9 layout for scene "${s.id}"`);
  });
  return { ...base, ...o.meta, format: 'wide', scenes };
}

// Chapter progress card shown briefly between subtopics in the YouTube chapter video (not a permanent panel).
const SUBT = ['Nasionalisme sebelum Perang', 'Latar Belakang Perang Dunia', 'Perang Dunia Kedua', 'PD2 di Asia Pasifik', 'Kedatangan Jepun', 'Dasar Pendudukan Jepun', 'Menentang Jepun', 'Nasionalisme Tempatan', 'Selepas Jepun Kalah'];
export function petaBab(n, label) {
  return {
    id: `peta-${n}`, chrome: false, bg: 'dots', transition: 'wipe', lines: [], minDur: 2.9,
    board: { name: `Peta bab · ${label}`, visual: 'Kad kemajuan bab: 9 bulatan subtopik, yang semasa disorot merah; tajuk subtopik seterusnya.', doodle: 'Bulatan bernombor, garis putus-putus.', text: `BAB 3 · ${label}`, anim: 'Bulatan pop; bulatan semasa pulse.' },
    draw(S) {
      S.add(`<div style="text-align:center"><span class="pill" style="font-size:40px">BAB 3 · KONFLIK DUNIA &amp; PENDUDUKAN JEPUN</span></div>`, { anim: 'pop', at: 'start', d: -0.3, x: 60, y: 150, w: 1800 });
      S.add(`<svg viewBox="0 0 1700 20"><line x1="10" y1="10" x2="1690" y2="10" stroke="${NAVY}" stroke-width="6" stroke-dasharray="8 18" stroke-linecap="round"/></svg>`, { anim: 'wipe', at: 'start', d: -0.2, dur: 0.8, x: 110, y: 395, w: 1700, sfx: false });
      SUBT.forEach((t, i) => {
        const cur = i + 1 === n, done = i + 1 < n, x = 110 + i * 205;
        S.add(`<div style="width:${cur ? 150 : 120}px;height:${cur ? 150 : 120}px;border-radius:50%;background:${cur ? RED : done ? GOLD : '#FFFDF7'};border:6px solid ${NAVY};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${cur ? 52 : 42}px;color:${cur ? '#FFFDF7' : NAVY}">3.${i + 1}</div>`, { anim: 'pop', at: 'start', d: i * 0.06, x: cur ? x - 15 : x, y: cur ? 330 : 345, w: cur ? 150 : 120, sfx: cur ? 'pop' : false, pulse: cur ? [{ at: 'start', d: 1.1 }] : [] });
      });
      S.add(`<div class="t-title" style="text-align:center;font-size:68px;white-space:nowrap">${n <= 9 ? `Subtopik 3.${n}` : 'Ulang Kaji'}: <span class="red">${label}</span></div>`, { anim: 'wipe', at: 'start', d: 0.7, dur: 0.8, x: 60, y: 560, w: 1800, sfx: false });
    },
  };
}

// One continuous chapter video from several widescreen episodes: keeps each scene's header and source line, drops the
// intermediate end cards, and inserts a short chapter-progress card before each subtopic.
export function chapterVideo(meta, parts) {
  const scenes = [];
  parts.forEach(({ ep, peta }, k) => {
    if (peta) scenes.push({ ...petaBab(peta[0], peta[1]), header: ep.header, src: ep.src });
    ep.scenes.forEach((s) => {
      if (s.id === 'akhir' && k < parts.length - 1) return;
      scenes.push({ ...s, id: `${ep.id}-${s.id}`, header: ep.header, src: s.src || ep.src });
    });
  });
  return { ...parts[0].ep, ...meta, format: 'wide', scenes };
}
