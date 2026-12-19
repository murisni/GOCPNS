/* Pengenalan pola untuk contoh latihan. Jangan memakai opsi atau kunci sebagai data hitung. */
(() => {
  const from = kind => window.CPNSHintPatterns.forKind(kind);
  const guide = (rule, example, ...steps) => ({ rule, example, steps });
  // Kalimat uji membuat kata lepas bisa dicoba dalam konteks tanpa menyebut opsi.
  const usage = {
    298: 'Pengumuman lomba dipasang pada plakat di pintu masuk.',
    299: 'Kebijakan progresif itu membawa pembaruan bagi warga.',
    474: 'Mereka berharap persahabatan itu abadi sepanjang masa.',
    475: 'Setelah masa uji, aturan ini ditetapkan secara permanen.',
    476: 'Penjelajah memasuki jenggala yang lebat dan sulit ditembus.',
    477: 'Ia berlari saban pagi sebelum bekerja.',
    478: 'Petugas memakai gancu untuk menarik karung ke atas truk.',
    479: 'Penilaian dekat atau jauh bersifat relatif terhadap titik awal.',
    480: 'Perahu berlayar di tasik yang dikelilingi pegunungan.',
    481: 'Soal ini berada dalam ranah pendidikan.',
    482: 'Ia menatap nanar setelah mendengar dua petunjuk yang bertentangan.',
    483: 'Agitator itu membakar emosi massa agar bergerak.',
    484: 'Kedua cabang dicatat sebagai entitas yang terpisah.',
    485: 'Sakit lamanya angot setelah beberapa bulan mereda.',
    486: 'Babut tebal terhampar di lantai ruang tamu.',
    487: 'Hibridasi dilakukan dengan memadukan dua varietas tanaman.',
    488: 'Dependensi pada satu pemasok membuat produksi mudah terhenti.',
    489: 'Ambiguitas kalimat membuat dua pembaca memahami hal berbeda.',
    490: 'Tanpa menuduh langsung, ia melontarkan insinuasi tentang hilangnya dana.',
    491: 'Dalam istilah lama, tunagrahita berkaitan dengan hambatan perkembangan intelektual.',
    492: 'Kedua pihak melakukan negosiasi untuk menyepakati harga.',
    493: 'Alunan lagu itu menimbulkan evokasi kenangan masa kecil.',
    494: 'Perhatikan konteks kerja menarik sesuatu dari tempatnya, bukan nama mesin.',
    495: 'Program itu mengikuti algoritma yang tersusun langkah demi langkah.',
    496: 'Insomnia membuatnya terjaga sampai pagi meski lelah.',
    497: 'Promovendus memaparkan disertasi di hadapan tim penguji.',
    498: 'Penyidik memeriksa unsur delik dalam tindakan itu.',
    499: 'Distorsi pada rekaman membuat suara berbeda dari aslinya.',
    500: 'Sesudah promosi, staf itu memimpin divisi.',
    501: 'Dalam interpelasi, dewan meminta keterangan pemerintah tentang kebijakannya.',
    502: 'Selisih dari nilai acuan disebut galat pengukuran.',
    503: 'Petani memilih varietas genjah agar panen lebih awal.',
    504: 'Keanekaragaman hayati mencakup tumbuhan, hewan dan mikroorganisme.',
    505: 'Warga mengumpulkan donasi untuk membangun perpustakaan.',
    506: 'Tim itu menjadi kampiun setelah menang di final.',
    507: 'Di luar gaji bulanan, tim mendapat bonus karena melampaui target.',
    508: 'Acara boleh berjalan setelah panitia mendapat izin.',
    509: 'Corak tenun itu menjadi identitas daerahnya.',
    510: 'Ia menaruh vas di relung dinding.',
    511: 'Tangga spiral itu melingkar mengitari tiang.',
    512: 'Dalam latihan dikte, guru membacakan kalimat untuk ditulis murid.',
    513: 'Selama tiga tahun produksi stagnan di angka yang sama.',
    514: 'Petugas menjalankan instruksi kepala unit.',
    515: 'Jawabannya lugas dan langsung menuju pokok persoalan.',
    516: 'Perubahan progresif itu membawa cara kerja yang lebih baik.',
    517: 'Perusahaan memilih rekanan untuk memasok bahan baku.',
    518: 'Rasa pedar tertinggal di lidah setelah mencicipi ramuan itu.',
    519: 'Dua pengamat memberi interpretasi berbeda atas data yang sama.',
    520: 'Motif batik itu berulang di sepanjang tepi kain.',
    521: 'Tokoh itu hanya hadir di dunia maya.',
    522: 'Setelah berdiskusi, warga mencapai mufakat mengenai jadwal ronda.',
    523: 'Bahtera itu mengarungi lautan luas.',
    524: 'Pembaca meminta elaborasi karena uraian awal terlalu singkat.',
    525: 'Penulisan simbol mengikuti konvensi ilmiah yang diterima bersama.',
    526: 'Ia mengerahkan tenaga secara aporisma untuk mencapai hasil terbaik.',
    527: 'Kata dehidrasi berhubungan dengan air dan kondisi tubuh.',
    528: 'Berat kiriman memengaruhi porto yang harus dibayar di kantor pos.',
    529: 'Bandingkan serebrum dengan serebelum saat mengingat bagian otak.',
    530: 'Jalur kereta meningkatkan mobilitas penduduk antarkota.',
    531: 'Rekam jejak yang baik membuat perusahaan itu dinilai bonafide.',
    532: 'Air menjadi syarat sine qua non bagi kelangsungan tanaman itu.',
    533: 'Uraikan kleptofobia menjadi unsur yang berkaitan dengan pencurian dan rasa takut.',
    534: 'Peserta tender melakukan kolusi untuk mengatur harga.',
    535: 'Dalam model ekamatra, posisi cukup dinyatakan dengan satu koordinat.',
    536: 'Kemasan memberi proteksi dari benturan.',
    537: 'Ia dikenal bagak menghadapi bahaya.',
    538: 'Tangkal kabar palsu sejak awal agar penyebarannya terhenti.',
    539: 'Pertemuan virtual itu berlangsung lewat layar.',
    540: 'Friksi antara dua tim muncul karena tugas yang tumpang tindih.',
    541: 'Pelanggaran tata tertib berulang berujung pada hukuman.',
    542: 'Bibit hibrida itu memadukan sifat dua induk.',
    543: 'Sesudah air menguap, residu terlihat di dasar wadah.',
    544: 'Hasil yang akurat mendekati nilai acuan.',
    545: 'In this catalogue, all birds belong to the same class.',
    546: 'Perangkat canggih itu mampu melakukan analisis yang rumit.',
    547: 'Ia seorang otodidak yang menguasai alat musik tanpa guru.',
    548: 'Syairnya latif dan enak didengar.',
    549: 'Ia menerima gaji tiap akhir bulan atas pekerjaannya.',
    550: 'Peserta melakukan registrasi dengan mengisi formulir sebelum masuk.',
    551: 'Siswa tata boga mempelajari cara mengolah hidangan.',
    552: 'Para astronom mengamati eklips saat Bulan menutupi Matahari.',
    553: 'Kata mukjizat dipakai untuk kejadian luar biasa yang dikaitkan dengan nabi.',
    554: 'Dedikasinya terlihat dari bertahun-tahun melayani warga dengan tekun.',
    555: 'Ia menahan emosi agar tidak terpancing provokasi.',
    556: 'Keputusan itu dianulir sehingga tidak lagi berlaku.',
    557: 'Nomor rumah di sisi kiri jalan adalah bilangan gasal, mulai 1, 3 dan 5.',
    558: 'Bentuk meja itu bulat dan tidak bersudut.',
    559: 'Jika jalur utama tertutup, cari rute alternatif.',
    560: 'Penemuan sumber daya itu menjadi bonanza bagi wilayah tersebut.',
    561: 'Ketika berada di zenit, benda langit tepat di atas kepala pengamat.',
    562: 'Koordinator membagi pekerjaan dan menyelaraskan kegiatan anggota.',
    563: 'Arkeolog melakukan ekskavasi untuk menyingkap lapisan tanah bersejarah.',
    564: 'Kontras terang dan gelap membuat tulisan mudah terlihat.',
    565: 'Kedua kata itu hampir sama, tetapi nuansa emosinya berbeda.',
    566: 'Eksodus penduduk membuat kota itu mendadak sepi.',
    567: 'Algoritma memperbarui angka pada setiap iterasi hingga hasilnya stabil.',
    568: 'Persetujuan warga memberi legitimasi pada keputusan forum.',
    569: 'Air tertampung di ceruk batu setelah hujan.',
    570: 'Pernyataan itu menjadi afirmasi atas komitmen yang pernah disampaikan.',
    571: 'Peneliti memperoleh rekognisi dari komunitas ilmiah atas temuannya.',
    572: 'Hostes menyambut tamu dan mengantar mereka ke tempat duduk.',
    573: 'Panitia memberi klarifikasi untuk meluruskan kesalahpahaman.'
  };
  const byId = new Map();
  function setGuide(keys, rule, example, solution) {
    for (const key of keys.split(' ')) byId.set('SKD-TIU-' + key, guide(rule, example, solution));
  }
  setGuide('X0503 V8015', 'Jumlahkan tiga suku pertama dan cocokkan dengan suku keempat. Geser satu tempat untuk menguji lagi.',
    '2, 3, 4, 9, 16, 29, …', '2 + 3 + 4 = 9 dan 3 + 4 + 9 = 16. Ambil tiga terakhir, 9 + 16 + 29 = 54.');
  setGuide('V8004', 'Cari pola Fibonacci di baris selisih. Tambahkan beda baru ke angka terakhir.',
    '5, 8, 12, 19, 30, …', 'Bedanya 3, 4, 7, 11. Dua beda terakhir menghasilkan 18, sehingga suku baru 30 + 18 = 48.');
  setGuide('V8006 NEW-D01', 'Turunkan dua baris selisih. Jika baris kedua naik teratur, lanjutkan dari bawah ke atas.',
    '1, 3, 8, 17, 31, …', 'Beda 2, 5, 9, 14. Beda kedua 3, 4, 5 lalu 6. Beda baru 14 + 6 = 20, jadi 31 + 20 = 51.');
  setGuide('V8012 NEW-D03 EB-103', 'Susun tiga kolom. Posisi 1, 4, 7 berada di jalur yang sama. Cari aturan terpisah untuk tiap kolom.',
    '9, 80, 2, 16, 40, 5, 25, 20, 9, …, …, …', 'Kolom pertama kuadrat berurutan, kedua dibagi dua, ketiga naik 3, 4 lalu 5. Baris berikutnya 36, 10, 14.');
  setGuide('EB-105', 'Pisahkan ganjil dan genap. Uji selisih yang berlipat dan pengali yang naik satu demi satu.',
    '4, 7, 7, 7, 13, 14, 25, 42, …, …', 'Ganjil naik 3, 6, 12 lalu 24. Genap dikali 1, 2, 3 lalu 4. Berikutnya 49 dan 168.');
  setGuide('V8013', 'Pisahkan ganjil dan genap. Cek perubahan selisih di satu jalur dan perubahan pengali di jalur lain.',
    '2, 5, 5, 10, 10, 30, 17, 120, …, …', 'Ganjil naik 3, 5, 7 lalu 9. Genap dikali 2, 3, 4 lalu 5. Hasilnya 26 dan 600.');
  setGuide('V8017', 'Kelompokkan dua angka bertetangga. Periksa apakah akar kuadrat dan akar kubiknya sama.',
    '36, 216, 49, 343, …, …', 'Pasangan pertama 6² dan 6³, kedua 7² dan 7³. Berikutnya 8² = 64 dan 8³ = 512.');
  setGuide('V8018 NEW-D05', 'Bandingkan tiap posisi dengan 1³, 2³, 3³ dan seterusnya. Tulis koreksinya di bawah.',
    '4, 10, 28, 64, …', 'Selisih dari 1, 8, 27, 64 adalah +3, +2, +1, 0. Berikutnya 125 − 1 = 124. Bila koreksinya tetap, ulangi angka koreksi itu.');
  setGuide('V8019', 'Cari bilangan prima di baris selisih. Lewati bilangan yang punya faktor lain.',
    '10, 13, 18, 25, 36, …', 'Bedanya 3, 5, 7, 11. Prima berikutnya 13, jadi 36 + 13 = 49.');
  setGuide('V8022', 'Coba tambah satu dahulu, lalu kalikan dengan nomor langkah. Uji di dua perpindahan.',
    '4, 5, 12, 39, …', '(4 + 1) × 1 = 5, (5 + 1) × 2 = 12, (12 + 1) × 3 = 39. Selanjutnya (39 + 1) × 4 = 160.');
  setGuide('V8021 NEW-D06 EB-73', 'Tandai tiga operasi dari empat suku pertama. Uji satu putaran lagi dan lihat posisi saat deret berhenti.',
    '8, 24, 28, 14, 42, 46, …, …', 'Urutannya ×3, +4, ÷2. Sesudah +4, lanjutkan 46 ÷ 2 = 23, lalu 23 × 3 = 69.');
  setGuide('0020 X7409 X9705', 'Tulis suku ganjil dan genap di dua baris. Uji beda bertingkat dan pengali secara terpisah.',
    '3, 80, 6, 40, 11, 20, 18, 10, …, …', 'Ganjil naik 3, 5, 7 lalu 9. Genap selalu dibagi dua. Isian berikutnya 27 dan 5.');
  setGuide('EB-72', 'Tuliskan urutan selisih, termasuk selisih yang sama berturut-turut.',
    '4, 7, 10, 15, 18, 21, …, …', 'Siklus +3, +3, +5 berulang. Setelah dua kali +3, pakai +5 lalu +3 sehingga hasilnya 26 dan 29.');
  setGuide('N0036', 'Periksa apakah setiap angka hanya habis dibagi satu dan dirinya sendiri.',
    '11, 13, 17, 19, …', '20 dan 22 genap, 21 habis dibagi 3. Bilangan prima berikutnya 23.');
  setGuide('X0513 X0514 X0515 X0516', 'Pisahkan huruf dan angka. Hitung lompatan alfabet dan beda angka masing-masing.',
    'D4, G9, J14, …', 'D ke G maju tiga huruf. 4 ke 9 naik lima. Dari J14 lanjut ke M19.');

  setGuide('K26-DRT01', 'Kalikan dua angka di kiri. Bandingkan sisa menuju hasil dengan masing-masing angka masukan.',
    '[3, 5 → 18], [4, 6 → 28], [8, 4 → ?]', '18 − 15 = 3 dan 28 − 24 = 4. Tambahkan angka pertama ke hasil kali. Baris terakhir 8 × 4 + 8 = 40.');
  setGuide('K26-DRT02', 'Hasil berupa kuadrat sempurna? Bandingkan akarnya dengan selisih dua masukan.',
    '[12, 9 → 9], [17, 11 → 36], [14, 6 → ?]', 'Selisihnya 3 dan 6, tepat sama dengan akar hasilnya. Maka (14 − 6)² = 64.');
  setGuide('K26-DRT04', 'Periksa setiap baris sendiri. Uji rasio pada baris pertama dan selisih pada baris kedua.',
    'Atas 3, 9, 27, 81. Bawah 4, 9, 19, …', 'Atas selalu ×3. Di bawah, selisih 5 dan 10 berlipat dua. Tambahkan 20 ke 19, hasilnya 39.');
  setGuide('X8071', 'Samakan semua penyebut, termasuk pada bilangan bulat. Baca deret pembilangnya.',
    '1/3, 2/3, 1, 4/3, …', 'Tulis 1 sebagai 3/3. Pembilang naik satu, sehingga berikutnya 5/3.');
  setGuide('NEW-W01', 'Bentuk selisih pecahan satuan menjadi satu pecahan. Periksa apakah kedua pembilang hasilnya sama.',
    'Bandingkan 1/3 − 1/5 dengan 1/4 − 1/6.', 'Hasilnya 2/15 dan 2/24. Dengan pembilang positif sama, penyebut lebih kecil memberi nilai lebih besar.');
  setGuide('NEW-S02', 'Kembalikan kedua kelompok ke total. Untuk koreksi nilai, ganti hanya selisihnya.',
    'Dua siswa rata-rata 60 dan tiga siswa rata-rata 70. Satu nilai 50 seharusnya 60.',
    'Total 120 + 210 = 330. Tambahkan koreksi 10 lalu bagi dengan 5 orang. Rata-rata baru 68.');
  setGuide('X6009 X0123', 'Negasikan “semua” menjadi “ada”. Untuk membantah dua syarat yang wajib bersamaan, satu kegagalan cukup.',
    'Bantah “Semua berkas lengkap dan sah”.', 'Satu berkas yang tidak lengkap atau tidak sah sudah cukup. Keduanya tidak harus gagal bersamaan.');
  setGuide('X0009', 'Untuk membantah dua syarat yang dihubungkan “dan”, cari kegagalan minimal satu syarat.',
    'Apa ingkaran “Rapat dimulai dan direkam”?', 'Rapat tidak dimulai atau tidak direkam. Satu saja gagal sudah menggugurkan kalimat semula.');
  setGuide('NEW-D07 K26-DRT05', 'Pisahkan posisi ganjil dan genap. Uji perubahan selisih pada satu baris dan akar kuadrat pada baris lain.',
    '4, 64, 7, 49, 12, 36, 19, 25, …, …', 'Ganjil naik 3, 5, 7 lalu 9. Akar pada jalur genap turun dari 8 sampai 5. Lanjutkan dengan 28 dan 4² = 16.');

  setGuide('EB-KD-2', 'Untuk membandingkan rata-rata dua waktu dengan patokan, bandingkan jumlah kedua waktu dengan dua kali patokan.',
    'Apakah rata-rata waktu A dan B lebih dari 12 menit? (1) A perlu 10 menit. (2) B perlu 6 menit lebih lama dari A.',
    'Uji jumlahnya terhadap 24. Pada (1), B masih bebas. Pada (2), A masih bebas. Digabung, jumlah 10 + 16 = 26 sehingga jawabannya pasti ya.');
  setGuide('K26-OPT03', 'Urutkan biaya per halaman. Cek apakah mesin termurah bisa mencapai target dalam menit utuh tanpa sisa.',
    'Cetak 90 halaman. A mencetak 20 per menit seharga Rp4.000, B mencetak 30 seharga Rp5.400.',
    'Per halaman A Rp200 dan B Rp180. B bisa mencetak tepat 90 dalam 3 menit. Biaya Rp16.200 mencapai batas termurah tanpa pemborosan.');
  setGuide('K26-OPT05', 'Uji setiap jumlah paket besar yang tersedia. Isi sisanya dengan paket kecil dan satuan tanpa melewati target.',
    'Beli tepat 24 tiket. Paket 15 seharga 120 ribu tersedia satu, paket 10 seharga 85 ribu tersedia dua. Eceran 10 ribu.',
    'Tanpa paket 15, dua paket 10 dan empat eceran menelan 210 ribu. Dengan paket 15, sisa sembilan eceran juga 210 ribu. Keduanya sama hemat.');
  setGuide('K26-OPT06', 'Isi kebutuhan wajib tiap peran dahulu. Tentukan berapa tempat tersisa dan peran termurah yang masih boleh ditambah.',
    'Tim 5 orang wajib punya tepat satu ketua, minimal satu penulis dan dua pencatat. Honor masing-masing 5, 4 dan 3 satuan.',
    'Empat tempat wajib berbiaya 5 + 4 + 6 = 15. Isi tempat terakhir dengan pencatat. Total minimum 18.');
  setGuide('K26-OPT09', 'Ambil satu modul tiap tipe dahulu. Untuk sisa jam, uji kombinasi bulat yang pas, lalu bandingkan biaya tambahannya.',
    'Target 24 jam. Sesi berdurasi 2, 4 dan 6 jam dengan biaya 3, 5 dan 9 satuan. Tiap jenis wajib ada.',
    'Paket wajib memakai 12 jam dan biaya 17. Sisa 12 jam bisa diisi tepat tiga sesi 4 jam, yang termurah per jam. Total 17 + 15 = 32.');
  setGuide('K26-OPT02 K26-OPT08', 'Tetapkan jumlah kendaraan besar. Bagi sisa muatan dengan kapasitas kendaraan kecil dan bulatkan ke atas.',
    'Angkut 16 peti. Mobil besar memuat 9 dengan biaya 15, mobil kecil memuat 4 dengan biaya 7.',
    'Tanpa mobil besar, empat mobil kecil berbiaya 28. Satu besar perlu dua kecil, biayanya 29. Dua besar berbiaya 30. Empat mobil kecil paling murah.');
  setGuide('K26-OPT07', 'Cek biaya per unit kapasitas. Jika paket termurah per unit memenuhi target secara pas, kombinasi lain tidak bisa lebih hemat.',
    'Butuh 600 GB. Pilih paket 100 GB seharga 12, 300 GB seharga 30 atau 400 GB seharga 44 satuan.',
    'Biaya per 100 GB berturut-turut 12, 10 dan 11. Dua paket 300 GB pas mencapai target dengan biaya 60.');
  setGuide('X0425 X0426 X0427 X0428 X7414', 'Cari faktor persekutuan pangkat. Nyatakan kedua bilangan sebagai pangkat yang sama dari dua bilangan kecil.',
    'Bandingkan 2⁴⁰ dan 3²⁴ tanpa menghitung hasilnya.', 'Pangkat 40 dan 24 sama-sama kelipatan 8. Bandingkan (2⁵)⁸ dengan (3³)⁸. Karena 32 > 27, bilangan pertama lebih besar.');
  setGuide('X0433', 'Bandingkan tiap pecahan dengan setengah dahulu. Jika keduanya kurang dari setengah, jumlahnya kurang dari satu.',
    'Apakah 3/8 + 5/12 lebih dari satu?', 'Dua kali pembilang masing-masing 6 dan 10, keduanya lebih kecil dari penyebutnya. Jumlahnya kurang dari satu.');
  setGuide('0017', 'Bulatkan ke angka yang mudah dipasangkan dengan pecahan. Jaga urutan operasi pembagian.',
    'Perkirakan 0,333… × 60,1 + 49,9% × 79,9 ÷ √4,01.', 'Gunakan 1/3 × 60 + 1/2 × 80 ÷ 2. Perkiraannya 20 + 20 = 40. Jika pilihan berdekatan, periksa lagi galat pembulatan.');
  setGuide('X0643 X0644 X0645 X0646 X0648', 'Tulis ulang rumus dengan mengganti setiap n menjadi (n + 1). Pertahankan tanda kurung saat mengurangkan.',
    'Jika Uₙ = n² + 3n, berapa Uₙ₊₁ − Uₙ?', 'Uₙ₊₁ = (n + 1)² + 3(n + 1) = n² + 5n + 4. Kurangi seluruh Uₙ sehingga tersisa 2n + 4.');
  setGuide('X0647 X7415', 'Satu suku adalah selisih dua jumlah berurutan. Kurangi jumlah hingga indeks sebelumnya.',
    'Jika Sₙ = n² + 2n, berapa U₆?', 'S₆ = 48 dan S₅ = 35. Lima suku pertama saling menghapus sehingga U₆ = 13.');
  setGuide('X0658', 'Hitung batang pada bentuk pertama. Untuk bentuk yang ditambahkan, jangan menghitung sisi bersama dua kali.',
    'Lima persegi berderet saling berbagi satu sisi. Perlu berapa batang?', 'Persegi pertama 4 batang. Empat tambahan memerlukan 3 batang per persegi sehingga totalnya 4 + 4 × 3 = 16.');
  setGuide('X3857 X3858 X3859 X3860', 'Gaji terakhir memakai satu kenaikan lebih sedikit dari jumlah bulan. Kalikan rata-rata gaji pertama dan terakhir dengan banyak bulan.',
    'Gaji awal 100 ribu, naik 20 ribu per bulan. Berapa total empat bulan?', 'Gaji keempat 100 + 3 × 20 = 160 ribu. Total 4 × (100 + 160) ÷ 2 = 520 ribu.');
  setGuide('X3825 X3826 X3827 X3828', 'Diagonal persegi sama dengan sisi kali √2. Baca koefisien √2 untuk menemukan sisi.',
    'Diagonal persegi 6√2 cm. Berapa luasnya?', 'Sisihkan faktor √2. Sisinya 6 cm, jadi luas 6² = 36 cm².');
  setGuide('X0376', 'Saat dua kereta berpapasan penuh, jarak relatif sama dengan jumlah panjangnya. Untuk arah berlawanan, jumlahkan laju.',
    'Panjang dua kereta 80 m dan 100 m, laju berlawanan 36 dan 72 km/jam. Berapa waktu sampai keduanya lewat?', 'Laju gabungan 108 ÷ 3,6 = 30 m/detik. Jarak relatif 180 m sehingga waktunya 6 detik.');
  setGuide('X0361 X0364', 'Sejajarkan bagian desimal yang berulang pada dua baris lalu kurangkan. Jika ada angka awal yang tidak berulang, geser dahulu.',
    'Ubah 0,2333… menjadi pecahan.', 'Jika x = 0,2333… maka 100x = 23,333… dan 10x = 2,333… . Kurangi sehingga 90x = 21 atau x = 7/30.');
  setGuide('X0101 X0104 X0555 X0556 X7413 H7802', 'Gunakan faktor pengali untuk setiap tahap. Perubahan berikutnya selalu memakai nilai setelah tahap sebelumnya.',
    'Stok awal 100 naik 10% lalu turun 10%. Apakah kembali ke awal?', '100 × 1,10 = 110. Turun 10% dari 110 berarti berkurang 11. Sisa 99, turun 1% dari awal.');
  setGuide('X0553 X0554 X0103', 'Persen balik memakai penyebut baru. Misalkan angka acuan pertama 100 dan hitung selisih terhadap acuan yang ditanya.',
    'A lebih besar 25% dari B. Berapa persen B lebih kecil dari A?', 'B = 100 dan A = 125. Selisih 25 dibagi A, jadi 25 ÷ 125 = 20%.');
  setGuide('X8060', 'Hitung selisih tiap dua suku. Cocokkan deret selisih dengan kuadrat berurutan.',
    '5, 9, 18, 34, 59, …', 'Selisih 4, 9, 16, 25 adalah 2² sampai 5². Tambahkan 6² ke 59 sehingga diperoleh 95.');
  setGuide('X8061', 'Pisahkan posisi ganjil dan genap. Periksa beda bertingkat di satu jalur dan pembagian di jalur lain.',
    '1, 64, 3, 32, 7, 16, 13, 8, …, …', 'Jalur pertama naik 2, 4, 6 lalu 8. Jalur kedua terus dibagi 2. Lanjutannya 21 dan 4.');
  setGuide('X8067', 'Ubah kelipatan 12,5% menjadi seperdelapan. Bagi bilangan besar dengan 8 sebelum mengalikan.',
    '0,375 × 80 + 62,5% × 48 − 12,5% × 16', 'Hitung 3 × 10 + 5 × 6 − 1 × 2 = 58.');
  setGuide('X8068', 'Keluarkan faktor yang sama agar pasangan bilangan membentuk ratusan.',
    '32 × 61 + 32 × 39 − 12 × 100', '32 × (61 + 39) − 12 × 100 = (32 − 12) × 100 = 2.000.');
  setGuide('X8072', 'Gunakan definisi operasi baru untuk satu pasangan dahulu. Hitung kedua pasangan sebelum mengurangkan.',
    'Jika a ★ b = (a + b)² − ab, berapa (4 ★ 1) − (1 ★ 2)?', '4 ★ 1 = 25 − 4 = 21. Lalu 1 ★ 2 = 9 − 2 = 7. Selisihnya 14.');
  setGuide('X5903', 'Bandingkan realisasi dibagi pagu setiap baris. Untuk target sama, rasio terbesar juga memiliki selisih terbesar terhadap target.',
    'A merealisasikan 90 dari 120, B 68 dari 80. Siapa lebih jauh melampaui 70%?', 'A mencapai 75% dan B 85%. Selisih 5 dan 15 poin persentase. Nominal lebih kecil bisa punya rasio lebih tinggi.');
  setGuide('X5904', 'Ubah pekerjaan menjadi total orang-jam. Bagi dengan banyak staf baru dan jumlah hari baru.',
    'Delapan staf bekerja 6 jam sehari selama 5 hari. Jika hanya 6 staf selama 5 hari, berapa jam sehari?', 'Beban tetap 8 × 6 × 5 = 240 orang-jam. Kebutuhan harian setiap staf 240 ÷ 6 ÷ 5 = 8 jam.');
  setGuide('X6608 H7807 NEW-W02', 'Uji dua nilai yang sah di sisi berbeda dari titik perubahan. Dua hubungan berbeda sudah cukup untuk menunjukkan hasil tidak tunggal.',
    'Untuk 0 < t < 3 dan t ≠ 1, bandingkan t² dan t³.', 'Saat t = 1/2, nilai 1/4 lebih besar dari 1/8. Saat t = 2, nilai 4 lebih kecil dari 8. Ingat untuk menyesuaikan nilai uji dengan batas soal asli.');
  setGuide('X8049', 'Pada interval antara nol dan satu, pangkat lebih besar menghasilkan nilai lebih kecil.',
    'Jika 0 < t < 1, bandingkan √t dan t³.', 'Tulis pangkat 1/2 dan 3. Cek dengan t = 1/4. Hasilnya 1/2 dan 1/64, sesuai urutan terbalik pangkatnya.');
  setGuide('N0017', 'Pasangkan huruf awal dan hasilnya per posisi. Uji apakah semua bergeser sama jauh.',
    'Jika BAJU menjadi DCLW, bagaimana KAIN ditulis?', 'B ke D dan A ke C sama-sama maju dua. Pola ini berlaku juga untuk J dan U. Geser K, A, I, N dua tempat menjadi MCKP.');
  setGuide('N0020 X0038', 'Beri label pada setiap angka atau hubungan dalam bacaan. Hindari mengubah hubungan yang teramati menjadi sebab yang sudah terbukti.',
    'Sebagian besar kesalahan terjadi pagi hari. Setelah jadwal berubah, jumlah keluhan turun. Apakah kesalahan pagi pasti turun?', 'Keluhan dan kesalahan pagi adalah dua ukuran berbeda. Perlu data kesalahan pagi setelah perubahan untuk menyimpulkan itu.');
  setGuide('X0041 X7420 X8022 EB-ANA-9', 'Buat tabel orang dan pilihan. Coret pasangan terlarang. Jika sisa pilihan sama dengan kuota seseorang, kunci semuanya.',
    'Tia, Deni dan Mira masing-masing memilih satu warna berbeda. Tia hanya bisa merah, Deni tidak bisa kuning. Ada merah, biru dan kuning.',
    'Kunci merah untuk Tia. Deni tinggal biru sehingga Mira mendapat kuning. Periksa kuota per baris dan kolom.');
  setGuide('X8020', 'Gambar panah satu arah dan telusuri semua cabang dari titik awal. Jangan otomatis menambahkan jalur balik.',
    'A menuju B atau C. Hanya C yang menuju D. Bagaimana ke D dari A?', 'Uji dari tujuan. Sebelum D harus di C. Ada panah A ke C sehingga rutenya A → C → D.');
  function sequence(q, base) {
    if (q.id === 'SKD-TIU-X0504') return from('seq-recur');

    const run = q.q.replaceAll('−', '-').match(/-?\d+(?:,\s*-?\d+){3,}/);
    if (!run) return null;
    const values = run[0].split(',').map(Number);
    const [a, b, c] = values;
    const differences = values.slice(1).map((n, i) => n - values[i]);
    const [d, e] = differences;
    const step = e - d;
    const equal = list => list.every(x => x === list[0]);
    let hint;
    if (values.every(n => Number.isInteger(Math.sqrt(n))) && Math.abs(Math.sqrt(b) - Math.sqrt(a)) === 1) {
      hint = b < a ? guide('Tulis ulang sebagai kuadrat berurutan dari besar ke kecil.',
        '169, 144, 121, …, …', 'Akar-akarnya 13, 12, 11. Dua akar berikutnya 10 dan 9, jadi tulis 100 dan 81.') : from('seq-square');
      return { ...hint, start: 'Uji dua angka awal dengan ' + Math.sqrt(a) + '² dan ' + Math.sqrt(b) + '².' };
    }
    if (equal(differences)) hint = from('seq-linear');
    else if (a && values.slice(1).every((n, i) => n * a === values[i] * b)) {
      hint = a * b < 0 ? guide('Sertakan tanda ketika membagi dua suku berurutan.',
        '32, −16, 8, −4, …', '−16 ÷ 32 = −1/2 dan 8 ÷ (−16) = −1/2. Selanjutnya −4 × (−1/2) = 2.') : from('seq-geometric');
      return { ...hint, start: 'Bandingkan (' + b + ') ÷ (' + a + ') dengan (' + c + ') ÷ (' + b + ').' };
    } else if (differences.slice(1).every((n, i) => n - differences[i] === step)) hint = from('seq-diff');
    else if (d && differences.slice(1).every((n, i) => n * d === differences[i] * e)) hint = from('seq-times-plus');
    else if (values.length >= 5 && equal(values.slice(2).map((n, i) => n - values[i] - values[i + 1]))) {
      const extra = c - a - b;
      return {
        ...from('seq-recur'),
        start: 'Bandingkan ' + a + ' + ' + b + ' dengan ' + c + '. ' +
          (extra === 0 ? 'Cek apakah suku kedua ditambah suku ketiga menghasilkan suku keempat.' :
            'Tambahkan (' + extra + ') pada jumlah dua suku. Uji lagi mulai dari suku kedua.')
      };
    } else if (values.length >= 5 && values.slice(2).every((n, i) => n - values[i] === values[i % 2 + 2] - values[i % 2])) {
      hint = from('seq-split');
    }
    hint ||= base;
    if (['seq-split', 'seq-ratio', 'seq-two-ratios'].includes(hint.kind)) {
      return { ...hint, start: 'Pisahkan ' + values.filter((_, i) => i % 2 === 0).join(', ') + ' dan ' + values.filter((_, i) => i % 2).join(', ') + '.' };
    }
    if (['seq-diff', 'seq-linear', 'seq-times-plus'].includes(hint.kind)) {
      return { ...hint, start: 'Dua selisih pertama adalah ' + d + ' dan ' + e + '. Cek apakah pola itu berlanjut.' };
    }
    return hint;
  }

  const sufficiency = [
    [/segitiga|sudut|sisi miring/i, 'Tulis besaran yang belum diketahui. Periksa apakah ukuran atau hanya bentuk yang terkunci.',
      'Berapa luas segitiga siku-siku? (1) Alas 8. (2) Tinggi sama dengan separuh alas.',
      'Alas saja belum memberi tinggi. Rasio saja membolehkan banyak ukuran. Gabungan memberi tinggi 4 dan luas 16.'],
    [/persegi|trapesium|lingkaran|tabung|ketupat|kubus/i, 'Tulis rumus target. Uji apakah tiap data menentukan semua faktor yang diperlukan.',
      'Berapa luas persegi panjang? (1) Keliling 20. (2) Lebar 4.',
      'Dengan (1), 6 × 4 dan 7 × 3 sama-sama mungkin. Dengan (2), panjang bebas. Gabungan memberi panjang 6 dan luas 24.'],
    [/harga|rupiah|rp\s*\d|diskon/i, 'Tulis satu persamaan untuk setiap transaksi. Cari apakah nilai yang ditanya bisa diisolasi.',
      'Berapa harga satu map? (1) Dua map dan satu pena Rp9.000. (2) Satu pena Rp3.000.',
      'Masing-masing masih membiarkan harga map berubah. Gabungkan, kurangi Rp3.000 lalu bagi dua. Satu map Rp3.000.'],
    [/waktu|keran|jam|menit|kecepatan/i, 'Samakan satuan. Periksa apakah tiap keterangan menentukan beban dan laju yang diperlukan.',
      'Berapa lama dua tim menyelesaikan 60 paket bersama? (1) A membuat 10 paket per jam. (2) B membuat 20 paket per jam.',
      'Masing-masing menyisakan laju tim lain. Jika bekerja bersamaan dengan laju tetap, 60 ÷ (10 + 20) = 2 jam.'],
    [/barisan|suku ke/i, 'Catat nilai awal serta beda atau rasio. Dua suku yang posisinya diketahui bisa mengunci pola.',
      'Berapa suku ke-5 barisan aritmetika? (1) Suku ke-2 bernilai 7. (2) Suku ke-4 bernilai 15.',
      'Satu titik masih membolehkan banyak beda. Gabungkan keduanya, beda (15 − 7) ÷ 2 = 4 sehingga suku ke-5 bernilai 19.'],
    [/habis dibagi|kelipatan|genap|ganjil|sisa pembagian/i, 'Uji beberapa sisa pembagian. Untuk pertanyaan ya atau tidak, cukup jika semua kemungkinan memberi keputusan sama.',
      'Apakah n genap? (1) n kelipatan 6. (2) n kelipatan 3.',
      'Kelipatan 6 selalu genap. Pada (2), angka 3 dan 6 memberi keputusan berbeda. Hanya (1) cukup.'],
    [/rata-rata|jumlah siswa|mahasiswa|rapat|persentase/i, 'Ubah rata-rata atau persentase menjadi jumlah. Cek apakah ukuran kelompoknya diketahui.',
      'Berapa peserta lulus? (1) Yang lulus 75%. (2) Ada 40 peserta.',
      'Persentase tanpa total bisa memberi banyak hasil. Total saja belum memberi bagian. Gabungan memberi 30 orang.'],
    [/\bx\b.*\by\b|\ba\b.*\bb\b/i, 'Uji dua pasangan berbeda. Dua persamaan yang sebanding hanya membawa satu informasi.',
      'Berapa x + y? (1) 2x + 2y = 18. (2) x − y = 1.',
      'Bagi (1) dengan 2 sehingga jumlahnya 9. Pada (2) pasangan (2,1) dan (3,2) memberi jumlah berbeda. Hanya (1) cukup.']
  ];
  const numerics = [
    [/balok.*rusuk/i, 'Kelompokkan rusuk menurut ukuran. Setiap ukuran muncul empat kali.',
      'Balok berukuran 6, 4 dan 2 cm. Berapa panjang seluruh rusuknya?', 'Jumlahkan satu dari tiap ukuran lalu kalikan empat. Hasilnya 4 × (6 + 4 + 2) = 48 cm.'],
    [/tabung.*jari.jari/i, 'Cari luas alas lingkaran. Untuk volume kalikan tinggi, untuk selimut kalikan keliling alas dengan tinggi.',
      'Tabung berjari-jari 7 cm dan tinggi 5 cm. Berapa volumenya?', 'Luas alas 22/7 × 7² = 154 cm². Kalikan 5 sehingga volume 770 cm³.'],
    [/trapesium/i, 'Pasangkan kedua sisi sejajar, ambil rata-ratanya lalu kalikan tinggi tegak.',
      'Sisi sejajar 8 dan 14 cm, tinggi 6 cm. Berapa luasnya?', '(8 + 14) ÷ 2 = 11. Luasnya 11 × 6 = 66 cm².'],
    [/keliling.*lingkaran|lingkaran.*keliling/i, 'Hubungkan keliling dan luas melalui jari-jari. Periksa satuan panjang dan luas.',
      'Keliling lingkaran 44 cm. Dengan π = 22/7, berapa luasnya?', 'Jari-jari 44 ÷ (2 × 22/7) = 7 cm. Luas 22/7 × 7² = 154 cm².'],
    [/barisan aritmetika.*suku ke-/i, 'Bagi selisih nilai dengan selisih nomor suku, lalu lompat dari suku terdekat.',
      'Suku ke-2 bernilai 9, suku ke-5 bernilai 21. Berapa suku ke-7?', 'Ada tiga lompatan, tiap lompatan (21 − 9) ÷ 3 = 4. Dari 21 maju dua kali, hasilnya 29.'],
    [/barisan geometri.*suku ke-/i, 'Bagi nilai kedua suku dan hitung banyak lompatan pangkat rasio.',
      'Suku ke-2 bernilai 6 dan suku ke-5 bernilai 48. Berapa suku ke-6?', 'Tiga lompatan menghasilkan faktor 48 ÷ 6 = 8. Karena 2³ = 8, lanjutkan 48 × 2 = 96.'],
    [/rata.rata.*(?:agar|target|harus diperoleh)/i, 'Hitung total yang dibutuhkan setelah tambahan nilai. Kurangi total lama.',
      'Empat kuis rata-rata 70. Berapa nilai kelima agar rata-rata menjadi 74?', 'Target 5 × 74 = 370. Total lama 4 × 70 = 280, jadi perlu 90.'],
    [/(?:log₁₀|log ).*(?:log₁₀|log )/i, 'Faktorkan bilangan ke basis yang logaritmanya diketahui. Pangkat menjadi pengali.',
      'Jika log 2 = p dan log 3 = q, berapa log 72?', '72 = 2³ × 3². Maka log 72 = 3p + 2q. Untuk pembagian, kurangi log penyebut.'],
    [/\b(?:p|x)\s*=\s*\d+(?:,\d+)?%.*\b(?:q|y)\s*=/is, 'Ubah kedua persen ke pecahan sederhana dan potong faktor sebelum mengalikan.',
      'P = 12,5% dari 96 dan Q = 37,5% dari 40. Mana lebih besar?', 'P = 96 ÷ 8 = 12. Q = 3 × 40 ÷ 8 = 15. Jadi P < Q.'],
    [/kecepatan rata.rata|laju rata.rata|kecepatan ratarata/i, 'Jumlahkan jarak dan waktu masing-masing ruas. Ubah menit ke jam sebelum membagi.',
      'Pergi 60 km pada 30 km/jam, pulang 60 km pada 60 km/jam. Berapa laju rata-rata?', 'Waktu pergi 2 jam dan pulang 1 jam. Total 120 km ÷ 3 jam = 40 km/jam.'],
    [/berbohong|berkata dusta/i, 'Andaikan satu pernyataan benar lalu cocokkan jumlah orang jujur dengan syarat.',
      'A berkata “B jujur”. B berkata “C jujur”. C berkata “A bohong”. Hanya satu yang jujur. Siapa?', 'Jika A jujur maka B juga jujur. Jika B jujur maka C jujur. Hanya C jujur konsisten dengan dua pernyataan lainnya.']
  ];
  function match(rows, stem) {
    const row = rows.find(([pattern]) => pattern.test(stem));
    return row && guide(...row.slice(1));
  }

  window.CPNSReasoningHint = (q, base) => {
    const stem = q.q || '';
    const tag = [q.sub, q.fam].join(' ');
    const word = usage[q.id?.match(/^SKD-TIU-EB-(\d+)$/)?.[1]];
    if (word) return { ...base, start: word };
    if (/^SKD-TIU-(?:X0007|X8008)$/.test(q.id)) return from('converse');
    if (/^SKD-TIU-(?:X0005|X0008|X0122|X3875|X3876|X9701)$/.test(q.id)) return from('tollens');
    if (/^SKD-TIU-(?:X0006|X8005)$/.test(q.id)) return from('or');
    if (/^SKD-TIU-(?:X0037|X0039|X7417)$/.test(q.id)) return from('tollens');
    if (/^SKD-TIU-(?:0165|N0016|EB-130|EB-ANA-8)$/.test(q.id)) return from('order');
    if (q.id === 'SKD-TIU-X8063') return from('seq-three');
    if (q.id === 'SKD-TIU-X8075') return from('work-delay');
    if (/^SKD-TIU-(?:X6012|X6610|X6611)$/.test(q.id)) return from('work-stages');
    if (q.id === 'SKD-TIU-X0010') return guide('Pernyataan dengan “atau” gugur bila kedua alternatif gagal.',
      'Bantah “Doni naik bus atau kereta”.', 'Doni tidak naik bus dan tidak naik kereta. Jika satu saja masih terjadi, kalimat awal tetap benar.');
    if (q.id === 'SKD-TIU-X0012') return guide('Untuk menyangkal larangan universal, cukup tunjukkan satu pengecualian.',
      'Bantah “Tidak ada peserta yang terlambat”.', 'Ada setidaknya satu peserta terlambat. Jumlah pastinya tidak perlu diketahui.');
    if (byId.has(q.id)) return byId.get(q.id);
    if (/^SKD-TIU-K26-OPT/.test(q.id)) return guide('Bedakan “tepat” dari “sedikitnya”. Coba banyak paket secara bulat, gugurkan yang melanggar batas, lalu bandingkan total biaya.',
      'Butuh minimal 22 buku. Paket A berisi 10 seharga Rp40 ribu, B berisi 6 seharga Rp27 ribu. Mana paling hemat?',
      'Tanpa A perlu 4B = 108 ribu. Dengan 1A perlu 2B = 94 ribu. Dengan 2A perlu 1B = 107 ribu.',
      'Tiga A saja 120 ribu. Kombinasi 1A + 2B menang walaupun harga satuan A lebih rendah.');
    if (/[PX]\s*=\s*⟦\d+\|\d+⟧(?:\s*×\s*\d+)?\s+[QY]\s*=\s*⟦/.test(stem)) return guide(
      'Jika kedua ruas punya pengali positif yang sama, sisihkan dulu. Bandingkan pecahan lewat perkalian silang.',
      'P = 6/8 × 75 dan Q = 7/9 × 75. Mana lebih besar?',
      'Lewati ×75. Hitung 6 × 9 = 54 dan 7 × 8 = 56. Karena 54 < 56, P < Q.');
    if (base.kind === 'survey-range' || base.kind === 'seq-four-cycle') return base;
    if (/^data(?:-compare|-total)?$/.test(base.kind)) return match(sufficiency, stem) || base;
    if (/deret|barisan/i.test(tag) && !/suku ke-\d+ adalah|jumlah.*suku pertama/i.test(stem)) {
      const result = sequence(q, base);
      if (result) return result;
    }
    const tail = stem.slice(-180);
    if (/memperlemah|melemahkan|dilemahkan|membantah|menyanggah/i.test(tail)) return from('weaken');
    if (/memperkuat|menguatkan (?:klaim|argumen)/i.test(tail)) return from('strengthen');
    if (/asumsi (?:dasar|yang|tersembunyi)/i.test(tail)) return from('assumption');
    if (/lebih (?:tua|muda)/i.test(stem) && !/tahun|umur|usia sekarang/i.test(stem)) return from('order');
    if (/silogisme|kuantor/i.test(tag) && !/\d\s*[×÷]|\blog[ (₁₂₃]|\d%/i.test(stem)) {
      if (/^(?:not-all|negate-if|tollens|converse|or)$/.test(base.kind)) return base;
      if (/tidak (?:ada|satu pun)|tidak ada yang|tak satu pun/i.test(stem) && /beberapa|sebagian/i.test(stem)) {
        return guide('Ambil satu anggota yang disebut “sebagian”. Periksa apakah ia masuk kelompok yang terkena larangan.',
          'Sebagian teknisi adalah pengawas. Tidak ada pengawas yang boleh menjadi kasir. Apa yang pasti?',
          'Ambil satu teknisi yang juga pengawas. Ia tidak boleh menjadi kasir. Larangan itu belum tentu berlaku bagi teknisi lainnya.');
      }
      if (/ekuivalen|setara dengan|kontraposisi/i.test(stem)) return guide('Balik arah panah sekaligus ingkari kedua sisinya. Jika ada dua syarat, gunakan aturan negasi gabungan.',
        'Apa bentuk setara “Jika Sari hadir maka ia mengisi daftar”?', 'Jika Sari tidak mengisi daftar, ia tidak hadir. Sekadar membalik arah tanpa negasi tidak sah.');
      if (/tidak ada|tak satu pun/i.test(stem)) return guide('Tandai dua kelompok yang saling lepas. Ikuti keanggotaan yang benar-benar diberikan.',
        'Tidak ada petugas malam yang ikut apel pagi. Dian petugas malam. Apa yang pasti?', 'Dian masuk kelompok pertama sehingga tidak ikut apel pagi. Orang lain yang absen belum tentu petugas malam.');
      if (/bukan|tidak termasuk/i.test(stem) && /tidak dapat disimpulkan|tidak (?:bisa|boleh)|belum tentu|menyangkal anteseden/i.test(q.explanation)) return guide('Periksa arah implikasi. Ketika syaratnya gagal, akibat masih bisa muncul lewat jalur lain.',
        'Semua penghuni asrama punya kartu. Nila bukan penghuni. Pasti tidak punya kartu?', 'Belum pasti. Petugas juga mungkin mempunyai kartu. Aturan hanya menjamin pemilik status penghuni memperoleh kartu.');
      if (/sebagian|beberapa/i.test(stem)) return from('some-all');
      if (/tollens|kontraposisi/i.test(q.explanation) || /tidak mendapat|tidak menerima|belum dapat diakses/i.test(stem)) return from('tollens');
      if ((stem.match(/\b(?:jika|semua|setiap)\b/gi) || []).length > 1) return guide('Cari istilah yang menjadi akibat pada satu premis dan syarat pada premis berikutnya. Sambungkan panah melalui istilah itu.',
        'Setiap anggota koperasi mendapat kartu. Semua pemegang kartu boleh meminjam alat. Apa hak anggota?',
        'Anggota → pemegang kartu → boleh meminjam. Hapus bagian tengah untuk membaca hubungan langsungnya.');
      return guide('Gambar panah dari syarat menuju akibat. Jika syarat memuat “dan”, periksa keduanya sebelum maju.',
        'Semua peserta yang hadir dan menyerahkan tugas mendapat sertifikat. Dini hadir dan menyerahkan tugas.',
        'Kedua syarat terpenuhi, jadi Dini mendapat sertifikat. Satu syarat saja belum cukup untuk memakai aturan itu.');
    }
    if (q.id === 'SKD-TIU-EB-63') return guide('Cari cara yang menghubungkan perilaku pengunjung dengan tanggung jawab menjaga kekayaan bersama.',
      'Pengunjung merusak terumbu karena belum memahami fungsinya. Bagaimana membangun kepedulian?', 'Pemandu memperagakan jalur aman dan menjelaskan dampak menginjak karang. Pengunjung belajar tindakan yang dapat langsung dipraktikkan.');
    if (/^SKD-TIU-EB-(?:197|364|366|369|378)$/.test(q.id)) return from('reverse-profit');
    if (q.id === 'SKD-TIU-EB-205') return from('discount-items');
    if (q.id === 'SKD-TIU-EB-192') return from('profit');
    if (q.id === 'SKD-TIU-EB-184') return from('algebra');
    if (q.id === 'SKD-TIU-EB-85') return from('order');
    return match(numerics, stem) || base;
  };
})();
