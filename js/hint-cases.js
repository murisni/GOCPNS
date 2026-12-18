/* Worked examples for skills that need a narrower match than the topic label. */
(function () {
  const examples = {};
  const ids = {};
  const matchers = [];
  const define = (key, rule, example, solution, formula = '') => {
    examples[key] = { kind: key, rule, example, steps: [solution], formula };
  };
  const assign = (key, idList) => {
    for (const id of idList.split(/\s+/).filter(Boolean)) ids[id] = key;
  };
  const bankIds = (prefix, suffixes) => suffixes.split(' ').map(suffix => prefix + suffix).join(' ');

  define('scale-map', 'Kalikan jarak pada peta dengan penyebut skala. Ubah satuan setelah mendapatkan jarak sebenarnya.',
    'Pada peta berskala 1 : 750.000, jarak dua pos 4 cm. Berapa kilometer jarak sebenarnya?',
    '4 × 750.000 = 3.000.000 cm. Ada 100.000 cm per km, sehingga jaraknya 30 km.');
  define('square-five', 'Untuk bilangan dua digit yang berakhir 5, kalikan digit puluhan dengan bilangan berikutnya. Letakkan 25 di akhir.',
    'Hitung 65² tanpa kalkulator.', '6 × 7 = 42, sehingga 65² = 4.225.');
  define('fraction-recover', 'Pulihkan bilangan utuh dari pecahannya. Gunakan bilangan utuh untuk menghitung pecahan yang diminta.',
    'Jika 2/7 dari persediaan adalah 18 kotak, berapa 5/9 dari persediaan tersebut?',
    'Persediaan utuh 18 ÷ (2/7) = 63. Maka 5/9 × 63 = 35 kotak.');
  define('alternating-work', 'Hitung hasil satu putaran dari dua giliran. Pada putaran terakhir, periksa giliran yang tepat ketika target tercapai.',
    'A selesai sendiri dalam 6 jam dan B dalam 3 jam. Mereka bergantian tiap jam mulai dari A. Pada jam berapa pekerjaan selesai?',
    'Satu putaran menghasilkan 1/6 + 1/3 = 1/2. Setelah tiga jam hasilnya 2/3, lalu B menuntaskan sisanya pada jam keempat.');
  define('count-multiples', 'Cari pengali bulat pertama dan terakhir dalam rentang. Hitung keduanya sebagai bagian dari banyaknya pengali.',
    'Berapa kelipatan 6 antara 19 dan 63, termasuk batas jika memenuhi?',
    '6 × 4 = 24 adalah yang pertama dan 6 × 10 = 60 yang terakhir. Ada 10 − 4 + 1 = 7 kelipatan.');
  define('count-integers', 'Isolasi x pada kedua batas. Perhatikan bahwa batas ketat tidak ikut dihitung.',
    'Berapa x bulat yang memenuhi 1 < 3x − 2 ≤ 19?',
    'Tambah 2 dan bagi 3 pada ketiga ruas. Hasilnya 1 < x ≤ 7, sehingga x = 2 sampai 7 dan ada 6 bilangan.');
  define('machine-output', 'Hitung keluaran per mesin per jam. Kalikan dengan jumlah mesin baru untuk menentukan lama yang diperlukan.',
    'Empat mesin menghasilkan 192 kotak dalam tiga jam. Berapa lama enam mesin identik menghasilkan 480 kotak?',
    '192 ÷ (4 × 3) = 16 kotak per mesin per jam. Enam mesin menghasilkan 96 per jam, sehingga perlu 480 ÷ 96 = 5 jam.');
  define('set-only', 'Hitung anggota yang ada di dalam gabungan. Untuk mencari anggota yang hanya di B, keluarkan semua anggota A dari gabungan.',
    'Dari 40 warga, 22 ikut kelas A, 17 ikut kelas B, dan 8 tidak ikut kedua kelas. Berapa yang hanya ikut B?',
    'Gabungan berisi 40 − 8 = 32 warga. Hanya B = 32 − 22 = 10. Irisannya 17 − 10 = 7.');
  define('set-intersection', 'Jumlahkan ukuran kedua kelompok. Kurangi ukuran gabungan untuk menghilangkan penghitungan ganda pada irisan.',
    'Dari 45 pegawai, 24 memakai A dan 20 memakai B. Sebanyak 9 tidak memakai keduanya. Berapa yang memakai keduanya?',
    'Gabungan berisi 45 − 9 = 36. Irisan berisi 24 + 20 − 36 = 8.');
  define('set-relation', 'Gunakan satu variabel bagi irisan dan nyatakan jumlah di luar kedua himpunan sebagai fungsi variabel itu.',
    'Dari 36 peserta, 24 ikut A dan 18 ikut B. Jumlah yang tidak ikut keduanya sama dengan setengah dari irisan. Berapa yang ikut keduanya?',
    'Jika irisan x, total 24 + 18 − x + x/2 = 36. Maka x/2 = 6 sehingga irisan 12 orang.');
  define('choose-groups', 'Hitung kombinasi di tiap kelompok. Kalikan pilihan antar kelompok yang independen.',
    'Komite harus berisi dua guru dari empat calon dan seorang staf dari tiga calon. Berapa susunan tanpa membedakan urutan?',
    'Memilih dua guru memberi 4 × 3 ÷ 2 = 6 pilihan. Kalikan dengan tiga pilihan staf, hasilnya 18 komite.');
  define('analogy-unit', 'Jelaskan relasi pasangan awal sebagai kalimat yang bisa dipakai pada pasangan kedua.',
    'Pascal : tekanan = meter : …?', 'Pascal mengukur tekanan, meter mengukur panjang. Pasangan kedua berakhir dengan panjang.');
  define('analogy-cycle', 'Cari jenis relasi dan arah tiap tahap. Pertahankan urutan saat memilih padanan.',
    'Benih : kecambah : tanaman dewasa. Mana yang sepadan, anak ayam : ayam muda : ayam dewasa atau ayam dewasa : telur : kandang?',
    'Pilih yang pertama karena semua unsur adalah tahap pertumbuhan satu individu dari awal ke lanjut.');
  define('analogy-class', 'Cari satu kategori yang mencakup seluruh kata. Tolak kelompok yang hanya berbagi satu ciri kebetulan.',
    'Biola : gitar : harpa setara dengan panci : wajan : ketel atau kompor : api : dapur?',
    'Ketiganya alat musik. Padanan pertama berisi tiga alat masak. Padanan kedua mencampur alat, fenomena dan tempat.');
  define('analogy-members', 'Bedakan kumpulan dengan anggotanya. Periksa urutan kumpulan → anggota.',
    'Orkestra : pemain musik = tim : …?', 'Orkestra terdiri dari pemain musik. Tim terdiri dari pemain atau anggota tim.');
  define('analogy-cause', 'Tentukan mana pemicu dan mana reaksi. Pertahankan arah pemicu → reaksi.',
    'Mengagetkan : tersentak = menyedihkan : …?', 'Sesuatu yang mengagetkan dapat membuat orang tersentak. Sesuatu yang menyedihkan dapat membuat orang menangis.');
  define('analogy-author', 'Bedakan penemu atau pencipta dari pengguna dan hasil ciptaan. Pertahankan urutannya.',
    'Baterai volta : Alessandro Volta = telepon yang dipatenkan di AS pada 1876 : …?',
    'Pasangan menautkan karya ke tokohnya. Untuk paten yang dimaksud, tokohnya Alexander Graham Bell.');
  define('analogy-preface', 'Cari fungsi bagian yang disebut terhadap dokumen yang memuatnya.',
    'Laporan : ringkasan eksekutif = pertunjukan : …?', 'Bagian awal memberi gambaran bagi pembaca. Prolog memperkenalkan konteks bagi penonton sebelum cerita utama.');
  define('related-distances', 'Potret relasi pada garis atau tulis dalam satu variabel. Pada soal jarak, cek juga batas maksimum dari rute lewat kota antara.',
    'Jarak A–B 10 km, B–C 4 km dan A–D 20 km. Tanpa mengetahui arah, bisakah A–C lebih jauh dari A–D?',
    'Melalui B, rute A–C panjangnya 14 km. Jarak langsung A–C paling banyak 14 km, sehingga A–D lebih jauh.');
  define('household-count', 'Samakan orang yang sedang dihitung. Pisahkan anggota bawaan tiap orang tua dari anak-anak mereka bersama.',
    'Sebelum menikah, salah satu orang tua memiliki dua anak dan yang lain satu anak. Mereka kemudian memiliki tiga anak bersama. Berapa saudara sekandung bagi salah seorang anak bersama?',
    'Ada tiga anak dari kedua orang tua tersebut. Keluarkan anak yang menjadi acuan, sehingga tersisa dua saudara sekandung.');
  define('sum-ratio', 'Representasikan jumlah terkecil sebagai satu bagian. Bagi total dengan jumlah bagian.',
    'Ada 96 buku. Buku referensi tiga kali jumlah novel. Berapa buku referensi?',
    'Novel 1 bagian dan referensi 3 bagian. Satu bagian 96 ÷ 4 = 24. Referensi 3 × 24 = 72 buku.');
  define('sum-diff', 'Kurangi total dengan selisih untuk memperoleh dua kali nilai yang lebih kecil.',
    'Dua bilangan berjumlah 86 dan berselisih 14. Berapa bilangan yang lebih kecil?', 'Bilangan kecil = (86 − 14) ÷ 2 = 36. Bilangan besar 50.');
  define('simple-interest-base', 'Ubah lama simpan ke tahun. Bagi bunga yang diterima dengan laju bunga dikali durasi.',
    'Bunga tunggal 8% per tahun selama 9 bulan menghasilkan bunga Rp180.000. Berapa pokoknya?',
    '9 bulan = 3/4 tahun. Bunga setara 0,08 × 3/4 = 0,06 dari pokok, sehingga pokoknya Rp180.000 ÷ 0,06 = Rp3.000.000.');
  define('common-name', 'Buat daftar tiap kelompok lalu ambil hanya nama yang muncul di kedua daftar.',
    'Ani dan Sari ikut desain. Sari dan Toni ikut verifikasi. Siapa ikut keduanya?', 'Hanya Sari muncul di kedua daftar.');
  define('no-converse', 'Baca arah implikasi. Fakta terpisah belum menentukan apakah syarat atau akibat tertentu terpenuhi.',
    'Setiap pembeli tiket terusan mendapat pin. Bima mendapat gantungan kunci. Apakah Bima pasti tidak mendapat pin?',
    'Belum tentu. Informasi tentang gantungan kunci tidak menetapkan apakah Bima membeli tiket terusan atau mendapat pin.');
  define('individual-fact', 'Pisahkan fakta tentang satu anggota dari klaim yang mencakup semua anggota kelompok.',
    'Satu peserta kelas A membawa tablet. Apakah pasti semua peserta kelas A membawa tablet?',
    'Premis hanya menyebut satu anggota. Kesimpulan aman adalah ada peserta kelas A yang membawa tablet.');
  define('fast-pass', 'Utamakan soal yang pola dan langkah awalnya bisa dikenali segera. Tetapkan kapan beralih.',
    'Di sebuah latihan tersedia deret dengan selisih teratur, rasio sederhana, dan tabel panjang dengan tiga kondisi. Apa urutan putaran awal?',
    'Selesaikan pola yang langsung terlihat dan rasio yang singkat. Tandai tabel panjang untuk putaran berikutnya. Uji urutan ini dari hasil dan waktumu.');
  define('train-then-mix', 'Uji kesalahan per pola sebelum mencampur banyak pola pada simulasi.',
    'Peserta sering membalik penyebut persen. Bagaimana memanfaatkan empat sesi latihan?',
    'Latih persen dengan contoh baru sampai penyebut dipilih dengan benar. Catat ciri yang membedakan jenis soal. Lalu campurkan persen dengan topik lain pada latihan waktu.');
  define('score-floor', 'Hitung selisih skor tiap komponen terhadap ambangnya. Pastikan perubahan memenuhi semua ambang secara terpisah.',
    'Simulasi menetapkan batas A 40 dan B 60. Skor sementara 35 dan 56. Satu koreksi A menambah 5. Berapa tambahan B yang masih dibutuhkan?',
    'A mencapai 40. B tetap kurang 4 poin hingga mencapai 60. Kelebihan pada satu subtes tidak menutup kekurangan subtes lain.');
  define('sentence-agents', 'Tulis siapa pelaku tiap tindakan dan apa objeknya. Ganti kata ganti yang memiliki dua kemungkinan rujukan.',
    'Rapikan “Setelah diperiksa oleh Arin, Wira memindahkannya ke map dan dia memberi catatan.” Arin memeriksa surat dan memberi catatan. Wira menyimpan suratnya.',
    'Tulis “Arin memeriksa surat dan menambahkan catatan. Wira kemudian menyimpan surat itu ke map.”');
  define('order-block', 'Tempatkan slot tetap dan perlakukan pasangan bersebelahan sebagai satu blok. Coba tempatkan pasangan yang memiliki celah sebelum mengisi slot bebas.',
    'Lima laporan K, L, M, N, P disusun. M di slot kedua. L tepat setelah K. P tepat dua slot setelah N. Siapa di slot keempat?',
    'Blok K–L bisa di 3–4 atau 4–5. Penempatan 3–4 menyisakan slot 1 dan 5 bagi N dan P, dengan selisih empat. Penempatan 4–5 menyisakan slot 1 dan 3. Jadi K di slot keempat.');
  const defineFigural = (key, rule, prompt, solution, rows) => {
    define(key, rule, prompt, solution);
    examples[key].figure = window.TiuFigural.panelDiagram(rows);
  };
  defineFigural('symbols-parallel', 'Catat arah dan atribut lain sebagai deret terpisah. Uji putaran dan perubahan isi dari perpindahan yang sama.',
    'Panel mana yang melengkapi deret?',
    'Bentuk bertukar posisi, isian masing-masing bentuk dibalik, dan panah berputar 90° searah jarum jam. Panel kelima sama dengan panel pertama.',
    [['solid-square circle up', 'solid-circle square right', 'solid-square circle down', 'solid-circle square left', '']]);
  defineFigural('two-arrows', 'Hitung sudut putar tiap panah secara terpisah, termasuk arah putarannya.',
    'Lengkapi deret dua panah.',
    'Panah pertama berputar 45° searah jarum jam sehingga mengarah ke kiri. Panah kedua berputar 90° berlawanan arah jarum jam sehingga mengarah ke atas.',
    [['right up', 'down-right left', 'down down', 'down-left right', '']]);
  defineFigural('matrix-two-transforms', 'Temukan aturan 1→2 dan 2→3 secara terpisah. Uji keduanya pada baris lengkap.',
    'Isi panel kosong.',
    'Langkah 1→2 memutar panah 90° searah jarum jam dan membalik isi. Langkah 2→3 memutar 180° dan mempertahankan isi. Hasilnya panah ke kanan dan lingkaran penuh.',
    [['up solid-circle', 'right circle', 'left circle'], ['down circle', 'left solid-circle', '']]);

  assign('scale-map', 'SKD-TIU-0171');
  assign('square-five', bankIds('SKD-TIU-', 'N0047 N0048 N0049 N0119'));
  assign('fraction-recover', 'SKD-TIU-N0057');
  assign('alternating-work', bankIds('SKD-TIU-', 'X0119 X0120'));
  assign('count-multiples', bankIds('SKD-TIU-X', '3861 3862 3863 3864'));
  assign('count-integers', bankIds('SKD-TIU-X', '3865 3866 3867 3868'));
  assign('machine-output', 'SKD-TIU-X8074');
  assign('set-only', bankIds('SKD-TIU-', 'X8082 H7815 EB-94'));
  assign('set-relation', 'SKD-TIU-H7816');
  assign('set-intersection', bankIds('SKD-TIU-EB-', '188 426'));
  assign('unit', 'SKD-TIU-EB-162');
  assign('unity', 'SKD-TIU-EB-109');
  assign('policy', 'SKB-PRAKOM-X7403');
  assign('service-incident', 'SKB-PRAKOM-X7404');
  assign('score-floor', 'akurat-skd-2026-2026-12-buku-2-contoh akurat-skd-2026-2026-12-penalaran-2-latihan');
  assign('fast-pass', 'EBOOK-POLA-EBOOK-SKD-2026-1-QZ');
  assign('choose-groups', 'SKD-TIU-X8083');
  assign('analogy-unit', 'SKD-TIU-EB-65');
  assign('analogy-cause', bankIds('SKD-TIU-EB-', '66 123'));
  assign('analogy-cycle', 'SKD-TIU-EB-67');
  assign('analogy-class', 'SKD-TIU-EB-68');
  assign('related-distances', 'SKD-TIU-EB-83');
  assign('household-count', 'SKD-TIU-EB-84');
  assign('sum-ratio', 'SKD-TIU-EB-87');
  assign('sum-diff', 'SKD-TIU-EB-95');
  assign('analogy-members', 'SKD-TIU-EB-122');
  assign('analogy-author', 'SKD-TIU-EB-124');
  assign('analogy-preface', 'SKD-TIU-EB-125');
  assign('simple-interest-base', 'SKD-TIU-EB-189');
  assign('common-name', 'SKD-TIU-EB-397');
  assign('no-converse', 'SKD-TIU-EB-412');
  assign('individual-fact', 'SKD-TIU-EB-413');
  assign('fast-pass', 'LQ-TIUSTR-2-2 LQ-RNC58-2-3');
  assign('train-then-mix', 'LQ-TIUSTR-5-1 LQ-RNC58-1-1 LQ-RNC58-1-3 LQ-RNC58-TIP-2');
  assign('score-floor', 'MATERI-akurat-skd-2026-2026-12-penalaran-1');
  assign('sentence-agents', 'MATERI-akurat-2026-twk-bahasa-2026-12-penalaran-3');
  assign('order-block', 'MATERI-akurat-2026-tiu-verbal-2026-12-penalaran-4');
  assign('symbols-parallel', 'MATERI-akurat-2026-tiu-figural-2026-12-penalaran-1');
  assign('two-arrows', 'MATERI-akurat-2026-tiu-figural-2026-12-penalaran-2');
  assign('matrix-two-transforms', 'MATERI-akurat-2026-tiu-figural-2026-12-penalaran-5');

  define('queue-two-stages', 'Buat dua kolom waktu selesai. Setiap tahap baru mulai saat petugas bebas dan berkas siap.',
    'Berkas A dan B tiba pukul 09.00 dan 09.05. Tahap 1 perlu 8 menit dan tahap 2 perlu 10 menit per berkas. Berapa berkas tuntas pukul 09.22?',
    'Tahap 1 selesai 09.08 dan 09.16. Tahap 2 selesai 09.18 untuk A. Untuk B, tahap 2 baru mulai 09.18 dan selesai 09.28. Jadi satu berkas.');
  define('three-teams', 'Hitung alokasi awal dengan satu variabel. Terapkan perpindahan berkas setelah alokasi diketahui.',
    '100 berkas dibagi pada A, B, dan C. A mendapat 12 lebih banyak dari B, C dua kali B. C lalu menyerahkan 6 berkas ke A. Berapa sisa C?',
    'B = (100 − 12) ÷ 4 = 22. Jatah C semula 44, sehingga sisa C 38.');
  define('exactly-one-tag', 'Kurangi kedua irisan pada setiap kelompok dan tambahkan irisan tiga kelompok sekali. Jumlahkan tiga bagian eksklusif.',
    'Ada 20 anggota A, 18 anggota B, dan 15 anggota C. AB 8, AC 6, dan BC 5, masing-masing termasuk 3 anggota ABC. Berapa yang punya tepat satu tanda?',
    'A saja 20 − 8 − 6 + 3 = 9. B saja 18 − 8 − 5 + 3 = 8. C saja 15 − 6 − 5 + 3 = 7. Total 24.');
  defineFigural('two-step-cycle', 'Bandingkan perpindahan ke-1 dengan ke-3, lalu ke-2 dengan ke-4. Lacak arah dan isi secara terpisah.',
    'Pada perpindahan ganjil, putar 90° searah jarum jam dan tukar jumlah titik antara satu dan dua. Pada perpindahan genap, putar 180° dan pertahankan jumlah titik.',
    'Perpindahan dari panel kelima ke keenam memakai aturan ganjil. Hasilnya panah ke kiri dengan dua titik.',
    [['up point', 'right point point', 'left point point', 'up point', 'down point', '']]);
  define('target-rework', 'Hitung target berdasarkan jumlah terbaru, kurangi hasil sah yang sudah selesai, lalu gunakan laju awal.',
    'Tim menyelesaikan 48 berkas dalam 3 jam, tetapi 8 dikembalikan. Setelah kedatangan baru, total 80. Berapa menit untuk mencapai 70%?',
    'Target 56, hasil sah 40, jadi perlu 16 berkas. Laju awal 16 per jam, sehingga perlu 60 menit.');
  define('row-filters', 'Periksa setiap syarat pada kolomnya. Sebuah baris lolos hanya jika semua syarat terpenuhi.',
    'Pilih baris dengan kode KD-02, nilai minimal 15 dan status Final. (1) KD-02, 15, Final. (2) KD-20, 21, Final. (3) KD-02, 17, Draf.',
    'Baris 1 memenuhi ketiganya. Baris 2 berbeda kode dan baris 3 berbeda status.');
  define('duplicate-row', 'Cari dua baris dengan seluruh kolom cocok. Kode yang sama saja belum cukup.',
    'Data (1) N17 | 20/04 | Rp82.000, (2) N17 | 21/04 | Rp82.000, (3) N17 | 20/04 | Rp82.000. Baris mana yang identik?',
    'Bandingkan tanggal setelah mencocokkan kode dan nilai. Baris 1 dan 3 cocok di ketiga kolom.');
  define('compare-dates', 'Pecah tanggal menjadi hari dan bulan sesuai format; bandingkan kedua bagian pada baris yang sama.',
    'Pada format DD/MM, register menyimpan (1) 06/09 dan (2) 09/06. Dokumen aslinya berturut-turut 06/09 dan 06/09. Di baris mana ada perbedaan?',
    'Baris 1 sama. Baris 2 berbeda pada hari dan bulan. Waspadai tanggal yang terlihat serupa saat komponennya tertukar.');
  define('evidence-pair', 'Uji tiap pernyataan secara mandiri. Bedakan sesuai, bertentangan, dan belum diketahui dari catatan.',
    'Mira mengirim formulir hari Kamis. Catatan berhenti saat pengiriman. Nilai (1) pengiriman terjadi Kamis dan (2) penerima membukanya hari Kamis.',
    'Pernyataan (1) didukung. Pernyataan (2) belum diketahui. Pengiriman tidak memberi informasi kapan berkas dibuka.');
  define('transposed-code', 'Sejajarkan dua kode. Pastikan perbedaannya tepat dua posisi dan digitnya saling bertukar.',
    'Bandingkan A 590263 dengan 590623, serta B 590263 dengan 590283. Mana yang menunjukkan pertukaran dua digit?',
    'Pada A, digit 2 dan 6 saling bertukar. Pada B, satu digit diganti 8. Hanya A merupakan pertukaran.');
  define('order-dates', 'Urutkan tanggal pada garis waktu. Cocokkan urutan tercatat dengan urutan proses yang diberikan dalam soal.',
    'Aturan latihan menyatakan serah terima menyusul penerbitan surat tugas. Surat tugas 13 Mei dan serah terima 11 Mei. Temukan anomali.',
    'Serah terima tercatat dua hari sebelum surat tugas. Tanggal itu terbalik terhadap urutan yang disyaratkan.');
  define('duplicate-account', 'Cari nomor rekening yang identik pada nama penerima berbeda. Verifikasi ke dokumen sumber sebelum menyimpulkan.',
    'Penyedia R dan S tercatat dengan nomor 965802, sedangkan T dengan 965820. Baris mana yang perlu dibandingkan ke dokumen asli?',
    'R dan S berbagi nomor persis. T berbeda karena dua digit akhirnya tertukar. Kesamaan itu adalah temuan untuk diverifikasi.');
  define('compare-fields', 'Cocokkan nilai setiap kolom dengan acuan dan catat posisi perbedaan.',
    'Acuan U08 | 7642 | Rp124.500 | SAH. Data U08 | 7462 | Rp124.500 | SAH. Apa perbedaannya?',
    'Kode unit, rupiah dan status cocok. Digit tengah pada ID petugas tertukar.');
  define('find-reconcile-diff', 'Kelompokkan digit dari belakang dan kurangi nilai yang lebih kecil dari yang lebih besar.',
    'Buku kas Rp7.342.150 dan rekening koran Rp7.390.900 untuk transaksi sama. Berapa selisih nominal?',
    'Rp7.390.900 − Rp7.342.150 = Rp48.750. Cocokkan angka ke dokumen sumber sebelum membuat koreksi.');
  assign('transposed-code', 'SKB-AUD-PSI7211');
  assign('order-dates', 'SKB-AUD-PSI7213');
  assign('duplicate-account', 'SKB-AUD-PSI7215');
  assign('compare-fields', 'SKB-AUD-PSI7216 SKB-AUD-PSI7217');
  assign('find-reconcile-diff', 'SKB-AUD-PSI7220');
  assign('inclusion-exclusion', 'EBOOK-POLA-EBOOK-SKD-2026-1-EX');
  assign('performance-cascade', 'SKB-AUD-V6256');
  assign('critical-deviation', 'SKB-AUD-V6272');
  assign('compare-fields', 'SKB-AUD-V6278');
  assign('priority', 'SKB-AUD-V6264 SKB-AUD-V6280');
  const auditorFamilies = {
    R01: 'queue-two-stages', R02: 'queue-two-stages', R05: 'three-teams', R06: 'three-teams',
    R07: 'exactly-one-tag', R08: 'exactly-one-tag', R10: 'two-step-cycle', R11: 'target-rework', R12: 'target-rework',
    T07: 'row-filters', T08: 'row-filters', T09: 'duplicate-row', T10: 'duplicate-row', T11: 'compare-dates', T12: 'compare-dates'
  };

  // External cases can be registered without modifying the question bank.
  window.CPNSHintCases = {
    define, assign, bankIds,
    addMatchers(group, rules) {
      matchers.push({ group, rules });
    },
    forQuestion(q) {
      const family = q.id?.match(/^PSI-BPKP26-[1-4]([KRT]\d\d)$/)?.[1];
      const group = [q.examType, q.category, q.id].filter(Boolean).join(' ');
      const matching = matchers.find(entry => entry.group.test(group));
      const key = ids[q.id] || (family?.startsWith('K') ? 'evidence-pair' : auditorFamilies[family]) ||
        matching?.rules.find(([pattern]) => pattern.test(q.q || ''))?.[1];
      return key ? (examples[key] ? { ...examples[key] } : window.CPNSHintPatterns?.forKind(key)) : null;
    }
  };
})();
