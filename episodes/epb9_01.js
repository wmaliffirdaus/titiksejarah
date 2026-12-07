// BAB 9 · EPISOD 01 – Pengenalan Bab 9: Perlembagaan Persekutuan Tanah Melayu 1957 (≈ 1.5 min)
// Chapter 1 series template (ep01). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9 (ms. 214–215 sinopsis/garis masa) + ms. 216–225.
import { NAVY, GOLD, RED, NOW, END } from './b4lib.js';

export default {
  id: 'b9_01',
  file: '01_Bab9_Pengenalan',
  title: 'Bab 9 – Perlembagaan Persekutuan Tanah Melayu 1957',
  header: { chip: 'BAB 9 • INTRO', sub: 'Perlembagaan 1957' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**31 Ogos 1957**. Negara kita **merdeka**! Tetapi tahukah anda…', pause: 0.4 },
        'Siapa yang **menulis** perlembagaan negara kita?',
      ],
      board: { name: 'Hook – 31 Ogos 1957', visual: 'Frame pertama lengkap: tajuk besar "31 OGOS 1957"; skrol "PERLEMBAGAAN"; mahkota; tanda soal; kemudian cop "SIAPA TULIS?".', doodle: 'Skrol, mahkota, bintang, tanda soal, cop.', text: '31 OGOS 1957 · PERLEMBAGAAN · SIAPA TULIS?', anim: 'Semua kelihatan pada 0:00; tanda soal berdenyut; cop dihentak pada baris kedua.', music: 'Sting jenama pembuka, kemudian muzik latar perlahan.' },
      draw(S, { D }) {
        S.text('31 OGOS <span class="red">1957</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:112px' });
        S.svg(D.scroll('PERLEMBAGAAN', { ts: 22 }), { ...NOW, x: 300, y: 450, w: 480 });
        S.add(D.crown(), { ...NOW, x: 90, y: 560, w: 190 });
        S.add(D.star(), { ...NOW, x: 830, y: 570, w: 170, pulse: [{ at: 0, d: 0.5 }] });
        S.add(D.question(), { ...NOW, x: 470, y: 800, w: 140, pulse: [{ at: 1, d: 0 }] });
        S.stamp('SIAPA TULIS?', { x: 240, y: 1010, w: 600, at: 1, d: 0.3, fs: 86, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'title', transition: 'wipe',
      lines: ['Ini **Titik Sejarah**! Bab 9 Sejarah Tingkatan 4: **Perlembagaan Persekutuan Tanah Melayu 1957**.'],
      board: { name: 'Tajuk bab & maskot', visual: 'Kad tajuk bab gaya buku nota; maskot rasmi dengan belon kata.', doodle: 'Pil "BAB 9", garis bawah merah, pelekat maskot (imej asal).', text: 'BAB 9 · PERLEMBAGAAN PERSEKUTUAN TANAH MELAYU 1957 · Sejarah Tingkatan 4 KSSM', anim: 'Tajuk ditulis; garis bawah dilukis; maskot & belon pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">BAB 9</span></div>', { anim: 'pop', x: 40, y: 320, w: 1000, at: 0 });
        S.text('PERLEMBAGAAN<br><span class="red">1957</span>', { size: 'title', x: 30, y: 430, w: 1020, align: 'center', at: 0, d: 0.4, dur: 1.2, style: 'font-size:104px;line-height:1.1' });
        S.svg(D.underline(560), { x: 260, y: 760, w: 560, at: 0, d: 1.6, dur: 0.6 });
        S.text('Persekutuan Tanah Melayu • Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 60, y: 820, w: 960, align: 'center', at: 0.4 });
        S.mascot({ x: 110, y: 900, w: 320, at: 0.5, say: 'Perlembagaan = <b class="red">undang-undang tertinggi</b>!', bx: 450, by: 940, bw: 540 });
      },
    },
    {
      id: 'garis-masa', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**Januari hingga Februari 1956**: rundingan di London. **8 Mac 1956**: Suruhanjaya Reid diumumkan.',
        '**5 Ogos 1957**: Perjanjian Persekutuan Tanah Melayu. **31 Ogos 1957**: perlembagaan berkuat kuasa!',
      ],
      board: { name: 'Garis masa bab', visual: 'Garis masa merah dengan empat hentian bertarikh dan kad penerangan.', doodle: 'Garis masa, pil tarikh, kad.', text: 'Jan–Feb 1956 Rundingan London · 8 Mac 1956 Suruhanjaya Reid · 5 Ogos 1957 Perjanjian Persekutuan Tanah Melayu · 31 Ogos 1957 Perlembagaan berkuat kuasa', anim: 'Garis masa dilukis; hentian pop tepat pada tarikh.' },
      draw(S) {
        S.text('GARIS <span class="hl">MASA</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 440, w: 40, h: 700, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['1956', 'Rundingan di <b>London</b>', 0, 0.02], ['8 MAC', 'Suruhanjaya <b>Reid</b> diumumkan', 0, 0.55], ['5 OGOS', 'Perjanjian <b>Persekutuan</b>', 1, 0.02], ['31 OGOS', '<span class="hl">Perlembagaan berkuat kuasa!</span>', 1, 0.55]];
        st.forEach(([d, t, k, f], i) => {
          const y = 440 + i * 175;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:28px;padding:4px 12px;white-space:nowrap">${d}</span></div>`, { anim: 'pop', x: 20, y: y + 14, w: 240, at: k + f });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 280, y, w: 740, at: k + f, d: 0.15, pad: '14px 20px', color: i === 3 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'penting', transition: 'flip',
      lines: [
        { text: 'Kenapa penting? Perlembagaan ialah **undang-undang tertinggi** negara, hasil **permuafakatan** pelbagai kaum.', pause: 0.15 },
        'Topik ini juga penting untuk **SPM**!',
      ],
      board: { name: 'Kenapa bab ini penting?', visual: 'Tiga kad bernombor; mentol idea; bintang pada SPM.', doodle: 'Mentol, bintang.', text: '1 Undang-undang tertinggi negara · 2 Hasil permuafakatan pelbagai kaum · 3 Penting untuk SPM', anim: 'Mentol pop; kad masuk mengikut narasi; bintang berdenyut pada SPM.' },
      draw(S, { D }) {
        S.text('Kenapa <span class="hl">PENTING</span>?', { size: 'title', x: 80, y: 320, w: 700, at: 0 });
        S.add(D.bulb(), { anim: 'pop', x: 790, y: 290, w: 190, at: 0, d: 0.4 });
        const card = (n, txt, y, at, color) => S.card(`<div style="display:flex;align-items:center;gap:22px"><div class="t-big" style="font-size:96px;color:${color}">${n}</div><div class="t-body">${txt}</div></div>`, { anim: 'slideL', x: 90, y, w: 880, at });
        card(1, '<span class="hl">Undang-undang tertinggi</span> negara', 520, 0.3, RED);
        card(2, 'Hasil <span class="hl">permuafakatan</span> kaum', 760, 0.7, NAVY);
        card(3, 'Penting untuk <span class="hl">SPM</span>!', 1000, 1, RED);
        S.add(D.star(), { anim: 'pop', x: 830, y: 990, w: 120, at: 1, d: 0.3, pulse: [{ at: 1, d: 0.5 }] });
      },
    },
    {
      id: 'peta-siri', bg: 'grid', transition: 'slideUp', gap: 0.2,
      lines: [
        'Ada empat subtopik:',
        '9.1, usaha rundingan kemerdekaan.',
        '9.2, peranan Suruhanjaya Perlembagaan.',
        '9.3, langkah penggubalan perlembagaan.',
        '9.4, Perjanjian Persekutuan Tanah Melayu. Setiap episod ada **kuiz mini**!',
      ],
      board: { name: 'Peta siri – empat subtopik', visual: 'Laluan bertitik dengan empat hentian bernombor dan ikon; cop "+ KUIZ MINI".', doodle: 'Kapal, skrol, buku, bintang; cop.', text: '9.1 Usaha rundingan kemerdekaan · 9.2 Peranan Suruhanjaya Perlembagaan · 9.3 Langkah penggubalan · 9.4 Perjanjian Persekutuan Tanah Melayu · + kuiz mini setiap episod', anim: 'Setiap hentian pop tepat ketika subtopik disebut; cop kuiz dihentak di akhir.' },
      draw(S, { D }) {
        S.text('4 SUBTOPIK', { size: 'h2', x: 80, y: 300, w: 900, at: 0 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 410, w: 40, at: 0, d: 0.5, dur: 1.5, sfx: false });
        const rows = [['9.1', 'Rundingan kemerdekaan', D.ship(), RED], ['9.2', 'Suruhanjaya Reid', D.scroll('REID', { color: GOLD }), NAVY], ['9.3', 'Penggubalan perlembagaan', D.book('', RED, { size: 40, y: 145 }), RED], ['9.4', 'Perjanjian Persekutuan', D.star(), NAVY]];
        rows.forEach(([n, t, icon, c], i) => {
          const y = 410 + i * 210;
          S.add(`<div style="width:120px;height:120px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:42px;color:#F5C928">${n}</div>`, { anim: 'pop', x: 100, y, w: 120, at: i + 1 });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 250, y: y - 4, w: 560, at: i + 1, d: 0.15, pad: '16px 22px' });
          S.svg(icon, { x: 835, y: y + 5, w: 150, at: i + 1, d: 0.3, dur: 0.9, sfx: false });
        });
        S.stamp('+ KUIZ MINI', { x: 260, y: 1210, w: 560, at: 4, d: 0.75, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'penutup', transition: 'paper',
      lines: [{ text: 'Jom mulakan: bagaimana rombongan **Tunku** belayar ke London?', pause: 0.2 }],
      tail: 0.9,
      board: { name: 'Penutup & seruan', visual: 'Maskot rasmi menunjuk ke kad "Episod seterusnya".', doodle: 'Pelekat maskot, anak panah, kad.', text: 'Jom mulakan! · Seterusnya: 9.1 Usaha Rundingan Kemerdekaan', anim: 'Maskot pop, anak panah dilukis, kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label" style="color:#C93436">Episod seterusnya</div><div class="t-h3">9.1 Usaha Rundingan Kemerdekaan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
