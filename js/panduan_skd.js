/* Panduan singkat di halaman Materi SKD. Tautan memakai topik dan latihan yang sudah ada. */
window.PANDUAN_SKD = {
  TWK: {
    title: 'TWK · Ingat pembeda, jawab lebih cepat',
    intro: 'Untuk soal fakta, coba jawab sebelum membuka pembahasan. Ulangi pasangan yang masih tertukar besok dan tiga hari lagi. Untuk wacana, baca pertanyaan dulu, lalu cari kalimat pendukungnya.',
    topics: [
      {
        name: 'UUD 1945 · Pasangkan pasal dengan kata pemicu',
        method: 'Ingat jangkar 27–31: 27 warga negara, 28A–J HAM, 29 agama, 30 pertahanan dan keamanan, 31 pendidikan. Untuk lembaga, ingat 20A hak dan fungsi DPR, 22D DPD, 24A MA, 24B KY, 24C MK. Latih dua arah: dari pasal ke isi dan dari kasus ke pasal.',
        prompt: 'Bedakan Pasal 27 ayat (3) dengan Pasal 30 ayat (1). Lalu pilih lembaga yang menguji undang-undang terhadap UUD.',
        answer: '27(3) menyebut upaya pembelaan negara. 30(1) menyebut usaha pertahanan dan keamanan negara. MK menguji UU terhadap UUD. MA menguji peraturan di bawah UU terhadap UU. KY berkaitan dengan usulan pengangkatan hakim agung dan kehormatan serta perilaku hakim.',
        id: 'twk-uud-lengkap'
      },
      {
        name: 'Kata baku dan EYD · Latih pasangan yang sering tertukar',
        method: 'Ucapkan bentuk bakunya dari ingatan: praktik, risiko, izin, sekadar, analisis, kuitansi, silakan. Saat memilih antaropsi, lingkari bagian yang berubah. Kata depan “di” menunjukkan tempat, sedangkan awalan “di-” membentuk kata kerja pasif.',
        prompt: 'Perbaiki “Ijinnya di proses dikantor.”',
        answer: '“Izinnya diproses di kantor.” Bentuk dasar yang baku ialah izin. “Diproses” bisa diubah menjadi “memproses”, sementara “di kantor” menjawab pertanyaan “di mana?”.',
        id: 'twk-bahasa-lengkap'
      },
      {
        name: 'Sejarah · Susun urutan dan bedakan peran tokoh',
        method: 'Mulai dari 1908 (Budi Utomo) → 1928 (Sumpah Pemuda) → 1945 (kemerdekaan). Pecah 1945 jadi 1 Juni (pidato Soekarno tentang dasar negara), 22 Juni (Piagam Jakarta), 16 Agustus (Rengasdengklok), 17 Agustus (Proklamasi), 18 Agustus (PPKI mengesahkan UUD).',
        prompt: 'Siapa yang mengetik, menandatangani, dan membacakan teks Proklamasi?',
        answer: 'Sayuti Melik mengetik. Soekarno dan Mohammad Hatta menandatangani. Soekarno membacakan teks didampingi Hatta.',
        id: 'twk-sejarah-tanggal'
      },
      {
        name: 'Pancasila dan wacana · Temukan tindakan yang paling menentukan',
        method: 'Pisahkan unsur yang mirip: sila 2 menekankan martabat dan perlakuan manusiawi, sila 3 persatuan, sila 4 proses musyawarah, sila 5 hasil yang adil. Untuk ide pokok, pilih kalimat yang mencakup inti paragraf dan tetap setia pada informasi yang tersedia.',
        prompt: 'Warga bermusyawarah untuk menentukan pembagian bantuan berdasarkan kebutuhan. Bagaimana membedakan sila 4 dan sila 5?',
        answer: 'Jika yang ditanya proses pengambilan keputusan, fokusnya musyawarah (sila 4). Jika yang ditanya prinsip pembagian bantuan, fokusnya keadilan hasil (sila 5).',
        id: 'twk-kasus-hots-v38'
      },
      {
        name: 'Nasionalisme, integritas, dan bela negara · Cari tujuan utamanya',
        method: 'Cari petunjuk dari tindakan yang ditanya: kepentingan bangsa dan persatuan mengarah ke nasionalisme, kejujuran dan tanggung jawab ke integritas, sedangkan perlindungan negara dari ancaman mengarah ke bela negara. Satu kasus bisa memuat beberapa nilai.',
        prompt: 'Atasan meminta petugas mengubah angka capaian agar laporan terlihat baik. Indikator apa yang langsung diuji?',
        answer: 'Integritas. Pilihan yang menjaga data tetap benar dan menindaklanjuti tekanan melalui prosedur yang sesuai menjawab inti kasus.',
        id: 'twk-integritas-lengkap'
      }
    ]
  },
  TIU: {
    title: 'TIU · Mulai dari logika, pakai aljabar saat perlu',
    intro: 'Cari pola, gambar, atau satuan sederhana dulu. Kalau dalam 30–45 detik belum tahu langkah pertama, tandai dan kembali di putaran berikutnya.',
    topics: [
      {
        name: 'Analogi dan padanan kata · Uji satu kalimat penghubung',
        method: 'Ucapkan hubungan pasangan awal dalam kalimat yang spesifik, lalu pakai kalimat yang sama dengan arah yang sama untuk setiap opsi. Untuk sinonim atau antonim, uji kata dalam satu kalimat agar maknanya sesuai konteks.',
        prompt: 'Termometer : suhu = timbangan : ?',
        answer: 'Massa. Jembatannya “alat ini dipakai untuk mengukur …”. “Kilogram” adalah satuan, sedangkan “massa” adalah besaran yang diukur.',
        id: 'tiu-analogi-padanan-kasus-v25'
      },
      {
        name: 'Silogisme · Gambar himpunan atau ikuti panah',
        method: 'Gambar “semua A adalah B” sebagai A di dalam B. Untuk “jika P maka Q”, tarik P → Q. Kontraposisi yang sah ialah bukan Q → bukan P. Tunjukkan satu contoh yang memenuhi premis untuk menggugurkan kesimpulan yang terlalu luas.',
        prompt: 'Semua auditor teliti. Sebagian pegawai teliti. Apakah pasti sebagian pegawai adalah auditor?',
        answer: 'Belum pasti. Orang teliti dari kelompok pegawai bisa berada di luar kelompok auditor. Sebaliknya, jika seseorang tidak teliti, ia pasti bukan auditor menurut premis.',
        id: 'tiu-silogisme-kasus-v25'
      },
      {
        name: 'Analitis dan kecukupan data · Mulai dari batas paling ketat',
        method: 'Buat slot untuk urutan atau jadwal. Isi posisi pasti dan perlakukan “tepat sebelum” sebagai satu blok. Untuk kecukupan data, uji tiap pernyataan secara terpisah, baru gabungkan bila perlu. Dua hasil yang sama-sama mungkin berarti data belum cukup.',
        prompt: 'C tepat setelah D, A sebelum B, dan D di posisi 2 dari empat slot. Siapa di posisi 1?',
        answer: 'A. Blok D–C mengisi posisi 2–3. A dan B tersisa di 1 dan 4. Karena A sebelum B, A mengisi posisi 1.',
        id: 'tiu-analitis-kecukupan-v38'
      },
      {
        name: 'Berhitung dan P vs Q · Pakai patokan atau nilai uji',
        method: 'Bandingkan pecahan dengan patokan seperti ½, hitung diskon dalam basis 100, dan uji nilai yang sah dari domain soal. Untuk membuktikan “tidak dapat ditentukan”, cari dua nilai sah dengan hasil perbandingan berbeda. Untuk menyatakan “selalu”, cari alasan yang berlaku di seluruh domain.',
        prompt: 'Jika x > 0, bandingkan P = x² dan Q = x.',
        answer: 'Coba ½: P = ¼, lebih kecil dari Q. Coba 2: P = 4, lebih besar dari Q. Hubungan P dan Q tidak dapat ditentukan karena dua nilai yang sah memberi hasil berbeda.',
        id: 'tiu-perbandingan-kuantitatif-kasus-v25'
      },
      {
        name: 'Deret dan kotak angka · Selisih, kali/bagi, lalu selang-seling',
        method: 'Tulis selisih berurutan. Cek faktor kali/bagi bila pertumbuhan terlihat cepat. Jika pola bercampur, pisahkan posisi ganjil dan genap. Untuk kotak angka, uji aturan pada lebih dari satu baris atau kolom utuh sebelum mengisi bagian kosong.',
        prompt: '2, 10, 4, 13, 8, 16, …',
        answer: '16. Posisi ganjil 2, 4, 8, 16 dikali 2. Posisi genap 10, 13, 16 bertambah 3. Jadi angka 16 muncul dua kali berturut-turut.',
        id: 'tiu-6pola-deret-angka-v80'
      },
      {
        name: 'Soal cerita · Ubah cerita menjadi unit atau garis waktu',
        method: 'Kerja bersama: pilih total unit yang habis dibagi kedua waktu. Kecepatan: gambar fase sebelum berangkat bersama, saat berhenti, dan saat bergerak bersama. Susul: cek berapa jarak yang ditutup tiap jam. Usia: selisih tetap. Rata-rata: kembalikan ke jumlah total. Diskon beruntun: pakai harga setelah diskon pertama sebagai dasar diskon kedua.',
        prompt: 'A selesai dalam 6 hari, B dalam 3 hari. Berapa hari jika mereka bekerja bersama dengan laju tetap?',
        answer: 'Anggap pekerjaan punya 6 unit. A mengerjakan 1 unit per hari, B 2 unit per hari. Dalam sehari selesai 3 unit, sehingga 6 unit selesai dalam 2 hari.',
        id: 'tiu-6pola-soal-cerita-v80'
      },
      {
        name: 'Peluang dan himpunan · Gambar kasus yang mungkin',
        method: 'Gambar kotak pilihan, pohon kecil, atau Venn. Di Venn, isi bagian irisan dulu lalu kurangi bagian itu dari masing-masing kelompok. Untuk “minimal satu”, hitung peluang nol kejadian lalu kurangi dari 1 jika lebih sederhana.',
        prompt: 'Dari dua lemparan koin adil yang independen, berapa peluang muncul gambar minimal sekali?',
        answer: 'Empat hasil setara. Hanya angka–angka yang tidak punya gambar. Peluangnya 1 dikurangi ¼, yaitu ¾.',
        id: 'tiu-himpunan-peluang-kasus-v25'
      },
      {
        name: 'Aljabar dan pangkat · Buang bagian yang sama',
        method: 'Pada harga atau usia, tulis persamaan untuk setiap kondisi. Kurangi persamaan apabila ada bagian yang sama. Untuk pangkat sejenis, samakan basis sebelum menghitung. Misalnya 8³ dan 2⁹ sama karena 8 = 2³.',
        prompt: 'Dua pena dan satu buku Rp11.000. Satu pena dan satu buku Rp8.000. Berapa harga sebuah pena?',
        answer: 'Kedua belanja sama-sama memuat satu buku. Selisih belanja Rp3.000 berasal dari satu pena tambahan. Jadi sebuah pena Rp3.000.',
        id: 'tiu-sulit-v31'
      },
      {
        name: 'Geometri dan statistika · Pecah bentuk atau cari totalnya',
        method: 'Untuk luas arsiran, gambar ulang dan kurangi bagian yang kosong. Untuk rata-rata, cari total sebelum dan sesudah perubahan. Jika ukuran gambar atau data bertambah, cek besaran apa yang harus dibandingkan.',
        prompt: 'Rata-rata lima nilai 72. Setelah satu nilai ditambah, rata-rata enam nilai menjadi 75. Berapa nilai tambahannya?',
        answer: 'Naik 3 poin untuk lima nilai awal memerlukan 15 poin. Nilai tambahan perlu membawa 75 poin bagi dirinya sendiri dan 15 poin untuk kenaikan tadi. Hasilnya 90. Cek: 6 × 75 − 5 × 72 = 90.',
        id: 'tiu-numerik-terapan-v38'
      },
      {
        name: 'Figural · Lacak satu ciri setiap kali',
        method: 'Amati arah, posisi, jumlah, dan arsiran satu per satu. Saat ada putaran dan perpindahan sekaligus, eliminasi pilihan dari ciri termudah. Pada matriks, cek aturan pada baris atau kolom yang lengkap lebih dahulu.',
        prompt: 'Urutan panah ↑, →, ↓ disertai 1, 2, 3 titik. Ciri apa yang harus dimiliki gambar berikutnya?',
        answer: 'Panah ← dan 4 titik. Arah berputar 90° searah jarum jam, sementara titik bertambah satu. Opsi yang cocok pada satu ciri saja gugur.',
        id: 'tiu-figural-kasus-v25'
      }
    ]
  },
  TKP: {
    title: 'TKP · Bedakan dua pilihan terbaik',
    intro: 'Kenali kebutuhan utama, batas wewenang, dan risiko. Pilih tindakan yang bisa dilakukan, sesuai prosedur, dan memberi tindak lanjut yang jelas.',
    topics: [
      {
        name: 'Skor 5 vs 4 · Bandingkan dampak tindakannya',
        method: 'Untuk pelayanan, cek kepastian solusi bagi warga. Untuk jejaring dan sosial budaya, cek koordinasi serta inklusi. Untuk TIK, cek perlindungan data. Untuk profesionalisme, cek akuntabilitas. Untuk anti-radikalisme, periksa fakta dan tanggapi secara proporsional melalui jalur yang sesuai.',
        prompt: 'Sistem loket mati dan warga menunggu. Mana lebih kuat: memberi kabar gangguan atau memberi kabar sekaligus mengatur tindak lanjut yang sah?',
        answer: 'Pilihan kedua lebih kuat jika tindak lanjutnya sesuai SOP dan dapat dijalankan. Contohnya memberi perkiraan waktu, menjelaskan antrean, dan menawarkan penjadwalan ulang atau kanal layanan resmi yang tersedia.',
        id: 'tkp-profesional-lengkap'
      }
    ]
  }
};
