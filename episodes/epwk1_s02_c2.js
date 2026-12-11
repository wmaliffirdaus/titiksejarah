// Klip Set 02 Bahagian 3 – 3 soalan paling mengelirukan
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_s02_c2', file: 'SET02_Klip_3_Soalan_Mengelirukan', title: '3 Soalan Paling Mengelirukan', chip: 'KUIZ KERTAS 1', sub: '3 Soalan Mengelirukan', music: MUSIC(60, 3),
  scenes: [
    mcq({
      id: 'q1', label: 'SOALAN 1/3', first: true, count: 3,
      q: 'Kewarganegaraan Persekutuan mula diperkenalkan pada tahun…',
      opts: ['1948', '1946', '1957', '1963'], ans: 0,
      qSay: 'Tiga soalan paling mengelirukan! Satu. Kewarganegaraan Persekutuan mula diperkenalkan pada tahun bila?',
      aSay: 'Jawapannya A, 1948! Bukan 1957. Kewarganegaraan Persekutuan bermula dengan Persekutuan Tanah Melayu.',
    }),
    mcq({
      id: 'q2', label: 'SOALAN 2/3', count: 3,
      q: 'Yang manakah <b>Mahkamah Atasan</b>?<br>I Sesyen · II Persekutuan<br>III Majistret · IV Rayuan',
      opts: ['I dan II', 'I dan III', 'II dan IV', 'III dan IV'], ans: 2,
      qSay: 'Dua. Yang manakah Mahkamah Atasan? Sesyen, Persekutuan, Majistret, dan Rayuan.',
      aSay: 'Jawapannya C! Mahkamah Persekutuan dan Mahkamah Rayuan. Sesyen dan Majistret ialah mahkamah bawahan.',
    }),
    mcq({
      id: 'q3', label: 'SOALAN 3/3', count: 3,
      q: 'Peristiwa 30 Ogos 1957: bendera <b>Union Jack</b> diturunkan. Ini menandakan…',
      opts: ['Bermulanya Malayan Union', 'Pembentukan Malaysia', 'Tamatnya pentadbiran British', 'Yang di-Pertuan Agong pertama'], ans: 2,
      qSay: 'Tiga. Pada tiga puluh Ogos 1957, bendera Union Jack diturunkan. Peristiwa itu menandakan apa?',
      aSay: 'Jawapannya C! Tamatnya pentadbiran British. Union Jack turun, bendera kita naik!',
    }),
    cta({ say: 'Berapa betul? Komen markah anda! Latihan penuh Set Dua ada di profil.', stamp: 'KOMEN MARKAH ANDA' }),
  ],
});
