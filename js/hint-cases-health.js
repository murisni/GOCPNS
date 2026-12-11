/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "primary-care",
    "SKB-KES-0002 kes-uu17-6pilar kes-puskesmas-promotif",
    "Puskesmas memperluas pemeriksaan tekanan darah komunitas dan konseling keluarga sebelum warga sakit berat. Pilar layanan mana yang paling dekat?",
    "Tindakan utama mendekatkan pencegahan dan deteksi dini ke masyarakat. Cocokkan dengan penguatan layanan primer."
  ],
  [
    "hand-hygiene",
    "SKB-KES-0003 kes-mutu-5momen kes-sub-ppi-5momen-isolasi-19",
    "Petugas merapikan meja di sisi ranjang tanpa menyentuh pasien lalu akan keluar dari area pasien. Momen kebersihan tangan mana yang berlaku?",
    "Kontak dengan benda di sekitar pasien menjadi pemicunya. Bedakan dari kebersihan setelah kontak langsung dengan pasien atau cairan tubuh."
  ],
  [
    "anc-visits",
    "SKB-KES-N0101",
    "Dalam audit Buku KIA, lima kunjungan antenatal terdokumentasi. Bila standar hitungan paling sedikit enam, berapa kekurangannya?",
    "Kurangi target dengan jumlah kunjungan tercatat. Masih kurang satu, dan distribusi tiap trimester diperiksa terpisah."
  ],
  [
    "early-breastfeeding",
    "SKB-KES-N0102",
    "Dalam simulasi asuhan bayi stabil, lahir pukul 09.30 dan kontak untuk menyusu dini dimulai 10.05. Masuk jam pertama setelah lahir?",
    "Selisihnya 35 menit. Penanda awal dihitung dari waktu lahir, sehingga contoh masuk jam pertama."
  ],
  [
    "exclusive-feeding",
    "SKB-KES-N0103 kes-sub-gizi-mpasi-asi-eksklusif-17",
    "Pembagian tahap gizi mencatat bayi sehat berusia 5 bulan dan bayi sehat yang telah genap 6 bulan. Di mana batas peralihannya?",
    "ASI eksklusif mencakup enam bulan pertama. Setelah genap enam bulan, MP-ASI yang sesuai usia menyertai pemberian ASI."
  ],
  [
    "first-thousand-days",
    "SKB-KES-N0104",
    "Tim ingin mengukur program 1.000 HPK. Calon sasaran A adalah ibu hamil dan anak sampai usia dua tahun. Calon B hanya anak usia dua sampai lima. Siapa yang tepat?",
    "Periode dimulai pada kehamilan dan berakhir sekitar ulang tahun kedua. Kelompok A mencakup rentang itu."
  ],
  [
    "neonatal-window",
    "SKB-KES-N0105",
    "Bayi lahir Senin 04.00, diperiksa Selasa 08.00. Dengan jendela KN1 6–48 jam setelah lahir, masuk jadwal mana?",
    "Selisihnya 28 jam, sehingga pemeriksaan termasuk jendela KN1. Hitung jam sejak lahir sebelum mengelompokkan jadwal."
  ],
  [
    "preeclampsia-evidence",
    "SKB-KES-N0106 kes-kasus-preeklamsia",
    "Dalam vignette ujian, hipertensi baru setelah 20 minggu disertai gangguan organ dan tidak ada riwayat hipertensi kronis. Bagaimana membedakannya dari hipertensi yang sudah ada sebelum hamil?",
    "Perhatikan usia kehamilan, waktu munculnya hipertensi, dan bukti gangguan organ. Gabungan dalam latihan mengarah ke preeklamsia. Pertanyaan terapi harus dicocokkan dengan protokol obstetri dan peran petugas."
  ],
  [
    "iron-count",
    "SKB-KES-N0107",
    "Kartu pemantauan dengan target 90 tablet mencatat konsumsi 68 tablet. Berapa selisih target dan catatan?",
    "90 − 68 = 22 tablet. Ini latihan menghitung ketercapaian target program dari catatan, tanpa mengubah jadwal konsumsi individual."
  ],
  [
    "birth-dose",
    "SKB-KES-N0108 kes-epi-imunisasi-dasar",
    "Audit jadwal mencatat bayi lahir pukul 12.00. Dosis lahir hepatitis B tercatat pukul 20.00. Sudah masuk batas 24 jam?",
    "Jaraknya delapan jam. Cocokkan target berdasarkan usia sejak lahir dan lihat bahwa label vaksin adalah dosis lahir."
  ],
  [
    "bcg-target",
    "SKB-KES-N0109",
    "Pada lembar imunisasi bayi, satu kolom bertuliskan BCG dan satu MR. Pasangkan dengan penyakit sasaran.",
    "BCG ditujukan untuk mencegah bentuk berat tuberkulosis pada anak. MR ditujukan untuk campak dan rubela."
  ],
  [
    "immunization-age",
    "SKB-KES-N0110",
    "Jadwal latihan memberi MR pertama pada usia sembilan bulan. Bayi lahir 12 Januari. Kapan ia genap sembilan bulan?",
    "Tambahkan sembilan bulan kalender menjadi 12 Oktober. Cek usia target, dosis dan jadwal imunisasi yang dipakai di soal."
  ],
  [
    "vitamin-a-cohort",
    "SKB-KES-N0111",
    "Lembar latihan membagi dosis program kapsul biru untuk 6–11 bulan dan kapsul merah untuk 12–59 bulan. Kategori mana untuk usia 18 bulan?",
    "Cocokkan usia dengan rentang yang memuatnya. Usia 18 bulan masuk kelompok kapsul merah dalam skenario."
  ],
  [
    "height-age",
    "SKB-KES-N0112",
    "Vignette memberi TB/U −2,5 SD dan BB/TB −0,5 SD. Indeks mana yang menunjukkan masalah panjang atau tinggi menurut umur?",
    "TB/U adalah tinggi menurut umur. Skor di bawah −2 pada indeks itu menunjukkan pendek menurut umur, berbeda dari kurus menurut tinggi."
  ],
  [
    "weight-height",
    "SKB-KES-N0113",
    "Vignette memberi BB/TB −2,6 SD dan TB/U −0,3 SD. Temuan apa yang ditunjukkan oleh indeks pertama?",
    "BB/TB memberi informasi berat relatif terhadap tinggi. Hasil rendah mengarah ke wasting. TB/U dipakai untuk menilai tinggi menurut umur."
  ],
  [
    "hb-threshold",
    "SKB-KES-N0114",
    "Dalam lembar latihan, batas Hb untuk trimester yang disebut adalah 11 g/dL. Dua hasilnya 10,6 dan 11,3 g/dL. Mana yang di bawah batas?",
    "10,6 lebih kecil dari 11. Cek trimester, satuan, dan definisi ambang yang digunakan dalam kasus."
  ],
  [
    "bp-threshold",
    "SKB-KES-N0122",
    "Sebuah latihan memakai batas klinik sistolik 140 atau diastolik 90. Hasil ukur tercatat 146/86. Komponen mana yang melampaui ambang latihan?",
    "Sistolik 146 melewati batas, diastolik 86 berada di bawahnya. Satu hasil ukur latihan hanya mengelompokkan angka; penetapan diagnosis mengikuti pemeriksaan yang sesuai."
  ],
  [
    "glucose-threshold",
    "SKB-KES-N0123 kes-kasus-diabetes-skrining",
    "Soal membedakan pemeriksaan puasa dan sewaktu. Hasil A diberi label puasa, hasil B sewaktu. Apakah keduanya otomatis memakai ambang puasa yang sama?",
    "Kelompokkan hasil berdasarkan jenis sampel dan gejala sebelum memilih ambang. Soal dengan glukosa puasa memerlukan kriteria yang berbeda dari glukosa sewaktu dengan gejala khas."
  ],
  [
    "cerdik",
    "SKB-KES-N0124",
    "Poster CERDIK menampilkan pesan agar rumah bebas dari asap rokok. Huruf apa yang menyatakan tindakan itu?",
    "Huruf E mewakili Enyahkan asap rokok. Cocokkan setiap huruf dengan tindakan yang diingatkan."
  ],
  [
    "health-determinants",
    "SKB-KES-N0125",
    "Dua kampung punya akses klinik setara, tetapi satu memakai sumber air tercemar. Kelompok faktor kesehatan apa yang membedakan keduanya?",
    "Kualitas air masuk faktor lingkungan dalam model Blum. Pisahkan dari perilaku warga, pelayanan, dan keturunan."
  ],
  [
    "prevention-level",
    "SKB-KES-N0126",
    "Program A mencegah kecelakaan, B mendeteksi penyakit lebih dini, C membantu pemulihan fungsi setelah sakit. Pasangkan dengan tingkat pencegahan.",
    "A primer, B sekunder, dan C tersier. Gunakan tahap masalah untuk menentukan klasifikasi."
  ],
  [
    "drug-mark",
    "SKB-KES-N0128",
    "Kemasan A menampilkan lingkaran hijau, kemasan B lingkaran biru dengan peringatan. Apa kategori B?",
    "Lingkaran biru dengan peringatan menunjukkan obat bebas terbatas. Kenali kategori dari tanda, lalu baca informasi obat."
  ],
  [
    "medication-checks",
    "SKB-KES-N0129 kes-sub-resep-5benar-pasien-16 kes-sub-keselamatan-skp-6langkah-15",
    "Dua pasien bernama sama berada di satu ruangan. Dalam simulasi, bagaimana petugas memastikan resep dan pasien cocok?",
    "Verifikasi dua identitas yang disetujui sebelum tindakan. Lalu cocokkan obat, dosis, rute, waktu dan pencatatan sesuai prosedur aman."
  ],
  [
    "nursing-assessment",
    "SKB-KES-N0130",
    "Catatan menggambarkan wawancara, observasi, dan pengumpulan tanda vital sebelum perawat menyusun rencana. Apa tahapnya?",
    "Kegiatan awal mengumpulkan data pasien. Itu pengkajian, yang menjadi dasar penetapan masalah dan perencanaan."
  ],
  [
    "gcs-sum",
    "SKB-KES-N0131",
    "Kartu latihan mencatat skor maksimum E4, V5 dan M6. Berapa total GCS maksimum?",
    "Jumlahkan tiga komponen 4 + 5 + 6 = 15. Pastikan komponen yang dinilai lengkap."
  ],
  [
    "pressure-care",
    "SKB-KES-N0132",
    "Dalam protokol simulasi, pemantauan menempatkan reposisi tiap 2 jam. Posisi terakhir dicatat pukul 10.20. Kapan jatuh tempo berikutnya di simulasi?",
    "Tambahkan durasi dari waktu reposisi terakhir. Contoh menghasilkan 12.20. Jadwal klinis ditentukan dari penilaian risiko dan kondisi pasien."
  ],
  [
    "bls-rate",
    "SKB-KES-N0133",
    "Manekin mencatat 54 kompresi dalam 30 detik. Berapa laju per menit dan bagaimana perbandingannya dengan 100–120 per menit?",
    "54 × 2 = 108 per menit. Nilai itu berada dalam rentang latihan. Laju diukur terpisah dari kedalaman."
  ],
  [
    "bls-ratio",
    "SKB-KES-N0134",
    "Simulasi memakai 30 kompresi dan 2 ventilasi per siklus pada orang dewasa tanpa jalan napas lanjut. Berapa ventilasi setelah tiga siklus lengkap?",
    "Kalikan dua ventilasi per siklus dengan tiga. Total enam. Cek bahwa skenario benar-benar menyebut rasio siklus yang sedang diuji."
  ],
  [
    "bls-depth",
    "SKB-KES-N0135",
    "Pada manekin dewasa, alat menunjukkan rata-rata kedalaman 4 cm, dibanding sasaran latihan sekitar 5–6 cm. Apa hasil evaluasinya?",
    "Kedalaman rata-rata kurang dari sasaran. Ini metrik yang berbeda dari laju, jeda dan recoil."
  ],
  [
    "choking-signs",
    "SKB-KES-N0137",
    "Dalam latihan BHD, orang A masih dapat batuk kuat, sedangkan B tak mampu bicara atau batuk efektif sambil memegang leher. Siapa menunjukkan sumbatan berat?",
    "B menunjukkan sumbatan berat. Algoritme AHA 2025 untuk dewasa sadar dengan sumbatan berat memakai lima tepukan punggung diikuti lima dorongan perut, dengan penyesuaian kondisi sesuai algoritme."
  ],
  [
    "stbm",
    "SKB-KES-N0138",
    "Program sanitasi desa membangun jamban dan menargetkan penghentian kebiasaan buang air besar di sungai. Pilar mana yang tepat?",
    "Fokus perilakunya menghentikan buang air besar sembarangan. Bedakan dari pilar air dan pangan, cuci tangan, sampah, dan limbah cair rumah tangga."
  ],
  [
    "sharps",
    "SKB-KES-N0139 kes-mutu-jarum-bekas",
    "Simulasi memberikan kasa kotor dan jarum bekas. Wadah mana yang harus dipilih untuk benda yang dapat menembus kantong?",
    "Benda tajam masuk wadah benda tajam yang tahan tusuk dan ditandai. Jenis limbah menentukan kategori wadahnya."
  ],
  [
    "ppe-purpose",
    "SKB-KES-N0140 kes-mutu-apd-level",
    "Petugas latihan akan melepas APD setelah tindakan. Sarung tangan paling terkontaminasi dan respirator masih diperlukan sampai meninggalkan zona. Apa yang harus dirujuk?",
    "Ikuti urutan pelepasan pada protokol isolasi. Pada urutan lazim, sarung tangan dilepas awal. Perlindungan jalan napas dilepas pada tahap dan lokasi yang ditetapkan."
  ],
  [
    "registration-license",
    "kes-uu17-str-seumur",
    "Seorang tenaga kesehatan memiliki catatan registrasi profesi tetapi akan bekerja di tempat praktik baru. Berkas mana yang memeriksa kewenangan di lokasi praktik?",
    "Bedakan registrasi profesi dari izin praktik yang terkait pelaksanaan praktik. Periksa masa berlaku dan syarat masing-masing pada aturan yang dirujuk."
  ],
  [
    "health-data-exchange",
    "kes-uu17-satusehat",
    "Klinik, laboratorium dan rumah sakit memakai sistem berbeda, tetapi perlu bertukar data kesehatan terstandar. Fungsi apa yang dibutuhkan?",
    "Diperlukan platform interoperabilitas data kesehatan, dengan identitas, format, dan akses yang terkendali. Di Indonesia fungsi itu dijalankan melalui SATUSEHAT."
  ],
  [
    "emergency-access",
    "kes-uu17-wajib-kerja-nakes",
    "Dalam latihan layanan gawat darurat, pasien perlu pertolongan segera, tetapi loket meminta penyelesaian administrasi terlebih dahulu. Apa masalahnya?",
    "Alur administrasi harus mengikuti prioritas klinis. Pada kasus gawat darurat, pelayanan yang dibutuhkan tidak boleh ditunda untuk permintaan uang muka."
  ],
  [
    "health-spm",
    "kes-spm-kabkota kes-ilp-klaster kes-spm-odgj kes-spm-lansia",
    "Puskesmas mengatur jadwal skrining usia lanjut, layanan ibu dan anak, dan dukungan untuk ODGJ. Bagaimana memetakan sasaran masing-masing?",
    "Cocokkan usia, kondisi, dan tujuan setiap layanan ke kelompok sasaran serta indikator yang disebut. Pengelompokan memberi jalur layanan sesuai kebutuhan warga."
  ],
  [
    "cold-chain",
    "kes-epi-coldchain",
    "Catatan pengiriman menunjukkan vaksin tersimpan di sebelah ice pack yang belum dikondisikan dan indikator mendeteksi pembekuan. Apa tindakan penilaian awal?",
    "Karantina produk yang terdampak, cek indikator dan catatan suhu, lalu rujuk ketentuan produk. Vaksin yang peka beku dinilai berbeda dari vaksin yang pernah terlalu hangat."
  ],
  [
    "nutrition-interventions",
    "kes-epi-stunting-intervensi sos-stunting-pola-asuh-kpm-29",
    "Program A memperbaiki praktik pemberian makanan balita. Program B memperbaiki akses air minum dan sanitasi. Kelompokkan dua tindakan.",
    "A menyasar langsung praktik gizi sehingga termasuk spesifik. B memperbaiki penyebab pendukung sehingga termasuk sensitif."
  ],
  [
    "patient-goals",
    "kes-mutu-6skp kes-mutu-akreditasi-tujuan",
    "Unit memperbaiki identifikasi pasien, pelaporan kejadian, dan pencatatan handover. Ukuran apa yang sejalan dengan keselamatan pasien?",
    "Ukur kepatuhan verifikasi identitas dan komunikasi handover. Periksa kejadian dan tindak lanjut untuk memperbaiki mutu pelayanan secara berkelanjutan."
  ],
  [
    "look-alike-meds",
    "kes-mutu-lasa",
    "Dua obat dalam simulasi berlabel mirip dan berulang kali tertukar saat diambil. Apa perbaikan sistemnya?",
    "Pisahkan penyimpanan, tandai perbedaan nama atau kekuatan, dan verifikasi saat pengambilan. Catat kejadian untuk mengecek apakah risiko berkurang."
  ],
  [
    "sentinel-review",
    "kes-mutu-ikp-sentinel",
    "Latihan membedakan kesalahan yang tertangkap sebelum mencapai pasien dan kejadian yang menimbulkan cedera permanen. Apa beda penanganan mutunya?",
    "Nilai apakah kejadian mencapai pasien dan dampaknya. Cedera permanen membutuhkan pelaporan dan telaah sistematik sesuai prosedur sentinel yang berlaku."
  ],
  [
    "antibiotic-review",
    "kes-farmasi-antibiotik",
    "Dalam rapat mutu, rumah sakit meninjau penggunaan antibiotik yang terus diperpanjang tanpa penilaian ulang. Informasi apa yang diperlukan?",
    "Periksa indikasi, hasil pemeriksaan, respons pasien, dan durasi sesuai pedoman. Tindak lanjut dilakukan oleh penanggung jawab klinis."
  ],
  [
    "health-waste",
    "kes-kesling-limbah-b3",
    "Latihan pemilahan memberi kain bersih, kasa dengan darah, dan jarum bekas. Bagaimana mengelompokkan tiga benda?",
    "Pisahkan sampah biasa, limbah yang berpotensi infeksius, dan benda tajam. Ikuti kode wadah setempat dan gunakan wadah tahan tusuk untuk jarum."
  ],
  [
    "germas",
    "kes-kasus-promkes-germas",
    "Panitia GERMAS ingin mengurangi kebiasaan duduk lama pegawai. Usulan mana lebih sesuai, kegiatan bergerak rutin atau satu poster setahun?",
    "Kegiatan bergerak rutin mengubah perilaku yang disasar. Gunakan contoh seperti jalan bersama yang bisa diikuti dan dicatat."
  ],
  [
    "health-reserve",
    "kes-kemen-tenaga-cadangan",
    "Banjir membuat klinik setempat kekurangan tenaga. Tim daerah memiliki daftar tenaga cadangan siap penugasan. Kapan daftar itu dipakai?",
    "Nilai kebutuhan layanan dan keterbatasan tenaga lokal, lalu mobilisasi cadangan melalui koordinasi tanggap krisis."
  ],
  [
    "rabies-exposure",
    "kes-epi-rabies-luka",
    "Dalam skenario penilaian paparan, seseorang mengalami gigitan hewan yang status vaksinnya tidak diketahui. Apa yang perlu dicatat untuk rujukan?",
    "Catat jenis hewan, waktu paparan, lokasi dan jenis luka, perawatan awal, serta status imunisasi. Hubungkan segera ke fasilitas yang menilai profilaksis pascapajanan sesuai protokol."
  ],
  [
    "dehydration-signs",
    "kes-kasus-dehidrasi-diare",
    "Dalam latihan MTBS, satu anak diare minum biasa dan aktif. Anak lain sangat haus, gelisah, dan matanya cekung. Bagaimana membedakan keduanya?",
    "Baca kombinasi keadaan umum, mata, kemampuan minum, dan turgor pada bagan yang dirujuk. Kasus kedua memiliki tanda yang memerlukan penilaian dehidrasi."
  ],
  [
    "cfr-calculation",
    "kes-epi-cfr-formula",
    "Wabah mencatat 8 kematian dari 320 kasus. Berapa case fatality rate?",
    "Bagi kematian akibat penyakit dengan jumlah kasus, lalu kalikan 100. Nilainya 2,5%."
  ],
  [
    "labor-chart",
    "kes-sub-svg-partograf-01",
    "Pada bagan latihan, dua titik pemeriksaan menunjukkan pembukaan tetap setelah beberapa jam. Mana yang diperiksa sebelum memilih tindakan?",
    "Baca waktu dan pembukaan pada sumbu yang benar. Bandingkan pola kemajuan dengan panduan yang dipakai, lalu telaah kontraksi, kondisi ibu, dan penurunan janin."
  ],
  [
    "bls-sequence",
    "kes-sub-gagal-jantung-abcde-04",
    "Tim menjalani simulasi dewasa kolaps di lokasi aman. Pasien tidak merespons dan tidak bernapas normal. Apa tujuan mengaktifkan bantuan dan mengambil AED sejak awal?",
    "Bantuan dan AED mempercepat dukungan. Urutkan penilaian kondisi, aktivasi bantuan, kompresi dan penggunaan AED sesuai algoritme serta tingkat pelatihan yang disebut."
  ],
  [
    "severe-allergy",
    "kes-sub-syok-anafilaksis-05",
    "Dalam simulasi klinis, pasien mendadak sulit bernapas dan kolaps setelah makan kacang. Tim perlu memilih terapi pertama untuk dugaan anafilaksis. Mana yang diprioritaskan?",
    "Gangguan napas dan sirkulasi akut menunjukkan keadaan darurat. Pada protokol anafilaksis, epinefrin intramuskular adalah terapi pertama, bersamaan dengan aktivasi bantuan darurat."
  ],
  [
    "fefo",
    "kes-sub-farmasi-lasa-fifo-07",
    "Kotak A datang lebih dulu tetapi kedaluwarsa bulan November. Kotak B baru datang dan kedaluwarsa Juli. Kotak mana diambil dulu bila masih layak?",
    "Gunakan tanggal kedaluwarsa sebagai urutan FEFO. B didahulukan karena Juli lebih awal. FIFO mengurutkan dari waktu masuk."
  ],
  [
    "immunity-coverage",
    "kes-sub-kesmas-imunisasi-dasar-09",
    "Dua desa berukuran sama memiliki cakupan imunisasi 99% dan 75%. Apakah rata-rata saja cukup untuk mengetahui risiko kantong rentan?",
    "Rata-rata 87% menyembunyikan perbedaan antarwilayah. Evaluasi cakupan setiap desa terhadap sasaran program, terutama desa yang tertinggal."
  ],
  [
    "dengue-source-control",
    "kes-sub-kesmas-dbd-3mplus-10",
    "Setelah pengasapan, inspeksi menemukan jentik di wadah air terbuka. Mengapa kegiatan pemberantasan sarang tetap diperlukan?",
    "Pengendalian nyamuk dewasa tidak menghilangkan tempat berkembang biak. Periksa, bersihkan dan tutup wadah air sebagai bagian pengendalian sumber."
  ],
  [
    "burn-fluid-arithmetic",
    "kes-sub-luka-bakar-fluid-11",
    "Lembar ujian memberikan faktor 4 mL × kg × persen luas luka. Pasien hipotetis 50 kg dengan luas 20%, dan soal meminta separuh volume hasil rumus. Berapa?",
    "4 × 50 × 20 = 4.000 mL. Separuhnya 2.000 mL. Ini penerapan rumus yang diberikan dalam soal; pilihan protokol dan pemantauan klinis ditentukan tim perawatan."
  ],
  [
    "stroke-imaging",
    "kes-sub-stroke-golden-period-13",
    "Dalam vignette stroke akut, gejala muncul mendadak. Apa informasi yang dibutuhkan untuk membedakan jalur penanganan iskemik dan perdarahan?",
    "Catat waktu terakhir diketahui normal dan lakukan penilaian serta pencitraan otak emergensi sesuai alur stroke. Gambaran klinis saja tidak menentukan ada perdarahan."
  ],
  [
    "molecular-tb",
    "kes-sub-tb-paru-toss-14",
    "Soal laboratorium meminta bukti molekuler TB dan informasi awal tentang resistensi rifampisin dibanding mikroskopis dahak. Apa yang dapat menjawab kedua kebutuhan?",
    "Cari pemeriksaan molekuler yang mendeteksi materi genetik patogen dan penanda resistensi yang diminta. Pemeriksaan mikroskopis memiliki tujuan diagnostik berbeda."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Kenali tahap layanan, sasaran, dan indikator pada kasus latihan. Terapkan kriteria yang disebut dalam soal.", example, solution);
    assign(kind, questions);
  }
  assign('bcg-target', 'SKB-KES-0005');
  assign('medication-checks', 'SKB-KES-0006');
  assign('registration-license', 'SKB-KES-N0141 SKB-KES-N0142');
  assign('emergency-access', 'SKB-KES-N0143 kes-sub-jkn-rujukan-berjenjang-20');
  assign('molecular-tb', 'kes-epi-tb-toss');
  assign('fefo', 'kes-farmasi-fifo-fefo');
  assign('stbm', 'kes-kasus-hygiene-sanitasi kes-sub-kesmas-stbm-5pilar-18');
  assign('antibiotic-review', 'kes-sub-farmasi-amrs-antibiotik-08');
  define('clinical-records', 'Bedakan dasar penyelenggaraan layanan, rekam medis, dan pertukaran data.',
    'Sebuah klinik mengganti berkas kertas menjadi rekam elektronik. Bagian aturan mana yang dicari untuk akses, keutuhan, dan pencatatan berkas?',
    'Cari ketentuan khusus mengenai rekam medis elektronik. Bedakan dari undang-undang payung kesehatan dan aturan khusus layanan jarak jauh.');
  assign('clinical-records', 'SKB-KES-0001 SKB-KES-N0144 kes-uu17-telemedisin');
  define('posyandu-flow', 'Susun langkah sejak warga datang. Bedakan pengukuran, pencatatan dan konseling.',
    'Anak sudah terdaftar, tetapi hasil berat dan panjang badan belum ada. Langkah apa yang menyediakan data sebelum pencatatan dan edukasi?',
    'Lakukan penimbangan dan pengukuran pada tahapan sesuai alur layanan. Gunakan hasilnya untuk pencatatan dan edukasi berikutnya.');
  assign('posyandu-flow', 'SKB-KES-N0127 kes-spm-gizi-posyandu');
  define('body-surface', 'Pilih persentase dari bagian tubuh yang disebut dan jumlahkan hanya area yang tercakup.',
    'Pada simulasi aturan sembilan dewasa, tiap lengan penuh 9%. Berapa persentase kedua lengan penuh?',
    'Tambahkan 9% + 9% = 18%. Perhatikan apakah soal menyebut seluruh bagian atau hanya permukaan depan/belakang.');
  assign('body-surface', 'SKB-KES-N0136');
  define('outbreak-notification', 'Tentukan jenis kejadian, jalur pelaporan dan waktu pemicu. Bedakan pemberitahuan awal dari hasil penyelidikan.',
    'Latihan menetapkan sinyal kasus diberitahukan dalam 24 jam. Tim mencatatnya pukul 08.30 hari ini dan belum selesai menelaah data. Kapan pemberitahuan awal harus masuk?',
    'Batas contoh pukul 08.30 besok. Laporkan informasi awal melalui jalur resmi, lalu lengkapi verifikasi dan penyelidikan sesuai protokol.');
  assign('outbreak-notification', 'kes-epi-klb-24jam');
  define('incidence-rate', 'Pakai kasus baru dalam periode sebagai pembilang dan populasi berisiko pada periode sesuai soal sebagai penyebut.',
    'Ada 72 kasus baru di antara 36.000 warga berisiko. Berapa insidens dalam satuan per seribu?',
    '72 ÷ 36.000 × 1.000 = 2 per 1.000. Kasus lama tidak dimasukkan pada ukuran kasus baru ini.');
  assign('incidence-rate', 'kes-epi-indikator-insiden');
  define('payers-case-mix', 'Bedakan pembayaran berdasarkan kelompok kasus dari tarif tiap tindakan atau pembayaran per peserta.',
    'Satu rawat inap dicatat dengan kelompok kasus dan tingkat keparahan. Penagihan dibayar sesuai kelompok episode. Apa metode yang digambarkan?',
    'Itu pembayaran berbasis kelompok kasus. Periksa jenis fasilitas, layanan, episode, dan ketentuan tarif yang disebut pada pertanyaan.');
  assign('payers-case-mix', 'kes-jkn-rujukan');
  define('informed-choice', 'Cari kebutuhan persetujuan, informasi yang disampaikan, dan pilihan yang dapat diberikan pasien.',
    'Pasien diminta menyetujui prosedur setelah mendapat penjelasan manfaat, risiko, dan pilihan lain. Apa yang perlu dipastikan sebelum mencatat persetujuan?',
    'Pastikan pasien memahami penjelasan, punya kesempatan bertanya dan menerima atau menolak secara sukarela. Dokumentasi mengikuti aturan terdampak dan keadaan klinis.');
  assign('informed-choice', 'kes-etika-informed-consent kes-uu17-aborsi-indikasi');
  define('safe-information', 'Cocokkan prinsip etika dengan potensi dampak dan izin mengakses informasi.',
    'Seorang pegawai hendak membagikan catatan sensitif pasien dalam grup umum. Apa pertimbangan etiknya?',
    'Lindungi kerahasiaan dan kurangi risiko kerugian bagi pasien. Akses data harus memiliki dasar dan tujuan yang sah.');
  assign('safe-information', 'kes-bioetik-4prinsip');
  define('maternal-preparation', 'Cari hambatan sebelum persalinan dan rencana untuk menanganinya.',
    'Satu keluarga belum tahu tempat persalinan, pendamping dan transportasi bila butuh rujukan. Bagaimana manfaat perencanaan awal?',
    'Sepakati tempat, kontak dan transportasi sebelum kebutuhan muncul. Persiapan mengurangi keterlambatan mencapai bantuan.');
  assign('maternal-preparation', 'kes-kasus-kia-p4k');
  define('validate-growth', 'Pastikan data ukur benar dan baca tren menurut umur sebelum menafsirkan perubahan.',
    'Dua kunjungan menunjukkan berat yang sama, tetapi satu catatan berasal dari alat dengan kalibrasi belum jelas. Apa langkah sebelum menyimpulkan tren?',
    'Verifikasi identitas, umur, teknik dan alat. Konfirmasi hasil serta nilai tren pada grafik standar dengan petugas yang sesuai.');
  assign('validate-growth', 'kes-kasus-gizi-kurang');
  define('larvae-free-rate', 'Gunakan rumah yang diperiksa sebagai dasar. Bagi rumah tanpa temuan jentik dengan total yang diperiksa.',
    'Dari 120 rumah yang diperiksa, 108 bebas jentik. Berapa persentasenya?',
    '108 ÷ 120 × 100% = 90%. Periksa apakah yang ditanya proporsi bebas jentik atau proporsi positif.');
  assign('larvae-free-rate', 'kes-epi-vektor-dbd');
  define('bed-use-rate', 'Bagi hari perawatan dengan hari tempat tidur tersedia pada periode yang sama.',
    'Pada periode 20 hari, 40 tempat tidur tersedia dan tercatat 600 hari perawatan. Berapa BOR?',
    'Kapasitas 40 × 20 = 800 hari tempat tidur. Pemakaian 600 ÷ 800 × 100% = 75%.');
  assign('bed-use-rate', 'kes-mutu-bor-rs');
  define('near-miss', 'Tentukan apakah kejadian mencapai pasien dan apakah timbul cedera.',
    'Petugas menemukan label dosis salah saat pemeriksaan ulang, sebelum obat diberikan. Bagaimana mengelompokkan peristiwa?',
    'Karena kesalahan tertangkap sebelum mencapai pasien, ini kejadian nyaris cedera. Catat agar penyebab sistem dapat diperbaiki.');
  assign('near-miss', 'kes-etika-kesalahan-obat');
  define('one-health', 'Periksa data manusia, sumber hewan, dan lingkungan sebagai satu rangkaian.',
    'Temuan penyakit pada hewan muncul bersamaan dengan keluhan warga sekitar. Siapa yang perlu berkoordinasi untuk menilai sumber?',
    'Gabungkan surveilans kesehatan manusia, kesehatan hewan dan pemeriksaan lingkungan. Gunakan linimasa bersama untuk menilai keterkaitan.');
  assign('one-health', 'kes-epi-zoonosis-antraks');
  define('medicine-program', 'Pisahkan daftar acuan obat, ketersediaan rantai pasok, dan aturan pemakaian pada kelompok pasien.',
    'Persediaan obat kosong karena hanya ada satu pemasok. Tim juga perlu memastikan obat pengganti tercakup pada daftar resmi. Apa yang dinilai?',
    'Periksa alternatif pasokan yang memenuhi mutu dan daftar formularium sesuai program. Pemilihan obat individual tetap mengikuti indikasi dan pedoman klinis.');
  assign('medicine-program', 'kes-uu17-perbekalan-tkdn kes-farmasi-fornas');
  define('supplement-schedule', 'Cocokkan kelompok usia, tujuan program, satuan dosis dan interval.',
    'Lembar simulasi menetapkan satu tablet per minggu selama delapan minggu untuk kelompok sasaran tertentu. Berapa yang dicatat jika dua minggu terlewat?',
    'Enam pemberian tercatat dari delapan yang direncanakan. Jangan menyamakan jadwal tiap kelompok, karena indikasi dan interval dapat berbeda.');
  assign('supplement-schedule', 'kes-kasus-anemia-rematri kes-kasus-campak-vitA');
  define('claim-audit', 'Bandingkan kode klaim, dokumen layanan dan bukti bahwa tindakan berlangsung.',
    'Klaim menyebut rawat inap tiga hari, tetapi catatan keluar dan bukti layanan tidak mendukung malam terakhir. Apa yang diuji?',
    'Rekonsiliasi tanggal dan jenis layanan ke bukti sumber, klarifikasi perbedaan, lalu dokumentasikan hasil sesuai prosedur pengendalian klaim.');
  assign('claim-audit', 'kes-jkn-fraud');
  define('clinical-assessment-sequence', 'Bedakan tindakan awal pada simulasi dari keputusan lanjutan. Cari tanda yang mengubah jalur penanganan.',
    'Pada manekin persalinan, kartu skenario menunjukkan perdarahan disertai uterus lembek. Soal meminta menilai penyebab sebelum memilih tindakan dalam protokol.',
    'Uterus lembek mengarahkan penilaian ke atonia. Bandingkan penyebab lain seperti trauma dan retensi. Untuk tindakan, pakai urutan pada algoritme klinis yang dirujuk.');
  assign('clinical-assessment-sequence', 'kes-sub-hpp-atonia-03');
  define('newborn-initial-check', 'Gunakan tanda awal bayi dan protokol yang diberikan untuk membedakan stabilisasi awal dari penilaian berikutnya.',
    'Dalam latihan, bayi baru lahir tidak menangis kuat dan tonusnya buruk. Apa yang menentukan apakah alur perawatan rutin cukup?',
    'Perhatikan usaha napas, tonus dan respons terhadap langkah awal sesuai algoritme neonatus. Evaluasi tersebut menentukan perlu tidaknya intervensi berikutnya.');
  assign('newborn-initial-check', 'kes-sub-neonatus-apgar-asi-12');
  define('eclampsia-prevention', 'Tentukan tujuan obat yang diminta. Pencegahan kejang dan pengendalian tekanan darah adalah tujuan berbeda.',
    'Dalam simulasi obstetri, tim mengidentifikasi preeklamsia berat dan perlu mencegah kejang saat menyiapkan perawatan lanjutan. Kelas penanganan mana yang ditanya?',
    'Saran WHO memasukkan magnesium sulfat untuk pencegahan eklampsia pada kasus berat. Bedakan tujuan ini dari pengendalian tekanan darah dan ikuti protokol klinis yang disebut.');
  assign('eclampsia-prevention', 'kes-sub-peb-mgso4-02');
  assign('fund-conditions', 'kes-rsud-blud');
})();
