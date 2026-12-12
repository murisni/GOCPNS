/* Contoh mandiri. Naskah dan metadata membantu mengenali pola, sementara
   isi Hint berasal dari contoh di bawah ini. */
(function () {
  const cases = {};
  function add(key, rule, example, first, last, formula = '') {
    cases[key] = { rule, example, steps: [first, last].filter(Boolean), formula };
  }

  add('order-gap', 'Gambar satu kotak per peserta. Jika ada satu orang di antara dua pelari, nomor posisi mereka berselisih dua.',
    'Lima orang mengantre. Nia tepat di belakang Rio. Di antara Nia dan Bayu ada satu orang, dengan Bayu lebih belakang. Tari sesudah Bayu. Di mana posisi Ika?',
    'Nia paling awal nomor 2. Jika Nia nomor 3, Bayu nomor 5 dan Tari tidak kebagian tempat.',
    'Jadi Rio 1, Nia 2, Bayu 4 dan Tari 5. Kotak yang tersisa untuk Ika ialah nomor 3. Uji posisi paling awal dan paling akhir dengan cara yang sama.');
  add('order', 'Susun dari yang paling awal. Garis biasa berarti mendahului, sedangkan “tepat sebelum” berarti tidak boleh ada sela.',
    'Pameran K sebelum L. M tepat sesudah L. N sesudah M. Siapa di posisi kedua?',
    'Blok L–M tidak dapat dipisah. K harus berada di depannya, N di belakangnya.',
    'Susunan K–L–M–N menempatkan L di urutan kedua. Periksa kembali semua batas sebelum membaca urutan yang diminta.');
  add('schedule', 'Beri nama setiap kolom hari. Isi jadwal pasti, lalu uji sisa ruang untuk kelompok yang harus berurutan.',
    'Empat kelas mengisi Senin–Kamis. Tari hari Rabu, musik sebelum tari, lukis tepat sesudah musik. Kapan olahraga?',
    'Musik tidak bisa Selasa karena Rabu terisi. Satu-satunya pasangan kosong yang cocok ialah Senin–Selasa.',
    'Olahraga mendapat Kamis. Cek setiap hari terpakai persis sekali.');
  add('team', 'Mulai dari anggota wajib. Ikuti syarat “jika”, keluarkan pasangan terlarang, lalu hitung kursi tersisa.',
    'Tiga orang dipilih dari A–E. A wajib masuk dan memerlukan B. B tidak boleh bersama C. Tepat satu dari D dan E ikut, E berhalangan.',
    'A memaksa B masuk, jadi C gugur. Tersisa satu tempat.',
    'D mengisi tempat terakhir. Cek kembali ukuran tim dan setiap larangan.');
  add('not-all', 'Untuk menyangkal “semua”, cari satu anggota kelompok yang gagal memenuhi sifatnya. Jumlah pasti pengecualian belum diketahui.',
    'Klaim “Semua paket tiba tepat waktu” terbukti salah. Apa yang bisa dipastikan?',
    'Satu paket yang terlambat sudah cukup untuk menggugurkan klaim, walaupun seratus lainnya tepat waktu.',
    'Simpulannya ada setidaknya satu paket yang tidak tepat waktu. Jangan menyimpulkan bahwa semuanya terlambat atau tepat satu yang terlambat.');
  add('some-all', 'Pilih satu anggota dari kelompok yang disebut “sebagian”. Terapkan hanya aturan yang benar-benar mencakup anggota tersebut.',
    'Semua penerjemah menguasai dua bahasa. Sebagian penerjemah bekerja malam. Apa yang pasti?',
    'Ambil satu penerjemah yang bekerja malam. Sebagai penerjemah, ia juga menguasai dua bahasa.',
    'Ada pekerja malam yang menguasai dua bahasa. Kita belum tahu apakah semua pekerja malam demikian.');
  add('tollens', 'Jika akibat yang wajib terjadi ternyata tidak terjadi, telusuri kembali syaratnya. Pada rantai panjang, mundur satu panah setiap kali.',
    'Jika listrik tersambung, lampu indikator menyala. Jika indikator menyala, sensor mencatatnya. Sensor tidak mencatatnya.',
    'Indikator tidak mungkin menyala karena akan tercatat. Dengan alasan yang sama, listrik tidak tersambung.',
    'Yang sah adalah mundur dari tidak adanya akibat. Adanya akibat saja belum membuktikan penyebabnya.');
  add('converse', 'Coba bangun dua keadaan yang sama-sama memenuhi premis. Jika hasilnya berbeda, simpulan itu belum pasti.',
    'Semua anggota klub memiliki kartu. Jati memiliki kartu. Apakah Jati pasti anggota klub?',
    'Mungkin ia anggota. Namun, tamu juga bisa diberi kartu tanpa melanggar aturan pertama.',
    'Kedua keadaan cocok. Memiliki kartu saja belum cukup untuk menyimpulkan keanggotaan.');
  add('negate-if', 'Cari satu keadaan yang membuat janji bersyarat dilanggar. Syarat harus terjadi dan akibat yang dijanjikan harus gagal.',
    'Apa negasi “Jika ada pesanan, toko mengirim tanda terima”?',
    'Tanpa pesanan kita tidak bisa menunjukkan pelanggaran. Jadi pesanan harus ada.',
    'Pelanggaran terjadi bila ada pesanan dan toko tidak mengirim tanda terima.');
  add('or', 'Bedakan “atau” biasa dari “tepat satu”. Singkirkan pilihan yang sudah pasti tidak terjadi.',
    'Rapat di aula atau di studio. Aula tidak tersedia. Apa yang pasti?',
    'Minimal satu tempat harus digunakan. Aula sudah gugur.',
    'Rapat di studio. Jika hanya diketahui aula dipakai, kata “atau” biasa belum menyingkirkan studio.');
  add('data', 'Uji (1) dan (2) dari awal secara terpisah. Cari dua contoh yang menghasilkan jawaban berbeda sebelum menggabungkan data.',
    'Apakah x lebih besar dari 3? (1) x² = 16. (2) x positif.',
    'Dari (1), x bisa 4 atau −4 sehingga jawabannya bisa ya atau tidak. Dari (2), 2 dan 5 juga memberi jawaban berbeda.',
    'Gabungan syarat menyisakan 4. Satu pernyataan dianggap cukup bila jawabannya pasti, termasuk jika jawabannya selalu “tidak”.');
  add('data-compare', 'Tuliskan selisih P dan Q. Uji tanda selisihnya dengan (1) saja, lalu ulangi dari nol dengan (2) saja.',
    'P = 2x, Q = 8. Apakah P > Q? (1) x² = 25. (2) x > 6.',
    'Untuk (1), x bisa −5 atau 5. Selisih 2x − 8 dapat negatif atau positif. Data ini belum cukup.',
    'Untuk (2), 2x selalu lebih dari 12. Hubungan sudah pasti walaupun nilai x tidak tunggal. Baru gabungkan bila kedua uji terpisah gagal.');
  add('data-total', 'Periksa apakah yang ditanya adalah jumlah atau nilai tiap variabel. Jumlah bisa terkunci tanpa mengetahui setiap komponennya.',
    'Berapa a + b? (1) 3a + 3b = 24. (2) a − b = 2.',
    'Dari (1), bagi semua suku dengan 3. Jumlahnya pasti 8, walaupun kedua komponennya belum diketahui.',
    'Dari (2) saja, pasangan (3, 1) dan (5, 3) sama-sama cocok tetapi jumlahnya berbeda. Nilai tiap pernyataan secara mandiri.');
  add('tradeoff', 'Pisahkan indikator keberhasilan dan dampak samping. Cari simpulan yang mempertahankan keduanya dalam periode yang diamati.',
    'Mesin sortir mengurangi kerusakan buah dari 12% menjadi 4%. Namun, selama dua bulan pertama, laba turun karena biaya sewa. Simpulan apa yang paling didukung?',
    'Data mutu mendukung perbaikan. Data keuangan menunjukkan penurunan sementara. Keduanya dapat terjadi bersamaan.',
    'Simpulan yang tepat memuat mutu yang membaik serta beban sewa yang menekan laba awal. Klaim “selalu menguntungkan” atau “gagal total” melampaui data.');
  add('weaken', 'Pisahkan alasan dan kesimpulan. Cari fakta yang memberi penjelasan lain meski angka pada soal tetap benar.',
    'Kantor mengklaim aplikasi baru menyebabkan antrean turun. Fakta apa yang paling melemahkan kaitan tersebut?',
    'Pada saat bersamaan, jumlah loket ternyata naik dua kali lipat. Ini juga dapat mempersingkat antrean.',
    'Fakta itu melemahkan dugaan sebab tunggal. Komentar soal warna aplikasi tidak menguji hubungan sebab-akibat.');
  add('strengthen', 'Cari bukti pembanding yang mengurangi kemungkinan adanya penyebab lain.',
    'Sekolah menduga pengingat pesan singkat mengurangi keterlambatan. Bukti apa yang memperkuat dugaan itu?',
    'Dua kelas dengan jadwal dan riwayat serupa dibandingkan. Hanya satu yang menerima pengingat.',
    'Jika keterlambatan turun khusus di kelas penerima, kaitannya lebih kuat daripada sekadar laporan sesudah program.');
  add('assumption', 'Cari jembatan antara premis dan klaim. Balik dugaan itu dan lihat apakah alasan masih menopang simpulan.',
    'Kantor ingin mempersingkat antrean dengan mewajibkan pemesanan lewat internet. Asumsi apa yang diperlukan?',
    'Bayangkan mayoritas warga tidak punya akses internet. Mereka tetap datang dan memerlukan bantuan.',
    'Akses yang memadai adalah asumsi penting bagi rencana tersebut. Fakta dekorasi loket tidak menentukan hasil.');
  add('missing', 'Balik arah pencarian bila pertanyaan meminta informasi yang tidak tersedia. Coret hal yang bisa ditunjuk langsung dalam bacaan.',
    'Bus berangkat Jumat pukul 08.00 dari terminal barat dengan 22 penumpang. Mana yang belum diketahui: waktu, jumlah penumpang atau tujuan?',
    'Hari dan jam keberangkatan disebutkan. Jumlah penumpang juga tersedia.',
    'Terminal barat adalah asal. Tujuan perjalanan belum disebutkan.');
  add('reading', 'Pisahkan pernyataan utama, alasan, dan contoh. Cocokkan klaim dengan bukti dalam bacaan, termasuk batas waktu dan kelompoknya.',
    'Tiga sekolah membuka kelas sore. Di dua sekolah kehadiran meningkat, sementara satu tetap. Apakah semua berhasil meningkatkan kehadiran?',
    'Peningkatan hanya dilaporkan di dua sekolah. Satu sekolah yang tetap menjadi pengecualian.',
    'Kesimpulan yang aman menyebut sebagian sekolah dalam pengamatan. Hindari memperluasnya ke tempat lain.');
  add('synonym', 'Tentukan kelas kata dan maknanya. Ganti kata dalam satu kalimat pendek, lalu lihat apakah maksudnya tetap.',
    'Apa padanan “cermat” dalam “Pemeriksa itu cermat saat membaca catatan”?',
    '“Teliti” mempertahankan sifat pemeriksa. “Cepat” hanya menjelaskan kecepatan kerja.',
    'Pilih padanan yang menjaga arti dan fungsi kata dalam kalimat.');
  add('antonym', 'Cari kebalikan pada dimensi yang sama. Kata yang sekadar berbeda bidang belum tentu berlawanan.',
    'Apa lawan “sementara” dalam “Kantor ini memakai tempat sementara”?',
    'Yang dibandingkan adalah lamanya pemakaian. “Luas” membahas ukuran dan tidak menjawab pertanyaan.',
    '“Tetap” memberi pertentangan pada dimensi waktu.');
  add('object', 'Tandai subjek, verba, objek, lalu keterangan. Coba ubah ke kalimat pasif untuk menguji objek.',
    'Pada “Rini membawa payung ke kantor”, bagian mana yang menjadi objek?',
    'Ubah menjadi “Payung dibawa Rini ke kantor”. Payung bisa menempati posisi subjek pada kalimat pasif.',
    'Cari susunan dengan peran yang sama. Frasa “ke kantor” hanya menunjukkan tujuan.');

  // Tiap contoh numerik memakai angka lain dan diselesaikan hingga hasilnya.
  add('seq-split', 'Susun suku ganjil dan genap di dua baris. Hitung selisih di tiap baris secara terpisah.',
    '8, 40, 12, 37, 16, 34, …, …','Ganjil 8, 12, 16 naik 4. Genap 40, 37, 34 turun 3.','Isian ganjil 20 kemudian genap 31. Masukkan kembali menurut posisi semula.');
  add('seq-ratio', 'Pisahkan suku ganjil dan genap. Salah satu jalur bisa berupa penjumlahan dan jalur lain berupa perkalian.',
    '31, 3, 27, 6, 23, 12, …, …','Ganjil 31, 27, 23 turun 4. Genap 3, 6, 12 berlipat dua.','Hasilnya 19 dan 24. Uji aturan di semua pasangan sejalur.');
  add('seq-diff', 'Hitung selisih berurutan. Jika selisih belum tetap, cari selisih baris kedua.',
    '4, 9, 17, 28, …, …','Selisihnya 5, 8, 11. Selisih kedua konstan 3.','Dua selisih baru 14 dan 17. Tambahkan berturut-turut untuk memperoleh 42 dan 59.');
  add('seq-cycle', 'Coba mengulang tiga operasi berurutan. Periksa apakah angka setelah satu putaran memulai putaran yang sama.',
    '7, 14, 19, 16, 32, 37, …, …','Urutannya ×2, +5, −3. Mulai dari 16, dua langkah pertama juga cocok.','Setelah 37 kurangi 3 menjadi 34, lalu kalikan 2 menjadi 68.');
  add('seq-alternate', 'Bandingkan langkah pertama dengan ketiga, lalu langkah kedua dengan keempat. Uji dua operasi yang bergantian.',
    '9, 18, 14, 28, 24, …, …','Perubahan 9 → 18 dan 14 → 28 sama-sama ×2. Sesudahnya selalu dikurangi 4.','Lanjutkan 24 × 2 = 48 lalu 48 − 4 = 44.');
  add('seq-three', 'Tulis deret dalam baris berisi tiga angka. Baca pola tiap kolom dari atas ke bawah.',
    '4, 3, 40, 7, 6, 32, 10, 12, 24, …, …, …','Kolom pertama naik 3, kedua berlipat dua, ketiga turun 8.','Baris baru berisi 13, 24, 16. Jangan menukar posisi saat menulis hasil.');
  add('seq-recur', 'Bandingkan setiap suku dengan jumlah dua pendahulunya. Perhatikan apakah ada tambahan tetap.',
    '2, 4, 8, 14, 24, …','8 − (2 + 4) = 2 dan 14 − (4 + 8) = 2. Uji lagi pada 24.','Suku berikutnya 14 + 24 + 2 = 40.');
  add('seq-square', 'Cek akar kuadratnya. Catat arah gerak bilangan dasar sebelum mengisi tempat kosong.',
    '121, 100, 81, …, …','Akar sukunya 11, 10, 9. Bilangan dasar berkurang satu.','Dua suku selanjutnya 8² = 64 dan 7² = 49.');
  add('seq-cube', 'Uji apakah tiap bilangan merupakan hasil kali tiga faktor yang sama.',
    '64, 125, 216, …','Bilangan dasarnya 4, 5, 6 karena 4³ = 64, 5³ = 125 dan 6³ = 216.','Bilangan dasar berikutnya 7, jadi 7³ = 343.');
  add('seq-linear', 'Cari beda tetap di dua pasang suku. Untuk mengisi bagian sebelum suku pertama, jalankan operasi kebalikannya.',
    '…, …, 43, 38, 33, 28','Deret turun 5 setiap langkah. Untuk bergerak ke kiri, tambahkan 5.','Sebelum 43 ada 48, lalu 53. Tulis dari kiri ke kanan menjadi 53, 48.');
  add('linear','Pisahkan nilai awal dan pertambahan setiap periode.','Saldo awal Rp8.000 ditambah Rp700 setiap hari selama 6 hari. Berapa saldo akhirnya?','Total tambahan 6 × 700 = 4.200.','Jumlah akhir Rp8.000 + Rp4.200 = Rp12.200.','Nilai akhir = nilai awal + banyak periode × perubahan per periode');
  add('unit','Cari nilai untuk satu unit sebelum berpindah ke jumlah yang diminta.','Tujuh map berharga Rp42.000. Berapa harga sebelas map?','Harga satu map 42.000 ÷ 7 = 6.000.','Harga sebelas map 11 × 6.000 = 66.000.','Nilai tujuan = nilai awal ÷ jumlah awal × jumlah tujuan');
  add('portion','Samakan satuan seluruh persediaan. Bagilah dengan isi satu bagian.','Ada 3,5 kg dan 4 kg teh. Berapa kemasan berisi 1/4 kg?','Persediaan 7,5 kg. Membagi dengan 1/4 setara dengan mengalikan empat.','Hasilnya 30 kemasan. Cek 30 × 0,25 = 7,5.','Jumlah bagian = total ÷ isi per bagian');
  add('interest','Bunga tunggal selalu dihitung dari pokok awal. Samakan satuan bulan dengan periode suku bunga.',
    'Saldo akhir setelah 8 bulan Rp1.080.000. Bunga tunggal 12% setahun. Berapa pokoknya?',
    'Bunga untuk 8 bulan = 12% × 8/12 = 8%. Saldo akhir adalah 108% pokok.',
    'Pokok = 1.080.000 ÷ 1,08 = 1.000.000. Bila yang dicari suku bunga, bagi selisih saldo dengan pokok dan lamanya dalam tahun.',
    'Bunga = pokok × suku bunga tahunan × bulan/12');
  add('compound','Periksa apakah bunga ditambahkan ke pokok sebelum periode berikutnya.','Rp100.000 berbunga majemuk 10% per tahun selama dua tahun.','Akhir tahun pertama Rp110.000. Tahun kedua bunga dihitung dari saldo tersebut.','Rp110.000 × 1,1 = Rp121.000.','Saldo = pokok × (1 + bunga per periode)ⁿ');
  add('profit','Tulis semua biaya di satu sisi dan penerimaan di sisi lain. Barang rusak tetap menyerap modal.',
    'Dua puluh kemasan dibeli Rp80.000 ditambah ongkos Rp5.000. Dua rusak, sisanya dijual Rp5.000 per buah.',
    'Modal total Rp85.000. Penerimaan dari 18 barang adalah Rp90.000.',
    'Laba Rp5.000. Jika diminta persentasenya, bagi 5.000 dengan 85.000 lalu kalikan 100%.',
    'Laba = penerimaan − modal total. Harga jual = modal × (1 ± persentase laba atau rugi)');
  add('reverse-profit','Harga jual merupakan persentase dari modal. Bentuk faktor jual dahulu, kemudian bagi.',
    'Barang dijual Rp153.000 dengan rugi 15%. Berapa modalnya?','Penjual menerima 85% dari modal sehingga faktor jual 0,85.','Modal = 153.000 ÷ 0,85 = Rp180.000. Untuk laba 15%, faktor berubah menjadi 1,15.','Modal = harga jual ÷ (1 + tingkat laba) atau harga jual ÷ (1 − tingkat rugi)');
  add('discount-items','Periksa apakah potongan berlaku pada barang yang berbeda. Hitung tiap barang sendiri sebelum menjumlahkan.',
    'Buku Rp80.000 didiskon 25% dan tas Rp120.000 didiskon 10%.','Buku tinggal Rp60.000. Tas tinggal Rp108.000.','Yang dibayar Rp168.000. Potongan tidak dijumlahkan karena dasarnya berbeda.','Jumlah bayar = harga A × (1 − diskon A) + harga B × (1 − diskon B)');
  add('successive','Gunakan 100 sebagai nilai awal percobaan. Jadikan hasil tahap sebelumnya dasar perubahan selanjutnya.',
    'Harga naik 20% kemudian turun 10%. Berapa perubahan bersihnya?','Dari 100 menjadi 120. Penurunan 10% dari 120 bernilai 12.','Hasil akhir 108, jadi naik 8%. Jika harga akhir diketahui, bagi dengan faktor gabungan.','Nilai akhir = awal × (1 ± p) × (1 ± q)');
  add('percent','Ubah persen menjadi pecahan dari seratus. Periksa apakah yang ditanya bagian, nilai awal, atau sisanya.',
    'Jika 30% suatu jumlah adalah 54, berapa 20% dari jumlah itu?','Nilai penuh = 54 ÷ 0,30 = 180.','Ambil 20% × 180 = 36. Cek bahwa hasilnya lebih kecil dari bagian semula.','Bagian = persentase/100 × total');
  add('permille','Pisahkan tanda persen dan permil karena penyebutnya berbeda.','Hitung 12% dari 150 ditambah 8‰ dari 500.','12/100 × 150 = 18, sedangkan 8/1.000 × 500 = 4.','Samakan bentuk dahulu, baru jumlahkan menjadi 22.','p% = p/100 dan p‰ = p/1.000');
  add('decimal','Kalikan tanpa koma dahulu, lalu jumlahkan banyak angka di belakang kedua koma.','Hitung 0,04 × 0,025.','4 × 25 = 100 dan jumlah tempat desimal 2 + 3 = 5.','Geser koma lima tempat ke kiri sehingga 0,00100 = 0,001.');
  add('time','Ubah semua durasi ke satu satuan sebelum digabungkan.','Berapa detik dalam 1 jam 5 menit 25 detik?','Satu jam berisi 3.600 detik, lima menit berisi 300 detik.','Jumlahkan 3.600 + 300 + 25 = 3.925 detik.','Detik total = 3.600 × jam + 60 × menit + detik');
  add('speed-ratio','Ubah kedua kecepatan ke satuan yang sama. Baru sederhanakan rasionya.',
    'Bandingkan 36 km/jam dengan 150 meter per menit.','150 × 60 = 9.000 meter per jam atau 9 km/jam.','36 : 9 disederhanakan menjadi 4 : 1.','Kecepatan = jarak ÷ waktu');
  add('partial-ratio','Gunakan hanya bagian milik orang yang jumlahnya diketahui untuk menentukan nilai satu bagian.',
    'Rasio A : B : C = 2 : 3 : 5. A dan C berjumlah 42. Berapa jumlah ketiganya?',
    'A dan C mewakili 7 bagian, jadi satu bagian bernilai 42/7 = 6.','Seluruhnya 10 bagian atau 60.','Nilai satu bagian = jumlah yang diketahui ÷ jumlah bagian terkait');
  add('diff-ratio','Bila informasi berupa selisih, kurangkan angka rasio untuk menemukan banyak bagian yang diketahui.',
    'Uang A dan B berbanding 3 : 7. Selisihnya Rp20.000. Berapa totalnya?','Empat bagian senilai Rp20.000. Satu bagian Rp5.000.','Jumlahnya sepuluh bagian yaitu Rp50.000.','Satu bagian = selisih nilai ÷ selisih angka rasio');
  add('venn','Pisahkan anggota di luar kedua kelompok. Orang yang masuk keduanya dihitung dua kali saat daftar dijumlahkan.',
    'Dari 36 orang, 4 tidak ikut kelas. Kelas A berisi 21 dan B berisi 17. Berapa yang ikut keduanya?',
    'Gabungan kelas 36 − 4 = 32. Penjumlahan kedua daftar memberi 38.','Selisih 38 − 32 = 6 adalah anggota yang terhitung dua kali.','Irisan = A + B − (total − di luar kedua kelompok)');
  add('sets','Tulis anggota setiap himpunan. Lingkari yang memenuhi syarat pertama lalu coret yang dilarang syarat kedua.',
    'P = {1, 2, 4, 5} dan Q = {2, 3, 5}. Apa anggota P yang bukan anggota Q?','Periksa daftar P dan coret 2 serta 5 karena juga di Q.','Yang tersisa adalah {1, 4}.');
  add('age','Tetapkan usia sekarang sebagai variabel. Jika tahun bergeser, usia semua orang bergeser sama banyak.',
    'Usia kakak tiga kali usia adik. Empat tahun lagi rasionya 2 : 1. Berapa usia mereka sekarang?',
    'Misal adik x, maka 3x + 4 = 2(x + 4). Diperoleh x = 4.','Usia kini 12 dan 4. Empat tahun lagi 16 dan 8, tepat 2 : 1.','Usia setelah t tahun = usia sekarang + t');
  add('work-delay','Hitung beban tersisa dalam orang-hari. Waktu berhenti mengurangi hari tersedia tanpa mengurangi pekerjaan.',
    'Delapan orang dijadwalkan bekerja 15 hari. Sesudah 5 hari, kegiatan berhenti 2 hari. Berapa tambahan pekerja agar tepat waktu?',
    'Sisa beban 8 × 10 = 80 orang-hari. Waktu yang tersisa hanya 8 hari.','Perlu 80/8 = 10 orang. Tambahannya 10 − 8 = 2 orang.','Pekerja tambahan = sisa beban ÷ sisa hari aktif − pekerja lama');
  add('freq','Kalikan setiap nilai dengan banyak kemunculannya. Hitung semua orang sebagai pembagi.',
    'Dua peserta bernilai 60 dan tiga peserta bernilai 80. Berapa rata-ratanya?','Jumlah nilai 2 × 60 + 3 × 80 = 360.','Ada lima peserta, sehingga rata-rata 360 ÷ 5 = 72.','Rata-rata gabungan = jumlah (nilai × frekuensi) ÷ jumlah frekuensi');
  add('mode','Perbarui frekuensi terlebih dahulu. Lebih dari satu nilai dapat menempati peringkat tertinggi.',
    'Nilai 6, 7, 8 muncul 2, 4, 2 kali. Satu nilai 7 diganti 8.','Frekuensi baru 2, 3, 3.','Nilai 7 dan 8 sama-sama paling sering muncul, sehingga keduanya modus.');
  add('quantile','Urutkan data dan bedakan nomor posisi dari nilai pada posisi itu. Gunakan ketentuan posisi dalam soal.',
    'Letak ukuran yang dicari 3,25 pada data 2, 5, 8, 12, 16.','Data ke-3 bernilai 8 dan data ke-4 bernilai 12.','Interpolasi seperempat selang memberi 8 + 0,25 × (12 − 8) = 9.');
  add('weighted','Hitung dulu jumlah tiap kategori. Perhatikan tanda pada bobot negatif.',
    'Dari 15 tugas, 9 benar bernilai +3, 4 salah bernilai −2, sisanya kosong bernilai −1.','Ada 15 − 9 − 4 = 2 kosong.','Skor = 9 × 3 − 4 × 2 − 2 × 1 = 17.');
  add('net','Hitung berat bersih dahulu. Jika kemasan dijual pula, tambahkan penerimaannya secara terpisah.',
    'Satu karung bruto 50 kg, tara 2%. Isinya dijual Rp4.000/kg, karungnya Rp1.000.','Tara 1 kg, jadi isi bersih 49 kg.','Penerimaan 49 × 4.000 + 1.000 = Rp197.000. Untuk laba, kurangi modal.','Neto = bruto × (1 − persentase tara)');
  add('root','Keluarkan faktor kuadrat sempurna. Hanya suku dengan akar sama yang koefisiennya dapat langsung digabung.',
    'Sederhanakan √75 − √12.','√75 = √(25 × 3) = 5√3 dan √12 = 2√3.','Hasilnya (5 − 2)√3 = 3√3.','√(a² × b) = |a|√b untuk b ≥ 0');
  add('power','Tentukan bagian yang terkena pangkat. Samakan basis sebelum menyederhanakan.',
    'Sederhanakan (3x²)² ÷ (3x), dengan x tidak nol.','Pembilang 9x⁴, termasuk kuadrat koefisiennya.','Bagi koefisien dan kurangi pangkatnya menjadi 3x³.','(aᵐ)ⁿ = aᵐⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ untuk a ≠ 0');
  add('log','Cari pangkat yang menghasilkan bilangan di dalam logaritma. Untuk penjumlahan dan pengurangan, periksa kesamaan basis.',
    'Hitung log₂(32) − log₂(4).','2⁵ = 32 dan 2² = 4, maka selisihnya 5 − 2 = 3.','Cek lewat hasil bagi. 32/4 = 8 dan 2³ = 8.','logₐ(b/c) = logₐ(b) − logₐ(c), logₐ(bⁿ) = n × logₐ(b)');
  add('algebra','Mulai dari persamaan dengan satu peubah. Ganti peubah di persamaan lain dengan nilai yang didapat.',
    'Jika 2x + 1 = 9 dan y = 3x − 2, berapa x + y?','Dari 2x = 8 diperoleh x = 4, lalu y = 12 − 2 = 10.','Yang ditanya jumlah, jadi 4 + 10 = 14.');
  add('ineq','Hilangkan penyebut dengan mengalikan semua suku dengan kelipatan positif. Balik arah hanya saat mengali atau membagi dengan bilangan negatif.',
    'Tentukan batas x bila (x + 1)/2 ≤ (x + 4)/3.','Kalikan kedua ruas dengan 6. Hasilnya 3x + 3 ≤ 2x + 8.','Kurangi 2x dan 3, sehingga x ≤ 5. Cek bahwa 5 menghasilkan dua ruas sama.');
  add('rect','Gunakan batas keliling untuk mencari ukuran sisi sebelum menghitung luas.',
    'Persegi panjang bersisi x dan x + 2 cm dengan keliling maksimum 28 cm.','2(x + x + 2) ≤ 28 memberi x ≤ 6. Keduanya membesar saat x bertambah.','Luas maksimum 6 × 8 = 48 cm².','Keliling = 2 × (panjang + lebar). Luas = panjang × lebar');
  add('triangle','Tentukan pasangan alas dan tinggi yang saling tegak lurus. Tulis ukuran yang belum diketahui sebagai peubah.',
    'Alas segitiga tiga kali tingginya. Luasnya 54 cm². Berapa tingginya?','Tulis 3t × t/2 = 54 sehingga t² = 36.','Panjang harus positif. Tinggi 6 cm dan alas 18 cm.','Luas segitiga = alas × tinggi ÷ 2');
  add('perimeter','Hitung panjang lintasan luar, lalu bagi dengan jarak antarpenanda. Pada lintasan tertutup titik awal dan akhir berimpit.',
    'Taman 14 m × 10 m diberi patok setiap 2 m sepanjang kelilingnya.','Keliling 2 × (14 + 10) = 48 m.','Terdapat 24 selang dan 24 patok. Titik pertama tidak dihitung dua kali.');

  add('three','Hitung setiap besaran secara terpisah. Bandingkan dua nilai lebih dahulu, lalu tempatkan hasil ketiga. Nilai yang sama harus tetap ditulis seri.',
    'P = 25 × 16, Q = 1.200 ÷ 3, R = 19 × 21. Bagaimana urutannya?',
    'P dan Q sama-sama 400. Hitung R sebagai (20 − 1)(20 + 1) = 399.','Urutannya R < P = Q. Periksa arah urutan yang diminta.','Untuk membandingkan, hitung P − Q dan Q − R. Selisih nol berarti setara.');
  add('three-percent','Hitung proporsi masing-masing kelompok dengan penyebut kelompoknya sendiri, kemudian urutkan hasil ketiga kelompok.',
    'Tim A lolos 18 dari 24, B lolos 32 dari 40, C lolos 21 dari 30. Siapa yang tertinggi?',
    'A mencapai 75%, B 80%, C 70%. Jumlah lolos saja belum mengukur proporsi.','Urutan persentase dari terkecil ialah C, A, B.','Persentase = bagian ÷ total kelompok × 100%');
  add('three-discount','Hitung harga bersih tiap pilihan sebelum membandingkan. Potongan kedua berlaku pada sisa harga.',
    'Harga awal 100. A didiskon 20% lalu 10%, B sebesar 27%, C sebesar 30%.','A = 100 × 0,8 × 0,9 = 72. B = 73. C = 70.','Urutan dari termurah C, A, B. Jika harga awal berbeda, gunakan nominal awal masing-masing.','Harga bayar = harga awal × faktor sisa tiap tahap');
  add('minimum','Tulis semua batas kebutuhan, kemudian gugurkan kombinasi yang kurang dari salah satu batas. Bandingkan biaya hanya di antara kombinasi layak.',
    'Perlu 12 kotak dan 8 map. Paket A berisi 6 kotak dan 2 map seharga 10 ribu. B berisi 3 kotak dan 4 map seharga 8 ribu.',
    'Dua A kurang map, dua B kurang kotak. Satu A dan dua B memberi 12 kotak dan 10 map seharga 26 ribu.',
    'Dua A dan satu B memenuhi keduanya tetapi memerlukan 28 ribu. Selalu hitung ulang biaya setiap opsi.');
  add('ratio-chain','Samakan nilai besaran yang menjadi penghubung sebelum menggabungkan dua perbandingan.',
    'A : B = 2 : 3 dan B : C = 4 : 5. Tentukan rasio A : B : C.','Samakan B menjadi 12. Rasio pertama dikali 4, rasio kedua dikali 3.','Kini A : B : C = 8 : 12 : 15.');
  add('equivalent','Pertahankan hasil dengan mengubah kedua faktor secara seimbang. Untuk pembagian, kalikan pembilang dan penyebut dengan angka yang sama.',
    'Jika 180 ÷ 15 = 360 ÷ n, berapa n?','Pembilang berubah dua kali lipat. Penyebut juga harus dua kali lipat.','n = 30. Cek 180/15 dan 360/30 sama-sama 12.','a ÷ b = (a × k) ÷ (b × k) untuk k ≠ 0');
  add('arithmetic','Tandai kelompok operasi. Kerjakan tanda kurung dulu, lalu kali atau bagi dari kiri ke kanan, baru tambah atau kurang.',
    'Hitung (48 ÷ 6 + 2) × 3 − 4.','Di dalam kurung, 48 ÷ 6 = 8 dan 8 + 2 = 10.','Lalu 10 × 3 − 4 = 26.');
  add('sum-sequence','Bedakan nilai satu suku dari jumlah seluruh suku. Cari suku terakhir sebelum memasangkan ujung deret.',
    'Berapa total enam setoran berurutan mulai Rp10 ribu dan naik Rp2 ribu setiap kali?',
    'Setoran keenam 10 + 5 × 2 = 20 ribu. Setoran pertama dan terakhir berjumlah 30 ribu.','Ada tiga pasang sama besar. Total Rp90 ribu.','Sₙ = n × (suku awal + suku akhir) ÷ 2');
  add('work','Samakan seluruh beban pekerjaan. Jika produktivitas per orang tetap, pekerja lebih banyak membuat durasi lebih singkat.',
    'Sembilan pekerja menyelesaikan satu proyek dalam 8 hari. Berapa hari jika dikerjakan 12 pekerja?',
    'Beban tetap 9 × 8 = 72 orang-hari.','Durasi = 72/12 = 6 hari.','Pekerja awal × waktu awal = pekerja baru × waktu baru');
  add('round','Tetapkan satu orang sebagai jangkar dan beri nomor kursi searah jarum jam. Pastikan arah hadap sebelum menafsirkan kiri dan kanan.',
    'Empat orang duduk melingkar menghadap pusat. Lia di kursi 1 dan Ari di hadapannya. Sita tepat di kiri Lia. Di mana Beni?',
    'Ari di kursi 3. Untuk orang yang menghadap pusat, kiri bergerak searah jarum jam sehingga Sita di kursi 2.','Satu-satunya tempat kosong ialah kursi 4 untuk Beni.');
  add('spelling','Pisahkan kata yang menunjukkan tempat dari imbuhan pembentuk kata kerja.',
    'Pilih “di letakkan disini” atau “diletakkan di sini”.','Letakkan adalah tindakan, sehingga bentuk pasifnya diletakkan. Di sini menunjukkan letak.','Penulisan yang tepat ialah “diletakkan di sini”.');
  add('standard','Bandingkan bentuk dasar, imbuhan, dan ejaan sebelum menilai arti kalimat.',
    'Pilihan menyajikan “ijin praktik”, “izin praktek”, dan “izin praktik”.','Periksa kedua kata satu per satu. Bentuk bakunya izin dan praktik.','Baru setelah kedua kata tepat, pilih gabungan “izin praktik”.');
  add('punctuation','Tentukan batas kalimat dan fungsi tanda bacanya. Uji hubungan anak kalimat dan induk kalimat.',
    'Mana yang benar, “Jika hujan turun kita berteduh” atau “Jika hujan turun, kita berteduh”?','Anak kalimat mendahului induk kalimat sehingga batasnya diberi koma.','Jika dibalik menjadi “Kita berteduh jika hujan turun”, koma itu tidak diperlukan.');
  add('constitution','Kelompokkan pasal menurut topik. Bedakan aturan yang menyebut hak individu, tugas pemerintah, atau kewenangan lembaga.',
    'Pertanyaan meminta dasar hak warga atas pendidikan. Ada dua pilihan berisi kata pendidikan, satu tentang hak warga dan satu tentang anggaran.',
    'Tentukan subjek dan tindakan. Kata kunci yang dicari “warga berhak”, bukan angka alokasi belanja.','Untuk contoh ini, Pasal 31 ayat (1) cocok. Jika detail pasal berbeda, periksa lagi objek serta ayatnya.');
  add('legal','Tentukan jenis hubungan dan sumber kewajiban. Bedakan janji antarorang dari wewenang lembaga.',
    'Satu kasus menyebut pembeli belum membayar sesuai kontrak, satu lagi menyebut perubahan tata kerja lembaga.',
    'Identifikasi pihak yang terikat dan aturan yang dipakai. Kontrak mengikat pihak yang membuatnya.','Gunakan tujuan aturan untuk menyisihkan opsi yang membicarakan hubungan lain.');
  add('pancasila','Perhatikan titik berat tindakan. Proses keputusan, penghormatan manusia, persatuan, keyakinan dan pemerataan dapat muncul dalam satu kasus.',
    'Warga berdiskusi lalu memilih menambah jalur akses bagi daerah tertinggal. Aspek apa yang dinilai bila pertanyaan menyoroti cara memilih?',
    'Cara memilih melibatkan pertukaran pendapat dan keputusan bersama. Ini menunjuk pada musyawarah.','Jika yang ditanya distribusi manfaat bagi wilayah tertinggal, fokus bergeser ke keadilan sosial.');
  add('unity','Cari tujuan bersama dan periksa apakah semua kelompok dapat ikut tanpa harus menghapus identitasnya.',
    'Program desa ingin menyatukan dua komunitas yang memiliki bahasa ibu berbeda.','Memilih salah satu bahasa ibu sebagai satu-satunya syarat berisiko menutup akses.','Gunakan bahasa penghubung bersama disertai pendampingan lokal agar kedua kelompok dapat berpartisipasi.');
  add('defense','Pisahkan jenis gangguan, peran orang yang ditanya, dan tindakan yang sesuai tanggung jawabnya.',
    'Kabar palsu tentang penutupan layanan memicu kepanikan. Petugas informasi diminta membantu.',
    'Risikonya disinformasi. Petugas dapat memeriksa pengumuman resmi dan menyiapkan koreksi.','Pilih tindakan yang menjaga kesinambungan layanan tanpa memperluas kabar yang belum teruji.');
  add('integrity','Cari pihak yang memperoleh keuntungan pribadi dan tahap yang harus bebas dari pengaruhnya.',
    'Rekanan menawarkan tiket perjalanan kepada pemeriksa setelah menyerahkan dokumen.',
    'Pemberian itu berkaitan dengan pekerjaan meskipun belum ada permintaan balasan.','Tindakan yang kuat menolak pemberian, menjaga catatan dan mengikuti jalur pelaporan yang berlaku.');
  add('accuracy','Pisahkan temuan, dampak, dan tindakan korektif. Periksa apakah pilihan menjaga jejak perubahan.',
    'Sebelum presentasi, petugas menemukan total pada laporan berbeda dengan berkas sumber.',
    'Menyalin angka yang tampak lebih baik menutupi masalah. Bandingkan versi dan konfirmasi sumbernya.','Perbaiki melalui prosedur dan sampaikan revisi kepada pihak yang telah menerima laporan.');
  add('service','Nilai apakah petugas menuntaskan hambatan, menjaga hak antrean dan memberi kepastian tindak lanjut.',
    'Pemohon kembali karena satu dokumen belum terbaca. Dua petugas sama-sama ramah.',
    'Yang satu menyuruh kembali besok. Yang lain memeriksa file, membantu unggah ulang dan memberi tanda terima.','Respons kedua lebih membantu karena ada tindakan nyata dan bukti tindak lanjut tanpa mengabaikan syarat.');
  add('teamwork','Tentukan tugas yang terhambat, pemilik keputusan, dan waktu pengecekan ulang.',
    'Dua bagian berbeda pendapat tentang siapa yang harus mengirim data sebelum Jumat.',
    'Mengirim pesan pengingat saja belum mengatasi tanggung jawab yang kabur.','Sepakati penanggung jawab, format dan batas pengiriman. Periksa kemajuan sebelum tenggat.');
  add('priority','Bandingkan tenggat, konsekuensi keterlambatan dan bagian yang bisa didelegasikan. Pastikan pihak terkait mengetahui rencana.',
    'Anda harus menyerahkan rekap sore ini saat diminta mendampingi rapat satu jam.',
    'Tentukan waktu yang tersisa dan cari tahu apakah kehadiran wajib. Jangan diam-diam membatalkan salah satunya.','Jika jadwal masih cukup, blok waktu untuk keduanya. Jika bentrok, sepakati prioritas dan penanggung jawab pengganti.');
  add('learn','Periksa apakah tindakan meningkatkan kemampuan sekaligus menjaga pekerjaan berjalan.',
    'Unit beralih ke aplikasi baru minggu depan. Seorang rekan belum terbiasa.',
    'Mengambil alih tugasnya setiap hari mempercepat pekerjaan sesaat tetapi tidak membuatnya mandiri.','Dampingi praktik dengan contoh aman, sediakan panduan ringkas dan cek apakah ia bisa mengulangnya.');
  add('privacy','Periksa identitas peminta, tujuan penggunaan dan batas data yang boleh dibagikan.',
    'Mitra meminta seluruh daftar kontak penerima bantuan lewat akun pribadi untuk keperluan rekap.',
    'Rekap mungkin hanya memerlukan jumlah per wilayah. Pastikan dasar dan izin permintaannya.','Gunakan kanal yang disetujui dan kirim data minimum yang memang diperlukan.');
  add('conflict','Bedakan perilaku yang perlu diperbaiki dari pribadi yang melakukannya. Cari ruang klarifikasi yang aman.',
    'Dalam rapat, dua rekan saling menyalahkan karena tugas ganda.',
    'Membela salah satu pihak saat itu juga bisa mengabaikan data. Minta keduanya menunjukkan pembagian tugas awal.','Fokus pada kesepakatan kerja yang bisa diperiksa bersama dan jadwalkan evaluasi.');
  add('feedback','Terima masukan tanpa reaksi defensif. Cari contoh konkret dan cara mengukur perbaikan.',
    'Seorang rekan menilai penjelasan Anda sulit diikuti.','Minta ia menunjukkan langkah yang kurang jelas. Periksa apakah pengguna lain mengalami hal serupa.','Perbaiki urutan penjelasan lalu minta rekan mencoba kembali.');
  add('inclusion','Kenali hambatan khusus dan cari penyesuaian yang tetap memenuhi tujuan bersama.',
    'Acara kelompok bertabrakan dengan hari perayaan sebagian anggota.','Tanyakan kebutuhannya dan bandingkan jadwal atau cara mengikuti yang setara.','Sepakati penyesuaian secara terbuka tanpa memaksa kelompok tersebut melepaskan kebiasaannya.');
  add('radical','Bedakan identitas orang dari tindakan yang dapat diperiksa. Hindari menyebarkan ulang materi provokatif.',
    'Sebuah unggahan mengajak anggota kelompok memusuhi warga berlatar berbeda.',
    'Pisahkan bukti ajakan dari kabar tentang identitas pengirim. Gunakan saluran penanganan yang sesuai.','Tanggapi secara proporsional, lindungi pihak terdampak dan jangan menggeneralisasi kelompok.');

  add('english','Baca frasa utuh, lalu ganti kata target dengan pilihan yang sekelas. Cek petunjuk dari kalimat sebab atau kontras.',
    '“The rollout slowed because several offices had not finished training.” What is closest to “rollout”?',
    'Bagian setelah because membahas kesiapan kantor. Rollout berhubungan dengan pengenalan sistem ke kantor tersebut.','“Introduction of a new system” paling cocok. “Training session” hanya salah satu bagian persiapannya.');
  add('english-grammar','Tandai subjek utama dan petunjuk waktunya. Abaikan frasa sisipan ketika mencocokkan bentuk verba.',
    '“The list of items ___ updated yesterday.” Isi bagian kosong dengan was atau were.',
    'Subjek utamanya the list, bentuk tunggal. Items berada di dalam frasa of.','Yesterday menunjukkan masa lampau. Bentuk yang tepat “was updated”.');
  add('database','Tentukan data yang harus dipertahankan. Bedakan penyaringan baris dari penggabungan tabel atau pengelompokan.',
    'Daftar semua sekolah harus tetap tampil walaupun belum memiliki baris laporan.','Jika hanya menampilkan pasangan yang cocok, sekolah yang belum melapor hilang.','Gunakan daftar sekolah sebagai tabel kiri dan tambah data laporan yang cocok. Tampilkan sekolah tanpa laporan juga.');
  add('survey','Tentukan populasi sasaran, unit sampel dan peluang setiap kelompok ikut diteliti.',
    'Survei ingin mewakili siswa kota dan desa. Daftar tersedia untuk kedua wilayah.',
    'Mengambil responden pertama yang menjawab dapat mengabaikan salah satu wilayah.','Pisahkan menurut wilayah, ambil sampel acak di tiap bagian, lalu gunakan bobot bila peluang terpilih berbeda.');
  add('evaluation','Tentukan apa yang hendak diukur dan pilih bukti yang dapat menjawabnya.',
    'Guru ingin menilai kemampuan murid menerapkan konsep luas, bukan menghafal rumus.',
    'Hafalan rumus belum menunjukkan bahwa murid dapat memilih ukuran yang sesuai.','Berikan denah baru dan cek alasan murid memilih ukuran serta menghitung luasnya.');
  add('policy','Hubungkan masalah, sasaran, pilihan tindakan dan ukuran hasil. Bedakan kegiatan dari perubahan yang diharapkan.',
    'Program antrean daring menargetkan pengurangan waktu tunggu. Apa bukti hasil yang lebih tepat daripada jumlah akun dibuat?',
    'Jumlah akun mengukur penggunaan awal dan bisa naik tanpa mempercepat pelayanan.','Bandingkan waktu tunggu sebelum dan sesudah di loket yang sebanding, serta periksa dampaknya bagi warga luring.');
  add('records','Bedakan siapa yang membuat, menyimpan, boleh mengakses, dan berwenang memindahkan berkas.',
    'Unit ingin memindahkan berkas lama ke penyimpanan bersama karena ruang hampir habis.',
    'Periksa kategori, izin akses dan batas penyimpanan setiap kelompok berkas.','Catat asal-usul dan riwayat pemindahan. Umur arsip saja tidak menentukan kapan arsip dapat dimusnahkan.');
  add('budget','Pisahkan biaya satuan, volume, dan pos yang dibatasi. Tentukan apakah pertanyaan meminta nilai, persentase, atau selisih.',
    'Anggaran Rp100 juta dan realisasi Rp76 juta. Sejauh mana anggaran terpakai?',
    'Bagian terpakai 76/100 = 76%. Sisa nominalnya Rp24 juta.','Jangan tertukar antara sisa anggaran, tingkat realisasi, dan hasil program.');
  add('accounting','Tentukan kapan hak atau kewajiban timbul, lalu pisahkan waktu itu dari pembayaran kas.',
    'Jasa diselesaikan pada Maret, tetapi baru dibayar pada April. Kapan biaya pada basis akrual diakui?',
    'Biaya timbul saat jasa selesai dan kewajiban pembayaran muncul.','Biaya diakui pada Maret. Pembayaran April mengurangi kas dan melunasi kewajiban.');
  add('health','Cari tingkat urgensi, kondisi pasien saat ini, dan tindakan yang diminta. Bedakan penilaian awal dari langkah lanjutan.',
    'Soal menyebut dua pasien, satu mengeluhkan kondisi ringan dan satu menunjukkan tanda gangguan pernapasan akut.',
    'Tentukan prioritas dari tanda bahaya yang disebutkan. Lama menunggu bukan penentu utama dalam contoh.','Pilih penilaian segera pada pasien yang menunjukkan tanda bahaya, sesuai peran petugas dalam soal.');
  add('engineering','Tuliskan kondisi fisik dan batas desain. Samakan satuan sebelum memakai hasil.',
    'Sebuah pelat berukuran 2 m × 3 m dengan tebal 12 cm. Berapa volume betonnya?',
    'Konversi 12 cm menjadi 0,12 m. Luas alasnya 6 m².','Volume 6 × 0,12 = 0,72 m³. Pastikan rumus menjawab besaran yang ditanyakan.');
  add('social-work','Bedakan kebutuhan langsung, pilihan yang disetujui warga, dan dukungan berkelanjutan.',
    'Keluarga ingin kembali bekerja tetapi tidak memiliki pengasuhan anak saat jam kerja.',
    'Pastikan hambatan yang disebut keluarga. Pelatihan kerja saja belum menjawab persoalan pengasuhan.','Rancang rujukan atau dukungan bersama keluarga dan sepakati cara mengecek apakah akses kerja membaik.');
  add('digital', 'Tentukan hambatan adopsi dan kebutuhan pengguna. Uji solusi kecil sebelum mengubah layanan penuh.',
    'Sebuah kantor memasang sistem antrean digital, tetapi sebagian warga kesulitan membaca layar.',
    'Menggandakan jumlah layar belum menyelesaikan hambatan. Uji tampilan dan pendampingan dengan pengguna terkait.',
    'Siapkan jalur bantuan, minta umpan balik, lalu ukur perubahan waktu dan keberhasilan penggunaan.');

  add('three-rate','Samakan satuan yang dibandingkan. Cari hasil per jam masing-masing atau hitung durasi pada jarak tetap.',
    'Tim A menangani 18 berkas dalam 2 jam, B 30 dalam 3 jam, C 38 dalam 4 jam.',
    'Laju masing-masing A = 9, B = 10, C = 9,5 berkas per jam.','Urutan dari paling lambat ke tercepat adalah A, C, B.','Laju = jumlah hasil ÷ waktu');
  add('three-travel','Hitung waktu bergerak setiap rute. Tambahkan waktu berhenti hanya pada rute yang mengalaminya.',
    'Rute A dan B sama-sama 36 km. A berlaju 48 km/jam dengan jeda 15 menit. B berlaju 40 km/jam tanpa jeda. Mana yang lebih cepat?',
    'A bergerak selama 45 menit. Tambah jeda menjadi 60 menit.','B perlu 54 menit. Jadi B tiba paling cepat walaupun lajunya lebih rendah.','Waktu tempuh total = jarak ÷ laju + waktu berhenti dalam satuan yang sama');
  add('work-stages','Buat baris untuk tiap tahap ketika jumlah pekerja atau laju berubah. Kurangi hasil yang sudah selesai sebelum menghitung sisa waktu.',
    'Target 84 berkas. A bekerja 2 jam sendiri dengan laju 18 berkas/jam. B lalu bergabung dengan laju 6 berkas/jam.',
    'Tahap awal menghasilkan 36 berkas. Masih perlu 48.','Laju gabungan 24 berkas/jam. Dua jam lagi cukup, jadi waktu total empat jam.');
  add('reclassify','Sesuaikan pembilang dan penyebut menurut apa yang berubah. Data yang berganti status masih termasuk total kecuali dikeluarkan.',
    'Semula A terlambat 8 dari 40 dan B 6 dari 30. Dua catatan A dikoreksi menjadi tepat waktu. Siapa yang proporsinya lebih tinggi?',
    'A menjadi 6 dari 40 karena catatannya tetap masuk jumlah total. B tetap 6 dari 30.','A = 15%, B = 20%. Kesamaan pembilang tidak berarti kedua persentase seri.');
  add('table-operation','Uji operasi pada dua pasangan lengkap sebelum menggunakannya pada kotak kosong.',
    'Pada tabel, (2, 6) menghasilkan 15 dan (3, 7) menghasilkan 24. Jika hasil = a × b + 3, apa hasil untuk (5, 8)?',
    '2 × 6 + 3 = 15 dan 3 × 7 + 3 = 24. Aturannya cocok untuk kedua baris.','Terapkan aturan yang sama, 5 × 8 + 3 = 43. Jangan menambah 3 hanya pada baris pertama.');
  add('survey-range','Susun data dan buat dua contoh yang memenuhi batas. Periksa apakah nilai yang ditanya tetap.',
    'Tiga bilangan bulat positif memiliki rata-rata 8 dan median 7. Apakah jangkauannya pasti?',
    'Data 5, 7, 12 memenuhi keduanya dengan jangkauan 7. Data 7, 7, 10 juga memenuhi tetapi jangkauannya 3.','Gabungan informasi itu belum cukup. Median dan rata-rata tidak selalu menentukan nilai paling kecil dan besar.');
  add('parallel-rate','Hitung hasil masing-masing per satuan waktu. Jumlahkan laju jika keduanya bekerja pada saat yang sama.',
    'Mesin A mengemas 180 kotak dalam 30 menit dan B mengemas 180 kotak dalam 60 menit. Berapa lama keduanya mengemas 270 kotak bersama?',
    'Laju A = 6 kotak/menit dan laju B = 3 kotak/menit. Bersama-sama lajunya 9 kotak/menit.','Waktu yang dibutuhkan 270 ÷ 9 = 30 menit.','Waktu bersama = target ÷ (laju A + laju B)');
  add('repeat-time','Tulis kelipatan durasi tiap kegiatan. Cari waktu positif pertama yang muncul di semua daftar.',
    'Bel A berbunyi setiap 4 menit dan bel B setiap 10 menit. Keduanya baru berbunyi bersamaan. Kapan berbarengan lagi?',
    'A berbunyi lagi pada menit ke-4, 8, 12, 16 dan 20. B berbunyi pada menit ke-10 dan 20.','Keduanya bertemu pertama kali pada menit ke-20.','Waktu bersama kembali = KPK periode masing-masing');
  add('factor-square','Kenali bentuk kuadrat. Coba sederhanakan sebelum memasukkan bilangan.',
    'Hitung 37² − 33² dan bandingkan dengan 4 × 70.',
    'Ubah selisih kuadrat menjadi (37 − 33)(37 + 33).','Hasilnya 4 × 70 = 280. Kedua bentuk bernilai sama.','a² − b² = (a − b)(a + b)');
  add('compare-square','Kembangkan bentuk kuadrat lalu coret suku yang sama. Bandingkan sisa ekspresinya.',
    'Jika X = (p + 4)² dan Y = p² + 16, mana yang lebih besar untuk p = −2?',
    'X = p² + 8p + 16, jadi X − Y = 8p.','Dengan p = −2, selisihnya negatif. Maka X < Y.','(a + b)² = a² + 2ab + b²');
  add('seq-times-plus','Uji apakah perkalian memberi selisih tetap, atau apakah perbedaan antarangka berlipat secara teratur.',
    'Lengkapi deret 6, 11, 21, 41, …',
    'Selisihnya 5, 10, 20. Setiap selisih dua kali sebelumnya, jadi berikutnya 40.','Suku berikutnya 41 + 40 = 81. Operasi ×2 − 1 juga cocok di setiap langkah.');
  add('fraction-ops','Tuliskan pembilang dan penyebut tiap pecahan. Samakan penyebut untuk penjumlahan atau pengurangan.',
    'Berapa hasil 3/8 + 5/12 dalam bentuk paling sederhana?',
    'KPK dari 8 dan 12 adalah 24. Ubah 3/8 menjadi 9/24 dan 5/12 menjadi 10/24.','Jumlahnya 19/24. Pembilang 19 dan penyebut 24 tidak punya faktor persekutuan selain 1.');
  add('invalid-records','Kurangi pembilang hanya jika data yang dibuang tadinya memenuhi kategori. Kurangi penyebut jika datanya dikeluarkan dari total.',
    'A menuntaskan 30 dari 40 pengajuan. Ada 8 duplikat yang seluruhnya tercatat tuntas. Berapa tingkat penyelesaiannya setelah dibersihkan?',
    'Buang 8 dari pembilang dan penyebut sehingga tersisa 22 dari 32.','Hasilnya 68,75%. Jika duplikat tidak berstatus tuntas, pengurangannya hanya mengenai penyebut.');
  add('net-rate','Kurangi hasil yang ditolak sebelum membagi dengan waktu produksi.',
    'Alat A menghasilkan 80 komponen dalam 8 menit, 8 ditolak. Alat B menghasilkan 100 dalam 10 menit, 5 ditolak. Mana yang lebih banyak hasil layaknya per menit?',
    'A menghasilkan (80 − 8) ÷ 8 = 9 komponen layak per menit.','B menghasilkan (100 − 5) ÷ 10 = 9,5. Laju bersih B lebih tinggi.');
  add('parallel-sentence','Cari unsur yang ditulis dalam satu daftar. Samakan bentuk gramatikalnya dan jelaskan siapa yang melakukan tiap tindakan.',
    'Perbaiki “Petugas bertanggung jawab atas penerimaan, pemeriksaan, dan mengarsipkan berkas”.',
    'Penerimaan dan pemeriksaan adalah nomina. Ubah mengarsipkan menjadi pengarsipan agar sejajar.','Jika daftar berisi tindakan langsung, bentuk sejajarnya “Petugas menerima, memeriksa, dan mengarsipkan berkas”.');
  add('correlation','Baca tanda dan kekuatan hubungan. Periksa apakah ada sebab ketiga atau arah hubungan yang terbalik.',
    'Penjualan minuman dingin dan jumlah pengunjung kolam berkorelasi positif. Apa simpulan yang didukung?',
    'Saat angka yang satu naik, angka yang lain cenderung ikut naik. Cuaca panas bisa menjelaskan keduanya.','Korelasi itu sendiri belum menetapkan bahwa penjualan minuman menyebabkan orang pergi berenang.');
  add('service-incident','Pisahkan pemulihan layanan, pencarian penyebab berulang, dan penerapan perubahan.',
    'Sistem izin mati. Tim merutekan pengguna ke layanan cadangan. Setelah sistem pulih, tim menganalisis gangguan yang sudah tiga kali berulang.',
    'Pemulihan cepat adalah penanganan insiden. Analisis penyebab berulang termasuk pengelolaan masalah.','Perubahan permanen kemudian direncanakan, dinilai, dan diterapkan melalui proses perubahan.');
  add('beam','Gambarkan tumpuan dan arah beban. Gunakan keseimbangan gaya dan momen untuk menghitung reaksi.',
    'Balok sendi–rol panjang 8 m mendapat beban titik 20 kN pada jarak 2 m dari sendi. Berapa reaksi vertikal di rol?',
    'Ambil momen terhadap sendi. Reaksi rol kali 8 m harus menyeimbangkan 20 kN kali 2 m.','Reaksi rol 5 kN. Reaksi sendi 15 kN, sehingga jumlah reaksinya sama dengan beban 20 kN.');
  add('workload','Bedakan deskripsi jabatan dari jumlah orang yang diperlukan. Samakan periode beban dan waktu kerja efektif.',
    'Satu jabatan memproses 1.200 berkas setahun. Rata-rata satu berkas memerlukan setengah jam dan waktu efektif per pegawai 600 jam setahun.',
    'Analisis jabatan menjelaskan tugas memproses berkas. Analisis beban kerja mendapati 600 jam diperlukan.','Beban itu setara satu pegawai pada asumsi yang diberikan. Lakukan pengecekan kesiapan dan kompetensi secara terpisah.');
  add('historical-role', 'Bedakan peristiwa berdasarkan tujuan, keputusan, dan akibatnya. Cocokkan satu per satu sebelum menarik hubungan.',
    'Catatan latihan menyebut panitia pertama merancang usulan, rapat kedua mengesahkan naskah, dan peristiwa ketiga mengumumkannya. Peristiwa mana memberi keputusan resmi?',
    'Rapat kedua. Merancang, mengesahkan, dan mengumumkan adalah fungsi berbeda walaupun menyangkut naskah yang sama.');
  add('historical-sequence', 'Tulis tanggal atau tahapan yang dapat dipastikan. Pisahkan peristiwa persiapan dari keputusan yang dihasilkan.',
    'Piagam dirancang tanggal 4, direvisi tanggal 6 dan diumumkan tanggal 8. Jika ditanya versi yang berlaku pada tanggal 7, peristiwa mana yang menjadi patokan?',
    'Revisi tanggal 6 adalah naskah terbaru saat itu. Pengumuman tanggal 8 masih di masa depan. Jika yang diminta waktu mulai berlaku, periksa keterangan berlakunya sendiri.');
  add('tsk-adapt', 'Pelajari perubahan, cek siapa yang terdampak, lalu ubah alur kerja dan uji hasilnya.',
    'Unit mengganti prosedur verifikasi laporan. Seorang pegawai belum pernah memakai formulir barunya dan dokumen harus diperiksa minggu ini.',
    'Pelajari prosedur resmi, tanyakan bagian yang meragukan, uji pada contoh, lalu verifikasi laporan minggu ini dengan cara baru.');
  add('tsk-neutral', 'Kenali kaitan tindakan dengan kedudukan aparatur. Pilih respons yang menjaga netralitas dan kebijakan penggunaan aset.',
    'Rekan mengajak menggunakan akun kantor untuk mendukung kandidat, dengan alasan hanya satu unggahan.',
    'Jaga akun kedinasan dari dukungan partisan dan jelaskan batas penggunaan yang berlaku. Jika tekanan berlanjut, gunakan jalur yang berwenang.');
  add('tsk-team-criteria', 'Sepakati definisi keluaran dan pembagian tanggung jawab sebelum menindaklanjuti permintaan lintas tim.',
    'Unit A menghitung pengaduan sejak ditutup di loket, unit B setelah konfirmasi warga. Keduanya memakai data untuk laporan yang sama.',
    'Sepakati status yang diukur dan siapa yang mengesahkan. Dokumentasikan definisi serta pemilik data sebelum menggabungkan hasil.');
  add('tsk-provisional', 'Pisahkan temuan terkonfirmasi dari hal yang masih perlu diuji. Beri batas penggunaan hasil sementara dan jadwal validasi.',
    'Pimpinan memerlukan angka hari ini. Ada tiga entri belum dapat diverifikasi karena lampiran belum masuk.',
    'Sampaikan angka yang sudah sah dan jelaskan pengecualian. Catat tiga entri sebagai sementara, janjikan waktu verifikasi dan laporkan pembaruan.');
  add('seq-four-cycle', 'Susun empat langkah per putaran dan uji tiap operasi pada dua kemunculan, lalu lanjutkan tahap yang sama.',
    'Lengkapi 60, 30, 34, 68, 62, 31, 35, 70, …',
    'Satu siklus operasinya ÷2, +4, ×2, −6. Sesudah 70, tahap berikutnya −6, sehingga jawabannya 64.');
  add('seq-geometric', 'Bagi suku baru dengan suku lama. Gunakan rasio yang sama pada suku terakhir.',
    'Catatan cairan 48, 24, 12, 6 liter. Berapa catatan sesudahnya?',
    'Rasio setiap langkah 1/2. Suku berikutnya 6 × 1/2 = 3 liter.');
  add('seq-two-ratios', 'Pisahkan posisi ganjil dan genap. Cari rasio tetap pada masing-masing kelompok.',
    'Lengkapi 5, 2, 10, 8, 20, 32, 40, ….',
    'Posisi ganjil dikali 2. Posisi genap dikali 4 dari 2 ke 8 lalu ke 32. Posisi berikutnya genap, sehingga hasilnya 128.');
  add('percent-change', 'Gunakan nilai periode awal sebagai pembagi. Tentukan arah dan besar perubahan.',
    'Jumlah permohonan naik dari 120 menjadi 150. Berapa persentase kenaikannya?',
    'Perubahan 30 dibagi dasar 120, yaitu 25%. Membagi dengan 150 akan menjawab proporsi selisih terhadap nilai baru.');

  const assets = q => q.svg || q.img || /^\s*figural\b/i.test(q.sub || '');
  const tagged = q => [q.fam, q.sub, q.materiId].filter(Boolean).join(' ').toLowerCase();
  const has = (rx, text) => rx.test(text);
  const select = (rows, value) => rows.find(([pattern]) => has(pattern, value))?.[1];
  function dataKind(stem) {
    if (/(?:jangkauan|selisih nilai terbesar dan terkecil)/i.test(stem)) return 'survey-range';
    if (/(?:\bp\s*(?:=|adalah).*\bq\s*(?:=|adalah)|p\s+(?:vs|dan|terhadap)\s+q|apakah\s+p\b|hubungan\s+p|bandingkan\s+p)/is.test(stem)) return 'data-compare';
    if (/(?:hitung|nilai|berapakah|berapa)\s+(?:nilai |jumlah )?(?:[a-z]\s*\+\s*[a-z]|jumlah)/i.test(stem.split(/\(\s*1\s*\)/)[0])) return 'data-total';
    return 'data';
  }
  function numericSequence(stem, tag) {
    const line = stem.split('\n').find(s => /-?\d+,\s*-?\d+,\s*-?\d+/.test(s));
    if (line && /^(?:[.\s…]+,\s*)?(?:-?\d+|…|\.\.\.)[,.\s…\d-]+$/.test(line.trim())) {
      const nums = line.split(',').map(s => /^-?\d+$/.test(s.trim()) ? Number(s) : null);
      const known = nums.filter(Number.isFinite), delta = a => a.slice(1).map((v,i)=>v-a[i]);
      if (known.length >= 4 && known.every(x => x >= 0 && Number.isInteger(Math.sqrt(x))) &&
        Math.abs(Math.sqrt(known[1]) - Math.sqrt(known[0])) === 1) return 'seq-square';
      if (known.length >= 4 && known.every(x => Number.isInteger(Math.cbrt(x))) && Math.cbrt(known[1]) - Math.cbrt(known[0]) === 1) return 'seq-cube';
      const first = nums.slice(nums.findIndex(Number.isFinite));
      const a = first.slice(0, first.indexOf(null) === -1 ? first.length : first.indexOf(null));
      const same = arr => arr.length > 1 && arr.every(x => x === arr[0]);
      if (a.length >= 4) {
        const d = delta(a), odd = a.filter((_,i)=>i%2===0), even = a.filter((_,i)=>i%2===1);
        if (same(d)) return 'seq-linear';
        if (same(delta(d))) return 'seq-diff';
        if (d.length >= 3 && d[0] && same(d.slice(1).map((v,i)=>v/d[i]))) return 'seq-times-plus';
        if (a.length >= 5 && same(delta(odd)) && same(delta(even))) return 'seq-split';
        if (a.length >= 5 && same(a.slice(2).map((v,i)=>v-a[i+1]-a[i]))) return 'seq-recur';
      }
    }
    return select([[/selisih-bertingkat|deret-bertingkat/,'seq-diff'],[/kuadrat/,'seq-square'],[/kubik/,'seq-cube'],[/siklus/,'seq-cycle'],[/fibonacci|rekurs/,'seq-recur'],[/selang.seling|larik/,'seq-split']],tag);
  }
  function tiu(q, stem, tag) {
    if (assets(q)) return;
    const src = stem.toLowerCase();
    if (/(?:kecukupan-data|kecukupan data)/i.test(tag) ||
        /(?:pernyataan\s*)?\(1\)\s*:?.+?(?:pernyataan\s*)?\(2\)/is.test(src) &&
        (/\bcukup\b|kecukupan/.test(src) || (q.options || []).some(option => /pernyataan.{0,70}(?:cukup|saja)/i.test(option)))) return dataKind(src);
    if (/(?:kecuali|keliru|pasti|siapa|mana)/.test(src) && /tampil pada sesi|sesi berurutan/.test(src)) return 'order';
    if (/perbandingan-tiga-data/.test(tag)) {
      if (/ganda|duplikat/.test(src)) return 'invalid-records';
      if (/(?:hasil|berkas).{0,24}ditolak|laju bersih/.test(src)) return 'net-rate';
      if (/diskon/.test(src)) return 'three-discount';
      if (/rute|cepat sampai/.test(src)) return 'three-travel';
      if (/tingkat|proporsi|persentase.*(?:pengembalian|lolos)|ketuntasan/.test(src)) return 'three-percent';
      if (/berkas dalam|liter|detik|km\/jam|per jam/.test(src)) return 'three-rate';
      return 'three';
    }
    if (/silogisme|kuantor|premis|logika/.test(tag) || /(?:jika|semua).{0,95}(?:maka|sebagian)/s.test(src)) {
      if (/(?:pernyataan|klaim).{0,120}semua.{0,100}\bsalah\b|negasi.{0,20}(?:semua|setiap)|tidak semua/s.test(src)) return 'not-all';
      if (/negasi|ingkaran|menyangkal/.test(src)&&/jika|maka/.test(src)) return 'negate-if';
      if (/kontraposisi|modus tollens/.test(tag+' '+src)|| /jika.{0,220}maka.{0,100}(?:ternyata|diketahui|hari ini|kenyataannya).{1,80}\btidak\b/s.test(src)) return 'tollens';
      if (/disjungsi/.test(tag)||/setidaknya salah satu|atau keduanya/.test(src)&&/premis/.test(tag)) return 'or';
      if (/\b(?:sebagian|beberapa|ada)\b.+?\bsemua\b|\bsemua\b.+?\b(?:sebagian|beberapa)\b/s.test(src)) {
        if (/bisa (?:berada|saja).{0,55}(?:luar|lain)|(?:irisan|kesimpulan).{0,65}(?:belum pasti|tidak dapat dipastikan)/is.test(q.explanation || '')) return 'converse';
        return 'some-all';
      }
      if (/konsekuen|tidak dapat disimpulkan|pasti merupakan|apakah .*pasti/.test(tag+' '+src)) return 'converse';
    }
    if (/induktif|argumen|wacana|bacaan/.test(tag)) {
      const probe=src.slice(-250);
      return select([[/asumsi|diasumsikan/,'assumption'],[/melemahkan|membantah|menyanggah|meragukan|tidak berlaku/,'weaken'],[/memperkuat|mendukung (?:klaim|argumen|dugaan|usulan|hipotesis)/,'strengthen'],[/tidak (?:tersedia|disebutkan|dijelaskan|dapat ditemukan)/,'missing']],probe) ||
        (/namun|tetapi|meskipun|walaupun/.test(src)&&/simpulan|kesimpulan|ringkas/.test(probe)?'tradeoff':'reading');
    }
    if (/posisi|analitis|logika tim/.test(tag)) {
      if (/melingkar|bundar/.test(src)) return 'round';
      if (/dari (?:enam|lima|tujuh|delapan|\d) (?:orang|calon|peserta|staf|pegawai)|tim.*dipilih|delegasi|tepat satu.{0,75}(?:terpilih|masuk)/s.test(src)) return 'team';
      if (/senin|selasa|jumat|jadwal|sesi pelatihan/.test(src)) return 'schedule';
      if (/tepat satu (?:orang|pelari|kursi|posisi) di antara|berselang satu/.test(src)) return 'order-gap';
      if (/urutan|finis|berdampingan|duduk|posisi|peringkat|lebih (?:awal|dulu|dahulu|muda)/.test(src)) return 'order';
    }
    const picked = select([
      [/duplikat|pengajuan ganda/s,'invalid-records'],
      [/laju bersih|hasil ditolak/s,'net-rate'],
      [/(?:kedua|bersama|sekaligus).*(?:menyelesaikan|dinyalakan|mesin)|(?:mesin |pompa ).{0,250}(?:waktu|menit|detik).{0,210}(?:bersama|sekaligus|bersamaan)/s,'parallel-rate'],
      [/(?:menyala|berkedip|berbunyi|berangkat).{0,140}(?:bersamaan|bersama).{0,75}(?:lagi|kembali)|\bkpk\b/s,'repeat-time'],
      [/[a-z0-9]+²\s*[−-]\s*[a-z0-9]+²/,'factor-square'],
      [/\([^)]{1,28}[+−-][^)]{1,20}\)².*(?:hubungan|lebih besar|nilai x)/s,'compare-square'],
      [/⟦[^⟧]+⟧\s*[+−-]\s*⟦[^⟧]+⟧.{0,35}(?:pecahan|hasil)|hasil.{0,50}⟦[^⟧]+⟧\s*[+−-]\s*⟦[^⟧]+⟧/s,'fraction-ops'],
      [/mengoreksi.{0,100}status|status.{0,20}menjadi tepat waktu/s,'reclassify'],
      [/persentase.{0,15}(?:kenaikan|penurunan|perubahan)|(?:naik|turun) dari.{0,100}menjadi/s,'percent-change'],
      [/laju.{0,70}(?:bergabung|berhenti)|(?:bergabung|mulai sendiri).{0,100}(?:laju|per (?:menit|jam)|berhenti)/s,'work-stages'],
      [/pola tabel|pola.*\ba\s*×\s*b.{0,25}\+/s,'table-operation'],
      [/padanan kata|sinonim/, 'synonym'],[/lawan kata|antonim|>\s*</,'antonym'],[/hubungan objek|objek yang sama/,'object'],
      [/bunga majemuk/,'compound'],[/bunga (?:tunggal|tabungan)|suku bunga|jasa simpanan|pinjaman.*per tahun/s,'interest'],
      [/berat bersih|\btara\b|neto|netto/,'net'],[/permil|‰/,'permille'],
      [/kuartil|desil|persentil/,'quantile'],[/modus (?:dari|baru|nilai|data)|hitung.*modus/,'mode'],
      [/rata-rata.{0,120}kelompok|nilai frekuensi|rata-rata gabungan|jumlah data tiap/s,'freq'],
      [/\b(?:log[₀-₉_1-9(]|logaritma|log [0-9])/,'log'],[/\bpertidaksamaan\b|himpunan (?:penyelesaian|bilangan real).*?[<>≤≥]/s,'ineq'],
      [/harga (?:beli|pembelian|pokok|modal).{0,30}(?:adalah|berapa)|(?:berapa|tentukan) (?:harga beli|modal)/s,'reverse-profit'],
      [/diskon.{0,30}lalu|diskon berturut|naik.{0,40}lalu.{0,20}turun|turun.{0,40}lalu.{0,20}naik|diskon.{0,28}dan.{0,25}diskon/s,'successive'],
      [/keliling.{0,100}(?:dipasang|patok|lampu)|di sekeliling taman/s,'perimeter'],
      [/berhenti|dihentikan|tertunda/, 'delay'],
      [/usia|umur/,'age'],[/kecepatan.*perbandingan|perbandingan kecepatan/,'speed-ratio'],
      [/(?:jam|menit).{0,60}(?:durasi.*detik|=\s*…+ detik|\+\s*\d+\s*(?:menit|detik))/s,'time'],
      [/persamaan.{0,60}\b[x-z]\s*[=+−-]|\bsubstitusi\b/,'algebra'],
      [/keliling.{0,55}(?:luas|persegi panjang)|persegi panjang.{0,70}(?:keliling|luas)/s,'rect'],
      [/(?:alas|tinggi|luas) segitiga/,'triangle'],[/√[^ ]*.*√|sederhanakan bentuk akar/,'root'],
      [/÷\s*n|pembagian setara|pembagian yang setara|perkalian setara/,'equivalent'],
      [/tepat memenuhi kebutuhan|biaya minimal|kombinasi.*termurah|pengoperasian termurah/s,'minimum'],
      [/\b(?:a|p)\s*:\s*(?:b|q)\s*=.+\b(?:b|q)\s*:\s*(?:c|r)/s,'ratio-chain'],
      [/rasio.{0,120}selisih|berbanding.{0,100}selisih/s,'diff-ratio'],
      [/jumlah aritmet|jumlah (?:ke|[0-9]+).{0,20}suku|jumlah.*setoran.*selama/s,'sum-sequence'],
      [/\bdari\s+[0-9]+(?:,[0-9]+)?%|[0-9]+(?:,[0-9]+)?%\s+dari|berapa persen dari|potongan persentase/,'percent'],
      [/betul.*salah.*(?:kosong|tidak dijawab)|jawaban benar.*nilai.*salah/s,'weighted'],
      [/himpunan.+(?:anggota|bukan|prima|irisan)|∩|anggota.*tidak menjadi anggota/s,'sets']
    ],src);
    if (picked === 'delay') {
      if (/pekerja|proyek|orang.hari/.test(src)) return 'work-delay';
    } else if (picked) return picked;
    if (/tabungan.*setiap hari|setiap hari.*menabung/.test(src)) return 'linear';
    if (/tiga.*(?:barang|kelompok|paket)|\bp\s*=.+\bq\s*=.+\br\s*=/s.test(src)&&/perbandingan|hubungan|urutan/.test(src)) return 'three';
    if (/membagi.{0,45}(?:kantong|kemasan|botol)|masing-masing (?:berisi|memperoleh).{0,25}(?:kg|liter)/s.test(src)) return 'portion';
    if (/pekerja.{0,130}hari.{0,80}orang|dibangun oleh.*hari/s.test(src)) return 'work';
    if (/hasil\s+(?:hitung|pengurangan|perkalian)|(?:hitung|nilai dari).{0,70}[×÷+]|[+\-÷×].{0,60}=\s*(?:\.\.\.|…)/.test(src)) return 'arithmetic';
    if (/deret|barisan|bilangan yang hilang|suku berikut/.test(src+' '+tag)) {
      if (/siklus.{0,35}(?:empat|4)|÷\s*\d+\s*,\s*[+−\-]\d+\s*,\s*×\s*\d+\s*,/i.test(q.explanation || '')) return 'seq-four-cycle';
      return numericSequence(stem,tag);
    }
    if (/berhitung/.test(tag) && /\d+\s*[+−×÷:*/]\s*\d+/.test(src)) return 'arithmetic';
    return select([[/selisih kuadrat/,'power'],[/modal|laba|untung|rugi/,'profit'],[/ketidakpastian|ketaksamaan/,'ineq']],tag);
  }

  const social = [
    [/phishing|kata sandi|akun pribadi|kebocoran data|(?:perlindungan|keamanan|privasi|kerahasiaan) data|akses tak sah/i,'privacy'],
    [/radikali|intoleran|ekstremisme|ujaran kebencian|ajakan kekerasan|provokasi sara/i,'radical'],
    [/gratifikasi|konflik kepentingan|hadiah dari|titip(?:an|kan).*seleksi|komisi.*rekanan|suap|nepotisme/i,'integrity'],
    [/salah input|angka.*(?:laporan|berbeda)|memalsukan|manipulasi (?:data|laporan)|kekeliruan.*laporan/i,'accuracy'],
    [/antrean|antrian|pemohon|pengaduan|keluhan warga|difabel|disabilitas/i,'service'],
    [/kebiasaan ibadah|adat|perkawinan budaya|keberagaman|sosial.budaya|diskriminasi/i,'inclusion'],
    [/tenggat|jatuh tempo|prioritas|batas waktu|penugasan mendadak/i,'priority'],
    [/kritik|umpan balik|dikritik|masukan tentang/i,'feedback'],
    [/belum (?:bisa|mampu|mahir|terbiasa)|alih keterampilan|pelatihan aplikasi|pengembangan diri/i,'learn'],
    [/konflik|perselisih|bertengkar|saling menyalahkan/i,'conflict'],
    [/jejaring|lintas (?:instansi|unit|divisi)|kerja sama|koordinasi/i,'teamwork'],
    [/transformasi digital|aplikasi baru|adopsi|digitalisasi|adaptasi.tik|teknologi/i,'digital']
  ];
  function choose(q, group) {
    if (typeof q.hintKind === 'string' && Object.hasOwn(cases,q.hintKind)) return q.hintKind;
    const stem = q.q || '', tag = tagged(q);
    if (group === 'TIU') return tiu(q, stem, tag);
    if (group === 'TWK') {
      const focus=stem.slice(-260);
      return select([
        [/urutan (?:kronologis|peristiwa)|kronologi/i,'historical-sequence'],
        [/sarekat islam|sumpah pemuda|bpupki|ppki|linggarjati|renville|meja bundar|roem.ro[yj]en|sejarah perumusan|proklamasi/i,'historical-role'],
        [/sejajar|kesejajaran|paralel|rujukan pelaku/i,'parallel-sentence'],
        [/simpulan|kesimpulan/i,/namun|tetapi|meskipun/.test(stem.toLowerCase())?'tradeoff':'reading'],
        [/antonim|lawan kata/,'antonym'],[/sinonim|padanan kata/,'synonym'],
        [/tanda baca|tanda koma|tanda titik|titik dua|tanda hubung/,'punctuation'],
        [/kata depan|\bimbuhan\b|penulisan\s+(?:[“"']?di[”"']?\b|[“"']?ke[”"']?\b)|pemakaian\s+di\b|\bke[-–]an\b/i,'spelling'],
        [/kalimat baku|kata baku|tidak baku|penulisan kata|bentuk baku/,'standard'],
        [/tema puisi|informasi dari|isi (?:bacaan|paragraf)|makna (?:tersirat|kata)|tujuan (?:paragraf|teks|penulis)/,'reading'],
        [/menurut (?:pasal|uud)|berdasarkan (?:pasal|uud)|\bpasal\b.*(?:ayat|uud)|(?:kewenangan|tugas).{0,20}(?:dpr|dpd|mpr|bpk)|konstitusional|ketatanegaraan/is,'constitution'],
        [/sila (?:ke|kedua|ketiga|keempat|kelima)|pengamalan|fungsi pancasila|keadilan sosial|musyawarah/i,'pancasila'],
        [/wawasan nusantara|bhinneka|keragaman|persatuan|keberagaman/i,'unity'],
        [/bela negara|ancaman nonmiliter|pertahanan negara|sishankamrata/i,'defense']
      ],focus) || select([
        [/sejarah|perjuangan|pergerakan nasional/i,'historical-role'],
        [/\b(?:UUD|konstitusi)\b/i,'constitution']
      ],tag) || select([
        [/\b(?:konstitusional|uud nri|amandemen uud|perubahan uud)\b/i,'constitution']
      ],stem) || select(social.slice(2,4),stem) || select([
        [/pancasila|konsensus/,'pancasila'],[/bela.negara/,'defense'],[/nasional|bhinneka/,'unity'],[/integritas/,'integrity']],tag);
    }
    if (group === 'TKP') return select([
      [/pilkada|pemilihan kepala daerah|kampanye|kandidat politik/i,'tsk-neutral'],
      [/hasil sementara|belum terverifikasi|validasi penuh/i,'tsk-provisional'],
      [/definisi.+berbeda|perbedaan definisi|standar data.+unit/is,'tsk-team-criteria'],
      [/perubahan prosedur|mengubah prosedur|regulasi baru|target kerja baru.{0,70}belum/is,'tsk-adapt']
    ],stem) || select(social,stem) || select(social,tag) ||
      select([[/pelayanan/,'service'],[/integritas/,'integrity'],[/profesional/,'priority'],
        [/hambatan komunikasi|akomodasi|stereotip|revitalisasi/,'inclusion'],[/keluaran otomatis/,'accuracy']],tag+' '+stem.toLowerCase());
    if (q.studyHint?.rule) return;
    if (/inggris|reading:|grammar|english/.test(tag+' '+String(q.examType).toLowerCase()))
      return /grammar|verb|tenses|agreement|kata kerja/i.test(tag+' '+stem) ? 'english-grammar':'english';
    return select([
      [/korelasi|koefisien pearson/i,'correlation'],
      [/insiden.*layanan|itil|memulihkan operasional layanan/i,'service-incident'],
      [/tumpuan|balok.{0,40}sendi|reaksi vertikal/i,'beam'],
      [/analisis beban kerja|perencanaan sdm|analisis jabatan/i,'workload'],
      [/antrean|ketepatan pelayanan|kepuasan pengguna/,'service'],
      [/pasal\s+\d+|kewenangan|hierarki.*(?:aturan|peraturan)/i,'constitution'],
      [/gabung.*tabel|sql|\bjoin\b|basis data relasional/i,'database'],
      [/sampling|stratifi|peluang terpilih|sampel.*populasi/i,'survey'],
      [/asesmen|rubrik|kompetensi siswa|miskonsepsi|murid|peserta didik/i,'evaluation'],
      [/klasifikasi arsip|retensi|arsip (?:aktif|inaktif)|naskah dinas/i,'records'],
      [/basis akrual|jurnal akuntansi|utang.*piutang/i,'accounting'],
      [/realisasi anggaran|serapan|alokasi anggaran/i,'budget'],
      [/pengukuran hasil|evaluasi kebijakan|indikator outcome|policy brief|kelompok sasaran/i,'policy'],
      [/triase|pasien.*gawat|tanda bahaya/i,'health'],
      [/volume beton|luas penampang|tebal.*volume/i,'engineering'],
      [/pendampingan sosial|pekerja sosial|keluarga rentan/i,'social-work']
    ],stem) || select([
      [/statistik|sampling|survei/,'survey'],[/pedagog|asesmen|pembelajaran/,'evaluation'],[/kearsipan|arsiparis/,'records'],
      [/kebijakan|perencanaan|pembangunan daerah/,'policy'],[/akuntansi|sap akrual/,'accounting'],[/pekerja sosial/,'social-work']
    ],tag);
  }
  window.CPNSHintPatterns = {
    forKind(kind) {
      return Object.hasOwn(cases, kind) ? { ...cases[kind], kind } : null;
    },
    forQuestion(q, category) {
      return this.forKind(choose(q, category));
    }
  };
})();
