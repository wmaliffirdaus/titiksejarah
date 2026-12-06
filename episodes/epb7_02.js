// BAB 7 · EPISOD 02 – Subtopik 7.1: Latar Belakang Idea Negara Merdeka (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 172–173.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, banner, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';

export default {
  id: 'b7_02',
  file: '02_Bab7_Subtopik_7.1',
  title: 'Latar Belakang Idea Negara Merdeka',
  header: { chip: 'BAB 7 • 7.1', sub: 'Idea Merdeka' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7 (7.1)',
  music: { key: 62, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Semua mahu **merdeka**… tetapi dengan cara yang **berbeza**!', pause: 0.4 },
        'Melayu Raya? Negara Islam? Atau Tanah Melayu untuk Malayan?',
      ],
      board: {
        name: 'Hook – idea merdeka yang berbeza',
        visual: 'Frame pertama lengkap: tajuk "MERDEKA… TAPI BAGAIMANA?"; tiga sepanduk (MELAYU RAYA, NEGARA ISLAM, MALAYAN) dengan tanda soal.',
        doodle: 'Sepanduk, tanda soal.',
        text: 'MERDEKA… TAPI BAGAIMANA? · Melayu Raya · Negara Islam · Tanah Melayu untuk Malayan',
        anim: 'Semua kelihatan pada 0:00; sepanduk berdenyut ikut sebutan.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('MERDEKA…<br><span class="red">TAPI BAGAIMANA?</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:96px' });
        S.add(banner(D, 'MELAYU RAYA', GOLD), { ...NOW, x: 60, y: 560, w: 460, pulse: [{ at: 1, d: 0 }] });
        S.add(banner(D, 'NEGARA ISLAM', PAPER), { ...NOW, x: 560, y: 560, w: 470, pulse: [{ at: 1, d: 1.0 }] });
        S.add(banner(D, 'MALAYAN', GOLD), { ...NOW, x: 310, y: 880, w: 460, pulse: [{ at: 1, d: 1.9 }] });
        S.add(D.question(), { ...NOW, x: 860, y: 900, w: 100 });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 7.1: **Latar belakang idea negara merdeka**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 7.1"; tajuk; mentol.', doodle: 'Mentol.', text: 'SUBTOPIK 7.1 · Latar Belakang Idea Negara Merdeka', anim: 'Tajuk ditulis; mentol pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 7.1</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Idea Negara<br><span class="red">Merdeka</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.add(D.bulb(), { anim: 'pop', x: 450, y: 640, w: 180, at: 0, d: 0.6 });
      },
    },
    {
      id: 'melayu-raya', bg: 'grid', transition: 'paper',
      lines: [
        '**1938**: Kesatuan Melayu Muda, pimpinan **Ibrahim Haji Yaakob**, memperjuangkan **Melayu Raya**, iaitu penyatuan bangsa dan dunia Melayu.',
        '**1945**: PKMM pimpinan **Dr. Burhanuddin al-Helmi** meneruskan idea ini, dengan slogan **"Merdeka"**.',
      ],
      board: { name: 'KMM & PKMM – Melayu Raya', visual: 'Dua kad bertarikh (1938 KMM, 1945 PKMM) dengan tag pemimpin; sepanduk "MELAYU RAYA"; cop "MERDEKA!".', doodle: 'Lencana tarikh, sepanduk, cop.', text: '1938 KMM – Ibrahim Haji Yaakob – Melayu Raya (persamaan daerah, darah, kebudayaan, bahasa) · 1945 PKMM – Dr. Burhanuddin al-Helmi, Ishak Haji Muhammad, Ahmad Boestamam – slogan "Merdeka"', anim: 'Lencana pop; kad meluncur; cop dihentak pada slogan.' },
      draw(S, { D }) {
        S.add(badge('1938', NAVY, 36), { anim: 'pop', x: 60, y: 300, w: 120, at: 0, d: 0 });
        S.card('<div class="t-h3" style="font-size:44px">Kesatuan Melayu Muda</div><div class="t-body" style="font-size:34px">Ibrahim Haji Yaakob</div>', { anim: 'slideR', x: 210, y: 295, w: 810, at: 0, d: 0.2, notape: true });
        S.add(banner(D, 'MELAYU RAYA', GOLD), { anim: 'pop', x: 290, y: 470, w: 500, at: 0, d: 2.2 });
        S.add(badge('1945', RED, 36), { anim: 'pop', x: 60, y: 820, w: 120, at: 1, d: 0 });
        S.card('<div class="t-h3" style="font-size:44px">PKMM</div><div class="t-body" style="font-size:34px">Dr. Burhanuddin al-Helmi</div>', { anim: 'slideR', x: 210, y: 815, w: 810, at: 1, d: 0.2, notape: true });
        S.stamp('"MERDEKA!"', { x: 290, y: 1040, w: 500, at: 1, d: 2.4, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'api-umno', transition: 'flip',
      lines: [
        '**1946**: Angkatan Pemuda Insaf, atau API, pimpinan **Ahmad Boestamam**, membawa slogan **"Merdeka dengan Darah"**. API akhirnya diharamkan British.',
        'UMNO pimpinan **Dato\' Onn Jaafar** pula bermula dengan slogan **"Hidup Melayu"**. Pada **1951**, ia ditukar kepada **"Merdeka"**, melalui jalan **perundingan**.',
      ],
      board: { name: 'API & UMNO', visual: 'Kiri: sepanduk API + tag Ahmad Boestamam + cop "DIHARAMKAN"; kanan: sepanduk UMNO, slogan "Hidup Melayu" ➜ "Merdeka" (1951) + ikon perundingan.', doodle: 'Sepanduk, cop, anak panah.', text: 'API (1946) – Ahmad Boestamam – Testament Politik API (Dis 1946) – "Merdeka dengan Darah" – diharamkan · UMNO – Dato\' Onn Jaafar – "Hidup Melayu" ➜ "Merdeka" (1951) – melalui perundingan', anim: 'API pop; cop dihentak; UMNO pop; anak panah slogan.' },
      draw(S, { D }) {
        S.add(banner(D, 'API', PAPER), { anim: 'pop', x: 60, y: 290, w: 300, at: 0, d: 0.1 });
        S.tag('AHMAD BOESTAMAM', '1946', { x: 390, y: 320, w: 630, at: 0, d: 1.0 });
        S.card('<div class="t-h3" style="font-size:46px;text-align:center">"Merdeka dengan <span class="red">Darah</span>"</div>', { anim: 'slideU', x: 60, y: 520, w: 960, at: 0, d: 2.0, color: 'gold', notape: true });
        S.stamp('DIHARAMKAN', { x: 640, y: 650, w: 380, at: 0, d: 3.6, fs: 48, style: 'text-align:center' });
        S.add(banner(D, 'UMNO', GOLD), { anim: 'pop', x: 60, y: 760, w: 300, at: 1, d: 0.1 });
        S.tag("DATO' ONN JAAFAR", '', { x: 390, y: 790, w: 630, at: 1, d: 0.5 });
        S.card('<div class="t-body" style="font-size:40px;text-align:center">"Hidup Melayu" ➜ <span class="hl">"Merdeka"</span> <span class="red">(1951)</span></div>', { anim: 'slideU', x: 60, y: 990, w: 960, at: 1, d: 2.0, notape: true });
        S.text('melalui perundingan', { size: 'label', x: 40, y: 1120, w: 1000, align: 'center', at: 1, d: 3.6 });
      },
    },
    {
      id: 'borneo-kaum', bg: 'grid', transition: 'paper',
      lines: [
        'Di Sarawak, Persatuan Kebangsaan Melayu Sarawak **menentang penyerahan** Sarawak kepada British. Di Sabah, **PKML** menuntut Sabah dimerdekakan.',
        'Kaum lain turut bersuara. **MIC** pimpinan John Thivy, dan **MCA** pimpinan Tan Cheng Lock, mahu merdeka melalui **kerjasama semua kaum**.',
      ],
      board: { name: 'Sarawak, Sabah & kaum lain', visual: 'Dua kad Borneo (PKMS – tentang penyerahan; PKML – Sabah merdeka); dua sepanduk MIC & MCA dengan tag pemimpin; kad "kerjasama semua kaum".', doodle: 'Kad, sepanduk, watak.', text: 'Persatuan Kebangsaan Melayu Sarawak – Datu Patinggi Abang Haji Abdillah – tentang penyerahan · PKML (1946) – Tengku Noordin, Zakaria Gunn – Sabah merdeka · MIC – John Thivy · MCA (1949) – Tan Cheng Lock · kerjasama semua kaum', anim: 'Kad Borneo pop; sepanduk kaum pop; kad kerjasama naik.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:38px">SARAWAK</div><div class="t-body" style="font-size:32px">Tentang <span class="hl">penyerahan</span></div>', { anim: 'pop', x: 60, y: 300, w: 470, at: 0, d: 0.3, notape: true });
        S.card('<div class="t-h3" style="font-size:38px">SABAH · PKML</div><div class="t-body" style="font-size:32px">Tuntut Sabah <span class="hl">merdeka</span></div>', { anim: 'pop', x: 550, y: 300, w: 470, at: 0, d: 3.6, notape: true });
        S.add(banner(D, 'MIC', PAPER), { anim: 'pop', x: 60, y: 560, w: 300, at: 1, d: 0.6 });
        S.add(banner(D, 'MCA', GOLD), { anim: 'pop', x: 560, y: 560, w: 300, at: 1, d: 1.4 });
        S.text('John Thivy', { size: 'label', x: 40, y: 790, w: 340, align: 'center', at: 1, d: 0.8 });
        S.text('Tan Cheng Lock', { size: 'label', x: 540, y: 790, w: 340, align: 'center', at: 1, d: 1.6 });
        [[D.rakyat({ pose: 'cheer' }), 220], [D.pegawai({ pose: 'cheer' }), 450], [D.pedagang({ pose: 'cheer' }), 680]].forEach(([sv, x], i) => S.svg(sv, { x, y: 860, w: 160, at: 1, d: 2.6 + i * 0.15, dur: 0.6, sfx: false }));
        S.stamp('KERJASAMA SEMUA KAUM', { x: 140, y: 1150, w: 800, at: 1, d: 3.0, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'islam-imp', transition: 'slideUp',
      lines: [
        '**Hizbul Muslimin** dan **PAS** pula mahu Tanah Melayu merdeka sebagai **negara Islam**.',
        'Pada **1951**, Dato\' Onn menubuhkan **IMP**, dengan idea **"Tanah Melayu untuk Malayan"**.',
        'Idea berbeza, tetapi matlamatnya sama: **mempertahankan kedaulatan negara**!',
      ],
      board: { name: 'Hizbul Muslimin, PAS & IMP', visual: 'Dua sepanduk (Hizbul Muslimin, PAS) + kad "negara Islam"; sepanduk IMP + kad "Tanah Melayu untuk Malayan"; cop "KEDAULATAN NEGARA".', doodle: 'Sepanduk, kad, cop, bintang.', text: 'Hizbul Muslimin (1947) & PAS (1951) – negara Islam · IMP (1951) – Dato\' Onn Jaafar – "Tanah Melayu untuk Malayan" · matlamat sama: mempertahankan kedaulatan negara', anim: 'Sepanduk pop; kad naik; cop dihentak.' },
      draw(S, { D }) {
        S.card('<div class="t-h3" style="font-size:44px;text-align:center;white-space:nowrap">HIZBUL MUSLIMIN</div>', { anim: 'pop', x: 60, y: 340, w: 460, at: 0, d: 0.1, notape: true });
        S.add(banner(D, 'PAS', GOLD), { anim: 'pop', x: 560, y: 290, w: 460, at: 0, d: 0.7 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">Merdeka sebagai <span class="red">negara Islam</span></div>', { anim: 'slideU', x: 60, y: 610, w: 960, at: 0, d: 1.4, notape: true });
        S.add(banner(D, 'IMP', GOLD), { anim: 'pop', x: 60, y: 760, w: 300, at: 1, d: 0.6 });
        S.card('<div class="t-body" style="font-size:40px">"Tanah Melayu untuk <span class="hl">Malayan</span>"</div><div class="t-label red" style="font-size:28px">Dato\' Onn Jaafar · 1951</div>', { anim: 'slideL', x: 390, y: 790, w: 630, at: 1, d: 1.6, notape: true });
        S.stamp('MATLAMAT: KEDAULATAN NEGARA', { x: 60, y: 1100, w: 960, at: 2, d: 1.4, fs: 44, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah pemimpin Kesatuan Melayu Muda?', 'Ibrahim Haji Yaakob', ['Ahmad Boestamam', 'Ibrahim Haji Yaakob', "Dato' Onn Jaafar"], 'Jawapannya: Ibrahim Haji Yaakob!'),
    quizScene('kuiz2', 2, 'Apakah slogan Angkatan Pemuda Insaf?', 'Merdeka dengan Darah', ['Hidup Melayu', 'Merdeka dengan Darah', 'Tanah Melayu untuk Malayan'], 'Jawapannya: Merdeka dengan Darah! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Jawatankuasa Hubungan Antara Kaum**, atau CLC!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 7.2 Jawatankuasa Hubungan Antara Kaum', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">7.2 Hubungan Antara Kaum (CLC)</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
