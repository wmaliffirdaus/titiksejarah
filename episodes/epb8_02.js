// BAB 8 · EPISOD 02 – Subtopik 8.1: Perkembangan Pilihan Raya di Persekutuan Tanah Melayu (≈ 2 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 196–198.
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, numCard, banner, quizScene, END } from './b4lib.js';
import { ballot, badge } from './b7lib.js';

export default {
  id: 'b8_02',
  file: '02_Bab8_Subtopik_8.1',
  title: 'Perkembangan Pilihan Raya di Persekutuan Tanah Melayu',
  header: { chip: 'BAB 8 • 8.1', sub: 'Perkembangan PR' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8 (8.1)',
  music: { key: 60, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Pilihan raya pertama negara kita… **bukan** di Kuala Lumpur!', pause: 0.4 },
        'Jadi di mana? Jom teka!',
      ],
      board: {
        name: 'Hook – pilihan raya pertama',
        visual: 'Frame pertama lengkap: tajuk "PILIHAN RAYA PERTAMA?"; peta Semenanjung dengan pin Kuala Lumpur dipangkah dan tanda soal di utara.',
        doodle: 'Peta, pin, pangkah, tanda soal.',
        text: 'PILIHAN RAYA PERTAMA? · bukan Kuala Lumpur',
        anim: 'Semua kelihatan pada 0:00; tanda soal berdenyut.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('PILIHAN RAYA<br><span class="red">PERTAMA?</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:100px' });
        const at = S.map({ bounds: MALAYA, w: 460 }, { ...NOW, x: 300, y: 500, w: 480 });
        S.pin(at, 101.69, 3.14, '<b>Kuala Lumpur</b>', { ...NOW, color: NAVY, fs: 34, left: true });
        S.add(D.cross(), { ...NOW, x: 440, y: 790, w: 100 });
        S.add(D.question(), { ...NOW, x: 760, y: 520, w: 110, pulse: [{ at: 1, d: 0 }] });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 8.1: **Perkembangan pilihan raya** di Persekutuan Tanah Melayu.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 8.1"; tajuk; peti undi.', doodle: 'Peti undi.', text: 'SUBTOPIK 8.1 · Perkembangan Pilihan Raya', anim: 'Tajuk ditulis; peti undi pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 8.1</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Perkembangan<br><span class="red">Pilihan Raya</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(ballot(D), { x: 420, y: 640, w: 240, at: 0, d: 0.6 });
      },
    },
    {
      id: 'asas', bg: 'grid', transition: 'paper',
      lines: [
        'Pilihan raya ialah asas **berkerajaan sendiri**. Ia diadakan selaras dengan **Perjanjian Persekutuan Tanah Melayu 1948**.',
        'Pada **1950**, Ordinan Pilihan Raya Pihak Berkuasa Tempatan memberi kuasa kepada majlis tempatan untuk mengadakan pilihan raya.',
      ],
      board: { name: 'Asas pilihan raya', visual: 'Kad "asas berkerajaan sendiri"; skrol "PERJANJIAN 1948"; pil 1950 + kad ordinan.', doodle: 'Skrol, kad, lencana.', text: 'Pilihan raya = asas berkerajaan sendiri · selaras Perjanjian Persekutuan Tanah Melayu 1948 · 1950 Ordinan Pilihan Raya Pihak Berkuasa Tempatan', anim: 'Kad meluncur; skrol dilukis; lencana pop.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:46px;text-align:center">Asas <span class="red">berkerajaan sendiri</span></div>', { anim: 'slideR', x: 60, y: 300, w: 960, at: 0, d: 0.4, notape: true });
        S.svg(D.scroll('PERJANJIAN 1948', { ts: 30 }), { x: 350, y: 460, w: 380, at: 0, d: 2.6 });
        S.add(badge('1950', RED, 36), { anim: 'pop', x: 60, y: 860, w: 120, at: 1, d: 0.1 });
        S.card('<div class="t-body" style="font-size:38px">Ordinan Pilihan Raya <b>Pihak Berkuasa Tempatan</b></div>', { anim: 'slideR', x: 210, y: 855, w: 810, at: 1, d: 0.4, notape: true });
      },
    },
    {
      id: 'georgetown', transition: 'flip',
      lines: [
        'Maka, pilihan raya pertama ialah **Pilihan Raya Majlis Perbandaran George Town**, pada **1951**, untuk memilih **9 ahli** Pesuruhjaya Perbandaran.',
        'Parti Radikal menang lima kerusi.',
      ],
      board: { name: 'George Town 1951', visual: 'Peta pin George Town; pil 1951; kaunter 9 ahli; keputusan Parti Radikal 5.', doodle: 'Peta, pin, kaunter.', text: 'PR Majlis Perbandaran George Town 1951 – pertama · 9 ahli Pesuruhjaya Perbandaran · 14 514 pengundi berdaftar · Parti Radikal 5, Parti Buruh 2, UMNO 1, Bebas 1', anim: 'Pin jatuh; kaunter pop.' },
      draw(S, { D }) {
        S.stamp('PERTAMA!', { x: 640, y: 300, w: 380, at: 0, d: 2.0, fs: 64, style: 'text-align:center' });
        const at = S.map({ bounds: MALAYA, w: 420 }, { x: 60, y: 300, w: 440, at: 0, d: 0.2, dur: 0.8 });
        S.pin(at, 100.33, 5.41, '<b>George Town</b>', { at: 0, d: 1.6, color: RED, fs: 36 });
        S.add(badge('1951', NAVY, 36), { anim: 'pop', x: 620, y: 480, w: 120, at: 0, d: 2.6 });
        S.card('<div class="t-big" style="font-size:96px;text-align:center;color:#C93436">9</div><div class="t-body" style="font-size:32px;text-align:center">ahli dipilih</div>', { anim: 'pop', x: 620, y: 640, w: 400, at: 0, d: 4.6, color: 'gold' });
        S.card('<div class="t-body" style="font-size:40px;text-align:center"><b>Parti Radikal</b> menang <span class="red">5</span> kerusi</div>', { anim: 'slideU', x: 60, y: 1000, w: 960, at: 1, d: 0.2, notape: true });
      },
    },
    {
      id: 'kl', bg: 'grid', transition: 'paper',
      lines: [
        'Pada **Februari 1952**, Pilihan Raya Majlis Perbandaran **Kuala Lumpur**. UMNO Kuala Lumpur dan MCA Selangor **bekerjasama**, dan menang **9 daripada 12** kerusi!',
        'Pada **1954**, dalam pilihan raya negeri, Perikatan menang **226 daripada 268** kerusi. Rakyat menerima **kerjasama kaum**!',
      ],
      board: { name: 'Kuala Lumpur 1952 & pilihan raya negeri 1954', visual: 'Sepanduk UMNO + MCA; kaunter 9/12; kaunter 226/268; cop "KERJASAMA KAUM".', doodle: 'Sepanduk, kaunter, cop.', text: 'PR Majlis Perbandaran KL Feb 1952 – UMNO KL + MCA Selangor – Perikatan 9, IMP 2, Bebas 1 (12 kerusi) · PR negeri 1954 – Perikatan 226/268 · bukti penerimaan kerjasama kaum', anim: 'Sepanduk pop; kaunter pop; cop dihentak.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">FEB 1952 · KUALA LUMPUR</span></div>', { anim: 'pop', x: 40, y: 290, w: 1000, at: 0, d: 0.3 });
        S.add(banner(D, 'UMNO', PAPER), { anim: 'pop', x: 60, y: 380, w: 280, at: 0, d: 3.0 });
        S.text('+', { size: 'title', x: 340, y: 410, w: 100, align: 'center', at: 0, d: 3.4 });
        S.add(banner(D, 'MCA', GOLD), { anim: 'pop', x: 440, y: 380, w: 280, at: 0, d: 3.6 });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#C93436">9/12</div><div class="t-body" style="font-size:28px;text-align:center">kerusi</div>', { anim: 'pop', x: 760, y: 390, w: 260, at: 0, d: 5.4, color: 'gold', notape: true });
        S.add(badge('1954', NAVY, 36), { anim: 'pop', x: 60, y: 720, w: 120, at: 1, d: 0 });
        S.card('<div class="t-body" style="font-size:38px">Pilihan raya negeri: Perikatan <span class="hl">226/268</span> kerusi</div>', { anim: 'slideR', x: 210, y: 715, w: 810, at: 1, d: 0.6, notape: true });
        S.stamp('KERJASAMA KAUM DITERIMA!', { x: 90, y: 960, w: 900, at: 1, d: 3.6, fs: 54, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'borneo', transition: 'slideUp',
      lines: [
        'Di Sarawak, pilihan raya tempatan pertama pada **1956**, untuk Majlis Perbandaran **Kuching**. Di Sabah pula, pada **16 Disember 1962**.',
        'Semua ini memberi rakyat **pengalaman demokrasi**, sebagai persediaan **berkerajaan sendiri**!',
      ],
      board: { name: 'Sarawak & Sabah + kepentingan', visual: 'Dua kad (Sarawak – Kuching 1956; Sabah – 16 Dis 1962); cop "PENGALAMAN DEMOKRASI".', doodle: 'Kad, peti undi, cop.', text: 'Sarawak – Kuching Municipal Council 1956 (Sibu 1957) · Sabah – PR kerajaan tempatan 16 Dis 1962 · kepentingan: kesedaran demokrasi, pengalaman, persediaan berkerajaan sendiri', anim: 'Kad pop; cop dihentak.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:42px;text-align:center">SARAWAK</div><div class="t-body" style="font-size:34px;text-align:center">Kuching · <span class="red">1956</span></div>', { anim: 'pop', x: 60, y: 300, w: 470, at: 0, d: 0.3, notape: true });
        S.card('<div class="t-h3" style="font-size:42px;text-align:center">SABAH</div><div class="t-body" style="font-size:34px;text-align:center"><span class="red">16 Disember 1962</span></div>', { anim: 'pop', x: 550, y: 300, w: 470, at: 0, d: 3.4, notape: true });
        S.svg(ballot(D), { x: 400, y: 560, w: 280, at: 1, d: 0.2 });
        S.stamp('PENGALAMAN DEMOKRASI!', { x: 140, y: 960, w: 800, at: 1, d: 1.4, fs: 58, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Di manakah pilihan raya pertama negara kita?', 'George Town', ['Kuala Lumpur', 'George Town', 'Kuching'], 'Jawapannya: George Town, pada 1951!'),
    quizScene('kuiz2', 2, 'Siapakah yang bekerjasama dalam pilihan raya Kuala Lumpur 1952?', 'UMNO dan MCA', ['UMNO dan MCA', 'IMP dan PAS', 'MIC dan IMP'], 'Jawapannya: UMNO dan MCA! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: bagaimana **Pilihan Raya Umum pertama** diadakan?'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 8.2 Proses Pilihan Raya Umum Pertama', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">8.2 PRU Pertama 1955</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
