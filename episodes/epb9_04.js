// BAB 9 · EPISOD 04 – Subtopik 9.3: Langkah Penggubalan Perlembagaan Persekutuan Tanah Melayu yang Merdeka (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 222–223.
import { NAVY, GOLD, RED, NOW, numCard, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';

export default {
  id: 'b9_04',
  file: '04_Bab9_Subtopik_9.3',
  title: 'Langkah Penggubalan Perlembagaan Persekutuan Tanah Melayu',
  header: { chip: 'BAB 9 • 9.3', sub: 'Penggubalan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9 (9.3)',
  music: { key: 60, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**131 memorandum** diterima! Apa yang rakyat mahu dalam perlembagaan?', pause: 0.4 },
        'Jom kita lihat!',
      ],
      board: { name: 'Hook – 131 memorandum', visual: 'Frame pertama lengkap: angka besar "131"; timbunan surat/skrol; tanda soal.', doodle: 'Timbunan skrol, tanda soal, cop.', text: '131 MEMORANDUM · APA RAKYAT MAHU?', anim: 'Semua kelihatan pada 0:00; angka berdenyut.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('<span class="red">131</span><br>MEMORANDUM!', { size: 'title', x: 30, y: 270, w: 1020, align: 'center', ...NOW, style: 'font-size:116px;line-height:1.1' });
        [[60, 700], [330, 740], [600, 700]].forEach(([x, y]) => S.svg(D.scroll('', {}), { ...NOW, x, y, w: 230, pulse: [{ at: 0, d: 0.5 }] }));
        S.add(D.question(), { ...NOW, x: 470, y: 1000, w: 140, pulse: [{ at: 1, d: 0 }] });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 9.3: **Langkah penggubalan** Perlembagaan Persekutuan Tanah Melayu.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 9.3"; tajuk; buku.', doodle: 'Buku.', text: 'SUBTOPIK 9.3 · Langkah Penggubalan Perlembagaan', anim: 'Tajuk ditulis; buku pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 9.3</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Langkah<br><span class="red">Penggubalan</span>', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:104px;line-height:1.1' });
        S.add(D.book('', RED, { size: 40, y: 145 }), { x: 390, y: 700, w: 300, at: 0, d: 0.6 });
      },
    },
    {
      id: 'memo', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah satu: **memorandum**. **Raja-raja Melayu** mencadangkan Yang di-Pertuan Agong dipilih berdasarkan **kekananan**, untuk **lima tahun**.',
        'Parti Perikatan hantar **Testament Amanah Politik Perikatan**. MCA pula mahu sekolah **Inggeris dan vernakular** diteruskan.',
      ],
      board: { name: 'Langkah 1 – memorandum', visual: 'Pil "LANGKAH 1"; dua kad: Raja-raja (YDPA 5 tahun) dan Perikatan/MCA.', doodle: 'Pil, kad, skrol.', text: 'Langkah 1: 131 memorandum · Raja-raja: YDPA dipilih berdasarkan kekananan, 5 tahun · Perikatan: Testament Amanah Politik Perikatan (jus soli ada perbezaan pandangan) · MCA: sekolah Inggeris & vernakular diteruskan', anim: 'Kad meluncur.' },
      draw(S, { D }) {
        S.add('<span class="pill" style="font-size:40px">LANGKAH 1 · 131 MEMORANDUM</span>', { anim: 'pop', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.card('<div class="t-h3" style="font-size:38px">RAJA-RAJA MELAYU</div><div class="t-body" style="font-size:36px">YDPA dipilih ikut <b>kekananan</b><br>Tempoh <span class="red">5 tahun</span></div>', { anim: 'slideL', x: 60, y: 420, w: 960, at: 0, d: 0.6, color: 'gold' });
        S.card('<div class="t-h3" style="font-size:38px">PERIKATAN</div><div class="t-body" style="font-size:36px"><b>Testament Amanah Politik</b></div>', { anim: 'slideR', x: 60, y: 730, w: 960, at: 1, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:38px">MCA</div><div class="t-body" style="font-size:36px">Sekolah Inggeris & vernakular diteruskan</div>', { anim: 'slideL', x: 60, y: 990, w: 960, at: 1, d: 3.6 });
      },
    },
    {
      id: 'draf', transition: 'flip',
      lines: [
        'Langkah dua: **draf** Suruhanjaya Reid. Sistem kerajaan **Persekutuan** diteruskan, dan kewarganegaraan berasaskan **jus soli**.',
        'Kedudukan istimewa Melayu diteruskan, **Raja Berperlembagaan** dengan seorang Yang di-Pertuan Agong, dan Parlimen dua majlis: **Dewan Negara** dan **Dewan Rakyat**.',
      ],
      board: { name: 'Langkah 2 – draf', visual: 'Pil "LANGKAH 2"; lima kad pendek bertanda semak.', doodle: 'Kad, tanda semak.', text: 'Langkah 2: draf – kerajaan Persekutuan · jus soli · kedudukan istimewa Melayu · Raja Berperlembagaan & Yang di-Pertuan Agong · Parlimen: Dewan Negara + Dewan Rakyat', anim: 'Kad masuk mengikut narasi.' },
      draw(S, { D }) {
        S.add('<span class="pill" style="font-size:40px">LANGKAH 2 · DRAF</span>', { anim: 'pop', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const it = [['Kerajaan <b>Persekutuan</b>', 0, 0.8], ['Kewarganegaraan <b>jus soli</b>', 0, 2.8], ['Kedudukan istimewa <b>Melayu</b>', 1, 0.2], ['<b>Raja Berperlembagaan</b> + YDPA', 1, 2.6], ['Parlimen: <b>Dewan Negara</b> + <b>Dewan Rakyat</b>', 1, 6.0]];
        it.forEach(([t, at, d], i) => S.card(`<div style="display:flex;align-items:center;gap:16px"><div style="width:56px;flex:none">${D.check()}</div><div class="t-body" style="font-size:38px">${t}</div></div>`, { notape: true, anim: 'slideL', x: 60, y: 420 + i * 150, w: 960, at, d, pad: '12px 22px' }));
      },
    },
    {
      id: 'reaksi', bg: 'grid', transition: 'paper',
      lines: [
        'Langkah tiga: **reaksi**. Sebahagian ahli **UMNO** dan **PAS** menolak jus soli. Mereka mahu **Islam agama rasmi** dan **bahasa Melayu** bahasa rasmi.',
        '**Dato\' Onn** dari Parti Negara menolak syarat kewarganegaraan longgar. Sebahagian Cina mahu bahasa **Mandarin**, dan MIC mahu bahasa **Tamil** diberi perhatian.',
      ],
      board: { name: 'Langkah 3 – reaksi', visual: 'Pil "LANGKAH 3"; empat kad reaksi: UMNO/PAS, Parti Negara, Cina, MIC.', doodle: 'Kad.', text: 'Langkah 3: UMNO – tolak jus soli, Islam agama rasmi, bahasa Melayu rasmi · PAS – kritik kewarganegaraan, Islam asas pemerintahan · Parti Negara (Dato\' Onn) – tolak syarat longgar; kongres 4–7 Mei 1957 · Cina – Mandarin · MIC – Tamil', anim: 'Kad meluncur.' },
      draw(S) {
        S.add('<span class="pill" style="font-size:40px">LANGKAH 3 · REAKSI</span>', { anim: 'pop', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const r = [['UMNO + PAS', 'Tolak <b>jus soli</b> · Islam & Melayu rasmi', 0, 0.8], ['PARTI NEGARA', 'Dato\' Onn · tolak syarat longgar', 1, 0.2], ['MASYARAKAT CINA', 'Mahu bahasa <b>Mandarin</b>', 1, 3.2], ['MIC', 'Mahu bahasa <b>Tamil</b> diberi perhatian', 1, 5.6]];
        r.forEach(([h, t, at, d], i) => S.card(`<div class="t-h3" style="font-size:34px">${h}</div><div class="t-body" style="font-size:34px">${t}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: 420 + i * 190, w: 960, at, d, pad: '12px 22px', color: i === 1 ? 'gold' : '' }));
      },
    },
    {
      id: 'muktamad', transition: 'flip',
      lines: [
        'Langkah empat: **9 Mei 1957**, Tunku, Razak, **Ong Yoke Lin** dan **V.T. Sambanthan** ke London, dan draf **dipinda**.',
        'Dibincang di **Majlis Raja-Raja**, dibahas di Majlis Perundangan pada **10 hingga 11 Julai**. Diluluskan **27 Ogos**, dan berkuat kuasa **31 Ogos 1957**!',
      ],
      board: { name: 'Langkah 4–7 – pemuktamadan', visual: 'Garis masa menegak: 9 Mei, Majlis Raja-Raja, 10–11 Julai, 27 Ogos, 31 Ogos.', doodle: 'Garis masa, lencana.', text: '9 Mei 1957 London · Majlis Raja-Raja · 10–11 Julai 1957 bahas MPP · 27 Ogos 1957 diluluskan Parlimen British & MPP · 31 Ogos 1957 berkuat kuasa', anim: 'Garis dilukis; hentian pop mengikut narasi.' },
      draw(S) {
        S.add('<span class="pill" style="font-size:40px">LANGKAH 4–7</span>', { anim: 'pop', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 410, w: 40, h: 800, at: 0, d: 0.2, dur: 1.2, sfx: false });
        const st = [['9 MEI', 'London · draf dipinda', 0, 0.8], ['MRR', 'Disembah perkenan', 1, 0.2], ['10–11 JUL', 'Dibahas di MPP', 1, 2.4], ['27 OGOS', 'Diluluskan', 1, 5.0], ['31 OGOS', '<span class="hl">BERKUAT KUASA!</span>', 1, 7.0]];
        st.forEach(([d, t, at, dd], i) => {
          const y = 410 + i * 155;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:26px;padding:4px 10px;white-space:nowrap">${d}</span></div>`, { anim: 'pop', x: 10, y: y + 14, w: 250, at, d: dd });
          S.card(`<div class="t-body" style="font-size:38px">${t}</div>`, { anim: 'slideR', x: 280, y, w: 740, at, d: dd + 0.1, pad: '12px 20px', color: i === 4 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'iktibar', bg: 'grid', transition: 'paper',
      lines: ['Iktibar: **permuafakatan** membawa kestabilan. **Keterbukaan** menerima pandangan pelbagai pihak perlu dipertahankan, dan **toleransi** membawa merdeka tanpa pertumpahan darah!'],
      board: { name: 'Iktibar', visual: 'Tiga kad nilai; bintang.', doodle: 'Kad, bintang.', text: 'IKTIBAR: permuafakatan · keterbukaan · toleransi antara kaum', anim: 'Kad masuk; bintang berdenyut.' },
      draw(S, { D }) {
        S.text('<span class="hl">IKTIBAR</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
        ['Permuafakatan', 'Keterbukaan', 'Toleransi antara kaum'].forEach((t, i) => S.card(`<div class="t-h3" style="font-size:52px;text-align:center">${t}</div>`, { anim: 'pop', x: 130, y: 470 + i * 200, w: 820, at: 0, d: 1.2 + i * 1.8, color: i === 1 ? 'gold' : '' }));
        S.add(D.star(), { anim: 'pop', x: 440, y: 1110, w: 200, at: 0, d: 7.0, pulse: [{ at: 0, d: 7.6 }] });
      },
    },
    quizScene('kuiz1', 1, 'Berapakah bilangan memorandum yang diterima Suruhanjaya Reid?', '131', ['118', '131', '152'], 'Jawapannya: 131 memorandum!'),
    quizScene('kuiz2', 2, 'Bilakah Perlembagaan Persekutuan Tanah Melayu berkuat kuasa?', '31 Ogos 1957', ['5 Ogos 1957', '27 Ogos 1957', '31 Ogos 1957'], 'Jawapannya: 31 Ogos 1957! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **lima inti pati** Perjanjian Persekutuan Tanah Melayu!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 9.4 Perjanjian Persekutuan Tanah Melayu', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">9.4 Perjanjian Persekutuan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
