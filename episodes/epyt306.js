// YouTube 16:9 – Bab 3 · Subtopik 3.5. Same scenes, narration and quiz as ep306; every scene re-laid out for 1920×1080.
import base from './ep306.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, widescreen, plane, flagJP, tank } from './bab3.js';

const MY = [[99.3, 0.9], [104.9, 7.4]];
const T = { kotabharu: [102.24, 6.13], singgora: [100.6, 7.2], patani: [101.25, 6.87], jitra: [100.42, 6.27], alorsetar: [100.37, 6.12], penang: [100.33, 5.41], ipoh: [101.08, 4.6], kl: [101.69, 3.14], jb: [103.76, 1.49], kuantan: [103.33, 3.81] };
const B = { miri: [113.99, 4.4], kuching: [110.34, 1.55], sibu: [111.82, 2.29], labuan: [115.24, 5.28], jesselton: [116.07, 5.98], sandakan: [118.07, 5.84] };
function tin(D) { const R = D.R; return `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">${R.poly([[20, 120], [60, 60], [150, 50], [200, 110], [140, 140]], { fill: '#8A93A6' })}${R.poly([[60, 60], [100, 20], [150, 50]], { fill: '#C4CAD6' })}</svg>`; }
function rubber(D) { const R = D.R; return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">${R.rect(80, 60, 40, 170, { fill: '#C27B3A' })}${R.ellipse(100, 50, 190, 100, { fill: '#3A8A4A' })}${R.path('M86 150 L114 165', { strokeWidth: 3 })}${R.path('M100 168 Q100 186 104 196', { stroke: '#FFFFFF', strokeWidth: 6 })}${R.rect(92, 196, 26, 30, { fill: '#FFFDF7', strokeWidth: 2.5 })}</svg>`; }
const pill = (t) => `<span class="pill" style="font-size:40px;background:#C93436;color:#FFFDF7">${t}</span>`;

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('KENAPA JEPUN <span class="red">DATANG?</span>', { fs: 116 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(tin(D), { ...NOW, x: 160, y: 340, w: 320 });
    S.add(rubber(D), { ...NOW, x: 540, y: 290, w: 280 });
    S.text('bijih timah', { ...NOW, size: 'label', x: 160, y: 590, w: 320, align: 'center' });
    S.text('getah', { ...NOW, size: 'label', x: 540, y: 620, w: 280, align: 'center' });
    S.add(D.arrow(10, 60, 230, 60, { w: 240, h: 120, color: RED, sw: 12, bend: 0.2 }), { ...NOW, x: 900, y: 400, w: 260 });
    S.add(flagJP(D), { ...NOW, x: 1260, y: 320, w: 380 });
    S.stamp('SASARAN JEPUN!', { x: 560, y: 720, w: 800, at: 1, d: 0.3, fs: 88, style: 'text-align:center;white-space:nowrap' });
  },
  propaganda(S, { D }) {
    rows(S, [['8 DIS 1941', '**Tanah Melayu**', 0.15], ['16 DIS 1941', '**Sarawak** &amp; **Sabah**', 0.6]], { y0: 300, gap: 150, bw: 250, fs: 46, wide: { cols: 1, x0: 70, w: 820, y0: 170, gap: 140, bw: 280, fs: 46 } });
    S.text('PROPAGANDA', { size: 'h2', x: 980, y: 160, w: 870, align: 'center', at: 1, d: 0 });
    S.add('<div class="bubble" style="text-align:center;font-family:Marker;font-size:48px">“Semangat Asia”</div>', { anim: 'pop', x: 990, y: 270, w: 420, at: 1, d: 2.3, rot: -2 });
    S.add('<div class="bubble" style="text-align:center;font-family:Marker;font-size:46px">“Asia untuk Orang Asia”</div>', { anim: 'pop', x: 1430, y: 300, w: 420, at: 1, d: 3.4, rot: 2 });
    S.svg(D.shield(), { x: 260, y: 520, w: 200, at: 2, d: 0 });
    S.card('<div class="t-h2" style="text-align:center">Jepun = <span class="hl">pembela negara Asia</span></div>', { color: 'gold', anim: 'slideR', x: 520, y: 580, w: 1300, at: 2, d: 0.4 });
  },
  faktor1(S, { D }) {
    S.add(pill('FAKTOR 1'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Sumber <span class="hl">Bahan Mentah</span>', { size: 'h2', x: 360, y: 128, w: 1400, at: 0, d: 0.3 });
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Untuk <b>perindustrian</b> (Pembaharuan Meiji) &amp; <b>operasi tentera</b></div>', { anim: 'slideU', x: 70, y: 250, w: 1780, at: 1, d: 0, pad: '12px 22px' });
    S.add(tin(D), { anim: 'pop', x: 80, y: 460, w: 240, at: 2, d: 0.6 });
    S.add(rubber(D), { anim: 'pop', x: 330, y: 400, w: 200, at: 2, d: 1.4 });
    S.card('<div class="t-label red">Tanah Melayu</div><div class="t-body" style="font-size:40px;line-height:1.15">Utama dunia: <span class="hl">bijih timah &amp; getah</span><br>+ emas · bijih besi · arang batu · bauksit</div>', { anim: 'slideR', x: 570, y: 420, w: 700, at: 2, d: 0.2, rot: 1, pad: '12px 20px' });
    S.card('<div class="t-label red">Sarawak</div><div class="t-h3" style="font-size:48px">MINYAK<br>Miri &amp; Lutong</div>', { color: 'gold', anim: 'slideU', x: 1340, y: 420, w: 510, at: 3, d: 0.3 });
  },
  lingkungan(S, { D }) {
    S.svg(D.globe(), { x: 120, y: 200, w: 520, at: 0, d: 0 });
    S.add('<svg viewBox="0 0 360 360"><path d="M200 90 Q260 110 250 170 Q230 230 180 220 Q150 200 160 150 Q170 100 200 90 Z" fill="rgba(201,52,54,.55)" stroke="#C93436" stroke-width="5"/></svg>', { anim: 'fade', x: 120, y: 200, w: 520, at: 0, d: 0.8 });
    S.card('<div class="t-h2" style="text-align:center;font-size:64px">Lingkungan Sekemakmuran<br><span class="red">Asia Timur Raya</span></div>', { anim: 'slideU', x: 740, y: 250, w: 1110, at: 0, d: 0.5 });
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">➜ kukuhkan ekonomi Jepun</div>', { color: 'navy', anim: 'pop', x: 900, y: 580, w: 800, at: 0.75 });
  },
  faktor2(S, { D }) {
    S.add(pill('FAKTOR 2'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('<span class="hl">Strategik</span> Ketenteraan', { size: 'h2', x: 360, y: 128, w: 1000, at: 0, d: 0.3 });
    const at = S.map({ bounds: [[95, -9], [120, 8]], w: 900 }, { x: 120, y: 230, w: 900, at: 0, d: 0.6, dur: 1.0 });
    const [sx, sy] = at(103.82, 1.35), [ux, uy] = at(101.4, 0.5), [bx, by] = at(114, 1), [jx, jy] = at(110.4, -7.0);
    S.pin(at, 103.82, 1.35, '<b>Singapura</b>', { at: 1, d: 0.4, color: RED, size: 1, fs: 36 });
    S.svg(D.anchor(), { x: sx + 40, y: sy + 30, w: 70, at: 1, d: 1.6 });
    S.arrow(sx - 10, sy + 10, ux - 60, uy + 50, { at: 1, d: 4.2, color: RED, sw: 10 });
    S.text('telaga minyak<br>Sumatera', { size: 'label', x: Math.max(20, ux - 300), y: uy + 40, w: 260, align: 'center', at: 1, d: 4.6 });
    S.pin(at, 114, 1, '<b>Borneo</b>', { at: 2, d: 0.2, color: GOLD, size: 1, fs: 36 });
    S.arrow(bx - 10, by + 20, jx + 20, jy - 40, { at: 2, d: 1.0, color: NAVY, sw: 10 });
    S.text('Pulau Jawa', { size: 'label', x: jx - 120, y: jy - 30, w: 240, align: 'center', at: 2, d: 1.4 });
    S.card('<div class="t-label red">Singapura</div><div class="t-body" style="font-size:40px">pangkalan tentera laut British ➜ laluan ke minyak Sumatera</div>', { anim: 'slideR', x: 1200, y: 260, w: 650, at: 1, d: 0.8, rot: 1 });
    S.card('<div class="t-label red">Pulau Borneo</div><div class="t-body" style="font-size:40px">penting untuk menakluki Pulau Jawa</div>', { anim: 'slideR', x: 1200, y: 540, w: 650, at: 2, d: 0.4, rot: -1 });
  },
  mendarat(S, { D }) {
    const at = S.map({ bounds: [[99.6, 4.8], [103.2, 7.9]], w: 760 }, { x: 70, y: 135, w: 760, at: 0, d: -0.2, dur: 1.0 });
    S.pin(at, ...T.kotabharu, '<b>Kota Bharu</b>', { at: 0, d: 2.0, color: RED, size: 1, fs: 34, left: true });
    S.pin(at, ...T.singgora, '<b>Singgora</b>', { at: 0, d: 5.4, color: RED, size: 1, fs: 34 });
    S.pin(at, ...T.patani, '<b>Patani</b>', { at: 0, d: 6.2, color: RED, size: 1, fs: 34 });
    S.card('<div class="t-label red">8 DIS 1941</div><div class="t-body" style="font-size:42px">Pantai Kuala Pak Amat &amp; Pantai Sabak, Kota Bharu · Singgora &amp; Patani, Thailand</div>', { anim: 'slideR', x: 900, y: 170, w: 950, at: 0, d: 1.2, pad: '14px 22px' });
    S.text('SERANGAN <span class="hl">KILAT</span>', { size: 'h2', x: 900, y: 420, w: 950, align: 'center', at: 1, d: 0 });
    S.add(tank(D), { anim: 'slideL', x: 900, y: 560, w: 300, at: 1, d: 2.8, sfx: 'swish' });
    S.add(plane(D), { anim: 'slideR', x: 1230, y: 560, w: 300, at: 1, d: 3.3, sfx: 'whoosh' });
    S.add(D.ship({ hull: NAVY, sail: '#F3EBDD' }), { anim: 'slideR', x: 1570, y: 540, w: 280, at: 1, d: 3.8, sfx: 'swish' });
    S.text('darat · udara · laut', { size: 'label', x: 900, y: 780, w: 950, align: 'center', at: 1, d: 4.2 });
  },
  kemaraan(S, { D }) {
    const at = S.map({ bounds: MY, w: 640 }, { x: 120, y: 135, w: 640, at: 0, d: -0.2, dur: 1.0 });
    [['jitra', 'Jitra · 12 Dis', 0.32], ['alorsetar', 'Alor Setar · 13 Dis', 0.42], ['penang', 'Pulau Pinang · 17 Dis', 0.55], ['ipoh', 'Ipoh · 26 Dis', 0.66], ['kl', 'K. Lumpur · 11 Jan', 0.78], ['jb', 'Johor Bahru · 31 Jan', 0.92]].forEach(([k, n, f], i) => S.pin(at, ...T[k], `<b>${n}</b>`, { at: f, color: RED, size: 0.8, fs: 28, left: i !== 1 && i !== 5 }));
    const [kx, ky] = at(...T.kotabharu), [qx, qy] = at(...T.kuantan);
    S.arrow(kx + 10, ky + 20, qx + 20, qy - 30, { at: 1, d: 0.3, color: NAVY, sw: 10, bend: -0.15 });
    S.pin(at, ...T.kotabharu, '<b>Kota Bharu</b>', { at: 1, d: 0, color: NAVY, size: 0.8, fs: 28 });
    S.card('<div class="t-label red">Dari Thailand ➜ Kedah</div><div class="t-body" style="font-size:40px">mara ke selatan hingga Johor Bahru</div>', { anim: 'slideR', x: 960, y: 170, w: 890, at: 0, d: 0.8, rot: 1 });
    S.card('<div class="t-label red">Dari Kota Bharu</div><div class="t-body" style="font-size:40px">mara melalui negeri pantai timur</div>', { anim: 'slideR', x: 960, y: 370, w: 890, at: 1, d: 0.6, rot: -1 });
    S.add(D.ship({ hull: NAVY, sail: '#F3EBDD', waves: true }), { anim: 'pop', x: 980, y: 560, w: 220, rot: 28, at: 2, d: 0.3 });
    S.card('<div class="t-h3" style="font-size:46px">Repulse &amp; Prince of Wales</div><div class="t-body" style="font-size:38px">ditenggelamkan di perairan <b class="red">Kuantan</b></div>', { color: 'gold', anim: 'slideU', x: 1230, y: 570, w: 620, at: 2, d: 0.8 });
  },
  singapura(S, { D }) {
    S.add(BIG('15 FEB <span class="red">1942</span>', { fs: 140 }), { anim: 'pop', x: 60, y: 160, w: 1100, at: 0, d: 0.2 });
    S.add(flagJP(D), { anim: 'pop', x: 1300, y: 150, w: 440, at: 0, d: 0.6, rot: -3 });
    S.stamp('SINGAPURA DITAWAN', { x: 120, y: 450, w: 1000, at: 0.35, fs: 80, style: 'text-align:center;white-space:nowrap' });
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">Seluruh Tanah Melayu jatuh!</div>', { color: 'navy', anim: 'slideU', x: 360, y: 670, w: 1200, at: 0.7 });
  },
  borneo(S) {
    S.text('Sarawak &amp; <span class="hl">Sabah</span>', { size: 'h2', x: 70, y: 128, w: 900, at: 0, d: -0.2 });
    const at = S.map({ bounds: [[109.4, 0.6], [119.6, 7.4]], w: 960 }, { x: 120, y: 230, w: 960, at: 0, d: 0, dur: 1.0 });
    const [mx, my] = at(...B.miri);
    S.arrow(mx - 160, my - 120, mx - 8, my - 8, { at: 0, d: 2.0, color: RED, sw: 10 });
    S.text('dari Teluk<br>Cam Ranh', { size: 'note', x: mx - 330, y: my - 190, w: 200, at: 0, d: 2.0 });
    S.pin(at, ...B.miri, '<b>Miri · 16 Dis</b>', { at: 0, d: 4.2, color: RED, size: 0.85, fs: 28 });
    S.pin(at, ...B.kuching, '<b>Kuching · 24 Dis</b>', { at: 1, d: 1.6, color: RED, size: 0.85, fs: 28 });
    S.pin(at, ...B.sibu, '<b>Sibu · 27 Dis</b>', { at: 1, d: 2.4, color: RED, size: 0.85, fs: 28 });
    S.pin(at, ...B.labuan, '<b>Labuan · 1 Jan</b>', { at: 1, d: 4.0, color: GOLD, size: 0.85, fs: 28, left: true });
    S.pin(at, ...B.jesselton, '<b>Jesselton · 9 Jan</b>', { at: 1, d: 4.6, color: GOLD, size: 0.85, fs: 28, left: true });
    S.pin(at, ...B.sandakan, '<b>Sandakan</b>', { at: 2, d: 0.6, color: GOLD, size: 1, fs: 30, left: true });
    S.card('<div class="t-label red">19 Jan 1942</div><div class="t-h3" style="font-size:46px">Sandakan dikuasai</div><div class="t-body" style="font-size:38px">kempen Jepun di Sabah lengkap</div>', { color: 'gold', anim: 'slideR', x: 1290, y: 300, w: 560, at: 2, d: 0.8, rot: 1 });
  },
}, { meta: { id: 'yt306', file: 'YT_Bab3_06_Subtopik_3.5' } });
