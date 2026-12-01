// BAB 2 · VERSI YOUTUBE (16:9) – keseluruhan Bab 2 dalam satu video berterusan.
// Menggunakan semula SEMUA adegan, skrip, ilustrasi dan kuiz EP01–EP10 (versi TikTok) mengikut turutan asal.
// Perubahan hanya untuk satu video berterusan:
//   • penanda perjalanan subtopik ringkas (tanpa narasi) sebelum setiap subtopik & ulang kaji;
//   • kad jenama penutup hanya sekali (di hujung video);
//   • ayat "episod seterusnya" ➜ "subtopik seterusnya" (dan rujukan EP1–EP9).
// Susun atur 16:9 dibina oleh enjin (runtime.js → foldLayout) daripada kedudukan elemen setiap adegan.
import e1 from './ep01.js';
import e2 from './ep02.js';
import e3 from './ep03.js';
import e4 from './ep04.js';
import e5 from './ep05.js';
import e6 from './ep06.js';
import e7 from './ep07.js';
import e8 from './ep08.js';
import e9 from './ep09.js';
import e10 from './ep10.js';
import { SRC } from './lib2.js';

const EPS = [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10];
export const STOPS = [
  ['2.1', 'Maksud Nasionalisme'],
  ['2.2', 'Perkembangan Idea Nasionalisme di Barat'],
  ['2.3', 'Perkembangan Nasionalisme di Asia'],
  ['2.4', 'Perkembangan Nasionalisme di Asia Tenggara'],
  ['2.5', 'Kesedaran Nasionalisme di Negara Kita'],
  ['2.6', 'Faktor Kemunculan Gerakan Nasionalisme'],
  ['2.7', 'Perkembangan Nasionalisme'],
  ['2.8', 'Kesan Perkembangan Nasionalisme'],
  ['★', 'Ulang Kaji + Kuiz'],
];

// TikTok-series wording ➜ one continuous video (only these phrases change).
const FIX = [
  ['Jom tonton episod seterusnya!', 'Jom teruskan ke subtopik seterusnya!'],
  ['Jom ke episod seterusnya!', 'Jom ke subtopik seterusnya!'],
  ['dalam episod seterusnya', 'dalam subtopik seterusnya'],
  ['Jom tonton episod 2.7!', 'Jom ke subtopik 2.7!'],
  ['dalam episod 2.8!', 'dalam subtopik 2.8!'],
  ['dalam episod ulang kaji!', 'dalam bahagian ulang kaji!'],
  ['Tonton semula Episod 1 hingga 9 siri Bab 2 ini.', 'Tonton semula mana-mana subtopik dalam video ini.'],
];
const fixText = (t) => FIX.reduce((acc, [a, b]) => acc.split(a).join(b), t);
const fixLines = (lines) => (lines || []).map((l) => (typeof l === 'string' ? fixText(l) : { ...l, text: fixText(l.text) }));

// Journey-map card shown briefly before each subtopic (native 16:9 drawing, no narration).
function tracker(k) {
  const [num, name] = STOPS[k];
  return {
    id: `peta-${num === '★' ? 'ulangkaji' : num}`, native: true, chrome: false, bg: 'grid', transition: 'wipe', lines: [], minDur: 3.6,
    board: {
      name: `Peta perjalanan Bab 2 – ${num === '★' ? 'Ulang kaji' : 'Subtopik ' + num}`,
      visual: 'Laluan bertitik melengkung merentas skrin dengan 9 hentian (2.1–2.8 + ulang kaji); hentian selesai bertanda semak, hentian semasa membesar merah; kad tajuk subtopik di bawah.',
      doodle: 'Laluan bertitik navy, bulatan bernombor, tanda semak emas, kad tajuk.',
      text: `BAB 2 · KEBANGKITAN NASIONALISME · ${num === '★' ? 'ULANG KAJI + KUIZ' : 'SUBTOPIK ' + num + ' · ' + name}`,
      anim: 'Laluan dilakar; hentian pop berturutan; hentian semasa berdenyut; kad tajuk meluncur naik.',
      music: 'Muzik latar diteruskan (tiada narasi).',
    },
    draw(S) {
      S.text('BAB 2 · KEBANGKITAN <span class="red">NASIONALISME</span>', { size: 'h2', x: 160, y: 120, w: 1600, align: 'center', at: 'start', d: -0.3, dur: 0.7 });
      const n = STOPS.length, X = (i) => 190 + (i * 1540) / (n - 1), Y = (i) => (i % 2 ? 520 : 420);
      let d = `M${X(0)} ${Y(0)}`;
      for (let i = 1; i < n; i++) d += ` Q${(X(i - 1) + X(i)) / 2} ${i % 2 ? 380 : 560} ${X(i)} ${Y(i)}`;
      S.add(`<svg viewBox="0 0 1920 1080"><path d="${d}" stroke="#172C63" stroke-width="8" fill="none" stroke-dasharray="6 20" stroke-linecap="round"/></svg>`, { anim: 'wipe', x: 0, y: 0, w: 1920, at: 'start', d: -0.2, dur: 1.0, sfx: false });
      STOPS.forEach(([no], i) => {
        const done = i < k, cur = i === k, size = cur ? 170 : 116;
        const bg = done ? '#172C63' : cur ? '#C93436' : '#FFFDF7', fg = done || cur ? '#F5C928' : '#172C63';
        S.add(`<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:6px solid #172C63;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:Marker;font-size:${cur ? 52 : 36}px;color:${fg};box-shadow:6px 7px 0 rgba(23,44,99,.85)">${done ? '✓' : no}</div>`,
          { anim: 'pop', x: X(i) - size / 2, y: Y(i) - size / 2, w: size, at: 'start', d: 0.1 + i * 0.12, sfx: cur ? 'pop' : false, pulse: cur ? [{ at: 'start', d: 1.6 }] : [] });
      });
      S.card(`<div class="t-label" style="color:#C93436;text-align:center;font-size:44px">${num === '★' ? 'Bahagian akhir' : 'Subtopik ' + num}</div><div class="t-h2" style="text-align:center;font-size:66px">${name}</div>`,
        { color: 'gold', anim: 'slideU', x: 260, y: 700, w: 1400, at: 'start', d: 1.2, pad: '18px 30px' });
    },
  };
}

const scenes = [];
EPS.forEach((ep, ei) => {
  if (ei >= 1) scenes.push(tracker(ei - 1));
  ep.scenes.forEach((sc, si) => {
    if (sc.id === 'akhir' && ei < EPS.length - 1) return;          // brand end card only once, at the very end
    const c = { ...sc, header: ep.header };   // narration unchanged → reuses the stored audio (0 credits)
    if (si === 0 && ei > 0) c.transition = 'zoom';
    // quiz cards and the final pill grid read best as one centred column
    if (ei === EPS.length - 1 && ['q1', 'q2', 'q3', 'penutup'].includes(sc.id)) c.fold = false;
    scenes.push(c);
  });
});

export default {
  id: 'YT',
  file: 'Bab2_Kebangkitan_Nasionalisme_YouTube_16x9',
  title: 'Bab 2 Kebangkitan Nasionalisme – Video Penuh (YouTube 16:9)',
  header: e1.header,
  src: SRC,
  music: { key: 59, bpm: 102, variant: 0 },
  scenes,
};
