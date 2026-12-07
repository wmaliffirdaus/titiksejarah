// BAB 9 · EPISOD 03 – Subtopik 9.2: Peranan Suruhanjaya Perlembagaan Persekutuan Tanah Melayu (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 220–221.
import { NAVY, GOLD, RED, NOW, numCard, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';

const SM = 'font-size:36px;white-space:nowrap';

export default {
  id: 'b9_03',
  file: '03_Bab9_Subtopik_9.2',
  title: 'Peranan Suruhanjaya Perlembagaan (Suruhanjaya Reid)',
  header: { chip: 'BAB 9 • 9.2', sub: 'Suruhanjaya Reid' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9 (9.2)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Perlembagaan negara kita ditulis oleh **lima orang asing**!', pause: 0.4 },
        'Betul ke? Jom kenali mereka!',
      ],
      board: { name: 'Hook – lima orang asing', visual: 'Frame pertama lengkap: tajuk "5 ORANG ASING?"; lima siluet berbaris; skrol; tanda soal.', doodle: 'Lima watak, skrol, tanda soal.', text: '5 ORANG ASING? · SURUHANJAYA REID', anim: 'Semua kelihatan pada 0:00; tanda soal berdenyut.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('<span class="red">5</span> ORANG<br>ASING?', { size: 'title', x: 30, y: 270, w: 1020, align: 'center', ...NOW, style: 'font-size:112px;line-height:1.1' });
        [D.pegawai(), D.pegawai(), D.pedagang(), D.rakyat(), D.rakyat()].forEach((sv, i) => S.svg(sv, { ...NOW, x: 50 + i * 200, y: 640, w: 170 }));
        S.svg(D.scroll('PERLEMBAGAAN', { ts: 22 }), { ...NOW, x: 300, y: 920, w: 480 });
        S.add(D.question(), { ...NOW, x: 880, y: 940, w: 130, pulse: [{ at: 1, d: 0 }] });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 9.2: **Peranan Suruhanjaya Perlembagaan** Persekutuan Tanah Melayu.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 9.2"; tajuk; skrol.', doodle: 'Skrol.', text: 'SUBTOPIK 9.2 · Peranan Suruhanjaya Perlembagaan', anim: 'Tajuk ditulis; skrol pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 9.2</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Peranan<br><span class="red">Suruhanjaya Reid</span>', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:96px;line-height:1.1' });
        S.svg(D.scroll('REID', { ts: 40 }), { x: 330, y: 700, w: 420, at: 0, d: 0.6 });
      },
    },
    {
      id: 'bentuk', bg: 'grid', transition: 'paper',
      lines: [
        'Selepas rundingan di London, pada **8 Mac 1956**, British mengumumkan **Suruhanjaya Reid**, dengan persetujuan Raja-raja Melayu.',
        'Suruhanjaya ini mula bertugas pada **akhir Jun 1956**, untuk **merangka** perlembagaan Persekutuan yang merdeka.',
      ],
      board: { name: 'Pembentukan Suruhanjaya Reid', visual: 'Dua lencana tarikh (8 Mac 1956, Jun 1956) dengan kad penerangan.', doodle: 'Lencana, kad, skrol.', text: '8 Mac 1956 pembentukan diumumkan (persetujuan Raja-raja Melayu) · akhir Jun 1956 mula bertugas · bincang, susun, rangka perlembagaan', anim: 'Lencana pop; kad meluncur.' },
      draw(S) {
        S.add(badge('8 MAC', RED, 28), { anim: 'pop', x: 60, y: 330, w: 160, at: 0, d: 0.3 });
        S.card('<div class="t-body" style="font-size:40px">British umum <b>Suruhanjaya Reid</b><br>(Raja-raja Melayu setuju)</div>', { anim: 'slideR', x: 250, y: 330, w: 770, at: 0, d: 0.6, pad: '12px 20px' });
        S.add(badge('JUN', NAVY, 36), { anim: 'pop', x: 60, y: 660, w: 160, at: 1, d: 0.2 });
        S.card('<div class="t-body" style="font-size:40px">Mula bertugas: <span class="hl">bincang · susun · rangka</span> perlembagaan</div>', { anim: 'slideR', x: 250, y: 660, w: 770, at: 1, d: 0.5, pad: '12px 20px', color: 'gold' });
      },
    },
    {
      id: 'anggota', transition: 'flip',
      lines: [
        'Ada **lima anggota**. **Lord Reid** dari Britain ialah pengerusi. Bersamanya, Sir William Ivor Jennings dari Britain, dan Sir William McKell dari Australia.',
        'Dua lagi: Hakim **B. Malik** dari India, dan Hakim **Abdul Hamid** dari Pakistan. Mereka pakar undang-undang dan sistem **Komanwel**.',
      ],
      board: { name: 'Anggota Suruhanjaya Reid', visual: 'Lima kad nama dengan negara; pengerusi diserlahkan (emas); cop "KOMANWEL".', doodle: 'Kad, cop.', text: 'Lord Reid (Britain, Pengerusi) · Sir William Ivor Jennings (Britain) · Sir William McKell (Australia) · Hakim B. Malik (India) · Hakim Abdul Hamid (Pakistan)', anim: 'Kad meluncur mengikut sebutan; cop dihentak.' },
      draw(S) {
        const m = [['LORD REID', 'Britain · Pengerusi', 0, 0.3, 'gold'], ['SIR W. IVOR JENNINGS', 'Britain', 0, 3.2], ['SIR W. McKELL', 'Australia', 0, 5.4], ['HAKIM B. MALIK', 'India', 1, 0.3], ['HAKIM ABDUL HAMID', 'Pakistan', 1, 2.2]];
        m.forEach(([n, c, at, d, col], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="t-h3" style="${SM}">${n}</div><div class="t-body red" style="font-size:30px;white-space:nowrap">${c}</div></div>`, { anim: 'slideL', x: 50, y: 300 + i * 150, w: 980, at, d, color: col || '', pad: '14px 20px' }));
        S.stamp('PAKAR UNDANG-UNDANG KOMANWEL', { x: 60, y: 1100, w: 960, at: 1, d: 4.5, fs: 44, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'terma1', bg: 'grid', transition: 'paper',
      lines: ['Terma rujukan ada **tujuh**. Satu: **Mencadangkan** perlembagaan bagi negara bebas, berkerajaan sendiri dalam **Komanwel**, dengan **Demokrasi Berparlimen** dua dewan.', 'Dua: memeriksa kedudukan **Ratu England** dan Raja-raja Melayu. Tiga: **kerajaan pusat yang kuat**, negeri ada autonomi. Empat: melindungi **Raja Berperlembagaan**.'],
      board: { name: 'Terma rujukan 1–4', visual: 'Empat kad bernombor.', doodle: 'Kad bernombor.', text: '1 Perlembagaan unit tunggal, bebas, kerajaan sendiri dalam Komanwel, Demokrasi Berparlimen 2 dewan · 2 Periksa kedudukan Ratu England & Raja-raja · 3 Kerajaan pusat kuat, negeri autonomi · 4 Lindungi Raja Berperlembagaan', anim: 'Kad masuk mengikut narasi.' },
      draw(S) {
        S.text('TERMA <span class="hl">RUJUKAN</span> 1–4', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.2 });
        S.card(numCard(1, 'Negara <span class="hl">bebas</span>, Demokrasi Berparlimen, <b>2 dewan</b>', RED, 34), { anim: 'slideL', x: 60, y: 420, w: 960, at: 0, d: 0.6, pad: '14px 22px' });
        S.card(numCard(2, 'Kedudukan <span class="hl">Ratu</span> & Raja-raja', NAVY, 34), { anim: 'slideR', x: 60, y: 640, w: 960, at: 1, d: 0.1, pad: '14px 22px' });
        S.card(numCard(3, 'Kerajaan pusat <span class="hl">kuat</span>', RED, 34), { anim: 'slideL', x: 60, y: 860, w: 960, at: 1, d: 3.2, pad: '14px 22px' });
        S.card(numCard(4, 'Lindungi <span class="hl">Raja Berperlembagaan</span>', NAVY, 34), { anim: 'slideR', x: 60, y: 1080, w: 960, at: 1, d: 5.8, pad: '14px 22px' });
      },
    },
    {
      id: 'terma2', transition: 'flip',
      lines: ['Lima: mencadangkan jawatan ketua negara, **Yang di-Pertuan Besar**, kemudian dikenali sebagai **Yang di-Pertuan Agong**.', 'Enam: **satu bentuk kewarganegaraan**. Tujuh: menjaga **kedudukan istimewa orang Melayu** dan **kepentingan sah kaum lain**.'],
      board: { name: 'Terma rujukan 5–7', visual: 'Tiga kad bernombor; mahkota.', doodle: 'Kad bernombor, mahkota.', text: '5 Ketua negara: Yang di-Pertuan Besar → Yang di-Pertuan Agong · 6 Satu bentuk kewarganegaraan · 7 Kedudukan istimewa orang Melayu & kepentingan sah kaum lain', anim: 'Kad masuk mengikut narasi.' },
      draw(S, { D }) {
        S.text('TERMA <span class="hl">RUJUKAN</span> 5–7', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.2 });
        S.card(numCard(5, 'Ketua negara: <span class="hl">Yang di-Pertuan Agong</span>', RED, 34), { anim: 'slideL', x: 60, y: 420, w: 960, at: 0, d: 0.6, pad: '14px 22px' });
        S.add(D.crown(), { anim: 'pop', x: 440, y: 660, w: 190, at: 0, d: 3.0 });
        S.card(numCard(6, '<span class="hl">Satu</span> kewarganegaraan', NAVY, 34), { anim: 'slideR', x: 60, y: 900, w: 960, at: 1, d: 0.1, pad: '14px 22px' });
        S.card(numCard(7, 'Kedudukan istimewa Melayu & hak <span class="hl">kaum lain</span>', RED, 32), { anim: 'slideL', x: 60, y: 1120, w: 960, at: 1, d: 2.2, pad: '14px 22px' });
      },
    },
    {
      id: 'gerak', bg: 'grid', transition: 'paper',
      lines: [
        'Bagaimana mereka bekerja? Satu: minta **cadangan** penduduk, secara bertulis atau lisan, dan teliti memorandum.',
        'Dua: **melawat** negeri, bertemu Raja-raja, Menteri Besar dan Penasihat British. Tiga: **118 perjumpaan**, Jun hingga Oktober 1956!',
      ],
      board: { name: 'Gerak kerja suruhanjaya', visual: 'Tiga kad bernombor; kaunter 118; mentol.', doodle: 'Kad, kaunter.', text: '1 Minta cadangan penduduk (bertulis/lisan), teliti memorandum · 2 Teliti perlembagaan negeri, jumpa Raja-raja, MB, Penasihat British, lawat negeri · 3 118 perjumpaan Jun–Okt 1956', anim: 'Kad meluncur; kaunter pop.' },
      draw(S) {
        S.text('GERAK <span class="hl">KERJA</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.2 });
        S.card(numCard(1, 'Minta <span class="hl">cadangan</span> penduduk', RED, 36), { anim: 'slideL', x: 60, y: 420, w: 960, at: 0, d: 0.5, pad: '14px 22px' });
        S.card(numCard(2, '<span class="hl">Lawat</span> & jumpa Raja-raja', NAVY, 36), { anim: 'slideR', x: 60, y: 640, w: 960, at: 1, d: 0.1, pad: '14px 22px' });
        S.card('<div class="t-big" style="font-size:110px;text-align:center;color:#C93436">118</div><div class="t-body" style="font-size:34px;text-align:center">perjumpaan · Jun – Okt 1956</div>', { color: 'gold', anim: 'pop', x: 200, y: 880, w: 680, at: 1, d: 4.0 });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah pengerusi Suruhanjaya Reid?', 'Lord Reid', ['Lord Reid', 'Sir William McKell', 'Hakim Abdul Hamid'], 'Jawapannya: Lord Reid, dari Britain!'),
    quizScene('kuiz2', 2, 'Berapakah bilangan terma rujukan Suruhanjaya Reid?', 'Tujuh', ['Lima', 'Tujuh', 'Sembilan'], 'Jawapannya: Tujuh! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **131 memorandum**, dan langkah-langkah **menggubal** perlembagaan!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 9.3 Langkah Penggubalan Perlembagaan', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">9.3 Langkah Penggubalan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
