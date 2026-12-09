// HARI 2 (utama) – 5 jenis soalan perangkap Kertas 1
import { ep, hook, steps, cta, MUSIC, NOW, RED, GOLD } from './wk1lib.js';
export default ep({
  id: 'wk1_d2', file: 'W1D2_5_Soalan_Perangkap_Kertas1', title: '5 Jenis Soalan Perangkap Kertas 1', chip: 'KERTAS 1', sub: 'Soalan Perangkap', music: MUSIC(60, 1),
  scenes: [
    hook({
      say: 'Lima jenis soalan **perangkap** dalam Kertas 1. Kenali semuanya sebelum masuk dewan peperiksaan!',
      title: '5 soalan<br><span class="red">PERANGKAP</span>',
      stamp: 'KERTAS 1 · SEJARAH', stampY: 1190,
      draw(S, { D }) { S.add(D.magnifier(), { ...NOW, x: 90, y: 780, w: 300 }); S.add(D.question(), { ...NOW, x: 620, y: 780, w: 200, rot: -8 }); },
    }),
    steps({
      id: 'p12', trans: 'wipe', bg: 'grid', title: 'Perangkap <span class="hl">1–2</span>',
      lines: ['**Pertama, kronologi.** Tulis tahun di tepi setiap peristiwa dahulu, kemudian baru susun. Jangan ikut rasa.', '**Kedua, pernyataan satu hingga empat.** Cari satu pernyataan yang pasti salah, dan buang semua pilihan yang mengandunginya.'],
      items: [{ n: 1, html: '<b>Kronologi</b><br><span style="font-size:40px">tulis tahun dahulu ➜ susun</span>', at: 0, d: 0.3, fs: 44 }, { n: 2, html: '<b>Pernyataan I–IV</b><br><span style="font-size:40px">buang yang pasti salah</span>', at: 1, card: 'gold', fs: 44 }],
      y0: 450, gap: 260,
    }),
    steps({
      id: 'p34', trans: 'paper', title: 'Perangkap <span class="hl">3–4</span>',
      lines: ['**Ketiga, soalan negatif.** Perhatikan perkataan **kecuali** dan **tidak benar**. Bulatkan perkataan itu!', '**Keempat, nombor yang hampir sama.** Perkara seratus lima puluh dua ialah bahasa kebangsaan, tetapi Perkara seratus lima puluh tiga ialah kedudukan istimewa.'],
      items: [{ n: 3, html: '<b>KECUALI / TIDAK BENAR</b><br><span style="font-size:40px">bulatkan perkataan itu</span>', at: 0, d: 0.3 }, { n: 4, html: '<b>Perkara 152 ≠ 153</b><br><span style="font-size:40px">bahasa · kedudukan istimewa</span>', at: 1, card: 'gold' }],
      y0: 450, gap: 260,
    }),
    steps({
      id: 'p5', bg: 'grid', trans: 'flip', title: 'Perangkap <span class="hl">5</span>',
      lines: ['**Kelima, jadual dan pasangan** yang sengaja ditukar. Semak setiap baris, jangan percaya pasangan pertama sahaja.'],
      items: [{ n: 5, html: '<b>Jadual &amp; pasangan</b><br><span style="font-size:40px">semak setiap baris</span>', at: 0, d: 0.4, card: 'gold' }],
      y0: 500,
    }),
    cta({ say: 'Save video ini! Esok, kuiz lima soalan untuk uji diri anda. Soalan perangkap mana yang paling anda risau?', stamp: 'SAVE VIDEO INI', sub: 'Esok: Kuiz 5 soalan' }),
  ],
});
