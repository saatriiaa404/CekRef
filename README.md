# CekRef

Sistem verifikasi keaslian daftar pustaka berbasis pencocokan metadata untuk literasi sumber ilmiah mahasiswa.

Mahasiswa menempelkan daftar pustaka (APA 7 / IEEE), lalu CekRef memecah tiap entri, mencocokkannya ke Crossref, dan memberi status **Cocok**, **Cocok Sebagian**, atau **Tidak Ditemukan di Database**.

> Status proyek: **Fase 0–6 selesai**: halaman Cek dengan progres, detail, koreksi dan cek ulang; engine + Crossref + cache + `DEMO_MODE` (juga lewat `npm run check`); login, edukasi, pre/post-test, riwayat, dan halaman admin; evaluasi pada 111 referensi yang dicek manual (`npm run eval`, laporan di `reports/`); skenario demo tanpa internet di `demo/`.
>
> Anggota tim baru: mulai dari [docs/PANDUAN-TIM.md](docs/PANDUAN-TIM.md).

## Prasyarat

- Node.js 24 LTS (minimal 22.12, syarat Vitest 5)
- npm 10 atau lebih baru
- Git

## Cara menjalankan

1. Pasang dependensi (otomatis juga menjalankan `prisma generate`):

   ```bash
   npm install
   ```

2. Salin file konfigurasi, lalu isi `CROSSREF_MAILTO` dengan email aktif:

   ```bash
   cp .env.example .env
   ```

3. Buat database SQLite lokal (ulangi setiap ada migrasi baru setelah `git pull`):

   ```bash
   npm run db:migrate
   ```

4. (Opsional) Buat akun admin untuk halaman ringkasan skor: isi `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `.env`, lalu:

   ```bash
   npm run seed:admin
   ```

5. Jalankan server pengembangan, lalu buka <http://localhost:3000>:

   ```bash
   npm run dev
   ```

## Cara kerja singkat

```
teks → splitter → parser (APA/IEEE) → Crossref: DOI dulu, lalu pencarian bibliografis (lewat cache)
     → matcher (judul 0.50, penulis 0.25, tahun 0.15, venue 0.10) → classifier
     → Cocok (≥ 0.85) / Cocok Sebagian (≥ 0.70) / Tidak Ditemukan di Database
```

Semua algoritma inti (pemecah entri, parser, normalisasi, Jaro-Winkler, Jaccard, skor) ditulis sendiri. Penjelasan lengkap dengan diagram ada di [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Mode demo tanpa internet

Respons Crossref untuk skenario demo direkam di `demo/crossref-cache.json` (ikut di-commit). Di laptop yang akan dipakai presentasi:

1. Lakukan langkah 1–3 di "Cara menjalankan".
2. Masukkan rekaman demo ke cache SQLite:

   ```bash
   npm run demo:load
   ```

3. Set `DEMO_MODE=true` di `.env`, lalu jalankan `npm run dev`. CekRef sekarang hanya membaca cache dan tidak memanggil internet.
4. Daftar akun, kerjakan pre-test, lalu tempel isi `demo/skenario.txt` di halaman Cek.

Kalau skenario diubah, rekam ulang selagi online dengan `npm run demo:record`, lalu ulangi `npm run demo:load`. Urutan presentasi dan asal referensi demo ada di [demo/README.md](demo/README.md).

## Evaluasi

Set uji `data/testset.json` berisi 111 referensi (54 asli, 57 bermasalah) yang dicek dan dilabeli tim secara manual. Cara pengumpulannya dicatat di `data/verifikasi-testset.md`.

```bash
npm run eval
```

Skrip ini bertanya ke Crossref sekali per entri (hasilnya di-cache), lalu menghitung precision, recall, F1, dan confusion matrix untuk kedua metode judul (Jaro-Winkler dan Jaccard) pada ambang 0.55–0.90. Laporannya ditulis ke `reports/eval-<tanggal>.md`. Skrip tidak mengubah config; keputusan dicatat di `docs/DECISIONS.md`.

Hasil terakhir ([reports/eval-2026-12-08.md](reports/eval-2026-12-08.md)), dengan kelas positif = bermasalah:

| Metode judul | Ambang Cocok | Precision | Recall | F1 | FP | FN |
|---|---|---|---|---|---|---|
| Jaro-Winkler (dipakai) | 0.85 | 0.663 | 1.000 | 0.797 | 29 | 0 |

Tidak ada referensi bermasalah yang lolos sebagai Cocok. Hampir semua FP adalah referensi asli yang memang tidak terdaftar di Crossref (misalnya jurnal tanpa DOI), dan karena itu label terendah CekRef adalah "Tidak Ditemukan di Database", bukan "palsu".

## Mencoba pengecekan dari terminal

Periksa daftar pustaka di sebuah file teks (satu referensi per baris, dipisah baris kosong, atau bernomor `[1]`/`1.`):

```bash
npm run check -- tests/fixtures/references.txt
```

Hasilnya label (Cocok / Cocok Sebagian / Tidak Ditemukan di Database), skor, dan alasan per entri. Respons Crossref disimpan di cache `dev.db`, jadi pemeriksaan kedua bisa dijalankan tanpa internet dengan `DEMO_MODE=true` di `.env`.

## Perintah yang tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` / `npm start` | Build dan jalankan versi produksi |
| `npm test` | Jalankan semua test (Vitest) sekali |
| `npm run test:watch` | Jalankan test terus-menerus saat file berubah |
| `npm run lint` | Periksa gaya kode (ESLint) |
| `npm run typecheck` | Periksa tipe TypeScript |
| `npm run db:generate` | Buat ulang Prisma Client setelah `schema.prisma` berubah |
| `npm run db:migrate` | Terapkan perubahan skema ke database SQLite lokal |
| `npm run check -- <file.txt>` | Periksa daftar pustaka dari terminal |
| `npm run crossref:record` | Rekam ulang respons Crossref untuk fixture test (perlu internet) |
| `npm run demo:record` | Rekam respons Crossref untuk `demo/skenario.txt` ke `demo/crossref-cache.json` (perlu internet) |
| `npm run demo:load` | Masukkan rekaman demo ke cache SQLite agar demo jalan dengan `DEMO_MODE=true` |
| `npm run seed:admin` | Buat/perbarui akun admin dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `.env` |
| `npm run testset:build` | Buat ulang `data/testset.json` dari lembar `data/verifikasi-testset.md` |
| `npm run eval` | Evaluasi pada `data/testset.json` (precision, recall, F1, kedua metode judul) ke `reports/eval-<tanggal>.md`; run pertama perlu internet |

## Variabel lingkungan

| Nama | Keterangan |
|---|---|
| `DATABASE_URL` | Lokasi file SQLite, default `file:./dev.db` |
| `CROSSREF_MAILTO` | Email untuk polite pool Crossref |
| `DEMO_MODE` | `true` = hanya baca cache, tanpa internet |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Akun admin pertama, dipakai `npm run seed:admin` |

## Struktur folder

```
src/
  app/            Halaman Next.js (App Router)
  engine/         Inti pengecekan: splitter, parser, normalizer, similarity, matcher, classifier, check (pipeline)
  lib/            crossref.ts (klien Crossref), cache.ts, limiter.ts, db.ts, auth, riwayat
  eval/           Metrik dan laporan evaluasi (npm run eval)
  config.ts       Bobot, ambang, dan TITLE_METHOD
  generated/      Prisma Client hasil generate (tidak di-commit)
prisma/           schema.prisma dan migrasi
scripts/          CLI: npm run check, eval, testset:build, perekam Crossref, demo:load
tests/
  engine/, lib/, eval/  Unit test
  integration/    Test end-to-end (offline, memakai rekaman Crossref)
  fixtures/       Contoh referensi asli + rekaman respons Crossref
data/             Set uji evaluasi (testset.json)
content/          Materi edukasi dan soal pre/post-test
demo/             Skenario demo + rekaman Crossref-nya
reports/          Laporan `npm run eval` (eval-*.md di-commit sebagai bukti)
docs/             SPESIFIKASI.md, ARCHITECTURE.md, DECISIONS.md, PANDUAN-TIM.md, UI.md
```

## Teknologi

Next.js (App Router) + TypeScript, Tailwind CSS, Prisma 7 + SQLite (adapter libSQL), Vitest.

Spesifikasi lengkap dan rencana per fase ada di [docs/SPESIFIKASI.md](docs/SPESIFIKASI.md), dan catatan keputusan di [docs/DECISIONS.md](docs/DECISIONS.md).
