# Pelan 2 video sehari · 18–24 Dis 2026 (Bab 10 + Latihan K1 Set 02)

Status bina: Bab 10 EP1–7 SIAP · Set 02 B1 (posted) · B2 SIAP (8:52) · B3–B5 belum.
Kredit ElevenLabs akaun baharu: ~37k aksara (kata pengguna). Anggaran: B3–B5 ≈ 15k, klip tambahan ≈ 3–4k. Baki selamat ≈ 17k.

## Jadual (utama 1 PM MYT = 05:00 UTC · kedua 8 PM MYT = 12:00 UTC)
| Tarikh | 1 PM (Bab 10) | 8 PM (K1 Set 02) |
|---|---|---|
| Kha 18 | EP1 Pengenalan (1:08) | B2 Soalan 9–16 (SIAP) |
| Jum 19 | EP2 · 10.1 (1:21) | Klip: "Soalan 10 Jadual MU vs PTM 1948" (±45 s, ambil dari B2) |
| Sab 20 | EP3 · 10.2 (1:23) | B3 Soalan 17–24 (BINA) |
| Ahd 21 | EP4 · 10.3 (1:43) | Klip: "3 soalan paling mengelirukan B3" (±45 s) |
| Isn 22 | EP5 · 10.4 (2:15) | B4 Soalan 25–32 (BINA) |
| Sel 23 | EP6 · 10.5 (1:42) | B5 Soalan 33–40 (BINA) |
| Rab 24 | EP7 Ulang Kaji Bab 10 (1:28) | "Kunci Jawapan Set 02 · 40 soalan" (±1 min, ringkasan + CTA Pakej) |

Nota: Set 02 hanya ada 4 bahagian tinggal, jadi 3 slot lain diisi klip pendek daripada kandungan sedia ada (kos kredit kecil).
25–31 Dis: Mitos vs Fakta Kertas 1, Maraton Kuiz Bab 4–10, Pelan 13 Hari Akhir (rujuk `Pelan_Kandungan_18-31_Dis_2026.md`) + Set 03 jika ada fail.

## Langkah bina (susunan)
1. B3 (Q17–24) → semak data dengan skema jawapan 14 Nov (`s2a.txt`) + buku teks → espeak stills → build → QC → kover/kapsyen.
2. B4, B5 sama. 3. Klip pendek (guna semula adegan k1lib).
4. Setiap video: QC loudness (−14 ±0.5 LUFS, puncak ≤ −1 dBTP), kover, kapsyen, push, hantar kepada pengguna. Jadualkan di Zernio selepas pengguna setuju.

## Alat baharu (earshot + openverse-sfx)
- earshot dipasang (venv scratchpad). `earshot measure` berfungsi luar talian: B2 = −14.6 LUFS, TP −1.2 dBTP, LRA 5.1.
- DISEKAT: huggingface.co (model "dengar" ~1.1 GB: timeline/critique/realness/find) dan api.openverse.org (SFX). Perlu pengguna benarkan dua host ini dalam environment `titiksejarah` untuk fungsi dengar penuh dan carian SFX.
- Jika dibenarkan: (a) `earshot timeline/critique` untuk semak sync bunyi, (b) SFX berlesen (whoosh/pop) dengan `credits.txt` dipaparkan pada skrin. Paparkan kredit CC-BY dalam kapsyen.
- Peraturan projek tetap: muzik/SFX tidak boleh ubah jenama; mix akhir −14 LUFS (bukan −16 openverse).

## STATUS (11 Dis 2026) — semua 14 video SIAP & dijadualkan di Zernio (TikTok titiksejarah.my)
Utama 05:00 UTC (1 PM MYT) · malam 12:00 UTC (8 PM MYT). Kover perlu dilampirkan manual di TikTok.
| Tarikh | 1 PM | ID | 8 PM | ID |
|---|---|---|---|---|
| 18 | Bab10 EP1 | 6b1b7d8991575b208e2a5d29 | Set02 B2 | 6b1b7dca6d8d61622bee2a35 |
| 19 | EP2 | 6b1b7db3bb35b016ca641977 | Klip Jadual MU/PTM | 6b1b7e0c6d8d61622bee2b08 |
| 20 | EP3 | 6b1b7dfab16188196ac0a982 | Set02 B3 | 6b1b7e27a230194455d858ea |
| 21 | EP4 | 6b1b7e3ab16188196ac0aa00 | Klip 3 Soalan | 6b1b7e4c73ed05a762939626 |
| 22 | EP5 | 6b1b7e6db16188196ac0aa9e | Set02 B4 | 6b1b7e8f6d8d61622bee2c79 |
| 23 | EP6 | 6b1b7ea7b16188196ac0ab85 | Set02 B5 | 6b1b7ebc6d8d61622bee2d01 |
| 24 | EP7 | 6b1b7ed9a230194455d85a7d | Kunci Jawapan 40 Soalan | 6b1b7eebb437bdaf4e590fdd |
Alat: skill `openverse-sfx` + `real-sfx` dipasang di `.claude/skills/`; earshot di venv scratchpad (model dimuat turun). Host dibenarkan: huggingface (+CDN), api.openverse.org, freesound.
