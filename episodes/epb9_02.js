// BAB 9 · EPISOD 02 – Subtopik 9.1: Usaha Rundingan Kemerdekaan (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 216–219.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';
import { plane } from './b9lib.js';

export default {
  id: 'b9_02',
  file: '02_Bab9_Subtopik_9.1',
  title: 'Usaha Rundingan Kemerdekaan',
  header: { chip: 'BAB 9 • 9.1', sub: 'Rundingan Merdeka' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9 (9.1)',
  music: { key: 60, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Tunku mahu ke London. Tetapi beliau pilih **kapal laut**, bukan kapal terbang!', pause: 0.4 },
        'Kenapa? Jom teka!',
      ],
      board: { name: 'Hook – kapal laut ke London', visual: 'Frame pertama lengkap: tajuk "KAPAL LAUT?"; kapal besar; kapal terbang dipangkah; tanda soal.', doodle: 'Kapal, kapal terbang, pangkah, tanda soal.', text: 'KAPAL LAUT, BUKAN KAPAL TERBANG? · KENAPA?', anim: 'Semua kelihatan pada 0:00; tanda soal berdenyut.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('KAPAL <span class="red">LAUT</span>?', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:112px' });
        S.svg(D.ship(), { ...NOW, x: 90, y: 480, w: 520 });
        S.svg(plane(D), { ...NOW, x: 640, y: 560, w: 360 });
        S.add(D.cross(), { ...NOW, x: 740, y: 560, w: 150 });
        S.add(D.question(), { ...NOW, x: 470, y: 900, w: 140, pulse: [{ at: 1, d: 0 }] });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 9.1: **Usaha rundingan kemerdekaan**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 9.1"; tajuk; kapal.', doodle: 'Kapal.', text: 'SUBTOPIK 9.1 · Usaha Rundingan Kemerdekaan', anim: 'Tajuk ditulis; kapal pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 9.1</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Usaha Rundingan<br><span class="red">Kemerdekaan</span>', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:92px;line-height:1.1' });
        S.svg(D.ship(), { x: 300, y: 700, w: 480, at: 0, d: 0.6 });
      },
    },
    {
      id: 'faktor', bg: 'grid', transition: 'paper',
      lines: [
        'Apa yang mendorong rundingan? Pertama, selepas Perang Dunia Kedua, **Mesir, India, Burma dan Filipina** mencapai kemerdekaan.',
        'Kedua, British **berjanji** membantu kita berkerajaan sendiri. Ketiga, **PRU 1955** menjadi asas perlembagaan.',
      ],
      board: { name: 'Faktor rundingan', visual: 'Tiga kad bernombor.', doodle: 'Kad bernombor.', text: '1 Pengaruh luar (Mesir, India, Burma, Filipina) · 2 Jaminan British berkerajaan sendiri · 3 PRU 1955 asas perlembagaan', anim: 'Kad masuk mengikut narasi.' },
      draw(S) {
        S.text('3 <span class="hl">FAKTOR</span>', { size: 'h2', x: 60, y: 300, w: 960, at: 0, d: -0.2 });
        S.card(numCard(1, 'Mesir, India, Burma, Filipina <span class="hl">merdeka</span>', RED, 40), { anim: 'slideL', x: 60, y: 440, w: 960, at: 0, d: 1.0 });
        S.card(numCard(2, 'British <span class="hl">berjanji</span> beri kerajaan sendiri', NAVY, 40), { anim: 'slideR', x: 60, y: 700, w: 960, at: 1, d: 0.1 });
        S.card(numCard(3, '<span class="hl">PRU 1955</span> jadi asas', RED, 40), { anim: 'slideL', x: 60, y: 960, w: 960, at: 1, d: 3.6 });
      },
    },
    {
      id: 'wakil', transition: 'flip',
      lines: [
        'Rombongan ke London ada **dua pihak**. Wakil **Raja-raja Melayu**: Menteri Besar Perak, Selangor, Johor dan Kelantan.',
        'Wakil **Perikatan**: Tunku, Razak, H.S. Lee dan Dr. Ismail. Semua kaum menyokong, termasuk Parti Rakyat dan Parti Negara!',
      ],
      board: { name: 'Anggota rombongan', visual: 'Dua lajur: Raja-raja Melayu (4 Menteri Besar) dan Perikatan (4 tokoh); cop "SEMUA KAUM SOKONG".', doodle: 'Kad, cop.', text: 'Raja-raja: MB Perak (Dato\' Panglima Bukit Gantang), Selangor (Abdul Aziz Abdul Majid), Johor (Mohamad Seth Mohammad Said), Kelantan (Nik Ahmad Kamil) · Perikatan: Tunku, Razak, H.S. Lee, Dr. Ismail', anim: 'Lajur pop; cop dihentak.' },
      draw(S) {
        S.card('<div class="t-h3" style="font-size:36px;text-align:center">RAJA-RAJA MELAYU</div>' + ['MB Perak', 'MB Selangor', 'MB Johor', 'MB Kelantan'].map((t) => `<div class="t-body" style="font-size:36px">• ${t}</div>`).join(''), { anim: 'slideL', x: 50, y: 310, w: 480, at: 0, d: 0.3 });
        S.card('<div class="t-h3" style="font-size:36px;text-align:center">PERIKATAN</div>' + ['Tunku Abdul Rahman', 'Abdul Razak', 'H.S. Lee', 'Dr. Ismail'].map((t) => `<div class="t-body" style="font-size:34px;white-space:nowrap">• ${t}</div>`).join(''), { anim: 'slideR', x: 550, y: 310, w: 480, at: 1, d: 0.2, color: 'gold' });
        S.stamp('SEMUA KAUM SOKONG!', { x: 150, y: 1000, w: 780, at: 1, d: 5.0, fs: 62, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'perjalanan', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**1 Januari 1956**, kapal **M.V. Asia** berlepas dari **Tanjung Pagar**, Singapura. Kira-kira **10 ribu orang** menghantar!',
        'Rombongan singgah di **Karachi**, kemudian naik kapal terbang, dan tiba di **London** pada **14 Januari**.',
      ],
      board: { name: 'Perjalanan rombongan', visual: 'Laluan bertitik tiga hentian: Singapura 1 Jan, Karachi, London 14 Jan; kapal dan kapal terbang.', doodle: 'Laluan, kapal, kapal terbang, pil tarikh.', text: '1 Jan 1956 M.V. Asia dari Tanjung Pagar (~10 ribu orang) · Karachi · kapal terbang · 14 Jan 1956 tiba di London', anim: 'Laluan dilukis; hentian pop mengikut narasi.' },
      draw(S, { D }) {
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 330, w: 40, h: 780, at: 0, d: 0.3, dur: 2.0, sfx: false });
        S.add(badge('1 JAN', RED, 28), { anim: 'pop', x: 80, y: 330, w: 150, at: 0, d: 0.3 });
        S.card('<div class="t-h3" style="font-size:42px">Singapura · Tanjung Pagar</div><div class="t-body" style="font-size:32px">M.V. Asia · ~10 ribu menghantar</div>', { anim: 'slideR', x: 270, y: 330, w: 750, at: 0, d: 0.5, pad: '12px 20px' });
        S.svg(D.ship(), { x: 780, y: 520, w: 240, at: 0, d: 2.0 });
        S.add(badge('KARACHI', NAVY, 22), { anim: 'pop', x: 80, y: 640, w: 150, at: 1, d: 0.1 });
        S.card('<div class="t-h3" style="font-size:42px">Karachi · singgah</div><div class="t-body" style="font-size:32px">Kemudian naik kapal terbang</div>', { anim: 'slideR', x: 270, y: 640, w: 750, at: 1, d: 0.3, pad: '12px 20px' });
        S.svg(plane(D), { x: 770, y: 830, w: 250, at: 1, d: 1.0 });
        S.add(badge('14 JAN', RED, 28), { anim: 'pop', x: 80, y: 950, w: 150, at: 1, d: 3.0 });
        S.card('<div class="t-h3" style="font-size:42px">Tiba di London</div>', { anim: 'slideR', x: 270, y: 970, w: 750, at: 1, d: 3.2, pad: '14px 20px', color: 'gold' });
      },
    },
    {
      id: 'strategi', transition: 'flip',
      lines: [
        'Kenapa kapal laut? Supaya masa pelayaran digunakan untuk **berbincang** dengan wakil Raja-raja, dan **menyusun strategi bersama**!',
      ],
      board: { name: 'Strategi Tunku', visual: 'Kad besar "KAPAL LAUT = RUANG BERBINCANG"; mentol; kapal.', doodle: 'Mentol, kapal.', text: 'Kapal laut: guna masa pelayaran berbincang dengan wakil Raja-raja → persetujuan → strategi bersama berunding dengan British', anim: 'Kad pop; mentol berdenyut.' },
      draw(S, { D }) {
        S.card('<div class="t-big" style="font-size:70px;text-align:center;line-height:1.1">Kapal laut =<br><span class="red">ruang berbincang</span></div>', { color: 'gold', anim: 'pop', x: 70, y: 320, w: 940, at: 0, d: 0.3 });
        S.add(D.bulb(), { anim: 'pop', x: 800, y: 620, w: 190, at: 0, d: 2.2, pulse: [{ at: 0, d: 3.0 }] });
        S.svg(D.ship(), { x: 80, y: 650, w: 440, at: 0, d: 1.2 });
        S.stamp('STRATEGI BERSAMA!', { x: 150, y: 1010, w: 780, at: 0, d: 4.5, fs: 62, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'london', bg: 'grid', transition: 'paper',
      lines: [
        'Rundingan di **Lancaster House**, London, dari **18 Januari hingga 6 Februari 1956**. Tunku mahu kerajaan sendiri **serta-merta**, dan merdeka **tahun hadapan**.',
        'British mahu **Perjanjian Pertahanan** dan ganti rugi pegawai. Tanah Melayu mahu menteri tempatan, dan merdeka **tidak lewat 31 Ogos 1957**.',
      ],
      board: { name: 'Rundingan London', visual: 'Pil tarikh; dua kad British vs Tanah Melayu; cop "DISEPAKATI".', doodle: 'Pil, kad, cop.', text: '18 Jan–6 Feb 1956 Lancaster House · British: Perjanjian Pertahanan & Bantuan Bersama, ganti rugi pegawai · Tanah Melayu: Menteri Kewangan, Menteri Pertahanan rakyat tempatan, merdeka tidak lewat 31 Ogos 1957', anim: 'Kad meluncur; cop dihentak.' },
      draw(S) {
        S.add('<div style="text-align:center"><span class="pill" style="font-size:34px">18 JAN – 6 FEB 1956 · LANCASTER HOUSE</span></div>', { anim: 'pop', x: 40, y: 290, w: 1000, at: 0, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:36px;text-align:center">BRITISH</div><div class="t-body" style="font-size:34px">• Perjanjian Pertahanan<br>• Ganti rugi pegawai British</div>', { anim: 'slideL', x: 50, y: 420, w: 480, at: 1, d: 0.1 });
        S.card('<div class="t-h3" style="font-size:36px;text-align:center">TANAH MELAYU</div><div class="t-body" style="font-size:34px">• Menteri dari rakyat<br>• Merdeka <span class="red">≤ 31 Ogos 1957</span></div>', { anim: 'slideR', x: 550, y: 420, w: 480, at: 1, d: 2.6, color: 'gold' });
        S.stamp('DISEPAKATI!', { x: 280, y: 900, w: 520, at: 1, d: 6.5, fs: 70, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'hasil', transition: 'flip',
      lines: [
        'Hasilnya, **8 Februari 1956**, **Perjanjian Kemerdekaan Tanah Melayu**! British bersetuju memberi kemerdekaan, dan sama-sama membentuk **Suruhanjaya Perlembagaan**.',
      ],
      board: { name: 'Perjanjian Kemerdekaan', visual: 'Skrol "PERJANJIAN KEMERDEKAAN 8 FEB 1956"; lencana tarikh; cop.', doodle: 'Skrol, lencana.', text: '8 Februari 1956 · Perjanjian Kemerdekaan Tanah Melayu · laporan 20 halaman · bentuk Suruhanjaya Perlembagaan', anim: 'Skrol dilukis; lencana pop.' },
      draw(S, { D }) {
        S.add(badge('8 FEB', RED, 28), { anim: 'pop', x: 60, y: 320, w: 160, at: 0, d: 0.3 });
        S.svg(D.scroll('KEMERDEKAAN', { ts: 30 }), { x: 250, y: 330, w: 760, at: 0, d: 0.6 });
        S.card('<div class="t-body" style="font-size:38px;text-align:center">Laporan setebal <b class="red">20 halaman</b></div>', { anim: 'slideU', x: 120, y: 800, w: 840, at: 0, d: 3.0, notape: true });
        S.stamp('BRITISH SETUJU MERDEKA!', { x: 100, y: 960, w: 880, at: 0, d: 4.2, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'melaka', bg: 'grid', transition: 'paper',
      lines: [
        'Pada **20 Februari 1956**, rombongan tiba di **Batu Berendam**, Melaka. Lebih kurang **100 ribu orang** berhimpun di **Padang Banda Hilir**!',
        'Tunku umumkan merdeka pada **31 Ogos 1957**. Rakyat melaungkan **"Merdeka!"** bergemuruh.',
      ],
      board: { name: 'Sambutan di Melaka', visual: 'Pil tarikh; kad "100 RIBU"; cop "MERDEKA!"; memorial.', doodle: 'Pil, kaunter, cop, istana kecil.', text: '20 Feb 1956 Batu Berendam → Padang Banda Hilir · ~100 ribu orang · 31 Ogos 1957 · "Merdeka!" · Memorial Pengisytiharan Kemerdekaan', anim: 'Kaunter pop; cop dihentak.' },
      draw(S, { D }) {
        S.add(badge('20 FEB', RED, 28), { anim: 'pop', x: 60, y: 310, w: 160, at: 0, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:40px">Padang Banda Hilir, <b>Melaka</b></div>', { anim: 'slideR', x: 250, y: 330, w: 770, at: 0, d: 0.4, pad: '12px 20px' });
        S.card('<div class="t-big" style="font-size:90px;text-align:center;color:#C93436">100 ribu</div><div class="t-body" style="font-size:32px;text-align:center">orang berhimpun</div>', { anim: 'pop', x: 70, y: 540, w: 450, at: 0, d: 3.2, color: 'gold' });
        S.add(D.palace(), { anim: 'pop', x: 600, y: 520, w: 380, at: 0, d: 5.0 });
        S.add('<div style="text-align:center"><span class="pill" style="white-space:nowrap">31 OGOS 1957</span></div>', { anim: 'pop', x: 140, y: 880, w: 800, at: 1, d: 0.3 });
        S.stamp('MERDEKA!', { x: 200, y: 1060, w: 680, at: 1, d: 3.6, fs: 100, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'fahim', transition: 'flip',
      lines: ['Tahukah anda? Tarikh **31 Ogos 1957** ditentukan selepas Tunku meminta pandangan ulama besar, **Sheikh Abdullah Fahim**, dari Kepala Batas, Pulau Pinang.'],
      board: { name: 'Info – Sheikh Abdullah Fahim', visual: 'Kad "TAHUKAH ANDA?" dengan bulan sabit/mentol; tarikh 31 Ogos 1957.', doodle: 'Mentol, lencana.', text: 'TAHUKAH ANDA? · tarikh 31 Ogos 1957 ditentukan selepas Tunku minta pandangan Sheikh Abdullah Fahim (Kepala Batas, Pulau Pinang)', anim: 'Kad pop; mentol berdenyut.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">TAHUKAH ANDA?</span></div>', { anim: 'pop', x: 40, y: 320, w: 1000, at: 0, d: 0.2 });
        S.card('<div class="t-body" style="font-size:42px;text-align:center;line-height:1.3">Tarikh <span class="red">31 Ogos 1957</span> ditentukan selepas Tunku meminta pandangan<br><b>Sheikh Abdullah Fahim</b><br>ulama besar, Kepala Batas</div>', { color: 'gold', anim: 'pop', x: 80, y: 460, w: 920, at: 0, d: 0.8 });
        S.add(D.bulb(), { anim: 'pop', x: 440, y: 1000, w: 200, at: 0, d: 4.0, pulse: [{ at: 0, d: 4.8 }] });
      },
    },
    quizScene('kuiz1', 1, 'Di manakah rundingan kemerdekaan diadakan di London?', 'Lancaster House', ['Lancaster House', 'King\'s House', 'Padang Banda Hilir'], 'Jawapannya: Lancaster House!'),
    quizScene('kuiz2', 2, 'Bilakah Perjanjian Kemerdekaan Tanah Melayu ditandatangani?', '8 Februari 1956', ['5 Ogos 1957', '8 Februari 1956', '31 Ogos 1957'], 'Jawapannya: 8 Februari 1956! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: siapa yang **menulis** perlembagaan? Kenali **Suruhanjaya Reid**!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 9.2 Peranan Suruhanjaya Perlembagaan', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">9.2 Suruhanjaya Reid</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
