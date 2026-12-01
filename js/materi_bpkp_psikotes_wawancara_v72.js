/* ==========================================================================
   MATERI SKB TAMBAHAN BPKP — AUDITOR AHLI PERTAMA (v72)
   1. aud-bpkp-psikotes-v72: Materi & Taktik Psikotes Auditor Ahli Pertama BPKP
      (Kognitif/Analitis, Ketelitian Klerikal KKA/IT & Profil EPPS/PAPI/SJT)
   2. aud-bpkp-wawancara-it-v72: Skema Pertanyaan & Jawaban Wawancara Khusus
      Auditor Ahli Pertama BPKP Kualifikasi IT / Sistem Informasi (Materi Bacaan)
   ========================================================================== */
(function () {
  const M = window.MATERI;
  if (!Array.isArray(M) || window.__materiBpkpPsiWawV72) return;
  window.__materiBpkpPsiWawV72 = 1;

  const wawancaraMapSvg = '<div style="margin:.45rem 0"><svg viewBox="0 0 680 120" width="100%" style="max-width:680px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Peta 3 Pilar Penilaian Wawancara Auditor Ahli Pertama IT BPKP" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="12" y="16" width="204" height="66" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>'
    + '<text x="114" y="38" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="700" fill="#0c4a6e">Pilar 1: Motivasi &amp; Mandat</text>'
    + '<text x="114" y="54" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Perpres 192/2014 · BPKP vs Prakom/BPK</text>'
    + '<text x="114" y="68" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Siap Penempatan Seluruh RI</text>'
    + '<rect x="238" y="16" width="204" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
    + '<text x="340" y="38" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="700" fill="#92400e">Pilar 2: Pengawasan &amp; Audit IT</text>'
    + '<text x="340" y="54" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">COBIT · ITGC vs App Control · TABK SQL</text>'
    + '<text x="340" y="68" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Red Flags PBJ TI &amp; Kinerja 3E SPBE</text>'
    + '<rect x="464" y="16" width="204" height="66" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>'
    + '<text x="566" y="38" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="700" fill="#14532d">Pilar 3: Etika, Psikolog &amp; STAR</text>'
    + '<text x="566" y="54" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Tekanan Pejabat · Kebocoran UU PDP</text>'
    + '<text x="566" y="68" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Kelemahan Diri &amp; Jembatan Non-IT</text>'
    + '<text x="340" y="102" text-anchor="middle" font-family="Arial" font-size="9.5" font-weight="700" fill="#0f172a">Kunci Skor Tinggi: Nilai PIONIR BPKP + Teknik Audit Berbasis Risiko + Keahlian IT yang Membumi</text>'
    + '</svg></div>';

  /* ==================== MODUL 1: MATERI & TAKTIK PSIKOTES AUDITOR BPKP ==================== */
  M.push({
    id: 'aud-bpkp-psikotes-v72',
    group: 'SKB',
    skbCategory: 'AUDITOR',
    psiAuditor: true,
    title: 'Psikotes Auditor Ahli Pertama BPKP: Materi, Profil Ideal & Estimasi Skor PG',
    summary: 'Panduan lengkap menaklukkan Psikotes SKB BPKP (bobot ±24%–40% & memiliki ambang batas lulus): penalaran kognitif-analitis, ketelitian klerikal KKA/data IT, konsistensi EPPS/PAPI Kostick, dan simulasi 30 soal berpenilaian.',
    buckets: ['PSIKOTES_AUDITOR'],
    subs: ['Psikotes Kognitif & Logika Auditor', 'Psikotes Ketelitian Klerikal KKA/IT', 'Psikotes Kepribadian (EPPS/PAPI/SJT)'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: '1. Peta Psikotes BPKP, Ambang Batas Kelulusan & Penalaran Kognitif–Analitis',
        fam: ['aud72-psi-kognitif'],
        html: '<p>Dalam seleksi SKB BPKP (integrasi <b>40% SKD + 60% SKB</b>), komponen SKB terbagi ke dalam <b>SKB CAT BKN (~50%)</b>, <b>Psikotes (~24%–40% porsi internal SKB &amp; memakai passing grade!)</b>, serta <b>Wawancara (~10%–25%)</b>. Artinya, peserta dengan skor CAT tinggi tetap dapat tereliminasi bila nilai psikotes jatuh di bawah ambang batas.</p>'
          + '<table class="table table-sm"><thead><tr><th>Rentang Estimasi Nilai (Skala 0–100)</th><th>Status Proyeksi Psikotes BPKP</th><th>Fokus Persiapan Sebelum Hari-H</th></tr></thead><tbody>'
          + '<tr><td><b>80 – 100</b></td><td>🏆 <b>Sangat Aman &amp; Kompetitif</b></td><td>Unggul di kognitif, klerikal nol salah ketik, dan profil kepribadian stabil-konsisten. Menyumbang tabungan besar ke nilai akhir CPNS.</td></tr>'
          + '<tr><td><b>70 – 79</b></td><td>✅ <b>Aman Proyeksi Passing Grade</b></td><td>Memenuhi standar umum auditor, tetapi perlu mempertajam kecepatan klerikal &amp; logika analitis agar mengungguli pesaing top.</td></tr>'
          + '<tr><td><b>60 – 69</b></td><td>⚠️ <b>Zona Batas Rawan PG (~60-an)</b></td><td>Cukup berisiko bila standar PG tahun berjalan naik atau ada selisih kecil; latih ulang pemetaan jadwal analitis &amp; ketelitian angka.</td></tr>'
          + '<tr><td><b>&lt; 60</b></td><td>🚨 <b>Risiko Gugur Ambang Batas</b></td><td>Harus diperbaiki segera sebelum tes: cek apakah kelemahan utama ada pada logika, klerikal terburu-buru, atau inkonsistensi SJT.</td></tr>'
          + '</tbody></table>'
          + '<p><b>Taktik 4 Jenis Soal Kognitif Paling Sering Keluar di Psikotes Auditor BPKP (Khususnya Pelamar Analitis/IT):</b></p>'
          + '<ul>'
          + '<li><b>Penalaran Analitis Penugasan:</b> Gambar bagan kotak urutan atau tabel matriks syarat (&lt;, &gt;, tidak bersebelahan, anggota A harus bersama B) langsung di kertas buram dalam 15 detik sebelum membaca opsi A–E.</li>'
          + '<li><b>Silogisme Audit &amp; Kuantor:</b> Pisahkan kata mutlak (<i>Semua/Setiap</i>) dari kata partikular (<i>Sebagian/Ada</i>). Ingat hukum ingkaran: "Sebagian auditor menguasai SQL" <b>TIDAK berarti</b> sisanya tidak menguasai, hanya belum tentu semuanya.</li>'
          + '<li><b>Numerik Konteks Anggaran &amp; Deviasi:</b> Biasakan berhitung persentase realisasi, proyeksi salah saji (<code>tainting × interval</code>), selisih kurs/denda 1‰ per hari, serta deret selisih dua tingkat (<i>2-tier difference</i>).</li>'
          + '<li><b>Penalaran Spasial / Matriks Pola 3×3:</b> Cek pergerakan elemen baris demi baris dari kiri ke kanan berurutan berdasar (1) rotasi 45°/90°, (2) penambahan/pengurangan elemen (XOR visual: elemen yang sama di kolom 1 &amp; 2 hilang di kolom 3), dan (3) perubahan isi hitam–putih.</li>'
          + '</ul>'
      },
      {
        title: '2. Tes Ketelitian Klerikal (Clerical Checking SPM/SP2D/Log IT) & Ritme Kraepelin',
        fam: ['aud72-psi-klerikal'],
        html: '<p>Calon <b>Auditor Ahli Pertama BPKP</b> wajib memiliki ketelitian tinggi saat memeriksa angka, nomor dokumen, kode akun BAS, maupun jejak log sistem TI (<i>audit trail</i>). Di sinilah tes klerikal dan Kraepelin menguji fokus Anda di bawah kelelahan.</p>'
          + '<ul>'
          + '<li><b>Teknik "Kanan-ke-Kiri &amp; Blok 3-Digit" pada Clerical Checking:</b> Otak manusia mudah tertipu saat membaca angka dari kiri ke kanan (mengira <code>84.560.200</code> sama dengan <code>84.650.200</code>). Pindai setiap pasangan angka per blok <b>3 digit dari paling kanan/desimal</b> (<code>200 = 200</code>, lalu <code>560 != 650</code>!) agar salah ketik/transposisi langsung tertangkap sekejap.</li>'
          + '<li><b>Verifikasi Tabel Log &amp; Audit Trail IT:</b> Saat mencocokkan log database, faktur e-Katalog, atau nomor kontrak, perhatikan empat jebakan klasik: (1) <b>Transposisi dua digit bersebelahan</b> (<code>018</code> vs <code>081</code>), (2) <b>Huruf/angka mirip</b> (<code>O</code> vs <code>0</code>, <code>I/l</code> vs <code>1</code>, <code>8</code> vs <code>B</code>), (3) <b>Anomali tanggal &amp; timestamp</b> (tanggal BAST mendahului tanggal SPK, atau login admin jam 02:14 WIB di luar jam kerja), dan (4) <b>Pemecahan nilai di bawah batas otorisasi</b> (mis. 3 kuitansi Rp9,8 jt di hari yang sama pada vendor ber-rekening identik).</li>'
          + '<li><b>Strategi Grafik Stabil di Kraepelin / Pauli:</b> Jangan memforsir kecepatan gila di 2 menit pertama lalu jatuh anjlok 50% pada paruh akhir. Penilai psikologi membaca <b>stabilitas emosi, konsistensi akurasi (minim coretan/salah hitung), dan garis tren rata-rata yang datar stabil hingga cenderung naik</b> di kolom-kolom akhir.</li>'
          + '</ul>'
          + '<div class="ingat">⚡ <b>Latihan Live:</b> Setelah mempelajari bab ini, klik tombol <b>Mulai Simulasi Psikotes (30 Soal)</b> atau buka <b>Lab Non-CAT → Kraepelin</b> untuk mengukur kecepatan item/menit dan estimasi skor Anda!</div>'
      },
      {
        title: '3. Profil Kepribadian Auditor (EPPS, PAPI Kostick, Wartegg & SJT Psikologi Kerja)',
        fam: ['aud72-psi-kepribadian'],
        html: '<p>Pada tes kepribadian paksa-pilih (<i>forced-choice</i> seperti <b>EPPS</b> dan <b>PAPI Kostick</b>) serta soal <b>Situational Judgment Test (SJT)</b>, tidak ada "skor salah" tunggal melainkan <b>pemetaan konsistensi sifat kerja (skala 1–5)</b>. Sistem komputer dan psikolog membandingkan apakah jawaban Anda konsisten dengan profil Auditor BPKP:</p>'
          + '<table class="table table-sm"><thead><tr><th>Dimensi Psikologi</th><th>Ciri Auditor BPKP Diharapkan</th><th>Pola Jawaban SJT / Inventori Bernilai Tinggi</th></tr></thead><tbody>'
          + '<tr><td><b>Ketelitian &amp; Keteraturan (<i>Order / Detail</i>)</b></td><td>Sistematis mendokumentasikan bukti KKA, tidak asal percaya laporan lisan.</td><td>Selalu memilih memverifikasi ulang sumber data mentah, menyusun kronologi KKA rapi, dan menelusuri selisih sekecil apa pun.</td></tr>'
          + '<tr><td><b>Integritas &amp; Kontrol Emosi (<i>Self-Control</i>)</b></td><td>Tenang di bawah tekanan politik/auditi, menolak suap tanpa reaktif marah di muka umum.</td><td>Menolak gratifikasi/rekayasa dengan sopan-tegas, mencatat bukti tekanan, lalu berkoordinasi berjenjang ke Ketua Tim/Dalnis/UPG.</td></tr>'
          + '<tr><td><b>Ketekunan &amp; Orientasi Target (<i>Endurance + Achievement</i>)</b></td><td>Tahan lembur penugasan luar kota, menuntaskan pekerjaan hingga valid 100%.</td><td>Mengelola skala prioritas tenggat, menyisir data mentah sampai tuntas, dan mencari solusi sah alih-alih menyerah di tengah jalan.</td></tr>'
          + '<tr><td><b>Kolaborasi Tim Audit (<i>Affiliation + Support</i>)</b></td><td>Auditor bekerja dalam hierarki Tim (AT → KT → Dalnis → Dalmut), bukan bekerja semaunya.</td><td>Terbuka menerima reviu berjenjang, menyelaraskan argumen teknis berbasis KKA dengan Ketua Tim, dan mau belajar aturan baru cepat.</td></tr>'
          + '</tbody></table>'
          + '<div class="callout"><b>🧠 Anti-Jebakan Skala Konsistensi EPPS/PAPI:</b> Dalam tes kepribadian BPKP, pertanyaan mirip diulang dalam kalimat berbeda di nomor acak. Jika Anda berpura-pura "selalu suka memimpin semua orang" sekaligus memilih "selalu pasif mengikuti arus tim", indeks konsistensi jatuh dan profil dianggap tidak autentik. Pegang satu kompas stabil: <b>Teliti · Jujur Berbasis Bukti · Tahan Tekanan · Kolaboratif dalam Tim</b>!</div>'
      }
    ],
    tips: [
      '<b>Target Aman Psikotes BPKP:</b> Kejar estimasi skor <b>≥ 75–80/100</b> agar nyaman melewati passing grade (~60-an) sekaligus mendongkrak bobot 24%–40% SKB.',
      '<b>Clerical Checking:</b> Cocokkan angka KKA/SP2D/log secara blok 3 digit dari kanan ke kiri — transposisi <code>560 vs 650</code> langsung terlihat.',
      '<b>EPPS / PAPI Kostick:</b> Jaga konsistensi pada sifat <i>Detail/Order</i>, <i>Endurance</i>, <i>Objektif Berbasis Bukti</i>, dan <i>Kerja Tim Berjenjang</i> tanpa bertolak belakang.',
      '<b>SJT Psikologi Auditor (Skor 1–5):</b> Nilai 5 selalu memadukan verifikasi data objektif + ketenangan emosi + eskalasi resmi ke Ketua Tim/Pengendali Teknis.'
    ]
  });

  /* ==================== MODUL 2: MATERI KHUSUS WAWANCARA AUDITOR AHLI PERTAMA (IT) BPKP ==================== */
  M.push({
    id: 'aud-bpkp-wawancara-it-v72',
    group: 'SKB',
    skbCategory: 'AUDITOR',
    noQuiz: true,
    title: 'Skema Wawancara Auditor Ahli Pertama BPKP (Khusus IT): Jika Ditanya Ini → Jawab Ini',
    summary: 'Panduan baca praktis berpola Tanya–Jawab siap pakai khusus pelamar Auditor Ahli Pertama BPKP berlatar belakang TI / Sistem Informasi: motivasi pindah jalur IT ke auditor, COBIT/ITGC/TABK SQL, fraud pengadaan TI, UU PDP, hingga cara menjawab psikolog.',
    buckets: [],
    allowLong: true,
    sections: [
      {
        title: 'Skema 1: Motivasi Pindah Jalur (IT → Auditor BPKP), Pembeda Prakom/BPK & Penempatan RI',
        html: '<p>Pada menit-menit awal wawancara BPKP, panel pewawancara (<b>Auditor Senior/Pejabat Struktural + Psikolog</b>) hampir pasti membuka sesi dengan menguji kejujuran motivasi lulusan IT serta pemahaman tugas pokok BPKP dibanding profesi IT lain:</p>'
          + wawancaraMapSvg
          + '<table class="table table-sm"><thead><tr><th style="width:28%">Jika Pewawancara Menanyakan...</th><th style="width:22%">Yang Sebenarnya Dinilai Penguji</th><th>Kerangka &amp; Contoh Jawaban Siap Pakai (Tinggal Sesuaikan)</th></tr></thead><tbody>'
          + '<tr><td><b>1. "Lulusan IT di swasta/startup gajinya besar dan kerjanya bikin aplikasi. Mengapa malah mendaftar Auditor BPKP, bukan Prakom?"</b></td><td>Kejelasan niat jangka panjang &amp; pemahaman peran Auditor IT vs Prakom.</td><td><b>Jawab seperti ini:</b><br>"Saya memahami swasta menawarkan kompensasi menarik, dan jabatan Prakom berfokus membangun/mengelola sistem TI internal instansi. Namun saya memilih <b>Auditor Ahli Pertama BPKP</b> karena ingin memanfaatkan keahlian saya—seperti analisis basis data, logika pemrograman, dan keamanan informasi—untuk <b>mengawal akuntabilitas anggaran dan sistem digital lintas kementerian serta pemda</b> sebagai auditor Presiden (Perpres 192/2014). Bagi saya, kepuasan terbesar adalah saat kemampuan IT saya membantu mendeteksi celah kebocoran anggaran atau proyek digital sebelum merugikan negara."</td></tr>'
          + '<tr><td><b>2. "Memangnya apa bedanya BPKP tempat Anda melamar dengan BPK RI atau Inspektorat?"</b></td><td>Wawasan kelembagaan pengawasan (jangan tertukar eksternal vs intern!).</td><td><b>Jawab seperti ini:</b><br>"Perbedaannya ada pada posisi dan sifat pengawasannya. <b>BPK RI</b> adalah auditor eksternal konstitusional (Pasal 23E UUD 1945) yang memeriksa pertanggungjawaban keuangan negara lalu melaporkannya ke DPR/DPD/DPRD beserta opini. Sementara <b>BPKP</b> adalah <b>auditor intern pemerintah langsung di bawah Presiden</b> yang melakukan pengawasan lintas sektoral (<i>assurance</i>, <i>consulting</i>, pembinaan SPIP Terintegrasi, hingga investigatif PKKN) sebagai sistem peringatan dini dan penjamin mutu bersama Inspektorat daerah/KL."</td></tr>'
          + '<tr><td><b>3. "Apakah Anda benar-benar siap ditempatkan di Perwakilan BPKP di luar Jawa atau ditugaskan ke daerah terpencil tanpa sinyal stabil?"</b></td><td>Keikhlasan mobilitas nasional &amp; ketahanan mental lapangan.</td><td><b>Jawab seperti ini:</b><br>"Siap sepenuhnya, Pak/Bu. Sejak awal mendaftar BPKP saya memahami sifat penugasan BPKP yang nasional lintas 38 provinsi hingga kabupaten/desa. Saya pernah memiliki pengalaman [<i>sebut contoh nyata: kerja proyek lapangan/KKN/perantauan kuliah</i>] dengan fasilitas terbatas, dan saya justru terbiasa menyiapkan skema kerja luring (ekstrak data lokal terlebih dahulu untuk dianalisis sebelum sinkronisasi laporan). Keluarga saya juga sudah mengetahui dan mendukung penuh penempatan di mana saja."</td></tr>'
          + '<tr><td><b>4. "Menurut Anda, tugas nyata Auditor Ahli Pertama dengan latar belakang IT di bulan-bulan awal kerja nanti seperti apa?"</b></td><td>Kesadaran jenjang PermenPANRB 48/2022 (tidak sok mengklaim langsung jadi pengambil keputusan).</td><td><b>Jawab seperti ini:</b><br>"Sesuai jenjang Ahli Pertama (PermenPANRB 48/2022), di bawah arahan Ketua Tim dan Pengendali Teknis saya siap membantu tahap pelaksanaan dan analisis awal: misalnya <b>menarik serta membersihkan dataset transaksi mentah (TABK), menguji pengendalian akses &amp; log sistem auditi, mendokumentasikan bukti digital secara rapi ke Kertas Kerja Audit (KKA), serta memetakan risiko alur aplikasi layanan publik</b> agar tim audit dapat menarik simpulan 5C yang solid."</td></tr>'
          + '</tbody></table>'
          + '<div class="ingat">⚠️ <b>Jebakan Skema 1:</b> JANGAN jawab "Karena cari kerja aman ASN / gaji stabil" atau menyamakan tugas BPKP dengan BPK ("sama-sama memberi opini WTP ke DPR"). Pastikan membedakan tegas: <b>Prakom = pembangun sistem internal; Auditor TI BPKP = pemeriksa tata kelola, data, &amp; risiko sistem layanan negara di bawah Presiden</b>.</div>'
      },
      {
        title: 'Skema 2: Pendalaman Teknis Audit IT BPKP (COBIT, ITGC vs App Control, TABK SQL & Fraud Pengadaan TI)',
        html: '<p>Penguji struktural BPKP (auditor senior/Ketua Tim/Dalnis) akan menguji apakah ilmu IT Anda benar-benar bisa dipakai untuk <b>mengaudit</b>, bukan sekadar hafalan teori pemrograman:</p>'
          + '<table class="table table-sm"><thead><tr><th style="width:28%">Jika Pewawancara Menanyakan...</th><th style="width:22%">Kata Kunci Audit IT yang Ditunggu</th><th>Kerangka &amp; Contoh Jawaban Siap Pakai</th></tr></thead><tbody>'
          + '<tr><td><b>5. "Jika ditugaskan mengaudit sistem keuangan/bansos digital instansi, aspek IT apa yang pertama kali Anda periksa?"</b></td><td>Framework <b>COBIT / ISO 27001</b> + pemisahan <b>ITGC vs Application Controls</b>.</td><td><b>Jawab seperti ini:</b><br>"Saya memulainya dengan memetakan risiko lewat dua lapis pengendalian mengacu praktik <b>COBIT</b> dan <b>ISO 27001</b>:<br>1) <b>IT General Controls (ITGC):</b> apakah pembagian hak akses (<i>least privilege / segregation of duties</i>), log perubahan kode/deploy (<i>Change Management</i>), serta backup–DRP sudah aman? Sebab jika administrator database bebas mengubah saldo tanpa jejak log, seluruh laporan aplikasinya otomatis berisiko tidak andal.<br>2) <b>Application Controls:</b> apakah validasi input (cek NIK ganda, kunci pagu anggaran), perhitungan otomatis, dan alur otorisasi PPK–PPSPM berjalan sesuai aturan bisnis?"</td></tr>'
          + '<tr><td><b>6. "Ada ratusan ribu transaksi SP2D dan kuitansi rapat selama 1 tahun. Bagaimana ilmu IT Anda membantu mengauditnya tanpa membuang berbulan-bulan?"</b></td><td><b>TABK / CAATs</b> (<i>100% Population Testing</i>, SQL/Python, Duplicate, Gap, Benford).</td><td><b>Jawab seperti ini:</b><br>"Dengan <b>Teknik Audit Berbantuan Komputer (TABK/CAATs)</b> memakai SQL atau Python/ACL, kita tidak hanya memeriksa 30 sampel manual, melainkan dapat menyisir <b>100% populasi transaksi digital</b>. Ada empat uji awal cepat:<br>• <b>Duplicate Test:</b> mendeteksi nomor faktur ganda, NIK ganda penerima bansos, atau beberapa vendor berbeda yang memakai satu rekening/alamat sama.<br>• <b>Gap Test:</b> mencari lompatan nomor seri dokumen/kuitansi yang hilang.<br>• <b>Join &amp; Crosscheck:</b> menyilangkan tanggal SPPD luar kota dengan log absensi biometrik atau tanggal transaksi di akhir Desember.<br>• <b>Benford\'s Law:</b> mendeteksi angka kuitansi buatan manusia yang sering dipecah tepat di bawah batas otorisasi (misalnya angka depan 8–9 jutaan)."</td></tr>'
          + '<tr><td><b>7. "BPKP sering menemukan penyimpangan pengadaan aplikasi/server bernilai miliaran rupiah. Apa titik rawan fraud pengadaan TI yang Anda waspadai?"</b></td><td>Probity PBJ TI, <i>vendor lock-in</i>, mark-up modul fiktif, &amp; lisensi.</td><td><b>Jawab seperti ini:</b><br>"Pada pengadaan TI, saya menyoroti empat <i>red flags</i>: (1) <b>Spesifikasi mengunci satu merek/produk spesifik</b> di luar standar fungsional umum (melanggar Ps 19 Perpres 16/2018); (2) <b>Mark-up atau aplikasi open-source/templat sederhana berharga miliaran</b> tanpa dokumen kompleksitas/arsitektur yang sepadan; (3) <b>Output BAST fiktif saat serah terima akhir</b> di mana fitur dalam kontrak ternyata baru antarmuka kosong (<i>dummy UI</i>) atau belum lolos UAT/Stress Test; serta (4) <b>Celah kepemilikan source code &amp; hak akses</b> yang membuat instansi tersandera vendor selamanya."</td></tr>'
          + '<tr><td><b>8. "Bagaimana mengevaluasi sistem SPBE atau website pemerintah yang sudah dibuat mahal tapi jarang dipakai masyarakat (Aspek 3E)?"</b></td><td>Audit Kinerja <b>3E</b> (Ekonomis, Efisien, Efektif / <i>Outcome</i>).</td><td><b>Jawab seperti ini:</b><br>"Saya menerapkan lensa <b>Audit Kinerja 3E</b>: apakah biayanya wajar (<b>Ekonomis</b>), apakah mengintegrasikan data lewat API sehingga memangkas waktu kerja staf tanpa input ulang (<b>Efisien</b>), dan paling utama: apakah benar-benar menyelesaikan masalah publik dilihat dari jumlah pengguna aktif serta dampak layanannya (<b>Efektif / Outcome</b>). Jika mahal dibangun namun sepi pengguna, rekomendasi kami menyasar akar masalahnya seperti UI rumit, ketiadaan integrasi Satu Data, atau silo antarunit."</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Skema 3: Studi Kasus Tekanan Integritas Siber, Cerita STAR Versi IT & Pertanyaan Psikolog',
        html: '<p>Bagian ini paling sering menentukan selisih nilai antara kandidat yang lolos dan tidak di hadapan <b>Psikolog &amp; Ketua Panel BPKP</b>:</p>'
          + '<table class="table table-sm"><thead><tr><th style="width:28%">Jika Pewawancara Menanyakan...</th><th style="width:22%">Fokus Penilaian Mental &amp; Etika</th><th>Kerangka &amp; Contoh Jawaban Siap Pakai</th></tr></thead><tbody>'
          + '<tr><td><b>9. "Saat audit aplikasi bansos, Anda menemukan celah SQL Injection/enkripsi lemah yang bisa membocorkan NIK warga &amp; tidak ada audit trail. Namun pimpinan daerah minta temuan disembunyikan karena besok akan diresmikan Menteri. Sikap Anda?"</b></td><td>Integritas SAIPI + patuh <b>UU PDP 27/2022</b> + solusi konstruktif tanpa mengalah pada manipulasi.</td><td><b>Jawab seperti ini:</b><br>"Saya tetap memegang teguh <b>Integritas dan Objektivitas SAIPI</b> serta kewajiban pelindungan data pribadi (<b>UU No. 27/2022</b>): temuan fakta kerentanan dan ketiadaan log audit wajib tercatat jujur di <b>Kertas Kerja Audit (KKA)</b> serta dilaporkan apa adanya. Namun saya menyampaikannya dengan tenang dan konstruktif berbasis risiko—bahwa jika kebocoran data terjadi sesudah peresmian, dampak hukum dan reputasinya justru jauh lebih fatal bagi instansi tersebut. Sebagai langkah membantu manajemen, saya tawarkan rekomendasi teknis perbaikan darurat (<i>quick wins</i> seperti menutup endpoint rentan &amp; menambal patch sebelum tayang) sambil tetap mengeskalasi laporan resmi dan bukti tekanan kepada <b>Ketua Tim serta Pengendali Teknis BPKP</b>."</td></tr>'
          + '<tr><td><b>10. "Ceritakan pengalaman nyata tersulit Anda saat menyelesaikan proyek/data IT atau menghadapi konflik tenggat tim!"</b></td><td>Metode <b>STAR konkret</b> memakai kata <b>"Saya..."</b> (bukan teori atau kata "kami").</td><td><b>Template Jawaban STAR Siap Pakai:</b><br>• <b>S (Situasi):</b> "Saat mengerjakan [<i>sebut proyek skripsi/kantor/freelance/magang</i>], sistem/laporan kami mengalami [<i>misal kueri lambat/duplikasi transaksi/bug integrasi 2 hari jelang demo</i>]."<br>• <b>T (Tugas):</b> "Peran pribadi saya bertanggung jawab memvalidasi struktur data dan menuntaskan celah tersebut sebelum jadwal tayang."<br>• <b>A (Aksi Saya):</b> "Saya langsung menelusuri log error baris demi baris, menjalankan uji kueri silang untuk mengisolasi 1 tabel sumber duplikasi, menyusun skrip pembersihan sekaligus menambahkan validasi kunci unik dan tes regresi."<br>• <b>R (Hasil Terukur):</b> "Sistem pulih 100% tanpa kehilangan satu pun baris data dalam X jam sebelum tenggat, dan dokumentasi perbaikan saya jadikan SOP pencegahan tim berikutnya."</td></tr>'
          + '<tr><td><b>11. "Ketua tim Anda nanti mungkin berlatar Akuntansi/Manajemen yang kurang paham istilah teknis database atau siber. Bagaimana cara Anda melapor agar tidak terkesan menggurui dan mudah dipahami?"</b></td><td>Kemampuan komunikasi lintas disiplin (<i>Consulting / Trusted Advisor</i>).</td><td><b>Jawab seperti ini:</b><br>"Saya menerapkan teknik <b>terjemahan risiko ke dampak pengawasan</b>: alih-alih memulai dengan jargon seperti <i>race condition</i> atau <i>improper access control</i>, saya mulai dengan menjawab 3 hal dalam 30 detik: <b>apa akibatnya pada uang/data negara</b>, <b>seberapa besar potensi kerugian atau jumlah data rentannya</b>, dan <b>aturan mana yang dilanggar</b>—lalu baru menyertakan tangkapan layar log sistem atau query sebagai bukti lampiran KKA."</td></tr>'
          + '<tr><td><b>12. "Apa kelemahan terbesar diri Anda yang nyata, dan bagaimana cara Anda mengendalikannya?"</b></td><td>Kematangan diri psikolog (jujur non-fatal + sudah ada kendali sistemik).</td><td><b>Jawab seperti ini:</b><br>"Dulu ketika menemukan masalah data atau kode yang teknis dan kompleks, saya cenderung terlalu dalam menjelaskan detail prosedurnya saat rapat lisan sehingga memakan waktu lama untuk audiens non-teknis. Untuk mengatasi itu, sekarang saya membiasakan membuat <b>ringkasan temuan 1 halaman (format Kondisi–Kriteria–Sebab–Akibat–Rekomendasi / 5C)</b> lebih dahulu sebelum rapat agar penyampaian inti saya langsung ringkas di 2 menit pertama."<br><i>(Hindari jawaban klise "terlalu perfeksionis" maupun fatal seperti "ceroboh membaca angka"!)</i></td></tr>'
          + '</tbody></table>'
      }
    ],
    tips: [
      '<b>Rumus Emas Wawancara Auditor IT:</b> Selalu hubungkan skill IT Anda (SQL, log, keamanan, SDLC) ke <b>dampak tata kelola/uang negara + KKA + 5C</b> — jangan terdengar seperti anak IT yang terpisah dari misi pengawasan!',
      '<b>Jangan Salah Sebut:</b> BPKP = Auditor Intern Presiden (Perpres 192/2014); BPK = Auditor Eksternal DPR (UUD 23E); Prakom = Pembangun sistem internal; Auditor IT = Pemeriksa kontrol, risiko &amp; data aplikasi.',
      '<b>Siapkan 2 Cerita STAR Asli Sebelum Hari-H:</b> (1) pengalaman menemukan/memperbaiki bug/anomali data kritis dengan ketelitian Anda, (2) pengalaman menolak jalan pintas/mempertahankan prinsip di bawah tekanan tenggat.',
      '<b>Bahasa Tubuh &amp; Sikap:</b> Duduk tegak tenang, tatap bergantian semua penguji (baik auditor maupun psikolog), gunakan "Saya" saat menceritakan tindakan pribadi di proyek tim, dan jawab ringkas ±1,5–2 menit per pertanyaan.'
    ]
  });
})();
