// YouTube 16:9 – Bab 3 · Subtopik 3.9. Same scenes, narration and quiz as ep310; every scene re-laid out for 1920×1080.
import base from './ep310.js';
import { NAVY, GOLD, RED, BIG, NOW, head, rows, duo, widescreen, atom, bomb, flagJP } from './bab3.js';

export default widescreen(base, {
  hook(S, { D }) {
    S.add(BIG('JEPUN KALAH… <span class="red">AMAN?</span>', { fs: 120 }), { ...NOW, x: 60, y: 120, w: 1800 });
    S.add(flagJP(D), { ...NOW, x: 300, y: 330, w: 360, rot: -6 });
    S.add(D.cross(), { ...NOW, x: 600, y: 300, w: 130 });
    [0, 1, 2].forEach((i) => S.add(D.star(RED), { ...NOW, x: 1050 + i * 190, y: 360 + (i % 2) * 50, w: 160 }));
    S.stamp('± 14 HARI · BINTANG TIGA', { x: 410, y: 700, w: 1100, at: 1, d: 0.6, fs: 76, style: 'text-align:center;white-space:nowrap' });
  },
  bom(S, { D }) {
    S.text('Ogos <span class="red">1945</span>', { size: 'h2', x: 70, y: 128, w: 700, at: 0, d: -0.2 });
    S.add(atom(D), { anim: 'pop', x: 1450, y: 200, w: 340, at: 0, d: 0 });
    rows(S, [
      ['6 OGOS', '**Little Boy** ➜ Hiroshima', 0.1, RED],
      ['8 OGOS', 'Kabinet Jepun **teruskan perang**', 1, NAVY],
      ['9 OGOS', '**Fat Man** ➜ Nagasaki', 2, RED],
    ], { y0: 560, gap: 200, bw: 230, fs: 44, wide: { w: 1300, y0: 250, gap: 190, bw: 260, fs: 50 } });
    S.add(bomb(D), { anim: 'slideD', x: 1570, y: 600, w: 110, at: 2, d: 0.6 });
  },
  menyerah(S) {
    S.add('<svg viewBox="0 0 200 220"><line x1="30" y1="10" x2="30" y2="210" stroke="#172C63" stroke-width="8"/><path d="M34 20 Q110 0 190 30 L190 120 Q110 90 34 110 Z" fill="#FFFFFF" stroke="#172C63" stroke-width="6"/></svg>', { anim: 'pop', x: 120, y: 160, w: 260, at: 0, d: 0 });
    S.stamp('15 OGOS 1945', { x: 480, y: 190, w: 900, at: 0, d: 0.4, fs: 110, style: 'text-align:center;white-space:nowrap' });
    S.card('<div class="t-label red">Maharaja Hirohito</div><div class="t-h2">umum Jepun menyerah kalah</div>', { anim: 'slideL', x: 70, y: 440, w: 870, at: 0, d: 1.6, rot: -1 });
    S.card('<div class="t-label red">2 September 1945</div><div class="t-h3" style="font-size:50px">Penyerahan rasmi kepada Jen. Douglas MacArthur</div>', { color: 'gold', anim: 'slideR', x: 980, y: 440, w: 870, at: 1, d: 0.2, rot: 1 });
  },
  upacara(S, { D }) {
    S.add(D.ship({ hull: NAVY, sail: '#F3EBDD' }), { anim: 'slideR', x: 70, y: 150, w: 260, at: 0, d: 0 });
    S.card('<div class="t-label red">3 Sept 1945</div><div class="t-h3" style="font-size:46px">British mendarat semula di Pulau Pinang</div>', { anim: 'slideR', x: 360, y: 160, w: 1490, at: 0, d: 0.3, pad: '12px 20px' });
    S.text('Upacara <span class="hl">menyerah kalah</span>', { size: 'h3', x: 70, y: 380, w: 1780, at: 1, d: 0 });
    rows(S, [['10 SEPT', '**Labuan**', 1.25], ['11 SEPT', '**Kuching**', 1.38], ['12 SEPT', '**Singapura** · ditandatangani Lord Mountbatten', 1.52], ['13 SEPT', '**Kuala Lumpur**', 1.85]], { y0: 630, gap: 160, bw: 210, fs: 40, wide: { cols: 2, y0: 480, gap: 160, bw: 220, fs: 42 } });
  },
  tempoh(S) {
    head(S, 'Tempoh <span class="hl">Pendudukan</span>');
    S.add('<div style="height:150px;background:#F5C928;border:5px solid #172C63;border-radius:20px;display:flex;align-items:center;justify-content:space-between;padding:0 50px;font-family:Marker;font-size:60px;color:#172C63"><span>15 FEB 1942</span><span>➜</span><span>12 SEPT 1945</span></div>', { anim: 'wipe', x: 160, y: 260, w: 1600, at: 0, d: 0.3, dur: 1.2, sfx: 'pencil' });
    S.card('<div class="t-label red">Terselamat dalam pengeboman Hiroshima</div><div class="t-h2" style="font-size:64px">RAZAK SENSEI</div><div class="t-body" style="font-size:42px">Abdul Razak Abdul Hamid</div>', { anim: 'slideU', x: 410, y: 520, w: 1100, at: 1, d: 0.2 });
  },
  'bintang-tiga'(S, { D }) {
    S.card('<div class="t-h3" style="text-align:center;color:#FFFDF7">British lewat kembali ➜ <span style="color:#F5C928">KEKOSONGAN KUASA</span></div>', { color: 'red', anim: 'slideU', x: 70, y: 140, w: 1780, at: 0, d: 0.4 });
    [0, 1, 2].forEach((i) => S.add(D.star(RED), { anim: 'pop', x: 90 + i * 130, y: 300, w: 120, at: 1, d: 0.1 + i * 0.15 }));
    S.card('<div class="t-h2">BINTANG TIGA</div><div class="t-body" style="font-size:40px">PKM melalui MPAJA</div>', { anim: 'slideR', x: 70, y: 450, w: 640, at: 1, d: 0.3 });
    ['Bandar', 'Balai polis', 'Pejabat kerajaan'].forEach((t, i) => S.add(`<span class="pill" style="font-size:36px;white-space:nowrap">${t}</span>`, { anim: 'pop', x: 780 + i * 360, y: 300, w: 350, at: 1, d: 3.0 + i * 0.5 }));
    S.card('<div class="t-body" style="font-size:42px">Undang-undang &amp; mahkamah sendiri · hukum mati yang bekerjasama dengan Jepun, terutama <b>orang Melayu</b></div>', { anim: 'slideU', x: 780, y: 420, w: 1070, at: 2, d: 0, pad: '14px 22px' });
    S.stamp('± 14 HARI', { x: 160, y: 680, w: 480, at: 2.85, fs: 92, style: 'text-align:center;white-space:nowrap' });
  },
  fisabilillah(S, { D }) {
    S.svg(D.shield(), { x: 80, y: 140, w: 170, at: 0, d: 0.2 });
    S.card('<div class="t-h2">Gerakan Fi-Sabilillah</div><div class="t-body" style="font-size:42px">pertahankan <b>maruah · hak · harta</b> orang Melayu</div>', { anim: 'slideR', x: 290, y: 150, w: 1560, at: 0, d: 1.2, rot: 1 });
    duo(S, ['JOHOR', '<b>Kiai Salleh</b><br>(Haji Salleh Abdul Karim)<br><span class="hl">Tentera Selempang Merah</span>', 1],
      ['PERAK', '<b>Tuan Haji Bakri Haji Mohd Saman</b><br>Sungai Manik<br><span class="hl">Khalifah Parang Panjang</span>', 2], { y: 640, fs: 34, wide: { y: 420, fs: 46 } });
  },
  lokasi(S) {
    const at = S.map({ bounds: [[99.8, 1.3], [104.2, 5.0]], w: 860 }, { x: 70, y: 135, w: 860, at: 0, d: -0.2, dur: 1.0 });
    [['Batu Pahat', 102.93, 1.85, 0.1, false], ['Muar', 102.57, 2.05, 0.17, true], ['Batu Kikir', 102.33, 2.83, 0.3, false], ['Alor Gajah', 102.21, 2.38, 0.43, true]].forEach(([n, lo, la, f, left]) => S.pin(at, lo, la, `<b>${n}</b>`, { at: f, color: RED, size: 0.75, fs: 28, left }));
    [[100.9, 3.94, 0.6], [101.02, 4.03, 0.72], [100.95, 4.18, 0.82], [101.29, 4.11, 0.92]].forEach(([lo, la, f]) => S.pin(at, lo, la, '', { at: f, color: GOLD, size: 0.7 }));
    S.text('Kebangkitan <span class="hl">Fi-Sabilillah</span>', { size: 'h2', x: 1000, y: 160, w: 850, at: 0, d: 0 });
    S.card('<div class="t-label red">JOHOR · N. SEMBILAN · MELAKA</div><div class="t-body" style="font-size:40px">Batu Pahat · Muar · Batu Kikir · Alor Gajah</div>', { anim: 'slideR', x: 1000, y: 300, w: 850, at: 0.1, pad: '12px 20px' });
    S.card('<div class="t-label red">PERAK</div><div class="t-body" style="font-size:40px">Sungai Manik · Teluk Anson · Kampung Gajah · Bidor</div>', { color: 'gold', anim: 'slideR', x: 1000, y: 530, w: 850, at: 0.6, pad: '12px 20px' });
  },
  onn(S) {
    S.card('<div class="t-label red">Pegawai Daerah Batu Pahat</div><div class="t-h2" style="font-size:60px">DATO\' ONN JAAFAR</div><div class="t-body" style="font-size:38px">atur rundingan di Dewan Perniagaan Cina Batu Pahat</div>', { color: 'gold', anim: 'pop', x: 70, y: 150, w: 1000, at: 0, d: 0.8 });
    S.card('<div class="t-h3" style="text-align:center">Kiai Salleh</div>', { anim: 'slideL', x: 1130, y: 180, w: 300, at: 0, d: 3.2 });
    S.add('<div class="t-big" style="font-size:90px;text-align:center;color:#C93436">⇄</div>', { anim: 'pop', x: 1430, y: 160, w: 120, at: 0, d: 3.8 });
    S.card('<div class="t-h3" style="text-align:center">Bintang Tiga</div>', { anim: 'slideR', x: 1550, y: 180, w: 300, at: 0, d: 4.2 });
    rows(S, [['✓', 'Kiai Salleh bebaskan orang Cina di **Parit Raja**', 1.15, '#3A8A4A'], ['✓', 'Bintang Tiga tinggalkan **Balai Polis Batu Pahat**', 1.6, '#3A8A4A']], { y0: 820, gap: 190, bw: 100, fs: 40, wide: { cols: 1, y0: 480, gap: 150, bw: 100, fs: 46 } });
  },
  'raja-sarawak'(S, { D }) {
    S.svg(D.crown(), { x: 80, y: 140, w: 150, at: 0, d: 0 });
    S.card('<div class="t-label red">Sultan Abu Bakar · Pahang</div><div class="t-body" style="font-size:40px">ke Kuala Lipis, nasihati rakyat</div>', { anim: 'slideR', x: 70, y: 280, w: 860, at: 0, d: 1.4, pad: '12px 20px' });
    S.card('<div class="t-label red">Sultan Abdul Aziz · Perak</div><div class="t-body" style="font-size:40px">lawat daerah &amp; mesyuarat pemulihan</div>', { anim: 'slideR', x: 70, y: 500, w: 860, at: 0, d: 4.6, pad: '12px 20px' });
    S.add('<span class="pill" style="font-size:38px;background:#C93436;color:#FFFDF7">SARAWAK</span>', { anim: 'pop', x: 990, y: 150, w: 400, at: 1, d: -0.2 });
    S.card('<div class="t-label red">Kanowit</div><div class="t-body" style="font-size:40px">permusuhan: bekas gerila SRD ✕ orang Cina yang bersubahat dengan Jepun</div>', { anim: 'slideL', x: 990, y: 280, w: 860, at: 1, d: 0.4, pad: '12px 20px' });
    S.card('<div class="t-label red">Kuching</div><div class="t-body" style="font-size:40px">perintah berkurung tentera Australia ➜ <b>halang pertumpahan darah</b></div>', { color: 'gold', anim: 'slideL', x: 990, y: 540, w: 860, at: 1, d: 5.4, pad: '12px 20px' });
  },
}, { meta: { id: 'yt310', file: 'YT_Bab3_10_Subtopik_3.9' } });
