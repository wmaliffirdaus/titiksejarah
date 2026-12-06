// YouTube 16:9 – Bab 3 · Subtopik 3.1. Same scenes, narration and quiz as ep302 (cached voice); every scene re-laid out for 1920×1080.
import base from './ep302.js';
import { NAVY, GOLD, RED, BIG, NOW, head, duo, widescreen, cage, akhbar } from './bab3.js';

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('TANPA IZIN SULTAN?<br><span class="red">PENJARA!</span>', { fs: 104 }), { ...NOW, x: 60, y: 120, w: 1100 });
    S.add(D.book('TULISAN|AGAMA', GOLD), { ...NOW, x: 1220, y: 150, w: 300, rot: -6 });
    S.add(D.jail(), { ...NOW, x: 1520, y: 150, w: 330 });
    S.stamp('1904', { x: 460, y: 480, w: 320, at: 1, d: 0, fs: 110, rot: -8, style: 'text-align:center' });
  },
  konteks(S, { D }) {
    head(S, 'Bagaimana <span class="hl">Bermula?</span>');
    S.svg(D.rakyat({ pose: 'cheer' }), { x: 100, y: 240, w: 230, at: 0, d: 0.2 });
    S.svg(D.wanita({ pose: 'up' }), { x: 300, y: 260, w: 210, at: 0, d: 0.5 });
    S.text('Orang Melayu', { size: 'label', x: 100, y: 610, w: 410, align: 'center', at: 0, d: 0.8 });
    S.svg(D.shield(), { x: 600, y: 380, w: 150, at: 0, d: 2.8 });
    S.arrow(1180, 440, 780, 440, { at: 0, d: 2.2, color: RED, sw: 12 });
    S.card('<div class="t-h2" style="text-align:center">CAMPUR TANGAN<br><span class="red">BRITISH</span></div>', { x: 1200, y: 300, w: 640, at: 0, d: 2.4, rot: 2 });
    S.stamp('TINDAK BALAS KERAS!', { x: 760, y: 690, w: 1060, at: 1, d: 0.8, fs: 80, style: 'text-align:center;white-space:nowrap' });
  },
  enakmen(S, { D }) {
    S.add('<span class="pill" style="font-size:40px;background:#C93436;color:#FFFDF7">AWAL ABAD KE-20</span>', { anim: 'pop', at: 0, d: -0.2, x: 70, y: 140, w: 600 });
    S.add('<div class="t-label" style="font-size:50px">gerakan Islam<br>dari Timur Tengah</div>', { anim: 'wipe', at: 0.2, x: 70, y: 240, w: 420, sfx: false });
    S.arrow(470, 300, 700, 300, { at: 0.3, color: NAVY, sw: 10 });
    S.stamp('DISEKAT', { x: 520, y: 380, w: 300, at: 0.42, fs: 66, rot: -6, style: 'text-align:center' });
    S.card('<div class="tw red" style="font-size:28px">ENAKMEN UNDANG-UNDANG ISLAM</div><div style="font-family:Marker;font-size:110px;line-height:1">1904</div><div class="t-body" style="font-size:42px">dengan persetujuan <span class="hl">Raja-raja Melayu</span></div>', { tear: true, anim: 'slideU', at: 0.72, x: 880, y: 150, w: 960 });
    S.svg(D.jail(), { x: 100, y: 560, w: 230, at: 1, d: 0.4, dur: 0.6 });
    S.card('<div class="t-body" style="font-size:42px">Cetak &amp; edar tulisan agama dan politik Islam <span class="hl">tanpa izin sultan</span></div>', { anim: 'slideR', x: 380, y: 590, w: 900, at: 1, d: 0.9, rot: 1, pad: '14px 22px' });
    S.stamp('PENJARA!', { x: 1360, y: 600, w: 440, at: 1.9, fs: 84, rot: -4, style: 'text-align:center' });
  },
  penyiasat(S, { D }) {
    head(S, '2 Badan <span class="hl">Penyiasat</span>');
    S.add(D.magnifier(), { anim: 'pop', x: 90, y: 260, w: 300, at: 0, d: 0 });
    S.card('<div class="t-h3 red" style="font-size:48px">Jabatan Siasatan Jenayah</div><div class="tw" style="font-size:26px">Criminal Intelligence Department</div>', { anim: 'slideL', x: 460, y: 250, w: 1380, at: 0.2, rot: -1 });
    S.card('<div class="t-h3 red" style="font-size:48px">Biro Siasatan Politik</div><div class="tw" style="font-size:26px">Political Intelligence Bureau</div>', { anim: 'slideR', x: 460, y: 450, w: 1380, at: 0.45, rot: 1 });
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">➜ kawal gerakan Islah Islamiah</div>', { color: 'navy', anim: 'slideU', x: 460, y: 680, w: 1000, at: 0.78 });
  },
  uthmaniyah(S, { D }) {
    S.add(BIG('11 NOV <span class="red">1914</span>', { fs: 96 }), { anim: 'pop', at: 0, d: -0.2, x: 60, y: 140, w: 700 });
    const at = S.map({ bounds: [[22, -6], [112, 46]], w: 1000 }, { x: 820, y: 150, w: 1000, at: 0, d: -0.1, dur: 1.0 });
    const [x1, y1] = at(28.98, 41.0), [x2, y2] = at(102, 4.5);
    S.arrow(x1 + 30, y1 + 10, x2 - 20, y2 - 30, { at: 0.45, color: RED, sw: 10, bend: -0.15, sfx: 'whoosh' });
    S.pin(at, 28.98, 41.0, '<b>Uthmaniyah</b>', { at: 0.25, color: GOLD, size: 1.05, fs: 44 });
    S.pin(at, 102, 4.5, '<b>Tanah Melayu</b>', { at: 0.6, color: RED, size: 1.05, fs: 44, left: true });
    S.stamp('BANGKIT!', { x: 80, y: 340, w: 520, at: 0.92, d: -0.1, fs: 100, style: 'text-align:center' });
    S.add(akhbar(D, 'KAUM MUDA', { hs: 38 }), { anim: 'pop', at: 1, d: 0.2, x: 220, y: 520, w: 300, rot: 4 });
  },
  'pan-islam'(S, { D }) {
    head(S, '<span class="hl">PAN-ISLAMISME</span>');
    S.add('<svg viewBox="0 0 220 120"><path d="M10 60 Q110 -20 210 60 Q110 140 10 60 Z" fill="#FFFDF7" stroke="#172C63" stroke-width="7"/><circle cx="110" cy="60" r="30" fill="#172C63"/><circle cx="120" cy="50" r="9" fill="#FFF"/></svg>', { anim: 'pop', x: 90, y: 270, w: 260, at: 0, d: 0.1 });
    S.text('British <span class="red">berwaspada</span>', { size: 'h2', x: 90, y: 440, w: 600, at: 0, d: 0.3 });
    S.svg(D.crown(), { x: 760, y: 240, w: 220, at: 0.35 });
    S.card('<div class="t-label red">Khalifah Uthmaniyah</div><div class="t-body" style="font-size:44px">dianggap <span class="hl">pelindung umat Islam</span> serta tanah suci <span class="hl">Mekah &amp; Madinah</span></div>', { anim: 'slideR', x: 1010, y: 230, w: 840, at: 0.45, rot: 1.2 });
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">Orang Melayu menyokong khalifah ➜ British risau!</div>', { color: 'navy', anim: 'slideU', x: 360, y: 640, w: 1200, at: 0.5, d: 0.6 });
  },
  tokjanggut(S, { D }) {
    S.svg(D.person({ hat: 'tengkolok', hatColor: '#FFFDF7', shirt: '#3F5DA8', pants: NAVY, samping: RED, beard: true, prop: 'keris', pose: 'up' }), { x: 80, y: 130, w: 300, at: 0, d: -0.2, dur: 0.7, sfx: 'pop' });
    S.tag('TOK JANGGUT', 'Pasir Puteh · 1915', { x: 80, y: 560, w: 320, at: 0.3 });
    const at = S.map({ bounds: [[99.6, 1.2], [104.6, 6.9]], w: 470 }, { x: 430, y: 140, w: 470, at: 0, d: -0.1, dur: 1.0 });
    S.pin(at, 102.42, 5.83, '<b>Pasir Puteh</b>', { at: 0.12, color: RED, size: 1, fs: 40, left: true });
    S.card(BIG('AGAMA <span class="hl">ISLAM</span>', { fs: 56 }), { anim: 'slideL', at: 0.62, x: 960, y: 160, w: 420, rot: -1.5, sfx: 'swish' });
    S.card(BIG('HAK <span class="hl">PENDUDUK</span>', { fs: 56 }), { anim: 'slideR', at: 0.8, x: 1420, y: 160, w: 430, rot: 1.5, sfx: 'swish' });
    S.card('<div class="t-body" style="font-size:40px">Dipengaruhi <b>Uthmaniyah dalam PD1</b> ➜ kemudian dikaitkan dengan <span class="hl">isu cukai</span> &amp; benci British</div>', { color: 'gold', anim: 'slideU', x: 960, y: 450, w: 890, at: 1, d: 0.3, pad: '14px 22px' });
  },
  gagal(S, { D }) {
    S.add(BIG('PENENTANGAN<br>BERSENJATA', { fs: 100 }), { anim: 'pop', at: 0, d: -0.2, x: 60, y: 200, w: 900 });
    S.add(D.swords(), { anim: 'pop', at: 0, d: 0.1, x: 370, y: 470, w: 280 });
    S.stamp('GAGAL', { x: 1000, y: 330, w: 800, at: 0.75, d: -0.1, fs: 190, style: 'text-align:center' });
  },
  akhbar(S, { D }) {
    head(S, 'Strategi <span class="hl">Baharu</span>');
    S.add(akhbar(D, 'AKHBAR'), { anim: 'pop', at: 0, d: 0.2, x: 140, y: 230, w: 460, rot: -3 });
    S.card(BIG('AKHBAR &amp; <span class="hl">MAJALAH</span>', { fs: 76 }) + '<div class="t-body" style="font-size:46px;text-align:center">wahana <b>kesedaran kebangsaan</b></div>', { anim: 'slideU', at: 1, d: 0, x: 720, y: 330, w: 1100 });
  },
  undang(S) {
    S.add(BIG('UNDANG-UNDANG <span class="red">BRITISH</span>', { fs: 84 }), { anim: 'pop', at: 0, d: -0.2, x: 60, y: 130, w: 1300 });
    S.stamp('DIKAWAL', { x: 1440, y: 130, w: 380, at: 0.6, fs: 70, rot: -6, style: 'text-align:center' });
    S.card('<div class="tw red" style="font-size:32px">1915</div><div class="t-body" style="font-size:46px;line-height:1.1">Publishing and Book Enactment</div>', { anim: 'slideL', at: 1, x: 70, y: 300, w: 860, rot: -1, pad: '16px 26px', sfx: 'swish' });
    S.card('<div class="tw red" style="font-size:32px">1919</div><div class="t-body" style="font-size:46px;line-height:1.1">The Seditious Publication (Prohibition) Enactment</div>', { anim: 'slideR', at: 1.45, x: 990, y: 300, w: 860, rot: 1, pad: '16px 26px', sfx: 'swish' });
    S.card('<div class="t-h3" style="text-align:center;color:#F5C928">Kesedaran kebangsaan <b>tidak meluas</b> sebelum PD2</div>', { color: 'navy', anim: 'slideU', x: 360, y: 620, w: 1200, at: 2.2 });
  },
  tekukur(S, { D }) {
    S.add(akhbar(D, 'CERITA TEKUKUR', { hs: 36, sub: 'TAHUN 1920' }), { anim: 'pop', at: 0, d: -0.2, x: 90, y: 150, w: 440, rot: -2 });
    S.add(BIG('<span class="hl">CERITA TEKUKUR</span>', { fs: 84 }), { anim: 'pop', at: 0.6, x: 600, y: 150, w: 1250 });
    S.tag('BERSELINDUNG', 'di sebalik watak haiwan', { x: 610, y: 300, w: 520, at: 0.4 });
    ['Utusan Melayu', 'Lembaga Melayu', 'Lidah Teruna', 'Pengasoh'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:44px">${n}</div>`, { anim: 'slideR', x: 610 + (i % 2) * 620, y: 470 + Math.floor(i / 2) * 150, w: 580, at: 1, d: 0.5 + 0.55 * i, rot: i % 2 ? 1 : -1, pad: '12px 22px', sfx: 'swish' }));
  },
  nombor(S, { D }) {
    S.stamp('TEKUKUR NO. 1874', { x: 60, y: 160, w: 860, at: 0.14, fs: 80, rot: -3, style: 'text-align:center;white-space:nowrap' });
    S.stamp('TEKUKUR NO. 1909', { x: 60, y: 330, w: 860, at: 0.4, fs: 80, rot: 3, style: 'text-align:center;white-space:nowrap' });
    S.card('<div class="t-body" style="font-size:46px;text-align:center">= tarikh negeri Melayu <span class="hl">dikuasai British</span></div>', { tear: true, anim: 'slideU', at: 0.72, x: 70, y: 540, w: 860 });
    S.add(cage(D), { anim: 'pop', at: 1, d: -0.1, x: 1180, y: 130, w: 480 });
    S.text('<span class="hl">SANGKAR EMAS</span>', { size: 'h2', x: 1060, y: 790, w: 720, align: 'center', at: 1, d: 1.6 });
  },
}, { meta: { id: 'yt302', file: 'YT_Bab3_02_Subtopik_3.1' } });
