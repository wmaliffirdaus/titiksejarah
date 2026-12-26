# TitikSejarah – project memory

Malaysian history TikTok channel (Bahasa Melayu), KSSM Sejarah Tingkatan 4. Tagline: "Kenali sejarah, fahami masa kini."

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
     **MAXIMUM 5 HASHTAGS per caption (user instruction 2026-12-23), never more.** Default: #TitikSejarah #SejarahSPM #SPM2026 #SejarahTingkatan4 #SejarahTingkatan5.
  3. Record both in `docs/TikTok_Publishing_Kit.md` AND a per-chapter ready-to-post file (e.g. `docs/Bab4_Thumbnail_Caption.md`).
  4. Send the video + thumbnail + caption file to the user (SendUserFile), and paste the caption text in the reply.

## Non-negotiables
- Facts must match the KSSM Sejarah textbook; follow chapter/subtopic order. If the next topic is unclear, ask the user; don't guess.
- Length: follow the Chapter 1 series (Pengenalan ~1 min, subtopic episodes ~3–5 min, Ulang Kaji ~3 min) unless the user says otherwise.
- Frame 1 is a complete, striking image with hook text; voice starts within ~0.2 s; hook within 3 s; no greeting or channel intro first.
- Closing card shows the **official profile picture unaltered** (`assets/brand/titik-sejarah-dp-square.jpg`) + TITIK SEJARAH + tagline + "Follow untuk lebih banyak ilmu sejarah.", with the closing question spoken over it.
- Voice: ElevenLabs "Asyraf" (voice id `NHFTLozDZneDWyQjRGAO`), model `eleven_multilingual_v2` (v3 drifts Indonesian). Key is a network secret for api.elevenlabs.io. Per-episode settings go in the episode's `voice` field.
- Music ~20–25 dB under the voice; final mix −14 LUFS, ≤ −1 dBTP.
- Only use images whose licence is verified; credit them on screen.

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
- **Chapter 9 (Form 4) – Perlembagaan Persekutuan Tanah Melayu 1957 DONE (2026-12-07)** — 6 episodes `episodes/epb9_01.js`…`epb9_06.js`
  (+ `episodes/b9lib.js` plane doodle). Subtopics (textbook p.216–225, online 224–233): 9.1 Usaha Rundingan Kemerdekaan · 9.2 Peranan Suruhanjaya
  Perlembagaan · 9.3 Langkah Penggubalan · 9.4 Perjanjian Persekutuan Tanah Melayu (5 inti pati). Lengths: 01 1:31 · 02 3:24 · 03 2:39 · 04 2:42 ·
  05 2:11 · 06 2:21. QC: −14.4…−14.6 LUFS, peak ≤ −1.1 dBFS. Textbook wording used (118 perjumpaan Jun–Okt 1956; 131 memorandum; Perkara 3/14/15/19/32/152/153).
  Covers b9_01…b9_06, captions docs/Bab9_Thumbnail_Caption.md. NEXT: Chapter 10 (p.232, online 240) or Chapter 3 — ask user for ElevenLabs balance first.
- **SERI BARU: "Titik Sejarah – Episod Latihan Kertas 1" (2026-12-06)** — Set 01 = `T5_Paper1_Set01_Questions.pdf` + `..._AnswerScheme.pdf` (Drive folder
  `1--VJy_yVHZ1MoZjtIgzPdAB4VqF7kQUC`; "Set 1" there = `T5_Paper1_Set01`; GAB_ sets start at 11). 40 soalan → 5 bahagian × 8 soalan, ~8 min each.
  Format: per soalan 2 babak (kad soalan + masa berfikir 6 s ➜ jawapan, pangkah pilihan salah ikut penerangan, kad "Kenapa?" + "Tip SPM").
  Code: `episodes/k1lib.js` (renderer, auto-fit fonts), data `episodes/k1set01_data1..5.js` (single source of truth), wrappers `episodes/eplk1_s01_p1..p5.js`
  (id `lk1_s01_pN`), script doc generator `node engine/k1doc.mjs` ➜ `docs/Latihan_K1_Set01_Skrip.md`, captions `docs/Latihan_K1_Set01_Thumbnail_Caption.md`,
  covers `lk1_p1..p5`. Questions copied from PDF via `pdftotext -layout` (the Drive text extractor scrambles tables). All 40 answers verified correct
  (textbook pages: T4 offset +8, T5 offset +10; T5 book `https://online.fliphtml5.com/llasu/dxpb/files/large/<N>.webp`).
  Titles/captions must say "Set Latihan Titik Sejarah" — NOT "soalan SPM sebenar/ramalan". ~28.4k ElevenLabs characters for Set 01. CREDIT LEDGER UNRELIABLE (Bab6–8 + Kertas2 + Set01 ≈ 75k chars on a '40k' account) — always ask the user for the dashboard balance before a big batch. Part 5 audio needed loudnorm+limiter post-fix for true peak; if it recurs fix the mix stage (engine/audio.py).
  Voice never auditioned for spoken single letters ("Jawapannya B") and "Q, P, R, S" — user to listen at ~0:25 of Part 1 before posting.
  **INTRO + PROMO (user instruction 2026-12-06) — Sets 01–02 only; superseded by FORMAT V3 (2026-12-23, end of this file) for new sets** (`episodes/k1promo.js`, wired in `makeEpisode` via `meta.set`/`meta.ep`):
  intro (hook "SPM SEJARAH KERTAS 1 KENA REPEAT?" ➜ "JOM KITA ULANG KAJI!" ➜ "EPISOD LATIHAN KERTAS 1" ➜ "SET n | EPISOD n" ➜ Soalan 1) and, ONLY after all questions/answers/recap,
  a promo outro: B2 – Pakej Kertas 1 · harga promosi RM7.95 · 40 fail latihan Kertas 1 · Tingkatan 4 + 5 (format penuh) · "NAK BELI? PM DI TIKTOK" ➜ brand end card.
  Narration is the user's exact script. Intro at natural pace (tempo 1.0, normal gaps) and promo tempo 1.1 — the user rejected the fast 1.28 as 'rushing'. Intro ≈25 s, promo ≈33 s (longer than the 8–12 / 10–15 s the user asked; offered a trimmed script). Prices must be spoken via a `say` override: "RM7.95" → "tujuh ringgit sembilan puluh lima sen" (raw 'RM7.95' was mispronounced). Subtitles live at y 1372–1502 → lesson content must stay above y 1345 (`BOTTOM`).
  The promotional poster mentioned by the user was NOT received — ask for it / adjust visuals when it arrives.
  **Parts 3–5 (2026-12-07, `pack: true` in wrapper):** original intro kept intact, then mid-promo "Pakej Kertas 1 · 60 PDF · T4 / T5 / Gabungan T4+T5 · RM7.95" (`midPromo` in k1promo.js) BEFORE Soalan 1; end promo = v2 (60 PDF + CTA). Parts 1–2 are posted (40-fail version) — do not change. Voice: `engine/tighten.py` + `tighten_line()` in tts.py shorten internal pauses >0.55 s (free local DSP; also runs on new eleven lines); `PHON` map in k1lib.js gives spoken forms for P'an-p'an / Chih-t'u / Mu'adzam. Voice cannot be auditioned by ear in this environment (no ASR) — user must listen before posting.
  NEXT: Set 02 (`T5_Paper1_Set02_*`) — same pipeline; check credits first.
- **ElevenLabs key switched (2026-11-29)** to the user's second account (40k credits) via the environment network secret for
  api.elevenlabs.io (header xi-api-key). That key lacks `user_read`, so `/v1/user/subscription` returns 401 — credit balance must be checked
  by the user in the ElevenLabs dashboard. The ElevenLabs MCP connector is a separate (old) account; the build does NOT use it.
- Voice ID override: per episode `voice: { voice: '<id>' }`, or env `TS_ELEVEN_VOICE=<id>`; global default in engine/tts.py (EL_VOICE) + build.mjs (voiceTag).
- Bab 4 order: 4.1 BMA · 4.2 Gagasan Malayan Union · 4.3 Reaksi MU · 4.4 Penyerahan Sarawak · 4.5 Reaksi Sarawak · 4.6 Penyerahan Sabah · 4.7 Reaksi Sabah.
## Earlier status notes
- The user has released all Chapter 1 and Chapter 2 videos themselves.
- NEXT: **Chapter 3** — wait for the user to resume. Before scripting, get the Chapter 3 contents/subtopic list from the user
  (textbook pages are not reachable from this environment); do not guess topics.
- Unfinished draft: `episodes/ep04d.js` (1.2 Part 2 documentary draft) — superseded; voice lines already paid and stored in `voice/`.
- Credit protection: every ElevenLabs reply is stored in `voice/eleven/`, every finished line in `voice/lines/` — re-renders cost 0 credits;
  only new/changed narration costs credits.
- Archival photos: Wikimedia Commons is allowed but its image server (upload.wikimedia.org) returned 429 to this cloud IP; licences for
  EP4 candidates are recorded in `assets/archive/ep04/SOURCES.json`. User-supplied photos are the reliable route.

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

- **MINGGU ULANG KAJI KERTAS 1 (2026-12-09)** — SPM 2026 calon mengulang Sejarah Kertas 1 (Jan 2027; tarikh tepat belum disahkan). Plan 7 hari (11–17 Dis): 1 video utama + 1 bonus pendek sehari.
  Kit: `episodes/wk1lib.js` (hook/steps/rows/mcq/cta), episod `episodes/epwk1_d{1,2,3,4,5,7}.js` (utama), `epwk1_d{1,2,3,4,5,6,7}b.js` (bonus), Hari 6 utama = `eplk1_s02_p1.js`
  (Latihan Set 02 Bahagian 1, data `k1set02_data1.js`, Q6/7/8 disemak dengan buku teks T4 hlm. 67/101/116). Covers `wk1_*`, `lk1_s02_p1`; captions `docs/Minggu_Ulang_Kaji_Kertas1_Thumbnail_Caption.md`.
  Key ElevenLabs akaun baharu (2026-12-09) berfungsi dengan Asyraf; baki kredit tidak boleh dilihat (tiada user_read) — minta pengguna semak dashboard.
  Bonus lebih pendek (22–42 s) daripada sasaran 30–45 s. Set 02 Bahagian 2–5 (Soalan 9–40) belum dibina. Selepas seminggu: analisis semula akaun.
- **Chapter 10 (Form 4) – Pemasyhuran Kemerdekaan DONE (2026-12-10)** — 7 episodes `episodes/epb10_01.js`…`epb10_07.js` (+ factories `episodes/b10lib.js`).
  Subtopics (textbook p.232–247, online 240–255): 10.1 Pengertian · 10.2 Persediaan menyambut · 10.3 Detik pemasyhuran · 10.4 Kesan (politik/antarabangsa/ekonomi/sosial) · 10.5 Prinsip kedaulatan (5 aspek).
  Lengths: 01 1:08 · 02 1:21 · 03 1:23 · 04 1:43 · 05 2:15 · 06 1:42 · 07 1:28 (Ulang Kaji has 2 soalan, not 3, to save credits). QC: −14.5…−14.8 LUFS, peak ≤ −1.2 dBFS.
  Used ~6.1k ElevenLabs characters of the first account's ~6.5k remaining; user will switch to another account with balance for Set 02 B2–B5. Covers b10_01…b10_07, captions docs/Bab10_Thumbnail_Caption.md.
  Plan for 18–31 Dec: docs/Pelan_Kandungan_18-31_Dis_2026.md. NEXT: Set 02 Bahagian 2 (Q9–16) for 20 Dec, then new formats (needs new ElevenLabs account).
- **LATIHAN KERTAS 1 FORMAT V3 (user instruction 2026-12-23) — replaces the 6 Dec intro/promo for every NEW Set episode (Set 03 onward)**; Sets 01–02 stay as they are.
  Code: `episodes/k1v3.js` (`makeEpisodeV3`, hook visuals `VS`/`PICK`/`BIG`), data `k1set03_data1..5.js`, `k1set04_data1..3.js`, wrappers `eplk1_s03_p1..5`, `eplk1_s04_p1..3`, covers same ids.
  **Opening (updated 2026-12-25, user asked for stronger hooks):** 3 lines, ~9–10 s: "SPM Sejarah Kertas 1 kena repeat?" as the big title on frame 0 (the proven call-out; dropping it was the change before the slow S03 Ep 1) ➜ one short trap question answered in the FIRST half of the episode ("BOLEH JAWAB TAK?" pill, `hook.say/big/draw`) ➜ "Jom kita ulang kaji!". Analysis: docs/Analisis_Hook_25Dis_2026.md. Benchmark: Set 02 got 1,600–2,100 views on publish day.
  Short promo only after Soalan 4 ("Separuh jalan"), full promo after the score scene.
  Interactive parts: 8-dot tracker, draining timer bar, 5-4-3-2-1 + ticks, PILIH SEKARANG A/B/C/D, big answer reveal, +1 MARKAH, PERANGKAP! stamp, rank ladder, KOMEN MARKAH ANDA. Tempo stays 1.0.
  **Product (current): 300 PDF, Kertas 1 + Kertas 2, Tingkatan 4 / Tingkatan 5 / gabungan T4+T5, RM17.45 for all 300 (= B4 Bank Soalan Lengkap; user correction 2026-12-25, NOT RM7.95).**
  Price list (promo 50% until SPM 2026 ends, incl. resit): B1 Nota RM8.95 · B2 Kertas 1 (150 set) RM7.95 · B3 Kertas 2 (150 set) RM12.45 · B4 Kertas 1+2 (300 set) RM17.45 · B5 Peta Minda RM6.45 · B6 Nota + Bank Soalan RM22.45 · B7 Lengkap RM24.95. (The 60-PDF / 40-file versions are old.)
  Posting: ONE video a day, 8 PM MYT, 25 Dec–1 Jan, Set series only (docs/Pelan_25Dis_1Jan_Set_dan_Ulang_Kaji.md). Captions docs/Latihan_K1_Set03_04_Thumbnail_Caption.md. After 1 Jan: not decided.
  Sources: use the 14 Nov Set 03/04 PDFs (T4+T5), not the 30 Nov T5-only ones. Set 04 Q19 and Q24 reworded because the PDF wording is ambiguous. Set 04 Q25–40 not built yet.
  ElevenLabs cost measured at 0.4 credit/char (multilingual_v2): 8 episodes cost 12,661 credits (~1,580 each); real cost logged to build/credits.csv.
  SPM 2026 repeat Kertas 1: 13 Jan 2027, 8.15–9.15 am.
  **ALL 8 DONE & SCHEDULED (2026-12-23)** on Zernio, 12:00 UTC daily 25 Dec–1 Jan. Zernio note: a post created with `is_draft` stays a draft even after `scheduled_for` is set — create with `schedule_minutes`, then `posts_update` for the exact time.
  Textbook term for NAM is "Pergerakan Negara-negara Tanpa Pihak" (T5 p.212), not "Berkecuali" as in the PDF.
  **THUMBNAILS ARE NOW SET AUTOMATICALLY (user request 2026-12-25)** — always attach the cover when scheduling; the user no longer does it by hand. Upload the cover JPG (`media_get_media_presigned_url`, image/jpeg),
  then `call_tool` → `posts_update_post` with `post_id`, `scheduled_for`, `platforms: [{platform:"tiktok", accountId}]` (required, else 400) and `tiktok_settings: {allowComment: true, videoCoverImageUrl: <publicUrl>}`.
  Check with `call_tool` → `posts_get_post` (full raw post). Covers can't be changed through Zernio after publishing. All 8 posts 25 Dec–1 Jan have covers set; user confirmed the first live cover works (Set 03 Ep 1).

  **S03 Ep 2–5 + S04 Ep 1–3 re-rendered 25 Dec (new hook + RM17.45) and swapped IN PLACE**: `posts_update_post` with `media_items` + `content` + `platforms` + `tiktok_settings` keeps the same post ID (no delete/recreate). S03 Ep 1 is live with the old RM7.95 — user pins a correction comment.
- **PLAN 2–12 JAN 2027 APPROVED (2026-12-25)**: docs/Pelan_2-12_Jan_2027.md — S04 Ep 4–5, Set 05 Ep 1–5, 4 tip videos (4, 8, 11, 12 Jan), one a day 12:00 UTC. ElevenLabs balance per user 25 Dec: 17,976 credits.  **Jan batch built 25 Dec:** `k1set04_data4/5.js`, `k1set05_data1..5.js`, wrappers `eplk1_s04_p4/p5`, `eplk1_s05_p1..p5`, tips `eptip_j04/j08/j11/j12.js` (kit `episodes/tipjan.js`: hookT, trap, pair, list),
  captions docs/Jan2027_Kertas1_Thumbnail_Caption.md. ALWAYS run `node engine/k1lint.mjs s05_p1 … --keys keys.json` before paying for TTS (checks key, I–IV marks, chronology, crosses, layout, char count).
  Set 05 Q6 statement IV reworded ("Ditubuhkan oleh Parti Komunis Malaya"): the PDF's "Dipimpin oleh Lim Bo Seng" is disputable, he did serve in Force 136. PDF still needs the user's fix.
  Zernio uploads live in temp/ for 7 days, but attaching them to a post copies video AND cover to permanent storage, so posts can be scheduled weeks ahead.
  **ALL 11 DONE & SCHEDULED (2026-12-25)** on Zernio, 12:00 UTC daily 2–12 Jan, covers set. Actual credits for the batch are in build/credits.csv (lines 362 on). Nothing planned after 12 Jan (exam is 13 Jan).
  Never run two builds at once: engine/audio.py slows to 8–30 min when it competes for the CPU. In k1v3.js the KENAPA card height now uses W-250 (text was cut off at W-190).
  TikTok Stories: no TikTok Story option found in Zernio (documented for Instagram and Facebook only), so stories are posted by hand.
- **YOUTUBE PLAN (user request 2026-12-26)** — 7 Shorts a week (daily 7 PM MYT = 11:00 UTC) + 1 full-chapter 16:9 video a week (Sat 10 AM MYT = 02:00 UTC), all repurposed, 0 credits.
  Plan + calendar: docs/YouTube_Plan_2027.md. Ledger (sources, titles, descriptions, Zernio IDs, no repeats): `youtube/shorts.json`. YouTube account in Zernio: `6b2f4d544587157f540ae201`.
  Tools: `engine/yt.py` (cuts scenes from finished MP4s using timelines), `engine/yt_covers.mjs`, `episodes/ytbab.js` + `epB4..B10.js` (full chapters; layout system taken from branch `claude/project-thread-5efnic`), `epyt_end.js` (Subscribe card).
  Always set `TS_TTS=eleven` for B builds, otherwise the free robot voice is used silently. build.mjs now has a credit guard: new narration stops the build unless `--allow-new-tts` is given (ask the user first).
  Bab 1–3 full videos are already on YouTube (REqNGCr1LeM, 8k53Bt1jjfA, 5Cut6omCDQ8). Shorts go in playlist `PLErsscrGY_cQ`, full videos in `PLHTfnH_aYpOk`.
  YouTube posts: `call_tool` → `posts_create_post` with `media_items[].thumbnail`, `platforms[].platformSpecificData` {title, visibility, madeForKids:false, categoryId:"27", playlistId, defaultLanguage:"ms"}, `scheduled_for`, `external_id: yt-S00n`.
  Schedule one week at a time; the user reviews before the next week. Set 02 Bahagian 2 MP4 does not match its timeline, so do not cut from it.
  **Bab 4 full video scheduled** for 2 Jan 2027 02:00 UTC (Zernio `6b2f5955ab74959d46e7d57b`, external_id yt-B4).
- **BAB 5–10 QUALITY UPGRADE (user request 2026-12-26)** — do NOT render epB5…epB10 as plain compilations. Per chapter: (1) audit against every textbook page,
  (2) one central question asked in the first seconds and answered at the end, (3) native 16:9 scenes with one big picture each (`episodes/widelib.js`, `reuse()` keeps
  the stored voice = 0 credits), (4) credits only for missing facts and story bridges, (5) running quiz score, share prompt, next-chapter teaser.
  Bab 5 pilot: sample `episodes/epB5s.js`, script `episodes/b5v2_script.js`, audit `docs/Bab5_V2_Semakan_dan_Skrip.md`; cost check `node engine/v2count.mjs 5 [out.md]` (needs `build/epb5_0N/timeline.json`).
  `episodes/epB5v2.js` = draft skeleton (lines final, drawings to do); mixed stored/new scenes use per-line `src: [ep, sceneIdx, lineIdx]`. Dry run 26 Dec: 32 new lines, ~1,741 credits, 63 reused.
  Stored-voice mappings are now committed in `voice/keys/`.
  **Bab 5 DONE & SCHEDULED (2026-12-26)**: `epB5v2.js` + `b5v2_script.js` + `b5v2_draw.js`, 15:07, 1,771 credits, Zernio `6b2f65135a1ace396eab9a6a`, 9 Jan 2027 02:00 UTC (yt-B5). Caption: docs/Bab5_YouTube_Penuh.md.
  Reuse for Bab 6–10: `widelib.js` (`strip`, `opener`, `quizPair`, `head`, `mkr`, props) + check with `--stills lines` (a frame at the end of every spoken line).
  On-screen text that paraphrases the textbook must not be in quotation marks.
- **YOUTUBE FULL VIDEOS = 1440p (user wants best quality, 2026-12-26)**: render with `TS_SCALE=1.33333333` (2560x1440; `2` = 4K but far slower). 15 min of video = about 23 min to render, in the background, one build at a time.
  Send the user a 1080p review copy, not 720p.
  Bab 4 was re-exported at 1440p and swapped into the same post (`6b2f5955ab74959d46e7d57b`, 2 Jan 02:00 UTC) with `posts_update_post`: resend `media_items` with thumbnail + subtitles and `platforms` with the full platformSpecificData.
- **BAB 6–10 FULL VIDEOS + SHORTS S008–S048 (user permission 2026-12-26: "continue chapter 6-10 until finish video and shorts")** – status and Zernio IDs: `docs/BabN_YouTube_Penuh.md`, `docs/YouTube_Plan_2027.md`, `youtube/shorts.json`.
  - v2 workflow: `episodes/bNv2_script.js` (rows of reused `['ep','scene']` + new lines) + `bNv2_draw.js` + `epBNv2.js` through `v2make.js`; shared drawings `v2kit.js`, people `v2cast.js`. Scripts readable in `docs/BabN_V2_Skrip.md`.
  - Check before rendering: `node engine/build.mjs BNv2 --stills lines --lint` (frame at the end of every line + text overlap report). `data-fit` on a text box shrinks it to fit.
  - Fix a finished video without a full render: `node engine/build.mjs BNv2 --patch <sceneIdx,…>` (0-based, same `TS_SCALE`), keeps the sound.
  - Titles, descriptions, tags: `python3 engine/ytdoc.py <bab> [zernioId]`. Thumbnails: `node engine/ytthumb.mjs "thumb_yt_bab.html?bab=N" <file>`.
  - `engine/yt.py` segment options: `{file, from, to}` (old episode without timeline), `stop: [sec, 'text']` (cut inside a line), `hide: [x,y,w,h,dy]` (cover outdated text), `open: sec` (cover as first frame). `stamp` in shorts.json replaces a cover stamp.
  - Shorts from S008 on have no separate SRT (captions are already in the picture). A Short that goes out before its chapter's full video must give the date, not say the video "ada di saluran".
  - **ALL DONE & SCHEDULED (2026-12-26):** full videos Bab 4–10 on Saturdays 02:00 UTC, 2 Jan–13 Feb 2027 (Bab 5 `6b2f65135a1ace396eab9a6a`, 6 `6b2f7df9be13368813ff0062`, 7 `6b2f847f97ae131f0ef47442`,
    8 `6b2f8f6af8416b37ae876031`, 9 `6b2f9398d08fb3348f44c6cd`, 10 `6b2f99ba8872a45734634f90`) + 48 Shorts daily 11:00 UTC, 28 Dec–13 Feb. Nothing on YouTube after 13 Feb; nothing on TikTok after 12 Jan.
  - Before scheduling a full video run `python3 engine/empty_check.py <video>` (lists moments of 2 s or more with a nearly bare page; must be none) and look at the "Ini Titik Sejarah!" title line in the opening (a sunburst alone is not enough: show TITIK SEJARAH).
  - After every `--patch`, run `node engine/build.mjs BNv2 --sound` (remix with the new cue times, picture copied, 0 credits, ~2 min): a patch keeps the OLD sound, so effects play at the old times. Then check the peak (<= -1 dBTP) and upload again. Done for Bab 5-10.
  - Swap a video in a scheduled post: `posts_update_post` with post_id, scheduled_for, timezone, `media_items` (new video URL + the EXISTING media.zernio.com thumbnail and subtitles) and `platforms` with full platformSpecificData; content and tags stay when left out.
- **SOUND EFFECTS (2026-12-26, waiting for the user's choice):** engine/audio.py makes its effects from code. The user asked for the `earshot` skill (github.com/Leonxlnx/earshot, MIT, free, local; `pip install "earshot[listen,measure,images] @ git+https://github.com/Leonxlnx/earshot@613c86743cc912c1dbbbf7a8c54ac472184b5b05"` in its own venv; that commit was code-checked).
  A/B sample made: designs stamp/press, page/turn, paper/page, pencil/write, clock/mechanical, tap/fingertip, whoosh/sweep, level-matched to the old ones, stored in `assets/sfx_b/` (`ab.py` makes the comparison). ding, boom, riser, intro/outro stay as they are. If the user picks B: use it in audio.py, `--sound` + re-upload the full videos only (Shorts are cut from finished MP4s). Do NOT change the engine's sounds or any scheduled video until the user picks B.
  **DECIDED (2026-12-26): Version B for NEW content only.** All videos already scheduled keep their current sound. engine/audio.py is NOT switched yet: do it as the first step of Form 5 production, and never `--sound`/re-render the already scheduled videos with it.
- **FORM 5 (T5) PLAN 14 JAN – 2 MAY 2027: FULLY APPROVED (2026-12-26). IN PRODUCTION. READ `docs/T5_PRODUCTION.md` FIRST** (rules, normal prices, CTAs, how to resume). Progress: `python3 plan/t5_track.py next`.
  Files: `docs/Titik_Sejarah_Pelan_Tingkatan5_2027.pdf` + `.xlsx`; source `plan/t5_data.py` (titles), `plan/t5_plan.py` (dates + checks), `plan/t5_out.py`, `plan/t5_pdf.mjs`.
  Rebuild: `python3 plan/t5_out.py && node plan/t5_pdf.mjs plan/t5_plan.html docs/Titik_Sejarah_Pelan_Tingkatan5_2027.pdf`.
  Recommended pace: chapter episode Mon–Fri 8 PM (9:30 PM in Ramadan), quiz next weekday 5:30 PM, Kertas 1 Sat, Kertas 2 Sun; ends 30 Apr. One post a day instead ends 13 July. Needs ~110k ElevenLabs credits (+15% spare). Normal product prices from the user are in docs/T5_PRODUCTION.md. Captions for this series use #SPM2027.
  Topical question sets for T5 Bab 1–10 (Kertas 1: 40, Kertas 2: 10 struktur + 6 esei) are in the user's Drive, titles "T5 Bab NN – Kertas 1/2 – Soalan / Skema Jawapan Cadangan".
  Form 5 textbook: online page = printed page + 10. 52 subtopics (4,4,5,4,6,5,6,5,8,5).
  Zernio: MCP address switches from API v1 to v2 on 7 March 2027 (v1 itself keeps working, per their guide). Test in the week of 22 Feb.
