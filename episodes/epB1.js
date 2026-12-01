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

// Section divider (silent, ~3.4 s) – doodle notebook style, drawn on the same canvas as the episode scenes.
function divider(k) {
  const p = PARTS[k];
  const big = p.tag.length > 4 ? 112 : 160;
  return {
    id: 'bahagian-' + (k + 1), section: k, chrome: false, transition: 'flip', bg: 'navy', lines: [], minDur: 3.4,
    board: {
      name: `Pembahagi bahagian ${k + 1}/6 – ${p.tag}`,
      visual: 'Halaman navy bergrid; kad kertas koyak di tengah dengan nombor subtopik dan tajuk; peta jalan bab di panel kanan bertukar ke bahagian baharu.',
      doodle: 'Kad kertas koyak, garis bawah tulisan tangan.', text: `BAHAGIAN ${k + 1} / 6 · ${p.tag} · ${p.title}`,
      anim: 'Selak halaman masuk; label fade; kad pop; tajuk kecil ditulis.', music: 'Sting jenama; muzik bahagian baharu bermula.',
    },
    draw(S) {
      S.add(`<div class="tw" style="font-size:36px;color:#F5C928;text-align:center;letter-spacing:6px">BAHAGIAN ${k + 1} / 6</div>`,
        { anim: 'fade', at: 'start', d: -0.2, x: 90, y: 470, w: 900, sfx: false });
      S.card(`<div style="text-align:center"><div class="t-big" style="color:#C93436;font-size:${big}px">${p.tag}</div><div class="t-h2" style="margin-top:20px">${p.title}</div></div>`,
        { tear: true, anim: 'pop', at: 'start', d: 0.05, x: 90, y: 560, w: 900, rot: -1.5, sfx: 'pop' });
      S.add(`<div class="t-label" style="color:#F3EBDD;text-align:center;font-size:54px">Jom teruskan!</div>`,
        { anim: 'wipe', at: 'start', d: 0.7, x: 90, y: 1130, w: 900, sfx: false });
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
