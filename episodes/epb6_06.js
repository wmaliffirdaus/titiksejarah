// BAB 6 · EPISOD 06 – Ulang Kaji Bab 6: Ancaman Komunis dan Perisytiharan Darurat (≈ 3 min)
// Chapter 1 series template (episodes/ep06.js). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 144–163 (incl. "Imbas Kembali", ms. 164).
import { NAVY, GOLD, RED, PAPER, NOW, END } from './b4lib.js';

function quiz(S, D, n, q, a, opts) {
  S.add(`<span class="pill" style="font-size:36px">SOALAN ${n}/3</span>`, { anim: 'pop', x: 60, y: 300, w: 400, at: 0, d: -0.3 });
  S.card(`<div class="t-h3" style="font-size:52px">${q}</div>`, { tear: true, anim: 'slideU', x: 60, y: 390, w: 960, at: 0, d: 0.1 });
  opts.forEach((o, i) => S.card(`<div class="t-body" style="font-size:42px"><b>${'ABC'[i]}.</b> ${o}</div>`, { anim: 'slideR', x: 100, y: 680 + i * 130, w: 880, at: 0, d: 1.2 + i * 0.3, pad: '10px 22px', notape: true, sfx: 'swish' }));
  ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:130px;height:130px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:76px;color:#172C63">${c}</div>`, { anim: 'pop', x: 860, y: 260, w: 130, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
  const ai = opts.indexOf(a);
  S.add(D.check(), { anim: 'pop', x: 900, y: 690 + ai * 130, w: 80, at: 1, sfx: 'ding' });
  S.stamp(`JAWAPAN: ${a}`, { x: 40, y: 1100, w: 1000, at: 1, d: 0.1, fs: Math.min(44, Math.floor(1450 / (a.length + 9))), rot: -2, style: 'text-align:center;white-space:nowrap' });
}
// one summary page per subtopic: pill + title + 2–3 key cards revealed on cue
function summary(S, n, title, cards) {
  S.add(`<span class="pill">${n}</span>`, { anim: 'pop', x: 60, y: 295, w: 200, at: 0, d: -0.3 });
  S.text(title, { size: 'h3', x: 200, y: 300, w: 820, at: 0, d: -0.1 });
  cards.forEach(([html, at, color], i) => S.card(`<div class="t-body" style="font-size:44px;line-height:1.3">${html}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: 430 + i * 260, w: 960, at, color: color || '', rot: i % 2 ? 1 : -1, pad: '20px 26px' }));
}

export default {
  id: 'b6_06',
  file: '06_Bab6_Ulang_Kaji',
  title: 'Ancaman Komunis dan Perisytiharan Darurat – Apa Yang Kita Perlu Ingat?',
  header: { chip: 'BAB 6 • ULANG KAJI', sub: 'Wajib Ingat!' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 6',
  music: { key: 64, bpm: 104, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [{ text: 'Ada ujian Sejarah? Jom ulang kaji **seluruh Bab 6** dalam satu video!', pause: 0.3 }],
      board: { name: 'Hook – ulang kaji pantas', visual: 'Frame pertama lengkap: tajuk "Ujian Sejarah?", jam loceng & buku "BAB 6"; cop "ULANG KAJI BAB 6".', doodle: 'Jam loceng, buku, cop.', text: '"Ujian Sejarah?" · ULANG KAJI BAB 6', anim: 'Jam berdenyut; cop dihentak.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('Ujian <span class="red">Sejarah</span>?', { size: 'title', x: 60, y: 300, w: 960, align: 'center', ...NOW });
        S.add(`<svg viewBox="0 0 240 260"><circle cx="120" cy="140" r="96" fill="#FFFDF7" stroke="${NAVY}" stroke-width="8"/><circle cx="50" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><circle cx="190" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><path d="M120 140 V80 M120 140 L160 160" stroke="${NAVY}" stroke-width="9" stroke-linecap="round"/><path d="M60 240 L80 215 M180 240 L160 215" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/></svg>`, { ...NOW, x: 130, y: 470, w: 300, pulse: [{ at: 0, d: 1.1 }] });
        S.add(D.book('BAB 6', RED, { size: 40, y: 145 }), { ...NOW, x: 600, y: 470, w: 300 });
        S.stamp('ULANG KAJI BAB 6', { x: 140, y: 920, w: 800, at: 0, d: 2.2, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.text('Ancaman Komunis &amp; Darurat', { size: 'h3', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 2.8 });
      },
    },
    {
      id: 's61', transition: 'wipe',
      lines: ['Enam titik satu: pengaruh komunis masuk dari **China** dan **Indonesia**. **PKM** ditubuhkan pada **30 April 1930** di **Kuala Pilah**, dan menyusup ke dalam kesatuan sekerja.'],
      board: { name: 'Ringkasan 6.1', visual: 'Pil 6.1; dua kad.', doodle: 'Kad.', text: '6.1 · dari China (KMT, Main School, PKN) & Indonesia (Tan Malaka, Alimin, PKI) · PKM 30 April 1930, Kuala Pilah · susup kesatuan sekerja', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '6.1', 'Kemasukan Pengaruh Komunis', [
          ['Dari <b>China</b> (KMT · Main School · PKN) &amp; <b>Indonesia</b> (Tan Malaka · Alimin · PKI)', 0.1],
          ['<span class="hl">PKM</span> · <span class="tw red" style="font-size:28px">30 APRIL 1930</span> · <b>Kuala Pilah</b><br>susup kesatuan sekerja', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's62', bg: 'grid', transition: 'paper',
      lines: ['Enam titik dua: **16 Jun 1948**, pembunuhan di **Sungai Siput**. **Sir Edward Gent** mengisytiharkan darurat. Komunis melumpuhkan ekonomi, merosakkan infrastruktur, dan mengancam rakyat serta pasukan keselamatan.'],
      board: { name: 'Ringkasan 6.2', visual: 'Pil 6.2; dua kad.', doodle: 'Kad.', text: '6.2 · 16 Jun 1948 Sungai Siput · Sir Edward Gent isytihar darurat (18 Jun seluruh Tanah Melayu) · 4 tindakan: ekonomi, infrastruktur, rakyat, pasukan keselamatan', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '6.2', 'Ancaman Komunis', [
          ['<span class="tw red" style="font-size:28px">16 JUN 1948</span> Sungai Siput ➜ <span class="hl">Sir Edward Gent</span> isytihar darurat', 0.1],
          ['<b>4 tindakan:</b> lumpuhkan ekonomi · rosakkan infrastruktur · ancam rakyat · ancam pasukan keselamatan', 0.55, 'gold'],
        ]);
      },
    },
    {
      id: 's63', transition: 'flip',
      lines: ['Enam titik tiga: sembilan usaha. Undang-Undang Darurat, pasukan keselamatan, **kad pengenalan**, **Rancangan Briggs**, pengampunan, Kempen Bulan Rakyat, perintah berkurung, **perang saraf**, dan **Rundingan Baling**.'],
      board: { name: 'Ringkasan 6.3', visual: 'Pil 6.3; kad sembilan usaha bernombor.', doodle: 'Kad.', text: '6.3 · 9 usaha: Undang-Undang Darurat · pasukan keselamatan · kad pengenalan · Rancangan Briggs · pengampunan · Kempen Bulan Rakyat · perintah berkurung · perang saraf · Rundingan Baling', anim: 'Item muncul mengikut narasi.' },
      draw(S) {
        S.add('<span class="pill">6.3</span>', { anim: 'pop', x: 60, y: 295, w: 200, at: 0, d: -0.3 });
        S.text('9 Usaha Menangani', { size: 'h3', x: 200, y: 300, w: 820, at: 0, d: -0.1 });
        const it = ['Undang-Undang Darurat', 'Pasukan keselamatan', '<span class="hl">Kad pengenalan</span>', '<span class="hl">Rancangan Briggs</span>', 'Tawaran pengampunan', 'Kempen Bulan Rakyat', 'Perintah berkurung', '<span class="hl">Perang saraf</span>', '<span class="hl">Rundingan Baling</span>'];
        it.forEach((t, i) => S.card(`<div class="t-body" style="font-size:36px;white-space:nowrap"><b style="color:#C93436">${i + 1}</b> ${t}</div>`, { anim: 'slideR', x: 60 + (i % 2) * 490, y: 410 + Math.floor(i / 2) * 120, w: 470, at: 0, d: 1.2 + i * 1.05, notape: true, pad: '8px 14px', sfx: i % 3 ? false : 'swish' }));
      },
    },
    {
      id: 's64', bg: 'grid', transition: 'paper',
      lines: ['Enam titik empat: kesan politik, warganegara bertambah, **MCA** ditubuhkan, dan kemerdekaan dipercepat. Kesan sosioekonomi: kos tinggi, rakyat menderita, dan hubungan kaum renggang. Darurat tamat pada **31 Julai 1960**.'],
      board: { name: 'Ringkasan 6.4', visual: 'Pil 6.4; dua kad kesan + cop tarikh tamat.', doodle: 'Kad, cop.', text: '6.4 · Politik: warganegara bertambah, MCA (27 Feb 1949), mempercepat kemerdekaan · Sosioekonomi: kos tinggi, penderitaan rakyat, hubungan kaum renggang · tamat 31 Julai 1960', anim: 'Kad meluncur; cop dihentak.' },
      draw(S) {
        summary(S, '6.4', 'Kesan Zaman Darurat', [
          ['<b>Politik:</b> warganegara bertambah · <span class="hl">MCA</span> · kemerdekaan dipercepat', 0.1],
          ['<b>Sosioekonomi:</b> kos tinggi · rakyat menderita · hubungan kaum renggang', 0.55, 'gold'],
        ]);
        S.stamp('TAMAT: 31 JULAI 1960', { x: 140, y: 1000, w: 800, at: 0, d: 13.2, fs: 64, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tokoh', transition: 'paper',
      lines: ['Tokoh wajib ingat! **Gent** isytihar darurat. **Gurney** lancarkan Rancangan Briggs. **Briggs** Pengarah Operasi. **Templer** perang saraf. Dan **Tunku** ketuai Rundingan Baling.'],
      board: { name: 'Tokoh – jangan keliru!', visual: 'Lima kad tokoh berpasangan dengan peranan (format "fakta yang sering dikelirukan").', doodle: 'Kad, tag.', text: 'Sir Edward Gent – isytihar darurat · Sir Henry Gurney – lancar Rancangan Briggs & pengampunan · Sir Harold Briggs – Pengarah Operasi · Sir Gerald Templer – perang saraf · Tunku Abdul Rahman – Rundingan Baling', anim: 'Kad ditampal mengikut nama.' },
      draw(S) {
        S.text('Tokoh <span class="hl">jangan keliru!</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const t = [['SIR EDWARD GENT', 'isytihar darurat', 0.6], ['SIR HENRY GURNEY', 'lancar Rancangan Briggs', 2.0], ['SIR HAROLD BRIGGS', 'Pengarah Operasi', 4.0], ['SIR GERALD TEMPLER', 'perang saraf', 5.3], ['TUNKU ABDUL RAHMAN', 'Rundingan Baling', 6.8]];
        t.forEach(([n, r, d], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:38px;white-space:nowrap">${n}</div><div class="t-body red" style="font-size:34px;white-space:nowrap">${r}</div></div>`, { anim: 'slideL', x: 60, y: 410 + i * 150, w: 960, at: 0, d, notape: true, pad: '12px 22px', color: i % 2 ? '' : 'gold' }));
      },
    },
    {
      id: 'katakunci', bg: 'grid', transition: 'paper',
      lines: ['Kata kunci wajib ingat: Comintern, PKM, Min Yuen, Kampung Baru, kawasan hitam dan putih, Cawangan Khas, Senoi Praaq, Home Guard, MCA, dan perang saraf.'],
      board: { name: 'Kata kunci', visual: 'Dinding nota lekat: sepuluh kad kata kunci.', doodle: 'Kad, pita.', text: 'Comintern · PKM · Min Yuen · Kampung Baru · Kawasan hitam/putih · Cawangan Khas · Senoi Praaq · Home Guard · MCA · Perang saraf', anim: 'Kad ditampal satu demi satu.' },
      draw(S) {
        S.text('Kata Kunci <span class="hl">Wajib Ingat</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const kw = [['Comintern', 'Moscow · arah PKN & PKM'], ['PKM', '30 April 1930'], ['Min Yuen', 'bekalan kepada komunis'], ['Kampung Baru', 'Rancangan Briggs'], ['Kawasan hitam/putih', 'komunis aktif / bebas'], ['Cawangan Khas', 'perisikan · Ogos 1950'], ['Senoi Praaq', 'Orang Asli · 1956'], ['Home Guard', 'pengawal kampung'], ['MCA', '27 Feb 1949'], ['Perang saraf', 'hati & fikiran rakyat']];
        kw.forEach(([k, s], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          S.card(`<div class="t-h3" style="font-size:36px;white-space:nowrap">${k}</div><div class="t-label red" style="font-size:28px">${s}</div>`, { color: i % 3 === 0 ? 'gold' : '', anim: 'pop', x: 60 + col * 490, y: 395 + row * 160, w: 470, at: 0.08 + i * 0.09, pad: '8px 18px', rot: (i % 3 - 1) * 1.4, sfx: i % 2 ? false : 'pop' });
        });
      },
    },
    {
      id: 'q1', bg: 'grid', transition: 'wipe',
      lines: [{ text: 'Kuiz! Soalan satu: Siapakah pemimpin PKM dalam Rundingan Baling?', pause: 3.4 }, 'Jawapannya: Chin Peng!'],
      board: { name: 'Kuiz 1', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 1/3 · A. Rashid Maidin · B. Chin Peng · C. Tan Malaka · JAWAPAN: B', anim: 'Seperti kuiz Bab 5.' },
      draw(S, { D }) { quiz(S, D, 1, 'Siapakah pemimpin PKM dalam Rundingan Baling?', 'Chin Peng', ['Rashid Maidin', 'Chin Peng', 'Tan Malaka']); },
    },
    {
      id: 'q2', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan dua: Kad pengenalan diperkenalkan pada tahun berapa?', pause: 3.4 }, 'Jawapannya: 1948!'],
      board: { name: 'Kuiz 2', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 2/3 · A. 1948 · B. 1950 · C. 1952 · JAWAPAN: A', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 2, 'Kad pengenalan diperkenalkan pada tahun berapa?', '1948', ['1948', '1950', '1952']); },
    },
    {
      id: 'q3', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan tiga: Berapa lamakah zaman darurat berlangsung?', pause: 3.4 }, 'Jawapannya: 12 tahun, dari 1948 hingga 1960! Berapa markah anda?'],
      board: { name: 'Kuiz 3', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 3/3 · A. 8 tahun · B. 10 tahun · C. 12 tahun · JAWAPAN: C', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 3, 'Berapa lamakah zaman darurat berlangsung?', '12 tahun', ['8 tahun', '10 tahun', '12 tahun']); },
    },
    {
      id: 'penutup', transition: 'zoom',
      lines: ['Tonton semula Episod 1 hingga 5 untuk faham lebih mendalam. Terima kasih kerana belajar bersama **Titik Sejarah**!'],
      tail: 0.8,
      board: { name: 'Penutup siri', visual: 'Maskot rasmi besar; lima kad episod; "Terima kasih!".', doodle: 'Pelekat maskot, pil episod, bintang.', text: 'Tonton semula: EP1 Intro · EP2 6.1 · EP3 6.2 · EP4 6.3 · EP5 6.4 · Terima kasih!', anim: 'Maskot zoom; pil pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.mascot({ x: 290, y: 300, w: 480, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
        const eps = ['EP1 Intro', 'EP2 · 6.1', 'EP3 · 6.2', 'EP4 · 6.3', 'EP5 · 6.4'];
        eps.forEach((e, i) => S.add(`<span class="pill" style="font-size:30px;background:${i % 2 ? '#FFFDF7' : '#F5C928'};white-space:nowrap">${e}</span>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 840 + Math.floor(i / 3) * 95, w: 320, at: 0, d: 0.6 + i * 0.3, sfx: 'pop' }));
        S.text('Terima kasih!<br><span class="red">Jumpa lagi!</span>', { size: 'h2', x: 60, y: 1060, w: 960, align: 'center', at: 0, d: 3.5 });
        S.add(D.star(), { anim: 'pop', x: 860, y: 1070, w: 110, at: 0, d: 4, pulse: [{ at: 0, d: 4.5 }], sfx: false });
      },
    },
    END,
  ],
};
