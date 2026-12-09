// HARI 1 (bonus) – Berapa hari lagi?
import { ep, calendar, cta, bd, MUSIC, NOW, RED, GOLD, NAVY } from './wk1lib.js';
export default ep({
  id: 'wk1_d1b', file: 'W1D1b_Berapa_Hari_Lagi', title: 'Berapa Hari Lagi?', chip: 'ULANG KERTAS 1', sub: 'Hari 1 / 30', music: MUSIC(64, 2),
  scenes: [
    {
      id: 'kalendar', bg: 'dots', chrome: true,
      lines: ['Kertas 1 diulang semula. Lebih kurang **tiga puluh hari** lagi!', 'Hari ini, cukup **satu tugasan**: baca Bab satu Tingkatan 4. Dua puluh minit sahaja.', 'Siap? Tanda hari pertama!'],
      board: bd('Kalendar 30 hari', 'HARI 1/30 · Bab 1 T4 · 20 minit'),
      draw(S, { D }) {
        S.text('<span class="red">30</span> hari lagi!', { size: 'h2', x: 60, y: 290, w: 960, align: 'center', ...NOW });
        calendar(S, { y0: 440 });
        S.add(`<div style="width:100%;height:100%;border:9px solid ${GOLD};border-radius:16px;background:rgba(245,201,40,.45);box-sizing:border-box"></div>`, { anim: 'pop', x: 46, y: 436, w: 150, h: 138, at: 1, d: 0.1, sfx: 'ding' });
        S.stamp('HARI INI: BAB 1 · 20 MIN', { x: 60, y: 1230, w: 960, at: 1, d: 0.6, fs: 50, style: 'text-align:center;white-space:nowrap' });
        S.add(D.check(), { anim: 'pop', x: 60, y: 450, w: 100, at: 2, d: 0.2, sfx: 'ding' });
      },
    },
    cta({ say: 'Save video ini. Esok, kita bongkar soalan perangkap!', stamp: 'SAVE &amp; TANDA!' }),
  ],
});
