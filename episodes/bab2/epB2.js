// BAB 2 PENUH – YouTube 16:9 compilation of Episodes 01–10, following the Bab 1 template (episodes/epB1.js on
// branch ccr-58220be2-jnb9nw): Pengenalan → 2.1 … 2.8 → Ulang Kaji & Kuiz.
// Every scene, line and quiz is reused unchanged from the original episodes (same narration audio, 0 new TTS);
// only the per-episode brand end cards between sections are replaced by short section divider cards.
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

const PARTS = [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 2', title: 'Kebangkitan Nasionalisme', yt: 'Pengenalan – Kebangkitan Nasionalisme' },
  { ep: e2, tag: '2.1', label: '2.1 Maksud Nasionalisme', title: 'Maksud Nasionalisme', yt: '2.1 Maksud Nasionalisme' },
  { ep: e3, tag: '2.2', label: '2.2 Nasionalisme di Barat', title: 'Perkembangan Idea Nasionalisme di Barat', yt: '2.2 Perkembangan Idea Nasionalisme di Barat' },
  { ep: e4, tag: '2.3', label: '2.3 Nasionalisme di Asia', title: 'Perkembangan Nasionalisme di Asia', yt: '2.3 Perkembangan Nasionalisme di Asia' },
  { ep: e5, tag: '2.4', label: '2.4 Nasionalisme di Asia Tenggara', title: 'Perkembangan Nasionalisme di Asia Tenggara', yt: '2.4 Perkembangan Nasionalisme di Asia Tenggara' },
  { ep: e6, tag: '2.5', label: '2.5 Kesedaran Nasionalisme', title: 'Kesedaran Nasionalisme di Negara Kita', yt: '2.5 Kesedaran Nasionalisme di Negara Kita' },
  { ep: e7, tag: '2.6', label: '2.6 Faktor Kemunculan Gerakan', title: 'Faktor Kemunculan Gerakan Nasionalisme', yt: '2.6 Faktor Kemunculan Gerakan Nasionalisme' },
  { ep: e8, tag: '2.7', label: '2.7 Perkembangan Nasionalisme', title: 'Perkembangan Nasionalisme', yt: '2.7 Perkembangan Nasionalisme' },
  { ep: e9, tag: '2.8', label: '2.8 Kesan Nasionalisme', title: 'Kesan Perkembangan Nasionalisme', yt: '2.8 Kesan Perkembangan Nasionalisme' },
  { ep: e10, tag: 'ULANG KAJI', label: 'Ulang Kaji & Kuiz', title: 'Apa Yang Kita Perlu Ingat? + Kuiz 3 Soalan', yt: 'Ulang Kaji Bab 2' },
];
const N = PARTS.length;

// Section divider (silent, ~4 s), drawn natively for 16:9 in the doodle notebook style. This is the only place the
// chapter overview ("Peta Bab 2") appears: done sections ticked, the new one highlighted, the rest still to come.
function divider(k) {
  const p = PARTS[k];
  const big = p.tag.length > 4 ? 120 : 190;
  const RY = 232, RS = 68;                      // 10 rows (Bab 1 had 6) → tighter row spacing
  return {
    id: 'bahagian-' + (k + 1), section: k, native: true, chrome: false, transition: 'flip', bg: 'navy', lines: [], minDur: 4.0, fold: false,
    board: {
      name: `Pembahagi bahagian ${k + 1}/${N} – ${p.tag}`,
      visual: 'Halaman navy bergrid. Kiri: kad kertas koyak dengan nombor subtopik dan tajuk. Kanan: kad "Peta Bab 2" – bahagian selesai ditanda ✓, bahagian baharu diserlah kuning dengan anak panah.',
      doodle: 'Kad kertas koyak, tanda ✓, anak panah lakaran, garis serlah.', text: `BAHAGIAN ${k + 1} / ${N} · ${p.tag} · ${p.title}`,
      anim: 'Selak halaman masuk; kad tajuk pop; senarai peta bab meluncur masuk satu demi satu; bahagian semasa berdenyut.', music: 'Sting jenama; muzik bahagian baharu bermula.',
    },
    draw(S) {
      S.add(`<div class="tw" style="font-size:36px;color:#F5C928;letter-spacing:6px">BAHAGIAN ${k + 1} / ${N}</div>`,
        { anim: 'fade', at: 'start', d: -0.2, x: 120, y: 190, w: 820, sfx: false });
      S.card(`<div style="text-align:center"><div class="t-big" style="color:#C93436;font-size:${big}px">${p.tag}</div><div class="t-h2" style="margin-top:18px;font-size:60px">${p.title}</div></div>`,
        { tear: true, anim: 'pop', at: 'start', d: 0.05, x: 110, y: 260, w: 860, rot: -1.5, sfx: 'pop' });
      S.add(`<div class="t-label" style="color:#F3EBDD;font-size:58px">Jom teruskan! →</div>`,
        { anim: 'wipe', at: 'start', d: 1.6, x: 140, y: 820, w: 700, sfx: false });
      const rows = PARTS.map((q, n) => {
        const st = n < k ? 'done' : n === k ? 'cur' : 'next';
        const dot = n < k ? '<span style="display:inline-flex;width:42px;height:42px;border-radius:50%;background:#C93436;color:#FFFDF7;align-items:center;justify-content:center;font-family:Marker;font-size:26px">✓</span>'
          : `<span style="display:inline-flex;width:38px;height:38px;border-radius:50%;border:3px solid #172C63;background:${n === k ? '#172C63' : '#FFFDF7'};color:${n === k ? '#F5C928' : '#172C63'};align-items:center;justify-content:center;font-family:Marker;font-size:22px">${n + 1}</span>`;
        return { st, html: `<div style="display:flex;align-items:center;gap:16px;font-family:${st === 'cur' ? 'Marker' : 'Hand'};font-size:${st === 'cur' ? 28 : 31}px;line-height:1.1;color:#172C63;opacity:${st === 'next' ? 0.5 : 1};white-space:nowrap">${dot}<span ${st === 'cur' ? 'class="hl"' : ''}>${q.label}</span></div>` };
      });
      S.add(`<div class="card" style="height:790px"><div class="t-h3" style="font-size:44px;text-align:center">PETA BAB 2</div></div>`, { anim: 'pop', at: 'start', d: 0.4, x: 1090, y: 140, w: 720, rot: 1, sfx: false });
      rows.forEach((r, n) => S.add(r.html, { anim: 'slideR', at: 'start', d: 0.6 + n * 0.1, x: 1130, y: RY + n * RS, w: 660, sfx: n === 0 ? 'swish' : false,
        pulse: r.st === 'cur' ? [{ at: 'start', d: 1.6 }] : [] }));
      S.arrow(1000, RY + 40 + k * RS, 1118, RY + 20 + k * RS, { color: '#C93436', at: 'start', d: 1.3 });
    },
  };
}

const scenes = [];
PARTS.forEach((p, k) => {
  if (k > 0) scenes.push(divider(k));
  const last = k === PARTS.length - 1;
  p.ep.scenes.forEach((s, i) => {
    if (s.id === 'akhir' && !last) return;            // one brand end card, at the very end
    const c = { ...s, section: k, src: s.src || p.ep.src || SRC, header: p.ep.header,
      ...(k > 0 && i === 0 && !s.transition ? { transition: 'paper' } : {}) };
    // quiz cards and the final pill grid read best as one centred column
    if (last && ['q1', 'q2', 'q3', 'penutup'].includes(s.id)) c.fold = false;
    scenes.push(c);
  });
});

export default {
  id: 'B2',
  file: 'Bab2_Kebangkitan_Nasionalisme_PENUH_16x9',
  title: 'Bab 2 Kebangkitan Nasionalisme – Video Penuh (Pengenalan, 2.1–2.8, Ulang Kaji & Kuiz)',
  header: e1.header,
  src: SRC,
  landscape: true,
  music: e1.music,
  sections: PARTS.map((p) => ({ tag: p.tag, label: p.label, title: p.title, yt: p.yt, music: p.ep.music, header: p.ep.header })),
  scenes,
};
