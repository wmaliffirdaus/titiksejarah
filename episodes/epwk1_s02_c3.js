// Kunci Jawapan Set 02 · 40 soalan
import { ep, hook, steps, cta, MUSIC } from './wk1lib.js';
const K = [['1–8', 'A · C · B · B · D · A · C · D'], ['9–16', 'B · A · C · D · B · A · D · C'], ['17–24', 'A · B · D · C · B · A · D · C'], ['25–32', 'B · A · D · C · B · A · C · D'], ['33–40', 'A · B · D · C · A · D · B · C']];
const it = (r, k) => `<div style="font-size:34px;line-height:1.1">Soalan ${r}</div><div class="red" style="font-size:44px;white-space:nowrap">${k}</div>`;
export default ep({
  id: 'wk1_s02_c3', file: 'SET02_Kunci_Jawapan_40_Soalan', title: 'Kunci Jawapan Set 02', chip: 'SET 02', sub: 'Kunci Jawapan', music: MUSIC(62, 1),
  scenes: [
    hook({ id: 'hook', say: 'Dah habis Set Dua? Semak kunci jawapan empat puluh soalan di sini!', title: 'KUNCI JAWAPAN<br><span class="red">SET 02</span>', stamp: '40 SOALAN · KERTAS 1', stampY: 1050 }),
    steps({
      id: 'kunci', title: 'SEMAK JAWAPAN ANDA', y0: 430, gap: 235, fs: 40,
      lines: [
        { text: 'Soalan satu hingga lapan.', pause: 0.2 }, { text: 'Satu A. Dua C. Tiga B. Empat B. Lima D. Enam A. Tujuh C. Lapan D.', pause: 0.3 },
        { text: 'Soalan sembilan hingga enam belas.', pause: 0.2 }, { text: 'Sembilan B. Sepuluh A. Sebelas C. Dua belas D. Tiga belas B. Empat belas A. Lima belas D. Enam belas C.', pause: 0.3 },
        { text: 'Soalan tujuh belas hingga dua puluh empat.', pause: 0.2 }, { text: 'A, B, D, C, B, A, D, C.', pause: 0.3 },
        { text: 'Soalan dua puluh lima hingga tiga puluh dua.', pause: 0.2 }, { text: 'B, A, D, C, B, A, C, D.', pause: 0.3 },
        { text: 'Soalan tiga puluh tiga hingga empat puluh.', pause: 0.2 }, { text: 'A, B, D, C, A, D, B, C.', pause: 0.3 },
      ],
      items: K.map(([r, k], i) => ({ n: i + 1, html: it(r, k), at: i * 2 + 1 })),
    }),
    cta({ say: 'Berapa markah anda daripada empat puluh? Komen di bawah!', stamp: 'KOMEN MARKAH ANDA' }),
  ],
});
