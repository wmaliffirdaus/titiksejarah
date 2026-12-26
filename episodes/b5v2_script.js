// Bab 5 full-chapter script, version 2 ("Dua tandatangan"). Facts: Buku Teks Sejarah Tingkatan 4 KSSM, ms. 124-137.
// On screen at each section start: "5.x + full title". Quiz scenes show "PUSINGAN n · SOALAN 1/2" (stored voice says satu/dua) plus the running score /10.
// [section, visual, lines]. A string = NEW narration. ['02', 'jk'] = stored narration of scene "jk" in epb5_02 (0 credits); a third item picks lines.
export const SCRIPT = [
  ['BUKA', 'Sultan dan dokumen; cop DIPAKSA; dua dokumen 1945 / 1948', [
    'Sultan Perak pernah menulis: "Saya telah menurunkan tandatangan oleh sebab saya **dipaksa**."',
    'Itu perjanjian **Malayan Union**. Tetapi pada **21 Januari 1948**, Raja-raja Melayu menandatangani satu perjanjian **baharu**.',
    'Apa yang berlaku di antara **dua tandatangan** itu? Dan siapakah yang **diketepikan**?',
    'Ini kisah **Persekutuan Tanah Melayu 1948**. Kira markah anda: ada **sepuluh soalan** kuiz sepanjang video ini!']],
  ['BUKA', 'Jalan 1946–1948 dilukis hentian demi hentian', [['01', 'garis-masa']]],

  ['5.1', 'Meja rundingan: 4 + 3 + 6 wakil, satu kerusi kosong', [['02', 'jk'],
    'Jawatankuasa ini bertugas dari awal **Ogos** hingga pertengahan **November 1946**.']],
  ['5.1', 'Lima cadangan ditulis satu demi satu pada dokumen di atas meja', [['02', 'cadangan']]],
  ['5.1', 'Peta negeri bercantum menjadi satu; bendera pusat dan negeri', [
    'Apa itu persekutuan? **Gabungan beberapa buah negeri** di bawah satu unit pentadbiran, dengan **kerajaan pusat** dan **kerajaan negeri**.']],
  ['5.1', 'Kamera beralih ke kerusi kosong dan orang di luar pintu', [['02', 'hook']]],
  ['5.1', 'Enam sepanduk pertubuhan naik di luar bangunan', [['02', 'putera'],
    'Turut bergabung: **GERAM** yang diketuai Aziz Ishak dan Abdul Samad Ismail, **Hizbul Muslimin** oleh Abu Bakar al-Baqir, dan **BATAS** oleh Musa Ahmad.']],
  ['5.1', 'Akhbar Suara Rakyat dicetak; peta cawangan PKMM; angka 53 000', [
    'Kenapa digelar **radikal**? Kerana mereka berani menentang British **secara terbuka**.',
    'Mereka melaungkan kemerdekaan sejak **penghujung tahun 1930-an**, mahu menyatukan seluruh Tanah Melayu, dan **enggan berkompromi** dengan penjajah.',
    'Mereka juga memperjuangkan **hak semua kaum** dan kebebasan bersuara. Ahmad Boestamam menerbitkan akhbar **Suara Rakyat**, dan ahli PKMM dianggarkan melebihi **53 ribu orang** pada Julai 1947.']],
  ['5.1', 'Barisan AMCJA tiba; dua barisan bercantum', [['02', 'amcja'],
    'Anggota AMCJA termasuk **PMFTU**, **MDU** yang dipengerusikan John Eber, dan **MIC** yang diketuai John Thivy. Bagi mereka, British **tunduk** kepada tuntutan UMNO.']],
  ['5.1', 'Dua kertas cadangan bercantum menjadi buku Perlembagaan Rakyat', [
    'Pada akhir **Mac 1947**, cadangan PUTERA dan AMCJA **digabungkan**.', ['02', 'rakyat', [0, 1]]]],
  ['5.1', 'Buku dibuka: lapan ikon lagi muncul pada dua muka surat', [
    'Kandungan lain: dewan perundangan yang **dipilih**, **kewarganegaraan yang sama** bagi semua yang bermastautin tetap dan taat setia, serta Raja-raja Melayu sebagai **Raja Berperlembagaan**.',
    'Agama Islam dan adat Melayu diketuai sepenuhnya oleh **orang Melayu**, dengan perhatian khas kepada kemajuan politik dan ekonomi mereka.',
    'Pertahanan dan hal ehwal luar menjadi tanggungjawab bersama **British**. Kewarganegaraannya dinamakan **Melayu**, dan benderanya berlatar **merah dan putih**.']],
  ['5.1', 'Cop DITOLAK; deretan kedai menutup pintu satu demi satu', [['02', 'rakyat', [2]],
    '**Hartal** ialah tindakan menutup kedai dan memberhentikan semua kegiatan ekonomi: protes **tanpa keganasan**. Seruan dibuat pada **20 September 1947**, dan hartal dilaksanakan di bandar utama dengan sokongan **Dewan Perniagaan Cina**.']],
  ['5.1', 'Kuiz 1 dan 2; papan markah /10', [['02', 'kuiz1'], ['02', 'kuiz2']]],

  ['5.2', 'Kembali ke dokumen Malayan Union yang dipangkah', [['03', 'hook', [1]]]],
  ['5.2', 'Faktor 1: lautan orang; dua Ahli Parlimen memerhati', [['03', 'rasmi'],
    'Gammans dan **Rees Williams** menyaksikan sendiri bantahan itu, lalu melaporkannya kepada **Parlimen British**. Mereka turut menyampaikan **surat Sultan Perak** yang kita dengar tadi!']],
  ['5.2', 'Faktor 2: perjumpaan di Kuala Kangsar; lima cadangan', [['03', 'cadangan'],
    'Dua lagi cadangan: Raja **berkuasa dalam perundangan**, dan perkataan **Negeri-negeri Melayu** mesti muncul dalam persekutuan yang baharu.']],
  ['5.2', "Peta: Pulau Pinang, Kuala Kangsar, King's House Kuala Lumpur", [
    "British membuka ruang rundingan. Pada **Mei 1946**, Gent bertemu wakil UMNO di **Pulau Pinang**. Pada **18 Julai 1946** di King's House, Kuala Lumpur, Dato' Onn Jaafar dan Raja-raja Melayu diberi peluang mengemukakan **cadangan balas**."]],
  ['5.2', 'Faktor 3: neraca keamanan dan pelaburan', [['03', 'sokongan'],
    'Pegawai seperti **Sir Ralph Hone** mencadangkan agar Raja-raja Melayu **dilibatkan** dalam pentadbiran berasaskan perlembagaan.']],
  ['5.2', 'Kuiz 3 dan 4; papan markah', [['03', 'kuiz1'], ['03', 'kuiz2']]],

  ['5.3', 'Skrin belah dua: Gabenor / Pesuruhjaya Tinggi', [['04', 'hook'],
    'Rangka perjanjian dibentangkan pada **20 November 1946**. Ada **empat ciri** utama.']],
  ['5.3', 'Ciri 1: peta 9 + 2 negeri menyala, Singapura terpisah; carta kuasa', [['04', 'pentadbiran'],
    'Pesuruhjaya Tinggi mempunyai **kuasa eksekutif**. Majlis Mesyuarat mempunyai ahli rasmi dan tidak rasmi, manakala ahli Majlis Perundangan terdiri daripada **pelbagai kaum**. Kerajaan Persekutuan pula mengurus hal **kewangan**.']],
  ['5.3', 'Ciri 2 dan 3: perjalanan satu rang undang-undang ke Majlis Raja-Raja', [['04', 'raja'],
    'Majlis Perundangan Persekutuan diketuai oleh **Pesuruhjaya Tinggi**. Bidang kuasanya: hal ehwal luar, ketenteraman awam, kehakiman, perdagangan, komunikasi dan percukaian.']],
  ['5.3', 'Ciri 4: pintu kewarganegaraan dengan dua laluan', [['04', 'warga', [0]],
    '**Rakyat Raja** ialah orang Melayu dan Orang Asli yang lahir dan tinggal di negeri Melayu yang mempunyai sultan. **Rakyat British** pula lahir di Melaka, Pulau Pinang atau tanah jajahan British yang lain.',
    'Bagi yang lahir di luar negeri, status **ayahnya** menjadi syarat.', ['04', 'warga', [1]], 'Pemohon juga mesti **tiada rekod jenayah**.']],
  ['5.3', 'Perbandingan penuh skrin Malayan Union / PTM 1948', [['04', 'banding']]],
  ['5.3', 'Kuiz 5 dan 6; papan markah', [['04', 'kuiz1'], ['04', 'kuiz2']]],

  ['5.4', 'Jalan bersambung dari 1948 ke 1957', [['05', 'hook']]],
  ['5.4', 'Sembilan takhta dalam Majlis Raja-Raja', [['05', 'raja-melayu', [0]],
    'Majlis ini dianggotai **sembilan orang Raja Melayu**, dan raja perlu dirujuk dalam perkara di bawah kuasa kerajaan Persekutuan.', ['05', 'raja-melayu', [1]]]],
  ['5.4', 'Pintu kewarganegaraan dibuka; meja CLC pelbagai kaum', [['05', 'warga-kaum', [0, 1]],
    'Kebanyakan cadangan CLC dimasukkan ke dalam usul perundangan yang **diluluskan** oleh Majlis Perundangan Persekutuan.', ['05', 'warga-kaum', [2]]]],
  ['5.4', 'Kuiz 7 dan 8; papan markah', [['05', 'kuiz1'], ['05', 'kuiz2']]],

  ['TUTUP', 'Dua dokumen dari babak pertama kembali; jawapan muncul di antaranya', [
    'Jadi, apa yang berlaku di antara dua tandatangan itu? **Bantahan**, **rundingan**, dan **hartal**.',
    'Tandatangan pertama dibuat kerana dipaksa. Perjanjian kedua lahir selepas **cadangan Raja-raja Melayu dan UMNO** didengari.', ['05', 'iktibar']]],
  ['TUTUP', 'Ulang kaji kilat: satu gambar ingatan bagi setiap subtopik', [['06', 's51'], ['06', 's52'], ['06', 's53'], ['06', 's54'], ['06', 'katakunci']]],
  ['TUTUP', 'Kuiz 9 dan 10; markah akhir /10', [['06', 'q1'], ['06', 'q2'],
    'Cukup sepuluh soalan! Tulis **markah anda** di komen, dan **kongsikan** video ini dengan rakan sekelas anda.']],
  ['TUTUP', 'Kad penutup jenama; petunjuk Bab 6', [
    'Persekutuan sudah terbentuk. Tetapi pada tahun yang sama, negara menghadapi satu ancaman, lalu **Darurat** diisytiharkan. Jumpa di **Bab 6**!']],
];
