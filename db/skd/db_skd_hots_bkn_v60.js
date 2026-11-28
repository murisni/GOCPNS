/* ==========================================================================
   BANK SOAL SKD ULTRA-HOTS REAL-BKN v60 (55 SOAL PANJANG & TINGKAT KESULITAN TINGGI)
   Standar KepmenPANRB No. 321 Tahun 2024 & FR CAT BKN 2024–2026:
   - 20 TWK HOTS Wacana Panjang (720–1.050 karakter): Konstitusi, DPD, Perppu, Asas UU,
     Diskresi UU 30/2014, BPK, Keadilan Proporsional, Sila 4 vs Tirani Mayoritas, Sejarah
     Konstitusional, Integritas Tipikor/Whistleblower/Lopa-Hoegeng, Bela Negara Siber &
     Ketahanan Pangan/UNCLOS, serta EYD V & Penalaran Wacana Kritis.
   - 20 TIU HOTS Penalaran Tingkat Tinggi: Analitis Multi-Syarat, Silogisme 3-Premis &
     Kontraposisi/Ingkaran, Numerik Cerita Multi-Tahap, Perbandingan Kuantitatif Aljabar,
     dan 4 Figural Ultra-HOTS SVG (Matriks XOR, Matriks Dual-Transformasi, Kubus Arah
     Berorientasi, dan Serial 3-Fitur).
   - 15 TKP HOTS Skenario Birokrasi Berlapis: Dilema skor 5 vs 4 tipis di 6 aspek BerAKHLAK,
     skor 5-4-3-2-1 diacak merata, opsi jawaban seimbang tanpa bias panjang.
   ID seri: SKD-*-X60xx.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const mkMc = (bucket, cat, items) => items.map(([sub, fam, id, q, options, ans, trick, explanation, img]) => ({
    id,
    examType: bucket,
    category: cat,
    sub,
    fam,
    q,
    options,
    ans,
    scores: options.map((_, i) => (i === ans ? 5 : 0)),
    trick,
    explanation,
    level: 'HOTS',
    practice: 'GOCPNS',
    ...(img ? { img } : {})
  }));

  /* ==================== 20 TWK HOTS WACANA PANJANG REAL-BKN ==================== */
  const TWK_V60 = [
    [
      'TWK HOTS - Konstitusi & Tata Negara', 'twk60-konstitusi', 'SKD-TWK-X6001',
      'Menghadapi ancaman krisis likuiditas sektor keuangan akibat gejolak ekonomi global saat DPR sedang dalam masa reses, Presiden menerbitkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) untuk menstabilkan sistem perbankan nasional sekaligus memberi payung hukum penjaminan simpanan sementara. Sejumlah pihak langsung menggugat Perppu tersebut dengan dalih Presiden mengambil alih fungsi legislasi DPR tanpa kondisi perang fisik. Sebaliknya, pada masa persidangan berikutnya setelah reses usai, DPR memanggil pemerintah dan menyatakan menolak memberikan persetujuan terhadap Perppu itu. Merujuk Pasal 22 UUD NRI Tahun 1945 serta penafsiran Putusan MK Nomor 138/PUU-VII/2009 mengenai syarat kegentingan yang memaksa, konsekuensi hukum paling tepat atas Perppu yang ditolak DPR tersebut adalah...',
      [
        'A. Perppu langsung gugur demi hukum seketika pada hari penolakan tanpa kewajiban pengajuan rancangan undang-undang pencabutan ke parlemen oleh pemerintah',
        'B. Presiden dapat memberlakukan kembali Perppu dengan nomor baru setiap bulan tanpa persetujuan DPR apabila gubernur bank sentral menyatakan kondisi belum stabil',
        'C. Perppu wajib dicabut oleh pemerintah melalui pengajuan RUU pencabutan guna mencegah kekosongan hukum atas akibat hukum sebelumnya',
        'D. Mahkamah Agung secara otomatis membekukan seluruh rekening penjaminan perbankan sejak tanggal terbit Perppu karena dinilai cacat prosedur penyusunan awal',
        'E. Dewan Perwakilan Daerah mengambil alih pembahasan Perppu tersebut untuk disahkan bersama Presiden menjadi Undang-Undang Darurat tanpa melibatkan fraksi DPR lagi'
      ],
      2,
      'Pasal 22 UUD 1945 & UU 12/2011: bila ditolak DPR, Perppu tidak berlaku dan HARUS DICABUT lewat RUU Pencabutan (mengatur akibat hukum yang sempat timbul)!',
      'Sesuai Putusan MK 138/2009, Presiden berwenang menilai kegentingan memaksa secara subjektif (kebutuhan mendesak + kekosongan hukum + prosedur UU biasa terlalu lama), yang diuji secara objektif oleh DPR pada masa sidang berikutnya. Sesuai Pasal 22 ayat (3) UUD 1945 dan UU P3, jika ditolak DPR maka Perppu harus dicabut melalui mekanisme RUU tentang Pencabutan Perppu agar akibat hukum selama Perppu berlaku tertata dan tidak menimbulkan kekosongan hukum (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Konstitusi & Tata Negara', 'twk60-konstitusi', 'SKD-TWK-X6002',
      'Sejumlah senator mengajukan Rancangan Undang-Undang mengenai perimbangan dana transfer daerah kepulauan kepada Dewan Perwakilan Rakyat karena merasa aspirasi wilayah timur kurang terakomodasi dalam kebijakan fiskal berjalan. Pada tahap pembahasan tingkat pertama di komisi DPR bersama perwakilan menteri terkait, perdebatan berlangsung intensif dan perwakilan senator aktif menyampaikan argumen beserta naskah akademiknya. Akan tetapi, ketika memasuki rapat paripurna pengambilan keputusan tingkat dua untuk menyetujui RUU menjadi undang-undang bersama Presiden, pimpinan rapat menegaskan bahwa kewenangan senator telah berakhir di pembahasan tingkat satu dan suara persetujuan akhir hanya berada pada DPR dan Presiden. Penilaian paling tepat atas desain konstitusional tersebut berdasarkan Pasal 20 dan Pasal 22D UUD NRI Tahun 1945 adalah...',
      [
        'A. Pimpinan DPR melanggar konstitusi karena Perubahan UUD NRI 1945 menganut bikameral simetris yang mewajibkan tanda tangan persetujuan DPD atas seluruh UU daerah',
        'B. DPD dapat mengajukan dan ikut membahas RUU otonomi serta perimbangan keuangan, tetapi persetujuan pengesahan tetap pada DPR dan Presiden',
        'C. Anggota DPD dilarang keras menyusun naskah akademik rancangan undang-undang sebab fungsi pengusulan RUU merupakan hak monopoli mutlak anggota DPR dan Presiden',
        'D. Apabila DPR tidak sepakat pada tingkat dua, DPD berwenang memveto pengesahan RUU perimbangan keuangan daerah atau langsung mengajukannya kepada Presiden untuk disahkan',
        'E. Kewenangan DPD dalam Pasal 22D hanya terbatas pada pengawasan pasca-pelaksanaan APBN bersama BPK tanpa boleh menghadiri rapat pembahasan RUU di kompleks parlemen'
      ],
      1,
      'Desain bikameral Indonesia bersifat ASIMETRIS (soft bicameralism): Pasal 22D memberi DPD hak mengusulkan & ikut membahas RUU terkait daerah, tetapi kuasa menyetujui jadi UU tetap di tangan DPR + Presiden (Pasal 20)!',
      'Pasal 22D ayat (1) & (2) memberi wewenang DPD mengajukan RUU tertentu (otonomi daerah, pusat-daerah, pemekaran, SDA, perimbangan keuangan) serta ikut membahasnya bersama DPR dan pemerintah. Namun kekuasaan membentuk dan menyetujui RUU menjadi UU secara konstitusional tetap berada pada DPR dengan persetujuan bersama Presiden (Pasal 20 ayat 1 & 2) (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - Konstitusi & Tata Negara', 'twk60-konstitusi', 'SKD-TWK-X6003',
      'Dalam penanganan pelanggaran administrasi pemilu yang beririsan dengan tindak pidana kepegawaian di sebuah kementerian daerah, tim pemeriksa hukum menghadapi dua ketentuan undang-undang yang kedudukannya sama-sama setingkat Undang-Undang: ketentuan hukum administrasi umum yang mengatur prosedur pemeriksaan disiplin ASN secara umum, serta ketentuan dalam Undang-Undang Pemilihan yang secara spesifik menetapkan batas waktu pemeriksaan cepat lima hari kerja bagi pelanggaran netralitas saat tahapan kampanye berlangsung. Pengacara terlapor bersikeras menuntut agar pemeriksaan mengikuti tenggat waktu panjang aturan kepegawaian umum yang terbit lebih dulu maupun Peraturan Pemerintah turunannya. Berdasarkan tata urutan peraturan serta asas preferensi hukum dalam UU Nomor 12 Tahun 2011 sebagaimana diubah UU Nomor 13 Tahun 2022, kaidah manakah yang paling tepat diterapkan oleh tim pemeriksa?',
      [
        'A. Peraturan Pemerintah turunan aturan kepegawaian otomatis melumpuhkan keberlakuan Undang-Undang Pemilihan karena disusun lebih teknis oleh kementerian terkait langsung',
        'B. Aturan yang terbit lebih dulu wajib dimenangkan terus-menerus guna menjaga kepastian historis hukum tanpa memandang kekhususan bidang perkara yang sedang diproses',
        'C. Asas lex specialis derogat legi generali mendahulukan ketentuan khusus pemilihan di atas aturan umum tanpa melangkahi hierarki perundang-undangan',
        'D. Kedua norma undang-undang tersebut otomatis batal seluruhnya secara bersamaan sehingga tim pemeriksa hukum harus menghentikan pemeriksaan sampai DPR menerbitkan revisi',
        'E. Menteri Dalam Negeri berwenang memilih sendiri pasal mana yang paling menguntungkan stabilitas birokrasi melalui penerbitan surat edaran internal yang mengikat hakim'
      ],
      2,
      'Beda hierarki -> Lex Superior (aturan lebih tinggi menang). Sederajat (UU vs UU) -> Lex Specialis Derogat Legi Generali (aturan khusus mengalahkan aturan umum) atau Lex Posterior (baru mengalahkan lama di bidang sama)!',
      'Antara dua norma yang kedudukannya sederajat (sama-sama Undang-Undang), kaidah khusus dalam UU Pemilihan mengenai tata cara & batas waktu pemeriksaan selama masa kampanye mengesampingkan aturan kepegawaian umum berdasarkan asas lex specialis derogat legi generali, sementara Peraturan Pemerintah di bawahnya tetap tunduk pada asas lex superior (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Konstitusi & Tata Negara', 'twk60-konstitusi', 'SKD-TWK-X6004',
      'Saat banjir bandang memutus akses jembatan utama menuju tiga kecamatan terpencil, seorang pejabat pimpinan dinas perhubungan daerah dihadapkan pada situasi mendesak untuk menyewa kapal motor milik koperasi nelayan guna mengangkut obat-obatan serta mengevakuasi warga lanjut usia hari itu juga. Sayangnya, aturan teknis petunjuk pelaksanaan pengadaan darurat tingkat provinsi masih mencantumkan standar kendaraan darat sehingga belum mengatur tarif sewa angkutan sungai lokal. Sang pejabat akhirnya menggunakan kewenangan diskresi berdasar Undang-Undang Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan setelah mencatat kondisi darurat, memilih tarif pasar wajar, dan melaporkan penggunaannya kepada atasan serta pengawas internal. Agar diskresi pejabat tersebut dinyatakan sah secara hukum administrasi serta terhindar dari tuduhan penyalahgunaan wewenang, syarat krusial manakah yang wajib dipenuhi?',
      [
        'A. Pejabat cukup memperoleh persetujuan lisan dari tokoh pemuda setempat lalu menghapus rincian biaya sewa dari daftar pertanggungjawaban anggaran rutin dinas perhubungan',
        'B. Diskresi hanya sah apabila seluruh isi Peraturan Menteri terkait dibatalkan terlebih dahulu melalui sidang pengujian materiil di Mahkamah Agung sebelum evakuasi dijalankan',
        'C. Tindakan diskresi harus untuk kepentingan umum, bebas benturan kepentingan, sesuai asas pemerintahan yang baik, dan dilaporkan kepada atasan resmi',
        'D. Setiap penggunaan kewenangan diskresi otomatis menghapus seluruh kewajiban pertanggungjawaban keuangan negara terhadap pemeriksaan Badan Pemeriksa Keuangan pada akhir tahun',
        'E. Pejabat daerah diperbolehkan memilih perusahaan keluarga sendiri tanpa membandingkan tarif pasar wajar asalkan status bencana telah diumumkan melalui media sosial resmi'
      ],
      2,
      'Diskresi (UU 30/2014 Administrasi Pemerintahan) BUKAN bertindak sesuka hati: wajib ada kekosongan/kemacetan aturan konkret, iktikad baik demi kepentingan umum, sesuai AUPB, bebas konflik kepentingan, & dilaporkan ke atasan!',
      'UU 30/2014 membolehkan pejabat mengambil diskresi untuk mengatasi persoalan konkret saat regulasi belum mengatur secara spesifik, asal sesuai tujuan pemberian wewenang, memenuhi Asas Umum Pemerintahan yang Baik (AUPB), tidak berbenturan kepentingan, berlandaskan alasan objektif, dan dilaporkan kepada atasan berwenang (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Konstitusi & Tata Negara', 'twk60-konstitusi', 'SKD-TWK-X6005',
      'Dalam pelaksanaan audit kinerja atas proyek infrastruktur strategis lintas provinsi yang dibiayai dana pinjaman luar negeri serta penyertaan modal APBN, tim Badan Pemeriksa Keuangan (BPK) menemukan kejanggalan konstruksi berulang yang berpotensi merugikan keuangan negara hingga ratusan miliar rupiah. Sebagian pejabat pelaksana mempertanyakan independensi tim audit dan mendesak agar laporan hasil pemeriksaan diserahkan terlebih dahulu kepada Presiden untuk disunting sebelum dibacakan di hadapan parlemen, dengan alasan menyangkut kehormatan kabinet. Berdasarkan ketentuan Bab VIIIA Pasal 23E hingga 23G UUD NRI Tahun 1945 beserta prinsip pengawasan keuangan negara, kedudukan dan tindak lanjut hasil pemeriksaan BPK yang paling tepat adalah...',
      [
        'A. BPK merupakan lembaga pemeriksa yang bebas dan mandiri, serta menyerahkan hasil pemeriksaan kepada DPR, DPD, dan DPRD sesuai kewenangannya',
        'B. Presiden memiliki hak prerogatif konstitusional untuk merevisi angka kerugian negara di dalam laporan hasil pemeriksaan BPK sebelum diumumkan secara resmi kepada publik',
        'C. Apabila BPK menemukan unsur tindak pidana korupsi dalam auditnya, BPK berwenang langsung menjatuhkan putusan vonis penjara tanpa melibatkan pengadilan tindak pidana korupsi',
        'D. Hasil pemeriksaan atas penggunaan anggaran kementerian pusat cukup dilaporkan secara tertutup kepada Menteri Keuangan tanpa perlu diketahui DPR ataupun ditindaklanjuti lembaga lain',
        'E. Anggota BPK diangkat dan dapat diberhentikan sewaktu-waktu secara sepihak oleh Menteri Keuangan apabila temuan auditnya menghambat penyerapan anggaran kementerian dan lembaga'
      ],
      0,
      'Pasal 23E UUD 1945: BPK lembaga bebas & mandiri (bukan di bawah Presiden!), hasil audit diserahkan ke DPR, DPD, DPRD, dan bila ada indikasi pidana diteruskan ke instansi penegak hukum berwenang (KPK/Kejaksaan/Polri)!',
      'Pasal 23E ayat (1) dan (2) menegaskan BPK bersifat bebas dan mandiri untuk memeriksa pengelolaan & tanggung jawab keuangan negara, lalu menyerahkan hasilnya kepada DPR, DPD, dan DPRD sesuai kewenangan, serta ditindaklanjuti lembaga perwakilan/badan penegak hukum terkait (Opsi A).',
      ''
    ],
    [
      'TWK HOTS - Pancasila HOTS', 'twk60-pancasila', 'SKD-TWK-X6006',
      'Pemerintah menyusun skema bantuan beasiswa pendidikan tinggi kedinasan dengan komposisi kuota reguler berbasis peringkat nilai ujian nasional serta kuota afirmasi khusus bagi putra-putri wilayah tertinggal, terdepan, dan terluar (3T) maupun penyandang disabilitas yang memenuhi syarat minimum kompetensi. Keputusan ini memicu perdebatan di ruang publik: sebagian pihak menilai kuota afirmasi melanggar prinsip keadilan Pancasila karena dianggap membedakan pelamar dari kota besar berfasilitas lengkap yang meraih skor tes mentah sedikit lebih tinggi. Apabila dianalisis menggunakan kerangka keadilan Sila Kedua dan Sila Kelima Pancasila (keadilan distributif serta proporsional), pembelaan konseptual paling akurat atas kebijakan afirmasi tersebut adalah...',
      [
        'A. Keadilan sosial Pancasila menuntut pembagian bantuan secara mutlak sama rata untuk seluruh warga tanpa memperhatikan ketimpangan akses maupun kerentanan struktural',
        'B. Kebijakan afirmasi daerah 3T bertujuan menggantikan seluruh penerimaan jalur prestasi umum agar peserta kota besar berhenti mengikuti seleksi masuk aparatur negara',
        'C. Keadilan proporsional Sila Kelima menyeimbangkan kesempatan bagi kelompok tertinggal tanpa meniadakan standar kompetensi dasar pelayanan publik nasional',
        'D. Pasal 27 ayat (1) UUD NRI 1945 melarang negara memberi fasilitas akses tambahan bagi warga penyandang disabilitas karena berlawanan dengan kesamaan di hadapan hukum',
        'E. Negara wajib membatasi jenjang pendidikan tinggi kedinasan hanya bagi warga yang tinggal di sekitar ibu kota provinsi guna menghemat anggaran biaya transportasi seleksi'
      ],
      2,
      'Keadilan Sila 5 = KEADILAN DISTRIBUTIF & PROPORSIONAL (memperhatikan kerentanan & ketimpangan awal akses agar kesempatan adil), bukan "sama rata sama rasa" buta konteks!',
      'Pancasila menganut keadilan proporsional/distributif yang memberi penguatan afirmatif bagi kelompok rentan dan daerah 3T agar memiliki peluang setara berkembang, sambil tetap menjaga batas minimum mutu layanan publik sehingga kompetensi ASN terjaga (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Pancasila HOTS', 'twk60-pancasila', 'SKD-TWK-X6007',
      'Dalam forum musyawarah perencanaan pembangunan kelurahan, delapan puluh lima persen peserta rapat mengusulkan pengubahan lahan lapangan olahraga terbuka satu-satunya milik warga menjadi area parkir komersial berbayar guna meningkatkan kas organisasi kampung, meski lokasinya berhimpitan langsung dengan jalur evakuasi bencana sekolah dasar serta taman bermain inklusif anak disabilitas. Ketika perwakilan orang tua murid dan guru menyampaikan keberatan keselamatan berbasis data risiko, panitia rapat segera memotong pembicaraan dengan menyatakan suara mayoritas delapan puluh lima persen sudah otomatis mengalahkan argumen siapa pun secara demokratis. Ditinjau dari hakikat Sila Keempat dan Sila Kedua Pancasila, kekeliruan mendasar pada penyelenggaraan musyawarah tersebut adalah...',
      [
        'A. Voting suara mayoritas tidak pernah diperbolehkan sama sekali dalam sistem demokrasi Indonesia sekalipun forum rapat telah berjalan buntu berulang kali tanpa titik temu',
        'B. Demokrasi Pancasila menuntut hikmat kebijaksanaan, pertimbangan keselamatan kemanusiaan, dan perlindungan pihak rentan, bukan sekadar legitimasi suara terbanyak',
        'C. Rencana pembangunan fasilitas lahan tingkat kelurahan baru sah dibahas warga apabila mendapat persetujuan tertulis lebih dahulu dari seluruh anggota MPR RI',
        'D. Guru dan perwakilan orang tua murid tidak memiliki hak menyampaikan pendapat dalam forum kelurahan karena suara resmi hanya dimiliki oleh pengurus RT setempat',
        'E. Peningkatan pendapatan kas organisasi lingkungan selalu jauh lebih mendesak daripada penyediaan ruang evakuasi keselamatan maupun fasilitas bermain ramah disabilitas'
      ],
      1,
      'Sila Ke-4 adalah Kerakyatan yang dipimpin oleh HIKMAT KEBIJAKSANAAN (moral, akal sehat, tanggung jawab Sila ke-2 & ke-5), bukan tirani 85% yang menabrak keselamatan dan hak kaum rentan!',
      'Dalam Demokrasi Pancasila, pemungutan suara merupakan jalan terakhir ketika mufakat buntu dan tetap harus tunduk pada hikmat kebijaksanaan, kejujuran fakta risiko, serta nilai kemanusiaan yang adil dan beradab (Sila 2) (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - Pancasila HOTS', 'twk60-pancasila', 'SKD-TWK-X6008',
      'Sebuah aplikasi forum diskusi daerah dibanjiri unggahan akun anonim yang mengemas kampanye produk UMKM sekaligus melabeli warga pendatang dari provinsi lain sebagai "ancaman perusak harmoni budaya asli kota" sehingga warga mulai mengelompok berdasarkan asal suku dalam transaksi pasar harian. Pemerintah kota berencana menggandeng komunitas lintas budaya guna meluncurkan ruang kolaborasi festival kuliner Nusantara dan literasi etika bermedia sosial tanpa menghapus ciri khas seni tradisi tuan rumah setempat. Keterkaitan paling tepat antara langkah intervensi sosial budaya tersebut dengan implementasi nilai Sila Ketiga Pancasila dan semboyan Bhinneka Tunggal Ika adalah...',
      [
        'A. Persatuan Indonesia menuntut peleburan seluruh kesenian tradisional pendatang dan penduduk asli menjadi satu adat seragam supaya perbedaan asal daerah hilang selamanya',
        'B. Memperkuat ikatan kebangsaan lewat kerja sama ekonomi budaya yang inklusif tanpa menghapus jati diri lokal serta menangkal sentimen primordial sempit',
        'C. Mengusulkan pemblokiran seluruh akses perdagangan antarkabupaten agar pelaku UMKM daerah hanya perlu bertransaksi ekonomi dengan kelompok etnis setempat saja',
        'D. Melarang warga pendatang dari provinsi lain membuka usaha kuliner atau berpartisipasi dalam agenda kebudayaan terbuka di kota perantauan mana pun di Indonesia',
        'E. Menganggap persaingan ekonomi berbasis prasangka suku di ruang digital sebagai dinamika kebebasan pasar murni yang tidak menyentuh ranah persatuan bangsa sama sekali'
      ],
      1,
      'Sila ke-3 + Bhinneka Tunggal Ika (Tan Hana Dharma Mangrwa): jaga persatuan kolaboratif lintas suku TANPA menyeragamkan atau memusuhi kekayaan budaya daerah, lawan primordialisme sempit!',
      'Bhinneka Tunggal Ika dan Sila Ketiga menempatkan persatuan di atas sekat primordial/etnosentrisme sambil tetap menghormati keberagaman ekspresi budaya daerah melalui kerja sama ekonomi serta dialog inklusif yang sehat (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - Pancasila HOTS', 'twk60-pancasila', 'SKD-TWK-X6009',
      'Dalam sidang Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia (BPUPKI) tanggal 31 Mei 1945, Prof. Dr. Mr. Soepomo mengemukakan gagasan negara integralistik (staatsidee kekeluargaan) dengan membandingkan konsep negara liberal-individualis Barat dan konsep negara pertentangan kelas Marxis. Menurut Soepomo, Indonesia merdeka semestinya tidak memandang negara sebagai alat penindasan satu golongan atas golongan lain maupun sekadar penjaga hak individu egoistis tanpa tanggung jawab kolektif, melainkan satu kesatuan organis tempat seluruh golongan bersatu dalam semangat kekeluargaan dan gotong royong—sebelum gagasan kebersamaan tersebut disempurnakan dalam UUD 1945 dengan tambahan jaminan HAM pasca-amandemen. Pelajaran ketatanegaraan paling relevan dari dinamika pemikiran tersebut hingga kini adalah...',
      [
        'A. Negara Pancasila menuntut keseimbangan antara kepentingan kolektif kekeluargaan bangsa dan perlindungan konstitusional hak asasi warga tanpa diktator golongan',
        'B. Gagasan negara integralistik mewajibkan penghapusan total seluruh pasal Hak Asasi Manusia dari batang tubuh UUD NRI 1945 karena dianggap produk hukum individualis',
        'C. Sistem ketatanegaraan Indonesia modern mengadopsi utuh konsep negara kelas yang melarang kepemilikan usaha swasta oleh warga negara perseorangan sejak 1945',
        'D. Seluruh usulan dasar negara yang disampaikan dalam sidang pertama BPUPKI ditolak secara keseluruhan karena dianggap tidak membahas struktur kabinet parlementer',
        'E. Pemikiran para pendiri bangsa pada Mei 1945 menetapkan bahwa kekuasaan eksekutif pemerintah tidak perlu diawasi oleh lembaga perwakilan rakyat ataupun pengadilan'
      ],
      0,
      'Sintesis pemikiran BPUPKI -> UUD 1945 Pasca-Amandemen: semangat kekeluargaan/persatuan bangsa tetap dijaga (bukan individualisme ekstrem atau perang kelas), namun DIIMBANGI jaminan HAM (Bab XA) & checks-and-balances agar tidak menjadi otoritarian!',
      'Pemikiran kekeluargaan Soepomo menekankan persatuan mengatasi ego golongan dan konflik kelas, yang dalam UUD NRI 1945 pasca-amandemen disempurnakan dengan sistem konstitusionalisme dan Bab XA HAM agar kekuasaan negara tidak menindas warga (Opsi A).',
      ''
    ],
    [
      'TWK HOTS - Etika Publik & Keteladanan', 'twk60-integritas', 'SKD-TWK-X6010',
      'Seorang pejabat pembuat komitmen di dinas kesehatan kabupaten menangani pengadaan perangkat pendingin vaksin senilai empat miliar rupiah melalui mekanisme pemilihan penyedia barang secara elektronik. Seminggu sebelum batas akhir pengunggahan dokumen penawaran, ia mengetahui dari sistem registrasi bahwa salah satu komisaris perusahaan peserta lelang merupakan kakak iparnya sendiri, padahal perusahaan itu menawarkan harga paling murah dengan spesifikasi medis sesuai kebutuhan daerah. Pejabat tersebut merasa berada dalam dilema: jika ia mundur, jadwal distribusi vaksin ke puskesmas bisa mundur sepuluh hari untuk penunjukan pejabat pengganti sementara; namun jika ia lanjut tanpa memberi tahu siapa pun, risiko benturan kepentingan mengintai meskipun ia yakin sanggup memberi nilai objektif. Berdasar prinsip integritas ASN dalam UU Nomor 20 Tahun 2023 dan kaidah tata kelola pengadaan bersih, langkah paling tepat adalah...',
      [
        'A. Melanjutkan proses penilaian lelang diam-diam sampai kontrak ditandatangani selama ia membuat surat pernyataan pribadi bermeterai bahwa keputusannya bersifat netral',
        'B. Meminta kakak iparnya tetap ikut lelang tetapi sengaja memberi skor evaluasi administrasi paling rendah agar tidak dicurigai melakukan praktik korupsi kolusi di kantor',
        'C. Mendeklarasikan konflik kepentingan tertulis kepada atasan serta tim pengawas dan mengundurkan diri dari proses penetapan paket lelang tersebut',
        'D. Menghubungi komisaris perusahaan kakak iparnya secara pribadi malam hari guna menyarankan agar perusahaan tersebut menarik penawaran sebelum rapat pembukaan dokumen',
        'E. Langsung memenangkan perusahaan penawar peringkat harga kedua tanpa memeriksa kelayakan spesifikasinya terlebih dahulu agar terbebas dari segala tuduhan nepotisme'
      ],
      2,
      'Conflict of interest (benturan kepentingan) TIDAK cukup dijawab dengan "niat objektif dalam hati" atau sabotase nilai! Langkah wajib: deklarasi tertulis terbuka ke pimpinan/APIP dan menarik diri (recusal)!',
      'Dalam etika publik dan aturan PBJ/UU ASN 20/2023, benturan kepentingan potensial tetap merusak legitimasi dan objektivitas proses meskipun tidak ada suap. Deklarasi tertulis dan pengunduran diri dari paket terkait (recusal) menjaga integritas hukum pengadaan sekaligus mencegah sengketa audit kelak (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Etika Publik & Keteladanan', 'twk60-integritas', 'SKD-TWK-X6011',
      'Jaksa Agung Baharuddin Lopa dan Kapolri Jenderal Hoegeng Iman Santoso dikenal dalam sejarah bangsa karena keteguhan menolak "kompromi kecil" serta keberanian menolak intervensi kolega dekat ketika berhadapan dengan penegakan hukum. Bayangkan situasi serupa terjadi pada seorang kepala subbagian tata usaha masa kini: seorang mantan mentor kariernya yang kini menjabat pejabat eselon atas di pusat menghubungi lewat pesan pribadi meminta agar tanggal pencatatan kedatangan peralatan proyek dimajukan dua hari dari kondisi nyata di berita acara serah terima agar serapan anggaran unit mentornya tercatat seratus persen sebelum tutup buku akhir Desember, meski barang sebenarnya baru tiba lusa di gudang. Sikap ASN yang paling setia meneladani integritas tokoh nasional tersebut adalah...',
      [
        'A. Memenuhi permintaan mantan mentor itu sekali saja berhubung hanya bergeser dua hari kalender dan barang dipastikan segera tiba di gudang tanpa ada yang hilang',
        'B. Menandatangani tanggal sesuai permintaan mentor tetapi menyimpan catatan rekaman percakapan di ponsel pribadi sebagai pembelaan diri apabila kelak ada audit BPK',
        'C. Menolak sopan dengan menjelaskan risiko hukum pemalsuan dokumen negara dan mencatat tanggal serah terima sesuai kondisi nyata kedatangan barang',
        'D. Menyuruh staf pelaksana bawahan yang menandatangani berita acara tanggal mundur tersebut supaya nama Anda sebagai kepala subbagian tidak tercantum dalam berkas',
        'E. Mengosongkan kolom tanggal penandatanganan berita acara serah terima barang dan meminta bagian keuangan mengisinya sendiri setelah dana proyek dicairkan di awal Januari'
      ],
      2,
      'Memajukan/memundurkan tanggal FIKTIF berita acara serah terima (BAST) akhir tahun = memalsukan dokumen keuangan negara (temuan berat BPK & potensi Tipikor)! Teladani Lopa/Hoegeng: tolak santun + catat fakta riil!',
      'Integritas ala Baharuddin Lopa dan Hoegeng menolak segala bentuk kompromi prosedural maupun manipulasi fakta administratif (backdate BAST adalah pelanggaran hukum keuangan negara), meski tekanan datang dari figur dekat atau senior terhormat (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Etika Publik & Keteladanan', 'twk60-integritas', 'SKD-TWK-X6012',
      'Seorang analis anggaran di sebuah dinas daerah menemukan pola mark-up harga satuan pengadaan alat tulis dan perjalanan dinas fiktif terstruktur yang melibatkan beberapa kepala seksi. Setelah menyampaikan temuan awal kepada atasannya namun tidak ditindaklanjuti selama sebulan, ia melaporkan dugaan penyimpangan tersebut secara tertulis lengkap beserta bukti audit melalui saluran pengaduan internal (*whistleblowing system*) inspektorat dan KPK. Tak lama kemudian, identitasnya dicurigai bocor karena dirinya tiba-tiba diusulkan mutasi ke unit arsip terpencil tanpa evaluasi kinerja yang jelas. Mengacu pada prinsip perlindungan pelapor (*whistleblower*) serta pencegahan korupsi sistemik, penilaian dan mekanisme hukum yang semestinya ditegakkan terhadap pelapor beriktikad baik adalah...',
      [
        'A. Pelapor pelanggaran internal wajib dijatuhi hukuman disiplin penurunan pangkat terlebih dahulu karena dianggap melangkahi garis komando pimpinan unitnya di dinas',
        'B. Sistem pengaduan wajib merahasiakan identitas pelapor serta melindunginya dari mutasi balasan atau tekanan karier selama laporan diajukan dengan bukti sah',
        'C. Inspektorat berhak mengumumkan nama lengkap pelapor ke papan pengumuman kantor supaya pegawai lain mengetahui siapa yang berani melaporkan kecurangan anggaran',
        'D. Perlindungan saksi hanya diberikan apabila pelapor bersedia menanggung seluruh biaya pengacara sendiri serta berstatus sebagai penyidik dari kepolisian atau kejaksaan',
        'E. Pelapor hanya dilindungi jika nilai dugaan kerugian keuangan negara melampaui sepuluh miliar rupiah dan telah divonis bersalah oleh pengadilan tingkat banding'
      ],
      1,
      'Prinsip dasar Whistleblowing System (WBS) & UU LPSK: kerahasiaan identitas pelapor wajib dijamin dan negara melindungi pelapor beriktikad baik dari tindakan pembalasan (mutasi sewenang-wenang / intimidasi)!',
      'Efektivitas pemberantasan korupsi sangat bergantung pada keberanian pegawai melaporkan penyimpangan secara sah. Karena itu peraturan pengawasan internal (APIP) dan UU Perlindungan Saksi & Korban menjamin kerahasiaan identitas serta perlindungan hukum/karier pelapor dari tindakan retaliasi (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - Etika Publik & Keteladanan', 'twk60-integritas', 'SKD-TWK-X6013',
      'Dalam pemeriksaan kasus dugaan korupsi di suatu unit pelayanan perizinan terpadu, ditemukan tiga perilaku pejabat yang berbeda sepanjang tahun berjalan: Pejabat pertama diam-diam memiliki perusahaan konsultan lingkungan hidup lalu ikut menandatangani surat izin bagi perusahaan yang sebelumnya menggunakan jasa konsultannya berbayar tinggi; pejabat kedua meminta paksa sejumlah uang dari pemohon izin dengan ancaman berkas tidak akan diproses apabila tidak menyetor; sedangkan pejabat ketiga mengantongi kelebihan sisa uang perjalanan dinas tanpa menyetorkan kembali ke kas negara. Apabila ditinjau berdasar klasifikasi delik tindak pidana korupsi dalam UU Tipikor (Pasal 12 huruf e, huruf i, dan Pasal 3/8/12B), identifikasi unsur hukum yang paling presisi terhadap tindakan pejabat pertama dan pejabat kedua secara berurutan adalah...',
      [
        'A. Pejabat pertama memenuhi unsur benturan kepentingan dalam pemborongan/perizinan (Pasal 12 huruf i); pejabat kedua memenuhi unsur pemerasan jabatan (Pasal 12 huruf e)',
        'B. Kedua pejabat tersebut seluruhnya hanya dikenai pelanggaran kode etik ringan ASN karena belum ada kerugian keuangan negara yang dihitung langsung oleh akuntan publik',
        'C. Pejabat pertama dikategorikan gratifikasi legal selama biaya konsultannya dikenai pajak penghasilan; pejabat kedua merupakan pungutan jasa layanan resmi percepatan',
        'D. Pejabat pertama adalah tindak pidana pencucian uang pasif; sedangkan pejabat kedua merupakan sengketa perdata biasa antara petugas layanan dengan pihak swasta',
        'E. Keduanya dibebaskan dari segala ancaman pidana UU Tipikor apabila segera mengembalikan uang yang diterima dalam jangka waktu tiga puluh hari kerja kepada atasan'
      ],
      0,
      'Pilah delik tipikor: (1) Pejabat ikut serta dalam pemborongan/pengadaan/perizinan yang sedang diawasinya = Benturan Kepentingan Ps 12i; (2) Memaksa bayar dengan ancaman hambatan layanan = Pemerasan dlm jabatan Ps 12e!',
      'Pasal 12 huruf i UU Tipikor melarang pegawai negeri/penyelenggara negara langsung maupun tidak langsung turut serta dalam pemborongan, pengadaan, atau persewaan yang ditugaskan kepadanya untuk mengurus/mengawasi. Sementara pemaksaan pembayaran dengan ancaman kewenangan jabatan merupakan delik pemerasan Pasal 12 huruf e (Opsi A).',
      ''
    ],
    [
      'TWK HOTS - Geopolitik, Hilirisasi & Soft Power', 'twk60-bela-siber', 'SKD-TWK-X6014',
      'Indonesia merupakan negara kepulauan tropis dengan keanekaragaman sumber pangan lokal seperti sagu, sorgum, ubi kayu, dan ikan tangkap berkelanjutan, namun konsumsi pangan pokok nasional selama puluhan tahun bertumpu sangat tinggi pada satu jenis komoditas serealia dan gandum impor. Ketika krisis iklim global serta gangguan jalur perdagangan Laut Hitam memicu negara eksportir membatasi ekspor pangan mereka, biaya impor melonjak tajam dan memengaruhi stabilitas harga pangan di berbagai wilayah Indonesia. Apabila pemerintah daerah menggerakkan riset pangan lokal, kemitraan koperasi petani, serta pengenalan menu olahan pangan lokal berstandar gizi di institusi publik, bagaimana keterkaitan kebijakan ini dengan semangat Bela Negara dalam UU Nomor 23 Tahun 2019 (PSDN)?',
      [
        'A. Ketahanan pangan bukan ranah bela negara karena UU PSDN hanya mengakui pelatihan dasar baris-berbaris bersenjata di barak militer sebagai komponen pertahanan negara',
        'B. Diversifikasi pangan lokal melemahkan ekonomi nasional karena menghambat masuknya komoditas gandum impor yang harganya jauh lebih stabil pada saat krisis geopolitik',
        'C. Langkah tersebut mewujudkan pengabdian sesuai profesi yang memperkuat kemandirian pangan serta menurunkan kerentanan bangsa terhadap krisis pasokan global',
        'D. Program kemandirian pangan lokal hanya perlu dijalankan oleh provinsi kepulauan di wilayah Indonesia timur tanpa keterlibatan pemerintah provinsi lain di Jawa dan Sumatra',
        'E. Masyarakat sipil dilarang berpartisipasi menanam sumber pangan alternatif lokal tanpa memperoleh izin penugasan operasi militer terlebih dahulu dari Kementerian Pertahanan'
      ],
      2,
      'Bela Negara Nirmiliter = pengabdian sesuai profesi/peran warga untuk menghadapi ancaman nonfisik (krisis pangan, energi, ekonomi, siber) agar ketahanan & kemandirian bangsa kokoh!',
      'Ancaman krisis pangan adalah ancaman nirmiliter berdimensi ekonomi dan sosial. Menggerakkan riset, produksi, dan konsumsi diversifikasi pangan lokal memperkokoh kemandirian bangsa serta mengurangi ketergantungan impor sebagai bagian integral Bela Negara sesuai profesi (UU 23/2019) (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - Geopolitik, Hilirisasi & Soft Power', 'twk60-bela-siber', 'SKD-TWK-X6015',
      'Pada dini hari menjelang pembukaan pendaftaran layanan bantuan sosial terpadu nasional, sistem pusat data dinas kependudukan mengalami serangan perangkat lunak pemeras (*ransomware*) yang mengenkripsi jutaan berkas sementara akun media sosial tidak resmi mulai menyebarkan kabar bohong bahwa seluruh rekening bank warga telah dikuras habis oleh pemerintah. Akibatnya, masyarakat panik berbondong-bondong mendatangi kantor layanan fisik maupun menarik dana serentak di mesin anjungan tunai. Berdasarkan kerangka perlindungan Infrastruktur Informasi Vital (IIV) dan kesadaran Bela Negara di bidang ketahanan siber nasional, tindakan terpadu yang paling tepat dilakukan aparatur negara adalah...',
      [
        'A. Segera membayar uang tebusan anonim kepada pelaku peretas secara diam-diam sebelum diketahui media massa agar data dapat langsung dibuka pada pagi harinya',
        'B. Mengisolasi sistem terdampak, memulihkan cadangan aman bersama tim CSIRT/BSSN, serta merilis informasi faktual untuk meredam kepanikan publik',
        'C. Mengumumkan penghapusan permanen seluruh layanan digital instansi pemerintah selamanya dan mewajibkan pendaftaran manual memakai formulir kertas di seluruh desa',
        'D. Menutup akses seluruh kantor pelayanan tanpa penjelasan apa pun selama tujuh hari kerja sembari menunggu laporan warga yang datanya terbukti hilang di ruang publik',
        'E. Menyalahkan staf pengelola jaringan pemula secara terbuka di hadapan pers lokal supaya masyarakat memahami bahwa gangguan tersebut akibat kelalaian satu pegawai'
      ],
      1,
      'Penanganan krisis siber IIV & Bela Negara digital: JANGAN bayar tebusan ransomware (mendorong pemerasan ulang!), lakukan isolasi + restore backup resmi bersama BSSN/CSIRT + komunikasi krisis transparan!',
      'Dalam tata kelola keamanan siber nasional (Perpres 82/2022 tentang Perlindungan IIV & UU PDP), respons darurat mencakup isolasi sistem, investigasi serta pemulihan berbasis cadangan bersama CSIRT/BSSN, dan komunikasi publik jujur untuk mematahkan hoaks sekaligus mencegah kepanikan massal (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - Geopolitik, Hilirisasi & Soft Power', 'twk60-bela-siber', 'SKD-TWK-X6016',
      'Sebuah kapal riset berbendera negara asing memasuki wilayah Zona Ekonomi Eksklusif (ZEE) Indonesia di sebelah utara Kepulauan Natuna tanpa mengaktifkan sistem identifikasi otomatis dan melakukan pemetaan dasar laut sembari dikawal kapal penjaga pantai berbadan besar yang mencoba memancing kapal patroli Indonesia menembak lebih dahulu. Situasi zona abu-abu (*grey-zone tactics*) ini menuntut kecermatan strategis: jika bertindak pasif, hak berdaulat atas sumber daya maritim terancam; namun jika melepaskan tembakan pertama tanpa prosedur bertahap, insiden berisiko eskalasi konflik bersenjata terbuka yang merugikan stabilitas kawasan ASEAN. Langkah strategis paling selaras dengan hukum laut UNCLOS 1982, Wawasan Nusantara, dan politik luar negeri bebas aktif Indonesia adalah...',
      [
        'A. Langsung melepaskan tembakan meriam peringatan jarak dekat sejak menit pertama guna menunjukkan kekuatan tempur maritim Indonesia kepada seluruh negara tetangga',
        'B. Menolak mencatat keberadaan kapal asing itu sebagai pelanggaran hukum laut karena Zona Ekonomi Eksklusif dianggap sama sekali bebas untuk survei militer negara lain',
        'C. Menegakkan hak berdaulat lewat pengawalan tegas terukur sesuai UNCLOS 1982 disertai penguatan diplomasi kawasan dan dokumentasi nota protes resmi',
        'D. Menyerahkan hak pengelolaan eksplorasi sumber daya bawah laut kawasan perbatasan utara sepenuhnya kepada konsorsium negara adidaya supaya muncul perlindungan militer',
        'E. Menghentikan sementara seluruh patroli Bakamla dan TNI AL di perairan Natuna Utara selama satu tahun penuh agar ketegangan diplomatik tidak diberitakan media asing'
      ],
      2,
      'ZEE Indonesia (200 mil) memberi HAK BERDAULAT sumber daya alam (UNCLOS 1982)! Tangkal taktik grey-zone dengan hadir tegas di laut (shadowing/penghalauan terukur tanpa terpancing tembak duluan) + diplomasi hukum aktif!',
      'Indonesia konsisten menegakkan hak berdaulat di ZEE sesuai UNCLOS 1982 melalui patroli terukur Bakamla/TNI AL (mencegah provokasi bersenjata) dibarengi jalur diplomatik nota protes resmi dan tata kelola ASEAN tanpa tunduk pada paksaan blok mana pun (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - EYD V & Penalaran Wacana', 'twk60-eydv-wacana', 'SKD-TWK-X6017',
      'Cermatilah rancangan paragraf naskah berita kebijakan publik berikut sebelum dicetak massal:\n"(1) Kementerian telah mensosialisasikan kebijakan satu data guna mengintegrasikan layanan administrasi antarkementerian di tingkat pusat maupun daerah. (2) Namun demikian, keterbatasan akses jaringan di kawasan kepulauan masih memengaruhi kecepatan verifikasi berkas pemohon pada jam-jam sibuk pagi hari. (3) Petugas di tiap-tiap pos pelayanan diimbau mengecek ulang data satu per satu agar tidak ada hak warga yang terlewat. (4) Penyesuaian aturan tersebut ditujukan bagi peningkatan kesejahteraan masyarakat di mana pun mereka berdomisili."\n(Catatan: fokus analisis pada kebakuan kata bentukan, peluluhan konsonan, bentuk terikat, konjungsi antarkalimat, dan partikel sesuai KBBI dan EYD Edisi V). Penilaian ketepatan berbahasa yang PALING AKURAT terhadap keempat kalimat di atas adalah...',
      [
        'A. Seluruh empat kalimat telah sempurna sesuai EYD Edisi V dan KBBI karena "mensosialisasikan" serta "Namun demikian" merupakan bentuk baku kalimat resmi pemerintahan',
        'B. Kalimat (1) & (2) tidak baku pada "mensosialisasikan" (wajib "menyosialisasikan") dan konjungsi "Namun demikian" (cukup "Namun," atau "Meskipun demikian,")',
        'C. Kalimat (3) & (4) salah eja karena "diimbau" harus dipisah menjadi "di himbau", sedangkan partikel "mana pun" seharusnya digabung menjadi bentuk baku "manapun"',
        'D. Kata "antarkementerian" pada kalimat (1) wajib ditulis terpisah memakai tanda spasi ("antar kementerian"), sementara "memengaruhi" harus ditulis "mempengaruhi"',
        'E. Bentuk pengulangan kata bilangan "satu per satu" di kalimat (3) dilarang dalam EYD Edisi V sehingga wajib diubah menjadi kata gabung serangkai "satupersatu"'
      ],
      1,
      'Cek aturan KPST & konjungsi EYD V: meN- + sosialisasi (kata dasar berawal s + vokal o) LULUH -> menyosialisasikan (memengaruhi juga luluh!); konjungsi baku "Namun," atau "Meskipun demikian,", BUKAN gabungan rancu "Namun demikian"!',
      'Berdasarkan KBBI & EYD V: (1) meN- + sosialisasi luluh menjadi "menyosialisasikan" (s diikuti huruf vokal tunggal, sedang "memengaruhi" pada kalimat 2 sudah luluh benar); (2) "Namun demikian" rancu—pakai "Namun," atau "Meskipun demikian,". Sementara "antarkementerian" (serangkai), "satu per satu" (pisah), dan "di mana pun" (pisah) pada kalimat lain sudah benar (Opsi B).',
      ''
    ],
    [
      'TWK HOTS - EYD V & Penalaran Wacana', 'twk60-eydv-wacana', 'SKD-TWK-X6018',
      'Bacalah draf paragraf kata pengantar laporan audit berikut dengan teliti!\n"(1) Berdasarkan hasil verifikasi lapangan menunjukkan bahwa tingkat kepatuhan pelaporan aset barang milik negara mengalami peningkatan yang cukup signifikan selama dua semester terakhir. (2) Peningkatan tersebut tidak terlepas baik dari pendampingan teknis rutin inspektorat maupun kesadaran para bendahara barang di setiap satuan kerja daerah. (3) Selain mencatat aset tetap gedung, petugas juga menginventarisasi, menandai, dan melakukan penghapusan barang rusak berat sesuai ketentuan. (4) Oleh karena itu, laporan ringkas ini diharapkan mampu menjadi acuan perbaikan tata kelola aset di masa mendatang."\nApabila teks tersebut hendak disunting agar memenuhi seluruh kaidah kalimat efektif (kejelasan subjek-predikat, korelasi konjungsi berpasangan, dan kesejajaran bentuk kata), kalimat nomor berapakah yang masih cacat beserta perbaikan tepatnya?',
      [
        'A. Kalimat (4) tidak efektif karena frasa "Oleh karena itu" dilarang ditempatkan di awal kalimat penutup sehingga wajib dihapus serta diganti dengan kata hubung "Sedangkan"',
        'B. Kalimat (2) melanggar kesejajaran konjungsi korelatif karena pasangan "tidak ... maupun" keliru dipakai bersamaan sehingga harus diubah menjadi pasangan "bukan ... melainkan"',
        'C. Kalimat (1) kehilangan subjek akibat kata "Berdasarkan" di awal dan kalimat (3) kurang sejajar pada "melakukan penghapusan" (sebaiknya "menghapus")',
        'D. Kalimat (1) sudah sangat efektif dengan pola lengkap, sedangkan kalimat (2) keliru karena kata "para bendahara" tidak boleh diikuti kata keterangan "setiap satuan kerja"',
        'E. Kalimat (3) merupakan kalimat terbaik dalam teks karena menggabungkan verba aktif "menginventarisasi" bersama frasa nominal "melakukan penghapusan" secara sangat bervariasi'
      ],
      2,
      'Cek 2 cacat klasik kalimat efektif sekaligus: (1) Kata depan "Berdasarkan/Menurut/Bagi" di awal membuat Subjek jadi Keterangan ("Berdasarkan hasil..." -> hapus "Berdasarkan" atau "menunjukkan"); (2) Kesejajaran meN-: "menginventarisasi, menandai, dan MENGHAPUS" (bukan "melakukan penghapusan")!',
      'Kalimat (1) kehilangan subjek karena didahului preposisi "Berdasarkan" sebelum predikat "menunjukkan" (hapus "Berdasarkan" atau "menunjukkan bahwa"). Kalimat (3) melanggar paralelisme bentuk kata: berderet verba transitif berawalan meN- ("menginventarisasi, menandai, dan menghapus", bukan "melakukan penghapusan"). Kalimat (2) memakai korelatif "baik... maupun..." secara tepat (Opsi C).',
      ''
    ],
    [
      'TWK HOTS - EYD V & Penalaran Wacana', 'twk60-eydv-wacana', 'SKD-TWK-X6019',
      'Cermatilah dua paragraf analisis transformasi birokrasi berikut dengan saksama!\n"Banyak instansi publik berlomba-lomba meluncurkan puluhan aplikasi pelayanan masyarakat untuk mengejar target pelaporan indeks digitalisasi tahunan. Sayangnya, aplikasi-aplikasi baru itu kerap dibangun di atas sistem pangkalan data terpisah per unit sehingga warga harus berulang kali mengunggah salinan kartu identitas, mengisi formulir berulang dengan data sama, dan mencatat puluhan kata sandi berbeda hanya demi mengurus satu rantai layanan administrasi. Fenomena silo digital semacam ini justru memindahkan kerumitan meja loket kertas ke layar ponsel tanpa meringankan beban warga.\nDi sisi lain, pemangkasan aplikasi menjadi satu portal layanan terintegrasi saja tidak serta-merta menyelesaikan masalah bila ketimpangan literasi dan ketersediaan jaringan di pulau terluar diabaikan. Pengalaman beberapa daerah kepulauan membuktikan bahwa pendampingan tatap muka di balai desa serta sinkronisasi sistem luring (*offline sync*) sama pentingnya dengan kecepatan peladen pusat. Tanpa memadukan integrasi data antarsektor dengan desain inklusif bagi warga non-digital, modernisasi layanan berisiko memperlebar jurang ketidakadilan akses publik."\nSimpulan paling komprehensif serta akurat yang mencakup gagasan kedua paragraf wacana tersebut adalah...',
      [
        'A. Seluruh program digitalisasi layanan pemerintah di tingkat pusat maupun daerah sebaiknya dihentikan sementara waktu hingga seratus persen desa memasang jaringan serat optik',
        'B. Penyebab utama kegagalan warga kepulauan mengakses portal pemerintah hanyalah kebiasaan masyarakat menyimpan terlalu banyak kata sandi aplikasi di ponsel masing-masing',
        'C. Pemangkasan jumlah aplikasi layanan menjadi satu portal terpusat terbukti langsung meniadakan kebutuhan kantor pelayanan tatap muka maupun petugas pendamping di balai desa',
        'D. Pembangunan puluhan aplikasi secara terpisah justru selalu jauh lebih menguntungkan warga perkotaan karena mereka tidak pernah mengalami kendala pengisian formulir berulang',
        'E. Transformasi layanan publik menuntut integrasi pangkalan data lintas unit sekaligus pendekatan inklusif luring-pendampingan agar keadilan akses terjaga'
      ],
      4,
      'Wacana 2 paragraf: Paragraf 1 (Kritik silo/terpisah -> butuh integrasi data) + Paragraf 2 (Jangan lupakan kesenjangan akses/literasi daerah 3T -> butuh desain inklusif & luring/pendamping)! Simpulan wajib merangkum KEDUANYA!',
      'Paragraf 1 mengkritik proliferasi aplikasi terpisah (*silo*) yang menuntut integrasi data lintas unit; Paragraf 2 mengingatkan portal terintegrasi tetap butuh pendampingan serta sinkronisasi luring di daerah 3T agar inklusif. Opsi E merangkum keseluruhan tesis dua paragraf tanpa menggeneralisasi secara keliru (seperti opsi A–D).',
      ''
    ],
    [
      'TWK HOTS - EYD V & Penalaran Wacana', 'twk60-eydv-wacana', 'SKD-TWK-X6020',
      'Seorang editor naskah resmi instansi memeriksa empat kutipan kalimat berikut yang disusun untuk buku laporan kinerja tahunan:\n(1) Kepala Badan Kepegawaian Negara, Dr. Andi Kusuma, S.H., M.Si., menyerahkan piagam penghargaan kepada Pemerintah Kabupaten Banyumas.\n(2) Penyelenggaraan layanan pengaduan elektronik diatur dalam *Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara* serta peraturan pelaksanaannya.\n(3) Para perajin garam Madura dari kabupaten pesisir menyeberangi Selat Madura untuk menghadiri pameran produk lokal di Surabaya.\n(4) Petugas keamanan siber diminta mem-*backup* seluruh log akses peladen sekaligus mengunggah laporannya sebelum pukul 17.00 WIB.\n(Catatan: kata yang diapit tanda *...* dicetak miring). Berdasarkan kaidah EYD Edisi V terbaru tentang huruf kapital, huruf miring, penulisan gelar, serta imbuhan kata asing, pasangan kalimat manakah yang penulisan EJAANNYA SUDAH BENAR SELURUHNYA?',
      [
        'A. Kalimat (1) dan kalimat (2) karena nama lengkap undang-undang dalam naskah resmi wajib selalu dicetak miring beserta seluruh angka tahun pengesahannya',
        'B. Kalimat (2) dan kalimat (3) karena kata "garam" ditulis huruf kecil, sedangkan kata "Madura" pada "garam Madura" tetap kapital sebagai asal khas jenis',
        'C. Kalimat (1) dan kalimat (4) karena penulisan gelar, lembaga, unsur jenis non-geografis, serta pemisahan awalan dan kata asing yang belum diserap tepat',
        'D. Kalimat (3) dan kalimat (4) karena "garam Madura" merujuk nama khas daerah penghasil garam bermutu tinggi sehingga huruf M wajib ditulis kapital seluruhnya',
        'E. Hanya kalimat (4) yang tepat sedangkan kalimat (1) keliru karena tanda koma setelah singkatan gelar akademik di belakang nama tidak boleh diletakkan sebelum predikat'
      ],
      2,
      'Cek 4 kunci EYD V: (1) Gelar + koma penutup sblm predikat BENAR; (2) Judul UU/peraturan ditulis TEGAK (bukan miring!); (3) "garam madura" = jenis/varietas -> "madura" huruf KECIL, tapi "Selat Madura" kapital; (4) "mem-*backup*" (imbuhan Indo + kata asing utuh pakai tanda hubung + kata asingnya dimiringkan)!',
      'Evaluasi tiap kalimat menurut EYD V: Kalimat (1) benar (nama instansi resmi & kabupaten berunsur geografis kapital, koma menutup aposisi gelar sebelum predikat "menyerahkan"). Kalimat (2) salah karena judul Undang-Undang dicetak tegak (bukan miring). Kalimat (3) salah karena "garam madura" menunjukkan jenis (madura ditulis kecil), berbeda dari geografi "Selat Madura". Kalimat (4) benar karena penggabungan imbuhan Indonesia dengan kata asing utuh memakai tanda hubung dan kata asing dicetak miring ("mem-*backup*"). Jadi (1) dan (4) benar (Opsi C).',
      ''
    ]
  ];

  const BG = '<rect width="100%" height="100%" rx="8" fill="#ffffff"/>';
  const wrapSvg = (vb, w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${BG}${body}</svg>`;
  const optSvg = body => 'IMG:' + `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="76" height="76"><rect x="1" y="1" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.5"/>${body}</svg>`;

  const mGrid = cells => wrapSvg('0 0 230 230', 230, 230,
    '<g transform="translate(10,10)">'
    + '<rect x="0" y="0" width="210" height="210" fill="#fff" stroke="#1e293b" stroke-width="2"/>'
    + '<line x1="70" y1="0" x2="70" y2="210" stroke="#334155" stroke-width="1.6"/>'
    + '<line x1="140" y1="0" x2="140" y2="210" stroke="#334155" stroke-width="1.6"/>'
    + '<line x1="0" y1="70" x2="210" y2="70" stroke="#334155" stroke-width="1.6"/>'
    + '<line x1="0" y1="140" x2="210" y2="140" stroke="#334155" stroke-width="1.6"/>'
    + cells.map((c, idx) => {
      const col = idx % 3, row = Math.floor(idx / 3);
      return `<g transform="translate(${col * 70},${row * 70})">${c === '?' ? '<text x="35" y="45" text-anchor="middle" fill="#dc2626" font-size="30" font-weight="bold">?</text>' : c}</g>`;
    }).join('')
    + '</g>'
  );

  // --- SVG Builder X6017: Matriks 3x3 Logika XOR (hapus segmen sama, tampilkan beda) ---
  const SEG = {
    T: '<line x1="16" y1="16" x2="54" y2="16" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
    B: '<line x1="16" y1="54" x2="54" y2="54" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
    L: '<line x1="16" y1="16" x2="16" y2="54" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
    R: '<line x1="54" y1="16" x2="54" y2="54" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
    D1: '<line x1="16" y1="16" x2="54" y2="54" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>',
    D2: '<line x1="54" y1="16" x2="16" y2="54" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>',
    C: '<circle cx="35" cy="35" r="4.5" fill="#dc2626"/>'
  };
  const xorCell = keys => keys.map(k => SEG[k]).join('');
  const SVG_X6017 = mGrid([
    xorCell(['T', 'L', 'D1', 'C']), xorCell(['T', 'B', 'D1']), xorCell(['L', 'B', 'C']),
    xorCell(['R', 'B', 'D2', 'C']), xorCell(['L', 'R', 'D2', 'C']), xorCell(['B', 'L']),
    xorCell(['T', 'R', 'D1', 'D2']), xorCell(['T', 'L', 'D2', 'C']), '?'
  ]);
  const OPT_X6017 = [
    'A. ' + optSvg(xorCell(['R', 'L', 'D1'])),            // lupa C
    'B. ' + optSvg(xorCell(['T', 'R', 'L', 'D1', 'C'])),  // lupa coret T
    'C. ' + optSvg(xorCell(['R', 'L', 'D1', 'C'])),       // BENAR: R, L, D1, C!
    'D. ' + optSvg(xorCell(['R', 'L', 'D2', 'C'])),       // diagonal terbalik D2 bukan D1
    'E. ' + optSvg(xorCell(['R', 'D1', 'C']))             // hilang L
  ];

  // --- SVG Builder X6018: Matriks Dual-Transformasi (Titik Hitam CW + Cincin Biru CCW + Garis Kuning) ---
  const QUAD = { TL: [22, 22], TR: [48, 22], BR: [48, 48], BL: [22, 48] };
  const dualCell = (blk, blu, bars) => {
    const [bx, by] = QUAD[blk], [rx, ry] = QUAD[blu];
    const gridLines = '<line x1="35" y1="10" x2="35" y2="60" stroke="#e2e8f0" stroke-width="1"/><line x1="10" y1="35" x2="60" y2="35" stroke="#e2e8f0" stroke-width="1"/>';
    const ticks = Array.from({ length: bars }, (_, i) => `<line x1="${5 + i * 5}" y1="6" x2="${5 + i * 5}" y2="12" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>`).join('');
    return gridLines
      + `<circle cx="${rx}" cy="${ry}" r="8.5" fill="none" stroke="#0284c7" stroke-width="2.5"/>`
      + `<circle cx="${bx}" cy="${by}" r="4.5" fill="#0f172a"/>`
      + ticks;
  };
  const SVG_X6018 = mGrid([
    dualCell('TL', 'BR', 1), dualCell('TR', 'TR', 2), dualCell('BR', 'TL', 3),
    dualCell('TR', 'BL', 2), dualCell('BR', 'BR', 3), dualCell('BL', 'TR', 1),
    dualCell('BR', 'TL', 3), dualCell('BL', 'BL', 1), '?'
  ]);
  const OPT_X6018 = [
    'A. ' + optSvg(dualCell('TL', 'BR', 2)), // BENAR! Hitam=TL (CW dari BL), Biru=BR (CCW dari BL), Garis=2!
    'B. ' + optSvg(dualCell('BR', 'TL', 2)), // Hitam dan Biru tertukar
    'C. ' + optSvg(dualCell('TL', 'BR', 3)), // Jumlah garis 3 (seharusnya 2)
    'D. ' + optSvg(dualCell('TR', 'BR', 2)), // Hitam salah kuadran (TR bukan TL)
    'E. ' + optSvg(dualCell('TL', 'BL', 2))  // Biru tetap di BL bukan BR
  ];

  // --- SVG Builder X6019: Jaring-Jaring Kubus Berarah Panah + 5 Opsi Kubus 3D Isometrik ---
  const netSq = (cx, cy, inner) => `<g transform="translate(${cx},${cy})"><rect x="0" y="0" width="46" height="46" fill="#fff" stroke="#334155" stroke-width="1.8"/>${inner}</g>`;
  const arr2d = (deg, col) => `<g transform="translate(23,23) rotate(${deg})"><line x1="0" y1="12" x2="0" y2="-10" stroke="${col}" stroke-width="3" stroke-linecap="round"/><polygon points="0,-15 -5,-7 5,-7" fill="${col}"/></g>`;
  const SVG_X6019 = wrapSvg('0 0 280 170', 280, 170,
    '<g transform="translate(48,16)">'
    + netSq(46, 0, arr2d(90, '#dc2626'))   // TOP: panah merah mengarah KANAN (ke tepi sisi RIGHT)
    + netSq(0, 46, '<polygon points="23,11 35,23 23,35 11,23" fill="#7c3aed"/>') // LEFT: wajik ungu
    + netSq(46, 46, arr2d(0, '#0f172a'))   // FRONT: panah hitam mengarah ATAS (ke sisi TOP)
    + netSq(92, 46, arr2d(180, '#059669')) // RIGHT: panah hijau mengarah BAWAH (menjauhi sisi TOP, menuju BOTTOM)
    + netSq(138, 46, '<circle cx="23" cy="23" r="9" fill="#0284c7"/>') // BACK: lingkaran biru
    + netSq(46, 92, '<polygon points="23,11 33,34 13,34" fill="#d97706"/>') // BOTTOM: segitiga emas
    + '</g><text x="140" y="164" text-anchor="middle" fill="#475569" font-size="9.5">Dilipat agar gambar menghadap keluar kubus</text>'
  );
  // Kubus Isometrik: Atas=(35,8)-(57,21)-(35,34)-(13,21), Depan=(13,21)-(35,34)-(35,60)-(13,47), Kanan=(35,34)-(57,21)-(57,47)-(35,60)
  // Proyeksi panah 2D tepat sepanjang sumbu tiap bidang isometrik:
  const cubeIso = (topInner, frontInner, rightInner) =>
    '<polygon points="35,8 57,21 35,34 13,21" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>'
    + '<polygon points="13,21 35,34 35,60 13,47" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>'
    + '<polygon points="35,34 57,21 57,47 35,60" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.6"/>'
    + topInner + frontInner + rightInner;
  const isoLine = (x1, y1, x2, y2, px1, py1, px2, py2, col) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/><polygon points="${x2},${y2} ${px1},${py1} ${px2},${py2}" fill="${col}"/>`;
  // Pada TOP center=(35,21): menuju tepi RIGHT (bawah-kanan bidang TOP, sejajar (35,34)-(57,21)): vektor arah (+8, +4.6), titik pusat (35,21):
  const TOP_TO_RIGHT = isoLine(29, 17, 42, 25, 39, 20, 36, 26, '#dc2626');
  const TOP_AWAY_RIGHT = isoLine(42, 25, 29, 17, 32, 22, 35, 16, '#dc2626'); // terbalik ke kiri-belakang!
  // Pada FRONT center=(24,40): menuju TOP (+up = (24,31)):
  const FRONT_UP = isoLine(24, 48, 24, 32, 20, 37, 28, 37, '#0f172a');
  const FRONT_DOWN = isoLine(24, 32, 24, 48, 20, 43, 28, 43, '#0f172a'); // terbalik ke BOTTOM!
  // Pada RIGHT center=(46,40): menjauhi TOP -> menunjuk BAWAH (ke (46,49)):
  const RIGHT_DOWN = isoLine(46, 32, 46, 48, 42, 43, 50, 43, '#059669');
  const RIGHT_UP = isoLine(46, 48, 46, 32, 42, 37, 50, 37, '#059669'); // terbalik ke TOP!
  const RIGHT_DIA = '<polygon points="46,33 53,40 46,47 39,40" fill="#7c3aed"/>'; // wajik salah sisi
  const OPT_X6019 = [
    'A. ' + optSvg(cubeIso(TOP_AWAY_RIGHT, FRONT_UP, RIGHT_DOWN)),   // Panah merah TOP terbalik arah
    'B. ' + optSvg(cubeIso(TOP_TO_RIGHT, FRONT_DOWN, RIGHT_DOWN)),   // Panah hitam FRONT terbalik
    'C. ' + optSvg(cubeIso(TOP_TO_RIGHT, FRONT_UP, RIGHT_UP)),       // Panah hijau RIGHT terbalik ke atas
    'D. ' + optSvg(cubeIso(TOP_TO_RIGHT, FRONT_UP, RIGHT_DOWN)),     // BENAR! Ketiga panah tepat 3D!
    'E. ' + optSvg(cubeIso(TOP_TO_RIGHT, FRONT_UP, RIGHT_DIA))       // Wajik (LEFT) tidak bisa di kanan FRONT
  ];

  // --- SVG Builder X6020: Serial 3 Fitur (-45° CCW Jarum + Titik Merah +1,+2,+3,+4 CW + Bentuk Pusat Siklus 3) ---
  const OCT = [[35, 9], [53, 17], [61, 35], [53, 53], [35, 61], [17, 53], [9, 35], [17, 17]];
  const centerShape = (type) => {
    if (type === 3) return '<polygon points="35,28 42,41 28,41" fill="none" stroke="#0284c7" stroke-width="2"/>';
    if (type === 4) return '<rect x="29" y="29" width="12" height="12" fill="none" stroke="#0284c7" stroke-width="2"/>';
    return '<polygon points="35,27 42,32 39,41 31,41 28,32" fill="none" stroke="#0284c7" stroke-width="2"/>';
  };
  const sCell = (deg, dotIdx, shpType) => {
    const [dx, dy] = OCT[dotIdx % 8];
    const arm = `<g transform="translate(35,35) rotate(${deg})"><line x1="0" y1="0" x2="0" y2="-19" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><polygon points="0,-24 -4.5,-17 4.5,-17" fill="#0f172a"/></g>`;
    return centerShape(shpType) + arm + `<circle cx="${dx}" cy="${dy}" r="4.2" fill="#dc2626"/>`;
  };
  const sG = (inner, dx, dy) => `<g transform="translate(${dx},${dy})">${inner}</g>`;
  const SVG_X6020 = wrapSvg('0 0 380 86', 380, 86,
    `<rect x="6" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.4"/>${sG(sCell(0, 0, 3), 5, 7)}`
    + `<text x="80" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="86" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.4"/>${sG(sCell(315, 1, 4), 85, 7)}`
    + `<text x="160" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="166" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.4"/>${sG(sCell(270, 3, 5), 165, 7)}`
    + `<text x="240" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="246" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.4"/>${sG(sCell(225, 6, 3), 245, 7)}`
    + `<text x="320" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="326" y="8" width="48" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
    + `<text x="350" y="49" text-anchor="middle" fill="#b45309" font-size="22" font-weight="bold">?</text>`
  );
  // Step 5: deg = 180 (bawah), dotIdx = (6 + 4) % 8 = 2 (tengah-kanan), shape = 4 (persegi)!
  const OPT_X6020 = [
    'A. ' + optSvg(sCell(180, 6, 4)), // titik merah tidak maju (+0)
    'B. ' + optSvg(sCell(180, 2, 4)), // BENAR! Panah BAWAH (180°), titik di tengah-kanan (2), bentuk Persegi (4)!
    'C. ' + optSvg(sCell(180, 2, 5)), // bentuk segilima bukan persegi
    'D. ' + optSvg(sCell(135, 2, 4)), // panah salah rotasi (+45 CW atau kurang putar)
    'E. ' + optSvg(sCell(180, 1, 4))  // titik merah (+3 bukan +4 -> posisi 1 bukan 2)
  ];

  /* ==================== 20 TIU HOTS PENALARAN TINGKAT TINGGI REAL-BKN ==================== */
  const TIU_V60 = [
    // --- 6 Penalaran Analitis Multi-Syarat (460-610 chars) ---
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6001',
      'Inspektorat menjadwalkan audit keuangan pada enam dinas daerah: K, L, M, N, O, dan P secara berurutan mulai hari Senin hingga Sabtu (satu dinas setiap hari tanpa libur). Ketentuan jadwal adalah sebagai berikut: (1) Audit Dinas K dilaksanakan tepat dua hari sebelum Dinas M; (2) Dinas N diaudit lebih awal daripada Dinas L, dan L tidak diaudit pada hari Sabtu; (3) Dinas O dilaksanakan tepat satu hari setelah Dinas P, namun O tidak boleh berurutan sebelum maupun sesudah hari audit Dinas K. Jika Dinas N dipastikan diaudit pada hari Senin, maka Dinas K, L, dan P secara berurutan diaudit pada hari...',
      [
        'A. Selasa, Rabu, dan Jumat',
        'B. Rabu, Selasa, dan Jumat',
        'C. Selasa, Jumat, dan Rabu',
        'D. Kamis, Rabu, dan Selasa',
        'E. Selasa, Rabu, dan Kamis'
      ],
      0,
      'Senin=N. Uji posisi K (M = K+2): jika K=Rabu -> M=Jumat, sisa {Sel,Kam,Sab} tak punya pasangan berurutan (P,O)! Jika K=Kamis -> M=Sabtu, (P,O)=(Sel,Rab) membuat O menempel K (SALAH)! Wajib K=Selasa -> M=Kamis -> (P,O)=(Jumat,Sabtu) -> L=Rabu!',
      'Diketahui N = Senin. Karena M = K + 2, kemungkinan K hanya Selasa (M=Kamis), Rabu (M=Jumat), atau Kamis (M=Sabtu). Jika K=Rabu (sisa hari Sel, Kam, Sab), tidak ada hari berurutan untuk P-O. Jika K=Kamis (M=Sabtu), pasangan P-O harus Sel-Rab sehingga O menempel dengan K (melanggar syarat 3). Maka K wajib Selasa, M Kamis, P Jumat, O Sabtu, dan L Rabu. Urutan K, L, P = Selasa, Rabu, Jumat (Opsi A).',
      ''
    ],
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6002',
      'Delapan pimpinan unit kerja (A, B, C, D, E, F, G, dan H) duduk mengelilingi meja rapat bundar dengan kursi bernomor 1 hingga 8 berurutan searah jarum jam: (1) A menempati kursi nomor 1 dan duduk berhadapan tepat dengan E; (2) B dan F duduk saling berhadapan, dan tidak satu pun di antara keduanya bersebelahan dengan A ataupun E; (3) G duduk tepat di antara B dan E, sedangkan C duduk tepat di antara A dan F; (4) D tidak bersebelahan dengan B; (5) H menempati kursi dua posisi searah jarum jam dari kursi G. Siapakah yang menempati kursi nomor 3 dan kursi nomor 8 secara berurutan?',
      [
        'A. B pada kursi 3 dan H pada kursi 8',
        'B. F pada kursi 3 dan H pada kursi 8',
        'C. C pada kursi 3 dan D pada kursi 8',
        'D. F pada kursi 3 dan D pada kursi 8',
        'E. B pada kursi 3 dan C pada kursi 8'
      ],
      1,
      'A=1, E=5 -> {B,F}={3,7}. Uji B=3 (F=7): maka G=4, C=8, H=(G+2)=6 -> sisa D=2 yang MENEMPEL B(3) (gugur syarat 4)! Maka wajib B=7, F=3 -> G=6, C=2, H=8, D=4!',
      'Posisi 1=A, 5=E. Pasangan berhadapan tak bersebelahan A/E hanya kursi 3 dan 7 ({B,F}={3,7}). Bila dicoba B=3, F=7 -> G=4 (di antara B & E), C=8 (di antara A & F), H=6 (dua langkah searah jarum jam dari G), menyisakan D=2 yang bersebelahan dengan B (melanggar syarat 4). Jadi haruslah B=7, F=3 -> G=6, C=2, H=8, D=4. Kursi 3 = F, kursi 8 = H (Opsi B).',
      ''
    ],
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6003',
      'Kantor pengawasan internal membentuk dua sub-tim audit beranggotakan masing-masing tepat tiga orang dari enam analis senior: P, Q, R, S, T, dan U, dengan syarat sebagai berikut: (1) P dan R harus selalu tergabung dalam satu sub-tim yang sama; (2) U tidak boleh berada dalam satu sub-tim bersama R, namun U wajib satu sub-tim dengan T; (3) Q harus berada pada sub-tim yang berbeda dari S maupun R. Apabila diketahui bahwa analis T ditugaskan masuk ke dalam Sub-Tim I, komposisi lengkap anggota Sub-Tim II yang pasti terbentuk adalah...',
      [
        'A. P, Q, dan R dalam satu tim',
        'B. P, R, dan U dalam satu tim',
        'C. P, R, dan S dalam satu tim',
        'D. Q, S, dan T dalam satu tim',
        'E. Q, T, dan U dalam satu tim'
      ],
      2,
      'T di Tim I -> krn T & U wajib bersama (syarat 2), maka U di Tim I! Karena U != R dan P==R (syarat 1 & 2), maka {P, R} wajib di Tim II! Terakhir Q != R -> Q di Tim I, sehingga S di Tim II!',
      'T di Sub-Tim I menyeret U ikut ke Sub-Tim I (syarat 2). Karena U tidak boleh satu tim dengan R dan P selalu bersama R, maka P dan R wajib menempati Sub-Tim II. Karena Q berbeda tim dengan R, Q wajib masuk Sub-Tim I ({Q, T, U}), sehingga anggota ketiga Sub-Tim II adalah S: {P, R, S} (Opsi C).',
      ''
    ],
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6004',
      'Enam pemerintah daerah—Alpha, Beta, Cakra, Delta, Elang, dan Fajar—menerima pemeringkatan indeks SPBE terbaik nasional dari peringkat 1 (tertinggi) hingga peringkat 6 (terendah) tanpa ada nilai seri: (1) Cakra menempati tepat satu peringkat di atas Beta; (2) Fajar berperingkat lebih rendah daripada Beta, tetapi lebih tinggi daripada Elang; (3) Alpha berada tepat dua peringkat lebih tinggi daripada Delta, dan posisi Elang tepat berada di antara Alpha dan Delta; (4) Elang bukan peraih peringkat ke-6. Daerah manakah yang menempati peringkat ke-3 dan peringkat ke-4 secara berurutan?',
      [
        'A. Beta pada peringkat 3 dan Fajar pada peringkat 4',
        'B. Fajar pada peringkat 3 dan Cakra pada peringkat 4',
        'C. Alpha pada peringkat 3 dan Elang pada peringkat 4',
        'D. Fajar pada peringkat 3 dan Alpha pada peringkat 4',
        'E. Elang pada peringkat 3 dan Delta pada peringkat 4'
      ],
      3,
      'Syarat 3: A < E < D berurutan 3 slot (E = A+1, D = A+2). Syarat 1&2: C < B < F < E -> minimal ada 4 daerah (C,B,F,A) di atas E! Maka E wajib = 5, D = 6, A = 4! Sisa 1–3 pasti C, B, F!',
      'Dari syarat (3), Alpha–Elang–Delta berurutan tepat selisih satu peringkat (A, E, D). Dari syarat (1)–(2), Cakra, Beta, dan Fajar semuanya berada di peringkat lebih tinggi dari Elang (total 4 daerah lebih tinggi dari E: C, B, F, serta A). Maka Elang minimal berada di peringkat 5. Karena Elang < Delta <= 6, wajib Elang = 5, Delta = 6, Alpha = 4, dan urutan 1..3 adalah Cakra, Beta, Fajar. Peringkat 3 dan 4 = Fajar dan Alpha (Opsi D).',
      ''
    ],
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6005',
      'Tim inspeksi fasilitas daerah harus memeriksa enam pos pengawasan: P, Q, R, S, T, dan U dalam satu rangkaian rute berurutan dari pos ke-1 sampai pos ke-6 dengan aturan rute: (1) Pos P wajib dikunjungi lebih dahulu sebelum Pos R dan Pos S; (2) Pos U hanya boleh dikunjungi tepat setelah Pos T selesai dikunjungi; (3) Pos Q dikunjungi paling terakhir (urutan ke-6) atau tepat sebelum Pos T; (4) Pos R dipastikan berada pada urutan ke-2. Apabila disyaratkan tambahan bahwa Pos S harus dikunjungi tepat sebelum Pos T, urutan kunjungan pos ke-3 sampai pos ke-6 yang PASTI BENAR adalah...',
      [
        'A. Q – S – T – U secara berurutan',
        'B. S – T – Q – U secara berurutan',
        'C. U – T – S – Q secara berurutan',
        'D. S – Q – T – U secara berurutan',
        'E. S – T – U – Q secara berurutan'
      ],
      4,
      'R=2 & P<R -> P=1! Sisa slot {3,4,5,6}. Syarat (2) T->U & syarat tambahan S->T membentuk blok berurutan S–T–U (panjang 3)! Slot sisa hanya 3 (jika S-T-U di 4-5-6 -> Q=3, gagal syarat 3 krn Q tak tepat sebelum T!) atau Q=6 -> S-T-U=3-4-5!',
      'Diketahui R=2 dan P lebih dulu dari R, maka P=1. Tersisa posisi 3, 4, 5, 6 untuk {Q, S, T, U}. Gabungan S tepat sebelum T dan U tepat sesudah T membentuk blok tak terpisahkan S-T-U (3 posisi). Jika S-T-U di 4-5-6 maka Q=3 (tidak paling akhir maupun tepat sebelum T—melanggar syarat 3). Maka S-T-U wajib di 3-4-5 dan Q di posisi 6: P–R–S–T–U–Q (Opsi E).',
      ''
    ],
    [
      'Verbal - Logika Tim Bersyarat', 'tiu60-analitis-syarat', 'SKD-TIU-X6006',
      'Sebuah gedung dinas memiliki 3 lantai (Lantai 1, 2, dan 3), dan masing-masing lantai hanya terdiri atas dua ruangan di sisi berlawanan: sisi Barat dan sisi Timur (total 6 ruang unik untuk 6 divisi: Arsip, Hukum, Humas, Keuangan, Perencanaan, dan TI). Pengaturan ruang mengikuti ketentuan: (1) Divisi TI dan Arsip sama-sama menempati sisi Barat di lantai berbeda, dengan Arsip berada di Lantai 1; (2) Divisi Keuangan menempati ruang tepat satu lantai di atas Arsip pada sisi berlawanan; (3) Hukum harus berada pada lantai yang sama dengan TI; (4) Perencanaan menolak menempati ruang di Lantai 1. Divisi manakah yang menempati sisi Timur Lantai 1 dan sisi Barat Lantai 2 secara berurutan?',
      [
        'A. Humas di Timur Lt. 1 dan Perencanaan di Barat Lt. 2',
        'B. Perencanaan di Timur Lt. 1 dan Keuangan di Barat Lt. 2',
        'C. Hukum di Timur Lt. 1 dan TI di Barat Lt. 2',
        'D. Humas di Timur Lt. 1 dan TI di Barat Lt. 2',
        'E. Arsip di Timur Lt. 1 dan Perencanaan di Barat Lt. 2'
      ],
      0,
      'Arsip=L1-Barat -> Keuangan=L2-Timur (syarat 2). Karena Hukum selantai TI (TI di Barat L2/L3) sedang L2-Timur sudah terisi Keuangan, maka TI & Hukum wajib di Lantai 3! Maka sisa L2-Barat wajib Perencanaan (menolak L1), tersisa Humas=L1-Timur!',
      'Penempatan pasti: (1) Arsip = L1-Barat; (2) Keuangan = L2-Timur. Karena TI ada di sisi Barat (L2 atau L3) dan Hukum harus selantai dengannya di sisi Timur, sementara L2-Timur sudah diisi Keuangan, maka TI wajib di L3-Barat dan Hukum di L3-Timur. Karena Perencanaan bukan di L1, ia mengisi L2-Barat, sehingga ruang kosong tersisa L1-Timur untuk Humas (Opsi A).',
      ''
    ],

    // --- 4 Silogisme 3-Premis, Kontraposisi & Ingkaran Logika ---
    [
      'Verbal - Silogisme HOTS', 'tiu60-logika-premis', 'SKD-TIU-X6007',
      'Cermati tiga premis resmi seleksi ASN berikut: (1) Semua pelamar yang dipanggil mengikuti tahap SKB wawancara wajib lolos pemeringkatan tiga kali formasi; (2) Tidak satu pun pelamar yang ijazahnya belum terverifikasi terakreditasi sah dapat lolos pemeringkatan tiga kali formasi; (3) Sebagian pelamar jalur umum formasi Analis pada instansi daerah X ijazahnya belum terverifikasi terakreditasi sah. Simpulan yang PASTI SAHIH dari ketiga premis di atas adalah...',
      [
        'A. Semua pelamar formasi Analis pada instansi daerah X gagal mengikuti tahap SKB wawancara tahun ini',
        'B. Sebagian pelamar formasi Analis pada instansi daerah X tidak dipanggil mengikuti tahap SKB wawancara',
        'C. Semua pelamar yang ijazahnya sudah terverifikasi terakreditasi sah pasti otomatis dipanggil tahap SKB wawancara',
        'D. Sebagian pelamar yang tidak lolos pemeringkatan tiga kali formasi dipastikan memiliki ijazah terakreditasi sah',
        'E. Tidak ada pelamar jalur umum formasi Analis di instansi daerah X yang memenuhi syarat administrasi wawancara'
      ],
      1,
      'Rangkai rantai: P2 (~Akreditasi -> ~Lolos3x); Kontraposisi P1 (~Lolos3x -> ~SKB). Hubungkan ke P3 (Sebagian Analis -> ~Akreditasi): Sebagian Analis PASTI tidak dipanggil SKB!',
      'Dari P2: ijazah belum terakreditasi sah -> tidak lolos pemeringkatan 3x formasi. Dari kontraposisi P1: tidak lolos 3x formasi -> tidak dipanggil SKB wawancara. Karena sebagian pelamar Analis daerah X belum terverifikasi akreditasi sah (P3), pasti sebagian pelamar Analis tersebut tidak dipanggil SKB wawancara (Opsi B).',
      ''
    ],
    [
      'Verbal - Silogisme HOTS', 'tiu60-logika-premis', 'SKD-TIU-X6008',
      'Perhatikan tiga proposisi logika tata kelola TI berikut: (1) Jika aplikasi layanan memenuhi standar enkripsi mutakhir dan lulus uji beban peladen, maka aplikasi layak diluncurkan atau berhak memperoleh izin operasi sementara; (2) Hasil pengujian menunjukkan aplikasi tersebut ternyata tidak layak diluncurkan dan tidak pula memperoleh izin operasi sementara; (3) Tim audit keamanan memastikan bahwa rancangan aplikasi telah memenuhi standar enkripsi mutakhir. Simpulan yang paling sahih secara logika formal adalah...',
      [
        'A. Aplikasi layanan tetap berhak memperoleh izin operasi sementara selama standar enkripsi sudah terpenuhi',
        'B. Rancangan aplikasi belum memenuhi standar enkripsi mutakhir meskipun telah lolos uji beban peladen',
        'C. Aplikasi layanan tersebut belum lulus uji beban peladen',
        'D. Baik syarat standar enkripsi maupun uji beban peladen tidak ada yang memengaruhi keputusan peluncuran',
        'E. Aplikasi layanan pasti akan langsung diluncurkan ke masyarakat pada pekan berikutnya tanpa pengujian ulang'
      ],
      2,
      'P1: (E ^ U) -> (L v I). P2: ~L ^ ~I setara ~(L v I). Modus Tollens: ~(E ^ U) setara (~E v ~U). P3 memberi E benar, maka ~U WAJIB benar!',
      'Konjungsi "tidak layak diluncurkan dan tidak mendapat izin sementara" adalah ingkaran tepat bagi disjungsi konsekuen di P1. Melalui Modus Tollens diperoleh ingkaran anteseden: "tidak memenuhi enkripsi ATAU tidak lulus uji beban" (~E v ~U). Karena audit memastikan E benar (P3), maka ~U pasti terjadi: aplikasi belum lulus uji beban peladen (Opsi C).',
      ''
    ],
    [
      'Verbal - Silogisme HOTS', 'tiu60-logika-premis', 'SKD-TIU-X6009',
      'Diberikan pernyataan majemuk berikut dalam rapat evaluasi pengawasan: "Semua transaksi pengadaan barang melalui e-katalog bebas dari penggelembungan harga dan tiba tepat sesuai jadwal kontrak." Apabila hasil audit membuktikan bahwa pernyataan menyeluruh tersebut TIDAK BENAR (merupakan negasi/ingkaran dari pernyataan awal), manakah pernyataan berikut yang tepat menggambarkan kenyataannya?',
      [
        'A. Semua transaksi melalui e-katalog mengalami penggelembungan harga dan selalu terlambat tiba dari jadwal kontrak',
        'B. Tidak ada satu pun transaksi e-katalog yang bebas penggelembungan harga maupun tiba tepat waktu sesuai jadwal',
        'C. Ada transaksi e-katalog yang tidak bebas penggelembungan harga tetapi dipastikan selalu tiba tepat sesuai jadwal',
        'D. Ada transaksi e-katalog yang mengalami penggelembungan harga atau tidak tiba tepat sesuai jadwal kontrak',
        'E. Sebagian transaksi e-katalog yang tiba tepat sesuai jadwal kontrak dipastikan mengalami penggelembungan harga'
      ],
      3,
      'Rumus ganda Negasi: ~(∀x (P(x) ^ Q(x))) ≡ ∃x (~P(x) v ~Q(x))! Ingkaran "Semua" = "Ada/Sebagian"; ingkaran "A DAN B" = "Bukan A ATAU Bukan B" (De Morgan)!',
      'Menegasikan kuantor universal "Semua x bersifat (P dan Q)" mengubah "Semua" menjadi "Ada" (kuantor eksistensial) sekaligus menerapkan hukum De Morgan pada konjungsi menjadi disjungsi ("mengalami penggelembungan harga ATAU tidak tepat sesuai jadwal", bukan "dan") (Opsi D).',
      ''
    ],
    [
      'Verbal - Silogisme HOTS', 'tiu60-logika-premis', 'SKD-TIU-X6010',
      'Dalam pedoman seleksi internal ditetapkan tiga syarat aturan: (1) Pejabat berwenang hanya akan menandatangani surat kontrak apabila seluruh berkas jaminan pelaksanaan dinyatakan lengkap oleh tim verifikasi; (2) Jika seluruh berkas jaminan dinyatakan lengkap, maka tim verifikasi segera menerbitkan catatan rekomendasi sah atau menjadwalkan pemeriksaan ulang lapangan; (3) Pada rapat hari Jumat sore, tim verifikasi tidak menerbitkan catatan rekomendasi sah maupun menjadwalkan pemeriksaan ulang lapangan. Simpulan yang PASTI BENAR adalah...',
      [
        'A. Pejabat berwenang tidak menandatangani surat kontrak pada saat itu',
        'B. Tim verifikasi belum membubuhkan tanda tangan pada dokumen pemeriksaan berkas penawaran awal',
        'C. Pejabat berwenang tetap dapat menandatangani kontrak sambil menunggu kelengkapan berkas jaminan',
        'D. Seluruh berkas jaminan pelaksanaan telah dinyatakan lengkap namun ditahan sementara oleh pejabat',
        'E. Sebagian berkas penawaran teknis peserta seleksi dinyatakan cacat hukum oleh pengadilan administrasi'
      ],
      0,
      'Waspada frasa "hanya akan A apabila B" (A -> B)! P3 memberi ~(R v U) -> Modus Tollens P2 memberi ~Lengkap -> Kontraposisi P1 (~Lengkap -> ~Kontrak) menghasilkan Pejabat TIDAK menandatangani kontrak!',
      'Aturan (1) berpola syarat perlu ("Kontrak -> Lengkap"). Karena rekomendasi sah dan jadwal periksa ulang tidak ada (P3), berdasarkan Modus Tollens pada aturan (2) berkas jaminan belum lengkap. Akibat syarat perlu di aturan (1) gagal, pejabat berwenang pasti tidak menandatangani kontrak (Opsi A).',
      ''
    ],

    // --- 4 Numerik Soal Cerita Multi-Tahap Realistis ---
    [
      'Numerik - Hitung Desimal Realistis', 'tiu60-numerik-cerita', 'SKD-TIU-X6011',
      'Seorang kurir membawa dokumen penting dari Kantor Wilayah menuju Kantor Pusat dengan mengendarai sepeda motor pada pukul 07.30 WIB dengan kecepatan konstan 48 km/jam. Pukul 08.00 WIB, petugas lain menyusul dari titik dan rute sama mengendarai mobil berkecepatan 72 km/jam. Setelah melaju selama 30 menit hingga pukul 08.30 WIB, pengemudi mobil berhenti mengisi bahan bakar selama 15 menit (hingga pukul 08.45 WIB), lalu melanjutkan perjalanan kembali dengan kecepatan 72 km/jam, sementara pengendara motor melaju terus tanpa berhenti. Pukul berapakah mobil tersebut tepat menyusul pengendara motor?',
      [
        'A. 09.15 WIB',
        'B. 09.30 WIB',
        'C. 09.45 WIB',
        'D. 10.00 WIB',
        'E. 10.15 WIB'
      ],
      2,
      'Kunci pada pukul 08.45 (saat mobil mulai gerak lagi): Motor sudah jalan 75 menit (1,25 jam × 48 = 60 km), Mobil baru jalan 30 menit (0,5 jam × 72 = 36 km). Selisih = 24 km ÷ (72 − 48) = 1 jam -> 08.45 + 1 jam = 09.45!',
      'Pada pukul 08.45 WIB: Motor telah melaju 1 jam 15 menit (1,25 × 48 = 60 km), sedangkan mobil baru bergerak selama 08.00–08.30 (0,5 × 72 = 36 km). Jarak tertinggal mobil tepat saat mulai berjalan lagi pukul 08.45 adalah 60 - 36 = 24 km. Dengan selisih kecepatan 72 - 48 = 24 km/jam, mobil menyusul tepat 1 jam setelah pukul 08.45, yaitu pukul 09.45 WIB (jarak keduanya sama-sama 108 km) (Opsi C).',
      ''
    ],
    [
      'Numerik - Hitung Desimal Realistis', 'tiu60-numerik-cerita', 'SKD-TIU-X6012',
      'Sebuah proyek digitalisasi arsip daerah dapat dituntaskan penuh dalam waktu 12 hari oleh Tim A sendiri, 15 hari oleh Tim B sendiri, atau 20 hari oleh Tim C sendiri. Dalam pelaksanaannya, pada 2 hari pertama pekerjaan dikerjakan Tim A bersama Tim B; kemudian pada 3 hari berikutnya (hari ke-3 sampai ke-5) Tim A bekerja bersama Tim C karena Tim B mendapat tugas dinas luar. Mulai hari ke-6 hingga tuntas, ketiga tim (A, B, dan C) kembali bergabung bersama. Berapa TOTAL hari keseluruhan untuk menuntaskan proyek arsip tersebut?',
      [
        'A. 5,5 hari',
        'B. 6,0 hari',
        'C. 6,5 hari',
        'D. 7,0 hari',
        'E. 7,5 hari'
      ],
      2,
      'Pakai KPK(12,15,20) = 60 satuan! Laju: A=5, B=4, C=3. 2 hari (A+B) = 18; 3 hari (A+C) = 24 -> tercapai 42. Sisa = 18 dibagi laju bertiga (5+4+3=12) = 1,5 hari -> Total = 2 + 3 + 1,5 = 6,5 hari!',
      'Misalkan total pekerjaan = KPK(12, 15, 20) = 60 unit kerja. Laju harian: Tim A = 5 unit, Tim B = 4 unit, Tim C = 3 unit. Hari 1–2 (A+B) = 2 × 9 = 18 unit; Hari 3–5 (A+C) = 3 × 8 = 24 unit. Total 5 hari pertama = 42 unit. Sisa 18 unit dikerjakan bersama (A+B+C = 12 unit/hari) membutuhkan 18 ÷ 12 = 1,5 hari. Total waktu = 5 + 1,5 = 6,5 hari (Opsi C).',
      ''
    ],
    [
      'Numerik - Hitung Desimal Realistis', 'tiu60-numerik-cerita', 'SKD-TIU-X6013',
      'Sebuah instansi pengadaan barang memesan perangkat pemindai dari harga katalog awal Rp200.000.000 (belum termasuk PPN). Dalam negosiasi, vendor memberikan diskon bertahap 10% diikuti potongan tambahan 5% dari harga setelah diskon pertama. Setelah itu harga kontrak sebelum pajak dikenai PPN sebesar 11%. Karena vendor terlambat menyerahkan barang selama 4 hari kerja, dikenakan denda sebesar 1 permil (0,1%) per hari yang dihitung dari harga kontrak sebelum PPN dan langsung memotong pembayaran bruto (harga kontrak + PPN). Berapa total dana yang dibayarkan kepada vendor setelah dipotong denda?',
      [
        'A. Rp187.484.000',
        'B. Rp189.050.760',
        'C. Rp189.126.000',
        'D. Rp189.810.000',
        'E. Rp190.494.000'
      ],
      2,
      'Diskon berantai = 200jt × 0,9 × 0,95 = 171jt! +PPN 11% = 171 + 18,81 = 189,81jt. Denda 4 hari × 0,1% × 171jt (SEBELUM PPN!) = 0,684jt -> 189,81jt − 0,684jt = Rp189.126.000!',
      'Harga kontrak bersih sebelum PPN = Rp200.000.000 × 0,90 × 0,95 = Rp171.000.000. Ditambah PPN 11% (Rp18.810.000) menjadi bruto Rp189.810.000. Denda 4 hari × 0,1% (= 0,4%) dari harga sebelum PPN = 0,004 × Rp171.000.000 = Rp684.000. Jumlah dibayar = Rp189.810.000 - Rp684.000 = Rp189.126.000 (opsi B salah menghitung denda dari nilai bruto PPN) (Opsi C).',
      ''
    ],
    [
      'Numerik - Hitung Desimal Realistis', 'tiu60-numerik-cerita', 'SKD-TIU-X6014',
      'Dari 4 auditor, 3 analis kebijakan, dan 2 pranata hukum (total 9 pegawai), panitia seleksi acak akan menunjuk tepat 4 orang sebagai anggota satuan tugas evaluasi strategis. Peluang terpilihnya susunan satuan tugas yang sekurang-kurangnya memiliki minimal satu perwakilan dari masing-masing ketiga profesi tersebut adalah...',
      [
        'A. 2/7',
        'B. 3/7',
        'C. 5/14',
        'D. 4/7',
        'E. 9/14'
      ],
      3,
      'Agar 4 kursi memuat ketiganya -> pola distribusi (2,1,1): C(4,2)×C(3,1)×C(2,1) + C(4,1)×C(3,2)×C(2,1) + C(4,1)×C(3,1)×C(2,2) = 36 + 24 + 12 = 72! Total C(9,4) = 126 -> 72/126 = 4/7!',
      'Ruang sampel C(9, 4) = 126 cara. Kemungkinan keterwakilan lengkap dalam 4 orang hanya pola (2,1,1): (2 Aud, 1 An, 1 Huk) = 6×3×2 = 36; (1 Aud, 2 An, 1 Huk) = 4×3×2 = 24; (1 Aud, 1 An, 2 Huk) = 4×3×1 = 12. Total cara memenuhi = 36 + 24 + 12 = 72. Peluang = 72/126 = 4/7 (Opsi D).',
      ''
    ],

    // --- 2 Perbandingan Kuantitatif Aljabar HOTS ---
    [
      'Numerik - TIU HOTS Taktis', 'tiu60-aljabar-akar', 'SKD-TIU-X6015',
      'Diketahui x merupakan bilangan real yang memenuhi pertidaksamaan −1 < x < 0, dan y = x² − x. Apabila ditetapkan P = x + 1 dan Q = y + (1/x), pernyataan manakah yang paling tepat mengenai hubungan antara nilai P dan nilai Q?',
      [
        'A. Nilai P selalu lebih besar dari Q bagi setiap x',
        'B. Nilai P selalu lebih kecil dari Q bagi setiap x',
        'C. Nilai P tepat sama dengan nilai Q untuk semua x',
        'D. Jumlah nilai P dan Q sama dengan nol untuk semua x',
        'E. Hubungan P dan Q tidak dapat ditentukan'
      ],
      4,
      'WASPADA domain −1 < x < 0! Uji DUA titik ekstrem: x = −0,5 (P = +0,5 > Q = −1,25); tetapi uji x = −0,9 -> P = +0,1 sementara Q = 0,81 + 0,9 − 1/0,9 ≈ +0,60 (Q > P)! Berubah tanda -> TAK DAPAT DITENTUKAN!',
      'Karena −1 < x < 0, maka saat diuji x = -0,5 diperoleh P = 0,5 dan Q = 0,25 + 0,5 - 2 = -1,25 (P > Q). Namun ketika diambil x = -0,9 diperoleh P = 0,1 sedangkan Q = 0,81 + 0,9 - 1,111... ≈ +0,599 (Q > P). Karena terdapat nilai x yang menghasilkan P > Q maupun P < Q, hubungan P dan Q tidak dapat ditentukan (Opsi E).',
      ''
    ],
    [
      'Numerik - TIU HOTS Taktis', 'tiu60-aljabar-akar', 'SKD-TIU-X6016',
      'Tanpa menggunakan kalkulator, bandingkan dua ekspresi bilangan berikut: P = (2027² − 2023²) / 4050 dan Q = √(18 + 8√2) − √2. Hubungan matematis yang tepat antara P dan Q adalah...',
      [
        'A. P > Q',
        'B. P < Q',
        'C. P = Q',
        'D. P = 2Q',
        'E. Hubungan P dan Q tidak dapat ditentukan'
      ],
      2,
      'P = (2027−2023)(2027+2023) / 4050 = 4 × 4050 / 4050 = 4! Untuk Q: 18 + 8√2 = 16 + 2 + 2(4)√2 = (4 + √2)² -> akarnya = 4 + √2 -> dikurang √2 = 4! Jadi P = Q!',
      'Pakai identitas selisih kuadrat a² − b² = (a − b)(a + b): P = (2027 − 2023)(2027 + 2023)/4050 = (4 × 4050)/4050 = 4. Untuk Q, perhatikan (4 + √2)² = 16 + 8√2 + 2 = 18 + 8√2, sehingga √(18 + 8√2) = 4 + √2, lalu Q = (4 + √2) − √2 = 4. Maka P = Q (Opsi C).',
      ''
    ],

    // --- 4 Figural Ultra-HOTS SVG (Matriks XOR, Dual-Transform, Kubus Isometrik Arah, Serial 3-Fitur) ---
    [
      'Figural - TIU HOTS Matriks 3x3', 'tiu60-figural-spasial', 'SKD-TIU-X6017',
      'Perhatikan matriks 3×3 berikut dengan cermat! Di setiap baris, gambar pada kolom 1 dan kolom 2 digabungkan menjadi kolom 3 menurut aturan XOR logika gambar (garis atau titik yang muncul di KEDUA sel akan saling menghapus; elemen yang hanya ada di SALAH SATU sel tetap bertahan). Gambar yang tepat mengisi "?" adalah...',
      OPT_X6017,
      2,
      'Cek setiap elemen Baris 3 (XOR K1 & K2): (1) Garis atas T ada di K1 & K2 -> HILANG; (2) Diagonal biru "/" ada di K1 & K2 -> HILANG; (3) Kanan R hanya di K1 -> ADA; (4) Kiri L & titik merah hanya di K2 -> ADA; (5) Diagonal "\\" hanya di K1 -> ADA!',
      'Aturan baris adalah XOR: elemen kembar saling meniadakan. Pada Baris 3: garis atas T dan diagonal biru "/" muncul di K1 dan K2 sehingga terhapus; garis kanan R dan diagonal "\\" tersisa dari K1; garis kiri L dan titik merah tengah tersisa dari K2. Maka hasil di "?" adalah R, L, diagonal "\\", dan titik merah tengah (Opsi C).',
      SVG_X6017
    ],
    [
      'Figural - TIU HOTS Matriks 3x3', 'tiu60-figural-spasial', 'SKD-TIU-X6018',
      'Amati pergerakan tiga komponen sekaligus pada matriks 3×3 di bawah ini dari kolom 1 ke kolom 2 dan 3: titik hitam padat, cincin biru berlubang, serta garis batang oranye di kiri atas. Gambar manakah yang tepat menggantikan tanda "?"?',
      OPT_X6018,
      0,
      'Lacak per fitur di Baris 3! (1) Titik hitam berputar searah jarum jam (CW): kanan-bawah -> kiri-bawah -> KIRI ATAS! (2) Cincin biru berlawanan arah jarum jam (CCW): kiri-atas -> kiri-bawah -> KANAN BAWAH! (3) Garis oranye bersiklus {1,2,3}: 3 -> 1 -> 2!',
      'Tiga aturan konstan tiap baris dari kiri ke kanan: (1) Titik hitam berpindah +1 kuadran searah jarum jam (Baris 3: kanan-bawah -> kiri-bawah -> kiri-atas); (2) Cincin biru berputar +1 kuadran berlawanan jarum jam (Baris 3: kiri-atas -> kiri-bawah -> kanan-bawah); (3) Garis oranye mengikuti siklus (3 -> 1 -> 2). Hanya opsi A yang memenuhi ketiganya.',
      SVG_X6018
    ],
    [
      'Figural - Analogi & Kubus Spasial', 'tiu60-figural-spasial', 'SKD-TIU-X6019',
      'Jika jaring-jaring kubus berarah panah pada gambar di bawah ini dilipat sedemikian rupa sehingga seluruh simbol/panah menghadap ke sisi LUAR permukaan kubus, manakah satu tampilan kubus 3D isometrik yang PASTI BENAR dan konsisten arah panahnya?',
      OPT_X6019,
      3,
      'Cek ketiga sisi bertemu di satu sudut (TOP, FRONT, RIGHT)! (1) Panah hitam di FRONT menunjuk tepi ATAS (TOP); (2) Panah merah di TOP menunjuk tepi sisi KANAN (RIGHT); (3) Panah hijau di RIGHT menunjuk ke BAWAH (menjauhi sisi TOP)!',
      'Saat dilipat ke luar dengan FRONT di kiri-bawah, RIGHT di kanan-bawah, dan TOP di atas: (1) panah hitam FRONT menghadap lurus ke atas ke tepi TOP; (2) panah merah TOP mengarah ke tepi kanan yang berbatasan langsung dengan wajah RIGHT; (3) panah hijau RIGHT menjauhi tepi atas (menuju ke bawah). Opsi D memenuhi orientasi ketiganya secara presisi.',
      SVG_X6019
    ],
    [
      'Figural - Serial Gambar', 'tiu60-figural-spasial', 'SKD-TIU-X6020',
      'Amati deret transformasi tiga unsur pada keempat kotak di bawah ini (arah panah hitam, lompatan titik sudut merah, dan bentuk bangun biru di tengah). Kotak ke-5 yang tepat menggantikan tanda "?" adalah...',
      OPT_X6020,
      1,
      'Pisah 3 fitur! (1) Panah hitam putar -45° berlawanan jarum jam: Atas -> Kiri-Atas -> Kiri -> Kiri-Bawah -> BAWAH! (2) Titik merah maju searah jarum jam bertambah +1, +2, +3, +4 langkah: Atas -> kanan-atas (+1) -> kanan-bawah (+2) -> kiri (+3) -> TENGAH KANAN (+4)! (3) Tengah bersiklus 3 (segitiga -> persegi -> segilima -> segitiga -> PERSEGI)!',
      'Pelacakan tiap elemen ke kotak ke-5: (1) Panah berotasi 45° berlawanan arah jarum jam per langkah hingga tepat menunjuk ke BAWAH (180°); (2) Titik merah bergerak searah jarum jam pada 8 posisi keliling dengan loncatan +1, +2, +3, lalu +4 (dari tengah-kiri melewati 4 langkah menjadi di tengah-KANAN); (3) Bangun pusat mengikuti siklus 3 bentuk menjadi PERSEGI (Opsi B).',
      SVG_X6020
    ]
  ];

  /* ==================== 15 TKP HOTS SKENARIO BIROKRASI BERLAPIS (680-950 CHAR) ==================== */
  const TKP_V60 = [
    // Pelayanan Publik (3)
    [
      'TKP HOTS - Dilema Layanan Publik', 'tkp60-pelayanan', 'SKD-TKP-X6001',
      'Pukul 11.30 WIB, peladen pusat aplikasi izin berusaha mengalami gangguan konektivitas nasional yang membuat penerbitan nomor induk elektronik tertunda sekitar tiga jam. Pada ruang tunggu kantor terpadu Anda, dua pemohon pelaku usaha kecil yang datang dari kecamatan terpencil mulai merekam kekecewaan mereka dengan kamera ponsel sambil berbicara lantang karena jadwal pengiriman komoditas mereka berisiko hangus siang itu juga. Rekan sebelah loket Anda berbisik agar langsung menutup tirai loket dan memanggil satuan pengamanan untuk meminta penghentian perekaman sebelum videonya diunggah ke media sosial. Sebagai petugas pelayanan terdepan yang paling memahami tata kelola informasi layanan publik, sikap paling tepat Anda...',
      [
        'A. Memasang pengumuman tertulis gangguan sistem nasional di layar ruang tunggu dan mempersilakan kedua pemohon meninggalkan berkas fotokopi agar dapat dihubungi pada hari kerja berikutnya setelah sistem pulih',
        'B. Tetap membuka loket dengan tenang, meminta maaf atas gangguan pusat, memverifikasi berkas secara manual sambil menyampaikan estimasi pemulihan resmi serta kanal konfirmasi pesan',
        'C. Menghampiri kedua pemohon dengan ramah ke ruang konsultasi khusus di sisi aula agar situasi ruang tunggu kembali tenang sembari memanggil kepala bidang untuk mendengar keluhan mereka secara langsung',
        'D. Menjelaskan aturan internal gedung yang melarang pengambilan video di ruang pelayanan publik tanpa izin tertulis pimpinan serta meminta petugas pengamanan mendampingi proses klarifikasi',
        'E. Menutup sementara layanan loket penerbitan berkas daring sambil mengarahkan seluruh pengantre untuk mendaftar ulang kembali secara mandiri dari rumah setelah gangguan server pusat selesai diperbaiki'
      ],
      [3, 5, 4, 2, 1],
      'Pelayanan prima krisis digital: tetap layani verifikasi manual agar progres warga aman, bersikap tenang tanpa merampas/melarang rekam secara represif, beri estimasi jujur & kanal konfirmasi proaktif!'
    ],
    [
      'TKP HOTS - Dilema Layanan Publik', 'tkp60-pelayanan', 'SKD-TKP-X6002',
      'Kantor Anda baru saja merenovasi aula pelayanan publik menjadi serba digital dengan kios anjungan layar sentuh dan panggilan suara otomatis, namun belum dilengkapi fitur teks visual maupun petugas bahasa isyarat khusus. Suatu pagi datang seorang warga penyandang tunarungu seorang diri membawa dokumen pengajuan bantuan usaha mikro, tampak bingung karena layar pemanggil nomor antrean sedang mati akibat pemeliharaan listrik ruang belakang dan petugas suara hanya memanggil secara lisan berulang kali. Beberapa pemohon di belakangnya mulai mengeluh antrean tersendat. Tindakan pelayanan inklusif paling cekatan dan bermartabat yang Anda lakukan adalah...',
      [
        'A. Menuliskan urutan antrean serta pertanyaan verifikasi di tablet komunikasi, menjaga hak urutan beliau, lalu melapor pengadaan aksesibilitas ke atasan',
        'B. Memanggil pemohon tersebut secara langsung dengan menepuk pundak perlahan dan memproses berkasnya lebih dahulu melewati beberapa pengantre di depannya agar tidak kebingungan terlalu lama',
        'C. Mengantar pemohon tunarungu ke ruang tunggu petugas informasi khusus dan meminta staf keamanan mendampinginya berdialog tertulis hingga sistem layar visual pemanggil nomor antrean kembali aktif',
        'D. Mencari apakah di antara pengantre di belakang terdapat keluarga atau warga lain yang bersedia membantu menerjemahkan syarat administrasi permohonan agar komunikasi berlangsung jauh lebih cepat',
        'E. Menyarankan secara sopan lewat pesan singkat tertulis agar beliau membawa pendamping keluarga di kunjungan hari kerja berikutnya supaya seluruh rincian syarat bantuan usaha mikro tersampaikan tuntas'
      ],
      [5, 3, 4, 2, 1],
      'Layanan disabilitas tunarungu tanpa serobot hak pengantre lain & tanpa menyuruh pulang: komunikasikan tertulis jelas di tempat, jaga urutan haknya, lalu dorong perbaikan fasilitas/SOP aksesibel!'
    ],
    [
      'TKP HOTS - Dilema Layanan Publik', 'tkp60-pelayanan', 'SKD-TKP-X6003',
      'Pada loket pelayanan pencatatan administrasi kependudukan, seorang kenalan keluarga jauh Anda datang terburu-buru membawa dokumen pindah domisili kerabatnya dengan alasan tiket pesawat menuju kota penugasan kerja berangkat sore ini, lalu memohon agar berkasnya langsung dicetak mendahului empat puluh lima pemohon umum yang sudah duduk mengantre tertib sejak pukul tujuh pagi. Di sisi lain, Anda terikat standar operasional prosedur urutan antrean elektronik yang tercatat langsung pada audit kepuasan masyarakat dan diawasi inspektorat daerah, sementara kantor juga menyediakan kanal layanan daring resmi untuk pengajuan prioritas kasus mendesak yang melampirkan bukti tiket dan surat tugas. Langkah paling adil dan solutif yang Anda ambil adalah...',
      [
        'A. Memeriksa cepat kelengkapan syarat fisiknya bersama pemohon lalu memintanya mendaftar lewat antrean reguler seperti warga lainnya sembari memperkirakan lama waktu tunggu di ruang antrean',
        'B. Menjelaskan aturan antrean adil dengan sopan sekaligus memandunya mendaftarkan permohonan ke kanal layanan prioritas resmi beserta bukti tiket keberangkatan sesuai kriteria',
        'C. Membantunya memproses pencetakan dokumen secara khusus pada jam istirahat siang di luar jam loket umum agar hak antrean empat puluh lima pemohon pagi tetap tidak terganggu waktunya',
        'D. Menolak permintaan percepatan secara tegas tanpa catatan tambahan agar terhindar dari kecurigaan kolusi maupun teguran pengawasan internal terkait penggunaan jalur hubungan kekeluargaan pribadi',
        'E. Meminta izin secara lisan kepada dua orang pengantre nomor terdepan apakah mereka bersedia mengalah memberikan giliran cetak lebih awal demi kepentingan keberangkatan kerja pemohon tersebut'
      ],
      [4, 5, 2, 3, 1],
      'Adil + solutif berbasis prosedur resmi: tolak serobot antrean jalur kenalan, arahkan/bantu memanfaatkan KANAL PRIORITAS SAH sesuai bukti syarat objektif yang memang berlaku bagi semua warga!'
    ],

    // Jejaring Kerja (3)
    [
      'TKP HOTS - Sinergi & Kepemimpinan Tim', 'tkp60-jejaring', 'SKD-TKP-X6004',
      'Pemerintah menugaskan satuan tugas lintas tiga instansi—Dinas Kesehatan, Dinas Kependudukan, dan Badan Perencanaan Daerah—untuk meluncurkan sistem rujukan gizi terpadu dalam waktu dua puluh hari kerja. Pada minggu kedua, proyek terancam mandek karena perwakilan teknis dua instansi lain enggan membuka akses pertukaran data terperinci dengan alasan khawatir data tersebut disalahgunakan atau membebani kinerja tim TI mereka jika terjadi galat integrasi, sementara pimpinan puncak menunggu laporan progres final Jumat ini. Sebagai koordinator pelaksana yang tidak memiliki kewenangan struktural menghukum instansi lain, pendekatan jejaring kerja paling efektif Anda adalah...',
      [
        'A. Mengajukan nota dinas tertulis langsung kepada pimpinan daerah agar kepala dinas ketiga instansi memberikan perintah teguran keras dan memaksa staf TI mereka menyerahkan akses basis data pekan ini',
        'B. Mengadakan pertemuan teknis langsung dengan perwakilan ketiga pihak untuk memetakan kekhawatiran risiko privasi serta menyusun perjanjian berbagi data berakses terbatas yang melindungi setiap instansi',
        'C. Mengirim surat permintaan resmi berulang setiap dua hari sekali melalui sekretariat sambil menyiapkan laporan cadangan menggunakan data agregat publik sementara supaya paparan tetap terisi angka dasar',
        'D. Mengambil alih penyusunan seluruh skema teknis integrasi oleh tim TI instansi Anda sendiri terlebih dahulu baru mengundang kedua instansi mitra meninjau draf finalnya dua hari sebelum peluncuran resmi',
        'E. Membatasi cakupan rujukan gizi terpadu hanya memakai data internal dinas Anda dulu pada tahap awal seraya mencatat penolakan kedua mitra lainnya sebagai kendala eksternal di dalam laporan evaluasi akhir'
      ],
      [3, 5, 4, 2, 1],
      'Kolaborasi lintas kementerian/OPD yang setara: pecahkan kebuntuan dengan membangun kepercayaan lewat desain tata kelola aman (MoU/PKS akses terbatas sesuai UU PDP), bukan menekan sepihak atau kerja silo!'
    ],
    [
      'TKP HOTS - Sinergi & Kepemimpinan Tim', 'tkp60-jejaring', 'SKD-TKP-X6005',
      'Anda memimpin proyek penyusunan kajian strategis daerah berdurasi tiga pekan bersama empat analis dari bidang berbeda. Di pertengahan minggu kedua, seorang analis senior yang menguasai metode statistik lanjutan menyatakan keberatan keras atas kerangka model analisis yang Anda tetapkan karena dianggap kurang tajam, lalu mengancam tidak mau menandatangani draf babnya jika tidak diubah seluruhnya mengikuti versinya, padahal anggota tim lain sudah bekerja mengikuti kerangka awal selama sembilan hari. Jika dibiarkan berlarut, naskah akhir terlambat masuk rapat pimpinan. Langkah kepemimpinan kolaboratif paling bijak yang Anda lakukan adalah...',
      [
        'A. Menemui analis senior tersebut secara empat mata, mengapresiasi ketajaman metodologinya, lalu mengajak diskusi bersama tim inti memadukan keunggulan dua metode ke bab terkait',
        'B. Mempertahankan penuh kerangka model awal tim tanpa perubahan sedikit pun demi menjaga kedisiplinan jadwal sembilan hari yang telah disepakati mayoritas anggota proyek sejak rapat pertama',
        'C. Mengikuti seluruh permintaan perombakan model dari analis senior tersebut mulai malam ini agar ia tidak menarik dukungan keahliannya sekaligus bersedia menandatangani bagian laporannya',
        'D. Melaporkan ketidakkooperatifan analis senior itu kepada kepala bagian kepegawaian agar ia digantikan oleh staf analis statistik lain yang bersedia mengikuti jadwal serta pedoman proyek berjalan',
        'E. Menawarkan solusi kompromi dengan meminta analis senior menuliskan analisis metodenya pada lampiran terpisah laporan sebagai catatan tambahan tanpa mengubah isi bab utama tim'
      ],
      [5, 3, 2, 1, 4],
      'Hadapi ahli yang kritis keras tanpa defensif atau mengorbankan tim: rangkul dalam diskusi konstruktif berorientasi mutu hasil + jaga tenggat dan kehormatan seluruh anggota tim!'
    ],
    [
      'TKP HOTS - Sinergi & Kepemimpinan Tim', 'tkp60-jejaring', 'SKD-TKP-X6006',
      'Dalam proyek pengembangan sistem pengaduan masyarakat bersama vendor teknologi eksternal, jadwal uji terima (*User Acceptance Test*) mundur empat hari karena dua modul integrasi yang dikerjakan vendor tidak sesuai kebutuhan alur loket lapangan, akibat kesalahpahaman komunikasi lisan antara staf lama sebelum dipindah tugas dan pengembang vendor dua bulan lalu. Vendor bersikeras bahwa tambahan penyesuaian antarmuka modul tersebut berada di luar lingkup kontrak sehingga meminta biaya tambahan atau penundaan peluncuran dua bulan, sedangkan pimpinan menuntut layanan segera dapat dipakai bulan ini tanpa melanggar aturan anggaran. Sikap paling tepat Anda sebagai pejabat penghubung proyek adalah...',
      [
        'A. Memaksakan berita acara keterlambatan vendor dan menjatuhkan sanksi denda harian penuh agar seluruh biaya revisi antarmuka tetap ditanggung pihak pengembang tanpa negosiasi tambahan apa pun',
        'B. Mengumpulkan seluruh riwayat spesifikasi awal dan notulen rapat lalu mengajak vendor berdiskusi mencari penyesuaian minimal yang memenuhi fungsi layanan esensial sesuai klausul kontrak sah',
        'C. Mengajukan usulan pengesahan biaya tambahan darurat di luar kontrak berjalan kepada pejabat pembuat komitmen agar vendor mau menuntaskan perubahan tampilan antarmuka dengan segera',
        'D. Menerima modul apa adanya dengan antarmuka kurang sesuai itu terlebih dahulu supaya aplikasi tetap bisa diluncurkan tepat waktu sambil melatih petugas menyesuaikan cara kerja loket di lapangan',
        'E. Meminta tim teknis internal kantor membongkar serta memodifikasi kode sumber aplikasi buatan vendor secara langsung tanpa persetujuan penyedia demi mengejar jadwal peluncuran bulan ini'
      ],
      [3, 5, 2, 4, 1],
      'Kolaborasi mitra profesional berbasis dokumen & solusi kontrak sah: rekonsiliasi jejak dokumen spesifikasi + fokus ke fungsi layanan esensial (MVP) dalam batas kontrak tanpa pelanggaran anggaran!'
    ],

    // Sosial Budaya (2)
    [
      'TKP HOTS - Harmoni & Anti-Gentrifikasi', 'tkp60-sosbud', 'SKD-TKP-X6007',
      'Dinas perdagangan kabupaten tempat Anda bekerja merencanakan penataan ulang pasar rakyat bersejarah agar bersih dan ramah digital dengan metode pembayaran QRIS serta zonasi lapak higienis. Namun, rencana itu ditolak keras oleh paguyuban pedagang senior lintas etnis yang sudah berjualan turun-temurun karena rumor di lapangan menyebut biaya sewa kios pascarenovasi akan melonjak berkali lipat dan mengutamakan pemodal besar dari luar daerah. Sebagian pejabat pengelola mendorong agar sosialisasi ditiadakan saja dan pembangunan langsung berjalan berdasarkan surat keputusan bupati agar jadwal proyek tak tertunda. Sebagai perwakilan tim komunikasi sosial dinas, tindakan Anda yang paling konstruktif adalah...',
      [
        'A. Menyusun pamflet serta rincian peraturan bupati mengenai tarif resmi sewa kios baru dan membagikannya ke setiap lapak pasar supaya pedagang membaca jaminan hak mereka secara langsung',
        'B. Menunda penuh jadwal pelaksanaan proyek fisik selama satu tahun anggaran penuh sembari menunggu seluruh pengurus paguyuban pedagang menyetujui desain bangunan baru tanpa syarat apa pun',
        'C. Memfasilitasi musyawarah terbuka bersama perwakilan paguyuban guna mendengar aspirasi mereka, memaparkan jaminan proteksi lapak serta skema tarif terjangkau, dan merancang jadwal penataan bertahap',
        'D. Meminta dukungan aparat ketertiban umum untuk memasang pagar pembatas kawasan proyek sementara terlebih dahulu lalu mengundang pengurus paguyuban berdialog di kantor dinas keesokan harinya',
        'E. Menekankan dalam surat edaran resmi bahwa seluruh pedagang wajib mendaftarkan ulang lapaknya sebelum akhir bulan apabila masih berkeinginan memperoleh kios pada bangunan pasar yang telah direvitalisasi'
      ],
      [4, 3, 5, 2, 1],
      'Kelola penolakan sosial kebijakan daerah dengan DIALOG PARTISIPATIF + JAMINAN KEADILAN (proteksi kelompok rentan lokal), hindari pendekatan koersif atau pemaksaan satu arah!'
    ],
    [
      'TKP HOTS - Harmoni & Anti-Gentrifikasi', 'tkp60-sosbud', 'SKD-TKP-X6008',
      'Setelah restrukturisasi tim unit pelayanan, Anda yang tergolong pegawai muda melek teknologi dipasangkan dengan tiga rekan senior menjelang pensiun serta satu pegawai pindahan dari daerah berbeda yang berlogat bicara keras dan lugas. Dalam dua minggu pertama, muncul gesekan halus: pegawai senior merasa terintimidasi oleh istilah asing serba cepat yang Anda pakai dalam rapat harian, sementara beberapa anggota diam-diam salah paham menganggap nada suara tegas rekan pindahan tersebut sebagai sikap kasar atau menantang atasan, sehingga komunikasi antaranggota nyaris berhenti. Langkah paling inklusif yang Anda ambil untuk menyatukan kembali tim adalah...',
      [
        'A. Meminta waktu kepada koordinator unit untuk mengusulkan pembagian peran tugas lebih jelas di mana urusan komputer diserahkan kepada staf muda dan verifikasi berkas kepada pegawai senior',
        'B. Menggunakan bahasa sederhana yang mudah dipahami bersama saat rapat, memberi ruang pengalaman senior, serta menjembatani perbedaan logat antaranggota secara hangat',
        'C. Mengajak seluruh anggota tim makan siang bersama di kantin di akhir pekan tanpa membicarakan pekerjaan kantor sedikit pun supaya suasana persaudaraan pribadi kembali cair dengan sendirinya',
        'D. Mengingatkan rekan pindahan secara pribadi agar melembutkan intonasi bicaranya saat rapat berlangsung sementara Anda mengurangi pemakaian istilah teknis asing pada paparan salindia tim',
        'E. Fokus menyelesaikan tugas bagian Anda sendiri dengan hasil terbaik terlebih dahulu sambil memberi contoh keramahan kepada rekan lain tanpa ikut campur urusan gesekan karakter anggota'
      ],
      [3, 5, 4, 2, 1],
      'Harmonis dalam keragaman generasi & budaya: adaptasikan bahasa Anda (jangan pamer jargon!), hargai pengalaman senior, dan bangun empati lintas dialek secara kolektif!'
    ],

    // TIK (2)
    [
      'TKP HOTS - TIK & Sistem Digital', 'tkp60-tik-pdp', 'SKD-TKP-X6009',
      'Kepala seksi meminta unit Anda menyusun ringkasan analisis profil seribu penerima program bantuan sosial yang memuat kolom nama lengkap, Nomor Induk Kependudukan (NIK), riwayat penyakit kronis, serta nomor rekening aktif dalam batas waktu dua jam untuk bahan rapat pimpinan mendesak. Seorang rekan sekerja mengusulkan agar tabel penuh berkas mentah tersebut langsung diunggah ke sebuah layanan situs kecerdasan buatan (AI) publik versi gratis yang sangat cepat merangkum data sekaligus membuat grafik paparan otomatis dalam tiga menit. Mengingat ketentuan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) beserta etika TIK ASN, sikap paling profesional yang Anda tempuh adalah...',
      [
        'A. Menyarankan rekan kerja tersebut menghapus kolom nama warga dahulu baru mengunggah kolom NIK, jenis penyakit, dan nominal bantuan ke situs AI publik agar identitas warga tetap terlihat aman',
        'B. Menolak situs AI publik, menganonimkan data pribadi warga di perangkat kantor, lalu mengolah ringkasan cepat memakai rumus pengolah angka internal secara tepat waktu',
        'C. Melaporkan niat rekan kerja tersebut kepada petugas keamanan informasi instansi dan bagian kepegawaian segera sebelum ia sempat membuka situs AI publik pada komputer jaringan kantor',
        'D. Menggunakan layanan AI publik berbayar pribadi Anda sendiri yang mengklaim tidak melatih model dari data masukan pengguna demi menyelamatkan jadwal dua jam rapat pimpinan hari itu',
        'E. Memohon perpanjangan tenggat waktu rapat pimpinan ke esok hari kepada kepala seksi sambil menjelaskan bahwa analisis seribu data mentah wajib diolah secara manual satu per satu tanpa aplikasi bantuan'
      ],
      [2, 5, 4, 3, 1],
      'UU PDP & Shadow AI: NIK, kesehatan (data spesifik!), & rekening HARAM masuk ke AI eksternal publik gratis maupun pribadi tanpa otorisasi! Anonimkan data & pakai tools internal terotorisasi secara cekatan!'
    ],
    [
      'TKP HOTS - TIK & Sistem Digital', 'tkp60-tik-pdp', 'SKD-TKP-X6010',
      'Pada Sabtu malam saat kantor tutup, Anda sebagai anggota tim pengelola hubungan masyarakat digital mendapat pesan darurat bahwa akun resmi media sosial instansi Anda tiba-tiba memposting tautan iklan judi daring sekaligus membalas komentar warga dengan bahasa kasar, yang ternyata berasal dari kompromi kredensial kata sandi pegawai lama yang telah dimutasi enam bulan lalu tetapi belum dicabut akses adminnya. Warganet mulai mengambil tangkapan layar dan menuduh admin instansi terlibat langsung. Tindakan darurat TIK dan komunikasi krisis paling komprehensif yang Anda jalankan adalah...',
      [
        'A. Segera menghapus unggahan tautan judi dan komentar kasar tersebut memakai ponsel pribadi lalu menutup sementara kolom komentar seluruh unggahan hingga hari Senin pagi saat admin TI masuk kantor',
        'B. Mengirim pesan peringatan segera ke grup WhatsApp internal humas dan kepala kantor guna meminta pendapat sebelum menyentuh kata sandi maupun menghapus unggahan agar jejak bukti tidak hilang',
        'C. Segera amankan akun (cabut akses akun lama, ganti sandi, aktifkan 2FA, hentikan sesi), simpan log bukti untuk eskalasi tim keamanan siber, hapus unggahan asing, dan siapkan rilis klarifikasi jujur',
        'D. Melaporkan peretasan tersebut ke penyedia platform media sosial resmi melalui formulir bantuan pusat akun sambil menonaktifkan sementara seluruh tampilan akun resmi instansi agar kerugian reputasi berhenti',
        'E. Menelusuri siapa mantan admin yang dimutasi enam bulan lalu melalui sambungan telepon pribadi untuk meminta pertanggungjawaban hukumnya sebelum mengumumkan keterangan resmi kepada publik'
      ],
      [3, 2, 5, 4, 1],
      'Penanganan insiden keamanan akun publik: hentikan kebocoran (cabut akses, ganti sandi, 2FA, kill sessions) + simpan log bukti untuk CSIRT/TI + bersihkan konten + klarifikasi transparan!'
    ],

    // Profesionalisme (3)
    [
      'TKP HOTS - Akuntabilitas & Etos Kerja', 'tkp60-profesional', 'SKD-TKP-X6011',
      'Unit Anda sedang menjalani penilaian puncak menuju predikat Wilayah Bebas dari Korupsi (WBK) yang akan diumumkan pekan depan. Pada saat menyiapkan berkas paparan capaian indeks penyelesaian pengaduan masyarakat triwulan terakhir, Anda menemukan fakta bahwa angka penyelesaian tepat waktu sesungguhnya adalah 81,5%, padahal ambang batas minimal indikator unggulan instansi yang dipromosikan atasan Anda dalam draf pidato esok pagi adalah 85%. Atasan Anda menyarankan dengan nada halus agar beberapa pengaduan yang statusnya baru dijawab normatif awal tanpa penyelesaian di lapangan dihitung saja sebagai "selesai" supaya angka 85,2% tercapai. Sikap berintegritas tertinggi yang Anda ambil adalah...',
      [
        'A. Menyampaikan kepada atasan dengan santun beserta rincian data riil bahwa angka sesungguhnya 81,5%, menyarankan pemaparan progres faktual plus rencana percepatan pengaduan tersisa',
        'B. Mematuhi arahan pimpinan unit sementara pada draf salindia paparan besok pagi dengan menyertakan catatan kaki kecil di pojok bawah halaman mengenai kategori penyelesaian awal',
        'C. Menolak perubahan angka tersebut dan langsung menghadap inspektorat pembina pengawasan internal sore ini juga untuk melaporkan adanya upaya rekayasa capaian kinerja oleh pimpinan unit',
        'D. Menyarankan agar indikator persentase triwulan terakhir tidak perlu ditampilkan pada salindia paparan utama dan diganti menampilkan angka capaian semester sebelumnya yang telah melampaui 86%',
        'E. Mengundang rekan-rekan tim penanganan pengaduan lembur semalaman ini untuk benar-benar menghubungi serta menuntaskan status seluruh aduan tersisa sebelum acara penilaian dimulai esok pagi'
      ],
      [5, 2, 3, 1, 4],
      'Akuntabilitas berintegritas: sampaikan fakta jujur secara santun ke atasan + tawarkan pelaporan progres faktual dan rencana tindak lanjut; memoles status "selesai semu" mengkhianati esensi WBK!'
    ],
    [
      'TKP HOTS - Akuntabilitas & Etos Kerja', 'tkp60-profesional', 'SKD-TKP-X6012',
      'Anda memegang dua tanggung jawab besar di instansi yang tenggat waktunya jatuh bersamaan minggu ini: memfinalisasi kerangka acuan kerja proyek layanan kesehatan dan menjadi narasumber pendampingan sistem di kecamatan binaan besok pagi. Mendadak, sore ini seorang rekan satu seksi meminta izin mengambil cuti darurat keluarga sehingga Anda diminta atasan mengambil alih rekap laporan belanja rutin bulanannya yang besok harus disetor ke bagian keuangan. Padahal akhir pekan ini Anda sudah lama menjanjikan waktu mendampingi pemeriksaan kesehatan orang tua yang tinggal di luar kota. Pengelolaan profesionalisme dan prioritas paling tepat yang Anda jalankan adalah...',
      [
        'A. Mengerjakan seluruh tiga pekerjaan kantor sekaligus hingga larut malam selama dua hari penuh dan mengabari keluarga membatalkan pendampingan pemeriksaan kesehatan orang tua demi tugas negara',
        'B. Menolak tugas tambahan rekap laporan belanja secara halus dengan alasan Anda sudah mengantongi beban dua agenda besar serta agenda pemeriksaan medis orang tua di akhir pekan yang tidak bisa digeser',
        'C. Memetakan tingkat urgensi dan estimasi durasi ketiga pekerjaan secara jujur kepada atasan untuk menyepakati prioritas atau dukungan rekan cadangan sementara Anda tetap menuntaskan poin paling kritis',
        'D. Menyelesaikan seluruh bagian pekerjaan terpenting proyek serta pendampingan kecamatan lebih dahulu sesuai jadwal, lalu mengerjakan rekap laporan belanja dengan angka perkiraan cepat supaya selesai besok',
        'E. Menyerahkan sebagian tugas penulisan kerangka acuan kerja proyek kepada pegawai magang baru di ruangan Anda agar waktu kerja Anda dapat sepenuhnya dialihkan ke rekap laporan belanja rekan'
      ],
      [4, 2, 5, 1, 3],
      'Profesionalisme berkeadaban bukan menumpuk beban membabi buta atau mengarang angka: transparan komunikasikan kapasitas & urgensi ke atasan untuk prioritas/pembagian sumber daya, tetap eksekusi optimal poin kritis!'
    ],
    [
      'TKP HOTS - Akuntabilitas & Etos Kerja', 'tkp60-profesional', 'SKD-TKP-X6013',
      'Menjelang akhir tahun anggaran di bulan November, sisa anggaran perjalanan dinas dan rapat koordinasi unit kerja masih tersisa cukup besar akibat banyak agenda sepanjang tahun berjalan secara daring. Seorang pejabat perencana keuangan mengusulkan penyelenggaraan rapat evaluasi di hotel berbintang luar provinsi lengkap dengan penambahan narasumber kehormatan agar serapan anggaran unit tercatat 98% sesuai target kinerja penyerapan, meski secara substansi seluruh materi evaluasi telah dibahas tuntas dan bisa dilakukan efisien di aula kantor sendiri. Secara aturan administrasi perjalanan dinas formal, usulan itu lolos dokumen, namun Anda melihat inefisiensi etis anggaran negara. Sikap profesional akuntabel Anda dalam forum rapat internal adalah...',
      [
        'A. Menyetujui usulan kegiatan luar kota tersebut selama seluruh pertanggungjawaban tiket, uang harian, dan kuitansi hotel dicatat seratus persen sesuai standar biaya masukan resmi tanpa pemalsuan',
        'B. Menyampaikan pandangan bahwa kinerja sejati bukan menghabiskan pagu, lalu mengusulkan efisiensi di aula kantor agar sisa dana terkelola akuntabel dan produktif sah',
        'C. Menolak menandatangani daftar hadir rapat perencanaan akhir tahun apabila lokasi tetap dipaksakan ke hotel luar kota agar nama Anda tidak ikut diperiksa dalam laporan audit efisiensi kinerja',
        'D. Mengusulkan pengalihan dana sisa perjalanan dinas tersebut secara diam-diam hari ini untuk membeli perangkat laptop baru bagi pegawai di ruangan tanpa perlu melalui proses revisi anggaran resmi',
        'E. Mengikuti keputusan mayoritas anggota rapat tanpa komentar keberatan apa pun supaya suasana kerja akhir tahun di dalam unit tetap harmonis dan terhindar dari gesekan pribadi antarpimpinan'
      ],
      [3, 5, 2, 1, 4],
      'Anti "asal habis anggaran" (budget-burning): bela akuntabilitas & value for money secara konstruktif berbasis efisiensi publik tanpa memindahkan pos dana sepihak!'
    ],

    // Anti Radikalisme (2)
    [
      'TKP HOTS - Moderasi & Pencegahan Dini', 'tkp60-radikal', 'SKD-TKP-X6014',
      'Kantor Anda baru menerima dua belas CPNS muda dari berbagai daerah. Sebulan berjalan, seorang alumni senior mengajak para CPNS baru mengikuti grup kajian akhir pekan di luar jadwal kerja resmi. Awalnya materi kajian berisi pengembangan diri, namun seorang CPNS melapor kepada Anda sebagai mentor pembimbing bahwa pembicara di dua pertemuan terakhir mulai menanamkan narasi bahwa kepatuhan pada hukum positif dan konstitusi RI wajib ditolak apabila dianggap tidak sesuai doktrin kelompok eksklusif mereka serta menganjurkan penghindaran upacara kebangsaan. Sikap pembinaan dan pencegahan dini paling tepat yang Anda tempuh adalah...',
      [
        'A. Segera memerintahkan seluruh dua belas CPNS baru keluar secara serentak hari ini juga dari grup kajian alumni tersebut serta memblokir nomor telepon senior penyelenggara kajian agar pengaruh terputus langsung',
        'B. Mengamankan bukti pesan tanpa menyebarkannya ke media sosial, berdialog penguatan ideologi Pancasila dengan para CPNS baru, lalu melapor berjenjang ke pimpinan/APIP',
        'C. Mendatangi langsung lokasi forum kajian akhir pekan tersebut seorang diri guna mendebat terbuka argumen sang pembicara di hadapan para CPNS baru supaya kekeliruan pemahamannya terbantahkan seketika',
        'D. Menunggu dan mengamati perkembangan situasi selama dua bulan ke depan terlebih dahulu untuk memastikan apakah para CPNS baru tersebut benar-benar mulai menolak tugas kedinasan atau sekadar menyimak materi',
        'E. Menyarankan secara pribadi kepada CPNS pelapor agar fokus bekerja sesuai uraian tugas masing-masing dan cukup menolak ajakan diskusi ideologis tanpa perlu memperbesar persoalan menjadi laporan resmi ke pimpinan'
      ],
      [4, 5, 3, 2, 1],
      'Deteksi dini perekrutan ekstremis: lindungi/edukasi CPNS baru secara tenang + simpan bukti tertutup (tanpa viral) + eskalasi berjenjang ke pimpinan/APIP untuk penanganan institusional!'
    ],
    [
      'TKP HOTS - Moderasi & Pencegahan Dini', 'tkp60-radikal', 'SKD-TKP-X6015',
      'Menjelang proses seleksi terbuka jabatan pimpinan tinggi di daerah, beredar pesan berantai di beberapa grup pegawai yang menuduh salah satu kandidat kuat berasal dari kelompok etnis dan keyakinan minoritas sehingga tidak layak memimpin daerah mayoritas, dibumbui kutipan ayat yang dipotong di luar konteks oleh seorang pegawai senior berpengaruh di dinas. Sebagian rekan satu ruangan Anda ikut terpengaruh dan ragu untuk bekerja sama jika kandidat tersebut kelak terpilih. Sebagai ASN yang menjunjung moderasi, sistem merit, dan wawasan kebangsaan, tindakan paling berkarakter yang Anda lakukan adalah...',
      [
        'A. Memilih bersikap netral dengan tidak ikut menyebarkan pesan bernada sentimen identitas tersebut, menghapus pesannya dari ponsel, dan fokus menyelesaikan tugas rutin tanpa mencampuri dinamika seleksi jabatan',
        'B. Meluruskan secara santun bahwa seleksi ASN menganut sistem merit tanpa diskriminasi SARA, memutus pesan provokatif, lalu melapor lewat kanal pengawasan resmi',
        'C. Mengambil tangkapan layar percakapan yang dikirim pegawai senior tersebut lalu membagikannya ke grup alumni angkatan CPNS Anda untuk menanyakan apakah tindakan demikian tergolong pelanggaran disiplin berat',
        'D. Menyampaikan balasan komentar pendek di grup pegawai dengan mengingatkan agar rekan-rekan tidak mudah memercayai pesan berantai tanpa mengecek lebih lanjut latar belakang pengirim maupun isi aturan kepegawaiannya',
        'E. Mengajak beberapa rekan muda sepemikiran menyusun tulisan opini tandingan membela hak minoritas yang diposting di seluruh akun media sosial pribadi kalian masing-masing tanpa berkoordinasi dengan unit pengawasan'
      ],
      [3, 5, 1, 4, 2],
      'Anti-radikalisme & intoleransi identitas ASN: luruskan prinsip Sistem Merit & Bhinneka Tunggal Ika secara santun, putus rantai provokasi, dan gunakan jalur pengawasan resmi bila terus berlanjut!'
    ]
  ];

  window.registerCPNSQuestions({ packId: 'skd_hots_bkn_twk_v60', bucket: 'SKD_TWK', questions: mkMc('SKD_TWK', 'TWK', TWK_V60) });
  if (TIU_V60.length) window.registerCPNSQuestions({ packId: 'skd_hots_bkn_tiu_v60', bucket: 'SKD_TIU', questions: mkMc('SKD_TIU', 'TIU', TIU_V60) });
  if (TKP_V60.length) {
    window.registerCPNSQuestions({
      packId: 'skd_hots_bkn_tkp_v60',
      bucket: 'SKD_TKP',
      questions: TKP_V60.map(([sub, fam, id, q, options, scores, trick]) => ({
        id,
        examType: 'SKD_TKP',
        category: 'TKP',
        sub,
        fam,
        q,
        options,
        ans: scores.indexOf(5),
        scores,
        trick,
        explanation: `Skor 5 terletak pada pilihan ${['A', 'B', 'C', 'D', 'E'][scores.indexOf(5)]}: ${trick}`,
        level: 'HOTS',
        practice: 'GOCPNS'
      }))
    });
  }
})();
