// YouTube 16:9 – Bab 3 · Subtopik 3.6. Same scenes, narration and quiz as ep307; every scene re-laid out for 1920×1080.
import base from './ep307.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, widescreen, banknote, riceBowl, train, soldier } from './bab3.js';

function school(D) {
  const R = D.R;
  let s = R.rect(30, 90, 260, 140, { fill: '#FFFDF7' }) + R.poly([[16, 96], [160, 20], [304, 96]], { fill: '#C93436' });
  s += R.rect(140, 160, 40, 70, { fill: '#172C63' }) + R.rect(56, 120, 50, 40, { fill: '#DCE3EE', strokeWidth: 2 }) + R.rect(214, 120, 50, 40, { fill: '#DCE3EE', strokeWidth: 2 });
  s += R.line(160, 20, 160, -30, { strokeWidth: 4 }) + R.rect(160, -30, 60, 36, { fill: '#FFFFFF', strokeWidth: 2.5 }) + R.circle(190, -12, 20, { fill: '#C93436', stroke: '#C93436' });
  return `<svg viewBox="0 -40 320 280" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('WANG <span class="hl">POKOK PISANG</span>', { fs: 120 }), { ...NOW, x: 60, y: 120, w: 1800 });
    [0, 1, 2].forEach((i) => S.add(banknote(D, '10', { tree: true, label: 'ILUSTRASI' }), { ...NOW, x: 160 + i * 50, y: 330 + i * 60, w: 480, rot: -8 + i * 6 }));
    S.add(D.arrow(20, 280, 260, 20, { w: 300, h: 300, color: RED, sw: 14, bend: -0.1 }), { ...NOW, x: 900, y: 300, w: 300 });
    S.text('harga<br>naik!', { ...NOW, size: 'h2', x: 1240, y: 330, w: 400, align: 'center' });
    S.stamp('INFLASI!', { x: 1120, y: 620, w: 560, at: 1, d: 0.3, fs: 110, style: 'text-align:center' });
  },
  'tiga-dasar'(S, { D }) {
    S.svg(soldier(D), { x: 90, y: 140, w: 200, at: 0, d: 0 });
    S.card('<div class="t-h2">PEMERINTAHAN TENTERA</div><div class="t-body" style="font-size:40px">dasar Panglima Agung Japanese Southern Army</div>', { anim: 'slideR', x: 330, y: 170, w: 1500, at: 0, d: 0.4, rot: 1 });
    [['A', 'PENTADBIRAN', NAVY, 0.7], ['B', 'EKONOMI', RED, 0.82], ['C', 'SOSIAL', GOLD, 0.92]].forEach(([l, t, c, f], i) => S.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:18px"><div style="width:140px;height:140px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:76px;color:${c === GOLD ? NAVY : '#F5C928'}">${l}</div><div class="t-h2">${t}</div></div>`, { anim: 'slideU', x: 70 + i * 610, y: 440, w: 560, at: f, rot: i % 2 ? 1 : -1 }));
  },
  kawasan(S) {
    S.add('<span class="pill" style="font-size:38px">A · PENTADBIRAN</span>', { anim: 'pop', x: 70, y: 135, w: 500, at: 0, d: -0.2 });
    const at = S.map({ bounds: [[94.5, -6.5], [106, 7.5]], w: 540 }, { x: 120, y: 200, w: 540, at: 0, d: 0, dur: 1.0 });
    S.pin(at, 103.82, 1.35, '<b>Singapura</b>', { at: 0, d: 3.6, color: GOLD, size: 0.9, fs: 30 });
    S.card('<div class="t-label red">Awal</div><div class="t-body" style="font-size:44px;line-height:1.2">Tanah Melayu + Sumatera = Kawasan Pertahanan Khas<br><b>tentera ke-25</b> · Singapura</div>', { anim: 'slideR', x: 780, y: 200, w: 1070, at: 0, d: 2.0, pad: '14px 22px' });
    S.pin(at, 100.37, -0.3, '<b>Bukit Tinggi</b>', { at: 1, d: 3.0, color: NAVY, size: 0.9, fs: 30, left: true });
    S.pin(at, 100.74, 4.85, '<b>Taiping</b>', { at: 1, d: 5.4, color: RED, size: 1, fs: 34, left: true });
    S.card('<div class="t-label red">April 1944 · diasingkan</div><div class="t-body" style="font-size:44px;line-height:1.2">Sumatera: <b>ke-25</b> (Bukit Tinggi)<br>Tanah Melayu: <b>ke-29</b> (Taiping)</div>', { color: 'gold', anim: 'slideR', x: 780, y: 520, w: 1070, at: 1, d: 0.6, pad: '14px 22px' });
  },
  nama(S) {
    head(S, 'Nama <span class="hl">Baharu</span>');
    rows(S, [
      ['SYONAN-TO', '= **Singapura**', 0.15],
      ['MALAI BARU', '= **Tanah Melayu**', 0.6],
      ['THAILAND', '⬅ Perlis · Kedah · Kelantan · Terengganu', 1.1],
      ['KITA BORUNEO', '= Sarawak + Sabah + Brunei (tentera ke-37, **Kuching**)', 2.3],
    ], { y0: 410, gap: 220, bw: 280, fs: 40, wide: { y0: 260, gap: 150, bw: 340, fs: 46 } });
  },
  kempeitai(S, { D }) {
    S.card('<div class="t-title" style="text-align:center;color:#F5C928">KEMPEITAI</div><div class="t-body" style="text-align:center;color:#FFFDF7">polis tentera Jepun</div>', { color: 'navy', anim: 'pop', x: 560, y: 160, w: 1200, at: 0, d: 0 });
    S.svg(soldier(D, '#C9B98A'), { x: 80, y: 180, w: 230, at: 0, d: 0.4 });
    S.svg(soldier(D, '#C9B98A', { pose: 'point' }), { x: 300, y: 200, w: 210, at: 0, d: 0.6, sfx: false });
    S.stamp('GANAS &amp; KEJAM', { x: 900, y: 440, w: 560, at: 0.35, fs: 64, rot: -6, style: 'text-align:center;white-space:nowrap' });
    S.card('<div class="t-h3" style="text-align:center">Disyaki menentang ➜ <span class="hl">diseksa &amp; dibunuh</span></div>', { anim: 'slideU', x: 160, y: 660, w: 1600, at: 0.6 });
  },
  'raja-pemimpin'(S, { D }) {
    S.svg(D.crown(), { x: 80, y: 170, w: 200, at: 0, d: 0 });
    S.card('<div class="t-h3" style="font-size:50px">Raja-raja Melayu</div><div class="t-body" style="font-size:42px;line-height:1.2">• ketua <b>agama Islam &amp; adat Melayu</b><br>• diberi <b>pencen</b><br>• <span class="hl">diawasi Gabenor Jepun</span></div>', { anim: 'slideR', x: 70, y: 400, w: 850, at: 0, d: 0.4, rot: -1 });
    S.card('<div class="t-label red">Melatih pemimpin muda</div><div class="t-h2" style="font-size:64px">KOA KUNRENJO</div><div class="t-body" style="font-size:38px">Institut Latihan Pemimpin-pemimpin Muda</div>', { color: 'gold', anim: 'slideU', x: 1000, y: 300, w: 850, at: 1, d: 0.4, rot: 1 });
  },
  'ekonomi-kawalan'(S, { D }) {
    S.add('<span class="pill" style="font-size:38px;background:#C93436;color:#FFFDF7">B · EKONOMI</span>', { anim: 'pop', x: 70, y: 135, w: 500, at: 0, d: -0.2 });
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Rancangan <b>Pengeluaran</b> Lima Tahun</div>', { anim: 'slideL', x: 70, y: 240, w: 860, at: 0, d: 2.6, rot: -1, pad: '12px 20px' });
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Rancangan <b>Perindustrian</b> Lima Tahun</div>', { anim: 'slideR', x: 990, y: 240, w: 860, at: 0, d: 4.0, rot: 1, pad: '12px 20px' });
    [0, 1, 2, 3].forEach((i) => S.add(banknote(D, '10', { tree: true, label: 'ILUSTRASI' }), { anim: 'pop', x: 120 + i * 40, y: 430 + i * 40, w: 420, rot: -10 + i * 6, at: 1, d: 0.6 + i * 0.25, sfx: i ? false : 'pop' }));
    S.card('<div class="t-h2" style="text-align:center">“wang pokok pisang”</div><div class="t-body" style="font-size:42px;text-align:center">ganti mata wang British</div>', { anim: 'slideR', x: 780, y: 440, w: 760, at: 1, d: 1.2 });
    S.stamp('INFLASI!', { x: 1080, y: 690, w: 520, at: 1.9, fs: 96, style: 'text-align:center' });
  },
  catuan(S, { D }) {
    S.card('<div class="tw red" style="font-size:30px;text-align:center">KAD CATUAN</div><div style="display:flex;justify-content:space-around;margin-top:10px">' + ['BERAS', 'GARAM', 'GULA'].map((t) => `<div style="border:4px dashed #172C63;padding:18px 14px;font-family:Marker;font-size:42px">${t}</div>`).join('') + '</div>', { anim: 'pop', x: 70, y: 160, w: 700, at: 0, d: 0.8, rot: -2 });
    S.add(riceBowl(D), { anim: 'pop', x: 820, y: 170, w: 260, at: 0, d: 1.4 });
    S.card('<div class="t-h3" style="text-align:center;color:#FFFDF7">“Tambah Lebih Banyak Makanan”</div>', { color: 'red', anim: 'slideU', x: 70, y: 480, w: 1010, at: 0, d: 5.4 });
    S.add('<svg viewBox="0 0 160 120"><ellipse cx="50" cy="60" rx="36" ry="28" fill="#C27B3A" stroke="#172C63" stroke-width="5"/><ellipse cx="110" cy="66" rx="30" ry="24" fill="#8A5A2B" stroke="#172C63" stroke-width="5"/></svg>', { anim: 'pop', x: 1260, y: 160, w: 260, at: 1, d: 1.2 });
    S.arrow(1390, 390, 1390, 450, { at: 1, d: 1.8, color: RED });
    S.card('<div class="t-h2" style="text-align:center">TEMPE<br><span style="font-size:40px">daripada biji getah!</span></div>', { color: 'gold', anim: 'stamp', x: 1160, y: 470, w: 600, at: 1, d: 2.4 });
  },
  buruh(S, { D }) {
    S.text('Landasan Kereta Api <span class="red">Maut</span>', { size: 'h2', x: 70, y: 128, w: 1780, align: 'center', at: 0, d: 2.0 });
    S.add(train(D), { anim: 'slideR', x: 70, y: 250, w: 640, at: 0, d: 2.4, sfx: 'whoosh' });
    S.card('<div class="t-h3" style="text-align:center">415 KM · Thailand – Burma</div>', { anim: 'slideU', x: 70, y: 640, w: 640, at: 0, d: 4.2 });
    S.card('<div class="t-big" style="font-size:84px;text-align:center;color:#C93436">200 ribu</div><div class="t-body" style="text-align:center;font-size:40px">buruh paksa (romusha)</div>', { anim: 'pop', x: 800, y: 260, w: 500, at: 1, d: 0.6, rot: -1 });
    S.card('<div class="t-big" style="font-size:84px;text-align:center;color:#172C63">60 ribu</div><div class="t-body" style="text-align:center;font-size:40px">tawanan perang</div>', { anim: 'pop', x: 1350, y: 260, w: 500, at: 1, d: 2.6, rot: 1 });
    S.stamp('RAMAI TERKORBAN', { x: 900, y: 600, w: 860, at: 1.85, fs: 76, style: 'text-align:center;white-space:nowrap' });
  },
  pendidikan(S, { D }) {
    S.add('<span class="pill" style="font-size:38px">C · SOSIAL</span>', { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.svg(school(D), { x: 70, y: 230, w: 360, at: 0, d: 0.2 });
    S.card('<div class="t-body" style="font-size:42px;text-align:center">Sekolah <b>Inggeris</b> &amp; <b>Cina</b> ditutup</div>', { anim: 'slideL', x: 70, y: 560, w: 420, at: 0, d: 0.6, pad: '12px 20px' });
    S.add(D.cross(), { anim: 'stamp', x: 180, y: 260, w: 180, at: 0, d: 1.6, sfx: 'stamp' });
    [['HAKKO ICHIU', 'persaudaraan sejagat', 1.25], ['NIPPON SEISHIN', 'semangat Jepun · taat Maharaja', 1.6], ['NIPPON GO', 'lingua franca', 2.25], ['KIMIGAYO', 'perhimpunan pagi menghadap Jepun', 2.75]].forEach(([h, b, at], i) => S.card(`<div class="t-h3" style="font-size:46px">${h}</div><div class="t-body" style="font-size:38px;line-height:1.15">${b}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 560 + (i % 2) * 660, y: 200 + Math.floor(i / 2) * 300, w: 630, at, rot: i % 2 ? 1 : -1, pad: '16px 22px', sfx: 'swish' }));
  },
  agama(S) {
    head(S, 'Agama');
    rows(S, [['✓', 'Hormati **Islam** &amp; **adat Melayu**', 0.12], ['✓', 'Kelas **al-Quran** &amp; sekolah agama diteruskan', 0.45], ['✓', '**Majlis Agama Negeri** dibentuk', 0.8]], { y0: 410, gap: 160, bw: 100, fs: 40, wide: { y0: 250, gap: 130, bw: 100, fs: 46 } });
    S.card('<div class="t-label" style="color:#F5C928">NAMUN</div><div class="t-h3" style="color:#FFFDF7;font-size:48px">Pegawai agama &amp; masjid dimanipulasi untuk propaganda</div>', { color: 'red', anim: 'stamp', x: 160, y: 660, w: 1600, at: 1, d: 0.3 });
  },
  kaum(S) {
    head(S, 'Layanan <span class="hl">Berbeza</span>');
    rows(S, [
      ['MELAYU', '&amp; peribumi: **layanan baik**, untuk dapat sokongan', 1, '#3A8A4A'],
      ['INDIA', 'dibantu tubuh **Tentera Kebangsaan India** (Subhas Chandra Bose)', 2, NAVY],
      ['CINA', '**layanan kejam** (Perang China-Jepun); bayar wang hukuman', 3, RED],
    ], { y0: 420, gap: 260, bw: 230, fs: 40, wide: { y0: 270, gap: 190, bw: 260, fs: 46 } });
  },
  ketahanan(S, { D }) {
    S.svg(D.book('NOVEL', RED, { size: 34 }), { x: 100, y: 160, w: 330, at: 0, d: 0 });
    S.card('<div class="t-label red">Novel</div><div class="t-h2">Nyawa di-hujong Pedang</div><div class="t-body" style="font-size:42px">Ahmad Murad Nasaruddin</div>', { anim: 'slideR', x: 520, y: 200, w: 1330, at: 0, d: 0.3, rot: 1 });
    S.add(D.heart(), { anim: 'pop', x: 280, y: 620, w: 180, at: 0, d: 4.6 });
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">KETAHANAN FIZIKAL &amp; MENTAL</div>', { color: 'navy', anim: 'stamp', x: 520, y: 620, w: 1200, at: 0, d: 5.0 });
  },
}, { meta: { id: 'yt307', file: 'YT_Bab3_07_Subtopik_3.6' } });
