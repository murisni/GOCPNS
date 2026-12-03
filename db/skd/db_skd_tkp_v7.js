/* v75: hanya mempertahankan soal HOTS unik non-duplikat dari paket v7 (SKD-TKP-X0003). */
(function () {
  if (!window.registerCPNSQuestions) return;
  var Q = [
  {
    "id": "SKD-TKP-X0003",
    "examType": "SKD",
    "category": "TKP",
    "sub": "Pelayanan Publik",
    "level": "HOTS",
    "fam": "tkp-pelayanan-kelompok-rentan",
    "q": "Seorang wajib pajak penyandang tunanetra datang ke KPP untuk konsultasi. Brosur layanan hanya tersedia dalam bentuk cetak. Tindakan Anda sebagai petugas layanan adalah...",
    "options": [
      "A. Meminta ia memotret brosur dan membacanya dengan aplikasi sendiri",
      "B. Menyerahkan brosur dan meminta dibaca di rumah dengan bantuan keluarga",
      "C. Membacakan seluruh poin penting isi brosur secara ramah di loket lalu mengarahkan wajib pajak menuju meja konsultasi",
      "D. Menjelaskan secara lugas bahwa standar brosur kantor saat ini memang baru tersedia dalam format cetak resmi",
      "E. Membacakan isi brosur, mendampingi sampai ke konsultan, lalu mengusulkan versi audio/braille kepada atasan"
    ],
    "ans": 4,
    "scores": [
      2,
      3,
      4,
      1,
      5
    ],
    "trick": "Skor 5: proaktif menawarkan bantuan + menyesuaikan layanan tanpa melanggar prosedur. Jebakan: menyuruh pulang/membawa pendamping, atau mengabaikan.",
    "explanation": "Skor 5 menolong saat itu juga sekaligus memperbaiki sistem (inovasi); skor 4 hanya menolong saat itu."
  }
];
  window.registerCPNSQuestions({ packId: 'tkp_v7', bucket: 'SKD_TKP', questions: Q });
})();
