# YouTube – Bab 2 Kebangkitan Nasionalisme (Video Penuh 16:9)

| Item | File |
|---|---|
| Video (1920×1080, 30 fps, 40:28, −14.4 LUFS, −1.0 dBTP) | `output/bab2/Bab2_Kebangkitan_Nasionalisme_PENUH_16x9.mp4` (gitignored, 255 MB – rebuild below) |
| Thumbnail (1280×720) | `output/bab2/covers/Bab2_Kebangkitan_Nasionalisme_PENUH_16x9_thumbnail.jpg` |
| Subtitle (upload as CC, Bahasa Melayu) | `output/bab2/subtitles/Bab2_Kebangkitan_Nasionalisme_PENUH_16x9.srt` |
| Chapters | `output/bab2/Bab2_Kebangkitan_Nasionalisme_PENUH_16x9_chapters.txt` |
| Storyboard (every scene) | `docs/bab2/storyboard/EPB2_storyboard.md` |
| Build | `TS_TTS=eleven node engine/build.mjs --bab 2 B2 --workers 4` (scenes: `episodes/bab2/epB2.js`); thumbnail `node engine/cover_yt.mjs 40` |

## How it was made (same template as Bab 1)
- **Content:** Episodes 01–10 compiled **in full and in textbook order**: Pengenalan → 2.1 → 2.2 → 2.3 → 2.4 → 2.5 → 2.6 → 2.7 → 2.8 → Ulang Kaji with the 3-question quiz (3-2-1 countdown, answer reveal).
  - Every scene, narration line, keyword and quiz is reused unchanged (291 narration lines).
  - The only change: the nine in-between brand end cards are replaced by short section divider cards ("BAHAGIAN n / 10"). The official brand end card stays once, at the end.
- **Layout (16:9, full frame, no stretching or cropping):** every scene is re-rendered from its source as vector doodles and re-laid out for widescreen in one or two balanced columns.
  - Things that belong together stay together.
  - The brand chrome stays: section chip top-left, TITIK SEJARAH + DP top-right, word-synced captions at the bottom.
  - There is **no permanent sidebar**. The chapter overview ("Peta Bab 2": ✓ done, highlighted = now) appears only on the nine section divider cards.
- **Audio:** the original Asyraf (ElevenLabs v2) narration is reused from the stored voice lines, so **0 ElevenLabs credits** were used. Each section keeps its own episode's music bed, and there is a brand sting at each divider.

## Title (≤ 100 chars)
`Sejarah Tingkatan 4 Bab 2: Kebangkitan Nasionalisme | Video Penuh + Kuiz (KSSM/SPM)`

## Description
```
Belajar keseluruhan Bab 2 Sejarah Tingkatan 4 (KSSM) dalam satu video: Kebangkitan Nasionalisme – dari pengenalan, subtopik 2.1 hingga 2.8, ulang kaji, sampai kuiz 3 soalan di hujung!

Bab:
0:00 Pengenalan – Kebangkitan Nasionalisme
1:47 2.1 Maksud Nasionalisme
5:06 2.2 Perkembangan Idea Nasionalisme di Barat
10:10 2.3 Perkembangan Nasionalisme di Asia
15:18 2.4 Perkembangan Nasionalisme di Asia Tenggara
23:08 2.5 Kesedaran Nasionalisme di Negara Kita
26:12 2.6 Faktor Kemunculan Gerakan Nasionalisme
30:31 2.7 Perkembangan Nasionalisme
34:55 2.8 Kesan Perkembangan Nasionalisme
37:31 Ulang Kaji Bab 2
39:20 Kuiz – 3 Soalan
40:06 Penutup

Sumber fakta: Buku Teks Sejarah Tingkatan 4 KSSM, Bab 2.
Titik Sejarah – "Kenali sejarah, fahami masa kini."
Follow untuk lebih banyak ilmu sejarah.

#SejarahTingkatan4 #SPM #KSSM #KebangkitanNasionalisme #TitikSejarah
```

## Tags
Sejarah Tingkatan 4, Bab 2 Sejarah Tingkatan 4, Kebangkitan Nasionalisme, nasionalisme, KSSM Sejarah, SPM Sejarah, Revolusi Perancis, Revolusi Amerika, nasionalisme di Asia Tenggara, Kesatuan Melayu Muda, Sumpah Pemuda, ulang kaji Sejarah, Titik Sejarah

## Upload notes
- Audience: "No, it's not made for kids" suits secondary students (Form 4/SPM). Category: Education. Language: Malay.
- Upload the SRT as Malay subtitles. The chapters work as soon as the description is saved (first entry 0:00, every chapter ≥ 10 s).
- Known wording: a few transition lines still say "episod seterusnya" and "Tonton semula Episod 1 hingga 9", kept from the original episodes. They still make sense: viewers can jump back with the chapters above. Re-voicing them would cost about 300 ElevenLabs characters.
