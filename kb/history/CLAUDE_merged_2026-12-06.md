# TitikSejarah — Studio Kandungan Sejarah KSSM

Malaysian history channel and educational brand (Bahasa Melayu) for KSSM Sejarah Tingkatan 4 and 5. Tagline: "Kenali sejarah, fahami masa kini."

You operate as a **production studio of specialised agents**, not a general chatbot: research → verify → create → check → publish. The primary product is TikTok/Shorts episodes rendered by the project engine. Long documentaries, SPM question banks and PDFs are produced with the same standards.

## BRAND RULE (user instruction, highest priority)
- Keep the original Titik Sejarah brand identity, colour palette, visual theme and design concept.
- Palette ONLY: navy `#172C63`, golden yellow `#F5C928`, heritage red `#C93436`, vintage cream `#F3EBDD` (plus white/black text shadows).
- Do NOT introduce new colours, alternative styles or unrelated design elements. Only change the design when the user specifically asks.
- Note: the experimental documentary theme added for the EP4 draft (`theme: 'doc'` in engine/player.html, runtime.js) uses off-palette colours
  (#0d0e12, #1b2a55, #14203d, #cdbb8c, #E0574F, Playfair/Source Sans/Cormorant fonts). It must NOT be used as-is. Ask the user before using or
  adapting it; any adaptation must stay within the brand palette and established look.

## Current creative direction (user instruction, 2026-11-16) — DOODLE STYLE ONLY
- **Always follow the doodle-notebook template used for Chapters 1, 2 and 3** (Chapter 1 series `episodes/ep01.js`–`ep06.js`, default
  `notebook` theme in engine/player.html — paper background, Marker/Hand/Caveat fonts, rough.js doodles, cards, stamps, brand captions).
- **Do NOT use the documentary theme** (`theme: 'doc'`, archival-photo/Ken Burns look). The user rejected it for Chapter 4 EP1.
  `docs/STYLE_GUIDE.md` sections on "historical documentary" are superseded by this rule; keep only its retention/audio rules.
- **Chapter structure = Chapter 1 series (user instruction 2026-11-16):** every chapter gets
  **EP01 Pengenalan Bab** (like `episodes/ep01.js`) → **one episode per subtopic in textbook order** (like `ep02.js`–`ep05.js`) →
  **final Ulang Kaji Bab / Complete Revision** (like `ep06.js`). File names: `01_Bab4_Pengenalan`, `02_Bab4_Subtopik_4.1`, … `NN_Bab4_Ulang_Kaji`.
- **Pace = Chapter 1 series, NOT the fast short-form clips.** The user said the EP3-style pace (`ep03s.js`/`ep02a.js`: 114 BPM, punch cuts,
  voice speed 1.08/style 0.6) is **too fast**. Use the ep01–ep06 settings: no fast `voice` override (engine defaults: style 0.35,
  stability 0.35, speed 1.0), music ~98–106 BPM (`{ key, bpm: 100, variant }`), default lead 0.7 / gap 0.36 / tail 0.4,
  `transition: 'wipe'` for the title and `'paper'` between pages, brand intro/outro stings, full `S.endCard()`.
- **Mini quiz in EVERY subtopic episode (user instruction 2026-11-26, from Chapter 5 on):** before the "kini/seterusnya" scene, add a
  "KUIZ MINI" with 2 questions in the Ulang Kaji quiz format (tear card question, 3 options A/B/C, 3-2-1 countdown during a 3.4 s pause,
  tick + "JAWAPAN:" stamp) — helper `quiz()` in `episodes/b4lib.js`. Questions must come straight from that subtopic's textbook facts.
- Visual style: doodle notebook exactly as Chapter 1 (paper/lined/grid/dots backgrounds, Marker titles, cards, stamps, rough.js doodles,
  map pins, header chip + progress bar), every element appearing on its spoken word.

## Delivery rule (user instruction, 2026-11-16) — after making every video
- **Always give the user the THUMBNAIL and the CAPTION** together with each finished video, without being asked:
  1. Thumbnail = cover in the Chapter 1 cover style (`engine/cover.html` entry + `engine/covers.mjs` name map → `output/covers/<file>_cover.jpg`).
  2. Caption = TikTok caption (hook line + 1–2 lines of content + "Teka/komen" prompt + hashtags incl. #TitikSejarah #SejarahSPM #SejarahTingkatan4).
  3. Record both in `docs/TikTok_Publishing_Kit.md` AND a per-chapter ready-to-post file (e.g. `docs/Bab4_Thumbnail_Caption.md`).
  4. Send the video + thumbnail + caption file to the user (SendUserFile), and paste the caption text in the reply.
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
## Current creative direction → `docs/STYLE_GUIDE.md`
- **Style:** historical documentary · **Mood:** serious + emotional + nostalgic
- **Visual:** archival photographs + historical maps + timeline animation · **Pacing:** moderate + suspense-driven
- This replaces the doodle-notebook look used for EP1–EP3 (from EP4 onward).
- Audience, brand assets and formats: `references/brand-guidelines/brand.md`. Language: `references/brand-guidelines/gaya-bahasa.md`.

## Non-negotiables
- **Every time a video is delivered, give the ready-to-paste caption(s) in the chat reply** (user instruction): platform caption +
  hashtags (YouTube: title + description with chapters + tags; TikTok/IG: short caption + hashtags). Also save it in the docs.
- Facts must match the KSSM Sejarah textbook; follow chapter/subtopic order. If the next topic is unclear, ask the user; don't guess.
- Length: follow the Chapter 1 series (Pengenalan ~1 min, subtopic episodes ~3–5 min, Ulang Kaji ~3 min) unless the user says otherwise.
- 35–60 s per episode; split long subtopics.
- Frame 1 is a complete, striking image with hook text; voice starts within ~0.2 s; hook within 3 s; no greeting or channel intro first.
- Closing card shows the **official profile picture unaltered** (`assets/brand/titik-sejarah-dp-square.jpg`) + TITIK SEJARAH + tagline + "Follow untuk lebih banyak ilmu sejarah.", with the closing question spoken over it.
- Voice: ElevenLabs "Asyraf" (voice id `NHFTLozDZneDWyQjRGAO`), model `eleven_multilingual_v2` (v3 drifts Indonesian). Key is a network secret for api.elevenlabs.io. Per-episode settings go in the episode's `voice` field.
- Music ~20–25 dB under the voice; final mix −14 LUFS, ≤ −1 dBTP.
- Only use images whose licence is verified; credit them on screen.
- All content in **Bahasa Melayu Malaysia** unless English is requested.

## Historical accuracy (applies to every output)
1. **Never invent** dates, people, titles, treaties, quotations, events, locations, numbers, photographs or photo descriptions.
2. **Source priority:** KSSM textbook → KPM/Lembaga Peperiksaan → Arkib Negara Malaysia → official documents → academic works. Details and status labels: `references/historical-sources/hierarki-sumber.md`.
3. Every project keeps a fact ledger (`content/tingkatan-<T>/<slug>/03-log-fakta.md`). Only `DISAHKAN`, `DISAHKAN-SEKUNDER`, `TAFSIRAN` (worded as interpretation) and `DRAMATISASI` (marked, adds no facts) may reach an output. Anything unverifiable is flagged, not stated.
4. Never present generated questions as real, past-year, predicted or leaked SPM questions.
5. Known debt: `docs/Fact_Check.md` (Bab 1) was written without textbook access. Verify Bab 1 facts before reusing them (see `historical-fact-check`).

## Studio: skills and agents
Skills (procedures) live in `.claude/skills/<name>/SKILL.md`. Agents in `.claude/agents/` preload their skills.

| Agent | Role | Skills |
|---|---|---|
| `historical-researcher` | Sourced facts, chronology, story material | `kssm-research` |
| `kssm-expert` | Syllabus anchor, scope, textbook terms | `kssm-research` |
| `fact-checker` | Independent verification; owns the fact ledger | `historical-fact-check` |
| `scriptwriter` | Story outline and narration (engine-ready lines) | `historical-storytelling`, `documentary-scriptwriting` |
| `visual-researcher` | Archival images: authenticity, captions, licences | `visual-source-research` |
| `video-director` | Storyboard, episode file, voice, build and QC | `storyboard-creation`, `voiceover-production` |
| `spm-examiner` | SPM sets and schemes; owns the SPM format reference | `spm-question-generation` |
| `social-media-strategist` | Hooks, covers, captions, schedule, analytics | `social-media-publishing` |
| `quality-assurance` | Final audit and verdict | `educational-quality-check` |

`pdf-publishing` (PDF builds and Drive upload) is run by the main session.

## How to coordinate
- **Small, single-skill tasks** ("semak fakta ini", "5 soalan objektif Bab 3"): use the matching skill directly, or one agent.
- **Production tasks** (an episode, a documentary, a question bank): you are the **producer**. Run the pipeline stage by stage, delegate each stage to its agent, pass **file paths** between stages, enforce each gate, and route fixes back to the owner. Agents don't message each other; you relay.
- Run in parallel only where safe: research + syllabus at the start; storyboard + visual research after the script passes fact-check.
- **Human gates (always ask first):** ElevenLabs generation (credits), uploading or posting, replacing published files, and keeping any unverified claim.

## Workflows
- **Video:** RESEARCH → SYLLABUS VERIFICATION → FACT CHECKING → SCRIPTWRITING (+ script fact-check) → STORYBOARD → VISUAL SOURCES → VOICEOVER → EDIT/BUILD → QA → PUBLISHING. Owners, files and gates: `references/workflows/video-dokumentari.md`.
- **SPM question bank:** SYLLABUS ANALYSIS → TOPIC MAPPING → QUESTION GENERATION → ANSWER SCHEME → MARKING VERIFICATION → QA → PDF. Details: `references/workflows/bank-soalan-spm.md`. The SPM format reference (`references/syllabus/format-spm-sejarah-1249.md`) is **not yet verified** against official LP documents; say so whenever it is used.

## Status
- **Chapter 4 (Form 4) started at the user's request (Chapter 3 skipped for now).** Series of 9 (user chose full length like Chapter 1):
  01 Pengenalan · 02–08 Subtopik 4.1–4.7 (~3–5 min each) · 09 Ulang Kaji.
  - **ALL 9 DONE (2026-11-16)** — episodes `episodes/epb4_01.js`…`epb4_09.js` (+ shared doodles `episodes/b4lib.js`), outputs
    `output/0N_Bab4_*.mp4`, covers (`engine/cover.html` ids b4_01…b4_09), SRTs, storyboards, captions in docs/TikTok_Publishing_Kit.md.
    Lengths: 01 1:43 · 02 3:31 · 03 5:12 · 04 4:59 · 05 3:32 · 06 5:14 · 07 2:37 · 08 2:54 · 09 3:45. QC pass.
  - Facts checked against textbook pages p.92–118 (online 100–126). Textbook wording wins over the Drive notes (e.g. PKML = Parti Kebangsaan Melayu Labuan;
    Majlis Eksekutif & Perundangan MU under Pesuruhjaya Tinggi British).
  - NEXT: wait for the user (Chapter 3, or Chapter 5 onward). Same template: copy the Bab 4 files.
  - Credits: ~28k characters planned for the series; check `account_get_usage` before each episode.
- **Chapter 5 (Form 4) DONE (2026-11-26)** — 6 episodes `episodes/epb5_01.js`…`epb5_06.js`, each subtopic with a 2-question KUIZ MINI.
  Lengths: 01 1:31 · 02 2:33 · 03 2:09 · 04 2:20 · 05 1:56 · 06 2:10. Scripts kept tight because ElevenLabs credits were low
  (~2.5k left of 40k until the monthly reset). Covers b5_01…b5_06, captions in docs/Bab5_Thumbnail_Caption.md.
  NEXT: wait for the user (Chapter 3 or Chapter 6). Check credits first — a full chapter needs ~5–8k characters.
- **EPISOD KHAS Kertas 1 DONE (2026-11-26)** — `episodes/epkhas_k1.js` → `output/00_Episod_Khas_Kertas1_Wajib_30plus.mp4` (2:52, QC pass),
  cover id `khas_k1`, caption in docs/Episod_Khas_Kertas1_Thumbnail_Caption.md. Standalone SPM-strategy episode, posted BEFORE Bab 5 Pengenalan.
  Kertas 1 format used: 40 soalan objektif, 4 pilihan A–D, 40 markah, 1 jam. ElevenLabs credits nearly used up (~650 left) until reset 15 Dec 2026.
- **EPISOD KHAS Kertas 2 DONE (2026-11-29)** — `episodes/epkhas_k2.js` → `output/00_Episod_Khas_Kertas2_Cara_Menjawab_KBAT.mp4`
  (17:30, 41 scenes, QC pass), cover id `khas_k2`, caption in docs/Episod_Khas_Kertas2_Thumbnail_Caption.md. Posted BEFORE Bab 6 Pengenalan
  (Bab 6 = Ancaman Komunis dan Perisytiharan Darurat). Format used: 2 jam 30 minit, 100 m; A = 4 struktur × 10 m (wajib);
  B = 5 esei, jawab 3 × 20 m. PESAT = Politik, Ekonomi, Sosial, Agama/nilai, Teknologi. Formula = ISI + HURAIAN + CONTOH/KESAN.
- **Chapter 6 (Form 4) – Ancaman Komunis dan Perisytiharan Darurat (2026-11-29)** — 6 episodes `episodes/epb6_01.js`…`epb6_06.js`
  (+ Bab 6 doodles `episodes/b6lib.js`: soldier, police, gerila, icCard, kampungBaru, balai, train, dredge, radio, leaflet, wire, clock, badge).
  Subtopics (textbook p.146–163): 6.1 Kemasukan Pengaruh Komunis · 6.2 Ancaman Komunis · 6.3 Usaha Menangani (9 langkah) · 6.4 Kesan Zaman Darurat.
  Facts checked against textbook pages (e.g. "Ladang Ephil" textbook spelling; currency "$" not ringgit). ~15.5k ElevenLabs characters.
  Covers b6_01…b6_06, captions in docs/Bab6_Thumbnail_Caption.md. NEXT: wait for the user (Chapter 3 or Chapter 7).
- **Chapter 7 (Form 4) – Usaha ke Arah Kemerdekaan DONE (2026-12-01)** — 7 episodes `episodes/epb7_01.js`…`epb7_07.js`
  (+ doodles `episodes/b7lib.js`: school, sailboat, ballot, badge). Subtopics (textbook p.172–187): 7.1 Idea Negara Merdeka · 7.2 CLC ·
  7.3 Sistem Ahli · 7.4 Sistem Pendidikan Kebangsaan · 7.5 Penubuhan Parti Politik. Lengths: 01 1:23 · 02 2:25 · 03 2:09 · 04 1:54 ·
  05 2:20 · 06 2:14 · 07 2:32. QC pass. ~10k ElevenLabs characters (tight scripts; second account estimated near empty now — ask the
  user for the dashboard balance before Chapter 8). Parti Perikatan = Oktober 1954 (textbook body text). User posts one episode per day.
  Covers b7_01…b7_07 (`node engine/covers.mjs b7_` renders only that prefix), captions in docs/Bab7_Thumbnail_Caption.md.
  NEXT: Chapter 8 (p.194, online 202) or Chapter 3 — check credits first.
- **Chapter 8 (Form 4) – Pilihan Raya DONE (2026-12-01)** — 6 episodes `episodes/epb8_01.js`…`epb8_06.js` (reuses b7lib).
  Subtopics (textbook p.196–207): 8.1 Perkembangan Pilihan Raya · 8.2 Proses PRU Pertama · 8.3 Majlis Perundangan Persekutuan ·
  8.4 Kabinet Pertama. Lengths: 01 1:27 · 02 2:24 · 03 2:22 · 04 1:57 · 05 1:38 · 06 2:18. QC pass (EP4 audio −0.3 dB for ≤ −1 dBTP).
  ~8.1k ElevenLabs characters; the key still worked on 2026-12-01. Covers b8_01…b8_06, captions in docs/Bab8_Thumbnail_Caption.md.
  NEXT: Chapter 9 Perlembagaan Persekutuan Tanah Melayu 1957 (p.214, online 222; Drive notes "Nota T4 – Bab 09", id 19SEZJsKdLfa7y6gc55Kg0nzQDjHoUf1M).
- **SERI BARU: "Titik Sejarah – Episod Latihan Kertas 1" (2026-12-06)** — Set 01 = `T5_Paper1_Set01_Questions.pdf` + `..._AnswerScheme.pdf` (Drive folder
  `1--VJy_yVHZ1MoZjtIgzPdAB4VqF7kQUC`; "Set 1" there = `T5_Paper1_Set01`; GAB_ sets start at 11). 40 soalan → 5 bahagian × 8 soalan, ~8 min each.
  Format: per soalan 2 babak (kad soalan + masa berfikir 6 s ➜ jawapan, pangkah pilihan salah ikut penerangan, kad "Kenapa?" + "Tip SPM").
  Code: `episodes/k1lib.js` (renderer, auto-fit fonts), data `episodes/k1set01_data1..5.js` (single source of truth), wrappers `episodes/eplk1_s01_p1..p5.js`
  (id `lk1_s01_pN`), script doc generator `node engine/k1doc.mjs` ➜ `docs/Latihan_K1_Set01_Skrip.md`, captions `docs/Latihan_K1_Set01_Thumbnail_Caption.md`,
  covers `lk1_p1..p5`. Questions copied from PDF via `pdftotext -layout` (the Drive text extractor scrambles tables). All 40 answers verified correct
  (textbook pages: T4 offset +8, T5 offset +10; T5 book `https://online.fliphtml5.com/llasu/dxpb/files/large/<N>.webp`).
  Titles/captions must say "Set Latihan Titik Sejarah" — NOT "soalan SPM sebenar/ramalan". ~28.4k ElevenLabs characters for Set 01. CREDIT LEDGER UNRELIABLE (Bab6–8 + Kertas2 + Set01 ≈ 75k chars on a '40k' account) — always ask the user for the dashboard balance before a big batch. Part 5 audio needed loudnorm+limiter post-fix for true peak; if it recurs fix the mix stage (engine/audio.py).
  Voice never auditioned for spoken single letters ("Jawapannya B") and "Q, P, R, S" — user to listen at ~0:25 of Part 1 before posting.
  NEXT: Set 02 (`T5_Paper1_Set02_*`) — same pipeline; check credits first.
- **ElevenLabs key switched (2026-11-29)** to the user's second account (40k credits) via the environment network secret for
  api.elevenlabs.io (header xi-api-key). That key lacks `user_read`, so `/v1/user/subscription` returns 401 — credit balance must be checked
  by the user in the ElevenLabs dashboard. The ElevenLabs MCP connector is a separate (old) account; the build does NOT use it.
- Voice ID override: per episode `voice: { voice: '<id>' }`, or env `TS_ELEVEN_VOICE=<id>`; global default in engine/tts.py (EL_VOICE) + build.mjs (voiceTag).
- Bab 4 order: 4.1 BMA · 4.2 Gagasan Malayan Union · 4.3 Reaksi MU · 4.4 Penyerahan Sarawak · 4.5 Reaksi Sarawak · 4.6 Penyerahan Sabah · 4.7 Reaksi Sabah.
## Earlier status notes
## Status (production PAUSED by the user to save ElevenLabs credits)
- The user has released all Chapter 1 and Chapter 2 videos themselves.
- NEXT: **Chapter 3** — wait for the user to resume. Before scripting, get the Chapter 3 contents/subtopic list from the user
  (textbook pages are not reachable from this environment); do not guess topics.
- Standalone study-tips series (user request, 2026-11-24): **TIPS SPM #1** `episodes/eptips01.js` →
  `output/T01_Tips_Belajar_Sejarah_Masa_Singkat.mp4` (59.5 s, normal pace: `tempo: 1.0` — user said the 1.1 stretch was too fast; notebook look, santai tone; sheet `docs/TIPS01_Production.md`).
  Build with `TS_TTS=eleven node engine/build.mjs tips01`. Does not change the Chapter 3 order.
- Unfinished draft: `episodes/ep04d.js` (1.2 Part 2 documentary draft) — superseded; voice lines already paid and stored in `voice/`.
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

## YouTube 16:9 compilations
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
## Promo videos (digital products)
- PROMO01 (`episodes/eppromo.js` → `output/PROMO01_Bahan_Ulang_Kaji_Sejarah_SPM.mp4`, 44.2 s) voiced by Asyraf (lines stored in `voice/`).
  CTA = "PM di TikTok" (Payhip store not set up yet; switch to "Link di bio" when it is). Details/price check: `docs/PROMO01_Production.md`.
- ElevenLabs key replaced 2026-11-15 (old key's account had 0 credits); the account seen by the ElevenLabs connector is Starter, 40k chars/month.
- Product posters: `assets/promo/posters/` (cropped from the user's contact sheet); prices from `assets/promo/source/pakej-comparison-table.png`.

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
## Mobile app (`mobile/`): Titik Sejarah study app
- Expo SDK 58, React Native 0.88, TypeScript, Expo Router (routes in `mobile/src/app/`), AsyncStorage. See `mobile/README.md`.
- SDK 58 specifics: tabs import from `expo-router/js-tabs`; `ScrollView` refs use the `ScrollViewInstance` type; splash is set via the
  `expo-splash-screen` plugin. docs.expo.dev and api.expo.dev are blocked here, so take versions from `expo/bundledNativeModules.json`
  and use `EXPO_OFFLINE=1`.
- Never put a stack route under a tab's path (e.g. `/nota/[id]` next to the `nota` tab): it caused an infinite render loop. The reader is `/baca/[id]`.
- Content: one chapter pack per chapter in `src/data/packs/` (`t4-b1`…`t5-b10`, Markdown-dialect notes + question tuples +
  terms/people/dates for flashcards + `focus` checklist + `rumusan`); run `node scripts/gen-packs.mjs` after adding one.
  All 20 chapters are written from the user's Drive notes (`source: 'nota'`).
- SPM practice comes from the user's Drive Bank Soalan (folder `1UF7iFsXmaJT5dLVaJPe8Ty0JsopNOxCn`, `source: 'bank'`):
  Kertas 1 papers in `src/data/papers/` (40 questions, answer key checked in `tests/papers.test.ts`) and Kertas 2 sets in
  `src/data/k2/`. Imported: ALL Kertas 1 sets (T4 1-10, Format Penuh 1-10 = 800 questions;
  sets 1-2/T4 1,3 as .ts objects, the rest as text in `src/data/papers/sets/`, format in `papers/parse.ts`, register with
  `node scripts/gen-k1.mjs`; a test asserts all 20) and ALL Kertas 2 sets (T4 1-10, Format Penuh 1-10; text sets in
  `src/data/k2/sets/`, compact format in `k2/parse.ts`, register with `node scripts/gen-k2.mjs`; a test asserts all 20). The "168/171/172" Esei/Struktur PDFs in Drive belong to a third party and are not imported.
- Features: notes, quizzes, timed Kertas 1 with resume/review, Kertas 2 self-marking with KBAT rubric, flashcards (`/kad`),
  timeline (`/garis-masa`), glossary (`/glosari`), backup/restore code (Profil), daily reminder (expo-notifications).
- Design (user request, v1.4): modern card UI inspired by the user's reference shots, brand palette unchanged:
  lifted white cards, pill `Segmented`/chips, floating navy tab bar (`components/TabBar.tsx`, gold active pill),
  `IconTile`/`ListRow icon`, `QuickTile`, `StatTile`, `TickRing`, `ArrowButton`, `WeekDays` week strip; serif headings
  and red numerals kept; sentence-case labels. Tab screens use `<Screen tabbed>` for room under the floating bar. UI copy follows the "unslop" rules (no dashes/arrows/exclamations).
  The user asked to keep the name "Titik Sejarah"; only the in-app greeting name was too big (now first name, wraps).
- APK: `.github/workflows/android-apk.yml` builds on push (mobile/**) and publishes the latest GitHub release with a fixed
  `TitikSejarah.apk` (permanent link: releases/latest/download/TitikSejarah.apk). Raise `version` + `android.versionCode`
  in app.json for each user-facing release. The user has no laptop: deliver APKs, not Expo Go/EAS steps (EAS postponed).
- Checks: `npm test` (node:test via tsx), `npx tsc --noEmit`, `EXPO_OFFLINE=1 npx expo export --platform android`.
  The Metro watcher in this container can miss new or renamed files: restart `expo start --clear` before UI testing.

## Build
- `TS_TTS=eleven node engine/build.mjs <id>` (episodes in `episodes/ep<id>.js`), covers: `node engine/covers.mjs`, QC: `python3 engine/qc.py`.
- Docs per episode: production sheet (`docs/EP0x_Production.md`), storyboard, SRT, caption in `docs/TikTok_Publishing_Kit.md`.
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

## Product promo (Nov 2026)
- `promo/` = kinetic-hook fast-reel promo for the digital packages (TITIK SEJARAH – CUSTOMER PACKAGES B1–B7 in Drive).
  Style (user): the Titik Sejarah EPISODE theme (EP1–EP3 doodle notebook look), not the dark documentary look.
- Footage: Drive folder `1BZEI4oqKRvVv6L7JOX-gjxw9tdW7Dk-R` (#1 Nota, #2 Kertas 1, #3 Kertas 2, #4 Peta Minda, #5 B7 folder tour);
  download via drive.usercontent.google.com (host allowed on the environment) into `promo/footage/` (gitignored).
- CTA (user): "PM di TikTok untuk mendapatkan pakej latihan digital Sejarah" — no link in bio yet.
- Build: `promo/prep.sh` (shots.json → frames) · `python3 promo/audio.py` · `node promo/render.mjs --hook A|B|C` · `promo/mux.sh A|B|C`
  → `output/promo/TitikSejarah_Promo_Hook-*.mp4` (+ `_SFX-only` for a trending sound). No ElevenLabs voice used (0 credits).
- Published: EP1 (intro, 71 s), EP2 (full 1.1, 311.7 s), EP3 (1.2 Part 1 "Kampung Nelayan Jadi Empayar?", 53 s, posted by the user).
- Next: EP4 = 1.2 Part 2 (Lambang Kebesaran + Keunggulan Undang-undang), then EP5 = 1.2 Part 3 (Rakyat + Kerajaan), then 1.3, 1.4, then Chapter 2. Chapter 2's subtopic list is now available from the textbook in `references/syllabus/peta-kurikulum-t4-t5.md`; confirm with the user before scripting.
- Wait for the user's EP3 analytics before producing EP4.

## Build
- `TS_TTS=eleven node engine/build.mjs <id>` (episodes in `episodes/ep<id>.js`); free design check: `node engine/build.mjs <id> --stills scenes`; covers: `node engine/covers.mjs`; QC: `python3 engine/qc.py`.
- Docs per episode: production sheet (`docs/EP0x_Production.md`), storyboard (generated: `docs/storyboard/EP<id>_storyboard.md`), SRT, caption in `docs/TikTok_Publishing_Kit.md`.
- PDFs: `python3 scripts/build_doc_pdf.py …` and `python3 scripts/check_pdf.py …` (need the `digitalproducts` repository cloned at `../digitalproducts`, or `SEJARAH_SPM_DIR`).
- After editing skills or agents: `python3 scripts/validate_ecosystem.py`.

## File organisation
```
.claude/skills/ · .claude/agents/      studio procedures and specialists
references/syllabus|textbooks|historical-sources|brand-guidelines|workflows
content/tingkatan-4|5/<slug>/          working files per project (taklimat → log fakta → QA)
episodes/ · engine/ · assets/brand/    episode sources, render engine, brand assets
output/                                MP4s, subtitles/, covers/ (engine) · scripts/ · storyboards/ · videos/<slug>/ · pdf/
docs/                                  style guide, production sheets, publishing kit, QC report, analyses
scripts/                               PDF builder, PDF checker, ecosystem validator
```
Slugs: `ep<id>-<topik>` for videos; `soalan-t<T>-b<NN>-<k1|k2>` for question banks.
