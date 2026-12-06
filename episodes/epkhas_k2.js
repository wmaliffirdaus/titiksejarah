// EPISOD KHAS – Kertas 2 Sejarah SPM (1249/2): Cara Menjawab, Teknik, Penanda Wacana & Strategi KBAT (long-form, ≈ 15 min)
// Standalone strategy episode, posted BEFORE Bab 6 Pengenalan. Doodle-notebook template, Chapter 1 pace.
// Format (KSSM, SPM 2021+): 2 jam 30 minit, 100 markah. Bahagian A: 4 soalan struktur × 10 markah (wajib, 40 m).
// Bahagian B: 5 soalan esei, jawab 3 × 20 markah (60 m). Ceraian B biasanya (a) 4 m, (b) 8 m atau 6+6, (c) KBAT 8 m.
// Example answers use facts verified in Buku Teks Sejarah Tingkatan 4 KSSM: Bab 4 (ms. 94–106) and Bab 5 (ms. 134–137).
import { NAVY, GOLD, RED, PAPER, NOW, END } from './b4lib.js';

// ---------- helpers ----------
const qCard = (S, q, m, o = {}) => S.card(`<div class="tw red" style="font-size:24px">${o.label || 'SOALAN'}</div><div class="t-h3" style="font-size:${o.fs || 42}px;line-height:1.15">${q} <span style="font-family:Marker;color:${RED};white-space:nowrap">[${m}]</span></div>`,
  { tear: true, anim: 'slideU', x: 60, y: o.y ?? 290, w: 960, at: o.at ?? 0, d: o.d ?? -0.2 });
const weak = (S, t, o) => S.card(`<div class="tw red" style="font-size:24px">✗ JAWAPAN LEMAH</div><div class="t-body" style="font-size:${o.fs || 38}px">${t}</div>`,
  { anim: 'slideL', x: 60, y: o.y, w: o.w || 760, at: o.at, d: o.d || 0, notape: true, pad: '12px 20px' });
const good = (S, t, o) => S.card(`<div class="tw" style="font-size:24px;color:${NAVY}">✓ JAWAPAN LEBIH BAIK</div><div class="t-body" style="font-size:${o.fs || 36}px;line-height:1.22">${t}</div>`,
  { color: 'gold', anim: 'slideU', x: 60, y: o.y, w: 960, at: o.at, d: o.d || 0, pad: '14px 22px' });
const score = (S, t, o) => S.stamp(t, { x: o.x ?? 830, y: o.y, w: 200, at: o.at, d: o.d || 0, fs: o.fs || 54, rot: o.rot ?? 6, style: 'text-align:center;white-space:nowrap' });
const chip = (t, bg = PAPER, fs = 30) => `<span style="display:inline-block;margin:6px;padding:4px 16px;border:4px solid ${NAVY};border-radius:999px;background:${bg};font-family:Hand;font-size:${fs}px;color:${NAVY};white-space:nowrap">${t}</span>`;
const heading = (S, html, o = {}) => S.text(html, { size: o.size || 'h2', x: 60, y: o.y ?? 295, w: 960, align: o.align || 'left', at: 0, d: -0.3 });
// handwritten "writing" line on a lined answer sheet
const sheetBox = (S, h, o) => S.add(`<div class="card notape" style="height:${h}px;box-sizing:border-box;background:repeating-linear-gradient(to bottom,#FFFDF7 0 56px,rgba(23,44,99,.16) 56px 58px)"></div>`, { anim: 'fade', x: 40, y: o.y, w: 1000, at: o.at, d: o.d || 0, sfx: false });
const write = (S, html, o) => S.add(`<div class="t-body" style="font-size:${o.fs || 36}px;line-height:1.24">${html}</div>`, { anim: 'wipe', dur: o.dur || 1.2, x: o.x ?? 70, y: o.y, w: o.w ?? 940, at: o.at, d: o.d || 0, sfx: 'scribble' });
const tag = (t, c) => `<span style="font-family:Typewriter;font-size:20px;color:${PAPER};background:${c};padding:1px 8px;border-radius:4px;margin-right:6px;vertical-align:3px">${t}</span>`;
const ISI = tag('ISI', RED), HUR = tag('HURAIAN', NAVY), CON = tag('CONTOH/KESAN', '#5E7D3A');
const examPaper = (code) => `<svg viewBox="0 0 260 330"><rect x="14" y="14" width="232" height="302" rx="10" fill="#FFFDF7" stroke="${NAVY}" stroke-width="6"/><text x="130" y="72" font-family="Marker" font-size="36" fill="${RED}" text-anchor="middle">${code}</text>${[112, 144, 176, 208, 240, 272].map((y) => `<path d="M44 ${y} H216" stroke="${NAVY}" stroke-width="4" opacity=".45"/>`).join('')}</svg>`;
const pen = () => `<svg viewBox="0 0 80 300"><rect x="22" y="20" width="36" height="210" rx="10" fill="${NAVY}" stroke="${NAVY}" stroke-width="4"/><rect x="22" y="40" width="36" height="30" fill="${GOLD}"/><path d="M22 230 L40 290 L58 230 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="4"/></svg>`;
const PESAT = [['P', 'POLITIK', RED], ['E', 'EKONOMI', NAVY], ['S', 'SOSIAL', RED], ['A', 'AGAMA / NILAI', NAVY], ['T', 'TEKNOLOGI', RED]];
const letter = (L, c, s = 120) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${c};border:5px solid ${NAVY};display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${s * 0.6}px;color:${GOLD}">${L}</div>`;
// dimension card: big letter + name + keyword chips revealed on its line
const dimCard = (S, [L, name, c], words, y, at) => {
  S.add(letter(L, c, 110), { anim: 'pop', x: 60, y, w: 110, at, d: -0.05 });
  S.text(name, { size: 'h3', x: 190, y: y + 4, w: 830, at, d: 0, style: 'font-size:48px' });
  S.add(`<div>${words.map((w) => chip(w, PAPER, 28)).join('')}</div>`, { anim: 'fade', x: 180, y: y + 62, w: 860, at, d: 0.25, sfx: false });
};
// penanda wacana group card
const pwCard = (S, title, phrases, y, at, color = '') => S.card(`<div class="tw red" style="font-size:24px">${title}</div><div class="t-body" style="font-size:38px;line-height:1.25">${phrases.map((p) => `• ${p}`).join('<br>')}</div>`,
  { anim: 'slideL', x: 60, y, w: 960, at, color, pad: '12px 22px', notape: true });

export default {
  id: 'khas_k2',
  file: '00_Episod_Khas_Kertas2_Cara_Menjawab_KBAT',
  title: 'Episod Khas – Kertas 2: Cara Menjawab, Teknik, Penanda Wacana & Strategi KBAT',
  header: { chip: 'EPISOD KHAS', sub: 'Kertas 2 · 1249/2' },
  src: 'Sejarah SPM Kertas 2 (1249/2) · Contoh fakta: Buku Teks T4, Bab 4 & 5',
  music: { key: 62, bpm: 100, variant: 1 },
  voice: { style: 0.45 },   // same delivery as the Kertas 1 special
  scenes: [
    // ================= HOOK & INTRO =================
    {
      id: 'hook', bg: 'dots', chrome: false, lead: 0.05,
      lines: [
        { text: 'Kertas 2 Sejarah. 2 jam 30 minit, 100 markah.', pause: 0.35 },
        'Ramai pelajar hafal fakta sampai lunyai, tapi markah Kertas 2 tetap rendah. Masalahnya bukan fakta je… tapi **cara menjawab**.',
      ],
      board: { name: 'Hook', visual: 'Frame pertama lengkap: tajuk KERTAS 2 SEJARAH, kertas soalan "1249/2", pen, jam & "100 MARKAH"; cop "BUKAN FAKTA JE!".', doodle: 'Kertas soalan, pen, jam.', text: 'KERTAS 2 · 2 jam 30 minit · 100 markah · BUKAN FAKTA JE!', anim: 'Semua kelihatan pada 0:00; cop pada "cara menjawab".', music: 'Sting jenama pembuka.' },
      draw(S) {
        S.text('KERTAS <span class="red">2</span> SEJARAH', { size: 'title', x: 40, y: 290, w: 1000, align: 'center', ...NOW });
        S.add(examPaper('1249/2'), { ...NOW, x: 90, y: 430, w: 300, rot: -4 });
        S.add(pen(), { ...NOW, x: 400, y: 450, w: 70, rot: 18 });
        S.card('<div class="t-big" style="font-size:96px;text-align:center;color:#C93436">100</div><div class="t-h3" style="text-align:center">MARKAH</div>', { ...NOW, notape: true, x: 560, y: 440, w: 420, rot: 2 });
        S.text('2 jam 30 minit', { size: 'h3', x: 560, y: 720, w: 420, align: 'center', ...NOW });
        S.stamp('BUKAN FAKTA JE!', { x: 190, y: 980, w: 700, at: 1, d: 0.85, fs: 84, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'tajuk', transition: 'wipe',
      lines: ['Episod khas **Titik Sejarah**: Kertas 2. Cara menjawab, teknik, penanda wacana, dan strategi KBAT. Video ni panjang sikit, jadi simpan, dan tonton ikut bahagian.'],
      board: { name: 'Kad tajuk', visual: 'Pil EPISOD KHAS; tajuk; maskot rasmi dengan belon kata.', doodle: 'Pelekat maskot.', text: 'EPISOD KHAS · Kertas 2: Cara Menjawab, Teknik, Penanda Wacana & Strategi KBAT', anim: 'Tajuk ditulis; maskot & belon pop.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill" style="background:#C93436;color:#FFFDF7">EPISOD KHAS</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.3 });
        S.text('Kertas 2:<br><span class="red">Cara Menjawab</span> & KBAT', { size: 'title', x: 40, y: 400, w: 1000, align: 'center', at: 0, dur: 1.0, style: 'font-size:84px' });
        S.svg(D.underline(600), { x: 240, y: 630, w: 600, at: 0, d: 1.2, dur: 0.6 });
        S.mascot({ x: 100, y: 760, w: 320, at: 0, d: 0.5, say: 'Simpan video ni, dan tonton <b class="red">ikut bahagian</b>!', bx: 450, by: 810, bw: 520 });
      },
    },
    {
      id: 'peta', bg: 'grid', transition: 'paper',
      lines: ['Ini yang kita akan belajar: struktur kertas, kata tugas, cara menjawab Bahagian A dan Bahagian B, formula KBAT, penanda wacana, formula membina jawapan, simulasi soalan, dan senarai semak sebelum masuk dewan.'],
      board: { name: 'Peta episod', visual: 'Lapan pil bernombor muncul satu demi satu.', doodle: 'Pil bernombor.', text: '1 Struktur · 2 Kata tugas · 3 Bahagian A · 4 Bahagian B · 5 Formula KBAT · 6 Penanda wacana · 7 Formula jawapan · 8 Senarai semak', anim: 'Pil pop mengikut sebutan.' },
      draw(S) {
        heading(S, 'Apa kita <span class="hl">belajar?</span>', { align: 'center' });
        const P = ['Struktur kertas', 'Kata tugas', 'Bahagian A', 'Bahagian B', 'Formula KBAT', 'Penanda wacana', 'Formula jawapan', 'Simulasi & senarai semak'];
        const F = [0.05, 0.14, 0.24, 0.33, 0.46, 0.55, 0.66, 0.8];
        P.forEach((t, i) => S.card(`<div style="display:flex;align-items:center;gap:16px"><div style="font-family:Marker;font-size:52px;color:${i % 2 ? NAVY : RED};width:50px">${i + 1}</div><div class="t-h3" style="font-size:40px">${t}</div></div>`,
          { anim: 'pop', x: 60 + (i % 2) * 490, y: 410 + Math.floor(i / 2) * 200, w: 470, at: F[i], notape: true, pad: '14px 18px', rot: i % 2 ? 1 : -1 }));
      },
    },
    // ================= 1. STRUKTUR =================
    {
      id: 'struktur', transition: 'flip',
      lines: [
        'Pertama, **struktur**. Kertas 2 ada dua bahagian.',
        '**Bahagian A**: 4 soalan struktur, 10 markah setiap satu. Wajib jawab semua. Jumlahnya 40 markah.',
        '**Bahagian B**: 5 soalan esei, tapi kau pilih **tiga** sahaja. 20 markah setiap satu, jumlahnya 60 markah.',
        'Ini format KSSM. Tapi masa peperiksaan, tetap baca arahan pada kertas soalan, okay?',
      ],
      board: { name: '1 · Struktur Kertas 2', visual: 'Dua blok besar A dan B dengan statistik; jumlah 100; nota "baca arahan".', doodle: 'Blok, cop.', text: 'A: 4 soalan struktur × 10 m, wajib (40 m) · B: 5 soalan esei, jawab 3 × 20 m (60 m) · 2 jam 30 minit · 100 markah', anim: 'Blok meluncur mengikut sebutan.' },
      draw(S, { D }) {
        heading(S, '1 · <span class="hl">Struktur</span> Kertas 2');
        S.card(`<div class="t-h2" style="color:${GOLD}">BAHAGIAN A</div><div class="t-body" style="color:#FFFDF7;font-size:42px">4 soalan struktur × 10 markah<br><b>Wajib jawab semua</b></div><div class="t-big" style="font-size:80px;color:${GOLD}">40 m</div>`, { color: 'navy', anim: 'slideL', x: 60, y: 420, w: 470, at: 1, d: 0, pad: '18px 22px' });
        S.card(`<div class="t-h2" style="color:${RED}">BAHAGIAN B</div><div class="t-body" style="font-size:42px">5 soalan esei<br><b>Pilih 3</b> × 20 markah</div><div class="t-big" style="font-size:80px;color:${RED}">60 m</div>`, { color: 'gold', anim: 'slideR', x: 550, y: 420, w: 470, at: 2, d: 0, pad: '18px 22px' });
        S.add(D.book('ARAHAN', RED, { size: 26 }), { anim: 'pop', x: 90, y: 900, w: 150, at: 3, d: 0 });
        S.card('<div class="t-body" style="font-size:40px">Sentiasa <span class="hl">baca arahan</span> pada kertas soalan</div>', { anim: 'slideU', x: 270, y: 940, w: 750, at: 3, d: 0.3, notape: true });
      },
    },
    {
      id: 'bentukA', bg: 'grid', transition: 'paper',
      lines: [
        'Soalan Bahagian A biasanya bermula dengan **bahan**: petikan, gambar, jadual, carta, atau infografik.',
        'Kemudian ada ceraian a, b, c, dengan markah kecil, 2 hingga 4 markah.',
        'Ceraian terakhir selalunya soalan **pendapat**, ataupun KBAT. Contohnya: pada pendapat anda, mengapakah…',
      ],
      board: { name: 'Bentuk soalan Bahagian A', visual: 'Rangka soalan: kotak bahan (ikon petikan, gambar, jadual, carta) ➜ (a)[2] (b)[4] (c)[4 KBAT].', doodle: 'Kotak bahan, ikon.', text: 'Bahan: petikan · gambar · jadual · carta · infografik ➜ (a) 2 m · (b) 4 m · (c) KBAT 4 m', anim: 'Kotak bahan pop; ceraian meluncur.' },
      draw(S, { D }) {
        heading(S, 'Rupa Soalan <span class="hl">Bahagian A</span>');
        S.card(`<div class="tw red" style="font-size:24px">BAHAN</div><div>${['Petikan', 'Gambar', 'Jadual', 'Carta', 'Infografik'].map((t, i) => chip(t, i % 2 ? '#FAE6A2' : PAPER, 32)).join('')}</div>`, { anim: 'pop', x: 60, y: 410, w: 960, at: 0, d: 0.2, pad: '12px 18px' });
        [['(a)', 'Nyatakan…', '2 m', 0.1], ['(b)', 'Jelaskan…', '4 m', 0.45]].forEach(([l, t, m, f], i) =>
          S.card(`<div style="display:flex;justify-content:space-between;align-items:center"><div class="t-body" style="font-size:42px"><b>${l}</b> ${t}</div><div style="font-family:Marker;font-size:40px;color:${RED}">[${m}]</div></div>`, { anim: 'slideR', x: 60, y: 660 + i * 130, w: 960, at: 1 + f, notape: true, pad: '8px 22px' }));
        S.card(`<div style="display:flex;justify-content:space-between;align-items:center"><div class="t-body" style="font-size:42px"><b>(c)</b> Pada pendapat anda…</div><div style="font-family:Marker;font-size:40px;color:${RED}">[4 m]</div></div>`, { color: 'gold', anim: 'slideR', x: 60, y: 920, w: 960, at: 2, d: 0.2, notape: true, pad: '8px 22px' });
        S.stamp('KBAT', { x: 800, y: 1040, w: 220, at: 2, d: 0.5, fs: 60, style: 'text-align:center' });
      },
    },
    {
      id: 'bentukB', transition: 'flip',
      lines: [
        'Bahagian B pula biasanya ada ceraian a, 4 markah; b, 8 markah, kadang-kadang dipecah 6 dan 6; dan c, soalan KBAT 8 markah.',
        'Tips memilih soalan: pilih soalan yang kau yakin boleh jawab **ketiga-tiga ceraian**, bukan ceraian a sahaja.',
      ],
      board: { name: 'Bentuk soalan Bahagian B', visual: 'Rangka soalan esei: (a)[4] (b)[8 / 6+6] (c)[KBAT 8]; kad tips memilih soalan.', doodle: 'Kad, cop.', text: '(a) 4 m · (b) 8 m (atau 6 + 6) · (c) KBAT 8 m · Pilih soalan yang boleh dijawab ketiga-tiga ceraian', anim: 'Ceraian meluncur; kad tips naik.' },
      draw(S, { D }) {
        heading(S, 'Rupa Soalan <span class="hl">Bahagian B</span>');
        [['(a)', 'fakta / maklumat', '4 m', 0.12, ''], ['(b)', 'huraian / penjelasan', '8 m · atau 6 + 6', 0.3, ''], ['(c)', 'KBAT / pendapat', '8 m', 0.72, 'gold']].forEach(([l, t, m, f, c], i) =>
          S.card(`<div style="display:flex;justify-content:space-between;align-items:center"><div class="t-body" style="font-size:42px"><b>${l}</b> ${t}</div><div style="font-family:Marker;font-size:36px;color:${RED};white-space:nowrap">[${m}]</div></div>`, { color: c, anim: 'slideR', x: 60, y: 420 + i * 140, w: 960, at: f, notape: true, pad: '10px 22px' }));
        S.add(D.bulb(), { anim: 'pop', x: 70, y: 900, w: 130, at: 1, d: 0 });
        S.card('<div class="t-body" style="font-size:42px">Pilih soalan yang kau yakin untuk <span class="hl">(a), (b) DAN (c)</span></div>', { tear: true, anim: 'slideU', x: 220, y: 890, w: 800, at: 1, d: 0.3 });
      },
    },
    {
      id: 'markah', bg: 'grid', transition: 'paper',
      lines: [
        'Macam mana markah diberi? Untuk kebanyakan ceraian, satu isi yang tepat, satu markah.',
        'Jadi markah dalam kurungan ialah **petunjuk**. 2 markah, 2 isi. 4 markah, 4 isi.',
        'Untuk soalan KBAT 8 markah, pemeriksa melihat isi yang relevan **dan** huraiannya. Isi yang dihuraikan dengan contoh dapat markah lebih tinggi daripada isi kosong.',
        'Kalau masa cukup, tambah satu isi lagi sebagai **insurans**, kalau-kalau ada isi yang tak diterima.',
      ],
      board: { name: 'Cara markah diberi', visual: '[2] ➜ ●● · [4] ➜ ●●●● · [8 KBAT] ➜ isi + huraian; perisai "insurans +1".', doodle: 'Bulatan isi, perisai.', text: '1 isi tepat = 1 markah · markah = petunjuk bilangan isi · KBAT: isi relevan + huraian · +1 isi insurans', anim: 'Bulatan pop mengikut sebutan; perisai pop.' },
      draw(S, { D }) {
        heading(S, 'Macam Mana <span class="hl">Markah</span> Diberi?');
        S.card('<div class="t-h2" style="text-align:center">1 isi tepat = <span class="red">1 markah</span></div>', { color: 'gold', anim: 'pop', x: 100, y: 410, w: 880, at: 0, d: 0.3 });
        const dots = (n) => Array.from({ length: n }, () => `<span style="display:inline-block;width:46px;height:46px;border-radius:50%;background:${RED};border:4px solid ${NAVY};margin:0 6px"></span>`).join('');
        [['[2 m]', 2, 0.35], ['[4 m]', 4, 0.6]].forEach(([m, n, f], i) =>
          S.add(`<div style="display:flex;align-items:center;gap:24px"><div style="font-family:Marker;font-size:56px;color:${NAVY};width:170px">${m}</div><div>${dots(n)}</div><div class="t-body" style="font-size:40px">= ${n} isi</div></div>`, { anim: 'slideL', x: 90, y: 600 + i * 110, w: 900, at: 1 + f }));
        S.card('<div class="t-body" style="font-size:40px"><b>KBAT [8 m]</b>: isi relevan <span class="hl">+ huraian + contoh</span></div>', { anim: 'slideU', x: 60, y: 850, w: 960, at: 2, d: 0.3, notape: true });
        S.add(D.shield(GOLD), { anim: 'pop', x: 80, y: 1010, w: 130, at: 3, d: 0.2 });
        S.text('Tambah <span class="hl">+1 isi</span> sebagai insurans', { size: 'h3', x: 240, y: 1050, w: 780, at: 3, d: 0.35 });
      },
    },
    // ================= 2. KATA TUGAS =================
    {
      id: 'kata1', transition: 'flip',
      lines: [
        'Sekarang, **kata tugas**. Ini arahan yang beritahu apa yang pemeriksa nak.',
        '**Nyatakan**: sebut fakta secara ringkas. Satu isi, satu ayat. Tak perlu huraian panjang.',
        '**Jelaskan** dan **terangkan**: beri isi, kemudian terangkan maksud atau sebabnya supaya jelas.',
        '**Huraikan**: kembangkan isi dengan butiran. Siapa, bila, bagaimana, dan contoh.',
      ],
      board: { name: '2 · Kata tugas (1)', visual: 'Tiga kad kata tugas dengan meter kedalaman jawapan (1–3 bar).', doodle: 'Meter bar.', text: 'NYATAKAN – fakta ringkas · JELASKAN / TERANGKAN – isi + maksud/sebab · HURAIKAN – isi + butiran (siapa, bila, bagaimana, contoh)', anim: 'Kad meluncur; meter terisi mengikut kedalaman.' },
      draw(S) {
        heading(S, '2 · <span class="hl">Kata Tugas</span>');
        const meter = (n) => `<div style="display:flex;gap:6px">${[1, 2, 3].map((k) => `<span style="width:44px;height:22px;border:3px solid ${NAVY};border-radius:6px;background:${k <= n ? RED : PAPER}"></span>`).join('')}</div>`;
        [['NYATAKAN', 'fakta ringkas · 1 isi, 1 ayat', 1, 1], ['JELASKAN / TERANGKAN', 'isi + maksud atau sebab', 2, 2], ['HURAIKAN', 'isi + butiran: siapa, bila, bagaimana, contoh', 3, 3]].forEach(([k, d, n, at], i) =>
          S.card(`<div style="display:flex;justify-content:space-between;align-items:center"><div class="t-h3" style="font-size:44px">${k}</div>${meter(n)}</div><div class="t-body" style="font-size:38px">${d}</div>`, { anim: 'slideL', x: 60, y: 420 + i * 240, w: 960, at, d: -0.05, pad: '14px 22px', color: i === 2 ? 'gold' : '' }));
      },
    },
    {
      id: 'kata2', bg: 'grid', transition: 'paper',
      lines: [
        '**Bincangkan**: lihat lebih daripada satu sudut, sokong dengan hujah, dan buat kesimpulan.',
        '**Mengapakah** minta sebab. **Bagaimanakah** minta cara atau proses. **Apakah kesan** minta akibat.',
        'Dan **pada pendapat anda**, atau **sebagai warganegara**: ini KBAT. Beri pandangan sendiri yang logik, dan mesti berkaitan dengan soalan.',
      ],
      board: { name: 'Kata tugas (2)', visual: 'Kad BINCANGKAN; tiga kad kecil MENGAPAKAH ➜ sebab · BAGAIMANAKAH ➜ cara · APAKAH KESAN ➜ akibat; kad emas KBAT.', doodle: 'Kad, anak panah.', text: 'BINCANGKAN – pelbagai sudut + hujah + kesimpulan · MENGAPAKAH ➜ sebab · BAGAIMANAKAH ➜ cara/proses · APAKAH KESAN ➜ akibat · PADA PENDAPAT ANDA / SEBAGAI WARGANEGARA ➜ KBAT', anim: 'Kad muncul mengikut sebutan.' },
      draw(S) {
        S.card('<div class="t-h3" style="font-size:44px">BINCANGKAN</div><div class="t-body" style="font-size:38px">pelbagai sudut + hujah + <b>kesimpulan</b></div>', { anim: 'slideL', x: 60, y: 300, w: 960, at: 0, d: -0.1, pad: '14px 22px' });
        [['MENGAPAKAH', 'sebab', 0.1], ['BAGAIMANAKAH', 'cara / proses', 0.4], ['APAKAH KESAN', 'akibat', 0.75]].forEach(([k, d, f], i) =>
          S.card(`<div class="t-h3" style="font-size:34px;text-align:center">${k}</div><div class="t-body" style="font-size:36px;text-align:center">➜ ${d}</div>`, { anim: 'pop', x: 60 + i * 330, y: 560, w: 300, at: 1 + f, notape: true, pad: '12px 8px', rot: i % 2 ? 1.5 : -1.5 }));
        S.card('<div class="t-h3" style="font-size:40px">PADA PENDAPAT ANDA · SEBAGAI WARGANEGARA</div><div class="t-body" style="font-size:38px">= <b>KBAT</b>: pandangan sendiri yang <span class="hl">logik & berkaitan</span></div>', { color: 'gold', anim: 'slideU', x: 60, y: 820, w: 960, at: 2, d: 0.1, pad: '14px 22px' });
      },
    },
    {
      id: 'kehendak', transition: 'flip',
      lines: [
        'Sebelum menulis apa-apa, pecahkan soalan kepada tiga bahagian: **kata tugas**, **fokus**, dan **markah**.',
        'Contoh: Huraikan misi Sir Harold MacMichael mendapatkan tandatangan Raja-raja Melayu. 8 markah.',
        'Kata tugas: huraikan, jadi kena kembangkan. Fokus: misi MacMichael, bukan Malayan Union secara umum. Markah: 8, jadi sasarkan 8 isi.',
        'Garis kata tugas, bulatkan fokus, kotakkan markah. 3 saat je, tapi ia selamatkan kau daripada jawapan yang lari.',
      ],
      board: { name: 'Kenal pasti kehendak soalan', visual: 'Ayat soalan besar; kata tugas digaris merah, fokus dibulatkan, markah dikotakkan, setiap satu tepat pada sebutan.', doodle: 'Garis bawah, bulatan, kotak tulisan tangan.', text: 'KATA TUGAS (garis) · FOKUS (bulat) · MARKAH (kotak) · Huraikan | misi Sir Harold MacMichael mendapatkan tandatangan Raja-raja Melayu | [8 markah]', anim: 'Doodle garis/bulat/kotak dilukis mengikut narasi.' },
      draw(S, { D }) {
        heading(S, 'Pecahkan <span class="hl">Soalan</span>');
        S.card(`<div class="t-h3" style="font-size:46px;line-height:1.3"><span style="border-bottom:7px solid ${RED}">Huraikan</span> <span style="border:5px solid ${NAVY};border-radius:40px;padding:0 10px">misi Sir Harold MacMichael</span> mendapatkan tandatangan Raja-raja Melayu. <span style="border:5px solid ${RED};padding:0 8px;font-family:Marker;color:${RED}">[8 m]</span></div>`, { tear: true, anim: 'slideU', x: 60, y: 420, w: 960, at: 1, d: 0 });
        [['GARIS', 'kata tugas', 'Huraikan ➜ kembangkan', 0.05, RED], ['BULAT', 'fokus', 'misi MacMichael sahaja', 0.35, NAVY], ['KOTAK', 'markah', '8 markah ➜ 8 isi', 0.72, RED]].forEach(([a, b, c, f, col], i) =>
          S.card(`<div style="display:flex;align-items:center;gap:18px"><div style="font-family:Marker;font-size:38px;color:${col};width:140px">${a}</div><div class="t-body" style="font-size:38px"><b>${b}</b>: ${c}</div></div>`, { anim: 'slideL', x: 60, y: 760 + i * 130, w: 960, at: 2 + f, notape: true, pad: '8px 20px' }));
      },
    },
    // ================= 3. BAHAGIAN A =================
    {
      id: 'A_bahan', bg: 'grid', transition: 'zoom',
      lines: [
        '**Bahagian A**. Teknik pertama: baca **soalan** dulu, baru baca bahan. Jadi kau tahu apa yang nak dicari.',
        'Ambil kata kunci daripada bahan, tapi tulis dalam ayat yang menjawab soalan. Jangan salin seluruh petikan.',
        'Ingat juga: bahan beri petunjuk, tapi ada soalan yang minta fakta **di luar** bahan. Itu yang kau dapat daripada ulang kaji.',
      ],
      board: { name: '3 · Bahagian A: guna bahan', visual: 'Tiga langkah bernombor: SOALAN dulu ➜ BAHAN (kanta) ➜ KATA KUNCI dalam ayat sendiri; cop "JANGAN COPY-PASTE"; nota fakta luar bahan.', doodle: 'Kanta, pen penyerlah, pangkah.', text: '1 Baca soalan dulu · 2 Baca bahan · 3 Ambil kata kunci, tulis dalam ayat yang menjawab soalan · Jangan salin seluruh petikan · Ada soalan minta fakta di luar bahan', anim: 'Langkah pop mengikut narasi; cop dihentak.' },
      draw(S, { D }) {
        heading(S, '3 · <span class="hl">Bahagian A</span>: Guna Bahan');
        [['1', 'Baca <b>soalan</b> dulu', 0, 0.3], ['2', 'Baru baca <b>bahan</b>', 0, 0.55], ['3', 'Ambil <span class="hl">kata kunci</span>, tulis dalam ayat yang menjawab soalan', 1, 0.05]].forEach(([n, t, k, f], i) =>
          S.card(`<div style="display:flex;align-items:center;gap:20px"><div class="t-big" style="font-size:80px;color:${i % 2 ? NAVY : RED}">${n}</div><div class="t-body" style="font-size:42px">${t}</div></div>`, { anim: 'slideL', x: 60, y: 410 + i * 175, w: 960, at: k + f, notape: true, pad: '4px 22px' }));
        S.stamp('JANGAN COPY-PASTE!', { x: 170, y: 950, w: 740, at: 1, d: 0.6, fs: 60, style: 'text-align:center;white-space:nowrap' });
        S.add(D.magnifier(), { anim: 'pop', x: 80, y: 1090, w: 110, at: 2, d: 0.2 });
        S.text('Ada soalan minta fakta <span class="red">di luar bahan</span>', { size: 'h3', x: 220, y: 1110, w: 800, at: 2, d: 0.3, style: 'font-size:40px' });
      },
    },
    {
      id: 'A_contoh1', transition: 'flip',
      lines: [
        'Contoh. Bahan: petikan tentang Malayan Union. Soalan: nyatakan dua ciri Malayan Union. 2 markah.',
        'Jawapan lemah: Malayan Union tak bagus dan ditentang orang Melayu. Ini kosong markah, sebab itu reaksi, bukan ciri.',
        'Jawapan lebih baik: satu, diketuai oleh Gabenor British. Dua, kewarganegaraan berdasarkan prinsip jus soli. Dua isi, dua markah. Pendek, tepat, terus.',
      ],
      board: { name: 'Bahagian A · contoh 1 (Nyatakan, 2 m)', visual: 'Kad soalan; kad jawapan lemah + cop 0/2; jawapan lebih baik ditulis tangan + cop 2/2.', doodle: 'Kad, cop markah.', text: 'Nyatakan dua ciri Malayan Union [2 m] · Lemah: "tak bagus, ditentang" (reaksi, bukan ciri) – 0/2 · Baik: 1. Diketuai Gabenor British 2. Kewarganegaraan jus soli – 2/2', anim: 'Jawapan baik ditulis (wipe) mengikut narasi; cop markah dihentak.' },
      draw(S) {
        qCard(S, 'Nyatakan dua ciri Malayan Union.', '2 m', { label: 'BAHAN: PETIKAN TENTANG MALAYAN UNION' });
        weak(S, '"Malayan Union tak bagus dan ditentang orang Melayu."', { y: 540, at: 1, d: 0 });
        score(S, '0 / 2', { y: 560, at: 1, d: 0.75 });
        good(S, '1. Malayan Union diketuai oleh <b>Gabenor British</b>.<br>2. Kewarganegaraan berdasarkan prinsip <b><i>jus soli</i></b>.', { y: 790, at: 2, d: 0.05, fs: 40 });
        score(S, '2 / 2', { y: 1040, at: 2, d: 0.75, x: 820 });
      },
    },
    {
      id: 'A_contoh2', bg: 'grid', transition: 'paper',
      lines: [
        'Soalan seterusnya: jelaskan kegagalan BMA. 4 markah.',
        'Jawapan lemah: BMA gagal. Rakyat susah. Ini terlalu umum, markahnya sangat rendah.',
        'Jawapan lebih baik: BMA gagal mengumpulkan semula senjata MPAJA. Jenayah dan kongsi gelap tidak dapat dibanteras. Bekalan makanan dan ubat sukar didapati. Pasar gelap dan rasuah tidak terkawal.',
        'Empat isi, empat idea berbeza, setiap satu dalam ayat lengkap.',
      ],
      board: { name: 'Bahagian A · contoh 2 (Jelaskan, 4 m)', visual: 'Kad soalan; jawapan lemah + cop; jawapan lebih baik empat baris bernombor ditulis mengikut sebutan.', doodle: 'Kad, cop.', text: 'Jelaskan kegagalan BMA [4 m] · Lemah: "BMA gagal. Rakyat susah." · Baik: senjata MPAJA tidak dikumpul semula · jenayah & kongsi gelap · makanan & ubat sukar didapati · pasar gelap & rasuah', anim: 'Setiap isi ditulis tepat pada sebutan.' },
      draw(S) {
        qCard(S, 'Jelaskan kegagalan BMA.', '4 m');
        weak(S, '"BMA gagal. Rakyat susah."', { y: 470, at: 1, d: 0 });
        score(S, 'UMUM!', { y: 490, at: 1, d: 0.5, fs: 50 });
        sheetBox(S, 560, { y: 690, at: 2, d: -0.2 });
        ['1. BMA gagal mengumpulkan semula <b>senjata MPAJA</b>.', '2. <b>Jenayah</b> dan <b>kongsi gelap</b> tidak dapat dibanteras.', '3. Bekalan <b>makanan dan ubat</b> sukar didapati.', '4. <b>Pasar gelap</b> dan <b>rasuah</b> tidak terkawal.'].forEach((t, i) =>
          write(S, t, { y: 712 + i * 116, at: 2, d: [0.02, 0.3, 0.55, 0.78][i] - 0.05, fs: 38 }));
        score(S, '4 / 4', { y: 1160, at: 3, d: 0.1, x: 800 });
      },
    },
    {
      id: 'A_kbat', transition: 'flip',
      lines: [
        'Ceraian akhir: pada pendapat anda, mengapakah rakyat perlu bersatu untuk mempertahankan kedaulatan negara? 4 markah.',
        'Jawapan lemah: sebab bersatu itu penting. Ini cuma ulang soalan.',
        'Jawapan lebih baik: rakyat yang bersatu lebih kuat menghadapi ancaman luar. Kedaulatan negara terpelihara. Keamanan dan kestabilan terjamin. Contohnya, penyatuan orang Melayu berjaya menggagalkan Malayan Union.',
        'Perasan tak? Isi terakhir dikaitkan dengan **sejarah**. Itu yang buat jawapan KBAT nampak matang.',
      ],
      board: { name: 'Bahagian A · contoh 3 (KBAT, 4 m)', visual: 'Kad soalan KBAT; jawapan lemah + cop "ULANG SOALAN"; empat isi ditulis; isi keempat diserlah "KAITAN SEJARAH".', doodle: 'Kad, cop, penyerlah.', text: 'Pada pendapat anda, mengapakah rakyat perlu bersatu untuk mempertahankan kedaulatan negara? [4 m] · Lemah: ulang soalan · Baik: lebih kuat hadapi ancaman · kedaulatan terpelihara · aman & stabil · contoh: penyatuan orang Melayu menggagalkan Malayan Union', anim: 'Isi ditulis mengikut sebutan; serlahan pada isi sejarah.' },
      draw(S) {
        qCard(S, 'Pada pendapat anda, mengapakah rakyat perlu bersatu untuk mempertahankan kedaulatan negara?', '4 m', { label: 'KBAT', fs: 38 });
        weak(S, '"Sebab bersatu itu penting."', { y: 560, at: 1, d: 0 });
        score(S, 'ULANG SOALAN', { y: 580, at: 1, d: 0.5, fs: 34, x: 690 });
        sheetBox(S, 560, { y: 750, at: 2, d: -0.2 });
        ['1. Rakyat yang bersatu lebih kuat menghadapi ancaman luar.', '2. Kedaulatan negara terpelihara.', '3. Keamanan dan kestabilan negara terjamin.', '4. Contohnya, penyatuan orang Melayu <span class="hl">berjaya menggagalkan Malayan Union</span>.'].forEach((t, i) =>
          write(S, t, { y: 772 + i * 116, at: 2, d: [0.02, 0.28, 0.42, 0.65][i] - 0.05, fs: 36 }));
        S.stamp('KAITAN SEJARAH', { x: 560, y: 1230, w: 460, at: 3, d: 0.3, fs: 46, style: 'text-align:center;white-space:nowrap' });
      },
    },
    // ================= 4. BAHAGIAN B =================
    {
      id: 'B_rancang', bg: 'grid', transition: 'zoom',
      lines: [
        '**Bahagian B**. Sebelum menulis, ambil satu atau dua minit untuk **merancang**.',
        'Di ruang kosong, tulis kata tugas, fokus, dan senarai isi ringkas. Kemudian nomborkan ikut susunan yang logik: sebab dulu, kemudian peristiwa, dan akhir sekali kesan.',
        'Dua minit merancang menjimatkan sepuluh minit menulis jawapan yang berpusing-pusing.',
      ],
      board: { name: '4 · Bahagian B: rancang', visual: 'Lakaran draf di tepi kertas: kata tugas, fokus, senarai isi bernombor; anak panah SEBAB ➜ PERISTIWA ➜ KESAN; jam "2 min".', doodle: 'Draf peta minda, jam.', text: 'Rancang 1–2 minit · kata tugas · fokus · senarai isi · susun: sebab ➜ peristiwa ➜ kesan', anim: 'Draf dilakar; anak panah dilukis.' },
      draw(S, { D }) {
        heading(S, '4 · <span class="hl">Bahagian B</span>: Rancang Dulu');
        S.card(`<div class="tw red" style="font-size:24px">DRAF (RUANG KOSONG)</div><div class="t-body" style="font-size:40px;line-height:1.35">Kata tugas: <b>Huraikan</b><br>Fokus: <b>misi MacMichael</b><br>Isi: tiba ➜ desak ➜ raja enggan ➜ 9 tandatangan</div>`, { anim: 'slideU', x: 60, y: 410, w: 960, at: 1, d: 0, rot: -1 });
        [['SEBAB', RED], ['PERISTIWA', NAVY], ['KESAN', RED]].forEach(([t, c], i) => {
          S.card(`<div class="t-h3" style="font-size:40px;text-align:center;color:${c}">${t}</div>`, { anim: 'pop', x: 60 + i * 340, y: 780, w: 280, at: 1, d: 3.2 + i * 0.5, notape: true, pad: '14px 8px' });
          if (i) S.arrow(i * 340 + 10, 830, i * 340 + 50, 830, { at: 1, d: 3.1 + i * 0.5, color: RED, sw: 8, bend: 0, sfx: false });
        });
        S.add(D.bulb(), { anim: 'pop', x: 80, y: 990, w: 120, at: 2, d: 0 });
        S.text('2 minit rancang = <span class="hl">jimat 10 minit</span>', { size: 'h3', x: 230, y: 1020, w: 790, at: 2, d: 0.2 });
      },
    },
    {
      id: 'B_kembang', transition: 'paper',
      lines: [
        'Cara mengembangkan isi: mulakan dengan **isi utama** dalam satu ayat yang jelas.',
        'Kemudian **huraikan**: kenapa atau bagaimana ia berlaku. Akhir sekali, beri **contoh** atau **kesan**.',
        'Dan jangan ulang isi yang sama dengan perkataan lain. Rakyat bersatu, dan rakyat berganding bahu: itu satu isi sahaja. Tulis sekali je.',
      ],
      board: { name: 'Kembangkan isi · elak ulangan', visual: 'Tangga 3 anak tangga: ISI ➜ HURAIAN ➜ CONTOH/KESAN; dua kad "rakyat bersatu" = "rakyat berganding bahu" dengan tanda sama dan cop "1 ISI".', doodle: 'Tangga, tanda sama, cop.', text: 'ISI (1 ayat jelas) ➜ HURAIAN (kenapa / bagaimana) ➜ CONTOH / KESAN · "rakyat bersatu" = "rakyat berganding bahu" = 1 isi', anim: 'Anak tangga pop mengikut sebutan; cop 1 ISI dihentak.' },
      draw(S) {
        heading(S, 'Kembangkan <span class="hl">Isi</span>');
        [['ISI', 'satu ayat yang jelas', RED, 0, 0.3], ['HURAIAN', 'kenapa / bagaimana', NAVY, 1, 0.1], ['CONTOH / KESAN', 'bukti atau akibat', '#5E7D3A', 1, 0.65]].forEach(([t, d, c, k, f], i) =>
          S.card(`<div class="t-h3" style="font-size:42px;color:${c}">${t}</div><div class="t-body" style="font-size:34px">${d}</div>`, { anim: 'pop', x: 60 + i * 320, y: 680 - i * 100, w: 300, at: k + f, notape: true, pad: '14px 14px' }));
        S.card('<div class="t-body" style="font-size:40px;text-align:center">"rakyat bersatu"</div>', { anim: 'slideL', x: 60, y: 880, w: 400, at: 2, d: 0.35, notape: true });
        S.text('=', { size: 'title', x: 470, y: 880, w: 120, align: 'center', at: 2, d: 0.45 });
        S.card('<div class="t-body" style="font-size:40px;text-align:center">"rakyat berganding bahu"</div>', { anim: 'slideR', x: 600, y: 880, w: 420, at: 2, d: 0.5, notape: true });
        S.stamp('1 ISI SAHAJA', { x: 270, y: 1060, w: 540, at: 2, d: 0.8, fs: 62, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'B_contoh_q', bg: 'grid', transition: 'flip',
      lines: [
        'Contoh: huraikan misi Sir Harold MacMichael mendapatkan tandatangan Raja-raja Melayu. 8 markah.',
        'Jawapan pendek: MacMichael datang dan paksa raja tandatangan. Semua raja pun tandatangan. Ini mungkin dua isi sahaja.',
      ],
      board: { name: 'Bahagian B · contoh (Huraikan, 8 m) – jawapan pendek', visual: 'Kad soalan; jawapan pendek + cop "≈ 2 / 8".', doodle: 'Kad, cop.', text: 'Huraikan misi Sir Harold MacMichael mendapatkan tandatangan Raja-raja Melayu [8 m] · Jawapan pendek ≈ 2/8', anim: 'Kad naik; cop dihentak.' },
      draw(S) {
        qCard(S, 'Huraikan misi Sir Harold MacMichael mendapatkan tandatangan Raja-raja Melayu.', '8 m', { fs: 40 });
        weak(S, '"MacMichael datang dan paksa raja tandatangan. Semua raja pun tandatangan."', { y: 620, at: 1, d: 0, w: 960 });
        score(S, '≈ 2 / 8', { y: 860, at: 1, d: 0.75, x: 420, fs: 76, rot: -4 });
      },
    },
    {
      id: 'B_contoh_a', transition: 'paper',
      lines: [
        'Jawapan yang berkembang: Sir Harold MacMichael tiba di Port Swettenham pada 11 Oktober 1945, menaiki kapal Royalist. Beliau ditemani jurubahasa, A.T. Newboult.',
        'Sultan Johor menandatangani dahulu, pada 20 Oktober 1945. MacMichael menggunakan desakan, paksaan dan ugutan, termasuk mengugut tidak mengiktiraf raja yang enggan.',
        'Sultan Kedah bertegas enggan, dan Sultan Terengganu enggan kerana bertentangan dengan Undang-Undang Tubuh Negeri. Akhirnya, dalam masa dua bulan, sembilan Raja-raja Melayu menandatangani.',
        'Setiap ayat bawa fakta baharu. Itulah maksud mengembangkan isi.',
      ],
      board: { name: 'Bahagian B · contoh – jawapan berkembang', visual: 'Kertas jawapan bergaris; ayat ditulis tangan mengikut narasi; bulatan bernombor 1–8 pop bagi setiap fakta baharu.', doodle: 'Kertas bergaris, bulatan nombor.', text: 'Tiba di Port Swettenham 11 Okt 1945 (kapal Royalist) · jurubahasa A.T. Newboult · Sultan Johor pertama, 20 Okt 1945 · desakan, paksaan, ugutan · ugut tidak iktiraf raja yang enggan · Sultan Kedah bertegas enggan · Sultan Terengganu enggan (Undang-Undang Tubuh Negeri) · 9 tandatangan dalam 2 bulan', anim: 'Tulisan wipe mengikut narasi; kaunter isi naik 1 ➜ 8.' },
      draw(S) {
        S.text('Jawapan yang <span class="hl">berkembang</span>', { size: 'h2', x: 60, y: 290, w: 960, at: 0, d: -0.3 });
        sheetBox(S, 900, { y: 390, at: 0, d: -0.2 });
        const L = [
          ['Sir Harold MacMichael tiba di Port Swettenham pada <b>11 Oktober 1945</b> menaiki kapal <b>Royalist</b>.', 0, 0.02], ['Beliau ditemani jurubahasa, <b>A.T. Newboult</b>.', 0, 0.75],
          ['<b>Sultan Johor</b> menandatangani dahulu pada <b>20 Oktober 1945</b>.', 1, 0.02], ['MacMichael menggunakan <b>desakan, paksaan dan ugutan</b>, termasuk mengugut tidak mengiktiraf raja yang enggan.', 1, 0.38],
          ['<b>Sultan Kedah</b> bertegas enggan; <b>Sultan Terengganu</b> enggan kerana bertentangan dengan Undang-Undang Tubuh Negeri.', 2, 0.02], ['Dalam masa <b>dua bulan</b>, <b>sembilan</b> Raja-raja Melayu menandatangani.', 2, 0.7],
        ];
        const Y = [404, 520, 580, 696, 870, 1046];
        L.forEach(([t, k, f], i) => write(S, t, { y: Y[i], at: k + f, fs: 36, dur: 1.4 }));
        S.stamp('8 / 8', { x: 780, y: 1180, w: 240, at: 3, d: 0.1, fs: 70, style: 'text-align:center' });
      },
    },
    {
      id: 'B_lupa', bg: 'grid', transition: 'flip',
      lines: [
        'Macam mana kalau kau lupa fakta? Jangan panik, dan jangan tinggalkan kosong.',
        'Untuk soalan KBAT dan huraian, fikir guna logik sejarah: apa sebabnya, siapa yang terlibat, dan apa kesannya kepada rakyat dan negara.',
        'Jawapan yang logik dan relevan masih boleh dapat markah. Untuk soalan fakta pula, tulis kata kunci yang kau ingat daripada bab tersebut.',
      ],
      board: { name: 'Bila lupa fakta', visual: 'Mentol; tiga soalan bantu: SEBAB? SIAPA? KESAN?; kad "logik + relevan = masih dapat markah"; cop JANGAN KOSONG.', doodle: 'Mentol, tanda soal.', text: 'Jangan panik · jangan kosong · fikir: sebab? siapa? kesan? · logik + relevan masih dapat markah · soalan fakta: tulis kata kunci yang diingat', anim: 'Soalan bantu pop mengikut sebutan.' },
      draw(S, { D }) {
        heading(S, 'Lupa Fakta? <span class="red">Jangan Panik</span>');
        S.add(D.bulb(), { anim: 'pop', x: 440, y: 390, w: 200, at: 0, d: 0.3 });
        [['SEBAB?', 0.42], ['SIAPA?', 0.58], ['KESAN?', 0.75]].forEach(([t, f], i) =>
          S.card(`<div class="t-h2" style="text-align:center">${t}</div>`, { anim: 'pop', x: 60 + i * 340, y: 640, w: 280, at: 1 + f, notape: true, rot: i % 2 ? 2 : -2 }));
        S.card('<div class="t-body" style="font-size:42px">Logik + relevan = <span class="hl">masih dapat markah</span></div>', { color: 'gold', anim: 'slideU', x: 60, y: 850, w: 960, at: 2, d: 0 });
        S.card('<div class="t-body" style="font-size:38px">Soalan fakta: tulis <b>kata kunci</b> yang kau ingat daripada bab itu</div>', { anim: 'slideU', x: 60, y: 1020, w: 960, at: 2, d: 0.55, notape: true });
      },
    },
    // ================= 5. FORMULA KBAT · PESAT =================
    {
      id: 'kbat_intro', transition: 'zoom',
      lines: [
        'Sekarang, bahagian paling penting: **formula KBAT**.',
        'Bila soalan tanya tentang kepentingan, kesan, manfaat, usaha, langkah, peranan, iktibar, cabaran, ataupun aplikasi masa kini, kau boleh jana idea guna lima dimensi.',
        'Senang nak ingat: **PESAT**. Politik, Ekonomi, Sosial, Agama dan nilai, dan Teknologi.',
      ],
      board: { name: '5 · Formula KBAT: PESAT', visual: 'Cip jenis soalan KBAT; kemudian akronim gergasi P-E-S-A-T, setiap huruf pop dengan namanya.', doodle: 'Bulatan huruf, cip.', text: 'Kepentingan · kesan · manfaat · usaha · langkah · peranan · iktibar · cabaran · aplikasi masa kini ➜ PESAT: Politik · Ekonomi · Sosial · Agama/nilai · Teknologi', anim: 'Cip muncul satu demi satu; huruf PESAT pop mengikut sebutan.' },
      draw(S) {
        S.text('5 · Formula <span class="hl">KBAT</span>', { size: 'title', x: 60, y: 290, w: 960, align: 'center', at: 0, d: -0.3 });
        const T = ['kepentingan', 'kesan', 'manfaat', 'usaha', 'langkah', 'peranan', 'iktibar', 'cabaran', 'aplikasi masa kini'];
        S.add(`<div style="text-align:center">${T.map((t, i) => chip(t, i % 3 === 0 ? '#FAE6A2' : PAPER, 32)).join('')}</div>`, { anim: 'fade', x: 60, y: 420, w: 960, at: 1, d: 0.2, sfx: false });
        PESAT.forEach(([L, name, c], i) => {
          S.add(letter(L, c, 150), { anim: 'pop', x: 55 + i * 196, y: 720, w: 150, at: 2, d: 0.15 + i * 0.32 });
          S.text(name.split(' / ')[0], { size: 'label', x: 25 + i * 196, y: 890, w: 210, align: 'center', at: 2, d: 0.25 + i * 0.32, style: 'font-size:34px' });
        });
      },
    },
    {
      id: 'kbat_pes', bg: 'grid', transition: 'paper',
      lines: [
        '**Politik**: fikir tentang kestabilan negara, kepimpinan, perpaduan, keamanan, kedaulatan, pentadbiran, integriti, dan keselamatan.',
        '**Ekonomi**: peluang pekerjaan, kemakmuran, perdagangan, pendapatan, pembangunan, taraf hidup, dan kestabilan ekonomi.',
        '**Sosial**: perpaduan masyarakat, pendidikan, keharmonian, identiti nasional, kesejahteraan, toleransi, dan hubungan antara kaum.',
      ],
      board: { name: 'PESAT (1): Politik · Ekonomi · Sosial', visual: 'Tiga kad dimensi, setiap satu dengan huruf besar dan cip kata kunci.', doodle: 'Bulatan huruf, cip.', text: 'POLITIK: kestabilan, kepimpinan, perpaduan, keamanan, kedaulatan, pentadbiran, integriti, keselamatan · EKONOMI: pekerjaan, kemakmuran, perdagangan, pendapatan, pembangunan, taraf hidup · SOSIAL: perpaduan, pendidikan, keharmonian, identiti nasional, kesejahteraan, toleransi, hubungan kaum', anim: 'Setiap kad muncul pada barisnya.' },
      draw(S) {
        dimCard(S, PESAT[0], ['kestabilan', 'kepimpinan', 'perpaduan', 'keamanan', 'kedaulatan', 'pentadbiran', 'integriti', 'keselamatan'], 300, 0);
        dimCard(S, PESAT[1], ['peluang pekerjaan', 'kemakmuran', 'perdagangan', 'pendapatan', 'pembangunan', 'taraf hidup'], 620, 1);
        dimCard(S, PESAT[2], ['perpaduan', 'pendidikan', 'keharmonian', 'identiti nasional', 'kesejahteraan', 'toleransi', 'hubungan kaum'], 940, 2);
      },
    },
    {
      id: 'kbat_at', transition: 'flip',
      lines: [
        '**Agama dan nilai**: nilai murni, tanggungjawab, amanah, hormat-menghormati, keadilan, etika, dan pengajaran.',
        '**Teknologi**: inovasi, kemajuan teknologi, penyebaran maklumat, komunikasi, produktiviti, dan kemudahan rakyat.',
      ],
      board: { name: 'PESAT (2): Agama/nilai · Teknologi', visual: 'Dua kad dimensi dengan cip kata kunci.', doodle: 'Bulatan huruf, cip.', text: 'AGAMA / NILAI: nilai murni, tanggungjawab, amanah, hormat-menghormati, keadilan, etika, pengajaran · TEKNOLOGI: inovasi, penyebaran maklumat, komunikasi, produktiviti, kemudahan rakyat', anim: 'Setiap kad muncul pada barisnya.' },
      draw(S) {
        dimCard(S, PESAT[3], ['nilai murni', 'tanggungjawab', 'amanah', 'hormat-menghormati', 'keadilan', 'etika', 'pengajaran'], 330, 0);
        dimCard(S, PESAT[4], ['inovasi', 'kemajuan teknologi', 'penyebaran maklumat', 'komunikasi', 'produktiviti', 'kemudahan rakyat'], 760, 1);
      },
    },
    {
      id: 'kbat_amaran', bg: 'grid', transition: 'paper',
      lines: [
        'Tapi ingat: PESAT ialah **alat jana idea**, bukan jawapan tetap.',
        'Jangan paksa kelima-lima dimensi masuk dalam setiap soalan. Pilih yang paling sesuai, biasanya tiga atau empat, dan pastikan setiap isi betul-betul menjawab soalan.',
      ],
      board: { name: 'PESAT: alat, bukan jawapan tetap', visual: 'Kotak alatan "PESAT"; dua kad: ✗ PAKSA SEMUA · ✓ PILIH 3–4 YANG SESUAI.', doodle: 'Kotak alatan, pangkah, tanda semak.', text: 'PESAT = alat jana idea, bukan jawapan tetap · ✗ paksa 5 dimensi · ✓ pilih 3–4 yang sesuai & menjawab soalan', anim: 'Kad pop mengikut sebutan.' },
      draw(S, { D }) {
        S.card('<div class="t-h2" style="text-align:center">PESAT = <span class="red">alat jana idea</span></div><div class="t-body" style="text-align:center;font-size:40px">bukan jawapan tetap</div>', { color: 'gold', anim: 'pop', x: 100, y: 320, w: 880, at: 0, d: 0.2 });
        S.add(iconRowLocal(D.cross(), 'Paksa <b>5 dimensi</b> masuk setiap soalan'), { anim: 'slideL', x: 60, y: 640, w: 960, at: 1, d: 0, sfx: 'swish' });
        S.add(iconRowLocal(D.check(), 'Pilih <span class="hl">3–4 yang paling sesuai</span>'), { anim: 'slideL', x: 60, y: 820, w: 960, at: 1, d: 0.45, sfx: 'swish' });
        S.add(iconRowLocal(D.check(), 'Setiap isi <span class="hl">menjawab soalan</span>'), { anim: 'slideL', x: 60, y: 1000, w: 960, at: 1, d: 0.75, sfx: 'swish' });
      },
    },
    {
      id: 'demo1_q', transition: 'zoom',
      lines: [
        'Jom cuba. Soalan: pada pendapat anda, apakah kepentingan perpaduan kaum kepada negara? 8 markah.',
        'Langkah satu, jana idea guna PESAT. Politik: negara stabil. Ekonomi: pelabur yakin. Sosial: masyarakat harmoni. Nilai: hormat-menghormati. Teknologi? Kurang berkaitan, jadi kita tinggalkan.',
        'Langkah dua, pilih empat yang paling kuat, dan tulis setiap satu dengan formula: isi, huraian, contoh atau kesan.',
      ],
      board: { name: 'Demo KBAT 1 · kepentingan (sumbang saran)', visual: 'Kad soalan; peta sumbang saran lima cabang PESAT; cabang T dipangkah; empat cabang ditanda.', doodle: 'Peta minda, pangkah, tanda semak.', text: 'Kepentingan perpaduan kaum kepada negara [8 m] · P: negara stabil · E: pelabur yakin · S: masyarakat harmoni · A: hormat-menghormati · T: kurang berkaitan ✗', anim: 'Cabang muncul mengikut sebutan; pangkah pada T; tanda pada 4 cabang.' },
      draw(S, { D }) {
        qCard(S, 'Pada pendapat anda, apakah kepentingan perpaduan kaum kepada negara?', '8 m', { label: 'KBAT · KEPENTINGAN', fs: 40 });
        const B = [['P', 'negara stabil', RED, 0.18], ['E', 'pelabur yakin', NAVY, 0.33], ['S', 'masyarakat harmoni', RED, 0.48], ['A', 'hormat-menghormati', NAVY, 0.63], ['T', 'kurang berkaitan', '#9AA3B5', 0.82]];
        B.forEach(([L, t, c, f], i) => {
          const y = 560 + i * 125;
          S.add(`<div style="display:flex;align-items:center;gap:22px">${letter(L, c, 96)}<div class="t-body" style="font-size:42px">${t}</div></div>`, { anim: 'slideR', x: 80, y, w: 800, at: 1 + f, d: -0.05 });
          S.add(i < 4 ? D.check() : D.cross(), { anim: 'stamp', x: 880, y: y + 8, w: 80, at: i < 4 ? 2 + 0.25 : 1 + f + 0.08, sfx: i === 4 ? 'stamp' : false });
        });
      },
    },
    {
      id: 'demo1_a', bg: 'grid', transition: 'paper',
      lines: [
        'Contoh satu isi: perpaduan kaum menjamin kestabilan politik negara.',
        'Hal ini demikian kerana rakyat yang bersatu tidak mudah berpecah akibat isu perkauman.',
        'Natijahnya, kerajaan dapat menumpukan perhatian kepada pembangunan. Contohnya, Jawatankuasa Hubungan Antara Kaum, atau CLC, selepas 1948 memupuk persefahaman pemimpin pelbagai kaum.',
        'Satu isi, tiga ayat: isi, huraian dan contoh. Ulang untuk tiga isi lagi, dan akhiri dengan satu ayat rumusan.',
      ],
      board: { name: 'Demo KBAT 1 · satu isi lengkap', visual: 'Kertas bergaris; tiga ayat ditulis dengan label ISI / HURAIAN / CONTOH-KESAN; cop "× 4 + RUMUSAN".', doodle: 'Kertas bergaris, label berwarna.', text: 'ISI: perpaduan kaum menjamin kestabilan politik · HURAIAN: rakyat bersatu tidak mudah berpecah akibat isu perkauman · KESAN/CONTOH: kerajaan fokus pembangunan; CLC selepas 1948 memupuk persefahaman pemimpin pelbagai kaum · ulang × 4 + rumusan', anim: 'Setiap ayat ditulis pada barisnya; label pop.' },
      draw(S) {
        S.text('Satu Isi <span class="hl">Lengkap</span>', { size: 'h2', x: 60, y: 290, w: 960, at: 0, d: -0.3 });
        sheetBox(S, 760, { y: 390, at: 0, d: -0.2 });
        write(S, `${ISI}Perpaduan kaum menjamin <b>kestabilan politik</b> negara.`, { y: 410, at: 0, d: 0.05, fs: 38 });
        write(S, `${HUR}<b>Hal ini demikian kerana</b> rakyat yang bersatu tidak mudah berpecah akibat isu perkauman.`, { y: 530, at: 1, d: 0, fs: 38 });
        write(S, `${CON}<b>Natijahnya</b>, kerajaan dapat menumpukan perhatian kepada pembangunan. <b>Contohnya</b>, CLC selepas 1948 memupuk persefahaman pemimpin pelbagai kaum.`, { y: 710, at: 2, d: 0, fs: 38, dur: 1.6 });
        S.stamp('× 4 ISI + RUMUSAN', { x: 200, y: 1190, w: 680, at: 3, d: 0.5, fs: 56, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'demo2', transition: 'flip',
      lines: [
        'Soalan kedua: sebagai warganegara, apakah usaha yang boleh anda lakukan untuk mempertahankan kedaulatan negara? 8 markah.',
        'Jawapan lemah: sayang negara, jaga negara, cintai negara. Tiga ayat, tapi sebenarnya satu idea sahaja yang diulang.',
        'Jawapan lebih baik guna PESAT. Politik: menghormati undang-undang dan institusi raja. Ekonomi: menyokong barangan tempatan. Sosial: menjaga perpaduan dengan rakan pelbagai kaum. Teknologi: tidak menyebarkan berita palsu di media sosial.',
        'Empat isi daripada empat sudut berbeza. Huraikan setiap satu, dan jawapan kau jadi menyeluruh.',
      ],
      board: { name: 'Demo KBAT 2 · usaha', visual: 'Kad soalan; jawapan lemah + cop "1 IDEA DIULANG"; empat isi dengan huruf P/E/S/T.', doodle: 'Huruf PESAT, cop.', text: 'Usaha mempertahankan kedaulatan negara [8 m] · Lemah: sayang/jaga/cintai negara (1 idea diulang) · Baik: P hormati undang-undang & institusi raja · E sokong barangan tempatan · S jaga perpaduan · T tidak sebar berita palsu', anim: 'Isi muncul mengikut sebutan.' },
      draw(S) {
        qCard(S, 'Sebagai warganegara, apakah usaha yang boleh anda lakukan untuk mempertahankan kedaulatan negara?', '8 m', { label: 'KBAT · USAHA', fs: 36 });
        weak(S, '"Sayang negara. Jaga negara. Cintai negara."', { y: 560, at: 1, d: 0 });
        score(S, '1 IDEA', { y: 580, at: 1, d: 0.6, fs: 48 });
        [['P', 'Hormati undang-undang & institusi raja', RED, 0.15], ['E', 'Sokong barangan tempatan', NAVY, 0.4], ['S', 'Jaga perpaduan pelbagai kaum', RED, 0.6], ['T', 'Tidak sebar berita palsu', NAVY, 0.82]].forEach(([L, t, c, f], i) =>
          S.add(`<div class="card notape" style="display:flex;align-items:center;gap:18px;padding:8px 18px">${letter(L, c, 76)}<div class="t-body" style="font-size:38px">${t}</div></div>`, { anim: 'slideR', x: 60, y: 760 + i * 125, w: 960, at: 2 + f, d: -0.05, sfx: 'swish' }));
      },
    },
    {
      id: 'demo3', bg: 'grid', transition: 'paper',
      lines: [
        'Soalan ketiga: apakah iktibar daripada penentangan orang Melayu terhadap Malayan Union? 8 markah.',
        'Gunakan fakta sejarah sebagai bukti. Perpaduan menjadi kekuatan: buat pertama kali, orang Melayu bersatu menentang Malayan Union.',
        'Kepimpinan yang berwibawa penting: Dato\' Onn Jaafar memimpin penentangan melalui UMNO. Dan semangat sanggup berkorban demi maruah bangsa dan negara.',
        'Akhir sekali, kaitkan dengan masa kini: kita perlu bersatu dan berwaspada terhadap sebarang ancaman kepada kedaulatan negara.',
      ],
      board: { name: 'Demo KBAT 3 · iktibar', visual: 'Kad soalan; tiga kad iktibar dengan bukti sejarah; kad emas "KAITAN MASA KINI".', doodle: 'Kad, bintang.', text: 'Iktibar penentangan Malayan Union [8 m] · perpaduan = kekuatan (orang Melayu bersatu buat pertama kali) · kepimpinan berwibawa (Dato\' Onn Jaafar, UMNO) · sanggup berkorban demi maruah bangsa · masa kini: bersatu & berwaspada', anim: 'Kad muncul mengikut sebutan.' },
      draw(S, { D }) {
        qCard(S, 'Apakah iktibar daripada penentangan orang Melayu terhadap Malayan Union?', '8 m', { label: 'KBAT · IKTIBAR', fs: 40 });
        [['Perpaduan = kekuatan', 'orang Melayu bersatu buat pertama kali', 1, 0.2], ['Kepimpinan berwibawa', "Dato' Onn Jaafar memimpin melalui UMNO", 2, 0.02], ['Sanggup berkorban', 'demi maruah bangsa dan negara', 2, 0.6]].forEach(([a, b, k, f], i) =>
          S.card(`<div class="t-h3" style="font-size:40px">${a}</div><div class="t-body" style="font-size:36px">Bukti: ${b}</div>`, { anim: 'slideL', x: 60, y: 560 + i * 175, w: 960, at: k + f, notape: true, pad: '10px 22px' }));
        S.card('<div class="t-h3" style="font-size:40px">KAITAN MASA KINI: <span class="red">bersatu & berwaspada</span></div>', { color: 'gold', anim: 'slideU', x: 60, y: 1110, w: 960, at: 3, d: 0.15 });
      },
    },
    {
      id: 'demo4', transition: 'flip',
      lines: [
        'Soalan keempat: pada pendapat anda, apakah cabaran generasi muda dalam mengekalkan kemerdekaan negara? 8 markah.',
        'Teknologi: penyebaran berita palsu boleh menggugat perpaduan. Sosial: sikap mementingkan diri dan kurang menghayati sejarah. Ekonomi: persaingan global yang sengit. Politik: ancaman terhadap keamanan dan perpaduan.',
        'Perasan tak? Untuk soalan cabaran, dimensi teknologi pula yang paling kuat. Sebab itu, ikut soalan, bukan ikut hafalan.',
      ],
      board: { name: 'Demo KBAT 4 · cabaran', visual: 'Kad soalan; empat cabang PESAT dengan T diletakkan pertama dan diserlah; cop "IKUT SOALAN, BUKAN HAFALAN".', doodle: 'Huruf PESAT, cop.', text: 'Cabaran generasi muda mengekalkan kemerdekaan [8 m] · T berita palsu · S mementingkan diri, kurang hayati sejarah · E persaingan global · P ancaman keamanan & perpaduan', anim: 'Cabang muncul mengikut sebutan; cop dihentak.' },
      draw(S) {
        qCard(S, 'Pada pendapat anda, apakah cabaran generasi muda dalam mengekalkan kemerdekaan negara?', '8 m', { label: 'KBAT · CABARAN', fs: 38 });
        [['T', 'Berita palsu menggugat perpaduan', RED, 0.02], ['S', 'Mementingkan diri, kurang hayati sejarah', NAVY, 0.3], ['E', 'Persaingan global yang sengit', RED, 0.55], ['P', 'Ancaman terhadap keamanan & perpaduan', NAVY, 0.75]].forEach(([L, t, c, f], i) =>
          S.add(`<div class="card notape" style="display:flex;align-items:center;gap:18px;padding:8px 18px${i === 0 ? ';background:#FAE6A2' : ''}">${letter(L, c, 76)}<div class="t-body" style="font-size:38px">${t}</div></div>`, { anim: 'slideR', x: 60, y: 560 + i * 125, w: 960, at: 1 + f, d: -0.05, sfx: 'swish' }));
        S.stamp('IKUT SOALAN, BUKAN HAFALAN', { x: 60, y: 1100, w: 960, at: 2, d: 0.6, fs: 50, style: 'text-align:center;white-space:nowrap' });
      },
    },
    // ================= 6. PENANDA WACANA =================
    {
      id: 'pw_intro', bg: 'dots', transition: 'zoom',
      lines: [
        'Seterusnya, **penanda wacana**. Ini perkataan penyambung yang buat jawapan kau tersusun, dan senang dibaca oleh pemeriksa.',
        'Tapi fahami fungsinya. Penanda wacana ialah **gam**, bukan hiasan.',
      ],
      board: { name: '6 · Penanda wacana', visual: 'Tajuk; tiga kepingan ayat dicantum dengan "gam" penanda wacana; cop "GAM, BUKAN HIASAN".', doodle: 'Kepingan kad, tiub gam.', text: 'Penanda wacana = penyambung yang menyusun jawapan · gam, bukan hiasan', anim: 'Kepingan bercantum; cop dihentak.' },
      draw(S) {
        S.text('6 · <span class="hl">Penanda Wacana</span>', { size: 'title', x: 40, y: 300, w: 1000, align: 'center', at: 0, d: -0.3 });
        ['Isi', 'Huraian', 'Kesan'].forEach((t, i) => S.card(`<div class="t-h3" style="text-align:center">${t}</div>`, { anim: 'pop', x: 60 + i * 340, y: 560, w: 280, at: 0, d: 0.6 + i * 0.3, notape: true }));
        [['Hal ini demikian kerana', 270], ['Natijahnya', 610]].forEach(([t, x], i) => S.add(`<div style="font-family:Caveat;font-weight:700;font-size:34px;color:${RED};text-align:center;background:${GOLD};border:3px solid ${NAVY};border-radius:12px;padding:2px 8px">${t}</div>`, { anim: 'pop', x: x - 20, y: 700, w: 240, at: 0, d: 1.6 + i * 0.4 }));
        S.stamp('GAM, BUKAN HIASAN', { x: 170, y: 900, w: 740, at: 1, d: 0.3, fs: 64, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'pw1', bg: 'grid', transition: 'paper',
      lines: [
        'Untuk memulakan isi: antara langkah yang boleh dilakukan ialah. Salah satu kepentingannya ialah. Hal ini dapat dilihat melalui.',
        'Untuk memberi huraian: hal ini demikian kerana. Ini disebabkan oleh. Keadaan ini berlaku apabila.',
      ],
      board: { name: 'Penanda wacana (1)', visual: 'Dua kad senarai: MULAKAN ISI · HURAIAN.', doodle: 'Kad.', text: 'MULAKAN ISI: Antara langkah yang boleh dilakukan ialah… · Salah satu kepentingannya ialah… · Hal ini dapat dilihat melalui… · HURAIAN: Hal ini demikian kerana… · Ini disebabkan oleh… · Keadaan ini berlaku apabila…', anim: 'Kad meluncur mengikut sebutan.' },
      draw(S) {
        heading(S, 'Penanda Wacana <span class="red">(1)</span>');
        pwCard(S, 'MEMULAKAN ISI', ['Antara langkah yang boleh dilakukan ialah…', 'Salah satu kepentingannya ialah…', 'Hal ini dapat dilihat melalui…'], 410, 0.15);
        pwCard(S, 'MEMBERI HURAIAN', ['Hal ini demikian kerana…', 'Ini disebabkan oleh…', 'Keadaan ini berlaku apabila…'], 780, 1, 'gold');
      },
    },
    {
      id: 'pw2', transition: 'flip',
      lines: [
        'Untuk menyatakan kesan: kesannya. Natijahnya. Impaknya. Oleh itu.',
        'Untuk memberi contoh: sebagai contoh. Misalnya. Contohnya.',
      ],
      board: { name: 'Penanda wacana (2)', visual: 'Dua kad senarai: KESAN · CONTOH.', doodle: 'Kad.', text: 'KESAN: Kesannya… · Natijahnya… · Impaknya… · Oleh itu… · CONTOH: Sebagai contoh… · Misalnya… · Contohnya…', anim: 'Kad meluncur mengikut sebutan.' },
      draw(S) {
        heading(S, 'Penanda Wacana <span class="red">(2)</span>');
        pwCard(S, 'MENYATAKAN KESAN', ['Kesannya…', 'Natijahnya…', 'Impaknya…', 'Oleh itu…'], 410, 0.1);
        pwCard(S, 'MEMBERI CONTOH', ['Sebagai contoh…', 'Misalnya…', 'Contohnya…'], 840, 1, 'gold');
      },
    },
    {
      id: 'pw3', bg: 'grid', transition: 'paper',
      lines: [
        'Untuk cadangan atau langkah: antara usaha yang boleh dilakukan ialah. Pihak kerajaan perlu. Masyarakat juga hendaklah.',
        'Untuk penegasan: jelaslah bahawa. Oleh itu, dapat disimpulkan bahawa. Tegasnya.',
      ],
      board: { name: 'Penanda wacana (3)', visual: 'Dua kad senarai: CADANGAN / LANGKAH · PENEGASAN.', doodle: 'Kad.', text: 'CADANGAN: Antara usaha yang boleh dilakukan ialah… · Pihak kerajaan perlu… · Masyarakat juga hendaklah… · PENEGASAN: Jelaslah bahawa… · Oleh itu, dapat disimpulkan bahawa… · Tegasnya…', anim: 'Kad meluncur mengikut sebutan.' },
      draw(S) {
        heading(S, 'Penanda Wacana <span class="red">(3)</span>');
        pwCard(S, 'CADANGAN / LANGKAH', ['Antara usaha yang boleh dilakukan ialah…', 'Pihak kerajaan perlu…', 'Masyarakat juga hendaklah…'], 410, 0.15);
        pwCard(S, 'PENEGASAN', ['Jelaslah bahawa…', 'Oleh itu, dapat disimpulkan bahawa…', 'Tegasnya…'], 780, 1, 'gold');
      },
    },
    {
      id: 'pw4', transition: 'flip',
      lines: [
        'Tambahan lagi. Untuk menambah isi: selain itu, di samping itu, seterusnya, tambahan pula.',
        'Untuk sebab dan akibat: oleh sebab itu, akibatnya, justeru. Untuk membandingkan: sebaliknya, manakala, berbeza dengan.',
        'Untuk rumusan: kesimpulannya, secara keseluruhannya.',
      ],
      board: { name: 'Penanda wacana (4) – tambahan', visual: 'Empat kad kecil: MENAMBAH ISI · SEBAB-AKIBAT · MEMBANDINGKAN · RUMUSAN.', doodle: 'Kad.', text: 'TAMBAH ISI: Selain itu · Di samping itu · Seterusnya · Tambahan pula · SEBAB-AKIBAT: Oleh sebab itu · Akibatnya · Justeru · BANDING: Sebaliknya · Manakala · Berbeza dengan · RUMUSAN: Kesimpulannya · Secara keseluruhannya', anim: 'Kad pop mengikut sebutan.' },
      draw(S) {
        heading(S, 'Penanda Wacana <span class="red">(4)</span>');
        const G = [['MENAMBAH ISI', ['Selain itu', 'Di samping itu', 'Seterusnya', 'Tambahan pula'], 0, 0.2, ''], ['SEBAB & AKIBAT', ['Oleh sebab itu', 'Akibatnya', 'Justeru'], 1, 0.02, 'gold'], ['MEMBANDINGKAN', ['Sebaliknya', 'Manakala', 'Berbeza dengan'], 1, 0.6, ''], ['RUMUSAN', ['Kesimpulannya', 'Secara keseluruhannya'], 2, 0.02, 'gold']];
        G.forEach(([t, ps, k, f, c], i) => S.card(`<div class="tw red" style="font-size:22px">${t}</div><div class="t-body" style="font-size:36px;line-height:1.2">${ps.join('<br>')}</div>`, { anim: 'pop', x: 60 + (i % 2) * 490, y: 410 + Math.floor(i / 2) * 400, w: 470, at: k + f, color: c, notape: true, pad: '12px 18px', rot: i % 2 ? 1 : -1 }));
      },
    },
    {
      id: 'pw_tips', bg: 'grid', transition: 'paper',
      lines: [
        'Tips: jangan mulakan setiap ayat dengan "selain itu". Pilih penanda wacana yang sesuai dengan fungsi ayat tersebut.',
        'Contohnya: selain itu, perpaduan menarik pelabur. Hal ini demikian kerana negara yang aman memberi keyakinan. Natijahnya, peluang pekerjaan bertambah. Tiga penanda, tiga fungsi berbeza.',
      ],
      board: { name: 'Guna penanda wacana dengan betul', visual: 'Kad pangkah "Selain itu… Selain itu… Selain itu…"; ayat contoh dengan tiga penanda diserlah dan dilabel TAMBAH / HURAI / KESAN.', doodle: 'Pangkah, label.', text: '✗ "Selain itu" setiap ayat · ✓ Selain itu (tambah), perpaduan menarik pelabur. Hal ini demikian kerana (hurai) negara yang aman memberi keyakinan. Natijahnya (kesan), peluang pekerjaan bertambah.', anim: 'Ayat ditulis mengikut sebutan; label pop.' },
      draw(S, { D }) {
        heading(S, 'Guna Dengan <span class="hl">Betul</span>');
        S.add(iconRowLocal(D.cross(), '"Selain itu… Selain itu… Selain itu…"'), { anim: 'slideL', x: 60, y: 410, w: 960, at: 0, d: 0.1, sfx: 'swish' });
        sheetBox(S, 560, { y: 600, at: 1, d: -0.2 });
        write(S, `${tag('TAMBAH', RED)}<b>Selain itu</b>, perpaduan menarik pelabur.`, { y: 620, at: 1, d: 0.02, fs: 38 });
        write(S, `${tag('HURAI', NAVY)}<b>Hal ini demikian kerana</b> negara yang aman memberi keyakinan.`, { y: 760, at: 1, d: 0.28, fs: 38 });
        write(S, `${tag('KESAN', '#5E7D3A')}<b>Natijahnya</b>, peluang pekerjaan bertambah.`, { y: 960, at: 1, d: 0.55, fs: 38 });
      },
    },
    // ================= 7. FORMULA IHC =================
    {
      id: 'formula', transition: 'zoom',
      lines: [
        'Sekarang, gabungkan semuanya dalam satu formula mudah: **isi**, tambah **huraian**, tambah **contoh atau kesan**.',
        'Isi: satu ayat yang terus menjawab soalan. Huraian: kenapa atau bagaimana. Contoh atau kesan: bukti sejarah, situasi masa kini, atau akibatnya.',
        'Untuk soalan KBAT 8 markah, cara yang selamat ialah empat isi yang dihuraikan, ditambah satu ayat rumusan. Tak perlu tulis karangan panjang macam kertas Bahasa Melayu.',
      ],
      board: { name: '7 · Formula ISI + HURAIAN + CONTOH/KESAN', visual: 'Persamaan besar ISI + HURAIAN + CONTOH/KESAN; definisi setiap bahagian; kad "KBAT 8 m = 4 isi berhuraian + rumusan".', doodle: 'Kad persamaan.', text: 'ISI (terus jawab soalan) + HURAIAN (kenapa/bagaimana) + CONTOH/KESAN (bukti sejarah, masa kini, akibat) · KBAT 8 m ≈ 4 isi berhuraian + 1 ayat rumusan · bukan karangan', anim: 'Persamaan pop bahagian demi bahagian.' },
      draw(S) {
        S.text('7 · <span class="hl">Formula</span> Jawapan', { size: 'title', x: 40, y: 300, w: 1000, align: 'center', at: 0, d: -0.3 });
        [['ISI', RED, 0.3], ['+ HURAIAN', NAVY, 0.45], ['+ CONTOH / KESAN', '#5E7D3A', 0.62]].forEach(([t, c, f], i) =>
          S.add(`<div style="font-family:Marker;font-size:58px;color:${c};text-align:center">${t}</div>`, { anim: 'pop', x: 40, y: 440 + i * 85, w: 1000, at: f }));
        [['ISI', 'terus menjawab soalan'], ['HURAIAN', 'kenapa / bagaimana'], ['CONTOH / KESAN', 'bukti sejarah · masa kini · akibat']].forEach(([a, b], i) =>
          S.card(`<div class="t-body" style="font-size:36px"><b>${a}</b>: ${b}</div>`, { anim: 'slideL', x: 60, y: 720 + i * 100, w: 960, at: 1, d: 0.1 + i * 0.25, notape: true, pad: '6px 20px' }));
        S.card('<div class="t-h3" style="font-size:40px;text-align:center">KBAT 8 m ≈ <span class="red">4 isi berhuraian + rumusan</span></div>', { color: 'gold', anim: 'slideU', x: 60, y: 1050, w: 960, at: 2, d: 0.2 });
      },
    },
    {
      id: 'formula_demo', bg: 'grid', transition: 'flip',
      lines: [
        'Satu lagi contoh, soalan kesan: jelaskan kesan penubuhan Persekutuan Tanah Melayu 1948.',
        'Jawapan lemah: Raja-raja dapat balik kuasa. Betul, tapi tak berkembang.',
        'Jawapan lebih baik: kedudukan Raja-raja Melayu dikembalikan. Hal ini demikian kerana Majlis Raja-Raja dibentuk, dan dipengerusikan oleh seorang daripada Raja-raja Melayu. Natijahnya, rang undang-undang Persekutuan perlu mendapat perkenan Raja-raja Melayu.',
        'Isi, huraian, kesan. Dan setiap penanda wacana ada tugasnya.',
      ],
      board: { name: 'Demo formula · soalan kesan', visual: 'Kad soalan; jawapan lemah + cop "TAK BERKEMBANG"; jawapan lebih baik ditulis dengan label ISI / HURAIAN / KESAN.', doodle: 'Kad, label.', text: 'Jelaskan kesan penubuhan PTM 1948 · Lemah: "Raja-raja dapat balik kuasa" · Baik: ISI kedudukan Raja-raja dikembalikan · HURAIAN Majlis Raja-Raja dipengerusikan seorang Raja Melayu · KESAN rang undang-undang perlu perkenan Raja-raja', anim: 'Tulisan wipe mengikut sebutan.' },
      draw(S) {
        qCard(S, 'Jelaskan kesan penubuhan Persekutuan Tanah Melayu 1948.', '8 m', { label: 'SOALAN KESAN' });
        weak(S, '"Raja-raja dapat balik kuasa."', { y: 470, at: 1, d: 0 });
        score(S, 'TAK BERKEMBANG', { y: 490, at: 1, d: 0.5, fs: 32, x: 640 });
        sheetBox(S, 600, { y: 660, at: 2, d: -0.2 });
        write(S, `${ISI}Kedudukan <b>Raja-raja Melayu dikembalikan</b>.`, { y: 680, at: 2, d: 0.02, fs: 38 });
        write(S, `${HUR}<b>Hal ini demikian kerana</b> Majlis Raja-Raja dibentuk dan dipengerusikan oleh seorang daripada Raja-raja Melayu.`, { y: 800, at: 2, d: 0.2, fs: 38 });
        write(S, `${CON}<b>Natijahnya</b>, rang undang-undang Persekutuan perlu mendapat <b>perkenan Raja-raja Melayu</b>.`, { y: 1000, at: 2, d: 0.62, fs: 38 });
      },
    },
    // ================= 8. SIMULASI MASA & SENARAI SEMAK =================
    {
      id: 'masa', transition: 'paper',
      lines: [
        'Urus masa. 2 jam 30 minit, ataupun 150 minit.',
        'Cadangan: Bahagian A, lebih kurang 50 minit, ataupun 12 minit setiap soalan. Bahagian B, lebih kurang 90 minit, ataupun 30 minit setiap soalan.',
        'Baki 10 minit untuk menyemak. Kalau satu soalan dah lebih masa, tinggalkan ruang, teruskan, dan datang balik kemudian.',
      ],
      board: { name: 'Urus masa', visual: 'Bar masa 150 minit: A 50 min (≈12/soalan) · B 90 min (≈30/soalan) · semak 10 min; jam.', doodle: 'Bar masa, jam.', text: '150 minit · A ≈ 50 min (12 min/soalan) · B ≈ 90 min (30 min/soalan) · semak 10 min · lebih masa? tinggalkan ruang, datang balik', anim: 'Segmen bar dilukis mengikut sebutan.' },
      draw(S) {
        heading(S, 'Urus <span class="hl">Masa</span> · 150 minit');
        const seg = [['A · 50 min', '≈ 12 min / soalan', 1, 0.05, 333, NAVY], ['B · 90 min', '≈ 30 min / soalan', 1, 0.5, 600, RED], ['10', 'semak', 2, 0.02, 67, GOLD]];
        let x = 40;
        seg.forEach(([t, d, k, f, w, c], i) => {
          S.add(`<div style="height:110px;background:${c};border:5px solid #172C63;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${i === 2 ? 34 : 44}px;color:${c === GOLD ? NAVY : '#FFFDF7'}">${t}</div>`, { anim: 'wipe', x, y: 470, w, at: k + f, dur: 0.6, sfx: 'pop' });
          if (i < 2) S.text(d, { size: 'label', x, y: 600, w, align: 'center', at: k + f, d: 0.3 });
          x += w;
        });
        S.text('semak', { size: 'label', x: 880, y: 600, w: 180, align: 'center', at: 2, d: 0.2 });
        S.card('<div class="t-body" style="font-size:40px">Lebih masa? <b>Tinggalkan ruang</b>, teruskan, <span class="hl">datang balik</span>.</div>', { anim: 'slideU', x: 60, y: 800, w: 960, at: 2, d: 0.45, tear: true });
      },
    },
    {
      id: 'semak1', bg: 'grid', transition: 'flip',
      lines: [
        'Akhir sekali, senarai semak sebelum masuk dewan peperiksaan.',
        'Faham kata tugas. Ingat formula isi, huraian, dan contoh. Hafal penanda wacana yang berguna. Latih jana idea KBAT dengan PESAT.',
        'Baca soalan betul-betul. Tengok markah dalam kurungan. Jangan tulis isi yang tak relevan, dan jangan ulang isi yang sama.',
      ],
      board: { name: '8 · Senarai semak (1)', visual: 'Senarai semak bergaya buku nota; setiap item ditanda tepat pada sebutan.', doodle: 'Kotak semak, tanda semak.', text: 'Faham kata tugas · Formula isi + huraian + contoh · Penanda wacana · KBAT dengan PESAT · Baca soalan · Tengok markah · Elak isi tak relevan · Jangan ulang isi', anim: 'Tanda semak muncul mengikut sebutan.' },
      draw(S, { D }) {
        heading(S, '8 · <span class="hl">Senarai Semak</span>');
        const I = [['Faham <b>kata tugas</b>', 1, 0.05], ['Formula <b>isi + huraian + contoh</b>', 1, 0.2], ['Hafal <b>penanda wacana</b>', 1, 0.52], ['Jana idea KBAT dengan <b>PESAT</b>', 1, 0.72], ['Baca soalan <b>betul-betul</b>', 2, 0.02], ['Tengok <b>markah</b> dalam kurungan', 2, 0.2], ['Elak isi <b>tak relevan</b>', 2, 0.45], ['Jangan <b>ulang isi</b> yang sama', 2, 0.75]];
        I.forEach(([t, k, f], i) => S.add(`<div class="card notape" style="display:flex;align-items:center;gap:14px;padding:6px 14px"><div style="width:52px;flex:none">${D.check()}</div><div class="t-body" style="font-size:34px">${t}</div></div>`,
          { anim: 'pop', x: 60 + (i % 2) * 490, y: 410 + Math.floor(i / 2) * 175, w: 470, at: k + f, sfx: 'ding' }));
      },
    },
    {
      id: 'semak2', transition: 'paper',
      lines: [
        'Jangan panik bila lupa fakta. Beri jawapan yang relevan, logik dan berkembang.',
        'Urus masa. Jawab semua soalan Bahagian A, dan tiga soalan Bahagian B, ikut arahan kertas soalan.',
        'Dan beberapa perkara kecil yang selalu terlepas: tulis nombor soalan dan ceraian dengan betul, tulis dengan jelas, dan jangan salin semula soalan panjang-panjang.',
      ],
      board: { name: 'Senarai semak (2)', visual: 'Senarai semak lanjutan; tiga kad "perkara kecil".', doodle: 'Tanda semak, pen.', text: 'Jangan panik · relevan, logik, berkembang · urus masa · A semua + B tiga soalan · nombor soalan & ceraian betul · tulisan jelas · jangan salin soalan panjang', anim: 'Tanda semak muncul mengikut sebutan.' },
      draw(S, { D }) {
        heading(S, 'Senarai Semak <span class="red">(2)</span>');
        const I = [['<b>Jangan panik</b> bila lupa fakta', 0, 0.05], ['Jawapan <b>relevan, logik & berkembang</b>', 0, 0.45], ['<b>Urus masa</b>', 1, 0.05], ['A: <b>semua</b> · B: <b>tiga</b> soalan', 1, 0.35]];
        I.forEach(([t, k, f], i) => S.add(`<div class="card notape" style="display:flex;align-items:center;gap:14px;padding:6px 14px"><div style="width:52px;flex:none">${D.check()}</div><div class="t-body" style="font-size:34px">${t}</div></div>`,
          { anim: 'pop', x: 60 + (i % 2) * 490, y: 410 + Math.floor(i / 2) * 175, w: 470, at: k + f, sfx: 'ding' }));
        S.card('<div class="tw red" style="font-size:24px">PERKARA KECIL YANG SELALU TERLEPAS</div><div class="t-body" style="font-size:36px;line-height:1.3">• Nombor soalan & ceraian betul<br>• Tulisan jelas<br>• Jangan salin semula soalan panjang-panjang</div>', { color: 'gold', anim: 'slideU', x: 60, y: 790, w: 960, at: 2, d: 0.15 });
      },
    },
    // ================= PENUTUP =================
    {
      id: 'penutup', bg: 'grid', transition: 'zoom',
      lines: [
        'Sejarah Kertas 2 bukan sekadar menghafal fakta. Ia tentang memahami soalan, menyusun idea, dan menjawab dengan jelas.',
        'Guna teknik ni setiap kali kau buat latihan. Bila dah biasa, ia akan jadi automatik dalam dewan peperiksaan.',
        'Lepas ni, kita sambung siri biasa dengan **Pengenalan Bab 6**. Jumpa di sana!',
      ],
      tail: 0.9,
      board: { name: 'Penutup & teaser Bab 6', visual: 'Tiga blok FAHAM SOALAN + SUSUN IDEA + JAWAB DENGAN JELAS; maskot & kad "Seterusnya: Pengenalan Bab 6 – Ancaman Komunis dan Perisytiharan Darurat".', doodle: 'Blok, pelekat maskot.', text: 'Bukan sekadar hafal: faham soalan · susun idea · jawab dengan jelas · latih teknik ini · Seterusnya: Pengenalan Bab 6', anim: 'Blok pop; maskot & kad pop.' },
      draw(S) {
        S.text('Bukan sekadar <span class="red">hafal</span>', { size: 'h2', x: 60, y: 290, w: 960, align: 'center', at: 0, d: -0.3 });
        [['FAHAM SOALAN', RED, 0.45], ['SUSUN IDEA', NAVY, 0.62], ['JAWAB DENGAN JELAS', RED, 0.8]].forEach(([t, c, f], i) =>
          S.card(`<div class="t-h3" style="text-align:center;font-size:40px;color:${c}">${t}</div>`, { anim: 'pop', x: 60 + i * 330, y: 420, w: 300, at: f, notape: true, pad: '18px 8px', rot: i % 2 ? 1.5 : -1.5 }));
        S.card('<div class="t-body" style="font-size:42px;text-align:center">Latih teknik ni sampai jadi <span class="hl">automatik</span></div>', { tear: true, anim: 'slideU', x: 60, y: 620, w: 960, at: 1, d: 0.2 });
        S.mascot({ x: 80, y: 860, w: 300, at: 2, d: 0 });
        S.card('<div class="t-label red">Seterusnya</div><div class="t-h3">Pengenalan Bab 6: Ancaman Komunis dan Perisytiharan Darurat</div>', { x: 410, y: 900, w: 600, at: 2, d: 0.4 });
      },
    },
    END,
  ],
};

// icon + text row used above (local, slightly larger than b4lib iconRow)
function iconRowLocal(ic, html) {
  return `<div class="card notape" style="display:flex;align-items:center;gap:20px;padding:12px 22px"><div style="width:76px;flex:none">${ic}</div><div class="t-body" style="font-size:42px">${html}</div></div>`;
}
