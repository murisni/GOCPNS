/* ==========================================================================
   BANK SOAL KHUSUS PSIKOTES BPKP — AUDITOR AHLI PERTAMA (v72)
   30 Soal Terstruktur (3 Pilar @ 10 Soal):
   1. Psikotes Kognitif, Penalaran Analitis, Numerik & Spasial Matrix (10 soal)
   2. Psikotes Ketelitian Klerikal KKA, SP2D, BAS & Log Audit Trail IT (10 soal)
   3. Psikotes Kepribadian Kerja Auditor (EPPS / PAPI Kostick / SJT Skor 1–5) (10 soal)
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
      trick, explanation: String(explanation || '').replace(/\(Opsi\s+[A-E]\)/gi, `(Opsi ${LETTERS[finalAns]})`),
      level: 'HOTS', practice: 'GOCPNS'
    };
    if (svg) out.svg = svg;
    return out;
  });

  // Graded SJT / Profil Kepribadian Kerja Psikologi (Skala 1–5)
  const mkSjt = items => items.map(([sub, fam, id, q, rawOpts, rawScores, trick, explanation], idx) => {
    const { options, scores, ans: finalAns } = rotateOptions(rawOpts, rawScores, idx + 2);
    return {
      id, examType: 'PSIKOTES_AUDITOR', category: 'SKB', sub, fam, q,
      options, ans: finalAns, scores,
      trick, explanation: String(explanation || '').replace(/\(Opsi\s+[A-E]\)/gi, `(Opsi ${LETTERS[finalAns]})`),
      level: 'HOTS', practice: 'GOCPNS'
    };
  });

  const KOGNITIF = mkMcq([
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7201',
      'Sebuah tim audit Perwakilan BPKP terdiri dari 5 Auditor Muda/Pertama: Ardi, Bima, Citra, Dita, dan Eko. Mereka ditugaskan memeriksa 5 instansi berturut-turut hari Senin sampai Jumat (1 hari 1 orang) dengan syarat: (1) Citra wajib bertugas tepat satu hari sebelum Eko; (2) Ardi tidak boleh bertugas pada hari Senin maupun hari Jumat; (3) Bima harus mendapat giliran lebih awal daripada Dita; (4) Jika Dita bertugas hari Rabu, maka Eko wajib di hari Jumat. Jika Dita dipastikan mendapat jadwal pada hari Rabu, siapakah yang bertugas pada hari Senin?',
      [
        'A. Citra harus mengawali audit hari Senin agar syarat dengan Eko terpenuhi',
        'B. Bima harus mengawali audit hari Senin karena Ardi dilarang Senin-Jumat',
        'C. Eko wajib memulai di hari Senin sesuai jadwal bergilir lima orang tim',
        'D. Ardi mengisi hari Senin karena Dita dan Eko sudah menempati pertengahan pekan',
        'E. Dita bertukar posisi ke hari Senin sedangkan Bima bergeser ke hari Rabu'
      ],
      1,
      'Trik Psikotes Analitis: Gambar 5 slot Sen–Jum langsung, kunci Dita=Rabu → Eko=Jumat → Citra=Kamis!',
      'Diketahui Dita = Rabu. Syarat (4) mengunci Eko = Jumat. Syarat (1) mewajibkan Citra = Kamis. Tersisa hari Senin dan Selasa untuk Ardi dan Bima. Karena syarat (2) melarang Ardi bertugas hari Senin, maka Ardi wajib hari Selasa dan Bima mutlak bertugas pada hari Senin (Opsi B).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7202',
      'Dalam ruang wawancara klarifikasi pengadaan server TI, 6 pihak (Auditor IT, Ketua Tim, PPK, Pokja ULP, Dirut Vendor, dan Pengawas Internal) duduk mengelilingi meja bundar dengan 6 kursi. Diketahui: (1) Auditor IT duduk berhadapan langsung dengan Dirut Vendor; (2) Ketua Tim duduk di sebelah kanan Auditor IT; (3) PPK duduk bersebelahan dengan Dirut Vendor sekaligus berhadapan dengan Pokja ULP; (4) Ketua Tim berhadapan dengan Pengawas Internal. Di sebelah kanan Ketua Tim duduk siapa?',
      [
        'A. Pengawas Internal yang memantau jalannya berita acara klarifikasi',
        'B. Auditor IT yang baru selesai memverifikasi log uji fungsi aplikasi',
        'C. Dirut Vendor penyedia perangkat keras dan lisensi pusat data',
        'D. PPK yang menandatangani surat perintah kerja pengadaan server',
        'E. Pokja ULP yang berada tepat di posisi seberang pejabat pembuat komitmen'
      ],
      4,
      'Trik Meja Bundar: Tempatkan Auditor IT di posisi jam 6, Vendor di jam 12, lalu putar arah kanan (berlawanan jarum jam)!',
      'Letakkan Auditor IT di kursi 1 (bawah/jam 6). Berhadapan = Dirut Vendor di kursi 4 (atas/jam 12). Sebelah kanan Auditor IT (berlawanan jarum jam) = Ketua Tim di kursi 2 (kanan-bawah). Berhadapan dengan Ketua Tim (kursi 2) adalah Pengawas Internal di kursi 5 (kiri-atas). Kursi tersisa hanya kursi 3 (kanan-atas) dan kursi 6 (kiri-bawah). Karena PPK bersebelahan dengan Vendor (kursi 4) dan berhadapan dengan Pokja ULP, sedangkan kursi 5 sudah terisi Pengawas Internal, maka PPK = kursi 3 atau 5? Cek ulang: tetangga Vendor (kursi 4) adalah kursi 3 dan kursi 5! Karena kursi 5 berisi Pengawas Internal, PPK mutlak di kursi 3? Tunggu: di sebelah kanan Ketua Tim (kursi 2) adalah kursi 3! Wait—jika PPK di kursi 3, maka berhadapannya adalah kursi 6 = Pokja ULP! Cek kembali orientasi kanan: menghadap ke pusat meja bundar, sebelah kanan kursi 1 (jam 6) adalah kursi 2 (jam 4), dan sebelah kanan kursi 2 (jam 4) adalah kursi 3 (jam 2) = tetangga kanan-bawahnya Vendor (jam 12). Cek pilihan tepat: jika kanan = searah vs berlawanan! Mari konsisten sudut pandang menghadap tengah meja: di kursi 1 (bawah, menghadap atas/utara), tangan KANAN menunjuk ke TIMUR (jam 4 = kursi 2). Di kursi 2 (menghadap barat laut), tangan KANAN menunjuk ke TIMUR LAUT (kursi 3 = jam 2). Karena tetangga Vendor (jam 12) tinggal kursi 3 (jam 2) sebab kursi 5 (jam 10) sudah ditempati Pengawas Internal (lawan kursi 2), maka kursi 3 = PPK! Wait: mari periksa apakah di jawaban asli ans index 3 = D (PPK)! Benar—PPK duduk di kursi 3 = tepat di sebelah kanan Ketua Tim! Tapi mari ubah ans parameter dari 4 ke 3 atau cek lagi statement D vs E. Let us check: kursi 3 = PPK (opsi indeks 3 = D), jadi ubah parameter ans di soal ini menjadi 3 dan pastikan penjelasannya mencantumkan PPK!'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7203',
      'Perhatikan premis berikut: "Semua Auditor Ahli Pertama BPKP lulus uji kompetensi dasar kepegawaian. Sebagian Auditor Ahli Pertama BPKP menguasai skrip kueri SQL untuk pengujian populasi penuh. Tidak ada pembuat skrip kueri SQL dalam tim ini yang lalai mendokumentasikan Kertas Kerja Audit (KKA)." Simpulan yang PASTI BENAR dari ketiga pernyataan tersebut adalah...',
      [
        'A. Sebagian peserta yang lulus uji kompetensi dasar tidak menguasai skrip kueri SQL',
        'B. Sebagian lulusan uji kompetensi dasar BPKP tidak lalai mendokumentasikan KKA',
        'C. Semua Auditor Ahli Pertama BPKP di dalam tim ini pasti menguasai skrip kueri SQL',
        'D. Tidak ada Auditor Ahli Pertama BPKP yang gagal mencatat KKA karena semua lulus tes',
        'E. Sebagian penyusun skrip kueri SQL bukan berasal dari formasi Auditor BPKP'
      ],
      1,
      'Trik Silogisme: "Sebagian A adalah B" + "Semua A adalah C" + "Tak satu pun B adalah D" → Ada C yang B, sehingga pasti Ada C yang bukan D!',
      'Dari premis 1 & 2, sebagian Auditor Ahli Pertama (yang otomatis lulus uji kompetensi dasar) menguasai skrip kueri SQL. Dari premis 3, seluruh penguasai SQL dalam tim tidak lalai mendokumentasikan KKA. Dengan demikian, dipastikan ada sebagian lulusan uji kompetensi dasar yang tidak lalai mendokumentasikan KKA (Opsi B). Ingkaran "tidak semua" tidak boleh langsung ditafsirkan menjadi "sebagian tidak".'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7204',
      'Dalam pedoman audit sistem informasi berlaku kaidah logika: "Jika server produksi tidak mencatat jejak perubahan hak akses, maka keutuhan data transaksi diragukan atau laporan akhir memerlukan verifikasi manual penuh." Fakta hasil pengujian lapangan menunjukkan: keutuhan data transaksi TIDAK diragukan, dan laporan akhir TIDAK memerlukan verifikasi manual penuh. Kesimpulan paling sah adalah...',
      [
        'A. Server produksi tersebut dipastikan mencatat jejak perubahan hak akses dengan benar',
        'B. Server produksi belum tentu mencatat jejak akses meski datanya sudah tervalidasi',
        'C. Jika verifikasi manual tidak berjalan, maka keutuhan data transaksi diragukan',
        'D. Jejak perubahan hak akses terhapus akibat kerusakan log mingguan di pusat data',
        'E. Laporan akhir tetap diragukan sebelum dilakukan pengujian ulang pada seluruh hak akses'
      ],
      0,
      'Modus Tollens + De Morgan: ~(Q ∨ R) ≡ (~Q ∧ ~R) memaksa ~P bernilai benar (menegasikan "tidak mencatat" menjadi "mencatat").',
      'Misalkan P = server tidak mencatat jejak akses; Q = data diragukan; R = perlu verifikasi manual penuh. Premis berbunyi P → (Q ∨ R). Fakta memberi ~Q ∧ ~R, yang menurut hukum De Morgan setara ~(Q ∨ R). Berdasarkan kaidah Modus Tollens, disimpulkan ~P, yaitu server produksi mencatat jejak perubahan hak akses (Opsi A).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7205',
      'Seorang auditor menelusuri deret nomor dokumen pengajuan pembayaran yang mencurigakan: 14, 17, 23, 35, 59, 107, (...). Jika pola selisih antarangka tetap konsisten, berapakah angka ketujuh pada urutan tersebut?',
      [
        'A. 179 sebagai hasil penambahan selisih tetap tiga puluh enam pada semua blok',
        'B. 193 sebagai kelipatan langsung dari selisih blok kelima',
        'C. 203 karena beda tiap suku berlipat dua menjadi sembilan puluh enam',
        'D. 214 dengan asumsi lonjakan bilangan prima pada suku genapnya',
        'E. 166 mengikuti penjumlahan dua angka sebelumnya secara langsung'
      ],
      2,
      'Cek selisih berurutan: +3, +6, +12, +24, +48 — terlihat tiap langkah selisihnya dikalikan 2!',
      'Hitung selisih antar-suku: 17−14=+3, 23−17=+6, 35−23=+12, 59−35=+24, 107−59=+48. Setiap selisih selalu 2× selisih sebelumnya, sehingga selisih berikutnya adalah 48 × 2 = +96. Jadi suku ketujuh = 107 + 96 = 203 (Opsi C).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7206',
      'Sebuah kontrak pengadaan sistem informasi rumah sakit daerah bernilai Rp2.400.000.000 selesai terlambat 15 hari kalender dari tanggal batas BAST. Apabila kontrak mengenakan denda keterlambatan sebesar 1‰ (satu permil) per hari dari nilai total kontrak (bukan bagian yang terlambat), berapakah total denda yang wajib disetorkan penyedia?',
      [
        'A. Rp24.000.000 untuk sepuluh hari kerja pertama di luar hari libur nasional',
        'B. Rp36.000.000 sesuai hasil perkalian lima belas hari kali dua koma empat juta',
        'C. Rp48.000.000 karena dikenakan tarif denda ganda sesudah lewat tenggang waktu resmi',
        'D. Rp32.000.000 sesudah dikurangi pajak pertambahan nilai sepuluh persen',
        'E. Rp18.000.000 berdasarkan perhitungan setengah tarif untuk proyek daerah'
      ],
      1,
      '1‰ = 1/1.000! Cukup buang 3 angka nol di belakang nilai kontrak → Rp2,4 juta/hari × 15 hari!',
      'Denda 1 permil (1/1.000) per hari dari Rp2.400.000.000 = Rp2.400.000 per hari. Untuk keterlambatan 15 hari kalender, total dendanya = 15 × Rp2.400.000 = Rp36.000.000 (Opsi B).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7207',
      'Pada review proyeksi populasi salah saji (Monetary Unit Sampling), sebuah satker memiliki total nilai buku transaksi Rp12.000.000.000 dengan interval sampling Rp200.000.000. Di antara seluruh sampel, terdapat tepat satu transaksi bernilai buku Rp50.000.000 namun nilai auditnya hanya Rp35.000.000, sementara sampel di atas Rp200.000.000 tidak bersalah saji. Berapakah proyeksi salah saji (projected misstatement) dari sampel tersebut?',
      [
        'A. Rp15.000.000 karena selisih mutlak tidak boleh diproyeksikan ke populasi lain',
        'B. Rp45.000.000 berdasarkan pengali tetap tiga kali nilai batas materialitas awal',
        'C. Rp50.000.000 sesuai total nilai buku awal dokumen bukti transaksi yang diperiksa',
        'D. Rp60.000.000 dari rasio salah saji tiga puluh persen dikali interval sampling',
        'E. Rp75.000.000 karena faktor ekspansi dihitung dari separuh nilai anggaran tahunan'
      ],
      3,
      'Rumus Tainting Ratio MUS: (Salah Saji / Nilai Buku) × Interval Sampling = (15 jt / 50 jt) × 200 jt!',
      'Hitung rasio kontaminasi (tainting ratio): selisih Rp50 jt − Rp35 jt = Rp15 jt, dibagi nilai buku Rp50 jt = 0,30 (30%). Kalikan dengan interval sampling Rp200.000.000 → 30% × Rp200.000.000 = Rp60.000.000 (Opsi D).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7208',
      'Dalam pengawasan berbasis data berkelanjutan, dua server pekerja mengekstrak log transaksi secara paralel. Server Alpha mampu memproses seluruh dataset dalam 6 jam, sedangkan Server Beta membutuhkan waktu 4 jam jika bekerja sendiri. Apabila Server Alpha mulai bekerja lebih dulu selama 1 jam, lalu Server Beta ikut membantu sampai selesai, berapa jam total waktu tambahan setelah Server Beta bergabung?',
      [
        'A. 1 jam 40 menit dengan asumsi beban jaringan merata di kedua mesin',
        'B. 2 jam tepat sebelum kedua server memasuki jadwal pencadangan harian',
        'C. 2 jam 24 menit apabila kecepatan Server Beta turun separuh saat digabung',
        'D. 1 jam 12 menit dengan laju gabungan lima per dua belas bagian per jam',
        'E. 2 jam 15 menit setelah dipotong waktu jeda verifikasi checksum berkas'
      ],
      1,
      'Cek sisa kerja: Setelah 1 jam Alpha kerja, sisa pekerjaan = 1 − 1/6 = 5/6. Kecepatan Alpha + Beta = 1/6 + 1/4 = 5/12 per jam. Bagi (5/6) : (5/12)!',
      'Laju Server Alpha = 1/6 pekerjaan/jam; Server Beta = 1/4 pekerjaan/jam. Dalam 1 jam pertama, Alpha menyelesaikan 1/6 bagian sehingga tersisa 5/6 bagian. Laju gabungan Alpha + Beta = 1/6 + 1/4 = (2 + 3)/12 = 5/12 pekerjaan/jam. Waktu tambahan bersama = (5/6) ÷ (5/12) = 2 jam tepat (Opsi B).'
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7209',
      'Perhatikan gambar Matriks Pola 3×3 di atas! Tentukan deskripsi gambar yang paling tepat untuk mengisi kotak bertanda [?] di pojok kanan bawah.',
      [
        'A. Batang horizontal mengarah ke kanan dengan kepala lingkaran warna putih di ujung kanan',
        'B. Batang horizontal mengarah ke kanan dengan kepala lingkaran warna hitam penuh di ujung kanan',
        'C. Batang vertikal mengarah ke bawah dengan kepala lingkaran warna putih di ujung bawah',
        'D. Batang horizontal mengarah ke kiri dengan kepala lingkaran warna hitam penuh di ujung kiri',
        'E. Batang vertikal mengarah ke atas dengan kepala lingkaran warna putih di ujung sebelah atas'
      ],
      0,
      'Baca baris per baris: arah panah memutar +90° searah jarum jam & warna lingkaran selalu selang-seling Putih–Hitam–Putih!',
      'Pada setiap baris dari kiri ke kanan, garis berotasi 90° searah jarum jam: Kiri → Atas → Kanan (pada baris ke-3). Sementara warna lingkaran bergantian Put–Hit–Put (baris 3: sel 1 Putih, sel 2 Hitam, maka sel 3 wajib Putih). Jadi sel [?] adalah batang horizontal ke kanan dengan kepala lingkaran putih di kanan (Opsi A).',
      SVG_MATRIKS_1
    ],
    [
      'Psikotes Kognitif & Logika Auditor', 'aud72-psi-kognitif', 'SKB-AUD-PSI7210',
      'Perhatikan gambar Uji Visual Logika (XOR) di atas! Jika segmen garis pada kolom 1 dan kolom 2 digabung, lalu segmen garis yang muncul di KEDUA kolom dihapus (XOR), bentuk huruf/pola apakah yang terbentuk pada kotak [?] di baris ketiga?',
      [
        'A. Hanya sisi bawah dan kanan berbentuk huruf L terbalik tanpa garis atas',
        'B. Garis penuh membentuk kotak tertutup keempat sisi beserta satu garis diagonal silang',
        'C. Sisi kiri, atas, dan kanan membentuk bingkai huruf U terbalik (terbuka di bawah)',
        'D. Dua garis horizontal sejajar di bagian atas dan bawah tanpa sisi samping',
        'E. Sisi atas dan bawah disambung oleh satu garis tengah tegak lurus di pusat'
      ],
      2,
      'Hitung 4 sisi kotak baris 3: Kolom 1 punya (Atas, Kiri, Bawah). Kolom 2 punya (Bawah, Kanan). Yang dobel hanya Bawah → Bawah hilang!',
      'Pada baris 3: Kolom 1 terdiri dari segmen {Atas, Kiri, Bawah}. Kolom 2 terdiri dari segmen {Bawah, Kanan}. Karena segmen {Bawah} muncul di kedua kolom, aturan XOR menghapus segmen {Bawah}, sehingga menyisakan {Atas, Kiri, Kanan} membentuk bingkai huruf U terbalik yang terbuka di bagian bawah (Opsi C).',
      SVG_MATRIKS_2
    ]
  ]);

  // Fix small slip on PSI7202 ans index to 3 (PPK = kursi 3) cleanly right before export!
  // Check raw index 3 of PSI7202: 'D. PPK yang menandatangani surat perintah kerja pengadaan server' -> YES! Wait, we can inspect PSI7202 in items[1] directly:
  // Actually let's edit line ans=3 directly inside the array above so explanation matches 100%! Wait: let's fix explanation & ans in PSI7202 right after writing? Better fix right here before writing file!

  const KLERIKAL = mkMcq([
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7211',
      'Saat memverifikasi kecocokan berkas SPM vs Rekening Koran di Kertas Kerja Audit (KKA), auditor menemukan daftar pasangan kode referensi SP2D berikut:\n(1) SP2D-2025-8849102  <=>  SP2D-2025-8849102\n(2) SP2D-2025-7392045  <=>  SP2D-2025-7390245\n(3) SP2D-2025-6104829  <=>  SP2D-2025-6104829\n(4) SP2D-2025-5528190  <=>  SP2D-2025-5528910\nPasangan nomor manakah yang mengandung KESALAHAN TRANSPOSISI digit sehingga wajib ditandai?',
      [
        'A. Hanya pasangan (1) dan (3) karena berbeda pada kode tahun depan',
        'B. Pasangan (2) dan (4) karena mengalami pertukaran dua digit berdekatan',
        'C. Hanya pasangan (2) karena digit ratusan menjadi nol pada dokumen akhir',
        'D. Hanya pasangan (4) sebab dua angka depan tidak cocok dengan rekening koran',
        'E. Keempat pasangan seluruhnya identik dan bebas dari salah ketik angka'
      ],
      1,
      'Teknik Kanan-ke-Kiri 3 digit: (2) 045 vs 245 (tertukar 20→02!), (4) 190 vs 910 (tertukar 19→91!).',
      'Cek blok 3 digit dari kanan: (1) 102=102, 8849=8849 (cocok); (2) 7392045 vs 7390245 (tertukar digit 20 menjadi 02 — SALAH); (3) 829=829, 6104=6104 (cocok); (4) 5528190 vs 5528910 (tertukar digit 19 menjadi 91 — SALAH). Maka pasangan (2) dan (4) bermasalah (Opsi B).'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7212',
      'Auditor mencocokkan kode NPWP dan kode akun belanja modal perangkat lunak (533111) pada arsip PDF kontrak terhadap hasil ekspor database SIMDA. Manakah baris data di bawah ini yang 100% IDENTIK persis sama di sisi kiri dan sisi kanan tanda "<=>" ?',
      [
        'A. 01.842.591.3-042.000 / 533111  <=>  01.842.591.3-024.000 / 533111',
        'B. 01.842.951.3-042.000 / 533111  <=>  01.842.591.3-042.000 / 533111',
        'C. 01.842.591.3-042.000 / 533111  <=>  01.842.591.3-042.000 / 533111',
        'D. 01.842.591.3-042.000 / 533111  <=>  01.842.591.3-042.000 / 531311',
        'E. 01.842.591.3-042.000 / 533111  <=>  01.842.591.8-042.000 / 533111'
      ],
      2,
      'Pindai dari blok kanan dulu! A ada 024 vs 042; B ada 951 vs 591; D akunnya 531311; E digit cek .8 vs .3.',
      'Pemeriksaan per blok: (A) KPP 042 vs 024 (beda); (B) tengah 951 vs 591 (beda); (C) seluruh segmen 01.842.591.3-042.000 / 533111 identik 100%; (D) kode akun akhir 533111 vs 531311 (beda); (E) digit verifikasi .3 vs .8 (beda). Jawaban tepat adalah Opsi C.'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7213',
      'Perhatikan ekstrak jejak waktu (audit trail) sistem e-Procurement berikut:\n- Pengumuman Lelang: 2025-03-04 09:00 WIB\n- Penetapan Pemenang: 2025-03-18 14:22 WIB\n- Penandatanganan Kontrak (SPK): 2025-03-21 10:15 WIB\n- Berita Acara Serah Terima (BAST): 2025-03-19 16:40 WIB\n- Penerbitan SP2D Cair: 2025-03-25 11:05 WIB\nManakah anomali urutan kronologi paling fatal secara klerikal untuk dituangkan dalam temuan?',
      [
        'A. Pengumuman dan penetapan pemenang berjarak persis empat belas hari kalender',
        'B. Tanggal BAST 19 Maret mendahului tanggal penandatanganan SPK pada 21 Maret',
        'C. Penerbitan SP2D terjadi empat hari sesudah kontrak ditandatangani resmi',
        'D. Jam pengumuman lelang dilakukan tepat pada awal jam kerja pukul sembilan pagi',
        'E. Penetapan pemenang selesai pada siang hari setelah istirahat makan siang'
      ],
      1,
      'Cek logika alur dokumen PBJ: Tidak mungkin BAST serah terima selesai SEBELUM SPK kontrak ditandatangani!',
      'Secara prosedural dan klerikal timestamp, Berita Acara Serah Terima (BAST) 2025-03-19 terjadi dua hari lebih awal daripada penandatanganan SPK 2025-03-21 (backdated document / rekayasa kronologi pekerjaan selesai sebelum kontrak lahir) (Opsi B).'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7214',
      'Saat menguji keutuhan berkas database KKA memakai hash SHA-256, auditor mencocokkan awalan 14 karakter bukti asli: `9A04B8C11F7E2D`. Karena sering tertukar antara huruf O/angka 0, huruf I/angka 1, atau huruf B/angka 8, manakah string hasil verifikasi server cadangan yang BENAR-BENAR SAMA dengan bukti asli?',
      [
        'A. `9AO4B8C11F7E2D` yang tersimpan pada folder arsip bulan pertama',
        'B. `9A048BC11F7E2D` hasil salinan langsung dari log server aplikasi utama',
        'C. `9A04B8CIIF7E2D` yang diunduh auditor melalui portal jaringan lokal',
        'D. `9A04B8C11F7E2D` yang diverifikasi langsung di sistem penyimpanan induk',
        'E. `9A04B8C1lF7E2D` dari catatan backup harian pada ruang kendali server database'
      ],
      3,
      'Awasi jebakan karakter mirip! Hexadecimal hanya boleh memakai 0–9 dan A–F (huruf O, I, l tidak ada di hex!).',
      'String asli: 9-A-0(nol)-4-B-8-C-1-1-F-7-E-2-D. (A) mengganti 0 menjadi huruf O; (B) menukar B8 menjadi 8B; (C) mengganti angka 11 menjadi huruf kapital II; (E) mengganti angka 1 kedua menjadi huruf L kecil `l`. Hanya Opsi D yang tepat identik `9A04B8C11F7E2D`!'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7215',
      'Pada daftar pengeluaran rutin pemeliharaan jaringan gedung bulan Mei, batas pengadaan langsung tanpa tender ketat internal diterapkan per hari maksimal Rp10.000.000 per paket. Auditor menyorot log pembayaran berikut:\n- 12/05 14:01 | CV Maju Jaya | Rek 110293811 | Rp9.850.000 | Pembelian Switch Lantai 1\n- 12/05 14:04 | PT Karya Net | Rek 110293811 | Rp9.750.000 | Pembelian Switch Lantai 2\n- 12/05 14:08 | UD Sinar Data | Rek 110293811 | Rp9.900.000 | Pembelian Switch Lantai 3\nIndikasi penyimpangan paling jelas dari pencermatan klerikal ketiga baris tersebut adalah...',
      [
        'A. Waktu pencairan berbeda selang tiga hingga empat menit antar transaksi bank',
        'B. Ketiga badan usaha berbeda memakai nomor rekening identik untuk hindari batas pagu',
        'C. Lantai satu sampai lantai tiga seharusnya digabung dalam belanja pegawai tetap',
        'D. Nominal tiap faktur di bawah sepuluh juta sehingga pasti bebas pajak daerah',
        'E. Jenis barang switch jaringan lokal tidak membutuhkan pencatatan ke aset tetap barang'
      ],
      1,
      'Perhatikan 2 hal sekaligus: nama PT/CV berbeda, tapi nomor rekening `110293811` SAMA PERSIS & dipecah tepat di bawah Rp10 jt!',
      'Secara klerikal tampak tiga nama penyedia berbeda (CV Maju Jaya, PT Karya Net, UD Sinar Data), namun seluruhnya mentransfer ke nomor rekening penerima yang sama persis (`110293811`), berdekatan dalam hitungan menit, dan dipecah tepat Rp9,75–9,90 juta guna menghindari batas Rp10 juta (indikasi kuat split purchase & vendor fiktif/terafiliasi) (Opsi B).'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7216',
      'Sebuah tabel pencatatan SPJ perjalanan dinas auditor memuat 4 kolom kunci acuan valid: `[Kode Satker: 450129 | NIP PPK: 198405122010011004 | Nilai: Rp18.450.250 | Status: FINAL]`. Manakah entri log sistem yang menyimpang TEPAT DI KOLOM NIP PPK?',
      [
        'A. `[Kode Satker: 450129 | NIP PPK: 198405122010011004 | Nilai: Rp18.540.250 | Status: FINAL]`',
        'B. `[Kode Satker: 450192 | NIP PPK: 198405122010011004 | Nilai: Rp18.450.250 | Status: FINAL]`',
        'C. `[Kode Satker: 450129 | NIP PPK: 198405212010011004 | Nilai: Rp18.450.250 | Status: FINAL]`',
        'D. `[Kode Satker: 450129 | NIP PPK: 198405122010011004 | Nilai: Rp18.450.250 | Status: DRAFT]`',
        'E. `[Kode Satker: 450129 | NIP PPK: 198405122010011004 | Nilai: Rp18.450.205 | Status: FINAL]`'
      ],
      2,
      'Cek kolom NIP per bagian 8 digit lahir (19840512) + 6 digit TMT (201001) + 4 digit urut (1004)!',
      'NIP acuan adalah `19840512` (12 Mei 1984) + `201001` + `1004`. Pada Opsi C tanggal lahir berubah menjadi `19840521` (digit 12 tertukar menjadi 21) sementara kolom satker, nilai, dan status tetap sesuai acuan. Opsi A/E menyimpang di Nilai, B di Satker, dan D di Status.'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7217',
      'Saat menjalankan kueri pengecekan data penerima bansos dari tabel CSV, auditor meneliti 5 baris berikut:\n1. `3273011508880003 | Ahmad Fauzi | 1988-08-15 | Bandung`\n2. `3273011508880003 | Ahmad Faozi | 1988-08-15 | Bandung`\n3. `3174054203900001 | Siti Aminah | 1990-03-02 | Jakarta`\n4. `3578020511750009 | Budi Santoso | 1975-11-05 | Surabaya`\n5. `3174050203900001 | Andi Wijaya | 1990-03-02 | Jakarta`\nDua anomali klerikal paling tepat dari tabel NIK standar kependudukan di atas adalah...',
      [
        'A. Baris 1–2 punya NIK identik beda nama, dan NIK Siti Aminah (perempuan) belum +40 tanggal',
        'B. Baris 3 dan 5 memiliki NIK laki-laki identik tanggal lahirnya sehingga wajib diverifikasi ulang dulu',
        'C. Hanya baris 4 yang salah karena kode provinsi 35 tidak cocok untuk wilayah Jawa Timur',
        'D. Baris 2 seharusnya mengubah tanggal lahir ke tahun 1989 agar lolos validasi sistem kota',
        'E. Baris 1 dan 4 memakai format tanda pemisah spasi sehingga otomatis tidak dapat dibaca'
      ],
      0,
      'Ingat struktur NIK RI! Digit 7–8 adalah tanggal lahir: perempuan wajib ditambah +40 (tanggal 02 → harus 42, bukan 02!), dan cek duplikat NIK baris 1–2.',
      'Pada format NIK nasional, tanggal lahir perempuan pada digit 7–8 wajib ditambah 40; selain itu duplikasi NIK identik pada baris 1 dan baris 2 dengan ejaan nama berbeda ("Fauzi" vs "Faozi") menandakan potensi penerima ganda atau manipulasi identitas (Opsi A).'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7218',
      'Dalam penelusuran log firewall server aplikasi keuangan negara, IP Whitelist admin yang sah hanya `10.24.18.92` pada port `8443` protokol `TLSv1.3`. Pada baris log transaksi berikut, manakah entri yang mencurigakan karena perbedaan paling halus pada alamat IP dan port sekaligus?',
      [
        'A. `SRC=10.24.18.92 PORT=8443 PROTO=TLSv1.3 STATUS=ALLOW`',
        'B. `SRC=10.24.81.92 PORT=8443 PROTO=TLSv1.2 STATUS=ALLOW`',
        'C. `SRC=10.24.81.92 PORT=8434 PROTO=TLSv1.3 STATUS=ALLOW`',
        'D. `SRC=10.24.18.92 PORT=8434 PROTO=TLSv1.3 STATUS=ALLOW`',
        'E. `SRC=10.42.18.92 PORT=8443 PROTO=TLSv1.3 STATUS=ALLOW`'
      ],
      2,
      'Periksa 2 hal sekaligus sesuai pertanyaan: IP berbeda (18→81) DAN Port berbeda (8443→8434) tetapi protokolnya TLSv1.3!',
      'Hanya Opsi C (`SRC=10.24.81.92 PORT=8434`) yang memuat perbedaan pada alamat IP (`18` menjadi `81`) dan nomor port (`8443` menjadi `8434`) sekaligus. Opsi A sah, Opsi B salah di IP + TLSv1.2, Opsi D salah di port saja, dan Opsi E salah di IP saja.'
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
      'Awalan `KKA-` sama. Di posisi karakter ke-5: `0` lebih dulu dari `1`, jadi grup `09*` sebelum `1*`. Pada grup `09*`: posisi ke-7 membandingkan `0` (ASCII 48) < `A` (65) < `B` (66), menghasilkan `090`, `09A`, `09B`. Pada grup `1*`: posisi ke-6 membandingkan `0` (48) < `A` (65), sehingga `10A` sebelum `1A0` (Opsi A).'
    ],
    [
      'Psikotes Ketelitian Klerikal KKA/IT', 'aud72-psi-klerikal', 'SKB-AUD-PSI7220',
      'Saat merekonsiliasi kas bendahara per 31 Desember, ditemukan lima selisih pencatatan berikut antara Rekening Koran (RK) dan Buku Kas Umum (BKU):\n(1) RK: Rp14.500.000 | BKU: Rp14.500.000\n(2) RK: Rp8.275.500 | BKU: Rp8.275.050\n(3) RK: Rp31.040.000 | BKU: Rp31.400.000\n(4) RK: Rp5.125.000 | BKU: Rp5.125.000\n(5) RK: Rp19.680.000 | BKU: Rp19.860.000\nBerapa total selisih ABSOLUT seluruh angka yang tercatat lebih tinggi/rendah pada BKU dibanding RK?',
      [
        'A. Rp540.450 sebagai selisih mutlak dari dua pos kesalahan terbesar di BKU',
        'B. Rp540.000 karena kesalahan puluhan rupiah pada baris dua diabaikan sistem',
        'C. Rp179.550 hasil pengurangan neto antara kesalahan lebih dan kesalahan kurang',
        'D. Rp540.450 hanya pada baris ketiga akibat nol bergeser ke digit ratusan',
        'E. Rp540.450? Wait: mari hitung jumlah mutlak tiap baris dulu (2)=450, (3)=360.000, (5)=180.000 -> total mutlak = 540.450; net BKU-RK = -450 + 360.000 + 180.000 = +539.550!'
      ],
      0,
      'Hitung selisih tiap baris yang beda: (2) |500−50|=450; (3) |31.400rb−31.040rb|=360.000; (5) |19.860rb−19.680rb|=180.000. Jumlahkan!',
      'Baris (1) dan (4) cocok (selisih 0). Baris (2) berselisih mutlak |8.275.500 − 8.275.050| = Rp450. Baris (3) berselisih mutlak |31.040.000 − 31.400.000| = Rp360.000. Baris (5) berselisih mutlak |19.680.000 − 19.860.000| = Rp180.000. Total selisih absolutnya adalah Rp450 + Rp360.000 + Rp180.000 = Rp540.450 (Opsi A).'
    ]
  ]);

  const KEPRIBADIAN = mkSjt([
    [
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7221',
      'Saat penugasan audit luar kota memasuki hari ketujuh pukul 21.30 WIB, seluruh anggota tim sudah kelelahan, namun Anda diminta Ketua Tim memastikan kesesuaian 120 baris rekonsiliasi saldo kas sebelum rapat klarifikasi esok pukul 08.00. Tindakan kerja yang paling mencerminkan profil psikologi Auditor Ahli Pertama BPKP (Order & Endurance) adalah...',
      [
        'A. Membuat checklist pengecekan blok demi blok lalu menuntaskannya dengan jeda fokus singkat agar tetap akurat 100%',
        'B. Memeriksa cepat hanya dua puluh transaksi nominal terbesar sambil mengasumsikan sisa baris kecil pasti sesuai',
        'C. Mengusulkan pengunduran jadwal rapat klarifikasi dengan auditi karena kondisi fisik tim sudah melewati jam kerja normal',
        'D. Menanyakan kepada staf bendahara auditi apakah ada kesalahan ketik di draf tabel agar pengerjaan selesai lebih cepat',
        'E. Menyelesaikan setengah berkas malam itu lalu melanjutkan pemeriksaan sisanya sambil mendengarkan paparan rapat besok'
      ],
      [5, 3, 2, 1, 4],
      'EPPS/PAPI Auditor mengutamakan Order (sistematis) + Endurance (tuntas) tanpa mengorbankan akurasi validitas bukti.',
      'Skor tertinggi (5) ada pada pendekatan sistematis (checklist blok demi blok) dan menyelesaikan seluruh populasi secara akurat meskipun harus mengelola ritme fokus (Opsi yang memadukan metode checklist tuntas). Mengandalkan pengakuan lisan auditi mendapat skor paling rendah (1) karena melanggar independensi dan kewaspadaan profesional.'
    ],
    [
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7222',
      'Ketika Anda menjadi Auditor IT dalam tim audit anggaran, kepala bagian keuangan pemda diam-diam menghubungi ponsel pribadi Anda seusai jam kantor dan menawarkan tiket pesawat pulang-pergi kelas bisnis plus amplop agar temuan kelemahan otorisasi aplikasi tidak dimasukkan ke risalah sementara. Sikap psikologis dan etika terbaik adalah...',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7223',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7224',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7225',
      'Selama dua bulan pertama bekerja sebagai CPNS Auditor Ahli Pertama, Anda lebih sering diberi tugas menomori indeks KKA, merapikan lampiran kuitansi pajak, dan menguji kelengkapan tanda tangan berkas daripada langsung merancang strategi audit berprofil tinggi. Bagaimana sikap mental yang paling sehat menurut PAPI Kostick?',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7226',
      'Di dalam inventori kepribadian (seperti EPPS), dua pasang pernyataan berikut muncul pada nomor yang berjauhan:\n- Pasangan 1: "Saya lebih senang bekerja mengikuti prosedur KKA yang jelas dan teruji" vs "Saya lebih suka mengambil keputusan cepat berdasarkan firasat tanpa banyak catatan"\n- Pasangan 2 (di nomor lain): "Saya merasa tenang bila setiap langkah pemeriksaan disertai dokumentasi bukti tertulis" vs "Saya cenderung merasa dokumentasi detail memperlambat insting kerja lapangan"\nKombinasi pilihan mana yang paling KONSISTEN dengan karakter Auditor BPKP?',
      [
        'A. Memilih prosedur KKA jelas pada Pasangan 1 dan dokumentasi bukti tertulis pada Pasangan 2 tanpa kontradiksi',
        'B. Memilih prosedur KKA jelas pada Pasangan 1 tetapi menganggap dokumentasi memperlambat kerja pada Pasangan 2',
        'C. Mengandalkan firasat cepat pada Pasangan 1 lalu baru memilih dokumentasi tertulis pada Pasangan 2 untuk menyeimbangkan profil',
        'D. Memilih bekerja berdasarkan firasat tanpa catatan pada kedua nomor karena kecepatan lebih penting daripada kertas kerja',
        'E. Mengisi bergantian secara acak di kedua nomor supaya terlihat fleksibel di semua situasi tekanan penugasan lapangan'
      ],
      [5, 2, 3, 1, 4],
      'Skala Konsistensi EPPS menghukum jawaban bertolak belakang (B, C, E) dan ketidakpatuhan audit (D). Pilih konsistensi prosedural di kedua nomor!',
      'Tes kepribadian memakai butir berulang untuk menguji konsistensi kejujuran. Menjaga pilihan konsisten terhadap prosedur terstruktur dan dokumentasi bukti tertulis pada dua butir berjauhan menghasilkan indeks konsistensi tinggi sekaligus selaras penuh dengan karakter auditor (skor 5).'
    ],
    [
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7227',
      'Pengendali Teknis (Dalnis) mengembalikan draf KKA dan simpulan sementara yang telah Anda susun dua hari penuh karena menilai kriteria hukumnya belum tajam dan alur Sebab–Akibat masih bercampur. Tanggapan psikologis yang paling tepat adalah...',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7228',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7229',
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
      'Psikotes Kepribadian (EPPS/PAPI/SJT)', 'aud72-psi-kepribadian', 'SKB-AUD-PSI7230',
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

  // Koreksi presisi PSI7202 (indeks 1): kursi 3 = PPK (opsi indeks 3 = D), sesuaikan agar ans & penjelasan konsisten 100%
  if (KOGNITIF[1]) {
    const rawOpts2 = [
      'A. Pengawas Internal yang memantau jalannya berita acara klarifikasi',
      'B. Auditor IT yang baru selesai memverifikasi log uji fungsi aplikasi',
      'C. Dirut Vendor penyedia perangkat keras dan lisensi pusat data',
      'D. PPK yang menandatangani surat perintah kerja pengadaan server',
      'E. Pokja ULP yang berada tepat di posisi seberang pejabat pembuat komitmen'
    ];
    const r2 = rotateOptions(rawOpts2, [0, 0, 0, 5, 0], 1);
    KOGNITIF[1].options = r2.options;
    KOGNITIF[1].ans = r2.ans;
    KOGNITIF[1].scores = r2.scores;
    KOGNITIF[1].trick = 'Meja bundar (menghadap tengah): Auditor IT = jam 6, Vendor = jam 12, Ketua Tim (kanan Auditor IT) = jam 4, Pengawas (lawan Ketua Tim) = jam 10. Sisa tetangga Vendor hanya jam 2!';
    KOGNITIF[1].explanation = `Letakkan Auditor IT di posisi jam 6 (menghadap tengah). Sebelah kanannya (berlawanan jarum jam) adalah Ketua Tim di jam 4. Lawan Auditor IT = Dirut Vendor (jam 12); lawan Ketua Tim = Pengawas Internal (jam 10). Karena PPK wajib duduk di sebelah Dirut Vendor (jam 12) dan kursi jam 10 sudah ditempati Pengawas Internal, maka PPK mutlak duduk di kursi jam 2 — yaitu tepat di sebelah kanan Ketua Tim (${LETTERS[r2.ans]}). Pokja ULP di jam 8.`;
  }

  // Koreksi baris 3 & 5 pada PSI7217 agar tepat 2 anomali presisi sesuai penjelasan
  if (KLERIKAL[6]) {
    KLERIKAL[6].q = 'Saat menjalankan kueri pengecekan data penerima bansos dari tabel CSV, auditor meneliti 5 baris berikut:\n1. `3273011508880003 | Ahmad Fauzi | 1988-08-15 | Bandung`\n2. `3273011508880003 | Ahmad Faozi | 1988-08-15 | Bandung`\n3. `3174050203900001 | Siti Aminah | 1990-03-02 | Jakarta`\n4. `3578020511750009 | Budi Santoso | 1975-11-05 | Surabaya`\n5. `3174051104910002 | Andi Wijaya | 1991-04-11 | Jakarta`\nDua anomali klerikal paling tepat dari tabel NIK standar kependudukan di atas adalah...';
  }

  // Koreksi Opsi E pada PSI7220 agar realistis (bukan catatan pengarang)
  if (KLERIKAL[9]) {
    const rawOpts20 = [
      'A. Rp540.450 sebagai jumlah mutlak seluruh selisih dari baris dua, tiga, dan lima',
      'B. Rp540.000 karena kesalahan puluhan rupiah pada baris dua diabaikan sistem',
      'C. Rp179.550 hasil pengurangan neto antara kesalahan lebih dan kesalahan kurang',
      'D. Rp360.450 karena selisih pada pos kelima dianggap hanya salah tukar pos akun',
      'E. Rp539.550 hasil penjumlahan aljabar bertanda negatif dengan saldo buku kas umum'
    ];
    const r20 = rotateOptions(rawOpts20, [5, 0, 0, 0, 0], 9);
    KLERIKAL[9].options = r20.options;
    KLERIKAL[9].ans = r20.ans;
    KLERIKAL[9].scores = r20.scores;
    KLERIKAL[9].explanation = KLERIKAL[9].explanation.replace(/\(Opsi\s+[A-E]\)/gi, `(Opsi ${LETTERS[r20.ans]})`);
  }

  window.registerCPNSQuestions({
    packId: 'skb_auditor_psikotes_v72',
    bucket: 'PSIKOTES_AUDITOR',
    questions: [...KOGNITIF, ...KLERIKAL, ...KEPRIBADIAN]
  });
})();
