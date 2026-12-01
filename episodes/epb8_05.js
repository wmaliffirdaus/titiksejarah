// BAB 8 · EPISOD 05 – Subtopik 8.4: Peranan Kabinet Pertama Persekutuan Tanah Melayu (≈ 2 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 206–207.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, quizScene, END } from './b4lib.js';

export default {
  id: 'b8_05',
  file: '05_Bab8_Subtopik_8.4',
  title: 'Peranan Kabinet Pertama Persekutuan Tanah Melayu',
  header: { chip: 'BAB 8 • 8.4', sub: 'Kabinet Pertama' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8 (8.4)',
  music: { key: 60, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**10 menteri** pelbagai kaum… **sebelum** negara merdeka!', pause: 0.4 },
        'Siapa mereka, dan apa peranan mereka?',
      ],
      board: {
        name: 'Hook – 10 menteri',
        visual: 'Frame pertama lengkap: tajuk "10 MENTERI!"; barisan watak pelbagai kaum (ILUSTRASI); tanda soal; cop "KABINET PERTAMA".',
        doodle: 'Watak, tanda soal, cop.',
        text: '10 MENTERI · KABINET PERTAMA 1955',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('<span class="red">10</span> MENTERI!', { size: 'title', x: 40, y: 280, w: 1000, align: 'center', ...NOW, style: 'font-size:120px' });
        [[D.rakyat({ pose: 'cheer' }), 60], [D.pegawai({ pose: 'cheer' }), 300], [D.pedagang({ pose: 'cheer' }), 540], [D.rakyat({ hatColor: '#C93436' }), 780]].forEach(([sv, x]) => S.svg(sv, { ...NOW, x, y: 500, w: 220 }));
        S.add(D.question(), { ...NOW, x: 480, y: 870, w: 110 });
        S.stamp('KABINET PERTAMA', { x: 190, y: 1040, w: 700, at: 1, d: 0.3, fs: 76, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 8.4: **Peranan kabinet pertama** Persekutuan Tanah Melayu.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 8.4"; tajuk; bintang.', doodle: 'Bintang.', text: 'SUBTOPIK 8.4 · Peranan Kabinet Pertama', anim: 'Tajuk ditulis; bintang pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 8.4</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Kabinet <span class="red">Pertama</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.add(D.star(), { anim: 'pop', x: 450, y: 560, w: 180, at: 0, d: 0.6 });
      },
    },
    {
      id: 'bentuk', bg: 'grid', transition: 'paper',
      lines: [
        'Kabinet pertama diumumkan oleh **Sir Donald MacGillivray** pada **4 Ogos 1955**, selepas perkenan Raja-raja Melayu.',
        'Ia terdiri daripada **10 orang menteri**, dan **tiga pegawai British**.',
      ],
      board: { name: 'Pembentukan kabinet', visual: 'Tag Sir Donald MacGillivray; pil 4 Ogos 1955; dua kaunter: 10 menteri & 3 pegawai British.', doodle: 'Tag, kaunter.', text: 'Diumumkan Sir Donald MacGillivray – 4 Ogos 1955 – King\'s House – perkenan Raja-raja Melayu · 10 menteri + 3 pegawai British (Setiausaha Kewangan, Hal Ehwal Ekonomi, Pertahanan)', anim: 'Tag pop; kaunter pop.' },
      draw(S) {
        S.tag('SIR DONALD MACGILLIVRAY', 'Pesuruhjaya Tinggi', { x: 120, y: 300, w: 840, at: 0, d: 0.3 });
        S.add('<div style="text-align:center"><span class="pill">4 OGOS 1955</span></div>', { anim: 'pop', x: 40, y: 480, w: 1000, at: 0, d: 2.6 });
        S.card('<div class="t-big" style="font-size:110px;text-align:center;color:#C93436">10</div><div class="t-body" style="font-size:34px;text-align:center">menteri</div>', { anim: 'pop', x: 60, y: 600, w: 460, at: 1, d: 0.3, color: 'gold' });
        S.card('<div class="t-big" style="font-size:110px;text-align:center;color:#172C63">3</div><div class="t-body" style="font-size:34px;text-align:center">pegawai British</div>', { anim: 'pop', x: 560, y: 600, w: 460, at: 1, d: 1.6 });
      },
    },
    {
      id: 'menteri', transition: 'flip',
      lines: [
        'Antaranya: **Tunku Abdul Rahman**, Ketua Menteri. **Dato\' Abdul Razak**, Menteri Pelajaran.',
        '**H.S. Lee**, Menteri Pengangkutan. Dan **V.T. Sambanthan**, Menteri Buruh.',
      ],
      board: { name: 'Anggota kabinet', visual: 'Empat kad tokoh – jawatan; teks kecil anggota lain.', doodle: 'Kad.', text: 'Tunku Abdul Rahman – Ketua Menteri · Dato\' Abdul Razak – Pelajaran · Dato\' Sulaiman – Kerajaan Tempatan · Dr. Ismail – Tanah & Galian · H.S. Lee – Pengangkutan · Sardon Jubir – Kerja Raya · V.T. Sambanthan – Buruh · Leong Yew Koh – Kesihatan · Ong Yoke Lin – Pos & Telekom · Abdul Aziz Ishak – Pertanian', anim: 'Kad ditampal mengikut nama.' },
      draw(S) {
        const t = [['TUNKU ABDUL RAHMAN', 'Ketua Menteri', 0, 0.2], ["DATO' ABDUL RAZAK", 'Pelajaran', 0, 2.4], ['H.S. LEE', 'Pengangkutan', 1, 0.1], ['V.T. SAMBANTHAN', 'Buruh', 1, 2.0]];
        t.forEach(([n, r, k, d], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:38px;white-space:nowrap">${n}</div><div class="t-body red" style="font-size:34px;white-space:nowrap">${r}</div></div>`, { anim: 'slideL', x: 60, y: 300 + i * 160, w: 960, at: k, d, notape: true, pad: '14px 22px', color: i % 2 ? '' : 'gold' }));
        S.text('+ 6 menteri lain', { size: 'label', x: 40, y: 960, w: 1000, align: 'center', at: 1, d: 3.0 });
      },
    },
    {
      id: 'peranan', bg: 'grid', transition: 'paper',
      lines: [
        'Peranannya: menyambung sistem berasaskan **Model Westminster**, dan **mengurangkan kuasa** pentadbiran British.',
        'Kabinet juga meminta **kuasa veto** Pesuruhjaya Tinggi dibatalkan, serta membincangkan isu **keselamatan dan pertahanan**.',
      ],
      board: { name: 'Peranan kabinet pertama', visual: 'Empat kad bernombor peranan; cop "KE ARAH MERDEKA".', doodle: 'Kad, cop.', text: 'Peranan: sambung sistem Model Westminster · bincang kewangan & orang tempatan dalam perkhidmatan awam · kurangkan kuasa British · minta kuasa veto Pesuruhjaya Tinggi dibatalkan · bincang keselamatan & pertahanan', anim: 'Kad meluncur; cop dihentak.' },
      draw(S) {
        S.card(numCard(1, 'Sistem <span class="hl">Model Westminster</span>', RED, 40), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.5, notape: true, pad: '4px 20px' });
        S.card(numCard(2, '<span class="hl">Kurangkan kuasa</span> British', NAVY, 40), { anim: 'slideL', x: 60, y: 440, w: 960, at: 0, d: 3.4, notape: true, pad: '4px 20px' });
        S.card(numCard(3, 'Batalkan <span class="hl">kuasa veto</span> Pesuruhjaya Tinggi', RED, 40), { anim: 'slideL', x: 60, y: 590, w: 960, at: 1, d: 0.4, notape: true, pad: '4px 20px' });
        S.card(numCard(4, '<span class="hl">Keselamatan</span> &amp; pertahanan', NAVY, 40), { anim: 'slideL', x: 60, y: 740, w: 960, at: 1, d: 3.6, notape: true, pad: '4px 20px' });
        S.stamp('KE ARAH MERDEKA!', { x: 190, y: 960, w: 700, at: 1, d: 5.0, fs: 70, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah yang mengumumkan kabinet pertama?', 'Sir Donald MacGillivray', ['Sir Gerald Templer', 'Sir Donald MacGillivray', 'Oliver Lyttelton'], 'Jawapannya: Sir Donald MacGillivray!'),
    quizScene('kuiz2', 2, 'Siapakah Menteri Pelajaran dalam kabinet pertama?', "Dato' Abdul Razak", ['H.S. Lee', "Dato' Abdul Razak", 'V.T. Sambanthan'], "Jawapannya: Dato' Abdul Razak! Berapa markah anda?"),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Ulang Kaji Bab 8**, semua subtopik dalam satu video!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: Ulang Kaji Bab 8', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">ulang kaji!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">Ulang Kaji Bab 8</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
