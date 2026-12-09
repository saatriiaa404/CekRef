# Catatan Keputusan

Format: tanggal — keputusan — alasan.

## 2026-11-12 — Proyek dikerjakan perorangan

- **Keputusan:** CekRef dikerjakan oleh satu orang, bukan tim dua orang seperti rencana awal.
- **Alasan:** Riwayat Git dan dokumentasi harus mencerminkan siapa yang benar-benar mengerjakan. Lingkup MVP tetap; fitur tambahan dikerjakan hanya bila waktu cukup.

## 2026-11-12 — Stack sesuai SPESIFIKASI.md Bagian 3

- **Keputusan:** Next.js 16 (App Router) + TypeScript, Tailwind CSS 4, Prisma + SQLite, Vitest.
- **Alasan:** Satu bahasa (TypeScript) untuk UI, API, dan engine; SQLite berupa file lokal sehingga demo tidak butuh server database.

## 2026-11-12 — Prisma dikunci ke 7.10.1 dengan adapter libSQL

- **Keputusan:** `prisma`, `@prisma/client`, dan `@prisma/adapter-libsql` dipasang dengan versi persis 7.10.1.
- **Alasan:** Tag `latest` di npm saat setup menunjuk ke rilis kandidat 8.0.0-rc, yang terlalu berisiko untuk demo. Prisma 7 mewajibkan driver adapter; libSQL dipilih karena memakai binary siap pakai di Windows tanpa perlu kompilasi native (berbeda dengan better-sqlite3).

## 2026-11-12 — Vitest 5 dan @types/node 24

- **Keputusan:** Test memakai Vitest 5; `@types/node` dinaikkan ke versi 24.
- **Alasan:** Vitest 5 menolak `@types/node` 20 bawaan create-next-app; versi 24 juga cocok dengan Node yang dipakai di laptop pengembangan.

## 2026-11-12 — Line ending LF

- **Keputusan:** `.gitattributes` memaksa line ending LF untuk file teks.
- **Alasan:** Pengembangan di Windows; mencegah diff penuh perubahan CRLF/LF.

## 2026-11-12 — Fase 1: aturan splitter

- **Keputusan:** Urutan aturan pemecah daftar: penanda `[n]` → penomoran `n.` (maks. 3 digit) → baris kosong → satu baris satu entri. Baris yang terpotong di dalam entri disambung kembali.
- **Alasan:** Penomoran adalah petunjuk paling tegas. Batas 3 digit mencegah baris lanjutan yang diawali tahun (mis. "2015.") terbaca sebagai nomor. Keterbatasan: daftar tanpa nomor dan tanpa baris kosong yang entrinya terpotong ke beberapa baris akan terpecah per baris.

## 2026-11-12 — Fase 1: heuristik parser APA & IEEE

- **Keputusan:** Gaya dideteksi dari tahun dalam kurung (APA) atau judul dalam tanda kutip (IEEE), mana yang muncul lebih dulu; selain itu `unknown` (DOI tetap diambil, tidak pernah throw).
  - APA: inisial ditempelkan ke nama sebelumnya, sehingga nama satu kata ("Sudiran, & Hartono") dan penulis lembaga tetap utuh. Venue berhenti di ", <angka>" atau ", Article" agar nama jurnal yang mengandung koma tidak terpotong.
  - IEEE: nama belakang = kata terakhir tiap nama. Tahun diambil dari segmen yang hanya berisi tahun atau bulan + tahun, bukan "angka 4 digit terakhir", agar halaman "1877–1901" tidak terbaca sebagai tahun 1901.
- **Alasan:** Diuji pada 15 referensi asli di `tests/fixtures/`. Keterbatasan yang diketahui: judul APA yang mengandung singkatan bertitik (mis. "U.S.") akan terpotong; nama belakang IEEE yang terdiri dari dua kata (mis. "van der Berg") hanya terambil kata terakhirnya.

## 2026-11-12 — Fase 1: parameter similarity dan normalisasi

- **Keputusan:** Jaro-Winkler standar (skala awalan 0.1, awalan maks. 4, tanpa ambang boost). Jaccard dihitung atas himpunan token setelah normalisasi. Normalizer memakai peta khusus untuk huruf yang tidak terurai lewat Unicode NFKD (Đ, Ł, ø, ß, æ, œ, ı) dan mendekode entitas HTML.
- **Alasan:** Parameter standar memberi nilai yang cocok dengan contoh di literatur (MARTHA/MARHTA = 0.961) sehingga mudah dipertanggungjawabkan. Peta khusus diperlukan karena Crossref menyimpan "Đức" sebagai "Duc" dan nama jurnal sebagai "Computers &amp; Education".

## 2026-11-12 — Fase 1: perbaikan tiga keterbatasan

Memperbarui keterbatasan yang dicatat pada dua entri di atas.

- **Keputusan:**
  - **Judul APA:** titik tidak dianggap akhir judul bila kata sebelumnya berupa huruf kapital tunggal atau singkatan bertitik (`U.S.`, `A.I.`), atau singkatan umum (`e.g.`, `i.e.`, `vs.`, `etc.`, `et al.`, `cf.`, `Dr.`, `St.`, `No.`, `Vol.`).
  - **Nama IEEE:** inisial di depan dibuang dulu. Nama belakang dimulai dari partikel pertama yang ditulis huruf kecil (`van`, `der`, `de`, `bin`, `binti`, `al`, dst.); bila tidak ada partikel, nama belakang adalah kata terakhir. Partikel bertulisan kapital tidak dihitung, agar nama depan seperti "Di" pada "Di Wang" tidak salah tafsir.
  - **Splitter tanpa pemisah:** baris dianggap awal entri baru bila diawali `Nama, X.` (boleh didahului partikel), memuat tahun APA dalam 150 karakter pertama, atau diawali inisial IEEE dan memuat judul bertanda kutip. Baris lain disambung ke entri sebelumnya. Bila tak satu baris pun cocok, tetap satu baris satu entri.
- **Alasan:** Ketiganya realistis pada daftar pustaka mahasiswa yang disalin dari Word. Sisa keterbatasan: judul yang benar-benar diakhiri satu huruf (mis. "…vitamin C. Journal…") akan salah potong; daftar IEEE tanpa nomor yang daftar penulisnya terpotong ke baris berikutnya bisa terbelah. Keduanya jarang, dan daftar IEEE hampir selalu bernomor `[n]`.

## 2026-11-13 — Kembali menjadi tim 2 orang

Menggantikan keputusan "Proyek dikerjakan perorangan" (2026-11-12).

- **Keputusan:** Mata kuliah tetap mewajibkan tim 2 orang. Anggota A mengerjakan Fase 0–1 dan selanjutnya engine, Crossref, serta evaluasi; Anggota B bergabung mulai Fase 2 dan mengerjakan login, riwayat, edukasi, pre/post-test, lalu UI. Testset dikumpulkan separuh-separuh. Rincian di `docs/PANDUAN-TIM.md`.
- **Alasan:** Riwayat Git Fase 0–1 dibiarkan apa adanya karena mencerminkan siapa yang benar-benar mengerjakan. Mulai Fase 2, setiap anggota commit dari akunnya sendiri lewat branch dan Pull Request yang di-review anggota lain, supaya kontribusi masing-masing terlihat jelas.

## 2026-11-13 — Syarat Node.js 22.12+ (disarankan 24 LTS)

- **Keputusan:** README dan panduan tim mensyaratkan Node.js 22.12 atau lebih baru, disarankan 24 LTS.
- **Alasan:** Vitest 5 hanya mendukung Node `^22.12.0 || ^24.0.0 || >=26.0.0`. README sebelumnya keliru menulis 20.19.

## 2026-11-22 — Fase 2: bentuk data hasil pengecekan (CheckResult)

- **Keputusan:** Tipe bersama di `src/engine/types.ts`: `label` (`match` / `partial` / `not_found`, diterjemahkan ke teks Indonesia lewat `LABEL_TEXT`), `score`, `reasons[]`, `best` (kandidat Crossref terbaik), `fields[]` (perbandingan per field untuk halaman Detail), `lookup` (`doi` / `search` / `none`), dan `fromCache`. Diajukan lewat draft PR #3 untuk di-review Anggota B.
- **Alasan:** Halaman Cek, Detail, dan Riwayat (Fase 3–4) membutuhkan bentuk yang sama; kode memakai nilai bahasa Inggris, teks yang tampil berbahasa Indonesia (SPESIFIKASI.md Bagian 2 butir 7).

## 2026-11-22 — Fase 2: aturan skor yang diperluas dari SPESIFIKASI.md

- **Keputusan:**
  - Field yang kosong **di input atau di Crossref** tidak dinilai, dan bobotnya dibagi ulang ke field lain. SPESIFIKASI.md hanya menyebut field kosong di input.
  - Nama belakang penulis dianggap ada di kandidat bila sama setelah normalisasi **atau** salah satunya merupakan bagian kata dari yang lain ("Son" vs Crossref "Ngoc Son").
  - Venue dibandingkan dengan metode yang sama dengan judul (`TITLE_METHOD`).
  - Field dengan kemiripan di bawah `thresholds.fieldMismatch` (0.85) mendapat alasan tersendiri.
- **Alasan:** Data Crossref sering tidak lengkap atau berbeda penulisan (lihat `tests/fixtures/references-sources.md`). Kekurangan data di Crossref bukan kesalahan pengguna, jadi tidak boleh menurunkan skor.

## 2026-11-22 — Fase 2: klien Crossref dan cache

- **Keputusan:** Satu jalur lookup untuk DOI dan pencarian: cek cache → (bila `DEMO_MODE` mati) panggil Crossref dengan maksimal 3 permintaan bersamaan, timeout 8 detik, retry 1x dengan backoff untuk error jaringan/429/5xx, dan jarak antar-permintaan dari header `x-rate-limit-*`. Respons 200 **dan 404** disimpan di tabel `CrossrefCache` (kunci `doi:<doi>` atau `query:<sha256>`). DOI yang tidak dikenal Crossref dilanjutkan ke pencarian. Pembatas permintaan (`src/lib/limiter.ts`) ditulis sendiri.
- **Alasan:** Menyimpan 404 membuat demo konsisten tanpa internet. `fetch` dan cache disuntikkan sehingga semua unit test berjalan tanpa jaringan. Kegagalan jaringan dilaporkan sebagai "Crossref tidak dapat dihubungi", bukan sebagai referensi bermasalah.

## 2026-11-22 — Fase 2: pipeline `check.ts` dan CLI

- **Keputusan:** `src/engine/check.ts` (tambahan di luar daftar file SPESIFIKASI.md) menyatukan splitter → parser → lookup → matcher → classifier. `checkReferences` memberi callback progres untuk UI Fase 3; `checkParsed` dipakai untuk cek ulang setelah koreksi pengguna. Query pencarian disusun dari field hasil parsing (judul, nama penulis, venue, tahun); teks mentah dipakai bila judul tidak terbaca. CLI `npm run check -- file.txt` memakai `tsx`.
- **Alasan:** Fase 3 butuh satu fungsi yang bisa dipanggil halaman Cek. Query dari field membuat hasil koreksi pengguna ikut memengaruhi pencarian.

## 2026-11-22 — Fase 2: integration test memakai rekaman Crossref asli

- **Keputusan:** Respons Crossref untuk 15 referensi fixture direkam sekali (`npm run crossref:record`, tanpa email kontak) ke `tests/fixtures/crossref/cache.json`. Integration test menjalankan pipeline end-to-end dalam `DEMO_MODE`, jadi tidak pernah memakai internet.
- **Alasan:** Menguji pada data Crossref sungguhan, termasuk ketidakrapiannya, tetapi tetap cepat dan stabil.
- **Temuan awal untuk Fase 5:** ke-11 referensi ber-DOI selalu **Cocok** (skor 1.0) dengan kedua metode. Untuk entri 5 (JES, tidak terindeks) dan 12 (halaman WHO), Crossref mengembalikan artikel *lain* yang judulnya mirip: Jaro-Winkler menilainya **Cocok Sebagian** (0.82 dan 0.62), sedangkan Jaccard menolaknya (**Tidak Ditemukan**). Ini indikasi awal bahwa bonus awalan Jaro-Winkler rawan salah positif pada judul panjang. Bobot dan ambang sengaja **tidak** diubah; keputusan dibuat di Fase 5 berdasarkan testset.

## 2026-11-27 — Fase 4: autentikasi, edukasi, tes, riwayat

### Session token

- **Keputusan:** Token sesi adalah string acak 32-byte (base64url) yang dikirim ke browser lewat cookie. Yang disimpan di database adalah SHA-256-hash dari token tersebut (kolom `tokenHash`), bukan token aslinya.
- **Alasan:** Jika database bocor, penyerang tidak dapat langsung menggunakan nilai yang tersimpan sebagai cookie — mereka harus menemukan pra-gambar SHA-256. Pendekatan ini tidak memerlukan secret eksternal sehingga `.env` tidak perlu variabel tambahan.

### Cookie sesi

- **Keputusan:** `httpOnly: true`, `sameSite: "lax"`, `path: "/"`, `maxAge: 7 hari`. Flag `secure` hanya di-set di production (`NODE_ENV === "production"`).
- **Alasan:** `httpOnly` mencegah pembacaan lewat JavaScript. `sameSite: "lax"` cukup untuk aplikasi web biasa (tanpa kebutuhan cross-site POST). `secure` dimatikan di development agar bisa dicoba di `http://localhost`.

### Data yang disimpan

- **Keputusan:** Tabel `User` hanya menyimpan `email` (dalam huruf kecil) dan `passwordHash` (bcrypt). Tidak ada nama, NIM, foto profil, atau data pribadi lain.
- **Alasan:** Prinsip minimal data sesuai SPESIFIKASI.md. Email dinormalisasi (huruf kecil, tanpa spasi) sebelum disimpan dan sebelum pengecekan login.

### Role admin

- **Keputusan:** Kolom `role` di tabel `User`, nilai `"user"` (default) atau `"admin"`. Akun admin dibuat/diperbarui lewat `npm run seed:admin <email> <password>` (tidak ada pendaftaran admin lewat UI).
- **Alasan:** Halaman `/admin` hanya perlu satu level tambahan di atas user biasa. Tidak ada UI manajemen pengguna agar lingkup tetap minimal.

### Pre-test vs post-test

- **Keputusan:** Pre-test dan post-test menggunakan soal yang sama (`content/soal.json`). Pre-test hanya menampilkan skor total; post-test menampilkan skor + perbandingan dengan pre-test + pembahasan jawaban benar.
- **Alasan:** Desain quasi-eksperimen: soal sama memudahkan perbandingan skor. Pembahasan di post-test memberi nilai edukasi tambahan.

### Penyimpanan skor

- **Keputusan:** `TestScore` menyimpan setiap pengiriman tes (pre/post bisa diulang). Untuk pre-test, skor yang ditampilkan adalah skor pertama; untuk post-test, skor yang ditampilkan adalah skor terbaru. Halaman admin menampilkan rata-rata seluruh pengguna.
- **Alasan:** Menyimpan semua sesi memungkinkan analisis lebih lanjut tanpa mengubah skema. Aturan "pre = pertama, post = terbaru" mencerminkan logika quasi-eksperimen paling sederhana.

### Jumlah soal

- **Keputusan:** 10 soal per tes (sesuai FASE-3-4.md §4.3). Tiap soal menampilkan satu referensi; pengguna memilih "Asli" atau "Bermasalah".
- **Alasan:** 10 soal cukup untuk mengukur pemahaman awal vs. akhir tanpa terlalu lama.

### Halaman riwayat — panel detail inline

- **Keputusan:** Detail tiap referensi dalam riwayat ditampilkan sebagai panel yang bisa dibuka/ditutup di bawah baris tabel, bukan halaman terpisah.
- **Alasan:** Lebih cepat untuk menelusuri beberapa referensi sekaligus; menghindari navigasi bolak-balik.

### Soal tes — konten ditulis tim, bukan AI

- **Keputusan:** Soal di `content/soal.json` wajib di-review dan disetujui oleh anggota tim sebelum di-commit ke `main`.
- **Alasan:** SPESIFIKASI.md melarang AI mengarang konten tes secara mandiri. Referensi fixture di `tests/fixtures/` dipakai sebagai bahan acuan, namun keputusan final ada di tangan tim.

## 2026-12-01 — Integrasi Fase 2 + Fase 4 dan perbaikan hasil review PR #5

Dikerjakan Anggota A karena Anggota B sedang berhalangan.

- **Keputusan:**
  - **Tes hanya sekali.** Pre-test dan post-test masing-masing hanya bisa dikerjakan sekali, dan post-test baru terbuka setelah pre-test. Aturan dicek di server (`checkSubmissionAllowed` di `submitTestAction`), bukan hanya disembunyikan di tampilan. Halaman admin memakai skor pre-test **pertama** dan post-test **pertama**. Ini **menggantikan** keputusan "Penyimpanan skor" (2026-11-27) yang membolehkan tes diulang dan memakai skor post-test terbaru.
  - **Build.** Halaman `/edukasi` membungkus pembacaan `content/edukasi.json` dalam `<Suspense>`, karena dengan `cacheComponents` pembacaan data async di luar Suspense menggagalkan `npm run build`.
  - **Akun admin.** `npm run seed:admin` membaca `ADMIN_EMAIL` dan `ADMIN_PASSWORD` dari `.env` (sesuai `.env.example`); argumen baris perintah tetap bisa dipakai sebagai alternatif.
  - **Tipe riwayat.** `src/lib/history.ts` memakai tipe `CheckResult` langsung dari engine, tidak lagi salinannya.
  - **Lockfile.** `package-lock.json` dibuat ulang saat menggabungkan `main`, sehingga `npm ci` kembali berjalan.
- **Alasan:** Setelah melihat pembahasan di post-test, pengguna bisa mengulang sampai nilai sempurna, sehingga angka "peningkatan" pre vs post yang dipakai sebagai bukti di laporan tidak lagi valid. Build produksi wajib lulus karena demo memakai build. `npm ci` yang gagal membuat anggota baru atau komputer demo tidak bisa memasang proyek dari nol.
- **Masih terbuka:** isi `content/soal.json` perlu dikonfirmasi tim. SPESIFIKASI.md mewajibkan soal ditulis tim, dan soal "bermasalah" idealnya diambil dari keluaran ChatGPT sungguhan yang sudah dicek manual. Kunci jawaban saat ini sudah dicek benar: 5 soal "asli" berasal dari fixture terverifikasi, dan 4 DOI soal "bermasalah" memang tidak terdaftar di Crossref.

## 2026-12-01 — Fase 3: halaman Cek, Detail, dan koreksi

Dikerjakan Anggota A karena Anggota B sedang berhalangan.

- **Keputusan:**
  - **Akses.** Halaman Cek (`/`) wajib login, dan baru bisa dipakai setelah pre-test selesai. Aturan dicek di halaman **dan** di `POST /api/check`.
  - **Pemanggilan engine.** Halaman Cek memanggil satu Route Handler `POST /api/check` yang menjalankan `checkReferences` dan mengirim progres bertahap (newline-delimited JSON, `src/lib/check-stream.ts`). Server action tidak dipakai untuk pengecekan utama karena menurut dokumentasi Next.js 16 server action dari browser dijalankan satu per satu; Route Handler memungkinkan pengecekan paralel (tetap maksimal 3 permintaan ke Crossref lewat satu klien Crossref per server).
  - **Riwayat.** Setiap pengecekan otomatis tersimpan ke `CheckHistory`. "Cek ulang" setelah koreksi mengganti hasil entri itu di riwayat, sehingga riwayat menyimpan hasil terakhir yang sudah dikoreksi.
  - **Koreksi.** Form koreksi di panel Detail (`CorrectionPanel`) hanya muncul di halaman Cek; halaman Riwayat tetap baca saja. Server membaca hasil parsing asli dari riwayat milik pengguna sendiri, bukan dari browser, lalu menerapkan koreksi (`applyCorrection`, panjang isian dibatasi).
  - **Session.** `getCurrentUser` menunggu `connection()` sebelum membandingkan waktu kedaluwarsa session. Tanpa ini, `cacheComponents` menolak `new Date()` saat pengguna sudah login, sehingga Navbar error di semua halaman. Bug ini tidak terlihat di `npm run build` karena build berjalan tanpa login.
- **Alasan:** Login dan pre-test lebih dulu menjaga validitas perbandingan pre/post-test. Membaca data asli dari server mencegah isi riwayat dimanipulasi dari browser.
- **Diuji di browser (DEMO_MODE):** daftar → diarahkan ke pre-test → halaman Cek menolak sebelum pre-test → pre-test → tempel 15 referensi fixture → progres → hasil 11 Cocok / 3 Cocok Sebagian / 1 Tidak Ditemukan (sama dengan CLI) → Detail → Koreksi → Cek ulang → riwayat ikut berubah.
- **Catatan untuk demo (Fase 6):** query pencarian disusun dari field hasil koreksi, jadi koreksi menghasilkan query baru. Dalam `DEMO_MODE`, query yang belum pernah direkam akan berlabel "Tidak Ditemukan" dengan alasan "Mode demo: data referensi ini belum ada di cache". Skenario demo yang memakai koreksi perlu direkam ke cache lebih dulu.

## 2026-12-01 — Soal tes dikonfirmasi ditulis Anggota B

- **Keputusan:** Isi `content/soal.json` dikonfirmasi ditulis oleh Anggota B. Pembahasan soal q4 (Vaswani) ditambah catatan bahwa CekRef memberi label Cocok Sebagian karena Crossref mencatat versi dengan tahun 2025 (perilaku yang terekam di integration test).
- **Alasan:** Supaya peserta tidak bingung ketika label CekRef berbeda dengan kunci jawaban, sekaligus menegaskan bahwa label perlu dibaca bersama alasannya.
- **Masih terbuka:** lima soal "asli" sama dengan referensi fixture yang dipakai untuk uji dan mungkin untuk demo. Sebaiknya diganti dengan referensi asli lain yang tidak dipakai di demo maupun di `data/testset.json`, agar skor post-test tidak naik karena peserta sudah melihat referensinya.

## 2026-12-01 — Sumber referensi bermasalah diperluas dari ChatGPT ke alat AI generatif lain

Menyesuaikan SPESIFIKASI.md Bagian 6, yang sebelumnya menyebut referensi bermasalah "dari ChatGPT".

- **Keputusan:** Kandidat referensi bermasalah untuk `data/testset.json` dikumpulkan dari beberapa alat AI generatif (ChatGPT, Gemini, DeepSeek, dan sejenisnya), memakai prompt bergaya mahasiswa, satu chat baru per putaran, dengan pencarian web dan memori dimatikan bila memungkinkan. Setiap putaran (alat, model, status pencarian, hasil) dicatat di `data/verifikasi-testset.md`. Label tetap ditentukan lewat cek manual, bukan dengan CekRef.
- **Alasan:** ChatGPT tanpa pencarian web menolak memberi referensi dalam 3 dari 3 percobaan (putaran 1, 1b, 1c), termasuk untuk topik umum, dan hanya memberi kata kunci atau template kosong. Gemini memakai pencarian secara otomatis, sehingga hasilnya cenderung asli. DeepSeek dengan pencarian mati memberi 10 sitasi lengkap disertai peringatan bahwa akurasinya tidak dijamin, yaitu kondisi yang dihadapi mahasiswa saat memakai AI tanpa verifikasi. Mengakali penolakan ChatGPT dengan trik tidak dilakukan karena hasilnya tidak lagi mewakili pemakaian nyata.
- **Catatan untuk laporan:** Perilaku menolak pada ChatGPT versi terbaru adalah temuan tersendiri: masalah sitasi karangan tidak hilang, tetapi bergantung pada alat dan pengaturan yang dipakai mahasiswa.

## 2026-12-07 — Verifikasi kedua lewat Google Scholar dan penambahan referensi asli tanpa DOI Crossref

- **Keputusan:** (1) Label `problematic` C08–C62 tidak hanya bersandar pada doi.org dan Crossref/OpenAlex, tetapi juga dicek manual di Google Scholar; hasil tiap entri dicatat di `data/verifikasi-testset.md`. Garuda tidak bisa diakses saat pengecekan, dan hal itu dicatat di setiap baris. (2) Karena hasil pelabelan awal tidak seimbang (30 `real` vs 57 `problematic`), tim menambah sekitar 25 referensi asli (Bagian P2, mulai P26) dari jurnal SINTA non-UGM, minimal 15 di antaranya tanpa DOI Crossref.
- **Alasan:** CekRef mencari ke Crossref. Kalau label `problematic` diberikan hanya karena entri tidak ada di Crossref, evaluasi menjadi melingkar dan recall terlihat bagus tanpa benar-benar teruji. Hampir semua referensi `real` awal punya DOI Crossref, sehingga kasus terpenting, yaitu artikel asli yang tidak ada di Crossref (SPESIFIKASI.md prinsip 1), belum teruji. Mengurangi entri `problematic` tidak dipilih karena justru memperkecil data tanpa menutup celah itu.
- **Temuan:** Di C46 judul yang dikarang AI ternyata ada, tetapi penulis, tahun, dan jurnalnya berbeda. Ini contoh sitasi bermasalah yang tidak bisa dideteksi hanya dari judul.
- **Pelaksanaan (2026-12-07):** Perplexity tidak berhasil menemukan artikel yang memenuhi syarat. Kandidat P26–P50 akhirnya dikumpulkan oleh Claude Code: mencari jurnal informatika tanpa DOI di Garuda, membaca metadata dari halaman artikel di situs jurnal (`citation_*`), memilih 25 artikel bergiliran per jurnal (5 jurnal, bukan dipilih satu per satu), lalu memformatnya ke APA/IEEE dengan skrip. Ini bukan mengarang isi testset, karena setiap kandidat menunjuk ke artikel nyata. Labelnya tetap ditentukan tim lewat cek manual, dan langkah pengumpulan dicatat di Bagian P2 lembar verifikasi. SPESIFIKASI.md Bagian 6 disesuaikan: kandidat boleh dikumpulkan dengan bantuan alat asalkan caranya dicatat.
- **Catatan:** "Garuda tidak bisa diakses" saat cek Scholar ternyata karena Garuda pindah domain ke `garuda.kemdiktisaintek.go.id`. Tautan di lembar sudah diperbarui.

## 2026-12-08 — `data/testset.json` dibuat dari lembar verifikasi dengan konverter

- **Keputusan:** `data/testset.json` tidak disalin tangan, tetapi dibuat dengan `npm run testset:build` dari `data/verifikasi-testset.md`. Konverter hanya menyalin teks sitasi dan label yang dicentang tim, membuang entri berlabel `buang`, dan berhenti tanpa menulis apa pun kalau ada entri tanpa label, dengan dua label, atau dengan teks ganda. Sebuah test memastikan `testset.json` selalu sama dengan isi lembar.
- **Hasil:** 111 entri (54 `real`, 57 `problematic`); P42 dibuang karena publikasi ganda. Field `source` berisi kode entri dan asalnya (misalnya "C08 · DeepSeek, pencarian mati, putaran 1e"), sehingga setiap entri bisa dilacak ke buktinya di lembar.
- **Alasan:** Menyalin 111 entri dengan tangan rawan salah ketik, padahal teks sitasi adalah input uji. Konverter yang diuji membuat hubungan lembar → testset bisa diperiksa ulang oleh siapa pun.

## 2026-12-08 — Fase 5: evaluasi dengan `npm run eval`

- **Cara kerja:** Crossref ditanya sekali per entri testset (hasil masuk cache SQLite), lalu kedua metode judul (Jaro-Winkler dan Jaccard) dan ambang Cocok 0.55–0.90 dihitung ulang tanpa jaringan. Kelas positif adalah "bermasalah", yaitu label apa pun selain Cocok. Entri yang gagal dicek ke Crossref dilaporkan terpisah dan tidak dihitung. Pemilihan rekomendasi: F1 tertinggi; bila seri, FP paling sedikit (prinsip 1), lalu ambang terdekat dengan config sekarang. Skrip tidak mengubah `src/config.ts`. Run pertama memakai jaringan: 111 entri dalam 1 menit 43 detik (rata-rata sekitar 0.9 detik per entri, paralel maksimal 3), dengan `CROSSREF_MAILTO` kosong.
- **Bug yang ditemukan evaluasi:** C23 dan C36 (label tim `problematic`) mendapat Cocok dengan skor 100% dan 99%. Ternyata kandidat terbaiknya adalah catatan **nomor terbitan** jurnal di Crossref (mis. DOI `10.15294/jg.v18i2`) yang tidak punya judul maupun penulis, sehingga skor hanya dihitung dari tahun dan nama jurnal. Perbaikan: `pickBest` melewati kandidat tanpa judul bila input punya judul (ada unit test). Sebelum perbaikan (110 entri dinilai): F1 0.786, FN 2. Sesudah perbaikan (111 entri): F1 0.797, precision 0.663, recall 1.000, FP 29, FN 0. Label tim tidak diubah; justru label tim yang menunjukkan bug ini.
- **Hasil:** Jaro-Winkler dengan ambang 0.85 (config sekarang) memberi F1 tertinggi, jadi ambang Cocok dan metode judul **tidak perlu diubah**. Jaccard selalu sedikit lebih rendah (F1 terbaik 0.786, FP 31).
- **Keterbatasan yang terlihat:** Semua 24 referensi asli tanpa DOI (P26–P50) tidak terkonfirmasi, karena artikelnya memang tidak ada di Crossref. Lima referensi asli lain juga tidak terkonfirmasi: P04 dan P07 (DOI belum terdaftar), P05 dan P23 (tanpa DOI), dan P11 (sitasi memakai judul alternatif berbahasa Inggris). Jadi FP terutama berasal dari cakupan Crossref, bukan dari ambang. Ini mendukung prinsip 1: label terendah harus "Tidak Ditemukan di Database", bukan "palsu".
- **Ambang Cocok Sebagian:** dibiarkan terbuka di sini dan diputuskan pada entri berikutnya.
- **Catatan kehati-hatian:** Ambang dipilih dari data yang sama dengan data pengujiannya (111 entri), jadi angkanya cenderung optimistis.

## 2026-12-08 — Ambang Cocok Sebagian dinaikkan dari 0.60 ke 0.70

- **Keputusan:** `thresholds.partial` di `src/config.ts` diubah dari 0.60 menjadi 0.70 (diputuskan Adie setelah membaca laporan evaluasi). Ambang Cocok (0.85), metode judul (Jaro-Winkler), dan ambang "DOI mengarah ke artikel lain" (0.60) tidak berubah.
- **Alasan:** Dengan 0.60, 19 referensi asli dan 32 referensi bermasalah tampil sebagai Cocok Sebagian. Kebanyakan karena CekRef menemukan artikel **lain** yang judulnya agak mirip, sehingga pengguna bisa mengira referensinya hampir benar. Dengan 0.70, angkanya turun menjadi 2 dan 12, dan sisanya tampil sebagai Tidak Ditemukan di Database. Label Cocok Sebagian jadi lebih jujur: biasanya artinya memang artikel yang sama dengan detail yang berbeda.
- **Dampak:** Precision, recall, dan F1 tidak berubah (F1 0.797, FP 29, FN 0), karena kedua label sama-sama dihitung "ditandai". Laporan `reports/eval-2026-12-08.md` dijalankan ulang dari cache dengan config baru. Test integrasi ikut disesuaikan: entri 12 (halaman WHO yang dicocokkan Crossref ke artikel lain) sekarang Tidak Ditemukan, bukan Cocok Sebagian.
- **Catatan:** Ambang 0.75 menurunkan angka problematic → Cocok Sebagian lebih jauh (12 → 3), tetapi dipilih 0.70 sebagai langkah yang lebih hati-hati karena ambang ini juga dipilih dari data uji yang sama.

## 2026-12-08 — Fase 6: review bug, crash, dan keamanan

- **Cara review:** Kode server (API cek, server action, auth, sesi, riwayat) dibaca, lalu engine dicoba dengan 13 input aneh: kosong, spasi saja, emoji, teks Arab, karakter null, satu kata 19.000 karakter, 2.000 penulis, 10.000 tanda kurung, dan DOI rusak. Tidak ada yang membuat crash, dan input 10 MB ditolak validasi dalam 12 ms. Temuan dilaporkan dulu ke tim, lalu Adie memilih yang diperbaiki.
- **Diperbaiki:**
  1. Font Google (`next/font/google`) diganti font sistem, karena `npm run build` gagal tanpa internet. Ini penting untuk laptop demo.
  2. `POST /api/check` sekarang menolak body di atas sekitar 120 KB (HTTP 413) sebelum isinya dibaca ke memori. Sebelumnya seluruh body dibaca dulu, baru divalidasi.
  3. Jenis tes (`pre` / `post`) dari browser sekarang dicek di server, sehingga skor dengan jenis sembarang tidak bisa disimpan.
  4. Argumen "Cek ulang" dari browser (id riwayat, nomor entri, isi form) divalidasi, sehingga kiriman rusak mendapat pesan yang rapi, bukan error server.
  5. Login dengan email yang tidak terdaftar tetap menjalankan bcrypt, sehingga waktu respons tidak membocorkan email mana yang terdaftar.
- **Dicatat sebagai keterbatasan (tidak diperbaiki):** tidak ada batas percobaan login (brute force); 5 kerentanan `npm audit` di alat pengembangan (Prisma CLI, cross-spawn, ws), bukan di jalur permintaan web; dan baris berisi nomor saja (`1.` lalu `2.`) dianggap entri dan tetap ditanyakan ke Crossref. Semuanya di luar lingkup MVP atau berisiko kecil untuk aplikasi kelas.
- **Verifikasi:** unit test untuk setiap perbaikan, lalu uji di browser dengan akun uji sementara (dihapus lagi dari `dev.db`): body 500 KB ditolak dengan 413, JSON rusak dengan 400, pengecekan normal dan cek ulang tetap berjalan, dan log server bersih.

## 2026-12-08 — Fase 6: skenario demo dari referensi DeepSeek, bukan ChatGPT

- **Keputusan:** `demo/skenario.txt` berisi 8 referensi: 3 referensi asli dari `tests/fixtures/references.txt` (Schmidhuber, Radianti dkk., Vaswani dkk.) dan 5 referensi bermasalah buatan DeepSeek yang sudah dicek manual tim (C10, C11, C13, C08, C34 dari `data/verifikasi-testset.md`). Jawaban Crossref-nya direkam ke `demo/crossref-cache.json` (`npm run demo:record`) dan dimasukkan ke cache dengan `npm run demo:load`. Test `tests/integration/demo.test.ts` memastikan semua entri terjawab tanpa jaringan dan labelnya: 2 Cocok, 2 Cocok Sebagian, 4 Tidak Ditemukan.
- **Alasan:** Rencana Fase 6 (SPESIFIKASI.md Bagian 10) menyebut 5 referensi buatan ChatGPT. Pada 8 Des 2026, ChatGPT versi web di peramban (penelusuran web mati) dua kali tidak menghasilkan referensi karangan: sekali menolak karena tidak bisa memverifikasi DOI, sekali hanya mengutip tiga buku asli. Daripada mencari ulang, dipakai referensi DeepSeek yang labelnya sudah terverifikasi. Konsekuensinya, lima entri demo juga ada di set uji. Ini tidak memengaruhi angka evaluasi, karena demo bukan alat ukur, dan dicatat terbuka di `demo/README.md`.
- **Keterbatasan yang terlihat:** Jaro-Winkler bisa memberi kemiripan sekitar 0.70 untuk judul yang tidak berhubungan, terutama bila awal judulnya sama. Contohnya: buku asli Giarratano & Riley (2005) mendapat Cocok Sebagian 74% karena dicocokkan dengan "Principles of Services Marketing, 4th ed." (2005), dan judul tentang Snort dinilai 75% mirip dengan judul tentang klasifikasi citra burung (C34). Buku-buku itu tidak dimasukkan ke skenario demo. Algoritma tidak diubah di Fase 6, karena perubahannya perlu evaluasi ulang. Ini kandidat perbaikan berikutnya, misalnya memakai Jaccard sebagai pemeriksa kedua untuk judul.
- **Catatan:** `npm run demo:load` menimpa entri cache yang sama di `dev.db` dengan versi rekaman. Evaluasi dijalankan ulang sesudahnya dan hasilnya tidak berubah (F1 0.797, FP 29, FN 0).

## 2026-12-08 — CLAUDE.md dan PROMPTS.md dilebur ke `docs/SPESIFIKASI.md`

- **Keputusan:** Isi `CLAUDE.md` (spesifikasi, Bagian 1–9) dan `PROMPTS.md` (prompt per fase, sekarang Bagian 10) digabung menjadi satu dokumen publik, [SPESIFIKASI.md](SPESIFIKASI.md). Penomoran bagian dipertahankan, sehingga rujukan lama seperti "Bagian 6" tetap benar. Semua rujukan di dokumen dan komentar kode diarahkan ke dokumen baru. Kedua file asli tidak lagi di-commit (`.gitignore`), tetapi tetap disimpan di laptop pengembang karena `CLAUDE.md` dibaca otomatis oleh Claude Code.
- **Alasan:** Folder utama repo lebih rapi, dan spesifikasi serta rencana fase cukup dibaca di satu tempat. Penggunaan Claude Code tetap tercatat terbuka di SPESIFIKASI.md Bagian 8 dan 10, PANDUAN-TIM.md, dan dokumen ini. Versi lama kedua file masih ada di riwayat Git hingga commit `6bfedf2`.
- **Catatan:** Bila spesifikasi berubah, perbarui SPESIFIKASI.md dan salinan lokal `CLAUDE.md` bersama-sama.
- **Tambahan:** `AGENTS.md` juga tidak lagi di-commit. File itu dibuat dan diperbarui otomatis oleh `next dev` (blok aturan Next.js untuk agen AI), jadi selalu muncul lagi di laptop dan tidak perlu disimpan di repo. Isinya diringkas di SPESIFIKASI.md Bagian 9. Opsi `agentRules: false` di `next.config` tidak dipakai, karena opsi itu justru menghapus blok aturan dari `AGENTS.md` lokal yang dibaca Claude Code.

## 2026-12-08 — Identitas visual baru: mesin tik, marun, dan cap stempel

- **Keputusan:** Tampilan diganti dari gaya template abu-abu (kartu putih membulat dengan bayangan) ke identitas sendiri. Paletnya terinspirasi situs arsip artikel ilmiah: kertas abu muda `#F7F7F7`, pita `#E9E9E9`, marun `#8A1212`, mustard `#D9A520`, hijau `#2D6A4F`, abu `#646464`. Semua teks memakai satu font mesin tik (Courier New, font sistem). Label hasil ditampilkan sebagai cap stempel, dan hasil ditata sebagai daftar bernomor `[1]`, `[2]` seperti sitasi IEEE. Hanya palet dan gaya huruf yang diambil; logo, gambar, dan slogan situs rujukan tidak dipakai.
- **Aturan warna:** Marun hanya untuk identitas dan aksi (nama CekRef, tombol, tautan, focus ring). Label, tanda perbedaan data di Detail, dan pesan error tidak pernah memakai marun, sesuai prinsip "tidak menuduh" di `docs/UI.md` bagian 1. "Tidak Ditemukan di Database" tetap abu.
- **Keterbacaan:** Ukuran dasar huruf dinaikkan sedikit (17px), karena Courier New tipis. Daftar hasil memakai satu susunan untuk semua ukuran layar. Di bawah 1024px, cap pindah ke atas judul dan tabel perbandingan ditumpuk per data. Kontras teks abu di atas pita minimal 4,7:1.
- **Alasan:** Tim ingin tampilan yang tegas, cepat dibaca, dan terasa sebagai alat untuk artikel ilmiah, bukan hasil template. Teks tombol dan label resmi tidak berubah, sehingga panduan demo tetap berlaku (2 hijau, 2 kuning, 4 abu-abu).

## 2026-12-09 — Tanda mode demo di bawah navbar dihapus

- **Keputusan:** Pita "Mode demo: data dibaca dari cache, tanpa internet." di bawah navbar dihapus atas permintaan tim. Saat `DEMO_MODE=true`, tampilan CekRef sekarang sama dengan mode normal.
- **Yang tidak berubah:** Perilaku `DEMO_MODE` tetap sama: hanya membaca cache dan tidak memanggil jaringan. Entri yang belum ada di cache tetap mendapat alasan "Mode demo: data referensi ini belum ada di cache.", karena alasan itu menjelaskan hasil per entri, bukan tanda di layar.
- **Konsekuensi:** Tidak ada lagi cara melihat dari layar apakah mode demo aktif. Sebelum presentasi, periksa `DEMO_MODE=true` di `.env` dan lakukan uji dengan Wi-Fi mati (`demo/README.md`).
