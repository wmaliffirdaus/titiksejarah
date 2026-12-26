// Full-chapter YouTube video (16:9) from the finished episodes of one chapter: Pengenalan -> every subtopic -> Ulang Kaji + kuiz.
// Scenes, narration and quizzes are reused unchanged (0 ElevenLabs credits). The end cards between episodes become divider cards,
// and the last "Tonton semula Episod 1 hingga n" line is left out because it makes no sense inside a full video.
// Use: episodes/epB<n>.js -> TS_TTS=eleven node engine/build.mjs B<n>

// Section divider (silent, ~4 s), drawn natively for 16:9 in the doodle notebook style. This is the only place the
// chapter overview ("Peta Bab") appears: done sections ticked, the new one highlighted, the rest still to come.
function divider(PARTS, bab, k) {
  const N = PARTS.length, ROW = Math.min(64, 576 / N);
  const p = PARTS[k];
  const big = p.tag.length > 4 ? 120 : 190;
  return {
    id: 'bahagian-' + (k + 1), section: k, native: true, chrome: false, transition: 'flip', bg: 'navy', lines: [], minDur: 4.0,
    board: {
      name: `Pembahagi bahagian ${k + 1}/${N} – ${p.tag}`,
      visual: 'Halaman navy bergrid. Kiri: kad kertas koyak dengan nombor subtopik dan tajuk. Kanan: kad "Peta Bab" – bahagian selesai ditanda ✓, bahagian baharu diserlah kuning dengan anak panah.',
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
      S.add(`<div class="card" style="height:690px"><div class="t-h3" style="font-size:44px;text-align:center">PETA BAB ${bab}</div></div>`, { anim: 'pop', at: 'start', d: 0.4, x: 1090, y: 170, w: 720, rot: 1, sfx: false });
      rows.forEach((r, n) => S.add(r.html, { anim: 'slideR', at: 'start', d: 0.6 + n * 0.12, x: 1130, y: 255 + n * ROW, w: 660, sfx: n === 0 ? 'swish' : false,
        pulse: r.st === 'cur' ? [{ at: 'start', d: 1.6 }] : [] }));
      S.arrow(1000, 300 + k * ROW, 1118, 275 + k * ROW, { color: '#C93436', at: 'start', d: 1.3 });
    },
  };
}

export function makeBab({ bab, file, name, parts }) {
  const scenes = [];
  parts.forEach((p, k) => {
    if (k > 0) scenes.push(divider(parts, bab, k));
    const last = k === parts.length - 1;
    p.ep.scenes.forEach((s, i) => {
      if (s.id === 'akhir' && !last) return;
      if (s.id === 'penutup' && last) return;
      scenes.push({ ...s, section: k, srcEp: p.ep.id, srcIdx: i, src: s.src || p.ep.src, header: p.ep.header,
        ...(s.id === 'akhir' ? { draw(S) { S.endCard({ cta: 'Subscribe' }); } } : {}),
        ...(k > 0 && i === 0 && !s.transition ? { transition: 'paper' } : {}) });
    });
  });
  return {
    id: 'B' + bab, file, title: `Bab ${bab} ${name} – Video Penuh`, header: parts[0].ep.header, landscape: true,
    sections: parts.map((p) => ({ tag: p.tag, label: p.label, title: p.title, yt: p.yt, music: p.ep.music, header: p.ep.header })),
    scenes,
  };
}
