# Audit cakupan pola SKD TA 2026 — v180
Rujukan resmi: [KepmenPANRB 674/2026](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140), Lampiran I huruf F, November 2026. Pemerintah menetapkan kompetensi, bukan daftar lengkap variasi butir. Seluruh pola tambahan merupakan latihan orisinal GOCPNS, bukan bocoran atau jaminan bentuk soal ujian.

## Cakupan
| Bagian | Kompetensi resmi | Pola awal | Pola sesudah | Soal TO tambahan |
|---|---:|---:|---:|---:|
| TWK | 5 | 49 | 49 | 31 |
| TIU | 10 | 174 | 180 | 510 |
| TKP | 6 | 46 | 46 | 22 |
| Total | 21 | 269 | 275 | 563 |

- TWK: penguatan sepuluh pola dengan stok rendah, termasuk otonomi, Asta Gatra, persatuan, kritik berbukti, pertanyaan dan perbandingan wacana, EYD, rahasia, partisipasi, simbol sila. Rujukan materi: UUD NRI Tahun 1945, UU 24/2009, UU 14/2008, EYD V (2022), [Lemhannas RI, Januari 2026](https://lemhannas.go.id/cdn/newsletter/3/9/8/nl-2026-januari-ind.pdf#page=6).
- TIU: buku baru enam variasi kotak/piramida angka di bawah Deret Angka; perbanyak kasus silogisme, induktif, analitis, hitung, deret, perbandingan, soal cerita serta visual serial, analogi, dan matriks. Pola kotak bukan judul kompetensi baru dalam keputusan menteri.
- TKP: enam pola berstok rendah (inisiatif, kendali diri, kepatuhan, kerahasiaan, refleksi pribadi, adaptasi alat/TIK). Skor 1–5 dan alasan setiap tindakan adalah rubrik latihan, bukan kunci resmi BKN.
- Seluruh 275 pola memiliki minimal lima butir TO aktif unik pada bank kosong riwayat/cadangan pengukuran. Setiap varian baru telah masuk bank khusus bagian terkait; paket penuh mengambil tambahan dari ketiga bagian. Materi tambahan menggunakan contoh serta dua latihan terpisah dari TO; buku kotak memakai jalur buku tersendiri.
- Tidak ada perubahan terhadap isi/ID soal lama; penyusunan paket dapat berbeda karena bank bertambah. Draf aktif dan riwayat tetap mengacu ID. Non Kisi-Kisi tetap terpisah.

## Planning
Tes awal baru: 110 soal (30 TWK, 35 TIU, 45 TKP), 100 menit. Kuota seluruh 21 kompetensi, variasi pola unik didahulukan. Sampel audit: 106 pola berbeda (29 TWK, 35 TIU, 42 TKP). Tidak mungkin mengukur seluruh 275 pola hanya dengan 110 soal. Evaluasi ulang 60 soal memprioritaskan pola lemah dan merotasi pola belum terukur; tidak menyimpulkan penguasaan dari pola tanpa bukti. Checkpoint selesai dan draf lama tidak dipaksa mengulang. Tes diagnostik memberi bukti pola untuk Planning/Peta, tetapi tidak dimasukkan ke tren skor simulasi CAT. Bukti TO penuh maupun khusus tetap dipakai untuk adaptasi dan recall.

## Verifikasi
- node scripts/test-render.js
- node scripts/test-skd-lessons.js (termasuk cakupan 275 pola, min. lima TO per pola, contoh/latihan terpisah, tes awal/rotasi, sinkronisasi)
- node scripts/test-wawancara-auditor.js
- node scripts/audit-gocpns.js --review --check

Semua lulus pada audit lokal. Tidak ada kesalahan struktur, soal aktif tanpa pola, atau flag audit. Audit otomatis bukan pengganti penelaahan ahli setiap butir; tidak mengklaim memprediksi soal aktual.
