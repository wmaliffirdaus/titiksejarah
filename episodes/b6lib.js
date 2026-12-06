// Extra doodles for the Bab 6 series (Ancaman Komunis & Darurat). Brand palette + established doodle greys/greens only.
import { NAVY, GOLD, RED, PAPER } from './b4lib.js';
const GREY = '#B8BFCC', GREEN = '#5E7D3A', WOOD = '#B98A5A', CREAM = '#F3EBDD';

// people (generic doodles – label ILUSTRASI where used)
export const soldier = (D, o = {}) => D.person({ hat: 'songkok', hatColor: GREEN, shirt: GREEN, pants: GREEN, prop: 'spear', ...o });
export const police = (D, o = {}) => D.person({ hat: 'songkok', hatColor: NAVY, shirt: GREY, pants: NAVY, ...o });
export const gerila = (D, o = {}) => D.person({ hat: 'chinese', hatColor: GREY, shirt: GREY, pants: NAVY, mood: 'sad', ...o });

// small red star badge (symbol of the communist party, used as a label only)
export const redStar = () => `<svg viewBox="0 0 120 120"><path d="M60 6 L74 44 L114 44 L82 68 L94 108 L60 84 L26 108 L38 68 L6 44 L46 44 Z" fill="${RED}" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round"/></svg>`;

// identity card
export const icCard = (D) => `<svg viewBox="0 0 320 210">${D.R.rect(10, 10, 300, 190, { fill: CREAM })}${D.R.rect(10, 10, 300, 44, { fill: NAVY, strokeWidth: 2 })}<text x="160" y="42" font-family="Marker" font-size="26" fill="${GOLD}" text-anchor="middle">KAD PENGENALAN</text>${D.R.rect(30, 70, 90, 110, { fill: '#DCE3EE', strokeWidth: 2.5 })}${D.R.circle(75, 110, 44, { fill: PAPER, strokeWidth: 2 })}${D.R.line(140, 90, 290, 90, { strokeWidth: 4 })}${D.R.line(140, 120, 280, 120, { strokeWidth: 4 })}${D.R.line(140, 150, 260, 150, { strokeWidth: 4 })}</svg>`;

// house / fenced new village
const house = (D, x, y, c = RED) => D.R.rect(x, y + 40, 80, 60, { fill: PAPER }) + D.R.poly([[x - 10, y + 44], [x + 40, y], [x + 90, y + 44]], { fill: c }) + D.R.rect(x + 30, y + 64, 22, 36, { fill: NAVY, strokeWidth: 2 });
export const kampungBaru = (D) => {
  let s = house(D, 70, 70) + house(D, 200, 50, NAVY) + house(D, 330, 80, RED);
  for (let x = 20; x <= 460; x += 40) s += D.R.line(x, 150, x, 220, { strokeWidth: 4, stroke: WOOD });
  [165, 190, 212].forEach((y) => { s += D.R.line(14, y, 466, y, { strokeWidth: 2.5, stroke: GREY }); });
  for (let x = 40; x <= 440; x += 40) s += `<path d="M${x - 6} 172 l12 12 M${x + 6} 172 l-12 12 M${x - 6} 197 l12 12 M${x + 6} 197 l-12 12" stroke="${NAVY}" stroke-width="2.5"/>`;
  return `<svg viewBox="0 0 480 230">${s}</svg>`;
};
export const hut = (D) => `<svg viewBox="0 0 200 170">${house(D, 50, 30, WOOD)}${D.R.line(10, 132, 190, 132, { strokeWidth: 3 })}</svg>`;

// police station
export const balai = (D, label = 'BALAI POLIS') => `<svg viewBox="0 0 360 250">${D.R.rect(30, 80, 300, 160, { fill: PAPER })}${D.R.rect(20, 50, 320, 40, { fill: NAVY })}<text x="180" y="80" font-family="Marker" font-size="${label.length > 12 ? 24 : 30}" fill="${GOLD}" text-anchor="middle">${label}</text>${D.R.rect(150, 150, 60, 90, { fill: NAVY, strokeWidth: 2 })}${D.R.rect(60, 120, 60, 50, { fill: '#DCE3EE', strokeWidth: 2 })}${D.R.rect(240, 120, 60, 50, { fill: '#DCE3EE', strokeWidth: 2 })}</svg>`;

// train on rails
export const train = (D) => `<svg viewBox="0 0 420 200">${D.R.line(0, 180, 420, 180, { strokeWidth: 5 })}${[30, 90, 150, 210, 270, 330, 390].map((x) => D.R.line(x - 14, 190, x + 14, 170, { strokeWidth: 4, stroke: WOOD })).join('')}${D.R.rect(40, 60, 220, 100, { fill: RED })}${D.R.rect(260, 90, 120, 70, { fill: NAVY })}${D.R.rect(290, 50, 30, 40, { fill: NAVY })}${D.R.rect(70, 80, 50, 40, { fill: '#DCE3EE', strokeWidth: 2 })}${D.R.rect(150, 80, 50, 40, { fill: '#DCE3EE', strokeWidth: 2 })}${[80, 150, 220, 320].map((x) => D.R.circle(x, 166, 34, { fill: GREY, strokeWidth: 3 })).join('')}</svg>`;

// rubber tree with tapping cut + cup
export const rubberTree = (D) => `<svg viewBox="0 0 200 260">${D.R.rect(82, 100, 36, 150, { fill: WOOD })}${D.R.circle(100, 80, 150, { fill: GREEN })}${D.R.path('M84 150 L116 170', { stroke: PAPER, strokeWidth: 5 })}${D.R.path('M110 176 L126 176 L122 196 L114 196 Z', { fill: PAPER, strokeWidth: 2 })}</svg>`;

// tin mine dredge (simple)
export const dredge = (D) => `<svg viewBox="0 0 320 220">${D.R.path('M10 180 Q160 150 310 180 L310 210 L10 210 Z', { fill: '#DCE3EE' })}${D.R.rect(60, 100, 200, 80, { fill: GOLD })}${D.R.rect(110, 50, 100, 50, { fill: RED })}${D.R.line(260, 120, 310, 60, { strokeWidth: 8, stroke: GREY })}<text x="160" y="155" font-family="Marker" font-size="25" fill="${NAVY}" text-anchor="middle">BIJIH TIMAH</text></svg>`;

// radio set
export const radio = (D) => `<svg viewBox="0 0 260 190">${D.R.line(190, 40, 230, 4, { strokeWidth: 5 })}${D.R.rect(10, 40, 240, 140, { fill: WOOD })}${D.R.circle(80, 110, 90, { fill: CREAM, strokeWidth: 3 })}${D.R.rect(150, 70, 80, 30, { fill: GOLD, strokeWidth: 2 })}${D.R.circle(170, 140, 26, { fill: NAVY, strokeWidth: 2 })}${D.R.circle(212, 140, 26, { fill: NAVY, strokeWidth: 2 })}</svg>`;

// leaflet / poster
export const leaflet = (D, t = 'RISALAH') => `<svg viewBox="0 0 200 250">${D.R.rect(14, 14, 172, 222, { fill: PAPER })}<text x="100" y="66" font-family="Marker" font-size="${t.length > 8 ? 26 : 32}" fill="${RED}" text-anchor="middle">${t}</text>${[100, 130, 160, 190].map((y) => D.R.line(40, y, 160, y, { strokeWidth: 3 })).join('')}</svg>`;

// barbed-wire fence strip
export const wire = (D, w = 600) => { let s = ''; [20, 50].forEach((y) => { s += D.R.line(0, y, w, y, { strokeWidth: 3, stroke: GREY }); }); for (let x = 20; x < w; x += 40) s += `<path d="M${x - 7} 12 l14 14 M${x + 7} 12 l-14 14 M${x - 7} 42 l14 14 M${x + 7} 42 l-14 14" stroke="${NAVY}" stroke-width="3"/>`; return `<svg viewBox="0 0 ${w} 70">${s}</svg>`; };

// clock (for curfew)
export const clock = (D, label = '') => `<svg viewBox="0 0 220 240">${D.R.circle(110, 110, 190, { fill: PAPER, strokeWidth: 5 })}${D.R.line(110, 110, 110, 46, { strokeWidth: 8 })}${D.R.line(110, 110, 160, 130, { strokeWidth: 6, stroke: RED })}${label ? `<text x="110" y="232" font-family="Marker" font-size="34" fill="${RED}" text-anchor="middle">${label}</text>` : ''}</svg>`;

// round date/number badge
export const badge = (txt, c = RED, fs = 42) => `<div style="width:120px;height:120px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${fs}px;color:#F5C928">${txt}</div>`;
