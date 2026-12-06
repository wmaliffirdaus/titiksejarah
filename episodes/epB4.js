// BAB 4 PENUH – YouTube 16:9 compilation of the nine Bab 4 episodes (Pengenalan → 4.1 … 4.7 → Ulang Kaji), built on the
// Bab 1 template (episodes/epB1.js). Every scene, line and quiz is reused unchanged from the original episodes
// (same narration audio, 0 new TTS); only the per-episode brand end cards between sections become section divider cards.
import e1 from './epb4_01.js';
import e2 from './epb4_02.js';
import e3 from './epb4_03.js';
import e4 from './epb4_04.js';
import e5 from './epb4_05.js';
import e6 from './epb4_06.js';
import e7 from './epb4_07.js';
import e8 from './epb4_08.js';
import e9 from './epb4_09.js';

const PARTS = [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 4', title: 'Era Peralihan Kuasa British di Negara Kita', yt: 'Pengenalan – Era Peralihan Kuasa British' },
  { ep: e2, tag: '4.1', label: '4.1 British Military Administration', title: 'British Military Administration (BMA)', yt: '4.1 British Military Administration (BMA)' },
  { ep: e3, tag: '4.2', label: '4.2 Gagasan Malayan Union', title: 'Gagasan Malayan Union', yt: '4.2 Gagasan Malayan Union' },
  { ep: e4, tag: '4.3', label: '4.3 Reaksi terhadap Malayan Union', title: 'Reaksi Penduduk Tempatan terhadap Malayan Union', yt: '4.3 Reaksi Penduduk Tempatan terhadap Malayan Union' },
  { ep: e5, tag: '4.4', label: '4.4 Penyerahan Sarawak', title: 'Penyerahan Sarawak kepada Kerajaan British', yt: '4.4 Penyerahan Sarawak kepada Kerajaan British' },
  { ep: e6, tag: '4.5', label: '4.5 Reaksi di Sarawak', title: 'Reaksi Penduduk Tempatan terhadap Penyerahan Sarawak', yt: '4.5 Reaksi terhadap Penyerahan Sarawak' },
  { ep: e7, tag: '4.6', label: '4.6 Penyerahan Sabah', title: 'Penyerahan Sabah kepada Kerajaan British', yt: '4.6 Penyerahan Sabah kepada Kerajaan British' },
  { ep: e8, tag: '4.7', label: '4.7 Reaksi di Sabah', title: 'Reaksi Penduduk Tempatan terhadap Penyerahan Sabah', yt: '4.7 Reaksi terhadap Penyerahan Sabah' },
  { ep: e9, tag: 'ULANG KAJI', label: 'Ulang Kaji Bab 4', title: 'Apa Yang Kita Perlu Ingat?', yt: 'Ulang Kaji Bab 4' },
];
const N = PARTS.length;
const ROW = 64;   // chapter-map row spacing: 9 rows fit the 690 px card

// Section divider (silent, ~4 s), drawn natively for 16:9 in the doodle notebook style. This is the only place the
// chapter overview ("Peta Bab 4") appears: done sections ticked, the new one highlighted, the rest still to come.
function divider(k) {
  const p = PARTS[k];
  const big = p.tag.length > 4 ? 120 : 190;
  return {
    id: 'bahagian-' + (k + 1), section: k, native: true, chrome: false, transition: 'flip', bg: 'navy', lines: [], minDur: 4.0,
    board: {
      name: `Pembahagi bahagian ${k + 1}/${N} – ${p.tag}`,
      visual: 'Halaman navy bergrid. Kiri: kad kertas koyak dengan nombor subtopik dan tajuk. Kanan: kad "Peta Bab 4" – bahagian selesai ditanda ✓, bahagian baharu diserlah kuning dengan anak panah.',
      doodle: 'Kad kertas koyak, tanda ✓, anak panah lakaran, garis serlah.', text: `BAHAGIAN ${k + 1} / ${N} · ${p.tag} · ${p.title}`,
      anim: 'Selak halaman masuk; kad tajuk pop; senarai peta bab meluncur masuk satu demi satu; bahagian semasa berdenyut.', music: 'Sting jenama; muzik bahagian baharu bermula.',
    },
    draw(S) {
      S.add(`<div class="tw" style="font-size:36px;color:#F5C928;letter-spacing:6px">BAHAGIAN ${k + 1} / ${N}</div>`,
        { anim: 'fade', at: 'start', d: -0.2, x: 120, y: 190, w: 820, sfx: false });
      S.card(`<div style="text-align:center"><div class="t-big" style="color:#C93436;font-size:${big}px">${p.tag}</div><div class="t-h2" style="margin-top:18px;font-size:60px">${p.title}</div></div>`,
        { tear: true, anim: 'pop', at: 'start', d: 0.05, x: 110, y: 260, w: 860, rot: -1.5, sfx: 'pop' });
      S.add(`<div class="t-label" style="color:#F3EBDD;font-size:58px">Jom teruskan! →</div>`,
        { anim: 'wipe', at: 'start', d: 1.6, x: 140, y: 790, w: 700, sfx: false });
      const rows = PARTS.map((q, n) => {
        const st = n < k ? 'done' : n === k ? 'cur' : 'next';
        const dot = n < k ? '<span style="display:inline-flex;width:40px;height:40px;border-radius:50%;background:#C93436;color:#FFFDF7;align-items:center;justify-content:center;font-family:Marker;font-size:28px">✓</span>'
          : `<span style="display:inline-flex;width:36px;height:36px;border-radius:50%;border:3px solid #172C63;background:${n === k ? '#172C63' : '#FFFDF7'};color:${n === k ? '#F5C928' : '#172C63'};align-items:center;justify-content:center;font-family:Marker;font-size:24px">${n + 1}</span>`;
        return { st, html: `<div style="display:flex;align-items:center;gap:16px;font-family:${st === 'cur' ? 'Marker' : 'Hand'};font-size:${st === 'cur' ? 27 : 29}px;line-height:1.1;color:#172C63;opacity:${st === 'next' ? 0.5 : 1}">${dot}<span ${st === 'cur' ? 'class="hl"' : ''}>${q.label}</span></div>` };
      });
      S.add(`<div class="card" style="height:690px"><div class="t-h3" style="font-size:44px;text-align:center">PETA BAB 4</div></div>`, { anim: 'pop', at: 'start', d: 0.4, x: 1090, y: 170, w: 720, rot: 1, sfx: false });
      rows.forEach((r, n) => S.add(r.html, { anim: 'slideR', at: 'start', d: 0.6 + n * 0.12, x: 1130, y: 255 + n * ROW, w: 660, sfx: n === 0 ? 'swish' : false,
        pulse: r.st === 'cur' ? [{ at: 'start', d: 1.6 }] : [] }));
      S.arrow(1000, 300 + k * ROW, 1118, 275 + k * ROW, { color: '#C93436', at: 'start', d: 1.3 });
    },
  };
}

const scenes = [];
PARTS.forEach((p, k) => {
  if (k > 0) scenes.push(divider(k));
  const last = k === PARTS.length - 1;
  p.ep.scenes.forEach((s, i) => {
    if (s.id === 'akhir' && !last) return;            // one brand end card, at the very end
    scenes.push({ ...s, section: k, srcEp: p.ep.id, srcIdx: i, src: s.src || p.ep.src, header: p.ep.header,
      ...(k > 0 && i === 0 && !s.transition ? { transition: 'paper' } : {}) });
  });
});

export default {
  id: 'B4',
  file: 'Bab4_Era_Peralihan_Kuasa_British_PENUH_16x9',
  title: 'Bab 4 Era Peralihan Kuasa British di Negara Kita – Video Penuh (Pengenalan, 4.1–4.7, Ulang Kaji)',
  header: e1.header,
  landscape: true,
  sections: PARTS.map((p) => ({ tag: p.tag, label: p.label, title: p.title, yt: p.yt, music: p.ep.music, header: p.ep.header })),
  scenes,
};
