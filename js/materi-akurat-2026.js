/* Materi, contoh, dan rujukan SKD AKURAT! edisi Desember 2026. */
(function () {
  const edition = '2026-12-penalaran';
  const lessonEdition = '2026-12-buku';
  function section(title, concept, example) {
    const body = concept.startsWith('<table') ? concept : '<p>' + concept + '</p>';
    return { title, html: '<h3>Dasar materi</h3>' + body + '<h3>Contoh dibahas</h3><p>' + example + '</p>' };
  }

  /* Sumber penyusunan (arsip redaksi). Acuan SKD: CPNSKisi2026.skdSource.
   * https://bantuasn.com/cpns/contoh-soal-twk
   * https://www.drillo.id/blog/latihan-soal-twk-cpns
   * https://www.drillo.id/blog/latihan-soal-tiu-cpns
   * https://www.drillo.id/blog/tipe-soal-tiu-baru-skd-2026
   * https://www.drillo.id/blog/latihan-soal-skd-cpns-2026#latihan-soal-tkp-cpns-2026
   * https://www.belajarcpns.id/berita/latihan-soal-tkp-cpns-pelayanan-publik-jejaring-kerja-dan-sosial-budaya-kunci-skor
   * https://www.drillo.id/blog/latihan-soal-skd-cpns-2026
   * https://jdih.dpr.go.id/index/uu1945
   * https://bpip.go.id/public/buku/naskah-sumber-arsip-dasar-negara-i/
   * https://peraturan.bpk.go.id/Download/27970/UU%20Nomor%2024%20Tahun%202009.pdf#page=19
   * https://peraturan.bpk.go.id/Details/123685/uu-no-23-tahun-2019
   * https://jdih.kpk.go.id/produk-hukum/80125
   * https://jdih.menpan.go.id/dokumen-hukum/peraturan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-republik-indonesia-nomor-17-1946
   * https://ejaan.kemendikdasmen.go.id/eyd/penulisan-kata/kata-depan/
   * https://peraturan.bpk.go.id/Download/28077/UU%20Nomor%2025%20Tahun%202009.pdf
   * https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022
   * https://www.bgn.go.id/news/pengumuman/pengumuman-seleksi-cpns-badan-gizi-nasional-tahun-anggaran-2026
   * https://impia.id/latsol/tiu/figural-serial/
   * https://impia.id/latsol/tiu/figural-analogi/
   */

  const topics = [
    {
      id: 'twk-konsensus', group: 'TWK', title: "Pancasila dan Empat Konsensus",
      summary: "Menafsirkan sila dan membedakan fungsi Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.",
      sections: [
        section(
          "Apa itu Pancasila?",
          "Pancasila adalah dasar negara dan ideologi Indonesia. Sebagai dasar negara, nilainya memberi arah penyelenggaraan negara dan pembentukan hukum. Sebagai pandangan hidup, nilainya menjadi pedoman menilai tindakan sehari-hari. Rumusan konstitusional lima sila ada di alinea keempat Pembukaan UUD NRI Tahun 1945.",
          "Jika ditanya tempat rumusan lima sila, cari Pembukaan alinea keempat. Pasal 36A membahas lambang dan semboyan negara."
        ),
        section(
          "Bunyi, lambang, dan makna lima sila",
          "<table><thead><tr><th>Sila</th><th>Lambang</th><th>Makna yang diuji</th></tr></thead><tbody><tr><td>1. Ketuhanan Yang Maha Esa</td><td>Bintang</td><td>Menghormati keyakinan dan kebebasan beribadah.</td></tr><tr><td>2. Kemanusiaan yang adil dan beradab</td><td>Rantai</td><td>Menjaga martabat manusia dan memperlakukan orang secara beradab.</td></tr><tr><td>3. Persatuan Indonesia</td><td>Pohon beringin</td><td>Mengutamakan kesatuan bangsa di tengah keragaman.</td></tr><tr><td>4. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam Permusyawaratan/Perwakilan</td><td>Kepala banteng</td><td>Melibatkan wakil dan bermusyawarah dalam keputusan bersama.</td></tr><tr><td>5. Keadilan sosial bagi seluruh rakyat Indonesia</td><td>Padi dan kapas</td><td>Mendorong pemerataan manfaat dan akses sesuai kebutuhan.</td></tr></tbody></table>",
          "Forum menyepakati program bersama melalui musyawarah. Cara memutuskan menonjolkan sila keempat. Jika pertanyaan berpindah ke pembagian anggaran bagi wilayah yang tertinggal, fokusnya sila kelima."
        ),
        section(
          "Kelahiran, perumusan, dan pengesahan",
          "Pada 1 Juni 1945 Soekarno memperkenalkan Pancasila dalam sidang BPUPK. Pada 22 Juni 1945 Panitia Sembilan menghasilkan Piagam Jakarta. Pada 18 Agustus 1945 PPKI mengesahkan UUD 1945 dengan rumusan final Pancasila dalam Pembukaannya.",
          "Pada soal urutan peristiwa, pasangkan kata kerja dengan tanggal. Memperkenalkan berarti 1 Juni, merumuskan Piagam Jakarta berarti 22 Juni, dan mengesahkan UUD berarti 18 Agustus."
        ),
        section(
          "Empat konsensus kebangsaan",
          "Pancasila adalah dasar nilai. UUD NRI Tahun 1945 adalah hukum dasar tertulis. NKRI adalah bentuk negara kesatuan yang berbentuk republik menurut Pasal 1 ayat (1). Bhinneka Tunggal Ika adalah semboyan persatuan dalam keberagaman yang tercantum pada lambang negara menurut Pasal 36A.",
          "Kewenangan pemda mengurus pelayanan menunjukkan otonomi dalam negara kesatuan. Festival ragam tradisi yang menghasilkan proyek bersama menunjukkan persatuan dalam keberagaman."
        )
      ]
    },
    {
      id: 'twk-nasionalisme', group: 'TWK', title: "Nasionalisme",
      summary: "Menerapkan kepentingan bersama, persatuan, dan peran warga dalam kehidupan berbangsa.",
      sections: [
        section(
          "Pengertian nasionalisme",
          "Nasionalisme adalah kesadaran sebagai bagian dari bangsa Indonesia yang diwujudkan melalui cinta tanah air, rasa tanggung jawab, dan kemauan bekerja untuk kepentingan bangsa. Kepentingan daerah dan budaya lokal dapat mendukung kepentingan nasional ketika setiap pihak berpartisipasi setara.",
          "Komunitas dari dua pulau menyusun peta kebutuhan pendidikan bersama. Data lokal tetap digunakan dan hasilnya dipakai untuk mengecilkan kesenjangan akses."
        ),
        section(
          "Sumpah Pemuda dan identitas bersama",
          "Kongres Pemuda Kedua pada 28 Oktober 1928 menegaskan satu tanah air, satu bangsa, dan bahasa persatuan Indonesia. Satu identitas kebangsaan membuka ruang kerja bersama melampaui asal daerah. Bahasa Indonesia membantu pertukaran antardaerah, sementara bahasa daerah tetap bagian dari kebudayaan.",
          "Pada pertemuan lintas daerah, hasil perundingan ditulis dalam bahasa Indonesia agar semua pihak dapat memakai dokumen yang sama. Peserta masih dapat memakai bahasa daerah dalam acara budaya."
        ),
        section(
          "Solidaritas dan sikap kritis",
          "Solidaritas berarti bekerja bersama mengatasi kebutuhan publik dengan pilihan yang dapat dipertanggungjawabkan. Cinta tanah air juga terlihat dalam kritik berbasis bukti dan upaya memperbaiki layanan. Dahulukan kebutuhan dan dampak bagi warga ketika kepentingan kelompok bertabrakan.",
          "Jika program bantuan hanya cukup untuk dua lokasi, pilih berdasarkan tingkat risiko dan akses. Kesamaan asal dengan pengurus tidak memberi prioritas."
        )
      ]
    },
    {
      id: 'twk-bela-negara', group: 'TWK', title: "Bela Negara",
      summary: "Mengenali nilai dasar, dasar konstitusional, dan partisipasi sipil sesuai peran.",
      sections: [
        section(
          "Definisi dan dasar hukum",
          "Bela negara adalah sikap dan tindakan warga untuk menjaga kedaulatan, keutuhan wilayah, dan keselamatan bangsa. Pasal 27 ayat (3) UUD NRI Tahun 1945 mengatur upaya pembelaan negara. Pasal 30 ayat (1) mengatur keikutsertaan dalam usaha pertahanan dan keamanan negara.",
          "Jika stimulus menyebut hak dan kewajiban ikut serta dalam upaya pembelaan negara, rujuk Pasal 27 ayat (3). Jika objeknya usaha pertahanan dan keamanan, rujuk Pasal 30 ayat (1)."
        ),
        section(
          "Lima nilai dasar bela negara",
          "UU 23 Tahun 2019 menempatkan lima nilai dasar pada pembinaan kesadaran bela negara. Nilainya meliputi cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila sebagai ideologi negara, rela berkorban untuk bangsa dan negara, serta kemampuan awal bela negara.",
          "Seorang relawan berlatih pertolongan pertama dan menyediakan waktu untuk praktik. Jika fokusnya keterampilan yang diperoleh, jawab kemampuan awal. Jika fokusnya kesediaan mencurahkan waktu demi kepentingan bersama, jawab rela berkorban."
        ),
        section(
          "Bentuk keikutsertaan dan batas peran",
          "Pasal 6 UU 23 Tahun 2019 memuat pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi. Pelatihan dasar wajib dalam ketentuan ini berlaku bagi calon Komponen Cadangan yang memenuhi persyaratan. Pada situasi sipil, sesuaikan bantuan dengan kompetensi dan koordinasi yang berlaku.",
          "Tenaga kesehatan yang memperkuat kesiapan warga lewat pelatihan pertolongan pertama menunjukkan pengabdian melalui keahliannya. Warga yang menerima kabar darurat menjaga keselamatan dengan mengecek kanal resmi sebelum memberi arahan."
        )
      ]
    },
    {
      id: 'twk-integritas', group: 'TWK', title: "Integritas",
      summary: "Menangani tekanan, benturan kepentingan, dan koreksi data secara akuntabel.",
      sections: [
        section(
          "Pengertian integritas",
          "Integritas adalah kesesuaian antara nilai, perkataan, dan tindakan, terutama saat ada tekanan atau kepentingan pribadi. Dalam pekerjaan publik, hasil harus jujur, kriteria berlaku sama, dan bukti keputusan dapat diperiksa.",
          "Jika ada selisih daftar hadir, telusuri dokumen sumber, buat koreksi dengan tanggal dan alasan, lalu beri tahu pihak yang menggunakan angka lama."
        ),
        section(
          "Konflik kepentingan",
          "Konflik kepentingan muncul ketika kepentingan pribadi berpotensi memengaruhi penggunaan wewenang. Identifikasi siapa yang diuntungkan dan siapa yang menilai. Ungkapkan konflik melalui prosedur yang berlaku dan hindari keterlibatan dalam keputusan yang terpengaruh.",
          "Anggota tim mengetahui pasangannya mengelola salah satu usaha peserta penilaian. Hubungan itu perlu dinyatakan, lalu peran penilai dialihkan sesuai prosedur agar hasil dapat diperiksa."
        ),
        section(
          "Gratifikasi dan pelaporan",
          "Gratifikasi adalah pemberian dalam arti luas, termasuk uang, barang, potongan harga, atau fasilitas. Jika berhubungan dengan jabatan serta bertentangan dengan tugas atau kewajiban, pemberian kepada pegawai negeri atau penyelenggara negara masuk ketentuan gratifikasi yang dianggap suap. Tolak jika memungkinkan. Jika pemberian terkait jabatan itu terlanjur diterima, batas laporan ke KPK adalah 30 hari kerja sejak diterima. Ketentuan teknis pelaporan diperbarui melalui Peraturan KPK 1 Tahun 2026.",
          "Penyedia mengirim paket kepada petugas yang memverifikasi kontraknya. Hubungan dengan pekerjaan tetap relevan meski paket datang sesudah verifikasi. Catat jenis pemberian, tanggal diterima, identitas pemberi sejauh diketahui, dan kaitannya dengan tugas. Gunakan saluran pelaporan resmi agar laporan sampai dalam batas waktu."
        )
      ]
    },
    {
      id: 'twk-bahasa', group: 'TWK', title: "Bahasa Indonesia",
      summary: "Memeriksa ejaan, kejelasan kalimat, dan simpulan dari teks layanan publik.",
      sections: [
        section(
          "Bahasa negara, ejaan, dan bentuk baku",
          "Pasal 36 UUD NRI Tahun 1945 menetapkan bahasa Indonesia sebagai bahasa negara. Untuk penulisan, EYD V membedakan kata depan di, ke, dan dari yang ditulis terpisah dari kata sesudahnya, serta imbuhan yang dirangkai dengan bentuk dasar. KBBI membantu mengecek bentuk baku, misalnya izin, risiko, dan praktik.",
          "Pada kalimat “Izin diperiksa di kantor”, diperiksa adalah kata kerja pasif. Di kantor adalah keterangan tempat."
        ),
        section(
          "Kalimat efektif dan rujukan",
          "Kalimat efektif menyatakan subjek dan tindakan dengan jelas, memakai unsur seperlunya, serta menjaga kesejajaran. Kata para sudah menandai jamak. Jika kata ia dapat merujuk pada dua pelaku, sebutkan kembali pelaku atau susun tindakannya dalam satu urutan yang jelas.",
          "“Petugas memeriksa formulir, lalu menyerahkannya kepada koordinator” menjelaskan bahwa petugas menjalankan kedua tindakan. Hindari bentuk “setelah ia memeriksanya” jika pelakunya meragukan."
        ),
        section(
          "Ide pokok dan simpulan",
          "Ide pokok adalah pernyataan yang mencakup rincian paragraf. Simpulan harus mengikuti isi teks dan mempertahankan pembatas seperti hanya, sebagian, atau selama uji coba. Perubahan yang bersamaan dengan sebuah kebijakan belum cukup untuk menyimpulkan sebab.",
          "Jika teks menjelaskan bahwa layanan konsultasi dibuka Sabtu dan pengajuan berkas tetap mengikuti hari kerja, kesimpulan yang didukung adalah penambahan waktu konsultasi saja."
        )
      ]
    },
    {
      id: 'tiu-verbal', group: 'TIU', title: "Penalaran Verbal",
      summary: "Menguji silogisme, penalaran induktif, serta susunan berdasarkan syarat.",
      sections: [
        section(
          "Silogisme dan kontraposisi",
          "Silogisme menarik simpulan yang wajib benar jika premis benar. Semua A adalah B berarti A masuk dalam B. Sebagian A adalah B berarti setidaknya ada satu anggota irisan. Untuk implikasi A → B, kontraposisi yang sah adalah tidak B → tidak A. B → A membutuhkan syarat tambahan.",
          "Semua petugas bersertifikat boleh memverifikasi dokumen. Nara tidak boleh memverifikasi. Jika aturan berlaku tanpa pengecualian, Nara tidak bersertifikat. Petugas yang boleh memverifikasi belum tentu bersertifikat jika ada dasar izin lain."
        ),
        section(
          "Induksi dan kualitas bukti",
          "Induksi memakai beberapa pengamatan untuk menarik simpulan yang paling didukung. Ukur cakupan sampel, konsistensi pola, dan penjelasan alternatif. Bukti pembanding dengan kondisi awal serupa memperkuat dugaan sebab. Perubahan lain yang terjadi bersamaan melemahkannya.",
          "Dua cabang memperkenalkan antrean terjadwal dan waktu tunggunya menurun. Jika jumlah petugas juga bertambah, efek sistem antrean perlu dipisahkan dari efek penambahan petugas."
        ),
        section(
          "Penalaran analitis",
          "Ubah cerita menjadi posisi, urutan, dan batasan. Kata tepat sebelum berarti bersebelahan. Syarat jika X maka Y mewajibkan Y saat X dipilih. Untuk pertanyaan yang pasti benar, gugurkan opsi dengan satu susunan valid yang menyalahinya.",
          "Empat slot diisi K, L, M, N. Jika L tepat sebelum M dan N berada di slot kedua, blok L–M harus menempati slot ketiga dan keempat. K mengisi slot pertama."
        )
      ]
    },
    {
      id: 'tiu-numerik', group: 'TIU', title: "Penalaran Numerik",
      summary: "Memecahkan berhitung, deret angka, perbandingan data, dan soal cerita.",
      sections: [
        section(
          "Operasi hitung dan perubahan persen",
          "Persentase adalah per seratus dari suatu dasar. Kenaikan p% berarti mengalikan nilai awal dengan 1 + p/100, sedangkan penurunan p% memakai 1 − p/100. Gunakan nilai terbaru sebagai dasar perubahan berikutnya. Untuk mencari nilai awal setelah diskon 15%, bagi nilai akhir dengan 0,85. Perubahan dari tingkat 40% ke 50% berarti kenaikan 10 poin persentase, atau kenaikan relatif 25% terhadap tingkat awal.",
          "Nilai 250 naik 20% menjadi 300, lalu turun 20% menjadi 240. Kenaikan dan penurunan sama besar secara persentase memakai dasar yang berbeda."
        ),
        section(
          "Deret angka",
          "Deret adalah urutan yang ditentukan oleh pola. Periksa selisih antarsuku, rasio, dan pola posisi ganjil-genap. Jika pertumbuhan selisih tetap, lanjutkan selisih dahulu baru hitung suku berikutnya.",
          "Deret 11, 18, 28, 41 memiliki selisih 7, 10, 13. Selisih berikutnya 16, sehingga suku berikutnya 57. Untuk deret 2, 20, 5, 18, 8, 16, pisahkan posisi ganjil (2, 5, 8) dan genap (20, 18, 16). Dua suku berikutnya adalah 11 dan 14."
        ),
        section(
          "Perbandingan dua atau tiga data",
          "Perbandingan kuantitatif menilai hubungan besaran. Samakan satuan dan dasar pembanding. Untuk tingkat keberhasilan, bagi jumlah yang berhasil dengan total. Untuk laju, bagi hasil dengan waktu. Baca judul baris dan kolom sebelum memakai angka tabel.",
          "Unit J menyelesaikan 42 dari 60 pengajuan (70%) dan K 68 dari 100 (68%). J unggul dalam proporsi meski jumlah selesai K lebih besar."
        ),
        section(
          "Soal cerita dan kecukupan informasi",
          "Tetapkan besaran yang ditanya, lalu tulis hubungan antarvariabel. Jika beberapa petugas bekerja bersamaan, jumlahkan laju dalam satuan yang sama. Bila ada yang mulai atau berhenti di tengah pekerjaan, bagi waktunya menjadi tahap. Hitung sisa target sebelum memakai laju tahap berikutnya. Untuk rata-rata perjalanan, pakai total jarak dibagi total waktu. Dalam variasi kecukupan data, uji setiap informasi secara terpisah sebelum menggabungkan keduanya.",
          "A dan B menyelesaikan masing-masing 7 dan 5 laporan per jam. Dua jam bersama menghasilkan 24 laporan. Mengetahui jumlah laporan dan total laju sudah cukup untuk menghitung lamanya waktu."
        )
      ]
    },
    {
      id: 'tiu-figural', group: 'TIU', title: "Penalaran Figural",
      summary: "Menyelesaikan serial, analogi, dan matriks dengan melacak bentuk, arah, serta isi.",
      sections: [
        section(
          "Serial gambar dan siklus",
          "Serial meminta gambar berikutnya dalam urutan. Pisahkan atribut seperti rotasi, posisi penanda, dan isi bentuk. Periksa apakah semua atribut berubah tiap langkah, atau apakah perubahan bergantian. Pada rotasi searah jarum jam, urutan arah utama ialah ↑ → ↓ ←.",
          "[↑ ●] [→ ○] [↓ ●] dilanjutkan [← ○]. Arah berputar searah jarum jam dan isi lingkaran bergantian."
        ),
        section(
          "Analogi gambar dan pencerminan",
          "Analogi menerapkan transformasi dari pasangan pertama ke pasangan kedua. Pada cermin vertikal, kiri dan kanan bertukar, sementara posisi atas dan bawah tetap. Pada cermin horizontal, atas dan bawah bertukar, sementara kiri dan kanan tetap. Rotasi 180° menukar kiri dan kanan sekaligus atas dan bawah. Cek fitur asimetris untuk membedakannya.",
          "↗ menjadi ↖ pada cermin vertikal. Jika pola yang sama diterapkan pada ↘, hasilnya ↙. Rotasi 180° pada ↘ memberi ↖."
        ),
        section(
          "Penalaran matriks",
          "Matriks menata gambar dalam baris dan kolom. Mulai dari bagian yang lengkap, lalu uji aturan pada bagian lain. Operasi yang dapat muncul antara lain penggabungan bentuk, mempertahankan bentuk yang muncul bersama, atau menghapus pasangan bentuk kembar. Perhatikan pula urutan, isi, dan arah bila relevan.",
          "Jika [▲ ●] dan [● □] menghasilkan [▲ □], lingkaran kembar dihapus. Aturan yang sama pada [◆ ■] dan [■ ○] menyisakan [◆ ○]."
        )
      ]
    },
    {
      id: 'tkp-pelayanan', group: 'TKP', title: "Pelayanan Publik",
      summary: "Menilai respons ketika akses layanan, waktu, atau informasi warga terhambat.",
      sections: [
        section(
          "Apa itu pelayanan publik?",
          "Pelayanan publik adalah kegiatan untuk memenuhi kebutuhan warga atas barang, jasa, atau pelayanan administratif sesuai peraturan. Standar layanan membantu warga mengetahui persyaratan, prosedur, waktu, biaya, dan cara mengadu. Dalam TKP, kualitas respons terlihat dari langkah yang membuat layanan dapat digunakan dan tetap akuntabel.",
          "Ketika formulir berubah, tunjukkan formulir resmi yang berlaku, jelaskan perbedaan syarat, dan bantu warga menyesuaikan berkas."
        ),
        section(
          "Akses setara dan kewenangan",
          "Akses setara berarti mengurangi hambatan nyata sambil menjaga syarat utama yang sah. Penyesuaian dapat berupa komunikasi tertulis, pendampingan, atau jalur cadangan resmi. Jika tindakan di luar wewenang, arahkan warga ke unit yang benar dengan informasi yang sudah diperiksa.",
          "Untuk warga yang tidak dapat mengikuti instruksi lisan, tawarkan dialog tertulis dan pastikan ia tahu langkah selanjutnya. Pelayanan dapat tuntas tanpa mengubah standar kelayakan."
        ),
        section(
          "Pengaduan dan perbaikan",
          "Keluhan perlu dicatat, diperiksa berdasarkan bukti, ditangani dalam kewenangan, dan diberi tindak lanjut. Jika masalah berulang, perbaiki penyebabnya serta pantau apakah perbaikan bekerja.",
          "Ketika nomor antrean terlewat, cocokkan waktu dan log, koreksi urutan sesuai aturan, beri tahu pihak terdampak, lalu cek apakah gangguan terus terjadi."
        )
      ]
    },
    {
      id: 'tkp-jejaring', group: 'TKP', title: "Jejaring Kerja",
      summary: "Membangun kesepakatan lintas unit yang dapat ditindaklanjuti.",
      sections: [
        section(
          "Apa itu jejaring kerja?",
          "Jejaring kerja adalah hubungan kolaboratif yang dipelihara lintas individu, unit, atau lembaga untuk mencapai tujuan bersama. Jejaring yang sehat berdasar peran dan kepercayaan kerja. Akses, kewenangan, atau standar layanan tetap mengikuti ketentuan.",
          "Saat meminta data ke unit lain, sebutkan tujuan, data minimum yang dibutuhkan, tenggat, dan siapa yang akan memverifikasi."
        ),
        section(
          "Pembagian peran dan standar bersama",
          "Kesepakatan kerja yang dapat dijalankan menentukan keluaran, penanggung jawab, format, tenggat, dan titik pemantauan. Jika definisi berbeda, samakan definisi sebelum menyatukan angka. Dokumentasikan perubahan agar bisa diteruskan kepada pengganti.",
          "Dua cabang menghitung periode laporan berbeda. Coba satu sampel dengan periode yang sama, tetapkan definisi bersama, lalu sepakati pemilik revisi."
        ),
        section(
          "Hambatan, eskalasi, dan serah terima",
          "Saat mitra terlambat, hubungi penanggung jawab dan cari bagian yang bisa diserahkan lebih dulu. Nyatakan status sementara dan batas waktu pembaruan. Jika keputusan melampaui kewenangan, bawa fakta, upaya, dan opsi ke pihak yang berwenang.",
          "Ketika kontak mitra diganti, siapkan ringkasan status serta daftar pekerjaan tertunda, verifikasi akses, dan konfirmasi siapa menangani langkah berikutnya."
        )
      ]
    },
    {
      id: 'tkp-sosbud', group: 'TKP', title: "Sosial Budaya",
      summary: "Menyesuaikan cara kerja secara inklusif dan menangani stereotip dengan tepat.",
      sections: [
        section(
          "Apa itu kompetensi sosial budaya?",
          "Kompetensi sosial budaya adalah kemampuan membangun hubungan kerja yang harmonis dengan menghargai keragaman latar belakang. Kesetaraan berarti kesempatan berpartisipasi dan standar penilaian yang adil. Penyesuaian cara dapat membuat kesempatan tersebut benar-benar dapat digunakan.",
          "Peserta kurang nyaman bicara spontan dalam forum. Agenda awal dan kesempatan masukan tertulis memberi akses yang setara tanpa mengubah tujuan diskusi."
        ),
        section(
          "Akomodasi berdasarkan kebutuhan",
          "Tanyakan hambatan yang dialami dan libatkan pihak terdampak saat memilih penyesuaian. Uji apakah alternatif masih memenuhi tujuan dan jadwal kerja. Gunakan bahasa sederhana ketika istilah teknis menghalangi pemahaman.",
          "Jika waktu pelatihan berbenturan dengan ibadah dan jadwal alternatif tersedia, cek pilihan bersama peserta sebelum menetapkan jadwal."
        ),
        section(
          "Stereotip dan konflik",
          "Stereotip menilai orang berdasarkan dugaan tentang kelompoknya. Alihkan penilaian ke fakta perilaku, kinerja, atau kebutuhan. Tangani ucapan diskriminatif secara proporsional, jaga martabat orang yang terdampak, dan ikuti prosedur bila masalah berlanjut.",
          "Jika ada usulan mengeluarkan calon ketua karena daerah asalnya, kembalikan pemilihan pada kemampuan memimpin dan kriteria yang sudah disepakati."
        )
      ]
    },
    {
      id: 'tkp-tik', group: 'TKP', title: "Adaptasi Teknologi Informasi",
      summary: "Memakai teknologi secara aman, memeriksa hasil, dan membantu transisi kerja.",
      sections: [
        section(
          "Apa itu adaptasi TIK?",
          "Adaptasi TIK adalah kesiapan mempelajari, memakai, dan mengevaluasi teknologi untuk memperbaiki pekerjaan dengan tetap menjaga keamanan, etika, dan kualitas. Gunakan perangkat serta kanal yang diizinkan. Periksa hasil alat terhadap dokumen sumber ketika hasil akan dipakai untuk keputusan.",
          "Hasil pemindai angka diperiksa ke kuitansi sumber sebelum dipakai menyusun rekap resmi. Koreksi dicatat supaya dapat diaudit."
        ),
        section(
          "Pelindungan data dan hak akses",
          "Bagikan data sesuai tujuan, dalam jumlah minimum, dan hanya kepada penerima berwenang melalui kanal resmi. Jika kebutuhan dapat dipenuhi dengan angka agregat, berkas identitas per orang tidak perlu dibagikan. Hak akses sebaiknya terbatas pada tugas yang dijalankan.",
          "Tim evaluasi hanya perlu jumlah peserta per kelompok umur. Kirim tabel agregat melalui kanal yang disetujui setelah memastikan penerima berwenang."
        ),
        section(
          "Adopsi teknologi dan layanan cadangan",
          "Latihan dengan data simulasi, petunjuk singkat, dan pendampingan membantu rekan menguasai sistem. Untuk gangguan, pakai prosedur cadangan yang disetujui, laporkan kendala, lalu cocokkan kembali catatan sementara saat layanan pulih.",
          "Unit yang beralih ke aplikasi izin dapat mencoba satu kasus simulasi sebelum peluncuran. Pada hari penerapan, catat masalah dan sediakan pendamping bagi pengguna baru."
        )
      ]
    },
    {
      id: 'tkp-profesional', group: 'TKP', title: "Profesionalisme",
      summary: "Menentukan prioritas, menjaga mutu, dan mempertanggungjawabkan hasil kerja.",
      sections: [
        section(
          "Apa itu profesionalisme?",
          "Profesionalisme berarti menjalankan tugas dengan keahlian, standar mutu, tanggung jawab, dan komitmen. Ketika tugas melampaui kemampuan atau kewenangan, identifikasi bagian yang membutuhkan tinjauan dan libatkan tenaga yang tepat sambil tetap bertanggung jawab atas bagian sendiri.",
          "Staf yang belum menguasai uji statistik dapat menyusun data sumber, meminta ahli memeriksa asumsi, lalu mendokumentasikan hasil yang disepakati."
        ),
        section(
          "Prioritas ketika tenggat bertabrakan",
          "Urutkan pekerjaan berdasarkan dampak jika terlambat, ketergantungan pekerjaan lain, tenggat yang bisa dinegosiasikan, dan risiko kesalahan. Sampaikan kondisi serta usulan kepada penanggung jawab dalam waktu yang cukup untuk mengambil keputusan.",
          "Dokumen untuk rapat hari ini perlu selesai lebih dulu daripada rekap internal yang dapat digeser. Komunikasikan rencana pergeseran sebelum tenggatnya terlewati."
        ),
        section(
          "Mutu, koreksi, dan serah terima",
          "Jangan menyatakan hasil pasti saat bukti utama belum diperiksa. Tandai batas data, perbarui versi secara terkontrol, dan jelaskan perubahan kepada pengguna. Dalam serah terima, tulis status, tenggat, risiko, dan cara memperoleh akses sesuai kewenangan.",
          "Jika angka rekap diketahui salah, verifikasi sumber dan beri tahu pemakai segera, kemudian terbitkan koreksi dengan nomor versi."
        )
      ]
    },
    {
      id: 'tkp-antiradikalisme', group: 'TKP', title: "Antiradikalisme",
      summary: "Merespons ancaman, kekerasan, atau pemaksaan keyakinan dengan aman dan proporsional.",
      sections: [
        section(
          "Apa yang diuji dalam antiradikalisme?",
          "Dalam kisi-kisi TKP, aspek ini menilai sikap menolak kekerasan dan pemaksaan keyakinan serta menghargai perbedaan yang sesuai dengan dasar negara. Ukur perilaku yang bisa diamati, misalnya pemaksaan, intimidasi, atau ancaman. Identitas, kritik damai, dan perbedaan preferensi tidak membuktikan seseorang melakukan intimidasi.",
          "Seseorang menolak usulan kebijakan dengan data dan tetap mengikuti aturan diskusi. Fasilitasi pembahasan argumennya serta cegah pelabelan yang tidak berdasar."
        ),
        section(
          "Respons proporsional terhadap intimidasi",
          "Jika terjadi pemaksaan dalam forum, hentikan perilaku yang merugikan, tegaskan aturan, dan bantu pihak terdampak. Catat fakta serta gunakan saluran resmi jika masalah berulang atau memerlukan penanganan berwenang. Jangan memperluas sebaran konten provokatif.",
          "Bila anggota diancam akan dikeluarkan karena tidak mendukung keyakinan tertentu, hentikan pemaksaan, pastikan ia aman, dan koordinasikan tindak lanjut."
        ),
        section(
          "Ancaman langsung dan dukungan setelah insiden",
          "Ancaman spesifik terhadap keselamatan memerlukan pelaporan segera kepada pengamanan atau pihak berwenang sesuai prosedur. Sampaikan informasi seperlunya. Setelah insiden, jaga kerahasiaan orang yang terdampak dan sepakati bantuan yang dapat dipakai.",
          "Jika peserta khawatir kembali ke rapat setelah diintimidasi, tanyakan dukungan apa yang ia perlukan. Koordinasikan pendampingan dengan persetujuannya."
        )
      ]
    },
    {
      id: 'gabungan', group: 'SKD', title: "Panduan dan Tes Gabungan SKD",
      summary: "Aturan, cara menghitung skor, dan tes gabungan lima soal.",
      sections: [
        section(
          "Aturan SKD TA 2026",
          "KepmenPANRB 674/2026 mengatur CAT BKN 110 soal. Pembagiannya 30 TWK, 35 TIU, dan 45 TKP. Durasi standar 100 menit. Durasi 130 menit berlaku bagi peserta disabilitas sensorik netra pada kebutuhan khusus penyandang disabilitas. Tujuan tiap subtes dijelaskan di topik AKURAT! terkait.",
          "Dalam pengumuman seleksi BGN, pendaftaran mulai 27 November 2026 dan rentang tentatif SKD adalah 2–21 Februari 2027. Untuk tanggal dan sesi pribadi, periksa pengumuman instansi yang dilamar."
        ),
        section(
          "Cara menghitung nilai",
          "TWK dan TIU memberi 5 untuk benar serta 0 untuk salah atau kosong. Opsi TKP berbobot 1–5 dan kosong bernilai 0. Skor maksimal resmi 550. Pada kebutuhan umum, ambang TWK 65, TIU 80, dan TKP 166 dinilai per subtes. Untuk kebutuhan khusus, gunakan ketentuan Lampiran II.",
          "Jika 14 TWK dan 15 TIU dijawab benar dan skor TKP 180, nilainya 70, 75, dan 180. TIU masih di bawah 80 walaupun total 325."
        ),
        section(
          "Cara menguji pemahaman lintas subtes",
          "Pada TWK, bedakan dasar hukum dari prinsip. Pada TIU, pastikan simpulan mengikuti premis atau hitungan memakai unit yang sama. Pada TKP, timbang kebutuhan, wewenang, akuntabilitas, dan tindak lanjut. Tes gabungan GOCPNS menilai sampel lima kompetensi dengan skor maksimal 25. Bobot opsi TKP merupakan rubrik latihan GOCPNS.",
          "Sesudah tes, buka subbab yang ditautkan dari pembahasan. Catat mengapa pengecoh terlihat meyakinkan dan apa yang membedakannya dari jawaban dengan nilai tertinggi."
        )
      ]
    }
  ];

  const tiuSkills = {
    'tiu-verbal': ['Verbal · Silogisme', 'Verbal · Induktif', 'Verbal · Analitis'],
    'tiu-numerik': ['Berhitung', 'Deret angka', 'Perbandingan kuantitatif', 'Soal cerita'],
    'tiu-figural': ['Figural · Serial', 'Figural · Analogi', 'Figural · Matriks']
  };
  for (const topic of topics) {
    const id = topic.id === 'gabungan' ? 'akurat-skd-2026' : 'akurat-2026-' + topic.id;
    const patterns = window.AKURAT_2026_PATTERNS[topic.id].map(({ title, cue, example, practice }, chapter) => {
      const item = (q, role, version) => ({
        ...q, id: [id, version, chapter + 1, role].join('-'), materiId: id, chapter,
        category: q.category || topic.group,
        sub: tiuSkills[topic.id]?.[chapter] || (topic.group === 'SKD' && q.category === 'TKP' ? 'Pelayanan Publik' : topic.title),
        scores: q.scores || q.options.map((_, i) => i === q.ans ? 5 : 0)
      });
      return { kind: 'core', title, cue, example: item(example, 'contoh', lessonEdition), quiz: [item(practice, 'latihan', edition)] };
    });
    const questions = window.AKURAT_2026_BY_TOPIC[topic.id].map((q, i) => ({
      ...q,
      id: 'MATERI-' + id + '-' + edition + '-' + (i + 1),
      ans: q.scores ? q.scores.indexOf(5) : q.ans
    }));
    window.MATERI.push({ ...topic, id, edition, lessonEdition, patterns, theme: 'AKURAT!', assessment: true, buckets: [], questions });
  }
})();
