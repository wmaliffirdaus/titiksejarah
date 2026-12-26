// YouTube title, description, tags, chapters and date for every Form 5 item: node engine/ytmeta.mjs [id...] -> youtube/t5.json (all) and prints the ids asked for
import fs from 'node:fs'; import path from 'node:path';
process.chdir(path.resolve(import.meta.dirname, '..'));
const P = JSON.parse(fs.readFileSync('plan/t5_progress.json')), OUT = fs.existsSync('youtube/t5.json') ? JSON.parse(fs.readFileSync('youtube/t5.json')) : {};
const { SHORTS } = await import('../episodes/t5shorts.js'), strip = (s) => s.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>|\*\*/g, '').replace(/\s+/g, ' ').trim();
const PROD = { y1: 'Pakej Nota Titik Sejarah RM17.90', y5: 'Pakej Peta Minda Titik Sejarah RM12.90', y2: 'Pakej Kertas 1 Titik Sejarah RM15.90', y3: 'Pakej Kertas 2 Titik Sejarah RM24.90', y4: 'Bank Soalan Lengkap Titik Sejarah RM34.90', y7: 'Pakej Lengkap Titik Sejarah RM49.90' }, PM = 'mesej kami di TikTok @titiksejarah.my';
const TITLE = { S073: 'Majlis Raja-Raja: 7 fungsi, boleh sebut semua?', S083: 'Sarawak dan Sabah ada kuasa imigresen sendiri. Apa lagi?', S087: 'Lahad Datu 2013: bagaimana ESSCOM lahir', S114: 'DEB 1970 atau DPN 1991? Jangan tertukar', S049: 'Cerita Tekukur 1920: kisah burung atau mesej tersembunyi?' };
const utc = (d, t) => { const [h, m] = t.split(':').map(Number); return new Date(Date.parse(`${d}T00:00:00Z`) + ((h - 8) * 60 + m) * 6e4).toISOString().replace('.000', ''); };
const G = {
  1: ['Kedaulatan Negara', 'Satu perkataan, empat bahasa, satu maksud. Apakah sebenarnya kedaulatan, dan kenapa kita perlu mempertahankannya?', '#Kedaulatan', ['Kedaulatan Negara', 'konsep kedaulatan', 'ciri negara berdaulat', 'PBB 1957']],
  2: ['Perlembagaan Persekutuan', 'Kenapa sebuah negara memerlukan satu dokumen yang mengatasi semua undang-undang lain?', '#Perlembagaan', ['Perlembagaan Persekutuan', 'Suruhanjaya Reid', 'ciri tradisional', 'ciri moden', 'pindaan perlembagaan 1963']],
  3: ['Raja Berperlembagaan dan Demokrasi Berparlimen', 'Raja dan Parlimen: bagaimanakah kedua-duanya mentadbir satu negara?', '#Parlimen', ['Raja Berperlembagaan', 'Demokrasi Berparlimen', 'Majlis Raja-Raja', 'Yang di-Pertuan Agong', 'pengasingan kuasa']],
  4: ['Sistem Persekutuan', 'Siapa mengurus tanah, sekolah dan sempadan negara? Jawapannya ada dalam tiga senarai.', '#SistemPersekutuan', ['Sistem Persekutuan', 'Senarai Persekutuan', 'Senarai Negeri', 'Senarai Bersama', 'RASCOM', 'ESSCOM']],
  5: ['Pembentukan Malaysia', 'Malaysia dirancang untuk 31 Ogos 1963. Kenapa ia menjadi 16 September?', '#HariMalaysia', ['Pembentukan Malaysia', 'Suruhanjaya Cobbold', 'Perjanjian Malaysia 1963', 'konfrontasi', 'Tunku Abdul Rahman']],
  6: ['Cabaran Selepas Pembentukan Malaysia', 'Baru dua tahun, Malaysia sudah diuji. Bagaimanakah negara kita bertahan?', '#Malaysia1965', ['Pemisahan Singapura', 'krisis Sarawak 1966', 'ancaman komunis', '13 Mei 1969', 'MAGERAN']],
  7: ['Membina Kesejahteraan Negara', 'Pelbagai kaum, satu negara. Apakah yang menyatukan kita?', '#RukunNegara', ['perpaduan kaum', 'integrasi nasional', 'Rukun Negara', 'Dasar Pendidikan Kebangsaan', 'Bahasa Melayu', 'sukan']],
  8: ['Membina Kemakmuran Negara', 'Pada 1970, hampir separuh isi rumah negara kita miskin. Apakah yang berubah?', '#DasarEkonomiBaru', ['Dasar Ekonomi Baru', 'DEB', 'Dasar Pembangunan Nasional', 'DPN', 'serampang dua mata']],
  9: ['Dasar Luar Malaysia', 'Dunia terbahagi kepada dua blok. Kenapa Malaysia memilih jalan sendiri?', '#ASEAN', ['Dasar Luar Malaysia', 'ASEAN', 'PBB', 'Komanwel', 'OIC', 'dasar berkecuali']],
  10: ['Kecemerlangan Malaysia di Persada Dunia', 'Dari kes pulau hingga ke Antartika: bagaimanakah suara Malaysia didengari dunia?', '#Malaysia', ['isu global', 'Pulau Batu Puteh', 'alam sekitar', 'kerjasama ekonomi', 'Antartika']],
};
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
for (const [id, p] of Object.entries(P)) {
  if (p.platform === 'TikTok') continue;
  const o = OUT[id] || (OUT[id] = {}); o.when = utc(p.date, p.time); o.ext = `yt-${id}`;
  if (SHORTS[id]) {
    const s = SHORTS[id], bab = s.t4 || s.bab, T = s.t4 ? 4 : 5;
    o.kind = 'short'; o.title = TITLE[id] || p.title.replace(/^Bab (\d+) Tingkatan 5 dalam 60 saat: /, 'Ringkasan kilat Bab $1 Tingkatan 5: ');
    o.desc = [strip(s.lines.map((l) => l.text || l).join(' ')), bab ? `${s.sub.startsWith('Jawab') || s.sub.startsWith('Ringkasan') ? '' : s.sub + ', '}Bab ${bab} Sejarah Tingkatan ${T}. Video penuh Bab ${bab} ada di saluran Titik Sejarah.` : `${s.sub}. Video penuh cara menjawab Kertas 2 ada di saluran Titik Sejarah.`, `Bantuan ulang kaji: ${PROD[s.close[0]]}, ${PM}.`, s.close[1] === 's2' ? 'Jawapan anda? Tulis di komen, like dan subscribe 👇' : 'Like dan subscribe untuk video seterusnya 👇', s.t4 ? '#TitikSejarah #SejarahSPM #SejarahTingkatan4 #SPM2027 #Shorts' : bab ? '#TitikSejarah #SejarahSPM #SejarahTingkatan5 #SPM2027 #Shorts' : '#TitikSejarah #SejarahSPM #Kertas2 #KBAT #SPM2027'].join('\n\n');
    o.tags = [`Sejarah Tingkatan ${T}`, 'Sejarah SPM', 'SPM 2027', s.sub, 'KSSM Sejarah', 'ulang kaji Sejarah', 'Titik Sejarah'];
    o.video = `output/youtube/shorts/${id}.mp4`; o.cover = `output/covers/youtube/shorts/${id}_cover.jpg`;
  } else {
    const tl = `build/ep${id}/timeline.json`; if (!fs.existsSync(tl)) { console.error('no timeline yet:', id); continue; }
    const E = (await import(`../episodes/ep${id}.js`)).default, t = JSON.parse(fs.readFileSync(tl)); if (t.scenes.length !== E.scenes.length) throw new Error(`${id}: timeline ${t.scenes.length} vs ${E.scenes.length} scenes`);
    let last = -1; const ch = []; E.scenes.forEach((s, i) => { if (s.section !== last) { last = s.section; ch.push(`${i ? mmss(Math.ceil(t.scenes[i].start)) : '0:00'} ${E.sections[last]}`); } });
    const dur = t.scenes.at(-1).end, min = Math.round(dur / 60), k2 = id === 'K2KBAT', n = k2 ? 0 : +id.slice(3), g = G[n], nq = E.scenes.filter((s) => /^q\d$/.test(s.id)).length;
    o.kind = 'long'; o.dur = mmss(dur); o.nq = nq;
    o.title = k2 ? 'Kertas 2 Sejarah SPM: Cara Menjawab Soalan KBAT | PESAT + 2 Contoh Lengkap' : `Sejarah Tingkatan 5 Bab ${n}: ${g[0]} | Video Penuh + ${nq} Kuiz${g[0].length > 34 ? '' : ' (KSSM/SPM)'}`;
    if (o.title.length > 100) throw new Error(`${id}: title ${o.title.length}`);
    const prod = PROD[Object.keys(PROD).find((k) => E.scenes.at(-2).lines.some((l) => (l.text || '').includes(PROD[k].split(' RM')[1])))] || PROD.y7;
    const body = k2 ? ['Anda sudah hafal fakta, tetapi markah Kertas 2 masih rendah? Selalunya masalahnya cara menjawab.', `Dalam ${min} minit: format kertas, pembahagian 150 minit, kata tugas, formula isi + huraian + contoh, PESAT untuk mencari idea, dan dua contoh jawapan KBAT 8 markah.`]
      : [g[1], `Belajar keseluruhan Bab ${n} Sejarah Tingkatan 5 (KSSM) dalam ${min} minit, mengikut susunan buku teks, serta ${nq} soalan kuiz.`];
    o.desc = [...body, `Bab:\n${ch.join('\n')}`, k2 ? 'Bahagian mana paling susah untuk anda? Tulis di komen 👇' : `Berapa markah kuiz anda? Tulis ?/${nq} di komen dan kongsikan dengan rakan sekelas 👇`, `Bantuan ulang kaji: ${prod}, ${PM}.`,
      `${k2 ? 'Rujukan: format Sejarah SPM Kertas 2 (1249/2). Pembahagian masa dan jawapan ialah cadangan Titik Sejarah.' : `Sumber fakta: Buku Teks Sejarah Tingkatan 5 KSSM, Bab ${n}. Watak dalam video ialah ilustrasi.`}\nTitik Sejarah – "Kenali sejarah, fahami masa kini."\nLike dan subscribe untuk bab seterusnya.`,
      k2 ? '#SejarahSPM #Kertas2 #KBAT #SPM2027 #TitikSejarah' : `#SejarahTingkatan5 #SejarahSPM #SPM2027 ${g[2]} #TitikSejarah`].join('\n\n');
    o.tags = k2 ? ['Kertas 2 Sejarah', 'KBAT Sejarah', 'cara menjawab KBAT', 'Sejarah SPM', 'SPM 2027', 'PESAT', 'esei Sejarah', 'Titik Sejarah'] : ['Sejarah Tingkatan 5', `Bab ${n} Sejarah Tingkatan 5`, ...g[3], 'KSSM Sejarah', 'SPM 2027', 'ulang kaji Sejarah', 'Titik Sejarah'];
    o.video = `output/${E.file}.mp4`; o.cover = `output/covers/${E.file}_thumbnail.jpg`; o.srt = `output/subtitles/${E.file}.srt`;
  }
  if ((o.desc.match(/#\S+/g) || []).length > 5) throw new Error(id + ' hashtags');
}
fs.writeFileSync('youtube/t5.json', JSON.stringify(OUT, null, 1));
const ask = process.argv.slice(2); for (const id of ask) { const o = OUT[id]; console.log(`## ${id} ${o.when} ${o.dur || ''}\n${o.title}\n${o.desc}\n[${o.tags.join(', ')}]\n`); }
console.log(Object.keys(OUT).length, 'items');
