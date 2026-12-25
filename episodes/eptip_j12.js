// 12 Jan 2027 – malam sebelum Kertas 1 (Rabu 13 Jan, 8.15–9.15 pagi).
import { tip, hookT, list, cta } from './tipjan.js';
export default tip({
  id: 'tip_j12', file: 'TIP_12Jan_Semakan_Malam_Terakhir', title: 'Esok Kertas 1! Semakan Malam Terakhir', sub: 'Malam Terakhir', music: { key: 60, bpm: 100, variant: 2 },
  scenes: [
    hookT({ say: 'Esok harinya! Ini semakan malam terakhir.', big: '<span class="red">ESOK</span><br>KERTAS 1!<br><span class="hl">DAH SEDIA?</span>', fs: 146, stamp: 'RABU · 8.15 PAGI', draw(S, D) { S.add(D.book('SEJARAH', '#C93436', { size: 40, y: 145 }), { anim: 'pop', at: 1, d: 0, x: 170, y: 810, w: 300, sfx: false }); S.add(D.star(), { anim: 'pop', at: 1, d: 0.1, x: 650, y: 820, w: 230, sfx: false, wob: { a: 6, f: 0.8 } }); } }),
    list({ id: 'beg', i: 0, title: 'Masuk <span class="hl">dalam beg</span>', says: ['Satu, kad pengenalan dan slip peperiksaan.', 'Dua, pensel dua B, pemadam dan pengasah.', 'Tiga, jam tangan biasa, supaya anda boleh kawal masa.'], items: [['1', 'Kad pengenalan + <b>slip peperiksaan</b>'], ['2', 'Pensel <b>2B</b>, pemadam, pengasah'], ['3', '<b>Jam tangan</b> biasa']], stamp: 'IKUT ARAHAN SEKOLAH ANDA' }),
    list({ id: 'malam', i: 1, title: 'Malam ini, <span class="red">cukup ini</span>', says: ['Baca semula nota ringkas dan soalan yang anda pernah salah.', 'Jangan buka topik baharu.', 'Kemudian, tidur awal. Otak yang segar lebih mudah ingat!'], items: [['✓', 'Nota ringkas + <b>soalan yang salah</b>'], ['✗', 'Topik <b>baharu</b>'], ['✓', '<b>Tidur awal</b>']], stamp: 'TENANG. ANDA DAH BERUSAHA.' }),
    cta({ say: 'Semoga berjaya, semua calon! Komen, saya boleh, dan tag kawan yang ambil peperiksaan esok.', stamp: 'KOMEN: SAYA BOLEH!', sub: 'Semoga berjaya!' }),
  ],
});
