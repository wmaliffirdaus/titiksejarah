// YouTube 16:9 – Bab 3 Pengenalan. Same scenes + narration as ep301 (cached voice); every scene re-laid out for 1920×1080.
import base from './ep301.js';
import { NAVY, GOLD, RED, NOW, head, rows, widescreen, plane } from './bab3.js';

export default widescreen(base, {
  hook(S, { D }) {
    S.text('8 DISEMBER <span class="red">1941</span>', { ...NOW, size: 'title', x: 70, y: 110, w: 900, style: 'font-size:104px' });
    S.text('Pantai Kuala Pak Amat, Kota Bharu', { ...NOW, size: 'label', x: 80, y: 250, w: 900, style: 'font-size:50px' });
    S.add(plane(D), { ...NOW, x: 120, y: 360, w: 520, rot: 10 });
    const at = S.map({ bounds: [[99.4, 0.9], [104.9, 6.9]], w: 600 }, { ...NOW, x: 1180, y: 60, w: 600 });
    S.pin(at, 102.24, 6.13, '<b>Kota Bharu</b>', { ...NOW, color: RED, size: 1.1, fs: 42, left: true });
    S.pin(at, 103.82, 1.35, '<b>Singapura</b>', { at: 1, d: 0.2, color: GOLD, size: 1.05, fs: 40, left: true });
    S.stamp('15 FEB 1942', { x: 500, y: 640, w: 520, at: 1, d: 0.6, fs: 84, style: 'text-align:center;white-space:nowrap' });
    S.add(D.question(), { anim: 'pop', x: 1060, y: 600, w: 110, at: 1, d: 3.6 });
  },
  title(S, { D }) {
    S.mascot({ x: 160, y: 260, w: 400, at: 0.55, say: 'Jom kenali kisah <b class="red">perang</b> yang mengubah negara kita!', bx: 140, by: 700, bw: 460 });
    S.add('<span class="pill">BAB 3</span>', { anim: 'pop', x: 720, y: 170, w: 400, at: 0, d: -0.3 });
    S.text('KONFLIK DUNIA<br>&amp; PENDUDUKAN <span class="red">JEPUN</span><br>DI NEGARA KITA', { size: 'title', x: 720, y: 270, w: 1150, at: 0, d: 0.3, dur: 1.4, style: 'font-size:84px' });
    S.svg(D.underline(620), { x: 720, y: 600, w: 620, at: 0, d: 1.5, dur: 0.6 });
    S.text('Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 720, y: 650, w: 1100, at: 0.5, style: 'font-size:46px' });
  },
  'garis-masa'(S, { D }) {
    head(S, 'Garis Masa <span class="hl">Bab 3</span>');
    const X = (y) => 150 + (y - 1910) * 40;   // 1910→150, 1950→1750
    S.add(`<svg viewBox="0 0 1700 120"><line x1="40" y1="60" x2="1660" y2="60" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>${[1910, 1920, 1930, 1940, 1950].map((y) => `<line x1="${X(y) - 100}" y1="42" x2="${X(y) - 100}" y2="78" stroke="${NAVY}" stroke-width="6"/>`).join('')}</svg>`, { anim: 'wipe', x: 100, y: 560, w: 1700, at: 0, d: 0, dur: 1.0, sfx: 'pencil' });
    [1910, 1920, 1930, 1940, 1950].forEach((y) => S.text(String(y), { size: 'label', x: X(y) - 60, y: 650, w: 120, align: 'center', at: 0, d: 0.5, style: 'font-size:42px' }));
    const block = (a, b, col, txtCol, label, y, at, d) => S.add(`<div style="height:130px;background:${col};border:5px solid ${NAVY};border-radius:18px;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:36px;line-height:1.05;text-align:center;color:${txtCol}">${label}</div>`, { anim: 'pop', x: X(a), y, w: Math.max(220, (b - a) * 40), at, d });
    block(1914, 1918, RED, '#FFFDF7', 'PD1<br>1914–1918', 400, 0, 1.6);
    block(1939, 1945, NAVY, GOLD, 'PD2<br>1939–1945', 400, 1, 0.6);
    block(1942, 1946, GOLD, NAVY, 'JEPUN<br>1942–1945', 720, 2, 0.8);
    S.add(plane(D), { anim: 'slideR', x: 1000, y: 230, w: 300, at: 1, d: 0.2, rot: -6 });
    S.card('<div class="t-body" style="font-size:40px">Pendudukan Jepun: <b>15 Feb 1942 – 12 Sept 1945</b></div>', { anim: 'slideU', x: 100, y: 740, w: 900, at: 2, d: 1.6 });
  },
  penting(S, { D }) {
    S.text('Kenapa <span class="hl">PENTING</span>?', { size: 'title', x: 70, y: 140, w: 900, at: 0, d: -0.2, style: 'font-size:88px' });
    S.add(D.bulb(), { anim: 'pop', x: 1600, y: 120, w: 190, at: 0, d: 0.4 });
    const card = (n, txt, x, at, color) => S.card(`<div class="t-big" style="font-size:110px;color:${color}">${n}</div><div class="t-body" style="font-size:46px">${txt}</div>`, { anim: 'slideU', x, y: 330, w: 540, at, rot: n === 2 ? 0 : (n === 1 ? -1.5 : 1.5) });
    card(1, '<span class="hl">Penderitaan rakyat</span> semasa perang', 70, 0.45, RED);
    card(2, '<span class="hl">Keberanian</span> rakyat pelbagai kaum', 690, 1.05, NAVY);
    card(3, 'Semangat <span class="hl">nasionalisme</span> membara', 1310, 2.1, RED);
    S.add(D.star(), { anim: 'pop', x: 1720, y: 330, w: 110, at: 2.5, pulse: [2.6] });
  },
  subtopik(S) {
    head(S, '9 SUBTOPIK');
    const T = ['Nasionalisme sebelum Perang Dunia', 'Latar Belakang Perang Dunia', 'Perang Dunia Kedua', 'PD2 di Asia Pasifik', 'Faktor kedatangan Jepun', 'Dasar pendudukan Jepun', 'Perjuangan menentang Jepun', 'Nasionalisme tempatan', 'Selepas kekalahan Jepun'];
    const grp = [1, 1, 1, 1, 2, 2, 2, 3, 3];
    rows(S, T.map((t, i) => [`3.${i + 1}`, t, grp[i] + (i - grp.indexOf(grp[i])) * 0.12]), { bw: 100, fs: 36, wide: { cols: 3, y0: 250, gap: 205, bw: 100, fs: 34 } });
  },
  penutup(S, { D }) {
    S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 70, y: 150, w: 900, at: 0, d: -0.2, style: 'font-size:96px' });
    S.mascot({ x: 140, y: 320, w: 420, at: 0, d: 0.1 });
    S.arrow(640, 520, 860, 560, { at: 0, d: 0.6, color: RED, bend: -0.25 });
    S.card('<div class="t-label" style="color:#C93436">Seterusnya</div><div class="t-h2" style="font-size:60px">3.1 Nasionalisme Sebelum Perang Dunia</div>', { x: 900, y: 420, w: 900, at: 0, d: 0.8 });
  },
}, { meta: { id: 'yt301', file: 'YT_Bab3_01_Introduction' }, auto: [] });
