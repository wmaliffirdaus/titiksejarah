# YouTube – Bab 4 Era Peralihan Kuasa British di Negara Kita (Video Penuh 16:9)

| Item | File |
|---|---|
| Video (1920×1080, 30 fps, 33:29, QC: −14.8 LUFS, −2.3 dBTP, pass) | `output/Bab4_Era_Peralihan_Kuasa_British_PENUH_16x9.mp4` |
| Thumbnail (1280×720) | `output/covers/Bab4_Era_Peralihan_Kuasa_British_PENUH_16x9_thumbnail.jpg` |
| Subtitle (upload as CC, Bahasa Melayu) | `output/subtitles/Bab4_Era_Peralihan_Kuasa_British_PENUH_16x9.srt` |
| Chapters | `output/Bab4_Era_Peralihan_Kuasa_British_PENUH_16x9_chapters.txt` |
| Storyboard (every scene) | `docs/storyboard/EPB4_storyboard.md` |
| Build | `TS_TTS=eleven node engine/build.mjs B4` (scenes: `episodes/epB4.js`) |

## How it was made
- **Content:** Episodes 01–09 compiled **in full and in textbook order**: Pengenalan → 4.1 → 4.2 → 4.3 → 4.4 → 4.5 → 4.6 → 4.7 → Ulang Kaji with the 3-question quiz (3-2-1 countdown, answer reveal).
  - `episodes/epb4_01.js` … `epb4_09.js` are compiled unchanged: every scene, narration line, keyword and quiz is reused (245 narration lines).
  - The only change: the in-between brand end cards are replaced by 8 short section divider cards ("BAHAGIAN n / 9") showing "Peta Bab 4". The official brand end card stays once, at the end.
- **Layout:** same 16:9 widescreen layout as Bab 1 (`episodes/epB1.js`): full frame, no stretching or cropping, brand chrome kept, word-synced captions at the bottom, no permanent sidebar.
- **Audio:** the original Asyraf (ElevenLabs v2) narration is reused from the stored voice lines, so **0 ElevenLabs credits** were used. Each section keeps its own episode's music bed, with a brand sting at each divider.

## Title (≤ 100 chars)
`Sejarah Tingkatan 4 Bab 4: Era Peralihan Kuasa British | Video Penuh + Kuiz (KSSM/SPM)`

## Description
```
Belajar keseluruhan Bab 4 Sejarah Tingkatan 4 (KSSM) dalam satu video: Era Peralihan Kuasa British di Negara Kita – dari pengenalan, subtopik 4.1 hingga 4.7, ulang kaji, sampai kuiz 3 soalan di hujung!

Bab:
0:00 Pengenalan – Era Peralihan Kuasa British
1:38 4.1 British Military Administration (BMA)
5:10 4.2 Gagasan Malayan Union
10:22 4.3 Reaksi Penduduk Tempatan terhadap Malayan Union
15:21 4.4 Penyerahan Sarawak kepada Kerajaan British
18:54 4.5 Reaksi terhadap Penyerahan Sarawak
24:08 4.6 Penyerahan Sabah kepada Kerajaan British
26:45 4.7 Reaksi terhadap Penyerahan Sabah
29:39 Ulang Kaji Bab 4
32:30 Kuiz – 3 Soalan
33:13 Penutup

Sumber fakta: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 4.
Titik Sejarah – "Kenali sejarah, fahami masa kini."
Follow untuk lebih banyak ilmu sejarah.

#SejarahTingkatan4 #SPM #KSSM #MalayanUnion #TitikSejarah
```

## Tags
Sejarah Tingkatan 4, Bab 4 Sejarah Tingkatan 4, Era Peralihan Kuasa British, KSSM Sejarah, SPM Sejarah, British Military Administration, BMA, MPAJA, Malayan Union, Kertas Putih 6274, jus soli, Kongres Melayu, UMNO, Persekutuan Tanah Melayu 1948, penyerahan Sarawak, Cession Bill, Vyner Brooke, Rukun 13, Sungkit Berdarah, penyerahan Sabah, SBUB, ulang kaji Sejarah, Titik Sejarah

## TikTok/IG teaser caption
```
Jepun menyerah kalah… tapi siapa yang memerintah negara kita selepas itu? 🤔

Bab 4 penuh dah ada di YouTube: BMA, Malayan Union, penyerahan Sarawak & Sabah, ulang kaji + kuiz 3 soalan dalam satu video. Cari "Titik Sejarah" di YouTube (link di bio).

Komen: berapa markah kuiz anda? 👇

#TitikSejarah #SejarahSPM #SejarahTingkatan4 #MalayanUnion #BelajarDiTikTok
```
(Post only after G2 approval. Replace "link di bio" with the real link if Alep gives one.)

## Upload notes
- Audience: "No, it's not made for kids" suits secondary students (Form 4/SPM). Pick "Yes" only if you aim it at under-13s; that disables comments.
- Category: Education. Language: Malay.
- Upload the SRT as Malay subtitles. The chapters work as soon as the description is saved (first entry 0:00, every chapter ≥ 10 s).
- Known wording: the outro line "Tonton semula Episod 1 hingga 8 dalam siri Bab 4" is kept from the original revision episode (`epb4_09.js`). It still makes sense: viewers can jump back with the chapters above. Re-voicing it would cost new ElevenLabs credits (gate G1).
