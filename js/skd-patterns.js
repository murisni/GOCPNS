/* Pola belajar di bawah kompetensi resmi. Gerbang soal tetap CPNSKisi2026. */
const skdPatterns = (() => {
  const { skill, inScope, isNonKisiTopic } = window.CPNSKisi2026;
  const entries = new Map(), byQuestion = new Map(), byFamily = new Map();
  const topics = new Map(window.MATERI.map(t => [t.id, t]));

  function add(cat, parent, id, title, topicId, chapter = null) {
    const entry = { id, cat, skill: parent, title, topicId, chapter };
    entries.set(id, entry);
    return entry;
  }

  function identify(id, { families = [], questions = [] } = {}) {
    if (!entries.has(id)) throw new Error('Pola SKD belum terdaftar: ' + id);
    for (const [map, keys] of [[byFamily, families], [byQuestion, questions]]) {
      for (const key of keys) {
        if (map.has(key) && map.get(key) !== id) throw new Error('Pemetaan pola ganda: ' + key);
        map.set(key, id);
      }
    }
  }

  const tiuLabels = {
    'tiu-pola-silogisme-rantai': 'Silogisme rantai',
    'tiu-pola-deret-beda': 'Deret dengan selisih tetap',
    'tiu-pola-deret-selang': 'Deret selang-seling (ganjil–genap)',
    'tiu-pola-deret-kuadrat-koreksi': 'Deret kuadrat dan koreksi tetap'
  };
  for (const topic of topics.values()) {
    if (topic.theme !== 'Pola TIU' || isNonKisiTopic(topic)) continue;
    topic.patterns?.forEach(({ title, example }, chapter) => {
      const parent = skill(example, 'SKD_TIU');
      if (!parent || !inScope(example, 'SKD_TIU')) return;
      add('TIU', parent, example.fam, tiuLabels[example.fam] || title, topic.id, chapter);
      identify(example.fam, { families: [example.fam] });
    });
  }

  function chapterIndex(topicId, heading) {
    const index = topics.get(topicId)?.sections?.findIndex(s => s.title.startsWith(heading));
    return index >= 0 ? index : null;
  }

  function row(cat, parent, shortId, title, topicId, heading, families = [], questions = []) {
    const id = cat.toLowerCase() + '-' + shortId;
    add(cat, parent, id, title, topicId, heading ? chapterIndex(topicId, heading) : null);
    identify(id, { families, questions });
  }

  // Pemetaan tepat menurut ID. Soal lama yang topiknya terlalu umum tetap memakai nilai topik.
  function tiuQuestions(id, suffixes) {
    identify('tiu-pola-' + id, {
      questions: suffixes.split(' ').map(s => s.startsWith('tiu-') ? s : 'SKD-TIU-' + s)
    });
  }

  function tiuRange(prefix, first, last) {
    return Array.from({ length: last - first + 1 }, (_, i) => 'SKD-TIU-' + prefix + (first + i));
  }
  tiuQuestions('silogisme-ponens', 'EB-131 EB-239 EB-241 EB-260 EB-263 EB-401');
  tiuQuestions('silogisme-tollens', 'X8003 X8009 X6007 EB-117 EB-128 EB-234 EB-254 EB-258 EB-262 EB-268 EB-398 EB-399 EB-408');
  tiuQuestions('silogisme-rantai', '0006 X3878 EB-144');
  tiuQuestions('silogisme-sebagian', 'X8006 X8010 EB-76 EB-112 EB-129 EB-141 EB-240 EB-255 EB-264 EB-266 EB-302 EB-400 EB-405 EB-437 EB-469 EB-575 EB-577 EB-579 EB-580 EB-582 EB-584 EB-586 EB-587');
  tiuQuestions('silogisme-sebagian-negatif', 'X8001 X8012 EB-78 EB-127 EB-139 EB-272 EB-303 EB-424 EB-574 EB-578 EB-581 EB-585');
  tiuQuestions('silogisme-terpisah', 'EB-77 EB-238');
  tiuQuestions('silogisme-invers', 'EB-79 EB-269');
  tiuQuestions('silogisme-konvers', 'X8008 EB-252 EB-402 EB-425');
  tiuQuestions('silogisme-atau', 'X8005 X6008');
  tiuQuestions('silogisme-negasi-semua', 'X6009 EB-113 EB-134 EB-236 EB-451 EB-460 EB-472 EB-576 EB-583');
  tiuQuestions('silogisme-ekuivalensi', 'X3882 X8007');
  identify('tiu-pola-logika-lanjutan-gagal-implikasi', { questions: ['SKD-TIU-X3884','SKD-TIU-X8004','SKD-TIU-X6612'] });

  tiuQuestions('deret-beda', 'X8071 EB-70 EB-107');
  tiuQuestions('deret-selisih-bertingkat', 'X0434 V8006 V8007 NEW-D01 X0438 K26-DRT03');
  tiuQuestions('deret-rasio-negatif', 'V8010 NEW-D02');
  tiuQuestions('deret-selang', 'X0437 X8061 tiu-hots-deret-berselang-10 V8002 V8013 NEW-D07 X9705 EB-105');
  tiuQuestions('deret-siklus', '0019 V8020 V8021 NEW-D06 EB-71 EB-72 EB-73 EB-74 EB-106');
  tiuQuestions('deret-dua-pendahulu', 'X8062 V8014 V8016 NEW-D04');
  tiuQuestions('deret-kuadrat-koreksi', 'X0439 X0440 V8001 V8005 EB-108');
  row('TIU', 'deret', 'deret-tiga-larik', 'Tiga larik (lompat dua posisi)', 'tiu-6pola-deret-angka-v80', 'Pola 3',
    [], ['SKD-TIU-X8063','SKD-TIU-V8012','SKD-TIU-NEW-D03','SKD-TIU-EB-103','SKD-TIU-EB-104','SKD-TIU-EB-209','SKD-TIU-EB-217','SKD-TIU-EB-233']);
  row('TIU', 'deret', 'deret-larik-pangkat', 'Larik bergantian dengan pola pangkat', 'tiu-6pola-deret-angka-v80', 'Pola 5', [], ['SKD-TIU-V8017','SKD-TIU-K26-DRT05']);
  row('TIU', 'deret', 'deret-kubik', 'Deret kubik (pangkat tiga)', 'tiu-6pola-deret-angka-v80', 'Pola 5', [], ['SKD-TIU-X0441','SKD-TIU-V8018','SKD-TIU-NEW-D05']);
  row('TIU', 'deret', 'deret-geometri', 'Geometri dengan rasio positif', 'tiu-6pola-deret-angka-v80', 'Pola 2', [], ['SKD-TIU-V8008','SKD-TIU-V8009']);
  row('TIU', 'deret', 'deret-kali-tambah', 'Mengalikan lalu menambah atau mengurangi konstanta', 'pola-tiu-deret', null,
    ['v80-deret-diagnosis'], ['SKD-TIU-V8003']);
  row('TIU', 'deret', 'deret-selisih-kuadrat', 'Selisih berupa bilangan kuadrat', 'pola-tiu-deret', 'Selisih yang bertambah', [], ['SKD-TIU-X8060']);
  row('TIU', 'deret', 'deret-selisih-prima', 'Selisih berupa bilangan prima', 'tiu-6pola-deret-angka-v80', 'Pola 5', [], ['SKD-TIU-V8019']);

  const nativeFamilies = [
    ['induktif-sampel', 'ind57-generalisasi'],
    ['induktif-pengganggu', 'ind57-kausalitas'],
    ['induktif-analogi', 'ind57-analogi-induktif'],
    ['analitis-tim', 'v38-pemilihan-tim'],
    ['analitis-tiga-data-jadwal-tugas', 'analitis-jadwal-piket', 'v38-penjadwalan'],
    ['berhitung-desimal-berulang', 'desimal-berulang'],
    ['berhitung-selisih-kuadrat', 'selisih-kuadrat-pola'],
    ['perbandingan-kali-silang', 'tiu-v25-pecahan-banding'],
    ['cerita-rata-tertimbang', 'rata-rata-gabungan'],
    ['cerita-rasio-usia', 'usia-dua-waktu'],
    ['cerita-lanjutan-isi-pipa-neto', 'pipa-isi-bocor']
  ];
  for (const [id, ...families] of nativeFamilies) identify('tiu-pola-' + id, { families });
  tiuQuestions('perbandingan-kali-silang', '0192 0201 X0431');

  const banding = 'tiu-perbandingan-kuantitatif-kasus-v25';
  row('TIU', 'perbandingan', 'banding-tiga-data', 'Mengurutkan tiga kuantitas dengan dasar yang sama', banding, 'Perbandingan tiga data', ['perbandingan-tiga-data']);
  row('TIU', 'perbandingan', 'banding-selisih-kuadrat', 'Memfaktorkan selisih kuadrat sebelum membandingkan', banding, 'Studi Kasus Lengkap', [],
    ['0024','0193','0196','0226','0229'].map(id => 'SKD-TIU-' + id));
  row('TIU', 'perbandingan', 'banding-persentase-sepadan', 'Menyamakan dasar persentase', banding, 'Kasus-Kasus Pengingat', [],
    ['0172','0191','0194','0227'].map(id => 'SKD-TIU-' + id));

  const figural = 'tiu-figural-kasus-v25';
  const figureRows = [
    ['serial', 'serial-jumlah-sisi-warna-arah', 'Jumlah sisi, warna, dan arah berubah serentak', 'Serial gambar', 'S1', 14],
    ['serial', 'serial-kuadran-dan-arsiran', 'Perpindahan kuadran dan arsiran', 'Serial gambar', 'S2', 12],
    ['serial', 'serial-dua-jarum', 'Rotasi dua jarum dengan arah atau sudut berbeda', 'Serial gambar', 'S4', 12],
    ['analogi-gambar', 'analogi-cermin-dan-warna', 'Pencerminan dan perubahan warna', 'Analogi gambar', 'A1', 13],
    ['analogi-gambar', 'analogi-sisi-jadi-titik', 'Mengubah jumlah sisi menjadi jumlah titik', 'Analogi gambar', 'A2', 13, ['SKD-TIU-X5822']],
    ['analogi-gambar', 'analogi-tukar-lapisan', 'Menukar lapisan luar dan dalam', 'Analogi gambar', 'A4', 11, ['SKD-TIU-0034','SKD-TIU-X5818']]
  ];
  for (const [parent, id, title, chapter, series, count, extra = []] of figureRows) {
    row('TIU', parent, id, title, figural, chapter, [], [...tiuRange('EB-FIG-' + series + '-', 1, count), ...extra]);
  }
  const figureVariants = [
    ['serial-putar-tetap', [...tiuRange('N', 1101, 1110), 'SKD-TIU-0032']],
    ['analogi-cermin-datar', [1136, 1138, 1140, 1142, 1144].map(n => 'SKD-TIU-N' + n)],
    ['analogi-lapis-dua', tiuRange('EB-FIG-A3-', 1, 13)],
    ['matriks-baris-kolom', [...tiuRange('EB-FIG-M1-', 1, 16), ...tiuRange('N', 1127, 1134), 'SKD-TIU-X8086','SKD-TIU-X8089','SKD-TIU-X8092']],
    ['matriks-xor', tiuRange('EB-FIG-M2-', 1, 17)],
    ['matriks-jumlah', tiuRange('EB-FIG-M3-', 1, 16)]
  ];
  for (const [id, questions] of figureVariants) identify('tiu-pola-' + id, { questions });
  row('TIU', 'serial', 'serial-sisi-bertambah', 'Jumlah sisi bertambah tetap', figural, 'Serial gambar', [], tiuRange('N', 1111, 1118));
  row('TIU', 'serial', 'serial-tepi-bingkai', 'Penanda bergeser di tepi bingkai', figural, 'Serial gambar', [], tiuRange('N', 1119, 1126));
  row('TIU', 'serial', 'serial-titik-dan-warna', 'Deret jumlah titik dan warna berselang', figural, 'Serial gambar', [], tiuRange('EB-FIG-S3-', 1, 13));
  row('TIU', 'analogi-gambar', 'analogi-cermin-tegak', 'Refleksi terhadap garis tegak', figural, 'Analogi gambar', [],
    [1135, 1137, 1139, 1141, 1143].map(n => 'SKD-TIU-N' + n));
  row('TIU', 'matriks', 'matriks-rotasi-atribut', 'Rotasi dalam baris dengan atribut tetap', figural, 'Matriks gambar', [],
    ['SKD-TIU-X8088','SKD-TIU-X8091','SKD-TIU-X8093','tiu-hots-figural-matriks-01']);

  const twk = [
    ['konsensus','pancasila-penerapan','Penerapan dan pembeda sila','twk-pancasila-lengkap','Tabel Pembeda Butir Sila',['twk-sila-butir-pengamalan'],['SKD-TWK-EB-189','SKD-TWK-EB-46']],
    ['konsensus','pancasila-nilai','Nilai dasar, instrumental, dan praksis','twk-pancasila-lengkap','Nilai Dasar, Nilai Instrumental',['twk-ideologi-terbuka-nilai'],['SKD-TWK-EB-193']],
    ['konsensus','uud-lembaga','Kewenangan lembaga negara','twk-uud-lengkap','Kewenangan Lembaga Negara',['twk-uud-lembaga-kewenangan'],['SKD-TWK-EB-307']],
    ['konsensus','uji-norma','Pengujian aturan oleh MA dan MK','twk-uud-lengkap','MA, MK, dan KY',['twk-uud-kehakiman-mk'],['SKD-TWK-0035','SKD-TWK-NEW-W01']],
    ['konsensus','uud-presiden','Pemilihan, pemberhentian, dan pengisian jabatan Presiden','twk-uud-lengkap','Pemilihan, Syarat, dan Pemberhentian Presiden',['twk-uud-presiden-pemilu']],
    ['konsensus','uud-ham','Hak asasi dan batas pelaksanaannya','twk-uud-lengkap','Hak Asasi Manusia dalam UUD',['twk-uud-ham'],['SKD-TWK-X3843','SKD-TWK-EB-96']],
    ['konsensus','uud-amendemen','Struktur dan perubahan UUD','twk-uud-lengkap','Detail Empat Amandemen',['twk-uud-amandemen-detail','twk-uud-sejarah-struktur','twk-uud-peta-amandemen']],
    ['konsensus','uud-kedaulatan','Kedaulatan rakyat dan negara hukum','twk-uud-lengkap','Pasal 1–3',['twk-uud-pasal1-3']],
    ['konsensus','uud-struktur','Struktur ketatanegaraan setelah amendemen','twk-uud-lengkap','Struktur Ketatanegaraan',['twk-uud-struktur-ketatanegaraan']],
    ['konsensus','uud-hak-sosial','Pendidikan, ekonomi, budaya, dan kesejahteraan dalam UUD','twk-uud-lengkap','Perekonomian, Pendidikan',['twk-uud-ekonomi-pendidikan'],['SKD-TWK-X8041']],
    ['konsensus','pancasila-kedudukan','Kedudukan Pancasila dalam kehidupan bernegara','twk-pancasila-lengkap','Pancasila: Dasar Negara',['twk-pancasila-kedudukan'],['SKD-TWK-EB-219']],
    ['konsensus','nkri-laut','Wilayah laut dan hak berdaulat','twk-nkri-lengkap','Zona Maritim Indonesia',['twk-nkri-zona-maritim']],
    ['konsensus','kesatuan-dan-otonomi','NKRI dan batas otonomi daerah','twk-nkri-lengkap','Persatuan dalam keputusan',['twk-penguatan-kesatuan-dan-otonomi']],
    ['konsensus','otonomi-urusan','Pembagian urusan pusat dan daerah','twk-uud-lengkap','DPR, DPD, Pemilu',['twk-otda-urusan-hierarki'],['SKD-TWK-0025']],
    ['konsensus','ketahanan-gatra','Asta Gatra dan ketahanan nasional','twk-nkri-lengkap','Wawasan Nusantara & Konsep Asta Gatra',['twk-nkri-asta-gatra','twk-nkri-wawasan-tannas']],
    ['konsensus','bhinneka-dalam-layanan','Standar layanan dan akses yang setara','twk-nkri-lengkap','Bhinneka Tunggal Ika dalam layanan',['twk-penguatan-bhinneka-dalam-layanan']],
    ['konsensus','persatuan-dalam-keputusan','Keputusan lintas kelompok','twk-nkri-lengkap','Persatuan dalam keputusan',['twk-penguatan-persatuan-dalam-keputusan']],
    ['nasionalisme','kepentingan-bersama','Kepentingan bersama dan persatuan lintas kelompok','twk-sejarah-tanggal','Uji kepentingan bersama',['twk-penguatan-kepentingan-bersama'],['SKD-TWK-EB-23']],
    ['nasionalisme','kritik-berbukti','Kritik berbasis bukti','twk-sejarah-tanggal','Sikap kritis',['twk-penguatan-kritik-berbukti']],
    ['nasionalisme','identitas-bersama','Identitas lokal dan partisipasi bersama','twk-sejarah-tanggal','Identitas daerah',['twk-penguatan-identitas-bersama']],
    ['nasionalisme','makna-sejarah','Makna peristiwa dan perjuangan','twk-sejarah-tokoh','Dari peristiwa sejarah',['twk-penguatan-makna-sejarah','twk-sejarah-proklamasi','twk-sejarah-perjanjian']],
    ['nasionalisme','budaya-dan-globalisasi','Menyikapi pengaruh budaya luar','twk-sejarah-tokoh','Nasionalisme: Konsep',[],['SKD-TWK-X3842']],
    ['integritas','keputusan-imparsial','Benturan kepentingan dan pengalihan penilaian','twk-integritas-lengkap','Benturan kepentingan sebelum',['twk-penguatan-keputusan-imparsial','twk-v38-nepotisme'],['SKD-TWK-K26-IN02','SKD-TWK-EB-29']],
    ['integritas','temuan-dan-bukti','Verifikasi bukti dan pelaporan temuan','twk-integritas-lengkap','Selisih, pola terverifikasi',['twk-penguatan-temuan-dan-bukti','twk-v38-pelaporan'],['SKD-TWK-X5617','SKD-TWK-K26-IN08']],
    ['integritas','pemberian-terkait-jabatan','Pemberian terkait jabatan dan gratifikasi','twk-integritas-lengkap','Tawaran, penerimaan',['twk-penguatan-pemberian-terkait-jabatan','twk-v38-gratifikasi']],
    ['integritas','jejak-koreksi','Kejujuran angka dan jejak koreksi','twk-integritas-lengkap','Selisih, pola terverifikasi',['twk-penguatan-jejak-koreksi']],
    ['bela-negara','bela-dasar-hukum','Dasar hukum dan unsur pertahanan negara','twk-bela-negara-lengkap','Komponen Pertahanan',['twk-belanegara-unsur-komponen','twk-v38-pasal27','twk-v38-sishankamrata','twk-v38-polri-tni','twk-v38-panglima-tertinggi']],
    ['bela-negara','bela-respons-ancaman','Jenis ancaman dan respons sesuai peran','twk-bela-negara-lengkap','Jenis Ancaman Nasional',['twk-belanegara-ancaman'],['SKD-TWK-TERAP-relawan','SKD-TWK-K26-BN15']],
    ['bela-negara','bela-gotong-royong','Gotong royong dan kesiapsiagaan warga','twk-bela-negara-lengkap','Pola Soal Studi Kasus',[],['SKD-TWK-K26-BN10']],
    ['bahasa','ide-pokok','Ide pokok dan ringkasan','twk-bahasa-lengkap','Ide pokok, rincian',['twk-penguatan-ide-pokok','twk-bahasa-ide-pokok']],
    ['bahasa','bukti-teks','Fakta, inferensi, dan batas simpulan','twk-bahasa-lengkap','Bukti, inferensi',['twk-penguatan-bukti-teks']],
    ['bahasa','pertanyaan-wacana','Menentukan pertanyaan yang dapat dijawab dari bacaan','twk-bahasa-lengkap','Ide pokok, rincian',[],['SKD-TWK-EB-148']],
    ['bahasa','banding-wacana','Membandingkan informasi dari dua teks','twk-bahasa-lengkap','Bandingkan sumber',['twk-penguatan-banding-wacana']],
    ['bahasa','bahasa-kedudukan','Kedudukan dan penggunaan Bahasa Indonesia dalam konteks resmi','twk-bahasa-lengkap','UU 24/2009',['twk-bahasa-kedudukan'],['SKD-TWK-EB-526']],
    ['bahasa','sunting-konteks','Ejaan dan penyuntingan dalam konteks','twk-bahasa-lengkap','Sunting ejaan',['twk-penguatan-sunting-konteks','twk-bahasa-kapital-gelar'],['SKD-TWK-X6017','SKD-TWK-0234']]
  ];
  for (const args of twk) row('TWK', ...args);

  // Keluarga dari bank kasus prioritas TKP, masing-masing berisi dilema yang berbeda.
  const tkp = [
    ['pelayanan','tkp-pelayanan-lengkap',[
      ['antrean','Antrean dan hak pemohon'],['keluhan','Keluhan individu atau perbaikan umum'],['akses','Pendampingan dan aksesibilitas'],
      ['batas','Tenggat dan gangguan layanan'],['status','Pelacakan status dan penerbitan ulang'],['syarat','Validasi syarat permohonan']
    ]],
    ['jejaring','tkp-jejaring-lengkap',[
      ['peran','Pembagian peran lintas unit'],['mitra','Koordinasi dengan mitra'],['versi','Penyelarasan versi data'],
      ['penghubung','Jalur komunikasi lintas pihak'],['kapasitas','Kapasitas dan dukungan bersama'],['sengketa','Penyelesaian sengketa antarunit']
    ]],
    ['sosial-budaya','tkp-sosbud-lengkap',[
      ['bahasa','Hambatan bahasa'],['waktu','Penyesuaian waktu kegiatan'],['forum','Kesempatan bicara di forum'],
      ['ejekan','Respons terhadap ejekan'],['nama','Ketepatan identitas dan sapaan'],['ruang','Akses terhadap ruang bersama']
    ]],
    ['adaptasi-tik','tkp-tik-lengkap',[
      ['akses-data','Hak akses data'],['rilis','Uji dan rilis sistem'],['salinan','Cadangan dan pemulihan data'],
      ['pesan','Penanganan pesan yang meragukan'],['ringkasan','Verifikasi ringkasan otomatis'],['ganda','Rekonsiliasi data ganda']
    ]],
    ['profesionalisme','tkp-profesional-lengkap',[
      ['benturan','Benturan tanggung jawab dan prioritas'],['temuan','Koreksi data laporan'],['titipan','Benturan kepentingan saat memeriksa'],
      ['serah','Serah terima pekerjaan'],['bahan','Alokasi stok dan sumber daya'],['terlambat','Tenggat dan eskalasi']
    ]],
    ['antiradikalisme','tkp-radikal-lengkap',[
      ['pesan-benci','Pesan kebencian'],['isu','Isu dan kabar yang belum terverifikasi'],['keselamatan','Risiko keselamatan'],
      ['label','Stigma dan pelabelan'],['materi','Penanganan materi bermuatan kebencian'],['paksaan','Paksaan dan intimidasi']
    ]]
  ];
  for (const [parent, topicId, rows] of tkp) for (const [id, title] of rows) {
    row('TKP', parent, id, title, topicId, null, ['prioritas-' + id]);
  }

  for (const [id, ...data] of window.SKDOldPatternAssignments) {
    const ids = data.pop();
    if (data.length) {
      const [cat, parent, title, topicId, heading] = data;
      add(cat, parent, id, title, topicId, heading ? chapterIndex(topicId, heading) : null);
    }
    const prefix = 'SKD-' + entries.get(id).cat + '-';
    identify(id, { questions: ids.trim().split(/\s+/).map(key => key.startsWith('~') ? prefix + key.slice(1) : key) });
  }

  const subs = {
    konsensus:'Empat Konsensus Kebangsaan', nasionalisme:'Nasionalisme', 'bela-negara':'Bela Negara',
    integritas:'Integritas', bahasa:'Bahasa Indonesia',
    silogisme:'Verbal - Silogisme', induktif:'Verbal - Penalaran Induktif', analitis:'Verbal - Penalaran Analitis',
    berhitung:'Numerik - Berhitung', deret:'Numerik - Deret Angka', perbandingan:'Numerik - Perbandingan Kuantitatif', cerita:'Numerik - Soal Cerita',
    serial:'Figural - Serial', 'analogi-gambar':'Figural - Analogi Gambar', matriks:'Figural - Penalaran Matriks',
    pelayanan:'Pelayanan Publik', jejaring:'Jejaring Kerja', 'sosial-budaya':'Sosial Budaya',
    'adaptasi-tik':'Adaptasi TIK', profesionalisme:'Profesionalisme', antiradikalisme:'Anti Radikalisme'
  };

  for (const topic of topics.values()) {
    if (topic.theme !== 'AKURAT!') continue;
    const items = [...topic.questions, ...topic.patterns.flatMap(step => [step.example, ...step.quiz])];
    for (const q of items) {
      if (!q.patternId) continue; // Orientasi aturan SKD tidak menguji kompetensi subtes.
      const pattern = entries.get(q.patternId);
      if (!pattern || pattern.cat !== q.category) throw Error('Pola AKURAT! tidak terdaftar: ' + q.patternId);
      q.sub = subs[pattern.skill];
    }
  }

  function of(question, cat = question?.category, parent = null) {
    if (!question || question.nonKisi || !inScope(question, 'SKD_' + cat)) return null;
    parent ||= skill(question, 'SKD_' + cat);
    const id = question.patternId || byQuestion.get(question.id) || byFamily.get(question.fam);
    const entry = entries.get(id);
    return entry && entry.cat === cat && entry.skill === parent ? entry : null;
  }

  return { of, subs, get: id => entries.get(id), entries: [...entries.values()] };
})();
window.CPNSSkdPatterns = skdPatterns;
