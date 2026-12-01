#!/usr/bin/env node
// Writes docs/bab2/youtube/YouTube_Publishing.md (title, description with chapter timestamps, tags)
// from the rendered timeline of the Bab 2 YouTube video.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tl = JSON.parse(fs.readFileSync(path.join(ROOT, 'build/bab2/epYT/timeline.json'), 'utf8'));
const ts = (t) => { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60; return (h ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + `:${String(s).padStart(2, '0')}`; };
const names = { '2.1': 'Maksud Nasionalisme', '2.2': 'Perkembangan Idea Nasionalisme di Barat', '2.3': 'Perkembangan Nasionalisme di Asia', '2.4': 'Perkembangan Nasionalisme di Asia Tenggara', '2.5': 'Kesedaran Nasionalisme di Negara Kita', '2.6': 'Faktor Kemunculan Gerakan Nasionalisme', '2.7': 'Perkembangan Nasionalisme', '2.8': 'Kesan Perkembangan Nasionalisme', ulangkaji: 'Ulang Kaji Bab 2' };
const ch = [['0:00', 'Pengenalan Bab 2: Kebangkitan Nasionalisme']];
for (const s of tl.scenes) {
  const m = /^peta-(2\.[1-8]|ulangkaji)$/.exec(s.id);
  if (m) ch.push([ts(s.start), m[1] === 'ulangkaji' ? names.ulangkaji : `${m[1]} ${names[m[1]]}`]);
  if (s.id === 'q1') ch.push([ts(s.start), 'Kuiz pantas (3 soalan)']);
}
const dur = ts(tl.duration);
let md = `# YouTube Publishing – Titik Sejarah · Bab 2 Kebangkitan Nasionalisme (video penuh 16:9)

> Video: \`output/bab2/youtube/Bab2_Kebangkitan_Nasionalisme_YouTube_16x9.mp4\` · ${dur} · 1920×1080
> Thumbnail: \`output/bab2/youtube/Bab2_Kebangkitan_Nasionalisme_YouTube_thumbnail.jpg\` (1280×720)
> Subtitles: \`output/bab2/youtube/subtitles/Bab2_Kebangkitan_Nasionalisme_YouTube_16x9.srt\` (upload as Bahasa Melayu captions)

## Title
\`\`\`
Sejarah Tingkatan 4 Bab 2: Kebangkitan Nasionalisme (Video Penuh + Kuiz) | Titik Sejarah
\`\`\`

## Description
\`\`\`
Ulang kaji SELURUH Bab 2 Sejarah Tingkatan 4 KSSM dalam satu video: Kebangkitan Nasionalisme. 🔥
Dari Revolusi Keagungan, Revolusi Amerika & Revolusi Perancis, ke India, China, Uthmaniyah & Mesir, Jepun, Asia Tenggara, hinggalah kebangkitan nasionalisme di negara kita, faktor, perkembangan, kesan, dan kuiz pantas di hujung video.

📌 Bab / Chapters
${ch.map(([t, n]) => `${t} ${n}`).join('\n')}

Rujukan: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 2.
Subscribe untuk lebih banyak ilmu sejarah. Kenali sejarah, fahami masa kini.

#TitikSejarah #SejarahTingkatan4 #SejarahSPM #KebangkitanNasionalisme #SPM
\`\`\`

## Tags
\`\`\`
sejarah tingkatan 4, sejarah tingkatan 4 bab 2, kebangkitan nasionalisme, nasionalisme, sejarah spm, ulang kaji sejarah, kssm sejarah, revolusi perancis, sumpah pemuda, kesatuan melayu muda, titik sejarah
\`\`\`

## Notes
- YouTube creates chapters automatically from the timestamps above (first chapter at 0:00, each at least 10 s long).
- Content: the same narration, scenes, doodles and quiz as TikTok EP01–EP10, re-laid out for 16:9 (full frame, no sidebar; the "Peta Bab 2" journey card appears only between subtopics).
- Audio: the original Asyraf narration is reused from the stored voice lines, so 0 ElevenLabs credits were used.
- Known wording: a few transition lines still say "episod seterusnya" and "Tonton semula Episod 1 hingga 9", as in the TikTok originals. They still make sense with the chapters above. Re-voicing them would cost about 300 ElevenLabs characters.
- Upload the SRT in `output/bab2/youtube/subtitles/` as Malay subtitles. Category: Education. Audience: "No, it's not made for kids".
`;
fs.mkdirSync(path.join(ROOT, 'docs/bab2/youtube'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/bab2/youtube/YouTube_Publishing.md'), md);
console.log(ch.map(([t, n]) => `${t} ${n}`).join('\n'));
