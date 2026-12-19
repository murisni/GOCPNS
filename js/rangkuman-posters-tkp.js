/* ==========================================================================
   1 Poster Dinding Ringkas TKP (ISO A-Series 1190 × 1684)
   Dirancang padat & tajam karena konsep TKP sudah dikuasai pengguna.
   ========================================================================== */
(function () {
  const L = window.GOCPNS_POSTER_LIB;
  if (!L) return;
  const { frame, card, lines, qaBox, formulaBar, table, esc } = L;

  const TKP_POSTERS = [
    {
      id: 'tkp-ringkas',
      group: 'TKP',
      materi: 'TKP Ringkas (Semua Indikator)',
      title: 'TKP 01 · Ringkasan Cepat TKP: Tangga Skor 5 &amp; Checklist Modern',
      desc: '1 lembar padat penyegar cepat: tangga skor 5–4–3–2–1, 6 indikator + AI/UU PDP/Hybrid/Netralitas, 2 dilema Skor 5 vs 4 & strategi waktu SKD.',
      filename: 'GOCPNS-TKP-01-Ringkas-Tangga-Skor-5',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 340, '#047857', 'TANGGA SKOR TKP 5–4–3–2–1 (KUNCI PEMBEDA SKOR 5 vs SKOR 4!)',
            [
              [70, 368, 200, 120, '#64748b', 'SKOR 1', 'Pasif / Abai /', 'Melanggar aturan'],
              [282, 336, 200, 152, '#0d9488', 'SKOR 2', 'Menunda / Mengeluh /', 'Menolak tugas'],
              [494, 302, 200, 186, '#0284c7', 'SKOR 3', 'Ikut SOP minimal,', 'kurang inisiatif'],
              [706, 266, 200, 222, '#10b981', 'SKOR 4', 'Sopan &amp; melapor,', 'belum tuntas sistem'],
              [918, 226, 206, 262, '#d97706', 'SKOR 5 ★', 'Taat aturan + Solusi', '+ Koordinasi + Cegah!']
            ].map(([x, y, w, h, col, s, l1, l2]) =>
              `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${col}"/>
               <text x="${x + w / 2}" y="${y + 38}" text-anchor="middle" fill="#fff" font-size="19" font-weight="900">${esc(s)}</text>
               <text x="${x + w / 2}" y="${y + 68}" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">${esc(l1)}</text>
               <text x="${x + w / 2}" y="${y + 88}" text-anchor="middle" fill="#fef3c7" font-size="13" font-weight="800">${esc(l2)}</text>`
            ).join(''),
            { bg: '#ecfdf5' })}

          ${formulaBar(44, 532, 1102, 52, 'PILIH RESPONS AMAN &amp; SESUAI WEWENANG · Atasi kebutuhan sekarang, tindak lanjuti jika relevan.', '#047857', '#d1fae5', '#064e3b', 15.5)}

          ${card(44, 606, 1102, 412, '#0284c7', 'CHECKLIST 6 INDIKATOR TKP + KASUS MODERN (2025–2026)',
            table(64, 660, 1062, [245, 455, 362],
              ['Indikator / Isu', 'Arah Jawaban Skor 5', 'Respons yang Perlu Dihindari'],
              [
                ['1. Pelayanan Publik', 'Cepat, ramah, empati, tanpa pungli, patuh SOP, beri jalur solusi resmi.', 'Meloloskan berkas tak lengkap karena "kasihan".'],
                ['2. Jejaring Kerja', 'Koordinasi lintas unit, berbagi tugas &amp; info terbuka, cari solusi win-win.', 'Kerjakan semua sendiri / menyalahkan tim lain.'],
                ['3. Sosial Budaya', 'Inklusif, hormati keragaman, tegur santun, jembatani dialog.', 'Membiarkan candaan SARA / apatis.'],
                ['4. TIK, AI &amp; UU PDP', 'Verifikasi data, lindungi data pribadi, cek fakta AI, lapor insiden resmi.', 'Unggah NIK/data warga ke AI publik (Shadow AI).'],
                ['5. Profesionalisme', 'Jujur saat salah, terima kritik, atur prioritas &amp; tenggat.', 'Menutupi kesalahan / menunda tugas mendesak.'],
                ['6. Anti Radikalisme', 'Moderasi, tabayyun, setia Pancasila/NKRI, lapor bila ekstrem.', 'Sebar info kebencian / langsung menghakimi di medsos.'],
                ['Konteks: Hybrid &amp; Netralitas', 'Jadwal sinkron &amp; papan tugas terukur; tolak &amp; lapor politik praktis.', 'Anggap medsos pribadi bebas aturan netralitas ASN.']
              ], { headH: 30, rowH: 47, headBg: '#0369a1', altBg: '#e0f2fe', fz: 12 }), { bg: '#f0f9ff' })}

          ${qaBox(44, 1040, 540, 210,
            ['DILEMA 1 (Shadow AI &amp; UU PDP):', 'Rekan menyarankan tempel data NIK warga ke AI publik', 'agar laporan layanan selesai cepat. Aksi skor 5?'],
            'Tolak, anonimisasi data, pakai jalur resmi &amp; edukasi',
            ['Menggabung kepatuhan UU PDP + solusi aman + pencegahan tim!'], { bg: '#ecfdf5', border: '#047857', fz: 12.6 })}
          ${qaBox(606, 1040, 540, 210,
            ['DILEMA 2 (Netralitas ASN):', 'Atasan mengajak bantu kampanye di akhir pekan dengan', 'imbalan promosi jabatan. Aksi skor 5?'],
            'Tolak sopan, jelaskan aturan &amp; lapor jalur resmi',
            ['Pertahankan netralitas. Catat dan gunakan saluran yang sesuai.'], { bg: '#fffbeb', border: '#d97706', fz: 12.6 })}

          ${card(44, 1272, 1102, 168, '#d97706', 'CONTOH PEMBAGIAN WAKTU LATIHAN · 100 MENIT, 110 SOAL',
            `<rect x="64" y="1328" width="350" height="84" rx="12" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
             <text x="239" y="1362" text-anchor="middle" fill="#065f46" font-size="16" font-weight="900">1. TKP (45 soal) · 35 mnt</text>
             <text x="239" y="1390" text-anchor="middle" fill="#047857" font-size="12.5" font-weight="800">Latihan 45 soal · Skor 1–5 per opsi</text>

             <rect x="432" y="1328" width="290" height="84" rx="12" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
             <text x="577" y="1362" text-anchor="middle" fill="#881337" font-size="16" font-weight="900">2. TWK (30 soal) · 25 mnt</text>
             <text x="577" y="1390" text-anchor="middle" fill="#9f1239" font-size="12.5" font-weight="800">Baca fokus pertanyaan</text>

             <rect x="740" y="1328" width="386" height="84" rx="12" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
             <text x="933" y="1362" text-anchor="middle" fill="#4c1d95" font-size="16" font-weight="900">3. TIU (35 soal) · 35 mnt (+5 mnt cek!)</text>
             <text x="933" y="1390" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">Tandai soal yang menghabiskan waktu</text>`, { bg: '#fffbeb' })}

          ${card(44, 1460, 1102, 140, '#0f172a', 'MANTRA PENUTUP SEBELUM UJIAN CAT BKN',
            lines(68, 1516, [
              '✓ Tidak ada nilai minus → WAJIB isi seluruh 110 nomor (jangan sampai ada yang kosong!).',
              '✓ Perhatikan kata penutup soal: "KECUALI", "BUKAN", "PALING TEPAT", "TAHAPAN PERTAMA".',
              '✓ Percaya pola poster yang sudah ditempel &amp; dilatih — tenang, fokus, teliti satuan &amp; tanda!'
            ], { fz: 14, lh: 27, fw: 800 }), { bg: '#f1f5f9' })}
        `;
        return frame('#047857', '#064e3b', 'POSTER MATERI TKP · 01 DARI 01', 'TKP RINGKAS &amp; STRATEGI SKD', 'Tangga skor 5-4-3-2-1, 6 indikator + AI/UU PDP/Hybrid/Netralitas &amp; manajemen waktu 100 menit', 'TKP · 01/01', body);
      }
    }
  ];

  window.GOCPNS_POSTERS_TKP = TKP_POSTERS;
})();
