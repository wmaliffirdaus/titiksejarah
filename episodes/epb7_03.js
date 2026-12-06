// BAB 7 · EPISOD 03 – Subtopik 7.2: Jawatankuasa Hubungan Antara Kaum (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 174–177.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, banner, quizScene, END } from './b4lib.js';
import { school, ballot } from './b7lib.js';

export default {
  id: 'b7_03',
  file: '03_Bab7_Subtopik_7.2',
  title: 'Jawatankuasa Hubungan Antara Kaum (CLC)',
  header: { chip: 'BAB 7 • 7.2', sub: 'CLC' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7 (7.2)',
  music: { key: 62, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Pemimpin **Melayu, Cina, India** dan kaum lain… duduk **semeja**!', pause: 0.4 },
        'Untuk apa? Untuk satu syarat: **perpaduan**!',
      ],
      board: {
        name: 'Hook – pemimpin kaum semeja',
        visual: 'Frame pertama lengkap: tajuk "DUDUK SEMEJA!"; meja panjang dengan empat watak pelbagai kaum (ILUSTRASI); sepanduk "CLC"; cop "PERPADUAN".',
        doodle: 'Meja, watak, sepanduk, cop.',
        text: 'DUDUK SEMEJA! · CLC · PERPADUAN',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('DUDUK <span class="red">SEMEJA!</span>', { size: 'title', x: 40, y: 280, w: 1000, align: 'center', ...NOW, style: 'font-size:110px' });
        S.add(banner(D, 'CLC', GOLD), { ...NOW, x: 380, y: 420, w: 320 });
        [[D.rakyat(), 70], [D.pegawai(), 300], [D.pedagang(), 530], [D.person({ hat: 'hair', shirt: '#F3EBDD' }), 760]].forEach(([sv, x]) => S.svg(sv, { ...NOW, x, y: 640, w: 210 }));
        S.add('<svg viewBox="0 0 960 60"><rect x="10" y="10" width="940" height="40" rx="8" fill="#B98A5A" stroke="#172C63" stroke-width="5"/></svg>', { ...NOW, x: 60, y: 900, w: 960 });
        S.stamp('PERPADUAN!', { x: 290, y: 1030, w: 500, at: 1, d: 1.2, fs: 84, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 7.2: **Jawatankuasa Hubungan Antara Kaum**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 7.2"; tajuk; hati.', doodle: 'Hati.', text: 'SUBTOPIK 7.2 · Jawatankuasa Hubungan Antara Kaum (CLC)', anim: 'Tajuk ditulis; hati pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 7.2</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Hubungan<br><span class="red">Antara Kaum</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.add(D.heart(), { anim: 'pop', x: 460, y: 640, w: 160, at: 0, d: 0.6 });
      },
    },
    {
      id: 'tubuh', bg: 'grid', transition: 'paper',
      lines: [
        'Selepas perang, ketegangan kaum meningkat. British menegaskan: kemerdekaan hanya diberi jika **tiga kaum utama bekerjasama**.',
        'Maka, pada **Januari 1949**, **CLC** ditubuhkan. Motonya: **"Kesamaan dan Keadilan untuk Penduduk Tanah Melayu"**.',
      ],
      board: { name: 'Penubuhan CLC', visual: 'Kad syarat British (Melayu + Cina + India); pil "JANUARI 1949"; sepanduk CLC; kad koyak moto.', doodle: 'Watak, sepanduk, kad koyak.', text: 'Syarat British: kerjasama 3 kaum utama (Melayu, Cina, India) · CLC (Communities Liaison Committee) – Januari 1949 · moto "Kesamaan dan Keadilan untuk Penduduk Tanah Melayu"', anim: 'Kad syarat; pil pop; moto naik.' },
      draw(S, { D }) {
        S.card('<div class="t-body" style="font-size:40px;text-align:center">Syarat British: <span class="hl">Melayu + Cina + India</span> bekerjasama</div>', { anim: 'slideR', x: 60, y: 300, w: 960, at: 0, d: 2.4, notape: true });
        S.add('<div style="text-align:center"><span class="pill">JANUARI 1949</span></div>', { anim: 'pop', x: 40, y: 520, w: 1000, at: 1, d: 0.3 });
        S.add(banner(D, 'CLC', GOLD), { anim: 'pop', x: 380, y: 600, w: 320, at: 1, d: 0.8 });
        S.text('Communities Liaison Committee', { size: 'label', x: 40, y: 830, w: 1000, align: 'center', at: 1, d: 1.0 });
        S.card('<div class="t-h3" style="font-size:42px;text-align:center">"Kesamaan dan Keadilan untuk Penduduk Tanah Melayu"</div>', { tear: true, anim: 'slideU', x: 60, y: 920, w: 960, at: 1, d: 2.2 });
      },
    },
    {
      id: 'anggota', transition: 'flip',
      lines: [
        'Penasihatnya **Malcolm MacDonald**, Gabenor Jeneral British di Asia Tenggara. Pengerusinya, **E.E.C. Thuraisingham**.',
        'Anggotanya termasuk **Dato\' Onn Jaafar** mewakili orang Melayu, dan **Tan Cheng Lock** mewakili orang Cina.',
      ],
      board: { name: 'Anggota CLC', visual: 'Carta organisasi: Penasihat (Malcolm MacDonald) ➜ Pengerusi (E.E.C. Thuraisingham) ➜ Wakil Melayu (Dato\' Onn Jaafar dll.), Wakil Cina (Tan Cheng Lock dll.), ahli lain (Eropah, India, Serani).', doodle: 'Tag, anak panah.', text: 'Penasihat: Malcolm MacDonald · Pengerusi: E.E.C. Thuraisingham (wakil orang Ceylon) · Wakil Melayu: Dato\' Onn Jaafar, Dato\' Panglima Bukit Gantang dll. · Wakil Cina: Tan Cheng Lock dll. · Ahli lain: Roland Braddell, L.R. Doraisamy Iyer, Dr. J.S. Goonting', anim: 'Tag pop mengikut sebutan.' },
      draw(S) {
        S.tag('MALCOLM MACDONALD', 'Penasihat', { x: 190, y: 300, w: 700, at: 0, d: 0.3 });
        S.tag('E.E.C. THURAISINGHAM', 'Pengerusi', { x: 190, y: 470, w: 700, at: 0, d: 3.6 });
        S.tag("DATO' ONN JAAFAR", 'Wakil Melayu', { x: 60, y: 700, w: 470, at: 1, d: 0.5 });
        S.tag('TAN CHENG LOCK', 'Wakil Cina', { x: 550, y: 700, w: 470, at: 1, d: 2.4 });
        S.text('+ wakil Eropah, India &amp; Serani', { size: 'label', x: 40, y: 880, w: 1000, align: 'center', at: 1, d: 3.4 });
      },
    },
    {
      id: 'isu1', bg: 'grid', transition: 'paper',
      lines: [
        'CLC menyelesaikan isu kaum. **Politik**: pilihan raya diadakan **secara berperingkat**.',
        '**Kedudukan istimewa orang Melayu** diperakui, dan kepentingan sah kaum lain diiktiraf.',
      ],
      board: { name: 'Isu 1 & 2 – politik & kedudukan istimewa', visual: 'Kad bernombor 1 + peti undi (pilihan raya majlis bandaran, negeri, MPP); kad bernombor 2 + mahkota + tiga watak.', doodle: 'Peti undi, watak.', text: '1 Politik – pilihan raya berperingkat (majlis bandaran, majlis negeri, Majlis Perundangan Persekutuan) · 2 Kedudukan istimewa orang Melayu diperakui; kepentingan sah kaum lain diiktiraf', anim: 'Kad meluncur; peti undi pop.' },
      draw(S, { D }) {
        S.card(numCard(1, '<b>Politik</b>: pilihan raya <span class="hl">berperingkat</span>', RED, 42), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.3 });
        S.svg(ballot(D), { x: 400, y: 480, w: 260, at: 0, d: 1.6 });
        S.card(numCard(2, '<span class="hl">Kedudukan istimewa</span> orang Melayu + kepentingan sah kaum lain', NAVY, 40), { anim: 'slideL', x: 60, y: 760, w: 960, at: 1, d: 0 });
      },
    },
    {
      id: 'isu2', transition: 'slideUp',
      lines: [
        '**Ekonomi Melayu**: **RIDA** ditubuhkan pada 1950, atas tuntutan Dato\' Onn. **Kewarganegaraan**: syaratnya dilonggarkan untuk bukan Melayu.',
        '**Pendidikan**: jawatankuasa ditubuhkan untuk sistem pendidikan yang **seragam**.',
        'Iktibarnya: isu kaum diselesaikan melalui **muafakat, toleransi dan perundingan**!',
      ],
      board: { name: 'Isu 3–5 & iktibar', visual: 'Tiga kad bernombor (RIDA 1950; kewarganegaraan dilonggarkan; pendidikan seragam + sekolah); cop "MUAFAKAT · TOLERANSI · PERUNDINGAN".', doodle: 'Kad, sekolah, cop.', text: '3 Ekonomi Melayu – RIDA (Lembaga Pembangunan Industri Desa) 1950, tuntutan Dato\' Onn · 4 Kewarganegaraan bukan Melayu dilonggarkan · 5 Pendidikan – jawatankuasa untuk sistem seragam · Iktibar: muafakat, toleransi, perundingan', anim: 'Kad meluncur; cop dihentak.' },
      draw(S, { D }) {
        S.card(numCard(3, '<b>Ekonomi</b>: <span class="hl">RIDA</span> 1950', RED, 42), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.2, notape: true, pad: '4px 20px' });
        S.card(numCard(4, '<b>Kewarganegaraan</b> dilonggarkan', NAVY, 42), { anim: 'slideL', x: 60, y: 460, w: 960, at: 0, d: 3.8, notape: true, pad: '4px 20px' });
        S.card(numCard(5, '<b>Pendidikan</b> yang <span class="hl">seragam</span>', RED, 42), { anim: 'slideL', x: 60, y: 630, w: 700, at: 1, d: 0.1, notape: true, pad: '4px 20px' });
        S.svg(school(D, 'SEKOLAH'), { x: 790, y: 620, w: 230, at: 1, d: 0.6 });
        S.stamp('MUAFAKAT · TOLERANSI · RUNDING', { x: 40, y: 940, w: 1000, at: 2, d: 0.9, fs: 50, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Bilakah CLC ditubuhkan?', 'Januari 1949', ['Januari 1949', 'April 1951', 'Oktober 1954'], 'Jawapannya: Januari 1949!'),
    quizScene('kuiz2', 2, 'Siapakah pengerusi CLC?', 'E.E.C. Thuraisingham', ['Malcolm MacDonald', 'E.E.C. Thuraisingham', 'Tan Cheng Lock'], 'Jawapannya: E.E.C. Thuraisingham! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Sistem Ahli**, apabila orang tempatan mula memegang portfolio kerajaan!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 7.3 Sistem Ahli', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">7.3 Sistem Ahli</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
