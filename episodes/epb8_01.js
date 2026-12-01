// BAB 8 · EPISOD 01 – Pengenalan Bab 8: Pilihan Raya (≈ 1.5 min)
// Chapter 1 series template (ep01). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 194–195 (Sinopsis, garis masa, Inti Pati, Elemen Kewarganegaraan).
import { NAVY, GOLD, RED, NOW, END } from './b4lib.js';
import { ballot } from './b7lib.js';

export default {
  id: 'b8_01',
  file: '01_Bab8_Pengenalan',
  title: 'Bab 8 – Pilihan Raya',
  header: { chip: 'BAB 8 • INTRO', sub: 'Pilihan Raya' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**27 Julai 1955**. Rakyat beratur untuk **mengundi**, buat kali pertama di peringkat Persekutuan!', pause: 0.4 },
        'Inilah kisah **pilihan raya** di negara kita!',
      ],
      board: {
        name: 'Hook – hari mengundi 1955',
        visual: 'Frame pertama lengkap: tajuk besar "27 JULAI 1955"; peti undi besar; barisan pengundi pelbagai kaum (ILUSTRASI); kemudian cop "PILIHAN RAYA!".',
        doodle: 'Peti undi, watak, cop.',
        text: '27 JULAI 1955 · PILIHAN RAYA!',
        anim: 'Semua kelihatan pada 0:00; cop dihentak pada baris kedua.',
        music: 'Sting jenama pembuka, kemudian muzik latar perlahan.',
      },
      draw(S, { D }) {
        S.text('27 JULAI <span class="red">1955</span>', { size: 'title', x: 30, y: 280, w: 1020, align: 'center', ...NOW, style: 'font-size:110px' });
        S.svg(ballot(D), { ...NOW, x: 370, y: 430, w: 340 });
        [[D.rakyat(), 60], [D.wanita(), 230], [D.pegawai(), 720], [D.pedagang(), 890]].forEach(([sv, x]) => S.svg(sv, { ...NOW, x, y: 640, w: 150 }));
        S.stamp('PILIHAN RAYA!', { x: 220, y: 1010, w: 640, at: 1, d: 0.3, fs: 90, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'title', transition: 'wipe',
      lines: ['Ini **Titik Sejarah**! Bab 8 Sejarah Tingkatan 4: **Pilihan Raya**.'],
      board: {
        name: 'Tajuk bab & maskot',
        visual: 'Kad tajuk bab gaya buku nota; maskot rasmi dengan belon kata.',
        doodle: 'Pil "BAB 8", garis bawah merah, pelekat maskot (imej asal).',
        text: 'BAB 8 · PILIHAN RAYA · Sejarah Tingkatan 4 KSSM',
        anim: 'Tajuk ditulis; garis bawah dilukis; maskot & belon pop.',
      },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">BAB 8</span></div>', { anim: 'pop', x: 40, y: 330, w: 1000, at: 0 });
        S.text('PILIHAN <span class="red">RAYA</span>', { size: 'title', x: 30, y: 450, w: 1020, align: 'center', at: 0, d: 0.4, dur: 1.2, style: 'font-size:110px' });
        S.svg(D.underline(560), { x: 260, y: 650, w: 560, at: 0, d: 1.4, dur: 0.6 });
        S.text('Sejarah Tingkatan 4 • KSSM', { size: 'label', x: 60, y: 710, w: 960, align: 'center', at: 0.4 });
        S.mascot({ x: 110, y: 810, w: 330, at: 0.5, say: 'Satu undi, <b class="red">satu suara</b>!', bx: 470, by: 860, bw: 480 });
      },
    },
    {
      id: 'garis-masa', bg: 'grid', transition: 'paper', gap: 0.25,
      lines: [
        '**1951**: Pilihan Raya Majlis Perbandaran **George Town**. **1952**: Kuala Lumpur. **1954**: pilihan raya negeri.',
        '**1955**: Pilihan Raya Majlis Perundangan Persekutuan. Dan **1956**: Majlis Perbandaran **Kuching**!',
      ],
      board: {
        name: 'Garis masa bab',
        visual: 'Garis masa merah dengan empat hentian bertarikh dan kad penerangan.',
        doodle: 'Garis masa, pil tarikh, kad.',
        text: '1951 PR Majlis Perbandaran George Town · 1952 PR Majlis Perbandaran Kuala Lumpur · 1954 PR Negeri · 1955 PR Majlis Perundangan Persekutuan · 1956 PR Majlis Perbandaran Kuching',
        anim: 'Garis masa dilukis; hentian pop tepat pada tarikh.',
      },
      draw(S) {
        S.text('GARIS <span class="hl">MASA</span>', { size: 'title', x: 60, y: 300, w: 960, align: 'center', at: 0, d: -0.2 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#C93436" stroke-width="10" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 120, y: 440, w: 40, h: 820, at: 0, d: 0, dur: 1.2, sfx: false });
        const st = [['1951', 'Majlis Perbandaran <b>George Town</b>', 0, 0.02], ['1952', 'Majlis Perbandaran <b>Kuala Lumpur</b>', 0, 0.4], ['1954', 'Pilihan raya <b>negeri</b>', 0, 0.62], ['1955', '<span class="hl">Majlis Perundangan Persekutuan</span>', 1, 0.02], ['1956', 'Majlis Perbandaran <b>Kuching</b>', 1, 0.6]];
        st.forEach(([d, t, k, f], i) => {
          const y = 440 + i * 165;
          S.add(`<div style="text-align:center"><span class="pill" style="font-size:30px;padding:4px 16px">${d}</span></div>`, { anim: 'pop', x: 30, y: y + 10, w: 220, at: k + f });
          S.card(`<div class="t-body" style="font-size:40px">${t}</div>`, { anim: 'slideR', x: 270, y, w: 750, at: k + f, d: 0.15, pad: '14px 20px', color: i === 3 ? 'gold' : '' });
        });
      },
    },
    {
      id: 'penting', transition: 'flip',
      lines: [
        { text: 'Kenapa penting? Pilihan raya ialah **lambang demokrasi**, dan menunjukkan **perkongsian kuasa** antara kaum.', pause: 0.15 },
        'Topik ini juga penting untuk **SPM**!',
      ],
      board: {
        name: 'Kenapa bab ini penting?',
        visual: 'Tiga kad bernombor; mentol idea di penjuru; bintang pada SPM.',
        doodle: 'Mentol, bintang.',
        text: '1 Pilihan raya lambang demokrasi · 2 Perkongsian kuasa antara kaum · 3 Penting untuk SPM',
        anim: 'Mentol pop; kad masuk mengikut narasi; bintang berdenyut pada SPM.',
      },
      draw(S, { D }) {
        S.text('Kenapa <span class="hl">PENTING</span>?', { size: 'title', x: 80, y: 320, w: 700, at: 0 });
        S.add(D.bulb(), { anim: 'pop', x: 790, y: 290, w: 190, at: 0, d: 0.4 });
        const card = (n, txt, y, at, color) => S.card(`<div style="display:flex;align-items:center;gap:22px"><div class="t-big" style="font-size:96px;color:${color}">${n}</div><div class="t-body">${txt}</div></div>`, { anim: 'slideL', x: 90, y, w: 880, at });
        card(1, 'Lambang <span class="hl">demokrasi</span>', 520, 0.3, RED);
        card(2, '<span class="hl">Perkongsian kuasa</span> antara kaum', 760, 0.7, NAVY);
        card(3, 'Penting untuk <span class="hl">SPM</span>!', 1000, 1, RED);
        S.add(D.star(), { anim: 'pop', x: 830, y: 990, w: 120, at: 1, d: 0.3, pulse: [{ at: 1, d: 0.5 }] });
      },
    },
    {
      id: 'peta-siri', bg: 'grid', transition: 'slideUp', gap: 0.2,
      lines: [
        'Ada empat subtopik:',
        '8.1, perkembangan pilihan raya.',
        '8.2, proses Pilihan Raya Umum pertama.',
        '8.3, Majlis Perundangan Persekutuan.',
        '8.4, kabinet pertama. Setiap episod ada **kuiz mini**!',
      ],
      board: {
        name: 'Peta siri – empat subtopik',
        visual: 'Laluan bertitik dengan empat hentian bernombor dan ikon; cop "+ KUIZ MINI".',
        doodle: 'Peti undi, skrol, istana, bintang; cop.',
        text: '8.1 Perkembangan pilihan raya · 8.2 Proses PRU pertama · 8.3 Majlis Perundangan Persekutuan · 8.4 Kabinet pertama · + kuiz mini setiap episod',
        anim: 'Setiap hentian pop tepat ketika subtopik disebut; cop kuiz dihentak di akhir.',
      },
      draw(S, { D }) {
        S.text('4 SUBTOPIK', { size: 'h2', x: 80, y: 300, w: 900, at: 0 });
        S.add('<svg viewBox="0 0 40 1000"><path d="M20 0 V1000" stroke="#172C63" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/></svg>', { anim: 'wipeD', x: 140, y: 410, w: 40, at: 0, d: 0.5, dur: 1.5, sfx: false });
        const rows = [['8.1', 'Perkembangan pilihan raya', ballot(D), RED], ['8.2', 'PRU pertama 1955', D.scroll('1955', { color: GOLD }), NAVY], ['8.3', 'Majlis Perundangan', D.palace(), RED], ['8.4', 'Kabinet pertama', D.star(), NAVY]];
        rows.forEach(([n, t, icon, c], i) => {
          const y = 410 + i * 210;
          S.add(`<div style="width:120px;height:120px;border-radius:50%;background:${c};border:5px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:42px;color:#F5C928">${n}</div>`, { anim: 'pop', x: 100, y, w: 120, at: i + 1 });
          S.card(`<div class="t-body" style="font-size:42px">${t}</div>`, { anim: 'slideR', x: 250, y: y - 4, w: 560, at: i + 1, d: 0.15, pad: '16px 22px' });
          S.svg(icon, { x: 835, y: y + 5, w: 150, at: i + 1, d: 0.3, dur: 0.9, sfx: false });
        });
        S.stamp('+ KUIZ MINI', { x: 260, y: 1210, w: 560, at: 4, d: 0.75, fs: 60, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'penutup', transition: 'paper',
      lines: [{ text: 'Jom mulakan: di manakah **pilihan raya pertama** negara kita?', pause: 0.2 }],
      tail: 0.9,
      board: {
        name: 'Penutup & seruan',
        visual: 'Maskot rasmi menunjuk ke kad "Episod seterusnya".',
        doodle: 'Pelekat maskot, anak panah, kad.',
        text: 'Jom mulakan! · Seterusnya: 8.1 Perkembangan Pilihan Raya',
        anim: 'Maskot pop, anak panah dilukis, kad pop.',
      },
      draw(S) {
        S.text('Jom <span class="hl">mulakan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label" style="color:#C93436">Episod seterusnya</div><div class="t-h3">8.1 Perkembangan Pilihan Raya</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
