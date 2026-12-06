# kb/: shared knowledge base

Every agent reads the same files here, so state is not re-explained in each thread. Rules live in `/CLAUDE.md`; this folder holds state.

| File | What it holds | Updated by |
|---|---|---|
| `status.md` | What is done per series and what comes next | supervisor, after each delivery |
| `registry.json` | Every finished asset: file, cover, SRT, caption doc, publish links | `node scripts/registry.mjs` (data-clerk), links by hand |
| `calendar.md` | Planned posts, drafts only until gate G2 | marketing-strategist |
| `approvals.md` | Log of every approval Alep gave (gate, item, date) | supervisor |
| `metrics/` | Weekly analytics snapshots (CSV) | data-clerk (Phase 4) |
| `ledger/` | Verified facts per chapter, with textbook page | kssm-researcher, fact-checker (Phase 2) |
| `history/` | The old long CLAUDE.md files, kept for reference | nobody (read only) |

Reference material that does not change often stays in `references/` (brand, language, syllabus, SPM format, source hierarchy).
