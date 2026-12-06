// BAB 7 · EPISOD 05 – Subtopik 7.4: Sistem Pendidikan Kebangsaan (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 180–184.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, quizScene, END } from './b4lib.js';
import { school, badge } from './b7lib.js';

export default {
  id: 'b7_05',
  file: '05_Bab7_Subtopik_7.4',
  title: 'Sistem Pendidikan Kebangsaan',
  header: { chip: 'BAB 7 • 7.4', sub: 'Pendidikan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7 (7.4)',
  music: { key: 62, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Sekolah Melayu, sekolah Cina, sekolah Tamil, sekolah Inggeris… semuanya **berbeza**!', pause: 0.4 },
        'Bagaimana mahu lahirkan **satu bangsa**?',
      ],
      board: {
        name: 'Hook – sekolah ikut kaum',
        visual: 'Frame pertama lengkap: tajuk "4 JENIS SEKOLAH?"; empat bangunan sekolah berlabel (MELAYU, CINA, TAMIL, INGGERIS); tanda soal; cop "SATU BANGSA?".',
        doodle: 'Sekolah, tanda soal, cop.',
        text: '4 JENIS SEKOLAH? · Melayu · Cina · Tamil · Inggeris · SATU BANGSA?',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('4 JENIS <span class="red">SEKOLAH?</span>', { size: 'title', x: 40, y: 280, w: 1000, align: 'center', ...NOW, style: 'font-size:100px' });
        [['MELAYU', RED], ['CINA', NAVY], ['TAMIL', RED], ['INGGERIS', NAVY]].forEach(([l, c], i) => S.svg(school(D, l, c), { ...NOW, x: 60 + (i % 2) * 500, y: 430 + Math.floor(i / 2) * 290, w: 460 }));
        S.add(D.question(), { ...NOW, x: 495, y: 640, w: 90 });
        S.stamp('SATU BANGSA?', { x: 240, y: 1040, w: 600, at: 1, d: 0.5, fs: 86, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 7.4: **Sistem pendidikan kebangsaan**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 7.4"; tajuk; sekolah.', doodle: 'Sekolah.', text: 'SUBTOPIK 7.4 · Sistem Pendidikan Kebangsaan', anim: 'Tajuk ditulis; sekolah dilukis.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 7.4</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Pendidikan<br><span class="red">Kebangsaan</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(school(D, 'KEBANGSAAN'), { x: 370, y: 640, w: 340, at: 0, d: 0.6 });
      },
    },
    {
      id: 'barnes', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah pertama: **Laporan Barnes, 1951**, oleh L.J. Barnes. Sekolah rendah menggunakan bahasa **Melayu atau Inggeris**, dan sekolah menengah bahasa Inggeris.',
        'Masyarakat Cina membantah, lalu lahir **Laporan Fenn-Wu, 1951**: sekolah Cina diteruskan, tetapi mesti **berorientasikan Tanah Melayu**.',
      ],
      board: { name: 'Laporan Barnes & Fenn-Wu (1951)', visual: 'Dua kad laporan bernombor 1 & 2 dengan lencana 1951 dan isi utama.', doodle: 'Lencana, kad.', text: '1 Laporan Barnes 1951 – L.J. Barnes – sekolah rendah: Melayu atau Inggeris; menengah: Inggeris · 2 Laporan Fenn-Wu 1951 – Dr. William P. Fenn & Dr. Wu Teh Yao – sekolah Cina diteruskan, berorientasikan Tanah Melayu', anim: 'Kad meluncur mengikut narasi.' },
      draw(S) {
        S.add(badge('1951', NAVY, 36), { anim: 'pop', x: 60, y: 300, w: 120, at: 0, d: 0 });
        S.card('<div class="t-h3" style="font-size:44px">Laporan Barnes</div><div class="t-body" style="font-size:34px">Rendah: <span class="hl">Melayu atau Inggeris</span> · Menengah: Inggeris</div>', { anim: 'slideR', x: 210, y: 290, w: 810, at: 0, d: 0.3, notape: true });
        S.add(badge('1951', RED, 36), { anim: 'pop', x: 60, y: 640, w: 120, at: 1, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:44px">Laporan Fenn-Wu</div><div class="t-body" style="font-size:34px">Sekolah Cina diteruskan · <span class="hl">berorientasikan Tanah Melayu</span></div>', { anim: 'slideR', x: 210, y: 630, w: 810, at: 1, d: 0.5, notape: true });
        S.text('selepas bantahan masyarakat Cina', { size: 'label', x: 210, y: 900, w: 810, at: 1, d: 0.3 });
      },
    },
    {
      id: 'ordinan', transition: 'flip',
      lines: [
        'Kemudian, **Ordinan Pelajaran 1952**: dua jenis sekolah rendah, berbahasa **Melayu dan Inggeris**. Bahasa Cina dan Tamil diajar sebagai bahasa ketiga.',
        'Ia undang-undang pertama ke arah satu sistem persekolahan, tetapi **ditentang semua kaum**.',
        'Di Sarawak dan Sabah, **Laporan Woodhead, 1955**, mencadangkan pendidikan diperkasakan, dengan bahasa Inggeris sebagai bahasa pengantar.',
      ],
      board: { name: 'Ordinan Pelajaran 1952 & Laporan Woodhead 1955', visual: 'Kad bernombor 3 (Ordinan 1952) + cop "DITENTANG"; kad bernombor 4 (Laporan Woodhead 1955 – Sarawak & Sabah).', doodle: 'Kad, cop.', text: '3 Ordinan Pelajaran 1952 – sekolah rendah Melayu & Inggeris; Cina/Tamil bahasa ketiga (15 murid) – undang-undang pertama ke arah satu sistem – ditentang semua kaum · 4 Laporan Woodhead 1955 (Sarawak & Sabah) – E.W. Woodhead – perkasa pendidikan, bahasa Inggeris pengantar', anim: 'Kad meluncur; cop dihentak.' },
      draw(S) {
        S.card(numCard(3, '<b>Ordinan Pelajaran 1952</b><br>Rendah: <span class="hl">Melayu &amp; Inggeris</span> · Cina/Tamil bahasa ketiga', RED, 38), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.3 });
        S.stamp('DITENTANG SEMUA KAUM', { x: 140, y: 560, w: 800, at: 1, d: 2.4, fs: 54, style: 'text-align:center;white-space:nowrap' });
        S.card(numCard(4, '<b>Laporan Woodhead 1955</b><br><span class="hl">Sarawak &amp; Sabah</span> · bahasa Inggeris pengantar', NAVY, 38), { anim: 'slideL', x: 60, y: 760, w: 960, at: 2, d: 0.2 });
      },
    },
    {
      id: 'razak', bg: 'grid', transition: 'paper',
      lines: [
        'Akhirnya, **Penyata Razak, 1956**, dipengerusikan oleh **Dato\' Abdul Razak Hussein**.',
        'Terasnya: satu sistem persekolahan, **bahasa kebangsaan** sebagai bahasa pengantar utama, dan **kurikulum seragam**.',
        'Ia diluluskan menjadi **Ordinan Pelajaran 1957**, asas sistem pendidikan kebangsaan kita!',
      ],
      board: { name: 'Penyata Razak 1956', visual: 'Kad bernombor 5; tag Dato\' Abdul Razak Hussein; tiga kad teras; cop "ORDINAN PELAJARAN 1957".', doodle: 'Tag, kad, sekolah, cop.', text: '5 Penyata Jawatankuasa Pelajaran 1956 (Penyata Razak) – Dato\' Abdul Razak Hussein · teras: sistem persekolahan sama, bahasa kebangsaan pengantar utama, kurikulum seragam · Sekolah Umum & Sekolah Jenis Umum · ➜ Ordinan Pelajaran 1957', anim: 'Tag pop; kad teras pop; cop dihentak.' },
      draw(S, { D }) {
        S.card(numCard(5, '<b>Penyata Razak 1956</b>', RED, 48), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.2 });
        S.tag("DATO' ABDUL RAZAK HUSSEIN", 'Pengerusi', { x: 120, y: 470, w: 840, at: 0, d: 1.8 });
        ['Satu sistem sekolah', 'Bahasa kebangsaan', 'Kurikulum seragam'].forEach((t, i) => S.card(`<div class="t-h3" style="font-size:34px;text-align:center">${t}</div>`, { anim: 'pop', x: 60 + i * 330, y: 660, w: 300, at: 1, d: 0.6 + i * 1.0, notape: true, pad: '14px 6px', color: i === 1 ? 'gold' : '', sfx: 'pop' }));
        S.svg(school(D, 'KEBANGSAAN'), { x: 60, y: 880, w: 280, at: 2, d: 0.2 });
        S.stamp('ORDINAN PELAJARAN 1957', { x: 360, y: 950, w: 660, at: 2, d: 1.2, fs: 46, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah pengerusi Jawatankuasa Pelajaran 1956?', "Dato' Abdul Razak Hussein", ['L.J. Barnes', "Dato' Abdul Razak Hussein", 'E.W. Woodhead'], "Jawapannya: Dato' Abdul Razak Hussein!"),
    quizScene('kuiz2', 2, 'Laporan manakah untuk Sarawak dan Sabah?', 'Laporan Woodhead', ['Laporan Barnes', 'Laporan Fenn-Wu', 'Laporan Woodhead'], 'Jawapannya: Laporan Woodhead, 1955! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **parti politik**, dan bagaimana lahirnya **Parti Perikatan**!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 7.5 Penubuhan Parti Politik', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">7.5 Parti Politik</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
