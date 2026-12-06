// Shared intro + promo outro for every "Episod Latihan Kertas 1" video. Brand palette only.
// Intro: hook ➜ "JOM KITA ULANG KAJI!" ➜ series title ➜ SET | EPISOD ➜ Soalan 1.
// Promo (always AFTER all questions/answers/recap): B2 – Pakej Kertas 1 · RM7.95 · 40 fail · T4 + T5 · PM di TikTok.
import { NAVY, GOLD, RED, PAPER, NOW } from './b4lib.js';

const T_INTRO = 1.0, T_PROMO = 1.1;                // natural teacher pace (local time-stretch only: no extra credits)
const Li = (text, say) => ({ text, tempo: T_INTRO, ...(say ? { say } : {}) });
const L = (text, say) => ({ text, tempo: T_PROMO, ...(say ? { say } : {}) });      // `say` = spoken form (screen/subtitle keep `text`)
const tight = { gap: 0.4, tail: 0.4 };

const productSvg = (D) => `<svg viewBox="0 0 620 520">
${D.R.rect(60, 70, 420, 400, { fill: '#DCE3EE', strokeWidth: 4 })}
${D.R.rect(110, 40, 420, 400, { fill: PAPER, strokeWidth: 4 })}
${D.R.rect(150, 20, 430, 420, { fill: '#F3EBDD', strokeWidth: 5 })}
${D.R.rect(150, 20, 430, 96, { fill: NAVY, strokeWidth: 5 })}
<text x="365" y="86" font-family="Marker" font-size="58" fill="${GOLD}" text-anchor="middle">KERTAS 1</text>
${[170, 230, 290, 350].map((y, i) => `${D.R.rect(186, y, 40, 40, { fill: PAPER, strokeWidth: 3 })}<path d="M194 ${y + 20} L204 ${y + 32} L222 ${y + 6}" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/>${D.R.line(250, y + 22, 548, y + 22, { strokeWidth: 5 })}`).join('')}
${D.R.rect(20, 360, 170, 110, { fill: RED, strokeWidth: 5 })}
<text x="105" y="437" font-family="Marker" font-size="82" fill="${PAPER}" text-anchor="middle">B2</text>
</svg>`;

export function introScenes({ set, ep, a, b }) {
  return [
    {
      id: 'intro-hook', bg: 'dots', chrome: false, ...tight, lead: 0.25,
      lines: [Li('SPM Sejarah Kertas 1 kena repeat?'), Li('Jangan risau, jom kita ulang kaji sama-sama!')],
      board: { name: 'Intro 1 – hook', visual: 'Frame pertama lengkap: teks besar "SPM SEJARAH KERTAS 1 KENA REPEAT?" dengan doodle skrol, mahkota, kapal, keris dan tanda soal; kemudian cop "JOM KITA ULANG KAJI!".', doodle: 'Skrol, mahkota, kapal, keris, tanda soal, cop.', text: 'SPM SEJARAH KERTAS 1 KENA REPEAT? · JOM KITA ULANG KAJI!', anim: 'Semua kelihatan pada 0:00, ikon berdenyut; cop dihentak pada ayat kedua.', music: 'Sting jenama pembuka.' },
      draw(S, { D }) {
        S.text('SPM SEJARAH<br><span class="red">KERTAS 1</span><br><span class="hl">KENA REPEAT?</span>', { size: 'title', x: 30, y: 300, w: 1020, align: 'center', ...NOW, style: 'font-size:112px;line-height:1.12' });
        S.svg(D.scroll('', {}), { ...NOW, x: 60, y: 740, w: 220, pulse: [{ at: 0, d: 0.6 }] });
        S.add(D.crown(), { ...NOW, x: 300, y: 760, w: 180, pulse: [{ at: 0, d: 1.0 }] });
        S.svg(D.ship(), { ...NOW, x: 500, y: 740, w: 260, pulse: [{ at: 0, d: 1.4 }] });
        S.add(D.keris(), { ...NOW, x: 790, y: 740, w: 200, pulse: [{ at: 0, d: 1.8 }] });
        S.add(D.question(), { ...NOW, x: 470, y: 990, w: 130, pulse: [{ at: 0, d: 0.3 }] });
        S.stamp('JOM KITA ULANG KAJI!', { x: 60, y: 1150, w: 960, at: 1, d: 0.15, fs: 70, style: 'text-align:center;white-space:nowrap' });
      },
    },
    {
      id: 'intro-siri', bg: 'grid', transition: 'wipe', chrome: false, ...tight,
      lines: [Li('Dalam episod kali ni, kita akan jawab soalan latihan Kertas 1, lengkap dengan penerangan kenapa jawapan tu betul.'), Li('Bukan sekadar hafal jawapan, kita faham sejarah di sebalik setiap soalan.')],
      board: { name: 'Intro 2 – tajuk siri', visual: 'Kad tajuk "EPISOD LATIHAN KERTAS 1" dengan garis bawah; lencana "SET 1 | EPISOD n"; kemudian dua kad: "BUKAN HAFAL" (pangkah) dan "FAHAM SEJARAH" (tanda semak + mentol).', doodle: 'Garis bawah, lencana, pangkah, semak, mentol.', text: `EPISOD LATIHAN KERTAS 1 · SET ${set} | EPISOD ${ep} · BUKAN HAFAL ✗ · FAHAM SEJARAH ✓`, anim: 'Tajuk ditulis; lencana pop; dua kad meluncur.' },
      draw(S, { D }) {
        S.add('<div style="text-align:center"><span class="pill">TITIK SEJARAH</span></div>', { anim: 'pop', x: 40, y: 300, w: 1000, at: 0, d: -0.1 });
        S.text('EPISOD LATIHAN<br><span class="red">KERTAS 1</span>', { size: 'title', x: 30, y: 400, w: 1020, align: 'center', at: 0, d: 0.1, dur: 0.9, style: 'font-size:104px;line-height:1.1' });
        S.svg(D.underline(640), { x: 220, y: 700, w: 640, at: 0, d: 1.0, dur: 0.6 });
        S.card(`<div class="t-big" style="font-size:92px;text-align:center;line-height:1.1">SET ${set} <span class="red">|</span> EPISOD ${ep}</div>`, { color: 'gold', anim: 'pop', x: 110, y: 800, w: 860, at: 0, d: 1.8 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">BUKAN HAFAL</div>', { notape: true, anim: 'slideL', x: 60, y: 1080, w: 470, at: 1, d: 0.1 });
        S.add(D.cross(), { anim: 'stamp', x: 455, y: 1020, w: 90, at: 1, d: 0.6 });
        S.card('<div class="t-h3" style="font-size:44px;text-align:center">FAHAM SEJARAH</div>', { notape: true, color: 'gold', anim: 'slideR', x: 550, y: 1080, w: 470, at: 1, d: 1.6 });
        S.add(D.bulb(), { anim: 'pop', x: 900, y: 1020, w: 110, at: 1, d: 2.2 });
      },
    },
    {
      id: 'intro-mula', bg: 'dots', transition: 'zoom', chrome: false, lead: 0.3, gap: 0.3, tail: 0.3,
      lines: [Li('Dah bersedia? Jom mula!')],
      board: { name: 'Intro 3 – jom mula', visual: 'Lencana besar "SET n | EPISOD n"; "SOALAN a–b"; maskot rasmi menunjuk; cop "JOM MULA!".', doodle: 'Lencana, maskot, cop.', text: `SET ${set} | EPISOD ${ep} · SOALAN ${a}–${b} · JOM MULA!`, anim: 'Lencana pop; maskot pop; cop dihentak; terus ke Soalan.' },
      draw(S) {
        S.card(`<div class="t-big" style="font-size:104px;text-align:center;line-height:1.1">SET ${set} <span class="red">|</span> EPISOD ${ep}</div><div class="t-label" style="font-size:52px;text-align:center">Soalan ${a}–${b}</div>`, { color: 'gold', anim: 'pop', x: 80, y: 360, w: 920, at: 0, d: -0.1 });
        S.mascot({ x: 330, y: 700, w: 420, at: 0, d: 0.3 });
        S.stamp('JOM MULA!', { x: 200, y: 1190, w: 680, at: 0, d: 0.7, fs: 92, style: 'text-align:center;white-space:nowrap' });
      },
    },
  ];
}

export function promoScenes() {
  return [
    {
      id: 'promo-1', bg: 'dots', transition: 'wipe', chrome: false, ...tight,
      lines: [L('Mahu lebih banyak latihan Kertas 1 untuk persediaan SPM?'), L('Boleh dapatkan Pakej Kertas 1 daripada Titik Sejarah, dengan harga promosi hanya RM7.95!', 'Boleh dapatkan Pakej Kertas 1 daripada Titik Sejarah, dengan harga promosi hanya tujuh ringgit sembilan puluh lima sen!')],
      board: { name: 'Promo 1 – produk & harga', visual: 'Soalan besar "Mahu lebih banyak latihan Kertas 1?"; produk doodle "B2 · PAKEJ KERTAS 1" (timbunan kertas, tanda semak); lencana merah "RM7.95 · HARGA PROMOSI" berdenyut.', doodle: 'Timbunan kertas, lencana harga.', text: 'MAHU LEBIH BANYAK LATIHAN KERTAS 1? · B2 – PAKEJ KERTAS 1 · HARGA PROMOSI RM7.95', anim: 'Soalan ditulis; produk pop; harga pop & berdenyut pada "RM7.95".', music: 'Muzik lebih bertenaga.' },
      draw(S, { D }) {
        S.text('Mahu lebih banyak<br>latihan <span class="red">KERTAS 1</span><br><span class="hl">untuk SPM?</span>', { size: 'title', x: 30, y: 300, w: 1020, align: 'center', at: 0, d: -0.1, dur: 0.9, style: 'font-size:92px;line-height:1.12' });
        S.svg(productSvg(D), { anim: 'pop', x: 70, y: 660, w: 600, at: 1, d: 0.2 });
        S.card('<div class="t-h3" style="font-size:40px;text-align:center;white-space:nowrap">B2 · PAKEJ KERTAS 1</div>', { notape: true, anim: 'slideU', x: 110, y: 1200, w: 560, at: 1, d: 0.9 });
        S.add(`<div style="width:100%;height:100%;border-radius:50%;background:${RED};border:10px solid ${NAVY};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:8px 9px 0 ${NAVY}"><div style="font-family:Marker;font-size:34px;color:#F3EBDD">HARGA PROMOSI</div><div style="font-family:Marker;font-size:86px;color:${GOLD};line-height:1.05">RM7.95</div></div>`, { anim: 'pop', x: 650, y: 820, w: 380, h: 380, at: 1, d: 3.4, pulse: [{ at: 1, d: 4.2 }], sfx: 'ding' });
      },
    },
    {
      id: 'promo-2', bg: 'grid', transition: 'paper', chrome: false, ...tight,
      lines: [L('Mengandungi 40 fail latihan Kertas 1 untuk Tingkatan 4 dan Tingkatan 5.'), L('Sesuai untuk korang yang nak tambah latihan, uji kefahaman dan tingkatkan persediaan sebelum SPM.')],
      board: { name: 'Promo 2 – kandungan & manfaat', visual: 'Cop "40 FAIL LATIHAN"; kad "TINGKATAN 4 + TINGKATAN 5 (FORMAT PENUH)"; tiga baris manfaat bertanda semak.', doodle: 'Cop, kad, tanda semak.', text: '40 FAIL LATIHAN · TINGKATAN 4 + TINGKATAN 5 (FORMAT PENUH) · TAMBAH LATIHAN · UJI KEFAHAMAN · TINGKAT PERSEDIAAN SPM', anim: 'Cop dihentak; kad pop; manfaat muncul satu demi satu.' },
      draw(S, { D }) {
        S.stamp('40 FAIL LATIHAN', { x: 60, y: 320, w: 960, at: 0, d: 0.1, fs: 96, style: 'text-align:center;white-space:nowrap' });
        S.card('<div class="t-h3" style="font-size:52px;text-align:center">TINGKATAN 4 <span class="red">+</span> TINGKATAN 5</div><div class="t-label red" style="font-size:44px;text-align:center">(format penuh)</div>', { color: 'gold', anim: 'pop', x: 70, y: 560, w: 940, at: 0, d: 2.4 });
        ['Tambah latihan', 'Uji kefahaman', 'Tingkat persediaan SPM'].forEach((t, i) => {
          S.card(`<div style="display:flex;align-items:center;gap:18px"><div style="width:70px;flex:none">${D.check()}</div><div class="t-body" style="font-size:50px">${t}</div></div>`, { notape: true, anim: 'slideL', x: 90, y: 860 + i * 150, w: 900, at: 1, d: 1.6 + i * 1.3, pad: '10px 24px' });
        });
      },
    },
    {
      id: 'promo-3', bg: 'dots', transition: 'zoom', chrome: false, ...tight, tail: 0.4,
      lines: [L('Berminat? PM kami di TikTok untuk dapatkan bahan latihan!')],
      board: { name: 'Promo 3 – ajakan beli', visual: 'Kad besar "NAK BELI? PM DI TIKTOK" dengan anak panah; maskot; produk kecil + "RM7.95".', doodle: 'Anak panah, maskot, produk kecil.', text: 'NAK BELI? PM DI TIKTOK · B2 PAKEJ KERTAS 1 · RM7.95', anim: 'Kad naik; anak panah dilukis; maskot pop; harga berdenyut.' },
      draw(S, { D }) {
        S.card('<div class="t-big" style="font-size:112px;text-align:center;line-height:1.05;color:#C93436">NAK BELI?</div><div class="t-h3" style="font-size:80px;text-align:center"><span class="hl">PM DI TIKTOK</span></div>', { color: 'gold', anim: 'pop', x: 70, y: 330, w: 940, at: 0, d: -0.1 });
        S.arrow(300, 690, 380, 830, { at: 0, d: 0.9, color: RED, bend: 0.2 });
        S.mascot({ x: 60, y: 820, w: 400, at: 0, d: 0.6 });
        S.svg(productSvg(D), { anim: 'pop', x: 520, y: 780, w: 480, at: 0, d: 1.2 });
        S.card('<div class="t-big" style="font-size:80px;text-align:center;color:#C93436">RM7.95</div>', { notape: true, anim: 'pop', x: 590, y: 1190, w: 340, at: 0, d: 1.9, pulse: [{ at: 0, d: 2.6 }] });
      },
    },
  ];
}
