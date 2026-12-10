// BAB 10 · EPISOD 03 – Subtopik 10.2: Persediaan Menyambut Pemasyhuran Kemerdekaan Negara. Facts: Buku Teks Tingkatan 4, ms. 236–237.
import { RED, quizScene, END, hookScene, tajukScene, cardsScene, ingatScene, kiniScene } from './b10lib.js';

export default {
  id: 'b10_03',
  file: '03_Bab10_Subtopik_10.2',
  title: 'Persediaan Menyambut Kemerdekaan',
  header: { chip: 'BAB 10 • 10.2', sub: 'Persediaan Menyambut' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (10.2)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    hookScene({
      lines: [{ text: '**75 ribu** bendera ditempah dari **Jepun**!', pause: 0.4 }, 'Untuk apa?'],
      title: '<span class="red">75 000</span><br>BENDERA!', size: 130, stamp: 'DARI JEPUN',
      icons: (D) => [['add', D.person({ hat: 'songkok', prop: 'flag' }), 140, 650, 280], ['add', D.ship(), 560, 690, 380]],
    }),
    tajukScene('10.2', 'Persediaan<br><span class="red">Menyambut</span>', (D) => D.crown()),
    cardsScene({
      id: 'fizikal', head: 'Persediaan <span class="hl">Fizikal</span>',
      lines: ['**Stadium Merdeka** dibina, siap **21 Ogos 1957**, dan istana untuk Yang di-Pertuan Agong.', 'Lagu **Negaraku**, bendera dan **Jata Negara** disahkan, dan **bunga raya** dipilih sebagai bunga kebangsaan.'],
      cards: [['<b>Stadium Merdeka</b> siap<br>21 Ogos 1957', 0, 0.3], ['Lagu kebangsaan <b>Negaraku</b>', 1, 0.2, 'gold'], ['Bendera Persekutuan<br>dijadikan bendera kebangsaan', 1, 1.8], ['<b>Jata Negara</b> · 30 Mei 1957', 1, 3.4], ['<b>Bunga raya</b> bunga kebangsaan', 1, 4.8, 'gold']], gap: 200, y0: 400, fs: 42,
    }),
    cardsScene({
      id: 'sambutan', head: 'Persediaan <span class="hl">Sambutan</span>',
      lines: ['Bandar dihias lampu. Menteri memakai **baju muskat**, dan **300** pegawai belajar protokol.', 'Tiket keretapi pantai timur **habis ditempah**. Rakyat tidak sabar menyambut merdeka!'],
      cards: [['Bandar & Padang Kelab<br><b>dihias lampu</b>', 0, 0.2], ['<b>Baju muskat</b> menteri', 0, 2.2, 'gold'], ['<b>300</b> pegawai kursus protokol', 0, 3.4], ['Tiket keretapi <b>habis</b>!', 1, 1.8, 'gold']], gap: 230, y0: 420, fs: 44,
    }),
    ingatScene(['Semua pihak **bersatu hati** menjayakan hari merdeka. Kita perlu **hargai** perjuangan yang **muafakat**!'], 'Bersatu hati', 'Hargai perjuangan<br>secara muafakat'),
    quizScene('kuiz1', 1, 'Berapa bulan Stadium Merdeka disiapkan?', 'Enam bulan', ['Tiga bulan', 'Enam bulan', 'Dua belas bulan'], 'Jawapannya: Enam bulan!'),
    quizScene('kuiz2', 2, 'Lagu Negaraku berasal daripada lagu negeri mana?', 'Perak', ['Johor', 'Perak', 'Kedah'], 'Jawapannya: Perak, lagu Terang Bulan! Berapa markah anda?'),
    kiniScene('Seterusnya: **detik pemasyhuran** kemerdekaan!', '10.3 Detik Pemasyhuran'),
    END,
  ],
};
