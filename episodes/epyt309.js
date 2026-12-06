// YouTube 16:9 – Bab 3 · Subtopik 3.8. Same scenes, narration and quiz as ep309; every scene re-laid out for 1920×1080.
import base from './ep309.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, duo, widescreen, soldier, flagJP, akhbar } from './bab3.js';

const pill = (t) => `<span class="pill" style="font-size:38px;background:#C93436;color:#FFFDF7">${t}</span>`;

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('ASIA MAMPU <span class="red">MENANG?</span>', { fs: 120 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(flagJP(D), { ...NOW, x: 360, y: 330, w: 380 });
    S.add(D.vs(), { ...NOW, x: 880, y: 400, w: 160 });
    S.card('<div class="t-h2" style="text-align:center">BRITISH</div>', { ...NOW, x: 1180, y: 390, w: 420 });
    S.add(D.cross(), { ...NOW, x: 1540, y: 330, w: 120 });
    S.stamp('MAMPU!', { x: 760, y: 680, w: 400, at: 1, d: 0.6, fs: 120, style: 'text-align:center' });
  },
  antipenjajah(S, { D }) {
    head(S, 'Semangat <span class="hl">Antipenjajah</span>');
    S.add(akhbar(D, 'SEMANGAT ASIA', { hs: 36, sub: 'akhbar terbitan Jepun' }), { anim: 'pop', x: 80, y: 250, w: 340, at: 0, d: 0.6, rot: -3 });
    S.card('<div class="t-h2">“Asia untuk Asia”</div>', { anim: 'slideR', x: 480, y: 250, w: 1370, at: 1, d: 0, pad: '12px 20px' });
    S.card('<div class="t-body" style="font-size:42px"><b>Lingkungan Sekemakmuran Asia Timur Raya</b>: kebebasan negara Asia · persaudaraan sejagat</div>', { anim: 'slideR', x: 480, y: 400, w: 1370, at: 1, d: 1.0, pad: '12px 20px' });
    S.arrow(1160, 560, 1160, 620, { at: 2, d: 0, color: RED });
    S.card('<div class="t-label red" style="text-align:center">selari dengan perjuangan</div><div class="t-h2" style="text-align:center">Kesatuan Melayu Muda (KMM)</div>', { color: 'gold', anim: 'stamp', x: 560, y: 630, w: 1200, at: 2, d: 0.6 });
  },
  kmm(S) {
    head(S, '<span class="hl">KMM</span> &amp; Jepun');
    rows(S, [
      ['1', 'KMM bekerjasama dengan Jepun, **harap merdeka**', 0.1],
      ['2', 'Ahli KMM **dibebaskan** dari penjara British', 1.1],
      ['3', 'Diberi ruang **kegiatan politik**', 1.55],
    ], { y0: 410, gap: 190, bw: 110, fs: 40, wide: { y0: 240, gap: 130, bw: 100, fs: 46 } });
    S.stamp('JUN 1942 · DIBUBARKAN!', { x: 410, y: 640, w: 1100, at: 2.45, fs: 80, style: 'text-align:center;white-space:nowrap' });
    S.text('kerana menuntut kemerdekaan', { size: 'label', x: 70, y: 800, w: 1780, align: 'center', at: 2.7 });
  },
  giyu(S, { D }) {
    S.text('Taktik <span class="hl">Baharu</span>', { size: 'h2', x: 70, y: 128, w: 700, at: 0, d: 2.0 });
    S.svg(soldier(D, '#3F5DA8', { helmet: '#172C63' }), { x: 1680, y: 120, w: 150, at: 1, d: 0 });
    S.card('<div class="t-body" style="font-size:42px;text-align:center;color:#F5C928">Sertai pasukan anjuran Jepun + <b>gerakan bawah tanah</b></div>', { color: 'navy', anim: 'slideU', x: 600, y: 140, w: 1040, at: 1, d: 0.6, pad: '12px 20px' });
    duo(S, ['GIYU GUN', 'Pembela Tanah Air (PETA)<br>• tentera sukarela<br>• ketua: <b>Ibrahim Haji Yaakob</b> (Lt Kol)', 2],
      ['GIYU TAI', '• pesisiran pantai<br>• ketenteraman awam<br>• ketua: <b>Onan Haji Siraj</b> (Lt Kol)', 2.55], { y: 640, fs: 34, wide: { y: 330, fs: 46 } });
  },
  kris(S) {
    S.card('<div class="t-label red" style="text-align:center">Jun 1945</div><div class="t-title" style="text-align:center;font-size:120px">KRIS</div><div class="t-body" style="text-align:center;font-size:40px">Kesatuan Rakyat Indonesia Semenanjung</div>', { color: 'gold', anim: 'stamp', x: 70, y: 150, w: 960, at: 1, d: 0.4 });
    ['Dr. Burhanuddin al-Helmi', 'Ibrahim Haji Yaakob', 'Onan Haji Siraj'].forEach((n, i) => S.add(`<span class="pill" style="font-size:38px;background:#FFFDF7;white-space:nowrap">${n}</span>`, { anim: 'pop', x: 70 + (i === 2 ? 1 : 0) * 520, y: 520 + Math.min(i, 1) * 100, w: i ? 500 : 960, at: 1, d: 1.6 + i * 0.6 }));
    S.map({ bounds: [[95, -9], [120, 7.5]], w: 760 }, { x: 1090, y: 150, w: 760, at: 2, d: 0, dur: 0.8 });
    S.card('<div class="t-h3" style="text-align:center;font-size:46px">Merdeka <span class="hl">bersama Indonesia</span></div>', { anim: 'slideU', x: 1090, y: 700, w: 760, at: 2, d: 1.2, pad: '10px 18px' });
  },
  pkmm(S) {
    S.stamp('15 OGOS 1945 · JEPUN MENYERAH', { x: 260, y: 150, w: 1400, at: 0, d: 1.4, fs: 70, style: 'text-align:center;white-space:nowrap' });
    S.text('Hiroshima &amp; Nagasaki dibom', { size: 'label', x: 70, y: 300, w: 1780, align: 'center', at: 0, d: 4.0 });
    S.card('<div class="t-h2" style="text-align:center">KRIS</div>', { anim: 'pop', x: 120, y: 430, w: 340, at: 1, d: 0 });
    S.arrow(480, 500, 600, 500, { at: 1, d: 0.6, color: RED, sw: 12 });
    S.card('<div class="t-h2" style="text-align:center;color:#F5C928">PKMM</div>', { color: 'navy', anim: 'pop', x: 620, y: 430, w: 380, at: 1, d: 1.0 });
    S.card('<div class="t-body" style="font-size:44px;text-align:center"><b>Parti Kebangsaan Melayu Malaya</b><br>parti politik <span class="hl">pertama</span> selepas pendudukan Jepun</div>', { color: 'gold', anim: 'slideU', x: 1060, y: 400, w: 790, at: 1, d: 3.6 });
  },
  sarawak(S) {
    S.add(pill('SARAWAK'), { anim: 'pop', x: 70, y: 135, w: 400, at: 0, d: -0.2 });
    S.card('<div class="t-label red">persatuan Cina tajaan Jepun</div><div class="t-h3" style="font-size:50px">KAKEO KOKOKAI</div>', { anim: 'slideR', x: 70, y: 240, w: 760, at: 0, d: 4.6, pad: '12px 20px' });
    S.card('<div class="t-body" style="font-size:40px">Kurang pegawai Jepun ➜ orang <b>Melayu</b> &amp; <b>Iban</b> jadi pegawai daerah (dahulu hanya British)</div>', { anim: 'slideL', x: 70, y: 450, w: 760, at: 1, d: 0.6, pad: '12px 20px' });
    rows(S, [['KUCHING', '**Abang Haji Openg**', 2.05], ['SIMANGGANG', '**Empenit Adam**', 2.18], ['LAWAS', '**Satem**', 2.3]], { y0: 570, gap: 140, bw: 260, fs: 42, wide: { cols: 1, x0: 920, w: 930, y0: 220, gap: 140, bw: 300, fs: 46 } });
    S.stamp('YAKIN BERKERAJAAN SENDIRI', { x: 560, y: 700, w: 1100, at: 2.7, fs: 62, style: 'text-align:center;white-space:nowrap' });
  },
  sabah(S) {
    S.add(pill('SABAH'), { anim: 'pop', x: 70, y: 135, w: 300, at: 0, d: -0.2 });
    const at = S.map({ bounds: [[114.8, 3.8], [119.4, 7.4]], w: 800 }, { x: 70, y: 220, w: 800, at: 0, d: 0, dur: 1.0 });
    S.pin(at, 115.24, 5.28, '<b>Labuan</b>', { at: 1, d: 0.6, color: RED, size: 0.9, fs: 32, left: true });
    S.pin(at, 117.89, 4.25, '<b>Tawau</b>', { at: 2, d: 0.6, color: GOLD, size: 0.9, fs: 32, left: true });
    S.card('<div class="t-label red">Parti Kebangsaan Melayu Labuan</div><div class="t-body" style="font-size:40px;line-height:1.2">Tengku Noordin · Abu Bakar · Zakaria Gunn<br><i>idea Harun Aminurrashid</i></div>', { anim: 'slideL', x: 940, y: 230, w: 910, at: 1, d: 1.2, pad: '14px 22px' });
    S.card('<div class="t-label red">Parti Kebangsaan Melayu Tawau</div><div class="t-body" style="font-size:40px">Pengerusi: Orang Kaya-Kaya Abu Bakar</div>', { color: 'gold', anim: 'slideR', x: 940, y: 520, w: 910, at: 2, d: 0.6, pad: '14px 22px' });
  },
}, { meta: { id: 'yt309', file: 'YT_Bab3_09_Subtopik_3.8' } });
