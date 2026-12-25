/* ==========================================================================
   MATERI LENGKAP SKB KEMENKUM (KANWIL) — PENGADMINISTRASI PERKANTORAN (v81)
   Mengacu PermenPANRB No. 45 Tahun 2022 & KepmenPANRB No. 11 Tahun 2024
   (Nomenklatur Jabatan Pelaksana SLTA Sederajat), Perpres No. 155 Tahun 2024
   (Kementerian Hukum / Kemenkum RI), Tata Naskah Dinas (PermenPANRB 80/2012
   & PerANRI 5/2021), Kearsipan & SRIKANDI (UU 43/2009, PP 28/2012, Perpres
   95/2018), BMN (PP 27/2014 jo. PP 28/2020), Layanan Publik & KIP/PDP,
   Komputer Perkantoran (Excel/Mail Merge), serta Disiplin PNS & Integritas.
   ========================================================================== */
(function () {
  const M = window.MATERI;
  if (!Array.isArray(M) || window.__materiPerkantoranV81) return;
  window.__materiPerkantoranV81 = 1;

  const kanwilFlowSvg = '<div style="margin:.5rem 0"><svg viewBox="0 0 680 124" width="100%" style="max-width:680px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Alur Tata Persuratan dan Pemberkasan Arsip SRIKANDI Kanwil Kemenkum" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="10" y="20" width="112" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>'
    + '<text x="66" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#0c4a6e">1. Terima &amp; Agendakan</text>'
    + '<text x="66" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Regis SRIKANDI &amp; Cek Kode</text>'
    + '<path d="M124 49 H142" stroke="#0284c7" stroke-width="2"/><polygon points="142,49 135,45 135,53" fill="#0284c7"/>'
    + '<rect x="144" y="20" width="116" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
    + '<text x="202" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#92400e">2. Lembar Disposisi</text>'
    + '<text x="202" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Kakanwil → Kadiv → Kabag</text>'
    + '<path d="M262 49 H280" stroke="#d97706" stroke-width="2"/><polygon points="280,49 273,45 273,53" fill="#d97706"/>'
    + '<rect x="282" y="20" width="118" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>'
    + '<text x="341" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#14532d">3. Konsep &amp; TTE BSrE</text>'
    + '<text x="341" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Cek Format a.n. / u.b. / Plt.</text>'
    + '<path d="M402 49 H420" stroke="#16a34a" stroke-width="2"/><polygon points="420,49 413,45 413,53" fill="#16a34a"/>'
    + '<rect x="422" y="20" width="116" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>'
    + '<text x="480" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#4c1d95">4. Berkas Aktif + JRA</text>'
    + '<text x="480" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Klasifikasi Pokok Masalah</text>'
    + '<path d="M540 49 H558" stroke="#7c3aed" stroke-width="2"/><polygon points="558,49 551,45 551,53" fill="#7c3aed"/>'
    + '<rect x="560" y="20" width="110" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>'
    + '<text x="615" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#991b1b">5. Penyusutan JRA</text>'
    + '<text x="615" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Inaktif · Musnah · ANRI</text>'
    + '<text x="340" y="102" text-anchor="middle" font-family="Arial" font-size="9.5" font-weight="700" fill="#0f172a">Landasan: Perpres 155/2024 (Kemenkum) · PerANRI 5/2021 · UU 43/2009 &amp; PP 28/2012 · TTE PP 71/2019</text>'
    + '</svg></div>';

  /* ==================== MODUL 1: KELEMBAGAAN KEMENKUM, TATA NASKAH & SRIKANDI ==================== */
  M.push({
    id: 'prk81-kelembagaan-tata-naskah',
    group: 'SKB',
    skbCategory: 'PERKANTORAN',
    buckets: ['SKB_PERKANTORAN'],
    subs: ['Kelembagaan Kemenkum & Tata Naskah Dinas'],
    famOnly: true,
    allowLong: true,
    title: 'Kemenkum Kanwil, Pengadministrasi Perkantoran & Tata Naskah Dinas (SRIKANDI)',
    summary: 'Mandat Kementerian Hukum pasca-pemisahan (Perpres 155/2024 & Perpres 139/2024), struktur Kanwil Kemenkum, tugas Pengadministrasi Perkantoran (KepmenPANRB 11/2024), Tata Naskah Dinas (PermenPANRB 80/2012 & PerANRI 5/2021), TTE BSrE, dan SRIKANDI.',
    sections: [
      {
        title: 'Mandat Kemenkum (Perpres 155/2024), Kanwil & Jabatan Pengadministrasi Perkantoran',
        fam: 'prk81-kemenkum-kanwil',
        html: '<p>Pemahaman kelembagaan <b>Kementerian Hukum (Kemenkum)</b> mutlak dikuasai pelamar unit Kantor Wilayah karena soal SKB CAT BKN sering membungkus kasus administrasi surat dan berkas ke dalam konteks layanan hukum Kanwil:</p>'
          + kanwilFlowSvg
          + '<table class="table table-sm"><thead><tr><th>Aspek Kelembagaan &amp; Jabatan</th><th>Ketentuan Kritis yang Sering Diuji HOTS</th></tr></thead><tbody>'
          + '<tr><td><b>Transformasi Kemenkum</b><br>(Perpres 139/2024 &amp; Perpres 155/2024)</td><td>Kemenkumham dipecah di bawah koordinasi Kemenko Hukum, HAM, Imigrasi, dan Pemasyarakatan menjadi tiga kementerian teknis mandiri: <b>Kementerian Hukum (Kemenkum)</b>, Kementerian HAM, serta Kementerian Imigrasi dan Pemasyarakatan. Fokus utama Kemenkum adalah <b>peraturan perundang-undangan, pembinaan hukum nasional/JDIHN, Administrasi Hukum Umum (AHU — badan hukum/notaris/fidusia/kewarganegaraan), dan Kekayaan Intelektual (KI — merek/paten/hak cipta)</b>.</td></tr>'
          + '<tr><td><b>Kantor Wilayah Kemenkum (Kanwil)</b></td><td>Instansi vertikal Kemenkum di tingkat provinsi yang dipimpin <b>Kepala Kantor Wilayah (Kakanwil)</b>, membawahi antara lain <b>Divisi Peraturan Perundang-undangan &amp; Pembinaan Hukum</b> (harmonisasi Perda/Ranperda bersama Pemda &amp; JDIHN), <b>Divisi Pelayanan Hukum</b> (layanan AHU &amp; Kekayaan Intelektual), serta <b>Bagian Tata Usaha dan Umum</b> (pusat kerja Pengadministrasi Perkantoran).</td></tr>'
          + '<tr><td><b>Pengadministrasi Perkantoran</b><br>(PermenPANRB 45/2022 &amp; KepmenPANRB 11/2024)</td><td>Termasuk dalam <b>Jabatan Pelaksana</b> pemerintah dengan kualifikasi umum <b>SLTA Sederajat</b>. Tugas inti: menerima, memeriksa kelengkapan, mencatat/mengagenda, mengklasifikasi, mengetik/memproses surat dinas, memelihara arsip aktif unit kerja, mengurus logistik/BMN ruangan, jadwal pimpinan, dan mendukung kelancaran pelayanan tata usaha harian (bukan memutus subtansi hukum/penyidikan maupun merancang norma RUU sendiri).</td></tr>'
          + '</tbody></table>'
          + '<div class="ingat">⚠️ <b>Jebakan Klasik BKN:</b> Jangan keliru menyebut Kanwil Kemenkum masih membawahi Lapas/Rutan (Pemasyarakatan) atau paspor/keimigrasian—pasca Perpres 139/2024 dan Perpres 155/2024 kedua fungsi itu berada pada kementerian tersendiri.</div>'
      },
      {
        title: 'Tata Naskah Dinas Pemerintahan: Jenis Naskah, Penulisan Alamat, a.n., u.b., Plt. & Plh.',
        fam: 'prk81-tata-naskah',
        html: '<p>Berdasarkan <b>PermenPANRB No. 80 Tahun 2012</b> dan <b>PerANRI No. 5 Tahun 2021</b> tentang Pedoman Umum Tata Naskah Dinas, soal SKB level sulit menguji ketelitian format surat resmi dan kewenangan tanda tangan pejabat pelaksana tugas:</p>'
          + '<table class="table table-sm"><thead><tr><th>Kelompok / Aturan</th><th>Detail Presisi &amp; Perbedaan Kunci</th><th>Jebakan yang Wajib Dihindari</th></tr></thead><tbody>'
          + '<tr><td><b>4 Rumpun Naskah Dinas</b></td><td>(1) <b>Arahan:</b> Peraturan, Pedoman, Juklak/Juknis, Instruksi, SOP, Surat Edaran; (2) <b>Korespondensi Internal:</b> Nota Dinas, Memorandum, Disposisi; (3) <b>Korespondensi Eksternal:</b> Surat Dinas; (4) <b>Khusus &amp; Laporan:</b> Surat Kuasa, Berita Acara, Surat Tugas, Surat Keterangan, Pengumuman, Piagam, Notula, Telaahan Staf.</td><td>Mengirim <b>Nota Dinas</b> ke instansi eksternal (seharusnya memakai <b>Surat Dinas</b>), atau menganggap Disposisi sebagai naskah keluar resmi.</td></tr>'
          + '<tr><td><b>Penulisan Tujuan &amp; Kode</b></td><td>Tulis <b>Yth. Kepala Biro Umum</b> langsung (tanpa kata <i>"Kepada"</i> di depan <i>"Yth."</i>!). Derajat keamanan: <b>Sangat Rahasia (SR), Rahasia (R), Terbatas (T), Biasa (B)</b>. Derajat kecepatan: <b>Amat Segera/Kilat, Segera, Biasa</b>. Penomoran mencantumkan kode derajat/klasifikasi, nomor urut, kode unit/Kanwil, bulan (bila berlaku), dan tahun.</td><td>Menulis <i>"Kepada Yth. Bapak/Ibu..."</i> (salah menurut EYD V &amp; PerANRI 5/2021), serta menaruh stempel menindih penuh wajah tanda tangan elektronik.</td></tr>'
          + '<tr><td><b>Pelimpahan Wewenang: a.n. vs u.b.</b></td><td><b>a.n. (atas nama)</b> dipakai bila pejabat berwenang melimpahkan wewenang menandatangani surat kepada pejabat <b>satu tingkat di bawahnya</b> (tanggung jawab tetap pada pejabat pemberi mandat). <b>u.b. (untuk beliau)</b> dipakai bila pejabat yang diberi kuasa lewat <b>a.n.</b> kembali memberi kuasa kepada pejabat setingkat di bawahnya lagi (dua tingkat di bawah pimpinan tertinggi).</td><td>Memasang <b>u.b.</b> secara berdiri sendiri tanpa didahului <b>a.n.</b> di baris atasnya (format wajib: <i>a.n. Menteri... / Sekretaris Jenderal / u.b. Kepala Biro...</i>).</td></tr>'
          + '<tr><td><b>Plt. vs Plh.</b><br>(SE BKN 1/SE/I/2021 &amp; UU 30/2014)</td><td><b>Plt. (Pelaksana Tugas)</b> mengisi jabatan kosong karena pejabat definitif berhenti/pensiun/berhalangan tetap; <b>Plh. (Pelaksana Harian)</b> mengisi jabatan sementara karena pejabat definitif cuti/dinas luar/berhalangan sementara. Keduanya <b>dilarang</b> mengambil keputusan/tindakan strategis yang mengubah status hukum kepegawaian (pengangkatan, pemindahan, pemberhentian PNS).</td><td>Menganggap Plt./Plh. boleh menandatangani SK pemberhentian/mutasi pegawai atau menyamakan Plt. (jabatan lowong) dengan Plh. (berhalangan sementara).</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'SRIKANDI (SPBE), Tanda Tangan Elektronik BSrE & Pengendalian Surat Masuk/Keluar',
        fam: 'prk81-srikandi-tte',
        html: '<p>Pengadministrasi Perkantoran merupakan operator ujung tombak aplikasi <b>SRIKANDI</b> (<i>Sistem Informasi Kearsipan Dinamis Terintegrasi</i>) sebagai aplikasi umum bidang kearsipan SPBE (<b>Perpres No. 95 Tahun 2018</b> &amp; <b>KepmenPANRB No. 679 Tahun 2020</b>):</p>'
          + '<ul>'
          + '<li><b>Alur Tata Naskah di SRIKANDI:</b> Perekam/Konseptor (Pengadministrasi) menyusun draf + metadata lengkap (jenis naskah, kode klasifikasi arsip, tingkat perkembangan, hak akses) → Verifikator (Ketua Tim/Kabag/Kadiv) memeriksa substansi &amp; redaksi → Penandatangan (Kakanwil) membubuhkan <b>Tanda Tangan Elektronik Tersertifikasi (TTE)</b> terbitan <b>BSrE–BSSN</b> → Penomoran otomatis oleh sistem → Pengiriman &amp; Disposisi berjenjang.</li>'
          + '<li><b>Keabsahan Hukum TTE (UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 ITE &amp; PP No. 71 Tahun 2019 PSTE):</b> Naskah dinas elektronik yang dibubuhi <b>TTE tersertifikasi (BSrE)</b> memiliki kekuatan hukum dan akibat hukum yang sah setara tanda tangan basah, menjamin <b>integritas</b> (dokumen tak diubah setelah ditandatangani), <b>autentikasi</b> (identitas penandatangan pasti), dan <b>nir-sangkal (non-repudiation)</b>. Pencetakan ke kertas tanpa verifikasi QR/dokumen PDF asli membuat validasi sertifikat digital hilang.</li>'
          + '<li><b>Penanganan Surat Masuk Rahasia (SR/R) &amp; Lampiran Rusak:</b> Surat bertanda <i>Rahasia (R)</i> atau <i>Sangat Rahasia (SR)</i> dicatat amplop luarnya saja pada buku agenda/kendali tanpa boleh dibuka oleh pengadministrasi umum, lalu diteruskan dalam keadaan tersegel kepada pejabat tujuan/petugas berwenang. Bila lampiran surat dinas yang diterima rusak atau kurang halamannya, pengadministrasi wajib membuat catatan keterangan penerimaan dan segera mengonfirmasi instansi pengirim secara resmi—bukan mengarsipkannya diam-diam.</li>'
          + '</ul>'
      }
    ],
    tips: [
      '<b>Kemenkum (Perpres 155/2024 &amp; Perpres 139/2024):</b> Fokus layanan hukum (PUU, pembinaan hukum/JDIHN, AHU, Kekayaan Intelektual); bukan imigrasi atau lapas. Tugas Pengadministrasi Perkantoran (KepmenPANRB 11/2024 &amp; PermenPANRB 45/2022) fokus pencatatan, tata usaha, persuratan &amp; sarpras.',
      '<b>Tata Naskah (PermenPANRB 80/2012 &amp; PerANRI 5/2021):</b> Tulis langsung <i>Yth.</i> tanpa <i>Kepada</i>; Nota Dinas = internal; Surat Dinas = eksternal; <b>u.b.</b> harus didahului <b>a.n.</b>; <b>Plt./Plh.</b> (SE BKN 1/SE/I/2021 &amp; UU 30/2014) dilarang mengubah status hukum kepegawaian.',
      '<b>SRIKANDI &amp; TTE:</b> Berbasis SPBE (<b>Perpres 95/2018</b> &amp; <b>KepmenPANRB 679/2020</b>); TTE tersertifikasi BSrE sah menurut <b>UU 11/2008 jo. UU 1/2024</b> serta <b>PP 71/2019</b> karena menjamin autentikasi, integritas, dan nir-sangkal.'
    ],
    tipsQuiz: [
      {
        id: 'LQ-PRK81-M1-1', level: 'HOTS',
        q: 'Dalam Kanwil Kementerian Hukum pasca-Perpres No. 155 Tahun 2024, seorang Pengadministrasi Perkantoran di Bagian Tata Usaha dan Umum menerima disposisi pimpinan untuk mengirimkan surat undangan rapat harmonisasi Ranperda ke Pemerintah Provinsi sekaligus memperbaiki kesalahan penulisan tujuan "Kepada Yth. Sekretaris Daerah" pada draf staf. Jenis naskah dinas serta penulisan tujuan yang sah menurut PermenPANRB No. 80 Tahun 2012 dan PerANRI No. 5 Tahun 2021 adalah...',
        options: [
          'A. Memakai Nota Dinas dengan alamat "Kepada Yth. Sekretaris Daerah Provinsi"',
          'B. Memakai Surat Dinas eksternal dengan alamat langsung "Yth. Sekretaris Daerah Provinsi"',
          'C. Memakai Memorandum dengan tanda tangan u.b. tanpa didahului a.n.',
          'D. Memakai Surat Perintah Kepala Kanwil dengan stempel basah di atas QR TTE',
          'E. Memakai Nota Dinas internal dengan derajat Sangat Rahasia (SR) agar cepat dibaca'
        ],
        ans: 1,
        trick: 'Korespondensi ke instansi luar = Surat Dinas (bukan Nota Dinas/Memorandum); penulisan tujuan resmi = Yth. langsung tanpa kata Kepada.',
        explanation: 'Nota Dinas dan Memorandum hanya untuk komunikasi internal instansi; ke Pemda wajib memakai Surat Dinas dengan penulisan "Yth. ..." langsung tanpa "Kepada" sesuai PermenPANRB 80/2012 dan PerANRI 5/2021.'
      },
      {
        id: 'LQ-PRK81-M1-2', level: 'HOTS',
        q: 'Kepala Bagian Umum Kanwil Kemenkum sedang cuti tahunan 5 hari kerja sehingga Kepala Subbagian ditunjuk sebagai Pelaksana Harian (Plh.) berdasarkan SE BKN No. 1/SE/I/2021 jo. UU No. 30 Tahun 2014. Di meja surat masuk terdapat pengajuan surat pemberhentian tidak dengan hormat seorang PNS dan usul nota dinas pemeliharaan AC ruangan. Kewenangan penandatanganan yang tepat adalah...',
        options: [
          'A. Plh. berwenang menandatangani SK pemberhentian PNS maupun nota dinas pemeliharaan AC',
          'B. Plh. tidak boleh menandatangani keputusan strategis perubahan status hukum kepegawaian (SK pemberhentian), tetapi berwenang mengurus administrasi rutin pemeliharaan AC sesuai batasan surat perintah',
          'C. Karena sama dengan Plt., Plh. berhak memutasi pegawai lintas kabupaten tanpa persetujuan PPK',
          'D. Baik Plt. maupun Plh. dilarang menyetujui seluruh surat rutin pemeliharaan kantor',
          'E. Plh. harus menandatangani memakai format u.b. Kakanwil tanpa mencantumkan sebutan Plh.'
        ],
        ans: 1,
        trick: 'Plh. = pejabat definitif berhalangan sementara; SE BKN 1/SE/I/2021 & UU 30/2014 melarang Plt./Plh. mengambil keputusan strategis status hukum kepegawaian.',
        explanation: 'Plh. hanya melaksanakan tugas rutin sementara saat pejabat definitif berhalangan sementara dan dilarang mengambil tindakan/keputusan strategis yang mengubah status hukum kepegawaian.'
      },
      {
        id: 'LQ-PRK81-M1-3', level: 'HOTS',
        q: 'Saat mengoperasikan aplikasi SRIKANDI sesuai Perpres No. 95 Tahun 2018 dan KepmenPANRB No. 679 Tahun 2020, seorang pengadministrasi menerima komplain mitra karena surat balasan PDF bertanda tangan elektronik (TTE) BSrE dinilai "tidak punya cap basah". Penjelasan yuridis yang akurat berdasarkan PP No. 71 Tahun 2019 dan UU ITE (UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024) adalah...',
        options: [
          'A. Surat harus selalu dipindai ulang setelah dicap basah agar PDF TTE menjadi sah',
          'B. Dokumen PDF asli dengan TTE tersertifikasi BSrE sudah sah secara hukum karena menjamin autentikasi, integritas, dan nir-sangkal; verifikasi keaslian dilakukan pada file PDF/kode QR resmi',
          'C. TTE hanya berlaku untuk Nota Dinas internal dan batal demi hukum jika dikirim keluar instansi',
          'D. Stempel basah dapat diganti dengan menempelkan gambar tanda tangan PNG biasa tanpa sertifikat',
          'E. TTE tidak memerlukan verifikator maupun klasifikasi kode arsip saat dibuat di SRIKANDI'
        ],
        ans: 1,
        trick: 'TTE BSrE pada PDF asli sah setara tanda tangan basah (UU ITE & PP 71/2019); menempel PNG tanda tangan bukan TTE tersertifikasi.',
        explanation: 'Sesuai PP 71/2019 dan UU ITE (UU 11/2008 jo. UU 1/2024), TTE tersertifikasi pada dokumen elektronik asli menjamin autentikasi penandatangan, keutuhan isi (integritas), dan nir-sangkal tanpa perlu tanda tangan basah ulang.'
      }
    ]
  });

  /* ==================== MODUL 2: KEARSIPAN (UU 43/2009) & PENGELOLAAN BMN ==================== */
  M.push({
    id: 'prk81-kearsipan-bmn',
    group: 'SKB',
    skbCategory: 'PERKANTORAN',
    buckets: ['SKB_PERKANTORAN'],
    subs: ['Kearsipan Dinamis-Statis & Pengelolaan BMN'],
    famOnly: true,
    allowLong: true,
    title: 'Kearsipan Dinamis–Statis (UU 43/2009), Penyusutan JRA & Pengelolaan BMN',
    summary: 'Klasifikasi arsip aktif/inaktif/vital/statis, 5 sistem pemberkasan, JRA, prosedur pemusnahan & penyerahan ke ANRI (UU 43/2009 & PP 28/2012), serta pengelolaan BMN DBR/DBL/KIB, SAKTI, BAST & penghapusan (PP 27/2014 jo. PP 28/2020 & PMK 181/2016).',
    sections: [
      {
        title: 'Klasifikasi Arsip (Aktif, Inaktif, Vital, Statis) & 5 Sistem Pemberkasan',
        fam: 'prk81-arsip-klasifikasi',
        html: '<p>Berdasarkan <b>UU No. 43 Tahun 2009</b> tentang Kearsipan dan <b>PP No. 28 Tahun 2012</b>, arsip terbagi atas siklus penggunaan di unit pengolah hingga pusat arsip:</p>'
          + '<table class="table table-sm"><thead><tr><th>Jenis Arsip</th><th>Pengertian &amp; Lokasi Pengelolaan</th><th>Contoh di Kanwil Kemenkum</th></tr></thead><tbody>'
          + '<tr><td><b>Arsip Dinamis Aktif</b></td><td>Frekuensi penggunaannya <b>tinggi dan terus-menerus</b> dalam pelaksanaan kegiatan sehari-hari. Disimpan di <b>Unit Pengolah (Central File / Tata Usaha Divisi)</b>.</td><td>Berkas permohonan layanan AHU/KI berjalan, agenda surat masuk–keluar tahun berjalan, kontrak pengadaan aktif.</td></tr>'
          + '<tr><td><b>Arsip Dinamis Inaktif</b></td><td>Frekuensi penggunaannya <b>sudah menurun</b>, namun belum habis masa retensinya. Dipindahkan dari Unit Pengolah ke <b>Unit Kearsipan (Records Center Kanwil)</b>.</td><td>Laporan pertanggungjawaban perjadin/kegiatan 2 tahun lalu, arsip kepegawaian mantan pegawai belum musnah.</td></tr>'
          + '<tr><td><b>Arsip Vital</b></td><td>Arsip yang keberadaannya menjadi <b>persyaratan dasar bagi kelangsungan operasional</b> pencipta arsip, <b>tidak dapat diperbarui</b>, dan tidak tergantikan bila rusak/hilang. Wajib diberi pelindungan khusus (salinan cadangan <i>off-site</i>/lemari tahan api).</td><td>Sertifikat tanah gedung Kanwil, dokumen akta pendirian/hak paten krusial, pangkalan data kepegawaian/SK asli aset, kontrak multi-tahun utama.</td></tr>'
          + '<tr><td><b>Arsip Statis &amp; Terjaga</b></td><td>Arsip bernilai guna kesejarahan yang telah habis retensinya dan ditetapkan berketerangan <b>Permanen</b> → diserahkan ke lembaga kearsipan (<b>ANRI</b>). Arsip Terjaga menyangkut keberadaan/kelangsungan hidup bangsa dan negara.</td><td>Rekaman kebijakan strategis hukum &amp; HAM/perjanjian lintas batas daerah bersejarah.</td></tr>'
          + '</tbody></table>'
          + '<p><b>Lima Sistem Penyimpanan/Pemberkasan (Filing System):</b> (1) <b>Abjad</b> (berdasarkan nama orang/lembaga), (2) <b>Subjek/Pokok Masalah</b> (pola klasifikasi paling umum di instansi pemerintah mengikuti kode klasifikasi), (3) <b>Kronologis/Tanggal</b> (urutan waktu jatuh tempo/agenda), (4) <b>Geografis/Wilayah</b> (berdasarkan kabupaten/kota/kecamatan), dan (5) <b>Nomor</b> (berdasarkan kode urut desimal/register). Kesalahan menyamakan sistem arsip aktif di unit pengolah dengan <i>Records Center</i> atau mencampur berkas dalam satu map tanpa indeks membuat temu balik lambat (> 1 menit).</p>'
      },
      {
        title: 'Jadwal Retensi Arsip (JRA), Prosedur Penyusutan & Ketentuan Pidana Kearsipan',
        fam: 'prk81-jra-penyusutan',
        html: '<p>Pengadministrasi yang asal menghancurkan berkas menumpuk di gudang tanpa <b>JRA</b> melanggar <b>UU No. 43 Tahun 2009</b> dan berpotensi kena sanksi pidana!</p>'
          + '<ul>'
          + '<li><b>Jadwal Retensi Arsip (JRA):</b> Daftar berisi sekurang-kurangnya jangka waktu penyimpanan/retensi <b>aktif + inaktif</b> serta rekomendasi nasib akhir arsip: <b>Musnah</b>, <b>Dinilai Kembali</b>, atau <b>Permanen</b>.</li>'
          + '<li><b>3 Wujud Penyusutan Arsip (PP No. 28 Tahun 2012):</b> (1) <b>Pemindahan arsip inaktif</b> dari Unit Pengolah ke Unit Kearsipan disertai Daftar Arsip Inaktif; (2) <b>Pemusnahan arsip</b> yang habis retensinya dan berstatus musnah; (3) <b>Penyerahan arsip statis</b> kepada ANRI.</li>'
          + '<li><b>Syarat Ketat Pemusnahan Arsip (Tidak Boleh Sepihak!):</b> (a) Tidak memiliki nilai guna &amp; telah habis masa retensinya menurut JRA + berketerangan musnah; (b) Tidak berkaitan dengan penyelesaian suatu perkara hukum/audit berjalan; (c) Dinilai oleh <b>Panitia Penilai Arsip</b>; (d) Memperoleh <b>persetujuan tertulis Kepala ANRI</b> (untuk arsip retensi ≥ 10 tahun atau ketentuan khusus) / Pimpinan Pencipta Arsip (retensi &lt; 10 tahun sesuai PP 28/2012); serta (e) Ditetapkan dengan SK dan dituangkan ke <b>Berita Acara Pemusnahan + Daftar Arsip yang Dimusnahkan</b>, disaksikan minimal unit hukum dan pengawasan internal/APIP.</li>'
          + '<li><b>Perlindungan Arsip Vital &amp; Sanksi Pidana (UU No. 43 Tahun 2009):</b> Sesuai <b>Pasal 56 UU 43/2009</b>, lembaga negara wajib melindungi arsip vital dengan metode duplikasi, pengamanan fisik/gedung, dan rekonstruksi bila terdampak bencana (tidak membuang arsip basah banjir tanpa identifikasi!). Berdasarkan <b>Pasal 81 UU 43/2009</b>, setiap orang yang dengan sengaja menyediakan/memusnahkan arsip di luar prosedur yang benar (memperjualbelikan/menghancurkan arsip terjaga/statis secara ilegal) dipidana penjara maksimal 5 tahun / 10 tahun (<b>Pasal 83 UU 43/2009</b> untuk arsip terjaga) dan denda ratusan juta rupiah.</li>'
          + '</ul>'
      },
      {
        title: 'Pengelolaan Barang Milik Negara (BMN): DBR, DBL, KIB, BAST & Penghapusan Aset',
        fam: 'prk81-bmn-inventaris',
        html: '<p>Pengadministrasi Perkantoran di Bagian Umum juga mengawal tata usaha aset ruangan (<b>PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020</b> serta <b>PMK No. 181/PMK.06/2016</b> tentang Penatausahaan BMN):</p>'
          + '<table class="table table-sm"><thead><tr><th>Dokumen / Konsep BMN</th><th>Fungsi Spesifik &amp; Kaidah Audit BPK/APIP</th></tr></thead><tbody>'
          + '<tr><td><b>KIB (Kartu Identitas Barang)</b></td><td>Dokumen pencatatan barang BMN bernilai strategis dan permanen seperti <b>Tanah, Gedung &amp; Bangunan, Jalan/Irigasi, dan Kendaraan Bermotor Dinas</b>.</td></tr>'
          + '<tr><td><b>DBR (Daftar Barang Ruangan)</b></td><td>Daftar barang inventaris yang <b>ditempatkan dan digunakan di ruangan kerja tertentu</b> (meja, kursi, lemari arsip, AC, printer, PC kerja) dan ditempel di ruangan tersebut sebagai tanggung jawab pemakai ruangan. Jika PC dipindah ke ruangan lain tanpa pembaruan DBR/SAKTI, menjadi temuan audit!</td></tr>'
          + '<tr><td><b>DBL (Daftar Barang Lainnya)</b></td><td>Pencatatan untuk BMN yang tidak dapat dikelompokkan dalam KIB maupun DBR (misalnya barang di luar ruangan tertutup tertentu atau persediaan non-konstruksi khusus).</td></tr>'
          + '<tr><td><b>BAST (Berita Acara Serah Terima)</b></td><td>Bukti sah serah terima fisik barang dari penyedia. <b>Dilarang keras melakukan <i>backdate</i> BAST</b> (membuat seolah barang diterima lunas sebelum 31 Desember padahal fisik baru datang Januari) demi mengejar pencairan anggaran—itu termasuk perbuatan curang/manipulasi pertanggungjawaban!</td></tr>'
          + '<tr><td><b>Penghapusan &amp; Pemindahtanganan</b></td><td>Barang rusak berat (komputer mati total, mebel hancur) <b>tidak boleh langsung dibuang/dijual rongsokan sendiri</b>! Harus diusulkan <b>Inventarisasi &amp; Penelitian Panitia</b> → permohonan persetujuan Pengelola Barang (KPKNL/Kemenkeu) atau Pengguna Barang → ditetapkan <b>SK Pemindahtanganan/Penghapusan</b> (lelang KPKNL, hibah, atau pemusnahan dengan Berita Acara) baru boleh dikeluarkan dari aplikasi <b>SAKTI/SIMAK-BMN</b>.</td></tr>'
          + '</tbody></table>'
      }
    ],
    tips: [
      '<b>Kearsipan (UU 43/2009 &amp; PP 28/2012):</b> Aktif di Unit Pengolah, Inaktif di Unit Kearsipan (<i>Records Center</i>), Statis diserahkan ke ANRI. Jaga arsip vital sesuai <b>Pasal 56 UU 43/2009</b>; pemusnahan wajib ber-JRA, bebas sengketa, persetujuan ANRI/Pimpinan (pelanggaran kena sanksi pidana <b>Pasal 81 &amp; Pasal 83 UU 43/2009</b>).',
      '<b>BMN (PP 27/2014 jo. PP 28/2020 &amp; PMK 181/2016):</b> KIB (tanah/gedung/kendaraan), DBR (peralatan dalam ruangan kerja), DBL (barang lainnya). Barang rusak berat wajib lewat SK Penghapusan/lelang KPKNL—dilarang membuang sendiri atau melakukan <i>backdate</i> BAST!'
    ],
    tipsQuiz: [
      {
        id: 'LQ-PRK81-M2-1', level: 'HOTS',
        q: 'Gudang tata usaha Kanwil Kemenkum sesak oleh 40 kardus dokumen pengadaan barang tahun anggaran sebelumnya yang sedang diperiksa dalam sengketa perkara pengadilan tata usaha negara sekaligus ada berkas lain yang telah habis retensinya 5 tahun menurut JRA namun belum ada persetujuan Panitia Penilai. Berdasarkan UU No. 43 Tahun 2009 (termasuk Pasal 81) dan PP No. 28 Tahun 2012, langkah yang sah adalah...',
        options: [
          'A. Segera membakar seluruh 40 kardus hari itu juga agar gudang kembali rapi tanpa menunggu JRA',
          'B. Menunda pemusnahan arsip yang terkait perkara hukum berjalan, memisahkan arsip inaktif ke Records Center dengan daftar pertelaan, lalu mengajukan penilaian Panitia & persetujuan tertulis pemusnahan sesuai JRA',
          'C. Membuang arsip bersengketa dan menyimpan brosur undangan umum menjadi arsip statis ANRI',
          'D. Menjual seluruh kertas bekas ke pengepul tanpa berita acara agar menambah kas tata usaha',
          'E. Memindahkan seluruh arsip vital ke luar ruang tanpa salinan dan menghapus indeks klasifikasinya'
        ],
        ans: 1,
        trick: 'Syarat mutlak pemusnahan arsip: habis retensi JRA, TIDAK sedang terkait perkara/audit, dinilai Panitia Penilai, ada persetujuan tertulis & Berita Acara.',
        explanation: 'UU 43/2009 dan PP 28/2012 melarang pemusnahan sepihak (terancam pidana Pasal 81 UU 43/2009) dan melarang pemusnahan berkas yang masih terkait sengketa hukum/audit. Pemindahan/penyusutan harus tertib JRA dan persetujuan pejabat berwenang.'
      },
      {
        id: 'LQ-PRK81-M2-2', level: 'HOTS',
        q: 'Saat menginventarisasi BMN ruangan di Divisi Pelayanan Hukum mengacu PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 dan PMK No. 181/PMK.06/2016, pengadministrasi menemukan 2 unit scanner dipindah antar-ruangan tanpa dicatat dan 5 printer rusak berat menumpuk di pojok ruangan. Tindakan tata usaha BMN yang tepat adalah...',
        options: [
          'A. Menjual 5 printer rusak berat ke pasar rongsokan lalu membelikan tinta tanpa laporan SAKTI',
          'B. Memperbarui Daftar Barang Ruangan (DBR) sesuai posisi riil kedua scanner dan mengusulkan penelitian/penghapusan 5 printer rusak berat lewat prosedur pengelola BMN/KPKNL serta Berita Acara resmi',
          'C. Memasukkan printer dan kursi kerja ke Kartu Identitas Barang (KIB) khusus kendaraan dinas',
          'D. Menandatangani BAST mundur tanggal (backdate) seolah-olah printer baru sudah diterima sebelum tutup buku',
          'E. Menghapus data printer langsung dari aplikasi SAKTI sebelum SK Penghapusan diterbitkan pimpinan'
        ],
        ans: 1,
        trick: 'Perubahan lokasi peralatan ruangan wajib update DBR; barang rusak berat harus diusulkan penetapan status & SK Penghapusan (tidak boleh dibuang/dijual sendiri).',
        explanation: 'Peralatan di dalam ruangan tercatat pada DBR (bukan KIB yang untuk tanah/gedung/kendaraan). Penghapusan BMN rusak berat wajib diproses melalui usulan, persetujuan pengelola barang/KPKNL, dan SK Penghapusan resmi sebelum dihapus dari buku SAKTI.'
      },
      {
        id: 'LQ-PRK81-M2-3', level: 'HOTS',
        q: 'Banjir merendam lantai dasar gedung Kanwil tempat penyimpanan sertifikat tanah kantor, perjanjian kerja sama jangka panjang asli, serta arsip surat undangan rapat 2 tahun lalu. Mengacu Pasal 56 UU No. 43 Tahun 2009 tentang perlindungan arsip vital, prioritas tindakan pengadministrasi adalah...',
        options: [
          'A. Menyelamatkan brosur undangan rapat terlebih dahulu dan membuang sertifikat yang basah',
          'B. Memprioritaskan evakuasi, pengeringan/rekonstruksi teknis arsip vital (sertifikat tanah, akta, kontrak jangka panjang) dan segera mengamankan duplikasi/back-up off-site sebelum menata ulang arsip umum',
          'C. Membakar seluruh dokumen lembap agar tidak berjamur di lemari',
          'D. Mengubah status seluruh surat undangan biasa menjadi arsip terjaga negara',
          'E. Mengeringkan sertifikat di bawah terik matahari langsung dengan menjemur lembaran lepas tanpa pencatatan daftar penyelamatan'
        ],
        ans: 1,
        trick: 'Arsip vital = syarat kelangsungan operasional & tak tergantikan (sertifikat aset, kontrak asli) -> prioritas #1 evakuasi + metode perlindungan/rekonstruksi Pasal 56 UU 43/2009.',
        explanation: 'Pasal 56 UU 43/2009 mewajibkan program perlindungan arsip vital (sertifikat aset, dokumen hukum tak tergantikan) mencakup metode identifikasi, duplikasi back-up, dan rekonstruksi aman pascabencana.'
      }
    ]
  });

  /* ==================== MODUL 3: RAPAT, LAYANAN PUBLIK KANWIL & KOMPUTER PERKANTORAN ==================== */
  M.push({
    id: 'prk81-rapat-layanan-tik',
    group: 'SKB',
    skbCategory: 'PERKANTORAN',
    buckets: ['SKB_PERKANTORAN'],
    subs: ['Tata Rapat, Layanan Publik & Komputer Perkantoran'],
    famOnly: true,
    allowLong: true,
    title: 'Kesekretariatan Rapat, Protokol, Layanan Publik (KIP/PDP) & Excel Perkantoran',
    summary: 'Manajemen rapat & notula efektif, keprotokolan (UU 9/2010), pertanggungjawaban SPPD, 14 komponen Standar Pelayanan (UU 25/2009), PPID KIP (UU 14/2008), rahasia data UU PDP (UU 27/2022), serta rumus Excel/Mail Merge dan keamanan siber dasar.',
    sections: [
      {
        title: 'Tata Rapat, Notula Berorientasi Tindak Lanjut, Keprotokolan & SPPD Resmi',
        fam: 'prk81-rapat-protokol',
        html: '<p>Dalam skenario SKB perkantoran, peserta diuji ketepatan koordinasi rapat lintas instansi, keprotokolan acara resmi Kanwil, hingga verifikasi berkas perjalanan dinas:</p>'
          + '<ul>'
          + '<li><b>Siklus Rapat Dinas Profesional:</b> (1) <b>Pra-rapat:</b> Undangan mencantumkan waktu, lokasi/tautan daring, <b>agenda spesifik</b>, daftar undangan sesuai tata tempat, serta pengiriman <b>bahan rapat</b> H-2; siapkan daftar hadir, tata letak ruangan, dan proyektor/rekaman. (2) <b>Pelaksanaan &amp; Notula:</b> Notula bukan menyalin semua obrolan kata per kata seperti transkrip mentah, melainkan merangkum <b>pokok bahasan, keputusan final rapat, PIC/penanggung jawab aksi, serta batas waktu tindak lanjut</b> (ditandatangani notulis &amp; disahkan pimpinan rapat).</li>'
          + '<li><b>Keprotokolan Resmi (UU No. 9 Tahun 2010):</b> Mengatur tiga tata pokok: <b>Tata Tempat (<i>Preseance</i>)</b>, <b>Tata Upacara</b>, dan <b>Tata Penghormatan</b>. Prinsip dasar Tata Tempat di tempat duduk utama: orang yang paling dihormati (posisi 1) berada di tengah atau di sebelah kanan pejabat posisi kedua (<i>aturan sebelah kanan lebih terhormat</i>). Tuan rumah mendampingi tamu kehormatan utama sesuai protokol daerah/pusat.</li>'
          + '<li><b>Verifikasi SPPD &amp; Perjalanan Dinas:</b> Pengadministrasi wajib memverifikasi kelengkapan dokumen pertanggungjawaban (Surat Tugas, SPPD berstempel/tanda tangan pejabat tujuan, bukti penginapan/tiket <i>at cost</i> sesuai aturan PMK Perjalanan Dinas). Dilarang keras memanipulasi bukti kuitansi hotel (<i>mark-up</i>), mengklaim biaya perjalanan fiktif/ganda untuk dua instansi sekaligus, atau membayar komponen riil tanpa bukti otentik.</li>'
          + '</ul>'
      },
      {
        title: 'Pelayanan Publik Prima Kanwil, Zona Integritas, KIP (UU 14/2008) & PDP (UU 27/2022)',
        fam: 'prk81-layanan-kip-pdp',
        html: '<p>Kantor Wilayah Kemenkum rutin melayani masyarakat secara langsung (konsultasi AHU, pendaftaran Kekayaan Intelektual/Merek, bantuan hukum, JDIHN) dengan standar ketat:</p>'
          + '<table class="table table-sm"><thead><tr><th>Regulasi Layanan &amp; Data</th><th>Kaidah HOTS Wajib Dikuasai di Loket / Tata Usaha</th></tr></thead><tbody>'
          + '<tr><td><b>Standar Pelayanan Publik</b><br>(UU No. 25 Tahun 2009 &amp; PermenPANRB 15/2014)</td><td>Meliputi <b>14 komponen</b>: <b>6 <i>Service Delivery</i></b> (persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, penanganan pengaduan) dan <b>8 <i>Manufacturing</i></b> (dasar hukum, sarana-prasarana, kompetensi pelaksana, pengawasan internal, jumlah pelaksana, jaminan pelayanan, jaminan keamanan-keselamatan, evaluasi kinerja). Wajib transparan di loket (Maklumat Pelayanan) dan dievaluasi lewat <b>SKM</b> (PermenPANRB 14/2017).</td></tr>'
          + '<tr><td><b>Zona Integritas (WBK / WBBM)</b></td><td>Kemenkum Kanwil mendorong bebas pungli/percaloan: pelamar/pemohon dibantu secara adil sesuai antrean resmi, dilarang mendahulukan kenalan lewat "jalur belakang", wajib menyediakan jalur prioritas disabilitas, lansia, dan ibu hamil secara inklusif.</td></tr>'
          + '<tr><td><b>Keterbukaan Informasi &amp; PPID</b><br>(UU No. 14 Tahun 2008 KIP)</td><td>Informasi terbagi: <b>Berkala</b> (profil/laporan kinerja/anggaran), <b>Serta-Merta</b> (ancaman hajat hidup), <b>Setiap Saat</b> (daftar informasi/SOP), dan <b>Informasi yang Dikecualikan</b> (rahasia negara, hak pribadi, HAKI belum terdaftar, hasil uji konsekuensi). Permintaan data publik diproses lewat <b>PPID</b>.</td></tr>'
          + '<tr><td><b>Pelindungan Data Pribadi</b><br>(UU No. 27 Tahun 2022 PDP)</td><td>Menurut <b>Pasal 4 UU 27/2022</b>, NIK/telepon/alamat adalah data pribadi umum, sedangkan data kesehatan/biometrik/keuangan pribadi/catatan kejahatan termasuk <b>data pribadi spesifik</b> yang wajib dilindungi ketat. Pengadministrasi <b>dilarang keras</b> memotret/membagikan KTP, akta, atau berkas pemohon lewat grup WhatsApp pribadi; jika terjadi insiden kebocoran, pengendali data wajib lapor maksimal <b>3×24 jam</b> sesuai <b>Pasal 46 UU 27/2022</b>.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Literasi Komputer Perkantoran HOTS: Rumus Excel, Mail Merge & Keamanan Siber',
        fam: 'prk81-komputer-excel',
        html: '<p>Banyak soal SKB Pengadministrasi Perkantoran menanyakan skenario praktik mengolah ratusan baris data surat/pegawai menggunakan pengolah angka dan kata:</p>'
          + '<table class="table table-sm"><thead><tr><th>Alat / Rumus Perkantoran</th><th>Fungsi &amp; Contoh Kasus HOTS</th></tr></thead><tbody>'
          + '<tr><td><b>XLOOKUP / VLOOKUP / INDEX-MATCH</b></td><td>Mencocokkan kode unit kerja atau NIP dari tabel induk ke tabel rekap disposisi. Ingat kelemahan <b>VLOOKUP</b>: kolom kunci pencarian <b>harus di paling kiri</b> dan pakai argumen ke-4 <b><code>FALSE</code> (atau <code>0</code>)</b> untuk kecocokan persis (exact match); bila terbalik arah ke kiri gunakan <code>INDEX-MATCH</code> atau <code>XLOOKUP</code>. Bungkus dengan <code>IFERROR(...; "Belum Ada")</code> agar sel tidak menampilkan <code>#N/A</code>.</td></tr>'
          + '<tr><td><b>SUMIFS &amp; COUNTIFS</b></td><td>Menghitung jumlah surat masuk bertatus "Belum Ditindaklanjuti" pada bulan tertentu untuk Divisi Pelayanan Hukum (multi-kriteria: <code>COUNTIFS(rentang_divisi; "YanKum"; rentang_status; "Pending")</code>).</td></tr>'
          + '<tr><td><b>Data Validation &amp; Format NIK/Kode</b></td><td>Untuk mencegah Excel memotong angka nol di depan atau mengubah 16-digit NIK menjadi notasi ilmiah <code>6,201E+15</code>, format kolom sebagai <b>Text (<code>@</code>)</b> atau awali tanda petik tunggal <code>\'</code>, lalu aktifkan <i>Data Validation (Text Length = 16)</i>.</td></tr>'
          + '<tr><td><b>Mail Merge &amp; PDF Arsip</b></td><td>Menggabungkan draf templat surat undangan Word dengan ratusan baris daftar alamat di Excel dalam satu proses akurat tanpa salah ketik nama/jabatan berulang.</td></tr>'
          + '<tr><td><b>Keamanan Siber Dasar Kantor</b></td><td>Waspadai lampiran surel berformat ganda mencurigakan (<code>nota_dinas.pdf.exe</code> / <i>macro</i> tak dikenal = <i>phishing/ransomware</i>), terapkan autentikasi ganda (MFA) akun SRIKANDI, serta ikuti kaidah <b>Backup 3-2-1</b> (3 salinan, 2 media berbeda, 1 di lokasi terpisah/cloud instansi aman).</td></tr>'
          + '</tbody></table>'
      }
    ],
    tips: [
      '<b>Rapat, Protokol &amp; SPPD:</b> Notula fokus keputusan + PIC + tenggat; Tata Tempat (<b>UU 9/2010</b>) menganut posisi sebelah kanan lebih terhormat; SPPD dilarang keras <i>mark-up</i>/fiktif.',
      '<b>Layanan &amp; Data:</b> 14 komponen Standar Pelayanan (6 <i>Service Delivery</i> + 8 <i>Manufacturing</i>) pada <b>UU 25/2009</b> &amp; <b>PermenPANRB 15/2014</b>, SKM (<b>PermenPANRB 14/2017</b>), permohonan data melalui PPID (<b>UU 14/2008</b>), dan rahasia data pemohon (<b>Pasal 4</b> &amp; <b>Pasal 46 UU 27/2022</b> PDP maks 3×24 jam).',
      '<b>Excel &amp; TIK:</b> Gunakan <code>VLOOKUP(..., FALSE)</code> / <code>INDEX-MATCH</code> + <code>IFERROR</code>, <code>COUNTIFS</code> untuk syarat ganda, format <b>Text</b> untuk 16 digit NIK/NIP agar nol depan &amp; ekor tak berubah, serta Backup 3-2-1.'
    ],
    tipsQuiz: [
      {
        id: 'LQ-PRK81-M3-1', level: 'HOTS',
        q: 'Saat menyiapkan rapat koordinasi lintas instansi di Kanwil Kemenkum serta menata tempat duduk pejabat mengacu UU No. 9 Tahun 2010 dan standar kesekretariatan, langkah yang paling tepat adalah...',
        options: [
          'A. Mengirim bahan rapat sebulan setelah acara dan menyalin seluruh percakapan mentah sebagai notula resmi tanpa menyebut penanggung jawab aksi',
          'B. Mengirim undangan & agenda jelas H-2, menata posisi kehormatan sebelah kanan sesuai preseance UU 9/2010, dan menyusun notula memuat keputusan final, PIC, serta tenggat tindak lanjut',
          'C. Mendahulukan rekan satu alumni di deretan tamu kehormatan utama dengan memindahkan pejabat undangan ke baris belakang',
          'D. Mencetak kuitansi hotel melebihi tarif riil guna menutup biaya konsumsi rapat internal divisi',
          'E. Menjadikan daftar hadir rapat sebagai satu-satunya pengganti Surat Perintah Perjalanan Dinas'
        ],
        ans: 1,
        trick: 'Preseance UU 9/2010: posisi kanan/tengah terhormat; Notula efektif = pokok bahasan + keputusan + PIC + tenggat.',
        explanation: 'Manajemen rapat yang baik mengedarkan undangan/bahan tepat waktu dan menghasilkan notula aksi (keputusan, PIC, tenggat), sedangkan tata tempat mengikuti ketentuan preseance UU No. 9 Tahun 2010.'
      },
      {
        id: 'LQ-PRK81-M3-2', level: 'HOTS',
        q: 'Seorang pemohon meminta petugas loket administrasi Kanwil mengirim fotokopi KTP, surat kuasa, dan rekap data pribadi pemohon layanan AHU lain lewat WhatsApp pribadi, padahal permintaan dokumen publik tersebut bukan haknya. Merujuk UU No. 25 Tahun 2009, UU No. 14 Tahun 2008 (KIP), serta Pasal 4 dan Pasal 46 UU No. 27 Tahun 2022 (PDP), sikap yang benar adalah...',
        options: [
          'A. Mengirim langsung via WhatsApp agar indeks pelayanan publik cepat selesai tanpa birokrasi',
          'B. Menolak pengiriman data pribadi warga via jalur pribadi, mengarahkan permintaan informasi publik resmi melalui PPID Kanwil (uji pengecualian), dan menjaga kerahasiaan data (wajib notifikasi ≤ 3×24 jam bila terjadi kebocoran)',
          'C. Memberikan berkas KTP asal pemohon berjanji tidak menyebarluaskannya',
          'D. Menolak seluruh layanan loket dan menutup daftar informasi berkala PPID secara permanen',
          'E. Mengunggah daftar seluruh berkas NIK pemohon ke media sosial instansi sebagai bentuk transparansi'
        ],
        ans: 1,
        trick: 'Data pribadi warga masuk informasi dikecualikan (UU 14/2008) & wajib dilindungi UU 27/2022; akses informasi publik harus lewat PPID.',
        explanation: 'Data identitas dan dokumen hukum pemohon dilindungi oleh UU PDP (Pasal 4 & Pasal 46 UU 27/2022 tentang kewajiban notifikasi gagal perlindungan 3×24 jam) serta dikecualikan dalam UU KIP (UU 14/2008) sehingga permintaan resmi harus melalui mekanisme PPID.'
      },
      {
        id: 'LQ-PRK81-M3-3', level: 'HOTS',
        q: 'Pengadministrasi Perkantoran mengimpor 800 baris NIK 16-digit pemohon ke Excel dan mendapati 4 digit akhir NIK berubah menjadi "0000" dalam format ilmiah "6,201E+15", sekaligus ingin mencari otomatis "Nama Unit" yang posisinya berada di SEBELAH KIRI kolom "Kode Berkas" pada sheet referensi. Solusi Excel yang akurat adalah...',
        options: [
          'A. Memakai format General untuk NIK dan mengetik VLOOKUP dengan indeks kolom -1',
          'B. Memformat kolom NIK sebagai Text (@) sebelum input/impor agar 16 digit tidak rusak, lalu memakai kombinasi INDEX-MATCH atau XLOOKUP (karena VLOOKUP tidak bisa membaca ke kiri)',
          'C. Menghapus 4 digit terakhir NIK supaya muat di kolom standar dan memakai SUMIFS untuk teks',
          'D. Memakai fungsi VLOOKUP argumen TRUE agar mengira-ngira kecocokan nama unit terdekat',
          'E. Mengetik ulang seluruh 800 nama unit satu per satu pada Word tanpa fitur Mail Merge maupun rumus'
        ],
        ans: 1,
        trick: 'Excel >15 digit dibulatkan jadi 0000 kecuali diformat TEXT; VLOOKUP tak bisa cari ke kiri -> pakai INDEX-MATCH / XLOOKUP.',
        explanation: 'Excel hanya menyimpan presisi numerik 15 digit sehingga NIK 16 digit wajib berformat Text (@) sejak awal. Untuk mencari kolom di sebelah kiri kolom kunci, gunakan INDEX-MATCH atau XLOOKUP (VLOOKUP tidak mendukung pencarian ke kiri).'
      }
    ]
  });

  /* ==================== MODUL 4: DISIPLIN PNS, INTEGRITAS & WAWANCARA/IN-BASKET KEMENKUM ==================== */
  M.push({
    id: 'prk81-asn-disiplin-studi-kasus',
    group: 'SKB',
    skbCategory: 'PERKANTORAN',
    buckets: ['SKB_PERKANTORAN'],
    subs: ['Disiplin PNS, Integritas & Praktik In-Basket'],
    famOnly: true,
    allowLong: true,
    title: 'Disiplin PNS (PP 94/2021), Cuti, Anti-Gratifikasi & Praktik In-Basket Kemenkum',
    summary: 'UU ASN 20/2023, kewajiban & hukuman disiplin masuk kerja PNS (PP 94/2021), jenis cuti PNS (PP 17/2020 jo. PP 11/2017), komitmen tidak pindah 5 tahun sejak diangkat sebagai CPNS (PermenPANRB 18/2026), Pasal 12B–12C UU Tipikor, serta simulasi In-Basket & Wawancara STAR Kemenkum.',
    sections: [
      {
        title: 'Manajemen ASN (UU 20/2023), Disiplin Masuk Kerja (PP 94/2021), Cuti & Aturan Pindah',
        fam: 'prk81-asn-disiplin',
        html: '<p>Pengadministrasi Perkantoran di bagian Tata Usaha dan Umum juga sering membantu pengadminstrasian absensi, usulan cuti, dan pembinaan kepegawaian pegawai Kanwil berdasarkan <b>UU No. 20 Tahun 2023</b> (UU ASN), <b>PP No. 94 Tahun 2021</b> (Disiplin PNS), <b>PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020</b> (Manajemen PNS), serta <b>PermenPANRB No. 18 Tahun 2026</b>:</p>'
          + '<table class="table table-sm"><thead><tr><th>Aturan Kepegawaian</th><th>Angka &amp; Ketentuan Kritis CAT BKN</th></tr></thead><tbody>'
          + '<tr><td><b>Tingkat Hukuman Disiplin</b><br>(PP No. 94 Tahun 2021)</td><td><b>Ringan:</b> Teguran lisan, teguran tertulis, pernyataan tidak puas secara tertulis. <b>Sedang:</b> Pemotongan tunjangan kinerja (tukin) 25% (6, 9, atau 12 bulan). <b>Berat:</b> Penurunan jabatan setingkat lebih rendah (12 bln), pembebasan jabatan menjadi pelaksana (12 bln), pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS.</td></tr>'
          + '<tr><td><b>Bolos Kerja Tanpa Alasan Sah</b><br>(Akumulatif dalam 1 Tahun!)</td><td><b>3 hari:</b> Teguran lisan · <b>4–6 hari:</b> Teguran tertulis · <b>7–10 hari:</b> Pernyataan tidak puas tertulis · <b>11–13 hari:</b> Potong tukin 25% selama 6 bulan · <b>14–16 hari:</b> 9 bulan · <b>17–20 hari:</b> 12 bulan · <b>21–24 hari:</b> Turun jabatan · <b>25–27 hari:</b> Bebas jabatan · <b>≥ 28 hari (atau 10 hari berturut-turut!):</b> <b>Pemberhentian dengan hormat tidak atas permintaan sendiri</b>!</td></tr>'
          + '<tr><td><b>6 Jenis Cuti PNS</b><br>(PP 11/2017 jo. PP 17/2020)</td><td>(1) <b>Cuti Tahunan</b>: hak <b>12 hari kerja</b> (harus sudah bekerja terus-menerus min. 1 tahun; sisa dapat diakumulasi maks hingga 18–24 hari sesuai ketentuan); (2) <b>Cuti Besar</b> (min. masa kerja 5 th, maks 3 bln); (3) <b>Cuti Sakit</b> (>14 hari butuh tim penguji dokter); (4) <b>Cuti Melahirkan</b> (3 bulan, anak 1–3); (5) <b>Cuti Alasan Penting</b> (keluarga inti sakit keras/meninggal, menikah, maks 1 bln); (6) <b>Cuti di Luar Tanggungan Negara (CLTN)</b> (non-penghasilan, min. masa kerja 5 th).</td></tr>'
          + '<tr><td><b>Komitmen Penempatan CPNS</b><br>(PermenPANRB 18/2026)</td><td>Pelamar yang dinyatakan lulus seleksi CPNS wajib mengabdi pada instansi/unit penempatan dan <b>tidak mengajukan pindah dengan alasan pribadi paling singkat 5 tahun</b> sejak diangkat sebagai CPNS (Pasal 55 ayat 2; pelanggaran dianggap <b>mengundurkan diri</b> sesuai Pasal 55 ayat 4; berlaku pula bagi CPNS yang sudah diangkat sebelumnya sesuai Pasal 66).</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Integritas Layanan Kanwil, Anti-Gratifikasi (Tipikor) & Konflik Kepentingan (UU 30/2014)',
        fam: 'prk81-integritas-situasi',
        html: '<p>Bagian Tata Usaha &amp; Umum serta loket AHU/KI berinteraksi dengan notaris, pemohon merek, hingga vendor pengadaan ATK/percetakan. Pegang prinsip <b>NO KKN</b> sesuai <b>UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001</b> (Tipikor) dan <b>UU No. 30 Tahun 2014</b>:</p>'
          + '<ul>'
          + '<li><b>Penanganan Gratifikasi Rekanan (Pasal 12B &amp; Pasal 12C UU 31/1999 jo. UU 20/2001):</b> Vendor ATK kantor mengantarkan parsel hari raya/amplop ucapan terima kasih ke meja tata usaha karena berkas pencairannya diproses cepat, atau seorang pemohon merek memberi "uang kopi" agar antreannya dimajukan. <b>Kewajiban:</b> Tolak secara tegas namun santun sejak awal. Bila bingkisan terlanjur dititipkan di pos satpam tanpa diketahui sebelumnya, dokumentasikan, jangan dikonsumsi/dipakai pribadi, dan <b>laporkan ke UPG Kanwil / KPK paling lambat 30 hari kerja</b> sesuai <b>Pasal 12C</b> (bukan dibagikan ke sesama staf atau dikembalikan diam-diam tanpa berita acara!).</li>'
          + '<li><b>Benturan Kepentingan (Pasal 42 UU 30/2014):</b> Jika pengadministrasi mengetahui vendor percetakan yang menawar pengadaan map dinas adalah usaha keluarga dekatnya, atau kerabatnya mengajukan layanan dengan permintaan prioritas khusus, wajib <b>mendeklarasikan diri secara tertulis kepada atasan dan mundur dari proses pencatatan/verifikasi pengadaan tersebut</b>.</li>'
          + '<li><b>Netralitas ASN (UU No. 20 Tahun 2023):</b> ASN dilarang memberi dukungan, <i>like/share/komentar</i> kampanye peserta pemilu/pilkada di media sosial maupun memakai fasilitas kantor (printer, kendaraan dinas, kertas kantor) untuk kepentingan politik praktis.</li>'
          + '</ul>'
      },
      {
        title: 'Praktik In-Basket Tata Usaha Kemenkum & Taktik Menjawab Wawancara STAR',
        fam: 'prk81-wawancara-praktik',
        html: '<p>Dalam SKB situasional maupun tes praktik/wawancara, pelamar Pengadministrasi Perkantoran diuji kemampuan menyusun prioritas saat beban kerja menumpuk bersamaan (<i>In-Basket Exercise</i>) &amp; komunikasi kerja BerAKHLAK:</p>'
          + '<div class="studi"><div class="studi-h">📘 SIMULASI IN-BASKET — 3 Tugas Datang Bersamaan Pukul 08.15</div>'
          + '<div class="studi-soal"><b>SITUASI:</b> (1) Surat undangan dari Sekretaris Daerah bertanda <b>Amat Segera (Kilat)</b> untuk rapat harmonisasi Perda pukul 10.00 hari ini; (2) Laporan bulanan pencatatan arsip inaktif rutin jatuh tempo akhir bulan (10 hari lagi); (3) Seorang pemohon lansia di loket tampak bingung mengurus verifikasi berkas administrasi layanan. Urutan dan delegasi tindakan paling tepat?</div>'
          + '<ol class="studi-langkah">' +
          '<li><b>Pertama (Segera — 5 menit):</b> Sapa ramah dan bantu arahkan pemohon lansia ke meja layanan prioritas/petugas piket loket inklusif agar hak layanan warga langsung tertangani tanpa ditelantarkan.</li>' +
          '<li><b>Kedua (Mendesak &amp; Penting):</b> Segera input dan teruskan surat <b>Amat Segera (Kilat)</b> di SRIKANDI beserta lembar disposisi ke Kakanwil/Kadiv PUU agar pimpinan dapat memutuskan kehadiran sebelum pukul 10.00.</li>' +
          '<li><b>Ketiga (Terjadwal):</b> Lanjutkan input arsip bulanan pada slot kerja setelah surat kilat beres tanpa mengorbankan tenggat akhir bulan.</li>' +
          '</ol><div class="studi-jawab">✅ <b>PRINSIP PRIORITAS:</b> Layanan warga rentan + surat Kilat batas jam yang sama → disposisi cepat pimpinan → pekerjaan rutin jatuh tempo jauh.</div></div>'
          + '<ul>'
          + '<li><b>Wawancara Metode STAR (90 Detik):</b> Selalu siapkan contoh nyata pengalaman Anda mengorganisasi dokumen, mengetik teliti laporan bebas salah ketik, menjaga kerahasiaan data, dan kesiapan ditempatkan di Kanwil tanpa minta pindah (komitmen penuh pengabdian!).</li>'
          + '</ul>'
      }
    ],
    tips: [
      '<b>Disiplin &amp; Cuti (PP 94/2021 &amp; PP 17/2020 jo. PP 11/2017):</b> Bolos ≥ 28 hari kumulatif/tahun ATAU 10 hari kerja berturut-turut = diberhentikan tidak atas permintaan sendiri! Cuti tahunan = 12 hari kerja/tahun setelah 1 tahun masa kerja. Batas pindah CPNS paling singkat 5 tahun sejak diangkat sebagai CPNS sesuai <b>PermenPANRB 18/2026</b>.',
      '<b>Integritas &amp; Anti-Gratifikasi:</b> Tolak uang pelicin loket/vendor; bila terlanjur diterima wajib lapor UPG/KPK ≤ 30 hari kerja (<b>Pasal 12B &amp; Pasal 12C UU 31/1999 jo. UU 20/2001</b>); konflik kepentingan mundur/deklarasi (<b>Pasal 42 UU 30/2014</b>); netral pemilu (<b>UU 20/2023</b>).',
      '<b>Praktik In-Basket:</b> Dahulukan surat berkategori <b>Amat Segera/Kilat</b> dengan tenggat jam hari itu + pelayanan kelompok rentan, baru pekerjaan rutin bertenggat panjang.'
    ],
    tipsQuiz: [
      {
        id: 'LQ-PRK81-M4-1', level: 'HOTS',
        q: 'Seorang PNS pelaksana pada Bagian Umum tercatat tidak masuk kerja tanpa alasan sah selama 10 hari kerja berturut-turut dan juga pernah mengajukan usul pindah ke daerah asal padahal baru bekerja 2 tahun sejak diangkat sebagai CPNS. Berdasarkan PP No. 94 Tahun 2021, PP No. 17 Tahun 2020 jo. PP No. 11 Tahun 2017, serta PermenPANRB No. 18 Tahun 2026, konsekuensi hukum kedua tindakan tersebut adalah...',
        options: [
          'A. Bolos 10 hari berturut-turut hanya dikenai teguran lisan, sedangkan pindah setelah 2 tahun otomatis dikabulkan',
          'B. Bolos 10 hari kerja berturut-turut tanpa alasan sah dijatuhi hukuman disiplin berat (diberhentikan dengan hormat tidak atas permintaan sendiri), dan pengajuan pindah pribadi sebelum batas masa pengabdian wajib dianggap mengundurkan diri',
          'C. Kedua pelanggaran cukup ditebus dengan memotong jatah Cuti Tahunan 12 hari menjadi nol',
          'D. Pelaksana hanya mendapat pemotongan tukin 25% selama 6 bulan karena belum 28 hari kumulatif',
          'E. Kepala Subbagian Umum wajib menutup-nutupi daftar hadir agar citra unit tetap WBK'
        ],
        ans: 1,
        trick: 'Ingat jebakan PP 94/2021: 28 hari kumulatif ATAU 10 hari kerja berturut-turut tanpa alasan sah = hukuman berat pemberhentian! Dan CPNS terikat komitmen tidak pindah instansi.',
        explanation: 'PP 94/2021 menetapkan PNS yang tidak masuk kerja 10 hari kerja secara terus-menerus tanpa alasan sah dijatuhi pemberhentian dengan hormat tidak atas permintaan sendiri; sementara pengajuan pindah pribadi sebelum 5 tahun sejak diangkat sebagai CPNS dianggap mengundurkan diri (PermenPANRB 18/2026 Pasal 55 ayat 2 & 4).'
      },
      {
        id: 'LQ-PRK81-M4-2', level: 'HOTS',
        q: 'Menjelang penutupan anggaran Kanwil Kemenkum, vendor percetakan yang ternyata milik saudara kandung seorang staf tata usaha menitipkan paket bingkisan mahal ke meja pengadministrasi, sementara vendor tersebut mengikuti proses pengadaan map arsip unit itu. Mengacu Pasal 12B dan Pasal 12C UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 serta Pasal 42 UU No. 30 Tahun 2014, sikap integritas yang wajib diambil adalah...',
        options: [
          'A. Menyimpan bingkisan sebagai rezeki kantor dan membagi rata bersama staf lain agar adil',
          'B. Mengembalikan diam-diam tanpa laporan apa pun serta tetap meloloskan berkas vendor keluarga karena harganya murah',
          'C. Menolak/melaporkan bingkisan gratifikasi tersebut ke UPG instansi/KPK paling lambat 30 hari kerja sesuai Pasal 12C UU 31/1999 jo. UU 20/2001, serta memastikan staf terkait mendeklarasikan benturan kepentingan dan mundur dari proses pengadaan',
          'D. Menunggu perintah lisan atasan baru memutuskan menerima atau memakai isi paket',
          'E. Menggunakan sebagian isi paket untuk tamu dinas supaya dianggap aset kantor tanpa catatan'
        ],
        ans: 2,
        trick: 'Gratifikasi terlanjur dititip -> lapor UPG/KPK ≤ 30 hari kerja (Pasal 12C); afiliasi keluarga -> deklarasi & mundur (Pasal 42 UU 30/2014).',
        explanation: 'Pasal 12B dan Pasal 12C UU 31/1999 jo. UU 20/2001 mewajibkan pelaporan penerimaan gratifikasi ke KPK/UPG maks 30 hari kerja, sedangkan Pasal 42 UU 30/2014 mewajibkan pejabat/pelaksana yang memiliki benturan kepentingan keluarga untuk mendeklarasikan dan mundur dari proses pengambilan keputusan.'
      },
      {
        id: 'LQ-PRK81-M4-3', level: 'HOTS',
        q: 'Pukul 08.10 WIB di Bagian Umum Kanwil Kemenkum, Anda menerima tiga pekerjaan sekaligus: (1) surat undangan Amat Segera (Kilat) rapat koordinasi pukul 09.30 dari pemerintah daerah yang belum didisposisi pimpinan; (2) penginputan buku agenda arsip inaktif tenggat 12 hari lagi; (3) tamu penyandang disabilitas di resepsionis meminta petunjuk verifikasi loket layanan. Manajemen prioritas In-Basket sesuai UU No. 20 Tahun 2023 dan tata persuratan terbaik adalah...',
        options: [
          'A. Meminta tamu menunggu 2 jam sampai seluruh buku agenda arsip inaktif tuntas diketik',
          'B. Memberi pelayanan cepat & ramah mengarahkan tamu disabilitas ke loket/petugas piket inklusif terlebih dahulu (±3 menit), segera mendaftarkan serta membawa surat Kilat pukul 09.30 untuk disposisi pimpinan via SRIKANDI, baru melanjutkan input arsip tenggat 12 hari',
          'C. Menyimpan surat Kilat ke dalam map inaktif karena bukan bagian dari tugas pengadministrasi',
          'D. Membuka surat bertanda Sangat Rahasia di meja sendiri sambil mengerjakan unggahan media sosial pribadi',
          'E. Menolak surat pemerintah daerah karena tidak dikirim melalui nota dinas internal'
        ],
        ans: 1,
        trick: 'Prioritas In-Basket: Layani cepat kelompok rentan di depan mata -> eksekusi surat Kilat berbatas jam -> tuntaskan pekerjaan bertenggat longgar.',
        explanation: 'Pelayanan publik BerAKHLAK (UU 20/2023) mendahulukan respons cepat bagi tamu/kelompok rentan agar tidak terabaikan, segera memproses surat Kilat dengan tenggat jam hari yang sama agar disposisi pimpinan tidak terlambat, lalu menuntaskan tugas rutin.'
      }
    ]
  });
})();
