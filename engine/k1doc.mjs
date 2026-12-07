// Generates docs/Latihan_K1_Set01_Skrip.md from the question data (single source of truth).
// usage: node engine/k1doc.mjs   (run from repo root)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const LET = 'ABCD';
const strip = (s) => String(s).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
const parts = [];
for (let i = 1; i <= 5; i++) parts.push((await import(pathToFileURL(`${process.cwd()}/episodes/k1set01_data${i}.js`).href)).default);
const meta = fs.existsSync('docs/Latihan_K1_Set01_meta.json') ? JSON.parse(fs.readFileSync('docs/Latihan_K1_Set01_meta.json', 'utf8')) : {};

let md = `# Titik Sejarah – Episod Latihan Kertas 1 · Set 01 (Skrip penuh)

> **Sumber soalan:** \`T5_Paper1_Set01_Questions.pdf\` · **Skema:** \`T5_Paper1_Set01_AnswerScheme.pdf\` (Google Drive, folder "Kertas 1").
> Soalan ialah **bahan latihan asal terbitan Titik Sejarah** (bukan soalan SPM sebenar atau ramalan); skema ialah **skema cadangan**, bukan skema rasmi LPM.
> Soalan & pilihan disalin daripada PDF (teks susun atur) dan dipaparkan **dengan ejaan asal**. Dua penyesuaian ruang skrin sahaja: ayat "Apakah X?" / "Apakah rancangan tersebut?" dialihkan ke bahagian soalan (Q12, Q37), dan ayat arahan "Susun peristiwa…" diletakkan sebelum senarai peristiwa (Q6, Q26, Q38).

## 1. Identiti siri & struktur
- **Siri:** Titik Sejarah – Episod Latihan Kertas 1 · **Set 01** (40 soalan → 5 bahagian × 8 soalan, ~8–9 minit setiap bahagian supaya sesuai dimuat naik harian).
- **Format setiap soalan (2 babak):**
  1. **Kad soalan** – soalan penuh + pilihan A–D; guru membaca soalan; **masa berfikir ~6 saat** dengan jam undur 5-4-3-2-1 dan isyarat "⏸ PAUSE & CUBA JAWAB".
  2. **Jawapan & penerangan** – jawapan diserlahkan (emas + ✓); setiap pilihan salah dipudarkan + dipangkah **tepat semasa guru menerangkannya**; kad **"Kenapa?"** (kata kunci), kad **"Tip SPM"** (teknik menjawab), serta rujukan **bab/subtopik & aras**.
- **Gaya:** doodle notebook Titik Sejarah (palet navy/kuning/merah/krim), 9:16, sari kata sepanjang video, tempo kelas semakan — tidak tergesa-gesa.
- **Teknik yang diajar berulang:** satu pernyataan salah ➜ semua pilihan yang mengandunginya gugur · kronologi: cari peristiwa paling awal · pasangan/jadual: semak satu demi satu & lihat lajur · soalan nilai: buang pilihan negatif/melampau · kata "sahaja".

## 2. Bahagian video
| Bahagian | Soalan | Fail |
|---|---|---|
${[1, 2, 3, 4, 5].map((i) => `| ${i}/5 | ${parts[i - 1][0].n}–${parts[i - 1][parts[i - 1].length - 1].n} | \`LK1_Set01_Bahagian${i}_Soalan_${String(parts[i - 1][0].n).padStart(2, '0')}-${String(parts[i - 1][parts[i - 1].length - 1].n).padStart(2, '0')}.mp4\` |`).join('\n')}


## 2b. Intro & promo outro (dipakai semula pada SETIAP episod Latihan Kertas 1)
Kod: \`episodes/k1promo.js\` (hanya nombor set/episod berubah). Kadar suara semula jadi (intro tempo 1.0; promo 1.1). Harga disebut \"tujuh ringgit sembilan puluh lima sen\" (paparan skrin kekal RM7.95).
**INTRO (sebelum Soalan 1; bingkai pertama = teks hook penuh)**
1. *"SPM Sejarah Kertas 1 kena repeat? Jangan risau, jom kita ulang kaji sama-sama!"* — teks besar "SPM SEJARAH KERTAS 1 KENA REPEAT?" + doodle skrol/mahkota/kapal/keris + cop "JOM KITA ULANG KAJI!".
2. *"Dalam episod kali ni, kita akan jawab soalan latihan Kertas 1, lengkap dengan penerangan kenapa jawapan tu betul. Bukan sekadar hafal jawapan, kita faham sejarah di sebalik setiap soalan."* — tajuk siri "EPISOD LATIHAN KERTAS 1", lencana "SET 1 | EPISOD n", kad "BUKAN HAFAL ✗" / "FAHAM SEJARAH ✓".
3. *"Dah bersedia? Jom mula!"* — lencana besar SET | EPISOD + julat soalan + maskot + cop "JOM MULA!" ➜ terus ke Soalan pertama.
**PROMO OUTRO (selepas semua soalan, penerangan & kunci jawapan — tidak pernah mengganggu bahagian pengajaran)**
1. *"Mahu lebih banyak latihan Kertas 1 untuk persediaan SPM? Boleh dapatkan Pakej Kertas 1 daripada Titik Sejarah, dengan harga promosi hanya RM7.95!"* — produk doodle "B2 · PAKEJ KERTAS 1" + lencana merah "RM7.95 · HARGA PROMOSI" (pop + berdenyut).
2. *"Mengandungi 40 fail latihan Kertas 1 untuk Tingkatan 4 dan Tingkatan 5. Sesuai untuk korang yang nak tambah latihan, uji kefahaman dan tingkatkan persediaan sebelum SPM."* — cop "40 FAIL LATIHAN", "TINGKATAN 4 + TINGKATAN 5 (format penuh)", tiga manfaat bertanda semak.
3. *"Berminat? PM kami di TikTok untuk dapatkan bahan latihan!"* — kad "NAK BELI? PM DI TIKTOK", anak panah, maskot, produk kecil + "RM7.95" ➜ kad penutup jenama.
**BAHAGIAN 3–5 (versi pakej 60 PDF, \`meta.pack\`)** — intro asal (hook ➜ siri ➜ "Jom mula!") kekal utuh; selepasnya promo ringkas (~21 s, tempo 1.0): *"Sebelum soalan pertama, ada Pakej Kertas 1 daripada Titik Sejarah! Enam puluh fail PDF, merangkumi Tingkatan 4, Tingkatan 5, dan Gabungan Tingkatan 4 dan 5. Harga promosi hanya RM7.95! Okay, jom terus ke soalan pertama!"* — produk doodle, cop "60 FAIL PDF", tiga kad (T4 / T5 / Gabungan T4 + T5), lencana RM7.95, cop "JOM SOALAN 1!". Promo penutup ringkas: kandungan 60 PDF + CTA "PM di TikTok" + harga. Bahagian 1–2 (sudah dimuat naik) kekal versi 40 fail.
Nota: poster rujukan yang dimaksudkan tidak diterima dalam mesej; reka bentuk mengikut huraian bertulis dan palet jenama — boleh diselaraskan apabila poster dihantar.

## 3. Kunci jawapan (disahkan)
${parts.flat().map((q) => `${q.n}${LET[q.ans]}`).join(' · ')}

## 4. Pengesahan fakta
- **Hasil semakan:** kesemua 40 jawapan dalam skema **tepat** — tiada ralat ditemui. Tiada jawapan yang perlu ditandakan sebagai salah.
- Disemak terhadap halaman Buku Teks KSSM (T4 offset +8, T5 offset +10) bagi Q1, 2, 5–9, 11–14, 16–19, 21, 26, 28, 29, 31, 33, 34, 36–39 (lihat medan "Pengesahan" setiap soalan). Soalan lain disahkan dengan skema + fakta sejarah am (rujukan halaman dalam skema); ditandakan sedemikian di bawah.
- **Nota untuk guru (tidak dinyatakan dalam video):**
  - **Q21:** buku teks T5 hlm. 4 meletakkan *supernuus/superanus* di bawah "bahasa Yunani"; dalam kajian etimologi, asal perkataan ini ialah bahasa Latin. Video mengikut **buku teks KSSM** (jawapan A), kerana itulah yang diuji dalam SPM.
  - **Q8:** buku teks T4 hlm. 79 menyatakan Albert Kwok "menyerah diri" (Dis 1943); sesetengah sumber sejarah menyatakan beliau ditangkap. Video mengikut buku teks.
  - **Q31:** "dua pertiga penduduk menyokong" mengikut ungkapan buku teks T5 hlm. 100.
  - **Dua ayat naratif melangkaui sumber (tidak salah, dicatat untuk jejak):** Q33 "Singapura tidak ingin menyertai Indonesia"; Q2 "Hukum Kanun Melaka ada empat bahagian besar" (buku teks menyenaraikan empat bidang sebagai contoh).
  - **Kualiti semakan:** ~26 jawapan disemak terhadap halaman buku teks; ~14 (Q3, 4, 10, 20, 22–25, 27, 30, 32, 35, 40) disahkan dengan skema + fakta sejarah am.
  - Q13 pernyataan III & IV serta Q14 pernyataan III ialah penyataan **distraktor** yang direka; jawapan disokong oleh fakta buku teks (Selempang Merah/Wataniah = zaman Jepun; penduduk dipindahkan dari pinggir hutan).

`;
let partNo = 0;
parts.forEach((qs, pi) => {
  md += `\n---\n\n## Bahagian ${pi + 1}/5 · Soalan ${qs[0].n}–${qs[qs.length - 1].n}\n`;
  qs.forEach((q) => {
    md += `\n### Soalan ${q.n} — ${q.bab} · Aras ${q.level}\n\n`;
    md += `**Soalan (ejaan asal):** ${strip(q.stem)}\n\n`;
    if (q.pre) md += q.pre.map((p) => `- ${p[0]}  ${strip(p[1])}`).join('\n') + '\n\n';
    if (q.table) md += `| ${q.table.head.join(' | ')} |\n|${q.table.head.map(() => '---').join('|')}|\n${q.table.rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n\n`;
    if (q.pairHead) md += `*(${strip(q.pairHead)})*\n\n`;
    md += q.opts.map((o, i) => `- **${LET[i]}.** ${Array.isArray(o) ? o.join(' — ') : o}${i === q.ans ? '  ✅' : ''}`).join('\n') + '\n\n';
    md += `**Jawapan:** ${LET[q.ans]}\n\n`;
    md += `**Naratif kad soalan (guru):** ${q.say.q}\n\n`;
    md += `**Naratif jawapan & penjelasan (juga teks sari kata):**\n${q.say.a.map((l, i) => `${i + 1}. ${l.t}${l.cross ? `  *[visual: pangkah ${l.cross.map((c) => LET[c]).join(', ')}]*` : ''}${l.tip ? '  *[visual: kad TIP SPM]*' : ''}${i === 0 ? '  *[visual: pilihan ' + LET[q.ans] + ' diserlah + ✓]*' : ''}`).join('\n')}\n\n`;
    md += `**Teks atas skrin:** KENAPA? ${strip(q.why)} · TIP SPM: ${strip(q.tip)}\n\n`;
    md += `**Arahan visual & animasi:** kad soalan kertas koyak naik ➜ pilihan meluncur ➜ undur 5–1 ➜ (babak jawapan) lencana "JAWAPAN ${q.n}: ${LET[q.ans]}" + chip aras + doodle \`${q.dd || '—'}\` ➜ pilihan betul bersinar emas ➜ pilihan salah pudar + pangkah ikut penerangan ➜ kad "Kenapa?" ➜ kad "Tip SPM" (mentol).\n\n`;
    md += `**Pengesahan:** ${q.ver}\n`;
  });
});
md += `\n---\n\n## Tajuk, kapsyen & hashtag\nLihat \`docs/Latihan_K1_Set01_Thumbnail_Caption.md\` (siap salin-tampal untuk setiap bahagian) dan \`docs/TikTok_Publishing_Kit.md\`.\n`;
fs.writeFileSync('docs/Latihan_K1_Set01_Skrip.md', md);
console.log('wrote docs/Latihan_K1_Set01_Skrip.md', md.length, 'chars');
