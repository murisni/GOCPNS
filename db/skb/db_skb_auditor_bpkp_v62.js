/* ==========================================================================
   BANK SOAL SKB BPKP — AUDITOR AHLI PERTAMA v62 (65 SOAL HOTS & SJT/WAWANCARA)
   Disusun sesuai PermenPANRB No. 48 Tahun 2022, SE Materi Pokok BKN,
   Perpres 192/2014 tentang BPKP, SAIPI-AAIPI, SPIP PP 60/2008 & Perban 5/2021,
   MRPN Perpres 39/2023, Fraud Forensik/PKKN, PBJ/Keuangan Negara & SKB Tambahan BPKP.
   Seluruh soal dirancang berimbang tanpa bias panjang opsi & terikat 1-to-1 ke
   modul js/materi_bpkp_auditor_v62.js (aud62-*).
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const mkSkb = items => items.map(([sub, fam, id, q, options, ans, trick, explanation], idx) => {
    // Rotasi deterministik jawaban benar merata ke A/B/C/D/E (20% tiap huruf) agar bebas bias posisi
    const targetAns = idx % 5;
    const stripped = options.map(o => String(o).replace(/^[A-E]\.\s*/, ''));
    const shift = (ans - targetAns + 5) % 5;
    const rotated = stripped.map((_, j) => `${LETTERS[j]}. ${stripped[(j + shift) % 5]}`);
    const fixedExp = String(explanation || '').replace(/\(Opsi\s+[A-E]\)/gi, `(Opsi ${LETTERS[targetAns]})`);
    return {
      id,
      examType: 'SKB_AUDITOR',
      category: 'SKB',
      sub,
      fam,
      q,
      options: rotated,
      ans: targetAns,
      scores: rotated.map((_, i) => (i === targetAns ? 5 : 0)),
      trick,
      explanation: fixedExp,
      level: 'HOTS',
      practice: 'GOCPNS'
    };
  });

  const AUD_BPKP_V62 = [
    /* --- 1. BPKP, Perpres 192/2014, PermenPANRB 48/2022 & IACM (8 soal) --- */
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6201',
      'Dalam sidang kabinet pembahasan akuntabilitas program bantuan pangan strategis lintas tiga kementerian, Presiden menugaskan Badan Pengawasan Keuangan dan Pembangunan (BPKP) melakukan pengawalan menyeluruh dan menyampaikan hasilnya secara berkala. Berdasarkan Perpres Nomor 192 Tahun 2014, kedudukan konstitusional-administratif serta jalur pertanggungjawaban utama BPKP adalah...',
      [
        'A. Lembaga negara independen sejajar Presiden yang menyampaikan seluruh laporan hasil audit secara langsung kepada pimpinan DPR dan DPD setiap semester',
        'B. Aparat pengawasan eksternal di bawah Menteri Keuangan yang hanya berwenang memeriksa penerimaan pajak pusat dan bea cukai nasional',
        'C. Lembaga pemerintah nonkementerian di bawah dan bertanggung jawab langsung kepada Presiden sebagai auditor intern pemerintah',
        'D. Unit pelaksana teknis di bawah Kementerian PANRB yang berwenang khusus menjatuhkan sanksi disiplin pemecatan kepada kepala daerah',
        'E. Bagian struktural Komisi Pemberantasan Korupsi yang melakukan penyidikan serta penuntutan perkara pidana di pengadilan Tipikor'
      ],
      2,
      'Perpres 192/2014 Pasal 1–2: BPKP = LPNK di bawah dan bertanggung jawab langsung kepada PRESIDEN RI (bukan melapor ke DPR seperti BPK RI)!',
      'BPKP berkedudukan sebagai LPNK pengawasan intern pemerintah yang berada di bawah dan bertanggung jawab langsung kepada Presiden (Perpres 192/2014), berbeda dari BPK RI yang merupakan lembaga audit eksternal menurut Pasal 23E UUD NRI 1945 (Opsi C).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6202',
      'Seorang CPNS yang baru diangkat ke dalam Jabatan Fungsional Auditor Ahli Pertama berdasarkan Peraturan Menteri PANRB Nomor 48 Tahun 2022 diterjunkan mendampingi tim audit BPKP pada dinas provinsi. Batas ruang lingkup tugas yang paling tepat dijalankan oleh seorang Auditor Ahli Pertama dalam penugasan tersebut adalah...',
      [
        'A. Menandatangani dan menerbitkan Laporan Hasil Audit (LHA) final atas nama Kepala BPKP RI tanpa memerlukan reviu berjenjang dari Pengendali Teknis',
        'B. Melaksanakan tugas pengawasan intern tingkat dasar hingga teknis analitis di bawah supervisi Ketua Tim serta menyusun Kertas Kerja Audit (KKA)',
        'C. Menggantikan Pejabat Pembuat Komitmen (PPK) dinas provinsi untuk menandatangani addendum kenaikan nilai kontrak fisik jalan senilai lima puluh miliar',
        'D. Menjatuhkan hukuman penjara dan memerintahkan penyitaan rekening pribadi bendahara daerah sebelum proses pemeriksaan bukti dokumenter selesai',
        'E. Menetapkan sendiri anggaran PKPT kementerian serta mencabut kewenangan Inspektorat Provinsi tanpa koordinasi dengan pimpinan instansi pembina'
      ],
      1,
      'Jenjang Auditor Ahli Pertama (PermenPANRB 48/2022): pelaksana teknis pengawasan dasar/analitis di bawah supervisi Ketua Tim/Dalnis & penyusun KKA — BUKAN penerbit LHA atau PPK!',
      'Sesuai PermenPANRB Nomor 48 Tahun 2022, Auditor Ahli Pertama melaksanakan penugasan teknis pengawasan intern tingkat dasar, menguji bukti, dan mendokumentasikan KKA di bawah supervisi Ketua Tim/Pengendali Teknis (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6203',
      'BPKP melakukan evaluasi Kapabilitas Aparat Pengawasan Intern Pemerintah (APIP) menggunakan Internal Audit Capability Model (IACM) pada sebuah Inspektorat Kabupaten. Hasil penilaian menunjukkan Inspektorat telah memiliki Piagam Audit, struktur memadai, dan SOP pemeriksaan ketaatan tahunan, namun belum menyusun audit berbasis risiko (PKPT berbasis profil risiko) serta belum pernah menjalani penilaian kualitas internal maupun eksternal berkala. Level IACM Inspektorat tersebut saat ini berada pada...',
      [
        'A. Level 1 (Initial), karena sama sekali tidak memiliki dokumen dasar pengawasan dan hanya bertindak reaktif menunggu pengaduan masyarakat',
        'B. Level 2 (Infrastructure), karena infrastruktur dasar dan prosedur kepatuhan sudah ada namun belum terintegrasi dengan audit berbasis risiko dan QAIP',
        'C. Level 3 (Integrated), karena telah melaksanakan penuh praktik audit berbasis risiko, penilaian kualitas internal, serta pengukuran kinerja unit pengawasan',
        'D. Level 4 (Managed), karena seluruh elemen kapabilitas pengawasan telah dihubungkan dengan pengukuran risiko kuantitatif tingkat pemerintah daerah',
        'E. Level 5 (Optimizing), karena inspektorat sudah diakui sebagai agen perubahan strategis dan perbaikan berkelanjutan organisasi pemerintah'
      ],
      1,
      'Ciri Level 2 IACM (Infrastructure): sudah punya Piagam Audit & praktik kepatuhan rutin, TAPI belum mengintegrasikan Risk-Based Audit (PKPT risiko) dan QAIP (yang merupakan syarat naik ke Level 3 Integrated)!',
      'Dalam model IACM BPKP, keberadaan infrastruktur dasar dan prosedur kepatuhan rutin tanpa integrasi audit berbasis risiko (RBIA) serta Program Penjaminan Kualitas (QAIP) menempatkan unit pengawasan pada Level 2 (Infrastructure) sebelum mencapai target Level 3 (Integrated) (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6204',
      'Dalam penerapan Three Lines Model (Tiga Lini Tata Kelola) di sebuah kementerian mitra binaan BPKP, seorang Kepala Satker selalu melimpahkan tanggung jawab pemeriksaan kelengkapan bukti SPJ harian dan pengendalian stok gudang sepenuhnya kepada tim Inspektorat Jenderal/BPKP dengan alasan "fungsi pengawasan milik auditor". Kekeliruan prinsip tata kelola yang paling mendasar dari sikap Kepala Satker tersebut adalah...',
      [
        'A. Inspektorat seharusnya bertindak sebagai Lini Pertama yang menandatangani surat perintah membayar harian dan memverifikasi kuitansi kas bendahara satker',
        'B. Kepala Satker adalah Lini Pertama (pemilik risiko operasional) yang memikul tanggung jawab utama pengendalian harian, sedangkan APIP adalah Lini Ketiga',
        'C. Bagian keuangan dan unit manajemen risiko di internal dinas bertindak sebagai Lini Ketiga sekaligus auditor eksternal penguji laporan keuangan tahunan',
        'D. BPK RI bertindak sebagai Lini Pertama yang menyusun daftar risiko operasional proyek di lapangan bersama Pejabat Pembuat Komitmen dan rekanan',
        'E. APIP dilarang menyampaikan rekomendasi perbaikan atas kelemahan pengendalian Lini Pertama karena wewenangnya terbatas pada pengawasan eksternal murni'
      ],
      1,
      'Three Lines Model: Lini 1 = Manajemen Operasional (Kepala Satker/OPD pemilik risiko); Lini 2 = Kepatuhan & Manajemen Risiko internal; Lini 3 = APIP (Inspektorat/BPKP) independen!',
      'Dalam Three Lines Model, pengendalian operasional harian melekat pada Lini Pertama (manajemen operasional/Kepala Satker). Unit pemantau risiko adalah Lini Kedua, sedangkan APIP (BPKP/Itjen/Inspektorat) berperan sebagai Lini Ketiga pemberi assurance & consulting independen (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6205',
      'BPKP dipercaya pemerintah menjadi instansi pembina nasional bagi Jabatan Fungsional Auditor sekaligus melakukan pengawasan bersama Inspektorat Daerah pada dana transfer strategis. Perbedaan karakteristik pengawasan yang dilakukan BPKP dengan pemeriksaan BPK RI menurut UU Nomor 15 Tahun 2004 dan Perpres 192/2014 adalah...',
      [
        'A. BPKP hanya memeriksa entitas swasta berbentuk PT murni, sedangkan BPK RI memeriksa seluruh sekolah negeri dan puskesmas di tingkat desa/kelurahan',
        'B. BPKP adalah auditor intern langsung di bawah Presiden, sedangkan BPK auditor eksternal konstitusional',
        'C. Laporan Hasil Pemeriksaan BPK RI disahkan secara rahasia untuk internal menteri tanpa DPR, sedangkan laporan BPKP wajib disidangkan di paripurna DPRD provinsi',
        'D. BPKP memiliki wewenang mutlak memberikan opini Wajar Tanpa Pengecualian (WTP) atas Laporan Keuangan Pemerintah Pusat menggantikan kewenangan konstitusional BPK',
        'E. Auditor BPKP tidak perlu menaati Standar Audit Intern Pemerintah Indonesia apabila sedang melakukan evaluasi penyaluran bantuan sosial presiden di daerah'
      ],
      1,
      'Bedakan peran inti: BPKP = Auditor Intern Pemerintah di bawah Presiden (pencegahan, pembinaan SPIP, pengawalan pembangunan, JFA); BPK RI = Auditor Eksternal Independen Ps 23E UUD 1945 (beri opini LKPP/LKPD & lapor ke DPR/DPD/DPRD)!',
      'BPKP berperan sebagai auditor internal di bawah Presiden (Perpres 192/2014) yang berfokus pada penjaminan intern, konsultansi, pembinaan SPIP, dan pengawalan program pembangunan, berbeda dari BPK RI sebagai auditor eksternal independen pemberi opini LK pemerintah yang melapor kepada lembaga legislatif (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6206',
      'Sebuah Badan Layanan Umum Daerah (BLUD) Rumah Sakit baru membentuk Satuan Pengawasan Intern (SPI) dan meminta pendampingan BPKP. Agar pengawas intern tersebut memiliki legitimasi akses penuh atas seluruh dokumen elektronik, wawancara pegawai, serta pemeriksaan fisik aset tanpa hambatan birokrasi direksi, dokumen payung utama yang paling mendesak disusun dan ditandatangani pimpinan tertinggi adalah...',
      [
        'A. Berita Acara Serah Terima Barang (BAST) akhir tahun dari penyedia alat kesehatan kepada Pejabat Pembuat Komitmen rumah sakit',
        'B. Piagam Audit Intern (Internal Audit Charter) yang merumuskan tujuan, kedudukan independen, tanggung jawab, dan hak akses penuh tim audit',
        'C. Surat Keputusan Penghapusan Piutang Pasien Tidak Mampu yang ditandatangani kepala bidang tata usaha rumah sakit daerah tanpa reviu hukum',
        'D. Daftar Harga Perkiraan Sendiri (HPS) rahasia untuk pengadaan obat generik serta jasa kebersihan gedung tahun anggaran berjalan',
        'E. Dokumen Nota Kesepahaman pinjaman daerah kepada bank pembangunan daerah untuk mendanai pembangunan gedung poliklinik rawat jalan baru'
      ],
      1,
      'Piagam Audit Intern (Internal Audit Charter) adalah mandat resmi pimpinan tertinggi yang menjamin tujuan, kewenangan akses penuh catatan/aset/personel, serta independensi fungsi audit intern!',
      'Standar Atribut SAIPI mewajibkan tujuan, kewenangan, tanggung jawab, serta jaminan independensi dan akses informasi pengawasan intern dituangkan secara formal dalam Piagam Audit Intern (Internal Audit Charter) yang disahkan pimpinan tertinggi entitas (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6207',
      'Perwakilan BPKP di sebuah provinsi diminta Gubernur mendampingi inspektorat kabupaten mempercepat pematangan IACM dari Level 2 menuju Level 3 penuh. Berikut ini langkah strategis terpenting yang paling tepat diukur untuk membuktikan tercapainya kapasitas IACM Level 3 adalah...',
      [
        'A. Menghapus seluruh kegiatan konsultansi manajemen risiko agar inspektorat hanya memproses penindakan berkas pidana bersama aparat penegak hukum',
        'B. Menerapkan PKPT berbasis risiko sesuai profil risiko, menyelaraskan SAIPI, dan menjalankan QAIP',
        'C. Membatasi jumlah auditor daerah maksimal tiga orang setiap kabupaten supaya beban belanja pegawai APBD kabupaten menjadi lebih hemat dan efisien',
        'D. Mewajibkan seluruh kepala dinas mengirim fotokopi kuitansi perjalanan dinas ke BPKP pusat setiap hari Jumat tanpa mekanisme uji petik risiko',
        'E. Mengalihkan seluruh pemeriksaan fisik proyek konstruksi jalan kabupaten kepada mahasiswa magang semester awal demi menekan anggaran pengawasan'
      ],
      1,
      'IACM Level 3 (Integrated) butuh implementasi nyata SAIPI, perencanaan audit berbasis risiko (RBIA/PKPT), manajemen kinerja APIP, dan penjaminan kualitas (QAIP)!',
      'IACM Level 3 ditandai dengan berfungsinya audit berbasis risiko (Risk-Based Audit Plan), kepatuhan terhadap Standar Audit (SAIPI), serta berjalannya Program Penjaminan dan Peningkatan Kualitas (QAIP) secara terintegrasi dalam tata kelola instansi (Opsi B).'
    ],
    [
      'BPKP, Perpres 192/2014 & Regulasi JFA', 'aud62-bpkp-regulasi', 'SKB-AUD-V6208',
      'Dalam pembahasan RUU Anggaran dan pengawasan lintas sektor di sebuah komisi daerah, pejabat daerah mengusulkan agar temuan audit intern BPKP otomatis dipakai untuk membatalkan perda tanpa mekanisme peradilan atau persetujuan otoritas berwenang, sedangkan pejabat lain menganggap BPKP berhak ikut mengelola langsung rekening kas bendahara umum daerah. Evaluasi paling akurat atas kedua usulan tersebut adalah...',
      [
        'A. Keduanya benar karena peran pembinaan BPKP mencakup kewenangan legislasi pembatalan peraturan daerah serta pengelolaan kas harian bendahara',
        'B. Usulan pertama benar dalam konteks otonomi daerah, namun pengelolaan rekening kas umum daerah tetap dipegang oleh Inspektur Provinsi secara eksklusif',
        'C. Keduanya keliru karena BPKP berperan sebagai auditor intern pemerintah, bukan pengelola kas maupun penguji Perda',
        'D. Usulan kedua sah berdasarkan PermenPANRB 48/2022 yang memberi mandat auditor ahli pertama menjadi Kuasa Bendahara Umum Daerah sementara',
        'E. Kedua tugas tersebut otomatis dilaksanakan BPKP apabila tingkat maturitas SPIP pemerintah daerah bersangkutan masih berada di bawah Level 2 penuh'
      ],
      2,
      'Garis batas kewenangan BPKP/APIP: bukan penguji yudisial pembatal Perda (kewenangan MA/Kemendagri) dan bukan pengelola kas operasional BUD/PPK — melainkan fungsi pengawasan intern independen!',
      'Sebagai auditor intern pemerintah, BPKP memberikan keyakinan memadai (assurance), reviu, evaluasi, serta konsultansi tata kelola bagi pimpinan eksekutif—tidak mengambil alih fungsi operasional perbendaharaan/BUD dan bukan lembaga peradilan pembatal Perda (Opsi C).'
    ],

    /* --- 2. SAIPI & Kode Etik AAIPI (7 soal) --- */
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6209',
      'Auditor Ahli Pertama bernama Dito mutasi dari bagian pengadaan Dinas Pekerjaan Umum ke Perwakilan BPKP pada bulan Januari 2026. Pada bulan April 2026, Dito menerima surat tugas sebagai anggota tim audit ketaatan atas proyek rehabilitasi gedung Dinas Pekerjaan Umum tahun anggaran 2025 yang dahulu ia tangani sendiri sebagai staf PPK. Langkah paling sesuai dengan Standar Audit Intern Pemerintah Indonesia (SAIPI) adalah...',
      [
        'A. Tetap menjalankan penugasan seperti biasa dengan berjanji di dalam hati untuk menilai pekerjaan lama dirinya secara adil dan objektif',
        'B. Melaporkan potensi hendaya objektivitas kepada Ketua Tim/pimpinan APIP untuk ditarik dan digantikan dari penugasan pada objek proyek tersebut',
        'C. Meminta pejabat PPK Dinas Pekerjaan Umum menyerahkan catatan kelemahan kontrak tahun lalu secara rahasia agar tim cepat menemukan kesalahan',
        'D. Mengundurkan diri dari status Pegawai Negeri Sipil di BPKP supaya tidak melanggar ketentuan kode etik Asosiasi Auditor Intern Pemerintah Indonesia',
        'E. Tetap memeriksa dokumen kontrak tahun 2025 dengan syarat tidak menandatangani Kertas Kerja Audit bagian pembayaran termin yang ia susun dulu'
      ],
      1,
      'Standar Atribut SAIPI: masa jeda minimal 1 TAHUN! Pernah menjabat/mengelola objek yang diaudit dalam 1 tahun terakhir = hendaya objektivitas -> wajib lapor & diganti dari penugasan objek tsb!',
      'Menurut SAIPI mengenai independensi dan objektivitas, auditor dianggap terganggu objektivitasnya apabila mengaudit aktivitas atau proyek yang pernah berada di bawah tanggung jawabnya dalam kurun waktu 1 tahun terakhir, sehingga wajib diungkapkan kepada pimpinan penugasan untuk rotasi/penggantian (Opsi B).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6210',
      'Untuk menjaga agar kualitas hasil pengawasan intern tetap konsisten di atas tolok ukur profesi dari tahun ke tahun, Standar Atribut SAIPI mewajibkan pimpinan APIP menyelenggarakan Program Penjaminan dan Peningkatan Kualitas (QAIP). Ketentuan frekuensi paling sedikit untuk pelaksanaan penilaian eksternal independen (external assessment / peer review) dalam QAIP adalah...',
      [
        'A. Setiap bulan sekali menjelang penutupan buku kas bendahara pengeluaran di seluruh unit kerja kementerian maupun pemerintah daerah',
        'B. Setiap tiga bulan sekali oleh petugas pengamanan internal gedung tanpa memerlukan sertifikasi atau keahlian di bidang audit intern pemerintah',
        'C. Paling sedikit satu kali dalam setiap lima tahun oleh tim penilai eksternal berkualifikasi dan independen dari luar organisasi APIP terkait',
        'D. Hanya dilakukan satu kali sepanjang berdirinya kantor BPKP atau Inspektorat Daerah pada saat peresmian struktur organisasi pertama kali',
        'E. Dilakukan secara sukarela apabila terdapat permintaan mendadak dari pihak penyedia barang yang kalah dalam proses tender elektronik'
      ],
      2,
      'Hafal ketentuan waktu QAIP di SAIPI & IIA: Penilaian Intern = berkelanjutan (supervisi) + berkala; Penilaian EKSTERNAL independen = sekurang-kurangnya SEKALI DALAM 5 TAHUN!',
      'Program Penjaminan dan Peningkatan Kualitas (QAIP) dalam SAIPI memadukan pemantauan internal berkelanjutan serta berkala dengan penilaian eksternal oleh penilai independen berkualifikasi paling sedikit sekali dalam lima tahun (Opsi C).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6211',
      'Ketika sedang memeriksa data klaim subsidi energi bernilai triliunan rupiah pada sebuah BUMN, seorang Auditor Ahli Pertama terkejut melihat angka anomali pencairan yang masih berupa catatan mentah di KKA pribadinya. Kebetulan sahabat kuliahnya yang bekerja sebagai jurnalis menanyakan isu tersebut lewat telepon pribadi malam hari. Berdasarkan prinsip Kerahasiaan Kode Etik AAIPI, sikap tepat auditor adalah...',
      [
        'A. Mengirimkan foto sebagian KKA dengan menyamarkan nama pejabat yang terlibat agar sahabatnya dapat menulis berita investigasi publik lebih cepat',
        'B. Menolak membagikan data, temuan mentah, atau informasi non-publik penugasan kepada siapa pun yang tidak berwenang di luar jalur resmi',
        'C. Membocorkan angka anomali tersebut secara lisan tanpa berkas tertulis asalkan wartawan berjanji tidak mencantumkan nama auditor di media',
        'D. Mempublikasikan ringkasan temuan mentah pada forum alumni kampus sebagai bentuk keterbukaan informasi publik dan kepedulian atas keuangan negara',
        'E. Meminta izin secara sepihak kepada manajer operasional BUMN yang diaudit apakah catatan KKA mentah tersebut boleh diterbitkan oleh wartawan'
      ],
      1,
      'Prinsip Kerahasiaan Kode Etik AAIPI: data penugasan/KKA/NHP sementara TIDAK BOLEH dibocorkan atau dipakai untuk keuntungan pribadi maupun publikasi sepihak di luar kewenangan hukum/jalur resmi pimpinan!',
      'Prinsip Kerahasiaan dalam Kode Etik AAIPI mewajibkan auditor menghormati nilai dan kepemilikan informasi yang diterima serta tidak mengungkapkannya tanpa kewenangan yang sah (Opsi B).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6212',
      'Sebuah tim audit BPKP ditugaskan mengaudit implementasi sistem keamanan aplikasi layanan perbankan daerah yang dibangun memakai arsitektur komputasi awan terenkripsi kompleks, sementara seluruh anggota tim berlatar belakang akuntansi keuangan tanpa keahlian audit keamanan siber sama sekali. Penerapan prinsip Kompetensi dan Kecermatan Profesional (Due Professional Care) menurut SAIPI mengharuskan tim untuk...',
      [
        'A. Tetap menulis kesimpulan bahwa sistem aplikasi aman seratus persen berdasarkan wawancara lisan singkat dengan staf bagian umum pemerintah daerah',
        'B. Meminta penugasan tenaga ahli TI/auditor spesialis sistem informasi atau berkoordinasi dengan pimpinan guna memenuhi keahlian teknis yang diperlukan',
        'C. Menunda seluruh laporan audit selama tiga tahun hingga seluruh anggota tim akuntansi menyelesaikan pendidikan magister keamanan siber terlebih dahulu',
        'D. Menyalin mentah laporan penilaian mandiri dari vendor pengembang aplikasi sebagai KKA final tanpa menguji keandalan pengendalian aksesnya',
        'E. Membatalkan keseluruhan program pengawasan keuangan negara di provinsi tersebut karena tim auditor tidak memahami bahasa pemrograman aplikasi'
      ],
      1,
      'Due Professional Care & Kompetensi SAIPI: Auditor tidak dituntut serba tahu segalanya (infallible), TETAPI wajib menolak/meminta tenaga ahli spesialis bila tidak memiliki kompetensi teknis memadai untuk menilai objek!',
      'Jika tim audit intern tidak memiliki keahlian teknis memadai untuk melaksanakan sebagian atau seluruh penugasan (misal audit keamanan sistem TI kompleks), SAIPI mewajibkan pimpinan penugasan meminta bantuan tenaga ahli yang kompeten dan menjaga kecermatan profesional (Opsi B).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6213',
      'Seorang pejabat dinas beralasan bahwa seluruh anggota tim audit BPKP lalai menjalankan kecermatan profesional (due professional care) hanya karena tim tidak berhasil menemukan satu transaksi suap tunai rahasia yang sengaja disembunyikan di luar pembukuan resmi oleh pihak ketiga, padahal tim telah menjalankan teknik sampling representatif, konfirmasi bank, dan pengujian bukti sesuai standar audit. Penilaian paling tepat atas gugatan tersebut menurut SAIPI adalah...',
      [
        'A. Tepat sepenuhnya karena Standar Audit Intern mewajibkan auditor memberikan jaminan mutlak (absolute assurance) bahwa nol rupiah kecurangan dapat lolos',
        'B. Keliru karena kecermatan profesional bukan berarti kesempurnaan tanpa batas; audit berbasis uji petik memberi keyakinan memadai (reasonable assurance)',
        'C. Tepat karena seluruh auditor ahli pertama diwajibkan menyadap sambungan telepon pribadi seluruh penyedia barang tanpa surat izin penegak hukum',
        'D. Keliru karena transaksi rahasia suap di luar pembukuan bukan merupakan bagian dari perhatian pengawasan atau audit investigatif sama sekali',
        'E. Tepat apabila jumlah nilai kontrak keseluruhan pada dinas tersebut melampaui sepuluh miliar rupiah dalam satu tahun anggaran berjalan'
      ],
      1,
      'Bedakan Reasonable Assurance vs Absolute Assurance! Due Professional Care menuntut keahlian, kehati-hatian, dan kewaspadaan risiko fraud sesuai standar — BUKAN jaminan mutlak (infallibility) 100% tanpa salah!',
      'Dalam SAIPI, kecermatan profesional (due professional care) menuntut auditor bekerja cermat, kompeten, dan mewaspadai potensi kecurangan, tetapi tidak berarti menjamin secara mutlak bahwa seluruh kecurangan tersembunyi pasti terdeteksi karena audit memberi keyakinan memadai (reasonable assurance) (Opsi B).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6214',
      'Ketua tim audit intern BPKP mengetahui bahwa adik kandungnya menjabat sebagai Direktur Pemasaran pada salah satu distributor tunggal peserta lelang pengadaan alat laboratorium di universitas negeri yang sedang masuk jadwal Probity Audit timnya minggu depan. Berdasarkan Kode Etik AAIPI, keputusan paling berintegritas yang harus diambilnya adalah...',
      [
        'A. Tetap memimpin Probity Audit tanpa memberi tahu siapa pun sambil menjaga jarak bicara dengan adiknya sepanjang minggu pelaksanaan pemeriksaan dokumen',
        'B. Segera mengungkapkan hubungan keluarga tersebut secara terbuka kepada pimpinan APIP untuk dilakukan penarikan diri atau penggantian penugasan',
        'C. Meminta adiknya mengundurkan diri dari distributor swasta tersebut malam ini juga agar pemeriksaan Probity Audit di universitas dapat terus dipimpinnya',
        'D. Menyerahkan penilaian aspek harga HPS khusus distributor adiknya kepada anggota tim ahli pertama sementara ia hanya menandatangani LHA final',
        'E. Menyatakan pemenang tender otomatis sah di atas kertas selama penawaran perusahaan adik kandungnya berada di bawah batas 95% nilai HPS resmi'
      ],
      1,
      'Keluarga dekat di entitas/vendor auditi = konflik kepentingan nyata (impairment in appearance & fact)! Wajib segera diungkapkan (disclose) ke pimpinan APIP dan mundur dari penugasan!',
      'Kode Etik AAIPI melarang auditor terlibat dalam penugasan yang menimbulkan benturan kepentingan (termasuk hubungan keluarga inti pada objek/vendor yang diaudit) baik secara nyata maupun dalam penampilan (in appearance), sehingga wajib segera melapor dan digantikan (Opsi B).'
    ],
    [
      'SAIPI & Kode Etik AAIPI', 'aud62-saipi-etik', 'SKB-AUD-V6215',
      'Saat menyusun draf Catatan Hasil Audit sementara, seorang Pengendali Teknis mengarahkan anggota tim untuk meringankan bunyi temuan ketidakefisienan pengadaan senilai Rp3 miliar karena pimpinan dinas terkait pernah membiayai kegiatan rapat koordinasi regional. Dalam kerangka prinsip Integritas dan Keberanian Moral Kode Etik AAIPI, sikap profesional anggota tim yang paling tepat adalah...',
      [
        'A. Mengikuti arahan untuk menyingkirkan temuan Rp3 miliar supaya hubungan antarinstansi di daerah tetap harmonis tanpa gesekan birokrasi berkepanjangan',
        'B. Mempertahankan bukti KKA secara utuh, menyampaikan argumentasi berbasis fakta regulasi ke Pengendali Mutu, dan tidak memanipulasi substansi temuan',
        'C. Mengunggah seluruh percakapan arahan Pengendali Teknis tersebut ke akun media sosial pribadi sebelum proses pembahasan Exit Meeting resmi digelar',
        'D. Mengubah sendiri besaran nilai temuan dari Rp3 miliar menjadi Rp30 juta sebagai jalan tengah kompromi antara bukti lapangan dan keinginan pimpinan',
        'E. Menghancurkan lampiran kuitansi survei pasar dalam map KKA agar Pengendali Mutu nantinya tidak menanyakan kembali perbedaan angka temuan'
      ],
      1,
      'Integritas SAIPI + Akuntabilitas KKA: jangan hilangkan/rekayasa fakta KKA! Eskalasi berjenjang ke Pengendali Mutu / jalur pengawasan intern berbasis bukti objektif KKA.',
      'Prinsip Integritas dan Objektivitas SAIPI menuntut temuan didukung penuh oleh bukti kompeten dalam KKA tanpa distorsi kepentingan pribadi maupun tekanan atasan tim, serta diselesaikan lewat mekanisme pengendalian mutu (Dalmut/Inspektur) secara berjenjang (Opsi B).'
    ],

    /* --- 3. Peran Internal Audit: Assurance vs Consulting (6 soal) --- */
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6216',
      'Dalam penugasan tahun ini, Kepala Perwakilan BPKP menugaskan tim ke sebuah Pemerintah Provinsi untuk dua agenda berbeda di waktu berlainan: (1) melakukan Reviu Laporan Keuangan Pemerintah Daerah (LKPD) sebelum diserahkan ke BPK RI, dan (2) memberikan bimbingan teknis penyusunan Register Risiko pada Dinas Pendidikan atas permintaan resmi Gubernur. Pengelompokan tepat kedua kegiatan tersebut adalah...',
      [
        'A. Keduanya termasuk layanan konsultansi dua pihak karena dilakukan sebelum proses pemeriksaan BPK RI dimulai di akhir tahun anggaran berjalan',
        'B. Reviu LKPD merupakan layanan Assurance terbatas, sedangkan bimtek Register Risiko layanan Consulting',
        'C. Keduanya termasuk audit investigatif karena melibatkan penelusuran data keuangan daerah serta pemetaan risiko potensi korupsi pengadaan sekolah',
        'D. Reviu LKPD adalah layanan Consulting sukarela, sedangkan bimtek Register Risiko adalah layanan Assurance penuh dengan opini Wajar Tanpa Pengecualian',
        'E. Keduanya dilarang dilakukan oleh BPKP secara bersamaan dalam satu provinsi yang sama menurut ketentuan Piagam Audit dan PermenPANRB 48/2022'
      ],
      1,
      'Reviu LKPD = Assurance (keyakinan terbatas / limited assurance, 3 pihak -> hasil LHR untuk Gubernur/BPK); Bimtek Risk Register = Consulting (2 pihak -> saran & fasilitasi)!',
      'Reviu LKPD memberikan keyakinan terbatas (limited assurance) bahwa laporan disusun sesuai SAP dan ber-SPI memadai, sedangkan bimbingan teknis manajemen risiko merupakan jasa konsultansi (consulting) untuk meningkatkan tata kelola tanpa mengambil alih peran manajemen (Opsi B).'
    ],
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6217',
      'Saat tim BPKP menjalankan jasa konsultansi pendampingan penyusunan Standar Operasional Prosedur (SOP) tata kelola bantuan sosial di sebuah kementerian, Direktur Jenderal terkait meminta ketua tim auditor ikut menentukan daftar kabupaten prioritas penerima bantuan dan menandatangani surat persetujuan pencairan tahap I sebagai anggota ex-officio komite seleksi. Sikap yang tepat sesuai batas layanan Consulting menurut SAIPI adalah...',
      [
        'A. Menyetujui permintaan tersebut supaya rekomendasi perbaikan tata kelola dari BPKP langsung terwujud cepat pada tahun anggaran berjalan',
        'B. Menolak mengambil keputusan operasional manajemen dengan tetap membatasi peran pada pemberian nasihat desain kontrol serta mitigasi risiko seleksi',
        'C. Menandatangani persetujuan pencairan tahap I saja sebagai bentuk tanggung jawab layanan publik sambil tidak ikut menentukan daftar kabupaten',
        'D. Menghentikan seluruh layanan konsultansi BPKP di Indonesia karena permintaan direktur menunjukkan kegagalan total manajemen kementerian tersebut',
        'E. Meminta izin tertulis dari bendahara satker agar penandatanganan persetujuan pencairan atas nama auditor tidak masuk ke dalam berkas pemeriksaan BPK'
      ],
      1,
      'Garis Merah Consulting (SAIPI/IIA): Auditor intern memberi saran/fasilitasi/pelatihan, TIDAK PERNAH mengambil tanggung jawab atau keputusan operasional manajemen (meneken pencairan, memilih pemenang/penerima)!',
      'Standar Consulting dalam SAIPI menegaskan auditor dilarang mengambil alih tanggung jawab manajemen (management responsibility) seperti memutus alokasi penerima dana atau meneken pencairan, guna menjaga objektivitas di masa mendatang (Opsi B).'
    ],
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6218',
      'Seorang Kepala Dinas meminta Inspektorat/BPKP melakukan layanan konsultansi berupa reviu desain sistem pengendalian belanja aplikasi keuangan baru di dinasnya. Enam bulan kemudian, sistem tersebut beroperasi dan masuk ke jadwal audit reguler (assurance). Agar objektivitas lembaga pengawasan tetap terjaga sesuai SAIPI, pengaturan tim audit yang benar adalah...',
      [
        'A. Auditor yang dulu mendesain dan memberi jasa konsultansi sistem tersebut wajib diangkat lagi menjadi Ketua Tim audit karena paling menguasai kodenya',
        'B. Menugaskan tim atau auditor berbeda yang tidak terlibat dalam layanan konsultansi sebelumnya (atau melewati jeda waktu pengamanan objektivitas)',
        'C. Membatalkan keseluruhan agenda audit sistem aplikasi keuangan selama lima tahun berturut-turut demi menghormati hasil konsultansi sebelumnya',
        'D. Mengubah laporan audit reguler menjadi sertifikat pujian otomatis karena desain awal sistem telah didampingi oleh pegawai pengawasan intern',
        'E. Meminta vendor pembuat aplikasi mengaudit sendiri efektivitas sistem buatannya lalu melaporkan kesimpulannya langsung ke tim audit reguler'
      ],
      1,
      'Self-review threat: Auditor yang memberi consulting perancangan proses/sistem TIDAK BOLEH langsung mengaudit (assurance) hasil rancangannya sendiri! Gunakan auditor lain yg independen.',
      'Untuk mencegah ancaman reviu atas pekerjaan sendiri (self-review threat) pasca-penugasan konsultansi, SAIPI mengharuskan penugasan assurance berikutnya dijalankan oleh auditor berbeda yang tidak terlibat dalam jasa konsultansi terkait (Opsi B).'
    ],
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6219',
      'Dalam teori tata kelola jasa pengawasan intern (SAIPI), perbedaan mendasar jumlah dan posisi pihak yang terlibat antara perikatan Assurance dan perikatan Consulting terletak pada...',
      [
        'A. Assurance melibatkan dua pihak (auditor dan klien), sedangkan Consulting melibatkan empat pihak termasuk jaksa, polisi, dan media cetak nasional',
        'B. Assurance melibatkan tiga pihak (auditi, auditor, pengguna), sedangkan Consulting dua pihak (klien & auditor)',
        'C. Keduanya hanya melibatkan satu pihak tunggal yaitu auditor ahli pertama tanpa perlu berkomunikasi dengan kepala instansi atau pengguna layanan publik',
        'D. Assurance menentukan ruang lingkupnya murni mengikuti kemauan auditi, sedangkan Consulting melarang klien menyampaikan kebutuhan perbaikan organisasinya',
        'E. Assurance selalu membuahkan sanksi denda uang, sedangkan Consulting selalu berakhir dengan pemberian opini Wajar Tanpa Pengecualian dari BPKP'
      ],
      1,
      'Rumus pihak SAIPI: Assurance = THREE-PARTY relationship (Auditi/Pemilik Proses + Auditor + Pengguna Laporan/Presiden/Pimpinan); Consulting = TWO-PARTY relationship (Klien manajemen + Auditor sebagai penasihat)!',
      'Perikatan Assurance berciri hubungan tiga pihak (auditi pemilik proses, auditor pemberi keyakinan independen, dan pihak ketiga pengguna hasil penjaminan), sementara Consulting merupakan hubungan dua pihak antara auditor dan klien manajemen yang meminta jasa saran (Opsi B).'
    ],
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6220',
      'Saat melakukan Reviu Rencana Kerja dan Anggaran (RKA-SKPD) sebuah dinas daerah sebelum disahkan menjadi DPA, tim auditor menemukan kesalahpahaman umum di kalangan staf keuangan daerah yang menyamakan Reviu dengan Audit Keuangan penuh. Penjelasan metodologis paling tepat mengenai tingkat keyakinan pada penugasan Reviu adalah...',
      [
        'A. Reviu memberikan keyakinan mutlak melalui cek fisik 100% seluruh gudang dan konfirmasi tertulis kepada seluruh penyedia barang nasional',
        'B. Reviu memberikan keyakinan terbatas (limited assurance) terutama melalui penelaahan analitik, penelusuran dokumen kunci, dan permintaan keterangan',
        'C. Reviu tidak memiliki kekuatan apa pun sehingga Kepala Dinas dilarang memperbaiki salah akun anggaran sebelum ditemukan oleh auditor BPK tahun depan',
        'D. Reviu hanya boleh dilakukan oleh aparatur penyidik kepolisian setelah proyek infrastruktur berjalan minimal enam bulan dan dibayar lunas seluruhnya',
        'E. Reviu bertujuan mencari unsur kerugian pidana para perencana anggaran untuk langsung diajukan ke persidangan Tipikor tanpa Catatan Hasil Reviu'
      ],
      1,
      'Reviu (RKA/LKPD/Penyerapan) = Limited Assurance (prosedur analitik + tanya jawab/konfirmasi dokumen kunci sebelum dokumen disahkan) -> menghasilkan CHR/LHR, bukan uji substantif penuh seperti Audit!',
      'Berbeda dengan audit yang memberi keyakinan memadai (reasonable assurance) melalui pengujian substantif lengkap, Reviu bertujuan memberi keyakinan terbatas (limited assurance) lewat prosedur analitik dan permintaan keterangan sebelum dokumen resmi disahkan (Opsi B).'
    ],
    [
      'Peran APIP: Assurance & Consulting', 'aud62-assurance-consulting', 'SKB-AUD-V6221',
      'Seorang Kepala Daerah meminta BPKP memberikan layanan konsultansi percepatan peningkatan maturitas manajemen risiko. Agar ruang lingkup layanan konsultansi berjalan efektif tanpa menabrak kode etik maupun Piagam Audit, hal yang wajib disepakati bersama klien sejak awal penugasan adalah...',
      [
        'A. Pernyataan kesanggupan auditor BPKP untuk menanggung pidana ganti rugi apabila suatu saat program kerja pemda gagal memenuhi target pertumbuhan',
        'B. Tujuan, ruang lingkup, pembagian tanggung jawab (manajemen pemilik risiko), serta harapan hasil disepakati klien',
        'C. Komitmen rahasia untuk tidak memasukkan satu pun temuan kelemahan pengendalian pemda pada program audit reguler selama lima tahun berikutnya',
        'D. Kesepakatan tarif konsultansi komersial persen dari total APBD provinsi guna menggantikan honorarium perjalanan dinas resmi tim auditor',
        'E. Pengalihan wewenang pengisian daftar risiko dari seluruh kepala OPD langsung ke staf tata usaha perwakilan BPKP di ibu kota provinsi'
      ],
      1,
      'SAIPI Consulting Engagement: tujuan, ruang lingkup, pembagian tanggung jawab (manajemen tetap bertanggung jawab atas risiko & keputusan!), dan ekspektasi output disepakati jelas dengan klien.',
      'Pada layanan konsultansi (consulting), auditor dan klien manajemen harus menyepakati pemahaman yang jelas mengenai tujuan, ruang lingkup, tanggung jawab (manajemen tetap memegang peran pemilik risiko dan pengambil keputusan), serta ekspektasi hasil kerja (Opsi B).'
    ],

    /* --- 4. GRC, SPIP Terintegrasi (PP 60/2008 & Perban 5/2021) & MRPN (8 soal) --- */
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6222',
      'Saat mengevaluasi maturitas Sistem Pengendalian Intern Pemerintah (SPIP) pada sebuah dinas, tim BPKP menemukan SOP tertulis dan aplikasi pengawasan telah tersusun sangat lengkap. Namun dalam praktik, Kepala Dinas berulang kali memerintahkan staf melompati prosedur verifikasi dokumen tender bagi rekanan kenalannya sambil meremehkan aturan kode etik pegawai. Unsur SPIP PP 60/2008 yang paling rusak di dinas ini sehingga melemahkan keseluruhan sistem adalah...',
      [
        'A. Unsur Informasi dan Komunikasi, karena dinas belum memiliki akun media sosial resmi untuk mengumumkan jadwal rapat pimpinan dinas tiap minggu',
        'B. Lingkungan Pengendalian, karena integritas dan keteladanan etika pimpinan (tone at the top) sebagai fondasi runtuh',
        'C. Unsur Kegiatan Pengendalian fisik semata, sehingga cukup diatasi dengan menambah gembok baru pada ruang penyimpanan arsip kontrak pengadaan barang',
        'D. Unsur Pemantauan Berkelanjutan, karena inspektorat belum memasang kamera pengawas tambahan di lobi ruang tamu kepala dinas sepanjang tahun',
        'E. Unsur Penilaian Risiko makroekonomi, akibat tidak adanya pelatihan statistik ekonometrika tingkat lanjut bagi petugas operator kearsipan unit kerja'
      ],
      1,
      'Tone at the Top = UNSUR PERTAMA & PONDASI SPIP: Lingkungan Pengendalian (integritas, etika, keteladanan pimpinan)! Jika fondasi ini rapuh, SOP dan aplikasi canggih pun mudah diakali!',
      'Dalam PP Nomor 60 Tahun 2008 tentang SPIP, integritas, nilai etika, serta komitmen pimpinan (tone at the top) merupakan inti dari Lingkungan Pengendalian—unsur fondasi paling menentukan atas bekerjanya empat unsur pengendalian lainnya (Opsi B).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6223',
      'Berdasarkan Peraturan BPKP Nomor 5 Tahun 2021 tentang Penilaian Maturitas Penyelenggaraan SPIP Terintegrasi pada Kementerian/Lembaga/Pemda, pembaruan mendasar kerangka penilaian SPIP Terintegrasi memadukan tiga komponen sekaligus. Tiga komponen utama dalam penilaian SPIP Terintegrasi tersebut adalah...',
      [
        'A. Audit Keuangan Tahunan, Pengadaan Melalui E-Katalog, serta Penetapan Opini BPK atas Laporan Pertanggungjawaban Akhir Tahun Anggaran',
        'B. Penetapan Tujuan, Struktur dan Proses (SPIP-MR-APIP), serta Pencapaian Tujuan termasuk indeks MRI dan IEPK',
        'C. Penilaian Anggaran Belanja Modal, Evaluasi Kepatuhan Pajak Pegawai Negeri, serta Survei Kepuasan Wisatawan Daerah Tahun Anggaran Berjalan',
        'D. Penyusunan Daftar Hitam Penyedia Barang, Pemeriksaan Khusus Kepolisian Daerah, dan Rencana Pembangunan Jangka Panjang Nasional 25 Tahun',
        'E. Perhitungan Sisa Lebih Pembiayaan Anggaran, Audit Forensik Perbankan Daerah, serta Verifikasi Absensi Kehadiran Staf Harian pada Seluruh OPD'
      ],
      1,
      'Perban BPKP No. 5 Tahun 2021 (SPIP Terintegrasi) menyatukan 3 komponen: 1. Penetapan Tujuan · 2. Struktur & Proses · 3. Pencapaian Tujuan SPIP (meliputi MRI & IEPK)!',
      'Peraturan BPKP No. 5 Tahun 2021 mengintegrasikan penilaian maturitas SPIP, Indeks Manajemen Risiko (MRI), Kapabilitas APIP, serta Indeks Efektivitas Pengendalian Korupsi (IEPK) melalui tiga komponen: Penetapan Tujuan, Struktur dan Proses, serta Pencapaian Tujuan SPIP (Opsi B).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6224',
      'Dalam pengukuran Manajemen Risiko sektor publik, sebuah proses penyaluran bantuan modal UMKM memiliki skor Risiko Bawaan (Inherent Risk) sebesar 20 (kemungkinan 4 × dampak 5) sebelum adanya sistem pengendalian. Setelah instansi menerapkan verifikasi NIK otomatis Dukcapil dan transfer langsung nontunai (kegiatan pengendalian), skor risiko turun menjadi Risiko Sisa (Residual Risk) sebesar 6. Apabila Selera Risiko (Risk Appetite) instansi ditetapkan maksimal di angka 8, keputusan manajemen risiko paling tepat adalah...',
      [
        'A. Menghapus seluruh verifikasi NIK otomatis Dukcapil karena biaya operasional pemeliharaan aplikasi dianggap terlalu boros dibanding hasil capaiannya',
        'B. Menerima (accept) risiko residual yang telah berada di bawah selera risiko sambil memantau efektivitas mekanisme kendali nontunai secara berkala',
        'C. Menghentikan total program penyaluran bantuan UMKM se-provinsi karena masih terdapat sisa risiko sebesar 6 meski di bawah selera risiko 8',
        'D. Menaikkan batas Selera Risiko menjadi 25 agar tim perencana anggaran tidak perlu lagi merancang sistem pengendalian maupun verifikasi data penerima',
        'E. Menyerahkan kembali penyaluran bantuan menjadi uang tunai amplop di kantor kelurahan agar tim audit lapangan dapat melihat langsung penyerahannya'
      ],
      1,
      'Rumus Risiko GRC: Inherent (20) --[Kontrol]--> Residual (6) <= Risk Appetite (8)! Karena residual risk sudah masuk dalam toleransi/selera risiko instansi, kelola dengan ACCEPT + MONITOR berkala!',
      'Apabila tingkat risiko sisa (residual risk = 6) pasca-penerapan pengendalian telah berada di dalam batas selera risiko (risk appetite = 8), manajemen dapat menerima risiko tersisa tersebut sembari memantau konsistensi kontrolnya agar risiko tidak kembali membesar (Opsi B).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6225',
      'Dalam komponen Pencapaian Tujuan pada penilaian SPIP Terintegrasi menurut PP Nomor 60 Tahun 2008 jo. Perban BPKP Nomor 5 Tahun 2021, terdapat empat tujuan utama yang harus dicapai penyelenggaraan pengendalian intern pemerintah, salah satunya terkait pencegahan kecurangan yang diukur lebih lanjut melalui Indeks Efektivitas Pengendalian Korupsi (IEPK). Keempat tujuan SPIP tersebut adalah...',
      [
        'A. Efektivitas dan efisiensi kegiatan, keandalan pelaporan keuangan, pengamanan aset negara, serta ketaatan terhadap peraturan perundang-undangan',
        'B. Penyerapan anggaran 100% tiap Desember, kemenangan partai koalisi daerah, kerahasiaan total dokumen APBD, serta perluasan belanja perjalanan dinas',
        'C. Pengurangan jumlah ASN muda di daerah, penghapusan sistem lelang elektronik, privatisasi seluruh layanan dinas, serta penyederhanaan kuitansi tunai',
        'D. Pembatasan kewenangan pemeriksaan BPK RI, penghapusan pelaporan LHKPN pejabat publik, pengadaan merek tunggal, dan percepatan pencairan tanpa BAST',
        'E. Peningkatan jumlah aplikasi terpisah antar-OPD, sentralisasi kas tanpa verifikasi SPJ, serta pengurangan pengawasan internal APIP di kabupaten terpencil'
      ],
      0,
      'Hafal mati 4 Tujuan SPIP (Pasal 2 ayat 3 PP 60/2008): 1. Efektivitas & efisiensi · 2. Keandalan pelaporan keuangan · 3. Pengamanan aset negara · 4. Ketaatan peraturan perundang-undangan!',
      'Pasal 2 ayat (3) PP 60/2008 menetapkan empat tujuan SPIP yaitu memberikan keyakinan memadai atas: (1) efektivitas dan efisiensi pencapaian tujuan penyelenggaraan pemerintahan, (2) keandalan pelaporan keuangan, (3) pengamanan aset negara, dan (4) ketaatan terhadap peraturan perundang-undangan (Opsi A).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6226',
      'Program strategis nasional pembangunan kawasan pangan terintegrasi melibatkan tiga kementerian teknis, pemerintah provinsi, dan BUMN logistik secara bersamaan. Kerapkali kegagalan proyek terjadi bukan di internal satu unit saja, melainkan pada titik koordinasi antarsektor (cross-cutting risks). Instrumen regulasi nasional terkini yang memayungi tata kelola risiko lintas instansi tersebut sekaligus menjadi mandat pengawasan BPKP adalah...',
      [
        'A. Peraturan Presiden Nomor 39 Tahun 2023 tentang Manajemen Risiko Pembangunan Nasional (MRPN) yang menekankan pengendalian risiko lintas sektor',
        'B. Peraturan Pemerintah Nomor 11 Tahun 2017 tentang Manajemen Pegawai Negeri Sipil yang mengatur kenaikan pangkat reguler pegawai struktural daerah',
        'C. Peraturan Menteri Dalam Negeri Nomor 20 Tahun 2018 tentang mekanisme pencairan Dana Desa bagi badan usaha milik desa tingkat kecamatan semata',
        'D. Undang-Undang Nomor 2 Tahun 2017 tentang Jasa Konstruksi yang hanya membatasi masa pertanggungan kegagalan bangunan jembatan oleh konsultan perencana',
        'E. Keputusan Presiden mengenai Hari Libur Nasional serta cuti bersama aparatur sipil negara pada kalender tahunan sektor pelayanan publik terpadu'
      ],
      0,
      'Perpres No. 39 Tahun 2023 = Manajemen Risiko Pembangunan Nasional (MRPN)! Mengatasi risiko lintas-entitas (K/L, Pemda, BUMN) pada proyek pembangunan prioritas dengan pengawalan BPKP!',
      'Perpres Nomor 39 Tahun 2023 tentang Manajemen Risiko Pembangunan Nasional (MRPN) dirancang untuk mengelola risiko pencapaian sasaran pembangunan nasional yang bersifat lintas kementerian, pemda, dan badan usaha, di mana BPKP berperan strategis dalam pengawasan dan pembinaannya (Opsi A).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6227',
      'Seorang analis pengawasan menelaah fungsi pengamanan aset dalam SPIP pada sebuah rumah sakit pemerintah. Ia menemukan seorang staf pengelola persediaan obat diizinkan merangkap tiga tugas sekaligus: mengajukan usulan pemesanan obat, menandatangani penerimaan fisik barang di gudang, sekaligus menginput penyesuaian saldo pengurangan stok rusak di aplikasi. Pengendalian internal yang paling dilanggar dalam kasus tersebut termasuk dalam unsur Kegiatan Pengendalian berupa...',
      [
        'A. Dokumentasi visual upacara bendera bulanan serta pemeliharaan papan pengumuman hak antrean pasien rawat jalan di lobi utama gedung',
        'B. Pemisahan fungsi (segregation of duties) antara otorisasi, penyimpanan fisik aset, dan pencatatan pembukuan',
        'C. Pendelegasian seluruh tanggung jawab penghapusan obat kedaluwarsa langsung kepada kurir pengiriman eksternal dari distributor farmasi swasta',
        'D. Penghapusan mekanisme pemeriksaan fisik persediaan tahunan (stock opname) demi menghemat waktu kerja apoteker penanggung jawab gudang obat',
        'E. Penambahan tunjangan kinerja bulanan staf gudang secara sepihak di luar ketentuan standar biaya masukan anggaran pendapatan belanja daerah'
      ],
      1,
      'Aturan Emas Kegiatan Pengendalian SPIP: PEMISAHAN FUNGSI (Segregation of Duties)! Otorisasi transaksi, Penyimpanan/Eksekusi fisik, dan Pencatatan pembukuan WAJIB dipegang pihak berbeda!',
      'Dalam unsur Kegiatan Pengendalian SPIP (PP 60/2008), pemisahan fungsi (segregation of duties) antara pihak yang mengotorisasi transaksi, menyimpan fisik aset/kas, dan mencatat/mereview pembukuan mutlak diperlukan untuk mencegah penyimpangan persediaan atau kas (Opsi B).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6228',
      'Pemerintah Kota X menerima skor Indeks Efektivitas Pengendalian Korupsi (IEPK) rendah dalam evaluasi SPIP Terintegrasi oleh BPKP. Meski sudah memasang poster antisuap di lobi kantor, sistem pelaporan pelanggaran (whistleblowing) tidak pernah berjalan karena identitas pelapor sering bocor dan belum ada analisis risiko fraud pada proses perizinan serta pengadaan. Tiga pilar pembentuk IEPK dalam konsep pencegahan korupsi BPKP mencakup...',
      [
        'A. Pemasangan baliho slogan integritas di jalan protokol, pemberian hukuman fisik langsung di apel pagi, serta pelarangan penggunaan aplikasi digital',
        'B. Kapasitas pencegahan risiko korupsi, strategi deteksi (WBS dan audit), serta respons tindak lanjut',
        'C. Penggantian seluruh pegawai setiap tiga bulan sekali, penghapusan anggaran lembur kantor, serta pembubaran pokja pemilihan pengadaan elektronik',
        'D. Pengumpulan sumbangan sukarela pegawai untuk menutup defisit kas daerah, penundaan audit BPK selama lima tahun, dan pencabutan izin usaha mikro',
        'E. Penyerahan penuh wewenang verifikasi perizinan daerah kepada asosiasi pengembang properti swasta tanpa keterlibatan aparatur pemerintah daerah'
      ],
      1,
      'Pilar IEPK (BPKP): Pencegahan/Kapasitas Kelola Risiko Korupsi + Deteksi Awal (WBS, Analisis Anomali) + Respons Penanganan & Perbaikan Sistemik!',
      'Indeks Efektivitas Pengendalian Korupsi (IEPK) dalam kerangka SPIP Terintegrasi BPKP mengukur efektivitas organisasi dalam mengelola kerentanan fraud melalui penguatan kapasitas pencegahan risiko korupsi, deteksi (termasuk WBS & penelaahan), serta respons tindak lanjut perbaikan (Opsi B).'
    ],
    [
      'GRC, SPIP Terintegrasi & MRPN', 'aud62-grc-spip-mrpn', 'SKB-AUD-V6229',
      'Salah satu ciri kegagalan penerapan unsur Informasi dan Komunikasi serta Pemantauan dalam kerangka GRC instansi adalah...',
      [
        'A. Pengaduan warga di kanal SP4N-LAPOR! tercatat otomatis tetapi tidak diteruskan ke pimpinan unit dan tidak dipantau',
        'B. Kepala unit menetapkan batas toleransi risiko operasional secara tertulis bersama pemilik proses melalui lokakarya manajemen risiko tahunan instansi',
        'C. Bendahara pengeluaran melakukan rekonsiliasi saldo kas bank dan buku kas umum setiap akhir hari kerja sebelum menutup loket transaksi pelayanan',
        'D. Inspektorat menerbitkan laporan berkala status tindak lanjut rekomendasi hasil audit kepada kepala daerah serta sekretaris daerah tepat waktu',
        'E. Seluruh pegawai menandatangani pakta integritas anti-gratifikasi setiap awal tahun anggaran dan mengakses SOP terbaru lewat portal intranet instansi'
      ],
      0,
      'InfoKom + Pemantauan SPIP gagal bila informasi pengendalian/aduan warga macet di laci aplikasi tanpa komunikasi ke penanggung jawab dan tanpa monitoring penyelesaian!',
      'Unsur Informasi dan Komunikasi serta Pemantauan menuntut mekanisme penyaluran laporan keluhan/pelanggaran (seperti SP4N-LAPOR! atau WBS) sampai ke pihak yang berwenang dan dipantau tindak lanjutnya hingga tuntas (Opsi A).'
    ],

    /* --- 5. Audit Universe, Audit Plan (PKPT), Proses Bisnis & Audit Program (7 soal) --- */
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6230',
      'Saat memulai penyusunan perencanaan pengawasan tahunan modern di Perwakilan BPKP atau Inspektorat K/L, tim perencanaan terlebih dahulu memetakan keseluruhan populasi unit kerja, program strategis, aplikasi layanan, serta alur proses bisnis penting yang potensial untuk diaudit. Dokumen inventarisasi menyeluruh sebelum dilakukan pemeringkatan risiko tersebut dikenal sebagai...',
      [
        'A. Kertas Kerja Pemeriksaan Kas Tunai (Cash Opname Working Paper) pada hari terakhir tahun anggaran berjalan',
        'B. Audit Universe (Semesta Audit), yang mencakup seluruh entitas, program, dan proses bisnis auditable dalam organisasi',
        'C. Surat Peringatan Ketiga Pemutusan Kontrak Sepihak kepada Penyedia Barang yang Terlambat Menyelesaikan Pekerjaan Fisik',
        'D. Laporan Hasil Reviu Catatan atas Laporan Keuangan Daerah yang telah disepakati bersama oleh tim BPK dan Sekretaris Daerah',
        'E. Berita Acara Pemusnahan Arsip Inaktif Keuangan yang sudah melampaui jadwal retensi arsip sepuluh tahun anggaran sebelumnya'
      ],
      1,
      'Audit Universe = SEMESTA AUDIT (seluruh populasi unit, program, sistem, & proses bisnis auditable) -> baru dinilai risikonya menjadi Audit Plan (PKPT)!',
      'Audit Universe merupakan keseluruhan daftar objek, program, aktivitas, proses bisnis, dan sistem informasi auditable yang berpotensi menjadi sasaran pengawasan sebelum diseleksi berdasarkan profil risiko ke dalam Audit Plan (PKPT) (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6231',
      'Inspektorat/BPKP hanya memiliki sumber daya 120 hari-orang auditor untuk kuartal mendatang, sedangkan terdapat lima program dalam Audit Universe: Program A (anggaran Rp200 M, skor risiko residual sangat tinggi, kontrol baru diubah), Program B (Rp15 M, risiko rendah, baru diaudit bersih bulan lalu), dan Program C–E (anggaran kecil, pengendalian stabil). Prinsip Risk-Based Audit Plan (PKPT Berbasis Risiko) menentukan urutan prioritas pemeriksaan adalah...',
      [
        'A. Mengutamakan Program B terlebih dahulu karena tim audit sudah sangat akrab dengan staf pengelolanya dan jarak kantornya paling dekat dari kota',
        'B. Memfokuskan porsi hari-audit pada Program A karena memadukan risiko residual tertinggi, materialitas, dan ubah kontrol',
        'C. Membagi rata tepat 24 hari-orang untuk kelima program tanpa memperhatikan perbedaan nilai anggaran maupun tingkat kerentanan kecurangannya',
        'D. Mengundi secara acak kelima nama program di atas kertas agar terkesan adil dan bebas dari pertimbangan bobot materialitas serta risiko bisnis',
        'E. Menunggu hingga program A selesai total selama tiga tahun dulu baru menugaskan tim melakukan pemeriksaan pasca-kejadian atas sisa anggarannya'
      ],
      1,
      'Risk-Based Internal Auditing (RBIA): Prioritaskan alokasi auditor terbatas pada area dengan kombinasi RISK SCORE tertinggi + Materialitas anggaran besar + Perubahan sistem pengendalian!',
      'Perencanaan Pengawasan Berbasis Risiko (Risk-Based Audit Plan / PKPT) mengarahkan keterbatasan sumber daya audit ke objek dengan risiko residual tertinggi, materialitas signifikan, serta kerentanan perubahan proses bisnis (Program A) (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6232',
      'Dalam analisis Proses Bisnis (Probis) penyaluran insentif tenaga kesehatan daerah, auditor membuat Control Matrix dan mengidentifikasi bahwa proses input usulan nama penerima masih memakai berkas spreadsheet manual tanpa validasi duplikasi NIK sebelum bendahara mentransfer dana. Implikasi langsung dari temuan analisis proses bisnis terhadap penyusunan Audit Program (PKA) adalah...',
      [
        'A. Menghapus langkah pengujian data penerima dari Audit Program karena spreadsheet manual dianggap lebih mudah dibaca daripada basis data aplikasi',
        'B. Menambahkan prosedur analitik dan pengujian substantif (CAATs/TABK) untuk mencari NIK ganda atau penerima fiktif dalam populasi data pencairan',
        'C. Menghentikan penugasan audit dan langsung meminta seluruh kepala puskesmas mengembalikan seluruh anggaran insentif selama satu tahun berjalan',
        'D. Menugaskan auditor ahli pertama menyusun ulang sistem penggajian nasional menggantikan peran kementerian teknis penanggung jawab regulasi insentif',
        'E. Mengurangi jumlah sampel pengujian ke angka minimal lima orang saja agar proses verifikasi lapangan selesai lebih cepat sebelum akhir minggu'
      ],
      1,
      'Koneksi Probis -> Risiko -> Audit Program: Titik lemah pengendalian pada input manual tanpa cek duplikasi NIK -> masukkan prosedur TABK/CAATs uji duplikasi 100% data transfer di PKA!',
      'Analisis proses bisnis dan matriks pengendalian memandu auditor merancang langkah spesifik di dalam Audit Program (PKA): karena kontrol input validasi NIK absen, risiko ganda/fiktif tinggi sehingga perlu uji data CAATs/TABK atas seluruh data transfer (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6233',
      'Dalam model Risiko Audit klasik (Audit Risk = Inherent Risk × Control Risk × Detection Risk), hasil evaluasi awal terhadap SPIP sebuah dinas menyimpulkan Pengendalian Intern sangat lemah sehingga Control Risk (CR) dinilai MAKSIMAL (tinggi), sementara Inherent Risk transaksi tunai juga tinggi. Agar Risiko Audit keseluruhan tetap dapat dipertahankan pada level rendah yang dapat diterima, tindakan wajib auditor pada tahap Audit Program adalah...',
      [
        'A. Menaikkan Detection Risk setinggi mungkin dengan memangkas jumlah sampel uji dan cukup mengandalkan pernyataan lisan kepala bagian keuangan',
        'B. Menurunkan Detection Risk lewat penambahan sampel, uji substantif rinci, serta konfirmasi eksternal langsung',
        'C. Mengabaikan tingginya Control Risk lalu menaikkan batas materialitas salah saji menjadi 50% dari total anggaran belanja agar tidak muncul temuan',
        'D. Menghapus prosedur pengujian fisik aset dan mengalihkan waktu kerja penuh tim hanya untuk membuat kuesioner survei kepuasan pegawai internal',
        'E. Menutup penugasan audit lebih awal karena risiko pengendalian tinggi dianggap sepenuhnya tanggung jawab inspektorat provinsi di masa lalu'
      ],
      1,
      'Rumus terbalik Audit Risk: IR tinggi & CR tinggi -> agar AR tetap rendah, auditor HARUS MENEKAN DETECTION RISK (DR) ke level sangat rendah (perbanyak sampel + uji substantif rinci + bukti eksternal)!',
      'Detection Risk berbanding terbalik dengan produk Inherent Risk dan Control Risk. Ketika IR dan CR tinggi, auditor harus menekan Detection Risk dengan meningkatkan keandalan prosedur substantif, memperluas ukuran sampel, dan memilih waktu pengujian lebih ketat (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6234',
      'Komponen utama yang wajib tercantum secara sistematis di dalam dokumen Program Kerja Audit (PKA / Audit Program) sebelum auditor ahli pertama turun ke lapangan untuk menguji bukti transaksi adalah...',
      [
        'A. Daftar nama pengacara penyedia barang, perkiraan besaran denda pidana penjara pengadilan, serta rancangan putusan sanksi administratif bupati',
        'B. Tujuan audit per area, kriteria, langkah uji bukti, teknik sampling, serta pelaksana dan alokasi waktu',
        'C. Kumpulan faktur pajak fiktif milik penyedia tahun sebelumnya beserta berita acara pelelangan aset kendaraan dinas jabatan eselon II pemerintah',
        'D. Rekapitulasi daftar hadir apel pagi karyawan kantor perwakilan BPKP selama dua belas bulan terakhir serta rincian pagu perjalanan dinas tahunan',
        'E. Surat pernyataan kesanggupan kepala daerah untuk tidak menyetujui usulan anggaran pembinaan sumber daya manusia inspektorat di tahun berikut'
      ],
      1,
      'Isi baku Audit Program (PKA): 1. Tujuan audit · 2. Kriteria · 3. Langkah kerja pengujian rinci · 4. Teknik sampling/data · 5. Pelaksana (siapa) & alokasi hari kerja/referensi KKA!',
      'Audit Program (PKA) adalah cetak biru eksekusi lapangan tim audit yang merinci sasaran/tujuan pengujian tiap risiko, standar kriteria, prosedur kerja spesifik, penentuan sampel, pelaksana, dan target waktu penyelesaian (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6235',
      'Saat merumuskan Audit Universe berbasis Proses Bisnis (bukan sekadar berbasis struktur bagan organisasi OPD), keunggulan metodologis utama yang diperoleh BPKP dalam mengawal pembangunan lintas kementerian adalah...',
      [
        'A. Menghindari kebutuhan melakukan komunikasi dan wawancara dengan pemilik proses di lapangan sepanjang siklus pelaksanaan penugasan audit',
        'B. Mampu mendeteksi risiko hambatan serta duplikasi belanja antar-unit yang tersembunyi di celah serah terima tanggung jawab lintas kementerian/OPD',
        'C. Mengurangi seluruh jumlah hari kerja tim audit nasional menjadi hanya satu hari pemeriksaan dokumen untuk sepuluh kementerian strategis sekaligus',
        'D. Menghapus kewajiban menyusun Kertas Kerja Audit maupun Catatan Hasil Pemeriksaan karena alur proses bisnis dianggap sudah menggantikan bukti transaksi',
        'E. Meniadakan peran Pejabat Pembuat Komitmen dalam setiap paket pengadaan konstruksi berisiko tinggi di bawah koordinasi pemerintah pusat'
      ],
      1,
      'Probis-Based Audit Universe = memetakan aliran nilai & serah terima lintas unit! Celah risiko korupsi & bottleneck layanan sering bersembunyi tepat di perbatasan antar-unit/sektor!',
      'Memetakan Audit Universe berbasis proses bisnis memungkinkan BPKP melihat aliran ujung-ke-ujung pencapaian program (termasuk risiko di titik serah terima lintas dinas atau kementerian) yang kerap terlewat bila hanya mengaudit per kotak struktur organisasi (Opsi B).'
    ],
    [
      'Audit Universe, Audit Plan & Program', 'aud62-universe-plan', 'SKB-AUD-V6236',
      'Manakah urutan alur kerja penyusunan perencanaan pengawasan APIP berbasis risiko yang paling logis dan tepat dari hulu ke hilir?',
      [
        'A. Menyusun LHA 5C -> Menggambar Audit Program -> Melakukan pemetaan Audit Universe -> Menetapkan PKPT Berbasis Risiko Tahunan',
        'B. Memetakan Audit Universe -> Penilaian Risiko -> menyusun PKPT (Audit Plan) -> Audit Program penugasan',
        'C. Membentuk Tim Investigatif PKKN -> Menentukan jumlah sampel acak -> Meminta konfirmasi bank eksternal -> Menginventarisasi unit auditable',
        'D. Menyelenggarakan Exit Meeting dengan kepala daerah -> Menyusun KKA bukti wawancara -> Menentukan materialitas awal -> Mengesahkan Piagam Audit',
        'E. Menetapkan besaran denda keterlambatan penyedia -> Menyusun Audit Plan tahunan -> Memetakan proses bisnis -> Membuka Reviu RKA-SKPD'
      ],
      1,
      'Urutan Hulu-ke-Hilir: 1. Audit Universe (Semesta) -> 2. Risk Scoring/Profile -> 3. Audit Plan / PKPT Berbasis Risiko -> 4. Audit Program / PKA per penugasan -> 5. KKA & LHA!',
      'Siklus perencanaan audit intern berbasis risiko mengalir dari identifikasi Audit Universe, penilaian profil risiko entitas/proses bisnis, penyusunan prioritas dalam Audit Plan (PKPT), hingga penjabaran teknis di Audit Program (PKA) per penugasan (Opsi B).'
    ],

    /* --- 6. Metodologi Pengawasan, Pergeseran Paradigma, Bukti & KKA (8 soal) --- */
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6237',
      'Sebuah tim Auditor Ahli Pertama melakukan Audit Kinerja atas program pelatihan UMKM beranggaran Rp8 miliar di sebuah dinas. Data membuktikan dinas berhasil membeli perlengkapan seminar dengan harga di bawah survei pasar dan menyelenggarakan kelas bagi 1.200 peserta melebihi target 1.000 orang dengan biaya per peserta turun 18%. Namun hasil pelacakan menunjukkan 92% alumni pelatihan tidak mempraktikkan materi, omzet usaha tetap stagnan, dan banyak peserta ternyata pegawai honorer dinas bukan pelaku UMKM sasaran. Penilaian 3E yang paling akurat adalah...',
      [
        'A. Program gagal total di semua dimensi: tidak ekonomis dalam belanja input, tidak efisien rasio output-input, serta tidak efektif mencapai tujuan sasaran',
        'B. Ekonomis dan Efisien dalam input-output tercapai, tetapi GAGAL Efektif karena sasaran dampak meleset',
        'C. Program dinilai sangat Efektif serta Efisien secara sempurna sehingga dinas berhak mendapat tambahan anggaran dua kali lipat pada tahun berikutnya',
        'D. Program hanya bermasalah pada aspek Ekonomis akibat biaya per peserta turun 18%, sedangkan efektivitas pencapaian sasaran UMKM telah tercapai penuh',
        'E. Audit Kinerja 3E melarang pengujian sasaran peserta dan hanya berhak mengevaluasi kesesuaian kuitansi hotel seminar terhadap standar biaya masukan'
      ],
      1,
      'Uji 3E: Harga input murah wajar = EKONOMIS; Biaya/peserta turun (Output/Input naik) = EFISIEN; Tapi peserta salah sasaran & omzet tidak naik (tujuan/outcome gagal!) = TIDAK EFEKTIF!',
      'Dalam Audit Kinerja 3E: Ekonomis mengukur biaya perolehan input, Efisien mengukur rasio output/input, dan Efektif mengukur ketercapaian tujuan/outcome. Belanja murah (ekonomis) dan peserta banyak per rupiah (efisien) tidak otomatis berarti Efektif bila tepat sasaran dan dampak gagal (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6238',
      'Perubahan metodologi pengawasan intern modern yang terus didorong BPKP dan AAIPI meninggalkan pola lama audit kepatuhan konvensional menuju pengawasan berbasis nilai tambah. Pergeseran metodologi paling nyata dalam pelaksanaan pengujian transaksi keuangan publik masa kini adalah pemanfaatan...',
      [
        'A. Penghentian seluruh prosedur audit lapangan dengan cukup menerima pernyataan tertulis bebas korupsi bermeterai dari masing-masing kuasa pengguna anggaran',
        'B. Continuous Auditing dan Teknik Audit Berbantuan Komputer (TABK/CAATs) yang menganalisis 100% populasi transaksi elektronik untuk deteksi anomali cepat',
        'C. Pembatasan teknik pengujian hanya memakai penjumlahan manual kuitansi kertas di akhir tahun kelima setelah masa pertanggungan bangunan selesai',
        'D. Penerapan sanksi pengurangan gaji otomatis setiap bulan oleh auditor ahli pertama terhadap pegawai yang terlambat datang tanpa verifikasi absensi',
        'E. Penggantian seluruh Kertas Kerja Audit elektronik menjadi arsip surat kabar daerah agar tidak membebani kapasitas penyimpanan peladen pusat BPKP'
      ],
      1,
      'Perubahan Metodologi Audit Intern Modern: bukan cuma ambil 30 sampel acak setahun sekali pascakejadian -> pakai Risk-Based Agile Audit, Continuous Auditing & TABK (CAATs) analisis 100% populasi data digital!',
      'Pemutakhiran metodologi pengawasan intern bergeser ke pendekatan berbasis risiko yang responsif (agile), pengawalan dini (preventif), serta pemanfaatan Continuous Auditing dan TABK/CAATs untuk menyaring anomali dari 100% populasi data elektronik (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6239',
      'Saat menguji akun Pendapatan Asli Daerah (PAD) sektor retribusi parkir pasar pada suatu pemda, tim auditor curiga terdapat uang retribusi yang sebenarnya sudah dipungut juru parkir di karcis resmi tercetak, namun sengaja tidak disetor dan tidak dicatat ke dalam Buku Kas Penerimaan daerah (understatement pendapatan). Teknik pengujian bukti arah mana yang paling tepat mendeteksi potensi penggelapan ini?',
      [
        'A. Vouching dari catatan Buku Kas Penerimaan di akuntansi menuju salinan karcis parkir untuk memastikan setiap angka tercatat benar terjadi',
        'B. Tracing (penelusuran maju) dari bukti sumber berupa blok nomor seri karcis terpakai di lapangan menuju pencatatan di Buku Kas Penerimaan',
        'C. Pengamatan jarak jauh tanpa memeriksa nomor seri karcis serta penjumlahan ulang saldo akhir tahun anggaran berjalan di neraca daerah',
        'D. Wawancara lisan sepihak terhadap kepala subbagian tata usaha dinas tanpa membandingkan data blok karcis keluar dari percetakan daerah',
        'E. Melakukan pemotongan anggaran belanja modal gedung pasar tahun berikutnya sebagai bentuk kompensasi dugaan hilangnya setoran retribusi harian'
      ],
      1,
      'Jangan tertukar! Cari TRANSAKSI TIDAK DICATAT / UNDERSTATEMENT (Completeness) -> TRACING (Dokumen Sumber: karcis terpakai -> Buku Kas)! Kalau cari transaksi FIKTIF tercatat di buku -> VOUCHING (Buku -> Bukti)!',
      'Untuk menguji asersi Kelengkapan (Completeness) agar membuktikan apakah pendapatan yang sudah dipungut benar-benar masuk ke pembukuan, auditor menggunakan TRACING dari dokumen sumber (nomor seri karcis/bukti pungutan) maju menuju buku besar kas (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6240',
      'Selama pemeriksaan proyek perbaikan 20 gedung sekolah, tim Auditor Ahli Pertama menerima empat dokumen berikut terkait penyerahan barang mebel sekolah per Desember. Manakah bukti audit yang memiliki tingkat keandalan (kompetensi/reliabilitas) PALING TINGGI menurut standar bukti SAIPI?',
      [
        'A. Daftar rekapitulasi pengiriman barang dalam format spreadsheet Excel yang disusun sendiri oleh staf administrasi dinas pendidikan semalam sebelum audit',
        'B. Berita acara pemeriksaan fisik (opname) meja-kursi di 20 sekolah yang dihitung langsung oleh tim auditor bersama konfirmasi tertulis langsung dari kepala sekolah',
        'C. Keterangan wawancara lisan pihak kontraktor pemenang tender yang berjanji seluruh meja sekolah sudah pasti dikirimkan tepat sebelum akhir bulan Desember',
        'D. Fotokopi nota pengiriman barang berstempel kabur yang diserahkan oleh pihak ketiga melalui pesan singkat tanpa dilengkapi nomor faktur serta tanggal serah terima',
        'E. Artikel promosi di situs web perusahaan rekanan yang mengklaim reputasi pengirimannya selalu tercepat se-provinsi selama lima tahun berturut-turut'
      ],
      1,
      'Hierarki Reliabilitas Bukti Audit (terkuat -> terlemah): 1. Bukti fisik langsung oleh auditor & Konfirmasi tertulis langsung pihak independen -> 2. Dokumen eksternal -> 3. Dokumen internal ber-SPI kuat -> 4. Keterangan lisan!',
      'Bukti audit memperoleh keandalan tertinggi ketika diperoleh secara langsung oleh auditor melalui inspeksi/penghitungan fisik dan didukung konfirmasi langsung tertulis dari pihak independen di lapangan (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6241',
      'Saat menyusun Kertas Kerja Audit (KKA) atas pemeriksaan tunjangan kinerja daerah, Auditor Ahli Pertama mendapati seorang anggota tim lain membiarkan KKA tanpa indeks silang (cross-reference), tanpa sumber dokumen uji, dan tanpa catatan kesimpulan pengujian dengan alasan "sudah dijelaskan lengkap di draf LHA". Fungsi vital KKA yang terancam gagal bila praktik tersebut dibiarkan adalah...',
      [
        'A. KKA menjadi lebih ringkas sehingga menghemat kertas printer saat seluruh berkas audit dibagikan kepada wartawan media massa lokal',
        'B. Hilangnya rekam jejak pembuktian bahwa prosedur audit telah dijalankan memadai dan melemahnya dasar pertanggungjawaban LHA jika digugat/direviu',
        'C. Kenaikan otomatis nilai kapabilitas IACM inspektorat daerah ke Level 5 karena dianggap berhasil melakukan efisiensi penulisan berkas kertas kerja',
        'D. Terbukanya ruang bagi Pejabat Pembuat Komitmen untuk mengubah spesifikasi kontrak pengadaan barang secara sepihak setelah tahun anggaran berakhir',
        'E. Pembebasan kewajiban bendahara pengeluaran daerah untuk menyetorkan kelebihan pemotongan pajak penghasilan ke rekening kas negara pusat'
      ],
      1,
      'Fungsi KKA: Dokumentasi pembuktian pelaksanaan program audit, dasar penyusunan simpulan/LHA, bahan reviu berjenjang (Ketua Tim/Dalnis/Dalmut) & pertanggungjawaban bila diuji ulang BPK/APH/QAIP!',
      'KKA adalah bukti tertulis kepatuhan tim terhadap standar audit serta jembatan verifikasi antara data lapangan dan isi LHA. KKA tanpa indeks, sumber bukti, dan simpulan tidak dapat dipertanggungjawabkan dalam reviu mutu maupun persidangan (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6242',
      'Dalam menyusun butir temuan audit berbasis 5C di dalam LHA, auditor menulis kalimat Rekomendasi: "Kepala Dinas agar menegur bendahara pengeluaran di masa depan supaya lebih berhati-hati." Setelah direviu Pengendali Teknis BPKP, rekomendasi tersebut dinilai LEMAH karena...',
      [
        'A. Terlalu spesifik menyebutkan nomor peraturan daerah dan nominal uang yang wajib disetor ke rekening kas negara beserta jangka waktu penyelesaiannya',
        'B. Bersifat normatif umum tanpa menyasar akar penyebab (Sebab) kegagalan sistem pengendalian dan tidak menyebutkan aksi korektif yang terukur jelas',
        'C. Seharusnya rekomendasi langsung memerintahkan pemecatan seluruh pegawai subbagian keuangan tanpa perlu proses pemeriksaan disiplin ASN yang berlaku',
        'D. Rekomendasi LHA intern tidak diperbolehkan ditujukan kepada kepala dinas melainkan wajib langsung menuntut ganti rugi kepada presiden secara tertulis',
        'E. Auditor intern dilarang memberikan rekomendasi perbaikan apa pun dan hanya bertugas mencatat kondisi serta kriteria aturan dalam laporan akhir tahun'
      ],
      1,
      'Syarat Rekomendasi LHA 5C Bermutu: harus menyasar SEBAB akar masalah pengendalian (perbaiki kontrol/SOP/aplikasi + setor kerugian), spesifik, operasional, terukur, dan ditujukan pada pejabat berwenang mengeksekusinya!',
      'Rekomendasi audit yang efektif dalam struktur 5C harus konstruktif, terukur (siapa melakukan apa secara sistemik), dan menuntaskan akar penyebab (Sebab) masalah agar penyimpangan tidak berulang—bukan imbauan normatif seperti "agar lebih berhati-hati" (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6243',
      'Perhatikan perbedaan jenis penugasan pengawasan APIP berikut: BPKP diminta melakukan kajian mendalam guna mengukur sejauh mana kebijakan Program Bantuan Subsidi Upah pada suatu wilayah berhasil menurunkan beban pengeluaran pekerja sektor informal dibandingkan indikator sasaran dalam RPJMN. Jenis penugasan pengawasan ini diklasifikasikan sebagai...',
      [
        'A. Evaluasi sistematis terhadap desain, pelaksanaan, dan capaian manfaat program dibanding tolok ukur sasaran',
        'B. Pemantauan Harian Kas Kecil Bendahara untuk memastikan selisih uang koin receh brankas sama persis dengan buku kas pembantu kasir loket',
        'C. Audit Investigatif Khusus guna menetapkan status tersangka pidana dan menyita barang bukti elektronik dari kantor pos penyalur bantuan sosial',
        'D. Reviu Kesesuaian Kode Rekening RKA menjelang sidang pengesahan rancangan Peraturan Daerah tentang Perubahan APBD Kabupaten di gedung DPRD',
        'E. Probity Audit dokumen pemilihan tender untuk meneliti kelengkapan spesifikasi teknis kendaraan operasional kantor dinas tenaga kerja setempat'
      ],
      0,
      'Klasifikasi 5 Pengawasan PP 60/2008: EVALUASI = membandingkan desain, pelaksanaan, & capaian hasil kebijakan/program/kelembagaan (misal Evaluasi SAKIP/Program) vs tolok ukur targetnya!',
      'Evaluasi adalah rangkaian kegiatan membandingkan hasil atau prestasi suatu kebijakan/program dengan kriteria, standar, atau indikator sasaran yang telah ditetapkan untuk menilai nilai keberhasilan serta manfaat kebijakan tersebut (Opsi A).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6244',
      'Setelah Laporan Hasil Pemeriksaan (LHP) BPK maupun LHA APIP diserahkan resmi kepada pimpinan kementerian atau kepala daerah, Pasal 20 UU Nomor 15 Tahun 2004 jo. mekanisme pemantauan tindak lanjut menetapkan kewajiban pejabat terkait untuk menyampaikan jawaban/penjelasan tindak lanjut rekomendasi selambat-lambatnya dalam waktu...',
      [
        'A. 7 (tujuh) hari kerja terhitung sejak tim auditor meninggalkan hotel penginapan dinas menuju kantor perwakilan provinsi masing-masing',
        'B. 60 (enam puluh) hari setelah laporan hasil pemeriksaan diterima, diikuti pemantauan intensif APIP dan eskalasi TPTGR/APH bila lalai',
        'C. 365 (tiga ratus enam puluh lima) hari tepat pada saat tutup buku laporan pertanggungjawaban keuangan negara tahun anggaran berikutnya',
        'D. 3 (tiga) tahun kalender selama kepala daerah yang sama masih menduduki jabatan politis periode pertama dan kedua tanpa sanksi apa pun',
        'E. Tidak ada batas waktu hukum penyampaian tindak lanjut selama instansi bersangkutan telah meraih opini Wajar Tanpa Pengecualian tahun sebelumnya'
      ],
      1,
      'Angka Hukum Wajib Hafal: Batas Tindak Lanjut Rekomendasi LHP BPK & Penyelesaian Kerugian Negara (UU 15/2004 Ps 20 & UU 1/2004) = PALING LAMBAT 60 HARI sejak LHP diterima!',
      'Pasal 20 ayat (3) UU Nomor 15 Tahun 2004 mewajibkan pejabat menindaklanjuti rekomendasi LHP serta memberi penjelasan paling lambat 60 hari setelah laporan diterima, yang dipantau ketat APIP (BPKP/Inspektorat) hingga tuntas (Opsi B).'
    ],

    /* --- 7. Risiko Fraud, ACFE Fraud Tree, Red Flags & PKKN (7 soal) --- */
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6245',
      'Pada kasus penggelapan dana retribusi daerah, seorang bendahara penerimaan senior yang dipercaya penuh tidak pernah dicuti-gantikan selama delapan tahun. Ia menerima uang tunai dari pedagang pasar di sore hari, tidak langsung mencatat karcis tersebut ke aplikasi penerimaan, lalu baru menyetorkannya beberapa hari kemudian setelah menutupi kekurangan setoran awal menggunakan uang pedagang hari berikutnya secara bergilir terus-menerus. Skema fraud ini dalam ACFE Fraud Tree tepat disebut...',
      [
        'A. Financial Statement Overstatement dengan cara menilai aset bangunan pasar jauh melampaui nilai historis perolehan pada neraca tahunan daerah',
        'B. Skimming & Lapping (mengambil kas sebelum dicatat lalu menggali lubang menutup lubang setoran penerimaan berikutnya secara berkesinambungan)',
        'C. Kickback Pengadaan Konstruksi lewat penetapan pemenang lelang tunggal bermerek luar negeri pada paket perbaikan atap bangunan pasar induk',
        'D. Bid Rotation dalam kartel kontraktor konstruksi jembatan yang mengatur pergiliran pemenang tender secara diam-diam di lingkungan unit pengadaan',
        'E. Transfer Pricing lintas negara guna memindahkan keuntungan pajak perusahaan multinasional ke yurisdiksi bebas pajak di luar negeri'
      ],
      1,
      'Skimming = curi kas sebelum masuk catatan sistem akuntansi! Lapping = gali lubang tutup lubang (tutup kas yang digelapkan kemarin pakai uang setoran hari ini/berikutnya)!',
      'Tidak mencatat uang masuk saat diterima (skimming) lalu terus menutup ketekoran setoran lama dengan penerimaan kas baru di hari berikutnya secara bergulir adalah skema khas Asset Misappropriation berupa Skimming & Lapping (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6246',
      'Penyelenggara proyek di daerah mengklaim bahwa kendali di unitnya gagal murni karena pegawai pelaku korupsi memiliki tekanan biaya pengobatan keluarga (Pressure) dan merasionalisasi tindakannya sebagai "uang lembur tambahan" (Rationalization). Namun dalam perbaikan tata kelola jangka panjang, unsur Fraud Triangle menurut Donald Cressey yang PALING efektif dikendalikan langsung lewat desain SPIP oleh auditor adalah...',
      [
        'A. Menghapus seluruh gaji tunjangan pegawai agar tidak muncul ekspektasi gaya hidup tinggi di kalangan aparatur pelaksana pengadaan barang dan jasa',
        'B. Menutup celah Opportunity lewat pemisahan tugas ketat, otorisasi digital berjejak audit, dan rotasi berkala',
        'C. Mengganti seluruh penegak hukum kepolisian agar setiap pegawai selalu merasa diawasi setiap detik dalam urusan kehidupan rumah tangga pribadinya',
        'D. Mewajibkan staf menandatangani sumpah tertulis bermeterai setiap minggu tanpa memperbaiki lemahnya validasi tagihan pada aplikasi pencairan dana',
        'E. Membiarkan otorisasi pemesanan barang, serah terima fisik, dan pencairan SPJ tetap berada di satu tangan pegawai paling senior yang dianggap alim'
      ],
      1,
      'Dari 3 sisi Fraud Triangle (Pressure, Opportunity, Rationalization): Pressure & Rationalization berada di ranah pribadi/psikologis pelaku, sedangkan OPPORTUNITY (kesempatan akibat SPI lemah) adalah titik paling efektif diputus sistem organisasi!',
      'Meskipun organisasi tidak selalu dapat mengendalikan tekanan keuangan pribadi (Pressure) maupun pembenaran moral internal pelaku (Rationalization), organisasi secara langsung dapat memotong unsur Kesempatan (Opportunity) melalui SPIP ketat, pemisahan fungsi, dan jejak audit elektronik (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6247',
      'Saat mengaudit paket pengadaan alat pemindai arsip senilai Rp1,9 miliar, auditor BPKP menemukan kejanggalan: seharusnya seluruh paket dilelang secara Tender terbuka. Namun pejabat pembuat komitmen memecahnya menjadi sepuluh paket Pengadaan Langsung masing-masing Rp190 juta kepada tiga perusahaan yang ternyata memakai alamat kantor, nomor rekening pajak, dan direktur keluarga yang sama, dilakukan pada minggu yang sama. Red flag PBJ ini disebut...',
      [
        'A. Pengadaan Terintegrasi Rancang dan Bangun (Design and Build) yang diizinkan untuk proyek berteknologi tinggi skala multi-tahun nasional',
        'B. Pemecahan paket untuk menghindari pelelangan terbuka (Split Purchase) disertai penunjukan vendor terafiliasi (persekongkolan semu)',
        'C. Penggabungan kebutuhan belanja sejenis (Konsolidasi Pengadaan) untuk menghemat biaya pengiriman logistik di tingkat kementerian atau dinas',
        'D. Afirmasi Produk Dalam Negeri Usaha Mikro Kecil dengan batas komponen TKDN serta Bobot Manfaat Perusahaan melampaui empat puluh persen',
        'E. Penurunan harga penawaran wajar melalui mekanisme e-reverse auction yang sah antarpesaing bisnis yang independen di sistem katalog elektronik'
      ],
      1,
      'Split Purchase (Pecah Paket): Nilai riil > Rp200 jt dipecah menjadi paket-paket Rp190 jt-an di saat bersamaan demi menghindari Tender terbuka! Ditambah alamat/pengurus sama = vendor terafiliasi/fiktif!',
      'Pasal 20 Perpres 16/2018 melarang memecah paket pengadaan untuk menghindari pelelangan (Tender/Seleksi). Memecah paket Rp1,9 miliar menjadi 10 paket @Rp190 juta dengan vendor terafiliasi adalah red flag klasik fraud PBJ (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6248',
      'Dalam penugasan Penghitungan Kerugian Keuangan Negara (PKKN) bersama penyidik aparat penegak hukum, tim auditor investigatif BPKP memeriksa proyek pengadaan sistem aplikasi layanan publik senilai Rp2,4 miliar. Hasil cek fisik laboratorium TI dan wawancara saksi membuktikan bahwa aplikasi sudah 100% terbayar lunas lewat kontrak fiktif: tidak ada perangkat lunak operasional yang terpasang dan warga sama sekali tidak pernah bisa memakainya (gagal manfaat total). Pendekatan perhitungan kerugian negara paling tepat atas fakta tersebut adalah...',
      [
        'A. Menghitung hanya selisih pajak pertambahan nilai 11% saja karena sisanya dianggap telah beredar memutar ekonomi lokal penyedia perangkat lunak',
        'B. Menggunakan pendekatan Total Loss sebesar seluruh nilai pembayaran kontrak bersih yang telah keluar dari kas negara karena output 100% fiktif/nihil',
        'C. Menunggu hingga penyedia sukarela menyelesaikan pembuatan aplikasi lima tahun setelah masa penyidikan berakhir sebelum menghitung nilai kerugiannya',
        'D. Menggunakan nilai selisih antara penawaran pemenang tender dan nilai HPS awal yang dicantumkan pejabat pembuat komitmen pada dokumen lelang',
        'E. Menghapuskan tanggung jawab pembayaran kembali dari pihak rekanan dan memindahkannya sebagai beban tambahan anggaran operasional tim auditor BPKP'
      ],
      1,
      'Prinsip PKKN BPKP: Gunakan kerugian nyata & pasti (actual loss)! Jika pengadaan FIKTIF TOTAL atau hasil gagal fungsi/tidak termanfaatkan sama sekali = TOTAL LOSS sebesar pembayaran bersih keluar dari kas negara!',
      'Dalam penghitungan kerugian keuangan negara (PKKN), proyek yang pengadaannya fiktif total atau hasilnya sama sekali tidak dapat dimanfaatkan (total failure) dihitung menggunakan pendekatan Total Loss sebesar uang negara yang telah dibayarkan (dikurangi pajak yang sudah disetor bila sesuai metode netto hukum) (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6249',
      'Berbeda halnya dengan proyek pembangunan 1.000 meter jalan desa senilai kontrak Rp1,2 miliar yang telah selesai dicor beton dan benar-benar dilalui truk petani tiap hari, namun saat pengujian Core Drill oleh tim BPKP bersama ahli teknik sipil terbukti ketebalan rata-rata beton hanya 14 cm (seharusnya 20 cm sesuai kontrak) dan mutu K-175 di bawah spesifikasi K-250. Untuk menghindari penghitungan berlebihan di pengadilan, metode PKKN yang akurat adalah...',
      [
        'A. Menghitung Total Loss penuh Rp1,2 miliar meski jalan beton tetap dimanfaatkan warga desa setiap hari dengan kekuatan struktur parsial yang masih berdiri',
        'B. Menghitung nilai kekurangan volume maupun selisih mutu terpasang riil dibanding pembayaran berdasar uji ahli',
        'C. Membatalkan seluruh hasil pengujian Core Drill dan menggantinya dengan wawancara persepsi ketua RW terkait kenyamanan lalu lintas di jalan desa',
        'D. Menetapkan besaran kerugian negara persis sama dengan 100% nilai HPS awal pejabat pembuat komitmen tanpa mengukur tebal beton fisik di lapangan',
        'E. Mengurangi nilai temuan sebesar 50% secara acak sebagai bentuk kompromi damai antara kepala desa, kontraktor swasta, dan anggota tim pemeriksa'
      ],
      1,
      'Barang ada & masih bermanfaat, tapi KURANG VOLUME / KURANG MUTU -> Jangan pakai Total Loss! Hitung SELISIH KEKURANGAN VOLUME/SPESIFIKASI RIIL (Net/Partial Loss) berbasis opname & uji ahli teknis!',
      'Apabila barang/konstruksi nyata terbangun dan memberi manfaat namun mengalami kekurangan volume atau penurunan spesifikasi mutu, perhitungan kerugian keuangan negara dilakukan atas selisih nilai riil yang dibayar terhadap volume/mutu terpasang (partial loss), bukan total loss (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6250',
      'Dalam wawancara investigatif dengan pihak terperiksa pada kasus penyimpangan dana hibah daerah, tim auditor BPKP menghindari gaya interogasi intimidatif-koersif dan memilih model wawancara kognitif terstruktur berstandar global yang mencakup fase persiapan, membangun hubungan tanpa intimidasi, meminta narasi terbuka pihak terperiksa, konfrontasi bukti, hingga evaluasi. Kerangka akronim standar wawancara investigatif ini adalah...',
      [
        'A. PDCA (Plan–Do–Check–Act) yang biasanya dipakai dalam perbaikan mutu manufaktur pabrik industri skala besar',
        'B. Model PEACE (Planning-Preparation, Engage-Explain, Account, Closure, Evaluate) berasas praduga tak bersalah',
        'C. Metode SMART (Specific, Measurable, Achievable, Relevant, Time-bound) dalam penentuan target indikator kinerja utama instansi pemerintah pusat',
        'D. Model SWOT (Strengths, Weaknesses, Opportunities, Threats) dalam penyusunan rencana strategis pembangunan jangka menengah pemerintah kota',
        'E. Teknik FIFO (First-In First-Out) dalam pencatatan akuntansi penilaian arus biaya keluar barang persediaan di gudang farmasi pemerintah'
      ],
      1,
      'Wawancara Investigatif Etis Modern: PEACE (Preparation & Planning - Engage & Explain - Account/Clarify/Challenge - Closure - Evaluate)! Menolak paksaan fisik/intimidasi, fokus menggali inkonsistensi fakta!',
      'Model wawancara investigatif PEACE (Planning & Preparation, Engage & Explain, Account, Closure, Evaluate) menggantikan interogasi konfrontatif-koersif untuk menggali keterangan terbuka, mengujinya terhadap bukti objektif KKA, dan menjunjung asas praduga tak bersalah (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6251',
      'Seorang pejabat pengadaan tidak memanipulasi bukti kuitansi ataupun melakukan pengurangan volume gedung, melainkan memalsukan tanggal Berita Acara Serah Terima (BAST) yang seolah-olah pekerjaan selesai 100% pada 28 Desember agar seluruh dana termin akhir bisa dicairkan lunas sebelum tutup kas daerah, padahal realisasi pekerjaan di lapangan saat tanggal tersebut baru mencapai 75% dan baru rampung pertengahan Januari. Praktik kecurangan pencatatan waktu ini dikenal sebagai...',
      [
        'A. Backdating BAST fiktif (rekayasa pisah batas/cut-off akhir tahun untuk menghindari denda atau peluncuran pagu)',
        'B. Lapping Piutang Dagang jangka panjang yang hanya terjadi pada perusahaan pembiayaan swasta terbuka di bursa efek saham nasional',
        'C. Uji Petik Statistik Stratifikasi (Stratified Random Sampling) dalam menentukan sebaran sampel pemeriksaan di seluruh wilayah kerja kabupaten',
        'D. Rekonsiliasi Fiskal Komersial dalam penghitungan pajak penghasilan badan tahunan sebelum menyampaikan SPT tahunan perusahaan ke kantor pajak',
        'E. Penilaian Kembali Aset Tetap (Revaluasi Barang Milik Negara) sesuai standar akuntansi pemerintahan berbasis akrual mutakhir pemerintah pusat'
      ],
      0,
      'Backdating BAST 100% pada akhir Desember padahal fisik baru 75% = Kecurangan Cut-Off + Pembayaran Melampaui Prestasi Pekerjaan (melanggar UU 1/2004 pasal larangan bayar sebelum barang/jasa diterima)!',
      'Merekayasa tanggal Berita Acara Serah Terima (backdating BAST) menjadi selesai 100% sebelum akhir tahun anggaran padahal pekerjaan fisik baru 75% merupakan fraud pengakuan prestasi/cut-off yang melanggar prinsip pembayaran berbasis prestasi nyata UU 1/2004 (Opsi A).'
    ],

    /* --- 8. Keuangan Negara, PBJ Strategis, SAKIP & Keuangan Desa (7 soal) --- */
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6252',
      'Pada pelaksanaan tender pekerjaan konstruksi pembangunan puskesmas daerah dengan HPS sebesar Rp4.000.000.000, Penyedia X berhasil lolos evaluasi teknis dan ditetapkan menang dengan harga penawaran terkoreksi sebesar Rp3.000.000.000 (75% dari HPS). Saat melakukan reviu kelengkapan pra-kontrak, auditor menemukan PPK hanya mensyaratkan Jaminan Pelaksanaan sebesar 5% dari nilai kontrak (Rp150.000.000). Koreksi tepat berdasarkan Perpres 16/2018 jo. Perpres 12/2021 adalah...',
      [
        'A. Jumlah Rp150 juta sudah tepat tanpa kekurangan apa pun karena jaminan pelaksanaan selalu wajib dihitung 5% dari nilai penawaran pemenang terendah',
        'B. Keliru, karena penawaran di bawah 80% HPS (<80% HPS) wajib menyerahkan Jaminan Pelaksanaan sebesar 5% dari TOTAL HPS yaitu Rp200.000.000',
        'C. Keliru, karena penawaran di bawah 80% HPS wajib langsung digugurkan tanpa negosiasi maupun klarifikasi kewajaran harga penawaran oleh Pokja Pemilihan',
        'D. Penyedia X cukup menyerahkan Jaminan Penawaran sebesar 1% dari nilai kontrak (Rp30 juta) sebagai pengganti penuh jaminan pelaksanaan konstruksi',
        'E. Jaminan Pelaksanaan dinaikkan sepihak oleh bendahara pengeluaran menjadi 50% dari nilai kontrak agar penyedia takut memperlambat penyelesaian beton'
      ],
      1,
      'Jebakan klasik PBJ! Penawaran < 80% HPS (75% < 80%): Jika lulus evaluasi kewajaran harga, Jaminan Pelaksanaan = 5% dari TOTAL HPS (5% × 4 M = Rp200 juta), BUKAN 5% dari kontrak 3 M!',
      'Menurut Pasal 33 Peraturan Presiden Nomor 16 Tahun 2018 jo. 12/2021, apabila nilai penawaran pemenang berada di bawah 80% dari total HPS, besaran Jaminan Pelaksanaan ditetapkan sebesar 5% dari nilai total HPS (5% × Rp4 M = Rp200 juta), bukan dari nilai kontrak (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6253',
      'Dalam paket pengadaan jasa konsultansi penyusunan masterplan Smart City tingkat kabupaten dengan pagu HPS senilai Rp180.000.000, Pejabat Pembuat Komitmen meminta Pejabat Pengadaan memproses pemilihan penyedia memakai metode Pengadaan Langsung kepada satu konsultan kenalan universitas lokal dengan alasan nilainya masih di bawah batas Rp200.000.000. Evaluasi kritis auditor atas rencana pemilihan tersebut adalah...',
      [
        'A. Sah secara hukum karena seluruh metode Pengadaan Langsung untuk semua jenis pengadaan barang, konstruksi, dan konsultansi memiliki batas maksimal Rp200 juta',
        'B. Melanggar aturan karena batas Pengadaan Langsung untuk Jasa Konsultansi hanya paling banyak Rp100.000.000; pagu Rp180 juta wajib menggunakan metode Seleksi',
        'C. Sah sepanjang Pokja Pemilihan meminta surat pernyataan kesanggupan konsultan menanggung selisih biaya apabila ditemukan kelebihan harga pada pemeriksaan BPK',
        'D. Paket senilai Rp180 juta seharusnya menggunakan metode Penunjukan Langsung darurat atau Swakelola Tipe IV yang dikerjakan kelompok warga rukun tetangga',
        'E. PPK seharusnya menaikkan nilai HPS menjadi Rp210 juta terlebih dahulu agar metode pemilihan dapat turun kembali memakai skema Pengadaan Langsung cepat'
      ],
      1,
      'JANGAN TERKECOH BATAS PBJ! Barang / Konstruksi / Jasa Lainnya PL <= Rp200 juta; JASA KONSULTANSI PL <= Rp100 JUTA (> Rp100 juta wajib SELEKSI)!',
      'Sesuai Perpres Nomor 16 Tahun 2018 jo. Perpres Nomor 12 Tahun 2021, batas maksimal nilai paket Pengadaan Langsung Jasa Konsultansi adalah Rp100.000.000 (berbeda dengan Barang/Konstruksi/Jasa Lainnya sebesar Rp200.000.000). Paket Rp180 juta wajib memakai metode Seleksi (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6254',
      'Saat mengawasi kontrak pembangunan gedung arsip daerah bernilai awal Rp10.000.000.000, ditemukan adanya perbedaan kondisi tanah fondasi di lapangan sehingga kontraktor dan konsultan pengawas mengusulkan pekerjaan tambah-kurang (Contract Change Order / addendum). Berdasarkan Pasal 54 Perpres 16/2018 jo. Perpres 12/2021, batas maksimal penambahan nilai akhir kontrak yang diperbolehkan hukum dengan syarat ketersediaan anggaran adalah...',
      [
        'A. Maksimal 5% dari total nilai kontrak awal tanpa memedulikan ketersediaan sisa pagu dalam dokumen DIPA/DPA tahun berjalan',
        'B. Paling banyak 10% dari harga yang tercantum dalam kontrak awal (menjadi maksimal Rp11.000.000.000) sepanjang anggaran tersedia sah',
        'C. Maksimal 25% dari nilai kontrak awal apabila telah disetujui secara lisan oleh ketua komisi DPRD bidang infrastruktur tanpa revisi anggaran',
        'D. Tidak dibatasi persentasenya sama sekali selama perubahan kondisi struktur tanah gedung dilaporkan melalui pesan singkat kepada kepala daerah',
        'E. Maksimal 50% dari nilai HPS perkiraan awal sebelum penawaran harga terkoreksi ditetapkan oleh Kelompok Kerja Pemilihan barang/jasa'
      ],
      1,
      'Batas Addendum Tambah Nilai Kontrak (Pasal 54 Perpres 16/2018 jo 12/2021): MAKSIMAL +10% dari harga dalam kontrak awal + anggaran tersedia!',
      'Pasal 54 ayat (2) Perpres Nomor 16 Tahun 2018 menetapkan bahwa dalam hal perubahan kontrak mengakibatkan penambahan nilai kontrak, nilai akhir perubahan kontrak tidak boleh melebihi 10% dari harga yang tercantum dalam kontrak awal (dan harus tersedia anggaran) (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6255',
      'Kontrak penyediaan perangkat server SPBE senilai kontrak sebelum PPN sebesar Rp1.200.000.000 tidak dapat dimanfaatkan per bagian secara terpisah (harus berfungsi terintegrasi penuh). Penyedia terlambat menyerahkan sistem siap pakai selama 15 hari kalender dari batas akhir kontrak sebelum diberi kesempatan tambahan. Apabila PPK memilih pengenaan denda dari total nilai kontrak sesuai kontrak sebelum PPN, berapakah total denda keterlambatan tersebut?',
      [
        'A. Rp1.800.000',
        'B. Rp12.000.000',
        'C. Rp18.000.000',
        'D. Rp60.000.000',
        'E. Rp180.000.000'
      ],
      2,
      'Hitung cepat 5 detik: Denda = 1‰ (0,1%) × 1.200.000.000 = Rp1.200.000/hari! Dikalikan 15 hari = Rp18.000.000! (Ingat syarat: masih di bawah Jaminan Pelaksanaan 5% = 60 jt).',
      'Denda keterlambatan harian PBJ adalah 1‰ (0,001) dari nilai kontrak sebelum PPN (bila bagian pekerjaan tidak dapat dimanfaatkan terpisah): 0,001 × Rp1.200.000.000 = Rp1.200.000/hari × 15 hari = Rp18.000.000 (Opsi C).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6256',
      'Saat melakukan Evaluasi AKIP / SAKIP Pemerintah Kabupaten menurut Perpres Nomor 29 Tahun 2014 dan PermenPANRB tentang Evaluasi AKIP, tim evaluator BPKP melihat bahwa Dinas Ketahanan Pangan mendapatkan nilai serapan anggaran 99,2% di akhir tahun dan melampirkan ratusan foto rapat koordinasi, tetapi indikator kinerja utama berupa penurunan angka kerawanan pangan daerah tidak ada hubungannya dengan rincian anggaran sub-kegiatan (logic model putus). Nilai evaluasi utama yang paling tergerus dari temuan tersebut adalah...',
      [
        'A. Kelengkapan kop surat resmi instansi beserta kesesuaian ukuran kertas dokumen LKjIP saat dicetak dan dijilid untuk arsip sekretariat',
        'B. Kualitas perencanaan dan keselarasan kinerja (cascading IKU-program) agar belanja berdampak pada outcome',
        'C. Tingkat kecepatan pencairan uang persediaan (UP) bendahara pengeluaran dinas pada bulan Januari di awal tahun anggaran berjalan',
        'D. Jumlah aplikasi pengelolaan surat-menyurat eksternal yang dibeli oleh sekretariat dinas tanpa integrasi portal kearsipan nasional SRIKANDI',
        'E. Ketepatan jam hadir apel pagi pegawai non-ASN pada minggu pertama setiap awal bulan berjalan di halaman kantor bupati setempat'
      ],
      1,
      'Evaluasi AKIP/SAKIP Perpres 29/2014 bukan sekadar serapan 99% atau banyak kegiatan! Inti penilaiannya: logical framework / cascading keselarasan RPJMD–Renstra–IKU–Program–Anggaran hingga OUTCOME nyata bagi masyarakat!',
      'Evaluasi SAKIP menekankan akuntabilitas kinerja berbasis hasil (outcome): setiap rupiah anggaran program/kegiatan harus tertaut logis (cascading) ke sasaran strategis dan Indikator Kinerja Utama (IKU), sehingga serapan 99% tanpa korelasi hasil tetap menjadi temuan lemah SAKIP (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6257',
      'Dalam mengawal tata kelola Keuangan Desa bersama Inspektorat Daerah sesuai Permendagri 20/2018, BPKP mengembangkan sistem Siskeudes untuk tata usaha desa sekaligus Siswaskeudes bagi APIP. Saat menjalankan analisis berbasis komputer di Siswaskeudes pada ratusan desa, temuan paling lazim menjadi sinyal bahaya (red flag) awal adanya penyimpangan fiskal oleh bendahara/kepala desa adalah...',
      [
        'A. Pelaksanaan musyawarah desa secara terbuka dengan partisipasi tokoh warga untuk memvalidasi daftar keluarga penerima manfaat BLT Dana Desa miskin ekstrem',
        'B. Pajak PPh/PPN belanja desa dipotong dari transaksi rekanan namun mengendap tidak disetor ke kas negara',
        'C. Pencairan dana tahap pembangunan saluran irigasi tani yang dilaksanakan secara padat karya tunai menggunakan tenaga kerja warga kampung setempat',
        'D. Penyampaian laporan realisasi pelaksanaan APBDes semester pertama kepada bupati melalui camat secara tepat waktu disertai bukti dokumentasi kegiatan lengkap',
        'E. Pembukaan rekening kas desa resmi di bank umum daerah atas nama Pemerintah Desa dengan mekanisme penandatanganan ganda (maker-checker) keuangan desa'
      ],
      1,
      'Red flag Siswaskeudes klasik di Keuangan Desa: Bendahara Desa memotong pajak belanja barang/jasa (PPN/PPh) dari penyedia TAPI uang pajak ditahan di kas pribadi/tidak disetor ke Kas Negara, serta SPJ fiktif/tumpang tindih!',
      'Salah satu parameter risiko kunci dalam Siswaskeudes BPKP-Inspektorat adalah pajak yang dipungut/dipotong atas belanja APBDes namun tidak atau terlambat disetorkan ke kas negara oleh kaur keuangan/bendahara desa, selain penyimpangan harga/volume belanja barang fisik desa (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6258',
      'Menurut Pasal 30 hingga Pasal 32 UU Nomor 17 Tahun 2003 dan UU Nomor 1 Tahun 2004 tentang Perbendaharaan Negara, pertanggungjawaban pelaksanaan APBN/APBD melalui Laporan Keuangan Pemerintah wajib disampaikan kepada DPR/DPRD setelah diperiksa oleh BPK RI. Berikut merupakan komponen lengkap Laporan Keuangan Pemerintah berbasis akrual (PP 71/2010), KECUALI...',
      [
        'A. Laporan Realisasi Anggaran (LRA), Laporan Perubahan Saldo Anggaran Lebih (LP-SAL), dan Neraca',
        'B. Laporan Operasional (LO), Laporan Arus Kas (LAK), Laporan Perubahan Ekuitas (LPE), dan Catatan atas Laporan Keuangan (CaLK)',
        'C. Daftar Gaji Pribadi Seluruh Keluarga Rekanan Kontraktor Swasta Selama Sepuluh Tahun Sebelum Mengikuti Lelang Daerah',
        'D. Catatan atas Laporan Keuangan (CaLK) yang menyajikan penjelasan naratif dan rincian angka tiap pos laporan pokok',
        'E. Laporan Arus Kas yang menyajikan informasi historis mengenai perubahan kas serta setara kas pemerintah dalam satu periode pelaporan'
      ],
      2,
      'Hafal 7 Komponen Laporan Keuangan Pemerintah Akrual (PP 71/2010): LRA · LP-SAL · Neraca · LO · LAK · LPE · CaLK! Daftar gaji keluarga vendor swasta jelas BUKAN laporan keuangan pemerintah.',
      'Sesuai PP Nomor 71 Tahun 2010 tentang SAP Berbasis Akrual, tujuh komponen laporan keuangan pemerintah meliputi LRA, LP-SAL, Neraca, LO, LAK, LPE, dan CaLK. Daftar gaji pribadi keluarga penyedia swasta tidak termasuk laporan keuangan pemerintah (Opsi C).'
    ],

    /* --- 9. SJT Dilema Wawancara Kompetensi BPKP (4 soal) --- */
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6259',
      'Dalam sesi wawancara kompetensi SKB BPKP, asesor menanyakan: "Anda baru lulus dan belum pernah bekerja sebagai auditor resmi, mengapa Anda yakin sanggup ditempatkan di Perwakilan BPKP provinsi luar pulau serta menghadapi auditi pejabat daerah yang jauh lebih senior atau berupaya mengintervensi temuan?" Jawaban paling meyakinkan dan selaras metode STAR adalah...',
      [
        'A. "Karena penghasilan BPKP sangat besar, saya siap berangkat ke luar kota asal hanya untuk dua tahun awal sebelum mengajukan pindah kembali ke kampung halaman"',
        'B. Beri contoh nyata pengalaman mengatasi tekanan (STAR), nyatakan siap tugas nasional, dan jaga objektivitas',
        'C. "Saya orang yang keras kepala sehingga pasti berani langsung membentak pejabat daerah senior mana pun di depan rapat paripurna jika mereka mencoba memengaruhi saya"',
        'D. "Saya belum pernah menghadapi tekanan sama sekali seumur hidup, namun saya yakin semua pejabat daerah otomatis patuh terhadap surat tugas auditor BPKP dari pusat"',
        'E. "Jika pejabat daerah jauh lebih senior mengajak kompromi secara halus, saya akan menyetujuinya dulu sementara supaya proses pengambilan dokumen kantor tidak dihambat"'
      ],
      1,
      'Wawancara BPKP mencari 3 bukti sekaligus: Kesiapan mobilitas nasional ikhlas, ketangguhan berdasar PENGALAMAN NYATA (STAR konkret, bukan janji kosong!), dan integritas tegas-santun berbasis KKA!',
      'Asesor kompetensi BPKP menilai kesesuaian riil melalui perilaku masa lalu (past behavior predicts future performance) memakai metode STAR yang konkret, disertai komitmen ikhlas penempatan seluruh Indonesia dan ketegasan independen tanpa bersikap arogan (Opsi B).'
    ],
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6260',
      'Saat simulasi penugasan lapangan, seorang anggota tim Audit Ahli Pertama menemukan bukti awal kelebihan pembayaran tunjangan transportasi sebesar Rp420 juta, tetapi batas waktu penyampaian Catatan Hasil Pengawasan (NHP) tinggal dua jam sementara Kepala Subbagian Keuangan auditi memohon agar penandatanganan NHP ditunda dua minggu lagi di luar jadwal surat tugas tanpa menyerahkan bukti tandingan sah. Tindakan paling profesional dalam tim adalah...',
      [
        'A. Mengabulkan penundaan dua minggu secara lisan tanpa memberi tahu Ketua Tim agar pihak subbagian keuangan tidak merasa tertekan secara psikologis',
        'B. Tetap menuliskan temuan awal berdasar bukti KKA sah dalam NHP sesuai tenggat, melapor ke Ketua Tim, dan membuka klarifikasi resmi pada Exit Meeting',
        'C. Mengurangi nilai kelebihan pembayaran menjadi Rp20 juta saja sebagai bukti keringanan hati agar kepala dinas bersedia segera menandatangani berkas',
        'D. Mengambil paksa komputer jinjing pribadi milik kepala subbagian keuangan tanpa surat izin penggeledahan hukum untuk disita di kantor perwakilan',
        'E. Menghapus sementara paragraf temuan Rp420 juta dari NHP lalu baru menanyakannya secara informal sebulan setelah seluruh tim audit kembali ke ibu kota'
      ],
      1,
      'Pola SJT Auditor BPKP: Jangan serampangan putus sendiri / ubah angka! Catat fakta KKA objektif sesuai deadline NHP + konsultasi Ketua Tim + beri hak tanggapan resmi auditi saat Exit Meeting!',
      'Dalam disiplin tim audit BPKP, temuan yang telah terdukung bukti kompeten di KKA wajib dituangkan sesuai tenggat penugasan di bawah supervisi Ketua Tim, sambil tetap menjamin hak jawab dan penyampaian bukti tandingan sah oleh auditi pada forum pembahasan akhir (Exit Meeting) (Opsi B).'
    ],
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6261',
      'Dalam wawancara BPKP untuk kandidat berlatar pendidikan Teknik Sipil/TI/Akuntansi, penguji bertanya: "Bagaimana Anda memastikan tidak bertindak seolah-olah Anda mengetahui segalanya di hadapan kepala proyek dinas ketika melakukan reviu atau audit perdana?" Jawaban paling mencerminkan nilai Profesionalisme dan PIONIR BPKP adalah...',
      [
        'A. "Saya akan selalu diam mendengarkan dan langsung memercayai penuh setiap penjelasan teknis kepala proyek karena beliau jauh lebih berpengalaman di daerah"',
        'B. "Saya memadukan kerendahan hati mendengar proses bisnis auditi dengan skeptisisme profesional: mengonfirmasi klaim lewat regulasi, KKA, dan ahli tim"',
        'C. "Saya akan segera mencari kesalahan ejaan sekecil apa pun dalam kontrak untuk menunjukkan bahwa kedudukan tim auditor lebih tinggi dari pejabat dinas"',
        'D. "Saya tidak perlu mewawancarai kepala proyek sama sekali karena seluruh kesimpulan audit cukup ditentukan secara sepihak dari data aplikasi di kantor pusat"',
        'E. "Saya akan meminta bantuan pejabat dinas terkait menuliskan langsung draf kesimpulan temuan agar tidak terjadi salah istilah teknis konstruksi maupun sistem TI"'
      ],
      1,
      'Sikap Auditor Modern: Skeptisisme Profesional + Kolaboratif Empatik! Mendengar aktif penjelasan auditi tanpa mengalah pada klaim tak berbukti — tetap uji silang dokumen/fisik/ahli sesuai SAIPI.',
      'Auditor Ahli Pertama yang baik menjaga keseimbangan antara sikap hormat-komunikatif (tidak arogan menggurui) dan skeptisisme profesional (menguji setiap penjelasan terhadap bukti fisik, dokumen regulasi, dan supervisi Pengendali Teknis) (Opsi B).'
    ],
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6262',
      'Sebagai Auditor Ahli Pertama, Anda berbeda pendapat teknis dengan Ketua Tim mengenai penafsiran pasal tarif pajak daerah dalam kontrak konstruksi: menurut bukti aturan terbaru yang Anda baca, terdapat kekurangan setor pajak Rp85 juta, namun Ketua Tim menduga aturan itu belum berlaku. Langkah berjenjang yang paling tepat menjaga akurasi temuan sekaligus harmoni kerja tim adalah...',
      [
        'A. Langsung mengirim surel resmi ke Inspektorat Jenderal Kementerian dan BPK RI untuk mengadukan ketidakmampuan Ketua Tim memahami tarif pajak daerah',
        'B. Menyiapkan ringkasan salinan naskah regulasi mutakhir beserta hitungan di KKA, lalu berdiskusi profesional bersama Ketua Tim dan Pengendali Teknis',
        'C. Membuang hitungan kekurangan setor pajak Rp85 juta tersebut ke tempat sampah karena keputusan lisan awal Ketua Tim pantang didiskusikan ulang lagi',
        'D. Mengubah langsung kesimpulan LHA di folder bersama tanpa memberi tahu Ketua Tim agar angka kekurangan setor pajak otomatis masuk saat dicetak',
        'E. Menghubungi secara pribadi kontraktor pelaksana proyek agar segera menyetor uang Rp85 juta diam-diam ke rekening bank tim audit sebelum rapat tim'
      ],
      1,
      'Etika Reviu Berjenjang Tim Audit (Anggota -> Ketua Tim -> Dalnis -> Dalmut): bawa BUKTI REGULASI OTENTIK dan KKA, lalu diskusikan profesional bersama Ketua Tim & Dalnis!',
      'Perbedaan interpretasi teknis di dalam tim audit diselesaikan secara konstruktif berbasis bukti regulasi sah melalui diskusi berjenjang dengan Ketua Tim hingga Pengendali Teknis (Dalnis), bukan saling melangkahi atau menekan diam temuan (Opsi B).'
    ],

    /* --- 10. Psikotes & Ketelitian Kerja Auditor BPKP (3 soal) --- */
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6263',
      'Dalam asesmen psikotes SKB Tambahan BPKP berupa tes ketelitian/konsentrasi koran (Kraepelin atau Pauli) serta tes inventori gaya kerja (seperti EPPS/PAPI Kostick), pola profil kerja yang paling menggambarkan kesesuaian (job-person fit) untuk posisi Auditor Ahli Pertama BPKP adalah...',
      [
        'A. Mengebut ekstrem pada menit awal sehingga grafik cepat jatuh anjlok drastis ke nol di akhir dan memilih pernyataan anti-aturan demi kesan kreatif',
        'B. Ritme kerja stabil-konsisten berakurasi tinggi disertai profil konsisten analitis, teliti, dan kolaboratif',
        'C. Mengosongkan separuh lajur angka Kraepelin guna membuktikan sikap berhati-hati ekstrem serta selalu menghindari seluruh pekerjaan yang melibatkan interaksi tim',
        'D. Memilih secara acak pasangan pernyataan pada EPPS agar seluruh grafik skala kepribadian tampak mendatar di titik terendah tanpa preferensi kerja apa pun',
        'E. Menunjukkan preferensi sangat tinggi dalam mengabaikan SOP dan mendominasi anggota tim lain tanpa mempertimbangkan bukti faktual di lapangan'
      ],
      1,
      'Psikotes BPKP (Kraepelin/Pauli + EPPS/PAPI): Auditor butuh DAYA TAHAN STABIL (minim salah, grafik konsisten/naik), plus kepribadian konsisten pada ketelitian, analisis fakta, tanggung jawab, dan kolaborasi tim!',
      'Tugas auditor lapangan menuntut ketahanan konsentrasi menguji ribuan baris transaksi tanpa banyak galat (akurasi + stabilitas ritme Kraepelin/Pauli) serta konsistensi profil keteraturan, analisis, integritas, dan kolaborasi tim (Opsi B).'
    ],
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6264',
      'Pada uji SJT ketelitian pengawasan BPKP, Anda ditugaskan memverifikasi daftar 600 transaksi bantuan sosial sebelum rapat evaluasi sore ini, namun pada menit ke-40 rekan setim mendadak meminta Anda membantunya mengetik surat pengantar umum ruangan karena ia kewalahan menyusun kata. Keputusan prioritas dan manajemen kerja paling tepat adalah...',
      [
        'A. Menghentikan verifikasi 600 transaksi bansos lalu mengambil alih penuh penyusunan seluruh surat pengantar ruangan sampai sore hari demi keakraban tim',
        'B. Menolak berbicara dengan rekan tersebut sepanjang minggu serta melaporkannya kepada Kepala Bagian Umum atas ketidakcakapannya menyusun naskah surat',
        'C. Menyampaikan batas tenggat sore, menuntaskan verifikasi KKA bansos cermat, baru membantu templat surat singkat',
        'D. Memverifikasi secara acak sepuluh baris teratas saja dari 600 transaksi bansos kemudian menyimpulkan 590 baris sisanya sah tanpa memeriksa satu per satu',
        'E. Mengirimkan berkas 600 transaksi bansos mentah ke grup aplikasi percakapan publik mahasiswa magang untuk meminta bantuan pemeriksaan angka cepat bersama'
      ],
      2,
      'Prioritas Tugas Kritis Auditor + Empati Terukur: Amankan akurasi tugas audit utama (tenggat rapat sore & rahasia data bansos!), komunikasikan sopan, baru bantu rekan dengan solusi cepat (template) setelah aman.',
      'Auditor Ahli Pertama harus menjaga mutu dan tenggat kertas kerja audit berisiko tinggi (tanpa menyerahkan data sensitif ke luar atau memangkas pengujian), sembari berkomunikasi suportif memberi template atau bantuan setelah tugas prioritas tuntas (Opsi C).'
    ],
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6265',
      'Seorang kandidat mengikuti tes kepribadian kerja BPKP dan khawatir pernyataan kesukaan kerja teliti di awal tes tidak cocok dengan pertanyaan kolaborasi tim di nomor akhir, sehingga ia berniat memilih jawaban berbeda-beda agar terlihat serba bisa di semua dimensi. Risiko psikometrik utama dari strategi mengarang jawaban tidak konsisten tersebut adalah...',
      [
        'A. Sistem skoring otomatis langsung meluluskannya ke tahap wawancara akhir karena dianggap memiliki kepribadian paling fleksibel di atas rata-rata peserta',
        'B. Skala konsistensi internal (consistency score) pada instrumen seperti EPPS/PAPI akan terbaca rendah sehingga profil dinilai kurang reliabel/manipulatif',
        'C. Asesor psikolog BPKP akan langsung memberi bonus poin plus sepuluh persen pada nilai SKB CAT Badan Kepegawaian Negara karena kecerdasan menyamarkan profil',
        'D. Tes kepribadian tidak pernah memiliki pertanyaan ulangan sehingga peserta bebas mengubah pilihan sikapnya pada setiap nomor tanpa akibat apa pun',
        'E. Lembar jawaban otomatis terklasifikasi sebagai kandidat terbaik untuk posisi Pengendali Mutu utama tanpa memerlukan verifikasi wawancara kompetensi'
      ],
      1,
      'Wajib tahu soal EPPS/PAPI: Instrumen punya pasangan item pengulang untuk mengukur CONSISTENCY SCORE! Menjawab plin-plan demi "kelihatan sempurna" justru menjatuhkan skor konsistensi (terdeteksi faking/unreliable)!',
      'Tes kepribadian seperti EPPS memiliki skala konsistensi yang membandingkan jawaban atas pasangan pernyataan sejenis di berbagai nomor. Bersikap jujur secara konsisten pada karakter teliti, analitis, dan kolaboratif jauh lebih efektif ketimbang merekayasa jawaban (Opsi B).'
    ],

    /* --- 11. Tambahan Pemutakhiran PBJ Perpres 46/2025, MUS/TABK Benford, SCM Konstruksi, BLUD & Psikotes/Wawancara BPKP Lanjutan (15 soal: V6266–V6280) --- */
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6266',
      'Perubahan kedua tata kelola pengadaan pemerintah melalui Peraturan Presiden Nomor 46 Tahun 2025 atas Perpres 16/2018 menandai pergeseran mendasar cara kerja PPK dan audit pengadaan oleh APIP/BPKP. Pergeseran fokus strategis paling utama pada regulasi terbaru tersebut adalah...',
      [
        'A. Mewajibkan seluruh instansi kembali memakai dokumen lelang kertas tanpa Katalog Elektronik agar penyedia daerah kecil tidak terganggu sistem daring',
        'B. Fokus hasil (outcomes/value for money), percepatan e-Purchasing, penguatan PPK, dan data real-time',
        'C. Membubarkan seluruh peran Kuasa Pengguna Anggaran beserta Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah dari pengawasan kontrak multi-tahun',
        'D. Menghapuskan syarat kewajaran penyusunan Harga Perkiraan Sendiri agar seluruh paket bernilai miliaran rupiah dapat ditunjuk langsung secara lisan',
        'E. Menjadikan keterlambatan penyerahan hasil pekerjaan di atas lima puluh hari kalender bebas dari sanksi denda harian maupun pencairan jaminan bank'
      ],
      1,
      'Perpres No. 46 Tahun 2025 (30 April 2025): Fokus OUTCOMES / Value for Money, percepatan E-Purchasing, penegasan kompetensi PPK sesuai tipologi paket, diskresi pengadaan, & integrasi data real-time!',
      'Perpres Nomor 46 Tahun 2025 memperkuat orientasi hasil (outcomes) dan tiga pilar percepatan, akuntabilitas, serta pemanfaatan data real-time, di samping mempertegas kompetensi PPK sesuai tipologi pengadaan dan optimalisasi e-Purchasing (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6267',
      'Sebuah kementerian pengampu proyek strategis pangan mendapati kontrak pengadaan bahan baku darurat di pasar internasional mengalami kelangkaan mendadak yang belum diatur secara rinci dalam petunjuk teknis pengadaan lama. Merujuk pembaruan kewenangan dalam Perpres Nomor 46 Tahun 2025, instrumen hukum pengadaan yang diperkenalkan untuk mengatasi kekosongan regulasi dan mencegah stagnasi pemerintahan adalah...',
      [
        'A. Menghapus kewajiban pencatatan transaksi dari sistem keuangan negara agar tidak pernah terdeteksi saat audit ketaatan maupun pemeriksaan BPK',
        'B. Kewenangan Diskresi Pengadaan untuk atasi kekosongan hukum atau stagnasi secara akuntabel tanpa konflik',
        'C. Pengalihan seluruh kewenangan penetapan pemenang pengadaan kepada staf administrasi tata usaha yang belum memiliki sertifikat kompetensi PBJ',
        'D. Penetapan harga penawaran secara rahasia pada malam sebelum pembayaran tanpa dokumen spesifikasi kebutuhan maupun dasar survei pasar yang sah',
        'E. Penghentian penuh belanja modal bantuan alat produksi selama dua tahun anggaran hingga terbit undang-undang pengganti kontrak internasional baru'
      ],
      1,
      'Salah satu poin penting Perpres 46/2025: mengatur DISKRESI PENGADAAN secara akuntabel bagi pejabat berwenang untuk atasi kekosongan aturan/stagnasi layanan publik dengan tetap bebas benturan kepentingan.',
      'Perpres 46 Tahun 2025 mengatur secara eksplisit kewenangan diskresi pengadaan guna mengatasi kekosongan hukum serta mencegah stagnasi penyelenggaraan layanan publik, dengan tetap menjunjung akuntabilitas dan prinsip pengadaan sehat (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6268',
      'Saat melakukan reviu dokumen jaminan pelaksanaan kontrak konstruksi strategis di sebuah kementerian, auditor BPKP menguji klausul pencairan jaminan bank yang diajukan pemenang tender. Sesuai prinsip akuntabilitas jaminan kontrak yang dipertegas hingga Perpres Nomor 46 Tahun 2025, syarat utama keabsahan instrumen jaminan bank tersebut agar kas negara terlindungi jika penyedia wanprestasi adalah...',
      [
        'A. Bersifat conditional sehingga bank penerbit baru mencairkan jaminan setelah seluruh direksi kontraktor menandatangani surat persetujuan tertulis bersama',
        'B. Bersifat unconditional (tanpa syarat / mudah dicairkan) selambat-lambatnya dalam waktu yang ditetapkan segera setelah klaim sah diajukan oleh PPK',
        'C. Diterbitkan secara lisan oleh koperasi simpan pinjam internal pegawai dinas tanpa melalui lembaga perbankan maupun asuransi berizin otoritas keuangan',
        'D. Masa berlaku jaminan pelaksanaan diizinkan berakhir dua bulan sebelum proyek selesai agar biaya administrasi perbankan kontraktor lebih hemat',
        'E. Nilai nominal jaminan boleh digantikan dengan penyerahan ijazah asli tenaga ahli atau bukti kepemilikan kendaraan bermotor pribadi milik pelaksana'
      ],
      1,
      'Jaminan PBJ wajib UNCONDITIONAL (tidak bersyarat & mudah dicairkan PPK saat wanprestasi tanpa perlu tunggu persetujuan penyedia nakal) dan diterbitkan bank/penjamin resmi!',
      'Agar negara tidak dirugikan saat pemutusan kontrak akibat wanprestasi, jaminan pengadaan wajib bersifat unconditional (tanpa syarat, tidak membutuhkan persetujuan pihak terjamin untuk dicairkan oleh PPK sesuai ketentuan berlaku) (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6269',
      'Saat melakukan pengawasan penyaluran Dana Alokasi Khusus (DAK) Fisik bidang irigasi pada suatu pemerintah kabupaten, Auditor BPKP menemukan saldo kas DAK mengendap di kas daerah namun laporan realisasi fisik belum diinput sehingga penyaluran tahap berikutnya terancam batal dari kas negara (RKUN). Dokumen dan sistem pemantauan resmi yang diaudit untuk membuktikan keterpenuhan syarat salur DAK Fisik adalah...',
      [
        'A. Unggahan foto kegiatan kerja bakti mingguan warga pada akun media sosial camat setempat tanpa kontrak maupun foto titik koordinat proyek',
        'B. Kesesuaian kontrak, capaian fisik, dan pelaporan syarat salur antar-tahap tepat waktu lewat OM-SPAN',
        'C. Catatan pinjaman tunai sementara kepala desa yang digunakan untuk membayar honorarium operator komputer tingkat kecamatan tanpa bukti SP2D',
        'D. Daftar nama calon tenaga honorer dinas pertanian yang dijanjikan akan diangkat menjadi pegawai kontrak apabila saluran irigasi berhasil dibangun',
        'E. Nota kesepahaman antara kontraktor pelaksana dan koperasi karyawan dinas mengenai pembagian sisa material batu kali setelah proyek selesai nanti'
      ],
      1,
      'Pengawasan Dana Transfer DAK Fisik BPKP: cek kontrak pra-batas salur + kesesuaian output fisik & pelaporan realisasi di aplikasi OM-SPAN Kemenkeu tepat waktu agar kas daerah tak hangus salur!',
      'Pengawasan BPKP atas penyaluran DAK Fisik memeriksa ketepatan pendaftaran kontrak, progres fisik riil, serta validitas unggahan syarat penyaluran secara tepat waktu pada sistem OM-SPAN Kementerian Keuangan guna mencegah kegagalan salur dana transfer (Opsi B).'
    ],
    [
      'Keuangan Negara, PBJ, SAKIP & Desa', 'aud62-keuangan-pbj-desa', 'SKB-AUD-V6270',
      'Pada penugasan evaluasi tata kelola Badan Layanan Umum Daerah (BLUD) RSUD kabupaten, Direktur RSUD membelanjakan langsung seluruh pendapatan klaim layanan pasien untuk pengadaan alat medis baru bernilai Rp3 miliar di tengah tahun tanpa menyusun Rencana Bisnis dan Anggaran (RBA) serta melampaui ambang fleksibilitas anggaran yang ditetapkan Kepala Daerah. Prinsip pengelolaan fleksibel BLUD yang tepat ditegakkan auditor adalah...',
      [
        'A. BLUD bebas membelanjakan seluruh pendapatan fungsional tanpa menyusun RBA maupun melapor dalam laporan keuangan konsolidasi APBD pemerintah daerah',
        'B. Fleksibilitas belanja BLUD tetap terikat batas RBA (Rencana Bisnis dan Anggaran), ambang perubahan sah, tarif layanan resmi, serta konsolidasi SAP',
        'C. Seluruh pendapatan klaim pasien rumah sakit daerah wajib terlebih dahulu menjadi kas pribadi direktur sebelum dicatat bendahara pengeluaran APBD',
        'D. Pengadaan alat medis pada RSUD berstatus BLUD sama sekali tidak diperbolehkan memakai sistem katalog elektronik maupun standar pengadaan yang sehat',
        'E. Pendapatan fungsional BLUD dilarang diaudit oleh Inspektorat maupun BPKP karena status pengelolaannya bersifat swasta penuh terpisah dari negara'
      ],
      1,
      'BLUD itu fleksibel tapi TIDAK BEBAS TANPA ATURAN! Pengelolaan kas langsung BLUD wajib berpedoman pada RBA, ambang fleksibilitas dalam RKA/DPA, tarif sah Kepala Daerah, dan tetap diaudit BPKP/APIP/BPK!',
      'Berdasarkan PP 23/2005 jo. Permendagri 79/2018 tentang BLUD, fleksibilitas penggunaan pendapatan secara langsung tetap harus dibingkai dalam RBA, ambang batas yang disetujui dalam APBD, serta tetap diaudit sebagai kekayaan daerah (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6271',
      'Tim auditor BPKP menggunakan metode Monetary Unit Sampling (MUS) untuk menguji akun Belanja Persediaan bernilai total Rp20.000.000.000 dengan interval sampling (J) ditetapkan sebesar Rp400.000.000. Salah satu sampel faktur bernilai buku Rp100.000.000 ditemukan ternyata nilai riilnya hanya Rp75.000.000 (kelebihan catat Rp25.000.000). Berapakah nilai proyeksi salah saji (projected misstatement) dari sampel tersebut untuk populasi?',
      [
        'A. Rp25.000.000 saja karena cukup menggunakan nominal selisih faktur tunggal tanpa mengalikan faktor interval sampling populasi rupiah',
        'B. Rp100.000.000, yang diperoleh dari rasio tainting 25% (25 jt ÷ 100 jt) dikalikan interval sampling Rp400.000.000',
        'C. Rp400.000.000 penuh karena setiap faktur yang memiliki kesalahan di bawah nilai interval otomatis dianggap salah saji sebesar 100% nilai interval',
        'D. Rp5.000.000.000 karena rasio kesalahan 25% langsung dikalikan dengan total saldo nilai populasi persediaan Rp20 miliar tanpa memakai interval',
        'E. Rp75.000.000 yaitu nilai buku fisik bersih faktur barang setelah dikurangi selisih kelebihan pencatatan pembelian barang persediaan tersebut'
      ],
      1,
      'Rumus Monetary Unit Sampling (MUS) untuk nilai buku < Interval: Tainting % = Salah Saji / Nilai Buku = 25jt / 100jt = 25%. Proyeksi Salah Saji = Tainting % × Interval = 25% × 400 jt = Rp100.000.000!',
      'Pada Monetary Unit Sampling (MUS), jika nilai buku item sampel (< interval Rp400 juta), dihitung Tainting Percentage = Rp25 juta ÷ Rp100 juta = 25%, lalu diproyeksikan menjadi 25% × Interval (Rp400 juta) = Rp100.000.000 (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6272',
      'Dalam pengawasan proyek konstruksi jalan provinsi oleh tim teknis BPKP, progres fisik di lapangan pada minggu ke-16 ternyata baru mencapai 32% sementara rencana jadwal Kurva-S telah menuntut 48% (terlambat deviasi -16%, melewati batas kritis >10%). Sesuai aturan penanganan kontrak kritis pekerjaan konstruksi, langkah berjenjang wajib yang harus dipastikan auditor telah dijalankan PPK sebelum pemutusan kontrak adalah...',
      [
        'A. Langsung membatalkan kontrak di hari itu juga secara lisan di grup pesan singkat tanpa menerbitkan surat peringatan maupun rapat pembuktian',
        'B. Menggelar Show Cause Meeting (SCM) berjenjang dengan target uji coba pemulihan fisik terukur sebelum memberi Surat Peringatan hingga pemutusan sah',
        'C. Mengubah kurva rencana di atas kertas menjadi 30% agar deviasi proyek tampak seolah positif +2% dan bebas dari evaluasi keterlambatan oleh auditor',
        'D. Membayar lunas termin ke-4 terlebih dahulu kepada penyedia agar kontraktor memiliki modal tambahan untuk menyewa alat berat pengaspalan jalan',
        'E. Menurunkan standar ketebalan aspal dari kontrak awal tanpa adendum resmi agar target persentase panjang jalan cepat menyentuh angka rencana 48%'
      ],
      1,
      'Kontrak Kritis Konstruksi: Terlambat melewati deviasi kritis -> PPK wajib menggelar Show Cause Meeting (SCM I/II/III) + uji coba percepatan terukur (test case) + Surat Peringatan tertulis sebelum pemutusan!',
      'Ketika deviasi progres fisik kontrak konstruksi melewati batas kritis, PPK wajib memberikan surat peringatan serta menggelar Show Cause Meeting (SCM) bertahap dengan target pemulihan terukur (test case) sebagai bagian dokumentasi wajib sebelum pemutusan kontrak (Opsi B).'
    ],
    [
      'Metodologi Pengawasan, KKA & Bukti', 'aud62-metodologi-kka', 'SKB-AUD-V6273',
      'Sebelum menguji saldo nilai rupiah secara mendalam, Auditor Ahli Pertama menguji kepatuhan pengendalian otorisasi tanda tangan persetujuan pengadaan barang (atribut "ada/tidak ada penyimpangan") menggunakan metode statistik terhadap ribuan dokumen. Apabila dalam uji sampel ditemukan tingkat deviasi aktual + toleransi kesalahan melebihi Tolerable Deviation Rate maksimal yang ditetapkan tim, simpulan tepat auditor adalah...',
      [
        'A. Mengabaikan hasil sampel pengendalian tersebut lalu langsung menyatakan Sistem Pengendalian Intern sangat efektif tanpa tambahan pengujian substantif',
        'B. Menilai kendali tidak andal (naikkan Control Risk) dan menurunkan Detection Risk lewat uji substantif lebih luas',
        'C. Membuang sampel dokumen yang tidak memiliki tanda tangan otorisasi lalu menggantinya dengan berkas lain yang lengkap supaya tingkat deviasi menjadi 0%',
        'D. Menghapus prosedur pengujian substantif sama sekali dan menghentikan pemeriksaan seluruh akun belanja barang hingga tiga tahun anggaran berikutnya',
        'E. Menjatuhkan sanksi pidana langsung kepada seluruh pegawai tata usaha yang bertugas mengarsipkan bundel dokumen persetujuan belanja dinas tersebut'
      ],
      1,
      'Attribute Sampling (Uji Pengendalian): Deviasi melebihi Tolerable Rate -> Kontrol TIDAK DAPAT DIANDALKAN -> Naikkan Control Risk (CR), lalu turunkan Detection Risk (DR) via tambahan uji substantif!',
      'Dalam Attribute Sampling untuk pengujian pengendalian (test of controls), tingkat penyimpangan yang melampaui batas toleransi membuktikan kendali tidak berjalan andal sehingga auditor harus menaikkan penilaian Control Risk dan memperketat uji substantif (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6274',
      'Saat menerapkan Teknik Audit Berbantuan Komputer (TABK/CAATs) atas 18.000 baris transaksi belanja pemeliharaan dan kuitansi rapat bernilai bervariasi, auditor menggunakan analisis distribusi digit pertama Benford\'s Law. Hasil grafik menunjukkan anomali lonjakan tajam pada angka digit depan "5" dan "8" (masing-masing di atas 22%) sementara angka digit depan "1" hanya muncul 8%. Indikasi red flag investigatif yang paling kuat ditunjukkan oleh pola anomali Benford tersebut adalah...',
      [
        'A. Data transaksi murni mengikuti distribusi alamiah pertumbuhan eksponensial tanpa campur tangan manipulasi angka manusia sama sekali di dalam pembukuan',
        'B. Dugaan kuat manipulasi angka kuitansi buatan manusia (seperti pecah kuitansi di bawah batas Rp10 juta)',
        'C. Aplikasi sistem keuangan pemerintah mengalami pembulatan wajar ke bawah terhadap seluruh tarif pajak penghasilan PPh Pasal 22 dari bendahara',
        'D. Seluruh vendor penyedia barang secara jujur memotong harga jualnya menjadi tepat separuh di bawah Harga Perkiraan Sendiri yang ditetapkan dinas',
        'E. Anggaran pendapatan dan belanja daerah berhasil dihemat secara alami berkat diterapkannya sistem katalog elektronik oleh pejabat pengadaan dinas'
      ],
      1,
      'Benford\'s Law: Secara alamiah angka finansial acak memiliki digit awal "1" ~30,1% (paling sering!). Saat manusia membuat kuitansi fiktif atau split di bawah ambang (misal 5,x jt atau 8,x jt), digit 5–8 melonjak tak wajar!',
      'Menurut Benford\'s Law, digit awal 1 muncul sekitar 30,1% dalam dataset transaksi alami. Lonjakan tajam digit tengah/tinggi (5 atau 8) merupakan red flag kuat TABK bahwa angka transaksi direkayasa manual atau dipecah di bawah ambang otorisasi (Opsi B).'
    ],
    [
      'Risiko Fraud & Audit Investigatif PKKN', 'aud62-fraud-forensik', 'SKB-AUD-V6275',
      'Masih dalam analisis TABK/CAATs terhadap basis data pembayaran 12.000 faktur penyedia barang di tingkat provinsi selama satu tahun, perintah uji "Gap Test" (uji celah) dan "Duplicate Test" pada kolom nomor faktur serta nomor rekening tujuan paling efektif digunakan auditor investigatif untuk mendeteksi skema fraud berupa...',
      [
        'A. Kesesuaian penulisan nama gelar akademik pejabat pembuat komitmen menurut kaidah EYD Edisi V dalam surat keputusan kepala dinas daerah',
        'B. Pembayaran tagihan ganda faktur sama, nomor urut hilang, atau beberapa vendor memakai satu rekening',
        'C. Efektivitas tingkat kepuasan masyarakat yang berkunjung ke loket pelayanan publik selama masa pemulihan gangguan listrik PLN di kecamatan',
        'D. Penurunan jumlah anggaran belanja perjalanan dinas akibat digantinya sebagian agenda rapat tatap muka luring menjadi konferensi video daring rutin',
        'E. Konsistensi struktur organisasi perangkat daerah dengan beban kerja analisis jabatan dan standar kompetensi manajerial pegawai aparatur sipil negara'
      ],
      1,
      'CAATs Test: Duplicate Test -> tangkap Double Payment & vendor palsu ber-rekening/alamat sama! Gap Test -> tangkap nomor urut dokumen/kuitansi hilang yang berpotensi sengaja disembunyikan!',
      'Duplicate test pada nomor faktur/rekening bank menyingkap pembayaran ganda maupun persekongkolan vendor terafiliasi, sedangkan gap test mendeteksi hilangnya nomor seri dokumen berurutan yang rawan disembunyikan/dipalsukan (Opsi B).'
    ],
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6276',
      'Di pertengahan sesi wawancara SKB BPKP, psikolog penguji menanyakan pertanyaan jebakan: "Ceritakan secara jujur apa kelemahan terbesar diri Anda saat bekerja, dan kapan kegagalan terberat yang pernah Anda alami?" Pilihan jawaban yang PALING cerdas, autentik, sekaligus menjaga profil kompetensi calon Auditor Ahli Pertama adalah...',
      [
        'A. "Saya sebenarnya tidak memiliki kelemahan berarti selama bekerja karena setiap tugas organisasi saya selalu berjalan sempurna tanpa ada kendala sedikit pun"',
        'B. Menyebutkan satu kelemahan non-fatal yang nyata (misal dulu kurang ringkas menyusun paparan lisan), lalu memaparkan kontrol/perbaikan terukur yang berhasil',
        'C. "Kelemahan terbesar saya adalah saya orang yang terlalu ceroboh membaca deretan angka desimal panjang dan mudah emosi saat ditegur atasan atau tim"',
        'D. "Saya terlalu perfeksionis dan terlalu rajin bekerja lembur hingga melupakan kesehatan pribadi, itu saja satu-satunya kelemahan paling berat dalam hidup saya"',
        'E. "Kegagalan terbesar saya terjadi karena rekan-rekan tim saya dulu sangat malas sehingga merusak rencana proyek terbaik yang sudah saya susun sendirian"'
      ],
      1,
      'Trik Psikolog Menjawab Kelemahan Diri: Jangan sok sempurna/klise "terlalu perfeksionis", JANGAN pula sebut sifat fatal auditor ("ceroboh angka"), dan JANGAN menyalahkan tim! Pilih kelemahan non-fatal + langkah perbaikan terbukti!',
      'Asesor BPKP menilai kesadaran diri (self-awareness) serta orientasi perbaikan berkelanjutan. Memilih satu area non-kritikal yang jujur disertai bukti sistem perbaikan pribadi jauh lebih meyakinkan daripada jawaban klise atau menyalahkan orang lain (Opsi B).'
    ],
    [
      'Wawancara Kompetensi & Etika BPKP', 'aud62-sjt-wawancara', 'SKB-AUD-V6277',
      'Dalam wawancara kasus integritas BPKP, penguji memberi simulasi tekanan: "Saat Anda menyusun temuan kekurangan volume pembangunan pasar bernilai Rp900 juta di sebuah kabupaten, salah satu oknum tokoh berpengaruh setempat mendatangi hotel tempat tim menginap dan mengancam akan mengerahkan massa memblokir jadwal pemeriksaan lanjutan jika temuan tersebut tetap dimasukkan dalam NHP." Respons paling tepat Anda sebagai anggota tim audit adalah...',
      [
        'A. Langsung mengubah isi NHP malam itu juga dan menghapus seluruh temuan Rp900 juta demi menjamin keselamatan diri tanpa memberi tahu siapa pun',
        'B. Menolak negosiasi temuan, mencatat bukti intimidasi dan mengamankan KKA, lalu lapor berjenjang ke pimpinan',
        'C. Beradu mulut sengit dengan oknum tersebut di lobi hotel dan menantangnya menggelar konferensi pers terbuka esok pagi di depan kantor bupati',
        'D. Meminta oknum tersebut memberikan kompensasi uang pengamanan pribadi kepada anggota tim audit agar pembahasan temuan bisa ditunda selama setahun',
        'E. Meninggalkan tugas audit keesokan paginya pulang kembali ke ibu kota provinsi tanpa menyerahkan KKA maupun melapor ke Pengendali Teknis BPKP'
      ],
      1,
      'Menghadapi Intimidasi di Lapangan: JANGAN tunduk mengubah temuan & JANGAN konfrontasi emosional di lobi! Tetap tenang menjaga KKA, dokumentasikan kronologi ancaman, dan eskalasi segera ke Ketua Tim/Kepala Perwakilan/pengamanan resmi!',
      'Auditor BPKP wajib menjaga independensi sekaligus keamanan penugasan secara terstruktur: tidak menukar temuan KKA karena intimidasi, tidak terpancing konflik terbuka, segera melapor berjenjang ke Ketua Tim/Dalnis/Kepala Perwakilan untuk penanganan institusional & pengamanan resmi (Opsi B).'
    ],
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6278',
      'Dalam tes ketelitian verifikasi data (Clerical Checking) yang mirip dengan pengecekan kesesuaian KKA SPM–SP2D pada psikotes BPKP, seorang kandidat harus mencocokkan empat pasangan nomor akun dan nominal kontrak berikut dalam waktu singkat:\n(1) `523121 - Rp84.560.200` vs `523121 - Rp84.650.200`\n(2) `521211 - Rp19.405.000` vs `521211 - Rp19.405.000`\n(3) `532111 - Rp270.115.000` vs `532111 - Rp270.151.000`\n(4) `522151 - Rp43.990.500` vs `522151 - Rp43.990.500`\nPasangan nomor berapakah yang MENGANDUNG KESALAHAN TRANSOPOSISI ANGKA (tidak sama)?',
      [
        'A. Pasangan (1) dan pasangan (2) saja karena angka ratusan juta dan ribuan pada keduanya berbeda digit tengahnya',
        'B. Pasangan (1) (`560` vs `650`) dan pasangan (3) (`115` vs `151`) yang mengalami kesalahan pertukaran posisi dua angka',
        'C. Pasangan (2) dan pasangan (4) saja karena angka di bagian belakang kode akun belanja modalnya bertukar susunan',
        'D. Hanya pasangan (3) yang berbeda susunan angkanya sedangkan pasangan (1), (2), dan (4) identik persis angka ke angkanya',
        'E. Seluruh pasangan (1), (2), (3), dan (4) identik seratus persen tanpa ada satu digit angka pun yang berbeda susunan'
      ],
      1,
      'Trik Clerical Checking (Cek Digit ke Digit dari Kanan ke Kiri): Pasangan (1) `560` != `650` (transposisi 5&6!); Pasangan (2) persis; Pasangan (3) `115` != `151` (transposisi 1&5!); Pasangan (4) persis -> (1) dan (3)!',
      'Pencocokan teliti digit demi digit menunjukkan transposisi angka terjadi pada pasangan (1) (`84.560.200` vs `84.650.200`) dan pasangan (3) (`270.115.000` vs `270.151.000`), sementara pasangan (2) dan (4) identik persis (Opsi B).'
    ],
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6279',
      'Selama asesmen psikologi lanjutan (tes grafis seperti Wartegg dan menggambar orang/pohon serta Kraepelin) pada SKB Tambahan BPKP, pendekatan pelaksanaan paling wajar yang mencerminkan kestabilan emosi, keteraturan berpikir, dan ketahanan kerja calon auditor adalah...',
      [
        'A. Menggambar sketsa super tipis dengan garis terputus-putus ragu lalu membiarkan tiga kotak Wartegg kosong tanpa diisi agar tampak penuh kehati-hatian ekstrem',
        'B. Menggambar garis bersih mantap dan menyelesaikan seluruh kolom seimbang wajar, disertai ritme Kraepelin konsisten-stabil tanpa penurunan drastis akibat lelah awal',
        'C. Mengarsir gelap pekat berulang-ulang di setiap kotak grafis serta berhenti mengerjakan lajur Kraepelin pada lima menit terakhir demi menjaga skor ketelitian mutlak',
        'D. Menghafal pola urutan gambar ekstrem yang bertolak belakang dengan kepribadian asli agar tampak paling unik dibanding ribuan pelamar auditor lain di ruang tes',
        'E. Menuliskan panjang lebar daftar hafalan undang-undang keuangan negara di sela kotak gambar Wartegg supaya psikolog tahu bahwa pelamar menguasai materi SKB CAT'
      ],
      1,
      'Psikotes BPKP (Grafis + Kraepelin): Tunjukkan ketegasan & stabilitas! Garis mantap bersih (bukan tipis putus2/arsir kasar hitam pekat), lengkapi semua stimulus, serta jaga grafik Kraepelin stabil-konsisten!',
      'Dalam asesmen psikotes BPKP, kestabilan emosi dan daya tahan kerja tampak dari pengerjaan tugas secara tuntas dan seimbang—garis grafis bersih tegas mengisi seluruh kotak secara proporsional serta kurva kecepatan-akurasi Kraepelin tetap stabil dari awal hingga akhir (Opsi B).'
    ],
    [
      'Psikotes, Konsentrasi & SJT BPKP', 'aud62-psikotes-sjt', 'SKB-AUD-V6280',
      'Dalam simulasi prioritas manajemen waktu Auditor Ahli Pertama di hari terakhir penugasan lapangan: (1) Tim pengacara penyedia meminta konfirmasi rincian nilai temuan proyek sementara; (2) Ketua Tim meminta finalisasi referensi silang KKA 12 kuitansi perjalanan dinas pukul 14.00 untuk bahan draf NHP; (3) Staf administrasi penginapan meminta penyelesaian bukti tagihan hotel pribadi Anda sebelum check-out pukul 12.00; (4) Seorang kerabat jauh menelepon menanyakan hasil proyek tetangganya. Urutan prioritas dan kepatuhan kode etik yang paling tepat dilakukan adalah...',
      [
        'A. Memprioritaskan menjawab pesan kerabat jauh mengenai hasil proyek terlebih dahulu sebelum menyelesaikan referensi silang KKA tim agar hubungan kekeluargaan terjaga',
        'B. Membereskan bukti check-out pribadi sebelum pukul 12.00, menuntaskan finalisasi KKA pukul 14.00, serta menolak membahas substansi NHP kepada pihak tak berwenang',
        'C. Menyerahkan rincian KKA temuan proyek sementara kepada tim pengacara penyedia pukul 11.00 agar proses negosiasi selesai sebelum NHP dikirim ke Ketua Tim',
        'D. Menunda penyelesaian KKA hingga kembali ke rumah minggu depan demi meluangkan waktu menemani tim pengacara penyedia makan siang membahas tarif kontrak',
        'E. Mengisi angka perkiraan sementara pada 12 kuitansi KKA perjalanan dinas pukul 13.55 tanpa memeriksa ulang fisik boarding pass agar selesai tepat sebelum tenggat'
      ],
      1,
      'Gabungan Manajemen Waktu + Kode Etik Kerahasiaan KKA: Urus administratif check-out tepat batas waktu (12.00) + selesaikan produk kerja utama tim (KKA 14.00 berbasis bukti asli) + TOLAK bocorkan isi temuan sementara ke kerabat/pihak tak berwenang!',
      'Auditor Ahli Pertama harus cakap mengelola tenggat operasional (check-out 12.00 dan KKA 14.00 tanpa mengarang angka) sekaligus menjaga keras prinsip Kerahasiaan Kode Etik AAIPI dengan menolak membocorkan temuan sementara kepada kerabat maupun pihak luar sebelum jalur resmi (Opsi B).'
    ]
  ];

  window.registerCPNSQuestions({
    packId: 'skb_auditor_bpkp_v62',
    bucket: 'SKB_AUDITOR',
    questions: mkSkb(AUD_BPKP_V62)
  });
})();
