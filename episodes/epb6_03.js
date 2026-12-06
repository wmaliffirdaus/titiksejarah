// BAB 6 · EPISOD 03 – Subtopik 6.2: Ancaman Komunis di Negara Kita (≈ 3.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 148–151 (+ Nota T4 Bab 6, 6.2).
import { NAVY, GOLD, RED, PAPER, NOW, MALAYA, numCard, quizScene, END } from './b4lib.js';
import { redStar, badge, rubberTree, dredge, train, balai } from './b6lib.js';

export default {
  id: 'b6_03',
  file: '03_Bab6_Subtopik_6.2',
  title: 'Ancaman Komunis di Negara Kita',
  header: { chip: 'BAB 6 • 6.2', sub: 'Ancaman Komunis' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6 (6.2)',
  music: { key: 57, bpm: 100, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Lombong diserang. Landasan kereta api dibom. Balai polis dibakar!', pause: 0.4 },
        'Inilah **ancaman komunis** yang membawa kepada **darurat**!',
      ],
      board: {
        name: 'Hook – ancaman komunis',
        visual: 'Frame pertama lengkap: tajuk "ANCAMAN!"; kapal korek bijih timah, kereta api, balai polis – setiap satu dengan letupan doodle; cop "DARURAT 1948".',
        doodle: 'Kapal korek, kereta api, balai polis, letupan, cop.',
        text: 'Lombong diserang · landasan dibom · balai polis dibakar · DARURAT 1948',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('<span class="red">ANCAMAN!</span>', { size: 'title', x: 40, y: 280, w: 1000, align: 'center', ...NOW, style: 'font-size:120px' });
        S.svg(dredge(D), { ...NOW, x: 50, y: 450, w: 460 });
        S.add(D.burst(), { ...NOW, x: 380, y: 420, w: 140 });
        S.svg(balai(D), { ...NOW, x: 560, y: 450, w: 460 });
        S.add(D.burst(), { ...NOW, x: 900, y: 420, w: 140 });
        S.svg(train(D), { ...NOW, x: 200, y: 760, w: 680 });
        S.add(D.burst(), { ...NOW, x: 760, y: 740, w: 150 });
        S.stamp('DARURAT 1948', { x: 190, y: 1100, w: 700, at: 1, d: 0.4, fs: 90, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 6.2: **Ancaman komunis** di negara kita.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 6.2"; tajuk; letupan doodle.', doodle: 'Letupan.', text: 'SUBTOPIK 6.2 · Ancaman Komunis', anim: 'Tajuk ditulis; letupan pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 6.2</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Ancaman <span class="red">Komunis</span>', { size: 'title', x: 60, y: 400, w: 960, align: 'center', at: 0, dur: 1.0 });
        S.add(D.burst(), { anim: 'pop', x: 440, y: 560, w: 200, at: 0, d: 0.6 });
      },
    },
    {
      id: 'calcutta', bg: 'grid', transition: 'paper',
      lines: [
        'Tahun **1948**, Gerakan Komunis Antarabangsa menganjurkan dua persidangan di **Calcutta**, India:',
        '**Kongres Belia Asia** pada Februari, dan **Persidangan Parti Komunis India** pada Mac. Pengikut komunis digesa **menentang imperialis**.',
        'Lalu PKM memutuskan **perjuangan bersenjata** untuk menubuhkan **Republik Komunis** di Tanah Melayu.',
      ],
      board: { name: 'Persidangan Calcutta 1948', visual: 'Pin "CALCUTTA, INDIA" pada glob; dua kad persidangan bertarikh; anak panah ke kad "PKM: perjuangan bersenjata ➜ Republik Komunis".', doodle: 'Glob, kad, anak panah, bintang merah.', text: 'Calcutta, India 1948 · Kongres Belia Asia (19–25 Feb 1948) · Persidangan Parti Komunis India (Mac 1948) · tentang imperialis · PKM: perjuangan bersenjata ➜ Republik Komunis', anim: 'Glob pop; kad meluncur; anak panah dilukis; kad PKM dicop.' },
      draw(S, { D }) {
        S.add(D.globe(), { anim: 'pop', x: 60, y: 290, w: 200, at: 0, d: 0 });
        S.text('CALCUTTA, <span class="red">INDIA</span> · 1948', { size: 'h2', x: 290, y: 330, w: 760, at: 0, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:42px">Kongres Belia Asia</div><div class="t-body" style="font-size:34px">19–25 Februari 1948</div>', { anim: 'slideR', x: 60, y: 520, w: 470, at: 1, d: 0.05, notape: true });
        S.card('<div class="t-h3" style="font-size:40px">Persidangan Parti Komunis India</div><div class="t-body" style="font-size:34px">Mac 1948</div>', { anim: 'slideR', x: 560, y: 520, w: 460, at: 1, d: 0.5, notape: true });
        S.card('<div class="t-body" style="font-size:40px;text-align:center">Gesaan: <span class="hl">tentang imperialis!</span></div>', { tear: true, anim: 'slideU', x: 140, y: 760, w: 800, at: 1, d: 1.9 });
        S.add(redStar(), { anim: 'pop', x: 60, y: 960, w: 150, at: 2, d: 0.1 });
        S.card('<div class="t-h3" style="font-size:42px">PKM: <span class="red">perjuangan bersenjata</span> ➜ Republik Komunis</div>', { color: 'gold', anim: 'slideL', x: 240, y: 960, w: 780, at: 2, d: 0.3 });
      },
    },
    {
      id: 'siput', transition: 'flip',
      lines: [
        'Pada **16 Jun 1948**, tiga pengurus ladang Eropah dibunuh di **Sungai Siput**, Perak:',
        '**Arthur Walker** dari Ladang Ephil, serta **John Allison** dan pembantunya dari Ladang Phin Soon.',
      ],
      board: { name: 'Pembunuhan di Sungai Siput', visual: 'Pil "16 JUN 1948"; pokok getah; peta pin Sungai Siput; dua tag mangsa dengan ladang.', doodle: 'Pokok getah, peta, pin, tag.', text: '16 Jun 1948 · Sungai Siput, Perak · Arthur Walker (Ladang Ephil) · John Allison & pembantunya (Ladang Phin Soon)', anim: 'Pil pop; pin jatuh; tag pop pada nama.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">16 JUN 1948</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: 0.05 });
        S.svg(rubberTree(D), { x: 80, y: 420, w: 300, at: 0, d: 0.5 });
        const at = S.map({ bounds: MALAYA, w: 380 }, { x: 600, y: 400, w: 400, at: 0, d: 0.5, dur: 0.8 });
        S.pin(at, 101.07, 4.82, '<b>Sungai Siput</b>', { at: 0, d: 1.8, color: RED, fs: 34, left: true });
        S.tag('ARTHUR WALKER', 'Ladang Ephil', { x: 60, y: 900, w: 960, at: 1, d: 0.1 });
        S.tag('JOHN ALLISON + PEMBANTUNYA', 'Ladang Phin Soon', { x: 60, y: 1060, w: 960, at: 1, d: 1.2 });
      },
    },
    {
      id: 'isytihar', bg: 'grid', transition: 'paper', gap: 0.3,
      lines: [
        'Berikutan peristiwa itu, **Sir Edward Gent** mengisytiharkan **darurat** di kawasan tertentu di **Perak** dan **Johor**.',
        '**17 Jun**: diperluas ke seluruh Perak dan Johor.',
        '**18 Jun 1948**: darurat dikuatkuasakan di **seluruh Tanah Melayu**!',
      ],
      board: { name: 'Perisytiharan darurat – 3 hari', visual: 'Tag Sir Edward Gent (ILUSTRASI pegawai British); tiga lencana tarikh 16/17/18 Jun bertangga; peta Semenanjung, pin Perak & Johor, kemudian cop "SELURUH TANAH MELAYU".', doodle: 'Pegawai British, lencana, peta, pin, cop.', text: '16 Jun – Sir Edward Gent: darurat di kawasan tertentu Perak & Johor · 17 Jun – seluruh Perak & Johor · 18 Jun 1948 – seluruh Tanah Melayu', anim: 'Lencana pop mengikut tarikh; pin jatuh; cop dihentak pada "seluruh Tanah Melayu".' },
      draw(S, { D }) {
        S.tag('SIR EDWARD GENT', 'isytihar darurat', { x: 60, y: 300, w: 560, at: 0, d: 0.1 });
        const at = S.map({ bounds: MALAYA, w: 380 }, { x: 640, y: 300, w: 400, at: 0, d: 0.3, dur: 0.8 });
        S.pin(at, 101.1, 4.7, '<b>Perak</b>', { at: 0, d: 1.9, color: RED, fs: 34, left: true });
        S.pin(at, 103.3, 2.0, '<b>Johor</b>', { at: 0, d: 2.3, color: RED, fs: 34, left: true });
        const rows = [['16 JUN', 'Kawasan tertentu Perak &amp; Johor', 0, 0.3, NAVY], ['17 JUN', 'Seluruh Perak &amp; Johor', 1, 0.05, NAVY], ['18 JUN', '<span class="hl">Seluruh Tanah Melayu</span>', 2, 0.05, RED]];
        rows.forEach(([d, t, k, f, c], i) => {
          S.add(badge(d.replace(' ', '<br>'), c, 30), { anim: 'pop', x: 60, y: 470 + i * 170, w: 120, at: k + f });
          S.card(`<div class="t-body" style="font-size:36px">${t}</div>`, { anim: 'slideR', x: 200, y: 480 + i * 170, w: 420, at: k + f, d: 0.15, notape: true, pad: '10px 16px' });
        });
        S.stamp('SELURUH TANAH MELAYU!', { x: 90, y: 1030, w: 900, at: 2, d: 0.9, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'ekonomi', transition: 'slideUp',
      lines: [
        'Matlamat komunis: cetuskan huru-hara supaya rakyat **hilang keyakinan** terhadap British. Tindakan pertama: **melumpuhkan ekonomi**.',
        '**Lombong bijih timah** dan **ladang getah** menjadi sasaran. Dari 1948 hingga 1956, komunis menyerang **80 lombong** di Perak, Selangor dan Negeri Sembilan,',
        'serta merosakkan pokok getah, kilang, rumah asap, kedai, sekolah, dan membunuh pekerja.',
      ],
      board: { name: 'Tindakan 1 – melumpuhkan ekonomi', visual: 'Kad bernombor 1; kapal korek bijih timah + pokok getah; kaunter "80 lombong · 1948–1956"; senarai sasaran.', doodle: 'Kapal korek, pokok getah, pangkah.', text: 'Matlamat: rakyat hilang keyakinan terhadap British · 1 Melumpuhkan ekonomi · lombong bijih timah & ladang getah · 80 lombong diserang (1948–1956) – Perak, Selangor, Negeri Sembilan · pokok getah, kilang, rumah asap, kedai, sekolah · pekerja dibunuh', anim: 'Kad meluncur; ikon pop; nombor 80 pop; senarai muncul.' },
      draw(S, { D }) {
        S.card(numCard(1, '<span class="hl">Melumpuhkan ekonomi</span>', RED, 50), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 1.6 });
        S.svg(dredge(D), { x: 60, y: 500, w: 420, at: 1, d: 0.3 });
        S.svg(rubberTree(D), { x: 500, y: 470, w: 200, at: 1, d: 0.8 });
        S.card('<div class="t-big" style="font-size:96px;text-align:center;color:#C93436">80</div><div class="t-body" style="font-size:32px;text-align:center">lombong diserang<br>1948–1956</div>', { anim: 'pop', x: 730, y: 470, w: 290, at: 1, d: 2.2, color: 'gold' });
        S.text('Perak · Selangor · Negeri Sembilan', { size: 'label', x: 40, y: 830, w: 1000, align: 'center', at: 1, d: 3.6 });
        ['Pokok getah', 'Kilang', 'Rumah asap', 'Kedai', 'Sekolah', 'Pekerja dibunuh'].forEach((t, i) => S.card(`<div class="t-body" style="font-size:34px;text-align:center;white-space:nowrap">${t}</div>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 920 + Math.floor(i / 3) * 110, w: 300, at: 2, d: 0.2 + i * 0.3, notape: true, pad: '6px 6px', color: i === 5 ? 'gold' : '', sfx: i ? false : 'pop' }));
      },
    },
    {
      id: 'infra', bg: 'grid', transition: 'paper',
      lines: [
        'Tindakan kedua: **merosakkan infrastruktur**. Komunis mengebom dan mengalihkan **landasan kereta api**, menembak dan membakar kenderaan,',
        'mensabotaj **telefon, telegraf** dan **paip air**, serta menyerang pekerja awam.',
      ],
      board: { name: 'Tindakan 2 – merosakkan infrastruktur', visual: 'Kad bernombor 2; kereta api di landasan dengan letupan; tiga kad (telefon & telegraf, paip air, pekerja awam).', doodle: 'Kereta api, letupan, kad.', text: '2 Merosakkan infrastruktur · landasan kereta api dibom & dialihkan · kenderaan ditembak & dibakar · telefon, telegraf, paip air disabotaj · pekerja awam diserang', anim: 'Kad meluncur; letupan pop; kad sasaran pop.' },
      draw(S, { D }) {
        S.card(numCard(2, '<span class="hl">Merosakkan infrastruktur</span>', NAVY, 50), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.1 });
        S.svg(train(D), { x: 160, y: 490, w: 760, at: 0, d: 2.0 });
        S.add(D.burst(), { anim: 'pop', x: 760, y: 470, w: 170, at: 0, d: 2.9 });
        S.card('<div class="t-body" style="font-size:38px;text-align:center">Kenderaan ditembak &amp; dibakar</div>', { anim: 'slideU', x: 60, y: 880, w: 960, at: 0, d: 4.3, notape: true, pad: '8px 12px' });
        ['Telefon &amp; telegraf', 'Paip air', 'Pekerja awam'].forEach((t, i) => S.card(`<div class="t-h3" style="font-size:${i ? 36 : 28}px;text-align:center;white-space:nowrap">${t}</div>`, { anim: 'pop', x: 60 + i * 330, y: 1020, w: 300, at: 1, d: 0.3 + i * 0.7, notape: true, pad: '12px 6px', sfx: i ? false : 'pop' }));
      },
    },
    {
      id: 'rakyat', transition: 'flip',
      lines: [
        'Tindakan ketiga: **mengancam keselamatan rakyat**. Penduduk yang enggan bekerjasama diugut, diculik, dan dibunuh.',
        'Contohnya, pada **5 Julai 1949**, bom tangan dicampak di **Sheum Circus, Kampar**. 46 orang cedera parah, dan 4 orang mati.',
        'Dari 1948 hingga 1960, **2473 orang awam terbunuh**.',
      ],
      board: { name: 'Tindakan 3 – mengancam keselamatan rakyat', visual: 'Kad bernombor 3; watak penduduk sedih (ILUSTRASI); kad koyak "Sheum Circus, Kampar · 5 Julai 1949 · 46 cedera parah, 4 mati"; kaunter besar "2473 terbunuh".', doodle: 'Watak, letupan, kad koyak, kaunter.', text: '3 Mengancam keselamatan rakyat · ugut, culik, bunuh penduduk yang enggan bekerjasama · Sheum Circus, Kampar, 5 Julai 1949: 46 cedera parah, 4 mati · 1948–1960: 2473 orang awam terbunuh, 1385 tercedera, 810 hilang', anim: 'Kad meluncur; watak pop; kad koyak naik; nombor pop.' },
      draw(S, { D }) {
        S.card(numCard(3, '<span class="hl">Mengancam keselamatan rakyat</span>', RED, 46), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.1 });
        S.illus({ x: 870, y: 470, at: 0, d: 1.5 });
        [[D.petani({ mood: 'sad' }), 140], [D.wanita({ mood: 'sad' }), 420], [D.pedagang({ mood: 'sad' }), 700]].forEach(([sv, x], i) => S.svg(sv, { x, y: 470, w: 170, at: 0, d: 1.6 + i * 0.4, dur: 0.6, sfx: i ? false : 'pop' }));
        S.card('<div class="t-h3" style="font-size:42px;text-align:center">Sheum Circus, Kampar · <span class="red">5 Julai 1949</span></div><div class="t-body" style="font-size:38px;text-align:center">46 cedera parah · 4 mati</div>', { tear: true, anim: 'slideU', x: 60, y: 780, w: 960, at: 1, d: 0.4 });
        S.add(D.burst(), { anim: 'pop', x: 900, y: 740, w: 130, at: 1, d: 1.6 });
        S.card('<div class="t-big" style="font-size:90px;text-align:center;color:#C93436">2473</div><div class="t-body" style="font-size:34px;text-align:center">orang awam terbunuh (1948–1960)</div>', { anim: 'pop', x: 200, y: 1010, w: 680, at: 2, d: 0.3, color: 'gold' });
      },
    },
    {
      id: 'keselamatan', bg: 'grid', transition: 'paper',
      lines: [
        'Tindakan keempat: **mengancam pasukan keselamatan**. Komunis menyerang **balai polis**, untuk menunjukkan kerajaan tidak mampu melindungi rakyat.',
        'Contohnya, **Balai Polis Bukit Kepong**, Johor, diserang pada **22 Februari 1950**.',
        'Pada **6 Oktober 1951**, Pesuruhjaya Tinggi British, **Sir Henry Gurney**, dibunuh dalam serang hendap dalam perjalanan ke **Bukit Fraser**!',
      ],
      board: { name: 'Tindakan 4 – mengancam pasukan keselamatan', visual: 'Kad bernombor 4; balai polis "BUKIT KEPONG" dengan api; polis doodle (ILUSTRASI); kad koyak Sir Henry Gurney – 6 Okt 1951 – Bukit Fraser.', doodle: 'Balai polis, letupan, polis, kad koyak.', text: '4 Mengancam pasukan keselamatan · serang balai polis · tunjuk kerajaan tak mampu lindungi rakyat · Bukit Kepong, Johor – 22 Feb 1950 · Sir Henry Gurney dibunuh – 6 Okt 1951 – Jalan Kuala Kubu Bharu ke Bukit Fraser', anim: 'Kad meluncur; balai pop; letupan; kad Gurney naik dengan cop.' },
      draw(S, { D }) {
        S.card(numCard(4, '<span class="hl">Mengancam pasukan keselamatan</span>', NAVY, 46), { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: 0.1 });
        S.svg(balai(D, 'BUKIT KEPONG'), { x: 60, y: 480, w: 470, at: 1, d: 0.2 });
        S.add(D.burst(), { anim: 'pop', x: 420, y: 450, w: 140, at: 1, d: 0.9 });
        S.card('<div class="t-h3" style="font-size:40px;text-align:center">Bukit Kepong, Johor</div><div class="t-body" style="font-size:38px;text-align:center;color:#C93436">22 Februari 1950</div>', { anim: 'slideL', x: 580, y: 520, w: 440, at: 1, d: 1.2, notape: true });
        S.card('<div class="t-h3" style="font-size:42px;text-align:center">Sir Henry Gurney <span class="red">dibunuh</span></div><div class="t-body" style="font-size:36px;text-align:center">6 Oktober 1951 · serang hendap ke Bukit Fraser</div>', { tear: true, anim: 'slideU', x: 60, y: 870, w: 960, at: 2, d: 0.3 });
        S.stamp('PESURUHJAYA TINGGI BRITISH!', { x: 90, y: 1110, w: 900, at: 2, d: 1.4, fs: 52, style: 'text-align:center;white-space:nowrap' });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah yang mengisytiharkan darurat pada 1948?', 'Sir Edward Gent', ['Sir Henry Gurney', 'Sir Edward Gent', 'Sir Gerald Templer'], 'Jawapannya: Sir Edward Gent!'),
    quizScene('kuiz2', 2, 'Bilakah darurat dikuatkuasakan di seluruh Tanah Melayu?', '18 Jun 1948', ['16 Jun 1948', '17 Jun 1948', '18 Jun 1948'], 'Jawapannya: 18 Jun 1948! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: bagaimana kerajaan dan rakyat **menangani** ancaman komunis?'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: 6.3 Usaha Menangani Ancaman Komunis', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">6.3 Usaha Menangani Ancaman</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
