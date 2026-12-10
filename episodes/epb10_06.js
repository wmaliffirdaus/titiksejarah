// BAB 10 · EPISOD 06 – Subtopik 10.5: Prinsip Kedaulatan Persekutuan Tanah Melayu. Facts: Buku Teks Tingkatan 4, ms. 246–247.
import { RED, numCard, quizScene, END, hookScene, tajukScene, cardsScene, ingatScene, kiniScene } from './b10lib.js';

export default {
  id: 'b10_06',
  file: '06_Bab10_Subtopik_10.5',
  title: 'Prinsip Kedaulatan Persekutuan Tanah Melayu',
  header: { chip: 'BAB 10 • 10.5', sub: 'Prinsip Kedaulatan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (10.5)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    hookScene({
      lines: [{ text: 'Apa yang menjadikan negara benar-benar **berdaulat**?', pause: 0.4 }, 'Ada **lima** aspek!'],
      title: '<span class="red">5</span> ASPEK<br>KEDAULATAN', size: 118, stamp: 'BERDAULAT!',
      icons: (D) => [['add', D.shield(), 110, 700, 200], ['add', D.crown(), 450, 700, 190], ['add', D.star(), 790, 700, 190]],
    }),
    tajukScene('10.5', 'Prinsip<br><span class="red">Kedaulatan</span>', (D) => D.shield()),
    cardsScene({
      id: 'lima', head: '<span class="hl">Kedaulatan</span> = kuasa tertinggi',
      lines: ['Kedaulatan ialah kuasa tertinggi yang membebaskan negara daripada **kongkongan kuasa luar**.', 'Lima aspek: **wilayah pengaruh**, **kerajaan**, **keunggulan undang-undang**, **lambang**, dan **rakyat**.'],
      cards: [[numCard(1, 'Wilayah pengaruh', RED, 42), 1, 0.4], [numCard(2, 'Kerajaan', RED, 42), 1, 1.8, 'gold'], [numCard(3, 'Keunggulan undang-undang', RED, 42), 1, 2.8], [numCard(4, 'Lambang kebangsaan', RED, 42), 1, 4.4, 'gold'], [numCard(5, 'Rakyat', RED, 42), 1, 5.4]], gap: 190, y0: 410, fs: 42,
    }),
    cardsScene({
      id: 'wilayah', head: 'Wilayah & <span class="hl">Kerajaan</span>',
      lines: ['**Wilayah pengaruh**: sebelas buah negeri dalam Persekutuan Tanah Melayu, setiap satu diketuai Sultan atau Raja, atau Yang Dipertua Negeri.', '**Kerajaan** terbahagi kepada tiga badan: **Perundangan**, **Eksekutif** dan **Kehakiman**.'],
      cards: [['<b>11 negeri</b> dalam Persekutuan<br>Tanah Melayu 1957', 0, 0.3], ['Diketuai <b>Sultan / Raja</b><br>atau Yang Dipertua Negeri', 0, 3.4, 'gold'], ['Badan <b>Perundangan</b><br><b>Eksekutif</b> · <b>Kehakiman</b>', 1, 0.6]], gap: 290, y0: 440, fs: 44,
    }),
    cardsScene({
      id: 'undang', head: 'Undang-undang, Lambang & <span class="hl">Rakyat</span>',
      lines: ['**Perlembagaan 1957** ialah undang-undang tertinggi. **Lambang** seperti Jata Negara, lagu, bendera dan bunga raya ialah jati diri.', '**Rakyat** mendapat **hak asasi**, dan perlu mematuhi perlembagaan.'],
      cards: [['<b>Perlembagaan 1957</b><br>undang-undang tertinggi', 0, 0.3], ['<b>Lambang</b>: Jata Negara, lagu,<br>bendera, bunga raya', 0, 3.6, 'gold'], ['<b>Rakyat</b>: hak asasi +<br>patuhi perlembagaan', 1, 0.4]], gap: 290, y0: 440, fs: 44,
    }),
    ingatScene(['Kedaulatan perlu **dikekalkan** demi kemakmuran. Beri **kesetiaan** yang tidak berbelah bahagi kepada negara!'], 'Kekalkan<br>kedaulatan', 'Setia kepada<br>ibu pertiwi'),
    quizScene('kuiz1', 1, 'Berapakah bilangan aspek kedaulatan negara kita?', 'Lima', ['Tiga', 'Lima', 'Tujuh'], 'Jawapannya: Lima!'),
    quizScene('kuiz2', 2, 'Kerajaan terbahagi kepada tiga badan. Antaranya yang mana?', 'Badan Kehakiman', ['Badan Kehakiman', 'Badan Perniagaan', 'Badan Pelancongan'], 'Jawapannya: Badan Kehakiman! Berapa markah anda?'),
    kiniScene('Seterusnya: **ulang kaji** seluruh Bab 10!', 'Ulang Kaji Bab 10'),
    END,
  ],
};
