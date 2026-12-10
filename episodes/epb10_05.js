// BAB 10 · EPISOD 05 – Subtopik 10.4: Kesan Kemerdekaan terhadap Negara Kita. Facts: Buku Teks Tingkatan 4, ms. 242–245.
import { RED, quizScene, END, hookScene, tajukScene, cardsScene, ingatScene, kiniScene } from './b10lib.js';

export default {
  id: 'b10_05',
  file: '05_Bab10_Subtopik_10.4',
  title: 'Kesan Kemerdekaan terhadap Negara Kita',
  header: { chip: 'BAB 10 • 10.4', sub: 'Kesan Kemerdekaan' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 10 (10.4)',
  music: { key: 60, bpm: 100, variant: 1 },
  scenes: [
    hookScene({
      lines: [{ text: 'Apa yang **berubah** selepas merdeka?', pause: 0.4 }, 'Politik, ekonomi dan sosial!'],
      title: 'LEPAS<br><span class="red">MERDEKA…</span>', size: 120, stamp: 'APA BERUBAH?',
      icons: (D) => [['add', D.scales(), 100, 690, 220], ['add', D.coins(), 450, 700, 200], ['add', D.heart(), 790, 700, 190]],
    }),
    tajukScene('10.4', 'Kesan<br><span class="red">Kemerdekaan</span>', (D) => D.coins()),
    cardsScene({
      id: 'politik', head: 'Kesan <span class="hl">Politik</span>',
      lines: ['Negara mengamalkan **Raja Berperlembagaan** dan **Demokrasi Berparlimen**.', 'Tunku ialah Perdana Menteri **pertama**, dengan **Tun Razak** sebagai Timbalan. Buat kali pertama, ada **Menteri Luar**.'],
      cards: [['<b>Raja Berperlembagaan</b>', 0, 0.2], ['<b>Demokrasi Berparlimen</b><br>rakyat pilih kerajaan', 0, 1.8, 'gold'], ['Perdana Menteri pertama:<br><b>Tunku Abdul Rahman</b>', 1, 0.2], ['Timbalan: <b>Tun Razak</b><br>+ <b>Menteri Luar</b> pertama', 1, 3.8, 'gold']], gap: 240, y0: 420, fs: 42,
    }),
    cardsScene({
      id: 'antarabangsa', head: '<span class="hl">Antarabangsa</span>',
      lines: ['Negara diterima menjadi ahli **Komanwel** dan **PBB** pada **17 September 1957**, ahli yang ke lapan puluh dua.', 'Perjanjian pertahanan **AMDA** dengan Britain dimeterai, dan negara menyertai **Blok Sterling**.'],
      cards: [['Ahli <b>Komanwel</b>', 0, 0.4], ['Ahli <b>PBB</b> ke-82<br>17 September 1957', 0, 2.2, 'gold'], ['Perjanjian pertahanan <b>AMDA</b><br>1957', 1, 0.4], ['<b>Blok Sterling</b><br>guna Pound Sterling', 1, 3.2, 'gold']], gap: 240, y0: 420, fs: 42,
    }),
    cardsScene({
      id: 'ekonomi', head: 'Kesan <span class="hl">Ekonomi</span>',
      lines: ['**Rancangan Malaya Pertama**, 1956 hingga 1960. **FELDA** ditubuhkan 1956 untuk memajukan tanah.', '**Bank Negara** beroperasi **26 Januari 1959**, dan **Rancangan Buku Merah** dilancarkan 1961.'],
      cards: [['<b>Rancangan Malaya Pertama</b><br>1956 – 1960', 0, 0.3], ['<b>FELDA</b> · 1956<br>tanah baharu & penempatan', 0, 3.0, 'gold'], ['<b>Bank Negara</b><br>26 Januari 1959', 1, 0.3], ['<b>Buku Merah</b> · 1961<br>kemudahan luar bandar', 1, 3.0, 'gold']], gap: 240, y0: 420, fs: 42,
    }),
    cardsScene({
      id: 'sosial', head: 'Kesan <span class="hl">Sosial</span>',
      lines: ['**Penyata Rahman Talib** menekankan bahasa Melayu. **Dewan Bahasa dan Pustaka** ditubuhkan **22 Jun 1956**.', 'Pada 1957 ada **65 hospital**, dan elektrik serta air bersih diutamakan.'],
      cards: [['<b>Penyata Rahman Talib</b><br>bahasa Melayu bahasa pengantar', 0, 0.3], ['<b>DBP</b> · 22 Jun 1956<br>Johor Bahru', 0, 3.8, 'gold'], ['<b>65 hospital</b> pada 1957', 1, 0.3], ['Elektrik & <b>air bersih</b>', 1, 3.0, 'gold']], gap: 240, y0: 420, fs: 42,
    }),
    ingatScene(['Tempoh awal merdeka penting. Kita perlu **bersyukur** dengan nikmat **kemerdekaan**!'], 'Tempoh awal merdeka<br>amat penting', 'Bersyukur dengan<br>nikmat merdeka'),
    quizScene('kuiz1', 1, 'Pada tahun berapakah negara kita diterima menjadi ahli PBB?', '1957', ['1957', '1959', '1961'], 'Jawapannya: Seribu sembilan ratus lima puluh tujuh!'),
    quizScene('kuiz2', 2, 'Siapakah Timbalan Perdana Menteri yang pertama?', 'Abdul Razak Hussein', ['Abdul Razak Hussein', 'Tan Cheng Lock', 'V. T. Sambanthan'], 'Jawapannya: Abdul Razak Hussein! Berapa markah anda?'),
    kiniScene('Seterusnya: **prinsip kedaulatan** negara!', '10.5 Prinsip Kedaulatan'),
    END,
  ],
};
