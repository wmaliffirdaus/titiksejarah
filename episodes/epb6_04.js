// BAB 6 · EPISOD 04 – Subtopik 6.3: Usaha Menangani Ancaman Komunis (≈ 5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 151–162 (+ Nota T4 Bab 6, 6.3 – sembilan langkah).
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, numCard, quizScene, END } from './b4lib.js';
import { soldier, police, gerila, icCard, kampungBaru, hut, radio, leaflet, wire, clock, badge, redStar } from './b6lib.js';

// "LANGKAH n/9" heading used on every measure scene
const step = (S, n, title, o = {}) => {
  S.add(`<span class="pill" style="font-size:30px">LANGKAH ${n}/9</span>`, { anim: 'pop', x: 60, y: 290, w: 300, at: 0, d: -0.3 });
  S.text(title, { size: 'h2', x: 60, y: 350, w: 960, at: 0, d: -0.2, style: `font-size:${o.fs || 60}px` });
};

export default {
  id: 'b6_04',
  file: '04_Bab6_Subtopik_6.3',
  title: 'Usaha Menangani Ancaman Komunis',
  header: { chip: 'BAB 6 • 6.3', sub: 'Usaha Menangani' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6 (6.3)',
  music: { key: 57, bpm: 100, variant: 0 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**Sembilan langkah**… untuk mengalahkan komunis!', pause: 0.4 },
        'Dari kad pengenalan… hingga **perang saraf**. Jom lihat satu per satu!',
      ],
      board: {
        name: 'Hook – sembilan langkah',
        visual: 'Frame pertama lengkap: angka besar "9 LANGKAH"; perisai; askar, polis & rakyat (ILUSTRASI); kad pengenalan; cop "LAWAN KOMUNIS!".',
        doodle: 'Perisai, watak, kad pengenalan, cop.',
        text: '9 LANGKAH · lawan komunis · kad pengenalan ➜ perang saraf',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('<span class="red">9</span> LANGKAH', { size: 'title', x: 40, y: 270, w: 1000, align: 'center', ...NOW, style: 'font-size:140px' });
        S.add(D.shield(NAVY), { ...NOW, x: 400, y: 470, w: 280 });
        S.svg(soldier(D), { ...NOW, x: 90, y: 500, w: 220 });
        S.svg(police(D), { ...NOW, x: 770, y: 500, w: 220 });
        S.svg(icCard(D), { ...NOW, x: 380, y: 820, w: 320 });
        S.stamp('LAWAN KOMUNIS!', { x: 190, y: 1080, w: 700, at: 1, d: 0.6, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 6.3: **Usaha menangani** ancaman komunis.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 6.3"; tajuk; perisai.', doodle: 'Perisai.', text: 'SUBTOPIK 6.3 · Usaha Menangani Ancaman Komunis', anim: 'Tajuk ditulis; perisai pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 6.3</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Usaha <span class="red">Menangani</span><br>Ancaman Komunis', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:84px' });
        S.add(D.shield(NAVY), { anim: 'pop', x: 450, y: 640, w: 180, at: 0, d: 0.7 });
      },
    },
    {
      id: 'undang', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah pertama: **Undang-Undang Darurat**. Sesiapa yang membantu komunis dihukum berat, dan suspek boleh **ditahan tanpa perbicaraan**.',
        'Rumah digeledah, kampung dipagar, dan **hukuman mati** dikenakan kepada sesiapa yang membawa senjata api.',
        'PKM dan parti radikal seperti **AWAS**, **PKMM** dan **Hizbul Muslimin** diharamkan. Pemimpin seperti **Ahmad Boestamam** ditangkap.',
      ],
      board: { name: 'Langkah 1 – Undang-Undang Darurat', visual: 'Penjara doodle; empat kad tindakan; lima sepanduk parti diharamkan dipangkah; tag pemimpin ditangkap.', doodle: 'Penjara, kad, pangkah, tag.', text: 'Undang-Undang Darurat · hukuman berat kepada pembantu komunis · tahan tanpa bicara · geledah rumah, pagar kampung, perintah berkurung · hukuman mati – senjata api & bahan letupan · diharamkan: PKM, AWAS, PETA, PERAM, PKMM, Hizbul Muslimin · ditangkap: Ahmad Boestamam, Ishak Haji Muhammad, Abu Bakar al-Baqir, Khatijah Sidek', anim: 'Penjara pop; kad muncul mengikut narasi; pangkah dihentak; tag pop.' },
      draw(S, { D }) {
        step(S, 1, 'Undang-Undang <span class="red">Darurat</span>');
        S.add(D.jail(), { anim: 'pop', x: 820, y: 270, w: 180, at: 0, d: 0.5 });
        S.card('<div class="t-body" style="font-size:38px">Tahan <span class="hl">tanpa perbicaraan</span></div>', { anim: 'slideR', x: 60, y: 470, w: 960, at: 0, d: 3.2, notape: true, pad: '8px 18px' });
        S.card('<div class="t-body" style="font-size:38px">Geledah rumah · pagar kampung</div>', { anim: 'slideR', x: 60, y: 570, w: 960, at: 1, d: 0.1, notape: true, pad: '8px 18px' });
        S.card('<div class="t-body" style="font-size:38px"><span class="red">Hukuman mati</span> – bawa senjata api</div>', { anim: 'slideR', x: 60, y: 670, w: 960, at: 1, d: 1.2, notape: true, pad: '8px 18px', color: 'gold' });
        ['PKM', 'AWAS', 'PETA', 'PERAM', 'PKMM', 'HIZBUL MUSLIMIN'].forEach((t, i) => S.card(`<div class="t-h3" style="font-size:${i === 5 ? 26 : 38}px;text-align:center;white-space:nowrap">${t}</div>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 800 + Math.floor(i / 3) * 105, w: 300, at: 2, d: 0.1 + i * 0.25, notape: true, pad: '8px 6px', sfx: i ? false : 'pop' }));
        S.stamp('DIHARAMKAN', { x: 60, y: 1040, w: 420, at: 2, d: 2.6, fs: 60, style: 'text-align:center' });
        S.tag('AHMAD BOESTAMAM', 'ditangkap', { x: 520, y: 1040, w: 500, at: 2, d: 3.4 });
      },
    },
    {
      id: 'pasukan1', transition: 'flip',
      lines: [
        'Langkah kedua: **memperkasakan pasukan keselamatan**.',
        '**Cawangan Khas** ditubuhkan oleh **Guy C. Madoc** pada 1950. Anggotanya menyamar dan menyusup ke dalam PKM.',
        '**Special Constables** mengawal ladang dan lombong. **Polis Hutan** memburu komunis di hutan, dan **Polis Wanita** ditubuhkan pada 1955.',
      ],
      board: { name: 'Langkah 2 – pasukan keselamatan (1)', visual: 'Polis doodle (ILUSTRASI) + kaca pembesar; empat kad pasukan: Cawangan Khas (Guy C. Madoc, Ogos 1950), Special Constables (1948, 24 ribu), Polis Hutan, Polis Wanita (Ogos 1955).', doodle: 'Polis, kaca pembesar, kad.', text: 'Pemerkasaan pasukan keselamatan · Cawangan Khas – Guy C. Madoc, Ogos 1950 – menyamar & menyusup · Special Constables – 1948, 24 ribu, kawal ladang & lombong · Polis Hutan – buru komunis · Polis Wanita – Ogos 1955', anim: 'Polis pop; kad pasukan pop mengikut sebutan.' },
      draw(S, { D }) {
        step(S, 2, 'Pasukan <span class="red">keselamatan</span>');
        S.svg(police(D), { x: 840, y: 280, w: 170, at: 0, d: 0.3 });
        S.illus({ x: 870, y: 600, at: 0, d: 0.5 });
        const c = [['CAWANGAN KHAS', 'Guy C. Madoc · Ogos 1950 · menyamar &amp; menyusup', 1, 0.05, 'gold'], ['SPECIAL CONSTABLES', '1948 · 24 ribu · kawal ladang &amp; lombong', 2, 0.05, ''], ['POLIS HUTAN', 'buru komunis di hutan', 2, 1.6, ''], ['POLIS WANITA', 'Ogos 1955', 2, 2.6, '']];
        c.forEach(([h, t, k, f, col], i) => S.card(`<div class="t-h3" style="font-size:40px">${h}</div><div class="t-body" style="font-size:32px">${t}</div>`, { anim: 'slideR', x: 60, y: 480 + i * 190, w: 760, at: k + f, color: col, notape: true, pad: '10px 20px' }));
        S.add(D.magnifier(), { anim: 'pop', x: 860, y: 680, w: 120, at: 1, d: 1.2 });
      },
    },
    {
      id: 'pasukan2', bg: 'grid', transition: 'paper',
      lines: [
        'Ada juga **Senoi Praaq**, pasukan Orang Asli yang digelar "The Silent Killers", dan **Askar Melayu** yang diperbesar daripada tiga kepada tujuh rejimen.',
        '**Askar Komanwel** datang dari Britain, Australia, New Zealand dan lain-lain.',
        'Rakyat turut menyertai **Home Guard**, iaitu pengawal kampung sukarela, dan **Sarawak Rangers** orang Iban membantu menjejak komunis.',
      ],
      board: { name: 'Langkah 2 – pasukan keselamatan (2)', visual: 'Grid enam kad pasukan dengan askar & rakyat doodle (ILUSTRASI): Senoi Praaq (1956, "Urang Perang"), Askar Melayu (3 ➜ 7 rejimen), Askar Komanwel, Auxiliary Police, Home Guard (79 ribu, Julai 1951), Sarawak Rangers ("Agi Idup Agi Ngelaban").', doodle: 'Watak, kad.', text: 'Senoi Praaq – 1956 – Orang Asli – "Urang Perang" / "The Silent Killers" · Askar Melayu – 3 ➜ 7 rejimen · Askar Komanwel – Britain, Australia, New Zealand, Gurkha dll. · Auxiliary Police · Home Guard – pengawal kampung sukarela · Sarawak Rangers – Iban – "Agi Idup Agi Ngelaban"', anim: 'Kad pop mengikut sebutan.' },
      draw(S, { D }) {
        const c = [['SENOI PRAAQ', '"The Silent Killers"', 0, 0.1, RED], ['ASKAR MELAYU', '3 ➜ 7 rejimen', 0, 3.0, NAVY], ['ASKAR KOMANWEL', 'Britain · Australia · NZ', 1, 0.1, NAVY], ['AUXILIARY POLICE', 'kawal bandar &amp; kampung', 1, 1.6, NAVY], ['HOME GUARD', 'pengawal kampung sukarela', 2, 0.3, RED], ['SARAWAK RANGERS', 'Iban · penjejak', 2, 3.2, RED]];
        c.forEach(([h, t, k, f, col], i) => S.card(`<div class="t-h3" style="font-size:36px;color:${col};white-space:nowrap">${h}</div><div class="t-body" style="font-size:30px">${t}</div>`, { anim: 'pop', x: 60 + (i % 2) * 490, y: 300 + Math.floor(i / 2) * 200, w: 470, at: k + f, notape: true, pad: '10px 16px', sfx: 'pop' }));
        S.illus({ x: 870, y: 920, at: 0, d: 0.2 });
        [[soldier(D), 120], [soldier(D, { hat: 'hair' }), 340], [D.rakyat({ pose: 'hold' }), 560], [police(D), 780]].forEach(([sv, x], i) => S.svg(sv, { x, y: 940, w: 170, at: i < 2 ? 0 : 2, d: i < 2 ? 3.4 + i * 0.2 : 0.6 + i * 0.1, dur: 0.6, sfx: false }));
      },
    },
    {
      id: 'ic', transition: 'slideUp',
      lines: [
        'Langkah ketiga: **pendaftaran kebangsaan dan kad pengenalan**, pada **23 Julai 1948**.',
        'Semua yang berumur **12 tahun ke atas** wajib mendaftar dan membawa kad pengenalan, supaya pergerakan dikawal dan orang awam dapat **dibezakan daripada komunis**.',
      ],
      board: { name: 'Langkah 3 – kad pengenalan', visual: 'Kad pengenalan doodle besar; pil "23 JULAI 1948"; lencana "12+"; dua kad tujuan.', doodle: 'Kad pengenalan, lencana.', text: 'Pendaftaran kebangsaan & kad pengenalan · 23 Julai 1948 · 12 tahun ke atas wajib · kawal pergerakan · bezakan orang awam & komunis', anim: 'Kad pengenalan pop; lencana pop; kad tujuan meluncur.' },
      draw(S, { D }) {
        step(S, 3, 'Kad <span class="red">pengenalan</span>');
        S.svg(icCard(D), { x: 60, y: 480, w: 520, at: 0, d: 0.5 });
        S.add('<div style="text-align:center"><span class="pill">23 JULAI 1948</span></div>', { anim: 'pop', x: 600, y: 520, w: 420, at: 0, d: 1.6 });
        S.add(badge('12+', RED, 52), { anim: 'pop', x: 750, y: 640, w: 120, at: 1, d: 0.4 });
        S.card('<div class="t-body" style="font-size:40px"><span class="hl">Kawal pergerakan</span></div>', { anim: 'slideL', x: 60, y: 880, w: 960, at: 1, d: 2.6, notape: true, pad: '10px 20px' });
        S.card('<div class="t-body" style="font-size:40px">Bezakan <b>orang awam</b> dan <span class="red">komunis</span></div>', { anim: 'slideL', x: 60, y: 1000, w: 960, at: 1, d: 3.6, notape: true, pad: '10px 20px', color: 'gold' });
      },
    },
    {
      id: 'briggs', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah keempat: **Rancangan Briggs**, pada **1950**. Ia dilancarkan oleh Sir Henry Gurney, dengan **Sir Harold Briggs** sebagai Pengarah Operasi.',
        'Tujuannya: **memutuskan hubungan PKM dengan Min Yuen**, yang membekalkan makanan, senjata, maklumat dan ubat kepada komunis.',
      ],
      board: { name: 'Langkah 4 – Rancangan Briggs (tujuan)', visual: 'Tag Sir Harold Briggs; gerila komunis (ILUSTRASI) – rantai putus – kad "MIN YUEN" dengan empat ikon bekalan (makanan, senjata, maklumat, ubat).', doodle: 'Watak, rantai putus, guni beras, kotak.', text: 'Rancangan Briggs 1950 · dilancarkan Sir Henry Gurney · Pengarah Operasi: Lt. Jen. Sir Harold Briggs · putuskan hubungan PKM ↔ Min Yuen · Min Yuen: makanan, senjata, maklumat, ubat', anim: 'Tag pop; garisan dipotong dengan pangkah; ikon bekalan pop.' },
      draw(S, { D }) {
        step(S, 4, 'Rancangan <span class="red">Briggs</span> · 1950');
        S.tag('SIR HAROLD BRIGGS', 'Pengarah Operasi', { x: 60, y: 480, w: 600, at: 0, d: 2.4 });
        S.text('dilancarkan oleh Sir Henry Gurney', { size: 'label', x: 60, y: 600, w: 960, at: 0, d: 1.4 });
        S.svg(gerila(D), { x: 80, y: 700, w: 190, at: 1, d: 0.2 });
        S.text('PKM', { size: 'h3', x: 60, y: 1040, w: 230, align: 'center', at: 1, d: 0.3 });
        S.add('<svg viewBox="0 0 300 40"><path d="M0 20 H300" stroke="#172C63" stroke-width="8" stroke-dasharray="18 12"/></svg>', { anim: 'wipeR', x: 300, y: 840, w: 300, at: 1, d: 0.5, sfx: false });
        S.add(D.cross(), { anim: 'stamp', x: 390, y: 790, w: 120, at: 1, d: 0.9 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">MIN YUEN</div>', { anim: 'pop', x: 630, y: 720, w: 390, at: 1, d: 1.3, color: 'gold', notape: true });
        ['Makanan', 'Senjata', 'Maklumat', 'Ubat'].forEach((t, i) => S.card(`<div class="t-body" style="font-size:32px;text-align:center">${t}</div>`, { anim: 'pop', x: 630 + (i % 2) * 200, y: 880 + Math.floor(i / 2) * 90, w: 190, at: 1, d: 2.6 + i * 0.3, notape: true, pad: '4px 4px', sfx: false }));
      },
    },
    {
      id: 'kampung-baru', transition: 'flip',
      lines: [
        'Caranya: penduduk setinggan di **pinggir hutan** dipindahkan ke **Kampung Baru**.',
        'Kampung Baru ada rumah, elektrik, air paip, sekolah dan klinik, tetapi **dipagar kawat berduri** dan dikawal.',
        'Hingga Mac 1952, lebih **423 ribu** orang dipindahkan ke **410** Kampung Baru!',
      ],
      board: { name: 'Langkah 4 – Kampung Baru', visual: 'Pondok pinggir hutan ➜ anak panah ➜ Kampung Baru berpagar kawat berduri; ikon kemudahan; dua kaunter 423 ribu & 410.', doodle: 'Pondok, pokok, Kampung Baru, kawat berduri, kaunter.', text: 'Setinggan pinggir hutan ➜ Kampung Baru · rumah, elektrik, air paip, sekolah, klinik, pusat komuniti, rumah ibadat · pagar kawat berduri, dikawal SC · Mac 1952: >423 ribu orang · 410 Kampung Baru', anim: 'Pondok ➜ anak panah ➜ Kampung Baru; kemudahan pop; kawat dilukis; kaunter pop.' },
      draw(S, { D }) {
        S.svg(hut(D), { x: 60, y: 300, w: 260, at: 0, d: 0.2 });
        S.text('pinggir hutan', { size: 'label', x: 40, y: 530, w: 300, align: 'center', at: 0, d: 0.4 });
        S.arrow(350, 420, 480, 420, { at: 0, d: 1.0, color: RED });
        S.svg(kampungBaru(D), { x: 500, y: 300, w: 520, at: 0, d: 1.4 });
        S.text('KAMPUNG BARU', { size: 'h3', x: 500, y: 560, w: 520, align: 'center', at: 0, d: 1.8 });
        ['Rumah', 'Elektrik', 'Air paip', 'Sekolah', 'Klinik'].forEach((t, i) => S.card(`<div class="t-body" style="font-size:32px;text-align:center">${t}</div>`, { anim: 'pop', x: 60 + i * 196, y: 660, w: 180, at: 1, d: 0.6 + i * 0.3, notape: true, pad: '4px 4px', sfx: i ? false : 'pop' }));
        S.svg(wire(D, 960), { x: 60, y: 790, w: 960, at: 1, d: 2.6, dur: 0.8 });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#C93436">423 ribu</div><div class="t-body" style="font-size:30px;text-align:center">orang dipindahkan</div>', { anim: 'pop', x: 60, y: 920, w: 470, at: 2, d: 1.2, color: 'gold' });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#172C63">410</div><div class="t-body" style="font-size:30px;text-align:center">Kampung Baru</div>', { anim: 'pop', x: 550, y: 920, w: 470, at: 2, d: 2.2 });
      },
    },
    {
      id: 'ampun', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah kelima: **tawaran pengampunan**. Pada **6 September 1949**, Sir Henry Gurney menawarkan pengampunan kepada komunis yang **menyerah diri**,',
        'melalui Radio Malaya, poster, **40 juta risalah** dan 12 juta pas pengampunan.',
        'Langkah keenam: **Kempen Bulan Rakyat Melawan Penjahat**, pada **22 Disember 1949**. Hingga Mac 1950, **435 905 sukarelawan** berbilang kaum mendaftar!',
      ],
      board: { name: 'Langkah 5 & 6 – pengampunan & Kempen Bulan Rakyat', visual: 'Kiri: radio + risalah "PENGAMPUNAN" + pil 6 Sept 1949 + kaunter 40 juta; kanan: kad Kempen Bulan Rakyat 22 Dis 1949 + kaunter 435 905 + watak pelbagai kaum (ILUSTRASI).', doodle: 'Radio, risalah, watak, kaunter.', text: '5 Tawaran pengampunan – 6 Sept 1949 – Sir Henry Gurney · Radio Malaya, poster, 40 juta risalah, 12 juta pas (Cina, Melayu, Tamil) · 6 Kempen Bulan Rakyat Melawan Penjahat – 22 Dis 1949 · 435 905 sukarelawan berbilang kaum (Mac 1950) – eratkan hubungan kaum', anim: 'Langkah 5 pop dahulu; langkah 6 meluncur pada baris ketiga.' },
      draw(S, { D }) {
        S.add('<span class="pill" style="font-size:30px">LANGKAH 5/9</span>', { anim: 'pop', x: 60, y: 290, w: 300, at: 0, d: -0.3 });
        S.text('Tawaran <span class="red">pengampunan</span>', { size: 'h3', x: 60, y: 350, w: 960, at: 0, d: -0.2, style: 'font-size:52px' });
        S.add('<div style="text-align:center"><span class="pill" style="font-size:30px">6 SEPT 1949</span></div>', { anim: 'pop', x: 620, y: 290, w: 400, at: 0, d: 1.2 });
        S.svg(radio(D), { x: 60, y: 450, w: 230, at: 1, d: 0.1 });
        S.svg(leaflet(D, 'PENGAMPUNAN'), { x: 320, y: 440, w: 170, at: 1, d: 0.6 });
        S.card('<div class="t-big" style="font-size:66px;text-align:center;color:#C93436">40 juta</div><div class="t-body" style="font-size:30px;text-align:center">risalah</div>', { anim: 'pop', x: 540, y: 450, w: 480, at: 1, d: 1.6, color: 'gold' });
        S.add('<span class="pill" style="font-size:30px">LANGKAH 6/9</span>', { anim: 'pop', x: 60, y: 720, w: 300, at: 2, d: 0 });
        S.card('<div class="t-h3" style="font-size:42px">Kempen Bulan Rakyat Melawan Penjahat</div><div class="t-body" style="font-size:34px;color:#C93436">22 Disember 1949</div>', { anim: 'slideL', x: 60, y: 790, w: 960, at: 2, d: 0.2, notape: true });
        S.card('<div class="t-big" style="font-size:70px;text-align:center;color:#172C63">435 905</div><div class="t-body" style="font-size:30px;text-align:center">sukarelawan berbilang kaum</div>', { anim: 'pop', x: 60, y: 990, w: 520, at: 2, d: 3.4 });
        [[D.rakyat({ pose: 'cheer' }), 620], [D.pegawai({ pose: 'cheer' }), 760], [D.wanita({ pose: 'cheer' }), 900]].forEach(([sv, x], i) => S.svg(sv, { x, y: 1010, w: 120, at: 2, d: 3.6 + i * 0.12, dur: 0.5, sfx: false }));
      },
    },
    {
      id: 'berkurung', transition: 'slideUp',
      lines: [
        'Langkah ketujuh: **perintah berkurung**, iaitu larangan keluar rumah dalam tempoh tertentu.',
        'Di **Tanjung Malim**, pada Mac 1952, 40 komunis menyerang pekerja yang membaiki paip air, dan 12 orang terkorban.',
        'Penduduk enggan memberi maklumat, lalu perintah berkurung **22 jam** dikenakan!',
      ],
      board: { name: 'Langkah 7 – perintah berkurung', visual: 'Jam doodle "22 JAM"; rumah bertutup; kad koyak Tanjung Malim, Mac 1952 (40 komunis, 12 terkorban); cop "BERKURUNG 22 JAM".', doodle: 'Jam, rumah, kad koyak, cop.', text: 'Perintah berkurung – larangan keluar rumah · Labis, Johor (Jun 1951) · Tanjung Malim, Mac 1952: 40 komunis serang pekerja baiki paip air – 12 terkorban · penduduk enggan beri maklumat ➜ berkurung 22 jam', anim: 'Jam pop; kad koyak naik; cop dihentak pada "22 jam".' },
      draw(S, { D }) {
        step(S, 7, 'Perintah <span class="red">berkurung</span>');
        S.svg(clock(D, ''), { x: 760, y: 280, w: 240, at: 0, d: 0.5 });
        S.svg(hut(D), { x: 60, y: 470, w: 300, at: 0, d: 1.6 });
        S.add(D.cross(), { anim: 'stamp', x: 170, y: 560, w: 90, at: 0, d: 2.4 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">Tanjung Malim · <span class="red">Mac 1952</span></div><div class="t-body" style="font-size:36px;text-align:center">40 komunis serang pekerja paip air<br>12 terkorban</div>', { tear: true, anim: 'slideU', x: 60, y: 720, w: 960, at: 1, d: 0.2 });
        S.stamp('BERKURUNG 22 JAM!', { x: 140, y: 1060, w: 800, at: 2, d: 1.6, fs: 72, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'saraf1', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah kelapan: **perang saraf**, iaitu usaha **memenangi hati dan fikiran rakyat**. Ia dilaksanakan oleh **Sir Gerald Templer**, Pesuruhjaya Tinggi pada 1952.',
        'Templer **mendampingi rakyat**, dengan 122 lawatan ke sekolah, kampung, hospital dan estet.',
        'Syarat kewarganegaraan **dilonggarkan**: kira-kira 1.2 juta orang Cina dan 180 ribu orang India layak menjadi warganegara.',
      ],
      board: { name: 'Langkah 8 – perang saraf (1)', visual: 'Tag Sir Gerald Templer (1952); hati + mentol "hati & fikiran rakyat"; kaunter 122 lawatan; kad kewarganegaraan dengan dua angka.', doodle: 'Hati, mentol, kaunter, kad.', text: 'Perang saraf = memenangi hati & fikiran rakyat · Sir Gerald Templer, Pesuruhjaya Tinggi 1952 · mendampingi rakyat – 122 lawatan · 14 Sept 1952: syarat kewarganegaraan dilonggarkan – ~1.2 juta Cina, 180 ribu India', anim: 'Tag pop; hati pop; angka pop mengikut narasi.' },
      draw(S, { D }) {
        step(S, 8, 'Perang <span class="red">saraf</span>');
        S.add(D.heart(), { anim: 'pop', x: 700, y: 290, w: 130, at: 0, d: 1.6 });
        S.add(D.bulb(), { anim: 'pop', x: 850, y: 270, w: 140, at: 0, d: 2.0, sfx: false });
        S.tag('SIR GERALD TEMPLER', 'Pesuruhjaya Tinggi · 1952', { x: 60, y: 480, w: 700, at: 0, d: 3.8 });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#C93436">122</div><div class="t-body" style="font-size:30px;text-align:center">lawatan</div>', { anim: 'pop', x: 790, y: 460, w: 230, at: 1, d: 0.8, color: 'gold', notape: true });
        S.card('<div class="t-h3" style="font-size:40px">Kewarganegaraan <span class="red">dilonggarkan</span></div>', { anim: 'slideL', x: 60, y: 680, w: 960, at: 2, d: 0.1, notape: true, pad: '10px 20px' });
        S.card('<div class="t-big" style="font-size:72px;text-align:center;color:#172C63">1.2 juta</div><div class="t-body" style="font-size:32px;text-align:center">orang Cina</div>', { anim: 'pop', x: 60, y: 830, w: 470, at: 2, d: 1.6 });
        S.card('<div class="t-big" style="font-size:72px;text-align:center;color:#172C63">180 ribu</div><div class="t-body" style="font-size:32px;text-align:center">orang India</div>', { anim: 'pop', x: 550, y: 830, w: 470, at: 2, d: 2.4 });
      },
    },
    {
      id: 'saraf2', transition: 'flip',
      lines: [
        'Templer juga mengadakan **Pilihan Raya Majlis Perbandaran Kuala Lumpur**, menawarkan **hadiah wang tunai** kepada pemberi maklumat,',
        'membina **kubu** untuk melindungi Orang Asli, dan menyebarkan risalah antikomunis melalui **Radio Malaya**.',
        'Kawasan dibahagi: **kawasan hitam**, di mana komunis aktif, dan **kawasan putih**, yang bebas komunis. Menjelang 1954, Melaka menjadi antara kawasan putih.',
      ],
      board: { name: 'Langkah 8 – perang saraf (2)', visual: 'Empat kad ikon (peti undi PRMP KL, syiling hadiah, kubu Orang Asli, radio); peta Semenanjung separuh hitam/putih dengan label "KAWASAN HITAM" & "KAWASAN PUTIH".', doodle: 'Syiling, perisai, radio, peta.', text: 'Pilihan Raya Majlis Perbandaran KL · hadiah wang tunai ($250 ribu untuk Chin Peng) · 14 kubu Orang Asli · Jabatan Penerangan & Radio Malaya · kawasan hitam (komunis aktif, berkurung) vs kawasan putih (bebas komunis) · 1954: Melaka, Terengganu, Kedah, Perlis, Negeri Sembilan – kawasan putih', anim: 'Kad pop mengikut narasi; kad hitam & putih meluncur.' },
      draw(S, { D }) {
        const c = [['Pilihan Raya Majlis Perbandaran KL', D.scroll('UNDI', { ts: 26 }), 0, 0.2], ['Hadiah wang tunai', D.coins(), 0, 3.6], ['Kubu untuk Orang Asli', D.shield(NAVY), 1, 0.2], ['Risalah antikomunis · Radio Malaya', radio(D), 1, 2.4]];
        c.forEach(([t, ic, k, f], i) => S.card(`<div style="display:flex;align-items:center;gap:14px"><div style="width:90px;flex:none">${ic}</div><div class="t-body" style="font-size:34px">${t}</div></div>`, { anim: 'pop', x: 60 + (i % 2) * 490, y: 300 + Math.floor(i / 2) * 190, w: 470, at: k + f, notape: true, pad: '10px 14px' }));
        S.card('<div class="t-h3" style="font-size:40px;color:#F3EBDD;text-align:center">KAWASAN HITAM</div><div class="t-body" style="font-size:30px;color:#F3EBDD;text-align:center">komunis aktif · berkurung</div>', { anim: 'slideR', x: 60, y: 720, w: 470, at: 2, d: 0.2, notape: true, color: 'navy' });
        S.card('<div class="t-h3" style="font-size:40px;text-align:center">KAWASAN PUTIH</div><div class="t-body" style="font-size:30px;text-align:center">bebas komunis</div>', { anim: 'slideL', x: 550, y: 720, w: 470, at: 2, d: 1.6, notape: true });
        S.card('<div class="t-body" style="font-size:36px;text-align:center"><b>1954</b> · Melaka, Terengganu, Kedah, Perlis, Negeri Sembilan = <span class="hl">kawasan putih</span></div>', { tear: true, anim: 'slideU', x: 60, y: 940, w: 960, at: 2, d: 3.2 });
      },
    },
    {
      id: 'baling', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah kesembilan: **Rundingan Baling**, pada **28 Disember 1955**, di Baling, Kedah.',
        'Wakil kerajaan: **Tunku Abdul Rahman**, Tan Cheng Lock dan David Marshall. Wakil PKM: **Chin Peng**, Chen Tien dan Rashid Maidin.',
        'Tunku mahu PKM **dibubarkan dan menyerah diri**. Chin Peng pula mahu PKM diiktiraf sebagai parti politik yang sah. Tunku menolak, dan rundingan **gagal**!',
      ],
      board: { name: 'Langkah 9 – Rundingan Baling', visual: 'Pil 28 DIS 1955 · Baling, Kedah; dua lajur wakil (kerajaan vs PKM) dengan simbol VS; dua kad tuntutan; cop "GAGAL".', doodle: 'VS, kad, cop.', text: 'Rundingan Baling – 28 Dis 1955 – Sekolah Inggeris Baling, Kedah · Kerajaan: Tunku Abdul Rahman, Tan Cheng Lock, David Marshall · PKM: Chin Peng, Chen Tien, Rashid Maidin · Tunku: PKM bubar & menyerah diri · Chin Peng: PKM diiktiraf parti sah · Tunku menolak ➜ GAGAL', anim: 'Pil pop; nama pop; VS pop; cop dihentak pada "gagal".' },
      draw(S, { D }) {
        step(S, 9, 'Rundingan <span class="red">Baling</span>');
        S.add('<div style="text-align:center"><span class="pill" style="font-size:30px">28 DIS 1955 · KEDAH</span></div>', { anim: 'pop', x: 560, y: 290, w: 460, at: 0, d: 1.4 });
        S.text('KERAJAAN', { size: 'label', x: 60, y: 480, w: 440, align: 'center', at: 1, d: 0.05 });
        S.text('PKM', { size: 'label', x: 580, y: 480, w: 440, align: 'center', at: 1, d: 2.6 });
        ['TUNKU ABDUL RAHMAN', 'TAN CHENG LOCK', 'DAVID MARSHALL'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:${i ? 34 : 30}px;text-align:center;white-space:nowrap">${n}</div>`, { anim: 'slideR', x: 60, y: 540 + i * 95, w: 440, at: 1, d: 0.2 + i * 0.6, notape: true, pad: '8px 6px', color: i ? '' : 'gold', sfx: i ? false : 'swish' }));
        ['CHIN PENG', 'CHEN TIEN', 'RASHID MAIDIN'].forEach((n, i) => S.card(`<div class="t-h3" style="font-size:34px;text-align:center;white-space:nowrap">${n}</div>`, { anim: 'slideL', x: 580, y: 540 + i * 95, w: 440, at: 1, d: 2.8 + i * 0.5, notape: true, pad: '8px 6px', color: i ? '' : 'gold', sfx: i ? false : 'swish' }));
        S.add(D.vs(), { anim: 'pop', x: 480, y: 610, w: 120, at: 1, d: 2.5 });
        S.card('<div class="t-body" style="font-size:34px"><b>Tunku:</b> PKM bubar &amp; menyerah diri</div>', { anim: 'slideU', x: 60, y: 850, w: 960, at: 2, d: 0.2, notape: true, pad: '8px 18px' });
        S.card('<div class="t-body" style="font-size:34px"><b>Chin Peng:</b> PKM diiktiraf parti sah</div>', { anim: 'slideU', x: 60, y: 950, w: 960, at: 2, d: 2.2, notape: true, pad: '8px 18px' });
        S.stamp('RUNDINGAN GAGAL!', { x: 190, y: 1070, w: 700, at: 2, d: 5.2, fs: 72, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah yang melaksanakan perang saraf?', 'Sir Gerald Templer', ['Sir Harold Briggs', 'Sir Gerald Templer', 'Sir Edward Gent'], 'Jawapannya: Sir Gerald Templer, pada 1952!'),
    quizScene('kuiz2', 2, 'Apakah tujuan utama Rancangan Briggs?', 'Putuskan bekalan Min Yuen', ['Iktiraf PKM sebagai parti sah', 'Putuskan bekalan Min Yuen', 'Adakan pilihan raya'], 'Jawapannya: memutuskan hubungan PKM dengan Min Yuen! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: apakah **kesan** zaman darurat terhadap negara kita?'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 6.4 Kesan Zaman Darurat', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">6.4 Kesan Zaman Darurat</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
