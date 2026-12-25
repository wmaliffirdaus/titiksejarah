// 11 Jan 2027 – bahagi masa ikut jam sebenar peperiksaan (8.15–9.15 pagi). 45 + 10 + 5 minit = selari dengan Episod Khas Kertas 1.
import { tip, hookT, list, cta } from './tipjan.js';
export default tip({
  id: 'tip_j11', file: 'TIP_11Jan_40_Soalan_1_Jam', title: '40 Soalan, 1 Jam: Cara Bahagi Masa', sub: 'Bahagi Masa', music: { key: 64, bpm: 104, variant: 0 },
  scenes: [
    hookT({ say: 'Empat puluh soalan, satu jam sahaja. Ini cara bahagi masa!', big: '40 SOALAN<br><span class="red">1 JAM</span><br><span class="hl">CUKUP KE?</span>', fs: 138, stamp: 'RABU · 8.15 – 9.15 PAGI', draw(S) { [['45', 'JAWAB', 'gold'], ['10', 'ULANG', ''], ['5', 'SEMAK', 'gold']].forEach(([a, b, c], k) => S.card(`<div class="t-big red" style="font-size:130px;text-align:center;line-height:1">${a}</div><div class="t-label" style="font-size:42px;text-align:center">${b}</div>`, { color: c, notape: true, anim: 'pop', at: 1, d: k * 0.1, x: 60 + k * 330, y: 830, w: 300, rot: k - 1, sfx: false })); } }),
    list({ id: 'jam', i: 0, title: 'Ikut <span class="hl">jam ini</span>', says: ['Lapan lima belas hingga sembilan. Jawab semua soalan yang anda tahu.', 'Sembilan hingga sembilan sepuluh. Kembali kepada soalan yang anda tanda.', 'Lima minit terakhir, semak lorekan. Pastikan nombor soalan dan jawapan sepadan.'], items: [['8.15', '<b>45 minit</b> · jawab yang tahu'], ['9.00', '<b>10 minit</b> · soalan bertanda'], ['9.10', '<b>5 minit</b> · semak lorekan']], stamp: '45 + 10 + 5 = 60 MINIT' }),
    list({ id: 'sangkut', i: 1, title: 'Kalau <span class="red">tersangkut?</span>', says: ['Kalau satu soalan dah lebih seminit, jangan degil!', 'Buang pilihan yang pasti salah, tanda soalan itu, dan terus ke soalan seterusnya.', 'Ingat, soalan susah dan soalan senang, sama-sama satu markah.'], items: [['1', 'Lebih <b>seminit?</b> Berhenti'], ['2', 'Buang yang salah, <b>tanda, lompat</b>'], ['3', 'Susah = senang = <b>1 markah</b>']], stamp: 'JANGAN TINGGAL KOSONG!' }),
    cta({ say: 'Simpan video ini untuk hari Rabu! Soalan jenis apa yang paling makan masa anda? Komen!', stamp: 'SIMPAN UNTUK RABU', sub: 'Esok: semakan malam terakhir' }),
  ],
});
