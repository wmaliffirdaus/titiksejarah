# TitikSejarah – project memory

Malaysian history TikTok channel (Bahasa Melayu), KSSM Sejarah Tingkatan 4. Tagline: "Kenali sejarah, fahami masa kini."

## BRAND RULE (user instruction, highest priority)
- Keep the original Titik Sejarah brand identity, colour palette, visual theme and design concept.
- Palette ONLY: navy `#172C63`, golden yellow `#F5C928`, heritage red `#C93436`, vintage cream `#F3EBDD` (plus white/black text shadows).
- Do NOT introduce new colours, alternative styles or unrelated design elements. Only change the design when the user specifically asks.
- Note: the experimental documentary theme added for the EP4 draft (`theme: 'doc'` in engine/player.html, runtime.js) uses off-palette colours
  (#0d0e12, #1b2a55, #14203d, #cdbb8c, #E0574F, Playfair/Source Sans/Cormorant fonts). It must NOT be used as-is. Ask the user before using or
  adapting it; any adaptation must stay within the brand palette and established look.

## Current creative direction → `docs/STYLE_GUIDE.md`
- **Style:** historical documentary · **Mood:** serious + emotional + nostalgic
- **Visual:** archival photographs + historical maps + timeline animation · **Pacing:** moderate + suspense-driven
- This replaces the doodle-notebook look used for EP1–EP3 (from EP4 onward).

## Non-negotiables
- **Every time a video is delivered, give the ready-to-paste caption(s) in the chat reply** (user instruction): platform caption +
  hashtags (YouTube: title + description with chapters + tags; TikTok/IG: short caption + hashtags). Also save it in the docs.
- Facts must match the KSSM Sejarah textbook; follow chapter/subtopic order. If the next topic is unclear, ask the user; don't guess.
- 35–60 s per episode; split long subtopics.
- Frame 1 is a complete, striking image with hook text; voice starts within ~0.2 s; hook within 3 s; no greeting or channel intro first.
- Closing card shows the **official profile picture unaltered** (`assets/brand/titik-sejarah-dp-square.jpg`) + TITIK SEJARAH + tagline + "Follow untuk lebih banyak ilmu sejarah.", with the closing question spoken over it.
- Voice: ElevenLabs "Asyraf" (voice id `NHFTLozDZneDWyQjRGAO`), model `eleven_multilingual_v2` (v3 drifts Indonesian). Key is a network secret for api.elevenlabs.io. Per-episode settings go in the episode's `voice` field.
- Music ~20–25 dB under the voice; final mix −14 LUFS, ≤ −1 dBTP.
- Only use images whose licence is verified; credit them on screen.

## Status (production PAUSED by the user to save ElevenLabs credits)
- The user has released all Chapter 1 and Chapter 2 videos themselves.
- NEXT: **Chapter 3** — wait for the user to resume. Before scripting, get the Chapter 3 contents/subtopic list from the user
  (textbook pages are not reachable from this environment); do not guess topics.
- Unfinished draft: `episodes/ep04d.js` (1.2 Part 2 documentary draft) — superseded; voice lines already paid and stored in `voice/`.
- Credit protection: every ElevenLabs reply is stored in `voice/eleven/`, every finished line in `voice/lines/` — re-renders cost 0 credits;
  only new/changed narration costs credits.
- Archival photos: Wikimedia Commons is allowed but its image server (upload.wikimedia.org) returned 429 to this cloud IP; licences for
  EP4 candidates are recorded in `assets/archive/ep04/SOURCES.json`. User-supplied photos are the reliable route.

## YouTube 16:9 compilations
- **User rule: every full-chapter YouTube video follows the Bab 1 template** (`episodes/epB1.js` / `episodes/bab2/epB2.js`):
  episodes compiled unchanged in textbook order; navy "BAHAGIAN n / N" divider cards with the "Peta Bab N" checklist between subtopics
  (the only place the chapter map appears); per-section music + brand sting; one brand end card at the end ("Follow untuk lebih banyak
  ilmu sejarah."); file `BabN_<Tajuk>_PENUH_16x9` + `_chapters.txt` + SRT + 1280×720 thumbnail from the `thumb_yt` template;
  publishing kit `YouTube_BabN_Penuh.md`; 0 new ElevenLabs credits (credit guard).
- Bab 1 full video: `episodes/epB1.js` compiles ep01–ep06 unchanged (section dividers replace the in-between end cards), with `landscape: true`.
  Build: `TS_TTS=eleven node engine/build.mjs B1`. Output `output/Bab1_Warisan_Negara_Bangsa_PENUH_16x9.mp4` + chapters/SRT/thumbnail;
  publishing kit `docs/YouTube_Bab1_Penuh.md`.
- Layout (user rule): NO permanent sidebar/subtopic list. Each portrait scene is auto re-laid out full-frame (runtime `relayout`: bands → title +
  1–2 columns); the chapter overview appears only on native 16:9 divider scenes (`native: true`).
- Compilation lines reuse their source episode's audio keys (`build/ep<id>/tts.json`); the build refuses to call ElevenLabs for new lines unless
  `--allow-new-tts` is given. All 175 Bab 1 lines are also in `voice/lines/` (re-renders are free).

## KSSM textbook (Form 4) — READABLE
- Hosts online.fliphtml5.com / static.fliphtml5.com are allowed on the `titiksejarah` environment (approved by the user).
- Page images: `https://online.fliphtml5.com/faksy/uqki/files/large/<N>.webp` (1204×1600). **Online page N = printed page + 8.**
- Contents: Bab 1 p.2 · Bab 2 p.20 · **Bab 3 p.50–91 (online 58–99)**: 3.1 p.52 · 3.2 p.54 · 3.3 p.58 · 3.4 p.64 · 3.5 p.68 · 3.6 p.70 ·
  3.7 p.74 · 3.8 p.80 · 3.9 p.82 · Bab 4 p.92 · Bab 5 p.124 · Bab 6 p.144 · Bab 7 p.170 · Bab 8 p.194 · Bab 9 p.214 · Bab 10 p.232.
- Textbook photos are copyright KPM/DBP: use them as visual reference only, not inside videos.
- Form 5 textbook: https://online.fliphtml5.com/llasu/dxpb/ (offset not yet checked).

## Reference material (user's Google Drive, readable via the Google Drive connector)
- Folder "Digital Products": `1WGLCfnZNNM1edEErQYApSTbli6l815Ci` → `Nota Sejarah SPM/Tingkatan 4` and `Tingkatan 5` hold the user's own
  chapter-by-chapter revision notes (PDF, written from the KSSM textbook) — use these as the fact source for scripts.
- Tingkatan 4 Bab 3 notes: "Bab 03 - Konflik Dunia dan Pendudukan Jepun di Negara Kita.pdf" (file id `1auFM9EP9B6ph3imqsSqNy6kOAZ38hb-b`).
  Subtopics: 3.1 Nasionalisme sebelum Perang Dunia · 3.2 Latar Belakang Perang Dunia · 3.3 Perang Dunia Kedua · 3.4 PD2 di Asia Pasifik ·
  3.5 Faktor kedatangan Jepun · 3.6 Dasar pendudukan Jepun · 3.7 Perjuangan rakyat menentang Jepun · 3.8 Nasionalisme tempatan &
  pendudukan Jepun · 3.9 Keadaan selepas kekalahan Jepun.
- Also there: Bank Soalan SPM Sejarah (Tingkatan 4/5, Paper 1/2), Master Documents (Syllabus Coverage Matrix, Production Checklist).

## Build
- `TS_TTS=eleven node engine/build.mjs <id>` (episodes in `episodes/ep<id>.js`), covers: `node engine/covers.mjs`, QC: `python3 engine/qc.py`.
- Docs per episode: production sheet (`docs/EP0x_Production.md`), storyboard, SRT, caption in `docs/TikTok_Publishing_Kit.md`.

## Bab 2 (this branch: `claude/titiksejarah-bab2-nasionalisme-73d48f`)
- Episodes live in `episodes/bab2/ep01–ep12.js` (chapter mode): `TS_TTS=eleven node engine/build.mjs --bab 2 <id>`.
- EP11/EP12 = Latihan KBAT Bahagian A (Struktur) / B (Esei). Pronunciation map `SAY` in engine/build.mjs: KBAT → "Kei-Bat" (kay+bat),
  esei → "Ései" (/ˈe.sei/). Note PDF: `output/bab2/Nota_Latihan_KBAT_Bab2.pdf`.
- YouTube 16:9 full chapter (same template as Bab 1): `episodes/bab2/epB2.js` compiles EP01–EP10 unchanged (section dividers
  "BAHAGIAN n / 10" with the "Peta Bab 2" chapter map replace the in-between end cards; per-section music; brand sting per divider).
  Build: `TS_TTS=eleven node engine/build.mjs --bab 2 B2 --workers 4` → `output/bab2/Bab2_Kebangkitan_Nasionalisme_PENUH_16x9.mp4`
  (gitignored, >100 MB) + `_chapters.txt` + SRT; thumbnail `node engine/cover_yt.mjs <minutes>` (template `engine/thumb_yt_bab2.html`);
  publishing kit `docs/bab2/YouTube_Bab2_Penuh.md`.
- Credit guard: `engine/build.mjs` aborts (exit 3) if any ElevenLabs line is not cached, unless `--allow-new-tts` is passed.
