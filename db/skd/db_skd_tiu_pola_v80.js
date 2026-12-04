/* ==========================================================================
   BANK SOAL TIU HOTS POLA INSTAGRAM v80 (40 SOAL HOTS)
   - 22 soal 6 Pola Deret Angka + Strategi Diagnosis Langkah demi Langkah
   - 18 soal 6 Pola Soal Cerita & 6 Rumus Kilat
   Seluruh 40 soal berlabel level: 'HOTS', hotsMode: true, hotsBatch: 'ig-pola-tiu-v80'
   sehingga otomatis menjadi Step baru (Step 5 = 40 soal / 40 menit) di HOTS! -> TIU,
   sekaligus mengisi Soal Tes Step Materi & Tryout SKD/TIU tanpa mengubah step HOTS lama.
   ========================================================================== */
window.registerCPNSQuestions({
  packId: 'pack_skd_tiu_pola_v80',
  bucket: 'SKD_TIU',
  hotsMode: true,
  hotsBatch: 'ig-pola-tiu-v80',
  questions: [
    /* ===================== I. DIAGNOSIS 10 DETIK DERET (4 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8001', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-diagnosis', level: 'HOTS',
      q: 'Saat menghadapi barisan 3, 6, 11, 18, 27, 38, X pada tes CAT, Anda menjalankan prosedur diagnosis cepat "Selisih -> Kali/Bagi -> Larik". Berdasarkan uji selisih tingkat pertama dan kedua, jenis pola dan nilai X yang tepat adalah...',
      options: [
        'A. Geometri rasio x2; X = 49',
        'B. Aritmatika bertingkat (tingkat kedua konstan +2); X = 51',
        'C. Larik ganda lompat satu (+8, +12); X = 45',
        'D. Fibonacci berulang; X = 65',
        'E. Campuran (+3, x2); X = 76'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Langkah 1 cek selisih dulu: +3, +5, +7, +9, +11 (beda tingkat 2 konstan +2) -> lanjut +13 -> 38 + 13 = 51.',
      explanation: 'Langkah 1 (Cek Selisih): 6-3=+3, 11-6=+5, 18-11=+7, 27-18=+9, 38-27=+11. Selisih tidak tetap tetapi selisih tingkat kedua selalu +2 (aritmatika bertingkat). Suku selisih berikutnya +13, sehingga X = 38 + 13 = 51.'
    },
    {
      id: 'SKD-TIU-V8002', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-diagnosis', level: 'HOTS',
      q: 'Cermati barisan yang tampak naik-turun: 5, 100, 10, 90, 15, 80, 20, X, Y. Mengikuti prinsip "Selisih, kali bagi, lalu larik", langkah tercepat memecahkan pola ini beserta pasangan (X, Y) yang benar ialah...',
      options: [
        'A. Selisih berdekatan tetap; (X, Y) = (30, 40)',
        'B. Pisahkan dua larik (suku ganjil +5, suku genap -10); (X, Y) = (70, 25)',
        'C. Geometri bergantian (x20, /10); (X, Y) = (200, 20)',
        'D. Pola kuadrat selang-seling; (X, Y) = (49, 36)',
        'E. Tiga larik lompat dua; (X, Y) = (60, 25)'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Angka besar-kecil bergantian (naik-turun) -> langsung pindah ke cek LARIK GANDA (lompat 1).',
      explanation: 'Saat angka berosilasi naik-turun tajam (5 ke 100 lalu ke 10), segera pisahkan larik ganjil (pos 1,3,5,7,9): 5, 10, 15, 20, Y (+5 -> Y = 25) dan larik genap (pos 2,4,6,8): 100, 90, 80, X (-10 -> X = 70). Maka (X, Y) = (70, 25).'
    },
    {
      id: 'SKD-TIU-V8003', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-diagnosis', level: 'HOTS',
      q: 'Perhatikan barisan yang melonjak makin curam: 2, 5, 11, 23, 47, X, Y. Setelah menguji selisih (+3, +6, +12, +24) dan membandingkannya dengan kelipatan suku sebelumnya, nilai dua suku lanjutan (X, Y) adalah...',
      options: [
        'A. (71, 95)',
        'B. (94, 188)',
        'C. (95, 191)',
        'D. (96, 193)',
        'E. (101, 205)'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Bisa lihat rasio selisih x2 (+48, +96) ATAU pola kombinasi x2 + 1: 47x2+1 = 95, 95x2+1 = 191.',
      explanation: 'Uji selisih: +3, +6, +12, +24 (selisihnya dikali 2 tiap langkah), yang ekuivalen dengan kombinasi operasi Un = 2*U(n-1) + 1. Maka X = 47 + 48 = 95 (atau 47x2 + 1) dan Y = 95 + 96 = 191 (atau 95x2 + 1).'
    },
    {
      id: 'SKD-TIU-V8004', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-diagnosis', level: 'HOTS',
      q: 'Sebuah soal HOTS memadukan uji selisih dengan deret Fibonacci pada barisan: 4, 6, 9, 14, 22, 35, X. Dengan menuliskan barisan selisih tingkat pertama terlebih dahulu, nilai X yang tepat adalah...',
      options: [
        'A. 51',
        'B. 53',
        'C. 54',
        'D. 56',
        'E. 59'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'Tulis selisih tingkat 1: 2, 3, 5, 8, 13 -> ternyata selisihnya membentuk deret Fibonacci! Berikutnya +21.',
      explanation: 'Langkah 1 hitung selisih berdekatan: 6-4=2, 9-6=3, 14-9=5, 22-14=8, 35-22=13. Perhatikan deret selisih 2, 3, 5, 8, 13 mengikuti aturan Fibonacci (2+3=5, 3+5=8, 5+8=13), sehingga selisih berikutnya 8+13 = 21. Maka X = 35 + 21 = 56.'
    },

    /* ===================== II. POLA 1: ARITMATIKA BERTINGKAT (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8005', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-bertingkat', level: 'HOTS',
      q: 'Diberikan barisan aritmatika bertingkat: 3, 6, 11, 18, 27, ..., .... Apabila dua suku lanjutan disebut P dan Q, nilai dari P + Q adalah...',
      options: [
        'A. 76',
        'B. 85',
        'C. 89',
        'D. 91',
        'E. 95'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Beda tk1: +3, +5, +7, +9 -> tk2 +2. Jadi P = 27+11 = 38, Q = 38+13 = 51 -> P+Q = 89.',
      explanation: 'Selisih tingkat 1 adalah +3, +5, +7, +9 (selisih tingkat 2 konstan +2). Dua beda berikutnya adalah +11 dan +13. Suku ke-6 (P) = 27 + 11 = 38; suku ke-7 (Q) = 38 + 13 = 51. Jadi P + Q = 38 + 51 = 89.'
    },
    {
      id: 'SKD-TIU-V8006', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-bertingkat', level: 'HOTS',
      q: 'Cermati barisan bertingkat tiga berikut: 2, 5, 11, 21, 36, 57, X. Angka yang tepat untuk menggantikan X adalah...',
      options: [
        'A. 79',
        'B. 82',
        'C. 85',
        'D. 87',
        'E. 91'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Buat 3 baris selisih: Tk1 (+3,+6,+10,+15,+21) -> Tk2 (+3,+4,+5,+6 -> +7) -> Tk1 berikut 21+7 = +28 -> X = 57+28.',
      explanation: 'Tingkat 1: 3, 6, 10, 15, 21. Tingkat 2: 3, 4, 5, 6 (naik +1 konstan pada tingkat 3). Maka selisih tingkat 2 berikutnya adalah 6+1 = 7; selisih tingkat 1 berikutnya 21+7 = 28; sehingga X = 57 + 28 = 85.'
    },
    {
      id: 'SKD-TIU-V8007', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-bertingkat', level: 'HOTS',
      q: 'Perhatikan barisan menurun bertingkat: 100, 96, 88, 76, 60, X, Y. Nilai X dan Y berturut-turut adalah...',
      options: [
        'A. 44 dan 24',
        'B. 42 dan 20',
        'C. 40 dan 16',
        'D. 40 dan 20',
        'E. 36 dan 12'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Penurunan membesar konstan: -4, -8, -12, -16 -> berikutnya -20 dan -24.',
      explanation: 'Selisih tingkat 1: 96-100=-4, 88-96=-8, 76-88=-12, 60-76=-16 (tingkat 2 selalu -4). Maka dua langkah berikutnya -20 dan -24: X = 60 - 20 = 40, dan Y = 40 - 24 = 16.'
    },

    /* ===================== III. POLA 2: GEOMETRI (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8008', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-geometri', level: 'HOTS',
      q: 'Pada barisan geometri 2, 6, 18, 54, X, Y, berapakah selisih nilai antara suku keenam (Y) dan suku kelima (X), yaitu Y - X?',
      options: [
        'A. 108',
        'B. 162',
        'C. 243',
        'D. 324',
        'E. 486'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'Rasio x3: X = 54x3 = 162, Y = 162x3 = 486. Jadi Y - X = 486 - 162 = 324.',
      explanation: 'Rasio tetap r = 6/2 = 3. Suku ke-5: X = 54 x 3 = 162; suku ke-6: Y = 162 x 3 = 486. Maka nilai Y - X = 486 - 162 = 324.'
    },
    {
      id: 'SKD-TIU-V8009', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-geometri', level: 'HOTS',
      q: 'Uji pembagian suku berdekatan untuk menemukan suku berikutnya pada deret geometri rasio pecahan: 64, 96, 144, 216, 324, X. Nilai X adalah...',
      options: [
        'A. 432',
        'B. 456',
        'C. 486',
        'D. 512',
        'E. 540'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Bagi suku ke-2 dgn ke-1: 96/64 = 3/2 (x1,5). Kalikan 324 x 3/2 = 162 x 3 = 486.',
      explanation: 'Cek rasio: 96/64 = 3/2, 144/96 = 3/2, 216/144 = 3/2, 324/216 = 3/2. Pola geometri konstan r = 3/2 (= 1,5). Maka X = 324 x (3/2) = 162 x 3 = 486.'
    },
    {
      id: 'SKD-TIU-V8010', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-geometri', level: 'HOTS',
      q: 'Perhatikan barisan geometri dengan rasio negatif: -3, 6, -12, 24, -48, 96, X, Y. Tanda positif-negatif berubah teratur setiap suku. Nilai X dan Y berturut-turut adalah...',
      options: [
        'A. -192 dan 384',
        'B. -144 dan 288',
        'C. 192 dan -384',
        'D. -192 dan -384',
        'E. -216 dan 432'
      ],
      ans: 0, scores: [5, 0, 0, 0, 0],
      trick: 'Rasio r = 6/(-3) = -2: kalikan -2 secara konsisten -> 96x(-2) = -192, lalu x(-2) = +384.',
      explanation: 'Rasio tetap r = -2: -3 x (-2) = 6, 6 x (-2) = -12, ..., 96 x (-2) = -192 (X), dan (-192) x (-2) = 384 (Y).'
    },

    /* ===================== IV. POLA 3: LARIK GANDA (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8011', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-larik-ganda', level: 'HOTS',
      q: 'Pada barisan larik ganda (lompat satu angka): 5, 100, 10, 90, 15, 80, 20, X, Y, berapakah hasil penjumlahan X + Y?',
      options: [
        'A. 90',
        'B. 95',
        'C. 100',
        'D. 105',
        'E. 115'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Larik genap (pos 2,4,6,8): 100, 90, 80 -> X = 70. Larik ganjil (pos 1,3,5,7,9): 5, 10, 15, 20 -> Y = 25.',
      explanation: 'Pisahkan posisi ganjil dan genap. Posisi genap (2,4,6,8): 100, 90, 80, X (-10 tiap langkah -> X = 70). Posisi ganjil (1,3,5,7,9): 5, 10, 15, 20, Y (+5 tiap langkah -> Y = 25). Jadi X + Y = 70 + 25 = 95.'
    },
    {
      id: 'SKD-TIU-V8012', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-larik-ganda', level: 'HOTS',
      q: 'Ketika barisan lompat satu gagal memberi pola bersih, uji pola tiga larik (lompat dua angka): 4, 50, 3, 8, 45, 9, 12, 40, 27, X, Y, Z. Nilai X, Y, dan Z berturut-turut adalah...',
      options: [
        'A. 16, 35, 54',
        'B. 16, 35, 81',
        'C. 18, 35, 81',
        'D. 16, 30, 81',
        'E. 24, 35, 81'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Tandai 3 jalur lompat dua: Larik 1 (+4): 4,8,12,16; Larik 2 (-5): 50,45,40,35; Larik 3 (x3): 3,9,27,81.',
      explanation: 'Barisan dipecah menjadi 3 larik berperiode 3: Larik A (pos 1,4,7,10) = 4, 8, 12 -> X = 16 (+4). Larik B (pos 2,5,8,11) = 50, 45, 40 -> Y = 35 (-5). Larik C (pos 3,6,9,12) = 3, 9, 27 -> Z = 81 (x3).'
    },
    {
      id: 'SKD-TIU-V8013', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-larik-ganda', level: 'HOTS',
      q: 'Cermati barisan larik ganda campuran (beda jenis pola tiap lariknya): 3, 2, 6, 4, 11, 12, 18, 48, X, Y. Pasangan (X, Y) yang tepat adalah...',
      options: [
        'A. (25, 192)',
        'B. (27, 192)',
        'C. (27, 240)',
        'D. (29, 240)',
        'E. (27, 144)'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Ganjil bertingkat (+3,+5,+7,+9 -> 18+9=27); Genap perkalian bertumbuh (x2,x3,x4,x5 -> 48x5=240).',
      explanation: 'Larik ganjil (pos 1,3,5,7,9): 3, 6, 11, 18, X memiliki selisih +3, +5, +7, sehingga berikutnya +9 -> X = 18 + 9 = 27. Larik genap (pos 2,4,6,8,10): 2, 4, 12, 48, Y dikali 2, 3, 4, sehingga berikutnya dikali 5 -> Y = 48 x 5 = 240.'
    },

    /* ===================== V. POLA 4: FIBONACCI & MODIFIKASINYA (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8014', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-fibonacci', level: 'HOTS',
      q: 'Diberikan barisan Fibonacci: 1, 2, 3, 5, 8, 13, X, Y. Nilai X dan Y yang tepat berturut-turut adalah...',
      options: [
        'A. 20 dan 33',
        'B. 21 dan 34',
        'C. 21 dan 35',
        'D. 19 dan 32',
        'E. 22 dan 35'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Setiap suku = jumlah 2 suku persis di depannya: 8+13 = 21, lalu 13+21 = 34.',
      explanation: 'Aturan Fibonacci: U_n = U_(n-1) + U_(n-2). Cek: 1+2=3, 2+3=5, 3+5=8, 5+8=13. Maka X = 8 + 13 = 21, dan Y = 13 + 21 = 34.'
    },
    {
      id: 'SKD-TIU-V8015', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-fibonacci', level: 'HOTS',
      q: 'Bila penjumlahan dua suku sebelumnya tidak cocok pada barisan 1, 1, 2, 4, 7, 13, 24, X, ujilah modifikasi Tribonacci (jumlah tiga suku sebelumnya). Nilai X adalah...',
      options: [
        'A. 37',
        'B. 41',
        'C. 44',
        'D. 46',
        'E. 48'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Tribonacci: jumlahkan 3 angka tepat sebelumnya -> 7 + 13 + 24 = 44.',
      explanation: 'Setiap suku mulai suku ke-4 merupakan jumlah 3 suku sebelumnya: 1+1+2=4, 1+2+4=7, 2+4+7=13, 4+7+13=24. Jadi X = 7 + 13 + 24 = 44.'
    },
    {
      id: 'SKD-TIU-V8016', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-fibonacci', level: 'HOTS',
      q: 'Cermati barisan Fibonacci termodifikasi konstan berikut: 2, 3, 7, 12, 21, 35, X. Berapakah nilai X yang benar?',
      options: [
        'A. 56',
        'B. 57',
        'C. 58',
        'D. 59',
        'E. 61'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Uji jumlah 2 suku sebelumnya lalu bandingkan: 2+3=5 kurang 2 (jadi +2). Maka X = 21 + 35 + 2 = 58.',
      explanation: 'Aturan: U_n = U_(n-1) + U_(n-2) + 2. Pembuktian: 2+3+2=7; 3+7+2=12; 7+12+2=21; 12+21+2=35. Dengan pola yang sama, X = 21 + 35 + 2 = 58.'
    },

    /* ===================== VI. POLA 5: PANGKAT, AKAR & PRIMA (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8017', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-pangkat-prima', level: 'HOTS',
      q: 'Mengembangkan pola kuadrat dasar (4, 9, 16, 25, 36, ...), barisan berikut menggabungkan bilangan kuadrat dan kubik secara berselang: 4, 8, 9, 27, 16, 64, 25, 125, X, Y. Pasangan (X, Y) adalah...',
      options: [
        'A. (36, 196)',
        'B. (36, 216)',
        'C. (49, 216)',
        'D. (36, 225)',
        'E. (49, 343)'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Pasangan (n^2, n^3) untuk n = 2, 3, 4, 5, 6 -> untuk n=6 adalah (6^2, 6^3) = (36, 216).',
      explanation: 'Posisi ganjil adalah deret kuadrat 2^2=4, 3^2=9, 4^2=16, 5^2=25 -> X = 6^2 = 36. Posisi genap adalah deret kubik 2^3=8, 3^3=27, 4^3=64, 5^3=125 -> Y = 6^3 = 216.'
    },
    {
      id: 'SKD-TIU-V8018', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-pangkat-prima', level: 'HOTS',
      q: 'Perhatikan deret pangkat tiga yang digeser satu satuan (n^3 - 1): 0, 7, 26, 63, 124, X. Apabila Anda juga mengenal deret kubik murni 1, 8, 27, 64, 125, ..., nilai X adalah...',
      options: [
        'A. 199',
        'B. 214',
        'C. 215',
        'D. 216',
        'E. 217'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Tambahkan 1 ke semua suku: 1, 8, 27, 64, 125 -> jelas 1^3..5^3! Maka suku ke-6 = 6^3 - 1 = 216 - 1 = 215.',
      explanation: 'Dengan mengenali jangkar pangkat tiga (1, 8, 27, 64, 125, 216), terlihat tiap suku adalah n^3 - 1: 1^3-1=0, 2^3-1=7, 3^3-1=26, 4^3-1=63, 5^3-1=124. Maka X = 6^3 - 1 = 216 - 1 = 215.'
    },
    {
      id: 'SKD-TIU-V8019', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-pangkat-prima', level: 'HOTS',
      q: 'Cermati barisan yang selisihnya memakai deret bilangan prima berurutan (waspadai jebakan bilangan ganjil biasa!): 5, 7, 10, 15, 22, 33, 46, X. Nilai X yang tepat adalah...',
      options: [
        'A. 61',
        'B. 62',
        'C. 63',
        'D. 65',
        'E. 67'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Selisih: +2, +3, +5, +7, +11, +13 (PRIMA! 9 tidak ada dan 15 bukan prima). Lanjut +17 -> 46+17 = 63.',
      explanation: 'Hitung selisih: 7-5=+2, 10-7=+3, 15-10=+5, 22-15=+7, 33-22=+11, 46-33=+13. Ini adalah deret bilangan prima berurutan (bukan ganjil, karena 9 dan 15 absen). Prima setelah 13 adalah 17, sehingga X = 46 + 17 = 63.'
    },

    /* ===================== VII. POLA 6: CAMPURAN / KOMBINASI OPERASI (3 SOAL) ===================== */
    {
      id: 'SKD-TIU-V8020', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-campuran', level: 'HOTS',
      q: 'Pada barisan kombinasi operasi bergantian: 2, 4, 7, 14, 17, 34, X, Y, angka yang melengkapi posisi X dan Y berturut-turut adalah...',
      options: [
        'A. 37 dan 74',
        'B. 38 dan 76',
        'C. 68 dan 71',
        'D. 37 dan 40',
        'E. 36 dan 72'
      ],
      ans: 0, scores: [5, 0, 0, 0, 0],
      trick: 'Pasangkan dua-dua: 2->4 (x2), 4->7 (+3), 7->14 (x2), 14->17 (+3), 17->34 (x2) -> lanjut +3 lalu x2.',
      explanation: 'Pola operasi selang-seling adalah x2 lalu +3: 2x2=4, 4+3=7, 7x2=14, 14+3=17, 17x2=34. Maka langkah selanjutnya X = 34 + 3 = 37, lalu Y = 37 x 2 = 74.'
    },
    {
      id: 'SKD-TIU-V8021', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-campuran', level: 'HOTS',
      q: 'Terdapat barisan kombinasi 3 operasi berulang yang membuat angka naik-turun: 5, 10, 14, 7, 14, 18, 9, X, Y. Nilai X dan Y berturut-turut ialah...',
      options: [
        'A. 13 dan 26',
        'B. 18 dan 9',
        'C. 18 dan 22',
        'D. 20 dan 10',
        'E. 18 dan 36'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Cek tigaan: x2, +4, /2 berulang! 9 x 2 = 18 (X), lalu 18 + 4 = 22 (Y).',
      explanation: 'Operasi berulang tiap 3 langkah: 5(x2)->10(+4)->14(/2)->7(x2)->14(+4)->18(/2)->9. Jadi dua langkah berikutnya mengikuti x2 lalu +4: X = 9 x 2 = 18 dan Y = 18 + 4 = 22.'
    },
    {
      id: 'SKD-TIU-V8022', examType: 'SKD', category: 'TIU', sub: 'Numerik - Deret Angka',
      materi: '6 Pola Deret Angka', fam: 'v80-deret-campuran', level: 'HOTS',
      q: 'Perhatikan barisan kombinasi bertumbuh (perkalian sekaligus penjumlahan yang ikut naik): 2, 3, 8, 27, 112, X. Nilai X yang tepat adalah...',
      options: [
        'A. 452',
        'B. 555',
        'C. 560',
        'D. 565',
        'E. 575'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'Coba dari kanan/kiri: 27x4+4 = 112, 8x3+3 = 27, 3x2+2 = 8, 2x1+1 = 3 -> lanjut 112x5 + 5 = 565!',
      explanation: 'Aturan pola adalah Un = U(n-1) x k + k dengan k naik 1, 2, 3, 4, 5: 2x1+1=3; 3x2+2=8; 8x3+3=27; 27x4+4=112. Maka untuk k = 5: X = 112 x 5 + 5 = 560 + 5 = 565.'
    },

    /* ===================== VIII. 6 POLA SOAL CERITA & RUMUS KILAT (18 SOAL HOTS) ===================== */
    // Pola 1: Jarak-Kecepatan-Waktu (3 soal)
    {
      id: 'SKD-TIU-V8023', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-jarak', level: 'HOTS',
      q: 'Jarak Kota A dan Kota B adalah 150 km. Pengendara A (40 km/jam) dari Kota A dan pengendara B (60 km/jam) dari Kota B berangkat serentak saling berhadapan pada pukul 07.30. Pada pukul berapa keduanya bertemu dan berapa km jarak titik temu tersebut dari Kota A?',
      options: [
        'A. Pukul 08.45 pada jarak 50 km dari Kota A',
        'B. Pukul 09.00 pada jarak 60 km dari Kota A',
        'C. Pukul 09.00 pada jarak 90 km dari Kota A',
        'D. Pukul 09.30 pada jarak 75 km dari Kota A',
        'E. Pukul 08.30 pada jarak 40 km dari Kota A'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Dalam 1 jam A dan B menutup 40 + 60 = 100 km. Sisa 50 km tertutup dalam ½ jam. A sendiri sudah bergerak 1½ jam, jadi jaraknya dari titik awal 40 + 20 = 60 km.',
      explanation: 'Waktu bertemu t = Jarak total / (V_A + V_B) = 150 / (40 + 60) = 1,5 jam = 1 jam 30 menit. Mereka bertemu pukul 07.30 + 01.30 = 09.00 pada jarak S_A = 40 x 1,5 = 60 km dari Kota A.'
    },
    {
      id: 'SKD-TIU-V8024', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-jarak', level: 'HOTS',
      q: 'Jarak dua pos pengawasan adalah 270 km. Kendaraan A melaju 40 km/jam berangkat pukul 07.00, sedangkan kendaraan B dari arah berlawanan melaju 60 km/jam baru berangkat pukul 08.00. Pukul 08.30–09.00 kendaraan A berhenti untuk beristirahat, sementara kendaraan B tetap melaju. Pada pukul berapa keduanya berpapasan?',
      options: [
        'A. Pukul 10.00',
        'B. Pukul 10.18',
        'C. Pukul 10.30',
        'D. Pukul 10.45',
        'E. Pukul 11.00'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Pukul 09.00, A sudah bergerak total 1½ jam (60 km) dan B 1 jam (60 km). Sisa 150 km tertutup 100 km setiap jam, jadi mereka bertemu 1½ jam kemudian.',
      explanation: 'Pukul 07.00–08.00 (1 jam): A menempuh 40 km -> sisa 230 km. Selama A berhenti 0,5 jam, B tetap melaju 0,5 x 60 = 30 km -> sisa jarak gerak bersama = 230 - 30 = 200 km. Waktu tempuh bersama = 200 / (40 + 60) = 2 jam. Total waktu sejak B berangkat (08.00) adalah 0,5 + 2 = 2,5 jam -> bertemu pukul 08.00 + 02.30 = 10.30.'
    },
    {
      id: 'SKD-TIU-V8025', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-jarak', level: 'HOTS',
      q: 'Kurir Budi berangkat dari kantor pukul 08.00 dengan kecepatan konstan 45 km/jam. Satu jam kemudian (pukul 09.00), kurir Andi menyusul dari rute dan titik awal yang sama dengan kecepatan 60 km/jam. Pada pukul berapa dan di kilometer berapakah Andi tepat menyusul Budi?',
      options: [
        'A. Pukul 11.00 pada jarak 120 km',
        'B. Pukul 11.30 pada jarak 150 km',
        'C. Pukul 12.00 pada jarak 180 km',
        'D. Pukul 12.30 pada jarak 210 km',
        'E. Pukul 13.00 pada jarak 240 km'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Budi unggul 45 km pada pukul 09.00. Setiap jam Andi mengambil kembali 15 km. Tiga kali 15 km menutup keunggulan itu, jadi Andi menyusul pada pukul 12.00.',
      explanation: 'Pukul 09.00 Budi sudah menempuh jarak awal 45 x 1 = 45 km. Kecepatan susul relatif = 60 - 45 = 15 km/jam. Waktu menyusul t = 45 / 15 = 3 jam setelah pukul 09.00, yakni pukul 12.00 pada jarak 60 x 3 = 180 km.'
    },

    // Pola 2: Pekerjaan Bersama (3 soal)
    {
      id: 'SKD-TIU-V8026', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-kerja', level: 'HOTS',
      q: 'Tukang A dapat menyelesaikan pekerjaan sendirian dalam 6 hari, sedangkan B dalam 3 hari. Jika keduanya memulai bekerja bersama hanya selama 1 hari lalu B berhalangan sehingga sisanya diselesaikan A sendirian, berapa total hari yang dibutuhkan hingga pekerjaan tuntas seluruhnya?',
      options: [
        'A. 2 hari',
        'B. 3 hari',
        'C. 4 hari',
        'D. 5 hari',
        'E. 6 hari'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Bayangkan 6 unit pekerjaan. Hari pertama A dan B menyelesaikan 1 + 2 = 3 unit. A mengerjakan 3 unit sisanya dalam 3 hari, jadi total 4 hari.',
      explanation: 'Laju gabungan A+B = (6+3)/(6x3) = 1/2 proyek/hari (penuh dalam 2 hari). Setelah 1 hari bersama, selesai 1/2 bagian; sisa 1/2 bagian dikerjakan A seorang diri (laju 1/6 per hari) butuh (1/2) / (1/6) = 3 hari. Total waktu = 1 + 3 = 4 hari.'
    },
    {
      id: 'SKD-TIU-V8027', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-kerja', level: 'HOTS',
      q: 'Tim auditor A, B, dan C masing-masing mampu menuntaskan satu paket audit dalam 12 hari, 15 hari, dan 20 hari bila bekerja terpisah. Ketiganya bekerja bersama selama 2 hari pertama, kemudian auditor C dialihtugaskan sehingga sisanya diselesaikan A dan B berdua. Berapa hari waktu yang dibutuhkan A dan B untuk menuntaskan sisa pekerjaan tersebut?',
      options: [
        'A. 2 hari',
        'B. 3 hari',
        'C. 4 hari',
        'D. 5 hari',
        'E. 6 hari'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Misalkan total beban = KPK(12,15,20) = 60 unit -> A=5, B=4, C=3 unit/hari. 2 hari bertiga = 24 unit, sisa 36 / (5+4) = 4 hari!',
      explanation: 'Gunakan KPK(12, 15, 20) = 60 unit kerja: laju A = 5, B = 4, C = 3 unit/hari. Selama 2 hari bertiga selesai 2 x (5 + 4 + 3) = 24 unit. Sisa beban 60 - 24 = 36 unit dikerjakan A dan B (laju 5 + 4 = 9 unit/hari) membutuhkan 36 / 9 = 4 hari.'
    },
    {
      id: 'SKD-TIU-V8028', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-kerja', level: 'HOTS',
      q: 'Pembangunan gedung arsip direncanakan selesai dalam 30 hari oleh 18 pekerja. Setelah berjalan 10 hari, proyek terpaksa dihentikan selama 5 hari akibat cuaca ekstrem. Agar proyek tetap selesai tepat pada hari ke-30, berapakah tambahan pekerja berkemampuan sama yang harus didatangkan?',
      options: [
        'A. 4 orang',
        'B. 6 orang',
        'C. 8 orang',
        'D. 12 orang',
        'E. 24 orang'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Rumus cepat tambahan = (pekerja x hari berhenti) / hari sisa = (18 x 5) / (30 - 10 - 5) = 90 / 15 = 6 orang (bukan 24 totalnya!).',
      explanation: 'Sisa rencana: 18 pekerja x 20 hari = 360 pekerja-hari. Hari kerja efektif yang tersisa = 30 - 10 - 5 = 15 hari. Kebutuhan pekerja total = 360 / 15 = 24 orang, sehingga tambahan pekerja = 24 - 18 = 6 orang.'
    },

    // Pola 3: Usia (3 soal)
    {
      id: 'SKD-TIU-V8029', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-usia', level: 'HOTS',
      q: 'Sekarang usia ayah 40 tahun dan usia anaknya 10 tahun. Berapa tahun lagi usia ayah menjadi tepat dua kali usia anak, dan berapakah jumlah usia keduanya pada saat itu?',
      options: [
        'A. 15 tahun lagi; jumlah usia 80 tahun',
        'B. 20 tahun lagi; jumlah usia 80 tahun',
        'C. 20 tahun lagi; jumlah usia 90 tahun',
        'D. 25 tahun lagi; jumlah usia 100 tahun',
        'E. 30 tahun lagi; jumlah usia 110 tahun'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Selisih usia TETAP = 40 - 10 = 30 tahun. Saat ayah 2x anak (rasio 2:1 -> selisih 1 bagian = 30), umur anak = 30 -> perlu 30-10 = 20 tahun lagi; jumlah = 60+30 = 90.',
      explanation: 'Selisih usia ayah dan anak selalu tetap 40 - 10 = 30 tahun (atau 40 + t = 2(10 + t) -> t = 20). Dalam 20 tahun lagi, usia ayah = 60 dan anak = 30 (tepat 2x), sehingga jumlah usia mereka adalah 60 + 30 = 90 tahun.'
    },
    {
      id: 'SKD-TIU-V8030', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-usia', level: 'HOTS',
      q: 'Lima tahun yang lalu, usia Budi adalah 3 kali usia Dodi. Sepuluh tahun yang akan datang, usia Budi menjadi 2 kali usia Dodi. Berapakah usia Budi sekarang?',
      options: [
        'A. 40 tahun',
        'B. 45 tahun',
        'C. 50 tahun',
        'D. 55 tahun',
        'E. 60 tahun'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Dari -5 th ke +10 th rentangnya +15 th. Jika 5 th lalu Dodi=x, Budi=3x -> 3x + 15 = 2(x + 15) -> x = 15. Budi sekarang = 3(15) + 5 = 50!',
      explanation: 'Misalkan usia 5 tahun lalu: Dodi = x, Budi = 3x. Jarak waktu ke 10 tahun mendatang adalah 15 tahun: 3x + 15 = 2(x + 15) -> 3x + 15 = 2x + 30 -> x = 15. Usia Budi 5 tahun lalu = 45 tahun, sehingga usia Budi sekarang = 45 + 5 = 50 tahun.'
    },
    {
      id: 'SKD-TIU-V8031', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-usia', level: 'HOTS',
      q: 'Perbandingan usia Ani dan Citra saat ini adalah 3 : 5, sedangkan usia Rina 6 tahun lebih tua dari Ani. Apabila jumlah usia ketiga pegawai tersebut saat ini tepat 61 tahun, berapakah usia Citra 4 tahun yang akan datang?',
      options: [
        'A. 21 tahun',
        'B. 25 tahun',
        'C. 27 tahun',
        'D. 29 tahun',
        'E. 31 tahun'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'A = 3k, C = 5k, R = 3k+6 -> total 11k + 6 = 61 -> k = 5. C sekarang 25 -> 4 tahun lagi 29.',
      explanation: 'Misalkan Ani = 3k dan Citra = 5k, maka Rina = 3k + 6. Total usia: 3k + 5k + (3k + 6) = 61 -> 11k = 55 -> k = 5. Usia Citra sekarang = 5 x 5 = 25 tahun, sehingga 4 tahun lagi usia Citra = 25 + 4 = 29 tahun.'
    },

    // Pola 4: Kecepatan Rata-rata (3 soal)
    {
      id: 'SKD-TIU-V8032', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-v-rata', level: 'HOTS',
      q: 'Seorang petugas berangkat meninjau lokasi dengan kecepatan konstan 60 km/jam dan kembali lewat jalur yang persis sama dengan kecepatan 40 km/jam. Mengapa jawaban 50 km/jam keliru, dan berapakah kecepatan rata-rata yang benar untuk seluruh perjalanan pergi–pulang?',
      options: [
        'A. 45 km/jam karena waktu pergi sama dengan waktu pulang',
        'B. 48 km/jam dengan rumus harmonik (2 x V1 x V2)/(V1 + V2) sebab waktu tempuh pulang lebih lama meski jarak sama',
        'C. 50 km/jam karena rata-rata dua kecepatan selalu dijumlah lalu dibagi dua',
        'D. 52 km/jam dengan pembobotan selisih kecepatan',
        'E. 46 km/jam karena hambatan pulang dikurangi 4 km/jam'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Pilih jarak yang habis dibagi 60 dan 40, misalnya 120 km sekali jalan. Pergi 2 jam, pulang 3 jam. Jarak total 240 km dalam 5 jam berarti 48 km/jam.',
      explanation: 'Karena jarak pergi = jarak pulang tetapi waktu tempuh pulang (lebih pelan) memakan durasi lebih panjang, rata-rata tidak boleh memakai (60+40)/2 = 50. Untuk jarak sama berlaku V_rata = (2 x V1 x V2)/(V1 + V2) = (2 x 60 x 40)/100 = 4.800/100 = 48 km/jam.'
    },
    {
      id: 'SKD-TIU-V8033', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-v-rata', level: 'HOTS',
      q: 'Mobil operasional menempuh ruas tol sepanjang 160 km dengan kecepatan rata-rata 80 km/jam, lalu melanjutkan jalur pegunungan sejauh 120 km dengan kecepatan rata-rata 40 km/jam. Berapakah kecepatan rata-rata seluruh perjalanan tersebut?',
      options: [
        'A. 53,3 km/jam',
        'B. 55 km/jam',
        'C. 56 km/jam',
        'D. 60 km/jam',
        'E. 64 km/jam'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Jarak BEDA dilarang pakai 2V1V2/(V1+V2) maupun (V1+V2)/2! Pakai definisi dasar: Total Jarak / Total Waktu = 280 / (2+3) = 56.',
      explanation: 'Saat jarak segmen tidak sama, hitung total jarak dan total waktu: Total Jarak = 160 + 120 = 280 km. Waktu tol = 160/80 = 2 jam; waktu pegunungan = 120/40 = 3 jam -> Total Waktu = 5 jam. Jadi V_rata = 280 / 5 = 56 km/jam.'
    },
    {
      id: 'SKD-TIU-V8034', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-v-rata', level: 'HOTS',
      q: 'Pegawai menempuh perjalanan pergi sejauh 90 km menuju kantor wilayah dengan kecepatan 30 km/jam. Agar kecepatan rata-rata seluruh perjalanan pergi–pulang lewat rute yang sama mencapai 45 km/jam, berapakah kecepatan yang harus ditempuh saat perjalanan pulang?',
      options: [
        'A. 60 km/jam',
        'B. 70 km/jam',
        'C. 75 km/jam',
        'D. 90 km/jam',
        'E. 105 km/jam'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'Cek waktu total 180 / 45 = 4 jam. Pergi sudah pakai 90 / 30 = 3 jam -> sisa 1 jam untuk pulang 90 km = 90 km/jam!',
      explanation: 'Total jarak PP = 90 + 90 = 180 km. Target waktu total untuk V_rata = 45 km/jam adalah 180/45 = 4 jam. Waktu pergi sudah habis 90/30 = 3 jam, sehingga waktu pulang maksimal 4 - 3 = 1 jam -> kecepatan pulang = 90/1 = 90 km/jam (atau lewat 2(30)v/(30+v) = 45).'
    },

    // Pola 5: Campuran (Kran Isi-Kuras & Campuran Larutan/Bahan) (3 soal)
    {
      id: 'SKD-TIU-V8035', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-campuran', level: 'HOTS',
      q: 'Sebuah tandon memiliki kran pengisi A yang mampu mengisi bak kosong hingga penuh dalam 6 jam, dan pipa kuras B yang dapat mengosongkan bak penuh dalam 12 jam. Jika dari kondisi kosong kedua keran dibuka bersamaan selama 9 jam lalu keran kuras B ditutup, apakah bak sudah penuh?',
      options: [
        'A. Sudah penuh sejak jam ke-6 karena B diabaikan',
        'B. Belum; butuh 12 jam bila dibuka bersamaan (baru terisi 3/4 bak setelah 9 jam), sehingga sisa 1/4 penuh cukup diisi A sendiri selama 1,5 jam lagi',
        'C. Sudah penuh tepat 9 jam sesuai rata-rata 6 dan 12 jam',
        'D. Bak akan selalu kosong karena ada pipa penguras yang terbuka',
        'E. Baru terisi 1/2 bak sehingga butuh 6 jam tambahan dengan A saja'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Anggap bak 12 unit. A menambah 2 per jam dan B membuang 1 per jam. Setelah 9 jam ada 9 unit. Begitu B ditutup, 3 unit tersisa diisi dengan laju 2 per jam, jadi perlu 1½ jam lagi.',
      explanation: 'Laju bersih saat A mengisi dan B menguras: 1/6 - 1/12 = 1/12 bak/jam (waktu penuh dari kosong = 12 jam). Dalam 9 jam terisi 9/12 = 3/4 bak. Setelah B ditutup, sisa 1/4 bak diisi A saja (laju 1/6 bak/jam) butuh (1/4)/(1/6) = 1,5 jam.'
    },
    {
      id: 'SKD-TIU-V8036', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-campuran', level: 'HOTS',
      q: 'Pipa pengisi A mengisi penuh bak dalam 6 jam dan pipa B dalam 3 jam, sedangkan pipa pembuangan C mengosongkan bak penuh dalam 12 jam. Dari kondisi bak kosong, pipa A dan B dibuka bersamaan selama 1 jam (pipa C masih tertutup). Selanjutnya pipa A ditutup dan pipa C dibuka mendampingi B. Total waktu hingga bak terisi penuh seluruhnya adalah...',
      options: [
        'A. 2 jam',
        'B. 2,5 jam',
        'C. 3 jam',
        'D. 3,5 jam',
        'E. 4 jam'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Jam 1 (A+B) = 1/6 + 1/3 = 1/2 bak. Lalu (B-C) = 1/3 - 1/12 = 1/4 per jam -> sisa 1/2 / (1/4) = 2 jam -> Total = 3 jam.',
      explanation: 'Selama 1 jam pertama (A+B): terisi 1/6 + 1/3 = 3/6 = 1/2 bagian, sehingga sisa 1/2 bak. Tahap berikutnya B mengisi dan C menguras: laju = 1/3 - 1/12 = 3/12 = 1/4 bak/jam. Waktu sisa = (1/2) / (1/4) = 2 jam. Total waktu = 1 + 2 = 3 jam.'
    },
    {
      id: 'SKD-TIU-V8037', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-campuran', level: 'HOTS',
      q: 'Unit logistik mencampur 20 liter larutan disinfektan berkadar 40% dengan 30 liter larutan sejenis berkadar 65%. Berapakah kadar persentase campuran larutan yang dihasilkan?',
      options: [
        'A. 50%',
        'B. 52,5%',
        'C. 55%',
        'D. 56%',
        'E. 58%'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Rata-rata tertimbang campuran = (20x40% + 30x65%) / (20 + 30) = (8 + 19,5) / 50 = 27,5 / 50 = 55%.',
      explanation: 'Hitung zat aktif total: (20 x 40%) + (30 x 65%) = 8 + 19,5 = 27,5 liter dalam total volume 20 + 30 = 50 liter. Kadar campuran = (27,5 / 50) x 100% = 55%.'
    },

    // Pola 6: Untung-Rugi (3 soal)
    {
      id: 'SKD-TIU-V8038', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-untung-rugi', level: 'HOTS',
      q: 'Sebuah perangkat kantor bekas dijual seharga Rp90.000 dengan mengalami kerugian 10% dari modal awal. Berapakah harga beli aslinya, dan pada harga berapa seharusnya barang tersebut dijual jika penjual ingin memperoleh keuntungan 20%?',
      options: [
        'A. Harga beli Rp99.000; jual Rp118.800',
        'B. Harga beli Rp100.000; jual Rp120.000',
        'C. Harga beli Rp105.000; jual Rp126.000',
        'D. Harga beli Rp108.000; jual Rp129.600',
        'E. Harga beli Rp81.000; jual Rp97.200'
      ],
      ans: 1, scores: [0, 5, 0, 0, 0],
      trick: 'Harga jual ketika rugi ialah 9 bagian dari 10 bagian modal. Rp90.000 dibagi 9 berarti Rp10.000 per bagian. Modal 10 bagian, dan harga jual saat untung 20% adalah 12 bagian.',
      explanation: 'Harga jual rugi 10% berarti harga jual hanya 90% dari harga beli: Harga Beli = 90.000 x 100 / 90 = Rp100.000. Untuk memperoleh keuntungan 20%, harga jual baru = 120% x Rp100.000 = Rp120.000.'
    },
    {
      id: 'SKD-TIU-V8039', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-untung-rugi', level: 'HOTS',
      q: 'Seorang penjual menjual dua unit mesin cetak bekas dengan harga jual sama masing-masing Rp1.500.000. Dari unit pertama ia untung 25% dari modalnya, sementara dari unit kedua ia rugi 25% dari modalnya. Bagaimanakah hasil bersih seluruh transaksi kedua unit tersebut?',
      options: [
        'A. Impas (tidak untung dan tidak rugi)',
        'B. Untung bersih Rp200.000',
        'C. Rugi bersih Rp150.000',
        'D. Rugi bersih Rp200.000',
        'E. Untung bersih Rp100.000'
      ],
      ans: 3, scores: [0, 0, 0, 5, 0],
      trick: 'Jual harga SAMA dengan % untung = % rugi PASTI RUGI! HB1 = 1,5jt/1,25 = 1,2jt; HB2 = 1,5jt/0,75 = 2jt -> total modal 3,2jt vs jual 3jt = rugi 200rb.',
      explanation: 'Hitung masing-masing modal (Harga Beli): HB1 = 1.500.000 x 100/125 = Rp1.200.000; HB2 = 1.500.000 x 100/75 = Rp2.000.000. Total modal = Rp3.200.000, sedangkan total penjualan = 2 x Rp1.500.000 = Rp3.000.000. Jadi penjual mengalami rugi bersih Rp200.000.'
    },
    {
      id: 'SKD-TIU-V8040', examType: 'SKD', category: 'TIU', sub: 'Numerik - Soal Cerita',
      materi: '6 Pola Soal Cerita', fam: 'v80-cerita-untung-rugi', level: 'HOTS',
      q: 'Harga label sebuah tas dinas adalah Rp400.000. Toko memberikan diskon bertingkat 20% + 10%, dan dari harga jual bersih setelah kedua diskon tersebut toko masih meraup keuntungan 20% dari harga belinya. Berapakah harga beli (modal) tas tersebut?',
      options: [
        'A. Rp224.000',
        'B. Rp230.000',
        'C. Rp240.000',
        'D. Rp250.000',
        'E. Rp264.000'
      ],
      ans: 2, scores: [0, 0, 5, 0, 0],
      trick: 'Diskon 20% + 10% BUKAN 30%, melainkan 0,80 x 0,90 = 72% -> HJ = 288.000 -> HB = 288.000 x 100 / 120 = 240.000.',
      explanation: 'Harga jual setelah diskon pertama 20% = 80% x 400.000 = Rp320.000. Setelah diskon tambahan 10%, harga jual bersih = 90% x 320.000 = Rp288.000. Karena untung 20%, maka Rp288.000 = 120% x HB -> HB = 288.000 x 100 / 120 = Rp240.000.'
    }
  ]
});
