# python3 engine/ytdoc.py <bab> [zernioId]: docs/BabN_YouTube_Penuh.md + title, description and tags as JSON
import json,sys,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
G={6:dict(f='Bab6_Ancaman_Komunis_dan_Darurat',d='2027-01-16',ds='16 Januari 2027',m=20,t='Ancaman Komunis dan Darurat 1948',
 h='Dua belas tahun Darurat. Sehingga $300 ribu dibelanjakan sehari. Tetapi senjata sahaja tidak cukup. Jadi, apakah yang akhirnya mengalahkan komunis?',
 b='kemasukan pengaruh komunis, penubuhan PKM, Sungai Siput, perisytiharan darurat, 9 langkah menangani ancaman komunis, Rundingan Baling, kesan zaman darurat',tag='#Darurat1948',
 tags=['Darurat 1948','Ancaman Komunis','Parti Komunis Malaya','Rancangan Briggs','Kampung Baru','Rundingan Baling','Perang Saraf','Sungai Siput']),
7:dict(f='Bab7_Usaha_ke_Arah_Kemerdekaan',d='2027-01-23',ds='23 Januari 2027',m=14,t='Usaha ke Arah Kemerdekaan',
 h='British meletakkan satu syarat sebelum memberikan kemerdekaan. Apakah syarat itu, dan bagaimana kita membuktikannya?',
 b='idea negara merdeka, Jawatankuasa Hubungan Antara Kaum (CLC), Sistem Ahli, Sistem Pendidikan Kebangsaan dan penubuhan parti politik',tag='#Kemerdekaan',
 tags=['Usaha ke Arah Kemerdekaan','Jawatankuasa Hubungan Antara Kaum','CLC','Sistem Ahli','Penyata Razak','Laporan Barnes','Laporan Fenn-Wu','Parti Perikatan']),
8:dict(f='Bab8_Pilihan_Raya',d='2027-01-30',ds='30 Januari 2027',m=11,t='Pilihan Raya',
 h='Seorang gadis menghulurkan gelang emasnya untuk rombongan ke London. Mengapakah pilihan raya begitu penting kepada rakyat Tanah Melayu?',
 b='perkembangan pilihan raya, proses Pilihan Raya Umum Pertama 1955, Majlis Perundangan Persekutuan dan peranan Kabinet pertama',tag='#PilihanRaya1955',
 tags=['Pilihan Raya','Pilihan Raya Umum Pertama 1955','George Town 1951','Parti Perikatan','Majlis Perundangan Persekutuan','Kabinet Pertama','Tunku Abdul Rahman']),
9:dict(f='Bab9_Perlembagaan_Persekutuan_1957',d='2027-02-06',ds='6 Februari 2027',m=14,t='Perlembagaan Persekutuan Tanah Melayu 1957',
 h='Lima orang pakar dari luar negara merangka Perlembagaan negara kita. Bagaimanakah ia akhirnya diterima semua pihak?',
 b='usaha rundingan kemerdekaan, Suruhanjaya Reid, langkah penggubalan Perlembagaan dan 5 inti pati Perjanjian Persekutuan Tanah Melayu 1957',tag='#Perlembagaan',
 tags=['Perlembagaan Persekutuan 1957','Suruhanjaya Reid','Rundingan London','Perkara 3','Perkara 152','Perkara 153','jus soli','Yang di-Pertuan Agong']),
10:dict(f='Bab10_Pemasyhuran_Kemerdekaan',d='2027-02-13',ds='13 Februari 2027',m=11,t='Pemasyhuran Kemerdekaan',
 h='Tengah malam di Padang Kelab Selangor, semua lampu dipadamkan. Beberapa minit kemudian, negara kita merdeka. Apakah yang sebenarnya berubah?',
 b='pengertian kemerdekaan, persediaan menyambut kemerdekaan, detik pemasyhuran, kesan pemasyhuran dan 5 aspek prinsip kedaulatan',tag='#Merdeka1957',
 tags=['Pemasyhuran Kemerdekaan','31 Ogos 1957','Stadium Merdeka','Merdeka','Tunku Abdul Rahman','Negaraku','kedaulatan negara'])}
n=int(sys.argv[1]); g=G[n]; F=g['f']+'_PENUH_16x9'; ch=open(f'output/{F}_chapters.txt').read().strip()
d=json.load(open(f'build/epB{n}v2/timeline.json'))['duration']
title=f"Sejarah Tingkatan 4 Bab {n}: {g['t']} | Video Penuh + 10 Kuiz ({'SPM' if n==9 else 'KSSM/SPM'})"; assert len(title)<=100,len(title)
desc=f"""{g['h']}

Belajar keseluruhan Bab {n} Sejarah Tingkatan 4 (KSSM) dalam {g['m']} minit: {g['b']}, serta 10 soalan kuiz.

Bab:
{ch}

Berapa markah kuiz anda? Tulis ?/10 di komen dan kongsikan dengan rakan sekelas 👇

Sumber fakta: Buku Teks Sejarah Tingkatan 4 KSSM, Bab {n}. Watak dalam video ialah ilustrasi.
Titik Sejarah – "Kenali sejarah, fahami masa kini."
Subscribe untuk lebih banyak ilmu sejarah.

#SejarahTingkatan4 #SPM #KSSM {g['tag']} #TitikSejarah"""
tags=['Sejarah Tingkatan 4',f'Bab {n} Sejarah Tingkatan 4',*g['tags'],'KSSM Sejarah','SPM Sejarah','ulang kaji Sejarah','Titik Sejarah']
z=sys.argv[2] if len(sys.argv)>2 else None
open(f'docs/Bab{n}_YouTube_Penuh.md','w').write(f"""# Bab {n} – Video penuh YouTube (Sabtu {g['ds']}, 10:00 pagi)

**Status:** {'dijadualkan, Zernio `'+z+'`' if z else 'belum dijadualkan'} (external_id yt-B{n})
**Fail:** `output/{F}.mp4` (2560×1440, 30 fps, {int(d//60)}:{int(d%60):02d})
**Thumbnail:** `output/covers/{F}_thumbnail.jpg`

**Tajuk:** {title}

**Penerangan:**

```
{desc}
```

**Tag:** {', '.join(tags)}
""")
print(json.dumps(dict(title=title,content=desc,tags=tags,scheduled_for=g['d']+'T02:00:00Z'),ensure_ascii=False))
