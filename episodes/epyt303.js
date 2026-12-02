// YouTube 16:9 – Bab 3 · Subtopik 3.2. Same scenes, narration and quiz as ep303; every scene re-laid out for 1920×1080.
import base from './ep303.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, duo, widescreen, tank, plane, bomb } from './bab3.js';

const EU = [[-11, 35], [45, 61]];
const P = { berlin: [13.4, 52.5], wien: [16.37, 48.2], london: [-0.13, 51.5], paris: [2.35, 48.86], moskva: [37.6, 55.75], beograd: [20.46, 44.8], istanbul: [28.98, 41.0], sofia: [23.3, 42.7] };
function factory(D) {
  const R = D.R;
  let s = R.rect(20, 90, 260, 110, { fill: '#E2D7C0' }) + R.poly([[20, 90], [80, 50], [80, 90], [140, 50], [140, 90], [200, 50], [200, 90]], { fill: '#C93436' });
  s += R.rect(220, 10, 34, 80, { fill: '#172C63' }) + R.circle(250, 0, 30, { fill: '#DCE3EE', strokeWidth: 2 }) + R.circle(280, -24, 40, { fill: '#DCE3EE', strokeWidth: 2 });
  for (const x of [50, 110, 170]) s += R.rect(x, 130, 34, 40, { fill: '#F5C928', strokeWidth: 2 });
  return `<svg viewBox="0 -70 330 280" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
}
const pill = (t) => `<span class="pill" style="font-size:40px;background:#C93436;color:#FFFDF7">${t}</span>`;

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('<span class="red">1914</span> PUTERA MAHKOTA<br>DIBUNUH!', { fs: 104 }), { ...NOW, x: 60, y: 110, w: 1800 });
    S.add(D.crown(), { ...NOW, x: 830, y: 370, w: 260, rot: -14 });
    S.add(tank(D), { ...NOW, x: 120, y: 420, w: 520 });
    S.add(plane(D), { ...NOW, x: 1280, y: 400, w: 500, rot: -8 });
    S.stamp('PERANG DUNIA PERTAMA', { x: 360, y: 700, w: 1200, at: 1, d: 0.6, fs: 84, style: 'text-align:center;white-space:nowrap' });
  },
  'dua-perang'(S) {
    head(S, 'Dari Mana <span class="hl">Bermula?</span>');
    S.card('<div class="t-h3" style="text-align:center">Nasionalisme Eropah</div>', { anim: 'pop', x: 70, y: 260, w: 640, at: 0, d: 0.6 });
    S.arrow(730, 300, 840, 300, { at: 0, d: 1.6, color: RED });
    S.card('<div class="t-h3" style="text-align:center">Persaingan <span class="red">kuasa imperialis</span></div>', { anim: 'pop', x: 860, y: 260, w: 990, at: 0, d: 2.4 });
    duo(S, ['PD1', '<div style="text-align:center;font-family:Marker;font-size:72px">1914–1918</div>', 1], ['PD2', '<div style="text-align:center;font-family:Marker;font-size:72px">1939–1945</div>', 1.5], { wide: { y: 500 } });
  },
  faktor1(S, { D }) {
    S.add(pill('FAKTOR 1'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Persaingan <span class="hl">Kuasa Imperialis</span>', { size: 'h2', x: 360, y: 128, w: 1400, at: 0, d: 0 });
    S.svg(factory(D), { x: 80, y: 260, w: 360, at: 1, d: 0 });
    S.text('Revolusi Industri', { size: 'label', x: 80, y: 560, w: 360, align: 'center', at: 1, d: 0.4 });
    [['Arang batu', '#172C63'], ['Petroleum', '#C93436'], ['Bijih timah', '#8A93A6']].forEach(([n, c], i) => S.card(`<div style="display:flex;align-items:center;gap:14px"><div style="width:50px;height:50px;border-radius:50%;background:${c};border:4px solid #172C63"></div><div class="t-body" style="font-size:42px">${n}</div></div>`, { anim: 'slideR', x: 520, y: 260 + i * 110, w: 440, at: 1, d: 3.0 + i * 0.6, pad: '8px 18px', rot: i % 2 ? 1 : -1, sfx: 'swish' }));
    S.card('<div class="t-h3" style="text-align:center">+ PASARAN</div>', { color: 'gold', anim: 'pop', x: 520, y: 600, w: 440, at: 1, d: 5.2 });
    S.text('PERANCIS', { size: 'h2', x: 1060, y: 360, w: 360, align: 'center', at: 2, d: 0.6 });
    S.add(D.vs(), { anim: 'pop', x: 1420, y: 330, w: 150, at: 2, d: 0.9 });
    S.text('JERMAN', { size: 'h2', x: 1560, y: 360, w: 300, align: 'center', at: 2, d: 1.2 });
  },
  faktor2(S, { D }) {
    S.add(pill('FAKTOR 2'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Pakatan <span class="hl">Ketenteraan</span>', { size: 'h2', x: 360, y: 128, w: 1400, at: 0, d: 0 });
    S.card('<div class="t-h2" style="text-align:center">KUASA TENGAH</div>', { color: 'gold', anim: 'slideL', x: 80, y: 260, w: 640, at: 1, d: 0.2, rot: -2 });
    S.add(D.vs(), { anim: 'pop', x: 885, y: 255, w: 150, at: 1, d: 0.8 });
    S.card('<div class="t-h2" style="text-align:center;color:#FFFDF7">PAKATAN BERTIGA</div>', { color: 'red', anim: 'slideR', x: 1200, y: 260, w: 640, at: 1, d: 0.8, rot: 2 });
    S.text('politik Eropah <span class="red">tidak stabil</span>', { size: 'h2', x: 70, y: 430, w: 1780, align: 'center', at: 1, d: 2.6 });
    S.add(tank(D), { anim: 'slideL', x: 90, y: 560, w: 380, at: 1, d: 3.6, sfx: 'swish' });
    S.add(bomb(D), { anim: 'pop', x: 500, y: 560, w: 110, at: 1, d: 3.9 });
    S.add(plane(D), { anim: 'slideR', x: 640, y: 580, w: 360, at: 1, d: 4.1, sfx: 'whoosh' });
    S.stamp('PERLUMBAAN SENJATA', { x: 1060, y: 650, w: 760, at: 1.78, fs: 54, style: 'text-align:center;white-space:nowrap' });
  },
  faktor3(S, { D }) {
    S.add(pill('FAKTOR 3'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Krisis <span class="hl">Balkan</span>', { size: 'h2', x: 360, y: 128, w: 900, at: 0, d: 0 });
    const at = S.map({ bounds: [[5, 38], [32, 52]], w: 820 }, { x: 70, y: 230, w: 820, at: 0, d: 0.2, dur: 1.0 });
    S.pin(at, ...P.wien, '<b>Austria-Hungary</b>', { at: 0, d: 2.2, color: GOLD, size: 1, fs: 36 });
    S.pin(at, ...P.beograd, '<b>Serbia</b>', { at: 0, d: 3.2, color: RED, size: 1, fs: 36 });
    S.svg(D.crown(), { x: 1250, y: 220, w: 240, at: 1, d: 0 });
    S.card('<div class="t-label red">Putera Mahkota Austria-Hungary</div><div class="t-h3" style="font-size:50px">Archduke Ferdinand &amp; Sophie</div>', { anim: 'slideU', x: 960, y: 450, w: 890, at: 1, d: 0.6 });
    S.stamp('DIBUNUH PEMUDA SERBIA', { x: 960, y: 690, w: 890, at: 1.75, fs: 58, style: 'text-align:center;white-space:nowrap' });
  },
  pihak(S) {
    const at = S.map({ bounds: EU, w: 860 }, { x: 70, y: 135, w: 860, at: 0, d: -0.2, dur: 1.2 });
    [['berlin', 'Jerman', 0.25], ['wien', 'A-Hungary', 0.35], ['sofia', 'Bulgaria', 0.55], ['istanbul', 'Uthmaniyah', 0.65]].forEach(([k, n, f]) => S.pin(at, ...P[k], `<b>${n}</b>`, { at: f, color: GOLD, size: 0.85, fs: 30 }));
    [['london', 'Britain', 1.2], ['paris', 'Perancis', 1.25], ['moskva', 'Rusia', 1.3]].forEach(([k, n, f]) => S.pin(at, ...P[k], `<b>${n}</b>`, { at: f, color: RED, size: 0.85, fs: 30, left: k !== 'moskva' }));
    S.card('<div class="t-h3" style="font-size:48px">KUASA TENGAH</div><div class="t-body" style="font-size:40px;line-height:1.15">Jerman, Austria-Hungary<br><span class="red">+ Bulgaria, Uthmaniyah</span></div>', { color: 'gold', anim: 'slideR', x: 1000, y: 160, w: 850, at: 0, d: 0.4, rot: -1 });
    S.card('<div class="t-h3" style="font-size:48px;color:#FFFDF7">PAKATAN BERTIGA</div><div class="t-body" style="font-size:40px;line-height:1.15;color:#FFFDF7">Britain, Perancis, Rusia<br><span style="color:#F5C928">+ Serbia, Itali, Romania, Portugal, Greece</span></div>', { color: 'red', anim: 'slideR', x: 1000, y: 480, w: 850, at: 1, d: 0, rot: 1 });
  },
  kronologi1(S) {
    head(S, 'Kronologi <span class="hl">1914</span>');
    rows(S, [
      ['28 JULAI', 'Austria-Hungary (+ Jerman) isytihar perang ke atas **Serbia**', 0.1],
      ['30 JULAI', '**Rusia** beri bantuan tentera kepada Serbia', 1],
      ['1 OGOS', 'Jerman isytihar perang ke atas **Rusia**', 1.45],
      ['3 OGOS', 'Jerman ✕ **Perancis**; ceroboh **Belgium**', 1.7],
      ['4 OGOS', '**Britain** sertai Rusia &amp; Perancis', 2.1],
    ], { bw: 230, fs: 40, wide: { gap: 128, bw: 240, fs: 42 } });
  },
  kronologi2(S) {
    head(S, 'Kronologi <span class="hl">1914–1918</span>');
    rows(S, [
      ['OKT 1914', 'Uthmaniyah memihak **Kuasa Tengah**', 0.2],
      ['MAC 1915', '**Itali** sertai Pakatan Bertiga', 1.1],
      ['APR 1917', '**Amerika Syarikat** sertai Pakatan Bertiga', 1.6],
      ['1918', 'Pakatan Bertiga **menang**', 2.3],
    ], { bw: 230, fs: 40, wide: { w: 1150, gap: 150, bw: 240, fs: 42 } });
    S.stamp('GENCATAN SENJATA', { x: 1260, y: 380, w: 600, at: 2.75, fs: 66, rot: -8, style: 'text-align:center' });
  },
  paris(S, { D }) {
    S.add(D.star(), { anim: 'pop', x: 70, y: 130, w: 120, at: 0, d: 0.5 });
    S.text('Amerika Syarikat = <span class="hl">kuasa besar dunia</span>', { size: 'h2', x: 210, y: 140, w: 1640, at: 0, d: 2.2 });
    S.svg(D.treaty('1919'), { x: 90, y: 290, w: 260, at: 1, d: 0 });
    S.card('<div class="t-label red">Persidangan Damai Paris · 18 Jan 1919</div><div class="t-h3" style="font-size:50px">Deklarasi <span class="hl">14 Perkara</span> Woodrow Wilson</div>', { anim: 'slideR', x: 420, y: 300, w: 1430, at: 1, d: 0.6, rot: 1 });
    rows(S, [['1', 'Penentuan nasib negara oleh **rakyat sendiri**', 2.05], ['2', 'Sempadan negara **berasaskan bangsa**', 2.55]], { bw: 110, fs: 40, wide: { cols: 2, x0: 420, w: 1430, y0: 560, bw: 100, fs: 40 } });
  },
  versailles(S, { D }) {
    head(S, 'Perjanjian <span class="hl">Versailles</span> · 28 Jun 1919');
    S.svg(D.treaty('1919'), { x: 1620, y: 120, w: 220, at: 0, d: 0.3 });
    S.text('JERMAN dikehendaki:', { size: 'h3', x: 70, y: 250, w: 900, at: 1, d: 0 });
    [['Tanggung kemusnahan perang', 0.12], ['Bayar pampasan', 0.4], ['Hadkan saiz tentera', 0.58], ['Serah wilayah &amp; tanah jajahan', 0.75]].forEach(([t, f], i) => S.card(`<div class="t-body" style="font-size:42px"><b class="red">${i + 1}.</b> ${t}</div>`, { anim: 'slideL', x: 70 + (i % 2) * 760, y: 340 + Math.floor(i / 2) * 150, w: 720, at: 1 + f, rot: i % 2 ? 1 : -1, pad: '14px 22px', sfx: 'swish' }));
    S.svg(D.globe(), { x: 1640, y: 400, w: 200, at: 2, d: 0 });
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">LIGA BANGSA-BANGSA</div>', { color: 'navy', anim: 'stamp', x: 450, y: 680, w: 1000, at: 2, d: 0.4 });
  },
  'kesan-beraja'(S, { D }) {
    S.add(pill('KESAN 1'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Runtuhnya <span class="hl">Pemerintahan Beraja</span>', { size: 'h2', x: 340, y: 128, w: 1300, at: 0, d: 1.2 });
    S.add(D.crown(), { anim: 'pop', x: 1660, y: 110, w: 180, rot: 160, at: 0, d: 1.6 });
    [['JERMAN', 'Kaiser Wilhelm II turun takhta ➜ Republik', 1], ['AUSTRIA-HUNGARY', 'Dinasti Habsburg berakhir', 1.6], ['RUSIA', 'Tsar Nicholas II tumbang ➜ komunis (Lenin)', 2], ['UTHMANIYAH', 'Sultan Mehmed VI ➜ Republik Turki (Ataturk)', 3]].forEach(([n, t, at], i) => S.card(`<div class="t-label red" style="font-size:40px">${n}</div><div class="t-body" style="font-size:40px;line-height:1.12">${t}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 70 + (i % 2) * 910, y: 280 + Math.floor(i / 2) * 270, w: 870, at, rot: i % 2 ? 1 : -1, pad: '14px 22px', sfx: 'swish' }));
  },
  'negara-baharu'(S) {
    S.add(pill('KESAN 2'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.text('Munculnya <span class="hl">Negara Baharu</span>', { size: 'h2', x: 340, y: 128, w: 1300, at: 0, d: 0.6 });
    rows(S, [
      ['DARI A-H', 'Austria · Hungary · Czechoslovakia · Yugoslavia', 1],
      ['DARI RUSIA', 'Poland · Estonia · Latvia · Lithuania', 2],
      ['DARI UTHMANIYAH', 'Lubnan · Syria · Iraq', 3],
    ], { bw: 250, fs: 40, wide: { y0: 280, gap: 190, bw: 300, fs: 46 } });
  },
  'negara-kita'(S, { D }) {
    head(S, 'Kesan ke atas <span class="hl">Negara Kita</span>');
    rows(S, [
      ['1', 'Raja-raja Melayu tandatangan **perisytiharan perang**: sokong &amp; taat setia kepada British', 1],
      ['2', 'Undang-undang perang: **Trading With Enemy Enactment 1914**', 2],
      ['3', '**Bijih timah** &amp; **getah** biayai operasi perang British', 3],
    ], { bw: 110, fs: 40, wide: { w: 1500, gap: 190, bw: 100, fs: 42 } });
    S.svg(D.coins(), { x: 1650, y: 560, w: 200, at: 3, d: 1.2 });
  },
}, { meta: { id: 'yt303', file: 'YT_Bab3_03_Subtopik_3.2' } });
