# Titik Sejarah: AI business system

Malaysian history brand in Bahasa Melayu for KSSM Sejarah Tingkatan 4 and 5 (SPM). Tagline: "Kenali sejarah, fahami masa kini."
Owner: Alep. Products: TikTok/Reels/Shorts episodes, YouTube 16:9 chapter videos, posters, practice sets and PDFs (Payhip),
the study app (`mobile/`). This file holds the rules. State and history live in `kb/` (see `kb/README.md`).

## How work is organised
- The main session is the **supervisor** (Opus). It plans, delegates to subagents in `.claude/agents/`, reviews their summaries,
  and is the only part of the system that may publish, sell or send. Subagents do the reading and writing in their own context.
- Workflows are skills in `.claude/skills/` (start with `/caption`; more arrive in later phases). Knowledge skills hold reference
  material and load only when used.
- Pass file paths between agents, not pasted content. Keep subagent results short: what changed, where, what failed.

| Agent (`.claude/agents/`) | Model | Job |
|---|---|---|
| `titik-supervisor` | Opus | Plans, delegates, reviews, holds the gates (`claude --agent titik-supervisor` on a computer) |
| `fact-checker` | Sonnet, high effort | Verifies claims against textbook and Drive notes; owns `kb/ledger/` |
| `marketing-strategist` | Sonnet | Captions, titles, descriptions, hashtags, calendar drafts |
| `qc-inspector` | Haiku | `engine/qc.py` and file checks, pass or fail list |

Workflow skill: `caption`. Knowledge skills (preloaded by agents or used directly): `historical-fact-check`, `kssm-research`,
`social-media-publishing`, `spm-question-generation`, `voiceover-production`, `storyboard-creation`, `historical-storytelling`,
`documentary-scriptwriting`, `visual-source-research`, `educational-quality-check`, `pdf-publishing`. Some of them still name the
v1 agents archived in `kb/history/agents-v1/`; until Phase 2 rebuilds those roles, the supervisor does that work itself.
Phase 2 adds kssm-researcher, scriptwriter, video-producer; Phase 3 product-builder; Phase 4 data-clerk.

## Approval gates (Alep decides; ask with a decision card or a clear question, then wait)
| Gate | Needs Alep's yes before |
|---|---|
| G1 voice spend | Any new ElevenLabs narration. Show new lines, characters and estimated credits first. |
| G2 publish | Posting, scheduling, editing or deleting on TikTok, YouTube or Instagram (Zernio), replying to comments or DMs. |
| G3 store and price | Any Payhip product, price, coupon or discount change. |
| G4 email | Sending any email (Gmail drafts are fine). |
| G5 merge | Merging into the default branch, replacing published files. |
Drafts, previews and validation calls are allowed without asking. Log each approval in `kb/approvals.md`.
In cloud project threads repo hooks and permission rules do not run, so these gates rely on agent tool scoping and on asking.

## Brand rule (user instruction, highest priority)
- Keep the original Titik Sejarah identity, palette, theme and design concept. Change the design only when Alep asks.
- Palette ONLY: navy `#172C63`, golden yellow `#F5C928`, heritage red `#C93436`, vintage cream `#F3EBDD` (plus white/black shadows).
- Look: the doodle-notebook template of Chapter 1 (paper/lined/grid backgrounds, Marker/Hand/Caveat/Baloo fonts, rough.js doodles,
  cards, stamps, header chip + progress bar, each element appearing on its spoken word). The documentary theme (`theme: 'doc'`)
  was rejected; do not use it unless Alep asks.
- Closing card shows the official profile picture unaltered (`assets/brand/titik-sejarah-dp-square.jpg`) + TITIK SEJARAH +
  tagline + "Follow untuk lebih banyak ilmu sejarah."

## Facts (applies to every output)
- Facts must match the KSSM textbook (Form 4: `https://online.fliphtml5.com/faksy/uqki/files/large/<N>.webp`, online page = printed + 8;
  Form 5: `https://online.fliphtml5.com/llasu/dxpb/`, online = printed + 10) and Alep's Drive notes. Textbook wording wins.
- Follow chapter and subtopic order. If the next topic is unclear, ask; never guess.
- Never invent dates, names, numbers, quotations or photo descriptions. Source order and status labels: `references/historical-sources/hierarki-sumber.md`.
- Never present generated questions as real, past-year, predicted or leaked SPM questions ("Set Latihan Titik Sejarah").
- Textbook photos are KPM/DBP copyright: reference only, never inside videos. Use only images with a verified licence, credited on screen.
- Drive: folder "Digital Products" `1WGLCfnZNNM1edEErQYApSTbli6l815Ci` (notes `Nota Sejarah SPM/Tingkatan 4|5`, Bank Soalan, Master Documents).

## Episode format (latest user decisions)
- Chapter series: EP01 Pengenalan → one episode per subtopic in textbook order → Ulang Kaji. Files `01_BabN_Pengenalan`,
  `0N_BabN_Subtopik_N.M`, `NN_BabN_Ulang_Kaji`. Pace = Chapter 1 (not the fast short-form pace). Templates: `episodes/epb8_*.js`.
- Every subtopic episode has a 2-question KUIZ MINI (`quiz()` in `episodes/b4lib.js`), questions straight from that subtopic.
- Hook in the first 3 s, frame 1 complete with hook text, voice within ~0.2 s, no greeting first. Shorts and tips: 35–60 s.
- Voice: ElevenLabs "Asyraf" `NHFTLozDZneDWyQjRGAO`, model `eleven_multilingual_v2` (v3 drifts to Indonesian). Natural full sentences.
- Mix: music 20–25 dB under the voice; final −14 LUFS, ≤ −1 dBTP (`python3 engine/qc.py`).
- YouTube full chapters follow the Bab 1 compilation template (`episodes/epB1.js`), 0 new credits.

## Delivery rule (user instruction): every finished video or poster comes with
1. its thumbnail/cover, 2. ready-to-paste captions in the reply (TikTok/IG: hook + 1–2 lines + comment prompt + hashtags incl.
#TitikSejarah #SejarahSPM #SejarahTingkatan4; YouTube: title + description with chapters + tags), 3. the same captions saved in
`docs/` (chapter caption file) and the asset recorded in `kb/registry.json` (`node scripts/registry.mjs`).

## Voice credits
- ElevenLabs credits are low (about 650 until the reset on 15 Dec 2026); Alep checks the real balance on the dashboard.
- Every reply is cached in `voice/eleven/`, every finished line in `voice/lines/`: re-renders cost 0 credits.
- `engine/build.mjs` stops with exit 3 when a build needs new narration, listing lines and credits; rerun with `--allow-new-tts`
  only after gate G1. Free design check: `TS_TTS=silent node engine/build.mjs <id> --stills 3,12`.

## Where things are
- `engine/` video engine (see `engine/CLAUDE.md`) · `engine-bab2/` frozen Bab 2 engine · `episodes/` episode sources (`episodes/CLAUDE.md`)
- `output/` renders, covers, subtitles, posters · `docs/` production sheets, caption files, publishing kits
- `promo/` product promo reels · `mobile/` Expo study app (`mobile/AGENTS.md`) · `scripts/` PDF tools, registry
- `references/` brand, language, syllabus, SPM format, source hierarchy · `kb/` registry, status, calendar, metrics, approvals, history
- Digital product sources: repo `wmaliffirdaus/digitalproducts` (cloned at `../digitalproducts` for PDF builds).
