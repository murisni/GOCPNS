/* ==========================================================================
   Bank Soal TIU Reguler: 8 Jurus Hitung Cepat (5 Dasar-Menengah + 5 Gabungan P vs Q)
   Bukan kategori HOTS. Menggunakan skema SKD_TIU standar & lolos filter kisi-kisi 2026.
   ========================================================================== */
window.registerCPNSQuestions({
  packId: 'skd_tiu_hitung_cepat',
  bucket: 'SKD_TIU',
  questions: [
    /* ===================== I. 5 SOAL DASAR–MENENGAH ===================== */
    {
      id: 'SKD-TIU-HC01',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Berhitung',
      fam: 'tiu-hitung-cepat-akar',
      q: 'Hitung nilai dari (√(14 + 2√45) − √5) + √(20 − √(20 − √(20 − …))).',
      options: ['A. 5', 'B. 6', 'C. 7', 'D. 8', 'E. 9'],
      ans: 2,
      scores: [0, 0, 5, 0, 0],
      trick: 'Pakai Akar dalam Akar (9 + 5 = 14, 9 × 5 = 45) dan Akar Tak Terhingga (4 × 5 = 20, tanda − ambil kecil).',
      explanation: 'Langkah 1: √(14 + 2√45) → cari 2 angka yang ditambah = 14 dan dikali = 45, yaitu 9 dan 5. Jadi √(14 + 2√45) = √9 + √5 = 3 + √5. Dikurangi √5 tersisa 3.\nLangkah 2: √(20 − √(20 − √(20 − …))) → cari 2 angka berurutan yang dikali = 20, yaitu 4 × 5. Karena tandanya −, ambil angka kecil yaitu 4.\nKesimpulan: 3 + 4 = 7.'
    },
    {
      id: 'SKD-TIU-HC02',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Berhitung',
      fam: 'tiu-hitung-cepat-pangkat',
      q: 'Tentukan hasil dari (3⁵⁰ + 3⁵⁰ + 3⁵⁰) ÷ 3⁴⁸ + (2⁶⁰ + 2⁶⁰) ÷ 2⁵⁸.',
      options: ['A. 17', 'B. 29', 'C. 31', 'D. 35', 'E. 39'],
      ans: 3,
      scores: [0, 0, 0, 5, 0],
      trick: 'Hitung berapa buah suku kembarnya lalu ubah jadi perkalian; saat dibagi, pangkat cukup dikurangi.',
      explanation: 'Langkah 1: Ada 3 buah 3⁵⁰, jadi (3¹ × 3⁵⁰) ÷ 3⁴⁸ = 3⁵¹ ÷ 3⁴⁸ = 3³ = 27.\nLangkah 2: Ada 2 buah 2⁶⁰, jadi (2¹ × 2⁶⁰) ÷ 2⁵⁸ = 2⁶¹ ÷ 2⁵⁸ = 2³ = 8.\nKesimpulan: 27 + 8 = 35.'
    },
    {
      id: 'SKD-TIU-HC03',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Berhitung',
      fam: 'tiu-hitung-cepat-selisih-kuadrat',
      q: 'Berapakah hasil dari (120² − 119²) − (2027² − 2026 × 2028)?',
      options: ['A. 237', 'B. 238', 'C. 239', 'D. 240', 'E. 241'],
      ans: 1,
      scores: [0, 5, 0, 0, 0],
      trick: 'Pecah a² − b² jadi (a + b)(a − b), dan ingat n² − (n − 1)(n + 1) selalu = 1.',
      explanation: 'Langkah 1: 120² − 119² = (120 + 119)(120 − 119) = 239 × 1 = 239.\nLangkah 2: 2027² − (2026 × 2028) berpola n² − (n − 1)(n + 1) dengan n = 2027, hasilnya selalu 1.\nKesimpulan: 239 − 1 = 238.'
    },
    {
      id: 'SKD-TIU-HC04',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Berhitung',
      fam: 'tiu-hitung-cepat-deret-pecahan',
      q: 'Jika X = (1 − 2) + (3 − 4) + … + (99 − 100) dan Y = 100 × (1 − 1/2) × (1 − 1/3) × … × (1 − 1/50), maka nilai X + Y adalah…',
      options: ['A. −52', 'B. −50', 'C. −48', 'D. −46', 'E. 48'],
      ans: 2,
      scores: [0, 0, 5, 0, 0],
      trick: 'Hitung X = (jumlah pasang × hasil 1 pasang), dan coret menyilang pecahan pada Y sehingga tersisa 1/50.',
      explanation: 'Langkah 1: Pada X, tiap pasangan bernilai 1 − 2 = −1 dan ada 100 ÷ 2 = 50 pasang. Jadi X = 50 × (−1) = −50.\nLangkah 2: Pada Y, perkalian menjadi 1/2 × 2/3 × … × 49/50. Angka tengah saling mencoret sehingga tersisa 1/50. Jadi Y = 100 × 1/50 = 2.\nKesimpulan: X + Y = −50 + 2 = −48.'
    },
    {
      id: 'SKD-TIU-HC05',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-rumah-akar',
      q: 'Diketahui P = 5√6 dan Q = 12. Manakah hubungan yang benar antara kuantitas P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. P = Q + 6', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 0,
      scores: [5, 0, 0, 0, 0],
      trick: 'Masukkan angka di luar akar ke dalam akar dengan cara dikuadratkan, lalu bandingkan langsung angkanya.',
      explanation: 'Nilai P: Masukkan 5 ke dalam akar dengan dikuadratkan → 5√6 = √(25 × 6) = √150.\nNilai Q: Ubah 12 ke bentuk akar → 12 = √(12²) = √144.\nKesimpulan: Karena √150 > √144, maka P > Q.'
    },

    /* ===================== II. 5 SOAL GABUNGAN (P vs Q) ===================== */
    {
      id: 'SKD-TIU-HC06',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-gabungan',
      q: 'Diketahui:\nP = √(20 + √(20 + √(20 + …))) × (√(8 + 2√15) − √5)\nQ = (2⁷ + 2⁷) ÷ 2⁵\nManakah hubungan yang benar antara P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. P = 2Q', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 0,
      scores: [5, 0, 0, 0, 0],
      trick: 'Sederhanakan P (Akar Tak Terhingga + Akar dalam Akar) dan Q (Pangkat Kembar), lalu masukkan angka luar ke dalam akar.',
      explanation: 'Nilai P: √(20 + √(20 + …)) berfaktor 4 × 5 dan bertanda +, sehingga hasilnya 5. Lalu √(8 + 2√15) = √5 + √3 (karena 5 + 3 = 8 dan 5 × 3 = 15). Dikurangi √5 tersisa √3. Jadi P = 5√3.\nNilai Q: Ada 2 buah 2⁷, sehingga Q = (2¹ × 2⁷) ÷ 2⁵ = 2⁸ ÷ 2⁵ = 2³ = 8.\nKesimpulan: Masukkan ke dalam akar → P = √(25 × 3) = √75 dan Q = √64. Karena √75 > √64, maka P > Q.'
    },
    {
      id: 'SKD-TIU-HC07',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-gabungan',
      q: 'Diketahui:\nP = 60 × (1 − 1/2) × (1 − 1/3) × … × (1 − 1/15) × (√(9 − 2√14) + √2)\nQ = (7² − 5²) ÷ 2 + (2025 × 2027 − 2026²)\nManakah hubungan yang tepat antara P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. 2P = Q', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 1,
      scores: [0, 5, 0, 0, 0],
      trick: 'Coret berantai pada P, pecah akar 9 − 2√14, hitung Selisih Kuadrat & Angka Kembar Selisih 1 pada Q, lalu bandingkan di dalam akar.',
      explanation: 'Nilai P: Perkalian pecahan berantai (1 − 1/2) × … × (1 − 1/15) = 1/15, sehingga 60 × 1/15 = 4. Untuk √(9 − 2√14), pasangan angkanya 7 dan 2 (7 + 2 = 9, 7 × 2 = 14) dengan angka besar di depan → √7 − √2. Ditambah √2 tersisa √7. Jadi P = 4√7.\nNilai Q: 7² − 5² = (7 + 5)(7 − 5) = 12 × 2 = 24, lalu dibagi 2 menjadi 12. Bagian 2025 × 2027 − 2026² posisinya dibalik dari n² − (n − 1)(n + 1), sehingga nilainya −1. Jadi Q = 12 + (−1) = 11.\nKesimpulan: Masukkan ke dalam akar → P = √(16 × 7) = √112 dan Q = √121. Karena √112 < √121, maka P < Q.'
    },
    {
      id: 'SKD-TIU-HC08',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-gabungan',
      q: 'Diketahui:\nP = [(1 − 2) + (3 − 4) + … + (39 − 40)] + (3⁴⁰ + 3⁴⁰ + 3⁴⁰) ÷ 3³⁸\nQ = √(12 + √(12 + √(12 + …))) × (√(10 + 2√21) − √7)\nManakah hubungan yang benar antara P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. P + Q = 0', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 0,
      scores: [5, 0, 0, 0, 0],
      trick: 'Bereskan P dengan Deret Pasangan + Pangkat Kembar, bereskan Q dengan Akar Tak Terhingga + Akar dalam Akar, lalu bandingkan dalam akar.',
      explanation: 'Nilai P: Deret (1 − 2) + … + (39 − 40) punya 40 ÷ 2 = 20 pasang × (−1) = −20. Bagian (3⁴⁰ + 3⁴⁰ + 3⁴⁰) ÷ 3³⁸ = (3¹ × 3⁴⁰) ÷ 3³⁸ = 3³ = 27. Jadi P = −20 + 27 = 7.\nNilai Q: √(12 + √(12 + …)) berfaktor 3 × 4 dan bertanda +, jadi hasilnya 4. Lalu √(10 + 2√21) = √7 + √3 (7 + 3 = 10, 7 × 3 = 21); dikurangi √7 tersisa √3. Jadi Q = 4√3.\nKesimpulan: Masukkan ke dalam akar → P = √49 dan Q = √(16 × 3) = √48. Karena √49 > √48, maka P > Q.'
    },
    {
      id: 'SKD-TIU-HC09',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-gabungan',
      q: 'Diketahui:\nP = [180 × (1 − 1/2) × (1 − 1/3) × … × (1 − 1/30)] × (√(13 + 2√22) − √11)\nQ = √[(19² − 17²) × (2028² − 2027 × 2029)]\nManakah hubungan yang benar antara P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. P = 3Q', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 2,
      scores: [0, 0, 5, 0, 0],
      trick: 'Sederhanakan P dan Q masing-masing, lalu masukkan angka luar ke dalam akar untuk melihat keduanya sama.',
      explanation: 'Nilai P: Perkalian pecahan berantai (1 − 1/2) × … × (1 − 1/30) = 1/30, sehingga 180 × 1/30 = 6. Lalu √(13 + 2√22) = √11 + √2 (11 + 2 = 13, 11 × 2 = 22); dikurangi √11 tersisa √2. Jadi P = 6√2.\nNilai Q: 19² − 17² = (19 + 17)(19 − 17) = 36 × 2 = 72. Bagian 2028² − (2027 × 2029) berpola n² − (n − 1)(n + 1) = 1. Jadi Q = √(72 × 1) = √72.\nKesimpulan: Masukkan angka 6 ke dalam akar → P = √(36 × 2) = √72, sama persis dengan Q = √72. Maka P = Q.'
    },
    {
      id: 'SKD-TIU-HC10',
      examType: 'SKD',
      category: 'TIU',
      sub: 'Numerik - Perbandingan Kuantitatif',
      fam: 'tiu-hitung-cepat-gabungan',
      q: 'Diketahui:\nP = √(30 − √(30 − √(30 − …))) × √[(2⁶ + 2⁶) ÷ 2³ + (1 − 2) + (3 − 4) + … + (19 − 20)]\nQ = (15² − 13²) ÷ 4 + (2024 × 2026 − 2025²)\nManakah hubungan yang benar antara P dan Q?',
      options: ['A. P > Q', 'B. P < Q', 'C. P = Q', 'D. P = Q + 1', 'E. Hubungan P dan Q tidak dapat ditentukan'],
      ans: 1,
      scores: [0, 5, 0, 0, 0],
      trick: 'Gunakan Akar Tak Terhingga, Pangkat Kembar, dan Deret Pasangan untuk P; Selisih Kuadrat dan Angka Kembar untuk Q; lalu bandingkan dalam akar.',
      explanation: 'Nilai P: √(30 − √(30 − …)) berfaktor 5 × 6 dan bertanda −, jadi hasilnya 5. Di dalam akar kedua: (2⁶ + 2⁶) ÷ 2³ = (2¹ × 2⁶) ÷ 2³ = 2⁴ = 16, sedangkan (1 − 2) + … + (19 − 20) punya 10 pasang × (−1) = −10. Hasilnya √(16 − 10) = √6. Jadi P = 5√6.\nNilai Q: 15² − 13² = (15 + 13)(15 − 13) = 28 × 2 = 56, dibagi 4 menjadi 14. Bagian 2024 × 2026 − 2025² dibalik dari n² − (n − 1)(n + 1), jadi nilainya −1. Maka Q = 14 + (−1) = 13.\nKesimpulan: Masukkan ke dalam akar → P = √(25 × 6) = √150 dan Q = √169. Karena √150 < √169, maka P < Q.'
    }
  ]
});
