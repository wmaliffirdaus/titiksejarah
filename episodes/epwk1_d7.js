// HARI 7 (utama) – Soalan nilai dalam Kertas 1
import { ep, hook, steps, rows, cta, MUSIC, NOW, RED } from './wk1lib.js';
export default ep({
  id: 'wk1_d7', file: 'W1D7_Soalan_Nilai_Kertas1', title: 'Soalan Nilai Kertas 1 – Senang Kalau Tahu Formula', chip: 'KERTAS 1', sub: 'Soalan Nilai', music: MUSIC(64, 1),
  scenes: [
    hook({
      say: 'Soalan **nilai** dalam Kertas 1 sebenarnya senang, kalau anda tahu satu formula!',
      title: 'SOALAN<br><span class="red">NILAI</span>', stamp: 'ADA FORMULA!', stampY: 1190,
      draw(S, { D }) { S.add(D.bulb(), { ...NOW, x: 130, y: 780, w: 190 }); S.add(D.heart(), { ...NOW, x: 640, y: 780, w: 220, pulse: [{ at: 0, d: 0.5 }] }); },
    }),
    steps({
      id: 'formula', trans: 'wipe', bg: 'grid', title: 'Formula <span class="hl">2 langkah</span>',
      lines: ['Formula dua langkah.', '**Satu**: cari apa yang tokoh itu lakukan.', '**Dua**: padankan tindakan itu dengan nilai.'],
      items: [{ n: 1, html: '<b>Cari tindakan</b><br><span style="font-size:40px">apa yang dilakukan?</span>' }, { n: 2, html: '<b>Padankan nilai</b><br><span style="font-size:40px">tindakan ➜ nilai</span>', card: 'gold' }],
      y0: 450, gap: 260,
    }),
    rows({
      id: 'contoh', trans: 'paper', title: 'Contoh <span class="hl">padanan</span>',
      lines: ['Contoh. UMNO, MCA dan MIC bergabung dalam Parti Perikatan. Nilainya: **kerjasama**.', 'Seorang gadis menderma gelang emas untuk rombongan Tunku ke London. Nilainya: **patriotisme**.', 'Pemimpin memilih berunding, bukan berperang, untuk merdeka. Nilainya: **rasional**.'],
      items: [{ l: 'Perikatan', r: 'KERJASAMA', at: 0, rf: 48, lf: 38 }, { l: 'Derma gelang emas', r: 'PATRIOTISME', at: 1, rf: 40, lf: 34 }, { l: 'Berunding, bukan berperang', r: 'RASIONAL', at: 2, rf: 48, lf: 32 }],
      y0: 450, gap: 230,
    }),
    cta({ say: 'Pilih nilai yang paling hampir dengan tindakan! Save video ini. Anda boleh sebut satu lagi contoh?', stamp: 'TINDAKAN ➜ NILAI' }),
  ],
});
