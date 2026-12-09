// HARI 5 (utama) – Tarikh yang paling mudah keliru
import { ep, hook, rows, cta, MUSIC, NOW, RED } from './wk1lib.js';
export default ep({
  id: 'wk1_d5', file: 'W1D5_Tarikh_Paling_Keliru', title: 'Tarikh Paling Mudah Keliru', chip: 'KERTAS 1', sub: 'Tarikh Keliru', music: MUSIC(60, 2),
  scenes: [
    hook({
      say: 'Tarikh mana yang paling mudah **keliru**? Jom ingat sekali lagi, empat pasangan penting!',
      title: 'TARIKH<br><span class="red">KELIRU?</span>', stamp: '4 PASANGAN PENTING', stampY: 1190,
      draw(S, { D }) { S.add(D.scroll('1946', { ts: 50 }), { ...NOW, x: 70, y: 780, w: 380 }); S.add(D.scroll('1948', { ts: 50 }), { ...NOW, x: 600, y: 780, w: 380 }); },
    }),
    rows({
      id: 'mu', trans: 'wipe', title: '<span class="hl">1946</span> atau <span class="red">1948</span>?',
      lines: ['**Malayan Union**: tahun seribu sembilan ratus empat puluh enam.', '**Persekutuan Tanah Melayu**: tahun seribu sembilan ratus empat puluh lapan.'],
      items: [{ l: 'Malayan Union', r: '1946', at: 0, d: 0.2 }, { l: 'Persekutuan Tanah Melayu', r: '1948', at: 1, lf: 38 }],
      y0: 480, gap: 240, stamp: { t: 'UNION DULU, PERSEKUTUAN KEMUDIAN', y: 1060, at: 1, d: 1.2, fs: 36 },
    }),
    rows({
      id: 'pr', bg: 'grid', trans: 'paper', title: 'Menuju <span class="hl">pilihan raya</span>',
      lines: ['**Parti Perikatan** dibentuk pada Oktober seribu sembilan ratus lima puluh empat.', '**PRU Persekutuan pertama**: dua puluh tujuh Julai seribu sembilan ratus lima puluh lima.'],
      items: [{ l: 'Parti Perikatan', r: 'OKT 1954', at: 0, rf: 52 }, { l: 'PRU pertama', r: '27 JUL 1955', at: 1, rf: 46 }],
      y0: 480, gap: 240,
    }),
    rows({
      id: 'ppt', trans: 'flip', title: 'Jangan <span class="red">tertukar!</span>',
      lines: ['**Perjanjian Persekutuan** ditandatangani lima Ogos seribu sembilan ratus lima puluh tujuh.', '**Kemerdekaan dan Perlembagaan berkuat kuasa**: tiga puluh satu Ogos seribu sembilan ratus lima puluh tujuh.'],
      items: [{ l: 'Perjanjian Persekutuan', r: '5 OGOS', at: 0, lf: 38, rf: 56 }, { l: 'Merdeka / Perlembagaan', r: '31 OGOS', at: 1, lf: 38, rf: 52 }],
      y0: 480, gap: 240, stamp: { t: 'LIMA ≠ TIGA PULUH SATU', y: 1060, at: 1, d: 1.2, fs: 46 },
    }),
    rows({
      id: 'clc', bg: 'grid', trans: 'paper', title: 'Dua lagi <span class="hl">penting</span>',
      lines: ['**CLC** ditubuhkan pada Januari seribu sembilan ratus empat puluh sembilan.', '**Sistem Ahli**: April seribu sembilan ratus lima puluh satu hingga Jun seribu sembilan ratus lima puluh lima.'],
      items: [{ l: 'CLC', r: 'JAN 1949', at: 0, rf: 52 }, { l: 'Sistem Ahli', r: '1951–1955', at: 1, rf: 48 }],
      y0: 480, gap: 240,
    }),
    cta({ say: 'Save video ini untuk hafal tarikh! Tarikh mana yang paling anda selalu terlupa?', stamp: 'SAVE &amp; HAFAL', sub: 'Esok: Latihan Set 02' }),
  ],
});
