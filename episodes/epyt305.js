// YouTube 16:9 – Bab 3 · Subtopik 3.4. Same scenes, narration and quiz as ep305; every scene re-laid out for 1920×1080.
import base from './ep305.js';
import { NAVY, GOLD, RED, BIG, NOW, head, widescreen, plane, flagJP, soldier } from './bab3.js';

const AS = [[94, -8], [146, 47]];
const K = { tokyo: [139.7, 35.7], korea: [127.0, 37.5], manchuria: [125.3, 43.9], china: [116.4, 39.9], indochina: [105.8, 21.0], filipina: [121.0, 14.6], hongkong: [114.17, 22.3] };
function clock(h, m, label) {
  const ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180;
  const hx = 100 + 46 * Math.sin(ah), hy = 100 - 46 * Math.cos(ah), mx = 100 + 70 * Math.sin(am), my = 100 - 70 * Math.cos(am);
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<line x1="${100 + 80 * Math.sin(a)}" y1="${100 - 80 * Math.cos(a)}" x2="${100 + 90 * Math.sin(a)}" y2="${100 - 90 * Math.cos(a)}" stroke="#172C63" stroke-width="${i % 3 ? 3 : 7}"/>`; }).join('');
  return `<svg viewBox="0 0 200 250"><circle cx="100" cy="100" r="94" fill="#FFFDF7" stroke="#172C63" stroke-width="8"/>${ticks}<line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="#172C63" stroke-width="10" stroke-linecap="round"/><line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="#C93436" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="#C93436"/><text x="100" y="236" font-family="Marker" font-size="44" fill="#172C63" text-anchor="middle">${label}</text></svg>`;
}

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('SIAPA DISERANG <span class="red">DULU?</span>', { fs: 110 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(clock(2, 15, '2.15'), { ...NOW, x: 420, y: 320, w: 280 });
    S.add(clock(3, 25, '3.25'), { ...NOW, x: 1220, y: 320, w: 280 });
    S.add(D.vs(), { ...NOW, x: 890, y: 420, w: 140 });
    S.text('? ? ?', { ...NOW, size: 'h2', x: 360, y: 690, w: 400, align: 'center' });
    S.text('Pearl Harbour', { ...NOW, size: 'h3', x: 1160, y: 690, w: 400, align: 'center' });
    S.add(plane(D), { ...NOW, x: 760, y: 610, w: 400, rot: -6 });
  },
  'perang-pasifik'(S, { D }) {
    S.card('<div class="t-label red" style="text-align:center">1941 – 1945</div><div class="t-h2" style="text-align:center">PERANG PASIFIK</div>', { anim: 'pop', x: 120, y: 200, w: 900, at: 0, d: 2.0 });
    S.add(flagJP(D), { anim: 'pop', x: 1160, y: 180, w: 300, at: 1, d: 0, rot: -4 });
    S.svg(soldier(D), { x: 1500, y: 160, w: 200, at: 1, d: 0.3 });
    S.svg(soldier(D), { x: 1660, y: 180, w: 180, at: 1, d: 0.5, sfx: false });
    S.text('Jepun = <span class="hl">kuasa tentera</span>', { size: 'h2', x: 120, y: 470, w: 1700, align: 'center', at: 1, d: 0.6 });
    S.stamp('IMPERIALISME', { x: 560, y: 640, w: 800, at: 1.75, fs: 90, style: 'text-align:center' });
  },
  faktor(S) {
    head(S, 'Faktor <span class="hl">Peluasan Kuasa</span>');
    const card = (n, h, b, x, at, color) => S.card(`<div class="t-big" style="font-size:100px;color:${color};text-align:center">${n}</div><div class="t-h3" style="font-size:46px;text-align:center">${h}</div><div class="t-body" style="font-size:38px;line-height:1.2;text-align:center">${b}</div>`, { anim: 'slideU', x, y: 260, w: 560, at, pad: '18px 24px', rot: n === 2 ? 0 : (n === 1 ? -1 : 1) });
    card(1, 'Keperluan perindustrian', 'Kurang bergantung kepada Barat; perlu bahan mentah &amp; pasaran', 70, 0.1, RED);
    card(2, 'Pengaruh golongan tentera', 'Kuasai politik (1932) · Jeneral <b>Hideki Tojo</b> PM (Okt 1941)', 680, 1, NAVY);
    card(3, 'Orde Baharu Asia', 'Jepun + Korea + China + Manchuria ➜ seluruh Asia · singkir imperialis Barat', 1290, 2, RED);
  },
  peluasan(S) {
    S.text('Peluasan <span class="hl">Kuasa Jepun</span>', { size: 'h2', x: 1060, y: 200, w: 800, at: 0, d: -0.3 });
    const at = S.map({ bounds: AS, w: 700 }, { x: 140, y: 135, w: 700, at: 0, d: -0.3, dur: 1.0 });
    S.pin(at, ...K.tokyo, '<b>JEPUN</b>', { at: 0, d: -0.1, color: GOLD, size: 1, fs: 36, left: true });
    [['korea', 'Korea 1910', 0.12], ['manchuria', 'Manchuria 1932', 0.38], ['china', 'China 1937', 0.62], ['indochina', 'Indochina 1941', 0.84]].forEach(([k, n, f]) => S.pin(at, ...K[k], `<b>${n}</b>`, { at: f, color: RED, size: 0.95, fs: 34, left: k === 'china' || k === 'indochina' }));
    [['1910', 'Korea', 0.12], ['1932', 'Manchuria', 0.38], ['1937', 'China', 0.62], ['1941', 'Indochina', 0.84]].forEach(([y, n, f], i) => S.card(`<div style="display:flex;gap:24px;align-items:center"><div class="t-h3 red" style="font-size:50px">${y}</div><div class="t-h3" style="font-size:48px">${n}</div></div>`, { anim: 'slideR', x: 1100, y: 330 + i * 130, w: 640, at: f, pad: '10px 24px', rot: i % 2 ? 1 : -1, sfx: 'swish' }));
  },
  sekatan(S) {
    ['Amerika Syarikat', 'British', 'Belanda'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:44px;text-align:center">${n}</div>`, { anim: 'pop', x: 70 + i * 300, y: 160, w: 280, at: 0, d: 0.4 + i * 0.5, rot: i === 1 ? 0 : (i ? 1.5 : -1.5) }));
    S.stamp('SEKATAN EKONOMI', { x: 70, y: 360, w: 880, at: 0.5, fs: 80, style: 'text-align:center;white-space:nowrap' });
    S.text('henti perdagangan · beku harta Jepun', { size: 'label', x: 70, y: 500, w: 880, align: 'center', at: 0.7 });
    S.arrow(970, 400, 1060, 400, { at: 1, d: 0, color: RED });
    S.card('<div class="t-h3" style="text-align:center">Sasaran: <span class="hl">ASIA TENGGARA</span></div>', { color: 'gold', anim: 'slideU', x: 1080, y: 330, w: 770, at: 1, d: 0.6 });
    [['Bijih timah', '#8A93A6'], ['Getah', '#3A8A4A'], ['Bauksit', '#C27B3A'], ['Petroleum', '#172C63']].forEach(([n, c], i) => S.card(`<div style="display:flex;align-items:center;gap:12px"><div style="width:44px;height:44px;border-radius:50%;background:${c};border:4px solid #172C63"></div><div class="t-body" style="font-size:42px">${n}</div></div>`, { anim: 'pop', x: 70 + i * 450, y: 660, w: 420, at: 1, d: 3.0 + i * 0.5, pad: '10px 18px' }));
  },
  pakatan(S, { D }) {
    S.text('Pakatan <span class="hl">Tiga Negara</span> · 1940', { size: 'h2', x: 70, y: 128, w: 1780, at: 0, d: -0.2 });
    ['JEPUN', 'JERMAN', 'ITALI'].forEach((n, i) => S.card(`<div class="t-h3" style="text-align:center">${n}</div>`, { color: i ? '' : 'gold', anim: 'pop', x: 70 + i * 290, y: 290, w: 260, at: 0, d: 0.8 + i * 0.4 }));
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">= KUASA PAKSI</div>', { color: 'navy', anim: 'stamp', x: 170, y: 460, w: 640, at: 0.85 });
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Rundingan tamatkan sekatan ekonomi</div>', { anim: 'slideU', x: 1020, y: 300, w: 830, at: 1, d: 0 });
    S.add(D.cross(), { anim: 'stamp', x: 1365, y: 280, w: 150, at: 1, d: 2.0, sfx: 'stamp' });
    S.stamp('SERANGAN SERENTAK · DIS 1941', { x: 360, y: 690, w: 1200, at: 1.75, fs: 66, style: 'text-align:center;white-space:nowrap' });
  },
  'lapan-dis'(S) {
    S.text('8 DIS 1941 · <span class="red">waktu Tokyo</span>', { size: 'h2', x: 70, y: 128, w: 1780, at: 0, d: -0.2 });
    const R3 = [[2, 15, '2.15', '<b>Pantai Kuala Pak Amat</b>, Kota Bharu', 1, RED], [3, 25, '3.25', '<b>Pearl Harbour</b>, Hawaii (pangkalan tentera laut AS)', 2, NAVY], [4, 0, '4.00', '<b>Singgora</b>, Thailand', 3, NAVY]];
    R3.forEach(([h, m, l, t, at], i) => {
      const x = 70 + i * 610;
      S.add(clock(h, m, l), { anim: 'pop', x: x + 180, y: 240, w: 200, at });
      S.card(`<div class="t-body" style="font-size:42px;line-height:1.15;text-align:center">${t}</div>`, { color: i ? '' : 'gold', anim: 'slideU', x, y: 510, w: 560, at, d: 0.2, rot: i % 2 ? 1 : -1, pad: '14px 22px', sfx: 'swish' });
    });
    S.stamp('BERMULA DI KOTA BHARU!', { x: 410, y: 730, w: 1100, at: 4, d: 0.6, fs: 72, style: 'text-align:center;white-space:nowrap' });
  },
  empayar(S) {
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Pearl Harbour ➜ <span class="hl">lumpuhkan armada AS</span></div>', { anim: 'slideU', x: 1000, y: 150, w: 850, at: 0, d: 0.3 });
    const at = S.map({ bounds: [[94, -8], [146, 40]], w: 760 }, { x: 120, y: 135, w: 760, at: 0, d: 1.2, dur: 1.0 });
    S.pin(at, ...K.filipina, '<b>Filipina</b>', { at: 1, d: 3.6, color: RED, size: 0.9, fs: 32 });
    S.pin(at, ...K.hongkong, '<b>Hong Kong</b>', { at: 1, d: 4.3, color: RED, size: 0.9, fs: 32, left: true });
    S.card('<div class="t-h3" style="font-size:44px">Guam</div>', { anim: 'pop', x: 1000, y: 320, w: 400, at: 1, d: 5.0, pad: '10px 18px' });
    S.card('<div class="t-h3" style="font-size:44px">Pulau Wake</div>', { anim: 'pop', x: 1440, y: 320, w: 410, at: 1, d: 5.6, pad: '10px 18px' });
    S.card('<div class="t-body" style="font-size:42px;color:#FFFDF7;text-align:center">AS isytihar perang ke atas Jepun</div>', { color: 'red', anim: 'slideR', x: 1000, y: 470, w: 850, at: 1, d: 6.8, pad: '12px 18px' });
    S.stamp('EMPAYAR LUAS · APR 1942', { x: 1010, y: 680, w: 820, at: 2, d: 0.8, fs: 50, style: 'text-align:center;white-space:nowrap' });
  },
  korban(S) {
    S.add(BIG('hampir', { fs: 70, color: RED }), { anim: 'pop', x: 60, y: 170, w: 1800, at: 0, d: 0.4 });
    S.add(BIG('<span class="hl">75 JUTA</span> NYAWA', { fs: 170 }), { anim: 'stamp', x: 60, y: 290, w: 1800, at: 0.55, sfx: 'stamp' });
    S.add('<svg viewBox="0 0 960 120">' + Array.from({ length: 12 }, (_, i) => `<g transform="translate(${40 + i * 78} 10)"><circle cx="20" cy="18" r="16" fill="#172C63"/><path d="M0 100 Q20 30 40 100 Z" fill="#172C63"/></g>`).join('') + '</svg>', { anim: 'wipe', x: 360, y: 600, w: 1200, at: 0.7, dur: 1.2, sfx: false });
  },
}, { meta: { id: 'yt305', file: 'YT_Bab3_05_Subtopik_3.4' } });
