// BAB 7 · EPISOD 07 – Ulang Kaji Bab 7: Usaha ke Arah Kemerdekaan (≈ 2.5 min)
// Chapter 1 series template (episodes/ep06.js). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 170–188 (incl. "Imbas Kembali", ms. 188).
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
  id: 'b7_07',
  file: '07_Bab7_Ulang_Kaji',
  title: 'Usaha ke Arah Kemerdekaan – Apa Yang Kita Perlu Ingat?',
  header: { chip: 'BAB 7 • ULANG KAJI', sub: 'Wajib Ingat!' },
  src: 'Sumber: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 7',
  music: { key: 64, bpm: 104, variant: 2 },
  scenes: [
    {
      id: 'hook', bg: 'dots', chrome: false,
      lines: [{ text: 'Ada ujian Sejarah? Jom ulang kaji **seluruh Bab 7** dalam satu video!', pause: 0.3 }],
      board: { name: 'Hook – ulang kaji pantas', visual: 'Frame pertama lengkap: tajuk "Ujian Sejarah?", jam loceng & buku "BAB 7"; cop "ULANG KAJI BAB 7".', doodle: 'Jam loceng, buku, cop.', text: '"Ujian Sejarah?" · ULANG KAJI BAB 7', anim: 'Jam berdenyut; cop dihentak.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('Ujian <span class="red">Sejarah</span>?', { size: 'title', x: 60, y: 300, w: 960, align: 'center', ...NOW });
        S.add(`<svg viewBox="0 0 240 260"><circle cx="120" cy="140" r="96" fill="#FFFDF7" stroke="${NAVY}" stroke-width="8"/><circle cx="50" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><circle cx="190" cy="50" r="30" fill="${RED}" stroke="${NAVY}" stroke-width="6"/><path d="M120 140 V80 M120 140 L160 160" stroke="${NAVY}" stroke-width="9" stroke-linecap="round"/><path d="M60 240 L80 215 M180 240 L160 215" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/></svg>`, { ...NOW, x: 130, y: 470, w: 300, pulse: [{ at: 0, d: 1.1 }] });
        S.add(D.book('BAB 7', RED, { size: 40, y: 145 }), { ...NOW, x: 600, y: 470, w: 300 });
        S.stamp('ULANG KAJI BAB 7', { x: 140, y: 920, w: 800, at: 0, d: 2.2, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.text('Usaha ke Arah Kemerdekaan', { size: 'h3', x: 60, y: 1080, w: 960, align: 'center', at: 0, d: 2.8 });
      },
    },
    {
      id: 's71', transition: 'wipe',
      lines: ['Tujuh titik satu: idea merdeka berbeza. **Melayu Raya** oleh KMM dan PKMM, **negara Islam** oleh Hizbul Muslimin dan PAS, dan **Tanah Melayu untuk Malayan** oleh IMP.'],
      board: { name: 'Ringkasan 7.1', visual: 'Pil 7.1; dua kad.', doodle: 'Kad.', text: '7.1 · Melayu Raya (KMM, PKMM) · "Merdeka dengan Darah" (API) · "Hidup Melayu" ➜ "Merdeka" (UMNO 1951) · negara Islam (Hizbul Muslimin, PAS) · Tanah Melayu untuk Malayan (IMP)', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '7.1', 'Idea Negara Merdeka', [
          ['<span class="hl">Melayu Raya</span> · KMM (Ibrahim Haji Yaakob) &amp; PKMM', 0.1],
          ['<b>Negara Islam</b> · Hizbul Muslimin &amp; PAS<br><b>"Tanah Melayu untuk Malayan"</b> · IMP', 0.5, 'gold'],
        ]);
      },
    },
    {
      id: 's72', bg: 'grid', transition: 'paper',
      lines: ['Tujuh titik dua: **CLC** ditubuhkan pada **Januari 1949**, dipengerusikan **E.E.C. Thuraisingham**. Ia menyelesaikan isu kaum, termasuk penubuhan **RIDA** pada 1950.'],
      board: { name: 'Ringkasan 7.2', visual: 'Pil 7.2; dua kad.', doodle: 'Kad.', text: '7.2 · CLC Januari 1949 · Pengerusi E.E.C. Thuraisingham · Penasihat Malcolm MacDonald · isu: politik, kedudukan istimewa, ekonomi (RIDA 1950), kewarganegaraan, pendidikan', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '7.2', 'Hubungan Antara Kaum', [
          ['<span class="hl">CLC</span> · <span class="tw red" style="font-size:28px">JANUARI 1949</span><br>Pengerusi: E.E.C. Thuraisingham', 0.1],
          ['Isu kaum selesai · <b>RIDA</b> 1950 · kewarganegaraan dilonggarkan', 0.55, 'gold'],
        ]);
      },
    },
    {
      id: 's73', transition: 'flip',
      lines: ['Tujuh titik tiga: **Sistem Ahli**, dari April 1951 hingga Jun 1955. Ahli bertaraf **"Menteri"**, melatih orang tempatan mentadbir negara.'],
      board: { name: 'Ringkasan 7.3', visual: 'Pil 7.3; dua kad.', doodle: 'Kad.', text: '7.3 · Sistem Ahli April 1951 – Jun 1955 · diumumkan Sir Henry Gurney · ahli bertaraf "Menteri" · Dato\' Onn – Hal Ehwal Dalam Negeri · latih orang tempatan', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '7.3', 'Sistem Ahli', [
          ['<span class="tw red" style="font-size:28px">APRIL 1951 – JUN 1955</span><br>Ahli bertaraf <span class="hl">"Menteri"</span>', 0.1],
          ['<b>Latih</b> orang tempatan mentadbir · pupuk <b>perpaduan</b>', 0.55, 'gold'],
        ]);
      },
    },
    {
      id: 's74', bg: 'grid', transition: 'paper',
      lines: ['Tujuh titik empat: Laporan **Barnes** dan **Fenn-Wu** 1951, Ordinan Pelajaran 1952, Laporan **Woodhead** 1955, dan **Penyata Razak** 1956, asas pendidikan kebangsaan.'],
      board: { name: 'Ringkasan 7.4', visual: 'Pil 7.4; senarai lima langkah pendidikan.', doodle: 'Kad.', text: '7.4 · Laporan Barnes 1951 · Laporan Fenn-Wu 1951 · Ordinan Pelajaran 1952 · Laporan Woodhead 1955 (Sarawak & Sabah) · Penyata Razak 1956 ➜ Ordinan Pelajaran 1957', anim: 'Item muncul mengikut narasi.' },
      draw(S) {
        S.add('<span class="pill">7.4</span>', { anim: 'pop', x: 60, y: 295, w: 200, at: 0, d: -0.3 });
        S.text('Pendidikan Kebangsaan', { size: 'h3', x: 200, y: 300, w: 820, at: 0, d: -0.1 });
        const it = [['1951', 'Laporan Barnes'], ['1951', 'Laporan Fenn-Wu'], ['1952', 'Ordinan Pelajaran'], ['1955', 'Laporan Woodhead'], ['1956', '<span class="hl">Penyata Razak</span>']];
        it.forEach(([y, t], i) => S.card(`<div class="t-body" style="font-size:40px"><b style="color:#C93436">${y}</b> · ${t}</div>`, { anim: 'slideR', x: 60, y: 420 + i * 135, w: 960, at: 0, d: 2.0 + i * 1.3, notape: true, pad: '10px 22px', color: i === 4 ? 'gold' : '', sfx: i % 2 ? false : 'swish' }));
      },
    },
    {
      id: 's75', transition: 'paper',
      lines: ['Tujuh titik lima: banyak parti ditubuhkan. Persidangan Kebangsaan dan Konvensyen Kebangsaan pada 1954, dan **Parti Perikatan**, UMNO, MCA dan MIC, pada **Oktober 1954**.'],
      board: { name: 'Ringkasan 7.5', visual: 'Pil 7.5; dua kad.', doodle: 'Kad.', text: '7.5 · PUTERA-AMCJA 1947 · Persidangan Kebangsaan Feb 1954 · Konvensyen Kebangsaan Ogos 1954 · Parti Perikatan (UMNO-MCA-MIC) Okt 1954 – logo kapal layar', anim: 'Kad meluncur.' },
      draw(S) {
        summary(S, '7.5', 'Parti Politik', [
          ['Persidangan Kebangsaan · <b>Feb 1954</b><br>Konvensyen Kebangsaan · <b>Ogos 1954</b>', 0.1],
          ['<span class="hl">Parti Perikatan</span> · UMNO + MCA + MIC · <span class="tw red" style="font-size:28px">OKT 1954</span>', 0.6, 'gold'],
        ]);
      },
    },
    {
      id: 'tokoh', bg: 'grid', transition: 'paper',
      lines: ['Tokoh wajib ingat! **Dato\' Onn** menubuhkan UMNO dan IMP. **Thuraisingham** pengerusi CLC. **Tan Cheng Lock** pemimpin MCA. Dan **Dato\' Abdul Razak** pengerusi Jawatankuasa Pelajaran 1956.'],
      board: { name: 'Tokoh – jangan keliru!', visual: 'Empat kad tokoh berpasangan dengan peranan.', doodle: 'Kad.', text: "Dato' Onn Jaafar – UMNO, IMP, Ahli Hal Ehwal Dalam Negeri · E.E.C. Thuraisingham – Pengerusi CLC · Tan Cheng Lock – MCA · Dato' Abdul Razak Hussein – Penyata Razak 1956", anim: 'Kad ditampal mengikut nama.' },
      draw(S) {
        S.text('Tokoh <span class="hl">jangan keliru!</span>', { size: 'h2', x: 60, y: 295, w: 960, at: 0, d: -0.3 });
        const t = [["DATO' ONN JAAFAR", 'UMNO · IMP', 0.6], ['E.E.C. THURAISINGHAM', 'Pengerusi CLC', 2.6], ['TAN CHENG LOCK', 'MCA', 4.4], ["DATO' ABDUL RAZAK", 'Penyata Razak 1956', 5.8]];
        t.forEach(([n, r, d], i) => S.card(`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="t-h3" style="font-size:38px;white-space:nowrap">${n}</div><div class="t-body red" style="font-size:34px;white-space:nowrap">${r}</div></div>`, { anim: 'slideL', x: 60, y: 420 + i * 160, w: 960, at: 0, d, notape: true, pad: '12px 22px', color: i % 2 ? '' : 'gold' }));
      },
    },
    {
      id: 'q1', bg: 'grid', transition: 'wipe',
      lines: [{ text: 'Kuiz! Soalan satu: Apakah moto CLC?', pause: 3.4 }, 'Jawapannya: Kesamaan dan Keadilan untuk Penduduk Tanah Melayu!'],
      board: { name: 'Kuiz 1', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 1/3 · A. Hidup Melayu · B. Kesamaan dan Keadilan · C. Merdeka dengan Darah · JAWAPAN: B', anim: 'Seperti kuiz Bab 6.' },
      draw(S, { D }) { quiz(S, D, 1, 'Apakah moto CLC?', 'Kesamaan dan Keadilan', ['Hidup Melayu', 'Kesamaan dan Keadilan', 'Merdeka dengan Darah']); },
    },
    {
      id: 'q2', bg: 'grid', transition: 'paper',
      lines: [{ text: 'Soalan dua: Penyata Razak diluluskan menjadi apa?', pause: 3.4 }, 'Jawapannya: Ordinan Pelajaran 1957!'],
      board: { name: 'Kuiz 2', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: 'SOALAN 2/3 · A. Ordinan Pelajaran 1952 · B. Laporan Woodhead · C. Ordinan Pelajaran 1957 · JAWAPAN: C', anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 2, 'Penyata Razak diluluskan menjadi apa?', 'Ordinan Pelajaran 1957', ['Ordinan Pelajaran 1952', 'Laporan Woodhead', 'Ordinan Pelajaran 1957']); },
    },
    {
      id: 'q3', bg: 'grid', transition: 'paper',
      lines: [{ text: "Soalan tiga: Siapakah yang menubuhkan IMP?", pause: 3.4 }, "Jawapannya: Dato' Onn Jaafar! Berapa markah anda?"],
      board: { name: 'Kuiz 3', visual: 'Format kuiz.', doodle: 'Undur masa, tanda semak.', text: "SOALAN 3/3 · A. Tunku Abdul Rahman · B. Dato' Onn Jaafar · C. Tan Cheng Lock · JAWAPAN: B", anim: 'Seperti kuiz 1.' },
      draw(S, { D }) { quiz(S, D, 3, 'Siapakah yang menubuhkan IMP?', "Dato' Onn Jaafar", ['Tunku Abdul Rahman', "Dato' Onn Jaafar", 'Tan Cheng Lock']); },
    },
    {
      id: 'penutup', transition: 'zoom',
      lines: ['Tonton semula Episod 1 hingga 6 untuk faham lebih mendalam. Terima kasih kerana belajar bersama **Titik Sejarah**!'],
      tail: 0.8,
      board: { name: 'Penutup siri', visual: 'Maskot rasmi besar; enam kad episod; "Terima kasih!".', doodle: 'Pelekat maskot, pil episod, bintang.', text: 'Tonton semula: EP1 Intro · EP2 7.1 · EP3 7.2 · EP4 7.3 · EP5 7.4 · EP6 7.5 · Terima kasih!', anim: 'Maskot zoom; pil pop; bintang berdenyut.' },
      draw(S, { D }) {
        S.mascot({ x: 290, y: 300, w: 480, at: 0, d: -0.3, anim: 'zoom', dur: 0.8 });
        const eps = ['EP1 Intro', 'EP2 · 7.1', 'EP3 · 7.2', 'EP4 · 7.3', 'EP5 · 7.4', 'EP6 · 7.5'];
        eps.forEach((e, i) => S.add(`<span class="pill" style="font-size:30px;background:${i % 2 ? '#FFFDF7' : '#F5C928'};white-space:nowrap">${e}</span>`, { anim: 'pop', x: 60 + (i % 3) * 330, y: 840 + Math.floor(i / 3) * 95, w: 320, at: 0, d: 0.6 + i * 0.3, sfx: 'pop' }));
        S.text('Terima kasih!<br><span class="red">Jumpa lagi!</span>', { size: 'h2', x: 60, y: 1060, w: 960, align: 'center', at: 0, d: 3.5 });
        S.add(D.star(), { anim: 'pop', x: 860, y: 1070, w: 110, at: 0, d: 4, pulse: [{ at: 0, d: 4.5 }], sfx: false });
      },
    },
    END,
  ],
};
