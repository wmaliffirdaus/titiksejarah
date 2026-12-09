// MINGGU ULANG KAJI KERTAS 1 · HARI 1 (utama) – Pelan 30 hari
import { ep, hook, steps, rows, cta, MUSIC, NOW, RED, GOLD, NAVY } from './wk1lib.js';
export default ep({
  id: 'wk1_d1', file: 'W1D1_Pelan_30_Hari_Kertas1', title: 'Kertas 1 Diulang! Pelan 30 Hari', chip: 'ULANG KERTAS 1', sub: 'Pelan 30 Hari', music: MUSIC(62, 1),
  scenes: [
    hook({
      say: 'Sejarah Kertas 1 diulang semula pada **Januari 2027**! Ada lebih kurang **sebulan**. Ini pelan paling mudah!',
      title: 'Kertas 1<br><span class="red">diulang semula!</span>',
      stamp: 'LEBIH KURANG 30 HARI', stampY: 1190,
      draw(S, { D }) {
        S.add(D.book('KERTAS 1', RED, { size: 40, y: 145 }), { ...NOW, x: 90, y: 780, w: 330 });
        S.svg(D.scroll('SPM', { ts: 60 }), { ...NOW, x: 560, y: 780, w: 400, pulse: [{ at: 0, d: 0.5 }] });
      },
    }),
    rows({
      id: 'format', trans: 'wipe', title: 'Ingat <span class="hl">format</span> dahulu',
      lines: ['Ingat format Kertas 1: **empat puluh** soalan objektif, **satu jam**. Maknanya, kira-kira seminit setengah untuk setiap soalan.'],
      items: [{ l: 'Soalan objektif', r: '40', at: 0, d: 0.6 }, { l: 'Masa', r: '1 JAM', at: 0, d: 2.6 }, { l: 'Setiap soalan', r: '≈ 1½ min', at: 0, d: 5.0, rf: 60 }],
    }),
    rows({
      id: 'pelan', bg: 'grid', title: 'Pelan <span class="hl">30 hari</span>',
      lines: ['**Hari satu hingga sepuluh**: Tingkatan 4, satu bab sehari.', '**Hari sebelas hingga dua puluh**: Tingkatan 5, satu bab sehari.', '**Hari dua puluh satu hingga tiga puluh**: latihan penuh, empat puluh soalan.'],
      items: [{ l: 'Hari 1–10', r: 'T4', at: 0 }, { l: 'Hari 11–20', r: 'T5', at: 1 }, { l: 'Hari 21–30', r: 'LATIHAN', at: 2, rf: 52 }],
      stamp: { t: 'SATU BAB SEHARI', y: 1230, at: 2, d: 1.8 },
    }),
    steps({
      id: 'harian', trans: 'flip', title: 'Setiap hari: <span class="red">3 langkah</span>',
      lines: ['Setiap hari cuma **tiga langkah**.', 'Baca nota sepuluh minit.', 'Jawab sepuluh soalan.', 'Dan tulis **satu kesilapan** yang anda buat.'],
      items: [{ html: '<b>Baca nota</b> · 10 minit' }, { html: '<b>Jawab</b> 10 soalan', card: 'gold' }, { html: '<b>Tulis</b> 1 kesilapan' }], gap: 200,
    }),
    cta({ say: 'Save video ini, dan tanda setiap hari yang siap! Esok: lima jenis **soalan perangkap** dalam Kertas 1. Anda mula hari ini, ya?', stamp: 'SAVE &amp; MULA HARI INI', sub: 'Esok: 5 soalan perangkap' }),
  ],
});
