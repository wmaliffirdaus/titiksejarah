// 4 Jan 2027 – sambungan "5 soalan PERANGKAP" (12 Dis: 11,294 tontonan). Fakta: Set 03 S27/S31/S32, T5 hlm. 98, 120, 130, 187, 207 (disemak).
import { tip, hookT, trap, cta } from './tipjan.js';
export default tip({
  id: 'tip_j04', file: 'TIP_4Jan_5_Lagi_Soalan_Perangkap', title: '5 Lagi Soalan Perangkap Kertas 1', sub: '5 Perangkap', music: { key: 60, bpm: 104, variant: 1 },
  scenes: [
    hookT({ say: 'Ini lima lagi soalan perangkap. Berapa yang anda boleh jawab?', big: '5 LAGI SOALAN<br><span class="red">PERANGKAP</span><br><span class="hl">KERTAS 1</span>', fs: 120, stamp: 'BERAPA MARKAH ANDA?', draw(S, D) { S.add(D.magnifier(), { anim: 'pop', at: 1, d: 0, x: 170, y: 800, w: 270, sfx: false }); S.add(D.question(), { anim: 'pop', at: 1, d: 0.1, x: 650, y: 790, w: 190, sfx: false, wob: { a: 6, f: 0.8 } }); } }),
    trap({ i: 0, n: 1, dd: 'padi', q: 'Siapa <span class="red">pulihkan</span> tanah terbiar?', l: ['FELDA', '1956'], r: ['FELCRA', '1966'], ans: 1, ask: 'Satu. Siapa pulihkan tanah terbiar? FELDA ke FELCRA?', tell: 'FELCRA! FELDA pula buka tanah baharu.', note: 'FELDA = <b>buka</b> tanah baharu<br>FELCRA = <b class="red">pulih</b> tanah' }),
    trap({ i: 1, n: 2, dd: 'treaty', q: 'Perjanjian damai dengan <span class="red">PKM</span> pada 1989?', l: ['HAT YAI', 'Thailand'], r: ['SRI AMAN', 'Sarawak'], ans: 0, ask: 'Dua. Perjanjian damai dengan Parti Komunis Malaya pada 1989. Hat Yai ke Sri Aman?', tell: 'Hat Yai! Sri Aman di Sarawak, tahun 1973.', note: 'Sarawak = Sri Aman <b>1973</b><br>PKM = <b class="red">Hat Yai 1989</b>' }),
    trap({ i: 2, n: 3, dd: 'shield', q: 'Siapa pengerusi <span class="red">MAGERAN</span>?', l: ['TUNKU', 'Abdul Rahman'], r: ['TUN RAZAK', 'Abdul Razak'], ans: 1, ask: 'Tiga. Siapa pengerusi MAGERAN? Tunku ke Tun Razak?', tell: 'Tun Razak! Dalam MAGERAN ada huruf R. R untuk Razak.', note: 'MAGE<b class="red">R</b>AN ➜ <b class="red">R</b>azak' }),
    trap({ i: 3, n: 4, dd: 'market', q: '<span class="red">PERODUA</span> ditubuhkan pada tahun?', l: ['1993', ''], r: ['1983', ''], ans: 0, ask: 'Empat. Perodua ditubuhkan pada 1993 ke 1983?', tell: '1993! Yang 1983 itu Proton.', note: 'Proton <b>83</b> ➜ Perodua <b class="red">93</b>' }),
    trap({ i: 4, n: 5, dd: 'globe', q: 'Singapura <span class="red">keluar</span> daripada Malaysia pada?', l: ['1963', ''], r: ['1965', ''], ans: 1, ask: 'Lima. Singapura keluar daripada Malaysia pada 1963 ke 1965?', tell: '1965! Tahun 1963, Singapura masuk bersama Malaysia.', note: '<b>1963</b> masuk · <b class="red">1965</b> keluar' }),
    cta({ say: 'Lima per lima? Hebat! Komen markah anda, dan simpan video ini. Esok, kita mula Set lima!', stamp: 'KOMEN MARKAH ?/5', sub: 'Esok: Set 05 Episod 1' }),
  ],
});
