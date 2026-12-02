# Titik Sejarah – Bab 3 YouTube (16:9) · Project notes

Brief: `docs/youtube/Bab3_YouTube_16x9_Prompt.md` (user, 2 Dec 2026).

## Decisions (user, 2 Dec 2026)
| Question | Decision |
|---|---|
| Template | No Bab 1 / Bab 2 YouTube (16:9) compilation exists in the repo or in Drive (Drive holds only 9:16 Bab 2 videos: Intro, 2.1, 2.2). → **New 16:9 template designed from the Titik Sejarah brand** (notebook/doodle look, palette, fonts, cards, stamps, maps, mascot, official DP end card). Pilot first, then the rest. |
| Voice pace | **Keep the current Chapter 1 pace** (same as the approved TikTok episodes). |
| Content | **Chapter content only**: Pengenalan → 3.1 … 3.9 (each with its 3-question quiz) → Ulang Kaji Bab 3 + whole-chapter quiz. Special episodes (Patriotisme vs Fasisme, SPM 2026 analysis, SPM grade estimates) stay separate. |

## How it is built
- Engine: `format: 'wide'` → real 1920×1080 stage (`engine/player.html`, `engine/runtime.js`, `engine/build.mjs`); widescreen chrome
  (small header chip + logo top, progress bar, captions bottom), 16:9 brand end card ("Subscribe untuk lebih banyak ilmu sejarah.").
- `episodes/bab3.js`: `widescreen(base, draws)` reuses an episode's scenes and narration lines **unchanged** (cached voice → 0 credits)
  and requires a new 16:9 layout for every scene (build fails if one is missing). Shared helpers (`titleCard`, `rows`, `duo`,
  `kesimpulan`, `quiz`, `head`, end card) adapt to 16:9 automatically.
- `chapterVideo()` joins the parts into one continuous lesson, keeps each part's header and source line, drops the intermediate end
  cards and shows a short **chapter-progress card** (9 numbered circles, current one highlighted) for ~3 s before each subtopic.
  There is **no permanent side navigation panel**.
- Files: `episodes/epyt301.js` (Pengenalan), `epyt302.js` … `epyt310.js` (3.1 … 3.9), `epyt311.js` (Ulang Kaji + Kuiz Bab 3),
  full chapter `episodes/epyt3.js`, pilot `episodes/epyt3pilot.js`.
  Build: `TS_CRF=24 TS_TTS=eleven node engine/build.mjs yt3` → `output/YT_Bab3_Konflik_Dunia_dan_Pendudukan_Jepun_FULL.mp4`.
- `engine/audio.py` mixes in float32 and, for mixes > 20 min, applies the music speech-band dip as a chunked FIR (same curve)
  so a 51-min mix peaks at ~3.7 GB RAM (the old full-length float64 FFT was killed for lack of memory).
- The full MP4 (~400 MB) is **not committed** (GitHub 100 MB file limit; listed in `.gitignore`); rebuild it with the command above.

## Status
- [x] Pilot: Pengenalan + 3.1 (5:57, 1920×1080, −14.5 LUFS, −1.3 dBTP, 0 new voice calls) — approved by the user ("render full chapter").
- [x] 16:9 layouts for 3.2 – 3.9 and Ulang Kaji (`epyt303` … `epyt311`), every scene checked on still sheets.
- [x] Full chapter video `epyt3`: 51:01, 1920×1080, 30 fps, 391 MB, −14.9 LUFS, −1.1 dBTP (audio −0.4 dB after first QC at −0.8 dBTP), 0 new voice calls.
- [x] YouTube thumbnail (1280×720), title, description with chapter timestamps: `docs/youtube/Bab3_YouTube_Publishing.md`.

## Source check (brief §4)
All content comes from the existing Bab 3 episode scripts (`episodes/ep301.js`–`ep311.js`), which were written from the user's Drive notes
"Bab 03 – Konflik Dunia dan Pendudukan Jepun di Negara Kita" and checked against the KSSM textbook. Nothing is missing: every
subtopic script and every quiz exists. Narration is reused word for word; no content is cut to shorten the video.
