/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "sla",
    "SKB-PRAKOM-0006 SKB-PRAKOM-N0036 SKB-PRAKOM-N0489",
    "Tim aplikasi menyepakati dengan Dinas Arsip bahwa layanan tersedia 99,5% dan insiden serius direspons dalam 30 menit. Jenis dokumen apa yang memuat komitmen ini?",
    "Temukan pihak penyedia, pihak pelanggan, dan ukuran layanan. Ketiganya menunjukkan SLA. Komitmen operasional antar tim internal dapat dituangkan dalam OLA."
  ],
  [
    "recovery-target",
    "SKB-PRAKOM-0018 SKB-PRAKOM-N0031",
    "Gangguan dimulai pukul 14.00. Layanan harus pulih paling lambat pukul 16.00 dan salinan data paling tua yang diterima berasal dari 13.50. Apa dua targetnya?",
    "RTO mengukur waktu pemulihan, yaitu 2 jam. RPO mengukur data yang boleh hilang dalam rentang waktu, yaitu 10 menit."
  ],
  [
    "recovery-drill",
    "SKB-PRAKOM-N0038",
    "Latihan pemulihan layanan izin menargetkan 90 menit, tetapi pemulihan memakan 3 jam karena konfigurasi cadangan tidak lengkap. Apa langkah berikutnya?",
    "Koreksi konfigurasi dan prosedur, tetapkan penanggung jawab, lalu uji ulang. Catat waktu nyata untuk melihat apakah target terpenuhi."
  ],
  [
    "image-format",
    "SKB-PRAKOM-0023 LQ-PRKM-S1-1 LQ-PRKM-TIP-1",
    "Portal sekolah memerlukan lambang yang tajam saat diperbesar dan foto produk dengan latar transparan. Apa format yang sesuai?",
    "SVG cocok untuk lambang berbasis bentuk vektor. PNG mendukung latar transparan pada foto."
  ],
  [
    "controls-themes",
    "SKB-PRAKOM-N0033",
    "Tim mengelompokkan aturan pemasok, pelatihan pegawai, kunci ruang server dan enkripsi. Cocokkan ke tema pengendalian yang sesuai.",
    "Aturan pemasok ke organisasi, pelatihan ke orang, kunci ke fisik, dan enkripsi ke teknologi."
  ],
  [
    "togaf-vision",
    "SKB-PRAKOM-N0507 SKB-PRAKOM-N0315",
    "Program perizinan baru perlu menyepakati sasaran, lingkup dan pihak terkait sebelum menggambar proses atau aplikasi. Apa tahapnya?",
    "Tahap A menyepakati visi awal dan ruang lingkup. Desain rinci domain dibuat setelahnya."
  ],
  [
    "togaf-domains",
    "SKB-PRAKOM-N0314 SKB-PRAKOM-X9002",
    "Unit arsip memetakan alur permohonan, atribut berkas, aplikasi portal dan peladen. Kelompokkan empat unsur tersebut.",
    "Alur adalah proses bisnis, atribut berkas adalah data, portal adalah aplikasi, dan peladen adalah teknologi."
  ],
  [
    "togaf-information",
    "SKB-PRAKOM-N0034 SKB-PRAKOM-N0316",
    "Setelah proses pengaduan dipetakan, tim mendesain data dan aplikasi yang akan melayani proses itu. Apa tahapnya?",
    "Pekerjaan tersebut berada pada arsitektur sistem informasi. Dalam ADM, tahap ini C."
  ],
  [
    "togaf-migration",
    "SKB-PRAKOM-N0319",
    "Tim telah menyepakati arsitektur target. Kini mereka perlu mengurutkan penggantian aplikasi berdasarkan ketergantungan dan jadwal transisi. Tahap mana yang sesuai?",
    "Ini perencanaan migrasi atau fase F. Bedakan dari pengembangan arsitektur target dan pengawasan implementasi."
  ],
  [
    "enterprise-reuse",
    "SKB-PRAKOM-N0318 SKB-PRAKOM-N0320 SKB-PRAKOM-X9001 kbj-exp-govtech-interoperabilitas-45",
    "Tiga unit membangun aplikasi izin serupa dan memakai kode pemohon berbeda. Bagaimana menghindari pekerjaan rangkap?",
    "Petakan fungsi yang sama, sepakati definisi data dan pertukaran, lalu gunakan bersama fungsi yang bisa disatukan."
  ],
  [
    "evaluate-direct-monitor",
    "SKB-PRAKOM-N0042",
    "Pimpinan menilai apakah portal baru layak, mengarahkan prioritas akses warga, dan memeriksa hasil tiap kuartal. Apa urutan tanggung jawabnya?",
    "Menilai pilihan, memberi arah, lalu memantau hasil. Cocokkan ke Evaluate, Direct, Monitor."
  ],
  [
    "cloud-service",
    "SKB-PRAKOM-N0497 SKB-PRAKOM-N0499 SKB-PRAKOM-N0500",
    "Tim A menyewa mesin virtual, tim B memakai lingkungan aplikasi terkelola, dan tim C berlangganan aplikasi surat jadi. Bedakan model dan tanggung jawabnya.",
    "A memakai IaaS, B PaaS, C SaaS. Masing-masing masih perlu mengelola akses dan datanya sesuai pembagian tanggung jawab kontrak. Lingkungan khusus satu organisasi disebut private cloud."
  ],
  [
    "satu-data",
    "SKB-PRAKOM-N0508 LQ-PRKDG-TIP-1",
    "Dua kabupaten ingin menggabungkan data fasilitas. Definisi fasilitas, format berkas, dan kode wilayahnya berbeda. Apa yang perlu diseragamkan?",
    "Sepakati standar, lampirkan metadata, pastikan data bisa dipertukarkan, dan gunakan kode referensi atau data induk yang sama."
  ],
  [
    "data-quality",
    "SKB-PRAKOM-N0321 SKB-PRAKOM-N0322",
    "Data berisi ID H-81 muncul dua kali dan tanggal 30 Februari. Dimensi mutu apa yang dilanggar?",
    "Baris ganda mengganggu keunikan. Tanggal mustahil melanggar validitas. Cocokkan setiap gejala dengan jenis kesalahan yang sesuai."
  ],
  [
    "data-steward",
    "SKB-PRAKOM-N0323 SKB-PRAKOM-X9003",
    "Unit lapangan mengumpulkan angka harian. Satu unit lain memeriksa, mengelola, dan membagikan data untuk pemakaian instansi. Bedakan perannya.",
    "Unit lapangan adalah produsen data. Unit yang memeriksa dan mendistribusikan menjalankan peran walidata."
  ],
  [
    "dataset-descriptor",
    "SKB-PRAKOM-N0328",
    "Katalog memuat nama pemilik, periode, satuan ukuran, dan keterangan tiap kolom berkas lalu lintas. Apa nama informasi katalog tersebut?",
    "Katalog menerangkan isi dan asal data untuk pengguna. Informasi deskriptif itu adalah metadata."
  ],
  [
    "data-lake",
    "SKB-PRAKOM-N0325",
    "Tim ingin menyimpan rekaman audio, JSON dan berkas teks asli. Skema analitik baru dipasang ketika bahan dibaca. Penyimpanan apa yang cocok?",
    "Karena format mentah dipertahankan dan skema diterapkan saat baca, gunakan data lake untuk kebutuhan itu."
  ],
  [
    "data-etl",
    "SKB-PRAKOM-N0326",
    "Tim menarik dua berkas, menyamakan satuan, lalu memasukkan hasilnya ke gudang analitik. Apa nama urutan ini?",
    "Tarik = extract, samakan = transform, simpan hasil = load. Urutannya ETL."
  ],
  [
    "breach-time",
    "SKB-PRAKOM-N0324",
    "Dalam latihan PDP, kejadian diketahui Senin pukul 09.00. Jika batas pemberitahuan 3 × 24 jam, kapan batas waktunya?",
    "Tambahkan 72 jam ke waktu diketahui. Hasilnya Kamis pukul 09.00."
  ],
  [
    "traffic-throttle",
    "SKB-PRAKOM-X9017",
    "Sebuah layanan jadwal menerima 300 permintaan per detik dari satu klien dan kebanjiran pencarian yang identik. Bagaimana melindungi layanan sah?",
    "Batasi laju per klien, terapkan batas kapasitas, dan gunakan cache untuk respons publik yang memang dapat dipakai ulang."
  ],
  [
    "release-blue-green",
    "SKB-PRAKOM-X9020",
    "Tim perlu mengganti versi katalog dengan kesempatan pulih cepat bila uji produksi gagal. Dua lingkungan identik tersedia. Apa langkahnya?",
    "Jalankan versi baru di lingkungan cadangan, uji kesehatan, lalu alihkan trafik. Jika gagal, kembalikan trafik ke versi lama."
  ],
  [
    "queue-workers",
    "SKB-PRAKOM-X9021",
    "Saat pendaftaran, pengguna mengunggah foto dan perlu menerima konfirmasi tanpa menunggu pemrosesan gambar. Bagaimana memisahkan kedua aktivitas?",
    "Simpan pekerjaan ke antrean dan kembalikan ID pekerjaan. Worker memproses gambar di latar belakang dengan kapasitas yang dikendalikan."
  ],
  [
    "noise-median",
    "LQ-PRKM-S3-1",
    "Pada contoh citra abu-abu sebuah piksel bernilai 255 tetapi semua tetangganya bernilai 20. Filter apa yang tahan terhadap lonjakan ini?",
    "Median lingkungan tetap 20, sedangkan rata-rata ikut tertarik oleh 255. Filter median membantu mengurangi bintik impulsif."
  ],
  [
    "map-services",
    "LQ-PRKM-S3-2 LQ-PRKM-TIP-3",
    "Aplikasi perlu menampilkan peta dasar cepat dan memfilter poligon desa menurut jumlah penduduk. Bedakan layanan kedua kebutuhan.",
    "Peta dasar cocok memakai gambar atau ubin WMS/WMTS. Untuk filter geometri dan atribut, gunakan layanan fitur seperti WFS."
  ],
  [
    "spatial-buffer",
    "LQ-PRKM-S3-3",
    "Cari sekolah yang berjarak 500 meter dari lintasan jalan. Apa operasi spasialnya?",
    "Buat buffer 500 meter di sekitar jalur dengan sistem koordinat bermeter. Seleksi sekolah yang beririsan dengan zona tersebut."
  ],
  [
    "image-bytes",
    "LQ-PRKM-S4-2",
    "Berapa ukuran mentah lima gambar 640 × 480 dengan RGB masing-masing 8 bit per kanal?",
    "Satu piksel 3 byte. Total 640 × 480 × 3 × 5 = 4.608.000 byte, sekitar 4,61 MB desimal."
  ],
  [
    "print-color",
    "LQ-PRKM-TIP-2",
    "Warna hijau terang pada monitor sulit direproduksi di brosur cetak. Mengapa dan bagaimana mengujinya?",
    "Layar memakai RGB aditif dan cetak umumnya CMYK. Simulasikan dengan profil printer dan bahan cetak lalu lakukan cetak uji."
  ],
  [
    "slump-workability",
    "tek-beton-fc-slump-02",
    "Dua adukan beton segar memiliki penurunan kerucut 40 mm dan 95 mm. Data mana yang ditunjukkan tes ini?",
    "Slump menunjukkan konsistensi atau kemudahan pengerjaan beton segar. Uji kuat tekan memakai prosedur dan benda uji lain."
  ],
  [
    "ductile-frames",
    "tek-gempa-sni1726-04 tek-v58-03",
    "Pada model latihan, rangka A membentuk sendi plastis di ujung balok dan rangka B di beberapa kolom lantai yang sama. Mana yang mengurangi risiko mekanisme lantai?",
    "Mekanisme balok yang direncanakan memberi pelelehan lebih tersebar. Pada uji lentur, penampang terkendali tarik memperlihatkan pelelehan baja sebelum keruntuhan tekan. Baca kondisi penampang sebelum memilih faktor reduksi."
  ],
  [
    "pavement-layers",
    "tek-jalan-cbr-lapis-06 tek-jalan-kelaikan-las-acwc-07",
    "Gambar pekerjaan memuat lapis aspal aus, pondasi agregat, pondasi bawah dan tanah dasar. Urutkan dari bawah.",
    "Tanah dasar menopang pondasi bawah, disusul pondasi atas dan lapisan permukaan. Lapis aus berbatasan langsung dengan roda."
  ],
  [
    "rational-flow",
    "tek-drainase-rasional-q-09 tek-v58-17",
    "Dua daerah kecil memiliki luas dan intensitas sama. Koefisien limpasan A 0,35 dan B 0,70. Bandingkan debit puncak rasionalnya.",
    "Pada Q = k × C × I × A, menggandakan C menggandakan Q jika faktor lain tetap. Jika I dicari dari kurva IDF, gunakan durasi yang sesuai waktu konsentrasi."
  ],
  [
    "soil-compaction",
    "tek-ukur-kadar-air-proctor-10 tek-v58-15",
    "Berat isi kering lapangan 1,84 dan maksimum laboratorium 2,00 dalam satuan sama. Berapa persentase pemadatannya?",
    "Uji laboratorium seperti Proctor menghasilkan acuan maksimum. Rasio lapangan ÷ acuan × 100% = 92%."
  ],
  [
    "weir-dam",
    "tek-sda-bendung-vs-bendungan-12",
    "Sawah perlu mengalihkan sebagian aliran sungai sepanjang musim. Proyek lain ingin menahan air musim hujan untuk dipakai saat kering. Fungsinya berbeda bagaimana?",
    "Pekerjaan pertama menaikkan muka air untuk pengalihan dengan bendung. Pekerjaan kedua memakai bendungan untuk menyimpan cadangan."
  ],
  [
    "water-indicators",
    "tek-ipl-sanitasi-stp-14 tek-spam-kualitas-air-pmk2-43",
    "Laboratorium menerima hasil kekeruhan, pH, dan E. coli. Kelompokkan ketiga indikator sebelum membandingkannya dengan baku mutu.",
    "Kekeruhan indikator fisik, pH kimia, dan E. coli mikrobiologi. Nilai ambang bergantung tujuan dan standar pengujian."
  ],
  [
    "earned-value",
    "tek-proyek-kurva-s-evm-20",
    "Nilai hasil EV Rp80 juta, rencana PV Rp100 juta, biaya AC Rp90 juta. Bagaimana jadwal dan biaya?",
    "SPI = EV/PV = 0,80, berarti hasil di bawah rencana. CPI = EV/AC sekitar 0,89, berarti biaya melebihi nilai hasil."
  ],
  [
    "critical-path",
    "tek-proyek-cpm-kritis-21",
    "Jalur A–B selesai dalam 6 hari, C–D dalam 9 hari. Keduanya harus selesai sebelum serah terima. Jika D terlambat 1 hari, berapa durasi proyek?",
    "Jalur C–D menentukan durasi awal 9 hari. Dengan keterlambatan D, durasi menjadi 10 hari selama jalur lain tetap."
  ],
  [
    "unit-price-contract",
    "tek-proyek-tkdn-konstruksi-23",
    "Harga pemasangan pagar disepakati Rp300.000 per meter. Survei akhir mengukur 180 meter, dari perkiraan 200. Apa dasar bayar contoh ini?",
    "Dalam kontrak harga satuan, kuantitas terpasang yang diterima dikali harga satuan. 180 × Rp300.000 = Rp54 juta."
  ],
  [
    "curing",
    "tek-beton-bekisting-curing-24",
    "Dua panel beton diuji. Satu panel dijaga lembap, panel lain langsung dibiarkan mengering. Mengapa penanganan ini berpengaruh ke hasil?",
    "Ketersediaan air mendukung hidrasi semen. Pengeringan berlebihan mengganggu proses itu dan meningkatkan risiko retak dini."
  ],
  [
    "banked-curve",
    "tek-jalan-geom-alinyemen-26 tek-v58-12",
    "Satu tikungan dirancang dengan sisi luar lebih tinggi dari sisi dalam. Apa fungsi kemiringan itu pada gerak kendaraan?",
    "Kemiringan memberi komponen gaya ke arah pusat tikungan sehingga sebagian kebutuhan gaya lateral dipenuhi tanpa hanya mengandalkan gesekan."
  ],
  [
    "water-measure",
    "tek-sda-pintu-air-kalibrasi-27",
    "Dua kelompok petani menerima jatah debit yang berbeda. Bagaimana memeriksa penyalurannya di saluran cabang?",
    "Gunakan bangunan ukur yang terkalibrasi dan pencatatan debit. Posisi pintu saja belum menunjukkan berapa debit sebenarnya."
  ],
  [
    "bim-conflict",
    "tek-bim-spbe-konstruksi-29",
    "Jalur pipa pada gambar utilitas memotong balok pada rancangan struktur. Apa manfaat BIM sebelum pelaksanaan?",
    "Gabungkan model disiplin, jalankan pemeriksaan benturan dan koordinasikan perubahan sebelum pemasangan."
  ],
  [
    "concrete-cover",
    "tek-beton-selimut-korosi-30",
    "Pada balok dekat laut, tebal beton dari permukaan hingga baja tulangan berkurang. Mengapa kondisi ini penting saat inspeksi?",
    "Selimut memisahkan baja dari lingkungan. Selimut yang kurang dapat membuat air dan ion korosif lebih mudah mencapai tulangan."
  ],
  [
    "iwrm",
    "tek-sda-kualitas-sungai-32",
    "Satu DAS perlu menjaga mata air, memasok irigasi dan mengurangi banjir hilir. Apa cara menilai rencana yang terpadu?",
    "Periksa konservasi di hulu, pemanfaatan yang adil, serta pengendalian risiko di hilir pada satu skala DAS."
  ],
  [
    "nondestructive-test",
    "tek-uji-palu-hammer-upv-35 tek-v58-04",
    "Inspeksi awal ingin membandingkan kekerasan permukaan dua kolom dan menilai kondisi internalnya tanpa merusak. Apa yang bisa diukur?",
    "Rebound hammer membandingkan pantulan permukaan, sedangkan UPV membandingkan rambatan gelombang. Jika perlu penentuan kuat tekan langsung, pertimbangkan pengujian inti dengan prosedur yang sesuai."
  ],
  [
    "deep-foundations",
    "tek-pondasi-daya-dukung-36",
    "Beban gedung cukup besar, tanah atas mudah mampat, dan lapisan yang lebih kompeten ditemukan lebih dalam. Apa yang dibandingkan perencana?",
    "Bandingkan daya dukung dan penurunan fondasi dangkal dengan opsi fondasi dalam yang menyalurkan beban ke tanah lebih kompeten."
  ],
  [
    "ties",
    "tek-beton-sengkang-geser-41 tek-v58-01",
    "Pada uji model kolom, selimut terkelupas dan tulangan memanjang mulai menekuk ke luar. Komponen apa yang menahan inti dan tulangan?",
    "Sengkang tertutup memberi kekangan lateral pada inti beton dan tulangan memanjang. Bandingkan fungsi ini dengan fungsi tulangan utama menahan aksial atau lentur."
  ],
  [
    "critical-deviation",
    "tek-proyek-scm-kritis-45 tek-v58-41",
    "Dalam kontrak contoh, deviasi lebih buruk dari −8 poin persentase memicu rapat pembuktian. Rencana 55% dan realisasi 44%. Apa hasilnya?",
    "Deviasi 44 − 55 = −11 poin. Ambang kontrak contoh terlampaui. Bukti progres dan rencana pemulihan perlu diperiksa dalam mekanisme yang berlaku."
  ],
  [
    "soft-story",
    "tek-gempa-soft-story-46",
    "Bangunan latihan memiliki lantai parkir terbuka di bawah beberapa lantai dengan banyak dinding. Apa gejala yang perlu diuji dalam model gempa?",
    "Bila kekakuan lateral lantai parkir jauh lebih kecil, simpangan dapat terkonsentrasi di sana. Itu ciri lantai lunak."
  ],
  [
    "pavement-choice",
    "tek-jalan-rigd-vs-flex-47",
    "Perencana membandingkan jalan lokal ringan dan terminal dengan truk berat berhenti berulang. Parameter apa yang memengaruhi evaluasi tipe perkerasan?",
    "Bandingkan beban berulang, kekakuan, drainase, pemeliharaan dan biaya umur layan. Pertimbangkan pelat beton kaku untuk kasus beban berat bila memenuhi analisis."
  ],
  [
    "infiltration",
    "tek-sda-biopori-sumur-resapan-48",
    "Halaman sekolah sering mengalirkan hujan ke jalan. Apa efek menambah area berpori yang bisa menampung dan meresapkan air?",
    "Sebagian air tertahan dan masuk tanah jika kondisi hidrogeologi mendukung. Debit puncak limpasan keluar dapat berkurang."
  ],
  [
    "drawing-record",
    "tek-proyek-asbuilt-shopdraw-50 tek-v58-45",
    "Pipa pada proyek air dipasang 0,4 m berbeda dari gambar kerja karena benturan. Gambar mana yang membantu petugas menemukan pipa setelah proyek?",
    "Catat posisi terpasang dalam as-built drawing. Shop drawing dipakai untuk merencanakan detail pelaksanaan sebelum pemasangan."
  ],
  [
    "river-bank",
    "tek-sda-ekohidrolik-sungai-53",
    "Tebing saluran terkikis berkala. Tim membandingkan pelindung batu bervegetasi dengan pelurusan beton licin. Apa yang harus dinilai?",
    "Periksa perlindungan tebing, perubahan kecepatan dan habitat, serta dampak hilir. Vegetasi dan struktur penahan dapat dipadukan sesuai kondisi tapak."
  ],
  [
    "value-engineering",
    "tek-proyek-value-engineering-55",
    "Dua rancangan mencapai kapasitas dan umur layan setara. Opsi A biaya siklus hidup Rp90 juta, B Rp75 juta. Bagaimana menilai nilainya?",
    "Verifikasi fungsi, mutu dan risiko tetap setara. Jika benar, B memberi fungsi yang sama dengan biaya lebih rendah."
  ],
  [
    "scour",
    "tek-jembatan-scouring-pilar-57",
    "Sesudah banjir, inspeksi menemukan lubang dalam di sekeliling pilar. Bentang terlihat utuh. Mekanisme apa yang ditelusuri?",
    "Aliran mempercepat erosi dasar di sekitar pilar dan membuka fondasi. Cari bukti gerusan lokal serta perubahan dasar sungai."
  ],
  [
    "slab-ratio",
    "tek-v58-02",
    "Pelat berukuran 3 × 8 m didukung tepinya dan soal memakai kriteria rasio bentang 2. Hitung rasio dan tafsirkan.",
    "8/3 sekitar 2,67, lebih besar dari 2. Untuk tumpuan dan asumsi yang ditentukan, perilaku utamanya satu arah."
  ],
  [
    "standard-axle",
    "tek-v58-10",
    "Sepuluh lintasan truk masing-masing ekuivalen dengan tiga lintasan sumbu standar. Berapa akumulasi ekuivalennya?",
    "Kalikan jumlah lintasan dengan faktor ekuivalensi. Hasilnya 30 lintasan sumbu standar."
  ],
  [
    "prime-tack",
    "tek-v58-11",
    "Satu pekerjaan memasang aspal di atas agregat belum terikat. Pekerjaan lain menambah lapis aspal di atas aspal lama. Apa perbedaan lapis pengikatnya?",
    "Di atas agregat digunakan prime coat dengan fungsi resap. Antarlapis beraspal digunakan tack coat untuk ikatan."
  ],
  [
    "balanced-construction",
    "tek-v58-13",
    "Jembatan perlu melintasi alur yang tetap dipakai kapal selama konstruksi. Bagaimana pemasangan segmen dari pilar menjaga alur bebas perancah?",
    "Majukan segmen dari pilar dengan pasangan seimbang sehingga momen konstruksi terkendali, tanpa perancah yang memenuhi alur."
  ],
  [
    "crossfall",
    "tek-v58-18",
    "Pada lintasan datar terlihat air menggenang di tengah. Apa fungsi kemiringan melintang normal?",
    "Berikan jalur gravitasi menuju tepi atau titik penangkap agar air meninggalkan permukaan. Ini mengurangi genangan yang mengganggu kendaraan."
  ],
  [
    "manning",
    "tek-v58-19",
    "Kedua saluran punya R dan S sama. Saluran A memiliki n = 0,015 dan B n = 0,030. Bandingkan kecepatannya.",
    "Kecepatan Manning berbanding terbalik dengan n. Dengan kondisi lain sama, A mengalir dua kali lebih cepat dari B."
  ],
  [
    "irrigation-rate",
    "tek-v58-21",
    "Intake melayani 800 ha. Kebutuhan air 1,5 liter per detik per ha. Berapa m³ per detik?",
    "Kalikan menjadi 1.200 liter per detik, lalu bagi 1.000. Hasil 1,20 m³ per detik."
  ],
  [
    "seepage-path",
    "tek-v58-22",
    "Model bendung menunjukkan air merembes lewat lintasan pendek di bawah tubuh bangunan. Apa tujuan memperpanjang lintasan itu?",
    "Lintasan lebih panjang dapat menurunkan gradien hidraulik dan membantu mengurangi risiko piping, dengan pemeriksaan geoteknik yang sesuai."
  ],
  [
    "unit-cost",
    "tek-v58-44",
    "Pekerjaan 60 m³ memerlukan pekerja 0,5 OH/m³ dengan upah Rp120.000/OH. Berapa komponen biaya upahnya?",
    "60 × 0,5 = 30 OH. Total 30 × Rp120.000 = Rp3.600.000. Hitung dan jumlahkan komponen lain dengan cara yang sama."
  ],
  [
    "price-index",
    "stat-bps-ihk-laspeyres-20",
    "Keranjang acuan berisi dua roti dan tiga susu. Harga roti naik dari 5 ke 6, susu tetap 4. Berapa indeks Laspeyres sederhana?",
    "Nilai keranjang awal 22, nilai pada harga baru 24. Karena kuantitas ditahan, indeks (24/22) × 100 sekitar 109,09. Untuk praktik BPS perhatikan modifikasi dan bobot yang dirujuk."
  ],
  [
    "real-growth",
    "stat-bps-pdrb-adhb-adhk-22 stat-v58-34",
    "Sebuah daerah menghasilkan barang sama banyak sementara harga naik 10%. Apakah pertumbuhan riil juga 10%?",
    "Dengan harga tahun dasar tetap, nilai riilnya tetap. Kenaikan nominal adalah perubahan harga pada contoh tersebut."
  ],
  [
    "poverty-line",
    "stat-bps-garis-kemiskinan-23",
    "Dalam studi, komponen kebutuhan makanan Rp360.000 dan nonmakanan Rp190.000. Berapa garis kemiskinan per bulan per kapita?",
    "Jumlahkan komponen dengan periode dan unit sama. Hasil Rp550.000 per kapita per bulan."
  ],
  [
    "binary-regression",
    "stat-regresi-logistik-biner-29 stat-v58-27",
    "Variabel target adalah 1 jika berkas diterima dan 0 jika ditolak. Bagaimana menjaga prediksi peluang berada di antara 0 dan 1?",
    "Gunakan model untuk respons biner, misalnya regresi logistik dengan fungsi sigmoid yang mengubah skor prediktor menjadi peluang."
  ],
  [
    "education-index",
    "stat-bps-ipm-rls-hls-30 stat-v58-30",
    "Survei mencatat tahun sekolah yang sudah ditempuh orang dewasa dan perkiraan lamanya sekolah bagi anak usia masuk sekolah. Bedakan keduanya.",
    "Pengalaman aktual masuk rata-rata lama sekolah. Perkiraan prospektif masuk harapan lama sekolah. Keduanya menyusun dimensi pengetahuan pada IPM."
  ],
  [
    "dependency-ratio",
    "stat-bps-ratio-dependency-45",
    "Terdapat 18 ribu warga usia muda dan lanjut serta 40 ribu warga usia produktif. Apa rasio ketergantungannya?",
    "18 ÷ 40 × 100 = 45. Artinya 45 orang di kelompok usia tanggungan per 100 usia produktif. Ini klasifikasi umur, bukan status kerja."
  ],
  [
    "price-terms",
    "stat-bps-ntp-petani-50",
    "Indeks harga yang diterima petani 112 dan indeks harga yang dibayar 105. Hitung NTP.",
    "112 ÷ 105 × 100 sekitar 106,67. Angka di atas 100 menunjukkan indeks penerimaan relatif lebih tinggi dari indeks pengeluaran."
  ],
  [
    "underemployment",
    "stat-bps-tpt-setengah-anggur-56",
    "Indra bekerja 18 jam dan masih mencari tambahan jam. Santi tidak bekerja dan sedang mencari kerja. Sebutkan perbedaan statusnya.",
    "Indra bekerja dengan jam di bawah batas dan ingin tambahan kerja, sesuai konsep setengah pengangguran dalam contoh. Santi dinilai dalam kategori pencari kerja tanpa pekerjaan."
  ],
  [
    "time-stationary",
    "stat-timeseries-stasioner-adf-58",
    "Dua deret tahunan sama-sama terus naik tetapi tidak berhubungan. Mengapa regresi keduanya dapat memberi R² tinggi?",
    "Tren bersama bisa menimbulkan regresi lancung. Uji sifat deret dan tangani tren sebelum menafsirkan hubungan."
  ],
  [
    "regression-slope",
    "stat-v58-23",
    "Nilai prediksi Y = 5 + 2,4X dengan R² = 0,64. Apa arti 2,4 dan 0,64?",
    "Kenaikan X satu unit menaikkan prediksi Y 2,4 unit. Model menjelaskan 64% variasi Y pada data yang dianalisis."
  ],
  [
    "regression-vif",
    "stat-v58-24",
    "Prediktor X₁ hampir seluruhnya bisa diprediksi dari X₂. Apa dampak terhadap galat baku koefisien?",
    "Multikolinearitas membuat taksiran koefisien individual kurang presisi. VIF tinggi adalah sinyal untuk memeriksa prediktor yang saling tumpang tindih."
  ],
  [
    "residual-variance",
    "stat-v58-25",
    "Plot residual pada nilai prediksi kecil sempit dan melebar pada nilai prediksi besar. Asumsi apa yang perlu diperiksa?",
    "Pola corong mengarah pada varians residual tidak konstan. Uji Breusch–Pagan atau White dapat membantu memeriksa."
  ],
  [
    "residual-timing",
    "stat-v58-26",
    "Residual tinggi pada satu kuartal cenderung diikuti residual tinggi pada kuartal berikutnya. Apa yang harus diperiksa?",
    "Kemiripan residual berurutan memberi indikasi autokorelasi positif. Periksa plot ACF dan statistik yang sesuai."
  ],
  [
    "inflation-change",
    "stat-v58-32",
    "IHK Februari tahun lalu 120 dan Februari tahun ini 126. Berapa inflasi tahunan Februari?",
    "Bandingkan bulan sama dan bagi perubahan dengan indeks periode awal. (126 − 120)/120 × 100% = 5%."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Kenali besaran, konsep atau fungsi yang ditanya. Kerjakan kasus pembanding dengan ketentuan yang sama.", example, solution);
    assign(kind, questions);
  }

  define('ipv4-range', 'Hitung ukuran blok dari prefiks dan temukan blok yang memuat alamat host.',
    'Tentukan alamat jaringan dan broadcast untuk 192.0.2.74/27.',
    'Ukuran blok 2⁵ = 32. Oktet 74 berada pada blok 64–95, jadi jaringan 192.0.2.64 dan broadcast 192.0.2.95.');
  define('ipv4-allocate', 'Hitung bit host minimum, lalu urutkan kebutuhan dari yang terbesar ketika membagi beberapa blok.',
    'Satu segmen perlu 51 host IPv4 aktif. Prefiks /27 atau /26 yang paling kecil dan cukup?',
    'Pada subnet biasa, /27 menyediakan 2⁵ − 2 = 30 host, sedangkan /26 menyediakan 2⁶ − 2 = 62. Gunakan /26.');
  define('ipv4-summarize', 'Pastikan blok saling berurutan dan batas awal sejajar dengan ukuran ringkasan.',
    'Ringkas jaringan 198.51.100.0/27, 198.51.100.32/27, 198.51.100.64/27, dan 198.51.100.96/27.',
    'Empat blok berurutan masing-masing 32 alamat mencakup 0–127. Jika dimulai pada batas yang tepat, gabung menjadi 198.51.100.0/25.');
  define('ipv4-subdivide', 'Bit yang ditambahkan ke prefiks menentukan jumlah subnet. Bit yang tersisa menentukan jumlah host biasa.',
    'Berapa /27 di dalam satu /24 dan berapa host biasa tiap /27?',
    'Prefiks bertambah 3 bit, maka ada 2³ = 8 subnet. Lima bit host memberi 2⁵ − 2 = 30 per subnet biasa.');
  define('ipv4-mask', 'Ubah prefiks ke bit jaringan, lalu ubah tiap oktet ke desimal. Wildcard memakai komplemen masker.',
    'Ubah /28 menjadi subnet mask dan wildcard mask.',
    'Tiga oktet pertama seluruhnya satu. Oktet terakhir 11110000 = 240. Masker 255.255.255.240 dan wildcard 0.0.0.15.');
  define('protocol-purpose', 'Hubungkan tugas protokol dengan tahap pertukaran data yang dibutuhkan.',
    'Laptop baru masuk segmen kantor. Ia membutuhkan alamat IP otomatis lalu perlu mencari alamat portal dari nama domain. Protokol mana melakukan tiap tugas?',
    'DHCP memberikan konfigurasi jaringan. DNS menerjemahkan nama portal menjadi informasi alamat. Keduanya menyelesaikan masalah berbeda.');
  define('acid-transaction', 'Bedakan jaminan perubahan menyeluruh, aturan valid, pengaruh transaksi lain dan daya tahan setelah commit.',
    'Senilai Rp20.000 dipindahkan antara dua akun. Langkah debit berhasil tetapi langkah kredit gagal. Jaminan mana yang mengharuskan keduanya dibatalkan?',
    'Atomicity memastikan seluruh bagian berhasil bersama atau transaksi tidak jadi. Durability membahas data yang sudah berhasil di-commit.');
  define('sql-aggregation', 'Urutkan penyaringan baris, pembentukan kelompok, lalu penyaringan hasil agregat.',
    'Tim A memiliki durasi 10 dan 30 menit, Tim B 8 dan 12 menit. Tampilkan tim dengan rata-rata durasi lebih dari 15 menit.',
    'Kelompokkan menurut tim dan hitung AVG. Rata-rata A 20 dan B 10. Gunakan HAVING AVG(durasi) > 15 untuk memilih A.');
  define('data-normalization', 'Cari penentu tiap kolom dan bandingkan dengan kunci penuh. Pisahkan atribut yang bergantung pada bagian kunci.',
    'Tabel (ID_Murid, Kode_Kelas, Nama_Murid, Nilai) berkunci gabungan ID_Murid dan Kode_Kelas. Mana yang menimbulkan ketergantungan parsial?',
    'Nama_Murid ditentukan hanya oleh ID_Murid. Pindahkan nama ke tabel murid, sedangkan nilai tetap terkait pasangan murid dan kelas.');
  define('database-index', 'Cocokkan indeks dengan kolom yang dipakai untuk menyaring, mengurutkan atau melakukan join.',
    'Aplikasi sering mencari tiket berdasarkan unit lalu mengurutkan waktu. Pemeriksaan rencana kueri menunjukkan pemindaian banyak baris. Apa yang diuji?',
    'Tinjau indeks gabungan yang diawali unit lalu waktu, dan pastikan dengan rencana eksekusi serta beban nyata. Indeks tambahan juga memiliki biaya tulis.');
  define('thread-modes', 'Cari apakah data harus keluar dalam urutan kedatangan atau kebalikannya.',
    'Pengaduan A, B dan C masuk berurutan. Apa hasil pengambilan pertama pada antrean dan pada tumpukan?',
    'Antrean FIFO mengambil A. Tumpukan LIFO mengambil C. Pilih jenis struktur dari aturan urutan yang dibutuhkan.');
  define('linux-mode', 'Baca tiga digit sebagai izin pemilik, grup dan pihak lain dengan bobot r = 4, w = 2, x = 1.',
    'Terjemahkan izin 751 pada file latihan.',
    '7 = baca, tulis dan eksekusi. 5 = baca dan eksekusi. 1 = eksekusi saja. Cocokkan berturut-turut ke pemilik, grup dan pihak lain.');
  define('cia-triad', 'Pisahkan keterbatasan akses, keutuhan isi, dan kemampuan mengakses layanan ketika dibutuhkan.',
    'Berkas dibuka pihak tanpa hak, lalu nilainya berubah dan aplikasi tidak bisa dipakai warga. Petakan dampaknya.',
    'Akses tanpa hak berhubungan dengan kerahasiaan. Perubahan tanpa izin mengganggu integritas. Gangguan layanan mengganggu ketersediaan.');
  define('safe-query', 'Pisahkan data masukan dari struktur perintah basis data.',
    'Pencarian judul menerima masukan yang mengandung tanda kutip. Bagaimana menjaganya tetap dibaca sebagai data pencarian?',
    'Gunakan kueri berparameter dan kirim teks sebagai nilai terpisah. Uji hasil menggunakan input sah, termasuk tanda kutip, dan batasi izin akun aplikasi.');
  define('scrum-responsibilities', 'Tentukan apakah masalah terkait prioritas produk, proses tim, atau pengerjaan hasil sprint.',
    'Waktu tim terbatas. Permintaan pelanggan A dinilai lebih bernilai daripada B. Siapa yang mengurutkan pekerjaan dan siapa yang memfasilitasi proses?',
    'Product Owner mengurutkan Product Backlog. Scrum Master membantu efektivitas tim dan penerapan Scrum. Developers mengatur pekerjaannya untuk menghasilkan increment.');
  define('vector-raster', 'Bedakan fitur diskret berbasis geometri dari nilai per piksel yang menutupi permukaan.',
    'Peta menampilkan batas sekolah dan citra satelit. Model data apa yang cocok untuk masing-masing?',
    'Batas sekolah berupa poligon vektor. Citra satelit direkam sebagai grid piksel raster.');
  define('risk-control', 'Hubungkan aset, ancaman, peluang, dampak dan tindakan. Tinjau sisa risiko setelah pengendalian.',
    'Layanan dapat berhenti saat satu penyimpanan gagal. Tim menambah replika dan menguji pemulihan. Apa yang diperiksa setelah kontrol dipasang?',
    'Ukur apakah pemulihan memenuhi target, periksa kegagalan bersama kedua replika, dan nilai apakah risiko yang tersisa dapat diterima.');
  window.CPNSHintCases.addMatchers(/(?:PRAKOM|PRANATA KOMPUTER)/i, [
    [/ringkasan rute|summarization|dapat diringkas/i, 'ipv4-summarize'],
    [/dipecah menjadi subnet|jumlah subnet.{0,40}host/is, 'ipv4-subdivide'],
    [/wildcard mask|subnet mask.{0,45}(?:notasi cidr|setara dengan)/is, 'ipv4-mask'],
    [/alamat (?:jaringan|broadcast)|rentang alamat.{0,55}(?:akhir|broadcast)|\bIP host di tiap/i, 'ipv4-range'],
    [/\bsubnet\b.{0,120}host|host.{0,65}\bprefiks\b|\bVLSM\b|berapa (?:jumlah )?host aktif/is, 'ipv4-allocate'],
    [/alamat ip.{0,65}otomatis|protokol.{0,55}konfigurasi ip|memetakan nama domain/is, 'protocol-purpose'],
    [/sifat.+transaksi.+basis data|\bACID\b|rollback/i, 'acid-transaction'],
    [/\bGROUP BY\b|\bHAVING\b|\bSUM\(.*\)|\bAVG\(/i, 'sql-aggregation'],
    [/normalisasi.{0,45}(?:tabel|dependensi)|ketergantungan parsial|kunci primer gabungan/is, 'data-normalization'],
    [/indeks.{0,65}(?:tabel|kolom|query|kueri)|\bEXPLAIN ANALYZE\b/is, 'database-index'],
    [/\bLIFO\b|\bFIFO\b|struktur data.{0,80}(?:antrean|tumpukan)/is, 'thread-modes'],
    [/\bchmod\b|izin.{0,25}rwx/is, 'linux-mode'],
    [/triad CIA|confidentiality, integrity|kerahasiaan, integritas/i, 'cia-triad'],
    [/mencegah.{0,70}\bSQL injection\b|\bprepared statement\b/is, 'safe-query'],
    [/\bScrum\b.{0,50}(?:Product Owner|Scrum Master|backlog)|peran.{0,45}Product Owner/is, 'scrum-responsibilities'],
    [/titik.{0,35}garis.{0,35}poligon|model data.{0,45}raster/is, 'vector-raster'],
    [/risiko residual|kemungkinan.{0,55}dampak.{0,45}risiko/is, 'risk-control']
  ]);
})();
