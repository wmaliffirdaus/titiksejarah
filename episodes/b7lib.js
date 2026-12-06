// Extra doodles for the Bab 7 series (Usaha ke Arah Kemerdekaan). Brand palette + established doodle greys only.
import { NAVY, GOLD, RED, PAPER } from './b4lib.js';
const GREY = '#B8BFCC', WOOD = '#B98A5A', CREAM = '#F3EBDD';

// school building with a sign
export const school = (D, label = 'SEKOLAH', c = RED) => `<svg viewBox="0 0 360 260">${D.R.rect(30, 90, 300, 160, { fill: PAPER })}${D.R.poly([[14, 96], [180, 20], [346, 96]], { fill: c })}${D.R.rect(80, 104, 200, 36, { fill: GOLD, strokeWidth: 2 })}<text x="180" y="131" font-family="Marker" font-size="${label.length > 10 ? 18 : 24}" fill="${NAVY}" text-anchor="middle">${label}</text>${D.R.rect(155, 170, 50, 80, { fill: NAVY, strokeWidth: 2 })}${D.R.rect(60, 165, 60, 44, { fill: '#DCE3EE', strokeWidth: 2 })}${D.R.rect(240, 165, 60, 44, { fill: '#DCE3EE', strokeWidth: 2 })}${D.R.line(180, 20, 180, -4, { strokeWidth: 3 })}</svg>`;

// sailing boat – Parti Perikatan logo idea (kapal layar)
export const sailboat = (D) => `<svg viewBox="0 0 300 260">${D.R.path('M30 190 L270 190 L230 240 L70 240 Z', { fill: WOOD })}${D.R.line(150, 20, 150, 190, { strokeWidth: 6 })}${D.R.poly([[156, 30], [156, 180], [262, 180]], { fill: PAPER })}${D.R.poly([[144, 50], [144, 180], [60, 180]], { fill: GOLD })}${D.R.path('M10 250 Q60 236 110 250 T210 250 T300 250', { stroke: NAVY, strokeWidth: 4 })}</svg>`;

// ballot box
export const ballot = (D) => `<svg viewBox="0 0 240 220">${D.R.rect(30, 80, 180, 130, { fill: CREAM })}${D.R.rect(80, 84, 80, 10, { fill: NAVY, strokeWidth: 2 })}${D.R.rect(90, 20, 60, 70, { fill: PAPER, strokeWidth: 2.5 })}${D.R.path('M104 54 L116 68 L138 36', { stroke: RED, strokeWidth: 6 })}<text x="120" y="170" font-family="Marker" font-size="30" fill="${NAVY}" text-anchor="middle">UNDI</text></svg>`;

// round date/number badge (same as Bab 6)
export const badge = (txt, c = RED, fs = 42) => `<div style="width:120px;height:120px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${fs}px;color:#F5C928">${txt}</div>`;
export const GREY_ = GREY;
