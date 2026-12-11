/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "deconcentration",
    "SKB-HUK-N0108 hkm-pemda-gubernur-wpp",
    "Gubernur menilai pelaksanaan tugas pusat sebagai wakil Pemerintah Pusat, sementara tugas lain ia jalankan sebagai kepala daerah. Bedakan dasar kedua peran.",
    "Pada tugas pusat, ia bertindak sebagai wakil pusat. Dekonsentrasi berkaitan dengan pelimpahan pelaksanaan wewenang pusat, berbeda dari urusan otonom daerah."
  ],
  [
    "delegated-duty",
    "SKB-HUK-N0109",
    "Pusat menugaskan pemerintah kabupaten menjalankan kegiatan tertentu dan kabupaten harus melaporkan hasilnya kepada pemberi tugas. Apa jenis penugasannya?",
    "Cari penugasan lintas tingkat pemerintahan dan kewajiban pertanggungjawaban. Kasus itu menggambarkan tugas pembantuan."
  ],
  [
    "decentralization",
    "SKB-HUK-N0110 hkm-pemda-asas",
    "Daerah otonom menjalankan urusan yang diserahkan kepadanya atas dasar otonomi. Mekanisme apa yang menggambarkan perpindahan urusan ini?",
    "Urusan diserahkan kepada daerah sebagai kewenangan otonom. Itu desentralisasi."
  ],
  [
    "service-charter",
    "SKB-HUK-N0112 kbj-exp-iki-pelayanan-29",
    "Unit menayangkan janji memenuhi standar pelayanan serta daftar biaya, penanganan pengaduan dan waktu penyelesaian. Bedakan kedua dokumennya.",
    "Janji kesanggupan melaksanakan pelayanan adalah maklumat. Persyaratan, biaya dan lama penyelesaian adalah komponen standar pelayanan."
  ],
  [
    "maladministration-delay",
    "SKB-HUK-N0113 SKB-HUK-N0114 kbj-exp-ombudsman-maladm-40",
    "Permohonan lengkap lewat jadwal berkali-kali tanpa alasan. Pemohon sudah meminta penjelasan kepada penyelenggara. Apa jenis masalah dan lembaga pengawas yang relevan?",
    "Penundaan tanpa dasar dapat menjadi maladministrasi berupa penundaan berlarut. Pengawasan pelayanan publik terkait dapat melibatkan Ombudsman sesuai syarat laporan."
  ],
  [
    "info-request-deadline",
    "SKB-HUK-N0115 kbj-exp-sp4n-lapor-24",
    "Pada simulasi, kanal A harus memberi tanggapan dalam 10 hari kerja, kanal B memverifikasi dalam 3 hari kerja. Apa yang perlu diperiksa sebelum menghitung tanggal?",
    "Tentukan kanal dan tahap yang ditanya. Hitung hari kerja dari peristiwa pemicu yang disebut. Jangan gunakan tenggat permintaan informasi untuk tahapan pengaduan."
  ],
  [
    "info-handlers",
    "SKB-HUK-N0116 SKB-HUK-N0117",
    "Warga meminta salinan standar pelayanan, lalu ingin menempuh penyelesaian sengketa setelah proses keberatan tidak berhasil. Siapa yang menangani dua tahap itu?",
    "Permohonan informasi ditangani PPID. Penyelesaian sengketa informasi ditempuh melalui Komisi Informasi sesuai prosedur."
  ],
  [
    "related-gift",
    "SKB-HUK-N0118 SKB-HUK-N0120",
    "Vendor memberi voucher saat penilaian pekerjaan berjalan. Apa yang dilakukan petugas jika hadiah masih bisa ditolak, dan apa jika telanjur diterima?",
    "Tolak saat memungkinkan. Jika diterima, catat dan laporkan melalui kanal resmi sesuai prosedur dan batas waktu sejak penerimaan. Cek kaitannya dengan jabatan dan kewenangan."
  ],
  [
    "asset-disclosure",
    "SKB-HUK-N0119",
    "Penyelenggara negara diminta melaporkan aset, utang dan kekayaan dalam formulir untuk KPK. Dokumen apa yang sedang diisi?",
    "Tujuan formulir adalah mengungkap harta kekayaan penyelenggara negara. Pilih LHKPN, berbeda dari laporan penerimaan hadiah tertentu."
  ],
  [
    "integrity-zone",
    "SKB-HUK-N0121 kbj-zi-wbk-wbbm",
    "Unit layanan mengendalikan gratifikasi dan memperbaiki pengaduan, prosedur dan mutu layanan. Bagaimana memilah sasaran Zona Integritas?",
    "Identifikasi upaya antikorupsi serta perbaikan pelayanan. Predikat WBBM menekankan birokrasi bersih dan melayani, sedangkan WBK menandai wilayah bebas dari korupsi sesuai penilaian."
  ],
  [
    "witness-protection",
    "SKB-HUK-N0122",
    "Saksi mendapat ancaman karena keterangannya dalam perkara. Ia memerlukan perlindungan dan pendampingan, sedangkan penyidik mengumpulkan alat bukti. Siapa berperan melindungi?",
    "Perlindungan saksi dan korban berada pada ranah LPSK sesuai syarat hukum. Bedakan dari fungsi penyidikan perkara."
  ],
  [
    "asn-values",
    "SKB-HUK-N0128",
    "Pegawai menuntaskan janji dan dapat menjelaskan penggunaan sumber daya. Nilai BerAKHLAK apa yang ditekankan?",
    "Itu akuntabel. Saat soal meminta yang bukan unsur, cocokkan kata persis dengan daftar nilai BerAKHLAK, termasuk kompeten."
  ],
  [
    "employment-contract",
    "SKB-HUK-N0130",
    "Sebuah simulasi menyebut masa minimum 12 bulan dan hasil evaluasi kontrak setelah 18 bulan. Apakah kontrak baru delapan bulan memenuhi syarat minimum?",
    "Durasi delapan bulan lebih pendek daripada 12 bulan, sehingga belum memenuhi. Tanggal evaluasi memberi informasi berbeda dari batas minimum awal."
  ],
  [
    "pdp-roles",
    "SKB-HUK-N0131 SKB-HUK-N0132",
    "Instansi menentukan tujuan menyimpan data medis pegawai. Penyedia penyimpanan mengolah data menurut instruksi instansi. Kelompokkan peran dan kategori data.",
    "Instansi bertindak sebagai pengendali dan vendor sebagai prosesor. Data kesehatan termasuk data pribadi spesifik."
  ],
  [
    "procurement-signature",
    "SKB-HUK-N0139",
    "Tim pemilihan menentukan penyedia. Selanjutnya dibuat perikatan untuk mengerjakan pekerjaan. Bedakan pihak yang memilih dan menangani kontrak pemberi kerja.",
    "Petugas pemilihan menjalankan evaluasi pemilihan. Penandatanganan kontrak dilakukan pihak berwenang sesuai penetapan, misalnya PPK dalam kasus yang menyebut perannya."
  ],
  [
    "government-affairs",
    "hkm-pemda-klasifikasi",
    "Tentukan apakah hubungan diplomatik dengan negara lain dan pengelolaan layanan air daerah berada pada kategori urusan pemerintahan yang sama.",
    "Politik luar negeri merupakan urusan absolut pemerintah pusat. Pelayanan air memiliki pembagian kewenangan sesuai lingkup urusan konkuren."
  ],
  [
    "meaningful-input",
    "hkm-leg-meaningful",
    "Tim pembentuk aturan membuka konsultasi, lalu menelaah masukan dan menjelaskan alasan keputusan kepada warga. Tahap mana yang sering kurang?",
    "Uji tiga hak partisipasi bermakna, yakni didengar, dipertimbangkan, dan memperoleh penjelasan. Forum saja baru memenuhi sebagian proses."
  ],
  [
    "revenue-sanction",
    "hkm-uu-pdp-sanksi",
    "Lembar latihan menetapkan batas denda hingga 2% dari penerimaan tahunan Rp40 miliar. Berapa batas nominalnya?",
    "Gunakan basis yang ditentukan dan ubah 2% menjadi 0,02. Hasil maksimal pada latihan Rp800 juta."
  ],
  [
    "dispute-routes",
    "hkm-sengketa-alternatif hkm-sengketa-mediasi",
    "Dalam sengketa perdata, satu proses memakai pihak netral untuk membantu para pihak mencapai kesepakatan. Proses lain menghasilkan putusan oleh arbiter. Apa perbedaan hasilnya?",
    "Mediasi memfasilitasi kesepakatan. Arbitrase menghasilkan putusan yang mengikat para pihak sesuai aturan dan kesepakatan arbitrase."
  ],
  [
    "interpellation",
    "hkm-pemda-dprd-hak",
    "DPRD ingin meminta keterangan kepala daerah tentang kebijakan baru yang berdampak luas, belum melakukan penyelidikan khusus. Hak apa yang paling dekat?",
    "Tujuan yang diminta adalah penjelasan, sehingga terkait interpelasi. Bedakan dari angket untuk penyelidikan."
  ],
  [
    "deficit-cap",
    "SKB-KEU-N0102",
    "Simulasi menetapkan batas defisit 3% dari PDB Rp14.000 triliun. Berapa besar batasnya?",
    "0,03 × Rp14.000 triliun = Rp420 triliun. Gunakan basis PDB pada periode yang disebut."
  ],
  [
    "fiscal-framework",
    "SKB-KEU-N0104",
    "Sebelum rancangan APBN rinci, pemerintah dan DPR membahas pertumbuhan, inflasi dan arah pajak tahun berikutnya. Dokumen apa yang sesuai?",
    "Kenali kombinasi asumsi makro dan kebijakan fiskal awal. KEM–PPKF menyediakan bahan tahap pembicaraan pendahuluan."
  ],
  [
    "state-assets",
    "SKB-KEU-N0140 SKB-PRK-V8134",
    "Satuan kerja hendak menangani printer rusak. Siapa memegang barang sehari-hari dan bagaimana menilai penghapusannya?",
    "Pengguna atau kuasanya mencatat barang, menilai kondisi dan mengusulkan tindakan. Penghapusan memerlukan dokumen dan persetujuan sesuai kewenangan pengelola."
  ],
  [
    "reform-outcomes",
    "kbj-rb-tematik kbj-exp-rb-tematik-12 kbj-exp-sakip-ikui-11 kbj-exp-keterpaduan-smart-44",
    "Program perizinan menarget layanan lebih cepat. Indikator A jumlah rapat, B median waktu layanan dari 5 hari menjadi 3 hari pada akhir tahun. Mana mengukur hasil secara terukur?",
    "A mengukur aktivitas. B langsung mengukur hasil pengguna, memuat target angka dan periode."
  ],
  [
    "performance-cascade",
    "kbj-iku-cascading sdma-exp-cascading-skp-bawahan-43",
    "Pimpinan menargetkan waktu layanan turun. Tim verifikasi bertanggung jawab memangkas waktu cek, tim TI mengurangi gangguan. Bagaimana hubungan indikatornya?",
    "Uraikan hasil pimpinan menjadi kontribusi yang dapat diukur per unit. Indikator bawahan menjelaskan bagaimana tugas membantu sasaran organisasi."
  ],
  [
    "service-survey",
    "kbj-ikm-skm sdma-exp-survey-ikm-km14-28",
    "Pengguna menilai biaya, waktu, akses dan pengaduan setelah menerima layanan. Apa fungsi survei itu dan bagaimana hasil dipakai?",
    "Nilai unsur layanan menurut pengalaman pengguna. Lihat unsur terendah dan tetapkan perbaikan, lalu ukur lagi pada periode berikutnya."
  ],
  [
    "sustainable-pillars",
    "kbj-sdgs-tpb",
    "Daerah merancang empat program, yaitu akses sekolah, pekerjaan layak, kualitas sungai dan akses keadilan. Kelompokkan pilar TPB.",
    "Cocokkan tiap program ke pilar sosial, ekonomi, lingkungan, serta hukum dan tata kelola secara berurutan."
  ],
  [
    "poverty-responses",
    "kbj-kemiskinan-ekstrem",
    "Tiga program memberi subsidi kebutuhan pokok, melatih pencari kerja dan memperbaiki akses layanan di kampung kantong kemiskinan. Apa fungsi masing-masing?",
    "Mereka mengurangi beban pengeluaran, meningkatkan pendapatan, dan mengurangi kantong kemiskinan. Pilih intervensi yang sesuai hambatan kasus."
  ],
  [
    "employee-performance-pay",
    "kbj-extra-tukin-kinerja sdma-exp-skp-ekinerja-08",
    "Simulasi membedakan nilai hasil kerja, perilaku kerja, dan kelas jabatan. Jika yang ditanya penilaian kinerja pegawai, data apa yang dipadukan?",
    "Gabungkan ukuran hasil dan perilaku sesuai pedoman. Apabila soal menanyakan besaran tunjangan, cek unsur penentu tambahan seperti kelas jabatan dan ketentuan instansi."
  ],
  [
    "regional-cooperation",
    "kbj-extra-kerja-sama-daerah",
    "Sungai melintasi dua kabupaten. Keduanya ingin satu skema perawatan saluran dengan kontribusi anggaran bersama. Mekanisme apa sesuai?",
    "Petakan kewenangan dan kontribusi masing-masing daerah, sepakati peran dan pendanaan melalui kerja sama antardaerah."
  ],
  [
    "workload-capacity",
    "sdm-hitung-abk-sederhana sdma-exp-abk-siasn-01",
    "Unit menerima 2.400 pengajuan per tahun. Satu pengajuan memerlukan setengah jam dan satu pegawai menyediakan 600 jam efektif. Jika baru ada satu pegawai, berapa kekurangannya?",
    "Beban 2.400 × 0,5 = 1.200 jam. Kebutuhan dua pegawai. Dikurangi satu yang sudah ada, perlu satu lagi."
  ],
  [
    "competency-types",
    "sdm-kompetensi-3jenis sdm-uq-24 sdma-exp-kesenjangan-kompetensi-skj-49",
    "Pegawai mampu mengolah data, tetapi asesmen menilai ia kurang mampu membagi tugas dan mengelola konflik tim. Kompetensi apa yang perlu dilatih?",
    "Pengolahan data merupakan keterampilan teknis. Mengelola tim termasuk manajerial. Susun pengembangan dengan sasaran dan evaluasi untuk kesenjangan yang ditemukan."
  ],
  [
    "public-communication",
    "sdm-humas-kode-etik sdma-exp-pranata-humas-agenda-34 sdm-extra-komunikasi-empati sdma-exp-siaran-pers-piramida-46",
    "Dinas melihat keluhan warga soal jadwal layanan di media. Apa bentuk pemantauan dan tanggapan yang membantu warga?",
    "Verifikasi isu dan petakan pertanyaan. Beri waktu, lokasi dan dampak layanan di awal rilis dengan bahasa lugas, lalu sediakan kanal klarifikasi."
  ],
  [
    "disclosure-classes",
    "sdm-humas-kip-kategori",
    "Instansi memiliki laporan kinerja tahunan, peringatan darurat, dan daftar informasi yang harus siap saat diminta. Bagaimana membedakan jadwalnya?",
    "Laporan rutin diumumkan berkala, bahaya perlu pemberitahuan serta-merta, dan daftar siap diakses masuk informasi tersedia setiap saat sesuai ketentuan."
  ],
  [
    "protocol-rank",
    "sdm-protokol-uu9 sdm-uq-17 sdma-exp-keprotokolan-uu9-21 SKB-PRK-V8139",
    "Panitia menata tempat duduk pejabat dan tamu pada acara resmi. Data apa yang menentukan urutan?",
    "Gunakan kedudukan dan jenis acara sesuai tata tempat yang berlaku. Bedakan aturan tata tempat dari tata penghormatan dan tata acara."
  ],
  [
    "job-evaluation",
    "sdm-extra-evajab-fungsional sdma-exp-evajab-fess-07",
    "Dua jabatan bernama mirip, tetapi satu menangani keputusan yang lebih kompleks dan tanggung jawab lebih besar. Apa yang dibandingkan?",
    "Bandingkan faktor tanggung jawab, ruang lingkup dan kompleksitas jabatan menggunakan kriteria baku. Evaluasi menilai jabatan, berbeda dari menilai individu."
  ],
  [
    "job-map",
    "sdm-uq-9 sdma-exp-peta-jabatan-komposisi-25",
    "Unit ingin melihat posisi tiap jabatan dalam struktur beserta jumlah terisi dan kebutuhan. Jenis dokumen apa yang sesuai?",
    "Peta jabatan menghubungkan struktur, jabatan, dan informasi persediaan serta kebutuhan. Analisis jabatan memberi uraian tugas pada tiap posisi."
  ],
  [
    "performance-dialogue",
    "sdm-uq-19 sdma-exp-jf-perm1-2023-09",
    "Target laporan tahunan berubah karena mandat baru. Bagaimana memastikan kinerja pegawai dinilai dari hasil yang sesuai?",
    "Bicarakan perubahan ekspektasi, perbarui target dan hasil kerja, dan dokumentasikan kesepakatan. Gunakan periode dan aturan jabatan yang berlaku untuk konversi penilaian."
  ],
  [
    "spip-objectives",
    "SKB-AUD-V6225",
    "Unit melaporkan stok andal, menjaga aset dan menaati prosedur belanja, tetapi layanan masih tidak efisien. Tujuan pengendalian mana yang belum tercapai?",
    "Kegiatan yang efektif dan efisien tetap merupakan tujuan. Keandalan pelaporan, aset dan kepatuhan adalah dimensi yang diperiksa secara terpisah."
  ],
  [
    "work-preference",
    "SKB-AUD-V6265",
    "Kuesioner meminta memilih antara menyusun agenda lebih awal atau menata ulang agenda ketika prioritas berubah. Apa cara menjawab yang tepat?",
    "Ikuti instruksi dan pilih perilaku yang paling menggambarkan kebiasaan sendiri. Butir preferensi berbeda dari tes hitungan berjawaban tunggal."
  ],
  [
    "digital-document",
    "SKB-PRK-V8114 LQ-PRK81-M1-3",
    "Operator menerima PDF bertanda tangan elektronik dan salinan cetak. Ia perlu memeriksa persetujuan serta keutuhan berkas. Dokumen mana menjadi acuan verifikasi?",
    "Verifikasi dokumen asli elektronik melalui mekanisme resmi dan jejak persetujuan. Salinan cetak dan gambar tanda tangan saja tidak menyediakan verifikasi kriptografis."
  ],
  [
    "restricted-mail",
    "SKB-PRK-V8116",
    "Amplop berlabel terbatas tiba di meja umum, ditujukan ke kepala unit. Apa yang dilakukan petugas penerima?",
    "Catat metadata luar yang diperlukan, pertahankan penutupan, lalu teruskan melalui jalur berwenang. Akses isi mengikuti klasifikasi."
  ],
  [
    "stock-reconciliation",
    "SKB-PRK-V8137",
    "Kartu stok mencatat 90 rim. Bon menunjukkan 18 keluar belum dibukukan, dan hitung fisik 72. Apa kesimpulannya?",
    "Sesuaikan kartu dengan bon sah. Sisa 90 − 18 = 72, cocok dengan fisik. Simpan jejak pembukuan dan bukti."
  ],
  [
    "minutes-actions",
    "SKB-PRK-V8142",
    "Rapat menyepakati pengujian portal Selasa oleh Tim A. Apa yang dicatat agar keputusan bisa ditindaklanjuti?",
    "Tulis keputusan, penanggung jawab, tenggat, dan bila perlu peserta atau pengesahan. Bedakan usulan selama rapat dari keputusan final."
  ],
  [
    "verify-expense",
    "SKB-PRK-V8143",
    "Dokumen perjalanan menyebut dua hari tetapi hanya ada bukti kehadiran satu hari. Bagaimana memperlakukan selisih sebelum pengesahan?",
    "Tahan komponen yang belum didukung, klarifikasi ke pihak terkait, lalu dokumentasikan hasil pemeriksaan dan keputusan."
  ],
  [
    "privacy-disclosure",
    "SKB-PRK-V8146",
    "Warga meminta daftar penerima layanan beserta nomor identitas. Bagaimana memenuhi kebutuhan transparansi sambil menjaga data pribadi?",
    "Periksa dasar pengungkapan. Sediakan informasi publik yang dapat diberikan, misalnya agregat atau data disamarkan, dan lindungi atribut identitas yang dikecualikan."
  ],
  [
    "accessible-complaints",
    "SKB-PRK-V8150",
    "Unit memiliki kotak pengaduan tetapi warga tidak mendapatkan konfirmasi. Apa perbaikan alur yang terukur?",
    "Sediakan jalur yang mudah ditemukan, nomor pelacakan, petugas penanggung jawab, dan jadwal tindak lanjut. Pantau penyelesaian, bukan hanya jumlah laporan."
  ],
  [
    "leave-type",
    "SKB-PRK-V8159 SKB-PRK-V8161",
    "Dalam simulasi, pegawai baru masih di bawah syarat masa kerja cuti tahunan, sedangkan pegawai lain meminta waktu panjang untuk tujuan khusus. Apa yang diperiksa?",
    "Tentukan dulu jenis cuti, status pegawai, masa kerja dan alasan. Terapkan syarat jenis yang tepat dan rujuk pengecualian yang berlaku."
  ],
  [
    "public-resource-neutrality",
    "SKB-PRK-V8166",
    "Petugas diminta meminjamkan aula kedinasan untuk kegiatan kampanye kelompoknya. Apa pertimbangan utama?",
    "Periksa larangan dukungan partisan dan wewenang penggunaan aset. Tolak alokasi yang bertentangan dengan netralitas dan gunakan jalur pelaporan bila diperlukan."
  ],
  [
    "verify-disposition",
    "SKB-PRK-V8173",
    "Atasan mengira surat belum diteruskan. Riwayat sistem menunjukkan waktu kirim dan status persetujuan. Apa respon yang sesuai?",
    "Dengar kekhawatiran, cek nomor dan riwayat sesuai wewenang, lalu jelaskan status serta tindak lanjut dengan rujukan faktual."
  ],
  [
    "separate-defects",
    "SKB-PRK-V8174",
    "Ada 52 berkas siap dikirim; 3 dokumen belum lengkap dan yang lain sah. Bagaimana memenuhi tenggat tanpa mengirim berkas cacat?",
    "Pisahkan tiga berkas dan catat tindakan perbaikan. Kirim 49 yang sah jika prosedur memperbolehkan. Beri tahu pihak yang bertanggung jawab atas berkas tertahan."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Bedakan peran, tahap proses, dan aturan yang berlaku pada kasus.", example, solution);
    assign(kind, questions);
  }
})();
