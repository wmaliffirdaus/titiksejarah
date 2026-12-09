// HARI 4 (bonus) – perkataan bahaya
import { ep, cta, bd, MUSIC, NOW, RED } from './wk1lib.js';
const W = ['SEMUA', 'SENTIASA', 'HANYA', 'TIDAK PERNAH'];
export default ep({
  id: 'wk1_d4b', file: 'W1D4b_Perkataan_Bahaya', title: 'Perkataan Bahaya dalam Pilihan Jawapan', chip: 'KERTAS 1', sub: 'Perkataan Bahaya', music: MUSIC(64, 2),
  scenes: [
    {
      id: 'bahaya', bg: 'dots', chrome: true,
      lines: ['Jumpa perkataan ini dalam pilihan jawapan? **Hati-hati!**', 'Semua.', 'Sentiasa.', 'Hanya.', 'Tidak pernah.', 'Perkataan mutlak selalunya perangkap. Tetapi tetap semak fakta di buku teks!'],
      board: bd('Perkataan bahaya', 'SEMUA · SENTIASA · HANYA · TIDAK PERNAH'),
      draw(S, { D }) {
        S.text('Perkataan <span class="red">BAHAYA</span> ⚠️', { size: 'h2', x: 60, y: 290, w: 960, align: 'center', ...NOW });
        W.forEach((w, i) => {
          S.card(`<div class="t-big" style="font-size:78px;text-align:center;white-space:nowrap">${w}</div>`, { anim: 'pop', x: 130, y: 470 + i * 190, w: 820, at: i + 1, d: 0.05, color: i % 2 ? 'gold' : '', pad: '10px 20px', rot: i % 2 ? 1.5 : -1.5 });
          S.add(D.cross(), { anim: 'stamp', x: 820, y: 490 + i * 190, w: 110, at: i + 1, d: 0.5, sfx: false });
        });
        S.stamp('SEMAK FAKTA!', { x: 100, y: 1260, w: 880, at: 5, d: 0.4, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    cta({ say: 'Save tip ini sebelum latihan! Dan ikuti untuk tip Kertas 1 setiap hari.', stamp: 'SAVE TIP INI' }),
  ],
});
