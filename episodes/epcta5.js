// CTA BANK for the Form 5 series: every product / follow / subscribe line, recorded ONCE and reused by reference (0 credits).
// Never edit a recorded line: add a new one at the END of the list (references are positions). NORMAL prices only.
const RP = { b1: ['RM17.90', 'tujuh belas ringgit sembilan puluh sen'], b2: ['RM15.90', 'lima belas ringgit sembilan puluh sen'], b3: ['RM24.90', 'dua puluh empat ringgit sembilan puluh sen'],
  b4: ['RM34.90', 'tiga puluh empat ringgit sembilan puluh sen'], b5: ['RM12.90', 'dua belas ringgit sembilan puluh sen'], b6: ['RM44.90', 'empat puluh empat ringgit sembilan puluh sen'], b7: ['RM49.90', 'empat puluh sembilan ringgit sembilan puluh sen'] };
export const PRICE = Object.fromEntries(Object.entries(RP).map(([k, v]) => [k, v[0]]));
const P = (b, t) => ({ text: t.replace('$', RP[b][0]), say: t.replace('$', RP[b][1]) });
export const BANK = {
  // ---- TikTok product lines
  b1a: P('b1', 'Nak nota yang tersusun untuk ulang kaji? Pakej Nota Titik Sejarah ada, $. PM kami, ya.'),
  b1b: P('b1', 'Kalau susah nak buat nota sendiri, Pakej Nota Titik Sejarah boleh bantu. Harganya $. PM kami!'),
  b5a: P('b5', 'Suka belajar ikut gambar? Pakej Peta Minda Titik Sejarah ringkaskan setiap bab, $. PM kami, ya.'),
  b5b: P('b5', 'Nak tengok satu bab dalam satu peta? Cuba Pakej Peta Minda Titik Sejarah, $. PM kami!'),
  b2a: P('b2', 'Nak lebih banyak latihan macam ni? Pakej Kertas 1 Titik Sejarah, $. PM kami, ya.'),
  b2b: P('b2', 'Seronok jawab soalan? Dalam Pakej Kertas 1 ada banyak lagi set latihan, $. PM kami!'),
  b3a: P('b3', 'Nak berlatih struktur dan esei? Pakej Kertas 2 Titik Sejarah, $. PM kami, ya.'),
  b4a: P('b4', 'Nak latihan Kertas 1 dan Kertas 2 sekali? Bank Soalan Lengkap Titik Sejarah, $. PM kami, ya.'),
  b6a: P('b6', 'Nak nota dan latihan dalam satu pakej? Pakej Nota dan Bank Soalan, $. PM kami, ya.'),
  b7a: P('b7', 'Nak semuanya sekali? Pakej Lengkap Titik Sejarah ada nota, peta minda dan bank soalan, $. PM kami, ya.'),
  // ---- TikTok follow lines
  f1: 'Simpan video ini untuk ulang kaji, kongsi dengan kawan sekelas, dan follow Titik Sejarah supaya tak terlepas episod seterusnya!',
  f2: 'Rasa terbantu? Follow Titik Sejarah, simpan, dan kongsi. Banyak lagi bab Tingkatan 5 akan datang!',
  f3: 'Follow Titik Sejarah untuk ikut siri Tingkatan 5 sampai habis. Simpan dan kongsi video ini, ya!',
  fq1: 'Berapa markah anda? Tulis di komen! Simpan, kongsi, dan follow Titik Sejarah untuk kuiz seterusnya!',
  fq2: 'Dapat tiga per tiga? Tulis di komen, cabar kawan anda, dan follow Titik Sejarah. Simpan untuk ulang kaji!',
  fb: 'Satu bab lagi selesai! Follow Titik Sejarah untuk bab seterusnya. Simpan dan kongsi video ini, ya!',
  fk: 'Simpan untuk ulang kaji, kongsi dengan rakan SPM anda, dan follow Titik Sejarah untuk latihan minggu depan!',
  // ---- YouTube Shorts: product + subscribe
  y1: P('b1', 'Nota penuh ada dalam Pakej Nota Titik Sejarah, $. Mesej kami di TikTok!'),
  y5: P('b5', 'Peta minda setiap bab ada dalam Pakej Peta Minda Titik Sejarah, $. Mesej kami di TikTok!'),
  y2: P('b2', 'Nak lagi soalan? Pakej Kertas 1 Titik Sejarah, $. Mesej kami di TikTok!'),
  y3: P('b3', 'Nak berlatih Kertas 2? Pakej Kertas 2 Titik Sejarah, $. Mesej kami di TikTok!'),
  s1: 'Like, dan subscribe Titik Sejarah. Jumpa dalam video seterusnya!',
  s2: 'Jawapan anda apa? Tulis di komen, like, dan subscribe Titik Sejarah!',
  // ---- YouTube full chapters
  y7: P('b7', 'Kalau anda mahu ulang kaji lengkap, Pakej Lengkap Titik Sejarah menggabungkan nota, peta minda dan bank soalan. Harganya $. Mesej kami di TikTok.'),
  y4: P('b4', 'Untuk latihan, Bank Soalan Lengkap Titik Sejarah ada soalan Kertas 1 dan Kertas 2. Harganya $. Mesej kami di TikTok.'),
  sL: 'Kalau video ini membantu, tekan like dan subscribe Titik Sejarah, supaya anda tak terlepas bab seterusnya!',
  // ---- end of the syllabus (Bab 10 revision)
  fz: 'Tahniah, sepuluh bab Tingkatan 5 sudah selesai! Simpan, kongsi, dan follow Titik Sejarah untuk latihan seterusnya!',
  sZ: 'Kalau video ini membantu, tekan like dan subscribe Titik Sejarah, untuk lebih banyak ulang kaji Sejarah SPM!',
};
export const ctaLine = (k) => { const i = Object.keys(BANK).indexOf(k); if (i < 0) throw new Error('no CTA line ' + k); const l = BANK[k]; return { ...(typeof l === 'string' ? { text: l } : l), src: ['cta5', i, 0], cta: k }; };
export default {
  id: 'cta5', file: '_cta5_bank', title: 'Bank ayat CTA Tingkatan 5', header: { chip: 'CTA', sub: '' }, src: '', voice: { tempo: 1.14 }, music: { key: 60, bpm: 100, variant: 0 },
  scenes: Object.values(BANK).map((l, i) => ({ id: 'c' + i, lines: [l], draw() {} })),
};
