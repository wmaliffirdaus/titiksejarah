// YouTube 16:9 – Bab 3 · Subtopik 3.3. Same scenes, narration and quiz as ep304; every scene re-laid out for 1920×1080.
import base from './ep304.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, duo, widescreen, tank, plane, bomb, soldier } from './bab3.js';

const EU = [[-11, 36], [50, 61]];
const C = { berlin: [13.4, 52.5], warsaw: [21.0, 52.2], london: [-0.13, 51.5], paris: [2.35, 48.86], leningrad: [30.3, 59.9], moskva: [37.6, 55.75], stalingrad: [44.5, 48.7], normandy: [-0.6, 49.3], calais: [1.86, 50.95] };
const pill = (t) => `<span class="pill" style="font-size:40px;background:#C93436;color:#FFFDF7">${t}</span>`;

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('<span class="red">1939</span><br>PERANG LAGI!', { fs: 130 }), { ...NOW, x: 60, y: 160, w: 900 });
    S.add(plane(D), { ...NOW, x: 1100, y: 170, w: 560, rot: -10 });
    S.add(bomb(D), { ...NOW, x: 1000, y: 420, w: 100 });
    S.add(tank(D), { ...NOW, x: 1150, y: 450, w: 560 });
    S.stamp('LEBIH DAHSYAT!', { x: 560, y: 720, w: 800, at: 1, d: 0.6, fs: 92, style: 'text-align:center;white-space:nowrap' });
  },
  'dua-medan'(S, { D }) {
    head(S, '2 Medan, <span class="hl">2 Pihak</span>');
    S.svg(D.globe(), { x: 860, y: 240, w: 200, at: 0, d: 0.3 });
    S.card('<div class="t-h3" style="text-align:center">EROPAH <span style="font-size:34px">+ utara Afrika</span></div>', { anim: 'slideL', x: 120, y: 280, w: 680, at: 0, d: 2.6, rot: -1.5 });
    S.card('<div class="t-h3" style="text-align:center">ASIA PASIFIK</div>', { anim: 'slideR', x: 1120, y: 280, w: 680, at: 0, d: 4.8, rot: 1.5 });
    S.card('<div class="t-h3" style="text-align:center">KUASA PAKSI</div><div class="t-body" style="font-size:42px;text-align:center">Jerman · Itali · Jepun</div>', { color: 'gold', anim: 'slideL', x: 120, y: 540, w: 760, at: 1, d: 0, rot: -1 });
    S.add(D.vs(), { anim: 'pop', x: 890, y: 580, w: 140, at: 1, d: 1.6, z: 5 });
    S.card('<div class="t-h3" style="text-align:center;color:#FFFDF7">KUASA BERSEKUTU</div><div class="t-body" style="font-size:42px;text-align:center;color:#FFFDF7">Britain · AS · Perancis · Rusia</div>', { color: 'red', anim: 'slideR', x: 1040, y: 540, w: 760, at: 1, d: 2.2, rot: 1 });
  },
  ideologi(S) {
    S.add(pill('FAKTOR 1'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Ideologi <span class="hl">Baharu</span>', { size: 'h2', x: 360, y: 128, w: 1300, at: 0, d: 0.4 });
    duo(S, ['FASISME', '<b class="red">Itali · Mussolini (1922)</b><br>• negara &gt; individu<br>• nasionalisme melampau<br>• kuasai Habsyah (Ethiopia) &amp; Albania', 1],
      ['NAZISME', '<b class="red">Jerman · Hitler (1933)</b><br>• agungkan bangsa Jerman<br>• ketepikan Versailles<br>• bina semula tentera<br>• duduki Rhineland', 2], { y: 420, fs: 36, wide: { y: 270, fs: 50 } });
  },
  versailles(S, { D }) {
    S.add(pill('FAKTOR 2'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Tidak Puas Hati: <span class="hl">Versailles</span>', { size: 'h2', x: 360, y: 128, w: 1400, at: 0, d: 0.3 });
    S.svg(D.treaty('1919'), { x: 110, y: 270, w: 260, at: 0, d: 1.0 });
    S.stamp('TIDAK ADIL!', { x: 70, y: 620, w: 360, at: 1, d: 0.6, fs: 60, rot: -10, style: 'white-space:nowrap' });
    S.card('<div class="t-body" style="font-size:44px"><b class="red">JERMAN:</b> hilang tanah jajahan + pampasan tinggi</div>', { anim: 'slideR', x: 520, y: 270, w: 900, at: 1, d: 1.0, rot: 1 });
    S.arrow(970, 410, 970, 480, { at: 1, d: 2.6, color: RED });
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">KEMELESETAN &amp; INFLASI</div>', { color: 'navy', anim: 'stamp', x: 520, y: 490, w: 900, at: 1, d: 3.4 });
    S.svg(D.coins(), { x: 1520, y: 430, w: 220, at: 1, d: 3.8 });
    S.card('<div class="t-body" style="font-size:44px"><b class="red">ITALI:</b> tidak dapat tanah jajahan baharu</div>', { anim: 'slideU', x: 520, y: 700, w: 1100, at: 2, d: 0, rot: -1 });
  },
  liga(S, { D }) {
    S.add(pill('FAKTOR 3'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Liga Bangsa-Bangsa <span class="hl">Gagal</span>', { size: 'h2', x: 360, y: 128, w: 1200, at: 0, d: 0.3 });
    S.svg(D.globe(), { x: 1620, y: 300, w: 220, at: 0, d: 0.5 });
    S.add(D.cross(), { anim: 'stamp', x: 1660, y: 340, w: 140, at: 0, d: 1.4, sfx: 'stamp' });
    rows(S, [
      ['1931–33', '**Krisis Manchuria**: Jepun takluk Manchuria', 1],
      ['1932–34', '**Pelucutan Senjata**: Jerman keluar, besarkan tentera', 2],
      ['1935–36', '**Krisis Habsyah**: Itali serang Habsyah', 3],
    ], { y0: 520, gap: 230, bw: 230, fs: 40, wide: { w: 1450, y0: 290, gap: 190, bw: 260, fs: 46 } });
  },
  poland(S) {
    S.text('Perang <span class="hl">Meletus</span>', { size: 'h2', x: 1150, y: 200, w: 700, at: 0, d: -0.2 });
    const at = S.map({ bounds: EU, w: 1000 }, { x: 70, y: 135, w: 1000, at: 0, d: -0.2, dur: 1.0 });
    const [x1, y1] = at(...C.berlin), [x2, y2] = at(...C.warsaw);
    S.pin(at, ...C.berlin, '<b>Jerman</b>', { at: 0, d: 0.6, color: GOLD, size: 0.9, fs: 32 });
    S.arrow(x1 + 10, y1, x2, y2, { at: 0, d: 1.2, color: RED, sw: 12 });
    S.pin(at, ...C.warsaw, '<b>Poland</b>', { at: 0, d: 1.4, color: RED, size: 0.9, fs: 32 });
    S.stamp('SEPT 1939', { x: 1200, y: 360, w: 560, at: 0, d: 2.2, fs: 90, style: 'text-align:center;white-space:nowrap' });
    S.pin(at, ...C.london, '<b>Britain</b>', { at: 1, d: 0, color: NAVY, size: 0.9, fs: 32, left: true });
    S.pin(at, ...C.paris, '<b>Perancis</b>', { at: 1, d: 0.4, color: NAVY, size: 0.9, fs: 32, left: true });
    S.card('<div class="t-body" style="font-size:42px"><b>Britain &amp; Perancis</b> isytihar perang ke atas <b class="red">Jerman</b></div>', { anim: 'slideR', x: 1150, y: 600, w: 700, at: 1, d: 0.8, rot: 1 });
  },
  blitzkrieg(S, { D }) {
    S.text('<span class="hl">BLITZKRIEG</span> <span style="font-size:48px">= serangan kilat</span>', { size: 'h2', x: 70, y: 128, w: 1780, at: 0, d: -0.2 });
    S.add(plane(D), { anim: 'slideR', x: 90, y: 260, w: 340, at: 0, d: 2.6, sfx: 'whoosh' });
    S.arrow(450, 330, 520, 330, { at: 0, d: 3.4, color: RED });
    S.add(tank(D), { anim: 'slideR', x: 540, y: 260, w: 340, at: 0, d: 4.2, sfx: 'swish' });
    S.arrow(900, 330, 970, 330, { at: 0, d: 4.8, color: RED });
    S.svg(soldier(D), { x: 1010, y: 230, w: 170, at: 0, d: 5.4 });
    S.text('udara', { size: 'label', x: 90, y: 470, w: 340, align: 'center', at: 0, d: 2.8 });
    S.text('kereta kebal', { size: 'label', x: 540, y: 470, w: 340, align: 'center', at: 0, d: 4.4 });
    S.text('tentera', { size: 'label', x: 960, y: 500, w: 270, align: 'center', at: 0, d: 5.6 });
    ['Poland', 'Denmark', 'Norway', 'Belanda', 'Belgium', 'Luxembourg', 'Perancis'].forEach((n, i) => S.add(`<span class="pill" style="font-size:36px;background:${i === 6 ? '#C93436' : '#FFFDF7'};color:${i === 6 ? '#FFFDF7' : '#172C63'}">${n}</span>`, { anim: 'stamp', x: i < 4 ? 70 + i * 330 : 1320 + ((i - 4) % 2) * 0 , y: i < 4 ? 590 : 250 + (i - 4) * 110, w: 330, at: 1, d: 0.3 + i * 0.45, sfx: 'stamp' }));
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">Hampir seluruh EROPAH BARAT · 1941</div>', { color: 'navy', anim: 'slideU', x: 70, y: 730, w: 1780, at: 1.8 });
  },
  'britain-itali'(S, { D }) {
    head(S, 'Serangan <span class="hl">Bertambah</span>');
    S.add(plane(D), { anim: 'slideR', x: 100, y: 260, w: 420, at: 0, d: 0, sfx: 'whoosh', rot: 6 });
    [0, 1, 2].forEach((i) => S.add(bomb(D), { anim: 'slideD', x: 190 + i * 100, y: 440 + (i % 2) * 40, w: 64, at: 0, d: 0.6 + i * 0.3, sfx: false }));
    S.card('<div class="t-label red">Sept 1940 – Jun 1941</div><div class="t-h3" style="font-size:50px">Pengeboman Britain</div><div class="t-body" style="font-size:42px">ekonomi Britain terjejas</div>', { anim: 'slideR', x: 620, y: 260, w: 1200, at: 0, d: 1.2, rot: 1 });
    S.card('<div class="t-label red">Jun 1940</div><div class="t-h3" style="font-size:50px">ITALI isytihar perang ke atas Britain &amp; Perancis</div>', { color: 'gold', anim: 'slideU', x: 120, y: 620, w: 1700, at: 1, d: 0, rot: -1 });
  },
  barbarossa(S, { D }) {
    S.text('Operasi <span class="hl">Barbarossa</span>', { size: 'h2', x: 1180, y: 160, w: 680, at: 0, d: -0.2 });
    const at = S.map({ bounds: [[8, 44], [50, 62]], w: 1060 }, { x: 70, y: 135, w: 1060, at: 0, d: 0, dur: 1.0 });
    const [bx, by] = at(...C.berlin);
    S.pin(at, ...C.berlin, '<b>Jerman</b>', { at: 0, d: 0.6, color: GOLD, size: 0.9, fs: 32 });
    [['leningrad', 'Leningrad', 1.42], ['moskva', 'Moscow', 1.62], ['stalingrad', 'Stalingrad', 1.82]].forEach(([k, n, f]) => {
      const [x, y] = at(...C[k]);
      S.arrow(bx + 20, by, x - 10, y, { at: f, color: RED, sw: 10, bend: 0.1 });
      S.pin(at, ...C[k], `<b>${n}</b>`, { at: f, d: 0.3, color: RED, size: 0.9, fs: 32, left: k === 'stalingrad' });
    });
    S.svg(soldier(D), { x: 1220, y: 330, w: 170, at: 1, d: 0, sfx: false });
    S.card('<div class="t-h3" style="text-align:center">&gt; 3 JUTA TENTERA</div>', { color: 'gold', anim: 'stamp', x: 1200, y: 640, w: 640, at: 1, d: 0.6 });
  },
  'tamat-sebab'(S) {
    head(S, 'Bagaimana <span class="hl">Berakhir?</span>');
    [['ROOSEVELT', 'Amerika Syarikat'], ['CHURCHILL', 'Britain'], ['STALIN', 'Rusia']].forEach(([n, c], i) => S.card(`<div class="t-h3" style="font-size:44px;text-align:center">${n}</div><div class="t-label red" style="font-size:36px;text-align:center">${c}</div>`, { anim: 'pop', x: 70 + i * 360, y: 260, w: 330, at: 0, d: 1.6 + i * 1.0, rot: i === 1 ? 0 : (i ? 1.5 : -1.5) }));
    S.text('= KERJASAMA BERSEKUTU', { size: 'h3', x: 70, y: 460, w: 1060, align: 'center', at: 0, d: 4.6 });
    S.add('<svg viewBox="0 0 300 120">' + [30, 110, 190, 260].map((x, i) => `<g transform="translate(${x} ${40 + (i % 2) * 30})"><path d="M0 -26 V26 M-22 -13 L22 13 M-22 13 L22 -13" stroke="#3F5DA8" stroke-width="6" stroke-linecap="round"/></g>`).join('') + '</svg>', { anim: 'slideD', x: 1300, y: 250, w: 420, at: 1, d: 1.0, sfx: false });
    S.card('<div class="t-label red">2 musim sejuk</div><div class="t-h3" style="font-size:48px">Gagal tawan Rusia</div><div class="t-body" style="font-size:40px">kehabisan peluru · minyak · makanan</div>', { anim: 'slideR', x: 1180, y: 450, w: 670, at: 1, d: 0.3, rot: 1 });
  },
  'stalingrad-dday'(S) {
    const at = S.map({ bounds: EU, w: 1000 }, { x: 70, y: 135, w: 1000, at: 0, d: -0.2, dur: 1.0 });
    S.pin(at, ...C.stalingrad, '<b>Stalingrad · Jan 1943</b>', { at: 0, d: 1.0, color: GOLD, size: 0.9, fs: 30, left: true });
    const [nx, ny] = at(...C.normandy), [bx, by] = at(...C.berlin), [mx, my] = at(...C.moskva);
    S.arrow(nx - 120, ny - 40, nx - 6, ny - 6, { at: 1, d: 1.2, color: RED, sw: 10 });
    S.pin(at, ...C.normandy, '<b>Normandy · D-Day</b>', { at: 1, d: 1.6, color: RED, size: 0.9, fs: 30, left: true });
    S.pin(at, ...C.calais, '<span class="red">Calais?</span>', { at: 1, d: 6.0, color: '#FFFDF7', size: 0.7, fs: 26 });
    S.arrow(nx + 10, ny - 10, bx - 20, by + 6, { at: 2, d: 0.3, color: NAVY, sw: 14 });
    S.arrow(mx - 10, my + 10, bx + 30, by + 4, { at: 2, d: 1.2, color: RED, sw: 14 });
    S.pin(at, ...C.berlin, '<b>Berlin</b>', { at: 2, d: 1.8, color: NAVY, size: 0.9, fs: 30 });
    S.card('<div class="t-label red">Jan 1943</div><div class="t-body" style="font-size:40px">von Paulus menyerah di <b>Stalingrad</b></div>', { anim: 'slideR', x: 1140, y: 160, w: 710, at: 0, d: 0.6, rot: 1 });
    S.card('<div class="t-label red">Jun 1944 · D-Day</div><div class="t-body" style="font-size:40px">Bersekutu mendarat di <b>Normandy</b></div>', { anim: 'slideR', x: 1140, y: 360, w: 710, at: 1, d: 0.8, rot: -1 });
    S.text('Hitler mati · April 1945', { size: 'label', x: 1140, y: 570, w: 710, align: 'center', at: 2, d: 3.0 });
    S.stamp('JERMAN MENYERAH KALAH', { x: 1150, y: 670, w: 690, at: 2.8, fs: 42, style: 'text-align:center;white-space:nowrap' });
  },
  iktibar(S, { D }) {
    S.text('<span class="hl">IKTIBAR</span>', { size: 'title', x: 70, y: 150, w: 700, at: 0, d: -0.2 });
    S.add(D.bulb(), { anim: 'pop', x: 1620, y: 140, w: 200, at: 0, d: 0.3 });
    [['Bekerjasama', 0.3], ['Bermuafakat', 0.5], ['Bijak merancang strategi', 0.72]].forEach(([t, f], i) => S.card(`<div style="display:flex;align-items:center;gap:22px"><div class="t-big" style="font-size:90px;color:${i % 2 ? NAVY : RED}">${i + 1}</div><div class="t-h3">${t}</div></div>`, { anim: 'slideL', x: 120 + i * 100, y: 330 + i * 180, w: 1300, at: f }));
  },
}, { meta: { id: 'yt304', file: 'YT_Bab3_04_Subtopik_3.3' } });
