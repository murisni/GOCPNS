/* ==========================================================================
   MATERI ULTRA-HOTS v66 — PANDUAN 36 SOAL BARU TIU SULIT & TKP WACANA PANJANG
   Menutup 100% pemetaan materi untuk SKD-TIU-X6601..X6618 & SKD-TKP-X6601..X6618:
   1. tiu-ultra-v66 : Analitis Bersyarat Berlapis, Kuantitatif Domain Aljabar &
      De Morgan / Syarat Perlu, serta Figural Jaring Kubus Z-Zigzag & Matriks XOR.
   2. tkp-ultra-v66 : TKP Wacana Panjang BerAKHLAK (Pelayanan Publik Rentan,
      Jejaring Multidisiplin, Harmoni Budaya, UU PDP USB/Phishing, Integritas IKU,
      dan Pencegahan Radikalisme & Pendanaan Ekstremis).
   ========================================================================== */
(function () {
  const M = window.MATERI;
  if (!Array.isArray(M) || window.__materiUltraHotsV66) return;
  window.__materiUltraHotsV66 = 1;

  const netGuideSvg = '<div style="margin:.45rem 0"><svg viewBox="0 0 360 112" width="100%" style="max-width:410px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Aturan sisi berhadapan pada jaring kubus Z-zigzag" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="14" y="14" width="26" height="26" fill="#fffbeb" stroke="#1e293b" stroke-width="1.4"/><text x="27" y="30" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">A</text>'
    + '<rect x="40" y="14" width="26" height="26" fill="#fff1f2" stroke="#1e293b" stroke-width="1.4"/><text x="53" y="30" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">B</text>'
    + '<rect x="40" y="40" width="26" height="26" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/><text x="53" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#1e40af">D</text>'
    + '<rect x="66" y="40" width="26" height="26" fill="#ecfdf5" stroke="#1e293b" stroke-width="1.4"/><text x="79" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">E</text>'
    + '<rect x="92" y="40" width="26" height="26" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/><text x="105" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">F</text>'
    + '<rect x="92" y="66" width="26" height="26" fill="#f5f3ff" stroke="#1e293b" stroke-width="1.4"/><text x="105" y="82" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">G</text>'
    + '<text x="142" y="30" font-family="Arial" font-size="9.5" font-weight="800" fill="#0f172a">3 Pasang Sisi Berhadapan (Tak Bisa Muncul Bareng):</text>'
    + '<text x="142" y="49" font-family="Arial" font-size="8.8" fill="#92400e">1. Lompat 1 baris: D (FRONT) ↔ F (BACK)</text>'
    + '<text x="142" y="66" font-family="Arial" font-size="8.8" fill="#065f46">2. Bentuk L/Z miring: A (LEFT) ↔ E (RIGHT)</text>'
    + '<text x="142" y="83" font-family="Arial" font-size="8.8" fill="#5b21b6">3. Sisi sejajar ujung: B (TOP) ↔ G (BOTTOM)</text>'
    + '</svg></div>';

  /* ==================== 1. TIU ULTRA-HOTS v66 ==================== */
  M.push({
    id: 'tiu-ultra-v66',
    group: 'TIU',
    title: 'TIU Ultra-HOTS Lanjutan: Analitis Berlapis, Uji Domain & Jaring Kubus SVG',
    summary: 'Strategi tuntas menaklukkan soal TIU tersulit BKN terbaru: penjadwalan bersyarat beruntun, uji dua titik domain P vs Q, silogisme "kecuali" & negasi De Morgan, serta jaring kubus Z-zigzag, matriks XOR, dan refleksi poligon.',
    buckets: ['SKD_TIU'],
    subs: ['Logika Analitis Berlapis', 'Kuantitatif Domain & De Morgan', 'Figural Kubus, XOR & Refleksi'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Analitis Bersyarat Berlapis: Jadwal Audit, Meja Bundar 8 Kursi, Gedung 3 Lantai & Seleksi Tim',
        fam: ['tiu66-analitis'],
        html: '<p>Soal analitis tingkat atas mengunci pembaca lewat <b>efek domino berantai</b>. Selalu kerjakan mengikuti urutan berikut:</p>'
          + '<table class="table table-sm"><thead><tr><th>Model Kasus Analitis</th><th>Langkah Kunci (Target &lt; 60 Detik)</th></tr></thead><tbody>'
          + '<tr><td><b>1. Jadwal Berjarak Tepat &amp; Blok</b><br>(Contoh: <code>D = B + 2</code> &amp; blok <code>A→F</code>)</td><td>Isi dulu slot pasti (mis. <code>E=Senin, C=Rabu</code>). Dari slot tersisa, hanya ada sedikit tempat bagi jarak <code>+2</code>; coret kandidat yang menyisakan kursi terpisah bagi blok wajib berurutan!</td></tr>'
          + '<tr><td><b>2. Meja Bundar 8 Kursi (1–8)</b></td><td>Kursi berhadapan selalu berselisih <b>4</b> (<code>1↔5, 2↔6, 3↔7, 4↔8</code>). Bila pasangan berhadapan dilarang menempel kursi <code>1</code> (terlarang <code>2 &amp; 8</code>), otomatis pasangan itu terkunci di <code>{3,7}</code> atau <code>{4,6?}</code> — hanya <code>{3,7}</code> yang berselisih 4!</td></tr>'
          + '<tr><td><b>3. Efek Domino Kontraposisi Tim</b><br>(Contoh: <code>K→M</code>, <code>K→~P</code>, <code>O→P</code>)</td><td>Tuliskan panah kausalitas satu baris: <code>K ⇒ M ⇒ ~N</code> dan <code>K ⇒ ~P ⇒ (~O &amp; wajib L)</code>. Hanya dengan 1 data masuk (<code>K dipilih</code>), 6 dari 7 anggota langsung terkunci!</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Perbandingan Kuantitatif Domain Aljabar (P vs Q), Akar Ganda & Logika 3-Premis / De Morgan',
        fam: ['tiu66-kuantitatif-logika'],
        html: '<p>Tiga jebakan klasik TIU BKN bernilai tinggi pada perbandingan kuantitatif dan penarikan simpulan:</p>'
          + '<ul>'
          + '<li><b>Uji Selisih Aljabar <code>P − Q</code> (Bukan Sekadar Tebak Angka):</b> Saat membandingkan <code>P = (x − y)²</code> vs <code>Q = x² − y²</code> untuk <code>x &lt; 0, y &gt; 0</code>, hitung selisih aljabar: <code>P − Q = 2y(y − x)</code>. Karena <code>y &gt; 0</code> dan <code>(y − x) &gt; 0</code>, nilai selisih mutlak <code>&gt; 0</code> sehingga <b>P &gt; Q</b> selalu benar!</li>'
          + '<li><b>Waspadai Batas <code>k = 1</code> pada Domain <code>0 &lt; k &lt; 2</code>:</b> Bilangan pecahan murni (<code>k = 0,5</code>) mengecil bila dipangkatkan (<code>k² &gt; k³</code>), sedangkan bilangan <code>&gt; 1</code> (<code>k = 1,5</code>) membesar (<code>k³ &gt; k²</code>). Jika domain melintasi angka <code>1</code>, arah perbandingan berbalik → <b>Hubungan tidak dapat ditentukan</b>!</li>'
          + '<li><b>Akar Ganda Pengurangan <code>√(P − 2√Q)</code>:</b> Selalu letakkan bilangan <b>lebih besar di depan</b> agar hasil tidak negatif! Contoh: <code>√(21 − 4√5) = √(21 − 2√20) = √20 − √1 = 2√5 − 1</code> (bukan <code>1 − 2√5</code>).</li>'
          + '<li><b>Hukum Negasi Implikasi + De Morgan:</b> Ingkaran dari <code>(A ∧ B) → (C ∨ D)</code> bukanlah kalimat berawal "Jika...", melainkan keadaan di mana syarat terpenuhi namun akibat gagal total: <b><code>A ∧ B ∧ ~C ∧ ~D</code></b> (syarat terpenuhi, TETAPI <code>~C DAN ~D</code>).</li>'
          + '</ul>'
      },
      {
        title: 'Figural Spasial: Jaring Kubus Z-Zigzag, Matriks XOR & Analogi Refleksi Poligon',
        fam: ['tiu66-figural'],
        html: '<p>Visualisasi kubus dan matriks kombinasi 3 fitur sekaligus kini menjadi soal saringan teratas TIU:</p>'
          + netGuideSvg
          + '<ul>'
          + '<li><b>Eliminasi Cepat Jaring Kubus:</b> Sebelum memeriksa arah panah, coret dulu opsi yang menampilkan <b>pasangan sisi berhadapan secara berdampingan</b> (mustahil terlihat bersamaan pada kubus 3D). Setelah tersisa 1–2 opsi, baru verifikasi tepi mana yang bersinggungan dengan ujung panah!</li>'
          + '<li><b>Matriks 3×3 Logika XOR:</b> Elemen (garis horizontal, vertikal, diagonal, atau titik pusat) yang hadir di <b>kedua sel (Kolom 1 &amp; Kolom 2) saling menghapus</b>; elemen yang hadir di <b>satu sel saja</b> bertahan di Kolom 3.</li>'
          + '<li><b>Serial Rotasi Ganda &amp; Analogi Refleksi:</b> Jangan lacak bentuk utuh sekaligus — pisahkan setiap fitur (misal: jarum panjang <code>+45° CW</code> vs jarum pendek <code>-90° CCW</code>, warna pusat berganti tiap 2 langkah, dan jumlah balok bawah). Pada analogi refleksi horizontal (kiri↔kanan), posisi atas-bawah ikon tetap, sedangkan posisi kanan-kiri bertukar!</li>'
          + '</ul>'
      }
    ],
    tips: [
      '<b>Analitis Domino:</b> Gunakan inisial 1 huruf &amp; kontraposisi (<code>K → M</code> dan <code>K → ~P ⇒ ~O</code>); untuk meja bundar 8 kursi selalu ingat pasangan berhadapan berselisih <b>4</b> (<code>1↔5, 2↔6, 3↔7, 4↔8</code>).',
      '<b>Kuantitatif Domain &amp; Akar Ganda:</b> Hitung selalu selisih aljabar <code>P − Q</code>, cek titik batas <code>k = 1</code> pada domain positif (<code>k² vs k³</code>), dan taruh akar lebih besar di depan saat menghitung <code>√(P − 2√Q)</code>.',
      '<b>De Morgan &amp; Figural Cepat:</b> Ingkaran <code>(A ∧ B) → (C ∨ D)</code> adalah <b><code>A ∧ B ∧ ~C ∧ ~D</code></b>; pada jaring kubus Z-zigzag coret opsi yang menyatukan sisi berhadapan, dan pada matriks XOR elemen kembar saling menghapus.'
    ]
  });

  /* ==================== 2. TKP ULTRA-HOTS v66 ==================== */
  M.push({
    id: 'tkp-ultra-v66',
    group: 'TKP',
    title: 'TKP Wacana Panjang: Dilema Birokrasi Berlapis & Kunci Skor 5 BerAKHLAK',
    summary: 'Bedah pola soal skenario panjang TKP BKN terbaru di seluruh 6 aspek (Pelayanan Publik inklusif, Jejaring Lintas Instansi, Harmoni Budaya, TIK/UU PDP/Phishing, Profesionalisme IKU, dan Pencegahan Radikalisme).',
    buckets: ['SKD_TKP'],
    subs: ['Pelayanan Rentan & No Wrong Door', 'Jejaring Konsolidasi & Multidisiplin', 'Harmoni Adat & Budaya', 'UU PDP & Tanggap Phishing', 'Integritas IKU & Anti-Radikalisme'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Pelayanan Publik Prima: Dampingi Lansia/Disabilitas Tanpa Melanggar SOP & Prinsip No Wrong Door',
        fam: ['tkp66-pelayanan'],
        html: '<p>Pada soal TKP skenario panjang terbaru, Anda diuji saat SOP kaku berbenturan dengan kemanusiaan warga rentan:</p>'
          + '<ul>'
          + '<li><b>Lansia Gagap Gawai Saat Portal Serba Daring:</b> Menyuruh pulang tanpa bantuan mendapat skor rendah (1–2). Sikap Skor 5: <b>dampingi pembuatan akun resmi secara sah di komputer loket bantu dengan persetujuan warga + berikan panduan cetak</b>.</li>'
          + '<li><b>Benturan Inspeksi Mendadak vs Pemohon Disabilitas dari Pulau Seberang:</b> Utamakan menyelesaikan validasi pemohon berkebutuhan khusus tersebut secara cekatan agar tak tertinggal transportasi pulang, sembari <b>menginformasikan transparan kepada koordinator inspeksi</b>.</li>'
          + '<li><b>Kesalahan Dinas Lain ("No Wrong Door Policy"):</b> Meskipun keterlambatan berasal dari input dinas teknis pengampu sebelumnya, jangan pernah memamerkan tangkapan layar untuk menyalahkan instansi lain di depan warga. <b>Minta maaf atas nama layanan terpadu pemerintah dan segera eksekusi penerbitan hak warga</b>.</li>'
          + '</ul>'
      },
      {
        title: 'Jejaring Kerja & Harmoni Sosial Budaya: Konsolidasi Krisis, Tim Multidisiplin & Tradisi Adat',
        fam: ['tkp66-jejaring', 'tkp66-sosbud'],
        html: '<p>Kolaborasi eksternal dan sensitivitas sosial budaya menjadi kunci pembeda antara Skor 5 dan Skor 4:</p>'
          + '<table class="table table-sm"><thead><tr><th>Situasi Dilematis</th><th>Skor Tinggi (Skor 5)</th><th>Pengecoh Skor Menengah (3–4)</th></tr></thead><tbody>'
          + '<tr><td><b>Selisih Rekonsiliasi Hibah Rp1,4 M &amp; Konflik Spesifikasi Teknik–Hukum</b></td><td>Hentikan saling menyalahkan, pecah tugas verifikasi bersama lintas perwakilan di satu meja, dan susun matriks bukti objektif lapangan vs klausul kontrak.</td><td>Menyerahkan ke pimpinan agar memarahi mitra, atau nekat mengerjakan seluruh bab sendirian semalam suntuk.</td></tr>'
          + '<tr><td><b>Antarmuka Dua Vendor Macet Jelang Paparan</b></td><td>Kumpulkan kedua tim pengembang + analis internal melakukan <i>live debugging</i> bersama melacak paket data tahap demi tahap.</td><td>Mengancam putus kontrak langsung tanpa mencari akar masalah bersama.</td></tr>'
          + '<tr><td><b>Tradisi Adat Bagi Rata Bansos vs Daftar Miskin Ekstrem</b></td><td>Silaturahmi hormati pemuka adat, jelaskan mandat pemulihan gizi kelompok rentan secara empatik, lalu fasilitasi skema swadaya terpisah bagi warga mampu tanpa melanggar aturan pusat.</td><td>Menyerahkan perubahan daftar begitu saja ke kepala desa, atau langsung memanggil aparat keamanan ke balai adat.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'TIK Keamanan Siber (USB/Phishing), Profesionalisme IKU & Anti-Radikalisme Institusional',
        fam: ['tkp66-tik', 'tkp66-profesional', 'tkp66-radikal'],
        html: '<p>Tiga rambu merah wajib hafal pada skenario TKP TIK, Integritas Kinerja, dan Bela Negara ASN:</p>'
          + '<ul>'
          + '<li><b>Salinan Basis Data via USB Pribadi &amp; Surel <i>Phishing</i> Mengatasnamakan Pimpinan:</b> Tolak santun transfer database mentah NIK lewat media pribadi dan arahkan ke mekanisme permintaan data agregat resmi. Untuk <i>phishing</i>, <b>cegah rekan mengeklik tautan</b>, verifikasi domain pengirim, dan kirim tangkapan layar ke tim TI/CSIRT (jangan pernah mengeklik tautan atau membalas surel penipu!).</li>'
          + '<li><b>Tekanan Memoles Definisi Pembagi IKU (74% → 84%) &amp; Pembagian Tugas Tim Tak Adil:</b> Laporkan <b>angka objektif 74%</b> disertai analisis kendala &amp; rencana aksi (bukan merekayasa populasi hitung!). Terhadap rekan yang menyalin tempel KKA, <b>ajak dialog pribadi bermartabat dengan standar mutu + kontrol silang</b> terlebih dahulu sebelum eskalasi resmi.</li>'
          + '<li><b>Anti-Radikalisme &amp; Pencatutan Donasi Ekstremis:</b> Jangan apatis keluar grup diam-diam atau memviralkan ke medsos (<i>doxing</i>). <b>Luruskan fakta &amp; sumpah setia ASN secara santun, hentikan penggalangan dana ilegal beratasnamakan kantor dengan rujukan kanal sah, amankan bukti, lalu laporkan berjenjang ke pimpinan/APIP!</b></li>'
          + '</ul>'
      }
    ],
    tips: [
      'Di TKP Pelayanan, jaga selalu prinsip <b>No Wrong Door</b>: selesaikan urusan warga, jangan salahkan instansi lain.',
      'Di TKP TIK, data mentah NIK/kesehatan haram lewat USB/AI publik; saat <i>phishing</i> langsung lapor CSIRT tanpa klik.',
      'Di TKP Radikalisme/Profesionalisme: gabungkan <b>ketegasan fakta/aturan + komunikasi beradab + pelaporan berjenjang ke APIP</b>.'
    ]
  });
})();
