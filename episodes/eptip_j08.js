// 8 Jan 2027 – 5 pasangan tarikh (berbeza daripada W1D5). Fakta: T4 hlm. 113/116; T5 hlm. 23, 109, 120, 207 (disemak dengan imej buku teks).
import { tip, hookT, pair, cta } from './tipjan.js';
export default tip({
  id: 'tip_j08', file: 'TIP_8Jan_5_Tarikh_Mudah_Tertukar', title: '5 Tarikh yang Mudah Tertukar', sub: '5 Tarikh', music: { key: 62, bpm: 104, variant: 2 },
  scenes: [
    hookT({ say: 'Lima pasangan tarikh ini paling mudah tertukar!', big: '5 TARIKH<br><span class="red">MUDAH</span><br><span class="hl">TERTUKAR</span>', fs: 132, stamp: 'SIMPAN VIDEO INI', draw(S, D) { S.add(D.scroll('1946', { ts: 50 }), { anim: 'pop', at: 1, d: 0, x: 120, y: 790, w: 320, sfx: false }); S.add(D.scroll('1965', { ts: 50 }), { anim: 'pop', at: 1, d: 0.1, x: 640, y: 790, w: 320, sfx: false }); } }),
    pair({ i: 0, n: 1, dd: 'ship', title: 'Penyerahan <span class="hl">1946</span>', l: ['Sarawak', '1 JULAI'], r: ['Sabah', '15 JULAI'], says: ['Satu. Sarawak diserahkan kepada British pada satu Julai 1946.', 'Sabah, lima belas Julai.', 'Sarawak dahulu, Sabah dua minggu kemudian.'], memo: 'SARAWAK DULU, SABAH KEMUDIAN' }),
    pair({ i: 1, n: 2, dd: 'scroll', title: 'Common Law <span class="hl">of England</span>', l: ['Sarawak', '1949'], r: ['Sabah', '1951'], says: ['Dua. Undang-undang Inggeris digunakan di Sarawak melalui ordinan tahun 1949.', 'Sabah, tahun 1951.', 'Sekali lagi, Sarawak dahulu!'], memo: 'SARAWAK 49 ➜ SABAH 51' }),
    pair({ i: 2, n: 3, dd: 'treaty', title: 'Pemisahan <span class="hl">Singapura</span>', l: ['Tandatangan', '7 OGOS'], r: ['Parlimen lulus', '9 OGOS'], says: ['Tiga. Persetujuan Singapura keluar ditandatangani pada tujuh Ogos 1965.', 'Parlimen meluluskannya pada sembilan Ogos.', 'Tandatangan dahulu, lulus kemudian.'], memo: 'TANDATANGAN 7 ➜ LULUS 9' }),
    pair({ i: 3, n: 4, dd: 'swords', title: 'Tamat <span class="hl">konfrontasi</span> 1966', l: ['Diumumkan', '4 OGOS'], r: ['Perjanjian Jakarta', '11 OGOS'], says: ['Empat. Penamatan konfrontasi diumumkan pada empat Ogos 1966.', 'Perjanjian di Jakarta ditandatangani pada sebelas Ogos.', 'Umum dahulu, tandatangan seminggu kemudian.'], memo: 'UMUM 4 ➜ TANDATANGAN 11' }),
    pair({ i: 4, n: 5, dd: 'globe', title: 'Malaysia & <span class="hl">Komanwel</span>', l: ['Mesyuarat (CHOGM)', '1989'], r: ['Sukan Komanwel', '1998'], says: ['Lima. Mesyuarat Ketua-Ketua Negara Komanwel di Malaysia, 1989.', 'Sukan Komanwel, 1998.', 'Lapan sembilan, sembilan lapan. Nombornya terbalik!'], memo: '89 MESYUARAT ⇄ 98 SUKAN' }),
    cta({ say: 'Simpan video ini, dan ulang sebelum tidur. Pasangan mana yang anda selalu tertukar? Komen!', stamp: 'SIMPAN &amp; HAFAL', sub: 'Esok: Set 05 Episod 4' }),
  ],
});
