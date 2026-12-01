// BAB 1 PENUH – YouTube 16:9 compilation of Episodes 01–06 (Pengenalan → 1.1 → 1.2 → 1.3 → 1.4 → Ulang Kaji & Kuiz).
// Every scene, line and quiz is reused unchanged from the original episodes (same narration audio, 0 new TTS);
// only the per-episode brand end cards between sections are replaced by short section divider cards.
import e1 from './ep01.js';
import e2 from './ep02.js';
import e3 from './ep03.js';
import e4 from './ep04.js';
import e5 from './ep05.js';
import e6 from './ep06.js';

const PARTS = [
  { ep: e1, tag: 'PENGENALAN', label: 'Pengenalan Bab 1', title: 'Warisan Negara Bangsa', yt: 'Pengenalan – Warisan Negara Bangsa' },
  { ep: e2, tag: '1.1', label: '1.1 Negara Bangsa Sebelum Kedatangan Barat', title: 'Latar Belakang Negara Bangsa Sebelum Kedatangan Barat', yt: '1.1 Latar Belakang Negara Bangsa Sebelum Kedatangan Barat' },
  { ep: e3, tag: '1.2', label: '1.2 Ciri-ciri Negara Bangsa KMM', title: 'Ciri-ciri Negara Bangsa Kesultanan Melayu Melaka', yt: '1.2 Ciri-ciri Negara Bangsa Kesultanan Melayu Melaka' },
  { ep: e4, tag: '1.3', label: '1.3 Sistem Pentadbiran & Undang-undang', title: 'Keunggulan Sistem Pentadbiran dan Undang-undang', yt: '1.3 Keunggulan Sistem Pentadbiran dan Undang-undang' },
  { ep: e5, tag: '1.4', label: '1.4 Peranan Pemerintah & Rakyat', title: 'Peranan Pemerintah dan Rakyat', yt: '1.4 Peranan Pemerintah dan Rakyat' },
  { ep: e6, tag: 'ULANG KAJI', label: 'Ulang Kaji & Kuiz', title: 'Apa Yang Kita Perlu Ingat? + Kuiz 3 Soalan', yt: 'Ulang Kaji Bab 1' },
];

// Section divider (silent, ~4 s), drawn natively for 16:9 in the doodle notebook style. This is the only place the
// chapter overview ("Peta Bab 1") appears: done sections ticked, the new one highlighted, the rest still to come.
function divider(k) {
  const p = PARTS[k];
  const big = p.tag.length > 4 ? 120 : 190;
  return {
    id: 'bahagian-' + (k + 1), section: k, native: true, chrome: false, transition: 'flip', bg: 'navy', lines: [], minDur: 4.0,
    board: {
      name: `Pembahagi bahagian ${k + 1}/6 – ${p.tag}`,
      visual: 'Halaman navy bergrid. Kiri: kad kertas koyak dengan nombor subtopik dan tajuk. Kanan: kad "Peta Bab 1" – bahagian selesai ditanda ✓, bahagian baharu diserlah kuning dengan anak panah.',
      doodle: 'Kad kertas koyak, tanda ✓, anak panah lakaran, garis serlah.', text: `BAHAGIAN ${k + 1} / 6 · ${p.tag} · ${p.title}`,
      anim: 'Selak halaman masuk; kad tajuk pop; senarai peta bab meluncur masuk satu demi satu; bahagian semasa berdenyut.', music: 'Sting jenama; muzik bahagian baharu bermula.',
    },
    draw(S) {
      S.add(`<div class="tw" style="font-size:36px;color:#F5C928;letter-spacing:6px">BAHAGIAN ${k + 1} / 6</div>`,
        { anim: 'fade', at: 'start', d: -0.2, x: 120, y: 190, w: 820, sfx: false });
      S.card(`<div style="text-align:center"><div class="t-big" style="color:#C93436;font-size:${big}px">${p.tag}</div><div class="t-h2" style="margin-top:18px;font-size:60px">${p.title}</div></div>`,
        { tear: true, anim: 'pop', at: 'start', d: 0.05, x: 110, y: 260, w: 860, rot: -1.5, sfx: 'pop' });
      S.add(`<div class="t-label" style="color:#F3EBDD;font-size:58px">Jom teruskan! →</div>`,
        { anim: 'wipe', at: 'start', d: 1.6, x: 140, y: 790, w: 700, sfx: false });
      const rows = PARTS.map((q, n) => {
        const st = n < k ? 'done' : n === k ? 'cur' : 'next';
        const dot = n < k ? '<span style="display:inline-flex;width:46px;height:46px;border-radius:50%;background:#C93436;color:#FFFDF7;align-items:center;justify-content:center;font-family:Marker;font-size:28px">✓</span>'
          : `<span style="display:inline-flex;width:40px;height:40px;border-radius:50%;border:3px solid #172C63;background:${n === k ? '#172C63' : '#FFFDF7'};color:${n === k ? '#F5C928' : '#172C63'};align-items:center;justify-content:center;font-family:Marker;font-size:24px">${n + 1}</span>`;
        return { st, html: `<div style="display:flex;align-items:center;gap:16px;font-family:${st === 'cur' ? 'Marker' : 'Hand'};font-size:${st === 'cur' ? 31 : 34}px;line-height:1.1;color:#172C63;opacity:${st === 'next' ? 0.5 : 1}">${dot}<span ${st === 'cur' ? 'class="hl"' : ''}>${q.label}</span></div>` };
      });
      S.add(`<div class="card" style="height:690px"><div class="t-h3" style="font-size:44px;text-align:center">PETA BAB 1</div></div>`, { anim: 'pop', at: 'start', d: 0.4, x: 1090, y: 170, w: 720, rot: 1, sfx: false });
      rows.forEach((r, n) => S.add(r.html, { anim: 'slideR', at: 'start', d: 0.6 + n * 0.12, x: 1130, y: 265 + n * 96, w: 660, sfx: n === 0 ? 'swish' : false,
        pulse: r.st === 'cur' ? [{ at: 'start', d: 1.6 }] : [] }));
      S.arrow(1000, 330 + k * 96, 1118, 292 + k * 96, { color: '#C93436', at: 'start', d: 1.3 });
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
  id: 'B1',
  file: 'Bab1_Warisan_Negara_Bangsa_PENUH_16x9',
  title: 'Bab 1 Warisan Negara Bangsa – Video Penuh (Pengenalan, 1.1–1.4, Ulang Kaji & Kuiz)',
  header: e1.header,
  landscape: true,
  sections: PARTS.map((p) => ({ tag: p.tag, label: p.label, title: p.title, yt: p.yt, music: p.ep.music, header: p.ep.header })),
  scenes,
};
