// HARI 5 (bonus) – Betul atau salah: satu tarikh
import { ep, mcq, cta, MUSIC } from './wk1lib.js';
export default ep({
  id: 'wk1_d5b', file: 'W1D5b_Betul_atau_Salah', title: 'Betul atau Salah? Satu Tarikh', chip: 'KERTAS 1', sub: 'Betul atau Salah?', music: MUSIC(66, 1),
  scenes: [
    mcq({
      id: 'q', label: 'BETUL ATAU SALAH?', first: true, count: 3, letters: [' ', ' '],
      q: 'Perlembagaan Persekutuan Tanah Melayu berkuat kuasa pada <b>5 Ogos 1957</b>.',
      opts: ['BETUL', 'SALAH'], ans: 1,
      qSay: 'Betul atau salah? Perlembagaan Persekutuan Tanah Melayu berkuat kuasa pada lima Ogos seribu sembilan ratus lima puluh tujuh.',
      aSay: 'Salah! Lima Ogos ialah tarikh Perjanjian Persekutuan. Perlembagaan berkuat kuasa pada tiga puluh satu Ogos seribu sembilan ratus lima puluh tujuh!',
    }),
    cta({ say: 'Anda betul? Komen B atau S, dan tag kawan yang selalu keliru!', stamp: '5 OGOS ≠ 31 OGOS' }),
  ],
});
