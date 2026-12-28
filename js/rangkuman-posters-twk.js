/* ==========================================================================
   6 Poster Dinding Per-Materi TWK (ISO A-Series 1190 × 1684)
   Termasuk fokus super lengkap Pasal 28, 28A–28J (HAM) & Pasal 29 (Agama)!
   ========================================================================== */
(function () {
  const L = window.GOCPNS_POSTER_LIB;
  if (!L) return;
  const { frame, card, lines, qaBox, formulaBar, trapBar, flowSteps, table, esc, pill } = L;

  const TWK_POSTERS = [
    /* ================= 1. PASAL 28, 28A–28J (HAM) & PASAL 29 (AGAMA) ================= */
    {
      id: 'twk-pasal-28-29',
      group: 'TWK',
      materi: 'Pasal 28, 28A–28J & Pasal 29',
      title: 'TWK 01 · Fokus Spesial: Pasal 28, 28A–28J (HAM) &amp; Pasal 29 (Agama)',
      desc: 'Kartu hafalan warna per huruf A–J, pembeda Pasal 28 vs 28E vs 29, 7 hak Non-Derogable (28I), pembatasan 28J & soal kasus.',
      filename: 'GOCPNS-TWK-01-Pasal-28-HAM-dan-Pasal-29',
      svg: () => {
        const items = [
          ['28A', 'A = Ada Hidup', '#be123c', '#fff1f2', 'Hak untuk hidup &amp; mempertahankan', 'hidup dan kehidupannya.'],
          ['28B', 'B = Berkeluarga', '#be123c', '#fff1f2', '(1) Keluarga &amp; keturunan sah.', '(2) Hak anak bebas kekerasan.'],
          ['28C', 'C = Cerdas', '#be123c', '#fff1f2', '(1) Pendidikan, IPTEK, seni, budaya.', '(2) Memajukan diri kolektif.'],
          ['28D', 'D = Diakui Hukum', '#0284c7', '#f0f9ff', '(1) Hukum adil (2) Kerja layak', '(3) Pemerintahan (4) Status WNI.'],
          ['28E', 'E = Ekspresi/Iman', '#047857', '#ecfdf5', '(1) Agama, pindah tinggal, kerja', '(2) Hati nurani (3) Berserikat.'],
          ['28F', 'F = Fakta / Info', '#0284c7', '#f0f9ff', 'Hak komunikasi &amp; cari, simpan,', 'olah, sampaikan informasi.'],
          ['28G', 'G = Guard / Aman', '#0284c7', '#f0f9ff', '(1) Privasi, kehormatan, harta', '(2) Bebas siksa &amp; suaka politik.'],
          ['28H', 'H = Hidup Sejahtera', '#d97706', '#fffbeb', '(1) Rumah, sehat (2) Afirmasi', '(3) Jamsos (4) Hak milik pribadi.'],
          ['28I', 'I = Inti Mutlak!', '#991b1b', '#fef3c7', '(1) 7 Hak NON-DEROGABLE!', '(2) Non-diskriminasi (3) Budaya.'],
          ['28J', 'J = Jaga Batas!', '#047857', '#ecfdf5', '(1) Hormati HAM orang lain.', '(2) Dibatasi UU (moral/aman).']
        ];
        const hamGrid = items.map(([ps, key, col, bg, l1, l2], i) => {
          const cx = 60 + (i % 2) * 545, cy = 412 + Math.floor(i / 2) * 90;
          return `<rect x="${cx}" y="${cy}" width="525" height="78" rx="11" fill="${bg}" stroke="${col}" stroke-width="2"/>
            <rect x="${cx}" y="${cy}" width="92" height="78" rx="10" fill="${col}"/>
            <text x="${cx + 46}" y="${cy + 46}" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">${ps}</text>
            <text x="${cx + 108}" y="${cy + 25}" fill="${col}" font-size="13.5" font-weight="900">${esc(key)}</text>
            <text x="${cx + 108}" y="${cy + 47}" fill="#0f172a" font-size="12.5" font-weight="700">${esc(l1)}</text>
            <text x="${cx + 108}" y="${cy + 65}" fill="#334155" font-size="12.2" font-weight="700">${esc(l2)}</text>`;
        }).join('');

        const body = `
          ${card(44, 174, 1102, 182, '#be123c', 'BEDA 1 KALIMAT: PASAL 28  vs  PASAL 28A–28J  vs  PASAL 29',
            table(64, 226, 1062, [160, 270, 632],
              ['Pasal', 'Judul / Bab', 'Inti Pembahasan &amp; Kata Kunci Soal'],
              [
                ['Pasal 28', 'Kebebasan Berserikat', 'Berserikat, berkumpul, berpendapat lisan/tulisan → demo damai, ormas, serikat pekerja, pers.'],
                ['Pasal 28A–J', 'BAB XA · HAM (Amd. II)', 'Hak asasi lengkap A (hidup) s.d. J (pembatasan UU) — hafalkan kodenya di kartu di bawah!'],
                ['Pasal 29', 'BAB XI · Agama', '(1) Dasar Ketuhanan YME · (2) Jaminan negara memeluk agama &amp; beribadat (rumah ibadah, toleransi).']
              ], { headH: 26, rowH: 30, headBg: '#881337', altBg: '#fff1f2', fz: 12, hlLast: false }), { bg: '#fff1f2' })}

          <text x="44" y="394" fill="#881337" font-size="15.5" font-weight="900">PASAL 28A–28J · KARTU HAFALAN</text>
          ${hamGrid}

          ${card(44, 876, 540, 250, '#047857', 'PASAL 29 · AGAMA (BAB XI UUD 1945)',
            lines(64, 932, [
              '▸ Ayat (1): "Negara berdasar atas Ketuhanan',
              '  Yang Maha Esa."  (Bukan sekuler, bukan teokrasi!)',
              '▸ Ayat (2): "Negara menjamin kemerdekaan tiap',
              '  penduduk untuk memeluk agamanya masing-masing',
              '  dan beribadat menurut agama &amp; kepercayaannya."',
              '★ Beda dgn 28E(1): Ps. 29 = jaminan NEGARA;',
              '  Ps. 28E = hak asasi individu memeluk agama!'
            ], { fz: 13.2, lh: 24, hl: '#065f46' }), { bg: '#ecfdf5' })}

          ${card(606, 876, 540, 250, '#991b1b', '7 HAK NON-DEROGABLE (PASAL 28I AYAT 1)',
            lines(626, 932, [
              'Tidak dapat dikurangi dalam keadaan APA PUN:',
              '▸ 1. Hak hidup    ▸ 2. Hak tidak disiksa',
              '▸ 3. Hak kemerdekaan pikiran &amp; hati nurani',
              '▸ 4. Hak beragama    ▸ 5. Hak tidak diperbudak',
              '▸ 6. Hak diakui sebagai pribadi di hadapan hukum',
              '▸ 7. Hak tidak dituntut hukum berlaku surut',
              '★ 28F (info) &amp; 28H (milik) BISA dibatasi UU (28J)!'
            ], { fz: 13.2, lh: 24, hl: '#991b1b' }), { bg: '#fef2f2' })}

          ${qaBox(44, 1148, 540, 186,
            ['SOAL 1 (28 vs 29): Warga dilarang mendirikan rumah', 'ibadah padahal izin sah sudah terbit. Pelanggaran?'],
            'Pasal 29 ayat (2) UUD 1945',
            ['Clue: "jaminan memeluk agama &amp; beribadat" → Ps. 29(2)!', '(Bila bahas dasar negara Ketuhanan → Ps. 29 ayat 1).'], { bg: '#ecfdf5', border: '#047857', fz: 12.6 })}
          ${qaBox(606, 1148, 540, 186,
            ['SOAL 2 (28J): Aktivis menyebar fitnah &amp; hasutan', 'atas nama kebebasan berpendapat. Batasannya?'],
            'Pasal 28J ayat (1) &amp; (2)',
            ['Clue: "hak dibatasi hak orang lain &amp; UU" → J = Jaga Batas!'], { bg: '#fffbeb', border: '#d97706', fz: 12.6 })}
          ${qaBox(44, 1354, 540, 186,
            ['SOAL 3 (28I): Hukum pidana baru tidak boleh', 'menghukum tindakan di masa lalu (retroaktif). Pasal?'],
            'Pasal 28I ayat (1) — Non-Derogable',
            ['Hafal poin ke-7 dari 7 hak kebal mutlak: anti-retroaktif!'], { bg: '#fff1f2', border: '#be123c', fz: 12.6 })}
          ${qaBox(606, 1354, 540, 186,
            ['SOAL 4 (27 vs 28D): Pasal dalam Bab Warga Negara dan Penduduk yang', 'mengatur hak &amp; kewajiban bela negara?'],
            'Pasal 27 ayat (3) UUD 1945',
            ['Ps. 27 ayat (3) mengatur bela negara (Perubahan Kedua).', 'Ps. 28D = Bab HAM (hukum adil, kerja, WNI).'], { bg: '#f0f9ff', border: '#0284c7', fz: 12.6 })}

          ${trapBar(44, 1558, 1102, 46, 'Hidup → Keluarga → Cerdas → Hukum → Iman → Informasi → Aman → Sejahtera → Inti → Jaga batas', 13)}
        `;
        return frame('#be123c', '#881337', 'POSTER MATERI TWK · 01 DARI 06', 'PASAL 28, 28A–28J (HAM) &amp; PASAL 29', 'Kartu warna per huruf A–J, 7 hak Non-Derogable, pembeda 28 vs 29 vs 27 &amp; 4 soal studi kasus', 'TWK · 01/06', body);
      }
    },

    /* ================= 2. UUD 1945 PASAL FAVORIT & LEMBAGA NEGARA ================= */
    {
      id: 'twk-uud-pasal-favorit',
      group: 'TWK',
      materi: 'UUD 1945 & Lembaga Negara',
      title: 'TWK 02 · Peta Pasal UUD 1945 (Bab I–XVI) &amp; Lembaga Negara',
      desc: 'Bagan visual Pasal 14 (G-R=MA / A-A=DPR), Pemakzulan 7B (D-M-M), Pasal 37, perbandingan MA/MK/KY & BPK vs BPKP + soal.',
      filename: 'GOCPNS-TWK-02-Peta-Pasal-UUD-1945-Lembaga',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 232, '#1d4ed8', '3 BAGAN VISUAL FAVORIT BKN (HAFAL 10 DETIK!)',
            `<rect x="64" y="226" width="340" height="162" rx="12" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
             <text x="234" y="252" text-anchor="middle" fill="#881337" font-size="14" font-weight="900">PASAL 14 · HAK PRESIDEN</text>
             ${pill(84, 268, 300, 44, '#fff', '#be123c', 'Grasi &amp; Rehabilitasi → MA (G-R)', '#881337', 13.5)}
             ${pill(84, 324, 300, 44, '#fff', '#0284c7', 'Amnesti &amp; Abolisi → DPR (A-A)', '#075985', 13.5)}

             <rect x="425" y="226" width="340" height="162" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
             <text x="595" y="252" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">PASAL 7B · PEMAKZULAN (D-M-M)</text>
             ${pill(450, 272, 82, 42, '#dbeafe', '#1d4ed8', 'DPR', '#1e3a8a', 14)}
             <line x1="532" y1="293" x2="552" y2="293" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#rkArrB)"/>
             ${pill(555, 272, 82, 42, '#fef3c7', '#d97706', 'MK', '#92400e', 14)}
             <line x1="637" y1="293" x2="657" y2="293" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#rkArrB)"/>
             ${pill(660, 272, 82, 42, '#dcfce7', '#16a34a', 'MPR', '#14532d', 14)}
             <text x="595" y="346" text-anchor="middle" fill="#475569" font-size="12" font-weight="800">MK wajib memutus ≤ 90 hari!</text>
             <text x="595" y="366" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="900">Ps.7C: Presiden TAK BISA bubarkan DPR</text>

             <rect x="786" y="226" width="340" height="162" rx="12" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
             <text x="956" y="252" text-anchor="middle" fill="#065f46" font-size="14" font-weight="900">PASAL 37 · UBAH UUD 1945</text>
             ${pill(806, 268, 300, 32, '#fff', '#047857', '1. Usul: ≥ ⅓ anggota MPR', '#065f46', 13)}
             ${pill(806, 306, 300, 32, '#fff', '#047857', '2. Hadir: ≥ ⅔ anggota MPR', '#065f46', 13)}
             ${pill(806, 344, 300, 32, '#dcfce7', '#16a34a', '3. Setuju: ≥ 50% + 1 dari seluruh anggota', '#14532d', 12.2)}`, { bg: '#f8fafc' })}

          ${card(44, 428, 1102, 578, '#0f172a', 'TABEL INDUK PASAL UUD 1945 (BAB I – XVI, HASIL AMANDEMEN I–IV)',
            table(64, 480, 1062, [145, 585, 332],
              ['Pasal', 'Isi Inti Akurat', 'Kata Kunci / Jebakan'],
              [
                ['Ps. 1', '(1) Negara kesatuan Republik · (2) Kedaulatan rakyat · (3) Negara hukum', 'Bukan kedaulatan di tangan MPR!'],
                ['Ps. 2–3', 'MPR = DPR + DPD (sidang min. 1×/5 thn); ubah UUD, lantik/berhentikan Presiden', 'Tidak membuat GBHN lagi'],
                ['Ps. 6A', 'Presiden langsung sepasang: &gt;50% suara + ≥20% di &gt;½ provinsi', 'Gagal → putaran 2 dua teratas'],
                ['Ps. 7 &amp; 8', 'Ps.7: 5 thn (maks. 1× lagi) · Ps.8: keduanya kosong → Mendagri, Menlu, Menhan', 'Da-Lu-Han bertugas · Sidang MPR ≤30 hari'],
                ['Ps. 11 &amp; 13', 'Ps.11: perang/damai (PERSETUJUAN DPR) · Ps.13: duta (PERTIMBANGAN DPR)', 'Persetujuan vs Pertimbangan!'],
                ['Ps. 18, 18A–B', 'Pemda, otonomi seluas-luasnya, daerah khusus/istimewa, masyarakat adat', 'Contoh: DIY, Aceh, dan Papua'],
                ['Ps. 20 &amp; 20A', 'RUU disetujui bersama, sah bila 30 hr tak ditandatangani · Fungsi LAAP · Hak IAMP (Interpelasi, Angket, Pendapat)', 'Interpelasi=tanya · Angket=selidik'],
                ['Ps. 22', 'Perppu dalam kegentingan memaksa; wajib disetujui DPR sidang berikut', 'Bila ditolak → wajib dicabut'],
                ['Ps. 22C–22D', 'DPD: jumlah tiap provinsi sama (≤⅓ DPR); bahas otda/SDA/pertimbangan APBN', 'Tidak bisa mengesahkan UU sendiri'],
                ['Ps. 22E', 'Pemilu 5 thn, Luber Jurdil; parpol (DPR/DPRD), perseorangan (DPD); KPU mandiri', 'Pilkada diatur di Ps. 18(4)'],
                ['Ps. 23 &amp; 23E–G', 'APBN tiap thn · Pajak (23A) · Bank sentral (23D) · BPK (DPR+DPD+DPRD)', 'BPK eksternal ≠ BPKP internal'],
                ['Ps. 24A', 'MA: kasasi + uji aturan DI BAWAH UU (PP/Perpres/Perda) terhadap UU', 'Ingat: PP vs UU → MA!'],
                ['Ps. 24B', 'KY: mandiri, usulkan hakim agung ke DPR, jaga kode etik hakim', 'Hafal: Kode Etik Hakim'],
                ['Ps. 24C', 'MK (9 hakim: 3 MA, 3 DPR, 3 Pres): uji UU vs UUD, sengketa, bubar parpol, PHPU', 'Putusan final &amp; mengikat!'],
                ['Ps. 25A &amp; 30', '25A: Negara kepulauan Nusantara · 30: Hankamrata, TNI (pertahanan), Polri (kamtibmas)', 'TNI ≠ Polri'],
                ['Ps. 31–34', '31(4): Pendidikan min. 20% APBN/APBD · 33: SDA utk rakyat · 34: fakir miskin', 'Angka keramat: 20%!'],
                ['Ps. 35–36B', '35 Bendera · 36 Bahasa · 36A Garuda + Bhinneka · 36B Indonesia Raya', 'Urutan: Be-Ba-Ga-La']
              ], { headH: 28, rowH: 30, headBg: '#1e293b', altBg: '#f1f5f9', fz: 11.1, hlLast: false }), { bg: '#f8fafc' })}

          ${card(44, 1028, 1102, 168, '#6d28d9', '4 AMANDEMEN UUD 1945 (1999 – 2002)',
            flowSteps(64, 1084, 1062, [
              ['#be123c', 'Amd. I (1999)', 'Batasi kekuasaan Presiden'],
              ['#0284c7', 'Amd. II (2000)', 'HAM (28A–J), Pemda, TNI'],
              ['#d97706', 'Amd. III (2001)', 'DPD, MK, KY, Pemilu, BPK'],
              ['#047857', 'Amd. IV (2002)', 'Pendidikan 20%, Bank Sentral']
            ], 84), { bg: '#faf5ff' })}

          ${qaBox(44, 1218, 540, 178,
            ['SOAL 1: PP diduga melanggar UU. Lembaga yg menguji?'],
            'Mahkamah Agung (MA) — Ps. 24A',
            ['Aturan di bawah UU (PP/Perpres/Perda) vs UU → MA!', 'UU vs UUD → MK (Ps. 24C)!'], { fz: 13 })}
          ${qaBox(606, 1218, 540, 178,
            ['SOAL 2: Hakim MK berjumlah 9 orang berasal dari?'],
            '3 MA + 3 DPR + 3 Presiden',
            ['Check &amp; balances tiga cabang kekuasaan (Ps. 24C ayat 3)!'], { bg: '#fffbeb', border: '#d97706', fz: 13 })}
          ${qaBox(44, 1416, 540, 178,
            ['SOAL 3: RUU disetujui bersama tapi 30 hari tak diteken', 'Presiden. Apa status hukum RUU tersebut?'],
            'Sah otomatis menjadi UU (Ps. 20 ayat 5)',
            ['Tenggat 30 hari = auto sah &amp; wajib diundangkan!'], { bg: '#ecfdf5', border: '#047857', fz: 13 })}
          ${qaBox(606, 1416, 540, 178,
            ['SOAL 4: Memberi pengampunan massal (tahanan politik)', 'dengan pertimbangan DPR disebut hak?'],
            'Amnesti (Ps. 14 ayat 2)',
            ['A-A = DPR (Amnesti/Abolisi) · G-R = MA (Grasi/Rehab)!'], { bg: '#fff1f2', border: '#be123c', fz: 13 })}
        `;
        return frame('#1d4ed8', '#1e3a8a', 'POSTER MATERI TWK · 02 DARI 06', 'PETA PASAL UUD 1945 &amp; LEMBAGA', 'Bagan Pasal 14, 7B, 37, tabel induk Bab I–XVI, 4 Amandemen, MA/MK/KY &amp; 4 soal jebakan', 'TWK · 02/06', body);
      }
    },

    /* ================= 3. PANCASILA ================= */
    {
      id: 'twk-pancasila',
      group: 'TWK',
      materi: 'Pancasila & Ideologi',
      title: 'TWK 03 · Pancasila: Sila 1–5, Beda Sila 2 vs 5 &amp; Sejarah Lahir',
      desc: '5 kartu sila lengkap lambang & kata kunci pengamalan, pembeda Sila 2 vs Sila 5, Ideologi Terbuka (R-I-F) & timeline 1945.',
      filename: 'GOCPNS-TWK-03-Pancasila-Sila-Ideologi-Sejarah',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 466, '#d97706', 'KUNCI ANTI-TERTUKAR SILA 1 SAMPAI SILA 5 (DENGAN LAMBANG &amp; KATA KUNCI)',
            table(64, 228, 1062, [195, 190, 415, 262],
              ['Sila', 'Lambang Garuda', 'Kata Kunci Pengamalan (Soal Kasus)', 'Jebakan Paling Sering'],
              [
                ['1 · Ketuhanan YME', '★ Bintang Emas', 'Iman, ibadah, toleransi antarumat, tak memaksa agama, hormati hari besar.', 'Bukan sekadar bantu sosial umum!'],
                ['2 · Kemanusiaan', '○ Rantai (K=L, B=P)', 'Martabat manusia, HAM, anti-bully, bantu korban bencana, sopan &amp; empati langsung.', 'Fokus = individu/manusia!'],
                ['3 · Persatuan', '♣ Pohon Beringin', 'Cinta tanah air, beli produk UMKM lokal, rela berkorban, anti-separatisme/SARA.', 'Produk dalam negeri = Sila 3!'],
                ['4 · Kerakyatan', '▲ Kepala Banteng', 'Musyawarah mufakat, hargai beda pendapat, terima hasil rapat/voting dgn ikhlas.', 'Tidak memaksa kehendak!'],
                ['5 · Keadilan Sosial', '❀ Padi &amp; Kapas', 'Hak=kewajiban, tidak boros/pamer mewah, pemerataan fasilitas publik, hargai karya.', 'Anti-hedonis &amp; adil struktural!']
              ], { headH: 30, rowH: 70, headBg: '#b45309', altBg: '#fffbeb', fz: 12.2, hlLast: false })
            + formulaBar(64, 586, 1062, 40, 'Arti Bulu Garuda:  17 sayap (tgl)  ·  8 ekor (bln Agustus)  ·  19 pangkal ekor  ·  45 leher  =  17-8-1945!', '#be123c', '#ffe4e6', '#881337', 14),
            { bg: '#fffdf5' })}

          ${card(44, 662, 540, 266, '#047857', '3 DIMENSI IDEOLOGI TERBUKA (R–I–F)',
            lines(64, 718, [
              '▸ Realitas: nilai berasal nyata dari budaya',
              '  &amp; kehidupan bangsa Indonesia sendiri.',
              '▸ Idealisme: memuat cita-cita luhur masa depan.',
              '▸ Fleksibilitas: bisa mengikuti perubahan zaman',
              '  tanpa mengorbankan nilai dasarnya!',
              '★ 3 Tingkatan Nilai (D–I–P):',
              '  Dasar (tetap) → Instrumental (UU) → Praksis (aksi).'
            ], { fz: 13.2, lh: 26, hl: '#065f46' }), { bg: '#ecfdf5' })}

          ${card(606, 662, 540, 266, '#be123c', 'BEDA TAJAM: SILA 2 vs SILA 5 (SERING TERTUKAR!)',
            lines(626, 718, [
              '▸ SILA 2 (Kemanusiaan):',
              '  Relasi sesama manusia secara LANGSUNG —',
              '  empati, HAM, anti-perundungan, bantu bencana.',
              '▸ SILA 5 (Keadilan Sosial):',
              '  Struktur kesejahteraan MASYARAKAT — tidak',
              '  boros/pamer, fasilitas merata, hak &amp; kewajiban.',
              '★ "Tolak mobil dinas mewah utk bangun pustu" = 5!'
            ], { fz: 13.2, lh: 26, hl: '#881337' }), { bg: '#fff1f2' })}

          ${card(44, 948, 1102, 224, '#1d4ed8', 'TIMELINE LAHIRNYA PANCASILA (MEI – AGUSTUS 1945)',
            flowSteps(64, 1004, 1062, [
              ['#4338ca', '29 Mei 1945', 'Muh. Yamin (usul 5 asas)'],
              ['#0284c7', '31 Mei 1945', 'Soepomo (integralistik)'],
              ['#d97706', '1 Juni 1945', 'Soekarno: "Pancasila"!'],
              ['#be123c', '22 Juni 1945', 'Piagam Jakarta (Panitia 9)'],
              ['#047857', '18 Agt 1945', 'PPKI sahkan UUD &amp; Sila 1']
            ], 90)
            + trapBar(64, 1110, 1062, 42, '⚠ JANGAN TERTUKAR:  1 Juni = Hari LAHIR Pancasila  |  1 Oktober = Hari KESAKTIAN Pancasila (mengenang G30S/PKI)  |  BPUPKI = Dokuritsu Junbi Cosakai · PPKI = Inkai', 12.2), { bg: '#eff6ff' })}

          ${qaBox(44, 1194, 540, 186,
            ['SOAL 1: Pengusaha rela merugi sedikit demi memprioritaskan', 'bahan baku buatan petani dalam negeri. Wujud sila?'],
            'Sila ke-3 (Persatuan Indonesia)',
            ['Clue: "bangga &amp; utamakan produk dalam negeri" = Sila 3!'], { bg: '#fff1f2', border: '#be123c', fz: 12.6 })}
          ${qaBox(606, 1194, 540, 186,
            ['SOAL 2: Seorang ketua rapat menerima usulan minoritas', 'yang disepakati bersama meski berbeda dengan pendapatnya.'],
            'Sila ke-4 (Kerakyatan)',
            ['Clue: "musyawarah mufakat &amp; tak memaksa kehendak" = Sila 4!'], { bg: '#eff6ff', border: '#1d4ed8', fz: 12.6 })}
          ${qaBox(44, 1400, 540, 186,
            ['SOAL 3: Sila ke-1 pada Piagam Jakarta (22 Juni 1945)', 'diubah 7 katanya pada 18 Agustus 1945 oleh PPKI menjadi?'],
            'Ketuhanan Yang Maha Esa',
            ['Usul Moh. Hatta demi persatuan kawasan Indonesia Timur!'], { bg: '#fffbeb', border: '#d97706', fz: 12.6 })}
          ${qaBox(606, 1400, 540, 186,
            ['SOAL 4: Mengapa Pancasila disebut kedudukan tertinggi', 'hukum (Grundnorm / sumber dari segala sumber hukum)?'],
            'UU 12/2011 Ps. 2 — seluruh hukum wajib selaras Pancasila',
            ['Bila UU melanggar nilai dasar UUD/Pancasila → uji di MK!'], { bg: '#ecfdf5', border: '#047857', fz: 12.6 })}
        `;
        return frame('#d97706', '#92400e', 'POSTER MATERI TWK · 03 DARI 06', 'PANCASILA, IDEOLOGI &amp; SEJARAH', 'Kunci Sila 1–5, beda Sila 2 vs 5, Ideologi Terbuka (R-I-F), D-I-P, timeline 1945 &amp; 4 soal kasus', 'TWK · 03/06', body);
      }
    },

    /* ================= 4. NKRI, WILAYAH LAUT, OTDA & HIERARKI ================= */
    {
      id: 'twk-nkri-otda',
      group: 'TWK',
      materi: 'NKRI, Otda & Hierarki',
      title: 'TWK 04 · NKRI, Batas Laut, Otonomi Daerah &amp; Hierarki Peraturan',
      desc: 'Penampang batas laut 12/24/200 mil, piramida UU 12/2011, 6 urusan absolut PO-PER-KE-YUS-MON-AG, Bhinneka & soal.',
      filename: 'GOCPNS-TWK-04-NKRI-Laut-Otda-Hierarki',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 260, '#0284c7', 'BATAS LAUT DARI GARIS PANGKAL · UNCLOS PASAL 3, 33, DAN 57',
            L.seaZones(58, 222, 670)
            + lines(771, 254, [
              '12 mil · Laut teritorial',
              'Kedaulatan, dengan hak lintas damai.',
              '24 mil · Batas zona tambahan',
              'Pengawasan bea cukai, fiskal,',
              'imigrasi, dan sanitasi.',
              '200 mil · Batas maksimum ZEE',
              'Hak berdaulat atas sumber daya.'
            ], { fz: 13, lh: 23, fw: 800 }), { bg: '#f0f9ff' })}

          ${card(44, 456, 540, 412, '#be123c', 'PIRAMIDA HIERARKI PERATURAN (UU 12/2011)',
            [['UUD 1945', 140, '#9f1239'], ['Tap MPR', 200, '#be123c'], ['UU / Perppu', 260, '#e11d48'], ['Peraturan Pemerintah (PP)', 320, '#d97706'], ['Peraturan Presiden (Perpres)', 380, '#0284c7'], ['Perda Provinsi', 440, '#0d9488'], ['Perda Kabupaten / Kota', 500, '#047857']].map(([lbl, w, col], i) => {
              const bx = 314 - w / 2, by = 514 + i * 44;
              return `<rect x="${bx}" y="${by}" width="${w}" height="38" rx="7" fill="${col}"/><text x="314" y="${by + 24}" text-anchor="middle" fill="#fff" font-size="12.8" font-weight="900">${i + 1}. ${lbl}</text>`;
            }).join('')
            + `<text x="314" y="846" text-anchor="middle" fill="#881337" font-size="11.8" font-weight="900">Aturan di bawah TIDAK boleh bertentangan dgn atasnya!</text>`, { bg: '#fff1f2' })}

          ${card(606, 456, 540, 412, '#047857', '6 URUSAN ABSOLUT PUSAT (UU 23/2014)',
            `<text x="876" y="514" text-anchor="middle" fill="#065f46" font-size="14" font-weight="900">Hafal: PO–PER–KE–YUS–MON–AG</text>`
            + [['1. Politik Luar Negeri', 'Kedubes, perjanjian negara'], ['2. Pertahanan', 'TNI, perang, jaga perbatasan'], ['3. Keamanan', 'Polri, kamtibmas nasional'], ['4. Yustisi (Hukum)', 'Peradilan, grasi, lapas, hukum'], ['5. Moneter &amp; Fiskal', 'Mata uang, pajak pusat, BI'], ['6. Agama', 'Kebijakan agama nasional']].map(([t, s], i) => {
              const bx = 626 + (i % 2) * 255, by = 532 + Math.floor(i / 2) * 86;
              return `<rect x="${bx}" y="${by}" width="243" height="72" rx="10" fill="#fff" stroke="#10b981" stroke-width="2"/><text x="${bx + 14}" y="${by + 30}" fill="#065f46" font-size="13.5" font-weight="900">${t}</text><text x="${bx + 14}" y="${by + 52}" fill="#475569" font-size="11.8" font-weight="700">${s}</text>`;
            }).join('')
            + `<text x="876" y="828" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Selain absolut, ada urusan konkuren dan pemerintahan umum.</text>`, { bg: '#ecfdf5' })}

          ${card(44, 890, 1102, 224, '#d97706', '3 ASAS OTDA + BHINNEKA TUNGGAL IKA &amp; ASTA GATRA',
            table(64, 944, 1062, [270, 410, 382],
              ['Konsep', 'Arti Singkat', 'Contoh Penerapan'],
              [
                ['Desentralisasi', 'Penyerahan wewenang pusat → daerah otonom', 'Pemda bikin Perda &amp; kelola RSUD/sekolah'],
                ['Dekonsentrasi', 'Pelimpahan ke Gubernur sbg wakil pusat', 'Gubernur mengoordinasikan program pusat'],
                ['Tugas Pembantuan', 'Pusat → daerah otonom, atau provinsi → kab./kota', 'Kabupaten menjalankan tugas dari provinsi'],
                ['Bhinneka &amp; Asta Gatra', 'Kitab Sutasoma (Mpu Tantular) · 3 Alam + 5 Sosial', 'Tri Gatra (geo, SDA, penduduk) + Panca Gatra']
              ], { headH: 28, rowH: 36, headBg: '#b45309', altBg: '#fffbeb', fz: 11.8, hlLast: false }), { bg: '#fffbeb' })}

          ${qaBox(44, 1136, 540, 210,
            ['SOAL 1: Kapal ikan asing menangkap ikan tanpa izin', 'pada jarak 150 mil, di dalam ZEE yang telah ditetapkan. Hak apa?'],
            'ZEE (200 mil) — Hak Berdaulat',
            ['150 mil bisa masuk ZEE Indonesia, bergantung delimitasi.', 'Ingat: Teritorial = kedaulatan penuh; ZEE = hak berdaulat SDA!'], { fz: 12.6 })}
          ${qaBox(606, 1136, 540, 210,
            ['SOAL 2: Pemda menetapkan mata uang lokal dan', 'menetapkan hari raya keagamaan nasional. Urusan apa?'],
            'Urusan Absolut (Moneter &amp; Agama)',
            ['Langsung cek PO-PER-KE-YUS-MON-AG → mutlak milik pusat!'], { bg: '#ecfdf5', border: '#047857', fz: 12.6 })}
          ${qaBox(44, 1368, 540, 210,
            ['SOAL 3: Mengapa Perppu setara dengan UU', 'pada hierarki UU No. 12 Tahun 2011?'],
            'Pasal 7 ayat (1) menempatkan UU dan Perppu setingkat',
            ['Ps. 22 UUD: darurat/kegentingan memaksa. Ditolak → cabut!'], { bg: '#fff1f2', border: '#be123c', fz: 12.6 })}
          ${qaBox(606, 1368, 540, 210,
            ['SOAL 4: Di antara 3 prinsip NKRI, apakah fungsi', 'Deklarasi Djuanda 1957 bagi luas wilayah Indonesia?'],
            'Menyatukan laut antarpulau jadi satu kesatuan utuh',
            ['Batas 3 mil pulau per pulau dihapus → diakui UNCLOS 1982!'], { bg: '#f5f3ff', border: '#7c3aed', fz: 12.6 })}
        `;
        return frame('#0284c7', '#075985', 'POSTER MATERI TWK · 04 DARI 06', 'NKRI, BATAS LAUT, OTDA &amp; HIERARKI', 'Penampang 12/24/200 mil, piramida UU 12/2011, 6 urusan absolut, 3 asas otda &amp; 4 soal cepat', 'TWK · 04/06', body);
      }
    },

    /* ================= 5. BELA NEGARA, NASIONALISME & SEJARAH ================= */
    {
      id: 'twk-bela-sejarah',
      group: 'TWK',
      materi: 'Bela Negara & Sejarah',
      title: 'TWK 05 · Bela Negara, Nasionalisme &amp; Timeline Sejarah 1908–1949',
      desc: '5 nilai dasar bela negara (UU 23/2019), komponen pertahanan, beda Nasionalisme/Patriotisme/Chauvinisme & perjanjian sejarah.',
      filename: 'GOCPNS-TWK-05-Bela-Negara-Nasionalisme-Sejarah',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 206, '#047857', '5 NILAI DASAR BELA NEGARA (UU NO. 23 TAHUN 2019 TENTANG PSDN)',
            flowSteps(64, 232, 1062, [
              ['#be123c', '1. Cinta Tanah Air', 'Produk lokal, jaga budaya'],
              ['#0284c7', '2. Sadar Berbangsa', 'Patuh hukum, anti-hoaks'],
              ['#d97706', '3. Setia Pancasila', 'Ideologi pemersatu'],
              ['#7c3aed', '4. Rela Berkorban', 'Utamakan kepentingan umum'],
              ['#047857', '5. Kemampuan Awal', 'Sehat fisik, etos &amp; TI']
            ], 94)
            + `<text x="595" y="356" text-anchor="middle" fill="#065f46" font-size="13.5" font-weight="900">Dasar Hukum: Pasal 27 ayat (3) &amp; Pasal 30 ayat (1) UUD 1945  ·  Sistem: Sishankamrata (Rakyat Semesta)</text>`, { bg: '#ecfdf5' })}

          ${card(44, 402, 540, 290, '#1d4ed8', 'BEDA 4 SIKAP (SERING DIADU DI SOAL!)',
            table(64, 454, 500, [145, 355],
              ['Istilah', 'Arti Kunci'],
              [
                ['Nasionalisme', 'Cinta bangsa sendiri + hormat kesetaraan bangsa lain (+)'],
                ['Patriotisme', 'Rela berkorban jiwa/raga/tenaga utk bangsa (+)'],
                ['Chauvinisme', 'Cinta berlebihan sampai MERENDAHKAN bangsa lain (−!)'],
                ['Etnosentrisme', 'Menganggap suku/budayanya paling unggul (−!)'],
                ['Primordialisme', 'Fanatik ikatan daerah/suku/golongan sempit (−!)']
              ], { headH: 28, rowH: 40, headBg: '#1e3a8a', altBg: '#eff6ff', fz: 11.4 }), { bg: '#eff6ff' })}

          ${card(606, 402, 540, 290, '#be123c', '3 KOMPONEN PERTAHANAN &amp; ANCAMAN',
            table(626, 454, 500, [155, 345],
              ['Komponen', 'Isi (Sishankamrata)'],
              [
                ['Utama', 'TNI (AD, AL, AU) — siap tempur'],
                ['Cadangan', 'Komcad (warga terlatih), SDM/SDA siap'],
                ['Pendukung', 'ASN, kementerian, ilmuwan, masyarakat'],
                ['Ancaman Militer', 'Agresi senjata, spionase bersenjata, sabotase'],
                ['Nonmiliter', 'Siber, hoaks, narkoba, krisis ekonomi, radikalisme']
              ], { headH: 28, rowH: 40, headBg: '#9f1239', altBg: '#fff1f2', fz: 11.4 }), { bg: '#fff1f2' })}

          ${card(44, 714, 1102, 232, '#d97706', 'TIMELINE TONGGAK PERGERAKAN NASIONAL &amp; PERJANJIAN (Li–Ren–Ro–KMB!)',
            flowSteps(64, 772, 1062, [
              ['#4338ca', '20 Mei 1908', 'Budi Utomo (Kebangkitan)'],
              ['#0284c7', '28 Okt 1928', 'Sumpah Pemuda'],
              ['#be123c', '17 Agt 1945', 'Proklamasi Kemerdekaan'],
              ['#d97706', '10 Nov 1945', 'Surabaya (Hari Pahlawan)'],
              ['#047857', '27 Des 1949', 'KMB: Kedaulatan RIS']
            ], 76)
            + formulaBar(64, 868, 1062, 56, '4 Perjanjian Belanda:  Linggarjati (1946: Jawa-Madura-Sumatra) → Renville (1948: Van Mook) → Roem-Royen (1949: balik Yogya) → KMB (1949: pengakuan kedaulatan)', '#b45309', '#fef3c7', '#78350f', 12.6), { bg: '#fffbeb' })}

          ${card(44, 968, 1102, 186, '#4338ca', 'TOKOH PENTING &amp; PERAN (ANTI-TERTUKAR!)',
            table(64, 1020, 1062, [270, 260, 270, 262],
              ['Budi Utomo &amp; Sarekat', 'Tiga Serangkai (IP)', 'Sumpah Pemuda', 'Proklamasi'],
              [
                ['dr. Soetomo / Wahidin', 'Douwes Dekker', 'Soegondo Djojopoespito', 'Sayuti Melik (ketik)'],
                ['HOS Tjokroaminoto (SI)', 'dr. Cipto Mangunkusumo', 'M. Yamin (sekretaris)', 'Fatmawati (jahit bendera)'],
                ['Ki Hajar (Taman Siswa)', 'Suwardi Suryaningrat', 'W.R. Soepratman (lagu)', 'Latief Hendraningrat (kibar)']
              ], { headH: 26, rowH: 30, headBg: '#3730a3', altBg: '#eef2ff', fz: 11.8 }), { bg: '#eef2ff' })}

          ${qaBox(44, 1176, 540, 194,
            ['SOAL 1: ASN TI menambal celah server layanan publik', 'dari serangan ransomware asing. Termasuk bela negara vs?'],
            'Ancaman nonmiliter (dimensi siber/TI)',
            ['Tanpa pasukan bersenjata = nonmiliter! ASN = komponen pendukung.'], { bg: '#ecfdf5', border: '#047857', fz: 12.8 })}
          ${qaBox(606, 1176, 540, 194,
            ['SOAL 2: Apa perbedaan hasil Perjanjian Linggarjati', 'dan Renville terkait wilayah Indonesia?'],
            'Linggarjati: Jawa-Madura-Sumatra · Renville: makin sempit',
            ['Renville menciptakan garis demarkasi Van Mook (wilayah RI menyusut).'], { bg: '#fffbeb', border: '#d97706', fz: 12.8 })}
          ${qaBox(44, 1392, 540, 194,
            ['SOAL 3: Mengapa Budi Utomo (1908) jadi tonggak', 'Kebangkitan Nasional dibanding perlawanan sebelumnya?'],
            'Perjuangan modern terorganisasi &amp; jalur diplomasi/edukasi',
            ['Sebelumnya kedaerahan, fisik &amp; bergantung figur pemimpin.'], { bg: '#eff6ff', border: '#1d4ed8', fz: 12.8 })}
          ${qaBox(606, 1392, 540, 194,
            ['SOAL 4: Seseorang menghina budaya negara lain agar', 'negaranya tampak paling hebat. Sikap ini disebut?'],
            'Chauvinisme (nasionalisme sempit/negatif)',
            ['Cinta bangsa yg sehat (nasionalisme) tetap menghormati negara lain!'], { bg: '#fff1f2', border: '#be123c', fz: 12.8 })}
        `;
        return frame('#047857', '#064e3b', 'POSTER MATERI TWK · 05 DARI 06', 'BELA NEGARA, NASIONALISME &amp; SEJARAH', '5 nilai bela negara, komponen pertahanan, ancaman, timeline 1908–1949 &amp; 4 soal studi kasus', 'TWK · 05/06', body);
      }
    },

    /* ================= 6. INTEGRITAS, KPK & BAHASA INDONESIA / EYD V ================= */
    {
      id: 'twk-integritas-eyd',
      group: 'TWK',
      materi: 'Integritas KPK & EYD V',
      title: 'TWK 06 · Integritas Antikorupsi (KPK) &amp; Bahasa Indonesia (EYD V)',
      desc: 'Suap vs Gratifikasi vs Pemerasan, 9 nilai KPK, jenis paragraf visual, aturan "di-", kata baku & 5 syarat kalimat efektif.',
      filename: 'GOCPNS-TWK-06-Integritas-KPK-dan-EYD-V',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 290, '#be123c', 'TABEL 3 DETIK: SUAP vs GRATIFIKASI vs PEMERASAN vs BENTURAN KEPENTINGAN',
            table(64, 228, 1062, [215, 340, 275, 232],
              ['Jenis Pelanggaran', 'Ciri Pembeda (Siapa yang Aktif?)', 'Contoh Soal', 'Wajib Dilakukan ASN'],
              [
                ['Suap', 'Ada KESEPAKATAN (deal) kedua belah pihak', 'Fee 10% agar menang tender', 'Tolak &amp; lapor KPK/APH'],
                ['Gratifikasi', 'TANPA deal awal (parsel/tiket/hadiah jabatan)', 'Vendor kirim parsel Lebaran', 'Lapor KPK ≤ 30 hr kerja!'],
                ['Pemerasan', 'Pejabat AKTIF MEMAKSA / mengancam warga', '"Kalau tak bayar, izin ditahan"', 'Pidana pejabat (Ps. 12e)'],
                ['Benturan Kepentingan', 'Ada relasi pribadi/keluarga ganggu objektif', 'Panitia nilai perusahaan adik', 'Ungkap &amp; mundur dari proses']
              ], { headH: 28, rowH: 48, headBg: '#881337', altBg: '#fff1f2', fz: 11.8, hlLast: false })
            + formulaBar(64, 424, 1062, 30, '9 Nilai Antikorupsi KPK — JU-PE-MA-DI-TA-KE-SE-BE-RA:  Jujur · Peduli · Mandiri · Disiplin · Tanggung jawab · Kerja keras · Sederhana · Berani · Adil', '#9f1239', '#ffe4e6', '#881337', 12.1), { bg: '#fff1f2' })}

          ${card(44, 486, 540, 266, '#0284c7', 'JENIS PARAGRAF (LETAK KALIMAT UTAMA)',
            [['Deduktif', 'awal', '#0284c7'], ['Induktif', 'akhir', '#047857'], ['Campuran', 'keduanya', '#d97706'], ['Ineratif', 'tengah', '#7c3aed']].map(([nm, pos, col], i) => {
              const by = 540 + i * 48;
              return `<text x="64" y="${by + 20}" fill="#0f172a" font-size="13" font-weight="900">${nm}</text>
                <rect x="166" y="${by + 4}" width="108" height="22" rx="5" fill="${pos === 'awal' || pos === 'keduanya' ? col : '#e2e8f0'}"/>
                <rect x="282" y="${by + 4}" width="108" height="22" rx="5" fill="${pos === 'tengah' ? col : '#e2e8f0'}"/>
                <rect x="398" y="${by + 4}" width="108" height="22" rx="5" fill="${pos === 'akhir' || pos === 'keduanya' ? col : '#e2e8f0'}"/>
                <text x="518" y="${by + 20}" fill="${col}" font-size="11.5" font-weight="900">${pos.toUpperCase()}</text>`;
            }).join('')
            + `<text x="314" y="736" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="800">Trik cepat: baca kalimat PERTAMA lalu TERAKHIR — hemat 50% waktu!</text>`, { bg: '#f0f9ff' })}

          ${card(606, 486, 540, 266, '#047857', 'EYD V: ATURAN "di-", KOMA &amp; HURUF KAPITAL',
            lines(626, 540, [
              '▸ "di-" DISAMBUNG = kata kerja pasif (dibaca, ditulis, diubah)',
              '▸ "di" DIPISAH = tempat/arah (di rumah, di atas, di sana)',
              '▸ Kapital: jabatan + nama → Presiden Soekarno',
              '  (tanpa nama → seorang presiden).',
              '▸ Geografi bukan nama diri → kecil (gula jawa, garam inggris)',
              '▸ Koma WAJIB sebelum: tetapi, melainkan, sedangkan.',
              '▸ Koma JANGAN sebelum: bahwa, karena (tengah kalimat).'
            ], { fz: 12.2, lh: 26, fw: 700 }), { bg: '#ecfdf5' })}

          ${card(44, 774, 1102, 232, '#4338ca', '5 SYARAT KALIMAT EFEKTIF (DETEKSI ERROR DALAM 5 DETIK!)',
            flowSteps(64, 830, 1062, [
              ['#4338ca', '1. Hemat Kata', 'Coret "agar supaya" / "para…sekalian"'],
              ['#0284c7', '2. Ada S + P', 'Hapus "Bagi/Dalam" di awal!'],
              ['#047857', '3. Sejajar', 'memilah, mencuci, menjemur'],
              ['#d97706', '4. Logis', 'Bukan "waktu dipersilakan"'],
              ['#be123c', '5. Konjungsi', 'Tak pakai "Sedangkan/Sehingga" awal']
            ], 84)
            + formulaBar(64, 934, 1062, 52, 'KATA BAKU WAJIB:  apotek · praktik · risiko · izin · analisis · aktivitas · sistem · objek · jadwal · kualitas · nasihat · tanggung jawab · terima kasih · bekerja sama', '#3730a3', '#e0e7ff', '#312e81', 12.4), { bg: '#eef2ff' })}

          ${card(44, 1028, 1102, 130, '#d97706', 'UU NO. 24/2009 (BENDERA, BAHASA, LAMBANG &amp; LAGU) &amp; BERAKHLAK',
            lines(64, 1084, [
              '▸ Bahasa Indonesia wajib di naskah resmi negara, dokumen dinas, kontrak &amp; nama bangunan publik (Bahasa Daerah dilestarikan).',
              '▸ Nilai Dasar ASN BerAKHLAK:  Berorientasi Pelayanan · Akuntabel · Kompeten · Harmonis · Loyal · Adaptif · Kolaboratif.'
            ], { fz: 13.5, lh: 29, fw: 800 }), { bg: '#fffbeb' })}

          ${qaBox(44, 1180, 540, 190,
            ['SOAL 1 (Gratifikasi): Terima tiket liburan tanpa deal', 'awal, lalu lapor KPK pada hari kerja ke-18. Status?'],
            'Bebas pidana (lapor ≤ 30 hari kerja)',
            ['Dasar: Pasal 12C UU Tipikor (batas wajib lapor = 30 hari kerja!).'], { bg: '#fff1f2', border: '#be123c', fz: 12.8 })}
          ${qaBox(606, 1180, 540, 190,
            ['SOAL 2 (Kalimat Efektif): "Bagi semua peserta ujian', 'agar supaya masuk kelas." Perbaikan tepat?'],
            '"Semua peserta ujian masuk ke kelas."',
            ['Hapus "Bagi" (munculkan Subjek) + hapus "supaya" (pleonasme)!'], { bg: '#eef2ff', border: '#4338ca', fz: 12.8 })}
          ${qaBox(44, 1392, 540, 190,
            ['SOAL 3 (Kata Baku): Pilih penulisan baku yg tepat:', 'apotik/apotek · resiko/risiko · aktifitas/aktivitas'],
            'apotek · risiko · aktivitas',
            ['Ingat pola serapan: apotek (e), risiko (i), aktivitas (v)!'], { bg: '#ecfdf5', border: '#047857', fz: 12.8 })}
          ${qaBox(606, 1392, 540, 190,
            ['SOAL 4 (Ejaan "di"): Mana yg benar: "dirubah" atau', '"diubah"? "dikelas" atau "di kelas"?'],
            '"diubah" &amp; "di kelas"',
            ['Kata dasar "ubah" (bukan rubah=hewan!). Tempat = pisah!'], { bg: '#f0f9ff', border: '#0284c7', fz: 12.8 })}
        `;
        return frame('#9f1239', '#4c0519', 'POSTER MATERI TWK · 06 DARI 06', 'INTEGRITAS KPK &amp; BAHASA (EYD V)', 'Pembeda suap/gratifikasi/pemerasan, 9 nilai KPK, paragraf, ejaan "di-", kata baku &amp; kalimat efektif', 'TWK · 06/06', body);
      }
    }
  ];

  window.GOCPNS_POSTERS_TWK = TWK_POSTERS;
})();
