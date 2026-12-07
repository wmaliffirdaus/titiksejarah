// BAB 9 · EPISOD 06 – Ulang Kaji Bab 9: Perlembagaan Persekutuan Tanah Melayu 1957 (≈ 2.5 min)
// Chapter 1 series template (episodes/ep06.js). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 216–225.
import { NAVY, GOLD, RED, PAPER, NOW, END } from './b4lib.js';

function quiz(S, D, n, q, a, opts) {
  S.add(`<span class="pill" style="font-size:36px">SOALAN ${n}/3</span>`, { anim: 'pop', x: 60, y: 300, w: 400, at: 0, d: -0.3 });
  S.card(`<div class="t-h3" style="font-size:52px">${q}</div>`, { tear: true, anim: 'slideU', x: 60, y: 390, w: 960, at: 0, d: 0.1 });
  opts.forEach((o, i) => S.card(`<div class="t-body" style="font-size:42px"><b>${'ABC'[i]}.</b> ${o}</div>`, { anim: 'slideR', x: 100, y: 680 + i * 130, w: 880, at: 0, d: 1.2 + i * 0.3, pad: '10px 22px', notape: true, sfx: 'swish' }));
  ['3', '2', '1'].forEach((c, i) => S.add(`<div style="width:130px;height:130px;border-radius:50%;background:#F5C928;border:6px solid #172C63;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:76px;color:#172C63">${c}</div>`, { anim: 'pop', x: 860, y: 260, w: 130, at: 0.999, d: 0.15 + i, out: { at: 0.999, d: 1.1 + i }, sfx: 'pop' }));
  const ai = opts.indexOf(a);
  S.add(D.check(), { anim: 'pop', x: 900, y: 690 + ai * 130, w: 80, at: 1, sfx: 'ding' });
  S.stamp(`JAWAPAN: ${a}`, { x: 40, y: 1100, w: 1000, at: 1, d: 0.1, fs: Math.min(44, Math.floor(1450 / (a.length + 9))), rot: -2, style: 'text-align:center;white-space:nowrap' });
}
// one summary page per subtopic: pill + title + 2–3 key cards revealed on cue
function summary(S, n, title, cards) {
  S.add(`<span class="pill">${n}</span>`, { anim: 'pop', x: 60, y: 295, w: 200, at: 0, d: -0.3 });
  S.text(title, { size: 'h3', x: 200, y: 300, w: 820, at: 0, d: -0.1 });
  cards.forEach(([html, at, color], i) => S.card(`<div class="t-body" style="font-size:44px;line-height:1.3">${html}</div>`, { anim: i % 2 ? 'slideR' : 'slideL', x: 60, y: 430 + i * 260, w: 960, at, color: color || '', rot: i % 2 ? 1 : -1, pad: '20px 26px' }));
}

export default {
  id: 'b9_06',
  file: '06_Bab9_Ulang_Kaji',
  title: 'Perlembagaan 1957 – Apa Yang Kita Perlu Ingat?',
  header: { chip: 'BAB 9 • ULANG KAJI', sub: 'Wajib Ingat!' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 9',
  music: { key: 64, bpm: 104, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [{ text: 'Ada ujian Sejarah? Jom ulang kaji **seluruh Bab 9** dalam satu video!', pause: 0.3 }],
      board: { name: 'Hook – ulang kaji pantas', visual: 'Frame pertama lengkap: tajuk "Ujian Sejarah?", skrol & buku "BAB 9"; cop "ULANG KAJI BAB 9".', doodle: 'Skrol, buku, cop.', text: '"Ujian Sejarah?" · ULANG KAJI BAB 9', anim: 'Skrol berdenyut; cop dihentak.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('Ujian <span class="red">Sejarah</span>?', { size: 'title', x: 60, y: 300, w: 960, align: 'center', ...NOW });
        S.svg(D.scroll('1957', { ts: 60 }), { ...NOW, x: 90, y: 470, w: 400, pulse: [{ at: 0, d: 0.5 }] });
        S.add(D.book('BAB 9', RED, { size: 40, y: 145 }), { ...NOW, x: 600, y: 470, w: 300 });
        S.stamp('ULANG KAJI BAB 9', { x: 140, y: 920, w: 800, at: 0, d: 2.2, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.text('Perlembagaan 1957', { size: 'h3', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 2.8 });
      },
    },
    {
      id: 's91', transition: 'wipe',
      lines: ['Sembilan titik satu: rombongan Tunku belayar dari **Singapura**, 1 Januari 1956. Rundingan di **Lancaster House**, dan **Perjanjian Kemerdekaan** pada 8 Februari 1956.'],
      board: { name: 'Ringkasan 9.1', visual: 'Pil 9.1; dua kad.', doodle: 'Kad.', text: '9.1 · 1 Jan 1956 M.V. Asia · Lancaster House 18 Jan–6 Feb 1956 · Perjanjian Kemerdekaan 8 Feb 1956 · Melaka 20 Feb 1956 – merdeka 31 Ogos 1957', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '9.1', 'Rundingan Kemerdekaan', [
          ['<span class="hl">London</span> · Lancaster House <span class="tw red" style="font-size:28px">1956</span>', 0.1],
          ['Perjanjian Kemerdekaan<br><span class="tw red" style="font-size:28px">8 FEBRUARI 1956</span>', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's92', bg: 'grid', transition: 'paper',
      lines: ['Sembilan titik dua: **Suruhanjaya Reid**, lima anggota dari Britain, Australia, India dan Pakistan. **Tujuh terma rujukan**, dan **118 perjumpaan**.'],
      board: { name: 'Ringkasan 9.2', visual: 'Pil 9.2; dua kad.', doodle: 'Kad.', text: '9.2 · Suruhanjaya Reid dibentuk 8 Mac 1956 · 5 anggota · 7 terma rujukan · 118 perjumpaan', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '9.2', 'Suruhanjaya Reid', [
          ['<span class="hl">5 anggota</span> · Lord Reid pengerusi', 0.1],
          ['<b>7 terma rujukan</b><br>118 perjumpaan', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's93', transition: 'flip',
      lines: ['Sembilan titik tiga: **131 memorandum**. Draf ada **jus soli**. Rombongan kedua ke London **9 Mei 1957**, dan perlembagaan berkuat kuasa **31 Ogos 1957**.'],
      board: { name: 'Ringkasan 9.3', visual: 'Pil 9.3; dua kad.', doodle: 'Kad.', text: '9.3 · 131 memorandum · draf (jus soli, Dewan Negara + Dewan Rakyat) · 9 Mei 1957 · 27 Ogos lulus · 31 Ogos 1957 berkuat kuasa', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '9.3', 'Langkah Penggubalan', [
          ['<span class="hl">131</span> memorandum · draf <b>jus soli</b>', 0.1],
          ['<span class="tw red" style="font-size:28px">31 OGOS 1957</span><br>Perlembagaan berkuat kuasa', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's94', bg: 'grid', transition: 'paper',
      lines: ['Sembilan titik empat: Perjanjian Persekutuan, **5 Ogos 1957**, di King\'s House. **Lima inti pati**: raja, kewarganegaraan, kedudukan istimewa, Islam dan bahasa Melayu.'],
      board: { name: 'Ringkasan 9.4', visual: 'Pil 9.4; dua kad.', doodle: 'Kad.', text: '9.4 · 5 Ogos 1957 King\'s House · 5 inti pati: Raja Berperlembagaan, kewarganegaraan, kedudukan istimewa, Islam, bahasa Melayu', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '9.4', 'Perjanjian Persekutuan', [
          ['<span class="tw red" style="font-size:28px">5 OGOS 1957</span> · King\'s House', 0.1],
          ['<span class="hl">5 inti pati</span> perlembagaan', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 'perkara', transition: 'paper',
      lines: ['Perkara wajib ingat! **Perkara 3**: agama Islam. **Perkara 152**: bahasa kebangsaan. **Perkara 153**: kedudukan istimewa orang Melayu. Dan **Perkara 32**: Yang di-Pertuan Agong!'],
      board: { name: 'Perkara perlembagaan – jangan keliru!', visual: 'Empat kad perkara dengan makna.', doodle: 'Kad.', text: 'Perkara 3 – agama Islam · Perkara 32 – Yang di-Pertuan Agong · Perkara 152 – bahasa kebangsaan · Perkara 153 – kedudukan istimewa Melayu', anim: 'Kad meluncur mengikut sebutan.' },
      draw(S) {
        S.text('Perkara <span class="hl">jangan keliru!</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const t = [['PERKARA 3', 'agama Islam', 0.6], ['PERKARA 152', 'bahasa kebangsaan', 2.6], ['PERKARA 153', 'kedudukan istimewa', 5.0], ['PERKARA 32', 'Yang di-Pertuan Agong', 7.4]];
        t.forEach(([n, r, d], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:40px;white-space:nowrap">${n}</div><div class="t-body red" style="font-size:32px;white-space:nowrap">${r}</div></div>`, { anim: 'slideL', x: 60, y: 420 + i * 160, w: 960, at: 0, d, pad: '14px 22px', color: i === 1 ? 'gold' : '' }));
      },
    },
    {
      id: 'q1', bg: 'grid', transition: 'wipe',
      lines: [{ text: 'Kuiz! Soalan satu: Siapakah pengerusi Suruhanjaya Reid?', pause: 3.4 }, 'Jawapannya: Lord Reid!'],
      board: { name: 'Kuiz 1', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 1/3 · A. Lord Reid · B. Ivor Jennings · C. McKell · JAWAPAN: A', anim: 'Seperti kuiz Bab 8.' },
      draw(S, { D }) { quiz(S, D, 1, 'Siapakah pengerusi Suruhanjaya Reid?', 'Lord Reid', ['Lord Reid', 'Ivor Jennings', 'William McKell']); },
    },
    {
      id: 'q2', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan dua: Bilakah Perjanjian Persekutuan Tanah Melayu ditandatangani?', pause: 3.4 }, 'Jawapannya: 5 Ogos 1957!'],
      board: { name: 'Kuiz 2', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 2/3 · A. 8 Februari 1956 · B. 5 Ogos 1957 · C. 31 Ogos 1957 · JAWAPAN: B', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 2, 'Bilakah Perjanjian Persekutuan ditandatangani?', '5 Ogos 1957', ['8 Februari 1956', '5 Ogos 1957', '31 Ogos 1957']); },
    },
    {
      id: 'q3', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan tiga: Perkara berapakah yang menjaga kedudukan istimewa orang Melayu?', pause: 3.4 }, 'Jawapannya: Perkara 153! Berapa markah anda?'],
      board: { name: 'Kuiz 3', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 3/3 · A. Perkara 3 · B. Perkara 152 · C. Perkara 153 · JAWAPAN: C', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 3, 'Perkara berapakah menjaga kedudukan istimewa Melayu?', 'Perkara 153', ['Perkara 3', 'Perkara 152', 'Perkara 153']); },
    },
    {
      id: 'penutup', transition: 'zoom',
      lines: ['Tonton semula Episod 1 hingga 5 untuk faham lebih mendalam. Terima kasih kerana belajar bersama **Titik Sejarah**!'],
      tail: 0.8,
      board: { name: 'Penutup siri', visual: 'Maskot rasmi besar; lima kad episod; "Terima kasih!".', doodle: 'Pelekat maskot, pil episod, bintang.', text: 'Tonton semula: EP1 Intro · EP2 9.1 · EP3 9.2 · EP4 9.3 · EP5 9.4 · Terima kasih!', anim: 'Maskot zoom; pil pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.mascot({ x: 290, y: 300, w: 480, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
        const eps = ['EP1 Intro', 'EP2 · 9.1', 'EP3 · 9.2', 'EP4 · 9.3', 'EP5 · 9.4'];
        eps.forEach((e, i) => S.add(`<span class="pill" style="font-size:30px;background:${i % 2 ? '#FFFDF7' : '#F5C928'};white-space:nowrap">${e}</span>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 840 + Math.floor(i / 3) * 95, w: 320, at: 0, d: 0.6 + i * 0.3, sfx: 'pop' }));
        S.text('Terima kasih!<br><span class="red">Jumpa lagi!</span>', { size: 'h2', x: 60, y: 1060, w: 960, align: 'center', at: 0, d: 3.5 });
        S.add(D.star(), { anim: 'pop', x: 860, y: 1070, w: 110, at: 0, d: 4, pulse: [{ at: 0, d: 4.5 }], sfx: false });
      },
    },
    END,
  ],
};
