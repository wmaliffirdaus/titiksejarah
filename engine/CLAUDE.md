# engine/: video, cover and poster renderer

Loaded when working in this folder. Root rules in `/CLAUDE.md` still apply (brand palette, gates, credits).

## Commands
- Build an episode: `TS_TTS=eleven node engine/build.mjs <id>` for `episodes/ep<id>.js` (e.g. `b8_01`, `301`, `lk1_s01_p1`, `tips01`).
  Options: `--stills 3,12` or `--stills scenes` (PNG/JPG checks into `build/stills/`), `--workers 3`, `--docs`, `--allow-new-tts` (gate G1 only).
  Env: `TS_CRF=26` for long videos (keeps 5 min ≈ 30 MB), `TS_TTS=silent` for a free layout check with estimated timing.
- YouTube 16:9: Bab 1 `node engine/build.mjs B1` (`landscape: true` compilation), Bab 3 `TS_CRF=24 … build.mjs yt3` (`format: 'wide'`).
  Bab 2 is built with the frozen `engine-bab2/` (see its README). Full-chapter MP4s are over 100 MB and stay out of git.
- Covers: `node engine/covers.mjs [prefix]` (ids in `covers.mjs`, drawings in `cover.html`) → `output/covers/<file>_cover.jpg`.
- YouTube thumbnails: `node engine/ytthumb.mjs` (Bab 3), `thumb_yt.html` via `covers.mjs` (Bab 1).
- Posters: `node engine/posters.mjs <name …>` (templates `poster_<name>.html`) → `output/posters/`.
- QC: `python3 engine/qc.py` (1080×1920, 30 fps, −14 LUFS ±1, ≤ −1 dBTP, full decode, SRT present) → `docs/QC_Report.md`.
- Latihan Kertas 1 script doc: `node engine/k1doc.mjs`. Recording script: `node engine/recording_script.mjs`.

## Rules
- The engine serves three 16:9 modes (B1 `landscape` re-layout, Bab 3 `wide`, and the frozen Bab 2 engine). Do not remove one without
  rebuilding the videos that use it.
- The documentary theme in `player.html`/`runtime.js` (`theme: 'doc'`) is kept for reference only; the user rejected it.
- `voice/` is the paid voice cache. Never delete or rewrite files there.
- After changing `cover.html`, render every cover id once to catch script errors (a broken cover blocks all covers).
