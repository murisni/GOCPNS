/* Soal orisinal mengikuti lima bidang TWK di Lampiran I KepmenPANRB 674/2026.
   Pola latihan dipelajari dari e-book TWK HOTS, Bela Negara/Nasionalisme, dan TWK Bahasa Indonesia
   serta contoh BantuASN dan Drillo. Dasar kunci: UUD NRI 1945, UU 23/2019, UU 24/2009,
   materi antikorupsi ACLC KPK, dan EYD V. */
(function () {
  const sets = [];

  // Satu soal terdiri dari tiga baris: pertanyaan, lima opsi (kunci pertama), dan tiga cara.
  function addSet(group, id, title, content, guide) {
    const questions = content.trim().split(/\n\s*\n/).map((record, i) => {
      const [q, choices, strategies] = record.split('\n').map(line => line.trim());
      const options = choices.split('|').map(option => option.trim());
      const ways = strategies.split('|').map(way => way.trim());
      if (options.length !== 5 || new Set(options).size !== 5 || ways.length !== 3 || ways.some(way => !way)) {
        throw new Error(`Periksa opsi dan pembahasan TRIK TWK ${id} #${i + 1}`);
      }
      const answer = options[0];
      const rotation = (sets.length * 2 + i * 3) % options.length;
      const ordered = options.slice(rotation).concat(options.slice(0, rotation));
      const ans = ordered.indexOf(answer);
      return {
        id: `TRIK-TWK-${id}-${i + 1}`, category: 'TWK', sub: group + ' · ' + title, fam: 'trik-twk-' + id,
        q, options: ordered, ans, scores: ordered.map((_, index) => index === ans ? 5 : 0),
        trikWays: ways.map(way => [way]), explanation: ways[1]
      };
    });
    sets.push({ id, group, title, questions, guide, trickSummary: guide?.summary });
  }

  const nationalism = 'Nasionalisme';
  const integrity = 'Integritas';
  const defense = 'Bela Negara';
  const pillars = 'Empat Konsensus Kebangsaan';
  const language = 'Bahasa Indonesia';


  addSet(nationalism, 'kepentingan-bersama', 'Kepentingan nasional dan identitas', `
Sebuah provinsi menawarkan anggaran besar untuk pameran budayanya. Panitia merasa porsi yang diminta akan menghilangkan ruang bagi sebagian besar peserta daerah lain. Bagaimana panitia sebaiknya bertindak?
Kurasi dengan kriteria terbuka dan keterwakilan lintas daerah|Terima syarat penyandang dana lalu putar tema pada tahun berikutnya|Bagi tempat sesuai besarnya kontribusi setiap daerah|Undi semua tempat tanpa memperhatikan keterwakilan|Pindahkan karya dari daerah beranggaran kecil ke arsip daring saja
Tandai benturan antara kontribusi dana dan keterwakilan. | Nasionalisme menempatkan kepentingan bersama di atas dominasi kelompok sambil merawat identitas daerah. Kriteria terbuka melayani kedua tujuan itu. | Uji jika posisi provinsi bertukar. Aturan kontribusi akan kembali membuat daerah kecil tidak terlihat.

Di forum luar negeri, seorang delegasi diminta mengomentari praktik lingkungan di daerahnya. Data resmi menunjukkan praktik itu memang perlu diperbaiki. Sikap mana paling menunjukkan nasionalisme yang bertanggung jawab?
Paparkan temuan, tindakan, dan bagian yang belum teruji|Sampaikan keberhasilan di daerah lain sebagai pengganti temuan setempat|Akui masalah hanya sesudah peserta lain membuktikannya|Jelaskan hanya nilai budaya yang berada di balik praktik itu|Minta panitia menarik pertanyaan karena dianggap merugikan citra negara
Cari opsi yang mempertahankan kredibilitas Indonesia ketika data dibuka. | Kepentingan nasional mencakup perbaikan nyata dan kepercayaan. Kritik berbasis bukti dapat berjalan bersama komitmen pada negara. | Membawa keberhasilan lain tidak menjawab masalah. Menyebut tindakan perbaikan memberi mitra dasar untuk menilai kesungguhan.

Dua kabupaten satu wilayah sungai saling menuntut pasokan air lebih besar saat kemarau. Data menunjukkan kebutuhan air minum hilir terancam, sedangkan hulu masih bisa mengatur tahun tanam. Kebijakan mana mendahulukan kepentingan bersama?
Sepakati jaminan air pokok dan susun pengaturan tanam bersama berdasarkan data|Pertahankan alokasi tahun lalu sampai terjadi gangguan air minum|Ikuti kebutuhan hulu karena sumber air berada di wilayahnya|Berikan persentase pengurangan yang sama tanpa menghitung kebutuhan dasarnya|Tukar tambahan alokasi dengan kompensasi yang hanya bisa ditawarkan daerah kaya
Bedakan air untuk kebutuhan hidup dengan air untuk kegiatan yang jadwalnya bisa diatur. | Orientasi kepentingan bersama memakai kebutuhan dasar dan dampak lintas wilayah untuk menetapkan prioritas. | Potongan dengan persentase sama terlihat rapi, tetapi tidak menjawab risiko berbeda yang ditunjukkan data.

Sebuah UMKM lokal belum memenuhi standar keamanan pangan untuk pengadaan sekolah. Pemerintah daerah tetap ingin mendorong usaha setempat. Pilihan manakah paling tepat?
Pertahankan standar sambil mendampingi UMKM setempat|Longgarkan standar untuk pengadaan yang nilainya kecil|Berikan kontrak sementara dengan syarat masalah mutu diperbaiki kemudian|Batasi akses pemasok luar sambil menunggu UMKM lokal siap|Abaikan upaya pembinaan dan pilih pemasok berdasarkan harga saja
Kenali dua syarat. Produk lokal didorong dan keselamatan siswa dijaga. | Cinta produk dalam negeri bisa diwujudkan lewat penguatan mutu. Kepentingan nasional juga melindungi pengguna. | Pelonggaran mutu memindahkan risiko kepada siswa. Pendampingan mengurangi hambatan bagi UMKM tanpa memindahkan risiko itu.

Dalam rombongan pemuda Indonesia ke festival internasional, panitia hanya boleh membawa satu pertunjukan. Beberapa kelompok keberatan jika karya daerahnya tidak terpilih. Langkah apa paling mewakili kepentingan nasional?
Pilih pertunjukan dengan kriteria bersama perwakilan daerah|Serahkan keputusan ke daerah asal ketua rombongan|Pilih kelompok terbesar agar keberatan dari peserta lebih sedikit|Pilih tim pertama yang siap tanpa menilai pesan kebangsaan|Hindari seluruh unsur daerah dan pakai pertunjukan umum dari luar negeri
Tandai frasa satu pertunjukan dan kebutuhan mewakili Indonesia. | Representasi nasional membawa keragaman menjadi pesan bersama melalui proses yang dapat diterima kelompok peserta. | Menghapus unsur daerah kehilangan identitas yang ingin ditampilkan. Memilih berdasar jumlah semata juga tidak menilai pesan pertunjukan.

Rancangan kerja sama pendidikan internasional memungkinkan pertukaran guru. Salah satu syarat awal memberi mitra hak melarang materi tentang bahasa daerah. Respons mana menunjukkan nasionalisme yang terbuka?
Negosiasikan pertukaran yang tetap melindungi bahasa daerah|Terima syarat itu karena manfaat pertukaran lebih cepat terlihat|Tolak seluruh kemungkinan kerja sama pendidikan dari negara tersebut|Pindahkan pengajaran bahasa daerah ke kegiatan tak tercatat untuk menghindari keberatan|Tunda praktik bahasa daerah selama proyek walau klausul bisa dinegosiasikan
Cari jalan yang mempertahankan peluang belajar sekaligus melindungi identitas. | Keterbukaan pada kerja sama bisa disertai perlindungan identitas nasional dan daerah. Klausul dapat diperbaiki lewat negosiasi. | Menolak mitra sepenuhnya membuang manfaat yang masih mungkin diperoleh. Menerima larangan mengorbankan tujuan yang bisa dijaga.

Sebuah kampanye sekolah mengajak peserta membeli produk lokal. Rancangannya juga memuat pesan bahwa pembeli produk impor kurang setia kepada bangsa. Perbaikan yang paling tepat ialah?
Tonjolkan manfaat produk lokal tanpa menghakimi pembeli|Pertahankan penilaian terhadap pembeli karena dapat mendorong perubahan cepat|Ganti kampanye dengan larangan membawa produk impor ke sekolah|Hapus pembahasan tentang produk lokal supaya semua barang terkesan sama|Buat daftar murid yang paling sering membeli produk dari dalam negeri
Fokus pada nilai produk dan dampak, bukan identitas pribadi pembelinya. | Nasionalisme mendorong kontribusi positif bagi bangsa. Menilai loyalitas hanya dari satu keputusan belanja mengabaikan konteks kebutuhan. | Dua orang bisa berbeda pilihan karena mutu atau ketersediaan. Itu tidak cukup untuk mengukur kesetiaan mereka.

Kontrak perkotaan memberi pilihan desain asing yang cepat dibangun atau rancangan lokal yang melindungi kawasan cagar budaya dengan biaya masuk akal. Bagaimana tim semestinya membandingkan proposal?
Umumkan kriteria biaya, fungsi, keselamatan, dan cagar budaya|Pilih desain asing karena jadwal lebih pendek dan abaikan dampak kawasan|Pilih rancangan lokal hanya karena asal tim perancang|Gunakan tarif pembangunan awal sebagai satu-satunya ukuran|Tentukan pemenang berdasarkan dukungan kelompok yang paling aktif
Bandingkan akibat jangka panjang dan manfaat publik dari kedua desain. | Menjaga warisan bangsa dapat menjadi kepentingan nasional yang harus dinilai bersama fungsi, keselamatan, dan biaya. | Asal perancang tidak menunjukkan dampaknya. Biaya awal pun tidak menangkap kerugian jika warisan sulit dipulihkan.

Dalam debat sekolah, tim lawan mengusulkan kritik terhadap pelayanan negara yang disertai bukti. Moderator menyebut kritik itu selalu bertentangan dengan cinta tanah air. Tanggapan yang paling tepat ialah?
Uji faktanya dan bahas saran yang dapat memperbaiki layanan publik|Larangan kritik dapat diterima selama tujuannya menjaga nama sekolah|Dukung kritik apa saja selama diarahkan kepada pemerintah|Pindahkan debat ke urusan pribadi pembawa usulan|Pakai hasil pemungutan suara untuk memutuskan kebenaran bukti
Periksa mutu bukti dan tujuan usulan. | Komitmen pada kepentingan nasional bisa muncul melalui koreksi atas praktik yang merugikan masyarakat. Kritik dinilai dari dasar dan arahnya. | Suara mayoritas menunjukkan dukungan, tetapi mutu bukti tetap perlu diuji dengan data.

Sejumlah sekolah perbatasan mengusulkan bahan ajar lokal untuk menjelaskan hubungan kekerabatan lintas batas. Model ajar mana paling tepat untuk membangun identitas kebangsaan?
Bedakan ikatan keluarga, kewarganegaraan, dan wilayah NKRI|Hilangkan pembahasan kekerabatan agar siswa tidak mengenal hubungan lintas batas|Samakan hubungan kekerabatan dengan status kewarganegaraan|Batasi pelajaran pada hafalan garis batas tanpa membahas kehidupan siswa|Ganti seluruh bahan tentang NKRI dengan cerita keluarga setempat
Pisahkan ikatan budaya dari status hukum kewarganegaraan. | Identitas nasional dapat diperkuat lewat pemahaman hak dan tanggung jawab warga sambil mengakui konteks budaya. | Satu keluarga bisa hidup lintas perbatasan tanpa mengubah status wilayah ataupun kewarganegaraan setiap anggotanya.

Tim nasional penanganan bencana mendapat bantuan dari komunitas warga Indonesia di luar negeri. Salah satu kelompok meminta bantuan hanya diberikan kepada desa asalnya. Respons mana paling mengutamakan kepentingan bersama?
Jelaskan bahwa bantuan dibagikan menurut kebutuhan terverifikasi|Salurkan semua ke desa asal penyumbang untuk menjaga partisipasi diaspora|Gunakan undian antardesa walau tingkat kebutuhan sudah diketahui|Bagi rata per desa tanpa memperhitungkan korban dan akses|Utamakan desa dengan liputan media terbesar agar kontribusi terlihat
Prioritas bantuan mengikuti kebutuhan terverifikasi, bukan asal pemberi. | Solidaritas kebangsaan memandang warga terdampak sebagai bagian dari kepentingan bersama, terlepas dari ikatan daerah penyumbang. | Jika satu desa rusak berat dan satu lainnya lebih ringan, pembagian sama belum tentu memberi kesempatan pemulihan yang wajar.

Dua dinas berebut menampilkan nama daerahnya pada program penanganan banjir bersama. Keterlambatan sudah mengganggu warga di perbatasan. Tindakan mana paling mencerminkan nasionalisme?
Bagi tugas lintas dinas berdasarkan kebutuhan warga|Tunda program hingga kedua dinas memperoleh porsi publikasi identik|Tempatkan seluruh pekerjaan di satu daerah karena pejabatnya menjadi ketua|Pilah warga menurut alamat agar masing-masing dinas hanya menjawab pengaduan setempat|Gunakan anggaran publikasi untuk menenangkan kedua tim sebelum bekerja
Pusatkan keputusan pada warga terdampak di kedua sisi, termasuk yang tinggal di perbatasan. | Mengutamakan pelayanan lintas wilayah sejalan dengan kepentingan bersama. Pengakuan lembaga dapat dibahas tanpa menahan penanganan banjir. | Ukur pilihan dari akibatnya. Jadwal dan pembagian kerja membuat bantuan bergerak, sedangkan iklan tidak menurunkan risiko banjir.
`);

  addSet(nationalism, 'pergerakan', 'Pergerakan nasional dan kemerdekaan', `
Pameran sekolah hendak menunjukkan pengaruh Sumpah Pemuda terhadap kerja sama antardaerah. Bukti mana paling langsung mendukung tema tersebut?
Ikrar pemuda tentang satu tanah air, bangsa, dan bahasa|Pendirian organisasi yang berfokus pada pendidikan pada 1908|Pembentukan pemerintahan setelah Proklamasi|Perumusan aturan pemilihan umum setelah kemerdekaan|Pengakuan kedaulatan melalui perundingan dengan Belanda
Cari bukti bahwa peserta dari berbagai daerah menyatakan identitas yang sama. | Kongres Pemuda II pada 1928 menghasilkan Sumpah Pemuda, tonggak penyatuan identitas lintas organisasi. | Pendirian organisasi mendukung kebangkitan, sedangkan ikrar bersama langsung membuktikan penyatuan aspirasi.

Sebuah buku membuat garis waktu Budi Utomo, Sumpah Pemuda, dan Proklamasi. Urutan mana menunjukkan perkembangan dari awal organisasi modern hingga pernyataan kemerdekaan?
Budi Utomo → Sumpah Pemuda → Proklamasi|Sumpah Pemuda → Budi Utomo → Proklamasi|Budi Utomo → Proklamasi → Sumpah Pemuda|Proklamasi → Budi Utomo → Sumpah Pemuda|Sumpah Pemuda → Proklamasi → Budi Utomo
Pakai jangkar tahun 1908, 1928, lalu 1945. | Budi Utomo berdiri pada 1908, Sumpah Pemuda diikrarkan pada 1928, dan Proklamasi dibacakan pada 1945. | Baca perkembangan skala geraknya. Organisasi muncul, identitas lintas organisasi menguat, kemudian kemerdekaan dinyatakan.

Dalam infografik, seorang siswa menulis bahwa Sumpah Pemuda meminta semua warga meninggalkan bahasa daerah. Revisi mana paling tepat?
Ikrar menjunjung bahasa persatuan di tengah bahasa daerah|Ikrar mengganti bahasa daerah dengan satu ragam bahasa di rumah|Ikrar hanya menunjuk bahasa administrasi pemerintah kolonial|Ikrar menetapkan bahasa Indonesia sebagai satu-satunya bahasa untuk seni|Ikrar berarti setiap daerah harus menetapkan bahasa persatuannya sendiri
Ingat kata kerja menjunjung dan tujuan persatuan. | Bahasa Indonesia berfungsi sebagai sarana komunikasi lintas kelompok. Ikrar itu dapat diterapkan sambil memelihara bahasa daerah. | Bahasa jembatan dipakai saat antarkelompok perlu saling memahami. Kebutuhan itu tidak menentukan bahasa yang dipakai di rumah.

Guru membandingkan sebuah perjuangan yang mengandalkan perlawanan setempat dengan strategi organisasi awal abad ke-20. Perubahan strategi yang paling relevan untuk Kebangkitan Nasional ialah?
Pemanfaatan pendidikan dan jaringan organisasi lintas daerah|Berakhirnya semua perlawanan fisik sejak organisasi modern berdiri|Hilangnya tujuan politik dari kerja sama antardaerah|Perpindahan seluruh kepemimpinan ke pemerintah kolonial|Peleburan serentak semua organisasi ke dalam satu partai
Cari perubahan cara mengorganisasi gerakan. | Pergerakan nasional berkembang lewat organisasi dan jaringan yang memberi ruang koordinasi lebih luas. Corak perlawanan tetap beragam. | Munculnya metode baru tidak berarti metode lama langsung hilang. Opsi yang menyatakan semua gerak berubah serentak terlalu mutlak.

Kurator memisahkan dua panel, satu tentang Proklamasi dan satu tentang sidang PPKI pada 18 Agustus 1945. Uraian mana tepat untuk panel kedua?
Pengesahan UUD dan pemilihan Presiden serta Wakil Presiden|Pembacaan pernyataan kemerdekaan di Pegangsaan Timur|Pembentukan BPUPKI untuk menyelidiki persiapan kemerdekaan|Penandatanganan Piagam Jakarta oleh Panitia Sembilan|Penyerahan kedaulatan hasil Konferensi Meja Bundar
Pasangkan 17 Agustus dengan Proklamasi dan 18 Agustus dengan dasar pemerintahan. | Sidang pertama PPKI mengesahkan UUD 1945 dan memilih Soekarno serta Mohammad Hatta sebagai Presiden dan Wakil Presiden. | Pernyataan merdeka menyelesaikan tahap deklarasi. Negara yang baru berdiri kemudian memerlukan konstitusi dan pimpinan.

Dalam ringkasan pergerakan, siswa menulis bahwa organisasi pemuda perlu memiliki budaya yang sama sebelum dapat bersatu. Bukti sejarah mana paling kuat melemahkan klaim itu?
Organisasi pemuda yang beragam menyepakati satu ikrar|Sejumlah daerah memiliki tarian yang berbeda hingga kini|Ada organisasi pendidikan yang berdiri sebelum 1928|Gedung pertemuan berada di satu kota|Sebagian peserta kongres telah saling mengenal sebelumnya
Cari contoh langsung bahwa kelompok beragam mencapai kesepakatan. | Sumpah Pemuda memperlihatkan kemampuan pemuda dari latar berbeda membangun identitas kebangsaan bersama. | Perbedaan tarian membuktikan keragaman saja. Kesepakatan para peserta membuktikan keragaman dan kerja sama sekaligus.

Dua label pameran tertukar. Label pertama menjelaskan perumusan dasar negara sebelum kemerdekaan, label kedua menjelaskan pengesahan konstitusi setelah Proklamasi. Pasangan lembaga yang paling tepat?
BPUPKI, lalu PPKI|PPKI, lalu BPUPKI|Panitia Sembilan, lalu BPUPKI|PPKI, lalu Komite Nasional Indonesia Pusat|Volksraad, lalu Panitia Sembilan
Bedakan proses membahas dasar negara dari tindakan mengesahkan UUD. | BPUPKI menjadi forum pembahasan rancangan dasar negara, sedangkan PPKI mengesahkan UUD pada 18 Agustus 1945. | Lembaga yang menyiapkan rancangan dapat berbeda dari lembaga yang meresmikannya. Petunjuk waktunya berada di kedua sisi Proklamasi.

Seorang siswa mengatakan Konferensi Meja Bundar pada 1949 merupakan momen awal bangsa Indonesia menyatakan kemerdekaan. Bagaimana koreksi yang tepat?
Proklamasi 1945 berbeda dari penyerahan kedaulatan 1949|Indonesia memproklamasikan kemerdekaan setelah selesainya KMB|KMB meresmikan Sumpah Pemuda dan menetapkan bahasa persatuan|Proklamasi hanya menyiapkan organisasi pemuda sebelum KMB|KMB menetapkan kembali teks Proklamasi yang baru ditulis pada 1949
Bedakan pernyataan merdeka dari hasil diplomasi penyerahan kedaulatan. | Proklamasi terjadi pada 17 Agustus 1945. KMB 1949 termasuk tahap perjuangan diplomatik setelah Proklamasi. | Hasil perundingan dengan pihak lain tidak sama dengan keputusan bangsa menyatakan kemerdekaannya.

Sebuah poster menaruh keterangan “hasil rumusan Panitia Sembilan” di bawah foto sidang PPKI tanggal 18 Agustus 1945. Koreksi mana yang menjaga kedua peristiwa tetap tepat?
Panitia Sembilan 22 Juni untuk Piagam, PPKI 18 Agustus untuk UUD|Hubungkan Panitia Sembilan dengan Proklamasi dan PPKI dengan Sumpah Pemuda|Cantumkan Piagam Jakarta sebagai hasil PPKI pada 18 Agustus 1945|Pindahkan pengesahan UUD ke rapat Panitia Sembilan pada 22 Juni 1945|Gabungkan keduanya sebagai satu rapat pada 17 Agustus 1945
Pasangkan 22 Juni dengan rumusan dan 18 Agustus dengan pengesahan. | Piagam Jakarta dihasilkan Panitia Sembilan. UUD disahkan PPKI setelah Proklamasi. | Rancangan awal dan dokumen konstitusi yang berlaku berada pada tahap berbeda. Dua tanggal itu menjadi pemeriksa cepat.

Siswa menyusun narasi tentang Rengasdengklok. Bagian yang paling tepat menjelaskan peran peristiwa itu dalam proses kemerdekaan ialah?
Pemuda mendesak Proklamasi segera di tengah perbedaan pandangan|Perbedaan pandangan soal hasil KMB memicu perpindahan kabinet ke luar Jakarta|Peristiwa itu menyelesaikan penyusunan seluruh pasal UUD oleh PPKI|Peristiwa itu menggantikan Kongres Pemuda II sebagai tempat ikrar bahasa persatuan|Peristiwa itu menjadi tempat resmi pembacaan teks Proklamasi
Hubungkan Rengasdengklok dengan desakan sebelum 17 Agustus. | Peristiwa itu berada dalam rangkaian perbedaan pandangan golongan muda dan tua tentang waktu dan cara memproklamasikan kemerdekaan. | Tekanan untuk segera mengumumkan kemerdekaan dapat terjadi di tempat yang berbeda dari lokasi pembacaan teks.

Museum memilih caption untuk foto pengibaran bendera setelah pembacaan Proklamasi. Caption mana paling tepat membatasi klaimnya?
Menandai pernyataan kemerdekaan Indonesia kepada rakyat dan dunia|Membuktikan seluruh negara langsung mengakui Indonesia pada hari itu|Menunjukkan seluruh perangkat pemerintahan selesai dibentuk pada hari yang sama|Menjadi pengesahan konstitusi oleh Panitia Sembilan|Menandai penyerahan kedaulatan sebagai hasil KMB
Bedakan apa yang disaksikan pada saat itu dari hasil yang baru muncul kemudian. | Proklamasi menyatakan kemerdekaan. Penyusunan pemerintahan dan perjuangan mempertahankan kemerdekaan memiliki rangkaiannya sendiri. | Sekalipun pengibaran menyatakan kemerdekaan secara publik, satu foto tidak membuktikan tanggapan semua negara atau seluruh proses pemerintahan.

Pertanyaan ujian meminta contoh nasionalisme yang dapat ditarik dari rangkaian perjuangan fisik dan diplomasi setelah 1945. Simpulan mana paling sesuai?
Strategi berbeda dapat mendukung tujuan yang sama|Kemerdekaan bertahan karena hanya satu bentuk perjuangan dibolehkan|Negosiasi menghapus peran masyarakat dalam perjuangan fisik|Perlawanan fisik baru terjadi setelah seluruh perundingan selesai|Setiap kesepakatan diplomatik langsung menyelesaikan semua konflik
Cari tujuan bersama di balik bentuk perjuangan yang berlainan. | Perjuangan mempertahankan republik melibatkan upaya lapangan dan diplomasi pada masa yang sama. | Berbeda cara tidak berarti tujuannya bertentangan. Opsi yang menghapus satu cara tidak menjelaskan rangkaian keduanya.
`);

  addSet(nationalism, 'solidaritas', 'Solidaritas dan kewargaan', `
Relawan hendak merespons unggahan yang menyalahkan warga pendatang atas longsor, meski survei awal menunjuk perubahan aliran air. Respons terbaik untuk menjaga kehidupan bersama?
Verifikasi data dan petakan risiko bersama kedua kelompok|Bantah dengan menuduh kelompok yang pertama mengunggah kabar|Minta hanya penduduk lama mengikuti pemetaan agar rapat tidak tegang|Bagikan survei awal sebagai kebenaran final tanpa penjelasan|Batalkan seluruh diskusi sampai unggahan dilupakan
Kenali dua kebutuhan, pemulihan fakta dan kerja sama warga. | Solidaritas menghindari pelabelan kelompok serta mengajak seluruh warga menghadapi persoalan bersama. | Mengganti kelompok yang disalahkan tetap mempertahankan pola tuduhan. Data dan kerja bersama memutus pola itu.

Rapat penetapan relawan desa hendak memakai tempat lahir sebagai syarat, meski tugasnya bisa dikerjakan semua warga yang sudah dilatih. Usulan apa paling tepat?
Nilai semua warga dari kemampuan dan ketersediaannya|Berikan semua peran inti kepada warga kelahiran desa|Buka formasi untuk pendatang hanya jika ada kekurangan relawan|Bagi peran hanya berdasarkan kuota daerah asal|Pilih orang secara acak tanpa syarat pelatihan yang relevan
Tanyakan apakah asal lahir berhubungan dengan kemampuan menjalankan tugas. | Kewargaan yang inklusif memberi ruang kontribusi melalui syarat relevan dan setara. | Jika dua warga sama-sama terlatih, perbedaan tempat lahir tidak menjelaskan perbedaan kinerja.

Pusat layanan warga memasang petunjuk hanya dalam bahasa lokal. Banyak warga dari luar daerah tidak mengerti, sementara komunitas setempat ingin bahasa itu tetap terlihat. Desain terbaik?
Pakai bahasa Indonesia dengan padanan bahasa lokal|Hapus bahasa lokal agar pelayanan terlihat nasional|Pertahankan bahasa lokal saja dan andalkan warga untuk saling menerjemahkan|Gunakan bahasa yang dipilih kelompok terbanyak pada hari pembukaan|Pindahkan semua petunjuk ke situs tanpa memperbarui papan di lokasi
Layanan perlu satu bahasa yang dipahami bersama dan tetap bisa memberi ruang bahasa daerah. | Fungsi pemersatu bahasa Indonesia berjalan berdampingan dengan pelestarian bahasa daerah. | Dua lapis informasi melayani dua tujuan. Menghapus salah satunya hanya menyelesaikan separuh persoalan.

Seorang calon ketua warga berjanji mengurus wilayah pemilihnya terlebih dahulu meski gang lain lebih rawan banjir. Prinsip yang sebaiknya dipakai tim penilai janji?
Prioritas berdasarkan tingkat bahaya dan kebutuhan seluruh warga|Giliran proyek dimulai dari wilayah tempat keluarga ketua tinggal|Anggaran terbanyak untuk wilayah dengan perolehan suara tertinggi|Usulan yang punya dukungan media tertinggi didahulukan|Pembagian sama untuk semua gang walau satu gang terancam putus akses
Cari dasar prioritas yang tetap masuk akal siapa pun pemenangnya. | Kepentingan umum dan solidaritas menuntut perlindungan warga menurut kebutuhan, termasuk di luar kelompok pendukung. | Nilai apakah kriteria mengurangi bahaya. Hasil suara menunjukkan dukungan politik, bukan risiko banjir.

Dua komunitas berselisih mengenai penggunaan balai pada hari yang sama. Tujuan forum adalah tetap memberi ruang kepada keduanya dan mencegah pemaksaan. Keputusan mana paling tepat?
Rundingkan jadwal dan sepakati aturan penggunaan yang berlaku|Tetapkan jadwal sesuai jumlah anggota masing-masing komunitas saja|Berikan akses kepada pemesan awal tanpa menilai apakah jam dapat dibagi|Tutup balai untuk kedua komunitas walau jadwal alternatif tersedia|Minta kelompok dengan kebiasaan berbeda menyatukan acara tanpa persetujuan
Cari cara melayani dua kebutuhan yang sebenarnya bisa dijadwalkan berbeda. | Solidaritas dalam keberagaman membutuhkan proses yang mempertimbangkan kebutuhan dan menjaga hak semua pihak. | Pemesanan awal bisa jadi acuan, tetapi di soal ada pilihan membagi waktu tanpa meniadakan kegiatan salah satu pihak.

Tim sekolah menerima video komentar rasis terhadap pemain lawan. Ketua ingin menanggapi atas nama seluruh peserta tanpa memperluas dampak komentar. Apa tindakan paling tepat?
Hentikan sebaran, bantu korban, dan laporkan ke panitia|Balas komentar dengan menyebut stereotip kelompok pengunggah|Biarkan unggahan beredar sampai publik memberi sanksi sendiri|Minta pemain yang disasar keluar sementara agar pertandingan aman|Gabungkan video asli ke pernyataan dukungan dan tayangkan berulang kali
Pilih tindakan yang melindungi korban tanpa mengulang serangan. | Solidaritas kebangsaan melampaui identitas kelompok. Membantu korban dan memproses insiden menjaga martabat serta persatuan. | Sebuah balasan dapat mengecam isi video sambil memperluas jangkauannya. Pelaporan kepada panitia memiliki sasaran yang jelas.

Sebuah komite hendak merayakan Hari Kemerdekaan bersama warga penyandang disabilitas. Ruang utama punya akses tangga, sementara lokasi lain yang setara bisa disiapkan. Tindakan paling sesuai?
Siapkan lokasi terakses berdasarkan kebutuhan peserta|Pertahankan lokasi utama lalu sediakan rekaman sesudah acara|Pisahkan peserta yang sulit naik tangga ke acara lain|Sediakan bantuan hanya jika peserta membawanya sendiri|Batalkan semua penyesuaian agar seluruh tamu mendapatkan perlakuan identik
Uji apakah peserta bisa hadir dan ambil bagian pada waktu yang sama. | Kegiatan kebangsaan yang inklusif memperluas kesempatan berpartisipasi. Akses perlu direncanakan sejak awal. | Kesempatan menonton rekaman tidak setara dengan ikut upacara langsung ketika lokasi alternatif memungkinkan.

Produk budaya dari satu kampung dipakai sebagai ikon kota tanpa menyebut pengrajinnya. Pemerintah ingin warga bangga sekaligus memberi manfaat kepada penghasil karya. Perbaikan yang tepat?
Libatkan pengrajin, cantumkan asal karya, dan sepakati penggunaan serta manfaatnya|Berikan penghargaan hanya kepada kota agar identitas bersama lebih kuat|Hapus identitas pengrajin selama warga kota mendapat manfaat ekonomi|Ganti karya dengan simbol generik walau kesepakatan masih bisa dicapai|Batasi pemanfaatan hanya kepada orang yang memiliki asal keluarga dari kampung itu
Cari bentuk kebanggaan yang tetap mengakui pihak pembuat. | Identitas bersama dapat dibangun melalui pengakuan sumbangan komunitas dan pembagian manfaat yang patut. | Jika warga diminta bangga pada karya tetapi pembuatnya diabaikan, kebanggaan tidak otomatis menghasilkan manfaat bagi mereka.

Perselisihan dua kampung bermula dari kabar bahwa petugas sengaja mengabaikan laporan salah satunya. Catatan resmi belum diperiksa. Pemuda ingin mencegah aksi balasan malam ini. Apa langkah pertama yang paling tepat?
Periksa catatan dengan petugas dan libatkan kedua pihak|Umumkan kampung mana yang mungkin benar berdasarkan jumlah saksi|Dorong kedua kampung mengirim massa agar petugas segera menjawab|Tunggu klarifikasi sambil menyebarkan identitas pihak yang diduga bersalah|Hentikan seluruh komunikasi antarkampung hingga dua pekan
Pilih verifikasi bersama yang bisa mengurangi ketegangan segera. | Kerja sama warga dan penggunaan fakta menguatkan persatuan ketika kabar belum jelas. | Massa menambah tekanan sebelum isi catatan teruji. Mengisolasi kedua pihak juga membuat kabar sulit dikonfirmasi.

Forum relawan mengenakan kaus dengan simbol berbeda tiap daerah. Koordinator ingin menilai apakah kerja sama mereka menunjukkan identitas kebangsaan. Indikator paling kuat yang dapat dipakai?
Mereka berbagi tanggung jawab membantu warga lintas daerah|Seluruh relawan melepas lambang daerah sebelum bekerja|Kelompok daerah terbesar paling sering muncul dalam dokumentasi|Semua relawan menggunakan aksen yang sama saat berkomunikasi|Sebagian besar relawan hanya menyumbang kepada daerah asal
Nilai tujuan serta kerja sama yang terbukti lewat tindakan. | Persatuan kebangsaan terlihat dari keberpihakan pada tujuan bersama sambil mempertahankan identitas lokal. | Mengganti kaus tidak menjamin bantuan lintas daerah. Berbagi tugas dan penerima bantuan adalah bukti langsung.

Pusat bantuan hanya menggunakan formulir daring. Warga yang sinyalnya lemah kebanyakan tinggal di satu pulau kecil. Strategi mana menjaga mereka tetap terlibat?
Sediakan pendaftaran luring dengan syarat dan proses verifikasi yang setara|Berikan pulau itu persyaratan lebih ketat karena pendaftaran manual|Arahkan semua warga pulau kecil ke satu perwakilan tanpa mekanisme pengaduan|Ambil keputusan dari data daring saja agar proses cepat|Batalkan pendaftaran semua wilayah sampai sinyal merata
Fokus pada hambatan saluran, lalu pertahankan kesetaraan syarat. | Solidaritas kewargaan memberi akses nyata, termasuk bagi kelompok yang dirugikan oleh rancangan layanan. | Aturan formal yang sama tetap bisa menyingkirkan warga jika prasyarat teknisnya tidak bisa mereka penuhi.

Dalam debat, sebuah kelompok menilai pelajar yang mempelajari budaya luar tidak mencintai Indonesia. Argumen penyeimbang yang paling tepat?
Budaya luar bisa dipelajari sambil merawat budaya sendiri|Semakin banyak budaya luar menggantikan budaya lokal, semakin kuat nasionalisme|Pelestarian budaya cukup dinilai dari pakaian saat seremoni|Hubungan dengan budaya luar selalu mengurangi identitas kebangsaan|Kecintaan budaya nasional hanya dapat dibuktikan lewat pilihan hiburan
Bedakan belajar tentang budaya lain dari meninggalkan budaya sendiri. | Nasionalisme yang terbuka memungkinkan pertukaran pengetahuan dengan tetap menghargai identitas bangsa. | Satu tindakan belajar tidak membuktikan hilangnya tindakan lain. Orang dapat mempelajari keduanya dan berkontribusi pada pelestarian.
`);

  addSet(integrity, 'gratifikasi', 'Gratifikasi dan pemberian terkait jabatan', `
Setelah permohonan izin selesai, pemohon menitipkan voucer pribadi bagi petugas yang memproses berkasnya. Petugas masih bisa menolak. Apa langkah pertama yang tepat?
Tolak dengan sopan dan ikuti prosedur pencatatan instansi yang berlaku|Terima karena izin sudah diterbitkan lalu catat sebagai suvenir|Bagikan voucer kepada rekan agar tidak menjadi manfaat pribadi|Minta pemohon menyerahkan voucer ke rumah agar loket tetap terlihat netral|Gunakan voucer untuk konsumsi tim tanpa mengungkap pemberinya
Tandai pemberi pemohon, penerima petugas, dan kaitannya dengan izin. | Pedoman KPK mengarahkan penolakan pemberian terkait jabatan yang berpotensi bertentangan dengan kewajiban. Hubungan itu dapat timbul meski layanan selesai. | Mengubah tempat pemberian atau pemakai voucer tidak mengubah asalnya dari pemohon yang dilayani.

Sebuah paket dari rekanan ditinggalkan di ruang petugas tanpa kesempatan menolak. Paket itu dikaitkan dengan pekerjaan yang sedang diperiksa. Apa tindakan yang paling tepat?
Amankan paket dan segera laporkan melalui kanal resmi|Pakai barang setelah mencatatnya dalam buku inventaris pribadi|Kirim barang ke tim lain tanpa memberitahukan asal dan kaitannya|Tunggu pemeriksaan pekerjaan selesai sebelum menentukan tindakan|Sedekahkan sendiri barang itu lalu anggap perkara selesai
Bedakan tidak sempat menolak dari bebas menguasai barang. | Pasal 12C UU Tipikor mengatur mekanisme pelaporan gratifikasi. Penyimpanan sementara dan pelaporan menjaga status barang dapat ditentukan melalui proses yang tepat. | Menyumbangkan paket sendiri mengubah penguasaan barang dan menghilangkan kesempatan instansi menilai pemberian itu.

Seorang peserta latihan menulis bahwa gratifikasi terkait jabatan yang diterima harus dilaporkan “30 hari kalender”. Bagian mana perlu dikoreksi sesuai Pasal 12C UU Tipikor?
Paling lambat 30 hari kerja sejak diterima|Paling lambat 30 hari kerja sejak evaluasi kinerja|Paling lambat 30 hari kalender sejak pemberi menyatakan maksudnya|Paling lambat 14 hari kalender sejak diterima|Secepatnya setelah hasil pemeriksaan tahunan keluar
Ingat dua penanda sekaligus, satuannya hari kerja dan awalnya penerimaan. | Pasal 12C ayat (2) UU Tipikor menentukan batas 30 hari kerja sejak gratifikasi diterima. | Peristiwa yang memulai batas waktu bisa diketahui tanpa menunggu pemberi menjelaskan atau atasan selesai menilai.

Pejabat diminta memilih penyedia kursus. Salah satu calon penyedia menawarkan ongkos liburan dengan janji tak akan ikut campur dalam penilaian. Respons paling tepat?
Tolak dan catat tawaran, lalu ungkap konflik melalui jalur resmi|Terima ongkos jika hasil penilaian masih bisa dijaga objektif|Minta penyedia menunggu sampai pemenang diumumkan sebelum membayar|Alihkan pembayaran kepada anggota keluarga pejabat|Izinkan penyedia membayar sebagian asalkan masih dalam anggaran perjalanan
Kenali manfaat pribadi dari pihak yang keputusan bisnisnya dipengaruhi pejabat. | Pemberian yang berkaitan dengan kewenangan dapat mengganggu independensi. Penolakan, pencatatan, dan pengungkapan mencegah konflik disembunyikan. | Uji apakah pihak lain dapat memercayai proses jika tahu ada ongkos liburan. Menggeser waktu pembayaran tidak menghapus hubungan kepentingan.

Petugas menerima hadiah ulang tahun dari saudara kandung. Saudara itu tidak memiliki urusan dengan kantor petugas dan tidak meminta perlakuan apa pun. Data mana paling menentukan untuk menilai perbedaannya dari hadiah pemohon izin?
Kaitan hadiah dengan jabatan dan kepentingan|Jumlah anggota keluarga yang menghadiri pesta|Kemasan dan jenis barang yang diterima|Apakah pemberi datang ketika jam kantor sudah berakhir|Apakah foto hadiah muncul di media sosial
Periksa mengapa pemberian terjadi dan apakah penerima memengaruhi kepentingan pemberi. | Pengendalian gratifikasi membedakan hubungan pribadi yang wajar dari pemberian berkaitan dengan tugas atau konflik kepentingan. | Kemasan dan jam pemberian dapat sama untuk dua kasus. Hubungan dengan kewenanganlah yang mengubah tingkat risikonya.

Seorang pemohon sengaja melebihkan pembayaran biaya resmi di loket dan meninggalkan selisihnya sebagai “uang transport”. Bagaimana petugas menjaga integritas?
Kembalikan selisih tarif dan catat kejadian sesuai prosedur|Simpan sebagai tip karena dana berasal dari warga|Masukkan selisih ke kas pribadi untuk dikembalikan jika diminta|Alokasikan selisih untuk pembelian perlengkapan kantor tanpa kuitansi|Kumpulkan selisih bersama pembayaran tahun berikutnya
Cocokkan pembayaran dengan tarif dan perlakukan kelebihannya sebagai selisih yang perlu ditangani. | Kejujuran layanan menuntut transaksi resmi sesuai tarif dan dapat dipertanggungjawabkan. Tip terkait layanan membuka ruang perlakuan istimewa. | Pemakaian untuk kantor tidak menggantikan kewajiban mencatat penerimaan. Dana tambahan juga tidak menjadi tarif sah karena diberi label transport.

Ketika melakukan inspeksi, tim menerima fasilitas makan yang secara khusus dipesan penyedia untuk anggota pemeriksa. Tidak ada agenda resmi atau persetujuan instansi. Tindakan paling tepat?
Tolak dan penuhi kebutuhan makan lewat prosedur resmi|Terima jika semua pemeriksa mendapat bagian sama|Bayar separuh agar tim tetap punya independensi|Pilih fasilitas itu agar hubungan dengan penyedia lebih cair|Terima dulu dan pastikan nilai pemeriksaan lebih rendah agar tidak bias
Cari hubungan fasilitas dengan pemeriksaan yang belum selesai. | Fasilitas dapat menjadi bentuk pemberian. Menjaga independensi pemeriksaan menuntut pencegahan manfaat dari pihak yang sedang diperiksa. | Memberi fasilitas sama kepada semua orang hanya memperluas konflik. Menurunkan nilai sebagai kompensasi malah membelokkan pemeriksaan.

Pemberi menawarkan donasi kepada organisasi pilihan pribadi penilai dengan syarat penilai mempertimbangkan ulang skor proposalnya. Respons terbaik?
Tolak pertukaran dan lanjutkan penilaian melalui jalur resmi|Setujui jika organisasi bergerak di bidang sosial|Pindahkan donasi ke badan yang ditunjuknya agar pertukaran lebih sehat|Naikkan skor hanya sedikit karena manfaat tidak masuk kantong pribadi|Terima donasi lalu lakukan penilaian ulang tanpa memberi tahu tim
Sorot kata syarat. Donasi dikaitkan langsung dengan penilaian. | Integritas menjaga keputusan dari pertukaran manfaat, termasuk manfaat bagi pihak ketiga yang dipilih penilai. | Tujuan sosial organisasi tidak memutus hubungan antara manfaat dan permintaan mengubah skor.

Dalam pengadaan, seorang staf berkata pemberian kecil dari vendor boleh diterima selama di bawah batas internal kantor. Saat itu ia ikut memverifikasi penagihan vendor. Tanggapan yang paling tepat?
Nilai kaitan dengan verifikasi dan ikuti pedoman gratifikasi|Terima otomatis selama nominalnya berada di bawah batas|Terima dan minta vendor mengirim kuitansi pemberian|Ubah penerima menjadi anggota tim yang tanda tangannya jarang dipakai|Boleh diterima selama barangnya dapat habis sebelum pembayaran vendor
Jangan pakai nominal sebagai satu-satunya penyaring. | Kaitan dengan jabatan dan kewajiban tetap penting. Pedoman nilai tidak memberikan izin untuk mengabaikan konflik kepentingan. | Vendor yang membutuhkan verifikasi bisa berharap pengaruh walau pemberiannya kecil. Nominal tidak menjawab pertanyaan tentang hubungan itu.

Petugas mendapat pemberitahuan transfer dari pemohon yang tidak pernah ia mintai pembayaran. Pengirim menulis bahwa uang itu untuk “biaya tambahan agar lancar”. Respons yang tepat?
Amankan dana dan bukti transfer, lalu laporkan lewat kanal resmi|Teruskan dana kepada rekan lalu minta rekan mencatatnya|Gunakan dulu karena pemohon mentransfer secara sukarela|Abaikan mutasi rekening selama petugas belum memberi balasan|Tarik dana tunai supaya proses pengembalian dapat dilakukan tanpa catatan
Cari cara menjaga dana dan bukti tetap bisa ditelusuri. | Transfer yang dikaitkan dengan kelancaran layanan menimbulkan risiko integritas. Respons harus mengikuti prosedur dan memiliki jejak. | Penarikan tunai memperlemah keterlacakan. Penggunaan dana juga membuat posisi penerima makin sulit dijelaskan.

Sebuah konferensi memberikan cendera mata umum kepada semua peserta. Petugas juga menerima penawaran terpisah berupa fasilitas menginap dari perusahaan yang berkasnya ia nilai. Bagaimana membedakan keduanya?
Nilai konteks dan hubungan tiap pemberian dengan kewenangan|Gabungkan kedua pemberian dan nilai hanya jumlah totalnya|Perlakukan seluruh penawaran sebagai cendera mata karena berasal dari acara sama|Terima fasilitas khusus jika disampaikan sebelum rapat pertama|Abaikan identitas pemberi dan pakai satu aturan berdasarkan bentuk barang
Pisahkan pemberian umum dari manfaat khusus yang terkait kasus penilaian. | Penilaian gratifikasi memerlukan konteks. Penawaran khusus dari pihak berkepentingan menimbulkan risiko yang berbeda dari penerimaan yang berlaku umum. | Kesamaan lokasi tidak menunjukkan kesamaan tujuan. Uji siapa yang mendapat manfaat dan keputusan apa yang sedang dibuat.

Seorang rekan meminta staf menghapus pesan yang mencatat penolakan hadiah agar hubungan dengan pihak pemberi tidak canggung. Respons tepat?
Simpan bukti penolakan dengan akses sesuai prosedur|Hapus percakapan setelah membuat ringkasan tanpa tanggal atau nama|Simpan pesan hanya di akun pribadi yang tidak dapat diaudit|Bagikan pesan lengkap ke grup publik agar pemberian diketahui semua orang|Janji menghapus pesan setelah pihak pemberi mengulang tawaran
Jaga jejak yang membuktikan penolakan, dengan akses sesuai kewenangan. | Akuntabilitas memerlukan dokumentasi yang dapat diperiksa, sedangkan kerahasiaan membatasi penyebaran di luar kebutuhan penanganan. | Menghapus menghilangkan bukti dan menyebar ke publik melampaui tujuan. Penyimpanan resmi memenuhi kedua kebutuhan.
`);

  addSet(integrity, 'benturan', 'Benturan kepentingan dan keputusan adil', `
Anggota tim seleksi baru mengetahui bahwa usaha milik kakaknya menjadi salah satu peserta. Ia belum memberi nilai. Apa langkah paling tepat sebelum proses berjalan?
Ungkap hubungan melalui jalur resmi dan minta pengalihan peran penilaian|Lanjut menilai dan laporkan hubungan jika usahanya menang|Kurangi nilai kakak secara sengaja untuk menunjukkan netralitas|Minta anggota lain memakai skor pribadinya tanpa memberi tahu alasannya|Beritahu kakak dan serahkan kepadanya keputusan tentang perlu tidaknya mundur
Konflik sudah ada sebelum skor diberikan. | Pengungkapan dan pemisahan peran menjaga keputusan tetap independen ketika penilai memiliki kepentingan keluarga. | Skor yang dibuat lebih rendah demi penampilan tetap lahir dari hubungan pribadi. Pengalihan peran menjaga semua peserta dinilai dengan standar sama.

Di tengah penilaian bantuan, pimpinan meminta kriteria ditambah agar usulan kecamatannya memenuhi syarat. Ia tidak menjelaskan dasar kebijakannya. Tindakan staf?
Pertahankan kriteria dan minta dasar resmi untuk perubahan|Terapkan kriteria baru untuk kecamatan pimpinan saja|Ubah kriteria untuk semua peserta secara diam-diam agar adil|Selesaikan penilaian hanya untuk kecamatan yang tidak dipersoalkan|Minta peserta yang sudah lolos menyesuaikan dokumennya setelah pengumuman
Kenali perubahan setelah peserta mengajukan usulan dan siapa yang diuntungkan. | Kriteria yang transparan dan konsisten melindungi kesetaraan. Perubahan formal perlu dasar serta perlakuan yang sah untuk seluruh peserta. | Memberlakukan syarat baru diam-diam untuk semua belum memperbaiki kesempatan peserta yang menyiapkan berkas berdasarkan aturan lama.

Pejabat secara sukarela mengumumkan bahwa ia memiliki saham perusahaan peserta. Ia tetap memimpin rapat yang menentukan skor akhir. Kekurangan tindakannya?
Setelah mengungkap hubungan, ia perlu mundur dari penilaian terkait|Pengungkapan belum cukup hanya karena nama perusahaan belum ditulis lengkap|Konflik selesai ketika anggota rapat mendengar pengumuman|Pengungkapan perlu diikuti penambahan nilai peserta lain|Konflik hilang apabila pemungutan suara tetap dilakukan terbuka
Bedakan memberi tahu tentang konflik dari mengurangi pengaruhnya. | Transparansi menjelaskan ada kepentingan, sedangkan pengunduran diri dari keputusan terkait mengendalikan risikonya. | Orang yang masih memimpin rapat tetap dapat mengarahkan pembahasan, meski seluruh anggota sudah tahu isi pengumumannya.

Rekan satu tim menawarkan templat evaluasi. Ternyata perusahaan yang menyusunnya adalah satu dari lima peserta dan templat menguntungkan fitur yang hanya mereka miliki tanpa kebutuhan yang jelas. Pilihan terbaik?
Uji kriteria secara independen terhadap kebutuhan resmi|Gunakan templat karena pembuatnya mengenali industri|Hapus nama perusahaan dari dokumen lalu terapkan kriteria yang sama|Kompensasi kelemahan templat dengan memberi poin tambahan tanpa dasar ke peserta lain|Terapkan templat untuk tahap awal lalu rahasiakan dari peserta
Periksa siapa menyusun kriteria dan apa hubungannya dengan kebutuhan. | Kemandirian penilaian memastikan spesifikasi didasarkan pada kebutuhan yang dapat dipertanggungjawabkan. | Menghapus logo tidak menghapus keberpihakan pada isi templat. Verifikasi sumber dan relevansi syarat langsung menangani masalahnya.

Teman lama menghubungi petugas di luar jam kantor untuk mengetahui hasil seleksi sebelum rilis resmi. Petugas tidak pernah menjanjikan bantuan. Bagaimana seharusnya merespons?
Arahkan ke pengumuman resmi tanpa membocorkan hasil|Beri tahu hasil tanpa tangkapan layar agar tidak menyebar|Beri isyarat apakah ia lolos tanpa menyebut angka|Tanyakan dulu apakah ia punya koneksi di bagian lain|Beritahu jika ia berjanji merahasiakan informasi
Cek apakah semua peserta punya akses ke informasi pada waktu yang sama. | Keadilan dan kerahasiaan mengharuskan hasil diberikan melalui saluran yang sah sesuai waktunya. | Isyarat lisan tetap memberi keunggulan informasi. Larangan mengirim tangkapan layar tidak mendatangkan kesetaraan.

Ketua tim meminta nilai peserta yang magang di unitnya diberi toleransi meski kesalahannya identik dengan peserta lain. Apa respons paling berintegritas?
Pakai rubrik yang sama dan catat dasar skornya|Turunkan standar bagi peserta magang karena petugas mengetahui kemampuannya|Beri toleransi kepada semua peserta yang kebetulan dinilai ketua saja|Tahan nilai peserta sampai pihak magang memberikan alasan pribadi|Sesuaikan skor peserta lain agar selisih akhirnya terlihat wajar
Bandingkan dua kesalahan yang sama dengan satu rubrik. | Nilai adil menghendaki standar yang setara untuk kondisi setara, dengan catatan yang dapat diperiksa. | Jika hasil berubah hanya setelah nama unit diketahui, perubahan tidak berasal dari pekerjaan yang dinilai.

Seorang pemeriksa diminta mengaudit kegiatan yang ia rancang dan setujui saat bertugas di unit sebelumnya. Tindakan paling tepat untuk menjaga objektivitas?
Ungkap peran lama dan alihkan audit kepada pemeriksa independen|Audit sendiri karena paling mengetahui rancangan kegiatan|Tandatangani hasil lalu minta auditor lain mengecek gaya bahasa|Pilih ruang lingkup yang tidak memuat keputusan lama tanpa menjelaskan sebabnya|Lakukan seluruh audit dan mundur hanya jika ditemukan kesalahan
Waspadai pemeriksaan atas keputusan sendiri. | Independensi dapat terganggu ketika orang mengevaluasi pekerjaan yang sebelumnya ia setujui. Pengungkapan dan pengalihan mengurangi risiko itu. | Pengetahuan pemeriksa memang berguna untuk memberi keterangan. Pembuat keputusan tetap tidak perlu menjadi penilai atas keputusan tersebut.

Panitia membuka kesempatan konsultasi teknis. Satu calon peserta meminta contoh jawaban yang tidak tersedia bagi peserta lain. Bagaimana panitia menjaga kesetaraan?
Bagikan klarifikasi yang sah melalui kanal semua peserta|Sampaikan contoh khusus karena ia yang berinisiatif bertanya|Tolak semua pertanyaan walau informasi resmi memang kurang jelas|Beri informasi setelah calon berjanji tidak menyebarkannya|Bagikan contoh hanya kepada peserta yang pernah menghubungi petugas
Pisahkan informasi yang boleh dipublikasikan dari bantuan istimewa. | Kesetaraan akses memungkinkan klarifikasi resmi menjangkau seluruh peserta tanpa membocorkan bahan penilaian. | Satu pertanyaan dapat membongkar kekurangan petunjuk. Solusinya adalah memperbaiki informasi bersama, bukan memberi keunggulan pada penanya.

Penyedia menawarkan data pembanding hanya jika petugas menyetujui sebagian klaim sebelum pemeriksaan selesai. Apa respons yang menjaga independensi?
Tolak syarat dan peroleh bukti melalui prosedur resmi|Setujui sementara agar perbandingan bisa diselesaikan cepat|Nilai klaim berdasarkan reputasi penyedia jika data ditahan|Sebut persetujuan sebagai “catatan” sambil tetap mengikat tim|Terima syarat dan rencanakan pembatalan persetujuan setelah menerima data
Kenali upaya menukar akses bukti dengan keputusan. | Penilaian yang independen mengikuti bukti dan kewenangan, sehingga komitmen hasil tidak dibuat sebelum bukti diperiksa. | Persetujuan sementara tetap memengaruhi posisi tim. Nama “catatan” tidak mengubah akibat jika tetap mengikat.

Kesalahan sistem membuat sebagian pelamar gagal mengunggah. Seorang pegawai mengusulkan pembukaan ulang hanya bagi kenalannya yang mengeluh, padahal log bisa mengidentifikasi semua yang terdampak. Usulan mana adil?
Pulihkan akses semua pelamar yang terdampak menurut log|Berikan akses dulu kepada pengadu yang kenal petugas|Buka sampai penuh bagi siapa pun tanpa mempertimbangkan tujuan pemulihan|Biarkan kesalahan sistem agar jadwal tidak berubah|Tawarkan bantuan hanya bagi pelamar yang bisa datang langsung
Tentukan siapa terdampak dari bukti objektif. | Pemulihan yang adil memberi kesempatan setara kepada peserta dengan gangguan yang sama dan menjaga prosedur tetap dapat diperiksa. | Mengadu lewat kenalan tidak membuktikan bahwa orang lain tidak terkena gangguan identik. Log memberi dasar yang lebih relevan.

Seorang petugas meminjam perlengkapan lomba antarinstansi untuk kegiatan keluarganya. Ia mengatakan akan mengembalikannya sebelum ada yang memerlukan. Tindakan berintegritas?
Cari perlengkapan pribadi dan jaga aset untuk tujuan kedinasan|Pinjam selama pengembalian dijamin oleh atasan lewat pesan pribadi|Catat peralatan sebagai rusak sementara agar tidak terlihat hilang|Gunakan barang lalu ganti biaya jika kegiatan keluarga memperoleh keuntungan|Alihkan pencatatan barang ke unit lain sebelum meminjam
Tanyakan untuk siapa aset itu disediakan dan apakah ada izin yang sesuai tujuan. | Tanggung jawab terhadap aset publik membatasi penggunaan pada dasar dan prosedur yang sah. | Pengembalian barang mengurangi risiko kehilangan, tetapi tidak membuat tujuan pribadi menjadi penggunaan resmi.

Dalam pemilihan lokasi program, seorang anggota menyebut daerah asalnya terbaik. Tim belum membandingkan data penerima manfaat. Apa cara paling tepat menguji usulan?
Ungkap afiliasi dan pakai indikator kebutuhan yang sama|Langsung gugurkan daerah asal anggota dari pertimbangan|Pilih daerah asal anggota selama ia mau keluar sebelum tanda tangan|Berikan poin tambahan kepada daerah lain untuk menyeimbangkan pendapatnya|Tentukan lokasi dari pembagian giliran tanpa menilai sasaran program
Pisahkan afiliasi pengusul dari mutu bukti untuk tiap lokasi. | Konflik dikelola melalui pengungkapan dan keputusan berbasis kriteria yang konsisten. | Daerah asal anggota bisa saja memang paling membutuhkan. Data yang sama untuk semua lokasi akan menguji klaim itu tanpa privilese.
`);

  addSet(integrity, 'akuntabilitas', 'Kejujuran, akuntabilitas, dan pelaporan', `
Laporan digital mencatat 480 kunjungan, tetapi 35 di antaranya duplikat. Pimpinan ingin mempertahankan angka 480 karena targetnya 470. Respons penyusun laporan?
Laporkan 445 kunjungan dan jelaskan penghapusan duplikat|Laporkan 480 dan cantumkan duplikat hanya di catatan pribadi|Perkirakan angka 470 sebagai jalan tengah|Hentikan pelaporan seluruh data agar selisih tidak terlihat|Ubah definisi kunjungan tanpa memberi tahu pembaca
Kurangi duplikat dan pertahankan jejak perhitungan. | Kejujuran menyajikan capaian menurut indikator yang disepakati. Akuntabilitas menjelaskan asal selisih angka. | Target adalah pembanding hasil. Menggeser hasil demi mendekati target membuat pembandingan kehilangan arti.

Seusai mengirim hasil pemeriksaan, staf mendapati keberatan warga benar karena ia salah membaca tanggal. Sikap tanggung jawab paling kuat?
Terbitkan koreksi resmi dan beri tahu warga terdampak|Diam selama tidak ada pejabat yang mengulang keberatan|Perbaiki file lokal tanpa mengganti hasil yang telah diterima warga|Minta rekan mengubah tanggal sumber agar laporan lama terlihat benar|Masukkan perkara sebagai tugas baru agar tidak terkait laporan lama
Cari opsi yang memperbaiki baik dokumennya maupun akibat terhadap warga. | Tanggung jawab mencakup pengakuan kesalahan dan pemulihan melalui prosedur yang bisa ditinjau. | Koreksi di komputer staf tidak membantu penerima yang tetap memegang hasil lama. Pihak terdampak perlu menerima keputusan yang benar.

Rekan melaporkan pemotongan bantuan dengan satu bukti awal. Ia meminta penyebaran identitas terduga sebelum dokumen diperiksa. Bagaimana menindaklanjutinya?
Laporkan bukti lewat kanal berwenang dengan akses terbatas|Publikasikan nama dahulu agar pemeriksa cepat bergerak|Buang bukti karena belum cukup untuk menjatuhkan sanksi|Tukar bukti dengan janji terduga akan mengembalikan uang|Tunggu hingga bukti dipublikasikan orang lain untuk menghindari pencatatan
Bedakan menindaklanjuti dugaan dari memvonis orang. | Keberanian melapor berjalan bersama pemeriksaan fakta dan perlindungan informasi melalui kanal resmi. | Satu bukti awal bisa cukup untuk diperiksa, tetapi belum tentu cukup untuk dijadikan kesimpulan publik.

Instruksi lisan meminta staf menandatangani kuitansi kosong “agar administrasi cepat”. Langkah terbaik?
Tolak kuitansi kosong dan periksa dokumen yang lengkap|Tanda tangani jika atasan menawarkan jaminan lisan|Tulis tanggal saja lalu biarkan nominal diisi belakangan|Tanda tangani hanya satu lembar sehingga risikonya kecil|Delegasikan tanda tangan kepada rekan yang tidak ikut kegiatan
Gunakan aturan sederhana, verifikasi transaksi sebelum mengesahkannya. | Tanda tangan menunjukkan pertanggungjawaban atas isi dokumen. Formulir kosong belum membuktikan transaksi yang harus disahkan. | Setelah tanda tangan diberikan, angka dapat diisi tanpa persetujuan petugas. Jumlah lembar tidak menghapus risiko tiap lembar.

Koordinator berhasil menyelesaikan pelayanan tambahan dengan beberapa relawan, tetapi laporan menyebut ia mengerjakan seluruhnya sendiri. Koreksi yang mencerminkan integritas?
Catat kontribusi dirinya dan relawan sesuai pekerjaan nyata|Biarkan karena ia bertanggung jawab atas hasil akhir|Bagi seluruh kredit sama tanpa meninjau pekerjaan masing-masing|Hapus semua nama untuk menghindari perbedaan pendapat|Catat relawan hanya jika mereka mengajukan protes tertulis
Bedakan tanggung jawab koordinator dari klaim sebagai satu-satunya pelaksana. | Kejujuran mengakui kontribusi sesuai fakta. Keadilan menjaga pihak yang bekerja memperoleh pengakuan yang patut. | Mengakui relawan tidak menghilangkan peran koordinator. Dua jenis kontribusi bisa tercatat bersamaan.

Indikator laporan berubah pertengahan tahun. Tim ingin membandingkan hasil terbaru dan tahun lalu tanpa membuat kenaikan semu. Cara terbaik?
Jelaskan definisi baru dan bandingkan ukuran yang setara|Pilih indikator baru karena menunjukkan angka tertinggi|Jumlahkan dua jenis indikator lalu klaim satu tren|Hapus data lama dan anggap semua pembaca tahu perubahan definisi|Beri persentase tanpa menyebut pembilang dan penyebut
Cek dulu apakah dua angka mengukur hal yang sama. | Akuntabilitas data memerlukan definisi, periode, dan metode yang transparan sebelum hasil dibandingkan. | Jika kunjungan dan orang unik dicampur, selisih mungkin muncul karena cara menghitung, walau layanan tidak berubah.

Staf mengunggah lampiran publik berisi nomor identitas warga. Ia baru menyadarinya setelah pemberitahuan resmi disebar. Langkah yang paling bertanggung jawab?
Batasi akses, laporkan insiden, lalu ganti dengan versi tersunting|Perbarui judul unggahan agar lampiran lebih sulit ditemukan|Hapus lampiran diam-diam tanpa mencatat kapan dan kepada siapa akses pernah dibuka|Biarkan karena lembaga harus selalu membuka semua data|Sebar ulang lampiran untuk meminta warga memeriksa data masing-masing
Hentikan paparan dulu sambil menjaga jejak penanganan. | Tanggung jawab menuntut mitigasi segera, pelaporan, dan pembaruan informasi sesuai kewenangan. | Menghapus diam-diam hanya menangani akses saat ini. Pihak berwenang perlu mengetahui kemungkinan data sudah tersalin untuk menentukan tindak lanjut.

Tim menyebut proyek tepat waktu karena diresmikan sesuai jadwal. Berita acara menunjukkan bagian utama belum bisa dipakai. Apa redaksi yang jujur?
Peresmian tepat waktu dan fasilitas utama belum beroperasi|Seluruh proyek selesai tepat waktu karena acara sudah berlangsung|Proyek terlambat total tanpa menyebut tahap yang selesai|Operasional maksimal meskipun laporan teknis belum lengkap|Jadwal tidak dapat dinilai sehingga kedua peristiwa tidak perlu ditulis
Pisahkan peresmian dari kesiapan operasional. | Pelaporan berintegritas menyebut status tiap tahap sesuai bukti. | Acara seremonial bisa terjadi sebelum fasilitas berguna. Dua fakta itu tidak saling meniadakan.

Dalam laporan anggaran, biaya rapat dan biaya pelatihan tercampur. Data transaksi lengkap dan klasifikasinya dapat dipulihkan. Tindakan yang paling tepat?
Koreksi pos berdasarkan bukti dan rekam perubahannya|Ubah nama pos seluruhnya menjadi pelatihan agar mudah dibaca|Bagi total sama rata demi konsistensi tabel|Pertahankan angka lama karena total anggarannya tetap sama|Hapus transaksi yang tidak cukup mudah diklasifikasikan
Total sama tidak menjamin isi per pos benar. | Akuntabilitas anggaran menjaga ketepatan klasifikasi dan jejak koreksi, bukan sekadar memastikan total tidak berubah. | Pembaca perlu tahu uang dihabiskan untuk apa. Menggabungkan pos menutupi jawaban meskipun jumlah keseluruhan tepat.

Staf melihat mesin antrean memotong giliran beberapa pengguna tanpa disadari. Ia bisa mencatat waktu kejadian walau perbaikan ada di unit teknis. Tindakan mana paling mencerminkan kepedulian dan tanggung jawab?
Bantu warga sementara dan teruskan bukti ke unit teknis|Tunggu unit teknis menyadari sendiri karena penanganan bukan tupoksinya|Janjikan penghapusan mesin padahal tidak punya kewenangan|Prioritaskan hanya warga yang marah paling keras|Tukar giliran antarwarga tanpa menjelaskan alasannya kepada pihak yang terdampak
Cari tindakan yang bisa dilakukan saat ini dan jalur penyelesaian permanen. | Kepedulian mendorong penanganan dampak pada warga. Tanggung jawab memastikan kesalahan diteruskan dengan bukti. | Kendala kewenangan teknis tidak menghalangi staf membantu layanan dan menyediakan informasi yang dibutuhkan unit perbaikan.

Seorang petugas menolak memakai ruang pertemuan mewah untuk rapat rutin karena fasilitas kantor cukup dan sesuai kebutuhan. Nilai KPK yang paling langsung tercermin dari alasan tersebut?
Sederhana|Berani|Disiplin|Mandiri|Kerja keras
Sorot alasan cukup dan sesuai kebutuhan. | Nilai sederhana menghindari gaya berlebihan dan mengutamakan kebutuhan sebenarnya. | Keputusan ini mungkin membutuhkan keberanian, tetapi alasan yang dinyatakan menyangkut kecukupan fasilitas.

Tim sering menunda mencatat perubahan kecil sampai akhir proyek. Evaluator ingin membiasakan disiplin sekaligus memperkuat keterlacakan. Kebiasaan apa paling efektif?
Catat waktu, pelaku, dan alasan setiap perubahan|Buat satu ingatan bersama lewat percakapan tanpa arsip|Isi tanggal mundur semua perubahan di hari penutupan|Catat hanya revisi yang mengubah nominal besar|Lakukan pencatatan saat ada permintaan pemeriksa
Pilih pencatatan rutin saat fakta masih bisa diperiksa. | Disiplin adalah konsistensi menjalankan aturan. Jejak perubahan yang tepat waktu mendukung akuntabilitas. | Jika catatan ditunda, versi lama dan alasan perubahan dapat hilang. Pemeriksa juga sulit membedakan urutan yang sebenarnya.
`);

  addSet(defense, 'nilai-bela-negara', 'Lima nilai dasar bela negara', `
Peserta pelatihan belajar membaca rambu, menentukan jalur keluar, dan mempraktikkan komunikasi keadaan darurat. Bila sasaran yang dinilai adalah kesiapan awal sebelum ancaman muncul, nilai mana paling langsung?
Kemampuan awal bela negara|Cinta tanah air|Kesetiaan pada Pancasila sebagai ideologi negara|Kesadaran berbangsa dan bernegara|Rela berkorban untuk bangsa dan negara
Tandai latihan keterampilan sebelum keadaan darurat. | Pasal 7 ayat (3) UU 23/2019 mencantumkan kemampuan awal bela negara sebagai nilai dasar. Latihan meningkatkan kesiapan untuk berperan. | Kesediaan membantu belum membuktikan seseorang tahu jalur keluar. Soal menyorot kemampuan yang dibentuk lewat latihan.

Sukarelawan mengambil giliran yang mengurangi waktu liburnya untuk menjaga pos bantuan resmi setelah banjir. Ia punya keterampilan yang diperlukan, tetapi pertanyaan menekankan biaya pribadi berupa waktu. Nilai yang paling tepat?
Rela berkorban untuk bangsa dan negara|Kemampuan awal bela negara|Kesetiaan pada Pancasila sebagai ideologi negara|Cinta tanah air|Kesadaran berbangsa dan bernegara
Cari pengorbanan yang disebut secara eksplisit, yaitu waktu libur. | Rela berkorban adalah salah satu nilai dasar dalam Pasal 7 ayat (3) UU 23/2019. Bentuknya dapat berupa waktu dan tenaga. | Jika giliran itu dilakukan tanpa melepaskan waktu pribadi, keterampilannya tetap sama. Penekanan kasus justru pada kesediaan menanggung biaya pribadi.

Warga mengikuti kelas yang membahas hak, kewajiban, dan cara berpartisipasi dalam forum pembangunan. Nilai bela negara yang paling langsung ditargetkan?
Sadar berbangsa dan bernegara|Rela berkorban untuk bangsa dan negara|Cinta tanah air|Kemampuan awal bela negara|Setia pada Pancasila sebagai ideologi negara
Cocokkan hak, kewajiban, dan partisipasi dengan peran sebagai warga. | Kesadaran berbangsa dan bernegara mencakup pemahaman posisi seseorang dalam kehidupan bersama dan pelaksanaan tanggung jawab kewargaan. | Mengerti cara ikut forum mengukur pemahaman peran warga. Tidak ada biaya pribadi atau keterampilan kesiapsiagaan yang sedang dinilai.

Komunitas merawat arsip bahasa dan menjaga kawasan budaya lokal karena ingin warisan tersebut dikenal generasi berikut. Nilai bela negara paling langsung dari motif tersebut?
Cinta tanah air|Kemampuan awal bela negara|Rela berkorban untuk bangsa dan negara|Sadar berbangsa dan bernegara|Setia pada Pancasila sebagai ideologi negara
Cari motif perlindungan warisan budaya Indonesia. | Cinta tanah air bisa diwujudkan dengan memelihara kekayaan budaya dan lingkungan yang diwariskan kepada bangsa. | Kegiatan membutuhkan waktu, tetapi soal menekankan objek yang dicintai dan tujuan pelestariannya.

Pelatih menyusun kegiatan yang menilai apakah peserta memilih tindakan yang menjaga martabat manusia dan persatuan ketika menerima ajakan untuk merendahkan kelompok lain. Nilai yang paling langsung?
Setia pada Pancasila sebagai ideologi negara|Kemampuan awal bela negara|Rela berkorban untuk bangsa dan negara|Cinta tanah air|Sadar berbangsa dan bernegara
Sorot pengamalan nilai Pancasila saat mendapat tekanan. | Kesetiaan pada Pancasila sebagai ideologi negara tercermin ketika prinsip kemanusiaan dan persatuan dipakai untuk menentukan tindakan. | Tolak pilihan yang hanya menjelaskan kemampuan teknis. Yang diuji di sini adalah dasar normatif saat peserta memilih sikap.

Dua peserta membantu posko. Rani menguasai pencatatan yang akurat. Danu melepaskan jadwal pribadinya untuk menggantikan petugas yang sakit. Jika hanya aspek yang disebut masing-masing dinilai, pasangannya?
Rani kemampuan awal; Danu rela berkorban|Rani rela berkorban; Danu kemampuan awal|Rani cinta tanah air; Danu setia pada Pancasila|Rani sadar berbangsa; Danu cinta tanah air|Rani setia pada Pancasila; Danu sadar berbangsa
Pisahkan apa yang mampu dilakukan dari apa yang rela dilepaskan. | Kemampuan awal tampak pada kecakapan. Rela berkorban ditunjukkan oleh kesediaan mendahulukan kepentingan bersama atas jadwal pribadi. | Kedua peserta sama-sama membantu. Kata kerja menguasai dan melepaskan yang membedakan bukti untuk setiap nilai.

Sebuah modul mencantumkan empat nilai dasar: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, dan mampu merespons keadaan darurat. Dimensi yang belum tercantum?
Rela berkorban demi bangsa dan negara|Kepatuhan tanpa syarat kepada pimpinan|Kewajiban memilih satu pekerjaan negara|Keseragaman latar budaya|Keanggotaan pada seluruh organisasi publik
Pasangkan mampu merespons dengan kemampuan awal, lalu cek apa yang tersisa dari lima nilai. | Lima nilai dasar di Pasal 7 ayat (3) UU 23/2019 juga mencakup rela berkorban untuk bangsa dan negara. | Kemampuan menjawab pertanyaan “bisa membantu dengan apa?”. Nilai yang hilang menjawab “apa yang bersedia didahulukan?”.

Seorang instruktur mengatakan warga hanya bisa membuktikan kesetiaan kepada Pancasila lewat upacara. Contoh mana paling kuat mengoreksi pendapat itu?
Menjaga hak warga yang berbeda keyakinan|Menghafal jadwal upacara tahun berikutnya|Mengikuti upacara dengan seragam yang berbeda|Memasang ulang poster upacara|Mencatat jumlah peserta yang datang tepat waktu
Cari tindakan nyata yang memakai nilai Pancasila di luar seremoni. | Pancasila sebagai ideologi menjadi pedoman bersikap dalam hubungan sosial. Kesetiaan dapat tampak dari penghormatan terhadap kemanusiaan dan keyakinan warga. | Untuk melemahkan kata “hanya”, cukup satu praktik jelas di luar upacara. Opsi lain masih terkait acara atau atribut.

Dalam kegiatan sekolah, guru membedakan pengetahuan tentang kewajiban warga dari kesiapan memberi pertolongan saat simulasi. Pasangan indikator yang paling tepat?
Menjelaskan kewajiban warga dan berlatih prosedur bantuan|Menyanyikan lagu daerah; menyebut nama lembaga negara|Menilai cepat lambatnya barisan; menghafal rumus anggaran|Mengumpulkan sumbangan; memilih desain sertifikat|Menyetujui kebijakan umum; melihat video tanpa berlatih
Gunakan kata kerja menjelaskan untuk pemahaman kewargaan dan mempraktikkan untuk kesiapan. | Sadar berbangsa dan bernegara serta kemampuan awal adalah dua nilai yang dapat diukur dengan indikator berbeda. | Nilai kesiapan memerlukan bukti bisa bertindak. Menghafal atau menonton saja kurang langsung dibandingkan praktik.

Warga ingin menunjukkan cinta lingkungan Indonesia dalam proyek rehabilitasi pesisir. Tim sudah mendapat izin dan bimbingan ahli. Tindakan yang paling sesuai dengan tujuan itu?
Rawat vegetasi asli dan pantau hasilnya bersama warga|Membangun spot foto sebelum memetakan kebutuhan ekosistem|Bekerja di pantai hanya saat acara publikasi|Menanam jenis apa saja tanpa mempertimbangkan kecocokan setempat|Menunggu sponsor menentukan lokasi yang paling ramai
Ukur apakah tindakan membantu lokasi pulih dalam jangka panjang. | Cinta tanah air dapat diwujudkan melalui perawatan lingkungan wilayah sendiri dengan memperhatikan kebutuhan setempat. | Publikasi dapat mendukung program, tetapi indikator pemulihan berada pada kondisi vegetasi dan ekosistem.

Pada masa gangguan pasokan, warga diminta membantu distribusi air lewat jadwal resmi. Satu peserta menawarkan memotong jatah sendiri secara sukarela selama hak minimum anggota keluarganya tetap terjaga. Nilai dominan?
Rela berkorban untuk bangsa dan negara|Kesetiaan pada Pancasila sebagai ideologi negara|Kemampuan awal bela negara|Kesadaran berbangsa dan bernegara|Cinta tanah air
Fokus pada kesediaan melepas bagian yang tidak ia perlukan demi kebutuhan umum. | Rela berkorban mengutamakan keselamatan bersama melalui tindakan yang sukarela dan bertanggung jawab. | Mengerti jadwal adalah pengetahuan. Melepas sebagian jatah dengan sadar merupakan tindakan yang melampaui kepatuhan biasa.

Forum warga merancang kegiatan bela negara yang menargetkan kemampuan awal tanpa meminta warga mengambil alih tugas aparat. Pilihan yang paling sesuai?
Latihan komunikasi darurat dan evakuasi di bawah koordinasi pihak berwenang|Patroli mandiri yang menetapkan sanksi bagi orang yang dianggap mencurigakan|Ceramah seremonial yang tidak memiliki indikator praktik|Pemeringkatan warga berdasarkan asal keluarganya|Pengumpulan simbol daerah tanpa tujuan kesiapsiagaan
Cari latihan yang membentuk kemampuan dan menghormati batas peran. | Kemampuan awal dapat dilatih melalui kesiapsiagaan warga. Koordinasi mencegah peran warga berubah menjadi pengambilalihan kewenangan. | Latihan terukur memberi kesempatan memperbaiki tindakan. Patroli dengan sanksi mengubah pelatihan menjadi penindakan.
`);

  addSet(defense, 'peran-warga', 'Dasar hukum dan bentuk keikutsertaan', `
Seorang peserta menyamakan rumusan Pasal 27 ayat (3) dengan Pasal 30 ayat (1) UUD 1945. Pasangan istilah yang tepat?
27 ayat (3) pembelaan, 30 ayat (1) pertahanan dan keamanan|Pasal 27 ayat (3) alat pertahanan negara; Pasal 30 ayat (1) pembelaan negara|Pasal 27 ayat (3) kedudukan dalam hukum; Pasal 30 ayat (1) hak atas pekerjaan|Pasal 27 ayat (3) negara kepulauan; Pasal 30 ayat (1) pembagian daerah|Pasal 27 ayat (3) susunan TNI; Pasal 30 ayat (1) fungsi kepolisian
Ingat Pasal 27 ayat (3) memakai istilah pembelaan, sedangkan Pasal 30 memuat pertahanan dan keamanan. | Keduanya mengatur hak dan kewajiban warga dengan rumusan serta konteks berbeda. | Opsi tentang alat dan fungsi lembaga tidak sedang menjelaskan hak dan kewajiban warga pada kedua ayat yang ditanyakan.

Mahasiswa menyebut hak membela negara hanya dimiliki warga yang menjadi personel TNI. Apa koreksi sesuai UUD 1945?
Hak dan kewajiban pembelaan negara berlaku untuk setiap warga negara|Hak berlaku bagi anggota TNI dan Polri, kewajiban berlaku untuk pelajar|Pembelaan negara merupakan hak pemilih yang sudah pernah ikut pemilu saja|Hak pembelaan negara hanya berlaku ketika ditetapkan keadaan perang|Pembelaan negara menjadi hak tiap penduduk asing yang menetap
Perhatikan subjek dalam Pasal 27 ayat (3). | Ketentuan itu memakai subjek setiap warga negara. Profesi atau keanggotaan militer bukan syarat agar seseorang termasuk dalam subjek ketentuan. | Jika pembelaan hanya bagi prajurit, pendidikan kewarganegaraan tidak masuk akal sebagai bentuk keikutsertaan warga yang lebih luas.

Warga mengikuti pembelajaran konstitusi dan kesiapsiagaan pada program resmi sekolah. Bentuk keikutsertaan yang paling sesuai dengan kegiatan itu menurut UU 23/2019?
Pendidikan kewarganegaraan|Pengabdian sebagai prajurit TNI|Pelatihan dasar kemiliteran calon Komponen Cadangan|Pengabdian sesuai profesi|Pengerahan Komponen Cadangan melalui mobilisasi
Kenali setting utamanya, yaitu proses pendidikan yang membina kesadaran warga. | Pasal 6 ayat (2) memasukkan pendidikan kewarganegaraan sebagai bentuk bela negara. Pasal 7 mengaitkannya dengan pembinaan kesadaran. | Latihan kesiapsiagaan di sekolah tidak otomatis berstatus latihan dasar militer. Status ditentukan program dan pesertanya.

Dalam siaran radio, seseorang menyebut seluruh warga harus mengikuti pelatihan dasar kemiliteran karena salah satu bentuk bela negara menggunakan kata wajib. Penjelasan yang sesuai UU 23/2019?
Pelatihan wajib itu berlaku bagi calon Komponen Cadangan yang memenuhi persyaratan|Pelatihan wajib diberikan bagi semua warga yang mengikuti pendidikan kewarganegaraan|Pelatihan wajib diberikan kepada semua warga tanpa syarat dalam waktu yang sama|Pelatihan tersebut hanya untuk anggota Polri yang akan menjadi prajurit TNI|Pelatihan diberikan setelah setiap warga dimobilisasi lebih dahulu
Jangan berhenti pada kata wajib. Cari siapa yang dituju ketentuan itu. | Pasal 6 ayat (5) dan Pasal 13 ayat (1) menentukan lingkup calon Komponen Cadangan yang memenuhi persyaratan. | Sebuah kewajiban bisa bersyarat. Menyebut bentuk pelatihan di undang-undang tidak menjadikan seluruh warga sebagai calon yang memenuhi syarat.

Manakah pernyataan yang tepat jika soal secara khusus meminta rumusan kekuatan dalam sistem pertahanan dan keamanan rakyat semesta pada Pasal 30 ayat (2)?
TNI dan Polri sebagai kekuatan utama; rakyat sebagai kekuatan pendukung|TNI sebagai kekuatan pendukung; rakyat sebagai kekuatan utama|Polri sebagai kekuatan pendukung; rakyat menggantikan TNI dalam pertahanan|Rakyat sebagai kekuatan tunggal; TNI dan Polri mengawasi saja|TNI, Polri, dan rakyat seluruhnya disebut kekuatan utama
Perhatikan bahwa soal meminta bunyi UUD tentang sistem pertahanan sekaligus keamanan. | Pasal 30 ayat (2) menempatkan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai pendukung. | Kata semesta menjelaskan pelibatan luas. Itu tidak berarti kedudukan serta fungsi semua pihak menjadi sama.

Dua petugas menyiapkan infografik mengenai fungsi TNI dan Polri menurut Pasal 30 UUD 1945. Pasangan mana benar?
TNI menjaga kedaulatan, Polri menjaga ketertiban dan menegakkan hukum|TNI menegakkan hukum ketertiban harian; Polri bertugas sebagai penjaga kedaulatan wilayah|TNI menerbitkan putusan pidana; Polri menetapkan undang-undang keamanan|TNI mengurus pemeriksaan keuangan; Polri menetapkan kebijakan pertahanan|TNI dan Polri masing-masing menetapkan hukuman melalui putusan pengadilan
Jangkar tiga kata, TNI pertahanan, Polri keamanan, pengadilan putusan. | Pasal 30 ayat (3) menegaskan fungsi TNI sebagai alat pertahanan. Ayat (4) menyebut peran Polri dalam keamanan, pelayanan, dan penegakan hukum. | Putusan pengadilan merupakan peran yudisial. Mencampurkannya dengan tugas TNI atau Polri membuat opsi langsung gugur.

Jaringan layanan kesehatan mengalami ancaman nonmiliter yang luas. Tenaga kesehatan diterjunkan melalui koordinasi instansi sesuai bidang keahlian. Bentuk keikutsertaan yang relevan?
Pengabdian sesuai profesi|Pelatihan dasar kemiliteran|Mobilisasi semua warga sebagai tentara|Pengabdian sebagai prajurit TNI|Pendidikan kewarganegaraan formal
Perhatikan tenaga dikerahkan melalui keahlian yang sudah mereka miliki. | Pasal 15 UU 23/2019 memuat pengabdian profesi. Untuk ancaman nonmiliter, koordinasi dilakukan instansi sesuai bidang profesi. | Status tenaga kesehatan dan tujuan penanganan tidak berubah menjadi tugas militer hanya karena masalahnya berskala nasional.

Seorang warga mendaftar sebagai calon Komponen Cadangan, lalu temannya menganggap pendaftaran berarti warga itu langsung dikerahkan. Koreksi terpenting?
Pendaftaran berbeda dari pengerahan melalui mobilisasi|Pendaftaran melebur seluruh warga ke dalam Komponen Utama|Setelah mendaftar, warga langsung dapat menetapkan tugas untuk dirinya|Pengerahan langsung terjadi setiap kali warga masuk daftar calon|Sebelum mendaftar, calon sudah menjalankan mobilisasi
Pisahkan mendaftar, memenuhi syarat, dan pengerahan. | UU 23/2019 membedakan hak mendaftar sebagai calon dari kewajiban anggota yang dimobilisasi. | Formulir membuktikan minat. Pengerahan memerlukan status dan keputusan yang berwenang.

Jika yang diminta adalah lingkup Pembinaan Kesadaran Bela Negara menurut Pasal 7 UU 23/2019, kombinasi mana lengkap?
Pendidikan, masyarakat, dan pekerjaan|Pendidikan, perusahaan negara, dan partai politik|Masyarakat, kepolisian, dan penataan wilayah|Sekolah, perguruan tinggi, dan lembaga kursus|Pekerjaan, luar negeri, dan cadangan
Ingat tiga ruang pelaksanaan, belajar, bermasyarakat, bekerja. | Pasal 7 ayat (2) menetapkan pendidikan, masyarakat, dan pekerjaan sebagai lingkup pembinaan. | Sekolah dan perguruan tinggi merupakan contoh dalam satu lingkup, sehingga menyebut keduanya tidak melengkapi seluruh ruang pembinaan.

Tim menyusun modul tentang SDM bela negara. Ia ingin mencantumkan tujuan Komponen Cadangan sesuai definisi UU 23/2019. Uraian yang tepat?
Sumber daya siap mobilisasi untuk memperkuat Komponen Utama|Seluruh warga yang secara otomatis wajib bertugas harian tanpa mobilisasi|Organisasi yang menetapkan hukuman atas pelanggaran keamanan|Kelompok yang menggantikan Komponen Utama ketika tidak sepakat dengan kebijakan|Lembaga yang hanya mengatur kegiatan pendidikan formal
Bangun pasangan kata cadangan, disiapkan, dan mobilisasi. | Definisi undang-undang menempatkan Komponen Cadangan untuk memperbesar serta memperkuat kapasitas Komponen Utama melalui mobilisasi. | Cadangan berarti kemampuan tambahan yang disiapkan. Keberadaannya tidak mengalihkan tugas utama atau memberi kewenangan mengerahkan diri sendiri.

Seorang profesional menyatakan bahwa hanya profesi di instansi negara yang dapat berkontribusi dalam menghadapi ancaman nonmiliter. Apa koreksi yang tepat?
Gunakan keahlian relevan dengan koordinasi instansi di bidangnya|Semua profesi wajib mengambil tugas yang sama tanpa memperhatikan bidang keahlian|Profesional swasta hanya dapat berperan jika pindah menjadi pegawai negeri|Instansi koordinator perlu menyerahkan seluruh keputusan kepada organisasi profesi|Pengabdian sesuai profesi hanya berlaku untuk ancaman militer
Bedakan instansi yang mengoordinasikan dari status orang yang melakukan pengabdian. | Pasal 15 UU 23/2019 bertumpu pada profesi warga untuk pertahanan. Pada ancaman nonmiliter, koordinasi mengikuti tugas kementerian atau lembaga terkait. | Ahli di luar pemerintah tetap bisa punya keahlian yang dibutuhkan. Koordinasi resmi tidak menyamakan status pekerjaan semua peserta.

Dalam pelatihan, seorang peserta menulis dua kelompok: bentuk keikutsertaan dan nilai dasar bela negara. Entri mana tepat ditempatkan di kelompok bentuk keikutsertaan?
Pengabdian sesuai dengan profesi|Rela berkorban untuk bangsa dan negara|Kemampuan awal bela negara|Kesadaran berbangsa dan bernegara|Cinta tanah air
Cari bentuk yang menjelaskan bagaimana warga ikut serta. | Pasal 6 ayat (2) memuat bentuk seperti pendidikan kewarganegaraan dan pengabdian profesi. Pasal 7 ayat (3) memuat nilai yang melandasinya. | Sikap bisa mendasari berbagai tindakan. Pengabdian sesuai profesi sudah menunjuk cara mengerahkan keahlian dalam tindakan nyata.
`);

  addSet(pillars, 'pancasila-penerapan', 'Pancasila dalam keputusan sehari-hari', `
Warga sudah sepakat memberi bantuan banjir. Perdebatan tersisa apakah paket dibagi sama per rumah atau ditambah bagi keluarga yang tidak memiliki tempat tinggal sementara. Jika yang dinilai adalah hasil pembagian, sila mana dominan?
Sila kelima|Sila keempat|Sila ketiga|Sila kedua|Sila pertama
Tandai kata hasil pembagian dan perbedaan kebutuhan. | Sila kelima berkaitan dengan keadilan sosial. Besaran bantuan dapat disesuaikan dengan kondisi ketika tujuannya pemulihan yang adil. | Sila keempat dapat menjelaskan cara warga bersepakat. Pokok pertanyaannya adalah siapa mendapat apa dan mengapa.

Forum sekolah telah punya anggaran dan semua usul memenuhi standar. Ketua sementara ingin memilih sendiri karena tenggat dekat, padahal masih ada waktu mendengar perwakilan kelas. Sila mana langsung mendukung pelibatan mereka?
Sila keempat|Sila kelima|Sila ketiga|Sila kedua|Sila pertama
Fokus pada tata cara mengambil keputusan dan perwakilan. | Sila keempat menekankan permusyawaratan dan perwakilan dalam pengambilan keputusan bersama. | Semua opsi kebijakan sudah lolos standar. Hal yang belum dipenuhi adalah kesempatan perwakilan kelas menyampaikan pertimbangannya.

Sebuah panitia menjadwalkan acara komunitas sehingga peserta salah satu agama tidak bisa beribadah dan sebenarnya tersedia jam lain. Jika soal meminta sila yang paling langsung melindungi ruang beribadah, pilih?
Sila pertama|Sila kedua|Sila ketiga|Sila keempat|Sila kelima
Gunakan penanda paling spesifik, yaitu pelaksanaan ibadah. | Sila pertama mengarahkan penghormatan terhadap kehidupan beragama dan kesempatan menjalankan ibadah. | Mengubah jam juga bisa membantu kerukunan. Pertanyaan meminta kepentingan yang dilindungi secara langsung, yaitu ibadah.

Pusat layanan membuat mekanisme untuk mencegah petugas mempermalukan warga dengan gangguan bicara di depan antrean. Fokus kebijakannya ialah penghormatan atas martabat setiap orang saat dilayani. Sila paling langsung?
Sila kedua|Sila kelima|Sila ketiga|Sila pertama|Sila keempat
Cari petunjuk martabat dan perlakuan beradab. | Sila kedua menegaskan kemanusiaan yang adil dan beradab. Menghentikan penghinaan saat pelayanan melindungi martabat individu. | Bila soal utamanya pemerataan sumber daya, sila kelima lebih dekat. Di sini persoalannya cara memperlakukan seseorang.

Empat organisasi berbeda asal daerah mempertahankan identitas masing-masing, lalu membentuk satu tim untuk mewakili Indonesia. Nilai yang ditanya adalah ikatan kebangsaan yang dibangun. Sila mana dominan?
Sila ketiga|Sila kedua|Sila kelima|Sila keempat|Sila pertama
Kata kuncinya satu tim Indonesia yang menghimpun latar daerah berbeda. | Sila ketiga menekankan persatuan Indonesia. Beragam kelompok dapat menyatukan tujuan tanpa harus kehilangan identitas masing-masing. | Keputusan tim mungkin dirundingkan, tetapi hasil substantif yang ditanya adalah terbentuknya ikatan kebangsaan.

Rapat warga sudah berjalan terbuka tetapi kebijakan akhirnya memberi manfaat hampir seluruhnya kepada pemilik rumah berpenghasilan tinggi. Prinsip mana paling tepat untuk menguji rancangan hasil itu?
Keadilan sosial, dengan memeriksa sebaran manfaat dan hambatan tiap kelompok|Permusyawaratan, dengan memastikan semua peserta pernah berbicara saja|Persatuan, dengan menghapus data kelompok terlemah agar rata-rata mudah dihitung|Ketuhanan, dengan menyamakan kegiatan ibadah semua warga|Kemanusiaan, dengan menilai hanya apakah bahasa rapat sopan
Pisahkan mutu proses dari dampak hasilnya. | Sila kelima menilai bagaimana manfaat dan kesempatan didistribusikan. Proses terbuka tetap perlu menghasilkan kebijakan yang adil. | Semua orang mungkin sudah berbicara, tetapi pertemuan terbuka tidak menjawab siapa yang akhirnya menikmati manfaat.

Moderator mencegah kelompok mayoritas menutup dialog sebelum warga lain menyampaikan alasan. Keputusan belum diambil. Tindakan ini secara langsung memperbaiki penerapan sila yang mana?
Sila keempat|Sila kelima|Sila pertama|Sila ketiga|Sila kedua
Kenali bahwa yang diperbaiki ialah kesempatan mengikuti pertimbangan keputusan. | Permusyawaratan menghargai pertukaran alasan dan ruang partisipasi, termasuk suara yang jumlahnya kecil. | Tidak ada pembagian barang yang sedang dinilai. Perbaikannya terletak pada jalannya forum.

Pusat kesehatan mengubah aturan agar petugas mencari penerjemah sebelum memeriksa pasien yang tidak bisa menjelaskan keluhan dalam bahasa layanan. Alasan kebijakan adalah menjaga keselamatan dan martabat pasien saat pemeriksaan. Nilai paling langsung?
Kemanusiaan yang adil dan beradab|Ketuhanan Yang Maha Esa|Persatuan Indonesia|Keadilan sosial dalam pembagian anggaran|Keterwakilan dalam pengambilan keputusan publik
Tandai martabat dan keselamatan orang yang sedang dilayani. | Sila kedua mengarahkan pelayanan yang beradab dalam memperlakukan pasien sebagai manusia yang berhak dipahami. | Jika opsi berbicara pembagian anggaran atau proses suara, ia menjawab masalah kebijakan yang tidak diajukan dalam kasus.

Pengurus ingin mengajukan proyek pelatihan daerah terpencil. Ia menjelaskan bahwa kesempatan memperoleh keterampilan masih terpusat di kota dan targetnya ialah memperkecil kesenjangan. Sila paling relevan?
Sila kelima|Sila pertama|Sila ketiga|Sila keempat|Sila kedua
Frasa memperkecil kesenjangan menunjuk pemerataan kesempatan. | Keadilan sosial meliputi terbukanya akses terhadap sumber daya dan kesempatan pengembangan bagi warga yang selama ini sulit menjangkaunya. | Menempatkan satu pelatihan lagi di kota membuat jumlah program naik, tetapi belum tentu meratakan akses.

Ketua kelas menganggap suara terbanyak membolehkannya memaksa anak lain mengganti tata cara ibadah dalam kegiatan bersama. Pertimbangan Pancasila mana paling spesifik?
Hormati kebebasan ibadah dalam kesepakatan, sesuai sila pertama|Keputusan mayoritas selalu memenuhi sila keempat walau hak dasar terdampak|Persatuan menuntut semua siswa menjalankan tata cara yang sama|Kesamaan hasil berarti semua perbedaan keyakinan boleh diabaikan|Keadilan sosial berarti pembagian jam ibadah hanya mengikuti jumlah pemeluk
Hak ibadah tetap perlu dijaga ketika keputusan dibuat melalui suara. | Sila pertama mendukung penghormatan terhadap keyakinan dan praktik ibadah. Musyawarah tetap perlu mempertimbangkan hak para peserta. | Suara terbanyak bisa memilih jadwal bersama, tetapi itu berbeda dari memaksa orang mengganti keyakinan atau cara ibadahnya.

Pembangunan jembatan menghubungkan dua komunitas yang lama tidak berinteraksi. Soal menekankan tujuan membangun kerja sama lintas komunitas bagian dari bangsa yang sama. Alasan yang paling sesuai?
Memperkuat persatuan dengan mempertemukan warga yang berbeda latar|Membagi anggaran jembatan sama rata di semua desa tanpa memeriksa kebutuhan|Menilai kesesuaian rancangan lewat uji keselamatan teknik saja|Memberi satu komunitas hak menentukan adat komunitas lain|Mengubah forum perwakilan menjadi keputusan teknisi tunggal
Periksa tujuan yang dinyatakan, bukan sekadar jenis infrastruktur. | Sila ketiga menilai peran hubungan lintas kelompok dalam memperkuat persatuan. | Satu proyek bisa punya banyak manfaat. Ukur pilihan dari manfaat yang secara eksplisit diminta dalam soal.

Setelah rapat terbuka, peserta sepakat menambah bantuan bagi keluarga berisiko. Urutan sila yang paling langsung menggambarkan proses perundingan lalu tujuan distribusinya?
Sila keempat lalu sila kelima|Sila kelima lalu sila keempat|Sila kedua lalu sila ketiga|Sila ketiga lalu sila pertama|Sila pertama lalu sila kedua
Urutkan cara memutuskan lebih dulu, lalu bagaimana manfaat dibagikan. | Permusyawaratan mencerminkan sila keempat. Distribusi bantuan sesuai kebutuhan mencerminkan sila kelima. | Jika dua sila sama-sama masuk akal, cocokkan tiap sila dengan kata kerja terdekat dalam tahap yang ditanyakan.
`);

  addSet(pillars, 'lembaga-negara', 'UUD 1945 dan kewenangan lembaga negara', `
Suatu undang-undang diduga bertentangan dengan UUD NRI 1945 dan pemohon ingin menguji undang-undangnya. Lembaga mana berwenang?
Mahkamah Konstitusi|Mahkamah Agung|Komisi Yudisial|Dewan Perwakilan Daerah|Badan Pemeriksa Keuangan
Tentukan tingkat aturan yang diuji dan batu ujinya, UU terhadap UUD. | Pasal 24C ayat (1) memberi Mahkamah Konstitusi kewenangan menguji undang-undang terhadap UUD. | Pasangan berbeda, peraturan di bawah undang-undang terhadap undang-undang, membawa soal ke Mahkamah Agung.

Jika pengujian yang diminta adalah peraturan pemerintah terhadap undang-undang, pasangan yang tepat?
Mahkamah Agung menguji peraturan di bawah undang-undang terhadap undang-undang|Mahkamah Konstitusi menguji peraturan di bawah undang-undang terhadap undang-undang|Komisi Yudisial memutus kesesuaian peraturan dengan undang-undang|DPR mengadili permohonan pengujian yudisial peraturan pemerintah|BPK membatalkan peraturan pemerintah berdasarkan audit
Mulai dari objek peraturan pemerintah, tingkatnya berada di bawah undang-undang. | Pasal 24A ayat (1) menempatkan pengujian peraturan di bawah undang-undang terhadap undang-undang pada Mahkamah Agung. | Kata “pengujian” langsung perlu dibaca bersama objeknya. Nama Mahkamah Konstitusi tidak otomatis tepat untuk seluruh sengketa aturan.

DPR dan Presiden sudah menyetujui bersama rancangan undang-undang. Presiden tidak mengesahkannya dalam 30 hari sejak persetujuan. Menurut UUD, apa akibatnya?
Rancangan sah menjadi undang-undang dan wajib diundangkan|Rancangan otomatis gugur dan wajib diajukan ulang|DPR meminta Mahkamah Konstitusi mengesahkan sebagai hakim|MPR mengambil alih pembahasan hingga mendapat persetujuan bersama baru|Rancangan berlaku hanya jika DPD ikut menandatangani
Garisbawahi persetujuan bersama sudah terjadi dan 30 hari sudah lewat. | Pasal 20 ayat (5) mengatur rancangan menjadi undang-undang dan wajib diundangkan dalam kondisi tersebut. | Bedakan rancangan ditolak saat pembahasan dari rancangan disetujui tetapi tidak ditandatangani. Akibat hukumnya berbeda.

Dalam rapat tentang otonomi daerah, panitia bertanya lembaga mana dapat mengajukan kepada DPR dan ikut membahas rancangan undang-undang pada bidang tersebut. Jawaban tepat?
Dewan Perwakilan Daerah|Badan Pemeriksa Keuangan|Komisi Yudisial|Mahkamah Konstitusi|Komisi Pemilihan Umum
Petunjuknya lingkup otonomi daerah dan hubungan pusat dengan daerah. | Pasal 22D memberi DPD peran pengajuan dan pembahasan untuk bidang tersebut. | Pengajuan dan keterlibatan pembahasan berbeda dari persetujuan bersama pembentukan UU antara DPR dan Presiden.

Ketika terjadi sengketa kewenangan antarlembaga yang kewenangannya diberikan oleh UUD, siapa yang berwenang memutusnya?
Mahkamah Konstitusi|Mahkamah Agung|Komisi Yudisial|Dewan Perwakilan Daerah|Presiden bersama Badan Pemeriksa Keuangan
Saring frasa kewenangan yang diberikan oleh UUD. | Pasal 24C ayat (1) memuat sengketa kewenangan konstitusional antarlembaga dalam kewenangan Mahkamah Konstitusi. | Ini berbeda dari sengketa administrasi sebuah keputusan pejabat. Opsi harus menanggapi perselisihan soal batas wewenang konstitusional.

Materi pelajaran meminta lembaga yang memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri. Lembaga mana?
Badan Pemeriksa Keuangan|Dewan Perwakilan Rakyat|Kementerian Keuangan|Mahkamah Konstitusi|Majelis Permusyawaratan Rakyat
Pisahkan pemeriksa eksternal dari pembuat dan pengelola anggaran. | Pasal 23E ayat (1) menyebut BPK yang bebas dan mandiri untuk melakukan pemeriksaan tersebut. | Lembaga yang mengelola uang negara tidak otomatis menjadi pemeriksa independen atas pengelolaannya sendiri.

Siswa menulis bahwa anggota DPRD provinsi juga otomatis termasuk anggota MPR. Revisi yang sesuai UUD?
MPR terdiri atas anggota DPR dan DPD hasil pemilu|MPR terdiri atas anggota DPR dan seluruh anggota DPRD|MPR terdiri atas Presiden, DPR, dan DPD|MPR terdiri atas pimpinan DPR, DPD, dan seluruh kepala daerah|MPR terdiri atas DPR, BPK, dan Komisi Yudisial
Bedakan DPD sebagai perwakilan daerah tingkat pusat dari DPRD sebagai legislatif daerah. | Pasal 2 ayat (1) menetapkan susunan anggota MPR dari DPR dan DPD hasil pemilihan umum. | DPD dan DPRD sama-sama punya kaitan dengan daerah. Kemiripan nama tidak mengubah kedudukan konstitusionalnya.

Bahan ajar ingin memisahkan fungsi Komisi Yudisial dari Mahkamah Agung dan Mahkamah Konstitusi. Pernyataan mana paling tepat?
Komisi Yudisial mengusulkan hakim agung dan menjaga etika hakim|Komisi Yudisial memutus sengketa hasil pemilihan umum|Komisi Yudisial menguji undang-undang terhadap UUD|Komisi Yudisial mengadili perkara kasasi|Komisi Yudisial memeriksa pertanggungjawaban anggaran negara
Kenali kata mengusulkan dan etika hakim, bukan mengadili perkara. | Pasal 24B ayat (1) mengatur kewenangan Komisi Yudisial tersebut. | Kasasi melekat pada Mahkamah Agung dan pengujian UU pada Mahkamah Konstitusi. Keduanya memberi putusan, berbeda dari tugas pengusulan dan penjagaan etika.

Dalam alur pemberhentian Presiden, DPR memiliki pendapat dan perkara memasuki tahap pemeriksaan atas pendapat itu sebelum MPR mengambil keputusan. Lembaga apa yang memeriksanya?
Mahkamah Konstitusi|Mahkamah Agung|Badan Pemeriksa Keuangan|Dewan Perwakilan Daerah|Komisi Yudisial
Urutan kelembagaannya DPR, MK, lalu MPR apabila tahapnya terpenuhi. | Pasal 7B mengatur pemeriksaan pendapat DPR oleh Mahkamah Konstitusi dan proses selanjutnya ke MPR. | Lembaga pemeriksa dan pengambil keputusan akhir menjalankan tahap berbeda. Soal menanyakan pihak pada tahap di tengah.

Sebuah Perppu sudah ditetapkan Presiden. Dalam persidangan berikutnya DPR tidak menyetujuinya. Tindakan apa yang ditentukan Pasal 22 UUD?
Perppu harus dicabut|Perppu otomatis berubah menjadi perubahan UUD|Perppu tetap berlaku tanpa batas sampai Presiden berganti|Perppu perlu disahkan Komisi Yudisial|Perppu cukup dicatat ulang sebagai peraturan pemerintah biasa
Ingat pasangan penetapan oleh Presiden dan persetujuan pada sidang DPR berikutnya. | Pasal 22 ayat (3) menyatakan Perppu harus dicabut jika tidak mendapat persetujuan DPR. | Kewenangan menerbitkan dalam kegentingan tidak memberi kewenangan mempertahankannya terus tanpa persetujuan legislatif.

Siswa mengira perubahan UUD cukup diajukan seorang anggota MPR. Menurut Pasal 37 ayat (1), ambang pengajuan usul oleh anggota MPR adalah?
Sekurang-kurangnya sepertiga dari jumlah anggota MPR|Sekurang-kurangnya seperlima dari jumlah anggota MPR|Sekurang-kurangnya setengah dari jumlah anggota yang hadir|Sekurang-kurangnya dua pertiga dari jumlah anggota yang hadir|Sekurang-kurangnya lima puluh persen ditambah satu dari seluruh anggota MPR
Kenali bahwa yang ditanya pengajuan usul, bukan kuorum atau persetujuan. | Pasal 37 membedakan minimal sepertiga anggota untuk usul, dua pertiga hadir untuk sidang, dan ambang persetujuan tersendiri. | Jangan ambil angka terbesar hanya karena perubahan UUD dianggap berat. Cocokkan masing-masing angka dengan tahapnya.

Kelompok peserta menulis bahwa pemilu DPR dilakukan tiap empat tahun agar waktunya berbeda dari pemilu DPD. Koreksi yang sesuai Pasal 22E?
Pemilihan umum dilaksanakan setiap lima tahun|Pemilu DPR empat tahun, DPD lima tahun|Pemilu DPD empat tahun, DPR lima tahun|Jangka waktu berbeda sesuai putusan Komisi Yudisial|Pemilu DPR wajib dilakukan sebelum periode DPD berakhir setiap enam tahun
Ingat periodenya lima tahun. | Pasal 22E ayat (1) menetapkan pemilu setiap lima tahun. Ayat (2) memuat jabatan yang dipilih, termasuk DPR dan DPD. | Satu ayat periode berlaku umum. Perbedaan jenis lembaga tidak dengan sendirinya menciptakan periode pemilu yang berlainan.
`);

  addSet(pillars, 'hak-dan-nkri', 'Hak warga, konstitusi, dan NKRI', `
Peraturan acara mengizinkan penyampaian pendapat, tetapi panitia ingin membatasi kritik hanya karena kritik membuat mereka tidak nyaman. Pertimbangan konstitusional terbaik?
Pembatasan perlu dasar undang-undang dan tujuan yang sah|Ketidaknyamanan penyelenggara cukup sebagai dasar meniadakan semua pendapat|Hak berpendapat selalu membuat aturan tempat tidak berlaku|Setiap pembatasan cukup disetujui mayoritas peserta|Aturan apa pun boleh dibuat selama dipublikasikan sehari sebelumnya
Cari dua unsur pembatasan, dasar hukum dan tujuan yang dibenarkan. | Pasal 28E ayat (3) melindungi berpendapat, sedangkan Pasal 28J mengatur pembatasan berdasarkan undang-undang untuk tujuan sah. | Hak bukan kebebasan mengganggu hak orang lain. Namun rasa tidak nyaman belum menunjukkan dasar dan tujuan pembatasan yang memadai.

Sebuah pamflet menyebut hak tidak disiksa dapat ditiadakan karena keadaan darurat. Pasal mana paling langsung mengoreksi kalimat itu?
Pasal 28I ayat (1)|Pasal 28E ayat (3)|Pasal 28F|Pasal 30 ayat (1)|Pasal 31 ayat (1)
Cari daftar hak yang tidak dapat dikurangi dalam keadaan apa pun. | Pasal 28I ayat (1) menempatkan hak untuk tidak disiksa dalam kelompok hak yang tidak dapat dikurangi. | Pembatasan yang mungkin berlaku pada sebagian hak tidak dengan sendirinya berlaku bagi hak yang konstitusi lindungi secara khusus.

Siswa menulis bahwa “hak atas pekerjaan dan penghidupan yang layak” terdapat di pasal yang mengatur pendidikan warga. Pasangan koreksi yang tepat?
27 ayat (2) pekerjaan layak, 31 ayat (1) pendidikan|Pasal 31 ayat (1) pekerjaan; Pasal 27 ayat (2) pendidikan|Pasal 27 ayat (3) pendidikan; Pasal 31 ayat (2) pekerjaan|Pasal 30 ayat (1) pekerjaan; Pasal 28F pendidikan|Pasal 29 ayat (2) pekerjaan; Pasal 30 ayat (3) pendidikan
Pakai jangkar Pasal 27 ayat (2) untuk pekerjaan dan Pasal 31 untuk pendidikan. | Hak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan berada di Pasal 27 ayat (2). Hak warga mendapat pendidikan ada di Pasal 31 ayat (1). | Persamaan subjek warga negara tidak berarti kedua hak ditaruh dalam pasal yang sama.

Teks materi mengatakan pendidikan dasar bersifat pilihan dan pemerintah boleh membiayainya jika ingin. Koreksi konstitusional yang tepat?
Warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya|Setiap warga negara wajib mengikuti seluruh jenjang tanpa biaya pemerintah|Warga bebas memilih pendidikan dasar dan pemerintah tidak punya kewajiban|Pembiayaan pendidikan dasar adalah kewajiban warga yang sudah dewasa|Kewajiban pendidikan dasar baru berlaku sesudah warga menyelesaikan sekolah menengah
Cari dua pelaku dalam satu ayat, warga mengikuti dan pemerintah membiayai. | Pasal 31 ayat (2) menetapkan kedua kewajiban ini khusus untuk pendidikan dasar. | Jawaban yang memperluasnya menjadi seluruh jenjang mengubah cakupan. Jawaban yang membalik pembiayaan mengubah pelakunya.

Rapat desa mencari dasar konstitusional untuk menjamin kemerdekaan beribadah bagi penduduk. Pasal mana paling langsung?
Pasal 29 ayat (2)|Pasal 27 ayat (3)|Pasal 32 ayat (1)|Pasal 30 ayat (2)|Pasal 36
Jika tertulis negara menjamin tiap penduduk untuk beragama dan beribadah, ingat Pasal 29 ayat (2). | Ayat tersebut menjamin kemerdekaan penduduk memeluk agama dan beribadah menurut agama serta kepercayaannya. | Pilih pasal yang bicara jaminan beragama langsung. Pasal kebudayaan dapat mendukung keragaman tetapi topiknya berbeda.

Dalam forum konstitusi, ada usulan mengubah Indonesia menjadi negara federal melalui prosedur amandemen biasa. Pertimbangan yang menentukan?
Pasal 37 ayat (5) menyatakan bentuk NKRI tidak dapat diubah|Usul dapat berjalan asalkan diajukan oleh DPRD seluruh provinsi|Bentuk negara dapat diubah jika semua anggota DPD sepakat|Bentuk negara harus diubah lebih dulu oleh peraturan pemerintah|Bentuk negara bisa diganti melalui keputusan kepala daerah
Saring kata bentuk NKRI sebelum menghitung kuorum perubahan UUD. | Pasal 37 ayat (5) menetapkan bentuk NKRI tidak dapat diubah. | Memenuhi prosedur umum tidak menghapus batas terhadap objek yang secara khusus tidak dapat diubah.

Sebuah kota berwenang mengatur urusan daerah. Ketua forum menyebut kewenangan itu membuktikan kota telah menjadi negara bagian berdaulat. Penjelasan yang tepat?
Kota berotonomi dalam NKRI sesuai pembagian urusan yang sah|Otonomi memindahkan kedaulatan negara secara terpisah ke kota|Daerah otonom dapat menetapkan sendiri batas negara tanpa pemerintah pusat|Pemerintah pusat wajib menyerahkan seluruh urusan tanpa pengecualian|Kewenangan yang dimiliki kota mengubah bentuk NKRI secara otomatis
Bedakan kewenangan mengurus urusan daerah dari kedaulatan negara. | Pasal 1 ayat (1) menetapkan negara kesatuan. Pasal 18 mengatur daerah dan otonomi di dalamnya. | Kota dapat mengambil keputusan layanan tanpa punya kewenangan seperti negara merdeka. Kedua skala itu menjawab fungsi yang berbeda.

Pada peta kebangsaan, guru ingin menandai pasal yang menyatakan NKRI adalah negara kepulauan yang berciri Nusantara. Pasal tepat?
Pasal 25A|Pasal 18B|Pasal 22E|Pasal 28F|Pasal 33 ayat (3)
Cari Pasal 25A ketika frasanya negara kepulauan berciri Nusantara. | Pasal 25A memuat karakter kepulauan NKRI dan menyatakan batas serta haknya ditetapkan dengan undang-undang. | Penguasaan sumber daya di Pasal 33 dan susunan daerah di Pasal 18 tidak menjawab karakter wilayah kepulauan.

Daerah ingin melibatkan masyarakat hukum adat dalam pengelolaan kawasan. Rumusan mana sesuai dengan ketentuan pengakuan UUD?
Masyarakat hukum adat dan hak tradisionalnya diakui dengan syarat konstitusional|Semua praktik adat berlaku di atas konstitusi jika disetujui tokoh setempat|Hak tradisional hanya ada jika wilayahnya terpisah dari NKRI|Pengakuan harus menunggu masyarakat mengganti identitas adatnya|Tradisi lokal diakui hanya untuk upacara, di luar itu tidak memiliki ruang konstitusional
Ingat bahwa pengakuan disertai syarat, termasuk sepanjang masih hidup. | Pasal 18B ayat (2) mengaitkan pengakuan dengan perkembangan masyarakat dan prinsip NKRI serta pengaturan dalam undang-undang. | Pengakuan menjaga ruang keberagaman. Menempatkan aturan adat di atas konstitusi tidak mengikuti rumusan bersyarat tersebut.

Poster pemerintahan menyebut “atas nama rakyat” berarti pejabat boleh mengabaikan prosedur konstitusi jika kebijakannya populer. Koreksi yang sesuai Pasal 1 ayat (2)?
Kedaulatan rakyat dilaksanakan menurut UUD|Kedaulatan seluruhnya dijalankan Presiden berdasarkan jajak pendapat|Suara mayoritas mengesampingkan semua ketentuan UUD|Kedaulatan beralih ke lembaga yang mengadakan survei publik|Kedaulatan daerah selalu berdiri terpisah dari kedaulatan negara
Ingat satu kesatuan kalimat, rakyat dan pelaksanaan menurut UUD. | Pasal 1 ayat (2) menjadikan UUD kerangka pelaksanaan kedaulatan rakyat. | Popularitas membuktikan dukungan pada kebijakan. Ia tidak membuktikan kewenangan atau prosedur yang harus dipenuhi.

Bahan ajar menyebut Indonesia negara hukum, lalu memberi contoh pejabat dapat membuat pengecualian aturan hanya karena kedudukannya. Revisi contoh yang paling tepat?
Keputusan pejabat harus bertumpu pada wewenang dan aturan yang dapat diuji|Pejabat berada di luar jangkauan aturan selama punya jaminan dari atasan|Sanksi ditetapkan dari identitas orang yang melanggar, dengan mengabaikan aturan|Keputusan dibenarkan selama manfaatnya dianggap besar meski melampaui kewenangan|Aturan cuma berlaku bagi warga yang tidak bekerja untuk negara
Uji apakah jabatan tunduk pada batas hukum. | Pasal 1 ayat (3) menegaskan negara hukum. Pasal 27 ayat (1) juga memuat persamaan kedudukan warga dalam hukum dan pemerintahan. | Jika pengecualian diberikan hanya karena jabatan, aturan tidak menjadi tolok ukur yang sama bagi keputusan.

Siswa hendak memakai Pembukaan UUD untuk menyusun tujuan program kemasyarakatan. Kalimat mana paling dekat dengan salah satu tujuan negara pada alinea keempat?
Memajukan kesejahteraan umum|Menyeragamkan semua adat masyarakat|Mendahulukan satu wilayah sebagai pusat seluruh layanan|Mempertahankan kepentingan organisasi tertentu di atas kepentingan warga|Menyelesaikan semua perbedaan melalui instruksi satu lembaga
Cari rumusan tujuan negara pada akhir Pembukaan. | Alinea keempat memuat antara lain kesejahteraan umum, perlindungan bangsa, pencerdasan, dan partisipasi dalam ketertiban dunia. | Jawaban harus bisa berlaku untuk seluruh bangsa. Kepentingan wilayah atau satu organisasi tidak memenuhi cakupan itu.
`);

  addSet(pillars, 'bhinneka-simbol', 'Bhinneka Tunggal Ika dan identitas negara', `
Dua kelompok seni meminta ruang tampil di acara kota. Panitia ingin menampilkan persatuan tanpa meminta keduanya mengganti ciri khasnya. Rancangan mana paling sesuai?
Tampilkan ciri keduanya dalam satu acara dengan akses setara|Gabungkan keduanya menjadi satu gaya yang dipilih kelompok terbesar|Pindahkan satu kelompok ke acara tanpa akses panggung utama|Singkirkan seluruh unsur lokal dan gunakan acara seragam|Pilih tim secara bergantian tetapi larang mereka berinteraksi
Cari dua unsur sekaligus, perbedaan yang dijaga dan ruang bersama. | Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman. | Tampil bersama tidak mengharuskan jenis pertunjukan sama. Memilih salah satu atau menghapus ciri khas mengurangi keberagaman yang perlu diwakili.

Museum menata keterangan untuk Garuda Pancasila dan semboyannya. Pasal UUD 1945 mana secara langsung memuat keduanya?
Pasal 36A|Pasal 35|Pasal 36|Pasal 36B|Pasal 36C
Hafalkan urutan bendera, bahasa, lambang, lagu, aturan lanjutan. | Pasal 36A memuat Garuda Pancasila beserta semboyan Bhinneka Tunggal Ika. | Huruf tambahan membantu pemisahan. Setelah Pasal 36 untuk bahasa, 36A menambah lambang, 36B menambah lagu.

Papan pengumuman mencantumkan dasar konstitusional “Pasal 36” untuk lagu Indonesia Raya. Pada tahap penyuntingan, perbaikan apa yang tepat?
Ubah menjadi Pasal 36B karena Pasal 36 mengatur bahasa negara|Ubah menjadi Pasal 36A karena lagu menjadi bagian dari lambang|Ubah menjadi Pasal 35 karena lagu selalu mengiringi bendera|Pertahankan Pasal 36 karena itu satu-satunya pasal tentang identitas|Ubah menjadi Pasal 36C karena pasal ini menyebut judul lagu
Pasangkan akhiran B dengan lagu kebangsaan dalam rangkaian pasal identitas. | Pasal 36 menyebut bahasa negara. Pasal 36B menyebut Indonesia Raya. | Lagu dan bendera dapat muncul dalam upacara yang sama, tetapi UUD memberi ketentuan terpisah untuk tiap simbol.

Dalam pameran lambang, kelompok siswa memasang padi dan kapas sebagai penanda “Persatuan Indonesia”. Apa koreksi tepat?
Padi dan kapas untuk keadilan sosial, beringin untuk persatuan|Padi dan kapas menandai kemanusiaan; rantai menandai persatuan|Padi dan kapas menandai ketuhanan; bintang menandai persatuan|Padi dan kapas menandai permusyawaratan; banteng menandai persatuan|Padi dan kapas benar menandai persatuan tanpa perubahan
Hubungkan padi dan kapas dengan kebutuhan pangan dan sandang. | UU 24/2009 memetakan simbol pada perisai Garuda. Padi dan kapas untuk sila kelima, pohon beringin untuk sila ketiga. | Bayangkan beringin sebagai naungan bersama. Sementara itu, pangan dan sandang lebih dekat pada pemenuhan kebutuhan yang adil.

Jika label bertuliskan “permusyawaratan/perwakilan” dipasang di bawah mata rantai, gambar apakah yang perlu menggantikan mata rantai agar cocok dengan label?
Kepala banteng|Bintang|Pohon beringin|Padi dan kapas|Pita semboyan
Cari lambang sila keempat, kepala banteng. | Pada perisai Garuda, rantai melambangkan sila kedua dan kepala banteng melambangkan sila keempat. | Cocokkan ke sila dulu sebelum memilih gambar. Kata permusyawaratan langsung menunjuk sila keempat.

Pameran hendak menulis sumber historis ungkapan Bhinneka Tunggal Ika. Pasangan naskah dan pengarang yang tepat?
Kakawin Sutasoma karya Mpu Tantular|Kakawin Nagarakretagama karya Mpu Prapanca|Kakawin Arjunawiwaha karya Mpu Kanwa|Serat Wulangreh karya Pakubuwana IV|Kakawin Bharatayuddha karya Mpu Sedah dan Mpu Panuluh
Pakai pasangan hafalan Sutasoma dan Tantular, lalu bedakan dari Prapanca. | Ungkapan Bhinneka Tunggal Ika bersumber dari Kakawin Sutasoma yang ditulis Mpu Tantular. | Judul karya lain sama-sama penting dalam sejarah sastra. Hanya satu pasangan dalam opsi yang menjadi asal ungkapan yang ditanya.

Pusat kegiatan membuat kebijakan “semua peserta boleh masuk, tetapi hanya kelompok mayoritas yang boleh memperagakan tradisinya”. Koreksi yang paling tepat berdasarkan semboyan negara?
Beri semua kelompok peluang yang wajar untuk tampil|Pertahankan aturan karena pintu masuk sudah terbuka bagi siapa pun|Larang semua tradisi agar tidak perlu menentukan alokasi ruang|Ganti dengan kebijakan yang memberi seluruh panggung kepada kelompok terkecil saja|Gunakan syarat tradisi harus sama dengan kebiasaan panitia untuk ikut tampil
Bedakan hadir sebagai penonton dari punya kesempatan menampilkan identitas. | Persatuan dalam keberagaman menuntut penghormatan nyata terhadap perbedaan dalam ruang bersama. | Izin masuk belum menghapus ketimpangan jika hanya satu kelompok dapat tampil. Lihat kesempatan partisipasinya.

Komunitas memperbolehkan keluarga menggunakan bahasa daerah di rumah, menyediakan penerjemah di pertemuan warga, dan menerbitkan keputusan dalam bahasa Indonesia. Bagaimana menilai kebijakan itu?
Bahasa bersama menyatukan warga tanpa menghapus bahasa daerah|Kebijakan memecah warga karena satu bahasa daerah dibiarkan dipakai|Semboyan negara mengharuskan semua dokumen dibuat hanya dalam bahasa daerah|Keputusan bahasa Indonesia berarti penerjemah harus dilarang|Bahasa Indonesia tidak boleh digunakan ketika warga berasal dari beberapa daerah
Tandai fungsi masing-masing, bahasa bersama untuk keputusan, penerjemah untuk akses. | Bhinneka Tunggal Ika dapat diwujudkan dengan persatuan komunikasi dan penghormatan atas kebiasaan bahasa yang berbeda. | Jika semua keputusan juga hanya tersedia dalam satu bahasa lokal, warga dari luar sulit masuk. Penggunaan bahasa bersama menjaga akses.

Panitia mengutip Bhinneka Tunggal Ika untuk membenarkan pemungutan suara yang melarang kelompok minoritas menggunakan ruang terbuka di jam yang wajar. Respons yang sesuai dengan semboyan?
Tinjau aturan agar ada pemakaian bersama dengan batas yang relevan dan setara|Terima larangan karena semua keputusan mayoritas memperkuat persatuan|Alihkan mayoritas seluruhnya ke ruang lain untuk membalas|Batalkan seluruh kegiatan komunitas karena keragaman akan selalu memicu masalah|Ubah jadwal tanpa melibatkan kelompok yang terdampak
Uji apakah pembatasan punya alasan kegiatan yang nyata atau hanya asal kelompok. | Persatuan yang menghormati keberagaman menjaga kesempatan berpartisipasi dengan aturan yang wajar bagi semua. | Aturan kapasitas atau waktu dapat diterapkan lintas kelompok. Larangan menurut identitas tidak menyelesaikan kebutuhan pengelolaan ruang.

Penyunting buku hendak mengoreksi empat keterangan tentang identitas konstitusional. Deret yang benar menurut urutan pasalnya?
35 bendera, 36 bahasa, 36A lambang, 36B lagu|35 bahasa, 36 bendera, 36A lambang, 36B lagu|35 bendera, 36 bahasa, 36A lagu, 36B lambang|35 lambang, 36 lagu, 36A bendera, 36B bahasa|35 lagu, 36 bahasa, 36A bendera, 36B lambang
Pakai urutan bendera → bahasa → lambang → lagu. | Rangkaian Pasal 35 sampai 36B menempatkan keempat unsur pada pasal berbeda. Pasal 36C mengatur penjabaran lebih lanjut dengan UU. | Pastikan dua pasal dasar dahulu. Jika 35 dan 36 sudah tepat, tinggal periksa urutan 36A dan 36B.

Sebuah kota menampilkan pakaian adat di panggung tetapi melarang kelompok tertentu mengirim wakil untuk menyusun program. Perbaikan yang paling konsisten dengan prinsip kebinekaan?
Libatkan kelompok yang dikecualikan dalam program dan keputusan|Tambahkan foto pakaian adat mereka pada poster, tanpa peran dalam keputusan|Pertahankan larangan dan minta kelompok mengirim masukan ke media pribadi panitia|Ganti tema acara menjadi satu tradisi agar kritik berhenti|Gunakan jumlah tamu sebagai satu-satunya ukuran keterlibatan
Lihat siapa dapat memengaruhi program, bukan berapa banyak simbol ditampilkan. | Penghormatan keragaman dapat diwujudkan dalam partisipasi substantif, termasuk penyusunan keputusan yang menyangkut representasi kelompok. | Poster bisa terlihat beragam sambil sebagian warga tetap tidak punya suara. Perbaikan harus menyentuh akses untuk terlibat.

Sebuah diskusi ingin menjelaskan semboyan negara lewat satu tindakan konkret di sekolah yang siswanya beragam. Mana contoh paling tepat?
Kelompok berbeda menyelesaikan dan menyajikan proyek bersama|Para siswa harus menanggalkan seluruh tradisi sebelum proyek dimulai|Setiap kelompok bekerja terpisah dan dilarang berbagi hasil|Ketua kelas memilih satu latar budaya sebagai syarat mengikuti proyek|Siswa yang berbeda pandangan dikeluarkan supaya tim cepat sepakat
Cari kerja bersama yang menggunakan keberagaman sebagai masukan. | Bhinneka Tunggal Ika memadukan perbedaan dengan persatuan, sehingga identitas yang berbeda dapat memperkaya hasil kelompok. | Kerja terpisah menjaga perbedaan saja. Penyajian hasil bersama menambahkan unsur persatuan yang diminta.
`);

  addSet(pillars, 'pancasila-dasar', 'Perumusan dan kedudukan Pancasila', `
Pemandu museum mengatakan Hari Lahir Pancasila menandai momen pengesahan UUD 1945. Koreksi paling tepat menurut Keppres 24/2016?
Hari lahir 1 Juni, pengesahan UUD 18 Agustus 1945|Keduanya terjadi 22 Juni ketika Piagam Jakarta dirumuskan|Hari Lahir Pancasila terjadi setelah pengesahan UUD|Keduanya terjadi dalam upacara pembacaan Proklamasi 17 Agustus|Hari Lahir Pancasila jatuh pada tanggal Kongres Pemuda II
Pisahkan lahirnya gagasan dan pengesahan rumusan konstitusional. | Keppres 24/2016 menetapkan 1 Juni sebagai Hari Lahir Pancasila. Rumusan final pada 18 Agustus merupakan tahap lain dalam rangkaian tersebut. | Dua tanggal dapat sama-sama penting tanpa mengacu pada peristiwa yang sama.

Kurator hanya boleh menampilkan tiga titik dalam garis waktu proses perumusan Pancasila. Pasangan tanggal dan peristiwa yang paling tepat?
1 Juni pidato Soekarno, 22 Juni Piagam Jakarta, 18 Agustus rumusan final|1 Juni Piagam Jakarta, 22 Juni pengesahan UUD, 18 Agustus pidato Soekarno|1 Juni pengesahan UUD, 22 Juni pidato Soekarno, 18 Agustus Piagam Jakarta|1 Juni Proklamasi, 22 Juni Piagam Jakarta, 18 Agustus Sumpah Pemuda|1 Juni rumusan final, 22 Juni sidang pertama PPKI, 18 Agustus Piagam Jakarta
Gunakan urutan gagasan → naskah perantara → rumusan final. | Keppres 24/2016 menyebut pidato Soekarno 1 Juni, Piagam Jakarta 22 Juni, dan rumusan final 18 Agustus sebagai satu rangkaian proses. | Naskah final tidak mendahului naskah perantara. Urutan kerja ini membantu memeriksa kombinasi yang tanggalnya mirip.

Guru meminta sumber konstitusional untuk membaca rumusan Pancasila yang berlaku. Bagian mana paling tepat?
Alinea keempat Pembukaan UUD NRI Tahun 1945|Pasal 1 ayat (1) UUD NRI Tahun 1945|Alinea pertama Pembukaan UUD NRI Tahun 1945|Pasal 36A UUD NRI Tahun 1945|Teks Proklamasi Kemerdekaan
Cari bagian narasi yang juga memuat tujuan negara dan dasar susunan republik. | Kelima sila termuat sebagai rangkaian rumusan dalam alinea keempat Pembukaan UUD. | Pasal 36A menyebut Garuda Pancasila, sebuah lambang. Menyebut nama lambang berbeda dari memuat rumusan sila.

Dua dokumen kebijakan saling berbeda dalam detail pelaksanaan. Tim menilai apakah keduanya selaras dengan Pancasila. Fungsi Pancasila apa yang sedang digunakan?
Landasan nilai untuk menguji arah kebijakan dan peraturan|Petunjuk teknis yang memuat langkah administrasi setiap instansi|Dokumen yang menetapkan jumlah kursi di setiap lembaga|Daftar simbol upacara untuk seluruh kantor|Aturan jadwal rapat yang menggantikan semua prosedur
Bedakan landasan nilai dari petunjuk pelaksanaan. | Pancasila sebagai dasar negara menjiwai penyelenggaraan negara dan pembentukan hukum. Aturan turunan merinci tata cara teknis. | Dua kebijakan bisa berbeda prosedur sekaligus sama-sama menghormati nilai dasar. Yang diuji adalah arah dan dampaknya.

Seorang pembicara menyatakan nilai dasar Pancasila harus berubah setiap kali teknologi baru muncul. Tanggapan yang paling tepat?
Nilai dasar tetap, penerapannya dapat menyesuaikan keadaan|Setiap perkembangan teknologi otomatis mengganti rumusan lima sila|Seluruh aturan teknis harus tetap persis seperti saat Pancasila dirumuskan|Inovasi hanya boleh dilakukan jika tidak menyentuh layanan publik|Perkembangan hanya boleh dinilai berdasarkan kecepatan pelayanan
Pisahkan nilai dasar dari penerapannya pada keadaan baru. | Penerapan Pancasila bisa berkembang melalui instrumen dan praktik yang tetap berlandaskan nilai dasarnya. | Teknologi mengubah sarana pelayanan. Nilai seperti keadilan dan penghormatan martabat masih dapat menguji mutu sarana tersebut.

Pemerintah kota ingin memakai sistem antrean baru. Sistem mengurangi waktu tunggu rata-rata, tetapi warga tanpa gawai akan kehilangan akses. Bagaimana menilai kebijakan itu dari kedudukan Pancasila sebagai dasar negara?
Pertahankan sistem baru dan sediakan jalur yang setara|Nilai kebijakan hanya dari kecepatan rata-rata|Anggap nilai Pancasila terpenuhi setelah logo Garuda tampil di aplikasi|Pertahankan satu kanal dan tolak keluhan karena warga seharusnya menyesuaikan|Hapus seluruh inovasi walau jalur yang setara dapat dibuat
Periksa efek bagi warga yang tidak punya alat untuk memenuhi syarat baru. | Nilai dasar menjadi ukuran bagi kebijakan publik, termasuk keadilan akses dan penghormatan warga. | Rata-rata yang membaik bisa menyembunyikan kelompok yang sama sekali tidak terlayani. Saluran setara menjaga kemajuan tanpa mengeluarkan mereka.

Bagian modul ingin menjelaskan bahwa Pancasila dipakai sebagai pedoman perilaku warga ketika tidak ada petugas yang memeriksa. Kedudukan mana paling tepat dalam konteks itu?
Pandangan hidup bangsa|Lambang negara pada perisai|Naskah prosedur pembentukan undang-undang|Daftar kewenangan lembaga negara|Ketentuan waktu penyelenggaraan pemilihan umum
Kata kunci konteksnya pedoman menjalani kehidupan sehari-hari. | Sebagai pandangan hidup, nilai Pancasila memberi arah bagi perilaku dan pemecahan persoalan bersama. | Tidak diperlukan prosedur yudisial untuk mempraktikkan nilai keadilan atau kemanusiaan dalam hubungan sehari-hari.

Poster sejarah mencampur istilah Piagam Jakarta dan rumusan final Pembukaan UUD. Penjelasan yang paling tepat?
Piagam Jakarta adalah tahap perumusan sebelum rumusan final UUD|Kedua naskah sama persis sehingga tanggalnya dapat dipertukarkan|Piagam Jakarta baru dirancang untuk mengganti Pembukaan setelah 1949|Pembukaan UUD memuat simbol sila tanpa rumusan teks|Perumusan di Panitia Sembilan menghapus kebutuhan pengesahan oleh PPKI
Pisahkan dokumen perantara dari naskah konstitusi yang akhirnya disahkan. | Keppres 24/2016 menempatkan Piagam Jakarta dan rumusan final sebagai tahapan berbeda dalam satu proses. | Dokumen terdahulu dapat membantu memahami asal-usul tanpa menjadi teks yang dikutip sebagai rumusan final.

Penyusun kebijakan menyebut “demi persatuan” agar kelompok warga berhenti menggunakan mekanisme pengaduan yang sah. Bagaimana menilai argumennya dengan pendekatan Pancasila?
Jaga persatuan sekaligus hak warga untuk mengadu|Terapkan persatuan saja walau hak kelompok terdampak diabaikan|Hapus mekanisme pengaduan ketika keluhan berulang lebih dari sekali|Ganti pengaduan dengan pengumuman keputusan sepihak tanpa evaluasi|Tetapkan kelompok yang paling banyak mengadu sebagai pihak yang salah
Uji apakah satu sila dipakai untuk mengesampingkan nilai sila lain. | Pancasila merupakan kesatuan nilai. Persatuan dapat diperkuat bersama kemanusiaan dan ruang untuk menyelesaikan persoalan secara beradab. | Keluhan yang diproses bisa memperbaiki layanan dan memulihkan kepercayaan. Menutup mekanisme tidak menyelesaikan sebab keluhan.

Tim debat ingin memberi contoh Pancasila sebagai ideologi negara, yaitu arah umum bagi kehidupan bernegara. Opsi mana sesuai?
Menguji arah kebijakan berdasarkan nilai lima sila|Menyusun jadwal pemungutan suara internal tanpa menilai tujuannya|Mengganti istilah teknis kebijakan pada poster tanpa mengubah substansi|Mengendalikan seluruh kebiasaan keluarga melalui satu instruksi|Menghafal lambang sebagai satu-satunya bentuk penerapan
Cari pilihan yang menggunakan sila sebagai arah kebijakan. | Sebagai ideologi negara, Pancasila memberi orientasi nilai bersama bagi keputusan pemerintah dan masyarakat. | Menghafal simbol membantu pengenalan. Menggunakan nilainya sebagai ukuran keputusan menunjukkan penerapan sebagai ideologi.

Bahan ajar menempatkan “pidato awal Juni” dan “pengesahan konstitusi” sebagai hasil dari lembaga yang sama. Pembagian peran yang tepat?
Pidato di BPUPKI, pengesahan rumusan final melalui PPKI|Kedua tahap merupakan hasil satu sidang PPKI|Kedua tahap merupakan hasil satu sidang BPUPKI|Pidato awal Juni berlangsung dalam Kongres Pemuda, lalu rumusan final disahkan DPR|Piagam Jakarta disahkan dalam KMB dan langsung menjadi UUD
Pasangkan awal pembahasan dengan BPUPKI dan pengesahan dengan PPKI. | Gagasan 1 Juni disampaikan di BPUPKI. PPKI kemudian mengesahkan UUD 1945 dengan rumusan final pada alinea keempat Pembukaan. | Lembaga persiapan yang berdiskusi tentang dasar negara dapat berbeda dari lembaga yang mengesahkan naskah setelah Proklamasi.

Saat mengecek arsip, siswa menyebut perubahan rumusan sebagai tanda proses lahirnya Pancasila gagal. Penilaian sejarah yang lebih tepat?
Beberapa tahap perumusan menghasilkan kesepakatan final|Rumusan baru membatalkan seluruh arti pembahasan sebelumnya|Semua tahap sebenarnya terjadi pada hari yang sama|Perubahan rumusan berarti dasar negara tidak pernah disepakati|Pembukaan UUD memakai rumusan dari sidang pertama tanpa proses berikutnya
Lihat perubahan sebagai hasil pembahasan hingga mencapai rumusan final. | Keppres 24/2016 mengakui rangkaian 1 Juni, 22 Juni, dan 18 Agustus sebagai satu kesatuan proses. | Draf yang berubah dapat menunjukkan proses pencarian kesepakatan. Ukur hasilnya dari adanya rumusan final yang disahkan.
`);

  addSet(language, 'ejaan', 'EYD V, kata depan, dan tanda baca', `
Petugas menyunting pengumuman tentang dokumen dan lokasi pengarsipannya. Kalimat mana menulis kata depan serta imbuhan dengan tepat?
Berita acara disimpan di lemari yang diperiksa kemarin.|Berita acara di simpan di lemari yang diperiksa kemarin.|Berita acara disimpan dilemari yang diperiksa kemarin.|Berita acara disimpan di lemari yang di periksa kemarin.|Berita acara di simpan dilemari yang diperiksa kemarin.
Tes tempat “di mana?” pada lemari dan tindakan “sedang apa?” pada disimpan serta diperiksa. | EYD V menulis kata depan di terpisah dari kata sesudahnya. Awalan di- pada verba pasif ditulis serangkai. | Jika penanda di menunjukkan tempat, pisahkan. Jika dapat dipasangkan dengan bentuk aktif menyimpan atau memeriksa, gabungkan.

Sebuah papan petunjuk mengarahkan peserta menuju lantai dua, lalu masuk dari sisi luar gedung. Kalimat yang tepat?
Peserta menuju ke lantai dua melalui pintu di luar gedung.|Peserta menuju kelantai dua melalui pintu di luar gedung.|Peserta menuju ke lantai dua melalui pintu diluar gedung.|Peserta menuju kelantai dua melalui pintu diluar gedung.|Peserta menuju ke-lantai dua melalui pintu di luar gedung.
Uji “ke mana?” dan “di mana?” untuk dua frasa tujuan atau tempat. | Kata depan ke dan di yang mendahului keterangan tempat ditulis terpisah menurut EYD V. | Lantai dan luar memberi lokasi, bukan pangkal verba berimbuhan. Kedua bentuk harus dipisah dari kata penunjuknya.

Panitia ingin menulis bahwa satu petugas tetap bekerja meskipun syarat berubah, dan tidak seorang peserta pun dirugikan. Penulisan yang tepat?
Meskipun syarat berubah, seorang peserta pun tidak dirugikan.|Meski pun syarat berubah, seorang peserta pun tidak dirugikan.|Meskipun syarat berubah, seorang pesertapun tidak dirugikan.|Meski pun syarat berubah, seorang pesertapun tidak dirugikan.|Meskipun syarat berubah, seorang peserta-pun tidak dirugikan.
Bedakan meskipun sebagai penghubung dari pun yang mengikuti peserta. | EYD V menulis pun terpisah sebagai partikel. Pun yang merupakan bagian penghubung seperti meskipun ditulis serangkai. | Meskipun membuka hubungan antarklausa. Peserta sudah merupakan kata utuh sebelum ditambahkan pun yang bermakna penegasan.

Tanda koma mana yang tepat bila anak kalimat syarat mendahului induk kalimat?
Jika mesin antrean pulih, petugas akan memanggil peserta berikutnya.|Jika mesin, antrean pulih petugas akan memanggil peserta berikutnya.|Jika mesin antrean pulih petugas, akan memanggil peserta berikutnya.|Jika, mesin antrean pulih petugas akan memanggil peserta berikutnya.|Jika mesin antrean, pulih petugas akan memanggil peserta berikutnya.
Tentukan batas setelah isi syarat selesai, yaitu setelah pulih. | EYD V memakai koma untuk memisahkan anak kalimat yang mendahului induk kalimat. | Bagian petugas akan memanggil peserta dapat berdiri sendiri. Koma membatasi bagian itu dari kondisi “jika mesin antrean pulih”.

Redaktur menulis nama jabatan generik di tengah surat, lalu menyapa wali kota secara langsung. Pasangan yang tepat?
Rapat dipimpin seorang wali kota. Selamat datang, Wali Kota.|Rapat dipimpin seorang Wali Kota. Selamat datang, wali kota.|Rapat dipimpin seorang Wali Kota. Selamat datang, Wali Kota.|Rapat dipimpin seorang wali kota. Selamat datang, wali kota.|Rapat dipimpin seorang walikota. Selamat datang, Walikota.
Bedakan jabatan yang umum dari jabatan yang berfungsi sebagai sapaan. | EYD V menggunakan huruf kapital pada gelar atau jabatan yang dipakai sebagai sapaan. Jabatan yang tidak merujuk nama atau dipakai sebagai sapaan lazimnya huruf kecil. | Kata seorang menunjukkan kelas profesi. Pada kalimat berikutnya, sapaan menunjuk penerima ucapan secara langsung.

Kalimat pengadaan memakai bentuk terikat antar dan non. Mana penulisan keduanya yang tepat?
Kerja sama antardesa juga melibatkan organisasi nonpemerintah.|Kerja sama antar desa juga melibatkan organisasi nonpemerintah.|Kerjasama antardesa juga melibatkan organisasi non pemerintah.|Kerja sama antar-desa juga melibatkan organisasi non-pemerintah.|Kerjasama antardesa juga melibatkan organisasi nonpemerintah.
Pasangkan kerja sama yang ditulis terpisah dengan antardesa dan nonpemerintah yang serangkai. | Bentuk terikat dengan kata umum ditulis serangkai menurut EYD V. Kerja sama merupakan gabungan kata yang ditulis terpisah pada bentuk dasar. | Antar dan non menempel untuk membentuk makna baru. Kata kerja dan sama pada gabungan itu masih dapat dikenali sebagai dua unsur.

Sunting notulen berikut untuk kata ganti terikat yang menyatakan milik dan pelaku. Pilihan tepat?
Catatanmu sudah kusalin ke daftar milikku.|Catatan mu sudah kusalin ke daftar milikku.|Catatanmu sudah ku salin ke daftar milikku.|Catatanmu sudah kusalin ke daftar milik ku.|Catatan-mu sudah ku-salin ke daftar milik-ku.
Ingat -mu dan -ku menempel ke kiri, sedangkan ku- menempel ke kanan. | EYD V menulis ku- serangkai dengan kata sesudahnya dan -mu serta -ku serangkai dengan kata sebelumnya. | Jika mu atau ku pada konteks ini dipisah, bentuk terikat dibuat seolah-olah kata mandiri. Ketiga posisi harus benar.

Rekap angka perlu menulis nilai dua belas ribu lima ratus rupiah dan persentase dua koma lima. Pilihan sesuai kaidah Indonesia?
Rp12.500 dan 2,5%|Rp 12.500 dan 2.5%|Rp12,500 dan 2,5%|Rp.12.500 dan 2.5%|Rp 12,500 dan 2,5%
Ingat titik untuk pemisah ribuan, koma untuk desimal, dan Rp menempel pada angka. | Kaidah penulisan angka dan lambang bilangan memakai pola Indonesia, misalnya Rp12.500 dan 2,5%. | Jika 12,500 dibaca menurut tanda desimal Indonesia, maknanya tidak sama dengan dua belas ribu lima ratus.

Dalam kutipan langsung, redaktur ingin menuliskan ucapan petugas yang berakhir sebagai pertanyaan. Bentuk tepat?
Petugas bertanya, “Apakah berkasnya sudah lengkap?”|Petugas bertanya “Apakah berkasnya sudah lengkap”?|Petugas bertanya, “Apakah berkasnya sudah lengkap”?|Petugas bertanya, “apakah berkasnya sudah lengkap?”|Petugas bertanya: apakah berkasnya sudah lengkap?
Tahan tanda tanya di dalam tanda petik, karena yang bertanya adalah petugas dalam kutipan. | Kutipan langsung diawali huruf kapital. Koma memisahkan pengantar, lalu tanda tanya mengakhiri ujaran di dalam tanda petik. | Pertanyaan hanya berada dalam ucapan petugas. Menaruh tanda tanya di luar membuat bentuk tulisannya tidak menandai letak kalimat tanya dengan benar.

Manakah penulisan yang benar untuk menunjukkan daftar sesudah sebuah pernyataan lengkap?
Peserta membawa tiga dokumen: surat tugas, kartu identitas, dan bukti pendaftaran.|Peserta membawa: surat tugas, kartu identitas, dan bukti pendaftaran.|Dokumen yang dibawa adalah: surat tugas, kartu identitas, dan bukti pendaftaran.|Tiga dokumen: dibawa peserta, yaitu surat tugas, kartu identitas, dan bukti pendaftaran.|Peserta membawa tiga: dokumen surat tugas, kartu identitas, dan bukti pendaftaran.
Baca bagian sebelum tanda titik dua. Bentuk yang benar sudah dapat berdiri sendiri. | EYD V menempatkan titik dua setelah pernyataan lengkap yang diikuti perincian. Jika daftar bagian langsung dari predikat, titik dua tidak diperlukan. | “Peserta membawa” masih menunggu objek. “Peserta membawa tiga dokumen” sudah lengkap, dan daftar hanya merinci dokumennya.

Hasil pemeriksaan memakai kata ulang dan gabungan kata. Kalimat mana yang ejaannya tepat?
Anak-anak itu bekerja sama membuat peta jalur keluar.|Anak anak itu bekerja sama membuat peta jalur keluar.|Anak-anak itu bekerjasama membuat peta jalur keluar.|Anak-anak itu bekerja-sama membuat peta jalur keluar.|Anak anak itu bekerja-sama membuat peta jalur keluar.
Kata ulang memakai tanda hubung, sementara bentuk bekerja sama tetap terpisah. | EYD V memakai tanda hubung untuk menyambung unsur bentuk ulang. Gabungan kata dengan imbuhan di awal saja pada kasus ini tetap ditulis terpisah. | Jangan samakan bentuk ulang dengan gabungan kata. Fungsi berbeda itu menentukan apakah tanda hubung diperlukan.

Manakah pilihan yang menempatkan koma dengan tepat setelah penghubung antarkalimat?
Data awal telah dikumpulkan. Namun, pemeriksaan lapangan belum selesai.|Data awal telah dikumpulkan. Namun pemeriksaan, lapangan belum selesai.|Data awal, telah dikumpulkan. Namun pemeriksaan lapangan belum selesai.|Data awal telah dikumpulkan. Namun pemeriksaan lapangan, belum selesai.|Data awal telah dikumpulkan Namun, pemeriksaan lapangan belum selesai.
Letakkan koma tepat setelah Namun saat kata itu menghubungkan dua kalimat. | Kata penghubung antarkalimat di awal kalimat diikuti koma. Koma tidak memisahkan subjek dari predikat tanpa alasan lain. | Dengan menghilangkan Namun, kalimat “pemeriksaan lapangan belum selesai” masih utuh. Koma menandai batas penghubung dan isinya.
`);

  addSet(language, 'kalimat-efektif', 'Kalimat efektif, logika, dan makna', `
Catatan rapat ingin menyebut pihak yang mengirim dokumen beserta waktunya secara tegas. Kalimat paling efektif?
Tim verifikasi mengirim berita acara kepada peserta pada Senin.|Kepada peserta, pada Senin dikirimkan oleh tim verifikasi yang membuat berita acara.|Pada Senin tim verifikasi yang mengirimkan berita acara kepada peserta itu.|Pengiriman kepada peserta pada Senin oleh tim verifikasi, yaitu berita acara.|Berita acara kepada peserta pada Senin, sedangkan oleh tim verifikasi.
Cari urutan inti pelaku, tindakan, objek, penerima, waktu. | Kalimat efektif memiliki subjek dan predikat yang jelas serta hubungan makna yang lengkap. | Hilangkan keterangan waktu dan penerima untuk mengetes inti “Tim verifikasi mengirim berita acara”. Opsi lain kehilangan inti yang jelas.

Laporan menargetkan deret kegiatan dalam bentuk kerja yang sejajar. Kalimat yang memenuhi?
Petugas mendata peserta, memeriksa berkas, dan menyimpan salinan.|Petugas mendata peserta, pemeriksaan berkas, dan salinan disimpan.|Petugas mendata peserta, berkas diperiksa, dan penyimpanan salinan.|Petugas pendataan peserta, memeriksa berkas, serta penyimpanan salinan.|Petugas melakukan pendataan, memeriksa berkas, dan tersimpannya salinan.
Uji kata pertama di tiap anggota deret, mendata, memeriksa, menyimpan. | Kesejajaran menggunakan bentuk gramatikal yang sama untuk fungsi yang sama. Tiga predikat aktif cocok untuk satu subjek. | Jika daftar dibacakan satu per satu dengan “Petugas” di depannya, opsi yang benar tetap membentuk tiga kalimat wajar.

Pusat layanan ingin memperbaiki kalimat “Para pemohon-pemohon diwajibkan untuk mengunggah dokumen sebelum batas waktu berakhir.” Bentuk hemat yang tidak mengubah arti?
Pemohon wajib mengunggah dokumen sebelum batas waktu berakhir.|Pemohon sebaiknya mengunggah dokumen setelah batas waktu berakhir.|Para pemohon wajib mengunggah dokumen kapan saja.|Pemohon diwajibkan untuk melakukan pengunggahan-pengunggahan dokumen.|Setiap dokumen wajib bersiap diunggah sesudah masa berlaku berakhir.
Buang penanda jamak ganda dan pertahankan wajib serta sebelum. | Kalimat efektif hemat tanpa membuang isi. “Pemohon wajib mengunggah” menyampaikan kewajiban secara langsung. | Tes apakah arti berubah dengan penghapusan kata. Mengganti wajib dengan sebaiknya atau sebelum dengan setelah menggeser isi.

Kalimat “Kepada peserta yang terlambat akan dipindahkan jadwalnya” hendak diperjelas. Sesuai catatan, petugaslah yang melakukan penjadwalan ulang. Perbaikan terbaik?
Petugas akan menjadwalkan ulang peserta yang terlambat.|Kepada peserta yang terlambat menjadi penjadwalan ulang.|Untuk petugas yang terlambat akan dipindah peserta jadwalnya.|Peserta dengan jadwal yang petugas terlambat memindahkan.|Akan kepada peserta terlambat, petugas dan jadwal diulang.
Tentukan siapa melakukan apa kepada siapa. | Kalimat aktif memuat subjek petugas dan predikat menjadwalkan ulang. Subjek tidak perlu didahului kata depan. | Frasa yang diawali “kepada” menunjukkan sasaran. Menaruhnya di depan tidak menyediakan pelaku bagi konstruksi awal.

Badan layanan mencatat “Melalui petugas loket mengesahkan data pemohon.” Menurut notulen, petugas loket adalah pelaku. Bentuk yang paling jelas?
Petugas loket mengesahkan data pemohon.|Melalui petugas loket yang mengesahkan data pemohon.|Bagi petugas loket mengesahkan data pemohon.|Dengan petugas loket melakukan pengesahan data.|Dalam data pemohon, melalui petugas loket.
Hapus kata depan yang membuat petugas menjadi keterangan. | Subjek dan predikat harus terhubung jelas. “Petugas loket” berfungsi sebagai subjek dan “mengesahkan” predikat. | Uji dengan pertanyaan “siapa yang mengesahkan?”. Petugas perlu berdiri sebagai pelaku, bukan sekadar saluran.

Notulen mencatat dua kejadian. Jaringan putus. Pelayanan daring berhenti sementara sebagai akibatnya. Penggabungan kalimat yang tepat?
Pelayanan daring berhenti sementara karena jaringan putus.|Jaringan putus karena pelayanan daring berhenti sementara.|Jaringan putus meskipun pelayanan daring dipulihkan.|Pelayanan daring tetap berjalan sehingga jaringan putus.|Pelayanan daring berhenti sementara, padahal jaringan sudah pulih.
Pasangkan setelah karena dengan penyebab, bukan akibat. | Konjungsi karena menjelaskan sebab. Peristiwa yang dijelaskan adalah berhentinya pelayanan. | Bayangkan garis waktu. Putus jaringan terjadi lebih dulu dan memicu terhentinya layanan, sehingga pilihan dengan sebab terbalik gugur.

Tim ingin menulis rekomendasi yang mencegah dua tafsir “petugas melihat pelapor dengan kamera”. Catatan menyebut petugas memakai kamera pengawas. Perbaikan terbaik?
Petugas memakai kamera pengawas untuk mengamati pelapor.|Petugas mengamati pelapor dengan kameranya.|Petugas melihat pelapor yang membawa kamera pengawas.|Petugas dengan pelapor melihat kamera pengawas.|Kamera pengawas berada bersama pelapor yang diamati petugas.
Buat pengguna alat menjadi subjek dari kata memakai. | Kalimat efektif menghindari ambiguitas penempatan keterangan alat. Bentuk aktif menunjuk petugas sebagai pengguna. | Pada kalimat asal, “dengan kamera” dapat menerangkan petugas atau pelapor. Menuliskan tindakan memakai menutup celah itu.

Ketua rapat hendak mengundang dua tindakan yang sama penting, mengisi daftar hadir dan menyerahkan kartu. Mana kalimat instruksi paling efektif?
Silakan isi daftar hadir dan serahkan kartu kepada petugas.|Silakan pengisian daftar hadir dan kartu diserahkan kepada petugas.|Isi daftar hadir atau menyerahkan kartu kepada petugas.|Mohon untuk isi daftar hadir dengan kartu yang diserahkan.|Daftar hadir diisi, serta bahwa kartu diberikan kepada petugas.
Dua tindakan wajib serangkai memakai dan serta bentuk perintah yang sejajar. | Isi dan serahkan adalah predikat perintah yang jelas. Penghubung dan mempertahankan instruksi bahwa kedua pekerjaan harus dilakukan. | Atau akan membuat penerima mengira cukup melakukan salah satu. Bentuk nomina pengisian juga mengurangi kesejajaran.

Dalam kalimat “Tim memverifikasi laporan dengan mencocokkannya dengan register”, makna memverifikasi paling tepat?
Menguji kebenaran dengan bukti pembanding|Mengumumkan isi laporan kepada semua orang|Menyusun laporan baru tanpa dokumen lama|Menyembunyikan laporan dari pemeriksa|Mengganti register agar cocok dengan laporan
Gunakan petunjuk mencocokkan laporan dengan register. | Makna kata dalam konteks ditentukan oleh tindakan di sekitarnya. Mencocokkan data adalah cara memeriksa atau memastikan kebenaran. | Pengumuman atau penggantian data tidak memerlukan pengujian kecocokan. Itu membuat keduanya tidak cocok sebagai arti dalam kalimat.

Dalam catatan program tertulis “Klinik kekurangan penerjemah. Kendala tersebut diatasi dengan menambah jadwal petugas bahasa.” Frasa “kendala tersebut” merujuk kepada?
Kekurangan penerjemah di klinik|Penambahan jadwal petugas bahasa|Petugas bahasa yang sudah ada|Penerbitan catatan program|Seluruh lalu lintas pasien klinik
Lihat persoalan yang muncul tepat sebelum rujukan. | Kata tersebut memberi rujukan pada informasi yang sudah disebut. Relasi masalah dan solusi menunjukkan kekurangan penerjemah sebagai rujukan. | Penambahan jadwal muncul sesudah frasa dan berfungsi sebagai solusi, sehingga tidak mungkin menjadi kendala yang tadi hendak diatasi.

Perintah aslinya berbunyi “Kirimkan salinan, kecuali berkasnya sudah diunggah lewat portal.” Ubah menjadi perintah yang mempertahankan syarat.
Salinan harus dikirim jika berkas belum diunggah melalui portal.|Salinan harus dikirim meskipun berkas sudah diunggah melalui portal.|Salinan dikirim hanya setelah berkas diunggah melalui portal.|Salinan boleh diabaikan jika berkas belum pernah diunggah.|Setiap berkas yang diunggah wajib diikuti pengiriman salinan.
Terjemahkan pengecualian menjadi kondisi terbalik untuk kewajiban. | Kecuali membatasi kewajiban semula. Jika pengecualiannya “sudah diunggah”, kewajiban tersisa pada kasus “belum diunggah”. | Tes dua orang, yang sudah unggah dan yang belum. Hanya peserta kedua yang masih harus mengirim salinan.

Evaluasi memakai kalimat “Layanan membaik, tetapi keluhan tentang akses belum hilang.” Tujuan penulis menangkap dua temuan sekaligus. Parafrasa terbaik?
Ada perbaikan layanan, sementara persoalan akses masih dilaporkan.|Perbaikan layanan menghapus seluruh keluhan akses.|Keluhan akses muncul karena layanan tidak mengalami perbaikan sama sekali.|Layanan membaik sehingga jumlah keluhan pasti bertambah.|Tidak terdapat persoalan akses setelah seluruh layanan diperbaiki.
Pilih opsi yang mempertahankan perbaikan dan batasannya. | Tetapi menandai pertentangan dua fakta yang dapat terjadi bersamaan. Parafrasa harus mencakup keduanya. | Jika pilihan menambahkan sebab atau mengubah masih menjadi tidak ada sama sekali, pilihan itu membawa makna baru.
`);

  addSet(language, 'bacaan', 'Pemahaman bacaan dan simpulan berbukti', `
Baca laporan ini. “Setelah loket malam dibuka, kunjungan sore menurun 18 persen. Total kunjungan bulanan tetap hampir sama. Sebagian pengunjung mengatakan jam malam lebih mudah dijangkau.” Simpulan yang paling kuat?
Kunjungan sore turun, sementara total bulanan hampir tetap|Loket malam meningkatkan total kunjungan tepat 18 persen|Seluruh warga kini memilih datang malam|Penurunan kunjungan sore terjadi karena kantor menghapus jam sore|Loket malam telah memperbaiki semua aspek layanan
Simpan tiga fakta dan jangan pindahkan angka 18 persen ke total. | Simpulan yang setia pada bacaan mempertahankan ukuran yang dibandingkan dan membatasi klaim pada data. | Cek setiap klaim tambahan. Teks tidak mengatakan semua warga pindah jam, loket sore dihapus, atau kualitas umum berubah.

“Perpustakaan keliling menjangkau empat desa. Di dua desa tanpa jaringan internet, daftar peminjaman masih dicatat manual. Pengelola ingin membuat data seluruh desa lebih mudah disatukan, tetapi belum memutuskan metode pencatatan baru.” Apa gagasan utamanya?
Penyatuan data terkendala perbedaan cara pencatatan|Semua desa sudah melaksanakan peminjaman secara digital|Kendaraan keliling hanya melayani dua desa tanpa internet|Metode baru selesai dipilih dan sedang dijalankan|Daftar manual membuktikan program perpustakaan gagal
Ambil masalah yang menghubungkan jangkauan, cara pencatatan, dan rencana pengelola. | Gagasan utama merangkum pokok permasalahan seluruh paragraf, bukan sekadar mengulang satu detail. | Jika kalimat tentang internet hilang, masalah penyatuan data tetap menjadi inti. Opsi benar menjelaskan hubungan detail itu.

“Dari 50 formulir yang masuk, 36 lengkap saat pertama diperiksa. Setelah petugas memberi petunjuk tambahan, 10 pemohon melengkapi berkasnya. Empat pemohon belum merespons.” Kesimpulan yang tepat?
Setelah tindak lanjut, 46 formulir lengkap dan 4 belum lengkap|Ada 36 formulir lengkap setelah pemeriksaan akhir|Seluruh formulir yang awalnya tidak lengkap kemudian diperbaiki|Sebanyak 10 formulir tidak perlu ditindaklanjuti|Semua pemohon yang belum merespons terbukti tidak memenuhi syarat
Jumlahkan stok lengkap awal dengan tambahan, yaitu 36 + 10. | Simpulan harus mempertahankan pembedaan status kelengkapan dan status respons. Data menghasilkan 46 formulir lengkap. | Tidak ada respons belum membuktikan pemohon tidak memenuhi syarat. Itu hanya menunjukkan belum ada perbaikan tercatat.

“Fasilitas baru menurunkan waktu tunggu dari enam ke empat menit pada uji coba pagi. Pada malam hari, pengukuran belum dilakukan.” Klaim mana melampaui bukti?
Waktu tunggu berkurang di setiap sif|Uji coba pagi melaporkan waktu tunggu empat menit|Masih perlu pengukuran untuk menilai sif malam|Penurunan yang dilaporkan pada pagi hari adalah dua menit|Data yang tersedia dibatasi pada uji coba pagi
Cari kata setiap sif, lalu cek cakupan pengukuran. | Generalisasi memerlukan bukti di luar sampel pagi. Teks secara eksplisit belum memiliki data sif malam. | Satu malam dengan hasil berbeda cukup untuk membuat klaim setiap sif tidak benar. Teks belum menutup kemungkinan itu.

“Sekolah menambah koleksi digital. Jumlah peminjaman digital naik, sedangkan peminjaman cetak tetap stabil. Pengelola berencana mempertahankan kedua format.” Ringkasan paling tepat?
Pinjaman digital naik, cetak stabil, dan keduanya dipertahankan|Sekolah ingin menghapus koleksi cetak karena murid beralih total|Minat pada cetak naik lebih besar dari minat digital|Peminjaman digital tetap rendah setelah koleksi ditambah|Sekolah sudah mengganti seluruh buku cetak dengan dokumen elektronik
Pegang perubahan digital, kestabilan cetak, dan rencana dua format. | Ringkasan menyimpan hubungan antarbagian tanpa mengubah rencana menjadi tindakan yang sudah selesai. | Kenaikan pada satu format tidak membuktikan penurunan format lain. Data bahkan menyebut cetak stabil.

“Tim mengubah jalur sepeda di satu ruas. Kecelakaan tercatat lebih sedikit dibandingkan bulan sebelumnya. Selama periode yang sama, jumlah pengguna juga lebih rendah karena pembatasan kegiatan.” Penilaian paling teliti?
Kecelakaan turun, pengaruh tiap perubahan belum teruji|Desain baru pasti menjadi satu-satunya penyebab penurunan|Pembatasan kegiatan terbukti menyebabkan semua perbaikan|Penurunan pengguna membuktikan jalur baru lebih berbahaya|Kedua perubahan tidak bisa dicatat karena terjadi bersamaan
Tandai dua perubahan yang terjadi bersamaan. | Perbandingan sebelum dan sesudah belum cukup menetapkan satu sebab jika ada faktor lain yang berubah. | Bahkan tanpa rancangan baru, jumlah kecelakaan bisa turun ketika pengguna berkurang. Teks belum menilai kontribusi masing-masing.

“Sebagian ikan tambak gagal dipanen setelah saluran irigasi tersumbat. Tim mencurigai sampah dari hulu, tetapi sampel belum diperiksa. Warga diminta melaporkan waktu mereka melihat hambatan aliran.” Kalimat berita yang paling bertanggung jawab?
Sebagian panen gagal, penyebab sumbatan masih diperiksa|Sampah dari hulu dipastikan menyebabkan seluruh panen gagal|Laporan warga sudah membuktikan pelaku pembuangan sampah|Tim menyimpulkan bahwa tidak terjadi sumbatan|Pemeriksaan sampel telah selesai dan menetapkan penyebab resmi
Bedakan yang teramati, sumbatan dan sebagian panen gagal, dari yang baru dicurigai. | Evaluasi informasi membedakan fakta, dugaan, dan kesimpulan yang memerlukan pemeriksaan. | Jika sampel belum diperiksa, teks tidak memberi dasar mengubah dugaan menjadi kepastian atau sebagian menjadi seluruhnya.

“Dua kelas memakai metode latihan berbeda. Kelas A memperoleh rata-rata 81, kelas B 78. Kelompok A sudah punya rata-rata awal lebih tinggi, dan jumlah peserta tiap kelas berbeda.” Simpulan yang dapat ditarik?
Rata-rata A lebih tinggi, efek metode belum jelas|Metode A terbukti menaikkan nilai setiap peserta|Kelas B mengalami penurunan tiga poin sejak awal|Kedua kelas bermula dari tingkat penguasaan sama|Metode B gagal karena semua nilai B di bawah 78
Bedakan perbandingan dua rata-rata akhir dari perubahan nilai tiap kelas. | Untuk menilai pengaruh metode diperlukan kondisi pembanding dan informasi perubahan dari awal. | Selisih 3 membandingkan dua kelas pada akhir. Ia tidak menunjukkan bahwa peserta B kehilangan 3 poin.

“Lima puluh warga diwawancarai di depan klinik. Empat puluh ingin jam layanan diperpanjang. Warga yang tidak datang ke klinik belum disurvei.” Pernyataan yang paling aman?
40 dari 50 pengunjung yang disurvei mendukung|Delapan puluh persen seluruh penduduk kota mendukung jadwal baru|Sebagian besar warga yang tidak pernah ke klinik setuju|Tepat 10 penduduk kota pasti menolak jadwal baru|Klinik sudah resmi beroperasi dengan jadwal baru
Periksa siapa yang disurvei sebelum memperluas persentase. | Hasil 40 dari 50 menggambarkan responden yang diwawancarai, dengan batasan tempat dan kelompoknya. | Pengunjung langsung mengalami jam yang ada. Pendapat warga yang tidak datang bisa berbeda dan belum terukur.

“Pendaftaran daring baru lebih mudah untuk pengguna yang sudah memiliki akun. Warga tanpa akun memerlukan satu tahap tambahan. Kantor membuka meja bantuan pada jam kerja.” Apa tantangan yang paling jelas?
Pemohon tanpa akun perlu satu tahap tambahan|Pendaftaran daring dihapus setelah meja bantuan dibuka|Seluruh pengguna memerlukan tahap tambahan yang sama|Meja bantuan menjamin semua warga berhasil mendaftar|Pengguna yang memiliki akun tetap perlu mengulang seluruh tahapan
Bandingkan kondisi dua jenis pengguna. | Pernyataan utama harus memuat ketimpangan tahapan yang disebut. Meja bantuan adalah respons, bukan bukti masalah sudah selesai. | Jika satu kelompok punya tahap ekstra, keberadaan meja bantuan saja belum membuktikan pengalaman kedua kelompok sudah setara.

“Pengumuman resmi menyatakan tanggal layanan pindah mulai 9 Mei. Selebaran tanpa penanggung jawab menyebut tanggal 5 Mei. Situs resmi belum menerbitkan perubahan atas pengumumannya.” Apa langkah paling tepat sebelum membuat pengumuman ulang?
Gunakan pengumuman resmi dan konfirmasi bila perlu|Pakai tanggal 5 Mei karena lebih awal sehingga terlihat berjaga-jaga|Tulis kedua tanggal sebagai sama-sama resmi|Hitung rata-ratanya lalu pilih 7 Mei|Hapus tanggal dari pengumuman agar tidak bisa salah
Urutkan sumber berdasar otoritas dan periksa apakah ada pembaruan resmi. | Evaluasi informasi mempertimbangkan penanggung jawab, status dokumen, dan konfirmasi perubahan. | Dua angka yang berbeda bukan alasan mengambil nilai tengah. Perbedaan klaim perlu diselesaikan dari mutu sumber.

“Program perbaikan gizi melaporkan peningkatan rata-rata. Di dua desa terpencil, angka tetap sama. Tim akan meneliti hambatan distribusi di kedua desa itu.” Ringkasan paling akurat?
Rata-rata naik, dua desa tetap, hambatan akan dikaji|Peningkatan terjadi sama besar di seluruh desa|Dua desa terpencil mengalami penurunan karena distribusi yang rusak|Tim sudah menemukan dan mengatasi semua hambatan|Karena dua desa tidak membaik, rata-rata program pasti tidak berubah
Simpan tren umum dan pengecualiannya, lalu bedakan rencana dari hasil. | Ringkasan yang akurat mencakup informasi pembatas yang memengaruhi interpretasi rata-rata. | Sebagian kelompok dapat tetap sama sementara rata-rata naik. Rencana meneliti hambatan belum membuktikan penyebabnya.
`);

  addSet(language, 'bahasa-negara', 'Bahasa persatuan, bahasa negara, dan layanan', `
Dalam diskusi, Ika membedakan bahasa Indonesia yang menyatukan pemuda lintas daerah pada 1928 dari bahasa yang dipakai untuk menerbitkan dokumen dinas. Pasangan fungsi yang tepat?
Bahasa persatuan dalam ikrar pemuda dan bahasa resmi negara dalam dokumen dinas|Bahasa asing dalam ikrar pemuda dan bahasa daerah dalam dokumen dinas|Bahasa resmi pengadilan dalam ikrar pemuda dan bahasa persatuan dalam dokumen dinas|Bahasa pengantar lembaga luar negeri dalam ikrar dan bahasa keluarga dalam dokumen|Keduanya hanya menjelaskan bahasa sastra
Gunakan dua jangkar, 1928 untuk persatuan dan dokumen resmi untuk kenegaraan. | Sumpah Pemuda menjunjung bahasa Indonesia sebagai bahasa persatuan. Pasal 36 UUD menegaskan kedudukan bahasa negara. | Satu bahasa dapat menjalankan dua fungsi. Yang membedakannya adalah ruang sosial dalam contoh, bukan nama bahasanya.

Kantor daerah menyediakan surat keputusan dalam bahasa asing saja karena akan dipresentasikan di luar negeri. Penyunting mengingatkan bahwa surat itu adalah dokumen resmi negara. Dasar yang paling langsung?
Pasal 27 UU 24/2009 mengatur bahasa dokumen resmi negara|Pasal 30 UU 24/2009 menetapkan bahasa asing sebagai bahasa dokumen negara|Pasal 36A UUD menetapkan bahasa negara untuk dokumen|Pasal 35 UUD menetapkan bahasa naskah dinas|Lokasi presentasi membuat dokumen resmi otomatis berbahasa asing saja
Pertahankan kategori dokumen resmi meski pembacanya berada di luar negeri. | Pasal 27 UU 24/2009 mengatur kewajiban penggunaan bahasa Indonesia untuk dokumen resmi negara. | Terjemahan membantu pembaca. Kebutuhan terjemahan tidak menghilangkan kedudukan naskah resmi berbahasa Indonesia.

Kantor pelayanan wisata ingin menulis formulir administrasi warga dalam bahasa asing saja. Revisi paling sesuai dengan fungsi bahasa negara dan kebutuhan pengunjung?
Pakai formulir berbahasa Indonesia dengan terjemahan pendamping|Gunakan bahasa asing saja karena banyak pengunjung memiliki kebutuhan khusus|Gunakan bahasa daerah saja lalu minta pemohon menerjemahkan sendiri|Buat simbol tanpa kata sebagai pengganti seluruh informasi syarat|Gunakan terjemahan sebagai satu-satunya rujukan yang mengikat
Cari desain yang memenuhi kewajiban bahasa dan tetap membantu pemahaman pengunjung. | Pasal 30 UU 24/2009 mewajibkan bahasa Indonesia dalam layanan administrasi publik di instansi pemerintahan. | Formulir utama melayani kebutuhan resmi. Penjelasan tambahan bisa memperluas akses tanpa menghilangkan naskah utama.

Dalam foto Kongres Pemuda, keterangan menyebut para pemuda “mengaku berbahasa satu dan meniadakan bahasa daerah”. Redaksi yang paling tepat menggantinya?
Para pemuda menjunjung bahasa persatuan, bahasa Indonesia.|Para pemuda menghapus keberadaan bahasa ibu di setiap daerah.|Bahasa Indonesia saat itu ditetapkan untuk dokumen dinas melalui konstitusi.|Bahasa daerah dilarang dipakai sebagai sarana seni.|Setiap organisasi pemuda menetapkan bahasa persatuan yang berbeda.
Pertahankan kata menjunjung dan frasa bahasa persatuan. | Ikrar Sumpah Pemuda menempatkan bahasa Indonesia sebagai penghubung lintas kelompok. Tujuan persatuan dapat berjalan bersama pemeliharaan bahasa daerah. | Fungsi bahasa jembatan muncul saat orang berbeda latar bertemu. Hal itu tidak memutus pemakaian bahasa tiap keluarga.

Rambu informasi umum di kawasan wisata memuat instruksi evakuasi. Banyak pengunjung berbicara bahasa daerah atau bahasa asing. Pilihan sesuai UU 24/2009?
Gunakan bahasa Indonesia, dengan padanan bahasa lain jika perlu|Gunakan bahasa asing saja di setiap lokasi wisata|Biarkan tiap petugas memilih bahasa rambu tanpa standar utama|Pisahkan semua instruksi dari rambu agar hanya petugas bisa menjelaskan|Larangan penggunaan padanan bahasa lain berlaku untuk semua rambu
Pakai bahasa Indonesia sebagai dasar, lalu pertimbangkan padanan untuk pengguna. | Pasal 38 ayat (1) mengatur bahasa Indonesia pada rambu dan informasi pelayanan umum. Ayat (2) membolehkan pendampingan bahasa daerah dan/atau asing. | Terjemahan pendamping membantu menjangkau pengunjung. Terjemahan tidak harus menggantikan naskah yang menjadi rujukan umum.

Sebuah tim menyiapkan nota kesepahaman yang melibatkan instansi pemerintah Indonesia dan pihak asing. Paket bahasa paling sesuai dengan Pasal 31 UU 24/2009?
Bahasa Indonesia dan bahasa pihak asing dan/atau Inggris|Bahasa nasional pihak asing saja selama rapat dilakukan di luar negeri|Bahasa Indonesia saja dengan larangan pembuatan naskah pendamping|Bahasa daerah asal penandatangan dan bahasa asing tanpa naskah Indonesia|Bahasa yang dipilih satu pihak tanpa memperhatikan ketentuan
Periksa apakah ada pihak Indonesia serta pihak asing, lalu kombinasikan naskahnya. | Pasal 31 mewajibkan bahasa Indonesia dan mengatur naskah pendamping ketika melibatkan pihak asing. | Partisipasi pihak asing menambah kebutuhan bahasa. Ia tidak menghapus naskah untuk pihak Indonesia.

Selebaran menjelaskan fungsi bahasa resmi negara dan fungsi bahasa persatuan. Contoh yang paling langsung mengilustrasikan fungsi persatuan?
Warga lintas daerah menyepakati jadwal dalam bahasa Indonesia|Instansi menetapkan format bahasa untuk surat keputusan pejabat|Pemerintah menerbitkan peraturan dalam naskah resmi|Panitia pengadaan mengisi formulir kontrak administrasi|Kementerian menerbitkan dokumen kenegaraan baru
Cari komunikasi lintas kelompok tanpa fokus pada formalitas dokumen. | Bahasa Indonesia sebagai bahasa persatuan menjadi penghubung antardaerah dan antarbudaya. | Keempat contoh dokumen terutama menampilkan fungsi resmi. Kerja bakti menunjukkan hubungan antarpengguna dari latar berbeda.

Pembuat pengumuman menulis “seluruh layanan ditutup” dalam huruf besar. Kenyataannya loket fisik tutup, sedangkan layanan daring tetap buka. Versi paling akurat?
Loket fisik tutup. Layanan daring tetap beroperasi.|Seluruh layanan tidak tersedia sampai waktu yang belum ditentukan.|Layanan daring tutup, sedangkan loket fisik tetap buka.|Semua kantor dan portal berhenti melayani.|Layanan tidak mengalami perubahan apa pun.
Samakan cakupan kata dengan keadaan yang benar-benar berubah. | Bahasa pelayanan yang jelas membedakan jenis layanan dan statusnya sehingga warga dapat mengambil tindakan tepat. | “Seluruh” mencakup kanal daring. Karena kanal itu masih beroperasi, kata tersebut menghasilkan instruksi yang salah.

Pusat layanan ingin mengubah kata teknis “paling lambat H-3” agar warga memahami waktunya. Acara berlangsung pada Senin 20 April. Redaksi paling tepat jika hari dihitung kalender?
Kirim berkas paling lambat Jumat, 17 April.|Kirim berkas kapan saja tiga hari kerja sebelum acara.|Kirim berkas Senin, 20 April, sebelum acara selesai.|Kirim berkas paling cepat Jumat, 17 April.|Kirim berkas tiga hari setelah acara.
Hitung mundur dari 20 April sebanyak tiga hari kalender, lalu tulis tanggalnya. | Informasi publik yang jelas memberi tanggal pasti dan mempertahankan arah batas waktu. Paling lambat berarti tenggat terakhir. | Paling cepat membalik arti batas. Menyebut hari kerja juga mengubah aturan karena soal menetapkan hari kalender.

Situs menerima ratusan pertanyaan karena petunjuk “unggah dokumen lengkap” tidak menyebut jenis dokumen. Instruksi yang paling dapat ditindaklanjuti?
Unggah identitas, formulir tertanda tangan, dan surat tugas sebelum tenggat.|Unggah berkas sesuai kesepakatan teknis yang belum diumumkan.|Dokumen diproses apabila isinya dianggap lengkap.|Lengkapi seluruh persyaratan dengan cara yang lazim.|Peserta dipersilakan menyusun berkas yang dirasa penting.
Pilih instruksi yang menyebut tindakan, daftar berkas, dan batas waktu. | Bahasa layanan harus memberi informasi yang cukup untuk dilaksanakan tanpa tebakan. | Daftar nama dokumen menghindarkan warga dari anggapan masing-masing tentang arti lengkap.

Penyiar radio merangkum surat edaran. Surat hanya meminta pemohon memperbarui nomor kontak. Penyiar menambahkan bahwa permohonan akan langsung dibatalkan jika tidak diperbarui. Apa koreksi yang tepat?
Sampaikan permintaan memperbarui kontak sesuai isi surat|Pertahankan sanksi agar warga segera bertindak|Ubah sanksi pembatalan menjadi denda meski surat tidak menetapkannya|Nyatakan surat edaran tidak relevan karena sanksinya tidak tertulis|Hindari menyebut isi surat dan hanya laporkan perkiraan penerapannya
Pisahkan permintaan yang tertulis dari akibat yang diasumsikan penyiar. | Menggunakan dan mengevaluasi informasi berarti menyampaikan isi sumber dengan akurat, termasuk batas klaimnya. | Instruksi bisa sah untuk disampaikan tanpa mengarang sanksi. Klaim pembatalan perlu dasar tersendiri jika hendak dilaporkan.

Seorang penyunting menilai apakah alat bantu bahasa lokal di kantor merusak kedudukan bahasa Indonesia. Contoh apa menunjukkan kedua kebutuhan berjalan bersama?
Gunakan naskah resmi Indonesia dan penjelasan lokal bila perlu|Kantor mengganti seluruh dokumen resmi dengan istilah lokal tanpa padanan Indonesia|Petugas melarang semua komunikasi lokal bahkan untuk memastikan warga memahami informasi|Kantor menyerahkan keputusan resmi dalam bahasa asing saja|Petugas menyimpan terjemahan dan menghentikan seluruh komunikasi dengan warga
Bedakan naskah resmi dari bantuan komunikasi agar warga memahami isinya. | Kedudukan bahasa negara menuntun naskah resmi. Fungsi komunikasi dapat didukung bantuan penjelasan yang sesuai kebutuhan. | Bantuan lisan tidak mengambil alih fungsi surat resmi. Kedua langkah dapat dilakukan pada layanan yang sama.
`);

  addSet(pillars, 'hafalan-uud', 'Peta Hafalan UUD 1945', `
Buku saku mencampur tiga pokok Pasal 1. Bagaimana urutan yang tepat untuk ayat (1), (2), dan (3)?
Negara kesatuan berbentuk republik, kedaulatan rakyat menurut UUD, negara hukum|Negara hukum, negara kesatuan berbentuk republik, kedaulatan rakyat menurut UUD|Kedaulatan rakyat menurut UUD, negara hukum, negara kesatuan berbentuk republik|Negara kesatuan berbentuk republik, negara hukum, kedaulatan rakyat menurut UUD|Kedaulatan rakyat menurut UUD, negara kesatuan berbentuk republik, negara hukum
Ingat urutan bentuk → rakyat → hukum. | Pasal 1 ayat (1) menjelaskan bentuk negara, ayat (2) pemegang kedaulatan dan cara pelaksanaannya, serta ayat (3) prinsip negara hukum. | Mulai dari “bentuk”, lalu periksa apakah “rakyat” di urutan kedua. Satu pasangan yang tertukar sudah cukup untuk mencoret opsi.

Pada dua kartu belajar, satu membahas masa jabatan Presiden, satu lagi membahas alasan pemberhentian dalam masa jabatan. Bagaimana pasangan pasalnya?
Pasal 7 untuk masa jabatan, Pasal 7A untuk alasan pemberhentian|Pasal 7A untuk masa jabatan, Pasal 7 untuk alasan pemberhentian|Pasal 7B untuk masa jabatan, Pasal 7A untuk alasan pemberhentian|Pasal 6A untuk masa jabatan, Pasal 7B untuk alasan pemberhentian|Pasal 7A untuk masa jabatan, Pasal 6A untuk alasan pemberhentian
Jangkar 7 = lima tahun dan dapat dipilih kembali sekali pada jabatan yang sama. | Pasal 7 memuat durasi dan batas pemilihan kembali. Pasal 7A memuat alasan pemberhentian dalam masa jabatan. | Kata “alasan” mengarah ke 7A. Jika soal menanyakan tahapan usul pemberhentian, cari Pasal 7B.

Sebuah bagan memberi label Pasal 30 ayat (1) pada upaya pembelaan negara dan Pasal 30 ayat (2) pada sistem pertahanan dan keamanan rakyat semesta. Perbaikan mana tepat?
Ganti label pertama menjadi 27 ayat (3), pertahankan label kedua|Ganti label pertama menjadi 27 ayat (2), pertahankan label kedua|Pertahankan label pertama, ganti label kedua menjadi 27 ayat (3)|Tukar kedua label Pasal 30 itu|Ganti kedua label menjadi 27 ayat (3)
Saat istilahnya “upaya pembelaan”, ingat 27 ayat (3). Kata “sistem” dan “semesta” mengarah ke 30 ayat (2). | Pasal 27 ayat (3) berbicara tentang upaya pembelaan negara. Pasal 30 ayat (1) mengatur keikutsertaan warga dalam pertahanan dan keamanan, lalu ayat (2) mengatur sistemnya. | Tanyakan apa yang ditunjuk label, hak dan kewajiban warga atau susunan sistem. Kata “negara” ada di keduanya sehingga kurang membantu.

Warga hendak membentuk perkumpulan dan mengeluarkan pendapat. Mereka juga ingin mencari informasi publik. Pasangan dasar hak yang paling langsung?
Pasal 28E ayat (3) untuk berserikat dan berpendapat, Pasal 28F untuk informasi|Pasal 28F untuk berserikat dan berpendapat, Pasal 28E ayat (3) untuk informasi|Pasal 28E ayat (1) untuk berserikat dan berpendapat, Pasal 28F untuk informasi|Pasal 28D ayat (1) untuk berserikat dan berpendapat, Pasal 28F untuk informasi|Pasal 28E ayat (3) untuk berserikat dan berpendapat, Pasal 28J ayat (2) untuk informasi
Pisahkan dua kata kerja, “berserikat” dan “mencari informasi”. | Pasal 28E ayat (3) mencakup berserikat, berkumpul, dan berpendapat. Pasal 28F mencakup komunikasi dan akses informasi. | Pilih dasar yang menyebut tindakan dengan paling spesifik. “Kepastian hukum” di Pasal 28D ayat (1) terlalu umum untuk kedua tindakan ini.

Dalam tabel HAM, baris pertama membahas hak untuk tidak diperbudak. Baris kedua membahas syarat pembatasan saat seseorang menjalankan hak dan kebebasannya. Pasangan pasal yang tepat?
Pasal 28I ayat (1) dan Pasal 28J ayat (2)|Pasal 28J ayat (2) dan Pasal 28I ayat (1)|Pasal 28I ayat (1) dan Pasal 28J ayat (1)|Pasal 28G ayat (2) dan Pasal 28J ayat (2)|Pasal 28I ayat (2) dan Pasal 28J ayat (2)
Ingat 28I ayat (1) untuk hak yang tak boleh dikurangi dan 28J ayat (2) untuk syarat pembatasan. | Larangan memperbudak termasuk hak yang disebut di Pasal 28I ayat (1). Pasal 28J ayat (2) mensyaratkan pembatasan melalui undang-undang dengan tujuan yang ditentukan UUD. | Ayat (1) Pasal 28J membahas kewajiban menghormati HAM orang lain. Untuk soal tentang cara menetapkan pembatasan, pilih ayat (2).

Seorang editor hendak menulis dasar konstitusional dengan rumusan yang menempatkan negara sebagai penjamin kebebasan beragama bagi tiap penduduk. Ayat mana yang cocok?
Pasal 29 ayat (2)|Pasal 29 ayat (1)|Pasal 28E ayat (1)|Pasal 28E ayat (2)|Pasal 28I ayat (1)
Tangkap dua petunjuk, “negara menjamin” dan “tiap penduduk”. | Pasal 29 ayat (2) memakai sudut pandang jaminan negara kepada penduduk. Pasal 28E ayat (1) merumuskan kebebasan setiap orang untuk memeluk agama dan beribadah, di antara kebebasan lain. | Opsi tentang agama dapat sama-sama relevan. Subjek dan rumusannya menentukan ayat yang diminta.

Dua catatan pendidikan membahas siapa yang wajib membiayai pendidikan dasar dan berapa porsi minimal anggaran pendidikan dari APBN dan APBD. Pasangan ayat mana yang perlu dibuka?
Pasal 31 ayat (2) dan ayat (4)|Pasal 31 ayat (1) dan ayat (4)|Pasal 31 ayat (4) dan ayat (2)|Pasal 31 ayat (2) dan ayat (3)|Pasal 31 ayat (3) dan ayat (5)
Ingat tiga ayat Pasal 31. Ayat (1) untuk hak, (2) untuk pendidikan dasar, dan (4) untuk anggaran. | Ayat (2) mewajibkan pemerintah membiayai pendidikan dasar. Ayat (4) memprioritaskan anggaran pendidikan minimal 20 persen dari APBN serta APBD. | Keduanya sama-sama terkait pembiayaan. Lihat apakah yang diminta adalah kewajiban atas satu jenjang atau besaran alokasi anggaran.

BPK selesai memeriksa keuangan negara. Menurut Pasal 23E ayat (2), kepada siapa hasil pemeriksaan diserahkan?
Kepada DPR, DPD, dan DPRD sesuai kewenangannya|Kepada DPR dan DPD saja, lalu kepada Presiden|Kepada DPR dan Menteri Keuangan sesuai jenis anggarannya|Kepada Presiden dan DPRD sesuai tingkat pemerintahan|Kepada MPR, DPR, dan DPD sesuai kewenangannya
Ingat tiga lembaga penerima, DPR, DPD, DPRD. | Pasal 23E ayat (1) memuat tugas pemeriksaan oleh BPK. Ayat (2) mengatur penyerahan hasil kepada tiga lembaga perwakilan sesuai kewenangannya. | Periksa daftar penerima satu per satu. DPRD masuk dalam rumusan ayat (2), sedangkan MPR tidak tercantum di sana.

Sebuah tim perlu menyusun tiga rujukan berurutan untuk menguji peraturan menteri terhadap UU, mengusulkan pengangkatan hakim agung, dan menguji UU terhadap UUD. Urutan pasal yang tepat?
24A, 24B, 24C|24C, 24B, 24A|24A, 24C, 24B|24B, 24A, 24C|24C, 24A, 24B
Ingat A = Agung, B = Komisi Yudisial, C = Konstitusi. | Pasal 24A memberi MA kewenangan menguji aturan di bawah UU terhadap UU. Pasal 24B memuat peran KY mengusulkan pengangkatan hakim agung. Pasal 24C memberi MK kewenangan menguji UU terhadap UUD. | Kata “hakim agung” juga muncul di tugas KY. Kata kerja “mengusulkan” membedakannya dari tindakan menguji dan mengadili.

Naskah kebijakan memuat pemanfaatan kekayaan alam untuk kemakmuran rakyat dan pengembangan jaminan sosial bagi seluruh rakyat. Pasangan ayat mana sesuai dengan urutannya?
Pasal 33 ayat (3) dan Pasal 34 ayat (2)|Pasal 33 ayat (2) dan Pasal 34 ayat (2)|Pasal 34 ayat (2) dan Pasal 33 ayat (3)|Pasal 33 ayat (3) dan Pasal 34 ayat (1)|Pasal 33 ayat (4) dan Pasal 34 ayat (3)
Pasangkan 33 dengan sumber daya dan 34 dengan perlindungan sosial. | Pasal 33 ayat (3) membahas bumi, air, dan kekayaan alam. Pasal 34 ayat (2) membahas sistem jaminan sosial dan pemberdayaan. | Kata “kekayaan alam” memilih ayat (3) ketimbang ayat (2) Pasal 33 yang membahas cabang produksi. “Sistem jaminan” memilih ayat (2) Pasal 34.

Penerbit menulis dua keterangan, “bahasa daerah dipelihara sebagai kekayaan budaya” dan “bahasa Indonesia berkedudukan sebagai bahasa negara”. Dasar konstitusional masing-masing?
Pasal 32 ayat (2) dan Pasal 36|Pasal 36 dan Pasal 32 ayat (2)|Pasal 32 ayat (1) dan Pasal 36A|Pasal 36C dan Pasal 36|Pasal 32 ayat (2) dan Pasal 36B
Ingat 32 untuk budaya dan 36 untuk bahasa negara. | Pasal 32 ayat (2) memuat penghormatan dan pemeliharaan bahasa daerah. Pasal 36 menetapkan bahasa Indonesia sebagai bahasa negara. | Kedua bagian sama-sama menyebut bahasa. Tentukan dulu apakah yang ditanyakan pemeliharaan sebagai budaya atau kedudukan resmi.

Panitia MPR ingin mengingat beda jumlah minimum pengusul perubahan pasal dengan jumlah minimum peserta yang harus hadir di sidang perubahan UUD. Pasangan mana tepat?
Pengusul minimal 1/3 anggota, hadir minimal 2/3 anggota|Pengusul minimal 2/3 anggota, hadir minimal 1/3 anggota|Pengusul dan yang hadir sama-sama minimal 1/3 anggota|Pengusul minimal 1/3 anggota, hadir minimal 50 persen ditambah satu dari seluruh anggota|Pengusul dan yang hadir sama-sama minimal 2/3 anggota
Ingat urutan 1/3 usul → 2/3 hadir → 50 persen plus satu setuju, semuanya dihitung dari seluruh anggota MPR. | Pasal 37 ayat (1) mengatur pengusul, ayat (3) mengatur kehadiran, dan ayat (4) mengatur persetujuan. | Jika soal menyebut “hadir”, cari syarat sidang. Angka “50 persen ditambah satu” adalah syarat persetujuan putusan, sehingga gugur untuk kehadiran.
`, {
    summary: 'Belajar dari kata kunci tiap pasal, cek pasangan yang mirip, lalu coba 12 soal.',
    rumus: 'Mulai dari 24A–24C untuk lembaga kehakiman dan 27–31 untuk hak serta kewajiban. Kenali topiknya dulu, lalu ingat ayatnya.',
    trikInti: 'Buka satu kelompok. Tutup kembali, lalu sebutkan nomor dari kata kuncinya. Balik arah dengan menyebut isi dari nomor pasalnya. Uji ingatan lewat latihan setelahnya.',
    jebakan: 'Waspadai kata yang muncul di beberapa pasal. Untuk soal “berhak dan wajib”, pembeda 27 ayat (3) dan 30 ayat (1) adalah jenis keikutsertaannya. Untuk soal “menguji”, cek aturan yang diuji dan aturan pembandingnya.',
    pasalGroups: [
      {
        title: 'Lembaga negara dan pengujian aturan',
        items: [
          ['Pasal 3 ayat (1)', 'MPR mengubah dan menetapkan UUD.'],
          ['Pasal 7, 7A, 7B', '7 = masa jabatan Presiden dan Wakil Presiden, lima tahun dan dapat dipilih kembali sekali dalam jabatan yang sama. 7A = alasan pemberhentian. 7B = prosedurnya.'],
          ['Pasal 20 ayat (1), (2), (5)', 'DPR memegang kekuasaan membentuk UU. RUU dibahas DPR dan Presiden untuk persetujuan bersama. RUU yang disetujui tetap sah sebagai UU dan wajib diundangkan jika Presiden tidak mengesahkan dalam 30 hari.'],
          ['Pasal 23E ayat (1) dan (2)', 'BPK memeriksa pengelolaan dan tanggung jawab keuangan negara. Hasil diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya.'],
          ['Pasal 24A ayat (1)', 'A = Agung. MA menguji aturan di bawah UU terhadap UU.'],
          ['Pasal 24B ayat (1)', 'B = Komisi Yudisial. KY mengusulkan pengangkatan hakim agung dan menjaga kehormatan serta perilaku hakim.'],
          ['Pasal 24C ayat (1)', 'C = Konstitusi. MK menguji UU terhadap UUD.']
        ]
      },
      {
        title: 'Hak warga, HAM, agama, dan pendidikan',
        items: [
          ['Pasal 27 ayat (1), (2), (3)', 'Urutannya setara, kerja, bela. (1) Kedudukan warga setara dalam hukum dan pemerintahan. (2) Pekerjaan dan penghidupan yang layak. (3) Hak dan kewajiban ikut dalam upaya pembelaan negara.'],
          ['Pasal 28A–28J', 'Rangkaian pasal HAM. 28A = hak hidup. 28E ayat (3) = berserikat, berkumpul, dan berpendapat. 28F = komunikasi dan informasi.'],
          ['Pasal 28I ayat (1), 28J ayat (2)', '28I ayat (1) memuat hak yang tidak dapat dikurangi, misalnya hak untuk tidak disiksa. 28J ayat (2) memuat syarat pembatasan yang ditetapkan dengan UU untuk tujuan yang ditentukan UUD.'],
          ['Pasal 29 ayat (2)', 'Negara menjamin kebebasan tiap penduduk untuk memeluk agama dan beribadah. Pasal 28E ayat (1) menyatakannya dari sudut kebebasan setiap orang.'],
          ['Pasal 30 ayat (1) dan (2)', '(1) Warga berhak dan wajib ikut dalam usaha pertahanan dan keamanan. (2) Dalam sistem pertahanan dan keamanan rakyat semesta, TNI dan Polri kekuatan utama, rakyat kekuatan pendukung.'],
          ['Pasal 31 ayat (1), (2), (4)', '(1) Hak warga untuk mendapat pendidikan. (2) Warga wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya. (4) Anggaran pendidikan minimal 20 persen dari APBN dan APBD.']
        ]
      },
      {
        title: 'Bentuk negara, wilayah, dan perubahan UUD',
        items: [
          ['Pembukaan alinea keempat', 'Tempat mencari rumusan Pancasila dan tujuan negara.'],
          ['Pasal 1 ayat (1), (2), (3)', 'Urutan bentuk → rakyat → hukum. Indonesia negara kesatuan berbentuk republik, kedaulatan rakyat dijalankan menurut UUD, dan Indonesia adalah negara hukum.'],
          ['Pasal 18 dan 25A', '18 = pemerintahan daerah serta otonomi. 25A = wilayah NKRI sebagai negara kepulauan berciri Nusantara.'],
          ['Pasal 37 ayat (1), (3), (4), (5)', 'Minimal 1/3 mengusulkan, 2/3 hadir, 50 persen ditambah satu menyetujui, dihitung dari seluruh anggota MPR. Bentuk NKRI tidak dapat diubah.']
        ]
      },
      {
        title: 'Budaya, kesejahteraan, dan identitas negara',
        items: [
          ['Pasal 32 ayat (1) dan (2)', '32 = budaya. Ayat (1) tentang kebudayaan nasional, ayat (2) tentang pemeliharaan bahasa daerah.'],
          ['Pasal 33 ayat (1)–(3)', '33 = ekonomi. (1) Asas kekeluargaan. (2) Negara menguasai cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak. (3) Negara menguasai bumi, air, dan kekayaan alam untuk kemakmuran rakyat.'],
          ['Pasal 34 ayat (1)–(3)', '34 = perlindungan sosial. (1) Fakir miskin dan anak telantar. (2) Jaminan sosial. (3) Fasilitas kesehatan dan pelayanan umum yang layak.'],
          ['Pasal 35, 36, 36A, 36B', 'Urutannya bendera → bahasa → lambang → lagu. Ingat Merah Putih, bahasa Indonesia, Garuda Pancasila dengan Bhinneka Tunggal Ika, lalu Indonesia Raya.']
        ]
      }
    ],
    contoh: {
      q: 'Suatu peraturan daerah dinilai bertentangan dengan undang-undang. Apa pasangan lembaga dan pasal UUD yang berwenang menguji?',
      answer: 'Mahkamah Agung, Pasal 24A ayat (1).',
      ways: [
        ['Tandai dua tingkat aturan. Perda berada di bawah UU, pembandingnya UU. Ingat A = Agung.'],
        ['Pasal 24A ayat (1) memberi MA kewenangan menguji peraturan di bawah UU terhadap UU.'],
        ['Jika objeknya UU dan pembandingnya UUD, pasangan berubah menjadi MK dan Pasal 24C ayat (1). KY berperan dalam pengusulan hakim agung serta etika hakim.']
      ]
    },
    sourceUrl: 'https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf#page=75'
  });

  window.CPNSTrikTwk = { sets };
})();

