/* Latihan orisinal GOCPNS berdasarkan cakupan SKD TA 2026 (KepmenPANRB 674/2026). */
(function () {
  const kisi = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf';
  const uud = 'https://jdih.dpr.go.id/index/uu1945';
  const perda = 'https://peraturan.bpk.go.id/Download/28013/UU%20Nomor%2023%20Tahun%202014.pdf#page=126';
  const sejarah = 'https://setneg.go.id/baca/index/siaran_pers_merayakan_hari_lahir_pancasila_1_juni_2017_dengan_upacara_bendera_dan_pekan_pancasila_1';
  const eyd = 'https://ejaan.kemendikdasmen.go.id/eyd/penulisan-kata/kata-depan/';
  const kpk = 'https://aclc.kpk.go.id/aksi-informasi/Eksplorasi/20240402-yang-ditolak-yang-diterima-perihal-gratifikasi';
  const figural = 'tiu-figural-kasus-v25';
  const bahasa = 'twk-bahasa-lengkap';
  const pancasila = 'twk-pancasila-lengkap';

  // Petak gambar berisi arah panah, sudut titik, dan isi titik.
  function diagram(rows) {
    const cells = rows.map((row, y) => row.map((cell, x) => {
      const frame = '<rect width="60" height="60" rx="4" fill="#fff" stroke="#64748b"/>';
      const start = `<g transform="translate(${x * 64 + 2} ${y * 64 + 2})">${frame}`;
      if (cell === null) return `${start}<text x="30" y="39" font-family="sans-serif" font-size="28" text-anchor="middle" fill="#142535">?</text></g>`;
      const [arrow, corner, solid] = cell;
      const dot = [[11, 11], [49, 11], [49, 49], [11, 49]][corner];
      return `${start}
        <path d="M30 42V18M21 27l9-9 9 9" transform="rotate(${arrow * 90} 30 30)" fill="none" stroke="#142535" stroke-width="4"/>
        <circle cx="${dot[0]}" cy="${dot[1]}" r="4.5" fill="${solid ? '#142535' : '#fff'}" stroke="#142535" stroke-width="2"/>
      </g>`;
    }).join('')).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${64 * rows[0].length}" height="${64 * rows.length}" viewBox="0 0 ${64 * rows[0].length} ${64 * rows.length}">${cells}</svg>`;
  }
  const panel = cells => cells.map(cell => 'IMG:' + diagram([[cell]]));

  const twk = [
    {
      id: 'SKD-TWK-X9701', topicId: pancasila, sub: 'Empat Konsensus Kebangsaan · Sejarah Pancasila', source: sejarah,
      q: 'Panitia pameran memilih tiga label: usul dasar negara yang dipidatokan Soekarno, rumusan Panitia Sembilan, dan pengesahan UUD yang memuat rumusan final Pancasila. Urutan tanggal untuk ketiga label itu adalah…',
      options: ['29 Mei, 1 Juni, 17 Agustus 1945', '1 Juni, 17 Agustus, 18 Agustus 1945', '22 Juni, 1 Juni, 18 Agustus 1945', '1 Juni, 22 Juni, 18 Agustus 1945', '1 Juni, 22 Juni, 17 Agustus 1945'],
      ans: 3, trick: 'Ingat tiga kata kerja: mengusulkan, merumuskan, mengesahkan.',
      explanation: 'Pidato Soekarno berlangsung 1 Juni. Rumusan Panitia Sembilan dikenal sebagai Piagam Jakarta, 22 Juni. PPKI mengesahkan UUD pada 18 Agustus. Tanggal 17 Agustus adalah Proklamasi.'
    },
    {
      id: 'SKD-TWK-X9702', topicId: pancasila, sub: 'Empat Konsensus Kebangsaan · Penerapan Sila',
      q: 'Setelah bermusyawarah, panitia membagikan bantuan alat sekolah dengan mempertimbangkan jumlah anak dan kerugian tiap keluarga. Warga lain mengusulkan setiap keluarga menerima jumlah barang yang sama. Jika yang dinilai adalah dasar pembagian bantuan, alasan yang paling tepat adalah…',
      options: ['Sila kelima karena bantuan dialokasikan menurut kebutuhan yang bisa diperiksa.', 'Sila keempat karena asal usul keputusan menentukan keadilan pembagiannya.', 'Sila ketiga karena penggunaan satu aturan selalu menuntut jumlah bantuan yang sama.', 'Sila kedua karena semua keluarga perlu memperoleh jumlah barang yang sama.', 'Sila keempat karena pendapat mayoritas cukup sebagai dasar pembagian bantuan.'],
      ans: 0, trick: 'Pisahkan proses rapat dari alasan memilih jumlah alokasi.',
      explanation: 'Musyawarah mencerminkan proses pada sila keempat. Kata kunci pertanyaan adalah dasar pembagian. Alokasi yang sebanding dengan kebutuhan mencerminkan keadilan sosial pada sila kelima.'
    },
    {
      id: 'SKD-TWK-X9703', topicId: 'twk-uud-lengkap', sub: 'Empat Konsensus Kebangsaan · Kewenangan Lembaga', source: uud,
      q: 'Sebuah memo menyebut MK menangani semua sengketa antarlembaga. Kasus pertama adalah dua lembaga negara yang mempersoalkan siapa berwenang menjalankan tugas yang diberikan UUD. Kasus kedua adalah dua instansi yang mempersoalkan pembayaran berdasarkan kontrak sewa. Perbaikan memo yang tepat adalah…',
      options: ['Keduanya menjadi perkara MK karena melibatkan lembaga publik.', 'MK menangani kontrak sewa saja karena menyangkut penggunaan anggaran.', 'Kasus pertama merupakan sengketa perdata biasa karena tidak menguji undang-undang.', 'MK hanya berwenang apabila kedua kasus diajukan bersama pengujian undang-undang.', 'Kewenangan MK terkait kasus pertama karena objeknya kewenangan yang bersumber dari UUD.'],
      ans: 4, trick: 'Lihat sumber kewenangan yang dipersoalkan, lalu bedakan dari sekadar pihak yang bersengketa.',
      explanation: 'Menurut Pasal 24C ayat (1), MK menangani sengketa kewenangan lembaga negara jika kewenangannya diberikan oleh UUD. Fakta bahwa pihak dalam kontrak sewa adalah instansi publik tidak menjadikan pembayaran kontrak sebagai sengketa kewenangan konstitusional.'
    },
    {
      id: 'SKD-TWK-X9704', topicId: 'twk-uud-lengkap', sub: 'Empat Konsensus Kebangsaan · HAM', source: uud,
      q: 'Lembaga seleksi menyediakan pembaca layar saat tes pengetahuan, dengan soal dan standar kelulusan yang sama. Kebijakan itu dipersoalkan karena sarana peserta dianggap harus identik. Argumen konstitusional yang paling langsung menjawab keberatan tersebut adalah…',
      options: ['Pasal 27 ayat (2) mewajibkan pemberian pekerjaan setelah mengikuti seleksi.', 'Pasal 28H ayat (2) membenarkan kemudahan untuk membuka kesempatan yang setara.', 'Pasal 28F membuat setiap informasi seleksi dapat diakses tanpa batas.', 'Pasal 28J mewajibkan semua peserta menggunakan perangkat yang seragam.', 'Pasal 31 ayat (2) menetapkan pembiayaan seluruh jenis seleksi sebagai kewajiban negara.'],
      ans: 1, trick: 'Tentukan apakah yang berubah adalah kesempatan mengikuti tes atau standar kelulusan.',
      explanation: 'Pembaca layar membuka akses bagi peserta yang menghadapi hambatan. Standar kelulusan tetap sama. Prinsip kemudahan untuk mendapatkan kesempatan setara diatur dalam Pasal 28H ayat (2).'
    },
    {
      id: 'SKD-TWK-X9705', topicId: 'twk-otda-hierarki', sub: 'Empat Konsensus Kebangsaan · Otonomi Daerah', source: perda,
      q: 'Bupati ingin menetapkan rancangan Perda pengelolaan sampah. DPRD telah menerima draf untuk dibahas, tetapi belum menyetujui isinya. Sebelum penetapan, langkah apa yang harus ada untuk memenuhi tata pembentukan Perda?',
      options: ['Bupati menyerahkan persetujuan materi Perda kepada dinas pengusul.', 'Gubernur dan DPRD provinsi menyetujui materi sebagai pengganti DPRD kabupaten.', 'DPRD kabupaten dan bupati membahas serta menyetujui rancangan bersama.', 'Bupati menerbitkan rancangan dengan format Peraturan Bupati untuk mengesahkan Perdanya.', 'DPRD kabupaten menyetujui rancangan secara terpisah tanpa pembahasan bersama bupati.'],
      ans: 2, trick: 'Bedakan siapa yang mengusulkan, siapa yang menyetujui, dan siapa yang menetapkan.',
      explanation: 'Pasal 236 dan 241 UU Pemerintahan Daerah menempatkan DPRD dan kepala daerah sebagai pihak yang membahas rancangan dan memberi persetujuan bersama. Penetapan oleh kepala daerah dilakukan sesudah tahap tersebut.'
    },
    {
      id: 'SKD-TWK-X9706', topicId: 'twk-nkri-lengkap', sub: 'Nasionalisme · Bhinneka Tunggal Ika',
      q: 'Pusat layanan di daerah perbatasan melayani warga yang menggunakan tiga bahasa sehari-hari. Sebagian petugas ingin memberi prosedur berbeda untuk setiap kelompok demi mempercepat antrean. Langkah mana yang paling menjaga persatuan sekaligus akses yang setara?',
      options: ['Pertahankan bahasa Indonesia sebagai bahasa resmi, lalu sediakan penerjemahan pendamping dengan standar layanan seragam.', 'Gunakan tiga prosedur yang berbeda, masing-masing diputuskan tokoh dari kelompok bahasa terkait.', 'Layani semua dengan penjelasan tertulis yang sama, lalu minta pemohon mencari penerjemah sendiri.', 'Gunakan hanya bahasa kelompok terbanyak agar seluruh pemohon mengikuti satu cara komunikasi.', 'Serahkan warga yang kesulitan bahasa kepada unit lain meskipun jenis permohonannya sama.'],
      ans: 0, trick: 'Cari pilihan yang menjaga standar bersama sambil membuka akses.',
      explanation: 'Persatuan diwujudkan lewat tujuan dan prosedur yang berlaku setara. Penjelasan pendamping memperluas akses tanpa menjadikan identitas bahasa sebagai pembeda hak pemohon.'
    },
    {
      id: 'SKD-TWK-X9707', topicId: 'twk-bela-negara-lengkap', sub: 'Bela Negara · Ancaman Nonmiliter',
      q: 'Beredar pesan palsu yang mengarahkan warga untuk meninggalkan pos distribusi bantuan dan berkumpul di lokasi lain. Tim relawan diminta menjaga layanan bagi warga tanpa memicu kepanikan. Tindakan yang paling tepat mencerminkan bela negara dalam kasus ini adalah…',
      options: ['Menunggu pesan berhenti beredar sambil tetap melayani warga yang datang ke pos lama.', 'Meminta semua grup warga ditutup selama distribusi berlangsung agar tidak muncul pesan baru.', 'Membuat pesan tandingan yang sama mendesak tanpa memeriksa lokasi distribusi.', 'Memastikan informasi ke posko, lalu menyebarkan koreksi dan kanal resmi kepada warga.', 'Meneruskan pesan asli dan meminta setiap warga menilai sendiri keasliannya.'],
      ans: 3, trick: 'Tentukan ancaman utama dan upaya warga yang menjaga kepentingan umum.',
      explanation: 'Informasi palsu bisa menghambat distribusi. Verifikasi ke pengelola layanan dan koreksi melalui kanal yang dapat diperiksa mengurangi dampak sambil menjaga koordinasi warga.'
    },
    {
      id: 'SKD-TWK-X9708', topicId: 'twk-integritas-lengkap', sub: 'Integritas · Gratifikasi', source: kpk,
      q: 'Ketika tenggat penilaian kualitas pekerjaan belum selesai, penyedia mengirim bingkisan ke meja pemeriksa. Pengirim sudah pergi dan pengembalian saat itu tidak dimungkinkan. Tindakan pemeriksa yang paling menjaga integritas penilaian adalah…',
      options: ['Membagi bingkisan kepada tim agar tidak menjadi keuntungan satu orang.', 'Menyimpan bingkisan di ruang kerja sembari menunggu penilaian selesai sebelum bertindak.', 'Meminta penyedia menggantinya dengan dukungan untuk kegiatan kantor.', 'Menyerahkan bingkisan kepada petugas lain tanpa membuat catatan penerimaan.', 'Mencatat penerimaan, menjaga bingkisan, dan menempuh prosedur pelaporan gratifikasi.'],
      ans: 4, trick: 'Hubungkan pemberi, keputusan yang belum selesai, dan jejak pelaporan.',
      explanation: 'Penyedia berkepentingan pada penilaian pemeriksa. Karena penolakan langsung tidak mungkin, dokumentasi dan pelaporan melalui prosedur yang berlaku menjaga akuntabilitas. Membagi atau mengalihkan bingkisan tidak menghapus benturan kepentingan.'
    },
    {
      id: 'SKD-TWK-X9709', topicId: bahasa, sub: 'Bahasa Indonesia · EYD V', source: eyd,
      q: 'Redaksi instansi perlu memilih satu kalimat pengumuman yang menuliskan kata depan dan imbuhan dengan benar. Kalimat mana yang siap diterbitkan?',
      options: ['Berkas di pindai di ruang arsip sebelum diserahkan ke petugas.', 'Berkas dipindai di ruang arsip sebelum diserahkan ke petugas.', 'Berkas dipindai diruang arsip sebelum diserahkan ke petugas.', 'Berkas dipindai di ruang arsip sebelum di serahkan ke petugas.', 'Berkas dipindai di ruang arsip sebelum diserahkan kepetugas.'],
      ans: 1, trick: 'Uji apakah kata setelah di menyatakan tempat atau tindakan.',
      explanation: 'Dipindai dan diserahkan adalah kata kerja pasif sehingga penulisannya serangkai. Di ruang arsip dan ke petugas menyatakan tempat atau tujuan sehingga kata depannya ditulis terpisah.'
    },
    {
      id: 'SKD-TWK-X9710', topicId: bahasa, sub: 'Bahasa Indonesia · Simpulan Wacana',
      q: 'Tiga loket mencoba layanan janji temu. Waktu tunggu turun di dua loket. Di loket ketiga, waktu tunggu tetap karena setengah pemohon datang di luar jam janji. Setelah petugas mengirim pengingat waktu, loket ketiga juga mulai membaik. Simpulan manakah yang paling sesuai dengan informasi itu?',
      options: ['Layanan janji temu berhasil di semua tempat segera setelah diterapkan.', 'Pengingat waktu dapat menggantikan sistem janji temu di semua jenis layanan.', 'Penjadwalan berpotensi mengurangi waktu tunggu ketika pemohon dapat mengikuti jam yang ditetapkan.', 'Waktu tunggu membaik semata-mata karena jumlah petugas di tiga loket bertambah.', 'Semua pemohon yang tiba di luar jadwal selalu memperpanjang antrean.'],
      ans: 2, trick: 'Cocokkan cakupan simpulan dengan kondisi yang benar-benar diamati.',
      explanation: 'Perbaikan tampak ketika jadwal digunakan dengan lebih baik. Teks tidak menyebut penambahan petugas atau menjamin hasil yang sama di semua lokasi.'
    }
  ];

  const tiu = [
    {
      id: 'SKD-TIU-X9701', topicId: 'tiu-silogisme-kasus-v25', sub: 'Verbal - Silogisme',
      q: 'Setiap dokumen yang ditayangkan sudah disunting. Setiap dokumen yang disunting telah lolos pemeriksaan identitas atau mendapat pengecualian tertulis. Sebagian laporan baru gagal pemeriksaan identitas dan tidak mendapat pengecualian tertulis. Kesimpulan yang pasti benar adalah…',
      options: ['Semua laporan baru tidak dapat ditayangkan.', 'Semua dokumen yang diperiksa identitasnya sudah ditayangkan.', 'Sebagian laporan baru tidak ditayangkan.', 'Sebagian dokumen yang ditayangkan tidak disunting.', 'Sebagian laporan baru tetap mendapat pengecualian tertulis.'],
      ans: 2, trick: 'Telusuri syarat dari akibat ke awal ketika kedua alternatif gagal.',
      explanation: 'Dokumen yang gagal pemeriksaan dan tidak mendapat pengecualian tidak memenuhi syarat untuk disunting. Karena penyuntingan adalah syarat tayang, laporan yang dimaksud pada premis ketiga tidak ditayangkan.'
    },
    {
      id: 'SKD-TIU-X9702', topicId: 'tiu-penalaran-induktif', sub: 'Verbal - Penalaran Induktif',
      q: 'Empat kantor memakai formulir pemohon yang lebih singkat. Kesalahan isian turun. Pada minggu yang sama, tiap kantor juga menugaskan pendamping di ruang tunggu. Data tambahan mana yang paling kuat untuk menguji apakah formulir singkat sendiri mengurangi kesalahan isian?',
      options: ['Bandingkan jumlah penerbitan berkas empat kantor dengan rata-rata nasional.', 'Tanyakan apakah petugas lebih menyukai formulir singkat daripada yang lama.', 'Hitung jumlah pemohon yang menerima pendampingan pada minggu perubahan.', 'Bandingkan persepsi warga terhadap formulir baru di empat kantor tersebut.', 'Bandingkan kelompok dengan pendampingan setara yang memakai formulir lama dan singkat secara acak.'],
      ans: 4, trick: 'Tahan perubahan kedua agar pengaruh perubahan pertama bisa dipisahkan.',
      explanation: 'Pendampingan adalah penjelasan alternatif. Menyamakan pendampingan sambil membedakan jenis formulir secara acak membantu memisahkan efek formulir dari faktor lain.'
    },
    {
      id: 'SKD-TIU-X9703', topicId: 'tiu-logika-analitis', sub: 'Verbal - Penalaran Analitis',
      q: 'Enam berkas A–F diperiksa satu per hari, dari Senin hingga Sabtu. B tepat sebelum D. Ada tepat satu hari di antara A dan C, dengan A lebih dulu. E diperiksa setelah C. D tidak boleh Sabtu, dan F diperiksa Kamis. Berkas apa yang harus diperiksa hari Rabu?',
      options: ['Berkas A', 'Berkas B', 'Berkas C', 'Berkas D', 'Berkas E'],
      ans: 0, trick: 'Bentuk blok B–D, lalu cek ruang yang tersisa untuk A, C, dan E.',
      explanation: 'Pasangan A–C berjarak dua hari. C tidak bisa Sabtu karena E harus sesudahnya, dan C tidak bisa Kamis karena ada F. Jika A Senin dan C Rabu, slot tersisa Selasa, Jumat, dan Sabtu, sehingga blok B–D hanya cocok di Jumat–Sabtu, padahal D dilarang Sabtu. Maka A Rabu dan C Jumat. Urutannya B, D, A, F, C, E.'
    },
    {
      id: 'SKD-TIU-X9704', topicId: 'tiu-pecahan-persen-kasus-v25', sub: 'Numerik - Berhitung',
      q: 'Suatu anggaran dikurangi 1/6 dari nilai awal. Dari sisa itu, 2/5 digunakan. Saldo akhir Rp84 juta. Berapa selisih rupiah antara pengurangan pertama dan jumlah yang digunakan setelahnya?',
      options: ['Rp21 juta', 'Rp24 juta', 'Rp26 juta', 'Rp28 juta', 'Rp32 juta'],
      ans: 3, trick: 'Pilih total bagian yang membuat pembagian tahap pertama dan kedua sama-sama mudah.',
      explanation: 'Ambil 30 bagian. Dipotong 5, sisa 25. Yang digunakan 10, saldo 15. Selisih kedua pengeluaran adalah 5 bagian, sepertiga dari saldo. Jadi selisih Rp28 juta.',
      studyHint: {
        rule: 'Pakai bagian yang mudah dibagi, lalu lacak sisa setelah setiap tahap.',
        example: 'Contoh: dari 24 bagian, kurangi 1/4. Lalu habiskan 1/3 dari sisa.',
        steps: ['Potongan pertama 6 bagian, jadi sisa 18.', 'Sepertiga dari 18 adalah 6, sehingga saldo 12.'],
        formula: 'Saldo = nilai awal × (1 − potongan pertama) × (1 − potongan kedua terhadap sisa).'
      }
    },
    {
      id: 'SKD-TIU-X9705', topicId: 'tiu-6pola-deret-angka-v80', sub: 'Numerik - Deret Angka',
      q: 'Deret berbunyi 9, 81, 14, 27, 22, 9, 33, 3, X, Y. Berapa nilai X − Y?',
      options: ['44', '45', '46', '47', '48'],
      ans: 2, trick: 'Pisahkan angka yang berada pada posisi ganjil dan genap.',
      explanation: 'Ganjil: 9, 14, 22, 33 naik 5, 8, 11, lalu 14 menjadi 47. Genap: 81, 27, 9, 3 dibagi 3 setiap langkah menjadi 1. Selisihnya 46.',
      studyHint: {
        rule: 'Jika naik dan turun bergantian, uji pola untuk setiap dua langkah.',
        example: 'Coba 1, 64, 3, 32, 6, 16, 10, 8.',
        steps: ['Ganjil naik 2, 3, 4. Berikutnya naik 5 menjadi 15.', 'Genap dibagi 2. Berikutnya 4.'],
        formula: ''
      }
    },
    {
      id: 'SKD-TIU-X9706', topicId: 'tiu-perbandingan-kuantitatif-kasus-v25', sub: 'Numerik - Perbandingan Kuantitatif',
      q: 'Untuk setiap bilangan real x dengan −3 < x < −1, tetapkan P = (x + 1)² dan Q = (x − 1)² − 8. Pernyataan yang benar adalah…',
      options: ['P selalu lebih besar.', 'P dan Q selalu sama.', 'P selalu lebih kecil.', 'P hanya bisa lebih kecil atau sama dengan Q.', 'Hubungan bisa berbalik di dalam selang.'],
      ans: 4, trick: 'Coba nilai mudah di dua sisi titik tempat kuadratnya seimbang.',
      explanation: 'Coba x = −2,5. P = 2,25 dan Q = 4,25. Coba x = −1,5. P = 0,25 dan Q = −1,75. Karena tanda perbandingan berbalik, hubungan berubah di dalam domain. Jika perlu, P − Q = 4x + 8, yang berganti tanda di x = −2.',
      studyHint: {
        rule: 'Cari dua nilai yang memenuhi batas. Jika jawabannya berbalik, satu hubungan tetap sudah gugur.',
        example: 'Bandingkan t² dan t untuk 0 < t < 2.',
        steps: ['Saat t = 1/2, kuadratnya 1/4, lebih kecil.', 'Saat t = 3/2, kuadratnya 9/4, lebih besar.'],
        formula: 'P − Q = 0 menandai nilai batas ketika kedua besaran sama.'
      }
    },
    {
      id: 'SKD-TIU-X9707', topicId: 'tiu-6pola-soal-cerita-v80', sub: 'Numerik - Soal Cerita',
      q: 'Dua mobil berangkat dari ujung rute berjarak 216 km dan saling mendekat. A berangkat pukul 07.00 dengan laju 48 km/jam. B berangkat pukul 07.30 dengan laju 60 km/jam. A berhenti pukul 08.00–08.30, lalu kembali melaju. Pukul berapa keduanya bertemu?',
      options: ['08.50', '09.30', '09.40', '09.50', '10.00'],
      ans: 1, trick: 'Tandai perubahan keadaan. Hitung sisa ketika A mulai jalan lagi.',
      explanation: 'Sampai 08.30, A aktif 1 jam dan menempuh 48 km. B aktif 1 jam dan menempuh 60 km. Sisa 216 − 48 − 60 = 108 km. Saat keduanya aktif, jarak tertutup 108 km/jam, jadi mereka bertemu pukul 09.30.'
    },
    {
      id: 'SKD-TIU-X9708', topicId: figural, sub: 'Figural - Serial',
      q: 'Perhatikan empat petak. Petak mana yang paling sesuai untuk melanjutkan seri?',
      img: diagram([[[0, 0, true], [3, 1, true], [2, 2, false], [1, 3, false]]]),
      options: panel([[0, 0, true], [0, 1, true], [3, 0, true], [0, 0, false], [1, 3, true]]),
      ans: 0, trick: 'Catat arah panah, posisi titik, dan isi titik pada tiga baris terpisah.',
      explanation: 'Panah berputar 90° berlawanan arah jarum jam tiap petak. Titik maju satu sudut searah jarum jam, sementara isinya berganti setelah tiap dua petak. Petak berikutnya berpanah ke atas dengan titik hitam di kiri atas.'
    },
    {
      id: 'SKD-TIU-X9709', topicId: figural, sub: 'Figural - Analogi',
      q: 'Dua petak pertama membentuk pasangan. Petak ketiga harus diubah dengan aturan yang sama. Petak hasilnya adalah…',
      img: diagram([[[0, 0, true], [0, 1, false], [1, 2, false]]]),
      options: panel([[1, 3, true], [3, 2, false], [3, 3, false], [3, 3, true], [0, 0, true]]),
      ans: 3, trick: 'Bandingkan gerakan titik dan arah panah, lalu periksa isi titik.',
      explanation: 'Pada pasangan awal, sisi kiri berpindah ke kanan sementara bagian atas tetap di atas. Titik juga berubah dari hitam ke kosong. Cerminkan petak ketiga pada sumbu vertikal sehingga panah ke kiri dan titik ke kiri bawah, lalu isi titik menjadi hitam.'
    },
    {
      id: 'SKD-TIU-X9710', topicId: figural, sub: 'Figural - Penalaran Matriks',
      q: 'Uji keteraturan pada baris dan kolom. Petak mana yang mengisi sudut kanan bawah?',
      img: diagram([
        [[0, 0, true], [1, 1, false], [2, 2, true]],
        [[3, 2, false], [0, 3, true], [1, 0, false]],
        [[2, 0, true], [3, 1, false], null]
      ]),
      options: panel([[0, 2, false], [2, 2, true], [0, 2, true], [0, 1, true], [3, 3, false]]),
      ans: 2, trick: 'Ikuti tiap unsur sendiri-sendiri, lalu cek hasilnya dari arah lain.',
      explanation: 'Ke kanan, panah berputar 90° searah jarum jam dan titik maju satu sudut. Ke bawah, panah berputar 90° berlawanan arah dan titik pindah ke sudut berseberangan. Isi titik selang-seling pada baris maupun kolom. Hasilnya panah ke atas dan titik hitam di kanan bawah.'
    }
  ];

  const tkp = [
    {
      id: 'SKD-TKP-X9701', topicId: 'tkp-pelayanan-lengkap', sub: 'Pelayanan Publik',
      q: 'Nomor antrean digital berhenti berfungsi menjelang jam penutupan. Beberapa pemohon sudah menunggu, dan seorang warga sulit berdiri lama. Anda bertugas di loket dan berwenang memakai antrean manual sementara. Tindakan terbaik adalah…',
      options: ['Alihkan ke antrean manual sesuai urutan lama, sediakan tempat duduk, lalu panggil warga bergiliran.', 'Jelaskan gangguan, sediakan tempat duduk bagi warga tersebut, dan minta tim sistem memperkirakan waktu pemulihan.', 'Mulai antrean manual dengan nomor baru berdasarkan urutan warga yang paling dekat dengan meja petugas.', 'Dahulukan pemohon yang mudah diproses sambil meminta warga lain tetap menunggu pemulihan sistem.', 'Minta warga kembali pada hari kerja berikutnya dan bagikan tata cara pengambilan nomor baru.'],
      scores: [5, 4, 3, 2, 1], trick: 'Jaga layanan, urutan warga, dan kebutuhan akses dalam satu keputusan.',
      explanation: 'Skor 5 memakai solusi yang memang diizinkan, memulihkan layanan, dan menjaga urutan. Skor 4 membantu warga dan mengomunikasikan gangguan, tetapi belum memanfaatkan antrean manual untuk melanjutkan layanan.'
    },
    {
      id: 'SKD-TKP-X9702', topicId: 'tkp-jejaring-lengkap', sub: 'Jejaring Kerja',
      q: 'Besok pagi dua unit harus menyerahkan data gabungan. Masing-masing memakai definisi berbeda untuk kolom pemohon aktif. Angka akan bias jika langsung digabung. Anda menjadi penghubung kedua unit. Apa langkah terbaik?',
      options: ['Minta kedua unit mengirim definisi secara tertulis dan sampaikan perbedaan kepada pimpinan sebelum tenggat.', 'Temukan definisi yang disepakati, uji pemetaan pada sampel bersama, lalu tentukan penanggung jawab koreksi.', 'Rapikan format kedua berkas dan beri penanda pada nilai yang masih meragukan sebelum digabung.', 'Pilih definisi yang dipakai oleh unit dengan jumlah data terbesar agar laporan cepat diselesaikan.', 'Biarkan tiap unit mengirim angka masing-masing dan tunda pembahasan definisi sampai evaluasi bulanan.'],
      scores: [4, 5, 3, 2, 1], trick: 'Cari solusi yang menyelesaikan perbedaan definisi dan membagi tanggung jawab.',
      explanation: 'Skor 5 menyepakati definisi, menguji apakah hasilnya seragam, dan memberi pemilik tindak lanjut. Skor 4 mendokumentasikan perbedaan, tetapi belum berusaha menyelesaikannya bersama.'
    },
    {
      id: 'SKD-TKP-X9703', topicId: 'tkp-sosbud-lengkap', sub: 'Sosial Budaya',
      q: 'Agenda konsultasi hanya bisa memakai satu ruang di kantor. Jam yang dipilih berulang kali bertepatan dengan kegiatan kelompok tertentu, sehingga pandangan mereka jarang terdengar. Perubahan apa yang paling tepat?',
      options: ['Sediakan formulir masukan terpisah, rangkum isinya, dan bagikan rangkuman setelah keputusan rapat selesai.', 'Minta kelompok tersebut menunjuk wakil yang selalu dapat hadir pada jadwal yang sudah berlaku.', 'Sepakati pilihan waktu dengan peserta, lalu samakan pertanyaan dan bobot masukan pada tiap sesi.', 'Pertahankan jadwal dan adakan sesi tambahan untuk kelompok itu sebelum keputusan diambil.', 'Utamakan jadwal kelompok yang konsisten hadir agar pelaksanaan konsultasi tetap efisien.'],
      scores: [3, 2, 5, 4, 1], trick: 'Periksa apakah warga mendapat pengaruh yang setara atas keputusan.',
      explanation: 'Skor 5 melibatkan peserta menentukan akses dan menyamakan standar masukan. Skor 4 menyediakan kesempatan tambahan sebelum keputusan, tetapi jadwal utama tetap ditentukan tanpa membahas hambatan bersama.'
    },
    {
      id: 'SKD-TKP-X9704', topicId: 'tkp-tik-lengkap', sub: 'Adaptasi Teknologi Informasi dan Komunikasi',
      q: 'Tim ingin memakai alat AI yang belum disetujui kantor untuk merangkum berkas pengaduan berisi identitas pemohon. Rangkuman harus selesai hari ini. Pengerjaan manual baru bisa selesai besok, sedangkan kantor punya alat internal yang disetujui untuk berkas itu. Apa tindakan terbaik?',
      options: ['Hilangkan nama dari berkas, lalu masukkan isinya ke alat eksternal agar hasilnya dapat dibandingkan.', 'Ajukan permintaan persetujuan untuk alat eksternal dan hentikan peringkasan sampai menerima jawaban.', 'Gunakan alat internal untuk membuat ringkasan, lalu distribusikan hasilnya ke seluruh grup kantor.', 'Pakai alat internal dengan akses terbatas, cocokkan hasil dengan sumber, dan catat koreksinya.', 'Susun rangkuman manual dengan akses terbatas dan verifikasi hasil sebelum mengirimnya esok pagi.'],
      scores: [1, 2, 3, 5, 4], trick: 'Tanya apakah data, akses, dan akurasi terjaga sekaligus.',
      explanation: 'Skor 5 memenuhi tenggat dengan alat yang diizinkan, membatasi akses, dan memeriksa hasil. Skor 4 tetap aman dan akurat, tetapi tidak memanfaatkan alat internal yang tersedia untuk mempercepat pekerjaan.'
    },
    {
      id: 'SKD-TKP-X9705', topicId: 'tkp-profesional-lengkap', sub: 'Profesionalisme',
      q: 'Dua jam sebelum laporan rutin dikirim, Anda menemukan duplikasi kecil yang mengubah jumlah penerima layanan. Anda memiliki daftar sumber dan bisa memperbaiki angka tepat waktu. Rekan menyarankan agar cukup dikoreksi bulan depan. Langkah terbaik adalah…',
      options: ['Sesuaikan angka akhir berdasarkan perkiraan rata-rata agar hasilnya tidak menyimpang jauh.', 'Kirim laporan tepat waktu dan masukkan selisih sebagai catatan berikutnya setelah sumber diperiksa.', 'Sampaikan temuan kepada rekan serta simpan berkas pekerjaan sebelum mengirim laporan yang sudah disiapkan.', 'Verifikasi duplikasi pada sumber dan laporkan perbedaannya kepada penanggung jawab sebelum tenggat.', 'Verifikasi sumber, koreksi angka, catat perubahan, dan kirim versi tervalidasi melalui jalur persetujuan.'],
      scores: [1, 2, 3, 4, 5], trick: 'Jika koreksi masih bisa dilakukan, perhatikan hasil akhir dan keterlacakan.',
      explanation: 'Skor 5 memperbaiki angka dalam versi yang benar-benar akan dipakai dan menjaga jejak perubahan. Skor 4 memastikan masalah diketahui, tetapi belum menuntaskan koreksi yang bisa dikerjakan sebelum tenggat.'
    },
    {
      id: 'SKD-TKP-X9706', topicId: 'tkp-radikal-lengkap', sub: 'Anti Radikalisme',
      q: 'Dalam kegiatan lintas komunitas, muncul unggahan yang mengajak warga mengucilkan kelompok tertentu. Anda menjadi penanggung jawab forum publik. Belum jelas siapa yang membuat unggahan itu dan sebagian orang mulai menyebarkannya kembali. Apa respons terbaik?',
      options: ['Cek isi dan dampaknya, tegakkan aturan forum, lalu koordinasikan tindak lanjut melalui jalur resmi.', 'Hentikan penyebaran di kanal forum dan sampaikan bahwa semua warga berhak mengikuti kegiatan secara setara.', 'Tunda kegiatan lintas komunitas untuk memberi waktu sampai pembicaraan warga mereda dengan sendirinya.', 'Tanggapi unggahan tersebut di forum terbuka agar pengirim menjelaskan pandangannya kepada peserta.', 'Teruskan unggahan kepada peserta forum untuk meminta bantuan menebak siapa yang menyusunnya.'],
      scores: [5, 4, 3, 2, 1], trick: 'Tanggapi perilaku yang terverifikasi sambil menjaga hak semua kelompok.',
      explanation: 'Skor 5 menekan penyebaran, melindungi peserta, dan menindaklanjuti berdasarkan informasi yang diperiksa. Skor 4 menjaga forum dengan cepat, tetapi belum mengupayakan verifikasi dan koordinasi untuk menangani sumber gangguan.'
    },
    {
      id: 'SKD-TKP-X9707', topicId: 'tkp-pelayanan-lengkap', sub: 'Pelayanan Publik',
      q: 'Pemohon mendapat dua pesan berbeda mengenai tenggat koreksi dokumen. Catatan sistem bisa diperiksa hari ini. Pemohon cemas harus mengulang pendaftaran. Anda dapat membantu memeriksa, tetapi hanya pejabat berwenang yang menetapkan perubahan tenggat. Respons terbaik adalah…',
      options: ['Jelaskan tenggat standar dan berikan kanal pengaduan resmi jika pemohon ingin mengajukan keberatan.', 'Periksa status di sistem, jelaskan pilihan yang sah, lalu bantu ajukan ke pejabat berwenang.', 'Sampaikan bahwa persoalan akan diperiksa, lalu arahkan pemohon ke meja informasi untuk mencari nomor perkara.', 'Tambah tenggat sementara agar pemohon tenang dan konsultasikan kewenangannya di kemudian hari.', 'Minta pemohon mengikuti pesan yang paling baru lalu ajukan kembali apabila koreksinya ditolak.'],
      scores: [4, 5, 3, 1, 2], trick: 'Cari bantuan yang langsung memecahkan masalah di dalam batas wewenang.',
      explanation: 'Skor 5 memperjelas bukti individual, memberi opsi yang sah, dan mengantar tindak lanjut. Skor 4 memberi informasi dan jalur formal, tetapi tidak memanfaatkan akses untuk memeriksa ketidaksesuaian pesan.'
    },
    {
      id: 'SKD-TKP-X9708', topicId: 'tkp-jejaring-lengkap', sub: 'Jejaring Kerja',
      q: 'Tim lapangan memberi kabar bahwa sebagian hasil survei harus diulang. Tim pengolah sudah menyiapkan laporan dari data awal. Keduanya saling menyalahkan dalam grup dan tenggat tidak bisa digeser. Apa yang Anda lakukan sebagai koordinator?',
      options: ['Minta tiap tim memeriksa data sendiri dan mengirim catatan untuk Anda satukan pada akhir hari.', 'Tegaskan bahwa tim lapangan bertanggung jawab memperbaiki semua data sebelum tim pengolah melanjutkan.', 'Pisahkan entri terdampak dari data yang sah, sepakati peran dan tenggat koreksi, lalu cek hasil bersama.', 'Pertemukan kedua tim, sepakati sumber data yang dipakai, dan minta laporan singkat setiap beberapa jam.', 'Usulkan laporan tetap memakai data awal dengan keterangan bahwa sebagian hasil diperiksa bulan berikutnya.'],
      scores: [3, 2, 5, 4, 1], trick: 'Tentukan bagian yang bisa berjalan, siapa yang memperbaiki, dan cara memeriksa.',
      explanation: 'Skor 5 menjalankan pekerjaan yang sah sambil mengatur koreksi yang jelas dan pemeriksaan silang. Skor 4 memperbaiki komunikasi, tetapi belum membagi entri dan peran koreksi secara operasional.'
    },
    {
      id: 'SKD-TKP-X9709', topicId: 'tkp-tik-lengkap', sub: 'Adaptasi Teknologi Informasi dan Komunikasi',
      q: 'Tautan dokumen internal sempat dapat dibuka oleh siapa saja. Anda berwenang mengubah izin berbagi, tetapi penilaian dampak harus dilakukan tim yang ditunjuk. Apa tindakan pertama yang paling tepat?',
      options: ['Minta perangkat TI memeriksa tautan, lalu batasi akses setelah mendapat balasan.', 'Hapus dokumen agar tidak dapat dilihat lagi, lalu minta pengirim menyiapkan salinan baru.', 'Kirim pengumuman ke semua pengguna agar tidak membukanya sebelum penyebab diketahui.', 'Batasi izin segera, simpan catatan waktu dan akses, lalu laporkan melalui kanal penanganan.', 'Batasi izin segera dan hubungi pemilik dokumen untuk memastikan orang yang berhak tetap dapat membukanya.'],
      scores: [3, 1, 2, 5, 4], trick: 'Utamakan menghentikan paparan dan pertahankan bukti untuk tindak lanjut.',
      explanation: 'Skor 5 memutus paparan sekaligus menjaga informasi yang diperlukan tim berwenang. Skor 4 membatasi akses dan menjaga kesinambungan kerja, tetapi belum menyediakan jejak kejadian dan eskalasi.'
    },
    {
      id: 'SKD-TKP-X9710', topicId: 'tkp-profesional-lengkap', sub: 'Profesionalisme',
      q: 'Saat memeriksa dokumen seleksi, Anda mengenali nama kerabat dekat. Penilaian memakai rubrik tertulis dan semua skor harus dimasukkan hari ini. Penanggung jawab dapat menunjuk pemeriksa pengganti. Langkah yang paling tepat adalah…',
      options: ['Beri skor sesuai rubrik dan hapus nama pemohon dari catatan pribadi sebelum menyerahkannya.', 'Minta rekan membaca skor setelah Anda menilai, lalu tambahkan keterangannya ke laporan.', 'Serahkan berkas ke rekan dan jelaskan secara pribadi mengapa Anda memilih untuk tidak memeriksanya.', 'Ungkap hubungan kepada penanggung jawab dan minta arahan tertulis sebelum memasukkan skor.', 'Ungkap konflik, hentikan penilaian berkas, dan ajukan pemeriksa pengganti melalui jalur resmi.'],
      scores: [1, 2, 3, 4, 5], trick: 'Cari tindak lanjut yang melindungi objektivitas dan tetap mengikuti alur resmi.',
      explanation: 'Skor 5 segera menghentikan keterlibatan dan menyelesaikan pengalihan melalui pemeriksa yang sah. Skor 4 sudah transparan, tetapi menunggu arahan tanpa mengusulkan pengalihan yang jelas.'
    }
  ];

  const groups = { TWK: twk, TIU: tiu, TKP: tkp };
  window.registerCPNSQuestions({
    packId: 'skd-latihan-2026',
    bucket: 'SKD',
    hotsBatch: 'skd-latihan-2026',
    questions: Object.entries(groups).flatMap(([category, list]) => list.map(q => ({
      category, examType: 'SKD', level: 'HOTS', source: kisi,
      ...q,
      ans: q.scores ? q.scores.indexOf(5) : q.ans
    })))
  });
})();
