// Form 5 series trailer (13 Jan 2027). 10 bab and 52 subtopik counted from the KSSM T5 textbook contents page.
import { makeT5, hook, kad, tanya, RED, GOLD } from './t5lib.js';
import * as A from './t5art.js';
const trailer = makeT5({ bab: 1, name: 'Siri Tingkatan 5', chip: 'TINGKATAN 5', sub: 'Siri baharu', src: 'Sumber: Buku Teks Sejarah Tingkatan 5 KSSM', id: 't5_trailer', file: 'T5_00_Trailer', title: 'Trailer Siri Sejarah Tingkatan 5', coverChip: 'SEJARAH TINGKATAN 5', badge: ['SIRI', 'T5'], coverSub: 'Bab 1 bermula esok!', close: ['b7a', 'f3'], music: { key: 62, variant: 1, bpm: 108 }, scenes: [
  hook({ title: 'SPM <span class="red">2027?</span><br>MULA DARI <span class="hl">SINI!</span>', ic: [(D) => D.book('TING. 5', RED), (D) => D.crown(), (D) => A.jalur(D)], stamp: '10 BAB!', stampAt: [1, 'Sepuluh'],
    lines: ['Anda calon **SPM 2027**? Video ini untuk anda!', '**Sepuluh bab** Sejarah Tingkatan 5. Kita habiskan **bersama-sama**, dari Bab satu.'] }),
  kad({ id: 'isi', head: 'Apa yang anda <span class="hl">dapat?</span>', lines: ['Setiap **subtopik** diterangkan dalam video ringkas, ikut buku teks.', 'Selepas itu, ada **kuiz** untuk uji diri.', 'Hujung minggu pula, latihan **Kertas 1** dan **Kertas 2**.'],
    items: [[(D) => D.bulb(), '<b>52 subtopik</b><br>ikut buku teks', [0, 'subtopik']], [(D) => D.question(), '<b>Kuiz</b> uji diri', [1, 'kuiz'], 'gold'], [(D) => A.kertas(D, 'KERTAS 1', RED), 'Latihan <b>Kertas 1</b>', [2, 'Kertas 1']], [(D) => A.kertas(D, 'KERTAS 2', GOLD), 'Latihan <b>Kertas 2</b>', [2, 'Kertas 2'], 'gold']] }),
  tanya({ q: 'Bab 1 bermula <span class="red">ESOK!</span><br>Siapa nak ikut?', lines: ['Bab satu, **Kedaulatan Negara**, bermula **esok**! Tulis **saya** di komen kalau anda nak ikut!'], at: [0, 'Tulis'], bubble: 'Tulis <b class="red">SAYA</b><br>di komen!' }),
] });
export default { t5_trailer: trailer };
