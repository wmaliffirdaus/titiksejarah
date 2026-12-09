// HARI 3 (bonus) – 1 soalan, 3 saat
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_d3b', file: 'W1D3b_Satu_Soalan_Tiga_Saat', title: '1 Soalan, 3 Saat!', chip: 'KUIZ KERTAS 1', sub: '3 Saat!', music: MUSIC(60, 2),
  scenes: [
    mcq({
      id: 'q', label: '1 SOALAN · 3 SAAT', first: true, count: 3,
      q: 'Perkara 152 Perlembagaan Persekutuan berkaitan…',
      opts: ['Agama Islam', 'Bahasa kebangsaan', 'Kedudukan istimewa Melayu', 'Yang di-Pertuan Agong'], ans: 1,
      qSay: 'Satu soalan, tiga saat! Perkara seratus lima puluh dua Perlembagaan Persekutuan berkaitan…',
      aSay: 'Jawapannya: B! Bahasa kebangsaan. Kedudukan istimewa ialah Perkara seratus lima puluh tiga!',
    }),
    cta({ say: 'Betul? Tag kawan yang selalu keliru Perkara!', stamp: 'TAG KAWAN ANDA' }),
  ],
});
