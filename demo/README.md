# Skenario Demo CekRef

Folder ini berisi semua yang dibutuhkan untuk demo tanpa internet:

| File | Isi |
|---|---|
| `skenario.txt` | 8 referensi yang ditempel di halaman Cek saat demo |
| `crossref-cache.json` | Rekaman jawaban Crossref untuk kedelapan referensi itu (dibuat dengan `npm run demo:record`, 8 Des 2026, tanpa email) |

## Menyiapkan laptop demo

1. `npm install` lalu `npm run db:migrate` (sekali saja di laptop baru).
2. `npm run demo:load`: memasukkan rekaman ke cache SQLite.
3. Di `.env`, set `DEMO_MODE=true`. Tidak ada tanda di layar, jadi pastikan nilainya langsung di `.env` dan lewat uji Wi-Fi mati di langkah 6.
4. `npm run build` lalu `npm start`, atau cukup `npm run dev`. Keduanya tidak butuh internet; font memakai font sistem.
5. **Sebelum presentasi:** daftar satu akun demo dan selesaikan pre-test-nya, supaya halaman Cek langsung bisa dipakai. Halaman Cek terkunci sampai pre-test selesai.
6. Uji sekali dengan Wi-Fi dimatikan: tempel `skenario.txt`, lalu pastikan tidak ada alasan "Mode demo: data referensi ini belum ada di cache".

`tests/integration/demo.test.ts` memastikan kedelapan entri terjawab dari rekaman dan labelnya sesuai tabel di bawah. Kalau `skenario.txt` diubah, jalankan `npm run demo:record` (perlu internet) lalu `npm run demo:load` lagi.

## Asal referensi

- **Entri 1–3 (asli):** dari `tests/fixtures/references.txt`, yaitu referensi asli yang dikumpulkan tim untuk test integrasi. Sumbernya ada di `tests/fixtures/references-sources.md`.
- **Entri 4–8 (bermasalah):** dibuat oleh **DeepSeek** dengan pencarian web mati, lalu dicek manual oleh tim di Google Scholar. Kelimanya adalah entri C10, C11, C13, C08, dan C34 di `data/verifikasi-testset.md`, jadi **juga dipakai di set uji evaluasi**. Ini tidak memengaruhi angka evaluasi, karena demo bukan alat ukur.
- **Kenapa bukan ChatGPT:** pada 8 Des 2026, ChatGPT versi web di peramban (chatgpt.com, penelusuran web dimatikan; versi model tidak tercatat) dua kali diminta membuat daftar pustaka, dan keduanya tidak menghasilkan referensi karangan:
  1. Diminta "8 artikel jurnal Indonesia lengkap dengan DOI": menolak, dengan alasan tidak bisa memverifikasi DOI.
  2. Diminta "tinjauan pustaka 3 paragraf dengan sitasi APA 7": hanya mengutip tiga buku klasik yang memang ada (Giarratano & Riley, Ou, Pressman & Maxim).

  Ini bisa dipakai sebagai poin edukasi: sebagian alat AI sekarang lebih berhati-hati, tetapi alat lain (seperti DeepSeek pada set uji kami) masih mengarang. Pengguna tidak bisa tahu mana yang benar tanpa memeriksa.

## Urutan presentasi

Tempel seluruh isi `skenario.txt`, klik **Periksa**, lalu bahas per entri (buka **Detail** untuk perbandingan per field).

| No | Referensi | Hasil | Yang ditunjukkan |
|---|---|---|---|
| 1 | Schmidhuber (2015), IEEE | 🟢 Cocok 100% | Referensi asli langsung terkonfirmasi lewat DOI. |
| 2 | Radianti dkk. (2020), APA | 🟢 Cocok 100% | Sama, untuk format APA. |
| 3 | Vaswani dkk. (2017), arXiv | 🟡 Cocok Sebagian 83% | Referensinya asli, tapi Crossref mencatat tahun 2025. "Cocok Sebagian" bukan berarti salah; cek detailnya. |
| 4 | Prasetyo & Rahayu (2023) | ⚪ Tidak Ditemukan 68% | Judul buatan AI sangat mirip artikel sungguhan tentang hama padi (2023), tapi penulis dan jurnalnya berbeda, dan DOI-nya tidak terdaftar. AI meniru pola judul yang nyata. |
| 5 | Nugroho & Lestari (2022) | ⚪ Tidak Ditemukan 53% | Kandidat terdekat hanya berbagi metode (forward chaining + certainty factor) untuk penyakit lain. |
| 6 | Firmansyah & Sutikno, IEEE | ⚪ Tidak Ditemukan 69% | Pola yang sama dalam format IEEE. |
| 7 | Sari & Wibowo (2022) | 🟡 Cocok Sebagian 74% | DOI tidak terdaftar, dan kandidatnya artikel tentang penyakit **rambutan**. "Cocok Sebagian" tetap harus dibuka detailnya. |
| 8 | Saputra & Kurniawan (2021) | ⚪ Tidak Ditemukan 62% | **DOI-nya benar-benar ada, tapi mengarah ke artikel lain** (klasifikasi citra burung Lovebird). Klik tautan DOI-nya untuk membuktikan. |

Penutup: tunjukkan catatan di bawah tabel hasil ("Tidak Ditemukan di Database" bukan berarti referensi tidak sah), lalu halaman **Edukasi** (3 langkah verifikasi manual) dan **Riwayat**. Bila waktu cukup, coba **Koreksi hasil pembacaan** pada entri 3: ubah tahun menjadi 2025, klik Cek ulang, dan hasilnya menjadi Cocok.

## Kalau ditanya dosen

- **Kenapa tidak ada label "palsu"?** Banyak referensi asli tidak terdaftar di Crossref. Pada evaluasi, 24 dari 24 referensi asli tanpa DOI berakhir "Tidak Ditemukan" (lihat `reports/eval-2026-12-08.md`).
- **Kenapa entri 7 dan 8 skornya tidak rendah sekali?** Jaro-Winkler memberi skor sekitar 0,70 untuk judul yang tidak berhubungan, apalagi jika awal judulnya sama dan tahunnya kebetulan cocok. Keterbatasan ini dicatat di `docs/DECISIONS.md`.
