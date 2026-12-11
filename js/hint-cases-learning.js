/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "bloom-levels",
    "SKB-PEND-0003 SKB-PEND-N0118 SKB-PEND-N0119",
    "Tiga tugas meminta siswa menguraikan perbedaan dua argumen, menilai argumen dengan rubrik, dan menyusun argumen sendiri. Pasangkan ketiganya dengan tingkat Bloom revisi.",
    "Menguraikan hubungan termasuk analisis, menilai dengan kriteria termasuk evaluasi, dan membuat rancangan baru termasuk mencipta."
  ],
  [
    "scaffolding",
    "SKB-PEND-N0120 pdk-teori-vygotsky-zpd",
    "Rafa dapat membaca diagram sederhana sendiri. Dengan dua petunjuk guru ia dapat membaca diagram yang lebih kompleks. Bagian latihan mana masuk zona perkembangan proksimal?",
    "Tugas yang sanggup dikerjakan dengan bantuan tetapi belum secara mandiri berada di zona itu. Kurangi bantuan saat kemampuan tumbuh."
  ],
  [
    "concrete-reasoning",
    "SKB-PEND-N0121",
    "Dalam kasus Piaget, murid paham bahwa volume air tetap setelah dipindahkan ke gelas tinggi, tetapi kesulitan menalar simbol abstrak. Tahap apa yang tergambar?",
    "Konservasi pada benda konkret menunjukkan operasi konkret. Usia adalah kisaran dan petunjuk perilaku lebih langsung."
  ],
  [
    "needs-hierarchy",
    "SKB-PEND-N0123",
    "Pelatih membedakan kebutuhan tidur, rasa aman, relasi, penghargaan dan pengembangan potensi. Teori siapa yang mengurutkan kebutuhan seperti ini?",
    "Itu hierarki kebutuhan Maslow. Pengembangan potensi diri berada pada aktualisasi diri."
  ],
  [
    "modeling",
    "SKB-PEND-N0124 pdk-teori-bandura",
    "Murid mulai menyapa tamu dengan sopan setelah berulang kali melihat guru menyapa dan mendapat tanggapan baik. Apa pola belajarnya?",
    "Perilaku dipelajari melalui pengamatan model dan akibat perilakunya. Ini contoh pembelajaran observasional Bandura."
  ],
  [
    "identity-stage",
    "SKB-PEND-N0125",
    "Seorang remaja mencoba berbagai peran dan minat untuk memahami siapa dirinya. Menurut Erikson, konflik perkembangan apa yang dominan?",
    "Pencarian jati diri sesuai tahap identitas versus kebingungan peran. Bedakan dari tahap membangun kedekatan pada dewasa awal."
  ],
  [
    "teacher-eligibility",
    "SKB-PEND-N0126",
    "Lembar studi memakai syarat 24 jam tatap muka dan mengakui tugas tertentu melalui ekuivalensi. Catatan menunjukkan 21 jam biasa dan 3 jam yang diakui. Apakah memenuhi angka pada lembar itu?",
    "Hitung hanya jam yang diakui. Total 24. Periksa pengecualian dan tahun aturan sebelum menyimpulkan syarat nyata setiap guru."
  ],
  [
    "school-safety-team",
    "SKB-PEND-N0127",
    "Dalam kebijakan sekolah yang disebut pada soal, tim internal menangani laporan perundungan, mendokumentasikan dan mengoordinasikan dukungan. Fokus apa yang menetapkan tim yang diminta?",
    "Perhatikan bahwa kewenangannya di tingkat satuan pendidikan dan mencakup pencegahan serta penanganan kekerasan. Nama dan struktur tim mengikuti aturan pada periode yang disebut."
  ],
  [
    "academic-ranks",
    "SKB-PEND-N0130",
    "Susun Lektor Kepala, Profesor, Asisten Ahli dan Lektor dari tingkat awal ke puncak dalam daftar jabatan akademik.",
    "Urutannya Asisten Ahli, Lektor, Lektor Kepala, Profesor. Pisahkan jabatan akademik dari jabatan manajerial kampus."
  ],
  [
    "higher-tridharma",
    "SKB-PEND-N0131",
    "Dosen mengajar statistik, meneliti antrean, dan melatih pengelola koperasi menggunakan hasil penelitiannya. Kelompokkan kegiatannya.",
    "Mengajar merupakan pendidikan, studi antrean merupakan penelitian, dan penerapan bersama koperasi merupakan pengabdian kepada masyarakat."
  ],
  [
    "teacher-maxim",
    "SKB-PEND-N0132",
    "Guru memberi contoh di awal. Saat murid mulai mandiri, guru memberi dorongan dari belakang. Semboyan apa yang sesuai dengan fase terakhir?",
    "Dorongan dari belakang sesuai tut wuri handayani. Memberi teladan dari depan merupakan bagian lain dari semboyan pendidikan Ki Hadjar Dewantara."
  ],
  [
    "teaching-competencies",
    "SKB-PEND-N0133 SKB-PEND-N0135 SKB-PEND-N0137",
    "Guru A menguasai bidangnya, guru B memberi teladan dalam keputusan, dan guru C merancang asesmen sesuai kesiapan murid. Petakan kompetensinya.",
    "A profesional, B kepribadian, dan C pedagogik. Kompetensi sosial berkaitan dengan komunikasi dan interaksi."
  ],
  [
    "curriculum-context",
    "pdk-merdeka-struktur pdk-merdeka-p5-tema pdk-kurikulum-ekorikuler",
    "Sekolah merencanakan pelajaran reguler, projek lintas pelajaran dan klub astronomi. Bagaimana membedakan tujuan dan tempat ketiganya dalam program?",
    "Pelajaran reguler berpusat pada capaian mata pelajaran. Projek lintas pelajaran mendalami tema atau kompetensi. Klub mengembangkan minat melalui kegiatan ekstrakurikuler. Gunakan istilah kurikulum yang disebut pada soal."
  ],
  [
    "differentiated-class",
    "pdk-merdeka-berdiferensiasi",
    "Dalam satu kelas, beberapa murid dapat menyimpulkan bacaan kompleks, dan kelompok lain masih memerlukan penanda kalimat utama. Bagaimana menyiapkan aktivitas?",
    "Gunakan asesmen awal, lalu variasikan dukungan dan tantangan menuju tujuan yang sama. Pantau kembali agar pengelompokan tidak menjadi label tetap."
  ],
  [
    "class-remediation",
    "pdk-remedial-ketuntasan",
    "Dari 28 murid, 19 belum memahami rasio karena keliru menentukan jumlah bagian. Apa respons yang sesuai?",
    "Karena kesulitan tersebar dan sama, ajarkan ulang konsep dengan model baru, berikan latihan bertingkat, lalu cek kembali. Jika hanya beberapa murid, gunakan dukungan terarah."
  ],
  [
    "ai-integrity",
    "pdk-kasus-plagiarism-ai pdk-sub-etika-ai-akademik-19",
    "Beberapa artikel siswa berisi rujukan yang tidak dapat ditemukan. Bagaimana menilai proses penulisan dan literasi AI?",
    "Minta jejak draf dan verifikasi rujukan. Ajarkan cara mencatat bantuan yang digunakan dan minta siswa menerangkan argumen dengan bukti."
  ],
  [
    "return-to-school",
    "pdk-kasus-spm-ats",
    "Dinas mengetahui satu kecamatan punya banyak anak tidak sekolah tetapi belum tahu nama atau penyebabnya. Apa langkah awal?",
    "Verifikasi siapa yang tidak sekolah melalui data dan kunjungan. Temukan hambatan tiap anak agar penanganan tepat, misalnya akses transportasi atau pembelajaran ulang."
  ],
  [
    "assessment-item",
    "pdk-kasus-evaluasi-butir-soal",
    "Sebanyak 39 dari 40 murid menjawab benar butir A. Kelompok atas dan bawah memiliki persentase benar sama. Perlukah butir ditinjau jika tujuannya membedakan kemampuan?",
    "Tingkat kesukaran menunjukkan butir terlalu mudah untuk populasi itu dan daya bedanya rendah. Tinjau stem, opsi dan tujuan sebelum menggunakan ulang."
  ],
  [
    "clinical-supervision",
    "pdk-kasus-supervisi-klinis",
    "Guru meminta bantuan menangani transisi antaraktivitas di kelas. Bagaimana supervisor mendampingi agar perbaikan bisa dievaluasi?",
    "Sepakati fokus, amati kelas dengan indikator, bincangkan bukti secara kolegial, dan rencanakan percobaan perbaikan serta pemantauan."
  ],
  [
    "lesson-planning",
    "pdk-merdeka-modul-komponen",
    "Guru ingin murid membandingkan dua jenis grafik. Apa informasi minimal yang perlu ada di rancangan pelajarannya?",
    "Tulis tujuan terukur, rancang aktivitas yang melatihnya, dan jelaskan asesmen untuk melihat apakah tujuan tercapai."
  ],
  [
    "connect-old-knowledge",
    "pdk-teori-ausubel",
    "Sebelum mengenalkan massa jenis, guru meminta murid membandingkan volume dan massa dua balok yang sudah mereka kenal. Jenis pengait belajar apa ini?",
    "Guru menautkan ide baru ke pengetahuan relevan yang dimiliki murid. Ini ciri belajar bermakna dalam kerangka Ausubel."
  ],
  [
    "representations",
    "pdk-teori-bruner",
    "Murid membagi kue model, menggambar potongan, lalu menulis 3/4. Sebutkan urutan representasinya.",
    "Manipulasi benda konkret adalah enaktif, gambar ikonik, dan simbol pecahan simbolik."
  ],
  [
    "multiple-strengths",
    "pdk-teori-gardner",
    "Guru memberi beberapa cara menjelaskan suatu tema, lewat peta, uraian dan demonstrasi, lalu menilai isi dengan rubrik yang sama. Bagaimana menghubungkannya dengan keragaman potensi?",
    "Keragaman cara memungkinkan murid menunjukkan kemampuan berbeda. Gunakan kerangka sebagai pilihan perancangan, tanpa menetapkan label kemampuan permanen."
  ],
  [
    "cognitive-load",
    "pdk-teori-kognitif-beban",
    "Slide contoh persamaan dipenuhi animasi hiasan sambil guru membacakan teks panjang. Bagaimana mengurangi beban yang tidak membantu?",
    "Hapus detail dekoratif, tempatkan penjelasan dekat langkah terkait, dan bagi contoh ke langkah yang bisa diikuti satu per satu."
  ],
  [
    "assessment-fairness",
    "pdk-asesmen-bias-budaya",
    "Soal luas memakai aturan permainan lokal yang tidak dijelaskan. Sebagian siswa paham luas tetapi tidak kenal aturan itu. Apa masalah penilaiannya?",
    "Pengetahuan budaya yang tidak relevan ikut menentukan skor. Jelaskan konteks atau ganti dengan situasi setara yang dapat dipahami semua peserta."
  ],
  [
    "social-functions",
    "sos-uu11-4fungsi-kessos-01",
    "Ketika keluarga berisiko kehilangan kebutuhan dasar, program menjamin akses sementara. Program lain memulihkan fungsi sosial setelah krisis. Bedakan fungsi utama dua program.",
    "Yang pertama mengurangi risiko dan dampak guncangan melalui perlindungan; yang kedua memulihkan keberfungsian melalui rehabilitasi."
  ],
  [
    "language-dignity",
    "sos-ppks-pmks-istilah-02 sos-v58-02",
    "Formulir memakai label yang menyebut warga sebagai masalah. Revisi menuliskan bahwa warga memerlukan dukungan tertentu. Apa manfaat perubahan istilahnya?",
    "Istilah baru menempatkan orang sebagai subjek pemegang hak dan menyebut kebutuhan yang dapat ditangani tanpa stigma."
  ],
  [
    "person-environment",
    "sos-ekologi-person-in-env-04",
    "Klien ingin bekerja, tetapi transportasi dan akses bangunan membuat pekerjaan tidak terjangkau. Apa yang perlu dianalisis selain keterampilannya?",
    "Teliti hubungan kebutuhan dan kekuatan individu dengan hambatan lingkungan. Rencana dapat mencakup penyesuaian tempat kerja dan akses transportasi."
  ],
  [
    "social-care-settings",
    "sos-atensi-kemensos-multi-08 sos-v58-43",
    "Penerima manfaat punya keluarga yang mau mendampingi dan pusat komunitas yang terjangkau. Bagaimana menimbang dukungan keluarga, komunitas, dan residensial?",
    "Pertimbangkan kebutuhan, keamanan dan kapasitas pendamping. Gunakan dukungan pada lingkungan yang paling sesuai, lalu tinjau jika kebutuhan berubah."
  ],
  [
    "victim-support",
    "sos-uu-tpks-restitusi-pendamping-10 sos-kdrt-uu23-2004-38",
    "Penyintas melapor mengalami ancaman, penelantaran dan kerugian, serta membutuhkan tempat aman. Apa yang dicatat dalam rencana pendampingan?",
    "Bedakan bentuk kekerasan dan kebutuhan segera. Koordinasikan perlindungan, pendampingan hukum, pemulihan dan hak lain menurut jalur resmi."
  ],
  [
    "participatory-mapping",
    "sos-cd-participatory-pra-13 sos-v58-11 sos-v58-33",
    "Sebuah kampung harus memetakan wilayah banjir. Peta teknis belum mencatat jalur yang biasa dipakai warga lansia. Bagaimana memperbaiki pemetaan?",
    "Ajak kelompok warga yang beragam mengidentifikasi aset, risiko dan jalur. Verifikasi temuan di lapangan bersama dan sepakati prioritas."
  ],
  [
    "aging-support",
    "sos-lansia-holistik-permen-17",
    "Warga lansia ingin tetap aktif tetapi kurang akses transportasi dan kegiatan sosial. Apa tujuan rencana dukungannya?",
    "Jaga otonomi dan partisipasi melalui dukungan yang sesuai kebutuhan dan pilihan warga, termasuk akses kesehatan, transportasi dan jejaring sosial."
  ],
  [
    "family-first",
    "sos-pengasuhan-alternatif-keluarga-24 sos-v58-30",
    "Keluarga kesulitan biaya sekolah, tetapi orang tua mampu mengasuh dengan dukungan. Apa yang dinilai sebelum mempertimbangkan penempatan anak?",
    "Periksa keamanan dan kapasitas pengasuhan. Perkuat keluarga dan layanan sekolah bila sesuai; penempatan alternatif dipertimbangkan apabila kebutuhan perlindungan mengharuskannya."
  ],
  [
    "benefit-validation",
    "sos-pbi-jkn-rekonsiliasi-30 sos-v58-17 sos-v58-23",
    "Nama penerima tercatat dua kali dan satu keluarga yang memenuhi kriteria belum masuk. Bagaimana memperbaiki daftar?",
    "Cocokkan identitas pada sumber resmi, verifikasi kondisi dengan jalur setempat, dokumentasikan koreksi dan teruskan usulan melalui prosedur terkait."
  ],
  [
    "integrated-village-services",
    "sos-dana-ketahanan-desa-kpm-34",
    "Warga perlu menjangkau informasi gizi, rujukan sosial, dan kegiatan keluarga di satu tempat. Bagaimana titik layanan desa membantu?",
    "Tempatkan pendataan, edukasi dan rujukan lintas layanan pada titik akses yang mudah. Koordinasikan tanggung jawab tiap sektor."
  ],
  [
    "motivational-interview",
    "sos-wawancara-motivasi-mi-42",
    "Klien ingin bekerja kembali tetapi khawatir tidak mampu menjaga jadwal. Apa respons pendamping yang menggali motivasi?",
    "Tanyakan apa yang ingin ia capai dan apa yang membantunya. Pantulkan keraguannya dengan empati lalu sepakati langkah kecil yang ia pilih."
  ],
  [
    "social-outcomes",
    "sos-evaluasi-outcome-peksos-52",
    "Program mengadakan sepuluh sesi. Setelahnya peserta mampu mengakses layanan dan menyusun jadwal kerja sendiri. Angka mana menunjukkan perubahan fungsi?",
    "Jumlah sesi adalah keluaran kegiatan. Kemampuan memakai layanan dan beraktivitas mandiri menunjukkan hasil pada klien."
  ],
  [
    "emergency-stock",
    "sos-lumbung-sosial-bencana-54",
    "Akses logistik ke kampung tertutup sehari saat banjir. Gudang di wilayah dekat memiliki stok yang bisa dibagikan sebelum bantuan luar tiba. Fungsi apa yang didukung?",
    "Cadangan lokal mempercepat tanggap awal. Rencanakan akses, rotasi stok, dan distribusi yang bisa diverifikasi."
  ],
  [
    "reentry-support",
    "sos-rehab-eks-warga-binaan-56",
    "Seorang warga kembali ke lingkungannya setelah pembinaan dan kesulitan mendapat kerja karena stigma. Pendampingan apa yang menarget hambatannya?",
    "Libatkan warga sesuai persetujuannya, fasilitasi dukungan keluarga, akses pelatihan dan pekerjaan, serta pengurangan stigma."
  ],
  [
    "disaster-child-support",
    "sos-pengungsi-anak-ramah-cfs-59 sos-v58-32",
    "Anak-anak di tempat pengungsian kehilangan rutinitas dan terlihat cemas. Apa tujuan ruang kegiatan aman?",
    "Bangun rutinitas dan rasa aman, sediakan permainan terstruktur, serta rujuk kebutuhan perlindungan atau dukungan psikologis yang membutuhkan tindak lanjut."
  ],
  [
    "social-jurisdiction",
    "sos-v58-05",
    "Kasus yang melibatkan beberapa kabupaten memerlukan layanan rujukan dan koordinasi. Apa yang menentukan tingkat penanggung jawab?",
    "Lihat lingkup wilayah, jenis layanan, peran pemerintah dan aturan pembagian kerjanya. Bedakan layanan lokal dari koordinasi dan rujukan lintas wilayah."
  ],
  [
    "inclusion-exclusion",
    "sos-v58-16",
    "Daftar bantuan mencantumkan keluarga X yang tidak memenuhi kriteria, tetapi keluarga Y yang memenuhi kriteria terlewat. Apa jenis kesalahannya?",
    "X merupakan inclusion error. Y merupakan exclusion error. Tinjau data dengan prosedur yang memungkinkan koreksi."
  ],
  [
    "graduation-program",
    "sos-v58-20",
    "Satu keluarga keluar program karena usahanya stabil, satu lagi karena tidak lagi memiliki komponen yang dipersyaratkan. Bagaimana membedakan alasan keluarnya?",
    "Periksa sebab dan status penerima. Bedakan kemandirian ekonomi dari berakhirnya komponen atau syarat kepesertaan."
  ],
  [
    "social-quality",
    "sos-v58-41",
    "Sebuah lembaga pendamping anak hendak memperluas layanan. Apa manfaat pemeriksaan standar sebelum izin atau pengakuan diberikan?",
    "Verifikasi keamanan, mutu pendampingan, fasilitas dan tata kelola. Standar melindungi penerima layanan dan memastikan pertanggungjawaban lembaga."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Cari ciri yang membedakan konsep dan tindakan dalam kasus latihan.", example, solution);
    assign(kind, questions);
  }
})();
