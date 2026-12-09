// HARI 7 (bonus) – Padankan nilai murni
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_d7b', file: 'W1D7b_Padankan_Nilai', title: 'Padankan Nilai Murni', chip: 'KERTAS 1', sub: 'Padankan Nilai', music: MUSIC(60, 1),
  scenes: [
    mcq({
      id: 'q', label: 'PADANKAN NILAI', first: true, count: 3,
      q: 'Pemimpin UMNO, MCA dan MIC bergabung dalam Parti Perikatan. Apakah nilai yang paling sesuai?',
      opts: ['Bersyukur', 'Kerjasama', 'Berdikari', 'Hemah tinggi'], ans: 1,
      qSay: 'Padankan nilai! Pemimpin UMNO, MCA dan MIC bergabung dalam Parti Perikatan. Apakah nilai yang paling sesuai?',
      aSay: 'Jawapannya: B! Kerjasama. Cari tindakannya dahulu: bergabung!',
    }),
    cta({ say: 'Betul? Share dengan rakan sekelas anda!', stamp: 'SHARE DENGAN KAWAN' }),
  ],
});
