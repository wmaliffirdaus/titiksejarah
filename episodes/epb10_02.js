// BAB 10 · EPISOD 02 – Subtopik 10.1: Pengertian Kemerdekaan (+ kuiz mini). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 234–235.
import { RED, quizScene, END, hookScene, tajukScene, cardsScene, ingatScene, kiniScene } from './b10lib.js';

export default {
  id: 'b10_02',
  file: '02_Bab10_Subtopik_10.1',
  title: 'Pengertian Kemerdekaan',
  header: { chip: 'BAB 10 • 10.1', sub: 'Pengertian Kemerdekaan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (10.1)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    hookScene({
      lines: [{ text: 'Merdeka! Tetapi apakah **ertinya**?', pause: 0.4 }, 'Setiap tokoh ada **takrif** sendiri!'],
      title: 'MERDEKA<br><span class="red">= ?</span>', size: 130, stamp: 'APA ERTINYA?',
      icons: (D) => [['add', D.crown(), 90, 700, 190], ['add', D.star(), 440, 690, 190], ['add', D.question(), 820, 700, 140]],
    }),
    tajukScene('10.1', 'Pengertian<br><span class="red">Kemerdekaan</span>', (D) => D.scroll('MERDEKA', { ts: 26 })),
    cardsScene({
      id: 'kamus', head: 'Menurut <span class="hl">Kamus Dewan</span>',
      lines: ['Merdeka ialah bebas daripada **penjajahan**, kurungan atau naungan.', 'Negara merdeka ialah negara **berdaulat**, yang mempunyai **kuasa tertinggi**.'],
      cards: [['Bebas daripada <span class="hl">penjajahan</span>,<br>kurungan atau naungan', 0, 0.3], ['Negara <span class="hl">berdaulat</span><br>= kuasa tertinggi', 1, 0.3, 'gold']], gap: 330, y0: 470, fs: 52,
    }),
    cardsScene({
      id: 'tokoh', head: 'Takrif <span class="hl">tokoh</span>',
      lines: ['**Tunku Abdul Rahman**: kemerdekaan ibarat **tempat perhentian** dalam perjalanan yang jauh.', '**Gandhi**: merangkumi politik, ekonomi dan moral. **Mahathir**: menghayati semangat **jiwa merdeka**.'],
      cards: [['<b>Tunku</b><br>tempat perhentian dalam perjalanan jauh', 0, 0.2], ['<b>Gandhi</b><br>politik, ekonomi dan moral', 1, 0.2, 'gold'], ['<b>Mahathir</b><br>semangat <span class="red">jiwa merdeka</span>', 1, 3.6]], gap: 280, y0: 430,
    }),
    ingatScene(['Merdeka memberi hak **menentukan sendiri** hala tuju negara. Kenali **sejarah** untuk kukuhkan **jati diri**!'], 'Tentukan sendiri<br>hala tuju negara', 'Kenali sejarah<br>= jati diri'),
    quizScene('kuiz1', 1, 'Siapakah menyifatkan kemerdekaan ibarat tempat perhentian dalam perjalanan yang jauh?', 'Tunku Abdul Rahman', ['Soekarno', 'Tunku Abdul Rahman', 'Nelson Mandela'], 'Jawapannya: Tunku Abdul Rahman!'),
    quizScene('kuiz2', 2, 'Negara yang merdeka juga bermakna negara yang apa?', 'Berdaulat', ['Berdaulat', 'Dijajah', 'Bergantung'], 'Jawapannya: Berdaulat! Berapa markah anda?'),
    kiniScene('Seterusnya: **persediaan** menyambut kemerdekaan!', '10.2 Persediaan Menyambut'),
    END,
  ],
};
