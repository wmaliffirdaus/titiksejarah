---
name: caption
description: Produces the ready-to-paste caption pack for a finished Titik Sejarah video or poster (TikTok/Instagram caption and hashtags, YouTube title, description with chapters and tags), fact-checked, saved to docs/ and recorded in kb/registry.json. Use after every render or poster, or when Alep asks "kapsyen", "caption", "tajuk YouTube", "hashtag".
argument-hint: "[asset id or file name, e.g. 01_Bab8_Pengenalan]"
---

# /caption: caption pack for one asset

Run by the supervisor. Writing goes to `marketing-strategist`, checking to `fact-checker`. Nothing is posted here: posting is gate G2.

## Responsibilities
- One caption pack per asset, in the format of the existing chapter caption files (e.g. `docs/Bab8_Thumbnail_Caption.md`).
- Every fact in the caption is supported by the episode's spoken lines or the chapter ledger in `kb/ledger/`.
- The pack is saved in `docs/` and linked from the asset's `caption_doc` in `kb/registry.json`.

## Workflow
1. Find the asset: `node scripts/registry.mjs`, then look up `$ARGUMENTS` in `kb/registry.json` (file, cover, series, chapter).
   If the asset is missing, stop and say so.
2. Delegate to `marketing-strategist` with: asset id, file and cover path, episode source (`episodes/ep<id>.js`) or poster template,
   target caption file (`docs/Bab<N>_Thumbnail_Caption.md`, or the series' file), and which platforms (TikTok/IG always; YouTube for 16:9).
3. Delegate the returned text to `fact-checker` in publishing mode. On **GAGAL**, send its fix list back to `marketing-strategist` once,
   then re-check. If it fails twice, show Alep the open questions instead of guessing.
4. Run `node scripts/registry.mjs` again so the registry is current.
5. Reply to Alep with the cover path and each caption as a code block, ready to paste. Offer gate G2 (posting or scheduling) only
   if Alep asked to post.

## Output
- Updated caption file in `docs/` and `caption_doc` in `kb/registry.json`.
- In the reply: TikTok/IG block (hook, 1–2 content lines, comment prompt, hashtags) and, for 16:9, a YouTube block
  (title ≤ 70 characters, description with timestamps from the `_chapters.txt`, tags).

## Quality bar
- Hashtags include #TitikSejarah #SejarahSPM and #SejarahTingkatan4 or #SejarahTingkatan5.
- Practice sets say "Set Latihan Titik Sejarah"; never "soalan SPM sebenar", "ramalan" or "bocor".
- Bahasa Melayu Malaysia, at most 2–3 emoji, no invented numbers, no prices unless Alep gave them.

## Example
`/caption 02_Bab8_Subtopik_8.1` → marketing-strategist writes "Pilihan raya pertama negara kita… BUKAN di Kuala Lumpur!" + content line
+ "Jawab kuiz mini & komen markah anda" + hashtags; fact-checker confirms George Town 1951 against the Bab 8 textbook pages; the block
is appended to `docs/Bab8_Thumbnail_Caption.md` and pasted in the reply.

## Common mistakes
- Writing facts that are not in the spoken script (the caption then promises content the video lacks).
- Forgetting the YouTube description timestamps for 16:9 videos.
- Posting or scheduling as part of this skill. It ends at the reply; posting is gate G2.
