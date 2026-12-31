/* Perbaikan setelah impor buku. Pertahankan ID agar riwayat tetap dapat dibaca.
   Gunakan objek baru jika naskah berubah karena identitas soal disimpan per objek. */
(() => {
  const bank = window.MASTER_DB;
  const update = (cat, id, changes) => {
    const list = bank['SKD_' + cat], index = list.findIndex(q => q.id === 'SKD-' + cat + '-EB-' + id);
    if (index < 0) return;
    const q = { ...list[index], ...changes };
    if (changes.options || changes.q || changes.ans != null) q.revision = 147;
    if (changes.ans != null) q.scores = q.options.map((_, i) => i === q.ans ? 5 : 0);
    list[index] = q;
  };
  const tiu = (id, changes) => update('TIU', id, changes);
  const twk = (id, changes) => update('TWK', id, changes);
  for (const id of [109, 110]) update('TKP', id, { sub: 'Jejaring Kerja', materiId: 'tkp-jejaring-lengkap' });
  update('TKP', 111, { sub: 'Sosial Budaya', materiId: 'tkp-sosbud-lengkap' });
  const deduction = { sub: 'Verbal - Silogisme', fam: 'ebook-silogisme', topicId: 'tiu-silogisme-kasus-v25' };
  const story = { sub: 'Numerik - Soal Cerita', fam: 'ebook-cerita', topicId: 'tiu-soal-cerita-kasus-v25' };
  const analysis = { sub: 'Verbal - Penalaran Analitis', fam: 'ebook-analitis', topicId: 'tiu-logika-analitis' };
  [81, 84, 85, 137, 140].forEach(id => tiu(id, analysis));
  [87, 94, 97].forEach(id => tiu(id, story));
  [111, 399, 400, 401, 402, 412, 413, 425].forEach(id => tiu(id, deduction));
  tiu(79, {
    trick: 'Gambar dua lingkaran. Semua insinyur sipil ada di dalam kelompok yang pandai matematika. Orang di luar lingkaran kecil masih bisa berada di lingkaran besar.',
    explanation: 'Coba dua contoh yang memenuhi premis. Andi bisa seorang guru matematika yang mahir berhitung. Andi juga bisa seseorang yang kesulitan berhitung. Keduanya bisa terjadi meskipun Andi bukan insinyur sipil. Kemampuan dan gelarnya tidak bisa dipastikan.',
    reasons: [
      'Kedua premis tidak memuat jurusan hukum.',
      'Profesi Andi tidak menentukan ada atau tidaknya gelar sarjana.',
      'Andi mungkin pandai, tetapi tidak ada premis yang menjaminnya.',
      'Tidak satu pun pernyataan tentang gelar atau kemampuan Andi diwajibkan oleh premis.',
      'Ini membalik implikasi. Orang dari profesi lain juga dapat pandai matematika.'
    ]
  });
  tiu(83, {
    q: 'Jarak lurus R ke S dua kali jarak P ke Q. Jarak P ke R dan Q ke S masing-masing setengah jarak P ke Q. T terletak di antara P dan Q pada ruas PQ. Pasangan mana yang pasti paling jauh?',
    trick: 'Ambil PQ = 10 km. Gambarkan R, P, T, Q, S pada satu garis.',
    explanation: 'Jika PQ = 10 km, PR = QS = 5 km dan RS = 20 km. Susunan ini mungkin karena 5 + 10 + 5 = 20. Karena PT kurang dari 10 km, RT paling panjang PR + PT, yaitu kurang dari 15 km. Jadi RS mengalahkan semua pasangan lain.'
  });
  tiu(96, { ...story,
    q: 'Setelah 9 bulan saldo Susi di koperasi menjadi Rp3.815.000. Bunga tunggal 12% per tahun, tanpa biaya, setoran atau penarikan lain. Berapa rupiah tabungan awal Susi?',
    trick: 'Hitung persentase untuk periode yang diminta. Jika yang diketahui saldo akhir, bagi dengan faktor pengali.',
    explanation: 'Bunga 9 bulan = 12% × 9/12 = 9% dari modal. Saldo akhir setara 109% modal. Modal = 3.815.000 ÷ 1,09 = 3.500.000. Periksa kembali dengan menambahkan bunga Rp315.000.',
    reasons: ['Modal ini bertambah tepat Rp315.000.', 'Dikalikan 1,09 hasilnya Rp3.820.450, lebih besar dari saldo akhir.', 'Bunganya Rp325.350 sehingga saldo menjadi Rp3.940.350.', 'Setelah ditambah 9% saldo baru Rp3.270.000.', 'Bunga 9% menghasilkan Rp292.500. Saldo Rp3.542.500 masih kurang.']
  });
  tiu(140, {
    q: 'Lima mahasiswa A, B, C, D dan E duduk sebaris. A dan B sefakultas, D dan E sefakultas, sedangkan C dari fakultas ketiga. Jika mahasiswa sefakultas dilarang berdampingan, mana susunan yang mungkin?',
    trick: 'Coret susunan yang mengandung AB, BA, DE atau ED. Periksa dua arah setiap larangan.',
    explanation: 'Pada urutan D, C, A, E, B ada C dan A di antara D dan E. Ada E di antara A dan B. Kedua syarat terpenuhi.',
    reasons: ['D dan E berdampingan di kursi 2 dan 3.', 'Dua pasangan melanggar, yaitu AB dan DE.', 'A dan B menempati dua kursi terakhir secara berdampingan.', 'E dan D bersebelahan. Larangan juga berlaku dalam urutan terbalik.', 'Kedua pasangan terpisah.']
  });
  tiu('KD-4', {
    q: 'Jika P = x² − y² dan Q = 24 untuk bilangan asli x > y, apakah P > Q? Pernyataan (1): x + y = 12. Pernyataan (2): x − y = 4.',
    trick: 'Faktorkan selisih kuadrat. Uji masing-masing pernyataan secara terpisah dengan dua pasangan bilangan.',
    explanation: '(1) saja memberi (7,5) dengan P = 24 dan (8,4) dengan P = 48. (2) saja memberi (5,1) dengan P = 24 dan (6,2) dengan P = 32. Nilai 24 tidak lebih besar dari 24. Jika digabung, x = 8 dan y = 4 memenuhi keduanya, sehingga P = (x + y)(x − y) = 12 × 4 = 48 > 24. Keduanya diperlukan.'
  });
  tiu('KD-10', {
    q: 'Untuk x bilangan real, P = x² dan Q = 4. Apakah P > Q? Pernyataan (1): x > 2. Pernyataan (2): x ≥ 3.',
    trick: 'Cukupkan setiap informasi sendiri. Jawaban ya yang selalu sama sudah cukup meski nilai x belum diketahui.',
    explanation: 'Dari (1), x positif dan lebih besar dari 2 sehingga x² > 4. Abaikan (1) saat memeriksa (2). Karena x ≥ 3 maka x² ≥ 9 > 4. Masing-masing pernyataan sendiri cukup menjawab ya.'
  });
  tiu(389, {
    trick: 'Ubah persentase menjadi pecahan sederhana sebelum menghitung rupiah.',
    explanation: '25% = 25/100 = 1/4. Bagi Rp2.000.000 dengan empat sehingga diperoleh Rp500.000. Kalikan kembali dengan empat untuk memeriksa hasil.'
  });
  tiu(391, {
    trick: 'Cari pasangan yang menghasilkan 10 sebelum mengalikan bilangan lain.',
    explanation: 'Kelompokkan 2 × 5 = 10 dan 4 × 6 = 24. Berikutnya 24 × 7 = 168, lalu 168 × 10 = 1.680.'
  });
  tiu(392, {
    trick: 'Tuntaskan setiap tanda kurung sebelum pembagian di luarnya.',
    explanation: 'Kurung pertama memberi 200 × 50 = 10.000 dan kurung kedua memberi 30 ÷ 6 = 5. Hasilnya 10.000 ÷ 5 + 250 = 2.000 + 250 = 2.250.'
  });
  tiu(393, {
    trick: 'Mengalikan dengan 2,5 sama dengan mengalikan lima lalu membagi dua.',
    explanation: 'Kerjakan perkalian dahulu. Hitung 22,3 × 5 = 111,5. Bagi dua menjadi 55,75. Setelah dikurangi 3,5, hasilnya 52,25.'
  });
  tiu(394, {
    trick: 'Mulai dari 1% lalu kalikan sesuai persentase yang dicari.',
    explanation: 'Satu persen berarti membagi dengan 100. Jadi 1% dari 44,5 adalah 0,445. Untuk 2%, gandakan menjadi 0,89. Hasil yang melebihi 1 terlalu besar.'
  });
  tiu(399, {
    q: 'Semua saudara Totok datang dengan mobil. Hari datang dengan sepeda motor dan tidak menggunakan mobil. Apa kesimpulan yang pasti benar?',
    options: ['Semua pengendara mobil adalah saudara Totok.', 'Totok mengendarai sepeda motor.', 'Hari dan Totok datang bersama.', 'Hari bukan saudara Totok.', 'Semua yang bukan saudara Totok datang dengan sepeda motor.'],
    trick: 'Bila semua anggota kelompok punya sifat tertentu, orang yang tidak punya sifat itu pasti di luar kelompok.',
    explanation: 'Anggap Hari saudara Totok. Maka ia pasti datang dengan mobil. Ini bertentangan dengan premis kedua sehingga anggapan tadi gugur. Transportasi Totok sendiri tidak disebut.'
  });
  tiu(400, { explanation: 'Ambil satu rumah yang memiliki WC sesuai premis kedua. Karena setiap rumah punya kamar mandi, rumah ini memiliki keduanya. Informasi tentang sebagian rumah belum menjamin semua rumah memiliki WC.' });
  tiu(401, { explanation: 'Untuk setiap karyawan berlaku menerima gaji → senang. Hari ini syarat itu terpenuhi bagi semua karyawan. Kalimat “tidak ada yang tidak senang” sama artinya dengan semua senang.' });
  tiu(402, { explanation: 'Suka olahraga dan disiplin adalah sifat yang dipenuhi semua polisi dalam premis. Atlet pun bisa punya sifat yang sama. Adhim bisa polisi atau orang lain sehingga profesinya belum pasti.' });
  tiu(425, {
    options: ['Hari ini semua pegawai libur.', 'Hari ini pasti bukan Senin.', 'Hari ini bisa Senin atau hari lain.', 'Kolam hanya tutup pada hari Senin.', 'Hari ini pasti Senin.'],
    ans: 2, trick: 'Cari penyebab lain dari akibat yang sama. “Setiap Senin” berbeda dari “hanya pada Senin”.',
    explanation: 'Senin mengharuskan kolam tutup. Kolam juga bisa tutup pada Selasa karena perawatan. Kedua keadaan memenuhi premis sehingga dari kolam tutup saja kita belum tahu harinya.'
  });
  twk(87, {
    trick: 'Ganti kata berimbuhan dengan “terkena” atau “tanpa sengaja mengalami”.',
    explanation: 'Rumah kemasukan air berarti rumah terkena aliran air tanpa disengaja. Kerinduan dan kemandirian menyatakan keadaan atau sifat. Kebagusan adalah nama tempat, sedangkan kelurahan menyebut wilayah atau lembaga.'
  });
  twk(159, {
    q: 'Dalam UUD NRI Tahun 1945, pasal yang secara khusus mengatur kewenangan Komisi Yudisial dan Mahkamah Konstitusi secara berurutan adalah …',
    options: ['Pasal 24A dan 24B', 'Pasal 24C dan 24B', 'Pasal 24B dan 24A', 'Pasal 24B dan 24C', 'Pasal 24A dan 24C'],
    trick: 'Pasangkan lembaga dengan kewenangannya. Periksa urutan kedua lembaga dalam pertanyaan.',
    explanation: 'Pasal 24B ayat (1) memuat kewenangan Komisi Yudisial mengusulkan pengangkatan hakim agung. Pasal 24C ayat (1) memuat kewenangan Mahkamah Konstitusi, termasuk pengujian undang-undang terhadap UUD. Pasal 24A memuat kewenangan Mahkamah Agung.',
    source: 'https://jdih.dpr.go.id/index/uu1945'
  });
  twk(481, {
    q: 'Siapa yang menguraikan gagasan negara integralistik dalam sidang BPUPKI pada 31 Mei 1945?',
    trick: 'Pasangkan tokoh dengan gagasannya sebelum melihat opsi tanggal.',
    explanation: 'Dalam pidato 31 Mei 1945, Soepomo menguraikan gagasan negara integralistik yang memandang negara dan rakyat sebagai satu kesatuan. Bedakan dari pidato Soekarno tentang dasar negara pada 1 Juni 1945.'
  });
  twk(515, { trick: 'Temukan gagasan awal, pengulangan kata kunci, kata tunjuk, lalu simpulan.', explanation: 'Kalimat (3) memperkenalkan bahasa sebagai tiang pancang. Kalimat (1) mengulang kiasan itu dan menjelaskan risiko jika penyangganya lemah. “Ini” pada (2) mengacu pada risiko tadi. “Maka” pada (4) menutup argumen. Urutannya (3), (1), (2), (4).' });
  twk(516, { trick: 'Uji apakah kedua kata dapat diganti dengan “terkena” dalam konteks masing-masing.', explanation: 'Kehujanan berarti terkena hujan. Keracunan juga menunjukkan kejadian yang dialami tanpa disengaja. Kerakyatan menyatakan sifat, kebahagiaan dan kemiskinan menyatakan keadaan, sedangkan kedengaran berarti dapat didengar.' });
  twk(526, {
    q: 'Dalam situasi manakah penggunaan ragam bahasa Indonesia baku paling diperlukan?',
    options: ['Bertukar pesan pribadi dengan saudara.', 'Berbincang santai di kantin.', 'Bercanda di grup pertemanan.', 'Menyusun surat dinas untuk instansi lain.', 'Menyapa tetangga di depan rumah.'],
    ans: 3, trick: 'Lihat hubungan antarpenutur dan tujuan komunikasi.',
    explanation: 'Surat dinas mewakili instansi. Ejaan, pilihan kata, dan struktur kalimat perlu mengikuti kaidah baku agar maksudnya jelas lintas lembaga. Empat situasi lain bersifat akrab dan mengizinkan ragam santai.'
  });
  // Urutan dari skor 1 ke 5. Ikat alasan ke indeks asli sebelum opsi diacak.
  const oldCases = {
    'SKD-TKP-0029': [
      'Menyalin pekerjaan orang lain mengabaikan mutu dan tanggung jawab atas hasil.',
      'Menunda persiapan mempersingkat waktu yang diperlukan untuk mempelajari tugas.',
      'Keraguan bisa disampaikan, tetapi menghindari tugas belum memberi rencana penyelesaian.',
      'Tugas diterima. Belum ada upaya mempelajari kebutuhan pekerjaan atau mengatur waktu.',
      'Belajar dari sumber dan ahli lalu menyusun rencana mengendalikan mutu serta tenggat.'
    ],
    'SKD-TKP-0036': [
      'Menutup loket menghilangkan kesempatan warga untuk dilayani hari ini.',
      'Warga tidak mengetahui penyebab antrean dan tidak dapat merencanakan waktunya.',
      'Petugas keamanan bisa membantu komunikasi, tetapi tindak lanjut pelayanan belum diurus.',
      'Warga mendapat penjelasan. Pencatatan awal yang masih mungkin dilakukan belum dimulai.',
      'Komunikasi dan pencatatan awal menjaga urutan warga sekaligus mengurangi pekerjaan setelah jaringan pulih.'
    ],
    'SKD-TKP-0037': [
      'Menolak tugas menggagalkan kolaborasi sebelum hambatannya diuji.',
      'Teguran sebelum koordinasi berisiko merusak kepercayaan tanpa dasar.',
      'Draf internal mempercepat persiapan, tetapi data dan kebutuhan dinas lain belum terwakili.',
      'Surat resmi menjaga jejak permintaan. Menunggu jawaban saja belum menyelaraskan tujuan antardinas.',
      'Forum bersama menyepakati tujuan, pembagian informasi dan peran sehingga dinas terkait ikut memiliki program.'
    ],
    'SKD-TKP-0039': [
      'Penolakan kolektif menutup kesempatan menguji manfaat aplikasi.',
      'Menyerahkan input kepada admin memindahkan beban dan mempertahankan ketergantungan.',
      'Bimbingan resmi berguna, tetapi menunggu sebulan menunda kemampuan yang diperlukan sekarang.',
      'Menerapkan aplikasi pada pekerjaan sendiri memenuhi instruksi. Rekan yang kesulitan belum terbantu.',
      'Belajar dan menerapkan aplikasi membangun kemandirian. Membantu rekan mempercepat adaptasi satu unit.'
    ],
    'SKD-TKP-0054': [
      'Menganggap kendala biasa menunda respons dan membiarkan warga tanpa informasi.',
      'Pembatalan tanpa kabar merugikan warga yang sudah datang atau menunggu.',
      'Izin penjadwalan ulang menjaga prosedur. Layanan masih bisa dipertahankan jika kendala dapat diatasi.',
      'Upaya melayani tetap ada, tetapi warga belum mendapat kabar tentang perkiraan tiba.',
      'Kabar segera memberi kepastian kepada warga dan bantuan perbaikan membuka peluang layanan dilanjutkan dengan aman.'
    ]
  };
  const commonCases = [
    ['Menggabungkan edukasi santun', [
      'Menunggu persoalan hilang sendiri membiarkan dampaknya berlanjut.',
      'Imbauan terbatas pada rekan sekitar belum menjangkau sumber masalah.',
      'Laporan berjenjang membuka tindak lanjut, tetapi respons awal yang aman belum dilakukan.',
      'Dialog pribadi membantu mencari sebab. Upaya menangani dampak pada orang lain belum terlihat.',
      'Tindakan ini memadukan respons terhadap situasi yang disebutkan dengan koordinasi lanjutan.'
    ]],
    ['Adaptasi TIK ASN menekankan', [
      'Menunggu teguran membiarkan risiko berlanjut.',
      'Cara manual sementara tidak menyelesaikan hambatan pada sistem.',
      'Tim teknis mendapat laporan, tetapi tindakan dalam tanggung jawab sendiri belum dijelaskan.',
      'Panduan resmi membantu menghindari kesalahan. Masalah yang sedang terjadi masih perlu ditangani.',
      'Ada langkah spesifik untuk menangani masalah sekarang sambil memperhatikan prosedur teknologi.'
    ]],
    ['Kepekaan sosial budaya ASN', [
      'Kesamaan asal tidak menjamin pemahaman. Pengalihan juga melepas tanggung jawab layanan.',
      'Standar dijaga, tetapi kebutuhan orang yang dilayani belum digali.',
      'Koordinasi membantu menjaga prosedur. Pihak yang mengalami hambatan belum diajak bicara.',
      'Mendengar dan menyesuaikan komunikasi membangun kepercayaan. Masih diperlukan solusi operasional.',
      'Ada penyesuaian nyata terhadap kebutuhan yang disebutkan sambil menjaga tujuan layanan.'
    ]]
  ];
  const weakTwk = new Set([17,18,19,93,108,114,125,126]);
  const correctedTwk = new Set([481,515,516,526]);
  // Simpulan, data atau pembahasan pada salinan lama tidak memadai untuk penilaian.
  const unrelated = new Set([169,396,397,406,407,409,410,411,436,438,439,440,441,442,443,444,445,446,447,448,449,450,452,453,454,455,456,457,458,461,462,463,464,465,466,467,468,470,471,473,63,64,65,66,67,68,69,75,80,90,91,92,98,99,100,101,102,109,122,123,124,125]);
  for (const cat of ['TWK', 'TIU', 'TKP']) {
    for (const q of bank['SKD_' + cat]) {
      const imported = q.id.startsWith('SKD-' + cat + '-EB-');
      if (cat === 'TIU' && imported && (unrelated.has(Number(q.id.slice(11))) ||
          /^(?:padanan kata|lawan kata|sinonim|antonim)\b|>\s*</i.test(q.q))) q.pendingReview = 'di-luar-topik';
      const number = Number(q.id.slice(11));
      if (imported && cat === 'TWK' && (weakTwk.has(number) || number >= 409 && number <= 548 && !correctedTwk.has(number))) {
        q.pendingReview = 'pembahasan-perlu-telaah';
      }
      if (cat === 'TKP') {
        if (q.id === 'SKD-TKP-0054') {
          // Penjadwalan ulang melalui pimpinan lebih bertanggung jawab daripada membatalkan tanpa kabar.
          q.scores = q.scores.map(score => score === 2 ? 3 : score === 3 ? 2 : score);
          q.revision = 189;
        }
        const reasons = (Object.hasOwn(oldCases, q.id) && oldCases[q.id]) || commonCases.find(([start]) => q.explanation.startsWith(start))?.[1];
        if (reasons) {
          q.reasons = q.scores.map(score => reasons[score - 1]);
          if (oldCases[q.id]) q.explanation = reasons.slice().reverse().map((why,i) => 'Skor ' + (5 - i) + ' — ' + why).join('\n');
        }
      }
      if (imported && cat === 'TKP' && /^(?:Skor tertinggi \(5\): opsi '|Tindakan skor 5\s*—|[A-E](?:\.|$))/i.test(q.explanation.trim())) q.pendingReview = 'rubrik-perlu-telaah';
      if (!q.trick && cat === 'TIU') {
        const hint = window.studyHintFor(q, cat);
        q.trick = hint.rule || 'Coba pola pada dua langkah yang sudah diketahui sebelum menentukan jawaban.';
      }
      if (imported && cat !== 'TKP' && !q.pendingReview) {
        // Huruf pada cetakan lama tidak mengikuti urutan opsi bank. Kunci tampil dari indeks skor.
        q.explanation = q.explanation.trim()
          .replace(/^(?:jawaban\s*:\s*[A-E]\b\.?\s*|[A-E]\.\s+)/i, '')
          .replace(/\s+(?:\d{2,3}\s+)?jawaban\s*:?\s*[A-E]\b\.?\s*$/i, '')
          .replace(/\s+(?:\d{2,3}\s+)?jawaban\s*:\s*[A-E]\.\s+.*$/i, '')
          .replace(/(?:^|\s)[A-E]\.\s+(?=(?:benar|salah|tepat|kurang tepat)\b)/gi, ' ');
      }
    }
  }
})();
