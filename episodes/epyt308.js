// YouTube 16:9 – Bab 3 · Subtopik 3.7. Same scenes, narration and quiz as ep308; every scene re-laid out for 1920×1080.
import base from './ep308.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, widescreen, soldier, radio, train } from './bab3.js';

const pill = (t, w) => `<span class="pill" style="font-size:38px;background:#C93436;color:#FFFDF7">${t}</span>`;

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('SEMUA <span class="red">BANGKIT!</span>', { fs: 140 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(soldier(D, '#3F5DA8', { helmet: '#172C63' }), { ...NOW, x: 300, y: 330, w: 250 });
    S.add(D.person({ hat: 'hair', shirt: '#3A8A4A', pants: NAVY, prop: 'spear', pose: 'hold' }), { ...NOW, x: 640, y: 340, w: 240 });
    S.add(D.person({ tudung: '#FFFFFF', shirt: '#FFFFFF', dress: true, pose: 'present' }), { ...NOW, x: 1000, y: 340, w: 240 });
    S.add(D.person({ hat: 'tanjak', hatColor: RED, shirt: GOLD, pants: NAVY, prop: 'spear', pose: 'up' }), { ...NOW, x: 1350, y: 330, w: 250 });
    S.stamp('MENENTANG JEPUN!', { x: 560, y: 740, w: 800, at: 1, d: 0.2, fs: 76, style: 'text-align:center;white-space:nowrap' });
  },
  'askar-melayu'(S, { D }) {
    S.add(pill('1 · ASKAR MELAYU'), { anim: 'pop', x: 70, y: 135, w: 560, at: 0, d: -0.2 });
    S.svg(soldier(D, '#3F5DA8', { helmet: '#172C63' }), { x: 100, y: 260, w: 260, at: 0, d: 0.4 });
    S.svg(soldier(D, '#3F5DA8', { helmet: '#172C63', pose: 'point' }), { x: 340, y: 280, w: 240, at: 0, d: 0.7, sfx: false });
    S.card('<div class="t-h2" style="text-align:center">2 BATALION</div><div class="t-body" style="text-align:center;font-size:42px">pertahankan tanah air</div>', { color: 'gold', anim: 'pop', x: 720, y: 240, w: 700, at: 0, d: 2.4 });
    S.card('<div class="t-label red">Batalion Kedua + British</div><div class="t-h2" style="font-size:56px">Tentang pendaratan Jepun di <span class="hl">Kelantan</span></div>', { anim: 'slideU', x: 720, y: 500, w: 1130, at: 1, d: 0.3 });
  },
  wira(S) {
    head(S, 'Wira <span class="hl">Askar Melayu</span>');
    rows(S, [
      ['★', '**Lt Adnan Saidi** · Pertempuran Bukit Candu, Singapura', 0.1, RED],
      ['”', 'Lt Jen <b>A.E. Percival</b> puji semangat juang askar Melayu', 1, NAVY],
      ['★', '**Lt Ibrahim Alla Ditta** · selamatkan ~2,000 tentera · Military Cross', 2, RED],
      ['★', '**Kpl Yaakob Bidin** · Military Medal · Pasir Panjang', 3, NAVY],
    ], { y0: 410, gap: 220, bw: 110, fs: 38, wide: { y0: 250, gap: 150, bw: 110, fs: 44 } });
  },
  mpaja(S) {
    S.add(pill('2 · MPAJA'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.card('<div class="t-body" style="font-size:42px">Malayan People\'s Anti-Japanese Army · orang Cina berlindung di bawah <b>PKM</b> (Parti Komunis Malaya)</div>', { anim: 'slideR', x: 70, y: 230, w: 1780, at: 0, d: 2.2, pad: '12px 22px' });
    S.card('<div class="t-big" style="font-size:100px;text-align:center;color:#C93436">165</div><div class="t-body" style="font-size:38px;text-align:center">anggota PKM dilatih British<br>(Sekolah Latihan Khas Singapura)</div>', { anim: 'pop', x: 70, y: 400, w: 620, at: 1, d: 0.2, rot: -1 });
    S.arrow(710, 560, 790, 560, { at: 1, d: 3.6, color: RED });
    S.card('<div class="t-big" style="font-size:100px;text-align:center;color:#172C63">8</div><div class="t-body" style="font-size:38px;text-align:center">rejimen MPAJA</div>', { anim: 'pop', x: 810, y: 400, w: 440, at: 1, d: 4.2, rot: 1 });
    S.stamp('GERAKAN ANTI-JEPUN TERBESAR', { x: 1290, y: 470, w: 560, at: 2, d: 0, fs: 50, rot: -6, style: 'text-align:center' });
  },
  mpaja2(S, { D }) {
    S.card('<div class="t-body" style="font-size:44px;color:#FFFDF7;text-align:center">Jepun guna polis &amp; tentera Melayu ➜ <b style="color:#F5C928">ketegangan kaum</b></div>', { color: 'red', anim: 'slideL', x: 70, y: 150, w: 1780, at: 0, d: 0.4, pad: '14px 22px' });
    S.card('<div class="t-label red">Dis 1943</div><div class="t-h2">MPAJA + Force 136</div><div class="t-body" style="font-size:40px">senjata · ubat · wang · latihan</div>', { anim: 'slideR', x: 70, y: 360, w: 820, at: 1, d: 0.2, rot: -1 });
    S.add(D.star(), { anim: 'pop', x: 960, y: 340, w: 130, at: 2, d: 0.6 });
    S.card('<div class="t-h3" style="font-size:48px">OCAJA · <span class="red">Tentera Bintang Satu</span></div><div class="t-body" style="font-size:40px">Kuomintang · Hulu Perak &amp; Kelantan · <b>Lim Bo Seng</b></div>', { color: 'gold', anim: 'slideU', x: 960, y: 480, w: 890, at: 2, d: 0.3, rot: 1 });
  },
  force136(S, { D }) {
    S.add(pill('3 · FORCE 136'), { anim: 'pop', x: 70, y: 135, w: 460, at: 0, d: -0.2 });
    S.card('<div class="t-label red">1943 · Colombo</div><div class="t-h3" style="font-size:46px">SEAC + unit khas Force 136</div>', { anim: 'slideR', x: 70, y: 230, w: 800, at: 0, d: 2.0, pad: '12px 20px' });
    S.add('<svg viewBox="0 0 200 220"><path d="M20 90 Q100 -20 180 90 Z" fill="#F5C928" stroke="#172C63" stroke-width="6"/><path d="M20 90 L100 180 M180 90 L100 180 M100 40 L100 180" stroke="#172C63" stroke-width="4"/><rect x="86" y="176" width="28" height="40" rx="8" fill="#3F5DA8" stroke="#172C63" stroke-width="4"/></svg>', { anim: 'slideD', x: 100, y: 420, w: 200, at: 1, d: 2.6 });
    S.add('<svg viewBox="0 0 300 120"><path d="M20 70 Q20 40 70 40 L240 40 Q290 40 290 70 Q290 100 240 100 L70 100 Q20 100 20 70 Z" fill="#172C63" stroke="#172C63" stroke-width="4"/><rect x="120" y="10" width="50" height="34" rx="6" fill="#172C63"/><line x1="146" y1="10" x2="146" y2="-10" stroke="#172C63" stroke-width="5"/></svg>', { anim: 'slideR', x: 360, y: 500, w: 340, at: 1, d: 2.0 });
    S.text('India &amp; Sri Lanka ➜ Tanah Melayu<br>(kapal selam · payung terjun)', { size: 'label', x: 70, y: 700, w: 800, align: 'center', at: 1, d: 0.4 });
    rows(S, [['1', 'Mej <b>Tengku Mahmood Mahyiddeen</b>', 2.15], ['2', 'Lt <b>Tunku Yusuf Tunku Yaakub</b>', 2.4], ['3', 'Kapt <b>Ibrahim Ismail</b>', 2.6], ['4', 'Lt <b>Tengku Osman Tengku Mohd Jiwa</b>', 2.8]], { y0: 750, gap: 135, bw: 90, fs: 36, wide: { cols: 1, x0: 950, w: 900, y0: 240, gap: 150, bw: 90, fs: 40 } });
  },
  'gerila-melayu'(S) {
    head(S, 'Gerila <span class="hl">Melayu</span>');
    rows(S, [
      ['HULU PERAK', '**Askar Melayu Setia** · Kapt Mohd Salleh Hj Sulaiman · markas Istana Kuning, Bukit Chandan', 1],
      ['RAUB', '**Wataniah Pahang** · Yeop Mahidin · Sultan Abu Bakar (Pemerintah Kehormat) · Kapt Abdul Razak Hussein', 2],
      ['KEDAH', '**Gerila Melayu Kedah** · Pegawai Daerah Kedah &amp; Tunku Abdul Rahman', 3],
    ], { y0: 410, gap: 300, bw: 220, fs: 36, wide: { y0: 250, gap: 200, bw: 280, fs: 42 } });
  },
  harimau(S, { D }) {
    S.add(radio(D), { anim: 'pop', x: 90, y: 160, w: 300, at: 0, d: 0.3 });
    S.card('<div class="t-label red">Tengku Mahmood Mahyiddeen</div><div class="t-h2" style="font-size:66px">HARIMAU MALAYA</div><div class="t-body" style="font-size:40px">siaran Suara Harimau Malaya dari India</div>', { color: 'gold', anim: 'slideR', x: 440, y: 160, w: 860, at: 0, d: 1.6 });
    ['Kumpul maklumat', 'Sabotaj', 'Propaganda'].forEach((t, i) => S.add(`<span class="pill" style="font-size:40px">${t}</span>`, { anim: 'pop', x: 1380, y: 170 + i * 100, w: 470, at: 1, d: 0.6 + i * 0.6 }));
    S.card('<div class="t-label" style="color:#F5C928">Persiapan · 1945</div><div class="t-h2" style="color:#FFFDF7;font-size:64px">OPERASI ZIPPER</div><div class="t-body" style="font-size:40px;color:#FFFDF7">rancangan British tawan semula Tanah Melayu</div>', { color: 'navy', anim: 'slideU', x: 260, y: 540, w: 1400, at: 1, d: 2.8 });
  },
  individu(S, { D }) {
    S.add(pill('4 · INDIVIDU'), { anim: 'pop', x: 70, y: 135, w: 460, at: 0, d: -0.2 });
    S.card('<div class="t-label red">“Lion of Malaya”</div><div class="t-h2" style="font-size:56px">GURCHAN SINGH</div><div class="t-body" style="font-size:38px;line-height:1.2">• risalah &amp; propaganda<br>• menyamar wartawan<br>• sabotaj landasan kereta api<br>• ditangkap ➜ lari ke Burma</div>', { anim: 'slideL', x: 70, y: 230, w: 640, at: 0, d: 0.8, rot: -1 });
    S.add(train(D), { anim: 'slideR', x: 730, y: 640, w: 300, at: 0, d: 9.0 });
    S.card('<div class="t-label red">Jururawat · Ipoh</div><div class="t-h2" style="font-size:56px">SYBIL KATHIGASU</div><div class="t-body" style="font-size:38px;line-height:1.2">• ubat &amp; rawatan gerila (bersama Dr. Abdon Clement Kathigasu)<br>• sembunyi radio · diseksa Kempeitai<br>• Pingat King George<br>• memoir <i>No Dram of Mercy</i></div>', { anim: 'slideR', x: 1060, y: 230, w: 790, at: 1, d: 0, rot: 1 });
    S.add(radio(D), { anim: 'pop', x: 790, y: 330, w: 200, at: 1, d: 6.0 });
  },
  semut(S) {
    S.add(pill('SARAWAK'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    const at = S.map({ bounds: [[109.4, 0.6], [119.6, 7.4]], w: 960 }, { x: 70, y: 220, w: 960, at: 0, d: 0, dur: 1.0 });
    S.pin(at, 115.4, 3.6, '<b>Operasi Semut</b>', { at: 0, d: 2.0, color: RED, size: 1, fs: 34 });
    S.card('<div class="t-label red">Mei 1945</div><div class="t-body" style="font-size:42px">Unit Khas Z Australia (SRD) · operasi peninjauan</div>', { anim: 'slideU', x: 1100, y: 220, w: 750, at: 0, d: 4.0, pad: '14px 22px' });
    S.text('Gerila Semut:', { size: 'h3', x: 1100, y: 460, w: 750, at: 1, d: 1.2 });
    ['Kayan', 'Kenyah', 'Kelabit', 'Murut', 'Iban'].forEach((n, i) => S.add(`<span class="pill" style="font-size:38px;background:${i % 2 ? '#FFFDF7' : '#F5C928'}">${n}</span>`, { anim: 'pop', x: 1100 + (i % 2) * 380, y: 560 + Math.floor(i / 2) * 100, w: 360, at: 1, d: 1.6 + i * 0.5 }));
  },
  'double-tenth'(S) {
    S.add(pill('SABAH'), { anim: 'pop', x: 70, y: 135, w: 300, at: 0, d: -0.2 });
    S.card('<div class="t-label red">Okt 1943 · Double Tenth</div><div class="t-h3" style="font-size:48px">ALBERT KWOK</div><div class="t-body" style="font-size:38px">gerila Kinabalu · Pemberontakan Jesselton</div>', { anim: 'slideR', x: 1000, y: 150, w: 850, at: 0, d: 0.6, pad: '12px 20px' });
    const at = S.map({ bounds: [[115.75, 5.75], [116.75, 6.55]], w: 820 }, { x: 70, y: 220, w: 820, at: 0, d: 2.0, dur: 1.0 });
    [['Jesselton', 116.07, 5.98, 0.3], ['Kota Belud', 116.43, 6.35, 0.5], ['Menggatal', 116.13, 6.03, 0.65], ['Tuaran', 116.23, 6.18, 0.8]].forEach(([n, lo, la, f], i) => S.pin(at, lo, la, `<b>${n}</b>`, { at: 1 + f, color: RED, size: 0.8, fs: 28, left: i % 2 === 0 }));
    S.card('<div class="t-label red">Dis 1943 · Petagas</div><div class="t-body" style="font-size:40px">Albert Kwok &amp; <b>175 orang</b> dihukum bunuh</div>', { color: 'gold', anim: 'slideR', x: 1000, y: 400, w: 850, at: 2, d: 0.6, pad: '12px 18px' });
    S.card('<div class="t-label red">Gerila</div><div class="t-h3" style="font-size:46px">Datu Mustapha Datu Harun</div>', { anim: 'slideU', x: 1000, y: 610, w: 850, at: 3, d: 0.2, pad: '12px 20px' });
  },
  iktibar(S, { D }) {
    S.text('<span class="hl">IKTIBAR</span>', { size: 'title', x: 70, y: 150, w: 700, at: 0, d: -0.2 });
    S.add(D.heart(), { anim: 'pop', x: 1640, y: 140, w: 180, at: 0, d: 0.5, pulse: [0.8] });
    [['Melayu', '#3F5DA8'], ['Cina', '#C93436'], ['India', '#F5C928'], ['Peribumi Borneo', '#3A8A4A']].forEach(([n, c], i) => S.add(`<span class="pill" style="font-size:42px;background:${c};color:${c === '#F5C928' ? '#172C63' : '#FFFDF7'}">${n}</span>`, { anim: 'pop', x: 70 + i * 450, y: 380, w: 430, at: 0, d: 1.2 + i * 0.4 }));
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">Bersatu melewati batas bangsa &amp; ideologi</div>', { color: 'navy', anim: 'stamp', x: 160, y: 580, w: 1600, at: 0.6 });
  },
}, { meta: { id: 'yt308', file: 'YT_Bab3_08_Subtopik_3.7' } });
