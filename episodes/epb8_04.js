// BAB 8 · EPISOD 04 – Subtopik 8.3: Penubuhan Majlis Perundangan Persekutuan (≈ 2 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 204–205.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, quizScene, END } from './b4lib.js';
import { ballot } from './b7lib.js';

export default {
  id: 'b8_04',
  file: '04_Bab8_Subtopik_8.3',
  title: 'Penubuhan Majlis Perundangan Persekutuan',
  header: { chip: 'BAB 8 • 8.3', sub: 'Majlis Perundangan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8 (8.3)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Dahulu, **semua ahli dilantik**. Kini, **52 ahli dipilih rakyat**!', pause: 0.4 },
        'Inilah Majlis Perundangan Persekutuan **1955**!',
      ],
      board: {
        name: 'Hook – dilantik vs dipilih',
        visual: 'Frame pertama lengkap: dua kad besar "1948: DILANTIK" (dipangkah) vs "1955: 52 DIPILIH"; peti undi; cop "MPP 1955".',
        doodle: 'Kad, pangkah, peti undi, cop.',
        text: '1948 dilantik ➜ 1955 52 dipilih rakyat',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('DILANTIK <span class="red">➜</span> <span class="hl">DIPILIH</span>', { size: 'title', x: 20, y: 290, w: 1040, align: 'center', ...NOW, style: 'font-size:90px' });
        S.card('<div class="t-label" style="text-align:center">1948</div><div class="t-h2" style="text-align:center">DILANTIK</div>', { ...NOW, x: 60, y: 470, w: 440, notape: true });
        S.add(D.cross(), { ...NOW, x: 220, y: 450, w: 130 });
        S.card('<div class="t-label" style="text-align:center">1955</div><div class="t-h2" style="text-align:center"><span class="red">52</span> DIPILIH</div>', { ...NOW, x: 580, y: 470, w: 440, color: 'gold' });
        S.svg(ballot(D), { ...NOW, x: 420, y: 700, w: 240 });
        S.stamp('MPP 1955', { x: 290, y: 1040, w: 500, at: 1, d: 0.3, fs: 90, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 8.3: **Penubuhan Majlis Perundangan Persekutuan**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 8.3"; tajuk; istana.', doodle: 'Bangunan.', text: 'SUBTOPIK 8.3 · Penubuhan Majlis Perundangan Persekutuan', anim: 'Tajuk ditulis; bangunan dilukis.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 8.3</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Majlis<br><span class="red">Perundangan</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(D.palace(), { x: 340, y: 640, w: 400, at: 0, d: 0.6 });
      },
    },
    {
      id: 'ketua', bg: 'grid', transition: 'paper',
      lines: [
        'Selepas menang, Perikatan membentuk Kerajaan Persekutuan, dan **Tunku Abdul Rahman** dilantik sebagai **Ketua Menteri** pertama.',
        'Majlis Perundangan Persekutuan, atau MPP, berperanan **menggubal undang-undang** di peringkat Persekutuan.',
      ],
      board: { name: 'Ketua Menteri & peranan MPP', visual: 'Tag Tunku Abdul Rahman – Ketua Menteri; bintang; skrol "UNDANG-UNDANG".', doodle: 'Tag, bintang, skrol.', text: 'Perikatan bentuk Kerajaan Persekutuan · Tunku Abdul Rahman – Ketua Menteri pertama · MPP menggubal undang-undang Persekutuan', anim: 'Tag pop; skrol dilukis.' },
      draw(S, { D }) {
        S.tag('TUNKU ABDUL RAHMAN', 'Ketua Menteri pertama', { x: 140, y: 320, w: 800, at: 0, d: 2.6 });
        S.add(D.star(), { anim: 'pop', x: 470, y: 500, w: 140, at: 0, d: 3.6, pulse: [{ at: 0, d: 4 }] });
        S.svg(D.scroll('UNDANG-UNDANG', { ts: 30 }), { x: 340, y: 700, w: 400, at: 1, d: 0.6 });
      },
    },
    {
      id: 'banding', transition: 'flip',
      lines: [
        'Bandingkan: MPP 1948 ada **77 ahli**, dan tiada seorang pun dipilih melalui pilihan raya.',
        'MPP 1955 ada **100 ahli**, dan **52** daripadanya dipilih rakyat!',
      ],
      board: { name: 'MPP 1948 vs MPP 1955', visual: 'Dua lajur: MPP 1948 – 77 ahli (dilantik) · MPP 1955 – 100 ahli (52 dipilih, 35 lantikan kumpulan berkepentingan, 11 Menteri Besar, 2 wakil NNS).', doodle: 'Kaunter, kad.', text: 'MPP 1948: 77 ahli (52 tidak rasmi dilantik, 3 ex officio, 9 Residen, 2 wakil NNS, 11 ahli rasmi) · MPP 1955: 100 ahli (52 dipilih, 35 lantikan, 11 Menteri Besar, 2 wakil NNS)', anim: 'Lajur pop; kaunter pop.' },
      draw(S) {
        S.card('<div class="t-label" style="text-align:center">MPP 1948</div><div class="t-big" style="font-size:110px;text-align:center;color:#172C63">77</div><div class="t-body" style="font-size:32px;text-align:center">ahli · <b>semua dilantik</b></div>', { anim: 'pop', x: 60, y: 320, w: 460, at: 0, d: 0.3 });
        S.card('<div class="t-label" style="text-align:center">MPP 1955</div><div class="t-big" style="font-size:110px;text-align:center;color:#C93436">100</div><div class="t-body" style="font-size:32px;text-align:center">ahli</div>', { anim: 'pop', x: 560, y: 320, w: 460, at: 1, d: 0.1, color: 'gold' });
        S.card('<div class="t-big" style="font-size:84px;text-align:center;color:#C93436">52</div><div class="t-body" style="font-size:34px;text-align:center">dipilih melalui pilihan raya</div>', { tear: true, anim: 'slideU', x: 290, y: 720, w: 500, at: 1, d: 1.4 });
      },
    },
    {
      id: 'kesan', bg: 'grid', transition: 'paper',
      lines: [
        'Kesannya: Ketua Menteri mengambil alih tugas pentadbiran, kuasa pegawai British **beransur-ansur dipindahkan** kepada rakyat tempatan, dan **Sistem Ahli dimansuhkan**.',
        'MPP baharu dirasmikan pada **31 Ogos 1955**. Ahli wanita pertamanya ialah **Halimaton Abd Majid**.',
      ],
      board: { name: 'Kesan penubuhan MPP 1955', visual: 'Tiga kad bernombor kesan; pil 31 Ogos 1955; tag Halimaton Abd Majid.', doodle: 'Kad, tag.', text: 'Kesan: Ketua Menteri ambil alih pentadbiran daripada Pesuruhjaya Tinggi · kuasa British beransur-ansur dipindahkan · Sistem Ahli dimansuhkan · perasmian 31 Ogos 1955 · Yang Dipertua Raja Muhammad Uda · ahli wanita pertama Halimaton Abd Majid', anim: 'Kad meluncur; tag pop.' },
      draw(S) {
        S.card(numCard(1, 'Ketua Menteri <span class="hl">ambil alih</span> pentadbiran', RED, 40), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.4, notape: true, pad: '4px 20px' });
        S.card(numCard(2, 'Kuasa British <span class="hl">beransur-ansur</span> dipindahkan', NAVY, 40), { anim: 'slideL', x: 60, y: 440, w: 960, at: 0, d: 3.2, notape: true, pad: '4px 20px' });
        S.card(numCard(3, '<span class="hl">Sistem Ahli</span> dimansuhkan', RED, 40), { anim: 'slideL', x: 60, y: 590, w: 960, at: 0, d: 6.4, notape: true, pad: '4px 20px' });
        S.add('<div style="text-align:center"><span class="pill">31 OGOS 1955 · PERASMIAN</span></div>', { anim: 'pop', x: 40, y: 790, w: 1000, at: 1, d: 0.2 });
        S.tag('HALIMATON ABD MAJID', 'Ahli wanita pertama MPP', { x: 160, y: 900, w: 760, at: 1, d: 2.2 });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah Ketua Menteri pertama?', 'Tunku Abdul Rahman', ["Dato' Onn Jaafar", 'Tunku Abdul Rahman', 'Tan Cheng Lock'], 'Jawapannya: Tunku Abdul Rahman!'),
    quizScene('kuiz2', 2, 'Berapa ahli MPP 1955 dipilih melalui pilihan raya?', '52 ahli', ['35 ahli', '52 ahli', '100 ahli'], 'Jawapannya: 52 ahli! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: siapakah anggota **kabinet pertama** negara kita?'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 8.4 Peranan Kabinet Pertama', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">8.4 Kabinet Pertama</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
