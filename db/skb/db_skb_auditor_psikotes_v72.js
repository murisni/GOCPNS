/* ==========================================================================
   BANK SOAL KHUSUS PSIKOTES BPKP — AUDITOR AHLI PERTAMA (v72)
   30 soal latihan terstruktur dalam tiga kelompok:
   1. Psikotes Kognitif, Penalaran Analitis, Numerik & Spasial Matrix (10 soal)
   2. Psikotes Ketelitian Klerikal KKA, SP2D, BAS & Log Audit Trail IT (10 soal)
   3. Penilaian situasi kerja (SJT latihan, skor 1–5) (10 soal)
   Seluruh soal dipetakan 1-to-1 ke modul aud-bpkp-psikotes-v72 (fam: aud72-psi-*).
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  // Matriks Spasial SVG 1: Pola 3x3 Rotasi + Pergeseran Titik & Bentuk (Kunci: sudut 45° + titik tengah kanan-bawah)
  const SVG_MATRIKS_1 = `<svg viewBox="0 0 360 190" width="100%" style="max-width:360px;background:#fff;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Matriks 3x3 pola rotasi garis dan titik">
    <rect x="6" y="6" width="174" height="174" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
    <line x1="64" y1="6" x2="64" y2="180" stroke="#94a3b8" stroke-width="1"/>
    <line x1="122" y1="6" x2="122" y2="180" stroke="#94a3b8" stroke-width="1"/>
    <line x1="6" y1="64" x2="180" y2="64" stroke="#94a3b8" stroke-width="1"/>
    <line x1="6" y1="122" x2="180" y2="122" stroke="#94a3b8" stroke-width="1"/>
    <!-- Baris 1: panah berotasi 90 deg searah jarum jam; lingkaran bergantian putih-hitam-putih -->
    <line x1="20" y1="35" x2="50" y2="35" stroke="#0f172a" stroke-width="2.5"/><circle cx="50" cy="35" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
    <line x1="93" y1="20" x2="93" y2="50" stroke="#0f172a" stroke-width="2.5"/><circle cx="93" cy="50" r="4" fill="#0f172a"/>
    <line x1="166" y1="35" x2="136" y2="35" stroke="#0f172a" stroke-width="2.5"/><circle cx="136" cy="35" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
    <!-- Baris 2: mulai dari bawah (270/90) -> kiri -> atas; lingkaran hitam-putih-hitam -->
    <line x1="35" y1="78" x2="35" y2="108" stroke="#0f172a" stroke-width="2.5"/><circle cx="35" cy="108" r="4" fill="#0f172a"/>
    <line x1="108" y1="93" x2="78" y2="93" stroke="#0f172a" stroke-width="2.5"/><circle cx="78" cy="93" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
    <line x1="151" y1="108" x2="151" y2="78" stroke="#0f172a" stroke-width="2.5"/><circle cx="151" cy="78" r="4" fill="#0f172a"/>
    <!-- Baris 3: kiri -> atas -> [?] harus mengarah ke KANAN (0 deg) + lingkaran PUTIH di kanan -->
    <line x1="50" y1="151" x2="20" y2="151" stroke="#0f172a" stroke-width="2.5"/><circle cx="20" cy="151" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
    <line x1="93" y1="166" x2="93" y2="136" stroke="#0f172a" stroke-width="2.5"/><circle cx="93" cy="136" r="4" fill="#0f172a"/>
    <text x="151" y="157" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#dc2626">?</text>
    <!-- Keterangan Ringkas -->
    <text x="192" y="34" font-family="Arial" font-size="10.5" font-weight="700" fill="#0f172a">Pola Matriks 3×3:</text>
    <text x="192" y="52" font-family="Arial" font-size="9.5" fill="#334155">Setiap sel memuat batang</text>
    <text x="192" y="66" font-family="Arial" font-size="9.5" fill="#334155">garis lurus dengan kepala</text>
    <text x="192" y="80" font-family="Arial" font-size="9.5" fill="#334155">lingkaran di satu ujung.</text>
    <text x="192" y="104" font-family="Arial" font-size="9.5" fill="#334155">Tentukan posisi arah</text>
    <text x="192" y="118" font-family="Arial" font-size="9.5" fill="#334155">kepala lingkaran &amp; warna</text>
    <text x="192" y="132" font-family="Arial" font-size="9.5" fill="#334155">isi untuk mengisi kotak [?].</text>
  </svg>`;

  // Matriks Spasial SVG 2: Pola XOR Elemen (Simbol sama di kolom 1 & 2 saling meniadakan di kolom 3)
  const SVG_MATRIKS_2 = `<svg viewBox="0 0 360 190" width="100%" style="max-width:360px;background:#fff;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Matriks 3x3 logika XOR garis persegi">
    <rect x="6" y="6" width="174" height="174" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
    <line x1="64" y1="6" x2="64" y2="180" stroke="#94a3b8" stroke-width="1"/>
    <line x1="122" y1="6" x2="122" y2="180" stroke="#94a3b8" stroke-width="1"/>
    <line x1="6" y1="64" x2="180" y2="64" stroke="#94a3b8" stroke-width="1"/>
    <line x1="6" y1="122" x2="180" y2="122" stroke="#94a3b8" stroke-width="1"/>
    <!-- Baris 1: [Kiri+Atas] XOR [Atas+Kanan] => [Kiri+Kanan] -->
    <polyline points="21,49 21,21 49,21" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <polyline points="79,21 107,21 107,49" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="137" y1="21" x2="137" y2="49" stroke="#0f172a" stroke-width="2.5"/><line x1="165" y1="21" x2="165" y2="49" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Baris 2: [Atas+Bawah+Diagonal \] XOR [Atas+Kiri] => [Kiri+Bawah+Diagonal \] -->
    <line x1="21" y1="79" x2="49" y2="79" stroke="#0f172a" stroke-width="2.5"/><line x1="21" y1="107" x2="49" y2="107" stroke="#0f172a" stroke-width="2.5"/><line x1="21" y1="79" x2="49" y2="107" stroke="#0f172a" stroke-width="2.5"/>
    <polyline points="79,107 79,79 107,79" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <polyline points="137,79 137,107 165,107" fill="none" stroke="#0f172a" stroke-width="2.5"/><line x1="137" y1="79" x2="165" y2="107" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Baris 3: [Atas+Bawah+Kiri] XOR [Bawah+Kanan] => [Atas+Kiri+Kanan (huruf U terbalik)] -->
    <polyline points="49,137 21,137 21,165 49,165" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <polyline points="79,165 107,165 107,137" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <text x="151" y="157" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#dc2626">?</text>
    <!-- Keterangan -->
    <text x="192" y="34" font-family="Arial" font-size="10.5" font-weight="700" fill="#0f172a">Uji Visual Logika (XOR):</text>
    <text x="192" y="54" font-family="Arial" font-size="9.5" fill="#334155">Gabungkan segmen garis</text>
    <text x="192" y="68" font-family="Arial" font-size="9.5" fill="#334155">kolom 1 dan kolom 2 pada</text>
    <text x="192" y="82" font-family="Arial" font-size="9.5" fill="#334155">tiap baris. Segmen yang</text>
    <text x="192" y="96" font-family="Arial" font-size="9.5" fill="#dc2626" font-weight="700">muncul ganda hilang,</text>
    <text x="192" y="110" font-family="Arial" font-size="9.5" fill="#334155">hanya segmen tunggal</text>
    <text x="192" y="124" font-family="Arial" font-size="9.5" fill="#334155">yang tampil di kolom 3.</text>
  </svg>`;

  const rotateOptions = (rawOpts, rawScores, baseIdx) => {
    const targetAns = baseIdx % 5;
    const origAns = rawScores.indexOf(5);
    const shift = (origAns - targetAns + 5) % 5;
    const stripped = rawOpts.map(o => String(o).replace(/^[A-E]\.\s*/, ''));
    const options = stripped.map((_, j) => `${LETTERS[j]}. ${stripped[(j + shift) % 5]}`);
    const scores = stripped.map((_, j) => rawScores[(j + shift) % 5]);
    return { options, scores, ans: targetAns };
  };

  const mkMcq = items => items.map(([sub, fam, id, q, rawOpts, ans, trick, explanation, svg], idx) => {
    const rawScores = rawOpts.map((_, i) => (i === ans ? 5 : 0));
    const { options, scores, ans: finalAns } = rotateOptions(rawOpts, rawScores, idx);
    const out = {
      id, examType: 'PSIKOTES_AUDITOR', category: 'SKB', sub, fam, q,
      options, ans: finalAns, scores,
      trick, explanation,
      level: 'HOTS', practice: 'GOCPNS'
    };
    if (id === 'SKB-AUD-PSI7202') {
      out.studyHint = {
        rule: trick,
        example: 'Pada meja lain dengan enam kursi, jika Rina di kursi 1, Dani tepat di kanannya, dan Sari berhadapan dengan Dani, Dani menempati kursi 2 dan Sari kursi 5.',
        steps: ['Isi posisi yang pasti dahulu.', 'Periksa dua kursi di samping Direktur Vendor.'],
        formula: ''
      };
    }
    if (svg) out.svg = svg;
    return out;
  });

  // Penilaian situasi kerja GOCPNS (skala 1–5).
  const mkSjt = items => items.map(([sub, fam, id, q, rawOpts, rawScores, trick, explanation], idx) => {
    const { options, scores, ans: finalAns } = rotateOptions(rawOpts, rawScores, idx + 2);
    return {
      id, examType: 'PSIKOTES_AUDITOR', category: 'SKB', sub, fam, q,
      options, ans: finalAns, scores,
      trick, explanation,
      level: 'HOTS', practice: 'GOCPNS'
    };
  });

  const KOGNITIF = mkMcq([
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7201',
      "Ardi, Bima, Citra, Dita, dan Eko bertugas masing-masing satu hari dari Senin sampai Jumat. Citra bertugas tepat sebelum Eko. Ardi tidak bertugas Senin atau Jumat. Bima bertugas sebelum Dita. Jika Dita bertugas Rabu, Eko bertugas Jumat. Dengan Dita pada Rabu, siapa yang bertugas Senin?",
      [
        "A. Citra",
        "B. Bima",
        "C. Eko",
        "D. Ardi",
        "E. Dita"
      ],
      1,
      "Isi hari yang sudah pasti, lalu gunakan larangan untuk dua tempat yang tersisa.",
      "Dita Rabu, sehingga Eko Jumat dan Citra Kamis. Senin dan Selasa tersisa untuk Bima dan Ardi. Ardi dilarang bertugas Senin, jadi Bima bertugas Senin dan Ardi Selasa."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7202',
      "Auditor IT, Ketua Tim, PPK, Pokja ULP, Direktur Vendor, dan Pengawas Internal duduk di enam kursi yang berjarak sama mengelilingi meja bundar. Semuanya menghadap pusat meja. Auditor IT berhadapan dengan Direktur Vendor. Ketua Tim tepat di kanan Auditor IT dan berhadapan dengan Pengawas Internal. PPK bersebelahan dengan Direktur Vendor dan berhadapan dengan Pokja ULP. Siapa yang duduk tepat di sebelah kanan Ketua Tim?",
      [
        "A. Pengawas Internal",
        "B. Auditor IT",
        "C. Direktur Vendor",
        "D. PPK",
        "E. Pokja ULP"
      ],
      3,
      "Beri nomor enam kursi mengikuti arah kanan orang yang duduk. Pasangan yang berhadapan berjarak tiga posisi.",
      "Mulai dari Auditor IT dan baca berturut-turut ke kanan: Auditor IT → Ketua Tim → PPK → Direktur Vendor → Pengawas Internal → Pokja ULP. Kursi di kedua sisi Direktur Vendor adalah kursi 3 dan 5. Kursi 5 sudah ditempati Pengawas Internal, sehingga PPK berada di kursi 3, tepat di kanan Ketua Tim."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7203',
      "Semua anggota Tim A lulus uji kompetensi. Sebagian anggota Tim A menulis kueri SQL untuk pengujian audit. Semua anggota Tim A yang menulis kueri SQL tersebut mendokumentasikan pekerjaannya. Simpulan manakah yang pasti benar?",
      [
        "A. Sebagian lulusan uji kompetensi tidak menulis kueri SQL.",
        "B. Sebagian lulusan uji kompetensi mendokumentasikan pekerjaannya.",
        "C. Semua anggota Tim A menulis kueri SQL.",
        "D. Semua anggota Tim A mendokumentasikan pekerjaannya.",
        "E. Sebagian penulis kueri SQL berasal dari luar Tim A."
      ],
      1,
      "Ambil satu orang yang dijamin ada, lalu terapkan kedua aturan kepadanya.",
      "Ada anggota Tim A yang menulis kueri SQL. Sebagai anggota, orang itu lulus uji kompetensi. Sebagai penulis kueri di Tim A, ia mendokumentasikan pekerjaannya. Premis tidak memberi kepastian tentang anggota lain atau orang dari luar tim."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7204',
      "Jika server tidak mencatat perubahan hak akses, maka keutuhan transaksi diragukan atau laporan perlu diverifikasi secara manual. Pemeriksaan menunjukkan bahwa keutuhan transaksi tidak diragukan dan laporan tidak perlu diverifikasi secara manual. Apa yang dapat disimpulkan?",
      [
        "A. Server mencatat perubahan hak akses.",
        "B. Server mungkin tidak mencatat perubahan hak akses.",
        "C. Keutuhan transaksi diragukan.",
        "D. Catatan perubahan hak akses telah dihapus.",
        "E. Laporan perlu diverifikasi secara manual."
      ],
      0,
      "Uji dugaan bahwa server tidak mencatat perubahan. Konsekuensi apa yang harus muncul?",
      "Andaikan server tidak mencatat perubahan. Minimal satu akibat dalam aturan harus terjadi, tetapi keduanya tidak terjadi. Karena itu server mencatat perubahan hak akses. Fakta ini belum menilai mutu catatannya."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7205',
      "Perhatikan deret 14, 17, 23, 35, 59, 107, …. Jika pola selisihnya diteruskan, berapa suku ketujuh?",
      [
        "A. 179",
        "B. 193",
        "C. 203",
        "D. 214",
        "E. 166"
      ],
      2,
      "Hitung selisih tiap pasangan suku, lalu cari pola yang menghubungkan selisih-selisih itu.",
      "Selisihnya 3, 6, 12, 24, dan 48. Setiap selisih menjadi dua kali lipat. Tambahkan 96 pada 107 sehingga suku ketujuh adalah 203."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7206',
      "Untuk latihan hitung, sebuah kontrak mengenakan denda tetap 1‰ per hari dari nilai kontrak Rp2.400.000.000. Jika pekerjaan terlambat 15 hari kalender dengan tarif yang sama setiap hari, berapa total dendanya?",
      [
        "A. Rp24.000.000",
        "B. Rp36.000.000",
        "C. Rp48.000.000",
        "D. Rp32.000.000",
        "E. Rp18.000.000"
      ],
      1,
      "Ubah permil menjadi bagian dari seribu. Cari beban satu hari sebelum menghitung seluruh hari.",
      "Satu hari dikenai Rp2.400.000.000 ÷ 1.000 = Rp2.400.000. Denda 15 hari adalah 15 × Rp2.400.000 = Rp36.000.000 berdasarkan ketentuan dalam soal."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7207',
      "Nilai tercatat satu transaksi adalah Rp50.000.000, sedangkan nilai hasil verifikasinya Rp35.000.000. Untuk simulasi ini, kalikan persentase selisih terhadap nilai tercatat dengan Rp200.000.000. Berapa hasilnya?",
      [
        "A. Rp15.000.000",
        "B. Rp45.000.000",
        "C. Rp50.000.000",
        "D. Rp60.000.000",
        "E. Rp75.000.000"
      ],
      3,
      "Cari selisihnya, ubah menjadi bagian terhadap angka tercatat, lalu terapkan bagian yang sama pada angka pembanding.",
      "Selisihnya Rp15.000.000. Dibanding nilai tercatat Rp50.000.000, selisih itu sebesar 30%. Tiga puluh persen dari Rp200.000.000 adalah Rp60.000.000."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7208',
      "Server Alpha dapat memproses semua data dalam 6 jam. Server Beta dapat menyelesaikan pekerjaan yang sama dalam 4 jam. Alpha bekerja sendiri selama 1 jam, lalu Beta bergabung. Keduanya bekerja dengan laju tetap dan pekerjaannya bisa dibagi tanpa pengulangan. Berapa waktu tambahan sejak Beta bergabung?",
      [
        "A. 1 jam 40 menit",
        "B. 2 jam",
        "C. 2 jam 24 menit",
        "D. 1 jam 12 menit",
        "E. 2 jam 15 menit"
      ],
      1,
      "Anggap ada 12 unit data. Tentukan banyak unit yang tersisa dan yang dapat diproses bersama dalam satu jam.",
      "Alpha memproses 2 dari 12 unit dalam satu jam, sehingga tersisa 10 unit. Bersama Beta, lajunya 2 + 3 = 5 unit per jam. Sepuluh unit memerlukan 2 jam."
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7209',
      "Perhatikan matriks 3 × 3. Di sisi mana lingkaran pada kotak kosong dan apa warna isinya?",
      [
        "A. Kanan, putih",
        "B. Kanan, hitam",
        "C. Bawah, putih",
        "D. Kiri, hitam",
        "E. Atas, putih"
      ],
      0,
      "Ikuti posisi ujung lingkaran dan warna isinya secara terpisah di setiap baris.",
      "Pada baris ketiga, posisi lingkaran berputar seperempat putaran dari kiri ke atas lalu ke kanan. Warna isi berganti dari putih ke hitam lalu kembali putih.",
      SVG_MATRIKS_1
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7210',
      "Pada baris ketiga matriks, gabungkan garis dari dua kotak pertama. Garis yang muncul di keduanya dihapus. Sisi mana yang tersisa di kotak bertanda tanya?",
      [
        "A. Bawah dan kanan",
        "B. Keempat sisi dan satu diagonal",
        "C. Kiri, atas, dan kanan",
        "D. Atas dan bawah",
        "E. Atas, bawah, dan garis tengah"
      ],
      2,
      "Buat daftar sisi dari masing-masing kotak. Coret sisi yang muncul dua kali.",
      "Kotak pertama memuat atas, kiri, dan bawah. Kotak kedua memuat bawah dan kanan. Hapus bawah karena muncul dua kali. Sisi yang tersisa adalah kiri, atas, dan kanan.",
      SVG_MATRIKS_2
    ]
  ]);

  const KLERIKAL = mkMcq([
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7211',
      "Bandingkan dua salinan nomor referensi SP2D di tiap baris. Pada pasangan mana dua digit bertukar tempat?\n(1) SP2D-2025-8849102 / SP2D-2025-8849102\n(2) SP2D-2025-7392045 / SP2D-2025-7390245\n(3) SP2D-2025-6104829 / SP2D-2025-6104829\n(4) SP2D-2025-5528190 / SP2D-2025-5528910",
      [
        "A. Pasangan (1) dan (3)",
        "B. Pasangan (2) dan (4)",
        "C. Hanya pasangan (2)",
        "D. Hanya pasangan (4)",
        "E. Tidak ada pasangan"
      ],
      1,
      "Abaikan awalan yang sama, lalu cocokkan digit bagian akhir.",
      "Pada pasangan (2), urutan 20 bertukar menjadi 02. Pada pasangan (4), urutan 19 bertukar menjadi 91. Kedua pasangan lainnya identik."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7212',
      "Manakah baris yang mempunyai kode arsip dan kode akun yang sama persis pada kedua sisi?",
      [
        "A. ARS-591-042 / 533111 ↔ ARS-591-024 / 533111",
        "B. ARS-951-042 / 533111 ↔ ARS-591-042 / 533111",
        "C. ARS-591-042 / 533111 ↔ ARS-591-042 / 533111",
        "D. ARS-591-042 / 533111 ↔ ARS-591-042 / 531311",
        "E. ARS-591-082 / 533111 ↔ ARS-591-042 / 533111"
      ],
      2,
      "Bandingkan blok di sisi kiri dan kanan satu per satu, termasuk kode akun.",
      "Satu-satunya baris yang cocok di setiap blok berisi ARS-591-042 dan 533111 pada kedua sisi. Baris lainnya berbeda pada salah satu blok kode arsip atau kode akun."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7213',
      "Catatan proyek A sebagai berikut. Pengumuman lelang 4 Maret, penetapan pemenang 18 Maret, tanda tangan kontrak 21 Maret, berita acara serah terima (BAST) 19 Maret, dan pencairan 25 Maret. Jika serah terima seharusnya dicatat setelah penandatanganan kontrak, fakta apa yang perlu diperiksa?",
      [
        "A. Penetapan pemenang 14 hari sesudah pengumuman.",
        "B. BAST tercatat dua hari sebelum kontrak.",
        "C. Pencairan tercatat empat hari setelah kontrak.",
        "D. Kontrak tercatat tiga hari setelah penetapan.",
        "E. Pencairan tercatat enam hari setelah BAST."
      ],
      1,
      "Cek dua kejadian yang dihubungkan oleh aturan dalam pertanyaan.",
      "BAST tercatat tanggal 19 Maret, dua hari sebelum kontrak tanggal 21 Maret. Ini selisih kronologi yang harus dikonfirmasi terhadap dokumen sumber. Catatan tanggal saja belum menjelaskan penyebabnya."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7214',
      "Kode verifikasi pada berkas sumber adalah `9A04B8C11F7E2D`. Kode manakah yang sama persis?",
      [
        "A. `9AO4B8C11F7E2D`",
        "B. `9A048BC11F7E2D`",
        "C. `9A04B8CIIF7E2D`",
        "D. `9A04B8C11F7E2D`",
        "E. `9A04B8C1lF7E2D`"
      ],
      3,
      "Bandingkan per blok kecil. Perhatikan huruf dan angka yang bentuknya mirip.",
      "Kode yang cocok adalah `9A04B8C11F7E2D`. Pengecoh mengganti nol dengan O, menukar B dan 8, mengganti dua angka 1 dengan huruf I, atau mengganti angka 1 kedua dengan l kecil."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7215',
      "Rekap pembayaran mencatat tiga baris berikut.\nCV Maju Jaya | Rek. 110293811 | Rp9.850.000\nPT Karya Net | Rek. 110293811 | Rp9.750.000\nUD Sinar Data | Rek. 110293811 | Rp9.900.000\nFakta mana yang terlihat langsung dari rekap?",
      [
        "A. Ketiga pembayaran nilainya sama.",
        "B. Tiga nama penyedia memiliki nomor rekening tujuan yang sama.",
        "C. Dua pembayaran menuju rekening berbeda.",
        "D. Nama penyedia pada ketiga pembayaran sama.",
        "E. Ada satu pembayaran di atas Rp10.000.000."
      ],
      1,
      "Bandingkan tiap kolom. Cari data yang sama pada semua baris meskipun nama penyedianya berbeda.",
      "Nomor rekening 110293811 tercatat pada semua baris, sementara nama penyedia berbeda. Kecocokan itu layak diverifikasi. Rekap ini belum menunjukkan siapa pemilik rekening atau alasan rekeningnya sama."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7216',
      "Data acuan adalah [Satker: 450129 | ID petugas: P-19840512 | Nilai: Rp18.450.250 | Status: FINAL]. Baris mana yang berbeda tepat pada kolom ID petugas?",
      [
        "A. 450129 | P-19840512 | Rp18.540.250 | FINAL",
        "B. 450192 | P-19840512 | Rp18.450.250 | FINAL",
        "C. 450129 | P-19840521 | Rp18.450.250 | FINAL",
        "D. 450129 | P-19840512 | Rp18.450.250 | DRAFT",
        "E. 450129 | P-19840512 | Rp18.450.205 | FINAL"
      ],
      2,
      "Temukan baris yang berbeda pada ID terlebih dahulu, lalu periksa tiga kolom sisanya.",
      "ID P-19840521 berbeda dari acuan P-19840512. Satker, nilai, dan status di baris itu tetap sama. Seluruh baris lainnya mempertahankan ID acuan."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7217',
      "Dalam daftar berikut, satu ID harus merujuk pada satu nama, dan tanggal pada daftar harus sama dengan tanggal pada dokumen.\nID | Nama | Tanggal daftar | Tanggal dokumen\n1. ID-023 | Ahmad Fauzi | 15/08 | 15/08\n2. ID-023 | Ahmad Faozi | 15/08 | 15/08\n3. ID-041 | Siti Aminah | 02/03 | 20/03\n4. ID-055 | Budi Santoso | 05/11 | 05/11\n5. ID-072 | Andi Wijaya | 11/04 | 11/04\nBaris mana yang perlu diverifikasi?",
      [
        "A. Baris 1, 2, dan 3",
        "B. Baris 3 dan 5",
        "C. Baris 4 saja",
        "D. Baris 1 dan 2 saja",
        "E. Baris 1, 4, dan 5"
      ],
      0,
      "Periksa pasangan ID dan nama, lalu bandingkan dua tanggal di setiap baris.",
      "Baris 1 dan 2 memakai ID-023 dengan ejaan nama berbeda. Baris 3 memakai tanggal 02/03 pada daftar dan 20/03 pada dokumen. Baris 4 dan 5 sesuai."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7218',
      "Konfigurasi acuan adalah IP `10.24.18.92`, port `8443`, dan protokol `TLSv1.3`. Entri mana yang berbeda pada IP dan port sekaligus?",
      [
        "A. `10.24.18.92 | 8443 | TLSv1.3`",
        "B. `10.24.81.92 | 8443 | TLSv1.2`",
        "C. `10.24.81.92 | 8434 | TLSv1.3`",
        "D. `10.24.18.92 | 8434 | TLSv1.3`",
        "E. `10.42.18.92 | 8443 | TLSv1.3`"
      ],
      2,
      "Eliminasi baris yang cocok pada salah satu dari dua kolom yang ditanya.",
      "Pada entri yang dicari, blok ketiga IP berubah dari 18 menjadi 81 dan port berubah dari 8443 menjadi 8434. Perbedaan protokol tidak memenuhi syarat perbedaan port."
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7219',
      'Sebuah sistem kearsipan digital BPKP mengurutkan 5 berkas KKA menaik berdasarkan kaidah leksikografis ASCII (`0–9` lebih kecil dari `A–Z`, karakter per karakter dari kiri ke kanan): `KKA-09B`, `KKA-10A`, `KKA-09A`, `KKA-1A0`, `KKA-090`. Manakah urutan yang benar dari urutan PERTAMA ke KELIMA?',
      [
        'A. `KKA-090` → `KKA-09A` → `KKA-09B` → `KKA-10A` → `KKA-1A0`',
        'B. `KKA-09A` → `KKA-09B` → `KKA-090` → `KKA-10A` → `KKA-1A0`',
        'C. `KKA-090` → `KKA-09A` → `KKA-09B` → `KKA-1A0` → `KKA-10A`',
        'D. `KKA-10A` → `KKA-1A0` → `KKA-090` → `KKA-09A` → `KKA-09B`',
        'E. `KKA-090` → `KKA-10A` → `KKA-09A` → `KKA-09B` → `KKA-1A0`'
      ],
      0,
      'Dalam ASCII/Unicode: angka "0" (48) < "9" (57) < huruf "A" (65) < "B" (66)! Bandingkan tiap indeks ke-5, ke-6, ke-7!',
      'Awalan `KKA-` sama. Di posisi karakter ke-5: `0` lebih dulu dari `1`, jadi grup `09*` sebelum `1*`. Pada grup `09*`: posisi ke-7 membandingkan `0` (ASCII 48) < `A` (65) < `B` (66), menghasilkan `090`, `09A`, `09B`. Pada grup `1*`: posisi ke-6 membandingkan `0` (48) < `A` (65), sehingga `10A` sebelum `1A0`.'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7220',
      "Bandingkan Rekening Koran (RK) dan Buku Kas Umum (BKU).\n(1) Rp14.500.000 ↔ Rp14.500.000\n(2) Rp8.275.500 ↔ Rp8.275.050\n(3) Rp31.040.000 ↔ Rp31.400.000\n(4) Rp5.125.000 ↔ Rp5.125.000\n(5) Rp19.680.000 ↔ Rp19.860.000\nBerapakah jumlah nilai mutlak selisih dari kelima pasangan?",
      [
        "A. Rp540.450",
        "B. Rp540.000",
        "C. Rp179.550",
        "D. Rp360.450",
        "E. Rp539.550"
      ],
      0,
      "Ambil selisih positif pada setiap baris, baru jumlahkan semuanya.",
      "Selisih per baris adalah Rp0, Rp450, Rp360.000, Rp0, dan Rp180.000. Jumlah nilai mutlaknya Rp540.450. Rp539.550 adalah selisih bersih bertanda, yaitu -Rp450 + Rp360.000 + Rp180.000."
    ]
  ]);

  const KEPRIBADIAN = mkSjt([
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7221',
      'Saat penugasan audit luar kota memasuki hari ketujuh pukul 21.30 WIB, seluruh anggota tim sudah kelelahan, namun Anda diminta Ketua Tim memastikan kesesuaian 120 baris rekonsiliasi saldo kas sebelum rapat klarifikasi esok pukul 08.00. Tindakan kerja yang paling mencerminkan ketelitian dan pengelolaan waktu adalah...',
      [
        'A. Membuat checklist pengecekan blok demi blok lalu menuntaskannya dengan jeda fokus singkat agar ketelitian tetap terjaga',
        'B. Memeriksa cepat hanya dua puluh transaksi nominal terbesar sambil mengasumsikan sisa baris kecil pasti sesuai',
        'C. Mengusulkan pengunduran jadwal rapat klarifikasi dengan auditi karena kondisi fisik tim sudah melewati jam kerja normal',
        'D. Menanyakan kepada staf bendahara auditi apakah ada kesalahan ketik di draf tabel agar pengerjaan selesai lebih cepat',
        'E. Menyelesaikan setengah berkas malam itu lalu melanjutkan pemeriksaan sisanya sambil mendengarkan paparan rapat besok'
      ],
      [5, 3, 2, 1, 4],
      'Cari rencana yang menjaga ketelitian sambil mengelola waktu dan kelelahan.',
      'Skor tertinggi (5) ada pada pendekatan sistematis (checklist blok demi blok) dan menyelesaikan seluruh populasi secara akurat meskipun harus mengelola ritme fokus (Opsi yang memadukan metode checklist tuntas). Mengandalkan pengakuan lisan auditi mendapat skor paling rendah (1) karena melanggar independensi dan kewaspadaan profesional.'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7222',
      'Ketika Anda menjadi Auditor IT dalam tim audit anggaran, kepala bagian keuangan pemda diam-diam menghubungi ponsel pribadi Anda seusai jam kantor dan menawarkan tiket pesawat pulang-pergi kelas bisnis plus amplop agar temuan kelemahan otorisasi aplikasi tidak dimasukkan ke risalah sementara. Tindakan yang paling tepat adalah...',
      [
        'A. Menolak pemberian secara sopan tetapi tegas, mendokumentasikan riwayat pesan, lalu melapor berjenjang ke Ketua Tim dan UPG',
        'B. Menolak tawaran tersebut namun berjanji tidak menceritakannya kepada siapa pun demi menjaga hubungan baik dengan pemda',
        'C. Mengalihkan pembicaraan dengan menyuruh pejabat tersebut langsung menghubungi Ketua Tim apabila ingin menegosiasikan LHA',
        'D. Memarahi kepala bagian tersebut dengan nada tinggi di tempat umum keesokan paginya agar memberi efek jera',
        'E. Mempertimbangkan penerimaan tiket saja karena nilai temuan akses sistem dianggap belum mengakibatkan kerugian kas langsung'
      ],
      [5, 3, 2, 4, 1],
      'Integritas + Self-Control + Jalur Resmi: Tolak tenang-tegas + dokumentasi + eskalasi Ketua Tim/UPG. Jangan reaktif emosional, apalagi berkompromi!',
      'Auditor BPKP dituntut memiliki integritas tinggi dan kestabilan emosi (bukan melabrak di muka umum). Menolak tegas secara profesional, menyimpan bukti komunikasi, serta melaporkan berjenjang ke Ketua Tim/Unit Pengendalian Gratifikasi meraih skor 5.'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7223',
      'Anda berasal dari latar belakang IT, sedangkan Ketua Tim Anda berlatar belakang akuntansi dan menolak memasukkan temuan kerentanan SQL Injection serta lemahnya enkripsi database bansos ke LHA karena mengira "itu hanya urusan teknis programmer, bukan urusan uang negara". Langkah paling konstruktif yang Anda ambil adalah...',
      [
        'A. Menerjemahkan celah SQL Injection ke dampak risiko penyaluran dana dan bocornya NIK warga, lalu menyertakan bukti KKA ringkas',
        'B. Memaksakan pencantuman paragraf teknis keamanan kode sumber aplikasi agar Ketua Tim melihat kecanggihan analisis IT Anda',
        'C. Langsung mengirim surel nota keberatan pribadi kepada Kepala Perwakilan tanpa berdiskusi ulang dengan Ketua Tim terlebih dahulu',
        'D. Menuruti sepenuhnya penolakan tersebut lalu menghapus hasil pengujian kerentanan database dari Kertas Kerja Audit pribadi',
        'E. Mendiamkan diskusi dengan Ketua Tim kemudian meminta programmer instansi auditi menutup celah secara informal tanpa catatan'
      ],
      [5, 3, 2, 1, 4],
      'Kolaborasi Tim + Komunikasi Risiko Lintas Disiplin = nilai 5. Jangan menghapus bukti KKA (skor 1) atau melompati rantai komando sebelum berdialog.',
      'Auditor IT yang matang mampu menjembatani celah teknis menuju dampak pengawasan (risiko kecurangan dana, pelindungan data UU PDP, & kriteria regulasi) dalam bahasa KKA yang mudah dipahami Ketua Tim non-IT (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7224',
      'Saat penugasan evaluasi dana desa di kabupaten tertinggal, jaringan internet mendadak putus selama tiga hari penuh sementara aplikasi pengolah data daring tidak dapat dibuka dan batas waktu pelaporan mingguan ke kantor perwakilan semakin dekat. Respons kerja yang paling adaptif adalah...',
      [
        'A. Mengekstrak dataset lokal ke komputer lapangan, mengolah analisis tabulasi secara luring, lalu menyingkronkan saat sinyal pulih',
        'B. Menghubungi posko perwakilan untuk meminta izin menghentikan sementara penugasan sampai provider jaringan memulihkan menara',
        'C. Meminta sekretaris desa menuliskan rekap angka global di kertas manual lalu memotretnya sebagai pengganti data transaksi',
        'D. Melakukan perjalanan darat dua jam pulang-pergi ke ibu kota provinsi tiap sore hanya untuk mengunggah lembar kosong ke server',
        'E. Menunda seluruh analisis angka sampai kembali ke kantor induk dan hanya menulis narasi wawancara normatif pada berkas sementara'
      ],
      [5, 3, 2, 4, 1],
      'Adaptability + Achievement Orientation: Tetap produktif memakai alur luring berbasis bukti mentah, bukan berhenti total!',
      'Berinisiatif mengolah data mentah lokal secara luring agar analisis berbasis bukti tetap berjalan tanpa mengorbankan kualitas laporan sambil menginformasikan status kendala sinyal ke Ketua Tim mencerminkan ketangguhan lapangan terbaik (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7225',
      'Selama dua bulan pertama bekerja sebagai CPNS Auditor Ahli Pertama, Anda lebih sering diberi tugas menomori indeks KKA, merapikan lampiran kuitansi pajak, dan menguji kelengkapan tanda tangan berkas daripada langsung merancang strategi audit berprofil tinggi. Tindakan yang paling tepat untuk menjaga mutu kerja sekaligus mengembangkan kompetensi adalah…',
      [
        'A. Menekuni tugas dasar tersebut hingga nol cacat sembari mempelajari struktur logika KKA dan pola bukti dari berkas yang dirapikan',
        'B. Mengerjakan seperlunya tugas administrasi KKA karena merasa kompetensi sarjana IT lebih cocok membuat sistem otomasi audit',
        'C. Mengeluh kepada sesama CPNS angkatan bahwa penempatan unit kerja kurang menghargai latar belakang ijazah dan keahlian sistem informasi',
        'D. Meminta Ketua Tim segera mengganti seluruh tugas verifikasi manual dengan proyek pengembangan dasbor analitik berskala besar',
        'E. Menyelesaikan tugas dengan cepat secara garis besar meski penomoran lampiran kurang berurutan agar punya waktu belajar hal lain'
      ],
      [5, 3, 1, 4, 2],
      'Need for Rules/Order + Kerendahan Hati Jenjang Pemula: Fondasi audit justru lahir dari ketelitian memahami bukti dasar KKA!',
      'Menjadikan tugas penelusuran dokumen dan pengindeksan KKA sebagai sarana belajar pola pembuktian audit sambil menjaga nol kesalahan mencerminkan kematangan karier, kepatuhan peran, dan fokus kualitas tinggi (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7226',
      "Pada awal penugasan, anggota tim telah menyepakati daftar dokumen sumber yang akan diperiksa. Ketika waktunya sempit, ia menemukan satu dokumen pendukung masih kurang. Tindakan mana yang paling konsisten dengan kesepakatan tim?",
      [
        "A. Catat dokumen yang kurang, minta bukti melalui jalur resmi, dan tandai bagian yang belum bisa disimpulkan.",
        "B. Gunakan dokumen yang ada dan tambahkan catatan umum setelah laporan selesai.",
        "C. Minta bukti tambahan, tetapi tandai pemeriksaan selesai agar jadwal tetap sesuai.",
        "D. Isi bagian yang kurang dengan perkiraan berdasarkan penugasan sebelumnya.",
        "E. Tunda simpulan, tetapi biarkan kekurangan bukti tidak tercatat sampai ada yang menanyakannya."
      ],
      [5, 2, 3, 1, 4],
      "Bandingkan tindakan berdasarkan keterlacakan bukti dan ketepatan status pemeriksaan.",
      "Pemeriksaan belum lengkap selama bukti yang diperlukan belum ada. Langkah terbaik mencatat kekurangan, meminta bukti, dan menahan simpulan terkait. Penilaian ini untuk latihan keputusan kerja GOCPNS."
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7227',
      'Pengendali Teknis (Dalnis) mengembalikan draf KKA dan simpulan sementara yang telah Anda susun dua hari penuh karena menilai kriteria hukumnya belum tajam dan alur Sebab–Akibat masih bercampur. Tanggapan kerja yang paling tepat adalah...',
      [
        'A. Mencatat seluruh poin reviu Dalnis secara terbuka, berdiskusi menajamkan dasar regulasinya, lalu merevisi fokus dengan segera',
        'B. Membela draf awal sepanjang rapat dengan berdalih bahwa sumber datanya diperoleh langsung dari staf IT dinas terkait',
        'C. Memperbaiki sedikit redaksi kalimat pengantar tanpa mengubah substansi Sebab–Akibat karena yakin draf awal sudah bagus',
        'D. Merasa kecewa lalu meminta rekan setim sesama anggota muda menyelesaikan seluruh revisi teknis berat tersebut di sesi kerja berikutnya',
        'E. Menghapus seluruh temuan yang dikritik Dalnis supaya naskah lebih cepat disetujui dan tidak mengalami reviu ulang lagi'
      ],
      [5, 3, 2, 1, 4],
      'Openness to Feedback + Ketahanan Reviu Berjenjang (SAIPI): Reviu Dalnis bertujuan melindungi mutu auditor, bukan menyerang pribadi!',
      'Dalam sistem kendali mutu SAIPI, reviu berjenjang adalah mekanisme penjaga kualitas LHA. Menerima koreksi dengan tenang, memahami gap kriteria, dan memperbaiki substansi secara tuntas mencerminkan emosi stabil dan kemauan belajar tinggi (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7228',
      'Dalam penerbangan kembali ke kantor perwakilan setelah mengaudit sistem informasi pajak daerah, Anda membawa salinan ekstrak database berisi ribuan NIK dan NPWP wajib pajak di laptop dinas. Seorang kenalan kampus kebetulan duduk di sebelah Anda dan bertanya mengenai rincian data kasus perusahaan terkenal di daerah tersebut. Sikap Anda adalah...',
      [
        'A. Menolak ramah dengan menjelaskan kewajiban kerahasiaan tugas audit, menjaga layar laptop tertutup/terenkripsi, serta fokus ke hal umum',
        'B. Menceritakan nama instansi pemerintah dan perkiraan nominal penyimpangan kasus tersebut secara garis besar tanpa membuka file tabel laptop',
        'C. Memperlihatkan tampilan dasbor ringkasan statistik tanpa nama perusahaan agar teman tersebut yakin profesionalisme kerja Anda',
        'D. Mengalihkan pembicaraan setelah terlebih dahulu memberi petunjuk sektor usaha mana yang sedang diawasi intensif tahun ini',
        'E. Membuka sekilas lembar kerja agar kenalan terkesan sekaligus meminta teman tersebut berjanji tidak menyebarkannya ke media'
      ],
      [5, 2, 3, 4, 1],
      'Prinsip Kerahasiaan SAIPI + UU PDP 27/2022 + Keamanan Informasi: Nol kebocoran verbal maupun visual di ruang publik!',
      'Menolak sopan segala bentuk pengungkapan informasi non-publik (baik verbal maupun tampilan layar) dan memastikan perangkat terenkripsi/terlindung sepenuhnya adalah wujud disiplin kerahasiaan dan kepatuhan UU PDP tingkat tertinggi (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7229',
      'Ketika melakukan klarifikasi awal terhadap selisih input stok obat pada aplikasi logistik RSUD, kepala gudang berbicara dengan nada tinggi menuduh tim BPKP tidak memahami kondisi darurat dan hanya mencari-cari kesalahan stafnya. Reaksi komunikasi yang paling tepat adalah...',
      [
        'A. Mendengarkan penjelasan kendala operasional mereka dengan tenang terlebih dahulu, lalu menunjukkan data pembanding secara objektif',
        'B. Memotong langsung pembicaraan kepala gudang untuk menegaskan wewenang BPKP sebagai auditor langsung di bawah Presiden',
        'C. Meminta maaf karena merasa mengganggu kesibukan rumah sakit lalu berjanji mempertimbangkan mencabut selisih stok dari KKA',
        'D. Menyudahi sesi wawancara mendadak sambil menutup buku catatan dan melaporkan sikap auditi kepada awak media lokal',
        'E. Membalas dengan nada yang sama tegasnya supaya kepala gudang memahami posisi tawar auditor pemerintah saat melakukan uji petik lapangan'
      ],
      [5, 3, 1, 2, 4],
      'Emosi Stabil + Empati Objektif + Berbasis Fakta: Dengarkan dulu keluhan lapangan, tetap pegang bukti data tanpa terpancing emosi atau mengalah pada fakta.',
      'Auditor ahli pertama wajib memiliki kecerdasan emosional dan komunikasi asertif: tidak terpancing defensif auditi, mau mendengarkan konteks operasional, namun tetap teguh membuktikan selisih melalui data objektif (skor 5).'
    ],
    [
      'Penilaian Situasi Kerja Auditor', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7230',
      'Pada Jumat pagi, Anda masih harus menyelesaikan kertas kerja reviu penyerapan anggaran (tenggat Senin pukul 09.00) ketika Ketua Tim lain meminta bantuan mendadak menguji integritas log transaksi kasus urgent dalam dua jam ke depan. Langkah pengaturan kerja yang paling efektif adalah...',
      [
        'A. Berkoordinasi segera dengan Ketua Tim utama mengenai prioritas tenggat agar pembagian porsi waktu kerja kedua tugas disepakati resmi',
        'B. Langsung mengerjakan permintaan mendadak Ketua Tim lain tanpa melapor agar terlihat sangat cepat tanggap menolong banyak tim',
        'C. Menolak tegas permintaan bantuan Ketua Tim lain sambil menutup pintu ruangan kerja agar reviu penyerapan anggaran Anda tidak terganggu',
        'D. Mengerjakan kedua pekerjaan secara serabutan bergantian tiap sepuluh menit sampai sore tanpa memberitahu kedua pemberi tugas',
        'E. Menyerahkan tanggung jawab kertas kerja reviu penyerapan anggaran milik sendiri kepada peserta magang agar bebas membantu tim lain'
      ],
      [5, 3, 4, 2, 1],
      'Koordinasi Hierarki Tim + Manajemen Prioritas = skor 5. Jangan melompati atasan langsung tanpa konfirmasi tenggat!',
      'Dalam organisasi fungsional auditor berbasis surat tugas tim, berkoordinasi segera dengan Ketua Tim utama untuk menyepakati skala prioritas dan alokasi waktu menjaga akuntabilitas kedua penugasan tetap terkendali profesional (skor 5).'
    ]
  ]);

  window.registerCPNSQuestions({
    packId: 'skb_auditor_psikotes_v72',
    bucket: 'PSIKOTES_AUDITOR',
    questions: [...KOGNITIF, ...KLERIKAL, ...KEPRIBADIAN]
  });
})();
