// BAB 10 · EPISOD 07 – Ulang Kaji Bab 10: Pemasyhuran Kemerdekaan (≈ 2 min). Chapter 1 series template (ep06). Facts: Buku Teks Tingkatan 4, ms. 234–247.
import { RED, GOLD, NOW, quizScene, END, tajukScene, cardsScene } from './b10lib.js';

const sum = (n, lines, cards) => cardsScene({ id: 's' + n.replace('.', ''), head: `<span class="hl">${n}</span>`, lines, cards, gap: 300, y0: 450, fs: 46, tr: n === '10.1' ? 'wipe' : 'paper' });

export default {
  id: 'b10_07',
  file: '07_Bab10_Ulang_Kaji',
  title: 'Pemasyhuran Kemerdekaan – Apa Yang Kita Perlu Ingat?',
  header: { chip: 'BAB 10 • ULANG KAJI', sub: 'Wajib Ingat!' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10',
  music: { key: 64, bpm: 104, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [{ text: 'Ujian Sejarah? Jom ulang kaji **seluruh Bab 10**!', pause: 0.3 }],
      board: { name: 'Hook – ulang kaji pantas', visual: 'Frame pertama lengkap: tajuk "Ujian Sejarah?", skrol & buku "BAB 10"; cop "ULANG KAJI BAB 10".', doodle: 'Skrol, buku, cop.', text: '"Ujian Sejarah?" · ULANG KAJI BAB 10', anim: 'Skrol berdenyut; cop dihentak.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('Ujian <span class="red">Sejarah</span>?', { size: 'title', x: 60, y: 300, w: 960, align: 'center', ...NOW });
        S.svg(D.scroll('1957', { ts: 60 }), { ...NOW, x: 90, y: 470, w: 400, pulse: [{ at: 0, d: 0.5 }] });
        S.add(D.book('BAB 10', RED, { size: 40, y: 145 }), { ...NOW, x: 600, y: 470, w: 300 });
        S.stamp('ULANG KAJI BAB 10', { x: 110, y: 920, w: 860, at: 0, d: 2.2, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.text('Pemasyhuran Kemerdekaan', { size: 'h3', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 2.8 });
      },
    },
    sum('10.1', ['Sepuluh titik satu: merdeka ialah bebas daripada **penjajahan**. Negara **berdaulat** ada kuasa tertinggi.'], [['Merdeka = bebas daripada <span class="hl">penjajahan</span>', 0, 0.3], ['Negara <span class="hl">berdaulat</span> = kuasa tertinggi', 0, 3.4, 'gold']]),
    sum('10.2', ['Sepuluh titik dua: **Stadium Merdeka** siap **21 Ogos 1957**, bersama lagu **Negaraku** dan **Jata Negara**.'], [['<b>Stadium Merdeka</b><br>siap 21 Ogos 1957', 0, 0.3], ['<b>Negaraku</b> · Jata Negara<br>· bunga raya', 0, 3.8, 'gold']]),
    sum('10.3', ['Sepuluh titik tiga: **12 tengah malam**, Union Jack turun. **8:15 pagi**, Tunku laung **Merdeka** tujuh kali.'], [['<b>30 Ogos, 12 tengah malam</b><br>Padang Kelab Selangor', 0, 0.3], ['<b>31 Ogos, 8:15 pagi</b><br>Stadium Merdeka', 0, 3.6, 'gold']]),
    sum('10.4', ['Sepuluh titik empat: ahli **PBB** 1957, **FELDA**, **Bank Negara**, dan **Dewan Bahasa dan Pustaka**.'], [['Politik: <b>PBB</b> · Komanwel · <b>AMDA</b>', 0, 0.3], ['Ekonomi: <b>FELDA</b> · <b>Bank Negara</b>', 0, 3.2, 'gold'], ['Sosial: <b>DBP</b> · hospital', 0, 5.0]]),
    sum('10.5', ['Sepuluh titik lima: **lima aspek** kedaulatan, daripada wilayah hingga rakyat.'], [['<b>5 aspek</b>: wilayah · kerajaan<br>· undang-undang · lambang · rakyat', 0, 0.3, 'gold']]),
    quizScene('q1', 1, 'Pukul berapakah Tunku membaca Pemasyhuran Kemerdekaan di Stadium Merdeka?', '8:15 pagi', ['12 tengah malam', '8:15 pagi', '11:00 pagi'], 'Jawapannya: Lapan lima belas pagi!'),
    quizScene('q2', 2, 'Berapakah aspek kedaulatan negara kita?', 'Lima', ['Tiga', 'Lima', 'Tujuh'], 'Jawapannya: Lima! Berapa markah anda?'),
    {
      id: 'penutup', transition: 'zoom',
      lines: ['Tonton semula Episod 1 hingga 6 untuk faham lebih mendalam. Terima kasih kerana belajar bersama **Titik Sejarah**!'],
      tail: 0.8,
      board: { name: 'Penutup siri', visual: 'Maskot rasmi besar; enam kad episod; "Terima kasih!".', doodle: 'Pelekat maskot, pil episod, bintang.', text: 'Tonton semula: EP1 Intro · EP2 10.1 · EP3 10.2 · EP4 10.3 · EP5 10.4 · EP6 10.5 · Terima kasih!', anim: 'Maskot zoom; pil pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.mascot({ x: 290, y: 300, w: 480, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
        ['EP1 Intro', 'EP2 · 10.1', 'EP3 · 10.2', 'EP4 · 10.3', 'EP5 · 10.4', 'EP6 · 10.5'].forEach((e, i) => S.add(`<span class="pill" style="font-size:30px;background:${i % 2 ? '#FFFDF7' : '#F5C928'};white-space:nowrap">${e}</span>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 840 + Math.floor(i / 3) * 95, w: 320, at: 0, d: 0.6 + i * 0.3, sfx: 'pop' }));
        S.text('Terima kasih!<br><span class="red">Jumpa lagi!</span>', { size: 'h2', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 3.5 });
        S.add(D.star(), { anim: 'pop', x: 860, y: 1090, w: 110, at: 0, d: 4, pulse: [{ at: 0, d: 4.5 }], sfx: false });
      },
    },
    END,
  ],
};
