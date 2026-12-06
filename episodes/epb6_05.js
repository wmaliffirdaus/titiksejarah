// BAB 6 · EPISOD 05 – Subtopik 6.4: Kesan Zaman Darurat terhadap Negara Kita (≈ 3.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 161–163 (+ Nota T4 Bab 6, 6.4).
import { NAVY, GOLD, RED, PAPER, NOW, numCard, banner, quizScene, END } from './b4lib.js';
import { kampungBaru, badge, wire, icCard } from './b6lib.js';

export default {
  id: 'b6_05',
  file: '05_Bab6_Subtopik_6.4',
  title: 'Kesan Zaman Darurat terhadap Negara Kita',
  header: { chip: 'BAB 6 • 6.4', sub: 'Kesan Darurat' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6 (6.4)',
  music: { key: 57, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'Sehingga **300 ribu dolar sehari**… selama **12 tahun**!', pause: 0.4 },
        'Apakah **harga sebenar** zaman darurat kepada negara kita?',
      ],
      board: {
        name: 'Hook – harga darurat',
        visual: 'Frame pertama lengkap: tajuk "$300 RIBU SEHARI"; timbunan syiling; jam pasir 1948 ➜ 1960; tanda soal; cop "12 TAHUN".',
        doodle: 'Syiling, lencana tarikh, anak panah, tanda soal, cop.',
        text: '$250–300 ribu sehari · 1948 ➜ 1960 · 12 tahun',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka.',
      },
      draw(S, { D }) {
        S.text('<span class="red">$300 RIBU</span><br>SEHARI!', { size: 'title', x: 40, y: 270, w: 1000, align: 'center', ...NOW, style: 'font-size:110px' });
        S.add(D.coins(), { ...NOW, x: 80, y: 600, w: 330 });
        S.add(badge('1948', NAVY, 40), { ...NOW, x: 500, y: 640, w: 120 });
        S.add(D.arrow(10, 60, 170, 60, { w: 180, h: 120, color: RED, sw: 10 }), { ...NOW, x: 630, y: 640, w: 150 });
        S.add(badge('1960', RED, 40), { ...NOW, x: 800, y: 640, w: 120 });
        S.add(D.question(), { ...NOW, x: 680, y: 830, w: 100 });
        S.stamp('12 TAHUN DARURAT', { x: 190, y: 1060, w: 700, at: 1, d: 0.4, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 6.4: **Kesan zaman darurat** terhadap negara kita, dari aspek **politik** dan **sosioekonomi**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 6.4"; tajuk; dua kad aspek (Politik, Sosioekonomi).', doodle: 'Kad.', text: 'SUBTOPIK 6.4 · Kesan Zaman Darurat · Politik · Sosioekonomi', anim: 'Tajuk ditulis; kad aspek pop.' },
      draw(S) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 6.4</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Kesan Zaman <span class="red">Darurat</span>', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:84px' });
        S.card('<div class="t-h3" style="text-align:center">POLITIK</div>', { anim: 'pop', x: 110, y: 600, w: 400, at: 0, d: 2.2, color: 'gold' });
        S.card('<div class="t-h3" style="text-align:center;font-size:40px">SOSIOEKONOMI</div>', { anim: 'pop', x: 570, y: 600, w: 400, at: 0, d: 2.8 });
      },
    },
    {
      id: 'warga', bg: 'grid', transition: 'paper',
      lines: [
        'Aspek politik. Kesan pertama: **jumlah warganegara meningkat**.',
        'Pada 1952, syarat kewarganegaraan dilonggarkan. Kira-kira **1.2 juta orang Cina** dan **180 ribu orang India** menjadi warganegara.',
        'Ini menunjukkan **pengorbanan orang Melayu** demi perpaduan rakyat.',
      ],
      board: { name: 'Politik 1 – warganegara bertambah', visual: 'Pil POLITIK; kad bernombor 1; kad pengenalan doodle; dua kaunter 1.2 juta & 180 ribu; kad koyak "pengorbanan orang Melayu demi perpaduan".', doodle: 'Kad pengenalan, kaunter, hati.', text: 'POLITIK 1 · peningkatan jumlah warganegara · 1952 syarat dilonggarkan · ~1.2 juta orang Cina · 180 ribu orang India · pengorbanan orang Melayu demi perpaduan', anim: 'Kad meluncur; angka pop; kad koyak naik.' },
      draw(S, { D }) {
        S.add('<span class="pill" style="font-size:30px">POLITIK</span>', { anim: 'pop', x: 60, y: 290, w: 260, at: 0, d: -0.3 });
        S.card(numCard(1, '<span class="hl">Warganegara meningkat</span>', RED, 48), { anim: 'slideL', x: 60, y: 370, w: 960, at: 0, d: 0.3 });
        S.svg(icCard(D), { x: 60, y: 580, w: 300, at: 1, d: 0.2 });
        S.card('<div class="t-big" style="font-size:70px;text-align:center;color:#172C63">1.2 juta</div><div class="t-body" style="font-size:30px;text-align:center">orang Cina</div>', { anim: 'pop', x: 390, y: 570, w: 300, at: 1, d: 2.4 });
        S.card('<div class="t-big" style="font-size:70px;text-align:center;color:#172C63">180 ribu</div><div class="t-body" style="font-size:30px;text-align:center">orang India</div>', { anim: 'pop', x: 720, y: 570, w: 300, at: 1, d: 3.6 });
        S.card('<div class="t-body" style="font-size:42px;text-align:center"><span class="hl">Pengorbanan orang Melayu</span> demi perpaduan</div>', { tear: true, anim: 'slideU', x: 60, y: 870, w: 960, at: 2, d: 0.2 });
        S.add(D.heart(), { anim: 'pop', x: 470, y: 1090, w: 130, at: 2, d: 1.6 });
      },
    },
    {
      id: 'mca', transition: 'flip',
      lines: [
        'Kesan kedua: **penubuhan MCA**. **Tan Cheng Lock** menubuhkan Malayan Chinese Association di Kuala Lumpur, pada **27 Februari 1949**.',
        'MCA membuktikan bahawa **bukan semua orang Cina menyokong komunis**.',
        'MCA membantu menempatkan **500 ribu** penduduk di Kampung Baru, dan mengutip **$2.5 juta** melalui loteri kebajikan.',
      ],
      board: { name: 'Politik 2 – penubuhan MCA', visual: 'Sepanduk "MCA"; tag Tan Cheng Lock; pil 27 Feb 1949; kad "bukan semua orang Cina menyokong komunis"; Kampung Baru + kaunter 500 ribu & $2.5 juta.', doodle: 'Sepanduk, tag, Kampung Baru, kaunter.', text: 'POLITIK 2 · MCA (Malayan Chinese Association) – Tan Cheng Lock – Kuala Lumpur – 27 Feb 1949 · bukan semua orang Cina menyokong komunis · 250 ribu ahli (Feb 1953) · 500 ribu penduduk ke Kampung Baru · loteri kebajikan $2.5 juta', anim: 'Sepanduk pop; tag pop; kaunter pop.' },
      draw(S, { D }) {
        S.add(banner(D, 'MCA', GOLD), { anim: 'pop', x: 60, y: 280, w: 380, at: 0, d: 0.3 });
        S.text('Malayan Chinese Association', { size: 'label', x: 470, y: 320, w: 560, at: 0, d: 0.5 });
        S.tag('TAN CHENG LOCK', 'pengasas', { x: 470, y: 390, w: 550, at: 0, d: 1.6 });
        S.add('<div style="text-align:center"><span class="pill" style="font-size:30px">27 FEB 1949 · KUALA LUMPUR</span></div>', { anim: 'pop', x: 60, y: 560, w: 960, at: 0, d: 4.0 });
        S.card('<div class="t-body" style="font-size:40px;text-align:center"><span class="hl">Bukan semua</span> orang Cina menyokong komunis</div>', { tear: true, anim: 'slideU', x: 60, y: 650, w: 960, at: 1, d: 0.2 });
        S.svg(kampungBaru(D), { x: 60, y: 890, w: 380, at: 2, d: 0.3 });
        S.card('<div class="t-big" style="font-size:64px;text-align:center;color:#C93436">500 ribu</div><div class="t-body" style="font-size:28px;text-align:center">ke Kampung Baru</div>', { anim: 'pop', x: 470, y: 880, w: 270, at: 2, d: 1.2, color: 'gold', notape: true });
        S.card('<div class="t-big" style="font-size:64px;text-align:center;color:#172C63">$2.5 juta</div><div class="t-body" style="font-size:28px;text-align:center">loteri kebajikan</div>', { anim: 'pop', x: 760, y: 880, w: 260, at: 2, d: 3.0, notape: true });
      },
    },
    {
      id: 'merdeka', bg: 'grid', transition: 'paper',
      lines: [
        'Kesan ketiga: **mempercepat kemerdekaan**. British sedar darurat tidak boleh ditamatkan dengan **ketenteraan semata-mata**.',
        'CLC menyedarkan pemimpin kaum tentang kepentingan bersama, lalu lahirlah **Parti Perikatan**: UMNO, MCA dan MIC.',
        'Kemenangan Perikatan dalam **Pilihan Raya Umum 1955** meyakinkan British. Apabila negara merdeka, PKM **tiada lagi alasan** untuk berjuang!',
      ],
      board: { name: 'Politik 3 – mempercepat kemerdekaan', visual: 'Kad bernombor 3; kad "ketenteraan sahaja ✗"; CLC ➜ tiga sepanduk UMNO + MCA + MIC = Parti Perikatan; peti undi PRU 1955; cop "PKM HILANG ALASAN".', doodle: 'Sepanduk, pangkah, skrol undi, bintang, cop.', text: 'POLITIK 3 · mempercepat kemerdekaan · British: ketenteraan sahaja tidak cukup · CLC ➜ Parti Perikatan (UMNO–MCA–MIC) · menang PRU 1955 · merdeka ➜ PKM tiada alasan berjuang', anim: 'Kad meluncur; pangkah; sepanduk pop; cop dihentak.' },
      draw(S, { D }) {
        S.card(numCard(3, '<span class="hl">Mempercepat kemerdekaan</span>', NAVY, 48), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.3 });
        S.card('<div class="t-body" style="font-size:38px">Ketenteraan <b>semata-mata</b> tidak cukup</div>', { anim: 'slideR', x: 60, y: 470, w: 800, at: 0, d: 3.0, notape: true, pad: '8px 18px' });
        S.add(D.cross(), { anim: 'stamp', x: 880, y: 450, w: 110, at: 0, d: 4.2 });
        S.card('<div class="t-h3" style="font-size:40px;text-align:center">CLC</div>', { anim: 'pop', x: 60, y: 610, w: 180, at: 1, d: 0, notape: true });
        S.arrow(250, 660, 330, 660, { at: 1, d: 0.3, color: RED });
        ['UMNO', 'MCA', 'MIC'].forEach((t, i) => S.add(banner(D, t, i === 1 ? GOLD : PAPER), { anim: 'pop', x: 350 + i * 230, y: 580, w: 210, at: 1, d: 2.6 + i * 0.3 }));
        S.text('= PARTI PERIKATAN', { size: 'h3', x: 350, y: 740, w: 670, align: 'center', at: 1, d: 3.5 });
        S.svg(D.scroll('PRU 1955', { ts: 30 }), { x: 60, y: 850, w: 260, at: 2, d: 0.3 });
        S.add(D.star(), { anim: 'pop', x: 330, y: 870, w: 110, at: 2, d: 1.2, pulse: [{ at: 2, d: 1.5 }] });
        S.stamp('PKM HILANG ALASAN!', { x: 450, y: 920, w: 570, at: 2, d: 3.8, fs: 42, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'kos', transition: 'slideUp',
      lines: [
        'Aspek sosioekonomi. Kesan pertama: **kos perbelanjaan meningkat**.',
        'Kos darurat ialah **$250 ribu hingga $300 ribu sehari**, iaitu lebih **$10 juta sebulan**!',
        'Dari 1950 hingga 1953, lebih **$7 juta** dibelanjakan untuk Kampung Baru.',
      ],
      board: { name: 'Sosioekonomi 1 – kos perbelanjaan', visual: 'Pil SOSIOEKONOMI; kad bernombor 1; syiling; tiga kaunter: sehari, sebulan, Kampung Baru.', doodle: 'Syiling, kaunter.', text: 'SOSIOEKONOMI 1 · kos perbelanjaan meningkat · $250–300 ribu sehari · >$10 juta sebulan ($120 juta setahun) · >$7 juta untuk Kampung Baru (1950–1953)', anim: 'Kad meluncur; kaunter pop mengikut narasi.' },
      draw(S, { D }) {
        S.add('<span class="pill" style="font-size:30px">SOSIOEKONOMI</span>', { anim: 'pop', x: 60, y: 290, w: 360, at: 0, d: -0.3 });
        S.card(numCard(1, '<span class="hl">Kos perbelanjaan</span> meningkat', RED, 48), { anim: 'slideL', x: 60, y: 370, w: 960, at: 0, d: 0.5 });
        S.add(D.coins(), { anim: 'pop', x: 780, y: 560, w: 220, at: 1, d: 0.2 });
        S.card('<div class="t-big" style="font-size:60px;color:#C93436">$250–300 ribu</div><div class="t-body" style="font-size:32px">sehari</div>', { anim: 'pop', x: 60, y: 570, w: 680, at: 1, d: 0.6, color: 'gold', notape: true });
        S.card('<div class="t-big" style="font-size:60px;color:#172C63">&gt; $10 juta</div><div class="t-body" style="font-size:32px">sebulan</div>', { anim: 'pop', x: 60, y: 780, w: 680, at: 1, d: 3.0, notape: true });
        S.svg(kampungBaru(D), { x: 60, y: 990, w: 360, at: 2, d: 0.2 });
        S.card('<div class="t-big" style="font-size:60px;color:#172C63">&gt; $7 juta</div><div class="t-body" style="font-size:30px">Kampung Baru (1950–1953)</div>', { anim: 'pop', x: 450, y: 990, w: 570, at: 2, d: 1.6, notape: true });
      },
    },
    {
      id: 'derita', bg: 'grid', transition: 'paper',
      lines: [
        'Kesan kedua: **penderitaan rakyat**. Ekonomi terjejas, dan harga barang **melambung tinggi**.',
        'Peniaga dan pelombong **diperas ugut** oleh komunis. Pergerakan rakyat pula dihadkan.',
        'Catuan makanan menyebabkan rakyat bergantung pada **ubi kayu, keledek dan jagung**.',
      ],
      board: { name: 'Sosioekonomi 2 – penderitaan rakyat', visual: 'Kad bernombor 2; anak panah harga naik; watak peniaga sedih (ILUSTRASI); kawat berduri; tiga kad makanan (ubi kayu, keledek, jagung).', doodle: 'Anak panah, watak, kawat, kad.', text: 'SOSIOEKONOMI 2 · penderitaan rakyat · ekonomi terjejas, harga barang naik · peniaga & pelombong diperas ugut · pergerakan dihadkan · catuan makanan ➜ ubi kayu, keledek, jagung', anim: 'Kad meluncur; anak panah naik; watak pop; makanan pop.' },
      draw(S, { D }) {
        S.card(numCard(2, '<span class="hl">Penderitaan rakyat</span>', NAVY, 48), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.2 });
        S.text('Harga barang', { size: 'h3', x: 60, y: 490, w: 400, at: 0, d: 2.4 });
        S.arrow(420, 600, 560, 470, { at: 0, d: 2.7, color: RED });
        S.illus({ x: 870, y: 470, at: 1, d: 0 });
        S.svg(D.pedagang({ mood: 'sad' }), { x: 640, y: 470, w: 170, at: 1, d: 0.3 });
        S.card('<div class="t-body" style="font-size:36px">Peniaga &amp; pelombong <span class="red">diperas ugut</span></div>', { anim: 'slideR', x: 60, y: 640, w: 560, at: 1, d: 0.6, notape: true, pad: '8px 16px' });
        S.svg(wire(D, 960), { x: 60, y: 830, w: 960, at: 1, d: 2.6, dur: 0.8 });
        ['Ubi kayu', 'Keledek', 'Jagung'].forEach((t, i) => S.card(`<div class="t-h3" style="font-size:40px;text-align:center">${t}</div>`, { anim: 'pop', x: 60 + i * 330, y: 960, w: 300, at: 2, d: 1.8 + i * 0.5, color: i === 1 ? 'gold' : '', notape: true, sfx: 'pop' }));
      },
    },
    {
      id: 'kaum', transition: 'flip',
      lines: [
        'Kesan ketiga: **hubungan kaum renggang**. Kampung Baru didominasi kaum tertentu, dan berkembang menjadi bandar,',
        'manakala orang Melayu di kampung **serba kekurangan**. Kawalan ketat juga **menghadkan interaksi** antara kaum.',
      ],
      board: { name: 'Sosioekonomi 3 – hubungan kaum renggang', visual: 'Kad bernombor 3; Kampung Baru ➜ "bandar" di kiri, rumah kampung Melayu di kanan, garisan putus di tengah.', doodle: 'Kampung Baru, rumah, garis putus.', text: 'SOSIOEKONOMI 3 · hubungan kaum renggang · Kampung Baru didominasi kaum tertentu & menjadi bandar · kampung Melayu serba kekurangan · kawalan ketat hadkan interaksi kaum', anim: 'Kad meluncur; dua sisi pop; garis putus dilukis.' },
      draw(S, { D }) {
        S.card(numCard(3, 'Hubungan kaum <span class="hl">renggang</span>', RED, 48), { anim: 'slideL', x: 60, y: 290, w: 960, at: 0, d: 0.2 });
        S.svg(kampungBaru(D), { x: 60, y: 500, w: 420, at: 0, d: 1.8 });
        S.text('Kampung Baru ➜ bandar', { size: 'label', x: 40, y: 720, w: 460, align: 'center', at: 0, d: 3.4 });
        S.svg(D.rakyat({ mood: 'sad' }), { x: 700, y: 480, w: 200, at: 1, d: 0.2 });
        S.text('Kampung Melayu: serba kekurangan', { size: 'label', x: 560, y: 830, w: 480, align: 'center', at: 1, d: 0.4 });
        S.add('<svg viewBox="0 0 40 600"><path d="M20 0 V600" stroke="#C93436" stroke-width="8" stroke-dasharray="20 18"/></svg>', { anim: 'wipeD', x: 520, y: 480, w: 40, at: 1, d: 1.6, sfx: false });
        S.stamp('INTERAKSI KAUM TERHAD', { x: 140, y: 1000, w: 800, at: 1, d: 2.6, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tamat', bg: 'grid', transition: 'paper',
      lines: [
        'Akhirnya, darurat **ditamatkan** pada **31 Julai 1960**, selepas **12 tahun**.',
        'Tunku Abdul Rahman menandatangani penamatan Ordinan Peraturan-Peraturan Darurat 1948.',
      ],
      board: { name: 'Penamatan darurat', visual: 'Kad kalendar besar "31 JULAI 1960"; lencana 12 tahun; tag Tunku Abdul Rahman; skrol "Ordinan Darurat 1948" dengan tanda semak; bintang.', doodle: 'Kalendar, lencana, skrol, bintang.', text: 'Darurat ditamatkan – 31 Julai 1960 – selepas 12 tahun · Tunku Abdul Rahman menandatangani penamatan Ordinan Peraturan-Peraturan Darurat 1948', anim: 'Kalendar pop; lencana pop; tag & skrol muncul.' },
      draw(S, { D }) {
        S.text('Darurat <span class="red">TAMAT!</span>', { size: 'title', x: 60, y: 290, w: 960, align: 'center', at: 0, d: -0.2 });
        S.card('<div class="t-label red" style="text-align:center">DITAMATKAN</div><div class="t-big" style="font-size:80px;text-align:center">31 JULAI 1960</div>', { anim: 'pop', x: 120, y: 450, w: 840, at: 0, d: 0.8, color: 'gold' });
        S.add(badge('12<br>tahun', RED, 34), { anim: 'pop', x: 900, y: 360, w: 120, at: 0, d: 2.6 });
        S.tag('TUNKU ABDUL RAHMAN', 'tandatangani penamatan', { x: 60, y: 760, w: 960, at: 1, d: 0.1 });
        S.svg(D.scroll('ORDINAN DARURAT 1948', { ts: 22 }), { x: 340, y: 900, w: 400, at: 1, d: 1.4 });
        S.add(D.check(), { anim: 'pop', x: 760, y: 950, w: 120, at: 1, d: 3.0 });
      },
    },
    quizScene('kuiz1', 1, 'Siapakah yang menubuhkan MCA pada 1949?', 'Tan Cheng Lock', ['Tunku Abdul Rahman', 'Tan Cheng Lock', 'David Marshall'], 'Jawapannya: Tan Cheng Lock!'),
    quizScene('kuiz2', 2, 'Bilakah darurat ditamatkan?', '31 Julai 1960', ['31 Ogos 1957', '28 Disember 1955', '31 Julai 1960'], 'Jawapannya: 31 Julai 1960! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Ulang Kaji Bab 6**, semua subtopik dalam satu video!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: Ulang Kaji Bab 6', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">ulang kaji!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">Ulang Kaji Bab 6</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
