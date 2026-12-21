# Perbaikan GOCPNS untuk latihan SKD

22 Desember 2026 · Versi lokal 148 · [Audit awal](README.md) · [Program enam minggu](latihan.md)

[Beranda desktop](beranda.png) · [Materi di HP](belajar-hp.png) · [Tryout di HP](tryout-hp.png) · [Pembahasan TKP](pembahasan.png)

## Mulai dari pengukuran

1. Saat punya waktu 100 menit, buka **Beranda → Ukur skor awal → Siapkan tes**. Aplikasi mencadangkan tiga paket untuk hari ke-1, 15, dan 30. Hari pertama dihitung sejak penyiapan. Waktu tes terus berjalan saat halaman ditutup.
2. Gunakan **505/550** sebagai target latihan. Pembagian awal di aplikasi adalah TWK 140, TIU 160 dan TKP 205. Bandingkan selisih tiap bagian dan mulai dari bagian yang kehilangan poin paling banyak. Skor ini tidak menjamin peringkat atau kelulusan.
3. Buka **Materi → SKD**, pilih TWK, TIU atau TKP, lalu pilih bab yang perlu dilatih. Baca **Pendalaman** dan kerjakan latihan di jalur belajar. Untuk berlatih dengan satu bagian saja, pilih tab yang sesuai di **Tryout → SKD**.
4. Saat salah, bandingkan pilihanmu dengan kunci di **Pembahasan**. Di **Cara cepat**, baca **Untuk soal sejenis** dan buka **Contoh lain**. Tuliskan syarat yang terlewat dalam satu kalimat. Pilih **Catat penyebab dan uji ulang**. Setelah satu hari, jawab soal lain tanpa bantuan. Jika benar, uji lagi setelah tujuh hari. Aplikasi mengutamakan pola terdekat dan dapat menggunakan pola lain dalam kompetensi yang sama.
5. Untuk melatih tempo, buka **Tryout → SKD → Tryout** dan pilih paket lengkap. Periksa jumlah soal dan pola baru di dialog mulai. Aktifkan **Mode CAT BKN Ketat** untuk berlatih tanpa jeda. Jadikan tiga tes pengukuran sebagai pembanding utama kemajuan.

## Hasil pengujian

Simulasi memakai profil kosong, bank bawaan, urutan paket 1–23 dan semua soal dibuka. Tidak ada tes pengukuran atau program belajar yang dicadangkan pada simulasi paket reguler.

| Indikator | Audit awal | Sesudah perbaikan |
|---|---:|---:|
| Kandidat reguler TWK / TIU / TKP | 815 / 1.132 / 1.053 | 710 / 965 / 1.059 |
| Paket lengkap | 23 | 23 |
| ID berbeda dalam 2.530 posisi | 2.340 | 2.530 |
| Soal reguler SKD tanpa tautan materi | 593 | 0 |
| TIU kosakata terdeteksi di kelompok numerik | 105 | 0 |
| Pembahasan yang hanya menampilkan huruf | 14 | 0 |
| Pembahasan TKP dengan pola salin ulang opsi terbaik | 537 | 0 |
| Skor rata-rata bila selalu memilih opsi TKP terpanjang | 179,94 | 151,27 |
| Paket dengan skor strategi tersebut minimal 166 | 22 | 0 |
| Kandidat SKD tanpa pengganti pertama pada profil uji | 195 | 0 |

Setiap paket lengkap berisi 30 TWK, 35 TIU dan 45 TKP. Setiap paket mencakup 21 kelompok latihan. Empat paket pertama pada simulasi memiliki 110 pola baru per paket. Mulai paket kelima, sebagian pola berulang dengan konteks lain. Angka pola mengikuti pengenal pola di aplikasi. Soal yang berbeda redaksi masih bisa menguji cara berpikir yang mirip.

Dalam simulasi terpisah, pengukuran yang disiapkan lebih dulu mencadangkan **330 soal berbeda** dan menyisakan **20 paket reguler**. Jika baru disiapkan setelah paket ke-13 pada simulasi berurutan, tersisa 23 kandidat yang memenuhi syarat untuk 24 soal pelayanan publik. Riwayat belajar, soal tambahan dan reservasi pengguna memengaruhi jumlah yang tersedia.

## Perubahan isi dan batas pemeriksaan

- Menu Materi memuat 45 bab inti. Panel koreksi menggunakan 21 contoh singkat sesuai kompetensi yang dilatih. Koleksi E-BOOK, AKURAT!, Pola TIU, trik, HOTS dan persiapan SKB tetap tersedia.
- Bank mendapat 36 soal penerapan TWK dan 576 variasi kasus TKP. Kasus TKP memakai 36 pasang prioritas dalam delapan konteks layanan. Nilai 4 dan 5 dapat bertukar ketika kondisi mendesak berubah. Skor mengikuti rubrik latihan GOCPNS. Soal ini tidak memprediksi isi ujian resmi.
- Soal bermasalah disisihkan dari pemilihan aktif dengan ID lama tetap tersedia untuk menelusuri riwayat. Perbaikan mencakup pembalikan implikasi, kecukupan data, tabungan berbunga tunggal, salah klasifikasi soal, dan huruf jawaban lama. Soal TWK-EB-159 menggunakan [naskah UUD NRI Tahun 1945 di JDIH DPR, Pasal 24A–24C](https://jdih.dpr.go.id/index/uu1945).
- Saat peserta salah, aplikasi menampilkan perbandingan opsi dan petunjuk untuk soal sejenis. Jika tersedia uraian per skor TKP, peserta dapat membuka opsi lainnya di panel yang sama. Huruf opsi mengikuti urutan pada layar. **732 dari 1.059** kandidat TKP memiliki alasan per tindakan atau uraian per bobot yang dapat ditampilkan dalam perbandingan. Sebagian soal lama masih memakai pembahasan umum. Pada TWK dan TIU, alasan khusus untuk setiap pengecoh juga belum tersedia merata.
- Uji pengacakan memeriksa 120 susunan untuk setiap kandidat dari SKD, CAT Auditor dan psikotes Auditor. Seluruh **380.760 susunan** mempertahankan pasangan opsi, bobot dan kunci. Ini memeriksa konsistensi teknis. Ketepatan substansi seluruh kunci tetap membutuhkan telaah manusia.
- Cadangan progres menyertakan riwayat harian, pengukuran dan jadwal uji ulang. Selesaikan ujian sebelum pindah perangkat karena draf aktif bersifat lokal. Pengujian pemulihan menggunakan data sintetis. Sinkronisasi server tidak diaktifkan.
- Profil menyediakan pilihan CAT Auditor 100 soal terpisah dari paket pendek. Simulasi psikotes menyembunyikan tombol jeda dan pembahasan selama ujian. Fokus pengembangan kali ini tetap SKD.

## Menjalankan pemeriksaan

Dari direktori proyek, gunakan Node.js untuk menjalankan pemeriksaan berikut.

```sh
node scripts/test-render.js
node scripts/test-skd-lessons.js
node scripts/test-wawancara-auditor.js
node scripts/audit-gocpns.js --review --check
```

Opsi `--csv` mengirim daftar indikator ke keluaran standar dan ringkasan JSON ke keluaran galat. Berkas [indikator.csv](indikator.csv) merekam versi awal. Pengujian browser dilakukan di Chromium lokal pada lebar 360 dan 1.360 piksel, termasuk navigasi, pembahasan, melanjutkan sesi, dan skor 550/550 dengan semua kunci dipilih.
