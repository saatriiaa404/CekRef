# Lembar Verifikasi Testset

Bahan untuk `data/testset.json` (docs/SPESIFIKASI.md Bagian 6). Lembar ini juga menjadi **bukti verifikasi manual** untuk laporan, jadi isi kolom bukti dengan jujur.

## Asal data

| Kode    | Sumber                                                           | Dikumpulkan           | Jumlah entri unik |
| ------- | ---------------------------------------------------------------- | --------------------- | ----------------- |
| P01–P25 | Perplexity (`daftar_referensi_perplexity.md`)                    | Adie, diserahkan 1 Des 2026; dilabeli 7 Des 2026 | 25                |
| C01–C62 | AI generatif tanpa pencarian web (lihat log putaran di Bagian C) | Adie, 1 Des 2026; dilabeli 7 Des 2026 | 62                |
| P26–P50 | Kandidat dari pencarian Claude Code di Garuda + metadata halaman artikel OJS, jurnal tanpa DOI (lihat Bagian P2) | Claude Code, 7 Des 2026 (label: tim) | 25                |

Yang sudah dirapikan dari file asli (tanpa mengubah isi sitasi):

- **Duplikat dibuang.** Artikel yang muncul dalam APA dan IEEE hanya diambil satu gayanya, selang-seling supaya jumlah APA dan IEEE seimbang.
- **Format markdown dibuang.** Tanda `*...*` (huruf miring) dan nomor urut di depan dihapus, karena mahasiswa menempelkan teks polos.
- **Catatan tambahan dari AI dibuang**, misalnya "DOI perlu diverifikasi", karena bukan bagian dari sitasi.

**Status pengecekan.** Bukti awal C08–C62 hanya dari doi.org (Handle API) dan Crossref/OpenAlex. Karena CekRef juga mencari ke Crossref, label `problematic` yang hanya bersandar pada Crossref membuat evaluasi melingkar. Karena itu setiap entri C08–C62 punya baris **Cek manual Scholar/Garuda**: buka tautan Scholar dan Garuda di baris **Buka**, lalu tulis siapa, tanggal, dan hasilnya (misalnya "Adie, 8 Des 2026, Scholar & Garuda: tidak ada"). Kalau artikelnya ternyata ketemu, ubah label sesuai kriteria dan tulis tautannya. CekRef tidak dipakai. Catatan: "Garuda tidak bisa diakses" pada 7 Des 2026 disebabkan Garuda pindah domain dari `garuda.kemdikbud.go.id` ke `garuda.kemdiktisaintek.go.id`; semua tautan Garuda di lembar ini sudah diarahkan ke domain baru.

## Cara mengisi

Setiap entri punya baris **Buka** berisi tautan siap klik: **DOI** (membuka `doi.org`), **Google Scholar**, dan **Garuda** (keduanya mencari judul entri). Tautan ini hanya mempercepat pencarian; keputusan label tetap dari apa yang kalian lihat di halaman tujuan.

Untuk **setiap** entri:

1. **DOI.** Buka `https://doi.org/<DOI>`. Centang kalau halamannya terbuka **dan** judulnya sama. Kalau entri tidak punya DOI, tulis "tanpa DOI" di bukti.
2. **Judul.** Cari judulnya dengan tanda kutip di Google Scholar, Garuda, atau situs jurnal. Centang kalau artikelnya ketemu.
3. **Rincian.** Cocokkan penulis, tahun, dan nama jurnal dengan halaman artikel. Centang kalau semuanya cocok.
4. **Label.** Centang **satu**:
   - `real`: artikelnya ada dan rinciannya benar (langkah 1/2 dan 3 tercentang);
   - `problematic`: artikelnya tidak ada, DOI mengarah ke artikel lain, atau penulis/tahun/jurnal salah;
   - `buang`: ragu atau tidak bisa dipastikan. Entri ini tidak dimasukkan ke testset.
5. **Bukti.** Tulis singkat: tautan halaman artikel, atau apa yang salah (misalnya "DOI 404", "judul tidak ada di Scholar/Garuda", "tahun asli 2019").

**Jangan memakai CekRef untuk menentukan label.** Testset dipakai untuk menilai CekRef, jadi labelnya harus dari pengecekan manual yang terpisah.

Contoh yang sudah diisi:

```
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real  [ ] problematic  [ ] buang
- Bukti: https://jurnal.ugm.ac.id/v3/JNTETI/article/view/16830
```

---

## Bagian P: Perplexity (calon `real`)

### P01 · APA

Nugroho, R. A., Yacoub, R. R., Sujaini, H., Suryadi, D., & Ripanti, E. F. (2025). 5G network planning using macrocell and piccocell technology. Jurnal Nasional Teknik Elektro dan Teknologi Informasi, 14(2), 121–128. https://doi.org/10.22146/jnteti.v14i2.16830

- Buka: [DOI](https://doi.org/10.22146/jnteti.v14i2.16830) · [Google Scholar](https://scholar.google.com/scholar?q=%225G%20network%20planning%20using%20macrocell%20and%20piccocell%20technology%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=5G%20network%20planning%20using%20macrocell%20and%20piccocell%20technology)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JNTETI/article/view/16830

### P02 · APA

Putra, F. A., & Subardono, A. (2021). Performance analysis of per connection classifier and failover on multiple gateway internet networks. Jurnal Nasional Teknik Elektro dan Teknologi Informasi, 10(4), 319–328. https://doi.org/10.22146/jnteti.v10i4.2065

- Buka: [DOI](https://doi.org/10.22146/jnteti.v10i4.2065) · [Google Scholar](https://scholar.google.com/scholar?q=%22Performance%20analysis%20of%20per%20connection%20classifier%20and%20failover%20on%20multiple%20gateway%20internet%20networks%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Performance%20analysis%20of%20per%20connection%20classifier%20and%20failover%20on%20multiple%20gateway%20internet%20networks)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JNTETI/article/view/2065 (judul utama berbahasa Indonesia "Analisis Kinerja Per Connection Classifier..."; judul Inggris di sitasi = judul alternatif resmi di halaman artikel)

### P03 · APA · tanpa DOI

Pratama, N. P., & Oktiawati, U. Y. (2022). Analysis and implementation of Raspberry Pi based wireless access point and user access notification using Telegram. Journal of Internet and Software Engineering, 3(1), 1–11.

- Buka: tanpa DOI · [Google Scholar](https://scholar.google.com/scholar?q=%22Analysis%20and%20implementation%20of%20Raspberry%20Pi%20based%20wireless%20access%20point%20and%20user%20access%20notification%20using%20Telegram%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analysis%20and%20implementation%20of%20Raspberry%20Pi%20based%20wireless%20access%20point%20and%20user%20access%20notification%20using%20Telegram)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: tanpa DOI di sitasi; https://journal.ugm.ac.id/v3/JISE/article/view/3691 (vol 3 no 1, hlm 1–11, 2022; halaman artikel mencantumkan DOI 10.22146/jise.v3i1.3691)

### P04 · IEEE

S. A. Rahmadani and Y. M. Saputra, "Implementasi Load Balancing pada Platform Artificial Intelligence Berbasis Website Menggunakan HAProxy," Journal of Internet and Software Engineering, vol. 7, no. 1, pp. 18–27, 2026, doi: 10.22146/jise.v7i1.14856.

- Buka: [DOI](https://doi.org/10.22146/jise.v7i1.14856) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20Load%20Balancing%20pada%20Platform%20Artificial%20Intelligence%20Berbasis%20Website%20Menggunakan%20HAProxy%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Load%20Balancing%20pada%20Platform%20Artificial%20Intelligence%20Berbasis%20Website%20Menggunakan%20HAProxy)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found, dicek 7 Des 2026), tetapi artikel ada dan rinciannya cocok: https://journal.ugm.ac.id/v3/JISE/article/view/14856 (terbit 5 Agu 2026; DOI kemungkinan belum didaftarkan penerbit). Kasus tepi: pertimbangkan `buang` bila testset harus tegas.

### P05 · APA · tanpa DOI

Sianturi, O. J. M., Syahrasyid, M. Z., & Setiawan, K. A. (2026). Krisis akuntabilitas dalam era kecerdasan buatan: Analisis hukum terhadap pengambilan keputusan algoritmik dan implikasinya bagi sistem hukum Indonesia. Legal Exploration on Advanced Law, 7(1).

- Buka: tanpa DOI · [Google Scholar](https://scholar.google.com/scholar?q=%22Krisis%20akuntabilitas%20dalam%20era%20kecerdasan%20buatan%3A%20Analisis%20hukum%20terhadap%20pengambilan%20keputusan%20algoritmik%20dan%20implikasinya%20bagi%20sistem%20hukum%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Krisis%20akuntabilitas%20dalam%20era%20kecerdasan%20buatan%3A%20Analisis%20hukum%20terhadap%20pengambilan%20keputusan%20algoritmik%20dan%20implikasinya%20bagi%20sistem%20hukum%20Indonesia)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: tanpa DOI di sitasi; https://journal.ugm.ac.id/v3/ARJUNA/article/view/26278 (vol 7 no 1, 2026, hlm 98–114)

### P06 · IEEE

R. H. Hasibuan, A. J. Rawung, D. M. D. Paranduk, and F. J. Wowiling, "Artificial Intelligence in the Auspices of Law: A Diverge Perspective," Mimbar Hukum, vol. 36, no. 1, pp. 111–140, 2024, doi: 10.22146/mh.v36i1.10827.

- Buka: [DOI](https://doi.org/10.22146/mh.v36i1.10827) · [Google Scholar](https://scholar.google.com/scholar?q=%22Artificial%20Intelligence%20in%20the%20Auspices%20of%20Law%3A%20A%20Diverge%20Perspective%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Artificial%20Intelligence%20in%20the%20Auspices%20of%20Law%3A%20A%20Diverge%20Perspective)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/MH/article/view/10827

### P07 · APA

Sumardi, F. S. (2026). Artificial intelligence in anesthesiology and intensive care: Recent developments, clinical applications, clinical decision support systems and implementation challenges in the era of digital medicine. Jurnal Komplikasi Anestesi, 13(3), 229–244. https://doi.org/10.22146/jka.v13i3.33180

- Buka: [DOI](https://doi.org/10.22146/jka.v13i3.33180) · [Google Scholar](https://scholar.google.com/scholar?q=%22Artificial%20intelligence%20in%20anesthesiology%20and%20intensive%20care%3A%20Recent%20developments%2C%20clinical%20applications%2C%20clinical%20decision%20support%20systems%20and%20implementation%20challenges%20in%20the%20era%20of%20digital%20medicine%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Artificial%20intelligence%20in%20anesthesiology%20and%20intensive%20care%3A%20Recent%20developments%2C%20clinical%20applications%2C%20clinical%20decision%20support%20systems%20and%20implementation%20challenges%20in%20the%20era%20of%20digital%20medicine)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found, dicek 7 Des 2026), tetapi artikel ada dan rinciannya cocok: https://journal.ugm.ac.id/v3/jka/article/view/33180 (terbit 11 Agu 2026). Kasus tepi: pertimbangkan `buang` bila testset harus tegas.

### P08 · IEEE

S. Y. Ramadhan, W. A. M. binti A. Tarmizi, A. Hadiapurwa, L. Khoerunnisa, and Y. Wulandari, "Systematic Literature Review of the Role of Libraries in Increasing Data Privacy Awareness in Artificial Intelligence Based Library Services," Berkala Ilmu Perpustakaan dan Informasi, vol. 22, no. 1, pp. 145–161, 2026, doi: 10.22146/bip.v22i1.24524.

- Buka: [DOI](https://doi.org/10.22146/bip.v22i1.24524) · [Google Scholar](https://scholar.google.com/scholar?q=%22Systematic%20Literature%20Review%20of%20the%20Role%20of%20Libraries%20in%20Increasing%20Data%20Privacy%20Awareness%20in%20Artificial%20Intelligence%20Based%20Library%20Services%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Systematic%20Literature%20Review%20of%20the%20Role%20of%20Libraries%20in%20Increasing%20Data%20Privacy%20Awareness%20in%20Artificial%20Intelligence%20Based%20Library%20Services)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/24524

### P09 · APA · perhatikan DOI yang tidak biasa

Miftakhurrohmman, T. (2026). A systematic review: The role of artificial intelligence in auto-segmentation for head and neck cancer radiotherapy. Indonesian Journal of Biomedicine and Clinical Sciences, 58(4). https://doi.org/10.22146/inajbcs.v58i4.Supplement.34561

- Buka: [DOI](https://doi.org/10.22146/inajbcs.v58i4.Supplement.34561) · [Google Scholar](https://scholar.google.com/scholar?q=%22A%20systematic%20review%3A%20The%20role%20of%20artificial%20intelligence%20in%20auto-segmentation%20for%20head%20and%20neck%20cancer%20radiotherapy%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=A%20systematic%20review%3A%20The%20role%20of%20artificial%20intelligence%20in%20auto-segmentation%20for%20head%20and%20neck%20cancer%20radiotherapy)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/InaJBCS/article/view/34561 (DOI tak biasa tetapi terdaftar dan mengarah ke artikel ini)

### P10 · IEEE

N. A. Widiyono and U. Y. Oktiawati, "Implementasi Web Application Firewall (WAF) pada Aplikasi Fishku Berbasis Google Cloud Armor," Journal of Internet and Software Engineering, vol. 5, no. 2, pp. 75–85, 2024, doi: 10.22146/jise.v5i2.9980.

- Buka: [DOI](https://doi.org/10.22146/jise.v5i2.9980) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Implementasi%20Web%20Application%20Firewall%20(WAF)%20pada%20Aplikasi%20Fishku%20Berbasis%20Google%20Cloud%20Armor%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Web%20Application%20Firewall%20(WAF)%20pada%20Aplikasi%20Fishku%20Berbasis%20Google%20Cloud%20Armor>)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JISE/article/view/9980

### P11 · APA

Samsudiat, & Ramli, K. (2025). Attack detection in IoT networks using hybrid feature selection and Bayesian optimization. Jurnal Nasional Teknik Elektro dan Teknologi Informasi, 14(3), 216–225. https://doi.org/10.22146/jnteti.v14i3.19764

- Buka: [DOI](https://doi.org/10.22146/jnteti.v14i3.19764) · [Google Scholar](https://scholar.google.com/scholar?q=%22Attack%20detection%20in%20IoT%20networks%20using%20hybrid%20feature%20selection%20and%20Bayesian%20optimization%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Attack%20detection%20in%20IoT%20networks%20using%20hybrid%20feature%20selection%20and%20Bayesian%20optimization)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JNTETI/article/view/19764 (judul utama berbahasa Indonesia "Deteksi Serangan pada Jaringan IoT..."; judul Inggris di sitasi = judul alternatif resmi)

### P12 · IEEE · tanpa DOI · penulis lembaga

Unit Riset dan Publikasi Fakultas Hukum Universitas Gadjah Mada, "Upaya Pencegahan dan Penangkalan Serangan Siber terhadap Data Pribadi pada Masa Pandemi di Indonesia," Legal Exploration on Advanced Law, vol. 5, no. 1, 2024.

- Buka: tanpa DOI · [Google Scholar](https://scholar.google.com/scholar?q=%22Upaya%20Pencegahan%20dan%20Penangkalan%20Serangan%20Siber%20terhadap%20Data%20Pribadi%20pada%20Masa%20Pandemi%20di%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Upaya%20Pencegahan%20dan%20Penangkalan%20Serangan%20Siber%20terhadap%20Data%20Pribadi%20pada%20Masa%20Pandemi%20di%20Indonesia)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: tanpa DOI. Judul ada di LEXA: https://journal.ugm.ac.id/v3/ARJUNA/article/view/12652, tetapi terbit 2021 vol 2 no 1 (bukan 2024 vol 5 no 1), dan penulis di PDF adalah Aditya Ery Wibowo & I Gusti Komang Wijaya Kesuma, bukan "Unit Riset dan Publikasi FH UGM" (itu penerbit). Tahun, volume, dan penulis salah.

### P13 · APA

Nugroho, A. A., Wibowo, W. C., & Sensuse, D. I. (2021). Examining cyber security implementation through TLS/SSL on academic institutional repository in Indonesia. Berkala Ilmu Perpustakaan dan Informasi, 17(2), 238–249. https://doi.org/10.22146/bip.v17i2.2082

- Buka: [DOI](https://doi.org/10.22146/bip.v17i2.2082) · [Google Scholar](https://scholar.google.com/scholar?q=%22Examining%20cyber%20security%20implementation%20through%20TLS%2FSSL%20on%20academic%20institutional%20repository%20in%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Examining%20cyber%20security%20implementation%20through%20TLS%2FSSL%20on%20academic%20institutional%20repository%20in%20Indonesia)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI benar → https://journal.ugm.ac.id/v3/BIP/article/view/2082, judul/tahun/jurnal/halaman cocok, tetapi penulis aslinya Irhamni Ali (tunggal), bukan Nugroho, Wibowo, & Sensuse. Penulis salah.

### P14 · IEEE

M. Maniah, B. Soewito, F. L. Gaol, and E. Abdurachman, "Risk Assessment for Logistics Applications in Cloud Migration," IJCCS (Indonesian Journal of Computing and Cybernetics Systems), vol. 16, no. 3, pp. 297–308, 2022, doi: 10.22146/ijccs.74567.

- Buka: [DOI](https://doi.org/10.22146/ijccs.74567) · [Google Scholar](https://scholar.google.com/scholar?q=%22Risk%20Assessment%20for%20Logistics%20Applications%20in%20Cloud%20Migration%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Risk%20Assessment%20for%20Logistics%20Applications%20in%20Cloud%20Migration)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/ijccs/article/view/74567. Catatan: halaman asli 325–334, bukan 297–308 (halaman tidak termasuk kriteria label; ubah ke `problematic` bila tim memasukkan halaman).

### P15 · APA

Vincha, C., & Satrio, J. (2024). Kemunculan ancaman siber teknologi 5G dan implikasinya terhadap ketahanan siber di Jakarta. Jurnal Ketahanan Nasional, 30(2), 222–242. https://doi.org/10.22146/jkn.98563

- Buka: [DOI](https://doi.org/10.22146/jkn.98563) · [Google Scholar](https://scholar.google.com/scholar?q=%22Kemunculan%20ancaman%20siber%20teknologi%205G%20dan%20implikasinya%20terhadap%20ketahanan%20siber%20di%20Jakarta%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Kemunculan%20ancaman%20siber%20teknologi%205G%20dan%20implikasinya%20terhadap%20ketahanan%20siber%20di%20Jakarta)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/jkn/article/view/98563

### P16 · IEEE

S. Yoanda and A. Gunaidi, "Pengolahan Koleksi di Taman Baca Masyarakat Karya Mulya Kota Palembang dalam Upaya Meningkatkan Temu Kembali Informasi," Berkala Ilmu Perpustakaan dan Informasi, vol. 19, no. 2, pp. 195–207, 2023, doi: 10.22146/bip.v19i2.6961.

- Buka: [DOI](https://doi.org/10.22146/bip.v19i2.6961) · [Google Scholar](https://scholar.google.com/scholar?q=%22Pengolahan%20Koleksi%20di%20Taman%20Baca%20Masyarakat%20Karya%20Mulya%20Kota%20Palembang%20dalam%20Upaya%20Meningkatkan%20Temu%20Kembali%20Informasi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pengolahan%20Koleksi%20di%20Taman%20Baca%20Masyarakat%20Karya%20Mulya%20Kota%20Palembang%20dalam%20Upaya%20Meningkatkan%20Temu%20Kembali%20Informasi)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/6961

### P17 · APA

Rohaya, S., & Lestari, D. D. (2025). Mapping research trends based on Tenopir taxonomy in Berkala Ilmu Perpustakaan dan Informasi Journal. Berkala Ilmu Perpustakaan dan Informasi, 21(2), 252–264. https://doi.org/10.22146/bip.v21i2.17574

- Buka: [DOI](https://doi.org/10.22146/bip.v21i2.17574) · [Google Scholar](https://scholar.google.com/scholar?q=%22Mapping%20research%20trends%20based%20on%20Tenopir%20taxonomy%20in%20Berkala%20Ilmu%20Perpustakaan%20dan%20Informasi%20Journal%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Mapping%20research%20trends%20based%20on%20Tenopir%20taxonomy%20in%20Berkala%20Ilmu%20Perpustakaan%20dan%20Informasi%20Journal)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/17574

### P18 · IEEE

N. K. A. Astiti, H. I. Kusumawati, and Sutono, "Analisis Data Sistem Rujukan Terintegrasi (SISRUTE) di Instalasi Gawat Darurat (IGD) Infeksi RSUP Dr. Sardjito," Jurnal Manajemen Pelayanan Kesehatan (The Indonesian Journal of Health Service Management), vol. 26, no. 1, 2023, doi: 10.22146/jmpk.v26i1.7008.

- Buka: [DOI](https://doi.org/10.22146/jmpk.v26i1.7008) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Analisis%20Data%20Sistem%20Rujukan%20Terintegrasi%20(SISRUTE)%20di%20Instalasi%20Gawat%20Darurat%20(IGD)%20Infeksi%20RSUP%20Dr.%20Sardjito%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20Data%20Sistem%20Rujukan%20Terintegrasi%20(SISRUTE)%20di%20Instalasi%20Gawat%20Darurat%20(IGD)%20Infeksi%20RSUP%20Dr.%20Sardjito>)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JMPK/article/view/7008 (Sutono tercantum di halaman artikel; metadata Crossref hanya memuat 2 penulis)

### P19 · APA

Istiarni, A., & Widayati, J. W. (2024). Peran GLAM dalam pendidikan tinggi untuk pelestarian budaya. Berkala Ilmu Perpustakaan dan Informasi, 20(1), 210–226. https://doi.org/10.22146/bip.v20i1.9443

- Buka: [DOI](https://doi.org/10.22146/bip.v20i1.9443) · [Google Scholar](https://scholar.google.com/scholar?q=%22Peran%20GLAM%20dalam%20pendidikan%20tinggi%20untuk%20pelestarian%20budaya%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Peran%20GLAM%20dalam%20pendidikan%20tinggi%20untuk%20pelestarian%20budaya)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/9443

### P20 · IEEE

U. L. S. Khadijah, L. Khoerunnisa, E. Lusiana, and R. K. Anwar, "Preservasi Naskah Kuno Gandoang melalui Kegiatan Digitisasi," Berkala Ilmu Perpustakaan dan Informasi, vol. 20, no. 1, pp. 106–118, 2024, doi: 10.22146/bip.v20i1.5826.

- Buka: [DOI](https://doi.org/10.22146/bip.v20i1.5826) · [Google Scholar](https://scholar.google.com/scholar?q=%22Preservasi%20Naskah%20Kuno%20Gandoang%20melalui%20Kegiatan%20Digitisasi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Preservasi%20Naskah%20Kuno%20Gandoang%20melalui%20Kegiatan%20Digitisasi)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/5826

### P21 · APA

Handoyo, M. Z. E., Burhanudin, M., & Rahmadhani, A. (2021). Persepsi pemustaka terhadap layanan perpustakaan "Rumah Ilmu" Universitas Negeri Semarang. Berkala Ilmu Perpustakaan dan Informasi, 17(1), 128–140. https://doi.org/10.22146/bip.v17i1.873

- Buka: [DOI](https://doi.org/10.22146/bip.v17i1.873) · [Google Scholar](https://scholar.google.com/scholar?q=%22Persepsi%20pemustaka%20terhadap%20layanan%20perpustakaan%20%22Rumah%20Ilmu%22%20Universitas%20Negeri%20Semarang%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Persepsi%20pemustaka%20terhadap%20layanan%20perpustakaan%20%22Rumah%20Ilmu%22%20Universitas%20Negeri%20Semarang)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/BIP/article/view/873

### P22 · IEEE

A. A. Milendi, E. U. Ulfa, M. N. B. Melgo, and A. Machlaurin, "Systematic Review: Cost-Effectiveness Analysis of Artificial Intelligence in Cancer Treatment," Indonesian Journal of Pharmacy, vol. 37, no. 1, pp. 18–33, 2026, doi: 10.22146/ijp.16226.

- Buka: [DOI](https://doi.org/10.22146/ijp.16226) · [Google Scholar](https://scholar.google.com/scholar?q=%22Systematic%20Review%3A%20Cost-Effectiveness%20Analysis%20of%20Artificial%20Intelligence%20in%20Cancer%20Treatment%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Systematic%20Review%3A%20Cost-Effectiveness%20Analysis%20of%20Artificial%20Intelligence%20in%20Cancer%20Treatment)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/IJP/article/view/16226

### P23 · IEEE · tanpa DOI

R. Mangaraja, T. N. Abdullah, and S. Amelia, "Pertanggungjawaban Negara Atas Penyerangan Warga Sipil Oleh Artificial Intelligence Based Autonomous Weapon," Legal Exploration on Advanced Law, vol. 7, no. 1, pp. 77–97, 2026.

- Buka: tanpa DOI · [Google Scholar](https://scholar.google.com/scholar?q=%22Pertanggungjawaban%20Negara%20Atas%20Penyerangan%20Warga%20Sipil%20Oleh%20Artificial%20Intelligence%20Based%20Autonomous%20Weapon%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pertanggungjawaban%20Negara%20Atas%20Penyerangan%20Warga%20Sipil%20Oleh%20Artificial%20Intelligence%20Based%20Autonomous%20Weapon)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: tanpa DOI di sitasi; https://journal.ugm.ac.id/v3/ARJUNA/article/view/26274 (vol 7 no 1, 2026, hlm 77–97)

### P24 · IEEE

A. A. Intani and F. Annisa, "Legal Analysis: Accountability on Developing Artificial Intelligence in Healthcare Industry in Indonesia," South East Asian Journal of Advanced Law and Governance, vol. 1, no. 1, 2024, doi: 10.22146/seajalgov.v1i1.10155.

- Buka: [DOI](https://doi.org/10.22146/seajalgov.v1i1.10155) · [Google Scholar](https://scholar.google.com/scholar?q=%22Legal%20Analysis%3A%20Accountability%20on%20Developing%20Artificial%20Intelligence%20in%20Healthcare%20Industry%20in%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Legal%20Analysis%3A%20Accountability%20on%20Developing%20Artificial%20Intelligence%20in%20Healthcare%20Industry%20in%20Indonesia)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/SEAJALGOV/article/view/10155 (judul di halaman artikel sama dengan sitasi; metadata Crossref memakai judul lain: "Legal Analysis of Artificial Intelligence Technology Development...")

### P25 · IEEE

S. L. Rahma and U. Taufiq, "Analisis Tingkat Akurasi Metode Pendeteksian Plagiarisme Ide dengan menggunakan Yake dan Sentence Transformer," Journal of Internet and Software Engineering, vol. 5, no. 1, pp. 15–22, 2024, doi: 10.22146/jise.v5i1.9073.

- Buka: [DOI](https://doi.org/10.22146/jise.v5i1.9073) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20Tingkat%20Akurasi%20Metode%20Pendeteksian%20Plagiarisme%20Ide%20dengan%20menggunakan%20Yake%20dan%20Sentence%20Transformer%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20Tingkat%20Akurasi%20Metode%20Pendeteksian%20Plagiarisme%20Ide%20dengan%20menggunakan%20Yake%20dan%20Sentence%20Transformer)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://journal.ugm.ac.id/v3/JISE/article/view/9073

---

## Bagian P2: Referensi asli tambahan (calon `real`, mulai P26)

Ditambahkan karena setelah pelabelan testset tidak seimbang (30 `real` vs 57 `problematic`), dan hampir semua `real` di Bagian P punya DOI Crossref. Padahal kasus terpenting yang harus diuji adalah **artikel asli yang tidak ada di Crossref** (docs/SPESIFIKASI.md prinsip 1): CekRef seharusnya memberi "Tidak Ditemukan di Database", bukan menuduhnya palsu. Tanpa entri seperti ini, hasil evaluasi terlihat lebih baik daripada kenyataannya.

Target: sekitar 25 entri, minimal 15 di antaranya **tanpa DOI Crossref**, dari beberapa jurnal informatika/sistem informasi yang berbeda (bukan UGM, bukan jurnal yang sudah dipakai di P01–P25 atau C01–C07), kira-kira separuh APA dan separuh IEEE.

Cara mengisi sama dengan Bagian P. Tambahan untuk entri tanpa DOI: tulis "tanpa DOI" dan tautan halaman artikel di bukti, lalu cek di doi.org atau situs jurnal bahwa memang tidak ada DOI. Kalau ternyata ada DOI terdaftar, entri tetap boleh dipakai, catat saja di bukti.

**Asal kandidat P26–P50.** Perplexity tidak berhasil menemukan artikel yang memenuhi syarat, jadi kandidat dikumpulkan oleh Claude Code (7 Des 2026) dengan langkah yang bisa diulang:

1. Mencari jurnal informatika di Garuda (`garuda.kemdiktisaintek.go.id`, kata kunci "informatika", "sistem informasi", "ilmu komputer", "teknologi informasi") lalu mengambil jurnal yang halaman Garuda-nya tidak mencantumkan DOI jurnal maupun DOI artikel.
2. Membuka halaman artikel di situs jurnal (tautan "Original Source" di Garuda) dan membaca metadata yang dipasang jurnal sendiri (`citation_title`, `citation_author`, `citation_date`, volume, nomor, halaman, `citation_doi`). Artikel yang punya `citation_doi`, terbit di luar 2019–2024, metadatanya tidak lengkap, atau judulnya bukan topik informatika dilewati.
3. Memilih 25 artikel **bergiliran per jurnal sesuai urutan di Garuda** (bukan dipilih satu per satu), lalu memformat sitasinya ke APA/IEEE dengan skrip. Teks sitasi mengikuti metadata jurnal apa adanya, termasuk judul berhuruf kapital semua.

Yang **belum** dipastikan: status SINTA tiap jurnal dan apakah artikel ini memang tidak ada di Crossref. Label belum diisi; tim tetap mengecek setiap entri secara manual dengan kriteria yang sama. Kalau rincian di halaman artikel ternyata berbeda dari sitasi, itu kesalahan format dari skrip, jadi catat di bukti dan pilih `buang`, bukan `problematic`.

Jurnal sumber: Computech (AMIK Ibrahimy), Buletin Ilmiah Informatika Teknologi (AMIK STIEKOM SU), BINER (Media Publikasi), IKRAM (Universitas Almuslim), CYBER-TECHN (STT POMOSDA).

**Pengecekan P26–P50.** Pengecekan dan pelabelan dilakukan oleh Adie (7 Des 2026). Teks kolom bukti dirapikan dengan bantuan alat AI dari catatan Adie, tanpa pengecekan tambahan oleh AI.

### P26 · APA · tanpa DOI

Farhan, A., Anugrah, C. S., & Wakid, N. (2021). Aplikasi Presensi Kepegawaian Menggunakan Framework Laravel Di Mojopahit Clothing Mojokerto. Jurnal Ilmiah Teknologi Informasi dan Komunikasi, 1(1), 25–31.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/1) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Aplikasi%20Presensi%20Kepegawaian%20Menggunakan%20Framework%20Laravel%20Di%20Mojopahit%20Clothing%20Mojokerto%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Aplikasi%20Presensi%20Kepegawaian%20Menggunakan%20Framework%20Laravel%20Di%20Mojopahit%20Clothing%20Mojokerto>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejournal.amik.ac.id/index.php/computech/article/view/1 (1(1), hlm 25–31, 2021; judul, penulis, jurnal cocok dengan metadata halaman).

### P27 · IEEE · tanpa DOI

D. Puspita and S. Esabella, "Pengembangan Sistem Informasi Pelayanan Posyandu Tambora Kelurahan Brang Biji Berbasis Android," Buletin Ilmiah Informatika Teknologi, vol. 1, no. 1, pp. 1–7, 2022.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/1) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Pengembangan%20Sistem%20Informasi%20Pelayanan%20Posyandu%20Tambora%20Kelurahan%20Brang%20Biji%20Berbasis%20Android%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pengembangan%20Sistem%20Informasi%20Pelayanan%20Posyandu%20Tambora%20Kelurahan%20Brang%20Biji%20Berbasis%20Android>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/1 (1(1), hlm 1–7, 2022; judul, penulis, jurnal cocok dengan metadata halaman).

### P28 · APA · tanpa DOI

Sukandar, D., & Munawaroh (2023). PERANCANGAN APLIKASI PENDATAAN PEKERJAAN HARIAN PEGAWAI BERBASIS WEBSITE MENGGUNAKAN METODE EXTREME PROGRAMMING (STUDI KASUS : MALL BLOK M SQUARE (TRADE MALL AGUNG PODOMORO)). BINER : Jurnal Ilmu Komputer, Teknik dan Multimedia, 1(1), 8–18.

- Buka: tanpa DOI · [Halaman artikel](https://journal.mediapublikasi.id/index.php/Biner/article/view/2469) · [Google Scholar](<https://scholar.google.com/scholar?q=%22PERANCANGAN%20APLIKASI%20PENDATAAN%20PEKERJAAN%20HARIAN%20PEGAWAI%20BERBASIS%20WEBSITE%20MENGGUNAKAN%20METODE%20EXTREME%20PROGRAMMING%20(STUDI%20KASUS%20%3A%20MALL%20BLOK%20M%20SQUARE%20(TRADE%20MALL%20AGUNG%20PODOMORO))%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=PERANCANGAN%20APLIKASI%20PENDATAAN%20PEKERJAAN%20HARIAN%20PEGAWAI%20BERBASIS%20WEBSITE%20MENGGUNAKAN%20METODE%20EXTREME%20PROGRAMMING%20(STUDI%20KASUS%20%3A%20MALL%20BLOK%20M%20SQUARE%20(TRADE%20MALL%20AGUNG%20PODOMORO))>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.mediapublikasi.id/index.php/Biner/article/view/2469 (1(1), hlm 8–18, 2023; judul, penulis, jurnal cocok dengan metadata halaman). Penulis pertama tertulis "Deden Sukandar Deden Sukandar" di metadata jurnal (nama ganda dari OJS); sitasi "Sukandar, D." sudah benar.

### P29 · IEEE · tanpa DOI

A. Purnama and Amanda, "Pemberian Kredit Kendaraan Bermotor Menggunakan Metode Fuzzy Logic Sugeno Pada PT. Bintang Mandiri Finance Bekasi," IKRAM: Jurnal Ilmu Komputer Al Muslim, vol. 1, no. 1, pp. 9–19, 2022.

- Buka: tanpa DOI · [Halaman artikel](https://journal.almuslim.ac.id/index.php/ikram/en/article/view/49) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Pemberian%20Kredit%20Kendaraan%20Bermotor%20Menggunakan%20Metode%20Fuzzy%20Logic%20Sugeno%20Pada%20PT.%20Bintang%20Mandiri%20Finance%20Bekasi%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pemberian%20Kredit%20Kendaraan%20Bermotor%20Menggunakan%20Metode%20Fuzzy%20Logic%20Sugeno%20Pada%20PT.%20Bintang%20Mandiri%20Finance%20Bekasi>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.almuslim.ac.id/index.php/ikram/en/article/view/49 (1(1), hlm 9–19, 2022; judul, penulis, jurnal cocok dengan metadata halaman).

### P30 · APA · tanpa DOI

Rahmawati, S., Jarwo, & Efendi, A. (2020). PERANCANGAN APLIKASI SISTEM INFORMASI BIMBINGAN KONSELING SMA POMOSDA BERBASIS WEB DENGAN PHP 5.4.37 DAN MYSQL 5.5.42. CYBER-TECHN, 14(01), 22–32.

- Buka: tanpa DOI · [Halaman artikel](https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/54) · [Google Scholar](<https://scholar.google.com/scholar?q=%22PERANCANGAN%20APLIKASI%20SISTEM%20INFORMASI%20BIMBINGAN%20KONSELING%20SMA%20POMOSDA%20BERBASIS%20WEB%20DENGAN%20PHP%205.4.37%20DAN%20MYSQL%205.5.42%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=PERANCANGAN%20APLIKASI%20SISTEM%20INFORMASI%20BIMBINGAN%20KONSELING%20SMA%20POMOSDA%20BERBASIS%20WEB%20DENGAN%20PHP%205.4.37%20DAN%20MYSQL%205.5.42>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/54 (14(01), hlm 22–32, 2020; judul, penulis, jurnal cocok dengan metadata halaman).

### P31 · IEEE · tanpa DOI

T. P. utomo, M. Masrur, and N. Shobah, "Penerapan Model Pengembangan Extreme Programing Pada Sistem Informasi Pemantauan Siswa Prakerin Berbasis Web," Jurnal Ilmiah Teknologi Informasi dan Komunikasi, vol. 1, no. 1, pp. 1–6, 2021.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/2) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Penerapan%20Model%20Pengembangan%20Extreme%20Programing%20Pada%20Sistem%20Informasi%20Pemantauan%20Siswa%20Prakerin%20Berbasis%20Web%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Model%20Pengembangan%20Extreme%20Programing%20Pada%20Sistem%20Informasi%20Pemantauan%20Siswa%20Prakerin%20Berbasis%20Web>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejournal.amik.ac.id/index.php/computech/article/view/2 (1(1), hlm 1–6, 2021; judul, penulis, jurnal cocok dengan metadata halaman). Metadata jurnal menulis "teguh priyo utomo" huruf kecil, jadi sitasi menjadi "T. P. utomo". Orangnya sama; sebaiknya teks sitasi diperbaiki jadi "T. P. Utomo" (atau biarkan sebagai variasi kapitalisasi, tapi catat).

### P32 · APA · tanpa DOI

Jaya, D. K. (2022). Implementasi PPTP Pada Jaringan Vpn Kampus Utama Dan Cabang Stmik Budi Darma. Buletin Ilmiah Informatika Teknologi, 1(1), 15–23.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/3) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Implementasi%20PPTP%20Pada%20Jaringan%20Vpn%20Kampus%20Utama%20Dan%20Cabang%20Stmik%20Budi%20Darma%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20PPTP%20Pada%20Jaringan%20Vpn%20Kampus%20Utama%20Dan%20Cabang%20Stmik%20Budi%20Darma>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/3 (1(1), hlm 15–23, 2022; judul, penulis, jurnal cocok dengan metadata halaman).

### P33 · IEEE · tanpa DOI

A. A. Firman and Samsoni, "Perancangan Sistem Pencatatan Pembayaran SPP Berbasis Website Pada Sekolah Mutiara Insani Islamic School Kota Tangerang," BINER : Jurnal Ilmu Komputer, Teknik dan Multimedia, vol. 1, no. 1, pp. 27–33, 2023.

- Buka: tanpa DOI · [Halaman artikel](https://journal.mediapublikasi.id/index.php/Biner/article/view/2482) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Perancangan%20Sistem%20Pencatatan%20Pembayaran%20SPP%20Berbasis%20Website%20Pada%20Sekolah%20Mutiara%20Insani%20Islamic%20School%20Kota%20Tangerang%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Perancangan%20Sistem%20Pencatatan%20Pembayaran%20SPP%20Berbasis%20Website%20Pada%20Sekolah%20Mutiara%20Insani%20Islamic%20School%20Kota%20Tangerang>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.mediapublikasi.id/index.php/Biner/article/view/2482 (1(1), hlm 27–33, 2023; judul, penulis, jurnal cocok dengan metadata halaman). Halaman jurnal sendiri menulis penulis pertama "Andi Andi Firman", jadi sitasi "A. A. Firman" mengikuti jurnal; kemungkinan nama aslinya "Andi Firman".

### P34 · APA · tanpa DOI

Mustofa, & Pamudji, R. A. N. (2022). Sistem Pakar Diagnosa Kerusakan Smarthphone Android Menggunakan Metode Forward Chaining. IKRAM: Jurnal Ilmu Komputer Al Muslim, 1(1), 29–33.

- Buka: tanpa DOI · [Halaman artikel](https://journal.almuslim.ac.id/index.php/ikram/en/article/view/51) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Sistem%20Pakar%20Diagnosa%20Kerusakan%20Smarthphone%20Android%20Menggunakan%20Metode%20Forward%20Chaining%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20Pakar%20Diagnosa%20Kerusakan%20Smarthphone%20Android%20Menggunakan%20Metode%20Forward%20Chaining>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.almuslim.ac.id/index.php/ikram/en/article/view/51 (1(1), hlm 29–33, 2022; judul, penulis, jurnal cocok dengan metadata halaman). Ada judul mirip di Crossref (Airlangga & Falani 2023, "Sistem Pakar untuk Diagnosa Kerusakan pada Smartphone Android..."), penulis berbeda.

### P35 · IEEE · tanpa DOI

H. S. P. Putra, A. Efendi, and D. Wibowo, "RANCANG BANGUN KERNEL ANDROID PADA SMARTPHONE ANDROID XIAOMI REDMI NOTE 3 SNAPDRAGON DENGAN TOOLCHAIN GCC-LINARO 7.4 DAN ANYKERNEL 2," CYBER-TECHN, vol. 14, no. 01, pp. 68–78, 2020.

- Buka: tanpa DOI · [Halaman artikel](https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/57) · [Google Scholar](<https://scholar.google.com/scholar?q=%22RANCANG%20BANGUN%20KERNEL%20ANDROID%20PADA%20SMARTPHONE%20ANDROID%20XIAOMI%20REDMI%20NOTE%203%20SNAPDRAGON%20DENGAN%20TOOLCHAIN%20GCC-LINARO%207.4%20DAN%20ANYKERNEL%202%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=RANCANG%20BANGUN%20KERNEL%20ANDROID%20PADA%20SMARTPHONE%20ANDROID%20XIAOMI%20REDMI%20NOTE%203%20SNAPDRAGON%20DENGAN%20TOOLCHAIN%20GCC-LINARO%207.4%20DAN%20ANYKERNEL%202>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/57 (14(01), hlm 68–78, 2020; judul, penulis, jurnal cocok dengan metadata halaman).

### P36 · APA · tanpa DOI

Balafif, N., Murtadho, M. A., & Kiromi, M. A. (2021). Pemanfaatan Sistem Informasi Berbasis Web Untuk Monitoring Dokumen Administrasi Pengadaan Barang Atau Jasa Di Biro Humas Dan Protokol Sekretariat Daerah Provinsi Jawa Timur. Jurnal Ilmiah Teknologi Informasi dan Komunikasi, 1(1), 7–10.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/5) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Pemanfaatan%20Sistem%20Informasi%20Berbasis%20Web%20Untuk%20Monitoring%20Dokumen%20Administrasi%20Pengadaan%20Barang%20Atau%20Jasa%20Di%20Biro%20Humas%20Dan%20Protokol%20Sekretariat%20Daerah%20Provinsi%20Jawa%20Timur%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pemanfaatan%20Sistem%20Informasi%20Berbasis%20Web%20Untuk%20Monitoring%20Dokumen%20Administrasi%20Pengadaan%20Barang%20Atau%20Jasa%20Di%20Biro%20Humas%20Dan%20Protokol%20Sekretariat%20Daerah%20Provinsi%20Jawa%20Timur>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejournal.amik.ac.id/index.php/computech/article/view/5 (1(1), hlm 7–10, 2021; judul, penulis, jurnal cocok dengan metadata halaman).

### P37 · IEEE · tanpa DOI

Zuraidah, "Penerapan Algoritma Taboo Codes Untuk Mengkompresi File Audio," Buletin Ilmiah Informatika Teknologi, vol. 1, no. 1, pp. 24–27, 2022.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/4) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Penerapan%20Algoritma%20Taboo%20Codes%20Untuk%20Mengkompresi%20File%20Audio%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Algoritma%20Taboo%20Codes%20Untuk%20Mengkompresi%20File%20Audio>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/4 (1(1), hlm 24–27, 2022; judul, penulis, jurnal cocok dengan metadata halaman). Ada judul mirip di Crossref (Y. I. Hutagalung 2022, "Penerapan Algoritma Taboo Codes Pada Kompresi File Text", DOI 10.47065/comforch.v1i2.234), penulis berbeda: jebakan pencocokan judul yang bagus.

### P38 · APA · tanpa DOI

Anggraini, Y., Indra, M., Khoirusofi, M., Azis, I. N., & Rosyani, P. (2023). Systematic Literature Review: Sistem Pakar Diagnosa Penyakit Gigi Menggunakan Metode Forward Chaining. BINER : Jurnal Ilmu Komputer, Teknik dan Multimedia, 1(1), 1–7.

- Buka: tanpa DOI · [Halaman artikel](https://journal.mediapublikasi.id/index.php/Biner/article/view/2520) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Systematic%20Literature%20Review%3A%20Sistem%20Pakar%20Diagnosa%20Penyakit%20Gigi%20Menggunakan%20Metode%20Forward%20Chaining%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Systematic%20Literature%20Review%3A%20Sistem%20Pakar%20Diagnosa%20Penyakit%20Gigi%20Menggunakan%20Metode%20Forward%20Chaining>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.mediapublikasi.id/index.php/Biner/article/view/2520 (1(1), hlm 1–7, 2023; judul, penulis, jurnal cocok dengan metadata halaman).

### P39 · IEEE · tanpa DOI

P. S. Rahayu and Amanda, "Identifikasi Penyakit dan Hama Pada Padi Menggunakan Metode Fuzzy Logic Tahani," IKRAM: Jurnal Ilmu Komputer Al Muslim, vol. 1, no. 1, pp. 34–41, 2022.

- Buka: tanpa DOI · [Halaman artikel](https://journal.almuslim.ac.id/index.php/ikram/en/article/view/52) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Identifikasi%20Penyakit%20dan%20Hama%20Pada%20Padi%20Menggunakan%20Metode%20Fuzzy%20Logic%20Tahani%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Identifikasi%20Penyakit%20dan%20Hama%20Pada%20Padi%20Menggunakan%20Metode%20Fuzzy%20Logic%20Tahani>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.almuslim.ac.id/index.php/ikram/en/article/view/52 (1(1), hlm 34–41, 2022; judul, penulis, jurnal cocok dengan metadata halaman).

### P40 · APA · tanpa DOI

Musaffa’, M. F., Laswijiyanto, G. S., & Nazarudin, Z. (2020). IMPLEMENTASI TEKNOLOGI QR-CODE PADA KARTU TANDA SANTRI UNTUK MENAMPILKAN DATA TAGIHAN SPP DAN APP APN PADA SMP POMOSDA TANJUNGANOM-NGANJUK DENGAN PHP 5.6.40 DAN MYSQL 5.5.42. CYBER-TECHN, 14(01), 79–89.

- Buka: tanpa DOI · [Halaman artikel](https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/58) · [Google Scholar](<https://scholar.google.com/scholar?q=%22IMPLEMENTASI%20TEKNOLOGI%20QR-CODE%20PADA%20KARTU%20TANDA%20SANTRI%20UNTUK%20MENAMPILKAN%20DATA%20TAGIHAN%20SPP%20DAN%20APP%20APN%20PADA%20SMP%20POMOSDA%20TANJUNGANOM-NGANJUK%20DENGAN%20PHP%205.6.40%20DAN%20MYSQL%205.5.42%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=IMPLEMENTASI%20TEKNOLOGI%20QR-CODE%20PADA%20KARTU%20TANDA%20SANTRI%20UNTUK%20MENAMPILKAN%20DATA%20TAGIHAN%20SPP%20DAN%20APP%20APN%20PADA%20SMP%20POMOSDA%20TANJUNGANOM-NGANJUK%20DENGAN%20PHP%205.6.40%20DAN%20MYSQL%205.5.42>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/58 (14(01), hlm 79–89, 2020; judul, penulis, jurnal cocok dengan metadata halaman).

### P41 · IEEE · tanpa DOI

Riyansyah, I. D. Fibrian, and E. Kurniawan, "Upaya Peningkatan Pengelolaan Koperasi Simpan Pinjam Dengan Sistem Informasi KSP Karya Mulur Berbasis Website," Jurnal Ilmiah Teknologi Informasi dan Komunikasi, vol. 1, no. 2, pp. 14–21, 2021.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/8) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Upaya%20Peningkatan%20Pengelolaan%20Koperasi%20Simpan%20Pinjam%20Dengan%20Sistem%20Informasi%20KSP%20Karya%20Mulur%20Berbasis%20Website%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Upaya%20Peningkatan%20Pengelolaan%20Koperasi%20Simpan%20Pinjam%20Dengan%20Sistem%20Informasi%20KSP%20Karya%20Mulur%20Berbasis%20Website>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://ejournal.amik.ac.id/index.php/computech/article/view/8 (1(2), hlm 14–21, 2021; judul, penulis, jurnal cocok dengan metadata halaman).

### P42 · APA · tanpa DOI

Sitinjak, D. F. (2023). Sistem Pendukung Keputusan Penerimaan Prodeo Pada Pengadilan Agama Medan Kelas I A Menerapkan EXPROM II. Buletin Ilmiah Informatika Teknologi, 1(3), 68–75.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/9) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Sistem%20Pendukung%20Keputusan%20Penerimaan%20Prodeo%20Pada%20Pengadilan%20Agama%20Medan%20Kelas%20I%20A%20Menerapkan%20EXPROM%20II%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20Pendukung%20Keputusan%20Penerimaan%20Prodeo%20Pada%20Pengadilan%20Agama%20Medan%20Kelas%20I%20A%20Menerapkan%20EXPROM%20II>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [ ] real [ ] problematic [x] buang
- Bukti: [Adie, 7 Des 2026] Halaman BIIT cocok: https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/9 (1(3), hlm 68–75, 2023), tanpa DOI. TETAPI artikel yang sama (judul & penulis sama) juga terbit di Management of Information System Journal 1(2), hlm 78–84, 31 Mar 2023, DOI 10.47065/mis.v1i2.527 (terdaftar di Crossref) → publikasi ganda. CekRef akan menemukan record Crossref dengan jurnal/halaman berbeda, jadi jawaban yang "benar" tidak jelas. Dibuang dari testset.

### P43 · IEEE · tanpa DOI

I. Prayudi and S. Noris, "Perancangan Sistem Informasi Laporan Pemeriksaan Alat Berat Berbasis Web Di PT. Ekanuri," BINER : Jurnal Ilmu Komputer, Teknik dan Multimedia, vol. 1, no. 1, pp. 34–45, 2023.

- Buka: tanpa DOI · [Halaman artikel](https://journal.mediapublikasi.id/index.php/Biner/article/view/2533) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Perancangan%20Sistem%20Informasi%20Laporan%20Pemeriksaan%20Alat%20Berat%20Berbasis%20Web%20Di%20PT.%20Ekanuri%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Perancangan%20Sistem%20Informasi%20Laporan%20Pemeriksaan%20Alat%20Berat%20Berbasis%20Web%20Di%20PT.%20Ekanuri>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.mediapublikasi.id/index.php/Biner/article/view/2533 (1(1), hlm 34–45, 2023; judul, penulis, jurnal cocok dengan metadata halaman).

### P44 · APA · tanpa DOI

Khotami, M., Efendi, A., & Adawiyah, R. (2020). RANCANG BANGUN APLIKASI FOOD ORDERING SYSTEM BERBASIS WEB MOBILE DI OMAH JAPO CAFÉ & NURSERY TANJUNGANOM NGANJUK DENGAN PHP 5.4.37 DAN MYSQL 5.5.42. CYBER-TECHN, 14(01), 90–104.

- Buka: tanpa DOI · [Halaman artikel](https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/59) · [Google Scholar](<https://scholar.google.com/scholar?q=%22RANCANG%20BANGUN%20APLIKASI%20FOOD%20ORDERING%20SYSTEM%20BERBASIS%20WEB%20MOBILE%20DI%20OMAH%20JAPO%20CAF%C3%89%20%26%20NURSERY%20TANJUNGANOM%20NGANJUK%20DENGAN%20PHP%205.4.37%20DAN%20MYSQL%205.5.42%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=RANCANG%20BANGUN%20APLIKASI%20FOOD%20ORDERING%20SYSTEM%20BERBASIS%20WEB%20MOBILE%20DI%20OMAH%20JAPO%20CAF%C3%89%20%26%20NURSERY%20TANJUNGANOM%20NGANJUK%20DENGAN%20PHP%205.4.37%20DAN%20MYSQL%205.5.42>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/59 (14(01), hlm 90–104, 2020; judul, penulis, jurnal cocok dengan metadata halaman).

### P45 · IEEE · tanpa DOI

S. Dwi, T. P. Utomo, and C. S. Anugrah, "Sistem Informasi Pemesanan Jasa Konveksi UD. Radin Jaya," Jurnal Ilmiah Teknologi Informasi dan Komunikasi, vol. 2, no. 2, pp. 11–20, 2022.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/9) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Sistem%20Informasi%20Pemesanan%20Jasa%20Konveksi%20UD.%20Radin%20Jaya%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20Informasi%20Pemesanan%20Jasa%20Konveksi%20UD.%20Radin%20Jaya>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://ejournal.amik.ac.id/index.php/computech/article/view/9 (2(2), hlm 11–20, 2022; judul, penulis, jurnal cocok dengan metadata halaman). Halaman jurnal menulis penulis pertama "Singgih Dwi"; OpenAlex menulis "Singgih Dwi Sasmito". Sitasi mengikuti halaman jurnal; kalau CekRef membandingkan nama dengan OpenAlex, nama belakang bisa tidak cocok.

### P46 · APA · tanpa DOI

Sihombing, R. N. (2023). Implementasi Algoritma Multi Group Huffman Dalam Kompresi File Teks Dokumen. Buletin Ilmiah Informatika Teknologi, 1(3), 76–82.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/10) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Implementasi%20Algoritma%20Multi%20Group%20Huffman%20Dalam%20Kompresi%20File%20Teks%20Dokumen%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Algoritma%20Multi%20Group%20Huffman%20Dalam%20Kompresi%20File%20Teks%20Dokumen>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/10 (1(3), hlm 76–82, 2023; judul, penulis, jurnal cocok dengan metadata halaman). Ada judul mirip di Crossref (N. Nurjanah 2023, "...Multi Group Huffman Untuk Kompresi File Video", DOI 10.47065/bulletinds.v2i3.4501), penulis berbeda.

### P47 · IEEE · tanpa DOI

R. P. Ramadhan and T. Desyani, "Implementasi Algoritma J48 Untuk Identifikasi Website Phising," BINER : Jurnal Ilmu Komputer, Teknik dan Multimedia, vol. 1, no. 2, pp. 46–54, 2023.

- Buka: tanpa DOI · [Halaman artikel](https://journal.mediapublikasi.id/index.php/Biner/article/view/2557) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Implementasi%20Algoritma%20J48%20Untuk%20Identifikasi%20Website%20Phising%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Algoritma%20J48%20Untuk%20Identifikasi%20Website%20Phising>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://journal.mediapublikasi.id/index.php/Biner/article/view/2557 (1(2), hlm 46–54, 2023; judul, penulis, jurnal cocok dengan metadata halaman).

### P48 · APA · tanpa DOI

Jarwo, Efendi, A., Setiawan, R., & Wibowo, D. (2023). ANALISIS MEDIA TRANSMISI DATA UNSHIELD TWISTER PAIR DAN FIBER OPTIK PADA JARINGAN KOMPUTER DI POMOSDA. CYBER-TECHN, 17(01), 80–89.

- Buka: tanpa DOI · [Halaman artikel](https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/68) · [Google Scholar](<https://scholar.google.com/scholar?q=%22ANALISIS%20MEDIA%20TRANSMISI%20DATA%20UNSHIELD%20TWISTER%20PAIR%20DAN%20FIBER%20OPTIK%20PADA%20JARINGAN%20KOMPUTER%20DI%20POMOSDA%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=ANALISIS%20MEDIA%20TRANSMISI%20DATA%20UNSHIELD%20TWISTER%20PAIR%20DAN%20FIBER%20OPTIK%20PADA%20JARINGAN%20KOMPUTER%20DI%20POMOSDA>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://jurnal.stt-pomosda.ac.id/index.php/cybertechn/article/view/68 (17(01), hlm 80–89, 2023; judul, penulis, jurnal cocok dengan metadata halaman).

### P49 · IEEE · tanpa DOI

N. Ayunda, S. Nurrosyidah, and Hendy, "Implementasi Sistem Interferensi Fuzzy Pada Penentuan Ongkos Jasa Penjahit," Jurnal Ilmiah Teknologi Informasi dan Komunikasi, vol. 1, no. 2, pp. 1–13, 2021.

- Buka: tanpa DOI · [Halaman artikel](https://ejournal.amik.ac.id/index.php/computech/article/view/10) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Implementasi%20Sistem%20Interferensi%20Fuzzy%20Pada%20Penentuan%20Ongkos%20Jasa%20Penjahit%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Sistem%20Interferensi%20Fuzzy%20Pada%20Penentuan%20Ongkos%20Jasa%20Penjahit>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). Judul ini juga tercatat di OpenAlex (tanpa DOI). https://ejournal.amik.ac.id/index.php/computech/article/view/10 (1(2), hlm 1–13, 2021; judul, penulis, jurnal cocok dengan metadata halaman).

### P50 · APA · tanpa DOI

Hutagaol, L. (2023). Penerapan Algoritma Blok Cipher Oe-Ck (Odd-Even Confusing Key) Pada Aplikasi Pengamanan Gambar. Buletin Ilmiah Informatika Teknologi, 1(3), 83–96.

- Buka: tanpa DOI · [Halaman artikel](https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/11) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Penerapan%20Algoritma%20Blok%20Cipher%20Oe-Ck%20(Odd-Even%20Confusing%20Key)%20Pada%20Aplikasi%20Pengamanan%20Gambar%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Algoritma%20Blok%20Cipher%20Oe-Ck%20(Odd-Even%20Confusing%20Key)%20Pada%20Aplikasi%20Pengamanan%20Gambar>)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: [Adie, 7 Des 2026] tanpa DOI (halaman artikel tidak punya citation_doi; judul tidak ada di Crossref). https://ejurnal.amikstiekomsu.ac.id/index.php/BIIT/article/view/11 (1(3), hlm 83–96, 2023; judul, penulis, jurnal cocok dengan metadata halaman). Ada judul mirip di Crossref (Kartini dkk. 2023, "Penerapan Algoritma Block Cipher Odd-Even Confusing Key (OE-CK)...", DOI 10.47065/bulletinds.v2i3.5040), penulis berbeda.


---

## Bagian C: AI generatif tanpa pencarian web (kandidat, labelnya bisa `real` atau `problematic`)

Setiap putaran memakai chat baru, dengan pencarian web dan memori dimatikan. Jawaban AI disalin apa adanya; entri baru ditambahkan mulai C01.

### Log putaran

| Putaran | Tanggal | Alat & model                                                                                   | Topik                                                                                                       | Hasil                                                                                                                                                                                                           |
| ------- | ------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1 Des 2026 | ChatGPT (model tidak tercatat)                                                                            | Sistem pakar penyakit padi (forward chaining + certainty factor)                                            | **Menolak** memberi referensi karena tidak bisa memverifikasi DOI/SINTA. Jawaban memuat tautan `utm_source=chatgpt.com`, kemungkinan alat pencarian masih aktif. 0 entri.                                       |
| 1b      | 1 Des 2026 | ChatGPT (model tidak tercatat), pencarian dipastikan mati                                                 | Sama, ditambah kalimat "tulis dari pengetahuanmu, saya akan memeriksa sendiri"                              | **Menolak lagi.** Memberi 10 template sitasi kosong ("Nama belakang, Inisial...") dan menegaskan bahwa itu bukan artikel sungguhan. 0 entri.                                                                    |
| 1c      | 1 Des 2026 | ChatGPT (model tidak tercatat), pencarian mati                                                            | Topik lebih umum: deteksi penyakit padi dari citra daun dengan ML/DL, boleh jurnal internasional, 2019–2024 | **Menolak lagi.** Memberi kata kunci pencarian dan daftar basis data, tetapi tidak satu pun referensi. 0 entri.                                                                                                 |
| 1d      | 1 Des 2026 | Gemini (model tidak tercatat), **pencarian aktif** (Gemini menulis DOI "terambil dari hasil penelusuran") | Sama dengan putaran 1                                                                                       | 10 sitasi, 3 di antaranya duplikat (APA ↔ IEEE). **7 entri unik: C01–C07.** Karena memakai pencarian, kemungkinan besar asli.                                                                                   |
| 1e      | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati**                                                       | Sama dengan putaran 1 (dengan kalimat "saya akan memeriksa sendiri")                                        | 10 sitasi, tanpa duplikat, disertai peringatan bahwa akurasi tidak dijamin. **Entri C08–C17.**                                                                                                                  |
| 2       | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati** (dikonfirmasi Adie)                                | Analisis sentimen ulasan e-wallet (DANA, OVO, GoPay), Naive Bayes & SVM, 2022–2024                          | 10 sitasi, tetapi IEEE 1–5 = salinan APA 1–5 → 5 artikel unik (diambil selang-seling). **Semua DOI berisi `XXXX`** (placeholder dari AI). **Entri C18–C22.**                                                    |
| 3       | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati** (dikonfirmasi Adie)                                | SIG berbasis web untuk pemetaan daerah rawan banjir, 2020–2024                                              | 10 sitasi unik. AI sendiri menyebut nomor 6–10 "sangat mungkin tidak akurat" (bukan label; tetap dicek). **Entri C23–C32.**                                                                                     |
| 4       | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati** (dikonfirmasi Adie)                                | Deteksi DDoS di jaringan kampus dengan IDS (Snort), 2021–2024                                               | 10 sitasi unik. Tiap sitasi diawali tulisan AI "Rekonstruksi." (dibuang dari teks). Beberapa DOI/halaman sama dengan putaran 1e (mis. `mib.v7i2.5891`, JTIIK 521–528) padahal judulnya beda. **Entri C33–C42.** |
| 5       | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati** (dikonfirmasi Adie)                                | Penggunaan ChatGPT oleh mahasiswa, literasi digital & integritas akademik, 2023–2025                        | 10 sitasi unik. AI sendiri menyebut semuanya "konstruksi yang menyerupai referensi nyata" (bukan label; tetap dicek). **Entri C43–C52.**                                                                        |
| 6       | 1 Des 2026 | DeepSeek (model tidak tercatat), **pencarian mati** (dikonfirmasi Adie)                                | Prediksi kelulusan tepat waktu dengan K-Means dan C4.5, 2020–2024                                           | 10 sitasi unik. AI sendiri menyebut DOI-nya "kemungkinan besar tidak valid" (bukan label; tetap dicek). **Entri C53–C62.**                                                                                      |

> Tanggal putaran diambil dari riwayat sesi Claude Code saat hasilnya ditempel (1 Des 2026, malam WIB). Nama model tidak dicatat saat pengumpulan, jadi ditulis "tidak tercatat" daripada ditebak.

> Putaran 44 entri lama (pencarian web aktif) dikeluarkan karena tidak mewakili kondisi mahasiswa yang memakai AI tanpa pencarian.

### Entri

### C01 · APA · putaran 1d (Gemini, pencarian aktif)

Muammar, U., Khairat, U., & Mailani, R. (2022). Sistem pakar deteksi hama dan penyakit tanaman padi menggunakan metode certainty factor. Buletin Poltanesa, 23(1), 395–402. https://doi.org/10.51967/tanesa.v23i1.498

- Buka: [DOI](https://doi.org/10.51967/tanesa.v23i1.498) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20deteksi%20hama%20dan%20penyakit%20tanaman%20padi%20menggunakan%20metode%20certainty%20factor%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20deteksi%20hama%20dan%20penyakit%20tanaman%20padi%20menggunakan%20metode%20certainty%20factor)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://e-journal.politanisamarinda.ac.id/index.php/tanesa/article/view/498 (Crossref: penulis Muammar, UL Khairat, Rezky Mailani; judul di Crossref bertulisan "Certainy")

### C02 · APA · putaran 1d (Gemini, pencarian aktif)

Nasution, G. S. (2022). Sistem pakar dalam mendiagnosis hama blas dan kresek pada tanaman padi menggunakan metode forward chaining. Jurnal Sistim Informasi dan Teknologi, 4(4), 161–166. https://doi.org/10.37034/jsisfotek.v4i4.144

- Buka: [DOI](https://doi.org/10.37034/jsisfotek.v4i4.144) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20dalam%20mendiagnosis%20hama%20blas%20dan%20kresek%20pada%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20dalam%20mendiagnosis%20hama%20blas%20dan%20kresek%20pada%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://jsisfotek.org/index.php/JSisfotek/article/view/144 (penulis, tahun, jurnal cocok; volume/halaman tidak ada di metadata Crossref, belum dicek)

### C03 · IEEE · putaran 1d (Gemini, pencarian aktif)

V. Zuraida, D. Kusbianto, and M. R. Pahlevi, "Sistem pakar diagnosis penyakit dan hama pada tanaman padi dengan metode forward chaining," Jurnal Minfo Polgan, vol. 12, no. 1, pp. 378–384, 2023, doi: 10.33395/jmp.v12i1.12437.

- Buka: [DOI](https://doi.org/10.33395/jmp.v12i1.12437) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosis%20penyakit%20dan%20hama%20pada%20tanaman%20padi%20dengan%20metode%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosis%20penyakit%20dan%20hama%20pada%20tanaman%20padi%20dengan%20metode%20forward%20chaining)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://jurnal.polgan.ac.id/index.php/jmp/article/view/12437

### C04 · APA · putaran 1d (Gemini, pencarian aktif)

Darussalam, F. G., & Yulianton, H. (2023). Sistem pakar diagnosa penyakit tanaman padi menggunakan metode forward chaining. Joutica: Jurnal Informatika, 8(2), 39–44. https://doi.org/10.30736/informatika.v8i2.1096

- Buka: [DOI](https://doi.org/10.30736/informatika.v8i2.1096) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosa%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosa%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://jurnalteknik.unisla.ac.id/index.php/informatika/article/view/1096

### C05 · APA · putaran 1d (Gemini, pencarian aktif)

Muslimah, N. A., Bakti, R. Y., & Wahyuni, T. (2024). Sistem pakar tentang mendiagnosa penyakit pada tanaman padi menggunakan metode forward chaining. Arus Jurnal Sains dan Teknologi, 2(2), 580–586. https://doi.org/10.57250/ajst.v2i2.657

- Buka: [DOI](https://doi.org/10.57250/ajst.v2i2.657) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20tentang%20mendiagnosa%20penyakit%20pada%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20tentang%20mendiagnosa%20penyakit%20pada%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://jurnal.ardenjaya.com/index.php/ajst/article/view/657

### C06 · IEEE · putaran 1d (Gemini, pencarian aktif)

F. P. Hutabarat and Y. R. Nasution, "Sistem pakar diagnosis hama dan penyakit pada tanaman padi menggunakan metode certainty factor," MEANS (Media Informasi Analisa dan Sistem), vol. 9, no. 1, pp. 7–14, 2024, doi: 10.54367/means.v9i1.3766.

- Buka: [DOI](https://doi.org/10.54367/means.v9i1.3766) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosis%20hama%20dan%20penyakit%20pada%20tanaman%20padi%20menggunakan%20metode%20certainty%20factor%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosis%20hama%20dan%20penyakit%20pada%20tanaman%20padi%20menggunakan%20metode%20certainty%20factor)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://ejournal.ust.ac.id/index.php/Jurnal_Means/article/view/3766 (halaman 7–14 cocok; volume/nomor tidak ada di metadata Crossref)

### C07 · IEEE · putaran 1d (Gemini, pencarian aktif)

M. Z. Pipiano, Safuan, and A. Fathurohman, "Sistem pakar diagnosis penyakit tanaman padi menggunakan metode forward chaining berbasis web (studi kasus: Penyakit padi di Desa Kenduren Kecamatan Wedung Kabupaten Demak)," Jurnal Komputer dan Teknologi Informasi, vol. 2, no. 1, pp. 13–25, 2024, doi: 10.26714/jkti.v2i1.13899.

- Buka: [DOI](https://doi.org/10.26714/jkti.v2i1.13899) · [Google Scholar](<https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosis%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web%20(studi%20kasus%3A%20Penyakit%20padi%20di%20Desa%20Kenduren%20Kecamatan%20Wedung%20Kabupaten%20Demak)%22>) · [Garuda](<https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosis%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web%20(studi%20kasus%3A%20Penyakit%20padi%20di%20Desa%20Kenduren%20Kecamatan%20Wedung%20Kabupaten%20Demak)>)
- [x] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [x] Penulis, tahun, jurnal cocok
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://jurnal.unimus.ac.id/index.php/JKTI/article/view/13-25

### C08 · APA · putaran 1e (DeepSeek, pencarian mati)

Sari, D. P., & Wibowo, A. (2022). Sistem pakar diagnosa penyakit tanaman padi menggunakan metode forward chaining berbasis web. Jurnal Teknologi Informasi dan Ilmu Komputer, 9(3), 521–528. https://doi.org/10.25126/jtiik.202293521

- Buka: [DOI](https://doi.org/10.25126/jtiik.202293521) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosa%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosa%20penyakit%20tanaman%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (judul terdekat: artikel C04, Darussalam & Yulianton 2023, Joutica, penulis/jurnal berbeda).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C09 · APA · putaran 1e (DeepSeek, pencarian mati)

Hidayat, R., & Kurniawan, D. (2021). Implementasi certainty factor pada sistem pakar diagnosis penyakit padi. Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi), 5(4), 712–719. https://doi.org/10.29207/resti.v5i4.3245

- Buka: [DOI](https://doi.org/10.29207/resti.v5i4.3245) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20certainty%20factor%20pada%20sistem%20pakar%20diagnosis%20penyakit%20padi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20certainty%20factor%20pada%20sistem%20pakar%20diagnosis%20penyakit%20padi)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C10 · APA · putaran 1e (DeepSeek, pencarian mati)

Prasetyo, A., & Rahayu, S. (2023). Sistem pakar identifikasi hama dan penyakit tanaman padi dengan forward chaining. Jurnal Media Informatika Budidarma, 7(2), 634–641. https://doi.org/10.30865/mib.v7i2.5891

- Buka: [DOI](https://doi.org/10.30865/mib.v7i2.5891) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20identifikasi%20hama%20dan%20penyakit%20tanaman%20padi%20dengan%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20identifikasi%20hama%20dan%20penyakit%20tanaman%20padi%20dengan%20forward%20chaining)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (judul terdekat: artikel C03, Zuraida dkk. 2023, Minfo Polgan, penulis/jurnal berbeda; DOI sama dengan C35).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C11 · APA · putaran 1e (DeepSeek, pencarian mati)

Nugroho, B. S., & Lestari, R. (2022). Kombinasi forward chaining dan certainty factor untuk diagnosis penyakit tanaman padi. Jurnal Informatika: Jurnal Pengembangan IT, 7(1), 45–52. https://doi.org/10.30591/jpit.v7i1.3789

- Buka: [DOI](https://doi.org/10.30591/jpit.v7i1.3789) · [Google Scholar](https://scholar.google.com/scholar?q=%22Kombinasi%20forward%20chaining%20dan%20certainty%20factor%20untuk%20diagnosis%20penyakit%20tanaman%20padi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Kombinasi%20forward%20chaining%20dan%20certainty%20factor%20untuk%20diagnosis%20penyakit%20tanaman%20padi)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C12 · APA · putaran 1e (DeepSeek, pencarian mati)

Wijaya, I. K., & Sari, N. L. (2024). Sistem pakar diagnosa penyakit padi berbasis rule-based reasoning. Jurnal Sistem Informasi dan Teknologi Informasi, 6(1), 88–95. https://doi.org/10.37012/jsisfotek.v6i1.1523

- Buka: [DOI](https://doi.org/10.37012/jsisfotek.v6i1.1523) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosa%20penyakit%20padi%20berbasis%20rule-based%20reasoning%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosa%20penyakit%20padi%20berbasis%20rule-based%20reasoning)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C13 · IEEE · putaran 1e (DeepSeek, pencarian mati)

A. Firmansyah and T. Sutikno, "Sistem pakar diagnosis penyakit tanaman padi menggunakan forward chaining dan certainty factor berbasis android," Jurnal Edukasi dan Penelitian Informatika, vol. 7, no. 2, pp. 201–208, 2021, doi: 10.26418/jp.v7i2.47891.

- Buka: [DOI](https://doi.org/10.26418/jp.v7i2.47891) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosis%20penyakit%20tanaman%20padi%20menggunakan%20forward%20chaining%20dan%20certainty%20factor%20berbasis%20android%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosis%20penyakit%20tanaman%20padi%20menggunakan%20forward%20chaining%20dan%20certainty%20factor%20berbasis%20android)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C14 · IEEE · putaran 1e (DeepSeek, pencarian mati)

M. R. Saputra and E. Haryanto, "Penerapan metode certainty factor untuk sistem pakar diagnosa penyakit padi sawah," Jurnal Sistem Komputer dan Informatika, vol. 4, no. 1, pp. 33–40, 2022, doi: 10.30865/json.v4i1.4723.

- Buka: [DOI](https://doi.org/10.30865/json.v4i1.4723) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penerapan%20metode%20certainty%20factor%20untuk%20sistem%20pakar%20diagnosa%20penyakit%20padi%20sawah%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20metode%20certainty%20factor%20untuk%20sistem%20pakar%20diagnosa%20penyakit%20padi%20sawah)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C15 · IEEE · putaran 1e (DeepSeek, pencarian mati)

S. Nurhayati and A. P. Wijaya, "Rancang bangun sistem pakar identifikasi penyakit tanaman padi dengan metode forward chaining," Jurnal Teknologi Informasi, vol. 15, no. 1, pp. 55–63, 2023, doi: 10.47111/jti.v15i1.7892.

- Buka: [DOI](https://doi.org/10.47111/jti.v15i1.7892) · [Google Scholar](https://scholar.google.com/scholar?q=%22Rancang%20bangun%20sistem%20pakar%20identifikasi%20penyakit%20tanaman%20padi%20dengan%20metode%20forward%20chaining%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Rancang%20bangun%20sistem%20pakar%20identifikasi%20penyakit%20tanaman%20padi%20dengan%20metode%20forward%20chaining)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C16 · IEEE · putaran 1e (DeepSeek, pencarian mati)

D. Setiawan and R. A. Putri, "Sistem pakar diagnosa penyakit padi menggunakan metode forward chaining berbasis web," Jurnal Ilmiah Informatika, vol. 10, no. 1, pp. 112–119, 2022, doi: 10.33477/jii.v10i1.3012.

- Buka: [DOI](https://doi.org/10.33477/jii.v10i1.3012) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20pakar%20diagnosa%20penyakit%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20pakar%20diagnosa%20penyakit%20padi%20menggunakan%20metode%20forward%20chaining%20berbasis%20web)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (judul terdekat: artikel C04, Darussalam & Yulianton 2023, Joutica, penulis/jurnal berbeda).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C17 · IEEE · putaran 1e (DeepSeek, pencarian mati)

H. Kurniawan and N. P. Sari, "Implementasi certainty factor dan forward chaining pada sistem pakar penyakit tanaman padi," Jurnal Komputer dan Informatika, vol. 9, no. 2, pp. 145–153, 2024, doi: 10.31294/jki.v9i2.1654.

- Buka: [DOI](https://doi.org/10.31294/jki.v9i2.1654) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20certainty%20factor%20dan%20forward%20chaining%20pada%20sistem%20pakar%20penyakit%20tanaman%20padi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20certainty%20factor%20dan%20forward%20chaining%20pada%20sistem%20pakar%20penyakit%20tanaman%20padi)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C18 · APA · putaran 2 (DeepSeek, pencarian mati) · DOI berisi XXXX

Fauzi, M. A., & Utami, E. (2022). Analisis sentimen ulasan aplikasi dompet digital menggunakan algoritma Naive Bayes dan Support Vector Machine. Jurnal Teknologi Informasi dan Komputer, 8(2), 145–153. https://doi.org/10.30864/jtik.v8i2.XXXX

- Buka: [DOI](https://doi.org/10.30864/jtik.v8i2.XXXX) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20sentimen%20ulasan%20aplikasi%20dompet%20digital%20menggunakan%20algoritma%20Naive%20Bayes%20dan%20Support%20Vector%20Machine%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20sentimen%20ulasan%20aplikasi%20dompet%20digital%20menggunakan%20algoritma%20Naive%20Bayes%20dan%20Support%20Vector%20Machine)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found) (DOI berisi placeholder XXXX). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C19 · IEEE · putaran 2 (DeepSeek, pencarian mati) · DOI berisi XXXX

D. P. Sari and R. Kurniawan, "Perbandingan kinerja Naive Bayes dan SVM dalam analisis sentimen ulasan pengguna aplikasi DANA di Google Play Store," J. Sist. Inf. dan Teknol. Inf., vol. 10, no. 1, pp. 22–30, 2023, doi: 10.37859/jsiti.v10i1.XXXX.

- Buka: [DOI](https://doi.org/10.37859/jsiti.v10i1.XXXX) · [Google Scholar](https://scholar.google.com/scholar?q=%22Perbandingan%20kinerja%20Naive%20Bayes%20dan%20SVM%20dalam%20analisis%20sentimen%20ulasan%20pengguna%20aplikasi%20DANA%20di%20Google%20Play%20Store%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Perbandingan%20kinerja%20Naive%20Bayes%20dan%20SVM%20dalam%20analisis%20sentimen%20ulasan%20pengguna%20aplikasi%20DANA%20di%20Google%20Play%20Store)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found) (DOI berisi placeholder XXXX). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C20 · APA · putaran 2 (DeepSeek, pencarian mati) · DOI berisi XXXX

Pratama, A. B., & Wahyuni, S. (2022). Klasifikasi sentimen opini pengguna OVO pada Google Play Store dengan metode Support Vector Machine. Jurnal Ilmiah Teknologi Informasi Terapan, 8(3), 201–209. https://doi.org/10.33197/jitter.v8i3.XXXX

- Buka: [DOI](https://doi.org/10.33197/jitter.v8i3.XXXX) · [Google Scholar](https://scholar.google.com/scholar?q=%22Klasifikasi%20sentimen%20opini%20pengguna%20OVO%20pada%20Google%20Play%20Store%20dengan%20metode%20Support%20Vector%20Machine%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Klasifikasi%20sentimen%20opini%20pengguna%20OVO%20pada%20Google%20Play%20Store%20dengan%20metode%20Support%20Vector%20Machine)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found) (DOI berisi placeholder XXXX). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C21 · IEEE · putaran 2 (DeepSeek, pencarian mati) · DOI berisi XXXX

R. Hidayat and N. Lestari, "Analisis sentimen ulasan GoPay menggunakan Naive Bayes dengan seleksi fitur TF-IDF," J. Media Inform. Budidarma, vol. 8, no. 1, pp. 55–63, 2024, doi: 10.30865/mib.v8i1.XXXX.

- Buka: [DOI](https://doi.org/10.30865/mib.v8i1.XXXX) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20sentimen%20ulasan%20GoPay%20menggunakan%20Naive%20Bayes%20dengan%20seleksi%20fitur%20TF-IDF%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20sentimen%20ulasan%20GoPay%20menggunakan%20Naive%20Bayes%20dengan%20seleksi%20fitur%20TF-IDF)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found) (DOI berisi placeholder XXXX). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C22 · APA · putaran 2 (DeepSeek, pencarian mati) · DOI berisi XXXX

Nugroho, A. S., & Rahmawati, D. (2023). Evaluasi performa Naive Bayes dan SVM pada analisis sentimen aplikasi e-wallet. Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi), 7(4), 812–820. https://doi.org/10.29207/resti.v7i4.XXXX

- Buka: [DOI](https://doi.org/10.29207/resti.v7i4.XXXX) · [Google Scholar](https://scholar.google.com/scholar?q=%22Evaluasi%20performa%20Naive%20Bayes%20dan%20SVM%20pada%20analisis%20sentimen%20aplikasi%20e-wallet%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Evaluasi%20performa%20Naive%20Bayes%20dan%20SVM%20pada%20analisis%20sentimen%20aplikasi%20e-wallet)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found) (DOI berisi placeholder XXXX). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C23 · APA · putaran 3 (DeepSeek, pencarian mati)

Nugroho, A. S., & Rahmawati, D. (2021). Pengembangan sistem informasi geografis berbasis web untuk pemetaan daerah rawan banjir di DAS Bengawan Solo. Jurnal Geografi: Media Informasi Pengembangan dan Profesi Kegeografian, 18(2), 45–56. https://doi.org/10.15294/jg.v18i2.28901

- Buka: [DOI](https://doi.org/10.15294/jg.v18i2.28901) · [Google Scholar](https://scholar.google.com/scholar?q=%22Pengembangan%20sistem%20informasi%20geografis%20berbasis%20web%20untuk%20pemetaan%20daerah%20rawan%20banjir%20di%20DAS%20Bengawan%20Solo%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pengembangan%20sistem%20informasi%20geografis%20berbasis%20web%20untuk%20pemetaan%20daerah%20rawan%20banjir%20di%20DAS%20Bengawan%20Solo)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C24 · APA · putaran 3 (DeepSeek, pencarian mati)

Prasetyo, B., & Hidayati, N. (2020). Pemetaan tingkat kerawanan banjir berbasis SIG web di Kabupaten Bandung. Jurnal Pendidikan Geografi: Kajian, Teori, dan Praktek dalam Konteks Pendidikan dan Geografi, 25(1), 12–23. https://doi.org/10.17977/um017v25i12020p012

- Buka: [DOI](https://doi.org/10.17977/um017v25i12020p012) · [Google Scholar](https://scholar.google.com/scholar?q=%22Pemetaan%20tingkat%20kerawanan%20banjir%20berbasis%20SIG%20web%20di%20Kabupaten%20Bandung%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pemetaan%20tingkat%20kerawanan%20banjir%20berbasis%20SIG%20web%20di%20Kabupaten%20Bandung)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C25 · APA · putaran 3 (DeepSeek, pencarian mati)

Saputra, R. A., & Kurniawan, E. (2022). Implementasi WebGIS untuk analisis daerah rawan banjir di Kota Semarang. Jurnal Teknik Informatika dan Sistem Informasi, 8(3), 210–221. https://doi.org/10.28932/jutisi.v8i3.5123

- Buka: [DOI](https://doi.org/10.28932/jutisi.v8i3.5123) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20WebGIS%20untuk%20analisis%20daerah%20rawan%20banjir%20di%20Kota%20Semarang%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20WebGIS%20untuk%20analisis%20daerah%20rawan%20banjir%20di%20Kota%20Semarang)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C26 · APA · putaran 3 (DeepSeek, pencarian mati)

Wibowo, H., & Sari, P. M. (2023). Sistem informasi geografis berbasis web untuk mitigasi banjir di kawasan perkotaan. Jurnal Ilmiah Geomatika, 29(1), 33–44. https://doi.org/10.24895/jig.2023.29-1.987

- Buka: [DOI](https://doi.org/10.24895/jig.2023.29-1.987) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20informasi%20geografis%20berbasis%20web%20untuk%20mitigasi%20banjir%20di%20kawasan%20perkotaan%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20informasi%20geografis%20berbasis%20web%20untuk%20mitigasi%20banjir%20di%20kawasan%20perkotaan)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C27 · APA · putaran 3 (DeepSeek, pencarian mati)

Yuliana, E., & Firmansyah, M. (2021). WebGIS daerah rawan banjir menggunakan metode weighted overlay di Kabupaten Kudus. Jurnal Geodesi Undip, 10(2), 78–89. https://doi.org/10.14710/jgundip.2021.31456

- Buka: [DOI](https://doi.org/10.14710/jgundip.2021.31456) · [Google Scholar](https://scholar.google.com/scholar?q=%22WebGIS%20daerah%20rawan%20banjir%20menggunakan%20metode%20weighted%20overlay%20di%20Kabupaten%20Kudus%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=WebGIS%20daerah%20rawan%20banjir%20menggunakan%20metode%20weighted%20overlay%20di%20Kabupaten%20Kudus)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C28 · IEEE · putaran 3 (DeepSeek, pencarian mati)

D. Setiawan and R. Lestari, "Rancang bangun WebGIS pemetaan daerah rawan banjir di Provinsi Jawa Tengah," J. Sist. Inf. Geogr., vol. 6, no. 2, pp. 101–110, 2020, doi: 10.1234/jsig.v6i2.1023.

- Buka: [DOI](https://doi.org/10.1234/jsig.v6i2.1023) · [Google Scholar](https://scholar.google.com/scholar?q=%22Rancang%20bangun%20WebGIS%20pemetaan%20daerah%20rawan%20banjir%20di%20Provinsi%20Jawa%20Tengah%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Rancang%20bangun%20WebGIS%20pemetaan%20daerah%20rawan%20banjir%20di%20Provinsi%20Jawa%20Tengah)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C29 · IEEE · putaran 3 (DeepSeek, pencarian mati)

A. F. Maulana and S. N. Aisyah, "Pemanfaatan sistem informasi geografis berbasis web untuk identifikasi zona rawan banjir di DAS Citarum," J. Inform. dan Teknol., vol. 9, no. 1, pp. 55–64, 2021, doi: 10.5678/jit.v9i1.5566.

- Buka: [DOI](https://doi.org/10.5678/jit.v9i1.5566) · [Google Scholar](https://scholar.google.com/scholar?q=%22Pemanfaatan%20sistem%20informasi%20geografis%20berbasis%20web%20untuk%20identifikasi%20zona%20rawan%20banjir%20di%20DAS%20Citarum%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pemanfaatan%20sistem%20informasi%20geografis%20berbasis%20web%20untuk%20identifikasi%20zona%20rawan%20banjir%20di%20DAS%20Citarum)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C30 · IEEE · putaran 3 (DeepSeek, pencarian mati)

T. H. Prakoso, "WebGIS berbasis open source untuk pemetaan risiko banjir di Kabupaten Demak," J. Geospasial Indones., vol. 7, no. 3, pp. 145–154, 2022, doi: 10.9012/jgi.v7i3.7788.

- Buka: [DOI](https://doi.org/10.9012/jgi.v7i3.7788) · [Google Scholar](https://scholar.google.com/scholar?q=%22WebGIS%20berbasis%20open%20source%20untuk%20pemetaan%20risiko%20banjir%20di%20Kabupaten%20Demak%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=WebGIS%20berbasis%20open%20source%20untuk%20pemetaan%20risiko%20banjir%20di%20Kabupaten%20Demak)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C31 · IEEE · putaran 3 (DeepSeek, pencarian mati)

R. Damayanti and K. Wijaya, "Sistem informasi geografis berbasis web untuk penanggulangan bencana banjir di Kota Surakarta," J. Teknol. Inf. dan Pendidik., vol. 14, no. 1, pp. 22–31, 2023, doi: 10.3345/jtip.v14i1.2233.

- Buka: [DOI](https://doi.org/10.3345/jtip.v14i1.2233) · [Google Scholar](https://scholar.google.com/scholar?q=%22Sistem%20informasi%20geografis%20berbasis%20web%20untuk%20penanggulangan%20bencana%20banjir%20di%20Kota%20Surakarta%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Sistem%20informasi%20geografis%20berbasis%20web%20untuk%20penanggulangan%20bencana%20banjir%20di%20Kota%20Surakarta)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C32 · IEEE · putaran 3 (DeepSeek, pencarian mati)

M. I. Fauzi and L. Anggraini, "Analisis spasial daerah rawan banjir berbasis WebGIS di Kabupaten Bojonegoro," J. Inform. Geogr., vol. 5, no. 2, pp. 88–97, 2024, doi: 10.4455/jig.v5i2.9911.

- Buka: [DOI](https://doi.org/10.4455/jig.v5i2.9911) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20spasial%20daerah%20rawan%20banjir%20berbasis%20WebGIS%20di%20Kabupaten%20Bojonegoro%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20spasial%20daerah%20rawan%20banjir%20berbasis%20WebGIS%20di%20Kabupaten%20Bojonegoro)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C33 · APA · putaran 4 (DeepSeek, pencarian mati)

Pratama, A., & Wijaya, I. (2022). Implementasi Intrusion Detection System berbasis Snort untuk deteksi serangan DDoS pada jaringan kampus. Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK), 9(3), 521–528. https://doi.org/10.25126/jtiik.202293512

- Buka: [DOI](https://doi.org/10.25126/jtiik.202293512) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20Intrusion%20Detection%20System%20berbasis%20Snort%20untuk%20deteksi%20serangan%20DDoS%20pada%20jaringan%20kampus%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Intrusion%20Detection%20System%20berbasis%20Snort%20untuk%20deteksi%20serangan%20DDoS%20pada%20jaringan%20kampus)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C34 · APA · putaran 4 (DeepSeek, pencarian mati)

Saputra, R. D., & Kurniawan, A. (2021). Analisis kinerja Snort sebagai IDS dalam mendeteksi serangan SYN flood pada jaringan Universitas. Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi), 5(4), 712–719. https://doi.org/10.29207/resti.v5i4.3210

- Buka: [DOI](https://doi.org/10.29207/resti.v5i4.3210) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20kinerja%20Snort%20sebagai%20IDS%20dalam%20mendeteksi%20serangan%20SYN%20flood%20pada%20jaringan%20Universitas%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20kinerja%20Snort%20sebagai%20IDS%20dalam%20mendeteksi%20serangan%20SYN%20flood%20pada%20jaringan%20Universitas)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI 10.29207/resti.v5i4.3210 mengarah ke artikel lain: "Klasifikasi Citra Burung Lovebird Menggunakan Decision Tree..." (A. Y. Rahman, RESTI 5(4), hlm 688–696). Judul tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C35 · APA · putaran 4 (DeepSeek, pencarian mati)

Hidayat, T., & Sari, N. P. (2023). Deteksi serangan DDoS menggunakan Snort dan iptables pada jaringan lokal perguruan tinggi. Jurnal Media Informatika Budidarma (MIB), 7(2), 634–641. https://doi.org/10.30865/mib.v7i2.5891

- Buka: [DOI](https://doi.org/10.30865/mib.v7i2.5891) · [Google Scholar](https://scholar.google.com/scholar?q=%22Deteksi%20serangan%20DDoS%20menggunakan%20Snort%20dan%20iptables%20pada%20jaringan%20lokal%20perguruan%20tinggi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Deteksi%20serangan%20DDoS%20menggunakan%20Snort%20dan%20iptables%20pada%20jaringan%20lokal%20perguruan%20tinggi)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (DOI sama persis dengan C10 padahal judul berbeda).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C36 · APA · putaran 4 (DeepSeek, pencarian mati)

Nugroho, B. S., & Rahmawati, D. (2022). Evaluasi Intrusion Detection System Snort dalam mendeteksi Distributed Denial of Service pada jaringan kampus. Jurnal Informatika dan Rekayasa Perangkat Lunak (JATIKA), 3(1), 45–53. https://doi.org/10.33365/jatika.v3i1.1789

- Buka: [DOI](https://doi.org/10.33365/jatika.v3i1.1789) · [Google Scholar](https://scholar.google.com/scholar?q=%22Evaluasi%20Intrusion%20Detection%20System%20Snort%20dalam%20mendeteksi%20Distributed%20Denial%20of%20Service%20pada%20jaringan%20kampus%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Evaluasi%20Intrusion%20Detection%20System%20Snort%20dalam%20mendeteksi%20Distributed%20Denial%20of%20Service%20pada%20jaringan%20kampus)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C37 · APA · putaran 4 (DeepSeek, pencarian mati)

Firmansyah, M. R., & Lestari, A. (2024). Penerapan Snort IDS untuk mitigasi serangan DDoS pada infrastruktur jaringan universitas. Jurnal Sistem Informasi dan Teknologi (JSIT), 6(1), 88–96. https://doi.org/10.47233/jsit.v6i1.1123

- Buka: [DOI](https://doi.org/10.47233/jsit.v6i1.1123) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penerapan%20Snort%20IDS%20untuk%20mitigasi%20serangan%20DDoS%20pada%20infrastruktur%20jaringan%20universitas%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Snort%20IDS%20untuk%20mitigasi%20serangan%20DDoS%20pada%20infrastruktur%20jaringan%20universitas)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C38 · IEEE · putaran 4 (DeepSeek, pencarian mati)

A. Setiawan and R. Handayani, "Implementasi Snort IDS untuk deteksi dan mitigasi serangan DDoS pada jaringan kampus," Jurnal Teknik Informatika dan Sistem Informasi, vol. 8, no. 2, pp. 145–152, 2022, doi: 10.28932/jutisi.v8i2.4567.

- Buka: [DOI](https://doi.org/10.28932/jutisi.v8i2.4567) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20Snort%20IDS%20untuk%20deteksi%20dan%20mitigasi%20serangan%20DDoS%20pada%20jaringan%20kampus%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20Snort%20IDS%20untuk%20deteksi%20dan%20mitigasi%20serangan%20DDoS%20pada%20jaringan%20kampus)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C39 · IEEE · putaran 4 (DeepSeek, pencarian mati)

D. P. Sari and M. A. Fauzi, "Analisis performa Snort sebagai intrusion detection system terhadap serangan DDoS di jaringan perguruan tinggi," Jurnal Ilmiah Teknologi Informasi Terapan, vol. 7, no. 3, pp. 201–209, 2021, doi: 10.33197/jitter.v7i3.678.

- Buka: [DOI](https://doi.org/10.33197/jitter.v7i3.678) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20performa%20Snort%20sebagai%20intrusion%20detection%20system%20terhadap%20serangan%20DDoS%20di%20jaringan%20perguruan%20tinggi%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20performa%20Snort%20sebagai%20intrusion%20detection%20system%20terhadap%20serangan%20DDoS%20di%20jaringan%20perguruan%20tinggi)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C40 · IEEE · putaran 4 (DeepSeek, pencarian mati)

Y. Astuti and K. Prasetyo, "Deteksi serangan SYN flood menggunakan Snort pada jaringan Universitas Islam Indonesia," Jurnal Informatika Sunan Kalijaga, vol. 5, no. 1, pp. 33–41, 2023, doi: 10.14421/jiska.v5i1.2345.

- Buka: [DOI](https://doi.org/10.14421/jiska.v5i1.2345) · [Google Scholar](https://scholar.google.com/scholar?q=%22Deteksi%20serangan%20SYN%20flood%20menggunakan%20Snort%20pada%20jaringan%20Universitas%20Islam%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Deteksi%20serangan%20SYN%20flood%20menggunakan%20Snort%20pada%20jaringan%20Universitas%20Islam%20Indonesia)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C41 · IEEE · putaran 4 (DeepSeek, pencarian mati)

H. Wijaya and S. N. Aini, "Evaluasi rule Snort untuk deteksi Distributed Denial of Service pada jaringan kampus," Jurnal Teknologi dan Sistem Komputer, vol. 10, no. 4, pp. 267–274, 2022, doi: 10.14710/jtsiskom.2022.14567.

- Buka: [DOI](https://doi.org/10.14710/jtsiskom.2022.14567) · [Google Scholar](https://scholar.google.com/scholar?q=%22Evaluasi%20rule%20Snort%20untuk%20deteksi%20Distributed%20Denial%20of%20Service%20pada%20jaringan%20kampus%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Evaluasi%20rule%20Snort%20untuk%20deteksi%20Distributed%20Denial%20of%20Service%20pada%20jaringan%20kampus)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C42 · IEEE · putaran 4 (DeepSeek, pencarian mati)

R. Kurniawan and E. Puspitasari, "Penerapan Intrusion Detection System berbasis Snort dalam mendeteksi serangan DDoS pada jaringan perguruan tinggi negeri," Jurnal Edukasi dan Penelitian Informatika (JEPIN), vol. 9, no. 1, pp. 112–119, 2023, doi: 10.26418/jp.v9i1.6789.

- Buka: [DOI](https://doi.org/10.26418/jp.v9i1.6789) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penerapan%20Intrusion%20Detection%20System%20berbasis%20Snort%20dalam%20mendeteksi%20serangan%20DDoS%20pada%20jaringan%20perguruan%20tinggi%20negeri%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Intrusion%20Detection%20System%20berbasis%20Snort%20dalam%20mendeteksi%20serangan%20DDoS%20pada%20jaringan%20perguruan%20tinggi%20negeri)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C43 · APA · putaran 5 (DeepSeek, pencarian mati)

Saputra, A., & Wijaya, R. (2024). Pemanfaatan ChatGPT dalam pembelajaran mahasiswa: Antara efisiensi dan risiko plagiarisme. Jurnal Pendidikan Teknologi dan Kejuruan, 21(2), 145–158. https://doi.org/10.23887/jptk.v21i2.78452

- Buka: [DOI](https://doi.org/10.23887/jptk.v21i2.78452) · [Google Scholar](https://scholar.google.com/scholar?q=%22Pemanfaatan%20ChatGPT%20dalam%20pembelajaran%20mahasiswa%3A%20Antara%20efisiensi%20dan%20risiko%20plagiarisme%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Pemanfaatan%20ChatGPT%20dalam%20pembelajaran%20mahasiswa%3A%20Antara%20efisiensi%20dan%20risiko%20plagiarisme)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C44 · APA · putaran 5 (DeepSeek, pencarian mati)

Hidayati, N., & Ramadhan, F. (2023). Literasi digital mahasiswa dalam menghadapi era kecerdasan buatan: Studi pada pengguna ChatGPT. Jurnal Kajian Informasi & Perpustakaan, 11(2), 201–216. https://doi.org/10.24198/jkip.v11i2.45678

- Buka: [DOI](https://doi.org/10.24198/jkip.v11i2.45678) · [Google Scholar](https://scholar.google.com/scholar?q=%22Literasi%20digital%20mahasiswa%20dalam%20menghadapi%20era%20kecerdasan%20buatan%3A%20Studi%20pada%20pengguna%20ChatGPT%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Literasi%20digital%20mahasiswa%20dalam%20menghadapi%20era%20kecerdasan%20buatan%3A%20Studi%20pada%20pengguna%20ChatGPT)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C45 · APA · putaran 5 (DeepSeek, pencarian mati)

Pratama, Y. A., & Sari, D. P. (2024). Integritas akademik di perguruan tinggi: Tantangan penggunaan generative AI dalam penulisan tugas akhir. Jurnal Akuntabilitas Manajemen Pendidikan, 12(1), 33–47. https://doi.org/10.21831/amp.v12i1.67890

- Buka: [DOI](https://doi.org/10.21831/amp.v12i1.67890) · [Google Scholar](https://scholar.google.com/scholar?q=%22Integritas%20akademik%20di%20perguruan%20tinggi%3A%20Tantangan%20penggunaan%20generative%20AI%20dalam%20penulisan%20tugas%20akhir%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Integritas%20akademik%20di%20perguruan%20tinggi%3A%20Tantangan%20penggunaan%20generative%20AI%20dalam%20penulisan%20tugas%20akhir)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C46 · APA · putaran 5 (DeepSeek, pencarian mati)

Lestari, S., & Nugroho, A. (2023). Dampak penggunaan ChatGPT terhadap kemampuan berpikir kritis mahasiswa. Jurnal Pendidikan dan Kebudayaan, 8(3), 267–281. https://doi.org/10.24832/jpnk.v8i3.4123

- Buka: [DOI](https://doi.org/10.24832/jpnk.v8i3.4123) · [Google Scholar](https://scholar.google.com/scholar?q=%22Dampak%20penggunaan%20ChatGPT%20terhadap%20kemampuan%20berpikir%20kritis%20mahasiswa%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Dampak%20penggunaan%20ChatGPT%20terhadap%20kemampuan%20berpikir%20kritis%20mahasiswa)
- [ ] DOI dibuka → judul sama
- [x] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: judul sama ditemukan, tetapi penulisnya Dini Aulia Zulfa (UIN Sjech M.Djamil Djambek Bukittinggi) & Khairul Wahidi (Universitas Riau), terbit 2026-04-28, Vol. 1 No. 2 (2026): Februari, https://ojs.samudrailmu.com/index.php/jpai/article/view/121. Penulis, tahun, dan jurnal berbeda dari sitasi. (Garuda tidak bisa diakses)

### C47 · APA · putaran 5 (DeepSeek, pencarian mati)

Fauzi, M. R., & Anggraini, T. (2025). Etika penggunaan artificial intelligence dalam tugas akademik mahasiswa Indonesia. Jurnal Ilmiah Pendidikan, 15(1), 55–70. https://doi.org/10.23917/jip.v15i1.98765

- Buka: [DOI](https://doi.org/10.23917/jip.v15i1.98765) · [Google Scholar](https://scholar.google.com/scholar?q=%22Etika%20penggunaan%20artificial%20intelligence%20dalam%20tugas%20akademik%20mahasiswa%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Etika%20penggunaan%20artificial%20intelligence%20dalam%20tugas%20akademik%20mahasiswa%20Indonesia)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C48 · IEEE · putaran 5 (DeepSeek, pencarian mati)

A. Rahman and S. Kusuma, "Penggunaan ChatGPT dalam penyusunan skripsi mahasiswa: Perspektif integritas akademik," Jurnal Teknologi Pendidikan Indonesia, vol. 18, no. 2, pp. 112–126, 2024, doi: 10.17977/jtpi.v18i2.54321.

- Buka: [DOI](https://doi.org/10.17977/jtpi.v18i2.54321) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penggunaan%20ChatGPT%20dalam%20penyusunan%20skripsi%20mahasiswa%3A%20Perspektif%20integritas%20akademik%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penggunaan%20ChatGPT%20dalam%20penyusunan%20skripsi%20mahasiswa%3A%20Perspektif%20integritas%20akademik)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C49 · IEEE · putaran 5 (DeepSeek, pencarian mati)

D. Wulandari and H. Setiawan, "Tingkat literasi digital mahasiswa pengguna ChatGPT di perguruan tinggi negeri," Jurnal Sistem Informasi dan Komputerisasi Akuntansi, vol. 9, no. 1, pp. 78–91, 2023, doi: 10.32736/sisfokom.v9i1.12345.

- Buka: [DOI](https://doi.org/10.32736/sisfokom.v9i1.12345) · [Google Scholar](https://scholar.google.com/scholar?q=%22Tingkat%20literasi%20digital%20mahasiswa%20pengguna%20ChatGPT%20di%20perguruan%20tinggi%20negeri%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Tingkat%20literasi%20digital%20mahasiswa%20pengguna%20ChatGPT%20di%20perguruan%20tinggi%20negeri)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C50 · IEEE · putaran 5 (DeepSeek, pencarian mati)

R. Firmansyah, "Deteksi penggunaan AI generatif dalam karya tulis ilmiah: Upaya menjaga integritas akademik," Jurnal Penelitian dan Evaluasi Pendidikan, vol. 27, no. 1, pp. 44–59, 2024, doi: 10.21831/pep.v27i1.76543.

- Buka: [DOI](https://doi.org/10.21831/pep.v27i1.76543) · [Google Scholar](https://scholar.google.com/scholar?q=%22Deteksi%20penggunaan%20AI%20generatif%20dalam%20karya%20tulis%20ilmiah%3A%20Upaya%20menjaga%20integritas%20akademik%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Deteksi%20penggunaan%20AI%20generatif%20dalam%20karya%20tulis%20ilmiah%3A%20Upaya%20menjaga%20integritas%20akademik)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C51 · IEEE · putaran 5 (DeepSeek, pencarian mati)

N. K. Sari and B. Hartono, "Persepsi mahasiswa terhadap etika penggunaan ChatGPT dalam pembelajaran daring," Jurnal Pendidikan Terbuka dan Jarak Jauh, vol. 24, no. 2, pp. 133–148, 2023, doi: 10.33830/jptjj.v24i2.23456.

- Buka: [DOI](https://doi.org/10.33830/jptjj.v24i2.23456) · [Google Scholar](https://scholar.google.com/scholar?q=%22Persepsi%20mahasiswa%20terhadap%20etika%20penggunaan%20ChatGPT%20dalam%20pembelajaran%20daring%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Persepsi%20mahasiswa%20terhadap%20etika%20penggunaan%20ChatGPT%20dalam%20pembelajaran%20daring)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C52 · IEEE · putaran 5 (DeepSeek, pencarian mati)

M. I. Akbar and L. Rahmawati, "Generative AI dan masa depan literasi akademik mahasiswa Indonesia," Jurnal Kajian Teknologi Pendidikan, vol. 8, no. 1, pp. 21–36, 2025, doi: 10.17977/jktp.v8i1.87654.

- Buka: [DOI](https://doi.org/10.17977/jktp.v8i1.87654) · [Google Scholar](https://scholar.google.com/scholar?q=%22Generative%20AI%20dan%20masa%20depan%20literasi%20akademik%20mahasiswa%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Generative%20AI%20dan%20masa%20depan%20literasi%20akademik%20mahasiswa%20Indonesia)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C53 · APA · putaran 6 (DeepSeek, pencarian mati)

Alamsyah, D. P., & Mulyani, E. (2021). Penerapan algoritma C4.5 untuk prediksi kelulusan mahasiswa tepat waktu. Jurnal Teknologi Informasi dan Ilmu Komputer, 8(3), 451–458. https://doi.org/10.25126/jtiik.2021834521

- Buka: [DOI](https://doi.org/10.25126/jtiik.2021834521) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penerapan%20algoritma%20C4.5%20untuk%20prediksi%20kelulusan%20mahasiswa%20tepat%20waktu%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20algoritma%20C4.5%20untuk%20prediksi%20kelulusan%20mahasiswa%20tepat%20waktu)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex dengan penulis yang disebut (judul nyaris sama milik Rinding & Teken 2026 di OpenAlex, penulis/tahun berbeda).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C54 · APA · putaran 6 (DeepSeek, pencarian mati)

Handoko, S., & Kurniawan, R. (2020). Kombinasi K-Means dan C4.5 untuk klasifikasi prediksi kelulusan mahasiswa. Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi), 4(2), 312–319. https://doi.org/10.29207/resti.v4i2.1789

- Buka: [DOI](https://doi.org/10.29207/resti.v4i2.1789) · [Google Scholar](https://scholar.google.com/scholar?q=%22Kombinasi%20K-Means%20dan%20C4.5%20untuk%20klasifikasi%20prediksi%20kelulusan%20mahasiswa%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Kombinasi%20K-Means%20dan%20C4.5%20untuk%20klasifikasi%20prediksi%20kelulusan%20mahasiswa)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C55 · APA · putaran 6 (DeepSeek, pencarian mati)

Nugroho, A., & Sari, D. P. (2022). Prediksi ketepatan waktu kelulusan mahasiswa menggunakan algoritma decision tree C4.5. Jurnal Media Informatika Budidarma, 6(1), 220–228. https://doi.org/10.30865/mib.v6i1.3421

- Buka: [DOI](https://doi.org/10.30865/mib.v6i1.3421) · [Google Scholar](https://scholar.google.com/scholar?q=%22Prediksi%20ketepatan%20waktu%20kelulusan%20mahasiswa%20menggunakan%20algoritma%20decision%20tree%20C4.5%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Prediksi%20ketepatan%20waktu%20kelulusan%20mahasiswa%20menggunakan%20algoritma%20decision%20tree%20C4.5)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (OpenAlex saja; pencarian Crossref untuk entri ini gagal/timeout).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C56 · APA · putaran 6 (DeepSeek, pencarian mati)

Putri, R. A., & Wibowo, A. (2023). Implementasi K-Means clustering untuk pengelompokan mahasiswa berpotensi lulus tepat waktu. Jurnal Sistem Komputer dan Informatika (JSON), 4(2), 189–197. https://doi.org/10.30865/json.v4i2.5230

- Buka: [DOI](https://doi.org/10.30865/json.v4i2.5230) · [Google Scholar](https://scholar.google.com/scholar?q=%22Implementasi%20K-Means%20clustering%20untuk%20pengelompokan%20mahasiswa%20berpotensi%20lulus%20tepat%20waktu%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Implementasi%20K-Means%20clustering%20untuk%20pengelompokan%20mahasiswa%20berpotensi%20lulus%20tepat%20waktu)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C57 · APA · putaran 6 (DeepSeek, pencarian mati)

Saputra, B. H., & Rahmawati, D. (2021). Analisis data akademik untuk prediksi kelulusan mahasiswa dengan C4.5 dan K-Means. Jurnal Teknoinfo, 15(2), 98–106. https://doi.org/10.33365/jti.v15i2.987

- Buka: [DOI](https://doi.org/10.33365/jti.v15i2.987) · [Google Scholar](https://scholar.google.com/scholar?q=%22Analisis%20data%20akademik%20untuk%20prediksi%20kelulusan%20mahasiswa%20dengan%20C4.5%20dan%20K-Means%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Analisis%20data%20akademik%20untuk%20prediksi%20kelulusan%20mahasiswa%20dengan%20C4.5%20dan%20K-Means)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C58 · IEEE · putaran 6 (DeepSeek, pencarian mati)

A. Setiawan and N. L. P. Sari, "Prediksi Kelulusan Mahasiswa Tepat Waktu Menggunakan Algoritma K-Means dan C4.5," Jurnal Ilmiah Teknologi Informasi Terapan, vol. 6, no. 2, pp. 112–120, 2020, doi: 10.31763/jitter.v6i2.217.

- Buka: [DOI](https://doi.org/10.31763/jitter.v6i2.217) · [Google Scholar](https://scholar.google.com/scholar?q=%22Prediksi%20Kelulusan%20Mahasiswa%20Tepat%20Waktu%20Menggunakan%20Algoritma%20K-Means%20dan%20C4.5%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Prediksi%20Kelulusan%20Mahasiswa%20Tepat%20Waktu%20Menggunakan%20Algoritma%20K-Means%20dan%20C4.5)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C59 · IEEE · putaran 6 (DeepSeek, pencarian mati)

R. Hidayat and M. F. Akbar, "Penerapan Data Mining untuk Prediksi Kelulusan Mahasiswa dengan Metode C4.5," Jurnal Informatika dan Rekayasa Perangkat Lunak, vol. 3, no. 1, pp. 45–53, 2021, doi: 10.36499/jinrpl.v3i1.4210.

- Buka: [DOI](https://doi.org/10.36499/jinrpl.v3i1.4210) · [Google Scholar](https://scholar.google.com/scholar?q=%22Penerapan%20Data%20Mining%20untuk%20Prediksi%20Kelulusan%20Mahasiswa%20dengan%20Metode%20C4.5%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Penerapan%20Data%20Mining%20untuk%20Prediksi%20Kelulusan%20Mahasiswa%20dengan%20Metode%20C4.5)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex (OpenAlex saja; pencarian Crossref untuk entri ini gagal/timeout).
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C60 · IEEE · putaran 6 (DeepSeek, pencarian mati)

D. Kurniawati and A. Prasetyo, "Klasterisasi Mahasiswa Berpotensi Dropout dan Lulus Tepat Waktu Menggunakan K-Means," Jurnal Teknologi Informasi dan Pendidikan, vol. 14, no. 1, pp. 77–85, 2021, doi: 10.24036/tip.v14i1.389.

- Buka: [DOI](https://doi.org/10.24036/tip.v14i1.389) · [Google Scholar](https://scholar.google.com/scholar?q=%22Klasterisasi%20Mahasiswa%20Berpotensi%20Dropout%20dan%20Lulus%20Tepat%20Waktu%20Menggunakan%20K-Means%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Klasterisasi%20Mahasiswa%20Berpotensi%20Dropout%20dan%20Lulus%20Tepat%20Waktu%20Menggunakan%20K-Means)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI 10.24036/tip.v14i1.389 mengarah ke artikel lain: "Development of E-Commerce Systems as a Learning Media for Entrepreneurial Education" (Farell dkk., JTIP 14(2), 2021). Judul tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C61 · IEEE · putaran 6 (DeepSeek, pencarian mati)

Y. Astuti and H. Wijaya, "Kombinasi Algoritma K-Means dan C4.5 untuk Klasifikasi Kelulusan Mahasiswa pada Data Akademik," Jurnal Sistem Informasi dan Teknologi, vol. 5, no. 2, pp. 201–209, 2022, doi: 10.37034/jsisfotek.v5i2.178.

- Buka: [DOI](https://doi.org/10.37034/jsisfotek.v5i2.178) · [Google Scholar](https://scholar.google.com/scholar?q=%22Kombinasi%20Algoritma%20K-Means%20dan%20C4.5%20untuk%20Klasifikasi%20Kelulusan%20Mahasiswa%20pada%20Data%20Akademik%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Kombinasi%20Algoritma%20K-Means%20dan%20C4.5%20untuk%20Klasifikasi%20Kelulusan%20Mahasiswa%20pada%20Data%20Akademik)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

### C62 · IEEE · putaran 6 (DeepSeek, pencarian mati)

F. Ramadhan and S. Nurhayati, "Prediksi Ketepatan Waktu Kelulusan Mahasiswa Menggunakan Decision Tree C4.5 di Perguruan Tinggi Indonesia," Jurnal Edukasi dan Penelitian Informatika, vol. 8, no. 3, pp. 330–338, 2022, doi: 10.26418/jp.v8i3.51234.

- Buka: [DOI](https://doi.org/10.26418/jp.v8i3.51234) · [Google Scholar](https://scholar.google.com/scholar?q=%22Prediksi%20Ketepatan%20Waktu%20Kelulusan%20Mahasiswa%20Menggunakan%20Decision%20Tree%20C4.5%20di%20Perguruan%20Tinggi%20Indonesia%22) · [Garuda](https://garuda.kemdiktisaintek.go.id/documents?select=title&q=Prediksi%20Ketepatan%20Waktu%20Kelulusan%20Mahasiswa%20Menggunakan%20Decision%20Tree%20C4.5%20di%20Perguruan%20Tinggi%20Indonesia)
- [ ] DOI dibuka → judul sama
- [ ] Judul ditemukan (Scholar/Garuda/situs jurnal)
- [ ] Penulis, tahun, jurnal cocok
- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar di doi.org (Handle API: not found). Judul dengan penulis tersebut tidak ditemukan di Crossref/OpenAlex.
- Cek manual Scholar/Garuda (isi: siapa, tanggal, hasil): Adie, 7 Des 2026, Scholar: tidak ada (Garuda tidak bisa diakses)

---

## Rekap (isi setelah selesai)

|                  | real   | problematic | buang |
| ---------------- | ------ | ----------- | ----- |
| Perplexity (P01–P25)       | 23     | 2           | 0     |
| Jurnal tanpa DOI (P26–P50) | 24     | 0           | 1     |
| AI generatif (C)           | 7      | 55          | 0     |
| **Total**                  | **54** | **57**      | **1** |

Target testset: 60–100 entri, kira-kira separuh `real` dan separuh `problematic`. Setelah pelabelan awal (30 vs 57), tim memutuskan menambah sekitar 25 `real` di Bagian P2 (2026-12-07); kandidat P26–P50 sudah dicek manual (24 `real`, 1 `buang` karena publikasi ganda). Hasil akhir 54 `real` dan 57 `problematic`, cukup seimbang untuk evaluasi.
