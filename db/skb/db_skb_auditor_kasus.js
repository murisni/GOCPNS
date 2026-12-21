/* Latihan orisinal. Setiap bab mewakili satu butir materi pokok Auditor TA 2024. */
(function () {
  const { sources, guideId } = window.CPNSAuditorTI;
  const units = [
    ['standar', 'Standar audit', 'standar-etika', 'saipi',
      'SAIPI 1130 membedakan tanggung jawab operasional dan pemberian saran. Untuk asurans, periksa peran sebelumnya, waktunya, serta potensi gangguan objektivitas. Untuk bukti, uji kecukupan, keandalan, relevansi, dan kegunaan informasi (2310).',
      'Seorang mantan bendahara akan menguji kas yang ia kelola tiga bulan lalu. Ungkapkan peran itu dan alihkan pengujian tersebut kepada auditor lain.', [
        ['Enam bulan lalu Rani menyetujui penyaluran dana sebagai pengelola program. Kini ia ditugaskan memberi asurans atas keputusan penyaluran periode itu. Menurut SAIPI 1130.A1, bagaimana seharusnya tim menangani peran Rani?',
          'Alihkan pengujian kegiatan itu kepada auditor yang tidak terlibat.',
          ['Biarkan Rani menguji dengan syarat seluruh KKA diparaf ketua tim.', 'Minta pengelola menandatangani surat persetujuan atas penugasan Rani.', 'Batasi pengujian Rani pada transaksi bernilai kecil yang ia setujui.', 'Tugaskan Rani menguji karena ia sudah berpindah unit organisasi.'],
          'Siapa yang dulu mengambil keputusan operasional?',
          'Rani akan menilai keputusan yang menjadi tanggung jawabnya dalam tahun sebelumnya. Reviu ketua tim saja tidak menghilangkan keadaan tersebut.'],
        ['APIP pernah memberi saran desain alur persetujuan sistem tanpa memilih desain atau mengoperasikan aplikasi. Kini diminta memberi asurans atas sistem itu. Apa yang perlu dilakukan pimpinan APIP menurut 1130.A3?',
          'Nilai dampak konsultansi terhadap objektivitas dan atur penugasan personel.',
          ['Tunda semua pengujian sistem setahun sejak lokakarya konsultansi terakhir.', 'Terima penugasan tanpa penilaian karena keputusan dibuat oleh manajemen.', 'Serahkan penentuan objektivitas auditor kepada unit pengembang aplikasi.', 'Batasi ruang lingkup sejak awal hanya pada bagian yang pernah disarankan.'],
          'Pisahkan keterlibatan sebagai penasihat dari wewenang memutuskan.',
          'Asurans setelah konsultansi dimungkinkan jika sifat saran tidak mengganggu objektivitas dan objektivitas individu ditangani saat penugasan. Jeda setahun tidak otomatis berlaku untuk setiap saran.'],
        ['Auditor menilai pengiriman tepat waktu. Ada 300 salinan pesanan dan bukti pembayaran, tetapi tidak ada catatan kapan penerima menerima barang. Dimensi bukti mana yang paling langsung bermasalah terhadap tujuan ini?',
          'Relevansi bukti untuk menguji tanggal penerimaan.',
          ['Keaslian tanda tangan pada bukti pembayaran.', 'Besarnya cakupan nominal kontrak dalam sampel.', 'Independensi anggota tim terhadap pengangkut.', 'Lama masa simpan dokumen pembelian barang.'],
          'Tentukan variabel yang diperlukan untuk menjawab tujuan.',
          'Pesanan menyatakan kewajiban dan pembayaran menyatakan pelunasan. Untuk mengukur ketepatan waktu, bandingkan tenggat dengan tanggal serah terima yang terverifikasi.'],
        ['Surat tugas mencakup seluruh cabang. Manajemen menolak akses ke dua cabang bernilai material dan prosedur alternatif tidak memadai. Apa tindakan tim sebelum menyampaikan simpulan menyeluruh?',
          'Dokumentasikan pembatasan, laporkan melalui pimpinan APIP dan nilai dampaknya.',
          ['Ganti kedua cabang dengan dua cabang terbuka yang nilainya paling mendekati.', 'Ubah sendiri surat tugas agar hanya mencakup cabang yang berhasil diperiksa.', 'Perlakukan penolakan akses sebagai bukti penyimpangan pada kedua cabang itu.', 'Terbitkan simpulan seluruh cabang dengan menambah pengujian di cabang lain.'],
          'Periksa apakah populasi yang dapat diuji masih sesuai mandat.',
          'Pembatasan ruang lingkup yang material harus ditangani dan diungkapkan. Mengganti cabang tidak menyelesaikan hilangnya akses dan penolakan saja belum membuktikan pelanggaran.']
      ]],
    ['etik', 'Kode etik dan pedoman perilaku', 'standar-etika', 'saipi',
      'Uji tindakan dari empat pertanyaan. Apakah fakta dilaporkan utuh? Adakah kepentingan yang memengaruhi penilaian? Apakah penerima berwenang melihat informasi? Apakah tim memiliki kompetensi untuk menyimpulkan? Dokumentasikan keraguan dan jalur eskalasinya.',
      'Saudara auditor memimpin salah satu pemasok sampel. Sampaikan hubungan itu sebelum menguji dan mintakan penilaian ulang pembagian tugas.', [
        ['Saat sampel kontrak ditetapkan, anggota tim melihat perusahaan pasangan hidupnya ikut dinilai. Ia tidak memiliki saham perusahaan itu. Langkah pertama yang menjaga objektivitas adalah …',
          'Ungkapkan hubungan kepada ketua tim dan minta penilaian konflik.',
          ['Tetap menguji sendiri karena saham bukan atas namanya.', 'Tukar sampel diam-diam dengan rekan yang menguji kontrak berbeda.', 'Tunggu sampai terdapat salah bayar sebelum melaporkan hubungan.', 'Mintakan izin tertulis kepada pemasok untuk melanjutkan pemeriksaan.'],
          'Pertimbangkan juga persepsi pihak luar atas hubungan pribadi.',
          'Hubungan keluarga dapat menimbulkan benturan kepentingan meski tidak ada saham pribadi. Pengungkapan memungkinkan pengaturan ulang yang bisa ditelusuri.'],
        ['Rekan dari luar tim meminta ekspor identitas pelapor untuk contoh pelatihan. Tidak ada mandat berbagi data pribadi dan tujuan pelatihan cukup dipenuhi data rekaan. Apa respons terbaik?',
          'Tolak pengiriman identitas dan tawarkan contoh sintetis.',
          ['Kirim berkas setelah rekan berjanji akan menghapusnya.', 'Bagikan melalui akun dinas dengan tautan kedaluwarsa.', 'Ganti nama tetapi sisakan nomor identitas dan kontak asli.', 'Kirim salinan terbatas dengan tanda air khusus pelatihan.'],
          'Periksa tujuan dan kewenangan sebelum memilih saluran.',
          'Kontrol teknis tidak memberikan hak akses. Data rekaan memenuhi tujuan tanpa membocorkan identitas atau petunjuk yang memungkinkan identifikasi ulang.'],
        ['Ketua tim meminta anggota yang belum menguasai analisis model prediksi untuk menyatakan tingkat akurasi model. Tim belum punya tenaga ahli. Bagaimana anggota menerapkan prinsip kompetensi?',
          'Nyatakan batas kemampuan dan usulkan bantuan ahli sebelum menyimpulkan.',
          ['Gunakan angka akurasi dari vendor sambil mencatat bahwa vendor bersertifikat.', 'Salin simpulan model serupa karena pengembang dan platformnya sama.', 'Nilai akurasi lewat wawancara pengguna dengan masa kerja terpanjang.', 'Ganti pengujian akurasi dengan pengujian cepat waktu respons aplikasi.'],
          'Bandingkan keahlian yang dibutuhkan dengan kapasitas tim.',
          'Sampaikan kesenjangan agar pimpinan dapat memperoleh bantuan yang sesuai. Data vendor perlu divalidasi dan waktu respons tidak mengukur ketepatan prediksi.'],
        ['Seusai laporan terbit, auditor menemukan kesalahan penggabungan tabel yang menggandakan nilai temuan secara signifikan. Apa tindakan yang sejalan dengan integritas dan SAIPI 2421?',
          'Laporkan dan pastikan koreksi diteruskan ke seluruh penerima laporan awal.',
          ['Perbarui angka di KKA dan gunakan angka baru dalam audit tahun berikutnya.', 'Kirim tabel revisi hanya kepada unit yang pertama mempertanyakan temuan.', 'Ganti berkas di arsip tanpa mengirim informasi kepada penerima terdahulu.', 'Pertahankan nilai semula sampai manajemen menyampaikan keberatan tertulis.'],
          'Siapa yang mungkin telah mengambil keputusan dari informasi keliru?',
          'Kesalahan signifikan pada komunikasi akhir perlu dikoreksi melalui pimpinan APIP kepada semua penerima awal. Memperbaiki arsip saja menyisakan keputusan berbasis data salah.']
      ]],
    ['layanan', 'Asurans dan konsultansi', 'assurance-consulting', 'saipi',
      'Asurans memberi penilaian objektif atas bukti terhadap kriteria. Konsultansi memberi saran sesuai lingkup yang disepakati. Pemilik proses tetap memilih kebijakan, menjalankan kontrol, dan menerima risiko. Nama rapat atau dokumen tidak menentukan jenis jasa.',
      'Memfasilitasi identifikasi risiko sebelum aplikasi dibuat adalah konsultansi. Menguji apakah persetujuan dalam aplikasi berjalan sesuai SOP adalah asurans.', [
        ['Dinas meminta APIP memandu lokakarya pemetaan risiko sebelum layanan baru berjalan. Kepala dinas akan memilih respons risiko. Apa hasil yang paling sesuai dengan sifat penugasan itu?',
          'Peta alternatif mitigasi beserta pertimbangan bagi kepala dinas.',
          ['Opini efektivitas kontrol selama tahun penuh operasional layanan.', 'Surat penetapan toleransi risiko yang disahkan oleh anggota APIP.', 'Daftar otorisasi transaksi yang akan dijalankan oleh tim auditor.', 'Sertifikat jaminan bahwa risiko layanan berada di bawah toleransi.'],
          'Tentukan siapa yang tetap berwenang mengambil keputusan.',
          'Fasilitasi dan saran merupakan konsultansi. Kepala dinas memilih respons. Efektivitas selama setahun belum dapat diuji untuk layanan yang belum beroperasi.'],
        ['Penugasan diberi judul “pendampingan”. Surat tugas meminta simpulan independen kepada pimpinan tentang kepatuhan 80 kontrak yang sudah selesai terhadap kriteria yang ditetapkan. Apa sifat inti pekerjaan itu?',
          'Asurans karena tim mengevaluasi bukti terhadap kriteria.',
          ['Konsultansi karena judulnya menekankan pendampingan.', 'Konsultansi karena hasilnya dapat memuat saran perbaikan.', 'Pelaksanaan kontrol karena seluruh kontrak sudah selesai.', 'Fasilitasi karena kriteria disepakati sebelum pemeriksaan.'],
          'Baca keluaran yang diminta dalam mandat.',
          'Tujuan utamanya simpulan independen atas kepatuhan. Rekomendasi dapat menyertai asurans dan tidak otomatis mengubah sifat jasa.'],
        ['Dalam konsultansi akses, pemilik sistem meminta auditor memegang satu akun pemberi persetujuan permanen untuk setiap permintaan akses. Apa batas bantuan yang tepat?',
          'Usulkan matriks otorisasi dan serahkan persetujuan ke pejabat operasional.',
          ['Terima akun selama semua persetujuan kedua ditandatangani oleh atasan.', 'Setujui sendiri akses administratif dan delegasikan akses biasa ke unit TI.', 'Terima hak persetujuan dengan syarat semua aktivitas terekam di log audit.', 'Gunakan akun hanya bila pemilik proses sedang memiliki beban kerja tinggi.'],
          'Siapa yang akan menjalankan kontrol rutin sesudah konsultansi?',
          'Menyetujui akses adalah tugas operasional. Pencatatan log meningkatkan keterlacakan tetapi auditor tetap mengambil keputusan yang kelak mungkin ia nilai.'],
        ['Saat menyepakati konsultansi bernilai strategis, pemberi tugas hanya menyatakan “tolong bantu sampai beres”. Menurut SAIPI 2201.K1 apa yang perlu diperjelas sebelum pekerjaan dilaksanakan?',
          'Tujuan, ruang lingkup, tanggung jawab dan ekspektasi, lalu dokumentasikan.',
          ['Peringkat efektivitas akhir, nilai temuan dan target penghematan yang pasti.', 'Identitas penerima sanksi serta jadwal penerbitan surat keputusan pimpinan.', 'Teknik pemilihan sampel dan jaminan seluruh kesalahan akan teridentifikasi.', 'Waktu pelimpahan pengelolaan kegiatan kepada auditor selama konsultansi.'],
          'Cari kesepahaman yang mencegah pergeseran mandat.',
          'Kesepahaman dengan klien penting untuk konsultansi. Penugasan signifikan memerlukan dokumentasi agar batas tanggung jawab dan keluaran dapat dinilai.']
      ]],
    ['rencana', 'Audit universe, rencana dan program', 'rencana-audit', 'saipi',
      'Audit universe memetakan semua objek potensial. Rencana berbasis risiko memprioritaskan objek dalam sumber daya yang tersedia. Program kerja memecah satu penugasan menjadi langkah uji, bukti dan penanggung jawab. SAIPI 2010 dan 2240 membahas perencanaan dan program kerja.',
      'Dari 20 proses, tiga dipilih tahun ini. Daftar 20 adalah universe, pilihan tiga masuk rencana. Mencocokkan 50 tagihan dengan penerimaan adalah langkah program kerja.', [
        ['Setelah merger, instansi menambah layanan identitas digital berbasis penyedia luar. Daftar objek audit masih berupa unit organisasi lama. Apa yang perlu diperbarui lebih dahulu agar risiko layanan lintas unit ikut dipertimbangkan?',
          'Peta objek potensial, proses, ketergantungan dan pemilik risiko.',
          ['Jumlah transaksi sampel layanan yang harus diperiksa tahun ini.', 'Format laporan final audit setiap unit yang terdampak merger.', 'Daftar tim pemeriksa untuk semua penugasan yang telah terjadwal.', 'Program uji rinci penyedia dengan tanggal pelaksanaan definitif.'],
          'Pisahkan inventaris objek dari pemilihan prioritas.',
          'Audit universe harus menangkap objek baru termasuk proses lintas unit. Menetapkan sampel sebelum menilai prioritas melompati proses perencanaan.'],
        ['Tim memiliki 30 hari setelah penugasan wajib. Penugasan tambahan tidak bisa dipecah. A butuh 18 hari dan skor manfaat 28, B 12 hari dan 17, C 20 hari dan 34, D 10 hari dan 10. Jika manfaat dijumlahkan tanpa tumpang tindih, pilihan optimal adalah …',
          'A dan B', ['C dan D', 'B dan C', 'A dan D', 'C saja'],
          'Uji kelayakan waktu sebelum menjumlahkan manfaat.',
          'A+B memakai 30 hari dengan skor 45. C+D juga 30 hari tetapi hanya 44. B+C perlu 32 hari. A+D menghasilkan 38. Memilih skor tunggal tertinggi tidak menjamin hasil gabungan terbaik.'],
        ['Tujuan audit menguji kelengkapan pencatatan penerimaan barang. Semua bukti serah terima bernomor urut tersedia di gudang. Langkah program kerja paling langsung adalah …',
          'Telusuri bukti serah terima gudang ke pencatatan persediaan.',
          ['Telusuri saldo buku persediaan ke faktur pembelian penyedia.', 'Bandingkan harga rata-rata pembelian antarwilayah selama setahun.', 'Pilih transaksi dari buku persediaan dan periksa otorisasi pembayaran.', 'Bandingkan anggaran pengadaan dengan pagu tahun sebelumnya.'],
          'Mulai dari populasi yang masih memuat transaksi yang mungkin hilang.',
          'Untuk kelengkapan, mulai dari kejadian nyata menuju buku. Sampel dari buku tidak bisa menangkap barang diterima yang sama sekali belum dicatat.'],
        ['Program kerja disetujui untuk menguji aplikasi lama. Pertengahan penugasan tim menemukan separuh transaksi sudah dialihkan ke platform baru. Menurut SAIPI 2240.A1, bagaimana tim menyesuaikan pengujian?',
          'Dokumentasikan revisi berbasis risiko dan peroleh persetujuan segera.',
          ['Gunakan langkah lama apa adanya karena program sudah mendapat persetujuan.', 'Tambahkan prosedur informal dan ajukan seluruh perubahan saat audit berikut.', 'Hapus transaksi platform baru lalu simpulkan seluruh periode seperti rencana.', 'Minta operator platform mengesahkan sendiri perubahan lingkup pengujian.'],
          'Pikirkan kendali perubahan program saat populasi berubah.',
          'Perubahan prosedur harus segera memperoleh persetujuan yang berwenang. Mengabaikan platform baru menimbulkan celah cakupan material.']
      ]],
    ['grc', 'Tata kelola, risiko dan pengendalian', 'grc', 'spip',
      'Dalam SPIP, lingkungan pengendalian memberi fondasi. Penilaian risiko mengidentifikasi dan menganalisis ancaman. Kegiatan pengendalian merespons risiko. Informasi dan komunikasi membawa informasi kepada pihak terkait. Pemantauan menilai mutu pengendalian dari waktu ke waktu.',
      'Aturan batas transfer mencegah transaksi berlebih. Reviu apakah aturan masih berfungsi setelah pembaruan sistem merupakan pemantauan atas kontrol itu.', [
        ['Setiap bulan supervisor menguji ulang apakah pemeriksa harian benar-benar merekonsiliasi penerimaan dan menindaklanjuti selisih. Unsur SPIP yang paling langsung dicerminkan oleh evaluasi supervisor adalah …',
          'Pemantauan pengendalian intern', ['Lingkungan pengendalian', 'Penilaian risiko', 'Informasi dan komunikasi', 'Pencatatan transaksi sebagai kegiatan pengendalian'],
          'Bedakan pelaksana kontrol harian dan penilai mutu kontrol.',
          'Rekonsiliasi adalah kontrol. Evaluasi berkala terhadap pelaksanaan dan tindak lanjut kontrol itu merupakan pemantauan.'],
        ['Dalam matriks latihan, risiko = peluang × dampak. Sebelum kontrol, peluang 4 dan dampak 5. Setelah kontrol diuji, peluang 2 dan dampak 5. Batas penerimaan 8. Apa simpulan perhitungan?',
          'Risiko residual 10, melampaui batas sebesar 2.',
          ['Risiko residual 20, melampaui batas sebesar 12.', 'Risiko residual 7, di bawah batas sebesar 1.', 'Risiko residual 2, di bawah batas sebesar 6.', 'Risiko residual 8, tepat pada batas penerimaan.'],
          'Pakai parameter sesudah kontrol untuk menentukan sisa risiko.',
          'Nilai awal 4 × 5 = 20. Residual 2 × 5 = 10. Selisih dari batas adalah 2. Rumus ini asumsi kasus, bukan ketentuan skala universal SPIP.'],
        ['Aplikasi melarang satu akun membuat dan menyetujui transaksi yang sama. Satu orang ternyata memegang dua akun berbeda untuk kedua peran tersebut. Pengujian apa paling tepat untuk menilai pemisahan fungsi secara substantif?',
          'Petakan akun ke pegawai lalu bandingkan identitas pelaksana tiap tahap.',
          ['Pastikan kode akun pembuat berbeda dari akun penyetuju pada tiap baris.', 'Hitung jumlah pegawai per unit dan bandingkan dengan jumlah akun aktif.', 'Periksa kompleksitas kata sandi kedua akun yang tercantum pada transaksi.', 'Bandingkan waktu persetujuan dengan jam kerja resmi pada masing-masing unit.'],
          'Pilih unit analisis yang benar untuk menguji dua pelaksana.',
          'Akun yang berbeda dapat dikuasai orang yang sama. Pemetaan ke identitas yang terverifikasi menguji substansi pemisahan peran.'],
        ['Kepala unit meminta tim APIP menentukan risiko operasional mana yang akan diterima unit secara permanen. Tata kelola seperti apa yang menjaga peran pengawasan?',
          'Pejabat berwenang memutuskan penerimaan risiko, APIP mengevaluasinya.',
          ['APIP menerima risiko operasional kemudian unit memantau pilihan APIP.', 'Penyedia sistem memilih risiko yang diterima lalu APIP mengesahkannya.', 'Auditor penugasan menetapkan toleransi unit setelah mewawancarai staf.', 'Operator penerima laporan menetapkan toleransi sendiri per transaksi.'],
          'Tentukan siapa yang bertanggung jawab mencapai sasaran unit.',
          'Keputusan pengelolaan risiko berada pada manajemen sesuai kewenangannya. APIP menilai kecukupan pengelolaan dan mengomunikasikan risiko yang perlu perhatian.']
      ]],
    ['fraud', 'Risiko fraud', 'fraud', 'eaudit',
      'Indikator anomali mengarahkan pengujian. Rumuskan dugaan, cari penjelasan alternatif yang wajar, dan uji ke sumber independen. Jaga keutuhan bukti, batasi akses dan gunakan jalur pelaporan sesuai mandat.',
      'Beberapa pemasok memiliki alamat sama. Periksa apakah alamat itu gedung sewa bersama atau ada hubungan pengendali sebelum menilai kemungkinan kolusi.', [
        ['Empat paket serupa dari unit yang sama diumumkan pada minggu yang sama, masing-masing sedikit di bawah batas persetujuan tambahan internal. Bukti apa paling membantu menguji dugaan pemecahan untuk menghindari persetujuan?',
          'Rencana kebutuhan awal, waktu kebutuhan, spesifikasi dan alasan pemaketan.',
          ['Persentase penyerapan anggaran seluruh unit selama tiga tahun terakhir.', 'Jumlah halaman kontrak dan banyaknya peserta yang mengunduh tiap dokumen.', 'Jadwal cuti tahunan staf keuangan serta daftar seluruh rekening bendahara.', 'Perbandingan jumlah paket antarunit tanpa memperhitungkan sifat pekerjaan.'],
          'Cari bukti apakah kebutuhan awal memang merupakan satu kesatuan.',
          'Nilai dekat batas adalah tanda awal. Perencanaan dan alasan pemisahan membantu membedakan kebutuhan tersendiri dari pola menghindari kontrol.'],
        ['Analisis tender menandai tiga penawaran yang dikirim dari alamat IP publik yang sama. Jaringan gedung memakai satu gerbang bersama. Langkah mana paling kuat untuk menguji hubungan antarpenawar?',
          'Uji metadata dokumen, afiliasi pengurus dan jejak pengajuan yang sah.',
          ['Tetapkan hubungan antarpenawar berdasarkan kesamaan IP publik itu saja.', 'Tutup pemeriksaan karena penggunaan jaringan bersama dapat menjelaskan IP.', 'Hitung ulang selisih harga terhadap anggaran tanpa memeriksa pihak terkait.', 'Gunakan waktu pengiriman paling awal untuk menetapkan pengendali penawaran.'],
          'Cari indikator independen yang tidak dijelaskan oleh jaringan bersama.',
          'Satu IP dapat mewakili banyak pihak. Gabungan bukti yang diperoleh sesuai kewenangan membantu menilai dugaan tanpa memastikan kolusi secara prematur.'],
        ['Unit mengejar target penyerapan. Petugas dapat mengubah rekening penerima dan melepaskan pembayaran sendiri. Ia berkata bahwa meminjam dana sebentar itu wajar. Faktor yang paling langsung menciptakan kesempatan dalam segitiga fraud adalah …',
          'Rangkap hak mengubah rekening dan melepas pembayaran.',
          ['Target penyerapan yang tinggi menjelang penutupan tahun.', 'Anggapan peminjaman dana untuk sementara masih wajar.', 'Harapan pegawai agar capaian unit mendapat penghargaan.', 'Persepsi bahwa penggunaan dana tidak menyakiti siapa pun.'],
          'Pisahkan tekanan, celah kontrol dan pembenaran pribadi.',
          'Hak yang tidak dipisahkan memungkinkan penyimpangan dilakukan. Target dapat menciptakan tekanan dan anggapan bahwa tindakan wajar merupakan rasionalisasi.', 'spip'],
        ['Ada 18 pasangan tagihan bertanda duplikat dengan nomor berbeda. Dari bukti bank, 7 pasangan dibayar sekali, 5 dibayar dua kali lalu satu pembayaran dikembalikan penuh, dan sisanya dibayar dua kali tanpa pemulihan. Tiap tagihan sah sekali senilai Rp3 juta. Berapa kelebihan bersih yang belum pulih?',
          'Rp18 juta', ['Rp15 juta', 'Rp33 juta', 'Rp36 juta', 'Rp54 juta'],
          'Hitung pasangan yang masih memiliki satu pembayaran ekstra.',
          '18 − 7 − 5 = 6 pasangan menyisakan kelebihan. Setiap pasangan kelebihan satu kali, sehingga 6 × Rp3 juta = Rp18 juta. Niat pelaku memerlukan bukti tersendiri.']
      ]],
    ['proses', 'Proses bisnis dan risiko', 'proses-risiko', 'spip',
      'Gambar urutan input, validasi, otorisasi, pemrosesan, penyerahan dan rekonsiliasi. Tandai perpindahan tanggung jawab. Untuk setiap risiko, nyatakan kejadian, penyebab dan dampak. Tentukan kontrol pencegahan serta cara mendeteksi kegagalan.',
      'Pesanan sah terkirim dua kali saat koneksi terputus. Kunci transaksi unik mencegah pengulangan. Rekonsiliasi keluaran dengan pesanan mendeteksi selisih.', [
        ['Pembelian obat dibayar setelah pesanan dan faktur cocok. Audit menemukan tagihan dibayar penuh ketika pengiriman baru separuh. Kontrol tambahan apa paling langsung mencegah pengulangan?',
          'Cocokkan kuantitas tagihan dengan pesanan dan bukti penerimaan aktual.',
          ['Pasang batas jumlah pesanan tahunan untuk setiap kategori obat.', 'Minta dua petugas memeriksa kesamaan harga pada faktur dan pesanan.', 'Tinjau ulang kapasitas pemasok pada saat perpanjangan kontrak berikut.', 'Jadwalkan inventarisasi fisik setelah semua pembayaran periode selesai.'],
          'Temukan informasi yang absen saat pembayaran diotorisasi.',
          'Kecocokan harga dan pesanan tidak membuktikan jumlah diterima. Pencocokan tiga dokumen sebelum bayar dapat menahan selisih pengiriman.'],
        ['Sistem A mengirim 1.200 ID unik. Sistem B berisi 1.185 ID unik dari A ditambah 15 baris pengulangan ID tersebut. Setiap ID seharusnya muncul sekali. Berapa ID hilang dan berapa baris berlebih?',
          '15 hilang dan 15 berlebih', ['0 hilang dan 0 berlebih', '15 hilang dan 0 berlebih', '0 hilang dan 15 berlebih', '30 hilang dan 15 berlebih'],
          'Bandingkan himpunan ID unik sebelum membandingkan banyak baris.',
          '1.200 − 1.185 = 15 ID tidak tiba. Tambahan 15 baris mengembalikan jumlah ke 1.200 tetapi tidak memulihkan kelengkapan.'],
        ['Pengajuan yang gagal validasi hilang dari layar dan tidak pernah dikirim ulang. Tujuan audit memastikan seluruh pengajuan memiliki status akhir yang dapat dijelaskan. Titik awal uji yang tepat adalah …',
          'Log penerimaan sebelum validasi, ditelusuri ke status setiap pengajuan.',
          ['Daftar pengajuan yang telah dinyatakan berhasil oleh proses validasi.', 'Berkas yang telah memperoleh nomor keputusan dan diteruskan ke pemohon.', 'Rekap pembayaran yang dihasilkan setelah keputusan pengajuan diterbitkan.', 'Daftar pemohon yang telah menyelesaikan survei kepuasan akhir layanan.'],
          'Cari titik ketika kasus gagal dan berhasil masih sama-sama tercatat.',
          'Semua daftar hilir dapat kehilangan pengajuan gagal. Mulai dari log awal yang telah diuji kelengkapannya, termasuk status ditolak dan tertunda.'],
        ['Rekening pemasok dapat diganti setelah verifikasi tagihan tanpa persetujuan ulang. Pembayaran kemudian memakai rekening terbaru. Kontrol preventif paling tepat untuk celah waktu tersebut adalah …',
          'Batalkan otorisasi lama saat rekening berubah dan wajibkan verifikasi ulang.',
          ['Tambahkan laporan perubahan rekening pada rapat evaluasi akhir triwulan.', 'Naikkan frekuensi pencadangan tabel pemasok menjadi dua kali sehari.', 'Kirim bukti transfer ke pemasok segera setelah dana berhasil disalurkan.', 'Tambah pemeriksaan harga sebelum tagihan memperoleh persetujuan awal.'],
          'Lihat perubahan di antara persetujuan dan eksekusi.',
          'Kaitkan persetujuan dengan versi rekening yang benar. Pemberitahuan setelah transfer baru mendeteksi masalah ketika dana sudah berpindah.']
      ]],
    ['metode', 'Penerapan metodologi pengawasan', 'penerapan-metode', 'saipi',
      'Mulai dari pertanyaan audit. Tentukan kriteria, populasi, periode, pemilihan sampel, prosedur dan batas simpulan. Observasi memberi gambaran saat diamati. Pelaksanaan ulang menguji cara kerja. Konfirmasi dapat menguatkan fakta dari sumber lain.',
      'Sepuluh tagihan terbesar dipilih sengaja. Dua bermasalah berarti dua kasus dalam kelompok itu. Untuk memperkirakan tingkat kesalahan seluruh populasi, gunakan desain sampel yang mendukung proyeksi.', [
        ['Tim sengaja memilih 40 dari 4.000 transaksi karena semuanya diproses saat libur. Delapan tidak berotorisasi. Tanpa informasi lain, pernyataan mana yang didukung?',
          'Sebanyak 20% dari 40 transaksi yang diuji tidak berotorisasi.',
          ['Sebanyak 800 dari seluruh transaksi pasti tidak berotorisasi.', 'Sebanyak 20% dari nilai rupiah populasi tidak berotorisasi.', 'Seluruh transaksi yang terjadi pada hari kerja telah berotorisasi.', 'Semua penyimpangan disebabkan oleh petugas yang bertugas saat libur.'],
          'Periksa penyebut dan dasar pemilihan sampel.',
          '8/40 = 20% pada transaksi yang diuji. Seleksi tertuju dan ketiadaan nilai transaksi membatasi proyeksi ke seluruh jumlah atau rupiah populasi.'],
        ['Mesin menghitung denda 0,2% per hari, maksimum 3% dari nilai dasar. Tujuan uji adalah memastikan pembatasan bekerja. Kasus mana paling jelas membedakan perhitungan dengan dan tanpa batas?',
          'Terlambat 16 hari dengan nilai dasar Rp100 juta.',
          ['Terlambat 15 hari dengan nilai dasar Rp100 juta.', 'Terlambat 14 hari dengan nilai dasar Rp200 juta.', 'Terlambat 10 hari dengan nilai dasar Rp300 juta.', 'Terlambat 5 hari dengan nilai dasar Rp500 juta.'],
          'Cari input saat hasil mentah melampaui batas persentase.',
          'Pada hari ke-15 hasil mentah sudah tepat 3% sehingga kedua algoritme sama. Pada hari ke-16 hasil mentah 3,2% sedangkan seharusnya hanya Rp3 juta.'],
        ['Manajemen menyatakan piutang sudah lunas. Rekap internal menunjukkan nol, sedangkan konfirmasi debitur menyatakan masih ada saldo pada tanggal yang sama. Langkah selanjutnya yang paling tepat adalah …',
          'Rekonsiliasi rincian transaksi, bukti bank dan tanggal pembukuan kedua pihak.',
          ['Pilih konfirmasi eksternal sebagai angka akhir tanpa menelusuri perbedaan.', 'Gunakan angka internal karena ditandatangani oleh kepala bagian keuangan.', 'Catat rata-rata kedua angka untuk mengurangi bias masing-masing sumber.', 'Keluarkan debitur dari sampel dan gantikan dengan saldo yang sudah sepakat.'],
          'Periksa kemungkinan beda waktu atau salah alokasi pembayaran.',
          'Bukti yang bertentangan perlu diselesaikan. Konfirmasi independen berguna tetapi dapat berbeda akibat cut-off, alokasi atau salah pencatatan.'],
        ['SOP mengharuskan rekonsiliasi setiap Jumat sepanjang semester. Petugas memperagakan prosedur dengan benar hari ini. Bukti tambahan mana paling langsung menguji konsistensi penerapan selama semester?',
          'Arsip rekonsiliasi bertanggal dan bukti penyelesaian selisih lintas minggu.',
          ['Salinan SOP resmi dengan bukti penerimaan seluruh staf pada awal semester.', 'Video peragaan lengkap yang merekam langkah petugas dari awal hingga akhir.', 'Konfirmasi lisan petugas bahwa ia mampu menjalankan seluruh tahapan SOP.', 'Berita acara pemasangan aplikasi rekonsiliasi pada awal tahun sebelumnya.'],
          'Cocokkan cakupan waktu bukti dengan cakupan simpulan.',
          'Demonstrasi hari ini menunjukkan kemampuan saat diamati. Periksa hasil dan tindak lanjut beberapa minggu yang tersebar, termasuk saat beban kerja tinggi.']
      ]],
    ['kka', 'Buku Audit dan KKA', 'buku-audit-kka', 'kka',
      'Gunakan indeks berkas audit untuk menemukan dokumen lintas periode dan pekerjaan periode berjalan. Kertas kerja audit (KKA) harus memungkinkan pereviu menelusuri tujuan, prosedur, sumber, hasil, simpulan dan siapa yang mengerjakan serta mereviu. Hubungkan ke laporan hasil audit (LHA).',
      'Simpulan LHA-02 mengacu KKA B3. B3 mencantumkan kriteria, 25 ID sampel, hasil uji, dua pengecualian dan dokumen pendukung B3a–B3b. Pereviu dapat mengulang uji.', [
        ['Tim membedakan berkas permanen yang berguna lintas tahun dan berkas berjalan khusus periode. Pasangan penempatan yang paling tepat adalah …',
          'Permanen berisi mandat pembentukan unit, berjalan berisi uji sampel tahun ini.',
          ['Permanen berisi daftar sampel tahun ini, berjalan berisi mandat pembentukan.', 'Permanen berisi program kerja bulan ini, berjalan berisi struktur jangka panjang.', 'Permanen berisi hitungan kas hari audit, berjalan berisi piagam audit yang berlaku.', 'Permanen berisi draf temuan tahun ini, berjalan berisi akta pendirian lembaga.'],
          'Tentukan dokumen yang biasanya tetap berguna pada penugasan berikutnya.',
          'Mandat pembentukan bersifat lintas periode dan harus dimutakhirkan bila berubah. Sampel merupakan bukti untuk periode yang diuji.'],
        ['KKA analitik hanya menyimpan gambar grafik 32 pengecualian. Setelah basis data diperbarui, pereviu mendapat 21. Apa yang perlu ditambahkan agar hasil lama dapat direproduksi?',
          'Versi ekstrak terkendali, waktu potong, logika kueri dan ID pengecualian.',
          ['Grafik beresolusi tinggi, skala sumbu yang seragam dan nama penyusun.', 'Catatan rapat pemilihan warna dashboard serta daftar penerima grafik.', 'Salinan grafik terkini berikut tanda tangan operator aplikasi sumber.', 'Rerata kedua hasil serta keterangan bahwa basis data berubah setiap hari.'],
          'Bayangkan data dan aturan apa yang diperlukan untuk mengulang perhitungan.',
          'Data berubah menurut waktu. Simpan versi yang diizinkan beserta parameter, pengolahan dan hasil rinci secara aman untuk membedakan perubahan data dan perubahan metode.'],
        ['Kriteria menetapkan verifikasi maksimal dua hari. Dari 80 berkas, 12 selesai dalam empat hari karena antrean tidak dialihkan saat petugas cuti. Pernyataan mana mengisi bagian kondisi dalam KKA?',
          'Dua belas dari 80 berkas diselesaikan dalam empat hari.',
          ['Verifikasi menurut ketentuan harus selesai maksimal dua hari.', 'Antrean tidak dialihkan ketika petugas verifikasi sedang cuti.', 'Pemohon berisiko kehilangan kesempatan mengikuti tahapan berikut.', 'Tetapkan petugas pengganti setiap kali pemeriksa utama cuti.'],
          'Bedakan apa yang diamati dari standar, penyebab dan saran.',
          'Kondisi memuat fakta aktual terukur. Batas dua hari adalah kriteria, antrean tanpa pengalihan adalah sebab, sedangkan petugas pengganti merupakan rekomendasi.'],
        ['Pereviu mendapati ringkasan LHA menyebut 14 pembayaran bermasalah, KKA induk memuat 14, tetapi rincian hanya menunjukkan 11 ID unik dan tiga baris yang belum dijelaskan. Apa langkah sebelum finalisasi?',
          'Telusuri perbedaan ke bukti sumber dan selaraskan simpulan serta referensi.',
          ['Pertahankan angka 14 karena ringkasan dan KKA induk menyajikan angka sama.', 'Ubah angka menjadi 11 hanya berdasarkan jumlah ID unik pada lembar rincian.', 'Hapus rincian yang berbeda agar laporan konsisten dengan angka KKA induk.', 'Tunda pembuktian tiga baris sampai periode tindak lanjut sesudah publikasi.'],
          'Dua ringkasan dapat berasal dari satu kesalahan yang sama.',
          'Pastikan unit analisis, kemungkinan pengulangan dan bukti tiap baris. Kesesuaian dua dokumen turunan belum mengatasi rincian yang bertentangan.']
      ]],
    ['perubahan', 'Perubahan metodologi audit intern', 'perubahan-metode', 'cacm',
      'Dalam continuous monitoring, pengelola memantau operasinya dan menangani pengecualian. Dalam continuous auditing, auditor melakukan pengujian berulang secara independen. BPKP membahas penerapan CACM dengan data pengawasan, keuangan, dan pengadaan. Kualitas data dan validasi aturan tetap penting.',
      'Alarm transaksi tengah malam melonjak setelah zona waktu server berubah. Uji jam sumber, normalisasi zona, lalu jalankan ulang periode pembanding sebelum menyimpulkan perubahan perilaku.', [
        ['Unit keuangan memantau invoice ganda setiap pagi dan menahan transaksi. APIP secara terpisah menguji ulang data dan mengukur berapa kasus yang luput tiap pekan. Apa pembagian peran yang tepat?',
          'Unit melakukan pemantauan berkelanjutan, APIP melakukan audit berkelanjutan.',
          ['Unit melakukan audit berkelanjutan, APIP melakukan pemantauan operasional.', 'Keduanya menjalankan asurans hanya karena memakai pengujian terotomasi.', 'Keduanya menjalankan konsultansi karena hasil diperbarui secara berkala.', 'APIP menjalankan kontrol pembayaran dan unit memberi asurans atas kontrol.'],
          'Lihat pemilik tindakan operasional dan pihak yang menilai secara independen.',
          'Frekuensi dan alat tidak menentukan peran. Unit menjalankan kontrol dan APIP menilai kontrol secara independen.'],
        ['Dari 100 alarm sistem, tim telah menguji semuanya dan mengonfirmasi 60 pelanggaran. Uji independen atas transaksi tanpa alarm menemukan 15 pelanggaran lagi. Jika tidak ada kasus lain, berapa proporsi seluruh pelanggaran yang terdeteksi sistem?',
          '80%', ['60%', '75%', '85%', '40%'],
          'Penyebutnya semua kasus nyata, termasuk yang lolos.',
          'Ada 60 + 15 = 75 kasus nyata. Sistem mendeteksi 60/75 = 80%. Angka 60/100 = 60% mengukur ketepatan alarm, pertanyaan yang berbeda.'],
        ['Setelah integrasi sistem, alarm transaksi di atas Rp10 juta turun menjadi nol. Nilai pada sumber baru disimpan dalam ribuan rupiah, sedangkan aturan lama membaca rupiah penuh. Apa yang paling tepat dilakukan sebelum menilai tren?',
          'Samakan satuan dan uji ulang data historis serta kasus sekitar ambang.',
          ['Simpulkan kontrol membaik karena tidak ada lagi transaksi terindikasi.', 'Pertahankan ambang numerik lama karena definisi kebijakan tidak berubah.', 'Hapus periode sebelum integrasi agar hasil pengujian terlihat konsisten.', 'Turunkan ambang sampai jumlah alarm sama dengan rata-rata periode lalu.'],
          'Uji bagaimana satu transaksi ditulis pada masing-masing sistem.',
          'Rp12 juta direkam sebagai 12.000 dalam ribuan. Bandingkan nilai yang satuannya sama dan validasi di bawah, tepat pada, serta di atas ambang.'],
        ['Tim kini menganalisis 100% baris dari aplikasi pengadaan. Pembelian darurat lewat saluran manual tidak masuk aplikasi. Apa perubahan yang diperlukan agar simpulan mencakup seluruh pengadaan?',
          'Rekonsiliasi populasi dengan register independen dan uji jalur manual.',
          ['Perbanyak frekuensi menjalankan kueri atas seluruh baris aplikasi utama.', 'Tambah aturan deteksi nilai ekstrem pada baris yang sudah berhasil dimuat.', 'Tingkatkan kapasitas server agar uji semua baris selesai dalam satu hari.', 'Batasi pengujian pada kontrak besar dalam aplikasi demi akurasi algoritme.'],
          'Tentukan apakah cakupan basis data sama dengan cakupan aktivitas.',
          'Seluruh baris dalam aplikasi dapat tetap melewatkan transaksi di luar sistem. Perlu data pembanding dan prosedur tambahan atau pengungkapan keterbatasan.']
      ]]
  ];

  const titles = ['Standar dan perilaku auditor', 'Layanan dan perencanaan', 'Pengendalian dan risiko fraud', 'Proses bisnis dan pengujian', 'Kertas kerja dan audit berkelanjutan'];
  // Setiap contoh Hint memakai kasus lain untuk melatih penalaran yang sama.
  const hints = {
    standar: [
      'Mantan pengelola inventaris diminta menilai pengelolaan barang yang ia putuskan empat bulan lalu. Minta pemeriksa lain untuk bagian itu.',
      'APIP memfasilitasi lokakarya layanan desa. Saat menilai layanan itu kelak, pimpinan mengevaluasi sifat saran dan objektivitas personel.',
      'Untuk mengukur waktu antrean klinik, seratus kuitansi tidak menggantikan waktu kedatangan dan waktu mulai dilayani.',
      'Jika satu gudang material tidak bisa diakses, laporkan pembatasan dan nilai dampaknya sebelum menyimpulkan kondisi seluruh stok.'
    ],
    etik: [
      'Auditor memiliki investasi di penyedia jasa. Ia memberi tahu atasan sebelum pembagian sampel agar konflik dapat dinilai.',
      'Untuk mengajari pengolahan gaji kepada peserta luar, gunakan daftar pegawai fiktif dan nilai simulasi.',
      'Tim yang belum memahami konstruksi jembatan mengusulkan ahli teknik untuk menilai mutu beton.',
      'Jika tabel jumlah aset pada laporan final salah secara material, kirim koreksi ke penerima yang pernah memperoleh angka tersebut.'
    ],
    layanan: [
      'Saat sekolah merancang kas kecil, auditor dapat mengusulkan pemisahan peran. Kepala sekolah menetapkan prosedurnya.',
      'Kegiatan bertajuk diskusi bisa menghasilkan simpulan asurans jika auditor menguji bukti kepatuhan dan melaporkannya secara independen.',
      'Penasihat dapat merancang contoh formulir pengeluaran. Persetujuan pembayaran tetap di unit keuangan.',
      'Untuk pendampingan persediaan, sepakati sejak awal gudang yang dicakup, peran, sasaran dan hasil yang diharapkan.'
    ],
    rencana: [
      'Pembukaan kantor cabang mengubah daftar objek yang bisa diaudit sebelum tim memilih prioritas tahun depan.',
      'Dengan batas 8 hari, dua tugas 5 dan 3 hari bernilai 9 + 7 mengungguli satu tugas 8 hari bernilai 15.',
      'Untuk mencari penjualan yang belum dibukukan, ikuti dokumen pengiriman ke jurnal penjualan.',
      'Saat cara penyaluran berubah dari tunai menjadi transfer, revisi program untuk menguji kedua jalur dan ajukan persetujuan.'
    ],
    grc: [
      'Verifikasi identitas saat registrasi adalah kontrol. Pengujian berkala atas kepatuhan petugas merupakan pemantauan.',
      'Jika peluang sisa 3 dan dampak 4, hasil kali 12. Batas 10 terlampaui dua poin.',
      'Dua tanda tangan digital belum membuktikan dua pejabat berbeda jika satu orang menguasai kedua akun.',
      'Kepala program memutuskan penanganan risiko keterlambatan. Auditor menilai apakah respons itu memadai.'
    ],
    fraud: [
      'Pembelian komputer berulang dapat disebabkan kebutuhan berbeda waktu. Telusuri kapan tiap kebutuhan pertama kali diketahui.',
      'Dua pemasok mencantumkan nomor kontak sama. Periksa afiliasi dan data pembanding sebelum menarik simpulan.',
      'Utang pribadi menciptakan tekanan. Kunci brankas tanpa pengawasan membuka kesempatan. Dalih akan mengembalikan uang adalah rasionalisasi.',
      'Lima tagihan sah dibayar ganda masing-masing Rp2 juta. Dua kelebihan dikembalikan, maka masih tersisa 3 × Rp2 juta.'
    ],
    proses: [
      'Sebelum membayar 100 kursi, cocokkan pesanan dan faktur dengan jumlah yang benar-benar diterima gudang.',
      'Dari 90 nomor asal, keluaran berisi 88 nomor unik dan dua pengulangan. Total sama, dua nomor hilang.',
      'Untuk memeriksa keluhan yang belum mendapat jawaban, mulai dari register seluruh keluhan masuk.',
      'Jika nilai pesanan naik setelah persetujuan, minta persetujuan atas nilai baru sebelum menerbitkan pesanan.'
    ],
    metode: [
      'Empat kesalahan dari 20 berkas termahal memberi angka 20% untuk kelompok itu. Berkas murah belum terwakili.',
      'Potongan 1% sehari maksimal 5%. Hari keenam membedakan algoritme berbatas dari perhitungan biasa.',
      'Jika catatan gudang dan pembeli berbeda, telusuri tanggal pengiriman dan penerimaan sebelum membetulkan kedua catatan.',
      'Satu demonstrasi pencadangan tidak menjelaskan kinerja setahun. Periksa catatan hasil pencadangan sepanjang tahun.'
    ],
    kka: [
      'Akta pendirian relevan lintas tahun. Hasil hitung fisik kas 31 Desember melekat pada periode itu.',
      'Untuk mengulang analisis absensi, simpan versi data yang sah, parameter periode dan rumus penghitungan keterlambatan.',
      'Standarnya seluruh kendaraan diperiksa. Fakta bahwa dua dari sepuluh terlewat merupakan kondisi.',
      'Jika laporan menyebut lima tagihan sedangkan daftar pendukung berisi empat, identifikasi bukti tiap tagihan sebelum mengoreksi angka.'
    ],
    perubahan: [
      'Pengelola meninjau transaksi setiap hari. Auditor memeriksa secara independen seberapa efektif tinjauan tersebut.',
      'Sistem menangkap 9 kesalahan dan melewatkan 3. Cakupan deteksi = 9/(9+3) = 75%.',
      'Berat berubah dari kilogram ke gram. Gunakan batas 2.000 gram untuk kebijakan maksimum 2 kilogram.',
      'Semua penjualan daring sudah diuji, tetapi gerai tunai belum dicakup. Cocokkan dengan daftar semua kanal penjualan.'
    ]
  };

  const questions = [];
  const modules = titles.map((title, i) => {
    const materiId = 'aud-bpkp-cat-' + units[i * 2][0];
    const chapters = units.slice(i * 2, i * 2 + 2);
    const sections = chapters.map(([slug, sub, skill, key, theory, example, cases], chapter) => {
      const fam = 'aud-cat-' + slug;
      cases.forEach(([q, answer, alternatives, trick, explanation, ref = key], n) => {
        const options = alternatives.slice();
        const ans = (i + [2, 0, 4, 1][n] + chapter * 3) % 5;
        options.splice(ans, 0, answer);
        questions.push({
          id: 'SKB-AUD-CAT-' + slug + '-X000' + (n + 1), category: 'Auditor', examType: 'SKB',
          auditorCase: true, auditorSkill: skill, sub, materiId, fam, chapter, level: 'HOTS',
          q, options, ans, explanation, trick, source: sources[ref][1],
          studyHint: { rule: sub, example: hints[slug][n], start: trick }
        });
      });
      const [label, url] = sources[key];
      return { title: sub, fam: [fam], html: '<p>' + theory + '</p><p><strong>Contoh penerapan.</strong> ' + example +
        '</p><p><a class="link" href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a></p>' };
    });
    return { id: materiId, title: 'CAT Auditor · ' + title, group: 'SKB', skbCategory: 'AUDITOR',
      buckets: ['SKB_AUDITOR'], allowLong: true, famOnly: true, summary: chapters.map(c => c[1]).join(' · '), sections };
  });
  window.MATERI.push(...modules);
  window.MATERI.find(t => t.id === guideId).sections.push({
    title: 'Latihan CAT dan non-CAT · asal bahan',
    html: '<p>Mulai dari 10 pokok Auditor Ahli Pertama TA 2024. Setiap modul berisi dua bab dan delapan kasus. Pembagian merata ini untuk diagnosis belajar. Soal dan pembahasan disusun GOCPNS.</p><ol>' +
      modules.map(t => '<li><a class="link" href="#/materi/' + t.id + '">' + t.title + '</a></li>').join('') +
      '</ol><p>Di Tryout SKB Auditor, kerjakan 40 kasus lintas topik. Lanjutkan ke latihan wawancara tertulis umum atau TI. Gunakan pengalaman nyata dan hilangkan identitas sensitif.</p>' +
      '<p>Acuan penyusunan latihan non-CAT</p><ul>' + ['jadwal', 'peran'].map(k => '<li><a class="link" target="_blank" rel="noopener noreferrer" href="' + sources[k][1] + '">' + sources[k][0] + '</a></li>').join('') +
      '</ul><p>Latihan publik untuk membandingkan ragam pertanyaan. Situs ini tidak menetapkan kisi-kisi atau kunci resmi.</p>' +
      '<ul><li><a class="link" target="_blank" rel="noopener noreferrer" href="https://www.klikpendidikan.id/cpns-pppk/35814152816/kumpulan-soal-latihan-skb-cpns-tahun-2024-untuk-formasi-auditor-ahli-pertama">Klik Pendidikan · Auditor 2024</a></li>' +
      '<li><a class="link" target="_blank" rel="noopener noreferrer" href="https://jawaraasn.com/blog/soal-skb-auditor-ahli-pertama-2026">JawaraASN · latihan Auditor</a></li>' +
      '<li><a class="link" target="_blank" rel="noopener noreferrer" href="https://www.detik.com/jogja/bisnis/d-7666476/35-contoh-soal-psikotes-skb-cpns-2024-dan-jawabannya-untuk-latihan">detikJogja · psikotes CPNS umum</a></li></ul>'
  });
  window.registerCPNSQuestions({ packId: 'skb-auditor-kasus', bucket: 'SKB_AUDITOR', questions });
})();

// Kasus uji batas khusus untuk pengulangan setelah soal metode pengawasan.
(() => {
  const source = 'SKB-AUD-CAT-metode-X0002';
  const item = window.MASTER_DB.SKB_AUDITOR.find(q => q.id === source);
  if (!item) return;
  const reviewFamily = item.reviewFamily = 'audit-uji-batas';
  window.registerCPNSQuestions({ bucket: 'SKB_AUDITOR', packId: 'audit-uji-batas', questions: [
    ['Sistem membayar Rp20.000 per jam dengan plafon Rp100.000 per hari. Auditor ingin membedakan perhitungan yang mematuhi batas dari perhitungan yang mengabaikannya. Masukan mana yang paling informatif?',
      ['1 jam', '4 jam', '5 jam', '6 jam', '0 jam'], 3,
      'Pada 5 jam kedua rumus sama-sama menghasilkan Rp100.000. Pada 6 jam rumus tanpa batas memberi Rp120.000, sedangkan sistem yang sesuai tetap memberi Rp100.000.'],
    ['Diskon sistem adalah 10% dari pesanan, paling banyak Rp30.000. Data uji mana yang menghasilkan diskon berbeda jika batas maksimum gagal diterapkan?',
      ['Rp300.000', 'Rp325.000', 'Rp275.000', 'Rp250.000', 'Rp225.000'], 1,
      'Batas tercapai pada Rp300.000. Pesanan Rp325.000 seharusnya mendapat Rp30.000. Tanpa pembatasan nilai diskonnya Rp32.500.']
  ].map(([q,options,ans,explanation], i) => ({
    id: 'AUD-ULANG-BATAS-' + (i+1), examType: item.examType, category: item.category, sub: item.sub,
    reviewFamily, reviewFor: source, reviewOnly: true, fam: reviewFamily, q, options, ans, explanation,
    trick: 'Cari masukan yang melewati batas, lalu bandingkan dua hasil yang diharapkan.'
  })) });
})();
