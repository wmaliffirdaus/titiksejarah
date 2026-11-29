// BAB 6 · EPISOD 01 – Pengenalan Bab 6: Ancaman Komunis dan Perisytiharan Darurat (≈ 1.5 min)
// Chapter 1 series template (ep01). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 144–145 (Sinopsis, garis masa, Inti Pati, Elemen Kewarganegaraan).
import { NAVY, GOLD, RED, NOW, END } from './b4lib.js';
import { rubberTree, redStar, soldier, kampungBaru } from './b6lib.js';

export default {
  id: 'b6_01',
  file: '01_Bab6_Pengenalan',
  title: 'Bab 6 – Ancaman Komunis dan Perisytiharan Darurat',
  header: { chip: 'BAB 6 • INTRO', sub: 'Darurat 1948' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6',
  music: { key: 57, bpm: 100, variant: 0 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Jun 1948. Tiga pengurus ladang dibunuh di **Sungai Siput**, Perak!', pause: 0.4 },
        'Tanah Melayu pun diisytiharkan **DARURAT**!',
      ],
      board: {
        name: 'Hook – Sungai Siput 1948',
        visual: 'Frame pertama lengkap: tajuk besar "JUN 1948"; pokok getah doodle; pin "Sungai Siput, Perak"; amaran merah; kemudian cop "DARURAT!".',
        doodle: 'Pokok getah, pin, tanda amaran, cop.',
        text: 'JUN 1948 · Sungai Siput, Perak · DARURAT!',
        anim: 'Semua kelihatan pada 0:00; cop DARURAT dihentak pada baris kedua.',
        music: 'Sting jenama pembuka, kemudian muzik latar perlahan.',
      },
      draw(S, { D }) {
        S.text('JUN <span class="red">1948</span>', { size: 'title', x: 40, y: 280, w: 1000, align: 'center', ...NOW, style: 'font-size:130px' });
        S.svg(rubberTree(D), { ...NOW, x: 50, y: 450, w: 360 });
        S.svg(rubberTree(D), { ...NOW, x: 340, y: 540, w: 270 });
        S.card('<div class="t-h3" style="text-align:center">Sungai Siput,<br><span class="red">Perak</span></div>', { ...NOW, x: 630, y: 500, w: 400, notape: true });
        S.add(D.question(), { ...NOW, x: 780, y: 740, w: 110 });
        S.stamp('DARURAT!', { x: 190, y: 1000, w: 700, at: 1, d: 0.5, fs: 110, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'title', transition: 'wipe',
      lines: ['Ini **Titik Sejarah**! Bab 6 Sejarah Tingkatan 4: **Ancaman Komunis dan Perisytiharan Darurat**.'],
      board: {
        name: 'Tajuk bab & maskot',
        visual: 'Kad tajuk bab gaya buku nota; maskot rasmi dengan belon kata.',
        doodle: 'Pil "BAB 6", garis bawah merah, pelekat maskot (imej asal).',
        text: 'BAB 6 · ANCAMAN KOMUNIS DAN PERISYTIHARAN DARURAT · Sejarah Tingkatan 4 KSSM',
        anim: 'Tajuk ditulis; garis bawah dilukis; maskot & belon pop.',
      },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">BAB 6</span></div>', { anim: 'pop', x: 40, y: 330, w: 1000, at: 0 });
        S.text('ANCAMAN KOMUNIS &amp;<br>PERISYTIHARAN <span class="red">DARURAT</span>', { size: 'title', x: 30, y: 430, w: 1020, align: 'center', at: 0, d: 0.4, dur: 1.2, style: 'font-size:72px' });
        S.svg(D.underline(560), { x: 260, y: 655, w: 560, at: 0, d: 1.4, dur: 0.6 });
        S.text('Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 60, y: 715, w: 960, align: 'center', at: 0.4 });
        S.mascot({ x: 110, y: 810, w: 330, at: 0.5, say: '12 tahun <b class="red">darurat</b>, 1948 hingga 1960!', bx: 470, by: 860, bw: 480 });
      },
    },
    {
      id: 'sinopsis', bg: 'grid', transition: 'paper',
      lines: [
        'Matlamat komunis: **merampas kuasa** daripada British dan menubuhkan **Republik Komunis**.',
        'Namun, British berjaya **menawan hati dan fikiran rakyat** untuk bersama-sama membanteras komunis.',
      ],
      board: {
        name: 'Sinopsis – matlamat komunis vs hati rakyat',
        visual: 'Kad kiri: bintang merah + "Republik Komunis" dipangkah; kad kanan: hati + mentol "hati & fikiran rakyat"; watak askar & rakyat (ILUSTRASI).',
        doodle: 'Bintang merah, pangkah, hati, mentol, watak.',
        text: 'Matlamat komunis: rampas kuasa daripada British · tubuhkan Republik Komunis ✗ · British menawan hati & fikiran rakyat',
        anim: 'Kad meluncur; pangkah dihentak; hati pop.',
      },
      draw(S, { D }) {
        S.text('Matlamat <span class="red">komunis</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.add(redStar(), { anim: 'pop', x: 80, y: 410, w: 150, at: 0, d: 0.1 });
        S.card('<div class="t-body" style="font-size:42px"><span class="hl">Rampas kuasa</span> daripada British</div>', { anim: 'slideR', x: 260, y: 400, w: 760, at: 0, d: 0.25, notape: true, pad: '10px 20px' });
        S.card('<div class="t-body" style="font-size:42px">Tubuhkan <span class="hl">Republik Komunis</span></div>', { anim: 'slideR', x: 260, y: 520, w: 760, at: 0, d: 0.6, notape: true, pad: '10px 20px' });
        S.add(D.cross(), { anim: 'stamp', x: 880, y: 500, w: 110, at: 1, d: 0 });
        S.add(D.heart(), { anim: 'pop', x: 90, y: 720, w: 150, at: 1, d: 0.4 });
        S.add(D.bulb(), { anim: 'pop', x: 250, y: 690, w: 140, at: 1, d: 0.5, sfx: false });
        S.card('<div class="t-h3" style="font-size:46px">Menawan <span class="red">hati &amp; fikiran</span> rakyat</div>', { color: 'gold', anim: 'slideL', x: 420, y: 700, w: 600, at: 1, d: 0.45 });
        S.illus({ x: 870, y: 950, at: 1, d: 1 });
        [[soldier(D), 300], [D.rakyat({ pose: 'cheer' }), 480], [D.petani({ pose: 'cheer' }), 660]].forEach(([sv, x], i) => S.svg(sv, { x, y: 950, w: 160, at: 1, d: 1 + i * 0.15, dur: 0.6, sfx: false }));
      },
    },
    {
      id: 'garis-masa', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**1948**: darurat diisytiharkan, PKM diharamkan, dan **kad pengenalan** diperkenalkan. **1949**: MCA ditubuhkan.',
        '**1950**: Rancangan Briggs. **1951**: Sir Henry Gurney **dibunuh**.',
        '**1952**: perang saraf. **1955**: Rundingan Baling. Dan **1960**: darurat **ditamatkan**!',
      ],
      board: {
        name: 'Garis masa bab',
        visual: 'Garis masa merah dengan tujuh hentian bertarikh dan kad penerangan.',
        doodle: 'Garis masa, pil tarikh, kad.',
        text: '1948 Darurat, PKM diharamkan, kad pengenalan · 1949 MCA · 1950 Rancangan Briggs · 1951 Sir Henry Gurney dibunuh · 1952 Perang saraf · 1955 Rundingan Baling · 1960 Darurat tamat',
        anim: 'Garis masa dilukis; hentian pop tepat pada tarikh.',
      },
      draw(S) {
        S.text('GARIS <span class="hl">MASA</span>', { size: 'h2', x: 60, y: 290, w: 960, align: 'center', at: 0, d: -0.2 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 400, w: 40, h: 860, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['1948', 'Darurat · PKM diharamkan · <b>kad pengenalan</b>', 0, 0.02], ['1949', '<b>MCA</b> ditubuhkan', 0, 0.8], ['1950', '<b>Rancangan Briggs</b>', 1, 0.02], ['1951', 'Sir Henry Gurney <span class="red">dibunuh</span>', 1, 0.45], ['1952', '<b>Perang saraf</b>', 2, 0.02], ['1955', '<b>Rundingan Baling</b>', 2, 0.25], ['1960', '<span class="hl">Darurat ditamatkan!</span>', 2, 0.6]];
        st.forEach(([d, t, k, f], i) => {
          const y = 400 + i * 122;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:30px;padding:4px 16px">${d}</span></div>`, { anim: 'pop', x: 30, y: y + 14, w: 220, at: k + f });
          S.card(`<div class="t-body" style="font-size:38px;white-space:nowrap">${t}</div>`, { anim: 'slideR', x: 270, y, w: 770, at: k + f, d: 0.12, pad: '10px 18px', notape: true, color: i === 6 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'penting', transition: 'flip',
      lines: [
        { text: 'Kenapa penting? Kita belajar **berhati-hati** dengan anasir yang menggugat kestabilan negara, dan **sedia berkorban** demi negara.', pause: 0.15 },
        'Topik ini juga penting untuk **SPM**!',
      ],
      board: {
        name: 'Kenapa bab ini penting?',
        visual: 'Tiga kad bernombor; mentol idea di penjuru; bintang pada SPM.',
        doodle: 'Mentol, bintang.',
        text: '1 Berhati-hati dengan anasir yang menggugat kestabilan negara · 2 Sedia berkorban demi negara · 3 Penting untuk SPM',
        anim: 'Mentol pop; kad masuk mengikut narasi; bintang berdenyut pada SPM.',
      },
      draw(S, { D }) {
        S.text('Kenapa <span class="hl">PENTING</span>?', { size: 'title', x: 80, y: 320, w: 700, at: 0 });
        S.add(D.bulb(), { anim: 'pop', x: 790, y: 290, w: 190, at: 0, d: 0.4 });
        const card = (n, txt, y, at, color) => S.card(`<div style="display:flex;align-items:center;gap:22px"><div class="t-big" style="font-size:96px;color:${color}">${n}</div><div class="t-body">${txt}</div></div>`, { anim: 'slideL', x: 90, y, w: 880, at });
        card(1, '<span class="hl">Berhati-hati</span> dengan anasir yang menggugat negara', 520, 0.3, RED);
        card(2, '<span class="hl">Sedia berkorban</span> demi negara', 780, 0.75, NAVY);
        card(3, 'Penting untuk <span class="hl">SPM</span>!', 1010, 1, RED);
        S.add(D.star(), { anim: 'pop', x: 830, y: 1000, w: 120, at: 1, d: 0.3, pulse: [{ at: 1, d: 0.5 }] });
      },
    },
    {
      id: 'peta-siri', bg: 'grid', transition: 'slideUp', gap: 0.2,
      lines: [
        'Ada empat subtopik:',
        '6.1, kemasukan pengaruh komunis.',
        '6.2, ancaman komunis.',
        '6.3, usaha menangani ancaman komunis.',
        '6.4, kesan zaman darurat. Setiap episod ada **kuiz mini**!',
      ],
      board: {
        name: 'Peta siri – empat subtopik',
        visual: 'Laluan bertitik dengan empat hentian bernombor dan ikon; cop "+ KUIZ MINI".',
        doodle: 'Bintang merah, amaran, perisai, Kampung Baru; cop.',
        text: '6.1 Kemasukan pengaruh komunis · 6.2 Ancaman komunis · 6.3 Usaha menangani ancaman komunis · 6.4 Kesan zaman darurat · + kuiz mini setiap episod',
        anim: 'Setiap hentian pop tepat ketika subtopik disebut; cop kuiz dihentak di akhir.',
      },
      draw(S, { D }) {
        S.text('4 SUBTOPIK', { size: 'h2', x: 80, y: 300, w: 900, at: 0 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 410, w: 40, at: 0, d: 0.5, dur: 1.5, sfx: false });
        const rows = [['6.1', 'Kemasukan pengaruh komunis', redStar(), RED], ['6.2', 'Ancaman komunis', D.burst(), NAVY], ['6.3', 'Usaha menangani ancaman', D.shield(NAVY), RED], ['6.4', 'Kesan zaman darurat', kampungBaru(D), NAVY]];
        rows.forEach(([n, t, icon, c], i) => {
          const y = 410 + i * 210;
          S.add(`<div style="width:120px;height:120px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:42px;color:#F5C928">${n}</div>`, { anim: 'pop', x: 100, y, w: 120, at: i + 1 });
          S.card(`<div class="t-body" style="font-size:42px">${t}</div>`, { anim: 'slideR', x: 250, y: y - 4, w: 560, at: i + 1, d: 0.15, pad: '16px 22px' });
          S.svg(icon, { x: 835, y: y + 5, w: 150, at: i + 1, d: 0.3, dur: 0.9, sfx: false });
        });
        S.stamp('+ KUIZ MINI', { x: 260, y: 1210, w: 560, at: 4, d: 0.75, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'penutup', transition: 'paper',
      lines: [{ text: 'Jom mulakan: bagaimana **pengaruh komunis** masuk ke negara kita?', pause: 0.2 }],
      tail: 0.9,
      board: {
        name: 'Penutup & seruan',
        visual: 'Maskot rasmi menunjuk ke kad "Episod seterusnya".',
        doodle: 'Pelekat maskot, anak panah, kad.',
        text: 'Jom mulakan! · Seterusnya: 6.1 Kemasukan Pengaruh Komunis',
        anim: 'Maskot pop, anak panah dilukis, kad pop.',
      },
      draw(S) {
        S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label" style="color:#C93436">Episod seterusnya</div><div class="t-h3">6.1 Kemasukan Pengaruh Komunis</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
