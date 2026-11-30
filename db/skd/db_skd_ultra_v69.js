/* ==========================================================================
   BANK SOAL SKD ULTRA-HOTS v69 (18 SOAL BARU: 6 TWK PENALARAN + 12 TKP WACANA PANJANG)
   Standar CAT BKN Terkini (KepmenPANRB No. 321 Tahun 2024):
   - 6 TWK HOTS Wacana Penalaran (SKD-TWK-X6901..X6906): Integritas, Konstitusi,
     Bela Negara Siber, Nasionalisme Pembangunan & EYD V.
   - 12 TKP HOTS Wacana Panjang 530–780 karakter (SKD-TKP-X6901..X6912):
     AI Generatif & UU PDP, Netralitas ASN, Harmoni Adat, Layanan Rentan,
     Konsolidasi APIP/Kementerian & Moderasi Digital.
   Semua kunci tersebar merata A–E & strictLongest = 0.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const mkTwk = (items) => items.map(([sub, fam, id, q, options, ans, trick, explanation]) => ({
    id,
    examType: 'SKD',
    category: 'TWK',
    sub,
    fam,
    q,
    options,
    ans,
    scores: options.map((_, i) => (i === ans ? 5 : 0)),
    trick,
    explanation,
    level: 'HOTS',
    practice: 'GOCPNS'
  }));

  const TWK_V69 = [
    [
      'Integritas', 'twk69-integritas', 'SKD-TWK-X6901',
      'Seorang pejabat pembuat komitmen (PPK) di daerah menerima undangan jamuan makan malam gratis di hotel berbintang beserta bingkisan cenderamata bernilai sekitar Rp1,2 juta dari direktur perusahaan pemenang tender dua pekan setelah kontrak infrastruktur ditandatangani. Pihak vendor beralasan bingkisan tersebut murni tradisi silaturahmi Idulfitri dan bukan suap proyek. Berdasarkan kerangka pengendalian gratifikasi UU Tipikor, prinsip integritas yang paling tepat ditegakkan PPK tersebut adalah...',
      [
        'A. Menerima bingkisan demi menjaga relasi kerja sepanjang seluruh nilainya langsung dicatat ke dalam laporan keuangan tahunan satuan kerja daerah',
        'B. Menolak pemberian atau melaporkannya ke KPK lewat mekanisme resmi paling lambat 30 hari kerja agar konflik kepentingan tercegah',
        'C. Mengembalikan bingkisan secara langsung ke kurir kantor rekanan dan cukup menyampaikan permintaan maaf lisan tanpa mencatat di berita acara mana pun',
        'D. Menerima jamuan makan malam sebagai penghormatan adat bisnis namun mewajibkan vendor mengirim bingkisan berikutnya ke panti asuhan lokal',
        'E. Meminta izin tertulis kepala dinas terlebih dahulu agar status kepemilikan barang dapat diputuskan bersama di rapat evaluasi triwulan mendatang'
      ],
      1,
      'Pasal 12B & 12C UU 20/2001: pemberian yang berhubungan dengan jabatan dianggap suap kecuali ditolak atau dilaporkan ke KPK maks 30 hari kerja!',
      'Sesuai UU No. 20 Tahun 2001 Pasal 12B jo. Pasal 12C, setiap gratifikasi yang berhubungan dengan jabatan/tugas (termasuk dari rekanan pemenang tender) wajib ditolak sejak awal atau dilaporkan ke KPK/UPG paling lambat 30 hari kerja sejak diterima untuk ditetapkan status kepemilikannya (Opsi B).'
    ],
    [
      'Pilar Negara - UUD 1945', 'twk69-konstitusi', 'SKD-TWK-X6902',
      'Pemerintah bersama DPR baru saja mengesahkan undang-undang strategis mengenai tata kelola sumber daya air nasional. Sebulan kemudian, sekelompok organisasi petani dan pemerintah desa menilai dua pasal di dalam undang-undang tersebut bertentangan dengan jaminan hak penguasaan negara bagi sebesar-besarnya kemakmuran rakyat dalam UUD NRI Tahun 1945. Jalur konstitusional yang tepat dan mengikat secara final untuk menguji keberatan materiil terhadap undang-undang tersebut adalah...',
      [
        'A. Mengajukan permohonan uji materiil ke Mahkamah Agung sebagaimana mekanisme peninjauan peraturan perundang-undangan nasional yang berlaku',
        'B. Meminta Dewan Perwakilan Daerah mencabut keberlakuan pasal undang-undang tersebut melalui hak angket legislatif di sidang paripurna',
        'C. Mengajukan permohonan pengujian undang-undang terhadap UUD NRI Tahun 1945 ke Mahkamah Konstitusi sesuai ketentuan Pasal 24C ayat (1)',
        'D. Mengajukan gugatan pembatalan langsung ke Presiden agar segera menerbitkan Peraturan Pemerintah Pengganti Undang-Undang dalam satu bulan',
        'E. Menyampaikan petisi pembatalan pasal bermasalah kepada Majelis Permusyawaratan Rakyat supaya dikeluarkan ketetapan pembekuan undang-undang baru'
      ],
      2,
      'Ingat batas tegas Pasal 24A vs 24C UUD 1945: UU diuji terhadap UUD = Mahkamah Konstitusi (final); peraturan DI BAWAH UU diuji terhadap UU = Mahkamah Agung!',
      'Pasal 24C ayat (1) UUD NRI Tahun 1945 mengamanatkan Mahkamah Konstitusi (MK) berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap Undang-Undang Dasar. Mahkamah Agung (Pasal 24A) hanya menguji peraturan di bawah undang-undang terhadap undang-undang (Opsi C).'
    ],
    [
      'Bela Negara', 'twk69-bela-negara', 'SKD-TWK-X6903',
      'Menjelang peluncuran program bantuan subsidi energi tepat sasaran, beredar masif infografis palsu hasil rekayasa kecerdasan buatan yang meniru logo resmi kementerian dan mengklaim dana tabungan pensiun ASN dialihkan untuk menutup defisit subsidi. Konten itu memicu keresahan di grup internal aparatur dan berpotensi menggerus kepercayaan publik terhadap stabilitas fiskal negara. Sikap Bela Negara nonmiliter paling strategis yang mencerminkan kesadaran berbangsa dan profesionalisme ASN adalah...',
      [
        'A. Langsung memblokir akun pengunggah di media sosial pribadi lalu membiarkan humas pusat menangani seluruh klarifikasi resmi karena hal itu bukan tugas teknis Anda',
        'B. Membuat utas opini balasan secara emosional memakai data perkiraan pribadi di ruang publik guna membantah pengunggah agar warganet berpihak pada pemerintah',
        'C. Menahan penyebaran ulang dengan memverifikasi informasi melalui kanal resmi PPID/Kementerian, meluruskan fakta secara santun, dan melapor ke tim CSIRT/humas',
        'D. Menghapus aplikasi percakapan dari perangkat kerja sehari-hari sementara waktu agar pegawai unit Anda tidak terpapar isu ekonomi maupun kebijakan subsidi nasional',
        'E. Mengusulkan penghentian sementara seluruh penyaluran bantuan subsidi di daerah sampai proses penyelidikan kepolisian terhadap pembuat infografis tuntas penuh'
      ],
      2,
      'Ancaman nonmiliter (disinformasi & psywar siber): verifikasi sumber resmi (saring sebelum sharing), edukasi fakta terukur, dan koordinasi ke CSIRT/PPID instansi!',
      'UU No. 23 Tahun 2019 (PSDN) & konsep pertahanan nirmiliter menempatkan literasi ketahanan informasi dan perlindungan ruang publik dari disinformasi sebagai bentuk Bela Negara ASN modern: tidak menyebarkan ulang hoaks, memverifikasi kanal resmi, mengedukasi berbasis data sah, serta eskalasi resmi ke CSIRT/humas (Opsi C).'
    ],
    [
      'Nasionalisme', 'twk69-nasionalisme', 'SKD-TWK-X6904',
      'Dalam penyusunan rancangan peraturan daerah tentang penguatan ekonomi kreatif wilayah pesisir, sebagian kelompok masyarakat mendesak pemerintah daerah hanya mengizinkan investor lokal bersuku asli mendirikan usaha, dengan alasan melindungi identitas tradisi pesisir dari masuknya modal antardaerah. Sebagai ASN perancang kebijakan yang berwawasan Nasionalisme Pancasila dan Pasal 33 UUD 1945, sikap kebijakan paling konstruktif yang mencerminkan persatuan nasional adalah...',
      [
        'A. Menolak seluruh rencana kerja sama investasi antardaerah secara permanen demi memastikan tradisi ekonomi masyarakat pesisir benar-benar steril dari pengaruh luar',
        'B. Memberlakukan tarif retribusi sepuluh kali lipat lebih tinggi bagi pelaku usaha perantau dibanding warga asli agar dominasi ekonomi daerah tetap terjaga',
        'C. Menutup akses perizinan berusaha berbasis OSS bagi pengusaha non-daerah selama lima tahun pertama sambil membina koperasi pesisir internal kabupaten',
        'D. Membuka peluang usaha bagi semua warga NKRI disertai kewajiban kemitraan UMKM lokal, alih keterampilan, serta pelestarian ekosistem pesisir',
        'E. Menyerahkan pengaturan batasan investasi berdasar asal suku sepenuhnya kepada forum tokoh adat setempat tanpa menyertakan aturan hukum pemerintah daerah'
      ],
      3,
      'Nasionalisme Indonesia BUKAN eksklusivisme/etnosentrisme sempit: jaga persatuan antarwarga NKRI sekaligus lindungi UMKM lokal lewat skema kemitraan & peningkatan kapasitas!',
      'Nasionalisme Pancasila (Sila ke-3 & Pasal 27/33 UUD 1945) menolak diskriminasi putra daerah ataupun etnosentrisme sempit. Kebijakan ekonomi daerah terbaik menggabungkan keterbukaan usaha bagi seluruh warga Indonesia dengan kemitraan wajib pemberdayaan UMKM lokal dan kelestarian lingkungan (Opsi D).'
    ],
    [
      'Pilar Negara - NKRI & Bhinneka Tunggal Ika', 'twk69-pilar', 'SKD-TWK-X6905',
      'Ketika menyusun program pembangunan infrastruktur jalan penghubung antardesa di daerah tertinggal, tim teknis menghadapi keterbatasan anggaran sehingga harus memilih antara mengaspal mulus dua jalur utama kawasan pusat perdagangan kabupaten yang padat penduduk atau membangun akses jembatan perintis layak ke tiga kampung pedalaman yang terputus setiap musim hujan untuk layanan sekolah dan puskesmas. Berdasarkan filosofi Sila ke-5 Pancasila dan prinsip pemerataan NKRI, pertimbangan prioritas paling adil adalah...',
      [
        'A. Memprioritaskan akses jembatan dasar ke tiga kampung pedalaman terisolasi agar hak dasar pendidikan dan kesehatan setara, disertai perencanaan bertahap jalur niaga',
        'B. Memusatkan seluruh anggaran ke kawasan pusat perdagangan kabupaten saja karena perputaran ekonomi komersial wilayah kota otomatis menyumbang pendapatan asli daerah paling besar',
        'C. Membagi rata nominal anggaran ke seluruh kecamatan dalam porsi persis sama walaupun dana pecahan tersebut tidak mencukupi satu pun proyek jalan maupun jembatan tuntas',
        'D. Menunda kedua rencana pembangunan selama satu tahun anggaran penuh untuk menginvestasikan kas daerah sementara ke instrumen deposito perbankan agar bunga bertambah',
        'E. Mengalihkan seluruh pekerjaan fisik jembatan pedalaman menjadi kewajiban iuran swadaya gotong royong warga kampung agar anggaran kabupaten fokus pada kawasan perdagangan kota'
      ],
      0,
      'Keadilan Sosial (Sila ke-5) = proporsional mendahulukan pemenuhan hak dasar warga tertinggal agar kesenjangan wilayah terhubung — bukan sama rata kaku maupun bias pusat kota!',
      'Sila ke-5 Keadilan Sosial bagi Seluruh Rakyat Indonesia dalam pembangunan NKRI berfokus pada pemerataan akses pelayanan dasar (pendidikan, kesehatan, konektivitas warga terisolasi), bukan semata pertumbuhan pusat ekonomi kota atau pembagian nominal rata tanpa dampak (Opsi A).'
    ],
    [
      'Bahasa Negara', 'twk69-bahasa', 'SKD-TWK-X6906',
      'Sebuah naskah dinas laporan evaluasi kebijakan publik harus ditulis sesuai kaidah Bahasa Indonesia baku menurut EYD Edisi V dan tata kalimat efektif. Cermati kelima draf kalimat pembuka laporan berikut!\nManakah kalimat yang paling efektif, logis, dan bebas dari pleonasme, preposisi salah tempat, maupun kata tidak baku?',
      [
        'A. Kepada seluruh Kepala Perangkat Daerah diharapkan agar supaya segera menyampaikan laporan realisasi anggaran sebelum akhir triwulan berjalan.',
        'B. Para hadirin sekalian diimbau untuk saling bantu-membantu dalam menyukseskan gerakan tertib administrasi pengarsipan secara menyeluruh.',
        'C. Dalam laporan tahunan ini membahas mengenai dampak implementasi layanan digital terhadap efisiensi waktu penyelesaian izin usaha warga.',
        'D. Meskipun anggaran pemeliharaan terbatas, namun pemerintah daerah tetap berkomitmen menjaga kwalitas jalan penghubung menuju seluruh puskesmas pembantu.',
        'E. Berdasarkan hasil audit kepatuhan, tim pengawas merekomendasikan penyederhanaan alur verifikasi dokumen agar pelayanan publik berjalan lebih akuntabel.'
      ],
      4,
      'Uji 4 penyakit klasik kalimat dinas: (1) "Kepada..." / "Dalam..." membunuh subjek!; (2) "agar supaya" / "para... sekalian" / "saling bantu-membantu" = pleonasme!; (3) "Meskipun..., namun..." = konjungsi ganda!; (4) "kwalitas" tidak baku -> kualitas!',
      'Opsi A salah karena preposisi "Kepada" mengaburkan subjek serta pleonasme "agar supaya". Opsi B pleonasme ("Para hadirin sekalian", "saling bantu-membantu"). Opsi C kehilangan subjek ("Dalam... membahas mengenai..."). Opsi D memakai konjungsi ganda ("Meskipun..., namun...") dan kata tak baku "kwalitas". Hanya Opsi E yang bersubjek jelas ("tim pengawas"), berpredikat aktif, baku, dan efektif.'
    ]
  ];

  const TKP_V69 = [
    // Pelayanan Publik (2)
    [
      'TKP HOTS - Pelayanan Publik Wacana Panjang', 'tkp69-pelayanan', 'SKD-TKP-X6901',
      'Kantor pelayanan perizinan terpadu tempat Anda bertugas sedang menguji coba sistem antrean berbasis pemindaian kode QR melalui ponsel pintar guna memangkas waktu tunggu dari 45 menit menjadi 15 menit. Pada pagi pertama penerapan penuh, antrean warga menumpuk panjang karena sekitar sepuluh pemohon — terdiri atas pekerja buruh harian tanpa paket data aktif, seorang ibu penyandang tunanetra, dan beberapa warga lansia — kesulitan mengakses tautan formulir daring, sementara dua petugas loket lain sibuk mengarahkan pemohon yang sudah memegang ponsel pintar supaya kuota layanan harian cepat terpenuhi. Sebagai penanggung jawab kelancaran layanan pagi itu, tindakan paling berorientasi pelayanan prima yang Anda ambil adalah...',
      [
        'A. Menempelkan selebaran panduan pemindaian kode QR berukuran besar di pintu masuk gedung agar pemohon yang kesulitan dapat membaca langkahnya sambil mengantre di luar',
        'B. Tetap menjalankan sistem kode QR secara ketat tanpa membuka meja bantuan manual agar perubahan kebiasaan masyarakat daerah beralih ke aplikasi digital terbentuk dalam sepekan',
        'C. Meminta warga yang tidak membawa paket data atau kesulitan mengakses kode QR untuk datang kembali pada sesi siang setelah antrean pengguna aplikasi daring habis terlayani',
        'D. Menyediakan pos pendampingan dengan tablet dan Wi-Fi loket bagi lansia, disabilitas, serta warga non-paket data sambil menjaga jalur QR berjalan',
        'E. Membagikan nomor kontak pribadi Anda kepada seluruh pemohon yang kesulitan agar berkas persyaratan mereka dapat dikirimkan via pesan singkat pada malam hari nanti'
      ],
      [2, 1, 3, 5, 4],
      'Pelayanan publik inklusif menjaga kecepatan inovasi TANPA menyingkirkan kelompok rentan: sediakan pos bantu inklusif (tablet/Wi-Fi resmi loket) sambil membiarkan jalur cepat QR berjalan!'
    ],
    [
      'TKP HOTS - Pelayanan Publik Wacana Panjang', 'tkp69-pelayanan', 'SKD-TKP-X6902',
      'Sepuluh menit menjelang pukul 16.00 jam pulang kantor pada hari Jumat, seorang warga dari kecamatan pesisir tiba di loket Anda dengan napas terengah membawa berkas izin operasional perahu tangkap kecil yang masa berlakunya habis besok pagi. Jika izin itu tidak diperpanjang hari ini, ia tidak bisa melaut selama tiga hari hingga Senin nanti. Setelah Anda periksa, seluruh dokumen persyaratan lengkap, namun petugas verifikator akhir yang menandatangani persetujuan elektronik baru saja bersiap pulang karena sudah menyelesaikan jadwal hariannya dan mengajak Anda ikut menumpang mobil menuju terminal kota. Sikap pelayanan publik yang paling tulus dan profesional Anda pilih adalah...',
      [
        'A. Mengomunikasikan urgensi nafkah warga tersebut secara santun kepada verifikator agar bersedia menuntaskan persetujuan 10 menit sebelum kantor tutup',
        'B. Menerima map berkas pemohon agar tersimpan aman di loket Anda lalu menjanjikan penyelesaian tanda tangan elektronik pada Senin pagi pukul delapan agar ia tetap mendapat giliran pertama',
        'C. Menyarankan nelayan tersebut agar tetap mengoperasikan perahu selama akhir pekan menggunakan bukti tanda terima permohonan sementara sembari menunggu penerbitan izin resmi Senin siang',
        'D. Meminta nelayan tersebut mengajukan perpanjangan secara mandiri lewat portal pusat malam nanti karena jam layanan loket fisik berakhir pukul empat sore sesuai papan pengumuman resmi',
        'E. Menitipkan berkas warga tersebut di pos satpam kantor untuk diteruskan ke petugas piket Senin pagi mengingat perjalanan Anda ke terminal sudah mepet jadwal keberangkatan bus sore'
      ],
      [5, 4, 1, 3, 2],
      'Saat berkas lengkap dan kepentingan nafkah warga sangat mendesak: koordinasikan secara santun 5–10 menit dengan pejabat verifikator agar hak warga selesai hari itu juga tanpa melanggar prosedur!'
    ],

    // Jejaring Kerja (2)
    [
      'TKP HOTS - Jejaring Kerja Wacana Panjang', 'tkp69-jejaring', 'SKD-TKP-X6903',
      'Anda ditunjuk mewakili unit Anda dalam gugus tugas lintas empat instansi daerah untuk menyatukan data tunggal kemiskinan dan penerima beasiswa. Selama dua pekan pertama, dua dinas teknis terkesan pasif dan terlambat mengirimkan pemutakhiran data karena masing-masing merasa sistem aplikasi internal mereka sudah cukup lengkap serta khawatir data mentah mereka dipakai untuk mengkritik kinerja kepala dinasnya menjelang evaluasi akhir tahun. Tenggat penyelarasan tinggal lima hari, padahal keputusan bantuan kuartal depan bergantung pada keutuhan data terintegrasi tersebut. Pendekatan jejaring kerja paling strategis yang Anda jalankan adalah...',
      [
        'A. Mengirimkan surat teguran resmi melalui inspektorat provinsi kepada kedua kepala dinas agar sanksi pemotongan tunjangan kinerja diterapkan bila data belum masuk dalam 48 jam',
        'B. Mengadakan koordinasi informal untuk menyepakati protokol keamanan bersama, visi membantu warga, dan templat tukar data paling sederhana',
        'C. Mengolah seluruh data bantuan daerah hanya memakai himpunan data dari dua dinas yang sudah responsif saja supaya penyusunan laporan gugus tugas tidak ikut terhambat oleh mitra pasif',
        'D. Mengambil jalan pintas memakai angka proyeksi statistik tahun lalu untuk dua dinas yang belum melapor sembari menyematkan catatan kaki bahwa pembaruan data menyusul pada triwulan berikutnya',
        'E. Mengundurkan diri dari tim penyusun laporan utama gugus tugas agar Anda tidak ikut dimintai pertanggungjawaban pimpinan jika jadwal pengintegrasian data empat dinas melewati batas waktu'
      ],
      [3, 5, 2, 1, 4],
      'Membangun jejaring antarinstansi ketika ada resistensi: pahami kekhawatiran mitra, sepakati tata kelola bersama yang aman, sederhanakan proses teknis pertukaran, dan satukan pada manfaat warga!'
    ],
    [
      'TKP HOTS - Jejaring Kerja Wacana Panjang', 'tkp69-jejaring', 'SKD-TKP-X6904',
      'Menjelang pelantikan pejabat struktural baru di kantor Anda, muncul dua kubu informal antarpegawai di divisi lain akibat perbedaan dukungan kebijakan restrukturisasi kerja, sehingga alur pengiriman dokumen pengadaan lintas bagian Anda dan bagian keuangan terhambat karena staf kedua kubu enggan berkoordinasi langsung lewat rapat luring maupun grup koordinasi kerja. Anda tidak terlibat dalam perselisihan kubu tersebut, namun target penyelesaian proyek operasional bulan ini sangat bergantung pada kelancaran komunikasi kedua subbagian itu. Tindakan perekat jejaring kerja paling efektif yang Anda pilih adalah...',
      [
        'A. Mengirimkan seluruh berkas pengadaan lewat pesan email resmi satu arah kepada kedua kepala seksi tanpa melibatkan staf pelaksana lapangan agar konflik pribadi tidak menjalar ke tim Anda',
        'B. Memilih berpihak sementara kepada subbagian keuangan saja karena otorisasi pencairan anggaran proyek paling menentukan kelancaran dokumen pembayaran kegiatan operasional bulan ini',
        'C. Melaporkan daftar nama staf kedua bagian yang enggan bertegur sapa langsung kepada tim pemeriksaan disiplin pegawai supaya mereka dipanggil menghadap kepala kantor minggu ini',
        'D. Menunda pengiriman berkas proyek hingga masa pelantikan pejabat baru selesai sepenuhnya agar pembagian kewenangan dan suasana kerja di divisi sebelah kembali kondusif secara alami',
        'E. Menjadi penghubung netral dengan membuka rapat penyelarasan teknis berbasis jadwal SLA dokumen bersama perwakilan kedua bagian sambil mencairkan ketegangan secara profesional'
      ],
      [4, 2, 3, 1, 5],
      'Dalam konflik antarkelompok kerja: posisikan diri sebagai penghubung netral yang menggeser fokus dari sentimen pribadi ke alur target kerja & SLA profesional bersama!'
    ],

    // Sosial Budaya (2)
    [
      'TKP HOTS - Sosial Budaya Wacana Panjang', 'tkp69-sosbud', 'SKD-TKP-X6905',
      'Saat bertugas mendampingi program perbaikan sanitasi permukiman di wilayah masyarakat pesisir yang menjunjung kuat pantangan adat terkait arah letak sumur dan sumber air keramat leluhur, Anda menemukan titik pemasangan saluran air bersih rancangan insinyur pusat ternyata berjarak hanya lima meter dari batas lokasi yang disakralkan warga. Sejumlah pemuda desa mulai berkumpul di balai dengan sikap curiga dan menolak penandatanganan persetujuan lahan, sementara jadwal lelang material proyek akan ditutup tiga hari lagi. Sikap sosial budaya paling arif yang menjaga kelancaran proyek sekaligus keharmonisan warga adalah...',
      [
        'A. Menjelaskan kepada tokoh pemuda desa bahwa seluruh desain teknik telah memakai dana APBN sehingga tidak dapat diubah lagi oleh alasan kepercayaan tradisional setempat',
        'B. Meminta aparat keamanan kecamatan menertibkan kerumunan warga di sekitar lokasi proyek agar pemasangan patok batas galian dapat segera diselesaikan sesuai tenggat pengadaan',
        'C. Melibatkan tokoh adat, kepala desa, dan tim teknik meninjau lapangan guna menggeser jalur pipa tanpa menyentuh area sakral warga',
        'D. Menghentikan serta membatalkan seluruh alokasi proyek sanitasi air bersih untuk desa tersebut dan memindahkannya ke desa tetangga yang lebih terbuka terhadap desain pemerintah pusat',
        'E. Menyuruh kontraktor memasang pipa secara diam-diam pada malam hari di dekat batas lahan keramat lalu mengganti rugi dengan acara selamatan desa setelah galian tertutup rapi'
      ],
      [2, 1, 5, 3, 4],
      'Adaptasi budaya lokal + solusi teknis: duduk bersama tokoh adat & tim teknik di lapangan untuk mencari penyesuaian desain yang menghormati kearifan lokal sekaligus memenuhi fungsi layanan publik!'
    ],
    [
      'TKP HOTS - Sosial Budaya Wacana Panjang', 'tkp69-sosbud', 'SKD-TKP-X6906',
      'Di ruang kerja terbuka unit Anda terdapat beberapa pegawai dengan latar belakang suku, dialek, dan kebiasaan ibadah yang beragam. Belakangan, seorang pegawai senior sering melontarkan lelucon bernada stereotip terhadap dialek daerah dan kebiasaan makan seorang pegawai junior perantau saat istirahat siang. Meski si junior hanya tertawa canggung setiap kali ditertawakan rekan-rekan lain, Anda melihat raut wajahnya semakin tertekan dan ia mulai sering meminta izin makan siang sendirian di tangga darurat gedung. Sebagai sesama rekan sejawat di lingkungan kerja yang menjunjung kebhinekaan ASN, sikap paling tepat Anda adalah...',
      [
        'A. Menegur pegawai senior secara langsung dan keras di hadapan seluruh ruangan agar budaya candaan bernuansa stereotip suku langsung berhenti hari itu juga tanpa kompromi',
        'B. Membiarkan candaan tersebut berlalu karena setiap kantor memiliki budaya keakraban masing-masing dan rekan junior perlu dilatih supaya lebih kuat mental saat bercanda dengan senior',
        'C. Membuat unggahan sindiran halus mengenai etika anti-perundungan antarsuku di status media sosial Anda dengan harapan pegawai senior tersebut tersindir saat membacanya',
        'D. Mengajak rekan junior makan siang untuk menguatkannya serta menegur pribadi pegawai senior secara santun soal batas candaan keberagaman',
        'E. Menyampaikan keluhan anonim lewat kotak saran elektronik pimpinan kantor tanpa pernah berdialog dengan pegawai senior maupun menenangkan rekan junior yang terdampak langsung'
      ],
      [3, 1, 2, 5, 4],
      'Hentikan stereotip/mikroagresi secara bermartabat: rangkul rekan yang tertekan & komunikasikan batas hormat budaya kepada pelaku secara empat mata tanpa mempermalukan di depan umum!'
    ],

    // TIK & Keamanan Siber (2)
    [
      'TKP HOTS - TIK & Keamanan Siber Wacana Panjang', 'tkp69-tik', 'SKD-TKP-X6907',
      'Untuk mempercepat penyusunan ringkasan ratusan halaman dokumen pengawasan proyek daerah sebelum rapat sore, seorang anggota tim menyarankan mengunggah seluruh file PDF draf temuan audit — yang masih memuat nama lengkap pejabat, nomor rekening proyek, serta rincian angka belum terverifikasi — ke situs web layanan AI generatif publik gratis di internet agar langsung diringkas otomatis dalam lima menit. Rekan-rekan lain tertarik karena beban pekerjaan menumpuk dan tenggat paparan tinggal empat jam lagi. Sikap aman TIK dan tata kelola data publik paling tepat yang Anda terapkan adalah...',
      [
        'A. Mengizinkan pengunggahan dokumen temuan lengkap tersebut hanya melalui akun berbayar pribadi Anda dengan asumsi riwayat percakapan bisa langsung dihapus seusai ringkasan selesai disalin',
        'B. Memanfaatkan layanan AI publik tersebut secara bebas asalkan judul nama instansi dan nama provinsi di halaman sampul pertama dihapus sementara sebelum file PDF diunggah ke server web',
        'C. Menolak unggah dokumen internal ke AI publik, lalu membagi ringkasan per bab secara kolektif atau memakai alat internal dengan data teranonim',
        'D. Menyarankan agar hanya rekapan tabel angka anggaran proyek saja yang diunggah ke web AI publik tanpa menyertakan narasi nama pejabat maupun komentar temuan audit internal',
        'E. Membiarkan anggota tim tersebut mengunggah dokumen lengkap memakai komputer pribadinya sendiri dari koneksi hotspot ponsel agar tidak meninggalkan jejak log pada jaringan Wi-Fi kantor'
      ],
      [2, 3, 5, 4, 1],
      'Etika AI & UU PDP ASN: JANGAN pernah mengunggah data rahasia, dokumen audit/internal belum final, atau data pribadi ke platform AI generatif publik! Anonimkan atau gunakan alat internal resmi.'
    ],
    [
      'TKP HOTS - TIK & Keamanan Siber Wacana Panjang', 'tkp69-tik', 'SKD-TKP-X6908',
      'Saat Anda sedang bertugas dinas di luar kota menggunakan laptop inventaris kantor, tiba-tiba baterai ponsel Anda habis dan koneksi internet hotel tempat menginap sangat lambat. Sementara itu, pejabat pengelola kepegawaian meminta Anda masuk ke portal internal instansi dalam 20 menit untuk mengonfirmasi surat tugas mendesak. Di lobi hotel tersedia komputer umum gratis serta jaringan Wi-Fi terbuka tanpa kata sandi yang kecepatannya sangat stabil untuk segera menyelesaikan unggahan dokumen tersebut. Langkah kesadaran keamanan TIK paling aman yang Anda ambil adalah...',
      [
        'A. Mengabaikan permintaan konfirmasi mendesak tersebut sampai Anda tiba kembali di kota asal lusa nanti karena aturan siber melarang penggunaan perangkat komputer saat berada di luar kantor',
        'B. Memakai komputer umum di lobi hotel sebentar saja untuk masuk ke portal internal kantor asalkan Anda mengetik sandi dalam mode penyamaran lalu menekan tombol keluar saat selesai',
        'C. Mengirimkan nama pengguna, kata sandi akun portal, serta tangkapan layar kode OTP Anda kepada staf tata usaha di kantor pusat melalui pesan WhatsApp agar ia mengonfirmasikannya langsung',
        'D. Menghubungkan laptop dinas ke jaringan Wi-Fi terbuka tanpa kata sandi di lobi hotel dan menonaktifkan sementara firewall perangkat agar portal internal dapat termuat jauh lebih cepat',
        'E. Mengisi daya ponsel terlebih dahulu lalu menggunakan hotspot pribadi terenkripsi bersama VPN resmi kantor di laptop dinas Anda, serta mengabari pengirim bila perlu jeda 10 menit'
      ],
      [4, 2, 1, 3, 5],
      'Keamanan mobilitas kerja ASN: hindari komputer umum & Wi-Fi publik tanpa enkripsi untuk akses portal kedinasan maupun berbagi OTP/sandi! Pakai tethering aman/VPN resmi & komunikasikan waktu singkat.'
    ],

    // Profesionalisme (2)
    [
      'TKP HOTS - Profesionalisme Wacana Panjang', 'tkp69-profesional', 'SKD-TKP-X6909',
      'Menjelang tahun politik pemilihan kepala daerah, seorang teman kuliah lama Anda yang kini menjadi tim sukses salah satu bakal calon menghubungi Anda secara pribadi. Ia meminta Anda membagikan draf jadwal pelaksanaan program bantuan sosial dinas serta data sebaran kelurahan penerima prioritas dua minggu lebih awal dari pengumuman resmi, dengan iming-iming akan membantu mempromosikan kinerja unit Anda jika kandidatnya terpilih kelak. Posisi Anda kebetulan memegang akses langsung pada dokumen perencanaan jadwal penyaluran bantuan itu. Sikap profesionalisme dan netralitas ASN paling tegas Anda adalah...',
      [
        'A. Mengirimkan gambaran umum tanggal bulan penyaluran bantuan secara lisan lewat telepon tanpa menyerahkan berkas tabel nama kelurahan agar hubungan pertemanan masa kuliah tetap terjaga',
        'B. Menolak tegas namun santun demi menjaga netralitas ASN serta kerahasiaan data sebelum rilis resmi, lalu menutup rapat akses dokumen tersebut',
        'C. Mengusulkan kepada teman tersebut agar menghubungi langsung pejabat pimpinan tertinggi di dinas Anda karena keputusan pembagian informasi jadwal program bukan berada pada level pelaksana',
        'D. Membagikan jadwal rencana program secara merata ke seluruh tim sukses bakal calon yang mendaftar resmi ke KPU supaya pelayanan informasi dinas terkesan adil bagi semua peserta kontestasi',
        'E. Langsung memviralkan tangkapan layar pesan WhatsApp teman Anda tersebut ke akun media sosial pribadi Anda untuk menunjukkan kepada publik bahwa Anda aparatur yang netral dan bersih'
      ],
      [3, 5, 2, 1, 4],
      'Netralitas ASN (UU ASN & SKB Netralitas): tolak tegas namun santun setiap permintaan bocoran jadwal/data program negara untuk kepentingan politik pihak mana pun, jaga kerahasiaan akses & jangan reaktif medsos!'
    ],
    [
      'TKP HOTS - Profesionalisme Wacana Panjang', 'tkp69-profesional', 'SKD-TKP-X6910',
      'Dua hari menjelang tenggat pengumpulan kertas kerja penyusunan anggaran unit, rekan setim Anda yang bertanggung jawab menyusun lampiran proyeksi biaya mendadak mengalami kecelakaan ringan sehingga harus dirawat tiga hari. Saat membuka folder kerja bersama, Anda mendapati separuh tabel rincian miliknya belum selesai dan format rumus perhitungannya masih berantakan, padahal Anda sendiri juga masih memegang dua bagian bab narasi yang belum final. Sikap tanggung jawab tim paling profesional untuk menyelamatkan target unit adalah...',
      [
        'A. Melaporkan kondisi darurat tersebut ke koordinator tim, memetakan cepat selisih bagian tabel yang tersisa, dan berinisiatif membagi penyelesaian lampiran bersama anggota tim lain secara sigap',
        'B. Melaporkan keterlambatan rekan Anda segera kepada pimpinan unit sambil meminta jadwal pengumpulan anggaran divisi ditunda satu pekan penuh hingga rekan bersangkutan keluar dari rumah sakit',
        'C. Menghabiskan waktu hanya untuk menyempurnakan dua bab narasi bagian Anda sendiri secara maksimal lalu menyerahkan berkas anggaran apa adanya disertai keterangan bagian lampiran tertunda karena rekan sakit',
        'D. Menghubungi rekan yang sedang dirawat di rumah sakit secara terus-menerus agar ia segera mengirimkan rumus perhitungannya lewat laptop kamar rawat inap malam ini juga',
        'E. Menyalin angka perkiraan anggaran kuartal tahun lalu langsung ke kolom tabel kosong miliknya lalu langsung menandai seluruh berkas unit sebagai final selesai supaya rapat tidak terganggu'
      ],
      [5, 2, 3, 1, 4],
      'Profesionalisme saat krisis tim: jangan membiarkan target unit gagal atau memaksa rekan yang sedang dirawat maupun mengarang angka! Koordinasikan ulang beban dengan koordinator & selesaikan kolektif secara akurat.'
    ],

    // Anti-Radikalisme (2)
    [
      'TKP HOTS - Anti-Radikalisme Wacana Panjang', 'tkp69-radikal', 'SKD-TKP-X6911',
      'Di sela waktu istirahat di ruang lobi instansi, Anda mendengar seorang pegawai kontrak baru dengan semangat membagikan buku saku dan tautan kanal Telegram tertutup kepada dua peserta magang mahasiswa. Saat Anda melihat sekilas materi kutipan yang dibacakannya, isi bacaan itu mengafirkan aparatur penegak hukum yang bekerja dalam sistem hukum positif negara serta menghasut agar anak muda menghindari keterlibatan dalam tata pemerintahan demokrasi. Kedua peserta magang tampak bingung dan sungkan menolak pemberian buku itu karena menganggapnya pegawai resmi kantor. Sikap kewaspadaan dan pencegahan radikalisme paling tepat yang Anda jalankan adalah...',
      [
        'A. Memotret diam-diam wajah pegawai kontrak beserta dua mahasiswa magang tersebut lalu mengunggah foto peringatan keras ke forum komentar berita daring agar pengawas pusat bertindak',
        'B. Menghampiri dan membantah isi buku saku tersebut dengan perdebatan keras berjam-jam di tengah lobi pengunjung hingga seluruh tamu pelayanan melihat kegaduhan antarsesama pegawai',
        'C. Membiarkan interaksi di lobi tersebut berlangsung sebagaimana mestinya karena pegawai kontrak tidak berstatus PNS penuh dan pembahasan buku terjadi di luar jam pelayanan loket warga',
        'D. Memanggil mahasiswa magang untuk meluruskan wawasan kebangsaan, mendokumentasikan materi sebaran, dan melapor resmi ke pejabat kepegawaian/APIP',
        'E. Meminta petugas keamanan gedung menyita tas pribadi pegawai kontrak tersebut lalu mengeluarkannya paksa dari area halaman kantor hari itu juga tanpa melaporkan temuan ke pimpinan'
      ],
      [1, 3, 2, 5, 4],
      'Tanggap penyebaran paham anti-konstitusi di lingkungan kerja: selamatkan & luruskan pemahaman peserta magang secara tenang, kumpulkan bukti objektif, dan laporkan resmi berjenjang ke pimpinan/APIP.'
    ],
    [
      'TKP HOTS - Anti-Radikalisme Wacana Panjang', 'tkp69-radikal', 'SKD-TKP-X6912',
      'Saat menjadi panitia seleksi relawan digital edukasi literasi bagi pelajar daerah, Anda mengecek jejak digital sepuluh kandidat teratas yang lolos nilai teknis wawancara. Satu kandidat bernilai teknis tertinggi ternyata berulang kali mengunggah konten bernada ujaran kebencian terhadap simbol negara, seruan perpecahan SARA antarkelompok, serta menyukai unggahan tokoh jaringan intoleran bersenjata selama enam bulan terakhir di akun publik miliknya, walaupun saat wawancara luring kemarin ia bersikap sangat ramah dan kooperatif. Keputusan seleksi dan sikap pencegahan radikalisme paling bertanggung jawab yang Anda ambil adalah...',
      [
        'A. Tetap meloloskan kandidat tersebut sebagai relawan inti karena penilaian seleksi hanya boleh mengukur skor teknis wawancara, sedangkan jejak media sosial pribadi masuk ranah privat masa lalu',
        'B. Mendokumentasikan bukti terverifikasi, membahas objektif bersama tim panel seleksi berdasar syarat kesetiaan Pancasila/NKRI, lalu mendiskualifikasi',
        'C. Memanggil kandidat tersebut diam-diam untuk meminta agar seluruh unggahan radikal di media sosialnya segera dihapus hari ini juga supaya tidak terbaca tim pengawas saat pengumuman',
        'D. Membocorkan profil dan tangkapan layar akun media sosial kandidat tersebut kepada warganet di Twitter/X agar masyarakat umum ramai-ramai mengecam pemikiran ekstrem kandidat bersangkutan',
        'E. Meluluskan kandidat tersebut dengan masa percobaan dua bulan terlebih dahulu asalkan ia bersedia menandatangani surat pernyataan bermeterai tidak akan mengunggah konten politik lagi'
      ],
      [2, 5, 1, 3, 4],
      'Rekrutmen program publik/ASN wajib menapis integritas ideologi secara objektif: verifikasi bukti rekam jejak, dokumentasikan sesuai pedoman kesetiaan NKRI/Pancasila dalam rapat panel seleksi — bukan menutup-nutupi maupun doxing!'
    ]
  ];

  window.registerCPNSQuestions({ packId: 'skd_twk_ultra_v69', bucket: 'SKD_TWK', questions: mkTwk(TWK_V69) });
  window.registerCPNSQuestions({
    packId: 'skd_tkp_ultra_v69',
    bucket: 'SKD_TKP',
    questions: TKP_V69.map(([sub, fam, id, q, options, scores, trick]) => ({
      id, examType: 'SKD_TKP', category: 'TKP', sub, fam, q, options,
      ans: scores.indexOf(5), scores, trick, explanation: trick,
      level: 'HOTS', practice: 'GOCPNS'
    }))
  });
})();
