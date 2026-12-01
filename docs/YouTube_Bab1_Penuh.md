# YouTube – Bab 1 Warisan Negara Bangsa (Video Penuh 16:9)

| Item | File |
|---|---|
| Video (1920×1080, 30 fps, 21:20, −14.9 LUFS, −2.3 dBTP) | `output/Bab1_Warisan_Negara_Bangsa_PENUH_16x9.mp4` |
| Thumbnail (1280×720) | `output/covers/Bab1_Warisan_Negara_Bangsa_PENUH_16x9_thumbnail.jpg` |
| Subtitle (upload as CC, Bahasa Melayu) | `output/subtitles/Bab1_Warisan_Negara_Bangsa_PENUH_16x9.srt` |
| Chapters | `output/Bab1_Warisan_Negara_Bangsa_PENUH_16x9_chapters.txt` |
| Storyboard (every scene) | `docs/storyboard/EPB1_storyboard.md` |
| Build | `TS_TTS=eleven node engine/build.mjs B1` (scenes: `episodes/epB1.js`) |

## How it was made
- **Content:** Episodes 01–06 compiled **in full and in textbook order**: Pengenalan → 1.1 → 1.2 → 1.3 → 1.4 → Ulang Kaji with the 3-question quiz (3-2-1 countdown, answer reveal).
  - Every scene, narration line, keyword and quiz is reused unchanged (175 narration lines).
  - The only change: the five in-between brand end cards are replaced by short section divider cards ("BAHAGIAN n / 6"). The official brand end card stays once, at the end.
- **Layout (16:9, full frame, no stretching or cropping of video):** every scene is re-rendered from its source as crisp vector doodles and **re-laid out for widescreen**.
  - Short titles run across the top. The scene's illustrations, diagrams and keyword cards flow into one or two columns that fill the page.
  - Things that belong together (arrows, map pins, labels) always stay together.
  - The usual brand chrome stays: section chip top-left, TITIK SEJARAH + DP top-right, word-synced captions at the bottom.
  - There is **no permanent sidebar**. The chapter overview ("Peta Bab 1": ✓ done, highlighted = now) appears only on the five animated section divider cards between subtopics.
- **Audio:** the original Asyraf (ElevenLabs v2) narration is reused from the stored voice lines, so **0 ElevenLabs credits** were used. Each section keeps its own episode's music bed, and there is a brand sting at each divider. Music sits about 23 dB under the voice.

## Title (≤ 100 chars)
`Sejarah Tingkatan 4 Bab 1: Warisan Negara Bangsa | Video Penuh + Kuiz (KSSM/SPM)`

## Description
```
Belajar keseluruhan Bab 1 Sejarah Tingkatan 4 (KSSM) dalam satu video: Warisan Negara Bangsa – dari pengenalan, subtopik 1.1 hingga 1.4, ulang kaji, sampai kuiz 3 soalan di hujung!

Bab:
0:00 Pengenalan – Warisan Negara Bangsa
1:06 1.1 Latar Belakang Negara Bangsa Sebelum Kedatangan Barat
6:17 1.2 Ciri-ciri Negara Bangsa Kesultanan Melayu Melaka
10:09 1.3 Keunggulan Sistem Pentadbiran dan Undang-undang
15:23 1.4 Peranan Pemerintah dan Rakyat
18:24 Ulang Kaji Bab 1
20:25 Kuiz – 3 Soalan
21:05 Penutup

Sumber fakta: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 1.
Titik Sejarah – "Kenali sejarah, fahami masa kini."
Follow untuk lebih banyak ilmu sejarah.

#SejarahTingkatan4 #SPM #KSSM #WarisanNegaraBangsa #TitikSejarah
```

## Tags
Sejarah Tingkatan 4, Bab 1 Sejarah Tingkatan 4, Warisan Negara Bangsa, KSSM Sejarah, SPM Sejarah, Kesultanan Melayu Melaka, negara bangsa, Sistem Pembesar Empat Lipatan, Hukum Kanun Melaka, Undang-undang Laut Melaka, waadat, ulang kaji Sejarah, Titik Sejarah

## Upload notes
- Audience: "No, it's not made for kids" suits secondary students (Form 4/SPM). Pick "Yes" only if you aim it at under-13s; that disables comments.
- Category: Education. Language: Malay.
- Upload the SRT as Malay subtitles. The chapters work as soon as the description is saved (first entry 0:00, every chapter ≥ 10 s).
- Known wording: the outro line "Tonton semula Episod 1 hingga 5 dalam siri ini" is kept from the original revision episode. It still makes sense: viewers can jump back with the chapters above. Re-voicing it would cost about 50 ElevenLabs characters.
