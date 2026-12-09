// HARI 2 (bonus) – satu soalan perangkap: kronologi
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_d2b', file: 'W1D2b_Perangkap_Kronologi', title: 'Soalan Perangkap: Kronologi', chip: 'KERTAS 1', sub: 'Perangkap Kronologi', music: MUSIC(66, 2),
  scenes: [
    mcq({
      id: 'q', label: 'SOALAN PERANGKAP', first: true, count: 5,
      q: 'Susun ikut kronologi:<br><b>P</b> Perjanjian Persekutuan 1957<br><b>Q</b> Penubuhan Parti Perikatan<br><b>R</b> PRU Persekutuan pertama<br><b>S</b> Suruhanjaya Reid',
      opts: ['P, Q, R, S', 'Q, R, S, P', 'Q, S, R, P', 'R, Q, S, P'], ans: 1,
      qSay: 'Soalan perangkap! Susun ikut kronologi: Perjanjian Persekutuan, Parti Perikatan, PRU pertama, dan Suruhanjaya Reid.',
      aSay: 'Jawapannya B! Perikatan Oktober 1954, PRU Julai 1955, Suruhanjaya Reid 1956, dan Perjanjian Persekutuan Ogos 1957. Tulis tahun dahulu!',
    }),
    cta({ say: 'Betul? Komen jawapan anda! Tip penuh ada di video utama.', stamp: 'TULIS TAHUN DAHULU' }),
  ],
});
