/* Kurasi bank bawaan, dijalankan setelah seluruh paket dan langkah materi dimuat. */
(function () {
  const retiredExamples = new Map([
    // Satu deret persis sama sudah dipakai pada V8002.
    ['SKD-TIU-V8011', 'templat'],
    // Teleskop adalah alat astronom, sedangkan perangko adalah objek koleksi.
    // Ada lebih dari satu relasi profesi–alat di pilihan lain.
    ['SKD-TIU-X5602', 'ambigu'],
    // Pasangan soal berasal dari baris peristiwa yang sama. Pertahankan versi yang menanyakan makna.
    ...['0188', '0194', '0198', '0204', '0210', '0216', '0220', '0226']
      .map(id => ['SKD-TWK-' + id, 'templat']),
    ['SKD-TWK-0221', 'fakta'], // Melabeli pengumuman kabinet PDRI sebagai 19 Desember di Bukittinggi.
    ['SKD-TWK-0209', 'templat'],
    ['SKD-TWK-N0030', 'templat']
  ]);

  // Soal yang sudah dicek dan menguji penerapan pola di topik ini.
  const reviewedPractice = new Map([
    ['twk-sejarah-tanggal', ['SKD-TWK-X9801', 'SKD-TWK-0211']],
    ['twk-sejarah-tokoh', ['SKD-TWK-0002', 'SKD-TWK-0189']],
    ['twk-kisi-terbaru-v36', ['SKD-TWK-0003', 'SKD-TWK-X0311', 'SKD-TWK-0001', 'SKD-TWK-0005', 'SKD-TWK-0061', 'SKD-TWK-0083', 'SKD-TWK-X3821', 'SKD-TWK-X3823', 'SKD-TWK-X3824', 'SKD-TWK-X3839', 'SKD-TWK-X3842', 'SKD-TWK-X7401', 'SKD-TWK-X7408', 'SKD-TWK-X7414']],
    ['twk-kasus-hots-v38', ['SKD-TWK-X3805', 'SKD-TWK-X3838']],
    ['twk-pancasila-lengkap', ['SKD-TWK-0019', 'SKD-TWK-0020', 'SKD-TWK-0021', 'SKD-TWK-0062', 'SKD-TWK-0079', 'SKD-TWK-0084', 'SKD-TWK-0212', 'SKD-TWK-0222', 'SKD-TWK-0249', 'SKD-TWK-X3801', 'SKD-TWK-X3802', 'SKD-TWK-X3803', 'SKD-TWK-X7403', 'SKD-TWK-X7404', 'SKD-TWK-X7410']],
    ['twk-uud-lengkap', ['SKD-TWK-X3806', 'SKD-TWK-X3807', 'SKD-TWK-X3808', 'SKD-TWK-X3837', 'SKD-TWK-X3840', 'SKD-TWK-X3843', 'SKD-TWK-X3844']],
    ['twk-nkri-lengkap', ['SKD-TWK-0024', 'SKD-TWK-0025', 'SKD-TWK-0080', 'SKD-TWK-0235', 'SKD-TWK-X3810', 'SKD-TWK-X3812']],
    ['twk-otda-hierarki', ['SKD-TWK-0041', 'SKD-TWK-0105', 'SKD-TWK-0238', 'SKD-TWK-X3825', 'SKD-TWK-X3827', 'SKD-TWK-X3845']],
    ['twk-bela-negara-lengkap', ['SKD-TWK-0014', 'SKD-TWK-0015', 'SKD-TWK-0017', 'SKD-TWK-0018', 'SKD-TWK-0071', 'SKD-TWK-X3813', 'SKD-TWK-X3814', 'SKD-TWK-X3815', 'SKD-TWK-X3816', 'SKD-TWK-X7402', 'SKD-TWK-X7409', 'SKD-TWK-X7415']],
    ['twk-integritas-lengkap', ['SKD-TWK-0010', 'SKD-TWK-0007', 'SKD-TWK-0008', 'SKD-TWK-0011', 'SKD-TWK-0012', 'SKD-TWK-0187', 'SKD-TWK-0214', 'SKD-TWK-0224', 'SKD-TWK-0227', 'SKD-TWK-X3817', 'SKD-TWK-X3818', 'SKD-TWK-X3819', 'SKD-TWK-X3841', 'SKD-TWK-X3847', 'SKD-TWK-X7400', 'SKD-TWK-X7405', 'SKD-TWK-X7412']],
    ['twk-bahasa-lengkap', ['SKD-TWK-0026', 'SKD-TWK-0027', 'SKD-TWK-0028', 'SKD-TWK-0030', 'SKD-TWK-0197', 'SKD-TWK-0231', 'SKD-TWK-0234', 'SKD-TWK-0237', 'SKD-TWK-0239', 'SKD-TWK-0246', 'SKD-TWK-X3836', 'SKD-TWK-X7406', 'SKD-TWK-X7411', 'SKD-TWK-X7413']],
    ['tiu-himpunan-peluang-kasus-v25', ['SKD-TIU-X0138', 'SKD-TIU-X0139']],
    ['tiu-silogisme-kasus-v25', ['SKD-TIU-0006']],
    ['tiu-deret-kasus-v25', ['SKD-TIU-0019']],
    ['tiu-tipe-baru-v36', ['SKD-TIU-X0605', 'SKD-TIU-X0644']],
    ['tiu-analitis-kecukupan-v38', ['SKD-TIU-X3904']],
    ['tiu-numerik-terapan-v38', ['SKD-TIU-X3805', 'SKD-TIU-X3842']],
    ['tiu-logika-bersyarat-v38', ['SKD-TIU-X8003', 'SKD-TIU-X8004']],
    ['tiu-pecahan-persen-kasus-v25', ['SKD-TIU-HC01', 'SKD-TIU-HC02', 'SKD-TIU-HC03', 'SKD-TIU-HC04']],
    ['tiu-perbandingan-kuantitatif-kasus-v25', ['SKD-TIU-HC05', 'SKD-TIU-HC06', 'SKD-TIU-HC07', 'SKD-TIU-HC08', 'SKD-TIU-HC09', 'SKD-TIU-HC10']]
  ].flatMap(([topic, ids]) => ids.map(id => [id, topic])));

  const topicCorrections = new Map([
    ['SKD-TWK-X7403', 'twk-pancasila-lengkap'],
    ['SKD-TWK-X7404', 'twk-pancasila-lengkap'],
    ['SKD-TWK-X7410', 'twk-pancasila-lengkap'],
    ['tiu-hots-analitis-bundar-12', 'tiu-logika-analitis']
  ]);
  const topicLabels = new Map([
    ['TWK:Sistem Pemerintahan & Otonomi Daerah', 'twk-otda-hierarki']
  ]);

  const studyNotes = {
    'twk-sejarah-tanggal': ['Pisahkan tanggal, peristiwa, dan akibat', '19 Desember 1948 menandai serangan Belanda ke Yogyakarta dan tanggal peringatan Hari Bela Negara. Pada 22 Desember, kabinet PDRI diumumkan di Halaban. Efek yang diuji pada kasus PDRI adalah kelangsungan pemerintahan RI.'],
    'twk-sejarah-tokoh': ['Tokoh → tindakan → hasil', 'Hatta memimpin delegasi RI dalam KMB, yang berujung pada penyerahan kedaulatan kepada RIS. Jika kasus menyebut pengakuan de facto atas Jawa, Madura, dan Sumatra, kembali ke Linggarjati dan peran Sutan Sjahrir.'],
    'twk-kisi-terbaru-v36': ['Baca prinsip dalam tindakan', 'Dalam kerja sama lintas negara, pilih usulan yang memperjuangkan kepentingan publik Indonesia sambil menghormati hak dan kepentingan pihak lain. Uji pilihan yang terdengar patriotik dengan melihat akibat konkretnya.'],
    'twk-kasus-hots-v38': ['Cari tindakan, pelaku, dan batas', 'Perppu diterbitkan Presiden dan diperiksa lewat persetujuan DPR pada persidangan berikutnya. Jika DPR menolak, Perppu harus dicabut. Untuk soal netralitas, uji apakah tindakan ASN menunjukkan keberpihakan secara terbuka.'],
    'tiu-himpunan-peluang-kasus-v25': ['Isi bagian terdalam lebih dulu', 'A∩B berisi 12, A∩C 10, B∩C 9, dan ketiganya 4. Setiap irisan dua menghitung 4 orang yang sama. Tepat dua kelompok berjumlah (12 − 4) + (10 − 4) + (9 − 4) = 19.'],
    'tiu-tipe-baru-v36': ['Uji aturan pada dua baris', 'Jika 3 dan 2 menghasilkan 9, sedangkan 4 dan 3 menghasilkan 16, coba bilangan kiri dikali satu lebih dari bilangan kanan. Saat angka kiri 6 dan hasil 30, faktor kedua 5, sehingga angka kanan 4.'],
    'tiu-numerik-terapan-v38': ['Ubah rata-rata menjadi total', 'Empat nilai rata-rata 70 berarti total 280. Agar lima nilai rata-rata 74, total harus 370. Nilai tambahan adalah selisihnya, 90. Prinsip serupa berlaku saat sebuah nilai diperbaiki atau dikeluarkan.'],
    'tiu-logika-bersyarat-v38': ['Cari kapan janji gagal', 'Janji “Jika loket buka, petugas hadir dan mesin siap” dilanggar saat loket buka tetapi salah satu dari dua syarat gagal. Gambar satu contoh yang melanggar sebelum menulis notasi logika.'],
    'tkp-bedah-hots-ebook': ['Uji apa yang belum dilakukan opsi kedua', 'Saat antrean digital gagal, menjelaskan gangguan dan mencatat keluhan sudah membantu. Jika antrean manual diizinkan, opsi yang juga memulihkan layanan dan menjaga urutan warga menangani lebih banyak kebutuhan.']
  };

  const withoutLetter = option => String(option).replace(/^\s*[A-E][.)]\s+/, '').trim();

  function bestOptionStandsOut(q) {
    const lengths = q.options.map(option => withoutLetter(option).length);
    const best = lengths[q.ans];
    const otherShortest = Math.min(...lengths.filter((_, i) => i !== q.ans));
    return best + 20 <= otherShortest && best <= otherShortest * 0.8;
  }

  function curate(bank, workshopOwners) {
    const archive = new Map();
    const { valid, pattern } = window.CPNSQuestions;
    for (const [bucket, list] of Object.entries(bank)) {
      const templates = new Map();
      for (const q of list) {
        if (q.pendingReview) {
          archive.set(q.id, q.pendingReview);
          continue;
        }
        // Contoh dan soal wajib merupakan bagian dari progres bab.
        if (workshopOwners.has(q.id) || q.hotsBatch === 'skd-latihan-2026') continue;
        if (!valid(q) || !String(q.explanation || '').trim()) {
          archive.set(q.id, 'struktur');
          continue;
        }
        if (retiredExamples.has(q.id)) {
          archive.set(q.id, retiredExamples.get(q.id));
          continue;
        }
        // Paket pengayaan memakai varian terpisah untuk setiap sesi.
        if (bucket === 'TIU_PENGAYAAN') continue;
        if (bucket === 'SKD_TKP' && bestOptionStandsOut(q)) {
          archive.set(q.id, 'panjang-opsi');
          continue;
        }
        // Variasi penguatan ditulis per pola dan dibatasi pada indeks yang diperiksa.
        if (q.coverage2026 === 'variant') continue;
        const plain = !q.img && !q.svg && q.options.every(o => !o.includes('<svg'));
        const template = plain && pattern(q);
        if (!template || !/\d/.test(q.q)) continue;
        const key = JSON.stringify([q.sub, q.fam || '', template]);
        if (!templates.has(key)) templates.set(key, []);
        templates.get(key).push(q);
      }

      for (const questions of templates.values()) {
        if (questions.length <= 2) continue;
        // Pertahankan contoh yang lebih menuntut dan satu variasi untuk menguji pola.
        const ranked = questions.slice().sort((a, b) => Number(b.level === 'HOTS') - Number(a.level === 'HOTS'));
        for (const q of ranked.slice(2)) archive.set(q.id, 'templat');
      }
    }
    return archive;
  }

  function topicFor(q) {
    return q.topicId || reviewedPractice.get(q.id) || topicCorrections.get(q.id) || topicLabels.get(q.category + ':' + q.sub);
  }

  // Perjelas tanggal tanpa mengganti kunci pada dua soal yang dipertahankan.
  for (const q of window.MASTER_DB.SKD_TWK || []) {
    if (q.id === 'SKD-TWK-0016') {
      q.trick = '19 Desember: Agresi Militer II dan Hari Bela Negara. 22 Desember: pengumuman kabinet PDRI.';
      q.explanation = 'Keppres 28/2006 menetapkan 19 Desember sebagai Hari Bela Negara. Serangan ke Yogyakarta bermula 19 Desember 1948 dan kabinet PDRI diumumkan di Halaban pada 22 Desember.';
    } else if (q.id === 'SKD-TWK-0100') {
      q.trick = 'Sjafruddin Prawiranegara menjaga kelangsungan pemerintahan melalui PDRI.';
      q.explanation = 'Sesudah serangan Belanda ke Yogyakarta pada 19 Desember 1948, Sjafruddin Prawiranegara memimpin pemerintahan darurat yang kabinetnya diumumkan di Halaban pada 22 Desember.';
    }
  }
  window.registerCPNSQuestions({
    packId: 'kurasi-sejarah-v98', bucket: 'SKD_TWK', questions: [{
      id: 'SKD-TWK-X9801', examType: 'SKD', category: 'TWK', sub: 'Sejarah Nasional & Kemerdekaan',
      q: 'Sebuah pameran memasang label "19 Desember 1948: kabinet PDRI diumumkan di Halaban". Kurator ingin membedakan waktu serangan Belanda, pengumuman kabinet, dan tanggal peringatan nasional. Bagaimana label itu sebaiknya direvisi?',
      options: [
        '19 Desember merujuk pengumuman kabinet dan 22 Desember merupakan Hari Bela Negara.',
        '19 Desember merujuk serangan ke Yogyakarta dan Hari Bela Negara. Kabinet diumumkan pada 22 Desember.',
        '19 Desember menandai penyerahan kedaulatan dan 22 Desember merujuk serangan ke Yogyakarta.',
        'Kedua tanggal menandai pengumuman kabinet di tempat yang sama pada tahap yang berbeda.',
        '22 Desember merujuk serangan Belanda dan penetapan Hari Bela Negara.'
      ],
      ans: 1, trick: 'Pisahkan peristiwa pemicu, pembentukan kabinet, dan tanggal peringatan.',
      explanation: 'Agresi Militer Belanda II dimulai 19 Desember 1948. Tanggal 19 Desember diperingati sebagai Hari Bela Negara. Kabinet PDRI diumumkan di Halaban pada 22 Desember 1948 untuk menjaga kelangsungan pemerintahan RI.'
    }]
  });
  window.CPNSBankCuration = { curate, topicFor, reviewedPractice, studyNotes };
})();
