/* Pemetaan lama per ID. Tanda ~ menyingkat awalan SKD-TWK-, SKD-TIU-, atau SKD-TKP-. */
window.SKDOldPatternAssignments = [
  ["tiu-analitis-peringkat", "TIU", "analitis", "Menentukan peringkat dari hubungan lebih–kurang", "pola-tiu-analitis", null, `
    ~0010 ~0165 ~EB-142 ~EB-235 ~EB-257 ~EB-274 ~EB-275 ~EB-280 ~EB-281 ~EB-409 ~EB-414 ~EB-415 ~EB-81 ~EB-82
    ~EB-ANA-15 ~EB-ANA-4 ~EB-ANA-8 ~N0016 ~N0018 ~X0042 ~X0043 ~X6604 ~X8018 ~X8021
  `],
  ["tiu-analogi-bungkus-luar", "TIU", "analogi-gambar", "Menambahkan bingkai luar sambil mempertahankan bentuk", "tiu-figural-kasus-v25", "Analogi gambar", `
    ~X5825 ~X5830
  `],
  ["tiu-analogi-cermin-dan-warna", `
    EBOOK-MATERI-FIG-Q2 ~CAD26-027 ~X5820 ~X9709
  `],
  ["tiu-analogi-cermin-tegak", `
    ~X6618 akurat-2026-tiu-figural-2026-12-penalaran-2-latihan
  `],
  ["tiu-analogi-tukar-lapisan", `
    EBOOK-MATERI-FIG-Q3 ~X8104
  `],
  ["tiu-analogi-urai-bentuk", "TIU", "analogi-gambar", "Membagi atau mengurai bangun menjadi beberapa bagian", "tiu-figural-kasus-v25", "Analogi gambar", `
    ~X5821 ~X5823 ~X5827 ~X5828
  `],
  ["tiu-banding-besaran-dan-satuan", "TIU", "perbandingan", "Menghitung dua besaran dengan satuan yang sama", "tiu-perbandingan-kuantitatif-kasus-v25", null, `
    EBOOK-POLA-EBOOK-2026-TIU-NUMERIK-1-QZ ~0026 ~CAD26-018 ~H7808 ~X6607 ~X8053 ~X8055 ~X8056 ~X8058 ~X8059
    TRIK-TIU-perbandingan-p-q-cepat-10 TRIK-TIU-perbandingan-p-q-cepat-14 TRIK-TIU-perbandingan-p-q-cepat-19
    TRIK-TIU-perbandingan-p-q-cepat-2 TRIK-TIU-perbandingan-p-q-cepat-20 TRIK-TIU-perbandingan-p-q-cepat-6
    akurat-2026-tiu-numerik-2026-12-buku-3-contoh
  `],
  ["tiu-banding-pangkat-sepangkat", "TIU", "perbandingan", "Membandingkan pangkat atau bentuk akar setelah disetarakan", "tiu-perbandingan-kuantitatif-kasus-v25", null, `
    EBOOK-POLA-EBOOK-2026-TIU-NUMERIK-1-EX ~0182 ~CAD26-019 ~HC05 ~HC06 ~HC07 ~HC08 ~HC09 ~HC10 ~X0425 ~X0426
    ~X0427 ~X0428 ~X0429 ~X0430 ~X0432 ~X6016 ~X7414 ~X8047 ~X8049 ~X8050 TRIK-TIU-perbandingan-p-q-cepat-11
    TRIK-TIU-perbandingan-p-q-cepat-15 TRIK-TIU-perbandingan-p-q-cepat-3 TRIK-TIU-perbandingan-p-q-cepat-7
    TRIK-TIU-rumah-akar-1 TRIK-TIU-rumah-akar-10 TRIK-TIU-rumah-akar-11 TRIK-TIU-rumah-akar-12
    TRIK-TIU-rumah-akar-13 TRIK-TIU-rumah-akar-14 TRIK-TIU-rumah-akar-15 TRIK-TIU-rumah-akar-16
    TRIK-TIU-rumah-akar-2 TRIK-TIU-rumah-akar-3 TRIK-TIU-rumah-akar-4 TRIK-TIU-rumah-akar-5 TRIK-TIU-rumah-akar-6
    TRIK-TIU-rumah-akar-7 TRIK-TIU-rumah-akar-8 TRIK-TIU-rumah-akar-9
  `],
  ["tiu-banding-pecahan-sekawan", "TIU", "perbandingan", "Menyamakan penyebut atau menyederhanakan pecahan", "tiu-perbandingan-kuantitatif-kasus-v25", null, `
    ~0199 ~0202 ~0205 ~0208 ~0211 ~0214 ~0217 ~0220 ~0223 ~0232 ~0235 ~0238 ~0241 ~0244 ~0247 ~0250 ~0253 ~0256
    ~0259 ~0262 ~0265 ~H7807 ~NEW-W01 ~X0433 ~X8054 TRIK-TIU-dekat-satu-1 TRIK-TIU-dekat-satu-10
    TRIK-TIU-dekat-satu-11 TRIK-TIU-dekat-satu-12 TRIK-TIU-dekat-satu-13 TRIK-TIU-dekat-satu-14
    TRIK-TIU-dekat-satu-15 TRIK-TIU-dekat-satu-16 TRIK-TIU-dekat-satu-2 TRIK-TIU-dekat-satu-3
    TRIK-TIU-dekat-satu-4 TRIK-TIU-dekat-satu-5 TRIK-TIU-dekat-satu-6 TRIK-TIU-dekat-satu-7 TRIK-TIU-dekat-satu-8
    TRIK-TIU-dekat-satu-9 TRIK-TIU-pecahan-majemuk-1 TRIK-TIU-pecahan-majemuk-10 TRIK-TIU-pecahan-majemuk-11
    TRIK-TIU-pecahan-majemuk-12 TRIK-TIU-pecahan-majemuk-13 TRIK-TIU-pecahan-majemuk-14
    TRIK-TIU-pecahan-majemuk-15 TRIK-TIU-pecahan-majemuk-16 TRIK-TIU-pecahan-majemuk-2 TRIK-TIU-pecahan-majemuk-3
    TRIK-TIU-pecahan-majemuk-4 TRIK-TIU-pecahan-majemuk-5 TRIK-TIU-pecahan-majemuk-6 TRIK-TIU-pecahan-majemuk-7
    TRIK-TIU-pecahan-majemuk-8 TRIK-TIU-pecahan-majemuk-9 TRIK-TIU-perbandingan-p-q-cepat-12
    TRIK-TIU-perbandingan-p-q-cepat-16 TRIK-TIU-perbandingan-p-q-cepat-4 TRIK-TIU-perbandingan-p-q-cepat-8
  `],
  ["tiu-banding-persentase-sepadan", `
    ~0023 ~0025 ~0197 ~0200 ~0203 ~0206 ~0209 ~0212 ~0215 ~0218 ~0221 ~0224 ~0230 ~0233 ~0236 ~0239 ~0242 ~0245
    ~0248 ~0251 ~0254 ~0257 ~0260 ~0263 ~H7812 ~H7813 ~N0125 ~X7404 ~X8051 ~X8052 ~X8057
    TRIK-TIU-perbandingan-p-q-cepat-1 TRIK-TIU-perbandingan-p-q-cepat-13 TRIK-TIU-perbandingan-p-q-cepat-5
    TRIK-TIU-perbandingan-p-q-cepat-9 akurat-2026-tiu-numerik-2026-12-penalaran-3-latihan
  `],
  ["tiu-banding-senilai-berbalik", "TIU", "perbandingan", "Membedakan besaran senilai dan berbalik nilai", "tiu-perbandingan-kuantitatif-kasus-v25", null, `
    ~H7809 ~H7810 ~H7811 ~X9706
  `],
  ["tiu-berhitung-geometri", "TIU", "berhitung", "Luas, keliling, dan volume dari ukuran bangun", "pola-tiu-berhitung", null, `
    ~EB-198 ~EB-199 ~EB-200 ~EB-202 ~EB-207 ~NEW-G01 ~NEW-G02 ~X3801 ~X3802 ~X3803 ~X3804 ~X3805 ~X3806 ~X3807
    ~X3808 ~X3809 ~X3810 ~X3811 ~X3812 ~X3813 ~X3814 ~X3815 ~X3816 ~X3817 ~X3818 ~X3819 ~X3820 ~X3821 ~X3822
    ~X3823 ~X3824 ~X3825 ~X3826 ~X3827 ~X3828 ~X3829 ~X3830 ~X3831 ~X3832 ~X5902 TRIK-TIU-kali-sebelas-sembilan-1
    TRIK-TIU-kali-sebelas-sembilan-10 TRIK-TIU-kali-sebelas-sembilan-11 TRIK-TIU-kali-sebelas-sembilan-12
    TRIK-TIU-kali-sebelas-sembilan-13 TRIK-TIU-kali-sebelas-sembilan-14 TRIK-TIU-kali-sebelas-sembilan-15
    TRIK-TIU-kali-sebelas-sembilan-16 TRIK-TIU-kali-sebelas-sembilan-2 TRIK-TIU-kali-sebelas-sembilan-3
    TRIK-TIU-kali-sebelas-sembilan-4 TRIK-TIU-kali-sebelas-sembilan-5 TRIK-TIU-kali-sebelas-sembilan-6
    TRIK-TIU-kali-sebelas-sembilan-7 TRIK-TIU-kali-sebelas-sembilan-8 TRIK-TIU-kali-sebelas-sembilan-9
  `],
  ["tiu-berhitung-operasi-dasar", "TIU", "berhitung", "Urutan operasi dan pengelompokan bilangan", "pola-tiu-berhitung", null, `
    ~EB-114 ~EB-119 ~EB-120 ~EB-121 ~EB-122 ~EB-123 ~EB-124 ~EB-125 ~EB-168 ~EB-170 ~EB-172 ~EB-179 ~EB-194
    ~EB-206 ~EB-298 ~EB-299 ~EB-388 ~EB-390 ~EB-391 ~EB-392 ~EB-393 ~EB-397 ~EB-426 ~EB-474 ~EB-475 ~EB-476
    ~EB-477 ~EB-478 ~EB-479 ~EB-480 ~EB-481 ~EB-482 ~EB-483 ~EB-484 ~EB-485 ~EB-486 ~EB-487 ~EB-488 ~EB-489
    ~EB-490 ~EB-491 ~EB-492 ~EB-493 ~EB-494 ~EB-495 ~EB-496 ~EB-497 ~EB-498 ~EB-499 ~EB-502 ~EB-503 ~EB-504
    ~EB-505 ~EB-506 ~EB-507 ~EB-508 ~EB-509 ~EB-510 ~EB-511 ~EB-512 ~EB-513 ~EB-514 ~EB-515 ~EB-516 ~EB-517
    ~EB-518 ~EB-520 ~EB-521 ~EB-522 ~EB-523 ~EB-524 ~EB-525 ~EB-526 ~EB-527 ~EB-528 ~EB-529 ~EB-530 ~EB-531
    ~EB-532 ~EB-533 ~EB-534 ~EB-535 ~EB-536 ~EB-537 ~EB-538 ~EB-539 ~EB-540 ~EB-541 ~EB-542 ~EB-543 ~EB-544
    ~EB-545 ~EB-546 ~EB-547 ~EB-548 ~EB-549 ~EB-550 ~EB-551 ~EB-552 ~EB-553 ~EB-554 ~EB-555 ~EB-556 ~EB-557
    ~EB-558 ~EB-559 ~EB-560 ~EB-561 ~EB-562 ~EB-563 ~EB-564 ~EB-565 ~EB-566 ~EB-567 ~EB-568 ~EB-569 ~EB-570
    ~EB-571 ~EB-572 ~EB-573 ~EB-65 ~EB-66 ~EB-67 ~EB-68 ~N0047 ~N0048 ~N0049 ~N0052 ~N0053 ~N0118 ~N0119 ~X3861
    ~X3862 ~X3863 ~X3864 ~X7410 ~X8066 TRIK-TIU-bagi-125-1 TRIK-TIU-bagi-125-10 TRIK-TIU-bagi-125-11
    TRIK-TIU-bagi-125-12 TRIK-TIU-bagi-125-13 TRIK-TIU-bagi-125-14 TRIK-TIU-bagi-125-15 TRIK-TIU-bagi-125-16
    TRIK-TIU-bagi-125-2 TRIK-TIU-bagi-125-3 TRIK-TIU-bagi-125-4 TRIK-TIU-bagi-125-5 TRIK-TIU-bagi-125-6
    TRIK-TIU-bagi-125-7 TRIK-TIU-bagi-125-8 TRIK-TIU-bagi-125-9 TRIK-TIU-pembagi-sisa-habis-1
    TRIK-TIU-pembagi-sisa-habis-10 TRIK-TIU-pembagi-sisa-habis-11 TRIK-TIU-pembagi-sisa-habis-12
    TRIK-TIU-pembagi-sisa-habis-13 TRIK-TIU-pembagi-sisa-habis-14 TRIK-TIU-pembagi-sisa-habis-15
    TRIK-TIU-pembagi-sisa-habis-16 TRIK-TIU-pembagi-sisa-habis-2 TRIK-TIU-pembagi-sisa-habis-3
    TRIK-TIU-pembagi-sisa-habis-4 TRIK-TIU-pembagi-sisa-habis-5 TRIK-TIU-pembagi-sisa-habis-6
    TRIK-TIU-pembagi-sisa-habis-7 TRIK-TIU-pembagi-sisa-habis-8 TRIK-TIU-pembagi-sisa-habis-9
    TRIK-TIU-sekitar-ribuan-1 TRIK-TIU-sekitar-ribuan-10 TRIK-TIU-sekitar-ribuan-11 TRIK-TIU-sekitar-ribuan-12
    TRIK-TIU-sekitar-ribuan-13 TRIK-TIU-sekitar-ribuan-14 TRIK-TIU-sekitar-ribuan-15 TRIK-TIU-sekitar-ribuan-16
    TRIK-TIU-sekitar-ribuan-2 TRIK-TIU-sekitar-ribuan-3 TRIK-TIU-sekitar-ribuan-4 TRIK-TIU-sekitar-ribuan-5
    TRIK-TIU-sekitar-ribuan-6 TRIK-TIU-sekitar-ribuan-7 TRIK-TIU-sekitar-ribuan-8 TRIK-TIU-sekitar-ribuan-9
    TRIK-TIU-titik-tengah-1 TRIK-TIU-titik-tengah-10 TRIK-TIU-titik-tengah-11 TRIK-TIU-titik-tengah-12
    TRIK-TIU-titik-tengah-13 TRIK-TIU-titik-tengah-14 TRIK-TIU-titik-tengah-15 TRIK-TIU-titik-tengah-16
    TRIK-TIU-titik-tengah-2 TRIK-TIU-titik-tengah-3 TRIK-TIU-titik-tengah-4 TRIK-TIU-titik-tengah-5
    TRIK-TIU-titik-tengah-6 TRIK-TIU-titik-tengah-7 TRIK-TIU-titik-tengah-8 TRIK-TIU-titik-tengah-9
  `],
  ["tiu-berhitung-persamaan", "TIU", "berhitung", "Substitusi dan penyelesaian persamaan", "pola-tiu-berhitung", null, `
    ~0016 ~EB-184 ~EB-187 ~EB-190 ~EB-193 ~EB-196 ~EB-203 ~EB-95 ~HC04 ~X5609 ~X5905 ~X8068
    TRIK-TIU-dua-hasil-kali-1 TRIK-TIU-dua-hasil-kali-10 TRIK-TIU-dua-hasil-kali-11 TRIK-TIU-dua-hasil-kali-12
    TRIK-TIU-dua-hasil-kali-13 TRIK-TIU-dua-hasil-kali-14 TRIK-TIU-dua-hasil-kali-15 TRIK-TIU-dua-hasil-kali-16
    TRIK-TIU-dua-hasil-kali-2 TRIK-TIU-dua-hasil-kali-3 TRIK-TIU-dua-hasil-kali-4 TRIK-TIU-dua-hasil-kali-5
    TRIK-TIU-dua-hasil-kali-6 TRIK-TIU-dua-hasil-kali-7 TRIK-TIU-dua-hasil-kali-8 TRIK-TIU-dua-hasil-kali-9
    TRIK-TIU-kuadrat-sempurna-1 TRIK-TIU-kuadrat-sempurna-10 TRIK-TIU-kuadrat-sempurna-11
    TRIK-TIU-kuadrat-sempurna-12 TRIK-TIU-kuadrat-sempurna-13 TRIK-TIU-kuadrat-sempurna-14
    TRIK-TIU-kuadrat-sempurna-15 TRIK-TIU-kuadrat-sempurna-16 TRIK-TIU-kuadrat-sempurna-2
    TRIK-TIU-kuadrat-sempurna-3 TRIK-TIU-kuadrat-sempurna-4 TRIK-TIU-kuadrat-sempurna-5
    TRIK-TIU-kuadrat-sempurna-6 TRIK-TIU-kuadrat-sempurna-7 TRIK-TIU-kuadrat-sempurna-8
    TRIK-TIU-kuadrat-sempurna-9 TRIK-TIU-spldv-kilat-1 TRIK-TIU-spldv-kilat-10 TRIK-TIU-spldv-kilat-11
    TRIK-TIU-spldv-kilat-12 TRIK-TIU-spldv-kilat-13 TRIK-TIU-spldv-kilat-14 TRIK-TIU-spldv-kilat-15
    TRIK-TIU-spldv-kilat-16 TRIK-TIU-spldv-kilat-2 TRIK-TIU-spldv-kilat-3 TRIK-TIU-spldv-kilat-4
    TRIK-TIU-spldv-kilat-5 TRIK-TIU-spldv-kilat-6 TRIK-TIU-spldv-kilat-7 TRIK-TIU-spldv-kilat-8
    TRIK-TIU-spldv-kilat-9
  `],
  ["tiu-berhitung-persentase", "TIU", "berhitung", "Persentase dari dasar tetap atau berubah", "pola-tiu-berhitung", null, `
    ~0013 ~0017 ~EB-115 ~EB-166 ~EB-394 ~H7801 ~H7802 ~H7803 ~K26-SET05 ~N0050 ~N0051 ~N0056 ~N0117 ~N0120 ~X0101
    ~X0102 ~X0103 ~X0104 ~X0105 ~X0106 ~X0107 ~X0108 ~X0553 ~X0554 ~X0555 ~X0556 ~X5608 ~X5901 ~X5903 ~X6013
    ~X7400 ~X7413 ~X8067 TRIK-TIU-pecahan-istimewa-campuran-1 TRIK-TIU-pecahan-istimewa-campuran-10
    TRIK-TIU-pecahan-istimewa-campuran-11 TRIK-TIU-pecahan-istimewa-campuran-12
    TRIK-TIU-pecahan-istimewa-campuran-13 TRIK-TIU-pecahan-istimewa-campuran-14
    TRIK-TIU-pecahan-istimewa-campuran-15 TRIK-TIU-pecahan-istimewa-campuran-16
    TRIK-TIU-pecahan-istimewa-campuran-2 TRIK-TIU-pecahan-istimewa-campuran-3 TRIK-TIU-pecahan-istimewa-campuran-4
    TRIK-TIU-pecahan-istimewa-campuran-5 TRIK-TIU-pecahan-istimewa-campuran-6 TRIK-TIU-pecahan-istimewa-campuran-7
    TRIK-TIU-pecahan-istimewa-campuran-8 TRIK-TIU-pecahan-istimewa-campuran-9 TRIK-TIU-persen-bertingkat-1
    TRIK-TIU-persen-bertingkat-10 TRIK-TIU-persen-bertingkat-11 TRIK-TIU-persen-bertingkat-12
    TRIK-TIU-persen-bertingkat-13 TRIK-TIU-persen-bertingkat-14 TRIK-TIU-persen-bertingkat-15
    TRIK-TIU-persen-bertingkat-16 TRIK-TIU-persen-bertingkat-2 TRIK-TIU-persen-bertingkat-3
    TRIK-TIU-persen-bertingkat-4 TRIK-TIU-persen-bertingkat-5 TRIK-TIU-persen-bertingkat-6
    TRIK-TIU-persen-bertingkat-7 TRIK-TIU-persen-bertingkat-8 TRIK-TIU-persen-bertingkat-9 TRIK-TIU-tukar-persen-1
    TRIK-TIU-tukar-persen-10 TRIK-TIU-tukar-persen-11 TRIK-TIU-tukar-persen-12 TRIK-TIU-tukar-persen-13
    TRIK-TIU-tukar-persen-14 TRIK-TIU-tukar-persen-15 TRIK-TIU-tukar-persen-16 TRIK-TIU-tukar-persen-2
    TRIK-TIU-tukar-persen-3 TRIK-TIU-tukar-persen-4 TRIK-TIU-tukar-persen-5 TRIK-TIU-tukar-persen-6
    TRIK-TIU-tukar-persen-7 TRIK-TIU-tukar-persen-8 TRIK-TIU-tukar-persen-9
    akurat-2026-tiu-numerik-2026-12-buku-1-contoh akurat-2026-tiu-numerik-2026-12-penalaran-1-latihan
    tiu-hots-diskon-bertingkat-15
  `],
  ["tiu-berhitung-pertidaksamaan", "TIU", "berhitung", "Menguji batas dan nilai bulat pada pertidaksamaan", "pola-tiu-berhitung", null, `
    ~X3865 ~X3866 ~X3867 ~X3868
  `],
  ["tiu-berhitung-statistik", "TIU", "berhitung", "Mengolah rata-rata, median, atau frekuensi", "pola-tiu-berhitung", null, `
    ~EB-185 ~EB-191 ~EB-195 ~EB-201 ~EB-204 ~NEW-S01 ~NEW-S02 ~X3833 ~X3834 ~X3835 ~X3836 ~X3837 ~X3838 ~X3839
    ~X3840 ~X3841 ~X3842 ~X3843 ~X3844
  `],
  ["tiu-berhitung-teleskopik", "TIU", "berhitung", "Mencoret suku berurutan pada pecahan teleskopik", "pola-tiu-berhitung", null, `
    ~0015 ~H7805 ~H7806 TRIK-TIU-deret-teleskopik-1 TRIK-TIU-deret-teleskopik-10 TRIK-TIU-deret-teleskopik-11
    TRIK-TIU-deret-teleskopik-12 TRIK-TIU-deret-teleskopik-13 TRIK-TIU-deret-teleskopik-14
    TRIK-TIU-deret-teleskopik-15 TRIK-TIU-deret-teleskopik-16 TRIK-TIU-deret-teleskopik-2
    TRIK-TIU-deret-teleskopik-3 TRIK-TIU-deret-teleskopik-4 TRIK-TIU-deret-teleskopik-5
    TRIK-TIU-deret-teleskopik-6 TRIK-TIU-deret-teleskopik-7 TRIK-TIU-deret-teleskopik-8
    TRIK-TIU-deret-teleskopik-9
  `],
  ["tiu-cerita-bunga", "TIU", "cerita", "Hitungan bunga dan pertumbuhan saldo", "pola-tiu-cerita", null, `
    ~0181 ~EB-186 ~EB-189 ~EB-337 ~EB-342 ~EB-349 ~EB-354 ~EB-356 ~EB-374 ~EB-96 ~X0421 ~X0422 ~X0423 ~X0424
    TRIK-TIU-bunga-untung-bruto-1 TRIK-TIU-bunga-untung-bruto-10 TRIK-TIU-bunga-untung-bruto-11
    TRIK-TIU-bunga-untung-bruto-12 TRIK-TIU-bunga-untung-bruto-13 TRIK-TIU-bunga-untung-bruto-14
    TRIK-TIU-bunga-untung-bruto-15 TRIK-TIU-bunga-untung-bruto-16 TRIK-TIU-bunga-untung-bruto-2
    TRIK-TIU-bunga-untung-bruto-3 TRIK-TIU-bunga-untung-bruto-4 TRIK-TIU-bunga-untung-bruto-5
    TRIK-TIU-bunga-untung-bruto-6 TRIK-TIU-bunga-untung-bruto-7 TRIK-TIU-bunga-untung-bruto-8
    TRIK-TIU-bunga-untung-bruto-9
  `],
  ["tiu-cerita-jarak-kecepatan", "TIU", "cerita", "Jarak, kecepatan, dan waktu perjalanan", "pola-tiu-cerita", null, `
    ~0141 ~EB-344 ~EB-350 ~EB-353 ~EB-89 ~N0060 ~V8032 ~V8033 ~V8034 ~X0373 ~X0374 ~X0375 ~X0376 ~X0549 ~X0550
    ~X0551 ~X0552 ~X3895 ~X3896 ~X3897 ~X3898 ~X7405
  `],
  ["tiu-cerita-rasio-sepadan", "TIU", "cerita", "Menyusun rasio yang senilai atau bertingkat", "pola-tiu-cerita", null, `
    ~EB-338 ~EB-345 ~EB-355 ~EB-TBL-1 ~EB-TBL-2 ~X0405 ~X0406 ~X0407 ~X0408 ~X7403 ~X8081
  `],
  ["tiu-cerita-tabel-opsi", "TIU", "cerita", "Menguji pilihan dari tabel, syarat, dan batas", "pola-tiu-cerita", null, `
    ~K26-OPT01 ~K26-OPT02 ~K26-OPT03 ~K26-OPT04 ~K26-OPT05 ~K26-OPT06 ~K26-OPT07 ~K26-OPT08 ~K26-OPT09 ~K26-OPT10
  `],
  ["tiu-cerita-total-sisa", "TIU", "cerita", "Menyusun hitungan dari jumlah, selisih, dan sisa", "pola-tiu-cerita", null, `
    ~EB-109 ~EB-371 ~EB-373 ~EB-87 ~EB-94 ~X0358 ~X8074 ~X8083 akurat-2026-tiu-numerik-2026-12-buku-4-contoh
    akurat-2026-tiu-numerik-2026-12-penalaran-4-latihan
  `],
  ["tiu-cerita-ukuran-bangun", "TIU", "cerita", "Ukuran, luas, atau volume dalam soal cerita", "pola-tiu-cerita", null, `
    ~EB-162 ~EB-347 ~EB-351 ~EB-352 ~EB-375 ~EB-83
  `],
  ["tiu-deret-geometri", `
    ~0039 ~0044 ~0049 ~0064 ~0074 ~0084 ~0089 ~0094 ~0099 ~0104 ~EB-225 ~EB-312 ~EB-320 ~EB-328 ~EB-336 ~N0028
    ~N0029 ~UKUR-05 ~UKUR-15 ~V8003 ~X3853 ~X3854 ~X3855 ~X3856
  `],
  ["tiu-deret-jumlah-aritmetika", "TIU", "deret", "Menjumlah suku deret aritmetika", "pola-tiu-deret", null, `
    ~X0647 ~X3849 ~X3850 ~X3851 ~X3852
  `],
  ["tiu-deret-jumlah-ke-suku", "TIU", "deret", "Mencari satu suku dari selisih dua jumlah", "pola-tiu-deret", null, `
    ~X7415
  `],
  ["tiu-deret-kubik", `
    ~EB-314
  `],
  ["tiu-deret-rumus-indeks", "TIU", "deret", "Menghitung suku dengan indeks dan rumus eksplisit", "pola-tiu-deret", null, `
    ~0038 ~0043 ~0048 ~0052 ~0053 ~0057 ~0058 ~0063 ~0067 ~0068 ~0072 ~0073 ~0078 ~0082 ~0083 ~0088 ~0093 ~0098
    ~0103 ~UKUR-02 ~UKUR-06 ~UKUR-12 ~UKUR-14 ~UKUR-16 ~V8022 ~X0643 ~X0644 ~X0645 ~X0646 ~X0648
  `],
  ["tiu-deret-selisih-antar-suku", "TIU", "deret", "Menelusuri perubahan antar suku berurutan", "pola-tiu-deret", null, `
    EBOOK-MATERI-EBOOK-2026-TIU-NUMERIK-Q1 ~0152 ~EB-210 ~EB-214 ~EB-218 ~EB-222 ~EB-226 ~EB-230 ~EB-309 ~EB-313
    ~EB-317 ~EB-321 ~EB-325 ~EB-329 ~EB-333 ~N0025 ~N0026 ~N0027 ~N0036 ~N0038 ~UKUR-07 ~UKUR-08 ~UKUR-11 ~X0513
    ~X0514 ~X0515 ~X0516 ~X3857 ~X3858 ~X3859 ~X3860 ~X7408 TRIK-TIU-deret-pasangan-1 TRIK-TIU-deret-pasangan-10
    TRIK-TIU-deret-pasangan-11 TRIK-TIU-deret-pasangan-12 TRIK-TIU-deret-pasangan-13 TRIK-TIU-deret-pasangan-14
    TRIK-TIU-deret-pasangan-15 TRIK-TIU-deret-pasangan-16 TRIK-TIU-deret-pasangan-2 TRIK-TIU-deret-pasangan-3
    TRIK-TIU-deret-pasangan-4 TRIK-TIU-deret-pasangan-5 TRIK-TIU-deret-pasangan-6 TRIK-TIU-deret-pasangan-7
    TRIK-TIU-deret-pasangan-8 TRIK-TIU-deret-pasangan-9
  `],
  ["tiu-deret-tabel-baris-kolom", "TIU", "deret", "Menurunkan hubungan angka dari baris dan kolom", "pola-tiu-deret", null, `
    ~K26-DRT01 ~K26-DRT02 ~K26-DRT04
  `],
  ["tiu-induktif-batas-klaim", "TIU", "induktif", "Menilai klaim dari hasil pengamatan", "pola-tiu-induktif", null, `
    EBOOK-MATERI-EBOOK-2026-TIU-VERBAL-Q1 EBOOK-MATERI-EBOOK-2026-TIU-VERBAL-Q4 ~EB-146 ~EB-149 ~EB-154 ~EB-155
    ~EB-158 ~EB-379 ~EB-380 ~EB-382 ~EB-383 ~EB-384 ~EB-396 ~EB-IND-10 ~EB-IND-18 ~EB-IND-19 ~EB-IND-4 ~K26-INDU01
    ~K26-INDU07 ~K26-INDU10 ~K26-INDU11 ~K26-INDU14 ~K26-INDU16 ~K26-INDU21 ~K26-INDU24 ~K26-INDU28 ~K26-INDU30
    ~K26-INDU32 ~K26-INDU34 ~K26-INDU36 ~N0019 ~N0020 ~X9702
  `],
  ["tiu-induktif-memperkuat", "TIU", "induktif", "Memilih bukti yang menguatkan argumen", "pola-tiu-induktif", null, `
    EBOOK-MATERI-EBOOK-2026-TIU-VERBAL-Q3 ~CAD26-005 ~EB-IND-1 ~EB-IND-13 ~EB-IND-17 ~EB-IND-21 ~EB-IND-5
    ~EB-IND-9 ~K26-INDU04 ~K26-INDU09 ~K26-INDU13 ~K26-INDU18 ~K26-INDU23 ~K26-INDU29 ~K26-INDU33 ~K26-INDU38
    akurat-2026-tiu-verbal-2026-12-buku-2-contoh
  `],
  ["tiu-induktif-memperlemah", "TIU", "induktif", "Memilih bukti yang melemahkan argumen", "pola-tiu-induktif", null, `
    EBOOK-MATERI-EBOOK-2026-TIU-VERBAL-Q2 EBOOK-MATERI-EBOOK-2026-TIU-VERBAL-Q5 ~CAD26-004 ~EB-IND-11 ~EB-IND-14
    ~EB-IND-16 ~EB-IND-20 ~EB-IND-3 ~EB-IND-6 ~EB-IND-8 ~K26-INDU03 ~K26-INDU06 ~K26-INDU08 ~K26-INDU12
    ~K26-INDU15 ~K26-INDU17 ~K26-INDU20 ~K26-INDU22 ~K26-INDU25 ~K26-INDU27 ~K26-INDU31 ~K26-INDU35 ~K26-INDU37
    ~K26-INDU40 ~X0036 akurat-2026-tiu-verbal-2026-12-penalaran-2-latihan
  `],
  ["tiu-matriks-berkembang", "TIU", "matriks", "Perubahan jumlah atau ukuran unsur dari sel ke sel", "tiu-figural-kasus-v25", "Matriks gambar", `
    ~X5616 ~X5617 ~X5618 ~X8087
  `],
  ["tiu-matriks-rotasi-atribut", `
    ~CAD26-030 ~CAD26-031 ~X5613 ~X6018 ~X8094 ~X9710
  `],
  ["tiu-pola-analitis-cocok", `
    ~EB-130 ~EB-84 ~EB-ANA-11 ~N0015 ~X0041 ~X7420
  `],
  ["tiu-pola-analitis-jarak", `
    ~0012 ~CAD26-007 ~EB-286 ~EB-287 ~EB-288 ~EB-289 ~EB-291 ~EB-292 ~EB-403 ~EB-404 ~EB-416 ~EB-418 ~EB-420
    ~EB-421 ~EB-422 ~EB-435 ~EB-85 ~EB-ANA-10 ~EB-ANA-14 ~EB-ANA-5 ~EB-ANA-6 ~EB-ANA-9 ~ULANG-2 ~ULANG-3 ~X0040
    ~X0125 ~X0128 ~X8013 ~X8016 akurat-2026-tiu-verbal-2026-12-buku-3-contoh
    akurat-2026-tiu-verbal-2026-12-penalaran-3-latihan
  `],
  ["tiu-pola-analitis-lingkaran", `
    ~0009 ~EB-ANA-3 ~X6002 ~X6602 tiu-hots-analitis-bundar-12
  `],
  ["tiu-pola-analitis-tiga-data-jadwal-tugas", `
    ~EB-ANA-1
  `],
  ["tiu-pola-analitis-tim", `
    ~CAD26-009 ~EB-276 ~EB-277 ~EB-293 ~EB-294 ~EB-295 ~EB-296 ~EB-297 ~EB-427 ~EB-428 ~EB-429 ~EB-ANA-13
    ~EB-ANA-7 ~X6001 ~X6003 ~X6004 ~X6005 ~X6006 ~X6605 ~X6606 ~X8017 ~X8022
  `],
  ["tiu-pola-analitis-urutan", `
    ~0185 ~EB-116 ~EB-137 ~EB-140 ~EB-290 ~EB-417 ~EB-419 ~EB-434 ~EB-ANA-2 ~N0013 ~ULANG-1 ~X0126 ~X0127 ~X6603
    ~X8014 ~X8015 ~X8020
  `],
  ["tiu-pola-analogi-cermin-datar", `
    ~X5829 akurat-2026-tiu-figural-2026-12-buku-2-contoh
  `],
  ["tiu-pola-analogi-jumlah-bentuk", `
    ~X5819
  `],
  ["tiu-pola-analogi-lapis-dua", `
    ~CAD26-028 ~X5817 ~X5824 ~X5826 ~X8103
  `],
  ["tiu-pola-berhitung-dua-perkalian", `
    ~K26-SET01 ~K26-SET02 ~K26-SET03 ~K26-SET04
  `],
  ["tiu-pola-berhitung-fpb", `
    TRIK-TIU-coret-tiga-1 TRIK-TIU-coret-tiga-10 TRIK-TIU-coret-tiga-11 TRIK-TIU-coret-tiga-12
    TRIK-TIU-coret-tiga-13 TRIK-TIU-coret-tiga-14 TRIK-TIU-coret-tiga-15 TRIK-TIU-coret-tiga-16
    TRIK-TIU-coret-tiga-2 TRIK-TIU-coret-tiga-3 TRIK-TIU-coret-tiga-4 TRIK-TIU-coret-tiga-5 TRIK-TIU-coret-tiga-6
    TRIK-TIU-coret-tiga-7 TRIK-TIU-coret-tiga-8 TRIK-TIU-coret-tiga-9
  `],
  ["tiu-pola-berhitung-kpk", `
    ~X6012 TRIK-TIU-persamaan-pecahan-1 TRIK-TIU-persamaan-pecahan-10 TRIK-TIU-persamaan-pecahan-11
    TRIK-TIU-persamaan-pecahan-12 TRIK-TIU-persamaan-pecahan-13 TRIK-TIU-persamaan-pecahan-14
    TRIK-TIU-persamaan-pecahan-15 TRIK-TIU-persamaan-pecahan-16 TRIK-TIU-persamaan-pecahan-2
    TRIK-TIU-persamaan-pecahan-3 TRIK-TIU-persamaan-pecahan-4 TRIK-TIU-persamaan-pecahan-5
    TRIK-TIU-persamaan-pecahan-6 TRIK-TIU-persamaan-pecahan-7 TRIK-TIU-persamaan-pecahan-8
    TRIK-TIU-persamaan-pecahan-9
  `],
  ["tiu-pola-berhitung-pangkat-sama", `
    ~EB-173 ~EB-174 ~EB-500 ~HC02 TRIK-TIU-digit-satuan-pangkat-1 TRIK-TIU-digit-satuan-pangkat-10
    TRIK-TIU-digit-satuan-pangkat-11 TRIK-TIU-digit-satuan-pangkat-12 TRIK-TIU-digit-satuan-pangkat-13
    TRIK-TIU-digit-satuan-pangkat-14 TRIK-TIU-digit-satuan-pangkat-15 TRIK-TIU-digit-satuan-pangkat-16
    TRIK-TIU-digit-satuan-pangkat-2 TRIK-TIU-digit-satuan-pangkat-3 TRIK-TIU-digit-satuan-pangkat-4
    TRIK-TIU-digit-satuan-pangkat-5 TRIK-TIU-digit-satuan-pangkat-6 TRIK-TIU-digit-satuan-pangkat-7
    TRIK-TIU-digit-satuan-pangkat-8 TRIK-TIU-digit-satuan-pangkat-9 TRIK-TIU-pangkat-sekutu-1
    TRIK-TIU-pangkat-sekutu-10 TRIK-TIU-pangkat-sekutu-11 TRIK-TIU-pangkat-sekutu-12 TRIK-TIU-pangkat-sekutu-13
    TRIK-TIU-pangkat-sekutu-14 TRIK-TIU-pangkat-sekutu-15 TRIK-TIU-pangkat-sekutu-16 TRIK-TIU-pangkat-sekutu-2
    TRIK-TIU-pangkat-sekutu-3 TRIK-TIU-pangkat-sekutu-4 TRIK-TIU-pangkat-sekutu-5 TRIK-TIU-pangkat-sekutu-6
    TRIK-TIU-pangkat-sekutu-7 TRIK-TIU-pangkat-sekutu-8 TRIK-TIU-pangkat-sekutu-9 TRIK-TIU-persamaan-eksponen-1
    TRIK-TIU-persamaan-eksponen-10 TRIK-TIU-persamaan-eksponen-11 TRIK-TIU-persamaan-eksponen-12
    TRIK-TIU-persamaan-eksponen-13 TRIK-TIU-persamaan-eksponen-14 TRIK-TIU-persamaan-eksponen-15
    TRIK-TIU-persamaan-eksponen-16 TRIK-TIU-persamaan-eksponen-2 TRIK-TIU-persamaan-eksponen-3
    TRIK-TIU-persamaan-eksponen-4 TRIK-TIU-persamaan-eksponen-5 TRIK-TIU-persamaan-eksponen-6
    TRIK-TIU-persamaan-eksponen-7 TRIK-TIU-persamaan-eksponen-8 TRIK-TIU-persamaan-eksponen-9
  `],
  ["tiu-pola-berhitung-pecahan-campuran", `
    ~CAD26-012 ~CAD26-013 ~EB-171 ~EB-182 ~EB-387 ~EB-88 ~EB-TBL-3 ~N0054 ~N0055 ~N0057 ~N0121 ~X3869 ~X3870
    ~X3871 ~X3872 ~X5904 ~X9704 TRIK-TIU-bagi-empat-1 TRIK-TIU-bagi-empat-10 TRIK-TIU-bagi-empat-11
    TRIK-TIU-bagi-empat-12 TRIK-TIU-bagi-empat-13 TRIK-TIU-bagi-empat-14 TRIK-TIU-bagi-empat-15
    TRIK-TIU-bagi-empat-16 TRIK-TIU-bagi-empat-2 TRIK-TIU-bagi-empat-3 TRIK-TIU-bagi-empat-4 TRIK-TIU-bagi-empat-5
    TRIK-TIU-bagi-empat-6 TRIK-TIU-bagi-empat-7 TRIK-TIU-bagi-empat-8 TRIK-TIU-bagi-empat-9
    TRIK-TIU-kuadrat-ekor-lima-1 TRIK-TIU-kuadrat-ekor-lima-10 TRIK-TIU-kuadrat-ekor-lima-11
    TRIK-TIU-kuadrat-ekor-lima-12 TRIK-TIU-kuadrat-ekor-lima-13 TRIK-TIU-kuadrat-ekor-lima-14
    TRIK-TIU-kuadrat-ekor-lima-15 TRIK-TIU-kuadrat-ekor-lima-16 TRIK-TIU-kuadrat-ekor-lima-2
    TRIK-TIU-kuadrat-ekor-lima-3 TRIK-TIU-kuadrat-ekor-lima-4 TRIK-TIU-kuadrat-ekor-lima-5
    TRIK-TIU-kuadrat-ekor-lima-6 TRIK-TIU-kuadrat-ekor-lima-7 TRIK-TIU-kuadrat-ekor-lima-8
    TRIK-TIU-kuadrat-ekor-lima-9 TRIK-TIU-lengkapi-ribuan-1 TRIK-TIU-lengkapi-ribuan-10
    TRIK-TIU-lengkapi-ribuan-11 TRIK-TIU-lengkapi-ribuan-12 TRIK-TIU-lengkapi-ribuan-13
    TRIK-TIU-lengkapi-ribuan-14 TRIK-TIU-lengkapi-ribuan-15 TRIK-TIU-lengkapi-ribuan-16 TRIK-TIU-lengkapi-ribuan-2
    TRIK-TIU-lengkapi-ribuan-3 TRIK-TIU-lengkapi-ribuan-4 TRIK-TIU-lengkapi-ribuan-5 TRIK-TIU-lengkapi-ribuan-6
    TRIK-TIU-lengkapi-ribuan-7 TRIK-TIU-lengkapi-ribuan-8 TRIK-TIU-lengkapi-ribuan-9 TRIK-TIU-pecahan-bertingkat-1
    TRIK-TIU-pecahan-bertingkat-10 TRIK-TIU-pecahan-bertingkat-11 TRIK-TIU-pecahan-bertingkat-12
    TRIK-TIU-pecahan-bertingkat-13 TRIK-TIU-pecahan-bertingkat-14 TRIK-TIU-pecahan-bertingkat-15
    TRIK-TIU-pecahan-bertingkat-16 TRIK-TIU-pecahan-bertingkat-2 TRIK-TIU-pecahan-bertingkat-3
    TRIK-TIU-pecahan-bertingkat-4 TRIK-TIU-pecahan-bertingkat-5 TRIK-TIU-pecahan-bertingkat-6
    TRIK-TIU-pecahan-bertingkat-7 TRIK-TIU-pecahan-bertingkat-8 TRIK-TIU-pecahan-bertingkat-9
    TRIK-TIU-perkalian-domino-1 TRIK-TIU-perkalian-domino-10 TRIK-TIU-perkalian-domino-11
    TRIK-TIU-perkalian-domino-12 TRIK-TIU-perkalian-domino-13 TRIK-TIU-perkalian-domino-14
    TRIK-TIU-perkalian-domino-15 TRIK-TIU-perkalian-domino-16 TRIK-TIU-perkalian-domino-2
    TRIK-TIU-perkalian-domino-3 TRIK-TIU-perkalian-domino-4 TRIK-TIU-perkalian-domino-5
    TRIK-TIU-perkalian-domino-6 TRIK-TIU-perkalian-domino-7 TRIK-TIU-perkalian-domino-8
    TRIK-TIU-perkalian-domino-9 TRIK-TIU-pinjam-1 TRIK-TIU-pinjam-10 TRIK-TIU-pinjam-11 TRIK-TIU-pinjam-12
    TRIK-TIU-pinjam-13 TRIK-TIU-pinjam-14 TRIK-TIU-pinjam-15 TRIK-TIU-pinjam-16 TRIK-TIU-pinjam-2
    TRIK-TIU-pinjam-3 TRIK-TIU-pinjam-4 TRIK-TIU-pinjam-5 TRIK-TIU-pinjam-6 TRIK-TIU-pinjam-7 TRIK-TIU-pinjam-8
    TRIK-TIU-pinjam-9 TRIK-TIU-tiga-penyebut-1 TRIK-TIU-tiga-penyebut-10 TRIK-TIU-tiga-penyebut-11
    TRIK-TIU-tiga-penyebut-12 TRIK-TIU-tiga-penyebut-13 TRIK-TIU-tiga-penyebut-14 TRIK-TIU-tiga-penyebut-15
    TRIK-TIU-tiga-penyebut-16 TRIK-TIU-tiga-penyebut-2 TRIK-TIU-tiga-penyebut-3 TRIK-TIU-tiga-penyebut-4
    TRIK-TIU-tiga-penyebut-5 TRIK-TIU-tiga-penyebut-6 TRIK-TIU-tiga-penyebut-7 TRIK-TIU-tiga-penyebut-8
    TRIK-TIU-tiga-penyebut-9
  `],
  ["tiu-pola-berhitung-radikal-sejenis", `
    ~CAD26-011 ~EB-163 ~EB-175 ~EB-176 ~EB-177 ~EB-178 ~HC01 ~X6011 ~X8069 TRIK-TIU-akar-dua-bentuk-1
    TRIK-TIU-akar-dua-bentuk-10 TRIK-TIU-akar-dua-bentuk-11 TRIK-TIU-akar-dua-bentuk-12
    TRIK-TIU-akar-dua-bentuk-13 TRIK-TIU-akar-dua-bentuk-14 TRIK-TIU-akar-dua-bentuk-15
    TRIK-TIU-akar-dua-bentuk-16 TRIK-TIU-akar-dua-bentuk-2 TRIK-TIU-akar-dua-bentuk-3 TRIK-TIU-akar-dua-bentuk-4
    TRIK-TIU-akar-dua-bentuk-5 TRIK-TIU-akar-dua-bentuk-6 TRIK-TIU-akar-dua-bentuk-7 TRIK-TIU-akar-dua-bentuk-8
    TRIK-TIU-akar-dua-bentuk-9 TRIK-TIU-akar-kuadrat-ribuan-1 TRIK-TIU-akar-kuadrat-ribuan-10
    TRIK-TIU-akar-kuadrat-ribuan-11 TRIK-TIU-akar-kuadrat-ribuan-12 TRIK-TIU-akar-kuadrat-ribuan-13
    TRIK-TIU-akar-kuadrat-ribuan-14 TRIK-TIU-akar-kuadrat-ribuan-15 TRIK-TIU-akar-kuadrat-ribuan-16
    TRIK-TIU-akar-kuadrat-ribuan-2 TRIK-TIU-akar-kuadrat-ribuan-3 TRIK-TIU-akar-kuadrat-ribuan-4
    TRIK-TIU-akar-kuadrat-ribuan-5 TRIK-TIU-akar-kuadrat-ribuan-6 TRIK-TIU-akar-kuadrat-ribuan-7
    TRIK-TIU-akar-kuadrat-ribuan-8 TRIK-TIU-akar-kuadrat-ribuan-9 TRIK-TIU-akar-kubik-ribuan-1
    TRIK-TIU-akar-kubik-ribuan-10 TRIK-TIU-akar-kubik-ribuan-11 TRIK-TIU-akar-kubik-ribuan-12
    TRIK-TIU-akar-kubik-ribuan-13 TRIK-TIU-akar-kubik-ribuan-14 TRIK-TIU-akar-kubik-ribuan-15
    TRIK-TIU-akar-kubik-ribuan-16 TRIK-TIU-akar-kubik-ribuan-2 TRIK-TIU-akar-kubik-ribuan-3
    TRIK-TIU-akar-kubik-ribuan-4 TRIK-TIU-akar-kubik-ribuan-5 TRIK-TIU-akar-kubik-ribuan-6
    TRIK-TIU-akar-kubik-ribuan-7 TRIK-TIU-akar-kubik-ribuan-8 TRIK-TIU-akar-kubik-ribuan-9
    TRIK-TIU-akar-pecahan-sejenis-1 TRIK-TIU-akar-pecahan-sejenis-10 TRIK-TIU-akar-pecahan-sejenis-11
    TRIK-TIU-akar-pecahan-sejenis-12 TRIK-TIU-akar-pecahan-sejenis-13 TRIK-TIU-akar-pecahan-sejenis-14
    TRIK-TIU-akar-pecahan-sejenis-15 TRIK-TIU-akar-pecahan-sejenis-16 TRIK-TIU-akar-pecahan-sejenis-2
    TRIK-TIU-akar-pecahan-sejenis-3 TRIK-TIU-akar-pecahan-sejenis-4 TRIK-TIU-akar-pecahan-sejenis-5
    TRIK-TIU-akar-pecahan-sejenis-6 TRIK-TIU-akar-pecahan-sejenis-7 TRIK-TIU-akar-pecahan-sejenis-8
    TRIK-TIU-akar-pecahan-sejenis-9 TRIK-TIU-akar-selisih-1 TRIK-TIU-akar-selisih-10 TRIK-TIU-akar-selisih-11
    TRIK-TIU-akar-selisih-12 TRIK-TIU-akar-selisih-13 TRIK-TIU-akar-selisih-14 TRIK-TIU-akar-selisih-15
    TRIK-TIU-akar-selisih-16 TRIK-TIU-akar-selisih-2 TRIK-TIU-akar-selisih-3 TRIK-TIU-akar-selisih-4
    TRIK-TIU-akar-selisih-5 TRIK-TIU-akar-selisih-6 TRIK-TIU-akar-selisih-7 TRIK-TIU-akar-selisih-8
    TRIK-TIU-akar-selisih-9 TRIK-TIU-akar-tak-terhingga-1 TRIK-TIU-akar-tak-terhingga-10
    TRIK-TIU-akar-tak-terhingga-11 TRIK-TIU-akar-tak-terhingga-12 TRIK-TIU-akar-tak-terhingga-13
    TRIK-TIU-akar-tak-terhingga-14 TRIK-TIU-akar-tak-terhingga-15 TRIK-TIU-akar-tak-terhingga-16
    TRIK-TIU-akar-tak-terhingga-2 TRIK-TIU-akar-tak-terhingga-3 TRIK-TIU-akar-tak-terhingga-4
    TRIK-TIU-akar-tak-terhingga-5 TRIK-TIU-akar-tak-terhingga-6 TRIK-TIU-akar-tak-terhingga-7
    TRIK-TIU-akar-tak-terhingga-8 TRIK-TIU-akar-tak-terhingga-9 TRIK-TIU-akar-tiga-lapis-1
    TRIK-TIU-akar-tiga-lapis-10 TRIK-TIU-akar-tiga-lapis-11 TRIK-TIU-akar-tiga-lapis-12
    TRIK-TIU-akar-tiga-lapis-13 TRIK-TIU-akar-tiga-lapis-14 TRIK-TIU-akar-tiga-lapis-15
    TRIK-TIU-akar-tiga-lapis-16 TRIK-TIU-akar-tiga-lapis-2 TRIK-TIU-akar-tiga-lapis-3 TRIK-TIU-akar-tiga-lapis-4
    TRIK-TIU-akar-tiga-lapis-5 TRIK-TIU-akar-tiga-lapis-6 TRIK-TIU-akar-tiga-lapis-7 TRIK-TIU-akar-tiga-lapis-8
    TRIK-TIU-akar-tiga-lapis-9 TRIK-TIU-rasio-akar-kuadrat-1 TRIK-TIU-rasio-akar-kuadrat-10
    TRIK-TIU-rasio-akar-kuadrat-11 TRIK-TIU-rasio-akar-kuadrat-12 TRIK-TIU-rasio-akar-kuadrat-13
    TRIK-TIU-rasio-akar-kuadrat-14 TRIK-TIU-rasio-akar-kuadrat-15 TRIK-TIU-rasio-akar-kuadrat-16
    TRIK-TIU-rasio-akar-kuadrat-2 TRIK-TIU-rasio-akar-kuadrat-3 TRIK-TIU-rasio-akar-kuadrat-4
    TRIK-TIU-rasio-akar-kuadrat-5 TRIK-TIU-rasio-akar-kuadrat-6 TRIK-TIU-rasio-akar-kuadrat-7
    TRIK-TIU-rasio-akar-kuadrat-8 TRIK-TIU-rasio-akar-kuadrat-9
  `],
  ["tiu-pola-berhitung-rasionalisasi", `
    TRIK-TIU-sekawan-pecahan-1 TRIK-TIU-sekawan-pecahan-10 TRIK-TIU-sekawan-pecahan-11 TRIK-TIU-sekawan-pecahan-12
    TRIK-TIU-sekawan-pecahan-13 TRIK-TIU-sekawan-pecahan-14 TRIK-TIU-sekawan-pecahan-15
    TRIK-TIU-sekawan-pecahan-16 TRIK-TIU-sekawan-pecahan-2 TRIK-TIU-sekawan-pecahan-3 TRIK-TIU-sekawan-pecahan-4
    TRIK-TIU-sekawan-pecahan-5 TRIK-TIU-sekawan-pecahan-6 TRIK-TIU-sekawan-pecahan-7 TRIK-TIU-sekawan-pecahan-8
    TRIK-TIU-sekawan-pecahan-9
  `],
  ["tiu-pola-berhitung-selisih-kuadrat", `
    ~0014 ~CAD26-010 ~HC03 TRIK-TIU-cari-a-1 TRIK-TIU-cari-a-10 TRIK-TIU-cari-a-11 TRIK-TIU-cari-a-12
    TRIK-TIU-cari-a-13 TRIK-TIU-cari-a-14 TRIK-TIU-cari-a-15 TRIK-TIU-cari-a-16 TRIK-TIU-cari-a-2
    TRIK-TIU-cari-a-3 TRIK-TIU-cari-a-4 TRIK-TIU-cari-a-5 TRIK-TIU-cari-a-6 TRIK-TIU-cari-a-7 TRIK-TIU-cari-a-8
    TRIK-TIU-cari-a-9 TRIK-TIU-selisih-kuadrat-besar-1 TRIK-TIU-selisih-kuadrat-besar-10
    TRIK-TIU-selisih-kuadrat-besar-11 TRIK-TIU-selisih-kuadrat-besar-12 TRIK-TIU-selisih-kuadrat-besar-13
    TRIK-TIU-selisih-kuadrat-besar-14 TRIK-TIU-selisih-kuadrat-besar-15 TRIK-TIU-selisih-kuadrat-besar-16
    TRIK-TIU-selisih-kuadrat-besar-2 TRIK-TIU-selisih-kuadrat-besar-3 TRIK-TIU-selisih-kuadrat-besar-4
    TRIK-TIU-selisih-kuadrat-besar-5 TRIK-TIU-selisih-kuadrat-besar-6 TRIK-TIU-selisih-kuadrat-besar-7
    TRIK-TIU-selisih-kuadrat-besar-8 TRIK-TIU-selisih-kuadrat-besar-9
  `],
  ["tiu-pola-cerita-campuran", `
    ~CAD26-023 ~EB-341 ~N0063 ~V8037 ~X0113 ~X0114 ~X0115 ~X7412 ~X8078 tiu-hots-campuran-dagang-08
  `],
  ["tiu-pola-cerita-kerja-bertahap", `
    ~0028 ~0107 ~0117 ~0127 ~0137 ~0147 ~0157 ~0167 ~0177 ~0187 ~EB-164 ~EB-370 ~V8027 ~X0117 ~X0118 ~X0119 ~X0120
    ~X0545 ~X0546 ~X0547 ~X0548 ~X6610 ~X7402 TRIK-TIU-perbandingan-pekerja-1 TRIK-TIU-perbandingan-pekerja-10
    TRIK-TIU-perbandingan-pekerja-11 TRIK-TIU-perbandingan-pekerja-12 TRIK-TIU-perbandingan-pekerja-13
    TRIK-TIU-perbandingan-pekerja-14 TRIK-TIU-perbandingan-pekerja-15 TRIK-TIU-perbandingan-pekerja-16
    TRIK-TIU-perbandingan-pekerja-2 TRIK-TIU-perbandingan-pekerja-3 TRIK-TIU-perbandingan-pekerja-4
    TRIK-TIU-perbandingan-pekerja-5 TRIK-TIU-perbandingan-pekerja-6 TRIK-TIU-perbandingan-pekerja-7
    TRIK-TIU-perbandingan-pekerja-8 TRIK-TIU-perbandingan-pekerja-9
  `],
  ["tiu-pola-cerita-lanjutan-dua-paket-harga", `
    ~X0417 ~X0418 ~X0419 ~X0420
  `],
  ["tiu-pola-cerita-lanjutan-isi-pipa-neto", `
    LQ-V80-CERITA-TIP1 ~V8035 ~V8036 ~X3891 ~X3892 ~X3893 ~X3894 ~X7411 ~X8084 tiu-hots-tabel-keran-05
  `],
  ["tiu-pola-cerita-lanjutan-markup-rabat", `
    ~0031 ~0115 ~0125 ~0140 ~0150 ~0170 ~0190 ~CAD26-022 ~EB-192 ~EB-197 ~EB-339 ~EB-340 ~EB-343 ~EB-348 ~EB-358
    ~EB-359 ~EB-360 ~EB-361 ~EB-362 ~EB-363 ~EB-364 ~EB-365 ~EB-366 ~EB-369 ~EB-372 ~EB-376 ~EB-378 ~EB-93 ~N0061
    ~V8038 ~V8039 ~V8040 ~X0109 ~X0110 ~X0112 ~X5610 ~X8079 TRIK-TIU-persen-terbalik-1 TRIK-TIU-persen-terbalik-10
    TRIK-TIU-persen-terbalik-11 TRIK-TIU-persen-terbalik-12 TRIK-TIU-persen-terbalik-13
    TRIK-TIU-persen-terbalik-14 TRIK-TIU-persen-terbalik-15 TRIK-TIU-persen-terbalik-16 TRIK-TIU-persen-terbalik-2
    TRIK-TIU-persen-terbalik-3 TRIK-TIU-persen-terbalik-4 TRIK-TIU-persen-terbalik-5 TRIK-TIU-persen-terbalik-6
    TRIK-TIU-persen-terbalik-7 TRIK-TIU-persen-terbalik-8 TRIK-TIU-persen-terbalik-9
  `],
  ["tiu-pola-cerita-lanjutan-papasan-terlambat", `
    LQ-V80-CERITA-TIP2 ~0030 ~0108 ~0118 ~0128 ~0138 ~0148 ~0158 ~0173 ~0183 ~N0065 ~N0123 ~X8077
  `],
  ["tiu-pola-cerita-lanjutan-target-setelah-jeda", `
    ~0027 ~0106 ~0116 ~0126 ~0136 ~0146 ~0156 ~0166 ~0176 ~0186 ~V8028 ~X8075 tiu-hots-pekerja-henti-14
  `],
  ["tiu-pola-cerita-lanjutan-tepat-dua-kelompok", `
    ~0112 ~0151 ~0161 ~CAD26-021 ~EB-126 ~EB-183 ~EB-188 ~EB-346 ~EB-357 ~EB-97 ~H7815 ~H7816 ~H7817 ~N0058 ~N0066
    ~N0122 ~ULANG-4 ~ULANG-5 ~ULANG-6 ~V8023 ~V8024 ~V8026 ~V8029 ~X0014 ~X0015 ~X0024 ~X0111 ~X0137 ~X0138 ~X0139
    ~X0140 ~X3887 ~X3888 ~X3889 ~X3890 ~X7406 ~X8082 ~X9707 TRIK-TIU-kerja-bersama-bocor-1
    TRIK-TIU-kerja-bersama-bocor-10 TRIK-TIU-kerja-bersama-bocor-11 TRIK-TIU-kerja-bersama-bocor-12
    TRIK-TIU-kerja-bersama-bocor-13 TRIK-TIU-kerja-bersama-bocor-14 TRIK-TIU-kerja-bersama-bocor-15
    TRIK-TIU-kerja-bersama-bocor-16 TRIK-TIU-kerja-bersama-bocor-17 TRIK-TIU-kerja-bersama-bocor-18
    TRIK-TIU-kerja-bersama-bocor-2 TRIK-TIU-kerja-bersama-bocor-3 TRIK-TIU-kerja-bersama-bocor-4
    TRIK-TIU-kerja-bersama-bocor-5 TRIK-TIU-kerja-bersama-bocor-6 TRIK-TIU-kerja-bersama-bocor-7
    TRIK-TIU-kerja-bersama-bocor-8 TRIK-TIU-kerja-bersama-bocor-9
  `],
  ["tiu-pola-cerita-menyusul", `
    ~V8025 ~X8076 TRIK-TIU-kecepatan-papasan-pp-1 TRIK-TIU-kecepatan-papasan-pp-10
    TRIK-TIU-kecepatan-papasan-pp-11 TRIK-TIU-kecepatan-papasan-pp-12 TRIK-TIU-kecepatan-papasan-pp-13
    TRIK-TIU-kecepatan-papasan-pp-14 TRIK-TIU-kecepatan-papasan-pp-15 TRIK-TIU-kecepatan-papasan-pp-16
    TRIK-TIU-kecepatan-papasan-pp-17 TRIK-TIU-kecepatan-papasan-pp-18 TRIK-TIU-kecepatan-papasan-pp-19
    TRIK-TIU-kecepatan-papasan-pp-2 TRIK-TIU-kecepatan-papasan-pp-20 TRIK-TIU-kecepatan-papasan-pp-3
    TRIK-TIU-kecepatan-papasan-pp-4 TRIK-TIU-kecepatan-papasan-pp-5 TRIK-TIU-kecepatan-papasan-pp-6
    TRIK-TIU-kecepatan-papasan-pp-7 TRIK-TIU-kecepatan-papasan-pp-8 TRIK-TIU-kecepatan-papasan-pp-9
  `],
  ["tiu-pola-cerita-persen-bertahap", `
    ~0111 ~EB-205 ~EB-367 ~EB-368 ~EB-389 ~EB-395 ~N0064 ~X3899 ~X3900 ~X3901 ~X3902 tiu-hots-grafik-pemda-03
  `],
  ["tiu-pola-cerita-rasio-usia", `
    LQ-V80-CERITA-TIP3 ~0121 ~EB-180 ~H7814 ~N0059 ~N0124 ~V8030 ~V8031 ~X5612 ~X8085
  `],
  ["tiu-pola-cerita-rata-tertimbang", `
    ~0029 ~0109 ~0114 ~0119 ~0124 ~0129 ~0131 ~0134 ~0139 ~0144 ~0149 ~0159 ~0164 ~0169 ~0174 ~0179 ~0184 ~0189
    ~EB-181 ~N0062 ~X0116 ~X5611 ~X7401 ~X8080 TRIK-TIU-rata-rata-alligasi-1 TRIK-TIU-rata-rata-alligasi-10
    TRIK-TIU-rata-rata-alligasi-11 TRIK-TIU-rata-rata-alligasi-12 TRIK-TIU-rata-rata-alligasi-13
    TRIK-TIU-rata-rata-alligasi-14 TRIK-TIU-rata-rata-alligasi-15 TRIK-TIU-rata-rata-alligasi-16
    TRIK-TIU-rata-rata-alligasi-2 TRIK-TIU-rata-rata-alligasi-3 TRIK-TIU-rata-rata-alligasi-4
    TRIK-TIU-rata-rata-alligasi-5 TRIK-TIU-rata-rata-alligasi-6 TRIK-TIU-rata-rata-alligasi-7
    TRIK-TIU-rata-rata-alligasi-8 TRIK-TIU-rata-rata-alligasi-9
  `],
  ["tiu-pola-cerita-skala", `
    ~0171
  `],
  ["tiu-pola-deret-beda", `
    ~CAD26-014 ~CAD26-017 ~EB-213 ~EB-221 ~EB-229 ~EB-308 ~EB-316 ~EB-324 ~EB-332 ~UKUR-01 ~UKUR-09 ~X0658 ~X3845
    ~X3846 ~X3847 ~X3848
  `],
  ["tiu-pola-deret-dua-pendahulu", `
    LQ-V80-DERET-TIP3 ~0021 ~0040 ~0045 ~0050 ~0055 ~0065 ~0070 ~0075 ~0080 ~0090 ~0095 ~0100 ~EB-208 ~EB-216
    ~EB-224 ~EB-232 ~EB-311 ~EB-327 ~EB-335 ~N0037 ~V8004 ~V8015 ~X0501 ~X0502 ~X0503 ~X0504
  `],
  ["tiu-pola-deret-kuadrat-koreksi", `
    ~EB-215 ~EB-223 ~EB-231 ~EB-306 ~EB-310 ~EB-318 ~EB-319 ~EB-326 ~EB-334 ~N0035
  `],
  ["tiu-pola-deret-selang", `
    LQ-V80-DERET-TIP2 ~0020 ~CAD26-015 ~EB-211 ~EB-212 ~EB-219 ~EB-220 ~EB-227 ~EB-228 ~EB-305 ~EB-307 ~EB-315
    ~EB-322 ~EB-323 ~EB-330 ~EB-331 ~N0033 ~N0034 ~UKUR-10 ~V8011 ~X0509 ~X0510 ~X0511 ~X0512 ~X7409
    akurat-2026-tiu-numerik-2026-12-buku-2-contoh akurat-2026-tiu-numerik-2026-12-penalaran-2-latihan
  `],
  ["tiu-pola-deret-selisih-bertingkat", `
    LQ-V80-DERET-TIP1 ~0018 ~0046 ~0051 ~0061 ~0066 ~0071 ~0096 ~0142 ~N0030 ~N0031 ~N0032 ~X0435 ~X0436
  `],
  ["tiu-pola-deret-siklus", `
    ~CAD26-016 ~UKUR-03 ~UKUR-04 ~UKUR-13 ~X0505 ~X0506 ~X0507 ~X0508
  `],
  ["tiu-pola-induktif-dua-hasil", `
    ~EB-381 ~EB-IND-15
  `],
  ["tiu-pola-induktif-pengganggu", `
    ~CAD26-006 ~EB-160 ~EB-161 ~EB-IND-7 ~K26-INDU02 ~K26-INDU05 ~K26-INDU19 ~K26-INDU26 ~K26-INDU39 ~X0038
  `],
  ["tiu-pola-induktif-sampel", `
    ~EB-304 ~EB-IND-12 ~EB-IND-2
  `],
  ["tiu-pola-logika-lanjutan-jadwal-pasti", `
    ~0011 ~0130 ~CAD26-008 ~EB-143 ~EB-273 ~EB-278 ~EB-279 ~EB-282 ~EB-283 ~EB-284 ~EB-285 ~EB-423 ~EB-430 ~EB-431
    ~EB-432 ~EB-433 ~EB-ANA-12 ~EB-ANA-16 ~N0014 ~X6601 ~X7418 ~X8019 ~X9703
  `],
  ["tiu-pola-logika-lanjutan-negasi-ada", `
    ~EB-453 ~N0107 ~X0012 ~X0124 ~X3883
  `],
  ["tiu-pola-logika-lanjutan-syarat-hanya-jika", `
    ~N0110 ~X0530
  `],
  ["tiu-pola-matriks-baris-kolom", `
    EBOOK-MATERI-FIG-Q4 ~CAD26-029 ~X8090 ~X8095 akurat-2026-tiu-figural-2026-12-buku-3-contoh
  `],
  ["tiu-pola-matriks-intersection", `
    akurat-2026-tiu-figural-2026-12-penalaran-3-latihan
  `],
  ["tiu-pola-matriks-jumlah", `
    EBOOK-MATERI-FIG-Q5 ~X6616
  `],
  ["tiu-pola-matriks-union", `
    ~X5614 ~X5615
  `],
  ["tiu-pola-matriks-xor", `
    ~X6017 ~X6615
  `],
  ["tiu-pola-numerik-terapan-lanjutan-operator", `
    ~X8072
  `],
  ["tiu-pola-numerik-terapan-lanjutan-pakan", `
    ~EB-100 ~EB-101 ~EB-102 ~EB-501 ~EB-519 ~EB-98 ~EB-99
  `],
  ["tiu-pola-perbandingan-kali-silang", `
    ~0198 ~0204 ~0213 ~0216 ~0219 ~0222 ~0231 ~0237 ~0243 ~0249 ~0252 ~0264
  `],
  ["tiu-pola-perbandingan-tanda-belum-pasti", `
    ~CAD26-020 ~N0126 ~NEW-W02 ~X6015 ~X6608 ~X8048 TRIK-TIU-perbandingan-p-q-cepat-17
    TRIK-TIU-perbandingan-p-q-cepat-18 tiu-hots-perbandingan-kuadrat-06
  `],
  ["tiu-pola-serial-jumlah", `
    ~X8102
  `],
  ["tiu-pola-serial-putar-tetap", `
    ~CAD26-025 ~X5835 ~X6617 akurat-2026-tiu-figural-2026-12-buku-1-contoh
    akurat-2026-tiu-figural-2026-12-penalaran-1-latihan
  `],
  ["tiu-pola-serial-sudut", `
    ~X5831 ~X5837 ~X6020 ~X7422 ~X8098 ~X8100 ~X9708
  `],
  ["tiu-pola-serial-warna-arah", `
    ~CAD26-024 ~X5834 ~X7421 ~X8096 ~X8099 ~X8101
  `],
  ["tiu-pola-silogisme-atau", `
    ~X3885 ~X3886
  `],
  ["tiu-pola-silogisme-ekuivalensi", `
    ~X0529 ~X0531 ~X0532
  `],
  ["tiu-pola-silogisme-invers", `
    ~N0104
  `],
  ["tiu-pola-silogisme-irisan-belum-pasti", `
    ~EB-243 ~EB-447 ~EB-452 ~N0101 ~X0007
  `],
  ["tiu-pola-silogisme-konvers", `
    ~EB-301 ~N0105 ~X0001 ~X3879 ~X3880
  `],
  ["tiu-pola-silogisme-negasi-semua", `
    ~0110 ~N0106 ~X0123
  `],
  ["tiu-pola-silogisme-ponens", `
    ~0005 ~0275 ~X3873 ~X3874
  `],
  ["tiu-pola-silogisme-rantai", `
    ~EB-242 ~EB-261 ~EB-271 ~EB-439 ~N0109 ~X3877
  `],
  ["tiu-pola-silogisme-sebagian", `
    ~0163 ~EB-110 ~EB-135 ~EB-136 ~EB-138 ~EB-249 ~EB-253 ~EB-256 ~EB-267 ~EB-407 ~EB-411 ~EB-438 ~EB-445 ~EB-454
    ~EB-457 ~EB-461 ~EB-464 ~EB-467 ~EB-470 ~EB-473 ~EB-64 ~EB-75 ~EB-91 ~N0007 ~N0012 ~X8011
    akurat-2026-tiu-verbal-2026-12-buku-1-contoh
  `],
  ["tiu-pola-silogisme-sebagian-negatif", `
    ~0007 ~EB-245 ~EB-248 ~EB-250 ~EB-436 ~EB-459 ~EB-468 ~EB-471 ~N0008 ~N0009 ~N0102 ~N0112 ~X0003 ~X0004 ~X0121
    ~X8002 ~X9701
  `],
  ["tiu-pola-silogisme-semua", `
    ~EB-237 ~EB-440 ~EB-441 ~EB-448 ~EB-450
  `],
  ["tiu-pola-silogisme-terpisah", `
    ~0269 ~CAD26-002 ~EB-412 ~EB-455 ~EB-80 ~N0111 ~X0002 ~X7416 tiu-hots-silogisme-negasi-11
  `],
  ["tiu-pola-silogisme-tollens", `
    ~0008 ~0120 ~0178 ~0267 ~0273 ~CAD26-001 ~N0010 ~N0103 ~N0108 ~X0005 ~X0009 ~X0011 ~X0039 ~X0122 ~X3875 ~X3876
    ~X3881 ~X6010 ~X7417 akurat-2026-tiu-verbal-2026-12-penalaran-1-latihan
  `],
  ["tiu-serial-dua-jarum", `
    ~X5839
  `],
  ["tiu-serial-kuadran-dan-arsiran", `
    EBOOK-MATERI-FIG-Q1
  `],
  ["tiu-serial-lapisan-bertambah", "TIU", "serial", "Menambah lapisan dari dalam ke luar", "tiu-figural-kasus-v25", "Serial gambar", `
    ~X5838
  `],
  ["tiu-serial-rotasi-dan-jumlah", "TIU", "serial", "Rotasi disertai perubahan jumlah unsur", "tiu-figural-kasus-v25", "Serial gambar", `
    ~CAD26-026 ~X5832 ~X5840 ~X8097
  `],
  ["tiu-serial-sisi-bertambah", `
    ~X5833 ~X5836
  `],
  ["tiu-silogisme-anggota-kelompok", "TIU", "silogisme", "Menentukan keanggotaan dari premis umum", "pola-tiu-silogisme", null, `
    ~EB-111 ~EB-251 ~EB-443 ~EB-444 ~EB-449 ~EB-456 ~EB-463 ~EB-465 ~EB-466 ~EB-69 ~X0006 ~X6611
  `],
  ["tiu-silogisme-syarat-kasus", "TIU", "silogisme", "Menguji terpenuhi atau tidaknya syarat", "pola-tiu-silogisme", null, `
    ~CAD26-003 ~EB-118 ~EB-132 ~EB-133 ~EB-165 ~EB-167 ~EB-169 ~EB-244 ~EB-246 ~EB-247 ~EB-259 ~EB-265 ~EB-270
    ~EB-406 ~EB-410 ~EB-413 ~EB-442 ~EB-446 ~EB-458 ~EB-462 ~EB-90 ~EB-92 ~N0011 ~X0008 ~X0010 ~X0037
  `],
  ["tiu-silogisme-tiga-premis", "TIU", "silogisme", "Rantai kuantor dengan tiga premis", "pola-tiu-silogisme", null, `
    ~X0013 ~X0525 ~X0526 ~X0527 ~X0528
  `],
  ["tkp-akses", `
    EBOOK-POLA-EBOOK-2026-TKP-PELAYANAN-3-QZ INTI-tkp-kisi-terbaru-v36-akses LQ-TKPPEL-TIP-1 ~0001 ~0003 ~0006
    ~EB-144 ~EB-581 ~EB-583 ~X0003 ~X5602 ~X5603 ~X6002 ~X6601 ~X6602 ~X6901 ~X7546 ~X7548 ~X8002 ~X8006 ~X8014
    akurat-2026-tkp-pelayanan-2026-12-penalaran-2-latihan tkp-hots-disabilitas-akses-07
  `],
  ["tkp-akses-data", `
    ~EB-261 ~K26-TK04 ~K26-TK08 ~K26-TK16 ~K26-TK24 ~X7519 ~X7560
  `],
  ["tkp-antrean", `
    INTI-tkp-tren-terbaru-2026-krisis LQ-TKPPEL-TIP-3 ~0004 ~0036 ~CAD26-001 ~CAD26-003 ~CAD26-005 ~CAD26-006
    ~EB-119 ~EB-153 ~EB-221 ~EB-265 ~EB-543 ~EB-592 ~EB-808 ~X6003 ~X7547 ~X8005 ~X8008 ~X8010 ~X8018 ~X9701
    akurat-2026-tkp-pelayanan-2026-12-buku-2-contoh akurat-2026-tkp-pelayanan-2026-12-penalaran-1-latihan
    tkp-hots-medsos-komplain-01 tkp-hots-pungli-oknum-11
  `],
  ["tkp-bahan", `
    EBOOK-MATERI-EBOOK-2026-TKP-PROFESIONAL-Q1 ~EB-165 ~EB-167 ~EB-223 ~EB-242 ~EB-293 ~EB-318 ~EB-343 ~EB-367
    ~EB-399 ~EB-402 ~EB-461 ~EB-469 ~EB-504 ~EB-526 ~EB-528 ~EB-532 ~EB-534 ~EB-538 ~EB-539 ~EB-554 ~EB-683
    ~EB-754 ~EB-774 ~X6013 ~X6910 ~X8071 ~X8073 ~X8082 ~X8088 akurat-2026-tkp-profesional-2026-12-buku-2-contoh
  `],
  ["tkp-bahasa", `
    EBOOK-MATERI-EBOOK-2026-TKP-SOSBUD-Q3 EBOOK-MATERI-EBOOK-2026-TKP-SOSBUD-Q4 ~0016 ~0018 ~CAD26-017 ~EB-159
    ~EB-699 ~EB-717 ~EB-SOS-1 ~EB-SOS-12 ~EB-SOS-17 ~EB-SOS-19 ~EB-SOS-20 ~EB-SOS-6 ~EB-SOS-7 ~K26-SB03 ~K26-SB05
    ~K26-SB09 ~K26-SB13 ~K26-SB15 ~K26-SB17 ~X6008 ~X7514 ~X8036 ~X8039 ~X8049
    akurat-2026-tkp-sosbud-2026-12-buku-2-contoh tkp-hots-penempatan-daerah-3t-14
  `],
  ["tkp-batas", `
    MATERI-akurat-skd-2026-2026-12-penalaran-4 ~CAD26-012 ~EB-123 ~EB-130 ~NEW-L01 ~X5901 ~X8009 ~X8016
  `],
  ["tkp-benturan", `
    ~0027 ~EB-136 ~EB-171 ~EB-233 ~EB-301 ~EB-314 ~EB-340 ~EB-368 ~EB-411 ~EB-506 ~EB-519 ~EB-595 ~EB-660 ~EB-679
    ~EB-760 ~EB-763 tkp-hots-mutasi-baru-08
  `],
  ["tkp-ejekan", `
    ~CAD26-018 ~K26-SB11 ~K26-SB18 ~K26-SB20 ~K26-SB21 ~K26-SB22 ~K26-SB23 ~X6906 ~X7409 ~X7555 ~X8042 ~X8047
    akurat-2026-tkp-sosbud-2026-12-penalaran-3-latihan
  `],
  ["tkp-forum", `
    EBOOK-MATERI-EBOOK-2026-TKP-SOSBUD-Q5 ~0013 ~0015 ~EB-101 ~EB-SOS-2 ~EB-SOS-8 ~K26-SB01 ~K26-SB02 ~K26-SB07
    ~X6607 ~X6608 ~X7557 ~X8040 akurat-2026-tkp-sosbud-2026-12-penalaran-1-latihan tkp-hots-adat-vs-sop-06
  `],
  ["tkp-ganda", `
    ~X7559
  `],
  ["tkp-isu", `
    EBOOK-POLA-EBOOK-2026-TKP-ANTIRADIKALISME-2-EX EBOOK-POLA-EBOOK-2026-TKP-ANTIRADIKALISME-2-QZ ~0041 ~EB-126
    ~EB-ANT-1 ~EB-ANT-14 ~EB-ANT-17 ~EB-ANT-25 ~EB-ANT-31 ~EB-ANT-42 ~EB-ANT-45 ~EB-ANT-48 ~EB-ANT-7 ~K26-R02
    ~K26-R03 ~K26-R10 ~K26-R12 ~K26-R19 ~K26-R23 ~K26-R29 ~UKUR-05 ~UKUR-07 ~UKUR-09 ~UKUR-13 ~X6015 ~X6912 ~X7537
    ~X7563 ~X8089 ~X8090 ~X8092 ~X8093 ~X8094 ~X8095 ~X8097 ~X8098 ~X8099 ~X8101 ~X8102 ~X8103 ~X8104 ~X8105
    ~X9706
  `],
  ["tkp-kapasitas", `
    ~0011 ~EB-238 ~EB-239 ~EB-247 ~EB-250 ~EB-254 ~EB-255 ~EB-292 ~EB-384 ~EB-394 ~EB-424 ~EB-542 ~EB-561 ~EB-567
    ~EB-575 ~EB-704 ~X6903 ~X7407 ~X7553 ~X8019 ~X8024 ~X8031 akurat-2026-tkp-jejaring-2026-12-buku-3-contoh
    akurat-2026-tkp-jejaring-2026-12-penalaran-2-latihan
  `],
  ["tkp-keluhan", `
    EBOOK-MATERI-EBOOK-2026-TKP-PELAYANAN-Q4 EBOOK-MATERI-EBOOK-2026-TKP-PELAYANAN-Q5
    EBOOK-POLA-EBOOK-2026-TKP-PELAYANAN-3-EX ~0002 ~0005 ~EB-106 ~EB-112 ~EB-129 ~EB-143 ~EB-215 ~EB-585 ~EB-600
    ~EB-630 ~EB-793 ~EB-810 ~X7549 ~X7551 ~X8001
  `],
  ["tkp-keselamatan", `
    ~0031 ~EB-124 ~EB-125 ~EB-ANT-18 ~EB-ANT-28 ~EB-ANT-40 ~K26-R04 ~K26-R13 ~K26-R24 ~UKUR-11 ~X7405
    akurat-2026-tkp-antiradikalisme-2026-12-buku-2-contoh akurat-2026-tkp-antiradikalisme-2026-12-buku-3-contoh
  `],
  ["tkp-label", `
    EBOOK-MATERI-EBOOK-2026-TKP-ANTIRADIKALISME-Q5 ~0033 ~EB-ANT-2 ~EB-ANT-27 ~EB-ANT-36 ~EB-ANT-49 ~EB-ANT-5
    ~K26-R05 ~K26-R07 ~K26-R17 ~UKUR-02 ~UKUR-08 ~UKUR-10 ~X5616 ~X5906 ~X7540 ~X7543
  `],
  ["tkp-materi", `
    EBOOK-MATERI-EBOOK-2026-TKP-ANTIRADIKALISME-Q2 EBOOK-MATERI-EBOOK-2026-TKP-ANTIRADIKALISME-Q3 ~0032 ~CAD26-027
    ~EB-222 ~EB-ANT-11 ~EB-ANT-12 ~EB-ANT-13 ~EB-ANT-15 ~EB-ANT-19 ~EB-ANT-20 ~EB-ANT-3 ~EB-ANT-38 ~EB-ANT-4
    ~EB-ANT-53 ~EB-ANT-8 ~K26-R01 ~K26-R08 ~K26-R21 ~K26-R22 ~K26-R27 ~K26-R28 ~UKUR-01 ~UKUR-04 ~X6616 ~X6618
    ~X7539 ~X7542 ~X7544 ~X7545
  `],
  ["tkp-mitra", `
    EBOOK-MATERI-EBOOK-2026-TKP-JEJARING-Q2 EBOOK-MATERI-EBOOK-2026-TKP-JEJARING-Q3
    EBOOK-MATERI-EBOOK-2026-TKP-JEJARING-Q4 EBOOK-MATERI-EBOOK-2026-TKP-JEJARING-Q5
    INTI-tkp-kisi-terbaru-v36-antarunit ~0007 ~0008 ~0010 ~EB-141 ~EB-166 ~EB-170 ~EB-172 ~EB-174 ~EB-177 ~EB-179
    ~EB-188 ~EB-194 ~EB-202 ~EB-206 ~EB-207 ~EB-230 ~EB-232 ~EB-236 ~EB-263 ~EB-312 ~EB-313 ~EB-316 ~EB-322
    ~EB-323 ~EB-336 ~EB-341 ~EB-356 ~EB-359 ~EB-361 ~EB-364 ~EB-375 ~EB-383 ~EB-386 ~EB-393 ~EB-409 ~EB-415
    ~EB-417 ~EB-418 ~EB-419 ~EB-422 ~EB-431 ~EB-434 ~EB-438 ~EB-439 ~EB-472 ~EB-477 ~EB-482 ~EB-485 ~EB-486
    ~EB-495 ~EB-512 ~EB-514 ~EB-515 ~EB-522 ~EB-527 ~EB-547 ~EB-562 ~EB-586 ~EB-599 ~EB-606 ~EB-611 ~EB-627
    ~EB-631 ~EB-633 ~EB-653 ~EB-658 ~EB-682 ~EB-684 ~EB-685 ~EB-688 ~EB-694 ~EB-698 ~EB-701 ~EB-702 ~EB-707
    ~EB-714 ~EB-715 ~EB-718 ~EB-719 ~EB-721 ~EB-736 ~EB-738 ~EB-759 ~EB-768 ~EB-769 ~EB-789 ~X5609 ~X5610 ~X5908
    ~X6606 ~X7401 ~X7503 ~X7508 ~X7554 ~X8025 ~X8027 ~X8029 ~X8030 ~X8033
    akurat-2026-tkp-jejaring-2026-12-buku-2-contoh akurat-2026-tkp-jejaring-2026-12-penalaran-1-latihan
    akurat-2026-tkp-jejaring-2026-12-penalaran-3-latihan
  `],
  ["tkp-nama", `
    EBOOK-MATERI-EBOOK-2026-TKP-SOSBUD-Q2 ~EB-173 ~EB-SOS-23 ~EB-SOS-4
  `],
  ["tkp-paksaan", `
    ~0035 ~CAD26-025 ~CAD26-026 ~EB-ANT-24 ~EB-ANT-29 ~EB-ANT-30 ~EB-ANT-52 ~EB-ANT-6 ~K26-R09 ~K26-R14 ~K26-R20
    ~K26-R25 ~K26-R26 ~X6014 ~X7538 ~X8091 ~X8096 ~X8100
    akurat-2026-tkp-antiradikalisme-2026-12-penalaran-1-latihan
    akurat-2026-tkp-antiradikalisme-2026-12-penalaran-3-latihan
  `],
  ["tkp-pelayanan-kebutuhan-warga", "TKP", "pelayanan", "Menjelaskan layanan dan menuntaskan kebutuhan warga", "tkp-pelayanan-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TKP-PELAYANAN-Q2 EBOOK-MATERI-EBOOK-2026-TKP-PELAYANAN-Q3
    EBOOK-MATERI-EBOOK-SKD-2026-Q1 INTI-tkp-pelayanan-lengkap-adil INTI-tkp-ultra-hots-v60-krisis ~0054 ~0126
    ~EB-109 ~EB-110 ~EB-111 ~EB-122 ~EB-131 ~EB-140 ~EB-145 ~EB-146 ~EB-149 ~EB-162 ~EB-163 ~EB-186 ~EB-203
    ~EB-204 ~EB-209 ~EB-216 ~EB-234 ~EB-259 ~EB-273 ~EB-274 ~EB-285 ~EB-295 ~EB-296 ~EB-297 ~EB-317 ~EB-351
    ~EB-388 ~EB-576 ~EB-584 ~EB-587 ~EB-588 ~EB-589 ~EB-590 ~EB-591 ~EB-593 ~EB-594 ~EB-596 ~EB-601 ~EB-602
    ~EB-603 ~EB-607 ~EB-608 ~EB-621 ~EB-624 ~EB-674 ~EB-710 ~EB-726 ~EB-751 ~EB-795 ~EB-805 ~EB-811 ~EB-812
    ~EB-813 ~EB-815 ~EB-822 ~X5601 ~X5604 ~X8013 ~X8015 ~X8017 akurat-2026-tkp-pelayanan-2026-12-buku-3-contoh
  `],
  ["tkp-penghubung", `
    EBOOK-MATERI-EBOOK-2026-TKP-JEJARING-Q1 ~0012 ~0037 ~CAD26-015 ~EB-142 ~EB-183 ~EB-248 ~EB-269 ~EB-277 ~EB-287
    ~EB-311 ~EB-334 ~EB-337 ~EB-352 ~EB-366 ~EB-372 ~EB-376 ~EB-407 ~EB-413 ~EB-425 ~EB-500 ~EB-505 ~EB-564
    ~EB-614 ~EB-616 ~EB-626 ~EB-629 ~EB-634 ~EB-708 ~EB-711 ~EB-712 ~EB-732 ~EB-753 ~EB-765 ~EB-772 ~X5611 ~X6004
    ~X6005 ~X6605 ~X7414 ~X7506 ~X7507 ~X7509 ~X7552 ~X8020 ~X8021 ~X8022 ~X8023 ~X8028 ~X8035
    akurat-2026-tkp-jejaring-2026-12-buku-1-contoh
  `],
  ["tkp-peran", `
    ~CAD26-014 ~EB-210 ~EB-286 ~X7502 ~X7504 ~X7505 ~X8034 ~X9702 tkp-hots-lintas-opd-05
  `],
  ["tkp-pesan", `
    ~0020 ~K26-TK06 ~X9709
  `],
  ["tkp-pesan-benci", `
    EBOOK-MATERI-EBOOK-2026-TKP-ANTIRADIKALISME-Q4 ~0030 ~EB-127 ~EB-ANT-16 ~EB-ANT-26 ~EB-ANT-34 ~EB-ANT-50
    ~UKUR-03 ~X6911 ~X7541
  `],
  ["tkp-profesionalisme-inisiatif", "TKP", "profesionalisme", "Mengambil inisiatif dan menilai batas bantuan", "tkp-profesional-lengkap", null, `
    ~EB-189 ~EB-253 ~EB-298 ~EB-299 ~EB-307 ~EB-389 ~EB-391 ~EB-475 ~EB-493 ~EB-553 ~EB-555 ~EB-571 ~EB-573
    ~EB-597 ~EB-604 ~EB-605 ~EB-724 ~EB-739 ~EB-747 ~EB-762 ~EB-806
  `],
  ["tkp-profesionalisme-kendali-diri", "TKP", "profesionalisme", "Mengendalikan respons saat gagal atau tertekan", "tkp-profesional-lengkap", null, `
    ~EB-178 ~EB-306 ~EB-310 ~EB-645 ~EB-651 ~EB-652 ~EB-670 ~X8078
  `],
  ["tkp-profesionalisme-kepatuhan", "TKP", "profesionalisme", "Menanggapi aturan dan keputusan dengan tertib", "tkp-profesional-lengkap", null, `
    ~EB-190 ~EB-192 ~EB-196 ~EB-309 ~EB-319 ~EB-358 ~EB-370 ~EB-414 ~EB-447 ~EB-456 ~EB-498 ~EB-517 ~EB-541
    ~EB-565 ~EB-644 ~EB-687 ~EB-716 ~EB-818 akurat-2026-tkp-profesional-2026-12-penalaran-3-latihan
  `],
  ["tkp-profesionalisme-kerahasiaan", "TKP", "profesionalisme", "Menjaga kerahasiaan sebelum informasi boleh dibagikan", "tkp-profesional-lengkap", null, `
    ~EB-420 ~EB-492 ~X7534 ~X8079
  `],
  ["tkp-profesionalisme-pengembangan", "TKP", "profesionalisme", "Belajar, menerima umpan balik, dan menjaga mutu kerja", "tkp-profesional-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TKP-PROFESIONAL-Q3 EBOOK-MATERI-EBOOK-2026-TKP-PROFESIONAL-Q4 ~0029 ~EB-138 ~EB-148
    ~EB-155 ~EB-156 ~EB-168 ~EB-169 ~EB-175 ~EB-180 ~EB-181 ~EB-182 ~EB-185 ~EB-187 ~EB-191 ~EB-195 ~EB-197
    ~EB-198 ~EB-199 ~EB-201 ~EB-205 ~EB-213 ~EB-218 ~EB-219 ~EB-229 ~EB-237 ~EB-264 ~EB-272 ~EB-278 ~EB-288
    ~EB-289 ~EB-290 ~EB-294 ~EB-302 ~EB-304 ~EB-305 ~EB-315 ~EB-325 ~EB-327 ~EB-329 ~EB-330 ~EB-333 ~EB-335
    ~EB-338 ~EB-346 ~EB-347 ~EB-349 ~EB-350 ~EB-360 ~EB-369 ~EB-377 ~EB-381 ~EB-382 ~EB-387 ~EB-392 ~EB-395
    ~EB-396 ~EB-400 ~EB-403 ~EB-410 ~EB-412 ~EB-428 ~EB-430 ~EB-433 ~EB-440 ~EB-444 ~EB-450 ~EB-451 ~EB-452
    ~EB-454 ~EB-457 ~EB-458 ~EB-464 ~EB-466 ~EB-467 ~EB-471 ~EB-476 ~EB-484 ~EB-488 ~EB-491 ~EB-518 ~EB-520
    ~EB-521 ~EB-524 ~EB-525 ~EB-529 ~EB-530 ~EB-533 ~EB-535 ~EB-536 ~EB-537 ~EB-540 ~EB-545 ~EB-548 ~EB-550
    ~EB-552 ~EB-557 ~EB-566 ~EB-572 ~EB-579 ~EB-609 ~EB-612 ~EB-615 ~EB-617 ~EB-619 ~EB-635 ~EB-641 ~EB-643
    ~EB-646 ~EB-647 ~EB-648 ~EB-655 ~EB-657 ~EB-659 ~EB-661 ~EB-663 ~EB-664 ~EB-665 ~EB-666 ~EB-667 ~EB-673
    ~EB-675 ~EB-677 ~EB-689 ~EB-690 ~EB-693 ~EB-706 ~EB-713 ~EB-720 ~EB-723 ~EB-729 ~EB-730 ~EB-733 ~EB-735
    ~EB-737 ~EB-746 ~EB-748 ~EB-752 ~EB-755 ~EB-757 ~EB-758 ~EB-761 ~EB-764 ~EB-766 ~EB-767 ~EB-770 ~EB-771
    ~EB-773 ~EB-775 ~EB-817 ~X8074 ~X8075 akurat-2026-tkp-profesional-2026-12-buku-1-contoh
  `],
  ["tkp-profesionalisme-refleksi-pribadi", "TKP", "profesionalisme", "Menilai pilihan sikap dalam situasi pribadi", "tkp-profesional-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TKP-PROFESIONAL-Q5 ~EB-193 ~EB-212 ~EB-291 ~EB-300 ~EB-303 ~EB-308 ~EB-321 ~EB-324
    ~EB-326 ~EB-328 ~EB-339 ~EB-342 ~EB-344 ~EB-348 ~EB-353 ~EB-355 ~EB-363 ~EB-371 ~EB-380 ~EB-385 ~EB-390
    ~EB-397 ~EB-401 ~EB-404 ~EB-405 ~EB-416 ~EB-421 ~EB-423 ~EB-443 ~EB-445 ~EB-448 ~EB-449 ~EB-455 ~EB-465
    ~EB-468 ~EB-473 ~EB-480 ~EB-490 ~EB-494 ~EB-496 ~EB-499 ~EB-501 ~EB-502 ~EB-508 ~EB-509 ~EB-511 ~EB-513
    ~EB-523 ~EB-531 ~EB-544 ~EB-549 ~EB-551 ~EB-558 ~EB-559 ~EB-560 ~EB-563 ~EB-569 ~EB-570 ~EB-574 ~EB-577
    ~EB-580 ~EB-598 ~EB-610 ~EB-613 ~EB-618 ~EB-622 ~EB-623 ~EB-625 ~EB-628 ~EB-632 ~EB-637 ~EB-638 ~EB-640
    ~EB-642 ~EB-649 ~EB-654 ~EB-668 ~EB-669 ~EB-672 ~EB-686 ~EB-691 ~EB-703 ~EB-705 ~EB-727 ~EB-728 ~EB-741
    ~EB-742 ~EB-744 ~EB-745 ~EB-787 ~EB-794 ~EB-798 ~EB-799 ~EB-802 ~EB-814 ~EB-819 ~EB-821
  `],
  ["tkp-radikal-dialog-dan-pencegahan", "TKP", "antiradikalisme", "Dialog, pembinaan, dan pencegahan dini", "tkp-radikal-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TKP-ANTIRADIKALISME-Q1 INTI-tkp-radikal-lengkap-dialog ~0034 ~0095 ~EB-105 ~EB-ANT-10
    ~EB-ANT-21 ~EB-ANT-22 ~EB-ANT-23 ~EB-ANT-32 ~EB-ANT-33 ~EB-ANT-35 ~EB-ANT-37 ~EB-ANT-39 ~EB-ANT-41 ~EB-ANT-43
    ~EB-ANT-44 ~EB-ANT-46 ~EB-ANT-47 ~EB-ANT-51 ~EB-ANT-9 ~K26-R06 ~K26-R11 ~K26-R15 ~K26-R16 ~K26-R18 ~K26-R30
    ~UKUR-06 ~UKUR-12 ~UKUR-14 ~UKUR-15 ~X6617 ~X7411 ~X7564 akurat-2026-tkp-antiradikalisme-2026-12-buku-1-contoh
    akurat-2026-tkp-antiradikalisme-2026-12-penalaran-2-latihan tkp-hots-penolakan-simbol-negara-10
    tkp-hots-wa-intoleran-03
  `],
  ["tkp-rilis", `
    ~0039
  `],
  ["tkp-ringkasan", `
    EBOOK-MATERI-EBOOK-2026-TKP-TIK-Q1 EBOOK-MATERI-EBOOK-2026-TKP-TIK-Q2 EBOOK-MATERI-EBOOK-2026-TKP-TIK-Q3
    EBOOK-MATERI-EBOOK-2026-TKP-TIK-Q4 EBOOK-MATERI-EBOOK-2026-TKP-TIK-Q5 EBOOK-POLA-EBOOK-2026-TKP-TIK-2-EX
    EBOOK-POLA-EBOOK-2026-TKP-TIK-2-QZ ~0019 ~0021 ~0022 ~0309 ~CAD26-019 ~CAD26-020 ~CAD26-021 ~EB-113 ~EB-114
    ~EB-115 ~EB-116 ~EB-120 ~EB-152 ~EB-257 ~EB-258 ~EB-260 ~EB-279 ~EB-281 ~EB-283 ~EB-378 ~EB-408 ~EB-429
    ~EB-432 ~EB-503 ~EB-639 ~EB-662 ~EB-680 ~EB-776 ~EB-778 ~EB-781 ~EB-782 ~EB-783 ~EB-784 ~EB-786 ~EB-791
    ~EB-ADA-1 ~EB-ADA-10 ~EB-ADA-11 ~EB-ADA-12 ~EB-ADA-13 ~EB-ADA-14 ~EB-ADA-15 ~EB-ADA-16 ~EB-ADA-17 ~EB-ADA-18
    ~EB-ADA-19 ~EB-ADA-2 ~EB-ADA-20 ~EB-ADA-21 ~EB-ADA-22 ~EB-ADA-23 ~EB-ADA-24 ~EB-ADA-3 ~EB-ADA-4 ~EB-ADA-5
    ~EB-ADA-6 ~EB-ADA-7 ~EB-ADA-8 ~EB-ADA-9 ~K26-TK01 ~K26-TK02 ~K26-TK03 ~K26-TK05 ~K26-TK07 ~K26-TK09 ~K26-TK10
    ~K26-TK11 ~K26-TK12 ~K26-TK13 ~K26-TK14 ~K26-TK15 ~K26-TK17 ~K26-TK18 ~K26-TK19 ~K26-TK20 ~K26-TK21 ~K26-TK22
    ~K26-TK23 ~K26-TK25 ~X3861 ~X5612 ~X5613 ~X5904 ~X6009 ~X6010 ~X6610 ~X6611 ~X6612 ~X6907 ~X6908 ~X7403 ~X7410
    ~X7415 ~X7520 ~X7521 ~X7522 ~X7523 ~X7524 ~X7525 ~X7526 ~X7527 ~X7558 ~X8053 ~X8054 ~X8055 ~X8056 ~X8057
    ~X8058 ~X8059 ~X8060 ~X8061 ~X8062 ~X8063 ~X8064 ~X8065 ~X8066 ~X8067 ~X8068 ~X8069 ~X8070 ~X9704
    akurat-2026-tkp-tik-2026-12-buku-1-contoh akurat-2026-tkp-tik-2026-12-penalaran-2-latihan
    akurat-2026-tkp-tik-2026-12-penalaran-3-latihan tkp-hots-inovasi-otomatisasi-15 tkp-hots-phishing-dataleak-09
    tkp-hots-senior-resisten-02
  `],
  ["tkp-ruang", `
    EBOOK-POLA-EBOOK-2026-TKP-ANTIRADIKALISME-3-EX EBOOK-POLA-EBOOK-2026-TKP-ANTIRADIKALISME-3-QZ ~EB-266 ~EB-268
    ~EB-SOS-13 ~EB-SOS-14 ~EB-SOS-16 ~EB-SOS-21 ~EB-SOS-3 ~EB-SOS-9 ~K26-SB06 ~K26-SB10 ~K26-SB25 ~X5614 ~X5615
    ~X5903 ~X7515 ~X8043 ~X8044 ~X8046
  `],
  ["tkp-sengketa", `
    ~0009 ~EB-164 ~EB-270 ~EB-426 ~EB-709 ~X5905 ~X6006 ~X6904 ~X8026 ~X9708 tkp-hots-konflik-mentor-rekan-12
  `],
  ["tkp-serah", `
    ~0040 ~EB-252 ~EB-743
  `],
  ["tkp-sosbud-adaptasi-toleransi", "TKP", "sosial-budaya", "Menyesuaikan tindakan dengan adat dan keyakinan", "tkp-sosbud-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TKP-SOSBUD-Q1 EBOOK-POLA-EBOOK-2026-TKP-SOSBUD-3-EX ~0038 ~0062 ~EB-102 ~EB-107
    ~EB-108 ~EB-133 ~EB-135 ~EB-137 ~EB-139 ~EB-154 ~EB-157 ~EB-225 ~EB-240 ~EB-245 ~EB-249 ~EB-256 ~EB-275
    ~EB-280 ~EB-365 ~EB-437 ~EB-459 ~EB-650 ~EB-796 ~EB-800 ~EB-801 ~EB-804 ~EB-SOS-10 ~EB-SOS-18 ~EB-SOS-22
    ~K26-SB08 ~K26-SB12 ~X7510 ~X7511 ~X7512 ~X7513 ~X7518 ~X7556 ~X8037 ~X8038 ~X8048 ~X8050 ~X8052
    akurat-2026-tkp-sosbud-2026-12-buku-3-contoh
  `],
  ["tkp-status", `
    ~CAD26-007 ~CAD26-011 akurat-skd-2026-2026-12-buku-3-contoh
  `],
  ["tkp-syarat", `
    EBOOK-MATERI-EBOOK-2026-TKP-PELAYANAN-Q1 LQ-TKPPEL-TIP-2 MATERI-akurat-2026-tkp-pelayanan-2026-12-penalaran-1
    ~CAD26-002 ~CAD26-004 ~CAD26-008 ~CAD26-009 ~CAD26-010 ~EB-117 ~EB-118 ~EB-121 ~EB-128 ~EB-208 ~EB-214 ~EB-217
    ~EB-809 ~X5907 ~X6001 ~X6603 ~X6902 ~X7400 ~X7412 ~X7550 ~X8004 ~X8007 ~X8011 ~X8012 ~X9707
    akurat-2026-tkp-pelayanan-2026-12-buku-1-contoh akurat-2026-tkp-pelayanan-2026-12-penalaran-3-latihan
    akurat-skd-2026-2026-12-penalaran-3-latihan
  `],
  ["tkp-temuan", `
    EBOOK-MATERI-EBOOK-2026-TKP-PROFESIONAL-Q2 ~0024 ~0025 ~0026 ~CAD26-022 ~CAD26-023 ~CAD26-024 ~EB-161 ~EB-176
    ~EB-184 ~EB-211 ~EB-224 ~EB-227 ~EB-235 ~EB-243 ~EB-246 ~EB-251 ~EB-267 ~EB-271 ~EB-284 ~EB-331 ~EB-332
    ~EB-345 ~EB-406 ~EB-427 ~EB-435 ~EB-442 ~EB-446 ~EB-460 ~EB-462 ~EB-470 ~EB-478 ~EB-479 ~EB-481 ~EB-483
    ~EB-489 ~EB-516 ~EB-546 ~EB-582 ~EB-636 ~EB-656 ~EB-676 ~EB-678 ~EB-681 ~EB-695 ~EB-697 ~EB-700 ~EB-731
    ~EB-734 ~EB-740 ~EB-750 ~EB-785 ~EB-807 ~X5605 ~X5606 ~X5608 ~X5902 ~X6011 ~X6012 ~X6613 ~X6614 ~X6615 ~X7404
    ~X7413 ~X7528 ~X7530 ~X7531 ~X7532 ~X7533 ~X7535 ~X7536 ~X7561 ~X7562 ~X8072 ~X8076 ~X8077 ~X8080 ~X8081
    ~X8083 ~X8084 ~X8086 ~X9705 akurat-2026-tkp-profesional-2026-12-buku-3-contoh
    akurat-2026-tkp-profesional-2026-12-penalaran-1-latihan
    akurat-2026-tkp-profesional-2026-12-penalaran-2-latihan tkp-hots-deadline-integritas-04
  `],
  ["tkp-terlambat", `
    ~EB-220 ~EB-231 ~EB-244 ~EB-262 ~EB-276 ~EB-320 ~EB-354 ~EB-357 ~EB-362 ~EB-379 ~EB-441 ~EB-453 ~EB-463
    ~EB-474 ~EB-487 ~EB-507 ~EB-510 ~EB-556 ~EB-568 ~EB-578 ~EB-620 ~EB-692 ~EB-696 ~EB-722 ~EB-725 ~EB-756
    ~EB-797 ~X5607 ~X6909 ~X7408 ~X8087 tkp-hots-cuti-keadaan-darurat-13
  `],
  ["tkp-tik-adaptasi-alat", "TKP", "adaptasi-tik", "Mempelajari dan memilih alat digital sesuai kebutuhan", "tkp-tik-lengkap", null, `
    ~0023 ~EB-150 ~EB-151 ~EB-200 ~EB-228 ~EB-282 ~EB-373 ~EB-398 ~EB-497 ~EB-671 ~EB-749 ~EB-777 ~EB-779 ~EB-780
    ~EB-788 ~EB-790 ~EB-803 ~EB-816 ~EB-820 akurat-2026-tkp-tik-2026-12-buku-2-contoh
    akurat-2026-tkp-tik-2026-12-buku-3-contoh akurat-2026-tkp-tik-2026-12-penalaran-1-latihan
  `],
  ["tkp-titipan", `
    ~0028 ~EB-147 ~EB-160 ~EB-226 ~EB-374 ~X7529 ~X8085 ~X9710
  `],
  ["tkp-versi", `
    ~CAD26-013 ~X6604 ~X7501
  `],
  ["tkp-waktu", `
    EBOOK-POLA-EBOOK-2026-TKP-SOSBUD-3-QZ ~0014 ~0017 ~0284 ~CAD26-016 ~EB-134 ~EB-158 ~EB-436 ~EB-792 ~EB-SOS-11
    ~EB-SOS-15 ~EB-SOS-5 ~K26-SB04 ~K26-SB14 ~K26-SB16 ~K26-SB19 ~K26-SB24 ~X6007 ~X6609 ~X6905 ~X7402 ~X7516
    ~X7517 ~X8041 ~X8045 ~X8051 ~X9703 akurat-2026-tkp-sosbud-2026-12-buku-1-contoh
    akurat-2026-tkp-sosbud-2026-12-penalaran-2-latihan
  `],
  ["twk-bahasa-kalimat-efektif", "TWK", "bahasa", "Kalimat efektif dan hubungan antarkalimat", "twk-bahasa-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TWK-BAHASA-Q1 INTI-twk-bahasa-lengkap-efektif ~CAD26-013 ~EB-138 ~EB-140 ~EB-455
    ~EB-456 ~EB-529 ~K26-BI03 ~K26-BI07 ~K26-BI08 ~TERAP-efektif ~TERAP-paralel ~TERAP-urutan ~X5628 ~X5630 ~X6018
    ~X7407 ~X7411 ~X8093 ~X8095 ~X8103 TRIK-TWK-ejaan-10 TRIK-TWK-ejaan-12 TRIK-TWK-kalimat-efektif-1
    TRIK-TWK-kalimat-efektif-10 TRIK-TWK-kalimat-efektif-11 TRIK-TWK-kalimat-efektif-2 TRIK-TWK-kalimat-efektif-3
    TRIK-TWK-kalimat-efektif-4 TRIK-TWK-kalimat-efektif-5 TRIK-TWK-kalimat-efektif-6 TRIK-TWK-kalimat-efektif-7
    TRIK-TWK-kalimat-efektif-8 TRIK-TWK-kalimat-efektif-9 akurat-2026-twk-bahasa-2026-12-penalaran-2-latihan
    twk-hots-bahasa-eydv-10
  `],
  ["twk-bahasa-kedudukan", `
    INTI-twk-kisi-terbaru-v36-bahasa MATERI-akurat-2026-twk-bahasa-2026-12-penalaran-2
    MATERI-akurat-2026-twk-nasionalisme-2026-12-penalaran-2 ~0026 ~0030 ~0064 ~0096 ~0231 ~0237 ~0239 ~0246
    ~EB-523 ~N0037 ~N0038 ~N0039 ~N0040 ~N0142 ~N0143 ~N0144 ~X0098 ~X0099 ~X0100 ~X0222 ~X3834 ~X3835 ~X3836
    ~X5629 ~X6906 ~X8097 ~X8100 TRIK-TWK-bahasa-negara-1 TRIK-TWK-bahasa-negara-10 TRIK-TWK-bahasa-negara-11
    TRIK-TWK-bahasa-negara-12 TRIK-TWK-bahasa-negara-2 TRIK-TWK-bahasa-negara-3 TRIK-TWK-bahasa-negara-4
    TRIK-TWK-bahasa-negara-5 TRIK-TWK-bahasa-negara-6 TRIK-TWK-bahasa-negara-7 TRIK-TWK-bahasa-negara-8
    TRIK-TWK-bahasa-negara-9
  `],
  ["twk-bahasa-tanda-baca", "TWK", "bahasa", "Pilihan tanda baca dan pemisahan unsur", "twk-bahasa-lengkap", null, `
    ~EB-121 ~EB-125 ~EB-127 ~EB-457 ~EB-458 ~EB-459 ~EB-528 ~EB-530 ~EB-534 ~EB-538 ~X5626 ~X8096 TRIK-TWK-ejaan-1
    TRIK-TWK-ejaan-11 TRIK-TWK-ejaan-2 TRIK-TWK-ejaan-3 TRIK-TWK-ejaan-4 TRIK-TWK-ejaan-5 TRIK-TWK-ejaan-6
    TRIK-TWK-ejaan-7 TRIK-TWK-ejaan-8 TRIK-TWK-ejaan-9
  `],
  ["twk-bela-dasar-hukum", `
    EBOOK-MATERI-EBOOK-2026-TWK-BELA-NEGARA-Q2 EBOOK-POLA-EBOOK-2026-TWK-BELA-NEGARA-2-EX ~0013 ~0015 ~0103 ~0236
    ~EB-436 ~EB-440 ~EB-453 ~EB-470 ~EB-503 ~EB-507 ~EB-BL-1 ~EB-BL-11 ~EB-BL-2 ~EB-BL-3 ~EB-BL-5 ~K26-BN01
    ~K26-BN02 ~K26-BN03 ~K26-BN04 ~K26-BN05 ~K26-BN06 ~K26-BN07 ~K26-BN08 ~K26-BN09 ~K26-BN11 ~K26-BN12 ~K26-BN13
    ~K26-BN14 ~K26-BN16 ~K26-BN17 ~K26-BN18 ~K26-BN19 ~K26-BN20 ~K26-BN21 ~K26-BN22 ~K26-BN23 ~K26-BN24 ~K26-BN25
    ~N0027 ~N0136 ~N0254 ~N0255 ~N0257 ~N0258 ~TERAP-air ~TERAP-pasokan ~X8065 ~X8069 ~X8074 ~X8075
    TRIK-TWK-nilai-bela-negara-1 TRIK-TWK-nilai-bela-negara-2 TRIK-TWK-nilai-bela-negara-7 TRIK-TWK-peran-warga-1
    TRIK-TWK-peran-warga-10 TRIK-TWK-peran-warga-11 TRIK-TWK-peran-warga-12 TRIK-TWK-peran-warga-2
    TRIK-TWK-peran-warga-3 TRIK-TWK-peran-warga-4 TRIK-TWK-peran-warga-5 TRIK-TWK-peran-warga-6
    TRIK-TWK-peran-warga-7 TRIK-TWK-peran-warga-8 TRIK-TWK-peran-warga-9
    akurat-2026-twk-bela-negara-2026-12-buku-1-contoh akurat-2026-twk-bela-negara-2026-12-penalaran-1-latihan
    twk-hots-belanegara-siber-05
  `],
  ["twk-bela-gotong-royong", `
    EBOOK-MATERI-EBOOK-2026-TWK-BELA-NEGARA-Q5 INTI-twk-bela-negara-lengkap-nilai ~CAD26-007 ~CAD26-008 ~CAD26-009
    ~EB-BL-13 ~TERAP-logistik ~TERAP-simulasi ~X7402 ~X7415 TRIK-TWK-nilai-bela-negara-12
    akurat-2026-twk-bela-negara-2026-12-buku-3-contoh akurat-2026-twk-bela-negara-2026-12-penalaran-2-latihan
    akurat-2026-twk-bela-negara-2026-12-penalaran-3-latihan
  `],
  ["twk-bela-literasi-informasi", "TWK", "bela-negara", "Ketahanan sipil terhadap disinformasi dan ancaman digital", "twk-bela-negara-lengkap", "Pola Soal Studi Kasus", `
    EBOOK-POLA-EBOOK-2026-TWK-BELA-NEGARA-3-QZ ~0014 ~0071 ~EB-BL-14 ~EB-BL-4 ~EB-BL-7 ~EB-BL-8 ~N0028 ~N0029
    ~N0259 ~X6903 ~X8064 ~X8066 ~X8067 ~X8068 ~X8070 ~X8071 ~X8072 ~X8073 ~X8076 ~X8077 ~X9707
  `],
  ["twk-bela-nilai-tindakan", "TWK", "bela-negara", "Mengenali nilai bela negara dalam tindakan sehari-hari", "twk-bela-negara-lengkap", "Pola Soal Studi Kasus", `
    EBOOK-MATERI-EBOOK-2026-TWK-BELA-NEGARA-Q1 EBOOK-POLA-EBOOK-2026-TWK-BELA-NEGARA-3-EX ~0017 ~0018 ~0039
    ~EB-506 ~EB-BL-12 ~EB-BL-15 ~EB-BL-6 ~N0026 ~N0260 TRIK-TWK-nilai-bela-negara-10 TRIK-TWK-nilai-bela-negara-11
    TRIK-TWK-nilai-bela-negara-3 TRIK-TWK-nilai-bela-negara-4 TRIK-TWK-nilai-bela-negara-5
    TRIK-TWK-nilai-bela-negara-6 TRIK-TWK-nilai-bela-negara-8 TRIK-TWK-nilai-bela-negara-9
    akurat-2026-twk-bela-negara-2026-12-buku-2-contoh
  `],
  ["twk-bela-respons-ancaman", `
    EBOOK-MATERI-EBOOK-2026-TWK-BELA-NEGARA-Q3 EBOOK-MATERI-EBOOK-2026-TWK-BELA-NEGARA-Q4
    EBOOK-POLA-EBOOK-2026-TWK-BELA-NEGARA-2-QZ INTI-twk-tren-terbaru-2026-digital ~0016 ~0204 ~0205 ~0209 ~0210
    ~0211 ~0216 ~0217 ~0220 ~0221 ~EB-247 ~EB-30 ~EB-412 ~EB-432 ~EB-433 ~EB-434 ~EB-435 ~EB-437 ~EB-438 ~EB-439
    ~EB-441 ~EB-442 ~EB-465 ~EB-466 ~EB-467 ~EB-468 ~EB-504 ~EB-515 ~EB-BL-10 ~EB-BL-16 ~EB-BL-9 ~N0030 ~N0256
    ~TERAP-disinformasi ~TERAP-kabar ~TERAP-pesisir ~X7409
  `],
  ["twk-bentuk-negara", "TWK", "konsensus", "Bentuk negara dan sistem pemerintahan", "twk-uud-lengkap", null, `
    ~EB-101 ~EB-113 ~EB-153 ~EB-186 ~EB-253 ~EB-288 ~EB-292 ~EB-354 ~EB-75 ~EB-81
  `],
  ["twk-bhinneka-dalam-layanan", `
    ~0024 ~0208 ~CAD26-011 ~EB-19 ~EB-365 ~EB-392 ~EB-395 ~EB-60 ~N0019 ~N0021 ~N0123 ~N0207 ~N0213 ~N0221 ~X5608
    ~X5906 ~X6008 ~X8004 ~X8022 TRIK-TWK-pancasila-penerapan-3 TRIK-TWK-pancasila-penerapan-5
  `],
  ["twk-budaya-dan-globalisasi", `
    EBOOK-MATERI-EBOOK-2026-TWK-NASIONALISME-Q1 EBOOK-MATERI-EBOOK-2026-TWK-NASIONALISME-Q4 ~0001 ~EB-25 ~K26-NS03
    ~K26-NS04 ~N0024 ~X0307 ~X0309 ~X0310 ~X0316 ~X3821 ~X5622 ~X5625 ~X5904 ~X6014 ~X8061 ~X8062
    TRIK-TWK-kepentingan-bersama-7 TRIK-TWK-solidaritas-12 twk-hots-tkdn-nasionalisme-07
  `],
  ["twk-bukti-teks", `
    ~EB-137 ~EB-149 ~EB-150 ~EB-508 ~EB-532 ~K26-BI04 ~K26-BI09 ~TERAP-penghubung ~X5631 ~X5910 ~X6019 ~X7413
    ~X9710 TRIK-TWK-bacaan-1 TRIK-TWK-bacaan-10 TRIK-TWK-bacaan-11 TRIK-TWK-bacaan-12 TRIK-TWK-bacaan-2
    TRIK-TWK-bacaan-3 TRIK-TWK-bacaan-4 TRIK-TWK-bacaan-5 TRIK-TWK-bacaan-6 TRIK-TWK-bacaan-7 TRIK-TWK-bacaan-8
    TRIK-TWK-bacaan-9 TRIK-TWK-kalimat-efektif-12 akurat-2026-twk-bahasa-2026-12-buku-3-contoh
    akurat-2026-twk-bahasa-2026-12-penalaran-3-latihan
  `],
  ["twk-hierarki-norma", "TWK", "konsensus", "Hierarki aturan dan kedudukan peraturan", "twk-uud-lengkap", null, `
    ~0047 ~EB-110 ~EB-311 ~EB-38 ~EB-58 ~N0122 ~X8007 ~X8035 ~X8036
  `],
  ["twk-ide-pokok", `
    ~CAD26-014 ~EB-147 ~K26-BI10 ~K26-BI15 ~TERAP-gagasan ~X5627 ~X5632 ~X5909 ~X6020 ~X8092 ~X8101
  `],
  ["twk-identitas-bersama", `
    EBOOK-POLA-EBOOK-2026-TWK-NASIONALISME-2-EX INTI-twk-nkri-lengkap-persatuan ~EB-21 ~EB-271 ~EB-333 ~EB-390
    ~EB-393 ~EB-399 ~EB-403 ~EB-404 ~EB-406 ~EB-414 ~EB-474 ~EB-477 ~EB-509 ~EB-64 ~K26-NS01 ~K26-NS02 ~K26-NS05
    ~K26-NS06 ~K26-NS07 ~K26-NS09 ~K26-NS11 ~K26-NS13 ~K26-NS14 ~TERAP-identitas ~X0301 ~X0302 ~X0305 ~X0311
    ~X0314 ~X6904 ~X7408 ~X8044 ~X8045 ~X8046 ~X8049 ~X8058 ~X9706 TRIK-TWK-kepentingan-bersama-1
    TRIK-TWK-kepentingan-bersama-10 TRIK-TWK-kepentingan-bersama-12 TRIK-TWK-kepentingan-bersama-3
    TRIK-TWK-kepentingan-bersama-4 TRIK-TWK-kepentingan-bersama-8 TRIK-TWK-solidaritas-10 TRIK-TWK-solidaritas-5
    TRIK-TWK-solidaritas-6 TRIK-TWK-solidaritas-8 twk-hots-bhinneka-layanan-12
  `],
  ["twk-integritas-netralitas", "TWK", "integritas", "Netralitas ASN dan penggunaan jabatan", "twk-integritas-lengkap", null, `
    INTI-twk-kasus-hots-v38-netral ~0187 ~N0135 ~TERAP-kendaraan ~X3838 ~X5615 ~X5616 ~X8079 ~X8081 ~X8086 ~X8087
    ~X8089 ~X8090
  `],
  ["twk-integritas-nilai-etik", "TWK", "integritas", "Mengenali nilai integritas dan etika ASN", "twk-integritas-lengkap", null, `
    LQ-TWK69-S3-2 LQ-TWK69-TIP-2 MATERI-akurat-2026-twk-nasionalisme-2026-12-penalaran-5 ~0008 ~0012 ~0219
    ~CAD26-004 ~EB-28 ~EB-409 ~EB-425 ~EB-430 ~EB-444 ~EB-446 ~EB-447 ~EB-452 ~EB-487 ~EB-488 ~EB-492 ~EB-493
    ~EB-496 ~EB-497 ~EB-498 ~EB-500 ~EB-501 ~EB-502 ~EB-513 ~N0134 ~N0247 ~N0251 ~TERAP-antrean ~TERAP-hubungan
    ~TERAP-koreksi ~X0094 ~X0096 ~X0325 ~X0328 ~X0329 ~X5613 akurat-2026-twk-integritas-2026-12-buku-2-contoh
    akurat-2026-twk-integritas-2026-12-buku-3-contoh
  `],
  ["twk-integritas-rahasia", "TWK", "integritas", "Kerahasiaan informasi dan tanggung jawab jabatan", "twk-integritas-lengkap", null, `
    ~X3841
  `],
  ["twk-jejak-koreksi", `
    LQ-TWK69-TIP-3 ~0011 ~0192 ~0229 ~EB-411 ~EB-426 ~EB-427 ~EB-429 ~EB-431 ~EB-443 ~EB-448 ~EB-450 ~EB-489
    ~EB-490 ~EB-491 ~EB-495 ~EB-499 ~EB-61 ~K26-IN01 ~K26-IN05 ~K26-IN07 ~K26-IN09 ~K26-IN11 ~K26-IN14 ~K26-IN16
    ~K26-IN19 ~K26-IN23 ~N0032 ~N0033 ~N0133 ~N0252 ~N0253 ~TERAP-insentif ~X0331 ~X7400 TRIK-TWK-akuntabilitas-1
    akurat-2026-twk-integritas-2026-12-buku-1-contoh
  `],
  ["twk-kepentingan-bersama", `
    EBOOK-MATERI-EBOOK-2026-TWK-NASIONALISME-Q2 EBOOK-MATERI-EBOOK-2026-TWK-NASIONALISME-Q3
    EBOOK-MATERI-EBOOK-2026-TWK-NASIONALISME-Q5 ~0051 ~0061 ~0083 ~CAD26-003 ~EB-204 ~EB-381 ~EB-394 ~EB-397
    ~EB-398 ~EB-407 ~EB-408 ~EB-410 ~EB-413 ~EB-415 ~EB-416 ~EB-418 ~EB-419 ~EB-420 ~EB-423 ~EB-445 ~EB-460
    ~EB-462 ~EB-469 ~EB-472 ~EB-473 ~EB-475 ~EB-476 ~EB-480 ~EB-482 ~EB-484 ~EB-486 ~EB-505 ~EB-510 ~EB-511
    ~EB-512 ~EB-56 ~N0137 ~TERAP-musyawarah ~TERAP-pertukaran ~TERAP-prioritas ~X0108 ~X0224 ~X0303 ~X0306 ~X0308
    ~X0312 ~X3822 ~X7401 ~X7414 ~X8052 ~X8054 ~X8063 TRIK-TWK-solidaritas-2 TRIK-TWK-solidaritas-3
    TRIK-TWK-solidaritas-4 TRIK-TWK-solidaritas-9 akurat-2026-twk-nasionalisme-2026-12-buku-1-contoh
    akurat-2026-twk-nasionalisme-2026-12-buku-3-contoh akurat-2026-twk-nasionalisme-2026-12-penalaran-1-latihan
  `],
  ["twk-keputusan-imparsial", `
    EBOOK-MATERI-EBOOK-2026-TWK-INTEGRITAS-Q5 ~0010 ~0224 ~EB-26 ~EB-451 ~K26-IN06 ~K26-IN13 ~K26-IN15 ~K26-IN17
    ~K26-IN20 ~K26-IN21 ~K26-IN22 ~K26-IN24 ~N0034 ~N0249 ~X0093 ~X0330 ~X3847 ~X5614 ~X5618 ~X5903 ~X5911 ~X6011
    ~X6012 ~X7405 ~X8078 ~X8088 TRIK-TWK-benturan-1 TRIK-TWK-benturan-10 TRIK-TWK-benturan-11 TRIK-TWK-benturan-12
    TRIK-TWK-benturan-2 TRIK-TWK-benturan-3 TRIK-TWK-benturan-4 TRIK-TWK-benturan-5 TRIK-TWK-benturan-6
    TRIK-TWK-benturan-7 TRIK-TWK-benturan-8 TRIK-TWK-benturan-9
    akurat-2026-twk-integritas-2026-12-penalaran-1-latihan akurat-2026-twk-integritas-2026-12-penalaran-2-latihan
  `],
  ["twk-kritik-berbukti", `
    ~0093 ~TERAP-kritik ~X0313 ~X3824 TRIK-TWK-kepentingan-bersama-9 TRIK-TWK-solidaritas-1
    TRIK-TWK-solidaritas-11 akurat-2026-twk-nasionalisme-2026-12-penalaran-3-latihan
  `],
  ["twk-makna-sejarah", `
    EBOOK-POLA-EBOOK-2026-TWK-NASIONALISME-2-QZ MATERI-akurat-2026-twk-konsensus-2026-12-penalaran-4 ~0002 ~0004
    ~0058 ~0088 ~0090 ~0095 ~0100 ~0188 ~0189 ~0191 ~0194 ~0195 ~0201 ~0228 ~CAD26-002 ~EB-102 ~EB-22 ~EB-405
    ~EB-417 ~EB-421 ~EB-422 ~EB-43 ~EB-449 ~EB-454 ~EB-463 ~EB-464 ~EB-483 ~K26-NS08 ~K26-NS10 ~K26-NS12 ~N0043
    ~N0044 ~N0138 ~N0139 ~TERAP-arsip ~TERAP-bahari ~X0079 ~X0080 ~X0215 ~X0225 ~X0304 ~X0318 ~X0320 ~X3846 ~X8050
    ~X8051 ~X8059 ~X8060 ~X9801 TRIK-TWK-pergerakan-1 TRIK-TWK-pergerakan-10 TRIK-TWK-pergerakan-11
    TRIK-TWK-pergerakan-2 TRIK-TWK-pergerakan-3 TRIK-TWK-pergerakan-4 TRIK-TWK-pergerakan-5 TRIK-TWK-pergerakan-6
    TRIK-TWK-pergerakan-7 TRIK-TWK-pergerakan-8 TRIK-TWK-pergerakan-9 TRIK-TWK-solidaritas-7
    akurat-2026-twk-nasionalisme-2026-12-buku-2-contoh akurat-2026-twk-nasionalisme-2026-12-penalaran-2-latihan
    twk-hots-sejarah-konsensus-13
  `],
  ["twk-nasionalisme-diplomasi", "TWK", "nasionalisme", "Diplomasi dan peran Indonesia dalam kerja sama dunia", "twk-sejarah-tokoh", "Nasionalisme: Konsep", `
    INTI-twk-kisi-terbaru-v36-global ~0003 ~0005 ~0056 ~EB-389 ~EB-401 ~K26-NS15 ~TERAP-produk ~X0315 ~X0317
    ~X0319 ~X0322 ~X0324 ~X3823 ~X3839 ~X5620 ~X5621 ~X5623 ~X5624 ~X6015 ~X8047 ~X8048 ~X8053 ~X8055 ~X8057
    TRIK-TWK-kepentingan-bersama-11 TRIK-TWK-kepentingan-bersama-2 TRIK-TWK-kepentingan-bersama-5
    TRIK-TWK-kepentingan-bersama-6 TRIK-TWK-pergerakan-12
  `],
  ["twk-nasionalisme-partisipasi", "TWK", "nasionalisme", "Partisipasi warga dan tanggung jawab kebangsaan", "twk-sejarah-tokoh", "Nasionalisme: Konsep", `
    ~CAD26-001 ~EB-24 ~EB-471 ~EB-478 ~EB-479 ~EB-485 ~X8056
  `],
  ["twk-nkri-laut", `
    ~0080 ~0203 ~0235 ~EB-265 ~EB-270 ~EB-98 ~N0016 ~N0017 ~N0018 ~N0124 ~N0215 ~N0216 ~N0217 ~X3809
  `],
  ["twk-otonomi-urusan", `
    EBOOK-MATERI-EBOOK-2026-TWK-KONSENSUS-Q3 LQ-TONGGAK-1 LQ-TONGGAK-2 LQ-TONGGAK-3
    MATERI-akurat-2026-twk-konsensus-2026-12-penalaran-5 ~0036 ~0041 ~0046 ~0048 ~0072 ~0073 ~0105 ~0110 ~0206
    ~0218 ~0238 ~0243 ~0249 ~EB-109 ~EB-300 ~EB-308 ~EB-315 ~EB-329 ~EB-336 ~EB-364 ~EB-40 ~EB-71 ~N0045 ~N0046
    ~N0047 ~N0048 ~N0104 ~N0127 ~N0128 ~N0129 ~N0236 ~N0237 ~N0239 ~N0240 ~N0241 ~N0242 ~N0243 ~N0244 ~N0245
    ~NEW-W02 ~X3803 ~X3825 ~X3826 ~X3827 ~X3828 ~X3845 ~X5606 ~X5902 ~X6002 ~X8001 ~X8032 ~X8039 ~X9705
    TRIK-TWK-hak-dan-nkri-7 TRIK-TWK-lembaga-negara-4 akurat-2026-twk-konsensus-2026-12-penalaran-4-latihan
    twk-hots-otda-urusan-08
  `],
  ["twk-pancasila-kedudukan", `
    ~EB-185 ~EB-187 ~EB-191 ~EB-205 ~EB-206 ~EB-215 ~EB-32 ~EB-90 ~N0209
    akurat-2026-twk-konsensus-2026-12-buku-1-contoh akurat-2026-twk-konsensus-2026-12-penalaran-1-latihan
  `],
  ["twk-pancasila-nilai", `
    ~0020 ~0079 ~0232 ~EB-154 ~EB-177 ~EB-181 ~EB-209 ~EB-212 ~EB-34 ~EB-88 ~N0003 ~N0205 ~N0206 ~X3804 ~X5609
    ~X8008 ~X8017 TRIK-TWK-pancasila-dasar-5 TRIK-TWK-pancasila-dasar-6 twk-hots-nilai-pancasila-04
  `],
  ["twk-pancasila-penerapan", `
    EBOOK-POLA-EBOOK-2026-TWK-NASIONALISME-1-QZ ~0021 ~0052 ~0062 ~CAD26-010 ~CAD26-012 ~EB-107 ~EB-182 ~EB-183
    ~EB-197 ~EB-199 ~EB-202 ~EB-207 ~EB-208 ~EB-213 ~EB-251 ~EB-284 ~EB-33 ~EB-386 ~EB-55 ~EB-89 ~EB-92 ~N0004
    ~N0208 ~X3802 ~X5610 ~X6006 ~X7403 ~X7404 ~X7410 ~X8003 ~X8006 ~X8009 ~X8010 ~X8012 ~X8014 ~X8018 ~X8020
    ~X8021 ~X9702 TRIK-TWK-pancasila-penerapan-1 TRIK-TWK-pancasila-penerapan-10 TRIK-TWK-pancasila-penerapan-11
    TRIK-TWK-pancasila-penerapan-12 TRIK-TWK-pancasila-penerapan-2 TRIK-TWK-pancasila-penerapan-4
    TRIK-TWK-pancasila-penerapan-6 TRIK-TWK-pancasila-penerapan-7 TRIK-TWK-pancasila-penerapan-8
    TRIK-TWK-pancasila-penerapan-9 akurat-2026-twk-konsensus-2026-12-penalaran-2-latihan
  `],
  ["twk-pancasila-perumusan", "TWK", "konsensus", "Perumusan dasar negara", "twk-uud-lengkap", null, `
    ~0198 ~0199 ~0200 ~EB-178 ~EB-194 ~EB-217 ~EB-91 ~N0001 ~N0118 ~N0119 ~N0120 ~X0006 ~X0008 ~X0009 ~X0012
    ~X5612 ~X8016 TRIK-TWK-pancasila-dasar-10 TRIK-TWK-pancasila-dasar-12 TRIK-TWK-pancasila-dasar-2
    TRIK-TWK-pancasila-dasar-4 TRIK-TWK-pancasila-dasar-7
  `],
  ["twk-pancasila-simbol", "TWK", "konsensus", "Makna lambang dan simbol kebangsaan", "twk-uud-lengkap", null, `
    ~0106 ~0190 ~0202 ~EB-196 ~H7805 ~N0005 ~N0121 ~N0201 ~X0053 ~X0209 ~X6007 TRIK-TWK-bhinneka-simbol-1
    TRIK-TWK-bhinneka-simbol-11 TRIK-TWK-bhinneka-simbol-12 TRIK-TWK-bhinneka-simbol-4 TRIK-TWK-bhinneka-simbol-5
    TRIK-TWK-bhinneka-simbol-6 TRIK-TWK-bhinneka-simbol-7 TRIK-TWK-bhinneka-simbol-8 TRIK-TWK-bhinneka-simbol-9
    akurat-2026-twk-konsensus-2026-12-buku-2-contoh
  `],
  ["twk-pemberian-terkait-jabatan", `
    EBOOK-MATERI-EBOOK-2026-TWK-INTEGRITAS-Q2 EBOOK-MATERI-EBOOK-2026-TWK-INTEGRITAS-Q3
    EBOOK-MATERI-EBOOK-2026-TWK-INTEGRITAS-Q4 LQ-TWK69-S1-1 LQ-TWK69-TIP-1 ~0007 ~0009 ~0214 ~CAD26-006 ~EB-494
    ~EB-62 ~K26-IN03 ~K26-IN04 ~K26-IN10 ~K26-IN12 ~K26-IN18 ~K26-IN25 ~N0031 ~N0132 ~N0246 ~N0248 ~X0089 ~X0090
    ~X0091 ~X0092 ~X0095 ~X0219 ~X0327 ~X0332 ~X3819 ~X5619 ~X5907 ~X6010 ~X6013 ~X6901 ~X8080 ~X8082 ~X8083
    ~X8084 ~X8085 ~X8091 ~X9708 TRIK-TWK-gratifikasi-1 TRIK-TWK-gratifikasi-10 TRIK-TWK-gratifikasi-11
    TRIK-TWK-gratifikasi-12 TRIK-TWK-gratifikasi-2 TRIK-TWK-gratifikasi-3 TRIK-TWK-gratifikasi-4
    TRIK-TWK-gratifikasi-5 TRIK-TWK-gratifikasi-6 TRIK-TWK-gratifikasi-7 TRIK-TWK-gratifikasi-8
    TRIK-TWK-gratifikasi-9 akurat-2026-twk-integritas-2026-12-penalaran-3-latihan twk-hots-gratifikasi-suap-06
  `],
  ["twk-pertanyaan-wacana", `
    ~K26-BI05
  `],
  ["twk-sunting-konteks", `
    EBOOK-MATERI-EBOOK-2026-TWK-BAHASA-Q2 EBOOK-MATERI-EBOOK-2026-TWK-BAHASA-Q3
    EBOOK-MATERI-EBOOK-2026-TWK-BAHASA-Q4 EBOOK-MATERI-EBOOK-2026-TWK-BAHASA-Q5
    EBOOK-POLA-EBOOK-2026-TWK-BAHASA-1-EX EBOOK-POLA-EBOOK-2026-TWK-BAHASA-1-QZ
    MATERI-akurat-2026-twk-bahasa-2026-12-penalaran-1 ~CAD26-015 ~EB-122 ~EB-123 ~EB-126 ~EB-128 ~EB-129 ~EB-130
    ~EB-131 ~EB-132 ~EB-133 ~EB-134 ~EB-135 ~EB-136 ~EB-139 ~EB-143 ~EB-144 ~EB-145 ~EB-146 ~EB-516 ~EB-517
    ~EB-518 ~EB-519 ~EB-520 ~EB-521 ~EB-522 ~EB-524 ~EB-525 ~EB-527 ~EB-531 ~EB-533 ~EB-535 ~EB-536 ~EB-537
    ~EB-539 ~EB-540 ~EB-541 ~EB-542 ~EB-543 ~EB-544 ~EB-545 ~EB-546 ~EB-547 ~EB-548 ~EB-87 ~K26-BI01 ~K26-BI02
    ~K26-BI06 ~K26-BI12 ~K26-BI13 ~K26-BI14 ~TERAP-ambigu ~TERAP-baku ~TERAP-lokasi ~TERAP-ringkas ~TERAP-rujukan
    ~X8098 ~X8102 ~X8104 ~X9709 akurat-2026-twk-bahasa-2026-12-buku-1-contoh
    akurat-2026-twk-bahasa-2026-12-buku-2-contoh akurat-2026-twk-bahasa-2026-12-penalaran-1-latihan
  `],
  ["twk-tatanan-negara", "TWK", "konsensus", "Asas dan unsur penyelenggaraan negara", "twk-uud-lengkap", null, `
    EBOOK-MATERI-EBOOK-2026-TWK-KONSENSUS-Q1 EBOOK-MATERI-EBOOK-2026-TWK-KONSENSUS-Q2 ~EB-100 ~EB-104 ~EB-111
    ~EB-114 ~EB-120 ~EB-17 ~EB-18 ~EB-192 ~EB-203 ~EB-220 ~EB-267 ~EB-274 ~EB-277 ~EB-281 ~EB-285 ~EB-287 ~EB-290
    ~EB-295 ~EB-301 ~EB-332 ~EB-337 ~EB-344 ~EB-361 ~EB-37 ~EB-379 ~EB-382 ~EB-384 ~EB-385 ~EB-387 ~EB-388 ~EB-391
    ~EB-400 ~EB-402 ~EB-41 ~EB-42 ~EB-44 ~EB-45 ~EB-59 ~EB-70 ~EB-82 ~EB-84 ~EB-85 ~EB-86 ~EB-97
  `],
  ["twk-temuan-dan-bukti", `
    EBOOK-MATERI-EBOOK-2026-TWK-INTEGRITAS-Q1 INTI-twk-bedah-hots-ebook-kepercayaan LQ-TWK69-S3-1 ~0226 ~0227
    ~CAD26-005 ~EB-151 ~EB-27 ~EB-428 ~N0130 ~N0131 ~N0250 ~TERAP-data ~TERAP-kredit ~TERAP-rahasia ~TERAP-target
    ~TERAP-titip ~X0326 ~X7412 TRIK-TWK-akuntabilitas-10 TRIK-TWK-akuntabilitas-11 TRIK-TWK-akuntabilitas-12
    TRIK-TWK-akuntabilitas-2 TRIK-TWK-akuntabilitas-3 TRIK-TWK-akuntabilitas-4 TRIK-TWK-akuntabilitas-5
    TRIK-TWK-akuntabilitas-6 TRIK-TWK-akuntabilitas-7 TRIK-TWK-akuntabilitas-8 TRIK-TWK-akuntabilitas-9
  `],
  ["twk-uji-norma", `
    ~0067 ~EB-159 ~N0007 ~X3807 ~X5605 ~X5607 ~X5901 ~X6902 ~X8027 TRIK-TWK-hafalan-uud-9
    TRIK-TWK-lembaga-negara-1 TRIK-TWK-lembaga-negara-2 twk-hots-ky-mk-01 twk-hots-perda-ujimateri-03
  `],
  ["twk-uud-amendemen", `
    EBOOK-POLA-EBOOK-2026-TWK-KONSENSUS-2-EX EBOOK-POLA-EBOOK-2026-TWK-KONSENSUS-2-QZ LQ-UUD-HIER-1 LQ-UUD-HIER-2
    LQ-UUD-HIER-3 ~0022 ~0023 ~EB-303 ~EB-305 ~EB-318 ~EB-324 ~EB-331 ~EB-335 ~EB-76 ~EB-93 ~EB-94 ~N0006 ~N0204
    ~X5601 ~X5602 ~X8028 ~X8038 TRIK-TWK-hafalan-uud-12 TRIK-TWK-lembaga-negara-11
    akurat-2026-twk-konsensus-2026-12-buku-3-contoh
  `],
  ["twk-uud-hak-sosial", `
    ~0019 ~0045 ~0077 ~EB-103 ~EB-195 ~EB-216 ~EB-289 ~EB-326 ~EB-95 ~N0009 ~N0014 ~N0112 ~N0113 ~X3808 ~X8011
    TRIK-TWK-hafalan-uud-10 TRIK-TWK-hafalan-uud-11 TRIK-TWK-hafalan-uud-7 TRIK-TWK-hak-dan-nkri-3
    TRIK-TWK-hak-dan-nkri-4
  `],
  ["twk-uud-ham", `
    ~0087 ~EB-201 ~EB-275 ~EB-302 ~EB-74 ~EB-78 ~N0020 ~X5905 ~X6009 ~X8013 ~X8019 ~X8025 ~X9704
    TRIK-TWK-hafalan-uud-4 TRIK-TWK-hafalan-uud-5 TRIK-TWK-hafalan-uud-6 TRIK-TWK-hak-dan-nkri-1
    TRIK-TWK-hak-dan-nkri-10 TRIK-TWK-hak-dan-nkri-11 TRIK-TWK-hak-dan-nkri-12 TRIK-TWK-hak-dan-nkri-2
    TRIK-TWK-hak-dan-nkri-5 TRIK-TWK-hak-dan-nkri-6 TRIK-TWK-hak-dan-nkri-8 TRIK-TWK-hak-dan-nkri-9
    TRIK-TWK-pancasila-dasar-9
  `],
  ["twk-uud-kedaulatan", `
    EBOOK-POLA-EBOOK-2026-TWK-NASIONALISME-1-EX ~EB-238 ~EB-293 ~EB-299 ~EB-312 ~EB-334 ~EB-57 ~EB-69 ~EB-99
    ~N0218 ~X0052 ~X3810 TRIK-TWK-hafalan-uud-1
  `],
  ["twk-uud-lembaga", `
    MATERI-akurat-2026-twk-konsensus-2026-12-penalaran-1 ~0055 ~0057 ~0094 ~0104 ~0225 ~EB-108 ~EB-112 ~EB-184
    ~EB-190 ~EB-198 ~EB-20 ~EB-200 ~EB-210 ~EB-250 ~EB-258 ~EB-261 ~EB-263 ~EB-268 ~EB-276 ~EB-278 ~EB-280 ~EB-283
    ~EB-291 ~EB-306 ~EB-323 ~EB-338 ~EB-345 ~EB-349 ~EB-350 ~EB-353 ~EB-357 ~EB-358 ~EB-359 ~EB-36 ~EB-360 ~EB-362
    ~EB-363 ~EB-366 ~EB-368 ~EB-369 ~EB-371 ~EB-375 ~EB-377 ~EB-378 ~EB-380 ~EB-63 ~EB-66 ~EB-68 ~EB-73 ~EB-79
    ~N0012 ~N0107 ~N0110 ~N0111 ~N0115 ~N0116 ~N0117 ~X0050 ~X3805 ~X3840 ~X3844 ~X5611 ~X6001 ~X6003 ~X6004
    ~X6005 ~X6905 ~X8002 ~X8015 ~X8026 ~X8029 ~X8031 ~X8033 ~X8034 ~X8042 ~X8043 ~X9703 TRIK-TWK-hafalan-uud-8
    TRIK-TWK-lembaga-negara-10 TRIK-TWK-lembaga-negara-12 TRIK-TWK-lembaga-negara-3 TRIK-TWK-lembaga-negara-5
    TRIK-TWK-lembaga-negara-6 TRIK-TWK-lembaga-negara-7 TRIK-TWK-lembaga-negara-8 TRIK-TWK-lembaga-negara-9
    akurat-2026-twk-konsensus-2026-12-buku-4-contoh twk-hots-apbn-bpk-14 twk-hots-ideologi-ai-11
    twk-hots-prerogatif-dpr-ma-09
  `],
  ["twk-uud-presiden", `
    ~0040 ~0059 ~0060 ~0078 ~EB-106 ~EB-211 ~EB-269 ~EB-304 ~EB-309 ~EB-321 ~EB-339 ~EB-340 ~EB-342 ~EB-343
    ~EB-348 ~EB-367 ~EB-374 ~EB-54 ~EB-77 ~EB-80 ~N0008 ~N0106 ~N0108 ~N0109 ~X5603 ~X5912 ~X8030 ~X8040
    TRIK-TWK-hafalan-uud-2 twk-hots-impeach-02
  `],
  ["twk-uud-struktur", `
    EBOOK-MATERI-EBOOK-2026-TWK-KONSENSUS-Q4 EBOOK-MATERI-EBOOK-2026-TWK-KONSENSUS-Q5
    MATERI-akurat-2026-twk-bela-negara-2026-12-penalaran-1 ~0042 ~0075 ~0084 ~0193 ~0212 ~0213 ~0222 ~0230 ~EB-105
    ~EB-152 ~EB-157 ~EB-163 ~EB-179 ~EB-188 ~EB-214 ~EB-218 ~EB-259 ~EB-260 ~EB-282 ~EB-294 ~EB-297 ~EB-310
    ~EB-313 ~EB-319 ~EB-320 ~EB-322 ~EB-325 ~EB-328 ~EB-330 ~EB-35 ~EB-352 ~EB-372 ~EB-373 ~EB-67 ~EB-72 ~EB-83
    ~H7804 ~H7806 ~N0013 ~N0202 ~N0211 ~N0212 ~N0214 ~N0219 ~N0220 ~NEW-W03 ~X0005 ~X0049 ~X0051 ~X0054 ~X0055
    ~X0208 ~X3801 ~X3806 ~X3811 ~X3812 ~X3837 ~X5604 ~X8005 ~X8023 ~X8024 ~X8037 ~X9701
    TRIK-TWK-bhinneka-simbol-10 TRIK-TWK-bhinneka-simbol-2 TRIK-TWK-bhinneka-simbol-3 TRIK-TWK-hafalan-uud-3
    TRIK-TWK-pancasila-dasar-1 TRIK-TWK-pancasila-dasar-11 TRIK-TWK-pancasila-dasar-3 TRIK-TWK-pancasila-dasar-8
    akurat-2026-twk-konsensus-2026-12-penalaran-3-latihan
  `],
];
