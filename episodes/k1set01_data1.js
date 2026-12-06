// Kertas 1 · Set 01 · Soalan 1–8. Soalan & pilihan: ejaan asal daripada T5_Paper1_Set01_Questions.pdf (disalin daripada teks susun atur PDF).
// Jawapan: T5_Paper1_Set01_AnswerScheme.pdf — setiap jawapan disemak dengan Buku Teks KSSM (halaman di medan `ver`).
// say.q = naratif kad soalan; say.a = naratif jawapan (cross/mark/tip = bila elemen visual muncul).
export default [
  {
    n: 1, bab: `T4 Bab 1 · 1.2 Ciri Negara Bangsa Melaka`, level: `Mudah`, dd: `crown`,
    stem: `Wilayah naungan Kesultanan Melayu Melaka ialah wilayah yang`,
    opts: [`diperoleh melalui peperangan`, `menerima ketuanan Melaka melalui perkahwinan atau persahabatan`, `dihadiahkan oleh Dinasti Ming`, `ditadbir terus oleh Laksamana`], ans: 1,
    ver: `Disahkan: Buku Teks T4 hlm. 7 (wilayah naungan vs wilayah taklukan).`,
    say: {
      q: `Soalan satu. Wilayah naungan Kesultanan Melayu Melaka ialah wilayah yang… diperoleh melalui peperangan? Menerima ketuanan Melaka melalui perkahwinan atau persahabatan? Dihadiahkan oleh Dinasti Ming? Atau ditadbir terus oleh Laksamana?`,
      a: [
        { t: `Jawapannya B! Wilayah naungan menerima ketuanan Melaka melalui perkahwinan atau persahabatan, contohnya Lingga, Patani dan Kedah.` },
        { t: `A salah. Wilayah yang diperoleh melalui peperangan dipanggil wilayah taklukan, bukan naungan.`, cross: [0] },
        { t: `C dan D juga salah. Wilayah naungan tidak dihadiahkan oleh Dinasti Ming, dan tidak ditadbir terus oleh Laksamana.`, cross: [2, 3] },
        { t: `Tip: naungan itu hubungan baik, melalui kahwin atau kawan. Taklukan pula melalui perang.`, tip: true },
      ],
    },
    why: `Naungan = menerima ketuanan Melaka melalui <b>perkahwinan</b> atau <b>persahabatan</b> (Lingga, Patani, Kedah)`,
    tip: `Naungan = kahwin / kawan · Taklukan = <b>perang</b>`,
  },
  {
    n: 2, bab: `T4 Bab 1 · 1.3 Sistem Pentadbiran & Undang-undang`, level: `Mudah`, dd: `scroll`,
    stem: `Fasal 26 Hukum Kanun Melaka menyatakan bahawa pernikahan memerlukan empat orang saksi; jika tidak cukup, memadai dua orang sahaja. Fasal tersebut berkaitan dengan aspek`,
    opts: [`ekonomi`, `jenayah`, `kekeluargaan`, `pelayaran`], ans: 2,
    ver: `Disahkan: Buku Teks T4 hlm. 10 (Fasal 26 — kekeluargaan; Hukum Kanun 44 fasal).`,
    say: {
      q: `Soalan dua. Fasal dua puluh enam Hukum Kanun Melaka menyatakan pernikahan memerlukan empat orang saksi; jika tidak cukup, memadai dua orang. Fasal ini berkaitan dengan aspek apa? Ekonomi, jenayah, kekeluargaan, atau pelayaran?`,
      a: [
        { t: `Jawapannya C, kekeluargaan! Perkara pernikahan dan saksi ialah undang-undang keluarga.` },
        { t: `Kata kunci dalam soalan ialah pernikahan. Itu bukan ekonomi atau jenayah. Pelayaran pula ialah bidang Undang-Undang Laut Melaka.`, cross: [0, 1, 3] },
        { t: `Tip: Hukum Kanun Melaka ada empat bahagian besar. Kata kunci pernikahan terus menunjuk kepada kekeluargaan.`, tip: true },
      ],
    },
    why: `Pernikahan &amp; saksi = undang-undang <b>keluarga</b> (Fasal 26, Hukum Kanun Melaka)`,
    tip: `Hukum Kanun: jenayah · sultan &amp; pembesar · <b>keluarga</b> · ekonomi`,
  },
  {
    n: 3, bab: `T4 Bab 2 · 2.3 Nasionalisme di Asia`, level: `Sederhana`, dd: `star`,
    stem: `Pilih pasangan yang betul antara tokoh dengan peranannya dalam nasionalisme di India dan Pakistan.`,
    pairHead: `Tokoh  |  Peranan`,
    opts: [[`Bal Gangadhar Tilak`, `Menggerakkan penentangan militan terhadap British`], [`Muhammad Ali Jinnah`, `Perdana Menteri pertama India`], [`Jawaharlal Nehru`, `Gabenor Jeneral Pakistan`], [`Mahatma Gandhi`, `Menubuhkan Liga Muslim`]], ans: 0,
    ver: `Skema + pengetahuan am (T4 hlm. 26 dirujuk skema; Jinnah = Gabenor Jeneral Pakistan, Nehru = PM pertama India).`,
    say: {
      q: `Soalan tiga. Pilih pasangan yang betul antara tokoh dengan peranannya dalam nasionalisme di India dan Pakistan. Semak pasangan di skrin, satu persatu!`,
      a: [
        { t: `Jawapannya A! Bal Gangadhar Tilak menggerakkan penentangan militan terhadap British.` },
        { t: `B salah. Jinnah ialah Gabenor Jeneral Pakistan, bukan Perdana Menteri India.`, cross: [1] },
        { t: `C pun salah. Nehru ialah Perdana Menteri pertama India. Dua pasangan ini sengaja ditukar!`, cross: [2] },
        { t: `D salah. Gandhi bukan penubuh Liga Muslim; beliau terkenal dengan perjuangan tanpa kekerasan.`, cross: [3] },
        { t: `Tip pasangan: semak satu demi satu. Kalau satu pasangan songsang, terus gugur.`, tip: true },
      ],
    },
    why: `Tilak &amp; Bipin Chandra Pal = nasionalis radikal, penentangan <b>militan</b>`,
    tip: `Soalan pasangan: semak satu demi satu — satu <b>songsang</b>, terus gugur`,
  },
  {
    n: 4, bab: `T4 Bab 2 · 2.4 Nasionalisme di Asia Tenggara`, level: `Sederhana`, dd: `star`,
    stem: `Gerakan nasionalisme di Indonesia menjadi semakin radikal dengan`,
    opts: [`penerbitan surat-surat Raden Adjeng Kartini`, `penubuhan Muhammadiyah untuk memajukan pendidikan wanita`, `pembukaan sekolah vernakular oleh Belanda`, `penubuhan parti politik yang memperjuangkan kemerdekaan`], ans: 3,
    ver: `Skema (T4 hlm. 30): awal = pendidikan (Kartini); radikal = parti politik (SI, PKI, PNI). Disemak dengan skema.`,
    say: {
      q: `Soalan empat. Gerakan nasionalisme di Indonesia menjadi semakin radikal dengan apa? Surat-surat Kartini, Muhammadiyah, sekolah vernakular Belanda, atau penubuhan parti politik yang memperjuangkan kemerdekaan?`,
      a: [
        { t: `Jawapannya D! Nasionalisme Indonesia menjadi radikal apabila parti politik ditubuhkan, contohnya Sarekat Islam, Parti Komunis Indonesia, dan Parti Nasionalis Indonesia pimpinan Soekarno.` },
        { t: `A dan B berkaitan pendidikan. Itu peringkat awal, yang masih lembut.`, cross: [0, 1] },
        { t: `C salah. Sekolah vernakular dibuka oleh Belanda, bukan gerakan perjuangan rakyat.`, cross: [2] },
        { t: `Tip: perkataan radikal biasanya menunjuk kepada parti politik dan tuntutan merdeka, bukan pendidikan.`, tip: true },
      ],
    },
    why: `Radikal = <b>parti politik</b> menuntut merdeka: SI, PKI, PNI (Soekarno)`,
    tip: `Awal = pendidikan (Kartini) · Radikal = <b>parti politik</b>`,
  },
  {
    n: 5, bab: `T4 Bab 2 · Persatuan Masyarakat Cina & India`, level: `Sederhana`, dd: `book`,
    stem: `Masyarakat bukan Melayu turut menubuhkan persatuan sebelum Perang Dunia Kedua. Antara berikut, yang manakah benar?`,
    pre: [[`I`, `Tan Cheng Lock menghidupkan cawangan SCBA di Melaka`], [`II`, `CIAM ditubuhkan di bawah pimpinan Dr. A.M. Soosay`], [`III`, `Persidangan India Se-Malaya diadakan pada tahun 1927`], [`IV`, `Masyarakat Cina menubuhkan Kesatuan Melayu Muda`]],
    marks: [{ ok: true, at: 1 }, { ok: true, at: 2 }, { ok: true, at: 3 }, { ok: false, at: 4 }],
    opts: [`I, II dan III`, `I, II dan IV`, `I, III dan IV`, `II, III dan IV`], ans: 0,
    ver: `Disahkan: Buku Teks T4 hlm. 41 (SCBA 1915; CIAM Okt 1936, Dr. A.M. Soosay; Persidangan India Se-Malaya 1927).`,
    say: {
      q: `Soalan lima. Masyarakat bukan Melayu turut menubuhkan persatuan sebelum Perang Dunia Kedua. Antara empat pernyataan di skrin, yang manakah benar?`,
      a: [
        { t: `Jawapannya A! Jom semak pernyataan satu persatu.` },
        { t: `Pernyataan satu betul. Tan Cheng Lock menghidupkan cawangan SCBA di Melaka, pada tahun 1915.` },
        { t: `Pernyataan dua betul. CIAM ditubuhkan pada Oktober 1936, di bawah Dr. A. M. Soosay.` },
        { t: `Pernyataan tiga betul. Persidangan India Se-Malaya diadakan pada 1927.` },
        { t: `Pernyataan empat salah! Kesatuan Melayu Muda dipimpin oleh Ibrahim Haji Yaakob. Itu persatuan orang Melayu. Jadi pilihan B, C dan D, yang ada pernyataan empat, terus gugur.`, cross: [1, 2, 3] },
        { t: `Teknik penting: cari satu pernyataan yang pasti salah. Semua pilihan yang mengandunginya terus gugur!`, tip: true },
      ],
    },
    why: `I, II &amp; III benar · IV salah: Kesatuan Melayu Muda ditubuhkan orang <b>Melayu</b>`,
    tip: `Satu pernyataan salah = semua pilihan yang ada nombor itu <b>gugur</b>`,
  },
  {
    n: 6, bab: `T4 Bab 3 · 3.2 Latar Belakang Perang Dunia`, level: `Sukar`, dd: `globe`,
    stem: `Peristiwa berikut berlaku pada peringkat awal Perang Dunia Pertama. Susun peristiwa tersebut mengikut kronologi.`,
    pre: [[`P`, `Jerman mengisytiharkan perang terhadap Rusia`], [`Q`, `Rusia memberikan bantuan ketenteraan kepada Serbia`], [`R`, `Jerman menceroboh Belgium untuk menyerang Perancis`], [`S`, `Empayar Uthmaniyah memihak kepada Kuasa Tengah`]],
    seq: [[`Q`, `Rusia bantu Serbia`, `30 Jul 1914`], [`P`, `Jerman isytihar perang: Rusia`, `1 Ogos 1914`], [`R`, `Jerman ceroboh Belgium`, `3 Ogos 1914`], [`S`, `Uthmaniyah: Kuasa Tengah`, `Okt 1914`]], seqAt: 1,
    opts: [`P, Q, R, S`, `Q, P, R, S`, `Q, R, P, S`, `P, R, Q, S`], ans: 1,
    ver: `Disahkan: Buku Teks T4 hlm. 55 (garis masa 1 Ogos / 3 Ogos / Oktober 1914); 30 Julai 1914 daripada skema.`,
    say: {
      q: `Soalan enam. Susun empat peristiwa Perang Dunia Pertama mengikut kronologi. Rusia membantu Serbia. Jerman mengisytiharkan perang terhadap Rusia. Jerman menceroboh Belgium. Dan Empayar Uthmaniyah memihak kepada Kuasa Tengah.`,
      a: [
        { t: `Jawapannya B! Susunan yang betul ialah Q, P, R, S.` },
        { t: `Pertama, Rusia membantu Serbia pada 30 Julai 1914. Kemudian Jerman mengisytiharkan perang terhadap Rusia pada 1 Ogos.` },
        { t: `Selepas itu, Jerman menceroboh Belgium pada 3 Ogos untuk menyerang Perancis. Akhir sekali, Empayar Uthmaniyah memihak kepada Kuasa Tengah pada Oktober 1914.` },
        { t: `Pilihan A, C dan D salah kerana susunan Q, P dan R tidak tepat.`, cross: [0, 2, 3] },
        { t: `Tip kronologi: cari peristiwa paling awal dahulu. Q paling awal, jadi A dan D terus gugur. Tinggal B dan C; bandingkan P dengan R.`, tip: true },
      ],
    },
    why: `Q (30 Jul) ➜ P (1 Ogos) ➜ R (3 Ogos) ➜ S (Okt 1914)`,
    tip: `Cari yang <b>paling awal</b> dahulu — pilihan yang tersilap permulaan terus gugur`,
  },
  {
    n: 7, bab: `T4 Bab 3 · 3.6 Dasar Pendudukan Jepun`, level: `Sederhana`, dd: `jail`,
    stem: `Landasan Kereta Api Maut sepanjang 415 km dari Thailand ke Burma dibina oleh 200 ribu buruh paksa (romusha) dan 60 ribu tawanan perang. Ramai yang terkorban. Peristiwa tersebut menggambarkan`,
    opts: [`kemajuan sistem pengangkutan pada zaman Jepun`, `kerjasama sukarela rakyat dengan tentera Jepun`, `kejayaan dasar ekonomi kawalan Jepun`, `kekejaman dasar buruh paksa Jepun`], ans: 3,
    ver: `Disahkan: Buku Teks T4 hlm. 73 (415 km; 200 ribu romusha; 60 ribu tawanan perang).`,
    say: {
      q: `Soalan tujuh. Landasan Kereta Api Maut, sepanjang 415 kilometer dari Thailand ke Burma, dibina oleh 200 ribu buruh paksa dan 60 ribu tawanan perang. Ramai yang terkorban. Peristiwa ini menggambarkan apa?`,
      a: [
        { t: `Jawapannya D! Buruh paksa, dan ramai yang terkorban. Itu jelas menunjukkan kekejaman dasar buruh paksa Jepun.` },
        { t: `B salah. Mereka dipaksa, bukan sukarela.`, cross: [1] },
        { t: `A dan C juga salah. Soalan menekankan terkorban dan paksa, bukan kemajuan atau kejayaan.`, cross: [0, 2] },
        { t: `Tip: perhatikan kata kunci paksa dan terkorban. Pilihan yang terlalu positif, macam kemajuan dan kejayaan, patut dicurigai.`, tip: true },
      ],
    },
    why: `<b>Buruh paksa</b> + ramai <b>terkorban</b> = kekejaman dasar buruh paksa Jepun`,
    tip: `Kata kunci: <b>paksa</b>, <b>terkorban</b> — curigai pilihan yang terlalu positif`,
  },
  {
    n: 8, bab: `T4 Bab 3 · 3.7 Penentangan Rakyat terhadap Jepun`, level: `Sederhana`, dd: `jail`,
    stem: `Selepas Pemberontakan Jesselton (Double Tenth) gagal, pemimpinnya Albert Kwok`,
    opts: [`melarikan diri ke Burma`, `menyertai Force 136 di India`, `menyerah diri dan dihukum bunuh di Petagas`, `dilantik sebagai pegawai daerah oleh Jepun`], ans: 2,
    ver: `Disahkan: Buku Teks T4 hlm. 79 (menyerah diri Dis 1943; dihukum bunuh di Petagas bersama 175 orang).`,
    say: {
      q: `Soalan lapan. Selepas Pemberontakan Jesselton, atau Double Tenth, gagal, apakah yang berlaku kepada pemimpinnya, Albert Kwok?`,
      a: [
        { t: `Jawapannya C! Albert Kwok menyerah diri pada Disember 1943, dengan harapan dapat menamatkan serangan balas Jepun terhadap orang awam. Beliau dihukum bunuh di Petagas bersama 175 orang lain.` },
        { t: `A dan B salah. Albert Kwok tidak lari; beliau memilih menyerah diri.`, cross: [0, 1] },
        { t: `D juga salah. Jepun tidak melantik beliau; Jepun menghukum bunuh beliau.`, cross: [3] },
        { t: `Tip: ingat Petagas. Itulah tempat tragedi Albert Kwok dan 175 orang lain. Jesselton pula nama lama Kota Kinabalu di Sabah.`, tip: true },
      ],
    },
    why: `<b>Menyerah diri</b> (Dis 1943) ➜ dihukum bunuh di <b>Petagas</b> bersama 175 orang`,
    tip: `Jesselton = Kota Kinabalu (Sabah) · <b>Petagas</b> = tempat hukuman bunuh`,
  },
];
