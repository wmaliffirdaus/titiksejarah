# TitikSejarah – project memory

Malaysian history TikTok channel (Bahasa Melayu), KSSM Sejarah Tingkatan 4. Tagline: "Kenali sejarah, fahami masa kini."

## BRAND RULE (user instruction, highest priority)
- Keep the original Titik Sejarah brand identity, colour palette, visual theme and design concept.
- Palette ONLY: navy `#172C63`, golden yellow `#F5C928`, heritage red `#C93436`, vintage cream `#F3EBDD` (plus white/black text shadows).
- Do NOT introduce new colours, alternative styles or unrelated design elements. Only change the design when the user specifically asks.
- Note: the experimental documentary theme added for the EP4 draft (`theme: 'doc'` in engine/player.html, runtime.js) uses off-palette colours
  (#0d0e12, #1b2a55, #14203d, #cdbb8c, #E0574F, Playfair/Source Sans/Cormorant fonts). It must NOT be used as-is. Ask the user before using or
  adapting it; any adaptation must stay within the brand palette and established look.

## VISUAL STYLE RULE (user instruction, 15 Nov 2026)
- The user wants **all videos to follow the Chapter 1 & 2 style and theme**: the notebook/doodle look of EP1–EP3
  (paper backgrounds, rough.js doodles, cards, stamps, pills, Marker titles, Baloo captions, compact DP end card),
  Do NOT use the documentary look/theme unless the user asks.
- **Episode format = Chapter 1 LONG-FORM** (user, 15 Nov 2026): per chapter → EP1 Introduction (~1–1.5 min) · one 3–6 min
  episode per subtopic (each ending with a 3-question subtopic quiz) · final Complete Revision with 3-question quiz; numbering restarts per chapter ("EP n/11"); files
  `NN_BabX_Introduction`, `NN_BabX_Subtopik_X.Y`, `NN_BabX_Complete_Revision`; hook ➜ "Ini Titik Sejarah, Subtopik X.Y" title card
  with mascot ➜ content pages ➜ Kesimpulan + "Seterusnya" ➜ silent official end card (`END` in `episodes/bab3.js`).
  Bab 3 sources: `episodes/ep301.js`–`ep311.js` (build ids 301–311). Render with `TS_CRF=26` (keeps 5-min videos ≈30 MB).
- **END-OF-EPISODE QUIZ (user rule, 17 Nov 2026 — applies to ALL subtopic videos, this and every future chapter):**
  every subtopic episode ends with a **3-question quiz on that subtopic only**, placed after Kesimpulan and before the silent end card.
  Use `quizScenes([...])` from `episodes/bab3.js` (question card, options A–C, 3-2-1 countdown in a 3.4 s pause, tick + answer stamp).
  First question opens with "Sebelum itu, jom uji kefahaman anda!"; last answer ends "Berapa markah anda? Kongsi di ruangan komen."
  Questions must be textbook-accurate (Drive notes / KSSM), one correct option, vary the correct letter, keep options ≤ ~40 characters.
  Applies ONLY to individual subtopic episodes (e.g. 3.1–3.9). NO subtopic quiz in the chapter Introduction or the
  Complete Revision ("Ulang Kaji + Kuiz", which keeps its own whole-chapter quiz), nor in special/additional episodes.
- **Pacing = Chapter 1** (user, 15 Nov 2026: EP3 short-form pace was too fast). Use `CH1` from `episodes/bab3.js`:
  voice `style 0.3, stability 0.45, speed 1.0, tempo 1.06, maxpause 0.24`, music `key 60, bpm 104, variant 0`,
  `lead 0.55, gap 0.4, tail 0.45`, `paper` transitions. Templates: `episodes/ep07.js`, `episodes/ep08.js`.
- **Natural, fluent voice:** write full connected sentences (commas, not "…"), one flowing line per scene, no word-by-word
  fragments. `maxpause` trims mid-sentence hesitations to 0.24 s (sentence ends 0.42 s) in post — 0 credits.
  ~85 spoken words (years count as their spoken words) ≈ 50 s; split the subtopic if it needs more.

## (Superseded) documentary direction → `docs/STYLE_GUIDE.md`
- **Style:** historical documentary · **Mood:** serious + emotional + nostalgic
- **Visual:** archival photographs + historical maps + timeline animation · **Pacing:** moderate + suspense-driven
- Superseded by the visual style rule above; kept only for reference.

## Non-negotiables
- Facts must match the KSSM Sejarah textbook; follow chapter/subtopic order. If the next topic is unclear, ask the user; don't guess.
- 35–60 s per episode; split long subtopics.
- Frame 1 is a complete, striking image with hook text; voice starts within ~0.2 s; hook within 3 s; no greeting or channel intro first.
- Closing card shows the **official profile picture unaltered** (`assets/brand/titik-sejarah-dp-square.jpg`) + TITIK SEJARAH + tagline + "Follow untuk lebih banyak ilmu sejarah.", with the closing question spoken over it.
- Voice: ElevenLabs "Asyraf" (voice id `NHFTLozDZneDWyQjRGAO`), model `eleven_multilingual_v2` (v3 drifts Indonesian). Key is a network secret for api.elevenlabs.io. Per-episode settings go in the episode's `voice` field.
- Music ~20–25 dB under the voice; final mix −14 LUFS, ≤ −1 dBTP.
- Only use images whose licence is verified; credit them on screen.

## Status
- Chapter 1 and Chapter 2 released by the user.
- **Chapter 3: COMPLETE — all 11 long-form videos rendered, QC passed (15 Nov 2026).** 17 Nov 2026: subtopic quizzes added and
  rendered for 3.1–3.9 (QC passed): 3.1 4:21 · 3.2 5:54 · 3.3 5:13 · 3.4 4:30 · 3.5 4:08 · 3.6 5:02 · 3.7 6:27 · 3.8 4:49 · 3.9 4:46.
  01 Intro 1:38 · 02 3.1 3:29 · 03 3.2 5:05 · 04 3.3 4:29 · 05 3.4 3:41 · 06 3.5 3:24 · 07 3.6 4:21 · 08 3.7 5:43 · 09 3.8 4:00 ·
  10 3.9 4:01 · 11 Revision 4:24. Covers `output/covers/*Bab3*`, captions in `docs/TikTok_Publishing_Kit.md` (Bab 3 section).
  ★ Special episode (Episod Tambahan, after 3.3, not a subtopic): `episodes/ep312.js` →
  `output/04B_Bab3_Episod_Tambahan_Patriotisme_Rasisme_Fasisme.mp4` (5:19), cover + caption done. Teacher–student framing,
  no hate symbols, government actions ≠ any race/religion.
  ★ Special episode "Analisis Topik Keutamaan SPM 2026" (posted after 3.1, before 3.2): `episodes/ep313.js` →
  `output/02B_Episod_Khas_Analisis_Topik_SPM2026_Sejarah.mp4` (5:03), cover + caption done. Source: user's PDF
  "SPM 2026 Sejarah: Topic Priority Analysis" (Kertas 2 SPM 2022–2024 + examiner reports). Always say "bukan ramalan rasmi".
  ★ Special episode "Anggaran Markah & Gred SPM Sejarah 2026" (between 3.6 and 3.7): `episodes/ep314.js` →
  `output/07B_Episod_Khas_Anggaran_Markah_Gred_SPM2026_Sejarah.mp4` (4:30), cover + caption done. Uses the commonly cited scale
  (A+ 90, A 80, A- 70 … E 40 = lulus) on 140 marks (K1 40 + K2 100): A+ ≈126, A ≈112, A- ≈98, lulus ≈56. Lembaga Peperiksaan does not
  publish fixed cut-offs (they change yearly) → always label as ANGGARAN.
- User has uploaded Bab 3 · 3.1 to TikTok (19 Nov 2026).
  Optional short 3.1 teasers in `output/shorts/`.
- **YouTube 16:9 Bab 3 (user brief 2 Dec 2026, notes in `docs/youtube/`)**: new 16:9 template from the brand (no Bab 1/2 YouTube
  version exists); same narration (0 credits) re-laid out per scene via `widescreen()`; chapter content only; Chapter 1 pace.
  Pilot approved → full chapter `episodes/epyt3.js` (parts `epyt301`–`epyt311`, progress card before each subtopic) →
  `output/YT_Bab3_Konflik_Dunia_dan_Pendudukan_Jepun_FULL.mp4` (51:01, QC −14.9 LUFS / −1.1 dBTP, not in git: >100 MB, rebuild `TS_CRF=24 … build.mjs yt3`).
  Thumbnail `node engine/ytthumb.mjs`; title/description/chapters in `docs/youtube/Bab3_YouTube_Publishing.md`.
- NEXT: Chapter 4 (Bab 4 p.92) when the user asks — same long-form format; read the Drive notes + textbook pages first.
- Credit protection: every ElevenLabs reply is stored in `voice/eleven/`, every finished line in `voice/lines/` — re-renders cost 0 credits;
  only new/changed narration costs credits.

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

## Persistent memory (claude-mem)
- Plugin `claude-mem@thedotmack` (v15.18.4, user scope) + worker on 127.0.0.1:37700; MCP tools `mcp__plugin_claude-mem_mcp-search__*`.
- Settings: `.claude/settings.json` → `env` (telemetry OFF, auto-update OFF, mode `code--chill`, 20 injected observations, 5 sessions).
- Persistence: Stop hook `.claude/hooks/memory-snapshot.sh` copies `~/.claude-mem/claude-mem.db` → `.claude-mem-snapshot/` (only on change);
  environment setup script reinstalls the plugin and restores the snapshot in each new container. Commit the snapshot with your work.
- Privacy: wrap secrets in `<private>…</private>`; never put API keys in prompts.

## Build
- `TS_TTS=eleven node engine/build.mjs <id>` (episodes in `episodes/ep<id>.js`), covers: `node engine/covers.mjs`, QC: `python3 engine/qc.py`.
- Docs per episode: production sheet (`docs/EP0x_Production.md`), storyboard, SRT, caption in `docs/TikTok_Publishing_Kit.md`.
