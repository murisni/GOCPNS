/* ==========================================================================
   Rangkuman Visual TWK — Mudah Dipahami, Lengkap Pasal UUD 1945, & Siap Cetak
   ========================================================================== */
(function () {
  window.GOCPNS_RK_TWK = {
    group: 'TWK',
    tone: 'twk',
    kicker: 'RANGKUMAN VISUAL SKD · TWK',
    title: 'Rangkuman Pintar TWK: Empat Konsensus, Peta Pasal UUD 1945 & Trik Cepat',
    desc: 'Dirangkum ulang agar gampang dihafal dan langsung bisa dipakai menjawab soal. Dilengkapi peta lengkap Pasal UUD 1945 (fokus khusus Pasal 28, 28A–28J, & Pasal 29), jembatan keledai, gambar, serta contoh soal + cara jawab cepat.',
    banner: 'img/rangkuman/banner-twk.jpg',
    bannerAlt: 'Ilustrasi lambang hukum, timbangan keadilan, buku konstitusi, dan pita merah putih',
    stats: ['8 Bagian Inti', 'Peta Pasal 1–37 + 28A–28J', 'Contoh Soal + Trik 5 Detik', 'Siap Cetak Dinding'],
    sections: [
      /* 1. FOKUS PASAL 28, 28A–28J & PASAL 29 */
      {
        id: 'twk-pasal-28-29',
        num: '1',
        title: 'Fokus Spesial: Pasal 28, 28A–28J (HAM) & Pasal 29 (Agama)',
        subtitle: 'Bagian paling sering muncul di soal TWK dan paling sering tertukar. Hafalkan kata kuncinya per huruf A–J!',
        cols: 1,
        blocks: [
          {
            type: 'card',
            accent: 'twk',
            title: 'Beda Cepat: Pasal 28 vs Pasal 28A–28J vs Pasal 29',
            badge: 'Wajib Hafal',
            badgeTone: 'hot',
            core: 'Ketiganya sama-sama soal hak warga, tetapi <b>fokusnya berbeda tajam</b>. Lihat pembeda satu kalimat di bawah agar tidak pernah tertukar:',
            table: {
              headers: ['Pasal', 'Judul Singkat', 'Membahas Apa (Inti)', 'Kata Kunci Soal'],
              rows: [
                ['<b>Pasal 28</b>', 'Kebebasan Berserikat & Berpendapat', 'Kemerdekaan <b>berserikat</b>, <b>berkumpul</b>, dan <b>mengeluarkan pikiran</b> dengan lisan & tulisan (ditetapkan UU).', 'demo damai, organisasi, ormas, serikat pekerja, kebebasan pers/pendapat'],
                ['<b>Pasal 28A–28J</b>', 'BAB XA — Hak Asasi Manusia (HAM)', 'Daftar lengkap HAM hasil Amandemen II (2000): mulai hak hidup (A) sampai kewajiban menghormati HAM & pembatasan oleh UU (J).', 'hak hidup, keluarga, pendidikan, hukum, agama, informasi, bebas siksa, non-derogable'],
                ['<b>Pasal 29</b>', 'BAB XI — Agama', '<b>(1)</b> Negara berdasar atas <b>Ketuhanan Yang Maha Esa</b>.<br><b>(2)</b> Negara menjamin kemerdekaan tiap penduduk <b>memeluk agama</b> & <b>beribadat</b> menurut agama/kepercayaannya.', 'toleransi beragama, rumah ibadah, negara bukan sekuler/teokrasi, bebas beribadat']
              ]
            },
            mnemonic: '🧠 <b>Jembatan Keledai 28 vs 29:</b> "<b>28 = Bicara & Berkumpul</b> (politik/sosial), <b>28A–J = Hak Asasi Manusia lengkap</b>, <b>29 = Ibadah & Tuhan</b>." Perhatikan juga: <b>Pasal 28E ayat (1)</b> membahas hak <i>beragama</i> sebagai bagian HAM, sedangkan <b>Pasal 29</b> membahas <i>dasar negara Ketuhanan & jaminan negara atas kebebasan beribadat</i>.',
            qa: {
              q: 'Warga suatu daerah menolak pembangunan tempat ibadah umat agama lain padahal izin resmi sudah terbit. Jaminan konstitusi paling tepat yang dilanggar terkait kebebasan memeluk agama dan beribadat adalah…',
              a: 'Pasal 29 ayat (2) UUD 1945 (berkaitan dengan Pasal 28E ayat (1))',
              fast: 'Cari kata kunci <b>"menjamin kemerdekaan memeluk agama dan beribadat"</b> → langsung kunci <b>Pasal 29 ayat (2)</b>. Jika soal bertanya dasar negara berketuhanan → <b>Pasal 29 ayat (1)</b>. Jika soal bertanya hak asasi warga memilih agama/meyakini kepercayaan → <b>Pasal 28E</b>.'
            }
          },
          {
            type: 'pasalGrid',
            title: 'Kartu Hafalan Cepat Pasal 28A sampai 28J (Amandemen II)',
            subtitle: 'Hafalkan hurufnya pakai cerita berurutan: Hidup → Keluarga → Sekolah → Hukum → Agama/Bebas → Info → Aman → Sehat → Kebal (Non-Derogable) → Jaga Batas!',
            items: [
              { pasal: 'Pasal 28A', key: 'A = Ada Hidup', body: 'Hak untuk <b>hidup</b> serta mempertahankan hidup & kehidupan.', tip: 'Clue: hidup, nyawa' },
              { pasal: 'Pasal 28B', key: 'B = Berkeluarga', body: '<b>(1)</b> Membentuk keluarga & melanjutkan keturunan lewat perkawinan sah. <b>(2)</b> Hak <b>anak</b> atas kelangsungan hidup, tumbuh, berkembang, bebas kekerasan & diskriminasi.', tip: 'Clue: nikah, anak' },
              { pasal: 'Pasal 28C', key: 'C = Cerdas', body: '<b>(1)</b> Pengembangan diri, kebutuhan dasar, <b>pendidikan, IPTEK, seni & budaya</b>. <b>(2)</b> Memajukan diri secara kolektif.', tip: 'Clue: belajar, IPTEK, seni' },
              { pasal: 'Pasal 28D', key: 'D = Diakui Hukum', body: '<b>(1)</b> Kepastian hukum adil & perlakuan sama. <b>(2)</b> Bekerja & imbalan layak. <b>(3)</b> Kesempatan sama dalam pemerintahan. <b>(4)</b> Status <b>kewarganegaraan</b>.', tip: 'Clue: hukum, kerja, WNI', tone: 'kebebasan' },
              { pasal: 'Pasal 28E', key: 'E = Ekspresi & Iman', body: '<b>(1)</b> Memeluk <b>agama</b>, beribadat, pendidikan, pekerjaan, kewarganegaraan, tempat tinggal. <b>(2)</b> Meyakini kepercayaan & hati nurani. <b>(3)</b> Berserikat, berkumpul, berpendapat.', tip: 'Clue: pindah tempat, keyakinan, ormas', tone: 'agama' },
              { pasal: 'Pasal 28F', key: 'F = Fakta / Info', body: 'Hak <b>berkomunikasi & memperoleh informasi</b> (mencari, memiliki, menyimpan, mengolah, menyampaikan informasi).', tip: 'Clue: berita, internet, keterbukaan informasi', tone: 'kebebasan' },
              { pasal: 'Pasal 28G', key: 'G = Guard / Aman', body: '<b>(1)</b> Perlindungan diri, keluarga, kehormatan, martabat, harta, rasa aman. <b>(2)</b> Bebas dari <b>penyiksaan</b> & hak memperoleh suaka politik dari negara lain.', tip: 'Clue: privasi, bebas siksa, suaka', tone: 'kebebasan' },
              { pasal: 'Pasal 28H', key: 'H = Hidup Sejahtera', body: '<b>(1)</b> Hidup sejahtera, tempat tinggal, lingkungan sehat, <b>pelayanan kesehatan</b>. <b>(2)</b> Kemudahan/perlakuan khusus (afirmasi). <b>(3)</b> Jaminan sosial. <b>(4)</b> Hak milik pribadi.', tip: 'Clue: BPJS, rumah, lingkungan sehat, disabilitas', tone: 'khusus' },
              { pasal: 'Pasal 28I', key: 'I = Inti Mutlak', body: '<b>(1) Hak Non-Derogable</b> (tidak boleh dikurangi kapan pun): <b>hidup, tidak disiksa, kemerdekaan pikiran & hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, tidak dituntut atas hukum berlaku surut</b>. <b>(2)</b> Bebas diskriminasi. <b>(3)</b> Identitas budaya tradisional. <b>(4)</b> Tanggung jawab negara. <b>(5)</b> Prinsip negara hukum demokratis.', tip: 'Clue: darurat pun tak boleh dicabut, retroaktif!', tone: 'khusus' },
              { pasal: 'Pasal 28J', key: 'J = Jaga Batas', body: '<b>(1)</b> Wajib <b>menghormati HAM orang lain</b>. <b>(2)</b> Dalam menjalankan hak, wajib tunduk pada <b>pembatasan UU</b> (moral, nilai agama, keamanan, ketertiban umum).', tip: 'Clue: kebebasan dibatasi hak orang lain & UU', tone: 'agama' },
              { pasal: 'Pasal 29', key: 'Iman & Ibadah', body: '<b>(1)</b> Negara berdasar <b>Ketuhanan Yang Maha Esa</b>. <b>(2)</b> Negara menjamin kemerdekaan tiap penduduk <b>memeluk agama & beribadat</b> menurut agama/kepercayaannya.', tip: 'Clue: dasar Ketuhanan, rumah ibadah, toleransi', tone: 'agama' }
            ]
          },
          {
            type: 'card',
            accent: 'gold',
            title: 'Uji Cepat Jebakan Pasal 28I vs 28J & 28D vs 27',
            badge: 'Trik Anti-Salah',
            badgeTone: 'hot',
            bullets: [
              '<b>Hak Non-Derogable (Pasal 28I ayat 1) — 7 Hak Kebal:</b> <i>Hidup · Tak Disiksa · Pikiran/Hati Nurani · Agama · Tak Diperbudak · Pribadi di Depan Hukum · Tak Dituntut Hukum Surut (Retroaktif)</i>. <b>Hati-hati:</b> Hak berpendapat, hak atas informasi (28F), dan hak milik (28H) <b>TIDAK</b> termasuk non-derogable — masih bisa dibatasi UU dalam kondisi tertentu (Pasal 28J ayat 2)!',
              '<b>Pasal 27 vs 28D:</b> Sama-sama soal hukum & kerja. Bedanya: <b>Pasal 27</b> membahas warga negara (ayat 1 hukum/pemerintahan, ayat 2 kerja layak, ayat 3 <b>bela negara</b>, ditambahkan pada Perubahan Kedua). <b>Pasal 28D</b> masuk Bab HAM (ayat 1 kepastian hukum adil, ayat 2 imbalan adil, ayat 4 <b>kewarganegaraan</b>).',
              '<b>Pasal 28E vs 29:</b> Jika soal menyorot <i>tanggung jawab negara menjamin kebebasan beribadat & dasar Ketuhanan YME</i> → <b>Pasal 29</b>. Jika menyorot <i>hak asasi individu memeluk agama / kebebasan hati nurani / berserikat</i> → <b>Pasal 28E</b>.'
            ],
            qa: {
              q: 'Seorang aktivis mengkritik kebijakan pemerintah dengan menyebarkan fitnah dan ajakan kekerasan. Ia berdalih memiliki kebebasan mutlak. Batasan konstitusional paling tepat untuk menilai tindakan tersebut adalah…',
              a: 'Pasal 28J ayat (1) dan ayat (2) UUD 1945',
              fast: 'Setiap kali soal bicara <b>"kebebasan tidak boleh melanggar hak orang lain / ketertiban umum / dibatasi UU"</b> → <b>langsung pilih Pasal 28J</b>! (Huruf J = <b>Jaga Batas</b>).'
            }
          }
        ]
      },

      /* 2. PETA LENGKAP PASAL UUD 1945 BAB I – XVI */
      {
        id: 'twk-peta-uud',
        num: '2',
        title: 'Peta Lengkap Pasal UUD 1945 (Bab I–XVI) & Amandemen I–IV',
        subtitle: 'Semua pasal yang sering keluar di CAT BKN dalam satu tabel bersih + diagram amandemen & lembaga negara.',
        cols: 1,
        blocks: [
          {
            type: 'visual',
            img: 'img/twk-amandemen-uud.svg',
            caption: 'Ringkasan 4 Kali Amandemen UUD 1945 (1999, 2000, 2001, 2002)'
          },
          {
            type: 'visual',
            svgDiagram: 'twkLembaga',
            caption: 'Struktur Lembaga Negara Pasca-Amandemen (Tidak Ada Lembaga Tertinggi Negara — Semua Sejajar Checks & Balances)'
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Tabel Induk Pasal UUD 1945 yang Paling Sering Keluar',
            badge: 'High Yield',
            badgeTone: 'twk',
            table: {
              headers: ['Pasal', 'Isi Inti (Ringkas & Akurat)', 'Trik Hafal / Jebakan'],
              rows: [
                ['<b>Pasal 1</b>', '(1) Negara kesatuan berbentuk <b>Republik</b>; (2) Kedaulatan rakyat menurut UUD; (3) <b>Negara hukum</b>.', 'Bukan lagi kedaulatan di tangan MPR!'],
                ['<b>Pasal 2–3</b>', '<b>MPR</b> = DPR + DPD, sidang min. 1× dalam 5 thn. Wewenang: ubah/tetapkan UUD, lantik & berhentikan Presiden/Wapres menurut UUD.', 'MPR tidak lagi membuat GBHN & tidak memilih Presiden.'],
                ['<b>Pasal 6A</b>', 'Presiden dipilih langsung sepasang; menang &gt;50% suara + min. 20% di &gt;½ provinsi.', 'Jika tak tercapai → putaran ke-2 dua pasangan teratas.'],
                ['<b>Pasal 7, 7A–7C</b>', '<b>7:</b> 5 thn, maks. 1× pilih kembali. <b>7A:</b> alasan pemberhentian. <b>7B:</b> alur DPR → <b>MK (maks. 90 hari)</b> → MPR. <b>7C:</b> Presiden <b>tidak bisa</b> bubarkan DPR.', 'Urutan pemakzulan: <b>D-M-M</b> (DPR–MK–MPR).'],
                ['<b>Pasal 8</b>', 'Hanya Wapres kosong: sidang MPR ≤60 hari. Keduanya berhalangan tetap: Mendagri, Menlu, Menhan menjadi pelaksana tugas bersama dan MPR bersidang ≤30 hari.', 'Pisahkan pelaksana tugas dari <b>tenggat sidang MPR</b>.'],
                ['<b>Pasal 11 &amp; 13</b>', '<b>11:</b> Perang/damai/perjanjian besar → <b>persetujuan DPR</b>. <b>13:</b> Angkat/terima duta → <b>pertimbangan DPR</b>.', 'Beda kata: perang = <i>persetujuan</i>; duta = <i>pertimbangan</i>.'],
                ['<b>Pasal 14</b>', '<b>Grasi &amp; Rehabilitasi</b> → pertimbangan <b>MA</b>. <b>Amnesti &amp; Abolisi</b> → pertimbangan <b>DPR</b>.', '<b>G-R = MA</b> (Gara-gara MA); <b>A-A = DPR</b> (AA ke DPR).'],
                ['<b>Pasal 18, 18A–B</b>', 'Pemda, otonomi seluas-luasnya, kepala daerah demokratis; daerah khusus/istimewa &amp; masyarakat adat.', 'Ada 4 daerah khusus/istimewa: Aceh, Jakarta, DIY, Papua.'],
                ['<b>Pasal 20 &amp; 20A</b>', '<b>20:</b> RUU sah otomatis jika <b>30 hari</b> tak disahkan Presiden. <b>20A:</b> Fungsi <b>LA-A-P</b> (Legislasi, Anggaran, Pengawasan); Hak <b>I-A-MP</b> (Interpelasi, Angket, Menyatakan Pendapat).', 'Interpelasi = minta keterangan; Angket = menyelidiki.'],
                ['<b>Pasal 22</b>', '<b>Perppu</b> dalam kegentingan memaksa; wajib disetujui DPR di sidang berikutnya (ditolak → dicabut).', 'Syarat objektif: putusan MK 138/PUU-VII/2009.'],
                ['<b>Pasal 22C–22D</b>', '<b>DPD:</b> jumlah tiap provinsi sama, total <b>≤ ⅓ DPR</b>; usul/bahas RUU otda, pemekaran, SDA, pusat-daerah; pertimbangan APBN/pajak/pendidikan/agama.', 'DPD <b>tidak</b> bisa mengesahkan UU sendiri.'],
                ['<b>Pasal 22E</b>', 'Pemilu tiap 5 thn, asas <b>Luber Jurdil</b>. Peserta DPR/DPRD = parpol; DPD = perseorangan. Penyelenggara: KPU.', 'Pilkada tidak diatur eksplisit di 22E (diatur Ps. 18 ayat 4).'],
                ['<b>Pasal 23, 23A–G</b>', '<b>23:</b> APBN. <b>23A:</b> pajak diatur UU. <b>23D:</b> Bank Sentral. <b>23E–G:</b> <b>BPK</b> (lapor ke DPR, DPD, DPRD; anggota dipilih DPR pertimbangan DPD).', 'Pemeriksa keuangan negara = <b>BPK</b> (eksternal), bukan BPKP.'],
                ['<b>Pasal 24A–24C</b>', '<b>MA (24A):</b> kasasi &amp; uji aturan <i>di bawah UU</i> terhadap UU. <b>KY (24B):</b> usul hakim agung &amp; kode etik. <b>MK (24C):</b> uji <i>UU vs UUD</i>, sengketa lembaga, bubar parpol, PHPU, + putus pendapat DPR soal Presiden.', '<b>9 hakim MK</b> = 3 MA + 3 DPR + 3 Presiden.'],
                ['<b>Pasal 25A &amp; 26–27</b>', '<b>25A:</b> Negara kepulauan Nusantara. <b>26:</b> WNI. <b>27:</b> (1) hukum, (2) kerja layak, (3) <b>bela negara</b>.', 'Bela negara = Ps. 27(3) (hak+kewajiban) &amp; Ps. 30(1) (hankam).'],
                ['<b>Pasal 30</b>', '<b>Hankamrata</b>; <b>TNI</b> (pertahanan kedaulatan); <b>Polri</b> (keamanan, ketertiban, penegakan hukum).', 'TNI = pertahanan; Polri = kamtibmas.'],
                ['<b>Pasal 31–32</b>', '<b>31:</b> Wajib pendidikan dasar dibiayai pemerintah; anggaran pendidikan <b>min. 20%</b> APBN &amp; APBD. <b>32:</b> Kebudayaan nasional &amp; bahasa daerah.', 'Ingat angka keramat: <b>20%</b>.'],
                ['<b>Pasal 33–34</b>', '<b>33:</b> Kekeluargaan, cabang produksi penting &amp; bumi-air-SDA dikuasai negara. <b>34:</b> Fakir miskin/anak terlantar, jaminan sosial, fasilitas kesehatan.', 'Demokrasi ekonomi = 33 ayat (4).'],
                ['<b>Pasal 35–36C</b>', '<b>35:</b> Bendera. <b>36:</b> Bahasa. <b>36A:</b> Garuda + Bhinneka Tunggal Ika. <b>36B:</b> Indonesia Raya.', 'Urutan: <b>Be-Ba-Ga-La</b> (Bendera, Bahasa, Garuda, Lagu).'],
                ['<b>Pasal 37</b>', 'Ubah UUD: usul <b>≥ ⅓</b> MPR, kuorum <b>≥ ⅔</b> MPR, setuju <b>sekurang-kurangnya 50% + 1</b> dari seluruh anggota MPR. <b>Bentuk NKRI tak dapat diubah</b>.', 'Hafal: <b>1/3 usul · 2/3 hadir · 50%+1 setuju</b>.']
              ]
            },
            svgDiagram: 'twkHakDanPemakzulan',
            qa: {
              q: 'Peraturan Pemerintah (PP) yang diduga bertentangan dengan Undang-Undang diajukan uji materiil (judicial review) kepada…',
              a: 'Mahkamah Agung (MA) — Pasal 24A ayat (1)',
              fast: 'Rumus 2 detik: <b>UU vs UUD → MK</b> (karena dua-duanya besar). <b>Aturan di bawah UU (PP/Perpres/Perda) vs UU → MA</b>.'
            }
          }
        ]
      },

      /* 3. PANCASILA & BUTIR PENGAMALAN */
      {
        id: 'twk-pancasila',
        num: '3',
        title: 'Pancasila: Beda Sila 1–5, Sejarah Perumusan & Ideologi Terbuka',
        subtitle: 'Cara cepat membedakan soal studi kasus antar-sila (terutama Sila 2 vs Sila 5 yang paling sering bikin bingung!).',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            span: 2,
            img: 'img/garuda-pancasila.png',
            caption: 'Garuda Pancasila: 17 bulu sayap · 8 ekor · 19 pangkal ekor · 45 leher = Proklamasi 17 Agustus 1945'
          },
          {
            type: 'card',
            span: 2,
            accent: 'twk',
            title: 'Kunci Anti-Tertukar Sila 1 sampai Sila 5',
            badge: 'Paling Sering',
            badgeTone: 'hot',
            table: {
              headers: ['Sila', 'Lambang', 'Kata Kunci Pengamalan', 'Contoh Jebakan'],
              rows: [
                ['<b>1 · Ketuhanan</b>', 'Bintang Emas', 'Toleransi antarumat, tidak memaksa agama, hormati ibadah.', 'Fokus pada keyakinan/ibadah, <i>bukan</i> sekadar tolong-menolong umum.'],
                ['<b>2 · Kemanusiaan</b>', 'Rantai (Kotak=L, Bulat=P)', 'Martabat manusia, <b>anti-diskriminasi, anti-perundungan, HAM, bantuan kemanusiaan/bencana</b>, sopan santun.', '<b>Sila 2</b> = rasa kemanusiaan/empati langsung ke <i>manusia sebagai individu</i>.'],
                ['<b>3 · Persatuan</b>', 'Pohon Beringin', 'Cinta tanah air, <b>produk dalam negeri</b>, rela berkorban, kepentingan bangsa di atas golongan, tidak separatisme/SARA.', 'Membeli produk UMKM lokal / gotong royong jaga persatuan → <b>Sila 3</b>.'],
                ['<b>4 · Kerakyatan</b>', 'Kepala Banteng', '<b>Musyawarah mufakat</b>, tidak memaksa kehendak, menerima hasil rapat/voting dengan lapang dada, akuntabilitas wakil rakyat.', 'Rapat memilih solusi bersama, meski beda pendapat → <b>Sila 4</b>.'],
                ['<b>5 · Keadilan Sosial</b>', 'Padi &amp; Kapas', '<b>Keseimbangan hak &amp; kewajiban</b>, tidak boros/hedonis, menghargai karya orang lain, <b>pemerataan kesejahteraan/fasilitas publik</b>.', '<b>Sila 5</b> = adil struktural, anti-pamer/anti-monopoli, kerja keras, hak-kewajiban!']
              ]
            },
            qa: {
              q: 'Seorang pejabat menolak menggunakan kendaraan dinas mewah dan memilih mengalihkan anggaran untuk perbaikan puskesmas desa terpencil serta tidak memamerkan kekayaan. Sikap tersebut paling mencerminkan…',
              a: 'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)',
              fast: 'Kata kunci <b>"tidak bergaya hidup mewah/boros, pemerataan fasilitas publik, keadilan anggaran"</b> = <b>Sila 5</b>! (Bila bantu korban gempa tanpa memandang suku = Sila 2).'
            }
          },
          {
            type: 'card',
            accent: 'twk',
            title: '3 Dimensi Ideologi Terbuka & Nilai Pancasila',
            bullets: [
              '<b>Realitas:</b> nilai hidup & nyata dari budaya bangsa sendiri (bukan impor).',
              '<b>Idealisme:</b> berisi cita-cita luhur yang memberi harapan masa depan.',
              '<b>Fleksibilitas (Pengembangan):</b> mampu menyesuaikan perkembangan zaman tanpa mengubah nilai dasar.',
              '<b>Nilai Dasar</b> (tetap, di Pembukaan) → <b>Nilai Instrumental</b> (UU, PP, kebijakan — bisa berubah) → <b>Nilai Praksis</b> (tindakan nyata sehari-hari).'
            ],
            mnemonic: '🧠 <b>Hafal cepat:</b> <b>R-I-F</b> (Realitas–Idealisme–Fleksibel) &amp; <b>D-I-P</b> (Dasar–Instrumental–Praksis).'
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Timeline Lahirnya Pancasila (1945)',
            bullets: [
              '<b>29 Mei 1945:</b> Muh. Yamin (usul lisan & tertulis).',
              '<b>31 Mei 1945:</b> Soepomo (negara integralistik).',
              '<b>1 Juni 1945:</b> Soekarno (pidato "Pancasila" — <b>Hari Lahir Pancasila</b>).',
              '<b>22 Juni 1945:</b> Panitia Sembilan → <b>Piagam Jakarta</b>.',
              '<b>18 Agustus 1945:</b> PPKI mengesahkan UUD 1945 & mengubah 7 kata sila ke-1 menjadi <i>"Ketuhanan Yang Maha Esa"</i>.'
            ],
            trap: '⚠️ Jangan tertukar: <b>1 Juni</b> = Hari <i>Lahir</i> Pancasila; <b>1 Oktober</b> = Hari <i>Kesaktian</i> Pancasila (mengenang G30S/PKI).'
          }
        ]
      },

      /* 4. NKRI, BHINNEKA & OTONOMI DAERAH */
      {
        id: 'twk-nkri-otda',
        num: '4',
        title: 'NKRI, Wilayah Laut, Bhinneka, Otonomi Daerah & Hierarki Peraturan',
        subtitle: 'Poin-poin hafalan visual yang langsung mengunci jawaban di subtes Empat Konsensus Kebangsaan & NKRI.',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            svgDiagram: 'twkZonaLaut',
            caption: 'Ketiga batas diukur dari garis pangkal. Zona tambahan dan ZEE dapat bertumpang tindih.'
          },
          {
            type: 'visual',
            svgDiagram: 'twkHierarki',
            caption: 'Hierarki Peraturan Perundang-undangan (UU No. 12 Tahun 2011)'
          },
          {
            type: 'card',
            accent: 'twk',
            title: '6 Urusan Absolut Pemerintah Pusat (UU 23/2014)',
            badge: 'Trik POLHUK-MON-AG',
            badgeTone: 'hot',
            core: 'Pemerintah daerah <b>TIDAK BOLEH</b> mengurus 6 urusan absolut pusat ini:',
            bullets: [
              '<b>1. Politik Luar Negeri</b>',
              '<b>2. Pertahanan</b>',
              '<b>3. Keamanan</b>',
              '<b>4. Yustisi (Peradilan/Hukum)</b>',
              '<b>5. Moneter &amp; Fiskal Nasional</b>',
              '<b>6. Agama</b>'
            ],
            mnemonic: '🧠 <b>Singkatan:</b> <b>PO-PER-KE-YUS-MON-AG</b> (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, Agama).',
            qa: {
              q: 'Sebuah Pemda ingin menetapkan mata uang daerah sendiri dan mengatur aturan hukum pidana khusus di luar KUHP. Kewenangan mana yang dilanggar?',
              a: 'Urusan Pemerintahan Absolut (Moneter & Yustisi) milik Pemerintah Pusat',
              fast: 'Cek daftar <b>PO-PER-KE-YUS-MON-AG</b> → langsung coret semua opsi daerah!'
            }
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Wawasan Nusantara & 3 Batas Laut Penting',
            bullets: [
              '<b>Deklarasi Djuanda (13 Des 1957):</b> laut antarpulau bukan pemisah, melainkan <b>penghubung</b> (negara kepulauan).',
              '<b>Laut Teritorial (12 mil):</b> kedaulatan penuh (udara, laut, dasar laut) + hak lintas damai asing.',
              '<b>Zona Tambahan (24 mil):</b> penegakan aturan bea cukai, fiskal, imigrasi, sanitasi.',
              '<b>ZEE (200 mil):</b> <b>hak berdaulat</b> (ekonomi/SDA laut & ikan), kapal asing bebas bernavigasi.',
              '<b>Bhinneka Tunggal Ika:</b> dari kitab <i>Sutasoma</i> karya Mpu Tantular (Majapahit).'
            ],
            trap: '⚠️ Bedakan: di Teritorial = <b>kedaulatan penuh</b>; di ZEE = <b>hak berdaulat (eksplorasi ekonomi)</b>.'
          }
        ]
      },

      /* 5. BELA NEGARA & NASIONALISME */
      {
        id: 'twk-bela-negara',
        num: '5',
        title: 'Bela Negara, Nasionalisme, & Sejarah Pergerakan',
        subtitle: 'Membedakan 5 nilai dasar bela negara, ancaman militer vs nonmiliter, serta tonggak penting nasionalisme.',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            img: 'img/twk-bela-negara-nilai.svg',
            caption: '5 Nilai Dasar Bela Negara (UU No. 23 Tahun 2019 tentang PSDN)'
          },
          {
            type: 'visual',
            img: 'img/twk-pergerakan-nasional.svg',
            caption: 'Tonggak Pergerakan Nasional: Budi Utomo (1908) → Sumpah Pemuda (1928) → Proklamasi (1945)'
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Beda Nasionalisme, Patriotisme, Chauvinisme & Bela Negara',
            table: {
              headers: ['Istilah', 'Arti Singkat', 'Contoh Sikap'],
              rows: [
                ['<b>Nasionalisme</b>', 'Cinta bangsa &amp; tanah air + setara antarbangsa.', 'Pakai produk lokal, bangga budaya sendiri tanpa merendahkan negara lain.'],
                ['<b>Patriotisme</b>', 'Semangat <b>rela berkorban</b> untuk bangsa.', 'Tenaga medis bertugas di daerah bencana, TNI jaga perbatasan.'],
                ['<b>Chauvinisme</b>', 'Cinta berlebihan sampai <b>merendahkan bangsa lain</b> (negatif!).', 'Menganggap ras/negaranya paling unggul dan memusuhi bangsa lain.'],
                ['<b>Bela Negara</b>', 'Sikap &amp; perilaku dijiwai kecintaan NKRI sesuai profesi (UU 23/2019).', 'ASN melayani bersih, atlet berprestasi, warga lawan hoaks/narkoba.']
              ]
            },
            qa: {
              q: 'Seorang ASN di bidang TI menambal celah keamanan server layanan publik dari serangan siber asing. Ini termasuk wujud bela negara terhadap ancaman…',
              a: 'Ancaman nonmiliter (dimensi teknologi informasi / siber)',
              fast: 'Tak pakai senjata api/pasukan bersenjata? → <b>Nonmiliter</b>. Komponen pertahanan: TNI = <b>Utama</b>, Komcad/SDM = <b>Cadangan</b>, kementerian/masyarakat = <b>Pendukung</b>.'
            }
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Tonggak Sejarah dan Dampaknya',
            bullets: [
              '<b>Organisasi pergerakan:</b> Budi Utomo menjadi salah satu tonggak perjuangan terorganisasi.',
              '<b>Sumpah Pemuda:</b> identitas daerah dihimpun dalam komitmen satu tanah air, bangsa, dan bahasa persatuan.',
              '<b>Proklamasi:</b> bangsa Indonesia menyatakan kemerdekaan dan kemudian membangun perangkat negara.',
              '<b>Pertempuran Surabaya:</b> perlawanan masyarakat menjadi contoh partisipasi dalam mempertahankan kemerdekaan.',
              '<b>Linggarjati (1946):</b> de facto Jawa, Madura, Sumatra. <b>Renville (1948):</b> Garis Van Mook. <b>Roem-Royen (1949):</b> kembali ke Yogya. <b>KMB (1949):</b> pengakuan kedaulatan RIS.'
            ],
            mnemonic: '🧠 Urutan perjanjian: <b>Li-Ren-Ro-KMB</b> (Linggarjati → Renville → Roem-Royen → KMB).'
          }
        ]
      },

      /* 6. INTEGRITAS, ANTIKORUPSI & BERAKHLAK */
      {
        id: 'twk-integritas',
        num: '6',
        title: 'Integritas, 9 Nilai KPK, & Pembeda Suap vs Gratifikasi vs Pemerasan',
        subtitle: 'Bedakan bentuk pemberian, benturan kepentingan, dan tindak lanjut ketika bukti sudah terverifikasi.',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            img: 'img/twk-pembeda-korupsi.svg',
            caption: 'Beda Suap, Gratifikasi, dan Pemerasan (UU Tipikor No. 31/1999 jo. 20/2001)'
          },
          {
            type: 'visual',
            img: 'img/twk-kpk-9-nilai.svg',
            caption: '9 Nilai Antikorupsi KPK: JU-PE-MA-DI-TA-KE-SE-BE-RA'
          },
          {
            type: 'card',
            span: 2,
            accent: 'twk',
            title: 'Tabel 3 Detik: Suap vs Gratifikasi vs Pemerasan vs Benturan Kepentingan',
            table: {
              headers: ['Jenis', 'Ciri Khas (Siapa yang Aktif?)', 'Contoh Soal', 'Tindakan Wajib ASN'],
              rows: [
                ['<b>Suap</b>', 'Cari pemberian atau janji yang bertujuan memengaruhi tindakan pejabat.', 'Kontraktor menjanjikan imbalan agar menang tender.', 'Tolak dan gunakan jalur pelaporan resmi.'],
                ['<b>Gratifikasi</b>', 'Periksa hubungan pemberian dengan jabatan dan apakah berlawanan dengan kewajiban atau tugas.', 'Pemasok mengirim paket kepada penilai yang sedang bertugas.', 'Tolak penerimaan yang wajib ditolak. Jika terlanjur diterima, ikuti pelaporan resmi. Rujukan Peraturan KPK 2/2019 jo. 1/2026.'],
                ['<b>Pemerasan</b>', 'Pejabat <b>aktif memaksa</b>/mengancam warga membayar agar urusan lancar.', 'Petugas minta "uang pelicin" jika tidak berkas ditahan.', 'Bisa menjerat pejabat langsung (Ps. 12e).'],
                ['<b>Benturan Kepentingan</b>', 'Pejabat punya <b>kepentingan pribadi/keluarga</b> yang memengaruhi objektivitas.', 'Ketua panitia tender ikut menilai perusahaan milik adiknya.', 'Wajib ungkap (declare) &amp; <b>mundur dari pengambilan keputusan</b>.']
              ]
            },
            mnemonic: '🧠 <b>9 Nilai KPK — "JUMAT KERJA BERANI" / JU-PE-MA-DI-TA-KE-SE-BE-RA:</b> <i>Jujur · Peduli · Mandiri · Disiplin · Tanggung jawab · Kerja keras · Sederhana · Berani · Adil</i>.',
            qa: {
              q: 'Seorang anggota tim sudah memberi skor sebelum mengetahui bahwa salah satu perusahaan peserta milik kerabatnya. Pedoman mewajibkan pengalihan dan peninjauan ulang. Apa tindak lanjutnya?',
              a: 'Ungkapkan hubungan, jaga catatan skor, dan minta penilaian ulang oleh pengganti.',
              fast: 'Karena penilaian sudah dimulai, pengalihan tugas saja belum memperbaiki skor sementara. Ikuti peninjauan ulang yang diminta pedoman.'
            }
          }
        ]
      },

      /* 7. BAHASA INDONESIA & EYD V */
      {
        id: 'twk-bahasa',
        num: '7',
        title: 'Bahasa Indonesia: Kalimat Efektif, Paragraf, & EYD V',
        subtitle: 'Cepat cari ide pokok dan deteksi kesalahan ejaan/kalimat tanpa membaca ulang 3 kali.',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            img: 'img/twk-jenis-paragraf.svg',
            caption: 'Letak Kalimat Utama: Deduktif (awal) · Induktif (akhir) · Campuran (awal+akhir) · Ineratif (tengah)'
          },
          {
            type: 'card',
            accent: 'twk',
            title: 'Checklist EYD V & Kalimat Efektif',
            bullets: [
              '<b>Imbuhan vs Kata Depan "di":</b> <b>disambung</b> jika kata kerja pasif (<i>dibaca, ditulis</i>); <b>dipisah</b> jika tempat/arah/waktu (<i>di rumah, di atas, di sana</i>).',
              '<b>Huruf Kapital:</b> nama jabatan <i>diikuti nama</i> = kapital (<i>Presiden Soekarno</i>); tanpa nama = kecil (<i>seorang presiden</i>). Geografi diikuti nama = kapital (<i>Sungai Musi</i>), tapi jenis/bukan nama = kecil (<i>garam inggris, gula jawa</i>).',
              '<b>Penalaran bacaan:</b> tandai siapa, periode, dan indikatornya. Periksa adanya pembanding sebelum menyatakan satu sebab atau melakukan generalisasi.',
              '<b>Tanda Koma:</b> wajib sebelum <i>tetapi, melainkan, sedangkan</i>; tidak dipakai sebelum <i>bahwa, karena</i> (di tengah).'
            ]
          },
          {
            type: 'card',
            span: 2,
            accent: 'gold',
            title: '5 Syarat Kalimat Efektif (Deteksi Cepat 5 Detik!)',
            bullets: [
              '<b>1. Hemat kata (Anti-pleonasme):</b> coret "agar supaya", "para hadirin sekalian", "sangat ... sekali", "naik ke atas", "saling tolong-menolong".',
              '<b>2. Punya Subjek + Predikat jelas:</b> kalimat yang diawali <i>"Bagi/Dalam/Untuk/Kepada..."</i> sebelum predikat sering kehilangan Subjek!',
              '<b>3. Sejajar (Paralel):</b> imbuhan harus sejenis — <i>"memilah, mencuci, dan <b>menjemur</b>"</i> (bukan <i>"dan penjemuran"</i>).',
              '<b>4. Logis &amp; tidak bermakna ganda (taksa):</b> hindari <i>"Waktu dan tempat kami persilakan"</i> → yang tepat <i>"Bapak/Ibu kami persilakan"</i>.',
              '<b>5. Konjungsi intrakalimat vs antarkalimat:</b> <i>"Sedangkan/Sehingga/Tetapi"</i> <b>tidak boleh</b> di awal kalimat; gunakan <i>"Namun,/Oleh karena itu,/Selain itu,"</i> diikuti koma.'
            ],
            qa: {
              q: 'Perbaikan kalimat tidak efektif: "Bagi seluruh peserta ujian agar supaya memasuki ruangan karena waktu sudah dimulai."',
              a: '"Seluruh peserta ujian diharapkan memasuki ruangan karena ujian sudah dimulai."',
              fast: 'Hapus <b>"Bagi"</b> (agar Subjek muncul), hapus <b>"supaya"</b> (pleonasme), dan ganti kata tidak logis ("waktu dimulai" → "ujian dimulai").'
            }
          },
          {
            type: 'card',
            span: 2,
            accent: 'twk',
            title: 'Bukti dan batas simpulan',
            qa: {
              q: 'Laporan menyebut waktu tunggu turun di tiga kantor uji coba. Laporan tidak menyebut hasil kantor lain. Simpulan apa yang didukung?',
              a: 'Waktu tunggu turun di tiga kantor yang diuji.',
              fast: 'Pertahankan cakupan yang disebut teks. Data itu belum membuktikan hasil semua kantor atau penyebab penurunannya. Acuan kompetensi KepmenPANRB 674/2026, Lampiran I F.1.a.5.'
            }
          }
        ]
      }
    ]
  };
})();
