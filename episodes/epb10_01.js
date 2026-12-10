// BAB 10 · EPISOD 01 – Pengenalan Bab 10: Pemasyhuran Kemerdekaan (≈ 1.3 min)
// Chapter 1 series template (ep01). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (ms. 232–233 sinopsis/garis masa).
import { NAVY, GOLD, RED, NOW, END } from './b4lib.js';

export default {
  id: 'b10_01',
  file: '01_Bab10_Pengenalan',
  title: 'Bab 10 – Pemasyhuran Kemerdekaan',
  header: { chip: 'BAB 10 • INTRO', sub: 'Pemasyhuran Kemerdekaan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**31 Ogos 1957**! Detik negara kita **merdeka**.', pause: 0.4 },
        'Tetapi apakah **makna** merdeka?',
      ],
      board: { name: 'Hook – 31 Ogos 1957', visual: 'Frame pertama lengkap: tajuk besar "31 OGOS 1957"; mahkota, bintang, skrol; tanda soal; cop "APA ITU MERDEKA?".', doodle: 'Mahkota, bintang, skrol, tanda soal, cop.', text: '31 OGOS 1957 · APA ITU MERDEKA?', anim: 'Semua kelihatan pada 0:00; tanda soal berdenyut; cop dihentak pada baris kedua.', music: 'Sting jenama pembuka, kemudian muzik latar perlahan.' },
      draw(S, { D }) {
        S.text('31 OGOS <span class="red">1957</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:112px' });
        S.add(D.crown(), { ...NOW, x: 90, y: 560, w: 190 });
        S.svg(D.scroll('MERDEKA', { ts: 26 }), { ...NOW, x: 320, y: 470, w: 440 });
        S.add(D.star(), { ...NOW, x: 830, y: 570, w: 170, pulse: [{ at: 0, d: 0.5 }] });
        S.add(D.question(), { ...NOW, x: 470, y: 800, w: 140, pulse: [{ at: 1, d: 0 }] });
        S.stamp('APA ITU MERDEKA?', { x: 190, y: 1010, w: 700, at: 1, d: 0.3, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'title', transition: 'wipe',
      lines: ['Ini **Titik Sejarah**! Bab 10 Sejarah Tingkatan 4: **Pemasyhuran Kemerdekaan**.'],
      board: { name: 'Tajuk bab & maskot', visual: 'Kad tajuk bab gaya buku nota; maskot rasmi dengan belon kata.', doodle: 'Pil "BAB 10", garis bawah merah, pelekat maskot (imej asal).', text: 'BAB 10 · PEMASYHURAN KEMERDEKAAN · Sejarah Tingkatan 4 KSSM', anim: 'Tajuk ditulis; garis bawah dilukis; maskot & belon pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">BAB 10</span></div>', { anim: 'pop', x: 40, y: 320, w: 1000, at: 0 });
        S.text('PEMASYHURAN<br><span class="red">KEMERDEKAAN</span>', { size: 'title', x: 30, y: 430, w: 1020, align: 'center', at: 0, d: 0.4, dur: 1.2, style: 'font-size:92px;line-height:1.1' });
        S.svg(D.underline(640), { x: 220, y: 760, w: 640, at: 0, d: 1.6, dur: 0.6 });
        S.text('Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 60, y: 820, w: 960, align: 'center', at: 0.4 });
        S.mascot({ x: 110, y: 900, w: 320, at: 0.5, say: 'Merdeka = <b class="red">negara berdaulat</b>!', bx: 450, by: 940, bw: 540 });
      },
    },
    {
      id: 'garis-masa', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**8 Julai 1957**, Tunku umumkan sambutan melalui Radio Malaya. **21 Ogos**, Stadium Merdeka siap.',
        '**30 Ogos**, tengah malam di Padang Kelab Selangor. **31 Ogos 1957**, perisytiharan di Stadium Merdeka!',
      ],
      board: { name: 'Garis masa bab', visual: 'Garis masa merah dengan empat hentian bertarikh dan kad penerangan.', doodle: 'Garis masa, pil tarikh, kad.', text: '8 Julai 1957 Radio Malaya · 21 Ogos 1957 Stadium Merdeka siap · 30 Ogos 1957 tengah malam Padang Kelab Selangor · 31 Ogos 1957 Perisytiharan Kemerdekaan di Stadium Merdeka', anim: 'Garis masa dilukis; hentian pop tepat pada tarikh.' },
      draw(S) {
        S.text('GARIS <span class="hl">MASA</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 470, w: 40, h: 840, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['8 JULAI', '<b>Radio Malaya</b>: sambutan diumumkan', 0, 0.02], ['21 OGOS', '<b>Stadium Merdeka</b> siap', 0, 0.7], ['30 OGOS', '<b>Padang Kelab</b>, tengah malam', 1, 0.02], ['31 OGOS', '<span class="hl">Perisytiharan Kemerdekaan!</span>', 1, 0.7]];
        st.forEach(([d, t, k, f], i) => {
          const y = 470 + i * 215;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:28px;padding:4px 12px;white-space:nowrap">${d}</span></div>`, { anim: 'pop', x: 20, y: y + 14, w: 240, at: k + f });
          S.card(`<div class="t-body" style="font-size:44px">${t}</div>`, { anim: 'slideR', x: 280, y, w: 740, at: k + f, d: 0.15, pad: '18px 20px', color: i === 3 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'peta-siri', bg: 'grid', transition: 'slideUp', gap: 0.2,
      lines: [
        'Ada lima subtopik:',
        '10.1, pengertian kemerdekaan. 10.2, persediaan menyambut kemerdekaan.',
        '10.3, detik pemasyhuran. 10.4, kesan kemerdekaan.',
        'Dan 10.5, prinsip kedaulatan. Setiap episod ada **kuiz mini**!',
      ],
      board: { name: 'Peta siri – lima subtopik', visual: 'Laluan bertitik dengan lima hentian bernombor dan ikon; cop "+ KUIZ MINI".', doodle: 'Skrol, kad, jam, bintang, perisai; cop.', text: '10.1 Pengertian kemerdekaan · 10.2 Persediaan menyambut · 10.3 Detik pemasyhuran · 10.4 Kesan kemerdekaan · 10.5 Prinsip kedaulatan · + kuiz mini setiap episod', anim: 'Setiap hentian pop tepat ketika subtopik disebut; cop kuiz dihentak di akhir.' },
      draw(S, { D }) {
        S.text('5 SUBTOPIK', { size: 'h2', x: 80, y: 290, w: 900, at: 0 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 420, w: 40, h: 960, at: 0, d: 0.5, dur: 1.5, sfx: false });
        const rows = [['10.1', 'Pengertian kemerdekaan', D.scroll('', { color: GOLD }), RED, 1], ['10.2', 'Persediaan menyambut', D.crown(), NAVY, 1], ['10.3', 'Detik pemasyhuran', D.star(), RED, 2], ['10.4', 'Kesan kemerdekaan', D.coins(), NAVY, 2], ['10.5', 'Prinsip kedaulatan', D.shield(), RED, 3]];
        rows.forEach(([n, t, icon, c, at], i) => {
          const y = 420 + i * 200;
          S.add(`<div style="width:104px;height:104px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:32px;color:#F5C928">${n}</div>`, { anim: 'pop', x: 90, y, w: 104, at, d: 0.1 * (i % 2) });
          S.card(`<div class="t-body" style="font-size:42px">${t}</div>`, { anim: 'slideR', x: 230, y: y - 6, w: 590, at, d: 0.2 + 0.1 * (i % 2), pad: '16px 20px' });
          S.svg(icon, { x: 850, y: y - 4, w: 130, at, d: 0.4, dur: 0.8, sfx: false });
        });
        S.stamp('+ KUIZ MINI', { x: 260, y: 1370, w: 560, at: 3, d: 2.4, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'penutup', transition: 'paper',
      lines: [{ text: 'Jom mulakan: apakah erti **merdeka**?', pause: 0.2 }],
      tail: 0.9,
      board: { name: 'Penutup & seruan', visual: 'Maskot rasmi menunjuk ke kad "Episod seterusnya".', doodle: 'Pelekat maskot, anak panah, kad.', text: 'Jom mulakan! · Seterusnya: 10.1 Pengertian Kemerdekaan', anim: 'Maskot pop, anak panah dilukis, kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label" style="color:#C93436">Episod seterusnya</div><div class="t-h3">10.1 Pengertian Kemerdekaan</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
