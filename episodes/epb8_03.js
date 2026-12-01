// BAB 8 · EPISOD 03 – Subtopik 8.2: Proses Pilihan Raya Umum Pertama (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 198–203.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, banner, quizScene, END } from './b4lib.js';
import { ballot, badge } from './b7lib.js';
const bangle = () => `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="68" fill="none" stroke="#172C63" stroke-width="36"/><circle cx="100" cy="100" r="68" fill="none" stroke="#F5C928" stroke-width="22"/><path d="M60 62 Q80 44 104 42" stroke="#FFFDF7" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;

export default {
  id: 'b8_03',
  file: '03_Bab8_Subtopik_8.2',
  title: 'Proses Pilihan Raya Umum Pertama',
  header: { chip: 'BAB 8 • 8.2', sub: 'PRU Pertama' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8 (8.2)',
  music: { key: 60, bpm: 100, variant: 0 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Seorang gadis menghulurkan **gelang emasnya**… untuk membiayai rombongan ke **London**!', pause: 0.4 },
        'Kenapa? Untuk menuntut **pilihan raya**!',
      ],
      board: {
        name: 'Hook – gelang emas untuk London',
        visual: 'Frame pertama lengkap: tajuk "GELANG EMAS ➜ LONDON"; watak wanita bertudung menghulurkan gelang (ILUSTRASI); glob; cop "DEMI PILIHAN RAYA".',
        doodle: 'Watak, gelang, glob, cop.',
        text: 'GELANG EMAS ➜ LONDON · demi pilihan raya',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('GELANG EMAS<br><span class="red">➜ LONDON</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:104px' });
        S.svg(D.wanita({ pose: 'present' }), { ...NOW, x: 140, y: 520, w: 280 });
        S.add(bangle(), { ...NOW, x: 470, y: 620, w: 140, pulse: [{ at: 0, d: 0.8 }] });
        S.add(D.globe(), { ...NOW, x: 700, y: 560, w: 250 });
        S.stamp('DEMI PILIHAN RAYA!', { x: 140, y: 1040, w: 800, at: 1, d: 0.4, fs: 72, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 8.2: **Proses Pilihan Raya Umum pertama**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 8.2"; tajuk; peti undi.', doodle: 'Peti undi.', text: 'SUBTOPIK 8.2 · Proses Pilihan Raya Umum Pertama', anim: 'Tajuk ditulis; peti undi pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 8.2</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('PRU <span class="red">Pertama</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(ballot(D), { x: 420, y: 560, w: 240, at: 0, d: 0.5 });
      },
    },
    {
      id: 'london', bg: 'grid', transition: 'paper',
      lines: [
        '**Tunku Abdul Rahman** menuntut **tiga perlima** anggota Majlis Perundangan Persekutuan dipilih melalui pilihan raya.',
        'Pada **21 April 1954**, Tunku ke **London**. **Siti Rahmah Kassim** menderma gelang emasnya untuk membiayai rombongan ini!',
      ],
      board: { name: 'Rombongan ke London', visual: 'Tag Tunku Abdul Rahman; kad "3/5 dipilih"; pil 21 April 1954 + glob; tag Siti Rahmah Kassim + gelang.', doodle: 'Tag, glob, gelang.', text: 'Tunku Abdul Rahman tuntut 3/5 anggota MPP dipilih · 21 April 1954 rombongan ke London (Tan Cheng Lock, T.H. Tan, kemudian Dato\' Abdul Razak) · Siti Rahmah Kassim (23 tahun) derma gelang emas', anim: 'Tag pop; kad pop; glob pop.' },
      draw(S, { D }) {
        S.tag('TUNKU ABDUL RAHMAN', 'Ketua rombongan', { x: 60, y: 300, w: 600, at: 0, d: 0.1 });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#C93436">3/5</div><div class="t-body" style="font-size:28px;text-align:center">dipilih rakyat</div>', { anim: 'pop', x: 720, y: 280, w: 300, at: 0, d: 1.6, color: 'gold', notape: true });
        S.add('<div style="text-align:center"><span class="pill">21 APRIL 1954 · LONDON</span></div>', { anim: 'pop', x: 40, y: 560, w: 1000, at: 1, d: 0.2 });
        S.add(D.globe(), { anim: 'pop', x: 80, y: 660, w: 200, at: 1, d: 1.0 });
        S.tag('SITI RAHMAH KASSIM', 'derma gelang emas', { x: 320, y: 700, w: 700, at: 1, d: 2.2 });
        S.add(bangle(), { anim: 'pop', x: 600, y: 860, w: 130, at: 1, d: 3.6 });
      },
    },
    {
      id: 'rundingan', transition: 'flip',
      lines: [
        'Rundingan dengan Setiausaha Tanah Jajahan, **Oliver Lyttelton**, gagal mencapai tiga perlima.',
        'Namun akhirnya, dipersetujui **52 ahli** dipilih melalui pilihan raya, pada tahun **1955**!',
      ],
      board: { name: 'Rundingan & persetujuan 52 ahli', visual: 'Tag Oliver Lyttelton + pangkah "3/5"; kaunter besar 52; pil 1955.', doodle: 'Tag, pangkah, kaunter.', text: 'Rundingan dengan Oliver Lyttelton (14 Mei 1954) – 3/5 gagal · akhirnya 52 ahli dipilih (Julai 1954) · pilihan raya 1955', anim: 'Pangkah dihentak; kaunter pop.' },
      draw(S, { D }) {
        S.tag('OLIVER LYTTELTON', 'Setiausaha Tanah Jajahan', { x: 160, y: 300, w: 760, at: 0, d: 0.3 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">Tuntutan 3/5</div>', { anim: 'pop', x: 290, y: 480, w: 500, at: 0, d: 2.2, notape: true });
        S.add(D.cross(), { anim: 'stamp', x: 730, y: 460, w: 110, at: 0, d: 3.0 });
        S.card('<div class="t-big" style="font-size:150px;text-align:center;color:#C93436">52</div><div class="t-body" style="font-size:36px;text-align:center">ahli dipilih melalui pilihan raya</div>', { anim: 'pop', x: 190, y: 660, w: 700, at: 1, d: 1.0, color: 'gold' });
      },
    },
    {
      id: 'proses', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        'Prosesnya: **52 kawasan** pilihan raya dibentuk pada April 1954, dan pendaftaran pengundi bermula **18 Oktober 1954**.',
        'Penamaan calon pada **15 Jun 1955**, kempen selama **45 hari**, dan hari mengundi pada **27 Julai 1955**!',
      ],
      board: { name: 'Proses PRU 1955', visual: 'Garis masa merah lima hentian: 26 Apr 1954 (52 kawasan) · 18 Okt 1954 (daftar) · 15 Jun 1955 (penamaan) · 45 hari kempen · 27 Jul 1955 (mengundi).', doodle: 'Garis masa, pil, kad.', text: '26 Apr 1954 52 kawasan · Ogos 1954 rang undang-undang · 18 Okt 1954 pendaftaran pengundi (Terengganu 29 Okt) · 15 Jun 1955 penamaan calon · kempen 45 hari · 27 Jul 1955 mengundi', anim: 'Hentian pop mengikut tarikh.' },
      draw(S) {
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 300, w: 40, h: 840, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['APR 1954', '<b>52 kawasan</b> dibentuk', 0, 0.2], ['18 OKT 1954', 'Pendaftaran <b>pengundi</b>', 0, 0.6], ['15 JUN 1955', 'Penamaan <b>calon</b>', 1, 0.02], ['45 HARI', 'Kempen', 1, 0.35], ['27 JUL 1955', '<span class="hl">Hari mengundi!</span>', 1, 0.6]];
        st.forEach(([d, t, k, f], i) => {
          const y = 300 + i * 165;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:26px;padding:4px 12px;white-space:nowrap">${d}</span></div>`, { anim: 'pop', x: 20, y: y + 12, w: 240, at: k + f });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 280, y, w: 740, at: k + f, d: 0.12, pad: '14px 20px', notape: true, color: i === 4 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'syarat-keputusan', transition: 'slideUp',
      lines: [
        'Syarat pengundi: **warganegara**, berumur **21 tahun** ke atas. Calon pula mesti tahu **bahasa Inggeris dan bahasa Melayu**.',
        'Keputusannya? **Perikatan menang 51 daripada 52 kerusi**! Satu kerusi lagi dimenangi PAS.',
      ],
      board: { name: 'Syarat & keputusan', visual: 'Dua kad syarat (pengundi, calon); kaunter besar 51/52 dengan sepanduk Perikatan; kad PAS 1.', doodle: 'Kad, kaunter, sepanduk.', text: 'Pengundi: warganegara, 21 tahun+, tinggal 6 bulan · Calon: warganegara, 21 tahun+, tinggal 12 bulan, tahu bahasa Inggeris & Melayu · Keputusan: Perikatan 51/52 (79.6% undi), PAS 1', anim: 'Kad pop; kaunter pop.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:38px">PENGUNDI</div><div class="t-body" style="font-size:32px">Warganegara · <span class="hl">21 tahun</span> ke atas</div>', { anim: 'pop', x: 60, y: 300, w: 470, at: 0, d: 0.2, notape: true });
        S.card('<div class="t-h3" style="font-size:38px">CALON</div><div class="t-body" style="font-size:32px">Tahu bahasa <span class="hl">Inggeris &amp; Melayu</span></div>', { anim: 'pop', x: 550, y: 300, w: 470, at: 0, d: 3.2, notape: true });
        S.add(banner(D, 'PERIKATAN', GOLD), { anim: 'pop', x: 60, y: 560, w: 440, at: 1, d: 0.2 });
        S.card('<div class="t-big" style="font-size:120px;text-align:center;color:#C93436">51/52</div><div class="t-body" style="font-size:32px;text-align:center">kerusi</div>', { anim: 'pop', x: 540, y: 560, w: 480, at: 1, d: 1.2, color: 'gold' });
        S.card('<div class="t-body" style="font-size:38px;text-align:center"><b>PAS</b> · 1 kerusi</div>', { anim: 'slideU', x: 290, y: 900, w: 500, at: 1, d: 3.4, notape: true });
      },
    },
    quizScene('kuiz1', 1, 'Bilakah hari mengundi PRU pertama?', '27 Julai 1955', ['15 Jun 1955', '27 Julai 1955', '31 Ogos 1955'], 'Jawapannya: 27 Julai 1955!'),
    quizScene('kuiz2', 2, 'Berapa kerusi dimenangi Perikatan pada 1955?', '51 kerusi', ['52 kerusi', '44 kerusi', '51 kerusi'], 'Jawapannya: 51 daripada 52 kerusi! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Majlis Perundangan Persekutuan** yang baharu!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 8.3 Penubuhan Majlis Perundangan Persekutuan', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">8.3 Majlis Perundangan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
