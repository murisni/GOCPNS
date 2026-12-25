/* Simulasi orisinal Auditor Ahli Pertama. Rujukan materi jabatan terakhir
   yang diverifikasi: materi pokok CAT BPKP, seleksi TA 2024. */
(() => {
  const refs = window.CPNSAuditorTI.sources;
  const buckets = [];
  function section(auditorSkill, sub, source, rows) {
    for (const [q, best, alternatives, explanation] of rows) {
      const i = buckets.length;
      const offset = [2,4,1,0,3][i % 5];
      const rotate = items => items.slice(offset).concat(items.slice(0,offset));
      const scores = rotate([5,0,0,0,0]);
      buckets.push({
        id: 'SKB-AUD-CAD26-' + String(i + 1).padStart(3,'0'),
        category: 'SKB', examType: 'SKB', auditorCase: true, auditorSkill, sub, q,
        options: rotate([best, ...alternatives]), scores, ans: scores.indexOf(5),
        explanation, source: (source || refs.cat)[1], level: 'HOTS',
        measureOnly: true, auditorMeasureOnly: true
      });
    }
  }
  section('standar-etika','SAIPI dan Kode Etik',refs.saipi,[
    ['Auditor pernah merancang matriks persetujuan aplikasi ketika bertugas di unit operasional. Kini APIP akan menilai efektivitas persetujuan yang sama. Ketua tim ingin mempertahankannya sebagai satu-satunya evaluator karena memahami sistem. Apa tindakan paling tepat?',
      'Ungkap potensi gangguan objektivitas dan alihkan penilaian serta simpulan kontrol kepada auditor yang independen.',
      ['Minta evaluator tersebut menandatangani pernyataan integritas sebelum bekerja.','Gunakan hasilnya dan minta satu anggota dari unit pengelola meninjau ulang.','Batasi laporan pada periode sesudah auditor pindah ke APIP tanpa mengubah penugasan.','Gunakan skor otomatis aplikasi agar keterlibatan sebelumnya tidak perlu diungkapkan.'],
      'Auditor menilai hasil kerjanya sendiri. Kompetensi teknis dapat dimanfaatkan dengan menjaga penilaian dan kesimpulan pada pihak yang independen dari desain.'],
    ['Salah satu bank menolak konfirmasi saldo proyek. Saldo material dan tim gagal memperoleh dokumen pengganti yang andal. Pimpinan proyek menyatakan angka pasti benar dan tenggat pelaporan besok. Apa perlakuan terbaik?',
      'Dokumentasikan keterbatasan bukti, komunikasikan pengaruhnya terhadap ruang lingkup dan batasi simpulan.',
      ['Nyatakan saldo wajar dengan catatan bahwa konfirmasi masih ditunggu.','Laporkan salah saji sebesar seluruh saldo karena tidak ada bukti eksternal.','Gunakan pernyataan pimpinan sebagai pengganti penuh dan beri tanggal tindak lanjut.','Ganti konfirmasi dengan pemeriksaan satu saldo rekening lain yang kurang material.'],
      'Ketiadaan bukti memadai membatasi simpulan. Bukti yang tidak diperoleh tidak membuktikan seluruh saldo salah.'],
    ['Seorang auditor mendapat telepon pejabat pemilik kegiatan sesudah rapat penutupan. Pejabat menawarkan bantuan karier jika temuan penting ditulis sebagai catatan informal. Apa prioritas auditor?',
      'Tolak tawaran, dokumentasikan intervensi, dan komunikasikan melalui jalur pengawasan yang berwenang.',
      ['Pertahankan temuan dan tunggu sampai laporan terbit sebelum menyimpan dokumentasi telepon.','Minta anggota tim lain berbicara sendiri dengan pejabat agar fakta dapat disepakati.','Turunkan status temuan dan masukkan dampaknya dalam catatan yang dibatasi.','Kirim informasi telepon ke semua pemangku kepentingan agar ada saksi bersama.'],
      'Upaya memengaruhi hasil perlu ditangani melalui jalur yang sah. Dokumentasi memelihara jejak keputusan dan penolakan menjaga objektivitas.'],
    ['Seorang narasumber memberi data pribadi yang relevan untuk lima transaksi uji. Penyelia meminta berkas sumber utuh diunggah ke folder seluruh unit untuk memudahkan reviu. Bagaimana auditor menjaga kerahasiaan dan keterujian?',
      'Simpan bukti asli dengan akses terbatas dan tautkan kutipan minimum yang diperlukan di kertas kerja reviu.',
      ['Unggah data utuh ke folder umum dengan peringatan agar tautan tidak diteruskan.','Hapus sumber setelah menyalin angka total ke laporan akhir.','Ganti nomor transaksi dengan inisial dan lepaskan semua rujukan ke bukti aslinya.','Simpan hanya hasil wawancara yang sudah diringkas agar data tidak perlu dikelola.'],
      'Bukti asli harus dapat ditelusuri. Pembatasan akses dan pengurangan data pada salinan reviu menekan paparan tanpa menghilangkan keterujian.'],
    ['Sebuah program mengubah target setelah sebagian periode berjalan. Surat perubahan berlaku sejak tanggal terbit. Tim membandingkan seluruh periode dengan target baru. Apa koreksi yang paling dapat dipertanggungjawabkan?',
      'Gunakan kriteria yang berlaku untuk masing-masing periode dan jelaskan dampak perubahan pada keterbandingan.',
      ['Gunakan target terakhir untuk seluruh periode karena merupakan ketentuan yang paling mutakhir.','Gunakan target pertama untuk semua transaksi demi konsistensi antarbulan.','Ambil rata-rata kedua target sebagai kriteria tunggal pemeriksaan.','Abaikan perbandingan dengan target karena ukuran kinerja sempat berubah.'],
      'Kriteria harus relevan pada saat kondisi dinilai. Membagi periode mengikuti tanggal efektif dan memungkinkan pembaca memahami pergeseran target.']
  ]);
  section('assurance-consulting','Asurans dan Konsultansi',refs.cat,[
    ['Kepala unit meminta APIP memilih batas persetujuan pembayaran dan menjadi pejabat yang menandatangani pelaksanaannya. Penugasan disepakati sebagai konsultansi. Bagaimana ketua tim membatasi perannya?',
      'Sajikan penilaian atas beberapa batas persetujuan dan dokumentasikan keputusan serta kepemilikan kontrol pada manajemen.',
      ['Tetapkan batas berdasarkan analisis auditor dan minta manajemen menandatangani hasilnya.','Ambil alih persetujuan hanya selama masa uji coba agar kontrol berjalan.','Pilih batas dan simpan tanggung jawab di APIP hingga audit efektivitas berikutnya.','Batalkan seluruh konsultansi karena tim akan memberi masukan tentang rancangan pengendalian.'],
      'Konsultansi mencakup masukan tanpa mengambil tanggung jawab manajemen atas desain akhir dan pelaksanaan kontrol.'],
    ['APIP sebelumnya memfasilitasi lokakarya kontrol pengaduan. Manajemen memilih dan menetapkan kontrol sendiri. Setahun kemudian ada usulan penugasan asurans atas kontrol tersebut. Apa tindak lanjut paling tepat?',
      'Evaluasi keterlibatan sebelumnya dan tetapkan pengamanan objektivitas penugasan, termasuk penugasan personel yang sesuai.',
      ['Larangan evaluasi permanen berlaku untuk setiap proses yang pernah dibahas dengan APIP.','Tidak perlu menilai objektivitas karena manajemen yang menandatangani dokumen.','Ganti asurans dengan konsultansi agar dapat langsung menyimpulkan efektivitas.','Minta fasilitator menilai sendiri hasilnya dan gunakan survei peserta sebagai validasi tunggal.'],
      'Penilaian peran sebelumnya menentukan pengamanan. Masukan konsultansi dan pengambilan keputusan operasional mempunyai tingkat risiko objektivitas yang berbeda.'],
    ['Surat tugas menyebut “beri keyakinan atas efektivitas verifikasi”. Dalam pelaksanaan, tim hanya memfasilitasi penyusunan daftar risiko tanpa menguji desain atau operasi kontrol. Apa keluaran yang dapat dipertanggungjawabkan?',
      'Sesuaikan ruang lingkup dan komunikasikan keluaran sebagai fasilitasi dengan keterbatasan, atau lakukan pengujian yang memadai sebelum memberi keyakinan.',
      ['Beri simpulan efektif bersyarat karena manajemen telah menyetujui daftar risiko.','Beri keyakinan wajar dengan menggabungkan opini para peserta lokakarya.','Laporkan bahwa seluruh kontrol tidak efektif karena belum diuji.','Gunakan daftar risiko sebagai KKA pengujian operasi selama ditandatangani peserta.'],
      'Bukti fasilitasi tidak cukup untuk menilai efektivitas. Bentuk simpulan harus mengikuti prosedur serta bukti yang benar-benar diperoleh.'],
    ['Setelah temuan pengendalian, direktur meminta APIP menutup rekomendasi karena instruksi perbaikan sudah ditandatangani. Risiko berulang tinggi. Bagaimana menilai penyelesaian rekomendasi?',
      'Verifikasi penerapan dan efektivitas tindakan secara proporsional melalui bukti operasional.',
      ['Tutup rekomendasi berdasarkan persetujuan rencana aksi yang sudah formal.','Tutup rekomendasi setelah kepala unit menyatakan risiko telah turun.','Tunda semua penilaian hingga audit penuh berikutnya tanpa meninjau risiko saat ini.','Tutupi kelemahan dengan mengganti bobot temuan menjadi temuan administratif.'],
      'Dokumen kebijakan membuktikan adanya instruksi. Penutupan berisiko tinggi perlu bukti tindakan telah berjalan dan mengatasi masalah yang ditemukan.'],
    ['Tim konsultansi membuat model penilaian risiko untuk dua alternatif kebijakan. Pengguna lain meminta model itu diterbitkan sebagai sertifikasi bahwa alternatif terpilih patuh. Apa respons auditor?',
      'Jelaskan tujuan dan batas model serta sarankan asurans dengan kriteria kepatuhan dan bukti terpisah apabila dibutuhkan.',
      ['Terbitkan sertifikasi selama model sudah disetujui pimpinan unit.','Pilih alternatif dengan risiko terendah dan beri opini kepatuhan setelah diskusi.','Hilangkan asumsi dari model agar dapat dibaca sebagai penilaian yang pasti.','Sertifikasi hanya komponen yang paling mudah diperiksa tanpa mengubah kebutuhan penugasan.'],
      'Model konsultansi membantu memilih tindakan. Sertifikasi kepatuhan memerlukan penugasan yang dirancang dan dibuktikan untuk tujuan tersebut.']
  ]);
  section('rencana-audit','Audit Universe dan Program',refs.cat,[
    ['Satu layanan baru berbagi pusat autentikasi dan antrean transaksi dengan lima unit lama. Rencana tahunan memakai daftar unit organisasi dan layanan baru belum memiliki unit tersendiri. Bagaimana audit universe perlu diubah?',
      'Masukkan layanan lintas unit dan ketergantungan bersama sebagai objek yang dapat dinilai risikonya.',
      ['Gunakan entitas organisasi yang ada karena sebuah layanan belum tentu dapat diaudit.','Tambahkan bagian pengadaan saja karena kontrak infrastrukturnya tercatat di sana.','Bagi layanan baru ke lima unit lalu buang informasi tentang dependensi bersama.','Jadwalkan pemeriksaan pusat data tanpa menilai proses bisnis yang memakai autentikasinya.'],
      'Audit universe dapat memuat proses atau layanan lintas organisasi. Dependensi bersama menentukan cakupan risiko dan mengurangi pemeriksaan parsial.'],
    ['Sebelum audit belanja lapangan dimulai, laporan menunjukkan proses pembayaran dipindahkan ke penyedia jasa. Audit terakhir hanya menilai pengadaan internal. Apa penyesuaian perencanaan pertama?',
      'Petakan aliran transaksi dan hak akses bukti lintas organisasi, lalu nilai ulang risiko serta sasaran penugasan.',
      ['Pertahankan program lama dan tambah satu wawancara penyedia di akhir.','Tetapkan kontrak penyedia sebagai satu-satunya objek meski tujuan audit terkait pembayaran.','Mulai mengambil sampel internal sebelum mendokumentasikan perubahan proses.','Tangguhkan audit sampai penyedia menawarkan seluruh data secara sukarela.'],
      'Perubahan pemrosesan mengubah populasi, pengendalian, dan kecukupan akses bukti. Rancangan uji perlu mengikuti pemahaman proses yang baru.'],
    ['Tujuan audit ialah menilai apakah perubahan alamat rekening sah sebelum pembayaran. Program hanya meminta auditor mencocokkan nilai transfer dengan faktur. Langkah apa yang mengisi kesenjangan tujuan secara langsung?',
      'Telusuri perubahan rekening menuju permintaan, verifikasi pemilik, persetujuan, dan cap waktu dibanding pelepasan pembayaran.',
      ['Perbesar jumlah faktur dan tetap bandingkan nilainya dengan mutasi bank.','Uji apakah jumlah seluruh faktur sesuai total saldo akhir buku besar.','Wawancarai bendahara dan catat apakah persetujuan lisan biasa dilakukan.','Telusuri berkas pengadaan hingga berita acara serah terima untuk semua transaksi.'],
      'Program perlu memperoleh bukti tentang identitas, otorisasi, dan urutan persetujuan rekening. Kesesuaian jumlah belum menyentuh risiko tujuan audit.'],
    ['APIP punya 280 jam. Area A berisiko tinggi dan punya audit eksternal terkini dengan bukti yang dapat diakses. Area B sedikit lebih rendah, belum pernah diaudit, dan layanan kritis. Apa dasar penentuan alokasi terbaik sebelum rencana disahkan?',
      'Nilai risiko tersisa dan keandalan serta cakupan audit eksternal, lalu prioritaskan celah penjaminan yang paling berisiko.',
      ['Dahulukan area A menggunakan skor risiko inheren saja.','Keluarkan area A sepenuhnya karena pernah diperiksa pihak eksternal.','Bagi jam sama agar kedua area memiliki cakupan yang terlihat seimbang.','Jadwalkan area B hanya karena usianya lebih muda dari objek A.'],
      'Keputusan mempertimbangkan risiko dan cakupan penjaminan yang sudah ada. Reviu kualitas sumber lain membantu mencegah duplikasi sekaligus melindungi area yang belum teruji.'],
    ['Saat survei pendahuluan ditemukan beberapa aplikasi cabang juga mengirim data lewat saluran manual. Kerangka sampel hanya mencakup transaksi aplikasi utama. Apa langkah sebelum pengujian?',
      'Tentukan seluruh sumber populasi sesuai sasaran, rekonsiliasi kelengkapannya, dan pisahkan aliran manual jika risikonya berbeda.',
      ['Pertahankan populasi terpusat dan sebut jumlah cabang dalam catatan keterbatasan saja.','Ambil transaksi manual yang kebetulan tersedia dan gabungkan dengan sampel tanpa menyesuaikan kerangka.','Pakai rata-rata volume aplikasi pusat untuk mengestimasi jumlah transaksi manual.','Audit dokumen prosedur manual dan abaikan transaksi sebab tidak memakai aplikasi utama.'],
      'Sampel yang baik bergantung pada kerangka lengkap serta penilaian perbedaan risiko. Populasi manual dapat membutuhkan strata atau prosedur yang berbeda.']
  ]);
  section('grc','Tata Kelola, Risiko dan Pengendalian',refs.spip,[
    ['Bagian operasi menolak menjadi pemilik risiko karena APIP membantu menyusun indeks risiko. Komite ingin APIP menandatangani keputusan menerima risiko sisa. Apa pembagian tanggung jawab yang tepat?',
      'Manajemen memiliki serta memutuskan respons terhadap risiko, sementara APIP menilai proses dan memberi masukan independen.',
      ['Bagian operasi mengelola kontrol dan APIP menyetujui seluruh risiko sisa yang material.','Komite menyerahkan risiko kepada APIP sampai unit operasi mendapat anggaran.','Petugas kepatuhan memutuskan menerima risiko sebagai pengganti pemilik proses.','Semua risiko dialihkan ke penyedia teknologi karena sistem pihak ketiga menjadi penyebab.'],
      'Kepemilikan risiko tetap pada manajemen sesuai kewenangannya. Audit independen memberi keyakinan serta rekomendasi tanpa mengesahkan pengambilan risiko operasional.'],
    ['Layanan mengukur waktu rata-rata. Sejak awal tahun, banyak berkas lama tercatat sebagai ditutup lalu dibuka dengan nomor baru. Rata-rata membaik, sedangkan warga melaporkan keterlambatan. Reviu tata kelola yang paling tepat ialah …',
      'Telusuri riwayat pembukaan ulang dan bandingkan umur sejak permohonan pertama dengan standar layanan.',
      ['Gunakan median waktu dari data terbaru untuk mengurangi pengaruh nilai pencilan.','Tambahkan data keluhan sebagai catatan kualitatif tanpa menguji definisi waktu.','Hitung waktu hanya untuk jenis permohonan yang tidak pernah dibuka ulang.','Jadikan perbaikan rata-rata sebagai bukti kontrol kinerja telah efektif.'],
      'Identitas baru memutus pengukuran umur. Penelusuran ke permohonan pertama menguji apakah kinerja yang dilaporkan mencerminkan pengalaman warga.'],
    ['Belanja darurat memungkinkan persetujuan setelah kejadian. Aturan mensyaratkan alasan, batas biaya dan pengesahan paling lambat 24 jam. Dashboard hanya menunjukkan jumlah transaksi darurat. Kontrol pemantauan mana paling berguna?',
      'Tandai transaksi tanpa alasan, di atas batas, atau lewat 24 jam dan tugaskan penelaahan pengecualian.',
      ['Tetapkan batas persentase transaksi darurat per bulan dan abaikan kelengkapan kasus.','Cocokkan jumlah transaksi darurat dengan tahun sebelumnya tanpa melihat waktu persetujuan.','Minta semua petugas menandatangani komitmen setiap bulan.','Catat transaksi lewat batas waktu saja selama biaya akhirnya dibayar penuh.'],
      'Pengendalian pemantauan harus menangkap penyimpangan dari semua syarat yang membuat pengecualian sah dan menentukan siapa yang menindaklanjuti.'],
    ['Komite mencatat risiko kegagalan integrasi sebagai rendah setelah kontrak mencantumkan denda. Ada ketergantungan pada satu penyedia dan simulasi pemulihan belum dilakukan. Bagaimana menilai risiko residual?',
      'Periksa dampak denda dan kemampuan pemulihan secara terpisah dan nilai risiko tersisa dengan bukti pengujian.',
      ['Pindahkan seluruh risiko ke penyedia karena denda melindungi pemilik kontrak.','Pertahankan risiko rendah bila tidak ada insiden selama dua bulan.','Nilai risiko residual sama dengan inheren karena denda tidak pernah bisa mengurangi risiko.','Gunakan nominal denda sebagai proksi tunggal dampak kegagalan layanan.'],
      'Denda dapat menekan satu jenis dampak. Kontinuitas layanan bergantung pada kemampuan pemulihan yang perlu dibuktikan dengan pengujian.'],
    ['Dua pusat layanan mempunyai kendala yang berbeda. Kepala kantor ingin menerapkan satu batas toleransi downtime agar laporan rapi. Proses A melayani darurat, proses B menjadwalkan layanan rutin. Apa argumentasi auditor?',
      'Tetapkan toleransi berdasarkan tujuan dan dampak tiap layanan, kemudian pantau tiap toleransi dengan ukuran konsisten.',
      ['Tetapkan batas sama berdasarkan median downtime sepanjang tahun.','Gunakan toleransi pusat yang paling longgar agar laporan tidak bias karena kapasitas.','Seragamkan batas dan kecualikan proses darurat dari pengukuran saat insiden.','Gunakan batas paling ketat pada semua proses tanpa menilai biaya dan konsekuensi.'],
      'Perbedaan dampak terhadap tujuan harus tercermin pada toleransi. Metode pengukuran tetap dapat konsisten untuk mendukung perbandingan yang adil.']
  ]);
  section('fraud','Indikasi Fraud dan Bukti',refs.cat,[
    ['Pola faktur menunjukkan enam pembayaran kepada tiga vendor dengan rekening yang sama. Dua vendor mungkin memakai agen pembayaran resmi. Bagaimana auditor menangani indikasi awal?',
      'Amankan data dan verifikasi hubungan rekening, dokumen dasar, serta penerima manfaat sebelum eskalasi sesuai prosedur.',
      ['Klasifikasikan keenam pembayaran sebagai kerugian karena nomor rekening berulang.','Minta vendor bersepakat memberi klarifikasi bersama sebagai satu-satunya bukti.','Abaikan pola jika semua faktur telah memperoleh persetujuan sistem.','Hentikan pelaporan karena agen pembayaran dapat menjadi penjelasan yang sah.'],
      'Rekening bersama adalah indikator yang perlu diverifikasi. Bukti perlu membedakan praktik yang sah dari pembayaran yang dialihkan.'],
    ['Pengaduan anonim menunjuk pejabat tertentu. Berkas digital terkait akan terhapus terjadwal malam ini. Auditor belum diberi mandat investigasi penuh. Apa tindakan awal yang tepat?',
      'Minta pengamanan bukti melalui pejabat berwenang dan dokumentasikan disposisi serta batas penugasan.',
      ['Hubungi pejabat terlapor untuk meminta salinan berkas dari akun pribadinya.','Sebarkan pengaduan ke seluruh unit agar setiap orang membuat salinan sendiri.','Tunggu surat tugas investigasi lengkap sebelum mengomunikasikan risiko penghapusan.','Ubah jadwal hapus sendiri pada sistem produksi tanpa persetujuan untuk menghindari keterlambatan.'],
      'Preservasi melalui otoritas yang sah menjaga bukti tetap tersedia tanpa memperluas kewenangan auditor atau memperingatkan pihak yang dilaporkan.'],
    ['Empat transaksi pada akhir bulan melampaui batas wajar dan dicatat oleh operator berbeda. Log akses menunjukkan semuanya berasal dari satu akun umum. Langkah uji yang paling mendukung identifikasi pelaku tindakan ialah …',
      'Padukan log perangkat dan sesi, jadwal petugas, serta sumber independen yang mendukung atribusi dan jaga jejak bukti.',
      ['Anggap operator yang tercatat pada jurnal masing-masing sebagai pelaku.','Gunakan alamat jaringan sebagai identitas orang tanpa pengujian tambahan.','Nyatakan kepala unit sebagai pelaku karena ia bertanggung jawab atas akun umum.','Ambil pernyataan satu operator dan abaikan informasi tentang waktu sesi lainnya.'],
      'Akun bersama melemahkan atribusi. Kesesuaian beberapa bukti identitas yang independen memperkuat kesimpulan mengenai tindakan tertentu.'],
    ['Petugas sudah menyalin bukti dugaan pemalsuan ke flash drive. Berkas sumber hanya dapat diakses baca. Untuk mempertahankan keterlacakan, apa pengamanan bukti yang paling baik?',
      'Catat asal dan waktu pengambilan, pertahankan salinan induk terlindung, dan rekam pengalihan serta pemeriksaan integritas.',
      ['Datakan nama berkas hasil salinan dan langsung edit metadata agar memuat nomor kasus.','Kirim salinan melalui aplikasi pesan untuk memperoleh cap waktu dari server.','Gunakan salinan kerja yang sama oleh semua penelaah agar perubahan terlihat langsung.','Cetak seluruh dokumen lalu lepaskan salinan digital yang masih mengandung metadata.'],
      'Keterlacakan ditopang asal, waktu, penguasaan, dan bukti integritas. Pemisahan salinan induk dari salinan kerja mengurangi risiko perubahan.'],
    ['Konsultan menyerahkan berkas kehadiran dengan tiga pola tanda tangan identik. Manajer menyatakan hal itu akibat formulir otomatis. Bukti mana yang paling relevan untuk membedakan kehadiran nyata dari daftar fiktif?',
      'Bandingkan entri dengan akses lokasi atau pertemuan, konfirmasi peserta secara independen, dan periksa dasar pengisian formulir.',
      ['Uji konsistensi format tanda tangan pada semua lampiran tanpa melacak kehadiran.','Minta manajer menandatangani ulang dokumen dengan format manual.','Bandingkan total biaya dengan plafon kontrak dan simpulkan bila sesuai.','Tingkatkan sampel pola tanda tangan tetapi gunakan dokumen dari pembuat yang sama.'],
      'Bukti berbeda asal menjawab pertanyaan apakah kehadiran terjadi. Pola tanda tangan hanya memberikan alasan untuk memperluas uji.']
  ]);
  section('proses-risiko','Proses Bisnis dan Risiko Audit',refs.cat,[
    ['Barang dapat diterima setelah pemeriksaan mutu tetapi tanggal penerimaan di sistem diisi dari tanggal faktur. Terjadi lonjakan pencatatan di akhir tahun. Langkah mana paling tepat untuk menguji pemisahan periode?',
      'Cocokkan penerimaan di kedua sisi tanggal tutup buku dengan bukti pemeriksaan mutu, penyerahan, dan pencatatannya.',
      ['Ambil transaksi terbesar dari faktur setahun dan periksa apakah totalnya tepat.','Bandingkan volume faktur bulan terakhir dengan rencana pengadaan.','Konfirmasi saldo vendor tanpa menelusuri tanggal penyerahan.','Lakukan pemeriksaan fisik akhir tahun tanpa mencari bukti tanggal peralihan.'],
      'Uji cut-off menggunakan peristiwa substantif dan pencatatan di sekitar batas periode. Tanggal faktur semata belum membuktikan saat penerimaan.'],
    ['Pemeriksaan pembayaran menemukan dokumen persetujuan lengkap. Namun sistem memungkinkan petugas mengubah rekening setelah persetujuan sampai berkas dikirim ke bank. Kontrol mana langsung menurunkan risiko perubahan tak sah?',
      'Batalkan status persetujuan bila rekening berubah dan wajibkan verifikasi independen sebelum pelepasan kembali.',
      ['Tambah persetujuan kedua sebelum rekening bisa dimasukkan untuk pertama kali.','Blokir perubahan nominal setelah pembayaran masuk jurnal.','Cetak daftar perubahan rekening mingguan setelah dana dikirim.','Cocokkan total daftar transfer dengan pengeluaran agar tak ada perbedaan nominal.'],
      'Perubahan data sensitif setelah otorisasi harus memicu otorisasi ulang sebelum pencairan. Rekonsiliasi nominal saja tidak mendeteksi pengalihan penerima.'],
    ['Unit menghitung bahwa 98% akun istimewa direviu. Sampel menunjukkan akun yang memiliki dua peran muncul dua kali pada daftar “sudah direviu”. Apa kelemahan pengukuran yang terutama perlu diperiksa?',
      'Cocokkan daftar akun unik dan periksa cakupan setiap hak yang masih aktif serta perlakuan akun dengan banyak peran.',
      ['Buang seluruh peran ganda dari populasi agar setiap akun berkaitan dengan satu peninjau.','Gunakan jumlah baris persetujuan sebagai ukuran cakupan karena data itu paling mudah diaudit.','Ambil persentase terendah di setiap unit dan jadikan angka organisasi.','Bandingkan jumlah tanda tangan dengan jumlah pemilik akun tanpa memeriksa status hak.'],
      'Satuan ukur yang berbeda membuat tingkat cakupan bias. Ketertelusuran dari akun ke semua hak aktif menguji apakah reviu benar-benar mencakup risiko.'],
    ['Berkas aduan masuk dari web dan telepon. Seluruh ringkasan dashboard bersumber dari web, sedangkan telepon dipindahkan mingguan oleh petugas. Mana uji kelengkapan paling langsung?',
      'Pilih sampel dari log telepon independen dan telusuri ke entri akhir serta waktu pencatatannya.',
      ['Pilih sampel dari dashboard dan cocokkan ke berkas web sumber.','Reviu ketepatan kolom ringkasan untuk setiap pengaduan yang tampil di web.','Bandingkan jumlah rata-rata web dengan laporan dashboard tahun lalu.','Uji apakah petugas dapat mendemonstrasikan input satu panggilan baru.'],
      'Arah pengujian kelengkapan berjalan dari populasi sumber ke laporan. Memulai dari dashboard tidak dapat melihat aduan yang hilang dari tampilan.'],
    ['Prosedur aktivasi insentif mewajibkan persetujuan awal. Pengecualian bagi keadaan darurat tersedia tetapi tidak punya kode di sistem. Apa langkah terbaik untuk memahami risiko bypass?',
      'Petakan jalur normal dan jalur pengecualian dengan contoh nyata lalu telusuri titik persetujuan dan pengendalian pengganti.',
      ['Uji persetujuan atas sampel biasa dan anggap kasus darurat memakai alur yang sama.','Wawancarai penulis SOP tanpa melihat transaksi yang mencatat pengecualian.','Hapus keadaan darurat dari sasaran karena belum ada kode yang dapat difilter.','Gunakan perbandingan biaya antarcabang sebagai pengganti pemetaan proses.'],
      'Walk-through pengecualian menunjukkan urutan kerja nyata dan tempat kontrol dapat terlewati. Pengendalian pengganti perlu dinilai dari bukti operasional.']
  ]);
  section('penerapan-metode','Penerapan Metodologi Audit',refs.cat,[
    ['Tim mengambil sampel terarah karena kasus bernilai tinggi lebih berisiko. Di sampel itu, 40% dokumen terlambat. Pimpinan meminta auditor mengalikan 40% dengan seluruh populasi. Bagaimana analisis yang tepat?',
      'Laporkan tingkat pada sampel terarah dan rancang sampel probabilitas jika diperlukan estimasi populasi.',
      ['Proyeksikan angka 40% karena transaksi bernilai tinggi mewakili dampak terbesar.','Proyeksikan angka hanya pada populasi kecil setelah mengurangi transaksi ekstrem.','Ganti 40% dengan median lintas cabang untuk menghilangkan bias pemilihan.','Nyatakan angka 40% sebagai batas bawah pasti untuk seluruh populasi.'],
      'Sampel dengan pemilihan sengaja mendukung identifikasi kasus dan pola. Estimasi populasi memerlukan rancangan yang memberikan dasar inferensi yang sah.'],
    ['Laporan manajemen menghasilkan 1.200 tiket tertutup. Data transaksi mentah memuat tiket dengan status dibuka ulang dan perubahan zona waktu. Apa pekerjaan prioritas sebelum memakai angka sebagai bukti?',
      'Uji aturan penarikan dan definisi status, rekonsiliasi ke sumber, dan telusuri rekaman lintas batas tanggal.',
      ['Cocokkan angka 1.200 dengan surat pengantar dan tandai laporan sebagai bukti resmi.','Ambil sampel tiket tertutup dari laporan lalu abaikan pembukaan ulang.','Bandingkan tren tahun lalu untuk meyakinkan kestabilan indikator.','Hapus cap waktu dari alat analisis agar variasi zona waktu tidak menyebabkan selisih.'],
      'Keandalan data perlu dinilai pada ekstraksi dan definisi. Zona waktu dan transisi status dapat mengubah populasi serta periode yang diteliti.'],
    ['Satu kontrol baru efektif sejak September. Efektivitas dinilai dari gabungan Januari–Desember tanpa memisahkan periode kontrol. Apa rancangan ulang terbaik?',
      'Evaluasi implementasi serta operasi pada periode yang relevan; laporkan secara terpisah pengendalian sebelumnya dan sesudah perubahan.',
      ['Hapus seluruh bulan sebelum perubahan dan gambarkan hasil sebagai efektivitas sepanjang tahun.','Perbanyak sampel awal tahun agar ukuran periode panjang menutup anomali.','Nilai kontrol berdasarkan dokumen final dan gunakan sampel gabungan untuk bukti pendukung.','Gunakan transaksi Desember saja dan generalisasikan hasilnya ke seluruh tahun.'],
      'Kontrol yang berganti menghasilkan periode atau populasi uji berbeda. Simpulan harus sesuai dengan kapan desain tersebut benar-benar berlaku.'],
    ['Pemilik gudang menampilkan persediaan terhitung sesuai kartu stok. Pemeriksaan terjadwal telah diumumkan sebulan sebelumnya. Uji tambahan apa yang paling membantu memvalidasi saldo pada tanggal pelaporan?',
      'Uji mutasi antara tanggal hitung dan tanggal pelaporan serta telusuri sampel dari lantai ke daftar maupun dari daftar ke lantai.',
      ['Ulangi penghitungan pada kartu yang sama setelah diminta konfirmasi pengelola.','Jadikan kesesuaian dengan kartu sebagai bukti penuh atas kuantitas dan kelengkapan.','Konfirmasi jadwal penghitungan ke seluruh gudang dan bandingkan dengan tahun lalu.','Bandingkan nilai persediaan dengan anggaran tanpa inspeksi fisik tambahan.'],
      'Dua arah pengujian mendukung keberadaan dan kelengkapan. Penelusuran mutasi menghubungkan hasil hitung dengan tanggal yang menjadi sasaran.'],
    ['Dua wawancara menyebut kontrol selalu dilakukan. Log independen menunjukkan beberapa hari tidak ada jejak. Petugas mengatakan proses manual digunakan ketika aplikasi mati. Apa prosedur lanjutan?',
      'Periksa kejadian gangguan dan bukti manual bertanggal, lalu rekonsiliasi ke peristiwa tanpa log.',
      ['Utamakan wawancara karena dua petugas menyatakan hal yang sama.','Anggap semua hari tanpa log sebagai kontrol tidak berjalan tanpa memeriksa saluran manual.','Terima catatan prosedur alternatif sebagai bukti pelaksanaan pada semua hari.','Ambil ulang sampel hanya dari hari aplikasi berjalan agar bukti sejenis.'],
      'Bukti yang saling bertentangan perlu direkonsiliasi. Catatan bertanggal dapat menunjukkan apakah mekanisme alternatif beroperasi pada kejadian tertentu.']
  ]);
  section('buku-audit-kka','Buku Audit dan Kertas Kerja',refs.cat,[
    ['Reviu mendapati simpulan “persetujuan efektif” pada KKA dan 28 tangkapan layar. Tidak ada daftar populasi, prosedur, atau hubungan tangkapan layar dengan sampel. Perbaikan yang paling penting ialah …',
      'Cantumkan sumber populasi, kriteria dan metode pemilihan, langkah uji, hasil setiap sampel, dan referensi ke bukti.',
      ['Berikan nomor halaman untuk tangkapan layar dan tandatangani pernyataan kelengkapan.','Tambahkan ulang kesimpulan di lembar sampul serta daftar nama pemeriksa.','Pindahkan tangkapan layar ke laporan agar pembaca dapat menarik kesimpulan sendiri.','Ganti tangkapan layar dengan ringkasan naratif dari ketua tim.'],
      'KKA harus memungkinkan penelaah menelusuri pekerjaan dari tujuan dan kriteria sampai bukti, hasil, dan simpulan.'],
    ['Setelah KKA disetujui, auditan menyerahkan bukti baru yang membantah salah satu kondisi dalam draf laporan. Apa penanganan dokumentasi yang terbaik?',
      'Tambahkan bukti dan analisis melalui perubahan yang tercatat, dokumentasikan dampak pada simpulan, lalu lakukan reviu ulang.',
      ['Ganti KKA diam-diam agar jejak yang keliru tidak tertinggal.','Pertahankan KKA dan perbaiki laporan tanpa menambahkan bukti baru ke arsip.','Taruh lampiran baru di folder terpisah tanpa tautan untuk melindungi versi yang disetujui.','Tunda penyesuaian sampai siklus audit berikutnya karena reviu telah selesai.'],
      'Bukti relevan harus dipertimbangkan sebelum laporan akhir. Pengendalian versi dan reviu mengamankan kronologi perubahan.'],
    ['Satu temuan menghubungkan pembelian darurat dengan kenaikan biaya 18%. KKA hanya membandingkan harga rata-rata dua kelompok dengan spesifikasi berbeda. Apa catatan reviu yang paling tepat?',
      'Minta uji pembanding yang sepadan dan revisi atau batasi estimasi sampai perbedaan spesifikasi dijelaskan.',
      ['Setujui estimasi karena kedua kelompok dibayar oleh unit yang sama.','Pindahkan perhitungan ke lampiran tetapi pertahankan dampak 18% pada simpulan.','Gunakan selisih harga terendah tiap kelompok sebagai pembanding tanpa menilai spesifikasi.','Hapus semua data harga dari KKA dan pertahankan kesimpulan kualitatif bahwa ada pemborosan.'],
      'Dampak kuantitatif memerlukan pembanding yang relevan. Ketidaksepadanan spesifikasi dapat menjelaskan perbedaan yang keliru diatribusikan ke mode pengadaan.'],
    ['Uji menunjukkan 12 temuan keterlambatan, tetapi draf menulis 15. Tiga sisanya berasal dari kasus di luar sasaran waktu penugasan. Bagaimana laporan dan KKA harus disusun?',
      'Rekonsiliasi angka dengan daftar dalam lingkup, lalu dokumentasikan kasus di luar periode secara terpisah jika relevan.',
      ['Gabungkan semua kasus karena tren keterlambatan sama.','Pertahankan 15 dan ubah awal periode di draf tanpa memperbarui program penugasan.','Tulis antara 12 dan 15 agar pembaca dapat memilih angka yang dipakai.','Gunakan 12 tanpa menjelaskan perlakuan tiga kasus yang sudah dikumpulkan.'],
      'Angka laporan mengikuti ruang lingkup dan bukti yang tertelusur. Kasus luar periode dapat memberi konteks apabila statusnya jelas.'],
    ['Tim memberi rekomendasi “perkuat pengawasan” untuk pembayaran ganda. KKA menunjukkan penyebabnya kode faktur yang tersimpan dengan variasi spasi dan tidak ada pemeriksaan ulang. Apa rekomendasi paling dapat diverifikasi?',
      'Normalisasi nomor faktur, jalankan pemeriksaan duplikat sebelum bayar, dan uji hasil kontrol pada transaksi berikutnya.',
      ['Buat edaran perhatian dan ukur keberhasilannya dari jumlah pembaca.','Tambahkan satu tanda tangan pada dokumen apa pun sebelum diterbitkan.','Naikkan batas nominal yang harus ditinjau supaya transaksi kecil semakin cepat.','Terbitkan laporan pembayaran bulanan tanpa mengubah pemeriksaan sebelumnya.'],
      'Rekomendasi perlu menangani penyebab dan dapat diuji. Normalisasi dan pemeriksaan sebelum pembayaran menangani duplikat yang lolos akibat format kode.']
  ]);
  section('perubahan-metode','Perkembangan Metodologi Audit',refs.auditTik,[
    ['Dashboard audit berkelanjutan memunculkan 8.000 peringatan setelah perubahan kode layanan. Mayoritas peringatan lama berasal dari satu aturan. Apa tindakan paling tepat sebelum simpulan baru dibuat?',
      'Validasi pemetaan kode dan aturan pada kasus dikenal, periksa perubahan positif palsu, lalu kalibrasi dengan jejak versi.',
      ['Matikan aturan permanen karena telah menghasilkan terlalu banyak peringatan.','Jadikan semua peringatan pascaperubahan sebagai bukti kasus baru.','Kurangi volume peringatan dengan menghapus cabang paling ramai dari populasi.','Gunakan ambang maksimum 8.000 agar dashboard selalu dapat dipakai.'],
      'Perubahan skema dapat mempengaruhi makna masukan dan keluaran. Validasi terhadap bukti dikenal serta pencatatan versi mencegah salah tafsir.'],
    ['Ekspor portal baru menghilangkan kolom riwayat perubahan meski layar menunjukkan nilai terbaru. Tim ingin melanjutkan teknik analitik yang sama. Apa penyesuaian terbaik?',
      'Pastikan kebutuhan riwayat untuk tujuan audit dan uji sumber alternatif seperti log atau arsip sebelum mengganti prosedur.',
      ['Isi riwayat dengan nilai terbaru agar format data lama tetap dapat diproses.','Jalankan analitik lama dan catat bahwa beberapa kolom mungkin kosong.','Ganti tujuan audit menjadi evaluasi kecepatan portal tanpa persetujuan.','Hentikan pengujian seluruh portal karena satu jenis ekspor berubah.'],
      'Kecukupan bukti ditentukan tujuan. Riwayat membutuhkan bukti yang merekam peristiwa masa lalu, sehingga yang perlu disesuaikan ialah prosedur atau sumber bukti.'],
    ['Tim menggunakan ringkasan otomatis untuk menelaah ratusan jawaban auditan. Ringkasan menambahkan rujukan paragraf yang ternyata tidak ada di dokumen. Apa kontrol reviu yang paling relevan?',
      'Periksa klaim material terhadap dokumen asli, simpan jejak verifikasi, dan perlakukan ringkasan sebagai alat bantu.',
      ['Minta alat yang sama meyakinkan bahwa rujukan yang dibuatnya benar.','Terima ringkasan yang bahasanya paling tegas dan hapus semua rujukan kosong.','Tetapkan ukuran sampel berdasarkan panjang paragraf, tanpa meninjau akurasi.','Ganti seluruh rujukan dengan nomor dokumen tanpa mengecek klaim terhadap isi.'],
      'Ringkasan otomatis bukan bukti mandiri. Klaim material harus ditelusur ke sumber dan pengaruh alat pada proses harus dapat direviu.'],
    ['Audit jarak jauh menggunakan kamera auditan untuk melihat inventaris. Lokasi barang pada layar dapat dipilih oleh auditan. Apa kombinasi prosedur yang paling menaikkan keandalan?',
      'Pilih barang dan lokasi secara independen, arahkan observasi langsung, dan cocokkan dengan bukti sumber atau kunjungan terarah.',
      ['Minta rekaman yang paling jelas dan tandatangani pernyataan bahwa seluruh lokasi telah ditampilkan.','Gunakan foto terpilih dari tahun sebelumnya untuk meningkatkan jumlah bukti.','Ganti pengamatan visual dengan wawancara tentang prosedur penyimpanan.','Ambil tangkapan layar pada setiap lokasi yang diusulkan auditan dan perbesar sampel lokasi tersebut.'],
      'Pemilihan independen dan triangulasi mengurangi bias pemilihan oleh auditan. Keterbatasan jarak jauh tetap dinilai terhadap tujuan audit.'],
    ['Aplikasi baru menambahkan sistem persetujuan otomatis berdasarkan jenis transaksi. Tim punya bukti aturan benar di lingkungan uji, tetapi penerapan produksi menggunakan tabel aturan berbeda. Apa uji terbaik?',
      'Konfirmasi versi dan konfigurasi produksi, lalu telusuri sampel transaksi nyata dan pengecualian terhadap aturan yang berlaku.',
      ['Gunakan kelulusan lingkungan uji sebagai bukti desain dan operasi produksi.','Ulangi uji di lingkungan uji dengan volume lebih besar.','Cocokkan tangkapan layar antarmuka uji dan produksi, kemudian simpulkan efektivitas.','Periksa kontrak pemasok tanpa pengujian kasus produksi karena aturan berubah otomatis.'],
      'Aturan yang diuji harus sama dengan yang berlaku. Bukti operasi berasal dari versi dan transaksi produksi yang menjadi lingkup penugasan.']
  ]);

  // Masing-masing kasus memakai transaksi dan kriteria yang disebutkan di soal.
  const percent = (n, total) => (100 * n / total).toLocaleString('id-ID',{ maximumFractionDigits:2 }) + '%';
  const num = n => n.toLocaleString('id-ID');
  section('penerapan-metode','Evaluasi Sampel Berstrata',refs.cat,[
    ['Bukti tanggapan subsidi','Sampel acak strata pusat dan daerah menguji surat tanggapan yang dikirim setelah tenggat.',180,620,45,62,9,3],
    ['Verifikasi revisi jaminan kontrak','Pekerjaan kompleks dipisahkan dari pekerjaan rutin untuk menguji revisi jaminan yang tidak disahkan.',120,480,40,80,7,8],
    ['Keutuhan daftar penerima beasiswa','Sekolah swasta dan negeri disampel secara acak terpisah untuk menguji berkas penerima tanpa bukti verifikasi.',400,600,80,60,4,9],
    ['Retensi dokumen lelang elektronik','Paket konstruksi dan nonkonstruksi masing-masing dipilih acak untuk mengecek dokumen penawaran yang hilang.',250,750,50,75,6,3],
    ['Pemulihan akun portal mitra','Audit memisahkan akun prioritas dan umum saat mengambil sampel acak pemulihan tanpa autentikasi tambahan.',150,850,50,85,8,4]
  ].map(([title, setup, p1, p2, n1, n2, e1, e2]) => {
    const a = p1 * e1 / n1, b = p2 * e2 / n2, p = p1 + p2;
    return [
      title + '. ' + setup + ' Populasi per strata ' + p1 + ' dan ' + p2 +
        ', sampel ' + n1 + ' dan ' + n2 + ', serta penyimpangan ' + e1 + ' dan ' + e2 +
        '. Berapa estimasi titik tingkat penyimpangan untuk seluruh populasi?',
      percent(a+b,p), [percent(e1+e2,n1+n2), percent(e1/n1+e2/n2,2), percent(e1+e2,p), percent(a,p)],
      'Bobot tiap tingkat sampel mengikuti ukuran strata. Estimasi jumlah penyimpangan = ' +
        num(a) + ' + ' + num(b) + '. Bagi dengan total populasi ' + num(p) + ' untuk mendapat estimasi titik.'
    ];
  }));
  section('proses-risiko','Cakupan dan Rekonsiliasi',refs.cat,[
    ['Rekonsiliasi pemberitahuan tenggat izin','register persetujuan','log pengiriman pesan','pemberitahuan',480,442,19,8],
    ['Pencocokan seluruh pengaduan telepon','log panggilan yang menerima nomor kasus','register pengaduan','pengaduan',720,638,41,13],
    ['Daftar permintaan perubahan alamat','register permintaan sah','jejak perubahan aplikasi','perubahan alamat',360,328,14,10],
    ['Konfirmasi perpindahan aset antarwilayah','catatan aset keluar','register aset masuk','aset',255,236,9,6],
    ['Pelimpahan permohonan beasiswa','register pelimpahan sah','daftar penerimaan tim pengolah','pelimpahan',570,524,25,11]
  ].map(([title, original, target, unit, count, matched, next, dupe]) => [
    title + '. Pada akhir Maret, ' + original + ' memuat ' + count + ' ' + unit + ' unik. Ada ' + matched +
    ' ID sumber yang ditemukan di ' + target + ' sampai 31 Maret dan ' + next +
    ' ID sumber lain baru tercatat pada awal April. Di antara ' + matched + ' yang cocok, ' + dupe +
    ' ID memiliki satu entri ganda tambahan. Berapa kekurangan cakupan per 31 Maret, dihitung berdasarkan ID unik?',
    num(count-matched),[num(count-matched-next),num(count-matched+dupe),num(count-matched-dupe),num(count-matched+next)],
    'Cakupan 31 Maret dihitung dari ID sumber unik yang cocok pada batas waktu. Entri berulang tidak menambah cakupan. Selisih = ' + count + ' − ' + matched + '.'
  ]));
  section('rencana-audit','Prioritas dan Kapasitas Audit',refs.cat,[
    ['Layanan pengaduan, persediaan, pengadaan, dan bantuan sosial',[14,21,16,24],[38,68,46,82],116],
    ['Manajemen akun, cadangan data, perubahan aplikasi, dan pengadaan TI',[12,19,17,26],[47,77,54,89],131],
    ['Perizinan, pembayaran, pengarsipan, dan verifikasi lapangan',[16,23,19,28],[41,69,50,85],122],
    ['Konfirmasi tagihan, validasi vendor, pengeluaran aset, dan mutasi kas',[11,19,15,25],[34,65,44,81],112],
    ['Layanan mobilitas, penerima beasiswa, rehabilitasi aset, dan referensi data',[18,25,20,31],[34,67,46,89],120]
  ].map(([scope, values, costs, budget]) => {
    const score = values[1] + values[2];
    return [
      'Usulan audit ' + scope + ' diberi kode A–D berurutan. Setelah mengurangi cakupan penjaminan yang dapat diandalkan, skor manfaatnya ' +
      values.join(', ') + ' dengan kebutuhan ' + costs.join(', ') + ' jam. Pilih tepat dua penugasan yang memaksimalkan jumlah skor dalam ' +
      budget + ' jam. Jadwal memperbolehkan keduanya dikerjakan secara paralel.',
      'B dan C',['A dan D','A dan B','C dan D','B dan D'],
      'B dan C perlu ' + (costs[1]+costs[2]) + ' jam dan meraih ' + score +
        ' poin. Periksa juga A+D: bila muat, skornya ' + (values[0]+values[3]) + ' poin, sementara C+D serta B+D melampaui kapasitas.'
    ];
  }));
  section('grc','Toleransi Risiko dan Pengendalian',refs.spip,[
    ['Akses sementara pusat layanan','aktivasi hak di luar waktu yang disetujui',180,11,4,4],
    ['Perubahan data aset','koreksi yang tidak diverifikasi tepat waktu',240,16,6,5],
    ['Pemrosesan pembayaran hibah','pembayaran yang tertunda karena rekonsiliasi',350,24,8,5],
    ['Verifikasi petugas cadangan','penugasan tanpa catatan pemisahan fungsi',300,22,4,7],
    ['Serah terima layanan pengganti','tiket yang memenuhi syarat tetapi tidak dipindahkan',450,31,7,6]
  ].map(([title, condition, total, flagged, acceptable, limit]) => [
    title + '. Dari ' + total + ' transaksi dalam lingkup, ada ' + flagged + ' tanda untuk ' + condition +
    '. Pemeriksaan ulang membuktikan ' + acceptable + ' tanda memenuhi kriteria dan harus dikeluarkan dari jumlah penyimpangan; semuanya tetap dalam populasi. Batas toleransi maksimum ' +
    limit + '%. Berapa jumlah penyimpangan tambahan yang masih dapat ditampung pada populasi tetap?',
    num(Math.floor(total * limit / 100) - (flagged - acceptable)),
    [num(Math.floor(total * limit / 100)+1),num(flagged-acceptable),num(Math.floor(total * limit / 100)-(flagged-acceptable)+1),num(Math.floor(total * limit / 100)-(flagged-acceptable)+2)],
    'Penyimpangan terkonfirmasi = ' + (flagged-acceptable) + '. Jumlah maksimum dalam batas adalah ' +
    Math.floor(total*limit/100) + ', dibulatkan ke bawah jika batas menghasilkan pecahan dari sebuah transaksi. Kurangi penyimpangan terkonfirmasi.'
  ]));
  section('buku-audit-kka','Kertas Kerja dan Dampak Terverifikasi',refs.kka,[
    ['Penghitungan pengiriman ganda perangkat','tagihan peralatan yang ditandai lebih dari sekali',190,74,35,22],
    ['Uang muka pemeliharaan tak tertagih','pencairan tanpa progres yang tervalidasi',254,89,40,29],
    ['Pemulihan kelebihan subsidi perdagangan','pembayaran yang sementara masuk daftar kelebihan',318,117,54,38],
    ['Verifikasi setoran denda kontrak','kekurangan setoran menurut rekap awal',140,68,17,19],
    ['Revisi dugaan kelebihan honor pelatihan','honor yang tidak cocok dengan dokumen awal',412,156,62,49]
  ].map(([title, condition, total, cleared, overlap, restored]) => [
    title + '. Rekap KKA mencatat Rp' + total + ' juta ' + condition + '. Verifikasi membuktikan Rp' + cleared +
    ' juta tidak memenuhi kriteria temuan. Daftar itu dan daftar pencatatan ganda sebesar Rp' + overlap +
    ' juta tidak beririsan. Dari sisa yang terkonfirmasi, Rp' + restored +
    ' juta sudah dipulihkan. Pisahkan nilai bruto terkonfirmasi dan nilai yang belum dipulihkan.',
    (total-cleared-overlap) + ' juta dan ' + (total-cleared-overlap-restored) + ' juta',
    [(total-cleared) + ' juta dan ' + (total-cleared-restored) + ' juta',
      (total-overlap) + ' juta dan ' + (total-overlap-cleared-restored) + ' juta',
      (total-cleared-overlap-restored) + ' juta dan ' + (total-cleared-overlap) + ' juta',
      total + ' juta dan ' + (total-cleared-overlap-restored) + ' juta'],
    'Dua penyesuaian verifikasi yang tidak beririsan sama-sama mengurangi nilai bruto awal. Pemulihan hanya mengurangi saldo yang masih belum dipulihkan.'
  ]));
  section('fraud','Analisis Indikator Duplikasi',refs.cat,[
    ['Klaim perjalanan regional','nomor surat tugas dan tanggal perjalanan',54,13,7,8],
    ['Kompensasi kegiatan masyarakat','ID peserta dan identitas acara',67,18,11,9],
    ['Pembayaran tagihan listrik area terpencil','nomor meter dan periode tagihan',83,25,13,14],
    ['Refund biaya pengujian','ID pembayaran dan jenis layanan',72,14,8,15],
    ['Klaim pemeliharaan perangkat kantor','nomor aset dan perintah kerja',46,12,5,7]
  ].map(([title, rule, count, same, approved, extra]) => [
    title + '. Uji pertama dari ' + count + ' transaksi menemukan ' + same + ' ID transaksi ulang berdasarkan ' + rule +
    '. Uji kedua memunculkan semua ID tersebut dan ' + extra + ' ID tambahan. Pengujian bukti membuktikan ' + approved +
    ' ID dari uji pertama sah, dan hasil lainnya masih memerlukan pemeriksaan. Berapa ID yang perlu ditelusuri?',
    num(same+extra-approved),[num(same+extra),num(2*same+extra-approved),num(extra),num(count-(same+extra-approved))],
    'Hasil uji kedua telah mencakup temuan pertama, sehingga hitung gabungan sekali dan kurangi transaksi yang sah. Jumlah ini menunjukkan kandidat pemeriksaan lanjutan.'
  ]));
  section('assurance-consulting','Batas Keyakinan Pengujian',refs.cat,[
    ['Saksi elektronik penerimaan barang','96 berkas menunjukkan persetujuan, tujuh di antaranya bertanggal setelah penerimaan disahkan. Empat berkas lain tidak punya persetujuan.',100,89,96,93],
    ['Pemeliharaan koneksi sekolah','Dari 80 perintah kerja, 76 menunjukkan pemeriksaan dan 6 di antaranya oleh pembuat perintah. Empat tanpa pemeriksaan.',80,70,76,74],
    ['Pembatalan izin tenaga kontrak','Bukti waktu tersedia pada 116 dari 125 kasus. Sebelas di antaranya melewati tenggat dan sembilan kasus belum bisa dinilai.',125,105,116,114],
    ['Penetapan jadwal operasi terminal','Dari 60 kejadian, 56 memiliki bukti pengesahan, tetapi sembilan tak memenuhi kriteria pejabat berwenang.',60,47,56,51],
    ['Akses arsip setelah mutasi','Dari 150 kasus, log dapat ditelusuri untuk 142. Dua belas di antara 142 dicabut di luar tenggat dan sisanya sesuai.',150,130,142,138]
  ].map(([title, data, size, correct, present, wrong]) => [
    title + '. ' + data + ' Auditor diminta menyatakan tingkat kepatuhan yang didukung bukti pada seluruh kasus yang diperiksa. Manakah pernyataan yang tepat?',
    num(correct)+' dari '+num(size)+' kasus terkonfirmasi memenuhi kontrol.',
    [num(present)+' dari '+num(size)+' kasus terkonfirmasi memenuhi kontrol.',
      num(wrong)+' dari '+num(size)+' kasus terkonfirmasi memenuhi kontrol.',
      'Seluruh kasus yang belum dibuktikan harus dinyatakan patuh.',
      'Bukti tersebut cukup untuk mengesahkan kepatuhan seluruh populasi.'],
    'Hanya kasus yang didukung bukti lengkap sesuai waktu, otorisasi, atau kriteria lain yang dapat dinyatakan patuh. Kasus tidak terbukti tetap masuk penyebut untuk ukuran kepatuhan yang dikonfirmasi.'
  ]));
  section('standar-etika','Bukti dan Pembatasan Simpulan',refs.saipi,[
    ['Program magang daerah','informasi peserta dari sekolah independen',76,12,5],
    ['Belanja bahan pemeliharaan','konfirmasi penerimaan dari gudang penyimpan',91,17,4],
    ['Rehabilitasi ruang kelas','foto bertanggal dan verifikasi penyelia eksternal',132,22,9],
    ['Dokumen perjalanan tim lapangan','catatan pihak ketiga tentang perjalanan',108,18,7],
    ['Penerima perangkat belajar','konfirmasi penyerahan langsung sehubungan nomor seri',124,26,8]
  ].map(([title, evidence, total, absent, resolved]) => [
    title + '. Dari ' + total + ' sampel, ' + absent + ' tidak memiliki dokumen awal yang memadai. Untuk ' + resolved +
    ' di antaranya, ' + evidence + ' memenuhi kriteria bukti pengganti. Pilihan perlakuan yang paling tepat untuk sisanya ialah …',
    'Tandai ' + (absent-resolved) + ' kasus belum dapat disimpulkan dan nilai pengaruhnya pada penugasan.',
    ['Laporkan ' + absent + ' kasus sebagai penyimpangan terkonfirmasi.',
      'Nyatakan ' + (absent-resolved) + ' kasus patuh karena bentuk bukti pengganti sudah tersedia di kasus lain.',
      'Tandai ' + resolved + ' kasus tanpa bukti dan terima sisa dokumen awal.',
      'Estimasi kerugian untuk ' + total + ' kasus berdasarkan dokumen awal yang tidak tersedia.'],
    'Bukti alternatif yang memadai menyelesaikan keterbatasan hanya pada kasus yang didukung. Keterbatasan fisik atau dokumenter tidak langsung membuktikan penyimpangan.'
  ]));
  section('perubahan-metode','Uji Perubahan Analitik Audit',refs.cacm,[
    ['Pemantauan konflik usaha','Pemilik rekening vendor kini memiliki ID baru sesudah penggabungan tabel.',80,120,30,55],
    ['Transaksi penutupan layanan','Jam transaksi diubah dari jam cabang menjadi UTC dalam konektor baru.',90,140,32,62],
    ['Pemberitahuan penetapan izin','Kategori tiket lama dipecah dalam dua kategori setelah pembaruan aplikasi.',140,205,49,68],
    ['Berkas kontrak dengan revisi','Ekspor baru memasukkan versi lama dan versi final dalam setiap unduhan.',79,132,22,53],
    ['Jejak pencairan dana terjadwal','Aplikasi baru membuat nomor pencairan sendiri untuk penyesuaian kurs.',116,163,44,45]
  ].map(([title, change, allOld, allNew, falseOld, falseNew]) => {
    const old = allOld-falseOld, current = allNew-falseNew;
    const trend = current > old ? 'naik' : current < old ? 'turun' : 'tetap';
    return [
      title + '. ' + change + ' Pada dua ekstrak dengan cakupan pemeriksaan setara, peringatan lama dan baru berjumlah ' + allOld +
      ' dan ' + allNew + '. Reviu seluruh peringatan menolak ' + falseOld + ' dan ' + falseNew +
      ' sebagai positif palsu. Apa kesimpulan deskriptif yang dapat direviu ulang?',
      'Peringatan terkonfirmasi ' + trend + ' dari ' + old + ' ke ' + current + '; perubahan aturan masih perlu ditelaah.',
      ['Peringatan terkonfirmasi naik dari ' + allOld + ' ke ' + allNew + ' tanpa koreksi.',
        'Temuan turun dari ' + falseOld + ' ke ' + falseNew + ' karena jumlah positif palsu lebih tinggi.',
        'Risiko seluruh populasi naik sebesar pertumbuhan jumlah peringatan mentah.',
        'Perubahan skema tidak berdampak karena dua ekstrak mempunyai cakupan setara.'],
      'Kurangi positif palsu dari hasil tiap ekstrak. Angka terkonfirmasi menggambarkan kasus yang tertangkap dan diverifikasi, sementara pengaruh skema atau cakupan deteksi harus dinilai tersendiri.'
    ];
  }));
  section('penerapan-metode','Uji Batas Periode',refs.cat,[
    ['Material pencegah banjir','barang telah diterima dan memenuhi syarat per 31 Desember',470,68,49,17],
    ['Peralatan ruang pelayanan','risiko dan kendali sudah beralih per 31 Desember',510,83,42,32],
    ['Dokumen perencanaan gedung','jasa selesai sesuai kriteria penerimaan pada akhir periode',680,92,75,28],
    ['Lisensi aplikasi puskesmas','hak penggunaan efektif dalam periode berjalan',550,59,38,23],
    ['Jasa pengangkutan kendaraan dinas','layanan selesai dan diterima dalam tahun berjalan',420,55,67,15]
  ].map(([title, criterion, booked, next, missing, post]) => [
    title + '. Kriterianya adalah ' + criterion + '. Buku mencatat Rp' + booked + ' juta. Di dalamnya, Rp' + next +
    ' juta baru memenuhi kriteria pada Januari. Rp' + missing + ' juta sudah memenuhi kriteria namun belum tercatat. Bagian sebesar Rp' +
    post + ' juta dari transaksi belum tercatat tersebut baru difakturkan pada Januari. Berapa saldo setelah koreksi cut-off, dalam juta rupiah?',
    num(booked-next+missing),[num(booked+missing),num(booked-next+missing-post),num(booked-next),num(booked-next+missing+post)],
    'Kurangi transaksi yang baru memenuhi kriteria pada Januari dan tambahkan semua yang sudah memenuhi kriteria akhir periode. Bagian yang difakturkan Januari sudah termasuk dalam angka yang belum tercatat.'
  ]));
  section('grc','Dampak dan Residual Risiko',refs.spip,[
    ['Layanan nomor antrean online','cadangan antrean yang dapat diaktifkan di semua loket',18,14,6,9,8,9,64],
    ['Validasi tagihan rumah sakit','rekonsiliasi pengajuan petugas klaim',34,11,18,7,11,10,119],
    ['Izin penggunaan gedung','pengujian penjadwalan permintaan ganda',27,9,13,5,8,8,78],
    ['Layanan penyimpanan arsip','peralihan penyedia rekaman setelah gangguan',22,12,9,7,6,11,61],
    ['Bantuan penggantian bibit','verifikasi lapangan independen pada permohonan berisiko',31,10,17,6,11,9,102]
  ].map(([title, control, n, loss, ap, al, bp, bl, limit]) => [
    title + '. Sebelum pengendalian, frekuensi skenario ' + n + '% dan dampaknya Rp' + loss +
    ' juta. ' + control.charAt(0).toUpperCase() + control.slice(1) +
    ' dinilai dalam dua alternatif. A menyisakan peluang ' + ap + '% dan dampak Rp' + al +
    ' juta. B menyisakan peluang ' + bp + '% dan dampak Rp' + bl +
    ' juta. Toleransi eksposur maksimum Rp' + (limit/100).toLocaleString('id-ID') +
    ' juta. Berdasarkan perkalian peluang dan dampak, alternatif mana memenuhi batas?',
    ap*al<=limit && bp*bl<=limit ? 'A dan B memenuhi batas.' : ap*al<=limit ? 'Hanya A memenuhi batas.' :
      bp*bl<=limit ? 'Hanya B memenuhi batas.' : 'A dan B sama-sama melampaui batas.',
    ['A dan B memenuhi batas.','Hanya A memenuhi batas.','Hanya B memenuhi batas.','A dan B sama-sama melampaui batas.']
      .filter((_,i) => i !== (ap*al<=limit && bp*bl<=limit ? 0 : ap*al<=limit ? 1 : bp*bl<=limit ? 2 : 3))
      .concat('Belum bisa dinilai karena peluang awal berbeda dari peluang setelah pengendalian.'),
    'Eksposur residual A = Rp' + (ap*al/100).toLocaleString('id-ID') + ' juta dan B = Rp' +
    (bp*bl/100).toLocaleString('id-ID') + ' juta. Bandingkan dua nilai residual dengan batas Rp' + (limit/100).toLocaleString('id-ID') + ' juta.'
  ]));
  window.registerCPNSQuestions({ bucket:'SKB_AUDITOR', packId:'auditor-cadangan-pengukuran-2026', questions:buckets });
})();
