// BAB 10 · EPISOD 04 – Subtopik 10.3: Detik Pemasyhuran Kemerdekaan Negara. Facts: Buku Teks Tingkatan 4, ms. 238–241.
import { RED, quizScene, END, hookScene, tajukScene, cardsScene, ingatScene, kiniScene } from './b10lib.js';

export default {
  id: 'b10_04',
  file: '04_Bab10_Subtopik_10.3',
  title: 'Detik Pemasyhuran Kemerdekaan',
  header: { chip: 'BAB 10 • 10.3', sub: 'Detik Pemasyhuran' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (10.3)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    hookScene({
      lines: [{ text: '**Tengah malam**, semua lampu **dipadamkan**!', pause: 0.4 }, 'Apa yang berlaku di Padang Kelab Selangor?'],
      title: '30 OGOS<br><span class="red">1957</span>', size: 130, stamp: 'TENGAH MALAM',
      icons: (D) => [['add', D.star(), 120, 700, 190], ['add', D.question(), 480, 690, 150], ['add', D.crown(), 760, 710, 200]],
    }),
    tajukScene('10.3', 'Detik<br><span class="red">Pemasyhuran</span>', (D) => D.star()),
    cardsScene({
      id: 'malam', head: '30 Ogos · <span class="hl">Tengah Malam</span>',
      lines: ['Di **Padang Kelab Selangor**, pukul 11:58 malam, semua lampu **dipadamkan**.', 'Tepat **12 tengah malam**, bendera **Union Jack** diturunkan, diiringi lagu **God Save The Queen**.', 'Bendera **Persekutuan Tanah Melayu** dinaikkan, diiringi **Negaraku**. Sorakan **Merdeka** tujuh kali!'],
      cards: [['<b>11:58 malam</b><br>lampu dipadamkan', 0, 0.8], ['<b>12:00</b> Union Jack<br>diturunkan', 1, 0.6, 'gold'], ['<b>12:00</b> bendera Persekutuan<br>Tanah Melayu dinaikkan', 2, 0.2], ['<b>Merdeka!</b> × 7', 2, 3.8, 'gold']], gap: 240, y0: 420, fs: 44,
    }),
    cardsScene({
      id: 'gelaran', head: 'Bapa <span class="hl">Kemerdekaan</span>',
      lines: ['Tunku menerima **Pingat Emas**, dan digelar **Bapa Kemerdekaan Tanah Air**.'],
      cards: [['<b>Pingat Emas</b><br>berkir peta Semenanjung', 0, 0.4], ['Gelaran: <span class="red">Bapa Kemerdekaan<br>Tanah Air</span>', 0, 2.6, 'gold']], gap: 300, y0: 470, fs: 48,
    }),
    cardsScene({
      id: 'stadium', head: '31 Ogos · <span class="hl">Stadium Merdeka</span>',
      lines: ['Pagi **31 Ogos 1957**. Duke of Gloucester menyerahkan **Surat Perlembagaan Serahan Kuasa** kepada Tunku.', 'Pukul **8:15 pagi**, Tunku membaca **Pemasyhuran Kemerdekaan** dan melaungkan **Merdeka** tujuh kali.', 'Bendera dinaikkan, dan **101 das** tembakan dilepaskan.'],
      cards: [['<b>Surat serahan kuasa</b><br>daripada Duke of Gloucester', 0, 1.2], ['<b>8:15 pagi</b><br>Pemasyhuran dibaca', 1, 0.6, 'gold'], ['<b>Merdeka!</b> × 7', 1, 3.4], ['<b>101 das</b> tembakan', 2, 1.6, 'gold']], gap: 240, y0: 420, fs: 44,
    }),
    ingatScene(['Kemerdekaan dicapai melalui **rundingan**, tanpa pertumpahan darah. **Hargai** tokoh nasionalis pelbagai latar belakang!'], 'Merdeka melalui<br>rundingan', 'Hargai tokoh<br>nasionalis'),
    quizScene('kuiz1', 1, 'Pukul berapakah bendera Union Jack diturunkan?', '12 tengah malam', ['12 tengah malam', '8:15 pagi', '11:00 pagi'], 'Jawapannya: Dua belas tengah malam!'),
    quizScene('kuiz2', 2, 'Berapa kali Tunku melaungkan Merdeka di Stadium Merdeka?', 'Tujuh kali', ['Tiga kali', 'Tujuh kali', 'Sepuluh kali'], 'Jawapannya: Tujuh kali! Berapa markah anda?'),
    kiniScene('Seterusnya: **kesan** kemerdekaan terhadap negara kita!', '10.4 Kesan Kemerdekaan'),
    END,
  ],
};
