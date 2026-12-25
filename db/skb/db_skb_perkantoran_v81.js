/* ==========================================================================
   BANK SOAL SKB HOTS KEMENKUM (KANWIL) — PENGADMINISTRASI PERKANTORAN (v81)
   75 Soal Terstruktur Tingkat Kesulitan Asli CAT BKN (SLTA Sederajat / Pelaksana):
   1. Kelembagaan Kemenkum Pasca-Perpres 155/2024 & Tugas Pelaksana (6 soal)
   2. Tata Naskah Dinas, a.n./u.b., Plt./Plh. (PermenPANRB 80/2012, PerANRI 5/2021) (7 soal)
   3. Aplikasi SRIKANDI (SPBE), TTE BSrE & Pengendalian Surat Rahasia (6 soal)
   4. Klasifikasi Arsip Aktif/Inaktif/Vital/Statis & 5 Sistem Pemberkasan (6 soal)
   5. JRA, Penyusutan, Pemusnahan & Pasal Pidana UU 43/2009 (6 soal)
   6. Penatausahaan BMN: KIB, DBR, DBL, BAST, SAKTI & Penghapusan Aset (6 soal)
   7. Kesekretariatan Rapat, Notula, Protokol (UU 9/2010) & Verifikasi SPPD (6 soal)
   8. Standar Pelayanan 14 Komponen, ZI WBK/WBBM, KIP/PPID & UU PDP (7 soal)
   9. Literasi Komputer Perkantoran: Excel, NIK 16-digit, Mail Merge & Siber (6 soal)
   10. Manajemen ASN (UU 20/2023), Disiplin PP 94/2021, Cuti & Aturan Pindah (7 soal)
   11. Integritas Kanwil, Anti-Gratifikasi Ps 12B–12C, Benturan Kepentingan Ps 42 (6 soal)
   12. Simulasi In-Basket Prioritas Tata Usaha & SJT Praktik Layanan (6 soal)
   Seluruh soal dipetakan 1-to-1 ke 12 fam materi prk81-* & seimbang A/B/C/D/E @ 15 soal.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function mkSkb(rows) {
    return rows.map((r, idx) => {
      const [sub, fam, id, q, rawOpts, origAns, trick, expTpl] = r;
      const targetAns = idx % 5;
      const cleaned = rawOpts.map(o => String(o).replace(/^[A-E]\.\s*/, ''));
      // Rotasi deterministik sehingga targetAns selalu jatuh pada idx % 5 (sebaran A..E merata 15/15/15/15/15)
      const perm = [0, 1, 2, 3, 4].map(pos => {
        const srcIdx = (pos - targetAns + origAns + 5) % 5;
        return cleaned[srcIdx];
      });
      const options = perm.map((txt, pos) => `${LETTERS[pos]}. ${txt}`);
      const scores = [0, 1, 2, 3, 4].map(pos => (pos === targetAns ? 5 : 0));
      const explanation = expTpl.replace(/\{OPSI\}/g, LETTERS[targetAns]);
      return {
        id,
        examType: 'SKB_PERKANTORAN',
        category: 'SKB',
        sub,
        fam,
        level: 'HOTS',
        q,
        options,
        ans: targetAns,
        scores,
        trick,
        explanation
      };
    });
  }

  const PRK_V81 = [
    /* === 1. KELEMBAGAAN KEMENKUM & PENGADMINISTRASI PERKANTORAN (6 soal) === */
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8101',
      'Pasca penataan kabinet melalui Perpres No. 139 Tahun 2024 dan Perpres No. 155 Tahun 2024, seorang Pengadministrasi Perkantoran di Kanwil Kementerian Hukum menerima kunjungan warga yang menanyakan pengajuan paspor hilang dan jadwal pembinaan narapidana di Lapas. Penjelasan kelembagaan yang paling tepat diberikan di meja resepsionis Kanwil Kemenkum adalah...',
      [
        'Mengarahkan warga karena layanan paspor (imigrasi) dan pemasyarakatan kini berada di kementerian terpisah',
        'Memproses langsung penggantian paspor di Divisi Pelayanan Hukum Kanwil Kemenkum sambil mencatat berkas narapidana ke buku agenda pusat',
        'Meminta warga mendaftarkan paspor dan remisi Lapas melalui loket Administrasi Hukum Umum agar diteruskan secara berjenjang ke Kakanwil',
        'Menjelaskan bahwa seluruh fungsi hukum, HAM, paspor, dan pemasyarakatan masih digabung penuh di bawah satu Menteri Hukum tanpa pemisahan unit',
        'Menyarankan warga mengirim permohonan paspor ke Divisi Peraturan Perundang-undangan dan Pembinaan Hukum Kanwil agar divalidasi oleh JDIHN'
      ],
      0,
      'Perpres 139/2024 & Perpres 155/2024 memecah Kemenkumham menjadi 3 kementerian: Kemenkum (PUU, JDIHN, AHU, KI), KemenHAM, serta Kemenimipas (Imigrasi & Lapas)!',
      'Berdasarkan Perpres 139/2024 dan Perpres 155/2024, fungsi keimigrasian dan pemasyarakatan tidak lagi berada di Kementerian Hukum, melainkan berdiri sebagai kementerian teknis tersendiri di bawah Kemenko Yusril/bidang terkait, sehingga Kanwil Kemenkum fokus pada PUU, pembinaan hukum/JDIHN, AHU, dan KI (Opsi {OPSI}).'
    ],
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8102',
      'Seorang Pengadministrasi Perkantoran baru di Kantor Wilayah Kementerian Hukum menerima berkas permohonan legalisasi badan hukum yayasan/notaris (AHU) serta draf Ranperda Provinsi untuk harmonisasi regulasi dari Pemerintah Daerah dalam waktu bersamaan. Pembagian distribusi berkas antar-divisi di Kanwil yang paling tepat adalah...',
      [
        'Menyerahkan keduanya ke Bagian Tata Usaha dan Umum agar langsung diputus substansi hukumnya oleh Kepala Bagian Umum tanpa melibatkan divisi teknis',
        'Mengirim berkas Ranperda ke Divisi Pelayanan Hukum dan berkas AHU ke Divisi Pemasyarakatan sesuai urutan tanggal masuk surat agenda',
        'Menyalurkan permohonan AHU ke Divisi Pelayanan Hukum serta draf Ranperda ke Divisi PUU dan Pembinaan Hukum',
        'Mengarsipkan sementara kedua berkas di lemari inaktif lalu menunggu pegawai fungsional mengambilnya akhir bulan',
        'Menolak berkas Ranperda karena harmonisasi aturan daerah hanya ditangani kementerian koordinator pusat'
      ],
      2,
      'Di Kanwil Kemenkum: Divisi Pelayanan Hukum = AHU & KI; Divisi PUU & Pembinaan Hukum = harmonisasi Ranperda/Perda & JDIHN!',
      'Sesuai struktur Kanwil Kemenkum (Perpres 155/2024), layanan Administrasi Hukum Umum (AHU) dan Kekayaan Intelektual berada pada Divisi Pelayanan Hukum, sedangkan fasilitasi/harmonisasi Ranperda dan pembinaan JDIHN ditangani Divisi Peraturan Perundang-undangan dan Pembinaan Hukum (Opsi {OPSI}).'
    ],
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8103',
      'Merujuk PermenPANRB No. 45 Tahun 2022 dan KepmenPANRB No. 11 Tahun 2024 tentang Nomenklatur Jabatan Pelaksana bagi ASN berkualifikasi SLTA Sederajat, batas kewenangan sah seorang Pengadministrasi Perkantoran saat membantu tim penyusun Ranperda dan pendaftaran Merek di Kanwil Kemenkum adalah...',
      [
        'Mengubah pasal krusial naskah akademik Ranperda dan memutus penolakan pendaftaran merek tanpa perancang',
        'Melaksanakan penerimaan, pencatatan agenda, verifikasi kelengkapan administratif berkas, dan pengetikan naskah dinas',
        'Mewakili Kakanwil menandatangani akta perseroan di sistem AHU serta menjatuhkan sanksi notaris daerah',
        'Mengambil alih seluruh tugas audit kepatuhan internal dari Inspektorat Jenderal atas daftar hadir pegawai honorer dan pejabat administrator Kanwil',
        'Menyetujui pengalihan pagu DIPA anggaran belanja modal gedung antar-tahun secara langsung di aplikasi SAKTI tanpa persetujuan Kuasa Pengguna Anggaran'
      ],
      1,
      'KepmenPANRB 11/2024 & PermenPANRB 45/2022: Pengadministrasi Perkantoran = Jabatan Pelaksana dukungan tata usaha/persuratan/arsip/logistik—BUKAN pengambil putusan hukum atau KPA!',
      'Sebagai Jabatan Pelaksana kategori klerek berbasis kualifikasi SLTA Sederajat (KepmenPANRB 11/2024 jo. PermenPANRB 45/2022), Pengadministrasi Perkantoran berfokus pada pencatatan, verifikasi kelengkapan berkas administratif, pengelolaan surat/arsip aktif, jadwal, dan logistik ruangan (Opsi {OPSI}).'
    ],
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8104',
      'Bagian Tata Usaha dan Umum Kanwil Kemenkum mendapat permintaan mendadak dari Kepala Divisi Pelayanan Hukum untuk mendukung pameran layanan Kekayaan Intelektual (KI) sekaligus memastikan pengelolaan dokumen JDIHN tetap tertib selama tiga hari kegiatan. Peran administratif yang paling tepat dijalankan Pengadministrasi Perkantoran Bagian TU dan Umum adalah...',
      [
        'Menjadi pemeriksa substantif paten internasional dan menandatangani sertifikat hak cipta peserta pameran di lokasi kegiatan luar kantor',
        'Menghentikan seluruh layanan penerimaan surat masuk kantor selama tiga hari karena seluruh tenaga fokus mendampingi acara seremonial pameran',
        'Menyiapkan logistik persuratan, daftar hadir peserta, perlengkapan ruangan/sarpras, serta mendokumentasikan arsip kegiatan pameran',
        'Menghapus kode klasifikasi berkas layanan KI tahun lalu supaya kuota nomor urut agenda di sistem komputer kantor kembali ke angka nol',
        'Memindahkan sertifikat merek asli milik pemohon ke kendaraan pribadi petugas agar aman dibawa ke luar kota tanpa tanda terima serah berkas'
      ],
      2,
      'Dukungan administratif Bagian TU & Umum pada kegiatan teknis Kanwil mencakup penyiapan surat dinas/tugas, logistik sarpras, daftar hadir, dan pemberkasan laporan kegiatan.',
      'Pengadministrasi Perkantoran memastikan kesiapan sarana-prasarana, daftar hadir, surat menyurat kegiatan, dan tertib pemberkasan dokumen pendukung secara rapi sambil tetap menjaga alur persuratan unit kerja berjalan normal (Opsi {OPSI}).'
    ],
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8105',
      'Dalam struktur organisasi Kementerian Hukum menurut Perpres No. 155 Tahun 2024, seorang pejabat pemda menanyakan unit eselon I Kemenkum pusat tempat berkonsultasi mengenai pendaftaran merek dagang UKM dan perubahan anggaran dasar koperasi/PT yang sebelumnya sempat dirujuk keliru ke unit tata usaha. Rujukan unit pusat Kemenkum yang tepat adalah...',
      [
        'Direktorat Jenderal Pemasyarakatan untuk merek dagang dan Badan Pembinaan Ideologi untuk koperasi/perseroan terbatas',
        'Direktorat Jenderal Imigrasi untuk sertifikat merek serta Sekretariat Jenderal untuk akta koperasi',
        'Direktorat Jenderal Kekayaan Intelektual untuk merek dan Direktorat Jenderal Administrasi Hukum Umum (AHU) untuk badan hukum',
        'Badan Pembinaan Hukum Nasional (BPHN) untuk penerbitan merek komersial dan Inspektorat Jenderal untuk pengesahan notaris daerah',
        'Direktorat Jenderal Peraturan Perundang-undangan untuk pengesahan akta PT dan Direktorat Jenderal HAM untuk paten industri kimia'
      ],
      2,
      'Kemenkum punya Ditjen KI (Kekayaan Intelektual: merek, paten, hak cipta) dan Ditjen AHU (Administrasi Hukum Umum: badan hukum PT/yayasan/notaris/fidusia)!',
      'Pendaftaran merek dan perlindungan kekayaan intelektual ditangani di bawah Direktorat Jenderal Kekayaan Intelektual (KI), sedangkan layanan badan hukum perseroan/yayasan dan kenotariatan ditangani Direktorat Jenderal Administrasi Hukum Umum (AHU) pada Kemenkum sesuai Perpres 155/2024 (Opsi {OPSI}).'
    ],
    [
      'Kelembagaan Kemenkum & Jabatan Pelaksana', 'prk81-kemenkum-kanwil', 'SKB-PRK-V8106',
      'Seorang analis hukum baru menyarankan agar Pengadministrasi Perkantoran di Kanwil Kemenkum merangkap mengedit isi dokumen pertimbangan hukum harmonisasi Ranperda dan memberikan nasihat pembelaan perkara pidana warga di meja layanan supaya antrean cepat selesai. Evaluasi ketepatan usulan tersebut berdasarkan pembagian peran di Kanwil Kemenkum adalah...',
      [
        'Usulan tepat diterima karena Jabatan Pelaksana SLTA Sederajat berwenang penuh mengeluarkan pendapat hukum tertulis pengganti Jaksa Pengacara Negara',
        'Usulan tepat khusus untuk perkara fidusia dan perdata karena Pengadministrasi Perkantoran kedudukannya setara pejabat fungsional Perancang PUU',
        'Usulan tidak tepat; fokus Pengadministrasi ialah akurasi kelengkapan, alur surat, dan arsip, bukan memutus substansi',
        'Usulan dapat dilakukan selama pejabat teknis dinas luar lebih dari dua hari tanpa pelaksana harian',
        'Usulan wajib dijalankan jika antrean loket bantuan hukum hari itu melebihi lima puluh pemohon',
      ],
      2,
      'Prinsip pemisahan peran tata usaha vs fungsional hukum: Pelaksana Perkantoran menjamin akurasi administrasi, bukan mengambil alih pertimbangan hukum fungsional!',
      'Mengacu PermenPANRB 45/2022 dan KepmenPANRB 11/2024, Pengadministrasi Perkantoran menjaga kelancaran siklus dokumen, verifikasi kelengkapan syarat, pencatatan, dan tata usaha, sementara analisis/substansi hukum tetap berada pada pejabat fungsional atau unit teknis berwenang (Opsi {OPSI}).'
    ],

    /* === 2. TATA NASKAH DINAS, a.n./u.b., Plt./Plh. (7 soal) === */
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8107',
      'Kepala Subbagian Kepegawaian ingin mengirim permintaan data kehadiran bulanan ke Divisi Pelayanan Hukum dalam satu gedung Kanwil yang sama, sekaligus mengundang Pemerintah Provinsi rapat koordinasi besok. Berdasarkan PermenPANRB No. 80 Tahun 2012 dan PerANRI No. 5 Tahun 2021, pasangan jenis naskah dinas yang tepat adalah...',
      [
        'Surat Edaran untuk permintaan data ke Divisi Pelayanan Hukum dan Nota Dinas untuk mengundang Pemerintah Provinsi',
        'Disposisi tertulis untuk kedua instansi tersebut karena keduanya sama-sama menggunakan bahasa komunikasi instruktif ringkas',
        'Nota Dinas untuk koordinasi internal antar-unit dalam Kanwil dan Surat Dinas untuk korespondensi ke Pemda',
        'Berita Acara untuk mengundang Pemerintah Provinsi dan Surat Pengantar tunggal untuk meminta absensi internal sesama divisi',
        'Surat Dinas untuk korespondensi sesama bagian di satu Kanwil dan Memorandum untuk mengundang Gubernur serta Sekretaris Daerah'
      ],
      2,
      'Kaidah dasar PerANRI 5/2021 & PermenPANRB 80/2012: Internal satu instansi = Nota Dinas/Memorandum; Eksternal ke instansi lain = Surat Dinas!',
      'Sesuai rumpun korespondensi PermenPANRB 80/2012 dan PerANRI 5/2021, komunikasi antar-pejabat di internal satu kantor wilayah menggunakan Nota Dinas, sedangkan komunikasi resmi keluar menuju instansi berbeda (Pemda) memakai Surat Dinas (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8108',
      'Anda memeriksa konsep Surat Dinas keluar kepada Sekretaris Daerah Provinsi yang ditulis oleh staf magang berbunyi: "Kepada Yth. Bapak Sekretaris Daerah Provinsi di- Tempat". Merujuk kaidah Tata Naskah Dinas dalam PermenPANRB No. 80 Tahun 2012 dan PerANRI No. 5 Tahun 2021, perbaikan penulisan alamat tujuan yang paling benar adalah...',
      [
        'Mengubah menjadi "Kepada Yang Terhormat Sekretaris Daerah Provinsi di-Tempat" memakai tanda hubung',
        'Menghapus "Kepada" dan "Bapak", sehingga ditulis langsung "Yth. Sekretaris Daerah Provinsi" tanpa "di-"',
        'Menambah gelar lengkap serta menulis "Kepada Yth. Ibu/Bapak Sekretaris Daerah" di kanan atas kop',
        'Mengganti "Yth." menjadi "Ditujukan Kepada:" dengan ukuran huruf kapital semua di bagian lampiran halaman kedua surat dinas',
        'Tetap mempertahankan "Kepada Yth. Bapak..." agar terasa lebih santun secara budaya birokrasi daerah meski melampaui norma redaksi baku'
      ],
      1,
      'Jebakan klasik tata naskah: JANGAN tulis "Kepada Yth." (pleonasme) dan JANGAN pakai tanda hubung "di-"; tulis "Yth. [Jabatan]" dan "di [Kota/Tempat]"!',
      'Pedoman Tata Naskah Dinas (PermenPANRB 80/2012 & PerANRI 5/2021) mensyaratkan penulisan alamat tujuan langsung menggunakan "Yth." diikuti nama jabatan (tanpa "Kepada" maupun sapaan "Bapak/Ibu" di depan jabatan) serta kata depan "di" tanpa tanda hubung (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8109',
      'Menteri Hukum melimpahkan wewenang penandatanganan surat pengantar teknis tertentu kepada Sekretaris Jenderal, lalu Sekretaris Jenderal kembali menugaskan Kepala Biro Umum (dua tingkat di bawah Menteri) menandatangani surat tersebut. Susunan kaki tanda tangan pelimpahan wewenang yang sah menurut PerANRI No. 5 Tahun 2021 adalah...',
      [
        'Mencantumkan "u.b. Kepala Biro Umum" secara langsung tanpa menuliskan pejabat pemberi kuasa maupun "a.n. Menteri Hukum" di atasnya',
        'Menuliskan "Plt. Menteri Hukum / Kepala Biro Umum" meski jabatan Menteri masih diisi definitif',
        'Menuliskan "a.n. Menteri Hukum", diikuti "Sekretaris Jenderal", lalu "u.b." dan jabatan "Kepala Biro Umum" secara berjenjang',
        'Menuliskan "Sekretaris Jenderal a.n. Kepala Biro Umum" agar pejabat eselon I mengetik naskah staf',
        'Menghilangkan seluruh singkatan a.n. dan u.b. lalu menempelkan dua stempel basah Sekretariat Jenderal sekaligus pada kiri kertas'
      ],
      2,
      'Aturan wajib u.b. (untuk beliau): u.b. TIDAK BOLEH berdiri sendiri tanpa didahului a.n. + jabatan pejabat antara yang melimpahkan ke bawahan setingkat di bawahnya!',
      'Menurut PermenPANRB 80/2012 dan PerANRI 5/2021, penggunaan "u.b." (untuk beliau) dipakai untuk pelimpahan lanjutan dua tingkat ke bawah dan wajib diawali susunan "a.n. [Pejabat Utama]" serta jabatan penerima mandat awal sebelum "u.b. [Pejabat Pelaksana Akhir]" (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8110',
      'Kepala Divisi Pelayanan Hukum Kanwil Kemenkum pensiun per 1 April sehingga jabatannya lowong menunggu pelantikan pejabat definitif, sementara Kepala Bagian Tata Usaha sedang cuti 6 hari kerja ke luar daerah. Berdasarkan SE BKN No. 1/SE/I/2021 jo. UU No. 30 Tahun 2014, sebutan penunjukan pejabat pengganti yang tepat pada naskah dinas kedua posisi tersebut berturut-turut adalah...',
      [
        'Kepala Divisi ditunjuk sebagai Plh. (jabatan lowong), sedangkan Kepala Bagian ditunjuk sebagai Plt. (berhalangan sementara cuti)',
        'Keduanya sama-sama wajib memakai sebutan Plh. karena masa kerja di bawah tiga bulan selalu berstatus pelaksana harian tanpa pengecualian',
        'Kepala Divisi ditunjuk sebagai Plt. (jabatan lowong), sedangkan Kepala Bagian sebagai Plh. (berhalangan sementara)',
        'Keduanya otomatis berhak menandatangani surat keputusan mutasi dan pemberhentian CPNS lintas kabupaten selama memegang surat perintah',
        'Kepala Divisi menggunakan sebutan u.b. tanpa surat perintah, sedangkan Kepala Bagian menggunakan sebutan a.n. tanpa pejabat pemberi mandat'
      ],
      2,
      'Hafalkan pembedanya: Plt. (Pelaksana Tugas) = pejabat definitif berhalangan TETAP / jabatan LOWONG (pensiun/wafat/mutasi); Plh. (Pelaksana Harian) = berhalangan SEMENTARA (cuti/dinas luar/sakit sementara)!',
      'SE BKN 1/SE/I/2021 membedakan tegas: Plt. mengisi kekosongan jabatan karena pejabat definitif berhenti/pensiun (berhalangan tetap), sedangkan Plh. mengisi tugas rutin sementara saat pejabat definitif cuti atau dinas luar (berhalangan sementara) (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8111',
      'Pejabat Pelaksana Tugas (Plt.) Kepala Kanwil menerima usulan berkas kenaikan pangkat pilihan serta surat keputusan pemberhentian PNS atas pelanggaran berat di wilayahnya. Mengacu SE BKN No. 1/SE/I/2021 jo. UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan, keabsahan tindakan Plt. dalam menandatangani SK pemberhentian PNS tersebut adalah...',
      [
        'Sah penuh karena Plt. memiliki seluruh kewenangan hukum setara pejabat definitif sejak hari pertama',
        'Sah asalkan disaksikan oleh dua orang Pengadministrasi Perkantoran dan dibubuhi derajat keamanan Surat Sangat Rahasia pada amplop luar',
        'Tidak sah karena Plt. dan Plh. dilarang mengambil keputusan strategis yang mengubah status hukum kepegawaian',
        'Sah khusus untuk pemberhentian pegawai dengan masa kerja di bawah lima tahun yang belum menempati jabatan fungsional ahli madya',
        'Boleh secara lisan dalam rapat pimpinan lalu dicatat ke notula sebagai pengganti keputusan resmi',
      ],
      2,
      'Batas keras UU 30/2014 & SE BKN 1/SE/I/2021: Plt./Plh. berwenang urusan rutin harian—DILARANG menetapkan keputusan/tindakan strategis yang mengubah status hukum kepegawaian!',
      'Baik Plt. maupun Plh. hanya menjalankan kewenangan rutin tanpa mengubah status hukum kepegawaian (tidak boleh mengangkat, memindahkan, atau memberhentikan PNS secara sepihak tanpa pendelegasian tegas sesuai UU 30/2014 & SE BKN 1/SE/I/2021) (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8112',
      'Kantor Wilayah menerima surat berkop instansi mitra mengenai permohonan informasi data perkara notaris. Pada konsep surat balasan tercantum rincian pembatasan akses dokumen rahasia dan jadwal penyampaian mendesak hari itu juga. Penetapan derajat keamanan dan derajat kecepatan pengiriman menurut tata naskah dinas yang paling tepat dicatat oleh pengadministrasi adalah...',
      [
        'Derajat keamanan "Biasa (B)" agar seluruh pegawai kantor boleh membaca isinya, dipadukan derajat kecepatan "Amat Segera"',
        'Menggabungkan kode "Segera" sebagai derajat keamanan kertas dengan stempel "Terbatas" sebagai derajat kecepatan kurir ekspedisi',
        'Memilih derajat keamanan sesuai sensitivitas isi (mis. Terbatas/Rahasia) dan derajat kecepatan "Amat Segera/Kilat" agar didahulukan',
        'Meninggalkan kolom derajat keamanan kosong pada daftar register agar nomor surat dapat dipakai ulang untuk surat lain bulan berikutnya',
        'Menggunakan naskah dinas berbentuk Telaahan Staf sebagai surat balasan keluar resmi karena memuat analisis pembatasan akses data'
      ],
      2,
      'Bedakan dua sumbu naskah dinas: Keamanan (SR, R, T, B) mengatur siapa yang boleh baca; Kecepatan (Amat Segera/Kilat, Segera, Biasa) mengatur prioritas penyampaian!',
      'PerANRI 5/2021 memisahkan klasifikasi keamanan (Sangat Rahasia, Rahasia, Terbatas, Biasa) dari kecepatan penyampaian (Amat Segera/Kilat, Segera, Biasa) sehingga surat sensitif yang mendesak harus diberi kode keamanan tepat sekaligus prioritas kecepatan Amat Segera/Kilat (Opsi {OPSI}).'
    ],
    [
      'Tata Naskah Dinas Pemerintahan', 'prk81-tata-naskah', 'SKB-PRK-V8113',
      'Saat rapat evaluasi akhir triwulan, Kepala Bagian Umum meminta Anda menyusun dokumen analisis tertulis berisi telaah singkat opsi penghematan ATK sekaligus menyampaikan ringkasan hasil pembinaan tata persuratan unit vertikal dalam format baku PerANRI No. 5 Tahun 2021. Dua jenis naskah dinas khusus/laporan yang paling tepat dipilih adalah...',
      [
        'Lembar Disposisi untuk analisis penghematan ATK dan Surat Kuasa untuk melaporkan hasil pembinaan persuratan unit vertikal',
        'Instruksi Kepala Kanwil untuk usulan penghematan staf dan Pengumuman publik di papan lobi untuk rincian internal anggaran unit',
        'Telaahan Staf untuk menyajikan opsi analisis ke pimpinan dan Laporan Dinas untuk merangkum hasil evaluasi pembinaan triwulanan',
        'Nota Dinas bermeterai untuk analisis opsi efisiensi dan Sertifikat Piagam untuk mencatat daftar kehadiran pegawai bagian umum',
        'Surat Edaran eksternal untuk analisis pengadaan kertas internal dan Surat Keterangan sehat bagi seluruh pengadministrasi perkantoran'
      ],
      2,
      'Mengusulkan opsi kebijakan/masalah terstruktur ke atasan = Telaahan Staf; menyampaikan hasil kegiatan/evaluasi periodik = Laporan Dinas (rumpun Khusus & Laporan PerANRI 5/2021).',
      'Dalam kelompok naskah khusus dan laporan PerANRI 5/2021, Telaahan Staf dipakai staf untuk menganalisis persoalan dan mengajukan saran alternatif keputusan kepada pimpinan, sedangkan Laporan merangkum pelaksanaan tugas atau evaluasi periodik unit kerja (Opsi {OPSI}).'
    ],

    /* === 3. SRIKANDI, TTE BSrE & PENGENDALIAN SURAT (6 soal) === */
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8114',
      'Seorang Pengadministrasi Perkantoran di Kanwil Kemenkum mendapat penugasan menyusun surat tugas melalui aplikasi SRIKANDI (Perpres No. 95 Tahun 2018 & KepmenPANRB No. 679 Tahun 2020), namun ia langsung memindai tanda tangan basah pimpinan dari file PNG lalu menempelkannya sendiri ke PDF sebelum mendapat verifikasi Kepala Subbagian agar surat cepat terbit. Kesalahan fatal prosedur SRIKANDI yang dilakukan adalah...',
      [
        'Tidak mencetak sepuluh salinan kertas warna sebagai syarat wajib aktivasi aplikasi umum SPBE kearsipan di Kementerian Hukum',
        'Memakai format PDF padahal SRIKANDI hanya menerima naskah dinas dalam bentuk tabel sebar CSV',
        'Melewati tahapan Verifikator dan menyalahgunakan gambar PNG—wajib memakai TTE BSrE setelah verifikasi berjenjang',
        'Memasukkan kode klasifikasi arsip serta hak akses di awal draf sebelum mendapat nomor pusat',
        'Mengirim surat tugas melalui jaringan SPBE resmi ke unit tujuan tanpa terlebih dahulu mengunggahnya ke grup percakapan pribadi staf'
      ],
      2,
      'Alur sah SRIKANDI (Perpres 95/2018 & KepmenPANRB 679/2020): Konseptor (draf+metadata) -> Verifikator berjenjang -> Penandatangan (TTE BSrE resmi, BUKAN tempel PNG!).',
      'Dalam SRIKANDI, draf beserta metadata kode klasifikasi wajib diperiksa Verifikator sebelum dibubuhkan Tanda Tangan Elektronik tersertifikasi BSrE–BSSN oleh pejabat penandatangan; menempel gambar tanda tangan PNG bukan merupakan TTE yang sah secara hukum (Opsi {OPSI}).'
    ],
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8115',
      'Kakanwil meminta konfirmasi landasan hukum atas keberatan seorang pemohon layanan yang menolak Surat Keterangan Elektronik dari Kanwil karena menganggap dokumen digital tanpa cap tinta basah tidak mempunyai kekuatan pembuktian. Argumentasi yuridis akurat berdasarkan UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 (ITE) dan PP No. 71 Tahun 2019 (PSTE) adalah...',
      [
        'TTE tersertifikasi sah untuk surat perdata saja, sedangkan surat tata usaha negara di Kanwil wajib memakai cap basah di atas layar',
        'Keabsahan PDF bertanda tangan elektronik berlaku otomatis walaupun seluruh isi paragraf surat diubah manual oleh penerima setelah ditandatangani',
        'TTE tersertifikasi BSrE pada PDF asli sah setara tanda tangan basah karena menjamin autentikasi penandatangan, integritas isi, dan nir-sangkal',
        'Dokumen elektronik baru dianggap sah apabila difotokopi dua kali lalu ditandatangani ulang menggunakan pulpen biru oleh pengadministrasi loket',
        'Aplikasi SRIKANDI mengecualikan penerapan sertifikat elektronik karena Perpres 95/2018 mengutamakan pengiriman pos fisik bersegel lilin'
      ],
      2,
      'Tiga jaminan utama TTE tersertifikasi (UU ITE & PP 71/2019): Autentikasi (identitas pasti) + Integritas (utuh tak diubah) + Nir-sangkal (non-repudiation)!',
      'Berdasarkan UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 serta PP No. 71 Tahun 2019, TTE tersertifikasi memiliki kekuatan hukum setara tanda tangan basah karena menjamin autentikasi identitas penandatangan, integritas dokumen asli, dan sifat nir-sangkal (Opsi {OPSI}).'
    ],
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8116',
      'Di meja penerima surat Kanwil Kemenkum masuk sebuah amplop tertutup bertanda "RAHASIA (R)" dari Inspektorat Jenderal yang ditujukan langsung kepada Kepala Kantor Wilayah, sekaligus ada surat dinas biasa dari dinas daerah yang dua lembar lampirannya sobek tidak terbaca saat diterima kurir. Prosedur pengendalian surat masuk yang paling tepat adalah...',
      [
        'Membuka kedua amplop sekaligus agar pengadministrasi dapat memindai seluruh isi surat rahasia Itjen ke dalam folder bersama unit umum',
        'Menolak seluruh pengiriman dari kurir kedua instansi tanpa membuat tanda terima maupun berita/catatan penerimaan untuk arsip pengawas',
        'Catat amplop luar surat Rahasia tanpa membuka lalu teruskan tersegel ke Kakanwil; buat bukti kerusakan lampiran & konfirmasi pengirim',
        'Mengetik ulang sendiri bagian halaman lampiran yang sobek berdasar perkiraan agar berkas surat tampak utuh saat diserahkan kepada kepala divisi',
        'Membuang surat yang lampirannya rusak ke tempat sampah karena dianggap tidak memenuhi syarat formal tata naskah dinas pemerintah'
      ],
      2,
      'Aturan surat masuk SRIKANDI/TU: Surat Rahasia/SR dicatat amplop luarnya saja & DILARANG dibuka umum; surat lampiran rusak wajib dicatat kondisi terimanya & dikonfirmasi ke pengirim resmi!',
      'Pengadministrasi umum tidak berhak membuka amplop bertanda Rahasia (R)/Sangat Rahasia (SR) dan wajib meneruskannya dalam kondisi tersegel, sementara kerusakan/kekurangan lampiran surat biasa harus dicatat resmi saat penerimaan dan segera dikonfirmasikan kepada pengirim (Opsi {OPSI}).'
    ],
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8117',
      'Saat menginput naskah keluar pada menu registrasi aplikasi SRIKANDI sesuai KepmenPANRB No. 679 Tahun 2020, seorang staf sering mengosongkan kolom "Kode Klasifikasi Arsip" dan mengisi kolom hak akses menjadi "Terbuka untuk Publik" pada seluruh surat rekomendasi kepegawaian agar input selesai cepat. Dampak administratif paling berbahaya dari kebiasaan tersebut adalah...',
      [
        'Penomoran otomatis tidak berpengaruh sama sekali dan seluruh pegawai golongan II otomatis memperoleh kenaikan pangkat istimewa lebih cepat',
        'Aplikasi SRIKANDI mengubah otomatis PDF naskah dinas menjadi tabel Excel yang tak dapat dicetak',
        'Pemberkasan dan JRA kacau serta berisiko membocorkan data internal terbatas ke pengguna tanpa hak akses',
        'Tanda tangan elektronik BSrE dari penandatangan akan otomatis menempelkan stempel basah warna ungu pada pojok kiri kop surat instansi',
        'Surat hanya bisa dibaca kementerian berbeda lalu terhapus otomatis dari pusat data dalam 12 jam',
      ],
      2,
      'Metadata SRIKANDI bukan formalitas: Kode klasifikasi menentukan pemberkasan & retensi JRA; Hak Akses melindungi kerahasiaan informasi terbatas/data pegawai!',
      'Di SRIKANDI (KepmenPANRB 679/2020), metadata kode klasifikasi menjadi kunci pengelompokan berkas dan Jadwal Retensi Arsip (JRA), sedangkan penetapan hak akses keliru membuat naskah internal terbatas berpotensi diakses oleh pengguna yang tidak berwenang (Opsi {OPSI}).'
    ],
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8118',
      'Seorang pejabat meminta salinan cetak Surat Keterangan yang sebelumnya sudah ditandatangani dengan TTE BSrE di SRIKANDI untuk dibawa ke rapat luring. Panitia rapat luar meminta bukti keaslian tanda tangan pejabat karena melihat dokumen hanya berbentuk cetakan kertas tanpa guratan pulpen basah. Cara verifikasi paling sah sesuai praktik SPBE (Perpres 95/2018 & PP 71/2019) adalah...',
      [
        'Meniru tanda tangan pejabat memakai spidol hitam pada hasil cetak sebelum rapat pukul sembilan',
        'Menunjukkan file PDF asli tervalidasi digital atau memindai kode QR verifikasi resmi ke sistem SRIKANDI',
        'Menempel prangko lama di samping nama Kakanwil sebagai pengesahan pengganti sertifikat BSrE',
        'Meminta seluruh peserta rapat luar mengabaikan aspek keabsahan dokumen elektronik karena pencetakan selalu membatalkan isi pasal hukum surat',
        'Memfotokopi surat tugas unit lain yang sudah dibubuhi stempel ungu lalu menempelkannya ke bagian bawah cetakan dokumen elektronik'
      ],
      1,
      'Cetakan kertas TTE kehilangan validasi kriptografi PDF! Keaslian dibuktikan dengan memeriksa signature panel pada PDF asli atau memindai QR Code verifikasi ke sistem resmi.',
      'Validitas kriptografis TTE BSrE melekat pada dokumen elektronik (PDF asli) sesuai PP 71/2019 dan UU ITE; karenanya pembuktian keaslian dokumen cetakan dilakukan lewat pemindaian QR Code verifikasi resmi atau memeriksa sertifikat digital di file PDF aslinya (Opsi {OPSI}).'
    ],
    [
      'Aplikasi SRIKANDI & TTE BSrE', 'prk81-srikandi-tte', 'SKB-PRK-V8119',
      'Kepala Kanwil mendisposisikan surat masuk penting dari Sekretariat Jenderal di SRIKANDI dengan catatan "Segera tindak lanjuti & siapkan bahan draf balasan maksimal besok siang" kepada Kepala Divisi Pelayanan Hukum, lalu Kepala Divisi meneruskannya kepada Kepala Bidang AHU dan Anda selaku pengadministrasi penyiap berkas. Ketertiban kendali surat pada sistem yang wajib dijaga adalah...',
      [
        'Menghapus histori disposisi Kakanwil setelah surat selesai diketik agar kotak masuk pejabat tetap terlihat kosong tanpa jejak',
        'Mengubah status disposisi menjadi "Selesai" di SRIKANDI sebelum Kepala Bidang memeriksa konsep jawaban demi menaikkan skor kecepatan unit',
        'Memantau alur disposisi berjenjang, menyiapkan draf balasan, dan menutup status setelah naskah resmi terkirim',
        'Meneruskan surat disposisi pimpinan Kanwil ke akun media sosial staf magang supaya seluruh divisi ikut membaca tanpa login ke aplikasi kantor',
        'Membuat nomor surat keluar baru secara manual pada buku tulis lalu mengabaikan alur penomoran otomatis dan verifikasi di dalam aplikasi SRIKANDI'
      ],
      2,
      'Fungsi kontrol disposisi SRIKANDI: jejak audit berjenjang (Kakanwil -> Kadiv -> Kabid -> Pelaksana) harus utuh dan status "Selesai" baru ditandai setelah output tindak lanjut benar-benar tuntas!',
      'Pengendalian surat dinas lewat SRIKANDI (Perpres 95/2018 & KepmenPANRB 679/2020) mengandalkan jejak disposisi yang akuntabel hingga draf balasan diverifikasi, ditandatangani TTE, dan dikirim sebelum tindak lanjut ditutup selesai (Opsi {OPSI}).'
    ],

    /* === 4. KLASIFIKASI ARSIP & 5 SISTEM PEMBERKASAN (6 soal) === */
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8120',
      'Dalam penataan ulang ruang arsip Kanwil Kemenkum berdasarkan UU No. 43 Tahun 2009 dan PP No. 28 Tahun 2012, ditemukan empat kelompok dokumen: (1) Sertifikat asli hak pakai gedung Kanwil; (2) Berkas pengajuan layanan fidusia bulan berjalan; (3) SPJ perjalanan dinas kegiatan selesai tahun lalu yang masih dalam retensi; (4) Naskah perjanjian bersejarah pembentukan lembaga berstatus permanen. Pengelompokan berturut-turut yang benar adalah...',
      [
        '(1) Inaktif; (2) Statis; (3) Vital; (4) Dinamis Aktif di meja pelayanan loket utama',
        '(1) Arsip Aktif Biasa; (2) Arsip Terjaga; (3) Arsip Vital; (4) Arsip Sementara Musnah',
        '(1) Arsip Vital; (2) Arsip Dinamis Aktif; (3) Arsip Dinamis Inaktif; (4) Arsip Statis',
        '(1) Arsip Statis ANRI; (2) Arsip Inaktif; (3) Arsip Aktif; (4) Arsip Vital Unit Umum',
        '(1) Arsip Dinamis Inaktif; (2) Arsip Vital; (3) Arsip Statis; (4) Arsip Aktif Harian'
      ],
      2,
      'Cek 4 ciri kunci UU 43/2009: Sertifikat tanah/aset = Vital (tak tergantikan); Dipakai terus-menerus = Aktif; Frekuensi turun tunggu retensi = Inaktif; Nilai kesejarahan permanen -> ANRI = Statis!',
      'Mengacu UU 43/2009 dan PP 28/2012: sertifikat tanah/gedung kantor adalah Arsip Vital; berkas layanan bulan berjalan adalah Arsip Dinamis Aktif; SPJ tahun lalu yang menurun pemakaiannya namun masih direntensi adalah Arsip Dinamis Inaktif; naskah permanen bernilai sejarah adalah Arsip Statis (Opsi {OPSI}).'
    ],
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8121',
      'Unit Pengolah di Divisi Pelayanan Hukum sering mengeluh ruang kerja penuh oleh tumpukan berkas acara tahun 2022–2023 yang sesekali saja dicari jika ada pemeriksaan, sementara dokumen vital seperti sertifikat aset asli malah ditaruh bercampur di kardus lembap lorong tanpa cadangan apa pun. Pemisahan lokasi penyimpanan yang tepat berdasarkan UU No. 43 Tahun 2009 dan PP No. 28 Tahun 2012 adalah...',
      [
        'Menyimpan berkas kegiatan 2022–2023 tetap di meja layanan depan dan memindahkan sertifikat aset asli ke tempat pembuangan kertas gudang luar',
        'Memindah berkas 2022–2023 (inaktif) terdata ke Records Center dan mengamankan Arsip Vital di brankas tahan api + salinan',
        'Menyerahkan seluruh undangan rapat 2023 ke ANRI sebagai arsip terjaga tanpa menunggu retensi',
        'Menyatukan seluruh arsip aktif, inaktif, dan sertifikat tanah dalam satu map besar di laci meja resepsionis agar mudah dilihat setiap tamu umum',
        'Menghancurkan berkas SPJ tahun 2023 minggu berikutnya demi ruang lemari brosur layanan baru',
      ],
      1,
      'Siklus lokasi arsip (UU 43/2009 & PP 28/2012): Aktif = Central File di Unit Pengolah; Inaktif = dipindah ke Records Center / Unit Kearsipan; Vital = proteksi khusus (brankas tahan api + back-up terpisah)!',
      'Berkas dengan frekuensi penggunaan sudah menurun masuk kategori Arsip Dinamis Inaktif yang dipindahkan terdata ke Unit Kearsipan (Records Center), sedangkan Arsip Vital wajib diberi perlindungan fisik khusus dan cadangan aman terpisah (Opsi {OPSI}).'
    ],
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8122',
      'Pengadministrasi bagian kepegawaian menyusun map pegawai berdasarkan huruf awal nama lengkap ("Adelia", "Budi", "Citra"), pengadministrasi bagian pengaduan daerah menyusun map pengawasan notaris berdasarkan "Kabupaten/Kota se-Provinsi", sedangkan bagian persuratan Kanwil menyusun arsip berdasarkan kode "KP.01 Kepegawaian / HK.02 Peraturan". Ketiga sistem pemberkasan (filing system) tersebut secara berurutan adalah...',
      [
        'Sistem Nomor, Sistem Kronologis, dan Sistem Abjad Murni tanpa daftar indeks klasifikasi',
        'Sistem Subjek, Sistem Nomor Desimal, dan Sistem Tanggal jatuh tempo surat masuk harian',
        'Sistem Abjad, Sistem Geografis/Wilayah, dan Sistem Subjek/Pokok Masalah',
        'Sistem Geografis, Sistem Kronologis, dan Sistem Nomor Urut register buku agenda surat',
        'Sistem Kronologis, Sistem Abjad, dan Sistem Nomor Urut kendali tanpa klasifikasi masalah'
      ],
      2,
      '5 Filing System klasik: Nama -> Abjad; Kabupaten/Provinsi -> Geografis/Wilayah; KP/HK/Pokok Masalah -> Subjek! Urut tanggal jatuh tempo = Kronologis.',
      'Berdasarkan 5 sistem pemberkasan standar kearsipan (UU 43/2009), penyusunan menurut nama menggunakan Sistem Abjad, menurut daerah kabupaten/kota menggunakan Sistem Geografis/Wilayah, dan menurut kode topik urusan dinas (KP/HK) memakai Sistem Subjek/Pokok Masalah (Opsi {OPSI}).'
    ],
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8123',
      'Saat mencari satu berkas kontrak pemeliharaan gedung semester lalu di laci Tata Usaha, dibutuhkan waktu 25 menit hanya untuk membuka puluhan map yang ternyata mencampurkan surat tagihan listrik, berkas cuti pegawai, dan kontrak vendor berdasarkan urutan tanggal tiba surat semata tanpa tunjuk silang maupun daftar isi berkas. Kelemahan mendasar tata kearsipan aktif tersebut terhadap UU No. 43 Tahun 2009 adalah...',
      [
        'Penggunaan map berwarna hijau untuk seluruh kontrak pengadaan barang/jasa yang tidak sesuai warna tema logo kementerian',
        'Kegagalan memberkas berbasis kode klasifikasi subjek dan ketiadaan daftar berkas sehingga temu balik lambat',
        'Terlalu rajin mengetik indeks nama vendor ke kartu kendali sebelum masuk lemari besi',
        'Pemisahan berkas arsip dinamis aktif di Unit Pengolah dari arsip inaktif di Records Center yang seharusnya dicampur ke dalam satu kardus',
        'Terlalu cepatnya masa simpan tagihan bulanan sehingga harus langsung dikirim ke ANRI pusat',
      ],
      1,
      'Temu balik arsip aktif di instansi pemerintah wajib cepat (indikator < 1 menit!) dengan memberkas berbasis kode klasifikasi subjek + Daftar Berkas & Daftar Isi Berkas, bukan mencampur seluruh topik dalam satu ordner kronologis mentah.',
      'Sistem penyimpanan yang mencampurkan berbagai jenis urusan hanya berdasarkan tanggal datang tanpa klasifikasi pokok masalah, tunjuk silang, dan daftar berkas/daftar isi melanggar prinsip pemberkasan UU 43/2009 & PP 28/2012 karena menghambat penemuan kembali arsip secara cepat dan tepat (Opsi {OPSI}).'
    ],
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8124',
      'Kantor Wilayah menerima berkas kerja sama perbatasan/regulasi nasional strategis yang menurut PP No. 28 Tahun 2012 dan UU No. 43 Tahun 2009 berkaitan langsung dengan keberadaan serta kelangsungan hidup bangsa dan negara. Kategori khusus beserta kewajiban pengelolaannya yang tepat bagi berkas tersebut adalah...',
      [
        'Arsip Biasa yang boleh musnah setelah 2 tahun asal sudah dipindai resolusi rendah oleh staf',
        'Arsip Inaktif Sementara yang wajib dibagikan salinannya ke pengunjung loket layanan hukum',
        'Arsip Terjaga yang wajib dilindungi serta dilaporkan daftar dan salinan autentiknya ke ANRI sesuai aturan',
        'Arsip Duplikasi Non-Kearsipan yang dikelola sepenuhnya oleh panitia lelang KPKNL sebagai barang milik negara habis pakai',
        'Arsip Pribadi Pejabat yang wajib dibawa pulang oleh Kepala Kanwil saat memasuki masa purna bakti sebagai kenang-kenangan kedinasan'
      ],
      2,
      'UU 43/2009 & PP 28/2012 mengenal "Arsip Terjaga" (menyangkut keberadaan/kelangsungan hidup bangsa & negara, mis. perbatasan/aset strategis negara) -> wajib dilindungi & diserahkan daftar + salinan autentik ke ANRI!',
      'Arsip yang menyangkut eksistensi dan kelangsungan hidup bangsa/negara diklasifikasikan sebagai Arsip Terjaga dalam UU 43/2009 & PP 28/2012 yang pelindungan, pemberkasan, serta pelaporan salinan autentiknya ke ANRI diatur secara ketat (Opsi {OPSI}).'
    ],
    [
      'Klasifikasi Arsip & Sistem Pemberkasan', 'prk81-arsip-klasifikasi', 'SKB-PRK-V8125',
      'Seorang pejabat meminta salinan satu berkas arsip kepegawaian inaktif yang sudah tersimpan di Records Center Kanwil untuk keperluan audit inspektorat selama tiga hari. Tata tertib peminjaman arsip inaktif yang benar agar keutuhan berkas tetap terjaga menurut standar kearsipan UU No. 43 Tahun 2009 adalah...',
      [
        'Mempersilakan staf pejabat mengambil sendiri bundel asli dari rak Records Center tanpa tanda tangan buku peminjaman asal berjanji dikembalikan minggu depan',
        'Mencatat peminjam, nomor berkas, dan tanggal kembali pada kartu kendali/out sheet serta membatasi waktu pinjam',
        'Memberikan seluruh lemari arsip kepegawaian untuk dibawa keluar gedung menggunakan kendaraan sewa agar tim audit leluasa membaca di hotel',
        'Mewajibkan pejabat yang meminjam menukar berkas asli dengan uang jaminan tunai yang disimpan oleh petugas tata usaha sebagai kas kecil divisi',
        'Merobek dua lembar halaman surat paling relevan saja untuk dipinjamkan sementara lalu membiarkan sisa map berkas di rak tanpa catatan keluar'
      ],
      1,
      'Kontrol peminjaman arsip (Out Guide / Out Sheet + formulir pinjam): JANGAN pernah melepas arsip asli tanpa tanda bukti pinjam, pengganti posisi map (out guide), dan batas waktu kembali; apalagi merobek berkas!',
      'Keamanan dan akuntabilitas arsip di Unit Kearsipan (UU 43/2009 & PP 28/2012) mewajibkan setiap peminjaman arsip tercatat pada kartu/formulir peminjaman, penempatan penunjuk keluar (out guide) pada rak, serta pemantauan pengembalian dalam kondisi utuh (Opsi {OPSI}).'
    ],

    /* === 5. JRA, PENYUSUTAN, PEMUSNAHAN & PIDANA KEARSIPAN (6 soal) === */
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8126',
      'Dalam rangka efisiensi gudang Kanwil, Kepala Subbagian Umum menugaskan Pengadministrasi mengecek 30 boks arsip yang tertera pada Jadwal Retensi Arsip (JRA) dengan rincian: 15 boks arsip keuangan berketerangan "Musnah" tetapi masih masuk pemeriksaan audit BPK berjalan, dan 15 boks nota pengantar surat lama retensi di bawah 10 tahun yang habis retensinya serta berketerangan "Musnah". Mengacu UU No. 43 Tahun 2009 dan PP No. 28 Tahun 2012, tindakan yang sah adalah...',
      [
        'Memusnahkan segera seluruh 30 boks dengan mesin pencacah kertas agar laporan kebersihan gudang segera disampaikan ke Kakanwil',
        'Menahan pemusnahan 15 boks terkait audit; memproses 15 boks bebas perkara lewat Panitia & persetujuan resmi',
        'Membakar 15 boks audit dahulu agar kesalahan SPJ tak terbaca oleh pemeriksa eksternal',
        'Menjual 30 boks kertas ke pengepul lalu membagikan uangnya untuk konsumsi lembur pegawai',
        'Memasukkan seluruh 30 boks tersebut menjadi Arsip Statis Permanen dan mengirimkannya langsung ke gedung arsip daerah tanpa daftar pertelaan'
      ],
      1,
      'Syarat mutlak pemusnahan arsip (PP 28/2012): habis masa retensi JRA + tidak punya nilai guna + TIDAK terkait penyelesaian perkara hukum/audit + dinilai Panitia Penilai + SK & Berita Acara!',
      'Sesuai UU 43/2009 dan PP 28/2012, arsip yang masih berkaitan dengan penyelesaian suatu perkara atau audit berjalan dilarang dimusnahkan meskipun masa retensinya habis. Hanya arsip bebas sengketa berstatus Musnah yang boleh diajukan melalui Panitia Penilai, persetujuan pejabat berwenang, SK, dan Berita Acara (Opsi {OPSI}).'
    ],
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8127',
      'Panitia Penilai Arsip Kanwil memeriksa kelompok arsip keuangan strategis yang menurut Jadwal Retensi Arsip (JRA) memiliki masa simpan total (aktif dan inaktif) di atas 10 tahun dan telah berstatus akhir "Musnah", serta tidak sedang tersangkut perkara hukum. Pejabat yang wajib memberikan persetujuan tertulis sebelum penetapan keputusan pemusnahan menurut PP No. 28 Tahun 2012 dan UU No. 43 Tahun 2009 adalah...',
      [
        'Pengadministrasi Perkantoran senior yang membawahi kunci gudang dan bagian rumah tangga kantor wilayah',
        'Ketua Rukun Tetangga setempat yang menyaksikan pengangkutan kardus bekas keluar kompleks perkantoran kementerian',
        'Kepala ANRI secara tertulis sebelum SK pemusnahan resmi ditetapkan oleh pimpinan instansi pencipta arsip',
        'Pimpinan penyedia jasa pengangkut sampah kertas komersial yang menandatangani kuitansi timbangan limbah perkantoran',
        'Pegawai honorer resepsionis yang menerima amplop paket ekspedisi barang dari vendor penyedia alat tulis kantor'
      ],
      2,
      'PP 28/2012: Pemusnahan arsip instansi pusat dengan masa retensi ≥ 10 tahun wajib memperoleh persetujuan tertulis KEPALA ANRI (sedangkan < 10 tahun oleh Pimpinan Pencipta Arsip)!',
      'Berdasarkan PP No. 28 Tahun 2012 pelaksana UU 43/2009, pemusnahan arsip di instansi pusat yang memiliki masa retensi sekurang-kurangnya 10 tahun wajib mendapat persetujuan tertulis dari Kepala ANRI sebelum ditetapkan dengan keputusan pimpinan dan dituangkan ke Berita Acara (Opsi {OPSI}).'
    ],
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8128',
      'Seorang oknum staf tata usaha dengan sengaja memusnahkan sejumlah dokumen asli tanpa melalui JRA dan tanpa persetujuan pejabat berwenang bahkan memperjualbelikan arsip bernilai guna tinggi secara ilegal demi keuntungan pribadi. Mengacu ketentuan pidana pada Pasal 81 dan Pasal 83 UU No. 43 Tahun 2009 tentang Kearsipan, konsekuensi hukum paling tepat atas perbuatan tersebut adalah...',
      [
        'Cukup dikenai sanksi teguran lisan pimpinan unit tanpa ada ancaman hukuman pidana penjara karena kertas dianggap limbah kantor',
        'Dihukum mengganti rugi seharga kertas HVS baru per rim kepada koperasi pegawai bagian umum tanpa proses hukum eksternal',
        'Terancam pidana penjara 5 tahun (Pasal 81 UU 43/2009) atau 10 tahun untuk arsip terjaga (Pasal 83 UU 43/2009)',
        'Hanya diberi pemotongan uang makan selama satu bulan selama surat pemberhentian tidak dicatat dalam buku agenda keluar',
        'Bebas dari sanksi pidana maupun disiplin kepegawaian apabila hasil penjualan berkas disetor seluruhnya ke rekening pengadaan ATK ruangan'
      ],
      2,
      'Ingat Pasal 81 & Pasal 83 UU 43/2009: Memusnahkan/memperjualbelikan arsip ilegal = pidana penjara maks 5 tahun (Ps 81) s.d. 10 tahun untuk arsip terjaga (Ps 83) + denda!',
      'UU No. 43 Tahun 2009 mengatur ancaman pidana ketat: Pasal 81 UU 43/2009 memidanakan pemusnahan atau penyerahan/penjualan arsip di luar prosedur sah hingga 5 tahun penjara, dan Pasal 83 UU 43/2009 mengancam hingga 10 tahun penjara bagi pelanggaran arsip terjaga (Opsi {OPSI}).'
    ],
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8129',
      'Saat terjadi gempa dan kebocoran atap parah di lantai arsip Kanwil Kemenkum, puluhan dokumen sertifikat aset, kontrak jangka panjang asli, serta brosur publikasi kegiatan terendam air hujan. Merujuk kewajiban pelindungan arsip vital pada Pasal 56 UU No. 43 Tahun 2009, urutan langkah penyelamatan dan pemulihan arsip yang benar adalah...',
      [
        'Menghancurkan seluruh berkas basah termasuk sertifikat aset agar jamur tak menyebar ke loket',
        'Mengamankan brosur acara dahulu lalu menjemur sertifikat tanah di parkir tanpa daftar arsip',
        'Memprioritaskan evakuasi, pengamanan fisik/duplikasi, serta rekonstruksi teknis Arsip Vital sesuai prosedur',
        'Membiarkan seluruh kardus terendam selama dua minggu sembari menunggu anggaran perbaikan gedung cair pada tahun anggaran berikutnya',
        'Menyerahkan sertifikat tanah yang masih basah kepada pihak pemulung kertas tanpa mencatat nomor inventaris di buku daftar arsip'
      ],
      2,
      'Pasal 56 UU 43/2009 mewajibkan program perlindungan arsip vital melalui identifikasi, metode duplikasi/cadangan off-site, pengamanan gedung, serta rekonstruksi saat bencana!',
      'Sesuai Pasal 56 UU 43/2009, pelindungan arsip vital menuntut prioritas penyelamatan pertama atas dokumen tak tergantikan (sertifikat tanah, akta, kontrak jangka panjang) beserta pemulihan/rekonstruksi teknis dan pencadangan aman (Opsi {OPSI}).'
    ],
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8130',
      'Untuk melengkapi berkas akreditasi tata kelola kearsipan Kanwil, tim pengolah meminta Anda mencantumkan komponen wajib isi suatu Jadwal Retensi Arsip (JRA) beserta tiga bentuk penyusutan arsip menurut UU No. 43 Tahun 2009 dan PP No. 28 Tahun 2012. Pernyataan yang paling lengkap dan akurat adalah...',
      [
        'JRA berisi nomor HP pejabat dan alamat kurir; tiga penyusutan meliputi fotokopi, penjilidan ulang, serta penjualan kertas bekas kiloan',
        'JRA berisi retensi aktif–inaktif & nasib akhir (Musnah/Dinilai Kembali/Permanen); penyusutan berupa pemindahan, pemusnahan, dan penyerahan statis',
        'JRA hanya memuat daftar arsip statis saja; sedangkan penyusutan dilakukan tiap minggu dengan membakar seluruh nota dinas berusia di atas satu bulan',
        'JRA memuat harga satuan ATK tahunan; tiga bentuk penyusutan terdiri dari pengarsipan abjad, penyortiran geografis, dan pelabelan map ordner warna',
        'JRA berisi jadwal piket satpam gudang arsip; penyusutan wajib dilakukan secara lisan oleh pelaksana persuratan tanpa melibatkan ANRI maupun arsiparis'
      ],
      1,
      'Hafalkan 3 Wujud Penyusutan (PP 28/2012): (1) Pemindahan arsip inaktif ke Unit Kearsipan, (2) Pemusnahan arsip habis retensi, (3) Penyerahan arsip statis ke ANRI; isi JRA = jangka aktif + inaktif + keterangan Musnah/Dinilai Kembali/Permanen!',
      'Menurut UU 43/2009 dan PP 28/2012, JRA memuat sekurang-kurangnya jangka simpan aktif dan inaktif serta keterangan nasib akhir (Musnah, Dinilai Kembali, Permanen), sementara 3 wujud penyusutan ialah pemindahan arsip inaktif, pemusnahan, dan penyerahan arsip statis ke lembaga kearsipan/ANRI (Opsi {OPSI}).'
    ],
    [
      'JRA, Penyusutan & Hukum Kearsipan', 'prk81-jra-penyusutan', 'SKB-PRK-V8131',
      'Saat pelaksanaan fisik pemusnahan arsip inaktif non-sengketa yang telah mendapat SK dan persetujuan resmi berdasarkan PP No. 28 Tahun 2012 dan UU No. 43 Tahun 2009, siapa pihak saksi minimal serta dokumen final yang wajib dibuat pada hari eksekusi pemusnahan (pencacahan/peleburan)?',
      [
        'Disaksikan hanya oleh petugas kebersihan tanpa dokumen tertulis apa pun asalkan seluruh kertas sudah hancur tidak berbentuk tulisan lagi',
        'Disaksikan minimal unit hukum dan pengawasan internal (APIP) disertai Berita Acara + Daftar Arsip Dimusnahkan',
        'Cukup difoto memakai ponsel pribadi pengadministrasi lalu dikirim lewat status media sosial sebagai bukti transparansi penghancuran berkas',
        'Disaksikan oleh penyedia jasa pencacah swasta saja dengan bukti timbang kiloan tanpa melampirkan rincian nomor register arsip yang dimusnahkan',
        'Dibuatkan surat izin cuti bersama bagi seluruh Panitia Penilai tanpa menandatangani Berita Acara agar riwayat berkas lama terhapus otomatis'
      ],
      1,
      'Eksekusi pemusnahan arsip (PP 28/2012) wajib dilakukan total hingga tak dikenali fisik/informasinya, disaksikan minimal unit hukum & unit pengawasan internal (APIP/Inspektorat), serta dituangkan dalam Berita Acara + Daftar Arsip yang Dimusnahkan!',
      'PP No. 28 Tahun 2012 mensyaratkan pemusnahan fisik dilakukan secara total, disaksikan minimal perwakilan unit hukum dan unit pengawasan internal, serta didokumentasikan lewat Berita Acara Pemusnahan dan Daftar Arsip yang Dimusnahkan (Opsi {OPSI}).'
    ],

    /* === 6. PENATAUSAHAAN BMN (PP 27/2014 jo. 28/2020 & PMK 181/2016) (6 soal) === */
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8132',
      'Auditor memeriksa kecocokan pencatatan Barang Milik Negara (BMN) pada Kanwil Kemenkum mengacu PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 dan PMK No. 181/PMK.06/2016. Di dalam ruangan Bagian Tata Usaha terdapat meja kerja, printer, komputer, dan lemari arsip; sedangkan di garasi kantor terdapat mobil dinas operasional dan gedung utama berdiri di atas tanah bersertifikat. Dokumen inventaris yang tepat bagi kedua kelompok aset tersebut berturut-turut adalah...',
      [
        'Kartu Identitas Barang (KIB) untuk printer/meja ruangan dan Daftar Barang Ruangan (DBR) untuk tanah serta gedung perkantoran utama',
        'Daftar Barang Lainnya (DBL) untuk seluruh kendaraan pelat merah dan KIB untuk kertas HVS',
        'DBR untuk meja, printer, dan komputer di ruangan tersebut serta KIB untuk tanah, gedung, dan mobil dinas',
        'Berita Acara Serah Terima (BAST) saja untuk seluruh aset tetap selama sepuluh tahun tanpa perlu menempel daftar barang di dinding ruangan kerja',
        'DBR cukup dicatat pada buku kas kecil bendahara tanpa masuk pembukuan aplikasi SAKTI',
      ],
      2,
      'Bedakan dokumen BMN (PMK 181/2016): KIB = Tanah, Gedung/Bangunan, Jalan/Irigasi, Kendaraan Dinas; DBR = barang inventaris di dalam ruangan kerja; DBL = barang di luar kategori KIB/DBR!',
      'Sesuai PP 27/2014 jo. PP 28/2020 dan PMK No. 181/PMK.06/2016, peralatan yang berada dan digunakan dalam ruangan (meja, komputer, printer) dicatat dalam Daftar Barang Ruangan (DBR), sedangkan aset strategis permanen/bergerak seperti tanah, gedung, dan kendaraan dinas dicatat pada KIB (Opsi {OPSI}).'
    ],
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8133',
      'Dua unit laptop kantor dan tiga lemari besi di Divisi Pelayanan Hukum dipindahkan secara sepihak ke ruang arsip lantai bawah karena perpindahan pegawai, tanpa pemberitahuan ke operator BMN/SAKTI maupun pembaruan daftar barang yang tertempel di kedua pintu ruangan. Konsekuensi audit yang muncul akibat kelalaian penatausahaan DBR berdasarkan PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 adalah...',
      [
        'Otomatis menghapus tanggung jawab pengawas atas hilangnya aset karena perpindahan di dalam satu gedung tidak dihitung sebagai mutasi lokasi',
        'Menjadi temuan ketidaksesuaian fisik dan pembukuan (DBR/SAKTI) saat opname karena aset di ruang asal raib',
        'Membuat nilai penyusutan laptop di neraca keuangan meningkat dua kali lipat secara otomatis tanpa berita acara pemeriksaan fisik',
        'Membebaskan pengguna ruangan dari tanggung jawab keamanan asal barcode ditempel lakban',
        'Status kedua laptop berubah menjadi persediaan habis pakai yang boleh dibawa pulang pegawai',
      ],
      1,
      'Kaidah audit opname BMN: Setiap mutasi ruang internal wajib diikuti pembaruan DBR + pembaruan data lokasi pada aplikasi BMN/SAKTI agar fisik sesuai catatan!',
      'Ketidakcocokan antara posisi fisik aset di ruangan dengan Daftar Barang Ruangan (DBR) dan daftar induk di sistem BMN akan menjadi temuan pemeriksaan fisik (opname BMN) dalam audit BPK maupun APIP (Opsi {OPSI}).'
    ],
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8134',
      'Gudang penyimpanan Bagian Umum menumpuk 12 unit komputer desktop pengadaan tahun 2016 yang sudah rusak berat (mati total/perbaikan melebihi nilai wajar). Salah satu pegawai mengusulkan agar PC bekas itu dijual langsung ke tukang loak minggu depan dan uangnya dimasukkan ke kas arisan kantor tanpa prosedur penghapusan. Penilaian kepatuhan usulan tersebut menurut PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 dan PMK No. 181/PMK.06/2016 adalah...',
      [
        'Usulan sah dilakukan karena umur ekonomis komputer tahun 2016 sudah di atas 5 tahun dan nilainya nol rupiah di neraca akuntansi pemerintah',
        'Usulan boleh dilakukan asalkan diketahui Ketua RT setempat tanpa perlu mengajukan surat permohonan penghapusan kepada KPKNL/Pengelola Barang',
        'Dilarang; barang rusak berat wajib lewat inventarisasi panitia, izin Pengelola/KPKNL, SK Penghapusan, & lelang/musnah',
        'Cukup mencoret manual nama komputer pada lembar DBR memakai tipe-x lalu memasukkan hasil penjualan rongsokan untuk membeli kopi tamu kantor',
        'Pengadministrasi berhak menghibahkan langsung 12 unit komputer rusak kepada kerabat dekat tanpa berita acara serah terima maupun persetujuan kementerian'
      ],
      2,
      'Barang BMN rusak berat TIDAK BOLEH dibuang/dijual sendiri meski nilai buku nol! Wajib lewat Panitia Peneliti/Inventarisasi -> izin Pengelola Barang (KPKNL) -> SK Pemindahtanganan/Penghapusan -> hapus di SAKTI!',
      'Berdasarkan PP 27/2014 jo. PP 28/2020 dan PMK No. 181/PMK.06/2016, penjualan atau pemusnahan BMN rusak berat secara sepihak dilarang keras; harus diawali usulan penelitian, persetujuan Pengelola Barang/KPKNL atau Pengguna sesuai kewenangan, penetapan SK Penghapusan, serta berita acara lelang/pemusnahan resmi (Opsi {OPSI}).'
    ],
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8135',
      'Pada tanggal 29 Desember menjelang tutup buku tahun anggaran, rekanan penyedia alat tulis dan pemindai baru mengirim separuh jumlah barang di DIPA sementara sisanya baru dapat tiba tanggal 10 Januari. Vendor meminta staf tata usaha ikut menandatangani Berita Acara Serah Terima (BAST) 100% bertanggal mundur/seolah lunas diterima 29 Desember agar uang kontrak cepat cair penuh. Sikap paling tepat sesuai PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 adalah...',
      [
        'Menandatangani BAST 100% per 29 Desember agar serapan anggaran Kanwil terlihat sempurna',
        'Menerima permintaan vendor asalkan penyedia berjanji secara lisan di WhatsApp akan melunasi kekurangan barang pada minggu ketiga Januari',
        'Menolak keras BAST fiktif/backdate dan hanya mencatat serah terima sesuai jumlah fisik riil yang benar tiba',
        'Mengubah jumlah unit di SPK menjadi separuhnya tanpa addendum PPK agar BAST terlihat cocok',
        'Menyimpan draf BAST tanpa tanggal dan tanpa tanda tangan panitia penerima hasil pekerjaan lalu mencairkan tagihan lunas ke rekening vendor'
      ],
      2,
      'Pantangan audit mutlak BPK/APIP: BAST 100% fiktif atau backdate (tanggal mundur saat barang belum tiba)! Akibatnya temuan kerugian negara/manipulasi pertanggungjawaban!',
      'BAST adalah bukti otentik pemeriksaan fisik barang milik negara; menandatangani BAST penuh untuk barang yang belum diterima (backdate/fiktif) merupakan pelanggaran berat pertanggungjawaban keuangan dan penatausahaan BMN (Opsi {OPSI}).'
    ],
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8136',
      'Pada proses serah terima kendaraan dinas operasional baru hasil pengadaan di Kanwil Kemenkum berdasarkan PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 serta PMK No. 181/PMK.06/2016, pengadministrasi membantu penyiapan administrasi pencatatan barang milik negara. Langkah administrasi awal yang tepat setelah BAST sah ditandatangani adalah...',
      [
        'Langsung membagi kendaraan ke pegawai pelaksana untuk dipakai mudik akhir pekan tanpa nomor polisi dinas dan tanpa entri kode barang',
        'Mencatat ke SAKTI, menerbitkan KIB, menempel kode register BMN, dan mengurus SK Penetapan Status Penggunaan',
        'Menempatkan data STNK dan BPKB kendaraan hanya ke dalam Daftar Barang Ruangan (DBR) ruang tunggu tamu agar mudah diperiksa oleh sopir cadangan',
        'Mengusulkan lelang kendaraan dinas baru ke KPKNL sebelum genap sebulan dipakai dinas',
        'Menyimpan BPKB asli kendaraan dinas di dashboard mobil bersama kunci cadangan bensin',
      ],
      1,
      'Siklus masuk BMN kendaraan: BAST sah -> bukukan di SAKTI/SIMAK-BMN -> terbitkan KIB (Arsip Vital BPKB amankan!) -> label register aset -> ajukan Penetapan Status Penggunaan (PSP)!',
      'BMN baru setelah BAST sah wajib segera dicatat dalam pembukuan (SAKTI/SIMAK-BMN), dibuatkan KIB untuk aset kendaraan bermotor, dilabeli nomor registrasi, diamankan dokumen kepemilikannya sebagai arsip vital, dan diproses penetapan status penggunaannya (Opsi {OPSI}).'
    ],
    [
      'Penatausahaan BMN & Inventaris Ruangan', 'prk81-bmn-inventaris', 'SKB-PRK-V8137',
      'Operator BMN di Bagian Tata Usaha dan Umum ingin memastikan data persediaan ATK (kertas, toner, map dinas) serta barang inventaris aset tetap (rak besi dan monitor) di Kanwil tidak selisih saat rekonsiliasi akhir semester menurut PMK No. 181/PMK.06/2016 dan PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020. Pengendalian administrasi gudang ATK paling efektif adalah...',
      [
        'Membebaskan siapa saja masuk gudang mengambil dus kertas dan toner tanpa kartu kendali stok karena barang persediaan tidak dicatat di neraca',
        'Mencatat persediaan habis pakai ke dalam Kartu Identitas Barang (KIB) khusus kendaraan serta menghapus data stok tiap hari Jumat sore',
        'Menerapkan kartu stok masuk-keluar berbasis bon permintaan unit, stock opname berkala, dan sinkronisasi pembukuan',
        'Menyimpan seluruh ATK pengadaan baru di bagasi mobil pengadministrasi selama tiga bulan agar tidak menumpuk di lemari gudang bagian umum',
        'Menyamakan harga seluruh sisa stok akhir tahun menjadi nol rupiah pada laporan keuangan meski masih ada seratus rim kertas utuh di rak'
      ],
      2,
      'Persediaan habis pakai (ATK) dikendalikan via Kartu Kendali/Kartu Stok + Bon Permintaan unit + Stock Opname periodik -> sinkron dengan pembukuan aplikasi BMN/Persediaan!',
      'Pengendalian barang persediaan wajib menggunakan pencatatan kartu stok masuk-keluar berdasarkan bon permintaan resmi, disertai stock opname periodik untuk menjamin akurasi fisik dengan pembukuan akhir semester (Opsi {OPSI}).'
    ],

    /* === 7. KESEKRETARIATAN RAPAT, PROTOKOL (UU 9/2010) & SPPD (6 soal) === */
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8138',
      'Dua hari lagi Kanwil Kemenkum menyelenggarakan Rapat Koordinasi Harmonisasi Perda bersama Sekretaris Daerah dan Biro Hukum Provinsi. Sebagai penanggung jawab persiapan administrasi kesekretariatan rapat yang profesional, kelengkapan yang wajib disiapkan sejak pra-rapat hingga akhir rapat adalah...',
      [
        'Mengirim undangan 30 menit sebelum rapat dimulai tanpa agenda topik, lalu menyerahkan rekaman suara mentah berdurasi 3 jam sebagai notula final',
        'Mengirim undangan + bahan H-2 beragenda jelas, menyiapkan daftar hadir ruang, dan menyusun notula keputusan, PIC, serta tenggat',
        'Membuat daftar hadir yang diisi sendiri oleh pengadministrasi tanpa tanda tangan peserta supaya waktu pembukaan rapat dapat dipercepat sepuluh menit',
        'Mengundang kasubbag umum saja tanpa pokok bahasan rapat ke narasumber hingga siang',
        'Menyalin candaan peserta verbatim tanpa mencatat keputusan maupun penanggung jawab aksi',
      ],
      1,
      'Kunci Rapat Dinas efektif: Pra-rapat (undangan + agenda jelas + bahan H-2 + daftar hadir/ruang) -> Notula berorientasi aksi (pokok bahasan + KEPUTUSAN FINAL + PIC + TENGGAT, BUKAN transkrip obrolan kosong)!',
      'Kesekretariatan rapat menuntut penyampaian undangan dan bahan rapat memadai sebelum acara, penyiapan daftar hadir serta logistik, serta penyusunan notula padat yang merangkum keputusan final, penanggung jawab (PIC), dan tenggat tindak lanjut (Opsi {OPSI}).'
    ],
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8139',
      'Dalam upacara pelantikan notaris dan acara resmi Kanwil yang dihadiri tamu kehormatan utama sesuai UU No. 9 Tahun 2010 tentang Keprotokolan, Panitia harus menata Tata Tempat (Preseance) kursi kehormatan di barisan panggung depan. Prinsip penempatan duduk yang benar menurut kaidah keprotokolan di Indonesia adalah...',
      [
        'Pejabat tertinggi selalu duduk di kursi ujung kiri paling luar menghadap pintu keluar gedung',
        'Tempat duduk barisan depan dibagi berdasarkan urutan abjad nama panggilan tamu undangan serta warna kemeja batik yang seragam dengan panitia',
        'Tokoh paling dihormati berada di posisi tengah atau sebelah kanan pejabat kedua (kaidah sebelah kanan lebih terhormat)',
        'Tuan rumah rapat wajib duduk di kursi tengah paling depan meskipun mengundang Menteri atau Gubernur selaku pejabat negara yang lebih tinggi tingkatnya',
        'Tamu yang datang paling awal otomatis menempati kursi depan tanpa urutan protokol resmi',
      ],
      2,
      '3 Tata Keprotokolan UU 9/2010: Tata Tempat (Preseance), Tata Upacara, Tata Penghormatan. Kaidah emas Preseance: posisi TENGAH atau SEBELAH KANAN pejabat posisi kedua adalah yang paling terhormat!',
      'Berdasarkan prinsip Tata Tempat (Preseance) dalam UU No. 9 Tahun 2010 tentang Keprotokolan, posisi kehormatan tertinggi berada di tengah (bila jumlah ganjil) atau sebelah kanan (bila berpasangan) dengan kaidah sebelah kanan lebih terhormat daripada sebelah kiri (Opsi {OPSI}).'
    ],
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8140',
      'Seorang pegawai pulang dari perjalanan dinas luar kota dan menyerahkan berkas pertanggungjawaban SPPD ke Bagian Umum untuk diverifikasi. Di dalamnya terdapat Surat Tugas, lembar SPPD kosong tanpa tanda tangan dan cap pejabat instansi tujuan, serta kuitansi hotel tulisan tangan bertarif Rp1.800.000/malam yang terlihat baru dicoret dari tarif riil Rp850.000/malam. Langkah verifikasi SPPD paling benar adalah...',
      [
        'Meloloskan pembayaran penuh Rp1.800.000/malam asalkan pegawai bersangkutan menjanjikan bagian persentase selisihnya kepada verifikator berkas',
        'Meminjam stempel kantor sendiri lalu menstempel kolom pejabat tujuan pada lembar SPPD agar berkas tampak lengkap saat diperiksa bendahara',
        'Menolak SPPD tanpa cap pejabat tujuan dan memverifikasi ulang bukti at cost otentik bebas dari praktik mark-up',
        'Membayarkan seluruh biaya perjalanan dinas ke rekening pegawai yang sama untuk dua instansi pengundang berbeda supaya tidak rugi ongkos',
        'Membuang seluruh tiket transportasi asli dari berkas pertanggungjawaban agar penghitungan anggaran biaya riil lebih ringkas dalam satu baris'
      ],
      2,
      'Verifikasi SPPD wajib cermat: Surat Tugas + lembar SPPD sah bertanda tangan & cap instansi tujuan + bukti riil/at cost otentik — TOLAK keras mark-up kuitansi atau klaim fiktif/ganda!',
      'Pengadministrasi wajib memverifikasi kelengkapan syarat SPPD (pengesahan tanda tangan dan cap pejabat tujuan pada lembar SPPD serta kuitansi/tiket at cost otentik) dan menolak tegas manipulasi atau mark-up biaya perjalanan dinas (Opsi {OPSI}).'
    ],
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8141',
      'Pada pelaksanaan acara seremonial penyerahan sertifikat merek kolektif yang dihadiri pejabat daerah, petugas protokol harus menerapkan tiga ruang lingkup pengaturan keprotokolan berdasarkan UU No. 9 Tahun 2010 secara lengkap. Ketiga tata pokok yang dimaksud dalam undang-undang keprotokolan tersebut adalah...',
      [
        'Tata Naskah Dinas, Tata Kearsipan Dinamis, dan Tata Penghapusan Barang Milik Negara pada kementerian vertikal',
        'Tata Anggaran Belanja Modal, Tata Pengadaan Jasa Katering, dan Tata Pemeliharaan Kendaraan Dinas Jabatan',
        'Tata Tempat (Preseance), Tata Upacara, dan Tata Penghormatan terhadap lambang negara serta pejabat resmi',
        'Tata Ruang Kantor Terbuka, Tata Jam Kerja Pegawai ASN, dan Tata Penomoran Surat Keluar pada Sistem Informasi Kearsipan',
        'Tata Penyelenggaraan Rapat Internal, Tata Pembagian Konsumsi Tamu VIP, dan Tata Pemberian Piagam Penghargaan Tahunan Pegawai'
      ],
      2,
      'Hafalkan 3 pilar UU No. 9 Tahun 2010: (1) Tata Tempat, (2) Tata Upacara, (3) Tata Penghormatan!',
      'UU No. 9 Tahun 2010 mendefinisikan keprotokolan meliputi tiga lingkup utama: Tata Tempat (pengaturan posisi/tempat duduk), Tata Upacara (tata urutan dan pelaksanaan acara resmi/kenegaraan), dan Tata Penghormatan (penghormatan terhadap lambang negara, lagu kebangsaan, dan pejabat) (Opsi {OPSI}).'
    ],
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8142',
      'Setelah rapat lintas divisi selesai, dua kepala bagian berbeda pendapat mengenai apakah unit AHU atau unit Umum yang wajib mengirim surat konfirmasi ke notaris beserta tanggal batas pengirimannya karena isi notula yang dibuat petugas lama tidak menyebut poin keputusan final secara jelas. Unsur esensial notula rapat yang seharusnya tercantum untuk mencegah konflik koordinasi tersebut adalah...',
      [
        'Daftar menu makan siang, merek proyektor ruangan, serta jumlah sisa kursi barisan belakang',
        'Catatan komentar santai tiap peserta secara berurutan per menit tanpa kesimpulan tertulis, tanda tangan notulis, maupun pengesahan pimpinan',
        'Pokok bahasan, keputusan final rapat, penanggung jawab aksi (PIC), tenggat waktu, serta pengesahan pimpinan & notulis',
        'Salinan seluruh pasal peraturan daerah dari halaman awal hingga akhir tanpa ringkasan aksi tindak lanjut masing-masing divisi teknis',
        'Daftar riwayat pendidikan seluruh peserta sejak SD sebagai lampiran resmi daftar hadir',
      ],
      2,
      'Notula profesional = Alat Akuntabilitas Aksi! Wajib berisi: Pokok bahasan + Keputusan final + PIC (penanggung jawab) + Batas waktu + Tanda tangan Notulis & Pengesahan Pimpinan.',
      'Notula yang efektif bukan sekadar transkrip mentah, melainkan memuat pokok bahasan, keputusan yang disepakati, penanggung jawab (PIC), tenggat waktu tindak lanjut, serta disahkan notulis dan pimpinan rapat (Opsi {OPSI}).'
    ],
    [
      'Kesekretariatan Rapat, Protokol & SPPD', 'prk81-rapat-protokol', 'SKB-PRK-V8143',
      'Dua pegawai ditugaskan melakukan pembinaan JDIHN ke Kabupaten X selama dua hari dengan Surat Tugas yang sama, namun salah seorang di antaranya ternyata ikut pula menandatangani daftar hadir rapat luring di Kanwil pada kedua hari tersebut secara penuh di kota asal dan tetap mengajukan klaim lumsump penuh perjalanan dinas. Sikap verifikator SPPD saat mendeteksi kejanggalan jadwal itu adalah...',
      [
        'Tetap mencairkan uang harian perjalanan dinas kedua hari karena Surat Tugas sudah terlanjur diberi nomor sebelum keberangkatan pegawai bersangkutan',
        'Menghapus nama pegawai bersangkutan dari daftar hadir rapat luring Kanwil agar tidak terlihat bentrok dengan bukti kuitansi penginapan luar kota',
        'Menahan verifikasi SPPD, meminta klarifikasi bukti otentik tugas di Kabupaten X, dan melapor berjenjang',
        'Membagi uang harian perjalanan dinas setengah untuk staf verifikator dan setengah lagi untuk pegawai yang tidak berangkat ke lokasi tugas',
        'Mengubah tanggal keberangkatan di lembar SPPD dengan pulpen hapus supaya seolah perjalanan dilakukan akhir pekan setelah rapat luring usai'
      ],
      2,
      'Irisan tanggal SPPD vs absensi/daftar hadir di kantor asal = red flag klasik perjalanan dinas fiktif! Verifikator WAJIB menahan klaim, klarifikasi bukti otentik, dan lapor atasan!',
      'Tumpang tindih bukti kehadiran di kantor asal dengan klaim perjalanan dinas luar kota menuntut penahanan verifikasi berkas, klarifikasi bukti pelaksanaan riil (cap tujuan/tiket/dokumentasi sah), serta pelaporan berjenjang agar terhindar dari pembayaran fiktif (Opsi {OPSI}).'
    ],

    /* === 8. LAYANAN PUBLIK 14 KOMPONEN, ZI, KIP/PPID & UU PDP (7 soal) === */
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8144',
      'Di ruang tunggu loket Pelayanan Hukum Kanwil Kemenkum, tim evaluator menilai pemenuhan 14 komponen Standar Pelayanan menurut UU No. 25 Tahun 2009 dan PermenPANRB No. 15 Tahun 2014. Pengunjung harus selalu melihat informasi persyaratan berkas, prosedur alur, jangka waktu selesai, tarif PNBP resmi, produk layanan, serta kanal aduan pada papan pengumuman/layar loket. Enam unsur yang langsung bersentuhan dengan masyarakat tersebut termasuk kelompok komponen...',
      [
        'Manufacturing (pengelolaan internal kantor yang berjumlah delapan komponen dan wajib dirahasiakan dari pemohon layanan)',
        'Service Delivery (6 komponen penyampaian layanan yang langsung berinteraksi dan wajib dipublikasikan transparan kepada publik)',
        'Evaluasi Kinerja Tahunan (PermenPANRB 14/2017) yang menggantikan seluruh syarat hukum dasar pelayanan publik di instansi vertikal',
        'Daftar Barang Ruangan loket pelayanan umum yang cukup ditempel pada balik pintu gudang Bagian Umum kantor wilayah',
        'Klasifikasi Informasi Dikecualikan yang hanya boleh dibaca oleh Pejabat Pengelola Informasi dan Dokumentasi (PPID) tingkat pusat'
      ],
      1,
      '14 Komponen Standar Pelayanan (UU 25/2009 & PermenPANRB 15/2014): 6 Service Delivery (persyaratan, prosedur, waktu, biaya, produk, pengaduan) + 8 Manufacturing (internal kantor)!',
      'Sesuai UU 25/2009 dan PermenPANRB 15/2014, 14 komponen Standar Pelayanan terbagi menjadi 6 komponen Service Delivery (yang berhadapan langsung dan wajib transparan bagi pemohon) dan 8 komponen Manufacturing (pengelolaan proses internal instansi) (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8145',
      'Seorang pengunjung datang ke loket pengadministrasian Kanwil dan bertanya: "Kenapa di sini ada jalur antrean prioritas untuk lansia dan ibu hamil, padahal teman saya yang datang lebih dulu menunggu? Dan apakah kuesioner kepuasan di meja ini wajib diisi?". Jawaban petugas loket sesuai prinsip Zona Integritas, UU No. 25 Tahun 2009, dan PermenPANRB No. 14 Tahun 2017 adalah...',
      [
        'Menghapus jalur prioritas lansia/disabilitas mulai siang hari agar seluruh pemohon berdesakan dalam satu antrean tunggal tanpa keistimewaan apa pun',
        'Menjelaskan jalur kelompok rentan wajib inklusif bebas pungli, sementara kuesioner SKM untuk evaluasi mutu layanan',
        'Mengizinkan teman pengunjung masuk lewat pintu belakang asal membeli materai dari petugas',
        'Mewajibkan pemohon memberi nilai SKM "Sangat Puas" sebagai syarat mendapat nomor agenda',
        'Menolak melayani pertanyaan warga tersebut karena petugas loket hanya bertugas mengecap nomor urut kertas tanpa fungsi edukasi standar pelayanan'
      ],
      1,
      'Layanan Inklusif + SKM (PermenPANRB 14/2017): Kelompok rentan (disabilitas, lansia, ibu hamil) berhak atas jalur prioritas yang sah (bukan KKN/percaloan!), dan SKM wajib objektif (dilarang memaksa nilai!).',
      'Pelayanan publik prima (UU 25/2009) dan pembangunan Zona Integritas mewajibkan akses inklusif kelompok rentan secara adil (bebas pungli/jalur belakang) serta penyelenggaraan Survei Kepuasan Masyarakat (PermenPANRB 14/2017) secara sukarela dan objektif (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8146',
      'Seorang pemohon informasi publik meminta data daftar alamat dan foto KTP seluruh pemohon pendaftaran merek perseorangan periode triwulan lalu melalui petugas Tata Usaha dengan alasan keterbukaan sesuai UU No. 14 Tahun 2008 (KIP). Petugas mengecek bahwa permintaan tersebut menyangkut hak pribadi orang lain dan belum diproses lewat PPID. Sikap administratif paling tepat adalah...',
      [
        'Segera mencetak daftar NIK serta foto KTP pemohon lain tersebut karena seluruh dokumen di instansi pemerintah wajib dibuka bebas tanpa pengecualian',
        'Mengirim salinan KTP pemohon lewat WhatsApp pribadi agar tidak meninggalkan catatan surat keluar di buku register kantor wilayah',
        'Menahan data pribadi yang dikecualikan UU 14/2008 dan mengarahkan permohonan resmi lewat PPID untuk uji konsekuensi',
        'Menolak seluruh pengunjung yang menanyakan laporan kinerja maupun daftar informasi berkala PPID meski sudah dipublikasikan di portal resmi',
        'Memungut tarif konsultasi informal lima puluh ribu rupiah per berkas fotokopi data tanpa kuitansi PNBP negara yang sah'
      ],
      2,
      'UU 14/2008 (KIP): Data hak pribadi & HAKI belum terdaftar termasuk Informasi yang Dikecualikan; seluruh permohonan resmi disalurkan melalui PPID (bukan bagi-bagi berkas di meja TU)!',
      'UU No. 14 Tahun 2008 (KIP) mengatur pembagian informasi publik (Berkala, Serta-Merta, Setiap Saat, dan Dikecualikan termasuk hak pribadi warga) dengan mekanisme permintaan terstruktur melalui PPID setelah uji konsekuensi (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8147',
      'Dalam pengolahan database peserta sosialisasi hukum serta berkas kepegawaian Kanwil berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), petugas menemukan dua tabel: Tabel A berisi Nama, Alamat, Nomor HP, dan NIK; Tabel B berisi rekam medis riwayat penyakit menular, data biometrik sidik jari, dan data keuangan pribadi pegawai. Pengelompokan menurut Pasal 4 UU No. 27 Tahun 2022 yang benar adalah...',
      [
        'Tabel A merupakan Data Pribadi Spesifik yang dilarang dikumpulkan kantor, sedangkan Tabel B adalah Data Umum bebas dipublikasikan di lobi',
        'Keduanya termasuk Informasi Berkala UU KIP yang wajib ditempel seluruhnya di papan pengumuman umum setiap awal semester',
        'Tabel A memuat Data Pribadi Umum, sedangkan Tabel B (kesehatan, biometrik, keuangan pribadi) ialah Data Pribadi Spesifik',
        'Hanya NIK pada Tabel A yang dilindungi undang-undang, sedangkan rekam medis dan biometrik pegawai bebas dibagikan di grup pesan antar-staf',
        'Data pada Tabel A dan Tabel B otomatis menjadi milik pribadi pengadministrasi pencatat sejak disimpan di komputer tata usaha tanpa kewajiban kerahasiaan'
      ],
      2,
      'Pasal 4 UU 27/2022 (PDP): Data Pribadi Spesifik = kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi, & data lain sesuai ketentuan; Data Umum = nama, gender, NIK, agama, status kawin, alamat/HP!',
      'Pasal 4 UU No. 27 Tahun 2022 membagi data pribadi menjadi bersifat Spesifik (data kesehatan, biometrik, genetika, catatan kejahatan, anak, keuangan pribadi) dan bersifat Umum (nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, data terkombinasi seperti alamat/NIK) (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8148',
      'Seorang operator layanan mengirim keliru file lampiran PDF berisi scan KTP dan akta puluhan pemohon layanan AHU kepada alamat surel eksternal yang salah, sehingga terjadi insiden kegagalan pelindungan data pribadi. Berdasarkan Pasal 46 UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, batas waktu maksimal penyampaian pemberitahuan tertulis dari pengendali data kepada subjek data dan otoritas berwenang adalah...',
      [
        'Maksimal 30 hari kalender setelah akhir tahun anggaran sambil menunggu audit Inspektorat',
        'Paling lambat 3 × 24 jam sejak diketahui disertai penjelasan dampak serta upaya penanganan kebocoran',
        'Tidak perlu memberitahukan pihak pemohon maupun pimpinan unit selama penerima surel salah berjanji menghapus pesan tanpa membaca isinya',
        'Cukup menunggu adanya gugatan pengadilan dari salah satu pemilik KTP sebelum membuat berita acara pencabutan akses surel kantor',
        'Maksimal 14 hari kerja setelah seluruh NIK pemohon diganti manual oleh unit kepegawaian',
      ],
      1,
      'Angka wajib hafal Pasal 46 UU No. 27 Tahun 2022 (UU PDP): Insiden kebocoran/kegagalan pelindungan data pribadi wajib diberitahukan tertulis paling lambat 3 × 24 jam!',
      'Pasal 46 UU No. 27 Tahun 2022 mewajibkan pengendali data pribadi menyampaikan pemberitahuan tertulis paling lambat 3 × 24 jam kepada subjek data dan lembaga berwenang apabila terjadi kegagalan pelindungan data pribadi (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8149',
      'Saat melayani masyarakat di Kanwil Kemenkum, tim penyusun keterbukaan informasi memisahkan empat berkas untuk daftar PPID menurut UU No. 14 Tahun 2008: (1) Laporan Kinerja & Profil Kanwil tahunan; (2) Peringatan dini gangguan keamanan/keselamatan layanan gedung mendadak; (3) SOP serta alur standar layanan loket AHU/KI; (4) Hasil uji konsekuensi berkas rahasia pengawasan. Jenis informasi yang berkategori "Berkala", "Serta-Merta", dan "Setiap Saat" secara berurutan adalah...',
      [
        '(4) hasil uji rahasia, (3) SOP loket, dan (1) laporan kinerja tahunan di portal resmi instansi',
        '(3) SOP layanan, (4) berkas rahasia, dan (2) peringatan dini darurat keamanan gedung kantor',
        '(1) Laporan Kinerja Berkala, (2) peringatan darurat Serta-Merta, dan (3) SOP layanan tersedia Setiap Saat',
        '(2) peringatan darurat gedung, (1) laporan kinerja berkala, dan (4) berkas rahasia pribadi pemohon merek',
        '(1) Laporan Kinerja tahunan, (4) data pribadi KTP warga, dan (3) daftar rekening gaji pegawai Kanwil'
      ],
      2,
      '4 kategori UU 14/2008 (KIP): Berkala (profil/kinerja/keuangan min. 6 bulan/1 th) | Serta-Merta (ancam hajat hidup/ketertiban umum mendadak) | Setiap Saat (SOP/daftar informasi/hasil putusan) | Dikecualikan (rahasia pribadi/negara)!',
      'UU No. 14 Tahun 2008 mengklasifikasikan profil dan laporan kinerja ke dalam Informasi Berkala, peringatan ancaman hajat hidup/keamanan mendadak sebagai Informasi Serta-Merta, serta SOP dan peraturan layanan sebagai Informasi Setiap Saat (Opsi {OPSI}).'
    ],
    [
      'Pelayanan Publik, KIP/PPID & UU PDP', 'prk81-layanan-kip-pdp', 'SKB-PRK-V8150',
      'Evaluasi eksternal menunjukkan indeks pengaduan di sebuah Kanwil rendah bukan karena minimnya keluhan warga, melainkan karena kotak pengaduan fisik dikunci rapat tanpa pernah dibuka sementara kanal aduan resmi (SP4N-LAPOR! & pengawas internal) tidak diinformasikan di ruang loket. Perbaikan yang paling sesuai dengan UU No. 25 Tahun 2009 dan PermenPANRB No. 15 Tahun 2014 adalah...',
      [
        'Menghapus kotak saran dan menutup kanal pengaduan daring agar skor evaluasi terlihat bersih',
        'Membuka kanal pengaduan resmi transparan, menunjuk pengelola aktif, menindaklanjuti sesuai SOP, & menjaga kerahasiaan pelapor',
        'Mengharuskan setiap pelapor keluhan layanan menyertakan fotokopi akta notaris dan uang jaminan administrasi sebelum keluhannya dibaca pimpinan',
        'Menjadikan 8 komponen Manufacturing sebagai syarat fotokopi tambahan di meja loket warga',
        'Membalas seluruh keluhan warga di media sosial memakai akun pribadi pengadministrasi dengan nada membela diri tanpa memeriksa fakta antrean'
      ],
      1,
      'Penanganan pengaduan merupakan salah satu dari 6 komponen Service Delivery UU 25/2009 & PermenPANRB 15/2014: wajib mudah diakses, dikelola aktif, ditindaklanjuti cepat, dan aman bagi pelapor!',
      'Pengelolaan pengaduan merupakan komponen wajib Service Delivery (UU 25/2009 & PermenPANRB 15/2014) yang menuntut keterbukaan kanal resmi, petugas pengelola, kepastian batas waktu tindak lanjut, dan evaluasi perbaikan layanan berkelanjutan (Opsi {OPSI}).'
    ],

    /* === 9. LITERASI KOMPUTER PERKANTORAN: EXCEL, MAIL MERGE & SIBER (6 soal) === */
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8151',
      'Seorang Pengadministrasi Perkantoran menyalin 1.200 baris NIK 16-digit pemohon ke spreadsheet Excel dari file sumber CSV, tetapi Excel otomatis memformatnya menjadi notasi ilmiah `3,27301E+15` dan saat dikembalikan ke format Number ternyata digit terakhir ke-16 berubah menjadi angka `0`. Penyebab teknis beserta pencegahan yang benar adalah...',
      [
        'Excel membatasi maksimum 1.000 baris sehingga sisa NIK di bawahnya dibulatkan jadi nol',
        'Presisi angka Excel hanya 15 digit sehingga digit ke-16 terpotong; format kolom sebagai Text (@) sejak impor',
        'Komputer mengalami kekurangan RAM di bawah 4 GB sehingga rumus VLOOKUP menghapus satu angka paling belakang dari setiap kolom angka genap',
        'Solusinya cukup memperlebar ukuran lebar kolom ke 40 poin lalu mengganti jenis font menjadi Calibri 11 pada seluruh lembar kerja setelah angka nol muncul',
        'Memakai COUNTIFS dan IFERROR bersamaan di sel pertama agar digit ke-16 kembali utuh lagi',
      ],
      1,
      'Batas presisi angka Excel = 15 digit! Digit ke-16 pada NIK/No. KK/Resi bank akan dibulatkan jadi 0 jika disimpan sebagai Number—WAJIB berformat Text (@) sejak proses impor/input!',
      'Excel mempertahankan presisi numerik maksimum 15 digit sehingga angka ke-16 NIK dibulatkan ke nol saat tersimpan sebagai Number. Untuk mencegah kerusakan permanen tersebut, kolom NIK wajib ditetapkan bertipe Text (@) atau diawali petik tunggal sebelum impor/entri (Opsi {OPSI}).'
    ],
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8152',
      'Pada sheet `ReferensiUnit`, kolom A berisi `Nama Divisi/Unit` (A2:A25) dan kolom B berisi `Kode Surat` (B2:B25). Pada sheet `RekapSurat`, Anda memiliki `Kode Surat` di sel B5 dan ingin menarik otomatis `Nama Divisi/Unit` dari sebelah kiri kolom `Kode Surat` tersebut tanpa mengubah struktur tabel referensi maupun memunculkan `#N/A` jika kode belum terdaftar. Formula yang paling tepat digunakan adalah...',
      [
        '`=VLOOKUP(B5; ReferensiUnit!A2:B25; -1; TRUE)` karena parameter minus satu membaca ke kiri kolom dan TRUE mencari terdekat',
        '`=IFERROR(INDEX(ReferensiUnit!$A$2:$A$25; MATCH(B5; ReferensiUnit!$B$2:$B$25; 0)); "Belum Ada")` atau `XLOOKUP`',
        '`=COUNTIFS(ReferensiUnit!A2:A25; B5; ReferensiUnit!B2:B25; "Exact")` untuk menampilkan teks nama divisi secara langsung ke dalam sel tujuan',
        '`=SUMIFS(ReferensiUnit!$A$2:$A$25; ReferensiUnit!$B$2:$B$25; B5)` dengan mengubah seluruh sel referensi menjadi tipe format tanggal pendek',
        '`=VLOOKUP(B5; ReferensiUnit!A2:B25; 2; FALSE)` meskipun posisi kunci pencarian kode surat berada pada kolom kedua sebelah kanan nama divisi'
      ],
      1,
      'Kelemahan VLOOKUP: tak bisa mencari ke KIRI dan indeks kolom tak boleh negatif! Solusi presisi & profesional: INDEX-MATCH (0 = exact match) atau XLOOKUP, dibungkus IFERROR(...) untuk cegah #N/A!',
      'VLOOKUP mensyaratkan kolom kunci di paling kiri dan tidak mendukung indeks kolom negatif. Memadukan INDEX dan MATCH (dengan tipe kecocokan persis 0) atau XLOOKUP memungkinkan pencarian ke kiri, sementara IFERROR mencegah tampilan error #N/A saat kode belum ditemukan (Opsi {OPSI}).'
    ],
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8153',
      'Kepala Bagian Umum meminta rekap cepat dari tabel 2.500 baris `SuratMasuk` di Excel: kolom C (`C2:C2501`) mencatat nama Divisi tujuan (`"Pelayanan Hukum"`, `"PUU"`, `"Umum"`), dan kolom F (`F2:F2501`) mencatat status (`"Selesai"` atau `"Pending"`). Anda harus menghitung otomatis berapa banyak surat untuk Divisi `"Pelayanan Hukum"` yang statusnya masih `"Pending"`. Rumus yang paling tepat adalah...',
      [
        '`=VLOOKUP("Pelayanan Hukum"; C2:F2501; 4; FALSE)` karena fungsi lookup selalu menjumlahkan total seluruh baris yang berstatus pending',
        '`=COUNTIFS(C2:C2501; "Pelayanan Hukum"; F2:F2501; "Pending")` karena menghitung jumlah baris bersyarat ganda sekaligus',
        '`=SUMIFS(C2:C2501; F2:F2501; "Pending"; C2:C2501; "Pelayanan Hukum")` untuk menjumlah teks',
        '`=COUNTIF(C2:F2501; "Pelayanan Hukum+Pending")` pakai operator tambah dua kolom sekaligus',
        '`=AVERAGE(C2:C2501; F2:F2501)` setelah mengetik ulang seluruh data status surat menjadi angka biner nol dan satu secara manual per baris'
      ],
      1,
      'Bedakan rumus agregasi bersyarat: Hitung jumlah baris (frekuensi) ≥ 2 syarat = COUNTIFS; Jumlahkan nominal angka ≥ 2 syarat = SUMIFS! (Bukan SUMIFS untuk kolom teks!)',
      'Untuk mencacah banyaknya item (frekuensi baris) yang memenuhi lebih dari satu kriteria teks (Divisi = "Pelayanan Hukum" DAN Status = "Pending"), fungsi Excel yang tepat adalah COUNTIFS dengan pasangan range-kriteria secara berurutan (Opsi {OPSI}).'
    ],
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8154',
      'Kanwil Kemenkum akan mencetak 350 surat undangan personal ke notaris dan pimpinan daerah dari satu templat surat Word, di mana setiap surat memiliki nama pejabat, wilayah kerja, dan nomor kursi undangan berbeda yang sudah tersusun rapi di tabel Excel. Fitur serta langkah paling efisien dan minim human-error yang harus dipilih Pengadministrasi Perkantoran adalah...',
      [
        'Menyalin satu file Word menjadi 350 file terpisah dengan Ctrl+C/Ctrl+V lalu mengganti satu per satu nama beserta alamat undangan secara manual semalaman',
        'Memakai fitur Mail Merge di Word yang ditautkan ke file sumber Excel lalu meninjau pratinjau hasil (Preview Results) sebelum menerbitkan surat',
        'Mengubah format seluruh file Excel menjadi gambar JPG terpisah lalu menempelkannya tepat di bawah kop surat Word agar margin kanan tidak bergeser',
        'Mengetik seluruh 350 nama pejabat di kolom lampiran tabel VLOOKUP tanpa menyertakan kolom nama maupun wilayah tujuan pada masing-masing surat',
        'Memanfaatkan fungsi COUNTIFS pada Word untuk memunculkan alamat dan jabatan tujuan secara acak saat dokumen dicetak melalui printer jaringan'
      ],
      1,
      'Menghasilkan puluhan/ratusan surat massal terpersonalisasi dari database Excel -> pakai fitur MAIL MERGE (Select Recipients -> Insert Merge Field -> Preview Results -> Finish & Merge)!',
      'Fitur Mail Merge mengintegrasikan templat dokumen utama pada pengolah kata dengan sumber data terstruktur di Excel, sehingga pencetakan atau ekspor ratusan surat terpersonalisasi berjalan jauh lebih cepat dan bebas salah ketik berulang (Opsi {OPSI}).'
    ],
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8155',
      'Saat memeriksa kotak masuk surel dinas Bagian Umum, Anda melihat email pengirim mirip alamat sekretariat pusat dengan subjek mendesak: "REVISI PEMOTONGAN GAJI — BUKA SEGERA", berisi lampiran file bernama `revisi_gaji_kanwil.pdf.exe` dan tautan login ulang akun SRIKANDI ke domain aneh. Tindakan keamanan siber perkantoran paling tepat adalah...',
      [
        'Mengklik dua kali lampiran `revisi_gaji_kanwil.pdf.exe` guna memeriksa apakah nominal pemotongan gaji pegawai divisi Anda ikut tercatat di dalam dokumen',
        'Meneruskan pesan beserta lampirannya ke seluruh grup WhatsApp Kanwil agar pegawai lain ikut mencoba masuk menggunakan NIP dan kata sandi mereka',
        'Tidak menjalankan ekstensi `.pdf.exe` maupun mengeklik tautan asing (phishing/malware), verifikasi resmi, lalu lapor tim TI',
        'Mengetikkan NIP serta kode OTP autentikasi ganda pada halaman tautan login baru tersebut agar akun SRIKANDI Kanwil tidak terblokir secara sepihak',
        'Mematikan fitur autentikasi ganda (MFA) akun persuratan kantor supaya pesan surel serupa di masa depan langsung masuk otomatis tanpa peringatan blokir'
      ],
      2,
      'Waspadai Social Engineering & Ekstensi Ganda (.pdf.exe = executable malware!): Jangan klik tautan/lampiran, JANGAN beri kata sandi/OTP, verifikasi lewat kontak resmi & lapor unit TI/CSIRT!',
      'Lampiran berakhiran `.exe` yang menyamar memakai `.pdf.exe` serta tautan login domain tidak resmi merupakan ciri serangan phishing/ransomware; petugas dilarang mengeksekusi file atau mengisi kredensial dan wajib melaporkannya ke pengelola TI/CSIRT (Opsi {OPSI}).'
    ],
    [
      'Komputer Perkantoran, Excel & Keamanan Data', 'prk81-komputer-excel', 'SKB-PRK-V8156',
      'Hard disk komputer operasional tata usaha yang menyimpan ratusan file register surat dan rekap BMN tiba-tiba rusak mendadak tanpa sempat diperbaiki. Agar musibah kehilangan data serupa tidak melumpuhkan administrasi Kanwil di masa mendatang, penerapan kaidah Backup 3-2-1 yang paling tepat diterapkan pengadministrasi adalah...',
      [
        'Menyimpan 3 salinan folder kerja di partisi C, D, dan E di dalam hard disk yang sama',
        'Menyimpan 3 salinan pada minimal 2 media berbeda (mis. PC & eksternal), dengan 1 salinan terpisah di cloud resmi/off-site',
        'Mengirim salinan folder basis data NIK serta surat rahasia kantor ke dua flashdisk pribadi tanpa sandi lalu menyimpannya di dalam saku jaket kerja',
        'Menghapus dokumen asli setiap bulan dari komputer kantor agar cukup ada satu file tunggal di flashdisk panitia yang dipinjam bergantian tiap ruangan',
        'Mencetak semua tabel 5.000 baris ke kertas tiap Jumat tanpa salinan elektronik di peladen',
      ],
      1,
      'Prinsip emas Backup 3-2-1: 3 Salinan data (1 utama + 2 cadangan) · pada 2 Media penyimpanan berbeda · dan minimal 1 Salinan berada di lokasi terpisah (off-site / cloud resmi terenkripsi)!',
      'Strategi Backup 3-2-1 mewajibkan tersedianya 3 salinan data pada sekurang-kurangnya 2 jenis media penyimpanan berbeda dengan 1 salinan berada di lokasi terpisah/off-site atau cloud resmi instansi yang aman sehingga tahan kegagalan perangkat maupun bencana lokal (Opsi {OPSI}).'
    ],

    /* === 10. MANAJEMEN ASN, DISIPLIN PP 94/2021, CUTI & ATURAN PINDAH (7 soal) === */
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8157',
      'Sebagai petugas rekapitulasi absensi di Bagian Tata Usaha, Anda menemukan rekap tahun berjalan seorang PNS pelaksana yang tidak masuk kerja tanpa alasan sah secara akumulatif selama 12 hari kerja (tidak berturut-turut), sementara pegawai lain tidak masuk kerja tanpa alasan sah selama 10 hari kerja terus-menerus. Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, sanksi disiplin masing-masing pelanggaran tersebut adalah...',
      [
        'Pegawai bolos 12 hari mendapat teguran lisan, sedangkan pegawai bolos 10 hari berturut-turut mendapat pernyataan tidak puas secara tertulis',
        'Keduanya terkena teguran tertulis ringan karena total bolos belum menyentuh 28 hari kerja',
        'Bolos kumulatif 12 hari = potong tukin 25% selama 6 bulan (sedang); bolos 10 hari beruntun = pemberhentian (berat)',
        'Bolos kumulatif 12 hari langsung diberhentikan sebagai PNS, sedangkan bolos 10 hari berturut-turut hanya dipotong cuti tahunannya menjadi dua hari kerja',
        'Keduanya cukup menandatangani surat maaf bermeterai kepada Kasubbag tanpa tim pemeriksa',
      ],
      2,
      'Tabel kritis PP 94/2021 wajib hafal: 11–13 hari kumulatif = potong tukin 25% 6 bulan (Sedang); 28 hari kumulatif ATAU 10 hari kerja TERUS-MENERUS = Hukuman Berat Pemberhentian!',
      'Menurut PP No. 94 Tahun 2021, tidak masuk kerja tanpa alasan sah kumulatif 11–13 hari dikenai hukuman sedang pemotongan tukin 25% selama 6 bulan, sedangkan tidak masuk kerja terus-menerus selama 10 hari kerja langsung dikenai hukuman berat pemberhentian dengan hormat tidak atas permintaan sendiri (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8158',
      'Dalam penyusunan daftar usulan penjatuhan hukuman disiplin pegawai di lingkungan Kanwil berdasarkan PP No. 94 Tahun 2021, Anda diminta mengelompokkan tiga tingkatan hukuman disiplin resmi (Ringan, Sedang, dan Berat) sesuai regulasi terbaru yang berlaku saat ini (setelah PP No. 94 Tahun 2021 mengganti aturan lama yang masih memuat penundaan KGB/KP sebagai hukuman sedang). Pengelompokan yang akurat saat ini adalah...',
      [
        'Ringan: teguran lisan/tertulis; Sedang: penundaan kenaikan gaji berkala 1 tahun & penundaan kenaikan pangkat; Berat: penurunan pangkat setingkat',
        'Ringan: teguran lisan/tertulis/tak puas tertulis; Sedang: potong tukin 25% (6/9/12 bln); Berat: turun/bebas jabatan atau diberhentikan',
        'Ringan: pemotongan gaji pokok 50%; Sedang: mutasi lintas pulau tanpa surat tugas; Berat: kurungan badan di kantor inspektorat selama tiga puluh hari',
        'Ringan: pengurangan hak cuti tahunan seluruhnya; Sedang: pernyataan tidak puas tertulis; Berat: penundaan pencairan sertifikat kinerja bulanan',
        'Ringan: kerja lembur akhir pekan tanpa bayaran; Sedang: teguran tertulis dari atasan; Berat: penundaan kenaikan gaji berkala paling lama dua tahun'
      ],
      1,
      'Perubahan besar PP 94/2021 vs PP 53/2010: Hukuman Sedang BUKAN lagi tunda KGB/pangkat—kini murni Pemotongan Tukin 25% (6, 9, 12 bln)! Dan Berat: Turun jabatan 12 bln, Bebas jabatan jadi pelaksana 12 bln, atau Pemberhentian!',
      'PP No. 94 Tahun 2021 menetapkan jenis hukuman disiplin Ringan (teguran lisan, teguran tertulis, pernyataan tidak puas tertulis), Sedang (pemotongan tukin 25% untuk 6, 9, atau 12 bulan), dan Berat (penurunan jabatan, pembebasan dari jabatan menjadi jabatan pelaksana, serta pemberhentian dengan hormat tidak atas permintaan sendiri) (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8159',
      'Seorang CPNS yang baru bekerja terus-menerus selama 7 bulan ingin mengajukan hak Cuti Tahunan selama 10 hari kerja untuk berlibur ke luar kota, sementara seorang PNS lain yang sudah bekerja 6 tahun mengajukan cuti untuk keperluan melahirkan anak keduanya. Berdasarkan PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020, perlakuan administratif permohonan kedua jenis cuti tersebut yang tepat adalah...',
      [
        'Keduanya wajib disetujui penuh karena setiap CPNS langsung memperoleh hak 12 hari Cuti Tahunan sejak bulan pertama menerima SPMT',
        'Cuti Tahunan 10 hari CPNS ditolak (hak baru timbul setelah 1 tahun kerja terus-menerus); Cuti Melahirkan 3 bulan diproses sah',
        'Pengajuan Cuti Melahirkan 3 bulan bagi anak kedua ditolak karena menurut PP 17/2020 jatah cuti melahirkan hanya untuk persalinan anak pertama saja',
        'Cuti Tahunan dapat diajukan setelah 7 bulan kerja dengan menggabung Cuti Besar & CLTN',
        'Pegawai yang mengambil Cuti Melahirkan anak kedua otomatis kehilangan hak gaji pokoknya',
      ],
      1,
      'Cek syarat cuti (PP 11/2017 jo. PP 17/2020): Cuti Tahunan (12 hari kerja) syarat masa kerja terus-menerus MIN 1 TAHUN (kecuali ada alasan penting mendesak dipotong cuti tahunan); Cuti Melahirkan = 3 bulan untuk anak ke-1 s.d. ke-3!',
      'Mengacu PP 11/2017 jo. PP 17/2020, hak Cuti Tahunan selama 12 hari kerja hanya diberikan kepada PNS/CPNS yang telah bekerja terus-menerus paling kurang 1 tahun, sedangkan Cuti Melahirkan selama 3 bulan menjadi hak sah bagi persalinan anak pertama hingga ketiga (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8160',
      'Pada proses verifikasi berkas pengajuan mutasi pegawai di Subbagian Kepegawaian Kanwil, ditemukan permohonan pindah ke pemerintah daerah asal dari seorang pelamar yang lulus jalur pengadaan CPNS dan baru genap 2 tahun bertugas sejak diangkat sebagai CPNS. Merujuk ketentuan pengadaan ASN terbaru pada PermenPANRB No. 18 Tahun 2026 (Pasal 55 ayat 2 & 4), dampak hukum pengajuan pindah tersebut adalah...',
      [
        'Wajib dikabulkan otomatis oleh Kepala Kanwil dalam waktu 7 hari kerja apabila pegawai bersangkutan mendapatkan surat pengantar dari RT domisili baru',
        'Wajib mengabdi tanpa mengajukan pindah alasan pribadi paling singkat 5 tahun sejak diangkat sebagai CPNS (tetap mengajukan dianggap mengundurkan diri)',
        'Diizinkan pindah kapan saja setelah prajabatan asal mengganti biaya meterai pendaftaran CAT',
        'Boleh disetujui pengadministrasi lewat nota dinas internal tanpa perlu persetujuan BKN',
        'Menjadikan pegawai tersebut naik pangkat satu tingkat secara otomatis untuk mengompensasi keinginannya kembali mengabdi di daerah asal kelahiran'
      ],
      1,
      'PermenPANRB No. 18 Tahun 2026 (Pasal 55 ayat 2 & 4): CPNS wajib mengabdi & TIDAK mengajukan pindah instansi dengan alasan pribadi paling singkat 5 tahun sejak diangkat sebagai CPNS -> nekat mengajukan dianggap MENGUNDURKAN DIRI!',
      'Berdasarkan PermenPANRB No. 18 Tahun 2026 tentang Pengadaan Pegawai ASN (Pasal 55 ayat 2 & 4, serta Pasal 66), pelamar yang telah dinyatakan lulus wajib mengabdi pada instansi yang dilamar dan tidak mengajukan pindah instansi dengan alasan pribadi paling singkat 5 tahun sejak diangkat sebagai CPNS; pelanggaran ketentuan ini dianggap mengundurkan diri (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8161',
      'Seorang PNS senior di unit kerja ingin menggunakan hak cutinya untuk menunaikan ibadah haji yang kedua kalinya selama 45 hari kerja. Di sisi lain, seorang pegawai muda baru saja mengalami duka cita karena orang tua kandungnya wafat di luar pulau dan membutuhkan izin mendadak selama 7 hari kerja. Menurut klasifikasi jenis cuti dalam PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020, pasangan jenis cuti yang tepat adalah...',
      [
        'Cuti Tahunan 45 hari untuk ibadah haji kedua dan Cuti Besar selama tiga bulan penuh bagi pegawai yang orang tuanya meninggal dunia',
        'Cuti di Luar Tanggungan Negara (CLTN) sebagai syarat wajib perjalanan haji pertama maupun kedua dan Cuti Sakit bagi pegawai berduka cita',
        'Cuti Besar (syarat 5 tahun kerja, maks 3 bulan) untuk haji dan Cuti Alasan Penting (maks 1 bulan) untuk duka keluarga inti',
        'Cuti Alasan Penting selama tiga tahun untuk ibadah haji kedua serta pengurangan Cuti Melahirkan bagi pegawai yang berduka mendadak',
        'Izin lisan tanpa surat cuti tertulis bagi kedua pegawai supaya tidak menambah beban pengetikan surat pada pengadministrasi kepegawaian'
      ],
      2,
      'Bedakan penggunaan cuti (PP 11/2017 jo. PP 17/2020): Ibadah keagamaan (mis. haji) -> Cuti Besar (min 5 th kerja, maks 3 bln); Keluarga inti sakit keras/meninggal/menikah -> Cuti Alasan Penting (CAP, maks 1 bulan)!',
      'Pada PP 11/2017 jo. PP 17/2020, Cuti Besar diberikan antara lain untuk pemenuhan kewajiban agama (masa kerja min. 5 tahun, maks 3 bulan), sedangkan musibah kematian atau sakit keras keluarga inti termasuk hak Cuti Alasan Penting paling lama 1 bulan (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8162',
      'Dalam sistem kepegawaian nasional yang diatur melalui UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (UU ASN), seorang pimpinan unit mendadak menanyakan status hukum petugas layanan non-ASN lama tanpa perjanjian resmi, kategori resmi jenis Pegawai ASN, serta nilai dasar yang wajib diinternalisasi oleh seluruh pelaksana di Kanwil. Jawaban paling akurat sesuai UU No. 20 Tahun 2023 adalah...',
      [
        'Pegawai ASN meliputi PNS, PPPK, dan honorer lepas seumur hidup tanpa batas usia pensiun',
        'Pegawai ASN terdiri atas PNS dan PPPK, berlandaskan nilai BerAKHLAK, serta melarang pengangkatan non-ASN baru',
        'Hanya pejabat struktural eselon II dan III yang berstatus ASN dalam UU 20/2023, sedangkan pelaksana SLTA Sederajat merupakan pegawai swasta kontrak lepas',
        'Nilai ASN membolehkan dukungan aktif ke partai politik selama tak memakai atribut dinas',
        'PNS yang diangkat di bawah UU 20/2023 tidak dikenai batas hukum disiplin apabila lupa merekam daftar hadir harian selama tiga minggu penuh'
      ],
      1,
      'Poin utama UU No. 20 Tahun 2023 (UU ASN): Pegawai ASN = PNS + PPPK (penataan non-ASN diselesaikan & dilarang angkat non-ASN baru); Core Values resmi ASN = BerAKHLAK + asas Netralitas!',
      'UU No. 20 Tahun 2023 menetapkan Pegawai ASN terdiri atas PNS dan PPPK dengan nilai dasar resmi BerAKHLAK serta melarang instansi mengangkat pegawai non-ASN untuk mengisi jabatan ASN (Opsi {OPSI}).'
    ],
    [
      'Manajemen ASN, Disiplin PNS & Cuti', 'prk81-asn-disiplin', 'SKB-PRK-V8163',
      'Di rekapitulasi absensi unit, seorang PNS menyerahkan surat keterangan sakit rawat inap dari dokter rumah sakit selama 20 hari berturut-turut, namun staf baru langsung mencatatnya sebagai bolos kerja karena melampaui angka 10 hari berturut-turut dalam PP No. 94 Tahun 2021. Koreksi prosedur kepegawaian yang tepat berdasarkan PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020 dan PP No. 94 Tahun 2021 adalah...',
      [
        'Tetap menjatuhkan hukuman disiplin pemberhentian berat karena setiap absen di atas 10 hari kerja berturut-turut otomatis disamakan dengan bolos tanpa alasan',
        'Mengubah status 20 hari sakit tersebut menjadi Cuti Alasan Penting agar pegawai tetap dipotong tunjangan kinerja sebesar 25% selama sembilan bulan',
        'Bukan bolos (ada alasan medis sah); Cuti Sakit > 14 hari wajib melampirkan surat tim penguji kesehatan Kemenkes',
        'Memotong jatah Cuti Tahunan 12 hari tahun depan beserta delapan hari gaji pokok pegawai',
        'Meminta pegawai hadir paksa rekam biometrik satu jam sehari selama masih rawat inap',
      ],
      2,
      'Jebakan HOTS PP 94/2021 vs PP 17/2020: Hukuman bolos hanya berlaku jika "TANPA ALASAN YANG SAH"! Jika sakit > 14 hari = Cuti Sakit dengan surat keterangan Tim Penguji Kesehatan Kemenkes!',
      'Ketidakhadiran karena sakit berbukti medis sah bukan pelanggaran disiplin (bukan tanpa alasan sah). Mengacu PP 11/2017 jo. PP 17/2020, pengajuan Cuti Sakit lebih dari 14 hari wajib melampirkan surat keterangan dokter/tim penguji kesehatan pemerintah yang ditetapkan Menteri Kesehatan (Opsi {OPSI}).'
    ],

    /* === 11. INTEGRITAS, ANTI-GRATIFIKASI & BENTURAN KEPENTINGAN (6 soal) === */
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8164',
      'Menjelang lebaran, rekanan jasa percetakan map dinas mengirim parsel buah serta amplop berisi uang Rp2.500.000 kepada staf Bagian Umum lewat pos satpam sebagai "ucapan terima kasih" karena tagihan pengadaan tepat waktu diproses, tanpa pemberitahuan sebelumnya kepada penerima. Mengacu Pasal 12B dan Pasal 12C UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (UU Tipikor), kewajiban mutlak penerima agar gugur ancaman pidananya adalah...',
      [
        'Membuka amplop untuk disedekahkan secara anonim lalu membagikan buah parsel ke seluruh rekan kerja satu ruangan agar merata dan adil',
        'Mengembalikan barang ke kurir secara diam-diam keesokan hari tanpa dokumentasi berita acara atau pelaporan ke unit pengawas internal mana pun',
        'Tidak memakai barang tersebut, amankan bukti, dan lapor ke UPG instansi atau KPK maksimal 30 hari kerja',
        'Menyimpan uang di laci meja kerja terlebih dahulu selama enam bulan sembari menunggu vendor tersebut benar-benar ikut tender ulang tahun depan',
        'Meminta pimpinan subbagian menandatangani kuitansi fiktif sumbangan sosial supaya penerimaan parsel dan uang dicatat sebagai kas resmi kantor'
      ],
      2,
      'Kuasai Pasal 12B & Pasal 12C UU Tipikor: Gratifikasi berhubungan dengan jabatan dianggap suap KECUALI penerima melaporkannya ke KPK (atau lewat UPG instansi) maksimal 30 HARI KERJA terhitung sejak tanggal diterima!',
      'Menurut Pasal 12B dan Pasal 12C UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001, penerima gratifikasi yang berhubungan dengan jabatan dan berlawanan kewajiban terbebas dari ancaman pidana apabila melaporkannya secara resmi ke KPK/UPG paling lambat 30 hari kerja sejak diterima (Opsi {OPSI}).'
    ],
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8165',
      'Bagian Tata Usaha sedang menginput daftar penyedia calon pengadaan pemeliharaan mesin fotokopi serta pencetakan formulir loket Kanwil. Saat memeriksa berkas penawaran, Anda sadar bahwa salah satu perusahaan penawar dimiliki oleh kakak kandung Anda sendiri yang juga meminta Anda membocorkan kisaran harga pesaing lain lewat pesan singkat. Kewajiban Anda menurut Pasal 42 UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan adalah...',
      [
        'Diam saja asal berkas perusahaan kakak ditaruh pada urutan terbawah meja verifikasi',
        'Membantu membandingkan harga pesaing kepada kakak kandung demi memastikan efisiensi anggaran negara dengan memilih penawaran harga terendah',
        'Menjaga rahasia harga pesaing, mendeklarasikan tertulis benturan kepentingan ke atasan, dan mundur dari proses pengadaan',
        'Mengarahkan kakak memakai nama perusahaan tetangga agar tidak terdeteksi kekerabatan',
        'Tetap menjadi tim penerima hasil barang sekaligus penanda tangan berita acara pemeriksaan asal seluruh fotokopi formulir tiba sesuai jumlah pesanan'
      ],
      2,
      'Pasal 42 UU 30/2014 (Benturan Kepentingan): Pelaksana/pejabat yang memiliki potensi benturan kepentingan (afiliasi keluarga/finansial) WAJIB melaporkan/deklarasikan ke atasan dan MENGUNDURKAN DIRI dari proses keputusan terkait!',
      'Pasal 42 UU No. 30 Tahun 2014 mewajibkan pejabat maupun pelaksana pemerintahan yang berpotensi mengalami benturan kepentingan (seperti afiliasi saudara kandung dengan vendor) untuk memberitahukan secara resmi dan menarik diri dari proses pemeriksaan/pengambilan keputusan (Opsi {OPSI}).'
    ],
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8166',
      'Saat masa kampanye pemilihan kepala daerah berlangsung, seorang senior di grup kerja mengusulkan agar kendaraan operasional Bagian Umum dipakai mengantar spanduk acara keluarga kandidat tertentu sepulang jam kantor pukul 17.30 WIB, serta mengajak staf Tata Usaha mengeklik tombol "Like & Bagikan" unggahan kampanye bakal calon gubernur di media sosial pribadi. Sikap yang paling patuh terhadap UU No. 20 Tahun 2023 adalah...',
      [
        'Menyetujui kendaraan dinas dipakai sepulang pukul 17.30 di luar jam layanan publik',
        'Mengklik "Like" kampanye di malam hari karena akun pribadi tak menampilkan seragam ASN',
        'Menolak pemakaian mobil dinas dan mengingatkan aturan Netralitas ASN (UU 20/2023), termasuk larangan like/share kampanye di medsos',
        'Mengizinkan kendaraan dinas digunakan asalkan pelat merah mobil ditutup sementara dengan pelat hitam pribadi dan BBM dibeli sendiri oleh pengemudi',
        'Mengunggah ajakan memilih calon tertentu memakai komputer kantor asalkan tidak menuliskan nama lengkap maupun NIP di keterangan foto unggahan'
      ],
      2,
      'Netralitas ASN (UU 20/2023): ASN dilarang memberi dukungan dalam bentuk apa pun—termasuk di luar jam kerja & like/share/komentar media sosial serta penyalahgunaan fasilitas dinas (mobil/printer/kertas)!',
      'Berdasarkan asas Netralitas dalam UU No. 20 Tahun 2023 tentang ASN, aparatur negara dilarang menggunakan fasilitas negara untuk kepentingan politik praktis dan dilarang menunjukkan keberpihakan peserta pemilu/pilkada termasuk melalui interaksi like/share/komentar di media sosial (Opsi {OPSI}).'
    ],
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8167',
      'Di loket pelayanan konsultasi badan hukum AHU, seorang pengurus berkas kenalan lama Kepala Subbagian menyelipkan uang pecahan seratus ribu di balik map berkas sambil berbisik "Tolong didahulukan tanpa perlu antre ya, ini buat beli bensin pulang kerja." Merujuk aturan anti-gratifikasi UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 serta nilai integritas, respons paling tepat di loket adalah...',
      [
        'Menerima uang tersebut supaya tidak menyinggung perasaan kenalan pimpinan, kemudian diam-diam menyamakan waktu antrean berkasnya ke urutan paling belakang',
        'Menolak santun uang di tempat dengan menegaskan layanan bebas pungli dan tetap memproses sesuai nomor urut antrean resmi',
        'Meminta pemohon mentransfer uangnya lewat dompet digital pribadi agar tidak terekam oleh kamera pengawas CCTV loket pelayanan terpadu kantor',
        'Menyimpan uang di kotak amal ruang tunggu tamu supaya tetap bisa mendahulukan antrean berkas kenalan atasan tanpa mengantongi uang secara pribadi',
        'Membentak pemohon di depan puluhan pengunjung lain dengan suara keras hingga memicu keributan fisik di area resepsionis kantor wilayah'
      ],
      1,
      'Zona Integritas (WBK/WBBM) + UU Tipikor Pasal 12B: Tolak uang pelicin loket di menit pertama secara tegas namun tetap profesional/santun, tegakkan antrean adil, dan jaga etika layanan!',
      'Integritas pelayanan publik dan prinsip anti-suap/anti-gratifikasi (UU 31/1999 jo. UU 20/2001) menuntut penolakan tegas nan santun terhadap pemberian uang pelicin apa pun sambil tetap melayani pemohon sesuai urutan antrean sah (Opsi {OPSI}).'
    ],
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8168',
      'Anda secara tidak sengaja menemukan dokumen internal berisi daftar bukti kuitansi pengadaan ATK fiktif yang dibuat oleh dua senior Anda dengan memalsukan tanda tangan penerima barang untuk mencairkan sisa dana akhir tahun. Ketika Anda menanyakannya, mereka menawarkan bagi hasil diam-diam agar Anda turut memaraf buku agenda keluar. Langkah akuntabel yang paling sesuai dengan regulasi pemerintahan adalah...',
      [
        'Ikut memaraf buku agenda demi menjaga keharmonisan rekan kerja satu ruangan karena kedua senior itu sudah lebih lama bertugas di Bagian Umum',
        'Mendiamkan temuan fiktif itu lalu minta pindah divisi tanpa melapor ke pejabat atasan',
        'Menolak memaraf maupun menerima imbalan, mengamankan salinan bukti fakta, dan melapor melalui jalur berjenjang / WBS APIP',
        'Mengunggah foto kuitansi fiktif itu ke media sosial pribadi sebelum klarifikasi pemeriksa',
        'Merobek seluruh kuitansi pengadaan asli agar jejak kesalahan kedua senior tersebut hilang dari pemeriksaan BPK pada awal tahun depan'
      ],
      2,
      'Menghadapi kecurangan internal rekan/senior: Tolak kompromi (jangan tanda tangan fiktif!), amankan bukti objektif, dan tempuh pelaporan berjenjang / saluran pengawasan resmi (UPG/WBS/APIP)—bukan mengumbar ke medsos liar!',
      'Aparatur sipil negara wajib menjaga integritas dengan menolak keterlibatan pemalsuan bukti, menjaga dokumentasi fakta, serta menyampaikan laporan pengawasan melalui jalur resmi berjenjang atau mekanisme Whistleblowing System (WBS)/APIP (Opsi {OPSI}).'
    ],
    [
      'Integritas, Anti-Gratifikasi & Netralitas', 'prk81-integritas-situasi', 'SKB-PRK-V8169',
      'Pada jam istirahat kantor, seorang notaris mitra meminta Anda mencetakkan 250 lembar akta pribadinya memakai printer laser warna dan rim kertas A4 berlogo BMN instansi karena mesin fotokopi di luar sedang mati, dengan janji menraktir makan siang seluruh pegawai ruangan. Alasan penolakan yang paling tepat berdasar kode etik ASN (UU No. 20 Tahun 2023) dan anti-gratifikasi (Pasal 12B UU Tipikor) adalah...',
      [
        'Menyetujui mencetak karena kertas A4 barang habis pakai murah yang tak diaudit BPK',
        'Menolak penggunaan kertas & printer BMN untuk kepentingan luar serta menolak traktiran demi menjaga akuntabilitas aset negara',
        'Mengizinkan cetak asal notaris mengganti kertas pakai uang tunai ke laci pengadministrasi',
        'Meminjamkan printer inventaris ruangan untuk dibawa pulang ke kantor notaris selama dua hari tanpa dicatat dalam kartu kendali peminjaman barang',
        'Menghapus penghitung jumlah cetak (page counter) pada menu printer setelah selesai mencetakkan berkas pribadi pihak eksternal tersebut'
      ],
      1,
      'Aset & persediaan kantor (printer/kertas/listrik dinas) hanya untuk tugas kedinasan! Memakainya untuk usaha mitra dengan imbalan makan siang melanggar akuntabilitas (BerAKHLAK UU 20/2023) & Pasal 12B UU Tipikor.',
      'Kertas dan printer BMN instansi diperuntukkan bagi pelaksanaan tugas kedinasan. Penggunaan aset negara untuk kepentingan pihak luar disertai kompensasi makan siang bertentangan dengan akuntabilitas ASN (UU 20/2023) dan larangan gratifikasi Pasal 12B UU Tipikor (Opsi {OPSI}).'
    ],

    /* === 12. PRAKTIK IN-BASKET & WAWANCARA STAR KEMENKUM (6 soal) === */
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8170',
      'Pukul 08.15 WIB di meja Tata Usaha Kanwil, empat hal terjadi bersamaan: (1) Seorang penyandang disabilitas tunanetra di depan pintu bingung mencari meja piket loket inklusif; (2) Surat masuk berlabel "Amat Segera (Kilat)" dari Biro Hukum Provinsi terkait rapat darurat pukul 10.00 pagi ini butuh registrasi & disposisi pimpinan; (3) Staf divisi menanyakan laporan rekap arsip rutin jatuh tempo 14 hari lagi; (4) Pesan grup menawarkan promo makan siang. Urutan prioritas paling tepat adalah...',
      [
        'Mengerjakan laporan arsip rutin 14 hari lagi terlebih dahulu baru melayani tamu disabilitas saat jam istirahat pukul 12.00 siang',
        'Membalas promo makan siang dan menaruh surat Kilat pukul 10.00 ke rak inaktif agar tidak tertinggal oleh laporan rutin akhir bulan',
        'Bantu arahkan tamu disabilitas ke loket inklusif dulu (±3 menit), proses surat Kilat pukul 10.00, lalu lanjutkan laporan rutin',
        'Menyerahkan surat Kilat pukul 10.00 kepada tamu disabilitas untuk dibaca sembari menunggu petugas piket datang dari lantai tiga',
        'Mengabaikan surat Kilat karena bukan datang melalui undangan WhatsApp resmi sebelum pukul 07.00 pagi hari kerja'
      ],
      2,
      'Kaidah In-Basket Layanan Publik: (1) Sapa & arahkan tamu rentan yang berada langsung di depan loket (quick win ±3 mnt), (2) Eksekusi surat AMAT SEGERA berbatas jam hari yang sama, (3) Tugas rutin bertenggat panjang!',
      'Manajemen prioritas In-Basket mengutamakan penanganan cepat kelompok rentan yang menunggu langsung di loket inklusif, dilanjutkan penyelesaian segera surat Amat Segera (Kilat) yang berbatas jam pagi itu agar pimpinan dapat bersikap tepat waktu, baru menuntaskan tugas rutin bertenggat panjang (Opsi {OPSI}).'
    ],
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8171',
      'Anda menerima dua tugas serentak dari Kepala Subbagian: (A) Menyiapkan 20 berkas daftar hadir & map bahan rapat Kakanwil yang dimulai 25 menit lagi dengan mesin fotokopi ruang Anda sedang macet kertas; dan (B) Memperbarui label map arsip inaktif tahun lalu yang ditargetkan selesai Jumat pekan depan. Langkah eksekusi problem-solving paling taktis adalah...',
      [
        'Meninggalkan meja kerja sambil menyerahkan kedua tugas kepada satpam gerbang tanpa memberi tahu atasan maupun panitia rapat Kakanwil',
        'Membongkar mesin fotokopi 40 menit sendirian meski bahan rapat pimpinan gagal tersedia',
        'Gunakan fotokopi/printer unit sebelah + lapor teknisi agar bahan rapat Kakanwil siap tepat waktu, baru tata label arsip inaktif',
        'Meminta peserta rapat pimpinan mencatat bahan acara di punggung formulir daftar hadir saja karena pekerjaan pelabelan arsip lebih santai dilakukan pagi ini',
        'Mengundurkan jadwal rapat Kakanwil sepihak di grup pesan akibat kertas tersangkut',
      ],
      2,
      'Problem solving In-Basket saat kendala alat mendesak (< 30 menit rapat pimpinan): Cari jalur alternatif cepat (unit lain/printer backup) + info teknisi + dahulukan target rapat terdekat!',
      'Ketika tugas kritis berbatas 25 menit terhambat kendala teknis alat, pengadministrasi yang adaptif segera memakai alternatif perangkat di unit terkait untuk menuntaskan bahan rapat tepat waktu sambil melaporkan gangguan ke teknisi sebelum beralih ke pekerjaan pekan depan (Opsi {OPSI}).'
    ],
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8172',
      'Dalam wawancara praktik kompetensi Pengadministrasi Perkantoran, asesor melontarkan pertanyaan metode STAR: "Ceritakan saat Anda menemukan kesalahan ketik angka penting pada dokumen krusial atau kehilangan jejak berkas tepat menjelang tenggat penyerahan!" Pola jawaban paling kuat meyakinkan tim penguji adalah...',
      [
        'Menyalahkan anggota tim lain yang dianggap kurang teliti sambil mengaku selama ini Anda selalu sempurna dan tidak pernah melakukan kesalahan kecil pun',
        'Menghindar dari cerita kasus nyata lalu menghabiskan dua menit hanya membacakan hafalan definisi umum tata kelola arsip tanpa aksi pribadi',
        'Uraikan spesifik Situation-Task, aksi pribadi ("Saya mengecek silang..."), Result terukur, serta sistem checklist pencegah ulang',
        'Membiarkan salah ketik angka itu terkirim karena mengira pimpinan tak membaca tabel',
        'Menjanjikan tidak akan pernah lelah meski tanpa contoh checklist kerja maupun pengalaman',
      ],
      2,
      'Rahasia lolos Wawancara STAR: Gunakan kata ganti "Saya..." (bukan mengambang "kami"), uraikan kendala spesifik + langkah verifikasi konkret + hasil terukur + checklist perbaikan!',
      'Metode STAR menilai kontribusi nyata pribadi (Situation, Task, Action spesifik oleh "Saya", dan Result yang terukur serta pembelajaran perbaikan kontrol untuk mencegah kesalahan berulang) (Opsi {OPSI}).'
    ],
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8173',
      'Di siang hari yang padat, seorang pimpinan divisi menelepon marah karena mengira draf surat penting yang ia kirim dua hari lalu "hilang di meja tata usaha", padahal saat dicek cepat di catatan kendali surat Anda ternyata surat tersebut sudah didisposisi dan masuk map folder verifikasi di meja sekretaris divisi bersangkutan. Respons komunikasi kerja yang paling profesional adalah...',
      [
        'Membalas dengan nada tinggi dan membela diri menyalahkan pimpinan divisi karena tidak mengecek mejanya sendiri sebelum menuduh tata usaha',
        'Mematikan telepon secara mendadak tanpa penjelasan lalu menulis keluhan di status media sosial mengenai sikap atasan divisi tersebut',
        'Tetap tenang empatik, cek jejak kendali/timestamp akurat, lalu sampaikan sopan posisi berkas terverifikasi beserta salinan pendukungnya',
        'Membuat ulang surat bertanggal mundur secara diam-diam tanpa memberi tahu sekretaris divisi agar masalah dianggap tidak pernah terjadi',
        'Mengakui kesalahan fiktif bahwa surat memang hilang terbuang supaya percakapan telepon cepat selesai tanpa memeriksa buku register'
      ],
      2,
      'Komunikasi krisis & pengendalian diri: Jangan emosional defensif, tetap santun empatik, verifikasi berbasis bukti jejak register (timestamp/disposisi), lalu beri solusi cepat & bukti posisi berkas!',
      'Pengadministrasi profesional merespons tekanan komunikasi atasan dengan ketenangan, penelusuran fakta berbasis catatan register/kendali surat, penyampaian posisi berkas secara sopan dan cepat, serta tidak terpancing konfrontasi emosional (Opsi {OPSI}).'
    ],
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8174',
      'Pada akhir jam kerja pukul 16.00 WIB, penguji studi kasus memberi situasi: terdapat 150 berkas surat keluar tanpa daftar isi di rak dan 2 dokumen permohonan resmi layanan AHU dengan kelengkapan syarat kurang (tanda tangan pemohon kosong & lampiran fotokopi buram) yang hendak dibawa petugas pos. Sebelum loket ditutup hari itu, urutan eksekusi kontrol kualitas yang benar adalah...',
      [
        'Tetap mengirim 2 permohonan AHU cacat administrasi melalui pos agar terkesan semua berkas hari itu langsung selesai tanpa penahanan apa pun',
        'Menandatangani sendiri kolom tanda tangan pemohon yang kosong dengan inisial Anda supaya petugas pos bisa langsung mengirimkan kedua paket hari itu',
        'Tahan pengiriman 2 berkas cacat syarat, catat & informasikan pemohon untuk melengkapi; lalu lanjutkan penyusunan daftar isi arsip',
        'Membuang dua berkas buram ke mesin cacah kertas tanpa catatan maupun konfirmasi pemohon',
        'Menyuruh kurir pos menilai keabsahan akta notaris di dalam amplop selama perjalanan',
      ],
      2,
      'Quality Gatekeeper persuratan: Berkas tak lengkap syarat dilarang diteruskan/dipalsukan tandatangannya! Tahan terdata + komunikasikan kekurangan resmi ke pemohon/pengirim.',
      'Fungsi kontrol kelengkapan berkas mencegah dokumen cacat syarat diteruskan ke proses lanjutan: tahan berkas, catat poin kekurangan secara presisi, sampaikan konfirmasi resmi kepada pemohon, dan jaga tertib pemberkasan rak (Opsi {OPSI}).'
    ],
    [
      'Simulasi In-Basket & Wawancara Praktik', 'prk81-wawancara-praktik', 'SKB-PRK-V8175',
      'Pewawancara menguji kesiapan mental Anda melamar formasi Pengadministrasi Perkantoran di Kantor Wilayah Kementerian Hukum berijazah SLTA Sederajat: "Pekerjaan tata usaha harian sering bersifat berulang, penuh detail surat, dan mungkin penempatannya berada di daerah Kanwil yang jauh dari kota besar asal Anda. Apa jaminan Anda tidak cepat bosan atau minta pindah?" Jawaban paling autentik dan meyakinkan adalah...',
      [
        'Mengaku terpaksa melamar sambil menunggu lowongan swasta dan berniat pindah 6 bulan',
        'Menganggap pekerjaan TU sekadar santai karena seluruh dokumen otomatis dikerjakan sistem',
        'Menunjukkan komitmen mengabdi di Kanwil sesuai penempatan, menghayati akurasi dokumen bagi layanan hukum, dan menjaga ritme checklist',
        'Meminta kompensasi kenaikan pangkat fungsional ahli madya langsung di tahun kedua agar tidak bosan mengurus surat masuk dan pencatatan inventaris barang ruangan',
        'Berjanji bekerja dengan syarat ruang kerja selalu ber-AC dingin serta dibebaskan dari piket penerimaan tamu maupun penataan ruang rapat lintas divisi'
      ],
      2,
      'Komitmen penempatan & makna kerja: Tunjukkan kesetiaan mengabdi di unit penempatan, pemahaman bahwa ketelitian tata usaha menjaga hak hukum & pelayanan publik warga, serta kesiapan sistemik menjaga akurasi.',
      'Asesor mencari kandidat yang siap mengabdi di lokasi penempatan tanpa agenda pindah dini, memahami makna strategis ketelitian administrasi sebagai fondasi kepastian layanan hukum masyarakat, serta memiliki strategi menjaga konsistensi kerja berulang secara akurat (Opsi {OPSI}).'
    ]
  ];

  window.registerCPNSQuestions({
    packId: 'pack_skb_perkantoran_v81',
    bucket: 'SKB_PERKANTORAN',
    questions: mkSkb(PRK_V81)
  });
})();
