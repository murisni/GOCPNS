/* ==========================================================================
   BANK SOAL SKD TKP ULTRA-HOTS v75 (45 SKENARIO DILEMA BERAKHLAK BKN 2024–2026)
   Dirancang setelah pembersihan soal mudah/pendek/duplikat agar seluruh bank
   TKP fokus pada skenario multi-kepentingan berstandar HOTS CAT BKN:
   - 9 Jejaring Kerja | 9 Sosial Budaya | 9 TIK (SPBE & UU PDP) |
     9 Profesionalisme & Integritas | 9 Anti Radikalisme & Moderasi ASN
   - Bebas bias panjang opsi (strictLongest = 0), bebas frasa template,
     skor 5-4-3-2-1 diacak seimbang di posisi A..E (masing-masing 9 kali).
   ID seri: SKD-TKP-X7501..X7545.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  // Tiap item disusun dengan opsi terurut [skor5, skor4, skor3, skor2, skor1], lalu dipermutasikan
  // ke posisi tampilan A..E agar sebaran jawaban terbaik 5 merata dan tidak pernah statis.
  const rows = [
    /* ==================== JEJARING KERJA (9 SOAL) ==================== */
    [
      'Jejaring Kerja',
      'SKD-TKP-X7501',
      'Kementerian Anda mewajibkan integrasi API Satu Data dengan tiga pemerintah kabupaten dalam empat belas hari kerja. Salah satu dinas daerah menolak membuka skema tabel karena khawatir data lama mereka terlihat tidak akurat saat diaudit. Sebagai koordinator teknis tim penghubung, tindakan paling tepat Anda adalah...',
      [
        'Menggelar rekonsiliasi teknis bersama, memberi masa transisi validasi tanpa sanksi terbuka, lalu memformalkan kesepakatan API.',
        'Menjelaskan kewajiban integrasi sesuai jadwal kepada tim teknis kabupaten sembari mendampingi pembersihan data bertahap.',
        'Melaporkan penolakan dinas kabupaten tersebut kepada pimpinan kementerian agar segera diterbitkan teguran administratif resmi.',
        'Menyepakati pengiriman ringkasan data agregat mingguan sementara hingga dinas daerah tersebut siap mengintegrasikan sistemnya.',
        'Melanjutkan integrasi dengan dua kabupaten yang sudah siap lalu menunda koneksi kabupaten ketiga sampai evaluasi semester.'
      ],
      'Skor 5 menyelesaikan kecemasan mitra daerah lewat ruang perbaikan aman sekaligus mengunci komitmen jadwal API bersama.',
      'Skor 5 membangun rasa aman kolaboratif sekaligus memenuhi tenggat integrasi; skor 4 baik tetapi belum mengikat kesepakatan jadwal lintas instansi.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7502',
      'Dalam proyek sistem pelaporan bencana nasional, vendor pengembang perangkat lunak dan tim pusat data internal instansi saling melempar tanggung jawab atas lambatnya respons server saat simulasi nasional, padahal peluncuran aplikasi tinggal tiga hari lagi. Sikap Anda sebagai penanggung jawab operasional adalah...',
      [
        'Memimpin uji beban bersama dengan log metrik yang sama, menetapkan pembagian perbaikan darurat, dan mencatat progres per jam.',
        'Meminta masing-masing pihak mengirimkan laporan teknis terpisah malam ini agar akar masalah jaringan segera dapat diidentifikasi.',
        'Menjalankan skenario peluncuran dengan fitur pemantauan terbatas sembari menunggu jadwal optimasi vendor pada akhir pekan ini.',
        'Menyampaikan eskalasi keterlambatan kepada pejabat pembuat komitmen agar meninjau denda keterlambatan sesuai kontrak kerja.',
        'Memfokuskan tim internal menambal konfigurasi cache sementara sebelum menagih komitmen perbaikan menyeluruh kepada vendor.'
      ],
      'Skor 5 menghentikan saling menyalahkan dengan fakta metrik bersama, membagi aksi darurat lintas pihak, dan mengawal hingga peluncuran.',
      'Skor 5 menyatukan kedua pihak di atas bukti objektif; skor 4 meminta laporan terpisah tanpa langsung memfasilitasi penyelesaian bersama.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7503',
      'Anda menjadi perwakilan termuda dalam tim perumus kebijakan lintas kementerian. Ketika Anda memaparkan data lapangan yang membantah asumsi program lama, dua perwakilan senior dari kementerian lain memotong pembicaraan dan menilai usulan Anda sulit diterapkan di birokrasi. Respons profesional Anda adalah...',
      [
        'Hargai pengalaman senior, sajikan data dengan opsi tahapan realistis, dan undang masukan tim.',
        'Mengirimkan berkas data lapangan lengkap kepada ketua forum setelah rapat selesai agar tetap menjadi bahan pertimbangan kebijakan.',
        'Meneruskan paparan singkat poin utama tanpa memperpanjang perdebatan guna menjaga hubungan baik antarinstansi tetap kondusif.',
        'Menanyakan langsung kendala regulasi mana yang dianggap menghambat agar tim bisa menyesuaikan desain program dengan kondisi lama.',
        'Menyerahkan sepenuhnya keputusan lanjut atau tidaknya usulan tersebut kepada pimpinan rapat sesuai tata tertib persidangan tim.'
      ],
      'Skor 5 tetap asertif berbasis data tanpa merendahkan senior serta mengubah kritik menjadi rancangan transisi yang realistis.',
      'Skor 5 memadukan keteguhan data dengan keluwesan kolaborasi lintas generasi; skor 4 menggeser dialog ke belakang forum.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7504',
      'Dua bidang kerja yang sama-sama mengelola anggaran pengawasan lapangan selalu menerbitkan jadwal supervisi ke daerah yang saling tumpang tindih sehingga menyulitkan pemerintah daerah menyiapkan dokumen. Anda baru dimutasi sebagai analis koordinator program di sekretariat. Langkah terbaik Anda adalah...',
      [
        'Merancang kalender supervisi terpadu berbasis kesepakatan kedua bidang dan menyosialisasikannya sebagai rujukan jadwal bersama.',
        'Mengumpulkan rencana perjalanan kedua bidang bulan depan lalu menandai tanggal bentrok agar pimpinan menentukan prioritasnya.',
        'Meminta admin setiap bidang saling mengirim salinan surat tugas dua pekan sebelum keberangkatan ke kabupaten atau kota tujuan.',
        'Mengusulkan kepada kepala biro agar kedua bidang menggabungkan seluruh rombongan tim menjadi satu tim pengawasan gabungan.',
        'Menjalankan koordinasi jadwal per kegiatan mendesak sembari menunggu revisi standar operasional prosedur pengawasan tahun depan.'
      ],
      'Skor 5 menyelesaikan ego jadwal dengan membangun sistem kalender terpadu yang disepakati kedua bidang.',
      'Skor 5 berorientasi solusi kolaboratif berkelanjutan; skor 4 memetakan bentrok namun masih menggantungkan penyelesaian pada pimpinan.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7505',
      'Menjelang penyampaian laporan capaian reformasi birokrasi kepada tim evaluator eksternal, pejabat penanggung jawab dari unit mitra mengalami sakit mendadak dan harus dirawat inap. Stafnya kebingungan karena seluruh catatan pembuktian hanya tersimpan di laptop pribadinya. Tindakan Anda sebagai mitra sejajar adalah...',
      [
        'Menghubungi staf terkait untuk menyusun ulang bukti dari arsip resmi yang tersedia, mengoordinasi perpanjangan resmi bila perlu.',
        'Membantu staf menyusun ringkasan naratif capaian berdasarkan draf paparan pekan lalu yang sempat dibagikan dalam rapat persiapan.',
        'Meminta atasan segera menghubungi keluarga pejabat tersebut untuk meminjam akses dokumen evaluasi sebelum batas unggah berakhir.',
        'Melaporkan kondisi darurat tersebut kepada koordinator instansi agar mencari pejabat pengganti sementara dalam penyampaian paparan.',
        'Menyelesaikan bagian unit sendiri terlebih dahulu secara lengkap dan meminta unit mitra menyusulkan berkas pendukung sesudah pulih.'
      ],
      'Skor 5 menopang tim mitra lewat sumber bukti sah tanpa memaksa akses laptop pribadi maupun membiarkan laporan tim gagal.',
      'Skor 5 menjaga keberlangsungan tim secara sah dan empatik; skor 4 hanya mengandalkan draf paparan yang belum tentu terverifikasi.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7506',
      'Dalam rapat koordinasi lintas daerah secara daring yang dihadiri dua puluh perwakilan, tiga peserta mendominasi perdebatan teknis sedangkan perwakilan dari daerah kepulauan terpencil tidak mendapat giliran menyampaikan hambatan jaringan di wilayahnya. Sebagai pemandu diskusi, tindakan Anda adalah...',
      [
        'Menjeda debat, merangkum poin teknis utama, lalu memberi slot khusus secara aktif bagi perwakilan daerah yang belum bersuara.',
        'Meminta seluruh peserta yang belum mendapat giliran menuliskan kendalanya di kolom pesan agar tetap terekam dalam notulen rapat.',
        'Membatasi durasi bicara tiap perwakilan maksimal dua menit pada sisa waktu diskusi sehingga semua peserta punya kesempatan sama.',
        'Menjadwalkan pertemuan lanjutan khusus membahas hambatan teknis daerah kepulauan setelah kesepakatan pokok hari ini diketok.',
        'Mempersilakan pembahasan teknis berjalan hingga tuntas sebelum membuka sesi tanggapan tertulis melalui formulir umpan balik rapat.'
      ],
      'Skor 5 mengatur dinamika forum secara inklusif dan santun agar suara kelompok terjauh langsung masuk dalam keputusan rapat.',
      'Skor 5 memastikan partisipasi setara dalam pengambilan keputusan; skor 4 mengarahkan daerah terpencil ke chat teks semata.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7507',
      'Komunitas pegiat lingkungan lokal menggugat keterbukaan kajian analisis dampak proyek infrastruktur yang dikelola konsorsium unit Anda bersama pemerintah daerah. Sebagian pejabat khawatir dialog terbuka akan memicu protes lebih luas menjelang peresmian. Usulan Anda dalam rapat koordinasi tim adalah...',
      [
        'Membuka dialog terstruktur dengan perwakilan komunitas bersama pemda, memaparkan ringkasan kajian sah, serta mencatat masukan.',
        'Menyediakan ringkasan informasi kajian di situs resmi instansi agar masyarakat umum dapat mengakses tanpa menggelar pertemuan fisik.',
        'Menunjuk humas pemerintah daerah menyusun siaran pers penjelasan dampak proyek sesuai kewenangan komunikasi wilayah setempat.',
        'Mengadakan pertemuan tertutup dengan satu perwakilan tokoh lingkungan terpercaya sebelum acara peresmian proyek dilaksanakan.',
        'Menyerahkan permohonan keterbukaan informasi komunitas tersebut langsung kepada PPID utama untuk diproses sesuai tenggat baku.'
      ],
      'Skor 5 memadukan keterbukaan publik dan koordinasi mitra pemda lewat forum dialog terkelola, bukan menghindar atau sepihak.',
      'Skor 5 membangun kepercayaan mitra eksternal secara transparan dan terukur; skor 4 satu arah tanpa menampung dialog lapangan.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7508',
      'Anda dipindahkan ke tim proyek pengembangan portal pengaduan terpadu tepat satu bulan sebelum masa kontrak pemeliharaan berakhir. Anda mendapati anggota senior enggan membagikan alur logika sistem karena merasa proses alih tugas tidak menghargai kontribusi mereka sebelumnya. Sikap Anda adalah...',
      [
        'Mengakui kontribusi tim senior, mengajak sesi ulasan arsitektur santai sambil mendokumentasikan alur kode bersama sebagai aset tim.',
        'Meminta manajer proyek menginstruksikan penyusunan dokumentasi serah terima teknis secara resmi sesuai ketentuan akhir kontrak.',
        'Mempelajari sendiri struktur basis data dan log aplikasi dari repositori kode sembari sesekali bertanya jika menemukan error fatal.',
        'Mengusulkan kepada pimpinan unit untuk memperpanjang kontrak pendampingan tenaga ahli lama satu bulan lagi demi keamanan transisi.',
        'Mengajak anggota senior makan siang bersama untuk mencairkan suasana kerja sebelum membahas pembagian tugas teknis bulan depan.'
      ],
      'Skor 5 merangkul kontribusi mitra internal untuk memicu transfer pengetahuan sukarela sekaligus menghasilkan dokumentasi tertulis.',
      'Skor 5 mengatasi hambatan psikologis dalam jejaring kerja sekaligus mengamankan keberlanjutan proyek.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7509',
      'Dua instansi mitra yang berkolaborasi dalam gugus tugas pencegahan tengkes memakai definisi angka pencapaian yang berbeda: instansi pertama menghitung jumlah paket disalurkan, sedangkan instansi kedua mengukur penurunan kasus aktif sehingga laporan tahunan saling bertolak belakang. Langkah Anda adalah...',
      [
        'Menginisiasi penyelarasan kamus indikator bersama antara keluaran dan dampak agar kedua laporan saling melengkapi secara objektif.',
        'Melampirkan catatan kaki metodologi pada masing-masing bab laporan agar pembaca memahami perbedaan basis angka kedua instansi.',
        'Memakai metode instansi koordinator utama sebagai angka baku laporan sementara data instansi mitra dimasukkan sebagai lampiran.',
        'Meminta unit evaluasi kementerian menetapkan satu definisi standar tunggal tanpa terlebih dahulu menggelar rapat teknis gugus tugas.',
        'Menyajikan kedua grafik pencapaian berdampingan pada laporan akhir tanpa menggabungkan angka maupun memberi penjelasan teknis.'
      ],
      'Skor 5 menuntaskan akar perselisihan teknis lewat standar indikator bersama agar kolaborasi gugus tugas tetap kredibel.',
      'Skor 5 mengintegrasikan indikator keluaran dan dampak bersama mitra; skor 4 hanya menjelaskan perbedaan tanpa menyelaraskannya.'
    ],

    /* ==================== SOSIAL BUDAYA (9 SOAL) ==================== */
    [
      'Sosial Budaya',
      'SKD-TKP-X7510',
      'Anda ditugaskan mengawal program sertifikasi hak atas tanah bagi komunitas masyarakat hukum adat di pedalaman. Sebagian tetua adat khawatir pendataan koordinat digital akan menghapus batas ulayat tradisional yang selama ini diwariskan secara lisan. Tindakan Anda agar program berjalan harmonis adalah...',
      [
        'Libatkan tetua adat dalam pemetaan partisipatif guna mencocokkan batas lisan sebelum sertifikasi komunal.',
        'Menjelaskan dasar hukum pengakuan hak adat dalam undang-undang agraria agar tetua memahami sertifikasi tidak menghapus status adat.',
        'Menunda pengukuran di zona sengketa ulayat dan mendahulukan lahan permukiman warga yang sudah menyetujui pendataan secara tertulis.',
        'Mengundang akademisi hukum adat dari universitas terdekat untuk memberikan jaminan netral di hadapan tokoh masyarakat setempat.',
        'Menjalankan pemetaan awal hanya berdasarkan citra satelit dari kantor kabupaten sambil menunggu kesediaan tokoh adat membuka akses.'
      ],
      'Skor 5 memadukan penghormatan kearifan lokal lewat pemetaan partisipatif dengan kepastian administrasi negara.',
      'Skor 5 menempatkan komunitas adat sebagai subjek setara sekaligus memastikan akurasi batas; skor 4 sebatas sosialisasi normatif.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7511',
      'Dalam tim kerja unit pelayanan yang baru dibentuk, pegawai lintas wilayah kerap memicu ketegangan karena perbedaan gaya komunikasi: satu kelompok terbiasa berbicara sangat terus terang sedangkan kelompok lain menganggap nada tegas tersebut sebagai bentuk ketidakhormatan. Sebagai pemimpin tim, tindakan Anda adalah...',
      [
        'Menyusun tata cara komunikasi tim yang disepakati bersama dalam lokakarya singkat guna menyamakan makna pesan serta etika diskusi.',
        'Mengajak pegawai yang dianggap terlalu keras berdiskusi empat mata agar lebih memperhalus pilihan kata saat berbicara di depan tim.',
        'Mengelompokkan penugasan lapangan berdasarkan kecocokan gaya komunikasi agar kesalahpahaman antaranggotanya tidak mengganggu target.',
        'Mengingatkan dalam rapat rutin bahwa perbedaan watak daerah adalah hal lumrah sehingga semua anggota perlu saling berlapang dada.',
        'Mengalihkan sebagian besar diskusi kritis dari pertemuan tatap muka ke penyampaian tertulis melalui dokumen kolaborasi daring.'
      ],
      'Skor 5 tidak menghakimi salah satu budaya, melainkan membangun norma komunikasi bersama yang dihormati lintas latar belakang.',
      'Skor 5 merawat inklusivitas jangka panjang tim kerja; skor 4 masih membebankan penyesuaian hanya pada satu kelompok.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7512',
      'Panitia penyaluran bantuan sosial di daerah multikultural menyiapkan paket sembako darurat pascabanjir. Relawan menemukan sebagian paket mengandung bahan pangan olahan yang bertentangan dengan aturan diet keagamaan mayoritas pengungsi maupun pantangan kesehatan warga lansia. Langkah Anda sebagai koordinator adalah...',
      [
        'Mengelompokkan ulang stok aman di posko, menukar barang berisiko lewat mitra pangan lokal, dan melabeli paket secara inklusif.',
        'Membagikan paket sesuai daftar kebutuhan medis dan keyakinan sambil meminta warga yang berpantangan menukar secara langsung di meja.',
        'Menarik seluruh stok paket bermasalah dari jalur distribusi hari ini dan menunda penyaluran hingga pengiriman baru dari pusat tiba.',
        'Memisahkan bahan bermasalah secara diam-diam tanpa pengumuman agar tidak menimbulkan keresahan sosial di kalangan para pengungsi.',
        'Menyerahkan seluruh paket apa adanya disertai imbauan lisan agar penerima memilah sendiri isi paket sesuai keyakinan masing-masing.'
      ],
      'Skor 5 sigap merespons sensitivitas keyakinan sekaligus menjaga ketepatan bantuan darurat lewat pelabelan dan substitusi cepat.',
      'Skor 5 melindungi keberagaman dan kebutuhan rentan tanpa menghentikan bantuan; skor 3 menahan bantuan terlalu lama.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7513',
      'Pemerintah kota menggulirkan program penataan kawasan pasar tradisional menjadi pasar modern digital dengan transaksi non-tunai. Pedagang lanjut usia menolak keras karena merasa budaya tawar-menawar langsung terancam dan tidak terbiasa memakai ponsel pintar. Sikap Anda sebagai tim pelaksana adalah...',
      [
        'Mempertahankan interaksi tawar-menawar secara hybrid, memberi pendampingan tunai/QR bertahap di tiap lorong, dan ajak tokoh pasar.',
        'Membuka posko pelatihan aplikasi pembayaran digital selama sepekan di kantor kelurahan bagi anak-anak pedagang yang melek teknologi.',
        'Memberikan masa keringanan transaksi tunai penuh selama enam bulan sebelum mewajibkan pembayaran non-tunai untuk semua kios pasar.',
        'Mendahulukan penerapan transaksi digital pada blok kios pedagang muda agar menjadi contoh keberhasilan bagi pedagang lain di kawasan itu.',
        'Melakukan sosialisasi manfaat pencatatan keuangan digital modern pada rapat paguyuban pedagang agar penolakan berangsur berkurang.'
      ],
      'Skor 5 memodernisasi layanan tanpa merampas ruang sosial-ekonomi pedagang senior serta mendampingi secara langsung di lapangan.',
      'Skor 5 menghargai transisi budaya kerja pasar rakyat sekaligus mendorong adaptasi inklusif.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7514',
      'Anda ditempatkan di kantor layanan kabupaten yang sebagian besar pegawainya masih terbiasa melayani warga memakai dialek daerah. Seorang pemohon perantau dari provinsi lain mengeluhkan petugas terkesan dingin dan tidak ramah karena ia tidak memahami istilah yang digunakan di loket. Tindakan Anda adalah...',
      [
        'Menyambut pemohon ramah dalam bahasa Indonesia, membantu terjemahkan kebutuhan, lalu mengusulkan standar sapaan inklusif ke tim.',
        'Minta maaf kepada pemohon atas kesalahpahaman komunikasi dan mengantarnya langsung ke petugas loket yang lebih fasih berbahasa baku.',
        'Mengajak rekan petugas berbicara menggunakan bahasa Indonesia secara penuh ketika melayani pemohon yang tampak berasal dari luar daerah.',
        'Menjelaskan kepada pemohon bahwa bahasa daerah memang sering terbawa tanpa bermaksud membedakan perlakuan kepada warga pendatang.',
        'Menambahkan papan petunjuk dwibahasa Indonesia dan bahasa daerah setempat di ruang tunggu agar warga pendatang mudah memahami alur.'
      ],
      'Skor 5 menolong warga pendatang segera dengan bahasa pemersatu sekaligus membangun kebiasaan layanan ramah tanpa menghapus budaya lokal.',
      'Skor 5 memadukan pelayanan inklusif dengan edukasi tim; skor 4 menyelesaikan kasus sesaat namun tidak membenahi standar layanan.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7515',
      'Seorang pemohon perempuan dari komunitas minoritas datang ke kantor catatan sipil sambil mengenakan busana tradisional daerahnya. Saat mengambil nomor, beberapa pengunjung berbisik mencibir penampilannya sehingga ia tampak canggung dan hendak pulang sebelum dilayani. Sebagai petugas penerimaan tamu, tindakan Anda adalah...',
      [
        'Menyapa pemohon secara hangat penuh hormat, menyilakannya ke ruang tunggu nyaman, dan mengingatkan suasana tertib ke pengunjung.',
        'Mempersilakan pemohon langsung menuju loket khusus agar ia tidak terlalu lama berada di tengah ruang tunggu yang kurang kondusif itu.',
        'Menjelaskan dengan senyum ramah bahwa berkasnya dapat dibantu di meja informasi supaya proses verifikasi awalnya segera tuntas.',
        'Menenangkan suasana ruangan dengan memanggil nomor antrean secara tegas agar perhatian pengunjung kembali berfokus ke papan antrean.',
        'Mengantarnya masuk lebih cepat ke loket pemeriksaan dan melaporkan kejadian cibiran antarwarga itu kepada kepala regu keamanan.'
      ],
      'Skor 5 melindungi martabat pemohon tanpa membeda-bedakan antrean sekaligus menanamkan iklim layanan bebas diskriminasi.',
      'Skor 5 menjaga keadilan sosial budaya dan kenyamanan ruang publik; skor 4 baik namun justru memisahkan pemohon dari ruang umum.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7516',
      'Saat dinas Anda menyusun acara pisah sambut pegawai dan doa syukur akhir tahun, usulan tanggal jatuh bertepatan dengan hari ibadah rutin salah satu kelompok keagamaan pegawai. Sebagian panitia menganggap jumlah pegawai kelompok tersebut hanya sedikit sehingga jadwal bisa tetap dipaksakan. Sikap Anda adalah...',
      [
        'Mengusulkan pergeseran jam atau hari agar seluruh pegawai bisa hadir penuh tanpa mengorbankan kewajiban ibadah keyakinan mana pun.',
        'Tetap menyelenggarakan acara sesuai jadwal semula tetapi menyediakan tautan siaran langsung agar pegawai beribadah tetap mengikuti.',
        'Menyelenggarakan acara doa syukur lintas iman dalam bentuk hening cipta singkat agar pelaksanaannya tidak memakan waktu jam ibadah.',
        'Meminta perwakilan kelompok pegawai minoritas menentukan sendiri apakah acara perlu digeser atau mereka cukup mengirim wakil hadir.',
        'Membatalkan sesi doa bersama dalam susunan acara agar kegiatan murni bersifat ramah tamah umum sepanjang hari kerja berlangsung.'
      ],
      'Skor 5 menempatkan kesetaraan martabat pegawai di atas efisiensi semu panitia sehingga harmoni kerja terjaga nyata.',
      'Skor 5 mewujudkan toleransi aktif tanpa mendominasi minoritas; skor 4 meminggirkan partisipasi fisik rekan minoritas.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7517',
      'Di kecamatan perbatasan tempat Anda bertugas, dua desa bertetangga yang berasal dari latar etnis berbeda memperebutkan jadwal giliran penggunaan mobil layanan keliling dinas akibat kesalahan pengumuman jadwal bulan lalu. Tokoh kedua desa mulai memanas di grup percakapan warga. Tindakan Anda adalah...',
      [
        'Mengundang tokoh kedua desa bersama camat ke balai kecamatan, akui salah pengumuman, dan tetapkan jadwal adil dengan layanan tambahan.',
        'Mengumumkan revisi jadwal baru di media sosial resmi kecamatan sembari mengarahkan layanan keliling ke desa yang penduduknya terbanyak.',
        'Menonaktifkan sementara layanan keliling pekan ini hingga kondisi percakapan warga mereda dan memusatkan layanan di kantor kecamatan.',
        'Membagi waktu mobil layanan masing-masing setengah hari untuk setiap desa secara mendadak tanpa berkoordinasi dahulu dengan tokoh desa.',
        'Mengutus pegawai asal salah satu etnis untuk berbicara terpisah guna mendinginkan suasana dengan kelompok warga desanya terlebih dahulu.'
      ],
      'Skor 5 meredam gesekan sosial dengan keterbukaan mengakui kekeliruan teknis, mediasi setara, serta kompensasi layanan adil.',
      'Skor 5 menjamin netralitas dan keadilan lintas etnis; skor 3 justru menghentikan layanan yang sangat dibutuhkan warga.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7518',
      'Instansi Anda menerima relokasi puluhan aparatur dari kantor pusat ke kawasan ibu kota dan pusat layanan baru di luar Jawa. Beberapa rekan mengeluh kesulitan beradaptasi dengan adat sopan santun lokal hingga menimbulkan gesekan kecil dengan pemilik rumah sewa setempat. Langkah konstruktif Anda adalah...',
      [
        'Mengajak rekan berdialog dengan pengurus lingkungan setempat dan menyusun panduan saku norma adat lokal bagi pegawai pendatang.',
        'Menganjurkan rekan pendatang lebih berhati-hati serta menghindari interaksi yang berpotensi menyinggung kebiasaan warga sekitar.',
        'Meminta bagian kepegawaian kantor baru mengadakan sesi pengenalan budaya lokal resmi pada program orientasi pegawai bulan depan.',
        'Menengahi langsung keluhan pemilik rumah sewa sambil membela kebiasaan rekan pendatang bahwa mereka masih dalam masa penyesuaian.',
        'Mengusulkan kepada pimpinan kantor agar seluruh pegawai pindahan ditempatkan di kompleks asrama dinas terpisah dari permukiman warga.'
      ],
      'Skor 5 menjembatani integrasi budaya secara aktif antara pegawai baru dan masyarakat lokal agar tercipta kohesi sosial.',
      'Skor 5 membangun adaptasi proaktif serta menghargai kearifan lokal; skor 2 mengisolasi ASN dari masyarakat sekitar.'
    ],

    /* ==================== TIK & KEAMANAN SIBER (9 SOAL) ==================== */
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7519',
      'Saat merevisi kode otomasi pengolah data pelamar di repositori internal bersama, Anda tidak sengaja menemukan bahwa seorang rekan meninggalkan file konfigurasi berisi sandi basis data produksi dan kunci API layanan kependudukan dalam teks polos. Tindakan paling bertanggung jawab Anda adalah...',
      [
        'Segera meminta tim pengelola kredensial mencabut dan memutar kunci baru, membersihkan riwayat file, serta mengedukasi keamanan kode.',
        'Menghapus berkas konfigurasi tersebut langsung pada komit terbaru agar tidak terlihat oleh pengguna lain yang mengakses repositori.',
        'Mengirim pesan pribadi kepada rekan tersebut agar segera mengganti kata sandi basis datanya pada malam hari saat server sedang sepi.',
        'Mengunci akses seluruh anggota repositori untuk sementara waktu sampai rapat evaluasi mingguan dengan kepala seksi teknologi selesai.',
        'Memindahkan berkas kredensial ke folder penyimpanan awan terpisah agar tidak bercampur dengan skrip aplikasi di dalam repositori.'
      ],
      'Skor 5 melakukan remediasi siber tuntas: rotasi kredensial (kunci lama dianggap kompromi), pembersihan jejak, dan pencegahan tim.',
      'Skor 5 memahami bahwa kredensial teks polos di riwayat git tetap berisiko jika hanya dihapus komitnya tanpa rotasi kunci.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7520',
      'Menjelang batas waktu paparan evaluasi anggaran sore hari, dua rekan di divisi Anda menyalin data pengaduan masyarakat—lengkap dengan NIK, alamat rumah, dan keluhan kesehatan warga—lalu menempelkannya ke layanan chatbot AI generatif publik agar cepat dirangkum. Sebagai koordinator substansi, tindakan Anda adalah...',
      [
        'Menghentikan unggahan lanjutan, hapus riwayat chat, ganti rangkuman manual/teranonim, dan laporkan insiden data sesuai UU PDP.',
        'Memperingatkan keduanya agar menghapus nama dan alamat warga sebelum menyalin pengaduan berikutnya ke layanan AI publik tersebut.',
        'Tetap memakai hasil rangkuman untuk rapat sore agar jadwal tidak kacau sembari mengingatkan bahwa aturan melarang unggah data pribadi.',
        'Meminta bagian teknologi memblokir total akses seluruh situs AI generatif pada jaringan kantor sebelum mendapat izin kepala biro.',
        'Menyusun ulang seluruh paparan secara manual sendirian tanpa membahas penggunaan AI tersebut agar tidak memicu konflik internal tim.'
      ],
      'Skor 5 melindungi data spesifik warga sesuai UU 27/2022 (PDP), memitigasi paparan aktif, serta memastikan tata kelola AI instansi berjalan.',
      'Skor 5 mengedepankan kepatuhan UU PDP dan keamanan data publik dibanding kecepatan sesaat; skor 4 membiarkan paparan awal tanpa lapor insiden.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7521',
      'Seorang peneliti perguruan tinggi mitra meminta ekspor data mentah penerima bantuan sosial selama lima tahun beserta data biometrik pencocokan wajah untuk riset efektivitas program, dengan melampirkan surat pengantar fakultas. Atasan meminta Anda membantu kelancaran riset tersebut. Tindakan Anda adalah...',
      [
        'Menolak data mentah, jelaskan batas data spesifik UU PDP, lalu tawarkan dataset anonim/teragregasi sesuai perjanjian resmi PPID.',
        'Mengirimkan data nama dan alamat tanpa mengikutsertakan berkas biometrik karena dianggap sudah cukup menjaga privasi penerima.',
        'Meminta peneliti menandatangani surat pernyataan tidak menyebarkan data sebelum mengirimkan salinan terenkripsi melalui surel dinas.',
        'Meneruskan permintaan peneliti sepenuhnya kepada atasan agar beliau memutuskan perlu atau tidaknya pembukaan berkas mentah tersebut.',
        'Mengabulkan permintaan dengan menghapus kolom nama lengkap namun tetap membiarkan nomor induk kependudukan asli sebagai penanda unik.'
      ],
      'Skor 5 menyeimbangkan dukungan riset akademis dan kepatuhan ketat UU PDP melalui anonimisasi/agregasi dan perjanjian berbagi data sah.',
      'Skor 5 menutup risiko identifikasi ulang data sensitif warga; skor 2 membiarkan NIK terbuka sehingga tetap bisa dilacak.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7522',
      'Dalam kelompok percakapan kepegawaian kantor, muncul tautan laman menyerupai portal resmi Kepegawaian dengan iming-iming pemutakhiran data tunjangan kinerja yang meminta pengisian NIP, kata sandi SSO, dan kode OTP dalam waktu dua jam. Beberapa pegawai mengaku sudah mengisi formulir. Langkah cepat Anda adalah...',
      [
        'Mengumumkan peringatan phishing di grup, melapor ke tim CSIRT/kepegawaian untuk blokir domain, dan arahkan korban ganti sandi.',
        'Memeriksa keaslian alamat domain laman lebih dulu sebelum menulis pengumuman singkat di grup agar warga kantor berhenti mengeklik tautan.',
        'Menghapus pesan tautan tersebut selaku anggota aktif grup agar pegawai lain yang belum membukanya tidak ikut terjebak mengisi data.',
        'Melaporkan nomor pengirim tautan tersebut langsung kepada kepala subbagian kepegawaian agar dicatat sebagai pelanggaran disiplin internal.',
        'Menghubungi satu per satu rekan yang sudah mengisi formulir secara pribadi supaya mereka tidak panik dan segera mengaktifkan ulang akunnya.'
      ],
      'Skor 5 menggabungkan pencegahan massal di grup, eskalasi insiden ke CSIRT untuk mitigasi kredensial korban, dan tindak lanjut terukur.',
      'Skor 5 menahan eskalasi kompromi akun SSO instansi secara cepat; skor 4 belum menggerakkan pengamanan akun korban yang sudah terlanjur masuk.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7523',
      'Pada malam penutupan lelang pengadaan elektronik barang daerah, sertifikat tanda tangan elektronik terintegrasi BSrE mengalami antrean verifikasi panjang sehingga puluhan dokumen berita acara terlambat tertanda tangani tepat pukul 23.59. Sebagian pihak meminta pengunggahan dokumen pdf tanpa TTE resmi. Sikap Anda sebagai admin sistem adalah...',
      [
        'Menolak pengabaian TTE, dokumentasikan bukti log kendala resmi bersama BSSN/BSrE, lalu koordinasi penyesuaian tenggat sesuai prosedur.',
        'Mengizinkan pengunggahan pindai tanda tangan basah sementara malam ini dengan syarat harus diganti dokumen ber-TTE keesokan paginya.',
        'Membiarkan sistem tetap menerima seluruh berkas hingga antrean TTE selesai terverifikasi lalu menutup portal pada pagi harinya sepihak.',
        'Mengumumkan penutupan portal tepat sesuai jadwal pukul 23.59 dengan alasan keterlambatan akses peserta di menit akhir adalah risiko sendiri.',
        'Meminta seluruh penyedia mencoba mengunggah ulang berkas dalam ukuran lebih kecil agar antrean tanda tangan elektronik berjalan lebih ringan.'
      ],
      'Skor 5 menjaga keabsahan nirsangkal TTE (integritas hukum transaksi) sekaligus mengaktifkan jalur resmi penanganan gangguan teknis.',
      'Skor 5 menegakkan keabsahan hukum digital tanpa mengorbankan keadilan peserta; skor 4 melemahkan standar otentikasi TTE.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7524',
      'Ketika mengevaluasi portal pengaduan publik yang baru diluncurkan, Anda mendapati fitur pelacakan status laporan hanya memakai nomor urut sederhana tanpa kode verifikasi sehingga siapa pun bisa mengintip isi keluhan pribadi dan identitas pelapor lain dengan mengubah angka URL. Tindakan paling tepat Anda adalah...',
      [
        'Melaporkan celah keamanan (IDOR) ke tim teknis dan pimpinan, dorong patch verifikasi acak, serta audit log akses data sensitif.',
        'Menyarankan tim pengembang menonaktifkan fitur pencarian status pelaporan sementara hingga mereka menemukan waktu perbaikan bulan depan.',
        'Mengirim pemberitahuan tertulis kepada administrator agar ke depan setiap aduan yang masuk otomatis disensor nama pelapornya di layar.',
        'Menguji langsung beberapa nomor urut lain lalu menyimpan tangkapan layar temuannya untuk dipaparkan pada rapat evaluasi triwulan mendatang.',
        'Menghubungi pengembang vendor pengelola portal secara informal lewat pesan singkat agar segera menyembunyikan tampilan detail aduan warga.'
      ],
      'Skor 5 menangani kebocoran kerahasiaan data (IDOR) dengan pelaporan resmi cepat, penutupan celah melalui token aman, dan pemeriksaan log insiden.',
      'Skor 5 menunjukkan literasi keamanan aplikasi SPBE dan UU PDP secara utuh; skor 3 menunggu triwulan membiarkan data warga terekspos.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7525',
      'Anda mendapati seorang pegawai yang telah dimutasi ke unit lain tiga bulan lalu masih memiliki hak akses administrator penuh pada aplikasi keuangan unit Anda, bahkan baru-baru ini masih tercatat login melihat rekap transaksi sensitif. Sebagai pengelola sistem aplikasi, langkah Anda adalah...',
      [
        'Segera menonaktifkan akses administratornya sesuai aturan hak minimum, audit log aktivitas login tersebut, dan lapor pimpinan.',
        'Menghubungi pegawai tersebut terlebih dahulu untuk menanyakan alasan ia masih mengakses aplikasi sebelum mencabut akun aksesnya.',
        'Mengubah peran akun pegawai pindahan tersebut menjadi mode baca saja supaya ia tetap dapat melihat data apabila masih dibutuhkan.',
        'Menambahkan aturan baru pada daftar periksa administrasi agar setiap surat keputusan mutasi diiringi peninjauan hak akses bulan depan.',
        'Membekukan seluruh akun administrator cadangan sampai bagian kepegawaian mengirimkan daftar lengkap pegawai aktif terbaru.'
      ],
      'Skor 5 menerapkan prinsip least privilege dengan mencabut akses segera, memverifikasi dampak lewat log audit, dan membenahi tata kelola.',
      'Skor 5 menutup risiko penyalahgunaan kewenangan dan kebocoran data keuangan secara prosedural dan akuntabel.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7526',
      'Layanan kesehatan daerah menggunakan modul algoritma penentuan prioritas antrean bantuan alat bantu bagi warga miskin. Setelah dievaluasi tiga bulan, ternyata modul tersebut selalu menaruh warga di wilayah tanpa sinyal seluler di prioritas terbawah karena parameter keaktifan aplikasi ponsel. Langkah Anda adalah...',
      [
        'Mengusulkan penyesuaian bobot algoritma bersama tim teknis dan layanan, verifikasi data warga luring, serta dokumentasikan koreksinya.',
        'Memperbaiki secara manual urutan daftar tunggu warga dari wilayah blank spot yang sempat mengajukan pengaduan di loket kantor.',
        'Tetap menggunakan urutan sistem otomatis sambil menerbitkan pengumuman agar warga daerah pinggiran rutin memperbarui status lewat kader.',
        'Menghentikan seluruh modul penyaringan prioritas otomatis dan mengembalikan seluruh proses penilaian bantuan menjadi verifikasi berkas manual.',
        'Mengirimkan keluhan teknis mengenai ketidakadilan parameter sistem itu kepada penyedia perangkat lunak agar diperbaiki di kontrak baru.'
      ],
      'Skor 5 mengoreksi bias digital secara sistemik agar inklusi warga miskin tanpa sinyal tetap adil tanpa membuang seluruh otomatisasi.',
      'Skor 5 memadukan pemanfaatan TIK adaptif dan keadilan pelayanan publik; skor 4 hanya menambal kasus aduan individual.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7527',
      'Salah satu komputer di ruang pelayanan terindikasi terkena serangan ransomware yang mulai mengenkripsi berkas arsip harian dan terhubung ke folder bersama jaringan kantor. Beberapa staf meminta file tetap dibuka karena khawatir arsip pekan ini hilang. Tindakan cepat pertama dan lanjutan Anda adalah...',
      [
        'Putus jaringan unit terdampak, tolak tebusan, lapor CSIRT/TI, lalu pulihkan lewat cadangan luring.',
        'Memulai ulang seluruh komputer di ruangan dengan harapan proses enkripsi berhenti sebelum menyentuh folder bersama unit keuangan.',
        'Menggunakan perangkat lunak pemulih berbayar gratis dari internet untuk mencoba mendekripsi kembali dokumen layanan yang terkunci.',
        'Meminta staf segera menyalin sebanyak mungkin dokumen yang masih bisa dibuka ke flashdisk pribadi agar pekerjaan tetap berjalan.',
        'Melaporkan gejala lambatnya komputer kepada tim teknis sekaligus tetap membiarkan staf mengakses folder bersama yang belum terkena.'
      ],
      'Skor 5 mencegah penyebaran ransomware lateral (isolasi jaringan instan), menghindari kontaminasi USB, dan mengandalkan backup luring resmi.',
      'Skor 5 mempraktikkan prosedur insiden siber BSSN/IIV yang tepat; skor 2 menggunakan flashdisk malah memperluas infeksi.'
    ],

    /* ==================== PROFESIONALISME & INTEGRITAS (9 SOAL) ==================== */
    [
      'Profesionalisme',
      'SKD-TKP-X7528',
      'Pada pekan terakhir bulan Desember, atasan meminta Anda menandatangani Berita Acara Serah Terima (BAST) pekerjaan sistem jaringan selesai 100% agar anggaran tahun berjalan tidak hangus dan terserap optimal, padahal pemasangan perangkat di dua kecamatan baru mencapai 85%. Sikap berintegritas Anda adalah...',
      [
        'Menolak tegas menandatangani BAST 100%, dokumentasikan progres riil 85% apa adanya, dan ajukan mekanisme penyelesaian sesuai aturan.',
        'Menandatangani BAST 100% dengan membuat surat pernyataan pribadi dari penyedia bahwa sisa 15% wajib beres pada minggu pertama Januari.',
        'Mengundurkan diri sementara dari tim pemeriksa barang tanpa menyerahkan catatan progres fisik agar tidak menanggung risiko temuan audit.',
        'Menunda penandatanganan hingga tanggal tiga puluh satu Desember malam sambil terus mendesak penyedia menambah tenaga kerja lapangan.',
        'Meminta persetujuan lisan pejabat pembuat komitmen lebih dulu sebagai payung tanggung jawab apabila di kemudian hari diperiksa BPK.'
      ],
      'Skor 5 menegakkan akuntabilitas dokumen keuangan negara (anti BAST fiktif) sambil menawarkan penyelesaian administratif yang sah.',
      'Skor 5 menjaga integritas pelaporan fisik 100%; skor 4 menunda tanpa solusi tata kelola maupun pendokumentasian progres faktual.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7529',
      'Sebagai auditor atau analis pengawasan internal yang sedang mengevaluasi kepatuhan tata kelola aplikasi di sebuah instansi mitra, Anda diundang menjadi narasumber seminar instansi tersebut dengan honorarium melebihi standar biaya masukan resmi. Sikap profesional Anda adalah...',
      [
        'Menolak tugas narasumber selama proses evaluasi berjalan untuk menghindari benturan kepentingan dan menjaga objektivitas penilaian.',
        'Menerima undangan agar sinergi antarlembaga terjaga baik, lalu melaporkan kelebihan honorariumnya ke Unit Pengendalian Gratifikasi.',
        'Meminta persetujuan atasan untuk tampil sebagai narasumber tanpa menerima honorarium sepeser pun supaya tetap terbebas dari bias.',
        'Mengirimkan bahan paparan tertulis kepada panitia dan mengusulkan rekan lain dari divisi non-pengawasan sebagai pembicara pengganti.',
        'Menghadiri acara seminar sesudah penandatanganan laporan hasil pengawasan selesai bulan depan sehingga secara waktu tidak berbenturan.'
      ],
      'Skor 5 menjaga independensi pengawasan dan membebaskan diri dari potensi benturan kepentingan maupun imbalan berlebih.',
      'Skor 5 memahami bahwa independensi dan bebas benturan kepentingan adalah inti integritas profesi aparatur pengawasan dan ASN.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7530',
      'Anda melihat rekan satu tim yang berada di bawah pengawasan Anda menitipkan kartu akses masuk kantor dan melaporkan presensi kerja lapangan fiktif pada aplikasi kepegawaian agar tetap menerima tunjangan kinerja penuh selama mengurus urusan bisnis pribadinya. Rekan tersebut saudara dekat kepala bagian. Tindakan Anda adalah...',
      [
        'Mengumpulkan bukti log faktual, menegur rekan secara langsung dengan aturan disiplin PP 94/2021, lalu lapor lewat jalur pengawasan.',
        'Memberi nasihat secara kekeluargaan agar segera menghentikan kebiasaan tersebut tanpa mencatat temuan agar hubungan kerja tidak retak.',
        'Menyampaikan situasi secara tidak langsung dalam rapat umum tentang pentingnya kejujuran presensi bagi seluruh staf tanpa menyebut nama.',
        'Melaporkan isu kecurangan presensi tersebut secara anonim melalui kanal media sosial pengaduan publik instansi supaya cepat diproses.',
        'Mengabaikan karena penilaian disiplin atasannya sudah ditangani langsung oleh kepala bagian yang masih memiliki hubungan keluarga dengannya.'
      ],
      'Skor 5 menunjukkan keteguhan etika berbasis bukti objektif PP 94/2021 tanpa tebang pilih hubungan keluarga maupun fitnah terbuka.',
      'Skor 5 memadukan ketegasan prosedural dan pengawasan akuntabel; skor 4 gagal mengoreksi pelanggaran berulang yang berimplikasi keuangan negara.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7531',
      'Dua jam sebelum acara rapat kerja nasional dimulai, Anda menyadari adanya kesalahan perhitungan persentase pertumbuhan pada salindia paparan Kepala Badan yang sudah dicetak ke dalam buku panduan peserta. Hanya Anda yang mengetahui kekeliruan kecil tersebut. Tindakan bertanggung jawab Anda adalah...',
      [
        'Segera melapor kepada pimpinan dengan angka terkoreksi, siapkan lembar ralat ringkas dan pembaruan salindia sebelum paparan dimulai.',
        'Langsung mengubah angka pada berkas salindia digital saat acara berlangsung diam-diam tanpa merevisi buku panduan peserta yang tercetak.',
        'Menyampaikan kesalahan angka tersebut kepada pimpinan seusai sesi paparan utama berakhir supaya tidak memecah konsentrasi pembicara.',
        'Mengabaikan selisih perhitungan persentase kecil itu karena tren kesimpulan umum grafik pada salindia dinilai tetap menunjukkan arah yang sama.',
        'Meminta staf percetakan mencetak ulang seluruh halaman terkait meski berisiko membuat jadwal pembukaan rapat kerja nasional menjadi molor.'
      ],
      'Skor 5 bersikap akuntabel dan tanggap di bawah tekanan waktu agar pimpinan tidak memaparkan data keliru di forum nasional.',
      'Skor 5 menjaga kredibilitas data lembaga secara cepat dan realistis; skor 3 terlambat melapor setelah data keliru terlanjur dipaparkan.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7532',
      'Anda terpilih mengikuti pelatihan sertifikasi kompetensi teknis berkuota terbatas selama lima hari kerja penuh—yang sangat dibutuhkan unit kerja Anda—namun jadwalnya bertepatan dengan tenggat evaluasi laporan kinerja triwulanan yang juga dipercayakan kepada Anda. Langkah profesional Anda adalah...',
      [
        'Menyusun prioritas kerja awal, koordinasi pelimpahan tugas terstruktur dengan atasan sebelum berangkat, dan tuntaskan kedua amanah.',
        'Mengajukan pengunduran diri dari pelatihan sertifikasi supaya dapat fokus penuh mengawal penyusunan laporan triwulanan di dalam kantor.',
        'Tetap mengikuti pelatihan secara penuh sembari mengerjakan penyusunan laporan pada malam hari tanpa mendelegasikan satu bagian pun.',
        'Meminta atasan mencari pengganti baru untuk seluruh pekerjaan laporan triwulanan karena kewajiban pengembangan kompetensi sudah dijadwalkan.',
        'Mengikuti acara pembukaan pelatihan pada hari pertama saja lalu izin kembali bekerja menyusun laporan hingga batas waktu pengiriman berakhir.'
      ],
      'Skor 5 menyeimbangkan kewajiban kinerja saat ini dan peningkatan kompetensi jangka panjang melalui pendelegasian terukur bersama atasan.',
      'Skor 5 mengoptimalkan kompetensi tanpa mengorbankan akuntabilitas target tim; skor 4 melepaskan peluang pengembangan kapasitas tim.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7533',
      'Sejumlah pemohon dari daerah melaporkan kepada Anda bahwa staf pengelola persuratan mengenakan "biaya percepatan fotokopi dan legalisir" secara tunai di luar tarif resmi PNBP, padahal berkas seharusnya gratis. Staf tersebut membela diri bahwa uang dipakai membeli kertas kantor yang sering habis. Sikap Anda adalah...',
      [
        'Menghentikan pungutan tunai saat itu juga, kembalikan hak pemohon bila ada, usulkan pengadaan ATK resmi, dan laporkan pelanggaran.',
        'Mengingatkan staf secara pribadi bahwa menarik uang tunai dari pemohon tidak boleh dilakukan walau alasannya kebutuhan alat tulis kantor.',
        'Mengajukan nota dinas penambahan anggaran kertas tanpa mempersoalkan pungutan sebelumnya karena uang tidak dipakai untuk pribadi staf.',
        'Memasang spanduk pemberitahuan "Layanan Gratis Tanpa Biaya" yang mencolok di meja penerimaan berkas agar warga berani menolak pungutan.',
        'Menunggu inspeksi mendadak tim pengawasan internal guna menindak perilaku staf tersebut supaya penegakan aturan terkesan objektif.'
      ],
      'Skor 5 meluruskan integritas bebas pungli ("tujuan baik tidak membenarkan cara ilegal"), memulihkan hak warga, dan menata logistik resmi.',
      'Skor 5 tegas menghentikan pungli dan membenahi kendala operasional secara sah; skor 3 mengabaikan ketidakpatuhan sebelumnya.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7534',
      'Ketika penyusunan pedoman teknis penyaluran hibah sedang berada di tahap pembahasan internal dan belum ditetapkan pimpinan, sahabat karib Anda yang mengelola koperasi meminta bocoran syarat kriteria penerima serta besaran skor penilaian agar proposalnya bisa disesuaikan lebih awal. Tindakan Anda adalah...',
      [
        'Tolak beri draf belum sah, jelaskan etika rahasia jabatan, dan beri tahu akses terbuka usai terbit.',
        'Memberikan gambaran tema umum program saja tanpa membocorkan rincian bobot penilaian angka agar persahabatan pribadi tetap terpelihara.',
        'Mengalihkan pembicaraan ke topik nonpekerjaan sambil memastikan draf aturan tidak lagi dibahas selama pertemuan santai berlangsung.',
        'Menyerahkan permohonan konsultasi koperasi sahabat Anda tersebut kepada rekan tim lain yang sama-sama memegang draf kriteria penilaian.',
        'Menginformasikan jadwal perkiraan pengumuman resmi saja agar koperasi sahabat Anda dapat bersiap secara adil seperti masyarakat lain.'
      ],
      'Skor 5 menjaga kerahasiaan jabatan dan asas keadilan publik secara tegas namun tetap santun terhadap kerabat/sahabat.',
      'Skor 5 menutup peluang persaingan tidak sehat; skor 4 baik namun tidak mengedukasi etika rahasia jabatan.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7535',
      'Anda baru menemukan bahwa salah satu pos pengeluaran operasional dalam laporan yang telah diserahkan bendahara lama ke bagian verifikasi menyertakan kuitansi makan rapat yang tanggalnya bertepatan dengan hari libur nasional. Pimpinan baru berharap laporan tahun lalu segera ditutup bersih. Sikap Anda adalah...',
      [
        'Melakukan klarifikasi bukti kegiatan resmi terlebih dulu, dokumentasikan temuan objektif, dan laporkan koreksi akuntabel sesuai aturan.',
        'Menanyakan langsung kebenaran kuitansi tersebut kepada mantan bendahara sebelum menentukan apakah berkas perlu dikoreksi atau diteruskan.',
        'Menutup laporan tanpa mengubah rincian lama karena selisih nilainya kecil dan seluruh tanggung jawab tahun anggaran lalu ada di pengelola lama.',
        'Menyisipkan catatan penjelasan umum pada lampiran berkas bahwa apabila ditemukan ketidaksesuaian akan diselesaikan oleh pengelola lama.',
        'Meminta bagian keuangan menarik keluar kuitansi hari libur tersebut dan menggantinya dengan nota rapat internal lain yang tanggalnya cocok.'
      ],
      'Skor 5 memegang teguh kejujuran bukti audit/SPJ: verifikasi fakta sebelum menuduh, tolak rekayasa nota, dan sajikan koreksi sah.',
      'Skor 5 akuntabel dan objektif terhadap bukti keuangan negara; skor 1 memalsukan bukti baru melanggar hukum.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7536',
      'Karena keterbatasan pegawai di unit kecamatan, Anda ditugaskan merangkap sebagai petugas penginput data usulan penerima bantuan sekaligus tim verifikator kelayakan lapangan—sebuah kondisi rangkap peran yang berpotensi menimbulkan konflik kontrol. Langkah prosedural terbaik Anda adalah...',
      [
        'Menjalankan tugas dengan pencatatan bukti berlapis transparan sambil mengusulkan pemisahan fungsi verifikasi silang kepada atasan.',
        'Melaksanakan kedua peran tersebut seperti biasa dengan sungguh-sungguh dan penuh kejujuran sampai ada formasi pegawai baru tahun depan.',
        'Menolak tugas verifikasi lapangan dan hanya bersedia menjalankan fungsi penginputan data agar tidak dianggap menyalahi tata kelola.',
        'Meminta salah satu tenaga honorer yang belum memiliki wewenang resmi untuk menggantikan tanda tangan kolom verifikator lapangan.',
        'Mengutamakan pengisian data usulan dari warga yang direkomendasikan langsung oleh perangkat desa untuk mempercepat proses verifikasi.'
      ],
      'Skor 5 adaptif menjaga layanan tetap berjalan di tengah keterbatasan SDM sambil membangun kontrol silang dan mencegah celah fraud.',
      'Skor 5 menerapkan prinsip pengendalian intern SPIP secara realistis di daerah; skor 3 menolak bekerja padahal warga menunggu bantuan.'
    ],

    /* ==================== ANTI RADIKALISME & MODERASI (9 SOAL) ==================== */
    [
      'Anti Radikalisme',
      'SKD-TKP-X7537',
      'Menjelang peluncuran kebijakan efisiensi energi subsidi pemerintah, beredar rekaman audio deepfake yang meniru suara pejabat instansi Anda seolah mengajak pegawai melakukan boikot pelayanan sebagai bentuk perlawanan terhadap pemerintah yang sah. Rekan mulai resah bertanya di grup internal. Tindakan Anda adalah...',
      [
        'Meminta grup menahan sebar ulang audio, verifikasi ke kanal resmi humas/PPID, bagikan klarifikasi faktual, dan lapor ke CSIRT/aparat.',
        'Menegaskan dalam grup bahwa suara pada rekaman audio tersebut pasti palsu sehingga pegawai diharapkan tetap fokus melayani masyarakat.',
        'Menghapus pesan berisi tautan rekaman audio tersebut dan mengganti topik pembicaraan di grup agar kekhawatiran rekan cepat mereda.',
        'Meneruskan audio tersebut kepada pejabat yang suaranya ditiru secara pribadi supaya beliau memberi penjelasan langsung kepada pegawai.',
        'Menyarankan rekan yang terlanjur bingung agar langsung mencari perbandingan pemberitaan dari portal berita arus utama yang terpercaya.'
      ],
      'Skor 5 melokalisir propaganda disinformasi berbasis AI, memverifikasi resmi, mengedukasi fakta, dan melapor lewat jalur keamanan.',
      'Skor 5 mengendalikan keresahan dengan literasi tabayyun dan eskalasi keamanan digital; skor 3 membiarkan potensi ancaman tidak terlacak.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7538',
      'Pada pekan orientasi pengenalan tata kelola birokrasi bagi calon pegawai baru, satu peserta menolak menandatangani pakta kesetiaan kepada Pancasila dan UUD 1945 dengan alasan hukum positif negara dianggap bertentangan dengan keyakinan kelompoknya. Sebagai pendamping orientasi, langkah paling tepat Anda adalah...',
      [
        'Mengajak dialog edukatif terkait kedudukan hukum sumpah ASN tanpa memaksa kasar, mendokumentasikan sikapnya, dan lapor ke pembina.',
        'Menjelaskan berulang kali bahwa penandatanganan pakta hanya syarat administratif belaka agar ia tidak dipersulit saat pemberkasan.',
        'Membiarkan peserta lain terus menasihati rekan tersebut sepanjang hari supaya ia terdorong menandatangani pakta karena faktor kebersamaan.',
        'Mengeluarkan peserta tersebut langsung dari ruangan orientasi dan membatalkan hak kehadirannya sebelum pimpinan kepegawaian memeriksa.',
        'Mengizinkannya tidak menandatangani pakta sementara sambil mencatat namanya supaya dipantau secara informal pada evaluasi masa percobaan.'
      ],
      'Skor 5 konsisten memegang prinsip wajib setia Pancasila ASN lewat pendekatan edukatif bermartabat dan pelaporan prosedural ke pembina SDM.',
      'Skor 5 menjaga konstitusi tanpa tindakan sewenang-wenang; skor 2 membiarkan pelanggaran prinsip dasar kepegawaian ASN.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7539',
      'Dalam seminar daring internal instansi tentang integritas pelayanan publik yang disiarkan langsung ke publik, seorang narasumber eksternal tiba-tiba menyisipkan ajakan mengganti sistem pemerintahan berdasarkan Pancasila dan merendahkan kelompok agama tertentu. Sebagai moderator acara, tindakan cepat Anda adalah...',
      [
        'Menyela secara santun, meluruskan tema sesuai etika kebangsaan dan netralitas acara resmi, menutup segmen menyimpang, serta lapor.',
        'Mematikan fitur kolom komentar penonton terlebih dahulu dan menunggu narasumber menuntaskan paparannya selama lima menit sisa waktu.',
        'Membacakan sanggahan singkat dari pesan peserta pada sesi tanya jawab akhir sebagai bentuk penyeimbangan materi seminar yang terlanjur lewat.',
        'Membiarkan paparan selesai dengan tetap mencatat keberatan dalam laporan panitia sebagai alasan tidak mengundang narasumber itu lagi.',
        'Menghentikan siaran langsung tanpa penjelasan resmi dan mengirimkan permohonan maaf singkat tertulis kepada peserta setelah acara bubar.'
      ],
      'Skor 5 sigap menjaga ruang resmi lembaga dari propaganda intoleran dan anti-Pancasila secara bermartabat lalu menindaklanjuti laporan resmi.',
      'Skor 5 mengambil kendali etis secara langsung dan prosedural; skor 3 membiarkan diseminasi paham ekstrem terus mengalir di kanal resmi.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7540',
      'Ketika bertugas di sebuah kecamatan, seorang tokoh lokal berpengaruh berjanji mengoordinasi warga mendukung program desa digital dengan syarat anggaran pemberdayaan UMKM hanya disalurkan kepada kelompok binaan organisasi eksklusif miliknya dan mengecualikan warga beda pandangan. Sikap tegas dan bijak Anda adalah...',
      [
        'Menolak persyaratan eksklusif dengan santun, tegaskan asas keadilan program negara, ajak berdialog inklusif, dan lapor pimpinan wilayah.',
        'Menerima sebagian rekomendasi tokoh tersebut sebagai jalan tengah guna mempercepat adopsi layanan digital di tahap uji coba bulan pertama.',
        'Menyalurkan anggaran pemberdayaan sepenuhnya melalui jalur perangkat desa tanpa melibatkan organisasi masyarakat mana pun demi ketenangan.',
        'Menunda peluncuran program desa digital di kecamatan tersebut sampai tokoh lokal mengubah sikap eksklusifnya terhadap kelompok warga lain.',
        'Menyetujui penyaluran awal kepada kelompok binaan tokoh terlebih dahulu dengan catatan alokasi tahap kedua wajib diberikan ke warga lainnya.'
      ],
      'Skor 5 menolak eksklusivisme dan pemaksaan kelompok dengan cara dialog bermartabat sambil mempertahankan program layanan publik bagi semua.',
      'Skor 5 menegakkan Sila ke-5 dan kesetaraan hak warga tanpa diskriminasi; skor 2 berkompromi terhadap intoleransi politik-sosial.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7541',
      'Anda menemukan bahwa mahasiswa magang di unit layanan humas mengelola draf unggahan media sosial yang menyertakan tautan menuju kanal kelompok tertutup dengan konten ajaran kebencian dan seruan melawan simbol negara. Draf tersebut belum sempat ditayangkan ke publik. Tindakan Anda adalah...',
      [
        'Menarik draf unggahan, mencabut akses akun sementara, berdialog klarifikasi dengan bukti, dan melapor ke pembina serta kampusnya.',
        'Menghapus seluruh draf unggahan tersebut dan mengganti kata sandi media sosial unit tanpa menyampaikan pembinaan kepada mahasiswa.',
        'Mengingatkan mahasiswa magang secara lisan agar berhati-hati memilih tautan referensi luar dan tidak menayangkan konten berbau politik.',
        'Memulangkan mahasiswa magang tersebut secara mendadak pada hari yang sama tanpa catatan kronologi resmi maupun diskusi bersama dosennya.',
        'Menceritakan kejadian tersebut kepada seluruh staf lain di ruangan sebagai bahan kewaspadaan sebelum meminta atasan menangani kelanjutannya.'
      ],
      'Skor 5 mengamankan kanal resmi instansi segera, melakukan klarifikasi-pembinaan terukur berbasis bukti, dan melibatkan pihak pembina berwenang.',
      'Skor 5 menyeimbangkan ketegasan proteksi informasi publik, pencegahan dini radikalisasi generasi muda, dan koordinasi kelembagaan.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7542',
      'Sebuah selebaran bernada provokatif tertempel di papan pengumuman kantin kantor, mengajak pegawai memboikot rapat kerja lintas bidang yang melibatkan staf dari suku dan agama tertentu dengan tuduhan diskriminatif tanpa dasar faktual. Anda yang pertama melihatnya. Langkah paling tepat Anda adalah...',
      [
        'Mendokumentasikan foto bukti, mencabut selebaran, laporkan kepada pimpinan/pengamanan untuk penelusuran fakta, dan suarakan persatuan.',
        'Merobek langsung selebaran tersebut lalu membuangnya ke tempat sampah agar pegawai lain tidak ikut terprovokasi saat waktu makan siang.',
        'Memotret selebaran tersebut lalu mengirimkannya ke grup besar semua pegawai sambil menanyakan siapa yang memasangnya di kantin kantor.',
        'Melaporkan temuan kepada kepala subbagian umum saja dengan membiarkan selebaran tetap tertempel sebagai bukti pemeriksaan di tempat.',
        'Mengingatkan rekan kerja di meja makan siang bahwa isu semacam itu tidak benar dan mengajak tetap fokus menghadiri rapat lintas bidang.'
      ],
      'Skor 5 mengamankan barang bukti dan melapor resmi sekaligus mencegah provokasi menyebar lebih luas maupun memicu tuduhan liar.',
      'Skor 5 bertindak taktis: dokumentasi bukti, hentikan penyebaran, eskalasi jalur resmi, dan jaga kohesi lintas SARA.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7543',
      'Dalam seleksi panitia pembangunan gedung layanan publik di lingkungan warga, beberapa anggota panitia menolak mencantumkan satu warga yang memenuhi syarat keahlian hanya karena stigma bahwa salah satu kerabat jauhnya pernah ditahan kasus organisasi terlarang meski warga tersebut bersih dan taat NKRI. Sikap Anda adalah...',
      [
        'Menegaskan penilaian harus objektif pada rekam jejak pribadi tanpa stigma keturunan, dan tetap membuka koordinasi wajar sesuai hukum.',
        'Mengajak panitia berdiskusi tertutup untuk menggantikan posisi warga tersebut oleh tokoh lingkungan netral demi menjaga kondusivitas warga.',
        'Menyetujui penolakan mayoritas panitia agar rencana pembangunan gedung layanan masyarakat tidak tertunda karena polemik berkepanjangan.',
        'Menyarankan warga tersebut membantu kegiatan pembangunan gedung dari belakang layar saja tanpa dicatat dalam struktur resmi panitia.',
        'Meminta aparat keamanan lingkungan hadir menandatangani surat jaminan khusus bila mayoritas warga tetap keberatan melibatkannya langsung.'
      ],
      'Skor 5 melawan prasangka dan diskriminasi kolektif (guilt by association) serta menjaga keadilan berbasis fakta hukum dan integrasi warga.',
      'Skor 5 mencerminkan moderasi berbangsa dan dukungan terhadap reintegrasi sosial inklusif tanpa mengabaikan kewaspadaan prosedural.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7544',
      'Pada grup obrolan warga perumahan tempat Anda bermukim, seseorang terus mengunggah narasi bahwa mengikuti pemilu dan membantu program pemerintah adalah pelanggaran keyakinan sehingga mengajak tetangga memutus bantuan pemerintah maupun layanan sekolah negeri. Sebagai ASN yang berdomisili di sana, respons Anda adalah...',
      [
        'Tahan sebar, edukasi santun hak konstitusional warga, ajak dialog RT, dan lapor bila eskalasi ekstrem.',
        'Mengingatkan pengunggah di grup bahwa pemerintah selalu berupaya menyalurkan bantuan pendidikan demi kemaslahatan semua golongan warga.',
        'Mengajak beberapa tetangga yang sepaham untuk keluar dari grup percakapan tersebut dan membuat grup lingkungan baru yang lebih kondusif.',
        'Mengirimkan pesan pribadi kepada admin grup agar memblokir sementara akun tetangga tersebut supaya tidak merusak ketenangan lingkungan.',
        'Membantah keras argumen pengunggah dengan melampirkan pasal peraturan pidana tentang ajakan pembangkangan terhadap pemerintah yang sah.'
      ],
      'Skor 5 mempraktikkan moderasi persuasif berbasis konstitusi, memberdayakan peran tokoh setempat, dan menyiapkan eskalasi jika berlanjut.',
      'Skor 5 menjaga ketahanan ideologi di masyarakat secara edukatif dan non-konfrontatif tanpa abai terhadap gejala intoleransi aktif.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7545',
      'Seorang rekan unit sebelah menawarkan buku panduan kajian keagamaan eksklusif berstempel kelompok terlarang kepada pegawai kontrak baru dengan syarat mereka tidak menceritakan kajian tertutup tersebut kepada atasan maupun pegawai senior lainnya. Anda mendengar percakapan itu secara tidak sengaja. Tindakan Anda adalah...',
      [
        'Membuka dialog santun bersama pegawai baru soal wawasan kebangsaan resmi, amankan info fakta seperlunya, dan lapor unit pembina SDM.',
        'Menasihati rekan yang menawarkan buku agar berhenti membagikan bahan kajian tertutup di jam kerja karena melanggar ketentuan organisasi.',
        'Menegur pegawai kontrak baru secara terpisah agar tidak sembarangan menerima undangan kajian di luar organisasi resmi instansi tempat bekerja.',
        'Mengamati perkembangan perilaku pegawai baru tersebut selama satu bulan ke depan sebelum memutuskan perlu tidaknya laporan kepada atasan.',
        'Menceritakan kejadian itu kepada seluruh pegawai kontrak baru lainnya di ruangan supaya mereka berhati-hati bila mendapat ajakan serupa.'
      ],
      'Skor 5 melindungi pegawai baru dari perekrutan tertutup paham menyimpang lewat pembinaan dialogis dini dan pelaporan prosedural resmi.',
      'Skor 5 menutup ruang infiltrasi paham anti-NKRI di lingkungan ASN sejak dini tanpa memicu kepanikan atau gosip horizontal.'
    ],

    /* ==================== TAMBAHAN PELAYANAN PUBLIK & LINTAS PILAR (19 SOAL -> GENAP 315 HOTS) ==================== */
    [
      'Pelayanan Publik',
      'SKD-TKP-X7546',
      'Menjelang tutup loket pencairan bantuan sosial pendidikan, seorang kakek datang mengurus berkas cucunya yang yatim piatu memakai surat kuasa bermeterai format lama tanpa pengesahan kelurahan setempat. Jadwal verifikasi wilayahnya berakhir sore ini. Tindakan paling solutif Anda adalah...',
      [
        'Mengecek kesahan identitas awal, bantu pengesahan digital desa setempat, dan usulkan pedoman format baru.',
        'Memberikan daftar syarat format surat kuasa terbaru dan meminta kakek tersebut kembali ke kantor lurah besok.',
        'Mencatat nomor telepon keluarganya lalu menunda berkas di map khusus sambil menunggu arahan kepala seksi.',
        'Menerima sementara berkas apa adanya atas nama kemanusiaan supaya dana bantuan cucunya tidak gugur di sistem.',
        'Menjelaskan sopan bahwa permohonan tidak bisa diproses sebelum format surat kuasa kelurahan dipenuhi lengkap.'
      ],
      'Skor 5 menjaga keabsahan verifikasi sambil mencari solusi sah tercepat via koordinasi desa agar warga rentan tidak kehilangan hak.',
      'Skor 5 memadukan empati pada kelompok rentan dengan ketertiban administrasi resmi dan perbaikan informasi layanan.'
    ],
    [
      'Pelayanan Publik',
      'SKD-TKP-X7547',
      'Pada hari terakhir pendaftaran program permodalan usaha mikro daerah, sistem sinkronisasi NIK lintas kabupaten mengalami keterlambatan respons hingga lima menit per pemohon sehingga puluhan pedagang mulai gelisah memadati ruang tunggu yang sempit. Langkah paling tepat Anda sebagai koordinator loket adalah...',
      [
        'Umumkan kendala transparan, terapkan tanda terima resmi antrean darurat, serta lapor tim teknis dan pimpinan.',
        'Meminta pemohon yang belum terverifikasi menunggu giliran di halaman kantor supaya ruang tunggu utama tetap tertib.',
        'Menghubungi dinas kependudukan setempat menanyakan perkiraan pulih sistem sebelum memberi informasi ke para pedagang.',
        'Membatasi layanan hanya untuk lima belas pemohon terdepan sore ini sambil menutup pengambilan nomor antrean baru.',
        'Mengimbau pedagang mendaftar ulang lewat ponsel masing-masing dari rumah ketika kepadatan jaringan pusat mereda malam.'
      ],
      'Skor 5 mengelola ekspektasi warga secara transparan, mengamankan bukti kedatangan resmi sebelum tenggat, dan mengeskalasi kendala.',
      'Skor 5 mencegah kepanikan dan melindungi hak pendaftar hari terakhir secara akuntabel tanpa melanggar aturan batas waktu.'
    ],
    [
      'Pelayanan Publik',
      'SKD-TKP-X7548',
      'Seorang pemohon penyandang disabilitas netra hendak menandatangani perjanjian layanan publik yang memuat rincian kewajiban finansial, tetapi ruangan loket penuh pengunjung dan berisik sehingga ia ragu isi dokumen tidak terbaca utuh. Tindakan Anda sebagai petugas adalah...',
      [
        'Ajak ke ruang konsultasi tenang, bacakan seluruh klausul utuh dengan saksi sah, dan sediakan salinan aksesibel.',
        'Membacakan poin-poin kewajiban finansial yang terpenting saja dengan suara jelas tepat di meja loket umum.',
        'Mempersilakan pemohon membawa pulang draf perjanjian tersebut untuk dibacakan oleh anggota keluarganya besok.',
        'Meminta rekan petugas lain mendampingi sebagai saksi saat membacakan ringkasan isi dokumen di pojok ruang tunggu.',
        'Menanyakan apakah pemohon pernah menandatangani layanan serupa sebelumnya agar penjelasan berjalan ringkas cepat.'
      ],
      'Skor 5 menjamin persetujuan sadar (informed consent), privasi data finansial, serta aksesibilitas setara bagi pemohon disabilitas.',
      'Skor 5 mewujudkan prinsip pelayanan publik inklusif dan akuntabilitas hukum kontrak bagi penyandang disabilitas.'
    ],
    [
      'Pelayanan Publik',
      'SKD-TKP-X7549',
      'Beredar video singkat di media sosial yang dipotong sepihak oleh pengunggah sehingga memperlihatkan seolah Anda menolak melayani seorang warga di meja pengaduan, padahal saat itu Anda sedang mengarahkan wajib pajak melunasi tunggakan resmi di kasir bank. Reaksi profesional Anda adalah...',
      [
        'Koordinasi pimpinan dan humas menyiapkan klarifikasi faktual sopan berbasis kronologi SOP tanpa mempermalukan warga.',
        'Menuliskan komentar balasan langsung di akun media sosial pribadi agar masyarakat segera mengetahui kronologi lengkapnya.',
        'Membiarkan unggahan tersebut beredar karena merasa yakin seluruh langkah Anda telah mematuhi ketentuan layanan resmi.',
        'Meminta tim keamanan teknologi mencari tahu identitas pemilik akun untuk memintanya menghapus video terpotong tersebut.',
        'Mengirim pesan pribadi ke warga tersebut agar mau membuat video klarifikasi baru demi memulihkan nama baik loket.'
      ],
      'Skor 5 meredam krisis kepercayaan publik lewat kanal komunikasi resmi yang tenang, objektif, dan tetap melindungi martabat warga.',
      'Skor 5 mengedepankan tata kelola komunikasi lembaga daripada konfrontasi personal atau sikap defensif emosional.'
    ],
    [
      'Pelayanan Publik',
      'SKD-TKP-X7550',
      'Setelah kebakaran hebat melanda satu kelurahan padat penduduk, puluhan warga terdampak berdatangan ke posko darurat meminta cetak ulang dokumen penting sementara mereka hanya membawa surat keterangan RT karena berkas asli musnah terbakar. Sikap tepat Anda adalah...',
      [
        'Koordinasi Dukcapil aktifkan verifikasi biometrik atau database resmi posko darurat agar dokumen tetap terbit sah.',
        'Menerima berkas warga lalu membuatkan surat pengantar manual agar mereka mendatangi sendiri kantor dinas kabupaten.',
        'Meminta seluruh korban kebakaran menunggu hingga aparat kepolisian menerbitkan berita acara kejadian resmi bersama.',
        'Memberikan layanan pencetakan segera hanya bagi warga yang fotokopi lamanya masih tersimpan dalam ponsel genggam.',
        'Mencatat seluruh identitas pengadu ke buku register tunggu sembari meminta mereka pulang dan datang lagi pekan depan.'
      ],
      'Skor 5 menghadirkan empati krisis melalui inovasi verifikasi data kependudukan terpusat yang tetap sah di mata hukum.',
      'Skor 5 membuktikan pelayanan publik adaptif pada kondisi darurat kemanusiaan tanpa membuka celah pemalsuan identitas.'
    ],
    [
      'Pelayanan Publik',
      'SKD-TKP-X7551',
      'Instansi Anda baru membuka gerai layanan akhir pekan di Mal Pelayanan Publik bersama empat instansi vertikal lainnya. Selama tiga pekan berturut-turut, loket mitra sering terlambat datang sehingga warga melampiaskan kemarahan ke petugas meja informasi Anda. Langkah konstruktif Anda adalah...',
      [
        'Layani keluhan warga santun, catat log keterlambatan objektif, dan fasilitasi evaluasi SLA bersama pengelola MPP.',
        'Menjelaskan secara terbuka kepada seluruh pengantre bahwa loket mitra bukan bagian pegawai dari instansi pemerintah Anda.',
        'Membantu memeriksa kelengkapan berkas layanan instansi mitra terlebih dahulu supaya warga tidak merasa dibiarkan.',
        'Menutup sementara antrean untuk layanan mitra yang belum hadir hingga petugas bersangkutan memasuki area gerai MPP.',
        'Menyarankan pengelola mal pelayanan publik memasang pengumuman jam kedatangan riil masing-masing loket layanan.'
      ],
      'Skor 5 menjaga wajah pelayanan pemerintah satu atap (no wrong door policy) sembari menyelesaikan akar disiplin lewat mekanisme SLA resmi.',
      'Skor 5 mencerminkan Berorientasi Pelayanan sekaligus Kolaboratif menjaga standar mutu layanan terpadu.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7552',
      'Tim komunikasi publik mendesak agar dasbor capaian bantuan daerah segera dirilis terbuka sore ini demi transparansi sebelum rapat dewan, sedangkan tim teknis melihat tabel rinciannya masih memuat nomor telepon serta alamat lengkap penerima. Sebagai penghubung kedua tim, sikap Anda adalah...',
      [
        'Sepakati rilis dasbor tepat waktu memakai statistik agregat sembari menyaring kolom identitas.',
        'Mengusulkan penundaan rilis dasbor satu pekan ke depan sampai seluruh tabel rincian dibersihkan dari data pribadi warga.',
        'Membatasi akses tautan dasbor hanya memakai kata sandi internal untuk dibagikan kepada anggota rapat dewan terkait saja.',
        'Melaporkan ketidaksepahaman kedua tim tersebut kepada sekretaris dinas agar beliau memilih salah satu skema penerbitan.',
        'Mengizinkan rilis halaman grafik utama terlebih dahulu sambil membiarkan fitur unduh tabel dinonaktifkan sementara.'
      ],
      'Skor 5 menyelaraskan kebutuhan transparansi kinerja dengan kepatuhan mutlak UU PDP lewat agregasi data sebelum publikasi.',
      'Skor 5 memuaskan kepentingan kedua tim secara legal dan cepat; skor 4 menunda kebutuhan rapat tanpa solusi agregasi instan.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7553',
      'Menjelang peluncuran fitur penghitungan otomatis tunjangan kinerja daerah, pegawai pengembang inti yang paling memahami struktur rumus sistem mendadak dimutasi ke unit lain dan tim baru kewalahan menangani bug perhitungan gaji. Tindakan Anda sebagai rekan pengelola proyek adalah...',
      [
        'Koordinasikan peminjaman pendampingan lintas unit sementara bersama atasan guna audit rumus dan dokumentasi alih tugas.',
        'Membagi ulang seluruh modul rumus kepada dua analis baru di tim agar segera ditelusuri baris per baris dalam akhir pekan.',
        'Meminta bagian kepegawaian menunda pelaksanaan surat keputusan mutasi pegawai inti tersebut selama satu bulan penuh kerja.',
        'Mengusulkan kepada pimpinan menunda peluncuran sistem otomatis bulan ini dan kembali memakai penghitungan tabel manual.',
        'Menghubungi pegawai tersebut lewat panggilan pribadi setiap malam untuk menanyakan maksud logika perhitungan modul yang macet.'
      ],
      'Skor 5 menggunakan mekanisme koordinasi resmi lintas unit untuk transfer pengetahuan dan dokumentasi sistem demi akurasi hak pegawai.',
      'Skor 5 menjaga jejaring lintas unit tetap sehat dan profesional tanpa melanggar kewenangan kepegawaian.'
    ],
    [
      'Jejaring Kerja',
      'SKD-TKP-X7554',
      'Dua puskesmas kecamatan bertetangga saling melempar tanggung jawab atas pelayanan imunisasi keliling di dua dusun perbatasan karena kedua wilayah tersebut tidak jelas batas cakupan petanya, menyebabkan puluhan balita terlewat dua bulan. Tindakan Anda di dinas kesehatan kabupaten adalah...',
      [
        'Gelar pertemuan bersama kedua kepala puskesmas dan camat, tugaskan tim sementara pekan ini, dan sahkan peta batas wilayah.',
        'Memerintahkan salah satu puskesmas yang jumlah tenaga kesehatannya lebih banyak untuk langsung menyisir kedua dusun besok.',
        'Menugaskan tim dinas kesehatan kabupaten turun menangani sementara imunisasi sambil membahas revisi batas kerja bulan depan.',
        'Mengirim surat resmi teguran administratif kepada kedua puskesmas atas kelalaian pelaksanaan cakupan imunisasi balita.',
        'Mengusulkan penggabungan jadwal layanan keliling kedua puskesmas di balai dusun tanpa membahas penetapan batas peta tetap.'
      ],
      'Skor 5 memulihkan hak kesehatan balita pekan ini juga sembari menuntaskan batas wilayah bersama mitra layanan secara permanen.',
      'Skor 5 menggabungkan respon cepat krisis masyarakat dan mediasi kerja lintas fasilitas publik.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7555',
      'Saat Anda mendampingi tim penyuluhan kesehatan ibu-anak di perkampungan nelayan terpencil, tokoh setempat menolak pamflet panduan medis karena istilah asing di dalamnya terkesan merendahkan praktik dukun beranak yang dihormati turun-temurun. Sikap terbaik Anda adalah...',
      [
        'Mengajak tokoh lokal serta penolong bersalin berdiskusi setara, menyelaraskan bahasa mudah, dan bermitra merujuk ke klinik.',
        'Mengganti seluruh istilah medis bahasa asing dengan padanan kata bahasa Indonesia umum lalu mencetak ulang pamflet baru.',
        'Menjelaskan berulang kali kepada warga desa bahwa istilah medis tersebut standar wajib nasional demi keselamatan ibu melahirkan.',
        'Meminta bidan desa muda menyampaikan materi langsung dari rumah ke rumah tanpa mengadakan pertemuan besar bersama tokoh.',
        'Menyerahkan tugas pendekatan komunikasi warga tersebut sepenuhnya kepada penyuluh senior yang berasal dari kecamatan setempat.'
      ],
      'Skor 5 merangkul aktor budaya lokal ke dalam kemitraan kesehatan aman, bukan mengonfrontasi tradisi secara sepihak.',
      'Skor 5 mewujudkan adaptasi budaya tanpa mengorbankan standar keselamatan ibu dan anak.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7556',
      'Salah seorang anggota tim analisis data yang baru bergabung adalah penyandang spektrum autisme ringan dengan ketelitian tinggi, namun cara bicaranya datar dan kaku sehingga beberapa rekan lain mengira ia sombong dan mulai mengucilkannya dari diskusi santai kantor. Langkah Anda adalah...',
      [
        'Membangun kesepahaman gaya komunikasi kerja ramah neurodiversitas di tim sembari menjaga dukungan kolaborasi setara.',
        'Mengingatkan anggota baru secara pribadi untuk berupaya tersenyum serta lebih sering menyapa rekan lain saat berada di kantor.',
        'Membagikan tautan artikel edukasi tentang karakteristik autisme dewasa di grup percakapan umum pegawai tanpa membahas nama.',
        'Menempatkan pegawai baru tersebut mengerjakan tugas pengolahan data mandiri agar ia tidak terbebani interaksi sosial rapat tim.',
        'Mengajak pegawai tersebut selalu duduk di dekat meja Anda selama rapat agar rekan lain perlahan melihat kontribusinya.'
      ],
      'Skor 5 menciptakan budaya kerja inklusif tanpa menuntut individu minoritas menyembunyikan kondisinya maupun mengucilkannya dari tim.',
      'Skor 5 menghargai keberagaman kemampuan dan kepribadian aparatur demi kolaborasi berkualitas.'
    ],
    [
      'Sosial Budaya',
      'SKD-TKP-X7557',
      'Pada persiapan festival kebudayaan daerah yang digelar dinas pariwisata, dua kelompok masyarakat adat saling memprotes desain motif panggung utama karena keduanya mengklaim pola ukiran tersebut sebagai milik warisan eksklusif sukunya. Sebagai ketua pelaksana teknis acara, tindakan Anda adalah...',
      [
        'Memfasilitasi musyawarah tetua kedua kelompok, tampilkan kolaborasi ragam motif bersama narasi asal budaya secara setara.',
        'Mengganti desain panggung menjadi motif geometris modern netral agar tidak lagi memicu konflik klaim warisan budaya lokal.',
        'Menelusuri catatan arsip museum daerah untuk memutuskan secara sepihak kelompok adat mana yang paling berhak atas motif itu.',
        'Meminta kepala dinas membuat keputusan resmi guna menentukan desain panggung yang dipakai dalam kontrak cetak spanduk besok.',
        'Mengalihkan salah satu motif kelompok ke backdrop stan pameran pendukung supaya kedua unsur tetap hadir di area festival.'
      ],
      'Skor 5 menjadikan festival sebagai ruang rekonsiliasi dan apresiasi adil atas kekayaan budaya majemuk masyarakat daerah.',
      'Skor 5 mengubah potensi konflik identitas menjadi kolaborasi budaya bermakna; skor 4 netral namun melewatkan dialog adat.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7558',
      'Petugas lapangan verifikasi bantuan daerah mengeluh aplikasi unggah dokumen kantor kerap timeout di desa sehingga mereka terbiasa meminta warga mengirim foto KTP, KK, dan swafoto ke akun WhatsApp pribadi petugas lalu lupa menghapusnya. Tindakan korektif Anda adalah...',
      [
        'Menghentikan pengiriman ke ponsel pribadi, aktifkan kanal cadangan terenkripsi dengan retensi otomatis, dan edukasi privasi.',
        'Mengeluarkan surat edaran wajib menghapus seluruh berkas foto dokumen warga dari galeri ponsel petugas setiap sore selesai kerja.',
        'Menyediakan paket kuota data internet tambahan bagi seluruh petugas lapangan supaya unggahan melalui aplikasi resmi lancar.',
        'Meminta tim pengembang menurunkan ukuran resolusi unggah foto dokumen pada aplikasi agar tidak memakan bandwidth jaringan desa.',
        'Mewajibkan pemohon menyerahkan fotokopi KTP dan KK fisik ke kantor kecamatan sebagai pengganti unggahan foto aplikasi lapangan.'
      ],
      'Skor 5 menutup kebocoran data pribadi dari perangkat personal sesuai UU PDP sekaligus memecahkan kendala konektivitas secara sistematis.',
      'Skor 5 memberi alternatif teknologi yang aman dan praktis alih-alih sekadar melarang tanpa membenahi saluran unggah.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7559',
      'Perusahaan vendor penyedia sistem arsip meminta akses remote VPN permanen 24 jam ke server produksi kantor Anda tanpa persetujuan per sesi agar lebih cepat menanggapi tiket keluhan SLA. Atasan tergoda menyetujui demi efisiensi waktu perbaikan sistem. Usulan teknis paling aman Anda adalah...',
      [
        'Tolak akses permanen, usulkan akses sementara berbasis tiket, autentikasi ganda, pencatatan sesi, serta otorisasi per insiden.',
        'Menyetujui akses permanen tersebut khusus di luar jam operasional kerja dengan syarat vendor mengirim laporan aktivitas bulanan.',
        'Membuat akun bersama khusus vendor yang kata sandinya diganti rutin oleh administrator internal setiap hari Senin pagi secara berkala.',
        'Menolak permintaan akses jarak jauh dan mewajibkan teknisi vendor hadir fisik ke ruang server kantor untuk setiap penanganan kendala.',
        'Membatasi izin vendor hanya untuk membaca berkas log sistem pada direktori tertentu tanpa kewenangan menyentuh basis data utama.'
      ],
      'Skor 5 menyeimbangkan kecepatan SLA dan tata kelola keamanan siber (Zero Trust / JIT access + audit trail) sesuai standar SPBE.',
      'Skor 5 mempertahankan kendali kedaulatan server pemerintah tanpa melumpuhkan kecepatan dukungan vendor.'
    ],
    [
      'Teknologi Informasi dan Komunikasi (TIK)',
      'SKD-TKP-X7560',
      'Saat mengaudit trafik situs pelayanan publik instansi yang dikelola bagian humas, Anda mendapati pustaka skrip analitik pihak ketiga turut merekam isi teks masukan formulir aduan warga secara tidak sengaja dan mengirimnya ke server luar negeri. Langkah tepat Anda adalah...',
      [
        'Segera lapor CSIRT dan pimpinan, nonaktifkan skrip pemantau pada halaman formulir data pribadi, dan kaji kepatuhan UU PDP.',
        'Menghubungi staf admin humas agar menutup akun analitik pihak ketiga tersebut paling lambat pada akhir pekan depan nanti.',
        'Menambahkan pemberitahuan kebijakan kuki di pojok bawah situs sebagai bentuk transparansi bahwa aktivitas pengunjung dipantau.',
        'Menulis nota dinas teknis untuk mengganti pustaka analitik tersebut di versi pembaruan situs pelayanan pada anggaran tahun depan.',
        'Meminta penyedia layanan cloud luar negeri tersebut menandatangani surat jaminan kerahasiaan data pengguna layanan pemerintah.'
      ],
      'Skor 5 menghentikan kebocoran data sensitif lintas batas negara seketika dan menindaklanjuti sesuai amanat UU PDP.',
      'Skor 5 sigap meredam risiko eksfiltrasi data input warga dibandingkan menunda perbaikan ke siklus tahunan.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7561',
      'Saat menyusun pembaruan standar operasional prosedur pelayanan, Anda menemukan dua tahapan paraf manual berulang yang sebenarnya sudah tercakup validasi digital dan menghambat penyelesaian izin hingga tiga hari, namun pejabat lama takut menghapusnya agar tetap merasa aman. Sikap Anda adalah...',
      [
        'Sajikan bukti audit efisiensi dan kontrol digital yang setara, usulkan uji coba pemangkasan alur kepada pimpinan, lalu evaluasi.',
        'Mencoret langsung kedua tahapan paraf tersebut dari draf final SOP lalu menyerahkannya untuk disahkan dalam rapat pimpinan unit.',
        'Mempertahankan seluruh tahapan paraf manual demi menghormati kehati-hatian pejabat lama agar tidak timbul ketegangan kerja.',
        'Mengusulkan perubahan proses tersebut dalam bentuk paraf paralel berbarengan agar lama antrean meja berkurang satu hari kerja.',
        'Mengirim draf perbandingan standar pelayanan dari daerah lain yang lebih cepat kepada pejabat terkait sebagai bahan renungan.'
      ],
      'Skor 5 mendorong perbaikan proses birokrasi berbasis bukti jaminan pengendalian intern tanpa mengabaikan manajemen perubahan pimpinan.',
      'Skor 5 menunjukkan ketekunan inovatif dan profesionalisme berbasis mitigasi risiko nyata.'
    ],
    [
      'Profesionalisme',
      'SKD-TKP-X7562',
      'Sewaktu meninjau ulang arsip laporan kinerja triwulan tahun lalu untuk bahan paparan capaian program baru, Anda mendapati rumus lembar kerja menghitung rata-rata bobot secara keliru sehingga indeks kinerja unit terlihat jauh lebih tinggi daripada fakta riil di lapangan. Tindakan Anda adalah...',
      [
        'Verifikasi ulang perhitungan riil, siapkan ralat angka akuntabel, laporkan ke pimpinan, dan perbaiki templat rumus unit.',
        'Menghitung indeks kinerja periode berjalan saja dengan rumus benar tanpa perlu membuka koreksi angka arsip laporan tahun lalu.',
        'Melampirkan catatan kaki metodologi pada salindia baru bahwa terdapat perubahan cara penghitungan indeks dari periode sebelumnya.',
        'Menyampaikan temuan kesalahan rumus lama secara informal kepada staf keuangan penyusun tabel agar lebih teliti di tahun ini.',
        'Menyamakan rumus periode baru dengan pola tahun lalu sementara waktu supaya tren grafik perbandingan antarperiode tetap konsisten.'
      ],
      'Skor 5 menegakkan akuntabilitas dan integritas data kinerja agar kebijakan publik dibangun di atas fakta jujur serta memperbaiki sistem rumus.',
      'Skor 5 berani membuka kekeliruan historis untuk koreksi sistemik dibanding menyamarkannya demi menjaga tampilan grafik.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7563',
      'Dalam seleksi penyedia jasa konsumsi kegiatan resmi kantor, seorang anggota tim evaluasi sengaja menyingkirkan pelaku usaha mikro lokal yang lolos syarat administrasi dengan alasan rumor bahwa kelompok agama pengelolanya kerap difitnah eksklusif di media sosial. Tindakan Anda adalah...',
      [
        'Tolak diskriminasi isu SARA, pastikan seleksi objektif PBJ, catat keberatan, dan lapor ketua.',
        'Meminta seluruh anggota panitia melihat hasil verifikasi rasa serta kualitas paket uji sampel usaha tersebut terlebih dahulu.',
        'Mengusulkan penunjukan penyedia lain yang netral di daftar tunggu agar proses pengadaan konsumsi kegiatan tidak memicu gosip.',
        'Mendengarkan keberatan rekan tersebut lalu menyepakati pemungutan suara tertutup panitia menentukan daftar final calon penyedia.',
        'Menunda pengumuman pemenang lelang konsumsi satu hari guna meminta klarifikasi latar belakang pengelola dari warga sekitar.'
      ],
      'Skor 5 mencegah diskriminasi layanan dan pengadaan negara berbasis sentimen SARA atau hoaks tanpa dasar hukum sah.',
      'Skor 5 menjaga objektivitas pengadaan publik dan nilai kebinekaan BerAKHLAK melawan intoleransi di tempat kerja.'
    ],
    [
      'Anti Radikalisme',
      'SKD-TKP-X7564',
      'Seorang motivator eksternal dalam acara pengembangan karakter pegawai muda menyelipkan pesan bahwa solidaritas tertutup sesama kelompok ideologisnya lebih mulia daripada kepatuhan terhadap aturan dinas negara apabila suatu saat terjadi benturan kepentingan. Sebagai penanggung jawab acara, sikap Anda adalah...',
      [
        'Menegaskan ulang kesetiaan ASN pada Pancasila, UUD, dan sumpah jabatan pada sesi penutup serta evaluasi kontrak narasumber.',
        'Mendiskusikan pernyataan narasumber secara pribadi seusai penutupan acara agar tidak mencoreng wibawa forum di depan pegawai.',
        'Membagikan tautan modul penguatan nilai dasar ASN BerAKHLAK di grup peserta pelatihan sebagai penyeimbang pesan hari itu.',
        'Menganggap ucapan tersebut sekadar gaya bahasa motivasi retoris selagi tidak mengajak pegawai melakukan tindakan kekerasan fisik.',
        'Mencatat ketidaknyamanan atas pernyataan tersebut pada lembar evaluasi internal panitia tanpa menyentuh substansi peserta.'
      ],
      'Skor 5 langsung mengoreksi penyesatan loyalitas ASN di hadapan peserta (loyal pada konstitusi/negara, bukan faksi tertutup) dan menindaklanjuti panitia.',
      'Skor 5 meluruskan batas tegas netralitas dan kesetiaan ideologis aparatur muda secara bermartabat dan akuntabel.'
    ]
  ];

  // Pola skor acak seimbang [5,4,3,2,1] tersebar rata ke posisi indeks 0..4
  const perms = [
    [0, 1, 2, 3, 4], [1, 3, 0, 4, 2], [2, 0, 4, 1, 3], [3, 4, 1, 2, 0], [4, 2, 3, 0, 1],
    [0, 3, 4, 2, 1], [1, 4, 2, 0, 3], [2, 3, 0, 1, 4], [3, 0, 4, 1, 2], [4, 1, 0, 3, 2],
    [0, 2, 4, 1, 3], [1, 2, 3, 4, 0], [2, 4, 1, 3, 0], [3, 2, 0, 4, 1], [4, 0, 2, 1, 3]
  ];
  const letters = ['A', 'B', 'C', 'D', 'E'];

  const qs = rows.map(([sub, id, q, rankedOpts, trick, explanation], idx) => {
    const targetPos5 = idx % 5;
    const basePerm = perms[idx % perms.length];
    const order = basePerm.slice();
    const cur5Idx = order.indexOf(0);
    [order[targetPos5], order[cur5Idx]] = [order[cur5Idx], order[targetPos5]];

    const options = order.map((rankIdx, dispIdx) => letters[dispIdx] + '. ' + rankedOpts[rankIdx]);
    const scores = order.map(rankIdx => 5 - rankIdx);
    const ans = scores.indexOf(5);
    return {
      id,
      examType: 'SKD',
      category: 'TKP',
      sub,
      q,
      options,
      ans,
      scores,
      trick,
      explanation,
      level: 'HOTS',
      practice: 'GOCPNS'
    };
  });

  window.registerCPNSQuestions({
    packId: 'skd-tkp-hots-v75',
    bucket: 'SKD_TKP',
    questions: qs
  });
})();

