# CekRef — Spesifikasi Proyek

> Spesifikasi resmi proyek CekRef: tujuan, prinsip, arsitektur, lingkup, evaluasi, keamanan, cara kerja (Bagian 1–9), dan rencana per fase (Bagian 10). Proyek ini dikerjakan bersama Claude Code. Di laptop pengembang, Bagian 1–9 juga disimpan sebagai `CLAUDE.md` (tidak di-commit) yang dibaca otomatis oleh Claude Code di setiap sesi, dan Bagian 10 sebagai `PROMPTS.md`. Bila ada keputusan baru, perbarui dokumen ini dan salinan lokalnya, lalu catat di [DECISIONS.md](DECISIONS.md).

## 1. Ringkasan

**CekRef: Sistem Verifikasi Keaslian Daftar Pustaka Berbasis Pencocokan Metadata untuk Literasi Sumber Ilmiah Mahasiswa.**

Aplikasi web tempat mahasiswa menempelkan daftar pustaka (APA 7 / IEEE). Sistem memecah tiap entri, mencocokkannya ke Crossref, lalu memberi status **Cocok**, **Cocok Sebagian**, atau **Tidak Ditemukan di Database** beserta perbandingan per field dan penjelasan edukatif.

Konteks: capstone mata kuliah Literasi Digital, prodi Teknik Informatika, tim 2 orang (pembagian tugas di [PANDUAN-TIM.md](PANDUAN-TIM.md)), waktu < 4 minggu. Penilaian menekankan **demo yang berjalan mulus** serta **dokumentasi & proses** (Git, testing, arsitektur). Komponen inti (parser, algoritma kemiripan, skor) **harus ditulis sendiri**, bukan memakai library siap pakai.

## 2. Prinsip yang tidak boleh dilanggar

1. **Jangan pernah melabeli referensi sebagai "palsu".** Label terendah adalah "Tidak Ditemukan di Database". Banyak jurnal Indonesia tidak punya DOI Crossref.
2. **Jalur utama harus deterministik.** Tidak ada LLM/AI API di jalur pengecekan utama.
3. **Demo tidak boleh bergantung pada internet.** Semua hasil Crossref di-cache; ada mode demo yang membaca dari cache saja.
4. **Algoritma inti ditulis sendiri** (parser, normalisasi, Jaro-Winkler, Jaccard, skor). Boleh library untuk hal umum (framework, ORM, UI, testing, hashing password).
5. **Setiap fungsi inti wajib punya unit test** sebelum dipakai UI.
6. **Jangan menambah fitur di luar Bagian 5** tanpa diminta.
7. Teks antarmuka berbahasa **Indonesia**. Kode, nama variabel, dan komentar dalam bahasa Inggris.

## 3. Tech stack

> GANTI bagian ini bila tim lebih menguasai stack lain (misalnya Laravel), lalu beri tahu Claude Code.

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite (file lokal, mudah untuk demo)
- Vitest untuk unit & integration test
- Autentikasi sederhana: email + password (bcrypt), session cookie httpOnly
- Konfigurasi lewat `.env` (`CROSSREF_MAILTO`, `DATABASE_URL`, `DEMO_MODE`)

## 4. Arsitektur engine

```
input teks
 → splitter      : pisahkan daftar menjadi entri (baris kosong / penomoran [1] / 1.)
 → parser        : deteksi gaya (APA/IEEE) → { authors[], year, title, venue, doi, raw }
 → normalizer    : lowercase, hapus tanda baca & diakritik, rapikan spasi, normalisasi nama penulis
 → lookup        : (a) jika ada DOI → GET /works/{doi}
                   (b) jika tidak / DOI gagal → GET /works?query.bibliographic=<raw>&rows=5
                   cek cache dulu; simpan respons ke cache
 → matcher       : bandingkan field input vs tiap kandidat, pilih skor tertinggi
 → classifier    : terapkan aturan & ambang → label + daftar alasan
```

Struktur folder yang diharapkan: `src/engine/{splitter,parser,normalizer,similarity,matcher,classifier}.ts`, `src/lib/crossref.ts`, test di `tests/engine/`.

### Similarity (tulis sendiri)
- `jaroWinkler(a, b)` → 0..1
- `jaccardTokens(a, b)` → 0..1 (token kata setelah normalisasi)
- Skor judul memakai metode yang dipilih lewat config (`TITLE_METHOD = "jw" | "jaccard"`) agar keduanya bisa dibandingkan saat evaluasi.

### Skor berbobot (nilai awal, disetel ulang saat evaluasi)
| Field | Bobot | Cara hitung |
|---|---|---|
| Judul | 0.50 | similarity judul |
| Penulis | 0.25 | proporsi nama belakang penulis input yang ada di kandidat |
| Tahun | 0.15 | 1 jika sama, 0.5 jika selisih 1, else 0 |
| Venue | 0.10 | similarity nama jurnal/konferensi |

Field yang kosong di input → bobotnya dibagi ulang ke field lain.

### Aturan label (ambang di file config, bukan hard-code)
- **Cocok**: skor ≥ 0.85
- **Cocok Sebagian**: 0.70 ≤ skor < 0.85 (awalnya 0.60, dinaikkan setelah evaluasi Fase 5), ATAU DOI valid tetapi judul mirip < 0.60 (alasan: "DOI mengarah ke artikel lain")
- **Tidak Ditemukan di Database**: skor < 0.70 atau tidak ada kandidat

Setiap hasil menyertakan `reasons[]` berbahasa Indonesia, mis. "Tahun berbeda (input 2021, database 2020)".

### Crossref
- Base URL `https://api.crossref.org`; sertakan `mailto` dari env (polite pool).
- Batasi konkurensi ≤ 3, timeout 8 detik, retry 1x dengan backoff; hormati header `x-rate-limit-*`.
- Tabel cache: kunci = DOI atau hash query; simpan JSON respons + waktu.

## 5. Lingkup fitur

### Wajib (MVP)
1. Halaman Cek: textarea → tombol Periksa → tabel hasil per entri (label berwarna, skor, alasan).
2. Detail entri: perbandingan field input vs database + tautan DOI.
3. Hasil parsing bisa dikoreksi pengguna lalu dicek ulang.
4. Halaman Edukasi: kenapa AI bisa mengarang sitasi + 3 langkah verifikasi manual.
5. Pre-test & post-test (10 soal: tandai referensi asli/bermasalah), skor tersimpan.
6. Login sederhana + riwayat pengecekan.
7. `DEMO_MODE=true` → hanya baca cache, tanpa panggilan jaringan.
8. Skrip evaluasi `npm run eval` (lihat Bagian 6).

### Tambahan (hanya bila MVP selesai & lolos test)
- Upload .docx → ekstrak bagian daftar pustaka
- Mode latihan "Asli atau Karangan?"
- Ekspor laporan PDF

## 6. Evaluasi

- Set uji di `data/testset.json`: `[{ raw, label: "real" | "problematic", source }]`. **Diisi manual oleh tim** (referensi asli diambil dari jurnal sungguhan termasuk SINTA, kandidatnya boleh dikumpulkan dengan bantuan alat seperti Perplexity atau skrip pencarian asalkan caranya dicatat; referensi bermasalah dari alat AI generatif seperti ChatGPT, Gemini, atau DeepSeek yang sudah dicek manual; alat, model, dan status pencarian web tiap putaran dicatat di `data/verifikasi-testset.md`). Claude Code tidak boleh mengarang isi set uji, dan label tidak boleh ditentukan dengan CekRef sendiri.
- `npm run eval` menghitung precision, recall, F1 (kelas positif = bermasalah, yakni label selain Cocok), confusion matrix, rata-rata waktu per entri, untuk kedua `TITLE_METHOD`. Output ke `reports/eval-<tanggal>.md`.

## 7. Keamanan & privasi

- Password di-hash bcrypt; session cookie httpOnly + sameSite.
- Validasi & batasi input (maks 50 entri / 20.000 karakter per pengecekan).
- Simpan data seminimal mungkin: email, hash password, riwayat cek, skor tes. Tidak ada nama lengkap / NIM kecuali diperlukan.
- Rahasia hanya di `.env`; `.env` masuk `.gitignore`, sediakan `.env.example`.

## 8. Cara kerja dengan Claude Code

- Kerjakan **satu fase per sesi**, sesuai urutan di Bagian 10.
- Sebelum menulis kode fase baru, tuliskan rencana singkat dan tunggu persetujuan.
- Setelah selesai: jalankan `npm test`, laporkan hasilnya, commit dengan pesan konvensional (`feat:`, `fix:`, `test:`, `docs:`).
- Catat keputusan penting di `docs/DECISIONS.md` (tanggal, keputusan, alasan) — dipakai untuk laporan.
- Setiap anggota commit dari akun Git/GitHub-nya sendiri, lewat branch per fitur dan Pull Request yang di-review anggota lain (lihat [PANDUAN-TIM.md](PANDUAN-TIM.md)). Jangan menambahkan baris `Co-Authored-By: Claude` pada commit.

## 9. Catatan Next.js

Next.js di proyek ini (v16) punya perubahan besar dibanding versi lama. Baca panduan di `node_modules/next/dist/docs/` sebelum menulis kode Next.js, dan perhatikan pemberitahuan deprecation. Aturan ini juga ditulis otomatis oleh `next dev` ke `AGENTS.md` di laptop pengembang; file itu tidak di-commit.

## 10. Rencana per fase

Proyek dikerjakan fase demi fase. Tiap fase dimulai dengan prompt di bawah ke Claude Code; Claude Code menulis rencana, tim menyetujui, lalu kode ditulis, diuji, dan di-commit. Jangan lanjut ke fase berikutnya sebelum test lulus dan tim paham apa yang dibuat.

Prompt ditulis apa adanya seperti yang dipakai. "CLAUDE.md" di dalamnya merujuk ke Bagian 1–9 dokumen ini. Penyimpangan dari rencana dicatat di [DECISIONS.md](DECISIONS.md), misalnya skenario demo Fase 6 yang akhirnya memakai referensi DeepSeek.

### Fase 0 — Setup (hari 1)

```
Baca CLAUDE.md. Siapkan proyek sesuai Bagian 3: Next.js + TypeScript + Tailwind + Prisma (SQLite) + Vitest, git init, .gitignore, .env.example, README berisi cara menjalankan. Buat struktur folder sesuai Bagian 4 dengan file kosong. Belum perlu fitur apa pun. Tunjukkan rencanamu dulu sebelum mengeksekusi.
```

### Fase 1 — Engine inti tanpa jaringan (hari 2–5)

```
Implementasikan splitter, parser (APA 7 dan IEEE), normalizer, dan similarity (jaroWinkler, jaccardTokens) sesuai CLAUDE.md Bagian 4. Tulis sendiri, tanpa library similarity. Buat unit test untuk masing-masing, termasuk kasus sulit: penulis > 3 orang, "et al.", judul dengan titik dua, DOI berbentuk URL, entri tanpa tahun, nama penulis Indonesia satu kata. Pakai contoh referensi di tests/fixtures/ yang akan aku sediakan. Jalankan npm test dan laporkan.
```
> Sebelum fase ini: siapkan 10–15 contoh referensi asli (APA & IEEE) di `tests/fixtures/references.txt`.

### Fase 2 — Crossref, cache, matcher, classifier (hari 6–9)

```
Implementasikan src/lib/crossref.ts (DOI lookup + query.bibliographic, mailto dari env, konkurensi ≤3, timeout, retry, cache di SQLite via Prisma) lalu matcher dan classifier sesuai CLAUDE.md Bagian 4, dengan ambang dan bobot di file config. Tambahkan DEMO_MODE yang hanya membaca cache. Test: mock respons Crossref untuk unit test; satu integration test end-to-end memakai fixture. Buat skrip CLI `npm run check -- file.txt` untuk menguji pipeline dari terminal sebelum ada UI.
```

### Fase 3 — UI utama (hari 10–13)

```
Buat halaman Cek dan halaman Detail sesuai CLAUDE.md Bagian 5 butir 1–3. UI bahasa Indonesia, sederhana dan jelas, label berwarna (hijau/kuning/abu-abu — jangan merah, karena "tidak ditemukan" bukan berarti palsu). Tampilkan progres saat pengecekan berjalan. Hasil parsing bisa diedit lalu dicek ulang.
```

### Fase 4 — Akun, riwayat, edukasi, pre/post-test (hari 14–17)

```
Implementasikan CLAUDE.md Bagian 5 butir 4–6 dan Bagian 7 (keamanan). Konten edukasi dan soal tes aku sediakan di content/; jangan mengarang soalnya. Simpan skor pre-test dan post-test per pengguna, dan buat halaman ringkasan admin sederhana yang menampilkan rata-rata skor pre vs post.
```
> Sebelum fase ini: tulis sendiri materi edukasi dan 10 soal tes di `content/`.

### Fase 5 — Evaluasi (hari 18–21)

```
Implementasikan `npm run eval` sesuai CLAUDE.md Bagian 6 memakai data/testset.json. Bandingkan TITLE_METHOD jw vs jaccard, lalu coba beberapa ambang (0.55–0.90) dan laporkan kombinasi dengan F1 terbaik dalam tabel. Jangan ubah config otomatis; tampilkan rekomendasi dan alasannya, aku yang memutuskan.
```
> Sebelum fase ini: isi `data/testset.json` (target 60–100 entri, separuh asli, separuh bermasalah yang sudah dicek manual).

### Fase 6 — Persiapan demo (hari 22–25)

```
Siapkan demo: isi cache untuk skenario demo (5 referensi buatan ChatGPT yang sudah aku siapkan di demo/), pastikan DEMO_MODE berjalan tanpa internet, rapikan README (cara install, arsitektur, cara evaluasi), buat docs/ARCHITECTURE.md dengan diagram alur dari CLAUDE.md Bagian 4. Lalu lakukan review: cari bug, kasus input yang membuat crash, dan celah keamanan, dan laporkan sebelum memperbaiki.
```

### Prompt cadangan yang sering berguna

- **Saat ada error:** `Ini error-nya: <tempel>. Cari akar masalahnya dulu, jelaskan, baru perbaiki. Jangan ubah hal lain.`
- **Supaya paham kode sendiri (penting untuk sesi tanya-jawab dosen):** `Jelaskan cara kerja src/engine/matcher.ts baris per baris seolah aku harus mempresentasikannya ke dosen. Lalu beri 5 pertanyaan yang mungkin ditanyakan dosen beserta jawabannya.`
- **Saat Claude Code mulai melebar:** `Berhenti. Kembali ke lingkup di CLAUDE.md Bagian 5. Apa yang kamu ubah di luar lingkup? Kembalikan.`
