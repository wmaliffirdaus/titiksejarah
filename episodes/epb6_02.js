// BAB 6 · EPISOD 02 – Subtopik 6.1: Kemasukan Pengaruh Komunis di Negara Kita (≈ 3 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 146–148 (+ Nota T4 Bab 6, 6.1).
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, numCard, banner, quizScene, END } from './b4lib.js';
import { redStar, badge } from './b6lib.js';

export default {
  id: 'b6_02',
  file: '02_Bab6_Subtopik_6.1',
  title: 'Kemasukan Pengaruh Komunis di Negara Kita',
  header: { chip: 'BAB 6 • 6.1', sub: 'Pengaruh Komunis' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6 (6.1)',
  music: { key: 57, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Sebuah parti ditubuhkan di **Kuala Pilah**… dan ia akan menggugat seluruh Tanah Melayu!', pause: 0.4 },
        'Bagaimana pengaruh **komunis** masuk ke negara kita?',
      ],
      board: {
        name: 'Hook – parti di Kuala Pilah',
        visual: 'Frame pertama lengkap: tajuk "KUALA PILAH, 1930"; bintang merah besar; peta Semenanjung dengan pin; tanda soal; cop "PKM?".',
        doodle: 'Bintang merah, peta, pin, tanda soal, cop.',
        text: 'KUALA PILAH · 1930 · PKM?',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('KUALA PILAH, <span class="red">1930</span>', { size: 'title', x: 30, y: 290, w: 1020, align: 'center', ...NOW, style: 'font-size:92px' });
        const at = S.map({ bounds: MALAYA, w: 460 }, { ...NOW, x: 540, y: 420, w: 480 });
        S.pin(at, 102.25, 2.82, '<b>Kuala Pilah</b>', { ...NOW, color: RED, fs: 36, left: true });
        S.add(redStar(), { ...NOW, x: 60, y: 450, w: 440 });
        S.add(D.question(), { ...NOW, x: 230, y: 900, w: 110 });
        S.stamp('PKM?', { x: 300, y: 1060, w: 480, at: 1, d: 0.3, fs: 110, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 6.1: **Kemasukan pengaruh komunis** di negara kita.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 6.1"; tajuk; bintang merah.', doodle: 'Bintang merah.', text: 'SUBTOPIK 6.1 · Kemasukan Pengaruh Komunis', anim: 'Tajuk ditulis; bintang pop.' },
      draw(S) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 6.1</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Kemasukan<br>Pengaruh <span class="red">Komunis</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.add(redStar(), { anim: 'pop', x: 450, y: 660, w: 180, at: 0, d: 0.7 });
      },
    },
    {
      id: 'definisi', bg: 'grid', transition: 'paper',
      lines: [
        'Komunisme diasaskan oleh **Karl Marx** dan **Friedrich Engels**, penulis *Communist Manifesto* dan *Das Kapital*.',
        'Ia fahaman politik yang menjadikan **ekonomi dan barang pengguna milik negara**. Pengaruhnya datang dari dua negara: **China** dan **Indonesia**.',
      ],
      board: { name: 'Definisi komunisme', visual: 'Dua tag pengasas; dua buku (Communist Manifesto, Das Kapital); kad koyak definisi; dua anak panah "China" & "Indonesia".', doodle: 'Buku, kad koyak, anak panah.', text: 'Karl Marx & Friedrich Engels · Communist Manifesto · Das Kapital · ekonomi & barang pengguna milik negara · dari China & Indonesia', anim: 'Tag pop; buku dilukis; kad naik; anak panah pada nama negara.' },
      draw(S, { D }) {
        S.text('Apa itu <span class="hl">komunisme?</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.tag('KARL MARX', 'pengasas', { x: 60, y: 400, w: 440, at: 0, d: 0.15 });
        S.tag('FRIEDRICH ENGELS', 'pengasas', { x: 560, y: 400, w: 460, at: 0, d: 0.35 });
        S.svg(D.book('COMMUNIST|MANIFESTO', RED, { size: 20 }), { x: 230, y: 530, w: 190, at: 0, d: 0.6 });
        S.svg(D.book('DAS|KAPITAL', NAVY, { size: 24 }), { x: 640, y: 530, w: 190, at: 0, d: 0.8 });
        S.card('<div class="t-body" style="font-size:40px;text-align:center">Ekonomi &amp; barang pengguna<br><span class="hl">milik negara</span></div>', { tear: true, anim: 'slideU', x: 90, y: 830, w: 900, at: 1, d: 0.2 });
        S.card('<div class="t-h3" style="text-align:center">CHINA</div>', { anim: 'pop', x: 120, y: 1090, w: 360, at: 1, d: 1.6, color: 'gold', notape: true });
        S.card('<div class="t-h3" style="text-align:center">INDONESIA</div>', { anim: 'pop', x: 600, y: 1090, w: 360, at: 1, d: 1.9, color: 'gold', notape: true });
      },
    },
    {
      id: 'china1', transition: 'flip',
      lines: [
        'Dari China: sejak awal **1920-an**, melalui cawangan **Parti Kuomintang**, atau KMT.',
        'Menjelang **1924**, pengaruhnya sampai ke Muar, Melaka, Seremban, Klang, Kuala Lumpur dan Sungai Petani.',
      ],
      board: { name: 'Dari China – KMT', visual: 'Sepanduk "KMT · Parti Kuomintang"; peta Semenanjung dengan enam titik; senarai enam bandar.', doodle: 'Sepanduk, peta, titik.', text: 'Awal 1920-an · cawangan Parti Kuomintang (KMT) · 1924: Muar, Melaka, Seremban, Klang, Kuala Lumpur, Sungai Petani', anim: 'Sepanduk pop; titik muncul pada setiap bandar.' },
      draw(S, { D }) {
        S.text('Dari <span class="red">CHINA</span>', { size: 'h2', x: 60, y: 295, w: 600, at: 0, d: -0.3 });
        S.add(banner(D, 'KMT', GOLD), { anim: 'pop', x: 620, y: 280, w: 380, at: 0, d: 0.6 });
        S.text('Parti Kuomintang · awal 1920-an', { size: 'label', x: 40, y: 560, w: 1000, align: 'center', at: 0, d: 0.8 });
        const at = S.map({ bounds: MALAYA, w: 420 }, { x: 60, y: 640, w: 440, at: 1, d: -0.2, dur: 0.8 });
        const towns = [['Muar', 102.57, 2.04], ['Melaka', 102.25, 2.19], ['Seremban', 101.94, 2.73], ['Klang', 101.45, 3.04], ['Kuala Lumpur', 101.69, 3.14], ['Sungai Petani', 100.49, 5.65]];
        towns.forEach(([n, lon, lat], i) => {
          S.pin(at, lon, lat, '', { at: 1, d: 0.6 + i * 0.5, color: RED, size: 0.7 });
          S.card(`<div class="t-body" style="font-size:38px">${n}</div>`, { anim: 'slideL', x: 560, y: 650 + i * 100, w: 440, at: 1, d: 0.6 + i * 0.5, notape: true, pad: '6px 18px', sfx: i ? false : 'swish' });
        });
        S.add(`<div>${badge('1924', NAVY, 36)}</div>`, { anim: 'pop', x: 400, y: 640, w: 120, at: 1, d: 0.1 });
      },
    },
    {
      id: 'china2', bg: 'grid', transition: 'paper',
      lines: [
        '**Main School** pula bergerak dalam kalangan **orang Hailam**, di bawah Parti Komunis China.',
        'Pada **1927**, KMT dan PKC berpecah. Lalu **Comintern** di Moscow mengarahkan penubuhan **Parti Komunis Nanyang** pada **1928**.',
        'Apabila PKN **gagal**, Comintern mengarahkan penubuhan **PKM**.',
      ],
      board: { name: 'Main School ➜ PKN ➜ PKM', visual: 'Carta alir menegak: Main School (orang Hailam, PKC) ➜ 1927 KMT & PKC berpecah ➜ Comintern (Moscow) ➜ PKN 1928 ✗ ➜ PKM.', doodle: 'Kotak carta alir, anak panah, pangkah, bintang merah.', text: 'Main School – orang Hailam, di bawah PKC · 1927 KMT & PKC berpecah · Comintern (Moscow) ➜ Parti Komunis Nanyang 1928 · PKN gagal ➜ PKM', anim: 'Kotak muncul mengikut narasi; pangkah pada PKN; PKM dicop.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:44px">Main School</div><div class="t-body" style="font-size:34px">orang Hailam · di bawah <b>PKC</b></div>', { anim: 'slideR', x: 60, y: 300, w: 960, at: 0, d: 0.1 });
        S.add(`<div>${badge('1927', RED, 36)}</div>`, { anim: 'pop', x: 60, y: 520, w: 120, at: 1, d: 0.1 });
        S.card('<div class="t-body" style="font-size:40px">KMT &amp; PKC <span class="red">berpecah</span></div>', { anim: 'slideR', x: 210, y: 525, w: 810, at: 1, d: 0.2, notape: true, pad: '10px 20px' });
        S.card('<div class="t-h3" style="font-size:44px">COMINTERN <span class="t-body" style="font-size:34px">(Moscow)</span></div>', { anim: 'pop', x: 60, y: 690, w: 600, at: 1, d: 0.95, color: 'gold', notape: true });
        S.add(D.globe(), { anim: 'pop', x: 720, y: 660, w: 160, at: 1, d: 1.1, sfx: false });
        S.card('<div class="t-body" style="font-size:40px"><b>PKN</b> · Parti Komunis Nanyang <span class="red">1928</span></div>', { anim: 'slideR', x: 60, y: 870, w: 960, at: 1, d: 1.9, notape: true, pad: '10px 20px' });
        S.add(D.cross(), { anim: 'stamp', x: 900, y: 850, w: 110, at: 2, d: 0.2 });
        S.add(redStar(), { anim: 'pop', x: 300, y: 1040, w: 140, at: 2, d: 0.8 });
        S.stamp('PKM', { x: 470, y: 1060, w: 300, at: 2, d: 0.95, fs: 90, style: 'text-align:center' });
      },
    },
    {
      id: 'indonesia', transition: 'slideUp',
      lines: [
        'Dari Indonesia: pada **1920**, pemimpin komunis seperti **Tan Malaka** dan **Alimin** menyebarkan fahaman ini di Seberang Perai, Pulau Pinang, Perak Utara dan Kedah.',
        'Selepas **PKI** gagal menguasai Jawa pada **1926**, PKI membuka cawangan di Tanah Melayu.',
        'Namun, orang Melayu **tidak menyokongnya**, kerana komunis menggunakan **kekerasan**.',
      ],
      board: { name: 'Dari Indonesia – PKI', visual: 'Tag Tan Malaka & Alimin; peta utara Semenanjung dengan empat titik; sepanduk PKI; cop "DITOLAK ORANG MELAYU".', doodle: 'Tag, peta, sepanduk, cop.', text: '1920 · Tan Malaka & Alimin · Seberang Perai, Pulau Pinang, Perak Utara, Kedah · PKI gagal di Jawa 1926 ➜ cawangan di Tanah Melayu · orang Melayu menolak – kekerasan', anim: 'Tag pop; titik muncul; cop dihentak pada "tidak menyokongnya".' },
      draw(S, { D }) {
        S.text('Dari <span class="red">INDONESIA</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.tag('TAN MALAKA', '', { x: 60, y: 400, w: 440, at: 0, d: 0.35 });
        S.tag('ALIMIN', '', { x: 580, y: 400, w: 440, at: 0, d: 0.5 });
        ['Seberang Perai', 'Pulau Pinang', 'Perak Utara', 'Kedah'].forEach((n, i) => S.card(`<div class="t-body" style="font-size:36px;text-align:center;white-space:nowrap">${n}</div>`, { anim: 'pop', x: 60 + (i % 2) * 490, y: 520 + Math.floor(i / 2) * 100, w: 470, at: 0, d: 0.75 + i * 0.12, notape: true, pad: '6px 10px', sfx: i ? false : 'pop' }));
        S.add(banner(D, 'PKI', PAPER), { anim: 'pop', x: 60, y: 760, w: 300, at: 1, d: 0.1 });
        S.card('<div class="t-body" style="font-size:38px">Gagal kuasai Jawa <span class="red">1926</span> ➜ buka cawangan di <span class="hl">Tanah Melayu</span></div>', { anim: 'slideL', x: 390, y: 770, w: 630, at: 1, d: 0.5, notape: true, pad: '10px 18px' });
        S.svg(D.rakyat({ hat: 'songkok', pose: 'down', mood: 'sad' }), { x: 80, y: 990, w: 150, at: 2, d: 0.1 });
        S.stamp('DITOLAK ORANG MELAYU!', { x: 250, y: 1060, w: 790, at: 2, d: 0.4, fs: 52, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'pkm', bg: 'grid', transition: 'paper',
      lines: [
        '**PKM** ditubuhkan pada **30 April 1930** di **Kuala Pilah**, Negeri Sembilan.',
        'PKM bergerak melalui **kesatuan sekerja**, pertubuhan, akhbar dan sekolah Cina.',
      ],
      board: { name: 'Penubuhan PKM', visual: 'Kad kalendar "30 APRIL 1930"; peta pin Kuala Pilah; empat ikon saluran (kesatuan sekerja, pertubuhan, akhbar, sekolah Cina).', doodle: 'Kalendar, peta, pin, ikon.', text: 'PKM – 30 April 1930 – Kuala Pilah, Negeri Sembilan · bergerak melalui kesatuan sekerja, pertubuhan, akhbar, sekolah Cina', anim: 'Kalendar pop; pin jatuh; ikon pop satu demi satu.' },
      draw(S, { D }) {
        S.text('Parti Komunis <span class="red">Malaya</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.card('<div class="t-label red" style="text-align:center">DITUBUHKAN</div><div class="t-big" style="font-size:64px;text-align:center">30 APRIL<br>1930</div>', { anim: 'pop', x: 60, y: 400, w: 430, at: 0, d: 0.3, color: 'gold' });
        const at = S.map({ bounds: MALAYA, w: 380 }, { x: 600, y: 390, w: 400, at: 0, d: 0.6, dur: 0.8 });
        S.pin(at, 102.25, 2.82, '<b>Kuala Pilah</b>', { at: 0, d: 1.6, color: RED, fs: 34, left: true });
        ['Kesatuan sekerja', 'Pertubuhan', 'Akhbar', 'Sekolah Cina'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:40px;text-align:center;white-space:nowrap">${n}</div>`, { anim: 'slideU', x: 60 + (i % 2) * 490, y: 920 + Math.floor(i / 2) * 140, w: 470, at: 1, d: 0.1 + i * 0.4, notape: true, pad: '12px 10px', color: i === 0 ? 'gold' : '' }));
      },
    },
    {
      id: 'jepun', transition: 'flip',
      lines: [
        'Semasa pendudukan Jepun, PKM **bekerjasama dengan British** dan membentuk **MPAJA** pada **1942**. Mereka menerima senjata, latihan dan bekalan daripada British.',
        'Selepas Jepun kalah, **Bintang Tiga** melakukan kekejaman. MPAJA dibubarkan pada **1 Disember 1945**, tetapi PKM **dibenarkan bergerak secara sah**.',
      ],
      board: { name: 'Zaman Jepun & selepasnya', visual: 'Dua kad bernombor: (1) MPAJA 1942 + ikon senjata/latihan/bekalan; (2) Bintang Tiga – kekejaman; MPAJA dibubarkan 1 Dis 1945; cop "PKM SAH!".', doodle: 'Kotak bekalan, bintang, cop.', text: 'Zaman Jepun: PKM + British ➜ MPAJA (1942) · senjata, latihan, bekalan · Selepas Jepun kalah: kekejaman Bintang Tiga · MPAJA dibubarkan 1 Dis 1945 · PKM dibenarkan bergerak secara sah', anim: 'Kad meluncur; cop dihentak pada "secara sah".' },
      draw(S, { D }) {
        S.card(numCard(1, 'Zaman Jepun: PKM + British ➜ <span class="hl">MPAJA 1942</span>', RED, 42), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.1 });
        ['Senjata', 'Latihan', 'Bekalan'].forEach((t, i) => S.card(`<div class="t-body" style="font-size:38px;text-align:center">${t}</div>`, { anim: 'pop', x: 90 + i * 310, y: 500, w: 280, at: 0, d: 1.9 + i * 0.25, notape: true, pad: '8px 8px', sfx: i ? false : 'pop' }));
        S.card(numCard(2, 'Selepas Jepun kalah: kekejaman <span class="red">Bintang Tiga</span>', NAVY, 42), { anim: 'slideL', x: 60, y: 660, w: 960, at: 1, d: 0 });
        S.card('<div class="t-body" style="font-size:40px;text-align:center">MPAJA dibubarkan · <span class="hl">1 Disember 1945</span></div>', { tear: true, anim: 'slideU', x: 90, y: 870, w: 900, at: 1, d: 1.3 });
        S.stamp('TETAPI PKM KEKAL SAH!', { x: 140, y: 1080, w: 800, at: 1, d: 2.3, fs: 64, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'susup', bg: 'grid', transition: 'paper',
      lines: [
        'PKM menyusup ke dalam **PMFTU**. Antara Disember 1947 hingga Mei 1948, mereka menguasai **335 kesatuan sekerja**,',
        'dan menyusup dalam **PKMM**, **MDU** dan **PUTERA-AMCJA**.',
        'British bertindak: **Trade Union Ordinance 1948** menyekat pengaruh komunis dalam kesatuan sekerja, dan akhirnya PKM **diharamkan**!',
      ],
      board: { name: 'Penyusupan PKM & tindakan British', visual: 'Kaunter besar "335 kesatuan sekerja"; tiga sepanduk (PKMM, MDU, PUTERA-AMCJA) dengan kaca pembesar; dokumen "Trade Union Ordinance 1948"; cop "PKM DIHARAMKAN".', doodle: 'Kaca pembesar, sepanduk, skrol, cop.', text: 'PMFTU · 335 kesatuan sekerja (Dis 1947 – Mei 1948) · PKMM, MDU, PUTERA-AMCJA · Trade Union Ordinance No. 9 of 1948 · PKM diharamkan', anim: 'Nombor pop; sepanduk pop; skrol dilukis; cop dihentak pada "diharamkan".' },
      draw(S, { D }) {
        S.text('PKM <span class="red">menyusup</span>', { size: 'h2', x: 60, y: 295, w: 700, at: 0, d: -0.3 });
        S.add(D.magnifier(), { anim: 'pop', x: 820, y: 280, w: 150, at: 0, d: 0.2 });
        S.card('<div class="t-label" style="text-align:center">PMFTU</div><div class="t-big" style="font-size:110px;text-align:center;color:#C93436">335</div><div class="t-body" style="font-size:36px;text-align:center">kesatuan sekerja</div>', { anim: 'pop', x: 300, y: 420, w: 480, at: 0, d: 1.2, color: 'gold' });
        ['PKMM', 'MDU', 'PUTERA-AMCJA'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:${i === 2 ? 34 : 44}px;text-align:center;white-space:nowrap">${n}</div>`, { anim: 'pop', x: 60 + i * 330, y: 760, w: 300, at: 1, d: 0.35 + i * 0.3, notape: true, pad: '12px 6px', sfx: i ? false : 'pop' }));
        S.svg(D.scroll('ORDINAN 1948', { ts: 30 }), { x: 60, y: 900, w: 280, at: 2, d: 0.6 });
        S.text('Trade Union Ordinance No. 9 of 1948', { size: 'label', x: 360, y: 920, w: 660, at: 2, d: 0.8 });
        S.stamp('PKM DIHARAMKAN!', { x: 360, y: 1030, w: 660, at: 2, d: 3.6, fs: 64, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Di manakah PKM ditubuhkan pada 1930?', 'Kuala Pilah', ['Kuala Lumpur', 'Kuala Pilah', 'Sungai Siput'], 'Jawapannya: Kuala Pilah, Negeri Sembilan! Bukan Kuala Lumpur, ya!'),
    quizScene('kuiz2', 2, 'Siapakah yang mengarahkan penubuhan Parti Komunis Nanyang?', 'Comintern', ['Comintern', 'Parti Kuomintang', 'PKI'], 'Jawapannya: Comintern, yang berpusat di Moscow! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **ancaman komunis**, dan bagaimana **darurat** diisytiharkan!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 6.2 Ancaman Komunis', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">6.2 Ancaman Komunis</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
