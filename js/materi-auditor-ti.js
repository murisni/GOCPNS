/* Materi SKB Auditor Ahli Pertama BPKP dan penerapan audit pada lingkungan TI. */
(function () {
  const sources = {
    cat: ['Surat PANRB B/5457/M.SM.01.00/2024 · jabatan nomor 60', window.CPNSKisi2026.auditorSource],
    seleksi: ['Pengumuman BPKP KP.00.01/PENG-2/SU/02/2026 · salinan halaman 4', 'https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=4'],
    formasi: ['Lampiran I Pengumuman BPKP · Rumpun Teknologi Informasi', 'https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=8'],
    portal: ['Pengumuman resmi BPKP TA 2026', 'https://www.bpkp.go.id/id/pengumuman/X69D/pengumuman-seleksi-cpns-bpkp-ta-2026'],
    format: ['KepmenPANRB 674/2026 · ketentuan CAT SKB', 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=20'],
    saipi: ['SAIPI 2021 · PER-01/AAIPI/DPN/2021', 'https://itjen.kemenperin.go.id/assets/regulasi_doc/2021_Pedoman_Standar%20Audit%20Intern%20Pemerintah%20Indonesia.pdf'],
    jadwal: ['BPKP · Urutan kegiatan SKB non-CAT 2024', 'https://www.bpkp.go.id/assets/pengumuman/file/1/20241121102002%20Lampiran%20II%20Urutan%20Kegiatan%20SKB%20Non%20CAT.pdf'],
    peran: ['Standar kompetensi Auditor Ahli Pertama · SKJ.18/2022', 'https://bkpsdmd.tanjabtimkab.go.id/media/file/2025/09/04/86_kepmenpan-rb-skj-18-2022.pdf#page=40'],
    kka: ['Pusdiklatwas BPKP · Penyusunan Kertas Kerja Audit Intern', 'https://pusdiklatwas.bpkp.go.id/katalog/penyusunan-kertas-kerja-audit-intern'],
    cacm: ['BPKP · Penerapan continuous auditing dan continuous monitoring', 'https://bpkp.go.id/id/unitKerja/8/berita/plnm/klhbplh-lakukan-benchmarking-penerapan-cacm-ke-inspektorat-bpkp'],
    eaudit: ['BPKP · E-audit pengadaan', 'https://www.bpkp.go.id/id/berita/31Ek/cegah-korupsi-pengadaan-bpkp-dorong-apip-daerah-optimalkan-e-audit'],
    etika: ['AAIPI · KP3IP dan SAIPI 2021', 'https://aaipi.or.id/content/aaipi-gelar-webinar-refreshment-standar-audit-kp3ip-dan-saipi-2021'],
    kompetensi: ['KepmenPANRB SKJ.18/2022 · Standar Kompetensi Jabatan Fungsional Auditor', 'https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-18-tahun-2022-tentang-1599'],
    spip: ['PP 60/2008 · SPIP', 'https://jdih.kemenkeu.go.id/api/download/fulltext/2008/60tahun2008pp.htm'],
    bpkp: ['Perpres 2/2025 · perubahan kedua atas Perpres 192/2014', 'https://peraturan.bpk.go.id/Details/314633/perpres-no-2-tahun-2025'],
    pelatihan: ['Pusdiklatwas BPKP · Evaluasi Tata Kelola TI dan Audit TIK', 'https://pusdiklatwas.bpkp.go.id/index.php/news/2025-03-05/itjen-pekerjaan-umum-gandeng-pusdiklatwas-bpkp-untuk-peningkatan-kompetensi-pengawasan'],
    spbe: ['Perpres 95/2018 · SPBE', 'https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018'],
    arsitektur: ['Perpres 132/2022 · Arsitektur SPBE Nasional', 'https://peraturan.bpk.go.id/Details/233483/perpres-no-132-tahun-2022'],
    auditTik: ['Permenkominfo 16/2022 · Kebijakan Umum Penyelenggaraan Audit TIK', 'https://jdih.komdigi.go.id/produk_hukum/katalog/850'],
    keamanan: ['Peraturan BSSN 4/2021 · Manajemen Keamanan Informasi SPBE', 'https://peraturan.bpk.go.id/Details/174275/peraturan-bssn-no-4-tahun-2021'],
    auditKeamanan: ['Peraturan BSSN 8/2024 · Audit Keamanan SPBE', 'https://peraturan.bpk.go.id/Details/309821/peraturan-bssn-no-8-tahun-2024'],
    pdp: ['UU 27/2022 · Pelindungan Data Pribadi, Pasal 46', 'https://peraturan.bpk.go.id/Home/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf#page=19'],
    kontrol: ['NIST SP 800-53 Rev. 5 · referensi teknis kontrol', 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'],
    ujiKontrol: ['NIST SP 800-53A Rev. 5 · referensi teknis pengujian kontrol', 'https://csrc.nist.gov/pubs/sp/800/53/a/r5/final'],
    pbj: ['JDIH LKPP · konsolidasi Perpres PBJ hingga Perpres 46/2025', 'https://jdih.lkpp.go.id/regulation/konsolidasi/konsolidasi-nomor-46-tahun-2025'],
    pengawasanPbj: ['Peraturan BPKP 6/2026 · Pengawasan Intern PBJ Pemerintah', 'https://peraturan.bpk.go.id/Details/359823/peraturan-bpkp-no-6-tahun-2026-pedoman-pengawasan-intern-pengadaan-barangjasa-pe']
  };
  const studyLinks = [
    ['Kisi-kisi SKB Auditor TA 2024 · nomor 60', sources.cat[1]],
    ['Standar Audit Intern Pemerintah Indonesia (SAIPI)', 'https://itjen.kemenperin.go.id/public-regulasi/standar-audit-intern-pemerintah-indonesia'],
    ['Kebijakan Umum Penyelenggaraan Audit TIK', sources.auditTik[1]]
  ];
  const guideId = 'aud-bpkp-peta-skb-ti';
  const topicId = slug => 'aud-bpkp-ti-' + slug;
  const family = (slug, page) => 'aud-ti-' + slug + '-' + page;
  const ref = key => '<a href="' + sources[key][1] + '" target="_blank" rel="noopener noreferrer">' + sources[key][0] + '</a>';
  const refs = keys => '<p><strong>Rujukan</strong> · ' + keys.map(ref).join(' · ') + '</p>';
  const link = (id, label) => '<a href="#/materi/' + id + '">' + label + '</a>';
  const lesson = (main, example, remember) =>
    '<p>' + main + '</p><p><strong>Contoh dibahas.</strong> ' + example + '</p><p><strong>Cara memilih jawaban.</strong> ' + remember + '</p>';
  const modules = [
    ['etika', 'Standar, Etika, dan Peran Auditor',
      'Piagam, objektivitas, penjaminan mutu, dan batas pemberian saran.',
      [
        ['Mandat, standar, dan mutu audit', ['saipi', 'spip', 'bpkp', 'kompetensi'],
          lesson('Piagam menetapkan mandat, akses, dan tanggung jawab pengawasan intern. Standar atribut membahas kedudukan, objektivitas, kompetensi, dan kualitas. Standar kinerja mengatur cara fungsi dikelola dan bagaimana penugasan direncanakan, dikerjakan, dilaporkan, serta ditindaklanjuti. Penjaminan mutu mencakup pemantauan internal serta penilaian eksternal yang independen.',
            'Pemeriksaan KKA oleh ketua tim membantu mutu penugasan. Telaah sejawat eksternal menilai kesesuaian praktik fungsi audit dengan standar. Gunakan keduanya untuk melihat masalah pada tingkat yang berbeda.',
            'Tentukan apakah soal menanyakan mandat fungsi, mutu fungsi, atau kecukupan bukti satu penugasan. Pilih prosedur yang menjawab tingkat tersebut.')],
        ['Objektivitas, kompetensi, dan kerahasiaan', ['saipi', 'etika', 'pdp'],
          lesson('Ungkap gangguan objektivitas aktual, potensial, maupun yang tampak. Jika pernah bertanggung jawab atas operasi dalam satu tahun sebelumnya, objektivitas untuk memberi asurans atas operasi itu dianggap terganggu. Kompetensi tim dapat dilengkapi ahli tanpa memindahkan tanggung jawab simpulan. Batasi data yang diambil, penerima, dan masa penyimpanan sesuai mandat.',
            'Auditor baru sebelumnya menyetujui akses admin pada sistem yang akan diaudit. Ia menyampaikan riwayat perannya kepada pimpinan APIP sehingga pekerjaan asurans dialihkan ke personel yang objektif.',
            'Jika pilihan menawarkan pernyataan bebas konflik saja, cari tindakan yang benar-benar menanggulangi gangguan. Untuk bukti sensitif, pakai kanal dan repositori resmi dengan akses terbatas.')],
        ['Asurans, konsultansi, dan tiga lini', ['saipi', 'spip'],
          lesson('Asurans menilai bukti terhadap kriteria dan menyampaikan simpulan. Konsultansi memberi saran dengan ruang lingkup yang disepakati. Manajemen menjalankan dan memiliki risiko serta kontrolnya. Fungsi risiko atau kepatuhan membantu dan memantau manajemen. APIP memberi penilaian independen.',
            'Tim TI meminta APIP menjadi penyetuju setiap perubahan produksi. APIP dapat memberi saran mengenai persetujuan dan pemisahan tugas. Persetujuan penerapan tetap dipegang manajemen.',
            'Cari pihak yang memutuskan atau menjalankan kontrol. Auditor dapat mengevaluasi atau memberi masukan sambil menjaga independensi penugasan berikutnya.')]
      ]],
    ['risiko', 'Perencanaan Audit, Proses Bisnis, dan SPIP',
      'Dari sasaran layanan ke Audit Universe, PKPT, matriks risiko-kontrol, dan program kerja.',
      [
        ['Audit Universe, PKPT, dan program penugasan', ['cat', 'saipi'],
          lesson('Audit Universe memetakan objek yang bisa diaudit, seperti proses, layanan, aplikasi, vendor, atau proyek. PKPT memilih penugasan berdasarkan risiko dan kapasitas. Program kerja audit menetapkan tujuan, kriteria, prosedur, sumber, periode, dan penanggung jawab pengujian untuk satu penugasan.',
            'Daftar aplikasi memuat portal hibah, persediaan, dan pengaduan. Portal hibah diprioritaskan karena nilai dana dan pergantian sistem. Untuk memeriksanya, tulis langkah rekonsiliasi penetapan penerima hingga pembayaran, disertai populasi dan kriteria.',
            'Objek yang mungkin diaudit → daftar universe. Prioritas setahun → PKPT. Cara membuktikan risiko pada objek terpilih → program penugasan.')],
        ['Proses bisnis dan matriks risiko-kontrol', ['spip', 'saipi'],
          lesson('Ikuti arus transaksi sejak pemicu sampai hasil, termasuk transfer data, antrean gagal, pengecualian, serta aktor. Rumuskan risiko sebagai kejadian yang dapat mengganggu sasaran. Matriks mengaitkan sasaran, risiko, kontrol, pemilik, bukti, dan pengujian. Risiko inheren dinilai sebelum kontrol yang diperhitungkan. Risiko residual adalah yang masih tersisa sesudahnya.',
            'Pembayaran bantuan harus satu kali per penetapan. Risiko timbul saat koneksi putus dan operator mengirim ulang. Kontrol memakai referensi pembayaran unik. Uji pesan yang diterima ulang dan rekonsiliasi transaksi yang gagal di kedua sistem.',
            'Baca sasaran proses dulu. Jika opsi hanya membesarkan ukuran sampel, pastikan prosedurnya menguji penyebab dan risiko yang benar.')],
        ['Desain, pelaksanaan, pengujian, dan SPIP', ['spip', 'saipi', 'ujiKontrol'],
          lesson('Walkthrough mengikuti satu transaksi untuk memahami rancangan dan keberadaan kontrol. Bukti atas periode dan sampel yang memadai diperlukan untuk efektivitas operasional. Uji kontrol menilai apakah kontrol dijalankan. Uji substantif memeriksa transaksi, saldo, atau keluaran secara langsung. Lima unsur SPIP mencakup lingkungan pengendalian, penilaian risiko, kegiatan pengendalian, informasi dan komunikasi, serta pemantauan.',
            'SOP mewajibkan pencocokan tiga dokumen sebelum bayar. Lihat konfigurasi dan satu transaksi untuk menilai rancangan. Ambil sampel transaksi sepanjang periode, termasuk pengecualian, untuk menguji pelaksanaan. Jika kontrol lemah, sesuaikan uji substantif sesuai risiko.',
            'Wawancara dan SOP membantu memahami proses. Untuk menyimpulkan efektivitas, cari bukti transaksi, waktu pelaksanaan, dan tindak lanjut pengecualian.')]
      ]],
    ['spbe', 'Tata Kelola TI, SPBE, dan Audit TIK',
      'Cakupan audit, arsitektur pemerintah digital, tata kelola layanan, dan risiko integrasi.',
      [
        ['Tiga cakupan audit TIK SPBE', ['spbe', 'auditTik', 'auditKeamanan', 'pelatihan'],
          lesson('Audit TIK pada SPBE mencakup infrastruktur, aplikasi, dan keamanan. Identifikasi objek serta tujuan uji sebelum memilih kriteria dan pelaksana sesuai ketentuan. Evaluasi tata kelola, asesmen risiko, dan audit keamanan formal memiliki mandat serta keluaran berbeda.',
            'Ruang server tidak memiliki pemantauan lingkungan. Itu masalah infrastruktur. Modul validasi penerima manfaat menghasilkan dua akun aktif untuk satu identitas. Itu masalah fungsional aplikasi. Log administratif dapat dihapus oleh pengguna yang dipantau. Itu masalah keamanan kontrol.',
            'Baca tujuan utama kasus. Satu layanan bisa punya temuan pada ketiga cakupan. Pastikan lingkup dan kewenangan sesuai jenis penugasan.')],
        ['Arsitektur, interoperabilitas, dan data acuan', ['spbe', 'arsitektur'],
          lesson('Baca arsitektur melalui proses bisnis, data dan informasi, layanan, aplikasi, infrastruktur, dan keamanan. Integrasi membutuhkan definisi data, pemilik, aturan pertukaran, dan penanganan kegagalan. Data acuan dan riwayat perubahan membantu menjaga konsistensi. Ukur layanan dari hasil yang dirasakan pengguna.',
            'Dua sistem memberi definisi berbeda untuk status “diterima”. Auditor meminta kamus data, pemetaan status, aturan penolakan pesan, dan hasil rekonsiliasi. Dengan itu tim menilai apakah layanan lintas sistem benar-benar konsisten.',
            'Koneksi berhasil hanya membuktikan pertukaran. Cek apakah data cocok, lengkap, dan bisa ditelusuri sampai proses yang menggunakan data.')],
        ['Manajemen TI, sasaran layanan, dan indikator', ['spbe', 'arsitektur', 'saipi'],
          lesson('Uji apakah keputusan TI mendukung layanan, siapa penanggung jawabnya, dan bagaimana manfaat dipantau. Inventaris aset, penanggung jawab layanan, manajemen risiko, dan ukuran hasil membantu auditor menentukan pekerjaan. Kerangka teknis dapat menjadi referensi jika cocok dengan lingkup dan kriteria.',
            'Proyek digital melaporkan semua aplikasi sudah terpasang. Target program adalah menurunkan waktu layanan dari lima hari menjadi dua hari. Auditor membandingkan waktu penyelesaian sebelum dan sesudah, menilai kualitas data, lalu memeriksa apakah perubahan dapat dijelaskan.',
            'Bedakan keluaran proyek seperti jumlah aplikasi, mutu operasional seperti ketersediaan, dan hasil kebijakan seperti waktu layanan.')],
      ]],
    ['akses', 'Pengendalian Umum TI · Akses dan Perubahan',
      'ITGC, siklus akun, hak istimewa, log, dan rilis aplikasi.',
      [
        ['Akun, hak minimum, dan pemisahan tugas', ['spip', 'keamanan', 'kontrol'],
          lesson('Pengendalian umum TI atau ITGC menyokong banyak aplikasi. Rancang persetujuan akun menurut peran, hak minimum, pembatasan fungsi yang bertentangan, pemeriksaan akses berkala, dan pencabutan saat pindah atau keluar. MFA melindungi autentikasi. Otorisasi tetap menentukan tindakan yang dapat dilakukan.',
            'Operator bisa mendaftarkan vendor dan menyetujui pembayaran. Cocokkan peran efektif dengan matriks pemisahan tugas, uji transaksi yang ia proses, dan cek apakah kontrol kompensasi melakukan reviu independen.',
            'Cocokkan populasi akun dengan data pegawai, kontraktor, serta akun layanan. Uji kapan hak dicabut dan apakah hak benar-benar hilang.')],
        ['Akun istimewa dan keandalan log', ['keamanan', 'auditKeamanan', 'kontrol'],
          lesson('Gunakan akun admin bernama atau keterlacakan melalui brankas akses, persetujuan akses, pemantauan penggunaan, dan pengelolaan akun darurat. Jejak log yang andal mencatat identitas, waktu, kejadian, hasil, dan objek serta terlindungi dari perubahan oleh pihak yang dipantau.',
            'Admin basis data dapat menghapus log lokal. Auditor mencocokkan tindakan sensitif dengan log yang dikirim ke sistem terpisah, menilai akses penyimpanan log, sinkronisasi waktu, cakupan, dan retensi.',
            'Keberadaan log belum cukup. Uji sumber dan cakupan, perlindungan, serta siapa yang menelaah dan menyelesaikan peringatan.')],
        ['Perubahan normal dan perubahan darurat', ['keamanan', 'kontrol', 'ujiKontrol'],
          lesson('Perubahan yang baik memiliki penilaian risiko, tiket, persetujuan, pengujian, pemisahan lingkungan, rilis terkendali, dan rencana pemulihan. Perubahan darurat bisa mempercepat proses melalui jalur yang ditetapkan. Catat alasan dan lakukan reviu pascarilis.',
            'Auditi memberikan daftar tiket yang semuanya disetujui. Auditor mengambil log deployment sebagai populasi pembanding untuk menemukan rilis tanpa tiket, lalu mencocokkan persetujuan, hasil pengujian, dan siapa yang menerapkan perubahan.',
            'Gunakan populasi perubahan yang benar-benar masuk produksi. Daftar tiket saja bisa menghilangkan justru perubahan yang ingin ditemukan.')]
      ]],
    ['aplikasi', 'Pengendalian Aplikasi, Basis Data, dan Integrasi',
      'Validasi masukan, otorisasi transaksi, rekonsiliasi, dan keandalan laporan.',
      [
        ['Masukan, proses, keluaran, dan master data', ['spip', 'kontrol'],
          lesson('Kontrol masukan memvalidasi identitas, format, batas nilai, dan keunikan. Kontrol pemrosesan menjaga urutan, perhitungan, dan otorisasi. Kontrol keluaran menguji kelengkapan, rekonsiliasi, dan distribusi. Perubahan data induk perlu persetujuan dan riwayat karena memengaruhi banyak transaksi.',
            'Perubahan rekening penyedia sebelum bayar menambah risiko salah tujuan. Pisahkan pengubah dan penyetuju, verifikasi melalui sumber independen, dan cocokkan riwayat data induk dengan pembayaran pertama setelah perubahan.',
            'Pilih kontrol pada titik proses yang menyebabkan masalah. Tinjau juga apakah kontrol dapat dilewati melalui impor atau antarmuka.')],
        ['Integrasi dan integritas transaksi', ['arsitektur', 'kontrol'],
          lesson('Satu nomor referensi bisnis membantu mengenali pengiriman ulang. Rekonsiliasi membandingkan jumlah, nilai, status, dan identitas transaksi antar sistem. Tangani pesan gagal dan pending dengan pemilik yang jelas, pencatatan hasil, serta rekonsiliasi ulang setelah perbaikan.',
            'Antarmuka mengirim 1.000 penetapan dan penerima mencatat 998. Telusuri dua referensi yang hilang, cek antrean gagal, dan periksa apakah pengiriman ulang menghasilkan ganda sebelum memutuskan tindak lanjut.',
            'Angka total sama bisa menyembunyikan transaksi hilang yang diimbangi transaksi ganda. Uji per kunci bisnis dan jumlah nilai.')],
        ['Keandalan laporan dan jejak perubahan data', ['saipi', 'ujiKontrol'],
          lesson('Informasi yang dihasilkan aplikasi perlu diuji terhadap tujuan audit. Periksa sumber, filter, periode, zona waktu, parameter, versi, dan hak mengubah data. Uji kelengkapan dan akurasi dengan kontrol total, rekonsiliasi ke sumber, dan perhitungan ulang pada sampel.',
            'Laporan tunggakan mencakup status “aktif” saja. Transaksi yang berubah status setelah akhir bulan hilang dari hasil. Uji aturan tanggal efektif dan bandingkan dengan data sumber pada tanggal pelaporan.',
            'Sebelum mengandalkan angka dashboard, pastikan definisi dan populasi cocok dengan yang ditanya. Cetak laporan ulang dengan parameter yang terdokumentasi.')]
      ]],
    ['operasi', 'Operasi TI, Keamanan, Privasi, dan Pemulihan',
      'Ketersediaan layanan, pengendalian keamanan, insiden, dan bukti uji pemulihan.',
      [
        ['Cadangan, uji pemulihan, RTO, dan RPO', ['keamanan', 'kontrol'],
          lesson('RTO adalah sasaran waktu pemulihan layanan setelah gangguan. RPO adalah batas kehilangan data yang ditoleransi, diukur sebagai interval waktu. Inventaris dependensi, isolasi cadangan, akses, serta latihan pemulihan membantu menilai klaim kesiapan.',
            'Gangguan pukul 10.00, data terakhir yang berhasil dipulihkan pukul 09.30, dan layanan tersedia pukul 13.00. Kehilangan data 30 menit dan pemulihan tiga jam. Untuk sasaran RPO satu jam dan RTO dua jam, hanya sasaran kehilangan data yang terpenuhi.',
            'Nilai waktu dari gangguan ke layanan siap untuk RTO. Bandingkan titik data yang pulih dengan awal gangguan untuk RPO. Uji pemulihan penuh lebih kuat daripada status “backup berhasil”.')],
        ['Operasi keamanan, deteksi insiden, dan pemeriksaan log', ['keamanan', 'auditKeamanan', 'kontrol'],
          lesson('Tujuan keamanan mencakup kerahasiaan, integritas, dan ketersediaan. Nilai inventaris aset, konfigurasi, pembaruan, pemisahan jaringan, pemantauan, serta respons insiden. Dari satu alert, telusuri klasifikasi, eskalasi, langkah pembatasan, pemulihan, bukti, dan pembelajaran pascainsiden.',
            'Laporan keamanan menyatakan seluruh server dipantau. Tim membandingkan inventaris aset dengan daftar sumber log, memeriksa apakah log masih diterima, dan menelusuri alert aktual ke tiket serta tindakan yang tercatat.',
            'Periksa jangkauan kontrol dan efektivitas tindakan. Alat terpasang dan jumlah alert tinggi belum cukup menunjukkan insiden ditangani.')],
        ['Pelindungan data pribadi dan penanganan insiden', ['pdp', 'keamanan'],
          lesson('Uji tujuan pemrosesan, pembatasan akses, kebutuhan data, retensi, penghapusan, serta tanggung jawab pengendali dan prosesor. Dalam kegagalan pelindungan data pribadi, Pasal 46 mewajibkan pengendali menyampaikan pemberitahuan tertulis kepada Subjek Data Pribadi dan lembaga paling lambat 3 × 24 jam.',
            'Penyedia melaporkan dokumen warga dapat diakses oleh pihak yang tidak berhak. Tim audit menilai bukti waktu, cakupan dampak, pembatasan akses, jalur pelaporan kepada pengendali, dan dokumentasi notifikasi sesuai aturan.',
            'Baca siapa yang punya kewajiban pada kasus. Lindungi bukti dan koordinasikan respons dengan penanggung jawab. Cek tenggat serta isi notifikasi pada aturan yang berlaku.')]
      ]],
    ['data', 'TABK, Analitik Data, dan Risiko Fraud',
      'Teknik audit berbantuan komputer, kualitas data, analisis red flag, dan audit berkelanjutan.',
      [
        ['Ekstraksi, kualitas, dan keterulangan', ['saipi', 'ujiKontrol'],
          lesson('Untuk analitik, catat sistem sumber, periode, kolom, versi, filter, kueri dan batasan. Periksa jumlah baris, jumlah rupiah, kunci unik, nilai kosong, dan kesesuaian dengan laporan sumber. Simpan catatan langkah analisis agar pereviu dapat mengulangnya. Gunakan salinan yang terkontrol sesuai kebutuhan.',
            'Baris transaksi melonjak setelah digabung dengan tabel histori alamat pemasok. Periksa kardinalitas penggabungan, pilih versi alamat yang berlaku pada tanggal transaksi, dan cocokkan kembali jumlah dan nilai setelah penggabungan.',
            'Validasi populasi sebelum menafsirkan anomali. Perubahan jumlah baris bisa berasal dari logika pengolahan, bukan kejadian di proses bisnis.')],
        ['Duplikasi, celah, sampling, dan fraud', ['saipi', 'pengawasanPbj'],
          lesson('Kunci uji duplikasi harus sesuai tujuan, misalnya gabungan penyedia, nomor tagihan, dan jenis transaksi. Celah nomor hanya bermakna jika urutan semestinya lengkap. Untuk uji kepatuhan gunakan sampel yang menjawab tujuan. Red flag mengarahkan penelusuran. Untuk simpulan fraud diperlukan bukti serta proses sesuai mandat.',
            'Nomor faktur sama muncul untuk dua vendor, tetapi setiap vendor punya pola nomor sendiri. Kelompokkan per vendor, normalkan variasi format, dan telusuri kelompok duplikat ke sumber pembayaran serta dokumen koreksi.',
            'Periksa alternatif yang sah seperti cicilan, pembatalan, atau pengiriman ulang. Bedakan indikasi, penyimpangan yang terbukti, dampak, dan dugaan kecurangan.')
          + '<p><strong>Latihan TABK.</strong> Dalam tabel pembayaran yang sudah direkonsiliasi, kelompokkan transaksi berstatus cair menurut penyedia dan nomor tagihan. Saring kelompok dengan jumlah baris di atas satu. Simpan ID transaksi anggota setiap kelompok agar bisa ditelusuri ke dokumen pembatalan atau cicilan.</p>'
          + '<pre><code>SELECT penyedia_id, nomor_tagihan, COUNT(*) AS jumlah\nFROM pembayaran\nWHERE status = \'cair\'\nGROUP BY penyedia_id, nomor_tagihan\nHAVING COUNT(*) &gt; 1;</code></pre>'
          + '<p>Tentukan periode ekstrak, normalisasi format nomor tagihan yang relevan, dan periksa nilai kosong terlebih dahulu. Hasil kueri ini adalah populasi calon pengecualian untuk diuji.</p>'],
        ['Audit berkelanjutan dan perubahan metodologi', ['cat', 'saipi', 'pelatihan'],
          lesson('Audit berbasis risiko menyesuaikan sasaran dan uji dengan perubahan lingkungan. Analitik bisa mencakup seluruh data yang tersedia setelah divalidasi. Audit berkelanjutan mengulang pengujian secara periodik dengan tindak lanjut. Pemantauan operasional atas pengecualian adalah tanggung jawab manajemen.',
            'Portal pengadaan menghasilkan daftar perubahan data vendor setiap hari. Manajemen menindaklanjuti peringatan. APIP menilai desain alert, keandalan cakupan, kualitas penyelesaian pengecualian, dan secara mandiri menguji pola yang relevan.',
            'Pisahkan alat analitik dari metode penugasan. Ukur cakupan data, kualitas aturan, dan cara peringatan berubah menjadi bukti yang layak.')]
      ]],
    ['vendor', 'Audit Pengadaan TI, Proyek, dan Penyedia',
      'Kebutuhan, kontrak, penerimaan hasil, SLA, cloud, dan pengalihan layanan.',
      [
        ['Pengadaan TI dan risiko penguncian penyedia', ['pbj', 'pengawasanPbj'],
          lesson('Uji keterkaitan kebutuhan dengan spesifikasi, kewajaran dasar perkiraan biaya, dan bukti perubahan kontrak. Periksa persyaratan yang membatasi persaingan, biaya siklus hidup, hak dan akses sesuai kontrak, dokumentasi, serta kemampuan pindah penyedia.',
            'Aplikasi hanya bisa mengekspor data dalam format tertutup. Auditor membandingkan persyaratan portabilitas pada dokumen awal dengan kontrak, menguji ekspor serta pemulihan pada uji penerimaan, dan menilai dampaknya terhadap layanan.',
            'Cari kriteria yang disetujui dan bukti yang bisa diuji. Faktor teknis seperti format tertutup menjadi relevan jika terkait tujuan, risiko, atau kewajiban kontrak.')],
        ['Penerimaan, pembayaran, dan ukuran layanan', ['pbj', 'pengawasanPbj', 'saipi'],
          lesson('Bandingkan kontrak dan addendum, keluaran, hasil uji penerimaan pengguna (UAT), berita acara, laporan layanan, dan pembayaran. Uji parameter SLA seperti jendela pengukuran, pengecualian, sumber data, dan dampak layanan.',
            'Pembayaran termin sudah jatuh tempo, tetapi salah satu fitur yang disyaratkan gagal UAT. Cocokkan syarat penerimaan dan pembayaran, telusuri hasil uji independen serta perubahan yang disetujui, lalu tentukan selisih kondisi terhadap kriteria.',
            'Berita acara memberi jejak persetujuan. Untuk menilai pemenuhan kontrak, telusuri bukti hasil yang mendasarinya dan uji persyaratan penting.')],
        ['Cloud dan pembagian tanggung jawab', ['keamanan', 'kontrol', 'pengawasanPbj'],
          lesson('Tentukan siapa yang mengelola identitas, konfigurasi, log, pencadangan, insiden, dan pemrosesan data untuk model layanan yang dipakai. Tinjau SLA, akses audit, penggunaan subpenyedia, dan mekanisme pengembalian serta penghapusan data saat kontrak berakhir.',
            'Penyedia menjamin infrastruktur tersedia. Pengaturan akun admin aplikasi tetap milik instansi. Auditor mencocokkan tanggung jawab kontraktual dengan konfigurasi aktual, laporan penyedia, dan kontrol yang wajib dijalankan instansi.',
            'Laporan pihak ketiga hanya mendukung komponen dan periode yang tercakup. Uji kontrol instansi dan kesenjangan cakupan secara terpisah.')]
      ]],
    ['bukti', 'Bukti Digital, Buku Audit, KKA, dan Temuan',
      'Menyusun jejak pengujian yang dapat direviu dari data sumber sampai tindak lanjut.',
      [
        ['Memilih bukti digital yang memadai', ['saipi', 'ujiKontrol'],
          lesson('SAIPI 2310 menuntut informasi cukup, andal, relevan, dan bermanfaat. Tangkapan layar bisa membantu, tetapi bukti transaksi atau konfigurasi perlu sumber, periode, dan keterlacakan. Untuk bukti sensitif, catat pengambil, waktu, asal, perpindahan, dan integritas salinan menurut prosedur.',
            'Tangkapan layar menunjukkan akun pegawai nonaktif. Untuk menilai apakah pencabutan tepat waktu, cocokkan tanggal berakhirnya pekerjaan, log penonaktifan, dan riwayat akses setelah tanggal itu.',
            'Tentukan klaim mana yang mau dibuktikan. Pilih bukti yang langsung menjawabnya serta andal untuk periode dan populasi yang diperiksa.')],
        ['Buku Audit, referensi silang, dan reviu', ['cat', 'saipi'],
          lesson('Berkas penugasan menghubungkan program, daftar KKA, hasil uji, bukti, simpulan, serta jejak reviu. KKA mencatat tujuan, kriteria, populasi, sampel, prosedur, hasil, simpulan, dan pihak yang bertanggung jawab. Atur penyimpanan dan akses sesuai pedoman instansi.',
            'KKA A-03 menelusuri lima rilis ke log dan tiket. Dua rilis tanpa persetujuan dicatat dengan referensi masing-masing. Temuan LHA menunjuk A-03, sedangkan A-03 menunjuk bukti asli dan tanggapan auditi.',
            'Pereviu harus bisa mengulang pengujian dan mengikuti dasar simpulan. Jika bukti bertentangan, simpan keduanya, uji konflik, dan catat alasan perubahan simpulan.')],
        ['Temuan, pelaporan, dan tindak lanjut', ['saipi', 'spip'],
          lesson('Temuan yang dapat ditindaklanjuti menjelaskan kondisi, kriteria, sebab, dan akibat atau risikonya, lalu memberi rekomendasi yang mengatasi sebab. Dapatkan tanggapan auditi dan bedakan dampak aktual dari potensi. Pemantauan menilai implementasi dan efektivitas perbaikan sesuai pedoman.',
            'Delapan akun masih aktif setelah pegawai pindah. Kriteria menetapkan pencabutan paling lambat 24 jam. Penyebabnya daftar pindah tidak dikirim ke TI. Risiko akses tidak sah dinyatakan tanpa mengklaim terjadi penyalahgunaan. Rekomendasi memperbaiki pertukaran data, pemilik, dan tenggat serta menguji ulang status akun.',
            'Pilih rekomendasi yang menyasar akar masalah. Untuk menutup tindak lanjut, minta bukti kontrol telah berjalan dan uji hasilnya.')]
      ]]
  ];
  const topics = modules.map(([slug, title, summary, sections]) => ({
    id: topicId(slug), group: 'SKB', skbCategory: 'AUDITOR',
    title: 'Auditor TI · ' + title, summary, buckets: ['SKB_AUDITOR'], famOnly: true, allowLong: true,
    sections: sections.map(([sectionTitle, keys, html], i) => ({
      title: sectionTitle, fam: [family(slug, i + 1)], html: html + refs(keys)
    }))
  }));
  const outline = topics.map(topic => '<li>' + link(topic.id, topic.title.replace('Auditor TI · ', '')) + '</li>').join('');
  window.MATERI.push({
    id: guideId, group: 'SKB', skbCategory: 'AUDITOR', buckets: [], famOnly: true,
    title: 'Peta Belajar SKB Auditor Ahli Pertama BPKP · Rumpun TI',
    summary: 'Mulai dari komponen seleksi, peta materi pokok, dan urutan latihan audit TI.',
    sections: [
      {
        title: 'Yang diketahui dari pengumuman 2026',
        html: '<p>Lampiran I Pengumuman BPKP mencatat 225 formasi Auditor Ahli Pertama rumpun Teknologi Informasi. Untuk Auditor Ahli Pertama, bobot di dalam SKB adalah CAT BKN 50%, psikotes 40%, dan wawancara 10%. Psikotes memiliki ambang nilai 61.</p>'
          + '<p>Latih komponen tambahan melalui ' + link('aud-bpkp-psikotes-v72', 'materi psikotes') + ' dan ' + link('aud-bpkp-wawancara-it-v72', 'latihan wawancara berbasis kasus TI') + '.</p>'
          + '<p>KepmenPANRB 674/2026 menetapkan durasi CAT standar 90 menit. Jumlah soal mengikuti karakter materi jabatan, 80 untuk yang dominan operasi perhitungan dan 100 untuk yang tidak dominan. GOCPNS menggunakan 100 soal dalam 90 menit untuk simulasi Auditor.</p>'
          + refs(['portal', 'seleksi', 'formasi', 'format'])
      },
      {
        title: 'Cakupan resmi 2024 dan prioritas persiapan',
        html: '<p>Surat PANRB TA 2024 merinci materi jabatan Auditor Ahli Pertama. Kasus TI di sini melatih penerapan materi tersebut. Cek kembali rincian terbaru di pengumuman BPKP atau BKN.</p>'
          + '<ol><li><strong>Fondasi.</strong> Standar audit, kode etik dan perilaku, asurans dan konsultansi. Mulai dari ' + link('aud-bpkp-saipi-grc-v62', 'SAIPI dan GRC') + ' lalu latih kasus objektivitas dan batas peran.</li>'
          + '<li><strong>Pelaksanaan.</strong> Perencanaan (universe, rencana, program), tata kelola dan kontrol, proses bisnis dan risiko, fraud, metode pengawasan, Buku Audit dan KKA, serta perkembangan metode. Gunakan ' + link('aud-bpkp-metodologi-fraud-v62', 'materi metodologi dan bukti') + ' untuk alur penugasan.</li>'
          + '<li><strong>Penerapan rumpun TI.</strong> Prioritaskan SPBE, akses dan rilis, pengendalian transaksi, keandalan data, keamanan dan pemulihan, serta pengadaan TI. Topik ini relevan dengan praktik pengawasan dan pelatihan BPKP. Bobot soal tiap topik belum diketahui.</li></ol>'
          + refs(['cat', 'pelatihan'])
      },
      {
        title: 'Urutan belajar dan cara menjawab kasus',
        html: '<p>Selesaikan modul berikut secara berurutan. Setelah membaca contoh, sebutkan sendiri risiko, kontrol, pengujian, bukti, dan batas simpulan. Kerjakan latihan per bab, lalu gunakan paket Kasus Auditor TI di halaman Tryout SKB.</p>'
          + '<ol>' + outline + '</ol>'
          + '<p>Untuk soal “langkah pertama”, tentukan fakta yang sudah diketahui dan bukti yang masih perlu dikumpulkan. Untuk soal “rekomendasi terbaik”, cari tindakan yang mengatasi penyebab dan bisa dikonfirmasi. Untuk wawancara, jelaskan proses ini dengan pengalaman nyata menggunakan Situasi, Tugas, Aksi, dan Hasil.</p>'
      },
      {
        title: 'Kasus terpadu · Portal bantuan dan pembayaran ganda',
        html: '<p>Portal bantuan memproses 800 penetapan. Sistem pembayaran mencatat 800 baris. Tiga nomor penetapan belum ditemukan di sistem pembayaran dan tiga nomor muncul dua kali. Dua baris ganda kemudian dibatalkan. Catatan persetujuan perubahan aplikasi tidak tersedia, sedangkan log rilis produksi tersedia.</p>'
          + '<ol><li><strong>Tujuan dan kriteria.</strong> Satu penetapan yang memenuhi syarat hanya memicu satu pembayaran yang sah. Gunakan aturan proses dan kontrak yang berlaku.</li>'
          + '<li><strong>Prosedur.</strong> Rekonsiliasi 800 penetapan dengan status dan nilai transaksi sampai bukti bank. Konfirmasi pembatalan dan telusuri tiga penetapan yang belum dibayar. Uji apakah rilis terkait perubahan aturan pengiriman memiliki otorisasi, pengujian, dan jejak deployment.</li>'
          + '<li><strong>Batas simpulan.</strong> Dua baris dibatalkan belum membuktikan pengembalian dana. Selisih baris juga belum menetapkan kerugian. Konfirmasi pencairan, pembalikan, dan nominal. Tulis batasan dan bukti bertentangan di KKA.</li>'
          + '<li><strong>Tindak lanjut.</strong> Jika penyebabnya kirim ulang tanpa kontrol referensi, rekomendasikan verifikasi keunikan transaksi, rekonsiliasi antrean gagal, dan pengujian perubahan. Periksa penerapan pada transaksi dan rilis berikutnya.</li></ol>'
          + '<p><strong>Latihan lisan.</strong> Jelaskan urutan uji dalam 90 detik. Sebutkan satu klaim yang belum boleh dibuat dan bukti apa yang dapat mengubah simpulanmu.</p>'
          + refs(['saipi', 'spip', 'arsitektur'])
      }
    ]
  }, ...topics);

  window.CPNSAuditorTI = { guideId, topicId, family, sources, studyLinks };
})();
