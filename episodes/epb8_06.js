// BAB 8 · EPISOD 06 – Ulang Kaji Bab 8: Pilihan Raya (≈ 2.5 min)
// Chapter 1 series template (episodes/ep06.js). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 194–207.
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
  id: 'b8_06',
  file: '06_Bab8_Ulang_Kaji',
  title: 'Pilihan Raya – Apa Yang Kita Perlu Ingat?',
  header: { chip: 'BAB 8 • ULANG KAJI', sub: 'Wajib Ingat!' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 8',
  music: { key: 64, bpm: 104, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [{ text: 'Ada ujian Sejarah? Jom ulang kaji **seluruh Bab 8** dalam satu video!', pause: 0.3 }],
      board: { name: 'Hook – ulang kaji pantas', visual: 'Frame pertama lengkap: tajuk "Ujian Sejarah?", jam loceng & buku "BAB 8"; cop "ULANG KAJI BAB 8".', doodle: 'Jam loceng, buku, cop.', text: '"Ujian Sejarah?" · ULANG KAJI BAB 8', anim: 'Jam berdenyut; cop dihentak.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('Ujian <span class="red">Sejarah</span>?', { size: 'title', x: 60, y: 300, w: 960, align: 'center', ...NOW });
        S.add(`<svg viewBox="0 0 240 260"><circle cx="120" cy="140" r="96" fill="#FFFDF7" stroke="${NAVY}" stroke-width="8"/><circle cx="50" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><circle cx="190" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><path d="M120 140 V80 M120 140 L160 160" stroke="${NAVY}" stroke-width="9" stroke-linecap="round"/><path d="M60 240 L80 215 M180 240 L160 215" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/></svg>`, { ...NOW, x: 130, y: 470, w: 300, pulse: [{ at: 0, d: 1.1 }] });
        S.add(D.book('BAB 8', RED, { size: 40, y: 145 }), { ...NOW, x: 600, y: 470, w: 300 });
        S.stamp('ULANG KAJI BAB 8', { x: 140, y: 920, w: 800, at: 0, d: 2.2, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.text('Pilihan Raya', { size: 'h3', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 2.8 });
      },
    },
    {
      id: 's81', transition: 'wipe',
      lines: ['Lapan titik satu: pilihan raya pertama di **George Town**, 1951. Kuala Lumpur, 1952, menyaksikan kerjasama **UMNO-MCA**. Pilihan raya negeri pada 1954.'],
      board: { name: 'Ringkasan 8.1', visual: 'Pil 8.1; dua kad.', doodle: 'Kad.', text: '8.1 · George Town 1951 (pertama) · Kuala Lumpur Feb 1952 – UMNO-MCA 9/12 · PR negeri 1954 – Perikatan 226/268 · Kuching 1956 · Sabah 16 Dis 1962', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '8.1', 'Perkembangan Pilihan Raya', [
          ['<span class="hl">George Town</span> <span class="tw red" style="font-size:28px">1951</span> · pertama!', 0.1],
          ['Kuala Lumpur 1952 · <b>UMNO + MCA</b><br>Pilihan raya negeri 1954', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's82', bg: 'grid', transition: 'paper',
      lines: ['Lapan titik dua: rombongan Tunku ke London, **52 ahli** dipilih, dan hari mengundi pada **27 Julai 1955**. Perikatan menang **51 daripada 52** kerusi.'],
      board: { name: 'Ringkasan 8.2', visual: 'Pil 8.2; dua kad.', doodle: 'Kad.', text: '8.2 · London 21 April 1954 · 52 ahli dipilih · 27 Julai 1955 · Perikatan 51/52', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '8.2', 'PRU Pertama', [
          ['Rombongan ke <b>London</b> · <span class="hl">52 ahli</span> dipilih', 0.1],
          ['<span class="tw red" style="font-size:28px">27 JULAI 1955</span><br>Perikatan menang <b>51/52</b>', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's83', transition: 'flip',
      lines: ['Lapan titik tiga: **Tunku Abdul Rahman** menjadi Ketua Menteri. MPP 1955 ada **100 ahli**, 52 dipilih rakyat, dan Sistem Ahli dimansuhkan.'],
      board: { name: 'Ringkasan 8.3', visual: 'Pil 8.3; dua kad.', doodle: 'Kad.', text: '8.3 · Tunku Ketua Menteri · MPP 1948 77 ahli vs MPP 1955 100 ahli (52 dipilih) · Sistem Ahli dimansuhkan · perasmian 31 Ogos 1955', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '8.3', 'Majlis Perundangan', [
          ['<span class="hl">Tunku</span> · Ketua Menteri pertama', 0.1],
          ['MPP 1955: <b>100 ahli</b>, <span class="hl">52 dipilih</span>', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's84', bg: 'grid', transition: 'paper',
      lines: ['Lapan titik empat: kabinet pertama, **10 menteri**, diumumkan pada **4 Ogos 1955**. Ia berasaskan Model Westminster, dan mengurangkan kuasa British.'],
      board: { name: 'Ringkasan 8.4', visual: 'Pil 8.4; dua kad.', doodle: 'Kad.', text: '8.4 · Kabinet pertama 4 Ogos 1955 · 10 menteri + 3 pegawai British · Model Westminster · kurangkan kuasa British · batalkan kuasa veto', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '8.4', 'Kabinet Pertama', [
          ['<span class="hl">10 menteri</span> · <span class="tw red" style="font-size:28px">4 OGOS 1955</span>', 0.1],
          ['<b>Model Westminster</b> · kurangkan kuasa British', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 'tokoh', transition: 'paper',
      lines: ['Tokoh wajib ingat! **Tunku** ketuai rombongan ke London. **Siti Rahmah Kassim** derma gelang emas. **MacGillivray** umumkan kabinet. Dan **Halimaton Abd Majid**, ahli wanita pertama MPP.'],
      board: { name: 'Tokoh – jangan keliru!', visual: 'Empat kad tokoh berpasangan dengan peranan.', doodle: 'Kad.', text: 'Tunku Abdul Rahman – rombongan London, Ketua Menteri · Siti Rahmah Kassim – gelang emas · Sir Donald MacGillivray – umumkan kabinet · Halimaton Abd Majid – ahli wanita pertama MPP', anim: 'Kad ditampal mengikut nama.' },
      draw(S) {
        S.text('Tokoh <span class="hl">jangan keliru!</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const t = [['TUNKU ABDUL RAHMAN', 'rombongan London', 0.6], ['SITI RAHMAH KASSIM', 'gelang emas', 2.6], ['DONALD MACGILLIVRAY', 'umum kabinet', 4.6], ['HALIMATON ABD MAJID', 'wanita pertama MPP', 6.4]];
        t.forEach(([n, r, d], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:36px;white-space:nowrap">${n}</div><div class="t-body red" style="font-size:32px;white-space:nowrap">${r}</div></div>`, { anim: 'slideL', x: 60, y: 420 + i * 160, w: 960, at: 0, d, notape: true, pad: '12px 22px', color: i % 2 ? '' : 'gold' }));
      },
    },
    {
      id: 'q1', bg: 'grid', transition: 'wipe',
      lines: [{ text: 'Kuiz! Soalan satu: Berapa umur minimum pengundi pada 1955?', pause: 3.4 }, 'Jawapannya: 21 tahun!'],
      board: { name: 'Kuiz 1', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 1/3 · A. 18 tahun · B. 21 tahun · C. 25 tahun · JAWAPAN: B', anim: 'Seperti kuiz Bab 7.' },
      draw(S, { D }) { quiz(S, D, 1, 'Berapa umur minimum pengundi pada 1955?', '21 tahun', ['18 tahun', '21 tahun', '25 tahun']); },
    },
    {
      id: 'q2', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan dua: Siapakah Setiausaha Tanah Jajahan yang berunding dengan Tunku?', pause: 3.4 }, 'Jawapannya: Oliver Lyttelton!'],
      board: { name: 'Kuiz 2', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 2/3 · A. Oliver Lyttelton · B. Malcolm MacDonald · C. T.E. Smith · JAWAPAN: A', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 2, 'Siapakah Setiausaha Tanah Jajahan yang berunding dengan Tunku?', 'Oliver Lyttelton', ['Oliver Lyttelton', 'Malcolm MacDonald', 'T.E. Smith']); },
    },
    {
      id: 'q3', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan tiga: Bilakah MPP baharu dirasmikan?', pause: 3.4 }, 'Jawapannya: 31 Ogos 1955! Berapa markah anda?'],
      board: { name: 'Kuiz 3', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 3/3 · A. 27 Julai 1955 · B. 4 Ogos 1955 · C. 31 Ogos 1955 · JAWAPAN: C', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 3, 'Bilakah MPP baharu dirasmikan?', '31 Ogos 1955', ['27 Julai 1955', '4 Ogos 1955', '31 Ogos 1955']); },
    },
    {
      id: 'penutup', transition: 'zoom',
      lines: ['Tonton semula Episod 1 hingga 5 untuk faham lebih mendalam. Terima kasih kerana belajar bersama **Titik Sejarah**!'],
      tail: 0.8,
      board: { name: 'Penutup siri', visual: 'Maskot rasmi besar; lima kad episod; "Terima kasih!".', doodle: 'Pelekat maskot, pil episod, bintang.', text: 'Tonton semula: EP1 Intro · EP2 8.1 · EP3 8.2 · EP4 8.3 · EP5 8.4 · Terima kasih!', anim: 'Maskot zoom; pil pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.mascot({ x: 290, y: 300, w: 480, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
        const eps = ['EP1 Intro', 'EP2 · 8.1', 'EP3 · 8.2', 'EP4 · 8.3', 'EP5 · 8.4'];
        eps.forEach((e, i) => S.add(`<span class="pill" style="font-size:30px;background:${i % 2 ? '#FFFDF7' : '#F5C928'};white-space:nowrap">${e}</span>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 840 + Math.floor(i / 3) * 95, w: 320, at: 0, d: 0.6 + i * 0.3, sfx: 'pop' }));
        S.text('Terima kasih!<br><span class="red">Jumpa lagi!</span>', { size: 'h2', x: 60, y: 1060, w: 960, align: 'center', at: 0, d: 3.5 });
        S.add(D.star(), { anim: 'pop', x: 860, y: 1070, w: 110, at: 0, d: 4, pulse: [{ at: 0, d: 4.5 }], sfx: false });
      },
    },
    END,
  ],
};
