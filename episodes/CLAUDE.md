# episodes/: episode sources

- One file per video: `ep<id>.js` exports `{ file, header, scenes: [{ lines: [{ text }], … }] }`; the build id is the part after `ep`.
- Series and helpers: Bab 1 `ep01`–`ep06` (+ `ep02a`, `ep03s` short-form, `epB1` 16:9) · Bab 2 `bab2/` (frozen engine) ·
  Bab 3 `ep301`–`ep314` + `bab3.js` (`CH1` pace, `quizScenes`, `END`), 16:9 `epyt3*` · Bab 4–8 `epb4_*`…`epb8_*` with `b4lib.js`
  (`quiz()`), `b6lib.js`, `b7lib.js` · Episod Khas `epkhas_k1`, `epkhas_k2` · Latihan K1 `eplk1_s01_p*` + `k1lib.js` + `k1set01_data*.js`
  · Tips `eptips01` · Promo `eppromo`. Shared doodles and text helpers: `lib.js`.
- New chapter: copy the latest chapter's files (Bab 8) and keep its pace, quiz and end card.
- Every factual line must trace to the chapter fact ledger or the textbook page; put the page in a comment beside the scene.
- Spoken text is what costs credits: changing a line's wording creates a new line (gate G1). Fix spelling in subtitles via `SAY` maps
  in `engine/build.mjs` instead of rewording when only pronunciation is wrong.
