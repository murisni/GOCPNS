/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "audit-maturity",
    "SKB-AUD-V6203",
    "APIP dapat mengulangi prosedur asurans dengan dokumentasi baku, tetapi hasilnya belum sepenuhnya terintegrasi ke proses organisasi. Apa ciri tingkatan kapabilitasnya?",
    "Gunakan bukti praktik yang sudah berjalan dan bandingkan dengan kriteria tiap tingkat. Prosedur berulang dan baku menunjukkan tahap terstruktur sebelum integrasi yang lebih tinggi."
  ],
  [
    "three-lines",
    "SKB-AUD-V6204",
    "Kepala gudang mengelola risiko stok, fungsi manajemen risiko membantu menetapkan kerangka, dan APIP memberi penilaian independen. Petakan tiga lini.",
    "Manajemen operasional lini pertama, dukungan dan pemantauan risiko lini kedua, asurans independen lini ketiga."
  ],
  [
    "audit-charter",
    "SKB-AUD-V6206",
    "Tim pengawasan baru membutuhkan mandat, wewenang akses, tanggung jawab, dan garis pelaporan yang disetujui. Dokumen apa yang diperlukan?",
    "Piagam audit intern memuat mandat dan independensi fungsi. Prosedur penugasan tahunan dibuat di bawah mandat ini."
  ],
  [
    "risk-audit-plan",
    "SKB-AUD-V6207 SKB-AUD-V6230 SKB-AUD-V6231 SKB-AUD-V6235 SKB-AUD-V6236",
    "APIP hanya mampu memeriksa dua dari lima proses. Satu mengelola transaksi tinggi dengan pengendalian baru, satu rutin terkendali. Apa urutan penetapan prioritas?",
    "Buat semesta audit, nilai dampak dan kemungkinan risiko, lalu alokasikan kapasitas lebih besar pada proses berisiko tinggi. Dokumentasikan alasan."
  ],
  [
    "audit-objectivity",
    "SKB-AUD-V6209 SKB-AUD-V6214 SKB-AUD-V6218",
    "Auditor ditugaskan menilai proses yang ia rancang bulan lalu. Apa tindakan sebelum mulai?",
    "Ungkapkan keadaan yang memengaruhi objektivitas. Pimpinan menilai safeguard yang sesuai, misalnya pengalihan pemeriksaan ke auditor independen."
  ],
  [
    "audit-quality-review",
    "SKB-AUD-V6210",
    "Fungsi audit melakukan pemantauan mutu sendiri. Standar yang dipakai latihan juga menetapkan penilaian independen paling lambat setiap lima tahun. Jika terakhir Juni 2022, kapan batas berikut?",
    "Periode lima tahun memberi batas Juni 2027. Bedakan evaluasi internal rutin dari penilaian eksternal sesuai standar yang berlaku."
  ],
  [
    "audit-confidentiality",
    "SKB-AUD-V6211",
    "Pihak di luar tim meminta salinan bukti mentah yang memuat data pribadi untuk konferensi. Bagaimana auditor menanggapi?",
    "Periksa kewenangan dan izin resmi sebelum membagikan. Lindungi bukti dan gunakan kanal formal untuk informasi yang memang boleh dirilis."
  ],
  [
    "audit-expert",
    "SKB-AUD-V6212",
    "Tim audit keuangan harus menilai integritas log suatu aplikasi, tetapi tidak ada anggota berkompetensi di bidang itu. Apa yang dilakukan?",
    "Tetapkan lingkup kebutuhan keahlian, libatkan ahli yang sesuai dan evaluasi kualitas pekerjaannya. Tanggung jawab audit tetap di tim."
  ],
  [
    "professional-care",
    "SKB-AUD-V6213",
    "Audit menggunakan sampel dengan perencanaan dan pengujian yang terdokumentasi. Penyimpangan di luar sampel ditemukan kemudian. Apakah itu sendiri membuktikan auditor lalai?",
    "Nilai apakah prosedur dan kehati-hatian wajar sesuai risiko. Fakta satu penyimpangan luput belum cukup untuk menyimpulkan kelalaian."
  ],
  [
    "preserve-evidence",
    "SKB-AUD-V6215 SKB-AUD-V6260 SKB-AUD-V6277",
    "Pihak yang diperiksa meminta satu bukti dikeluarkan agar temuan tidak muncul. Apa yang perlu dijaga?",
    "Amankan bukti dan jejak perubahan, komunikasikan faktanya sesuai jalur supervisi, dan dokumentasikan tekanan atau ketidaksetujuan."
  ],
  [
    "assurance-vs-advice",
    "SKB-AUD-V6216 SKB-AUD-V6217 SKB-AUD-V6219 SKB-AUD-V6220 SKB-AUD-V6221",
    "APIP menilai kesesuaian laporan terhadap kriteria pada tugas A dan memberi masukan rancangan SOP pada tugas B. Apa pembagian perannya?",
    "A memberi tingkat keyakinan sesuai jenis penugasan, contohnya reviu berkeyakinan terbatas. B memberi saran dengan ruang lingkup disepakati; keputusan tetap di manajemen."
  ],
  [
    "control-environment",
    "SKB-AUD-V6222 SKB-AUD-V6223",
    "Unit memiliki target tertulis, prosedur pengendalian, dan data hasil. Pimpinan justru memberi teladan yang melemahkan etika. Di mana letak kelemahannya?",
    "Teladan dan integritas pimpinan termasuk lingkungan pengendalian. Untuk penilaian maturitas, pisahkan penetapan tujuan, struktur dan proses, dan pencapaiannya."
  ],
  [
    "risk-tolerance",
    "SKB-AUD-V6224 SKB-AUD-V6226",
    "Sesudah pengendalian, risiko gangguan dinilai 3 pada skala 1–10. Toleransi yang ditetapkan organisasi 4. Bagaimana menilai risiko yang tersisa?",
    "Bandingkan risiko residual dengan toleransi. Nilai 3 dapat diterima dengan pemantauan sesuai kewenangan; risiko lintas unit membutuhkan pemilik dan koordinasi jelas."
  ],
  [
    "segregation-duties",
    "SKB-AUD-V6227 SKB-AUD-V6246",
    "Satu petugas menyetujui pembelian, menerima barang dan mencatat transaksi. Apa perubahan yang mengurangi kesempatan penyimpangan?",
    "Pisahkan otorisasi, penguasaan barang dan pencatatan. Tambahkan telaah independen jika pemisahan penuh belum dapat dilakukan."
  ],
  [
    "integrity-controls",
    "SKB-AUD-V6228 SKB-AUD-V6229",
    "Kanal pengaduan menerima laporan tetapi tak ada petugas menindaklanjuti dan hasil tidak dipantau. Unsur pengendalian apa yang perlu diperbaiki?",
    "Tetapkan penerima dan alur eskalasi, lindungi pelapor, ukur waktu tindak lanjut, dan periksa alasan kasus tertunda. Pelaporan harus terhubung dengan pemantauan."
  ],
  [
    "detection-risk",
    "SKB-AUD-V6232 SKB-AUD-V6233 SKB-AUD-V6273",
    "Auditor menemukan persetujuan transaksi sering tidak dijalankan. Risiko pengendalian naik. Bagaimana menjaga risiko audit tetap rendah?",
    "Kurangi risiko deteksi melalui bukti substantif yang lebih kuat, misalnya memperbesar pengujian transaksi atau memakai sumber independen."
  ],
  [
    "audit-program",
    "SKB-AUD-V6234 SKB-AUD-V6241",
    "Target audit adalah memastikan stok tercatat benar. Apa isi program kerja dan rekam bukti yang membantu pemeriksa berikutnya?",
    "Tulis tujuan, kriteria, metode dan langkah uji. Simpan populasi, sampel, sumber, hasil dan kesimpulan agar pekerjaan dapat ditelusuri."
  ],
  [
    "three-es",
    "SKB-AUD-V6237 SKB-AUD-V6243",
    "Pelatihan menggunakan biaya sesuai standar dan memproses peserta cepat, tetapi keterampilan peserta tidak naik. Dimensi mana yang gagal?",
    "Biaya input terkait ekonomi, perbandingan input dan keluaran terkait efisiensi, dan tercapainya keterampilan sasaran terkait efektivitas."
  ],
  [
    "continuous-test",
    "SKB-AUD-V6238 SKB-AUD-V6275",
    "Sistem membayar ribuan faktur tiap minggu. Tim ingin menandai nomor yang hilang dan kandidat pembayaran ganda. Bagaimana mulai?",
    "Uji urutan nomor dan buat pengujian duplikat dari atribut relevan. Lakukan berkala dan telusuri tanda anomali ke bukti sumber."
  ],
  [
    "audit-direction",
    "SKB-AUD-V6239 SKB-AUD-V6240",
    "Tes A mengambil bukti penerimaan lalu memeriksa apakah semua masuk buku. Tes B mengambil buku aset lalu mencari bendanya. Apa asersi masing-masing?",
    "Tes A mengikuti bukti ke catatan untuk kelengkapan. Tes B mengikuti catatan ke bukti fisik untuk keberadaan."
  ],
  [
    "root-cause-5c",
    "SKB-AUD-V6242",
    "Ditemukan transaksi tanpa persetujuan karena alur aplikasi memungkinkan langkah itu dilewati. Saran “tingkatkan ketelitian” dinilai lemah. Mengapa?",
    "Saran harus menargetkan sebab. Tambahkan kontrol yang mencegah transaksi lolos tanpa persetujuan dan uji efektivitasnya."
  ],
  [
    "audit-followup",
    "SKB-AUD-V6244",
    "Lembar latihan menetapkan jawaban tindak lanjut paling lambat 60 hari sejak laporan diterima. Laporan dibuat Senin dan diterima Kamis. Mulai kapan menghitung?",
    "Gunakan tanggal penerimaan yang dicatat, bukan tanggal dokumen disusun. Tambahkan jangka waktu sesuai satuan yang ditetapkan ketentuan."
  ],
  [
    "revenue-trail",
    "SKB-AUD-V6245",
    "Kas dari satu penerimaan tidak masuk pembukuan pada hari yang sama, dan setoran berikutnya digunakan menutupi selisih lama. Bukti apa yang dibandingkan?",
    "Rekonsiliasi bukti penerimaan, waktu catat, jumlah setoran dan rekening bank. Bedakan penerimaan yang tidak pernah dicatat dari penggunaan setoran berikutnya untuk menutup kekurangan."
  ],
  [
    "procurement-split",
    "SKB-AUD-V6247",
    "Beberapa pembelian sejenis dibuat berdekatan bagi kebutuhan yang sudah direncanakan bersama. Apa yang perlu diuji?",
    "Telusuri rencana awal, kesamaan kebutuhan, justifikasi pemisahan, dan tingkat persetujuan yang seharusnya. Kebetulan waktu saja belum membuktikan niat."
  ],
  [
    "audit-loss-basis",
    "SKB-AUD-V6248 SKB-AUD-V6249",
    "Kontrak membayar Rp60 juta untuk 30 unit identik. Pemeriksaan menemukan hanya 24 unit diterima dan enam tidak pernah diserahkan. Berapa nilai selisih pada simulasi ini?",
    "Nilai satu unit Rp2 juta. Volume kurang enam memberi Rp12 juta. Bedakan dari kasus seluruh pekerjaan fiktif."
  ],
  [
    "interview-evidence",
    "SKB-AUD-V6250",
    "Pemeriksa perlu meminta penjelasan tentang perbedaan stok tanpa menggiring jawaban. Bagaimana tahap wawancara dibangun?",
    "Siapkan fakta, jelaskan proses, minta narasi terbuka, konfirmasi rinci, tutup dengan ringkasan, dan evaluasi kecocokannya terhadap bukti."
  ],
  [
    "cut-off",
    "SKB-AUD-V6251",
    "Barang tiba Januari tetapi dokumen serah terima bertanggal Desember. Apa yang harus diuji auditor?",
    "Cocokkan waktu penerimaan nyata terhadap dokumen dan periode pencatatan. Periksa bukti independen dan otorisasi perubahan tanggal."
  ],
  [
    "fund-conditions",
    "SKB-AUD-V6257 SKB-AUD-V6268 SKB-AUD-V6269 SKB-AUD-V6270",
    "Pembayaran tahap berikutnya mensyaratkan bukti progres, laporan dan jaminan. Data fisik belum sesuai laporan. Apa yang diperiksa sebelum menyimpulkan?",
    "Cocokkan kondisi nyata dengan bukti, batas anggaran, dan syarat tiap dokumen. Catat syarat yang belum dipenuhi beserta prosedur klarifikasi dan tindak lanjut."
  ],
  [
    "mus-tainting",
    "SKB-AUD-V6271",
    "Item tercatat Rp80 juta tetapi diaudit Rp60 juta. Interval sampling Rp200 juta. Berapa proyeksi salah saji sederhana untuk item di bawah interval?",
    "Salah saji Rp20 juta, tainting 20/80 = 25%. Proyeksi 25% × Rp200 juta = Rp50 juta sebelum penyesuaian lain."
  ],
  [
    "benford-screen",
    "SKB-AUD-V6274",
    "Dataset berisi gaji dengan beberapa nilai tarif tetap dan pengeluaran berjumlah bebas. Mengapa tidak langsung menguji seluruh digit pertama sebagai satu kelompok?",
    "Tarif yang dibatasi tidak selalu cocok dengan asumsi distribusi Benford. Nilai kelayakan tiap kelompok dan perlakukan penyimpangan sebagai sinyal untuk pemeriksaan."
  ],
  [
    "star-interview",
    "SKB-AUD-V6259 SKB-AUD-V6261 SKB-AUD-V6276",
    "Asesor meminta contoh saat Anda mengoreksi laporan yang mendekati tenggat. Bagaimana memberi jawaban yang dapat dinilai?",
    "Uraikan situasi, tugas, tindakan spesifik yang Anda lakukan, dan hasil yang dapat ditunjukkan. Sebutkan pelajaran yang relevan bila diminta."
  ],
  [
    "disagree-with-evidence",
    "SKB-AUD-V6262",
    "Ketua tim menafsir ketentuan berbeda dan tenggat sudah dekat. Apa cara menyampaikan keberatan?",
    "Ringkas dasar tafsir, rujukan yang berlaku dan dampaknya. Diskusikan melalui jalur profesional dan simpan jejak keputusan."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Definisikan tujuan pemeriksaan. Pilih bukti, kriteria, dan langkah uji yang menjawabnya.", example, solution);
    assign(kind, questions);
  }
})();
