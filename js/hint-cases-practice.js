/* Curated parallel exercises for the listed question IDs. */
(function () {
  const { define, assign } = window.CPNSHintCases;
  const cases = [
  [
    "architecture-inventory",
    "SKB-PRAKOM-X7400",
    "Tiga sekolah memakai aplikasi dengan modul peminjaman yang serupa. Sebelum memilih modul bersama, dokumen apa yang dibutuhkan?",
    "Peta kapabilitas ke proses, pemilik data dan aplikasi menunjukkan tumpang tindih sekarang. Gunakan peta itu untuk keputusan konsolidasi."
  ],
  [
    "transition-plan",
    "SKB-PRAKOM-X7401",
    "Dua kantor perlu beralih ke sistem bersama. Kantor kedua hanya dapat pindah setelah tutup buku. Bagaimana merencanakan transisi tanpa putus layanan?",
    "Siapkan tahap perpindahan, antarmuka kompatibel, kriteria kesiapan, dan prosedur kembali. Migrasi tiap unit ketika kriteria tercapai."
  ],
  [
    "availability",
    "SKB-PRAKOM-X7405",
    "Pada jendela pelayanan 12 jam, sistem berhenti 18 menit. Berapa persentase ketersediaannya?",
    "Jendela 720 menit. (720 − 18)/720 × 100% = 97,5%. Hitung hanya waktu yang termasuk jendela pengukuran."
  ],
  [
    "service-catalog",
    "SKB-PRAKOM-X7406",
    "Karyawan perlu meminta akses printer bersama. Informasi apa yang membantu pengguna menyelesaikan permintaan tanpa bertanya ulang?",
    "Katalog menjelaskan layanan, syarat, cara mengajukan, pemberi persetujuan dan waktu pemenuhan."
  ],
  [
    "unique-events",
    "SKB-PRAKOM-X7408",
    "Aplikasi kadang mengulang pengiriman peristiwa P-59. Bagaimana mencegah satu pembayaran dihitung dua kali?",
    "Buat kunci peristiwa stabil yang mencakup asalnya. Gunakan kunci itu untuk menolak duplikat atau memperbarui entri yang sama."
  ],
  [
    "historical-label",
    "SKB-PRAKOM-X7410",
    "Kategori Lama berlaku sampai Juni dan diganti Baru mulai Juli. Laporan Januari harus menampilkan istilah yang berlaku saat data tercatat. Bagaimana memodelkan?",
    "Simpan versi dengan awal dan akhir masa berlaku, lalu kaitkan transaksi dengan versi historis yang tepat. Hindari mengganti label semua transaksi lama."
  ],
  [
    "read-ask-first",
    "LQ-RNC58-2-1 LQ-RNC58-TIP-1 EBOOK-POLA-EBOOK-SKD-2026-2-EX",
    "Wacana panjang memuat tiga peristiwa, tetapi kalimat tanya meminta informasi yang belum tersedia. Bagian mana dibaca terlebih dahulu?",
    "Baca kata tugas di akhir untuk tahu apakah harus mencari bukti, kelemahan, atau ketiadaan informasi. Kembali ke paragraf dan tandai data untuk tujuan itu."
  ],
  [
    "verify-exam-format",
    "LQ-RNC58-3-3 LQ-RNC58-TIP-3",
    "Formasi A hanya menetapkan CAT. Formasi B juga meminta demonstrasi dan portofolio. Bagaimana membagi jadwal latihan?",
    "Cek pengumuman formasi untuk tahap, bobot dan syarat. Formasi B perlu latihan demonstrasi dan persiapan portofolio di samping CAT."
  ],
  [
    "exam-mix",
    "akurat-skd-2026-2026-12-buku-1-contoh akurat-skd-2026-2026-12-penalaran-1-latihan",
    "Paket latihan ditargetkan 20 soal bahasa, 30 angka dan 50 situasi. Susunan sementara 22, 28, 50. Bagaimana mencapai target tanpa menambah jumlah?",
    "Bandingkan dengan target per kelompok. Ganti dua soal bahasa dengan dua soal angka. Jumlah total tetap 100."
  ],
  [
    "evaluate-practice",
    "EBOOK-POLA-EBOOK-SKD-2026-2-QZ EBOOK-POLA-EBOOK-SKD-2026-3-QZ",
    "Simulasi pertama menunjukkan kesalahan pecahan terkumpul pada penyebut, dan soal layanan sering mendapat skor kedua. Apa rencana latihan berikutnya?",
    "Pilah kesalahan per subtes, latih penyebut dan penilaian dua opsi layanan teratas, lalu ukur peningkatan dengan contoh berbeda."
  ],
  [
    "overlap-unknown",
    "EBOOK-POLA-EBOOK-SKD-2026-3-EX",
    "Semua pemain tim A terdaftar di klub. Sebagian anggota klub mengikuti kelas gizi. Apakah ada pemain tim A yang pasti ikut kelas gizi?",
    "Gambarkan tim A di dalam klub. Kelompok kelas gizi dapat menyentuh tim A atau hanya berada di luar tim A. Premis belum memastikan irisan itu."
  ],
  [
    "set-union-exact",
    "SKD-TIU-EB-97",
    "Terdapat 32 pelanggan layanan A, 25 pelanggan B, dan 11 memakai keduanya. Berapa pelanggan yang memakai setidaknya satu layanan?",
    "32 + 25 − 11 = 46. Kurangi sebelas karena setiap pelanggan gabungan tadinya tercatat dua kali."
  ],
  [
    "multiply-decimal",
    "SKD-TIU-EB-391 SKD-TIU-EB-393",
    "Hitung 12,4 × 2,5 − 2. Operasi apa yang didahulukan?",
    "Kalikan 12,4 dengan 2,5 terlebih dahulu. Hasil 31, lalu kurangi 2 menjadi 29. Untuk perkalian berantai, pengelompokan faktor yang mudah tetap sah."
  ]
];
  for (const [kind, questions, example, solution, rule] of cases) {
    define(kind, rule || "Tentukan hal yang ditanya dan pilih langkah dengan kebutuhan yang sama.", example, solution);
    assign(kind, questions);
  }
})();
