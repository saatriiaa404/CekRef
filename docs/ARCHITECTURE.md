# Arsitektur CekRef

Dokumen ini menjelaskan bagaimana CekRef memeriksa daftar pustaka, dari teks yang ditempel pengguna sampai label di layar. Spesifikasi aslinya ada di [SPESIFIKASI.md](SPESIFIKASI.md) Bagian 4, dan alasan setiap keputusan dicatat di [DECISIONS.md](DECISIONS.md).

## 1. Gambaran besar

```mermaid
flowchart LR
  U[Browser pengguna] -->|"POST /api/check<br/>server action"| S[Server Next.js<br/>src/app]
  S --> E[Engine pengecekan<br/>src/engine]
  E --> C[Klien Crossref<br/>src/lib/crossref.ts]
  C -->|cek dulu| K[(Cache SQLite<br/>tabel CrossrefCache)]
  C -->|bila belum ada<br/>dan DEMO_MODE mati| X[(Crossref API)]
  S --> D[(SQLite: User, Session,<br/>CheckHistory, TestScore)]
```

- **Engine (`src/engine/`)** berisi fungsi murni: tidak membaca database dan tidak memanggil jaringan sendiri. Semua algoritma inti (pemecah entri, parser, normalisasi, Jaro-Winkler, Jaccard, skor, label) ditulis sendiri tanpa library siap pakai.
- **Klien Crossref (`src/lib/crossref.ts`)** satu-satunya bagian yang bicara ke internet. Klien ini diberikan ke engine sebagai parameter, sehingga test bisa memakai rekaman respons tanpa jaringan.
- **Aplikasi web (`src/app/`)** menangani login, menyimpan riwayat, dan menampilkan hasil.

## 2. Alur pengecekan satu daftar pustaka

```mermaid
flowchart TD
  A["Teks daftar pustaka<br/>(maks. 50 entri / 20.000 karakter)"] --> B["splitter<br/>pisahkan entri: [1], 1., baris kosong,<br/>atau awal entri APA/IEEE"]
  B --> P["parser<br/>deteksi gaya APA / IEEE<br/>→ penulis, tahun, judul, venue, DOI"]
  P --> Q{"Ada DOI?"}
  Q -->|ya| R["GET /works/{doi}"]
  R -->|ditemukan| M
  R -->|tidak ditemukan| T
  Q -->|tidak| T["GET /works?query.bibliographic=...&rows=5<br/>(judul + nama belakang penulis + venue + tahun;<br/>teks mentah bila judul tidak terbaca)"]
  T --> M["matcher<br/>normalisasi lalu bandingkan tiap field<br/>dengan tiap kandidat, pilih skor tertinggi"]
  M --> L["classifier<br/>skor + aturan → label dan alasan"]
  L --> O["Cocok / Cocok Sebagian /<br/>Tidak Ditemukan di Database"]
```

Setiap permintaan ke Crossref lewat cache dulu. Hanya bila jawabannya belum ada di cache (dan `DEMO_MODE` mati) CekRef bertanya ke Crossref, lalu menyimpan jawabannya.

| Modul | Tugas |
|---|---|
| `splitter.ts` | Memecah teks menjadi entri. Penomoran `[n]` atau `n.` didahulukan, lalu baris kosong, lalu tebakan awal entri (nama penulis APA, tahun di awal, inisial IEEE + judul berkutip). |
| `parser.ts` | Mendeteksi gaya APA atau IEEE dan mengambil penulis, tahun, judul, venue, dan DOI. |
| `normalizer.ts` | Huruf kecil, hapus tanda baca dan diakritik, rapikan spasi, normalisasi nama belakang penulis. |
| `similarity.ts` | `jaroWinkler` (per karakter) dan `jaccardTokens` (per kata), keduanya 0..1. |
| `matcher.ts` | Menghitung skor berbobot per kandidat dan memilih yang tertinggi. Kandidat tanpa judul (misalnya catatan nomor terbitan jurnal) dilewati bila input punya judul. |
| `classifier.ts` | Menerapkan ambang dari `src/config.ts` dan menyusun `reasons[]` berbahasa Indonesia. Tidak pernah memakai kata "palsu". |
| `check.ts` | Merangkai semuanya. Langkah Crossref (`lookupCandidates`) dipisah dari penilaian (`judgeLookup`) supaya evaluasi bisa mencoba banyak setelan tanpa bertanya ulang ke Crossref. |

## 3. Skor dan label

Nilai di bawah adalah isi `src/config.ts` saat ini (setelah evaluasi Fase 5).

| Field | Bobot | Cara hitung |
|---|---|---|
| Judul | 0.50 | Kemiripan judul (Jaro-Winkler; bisa diganti Jaccard lewat `titleMethod`) |
| Penulis | 0.25 | Proporsi nama belakang penulis input yang ada di kandidat |
| Tahun | 0.15 | 1 bila sama, 0.5 bila selisih 1 tahun, selain itu 0 |
| Venue | 0.10 | Kemiripan nama jurnal/konferensi |

Field yang kosong di input tidak dihitung, dan bobotnya dibagi ulang ke field lain.

| Label | Aturan |
|---|---|
| **Cocok** | skor ≥ 0.85 |
| **Cocok Sebagian** | 0.70 ≤ skor < 0.85, atau DOI ditemukan tetapi kemiripan judul < 0.60 ("DOI mengarah ke artikel lain") |
| **Tidak Ditemukan di Database** | skor < 0.70, tidak ada kandidat, atau Crossref tidak bisa ditanya |

Label terendah sengaja bukan "palsu": banyak jurnal Indonesia tidak punya DOI Crossref. Evaluasi Fase 5 menunjukkan hal ini: semua 24 referensi asli tanpa DOI di set uji berakhir sebagai Tidak Ditemukan.

## 4. Klien Crossref, cache, dan `DEMO_MODE`

- **Cache.** Kunci `doi:<doi>` untuk pencarian DOI dan `query:<sha256>` untuk pencarian bibliografis. Isinya status HTTP (200 atau 404) dan JSON `message` dari Crossref. Jawaban 404 juga disimpan, supaya DOI yang tidak terdaftar tidak ditanyakan berulang-ulang.
- **Sopan ke Crossref.** Maksimal 3 permintaan sekaligus untuk seluruh server, batas waktu 8 detik, satu kali coba ulang dengan jeda, dan jeda tambahan mengikuti header `x-rate-limit-*`. `mailto` dari `CROSSREF_MAILTO` dikirim bila diisi.
- **Gagal tidak sama dengan tidak ditemukan.** Bila Crossref tidak bisa dihubungi, hasilnya diberi alasan "Crossref tidak dapat dihubungi", tidak di-cache, dan bisa dicoba lagi.
- **`DEMO_MODE=true`.** Klien hanya membaca cache dan tidak pernah memanggil jaringan. Entri yang belum ada di cache mendapat alasan "Mode demo".
- **Rekaman.** `npm run crossref:record` dan `npm run demo:record` menyimpan respons Crossref (hanya field yang dipakai engine) ke file JSON. Test integrasi memakai `tests/fixtures/crossref/cache.json`. Demo memakai `demo/crossref-cache.json`, yang dimasukkan ke cache SQLite dengan `npm run demo:load`, sehingga demo berjalan tanpa internet di laptop mana pun.

## 5. Aplikasi web

```mermaid
sequenceDiagram
  actor M as Mahasiswa
  participant F as Halaman Cek (CheckForm)
  participant A as POST /api/check
  participant E as Engine + Crossref
  participant DB as SQLite
  M->>F: tempel daftar pustaka, klik Periksa
  F->>A: { text }
  A->>DB: cek sesi + sudah pre-test?
  A->>A: validasi (50 entri / 20.000 karakter)
  A->>E: checkReferences(text)
  E-->>F: progress "3 dari 12" (NDJSON, bertahap)
  E-->>A: hasil semua entri
  A->>DB: simpan CheckHistory
  A-->>F: done + hasil + id riwayat
  M->>F: koreksi hasil pembacaan, Cek ulang
  F->>A: recheckAction (server action)
  A->>DB: ambil entri asli dari riwayat milik pengguna, ganti hasilnya
```

| Halaman | Isi |
|---|---|
| `/` | Halaman Cek: textarea, progres, tabel hasil, detail per entri, koreksi + cek ulang (wajib login dan sudah pre-test) |
| `/edukasi` | Kenapa AI bisa mengarang sitasi + 3 langkah verifikasi manual (`content/edukasi.json`) |
| `/tes`, `/tes/pre`, `/tes/post` | Pre-test dan post-test 10 soal (`content/soal.json`); masing-masing sekali, post-test setelah pre-test |
| `/riwayat`, `/riwayat/[id]` | Riwayat pengecekan milik pengguna yang login |
| `/masuk`, `/daftar` | Login dan pendaftaran |
| `/admin` | Rata-rata skor pre-test vs post-test seluruh peserta (khusus admin) |

**Data yang disimpan** (`prisma/schema.prisma`), sengaja seminimal mungkin:

| Tabel | Isi |
|---|---|
| `User` | email, hash bcrypt password, peran (`user` / `admin`) |
| `Session` | hash SHA-256 token sesi dan waktu kedaluwarsa (7 hari); token aslinya hanya ada di cookie |
| `CheckHistory` | hasil pengecekan (JSON) per pengguna |
| `TestScore` | skor dan jawaban pre-test / post-test |
| `CrossrefCache` | jawaban Crossref (lihat Bagian 4) |

**Keamanan.** Password di-hash bcrypt. Cookie sesi `httpOnly`, `sameSite=lax`, dan `secure` di produksi. Riwayat dan cek ulang selalu dicari dengan id pengguna yang sedang login, jadi pengguna tidak bisa membuka riwayat orang lain. Kunci jawaban tes tidak pernah dikirim ke browser. Rahasia hanya di `.env`.

## 6. Evaluasi

```mermaid
flowchart LR
  V["data/verifikasi-testset.md<br/>(dicek dan dilabeli tim)"] -->|npm run testset:build| J[data/testset.json]
  J -->|npm run eval| L[lookupCandidates<br/>sekali per entri, di-cache]
  L --> W["judgeLookup untuk tiap metode judul<br/>× ambang 0.55–0.90 (tanpa jaringan)"]
  W --> R["reports/eval-&lt;tanggal&gt;.md<br/>precision, recall, F1, confusion matrix, waktu"]
```

Kelas positif adalah "bermasalah", yaitu label apa pun selain Cocok. Hasil terakhir ada di [reports/eval-2026-12-08.md](../reports/eval-2026-12-08.md): Jaro-Winkler dengan ambang 0.85 memberi F1 0.797, recall 1.000, 29 referensi asli tidak terkonfirmasi (hampir semuanya karena tidak ada di Crossref), dan tidak ada referensi bermasalah yang lolos sebagai Cocok.

## 7. Pengujian

| Lapisan | Lokasi | Isi |
|---|---|---|
| Unit | `tests/engine/`, `tests/lib/`, `tests/eval/` | Setiap fungsi inti engine, klien Crossref (dengan `fetch` palsu), auth, validasi, metrik evaluasi |
| Integrasi | `tests/integration/` | Pipeline penuh pada referensi asli dengan respons Crossref rekaman, tanpa jaringan; skenario demo dengan `DEMO_MODE` |
| Konsistensi data | `tests/lib/testset-sheet.test.ts` | `data/testset.json` harus sama dengan lembar verifikasi |

Jalankan semuanya dengan `npm test`.
