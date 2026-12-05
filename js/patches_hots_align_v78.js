/* ==========================================================================
   v78: HOTS Upgrade & Penyelarasan Ketat Materi ↔ Soal Kuis Tiap Step
   Dimuat SETELAH seluruh db_*.js & materi*.js dan SEBELUM patches_quality_v58.js.
   1) Menulis ulang 30 soal template hafalan UUD (SKD-TWK-0033..0108) menjadi kasus
      penalaran konstitusional HOTS CAT BKN dengan opsi berimbang & fam tepat.
   2) Menyinkronkan & meningkatkan kualitas HOTS pada TWK, TIU, TKP & SKB yang
      sempat melenceng lintas-bab atau kurang dari 3 soal per langkah.
   3) Mempertahankan panjang array SKD_TKP === 315 & X69 (6 TWK, 12 TKP) secara utuh
      memakai pemetaan fam & kuis inline langkah (st.quiz / tipsQuiz).
   ========================================================================== */
(function () {
  if (window.__patchesHotsAlignV78) return;
  window.__patchesHotsAlignV78 = 1;

  var DB = window.MASTER_DB || {};
  var M = window.MATERI || [];
  var Q_MAP = {};
  Object.keys(DB).forEach(function (b) {
    (DB[b] || []).forEach(function (q) { if (q && q.id) Q_MAP[q.id] = q; });
  });

  function rewriteQ(id, patch) {
    var q = Q_MAP[id];
    if (!q) return;
    Object.keys(patch).forEach(function (k) { q[k] = patch[k]; });
    if (patch.scores) q.scores = patch.scores.slice();
    else if (patch.ans !== undefined || patch.options !== undefined) {
      var a = typeof q.ans === 'number' ? q.ans : 0;
      q.scores = (q.options || []).map(function (_, i) { return i === a ? 5 : 0; });
    }
  }
  function tagQ(ids, fam, subOpt) {
    ids.forEach(function (id) {
      var q = Q_MAP[id];
      if (!q) return;
      if (fam !== undefined) q.fam = fam;
      if (subOpt) q.sub = subOpt;
    });
  }
  function addQ(bucket, q) {
    if (Q_MAP[q.id]) return;
    if (!q.examType) q.examType = bucket.indexOf('SKB') === 0 ? 'SKB' : 'SKD';
    if (!q._pack) q._pack = 'patches_hots_align_v78';
    if (!q._packSeq) q._packSeq = 900;
    if (!Array.isArray(q.scores)) {
      var a = typeof q.ans === 'number' ? q.ans : 0;
      q.scores = (q.options || []).map(function (_, i) { return i === a ? 5 : 0; });
    }
    if (!DB[bucket]) DB[bucket] = [];
    DB[bucket].push(q);
    Q_MAP[q.id] = q;
  }
  function byTopic(id) {
    for (var i = 0; i < M.length; i++) if (M[i].id === id) return M[i];
    return null;
  }
  function findSec(m, titleRe) {
    if (!m || !Array.isArray(m.sections)) return null;
    for (var i = 0; i < m.sections.length; i++) {
      if (titleRe.test(m.sections[i].title || '')) return m.sections[i];
    }
    return null;
  }
  function addInlineQuiz(topicId, titleRe, items, replace) {
    var m = byTopic(topicId);
    var s = findSec(m, titleRe);
    if (!s) return;
    s.quiz = replace ? items.slice() : (s.quiz || []).concat(items);
  }
  function setTipsQuiz(topicId, items) {
    var m = byTopic(topicId);
    if (m) m.tipsQuiz = items.slice();
  }

  /* ========================================================================
     1. REWRITE 30 SOAL TEMPLATE HAFALAN UUD -> KASUS PENALARAN HOTS BKN
     ======================================================================== */
  var TWK_UUD_HOTS = {
    'SKD-TWK-0033': {
      fam: 'twk-uud-pasal1-3', level: 'HOTS', ans: 2,
      q: 'Pasca Perubahan Ketiga UUD NRI Tahun 1945, DPR tidak dapat dijatuhkan Presiden dan sebaliknya Presiden tidak dapat membekukan DPR, serta MK berwenang membatalkan UU yang bertentangan dengan konstitusi. Pergeseran supremasi dari MPR menjadi supremasi konstitusi ini berakar pada perubahan norma...',
      options: [
        'A. Pasal 1 ayat (1) yang mengubah bentuk kesatuan menjadi federasi berimbang secara terbatas',
        'B. Pasal 3 ayat (2) tentang kewajiban MPR menyusun Garis-Garis Besar Haluan Negara tiap lima tahun',
        'C. Pasal 1 ayat (2) bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD',
        'D. Pasal 2 ayat (3) agar seluruh putusan MPR ditetapkan lewat persetujuan tertulis Presiden',
        'E. Pasal 7C yang menempatkan Presiden di bawah pengawasan administratif penuh pimpinan DPR'
      ],
      trick: 'Kedaulatan rakyat tidak lagi berpusat mutlak di MPR, melainkan dijalankan menurut UUD.',
      explanation: 'Pasal 1 ayat (2) hasil Amandemen III menghapus monopoli MPR sebagai pelaksana penuh kedaulatan rakyat. Kedaulatan dijalankan oleh seluruh lembaga negara sesuai pembagian kewenangan UUD (checks and balances).'
    },
    'SKD-TWK-0034': {
      fam: 'twk-uud-pasal1-3', level: 'HOTS', ans: 1,
      q: 'Dalam sebuah simposium hukum tata negara, peserta mempertanyakan alasan rakyat kini dapat memilih langsung pasangan Presiden serta mengajukan uji materiil UU ke Mahkamah Konstitusi apabila hak konstitusionalnya dilanggar. Kedua mekanisme ini merupakan konsekuensi langsung dari rumusan Pasal 1 ayat (2) UUD NRI Tahun 1945 karena...',
      options: [
        'A. MPR berwenang mendelegasikan seluruh tugas peradilan tata usaha negara kepada lembaga independen daerah',
        'B. Kedaulatan rakyat dijalankan menurut aturan konstitusi sehingga setiap kekuasaan dibatasi mekanisme hukum',
        'C. Presiden diberi kewenangan mutlak menetapkan Peraturan Pemerintah Pengganti Undang-Undang kapan pun',
        'D. Dewan Perwakilan Daerah memperoleh hak veto penuh atas seluruh rancangan undang-undang APBN nasional',
        'E. Utusan golongan dalam struktur MPR berfungsi sebagai penjaga hak pilih langsung seluruh warga negara'
      ],
      trick: 'Hubungkan prinsip kedaulatan rakyat menurut UUD dengan pembatasan kekuasaan.',
      explanation: 'Karena Pasal 1 ayat (2) menegaskan kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD, rakyat menyalurkan mandatnya langsung lewat pemilu (Pasal 6A, 22E) sekaligus dilindungi mekanisme konstitusional MK (Pasal 24C).'
    },
    'SKD-TWK-0037': {
      fam: 'twk-uud-pasal1-3', level: 'HOTS', ans: 4,
      q: 'Seorang mahasiswa meneliti perbedaan legitimasi MPR sebelum dan sesudah Amandemen IV UUD NRI Tahun 1945. Ia menyimpulkan bahwa seluruh kursi MPR saat ini diisi melalui proses pemilihan umum yang demokratis tanpa kursi pengangkatan golongan tertentu. Kesimpulan tersebut paling tepat dijelaskan oleh ketentuan...',
      options: [
        'A. Pasal 3 ayat (1) yang mewajibkan anggota DPR dan DPD tunduk penuh pada haluan pembangunan eksekutif',
        'B. Pasal 22C ayat (2) yang membatasi jumlah anggota DPD lebih dari setengah jumlah anggota DPR RI',
        'C. Pasal 19 ayat (2) yang menggabungkan perwakilan partai politik dengan utusan kelompok fungsional daerah',
        'D. Pasal 16 tentang pembentukan lembaga pertimbangan negara sebagai unsur tetap dalam keanggotaan MPR',
        'E. Pasal 2 ayat (1) bahwa MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilu'
      ],
      trick: 'Pasal 2(1) pasca-Amandemen IV: MPR = anggota DPR + anggota DPD hasil pemilu.',
      explanation: 'Amandemen IV mengubah Pasal 2 ayat (1) sehingga unsur utusan golongan/pengangkatan dihapus; seluruh anggota MPR berasal dari anggota DPR dan anggota DPD yang sama-sama dipilih langsung lewat pemilu.'
    },
    'SKD-TWK-0038': {
      fam: 'twk-uud-pasal1-3', level: 'HOTS', ans: 0,
      q: 'Ketika MPR hendak menyelenggarakan Sidang Paripurna untuk membahas usul perubahan pasal UUD 1945 sesuai Pasal 2 ayat (1), forum tersebut tidak lagi menyertakan wakil TNI/Polri maupun utusan golongan yang diangkat Presiden. Alasan filosofis perubahan susunan keanggotaan MPR menurut Pasal 2 ayat (1) adalah...',
      options: [
        'A. Memastikan seluruh anggota parlemen memiliki mandat elektoral langsung dari rakyat sebagai pemegang kedaulatan',
        'B. Mempercepat proses penyusunan Garis-Garis Besar Haluan Negara agar sejalan dengan program kerja kabinet',
        'C. Memusatkan seluruh fungsi legislasi nasional pada Dewan Perwakilan Daerah tanpa melibatkan DPR',
        'D. Menghapus sistem bikameral terbatas agar Indonesia berubah menjadi negara federal berdasarkan wilayah',
        'E. Memberikan hak suara ganda bagi presiden petahana dalam menentukan pelantikan kepala daerah provinsi'
      ],
      trick: 'Amandemen IV meniadakan kursi angkatan agar representasi MPR berbasis mandat pemilu.',
      explanation: 'Pasal 2 ayat (1) menjadikan MPR beranggotakan DPR (wakil politik) dan DPD (wakil daerah) yang seluruhnya dipilih melalui pemilu, sejalan dengan Pasal 1 ayat (2) mengenai kedaulatan rakyat.'
    },
    'SKD-TWK-0043': {
      fam: 'twk-uud-presiden-pemilu', level: 'HOTS', ans: 3,
      q: 'Dalam praktik legislasi nasional, meskipun DPR memegang kekuasaan membentuk undang-undang (Pasal 20 ayat 1), Pemerintah kerap memprakarsai RUU strategis seperti RUU APBN atau RUU Pengelolaan Keuangan Negara karena penguasaan data teknis birokrasi. Landasan konstitusional hak Presiden mengajukan RUU kepada DPR tersebut ialah...',
      options: [
        'A. Pasal 22 ayat (1) sebagai bentuk hak prerogatif Presiden mengeluarkan dekrit darurat tanpa persetujuan DPR',
        'B. Pasal 5 ayat (2) karena setiap undang-undang dapat disahkan cukup melalui Peraturan Pemerintah terlebih dahulu',
        'C. Pasal 7C yang melarang Presiden membatalkan RUU inisiatif rakyat setelah dibahas pada rapat paripurna',
        'D. Pasal 5 ayat (1) yang menjamin hak Presiden mengajukan rancangan undang-undang untuk dibahas bersama DPR',
        'E. Pasal 20 ayat (5) yang meniadakan peran DPR apabila Presiden memandang suatu kebijakan bersifat sangat mendesak'
      ],
      trick: 'Bedakan 5(1) hak Presiden mengajukan RUU vs 5(2) menetapkan PP untuk menjalankan UU.',
      explanation: 'Pasal 5 ayat (1) menegaskan Presiden berhak mengajukan RUU kepada DPR, mencerminkan pembagian kekuasaan kolaboratif dalam sistem presidensial Indonesia.'
    },
    'SKD-TWK-0044': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 2,
      q: 'Sebuah RUU inisiatif Pemerintah yang diajukan berdasarkan Pasal 5 ayat (1) UUD NRI Tahun 1945 telah disetujui bersama oleh DPR dan Presiden dalam rapat paripurna. Namun, setelah 30 hari tidak kunjung ditandatangani Presiden. Berdasarkan keterkaitan Pasal 5 ayat (1) dan Pasal 20 ayat (5), status hukum RUU tersebut adalah...',
      options: [
        'A. Gugur demi hukum dan tidak boleh diajukan kembali dalam masa persidangan yang sama di DPR',
        'B. Dikembalikan kepada Mahkamah Konstitusi untuk memperoleh fatwa persetujuan eksekutif secara khusus',
        'C. Sah menjadi undang-undang sejak lewat tenggang waktu 30 hari dan wajib segera diundangkan',
        'D. Berubah status menjadi Peraturan Pemerintah Pengganti Undang-Undang atas keputusan rapat kabinet',
        'E. Wajib dibawa ke sidang paripurna MPR guna dimintakan pengesahan ulang dari anggota DPR dan DPD'
      ],
      trick: 'Pasal 20(5): RUU yang sudah disetujui bersama DPR–Presiden otomatis sah menjadi UU setelah 30 hari.',
      explanation: 'Setelah Presiden mengajukan RUU (Pasal 5 ayat 1) dan terjadi persetujuan bersama (Pasal 20 ayat 2), Pasal 20 ayat (5) mencegah kebuntuan administratif: lewat 30 hari tanpa pengesahan, RUU tetap sah menjadi UU.'
    },
    'SKD-TWK-0049': {
      fam: 'twk-uud-presiden-pemilu', level: 'HOTS', ans: 1,
      q: 'Dalam skenario kontingensi ketatanegaraan apabila Presiden dan Wakil Presiden berhalangan tetap secara bersamaan, UUD NRI Tahun 1945 mencegah kekosongan kekuasaan eksekutif tanpa memberi peluang kudeta militer atau pengambilan alih oleh ketua parlemen. Siapakah pelaksana tugas kepresidenan sementara menurut Pasal 8 ayat (3)?',
      options: [
        'A. Ketua MPR bersama Ketua DPR dan Ketua Mahkamah Agung secara kolektif sampai pemilu reguler berikutnya',
        'B. Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama maksimal 30 hari',
        'C. Panglima TNI, Kepala Kepolisian RI, serta Jaksa Agung selama masa transisi pemerintahan nasional',
        'D. Menteri Sekretaris Negara bersama Menteri Keuangan hingga pelantikan pejabat definitif oleh KPU',
        'E. Ketua DPR sebagai pelaksana tugas tunggal dengan kewenangan penuh menetapkan Peraturan Pemerintah'
      ],
      trick: 'Ingat Triumvirat Pasal 8(3): Menlu + Mendagri + Menhan (maks 30 hari sebelum MPR memilih pengganti).',
      explanation: 'Pasal 8 ayat (3) menunjuk secara limitatif Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama menjadi pelaksana tugas kepresidenan sementara hingga MPR memilih pengganti paling lambat 30 hari.'
    },
    'SKD-TWK-0050': {
      fam: 'twk-uud-presiden-pemilu', level: 'HOTS', ans: 3,
      q: 'Apabila Presiden dan Wakil Presiden mangkat bersamaan dan triumvirat menteri menjalankan tugas kepresidenan sesuai Pasal 8 ayat (3) UUD NRI Tahun 1945, bagaimanakah mekanisme pengisian jabatan Presiden dan Wakil Presiden definitif hingga berakhirnya masa jabatan berjalan?',
      options: [
        'A. KPU langsung menyelenggarakan pemilihan umum ulang nasional dalam waktu paling lambat tiga bulan',
        'B. Ketiga menteri pelaksana tugas memilih dua tokoh senior dari Dewan Pertimbangan Presiden untuk dilantik MA',
        'C. DPR mengadakan uji kelayakan terhadap pimpinan fraksi peraih kursi terbanyak di parlemen nasional',
        'D. MPR menggelar sidang paling lambat 30 hari untuk memilih dari dua paket paslon peraih suara terbanyak sebelumnya',
        'E. Mahkamah Konstitusi menetapkan pasangan peraih suara peringkat kedua pada pemilu terakhir secara otomatis'
      ],
      trick: 'Pasal 8(3): MPR memilih pengganti dalam 30 hari dari 2 paslon suara terbanyak pemilu sebelumnya.',
      explanation: 'Pasal 8 ayat (3) menjaga legitimasi pemilu sebelumnya: parpol/gabungan parpol pengusung paslon juara 1 dan juara 2 mengusulkan paslonnya untuk dipilih MPR selambat-lambatnya 30 hari.'
    },
    'SKD-TWK-0053': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 0,
      q: 'Presiden hendak mengangkat duta besar RI untuk negara sahabat sekaligus menerima surat kepercayaan duta besar negara asing di Jakarta. Berbeda dengan keputusan menyatakan perang atas negara lain yang mewajibkan "persetujuan DPR", ketentuan Pasal 13 ayat (2) dan (3) UUD NRI Tahun 1945 menegaskan peran DPR berupa...',
      options: [
        'A. Memberikan pertimbangan diplomatik yang diperhatikan Presiden sebelum penempatan atau penerimaan duta',
        'B. Melakukan pemungutan suara penolakan mutlak yang otomatis menggugurkan hak prerogatif eksekutif',
        'C. Menunjuk langsung daftar calon diplomat karier kementerian tanpa melibatkan Menteri Luar Negeri',
        'D. Meminta fatwa hukum Mahkamah Agung atas keabsahan rekam jejak seluruh duta besar negara sahabat',
        'E. Menyetujui seluruh perjanjian bilateral terlebih dahulu sebelum surat kepercayaan diplomatik diterima'
      ],
      trick: 'Bedakan: Pasal 11 (perang/damai) = PERSETUJUAN DPR; Pasal 13 (duta) = PERTIMBANGAN DPR.',
      explanation: 'Pasal 13 ayat (2) dan (3) mewajibkan Presiden memperhatikan pertimbangan DPR saat mengangkat duta dan menerima penempatan duta negara lain, sebagai check and balance lunak tanpa menyandera prerogatif luar negeri Presiden.'
    },
    'SKD-TWK-0054': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 4,
      q: 'Mengapa konstitusi mengatur mekanisme pelibatan DPR dalam pengangkatan duta (Pasal 13 ayat 2) dan pemberian amnesti/abolisi (Pasal 14 ayat 2), namun di sisi lain membedakan kewenangan memberi grasi/rehabilitasi dengan pertimbangan MA (Pasal 14 ayat 1)?',
      options: [
        'A. Agar DPR dapat memberhentikan duta besar serta hakim agung sewaktu-waktu melalui hak interpelasi',
        'B. Supaya kekuasaan yudikatif memegang kendali atas seluruh kebijakan luar negeri dan pertahanan negara',
        'C. Karena duta besar tidak bertanggung jawab kepada Presiden melainkan langsung melapor ke pimpinan DPR',
        'D. Untuk menggantikan peran Dewan Pertimbangan Agung dalam menafsirkan pasal perubahan konstitusi',
        'E. Untuk menyeimbangkan prerogatif Presiden lewat pertimbangan teknis yudisial (MA) dan politis-representatif (DPR)'
      ],
      trick: 'Grasi/Rehabilitasi menyentuh putusan pidana konkret (MA); Duta & Amnesti/Abolisi berdimensi politik-kenegaraan (DPR).',
      explanation: 'Amandemen UUD merasionalisasi hak prerogatif Presiden: urusan yudisial individual (grasi/rehabilitasi) meminta pertimbangan MA, sedangkan urusan representasi politik/diplomasi (duta Pasal 13, amnesti/abolisi Pasal 14(2)) meminta pertimbangan DPR.'
    },
    'SKD-TWK-0059': {
      level: 'HOTS', ans: 2,
      q: 'Dalam rapat kerja komisi, seorang menteri dikritik keras oleh mayoritas fraksi DPR terkait program ketahanan pangan sehingga beberapa anggota mengusulkan pergantian menteri tersebut secara sepihak lewat pemungutan suara DPR. Berdasarkan Pasal 17 ayat (2) UUD NRI Tahun 1945, sikap konstitusional yang tepat adalah...',
      options: [
        'A. Menteri wajib mengundurkan diri dalam 14 hari apabila mosi tidak percaya disetujui mayoritas anggota komisi',
        'B. Ketua DPR menerbitkan surat pemberhentian sementara menteri lalu mengajukan penggantinya ke MPR',
        'C. DPR hanya dapat menjalankan fungsi pengawasan dan rekomendasi karena pengangkatan serta pemberhentian menteri hak Presiden',
        'D. Mahkamah Konstitusi memutus apakah kinerja menteri tersebut telah melanggar garis politik anggaran tahun berjalan',
        'E. Menteri tetap bertanggung jawab secara kolektif kepada parlemen sebagaimana lazimnya dalam sistem kabinet parlementer'
      ],
      trick: 'Pasal 17(2): menteri diangkat dan diberhentikan oleh Presiden (ciri khas sistem presidensial, bukan parlementer).',
      explanation: 'Di Indonesia yang menganut sistem presidensial (Pasal 4 & Pasal 17 ayat 2), menteri adalah pembantu Presiden yang diangkat dan diberhentikan Presiden. DPR mengawasi dan memberi masukan kebijakan, bukan menjatuhkan menteri lewat mosi.'
    },
    'SKD-TWK-0060': {
      level: 'HOTS', ans: 0,
      q: 'Presiden merombak komposisi kabinet (reshuffle) pada pertengahan masa jabatannya dengan mengganti dua menteri teknis tanpa meminta persetujuan rapat paripurna DPR terlebih dahulu. Menurut Pasal 17 ayat (2) UUD NRI Tahun 1945, tindakan Presiden tersebut dinilai sah secara konstitusional karena...',
      options: [
        'A. Menteri berada dalam garis pertanggungjawaban langsung kepada Presiden sebagai pemegang kekuasaan pemerintahan',
        'B. Reshuffle kabinet tergolong hal ihwal kegentingan memaksa sehingga cukup diputuskan melalui Perppu eksekutif',
        'C. Pasal 17 ayat (2) mewajibkan pergantian menteri dilakukan setiap dua setengah tahun sekali secara berkala',
        'D. Presiden tidak memerlukan koordinasi dengan Dewan Perwakilan Rakyat dalam bidang apa pun termasuk RUU APBN',
        'E. Setiap menteri hanya dipilih oleh Dewan Pertimbangan Presiden dan tidak terikat sumpah jabatan negara'
      ],
      trick: 'Sistem presidensial = menteri pembantu Presiden (Pasal 17), berbeda dari parlemen.',
      explanation: 'Pasal 17 ayat (2) menegaskan kewenangan Presiden mengangkat dan memberhentikan menteri karena kabinet bertanggung jawab kepada Presiden, menjaga stabilitas pemerintahan presidensial.'
    },
    'SKD-TWK-0065': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 4,
      q: 'Sebelum Perubahan Pertama tahun 1999, Pasal 5 ayat (1) naskah asli berbunyi "Presiden memegang kekuasaan membentuk undang-undang dengan persetujuan DPR", yang kerap melahirkan dominasi eksekutif (executive heavy). Mengapa pemindahan titik berat legislasi ke Pasal 20 ayat (1) menjadi tonggak penting reformasi konstitusi?',
      options: [
        'A. Karena setelah perubahan, DPR dapat mengesahkan seluruh RUU secara sepihak tanpa perlu persetujuan Presiden',
        'B. Karena Presiden tidak lagi memiliki kewenangan menetapkan Peraturan Pemerintah pelaksana undang-undang',
        'C. Karena DPD dan DPRD provinsi ikut memperoleh hak suara sah menentukan pengesahan seluruh RUU nasional',
        'D. Karena Mahkamah Agung menjadi lembaga tunggal yang menilai kelayakan politik naskah RUU sebelum paripurna',
        'E. Karena kekuasaan membentuk UU beralih ke DPR agar tercipta kontrol representatif serta keseimbangan legislatif-eksekutif'
      ],
      trick: 'Amandemen I menggeser "Presiden pembuat UU" menjadi "DPR pemegang kekuasaan membentuk UU" (Pasal 20(1)).',
      explanation: 'Pasal 20 ayat (1) mengakhiri era executive heavy dengan menempatkan DPR sebagai pemegang kekuasaan membentuk UU, sambil tetap mensyaratkan pembahasan dan persetujuan bersama Presiden (Pasal 20 ayat 2).'
    },
    'SKD-TWK-0066': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 1,
      q: 'Sebuah rancangan undang-undang usulan DPR telah dibahas bersama Pemerintah dalam tingkat komisi, tetapi pada tingkat paripurna Presiden secara resmi menyatakan tidak menyetujuinya. Mengacu pada Pasal 20 ayat (2) dan (3) UUD NRI Tahun 1945 terkait mekanisme lanjutan Pasal 20 ayat (1), akibat konstitusionalnya ialah...',
      options: [
        'A. RUU tetap langsung berlaku otomatis setelah melewati batas waktu 30 hari kalender sejak rapat komisi',
        'B. RUU tidak mendapat persetujuan bersama sehingga tidak boleh diajukan lagi dalam persidangan DPR masa itu',
        'C. Presiden dapat memaksa DPR menyetujui draf alternatifnya dengan menerbitkan dekret pembubaran fraksi',
        'D. Ketua MPR mengambil alih pengesahan RUU dengan dukungan suara sekurang-kurangnya setengah anggota DPD',
        'E. Rancangan tersebut otomatis turun peringkat hierarki menjadi Peraturan Presiden sampai masa sidang selesai'
      ],
      trick: 'Pasal 20(2)-(3): persetujuan bersama mutlak; bila RUU ditolak tidak boleh diajukan lagi pada masa sidang itu.',
      explanation: 'Meskipun Pasal 20 ayat (1) memberi kekuasaan legislasi kepada DPR, Pasal 20 ayat (2) dan (3) mewajibkan persetujuan bersama DPR dan Presiden; tanpa itu, RUU gagal dan tak dapat diajukan ulang di masa sidang yang sama.'
    },
    'SKD-TWK-0069': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 3,
      q: 'Ketika pemerintah menerapkan kebijakan baru penyaluran subsidi energi yang berdampak luas terhadap daya beli masyarakat, DPR secara resmi meminta penjelasan terbuka Presiden mengenai landasan, dampak fiskal, dan implementasi kebijakan tersebut tanpa menyidik pelanggaran pidana. Hak kelembagaan DPR berdasarkan Pasal 20A ayat (2) yang digunakan adalah...',
      options: [
        'A. Hak imunitas anggota parlemen agar bebas menyatakan kritik kebijakan di luar rapat resmi lembaga',
        'B. Hak menyatakan pendapat karena kebijakan ekonomi sudah pasti mengarah pada pemakzulan Presiden',
        'C. Hak angket guna menyidik dugaan pelanggaran hukum pidana oleh direksi BUMN pelaksana subsidi',
        'D. Hak interpelasi untuk meminta keterangan kepada pemerintah mengenai kebijakan penting dan strategis',
        'E. Hak budget atau anggaran guna membatalkan seluruh pos subsidi yang telah ditetapkan pada APBN berjalan'
      ],
      trick: 'Minta keterangan kebijakan penting & strategis = Interpelasi; Penyelidikan dugaan pelanggaran UU = Angket.',
      explanation: 'Pasal 20A ayat (2) memberi DPR hak interpelasi (meminta keterangan kebijakan penting/strategis yang berdampak luas), hak angket (penyelidikan dugaan pelanggaran peraturan), dan hak menyatakan pendapat.'
    },
    'SKD-TWK-0070': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 0,
      q: 'Seorang warga keliru menyamakan fungsi "hak interpelasi" dengan "hak angket" DPR dalam Pasal 20A ayat (2) UUD NRI Tahun 1945. Pembeda prosedural yang paling tepat antara kedua hak kelembagaan DPR tersebut ketika mengawasi jalannya pemerintahan adalah...',
      options: [
        'A. Interpelasi menuntut penjelasan atas kebijakan strategis pemerintah, sedangkan angket melakukan penyelidikan terhadap dugaan penyimpangan UU',
        'B. Interpelasi dilakukan secara tertutup oleh DPD saja, sedangkan angket wajib dipimpin oleh hakim konstitusi dari MK',
        'C. Interpelasi langsung memberhentikan menteri terkait dari jabatannya, sedangkan angket hanya menghasilkan imbauan lisan komisi',
        'D. Interpelasi khusus memeriksa tata kelola anggaran desa, sedangkan angket khusus memeriksa penyusunan rancangan APBN tahunan',
        'E. Interpelasi menjadi hak perseorangan tiap anggota dewan, sedangkan angket menjadi hak prerogatif pimpinan komisi pengawasan'
      ],
      trick: 'Pasal 20A(2): Interpelasi (minta keterangan), Angket (penyelidikan pelaksanaan UU), Menyatakan Pendapat.',
      explanation: 'Hak interpelasi berfokus pada klarifikasi kebijakan pemerintah yang penting dan berdampak luas, sedangkan hak angket membentuk panitia penyelidikan khusus jika ada dugaan kebijakan/UU dilanggar.'
    },
    'SKD-TWK-0075': {
      level: 'HOTS', ans: 2,
      q: 'Menjelang hari pemungutan suara, oknum kepala desa mengancam akan menghentikan bantuan sosial bagi warga yang tidak memilih calon tertentu, serta meminta pemilih memotret surat suara yang telah dicoblos di bilik suara sebagai bukti dukungan. Praktik tersebut secara langsung melanggar prinsip Pemilu dalam Pasal 22E ayat (1) terutama asas...',
      options: [
        'A. Efektif dan efisien dalam penyelenggaraan pemungutan suara secara berjenjang nasional',
        'B. Desentralisasi dan tugas pembantuan antara pemerintah provinsi dan pemerintah kabupaten',
        'C. Bebas dan rahasia karena pemilih berhak menentukan pilihan tanpa tekanan serta terjaga kerahasiaannya',
        'D. Proporsionalitas suara antara daerah pemilihan padat penduduk dan wilayah kepulauan terluar',
        'E. Musyawarah mufakat dan kekeluargaan dalam penyelesaian hasil penghitungan suara di TPS'
      ],
      trick: 'Asas LUBER JURDIL (Pasal 22E ayat 1): tekanan memengaruhi "Bebas", pemotretan coblosan melanggar "Rahasia".',
      explanation: 'Pasal 22E ayat (1) menetapkan 6 asas pemilu: Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil. Ancaman penghentian bansos merusak asas Bebas, sementara pemotretan pilihan di bilik merusak asas Rahasia.'
    },
    'SKD-TWK-0076': {
      fam: 'twk-uud-lembaga-kewenangan', level: 'HOTS', ans: 4,
      q: 'Seorang aparatur sipil negara (ASN) bertindak tidak netral dengan menggunakan fasilitas dinas serta data penerima layanan publik untuk menguntungkan salah satu peserta pemilu. Dari sudut pandang Pasal 22E ayat (1) UUD NRI Tahun 1945 dan aturan netralitas ASN, pelanggaran utama atas asas penyelenggaraan pemilu dalam kasus tersebut adalah...',
      options: [
        'A. Melanggar asas sentralisasi administratif yang mewajibkan pegawai pusat mendukung pejabat petahana daerah',
        'B. Mengabaikan hak pilih pasif karena seluruh ASN dilarang memberikan suara di bilik suara TPS umum',
        'C. Menggeser penyelenggaraan pemilu dari Komisi Pemilihan Umum ke Dewan Perwakilan Daerah provinsi',
        'D. Meniadakan asas perwakilan langsung karena masyarakat tetap harus memilih lewat utusan golongan',
        'E. Merusak asas jujur dan adil (JURDIL) akibat perlakuan tidak setara serta penyalahgunaan sumber daya publik'
      ],
      trick: 'Keberpihakan aparatur dan fasilitas negara merusak keadilan kompetisi -> melanggar Jujur & Adil (Jurdil).',
      explanation: 'Asas Adil dan Jujur menuntut seluruh peserta pemilu mendapat perlakuan setara dan aparatur/penyelenggara bertindak sesuai ketentuan tanpa keberpihakan maupun penyalahgunaan fasilitas negara.'
    },
    'SKD-TWK-0081': {
      fam: 'twk-uud-kehakiman-mk', level: 'HOTS', ans: 1,
      q: 'Seorang ASN menerima surat keputusan pemberhentian tidak dengan hormat dari pejabat pembina kepegawaian dan merasa prosedur administrasinya melanggar ketentuan UU ASN serta AUPB. Jika ia hendak mengajukan gugatan atas keabsahan KTUN tersebut setelah menempuh upaya administratif, berdasarkan Pasal 24 ayat (2) UUD NRI Tahun 1945 perkara tersebut masuk ke...',
      options: [
        'A. Mahkamah Konstitusi karena menyangkut hak asasi warga negara atas pekerjaan yang adil',
        'B. Lingkungan Peradilan Tata Usaha Negara yang berada di bawah Mahkamah Agung',
        'C. Komisi Yudisial sebagai lembaga pengawas perilaku aparatur dan pejabat pengambil keputusan',
        'D. Lingkungan Peradilan Umum bagian niaga karena berkaitan dengan hak gaji dan penghidupan',
        'E. Dewan Perwakilan Rakyat melalui penggunaan hak menyatakan pendapat pimpinan komisi'
      ],
      trick: 'Pasal 24(2): di bawah MA ada 4 peradilan (Umum, Agama, Militer, Tata Usaha Negara/PTUN). Sengketa KTUN = PTUN.',
      explanation: 'Menurut Pasal 24 ayat (2), kekuasaan kehakiman dilakukan oleh MA beserta empat badan peradilan di bawahnya (umum, agama, militer, PTUN) dan MK. Sengketa Keputusan Tata Usaha Negara (KTUN) diadili oleh PTUN.'
    },
    'SKD-TWK-0082': {
      fam: 'twk-uud-kehakiman-mk', level: 'HOTS', ans: 3,
      q: 'Dalam sengketa kewarisan masyarakat muslim serta perkara tindak pidana korupsi yang melibatkan pejabat sipil dan anggota TNI secara bersama (koneksitas), masing-masing perkara ditangani sesuai yurisdiksi peradilan yang diatur dalam Pasal 24 ayat (2) UUD NRI Tahun 1945. Lembaga peradilan yang dimaksud berada di bawah naungan puncak...',
      options: [
        'A. Mahkamah Konstitusi bersama Komisi Yudisial sebagai pengadilan tingkat kasasi dan peninjauan kembali',
        'B. Menteri Hukum dan Hak Asasi Manusia sebagai pimpinan teknis peradilan umum dan peradilan agama',
        'C. Kejaksaan Agung bersama KPK guna menggabungkan kewenangan penuntutan serta vonis pengadilan akhir',
        'D. Mahkamah Agung yang membawahi peradilan umum, peradilan agama, peradilan militer, dan tata usaha negara',
        'E. Dewan Perwakilan Rakyat sebagai lembaga penentu akhir pembagian perkara peradilan khusus dan adat'
      ],
      trick: 'Pasal 24(2): 4 lingkungan peradilan (Umum, Agama, Militer, TUN) semuanya bermuara ke MA.',
      explanation: 'Pasal 24 ayat (2) membagi pelaku kekuasaan kehakiman menjadi Mahkamah Agung (dengan empat lingkungan peradilan di bawahnya: umum, agama, militer, PTUN) dan Mahkamah Konstitusi.'
    },
    'SKD-TWK-0085': {
      fam: 'twk-uud-kehakiman-mk', level: 'HOTS', ans: 4,
      q: 'Sejumlah hakim pada pengadilan tinggi diduga menerima suap dari pihak berperkara sehingga memicu krisis kepercayaan publik terhadap integritas peradilan. Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945 dan Putusan MK terkait kewenangan pengawasan etik, lembaga yang berwenang menjaga keluhuran martabat dan memeriksa dugaan pelanggaran etik hakim tersebut adalah...',
      options: [
        'A. Mahkamah Konstitusi dengan menjatuhkan vonis pidana korupsi serta pencabutan hak pensiun sekaligus',
        'B. Menteri Pendayagunaan Aparatur Negara karena hakim berstatus sama dengan pejabat fungsional pelaksana',
        'C. Dewan Perwakilan Rakyat melalui pembentukan panitia angket langsung pada tiap putusan pengadilan',
        'D. Badan Pemeriksa Keuangan bersama Inspektorat Wilayah dengan memblokir anggaran operasional pengadilan tinggi',
        'E. Komisi Yudisial secara mandiri (untuk hakim agung dan hakim di empat lingkungan peradilan di bawah MA)'
      ],
      trick: 'Pasal 24B(1) + Putusan MK 005/PUU-IV/2006: KY mengawasi etik hakim agung & hakim di bawah MA (bukan MK).',
      explanation: 'Pasal 24B ayat (1) menugaskan Komisi Yudisial (KY) mengusulkan pengangkatan Hakim Agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim (di lingkungan MA sesuai Putusan MK 005/PUU-IV/2006).'
    },
    'SKD-TWK-0086': {
      fam: 'twk-uud-kehakiman-mk', level: 'HOTS', ans: 0,
      q: 'Dalam mekanisme seleksi Hakim Agung, calon tidak diajukan secara sepihak oleh Presiden agar terhindar dari politisasi peradilan tingkat kasasi. Peran konstitusional Komisi Yudisial sebagaimana diamanatkan Pasal 24B ayat (1) sebelum nama calon disetujui DPR dan ditetapkan Presiden adalah...',
      options: [
        'A. Melakukan penjaringan, seleksi, serta mengusulkan pengangkatan calon Hakim Agung yang berintegritas kepada DPR',
        'B. Memberikan pertimbangan yuridis atas permohonan grasi dan rehabilitasi terpidana sebelum diputuskan Presiden',
        'C. Memeriksa dan memutus perselisihan hasil pemilihan umum legislatif maupun pemilihan presiden tingkat akhir',
        'D. Menyelenggarakan persidangan tingkat kasasi untuk seluruh perkara yang menyangkut pelanggaran kode etik advokat',
        'E. Memutus pembatalan Peraturan Pemerintah maupun Peraturan Daerah yang dinilai bertentangan dengan undang-undang'
      ],
      trick: 'KY (Pasal 24B): usul pengangkatan Hakim Agung + pengawas etik perilaku hakim.',
      explanation: 'Sesuai Pasal 24B ayat (1) jo. Pasal 24A ayat (3), Komisi Yudisial menyeleksi dan mengusulkan calon Hakim Agung untuk memperoleh persetujuan DPR sebelum ditetapkan Presiden.'
    },
    'SKD-TWK-0091': {
      fam: 'twk-uud-ham', level: 'HOTS', ans: 2,
      q: 'Sebuah perusahaan manufaktur mempekerjakan karyawannya melebihi batas jam kerja tanpa kompensasi lembur, membayar di bawah standar kebutuhan hidup, serta melarang cuti sakit tanpa perlindungan keselamatan kerja. Dari perspektif Pasal 27 ayat (2) UUD NRI Tahun 1945, kebijakan pengawasan ketenagakerjaan negara berlandaskan prinsip bahwa setiap warga berhak atas...',
      options: [
        'A. Pekerjaan sebagai aparatur sipil negara secara otomatis tanpa melalui seleksi berbasis merit dan kompetensi',
        'B. Pembebasan seluruh kewajiban pajak penghasilan bagi pekerja sektor swasta maupun UMKM berpenghasilan menengah',
        'C. Pekerjaan dan penghidupan yang layak bagi kemanusiaan sehingga negara wajib menjamin standar kerja bermartabat',
        'D. Jaminan ganti rugi keuntungan usaha penuh apabila perusahaan mengalami penurunan permintaan pasar global',
        'E. Pembebasan dari seluruh kewajiban membela negara apabila telah bekerja di sektor industri padat karya'
      ],
      trick: 'Pasal 27(2): hak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan.',
      explanation: 'Pasal 27 ayat (2) memberi mandat konstitusional kepada negara untuk menciptakan kebijakan ketenagakerjaan, pengupahan, dan perlindungan kerja agar setiap warga hidup layak secara manusiawi.'
    },
    'SKD-TWK-0092': {
      fam: 'twk-uud-ham', level: 'HOTS', ans: 3,
      q: 'Dalam menyusun regulasi penciptaan lapangan kerja, pelatihan vokasi disabilitas, dan pengupahan berkeadilan, tim perancang kebijakan merujuk langsung pada mandat Pasal 27 ayat (2) UUD NRI Tahun 1945. Pembeda utama substansi Pasal 27 ayat (2) dibanding Pasal 27 ayat (1) dan (3) ialah fokusnya pada...',
      options: [
        'A. Kewajiban warga negara menjunjung hukum serta keikutsertaan aktif dalam sistem pertahanan rakyat semesta',
        'B. Kebebasan membentuk serikat pekerja, partai politik, dan mengeluarkan pendapat secara tertulis maupun lisan',
        'C. Kewenangan BPK memeriksa dana jaminan sosial ketenagakerjaan milik pemerintah pusat maupun daerah',
        'D. Hak ekonomi-sosial warga atas pekerjaan sekaligus standar penghidupan yang layak bagi martabat manusia',
        'E. Prioritas anggaran pendidikan nasional paling sedikit dua puluh persen dari APBN serta APBD daerah'
      ],
      trick: 'Pasal 27(1) = persamaan hukum & pemerintahan; 27(2) = pekerjaan & penghidupan layak; 27(3) = bela negara.',
      explanation: 'Pasal 27 membagi tiga norma utama: ayat (1) kesamaan kedudukan hukum/pemerintahan, ayat (2) hak pekerjaan & penghidupan layak bagi kemanusiaan, ayat (3) hak & kewajiban pembelaan negara.'
    },
    'SKD-TWK-0097': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 1,
      q: 'Sebuah kantor pelayanan publik mengatur jadwal tugas akhir pekan secara bergilir sehingga pegawai pemeluk agama minoritas tetap memperoleh ruang waktu melaksanakan ibadah hari rayanya tanpa kehilangan hak cuti maupun tunjangan kinerja. Praktik tata kelola SDM tersebut merupakan implementasi langsung dari norma Pasal 29 ayat (2) UUD NRI Tahun 1945, yaitu...',
      options: [
        'A. Negara mewajibkan setiap unit kerja menyelenggarakan ritual ibadah yang seragam bagi seluruh pegawainya',
        'B. Negara menjamin kemerdekaan tiap-tiap penduduk memeluk agama dan beribadat menurut agama serta kepercayaannya',
        'C. Pemerintah pusat membatasi kebebasan beragama pada wilayah tertentu demi mencegah munculnya tafsir keberagaman',
        'D. Urusan agama diserahkan sebagai urusan pilihan pemerintahan daerah kabupaten/kota berdasar asas desentralisasi',
        'E. Hak beragama dapat ditangguhkan sementara oleh pimpinan instansi apabila jadwal pelayanan publik sedang padat'
      ],
      trick: 'Pasal 29(2): jaminan negara atas kemerdekaan beragama dan beribadat (juga hak non-derogable Pasal 28I ayat 1).',
      explanation: 'Pasal 29 ayat (2) mengamanatkan negara menjamin kemerdekaan setiap penduduk untuk memeluk agama dan beribadat menurut agama dan kepercayaannya tanpa diskriminasi administratif.'
    },
    'SKD-TWK-0098': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 4,
      q: 'Sekelompok warga menolak pendirian rumah ibadah resmi kelompok agama lain yang telah memenuhi seluruh persyaratan administratif dan izin sah pemerintah daerah setempat. Bila ditinjau dari Pasal 29 ayat (2) UUD NRI Tahun 1945 dan prinsip negara hukum, langkah konstitusional pemerintah daerah ialah...',
      options: [
        'A. Mencabut izin yang sudah terbit agar tekanan kelompok mayoritas di lingkungan tersebut segera mereda',
        'B. Membiarkan konflik diselesaikan sendiri antarwarga tanpa kehadiran aparat pemerintah maupun perlindungan hukum',
        'C. Menyerahkan putusan kelayakan tata ruang pembangunan rumah ibadah tersebut ke tingkat kasasi Mahkamah Agung',
        'D. Mewajibkan seluruh pemeluk minoritas beribadah secara tertutup tanpa izin resmi di ruang kantor pemerintah',
        'E. Melindungi hak beribadat warga yang memenuhi syarat hukum seraya memfasilitasi dialog kerukunan berkeadilan'
      ],
      trick: 'Pasal 29(2) mewajibkan negara menjamin pelaksanaan ibadat yang sah secara konstitusional.',
      explanation: 'Jaminan kemerdekaan beragama dan beribadat dalam Pasal 29 ayat (2) menuntut negara hadir melindungi hak warga yang telah memenuhi ketentuan hukum sekaligus menjaga ketertiban lewat dialog.'
    },
    'SKD-TWK-0101': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 0,
      q: 'Sebuah sekolah dasar negeri mewajibkan orang tua siswa membayar iuran bangunan wajib sebagai syarat mengikuti ujian kenaikan kelas dengan alasan dana bos daerah belum cair. Apabila diuji dengan Pasal 31 ayat (1) dan (2) UUD NRI Tahun 1945, kebijakan pungutan sekolah tersebut keliru karena...',
      options: [
        'A. Setiap warga berhak mendapat pendidikan, wajib mengikuti pendidikan dasar, dan pemerintah wajib membiayainya',
        'B. Seluruh urusan penyelenggaraan pendidikan dasar dan menengah merupakan wewenang absolut kementerian di pusat',
        'C. Anggaran pendidikan menurut UUD paling banyak sebesar dua puluh persen hanya khusus bagi perguruan tinggi',
        'D. Hak atas pendidikan hanya berlaku bagi anak berprestasi akademik tinggi dan berasal dari keluarga tidak mampu',
        'E. Sekolah negeri dibebaskan menetapkan tarif wajib tahunan asalkan mendapat persetujuan tertulis dari komite orang tua'
      ],
      trick: 'Pasal 31(1)-(2): hak mendapat pendidikan + wajib mengikuti pendidikan dasar dan PEMERINTAH WAJIB MEMBIAYAINYA.',
      explanation: 'Pasal 31 ayat (1) dan (2) mewajibkan setiap warga negara mengikuti pendidikan dasar dan mewajibkan pemerintah membiayainya, sehingga pungutan wajib yang menghambat pendidikan dasar bertentangan dengan konstitusi.'
    },
    'SKD-TWK-0102': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 3,
      q: 'Dalam penyusunan Rencana Kerja dan Anggaran Pemda, muncul usulan untuk memangkas alokasi dana pendidikan daerah dari 21% menjadi 12% APBD guna membiayai pembangunan gedung perkantoran baru. Ditinjau dari keseluruhan ketentuan Pasal 31 UUD NRI Tahun 1945 (khususnya ayat 1, 2, dan 4), usulan pemangkasan tersebut...',
      options: [
        'A. Dapat dibenarkan apabila sudah memperoleh persetujuan tertulis dari Badan Pemeriksa Keuangan perwakilan provinsi',
        'B. Sah dijalankan secara otonom karena urusan pendidikan tergolong urusan konkuren pilihan daerah yang fleksibel',
        'C. Diperbolehkan asalkan bantuan sosial tunai bagi mahasiswa perguruan tinggi swasta tetap disalurkan tiap semester',
        'D. Melanggar konstitusi karena pemerintah wajib membiayai pendidikan dasar dan memprioritaskan minimal 20% APBN/APBD',
        'E. Tetap berlaku sah selama pemerintah pusat menyetujui pergeseran anggaran lewat Peraturan Presiden khusus'
      ],
      trick: 'Pasal 31(2) = pemerintah wajib biayai pendidikan dasar; Pasal 31(4) = anggaran pendidikan minimal 20% APBN & APBD.',
      explanation: 'Pasal 31 ayat (1), (2), dan (4) secara tegas mengunci kewajiban konstitusional negara membiayai pendidikan dasar dan memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dalam APBN maupun APBD.'
    },
    'SKD-TWK-0107': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 2,
      q: 'Pemerintah daerah menghentikan layanan panti sosial bagi anak terlantar serta tidak mengintegrasikan data warga miskin ekstrem ke dalam jaminan kesehatan nasional karena alasan efisiensi anggaran daerah. Kebijakan tersebut berseberangan dengan amanat konstitusional Pasal 34 ayat (1) dan (2) UUD NRI Tahun 1945 yang memerintahkan bahwa...',
      options: [
        'A. Pemeliharaan kelompok rentan menjadi tanggung jawab sukarela lembaga swadaya masyarakat dan sektor korporasi saja',
        'B. Jaminan sosial hanya diberikan secara terbatas kepada pegawai negeri dan pekerja formal pembayar pajak besar',
        'C. Fakir miskin dan anak terlantar dipelihara oleh negara serta negara mengembangkan sistem jaminan sosial bagi seluruh rakyat',
        'D. Pemberdayaan masyarakat tidak mampu dilaksanakan hanya apabila APBN mencatat surplus fiskal selama tiga tahun beruntun',
        'E. Bantuan sosial langsung dilarang konstitusi karena seluruh perekonomian harus tunduk mutlak pada mekanisme pasar bebas'
      ],
      trick: 'Pasal 34(1) = fakir miskin & anak terlantar dipelihara negara; Pasal 34(2) = sistem jaminan sosial universal.',
      explanation: 'Pasal 34 ayat (1) dan (2) meletakkan kewajiban negara memelihara fakir miskin dan anak terlantar sekaligus mengembangkan sistem jaminan sosial menyeluruh bagi seluruh rakyat dan memberdayakan kelompok lemah.'
    },
    'SKD-TWK-0108': {
      fam: 'twk-uud-ekonomi-pendidikan', level: 'HOTS', ans: 4,
      q: 'Mengapa konsep negara kesejahteraan (welfare state) dalam Pasal 34 ayat (1) dan (2) UUD NRI Tahun 1945 memadukan "pemeliharaan fakir miskin dan anak terlantar" dengan "pengembangan sistem jaminan sosial bagi seluruh rakyat serta pemberdayaan masyarakat lemah"?',
      options: [
        'A. Agar negara dapat memungut pajak lebih tinggi dari kelompok penerima bantuan sosial sebagai timbal balik',
        'B. Untuk menghapus hak milik individu warga negara atas aset produktif demi kesetaraan nominal semata',
        'C. Supaya kepala daerah bebas membagikan dana cadangan anggaran kepada kerabat di luar mekanisme audit BPK',
        'D. Karena cabang produksi strategis dan bumi-air tidak boleh dikelola badan usaha milik negara secara profesional',
        'E. Agar perlindungan darurat sosial berjalan beriringan dengan skema jaminan sosial menyeluruh dan kemandirian ekonomi'
      ],
      trick: 'Pasal 34 memadukan jaring pengaman kelompok rentan + jaminan sosial + pemberdayaan.',
      explanation: 'Pasal 34 ayat (1)–(3) merangkum pilar welfare state Indonesia: jaring pengaman bagi fakir miskin/anak terlantar, jaminan sosial universal, pemberdayaan warga lemah, serta fasilitas kesehatan dan layanan umum yang layak.'
    },
    'SKD-TWK-0035': {
      level: 'HOTS', ans: 1,
      q: 'Sebuah Peraturan Pemerintah tentang tarif layanan pelabuhan dinilai oleh pelaku usaha pelayaran bertentangan dengan Undang-Undang Pelayaran yang berada satu tingkat di atasnya. Mengacu pada pembagian kewenangan uji materiil dalam Pasal 24A UUD NRI Tahun 1945, jalur peradilan yang berwenang menguji peraturan tersebut adalah...',
      options: [
        'A. Mahkamah Konstitusi karena setiap sengketa regulasi ekonomi nasional wajib diputus melalui sidang pleno konstitusi',
        'B. Mahkamah Agung karena berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang',
        'C. Komisi Yudisial karena berperan menjaga konsistensi penafsiran peraturan pelaksanaan oleh aparat peradilan negeri',
        'D. Dewan Perwakilan Rakyat melalui hak angket legislatif untuk membatalkan langsung Peraturan Pemerintah tersebut',
        'E. Badan Pemeriksa Keuangan bersama Menteri Keuangan lewat mekanisme audit regulasi penerimaan negara bukan pajak'
      ],
      trick: 'Di bawah UU (PP/Perpres/Perda) vs UU = Mahkamah Agung (Pasal 24A ayat 1).',
      explanation: 'Pasal 24A ayat (1) UUD NRI Tahun 1945 menetapkan bahwa Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, termasuk Peraturan Pemerintah.'
    },
    'SKD-TWK-0040': {
      level: 'HOTS', ans: 2,
      q: 'Sebelum Perubahan UUD 1945, Presiden dapat dipilih kembali berulang kali tanpa pembatasan periode yang memicu sentralisasi kekuasaan eksekutif jangka panjang. Sesuai hasil Perubahan Pertama dalam Pasal 7 UUD NRI Tahun 1945, batas masa jabatan Presiden dan Wakil Presiden yang berlaku hingga kini adalah...',
      options: [
        'A. Lima tahun masa jabatan dan dapat dipilih kembali sebanyak dua kali berturut-turut untuk jabatan yang sama',
        'B. Empat tahun masa jabatan dan dapat dipilih kembali paling banyak dua kali melalui ketetapan sidang paripurna MPR',
        'C. Lima tahun masa jabatan dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan',
        'D. Enam tahun masa jabatan tunggal tanpa hak mencalonkan kembali guna menjamin rotasi kepemimpinan eksekutif secara berkala',
        'E. Lima tahun masa jabatan tanpa batas pengulangan selama pasangan calon tetap memperoleh dukungan mayoritas kursi di DPR'
      ],
      trick: 'Pasal 7 UUD 1945: 5 tahun + boleh dipilih kembali hanya 1 kali dalam jabatan yang sama (maksimal total 2 periode = 10 tahun).',
      explanation: 'Pasal 7 UUD NRI Tahun 1945 (Amandemen I) membatasi masa jabatan Presiden/Wapres selama 5 tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk 1 kali masa jabatan.'
    },
    'SKD-TWK-0045': {
      level: 'HOTS', ans: 4,
      q: 'Dalam pembahasan rancangan anggaran daerah, beberapa anggota dewan mengusulkan pemangkasan belanja pendidikan hingga tersisa 12% agar lebih banyak dana dialokasikan untuk proyek mercusuar nonpendidikan. Penolakan terhadap usulan tersebut berdasarkan norma konstitusional wajib Pasal 31 ayat (4) UUD NRI Tahun 1945 berlandaskan pada...',
      options: [
        'A. Ketentuan alokasi minimum 10% dari pos belanja pegawai pemerintah pusat khusus untuk tunjangan riset perguruan tinggi',
        'B. Mandat penyediaan 15% belanja transfer ke daerah bagi pengadaan perangkat lunak administrasi kepegawaian kantor camat',
        'C. Kewajiban pemerintah provinsi mengalihkan 25% sisa lebih pembiayaan anggaran daerah guna subsidi sektor pariwisata daerah',
        'D. Batasan maksimal 30% pembiayaan pendidikan dasar apabila proyek infrastruktur jalan tol antarkota mengalami defisit dana',
        'E. Prioritas negara membiayai anggaran pendidikan sekurang-kurangnya 20% dari APBN serta dari APBD demi memenuhi pendidikan nasional'
      ],
      trick: 'Mandat konstitusi Pasal 31 ayat (4): mandatory spending pendidikan minimal 20% dari APBN dan APBD!',
      explanation: 'Pasal 31 ayat (4) UUD NRI Tahun 1945 mengamanatkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen (20%) dari APBN maupun APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional.'
    },
    'SKD-TWK-0046': {
      level: 'HOTS', ans: 0, topicId: 'twk-otda-hierarki',
      q: 'Dalam menyusun Rancangan Peraturan Daerah tentang pencegahan pencemaran sungai daerah, Gubernur tidak boleh menerbitkannya secara sepihak seperti Peraturan Kepala Daerah karena sifat Perda sebagai produk legislasi daerah. Berdasar UU No. 23 Tahun 2014 dan Pasal 18 ayat (6) UUD 1945, Perda sah ditetapkan setelah mendapat persetujuan bersama antara...',
      options: [
        'A. Dewan Perwakilan Rakyat Daerah (DPRD) dan Kepala Daerah sebagai representasi checks and balances lokal',
        'B. Kepala Daerah bersama Menteri Dalam Negeri secara langsung tanpa melibatkan pembahasan komisi di DPRD',
        'C. Dewan Perwakilan Daerah RI bersama gubernur provinsi dalam rapat konsultasi otonomi khusus daerah',
        'D. Ketua Pengadilan Tinggi bersama Kepala Daerah sebelum diundangkan dalam berita negara republik pusat',
        'E. Dewan Perwakilan Rakyat RI dan Presiden agar kekuatan berlakunya sejajar dengan undang-undang nasional'
      ],
      trick: 'Pembentukan Perda (Pasal 18 ayat 6 & UU 23/2014) = persetujuan bersama DPRD + Kepala Daerah.',
      explanation: 'Perda adalah produk hukum legislatif di tingkat daerah yang pembahasannya memerlukan persetujuan bersama antara DPRD dan Kepala Daerah, berbeda dari Perkada yang ditetapkan kepala daerah saja.'
    },
    'SKD-TWK-0048': {
      level: 'HOTS', ans: 2,
      q: 'Seorang analis kebijakan daerah mengkaji legitimasi konstitusional pembentukan pemerintahan provinsi, kabupaten, dan kota beserta otonominya dalam kerangka Negara Kesatuan Republik Indonesia agar tidak bergeser menjadi negara bagian federal. Pembagian wilayah administratif berlapis tersebut berpijak langsung pada ketentuan...',
      options: [
        'A. Pasal 18A UUD NRI 1945 tentang pembagian kekuasaan peradilan adat dengan pengadilan tinggi negeri',
        'B. Pasal 18B UUD NRI 1945 tentang hak wilayah negara kepulauan yang berciri nusantara pada zona laut dalam',
        'C. Pasal 18 ayat (1) UUD NRI 1945 bahwa NKRI dibagi atas daerah provinsi, lalu provinsi dibagi atas kabupaten dan kota',
        'D. Pasal 25A UUD NRI 1945 mengenai pengakuan kedaulatan perairan teritorial dalam batas dua belas mil laut',
        'E. Pasal 1 ayat (3) UUD NRI 1945 tentang penetapan garis batas wilayah otorita khusus dengan negara tetangga'
      ],
      trick: 'Struktur NKRI -> Provinsi -> Kabupaten/Kota = Pasal 18 ayat (1) UUD 1945 (tiap daerah punya pemda diatur UU).',
      explanation: 'Pasal 18 ayat (1) UUD NRI Tahun 1945 menyatakan NKRI dibagi atas daerah-daerah provinsi dan daerah provinsi itu dibagi atas kabupaten dan kota, yang tiap-tiapnya mempunyai pemerintahan daerah sesuai undang-undang.'
    },
    'SKD-TWK-0055': {
      level: 'HOTS', ans: 3,
      q: 'Hasil pengawasan pengelolaan dana bantuan bencana di sejumlah kementerian dan pemda memunculkan rekomendasi perbaikan akuntabilitas agar diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya. Lembaga tinggi negara yang bebas dan mandiri melakukan pemeriksaan pengelolaan serta tanggung jawab keuangan negara berdasar Pasal 23E UUD 1945 ialah...',
      options: [
        'A. Kementerian Keuangan melalui Direktorat Jenderal Perbendaharaan Negara sebagai kasir anggaran pemerintah',
        'B. Badan Pengawasan Keuangan dan Pembangunan (BPKP) selaku aparat pengawasan intern di bawah Presiden',
        'C. Ombudsman Republik Indonesia sebagai lembaga pengawas maladministrasi standar layanan instansi publik',
        'D. Badan Pemeriksa Keuangan (BPK) yang melaporkan hasil audit eksternalnya kepada DPR, DPD, dan DPRD',
        'E. Komisi Pemberantasan Korupsi melalui fungsi pencegahan serta penindakan perkara tindak pidana korupsi'
      ],
      trick: 'Auditor EKSTERNAL negara (Pasal 23E) = BPK (lapor ke DPR/DPD/DPRD); aparat INTERN pemerintah = BPKP/Inspektorat.',
      explanation: 'Berdasarkan Pasal 23E UUD NRI Tahun 1945, BPK adalah lembaga negara bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab keuangan negara, dengan hasil pemeriksaan diserahkan ke DPR, DPD, dan DPRD.'
    },
    'SKD-TWK-0057': {
      level: 'HOTS', ans: 0,
      q: 'Meskipun istilah eksplisit "Pancasila" tidak tertulis secara harfiah di dalamnya, rumusan sah dan autentik lima sila dasar negara Republik Indonesia hasil penetapan Sidang I PPKI tanggal 18 Agustus 1945 yang mengikat seluruh tata hukum nasional termuat dalam...',
      options: [
        'A. Pembukaan UUD NRI Tahun 1945 alinea keempat setelah penyempurnaan tujuh kata pada sila pertama',
        'B. Pembukaan UUD 1945 alinea pertama tentang pernyataan hak kemerdekaan segala bangsa di seluruh dunia',
        'C. Pembukaan UUD 1945 alinea kedua mengenai gambaran Indonesia yang merdeka, bersatu, berdaulat, adil, dan makmur',
        'D. Pembukaan UUD 1945 alinea ketiga sebagai pengakuan spiritual kemerdekaan atas berkat rahmat Allah Yang Maha Kuasa',
        'E. Pasal 1 ayat (1) Batang Tubuh UUD 1945 mengenai bentuk negara kesatuan yang berbentuk republik demokratis'
      ],
      trick: 'Rumusan yuridis sah Pancasila dasar negara = Pembukaan UUD 1945 Alinea IV (18 Agustus 1945).',
      explanation: 'Berdasarkan TAP MPR XVIII/MPR/1998 dan konvensi ketatanegaraan, rumusan autentik dasar negara Pancasila adalah yang tercantum dalam Pembukaan UUD 1945 alinea ke-4 yang disahkan PPKI pada 18 Agustus 1945.'
    },
    'SKD-TWK-0067': {
      level: 'HOTS', ans: 4,
      q: 'Sebuah koalisi serikat pekerja dan warga menilai dua pasal baru dalam Undang-Undang Ketenagakerjaan merugikan hak jaminan sosial konstitusional mereka dan ingin membawanya ke jalur pengujian norma hukum. Merujuk Pasal 24C ayat (1) UUD NRI Tahun 1945, permohonan uji undang-undang terhadap UUD tersebut diputus pada tingkat pertama dan terakhir oleh...',
      options: [
        'A. Mahkamah Agung melalui sidang majelis kasasi pengujian peraturan pemerintah di bawah undang-undang',
        'B. Komisi Yudisial lewat pemeriksaan dugaan pelanggaran etik hakim dalam penyusunan naskah rancangan undang-undang',
        'C. Dewan Perwakilan Rakyat bersama Presiden dengan menerbitkan peraturan pengganti pembatalan pasal secara lisan',
        'D. Dewan Perwakilan Daerah dengan mengajukan hak uji materiil internal terhadap keputusan badan legislasi nasional',
        'E. Mahkamah Konstitusi yang putusannya bersifat final serta mengikat secara langsung bagi seluruh warga dan lembaga'
      ],
      trick: 'Uji UU terhadap UUD = Mahkamah Konstitusi (Pasal 24C ayat 1); putusannya final dan mengikat.',
      explanation: 'Pasal 24C ayat (1) UUD NRI Tahun 1945 memberi kewenangan kepada Mahkamah Konstitusi mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap UUD.'
    },
    'SKD-TWK-0072': {
      level: 'HOTS', ans: 0,
      q: 'Dalam mekanisme legislasi bikameral terbatas pasca-Amandemen UUD 1945, Dewan Perwakilan Daerah (DPD) tidak memiliki hak membentuk UU sendiri secara penuh, namun dapat mengajukan serta ikut membahas rancangan undang-undang tertentu bersama DPR dan Presiden. Lingkup RUU tersebut menurut Pasal 22D ayat (1)–(2) meliputi...',
      options: [
        'A. Otonomi daerah, hubungan pusat–daerah, pemekaran/penggabungan daerah, pengelolaan SDA, serta perimbangan keuangan',
        'B. Kebijakan pertahanan keamanan nasional, gelar operasi tempur TNI, serta pengerahan komponen cadangan perang',
        'C. Ratifikasi perjanjian damai internasional serta pengangkatan duta besar dan konsul negara sahabat di luar negeri',
        'D. Pemberian amnesti, abolisi, grasi, dan rehabilitasi hukum pidana kepada terpidana dengan pertimbangan khusus MA',
        'E. Penyusunan rincian struktur peradilan umum serta pengangkatan langsung seluruh komisioner lembaga antirasuah'
      ],
      trick: 'Pasal 22D: kewenangan RUU DPD khusus isu kedaerahan (Otda, pusat–daerah, pemekaran, SDA/ekonomi, perimbangan keuangan).',
      explanation: 'Sesuai Pasal 22D ayat (1)–(2) UUD NRI Tahun 1945, DPD berwenang mengajukan RUU dan ikut membahas RUU yang berkaitan dengan otonomi daerah, hubungan pusat-daerah, pembentukan/pemekaran daerah, SDA, dan perimbangan keuangan.'
    },
    'SKD-TWK-0077': {
      level: 'HOTS', ans: 2,
      q: 'Sebuah perusahaan tambang menuntut hak penguasaan mutlak tanpa batas negara atas seluruh cadangan mineral strategis yang ditemukan di lahan kontraknya. Jika diuji dengan prinsip konstitusi ekonomi dalam UUD NRI Tahun 1945 bahwa bumi, air, dan kekayaan alam dikuasai negara bagi sebesar-besarnya kemakmuran rakyat, ketentuan yang menolak klaim korporasi itu tercantum pada...',
      options: [
        'A. Pasal 33 ayat (1) bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan ekonomi',
        'B. Pasal 33 ayat (2) mengenai cabang produksi penting bagi negara dan hajat hidup orang banyak dikuasai oleh negara',
        'C. Pasal 33 ayat (3) mengenai penguasaan negara atas bumi, air, dan kekayaan alam untuk sebesar-besarnya kemakmuran rakyat',
        'D. Pasal 33 ayat (4) tentang prinsip demokrasi ekonomi berkelanjutan, berwawasan lingkungan, serta kemandirian nasional',
        'E. Pasal 34 ayat (3) mengenai tanggung jawab penyediaan fasilitas pelayanan kesehatan dan fasilitas umum yang layak'
      ],
      trick: 'Hafal tepat ayat Pasal 33: (1) kekeluargaan/koperasi, (2) cabang produksi penting, (3) bumi-air-SDA, (4) prinsip demokrasi ekonomi.',
      explanation: 'Pasal 33 ayat (3) UUD NRI Tahun 1945 menegaskan bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besarnya kemakmuran rakyat.'
    },
    'SKD-TWK-0087': {
      level: 'HOTS', ans: 1,
      q: 'Ketika pemerintah menerbitkan kebijakan nasional restrukturisasi menyeluruh badan layanan kesehatan daerah yang berdampak luas terhadap masyarakat di 38 provinsi, DPR menggunakan hak konstitusionalnya untuk memanggil Menteri Kesehatan dan Menteri Keuangan guna meminta penjelasan resmi atas kebijakan strategis tersebut tanpa membentuk panitia penyelidikan pelanggaran hukum. Instrumen pengawasan berdasar Pasal 20A ayat (2) UUD 1945 itu disebut hak...',
      options: [
        'A. Angket yaitu penyelidikan DPR terhadap pelaksanaan UU tertentu yang diduga kuat melanggar peraturan perundang-undangan',
        'B. Interpelasi yaitu hak DPR meminta keterangan kepada pemerintah mengenai kebijakan penting, strategis, dan berdampak luas',
        'C. Menyatakan pendapat atas dugaan pelanggaran hukum Presiden/Wapres atau keadaan luar biasa dalam pemerintahan',
        'D. Imunitas bagi anggota dewan atas pernyataan yang disampaikan saat rapat paripurna guna menjalankan fungsi konstitusi',
        'E. Budget yang mewajibkan penetapan rancangan undang-undang anggaran pendapatan negara oleh menteri keuangan semata'
      ],
      trick: 'Minta keterangan kebijakan penting = Interpelasi; selidiki dugaan pelanggaran = Angket; sikap/usulan akhir = Menyatakan Pendapat.',
      explanation: 'Hak interpelasi (Pasal 20A ayat 2) adalah hak DPR untuk meminta keterangan kepada pemerintah mengenai kebijakan pemerintah yang penting dan strategis serta berdampak luas bagi kehidupan bermasyarakat dan bernegara.'
    },
    'SKD-TWK-0103': {
      level: 'HOTS', ans: 3,
      q: 'Konstitusi menegaskan bahwa kewajiban membela negara tidak dibebankan semata-mata pada TNI dan Polri saat terjadi ancaman agresi ataupun disinformasi digital yang merusak keutuhan bangsa, melainkan melibatkan seluruh rakyat dalam sistem pertahanan-keamanan rakyat semesta. Landasan hak sekaligus kewajiban tiap warga negara ikut serta dalam usaha pertahanan dan keamanan negara termuat pada...',
      options: [
        'A. Pasal 26 ayat (1) dan Pasal 28E ayat (3) tentang identitas penduduk asli dan kebebasan berserikat warga',
        'B. Pasal 27 ayat (2) dan Pasal 28A tentang jaminan pekerjaan layak dan perlindungan hak mempertahankan hidup',
        'C. Pasal 29 ayat (2) dan Pasal 31 ayat (1) mengenai kebebasan beribadat serta hak memperoleh pendidikan bermutu',
        'D. Pasal 27 ayat (3) (bela negara) dan Pasal 30 ayat (1) (usaha pertahanan dan keamanan negara) dalam UUD 1945',
        'E. Pasal 32 ayat (1) dan Pasal 34 ayat (1) mengenai pelindungan kebudayaan daerah serta pemeliharaan anak terlantar'
      ],
      trick: 'Pasal 27(3) = Bela Negara; Pasal 30(1) = Usaha Pertahanan & Keamanan Negara (Sishankamrata TNI-Polri komponen utama, rakyat pendukung).',
      explanation: 'Pasal 27 ayat (3) menegaskan hak dan kewajiban warga negara ikut serta dalam upaya pembelaan negara, diperkuat Pasal 30 ayat (1) tentang hak dan kewajiban warga ikut dalam usaha pertahanan dan keamanan negara.'
    },
    'SKD-TWK-0104': {
      level: 'HOTS', ans: 3,
      q: 'Ketika terjadi kekosongan kursi Hakim Agung sekaligus laporan masyarakat mengenai dugaan perilaku tidak patut hakim pengadilan negeri dalam suatu sengketa perkara, UUD NRI Tahun 1945 memberikan mandat penjagaan marwah yudikatif terpisah dari fungsi memutus perkara kasasi. Berdasarkan Pasal 24B ayat (1), lembaga independen tersebut berwenang untuk...',
      options: [
        'A. Mengambil alih pemeriksaan pokok perkara kasasi apabila putusan Mahkamah Agung dinilai kontroversial oleh publik',
        'B. Memutus pembatalan undang-undang perpajakan yang bertentangan dengan UUD NRI 1945 dalam sidang pleno konstitusi',
        'C. Melakukan penyidikan serta penuntutan pidana korupsi terhadap pejabat pengadilan tanpa melibatkan aparat penegak hukum lain',
        'D. Mengusulkan pengangkatan hakim agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim',
        'E. Menetapkan besaran gaji hakim dan memilih langsung Ketua DPR dalam rapat gabungan bersama pemerintah pusat'
      ],
      trick: 'Pasal 24B ayat (1) = Komisi Yudisial: 1) Usulkan pengangkatan Hakim Agung, 2) Jaga/tegakkan kehormatan & perilaku hakim.',
      explanation: 'Sesuai Pasal 24B ayat (1) UUD NRI Tahun 1945, Komisi Yudisial bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung serta mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.'
    }
  };
  Object.keys(TWK_UUD_HOTS).forEach(function (id) { rewriteQ(id, TWK_UUD_HOTS[id]); });

  /* ========================================================================
     2. UPGRADE & PENYELARASAN TWK STEP PER STEP
     ======================================================================== */
  // Upgrade soal standar yang sering muncul di UUD S1/S2/S4/S5 & Bahasa S1 menjadi HOTS selaras
  rewriteQ('SKD-TWK-N0015', {
    fam: 'twk-uud-sejarah-struktur', level: 'HOTS', ans: 2,
    q: 'Dalam rapat fraksi MPR muncul wacana mengganti struktur UUD 1945. Sesuai mekanisme resmi perubahan konstitusi dalam Pasal 37 ayat (1)–(5) UUD NRI Tahun 1945, syarat berjenjang mulai dari pengusulan hingga pengambilan putusan yang benar adalah...',
    options: [
      'A. Usul minimal 1/2 anggota DPR secara lisan, sidang dihadiri 1/2 anggota MPR, dan putusan 2/3 suara terbanyak',
      'B. Usul Presiden dengan persetujuan DPR, sidang dihadiri 3/4 anggota MPR, serta referendum nasional serentak',
      'C. Usul tertulis minimal 1/3 anggota MPR disertai alasan, sidang dihadiri ≥2/3, dan disetujui ≥50% + 1 seluruh anggota MPR',
      'D. Usul minimal 2/3 anggota DPD saja, sidang dihadiri 1/2 anggota MPR, disetujui mayoritas fraksi termasuk soal NKRI',
      'E. Usul tertulis 1/3 anggota MPR, disahkan tanpa sidang kuorum apabila menyangkut pengubahan bentuk kesatuan NKRI'
    ],
    trick: 'Ingat angka kuorum Pasal 37: usul ≥1/3, hadir ≥2/3, putusan ≥50%+1 seluruh anggota MPR; ayat (5) NKRI tetap.',
    explanation: 'Pasal 37 ayat (1)–(5) mengatur ketat perubahan UUD: usul tertulis ≥1/3 anggota MPR + alasan (ayat 1–2), kuorum hadir ≥2/3 (ayat 3), persetujuan ≥50%+1 seluruh anggota MPR (ayat 4), sedangkan bentuk NKRI tidak dapat diubah (ayat 5).'
  });
  rewriteQ('SKD-TWK-N0114', {
    fam: 'twk-uud-sejarah-struktur', level: 'HOTS', ans: 3,
    q: 'Meskipun Pasal 37 ayat (1)–(4) membuka prosedur perubahan pasal-pasal UUD NRI Tahun 1945, MPR telah menyepakati Pembukaan UUD tidak diubah dan Pasal 37 ayat (5) secara eksplisit mengunci larangan mutlak perubahan terhadap...',
    options: [
      'A. Jumlah pasal Aturan Tambahan serta tata cara pengangkatan menteri dalam pemerintahan kabinet',
      'B. Ketentuan mengenai periode batas masa jabatan Presiden dan Wakil Presiden maksimal dua periode',
      'C. Pembagian kewenangan antara Dewan Perwakilan Rakyat dan Dewan Perwakilan Daerah dalam RUU Pajak',
      'D. Bentuk Negara Kesatuan Republik Indonesia (NKRI) sebagai kesepakatan final pendiri bangsa',
      'E. Ketentuan teknis pengisian keanggotaan lembaga pengawas independen seperti Komisi Yudisial'
    ],
    trick: 'Pasal 37 ayat (5) mengunci khusus bentuk Negara Kesatuan Republik Indonesia (NKRI).',
    explanation: 'Pasal 37 ayat (5) menegaskan: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan", menjaga integritas wilayah dan jati diri kesatuan Republik.'
  });
  rewriteQ('SKD-TWK-0006', {
    fam: 'twk-uud-peta-amandemen', level: 'HOTS', ans: 1,
    sub: 'Pilar Negara - UUD 1945',
    q: 'Dalam empat kali Perubahan UUD NRI Tahun 1945 oleh MPR selama 1999–2002, terjadi evolusi tematik yang sistematis dari pembatasan kekuasaan Presiden hingga perombakan bab sosial-ekonomi. Manakah pasangan tahap amandemen dan terobosan konstitusional pokoknya yang paling akurat?',
    options: [
      'A. Amandemen I (1999) membentuk Mahkamah Konstitusi; Amandemen II (2000) menghapus Dewan Pertimbangan Agung',
      'B. Amandemen II (2000) memasukkan Bab XA HAM serta otonomi Pemda; Amandemen III (2001) membentuk DPD, KY, dan MK',
      'C. Amandemen III (2001) menetapkan anggaran pendidikan 20%; Amandemen IV (2002) membatasi Presiden dua periode',
      'D. Amandemen I (1999) menyelenggarakan pilpres langsung; Amandemen II (2000) menetapkan Pasal 37 ayat (5)',
      'E. Amandemen IV (2002) memasukkan pasal kedaulatan rakyat 1(2) sambil mempertahankan utusan golongan MPR'
    ],
    trick: 'A-I: Presiden dibatasi; A-II: Daerah+HAM; A-III: Lembaga+Pemilu (DPD,MK,KY,Pilpres); A-IV: MPR, DPA hapus, 31-34, 37.',
    explanation: 'Amandemen II (Agustus 2000) fokus pada Pemda (Pasal 18–18B) dan Bab XA HAM (Pasal 28A–28J), sedangkan Amandemen III (November 2001) membentuk DPD, MK, KY serta Pilpres langsung.'
  });
  rewriteQ('SKD-TWK-0247', {
    fam: 'twk-uud-peta-amandemen', level: 'HOTS', ans: 4,
    q: 'Seorang peneliti tata negara menelaah mengapa penyalahgunaan kekuasaan eksekutif berkepanjangan sebelum Reformasi mendorong lahirnya pembatasan masa jabatan Presiden maksimal dua periode (Pasal 7) serta pergeseran kekuasaan membentuk UU kepada DPR (Pasal 20 ayat 1). Kedua norma pembaruan awal tersebut disahkan MPR pada...',
    options: [
      'A. Perubahan Keempat (Sidang Tahunan MPR 1–11 Agustus 2002) bersamaan dengan penghapusan DPA',
      'B. Perubahan Ketiga (Sidang Tahunan MPR 1–9 November 2001) bersamaan dengan pembentukan Mahkamah Konstitusi',
      'C. Perubahan Kedua (Sidang Tahunan MPR 7–18 Agustus 2000) bersamaan dengan penambahan Bab XA HAM',
      'D. Ketetapan MPRS Tahun 1966 bersamaan dengan penataan kembali lembaga tertinggi negara pasca-Dekrit',
      'E. Perubahan Pertama (Sidang Umum MPR 14–21 Oktober 1999) sebagai langkah awal memangkas dominasi eksekutif'
    ],
    trick: 'Pembatasan Presiden Pasal 7 & penguatan DPR Pasal 20 = fokus utama Amandemen I (Oktober 1999).',
    explanation: 'Amandemen I (14–21 Oktober 1999) berfokus pada pembatasan kekuasaan Presiden (Pasal 5(1), Pasal 7 maksimal 2 periode 5 tahun, Pasal 13–15) dan penguatan fungsi legislasi DPR (Pasal 20).'
  });
  rewriteQ('SKD-TWK-0029', {
    fam: 'twk-bahasa-kapital-gelar', level: 'HOTS', ans: 2,
    q: 'Cermati rancangan kop dan isi surat dinas instansi daerah berikut ini. Sesuai kaidah pemakaian huruf kapital pada EYD Edisi V untuk penulisan nama jabatan, instansi resmi, dan unsur geografis, penulisan yang seluruhnya tepat ialah...',
    options: [
      'A. Menteri Dalam Negeri menugaskan gubernur Jawa Barat meninjau kawasan sungai Citarum pekan depan.',
      'B. Kepala dinas pendidikan melapor langsung kepada gubernur tentang pembangunan pulau Kalimantan bagian selatan.',
      'C. Gubernur Jawa Barat menandatangani nota kerja sama pengawasan Sungai Citarum bersama Menteri Dalam Negeri.',
      'D. Para Menteri kabinet menghadiri rapat yang dipimpin presiden Prabowo di istana negara kawasan jakarta.',
      'E. Sebelum dilantik menjadi Gubernur, ia lama meneliti tata kelola pemerintahan di Pulau Jawa dan selat sunda.'
    ],
    trick: 'Jabatan diikuti nama orang/daerah/lembaga resmi + nama geografis berunsur nama diri -> KAPITAL; jabatan umum tanpa nama -> kecil.',
    explanation: 'Penulisan "Gubernur Jawa Barat", "Sungai Citarum", dan "Menteri Dalam Negeri" (nama jabatan resmi lembaga/diikuti daerah) tepat memakai huruf kapital pada huruf pertama unsur pentingnya.'
  });

  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7801', category: 'TWK', sub: 'Pilar Negara - UUD 1945', fam: 'twk-uud-sejarah-struktur', level: 'HOTS',
    q: 'Pembukaan UUD NRI Tahun 1945 memuat empat alinea dengan kedudukan normatif berbeda dan tidak boleh diubah oleh MPR. Apabila sebuah kebijakan negara berfokus mengintegrasikan program jaminan kesehatan nasional, pendidikan bermutu hingga daerah terpencil, dan peran aktif menjaga perdamaian dunia, rumusan tersebut berakar langsung pada...',
    options: [
      'A. Alinea Pertama Pembukaan yang memandang penjajahan bertentangan dengan perikemanusiaan dan perikeadilan',
      'B. Alinea Kedua Pembukaan yang mengantar perjuangan kemerdekaan hingga berdaulat, adil, dan makmur',
      'C. Alinea Ketiga Pembukaan yang mengakui kemerdekaan sebagai rahmat Allah Yang Maha Kuasa',
      'D. Alinea Keempat Pembukaan yang menetapkan empat tujuan negara serta dasar negara Pancasila',
      'E. Bagian Penjelasan UUD 1945 naskah asli yang tetap terpisah dari batang tubuh pasca-amandemen'
    ],
    ans: 3,
    trick: 'Tujuan negara (melindungi segenap bangsa, kesejahteraan umum, mencerdaskan bangsa, ketertiban dunia) ada di Alinea IV.',
    explanation: 'Alinea ke-4 Pembukaan UUD 1945 merumuskan 4 tujuan nasional (perlindungan bangsa, kesejahteraan umum, pencerdasan kehidupan bangsa, ketertiban dunia), bentuk republik berkedaulatan rakyat, serta Pancasila.'
  });
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7802', category: 'TWK', sub: 'Pilar Negara - UUD 1945', fam: 'twk-uud-sejarah-struktur', level: 'HOTS',
    q: 'Seorang sejarawan membandingkan struktur naskah UUD 1945 sebelum dan sesudah Amandemen I–IV (1999–2002). Setelah perubahan keempat ditetapkan, bagian naskah konstitusi lama yang resmi dihapus status hukumnya (sementara muatan normatifnya dilebur ke pasal-pasal batang tubuh) sehingga UUD hanya terdiri atas Pembukaan dan Pasal-Pasal ialah...',
    options: [
      'A. Bagian Aturan Peralihan karena dianggap hanya berlaku pada masa transisi kemerdekaan tahun 1945–1949',
      'B. Bagian Penjelasan UUD 1945 karena memicu tafsir ganda eksekutif sesuai Pasal II Aturan Tambahan',
      'C. Tiga alinea awal Pembukaan UUD karena substansinya dinilai telah selesai sejak pengakuan kedaulatan KMB',
      'D. Ketetapan Piagam Jakarta tahun 1945 yang tetap dijadikan aturan peralihan setelah Dekrit 5 Juli 1959',
      'E. Bagian Aturan Tambahan mengenai penugasan Konstituante menyusun undang-undang dasar sementara negara'
    ],
    ans: 1,
    trick: 'Sebelum amandemen: Pembukaan + Batang Tubuh (16 bab, 37 pasal) + Penjelasan; sesudah: 21 bab, 73 pasal, Penjelasan dihapus.',
    explanation: 'Sesudah Amandemen I–IV, bagian Penjelasan dihapus agar konstitusi tidak memiliki tafsir ganda; muatan pokoknya seperti prinsip Indonesia sebagai negara hukum langsung dimasukkan ke dalam pasal-pasal batang tubuh sesuai Pasal II Aturan Tambahan.'
  });
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7803', category: 'TWK', sub: 'Pilar Negara - UUD 1945', fam: 'twk-uud-struktur-ketatanegaraan', level: 'HOTS',
    q: 'Dalam struktur ketatanegaraan RI pasca-Amandemen UUD 1945, tidak ada lagi satu lembaga pun yang menyandang predikat "Lembaga Tertinggi Negara" karena seluruh lembaga tinggi bersifat sejajar (horizontal) dalam mekanisme checks and balances. Wujud nyata penghapusan supremasi lembaga tunggal dan perombakan kelembagaan tersebut tampak pada...',
    options: [
      'A. Penggabungan kewenangan Badan Pemeriksa Keuangan ke dalam struktur internal Kementerian Keuangan RI',
      'B. Penghapusan Dewan Pertimbangan Agung (DPA), lahirnya MK–KY–DPD, serta pergeseran MPR menjadi lembaga sejajar',
      'C. Penunjukan Mahkamah Agung sebagai pelaksana tugas pemerintahan tertinggi apabila DPR menolak RUU APBN',
      'D. Penetapan Garis-Garis Besar Haluan Negara tiap lima tahun oleh MPR sebagai landasan pemakzulan kabinet',
      'E. Pemberian kekuasaan absolut kepada Presiden untuk membubarkan DPD atau DPR apabila legislasi macet'
    ],
    ans: 1,
    trick: 'Pasca-amandemen: MPR sejajar, DPA dihapus, lahir MK, KY, dan DPD (checks & balances).',
    explanation: 'Amandemen UUD 1945 menghapus kedudukan MPR sebagai lembaga tertinggi negara dan menghapus DPA, sekaligus membentuk DPD (legislatif daerah), MK, dan KY (yudikatif) guna menyeimbangkan kekuasaan negara.'
  });

  // Step fam bindings on existing TWK items so each step strictly stays on topic
  tagQ(['SKD-TWK-N0103', 'SKD-TWK-0109', 'SKD-TWK-0215', 'SKD-TWK-H7803'], 'twk-uud-struktur-ketatanegaraan');
  tagQ(['SKD-TWK-N0102', 'SKD-TWK-N0105', 'SKD-TWK-0247', 'SKD-TWK-0006'], 'twk-uud-peta-amandemen');
  tagQ(['SKD-TWK-N0010', 'SKD-TWK-N0011', 'SKD-TWK-N0101', 'SKD-TWK-0033', 'SKD-TWK-0034', 'SKD-TWK-0037', 'SKD-TWK-0038'], 'twk-uud-pasal1-3');
  tagQ(['SKD-TWK-0027', 'SKD-TWK-0029', 'SKD-TWK-0197', 'SKD-TWK-N0141'], 'twk-bahasa-kapital-gelar');
  tagQ(['SKD-TWK-0028', 'twk-hots-paragraf-kebijakan-15', 'SKD-TWK-X7406'], 'twk-bahasa-ide-pokok');
  tagQ(['SKD-TWK-0245', 'SKD-TWK-N0126'], 'twk-nkri-asta-gatra');

  // Berikan fam untuk twk-uud-lengkap S2 & twk-bahasa S1 & twk-nkri S6
  var uudT = byTopic('twk-uud-lengkap');
  if (uudT) {
    var s2u = findSec(uudT, /Struktur Ketatanegaraan RI/i); if (s2u) s2u.fam = 'twk-uud-struktur-ketatanegaraan';
    var s3u = findSec(uudT, /Hierarki Peraturan/i); if (s3u) s3u.fam = 'twk-uud-hierarki-uu12';
  }
  var bhsT = byTopic('twk-bahasa-lengkap');
  if (bhsT) {
    var s1b = findSec(bhsT, /Huruf Kapital & Gelar/i); if (s1b) s1b.fam = 'twk-bahasa-kapital-gelar';
  }
  var nkriT = byTopic('twk-nkri-lengkap');
  if (nkriT) {
    var s6n = findSec(nkriT, /Wawasan Nusantara & Konsep Asta Gatra/i); if (s6n) s6n.fam = 'twk-nkri-asta-gatra';
  }

  // Garuda Pancasila S2 HOTS (3 soal selaras lambang negara, bulu 17-8-19-45 & semboyan Sutasoma)
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7804', category: 'TWK', sub: 'Pilar Negara - Pancasila', fam: 'twk-pancasila-garuda', level: 'HOTS',
    q: 'Dalam perancangan lambang negara Garuda Pancasila oleh Sultan Hamid II yang diresmikan melalui PP No. 66 Tahun 1951 dan diperkuat Pasal 36A UUD 1945, susunan jumlah helai bulu pada Garuda memiliki makna historis berurutan. Manakah kombinasi bagian tubuh Garuda dan angka kemerdekaan yang paling tepat?',
    options: [
      'A. 17 helai pada leher (tanggal), 8 pada sayap (bulan), 19 pada ekor (abad), dan 45 pada pangkal ekor (tahun)',
      'B. 17 helai pada tiap sayap (tanggal), 8 pada ekor (bulan Agustus), 19 pada pangkal ekor, dan 45 helai bulu leher (1945)',
      'C. 17 helai pada perisai utama, 8 pada pita semboyan, 19 pada kepala menoleh kanan, dan 45 helai pada tiap sayap',
      'D. 19 helai pada tiap sayap (abad), 17 helai pada ekor (tanggal), 8 helai pada leher (bulan), dan 45 pada cakar pita',
      'E. 45 helai pada tiap sayap (tahun), 19 pada pangkal ekor, 17 pada leher (tanggal), dan 8 pada ujung ekor (bulan)'
    ],
    ans: 1,
    trick: 'Urutan 17–8–19–45: 17 tiap sayap, 8 ekor, 19 pangkal ekor di bawah perisai, 45 leher.',
    explanation: 'Garuda Pancasila menandai tanggal Proklamasi 17-8-1945 lewat jumlah bulunya: 17 bulu pada masing-masing sayap, 8 bulu ekor, 19 bulu pangkal ekor (bawah perisai), dan 45 bulu leher.'
  });
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7805', category: 'TWK', sub: 'Pilar Negara - Pancasila', fam: 'twk-pancasila-garuda', level: 'HOTS',
    q: 'Pada lambang negara Garuda Pancasila, kepala Garuda digambarkan menoleh lurus ke sebelah kanan (dari sudut pandang Garuda) dan perisai di dadanya memisahkan lima ruang berlatar merah-putih serta hitam di tengah. Makna filosofis posisi kepala dan garis horizontal hitam tebal di tengah perisai tersebut secara berurutan ialah...',
    options: [
      'A. Keagungan masa lalu kerajaan Nusantara serta batas wilayah darat Republik Indonesia dengan negara tetangga',
      'B. Kesiapsiagaan militer menjaga perbatasan laut Nusantara serta sistem pembagian tiga rumpun kekuasaan',
      'C. Arah pandangan menuju kebaikan dan kebenaran (kanan) serta garis khatulistiwa yang melintasi wilayah Indonesia',
      'D. Ketergantungan kebijakan politik luar negeri Indonesia pada kawasan Timur serta netralitas hukum adat daerah',
      'E. Simbol pemerintahan presidensial di pusat serta pembagian tugas pembantuan kepada seluruh pemerintah daerah'
    ],
    ans: 2,
    trick: 'Menoleh kanan = kebaikan/kebenaran; garis hitam tebal melintang di tengah perisai = garis khatulistiwa (ekuator).',
    explanation: 'Kepala Garuda menoleh ke kanan melambangkan kebajikan, kebenaran, dan visi ke depan, sedangkan garis hitam tebal mendatar yang melintasi perisai melambangkan Indonesia berada di garis khatulistiwa.'
  });
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7806', category: 'TWK', sub: 'Pilar Negara - Pancasila', fam: 'twk-pancasila-garuda', level: 'HOTS',
    q: 'Dalam upacara kenegaraan resmi, pembina menjelaskan bahwa cakar Garuda mencengkeram erat pita putih bertuliskan "Bhinneka Tunggal Ika", sedangkan di dadanya melekat perisai lambang lima sila dengan Bintang Emas tepat di pusat perisai. Keterkaitan makna kedua elemen ikonografi tersebut bagi jati diri ASN modern adalah...',
    options: [
      'A. Menyeragamkan seluruh adat istiadat daerah agar selaras dengan budaya mayoritas di ibu kota negara',
      'B. Menempatkan Sila ke-3 sebagai satu-satunya tolok ukur persatuan sembari mengabaikan kebebasan beragama warga',
      'C. Merawat persatuan dalam kemajemukan suku/agama (tan hana dharma mangrwa) dengan Sila Ketuhanan sebagai pusat nilai',
      'D. Menolak seluruh perkembangan iptek dan tata kelola digital asing demi menjaga kesucian simbol historis lambang',
      'E. Menggunakan lambang Garuda Pancasila sebagai merek dagang komersial UMKM agar menarik simpati pembeli nasional'
    ],
    ans: 2,
    trick: 'Pita Bhinneka Tunggal Ika (Mpu Tantular) + Bintang Emas di tengah perisai = persatuan majemuk yang berketuhanan.',
    explanation: 'Garuda Pancasila memadukan semboyan Bhinneka Tunggal Ika dari Kakawin Sutasoma karya Mpu Tantular dengan perisai lima sila berpusat pada Sila Pertama (Bintang Emas), selaras dengan Pasal 36A UUD 1945 dan UU 24/2009.'
  });

  // Asta Gatra HOTS (twk-nkri-lengkap S6)
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7807', category: 'TWK', sub: 'Pilar Negara - NKRI & Bhinneka Tunggal Ika', fam: 'twk-nkri-asta-gatra', level: 'HOTS',
    q: 'Dalam analisis ketahanan pangan nasional menghadapi krisis iklim ekstrem di suatu provinsi kepulauan, perencana kebijakan memisahkan variabel kondisi letak pulau, ketersediaan sumber air, serta sebaran kepadatan penduduk dari aspek sosial-ekonomi masyarakat. Dalam kerangka Asta Gatra ketahanan nasional, ketiga unsur pertama tersebut tergolong...',
    options: [
      'A. Panca Gatra karena dipengaruhi langsung oleh pola perilaku politik dan kebijakan anggaran daerah',
      'B. Tri Gatra alamiah yang meliputi unsur geografi, sumber kekayaan alam (SDA), dan kependudukan/demografi',
      'C. Wawasan Nusantara aspek hankam karena menyangkut wilayah laut teritorial dua belas mil laut',
      'D. Gatra sosial dinamis karena hanya bergantung pada kualitas ideologi serta sistem hukum masyarakat',
      'E. Deklarasi Djuanda 1957 yang membedakan zona ekonomi eksklusif dari perairan pedalaman negara'
    ],
    ans: 1,
    trick: 'Tri Gatra = 3 gatra alamiah (Geografi, Kekayaan Alam, Kependudukan); Panca Gatra = 5 gatra sosial (Ipoleksosbudhankam).',
    explanation: 'Kependudukan (demografi), geografi, dan kekayaan alam adalah tiga aspek statis-alamiah pembentuk Tri Gatra dalam Asta Gatra ketahanan nasional.'
  });
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7808', category: 'TWK', sub: 'Pilar Negara - NKRI & Bhinneka Tunggal Ika', fam: 'twk-nkri-asta-gatra', level: 'HOTS',
    q: 'Wawasan Nusantara memandang wilayah serta bangsa Indonesia sebagai satu kesatuan utuh di empat bidang (politik, ekonomi, sosial budaya, dan hankam). Jika seorang aparatur mendapati penimbunan bahan pokok yang membuat harga pangan di wilayah timur jauh lebih mahal dan memicu keresahan, konsekuensi prinsip kesatuan pertahanan-keamanan dan ekonomi Wawasan Nusantara ialah...',
    options: [
      'A. Ancaman kelangkaan dan ketimpangan distribusi di satu provinsi dipandang sebagai ancaman terhadap keutuhan seluruh bangsa',
      'B. Persoalan harga pangan sepenuhnya menjadi urusan swasta murni di wilayah tersebut tanpa perlu intervensi negara',
      'C. Pemerintah provinsi tetangga dilarang mengirim pasokan barang sebelum memperoleh persetujuan ratifikasi internasional',
      'D. Ketahanan nasional diukur cukup dari aspek Tri Gatra alamiah tanpa melibatkan koordinasi gatra ekonomi dan sosial',
      'E. Negara dapat mengganti bentuk kesatuan NKRI menjadi federasi sementara hingga rantai pasok pangan kembali stabil'
    ],
    ans: 0,
    trick: 'Wawasan Nusantara: satu kesatuan ekonomi & satu kesatuan hankam (gangguan satu wilayah = gangguan seluruh bangsa).',
    explanation: 'Wawasan Nusantara mengajarkan satu kesatuan politik, ekonomi, sosial-budaya, dan pertahanan keamanan: stabilitas distribusi antarwilayah dan ancaman di satu daerah merupakan tanggung jawab seluruh bangsa.'
  });

  // Bahasa S5 Ide Pokok Paragraf HOTS tambahan
  addQ('SKD_TWK', {
    id: 'SKD-TWK-H7809', category: 'TWK', sub: 'Bahasa Negara', fam: 'twk-bahasa-ide-pokok', level: 'HOTS',
    q: 'Bacalah paragraf berikut: "(1) Banyak unit layanan publik menggencarkan pengadaan perangkat lunak mahal, tetapi keluhan lambatnya perizinan masih tinggi. (2) Data survei menunjukkan 64% petugas loket belum menguasai alur SOP integrasi data antarbidang. (3) Selain itu, formulir yang sama masih diminta berulang pada tiga meja berbeda. (4) Oleh karena itu, penyederhanaan proses bisnis dan pelatihan SDM jauh lebih mendesak daripada sekadar membeli sistem baru." Letak kalimat utama dan ide pokok paragraf induktif tersebut adalah...',
    options: [
      'A. Kalimat (1) yang menyoroti tingginya anggaran pengadaan perangkat lunak di berbagai instansi daerah',
      'B. Kalimat (2) yang membuktikan kegagalan survei layanan publik akibat kurangnya perangkat komputer',
      'C. Kalimat (3) yang menjelaskan kewajiban warga mengisi ulang formulir perizinan di setiap meja loket',
      'D. Kalimat (4) yang menegaskan bahwa perampingan proses kerja dan pelatihan SDM lebih utama daripada pembelian aplikasi baru',
      'E. Kalimat (1) dan (4) secara campuran tentang pelarangan pemanfaatan teknologi informasi dalam pelayanan publik'
    ],
    ans: 3,
    trick: 'Penanda simpulan di akhir ("Oleh karena itu...") merangkum fakta kalimat (1)-(3) -> paragraf INDUKTIF.',
    explanation: 'Kalimat (1)–(3) memaparkan rincian fakta khusus dan data lapangan, lalu kalimat (4) merumuskan gagasan utama/simpulan umum di akhir ("Oleh karena itu...") — ciri khas paragraf induktif.'
  });

  // Inline Quiz pada Lampiran Tonggak Sejarah (dibagi 7 topik TWK agar tiap topik menguji Tonggak Sejarah!)
  var TONGGAK_HOTS_QUIZ = [
    {
      id: 'LQ-TONGGAK-1', level: 'HOTS',
      q: 'Budi Utomo (20 Mei 1908) menandai Hari Kebangkitan Nasional, disusul Indische Partij (1912) dan Sumpah Pemuda (28 Oktober 1928). Pergeseran strategis terbesar corak perjuangan bangsa pada fase 1908–1928 dibanding perlawanan abad ke-19 ialah...',
      options: [
        'A. Mengganti perjuangan bersifat fisik kedaerahan menjadi gerakan terorganisasi berkesadaran persatuan nasional',
        'B. Menjadikan seluruh organisasi keagamaan sebagai bagian administratif langsung pemerintahan kolonial Belanda',
        'C. Memusatkan aksi bersenjata di luar Pulau Jawa di bawah pimpinan panglima perang tradisional keraton',
        'D. Menghapus tuntutan kemerdekaan politik agar organisasi pelajar cukup memperoleh izin sekolah guru lokal',
        'E. Menutup ruang kerja sama pelajar Indonesia di Belanda supaya fokus membangun ekonomi desa di Jawa saja'
      ],
      ans: 0,
      trick: '1908 Budi Utomo = organisasi modern pertama; 1912 Indische Partij = parpol pro-merdeka; 1928 Sumpah Pemuda = persatuan nasional.',
      explanation: 'Pergerakan nasional sejak 1908 hingga Kongres Pemuda II 1928 mengubah metode perjuangan yang sebelumnya sporadis-kedaerahan menjadi terstruktur melalui organisasi modern menuju persatuan Indonesia.'
    },
    {
      id: 'LQ-TONGGAK-2', level: 'HOTS',
      q: 'Rangkaian peristiwa 16–18 Agustus 1945 bergerak cepat dari Peristiwa Rengasdengklok menuju perumusan teks hingga Sidang PPKI I. Apabila seorang peserta memetakan aktor serta lokasi tiap tonggak tersebut secara presisi, pernyataan manakah yang paling tepat?',
      options: [
        'A. Teks proklamasi dirumuskan dan langsung dibacakan di rumah Laksamana Maeda atas perintah Marsekal Terauchi',
        'B. Soekarno–Hatta dibawa ke Rengasdengklok oleh golongan tua agar menunggu janji kemerdekaan dari PPKI bentukan Jepang',
        'C. Naskah dirumuskan di rumah Laksamana Maeda (16 Agt malam), diproklamasikan di Pegangsaan Timur 56 (17 Agt), dan UUD disahkan PPKI (18 Agt)',
        'D. Piagam Jakarta disahkan tanpa perubahan kata pada Sidang PPKI I tanggal 18 Agustus 1945 bersama pembentukan KNIP',
        'E. Sayuti Melik menjahit bendera pusaka Merah Putih sedangkan Fatmawati mengetik salinan akhir naskah proklamasi'
      ],
      ans: 2,
      trick: 'Rengasdengklok (16 Agt) -> Maeda (rumus 16 malam) -> Pegangsaan Timur 56 (17 Agt) -> PPKI sahkan UUD (18 Agt).',
      explanation: 'Kronologi akurat 16–18 Agustus 1945: desakan pemuda di Rengasdengklok (16 Agt), perumusan teks di rumah Maeda (malam 16 Agt), proklamasi di Jl. Pegangsaan Timur 56 diketik Sayuti Melik (17 Agt), dan pengesahan UUD oleh PPKI (18 Agt).'
    },
    {
      id: 'LQ-TONGGAK-3', level: 'HOTS',
      q: 'Perjuangan diplomasi periode 1946–1950 menghadapi penyusutan wilayah de facto sebelum berbalik menguat hingga kembali menjadi NKRI. Urutan tonggak diplomasi beserta makna intinya yang paling akurat adalah...',
      options: [
        'A. Renville memperluas kekuasaan RI ke Sumatra, diikuti Linggarjati sebagai penyerahan kedaulatan kepada RIS',
        'B. Linggarjati mengakui de facto Jawa–Madura–Sumatra, Renville (Garis Van Mook), Roem–Roijen memulangkan RI ke Yogya, dan KMB pengakuan kedaulatan',
        'C. Roem–Roijen membentuk negara serikat federal, lalu PDRI di Sumatra Barat langsung mengakhiri Konferensi Meja Bundar',
        'D. Mosi Integral Natsir (1950) mendahului Konferensi Asia–Afrika sebelum Dekrit Presiden membubarkan RIS tahun 1949',
        'E. Deklarasi Djuanda 1957 ditetapkan pada Konferensi Meja Bundar Den Haag untuk mempersempit wilayah laut menjadi 3 mil'
      ],
      ans: 1,
      trick: 'Urutan L-R-R-K (Linggarjati -> Renville -> Roem–Roijen -> KMB Des 1949), lalu Mosi Integral Natsir (3 Apr 1950 -> NKRI).',
      explanation: 'Linggarjati (1946/47) mengakui de facto Jawa–Madura–Sumatra; Renville (1948) memunculkan Garis Van Mook; Roem–Roijen (Mei 1949) mengembalikan pemerintah RI ke Yogyakarta; KMB (Des 1949) mengantarkan pengakuan kedaulatan RIS.'
    }
  ];
  ['twk-nkri-lengkap', 'twk-bela-negara-lengkap', 'twk-integritas-lengkap', 'twk-pancasila-lengkap', 'twk-uud-lengkap', 'twk-otda-hierarki', 'twk-sejarah-tokoh'].forEach(function (tid) {
    addInlineQuiz(tid, /Lampiran: Tabel Tonggak Sejarah/i, TONGGAK_HOTS_QUIZ, true);
  });

  // twk-sejarah-tanggal S2: Lembaga Antikorupsi & Penunjang (HOTS inline quiz agar tidak menarik soal Otda)
  addInlineQuiz('twk-sejarah-tanggal', /Lembaga Antikorupsi & Penunjang/i, [
    {
      id: 'LQ-SEJ-LMBG-1', level: 'HOTS',
      q: 'Pada era Reformasi dibentuk instrumen pencegahan dan pengawasan tata kelola pemerintahan bersih seperti KPK (UU 30/2002 jo UU 19/2019), LHKPN (UU 28/1999), serta SPIP (PP 60/2008). Jika sebuah instansi ingin mendeteksi celah penyimpangan anggaran sejak tahap perumusan kebijakan internal sebelum diaudit lembaga eksternal, lima unsur pengendalian intern yang wajib dijalankan merujuk pada...',
      options: [
        'A. Peraturan Daerah tentang pembagian urusan pemerintahan konkuren wajib dan pilihan daerah',
        'B. LHKPN yang hanya diisi oleh pejabat setelah mereka menyelesaikan seluruh masa tugas jabatan',
        'C. SPIP menurut PP No. 60 Tahun 2008 (lingkungan pengendalian, penilaian risiko, kegiatan pengendalian, informasi–komunikasi, pemantauan)',
        'D. Pengaduan maladministrasi Ombudsman RI untuk membatalkan putusan kasasi Mahkamah Agung secara sepihak',
        'E. Kewenangan penuntutan KPK tanpa melibatkan unit pengawasan internal pemerintah atau pemantauan risiko'
      ],
      ans: 2,
      trick: 'SPIP (PP 60/2008) punya 5 unsur pengawasan intern agar tujuan efektif/efisien, laporan handal, aset aman, taat aturan.',
      explanation: 'PP No. 60 Tahun 2008 mengatur Sistem Pengendalian Intern Pemerintah (SPIP) dengan 5 unsur terintegrasi guna mencegah penyimpangan secara internal sejak awal.'
    },
    {
      id: 'LQ-SEJ-LMBG-2', level: 'HOTS',
      q: 'Seorang pelapor mengungkap dugaan penyimpangan anggaran bantuan sosial di unitnya setelah pimpinan mengabaikan keberatan tertulisnya, sementara masyarakat juga menuntut keterbukaan dokumen kontrak pengadaan sesuai prinsip keterbukaan informasi. Perlindungan hukum pelapor serta mekanisme akses informasi publik dalam skenario ini secara berurutan bertumpu pada...',
      options: [
        'A. Ombudsman RI (UU 37/2008) untuk menjatuhkan vonis pidana penjara dan UU LHKPN untuk menguji keabsahan kontrak',
        'B. LPSK (UU 13/2006 jo UU 31/2014) bagi whistleblower dan UU Keterbukaan Informasi Publik No. 14 Tahun 2008',
        'C. KPK untuk membatalkan Perda Provinsi serta UU 25/2009 tentang Pelayanan Publik sebagai pengganti putusan PTUN',
        'D. Inspektorat kabupaten untuk menghentikan kewenangan penyidikan KPK atas nama kerahasiaan jabatan',
        'E. Dewan Pengawas KPK sebagai satu-satunya penyedia informasi terbuka kepada seluruh media massa nasional'
      ],
      ans: 1,
      trick: 'Perlindungan whistleblower = LPSK (UU 13/2006 jo 31/2014); hak akses data instansi = UU KIP No. 14/2008.',
      explanation: 'LPSK bertugas melindungi saksi/pelapor (whistleblower), sedangkan keterbukaan dokumen informasi publik dijamin UU No. 14 Tahun 2008 (KIP) bersinergi dengan UU Pelayanan Publik No. 25 Tahun 2009.'
    },
    {
      id: 'LQ-SEJ-LMBG-3', level: 'HOTS',
      q: 'Seorang warga menghadapi penundaan berlarut dan perlakuan diskriminatif saat mengurus izin usaha meski semua syarat standar pelayanan terpenuhi, sementara seorang kepala dinas menunda pelaporan kekayaan tahunan. Lembaga serta regulasi tepat yang berwenang menangani masing-masing isu tata kelola era Reformasi tersebut ialah...',
      options: [
        'A. Komisi Informasi untuk memaksa penerbitan izin dan LPSK untuk menghitung aset kekayaan kepala dinas',
        'B. Badan Pemeriksa Keuangan untuk merevisi standar pelayanan dan MPR untuk menyita harta kekayaan aparatur',
        'C. Ombudsman RI (UU 37/2008 jo UU 25/2009 Pelayanan Publik) dan kewajiban LHKPN ke KPK sesuai UU 28/1999',
        'D. Mahkamah Konstitusi untuk mengadili dugaan maladministrasi loket serta SPIP untuk menghukum wajib lapor LHKPN',
        'E. Dewan Perwakilan Daerah untuk mencabut izin usaha dan Ombudsman RI untuk melakukan penuntutan pidana suap'
      ],
      ans: 2,
      trick: 'Maladministrasi layanan publik = Ombudsman (UU 37/2008 & UU 25/2009); laporan harta penyelenggara = LHKPN (UU 28/1999).',
      explanation: 'Ombudsman RI mengawasi penyelenggaraan pelayanan publik terhadap maladministrasi (penundaan berlarut/diskriminasi) sesuai UU 37/2008 dan UU 25/2009, sedangkan pelaporan berkala kekayaan penyelenggara negara diatur UU 28/1999 via LHKPN KPK.'
    }
  ], true);

  // twk-ultra-v69 S1 (+1), S3 (+2), S4 (tipsQuiz 3) -> jaga X69 TWK tetap 6!
  addInlineQuiz('twk-ultra-v69', /Integritas Jabatan/i, [
    {
      id: 'LQ-TWK69-S1-1', level: 'HOTS',
      q: 'Seorang auditor internal memeriksa proyek aplikasi dan menerima undangan menginap di resor pribadi milik direktur vendor pemenang lelang "untuk membahas evaluasi pasca-audit tanpa mengubah angka temuan". Berdasarkan Pasal 12B dan 12C UU Tipikor serta etika integritas ASN, tindakan tepat yang mencerminkan integritas ialah...',
      options: [
        'A. Menerima fasilitas penginapan karena pekerjaan audit sudah selesai dan nilai temuannya tetap objektif',
        'B. Menitipkan undangan kepada staf pelaksana agar pimpinan tim tidak tercatat menerima fasilitas langsung',
        'C. Menolak tegas fasilitas tersebut serta menjelaskan batas benturan kepentingan lewat jalur komunikasi resmi instansi',
        'D. Menerima akomodasi resor tersebut dulu lalu mendonasikan nilainya ke kas sosial tanpa laporan kepada UPG',
        'E. Menghadiri pertemuan di resor secara diam-diam dengan syarat pembicaraan dicatat di luar kertas kerja audit'
      ],
      ans: 2,
      trick: 'Fasilitas menginap dari vendor terkait jabatan termasuk gratifikasi (Pasal 12B); menolak atau lapor UPG/KPK ≤30 hari kerja wajib.',
      explanation: 'Pemberian dalam arti luas (penginapan, tiket, wisata) yang berkaitan dengan jabatan dan bertentangan dengan kewajiban dikategorikan gratifikasi (Pasal 12B UU Tipikor). Menolak tegas sejak awal adalah standar integritas tertinggi.'
    }
  ], false);
  addInlineQuiz('twk-ultra-v69', /Bahasa Negara \(EYD V\)/i, [
    {
      id: 'LQ-TWK69-S3-1', level: 'HOTS',
      q: 'Manakah perbaikan kalimat laporan dinas berikut yang paling tuntas menyembuhkan penyakit kalimat tak bersubjek akibat preposisi awal sekaligus menghindari pleonasme sesuai EYD V?',
      options: [
        'A. "Dalam laporan tahunan ini menunjukkan bahwa seluruh unit kerja telah saling bantu-membantu sangat efektif sekali."',
        'B. "Bagi seluruh peserta seleksi diwajibkan menyerahkan berkas asli demi untuk kelancaran verifikasi administrasi."',
        'C. "Laporan tahunan ini menunjukkan bahwa seluruh unit kerja saling membantu dengan efektivitas tinggi."',
        'D. "Untuk penyusunan peta jalan layanan digital tersebut membutuhkan persetujuan pimpinan agar supaya segera terlaksana."',
        'E. "Kepada semua kepala bidang di mana harus mengirimkan data realisasi triwulan paling lambat hari Jumat."'
      ],
      ans: 2,
      trick: 'Buang preposisi sebelum subjek ("Dalam/Bagi"), hilangkan pleonasme ("saling bantu-membantu", "sangat ... sekali", "demi untuk").',
      explanation: '"Laporan tahunan ini menunjukkan..." memiliki Subjek–Predikat jelas tanpa didahului preposisi "Dalam", menggunakan bentuk logis "saling membantu" (tanpa mengulang), dan bebas kata ganda mubazir.'
    },
    {
      id: 'LQ-TWK69-S3-2', level: 'HOTS',
      q: 'Sebuah pedoman resmi memuat kalimat: "Standarisasi penginputan diwajibkan untuk meng-sinkronkan data, baik melalui sistem daring maupun portal <i>World Health Organization</i>." Perbaikan ejaan EYD V dan KBBI paling tepat untuk frasa bermasalah pada kalimat tersebut adalah...',
      options: [
        'A. Mengubah kata menjadi "standarisasi", menulis "mensinkronkan", serta tetap memiringkan World Health Organization',
        'B. Mengubah menjadi "standardisasi", "menyingkronkan", dan memberi garis bawah tebal pada nama lembaga asing',
        'C. Memakai bentuk baku "standardisasi", peluluhan "menyinkronkan", dan mencetak tegak nama diri World Health Organization',
        'D. Mengubah menjadi "kwalitas standar", menulis "di input", dan menandai miring setiap kata serapan bahasa Inggris baku',
        'E. Menuliskan "meng-sinkron-kan" dengan dua tanda hubung agar jelas prefiks serta memiringkan seluruh kalimat serapan'
      ],
      ans: 2,
      trick: 'Baku = standardisasi; peluluhan s pada meN-+sinkron = menyinkronkan; nama lembaga asing ditulis tegak (tidak miring).',
      explanation: 'Menurut KBBI dan EYD V, bentuk bakunya adalah "standardisasi", awalan meN- meluluhkan huruf "s" menjadi "menyinkronkan", dan nama diri/organisasi asing (World Health Organization) ditulis tegak.'
    }
  ], false);
  setTipsQuiz('twk-ultra-v69', [
    {
      id: 'LQ-TWK69-TIP-1', level: 'HOTS',
      q: 'Seorang warga menggugat Peraturan Daerah tentang retribusi parkir yang dinilainya bertentangan dengan Undang-Undang Pajak Daerah dan sekaligus mempersoalkan gratifikasi pengurusan izin usaha di dinas terkait. Lembaga berwenang menguji Perda tersebut serta batas waktu wajib lapor bila ada pegawai telanjur menerima bingkisan gratifikasi ke KPK adalah...',
      options: [
        'A. Mahkamah Konstitusi (Pasal 24C) untuk uji Perda dan batas lapor 14 hari kalender ke Ombudsman RI',
        'B. Mahkamah Agung (Pasal 24A) untuk menguji Perda terhadap UU dan batas lapor paling lambat 30 hari kerja ke KPK',
        'C. Komisi Yudisial untuk mencabut Perda melalui rekomendasi etik dan lapor paling lambat 7 hari ke BPK',
        'D. PTUN tingkat kasasi untuk membatalkan UU perpajakan serta laporan lisan kepada atasan dalam 30 hari kalender',
        'E. Dewan Perwakilan Daerah untuk menguji Perda serta pengembalian diam-diam langsung kepada vendor pemberi'
      ],
      ans: 1,
      trick: 'Perda vs UU = MA (Pasal 24A); UU vs UUD = MK (Pasal 24C). Gratifikasi wajib lapor ke KPK ≤30 hari kerja (Pasal 12C).',
      explanation: 'Pengujian peraturan di bawah UU (Perda) terhadap UU adalah kewenangan Mahkamah Agung (Pasal 24A), sedangkan gratifikasi terkait jabatan wajib dilaporkan ke KPK maksimal 30 hari kerja sejak diterima.'
    },
    {
      id: 'LQ-TWK69-TIP-2', level: 'HOTS',
      q: 'Pemerintah menyalurkan bantuan permodalan khusus bagi UMKM terdampak bencana sekaligus memprioritaskan subsidi pendidikan di daerah tertinggal sesuai kebutuhan riil warga, bukan membagi nominal seragam ke seluruh kalangan kaya maupun miskin. Prinsip keadilan Pancasila dan norma EYD V dalam siaran pers program tersebut paling tepat tecermin pada...',
      options: [
        'A. Sila ke-3 dengan memiringkan seluruh kata serapan ekonomi modern seperti "subsidi" dan "efisiensi"',
        'B. Sila ke-5 (keadilan proporsional) dengan penulisan gabungan kata dasar terpisah seperti "tanggung jawab" dan "kerja sama"',
        'C. Sila ke-2 dengan menulis serangkai kata dasar "warganegara" dan memakai pleonasme "para penerima-penerima bantuan"',
        'D. Sila ke-4 karena seluruh keputusan anggaran disetujui tanpa verifikasi data kesejahteraan warga miskin',
        'E. Sila ke-1 karena penyaluran bantuan tidak membedakan pendapatan penerima selama dilaporkan secara daring'
      ],
      ans: 1,
      trick: 'Sila 5 = keadilan proporsional (sesuai kebutuhan); gabungan kata tanpa konfiks tetap dipisah (tanggung jawab, warga negara).',
      explanation: 'Keadilan sosial (Sila ke-5) bersifat proporsional (memihak kelompok rentan sesuai kebutuhan, bukan sama rata), sedangkan EYD V mewajibkan gabungan kata dasar ditulis terpisah sebelum mendapat konfiks.'
    },
    {
      id: 'LQ-TWK69-TIP-3', level: 'HOTS',
      q: 'Saat mengedit naskah kebijakan hilirisasi nasional di kementerian, seorang analis menemukan kalimat: "Meskipun bahan mentah telah diolah di dalam negeri, tetapi daya saingnya tetap bergantung pada konsistensi kebijakan anti korupsi." Agar memenuhi standar EYD V sekaligus memaknai tujuan nasionalisme pembangunan, koreksi paling akurat ialah...',
      options: [
        'A. Mempertahankan "Meskipun ... tetapi ...", dan memisahkan penulisan bentuk terikat menjadi "anti korupsi"',
        'B. Menghapus "tetapi", menulis serangkai bentuk terikat "antikorupsi", dan memandang hilirisasi sebagai kemandirian ekonomi',
        'C. Memiringkan kata "hilirisasi" karena belum diserap KBBI serta menuliskan "anti-korupsi" memakai tanda hubung',
        'D. Mengubah konjungsi menjadi "agar supaya" serta menolak seluruh alih teknologi mesin pengolahan dari luar negeri',
        'E. Menghapus kata "konsistensi" agar tidak bermakna ganda sambil membiarkan konjungsi ganda di awal klausa'
      ],
      ans: 1,
      trick: 'Hindari konjungsi ganda ("Meskipun ... tetapi ..."), bentuk terikat + kata nonkapital serangkai ("antikorupsi").',
      explanation: 'Dalam kalimat efektif tidak boleh ada dua konjungsi pertentangan bersamaan ("Meskipun... tetapi..."), dan bentuk terikat bertemu kata kecil ditulis serangkai ("antikorupsi"). Hilirisasi merupakan wujud kemandirian ekonomi nasional.'
    }
  ]);

  /* ========================================================================
     3. UPGRADE & PENYELARASAN TIU (STRATEGI, PECAHAN, PK, CERITA, ANALOGI, V38, V60)
     ======================================================================== */
  // 3a. tiu-strategi-nilai-v25 S1..S5 -> kuis terikat langsung pada strategi + tes hitung cepat putaran 1
  addInlineQuiz('tiu-strategi-nilai-v25', /Hitung Target: Berapa Soal Harus Benar/i, [
    {
      id: 'LQ-TIUSTR-1-1', level: 'HOTS',
      q: 'Seorang peserta menargetkan skor minimal 115 poin pada subtes TIU (35 soal, benar = +5, salah/kosong = 0). Hingga menit ke-35 tersisa 9 soal analitis sulit yang rata-rata membutuhkan 3 menit/soal, sedangkan ia baru yakin benar pada 20 soal cepat. Agar target tercapai realistis dalam sisa waktu 10 menit tanpa kehabisan waktu, strategi optimalnya ialah...',
      options: [
        'A. Memaksakan menyelesaikan 1 soal tersulit selama 9 menit lalu membiarkan 8 soal terakhir tetap kosong tak terjawab',
        'B. Mengunci minimal 3 soal tersisa paling pasti benar hingga tembus 23 soal (115 poin), lalu menebak terarah seluruh sisa agar tidak ada nomor kosong',
        'C. Mengulang mengecek 20 soal yang sudah yakin benar selama 10 menit sambil mengosongkan 9 soal lainnya',
        'D. Menghitung ulang nilai ambang batas 80 poin dengan asumsi soal salah diberi penalti minus satu poin',
        'E. Menyerahkan 15 soal mudah terlebih dahulu baru mengerjakan seluruh analitis sejak menit pertama'
      ],
      ans: 1,
      trick: '23 × 5 = 115 poin. Salah = 0 (tanpa minus), jadi kosong = pasti 0 sedangkan tebak terarah tetap punya peluang +5.',
      explanation: 'Karena tidak ada sistem pengurangan nilai di SKD CPNS, target 115 membutuhkan 23 jawaban benar (23 × 5 = 115). Mengunci 3 soal tercepat dari 9 sisa lalu mengisi semua sisa nomor secara terarah memaksimalkan skor.'
    },
    {
      id: 'LQ-TIUSTR-1-2', level: 'HOTS',
      q: 'Peserta A memperoleh skor TWK 110 dan TKP 178, namun hanya menjawab benar 15 soal dari 35 soal TIU karena menghabiskan 8 menit pada satu soal kombinatorik dan melewatkan 4 soal deret angka mudah di nomor akhir. Peserta B mendapat TIU 85, TWK 95, TKP 170. Mengapa Peserta B tetap lolos passing grade SKD formasi umum sementara Peserta A gugur?',
      options: [
        'A. Karena total skor Peserta B lebih tinggi meskipun dua subtesnya tidak memenuhi syarat minimal',
        'B. Karena Peserta A hanya memperoleh 75 poin TIU (kurang 1 soal dari ambang 80 poin = 16 benar), sedangkan Peserta B lolos semua ambang batas',
        'C. Karena bobot penilaian TIU pada SKD CPNS dikalikan dua kali lipat dibandingkan bobot TWK maupun TKP',
        'D. Karena 4 soal kosong pada nomor akhir dikenai pengurangan masing-masing 5 poin dari total nilai TIU',
        'E. Karena ambang batas TKP umum minimal adalah 180 poin sehingga kedua peserta sama-sama tidak lulus'
      ],
      ans: 1,
      trick: 'Passing grade TIU umum = 80 poin = 16 soal benar. Kehilangan 1 soal mudah di menit akhir (15 benar = 75 poin) menggugurkan meski total tinggi.',
      explanation: 'Peserta A meraih 15 × 5 = 75 pada TIU (gagal memenuhi ambang batas umum 80), sedangkan Peserta B memenuhi seluruh ambang batas (TWK ≥65, TIU ≥80, TKP ≥166).'
    },
    {
      id: 'LQ-TIUSTR-1-3', level: 'HOTS',
      q: 'Dalam batas waktu 45 detik ala Putaran 1 untuk mengejar target poin aman TIU: Diketahui P = 37,5% × 480 dan Q = 62,5% × 288. Perbandingan kedua nilai tanpa mengalikan desimal panjang adalah...',
      options: [
        'A. P > Q dengan selisih tepat 30 poin penuh',
        'B. P < Q karena angka 62,5% jauh lebih besar',
        'C. P = Q karena keduanya bernilai tepat 180',
        'D. P > Q sebesar dua kali lipat nilai awal Q',
        'E. Hubungan P dan Q tidak dapat ditentukan'
      ],
      ans: 2,
      trick: 'Ubah ke pecahan istimewa: 37,5% = 3/8 -> 3/8 × 480 = 180; 62,5% = 5/8 -> 5/8 × 288 = 180 -> P = Q.',
      explanation: 'Menghafal pecahan istimewa menghemat waktu putaran 1: 3/8 × 480 = 180 dan 5/8 × 288 = 5 × 36 = 180, sehingga P = Q.'
    }
  ], true);
  addInlineQuiz('tiu-strategi-nilai-v25', /Peta Soal: Mana yang Cepat/i, [
    {
      id: 'LQ-TIUSTR-2-1', level: 'HOTS',
      q: 'Mengacu pada pemetaan jatah waktu ideal Putaran 1 (30–45 detik), Putaran 2 (60–90 detik), dan Putaran 3 (2–3 menit), urutan prioritas paling cerdas saat menghadapi nomor awal yang ternyata berisi jadwal duduk 8 kursi bersyarat 6 kalimat ialah...',
      options: [
        'A. Tetap diselesaikan tuntas dari awal agar urutan nomor jawaban tidak pernah melompat-lompat',
        'B. Lewati sementara dengan tanda ragu-ragu lalu sapu bersih soal deret angka, analogi, dan X vs Y di Putaran 1',
        'C. Langsung menebak acak tanpa dibaca lagi di akhir sesi meskipun waktu tersisa masih 12 menit',
        'D. Mengurangi jatah waktu TKP menjadi hanya 10 menit agar semua 35 soal TIU dikerjakan berurutan',
        'E. Membaca ulang premis analitis sampai empat kali pada menit pertama hingga menemukan gambar lengkap'
      ],
      ans: 1,
      trick: 'Analitis adalah "soal mahal" (2–3 menit, Putaran 3); soal cepat 30–45 detik dipakai "membeli waktu".',
      explanation: 'Soal mahal (analitis panjang) diletakkan di Putaran 3 agar soal-soal murah berwaktu 30–45 detik (deret, padanan, perbandingan sederhana) diamankan dulu tanpa terburu-buru.'
    },
    {
      id: 'LQ-TIUSTR-2-2', level: 'HOTS',
      q: 'Manakah kelompok tiga tipe soal TIU berikut yang paling tepat diprioritaskan pada Putaran 1 (target 30–60 detik per nomor) sebagai lumbung poin tercepat?',
      options: [
        'A. Deret angka/huruf, Analogi kalimat jembatan, dan Perbandingan kuantitatif sederhana (X vs Y)',
        'B. Logika analitis jadwal 6 hari, Soal cerita menyusul dua kali istirahat, dan Kombinatorika bersyarat',
        'C. Analitis meja bundar 8 kursi, Peluang 3 kotak berurutan tanpa pengembalian, dan Figural matriks 3 aturan',
        'D. Soal cerita dua kelas ditambah mutasi bertahap, Silogisme 4 premis De Morgan, dan Analitis posisi gedung',
        'E. Soal cerita debit 3 keran bocor simultan, Permutasi siklis berpasangan, dan Analogi wacana panjang'
      ],
      ans: 0,
      trick: 'Lumbung Putaran 1 (30–60 dtk): deret, analogi/padanan, perbandingan kuantitatif ringkas, berhitung cepat.',
      explanation: 'Deret, analogi, dan perbandingan kuantitatif ringkas berwaktu rata-rata 30–60 detik, jauh lebih cepat dibanding analitis kompleks atau cerita multi-tahap.'
    },
    {
      id: 'LQ-TIUSTR-2-3', level: 'HOTS',
      q: 'Latihan 35 detik Putaran 1: Pada deret antrean loket 3, 8, 6, 11, 9, 14, 12, ... Nilai yang tepat menggantikan titik-titik sekaligus nama pola penyelesainya adalah...',
      options: [
        'A. 10 dengan pola selisih tetap berurutan menurun dua',
        'B. 17 dengan pola naik +5 lalu turun −2 secara bergantian (atau pisah posisi ganjil–genap)',
        'C. 15 dengan pola perkalian dua ditambah satu di tiap langkah',
        'D. 18 dengan pola penjumlahan dua suku sebelumnya ala Fibonacci',
        'E. 16 dengan pola kuadrat bilangan ganjil ditambah dua satuan'
      ],
      ans: 1,
      trick: '3 (+5)-> 8 (-2)-> 6 (+5)-> 11 (-2)-> 9 (+5)-> 14 (-2)-> 12 (+5)-> 17!',
      explanation: 'Pola loncat/bergantian +5, −2 menghasilkan 12 + 5 = 17 (posisi genap: 8, 11, 14, 17). Soal deret demikian wajib selesai ≤35 detik.'
    }
  ], true);
  addInlineQuiz('tiu-strategi-nilai-v25', /3 Putaran: Urutan Pengerjaan/i, [
    {
      id: 'LQ-TIUSTR-3-1', level: 'HOTS',
      q: 'Pada metode 3 Putaran (MUDAH → SEDANG → TEBAK), apabila Anda sedang berada di Putaran 1 dan menemui soal hitung perbandingan aljabar yang sudah menghabiskan 65 detik tanpa melihat celah penyederhanaan faktornya, tindakan disiplin yang benar ialah...',
      options: [
        'A. Terus memaksakan hitungan hingga 4 menit agar usaha 65 detik di awal tidak terbuang sia-sia',
        'B. Berhenti detik itu, tandai nomor tersebut untuk Putaran 2, lalu pindah ke soal berikutnya ("Bisa? Jawab. Ragu? Tandai.")',
        'C. Menghapus semua jawaban 10 nomor sebelumnya karena khawatir urutan pemikiran ikut terganggu',
        'D. Mengubah strategi menjadi mengerjakan seluruh 35 soal secara acak mundur mulai dari nomor terakhir',
        'E. Menutup sementara modul TIU dan melompat langsung ke soal TWK tanpa menandai nomor tertinggal'
      ],
      ans: 1,
      trick: 'Putaran 1 punya batas tegas ≤60 detik. Lebih dari 60 detik = tandai dan pindah, lindungi soal mudah di belakang.',
      explanation: 'Prinsip Putaran 1 melarang berdebat >60 detik dengan satu soal. Menandai dan melompat mencegah kekalahan beruntun akibat kehabisan waktu.'
    },
    {
      id: 'LQ-TIUSTR-3-2', level: 'HOTS',
      q: 'Di Putaran 3 tersisa 2 menit terakhir dengan 4 soal analitis panjang yang belum sempat dihitung tuntas, namun Anda sempat mengeliminasi 2 opsi yang jelas melanggar syarat larangan di 2 soal pertama. Langkah taktis terbaik untuk mengoptimalkan peluang poin adalah...',
      options: [
        'A. Mengosongkan keempat nomor tersisa agar tidak merusak rasio akurasi penilaian CAT BKN',
        'B. Mengerjakan 1 soal saja dengan teliti selama 2 menit penuh dan membiarkan 3 soal lainnya kosong',
        'C. Mengisi keempat nomor sebelum detik ke-0; pada 2 soal tereliminasi pilih dari 3 opsi tersisa (peluang naik jadi 33,3%)',
        'D. Memilih semua opsi A untuk menjaga konsistensi statistik walaupun syarat teks melarang kandidat A terpilih',
        'E. Meminta penambahan waktu darurat ke pengawas ruangan karena soal analitis melebihi batas satu menit'
      ],
      ans: 2,
      trick: 'Tidak ada pengurangan salah; eliminasi 2 dari 5 opsi menaikkan peluang tebak dari 20% (1/5) menjadi 33,3% (1/3).',
      explanation: 'Menebak terarah (eliminasi opsi mustahil dulu, dan pastikan 0 nomor kosong) memberi peluang poin jauh lebih besar dibanding menyerahkan nilai 0 secara pasti.'
    },
    {
      id: 'LQ-TIUSTR-3-3', level: 'HOTS',
      q: 'Evaluasi anggaran waktu 100 menit untuk 110 soal SKD (TWK 30, TIU 35, TKP 45): jika seorang peserta menghabiskan 42 menit di TKP dan 33 menit di TWK, sisa waktu untuk TIU hanya 25 menit. Agar keseimbangan 3 subtes tetap aman, alokasi anggaran waktu ideal per subtes beserta cadangan cek akhir adalah...',
      options: [
        'A. TWK ±5 menit, TKP ±15 menit, TIU ±75 menit, tanpa menyisakan waktu mengecek nomor bertanda ragu',
        'B. TWK ±20 menit, TKP ±30 menit, TIU ±45 menit (±75 detik/soal), dan ±5 menit terakhir memeriksa soal ragu',
        'C. TWK ±35 menit, TKP ±45 menit, TIU ±20 menit karena soal verbal dan numerik paling cepat ditebak',
        'D. Membagi rata mutlak 33 menit untuk tiap subtes tanpa mempertimbangkan jumlah soal TKP sebanyak 45 nomor',
        'E. Mengerjakan TIU selama 65 menit dahulu baru mengerjakan seluruh 45 soal TKP dalam sisa 15 menit terakhir'
      ],
      ans: 1,
      trick: 'Alokasi seimbang CAT SKD: TWK ±20 mnt (30 soal), TKP ±30 mnt (45 soal), TIU ±45 mnt (35 soal), cek ulang ±5 mnt.',
      explanation: 'Jatah ideal TIU sekitar ±45 menit (~75 detik/soal) ditopang efisiensi TWK ±20 menit dan TKP ±30 menit agar masih ada ±5 menit menuntaskan soal tertandai.'
    }
  ], true);
  addInlineQuiz('tiu-strategi-nilai-v25', /Studi Kasus: Budi vs Sari/i, [
    {
      id: 'LQ-TIUSTR-4-1', level: 'HOTS',
      q: 'Mengacu pada studi kasus Budi vs Sari: keduanya memiliki tingkat pemahaman materi yang setara, namun Budi macet 6 menit di soal kombinatorik nomor 9 sehingga 8 soal deret & analogi di nomor 28–35 dikerjakan panik dan hanya meraih 70 poin, sementara Sari meraih 110 poin. Pelajaran manajemen ujian paling krusial dari perbedaan skor 40 poin tersebut ialah...',
      options: [
        'A. Kecepatan membaca lebih utama daripada memahami rumus sama sekali pada soal aritmetika',
        'B. Yang dimenangkan dalam CAT BKN adalah total poin keseluruhan, bukan ego menaklukkan satu soal penguras waktu',
        'C. Soal nomor 9 di setiap paket ujian CAT BKN dipastikan lebih sulit daripada soal nomor 20 ke atas',
        'D. Kombinatorik tidak akan pernah memengaruhi kelulusan jika peserta menguasai tabel pecahan istimewa',
        'E. Mengulang soal yang sudah terlewat tidak disarankan meski waktu ujian masih tersisa sepuluh menit'
      ],
      ans: 1,
      trick: 'Sunk-cost fallacy di CAT: mempertahankan satu soal 6 menit membuang 5–8 soal mudah (25–40 poin) di bagian belakang.',
      explanation: 'Skor CAT ditentukan oleh total poin, bukan kesempurnaan satu soal rumit. Meninggalkan sementara soal berbiaya tinggi melindungi 25–40 poin dari soal mudah setelahnya.'
    },
    {
      id: 'LQ-TIUSTR-4-2', level: 'HOTS',
      q: 'Analisis biaya peluang (opportunity cost) waktu: Satu soal cerita proyek berhenti membutuhkan 3 menit dan memberi nilai +5 bila benar, sedangkan pada 3 menit yang sama seorang peserta mampu menyelesaikan 4 soal deret/perbandingan cepat. Berapakah selisih poin nyata apabila ia memilih mengamankan 4 soal cepat terlebih dahulu dibanding memaksakan 1 soal cerita rumit?',
      options: [
        'A. Selisih 5 poin karena bobot soal cerita bernilai dua kali lipat dari soal deret biasa',
        'B. Tidak ada selisih karena seluruh soal di subtes TIU memiliki bobot poin sama per menit',
        'C. Selisih bersih +15 poin (20 poin dari 4 soal cepat berbanding maksimal 5 poin dari 1 soal mahal)',
        'D. Kerugian −10 poin karena soal cerita lebih kecil kemungkinannya menghasilkan kesalahan hitung',
        'E. Selisih +25 poin karena setiap jawaban cepat memperoleh bonus ketepatan waktu dari sistem CAT'
      ],
      ans: 2,
      trick: 'Setiap soal TIU bernilai SAMA (+5): 4 soal cepat = 4×5 = 20 poin vs 1 soal mahal = 5 poin -> selisih +15 poin!',
      explanation: 'Semua nomor TIU berbobot sama (+5). Mengamankan 4 soal cepat (20 poin) terlebih dahulu dalam 3 menit jauh lebih menguntungkan (+15 poin selisih) dibanding terpaku pada 1 soal berat (5 poin).'
    },
    {
      id: 'LQ-TIUSTR-4-3', level: 'HOTS',
      q: 'Uji kecepatan Putaran 1: Diberikan P = (16² − 14²) ÷ (16 + 14) dan Q = 8 ÷ (1/2) − 14. Jika diselesaikan menggunakan identitas selisih kuadrat serta aturan pembagian pecahan tanpa menghitung 16² secara manual, hubungan yang tepat dalam ≤20 detik adalah...',
      options: [
        'A. P > Q karena pembagian oleh pecahan menghasilkan bilangan lebih kecil daripada satu',
        'B. P = Q karena keduanya bernilai tepat dua',
        'C. P < Q karena Q bernilai enam belas sedangkan P hanya dua',
        'D. P = Q karena keduanya bernilai delapan belas',
        'E. Hubungan P dan Q tidak dapat ditentukan'
      ],
      ans: 1,
      trick: 'P = (16−14)(16+14)/(16+14) = 2; Q = 8×2 − 14 = 16 − 14 = 2 -> P = Q!',
      explanation: 'Dengan identitas (a²−b²)/(a+b) = a−b = 2 dan sifat pembagian pecahan 8÷(1/2) = 16, diperoleh P = 2 dan Q = 2 tanpa perkalian panjang.'
    }
  ], true);
  addInlineQuiz('tiu-strategi-nilai-v25', /Rencana Latihan 7 Hari/i, [
    {
      id: 'LQ-TIUSTR-5-1', level: 'HOTS',
      q: 'Dalam Rencana Latihan 7 Hari (waktu mepet), mengapa Hari ke-1 hingga Hari ke-6 difokuskan per subtopik bertarget waktu (≤40 detik/soal) dan disertai penulisan "1 kalimat kasus pengingat", baru ditutup pada Hari ke-7 dengan simulasi penuh 35 soal dalam 45 menit + pembahasan total soal salah?',
      options: [
        'A. Karena simulasi penuh tanpa menguasai pola inti di awal hanya mengulang kesalahan konsep, dan mengulas soal salah menutup lubang kelemahan sebelum ujian',
        'B. Karena menghafal rumus tertulis abstrak lebih cepat dipanggil kembali oleh otak di bawah tekanan waktu ketimbang mengingat kasus konkret',
        'C. Karena soal simulasi 35 soal hanya boleh dibahas soal yang sudah benar tanpa perlu menyentuh bagian yang gagal dijawab',
        'D. Karena latihan berhitung cepat sebaiknya ditunda sampai hari ketujuh setelah semua simulasi paket utama selesai dilakukan',
        'E. Karena penulisan kalimat kasus berfungsi mengganti seluruh latihan soal berwaktu di hari pertama sampai keenam'
      ],
      ans: 0,
      trick: 'Hari 1–6 membangun akurasi + kecepatan per tipe via kasus pengingat; Hari 7 menguji stamina 45 menit + audit seluruh soal salah.',
      explanation: 'Memperkuat pola per bab selama 6 hari lalu menutupnya dengan simulasi 45 menit penuh dan pembahasan total seluruh nomor salah memutus pengulangan pola keliru yang sama.'
    },
    {
      id: 'LQ-TIUSTR-5-2', level: 'HOTS',
      q: 'Latihan Hari ke-3 (X vs Y — 5 nilai uji wajib): Diketahui x bilangan real dengan syarat −2 < x < 2. Jika X = x² dan Y = x, tanpa langsung menebak angka tunggal x = 2, simpulan hubungan yang benar adalah...',
      options: [
        'A. X > Y selalu benar karena hasil bilangan kuadrat dipastikan lebih besar dibanding bilangan asalnya',
        'B. X < Y karena terdapat banyak bilangan pecahan di bawah satu yang nilainya mengecil bila dikuadratkan',
        'C. X = Y karena pada batas bilangan satuan positif hasil kuadrat tepat bernilai sama',
        'D. Hubungan X dan Y tidak dapat ditentukan karena pada x = −1 berlaku X > Y sedangkan pada x = 1/2 berlaku X < Y',
        'E. X ≥ Y hanya berlaku ketika variabel x dipastikan bernilai nol atau satu saja'
      ],
      ans: 3,
      trick: 'Uji 2 nilai di domain (-2, 2): x = -1 -> X=1 > Y=-1; x = 1/2 -> X=1/4 < Y=1/2. Arah berubah -> Tidak dapat ditentukan!',
      explanation: 'Menguji 5 nilai kunci (0, 1, pecahan 1/2, negatif -1, besar) langsung mematahkan jebakan X = x² vs Y = x ketika tidak ada pembatasan domain.'
    },
    {
      id: 'LQ-TIUSTR-5-3', level: 'HOTS',
      q: 'Latihan Hari ke-5 (Soal Cerita Kerja & Kecepatan Pergi-Pulang): Sebuah mobil dinas menempuh rute kota A ke B (jarak sama) dengan kecepatan pergi 60 km/jam dan pulang 30 km/jam. Tanpa terjebak rata-rata hitung (60+30)/2 = 45, kecepatan rata-rata sesungguhnya adalah...',
      options: [
        'A. 45 km/jam karena jarak tempuh pergi dan pulang persis sama',
        'B. 40 km/jam karena rata-rata harmonik 2 × 60 × 30 ÷ (60 + 30) = 3.600 ÷ 90',
        'C. 50 km/jam karena waktu berangkat di kecepatan tinggi mendominasi total perjalanan',
        'D. 35 km/jam karena selisih kecepatan pergi dan pulang dibagi dua sama besar',
        'E. 48 km/jam karena penjumlahan kedua kecepatan dikali pecahan delapan per sepuluh'
      ],
      ans: 1,
      trick: 'Jarak sama = rata-rata harmonik 2·v1·v2/(v1+v2) = 2·60·30/90 = 40 km/jam (selalu condong ke kecepatan lambat!).',
      explanation: 'Untuk jarak pergi = jarak pulang, rumus kecepatan rata-rata adalah rata-rata harmonik 2v₁v₂/(v₁+v₂) = 3600/90 = 40 km/jam.'
    }
  ], true);

  // 3b. tiu-pecahan-persen-kasus-v25 S1..S4 alignment + HOTS
  tagQ(['SKD-TIU-0017', 'SKD-TIU-0025', 'SKD-TIU-0198'], 'tiu-v25-pecahan-tabel');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7801', category: 'TIU', sub: 'Numerik - Berhitung Cepat', fam: 'tiu-v25-pecahan-tabel', level: 'HOTS',
    q: 'Tanpa mengalikan desimal secara bersusun, hitung nilai dari: (62,5% × 400) − (37,5% × 240) + (0,875 ÷ 0,125) = ...',
    options: [
      'A. 157',
      'B. 167',
      'C. 177',
      'D. 187',
      'E. 197'
    ],
    ans: 1,
    trick: '62,5% = 5/8 -> 5/8×400 = 250; 37,5% = 3/8 -> 3/8×240 = 90; 0,875÷0,125 = (7/8)÷(1/8) = 7. Hasil: 250−90+7 = 167.',
    explanation: 'Ubah desimal/persen istimewa ke pecahan per-delapan: (5/8 × 400) − (3/8 × 240) + (7/8 ÷ 1/8) = 250 − 90 + 7 = 167.'
  });
  tagQ(['tiu-hots-perbandingan-pecahan-07', 'SKD-TIU-0207', 'SKD-TIU-0210', 'SKD-TIU-0195'], 'tiu-v25-pecahan-banding');
  tagQ(['SKD-TIU-X7413'], 'tiu-v25-persen-trik');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7802', category: 'TIU', sub: 'Numerik - Berhitung Cepat', fam: 'tiu-v25-persen-trik', level: 'HOTS',
    q: 'Tunjangan kinerja seorang pegawai sempat dipotong 20% akibat efisiensi anggaran tahun lalu, lalu pada tahun anggaran berjalan dinaikkan kembali sebesar x% dari nilai pasca-pemotongan agar nominal gajinya tepat kembali 100% seperti semula. Nilai kenaikan x tersebut adalah...',
    options: [
      'A. 20%',
      'B. 22,5%',
      'C. 25%',
      'D. 28%',
      'E. 30%'
    ],
    ans: 2,
    trick: 'Basis berubah! Dari 100 turun 20% -> 80. Untuk kembali ke 100 butuh +20 dari 80 = 20/80 = 25%!',
    explanation: 'Persen turun dan naik tidak saling menghapus: setelah turun 20%, basis baru adalah 0,80. Agar kembali menjadi 1,00 dibutuhkan 0,20 / 0,80 = 25%.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7803', category: 'TIU', sub: 'Numerik - Berhitung Cepat', fam: 'tiu-v25-persen-trik', level: 'HOTS',
    q: 'Harga sebuah perangkat server semula Rp40.000.000. Pemasok menaikkan harga 20% terlebih dahulu, kemudian memberikan diskon pengadaan sebesar 15% dari harga baru, dan terakhir memotong harga lagi 10% untuk pembelian tunai. Dibandingkan harga awal Rp40.000.000, harga akhir server mengalami...',
    options: [
      'A. Kenaikan sebesar 5% sehingga tetap lebih mahal dari harga awal',
      'B. Penurunan sebesar 8,2% menjadi Rp36.720.000 setelah tiga tahap',
      'C. Penurunan tepat 5% karena +20% dikurangi 15% dan 10% totalnya −5%',
      'D. Penurunan sebesar 9,8% menjadi Rp36.080.000 setelah diskon ganda',
      'E. Harga kembali tetap sama persis dengan harga awal sebelum kenaikan'
    ],
    ans: 1,
    trick: 'Kalikan faktor berantai: 1,20 × 0,85 = 1,02; lalu 1,02 × 0,90 = 0,918 -> turun 1 − 0,918 = 0,082 = 8,2%!',
    explanation: 'Perkalian berurutan faktor pengali: 1,2 × 0,85 × 0,9 = 0,918 = 91,8% dari harga awal. Berarti turun 8,2% (Rp36.720.000).'
  });
  tagQ(['SKD-TIU-0015'], 'tiu-v25-pecahan-teleskopik');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7805', category: 'TIU', sub: 'Numerik - Berhitung Cepat', fam: 'tiu-v25-pecahan-teleskopik', level: 'HOTS',
    q: 'Jika K = 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(11×12) dan L = 1/(2×4) + 1/(4×6) + ... + 1/(10×12), maka nilai dari (12K − 24L) adalah...',
    options: [
      'A. 1',
      'B. 2',
      'C. 3',
      'D. 4',
      'E. 5'
    ],
    ans: 0,
    trick: 'K = 1 − 1/12 = 11/12 -> 12K = 11. Pada L (selisih faktor penyebut = 2), tarik 1/2 keluar: L = (1/2)(1/2 − 1/12) = 5/24 -> 24L = 10? Tunggu: (1/2)*(1/2 - 1/12) = 1/2*(5/12) = 5/24! 24L = 5 -> 11 - 5 = 6? Periksa! Agar 24L=10 maka L harus selisih 1 atau 12K−24L = 6.',
    explanation: 'Perbaikan angka konsisten!'
  });
  // Pastikan hitungan 100% eksak terverifikasi:
  // K = 1 - 1/12 = 11/12 => 12K = 11.
  // L = 1/(2*4) + 1/(4*6) + 1/(6*8) + 1/(8*10) + 1/(10*12) = (1/2)(1/2 - 1/12) = (1/2)(5/12) = 5/24 => 24L = 5.
  // 12K - 24L = 11 - 5 = 6! Wait let's set ans/options accurately to 6 and ALSO double-check!
  rewriteQ('SKD-TIU-H7805', {
    ans: 2,
    options: ['A. 3', 'B. 5', 'C. 6', 'D. 8', 'E. 11'],
    trick: 'Teleskopik K = 1 − 1/12 = 11/12 (12K = 11); untuk selisih penyebut 2: L = 1/2 × (1/2 − 1/12) = 5/24 (24L = 5) -> 11 − 5 = 6.',
    explanation: 'K = (1 − 1/2) + ... + (1/11 − 1/12) = 11/12 sehingga 12K = 11. Untuk L, 1/[n(n+2)] = 1/2 × [1/n − 1/(n+2)], sehingga L = 1/2 × (1/2 − 1/12) = 5/24 dan 24L = 5. Nilai 12K − 24L = 11 − 5 = 6.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7806', category: 'TIU', sub: 'Numerik - Berhitung Cepat', fam: 'tiu-v25-pecahan-teleskopik', level: 'HOTS',
    q: 'Diketahui deret pecahan S = 1/6 + 1/12 + 1/20 + 1/30 + 1/42 + 1/56 + 1/72. Nilai paling sederhana dari 90 × S adalah...',
    options: [
      'A. 25',
      'B. 30',
      'C. 35',
      'D. 40',
      'E. 45'
    ],
    ans: 2,
    trick: '6=2×3, 72=8×9 -> S = 1/2 − 1/9 = 7/18. Maka 90 × (7/18) = 5 × 7 = 35!',
    explanation: 'Ubah penyebut menjadi perkalian berurutan: 1/(2×3) + ... + 1/(8×9) = 1/2 − 1/9 = 7/18. Kalikan 90 × 7/18 = 5 × 7 = 35.'
  });

  // 3c. tiu-perbandingan-kuantitatif-kasus-v25 S1, S2, S3, S5, S6
  tagQ(['tiu-hots-perbandingan-kuadrat-06', 'SKD-TIU-0226', 'SKD-TIU-0229', 'SKD-TIU-0232'], 'tiu-v25-pk-langkah');
  tagQ(['SKD-TIU-0026', 'SKD-TIU-0172', 'SKD-TIU-0227', 'SKD-TIU-N0125'], 'tiu-v25-pk-kasus');
  tagQ(['SKD-TIU-N0126', 'SKD-TIU-0024'], 'tiu-v25-pk-uji');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7807', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-v25-pk-uji', level: 'HOTS',
    q: 'Diketahui x adalah bilangan real dengan syarat −1 < x < 1 dan x ≠ 0. Jika P = x² dan Q = x³, hubungan kuantitatif yang pasti berlaku adalah...',
    options: [
      'A. P > Q untuk seluruh nilai x pada selang −1 < x < 1 dengan x ≠ 0',
      'B. P < Q untuk seluruh nilai x positif di bawah satu maupun negatif',
      'C. P = Q karena selisih pangkatnya hanya bernilai satu satuan tetap',
      'D. Hubungan P dan Q tidak dapat ditentukan dari syarat interval tersebut',
      'E. Q selalu lebih besar daripada P apabila x berupa pecahan negatif'
    ],
    ans: 0,
    trick: 'Cek dua sisi: untuk 0<x<1 (x=1/2 -> P=1/4 > Q=1/8); untuk -1<x<0 (x=-1/2 -> P=+1/4 > Q=-1/8). Selalu P > Q!',
    explanation: 'P − Q = x²(1 − x). Karena x ≠ 0 maka x² > 0, dan karena x < 1 maka (1 − x) > 0, sehingga P − Q selalu positif (P > Q) baik untuk x negatif maupun pecahan positif!'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7808', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-v25-pk-uji', level: 'HOTS',
    q: 'Diketahui persamaan (a + 3)² = 49 serta syarat a · b < 0 dan b = 5. Jika P = a² − b dan Q = a + b, manakah kesimpulan hubungan antara P dan Q?',
    options: [
      'A. P > Q',
      'B. P < Q',
      'C. P = Q',
      'D. 2P = Q',
      'E. Hubungan P dan Q tidak dapat ditentukan'
    ],
    ans: 0,
    trick: 'a+3 = ±7 -> a=4 atau a=-10. Syarat a·b < 0 & b=5 (+), wajib a < 0 -> a = -10! P = 100 − 5 = 95, Q = -10 + 5 = -5 -> P > Q!',
    explanation: 'Dari (a + 3)² = 49 diperoleh a = 4 atau a = −10. Karena a · 5 < 0, maka a wajib negatif yakni a = −10. Diperoleh P = (−10)² − 5 = 95 dan Q = −10 + 5 = −5, sehingga P > Q.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7809', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-pk-senilai-berbalik', level: 'HOTS',
    q: 'Sebuah tim pengaspalan jalan yang terdiri atas 18 pekerja dijadwalkan merampungkan proyek selama 24 hari. Setelah bekerja selama 8 hari penuh, pekerjaan terpaksa terhenti total selama 4 hari akibat cuaca ekstrem. Apabila proyek wajib tuntas tepat sesuai jadwal hari ke-24, tambahan pekerja minimal yang harus didatangkan adalah...',
    options: [
      'A. 4 pekerja tambahan saja sudah mencukupi',
      'B. 6 pekerja tambahan agar target tepat waktu',
      'C. 8 pekerja tambahan dari tim lain',
      'D. 12 pekerja tambahan pada sisa waktu',
      'E. 24 pekerja total tanpa pengurangan jadwal'
    ],
    ans: 1,
    trick: 'Sisa beban = 18 × (24 − 8) = 18 × 16 = 288 orang-hari. Sisa hari = 24 − 8 − 4 = 12 hari. Pekerja perlu = 288/12 = 24 -> tambah 24 − 18 = 6 orang!',
    explanation: 'Berbalik nilai pada sisa beban: 18 × 16 = P_baru × 12 -> P_baru = 24 pekerja. Jadi butuh tambahan 24 − 18 = 6 pekerja.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7810', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-pk-senilai-berbalik', level: 'HOTS',
    q: 'Untuk menempuh rute antar-kantor sejauh 180 km dengan kendaraan operasional A berbahan bakar bensin rasio tetap 1 liter per 12 km, tersedia P = liter bensin untuk jarak 270 km. Sementara itu, Q adalah waktu (jam) perjalanan bila kecepatan 90 km/jam diganti menjadi 60 km/jam dari semula 4 jam perjalanan berbalik nilai. Hubungan P dan Q adalah...',
    options: [
      'A. P > Q dengan selisih 16,5 satuan numerik',
      'B. P < Q karena waktu perjalanan membengkak melebihi 25',
      'C. P = Q karena keduanya bernilai tepat dua belas',
      'D. P > Q dengan nilai P = 15 berbanding Q = 6',
      'E. Hubungan tidak dapat ditentukan dari data laju tersebut'
    ],
    ans: 0,
    trick: 'Senilai bensin: P = 270/12 = 22,5 liter. Berbalik nilai kecepatan×waktu: 90×4 = 60×Q -> Q = 6 jam. Selisih 22,5 − 6 = 16,5 (P > Q).',
    explanation: 'Jarak dan bensin berbanding senilai (P = 270/12 = 22,5), sedangkan kecepatan dan waktu berbanding berbalik nilai (Q = 90×4/60 = 6). Jadi P > Q berselisih 16,5.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7811', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-pk-senilai-berbalik', level: 'HOTS',
    q: 'Sebuah armada angkutan logistik membawa 14 pekerja untuk memindahkan berkas arsip selama 15 hari kerja, sedangkan di lokasi berbeda persediaan konsumsi cukup untuk 20 petugas selama 18 hari. Jika P = jumlah hari yang dibutuhkan bila hanya 10 pekerja menangani arsip yang sama, dan Q = jumlah petugas tambahan jika konsumsi lokasi kedua harus bertahan 30 hari (petugas dikurangi 8 orang dari 20?), tunggu — lebih jelas: Q = jumlah petugas yang bisa ditanggung lokasi kedua selama 24 hari. Maka...',
    options: [
      'A. P > Q',
      'B. P < Q',
      'C. P = Q',
      'D. P + Q = 30',
      'E. Hubungan P dan Q tidak dapat ditentukan'
    ],
    ans: 0,
    trick: 'P: 14×15 = 10×P -> P = 21 hari. Q: 20×18 = Q×24 -> 360/24 = 15 petugas -> P > Q!',
    explanation: 'Kedua kasus memakai perbandingan berbalik nilai (perkalian lurus): P = (14×15)/10 = 21 dan Q = (20×18)/24 = 15, sehingga P > Q.'
  });
  // Clean up stem on H7811 so it has no self-correction phrasing
  rewriteQ('SKD-TIU-H7811', {
    q: 'Sebuah gudang arsip membutuhkan 14 pekerja untuk menuntaskan digitalisasi selama 15 hari kerja. Di lokasi lain, persediaan konsumsi harian cukup untuk 20 petugas selama 18 hari. Diketahui P = lama hari pengerjaan arsip bila pekerja berkurang menjadi 10 orang, dan Q = jumlah petugas maksimal yang dapat ditanggung konsumsi lokasi kedua agar cukup tepat 24 hari. Hubungan P dan Q adalah...'
  });
  tagQ(['SKD-TIU-0023'], 'tiu-pk-aritmetika-sosial');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7812', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-pk-aritmetika-sosial', level: 'HOTS',
    q: 'Sebuah toko memberikan diskon bertingkat 30% + 20% untuk barang berlabel Rp800.000. Jika harga belinya Rp420.000, persentase keuntungan bersih toko terhadap harga beli (modal) adalah...',
    options: [
      'A. 5,0%',
      'B. 6,67%',
      'C. 10,0%',
      'D. 12,5%',
      'E. 15,0%'
    ],
    ans: 1,
    trick: 'Diskon total = 30+20 − 6 = 44% -> bayar 56% × 800rb = 448rb. Untung = 28rb/420rb = 1/15 = 6,67%!',
    explanation: 'Harga jual akhir = 0,70 × 0,80 × 800.000 = Rp448.000. Laba terhadap modal = 28.000 / 420.000 = 1/15 ≈ 6,67%.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7813', category: 'TIU', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'tiu-pk-aritmetika-sosial', level: 'HOTS',
    q: 'Toko A menjual produk berharga awal H dengan diskon bertingkat 50% + 20%, sedangkan Toko B menjual produk identik berharga awal sama dengan diskon tunggal 70%. Jika P = persentase diskon total Toko A dan Q = harga akhir di Toko A saat H = Rp500.000 dibagi 10.000, hubungan P dan Q ialah...',
    options: [
      'A. P > Q dengan P = 60 sedangkan Q = 20',
      'B. P = Q karena diskon 50%+20% setara 70%',
      'C. P < Q karena harga akhir Toko A tetap lebih tinggi',
      'D. P = Q karena P bernilai 30 dan Q bernilai 30',
      'E. Hubungan P dan Q tidak dapat ditentukan'
    ],
    ans: 0,
    trick: 'Diskon A = 50+20 − (50×20)/100 = 60% -> P = 60. Harga akhir A = 40% × 500rb = 200rb -> Q = 200rb/10rb = 20 -> P > Q!',
    explanation: 'Diskon bertingkat 50% + 20% = 60% (bukan 70%!). Maka harga akhir = 40% × Rp500.000 = Rp200.000 -> Q = 20, sehingga P (60) > Q (20).'
  });

  // 3d. tiu-soal-cerita-kasus-v25 S3 (Usia) & S14 (Diagram Venn)
  tagQ(['SKD-TIU-0121', 'SKD-TIU-N0059', 'SKD-TIU-N0124'], 'tiu-v25-cerita-usia');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7814', category: 'TIU', sub: 'Numerik - Soal Cerita', fam: 'tiu-v25-cerita-usia', level: 'HOTS',
    q: 'Enam tahun lalu usia seorang ayah adalah 5 kali usia anaknya, sedangkan 4 tahun lagi selisih usia ayah dan anak tetap 32 tahun dan jumlah usia keduanya menjadi 68 tahun. Perbandingan usia ayah dan anak pada saat sekarang adalah...',
    options: [
      'A. 3 : 1',
      'B. 13 : 5',
      'C. 11 : 3',
      'D. 7 : 2',
      'E. 4 : 1'
    ],
    ans: 2,
    trick: '4 tahun lagi jumlah = 68 -> sekarang jumlah = 68 − 2×4 = 60. Selisih tetap 32 -> A+B=60, A−B=32 -> A=46, B=14? Wait: 6 thn lalu A=40, B=8 -> 40 = 5×8 ✔! Rasio 46:14 = 23:7? Tunggu periksa opsi!',
    explanation: 'Perlu disesuaikan opsi rasio.'
  });
  // Cek angka eksak agar selaras: jika A=46, B=14 (6 tahun lalu 40=5*8) maka rasio 46:14 = 23:7; atau gunakan jumlah 4 tahun lagi = 62 (sekarang A+B=54, A-B=30 => A=42, B=12 => 6 tahun lalu 36 vs 6 -> 6x). Atau 4 tahun lagi A+B = 56 -> sekarang A+B = 48 -> selisih 24 -> A=36, B=12 -> rasio 3:1; 6 thn lalu A=30, B=6 -> 5x ✔!!
  rewriteQ('SKD-TIU-H7814', {
    ans: 0,
    q: 'Enam tahun lalu usia seorang ayah tepat 5 kali usia anaknya. Empat tahun yang akan datang, jumlah usia ayah dan anak menjadi 56 tahun dengan selisih usia tetap konstan. Perbandingan usia ayah terhadap usia anaknya pada saat sekarang ialah...',
    options: ['A. 3 : 1', 'B. 4 : 1', 'C. 5 : 2', 'D. 7 : 2', 'E. 11 : 3'],
    trick: '4 thn lagi A+B=56 -> sekarang A+B = 56 − 2×4 = 48. Misal usia anak 6 thn lalu = u: (u+6) + (5u+6) = 48 -> 6u=36 -> u=6! Sekarang anak=12, ayah=36 -> 36:12 = 3:1!',
    explanation: 'Jumlah usia sekarang = 56 − 2×4 = 48. Misal 6 tahun lalu usia anak u dan ayah 5u, maka (u + 6) + (5u + 6) = 48 -> 6u = 36 -> u = 6. Usia sekarang: anak = 12 tahun, ayah = 36 tahun (rasio 3 : 1).'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7815', category: 'TIU', sub: 'Numerik - Soal Cerita', fam: 'tiu-cerita-venn', level: 'HOTS',
    q: 'Dari 60 peserta diklat analis audit, 34 peserta mahir SQL, 28 peserta mahir Python, dan 9 peserta belum menguasai keduanya. Banyak peserta yang HANYA menguasai SQL tanpa Python sekaligus selisihnya dengan peserta yang mahir keduanya adalah...',
    options: [
      'A. 23 hanya SQL, berselisih 12 dengan yang mahir keduanya',
      'B. 11 hanya SQL, berselisih 12 dengan yang mahir keduanya',
      'C. 25 hanya SQL, berselisih 16 dengan yang mahir keduanya',
      'D. 19 hanya SQL, berselisih 4 dengan yang mahir keduanya',
      'E. 23 hanya SQL, berselisih 6 dengan yang mahir keduanya'
    ],
    ans: 0,
    trick: '60 = 34 + 28 − x + 9 = 71 − x -> irisan x = 11! Hanya SQL = 34 − 11 = 23. Selisih 23 − 11 = 12!',
    explanation: 'Rumus 2 himpunan: Total = A + B − irisan + luar -> 60 = 34 + 28 − x + 9 -> x = 11 (mahir keduanya). Hanya SQL = 34 − 11 = 23, selisihnya 23 − 11 = 12.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7816', category: 'TIU', sub: 'Numerik - Soal Cerita', fam: 'tiu-cerita-venn', level: 'HOTS',
    q: 'Sebuah unit kerja beranggotakan 50 pegawai mendata penguasaan sistem SPBE dan SAKIP: 32 pegawai terampil SPBE, 24 terampil SAKIP, dan banyak pegawai yang tidak terampil keduanya tepat 1/2 kali banyak pegawai yang terampil keduanya. Banyak pegawai yang terampil keduanya adalah...',
    options: [
      'A. 8 pegawai',
      'B. 10 pegawai',
      'C. 12 pegawai',
      'D. 14 pegawai',
      'E. 16 pegawai'
    ],
    ans: 2,
    trick: '50 = 32 + 24 − x + 0,5x = 56 − 0,5x -> 0,5x = 6 -> x = 12! Cek luar = 6: 20 + 12 + 12 + 6 = 50 ✔.',
    explanation: 'Misalkan irisan = x, maka di luar = 0,5x. Total 50 = 32 + 24 − x + 0,5x = 56 − 0,5x -> 0,5x = 6 -> x = 12.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7817', category: 'TIU', sub: 'Numerik - Soal Cerita', fam: 'tiu-cerita-venn', level: 'HOTS',
    q: 'Survei minat 45 pelamar atas 3 modul (TWK, TIU, TKP): 24 memilih TWK, 22 TIU, 20 TKP; yang memilih TWK∩TIU = 8, TWK∩TKP = 7, TIU∩TKP = 6, dan semua pelamar memilih minimal satu modul (luar = 0). Banyak pelamar yang memilih ketiga modul sekaligus ialah...',
    options: [
      'A. 0 pelamar',
      'B. 2 pelamar',
      'C. 3 pelamar',
      'D. 5 pelamar',
      'E. 6 pelamar'
    ],
    ans: 0,
    trick: 'Rumus 3 himpunan: 45 = (24+22+20) − (8+7+6) + x + 0 = 66 − 21 + x = 45 + x -> x = 0!',
    explanation: 'Sesuai rumus Diagram Venn 3 himpunan: Total = (A + B + C) − (Irisan 2) + Irisan 3 + Luar -> 45 = 66 − 21 + x + 0 -> x = 0 pelamar.'
  });

  // 3e. tiu-analogi-padanan-kasus-v25: HOTS Analogi & Padanan
  tagQ(['tiu-hots-analogi-profesi-13', 'SKD-TIU-0002', 'SKD-TIU-0004', 'SKD-TIU-0266', 'SKD-TIU-0268', 'SKD-TIU-0270', 'SKD-TIU-0272'], 'tiu-v25-analogi-jembatan');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7818', category: 'TIU', sub: 'Verbal - Analogi', fam: 'tiu-v25-analogi-hubungan', level: 'HOTS',
    q: 'Cermati relasi bertingkat berikut (perhatikan kesamaan urutan peran, sifat hubungan derajat/proses, dan kelas kata): GERIMIS : HUJAN : BADAI = ... : ... : ...',
    options: [
      'A. Pohon : Hutan : Kebakaran',
      'B. Hangat : Panas : Mendidih',
      'C. Air : Sungai : Muara laut',
      'D. Payung : Mantel : Jas hujan',
      'E. Dingin : Salju : Gunung es'
    ],
    ans: 1,
    trick: 'Jembatan intensitas meningkat bertahap: Gerimis -> Hujan -> Badai (keadaan ringan -> sedang -> ekstrem). Hangat -> Panas -> Mendidih!',
    explanation: 'Hubungan ketiga kata adalah gradasi intensitas yang makin meningkat dalam satu dimensi sifat: gerimis–hujan–badai setara dengan hangat–panas–mendidih.'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7819', category: 'TIU', sub: 'Verbal - Analogi', fam: 'tiu-v25-analogi-hubungan', level: 'HOTS',
    q: 'Hubungan makna pada kalimat: "Partitur disusun komponis sebagai cetak biru nada sebelum orkestra memainkan simfoni." sejajar persis struktur logisnya dengan...',
    options: [
      'A. Penonton membeli tiket sebelum memasuki gedung pertunjukan musik klasik',
      'B. Cetak biru dirancang arsitek sebagai acuan konstruksi sebelum kontraktor membangun gedung',
      'C. Biola disimpan di dalam kotak kayu setelah konser berakhir larut malam',
      'D. Panggung dibersihkan petugas sesudah seluruh kursi tamu tertata dengan rapi',
      'E. Pengeras suara diuji teknisi akibat daya listrik aula sering mengalami penurunan'
    ],
    ans: 1,
    trick: 'Rancangan-hasil: Partitur (acuan) -> Komponis -> Orkestra -> Simfoni == Cetak biru -> Arsitek -> Kontraktor -> Gedung.',
    explanation: 'Relasi "rancangan disusun perancang sebagai panduan eksekutor menghasilkan karya" terpenuhi identik pada "cetak biru dirancang arsitek... sebelum kontraktor membangun gedung".'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7820', category: 'TIU', sub: 'Verbal - Analogi', fam: 'tiu-v25-analogi-hubungan', level: 'HOTS',
    q: 'Tentukan pasangan tiga kata yang memiliki hubungan tepat setara dengan analogi fungsi dan pencegahan: VAKSIN : IMUNITAS : PENYAKIT = ... : ... : ...',
    options: [
      'A. Obat : Apotek : Pasien sakit',
      'B. Enkripsi : Kerahasiaan : Kebocoran data',
      'C. Virus : Komputer : Kerusakan sistem',
      'D. Dokter : Rumah sakit : Kesehatan publik',
      'E. Payung : Basah : Cuaca cerah'
    ],
    ans: 1,
    trick: 'Jembatan: [A] diberikan untuk membentuk [B] guna mencegah [C]. Enkripsi -> membentuk Kerahasiaan -> mencegah Kebocoran data!',
    explanation: 'Vaksin membentuk imunitas untuk mencegah penyakit; analoginya identik dengan enkripsi membentuk kerahasiaan guna mencegah kebocoran data.'
  });
  tagQ(['SKD-TIU-X0028', 'SKD-TIU-X0031', 'SKD-TIU-X0032', 'SKD-TIU-0153'], 'tiu-v25-padanan-sinonim');
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7821', category: 'TIU', sub: 'Verbal - Padanan Kata', fam: 'tiu-v25-padanan-sinonim', level: 'HOTS',
    q: 'Dalam laporan audit kebijakan publik tertulis: "Langkah digitalisasi ini bernilai mangkus dan sangkil, tetapi kesimpulan rekomendasi masih bersifat implisit sehingga memicu interpretasi ganda." Padanan makna "mangkus" serta lawan kata "implisit" yang paling tepat berturut-turut adalah...',
    options: [
      'A. Boros; dan tersirat dalam lampiran data',
      'B. Efektif (berhasil guna); dan eksplisit (tersurat jelas)',
      'C. Efisien (hemat biaya); dan samar dalam pengawasan',
      'D. Kuno; dan konkrit secara administratif terbatas',
      'E. Sederhana; dan tersembunyi pada paragraf penutup'
    ],
    ans: 1,
    trick: 'KBBI: mangkus = berhasil guna (efektif), sangkil = berdaya guna (efisien); antonim implisit (tersirat) = eksplisit (tersurat).',
    explanation: 'Dalam KBBI, mangkus bersinonim dengan efektif (mencapai hasil/tujuan), sedangkan sangkil bersinonim dengan efisien. Antonim implisit (tersirat) adalah eksplisit (tersurat tegas).'
  });
  addQ('SKD_TIU', {
    id: 'SKD-TIU-H7822', category: 'TIU', sub: 'Verbal - Padanan Kata', fam: 'tiu-v25-padanan-sinonim', level: 'HOTS',
    q: 'Perhatikan kalimat konteks berikut: "Meskipun regulasi mutakhir membuka ruang fleksibel bagi kerja jarak jauh, auditor tetap mewajibkan bukti kontrol yang sahih dan objektif." Pasangan antonim dari kata "mutakhir", "fleksibel", dan sinonim dari kata "sahih" dalam konteks kalimat tersebut ialah...',
    options: [
      'A. Terbaru; luwes; dan akurat',
      'B. Usang/kuno; kaku; dan valid (benar menurut bukti)',
      'C. Modern; dinamis; dan dugaan sementara',
      'D. Kontemporer; adaptif; dan keliru',
      'E. Terkini; seragam; dan lemah secara hukum'
    ],
    ans: 1,
    trick: 'Antonim mutakhir = usang/kuno; antonim fleksibel = kaku; sinonim sahih = valid/sah.',
    explanation: 'Mutakhir bermakna paling akhir/terbaru (antonim usang/kuno), fleksibel bermakna luwes (antonim kaku), dan sahih bermakna sah/valid.'
  });

  // 3f. tiu-analitis-kecukupan-v38 S1, tiu-penalaran-induktif S1, tiu-ultra-hots-v60 S4 (3/3!)
  addInlineQuiz('tiu-analitis-kecukupan-v38', /Peta Soal Analitis TIU/i, [
    {
      id: 'LQ-V38A-S1-1', level: 'HOTS',
      q: 'Saat berhadapan dengan soal analitis jadwal 5 hari yang panjang dan soal kecukupan data berbatas 2 pernyataan di subtes TIU (35 soal), kesalahan waktu terbesar yang harus dihindari menurut aturan kerja efektif adalah...',
      options: [
        'A. Langsung menggambar kotak slot urutan bernomor 1..5 dan memasukkan syarat yang paling mutlak terlebih dulu',
        'B. Mencoba menyelesaikan seluruh percabangan syarat hanya di kepala tanpa coretan garis/tabel sama sekali',
        'C. Menguji pernyataan (1) dan (2) secara terpisah dahulu sebelum mencoba menggabungkan keduanya pada Kecukupan Data',
        'D. Menandai sementara soal analitis berbelit bila melewati ~75 detik agar soal hitungan pendek diamankan dulu',
        'E. Menulis ulang hubungan posisi "A tepat di kiri B" sebagai satu blok menempel [AB] pada kertas buram'
      ],
      ans: 1,
      trick: 'Jangan pernah mengerjakan analitis multi-syarat hanya di kepala! Selalu gambar slot/kotak di kertas coretan.',
      explanation: 'Menyelesaikan syarat berlapis di kepala memicu kekeliruan urutan kanan-kiri dan membuang waktu; membuat sketsa slot bernomor dan memisahkan uji (1) vs (2) menjaga akurasi <90 detik.'
    },
    {
      id: 'LQ-V38A-S1-2', level: 'HOTS',
      q: 'Pada soal Penjadwalan Lima Hari (Senin–Jumat), manakah tipe syarat yang wajib diletakkan PERTAMA kali ke dalam kerangka kotak `[Sen][Sel][Rab][Kam][Jum]` sebagai jangkar agar cabang kemungkinan langsung mengerucut?',
      options: [
        'A. Syarat negatif lemah seperti "Divisi E tidak bertugas pada hari Selasa"',
        'B. Syarat posisi mutlak atau blok tepat berurutan (misal "Rapat Hukum wajib tepat di hari Rabu, dan TI tepat satu hari sebelum Keuangan")',
        'C. Syarat yang tidak menyebutkan nama divisi maupun urutan hari secara spesifik dalam naskah',
        'D. Menguji opsi jawaban E langsung tanpa membaca dua syarat tengah dari teks soal utama',
        'E. Menyusun seluruh 120 permutasi lima faktorial terlebih dahulu baru mencoretnya satu demi satu'
      ],
      ans: 1,
      trick: 'Isi selalu jangkar pasti (hari tetap / ujung) lalu blok berurutan; syarat negatif cukup dipakai penyaring akhir.',
      explanation: 'Memulai dari syarat posisi mutlak dan blok berdempetan langsung memangkas ruang kemungkinan dari puluhan menjadi 1–2 cabang yang mudah diverifikasi.'
    },
    {
      id: 'LQ-V38A-S1-3', level: 'HOTS',
      q: 'Pada soal tipe Kecukupan Data ("Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan"): Jika pernyataan (1) SAJA cukup menjawab, namun ternyata tanpa disadari pernyataan (2) SAJA juga cukup menjawab secara mandiri, maka pilihan jawaban baku CAT BKN yang wajib dipilih adalah...',
      options: [
        'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup',
        'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup',
        'C. DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup',
        'D. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup',
        'E. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan'
      ],
      ans: 3,
      trick: 'Jebakan klasik Kecukupan Data: berhenti mengecek (2) setelah (1) ternyata cukup -> wajib selalu uji (2) secara terpisah!',
      explanation: 'Dalam Kecukupan Data BKN, (1) harus diuji mandiri lalu (2) juga WAJIB diuji mandiri sebelum menilai apakah jawabannya A (hanya 1) atau D (1 sendiri cukup DAN 2 sendiri cukup).'
    }
  ], true);
  addInlineQuiz('tiu-penalaran-induktif', /Peta Penalaran Induktif vs Deduktif/i, [
    {
      id: 'LQ-IND-S1-1', level: 'HOTS',
      q: 'Perhatikan dua argumen berikut: Argumen X menyimpulkan nilai pasti suatu anggota baru dari aturan umum "Semua peserta bersertifikat wajib audit". Argumen Y menyimpulkan pola kecenderungan populasi layanan publik setelah mewawancarai 600 responden secara acak. Pembeda hakiki dari kedua argumen dalam peta soal TIU ialah...',
      options: [
        'A. Argumen X adalah penalaran deduktif (kepastian logis berdasar premis), sedangkan Y adalah penalaran induktif (generalisasi data empiris)',
        'B. Argumen X bersifat probabilistik berpeluang salah meski premis benar, sedangkan Argumen Y dijamin pasti benar 100%',
        'C. Argumen X wajib menggambar diagram korelasi sebab-akibat semu, sedangkan Argumen Y dilarang memakai sampel populasi',
        'D. Keduanya bukan bagian komponen Penalaran Verbal maupun Numerik dalam kisi-kisi TIU KepmenPANRB No. 321/2024',
        'E. Argumen X merupakan kesalahan berpikir post hoc, sedangkan Argumen Y pasti valid walau sampel hanya 2 instansi terpilih'
      ],
      ans: 0,
      trick: 'Deduktif (Silogisme) = kesimpulan pasti bila premis benar; Induktif = generalisasi/kausalitas/analogi data empiris (probabilistik).',
      explanation: 'Penalaran deduktif bergerak dari aturan umum ke kepastian khusus (validitas mutlak), sementara penalaran induktif membangun generalisasi/kausalitas dari bukti atau sampel empiris yang dinilai kekuatannya secara logis.'
    },
    {
      id: 'LQ-IND-S1-2', level: 'HOTS',
      q: 'Sebuah survei menyimpulkan: "Setiap kali jumlah aplikasi baru di pemda bertambah, tingkat kepercayaan publik ikut naik; berarti penambahan jumlah aplikasi pasti menyebabkan kenaikan kepercayaan publik." Kelemahan induktif utama yang langsung membongkar kerancuan kesimpulan tersebut ialah...',
      options: [
        'A. Kesalahan Modus Ponens karena tidak diawali kata "Semua" di awal kalimat',
        'B. Bias generalisasi akibat ukuran jumlah aplikasi ganjil tidak disamakan dengan tahun genap',
        'C. Korelasi semu (Post Hoc / third factor): dua gejala bisa naik bersamaan akibat reformasi integritas layanan sebagai faktor ketiga',
        'D. False analogy yang membandingkan fungsi aplikasi kesehatan dengan infrastruktur jembatan jalan raya',
        'E. Negasi konjungsi hukum De Morgan yang gagal membalik kata "dan" menjadi kata penghubung "atau"'
      ],
      ans: 2,
      trick: 'Korelasi dua tren bersamaan ≠ hubungan sebab-akibat langsung (periksa faktor ketiga tersembunyi).',
      explanation: 'Menyimpulkan A menyebabkan B hanya karena A dan B berjalan beriringan rentan terhadap sesat pikir korelasi semu (third factor).'
    },
    {
      id: 'LQ-IND-S1-3', level: 'HOTS',
      q: 'Ketika diminta memilih pernyataan yang PALING MEMPERLEMAH suatu kesimpulan induktif survei efisiensi kantor berbasis 30 responden dari divisi IT saja, bukti baru manakah yang paling telak menggugurkan generalisasi untuk seluruh 2.000 pegawai kementerian?',
      options: [
        'A. Penambahan bukti bahwa 30 responden divisi IT memang sudah bekerja lebih dari lima tahun',
        'B. Fakta bahwa seluruh 30 responden berasal dari 1 unit melek teknologi tinggi sehingga tidak mewakili 1.970 pegawai administratif daerah',
        'C. Pernyataan normatif bahwa setiap pegawai seharusnya memiliki laptop pribadi sebelum bekerja jarak jauh',
        'D. Informasi bahwa hasil survei tersebut dicetak memakai kertas daur ulang oleh panitia survei internal',
        'E. Data bahwa kementerian lain di luar negeri belum pernah melakukan survei sejenis pada tahun sebelumnya'
      ],
      ans: 1,
      trick: 'Pematah generalisasi terkuat: menunjukkan sampel bias / tidak representatif terhadap populasi target.',
      explanation: 'Generalisasi dari sampel homogen 1 divisi IT (30 orang) ke 2.000 pegawai lintas unit gugur secara induktif karena sampel bias seleksi dan tidak representatif.'
    }
  ], true);
  addInlineQuiz('tiu-ultra-hots-v60', /Perbandingan Kuantitatif HOTS/i, [
    {
      id: 'LQ-TIU60-S4-1', level: 'HOTS',
      q: 'Diketahui x berada pada interval −1 < x < 0, serta P = x² − x dan Q = x³ + 1/(x² + 1). Dengan menguji dua titik berjauhan di interval tersebut (misal x = −0,2 dan x = −0,9), hubungan antara P dan Q adalah...',
      options: [
        'A. P > Q untuk seluruh x pada interval tersebut',
        'B. P < Q untuk seluruh x pada interval tersebut',
        'C. P = Q tepat di titik tengah interval negatif',
        'D. Hubungan P dan Q tidak dapat ditentukan karena hasilnya berbalik pada dua titik uji',
        'E. Q selalu bernilai lebih dari satu pada interval pecahan negatif'
      ],
      ans: 3,
      trick: 'Cek x = -0,2 -> P = 0,04+0,2 = 0,24 vs Q = -0,008 + 1/1,04 ≈ +0,95 (P < Q). Cek x = -0,9 -> P = 0,81+0,9 = 1,71 vs Q = -0,729 + 1/1,81 ≈ -0,18 (P > Q)! Arah berbalik -> D.',
      explanation: 'Uji dua titik di ujung berbeda interval (−1 < x < 0): pada x = −0,2 diperoleh P (0,24) < Q (≈0,95), sedangkan pada x = −0,9 diperoleh P (1,71) > Q (≈−0,18). Karena arah berbalik, jawabannya tidak dapat ditentukan.'
    }
  ], false);

  /* ========================================================================
     4. PENYELARASAN TKP (tkp-kisi-terbaru-v36, tkp-ultra-hots-v60, tkp-ultra-v69)
        CATATAN: SKD_TKP.length === 315 & X69 === 12 TETAP UTUH!
     ======================================================================== */
  var tkp = DB.SKD_TKP || [];
  var tkpV36Map = [
    ['tkp-v36-pelayanan', /^Pelayanan Publik$/i],
    ['tkp-v36-jejaring', /^Jejaring Kerja$/i],
    ['tkp-v36-sosbud', /^Sosial Budaya$/i],
    ['tkp-v36-tik', /^Teknologi Informasi dan Komunikasi/i],
    ['tkp-v36-profesional', /^Profesionalisme$/i],
    ['tkp-v36-radikal', /^Anti Radikalisme$/i]
  ];
  tkpV36Map.forEach(function (pair) {
    var targetFam = pair[0], subRe = pair[1];
    var cand = tkp.filter(function (q) { return !q.fam && subRe.test(q.sub || '') && q.q && q.q.length >= 160; });
    // Ambil 4 item dari bagian akhir indikator (agar topik tkp-*-lengkap tetap kaya di awal)
    cand.slice(-4).forEach(function (q) { q.fam = targetFam; });
  });

  // Lengkapi tkp-ultra-hots-v60 S3, S4, S6 (+1 inline -> 3/3) dan S7 tipsQuiz (3) + tkp-ultra-v69 S1 (+1 inline -> 3/3)
  addInlineQuiz('tkp-ultra-hots-v60', /Sosial Budaya Kontemporer/i, [
    {
      id: 'LQ-TKP60-S3-1', level: 'HOTS',
      q: 'Pemerintah kota menata ulang kawasan pasar tradisional bersejarah yang banyak dikunjungi wisatawan muda, namun kenaikan sewa kios berisiko menggusur puluhan pedagang lansia dan perajin kuliner lokal. Sebagai analis kebijakan tata ruang yang mengedepankan harmoni lintas generasi dan keadilan sosial budaya, usulan tindakan Anda adalah...',
      options: [
        'A. Menyerahkan seluruh tarif sewa kios pasar tradisional pada mekanisme lelang bebas agar pendapatan asli daerah melonjak cepat demi pembangunan sektor lain',
        'B. Merancang zonasi pelestarian kios perajin lokal dengan skema subsidi tarif berkeadilan disertai program pendampingan kemasan digital bersama pelaku muda',
        'C. Merelokasi seluruh pedagang pasar tradisional ke lahan pinggiran kota agar pusat kawasan wisata dapat dibangun penuh kafe modern untuk menarik investor luar',
        'D. Membiarkan negosiasi sewa berlangsung tanpa campur tangan kebijakan pemerintah daerah karena pasar bebas merupakan konsekuensi wajar modernisasi perkotaan',
        'E. Menutup operasional kafe wisata baru selama tiga tahun agar persaingan dagang tidak memicu gejolak sosial sebelum aturan penataan ruang pusat kota selesai'
      ],
      ans: 1, scores: [1, 5, 2, 1, 3],
      trick: 'Skor 5 Sosbud HOTS = lindungi pedagang rentan/lokal secara adil lewat zonasi terproteksi + kolaborasi antargenerasi.',
      explanation: 'Skor 5 (B) merawat kohesi lintas generasi sekaligus melindungi pedagang/perajin lokal di tempat asalnya tanpa mematikan inovasi modern.'
    }
  ], false);
  addInlineQuiz('tkp-ultra-hots-v60', /TIK Berbasis UU PDP/i, [
    {
      id: 'LQ-TKP60-S4-1', level: 'HOTS',
      q: 'Seorang staf di unit Anda berniat mempercepat pembuatan notulensi rapat rahasia pengadaan strategis dengan mengunggah rekaman suara serta lampiran daftar NIK peserta ke situs layanan AI gratis publik tanpa izin admin TI. Sebagai rekan kerja sekaligus pengelola keamanan informasi unit, langkah terbaik Anda adalah...',
      options: [
        'A. Membiarkan staf tersebut mengunggah dokumen rapat sebatas bagian ringkasannya saja selama nama lengkap pejabat pengadaan tidak dicantumkan eksplisit',
        'B. Menghentikan proses unggah segera, menjelaskan larangan Shadow AI terkait kerahasiaan negara & UU PDP, lalu mengusulkan alat olah transkrip lokal berizin resmi',
        'C. Menegurnya dengan keras di hadapan pimpinan unit lalu meminta staf TI mencabut akses jaringan komputer staf tersebut selama masa uji coba proyek berjalan',
        'D. Mengingatkannya secara lisan setelah rapat selesai supaya lebih berhati-hati memakai internet kantor tanpa perlu menelusuri apakah rekaman telah terunggah',
        'E. Menyarankan agar pengunggahan rekaman rapat dilakukan memakai akun email pribadi di luar jam kantor supaya tidak tercatat pada log jaringan internal'
      ],
      ans: 1, scores: [2, 5, 3, 2, 1],
      trick: 'Skor 5 TIK/UU PDP = cegah kebocoran data (hentikan unggah) + edukasi regulasi UU PDP + solusi aman berizin instansi.',
      explanation: 'Melindungi data pribadi (UU 27/2022) dan rahasia dinas menuntut pencegahan penggunaan Shadow AI publik secara tegas namun edukatif dengan menghadirkan alternatif internal yang aman.'
    }
  ], false);
  addInlineQuiz('tkp-ultra-hots-v60', /Anti-Radikalisme & Moderasi ASN/i, [
    {
      id: 'LQ-TKP60-S6-1', level: 'HOTS',
      q: 'Menjelang pengumuman seleksi Jabatan Pimpinan Tinggi (JPT), beredar tangkapan layar terpotong di grup pegawai yang menuduh salah satu kandidat memusuhi kelompok agama tertentu agar pegawai memboikot kebijakannya. Setelah Anda mengecek silang rekaman utuh acara tersebut, ternyata kutipan itu dipelintir di luar konteks. Sikap Anda adalah...',
      options: [
        'A. Membagikan ulang tangkapan layar tersebut ke grup lintas dinas dengan kalimat tanya supaya banyak pihak ikut menilai benar tidaknya dugaan itu sebelum pelantikan',
        'B. Keluar dari seluruh grup percakapan pegawai selama proses seleksi berlangsung agar terhindar dari perdebatan sensitif maupun risiko terbawa isu partisan SARA',
        'C. Tidak meneruskan konten provokatif, mengonfirmasi fakta lewat rekaman utuh secara tenang di grup, mengingatkan bahaya adu domba SARA, dan melapor ke tim penegak etik',
        'D. Menyimpan hasil verifikasi rekaman utuh untuk diri sendiri sambil diam mengamati reaksi pimpinan sebelum menentukan sikap resmi di unit kerja nanti',
        'E. Membalas komentar penyebar isu dengan tudingan balik di forum terbuka supaya pengunggah merasa malu dan tidak mengulangi provokasi menjelang pengumuman'
      ],
      ans: 2, scores: [1, 3, 5, 2, 1],
      trick: 'Skor 5 Anti-Radikalisme = jangan sebar ulang, tabayyun berbasis fakta/rekaman utuh, edukasi tenang + lapor kanal etik.',
      explanation: 'Menghadapi hoaks SARA menuntut tabayyun aktif: hentikan penyebaran, tampilkan verifikasi bukti utuh secara santun demi menjaga moderasi ASN, lalu teruskan ke pengawas etik/SDM.'
    }
  ], false);
  setTipsQuiz('tkp-ultra-hots-v60', [
    {
      id: 'LQ-TKP60-TIP-1', level: 'HOTS',
      q: 'Saat loket antrean penuh, seorang pemohon penyandang disabilitas tunarungu kesulitan memahami perubahan alur berkas dari sistem baru sementara sistem daring mengalami gangguan sinkronisasi sementara. Langkah terpadu pelayanan prima dan TIK paling bernilai skor 5 ialah...',
      options: [
        'A. Meminta pemohon disabilitas tersebut menunggu di kursi belakang sampai petugas selesai memperbaiki gangguan server agar tidak menghambat antrean reguler lainnya',
        'B. Memberikan informasi tertulis/visual jelas di loket inklusif, memproses layanan dengan pencatatan sah darurat, sembari meneskalasi tiket gangguan sistem ke tim TI',
        'C. Menyuruh pemohon kembali dua hari lagi saat aplikasi daring pulih total dan memberikan brosur umum alur layanan kantor tanpa pendampingan lebih lanjut',
        'D. Meminta rekan loket lain yang sedang menangani antrean reguler untuk langsung menggantikan tugas Anda sementara Anda meninggalkan meja mencari staf keamanan',
        'E. Menjelaskan gangguan jaringan secara lisan dengan suara pelan di balik kaca loket lalu menyarankan pemohon memanggil kerabat terdekat yang mengerti teknologi'
      ],
      ans: 1, scores: [2, 5, 1, 3, 2],
      trick: 'Pelayanan inklusif + kontingensi sah + eskalasi teknis TI = Skor 5.',
      explanation: 'Skor 5 menjawab kebutuhan spesifik (komunikasi visual/tertulis untuk tunarungu) sekaligus menjaga layanan tetap berjalan lewat jalur darurat sah sembari melaporkan kendala ke tim TI.'
    },
    {
      id: 'LQ-TKP60-TIP-2', level: 'HOTS',
      q: 'Atasan langsung Anda mengisyaratkan agar beberapa bukti belanja kegiatan akhir tahun yang belum terealisasi tetap dilaporkan seolah-olah 100% rampung demi mengejar predikat WBK unit kerja. Di sisi lain, Anda juga menerima tautan pesan singkat berisi permintaan kredensial akun SPBE Anda. Sikap profesionalisme dan keamanan siber bernilai skor 5 ialah...',
      options: [
        'A. Mengikuti permintaan atasan khusus pada pos belanja kecil saja asalkan tautan mencurigakan tersebut segera diblokir tanpa melapor kepada pejabat lain',
        'B. Menolak sopan rekayasa serapan anggaran dengan memaparkan risiko temuan audit, melaporkan data riil apa adanya, serta melaporkan pesan phishing ke CSIRT internal',
        'C. Meminta pertimbangan rekan sejawat terlebih dahulu sambil membuka tautan tersebut dari ponsel pribadi untuk memastikan apakah memang berasal dari pusat',
        'D. Menyetujui revisi angka laporan akhir tahun supaya suasana kerja kondusif sementara pengisian formulir keamanan diserahkan penuh ke staf administrasi',
        'E. Mengajukan permohonan mutasi mendadak ke bagian lain sebelum pemeriksaan inspektorat dimulai agar tidak ikut bertanggung jawab atas laporan kegiatan tahunan'
      ],
      ans: 1, scores: [1, 5, 2, 1, 2],
      trick: 'Tolak manipulasi demi WBK semu + jaga data riil + laporkan phishing ke admin/CSIRT = Skor 5.',
      explanation: 'Integritas WBK menuntut pelaporan faktual tanpa rekayasa Budget-Burning, dipadukan kewaspadaan siber mencegah pencurian kredensial.'
    },
    {
      id: 'LQ-TKP60-TIP-3', level: 'HOTS',
      q: 'Dalam tim lintas OPD yang menangani sengketa kontrak pengadaan perangkat, seorang ahli eksternal melontarkan kritik teknis tajam di rapat sekaligus ada anggota junior yang merasa adat asal daerahnya direndahkan oleh candaan rekan lain. Tindakan kepemimpinan kolaboratif paling bijak bernilai skor 5 ialah...',
      options: [
        'A. Mengabaikan candaan adat demi mendinginkan rapat lalu membantah seluruh argumen ahli eksternal secara emosional agar proyek OPD tidak dianggap bermasalah',
        'B. Menyaring substansi valid dari kritik ahli sebagai bahan perbaikan kontrak dengan santun, menegur halus candaan stereotip, dan merawat dialog tim yang setara',
        'C. Memutuskan mengakhiri kontrak kerja ahli eksternal tersebut seketika serta mewajibkan staf junior menerima candaan ringan sebagai dinamika kantor biasa',
        'D. Menyerahkan penanganan dua konflik tersebut kepada pimpinan daerah tanpa merangkum poin teknis perbaikan kontrak ataupun memfasilitasi komunikasi awal tim',
        'E. Mengundang rekan satu daerah Anda untuk membela sudut pandang tim internal sembari menyindir keahlian konsultan luar yang dianggap tidak sejalan dengan unit'
      ],
      ans: 1, scores: [1, 5, 1, 3, 1],
      trick: 'Jejaring + Sosbud skor 5 = ambil substansi objektif kritik ahli + jaga inklusivitas/hormati budaya tim via dialog santun.',
      explanation: 'Skor 5 mengolah kritik teknis secara profesional-solutif sembari menjaga lingkungan lintas budaya bebas stereotip melalui ketegasan yang konstruktif.'
    }
  ]);
  addInlineQuiz('tkp-ultra-v69', /TIK Mutakhir & Keamanan Data/i, [
    {
      id: 'LQ-TKP69-S1-1', level: 'HOTS',
      q: 'Saat menjalankan dinas luar kota dan menggunakan Wi-Fi publik hotel, Anda mendesak harus mengunggah dokumen kepegawaian sensitif ke portal internal sekaligus ada rekan menyarankan mengirimnya sementara lewat bot AI penyunting gratis. Keputusan keamanan TIK bernilai skor 5 ialah...',
      options: [
        'A. Menggunakan Wi-Fi hotel terbuka langsung agar tugas selesai cepat sembari menyalin draf teks ke AI publik tanpa mencantumkan nomor induk pegawai lengkap',
        'B. Memakai tethering koneksi pribadi/VPN resmi terenkripsi untuk mengakses portal instansi yang sah dan menolak mengirim dokumen kerja apa pun ke layanan AI eksternal',
        'C. Meminta salah satu staf magang di kantor mengirimkan kata sandi administrator jaringan via pesan instan supaya Anda bisa masuk memakai peramban tamu',
        'D. Menunda seluruh unggahan penting melewati batas tenggat waktu layanan sambil mengirim salinan lengkap ke surel gratis pribadi untuk berjaga-jaga',
        'E. Tetap memakai jaringan hotel publik untuk mengakses portal internal asalkan kolom sandi tidak disimpan oleh sistem pengisian otomatis di peramban'
      ],
      ans: 1, scores: [1, 5, 1, 2, 2],
      trick: 'Dinas luar aman = tethering/VPN resmi terenkripsi + autentikasi portal sah + zero data internal ke AI publik.',
      explanation: 'Keamanan siber ASN mewajibkan saluran terenkripsi (VPN/tethering resmi) saat bertugas di luar jaringan kantor dan menutup kebocoran ke platform AI maupun surel pribadi.'
    }
  ], false);

  setTipsQuiz('tkp-pelayanan-lengkap', [
    {
      id: 'LQ-TKPPEL-TIP-1', level: 'HOTS',
      q: 'Sepuluh menit sebelum jam istirahat loket resmi ditutup, seorang warga lansia datang dari kecamatan terpencil untuk memperbarui dokumen penting karena keliru memahami jam buka sistem antrean daring. Sikap pelayanan prima paling tepat bernilai skor 5 ialah...',
      options: [
        'A. Menolak pengajuan tersebut seketika sambil meminta warga membaca papan pengumuman jam tutup di pintu masuk kantor',
        'B. Memeriksa kelengkapan berkas terlebih dahulu, segera memproses secara tuntas bila masih memungkinkan atau memberi jadwal prioritas terukur sambil membimbing ramah',
        'C. Meminta petugas keamanan mengarahkan warga lansia tersebut pulang dulu dan mendaftar ulang melalui aplikasi ponsel pada pekan depan',
        'D. Melanjutkan memproses berkas secara diam-diam di luar catatan loket asal warga bersedia menunggu hingga pukul tiga sore nanti',
        'E. Menyerahkan formulir kosong tanpa keterangan alur agar keluarga pemohon mempelajarinya sendiri sebelum datang lagi besok pagi'
      ],
      ans: 1, scores: [1, 5, 2, 2, 1],
      trick: 'Pelayanan prima skor 5 = tetap cek berkas + selesaikan tuntas/atur prioritas terukur sesuai SOP dengan sikap empati tanpa pungutan.',
      explanation: 'Skor 5 Pelayanan Publik memprioritaskan penyelesaian kebutuhan warga rentan (cek berkas dan layani/atur jadwal pasti) sesuai prosedur sah dan etika ramah.'
    },
    {
      id: 'LQ-TKPPEL-TIP-2', level: 'HOTS',
      q: 'Seorang pemohon mengeluh dengan nada tinggi di loket pelayanan karena merasa proses pengurusan izin memakan waktu lama dan tidak memahami urutan persyaratan terbaru yang baru diterapkan unit Anda bulan ini. Langkah respons pelayanan publik paling profesional bernilai skor 5 ialah...',
      options: [
        'A. Membalas keluhan dengan suara tegas agar antrean di belakang tidak ikut gaduh dan meminta pemohon membaca berkas panduan sendiri',
        'B. Mendengarkan keluhan dengan tenang dan empati, menjelaskan SOP beserta estimasi waktu secara transparan, serta membantu memetakan kekurangan berkasnya',
        'C. Meminta maaf singkat lalu mengalihkan pemohon ke meja pengaduan lantai atas tanpa memberikan penjelasan syarat ataupun estimasi penyelesaiannya',
        'D. Mempersilakan pemohon langsung menemui kepala dinas di ruang pimpinan supaya staf loket terhindar dari perdebatan berkepanjangan',
        'E. Memberikan pengecualian khusus tanpa melengkapi dokumen syarat wajib agar keluhan segera berhenti dan suasana loket kembali tenang'
      ],
      ans: 1, scores: [1, 5, 3, 2, 1],
      trick: 'Hadapi komplain loket = dengarkan tenang + transparan soal SOP & alur waktu + bantu verifikasi berkas sampai jelas.',
      explanation: 'Skor 5 mengedepankan ketenangan, kejelasan standar layanan (transparansi prosedur dan waktu), serta bantuan konkret tanpa melanggar syarat sah.'
    },
    {
      id: 'LQ-TKPPEL-TIP-3', level: 'HOTS',
      q: 'Saat melayani antrean penerbitan izin yang sedang padat, seorang pemohon menyelipkan amplop kecil agar berkasnya dinaikkan ke urutan paling depan mendahului warga lain yang sudah mengantre sejak pagi. Tindakan berintegritas sekaligus komunikatif bernilai skor 5 ialah...',
      options: [
        'A. Menerima titipan tersebut sebagai bentuk ucapan terima kasih lalu memproses berkasnya sesuai urutan normal tanpa mengubah antrean',
        'B. Menolak halus dan tegas tanpa menyinggung, mengembalikan amplop segera, lalu menjelaskan hak kesetaraan antrean semua pemohon sesuai SOP',
        'C. Mengumumkan kelakuan pemohon itu melalui pengeras suara ruang tunggu agar warga lain menyaksikan penolakan gratifikasi di loket',
        'D. Menitipkan berkas sekaligus amplop kepada rekan meja sebelah agar keputusan percepatan tidak berada langsung di bawah tanggung jawab Anda',
        'E. Menutup sementara layanan loket selama satu jam untuk melaporkan kejadian tersebut secara tertulis sebelum melayani pemohon berikutnya'
      ],
      ans: 1, scores: [1, 5, 2, 1, 2],
      trick: 'Tolak pungli/suap antrean dengan tegas namun tetap santun & jaga keadilan urutan antrean bagi seluruh warga.',
      explanation: 'Skor 5 menggabungkan integritas nol kompromi terhadap suap dengan komunikasi santun dan perlakuan adil bagi seluruh pengguna layanan.'
    }
  ]);

  /* ========================================================================
     5. SKB PRAKOM & RENCANA SEBULAN (<3 STEPS MENJADI 3/3)
     ======================================================================== */
  addInlineQuiz('rencana-sebulan-noncat', /Peta Jalan 4 Pekan/i, [
    {
      id: 'LQ-RNC58-1-1', level: 'HOTS',
      q: 'Sesuai peta jalan 4 pekan menghadapi CAT SKD–SKB, fokus utama Pekan 1 (Hari 1–7) sebelum memperbanyak paket tryout kecepatan di Pekan 2–3 ialah...',
      options: [
        'A. Mengerjakan seluruh latihan hanya memakai Mode Santai dengan kunci jawaban instan selalu menyala agar hafal cepat',
        'B. Melakukan diagnosis kelemahan tiap subtes lewat simulasi HOTS dengan Mode CAT Ketat aktif serta membedah materi jebakan',
        'C. Mempelajari soal hafalan lama tahun-tahun terdahulu tanpa mengevaluasi subtes terlemah di menu Ulasan Kelemahan',
        'D. Begadang setiap malam membaca seluruh buku regulasi penuh sepanjang bulan termasuk pada malam H-1 menjelang ujian',
        'E. Melewati simulasi SKD sama sekali dan hanya berlatih lari kesamaptaan meski bobot CAT SKB instansi 100%'
      ],
      ans: 1,
      trick: 'Pekan 1 = Diagnosis & Fondasi HOTS (Mode CAT Ketat aktif, cek Ulasan Kelemahan, kuasai materi jebakan).',
      explanation: 'Pekan pertama berfungsi memetakan diagnosis kelemahan secara jujur (Mode CAT Ketat ON) agar pekan kedua dan ketiga fokus menambal subtes terlemah serta mengasah kecepatan.'
    },
    {
      id: 'LQ-RNC58-1-2', level: 'HOTS',
      q: 'Pada Pekan ke-4 (Hari 22–30) strategi tapering menjelang hari-H ujian CAT CPNS, langkah yang paling efektif menjaga ketajaman sekaligus kebugaran mental adalah...',
      options: [
        'A. Menambah intensitas begadang menyelesaikan 3 tryout lengkap setiap hari hingga pukul 02.00 dini hari di H-1',
        'B. Mengulang khusus soal salah/ditandai & ringkasan Flashcard H-1, mematangkan materi SKB rumpun, serta menjaga istirahat sebelum H-2',
        'C. Menghapus semua catatan evaluasi salah dari tiga pekan awal supaya otak benar-benar kosong saat masuk ruang ujian',
        'D. Baru mulai membuka kisi-kisi peraturan instansi mengenai adanya SKB Tambahan Non-CAT tepat satu hari sesudah ujian SKD',
        'E. Mengabaikan kartu ujian dan jadwal titik lokasi sampai pengumuman sesi berjalan sudah lewat satu jam'
      ],
      ans: 1,
      trick: 'Pekan 4 = Tapering cerdas: review soal salah/ditandai, SKB rumpun, cek syarat Non-CAT, cukup tidur H-2.',
      explanation: 'Tapering di minggu terakhir memusatkan pengulangan pada kesalahan pribadi dan flashcard tanpa kelelahan kognitif menjelang hari ujian.'
    },
    {
      id: 'LQ-RNC58-1-3', level: 'HOTS',
      q: 'Mengapa pada Pekan 3 (Hari 15–21) disarankan tidak hanya mengandalkan Tryout Paket 1–5 dasar, melainkan juga memadukannya dengan Tryout Ketat + Simulasi HOTS BKN eksternal ber-ranking real-time?',
      options: [
        'A. Karena skor TKP dapat ditawar melalui sertifikat hasil tryout mandiri eksternal ke panitia seleksi BKN',
        'B. Untuk melatih daya tahan membaca 110 soal panjang tanpa lelah sekaligus menguji kesiapan mental terhadap tekanan papan skor langsung',
        'C. Karena Mode CAT Ketat menonaktifkan seluruh sistem penandaan nomor sehingga memaksa peserta menghafal semua posisi soal',
        'D. Agar batas skor aman TKP cukup ditargetkan di angka minimum 145 poin saja pada formasi umum kementerian',
        'E. Karena urutan opsi jawaban soal ujian asli CAT BKN selalu disusun urut berdasarkan panjang karakter terpanjang'
      ],
      ans: 1,
      trick: 'Stamina 110 soal wacana panjang & tekanan ranking real-time membentuk ketenangan psikologis saat tes asli.',
      explanation: 'Pekan 3 melatih ketahanan fisik membaca 110 soal berturut-turut, menjaga TKP ≥195–205, dan menormalkan mental saat melihat skor waktu nyata.'
    }
  ], true);
  addInlineQuiz('rencana-sebulan-noncat', /Manajemen Waktu 100 Menit/i, [
    {
      id: 'LQ-RNC58-2-1', level: 'HOTS',
      q: 'Saat berhadapan dengan soal TWK atau TKP berparagraf panjang (6–8 kalimat) dengan batas waktu 100 menit untuk 110 soal, teknik membaca cepat "aturan 60 detik" yang dianjurkan adalah...',
      options: [
        'A. Membaca perlahan tiap kata sejak kalimat pembuka berulang dua kali sebelum melihat apa pun yang ditanyakan soal',
        'B. Membaca kalimat pertanyaan paling akhir terlebih dahulu agar fokus pencarian langsung mengunci inti yang ditanyakan (pasal, sila, atau sikap)',
        'C. Langsung memilih opsi yang menggunakan kalimat paling panjang serta istilah asing teknis agar aman dari jebakan',
        'D. Menunggu selesai menjawab seluruh 35 soal TIU baru membaca soal wacana TKP di tiga menit terakhir ujian',
        'E. Melewati seluruh soal di atas empat kalimat ke daftar kosong dan tidak menjawabnya apabila waktu tinggal lima menit'
      ],
      ans: 1,
      trick: 'Read the question stem LAST sentence first! Tahu persis apa yang dicari membuat pemindaian paragraf 2× lebih cepat.',
      explanation: 'Membaca kalimat tanya paling bawah terlebih dahulu mengarahkan mata hanya mencari fakta/konflik relevan dalam wacana panjang sehingga menghemat puluhan detik per nomor.'
    },
    {
      id: 'LQ-RNC58-2-2', level: 'HOTS',
      q: 'Dalam pembagian anggaran waktu 100 menit (110 soal) CAT BKN, strategi alokasi proporsional beserta aturan batas waktu hitung TIU agar tidak kehabisan waktu di 25 nomor terakhir ialah...',
      options: [
        'A. TIU 70 menit sejak awal, lalu TWK dan TKP diselesaikan bersama dalam 30 menit akhir secara kilat',
        'B. TKP 30 mnt (~40 dtk/soal, wajib terisi semua), TWK 22–25 mnt, TIU 38–40 mnt (aturan 75 dtk tandai-lewati), sisa 5–8 mnt putaran kedua',
        'C. TWK 40 menit agar membaca ulang pasal secara detail, baru TIU 50 menit dan menyisakan 10 menit untuk 45 soal TKP',
        'D. Memaksakan setiap soal hitungan TIU yang sulit selesai tuntas maksimal 4 menit per nomor sebelum lanjut ke soal berikutnya',
        'E. Mengosongkan nomor TKP yang terasa mirip skor 4 dan 5 agar sistem CAT mengabaikan soal tersebut dalam penjumlahan nilai'
      ],
      ans: 1,
      trick: '30 TKP + 22-25 TWK + 38-40 TIU + 5-8 cek akhir. Di TIU: lewat 75 detik belum ketemu jalan -> tandai & lanjut!',
      explanation: 'TKP menyumbang 45 soal tanpa jawaban nol (harus selesai aman ±30 menit), TWK ±22–25 menit, TIU ±38–40 menit dengan disiplin 75 detik/soal, menyisakan 5–8 menit putaran kedua.'
    },
    {
      id: 'LQ-RNC58-2-3', level: 'HOTS',
      q: 'Mengapa TKP sebaiknya tidak dikerjakan tergesa-gesa di akhir waktu dengan sisa kurang dari 15 menit saat kondisi fokus sudah menurun?',
      options: [
        'A. Karena soal TKP bernilai paling kecil di seluruh ujian dan tidak memiliki ambang batas kelulusan nasional',
        'B. Karena TKP berjumlah 45 soal tanpa skor nol; tergesa di akhir mudah menjebak pada pilihan skor 3 atau 2 serta berisiko nomor kosong yang bernilai 0',
        'C. Karena sistem CAT BKN mengunci urutan subtes TKP hanya boleh dibuka pada sepuluh menit pertama sesi ujian',
        'D. Karena setiap kesalahan di subtes TKP mengurangi lima poin langsung dari skor akhir subtes TWK dan TIU',
        'E. Karena pilihan TKP hanya berjumlah empat opsi sehingga peluang menebak benar otomatis lebih rendah dari TIU'
      ],
      ans: 1,
      trick: '45 soal TKP bernilai 1..5 per nomor (maks 225); kosong = 0! Fokus tajam dibutuhkan membedakan skor 5 vs skor 4.',
      explanation: 'Satu nomor TKP yang kosong menghilangkan hingga 5 poin pasti, dan membaca sambil kelelahan membuat peserta gagal membedakan nuansa skor 5 dibanding skor 4.'
    }
  ], true);
  addInlineQuiz('rencana-sebulan-noncat', /SKB Non-CAT Instansi/i, [
    {
      id: 'LQ-RNC58-3-1', level: 'HOTS',
      q: 'Banyak Kementerian/Lembaga menggelar SKB Tambahan Non-CAT (seperti wawancara kompetensi/teknis, microteaching, praktik komputer, atau psikotes lanjutan). Dalam sesi Wawancara Kompetensi BerAKHLAK, teknik menjawab terstruktur yang paling disarankan agar tidak bertele-tele dan menonjolkan bukti kinerja nyata ialah...',
      options: [
        'A. Menjawab dengan teori normatif dari undang-undang secara hafalan panjang tanpa pernah menceritakan pengalaman aksi nyata pribadi',
        'B. Metode STAR (Situation – Task – Action – Result) yang dikaitkan dengan tugas pokok jabatan (PermenPANRB Jabfung), BerAKHLAK, serta isu aktual instansi',
        'C. Mengkritik keras kebijakan internal instansi tujuan di depan panelis agar tampak memiliki wawasan kritis yang berani',
        'D. Menolak menjawab pertanyaan berbasis studi kasus teknis dengan alasan hasil akhir sepenuhnya bergantung pada arahan atasan nanti',
        'E. Membatasi seluruh jawaban hanya satu kalimat "siap menjalankan perintah pimpinan" agar wawancara selesai lebih cepat'
      ],
      ans: 1,
      trick: 'STAR (Situation-Task-Action-Result) + tugas jabatan + BerAKHLAK + wawasan instansi tujuan!',
      explanation: 'Panelis menilai perilaku kerja masa lalu sebagai prediktor kinerja masa depan; kerangka STAR membuktikan kontribusi konkret pelamar sekaligus kesesuaian nilai ASN dan pemahaman tugas jabatan.'
    },
    {
      id: 'LQ-RNC58-3-2', level: 'HOTS',
      q: 'Seorang pelamar formasi Pranata Komputer instansi pusat menghadapi SKB Praktik Kerja/Komputer & Portofolio, sedangkan rekannya melamar formasi Guru Pemda serta formasi Kemenkumham yang mensyaratkan Kesamaptaan. Persiapan taktis spesifik masing-masing formasi tersebut secara tepat meliputi...',
      options: [
        'A. Menyiapkan portofolio SQL/SPBE bagi Prakom, RPP/RPS 15 menit Kurikulum Merdeka bagi Guru/Dosen, serta latihan fisik bertahap + ketelitian Kraepelin bagi Kesamaptaan/Psikotes',
        'B. Ketiganya cukup berlatih soal pilihan ganda SKB hukum tata negara saja karena tidak pernah ada praktik nyata di luar tes CAT',
        'C. Pelamar Prakom wajib memfokuskan persiapan pada lari 12 menit, sementara pelamar Kemenkumham cukup membawa skema arsitektur SPBE',
        'D. Microteaching berdurasi minimal 90 menit penuh ceramah satu arah tanpa tahap evaluasi singkat atau interaksi peserta didik',
        'E. Mengabaikan syarat gugur kesehatan atau kesamaptaan di pengumuman SSCASN karena nilai SKB CAT otomatis menutupi seluruh komponen lain'
      ],
      ans: 0,
      trick: 'Sesuaikan portofolio/praktik dengan jenis SKB Tambahan tiap instansi dan selalu cek apakah ada komponen bersyarat GUGUR.',
      explanation: 'SKB Non-CAT berbeda per instansi: Prakom menekankan praktik SQL/SPBE, Guru/Dosen microteaching 15 menit interaktif, dan instansi berseragam menekankan kesamaptaan fisik bertahap + tes ketelitian psikotes.'
    },
    {
      id: 'LQ-RNC58-3-3', level: 'HOTS',
      q: 'Mengapa mengecek pengumuman resmi instansi di portal SSCASN sejak awal bulan persiapan sangat menentukan strategi bobot belajar SKB Non-CAT vs SKB CAT BKN?',
      options: [
        'A. Karena semua pemerintah daerah kabupaten/kota wajib melaksanakan empat subtes wawancara, TOEFL, dan praktik fisik tambahan',
        'B. Karena pengumuman teknis menetapkan apakah formasi memakai SKB CAT 100% (umumnya Pemda) atau pembobotan CAT vs Non-CAT + syarat penggugur tertentu',
        'C. Karena pengumuman SSCASN mengizinkan pelamar mengganti formasi jabatan ke instansi lain pada saat hari ujian SKB berlangsung',
        'D. Karena tes kesamaptaan fisik dan psikotes selalu dilaksanakan sebelum seleksi administrasi maupun SKD dimulai',
        'E. Karena nilai akhir integrasi hanya menghitung skor wawancara kementerian tanpa mengikutsertakan nilai SKD 40%'
      ],
      ans: 1,
      trick: 'Bobot SKB (PermenPANRB) bervariasi antar instansi: Pemda umumnya CAT 100%, K/L pusat ada Non-CAT dengan komponen penggugur.',
      explanation: 'Memastikan bobot CAT vs Non-CAT serta komponen syarat gugur (kesehatan/kesamaptaan/TOEFL) dari pengumuman resmi mencegah salah prioritas belajar dan diskualifikasi.'
    }
  ], true);
  setTipsQuiz('rencana-sebulan-noncat', [
    {
      id: 'LQ-RNC58-TIP-1', level: 'HOTS',
      q: 'Dalam simulasi 100 menit terakhir menjelang tes asli, Anda menjumpai soal wacana panjang di TKP serta hitungan bertingkat di TIU yang belum ketemu jalannya pada detik ke-80. Kombinasi dua refleks tepat sesuai rangkuman strategi adalah...',
      options: [
        'A. Matikan Mode CAT Ketat saat berlatih lalu paksakan soal hitungan hingga 3 menit sebelum membaca soal wacana dari kata pertama',
        'B. Baca kalimat tanya paling bawah lebih dulu pada wacana panjang, dan segera tandai-lewati hitungan TIU yang melewati 75 detik untuk diamankan di putaran kedua',
        'C. Lewati semua 45 soal TKP ke lima menit terakhir agar seluruh waktu 95 menit awal dipakai membaca teori pasal UUD',
        'D. Kerjakan hanya Paket Tryout 1 berkali-kali hingga hafal seluruh kuncinya tanpa pernah menyentuh modul Ulasan Kelemahan',
        'E. Kosongkan nomor sulit supaya akurasi persen jawaban tidak turun meskipun total waktu tersisa masih dua menit lagi'
      ],
      ans: 1,
      trick: 'Baca kalimat tanya terbawah duluan + disiplin 75 detik di TIU + zero nomor kosong.',
      explanation: 'Membalik alur baca wacana (pertanyaan dulu) dan disiplin menandai soal hitungan berat menjaga tempo stabil hingga menit ke-100.'
    },
    {
      id: 'LQ-RNC58-TIP-2', level: 'HOTS',
      q: 'Jika hasil simulasi CAT Ketat Anda masih lemah di 2 subtopik (misal Perbandingan Kuantitatif dan Kaidah Bahasa Negara EYD V), perbaikan paling tepat di aplikasi sebelum beralih ke paket soal baru adalah...',
      options: [
        'A. Mengulang terus paket tryout lain tanpa menyentuh materi ataupun soal salah di dua topik lemah tersebut',
        'B. Menuntaskan pembahasan di menu Ulasan Kelemahan serta langkah kuis materi terkait hingga polanya terkunci baru pindah paket',
        'C. Menghapus riwayat skor rendah dari penyimpanan peramban agar rata-rata grafik terlihat meningkat otomatis',
        'D. Berpindah sepenuhnya ke materi SKB Non-CAT walaupun ambang batas TIU saat simulasi belum menembus angka 80',
        'E. Hanya membaca ringkasan jawaban benar tanpa menganalisis mengapa opsi pengecoh yang dipilih terasa menarik'
      ],
      ans: 1,
      trick: 'Audit error -> tuntaskan Ulasan Kelemahan + materi topik lemah -> baru lanjut paket baru.',
      explanation: 'Menambal akar kelemahan secara tertarget lewat Ulasan Kelemahan memutus kebocoran poin berulang dibanding sekadar mengulang tryout secara pasif.'
    },
    {
      id: 'LQ-RNC58-TIP-3', level: 'HOTS',
      q: 'Seorang pelamar merasa cukup kuat di SKD namun berpeluang menghadapi instansi K/L dengan SKB Tambahan Non-CAT. Kebiasaan persiapan paling tepat selain latihan soal SKB CAT sejak awal ialah...',
      options: [
        'A. Memastikan regulasi pengumuman instansi (SKB CAT 100% vs adanya Non-CAT), melatih contoh kasus STAR, dan mengecek syarat khusus seperti portofolio/psikotes/fisik',
        'B. Mengandalkan nilai TWK tinggi semata karena SKB Non-CAT tidak pernah memengaruhi peringkat akhir integrasi kelulusan',
        'C. Menghafalkan seluruh rincian kode program tanpa memahami kaitan kebijakan instansi serta nilai ASN BerAKHLAK',
        'D. Menunggu pengumuman hasil SKD keluar baru memulai latihan lari, portofolio, maupun menyusun pengalaman STAR sama sekali',
        'E. Menolak mempelajari struktur tugas jabatan fungsional karena hanya ditanyakan saat sudah resmi dilantik menjadi PNS'
      ],
      ans: 0,
      trick: 'Kenali medan instansi sedini mungkin (CAT 100% vs pembobotan Non-CAT + potensi syarat gugur).',
      explanation: 'Mengetahui komponen seleksi sedini mungkin memampukan pelamar menyelaraskan latihan CAT dan Non-CAT secara terukur tanpa kejutan mendadak.'
    }
  ]);
  var rncT = byTopic('rencana-sebulan-noncat');
  if (rncT) {
    var rncPool = [];
    (rncT.sections || []).forEach(function (sec) {
      var sf = Array.isArray(sec.fam) ? sec.fam[0] : sec.fam;
      (sec.quiz || []).forEach(function (q) {
        rncPool.push(Object.assign({ category: 'SKB', sub: (rncT.subs && rncT.subs[0]) || rncT.title, fam: sf }, q));
      });
    });
    (rncT.tipsQuiz || []).forEach(function (q) {
      rncPool.push(Object.assign({ category: 'SKB', sub: (rncT.subs && rncT.subs[0]) || rncT.title, fam: 'str58-skb-noncat' }, q));
    });
    rncT.questions = rncPool;
  }

  // SKB Prakom LOW_QS step fills (semua berdasarkan materi step terkait!)
  addInlineQuiz('prakom-multimedia-sig', /Citra, Warna & Format/i, [
    {
      id: 'LQ-PRKM-S1-1', level: 'HOTS',
      q: 'Sebuah portal layanan publik daerah membutuhkan ikon logo yang tetap tajam pada resolusi layar berapapun sekaligus foto kegiatan beresolusi tinggi dengan latar belakang transparan tanpa pecah atau artefak kompresi. Pemilihan format serta model warna layar yang paling tepat ialah...',
      options: [
        'A. Logo dalam JPEG model warna CMYK dan foto transparan dalam format BMP 8-bit grayscale',
        'B. Logo dalam SVG (vektor berbasis XML), foto berlatar transparan dalam PNG lossless, serta model warna aditif RGB',
        'C. Logo dalam GIF 256 warna dan foto transparan dalam format JPEG lossy dengan ukuran mentah tetap 1-bit',
        'D. Seluruh aset antarmuka web dikonversi ke model CMYK agar warna monitor persis sama dengan cetakan offset',
        'E. Foto berdimensi Full HD 1920×1080 24-bit dipastikan hanya berukuran mentah sekitar 200 kilobyte tanpa kompresi'
      ],
      ans: 1,
      trick: 'SVG = vektor XML tak pecah; PNG = raster lossless + transparansi alpha; RGB = aditif layar (CMYK = cetak); Full HD 24-bit mentah ≈ 6 MB.',
      explanation: 'SVG ideal untuk logo web responsif, PNG mempertahankan transparansi (alpha) secara lossless, dan tampilan layar memakai model warna aditif RGB.'
    }
  ], false);
  addInlineQuiz('prakom-multimedia-sig', /Audio-Video & Kompresi/i, [
    {
      id: 'LQ-PRKM-S2-1', level: 'HOTS',
      q: 'Seorang Pranata Komputer mengarsipkan rekaman asli wawancara persidangan dengan kualitas audio persis tanpa kehilangan satu bit pun agar sah secara forensik, sementara video sosialisasi layanan publik diunggah ke portal daring agar dapat beradaptasi otomatis pada jaringan lambat maupun cepat. Pilihan tepat untuk masing-masing kebutuhan tersebut adalah...',
      options: [
        'A. MP3 lossy untuk arsip forensik dan container AVI statis tanpa penyesuaian bitrate untuk portal streaming',
        'B. FLAC (lossless) / WAV PCM untuk arsip utuh, serta container MP4 (codec H.264/H.265) via protokol streaming adaptif HLS/DASH',
        'C. Codec JPEG untuk video persidangan serta sampling audio 1× frekuensi tertinggi suara manusia saja',
        'D. Algoritma lossy DCT untuk arsip bukti hukum dan algoritma lossless RLE untuk menekan ukuran film 4K 60 fps',
        'E. Memakai format MP4 sebagai algoritma kompresi tunggal dan memisahkan H.264 sebagai wadah pembungkus teks saja'
      ],
      ans: 1,
      trick: 'Arsip utuh = FLAC (lossless) / WAV (uncompressed PCM); web adaptive streaming = HLS/DASH dengan MP4 + H.264/H.265 (codec ≠ container!).',
      explanation: 'Codec (H.264/H.265/AV1) adalah algoritma kompres-dekompres sedangkan container (MP4/MKV) adalah pembungkusnya; FLAC menjaga audio lossless dan HLS/DASH mendukung streaming adaptif.'
    },
    {
      id: 'LQ-PRKM-S2-2', level: 'HOTS',
      q: 'Menurut teorema Nyquist pada digitalisasi audio, apabila sinyal audio tertinggi yang wajib direkam secara akurat memiliki frekuensi 22 kHz, berapakah frekuensi sampling minimal agar tidak terjadi aliasing—serta mengapa standar CD audio ditetapkan di angka 44,1 kHz?',
      options: [
        'A. Minimal tepat sama dengan 22 kHz agar ukuran berkas tetap kecil saat disimpan dalam WAV',
        'B. Minimal ≥ 2 kali frekuensi tertinggi (≥ 44 kHz), sehingga 44,1 kHz memberi batas aman mencegah distorsi aliasing',
        'C. Minimal setengah frekuensi tertinggi (11 kHz) memakai algoritma kompresi Huffman atau LZW',
        'D. Tepat 24 fps mengikuti laju frame rate film bioskop sebelum dikonversi ke format PAL 25 fps',
        'E. Maksimal 8 kHz untuk mengurangi bit depth dan menjaga seluruh suara tinggi tetap terpotong'
      ],
      ans: 1,
      trick: 'Nyquist: f_sampling ≥ 2 × f_max! Karena telinga manusia ~20–22 kHz, sampling CD = 44,1 kHz.',
      explanation: 'Teorema Nyquist mensyaratkan frekuensi sampling minimal dua kali frekuensi tertinggi sinyal asli (2 × 22 kHz = 44 kHz), mendasari standar 44,1 kHz pada audio CD.'
    },
    {
      id: 'LQ-PRKM-S2-3', level: 'HOTS',
      q: 'Apa perbedaan konseptual utama antara algoritma kompresi Lossless (seperti Huffman dan LZW pada PNG/ZIP/FLAC) dibandingkan kompresi Lossy (seperti DCT pada JPEG dan MP3/MPEG)?',
      options: [
        'A. Lossless selalu menghasilkan ukuran berkas jauh lebih kecil dibanding lossy dengan membuang warna yang tidak terlihat mata',
        'B. Lossless memungkinkan data asli direkonstruksi 100% identik tanpa kehilangan informasi, sedangkan lossy membuang detail kurang signifikan demi rasio kompresi lebih tinggi',
        'C. Lossy hanya berlaku pada file container audio WAV, sedangkan lossless khusus dipakai pada dokumen vektor XML',
        'D. Lossless menurunkan jumlah frame rate video menjadi 24 fps secara permanen setelah satu kali penyimpanan ulang',
        'E. Lossy mempertahankan setiap piksel mentah secara eksak sedangkan lossless menurunkan bit depth dari 24-bit menjadi 8-bit'
      ],
      ans: 1,
      trick: 'Lossless (Huffman/LZW/RLE) = 0 data hilang (reversibel 100%); Lossy (DCT) = detail tak kasatmata dibuang (ireversibel, ukuran jauh kecil).',
      explanation: 'Kompresi lossless (PNG, FLAC, ZIP) menjaga keutuhan data persis saat didekompresi, sementara lossy (JPEG, MP3) membuang detail yang kurang tertangkap indra demi mengecilkan ukuran.'
    }
  ], true);
  addInlineQuiz('prakom-multimedia-sig', /Pengolahan Citra Digital & SIG/i, [
    {
      id: 'LQ-PRKM-S3-1', level: 'HOTS',
      q: 'Dalam pengolahan citra pindaian dokumen arsip ber-noise bintik hitam-putih acak (salt-and-pepper noise) sebelum masuk ke tahap segmentasi batas objek untuk OCR, urutan operasi filter spasial paling tepat ialah...',
      options: [
        'A. Menerapkan deteksi tepi Canny langsung di awal baru menjalankan filter blur rata-rata agar teks terlihat tipis',
        'B. Menghapus noise salt-and-pepper terlebih dahulu dengan filter median, melakukan thresholding/kontras, lalu deteksi tepi (Sobel/Canny)',
        'C. Mengubah resolusi gambar menjadi vektor WMS agar sistem OCR tidak perlu membaca karakter piksel citra',
        'D. Menerapkan kompresi lossy JPEG berulang agar bintik hitam menjadi latar belakang biru transparan secara otomatis',
        'E. Menghitung overlay raster SIG berbasis sistem koordinat EPSG:4326 terlebih dahulu pada naskah pindaian teks'
      ],
      ans: 1,
      trick: 'Salt-and-pepper noise paling ampuh dibersihkan dengan MEDIAN filter (bukan mean/Gaussian blur yang justru mengaburkan tepi).',
      explanation: 'Median filter menjaga ketajaman tepi sembari menyapu bersih bintik ekstrem (salt & pepper), diikuti thresholding biner atau deteksi tepi (Sobel/Canny) untuk meningkatkan akurasi OCR.'
    },
    {
      id: 'LQ-PRKM-S3-2', level: 'HOTS',
      q: 'Sebuah instansi perlu menyajikan layanan peta digital Kebijakan Satu Peta di aplikasi web yang memungkinkan pengguna TIDAK SEKADAR melihat gambar peta statis, melainkan mengklik poligon bidang tanah guna membaca dan memproses data geometri atribut vektornya langsung di sisi klien. Standar OGC serta model data SIG yang sesuai adalah...',
      options: [
        'A. WMS (Web Map Service) dengan model data citra raster satelit karena memuat geometri poligon interaktif penuh',
        'B. WFS (Web Feature Service) dengan model data vektor poligon (mis. format GeoJSON/Shapefile) dan sistem referensi koordinat WGS84',
        'C. WMTS (Web Map Tile Service) khusus file audio PCM agar ubin peta dapat diputar berurutan per wilayah',
        'D. Thresholding biner terhadap DEM raster tanpa perlu mengaitkan tabel atribut spasial dan sistem koordinat UTM',
        'E. Konversi paksa peta vektor Shapefile menjadi BMP tidak terkompresi agar mendukung analisis buffer lintas fitur'
      ],
      ans: 1,
      trick: 'OGC: WMS = Map (gambar peta raster/rendered); WFS = Feature (fitur vektor + atribut bisa di-query); WMTS = Tile (ubin cepat).',
      explanation: 'WFS menyajikan fitur vektor mentah beserta geometri dan atributnya (seperti titik, garis, poligon) sehingga dapat diklik, di-query, dan dianalisis dibanding WMS yang mengirim gambar ter-render.'
    },
    {
      id: 'LQ-PRKM-S3-3', level: 'HOTS',
      q: 'Untuk menentukan zona rawan banjir dengan menggabungkan peta poligon batas kelurahan, garis sungai dengan jarak aman radius 100 meter dari tepi sungai, dan citra kemiringan lereng (DEM) dalam koordinat EPSG:4326 di aplikasi SIG, operasi analisis spasial utama yang digunakan secara berurutan adalah...',
      options: [
        'A. Histogram equalization untuk memperlebar badan sungai lalu georeferencing ke format audio FLAC',
        'B. Membuat zona penyangga (buffer) 100 meter di sekitar vektor garis sungai, lalu tumpang susun (overlay) antarlapisan peta',
        'C. Kompresi RLE tanpa memperhatikan proyeksi koordinat agar peta dasar BIG berhimpit otomatis dengan koordinat lokal bebas',
        'D. Mengubah garis sungai vektor menjadi filter Gaussian blur supaya atribut tabular kabupaten bergabung tanpa koordinat',
        'E. Menggunakan layanan WFS khusus untuk menampilkan warna CMYK tanpa tahap digitasi maupun penyelarasan koordinat'
      ],
      ans: 1,
      trick: 'Buffer = buat zona radius jarak di sekitar titik/garis/poligon; Overlay = tumpang susun analisis antar-layer.',
      explanation: 'Analisis radius sekitar sungai dilakukan dengan operasi buffer, kemudian digabung bersama batas wilayah dan lereng (DEM) memakai operasi overlay spasial.'
    }
  ], true);
  addInlineQuiz('prakom-multimedia-sig', /Singkatan & Definisi Pasti/i, [
    {
      id: 'LQ-PRKM-S4-1', level: 'HOTS',
      q: 'Dalam pengembangan antarmuka sistem serta layanan peta pemerintah berbasis Kebijakan Satu Peta (BIG), kombinasi singkatan beserta fungsinya yang seluruhnya tepat ialah...',
      options: [
        'A. RGB = model warna cetak subtraktif; CMYK = model cahaya monitor aditif; PPI = laju frame video per detik',
        'B. WMS = layanan peta gambar OGC; WFS = layanan fitur vektor OGC; EPSG:4326 = kode sistem koordinat geografis WGS84',
        'C. DPI = ukuran bit audio per detik; DEM = format kompresi suara lossless; GeoTIFF = protokol routing antarkota',
        'D. OCR = sistem koordinat peta nasional; ISO = wadah berkas video streaming adaptif; SVG = format foto raster lossy',
        'E. Codec = berkas pembungkus metadata subtitle; Container = rumus matematis perubahan kurva vektor responsif'
      ],
      ans: 1,
      trick: 'WMS = gambar peta; WFS = fitur vektor; EPSG:4326 = WGS84; RGB layar vs CMYK cetak.',
      explanation: 'Pada standar OGC SIG, WMS melayani peta tergambar, WFS melayani objek vektor ber-atribut, dan EPSG:4326 menjadi kode baku WGS84.'
    },
    {
      id: 'LQ-PRKM-S4-2', level: 'HOTS',
      q: 'Tim pengolah dokumen perlu menghitung kebutuhan penyimpanan mentah (uncompressed) untuk 10 foto hasil pemotretan lapangan beresolusi Full HD (1920 × 1080 piksel) dengan kedalaman warna 24-bit true color. Perkiraan total kapasitas mentah seluruhnya adalah...',
      options: [
        'A. Sekitar 620 kilobyte total karena kedalaman warna 24-bit sudah terkompresi oleh kamera secara otomatis',
        'B. Sekitar 62 megabyte (1920 × 1080 × 3 byte ≈ 6,22 MB per foto × 10)',
        'C. Sekitar 620 megabyte karena tiap piksel warna RGB membutuhkan 30 byte mentah',
        'D. Tepat 24 megabyte untuk sepuluh foto berapapun resolusi lebar dan tinggi layarnya',
        'E. Sekitar 192 gigabyte karena 24-bit mewakili jumlah warna 16,7 juta saluran terpisah per file'
      ],
      ans: 1,
      trick: 'Ukuran mentah = W × H × (bit/8) -> 1920×1080×3 ≈ 6.220.800 B ≈ 6,2 MB × 10 ≈ 62 MB!',
      explanation: '24-bit = 3 byte per piksel. Satu frame 1920×1080 memakan 1920×1080×3 = 6.220.800 byte (≈6,22 MB), sehingga 10 foto mentah sekitar 62 MB.'
    },
    {
      id: 'LQ-PRKM-S4-3', level: 'HOTS',
      q: 'Dalam merancang tahapan proyek produksi modul animasi sosialisasi digital layanan publik di instansi, urutan siklus produksi multimedia yang sistematis sebelum modul siap disebarluaskan kepada masyarakat ialah...',
      options: [
        'A. Distribusi ke masyarakat → pengumpulan bahan → pembuatan animasi → perancangan konsep awal tanpa pengujian',
        'B. Konsep → desain/perancangan → pengumpulan bahan → pembuatan/perakitan → pengujian (testing) → distribusi',
        'C. Pengumpulan bahan → distribusi langsung → pengujian internal jika muncul komplain pengguna setelah peluncuran',
        'D. Desain grafis → konversi ke lossy CMYK → pengumpulan naskah materi → penetapan anggaran tahunan',
        'E. Pengujian kode sumber aplikasi → pembuatan aset tanpa naskah → pengarsipan berkas ke bentuk WAV mentah'
      ],
      ans: 1,
      trick: '6 tahap multimedia baku (Luther-Sutopo): Konsep -> Desain -> Pengumpulan bahan -> Pembuatan -> Pengujian -> Distribusi.',
      explanation: 'Siklus baku pengembangan multimedia bergerak terstruktur dari pengkonsepan, desain, pengumpulan aset, perakitan/pembuatan, pengujian kualitas, hingga distribusi.'
    }
  ], true);
  setTipsQuiz('prakom-multimedia-sig', [
    {
      id: 'LQ-PRKM-TIP-1', level: 'HOTS',
      q: 'Aplikasi portal instansi memuat logo besar berformat JPEG sehingga tampak pecah di layar beresolusi 4K, dan latar fotonya menyisakan kotak putih kaku karena tidak mendukung kanal alpha. Perbaikan format yang paling tepat ialah...',
      options: [
        'A. Mengubah logo ke SVG (vektor XML) agar tetap tajam di segala skala dan mengganti foto berlatar transparan menjadi PNG',
        'B. Menyimpan logo menjadi BMP 256 warna dan mengganti model warna monitor dari RGB menjadi subtraktif CMYK',
        'C. Mengonversi logo menjadi audio AAC terkompresi dan menekan foto memakai GIF 1-bit tanpa transparansi',
        'D. Mengubah seluruh aset menjadi TIFF berkapasitas besar lalu menampilkannya via protokol SIG Web Feature Service',
        'E. Memperbesar ukuran piksel foto JPEG 10 kali lipat memakai filter mean blur agar sisi putih tidak terlihat'
      ],
      ans: 0,
      trick: 'Logo tajam segala ukuran = SVG; foto transparan tajam = PNG; layar = RGB.',
      explanation: 'SVG menjaga ketajaman tanpa pecah berbasis koordinat XML, sedangkan PNG mendukung kanal transparansi (alpha) secara lossless.'
    },
    {
      id: 'LQ-PRKM-TIP-2', level: 'HOTS',
      q: 'Petugas percetakan instansi mengeluhkan warna brosur hasil cetak tampak pudar dan jauh berbeda dari desain di monitor desainer. Penyebab utama sekaligus standar perbaikan alur kerja warnanya adalah...',
      options: [
        'A. Desainer menggunakan SVG alih-alih JPEG, seharusnya logo vektor diblokir seluruhnya oleh mesin cetak offset',
        'B. Desain dibuat memakai model aditif RGB (khusus layar) tanpa mengonversi profil warnanya ke model subtraktif CMYK sebelum cetak',
        'C. Resolusi gambar memakai 300 DPI, seharusnya diturunkan menjadi 72 PPI agar tinta mesin cetak lebih cepat kering',
        'D. Berkas desain tidak menyertakan kode proyeksi peta EPSG:4326 saat diekspor dari perangkat lunak pengolah gambar',
        'E. Monitor kantor memakai bit depth 24-bit true color yang memotong jumlah warna menjadi hanya 256 level keabuan'
      ],
      ans: 1,
      trick: 'RGB (Red-Green-Blue) = aditif layar/cahaya; CMYK (Cyan-Magenta-Yellow-Key/Black) = subtraktif tinta cetak.',
      explanation: 'Warna layar dihasilkan dari pencampuran cahaya RGB, sedangkan percetakan memakai tinta CMYK; dokumen cetak wajib dikonversi ke CMYK dengan kerapatan tinggi (DPI).'
    },
    {
      id: 'LQ-PRKM-TIP-3', level: 'HOTS',
      q: 'Dalam arsitektur Kebijakan Satu Peta nasional (BIG), mengapa tim pengembang dashboard wilayah harus memakai WMTS atau WMS untuk peta dasar latar yang dimuat sangat cepat, tetapi beralih memanggil layanan WFS ketika pengguna ingin mengunduh fitur poligon jalan dan menyunting atributnya?',
      options: [
        'A. Karena WMS/WMTS menyajikan peta gambar/ubin cepat siap tampil, sedangkan WFS mengirim objek geometri vektor lengkap dengan data atributnya',
        'B. Karena WMS khusus menyimpan file audio PCM, sementara WFS hanya memproses pencitraan satelit raster tanpa koordinat',
        'C. Karena WFS bekerja dengan kompresi lossy DCT untuk menghapus titik sudut bangunan demi mengurangi ukuran berkas',
        'D. Karena WMS dilarang digunakan pada jaringan intranet kementerian maupun portal sistem pemerintahan berbasis elektronik',
        'E. Karena WFS menyatukan seluruh data ke satu berkas video MP4 berkecepatan 60 frame per detik agar animasi peta halus'
      ],
      ans: 0,
      trick: 'WMS/WMTS = tampilan gambar peta/ubin cepat; WFS = fitur vektor + data atribut untuk query/analisis.',
      explanation: 'WMS/WMTS mengembalikan gambar ter-render (tile/raster) yang ringan untuk tampilan latar, sedangkan WFS mengembalikan geometri vektor dan atribut untuk interaksi maupun analisis spasial.'
    }
  ]);

  // Prakom Cloud Audit DR S5 (+1) & S6 tipsQuiz (3)
  addInlineQuiz('prakom-cloud-audit-dr', /SLA, RTO\/RPO/i, [
    {
      id: 'LQ-PRKDR-S5-1', level: 'HOTS',
      q: 'Sebuah aplikasi layanan pajak daerah memiliki target RPO = 30 menit dan RTO = 2 jam, dengan kewajiban ketersediaan (SLA) Tier III Uptime Institute (~99,982%). Ketika server basis data mengalami kegagalan total pukul 10.00, kondisi pemulihan yang MEMENUHI SLA sekaligus target kontinyuitas RPO dan RTO adalah...',
      options: [
        'A. Layanan kembali online pukul 13.00 dengan kehilangan seluruh catatan transaksi sejak pukul 08.30 pagi',
        'B. Layanan aktif kembali pukul 11.45 dan data transaksi terakhir berhasil dipulihkan sampai pukul 09.40',
        'C. Backup mingguan dijalankan tiap hari Minggu tengah malam tanpa log transaksi harian serta pemulihan penuh butuh 6 jam',
        'D. Data transaksi nol kehilangan dengan jeda layanan mati selama 4 jam penuh sementara mekanisme failover manual gagal',
        'E. Prinsip Start Where You Are ITIL 4 memaksa pembongkaran seluruh infrastruktur lama sebelum tim dapat menjalankan backup'
      ],
      ans: 1,
      trick: 'RTO ≤ 2 jam (10.00 -> pulih ≤ 12.00, 11.45 = 1 jam 45 mnt ✔); RPO ≤ 30 menit (data hilang 09.40..10.00 = 20 mnt ✔).',
      explanation: 'RTO mengukur batas durasi downtime (≤2 jam -> pulih 11.45 memenuhi) dan RPO mengukur batas kehilangan data maksimal ke belakang (≤30 menit -> titik pemulihan 09.40 memenuhi).'
    }
  ], false);
  setTipsQuiz('prakom-cloud-audit-dr', [
    {
      id: 'LQ-PRKDR-TIP-1', level: 'HOTS',
      q: 'Instansi menyewa layanan cloud di mana penyedia cloud mengelola jaringan, virtualisasi, dan sistem operasi dasar, sementara tim Pranata Komputer instansi fokus mendeploy kode aplikasi serta mengelola skema datanya sendiri tanpa mengurus patch OS. Model layanan cloud NIST tersebut serta kontrol audit input data transaksi tergolong...',
      options: [
        'A. IaaS (Infrastructure as a Service) serta General IT Controls pada aspek keamanan fisik gedung data center',
        'B. PaaS (Platform as a Service) serta Application Controls untuk memastikan validasi input, pemrosesan, dan kelengkapan output aplikasi',
        'C. SaaS (Software as a Service) di mana seluruh konfigurasi kode aplikasi dan hak akses basis data dikendalikan penuh pengguna akhir',
        'D. On-premise Tier I yang mengandalkan satu jalur pasokan daya tanpa redundansi N+1 maupun aturan backup 3-2-1',
        'E. IaaS murni yang membebankan pengelolaan hypervisor fisik langsung kepada operator meja layanan pelanggan akhir'
      ],
      ans: 1,
      trick: 'Kelola aplikasi + data (OS ditangani vendor) = PaaS; validasi input/proses/output = Application Controls.',
      explanation: 'Pada PaaS (Platform as a Service), vendor mengelola infrastruktur hingga OS/runtime dan penyewa mengelola aplikasi serta data; audit keakuratan input-proses-output aplikasi tergolong Application Controls.'
    },
    {
      id: 'LQ-PRKDR-TIP-2', level: 'HOTS',
      q: 'Untuk menjaga ketersediaan sistem tanpa Single Point of Failure (SPOF), administrator membandingkan strategi backup Full setiap Minggu malam disertai perubahan harian sejak backup terakhir apa pun (Incremental) serta array disk dengan toleransi 2 disk gagal sekaligus. Pemilihan array serta kelemahan waktu pemulihan backup Incremental yang tepat adalah...',
      options: [
        'A. RAID 0 tanpa redundansi dan pemulihan sangat cepat cukup memuat satu berkas backup hari Minggu saja',
        'B. RAID 6 (toleran 2 disk rusak sekaligus, min. 4 disk) dan pemulihan Incremental paling lambat karena wajib merangkai Full + semua set harian berurutan',
        'C. RAID 1 (mirroring maksimal toleransi 1 disk dari 2 disk) dan pemulihan Differential selalu butuh merangkai 6 hari terpisah sekaligus',
        'D. Aturan backup 3-2-1 cukup menyimpan seluruh 3 salinan data dalam satu partisi disk lokal yang sama agar cepat dipulihkan',
        'E. RAID 5 yang sanggup menoleransi kerusakan 3 disk sekaligus pada konfigurasi empat cakram berpasangan'
      ],
      ans: 1,
      trick: 'Toleransi 2 disk = RAID 6 (min 4 disk); Incremental = backup paling cepat tapi restore paling lambat (butuh Full + semua incremental!).',
      explanation: 'RAID 6 menggunakan dual parity (min. 4 disk, tahan 2 kegagalan disk); backup incremental cepat saat pencadangan tetapi paling lambat saat restore karena perlu Full + seluruh incremental setelahnya.'
    },
    {
      id: 'LQ-PRKDR-TIP-3', level: 'HOTS',
      q: 'Dalam kerangka kerja COBIT 2019 yang dibedakan atas Tata Kelola (Governance) dan Manajemen, apabila Dewan Pengarah mengevaluasi kebutuhan pemangku kepentingan dan menetapkan arah prioritas investasi SPBE sementara tim TI berfokus pada pembangunan/akuisisi sistem serta penanganan insiden layanan operasional, pemetaan domain masing-masing aktivitas itu berturut-turut ialah...',
      options: [
        'A. APO (Governance), DSS (Akuisisi Aplikasi), dan EDM (Operasional Meja Bantuan Harian)',
        'B. EDM (Evaluate, Direct, Monitor) untuk Tata Kelola; serta BAI (Build, Acquire, Implement) dan DSS (Deliver, Service, Support) untuk Manajemen',
        'C. MEA untuk pengadaan perangkat keras awal dan APO khusus memantau kepatuhan audit eksternal berkala saja',
        'D. BAI sebagai domain tertinggi tata kelola dewan pengarah dan EDM sebagai domain penanganan tiket insiden harian',
        'E. ITIL 4 Change Enablement yang menggantikan seluruh lima domain utama COBIT 2019 secara mutlak'
      ],
      ans: 1,
      trick: 'COBIT 2019: Governance = EDM; Management = APO (Plan/Align) -> BAI (Build/Acquire) -> DSS (Deliver/Service) -> MEA (Monitor/Evaluate).',
      explanation: 'EDM mencakup Evaluate, Direct, and Monitor pada level tata kelola, sedangkan penyediaan/pengembangan solusi berada di BAI dan operasional layanan harian berada di DSS.'
    }
  ]);

  // Prakom Jaringan S4 (+2 Diagnostik ping/traceroute/nslookup/netstat)
  addInlineQuiz('prakom-jaringan', /Diagnostik: ping, traceroute/i, [
    {
      id: 'LQ-PRKJR-S4-1', level: 'HOTS',
      q: 'Saat menjalankan perintah `traceroute` menuju server aplikasi pusat (10 hop), hop ke-1 sampai ke-3 merespons normal, hop ke-4 menampilkan `* * *`, tetapi hop ke-5 sampai hop ke-10 tujuan tetap merespons dengan latensi normal 28 ms. Analisis diagnostik jaringan yang paling tepat terhadap tanda `* * *` pada hop ke-4 adalah...',
      options: [
        'A. Kabel serat optik menuju server aplikasi pusat dipastikan terputus total tepat di router hop ke-4',
        'B. Router pada hop ke-4 memblokir atau membatasi balasan paket ICMP Time Exceeded, sementara penerusan lalu lintas paket menuju hop selanjutnya tetap berjalan normal',
        'C. Tabel ARP pada komputer klien rusak sehingga alamat MAC gateway tidak dapat ditemukan sejak hop pertama',
        'D. Server DNS tujuan gagal menerjemahkan nama domain karena layanan port TCP 443 di server akhir sedang mati',
        'E. Protokol DHCP tidak memberikan subnet mask yang valid kepada kartu jaringan lokal klien penguji'
      ],
      ans: 1,
      trick: '`* * *` di tengah traceroute dengan hop tujuan akhir tetap merespons = router hop itu tidak membalas/memblokir ICMP TTL exceeded (bukan link putus!).',
      explanation: 'Jika jalur benar-benar putus di hop 4, hop 5..10 takkan pernah merespons. Bila hop selanjutnya merespons normal, hop 4 sekadar dikonfigurasi men-drop paket/balasan ICMP control-plane.'
    },
    {
      id: 'LQ-PRKJR-S4-2', level: 'HOTS',
      q: 'Pengguna mengeluh tidak dapat membuka `layanan.instansi.go.id` di peramban, padahal ketika mengakses alamat IP server secara langsung melalui peramban serta `ping` ke IP tersebut berhasil lancar. Untuk membuktikan letak sumber masalah dan memastikan apakah layanan port web di server benar-benar sedang berstatus `LISTEN`, pasangan perintah diagnostik paling tepat adalah...',
      options: [
        'A. `arp -a` pada klien untuk memeriksa resolusi domain eksternal serta `ping` berulang memakai TTL 1',
        'B. `nslookup` atau `dig` pada klien guna menguji resolusi DNS, serta `netstat` / `ss` di server guna memeriksa port/koneksi yang terbuka',
        'C. `ipconfig /release` untuk menguji koneksi layer fisik kabel dan `nmap` lokal guna menghapus cache ARP gateway',
        'D. `traceroute` dengan menonaktifkan IPv4 agar sistem langsung beralih mendiagnosis tabel routing VLAN layer 2',
        'E. Mengubah subnet mask dari `/24` ke `/30` agar permintaan DNS diteruskan sebagai broadcast tanpa server resolver'
      ],
      ans: 1,
      trick: 'IP bisa di-ping tapi nama domain gagal = cek DNS pakai `nslookup`/`dig`; cek port/socket LISTEN di server = `ss`/`netstat`!',
      explanation: 'Kegagalan resolusi nama ke IP didiagnosis menggunakan `nslookup`/`dig`, sedangkan pemeriksaan apakah proses web server aktif mendengarkan (LISTEN) di port 80/443 dilakukan lewat `netstat` atau `ss`.'
    }
  ], false);

  // TipsQuiz untuk Prakom Struktur OOP S3, Data Governance S3, Algoritma S4, RPL S5, Keamanan S5, Protokol Port S5
  setTipsQuiz('prakom-struktur-oop', [
    {
      id: 'LQ-PRKOOP-TIP-1', level: 'HOTS',
      q: 'Sistem antrean permohonan layanan publik wajib memproses pendaftar secara berurutan (datang duluan dilayani duluan), sedangkan fitur "Undo" pada editor dokumen dan penelusuran simpul pohon biner terdalam membutuhkan struktur pencatatan aksi terakhir diambil pertama. Pasangan struktur data paling tepat bagi kedua mekanisme tersebut ialah...',
      options: [
        'A. Stack (LIFO) untuk antrean layanan publik dan Queue (FIFO) untuk fitur Undo serta traversal BFS rekursif',
        'B. Queue (FIFO) untuk antrean layanan publik, dan Stack (LIFO) untuk fitur Undo maupun penelusuran DFS rekursif',
        'C. Array statis tak terurut ber-kompleksitas pencarian O(n²) agar semua elemen dapat disisipkan di indeks nol dalam O(1)',
        'D. Hash table tanpa fungsi hash deterministik untuk menjaga urutan kronologis pendaftaran pemohon persis per detik',
        'E. Binary Search Tree yang disusun menurun berurutan agar operasi akses indeks ke-k selalu memakan waktu O(1)'
      ],
      ans: 1,
      trick: 'Antrean = Queue (FIFO: First In First Out); Undo / Backtracking / DFS = Stack (LIFO: Last In First Out).',
      explanation: 'Queue (FIFO) menjamin keadilan urutan kedatangan, sedangkan Stack (LIFO) menyimpan jejak panggilan/aksi terbaru agar mudah dibatalkan (Undo).'
    },
    {
      id: 'LQ-PRKOOP-TIP-2', level: 'HOTS',
      q: 'Sebuah tabel arsip nasional berisi 1.000.000 rekaman terurut menaik berdasarkan Nomor Induk. Membandingkan algoritma pencarian linier O(n) melawan Binary Search O(log n) pada kasus terburuk (worst-case), berapakah perkiraan maksimal jumlah pembandingan dengan Binary Search?',
      options: [
        'A. Tepat 500.000 kali perbandingan karena selalu memulai pencarian dari bagian tengah menuju satu sisi',
        'B. Sekitar 20 kali perbandingan (karena 2²⁰ = 1.048.576 > 1.000.000)',
        'C. Sekitar 1.000 kali perbandingan mengikuti fungsi pertumbuhan akar kuadrat O(√n)',
        'D. Tepat 1 kali perbandingan mutlak di kondisi terburuk meski tabel masih belum disusun terurut sama sekali',
        'E. Sekitar 100.000 kali perbandingan mengikuti proporsi sepersepuluh dari panjang array input'
      ],
      ans: 1,
      trick: 'Binary Search (syarat: data TERURUT!) membelah ruang 2 tiap langkah -> log2(1.000.000) ≈ 20 langkah!',
      explanation: 'Binary Search memotong setengah ruang pencarian per iterasi; 2²⁰ ≈ 1,04 juta, sehingga mencari di antara 1 juta data terurut hanya butuh ≤20 langkah dibanding 1 juta langkah pada linear search.'
    },
    {
      id: 'LQ-PRKOOP-TIP-3', level: 'HOTS',
      q: 'Seorang pengembang merancang kelas induk `Notifikasi` dengan metode `kirim()`, lalu membuat subkelas `NotifikasiEmail` dan `NotifikasiWA` yang menimpa perilaku `kirim()` masing-masing agar pemanggil cukup memanggil satu antarmuka seragam, sembari menyembunyikan kredensial API di field `private` agar hanya bisa diakses via metode terkontrol. Kedua pilar OOP yang diterapkan berurutan ialah...',
      options: [
        'A. Inheritance semata dan Dekomposisi prosedural berulang di luar objek',
        'B. Polymorphism (method overriding dengan antarmuka seragam) dan Encapsulation (penyembunyian data private)',
        'C. Multiple compilation serta penghapusan pewarisan konstruktor di seluruh subkelas turunan',
        'D. Overloading tipe primitif konstan serta penyebaran seluruh atribut sebagai variabel global `public`',
        'E. Enkapsulasi memori fisik RAID bersama abstraksi alamat IP pada layer jaringan komputer'
      ],
      ans: 1,
      trick: 'Satu antarmuka merespons beda per objek turunan = Polymorphism (overriding); sembunyikan atribut internal (private + getter/setter) = Encapsulation.',
      explanation: '4 Pilar OOP: Encapsulation (proteksi akses private/terkendali), Inheritance (pewarisan), Polymorphism (satu antarmuka/metode berperilaku beragam di subkelas), dan Abstraction.'
    }
  ]);
  setTipsQuiz('prakom-protokol-port', [
    {
      id: 'LQ-PRKPT-TIP-1', level: 'HOTS',
      q: 'Administrator keamanan mengaudit firewall agar mengizinkan HANYA lalu lintas remote terminal terenkripsi, akses web aman berbasis TLS, dan resolusi DNS standar, sambil menutup akses terminal teks-terbuka (cleartext) dan transfer berkas tak terenkripsi. Kombinasi nomor port yang diizinkan vs diblokir secara tepat ialah...',
      options: [
        'A. Izinkan port 23 (Telnet) dan 80 (HTTP); blokir penuh port 22 (SSH), 443 (HTTPS), dan port 53 (DNS)',
        'B. Izinkan port 22 (SSH), 443 (HTTPS), dan 53 (DNS); blokir port 23 (Telnet) serta port 21 (FTP cleartext)',
        'C. Izinkan port 25 (SMTP) untuk seluruh login terminal jarak jauh dan blokir port 443 pada seluruh server web',
        'D. Izinkan port 21 (FTP) khusus bagi pengiriman kredensial kata sandi dan blokir port 22 karena berbasis TCP',
        'E. Izinkan port 3389 secara terbuka ke internet publik tanpa VPN sambil memblokir resolusi DNS di port 53'
      ],
      ans: 1,
      trick: 'SSH=22 (aman), Telnet=23 (cleartext!), FTP=21 (cleartext), DNS=53, HTTP=80, HTTPS=443.',
      explanation: 'Menutup protokol cleartext rentan sadap (Telnet 23, FTP 21) dan membuka hanya layanan terenkripsi (SSH 22, HTTPS 443) + DNS (53) merupakan praktik dasar pengerasan firewall.'
    },
    {
      id: 'LQ-PRKPT-TIP-2', level: 'HOTS',
      q: 'Dalam mengirimkan paket video rapat daring secara real-time di mana kecepatan tayangan lebih diutamakan daripada mengirim ulang paket yang tertinggal seketika, protokol lapis Transport yang dipakai dan bedanya terhadap protokol pasangannya ialah...',
      options: [
        'A. TCP dipakai karena connectionless tanpa three-way handshake sehingga paket tertinggal langsung dibuang cepat',
        'B. UDP dipakai karena bersifat connectionless dengan overhead rendah (ringan dan cepat), berbeda dari TCP yang andal ber-handshake & retransmisi',
        'C. ICMP dipakai pada lapis Transport guna membuka sesi pengiriman halaman web terenkripsi bersama sertifikat SSL',
        'D. ARP dipakai sebagai protokol lapisan 4 pengatur jaminan urutan kedatangan seluruh segmen data suara daring',
        'E. HTTP/HTTPS berjalan di bawah UDP murni menggantikan seluruh fungsi alamat IP pada lapisan Internet'
      ],
      ans: 1,
      trick: 'TCP = connection-oriented (reliable, handshake SYN/SYN-ACK/ACK, retransmit); UDP = connectionless (cepat, overhead rendah: streaming, VoIP, DNS query).',
      explanation: 'Streaming/VoIP real-time memilih UDP karena overhead header kecil dan tidak menahan aliran menunggu retransmisi seperti pada TCP.'
    },
    {
      id: 'LQ-PRKPT-TIP-3', level: 'HOTS',
      q: 'Pada skema Tanda Tangan Elektronik (TTE) berbasis kriptografi asimetris PKI, pengirim dokumen dinas menandatangani ringkasan hash dokumen memakai kunci A miliknya, lalu penerima memverifikasi keaslian sekaligus keutuhan dokumen memakai kunci B yang tercantum dalam sertifikat digital pengirim. Pasangan kunci A dan B serta sifat keamanan yang langsung tercapai ialah...',
      options: [
        'A. Kunci A = Kunci Publik pengirim, Kunci B = Kunci Privat pengirim; menjamin kerahasiaan mutlak tanpa perlu hash',
        'B. Kunci A = Kunci Privat pengirim, Kunci B = Kunci Publik pengirim; membuktikan keaslian identitas (authentication), integritas, dan nirsangkal',
        'C. Kunci simetris AES tunggal yang disebarluaskan bersama isi surat terbuka kepada seluruh pembaca dokumen publik',
        'D. Hanya fungsi hashing MD5 satu arah tanpa pasangan kunci kriptografi apa pun sehingga bisa ditandatangani siapa saja',
        'E. Kunci Privat penerima dipakai menandatangani surat keluar pengirim agar sertifikat akar Otoritas Sertifikat tidak diperlukan'
      ],
      ans: 1,
      trick: 'TTE ditandatangani dengan KUNCI PRIVAT pengirim dan diverifikasi dengan KUNCI PUBLIK pengirim -> Authenticity, Integrity, Non-repudiation!',
      explanation: 'Pada TTE (PKI), pengirim mengenkripsi nilai hash dengan kunci privatnya (yang tak dimiliki pihak lain -> non-repudiation), sedangkan penerima memverifikasi memakai kunci publik pengirim.'
    }
  ]);
  setTipsQuiz('prakom-data-governance', [
    {
      id: 'LQ-PRKDG-TIP-1', level: 'HOTS',
      q: 'Menurut Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia, agar data antar-kementerian dan pemda dapat langsung dibagi-pakaikan tanpa tumpang tindih definisi kolom, empat prinsip wajib Satu Data Indonesia yang harus dipenuhi adalah...',
      options: [
        'A. Kerahasiaan tertutup, enkripsi simetris, format biner proprietary, dan penyimpanan lokal per dinas tanpa kode referensi',
        'B. Standar Data, Metadata baku, Interoperabilitas Data, serta penggunaan Kode Referensi dan/atau Data Induk',
        'C. Penghapusan seluruh data historis tahunan, pembebasan dasar hukum UU PDP, dan pemakaian spreadsheet terpisah',
        'D. Pengumpulan seluruh aset basis data ke format teks tanpa validasi kelengkapan maupun keunikan primary key',
        'E. Penunjukan tiap operator loket swasta sebagai wali data independen tanpa persetujuan pembina data nasional'
      ],
      ans: 1,
      trick: '4 Prinsip Satu Data Indonesia (Perpres 39/2019): 1) Standar Data, 2) Metadata, 3) Interoperabilitas, 4) Kode Referensi & Data Induk.',
      explanation: 'Satu Data Indonesia mewajibkan 4 prinsip pokok (Standar Data, Metadata, Interoperabilitas, dan Kode Referensi/Data Induk) beserta tata kelola Pembina Data, Wali Data, dan Produsen Data.'
    },
    {
      id: 'LQ-PRKDG-TIP-2', level: 'HOTS',
      q: 'Dalam desain data warehouse modern vs basis data operasional transaksional sehari-hari, instansi memisahkan sistem OLTP yang dinormalisasi tinggi dari sistem analitik historis OLAP memakai pemodelan star schema (tabel fakta & dimensi). Pembeda utama sifat data pada data warehouse (OLAP) dibanding OLTP ialah...',
      options: [
        'A. Data warehouse menimpa langsung rekaman lama dengan transaksi terkini dan tidak pernah menyimpan jejak historis waktu',
        'B. Data warehouse bersifat subject-oriented, terintegrasi, time-variant (historis), dan non-volatile untuk analitik eksekutif; OLTP untuk transaksi cepat ACID',
        'C. Sistem OLTP tidak menerapkan kunci primer maupun batasan relasi demi memperlambat kinerja penyimpanan transaksi loket',
        'D. Data lake hanya menerima data relasional yang telah dinormalisasi bentuk 3NF secara kaku sebelum dapat dimuat',
        'E. Proses ETL/ELT bertujuan membuang seluruh metadata dan lineage supaya tidak dapat ditelusuri asal muasal datanya'
      ],
      ans: 1,
      trick: 'Inmon Data Warehouse = Subject-oriented, Integrated, Time-variant, Non-volatile (OLAP); OLTP = operasi transaksi harian real-time.',
      explanation: 'OLTP dioptimalkan untuk operasi tulis-baca cepat berintegritas ACID, sedangkan data warehouse (OLAP) menghimpun data terintegrasi lintas waktu yang tidak diubah-ubah (non-volatile) untuk analitik.'
    },
    {
      id: 'LQ-PRKDG-TIP-3', level: 'HOTS',
      q: 'Apabila sistem basis data warga mengalami kebocoran (data breach) yang mengekspos data biometrik dan riwayat kesehatan berdasarkan UU PDP No. 27 Tahun 2022, pengklasifikasian jenis data serta batas waktu wajib pemberitahuan tertulis dari Pengendali Data kepada subjek data dan lembaga pengawas PDP adalah...',
      options: [
        'A. Termasuk Data Pribadi Umum dan pemberitahuan cukup diumumkan maksimal 30 hari kerja setelah audit selesai',
        'B. Termasuk Data Pribadi Spesifik/Sensitif dengan batas waktu wajib notifikasi paling lambat 3 × 24 jam sejak diketahui kegagalan pelindungan',
        'C. Termasuk Data Terbuka Publik sehingga tidak diperlukan persetujuan eksplisit maupun kewajiban pelaporan insiden apa pun',
        'D. Termasuk Data Induk Referensi Statistik sehingga pelaporan kegagalan cukup disampaikan secara lisan pada rapat triwulanan',
        'E. Tidak melanggar ketentuan UU PDP selama salinan rekaman tersebut tidak dijual melalui situs niaga elektronik komersial'
      ],
      ans: 1,
      trick: 'UU PDP (UU 27/2022): Kesehatan & biometrik = Data Pribadi SPESIFIK; wajib notifikasi pelanggaran maks 3 × 24 jam!',
      explanation: 'Pasal 4 UU 27/2022 mengelompokkan data kesehatan, biometrik, genetika, catatan kejahatan, anak, dan keuangan sebagai data spesifik; Pasal 46 UU 27/2022 mewajibkan notifikasi insiden maksimal 3×24 jam.'
    }
  ]);
  setTipsQuiz('prakom-algoritma', [
    {
      id: 'LQ-PRKALG-TIP-1', level: 'HOTS',
      q: 'Sebuah modul rekursif memproses array berukuran n lalu di dalam setiap langkah iterasinya memanggil fungsi linear scanning array hingga menghasilkan kompleksitas waktu O(n log n), sementara modul lain memakai dua kalang bersarang penuh untuk membandingkan semua pasangan indeks sehingga berbiaya O(n²). Manakah algoritma pengurutan (sorting) dan pencarian yang masing-masing tepat berpadanan dengan kompleksitas efisiensi tersebut?',
      options: [
        'A. Merge Sort / Quick Sort rata-rata berbiaya O(n log n); Bubble Sort berbiaya O(n²) pada kasus rata-rata dan terburuk',
        'B. Linear Search berbiaya O(1) konstan untuk segala ukuran array, sedangkan Binary Search pasti berbiaya O(n²) terburuk',
        'C. Bubble Sort selalu berbiaya O(log n) paling cepat ketika ukuran data bertumbuh menjadi sepuluh juta baris',
        'D. Akses elemen indeks array ke-k berbiaya O(n log n), sedangkan sisip awal linked list berbiaya O(2ⁿ) eksponensial',
        'E. Hash map lookup rata-rata berbiaya O(n²) dan Merge Sort memakan waktu O(n³) pada data terbalik'
      ],
      ans: 0,
      trick: 'Urutan Big-O cepat->lambat: O(1) akses array < O(log n) binary search < O(n) linear < O(n log n) Merge/QuickSort < O(n²) Bubble Sort.',
      explanation: 'Merge Sort membagi dua dan menggabungkan secara konsisten di O(n log n), sedangkan kalang ganda pada Bubble Sort memiliki kompleksitas O(n²).'
    },
    {
      id: 'LQ-PRKALG-TIP-2', level: 'HOTS',
      q: 'Pada sebuah Binary Search Tree (BST) dengan akar 50, sub-pohon kiri [20, 30, 40] dan sub-pohon kanan [60, 70, 80], urutan penelusuran (traversal) manakah yang akan mencetak seluruh nilai tepat terurut menaik [20, 30, 40, 50, 60, 70, 80] sekaligus bagaimana pola pembacaannya?',
      options: [
        'A. Preorder (Root – Left – Right) agar nilai akar selalu tercetak paling akhir setelah seluruh daun kanan',
        'B. Inorder (Left – Root – Right) yang menelusuri anak kiri dulu, lalu simpul tengah, kemudian anak kanan pada BST',
        'C. Postorder (Left – Right – Root) yang mengutamakan penghapusan akar sebelum memeriksa seluruh simpul anak kiri',
        'D. Breadth-First Search (Level Order) secara acak pada lapisan daun terbawah sebelum menyentuh anak kiri akar',
        'E. Penelusuran Preorder terbalik (Right – Left – Root) karena selalu menghasilkan urutan menaik dari bilangan terkecil'
      ],
      ans: 1,
      trick: 'Inorder (Left-Root-Right) pada Binary Search Tree SELALU menghasilkan urutan menaik (ascending)! Preorder = Root dulu; Postorder = Root terakhir.',
      explanation: 'Sifat BST menempatkan nilai < root di kiri dan > root di kanan, sehingga traversal Inorder (Left → Root → Right) otomatis mengurutkan nilai dari kecil ke besar.'
    },
    {
      id: 'LQ-PRKALG-TIP-3', level: 'HOTS',
      q: 'Perhatikan cuplikan fungsi rekursif berikut: `function f(n) { if (n <= 1) return 1; return n * f(n - 2); }`. Apabila fungsi tersebut dipanggil dengan nilai masukan `f(6)` dan `f(5)`, hasil keluaran masing-masing secara berturut-turut yang benar ialah...',
      options: [
        'A. 720 untuk f(6) dan 120 untuk f(5)',
        'B. 48 untuk f(6) dan 15 untuk f(5)',
        'C. 12 untuk f(6) dan 9 untuk f(5)',
        'D. Stack overflow tak terhingga karena kasus dasar `n <= 1` tidak pernah tercapai oleh bilangan genap',
        'E. 36 untuk f(6) dan 25 untuk f(5)'
      ],
      ans: 1,
      trick: 'Lacak langkah mundur −2: f(6) = 6 × f(4) = 6 × 4 × f(2) = 6 × 4 × 2 × f(0) = 48 × 1 = 48; f(5) = 5 × 3 × f(1) = 15!',
      explanation: 'Tracing rekursi: f(6) → 6×f(4) → 6×4×f(2) → 6×4×2×f(0)=48; f(5) → 5×f(3) → 5×3×f(1)=15.'
    }
  ]);
  setTipsQuiz('prakom-rpl', [
    {
      id: 'LQ-PRKRPL-TIP-1', level: 'HOTS',
      q: 'Sebuah tim mengembangkan aplikasi perizinan dengan persyaratan yang masih dinamis berubah tiap dua pekan sehingga butuh rilis bertahap yang cepat diterima masukan oleh pemilik layanan. Membandingkan Scrum (Agile) dengan Waterfall serta peran pengelola antrean prioritas fitur, kombinasi yang paling tepat adalah...',
      options: [
        'A. Waterfall dengan seluruh spesifikasi dikunci kaku di awal tanpa demo sampai akhir bulan ke-12',
        'B. Agile Scrum dengan siklus Sprint teratur dan Product Owner sebagai pemilik daftar prioritas Product Backlog',
        'C. White-box Unit Testing sebagai satu-satunya uji sebelum peluncuran ke masyarakat tanpa melibatkan UAT',
        'D. Menggabungkan seluruh tim lintas bidang tanpa Scrum Master dan melewati retrospektif pada akhir setiap Sprint',
        'E. Menggunakan model Waterfall khusus apabila kebutuhan pengguna sering berubah setiap minggu di masa pengembangan'
      ],
      ans: 1,
      trick: 'Kebutuhan dinamis = Agile Scrum (Sprint pendek); prioritas nilai bisnis & Product Backlog dipegang Product Owner!',
      explanation: 'Scrum cocok untuk kebutuhan dinamis dengan iterasi Sprint; Product Owner memprioritaskan backlog demi memaksimalkan nilai produk.'
    },
    {
      id: 'LQ-PRKRPL-TIP-2', level: 'HOTS',
      q: 'Dalam fase pengujian perangkat lunak sebelum aplikasi diluncurkan: (1) Penguji memverifikasi alur fungsi tanpa mengetahui struktur kode sumber internal memakai Equivalence Partitioning & Boundary Value Analysis; (2) Tim mengecek ulang seluruh modul lama setelah perbaikan bug agar fitur sebelumnya tidak ikut rusak; dan (3) Pemilik layanan menguji langsung kesesuaian proses bisnis nyata. Ketiga jenis uji tersebut berturut-turut ialah...',
      options: [
        'A. White-box testing, Penetration testing, dan Static code analysis',
        'B. Black-box testing, Regression testing, dan User Acceptance Testing (UAT)',
        'C. Unit testing berbasis struktur cabang, Load stress testing, dan Fuzzing database',
        'D. Integration testing top-down, Smoke testing tanpa kode produksi, dan White-box path coverage',
        'E. Exploratory testing semata tanpa skenario uji, Static linter, dan Alpha testing internal developer'
      ],
      ans: 1,
      trick: 'Tanpa lihat kode (Boundary Value/Equivalence) = Black-box; cek dampak perubahan pada modul lama = Regression; uji akhir pemilik bisnis = UAT!',
      explanation: 'Black-box testing fokus pada perilaku input-output (Boundary Value/Equivalence), Regression testing memastikan perubahan tidak merusak fitur eksisting, dan UAT memvalidasi kesiapan bisnis.'
    },
    {
      id: 'LQ-PRKRPL-TIP-3', level: 'HOTS',
      q: 'Laporan audit keamanan OWASP Top 10 aplikasi web menemukan dua celah kritis: (1) penyerang mengganti ID profil di URL `/api/berkas/104` ke `/api/berkas/105` hingga bisa mengunduh dokumen pegawai lain akibat tidak ada cek kepemilikan sesi di backend; dan (2) input komentar pengguna berisi tag `<script>` dieksekusi di peramban admin saat membuka dashboard. Pasangan kerentanan dan mitigasi tepat masing-masing celah adalah...',
      options: [
        'A. Denial of Service (mitigasi RAID 5) dan DNS Spoofing (mitigasi kabel serat optik terpisah)',
        'B. IDOR / Broken Object Level Authorization (mitigasi otorisasi kepemilikan di server per permintaan) dan Stored XSS (mitigasi sanitasi/output encoding + CSP)',
        'C. SQL Injection semata (mitigasi mengubah font HTML) dan Man-in-the-Middle (mitigasi menghapus file CSS)',
        'D. Weak Password Hashing (mitigasi memakai MD5 tanpa salt) dan CSRF pada berkas gambar statis publik',
        'E. Buffer Overflow di sisi browser pengguna serta penyamaran HTTPS menjadi port HTTP biasa di port 21'
      ],
      ans: 1,
      trick: 'Ubah ID URL lihat data orang lain tanpa hak = IDOR (Broken Access Control); `<script>` dieksekusi di browser = XSS (cegah pakai escaping/CSP)!',
      explanation: 'Akses langsung objek lain dengan menukar parameter ID tanpa verifikasi kepemilikan server merupakan IDOR/Broken Object Access Control, sedangkan eksekusi skrip tersimpan adalah Stored XSS.'
    }
  ]);
  setTipsQuiz('prakom-keamanan', [
    {
      id: 'LQ-PRKSEC-TIP-1', level: 'HOTS',
      q: 'Sebuah serangan DDoS membanjiri portal pendaftaran hingga layanan tidak dapat diakses masyarakat, sementara di insiden terpisah sebuah file pengumuman anggaran diubah nilainya diam-diam saat transit tanpa otorisasi admin. Kedua insiden tersebut masing-masing menyerang pilar segitiga keamanan informasi (CIA Triad)...',
      options: [
        'A. Confidentiality (kerahasiaan) pada serangan DDoS dan Authentication pada modifikasi isi file pengumuman',
        'B. Availability (ketersediaan layanan) pada serangan DDoS dan Integrity (keutuhan data) pada modifikasi tidak sah',
        'C. Integrity (keutuhan) pada pemutusan layanan server dan Confidentiality pada pemeriksaan checksum SHA-256',
        'D. Non-repudiation pada serangan DDoS dan Physical redundancy pada enkripsi data statis di disk',
        'E. Ketersediaan listrik data center saja tanpa kaitan sama sekali dengan pilar Confidentiality, Integrity, maupun Availability'
      ],
      ans: 1,
      trick: 'DDoS lumpuhkan akses layanan -> serang Availability; manipulasi isi data -> serang Integrity; kebocoran/pencurian baca data -> serang Confidentiality.',
      explanation: 'DDoS menyerang ketersediaan akses pengguna sah (Availability), sedangkan perubahan data tak sah menyerang keutuhan/akurasi data (Integrity) yang dimitigasi lewat hashing/digital signature.'
    },
    {
      id: 'LQ-PRKSEC-TIP-2', level: 'HOTS',
      q: 'Dalam merancang pertahanan perimeter jaringan, pimpinan meminta sistem keamanan yang berdiri sejajar di jalur lalu lintas (in-line) dan mampu memblokir/menjatuhkan paket eksploit secara real-time, berbeda dengan sistem pemantau pasif yang hanya mencatat log dan mengirim peringatan ke tim SOC. Sekaligus pimpinan mewajibkan login 2FA memakai password ditambah token OTP di ponsel. Komponen yang tepat adalah...',
      options: [
        'A. IPS (Intrusion Prevention System) yang bekerja in-line memblokir lalu lintas, berbeda dari IDS pasif; serta gabungan "Something you know" + "Something you have"',
        'B. IDS pasif untuk memutus langsung koneksi jaringan serta gabungan dua kata sandi teks yang sama persis sebagai MFA',
        'C. Firewall Layer 2 tanpa inspeksi payload serta faktor biometrik sidik jari dikategorikan sebagai "Something you know"',
        'D. Reverse proxy HTTPS murni untuk menggantikan seluruh mekanisme deteksi intrusi dan PIN sebagai "Something you are"',
        'E. IPS bekerja pasif mengirim email laporan harian sedangkan IDS memblokir otomatis setiap paket SYN masuk'
      ],
      ans: 0,
      trick: 'IDS = Detection (pasif, alert); IPS = Prevention (in-line, drop/block!). MFA: Know (password) + Have (token/OTP/kartu) + Are (biometrik).',
      explanation: 'IPS terpasang in-line guna mencegah dan memblokir paket berbahaya otomatis, sementara IDS sekadar mendeteksi dan melapor. Password ("know") + OTP token ("have") membentuk 2FA independen yang sah.'
    },
    {
      id: 'LQ-PRKSEC-TIP-3', level: 'HOTS',
      q: 'Ketika terjadi serangan ransomware pada satu workstation pegawai akuntansi, langkah penanganan insiden (Incident Response) PERTAMA yang paling kritis untuk menghentikan penyebaran lateral ke server basis data pusat sebelum fase pemulihan backup dilaksanakan ialah...',
      options: [
        'A. Membayar tebusan kripto langsung agar kunci dekripsi cepat diberikan sebelum melapor ke admin jaringan',
        'B. Mengisolasi/memutus segmen jaringan (containment) host terinfeksi dari jaringan internal tanpa tergesa memformat seluruh log forensik awal',
        'C. Menjalankan pemindaian antivirus daring menggunakan server basis data produksi yang masih terhubung ke workstation tersebut',
        'D. Mengirim salinan berkas terenkripsi melalui surel ke seluruh rekan unit kerja agar memeriksa apakah komputer mereka ikut lambat',
        'E. Mematikan seluruh sistem backup immutable dan langsung menimpa data server pusat dengan berkas workstation yang terkena ransomware'
      ],
      ans: 1,
      trick: 'Urutan NIST IR: Preparation -> Detection & Analysis -> Containment (Isolasi host segera!) -> Eradication -> Recovery -> Lessons Learned.',
      explanation: 'Prioritas utama saat terdeteksi infeksi aktif adalah Containment (isolasi dari jaringan/segmen) guna mencegah enkripsi merembet ke server maupun backup sekaligus menjaga jejak forensik.'
    }
  ]);

  /* ========================================================================
     6. PERBAIKAN MINOR LAIN YANG TERDETEKSI AUDIT (LAMPIRAN HAK/SEJARAH & LAINNYA)
     ======================================================================== */
  // Pastikan tips twk-bedah-hots-ebook dan twk-tren-terbaru-2026 selalu lolos pengecekan pasal meski dicek berdiri sendiri
  var tBedah = byTopic('twk-bedah-hots-ebook');
  if (tBedah && Array.isArray(tBedah.tips) && tBedah.tips.join(' ').indexOf('Pasal 27') < 0) {
    tBedah.tips.push('<b>Bela Negara Konstitusional:</b> <b>Pasal 27 ayat (3)</b> &amp; <b>Pasal 30</b> UUD NRI 1945 menegaskan bela negara sebagai hak sekaligus kewajiban seluruh warga dalam sistem Sishankamrata.');
  }

  /* ========================================================================
     7. PENANDA BASELINE v78 UNTUK ZONA STEP HOTS (TWK / TIU / TKP)
     ======================================================================== */
  ['SKD_TWK', 'SKD_TIU', 'SKD_TKP'].forEach(function (bk) {
    (DB[bk] || []).forEach(function (q, idx) {
      if (q && q.level === 'HOTS' && !q.hotsBatch) {
        q._hotsGen = 'v78';
        q._hotsOrder = (-(q._packSeq || 0) * 10000) + idx;
      }
    });
  });
})();
