window.SKD_CORE.define('TIU', [
  'tiu-strategi-nilai-v25', 'tiu-pecahan-persen-kasus-v25', 'tiu-perbandingan-kuantitatif-kasus-v25',
  'tiu-6pola-soal-cerita-v80', 'tiu-6pola-deret-angka-v80', 'tiu-analogi-padanan-kasus-v25',
  'tiu-silogisme-kasus-v25', 'tiu-analitis-kecukupan-v38', 'tiu-figural-kasus-v25',
  'tiu-himpunan-peluang-kasus-v25', 'tiu-penalaran-induktif'
], {
  'tiu-strategi-nilai-v25': [
    ['putaran', 'Mulai dari langkah yang sudah terlihat', 'Sapu soal dengan langkah pertama yang jelas. Tandai soal yang belum terbaca polanya dan kembali setelah putaran pertama.',
      'Jika pola deret langsung terlihat, kerjakan. Jika penataan enam posisi belum bisa dimulai, beri tanda agar soal singkat lain tetap terjangkau.',
      ['Dalam latihan dengan waktu tersisa singkat, pilihan awal terbaik jika satu soal buntu dan tiga soal lain punya langkah jelas?', 'Tandai yang buntu dan kerjakan tiga soal yang lebih jelas', 'Habiskan sisa waktu hanya untuk soal pertama', 'Ganti jawaban yang sudah yakin agar semuanya ditinjau', 'Pilih peluang kemajuan yang bisa diraih dulu. Soal buntu dapat dikunjungi kembali.']],
    ['poin', 'Ubah target poin menjadi jawaban benar', 'Periksa aturan skor latihan. Jika benar bernilai lima dan salah nol, pikirkan target sebagai kelompok lima poin.',
      'Pada latihan dengan target 75 poin, 15 jawaban benar mencukupi karena 15 kelompok lima menghasilkan 75.',
      ['Dalam latihan benar +5 dan salah 0, minimal berapa soal benar untuk meraih setidaknya 83 poin?', '17', '16', '18', 'Enam belas benar memberi 80, belum mencapai target. Tujuh belas memberi 85.'], 'Minimum benar = pembulatan ke atas dari target ÷ poin per jawaban benar.'],
    ['review', 'Catat penyebab waktu habis', 'Pisahkan salah konsep, salah baca, dan hitung lambat. Pilih satu perbaikan yang menyasar penyebabnya.',
      'Jika kamu memakai harga sebelum diskon sebagai dasar diskon kedua, latih penentuan basis baru sebelum mengejar kecepatan.',
      ['Kamu mengenali metode yang tepat, tetapi berulang kali salah mengubah menit ke jam. Latihan apa paling langsung?', 'Tulis satuan di setiap tahap dan latih konversinya', 'Hafalkan seluruh rumus jarak dari awal', 'Hindari semua soal kecepatan selamanya', 'Kesalahannya berada pada penyamaan satuan. Latihan konversi menyentuh sumber masalah.']]
  ],
  'tiu-pecahan-persen-kasus-v25': [
    ['patokan', 'Pecahan, persen, dan patokan setengah', 'Bandingkan dengan patokan 0, ½, atau 1. Untuk persen, baca sebagai bagian dari 100. Baru samakan penyebut jika dua nilai belum terpisah.',
      'Bandingkan 5/12 dengan 52%. Lima dari dua belas kurang dari separuh. Jadi lebih kecil dari 52% tanpa desimal panjang.',
      ['Mana lebih besar, 7/15 atau 49%?', '49%', '7/15', 'Keduanya sama', '49% dekat 50%, tetapi 7/15 sekitar 46⅔%. Bisa juga bandingkan 700 dengan 735 melalui perkalian silang.'], 'Untuk penyebut positif, a/b > c/d jika ad > bc.'],
    ['basis', 'Persen berturut-turut memakai basis baru', 'Bayangkan nilai awal 100. Setiap kenaikan atau diskon dikenakan pada sisa terbaru. Saat mencari nilai awal, identifikasi berapa bagian yang tersisa.',
      'Harga 100 turun 20% menjadi 80. Jika naik 20% dari 80, hasilnya 96 karena kenaikannya 16.',
      ['Nilai 200 naik 10% lalu turun 10%. Berapa nilai akhirnya?', '198', '200', '180', 'Setelah naik nilainya 220. Turun 10% dari 220 berarti berkurang 22, sehingga hasilnya 198.'], 'Nilai akhir = nilai awal × faktor perubahan pertama × faktor berikutnya.'],
    ['jumlah', 'Jumlah pecahan: cari yang bisa saling hapus', 'Untuk penjumlahan biasa, samakan ukuran bagiannya. Untuk suku berurutan, coba pecah tiap suku menjadi selisih agar bagian tengah saling hapus.',
      '1/(2×3) = 1/2 − 1/3. Tambah 1/(3×4) = 1/3 − 1/4, maka tersisa 1/2 − 1/4.',
      ['Hitung 1/(3×4) + 1/(4×5) + 1/(5×6).', '1/6', '1/3', '1/4', 'Suku tengah saling hapus. Sisa 1/3 − 1/6 = 1/6.'], '1/[n(n+1)] = 1/n − 1/(n+1).']
  ],
  'tiu-perbandingan-kuantitatif-kasus-v25': [
    ['uji', 'P vs Q: gunakan dua nilai uji yang sah', 'Coba nilai sederhana dari domain: nol jika boleh, satu, pecahan, atau bilangan negatif. Dua hasil berbeda cukup untuk membuktikan hubungan berubah.',
      'Jika x > 0, x² lebih kecil dari x pada ½, tetapi lebih besar pada 2.',
      ['Untuk x > 0, bandingkan P = 1/x dan Q = x.', 'Hubungan tidak dapat ditentukan', 'P selalu lebih besar', 'Q selalu lebih besar', 'Pada x = ½, P = 2 lebih besar. Pada x = 2, P = ½ lebih kecil.']],
    ['bukti', 'Untuk “selalu”, cari alasan yang berlaku umum', 'Satu angka hanya memberi petunjuk. Cari selisih tetap, urutan operasi yang sah, atau besaran yang tidak mungkin negatif.',
      'P = n + 4 dan Q = n + 1. Bagian n sama, sehingga selisihnya selalu tiga.',
      ['Untuk semua bilangan real t, bandingkan P = t² + 2 dan Q = 1.', 'P lebih besar', 'P sama dengan Q', 'Tidak dapat ditentukan', 't² tidak negatif, sehingga P paling kecil 2 dan tetap lebih besar dari 1.']],
    ['skala', 'Skala senilai atau berbalik nilai', 'Tahan satu hal tetap. Untuk pekerjaan yang sama, makin banyak pekerja dengan laju tetap, makin sedikit waktu. Untuk harga satuan tetap, jumlah dan harga total bertambah bersama.',
      'Jika tiga mesin mengerjakan beban yang sama dengan enam mesin, enam mesin membutuhkan setengah waktu.',
      ['Delapan mesin identik menyelesaikan tugas dalam sembilan jam. Berapa jam untuk 12 mesin dengan beban yang sama?', '6', '13,5', '8', 'Beban tetap setara dengan 72 mesin-jam. Dibagi 12 mesin, waktu enam jam.'], 'Pada beban dan laju satuan tetap, jumlah mesin × waktu tetap.']
  ],
  'tiu-soal-cerita-kasus-v25': [
    ['model', 'Tulis unit yang berubah setiap tahap', 'Identifikasi keadaan awal, perubahan, dan titik transisi. Untuk pekerjaan pilih total yang mudah dibagi, untuk perjalanan catat jarak sebelum laju berubah.',
      'Dua pekerja menyelesaikan 12 unit dalam 3 dan 6 jam jika bekerja sendiri. Mereka membuat empat dan dua unit per jam.',
      ['A mengerjakan 1/4 tugas per jam selama dua jam, lalu berhenti. B mulai saat A berhenti dan menyelesaikan 1/6 tugas per jam. Berapa jam B bekerja?', '3 jam', '2 jam', '6 jam', 'A sudah mengerjakan separuh. B memerlukan tiga kali 1/6 untuk menutup separuh tugas.']],
    ['rata', 'Rata-rata dan campuran: simpan total', 'Rata-rata adalah cara meratakan total. Jika ukuran kelompok berbeda, ubah tiap rata-rata menjadi total sebelum menggabungkannya.',
      'Dua orang masing-masing 60 dan tiga orang masing-masing 80 memberi total 360 untuk lima orang, sehingga rata-rata 72.',
      ['Empat wadah masing-masing berisi 30 L dan dua wadah masing-masing 60 L. Berapa rata-rata isi enam wadah?', '40 L', '45 L', '50 L', 'Totalnya 4×30 + 2×60 = 240 L. Bagi ke enam wadah untuk mendapat 40 L.'], 'Rata-rata gabungan = jumlah nilai semua kelompok ÷ jumlah anggota.'],
    ['umur', 'Usia: gunakan selisih sebelum persamaan', 'Jika waktu bergeser bersama, selisih tidak berubah. Ubah rasio target menjadi selisih bagian untuk mendapatkan nilai satu bagian.',
      'Selisih usia delapan tahun. Pada rasio 3:2, satu bagian berselisih delapan, maka usia yang lebih muda saat itu 16.',
      ['Kakak 24 tahun dan adik 12 tahun. Berapa tahun lagi rasio usia mereka menjadi 3:2?', '12 tahun', '6 tahun', '24 tahun', 'Selisih 12 adalah satu bagian. Adik perlu berusia 24, yakni 12 tahun lagi.']]
  ],
  'tiu-himpunan-peluang-kasus-v25': [
    ['irisan', 'Gambar daerah yang tumpang tindih', 'Isi bagian irisan terlebih dahulu. Saat menjumlahkan dua kelompok, anggota irisan ikut terhitung dua kali.',
      '12 orang ikut A, 8 ikut B, 3 ikut keduanya. Total yang ikut minimal satu adalah 12 + 8 − 3 = 17.',
      ['18 siswa ikut klub A, 13 ikut B, dan 7 ikut keduanya. Berapa yang hanya ikut A?', '11', '24', '7', 'Hanya A berarti anggota A setelah bagian irisan dibuang. Jadi 18 − 7 = 11.'], 'Gabungan dua himpunan = A + B − irisan.'],
    ['urutan', 'Urutan penting atau peran sama?', 'Tukar posisi dua orang. Jika hasil pilihan tetap dianggap sama, hitung kelompok. Jika tugasnya berubah, hitung posisi.',
      'Memilih ketua dan wakil dari tiga orang memberi 3×2 susunan. Memilih dua anggota dengan tugas sama memberi tiga pasangan.',
      ['Dari empat orang dipilih sepasang anggota tanpa jabatan. Berapa pasangan berbeda?', '6', '12', '8', 'Empat pilihan pertama dikali tiga pilihan kedua menghasilkan 12 urutan. Tiap pasangan terhitung dua kali, sehingga ada enam.'], 'Pasangan tanpa urutan dari n orang = n(n−1)/2.'],
    ['peluang', 'Peluang: gambar jalur atau hitung lawannya', 'Buat daftar hasil sama mungkin. Untuk sedikitnya satu, hitung jalan yang tidak menghasilkan satu pun, lalu ambil sisanya.',
      'Dua koin adil. Dari empat hasil, hanya AA tidak memuat gambar jika A berarti angka, sehingga sedikitnya satu gambar berpeluang 3/4.',
      ['Satu dadu adil dilempar dua kali. Peluang sedikitnya sekali muncul angka 6?', '11/36', '1/6', '1/36', 'Tidak muncul 6 pada dua lemparan berpeluang (5/6)² = 25/36. Sisanya 11/36.'], 'P(sedikitnya satu) = 1 − P(tidak satu pun).']
  ],
  'tiu-silogisme-kasus-v25': [
    ['kelompok', 'Semua, sebagian, dan tidak ada', 'Gambar satu kelompok di dalam kelompok lain. Untuk “sebagian”, tandai satu anggota yang dijamin ada dan jangan pindahkan ke irisan yang tidak dinyatakan.',
      'Semua auditor teliti. Sebagian pegawai teliti. Pegawai teliti itu bisa berada di luar kelompok auditor.',
      ['Semua teknisi memakai kartu akses. Sebagian pengguna kartu akses adalah tamu. Apakah sebagian tamu pasti teknisi?', 'Belum tentu', 'Pasti ada tamu teknisi', 'Pasti semua tamu teknisi', 'Irisan tamu dan teknisi tidak diwajibkan. Keduanya bisa memakai kartu tanpa berbagi anggota.']],
    ['arah', 'Panah “jika” dan kontraposisi', 'Ikuti panah searah atau kontraposisi dengan membalik arah sekaligus menyangkal kedua sisi. Hindari membalik panah saja.',
      'Jika berkas lengkap maka dicatat. Jika belum dicatat, simpulkan berkas tidak lengkap dalam model yang diberikan.',
      ['Jika sensor aktif maka lampu menyala. Lampu tidak menyala. Dengan premis ini, simpulan sah?', 'Sensor tidak aktif', 'Sensor aktif', 'Lampu aktif meskipun sensor mati', 'Kontraposisi dari aktif → menyala ialah tidak menyala → tidak aktif.']],
    ['uji', 'Uji simpulan dengan satu contoh lawan', 'Bangun keadaan kecil yang memenuhi semua premis. Jika simpulan gagal di sana, simpulan tersebut tidak pasti.',
      'Semua A termasuk B. Satu anggota B di luar A cukup untuk menggugurkan simpulan “semua B termasuk A”.',
      ['Semua A adalah B. Tidak ada B yang merupakan C. Simpulan mana pasti?', 'Tidak ada A yang merupakan C', 'Sebagian A pasti C', 'Semua C adalah A', 'A berada di dalam B, dan B tidak beririsan dengan C. A juga tidak beririsan dengan C.']]
  ],
  'tiu-deret-kasus-v25': [
    ['cek', 'Cek selisih, rasio, lalu larik', 'Tulis selisih berurutan. Jika berubah, cek rasio atau perubahan selisih. Apabila dua pola bergantian, pisahkan posisi ganjil dan genap.',
      '4, 30, 7, 25, 10, 20 memiliki posisi ganjil +3 dan genap −5. Posisi ganjil berikutnya 13.',
      ['Lanjutkan 2, 18, 5, 15, 8, 12, …', '11', '9', '15', 'Posisi ganjil 2, 5, 8 bertambah 3, sehingga berikutnya 11.']],
    ['huruf', 'Alfabet sebagai lintasan', 'Ubah huruf menjadi posisi jika loncatannya sulit dilihat. Hitung jarak antarposisi dengan aturan yang sama.',
      'C, F, I melompat tiga posisi setiap kali. Sesudah I ialah L.',
      ['Lanjutkan D, H, L, P, …', 'T', 'S', 'U', 'Posisi 4, 8, 12, 16 bertambah empat. Posisi 20 adalah T.']],
    ['suku', 'Suku ke-n: hitung jumlah lompatan', 'Dari suku pertama ke suku ke-n ada n−1 perpindahan. Cek selisih tetap sebelum melompat jauh.',
      'Barisan 3, 8, 13. Untuk suku kelima, tambahkan empat lompatan lima dari tiga.',
      ['Barisan 4, 10, 16, … berapa suku ke-7?', '40', '46', '36', 'Enam lompatan masing-masing enam dari 4 memberi 40.'], 'Suku ke-n aritmetika = suku awal + (n−1) × beda.']
  ],
  'tiu-6pola-deret-angka-v80': [
    ['beda', 'Selisih bertingkat dan perubahan rasio', 'Selisih kedua yang tetap mendukung pola kuadratik. Jika selisih berubah tajam, cek apakah setiap suku dikali rasio yang sama.',
      '3, 7, 13, 21 berselisih 4, 6, 8. Selisih berikutnya 10, sehingga suku berikutnya 31.',
      ['Dengan pola selisih kedua tetap, lanjutkan 5, 10, 17, 26, …', '37', '35', '39', 'Selisihnya 5, 7, 9, lalu 11. Tambahkan 11 ke 26.']],
    ['rekur', 'Bedakan penjumlahan suku dari kuadrat berurutan', 'Uji apakah dua suku terakhir menghasilkan suku berikutnya. Jika tidak, cari kedekatan dengan kuadrat, kubik, atau prima dan cek beberapa perpindahan.',
      '2, 3, 5, 8 menunjukkan jumlah dua sebelumnya. Deret 4, 9, 16, 25 lebih jelas sebagai kuadrat berurutan.',
      ['Dengan aturan setiap suku mulai suku ketiga adalah jumlah dua suku sebelumnya, lanjutkan 4, 7, 11, 18, …', '29', '25', '36', 'Dua suku terakhir 11 dan 18 berjumlah 29.']],
    ['operasi', 'Operasi bergantian: buktikan dua putaran', 'Jika loncatan besar dan kecil bergantian, cek operasi pada tiap pasangan perpindahan. Validasi pada lebih dari satu putaran.',
      '2 → 6 → 7 → 21 → 22 cocok dengan ×3, +1 bergantian.',
      ['Aturan yang sama bergantian pada 3 → 12 → 14 → 56 → 58 → … . Apa berikutnya?', '232', '60', '224', 'Polanya ×4, +2. Setelah +2 menuju 58, fase berikutnya ×4.']]
  ],
  'tiu-6pola-soal-cerita-v80': [
    ['gerak', 'Laju perubahan jarak', 'Tanya setiap satuan waktu jarak mengecil berapa. Saat saling mendekat, kedua laju menutup celah. Saat menyusul, hanya selisih lajunya yang menutup celah.',
      'Celah 18 km. Pengejar 24 km/jam dan yang di depan 15 km/jam. Tiap jam celah mengecil 9 km, sehingga perlu dua jam.',
      ['Dua orang berjarak 35 km dan bergerak saling mendekat dengan laju 8 dan 6 km/jam. Kapan bertemu?', '2,5 jam', '5 jam', '17,5 jam', 'Celah menutup 14 km setiap jam. Waktu 35 ÷ 14 = 2,5 jam.'], 'Waktu = celah awal ÷ laju penutupan celah.'],
    ['laju', 'Kerja dan debit: gunakan laju bersih', 'Ubah masing-masing kontribusi menjadi unit per waktu. Jumlahkan yang membantu dan kurangi yang menghambat.',
      'Masuk 14 liter per menit, keluar 5. Isi bersih naik 9 liter setiap menit.',
      ['Satu pompa mengisi 22 L/menit dan saluran buang mengeluarkan 7 L/menit. Waktu untuk menambah 90 L?', '6 menit', '4 menit', '9 menit', 'Kenaikan bersih 15 L/menit, sehingga waktu 90 ÷ 15 = 6 menit.']],
    ['dasar', 'Soal uang: tentukan dasar persen', 'Untuk laba, tanya berapa modalnya. Untuk diskon, tanya harga mana yang menjadi dasar potongan.',
      'Harga 120 ribu dipotong 25%. Separuh dari separuh adalah 30 ribu, jadi bayar 90 ribu.',
      ['Modal Rp80.000 dan harga jual Rp100.000. Berapa persen laba terhadap modal?', '25%', '20%', '80%', 'Laba Rp20.000 dibandingkan modal Rp80.000, yaitu seperempat atau 25%.'], 'Persen laba terhadap modal = (harga jual − modal) ÷ modal × 100%.']
  ],
  'tiu-analogi-padanan-kasus-v25': [
    ['jembatan', 'Buat kalimat jembatan yang spesifik', 'Sebutin apa fungsi, bagian, atau lawannya. Terapkan kalimat yang sama dengan urutan yang sama pada pasangan kedua.',
      'Kompas dipakai untuk mengetahui arah. Termometer dipakai untuk mengetahui suhu.',
      ['Barometer : tekanan udara = speedometer : …', 'Kecepatan', 'Kilometer', 'Mesin', 'Hubungannya alat → besaran yang diukur. Kilometer merupakan satuan jarak.']],
    ['makna', 'Uji sinonim dan antonim dalam konteks', 'Tempatkan kata dalam satu kalimat. Tanyakan apakah pengganti menjaga atau membalikkan makna kalimat.',
      '“Keterangan itu samar” bisa diganti “kabur” dalam konteks kejelasan. Lawannya adalah “jelas”.',
      ['Antonim “implisit” dalam “pesan ini disampaikan secara implisit” ialah …', 'Eksplisit', 'Tersirat', 'Terselubung', 'Implisit bermakna tersirat. Kebalikannya eksplisit, yaitu dinyatakan secara langsung.']],
    ['arah', 'Bedakan kategori, bagian, dan tingkat', 'Jika kalimat “X adalah jenis Y” cocok, gunakan relasi jenis. Jika “X bagian dari Y” cocok, gunakan relasi bagian.',
      'Paus adalah jenis mamalia. Roda adalah bagian dari sepeda. Hubungannya berbeda.',
      ['Kelopak : bunga = halaman : …', 'Buku', 'Perpustakaan', 'Percetakan', 'Relasinya bagian penyusun → benda yang disusun. Halaman menyusun buku.']]
  ],
  'tiu-figural-kasus-v25': [
    ['fitur', 'Lacak satu fitur gambar pada satu waktu', 'Catat arah, jumlah, isi, dan posisi. Kunci satu perubahan lalu uji fitur lain supaya pilihan yang mirip cepat tersaring.',
      '↑ •, → •, ↓ • menunjukkan putaran seperempat dan titik tetap. Berikutnya ← •.',
      ['Urutannya ↑ ○, → ●, ↓ ○. Jika arah berputar dengan langkah tetap dan isi berganti, mana berikutnya?', '← ●', '← ○', '↑ ●', 'Arah berikutnya kiri. Simbol kosong dan penuh bergantian, jadi gunakan simbol penuh.']],
    ['lipat', 'Jaring kubus: cek muka yang tidak bisa bertemu', 'Gambar muka pusat dan lipat tetangganya. Dua muka yang berlawanan tidak mungkin berbagi tepi.',
      'Pada kubus berlabel pasangan berlawanan 1–6, 2–5, 3–4, pasangan 1 dan 6 tidak boleh terlihat berdampingan.',
      ['Sebuah kubus mempunyai pasangan berlawanan A–D dan B–E. Pasangan mana mustahil bertetangga?', 'B dan E', 'A dan B', 'D dan E', 'B dan E diketahui saling berlawanan. Dua pasang lainnya boleh bertetangga.']],
    ['cermin', 'Bedakan cermin dari rotasi', 'Rotasi mempertahankan urutan relatif ciri. Cermin membalik salah satu sisi. Pilih penanda yang asimetris.',
      'Panah → menjadi ← di cermin vertikal. Panah ↑ tetap ↑ pada cermin yang sama.',
      ['Jika simbol ↗ dicerminkan pada sumbu vertikal, arah panahnya menjadi …', '↖', '↘', '↙', 'Komponen kanan berubah menjadi kiri dan komponen atas tetap.']]
  ],
  'tiu-logika-analitis': [
    ['slot', 'Gambar slot dan kunci posisi pasti', 'Ubah soal menjadi daftar slot. Isi posisi tetap sebelum memeriksa urutan relatif.',
      'C mengisi slot 2 pada tiga kursi dan A sebelum B. Jadi A di slot 1 dan B di slot 3.',
      ['Empat tugas A, B, C, D. C tepat sesudah B, dan B di slot 3. Jika A sebelum D, di mana D?', 'Slot 2', 'Slot 1', 'Slot 4', 'B dan C mengunci slot 3–4. A harus sebelum D pada dua slot awal.']],
    ['blok', 'Tetangga menjadi satu blok', '“Tepat sebelum” mengunci urutan dan jarak. Ikat pasangan. Sisakan “sebelum” biasa sebagai pembatas urutan.',
      'D tepat sebelum A memberi blok D–A. Jika D sebelum C, blok tetap dapat diuji bersama pilihan posisi C.',
      ['W, X, Y, Z dijadwalkan berurutan. X tepat sebelum Z, Y terakhir, W pertama. Siapa kedua?', 'X', 'Z', 'Y', 'Slot 2–3 tersisa untuk blok X–Z, jadi X kedua.']],
    ['uji', 'Bedakan mungkin dan harus', 'Untuk “mungkin”, cukup satu susunan sah. Untuk “harus”, coba buat susunan yang melanggar kandidat tetapi memenuhi semua syarat.',
      'Jika A sebelum B, urutan A–B–C dan C–A–B sama-sama sah. C tidak harus terakhir.',
      ['Tiga orang P, Q, R dengan syarat P sebelum R. Mana yang mungkin?', 'Q–P–R', 'R–P–Q', 'Q–R–P', 'Pada Q–P–R, P mendahului R. Kedua pilihan lain melanggar satu-satunya syarat.']]
  ],
  'tiu-sulit-v31': [
    ['basis', 'Pangkat, akar, dan logaritma sebagai pertanyaan terbalik', 'Samakan basis terlebih dahulu. Akar mencari faktor yang jika dikuadratkan menghasilkan bilangan. Logaritma mencari pangkat.',
      'Log basis 2 dari 32 berarti 2 pangkat berapa menghasilkan 32? Jawab lima.',
      ['Jika 9ˣ = 27, berapa x?', '3/2', '2/3', '3', 'Tulis 9 = 3² dan 27 = 3³, maka 2x = 3.'], 'Jika a > 0 dan a ≠ 1, aᵘ = aᵛ berarti u = v.'],
    ['pasangan', 'Eliminasi melalui penjumlahan atau selisih', 'Jika dua persamaan punya suku sama, kurangkan. Bila koefisien berlawanan, jumlahkan agar variabel lenyap.',
      'x + y = 13 dan x − y = 3. Jumlahkan untuk memperoleh 2x = 16.',
      ['Jika 2x + y = 17 dan 2x − y = 7, nilai x?', '6', '5', '12', 'Jumlahkan kedua persamaan: 4x = 24, jadi x = 6.']],
    ['selisih', 'Pecah hitungan menjadi faktor yang mudah', 'Cari faktor bersama atau pasangan di sekitar angka bulat. Cek apakah menulis ulang lebih singkat daripada menghitung dua bilangan besar.',
      '51² − 49² dapat dipandang sebagai selisih dua kali jumlah 100, yaitu 200.',
      ['Hitung 104² − 96².', '1600', '800', '2000', 'Selisihnya delapan dan jumlahnya 200. Kalikan untuk mendapat 1600.'], 'a² − b² = (a−b)(a+b).']
  ],
  'tiu-tipe-baru-v36': [
    ['kotak', 'Kotak angka: uji aturan pada baris lengkap', 'Temukan operasi yang menghubungkan input dengan keluaran pada lebih dari satu baris. Terapkan pada baris kosong.',
      'Jika 3 dan 8 memberi 24, lalu 4 dan 5 memberi 20, perkalian konsisten pada dua baris.',
      ['Dengan aturan a × b lalu tambah 1, (2,5) → 11 dan (3,2) → 7. (4,3) → …', '13', '12', '8', 'Kalikan empat dan tiga, lalu tambah satu.']],
    ['menara', 'Baca tanda kurung pada pangkat', 'Bedakan pangkat dari suatu pangkat dengan menara tanpa kurung. Kerjakan bagian dalam atau pangkat teratas sesuai penulisannya.',
      '(2³)² = 8² = 64, sedangkan 2^(3²) = 2⁹ = 512.',
      ['Berapa (3²)³?', '729', '6561', '81', 'Bagian dalam 3² adalah 9. Kubiknya 729, sama dengan 3⁶.'], '(aᵐ)ⁿ = aᵐⁿ.'],
    ['geser', 'Bentuk n+1: cari perpindahannya', 'Baca Uₙ₊₁ sebagai suku tepat setelah Uₙ. Buat dua perpindahan pertama untuk memastikan aturan.',
      'Dengan U₁ = 5 dan Uₙ₊₁ = 2Uₙ−1, suku kedua 9 dan suku ketiga 17.',
      ['Jika U₁ = 4 dan Uₙ₊₁ = Uₙ + 2n, berapa U₃?', '10', '8', '12', 'Dari 4 ke U₂, tambah 2. Dari 6 ke U₃, tambah 4. Hasilnya 10.']]
  ],
  'tiu-analitis-kecukupan-v38': [
    ['jadwal', 'Kunci posisi dan larangan', 'Tulis baris hari atau slot. Tempatkan fakta tetap, lalu gunakan syarat larangan untuk mencoret pilihan.',
      'Jika D pada jadwal kedua dan E tepat sesudah D, dua posisi langsung terkunci tanpa mencoba semua susunan.',
      ['Lima jadwal, C tepat sesudah B, B di hari ke-4. Apakah C bisa di hari ke-3?', 'Tidak, C harus pada hari ke-5', 'Ya, karena tepat sesudah berarti berdekatan di sisi mana pun', 'Ya, asalkan B tetap hari ke-4', '“Sesudah” memberi arah. Dari hari ke-4, jadwal C jatuh pada hari ke-5.']],
    ['tim', 'Pemilihan tim: tulis aturan sebagai panah', 'Pisahkan jika masuk dari hanya jika masuk. Jika syarat yang diperlukan dilarang, anggotanya ikut gugur.',
      'A hanya jika B. Artinya A → B. Jika B tidak boleh masuk, A juga tidak bisa.',
      ['R hanya dipilih jika S dipilih. S tidak ikut. Simpulan sah?', 'R tidak ikut', 'R pasti ikut', 'R bisa ikut tanpa S', 'S merupakan syarat yang diperlukan bagi R.']],
    ['data', 'Kecukupan data: cari dua hasil yang berbeda', 'Tanya apa targetnya, lalu uji masing-masing pernyataan sendiri. Jika masih mungkin dua nilai target, pernyataan belum cukup.',
      'Ingin tahu x. x + y = 7 saja belum cukup. Jika tahu juga y = 3, hasilnya unik: x = 4.',
      ['Cari nilai a. (1) a + b = 10. (2) b = 4. Kecukupannya?', 'Keduanya bersama cukup, masing-masing tidak', 'Pernyataan (1) sendiri cukup', 'Pernyataan (2) sendiri cukup', 'Gabungkan untuk mendapatkan a = 6. Tanpa masing-masing informasi tambahan, a belum unik.']]
  ],
  'tiu-numerik-terapan-v38': [
    ['luas', 'Geometri: pecah gambar atau hitung selisih', 'Tandai bentuk yang bisa dihitung. Untuk arsiran, sering lebih cepat menghitung bentuk besar lalu mengurangi bagian kosong.',
      'Lembar 8 × 6 dipotong sudut berbentuk persegi 2 × 2. Luas sisa 48 − 4 = 44.',
      ['Persegi panjang 10 × 7 dikurangi persegi 3 × 3 di dalamnya. Berapa luas sisanya?', '61', '67', '49', 'Luas awal 70 dan bagian dibuang 9, jadi sisa 61.'], 'Luas persegi panjang = panjang × lebar.'],
    ['stat', 'Statistika: urutkan atau ratakan', 'Median mencari posisi tengah setelah urut. Rata-rata membagi total ke seluruh anggota. Tentukan ukuran yang ditanya.',
      'Data 1, 3, 8, 12 memiliki median (3+8)/2, bukan jumlah data dibagi empat.',
      ['Berapa median data 3, 9, 2, 15, 7?', '7', '9', '7,2', 'Urutan 2, 3, 7, 9, 15. Nilai ketiga menjadi median.']],
    ['sisa', 'Bilangan bulat: buat beberapa kelipatan', 'Untuk mencari sisa, dekati bilangan dengan kelipatan terbesar yang tidak melebihinya. Ulangi seperlunya untuk melihat pola.',
      'Saat membagi 43 dengan 7, miliki 42 sebagai kelipatan terdekat ke bawah, sehingga sisanya satu.',
      ['Berapa sisa pembagian 67 oleh 8?', '3', '4', '5', 'Kelipatan terbesar 64 dan selisihnya tiga.']]
  ],
  'tiu-logika-bersyarat-v38': [
    ['valid', 'Validasi bentuk inferensi', 'Jika P maka Q. Dari P kamu boleh menyimpulkan Q. Dari Q kamu belum bisa memastikan P.',
      'Jika kendaraan bus, maka kendaraan roda empat atau lebih dalam model soal. Kendaraan roda empat belum pasti bus.',
      ['Jika akun admin maka bisa mengubah izin. Seseorang bisa mengubah izin. Apa yang pasti mengenai status admin?', 'Belum bisa dipastikan', 'Pasti admin', 'Pasti bukan admin', 'Ada kemungkinan hak itu dimiliki melalui peran lain. Q tidak menjamin P.']],
    ['negasi', 'Ingkaran: buat satu kejadian pembantah', 'Ingkaran “semua” adalah adanya minimal satu yang tidak. Ingkaran “P dan Q” terpenuhi saat setidaknya satu unsur gagal.',
      'Satu lampu yang mati cukup membantah “semua lampu menyala”.',
      ['Apa ingkaran “Semua dokumen sudah diberi nomor”?', 'Setidaknya satu dokumen belum diberi nomor', 'Semua dokumen belum diberi nomor', 'Ada dokumen yang sudah diberi nomor', 'Satu pengecualian membatalkan klaim semua. Tidak perlu menyatakan semuanya gagal.']],
    ['implikasi', 'Kapan implikasi gagal?', 'Cari kondisi ketika syarat benar tetapi akibat salah. Itulah satu keadaan yang menyangkal P → Q.',
      'Aturan “jika berkas lengkap maka diproses” dibantah satu berkas lengkap yang tidak diproses.',
      ['Apa contoh pembantah “jika hujan maka lapangan basah”?', 'Hujan dan lapangan tidak basah', 'Tidak hujan dan lapangan basah', 'Hujan dan lapangan basah', 'Syarat hujan terjadi, tetapi akibat yang dijanjikan tidak terjadi.']]
  ],
  'tiu-tren-terbaru-2026': [
    ['kuantor', 'Rangkai beberapa premis tanpa menebak irisan', 'Ubah semua hubungan menjadi himpunan atau panah. Ikuti hanya hubungan yang ditopang masing-masing premis.',
      'Semua X termasuk Y, semua Y termasuk Z. Jika ada anggota X, anggota itu juga Z.',
      ['Semua A adalah B, semua B adalah C, dan D tidak beririsan dengan C. Apa pasti?', 'A tidak beririsan dengan D', 'Sebagian A pasti D', 'Semua C adalah A', 'A berada di C. Karena C tidak beririsan dengan D, A pun tidak beririsan dengan D.']],
    ['pilihan', 'P vs Q: cari titik perubahan', 'Pilih nilai yang diizinkan di sisi berbeda dari titik perubahan. Untuk klaim selalu, gunakan selisih dan tanda.',
      'Selisih P−Q = x−1 berubah tanda saat x melewati satu.',
      ['Untuk x ≥ 3, bandingkan P = x + 2 dan Q = 5.', 'P kadang sama, kadang lebih besar', 'P selalu lebih besar', 'P selalu sama', 'Pada x = 3 keduanya sama. Untuk x > 3, P lebih besar.']],
    ['matriks', 'Matriks figural: uji penggabungan tiap elemen', 'Baca baris lengkap. Coba aturan gabung, irisan, atau hapus ganda. Gunakan aturan yang sama di setiap baris.',
      'Jika baris menerapkan hapus ganda, {○,△} digabung {△,□} menyisakan {○,□}.',
      ['Aturannya hapus simbol yang muncul pada kedua sel. Gabungkan {●,□,△} dan {□,△,★}.', '{●,★}', '{□,△}', '{●,□,△,★}', '□ dan △ muncul dua kali lalu dihapus. Tersisa ● dan ★.']]
  ],
  'tiu-bedah-hots-ebook': [
    ['presisi', 'Pilih relasi yang tepat tingkatnya', 'Periksa apakah opsi menyebut alat, satuan, hasil, atau objek. Jembatan yang terlalu umum bisa cocok untuk beberapa opsi.',
      'Timbangan mengukur massa. Kilogram satuannya. Kata “berhubungan dengan” tidak cukup membedakan.',
      ['Higrometer : kelembapan = amperemeter : …', 'Kuat arus', 'Ampere', 'Tegangan', 'Kuat arus adalah besaran yang diukur. Ampere adalah satuannya.']],
    ['grafik', 'Baca penyebut sebelum membandingkan angka', 'Untuk margin per unit atau rata-rata tertimbang, hitung total dan jumlah unit. Bandingkan besaran sejenis.',
      'Laba 100 dari lima unit setara 20 per unit. Laba 150 dari sepuluh unit setara 15 per unit.',
      ['A memberi laba 120 dari 8 unit dan B laba 144 dari 12 unit. Mana laba per unit lebih tinggi?', 'A', 'B', 'Sama', 'A memberi 15 per unit, B 12 per unit meski labanya total lebih besar.']],
    ['tim', 'Lacak rantai alasan pada larangan', 'Tuliskan syarat perlu dengan panah. Jika anggota di ujung rantai dilarang, tarik larangan ke belakang.',
      'P → Q dan Q → R. Jika R tidak boleh, Q dan P juga tidak boleh.',
      ['Jika N dipilih maka O dipilih. Jika O dipilih maka P dipilih. P dilarang. Siapa pasti gugur selain P?', 'N dan O', 'Hanya N', 'Tidak ada', 'P yang dilarang membuat O tidak mungkin, lalu N ikut tidak mungkin.']]
  ],
  'tiu-penalaran-induktif': [
    ['sampel', 'Tentukan populasi sebelum menyimpulkan', 'Pertanyaan penelitian dapat lebih luas daripada sampel. Simpulan yang kuat menyebut jangkauan data atau menguji perwakilannya.',
      'Survei satu kelas menggambarkan kelas itu. Untuk menyimpulkan seluruh sekolah, dibutuhkan sampel yang lebih representatif.',
      ['Survei sukarela dari satu kantor menunjukkan mayoritas responden senang bekerja pagi. Simpulan terkuat?', 'Mayoritas responden kantor tersebut memilih pagi', 'Mayoritas semua pekerja nasional pasti memilih pagi', 'Semua pekerja kantor itu memilih pagi', 'Data mencakup responden yang berpartisipasi. Tidak mencakup semua pekerja.']],
    ['sebab', 'Uji penjelasan alternatif', 'Jika A hadir bersama B, cari faktor ketiga atau urutan waktu yang menjelaskannya. Hubungan saja belum menetapkan sebab.',
      'Payung lebih banyak terlihat ketika jalan basah. Hujan bisa menjelaskan keduanya.',
      ['Setelah lampu jalan diganti, jumlah kecelakaan turun. Data mana paling membantu menguji dugaan sebab?', 'Data jalur pembanding dan perubahan volume lalu lintas pada periode yang sama', 'Warna cat tiang lampu', 'Nama toko yang dekat lampu', 'Pembanding dan trafik menguji apakah efek mungkin berasal dari faktor lain.']],
    ['analogi', 'Analogi induktif: cari mekanisme yang sama', 'Bandingkan cara kerja yang menghasilkan dampak. Kemiripan tampilan belum cukup untuk menarik kesimpulan.',
      'Dua proses sama-sama macet karena hanya satu pemeriksa. Mekanisme leher botol lebih penting daripada jenis berkasnya.',
      ['Sebuah loket lambat karena hanya satu orang dapat menyetujui. Kasus analog paling kuat?', 'Proses digital macet karena semua persetujuan tetap menunggu satu penanggung jawab', 'Kantor lain mengecat ruangannya dengan warna yang sama', 'Toko memakai ukuran ruangan yang sama', 'Kedua proses memiliki kendala kapasitas pada satu titik persetujuan.']]
  ],
  'tiu-ultra-hots-v60': [
    ['ketat', 'Dahulukan batas yang paling sempit', 'Pada banyak syarat, isi posisi yang punya kandidat paling sedikit. Cek aturan yang bersinggungan sebelum membuat alternatif.',
      'Blok tiga orang hanya muat di dua tempat. Uji dua tempat itu sebelum menebak posisi anggota lain.',
      ['Pada enam slot, D–E–F berurutan dan F harus di slot 5. D di mana?', 'Slot 3', 'Slot 4', 'Slot 2', 'F menutup blok, jadi E tepat sebelumnya di slot 4 dan D di slot 3.']],
    ['multi', 'Jeda dan perubahan laju: bagi tahap', 'Hitung pekerjaan yang selesai pada tahap awal. Gunakan laju baru hanya pada bagian tersisa.',
      'Sepuluh unit dikerjakan dua jam pertama. Sesudah itu laju empat unit/jam hanya dikenakan pada sisanya.',
      ['Tugas 24 unit. Dua jam pertama bekerja dengan laju 5 unit/jam. Setelahnya laju 7 unit/jam. Berapa waktu total?', '4 jam', '2 jam', '5 jam', 'Tahap awal 10 unit. Sisa 14 unit perlu dua jam di laju tujuh. Total empat jam.']],
    ['domain', 'Uji domain sebelum memindahkan tanda', 'Untuk pecahan dan pangkat, periksa tanda serta nilai yang dilarang. Jangan mengalikan pertidaksamaan dengan bilangan bertanda belum diketahui.',
      'Mengalikan kedua sisi dengan bilangan negatif membalik tanda. Dengan bilangan positif, tanda tetap.',
      ['Jika x < 0 dan x < −1, apa hasil setelah kedua sisi dikali −2?', '−2x > 2', '−2x < 2', '−2x < −2', 'Perkalian dengan negatif membalik tanda. Hasil ruas kanan adalah dua.']]
  ],
  'tiu-ultra-v66': [
    ['melingkar', 'Jangkar satu kursi di meja bundar', 'Jika hanya posisi relatif yang penting, pakai satu orang sebagai jangkar. Uji kiri, kanan, dan posisi berlawanan relatif terhadapnya.',
      'Pada meja enam kursi, orang yang berlawanan berjarak tiga perpindahan dari jangkar.',
      ['Delapan kursi melingkar diberi nomor 1–8. Siapa yang berseberangan dengan kursi 7?', 'Kursi 3', 'Kursi 2', 'Kursi 4', 'Separuh lingkaran delapan kursi adalah empat lompatan. Dari 7 maju empat melewati 8, 1, 2, 3.']],
    ['ingkar', 'Ingkaran majemuk: cari keadaan yang menggagalkan', 'Untuk menyangkal keduanya benar, cukup satu gagal. Untuk menyangkal minimal satu benar, keduanya harus gagal.',
      '“Email atau pesan masuk” salah hanya ketika keduanya tidak masuk.',
      ['Ingkaran “server A aktif atau server B aktif” dengan atau inklusif?', 'Server A tidak aktif dan server B tidak aktif', 'Server A tidak aktif atau server B tidak aktif', 'Salah satu server pasti aktif', 'P ∨ Q salah hanya saat P dan Q keduanya salah.']],
    ['kubus', 'Lipat muka dan lacak arah penanda', 'Setelah tahu muka mana yang bersisian, lacak arah panah terhadap tepi yang sama. Dua pilihan bisa sama sisinya dan berbeda orientasi.',
      'Pada gambar cermin, arah timur berubah ke barat, sedangkan atas tetap. Itu membantu membedakan rotasi dari refleksi.',
      ['Gambar muka kubus berpanah ↑ diputar 90° searah jarum jam pada bidang mukanya. Penanda mengarah ke mana?', '→', '←', '↓', 'Seperempat putaran searah jarum jam menggeser atas ke kanan.']]
  ]
});
