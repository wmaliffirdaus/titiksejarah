// YouTube 16:9 – Bab 3 · Ulang Kaji Lengkap. Same scenes, narration and whole-chapter quiz as ep311; every scene re-laid out for 1920×1080.
import base from './ep311.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, widescreen, plane, tank, flagJP } from './bab3.js';

function quiz(S, D, n, q, a, opts) {
  S.add(`<span class="pill" style="font-size:36px">KUIZ BAB 3 · SOALAN ${n}/3</span>`, { anim: 'pop', x: 70, y: 135, w: 600, at: 0, d: -0.3 });
  S.card(`<div class="t-h3" style="font-size:52px">${q}</div>`, { tear: true, anim: 'slideU', x: 70, y: 220, w: 1560, at: 0, d: 0.1 });
  opts.forEach((o, i) => S.card(`<div class="t-body" style="font-size:44px"><b>${'ABC'[i]}.</b> ${o}</div>`, { anim: 'slideR', x: 160, y: 470 + i * 118, w: 1300, at: 0, d: 1.2 + i * 0.3, pad: '8px 22px', notape: true, sfx: 'swish' }));
  ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:150px;height:150px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:86px;color:#172C63">${c}</div>`, { anim: 'pop', x: 1690, y: 240, w: 150, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
  const ai = opts.indexOf(a);
  S.add(D.check(), { anim: 'pop', x: 1480, y: 470 + ai * 118, w: 80, at: 1, sfx: 'ding' });
  S.stamp(`JAWAPAN: ${a}`, { x: 160, y: 830, w: 1300, at: 1, d: 0.1, fs: 50, style: 'text-align:center;white-space:nowrap' });
}
const sub = (S, no, title) => {
  S.add(`<span class="pill" style="font-size:40px;background:#C93436;color:#FFFDF7">${no}</span>`, { anim: 'pop', x: 70, y: 135, w: 260, at: 0, d: -0.3 });
  S.text(title, { size: 'h2', x: 350, y: 128, w: 1400, at: 0, d: -0.2, style: 'white-space:nowrap' });
};

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('ULANG KAJI <span class="hl">BAB 3</span>', { fs: 140 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(tank(D), { ...NOW, x: 160, y: 380, w: 460 });
    S.add(plane(D), { ...NOW, x: 1280, y: 360, w: 460, rot: -8 });
    S.add(flagJP(D), { ...NOW, x: 790, y: 360, w: 320, rot: 4 });
    S.add('<div style="text-align:center"><span class="pill" style="font-size:64px;background:#C93436;color:#FFFDF7">&lt; 4 MINIT</span></div>', { anim: 'pop', x: 460, y: 700, w: 1000, at: 0, d: 2.6 });
  },
  s31(S) {
    sub(S, '3.1', 'Sebelum Perang Dunia');
    rows(S, [['1904', '**Enakmen Undang-Undang Islam** + undang-undang penerbitan (1915, 1919)', 0.3], ['1915', '**Tok Janggut**, Pasir Puteh, Kelantan', 1.3], ['1920', '**Cerita Tekukur** dalam akhbar Melayu', 1.75]], { y0: 430, gap: 230, bw: 170, fs: 40, wide: { y0: 260, gap: 180, bw: 200, fs: 46 } });
  },
  s32(S, { D }) {
    sub(S, '3.2', 'Perang Dunia Pertama');
    ['Imperialis', 'Pakatan', 'Krisis Balkan'].forEach((t, i) => S.add(`<span class="pill" style="font-size:42px">${t}</span>`, { anim: 'pop', x: 160 + i * 540, y: 250, w: 520, at: 0, d: 2.6 + i * 0.6 }));
    S.card('<div class="t-h2" style="text-align:center">KUASA TENGAH</div>', { color: 'gold', anim: 'slideL', x: 120, y: 400, w: 720, at: 1, d: 0 });
    S.add(D.vs(), { anim: 'pop', x: 890, y: 410, w: 140, at: 1, d: 0.6, z: 5 });
    S.card('<div class="t-h2" style="text-align:center;color:#FFFDF7">PAKATAN BERTIGA</div>', { color: 'red', anim: 'slideR', x: 1080, y: 400, w: 720, at: 1, d: 0.8 });
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">Versailles (1919) ➜ Liga Bangsa-Bangsa</div>', { color: 'navy', anim: 'stamp', x: 260, y: 640, w: 1400, at: 1, d: 2.4 });
  },
  's33-34'(S) {
    sub(S, '3.3–3.4', 'Perang Dunia Kedua');
    S.card('<div class="t-h2" style="text-align:center">KUASA PAKSI <span class="red">✕</span> KUASA BERSEKUTU</div>', { anim: 'pop', x: 260, y: 250, w: 1400, at: 0, d: 3.4 });
    S.card('<div class="t-h3 red" style="text-align:center">EROPAH</div><div class="t-body" style="font-size:44px;line-height:1.2">• fasisme &amp; nazisme<br>• tidak puas hati Versailles<br>• Liga Bangsa-Bangsa gagal</div>', { anim: 'slideL', x: 120, y: 440, w: 800, at: 1, d: 0, rot: -1 });
    S.card('<div class="t-h3 red" style="text-align:center">ASIA PASIFIK</div><div class="t-body" style="font-size:44px;line-height:1.2">• peluasan kuasa Jepun<br>• sekatan ekonomi<br>• <b>8 Dis 1941 · Kota Bharu</b></div>', { anim: 'slideR', x: 1000, y: 440, w: 800, at: 2, d: 0, rot: 1 });
  },
  s35(S) {
    sub(S, '3.5', 'Kedatangan Jepun');
    rows(S, [['1', 'Sumber **bahan mentah**: bijih timah, getah, minyak', 0.5], ['2', 'Kepentingan **strategik ketenteraan**', 0.8]], { y0: 440, gap: 200, bw: 110, fs: 42, wide: { y0: 270, gap: 170, bw: 110, fs: 50 } });
    S.stamp('15 FEB 1942 · SINGAPURA JATUH', { x: 360, y: 640, w: 1200, at: 1, d: 0.6, fs: 70, style: 'text-align:center;white-space:nowrap' });
  },
  s36(S) {
    sub(S, '3.6', 'Dasar Pendudukan');
    rows(S, [['A', '**Pentadbiran**: pemerintahan tentera · Kempeitai', 1, NAVY], ['B', '**Ekonomi**: wang pokok pisang · catuan · buruh paksa', 1.3, RED], ['C', '**Sosial**: Nippon Go · layanan kaum berbeza', 1.7, NAVY]], { y0: 440, gap: 220, bw: 110, fs: 40, wide: { y0: 270, gap: 180, bw: 110, fs: 50 } });
  },
  's37-38'(S) {
    sub(S, '3.7–3.8', 'Tentang &amp; Nasionalisme');
    ['Askar Melayu', 'MPAJA', 'Force 136', 'Gerila Melayu', 'Sarawak &amp; Sabah', 'Individu'].forEach((t, i) => S.add(`<span class="pill" style="font-size:42px;white-space:nowrap;background:${i % 2 ? '#FFFDF7' : '#F5C928'}">${t}</span>`, { anim: 'pop', x: 120 + (i % 3) * 570, y: 260 + Math.floor(i / 3) * 120, w: 540, at: 0, d: 2.2 + i * 0.5 }));
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">KMM ➜ Giyu Gun ➜ KRIS ➜ PKMM</div>', { color: 'navy', anim: 'stamp', x: 260, y: 600, w: 1400, at: 1, d: 2.0 });
  },
  s39(S) {
    sub(S, '3.9', 'Selepas Jepun Kalah');
    S.stamp('15 OGOS 1945', { x: 120, y: 330, w: 760, at: 0, d: 2.6, fs: 100, style: 'text-align:center;white-space:nowrap' });
    rows(S, [['± 14', '**Bintang Tiga** berkuasa', 1, RED], ['✓', 'Rundingan: **Dato\' Onn Jaafar**', 1.6, '#3A8A4A']], { y0: 680, gap: 200, bw: 140, fs: 42, wide: { cols: 1, x0: 960, w: 890, y0: 290, gap: 190, bw: 150, fs: 48 } });
  },
  tarikh(S) {
    head(S, 'Tarikh <span class="hl">Penting</span>');
    rows(S, [['8 DIS 1941', 'Jepun mendarat di **Kota Bharu**', 1.05], ['15 FEB 1942', '**Singapura** jatuh', 1.33], ['15 OGOS 1945', 'Jepun **menyerah kalah**', 1.55], ['12 SEPT 1945', 'Pendudukan Jepun **berakhir**', 1.8]], { y0: 430, gap: 200, bw: 280, fs: 42, wide: { y0: 250, gap: 150, bw: 340, fs: 50 } });
  },
  keliru(S) {
    S.card('<div class="t-h2" style="text-align:center;color:#FFFDF7">⚠ AWAS! SERING KELIRU</div>', { color: 'red', anim: 'stamp', x: 360, y: 140, w: 1200, at: 0, d: 0 });
    rows(S, [['MPAJA', 'gerila **PKM**', 1.08], ['OCAJA', '**Kuomintang** · Tentera Bintang Satu', 1.25], ['BINTANG 3', '**PKM** selepas Jepun kalah', 1.5]], { y0: 510, gap: 180, bw: 240, fs: 42, wide: { y0: 320, gap: 125, bw: 280, fs: 46 } });
    S.card('<div class="t-body" style="font-size:44px;text-align:center">Kota Bharu <b>(2.15 pagi)</b> ➜ sebelum Pearl Harbour <b>(3.25 pagi)</b></div>', { color: 'gold', anim: 'slideU', x: 260, y: 720, w: 1400, at: 1.75 });
  },
  q1(S, { D }) { quiz(S, D, 1, 'Di manakah tentera Jepun mula mendarat di Tanah Melayu?', 'Kota Bharu', ['Pulau Pinang', 'Kota Bharu', 'Johor Bahru']); },
  q2(S, { D }) { quiz(S, D, 2, 'Apakah nama polis tentera Jepun yang terkenal kejam?', 'Kempeitai', ['Giyu Tai', 'Koa Kunrenjo', 'Kempeitai']); },
  q3(S, { D }) { quiz(S, D, 3, 'Perjanjian yang menamatkan PD1 &amp; menubuhkan Liga Bangsa-Bangsa?', 'Perjanjian Versailles', ['Perjanjian Versailles', 'Pakatan Tiga Negara', 'Deklarasi 14 Perkara']); },
  penutup(S) {
    head(S, 'Tonton <span class="hl">Semula</span>');
    ['Pengenalan', '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9'].forEach((t, i) => S.add(`<span class="pill" style="font-size:40px;white-space:nowrap;background:${i % 2 ? '#FFFDF7' : '#F5C928'}">${t}</span>`, { anim: 'pop', x: 120 + (i % 5) * 340, y: 250 + Math.floor(i / 5) * 110, w: 320, at: 0, d: 0.4 + i * 0.2, sfx: i ? false : 'pop' }));
    S.text('lihat cap masa (timestamp) dalam deskripsi', { size: 'label', x: 120, y: 480, w: 1680, align: 'center', at: 0, d: 2.6 });
    S.mascot({ x: 300, y: 560, w: 300, at: 1, d: -0.2 });
    S.card('<div class="t-h2" style="text-align:center">Terima kasih! <span class="red">Jumpa lagi!</span></div>', { anim: 'pop', x: 700, y: 640, w: 960, at: 1, d: 0.3 });
  },
}, { meta: { id: 'yt311', file: 'YT_Bab3_11_Complete_Revision' } });
