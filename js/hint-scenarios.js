/* Contoh pasangan untuk kasus yang mempunyai batas kewenangan atau urutan langkah khusus.
   Kunci memakai ID soal, sehingga contoh tetap sama saat opsi diacak. */
(() => {
  const guides = new Map();
  function pair(ids, example, solution, rule) {
    for (const id of ids.split(' ')) guides.set(id, { example, steps: [solution], rule });
  }

  // Setiap modul Auditor TI mempunyai empat kasus. Gunakan pertanyaan pemeriksaan
  // dari penulis soal, lalu peragakan pengujiannya pada transaksi lain.
  function audit(module, number, example, solution) {
    pair('SKB-AUD-TI-' + module + '-X000' + number, example, solution);
  }
  audit('etika', 1, 'Hanya 20 retur bulan Mei yang diuji. Bolehkah laporan menjamin seluruh retur tahun ini?',
    'Garisbawahi “Mei” dan “tahun ini”. Batasi klaim pada cakupan bukti atau perluas pengujian sebelum memperluas simpulan.');
  audit('etika', 2, 'Seorang pemeriksa baru saja berhenti mengelola persetujuan kredit. Ia diminta menilai proses itu.',
    'Bandingkan riwayat tugas dengan objek pemeriksaan. Laporkan potensi menilai pekerjaan sendiri agar penugasan ditinjau.');
  audit('etika', 3, 'Tim audit diminta memberi saran syarat pembelian sekaligus menetapkan pemenang.',
    'Pisahkan memberi masukan dari membuat keputusan. Uji siapa yang kelak bertanggung jawab atas pilihan penyedia.');
  audit('etika', 4, 'Uji ketepatan jam lembur membutuhkan ID, tanggal dan jam kerja. File juga berisi alamat keluarga.',
    'Pasangkan tiap kolom dengan satu langkah uji. Alamat tidak terpakai, jadi keluarkan dari ekstrak dan batasi akses.');
  audit('risiko', 1, 'Ada enam layanan, tetapi waktu hanya cukup untuk satu audit. Bagaimana memilihnya?',
    'Susun daftar lengkap, bandingkan kemungkinan dan dampak kegagalan, lalu tentukan objek prioritas. Rincian sampel menyusul.');
  audit('risiko', 2, 'Pembayaran berhasil, tetapi balasan terlambat dan aplikasi mengirim perintah lagi.',
    'Ikuti satu ID dari permintaan sampai pencatatan. Uji apakah pengiriman ulang dengan ID sama bisa menghasilkan dua pembayaran.');
  audit('risiko', 3, 'Hari ini kasir gagal menyetujui transaksinya sendiri. Apakah pembatasan selalu aktif selama semester lalu?',
    'Percobaan hari ini menunjukkan kondisi sekarang. Untuk enam bulan, cari riwayat konfigurasi dan jejak persetujuan lintas bulan.');
  audit('risiko', 4, 'Nilai risiko salah bayar semula 16. Sesudah validasi rekening, tim menilai ulang menjadi 6.',
    'Beri garis pemisah saat kontrol diterapkan. Angka sebelum kontrol menggambarkan risiko inheren, angka sesudahnya risiko residual.');
  audit('spbe', 1, 'Tim memasukkan tanggal pinjam dan kembali untuk mengecek denda otomatis. Apa yang diuji?',
    'Tuliskan keluaran yang diperiksa. Kesesuaian hasil hitung dengan aturan bisnis mengarah ke fungsi aplikasi.');
  audit('spbe', 2, 'Kode 2 berarti “dibayar” di loket dan “menunggu” di gudang. Pesan diterima tanpa galat.',
    'Pisahkan keberhasilan pengiriman dari kesamaan makna. Cocokkan kamus kode dan pemetaan di kedua sistem.');
  audit('spbe', 3, 'Tujuan antrean daring ialah memangkas waktu tunggu. Laporan hanya menghitung unduhan.',
    'Ukur selang kedatangan sampai dilayani sebelum dan sesudah program. Unduhan hanya menunjukkan penggunaan awal.');
  audit('spbe', 4, 'Manajemen meminta simpulan independen atas keamanan jaringan. Tim baru memiliki surat tugas inventarisasi.',
    'Cocokkan tujuan permintaan dengan ruang lingkup dan kewenangan dalam surat tugas sebelum memilih prosedur.');
  audit('akses', 1, 'Pegawai pindah pada 4 Juni. Daftar hari ini menunjukkan ia sudah kehilangan akses lama.',
    'Temukan waktu pencabutan di log. Bandingkan dengan 4 Juni untuk mengukur lama akses berlebih.');
  audit('akses', 2, 'Tiga kasir memakai identitas KASIR01. Log hanya menunjukkan KASIR01 mengubah harga.',
    'Coba telusuri tindakan ke satu orang. Catatan perlu menghubungkan identitas individu, sesi, waktu dan objek perubahan.');
  audit('akses', 3, 'Semua formulir lembur disetujui. Bagaimana mencari lembur yang tidak punya formulir?',
    'Mulai dari catatan jam kerja lalu telusuri ke formulir. Memulai dari formulir akan melewatkan kejadian tanpa formulir.');
  audit('akses', 4, 'Gangguan besar memerlukan rilis sebelum rapat persetujuan rutin.',
    'Cari jalur darurat yang sah. Periksa otorisasi, catatan perubahan, cara pemulihan, serta pemeriksaan setelah rilis.');
  audit('aplikasi', 1, 'Kolom harga terkunci di layar kasir. Harga juga bisa diimpor dari berkas.',
    'Daftar semua jalur perubahan. Uji apakah aturan persetujuan berlaku juga pada impor dan layanan antarprogram.');
  audit('aplikasi', 2, 'Sumber berisi A, B, C. Tujuan berisi A, A, C. Apakah tiga baris cukup membuktikan kelengkapan?',
    'Cocokkan ID dua arah dan hitung kemunculannya. A ganda menutupi hilangnya B meskipun total baris sama.');
  audit('aplikasi', 3, 'Dari 100 permohonan jatuh tempo, 80 selesai dan 76 tepat waktu. Laporan menampilkan 95%.',
    '76 ÷ 80 menilai yang selesai. Jika target mencakup semua yang jatuh tempo, hitung 76 ÷ 100 = 76%.');
  audit('aplikasi', 4, 'Dua siswa menerima bantuan lewat rekening wali yang sama. Apakah pasti dibayar ganda?',
    'Bandingkan identitas penerima, jenis hak dan periode. Rekening bersama hanya alasan untuk memeriksa lebih jauh.');
  audit('operasi', 1, 'Layanan berhenti 10.00, data terakhir utuh 09.45, layanan kembali 11.10.',
    'Dari 10.00 mundur 15 menit untuk celah data, maju 70 menit untuk durasi gangguan. Bandingkan masing-masing dengan target RPO dan RTO.');
  audit('operasi', 2, 'Dasbor menampilkan 18 perangkat sehat. Inventaris mencatat 22 perangkat wajib dipantau.',
    'Mulai dari 22 ID inventaris lalu cocokkan ke dasbor. Periksa empat ID yang belum terwakili jika 18 ID cocok dan unik.');
  audit('operasi', 3, 'Sekolah menentukan tujuan pengolahan nilai, penyedia menjalankan sistem, auditor menguji proses.',
    'Petakan penentu tujuan, pelaksana instruksi dan pemeriksa. Cocokkan kewajiban yang ditanya dengan perannya.');
  audit('operasi', 4, 'Semua salinan mingguan berhasil dibuat. Target pemulihan dua jam.',
    'Lakukan simulasi pemulihan, ukur waktu sampai aplikasi dapat dipakai, lalu periksa kelengkapan data hasil pemulihan.');
  audit('data', 1, 'Satu kuitansi Rp40.000 memiliki tiga status. Setelah tabel digabung, totalnya Rp120.000.',
    'Hitung baris per ID sebelum dan sesudah penggabungan. Tiga status menggandakan nilai satu kuitansi. Tetapkan satu baris per transaksi sebelum menjumlah.');
  audit('data', 2, 'Dua faktur bernomor sama muncul dalam hasil analisis. Salah satunya mungkin pembatalan.',
    'Telusuri kontrak, dokumen pembatalan dan arus pembayaran. Nomor serupa menunjukkan calon kasus yang perlu dibuktikan.');
  audit('data', 3, 'Unit kas memeriksa pengecualian harian. Tim independen ingin menilai apakah pemeriksaan itu berfungsi.',
    'Pisahkan pelaksana kontrol dari pengujinya. Tim independen memilih sampel dan menguji ulang tindak lanjut unit kas.');
  audit('data', 4, 'Semua tarif tiket ditetapkan Rp20.000 atau Rp25.000. Apakah dominasi digit 2 mencurigakan?',
    'Periksa cara angka dibentuk. Dua tarif tetap memang memaksa digit awal yang sama sehingga distribusi alami kurang cocok.');
  audit('vendor', 1, 'Kontrak arsip digital segera berakhir. Data hanya bisa dibaca aplikasi penyedia lama.',
    'Simulasikan pindah penyedia. Periksa format ekspor, biaya, batas waktu serah terima dan kemampuan membaca ulang data.');
  audit('vendor', 2, 'Berita acara menyebut pekerjaan lengkap. Hasil uji mencatat fitur wajib gagal.',
    'Cocokkan persyaratan, hasil uji ulang dan bukti perbaikan pada tanggal penerimaan. Telusuri perbedaan sebelum menyimpulkan.');
  audit('vendor', 3, 'Penyedia menguji keamanan gedung pusat data. Siapa yang mengatur izin baca folder pelanggan?',
    'Pisahkan lapisan fisik dan konfigurasi pelanggan. Bukti pengamanan gedung belum menjawab siapa bisa membuka folder.');
  audit('vendor', 4, 'Kontrak mengecualikan dua jam perawatan dari 100 jam. Di luar perawatan ada satu jam gangguan.',
    'Penyebutnya 98 jam dan layanan tersedia 97 jam. Gunakan 97 ÷ 98 untuk membandingkan hasil dengan kontrak.');
  audit('bukti', 1, 'Status faktur saat ini “lunas”. Bagaimana memeriksa apakah pelunasan terjadi dalam 24 jam?',
    'Ambil cap waktu penerimaan dan pelunasan untuk ID yang sama. Selisih keduanya bisa diuji terhadap batas waktu.');
  audit('bukti', 2, 'Satu rekap mendasari dua temuan. Pereviu ingin mengulang hitungan temuan kedua.',
    'Hubungkan tiap klaim ke langkah analisis, filter, sumber dan baris bukti yang dipakai. Periksa apakah hitungan bisa diulang.');
  audit('bukti', 3, 'Alamat pengiriman salah karena perubahan pelanggan terlambat diteruskan. Paket lama sudah dikirim ulang.',
    'Kirim ulang menyelesaikan kasus lama. Untuk mencegah pengulangan, uji alur pembaruan alamat dan siapa yang memantau kegagalan.');
  audit('bukti', 4, 'Aturan persetujuan baru terbit Senin. Manajemen mengusulkan temuan ditutup Jumat.',
    'Pilih transaksi sesudah Senin dan periksa jejak persetujuan. Dokumen terbit membuktikan aturan dibuat, pelaksanaan perlu bukti transaksi.');

  function tkp(numbers, example, solution) {
    pair(numbers.split(' ').map(n => 'SKD-TKP-EB-' + n).join(' '), example, solution);
  }
  tkp('432 283', 'Penumpang gagal mengirim aduan bagasi. Lebih membantu memberi tautan atau mendampingi sampai ada nomor tiket?',
    'Nomor tiket membuktikan aduan masuk. Teruskan ke petugas bagasi dan jelaskan cara melacaknya. Jadwal penggantian ditentukan unit tersebut.');
  tkp('119 221 543 808', 'Pemohon kesulitan mengisi formulir saat loket ramai. Haruskah ia langsung dilayani mendahului antrean?',
    'Bantu di meja informasi dan cek syarat jalur prioritas. Kesulitan teknis bisa ditangani sambil menjaga giliran verifikasi.');
  tkp('120 128', 'Berkas izin sudah diterima, tetapi belum berpindah ke pemeriksa. Cukupkah meminta warga menunggu?',
    'Gunakan bukti terima untuk menelusuri hambatan, hubungi pemeriksa, lalu sepakati waktu memberi kabar. Warga bisa mengikuti tindak lanjut.');
  tkp('249', 'Taman baca butuh pendamping setiap Sabtu. Anda hanya luang dua Sabtu per bulan.',
    'Tawarkan dua tanggal tetap dan sepakati tugas. Bandingkan dengan janji hadir setiap minggu yang sulit ditepati.');
  tkp('266', 'Pelamar dengan hambatan penglihatan akan menjalani tes menyusun laporan. Apa yang boleh disesuaikan?',
    'Tanyakan kebutuhan format dan sediakan pembaca layar bila diperlukan. Ketepatan laporan tetap dinilai dengan kriteria yang sama.');
  tkp('483 244 567', 'Rekap jatuh tempo pukul 14.00. Pukul 13.00 atasan meminta bantuan menelaah berkas selama dua jam.',
    'Sebut sisa pekerjaan dan waktu nyata. Usulkan bagian yang bisa dibantu setelah rekap atau sepakati prioritas baru bersama atasan.');
  tkp('110', 'Dua posko membawa paket ke alamat yang sama. Bagaimana mencegah ada keluarga terlewat?',
    'Satukan daftar penerima, cocokkan identitas, lalu bagi wilayah dan tetapkan siapa yang memperbarui status.');
  tkp('121 274', 'Saat pendaftaran, pengunjung menunjukkan tanda yang tertulis dalam prosedur prioritas fasilitas.',
    'Hubungi petugas penilai sesuai prosedur. Selesaikan administrasi pendukung sambil menjaga akses bagi pengunjung lain.');
  tkp('123 816', 'Portal laporan mati saat pintu masuk gedung ditutup karena kerusakan.',
    'Pakai kanal cadangan resmi untuk memberi tahu pengelola dan pengguna. Sertakan lokasi, rute alternatif terverifikasi dan catatan laporan.');
  tkp('125 270 709', 'Peserta diskusi menyela pembicara karena keberatan pada angka laporan.',
    'Pulihkan giliran pembicara lalu beri waktu untuk memeriksa angka. Bandingkan menertibkan perilaku dengan menutup ruang koreksi.');
  tkp('173 268 273 793', 'Tamu ingin merekam prosesi di kampung yang baru dikunjungi. Hanya bagian tertentu terbuka untuk umum.',
    'Tanyakan makna dan batas izin kepada penyelenggara. Pilih cara berpartisipasi yang disepakati bersama.');
  tkp('176 286', 'Rapat pagi selalu mundur karena jadwal dua tim bertabrakan.',
    'Jelaskan dampak pada layanan, dengarkan kendala lalu sepakati pengganti atau jam yang bisa dipenuhi. Uji pada pertemuan berikutnya.');
  tkp('183 424 446 546', 'Dua usulan pemeriksaan bersaing. Satu datang dari senior, satu dari staf baru.',
    'Uji keduanya pada sampel serupa. Bandingkan waktu dan jumlah kesalahan lalu jelaskan perbaikan dengan satu contoh.');
  tkp('184 251 479', 'Laporan wajib dikirim siang ini. Angka tiga cabang sudah sah, cabang keempat baru memberi perkiraan.',
    'Isi format wajib dengan data sah. Tandai yang sementara dan jadwalkan konfirmasi. Pembaca bisa membedakan fakta dari perkiraan.');
  tkp('210 271 276 754', 'Anda menuju rapat ketika melihat pohon tumbang menutup jalan.',
    'Dari tempat aman, hubungi petugas dengan lokasi tepat. Kabari penyelenggara agar tugas yang mendesak bisa dialihkan.');
  tkp('217', 'Pembeli memesan cetakan warna, tetapi menerima cetakan hitam putih. Siapa yang perlu dilibatkan?',
    'Cek pesanan, akui selisihnya, hubungi bagian cetak untuk koreksi dan konfirmasikan jadwal yang benar-benar tersedia.');
  tkp('223 227 681', 'Sejumlah pegawai baru keluar. Atasan mengusulkan seminar motivasi.',
    'Periksa catatan keluar dan wawancara terlebih dahulu. Jika masalahnya jalur karier, pendampingan dan informasi kesempatan lebih langsung menyasar penyebab.');
  tkp('226 731', 'Juri mengetahui saudaranya ikut lomba yang ia nilai. Cukupkah berjanji akan adil?',
    'Laporkan hubungan itu dan minta pengalihan penilaian. Langkah yang bisa diperiksa melindungi independensi proses.');
  tkp('242 246 436', 'Unit harus memakai alat pelaporan baru pekan depan sementara layanan tetap berjalan.',
    'Petakan tugas yang berubah, minta pelatihan untuk bagian yang belum dikuasai, lalu uji alur terbatas sambil menjaga layanan.');
  tkp('243 248 275', 'Catatan inventaris berubah tanpa penjelasan. Seorang rekan meminta Anda memperbaikinya langsung.',
    'Amankan bukti awal dan catat urutan kejadian. Klarifikasi melalui pihak berwenang sebelum mengubah catatan.');
  tkp('250 406', 'Staf paling rajin datang diusulkan menjadi koordinator. Tim sering gagal memenuhi target.',
    'Tentukan keterampilan yang dibutuhkan, beri tugas koordinasi terukur lalu nilai hasilnya. Kehadiran hanya satu indikator.');
  tkp('254 255 578', 'Anggota panitia berhalangan pada hari acara tetapi bisa bekerja sebelumnya.',
    'Bedakan tugas di lokasi dari persiapan. Sepakati hasil yang bisa diserahkan lebih awal dan siapa penerimanya.');
  tkp('258 376 516 791', 'Daftar giliran yang keliru sudah dibagikan dan dua meja kosong besok.',
    'Hubungi pengguna versi lama, atur pengganti, terbitkan koreksi dan tambahkan pemeriksaan sebelum jadwal berikutnya dikirim.');
  tkp('267', 'Klub punya Rp600.000 untuk tiga bulan. Anggota ingin membelanjakan Rp500.000 di awal.',
    'Hitung sisa Rp100.000 bersama anggota. Cocokkan dengan kebutuhan dua bulan berikut lalu tetapkan prioritas.');
  tkp('425 492 495', 'Tamu datang saat dokumen pribadi warga terbuka di monitor.',
    'Amankan layar dahulu. Lanjutkan percakapan dengan materi yang boleh diakses tamu atau arahkan ke penanggung jawab.');
  tkp('427', 'Draf selesai sebelum tenggat. Aplikasi baru kadang mengubah format tanggal.',
    'Periksa bagian rawan pada hasil ekspor, kirim melalui jalur resmi dan pastikan penerimaan sebelum beralih ke tugas lain.');
  tkp('428', 'Teman meminta salinan soal ujian yang masih berlangsung di kelas lain.',
    'Tolak membagikan bahan terbatas. Tawarkan belajar dengan contoh buatan sendiri agar bantuan tetap adil.');
  tkp('441 442 453', 'Jadwal kursus bertabrakan dengan tanggung jawab keluarga. Ada kemungkinan kelas pengganti.',
    'Cek syarat dan jadwal alternatif, bicarakan kebutuhan pihak terkait, lalu ajukan pilihan yang dapat dijalankan sebelum tenggat.');
  tkp('716 717', 'Forum menggunakan banyak singkatan yang hanya dipahami anggota lama.',
    'Jelaskan istilah dengan contoh, buka giliran tanggapan dan minta peserta merangkum kesepakatan dengan kata sendiri.');
  tkp('ANT-45', 'Pesan anonim menyebut sebuah kegiatan berbahaya tanpa bukti pendukung.',
    'Pisahkan dugaan dari perilaku yang dapat diperiksa. Verifikasi informasi melalui penyelenggara dan jalur resmi sebelum mengambil keputusan.');

  tkp('743', 'Anda membawa kunci ruang rapat dan terjebak macet. Rapat dimulai 15 menit lagi.',
    'Kabari koordinator sekarang, minta pemegang kunci cadangan membuka ruangan dan konfirmasikan waktu tiba.');
  tkp('431', 'Pelanggan hanya punya lima menit untuk membahas dua masalah layanan.',
    'Siapkan satu bukti dan satu usulan untuk tiap masalah. Sisakan waktu untuk keputusan yang diperlukan pelanggan.');
  pair('SKD-TKP-X8005', 'Jadwal konsultasi penuh. Warga dari pulau lain harus pulang sore ini dan tersedia jalur video resmi.',
    'Periksa kelayakan jalur video, bantu pendaftaran, dan berikan bukti tindak lanjut. Giliran yang sudah terdaftar tetap terlindungi.');
  pair('SKD-TKP-X8086', 'Laporan hibah diminta besok, tetapi satu tanda terima belum tersedia.',
    'Pisahkan lampiran sah dari yang tertunda. Hubungi pemilik bukti dan sepakati jadwal pemenuhan sebelum menyatakan kelengkapan.');
  pair('SKD-TKP-X6006', 'Vendor menyebut cetak ulang sebagai fitur tambahan. Daftar uji mencatat fungsi itu gagal.',
    'Bandingkan kontrak dan langkah uji. Catat dampaknya dan bawa bukti ke pemilik kontrak sebelum menyetujui perubahan biaya.');

  function response(ids, rule, example, solution) {
    pair(ids.split(' ').map(id => id.includes('S') ? 'PSI-BPKP26-' + id : 'SKB-AUD-PSI' + id).join(' '), example, solution, rule);
  }
  response('1S01 2S01 2S05 4S01 4S04 4S08 7226', 'Bedakan hal yang sudah diuji dari dugaan dan keterbatasan yang bisa mengubah keputusan.',
    'Laporan dikirim sejam lagi. Dua angka masih berbeda karena periode sumber belum jelas.',
    'Sajikan bagian yang sudah cocok, tandai perbedaan dan jadwalkan verifikasi. Jangan menyebut seluruh laporan final.');
  response('1S02 2S07 3S01 4S06 7223', 'Cari bagian yang aman diteruskan sambil meminta kepastian atas aturan yang berbeda.',
    'Dua pemeriksa memakai batas nilai berbeda. Sebagian berkas lolos kedua batas.',
    'Kerjakan bagian yang tidak dipengaruhi perbedaan, konfirmasi kriteria dan tinjau kembali kasus yang terdampak.');
  response('1S03 2S03 3S03 4S05 7227', 'Batasi dampak kekeliruan dan periksa apakah kesalahan menjalar ke hasil lain.',
    'Rumus di satu sel merujuk bulan lama. Rumus itu disalin ke lima lembar lain.',
    'Tandai keluaran yang terpengaruh, perbaiki rujukan, lalu periksa kelima lembar sebelum melanjutkan.');
  response('1S04 2S04 3S04 3S08 4S02 7228', 'Cocokkan kebutuhan penerima dengan kewenangan akses dan data minimum.',
    'Rapat hanya memerlukan jumlah aduan. Data asli berisi alamat dan identitas pelapor.',
    'Buat ringkasan tanpa identitas dan periksa lampiran sebelum berbagi. Akses ke bahan asli tetap dibatasi.');
  response('1S05 2S02 3S06 4S03', 'Tentukan cakupan bukti baru dan catat pengaruhnya pada simpulan semula.',
    'Tanda terima baru menjelaskan satu dari tiga kekurangan yang dilaporkan.',
    'Simpan kedua versi, validasi tanggal dan ID, lalu perbarui bagian yang terbukti. Dua kasus lain masih perlu ditelusuri.');
  response('1S06 1S08 2S06 3S07 4S07 7224', 'Bandingkan dampak langsung, ketergantungan, waktu tersedia dan kapasitas yang bisa dibuktikan.',
    'Pemeriksaan butuh 90 menit, sedangkan akses sistem hanya tersisa 40 menit.',
    'Dahulukan pekerjaan yang bergantung pada sistem dan sampaikan sisa beban. Sepakati jadwal atau dukungan tanpa melewati pemeriksaan.');
  response('1S07 2S08 3S05', 'Tentukan versi acuan dan telusuri perubahan sebelum menimpa hasil orang lain.',
    'Tabel lama memiliki rumus benar. Tabel baru memuat tambahan transaksi.',
    'Bandingkan perubahan, pindahkan rumus yang diuji ke salinan terbaru dan validasi ulang total. Simpan riwayat kedua versi.');
  response('3S02 7221', 'Perhatikan kapan akurasi mulai turun dan bagian mana yang perlu diperiksa ulang.',
    'Setelah dua jam input, tiga kode terakhir salah salin dan jeda diperbolehkan.',
    'Ambil jeda singkat, periksa bagian sejak kesalahan mulai muncul dan kabari tim bila tenggat ikut terdampak.');
  response('7214 7218', 'Pecah kode menjadi kelompok pendek. Bandingkan setiap posisi, termasuk nol di depan.',
    'Acuan C80 | 173 | DA. Salinan C80 | 137 | DA.',
    'Awal dan akhir sama. Di kelompok tengah, 7 dan 3 bertukar tempat. Catat semua kelompok berbeda sebelum memilih.');

  window.CPNSHintScenarios = { get: id => guides.get(id) };
})();
