// BAB 7 · EPISOD 01 – Pengenalan Bab 7: Usaha ke Arah Kemerdekaan (≈ 1.5 min)
// Chapter 1 series template (ep01). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 170–171 (Sinopsis, garis masa, Inti Pati, Elemen Kewarganegaraan).
import { NAVY, GOLD, RED, NOW, END } from './b4lib.js';
import { school, sailboat, ballot } from './b7lib.js';

export default {
  id: 'b7_01',
  file: '01_Bab7_Pengenalan',
  title: 'Bab 7 – Usaha ke Arah Kemerdekaan',
  header: { chip: 'BAB 7 • INTRO', sub: 'Ke Arah Merdeka' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7',
  music: { key: 62, bpm: 100, variant: 0 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: 'British letak **satu syarat** sebelum memberi kemerdekaan. Apa dia?', pause: 0.4 },
        'Jawapannya: **perpaduan kaum**!',
      ],
      board: {
        name: 'Hook – syarat kemerdekaan',
        visual: 'Frame pertama lengkap: tajuk "SYARAT MERDEKA?"; kad kunci bertanda soal; tiga watak pelbagai kaum; kemudian cop "PERPADUAN KAUM".',
        doodle: 'Watak pelbagai kaum, tanda soal, cop.',
        text: 'SYARAT MERDEKA? ➜ PERPADUAN KAUM',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka, kemudian muzik latar perlahan.',
      },
      draw(S, { D }) {
        S.text('SYARAT<br><span class="red">MERDEKA?</span>', { size: 'title', x: 40, y: 270, w: 1000, align: 'center', ...NOW, style: 'font-size:118px' });
        [[D.rakyat({ pose: 'cheer' }), 120], [D.pegawai({ pose: 'cheer' }), 430], [D.pedagang({ pose: 'cheer' }), 740]].forEach(([sv, x]) => S.svg(sv, { ...NOW, x, y: 560, w: 220 }));
        S.add(D.question(), { ...NOW, x: 900, y: 440, w: 110 });
        S.stamp('PERPADUAN KAUM!', { x: 160, y: 1010, w: 760, at: 1, d: 0.3, fs: 84, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'title', transition: 'wipe',
      lines: ['Ini **Titik Sejarah**! Bab 7 Sejarah Tingkatan 4: **Usaha ke Arah Kemerdekaan**.'],
      board: {
        name: 'Tajuk bab & maskot',
        visual: 'Kad tajuk bab gaya buku nota; maskot rasmi dengan belon kata.',
        doodle: 'Pil "BAB 7", garis bawah merah, pelekat maskot (imej asal).',
        text: 'BAB 7 · USAHA KE ARAH KEMERDEKAAN · Sejarah Tingkatan 4 KSSM',
        anim: 'Tajuk ditulis; garis bawah dilukis; maskot & belon pop.',
      },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">BAB 7</span></div>', { anim: 'pop', x: 40, y: 330, w: 1000, at: 0 });
        S.text('USAHA KE ARAH<br><span class="red">KEMERDEKAAN</span>', { size: 'title', x: 30, y: 430, w: 1020, align: 'center', at: 0, d: 0.4, dur: 1.2, style: 'font-size:84px' });
        S.svg(D.underline(560), { x: 260, y: 650, w: 560, at: 0, d: 1.4, dur: 0.6 });
        S.text('Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 60, y: 710, w: 960, align: 'center', at: 0.4 });
        S.mascot({ x: 110, y: 810, w: 330, at: 0.5, say: 'Muafakat dulu, <b class="red">merdeka</b> kemudian!', bx: 470, by: 860, bw: 480 });
      },
    },
    {
      id: 'garis-masa', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**1949**: Jawatankuasa Hubungan Antara Kaum ditubuhkan. **1951**: Sistem Ahli, Laporan Barnes dan Laporan Fenn-Wu.',
        '**1954**: Persidangan dan Konvensyen Kebangsaan. Dan **1956**: Penyata Jawatankuasa Pelajaran!',
      ],
      board: {
        name: 'Garis masa bab',
        visual: 'Garis masa merah dengan empat hentian bertarikh dan kad penerangan.',
        doodle: 'Garis masa, pil tarikh, kad.',
        text: '1949 CLC · 1951 Sistem Ahli, Laporan Barnes, Laporan Fenn-Wu · 1954 Persidangan & Konvensyen Kebangsaan · 1956 Penyata Jawatankuasa Pelajaran',
        anim: 'Garis masa dilukis; hentian pop tepat pada tarikh.',
      },
      draw(S) {
        S.text('GARIS <span class="hl">MASA</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 440, w: 40, h: 820, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['1949', '<b>CLC</b> ditubuhkan', 0, 0.02], ['1951', '<b>Sistem Ahli</b> · Laporan Barnes · Fenn-Wu', 0, 0.45], ['1954', 'Persidangan &amp; <b>Konvensyen Kebangsaan</b>', 1, 0.02], ['1956', '<span class="hl">Penyata Jawatankuasa Pelajaran</span>', 1, 0.5]];
        st.forEach(([d, t, k, f], i) => {
          const y = 440 + i * 205;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:30px;padding:4px 16px">${d}</span></div>`, { anim: 'pop', x: 30, y: y + 10, w: 220, at: k + f });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 270, y, w: 750, at: k + f, d: 0.15, pad: '14px 20px', color: i === 3 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'penting', transition: 'flip',
      lines: [
        { text: 'Kenapa penting? Kita belajar **permuafakatan** antara kaum, dan kepentingan **pendidikan** untuk kesejahteraan negara.', pause: 0.15 },
        'Topik ini juga penting untuk **SPM**!',
      ],
      board: {
        name: 'Kenapa bab ini penting?',
        visual: 'Tiga kad bernombor; mentol idea di penjuru; bintang pada SPM.',
        doodle: 'Mentol, bintang.',
        text: '1 Permuafakatan antara kaum · 2 Kepentingan pendidikan · 3 Penting untuk SPM',
        anim: 'Mentol pop; kad masuk mengikut narasi; bintang berdenyut pada SPM.',
      },
      draw(S, { D }) {
        S.text('Kenapa <span class="hl">PENTING</span>?', { size: 'title', x: 80, y: 320, w: 700, at: 0 });
        S.add(D.bulb(), { anim: 'pop', x: 790, y: 290, w: 190, at: 0, d: 0.4 });
        const card = (n, txt, y, at, color) => S.card(`<div style="display:flex;align-items:center;gap:22px"><div class="t-big" style="font-size:96px;color:${color}">${n}</div><div class="t-body">${txt}</div></div>`, { anim: 'slideL', x: 90, y, w: 880, at });
        card(1, '<span class="hl">Permuafakatan</span> antara kaum', 520, 0.3, RED);
        card(2, 'Kepentingan <span class="hl">pendidikan</span>', 760, 0.65, NAVY);
        card(3, 'Penting untuk <span class="hl">SPM</span>!', 1000, 1, RED);
        S.add(D.star(), { anim: 'pop', x: 830, y: 990, w: 120, at: 1, d: 0.3, pulse: [{ at: 1, d: 0.5 }] });
      },
    },
    {
      id: 'peta-siri', bg: 'grid', transition: 'slideUp', gap: 0.2,
      lines: [
        'Ada lima subtopik:',
        '7.1, idea negara merdeka.',
        '7.2, Jawatankuasa Hubungan Antara Kaum.',
        '7.3, Sistem Ahli.',
        '7.4, sistem pendidikan kebangsaan.',
        '7.5, parti politik. Setiap episod ada **kuiz mini**!',
      ],
      board: {
        name: 'Peta siri – lima subtopik',
        visual: 'Laluan bertitik dengan lima hentian bernombor dan ikon; cop "+ KUIZ MINI".',
        doodle: 'Mentol, watak, peti undi, sekolah, kapal layar; cop.',
        text: '7.1 Idea negara merdeka · 7.2 Jawatankuasa Hubungan Antara Kaum · 7.3 Sistem Ahli · 7.4 Sistem pendidikan kebangsaan · 7.5 Parti politik · + kuiz mini setiap episod',
        anim: 'Setiap hentian pop tepat ketika subtopik disebut; cop kuiz dihentak di akhir.',
      },
      draw(S, { D }) {
        S.text('5 SUBTOPIK', { size: 'h2', x: 80, y: 290, w: 900, at: 0 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 390, w: 40, at: 0, d: 0.5, dur: 1.5, sfx: false });
        const rows = [['7.1', 'Idea negara merdeka', D.bulb(), RED], ['7.2', 'Hubungan Antara Kaum', D.heart(), NAVY], ['7.3', 'Sistem Ahli', ballot(D), RED], ['7.4', 'Pendidikan kebangsaan', school(D, 'SEKOLAH'), NAVY], ['7.5', 'Parti politik', sailboat(D), RED]];
        rows.forEach(([n, t, icon, c], i) => {
          const y = 390 + i * 165;
          S.add(`<div style="width:110px;height:110px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:38px;color:#F5C928">${n}</div>`, { anim: 'pop', x: 105, y, w: 110, at: i + 1 });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 245, y: y - 2, w: 560, at: i + 1, d: 0.15, pad: '14px 22px' });
          S.svg(icon, { x: 840, y: y - 5, w: 140, at: i + 1, d: 0.3, dur: 0.9, sfx: false });
        });
        S.stamp('+ KUIZ MINI', { x: 260, y: 1220, w: 560, at: 5, d: 0.75, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'penutup', transition: 'paper',
      lines: [{ text: 'Jom mulakan: dari mana datangnya **idea negara merdeka**?', pause: 0.2 }],
      tail: 0.9,
      board: {
        name: 'Penutup & seruan',
        visual: 'Maskot rasmi menunjuk ke kad "Episod seterusnya".',
        doodle: 'Pelekat maskot, anak panah, kad.',
        text: 'Jom mulakan! · Seterusnya: 7.1 Latar Belakang Idea Negara Merdeka',
        anim: 'Maskot pop, anak panah dilukis, kad pop.',
      },
      draw(S) {
        S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label" style="color:#C93436">Episod seterusnya</div><div class="t-h3">7.1 Idea Negara Merdeka</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
