// HARI 4 (utama) – 5 teknik buang jawapan salah
import { ep, hook, steps, cta, MUSIC, NOW, RED } from './wk1lib.js';
export default ep({
  id: 'wk1_d4', file: 'W1D4_Teknik_Buang_Jawapan_Salah', title: 'Teknik Buang Jawapan Salah', chip: 'KERTAS 1', sub: '5 Teknik Menjawab', music: MUSIC(62, 1),
  scenes: [
    hook({
      say: 'Tak tahu jawapan? Guna **lima teknik** ini dalam Kertas 1!',
      title: 'TAK TAHU<br><span class="red">JAWAPAN?</span>', stamp: '5 TEKNIK PANTAS', stampY: 1190,
      draw(S, { D }) { S.add(D.question(), { ...NOW, x: 140, y: 780, w: 190, rot: -8 }); S.add(D.cross(), { ...NOW, x: 600, y: 780, w: 200 }); },
    }),
    steps({
      id: 't12', trans: 'wipe', bg: 'grid', title: 'Teknik <span class="hl">1–2</span>',
      lines: ['**Satu**: baca soalan dahulu, tutup pilihan, dan teka jawapan sendiri.', '**Dua**: buang pilihan yang jelas salah, seperti tokoh atau tahun dari zaman lain.'],
      items: [{ n: 1, html: '<b>Baca soalan dahulu</b><br><span style="font-size:40px">tutup pilihan, teka sendiri</span>', at: 0, d: 0.3 }, { n: 2, html: '<b>Buang yang jelas salah</b><br><span style="font-size:40px">tokoh / tahun zaman lain</span>', at: 1, card: 'gold' }],
      y0: 450, gap: 260,
    }),
    steps({
      id: 't34', trans: 'paper', title: 'Teknik <span class="hl">3–4</span>',
      lines: ['**Tiga**: hati-hati perkataan **semua**, **sentiasa** dan **tidak pernah**. Selalunya itu perangkap.', '**Empat**: soalan sukar? Tanda, lompat, dan kembali kemudian. Anda ada kira-kira seminit setengah untuk setiap soalan.'],
      items: [{ n: 3, html: '<b>SEMUA · SENTIASA</b><br><span style="font-size:40px">selalunya perangkap</span>', at: 0, d: 0.3 }, { n: 4, html: '<b>Sukar? Tanda &amp; lompat</b><br><span style="font-size:40px">≈ 1½ minit satu soalan</span>', at: 1, card: 'gold' }],
      y0: 450, gap: 260,
    }),
    steps({
      id: 't5', bg: 'grid', trans: 'flip', title: 'Teknik <span class="hl">5</span>',
      lines: ['**Lima**: jangan tinggalkan kosong! Tiada markah ditolak untuk jawapan yang salah.'],
      items: [{ n: 5, html: '<b>Jangan kosongkan!</b><br><span style="font-size:40px">tiada markah ditolak</span>', at: 0, d: 0.4, card: 'gold' }], y0: 500,
    }),
    cta({ say: 'Save video ini sebelum latihan esok! Teknik mana yang paling berguna untuk anda?', stamp: 'SAVE TEKNIK INI' }),
  ],
});
