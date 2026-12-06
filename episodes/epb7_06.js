// BAB 7 · EPISOD 06 – Subtopik 7.5: Penubuhan Parti Politik (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 184–187.
import { NAVY, GOLD, RED, PAPER, NOW, numCard, banner, quizScene, END } from './b4lib.js';
import { sailboat, ballot, badge } from './b7lib.js';

export default {
  id: 'b7_06',
  file: '06_Bab7_Subtopik_7.5',
  title: 'Penubuhan Parti Politik',
  header: { chip: 'BAB 7 • 7.5', sub: 'Parti Politik' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7 (7.5)',
  music: { key: 62, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'UMNO, MCA dan MIC… bersatu di bawah satu **kapal layar**!', pause: 0.4 },
        'Bagaimana **Parti Perikatan** terbentuk?',
      ],
      board: {
        name: 'Hook – kapal layar Perikatan',
        visual: 'Frame pertama lengkap: tajuk "SATU KAPAL, 3 PARTI"; kapal layar besar; tiga sepanduk UMNO, MCA, MIC; cop "PARTI PERIKATAN".',
        doodle: 'Kapal layar, sepanduk, cop.',
        text: 'SATU KAPAL, 3 PARTI · UMNO · MCA · MIC · PARTI PERIKATAN',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('SATU KAPAL, <span class="red">3 PARTI</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:96px' });
        S.svg(sailboat(D), { ...NOW, x: 300, y: 420, w: 480 });
        ['UMNO', 'MCA', 'MIC'].forEach((t, i) => S.add(banner(D, t, i === 1 ? GOLD : PAPER), { ...NOW, x: 60 + i * 330, y: 820, w: 300 }));
        S.stamp('PARTI PERIKATAN', { x: 190, y: 1080, w: 700, at: 1, d: 0.3, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 7.5: **Penubuhan parti politik**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 7.5"; tajuk; peti undi.', doodle: 'Peti undi.', text: 'SUBTOPIK 7.5 · Penubuhan Parti Politik', anim: 'Tajuk ditulis; ikon pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 7.5</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Parti <span class="red">Politik</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.svg(ballot(D), { x: 420, y: 560, w: 240, at: 0, d: 0.5 });
      },
    },
    {
      id: 'parti', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        'Selepas Perang Dunia Kedua, banyak parti politik ditubuhkan. Contohnya **PKMM** pada 1945, **UMNO** pada Mei 1946, **MIC** pada Ogos 1946, dan **MCA** pada Februari 1949.',
        'Di Borneo pula lahir **BARIP** di Jesselton dan Labuan, serta **Barisan Pemuda Sarawak**.',
        'Kebanyakannya **berasaskan kaum**, tetapi ada juga parti pelbagai kaum, seperti **IMP** pada 1951.',
      ],
      board: { name: 'Kemunculan parti politik', visual: 'Garis masa parti: PKMM 1945, UMNO Mei 1946, MIC Ogos 1946, MCA Feb 1949; kad Borneo (BARIP Dis 1946, BPS Jun 1947); kad IMP 1951 – pelbagai kaum.', doodle: 'Lencana, kad, sepanduk.', text: 'PKMM Okt 1945 · UMNO Mei 1946 · MIC Ogos 1946 · MCA Feb 1949 · BARIP Dis 1946 (Jesselton & Labuan) · Barisan Pemuda Sarawak Jun 1947 · kebanyakan berasaskan kaum · IMP Sept 1951 – pelbagai kaum', anim: 'Kad pop mengikut sebutan.' },
      draw(S, { D }) {
        const p = [['PKMM', '1945', 0.8], ['UMNO', 'MEI 1946', 1.6], ['MIC', 'OGOS 1946', 2.6], ['MCA', 'FEB 1949', 3.5]];
        p.forEach(([n, d, f], i) => S.card(`<div class="t-h3" style="font-size:44px;text-align:center">${n}</div><div class="t-label red" style="font-size:28px;text-align:center">${d}</div>`, { anim: 'pop', x: 60 + (i % 2) * 490, y: 290 + Math.floor(i / 2) * 170, w: 470, at: 0, d: f, notape: true, color: i === 1 ? 'gold' : '', sfx: 'pop' }));
        S.card('<div class="t-body" style="font-size:36px;text-align:center">Borneo: <b>BARIP</b> (Jesselton &amp; Labuan) · <b>Barisan Pemuda Sarawak</b></div>', { anim: 'slideU', x: 60, y: 660, w: 960, at: 1, d: 0.3, notape: true });
        S.text('Kebanyakan <span class="red">berasaskan kaum</span>', { size: 'h3', x: 60, y: 850, w: 960, align: 'center', at: 2, d: 0.2 });
        S.add(banner(D, 'IMP 1951', GOLD), { anim: 'pop', x: 60, y: 940, w: 360, at: 2, d: 2.6 });
        S.text('pelbagai kaum', { size: 'label', x: 450, y: 1010, w: 500, at: 2, d: 2.8 });
      },
    },
    {
      id: 'kerjasama', transition: 'flip',
      lines: [
        'Kerjasama politik dirintis oleh pakatan **PUTERA-AMCJA** pada Disember 1947.',
        'Pada **Februari 1954**, **Persidangan Kebangsaan** diketuai Dato\' Panglima Bukit Gantang.',
        'Pada **Ogos 1954**, UMNO dan MCA menganjurkan **Konvensyen Kebangsaan**. Kedua-duanya mendesak **pilihan raya Persekutuan**.',
      ],
      board: { name: 'Kerjasama politik', visual: 'Tiga kad bernombor bertarikh: PUTERA-AMCJA (Dis 1947), Persidangan Kebangsaan (Feb 1954), Konvensyen Kebangsaan (Ogos 1954); peti undi + cop "PILIHAN RAYA PERSEKUTUAN!".', doodle: 'Kad, peti undi, cop.', text: '1 Pakatan PUTERA-AMCJA – Dis 1947 · 2 Persidangan Kebangsaan – Feb 1954 – Dato\' Panglima Bukit Gantang (IMP, MIC, dll.) · 3 Konvensyen Kebangsaan – Ogos 1954 – UMNO (Tunku) & MCA (Tan Cheng Lock) · desak pilihan raya Persekutuan', anim: 'Kad meluncur; cop dihentak.' },
      draw(S, { D }) {
        S.card(numCard(1, '<b>PUTERA-AMCJA</b> <span class="red">· Dis 1947</span>', RED, 42), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.3, notape: true, pad: '4px 20px' });
        S.card(numCard(2, '<b>Persidangan Kebangsaan</b> <span class="red">· Feb 1954</span>', NAVY, 42), { anim: 'slideL', x: 60, y: 450, w: 960, at: 1, d: 0.2, notape: true, pad: '4px 20px' });
        S.text("diketuai Dato' Panglima Bukit Gantang", { size: 'label', x: 170, y: 575, w: 850, at: 1, d: 1.6 });
        S.card(numCard(3, '<b>Konvensyen Kebangsaan</b> <span class="red">· Ogos 1954</span>', RED, 42), { anim: 'slideL', x: 60, y: 650, w: 960, at: 2, d: 0.3, notape: true, pad: '4px 20px' });
        S.text('anjuran UMNO &amp; MCA', { size: 'label', x: 170, y: 775, w: 850, at: 2, d: 1.4 });
        S.svg(ballot(D), { x: 60, y: 880, w: 220, at: 2, d: 3.0 });
        S.stamp('PILIHAN RAYA PERSEKUTUAN!', { x: 300, y: 950, w: 720, at: 2, d: 3.6, fs: 44, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'perikatan', bg: 'grid', transition: 'paper',
      lines: [
        'Akhirnya, pada **Oktober 1954**, **MIC menyertai UMNO dan MCA**, membentuk **Parti Perikatan**: kerjasama tiga kaum terbesar!',
        'Logonya **kapal layar**, lambang kesediaan menempuh cabaran ke arah kemerdekaan.',
      ],
      board: { name: 'Parti Perikatan (Oktober 1954)', visual: 'UMNO + MCA + MIC = PARTI PERIKATAN; pil Oktober 1954; kapal layar besar; bintang.', doodle: 'Sepanduk, tanda tambah, kapal layar, bintang.', text: 'Oktober 1954 – MIC sertai UMNO-MCA ➜ Parti Perikatan – kerjasama tiga kaum terbesar · logo kapal layar – sedia menempuh cabaran ke arah kemerdekaan', anim: 'Sepanduk bercantum; kapal layar dilukis; bintang berdenyut.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">OKTOBER 1954</span></div>', { anim: 'pop', x: 40, y: 290, w: 1000, at: 0, d: 0.3 });
        ['UMNO', 'MCA', 'MIC'].forEach((t, i) => S.add(banner(D, t, i === 1 ? GOLD : PAPER), { anim: 'pop', x: 60 + i * 330, y: 380, w: 300, at: 0, d: [2.4, 2.8, 1.4][i] }));
        S.text('= PARTI PERIKATAN', { size: 'h2', x: 60, y: 610, w: 960, align: 'center', at: 0, d: 3.4 });
        S.svg(sailboat(D), { x: 330, y: 720, w: 420, at: 1, d: 0.2 });
        S.add(D.star(), { anim: 'pop', x: 800, y: 760, w: 120, at: 1, d: 1.6, pulse: [{ at: 1, d: 2 }] });
      },
    },
    quizScene('kuiz1', 1, 'Bilakah Parti Perikatan dibentuk?', 'Oktober 1954', ['Februari 1954', 'Ogos 1954', 'Oktober 1954'], 'Jawapannya: Oktober 1954!'),
    quizScene('kuiz2', 2, 'Apakah logo Parti Perikatan?', 'Kapal layar', ['Kapal layar', 'Keris', 'Bintang'], 'Jawapannya: kapal layar! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Ulang Kaji Bab 7**, semua subtopik dalam satu video!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: Ulang Kaji Bab 7', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">ulang kaji!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">Ulang Kaji Bab 7</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
