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
- Voice: Asyraf, eleven_multilingual_v2, slightly faster but comfortable (1.04-1.06; 1.08 with punch cuts was rejected as too fast). Same everywhere.
- Credits: 123,947 on 2026-12-26 (user). Check the count before paying. No purchase without asking.
- Sounds: Version B for this series only.
- Textbook facts only (T5 online page = printed + 10). "gaya SPM", never "soalan sebenar/ramalan". Max 5 hashtags, #SPM2027.
- 73 posts scheduled before this plan are not touched.
- Schedule in batches; attach cover, caption, right account; read each post back.
