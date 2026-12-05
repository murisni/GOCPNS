(function () {
  const topicId = 'tiu-perbandingan-kuantitatif-kasus-v25';
  const source = window.CPNSKisi2026.skdSource;
  const cases = [
    [
      'P menyelesaikan 48 berkas dalam 3 jam, Q menyelesaikan 68 berkas dalam 4 jam, dan R menyelesaikan 85 berkas dalam 5 jam. Jika laju tiap tim tetap, bagaimana urutan laju P, Q, dan R?',
      ['P < Q = R', 'P < Q < R', 'Q < P = R', 'R < Q < P', 'P = Q = R'], 0,
      'Bandingkan berkas yang selesai dalam satu jam. Jumlah berkas saja tidak cukup karena lama kerjanya berbeda.',
      'P menyelesaikan 16 berkas per jam. Q dan R masing-masing menyelesaikan 17 berkas per jam. Jadi P < Q = R.'
    ], [
      'Tiga toko memberi diskon atas harga awal Rp500.000. P memberi diskon 20% lalu 10%, Q memberi diskon tunggal 29%, dan R memberi potongan Rp140.000. Bagaimana urutan harga akhir dari murah ke mahal?',
      ['P < Q < R', 'Q < P = R', 'R < Q < P', 'P = Q < R', 'P < R < Q'], 1,
      'Gunakan harga awal yang sama. Pada diskon berturut-turut, potongan kedua dihitung dari sisa harga.',
      'P menyisakan 90% dari Rp400.000, yaitu Rp360.000. Q menyisakan 71%, yaitu Rp355.000. R menjadi Rp360.000. Jadi Q < P = R.'
    ], [
      'Dari 180 peserta P, 126 menuntaskan pelatihan. Dari 150 peserta Q, 108 menuntaskan pelatihan. Pada R, 84 dari 120 peserta menuntaskan pelatihan. Bagaimana perbandingan tingkat ketuntasan?',
      ['P > Q > R', 'R > P = Q', 'P = R < Q', 'P < Q < R', 'Q < P = R'], 2,
      'Tanyakan berapa yang tuntas jika tiap kelompok sama-sama berisi 100 peserta.',
      'P = 70%, Q = 72%, dan R = 70%. Banyak peserta saja tidak menunjukkan tingkat ketuntasan.'
    ], [
      'Tiga rute menempuh jarak yang sama. Pada P, kendaraan melaju 60 km/jam selama perjalanan dan berhenti 15 menit. Pada Q, kendaraan menempuh 45 km dengan laju 45 km/jam tanpa berhenti. Pada R, kendaraan menempuh 45 km dengan laju 50 km/jam tanpa berhenti. Mana yang paling cepat sampai?',
      ['P saja', 'Q saja', 'P dan Q seri', 'R saja', 'P dan R seri'], 3,
      'Ubah seluruh waktu ke menit. Hitung waktu berhenti pada P sejak keberangkatan.',
      'Jarak P juga 45 km. Waktu P = 45 + 15 = 60 menit. Q = 60 menit dan R = 54 menit. R tiba lebih dulu.'
    ], [
      'Selama satu bulan, P mengembalikan 15 dari 240 barang. Q mengembalikan 21 dari 300 barang. R mengembalikan 32 dari 500 barang. Urutkan persentase pengembalian dari kecil ke besar.',
      ['Q < R < P', 'R < P < Q', 'P < Q < R', 'Q < P < R', 'P < R < Q'], 4,
      'Samakan dasar perbandingan. Jika selisih tipis, gunakan satu ketelitian yang sama.',
      'P = 6,25%, Q = 7%, dan R = 6,4%. Urutannya P < R < Q.'
    ], [
      'P, Q, dan R menyelesaikan masing-masing 90, 108, dan 120 unit per hari. Setelah pemeriksaan, P kehilangan 10% hasil, Q kehilangan 25%, dan R kehilangan 30%. Bagaimana urutan hasil yang lolos?',
      ['P = Q < R', 'P < Q < R', 'R < Q = P', 'Q < P < R', 'P = Q = R'], 0,
      'Yang dibandingkan adalah hasil bersih. Ubah persentase yang hilang menjadi bagian yang lolos.',
      'P lolos 90% dari 90 = 81. Q lolos 75% dari 108 = 81. R lolos 70% dari 120 = 84.'
    ], [
      'Sebuah tim membandingkan biaya tiga paket selama 6 bulan. P mengenakan Rp30.000 per bulan dan uang muka Rp70.000. Q mengenakan Rp37.000 per bulan dan uang muka Rp25.000. R mengenakan Rp42.000 per bulan tanpa uang muka. Bagaimana urutan biaya?',
      ['P < Q < R', 'Q < P < R', 'R < Q < P', 'P = Q < R', 'Q < R < P'], 1,
      'Ubah semua paket menjadi biaya untuk enam bulan yang sama. Masukkan biaya yang hanya dibayar sekali.',
      'P = Rp250.000, Q = Rp247.000 dan R = Rp252.000. Q paling murah meskipun biaya bulanan P lebih rendah.'
    ], [
      'P adalah nilai setelah 80 naik 25%. Q adalah nilai setelah 125 turun 20%. R adalah rata-rata 96, 101, dan 106. Bagaimana hubungan P, Q, dan R?',
      ['P < Q = R', 'R < Q < P', 'P = Q < R', 'Q < P = R', 'P = Q = R'], 2,
      'Cari perkalian sederhana. Untuk R, cek apakah nilai di kiri dan kanan 101 berjarak sama.',
      'P menjadi 100 dan Q juga 100. Pada R, 96 dan 106 masing-masing berjarak 5 dari 101, sehingga rata-ratanya 101.'
    ]
  ];
  window.registerCPNSQuestions({
    packId: 'skd-perbandingan-tiga-data-2026',
    bucket: 'SKD_TIU',
    questions: cases.map(([q, options, ans, trick, explanation], i) => ({
      id: 'SKD-TIU-K26-P' + (i + 1), examType: 'SKD', category: 'TIU',
      level: 'HOTS', sub: 'Numerik - Perbandingan Kuantitatif', fam: 'perbandingan-tiga-data',
      topicId, q, options, ans, trick, explanation, source
    }))
  });
})();
