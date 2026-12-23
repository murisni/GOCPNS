/* ==========================================================================
   Rangkuman Visual TIU — Atlas Lengkap Semua Pola Deret, Rumus & Trik Cepat
   Setiap hitungan & jawaban diverifikasi lewat script Node.js.
   ========================================================================== */
(function () {
  window.GOCPNS_RK_TIU = {
    group: 'TIU',
    tone: 'tiu',
    kicker: 'RANGKUMAN VISUAL SKD · TIU',
    title: 'Rangkuman Pintar TIU: Atlas Lengkap Semua Pola Deret, Rumus & Cara Cepat',
    desc: 'Seluruh tipe dan pola deret angka, deret tabel, kotak angka, serta deret huruf dirangkum dalam satu tempat — lengkap dengan rumus inti, soal akurat, dan cara menjawab cepat 10 detik. Cocok dicetak untuk tempel dinding!',
    banner: 'img/rangkuman/banner-tiu.jpg',
    bannerAlt: 'Ilustrasi konsep kuantitatif TIU: grafik pecahan, stopwatch, bus berpapasan, diagram Venn, jaring kubus, dan timbangan',
    stats: ['18+ Pola Deret Lengkap', '12 Rumus Soal Cerita', 'Diagram SVG Presisi', 'Siap Cetak Poster A4'],
    sections: [
      /* 1. ATLAS LENGKAP DERET ANGKA, TABEL, KOTAK & HURUF */
      {
        id: 'tiu-deret-atlas',
        num: '1',
        title: 'Atlas Lengkap Seluruh Tipe & Pola Deret Angka, Tabel & Huruf',
        subtitle: 'Jangan ada satu pola pun yang terlewat! Mulai dari cek 10 detik sampai deret tabel indeks lompat & kotak angka.',
        cols: 2,
        blocks: [
          {
            type: 'card',
            span: 2,
            accent: 'gold',
            title: 'Urutan Cek 10 Detik (Alur Anti-Bingung Saat Melihat Soal Deret)',
            badge: 'Peta Cepat',
            badgeTone: 'hot',
            svgDiagram: 'tiuDeretFlow',
            core: 'Mulai dari beda dan rasio. Kalau hasilnya tidak tetap, coba beda bertingkat atau pisahkan posisi. Uji dugaan pada bagian deret yang sudah lengkap.'
          },

          /* --- Tipe 1: Aritmatika --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 1 · Aritmatika (Tangga / Beda Tetap)',
            badge: 'Dasar',
            badgeTone: 'tiu',
            seq: [['5', ''], ['+4', 'op'], ['9', ''], ['+4', 'op'], ['13', ''], ['+4', 'op'], ['17', ''], ['+4', 'op'], ['21', 'ans']],
            formula: 'Uₙ = a + (n − 1) × d &nbsp;|&nbsp; d = Uₙ − Uₙ₋₁ (tetap)',
            qa: {
              q: 'Lengkapi deret: 7, 13, 19, …, 31',
              a: '25',
              fast: 'Beda 13 − 7 = +6. Cek 19 + 6 = 25, lalu 25 + 6 = 31 (cocok!).'
            }
          },
          /* --- Tipe 2: Aritmatika Mundur / Negatif --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 2 · Aritmatika Turun &amp; Lewati Nol',
            badge: 'Dasar',
            badgeTone: 'tiu',
            seq: [['18', ''], ['−7', 'op'], ['11', ''], ['−7', 'op'], ['4', ''], ['−7', 'op'], ['−3', ''], ['−7', 'op'], ['−10', 'ans']],
            formula: 'd &lt; 0: setiap maju berkurang |d|; setiap mundur bertambah |d|.',
            qa: {
              q: 'Lengkapi deret: 15, 6, −3, −12, …',
              a: '−21',
              fast: 'Beda tetap −9 (6 − 15 = −9). Lanjut: −12 − 9 = −21.'
            }
          },
          /* --- Tipe 3: Geometri --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 3 · Geometri (Berlipat / Rasio Tetap)',
            badge: 'Sering',
            badgeTone: 'tiu',
            seq: [['3', ''], ['×3', 'op'], ['9', ''], ['×3', 'op'], ['27', ''], ['×3', 'op'], ['81', ''], ['×3', 'op'], ['243', 'ans']],
            formula: 'Uₙ = a × rⁿ⁻¹ &nbsp;|&nbsp; r = Uₙ ÷ Uₙ₋₁ (angka melonjak cepat)',
            qa: {
              q: 'Lengkapi deret: 2, 6, 18, 54, …',
              a: '162',
              fast: 'Lonjakan cepat → cek rasio: 6÷2 = 3. Jadi 54 × 3 = 162.'
            }
          },
          /* --- Tipe 4: Geometri Rasio Negatif --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 4 · Rasio Negatif (Tanda Selang-Seling)',
            badge: 'Jebakan',
            badgeTone: 'hot',
            seq: [['4', ''], ['×(−2)', 'op'], ['−8', ''], ['×(−2)', 'op'], ['16', ''], ['×(−2)', 'op'], ['−32', ''], ['×(−2)', 'op'], ['64', 'ans']],
            formula: 'Tanda berganti memberi petunjuk rasio negatif. Pastikan hasil bagi dua suku berurutan tetap sama.',
            qa: {
              q: 'Lengkapi deret: 3, −6, 12, −24, 48, …',
              a: '−96',
              fast: 'Besar dikali 2, tanda berganti → kali (−2). Hasil: 48 × (−2) = −96.'
            }
          },
          /* --- Tipe 5: Geometri Pembagian / Pecahan --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 5 · Rasio Pecahan (Bagi Tetap)',
            badge: 'Dasar',
            badgeTone: 'tiu',
            seq: [['160', ''], ['÷2', 'op'], ['80', ''], ['÷2', 'op'], ['40', ''], ['÷2', 'op'], ['20', ''], ['÷2', 'op'], ['10', 'ans']],
            formula: 'Uₙ = Uₙ₋₁ ÷ k &nbsp; (atau dikali 1/k)',
            qa: {
              q: 'Lengkapi deret: 243, 81, 27, 9, …',
              a: '3',
              fast: 'Angka mengecil teratur → bagi 3: 9 ÷ 3 = 3.'
            }
          },
          /* --- Tipe 6: Selisih Bertingkat Tingkat 3 --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 6 · Selisih Berlipat atau Bertingkat Tiga',
            badge: 'Level HOTS',
            badgeTone: 'hot',
            seq: [['1', ''], ['+1', 'op'], ['2', ''], ['+2', 'op'], ['4', ''], ['+4', 'op'], ['8', ''], ['+8', 'op'], ['16', ''], ['+16', 'op'], ['32', 'ans']],
            formula: 'Kadang baris beda sendiri membentuk deret ×2 (+1, +2, +4, +8) atau kuadrat (+1, +4, +9, +16) atau tingkat 3!',
            qa: {
              q: 'Lengkapi deret: 2, 3, 5, 9, 17, …',
              a: '33',
              fast: 'Selisih: +1, +2, +4, +8 (selisih dikali 2!). Selisih berikut +16 → 17 + 16 = 33.'
            }
          },
          /* --- Tipe 7: Selisih Bertingkat (Tingkat 2) --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 7 · Selisih Bertingkat (Tingkat 2 Tetap)',
            badge: 'Favorit BKN',
            badgeTone: 'hot',
            svgDiagram: 'tiuDeretTingkat2',
            formula: 'Cari baris beda 1; jika beda 1 naik/turun tetap (beda 2 = c), lanjutkan beda 1 lalu tambahkan ke suku terakhir.',
            qa: {
              q: 'Lengkapi deret: 5, 7, 12, 20, 31, …',
              a: '45',
              fast: 'Beda 1: +2, +5, +8, +11 (beda 2 tetap +3). Beda berikutnya +14 → 31 + 14 = 45.'
            }
          },
          /* --- Tipe 8: Loncat Dua (Ganjil-Genap) --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 8 · Dua Deret Selang-Seling (Ganjil–Genap)',
            badge: 'Favorit BKN',
            badgeTone: 'hot',
            svgDiagram: 'tiuDeretSelang',
            formula: 'Tanda khas: angka <b>naik–turun</b> tak teratur! Pisahkan posisi ganjil (1, 3, 5, …) dan genap (2, 4, 6, …).',
            qa: {
              q: 'Lengkapi deret: 4, 50, 7, 45, 10, 40, 13, …',
              a: '35',
              fast: 'Posisi 8 = GENAP → ikut deret genap: 50, 45, 40 (turun 5) → 35. (Abaikan deret ganjil!)'
            }
          },
          /* --- Tipe 9: Loncat Tiga (3 Sub-deret) --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 9 · Tiga Deret Loncat (Melompat 3 Langkah)',
            badge: 'Level HOTS',
            badgeTone: 'tiu',
            seq: [['1', ''], ['10', ''], ['100', ''], ['2', ''], ['20', ''], ['90', ''], ['3', ''], ['30', ''], ['80', 'ans']],
            formula: 'Jika deret sangat panjang (8–12 angka) &amp; lompat 2 gagal → pisahkan jadi <b>3 jalur</b>: (1,4,7), (2,5,8), (3,6,9).',
            qa: {
              q: 'Lengkapi: 2, 5, 20, 4, 10, 18, 6, 15, …',
              a: '16',
              fast: 'Posisi 9 ikut jalur ke-3 (posisi 3, 6, 9): 20, 18, … (turun 2) → 16.'
            }
          },
          /* --- Tipe 10: Siklus 2 & 3 Operasi --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 10 · Siklus Operasi Berulang (2, 3, atau 4 Langkah)',
            badge: 'Favorit BKN',
            badgeTone: 'hot',
            seq: [['4', ''], ['+2', 'op'], ['6', ''], ['×2', 'op'], ['12', ''], ['−1', 'op'], ['11', ''], ['+2', 'op'], ['13', ''], ['×2', 'op'], ['26', 'ans']],
            bullets: ['<b>Siklus 4:</b> 10, 12, 24, 21, 7, 9, 18, 15 → 5. Operasinya +2, ×2, −3, ÷3, lalu ulangi.'],
            formula: 'Tulis operasi di atas tiap panah! Cari blok operasi yang berulang. Posisi di dalam blok menentukan operasi berikutnya.',
            qa: {
              q: 'Lengkapi: 5, 10, 8, 16, 14, 28, …',
              a: '26',
              fast: 'Panah berulang: ×2, −2, ×2, −2, ×2 → berikutnya −2: 28 − 2 = 26.'
            }
          },
          /* --- Tipe 11: Fibonacci & Modifikasi --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 11 · Fibonacci &amp; Jumlah Dua Suku Sebelumnya + c',
            badge: 'Favorit BKN',
            badgeTone: 'tiu',
            seq: [['2', ''], ['4', ''], ['8', ''], ['14', ''], ['24', ''], ['40', 'ans']],
            formula: 'Fibonacci: <b>Uₙ = Uₙ₋₁ + Uₙ₋₂</b> &nbsp;|&nbsp; Variasi: <b>Uₙ = Uₙ₋₁ + Uₙ₋₂ + c</b>',
            qa: {
              q: 'Lengkapi: 2, 4, 8, 14, 24, … (ada konstanta tambahan)',
              a: '40',
              fast: 'Cek U₃ − (U₁+U₂): 8 − 6 = +2; 14 − 12 = +2; 24 − 22 = +2 → konstan +2! Jadi 14 + 24 + 2 = 40.'
            }
          },
          /* --- Tipe 12: Tribonacci --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 12 · Tribonacci (Jumlah 3 Suku Sebelumnya)',
            badge: 'Variasi',
            badgeTone: 'tiu',
            seq: [['1', ''], ['1', ''], ['2', ''], ['4', ''], ['7', ''], ['13', ''], ['24', 'ans']],
            formula: 'Uₙ = Uₙ₋₁ + Uₙ₋₂ + Uₙ₋₃',
            qa: {
              q: 'Lengkapi: 1, 2, 3, 6, 11, 20, …',
              a: '37',
              fast: 'Cek jumlah 3 suku terakhir: 1+2+3=6, 2+3+6=11, 3+6+11=20 → 6 + 11 + 20 = 37.'
            }
          },
          /* --- Tipe 13: Kuadrat, Kubik & Koreksi --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 13 · Kuadrat, Kubik, &amp; Koreksi (n²±c, n(n+1), n³±c)',
            badge: 'Wajib Hafal',
            badgeTone: 'hot',
            table: {
              headers: ['Nama', 'Rumus', 'Contoh Deret'],
              rows: [
                ['Kuadrat', 'n²', '1, 4, 9, 16, 25, <b>36</b>'],
                ['Kuadrat + 1 / − 1', 'n² + 1 / n² − 1', '2, 5, 10, 17, 26, <b>37</b>'],
                ['Pronik / Persegi Panjang', 'n(n + 1)', '2, 6, 12, 20, 30, <b>42</b>'],
                ['Segitiga', 'n(n + 1) ÷ 2', '1, 3, 6, 10, 15, <b>21</b>'],
                ['Kubik (Pangkat 3)', 'n³', '1, 8, 27, 64, 125, <b>216</b>'],
                ['Kubik − 1', 'n³ − 1', '0, 7, 26, 63, 124, <b>215</b>']
              ]
            },
            qa: {
              q: 'Lengkapi: 3, 6, 11, 18, 27, …',
              a: '38',
              fast: 'Dekat angka kuadrat 1,4,9,16,25 → semua ditambah 2 (n² + 2). Jadi 6² + 2 = 38.'
            }
          },
          /* --- Tipe 14 & 15: Pecahan, Desimal & Persen --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 14 · Deret Pecahan, Desimal &amp; Campuran',
            badge: 'Trik Mudah',
            badgeTone: 'tiu',
            bullets: [
              '<b>Pecahan:</b> pisahkan <b>baris pembilang</b> (atas) dan <b>baris penyebut</b> (bawah) — cari polanya masing-masing!',
              '<b>Desimal:</b> kalikan semua suku dengan 10 atau 100 agar jadi bilangan bulat, atau ubah ke pecahan.',
              '<b>Persen / campuran:</b> samakan dulu formatnya (semua persen atau semua desimal).'
            ],
            qa: {
              q: 'Lengkapi: 1/2, 3/4, 5/8, 7/16, …',
              a: '9/32',
              fast: 'Atas: 1, 3, 5, 7 (+2) → <b>9</b>. Bawah: 2, 4, 8, 16 (×2) → <b>32</b>.'
            }
          },
          /* --- Tipe 16: Prima & Faktor --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 15 · Deret Bilangan Prima &amp; Kombinasi Prima',
            badge: 'Hafal Cepat',
            badgeTone: 'tiu',
            core: 'Hafalkan prima pertama: <b>2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47</b>. (Ingat: <b>1 bukan prima</b>; <b>2 satu-satunya prima genap</b>!)',
            qa: {
              q: 'Lengkapi deret selisih prima: 10, 12, 15, 20, 27, …',
              a: '38',
              fast: 'Selisih: +2, +3, +5, +7 (bilangan prima!). Prima berikut +11 → 27 + 11 = 38.'
            }
          },
          /* --- Tipe 17: Deret Huruf --- */
          {
            type: 'card',
            accent: 'tiu',
            title: 'Pola 16 · Deret Huruf (Ubah ke Angka A=1 … Z=26!)',
            badge: 'Kunci 5 Detik',
            badgeTone: 'hot',
            core: 'Tulis jangkar alfabet di kertas buram: <b>E = 5 · J = 10 · O = 15 · T = 20 · Y = 25 (EJOTY!)</b>. Setelah Z balik ke A (mod 26).',
            bullets: [
              '<b>Konstan:</b> A, C, E, G → (+2) → I.',
              '<b>Bertingkat:</b> B(2), D(4), G(7), K(11) → +2,+3,+4,+5 → P(16).',
              '<b>Selang-seling:</b> A, Z, B, Y, C → X (pasangan depan-belakang A-Z, B-Y, C-X!).'
            ],
            qa: {
              q: 'Lengkapi: C, F, J, O, …',
              a: 'U',
              fast: 'Ubah ke angka: 3, 6, 10, 15 → beda +3, +4, +5 → berikut +6 = 21. Dari T=20 maju 1 → <b>U</b>!'
            }
          },

          /* --- Tipe 17: KOTAK ANGKA & SEGITIGA ANGKA --- */
          {
            type: 'card',
            span: 2,
            accent: 'tiu',
            title: 'Pola 17 · Kotak Angka 3×3, Kotak Ajaib, 4 Sudut → Tengah &amp; Segitiga Angka',
            badge: 'Visual Gambar',
            badgeTone: 'tiu',
            svgDiagram: 'tiuKotakSegitiga',
            bullets: [
              '<b>Kotak 3×3 per baris:</b> cari aturan K3 dari K1 & K2 (jumlah, kali, kali+tambah, K1²−K2). <b>WAJIB uji di 2 baris</b> sebelum menghitung baris yang ada tanda tanya!',
              '<b>Kotak Ajaib 3×3</b> (jumlah baris = kolom = diagonal): <b>Pusat = Jumlah garis ÷ 3</b>, jadi Jumlah garis = <b>3 × angka tengah</b>!',
              '<b>Kotak 4 Sudut → Tengah:</b> coba urut: jumlah semua sudut → selisih kali diagonal <code>(KA×KaB)−(KaA×KB)</code> → jumlah hasil kali baris.',
              '<b>Segitiga 3 Sudut (T, L, R) → Tengah:</b> coba <code>T+L+R</code> → <code>(T×L)+R</code> → <code>(T+L)×R</code>.'
            ],
            qa: {
              q: 'Kotak ajaib 3×3 memiliki angka tengah 12. Jika baris bawah berisi 15, 8, dan ?, berapakah nilai ?',
              a: '13',
              fast: 'Jumlah tiap garis = 3 × tengah = 3 × 12 = 36. Jadi ? = 36 − (15 + 8) = <b>13</b>.'
            }
          },

          /* --- Tipe 18: DERET TABEL INDEKS LOMPAT (LENGKAP!) --- */
          {
            type: 'card',
            span: 2,
            accent: 'gold',
            title: 'Pola 18 · Deret Tabel Indeks Lompat (7 Variasi)',
            badge: 'Tipe Baru BKN',
            badgeTone: 'hot',
            core: 'Soal menampilkan tabel pasangan <b>(Suku ke-n, Nilai Uₙ)</b> yang acak/melompat. <b>Aturan emas:</b> selalu urutkan nomor suku dari kecil ke besar dulu, lalu pilih rumus di bawah:',
            table: {
              headers: ['Variasi Tabel', 'Rumus Cepat', 'Contoh Mini &amp; Jawaban'],
              rows: [
                ['<b>1. Indeks lompat acak</b>', 'd = (Uⱼ − Uᵢ) ÷ (j − i)<br>Uₙ = Uₖ + (n − k) × d', 'U₄=10, U₉=25 → d = 15÷5 = 3. Maka U₁₂ = 25 + 3×3 = <b>34</b>.'],
                ['<b>2. Mundur / negatif</b>', 'Jika n &lt; k, jarak (n − k) <b>bertanda negatif</b>!', 'U₁₀=20, d=7 → U₆ = 20 + (−4)×7 = <b>−8</b>.'],
                ['<b>3. Barisan turun lewat nol</b>', 'Beda d &lt; 0: maju = makin kecil.', 'U₂=18, U₆=−2 → d = −20÷4 = −5. Maka U₁₀ = −2 + 4×(−5) = <b>−22</b>.'],
                ['<b>4. Cari nomor suku (n)</b>', 'n = k + (Uₙ − Uₖ) ÷ d, untuk d ≠ 0', 'U₅=12, d=4, cari n saat Uₙ=52 → n = 5 + 40÷4 = <b>15</b>.'],
                ['<b>5. Ganjil &amp; genap terpisah</b>', 'Lompatan satu paritas = <b>(j − i) ÷ 2</b>!', 'U₃=5, U₇=17 (2 lompatan ganjil) → d = 12÷2 = 6. Maka U₁₁ = 17 + 2×6 = <b>29</b>.'],
                ['<b>6. Siklus 2 / 3 beda</b>', 'Hitung 1 putaran utuh (net = d₁+d₂[+d₃]), lompat kelipatan penuh, lalu sisa langkah.', 'U₁=10, beda berulang (+6, −2) → net = +4 per 2 langkah. U₉ (4 siklus) = 10 + 4×4 = <b>26</b>; U₁₀ = 26+6 = <b>32</b>.'],
                ['<b>7. Beda kedua tetap (c)</b>', 't = n − k, d = Uₖ₊₁ − Uₖ<br>Uₙ = Uₖ + t·d + t(t−1)·c ÷ 2', 'U₁=2, U₂=5 (+3), U₃=10 (+5) → d=3, c=+2. U₆ (t=5) = 2 + 15 + 5×4×2÷2 = <b>37</b>.']
              ]
            },
            trap: '⚠️ Jebakan nomor 1 di deret tabel: lupa membagi dengan <b>2</b> pada barisan ganjil-genap terpisah! Dari U₃ ke U₇ itu <b>2 lompatan ganjil</b> (3→5→7), bukan 4.'
          }
        ]
      },

      /* 2. PECAHAN, PERSEN, PANGKAT & AKAR */
      {
        id: 'tiu-berhitung-kilat',
        num: '2',
        title: 'Berhitung Kilat: Pecahan, Persen, Pangkat, Menara Pangkat &amp; Akar',
        subtitle: 'Hafal tabel konversi sekali seumur hidup — hemat 20 detik per soal berhitung!',
        cols: 2,
        blocks: [
          {
            type: 'card',
            span: 2,
            accent: 'tiu',
            title: 'Tabel Wajib Hafal: Pecahan = Persen = Desimal',
            badge: 'Tempel Dinding',
            badgeTone: 'hot',
            table: {
              headers: ['Pecahan', 'Persen', 'Desimal', 'Pecahan', 'Persen', 'Desimal'],
              rows: [
                ['1/2', '50%', '0,5', '1/8', '12,5%', '0,125'],
                ['1/3', '33,33%', '0,333…', '3/8', '37,5%', '0,375'],
                ['2/3', '66,67%', '0,666…', '5/8', '62,5%', '0,625'],
                ['1/4', '25%', '0,25', '7/8', '87,5%', '0,875'],
                ['3/4', '75%', '0,75', '1/6', '16,67%', '0,1666…'],
                ['1/5 · 2/5', '20% · 40%', '0,2 · 0,4', '1/9', '11,11%', '0,111…'],
                ['3/5 · 4/5', '60% · 80%', '0,6 · 0,8', '1/11', '9,09%', '0,0909…']
              ]
            },
            mnemonic: '🧠 <b>Trik Desimal Berulang:</b> 0,aa… = a/9 · 0,abab… = ab/99! Contoh: 0,2727… = 27/99 = <b>3/11</b>!'
          },
          {
            type: 'card',
            accent: 'tiu',
            title: 'Rumus Emas Pangkat, Menara Pangkat &amp; Akar',
            bullets: [
              '<code>aᵐ × aⁿ = aᵐ⁺ⁿ</code> &nbsp;|&nbsp; <code>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</code>',
              '<code>(aᵐ)ⁿ = aᵐˣⁿ</code> (pangkat <b>DIKALI</b>)',
              '<b>Menara pangkat</b> <code>a<sup>mⁿ</sup></code>: hitung dari <b>ATAS</b>! Contoh: <code>2<sup>3²</sup> = 2⁹ = 512</code> ≠ <code>(2³)² = 2⁶ = 64</code>.',
              '<code>a⁻ⁿ = 1/aⁿ</code> (a ≠ 0, ambil kebalikan)',
              '<code>√(a² − b²) = √((a−b)(a+b))</code> — jalan pintas hitung besar!',
              '<b>Dua akar:</b> <code>√(m+n ± 2√(mn)) = √m ± √n</code> (m ≥ n ≥ 0).'
            ],
            qa: {
              q: 'Hitung cepat: 52 × 48 − 50²',
              a: '−4',
              fast: '(50+2)(50−2) − 50² = 50² − 2² − 50² = <b>−4</b> (selesai 2 detik!).'
            }
          },
          {
            type: 'card',
            accent: 'tiu',
            title: 'KPK, FPB &amp; Pecahan Teleskopik',
            bullets: [
              '<b>KPK</b> (jadwal bertemu lagi / kelipatan bersama): ambil <i>semua</i> prima dengan <b>pangkat tertinggi</b>.',
              '<b>FPB</b> (membagi paket sama banyak): ambil prima <i>sama saja</i> dengan <b>pangkat terendah</b>.',
              '<b>Bandingkan 2 pecahan:</b> kali silang! (a/b vs c/d → bandingkan <b>a×d</b> vs <b>b×c</b>).',
              '<b>Deret teleskopik:</b> <code>1/(n(n+1)) = 1/n − 1/(n+1)</code> → tengahnya saling mencoret, tinggal <b>ujung awal − ujung akhir</b>!'
            ],
            qa: {
              q: 'Hitung: 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5)',
              a: '4/5',
              fast: '(1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = <b>4/5</b>.'
            }
          },
          {
            type: 'card',
            span: 2,
            accent: 'gold',
            title: '8 Jurus Hitung Cepat TIU (Ringkas &amp; Mudah Dipahami)',
            badge: 'Praktis',
            badgeTone: 'hot',
            table: {
              headers: ['Jurus', 'Pola', 'Cara Cepat', 'Contoh'],
              rows: [
                ['<b>1. Akar dalam Akar</b>', '<code>√(a ± 2√b)</code>', 'Cari 2 angka yang jika ditambah = <i>a</i> dan dikali = <i>b</i>, lalu beri tanda akar pada keduanya (tanda ikut soal; angka besar di depan untuk tanda −).', '<code>√(12 + 2√35) = √7 + √5</code>'],
                ['<b>2. Akar Tak Terhingga</b>', '<code>√(n ± √(n ± …))</code>', 'Cari 2 angka berurutan yang hasil kalinya = <i>n</i>. Tanda <b>+</b> ambil angka besar, tanda <b>−</b> ambil angka kecil.', '<code>√(20 − √(20 − …))</code> (4×5) = <b>4</b>'],
                ['<b>3. Pangkat Kembar</b>', 'Penjumlahan berulang pangkat sama', 'Hitung jumlah suku yang sama lalu ubah ke perkalian. Kali: pangkat ditambah. Bagi: pangkat dikurangi.', '<code>(3⁵⁰ + 3⁵⁰ + 3⁵⁰) ÷ 3⁴⁸ = (3¹ × 3⁵⁰) ÷ 3⁴⁸ = 3³ = 27</code>'],
                ['<b>4. Selisih Kuadrat</b>', '<code>a² − b²</code>', 'Tidak perlu dikuadratkan satu per satu. Pecah menjadi <code>(a + b)(a − b)</code>.', '<code>120² − 119² = (239)(1) = 239</code>'],
                ['<b>5. Masukkan ke Dalam Akar (P vs Q)</b>', '<code>a√b</code> vs angka lain', 'Masukkan angka di luar akar ke dalam akar dengan dikuadratkan: <code>a√b = √(a² × b)</code>, lalu bandingkan.', '<code>5√6</code> vs <code>6</code> → <code>√(25×6)</code> vs <code>√36</code> → <code>√150 &gt; √36</code>'],
                ['<b>6. Deret Pasangan</b>', '<code>(1−2)+(3−4)+…+(99−100)</code>', 'Hitung hasil 1 pasangan kurung, lalu kalikan banyaknya pasangan (angka terakhir ÷ 2).', '<code>50 pasang × (−1) = −50</code>'],
                ['<b>7. Angka Kembar Selisih 1</b>', '<code>n² − (n−1)(n+1)</code>', 'Bilangan tengah kuadrat dikurang (kiri × kanan) selalu = <b>1</b> (kalau dibalik jadi <b>−1</b>).', '<code>2027² − (2026 × 2028) = 1</code>'],
                ['<b>8. Perkalian Pecahan Berantai</b>', '<code>(1−1/2)×(1−1/3)×…×(1−1/n)</code>', 'Ubah ke pecahan biasa (<code>1/2 × 2/3 × … × (n−1)/n</code>). Angka tengah saling coret, sisa pembilang depan per penyebut belakang.', '<code>(1−1/2)×…×(1−1/50) = 1/50</code>']
              ]
            },
            core: 'Untuk soal gabungan perbandingan <b>P vs Q</b>, bereskan tiap bagian dengan jurus di atas satu per satu, lalu tutup dengan <b>Jurus 5</b> (masukkan angka luar ke dalam akar) agar tidak perlu menebak desimal.'
          }
        ]
      },

      /* 3. SOAL CERITA (12 RUMUS FAVORIT!) */
      {
        id: 'tiu-soal-cerita',
        num: '3',
        title: '12 Rumus Soal Cerita TIU Paling Sering Keluar',
        subtitle: 'Dilengkapi diagram Jarak–Kecepatan–Waktu (J-K-W), papasan, menyusul, proyek berhenti, dan trik hitung cepat!',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            span: 2,
            svgDiagram: 'tiuPapasan',
            caption: 'Saat saling mendekat, jumlahkan laju untuk mendapatkan laju penutupan jarak.'
          },
          {
            type: 'card',
            span: 2,
            accent: 'tiu',
            title: 'Master Tabel Rumus Soal Cerita + Contoh Akurat',
            table: {
              headers: ['Tipe Soal', 'Rumus Cepat', 'Contoh Mini &amp; Jawaban'],
              rows: [
                ['<b>1. Senilai vs Berbalik Nilai</b>', 'Senilai: <code>A₁/B₁ = A₂/B₂</code> (searah)<br>Berbalik: <code>A₁×B₁ = A₂×B₂</code> (pekerja–hari)', '12 orang → 10 hari; 15 orang → 12×10 ÷ 15 = <b>8 hari</b>.'],
                ['<b>2. Proyek Terhenti</b>', '<code>Orang total = Sisa orang-hari ÷ Sisa hari efektif</code>', '10 org × 12 hr = 120. Kerja 2 hr (20), libur 2 hr → sisa 100 ÷ 8 hr = 12,5 → min. <b>13 org</b> (+3).'],
                ['<b>3. Kerja Bersama (2 orang)</b>', '<code>t = (A × B) ÷ (A + B)</code>', 'A=6 jam, B=3 jam → (6×3)÷(6+3) = <b>2 jam</b>.'],
                ['<b>4. Papasan (jam sama)</b>', '<code>t = Jarak ÷ (K₁ + K₂)</code>', '240 km, 50 &amp; 70 km/jam → 240 ÷ 120 = <b>2 jam</b>.'],
                ['<b>5. Papasan (beda jam)</b>', 'Kurangi dulu jarak yang sudah ditempuh yg duluan, lalu ÷ (K₁+K₂).', '200 km, A=40 km/jam duluan ½ jam (20 km) → sisa 180 ÷ (40+50) = <b>2 jam</b> stlh B jalan.'],
                ['<b>6. Menyusul</b>', '<code>t = Selisih jarak awal ÷ (K_cepat − K_lambat)</code>', 'A=40 km/jam duluan 30 mnt (20 km). B=60 km/jam → 20 ÷ 20 = <b>1 jam</b> stlh B jalan.'],
                ['<b>7. Kecepatan Rata-rata PP</b>', 'Sama jarak: <code>2·v₁·v₂ ÷ (v₁+v₂)</code> (Bukan (v₁+v₂)/2!)', 'Pergi 60, pulang 40 → 2×60×40 ÷ 100 = <b>48 km/jam</b>.'],
                ['<b>8. Diskon Ganda</b>', '<code>Total = d₁ + d₂ − (d₁·d₂ ÷ 100)</code>', 'Diskon 20% + 10% = 30% − 2% = <b>28%</b> (bukan 30%!).'],
                ['<b>9. Nilai Awal (Persen Balik)</b>', '<code>Awal = Akhir ÷ (1 ± persen)</code>', 'Setelah diskon 20% jadi Rp160 rb → 160 ÷ 0,8 = <b>Rp200 rb</b>.'],
                ['<b>10. Rata-rata Gabungan</b>', '<code>x̄ = (n₁x₁ + n₂x₂) ÷ (n₁ + n₂)</code>', '4 org rata 70 + 6 org rata 80 → (280+480)÷10 = <b>76</b>.'],
                ['<b>11. Campuran / Pelarut</b>', 'Zat terlarut tetap! <code>C₂ = Zat awal ÷ Volume akhir</code>', '100 mL 30% (=30 mL zat) + 50 mL air → 30 ÷ 150 = <b>20%</b>.'],
                ['<b>12. Skala Luas</b>', '<code>Skala 1 : n → Luas asli = luas denah × n²</code> (samakan satuan!)', '1:200 (1 cm = 2 m). Denah 4×5 cm → asli 8×10 = <b>80 m²</b>.']
              ]
            },
            svgDiagram: 'tiuSegitigaJKW',
            trap: '⚠️ 3 jebakan klasik: (1) Diskon 50% + 50% = <b>75%</b> (bukan gratis!). (2) Naik 20% lalu turun 20% = <b>turun 4%</b>. (3) Rata-rata kecepatan PP <i>bukan</i> rata-rata biasa!'
          }
        ]
      },

      /* 4. PERBANDINGAN KUANTITATIF, VENN, PELUANG */
      {
        id: 'tiu-kuantitatif-peluang',
        num: '4',
        title: 'Perbandingan Kuantitatif (P vs Q), Diagram Venn, Permutasi &amp; Peluang',
        subtitle: 'Kapan pakai Permutasi vs Kombinasi, dan rumus "Tepat Dua" di Diagram Venn!',
        cols: 2,
        blocks: [
          {
            type: 'visual',
            svgDiagram: 'tiuVenn',
            caption: 'Diagram Venn 2 Himpunan: Total = A + B − Irisan + Luar'
          },
          {
            type: 'card',
            accent: 'tiu',
            title: 'Permutasi vs Kombinasi &amp; Peluang',
            table: {
              headers: ['Konsep', 'Ciri', 'Rumus'],
              rows: [
                ['<b>Permutasi (P)</b>', 'Urutan <b>PENTING</b> (ketua-sekretaris, juara 1-2-3, kode PIN)', '<code>n! ÷ (n−r)!</code>'],
                ['<b>Kombinasi (C)</b>', 'Urutan <b>TIDAK penting</b> (panitia, jabat tangan, ambil bola)', '<code>n! ÷ (r!(n−r)!)</code>'],
                ['<b>Siklis (meja bundar)</b>', 'Duduk melingkar sebanyak n orang', '<code>(n − 1)!</code>'],
                ['<b>Peluang (P(A))</b>', 'Untuk hasil yang sama mungkin', '<code>n(A) ÷ n(S)</code>']
              ]
            },
            qa: {
              q: 'Dari 5 calon akan dipilih 2 orang menjadi Ketua dan Wakil Ketua. Berapa susunan mungkin?',
              a: '20 susunan',
              fast: 'Ada jabatan berbeda → urutan penting → <b>Permutasi</b>: 5 × 4 = <b>20</b>. (Jika hanya "2 anggota panitia" → Kombinasi: 20 ÷ 2 = 10).'
            }
          },
          {
            type: 'card',
            accent: 'gold',
            title: 'Jebakan Perbandingan Kuantitatif (P vs Q)',
            bullets: [
              '<b>Cek tanda variabel!</b> Bila soal cuma bilang <i>"x bilangan real tak nol"</i>, uji <b>x = 2, x = ½, dan x = −2</b>! Bila hasil berubah → <i>"Tidak dapat ditentukan"</i>.',
              '<b>Coret faktor positif</b> di kiri & kanan agar cepat (bila negatif, tanda pertidaksamaan <b>dibalik</b>!).',
              '<b>Bandingkan pangkat besar</b> pakai FPB pangkat: <code>2³⁰ vs 3²⁰</code> → <code>(2³)¹⁰ vs (3²)¹⁰</code> → <code>8¹⁰ &lt; 9¹⁰</code>!'
            ],
            qa: {
              q: 'Diketahui x adalah bilangan real tak nol. Bandingkan P = 3x dan Q = 4x.',
              a: 'Hubungan P dan Q tidak dapat ditentukan',
              fast: 'Uji x = 1 → P(3) &lt; Q(4). Uji x = −1 → P(−3) &gt; Q(−4). Berubah tanda = <b>data tak cukup</b>!'
            }
          },
          {
            type: 'card',
            accent: 'tiu',
            title: 'Diagram Venn 2 &amp; 3 Himpunan',
            bullets: [
              '<b>2 Himpunan:</b> <code>Total = |A| + |B| − |A∩B| + jumlah di luar kedua himpunan</code>.',
              '<b>3 Himpunan (Tepat Dua):</b> <code>|A∩B| + |A∩C| + |B∩C| − 3|A∩B∩C|</code>.',
              '<b>Trik 1 detik:</b> gambar sebanyak himpunan dan isi <b>irisan terdalam lebih dulu</b>.'
            ],
            qa: {
              q: '40 siswa: 25 suka MTK, 20 suka Fisika, 10 suka keduanya. Berapa siswa yang tidak menyukai satu pun?',
              a: '5 siswa',
              fast: 'Yang suka min. 1 = 25 + 20 − 10 = 35. Sisa = 40 − 35 = <b>5</b>.'
            }
          }
        ]
      },

      /* 5. VERBAL, SILOGISME, ANALITIS & FIGURAL */
      {
        id: 'tiu-verbal-figural',
        num: '5',
        title: 'Verbal (Analogi, Silogisme, Analitis, Induktif) &amp; Figural',
        subtitle: 'Trik logika tanpa salah tafsir + checklist 5 poin gambar & jaring-jaring kubus!',
        cols: 2,
        blocks: [
          {
            type: 'card',
            accent: 'tiu',
            title: 'Rumus Emas Silogisme &amp; Negasi',
            table: {
              headers: ['Bentuk', 'Aturan Sah (100% Benar)'],
              rows: [
                ['<b>Rantai (Silogisme)</b>', 'Jika <code>P → Q</code> dan <code>Q → R</code>, maka <code>P → R</code>.'],
                ['<b>Modus Ponens</b>', '<code>P → Q</code> dan <b>P terjadi</b> → pasti <b>Q</b>.'],
                ['<b>Modus Tollens</b>', '<code>P → Q</code> dan <b>¬Q terjadi</b> → pasti <b>¬P</b>.'],
                ['<b>Kontraposisi (Ekuivalen!)</b>', '<code>P → Q</code> ≡ <b><code>¬Q → ¬P</code></b> (juga ≡ <code>¬P ∨ Q</code>).'],
                ['<b>Negasi Kuantor</b>', '¬(Semua A = B) ≡ <b>Ada A yang bukan B</b>.<br>¬(Ada A = B) ≡ <b>Tidak ada A yang B</b>.'],
                ['<b>"P hanya jika Q"</b>', 'Panah tetap <b><code>P → Q</code></b> (bukan Q → P!).'],
                ['<b>Bantah Implikasi</b>', '¬(P → Q) ≡ <b><code>P ∧ ¬Q</code></b> (syarat terpenuhi, akibat gagal).'],
                ['<b>Aturan "Sebagian"</b>', 'Jika <b>semua A termasuk B</b> dan <b>sebagian A termasuk C</b>, ada anggota A yang termasuk B dan C. Dua kelompok “sebagian” belum tentu memiliki anggota yang sama.']
              ]
            },
            trap: '⚠️ Jebakan klasik: <code>P → Q</code> <b>TIDAK</b> sama dengan <code>Q → P</code> maupun <code>¬P → ¬Q</code>!'
          },
          {
            type: 'card',
            accent: 'tiu',
            title: 'Analogi, Penalaran Analitis &amp; Induktif',
            bullets: [
              '<b>Analogi (Padanan):</b> buat <b>1 kalimat jembatan spesifik</b> + jaga urutan (kiri→kanan) & jenis kata! (Contoh: <i>"<b>Guru</b> bekerja di <b>sekolah</b>"</i> → <i>"<b>Dokter</b> bekerja di <b>rumah sakit</b>"</i>).',
              '<b>Analitis (Urutan/Meja):</b> tulis simbol posisi <code>1 2 3 4 5</code>. Taruh syarat yang <b>pasti</b> dulu, lalu pasang blok pasangan (mis. A sebelah B), baru eliminasi opsi yang melanggar.',
              '<b>Induktif:</b> pilih simpulan yang <b>paling kuat didukung data</b> — hindari kata ekstrem <i>"semua / pasti / selalu"</i> jika bukti hanya sebagian!'
            ],
            qa: {
              q: 'Semua peserta membawa kartu. Sebagian peserta membawa payung. Simpulan yang sah?',
              a: 'Sebagian peserta membawa kartu dan payung',
              fast: 'Ambil kelompok yang disebut “sebagian”. Terapkan aturan “semua” hanya jika kelompok itu termasuk dalam subjek aturan.'
            }
          },
          {
            type: 'card',
            span: 2,
            accent: 'tiu',
            title: 'Figural (Serial, Analogi, Matriks 3×3) &amp; Jaring-Jaring Kubus',
            svgDiagram: 'tiuKubusFigural',
            bullets: [
              '<b>Checklist 5 Hal (urut dari paling mudah):</b> <b>(1) Jumlah elemen</b> → <b>(2) Warna/arsiran</b> (hitam↔putih) → <b>(3) Rotasi</b> (45°/90°/180° searah atau lawan jarum jam) → <b>(4) Pencerminan</b> (kiri↔kanan / atas↔bawah) → <b>(5) Matriks XOR</b> (elemen sama hilang, berbeda tetap muncul!).',
              '<b>Trik Dadu / Jaring Kubus:</b> sisi yang <b>dipisahkan 1 kotak lurus</b> pasti <b>berhadapan</b> (tidak pernah bersebelahan!). Jadi kalau dua sisi berhadapan terlihat bersama di kubus 3D → <b>pasti SALAH</b>!'
            ],
            qa: {
              q: 'Pada jaring kubus berbentuk salib (4 kotak vertikal: A–B–C–D, sayap kiri E dan kanan F menempel di B). Sisi mana yang berhadapan?',
              a: 'A↔C, B↔D, dan E↔F',
              fast: 'Lompati 1 kotak lurus! A (lompat B) ↔ C; B (lompat C) ↔ D; sisa sayap kiri-kanan E ↔ F.'
            }
          }
        ]
      }
    ]
  };
})();
