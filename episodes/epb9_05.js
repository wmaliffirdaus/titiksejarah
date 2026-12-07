// BAB 9 · EPISOD 05 – Subtopik 9.4: Perjanjian Persekutuan Tanah Melayu (≈ 2.5 min, + kuiz mini)
// Chapter 1 series template. Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 224–225.
import { NAVY, GOLD, RED, NOW, numCard, quizScene, END } from './b4lib.js';
import { badge } from './b7lib.js';

const pillar = (n, title, sub, ref, color) => `<div style="display:flex;align-items:center;gap:20px"><div class="t-big" style="font-size:90px;color:${color}">${n}</div><div><div class="t-h3" style="font-size:40px">${title}</div><div class="t-body" style="font-size:32px">${sub} <span class="red">${ref}</span></div></div></div>`;

export default {
  id: 'b9_05',
  file: '05_Bab9_Subtopik_9.4',
  title: 'Perjanjian Persekutuan Tanah Melayu',
  header: { chip: 'BAB 9 • 9.4', sub: 'Perjanjian 1957' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9 (9.4)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [
        { text: '**Lima** perkara penting dalam satu perjanjian!', pause: 0.4 },
        'Boleh anda sebut semuanya?',
      ],
      board: { name: 'Hook – lima perkara', visual: 'Frame pertama lengkap: angka besar "5"; lima ikon (mahkota, kad, bintang, buku, bulan sabit/mentol); tanda soal.', doodle: 'Mahkota, bintang, buku, mentol, tanda soal.', text: '5 PERKARA PENTING · BOLEH SEBUT?', anim: 'Semua kelihatan pada 0:00; ikon berdenyut.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('<span class="red">5</span> PERKARA<br>PENTING!', { size: 'title', x: 30, y: 270, w: 1020, align: 'center', ...NOW, style: 'font-size:116px;line-height:1.1' });
        S.add(D.crown(), { ...NOW, x: 60, y: 740, w: 170, pulse: [{ at: 0, d: 0.3 }] });
        S.add(D.star(), { ...NOW, x: 270, y: 740, w: 170, pulse: [{ at: 0, d: 0.6 }] });
        S.add(D.book('', RED, { size: 40, y: 145 }), { ...NOW, x: 480, y: 730, w: 190, pulse: [{ at: 0, d: 0.9 }] });
        S.add(D.bulb(), { ...NOW, x: 700, y: 740, w: 150, pulse: [{ at: 0, d: 1.2 }] });
        S.add(D.question(), { ...NOW, x: 890, y: 740, w: 120, pulse: [{ at: 1, d: 0 }] });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Subtopik 9.4: **Perjanjian Persekutuan Tanah Melayu**.'],
      board: { name: 'Kad tajuk subtopik', visual: 'Pil "SUBTOPIK 9.4"; tajuk; skrol.', doodle: 'Skrol.', text: 'SUBTOPIK 9.4 · Perjanjian Persekutuan Tanah Melayu', anim: 'Tajuk ditulis; skrol pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">SUBTOPIK 9.4</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Perjanjian<br><span class="red">Persekutuan</span>', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:104px;line-height:1.1' });
        S.svg(D.scroll('1957', { ts: 60 }), { x: 340, y: 700, w: 400, at: 0, d: 0.6 });
      },
    },
    {
      id: 'tandatangan', bg: 'grid', transition: 'paper',
      lines: [
        'Perjanjian ditandatangani pada **5 Ogos 1957**, di **King\'s House**, Kuala Lumpur.',
        'Antara **Raja-raja Melayu** dengan **Sir Donald MacGillivray**, bagi pihak Queen Elizabeth II. Ia menjadi **asas** perlembagaan 1957!',
      ],
      board: { name: 'Penandatanganan perjanjian', visual: 'Lencana 5 OGOS 1957; kad tempat; dua pihak bersalaman (kad); cop "ASAS PERLEMBAGAAN".', doodle: 'Lencana, kad, cop.', text: '5 Ogos 1957 · King\'s House, Kuala Lumpur · Raja-raja Melayu + Sir Donald MacGillivray (bagi pihak Queen Elizabeth II) · asas Perlembagaan 1957', anim: 'Lencana pop; kad meluncur; cop dihentak.' },
      draw(S) {
        S.add(badge('5 OGOS', RED, 28), { anim: 'pop', x: 60, y: 320, w: 170, at: 0, d: 0.3 });
        S.card('<div class="t-h3" style="font-size:44px">King\'s House,<br>Kuala Lumpur</div>', { anim: 'slideR', x: 260, y: 320, w: 760, at: 0, d: 0.6, pad: '14px 22px' });
        S.card('<div class="t-body" style="font-size:38px;text-align:center"><b>Raja-raja Melayu</b><br>+<br><b>Sir Donald MacGillivray</b><br><span class="red">(bagi pihak Queen Elizabeth II)</span></div>', { color: 'gold', anim: 'pop', x: 100, y: 620, w: 880, at: 1, d: 0.3 });
        S.stamp('ASAS PERLEMBAGAAN 1957', { x: 100, y: 1060, w: 880, at: 1, d: 5.0, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'inti12', transition: 'flip',
      lines: [
        'Inti pati satu: **Raja Berperlembagaan** dan Demokrasi Berparlimen. Seorang raja dipilih sebagai **Yang di-Pertuan Agong** setiap **lima tahun**, di bawah **Perkara 32**.',
        'Inti pati dua: **kewarganegaraan**. Yang lahir pada atau selepas Hari Merdeka menjadi warganegara, melalui **tiga cara**: Perkara 14, 15 dan 19.',
      ],
      board: { name: 'Inti pati 1 & 2', visual: 'Dua kad besar bernombor; mahkota; tiga lencana (14, 15, 19).', doodle: 'Kad, mahkota, lencana.', text: '1 Raja Berperlembagaan & Demokrasi Berparlimen – YDPA 5 tahun (Perkara 32) · 2 Kewarganegaraan – 3 cara: kuat kuasa undang-undang (14), pendaftaran (15), naturalisasi (19)', anim: 'Kad masuk; lencana pop.' },
      draw(S, { D }) {
        S.card(pillar(1, 'Raja Berperlembagaan', 'YDPA · 5 tahun', 'Perkara 32', RED), { anim: 'slideL', x: 50, y: 310, w: 980, at: 0, d: 0.5, pad: '14px 22px' });
        S.add(D.crown(), { anim: 'pop', x: 440, y: 560, w: 180, at: 0, d: 3.0 });
        S.card(pillar(2, 'Kewarganegaraan', '3 cara', '', NAVY), { anim: 'slideR', x: 50, y: 800, w: 980, at: 1, d: 0.3, pad: '14px 22px' });
        [['14', 'Undang-undang'], ['15', 'Pendaftaran'], ['19', 'Naturalisasi']].forEach(([p, t], i) => S.card(`<div style="text-align:center"><div class="t-big red" style="font-size:60px">${p}</div><div class="t-body" style="font-size:28px">${t}</div></div>`, { notape: true, anim: 'pop', x: 60 + i * 330, y: 1020, w: 300, at: 1, d: 3.6 + i * 1.4, pad: '8px 6px', color: i === 2 ? 'gold' : '' }));
      },
    },
    {
      id: 'inti345', bg: 'grid', transition: 'paper',
      lines: [
        'Tiga: **kedudukan istimewa** orang Melayu dan kepentingan sah kaum lain, **Perkara 153**. Empat: **Islam** agama Persekutuan, tetapi agama lain boleh diamalkan dengan aman, **Perkara 3**.',
        'Lima: **bahasa Melayu** ialah bahasa kebangsaan, **Perkara 152**. Bahasa lain tidak dilarang untuk diajar atau dipelajari.',
      ],
      board: { name: 'Inti pati 3–5', visual: 'Tiga kad bernombor dengan Perkara; cop "PERKARA 3 · 152 · 153".', doodle: 'Kad, cop.', text: '3 Kedudukan istimewa Melayu & kepentingan sah kaum lain (Perkara 153) · 4 Islam agama Persekutuan; agama lain aman (Perkara 3, 11) · 5 Bahasa Melayu bahasa kebangsaan (Perkara 152)', anim: 'Kad masuk mengikut narasi; cop dihentak.' },
      draw(S) {
        S.card(pillar(3, 'Kedudukan istimewa', 'Melayu + hak kaum lain', 'Perkara 153', RED), { anim: 'slideL', x: 50, y: 310, w: 980, at: 0, d: 0.4, pad: '14px 22px' });
        S.card(pillar(4, 'Agama Islam', 'agama lain aman', 'Perkara 3', NAVY), { anim: 'slideR', x: 50, y: 570, w: 980, at: 0, d: 3.8, pad: '14px 22px' });
        S.card(pillar(5, 'Bahasa Melayu', 'bahasa kebangsaan', 'Perkara 152', RED), { anim: 'slideL', x: 50, y: 830, w: 980, at: 1, d: 0.2, pad: '14px 22px', color: 'gold' });
        S.stamp('3 · 152 · 153', { x: 260, y: 1110, w: 560, at: 1, d: 3.6, fs: 80, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'ingat', transition: 'flip',
      lines: ['Ingat! Perjanjian ini mencerminkan **permuafakatan** dan **tolak ansur** pelbagai pihak. Sebagai warganegara, kita **junjung keluhuran perlembagaan**!'],
      board: { name: 'Ingat! – nilai', visual: 'Kad "INGAT!" dengan dua nilai; bintang.', doodle: 'Kad, bintang.', text: 'INGAT! Permuafakatan & tolak ansur · menjunjung keluhuran perlembagaan', anim: 'Kad pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">INGAT!</span></div>', { anim: 'pop', x: 40, y: 320, w: 1000, at: 0, d: 0.1 });
        S.card('<div class="t-h3" style="font-size:56px;text-align:center">Permuafakatan<br>+ tolak ansur</div>', { anim: 'slideL', x: 110, y: 470, w: 860, at: 0, d: 1.2, color: 'gold' });
        S.card('<div class="t-h3" style="font-size:56px;text-align:center">Junjung <span class="red">keluhuran<br>perlembagaan</span></div>', { anim: 'slideR', x: 110, y: 790, w: 860, at: 0, d: 3.4 });
        S.add(D.star(), { anim: 'pop', x: 440, y: 1150, w: 200, at: 0, d: 5.4, pulse: [{ at: 0, d: 6.0 }] });
      },
    },
    quizScene('kuiz1', 1, 'Perkara berapakah yang menyatakan bahasa Melayu bahasa kebangsaan?', 'Perkara 152', ['Perkara 3', 'Perkara 152', 'Perkara 153'], 'Jawapannya: Perkara 152!'),
    quizScene('kuiz2', 2, 'Berapa tahun tempoh seorang Yang di-Pertuan Agong dipilih?', 'Lima tahun', ['Tiga tahun', 'Lima tahun', 'Tujuh tahun'], 'Jawapannya: Lima tahun! Berapa markah anda?'),
    {
      id: 'kini', bg: 'grid', transition: 'zoom',
      lines: ['Seterusnya: **Ulang kaji** seluruh Bab 9. Jangan terlepas!'],
      tail: 0.8,
      board: { name: 'Episod seterusnya', visual: 'Maskot dan kad episod seterusnya.', doodle: 'Pelekat maskot.', text: 'Seterusnya: Ulang Kaji Bab 9', anim: 'Maskot pop; kad pop.' },
      draw(S) {
        S.text('Jom <span class="hl">teruskan!</span>', { size: 'title', x: 60, y: 320, w: 960, align: 'center', at: 0 });
        S.mascot({ x: 110, y: 470, w: 420, at: 0, d: 0.2 });
        S.arrow(560, 700, 700, 900, { at: 0, d: 0.7, color: RED, bend: -0.25 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">Ulang Kaji Bab 9</div>', { x: 520, y: 920, w: 470, at: 0, d: 0.9 });
      },
    },
    END,
  ],
};
