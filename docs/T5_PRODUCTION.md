# Form 5 production: rules and resume guide (APPROVED by the user 2026-12-26)

The user approved the whole plan (docs/Titik_Sejarah_Pelan_Tingkatan5_2027.pdf/.xlsx, pace with separate quiz posts, ends 30 Apr / 1 May 2027)
and asked for ALL of Form 5 Bab 1-10 to be completed without asking for permission per chapter or video.
Contact the user only for: an important decision, an outside limit that blocks progress, or an action that needs extra permission (any purchase).

## How to resume (read this first in every run)
1. `git pull` the branch, then `python3 plan/t5_track.py next` = the next unfinished work. Never redo a step marked done.
2. Work on ONE step at a time. After each finished step: `python3 plan/t5_track.py set <id> <step> done [note]`, commit, push.
3. When the 5-hour window is nearly used, commit + push first. `get_session` -> rate_limit_info.resetsAt = the real reset time;
   schedule a one-shot `send_later` a few minutes after it. The recurring scheduled task is the safety net.
4. If the check-in finds work already running in this conversation, just carry on with it. Never start a second build.
5. When everything is done: delete the scheduled task and send the user a final report.

## Rules for every NEW video (they override older notes in CLAUDE.md)
- **Product mention in EVERY video, TikTok and YouTube**, near the end: short, natural, matched to the topic. NORMAL PRICES ONLY.
  Never mention a discount, 50%, promo price or urgency.
  B1 Pakej Nota RM17.90 | B2 Pakej Kertas 1 RM15.90 | B3 Pakej Kertas 2 RM24.90 | B4 Bank Soalan Lengkap RM34.90 |
  B5 Pakej Peta Minda RM12.90 | B6 Nota + Bank Soalan RM44.90 | B7 Pakej Lengkap RM49.90
- **TikTok ending:** follow Titik Sejarah + save and share + a natural reminder of the next episode/chapter.
- **YouTube ending:** subscribe + like. Shorts: short and lively.
- CTAs are in the script, the voice AND the picture. Reuse the same recorded CTA lines (0 credits) with several variants.
- Voice: Asyraf, eleven_multilingual_v2, slightly faster but comfortable = tempo 1.14 in chapter episodes and quizzes, 1.05 Kertas 1, 1.1 Kertas 2 (t5check measures it).
- Credits: 123,947 on 2026-12-26 (user). Check the count before paying. No purchase without asking.
- Sounds: Version B for this series only.
- Textbook facts only (T5 online page = printed + 10). "gaya SPM", never "soalan sebenar/ramalan". Max 5 hashtags, #SPM2027.
- 73 posts scheduled before this plan are not touched.
- Schedule in batches; attach cover, caption, right account; read each post back.

## Recipes (all scripts for Bab 1-10 are written; voices are paid and stored, so re-rendering costs 0 credits)
- Scripts: `episodes/t5bNN.js` (chapter + quizzes), `t5bkNN.js` (weekend Kertas 1/2), `t5raya.js` (holiday quizzes), `t5yt.js` + `t5long.js` (full videos T5B1-10),
  `epK2KBAT.js`, `t5shorts.js` (S049-S126). Facts: `docs/t5/BabNN_fakta.md`. Builders: `t5lib.js`, drawings `t5art.js`, CTA bank `epcta5.js` (never edit recorded lines, only add at the end).
- A quiz goes out as its own post, so chapter episodes have no KUIZ MINI scene (overrides the older CLAUDE.md rule; the full videos contain every quiz).
- Render: `bash engine/t5queue.sh add <id>...` (one worker, log `build/render_q.log`). After a machine restart the worker is dead: put the interrupted id back on top of
  `build/queue.txt` and run `bash engine/t5queue.sh work` in the background. Do not edit t5render.sh / t5queue.sh while it runs. The machine sleeps when the session is idle.
- Check: `node engine/t5check.mjs <id>...`, look at frames; full videos also `python3 engine/empty_check.py <mp4>` (pale card outlines are not counted, look at the frame).
- Covers: `node engine/coversT5.mjs <id>...`; full-video thumbnails `node engine/ytthumb.mjs "thumb_yt_t5.html?bab=N&sub=..." <file>`.
- Full videos: after each render run `bash engine/t5long.sh <bab> build/longN.png` (levels, empty moments, frame sheet, and it refreshes minutes + chapter times; before the render those are only estimates).
- YouTube text: `node engine/ytmeta.mjs` -> `youtube/t5.json`. TikTok captions: `plan/t5_captions.json`.
- Schedule: presigned links named `<id>.mp4/.jpg` (`.srt` for full videos) -> `python3 engine/zup.py` -> `python3 engine/zcard.py <id>` -> `posts_create_post`
  -> `python3 engine/zsync.py` (verifies every reply and marks the tracker). TikTok posts carry `commercialContentType: brand_organic` (own-product label).
  `subtitles` must be a LIST. Never run `t5_track.py init` again.
- Drawings: no `D.treaty()`; never put a forbidden sign on a king; MP4 files are not committed (re-render free).
