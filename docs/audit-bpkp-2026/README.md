# Audit GOCPNS untuk mengejar peringkat BPKP

21 Desember 2026 · Versi lokal `0a74a74` · [Program belajar dan latihan baru](latihan.md) · [Daftar ID untuk diperiksa](indikator.csv)

> **Pembaruan 22 Desember 2026** · [Perbaikan SKD, hasil uji ulang, dan cara memulai](perbaikan.md). Angka dan kendala di bawah ini mendokumentasikan versi awal sebelum perbaikan.

**GOCPNS layak dipakai untuk belajar konsep dan melatih tempo. Skor dari tryout reguler belum cukup andal untuk memperkirakan peringkat.** Saya akan memulai dari Pengukuran SKD, membedah kesalahan per pola, lalu menyisihkan waktu untuk SKB sejak sekarang. Penambahan paket bisa menunggu sampai masalah isi soal dan umpan balik ditangani.

Saya memilih Auditor Ahli Pertama sebagai contoh karena jalur BPKP ini paling lengkap di aplikasi. Jabatan, rumpun, jenis kebutuhan, lokasi, skor awal dan waktu belajar pengguna belum terkonfirmasi. Rekomendasi teknis Auditor hanya berlaku bila jabatannya sesuai. Audit tidak membuka akun, jawaban, atau riwayat pribadi.

## Keputusan untuk peserta

1. **Pastikan pendaftaran selesai.** Berdasarkan Surat Kepala BKN No. 9002/B-KS.04.01/SD/K/2026 (21 Desember 2026), batas pendaftaran CPNS TA 2026 diperpanjang sampai **27 Desember 2026** (23.59 WIB). Periksa status akhir dan Kartu Pendaftaran di [SSCASN](https://sscasn.bkn.go.id/). Seleksi administrasi dijadwalkan s.d. 4 Januari, hasil administrasi 5–8 Januari, masa sanggah 9–11 Januari (jawab 9–13 Januari; pascasanggah 14–16 Januari), dan pengumuman jadwal masing-masing peserta 27 Januari–1 Februari 2027. Rentang SKD **2–21 Februari**, hasil SKD 1–7 Maret, SKB CAT 30 Maret–6 April, dan SKB tambahan 3–12 April 2027. Cek perubahan di [portal rekrutmen BPKP](https://rekrutmen.bpkp.go.id/) dan kartu ujian.
   Jadwal dan bobot merujuk [salinan pengumuman BPKP KP.00.01/PENG-2/SU/02/2026, bagian C–D](https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=4). Halaman pengumuman 2026 di server BPKP tidak dapat dibuka langsung saat audit. Tanggal penting cocok dengan [liputan khusus BPKP](https://www.detik.com/sulsel/berita/d-8774371/rekrutmen-cpns-bpkp-2026-buka-2-007-formasi-diii-s1-cek-posisi-syarat/amp) dan rentang tahapan nasional pada [pengumuman Mahkamah Agung, halaman 14](https://www.mahkamahagung.go.id/cms/media/15383#page=14).
2. **Cadangkan tiga pengukuran lebih dulu** melalui Planning → Ukur Kemajuan SKD 30 Hari → Siapkan tes. Hari pertama dimulai saat paket disiapkan. Pada hari tes, sediakan 100 menit tanpa gangguan. Jam pengukuran tetap berjalan saat keluar. Untuk latihan terpisah gunakan Bahas instan. Untuk membandingkan skor gunakan CAT Ketat, soal baru, dan tanpa jeda.
3. **Pisahkan salah konsep dari soal cacat.** Jika huruf bertentangan, baca isi opsi dan buktikan sendiri. Jika data mustahil atau rubrik tak masuk akal, catat ID dan tandai “perlu verifikasi” di catatan pribadi. Simpan skor asli, jumlah soal sengketa dan alasan. Jangan menghafal jawaban atau menaikkan skor sendiri. Cara melihat ID tersedia pada Catat penyebab dan uji ulang → Siapkan pertanyaan untuk mentor.
4. **Catat hasil CAT Auditor penuh secara terpisah** sampai grafik profil diperbaiki. Simpan skor, jumlah soal baru, waktu dan topik gagal. Untuk psikotes, catat ketelitian, waktu dan jenis kesalahan. Nilai psikotes latihan tidak dapat dikonversi ke nilai resmi. Gunakan perangkat dan browser yang sama selama siklus. Cadangan di Profil → Pindahkan progres tidak memuat siklus Pengukuran maupun jadwal uji ulang pada versi yang diuji. Simpan catatan kedua hal itu secara terpisah. Pada salinan ini alamat sinkronisasi masih contoh di [config.js](../../js/config.js#L2) dan dinonaktifkan oleh [auth.js](../../js/auth.js#L5).

## Apa yang menentukan peringkat

Untuk kebutuhan umum, batas TWK 65, TIU 80 dan TKP 166 harus dicapai masing-masing. Kebutuhan disabilitas pada pengumuman BPKP menggunakan total minimal 286 dan TIU minimal 60. Lolos ambang belum menjamin tempat SKB. Peserta diurutkan hingga paling banyak tiga kali kebutuhan jabatan. Di batas itu, jika total sama, urutan pembeda adalah TKP, TIU, TWK. Jika ketiganya tetap sama, semua peserta yang seri di batas itu ikut SKB. Bila hasil akhir integrasi seri, pembeda pertama adalah total SKD. [PermenPANRB 18/2026 Pasal 28](https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf#page=15) dan [Pasal 40](https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf#page=20), [KepmenPANRB 674/2026 Lampiran II](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=23).

| Komponen | Bobot dalam SKB | Bobot akhir | Patokan latihan |
|---|---:|---:|---|
| SKD | — | 40% | 505/550, misalnya 140 TWK + 160 TIU + 205 TKP |
| CAT bidang | 50% | 30% | ≥90% benar pada dua simulasi baru |
| Psikotes | 40% | 24% | Ambang resmi 61. Pantau akurasi tugas objektif dan stabilitas tempo |
| Wawancara | 10% | 6% | Cerita nyata dengan tindakan pribadi dan bukti hasil |

Untuk simulasi sederhana, gunakan `40 × SKD / 550 + 0,30 × CAT + 0,24 × psikotes + 0,06 × wawancara` dengan tiga nilai SKB di skala 0–100. Contoh, kenaikan 10 poin mentah SKD bernilai sekitar 0,73 poin akhir. Kenaikan 5 poin CAT pada skala 100 bernilai 1,50 poin akhir. Ambang psikotes tetap berlaku. Kalkulator GOCPNS mengikuti bobot ini saat preset BPKP dipilih. Simulasi mengabaikan tambahan nilai khusus jika berlaku. [Bobot BPKP](https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=4) dan [aturan SKB nasional](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=20).

**Contoh riil pentingnya SKB.** Saya hitung ulang 300 baris Auditor Ahli Pertama umum BPKP TA 2024, mengecek jumlah tiga bagian SKD dan integrasi 40/60. Terdapat 100 peserta lulus, 165 kalah peringkat, 29 gugur ambang SKB, dan 6 tidak hadir lengkap. Median SKD 100 peserta lulus adalah 448 dengan rentang 432–483. Pada urutan pertama, SKD 451 dan SKB 79,50 menghasilkan 80,500. Urutan kedua dengan SKD 474 dan SKB 75,65 memperoleh 79,863. Ada pula peserta dengan SKD 465, SKB 64,45 dan nilai akhir 72,488 yang kalah peringkat. Formasi 2024 menggabungkan sejumlah latar pendidikan. Angka ini tidak menetapkan nilai aman per rumpun atau penempatan 2026. [Rekap BPKP 2024, halaman 30–51](https://www.bpkp.go.id/assets/pengumuman/file/1/20250107220401%20Lampiran%20I.pdf#page=30) dan [arti kode hasil](https://www.bpkp.go.id/assets/pengumuman/file/1/202501081049Pengumuman%20Hasil%20Seleksi%20CPNS%20BPKP%202024_signed_rev1.pdf#page=1).

## Apa yang diuji di GOCPNS

Bank aktif bawaan berisi **6.052 soal** untuk semua jalur. Dari 4.041 soal SKD aktif, 3.000 masuk kumpulan kandidat tryout reguler pada profil baru. Contoh bab, tes khusus, TRIK dan latihan lain dapat memakai sumber berbeda. Angka di [audit lama](../audit-bank-soal.md) menggambarkan versi sebelumnya.

| Bagian | Aktif | Kandidat yang ditelaah otomatis | Paket terpisah | Tanpa tautan langsung ke materi | Tanpa variasi uji ulang pertama |
|---|---:|---:|---:|---:|---:|
| TWK | 1.332 | 815 | 28 | 310 | 20 |
| TIU | 1.598 | 1.132 | 38 | 258 | 82 |
| TKP | 1.111 | 1.053 | 36 | 25 | 93 |
| CAT Auditor | 205 | 205 | 11 | 5 | 93 |
| Psikotes Auditor | 234 | 234 | 5 + latihan awal | 0 | 234 |

- **Struktur dan skor.** Semua butir aktif di lima kelompok lolos cek opsi, indeks kunci, skor maksimum dan keberadaan pembahasan. Seluruh 120 permutasi per kandidat diuji melalui fungsi penyusun opsi, total 412.680 susunan. Isi opsi, kunci dan skor tetap berpasangan. Tes ini tidak membuktikan kebenaran isi kunci. Di Chromium, satu TWK benar dan satu TKP +4 menghasilkan 9 dengan 108 kosong. Setelah keluar dan melanjutkan, urutan, skor serta jawaban tetap. Memilih semua kunci menghasilkan 550/550 dan CAT Auditor 500/500. Skor langsung dan Hint tersembunyi di dua sesi ketat.
- **Tryout reguler.** Simulasi profil kosong membuka seluruh soal berurutan dari Paket 1 sampai 23 melalui `preparePack(findPack(...))`, tanpa mengaktifkan pengukuran atau Planning. Setiap paket memuat 30 TWK, 35 TIU, 45 TKP dan 100 menit. Dari 2.530 posisi, terdapat 2.340 ID unik. Pengulangan ID pertama muncul pada Paket 16. Paket 23 memuat 48 ID yang pernah dilihat. Varian templat sudah terdeteksi sejak Paket 15. Nomor paket dan posisi bisa berubah mengikuti riwayat serta cadangan pengguna. Tryout lengkap HOTS dan Ultra memakai kumpulan yang sama.
- **Pengukuran.** Dengan waktu pembuatan tetap 21 Desember 2026 pukul 12.00 WITA, tiga tes menghasilkan 330 ID berbeda dan menyisakan 20 paket reguler pada profil tersebut. Bila pengukuran baru disiapkan setelah simulasi Paket 1–12, pemilih hanya menemukan 15 kandidat bela negara yang memenuhi syarat dari kebutuhan 18. Kelangkaan ini bergantung riwayat. Pada tiga tes pengukuran masih terdeteksi 23 kandidat dengan petunjuk huruf berbeda dan 61 pembahasan TKP yang mengulang jawaban.
- **Bias TKP.** Uji tanpa membaca konteks, dengan mengambil nilai rata-rata opsi terpanjang bila panjangnya seri, menghasilkan rata-rata 179,94/225. Pada 22 dari 23 paket nilai harapannya mencapai ambang 166. Tiga tes pengukuran dengan aturan sama menghasilkan 136,50, 134,50 dan 134,67. Selisih ini menandakan kelemahan desain pengecoh di paket biasa. Tidak ada dasar menerapkannya saat ujian. Uji ulang setiap paket setelah menyetarakan panjang, detail dan nada pilihan.
- **SKB.** Simulasi Auditor mengambil 100 soal dalam 90 menit. Tersedia 40 studi kasus menurut 10 pokok acuan 2024 dan 36 kasus TI, keduanya sudah termasuk dalam 205. Dari 234 psikotes, 34 untuk latihan awal dan 200 terbagi dalam lima paket masing-masing 40 soal selama 45 menit. Ada dua latihan wawancara tertulis berisi lima pertanyaan per paket, latihan lisan dan rubrik mandiri. Jangan menjumlahkan paket tematik dengan jumlah soal unik.

**Mengapa saya mendahulukan Pengukuran.** [Pemilih tes ini](../../js/progress-tools.js#L48) memeriksa panjang opsi dan berusaha menyeimbangkan skor yang bisa diperoleh dari petunjuk panjang. Sebagai pemeriksaan tambahan, saya membuat ulang tiga paket dengan 12 waktu awal per jam dari pukul 12.00 sampai 23.00 WITA pada 21 Desember. Nilai harapan dari strategi opsi terpanjang tetap pada rentang 134,50–136,50 dalam 36 susunan yang bisa saling tumpang tindih. Setelah menyimpan reservasi pukul 12.00, saya menjalankan 20 paket reguler yang tersisa. Rata-rata nilai dengan strategi itu 185,04 dan seluruhnya di atas 166. Gunakan paket reguler untuk melatih alasan memilih, terutama membedakan +4 dan +5. Keunggulan Pengukuran pada satu indikator ini belum membuktikan tingkat kesulitan setara CAT resmi.

## Temuan yang bisa mengajarkan jawaban keliru

Jika ingin mengerjakan tes tanpa mengetahui jawaban terlebih dahulu, simpan bagian ini untuk setelah tes. Untuk belajar hari ini, Anda bisa langsung ke [latihan baru](latihan.md).

**Perbaikan pertama yang saya sarankan adalah menarik sementara butir yang bertentangan atau mustahil dari ujian bernilai.** Buka kembali sesudah ditelaah dan dipecahkan oleh orang kedua tanpa melihat kunci. Lokasi P1/N35 berarti paket dan nomor di simulasi berurutan tadi. Gunakan ID sebagai rujukan tetap karena opsi diacak.

| Bukti di bank aktif | Dampak dan perbaikan |
|---|---|
| [SKD-TIU-EB-79](../../db/skd/db_skd_ebook_2026_tiu.js#L2042) · P1/N35 | Di Chromium, judul membenarkan D, pembahasan mengarahkan ke C yang menyatakan Andi tidak pandai matematika. Sebelum acak pun isian kunci D dan awal pembahasan E. Dari “semua insinyur sipil pandai matematika” dan “Andi bukan insinyur sipil” kemampuan Andi **tidak diketahui**. Orang di luar kelompok bisa pandai atau tidak. Pertahankan isi kuncinya dan perbaiki rujukan. |
| [SKD-TWK-EB-87](../../db/skd/db_skd_ebook_2026_twk.js#L2227) · P1/N21 dan [SKD-TWK-EB-481](../../db/skd/db_skd_ebook_2026_twk.js#L12173) | Pembahasan imbuhan menyebut C sambil mengutip isi B, “kemasukan air”. Pada soal integralistik, kunci A dan pembahasan hanya “D”. Hilangkan huruf yang diketik manual. Jelaskan ciri makna ke-an dan berikan sumber sejarah. |
| [SKD-TWK-EB-409](../../db/skd/db_skd_ebook_2026_twk.js#L10324) | Kunci memberi 5 untuk pembubaran pers oleh Dewan Pers, pembahasan hanya “C”. [UU Pers, Pasal 4 ayat 2 dan Pasal 15 ayat 2 huruf c–d](https://storage.dewanpers.or.id/jdih-prod/documents/lampiran/2110180503-1999-undang-undang-no-40-tahun-1999-tentang-pers.pdf#page=3) melarang pembredelan dan mengatur peran Dewan Pers terkait kode etik serta penyelesaian pengaduan. Kewenangan pembubaran tersebut tidak tercantum. Ganti soal dan opsi dengan kasus pengaduan yang konkret. |
| [SKD-TIU-EB-KD-4](../../db/skd/db_skd_ebook_2026_tiu.js#L85) | Jika x, y bilangan asli, x+y=12 dan x−y=3 memberi 2x=15. Tidak ada pasangan yang sah. Pembahasan langsung mengalikan 12×3. Ubah selisih menjadi 4. Untuk pertanyaan x²−y²>24, jumlah saja memungkinkan (7,5) atau (8,4), selisih saja memungkinkan (5,1) atau (6,2). Masing-masing memberi hasil berbeda. Gabungan menentukan (8,4), hasil 48. |
| [SKD-TIU-EB-83](../../db/skd/db_skd_ebook_2026_tiu.js#L2146) · P1/N46 | Ambil PQ=d dan T di antara P dan Q. Menurut syarat, jarak langsung RS=2d, padahal RS ≤ RP+PQ+QS = PT+d < 2d. Tidak ada peta yang memenuhi. Bangun soal baru dari koordinat yang lebih dulu diuji. |
| [SKD-TIU-EB-96](../../db/skd/db_skd_ebook_2026_tiu.js#L2461) · P1/N65 | Bunga tunggal 12% selama 9 bulan memberi faktor 1,09. Modal Rp3.815.000 ÷ 1,09 = **Rp3.500.000**. Isi kunci tepat, awal pembahasan menunjuk C, angka akhir kurang satu nol, tipe analitis dan petunjuk susunan posisi. Pindahkan ke soal cerita dan tulis cara membalik faktor bunga. |
| [SKD-TIU-EB-140](../../db/skd/db_skd_ebook_2026_tiu.js#L3626) | Pembahasan menolak kelima susunan. D–C–A–E–B memenuhi kedua larangan bertetangga. Tandai pasangan yang melanggar pada setiap opsi dan buktikan satu susunan lolos. |
| [SKD-TKP-EB-568](../../db/skd/db_skd_ebook_2026_tkp.js#L14682) · P1/N102 dan [SKD-TKP-EB-343](../../db/skd/db_skd_ebook_2026_tkp.js#L8826) · P1/N108 | Menunggu rekan yang sering terlambat diberi 4, meminta percepatan 2. Pada soal lain, mencari bahan “dengan cara apapun” mendapat 5. Keduanya perlu tinjauan rubrik. Tambahkan tenggat, kewenangan, cara membantu dan batas kepatuhan. Urutan skor di sini adalah keputusan penulis latihan. |
| [aud-exp-kasus-perjadin-fiktif-22](../../db/skb/db_skb_expansion.js#L212) | Bukti hotel dan kehadiran bertentangan. Kunci melompat ke penghitungan kerugian dan setoran kas. Pembahasan hanya mengulas kerahasiaan. Tanyakan **langkah berikut**. Pilihan ideal mencakup validasi bukti independen, klarifikasi, pencatatan di kertas kerja audit (KKA) dan pelaporan sesuai mandat. Bedakan indikasi dari simpulan yang telah didukung bukti. |

**Di luar paket reguler**, menu HOTS! → [Latihan SKD 2026](../../js/app.js#L1139) mempunyai masing-masing 10 soal TWK, TIU dan TKP pada profil kosong. Ini tempat yang baik untuk melihat format soal pendek. Contohnya [TIU-X9702](../../db/skd/db_skd_latihan_2026.js#L112) meminta data pembanding ketika ada dua perubahan sekaligus. [TKP-X9701](../../db/skd/db_skd_latihan_2026.js#L204) menjelaskan selisih antara membantu warga menunggu dan memulihkan layanan sesuai kewenangan.

Ada masalah logika juga di seri ini. Pada [SKD-TIU-X9701](../../db/skd/db_skd_latihan_2026.js#L106), persyaratan menyebut dokumen telah diperiksa. Pembahasan mensyaratkan dokumen lulus pemeriksaan. Dokumen yang gagal sudah menjalani pemeriksaan. Simpulan bahwa sebagian laporan pasti tidak ditayangkan tidak mengikuti kalimat yang tersedia. Ganti premis kedua dengan syarat lolos pemeriksaan identitas atau memperoleh pengecualian tertulis.

### Berapa luas masalahnya

- **346 dari 3.000** terdeteksi memiliki rujukan huruf awal berbeda dari kunci sebelum acak, terdiri dari 306 TWK, 25 TIU, 15 TKP. Di antaranya 193 dari 256 pembahasan berawalan eksplisit `Jawaban: X` berbeda dari kunci. Bentuk lain seperti `A.` mungkin mengawali ulasan opsi. Hitungan ini adalah antrean pemeriksaan. Sebanyak 14 pembahasan hanya memuat satu huruf, 10 di antaranya berbeda dari kunci.
- **537 dari 1.053 TKP (51%)** hanya menyalin isi opsi terbaik setelah awalan “Tindakan skor 5”. Jika memilih +4, pengguna belum tahu langkah apa yang terlewat. Sebagai teladan, [SKD-TKP-EB-432](../../db/skd/patch-skd-tkp-quality.js#L30) membahas lima tingkat. Skor 4 sudah membantu tamu mencatat keluhan dan memperoleh nomor. Skor 5 juga meneruskan laporan ke teknisi sebagaimana diwajibkan prosedur. Perbedaan sekecil ini yang perlu dilatih.
- **105 soal kosakata masuk TIU numerik**, mencakup 103 dari 212 butir berlabel berhitung dan 2 dari 156 soal cerita. Ada 53 kemunculan di 22 paket. Contoh P1/N33 [GENJAH](../../db/skd/db_skd_ebook_2026_tiu.js#L13458) dan P1/N44 [PREMAN](../../db/skd/db_skd_ebook_2026_tiu.js#L3127). Angka ini hanya menangkap beberapa format sinonim dan antonim. [Butir nasionalisme](../../db/skd/db_skd_ebook_2026_tiu.js#L1619) dengan petunjuk jarak dan kecepatan memperlihatkan salah klasifikasi lain. Akibatnya nilai “berhitung” bisa rendah karena kosakata, lalu pengguna diarahkan belajar topik yang keliru.
- **593 dari 3.000** tidak punya tautan materi langsung. Sebanyak 95 TIU tidak mengisi Cara cepat, sehingga kartu berisi tanda pisah. Hint terpisah masih bisa tersedia. Dalam HTML pembahasan ketika opsi lain dipilih, hanya enam TIU yang menampilkan tautan sumber eksternal, semuanya mengarah ke MenPANRB dengan label JDIH LKPP. Ada 76 tautan sumber untuk 205 soal CAT Auditor. Prioritaskan dasar hukum, sumber fakta dan tahun berlaku untuk TWK serta SKB. Pada hitungan, buktikan hasil dengan langkah dan satu pemeriksaan balik.

**Akar masalah dan kriteria perbaikan.** [Pemilih paket](../../js/app.js#L281) dan [klasifikasi](../../js/kisi-kisi-2026.js#L35) bergantung pada label sumber. [Penyaring Planning](../../js/app.js#L5622) punya pengecualian tambahan. Terapkan satu daftar kelayakan per soal untuk semua mode ujian. Tinjau ulang makna soal, jenis kemampuan, kunci, trik dan tautan sebagai satu kesatuan. Pada [pembahasan standar](../../js/app.js#L6974), pilihan pengguna mengubah judul dan skor, sedangkan teks alasan sama. [Pemetaan huruf](../../js/app.js#L6929) menjangkau sebagian bentuk teks dan tetap mewarisi rujukan yang salah.

**Format yang saya sarankan untuk setiap opsi** ialah isi pilihan pengguna → mengapa terasa masuk akal → syarat atau bukti yang terlewat → alasan jawaban terbaik → cara mengenali pola pada soal baru → satu latihan tertutup. Kaitkan alasan ke ID opsi yang tetap dan hitung huruf saat ditampilkan. Sesudah perbaikan, uji seluruh urutan opsi beserta teks alasan. Syarat lulus untuk butir yang kembali dinilai adalah satu kunci yang bisa dibuktikan, data yang mungkin, alasan setiap pengecoh dan dua variasi sejenis. Contoh lengkap ada di [lembar latihan](latihan.md).

## Bug alur dan cara mereproduksi

| Prioritas | Langkah pada profil uji | Hasil dan usulan perbaikan |
|---|---|---|
| Tinggi · pindah perangkat | Buat pengukuran, jadwal uji ulang dan catatan harian. Buat kode Pindahkan progres, lalu periksa isi kode setelah dibaca kembali. | Pada uji kode tanpa kompresi dengan data sintetis, hanya catatan harian dari ketiga data tersebut yang ikut. [Daftar data cadangan](../../js/auth.js#L6) tidak memasukkan [dua kunci progres](../../js/progress-tools.js#L7). [Unduhan berkas](../../js/auth.js#L343) memakai daftar yang sama. Tambahkan dukungan pemindahan beserta validasi versi, status dan tenggat, atau jelaskan batasan sebelum ekspor. Pastikan pemulihan tidak membuka kembali kesempatan tes yang sudah dipakai. |
| Tinggi · grafik SKB | Pilih Auditor, selesaikan simulasi CAT penuh 100 soal baru dalam CAT Ketat tanpa bantuan. Buka Profil → Perkembangan tryout → SKB Auditor. | Hasil uji tersimpan 500/500, 100 soal baru dan lolos pemeriksaan kemandirian. Grafik tetap menunggu tryout pertama. [Filter grafik](../../js/app.js#L7446) meminta maksimum 20×5=100. Pisahkan grafik paket 20 dan 100 soal. Tambahkan tes yang menyimpan dua ukuran dan memeriksa keduanya setelah muat ulang. |
| Tinggi · uji ulang buntu | Jawab kurang dari 5, misalnya pada SKD-TKP-EB-432 atau paket psikotes. Pilih Catat penyebab dan uji ulang. Uji lagi saat jatuh tempo. | [Penjadwal](../../js/app-progress.js#L280) menyimpan jadwal sebelum mengetahui ada variasi. [Tombol Uji sekarang](../../js/app-progress.js#L355) dapat berakhir dengan pemberitahuan variasi tidak tersedia. [Pemilih kelompok](../../js/app.js#L7176) tidak mengenali `PSIKOTES_AUDITOR` pada jalur ini. Periksa dua variasi sebelum menjanjikan jadwal dan sediakan latihan pengganti yang diberi label dengan jelas. |
| Sedang · kedekatan pola | Bandingkan soal awal dan hasil [reviewAlternate](../../js/app-progress.js#L290) dengan tenggat 22 Desember 2026 pukul 12.00 WITA. | SKD-TIU-EB-273 → EB-280 sama-sama menguji urutan. Sebaliknya SKB-AUD-CAT-metode-X0002 → X0001 berubah dari batas denda ke sampel terpilih. Kesamaan topik besar belum cukup. Tambahkan penanda kemampuan spesifik dan nilai ulang penguasaan pada soal yang benar-benar menguji langkah serupa. |
| Sedang · waktu latihan | Buka psikotes Paket 1, lalu Menu ujian. Bandingkan dengan Pengukuran SKD. | Psikotes 45 menit masih menawarkan Jeda waktu. [Paket berbatas waktu](../../js/app.js#L686) dan [penetapan mode ketat](../../js/app.js#L8391) memakai penanda berbeda. Pada CAT biasa, [penghitung waktu](../../js/app.js#L6815) bergantung pada halaman ujian. Dalam uji keluar dan lanjut, sesi ditandai pernah dijeda. Jelaskan perbedaannya atau tambahkan simulasi tanpa jeda dengan tenggat tetap. |

Dengan hanya soal sumber ditandai sudah dilihat, **195/3.000 SKD**, **93/205 CAT Auditor**, **234/234 psikotes** tidak memperoleh satu pengganti pertama. Jika pengganti pertama berhasil dijawab lalu pengguna menguji lagi tujuh hari kemudian, total yang tidak bisa memperoleh dua variasi mencapai **271 SKD, 107 CAT Auditor dan 234 psikotes**, termasuk yang gagal sejak awal. Simulasi memakai keadaan terpisah untuk tiap ID. Riwayat pribadi, reservasi tes, dan tanggal dapat mengubah pilihan.

## Kesesuaian pola soal dengan CPNS 2026

[KepmenPANRB 674/2026, Lampiran I bagian F, halaman 15–19](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=15) menjadi pedoman utama. Durasi biasa 100 menit. Pelamar disabilitas sensorik netra yang melamar kebutuhan khusus disabilitas memperoleh 130 menit. TWK dan TIU benar +5, salah atau kosong 0. TKP terjawab +1 hingga +5, kosong 0. Tabel berikut menghitung label aplikasi dalam bank kandidat. Rasio persis kemunculan tiap pola di ujian belum diketahui.

| Kelompok dan jumlah dalam satu SKD | Cakupan yang tercatat di GOCPNS | Cara menguji kemampuan |
|---|---|---|
| TWK · 30 | Nasionalisme 110, integritas 90, bela negara 82, empat konsensus 424, bahasa Indonesia 109 | Ganti satu kata dalam pertanyaan seperti “proses” menjadi “hasil”. Jelaskan kapan jawaban ikut berubah. Untuk pasal, cocokkan pelaku, kewenangan, syarat dan pengecualian. |
| TIU verbal · bagian dari 35 | Silogisme 160, induktif 108, analitis 101 | Untuk simpulan pasti, cari satu contoh yang mematahkannya. Untuk dugaan paling kuat, periksa cakupan data. Untuk urutan, gabungkan pasangan yang harus berdampingan. |
| TIU numerik | Berhitung 212, deret angka 63, perbandingan kuantitatif 122, cerita 156 | Latih pecahan, persentase dengan dasar yang berubah, deret selang-seling, pembandingan dua atau tiga data. Cek satuan dan syarat bilangan. Hitungan label terpengaruh masalah kosakata tadi. |
| TIU figural | Serial 73, analogi gambar 69, matriks 68 | Pisahkan posisi, arah, banyak unsur dan arsiran. Gunakan satu ciri untuk membuang opsi, lalu uji ciri kedua di seluruh gambar. |
| TKP · 45 | Pelayanan publik 106, jejaring kerja 161, sosial budaya 117, adaptasi TIK 123, profesionalisme 432, anti-radikalisme 114 | Tentukan peran, risiko, tindakan dalam kewenangan dan langkah penyelesaian. Tunjukkan langkah yang membedakan dua respons paling layak. |

Semua 23 paket mencakup 21 label. [Pembagian TIU 10 verbal, 17 numerik dan 8 figural](../../js/app.js#L311) adalah rancangan latihan. Regulasi tidak merinci proporsi tersebut. Begitu juga label HOTS yang dipakai pada 711 TWK, 916 TIU dan seluruh 1.053 TKP kandidat. Belum ada data tingkat kesulitan atau daya pembeda peserta yang diuji dalam audit ini. Gunakan [simulasi CAT BKN](https://cat.bkn.go.id/simulasi) untuk membiasakan diri dengan layar dan navigasi. [Ketentuan BKN](https://cat.bkn.go.id/simulasi/register/syarat_ketentuan) menyatakan soal simulasinya adalah contoh. Tidak ada dasar untuk menjanjikan soal tertentu akan muncul pada Februari 2027.

### Apakah materi mudah dipelajari

**Bagian paling membantu** adalah [Panduan SKD](../../js/panduan_skd.js#L30) dan Pola TIU. Contoh musyawarah versus keadilan membantu membedakan sila 4 dan 5 dalam satu cerita. [Latihan rata-rata](../../js/panduan_skd.js#L106) bisa diajarkan dalam satu kalimat, yaitu kembalikan rata-rata menjadi jumlah. Nilai keenam adalah 6×75 − 5×72 = 90. Tutup jawaban lalu coba sendiri dengan data lain. Pada soal visual, sebutkan perubahan setiap unsur sebelum membuka Hint.

Ada 45 topik inti SKD dengan 190 kasus unik dalam pemeriksaan contoh dan kuis, 12 buku Pola TIU dengan 95 pola, dua tema AKURAT! dan E-BOOK masing-masing 15 topik, serta TRIK TIU dan TWK. Banyak jalur membahas konsep yang sama. Rute ringkas saya ialah **Panduan → satu bab sesuai kesalahan → satu contoh tertutup → lima soal baru → uji ulang**. Pakai TRIK sesudah dapat menjelaskan metode biasa. Buka buku kedua jika setelah lima soal masih salah lebih dari satu. Tambahkan petunjuk prasyarat dan satu tombol lanjutan di akhir setiap materi.

**Dua koreksi penting pada materi aktif.**

1. Di Pendalaman → TIU Terpadu → [Silogisme 3+ Premis](../../db/skd/db_skd_extra.js#L79), yang lulus administrasi wajib mencetak kartu. Sebagian pencetak berasal dari luar kota dan semua yang dari luar kota tepat waktu. Uraian menganggap pencetak pasti lulus. Ini membalik implikasi sekaligus mencampurkan kewajiban dengan tindakan. Kesimpulan yang didukung sebatas **sebagian pencetak kartu tidak terlambat**. Untuk membuktikan kesimpulan tentang yang lulus perlu informasi tambahan, misalnya sebagian yang lulus berasal dari luar kota.
2. Pernyataan bahwa dua premis sudah ditinggalkan dan klaim [serial selalu menggunakan 3 sampai 5 panel menurut keputusan menteri](../../js/materi-kisi-2026.js#L94) terlalu pasti. [Bagian F halaman 16–17](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=16) menjelaskan kemampuan yang dinilai tanpa menetapkan jumlah premis atau panel. Tandai bentuk tersebut sebagai contoh latihan.

### Kesiapan untuk BPKP

BPKP membuka beberapa jabatan. Auditor Ahli Pertama saja terbagi menjadi Akuntansi, Manajemen, Teknologi Informasi dan Teknik Sipil. Cocokkan jabatan, rumpun dan unit penempatan dengan kartu pendaftaran serta [lampiran I dan II pengumuman](https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=7). Jumlah kursi nasional saja tidak cukup untuk menghitung peluang pribadi. GOCPNS punya 22 topik materi Auditor, termasuk sembilan bab khusus dari etika TI hingga bukti audit TI. Untuk rumpun lain, dahulukan inti audit dan tambah kasus sesuai pekerjaan.

**Acuan sementara.** Saya belum menemukan rincian materi resmi per jabatan Auditor untuk seleksi 2026. [Daftar BKN 2024, nomor 60](https://www.bkn.go.id/wp-content/uploads/2024/11/5457_Materi-Pokok-SKB-dengan-CAT-Pengadaan-CPNS-TA-2024.pdf#page=12) memberi sepuluh pokok awal. GOCPNS menggabungkan dua topik pertama dalam hitungan berikut. Angka mencerminkan banyaknya latihan yang tersedia.

| Topik acuan | Soal | Pertanyaan untuk mengecek pemahaman |
|---|---:|---|
| Standar serta kode etik dan perilaku | 41 | Ancaman objektivitas apa yang muncul dan siapa yang perlu diberi tahu? |
| Pemberian keyakinan dan konsultasi | 11 | Siapa yang memegang keputusan manajemen? |
| Perencanaan, cakupan objek dan program audit | 12 | Risiko mana menentukan prioritas dan prosedur apa yang menjawabnya? |
| Tata kelola, risiko dan pengendalian | 19 | Siapa pemilik risiko dan apa bukti kontrol benar-benar berjalan? |
| Risiko kecurangan | 15 | Apa indikasi, apa hipotesis alternatif dan bukti mana yang perlu diperoleh? |
| Proses bisnis dan risiko | 8 | Pada tahap apa kegagalan bisa dicegah atau diketahui? |
| Penerapan metode pengawasan | 84 | Bisakah hasil sampel digeneralisasi dan mana bukti yang paling relevan? |
| Buku audit dan KKA | 10 | Dapatkah penelaah lain menelusuri simpulan ke bukti? |
| Perubahan metode | 5 | Kapan rancangan pengujian harus direvisi dan bagaimana mendokumentasikannya? |

**Prioritas penambahan** adalah perubahan metode, proses bisnis, KKA, lalu kasus sesuai rumpun. Penerapan metode sudah mencakup sekitar 41% bank. Contoh yang baik adalah `SKB-AUD-CAT-metode-X0002`. Saat denda 0,2% per hari dibatasi 3%, hari ke-15 persis 3% pada kedua cara menghitung. Hari ke-16 akan menghasilkan 3,2% tanpa batas dan 3% dengan batas. Uji yang membedakan keduanya menggunakan hari ke-16. Cara ini juga berguna ketika menguji batas diskon atau plafon pembayaran.

**Keterbatasan tryout.** Tiga simulasi CAT penuh Auditor berturut-turut dari profil tanpa riwayat memberi 100, 100, lalu **5 soal baru**. Membuka banyak latihan bidang sebelumnya dapat mengurangi angka itu. Simpan dua penilaian independen atau gunakan kasus baru dari luar untuk penilaian kedua. [KepmenPANRB 674/2026 bagian G](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=20) mengatur 90 menit, 80 soal untuk bidang dominan hitungan dan 100 soal lainnya. Untuk kategori khusus netra yang sama berlaku 120 menit. Format tepat Auditor 2026 harus dikonfirmasi lagi.

Psikotes di GOCPNS membantu melatih ketelitian dan penalaran. Daya tahan untuk hari ujian perlu latihan tersendiri. Sebagai pembanding, [agenda BPKP 2024](https://www.bpkp.go.id/assets/pengumuman/file/1/20241121102002%20Lampiran%20II%20Urutan%20Kegiatan%20SKB%20Non%20CAT.pdf) memisahkan kecerdasan 135 menit, kepribadian 90 menit, kepribadian dan sikap kerja 150 menit serta wawancara tertulis 75 menit. Format dan durasi 2026 masih perlu menunggu petunjuk BPKP. Latih pengalaman nyata secara lisan maupun tertulis dan jawab inventori kepribadian dengan jujur.

## Referensi belajar dan temuan media sosial

| Sumber | Pemanfaatan yang masuk akal |
|---|---|
| [Pengalaman Rifda di Lemon8, SKD 2024](https://www.lemon8-app.com/@rifrifda/7428075947082973713?region=id) | Ia mengerjakan soal yang dikenali dahulu dan kembali ke yang sulit. Uji urutan TWK–TIU–TKP dan TWK–TKP–TIU pada sesi berbeda. Bandingkan sisa waktu serta kesalahan di 20 soal terakhir. Sisihkan waktu TKP sejak awal. |
| [Diskusi persiapan CPNS 2026 di r/indonesia](https://www.reddit.com/r/indonesia/comments/1y82km1/ada_tips_atau_learning_resources_untuk_cpns_2026/) | Usulan membuat variasi dari tipe yang salah berguna bila jawaban bisa dibuktikan. Saring angka yang beredar. Contohnya, target 600+ di pertanyaan pembuka melampaui maksimum SKD 550. |
| [Latihan induktif di YouTube, 6 Desember 2026](https://www.youtube.com/watch?v=nFmCbM1NxdA) dan [10 kasus induktif JadiASN](https://jadiasn.id/latihan-soal-cpns/tiu/penalaran-induktif/) | Deskripsi video membahas perbedaan deduksi dan induksi. Gunakan kasus tertulis untuk menguji batas sampel, alternatif penyebab, dan data yang memperlemah simpulan. Tulis jawaban sebelum membuka penjelasan. |
| [Latihan induktif dan matriks Bulatan Times](https://www.bulatantimes.com/nasional/soal-tiu-cpns-2026-induktif-matriks/) | Coba soal baru di luar aplikasi. Bandingkan ketepatan pada keluarga soal yang sama. Telusuri sendiri apakah pola cocok di semua baris dan kolom. |
| [Wawancara peserta SKD 445 oleh IDN Times](https://sumsel.idntimes.com/news/sumatera-selatan/peraih-skor-tertinggi-skd-di-kemenkum-ham-sumsel-belajar-dari-tiktok-00-dvg48-nfjhcj) | Belajar dari TikTok dan YouTube disertai pembahasan harian, simulasi mingguan dan bimbingan belajar. Metode yang bisa dicoba adalah menguji satu konsep dari video dengan tiga soal baru dan mengukur hasil per minggu. |

Pengalaman peserta, deskripsi publik video, dan latihan dari penerbit lain memberi ide untuk berlatih. Saya tidak menguji seluruh kunci penerbit tersebut atau menonton penuh semua video. Format dan nilai resmi tetap merujuk dokumen pemerintah. Hindari akun yang menjanjikan bocoran, pola huruf kunci atau jaminan kelulusan.

## Cara mengulang audit

Jalankan dari akar proyek dengan Node.js. [Skrip audit](../../scripts/audit-gocpns.js) membaca skrip sesuai urutan di `index.html` dalam lingkungan memori hingga pemuatan bank, tanpa memakai data pengguna. Opsi `--review` memeriksa setiap soal secara terpisah sehingga dapat memerlukan beberapa menit. Berkas keluaran contoh di bawah disimpan di direktori sementara.

```bash
node scripts/test-render.js
node scripts/test-skd-lessons.js
node scripts/test-wawancara-auditor.js
node scripts/audit-gocpns.js --review --csv > /tmp/indikator-gocpns.csv 2> /tmp/ringkasan-gocpns.json
```

Ketiga tes bawaan lulus. Tes render memeriksa keberadaan fungsi. Tes materi dan wawancara memakai simulasi JavaScript. Cakupan TKP tes bawaan 1.063 kandidat memasukkan kumpulan yang lebih luas dari [pemilih paket reguler](../../js/app.js#L281) yang mengecualikan 10 butir khusus. Pada pengukuran, 316 dari 330 ID juga ada di kumpulan reguler sebelum reservasi. Indikator otomatis pada pengukuran dihitung untuk irisan itu. Skor berdasarkan panjang pilihan memakai seluruh TKP di setiap tes.

**Cara membaca [indikator.csv](indikator.csv).** Terdapat 1.975 ID dengan sedikitnya satu tanda. Tanda dapat bertumpuk. Soal bermasalah secara konsep bisa luput dari semua tanda. Contoh yang perlu ditelaah manual di atas tetap masuk prioritas. Kolom terakhir menunjuk posisi ketika menjalankan 23 paket berurutan. Kolom kosong berarti tidak muncul di simulasi itu.

| Indikator | Yang diperiksa |
|---|---|
| `cek-huruf` dan `hanya-huruf` | Awal pembahasan berbentuk `Jawaban: X`, `X.` atau hanya satu huruf dibandingkan dengan kunci. Baca kembali konteks sebelum mengubah data. |
| `mengulang-opsi` | Setelah awalan skor 5 dibuang, huruf dan angka sama dengan isi opsi terbaik, mengabaikan kapitalisasi, tanda baca dan spasi. |
| `kosakata-numerik` | Tipe berhitung atau cerita memuat awalan padanan kata, lawan kata atau simbol antonim. |
| `tanpa-tautan-materi`, `cara-cepat-kosong`, `label-sumber` | Pemetaan materi kosong, trik tidak terisi atau nama lembaga pada tautan keliru. |
| `tanpa-variasi-1` dan `hanya-satu-variasi` | Pemilih tidak memberi soal baru pada tahap pertama atau berhenti setelah tahap pertama. |

Selain skrip, saya menjalankan alur lokal di Chromium dengan profil uji terisolasi. Saya membuka halaman materi, Planning dan ujian, memilih jawaban, menyimpan dan melanjutkan sesi, mengisi kunci secara terprogram untuk memeriksa total, lalu memeriksa pembahasan, grafik dan menu psikotes. Audit menilai fungsi belajar, sampel substansi dan skenario terukur di versi lokal. Belum mencakup verifikasi akademis satu per satu untuk seluruh 6.052 soal, seluruh perangkat, situs produksi, sinkronisasi server, atau keamanan sistem. Hasil ini tidak menjamin bebas bug, kelulusan, atau peringkat tertentu.
