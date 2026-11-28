/* ==========================================================================
   MATERI LENGKAP SKB BPKP — AUDITOR AHLI PERTAMA (v62)
   Mengacu PermenPANRB No. 48 Tahun 2022 tentang Jabatan Fungsional Auditor,
   SE Materi Pokok SKB CAT BKN, Perpres 192/2014 tentang BPKP, SAIPI-AAIPI,
   Perban BPKP No. 5/2021 (SPIP Terintegrasi), Perpres 39/2023 (MRPN),
   serta panduan SKB Tambahan BPKP (Wawancara Kompetensi STAR, Psikotes & SJT).
   ========================================================================== */
(function () {
  const M = window.MATERI;
  if (!Array.isArray(M) || window.__materiBpkpAuditorV62) return;
  window.__materiBpkpAuditorV62 = 1;

  const auditFlowSvg = '<div style="margin:.45rem 0"><svg viewBox="0 0 680 124" width="100%" style="max-width:680px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Alur Audit Berbasis Risiko BPKP dari Audit Universe hingga TLHP" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="10" y="20" width="102" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>'
    + '<text x="61" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#0c4a6e">1. Audit Universe</text>'
    + '<text x="61" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Peta Unit &amp; Probis</text>'
    + '<path d="M114 49 H132" stroke="#0284c7" stroke-width="2"/><polygon points="132,49 125,45 125,53" fill="#0284c7"/>'
    + '<rect x="134" y="20" width="104" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>'
    + '<text x="186" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#92400e">2. Risk Audit Plan</text>'
    + '<text x="186" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Skoring Risiko → PKPT</text>'
    + '<path d="M240 49 H258" stroke="#d97706" stroke-width="2"/><polygon points="258,49 251,45 251,53" fill="#d97706"/>'
    + '<rect x="260" y="20" width="106" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>'
    + '<text x="313" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#14532d">3. Audit Program</text>'
    + '<text x="313" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">PKA, Uji SPI &amp; Sampel</text>'
    + '<path d="M368 49 H386" stroke="#16a34a" stroke-width="2"/><polygon points="386,49 379,45 379,53" fill="#16a34a"/>'
    + '<rect x="388" y="20" width="126" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>'
    + '<text x="451" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#4c1d95">4. KKA &amp; Bukti Andal</text>'
    + '<text x="451" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Vouching · Konfirmasi · TABK</text>'
    + '<path d="M516 49 H534" stroke="#7c3aed" stroke-width="2"/><polygon points="534,49 527,45 527,53" fill="#7c3aed"/>'
    + '<rect x="536" y="20" width="134" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>'
    + '<text x="603" y="42" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#991b1b">5. LHA 5C &amp; TLHP</text>'
    + '<text x="603" y="57" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Exit Meeting · Maks 60 Hari</text>'
    + '<text x="340" y="102" text-anchor="middle" font-family="Arial" font-size="9.5" font-weight="700" fill="#0f172a">Landasan Payung: SAIPI-AAIPI · PP 60/2008 &amp; Perban BPKP 5/2021 (SPIP Terintegrasi) · Kode Etik Auditor Intern</text>'
    + '</svg></div>';

  /* ==================== MODUL 1: BPKP, SAIPI, ASSURANCE/CONSULTING & GRC ==================== */
  M.push({
    id: 'aud-bpkp-saipi-grc-v62',
    group: 'SKB',
    skbCategory: 'AUDITOR',
    title: 'Auditor Ahli Pertama BPKP: Perpres 192/2014, SAIPI, Assurance–Consulting & GRC',
    summary: 'Materi pokok kemampuan umum & khusus SKB Auditor Ahli Pertama BPKP: kedudukan BPKP sebagai auditor Presiden, PermenPANRB 48/2022, SAIPI & Kode Etik AAIPI, layanan Assurance vs Consulting, serta GRC & SPIP Terintegrasi Perban 5/2021.',
    buckets: ['SKB_AUDITOR'],
    subs: ['BPKP & Regulasi JFA', 'SAIPI & Kode Etik AAIPI', 'Assurance & Consulting', 'GRC, SPIP Terintegrasi & MRPN'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'BPKP (Perpres 192/2014), Jabatan Fungsional Auditor (PermenPANRB 48/2022) & Kapabilitas IACM',
        fam: ['aud62-bpkp-regulasi'],
        html: '<p>Untuk menembus SKB CAT sekaligus wawancara BPKP, peserta wajib memahami arsitektur kelembagaan pengawasan nasional dan peran spesifik <b>Auditor Ahli Pertama</b>:</p>'
          + '<table class="table table-sm"><thead><tr><th>Regulasi / Konsep</th><th>Substansi Kunci yang Sering Diuji BKN &amp; Pewawancara BPKP</th></tr></thead><tbody>'
          + '<tr><td><b>Perpres No. 192 Tahun 2014</b><br>(BPKP sebagai Auditor Presiden)</td><td>BPKP adalah Lembaga Pemerintah Nonkementerian (LPNK) yang berada <b>di bawah dan bertanggung jawab langsung kepada Presiden</b>. Mandatnya meliputi pengawasan intern lintas sektoral atas akuntabilitas keuangan negara/daerah serta pembangunan nasional (audit, reviu, evaluasi, pemantauan, pembinaan SPIP, dan pembinaan JFA nasional).</td></tr>'
          + '<tr><td><b>BPKP (APIP Intern) vs BPK RI (Eksternal)</b></td><td><b>BPKP</b> melaksanakan <b>pengawasan intern</b> membantu Presiden menjaga tata kelola dan memberi peringatan dini sebelum kerugian meluas. <b>BPK RI</b> (Pasal 23E UUD 1945 &amp; UU 15/2004) adalah <b>auditor eksternal independen</b> yang memeriksa pengelolaan dan tanggung jawab keuangan negara lalu menyerahkan LHP beserta opini ke <b>DPR, DPD, dan DPRD</b>.</td></tr>'
          + '<tr><td><b>PermenPANRB No. 48 Tahun 2022</b><br>(Jabatan Fungsional Auditor)</td><td>Instansi pembina JFA adalah <b>BPKP</b>. Tugas <b>Auditor Ahli Pertama</b> (jenjang ahli dasar): melaksanakan penugasan pengawasan intern sederhana hingga teknis analitis awal di bawah supervisi Ketua Tim/Pengendali Teknis—mulai dari mengumpulkan/menguji bukti, menyusun <b>Kertas Kerja Audit (KKA)</b>, membantu identifikasi risiko proses bisnis, hingga mendokumentasikan tindak lanjut LHA.</td></tr>'
          + '<tr><td><b>Kapabilitas APIP (IACM Level 1–5)</b></td><td>Model pengukuran kematangan organisasi pengawasan intern:<br>• <b>Level 1 (<i>Initial</i>):</b> ad-hoc, tanpa prosedur baku.<br>• <b>Level 2 (<i>Infrastructure</i>):</b> ada Piagam Audit dan infrastruktur dasar audit kepatuhan.<br>• <b>Level 3 (<i>Integrated</i>):</b> target nasional — menerapkan penuh SAIPI, <b>Audit Berbasis Risiko (PKPT)</b>, penilaian kualitas internal/eksternal, dan manajemen kinerja unit audit.<br>• <b>Level 4 (<i>Managed</i>):</b> tata kelola pengukuran kuantitatif menyeluruh atas seluruh risiko organisasi.<br>• <b>Level 5 (<i>Optimizing</i>):</b> perbaikan berkelanjutan, agen perubahan proaktif organisasi.</td></tr>'
          + '<tr><td><b>Three Lines Model (IIA)</b></td><td><b>Lini 1:</b> Manajemen operasional/pemilik risiko (kepala dinas/satker pelaksana kontrol harian). <b>Lini 2:</b> Fungsi manajemen risiko, kepatuhan, &amp; pengendalian internal manajemen. <b>Lini 3:</b> APIP (BPKP/Inspektorat) pemberi <i>assurance</i> &amp; <i>consulting</i> independen. <i>BPK adalah auditor eksternal di luar tiga lini internal.</i></td></tr>'
          + '</tbody></table>'
          + '<div class="ingat">⚠️ <b>Jebakan Klasik Wawancara BPKP:</b> Banyak peserta salah menyebut BPKP melapor hasil pemeriksaannya langsung ke DPR seperti BPK. Pastikan tegas menjawab: <b>BPKP bertanggung jawab langsung kepada Presiden RI</b> sebagai pembantu eksekutif tertinggi!</div>'
      },
      {
        title: 'Standar Audit Intern Pemerintah Indonesia (SAIPI) & Kode Etik AAIPI',
        fam: ['aud62-saipi-etik'],
        html: '<p>Dua materi wajib di kelompok <b>Kemampuan Umum</b> kisi-kisi resmi BKN untuk Auditor Ahli Pertama:</p>'
          + '<ul>'
          + '<li><b>Struktur SAIPI (AAIPI):</b> Terbagi menjadi <b>Standar Atribut</b> (tujuan, kewenangan &amp; tanggung jawab dalam <b>Piagam Audit</b>, independensi &amp; objektivitas, kompetensi &amp; kecermatan profesional/<i>due professional care</i>, serta Program Penjaminan dan Peningkatan Kualitas/<b>QAIP</b>) dan <b>Standar Kinerja</b> (mengelola fungsi audit intern, perencanaan berbasis risiko, pelaksanaan penugasan, komunikasi hasil, pemantauan tindak lanjut) + <b>Standar Implementasi</b>.</li>'
          + '<li><b>Program Penjaminan Kualitas (QAIP):</b> Mencakup <b>penilaian internal</b> (supervisi harian berkelanjutan + reviu berkala tim intern APIP) dan <b>penilaian eksternal</b> (<i>external assessment / peer review</i> oleh penilai independen berkualifikasi paling sedikit <b>sekali dalam 5 tahun</b>).</li>'
          + '<li><b>Empat + Dua Prinsip Kode Etik AAIPI:</b><br>1. <b>Integritas</b> (kejujuran, keberanian moral menolak kompromi atas fakta).<br>2. <b>Objektivitas</b> (tidak terpengaruh kepentingan pribadi/tekanan saat mengumpulkan, menilai, dan melaporkan bukti).<br>3. <b>Kerahasiaan</b> (menjaga data dan NHP/KKA dari kebocoran kepada pihak tak berhak).<br>4. <b>Kompetensi</b> (hanya menerima penugasan yang sesuai keahlian/pengetahuan atau meminta tenaga ahli pendamping).<br><i>(+ Akuntabel &amp; Perilaku Profesional dalam pemutakhiran pedoman perilaku AAIPI).</i></li>'
          + '<li><b>Ancaman (Hendaya) Objektivitas &amp; Independensi:</b> Auditor <b>wajib menolak/melaporkan benturan kepentingan</b> jika pernah menjabat atau mengelola langsung kegiatan yang diaudit dalam kurun waktu <b>1 tahun terakhir</b>, memiliki hubungan keluarga/keuangan dengan pejabat auditi, atau mengaudit desain sistem yang ia sendiri putuskan implementasinya.</li>'
          + '</ul>'
          + '<div class="studi"><div class="studi-h">📘 CONTOH KASUS ETIK SAIPI</div><div class="studi-soal">Seorang Auditor Ahli Pertama BPKP sebelumnya menjabat sebagai PPK pengadaan barang di unit A selama 2025, lalu pada Maret 2026 dimutasi ke tim audit dan ditugaskan mengaudit paket pengadaan unit A tahun anggaran 2025. Tindakan wajib sesuai SAIPI?</div><div class="studi-jawab">✅ <b>JAWABAN:</b> Mengungkapkan hendaya objektivitas kepada pimpinan penugasan untuk menarik/merotasi dirinya dari pemeriksaan paket tersebut (masa tunggu minimal 1 tahun).</div></div>'
      },
      {
        title: 'Peran Internal Audit: Membedakan Layanan Assurance vs Consulting Secara Presisi',
        fam: ['aud62-assurance-consulting'],
        html: '<p>Pergeseran peran BPKP dari sekadar pencari kesalahan menuju <i>trusted advisor</i> bertumpu pada dua jenis layanan inti dalam Piagam Audit:</p>'
          + '<table class="table table-sm"><thead><tr><th>Aspek Pembanding</th><th>Layanan Penjaminan (<i>Assurance</i>)</th><th>Layanan Konsultansi (<i>Consulting</i>)</th></tr></thead><tbody>'
          + '<tr><td><b>Tujuan Utama</b></td><td>Memberikan penilaian objektif yang independen atas tata kelola, manajemen risiko, dan pengendalian organisasi.</td><td>Memberikan saran, fasilitasi, dan pelatihan untuk meningkatkan nilai tambah tanpa mengambil alih tanggung jawab manajemen.</td></tr>'
          + '<tr><td><b>Pihak Terlibat</b></td><td><b>3 Pihak:</b> (1) Pemilik proses/auditi, (2) Auditor intern, (3) Pengguna hasil (Presiden/Pimpinan K/L/Pemda).</td><td><b>2 Pihak:</b> (1) Klien manajemen yang meminta layanan, (2) Auditor intern sebagai penasihat/fasilitator.</td></tr>'
          + '<tr><td><b>Penentu Ruang Lingkup</b></td><td>Ditentukan secara independen oleh <b>Auditor Intern</b> berbasis analisis risiko.</td><td>Disepakati bersama antara <b>Auditor Intern dan klien</b> sepanjang tetap selaras Piagam Audit.</td></tr>'
          + '<tr><td><b>Contoh Penugasan BPKP</b></td><td>Audit Kinerja 3E, Audit Ketaatan, Probity Audit, Audit Tujuan Tertentu/Investigatif, Reviu LKPP/LKPD (<i>limited assurance</i>), Evaluasi AKIP/RB.</td><td>Bimbingan teknis penyusunan manajemen risiko, pendampingan peningkatan maturitas SPIP, lokakarya penyusunan SAKIP/Siskeudes, pemberian nasihat SOP pengendalian.</td></tr>'
          + '<tr><td><b>Garis Merah Independensi</b></td><td>Dilarang menghapus temuan nyata demi hubungan baik dengan auditi.</td><td>Auditor <b>DILARANG mengambil keputusan operasional</b> (seperti meneken kontrak PBJ, memilih pemenang tender, atau menyetujui pencairan SP2D). Jika sudah memberi konsultansi perancangan suatu proses, auditor <b>tidak boleh langsung mengaudit</b> desain buatannya sendiri tanpa jeda/auditor independen lain.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'GRC (Governance, Risk & Control), SPIP Terintegrasi (Perban BPKP 5/2021) & MRPN',
        fam: ['aud62-grc-spip-mrpn'],
        html: '<p>Konsep <b>GRC</b> adalah kesatuan tata kelola sektor publik (<i>Governance</i>), pengelolaan risiko (<i>Risk</i>), dan sistem kendali intern (<i>Control</i>) agar organisasi publik mencapai tujuannya secara akuntabel:</p>'
          + '<ul>'
          + '<li><b>5 Unsur SPIP (PP No. 60 Tahun 2008):</b> (1) <b>Lingkungan Pengendalian</b> (integritas, nilai etika, kepemimpinan <i>tone at the top</i> — menjadi pondasi; bila pimpinan sendiri melanggar aturan, SOP canggih sekalipun gagal!), (2) <b>Penilaian Risiko</b> (identifikasi &amp; analisis risiko inheren maupun residual), (3) <b>Kegiatan Pengendalian</b> (pemisahan fungsi, otorisasi, verifikasi aset), (4) <b>Informasi &amp; Komunikasi</b>, serta (5) <b>Pemantauan</b> berkelanjutan/evaluasi terpisah.</li>'
          + '<li><b>SPIP Terintegrasi (Peraturan BPKP No. 5 Tahun 2021):</b> Menyempurnakan penilaian maturitas SPIP agar tidak lagi terpisah-pisah secara administratif. Struktur penilaiannya memadukan tiga komponen: <b>Penetapan Tujuan</b> (kualitas sasaran strategis Pemda/KL), <b>Struktur dan Proses</b> (5 unsur SPIP terintegrasi dengan Manajemen Risiko &amp; Kapabilitas APIP), serta <b>Pencapaian Tujuan SPIP</b> (4 sasaran: efektivitas-efisiensi operasi, keandalan pelaporan keuangan, pengamanan aset, ketaatan peraturan — termasuk pengukuran <b>Indeks Manajemen Risiko / MRI</b> dan <b>Indeks Efektivitas Pengendalian Korupsi / IEPK</b>).</li>'
          + '<li><b>Inherent Risk vs Residual Risk vs Risk Appetite:</b> <i>Inherent risk</i> adalah risiko bawaan sebelum pengendalian berjalan; <i>Residual risk</i> adalah sisa risiko setelah kegiatan pengendalian diterapkan; apabila <i>residual risk</i> masih di atas <i>Risk Appetite / Risk Tolerance</i> instansi, manajemen wajib menambah kendali baru atau membagi/menghindari risiko.</li>'
          + '<li><b>Manajemen Risiko Pembangunan Nasional / MRPN (Perpres No. 39 Tahun 2023):</b> Mengawal agenda strategis pembangunan nasional lintas Kementerian/Lembaga, Pemda, dan BUMN/badan usaha agar risiko kegagalan pencapaian proyek prioritas lintas sektor terkelola terpadu oleh pemilik risiko dengan pengawasan APIP &amp; BPKP.</li>'
          + '</ul>'
      }
    ],
    tips: [
      '<b>Perpres 192/2014:</b> BPKP = Auditor intern yang melapor langsung ke <b>Presiden RI</b> sekaligus Pembina JFA &amp; SPIP nasional.',
      '<b>QAIP SAIPI:</b> Penilaian intern berkala + penilaian ekstern independen paling sedikit <b>sekali setiap 5 tahun</b>.',
      '<b>Assurance (3 pihak) vs Consulting (2 pihak):</b> Auditor intern HARAM mengambil alih keputusan operasional manajemen.',
      '<b>Perban BPKP 5/2021 (SPIP Terintegrasi):</b> menyatukan Penetapan Tujuan, Struktur &amp; Proses, serta Pencapaian 4 Tujuan (memuat indeks MRI &amp; IEPK).'
    ]
  });

  /* ==================== MODUL 2: METODOLOGI AUDIT BPKP, KKA, FRAUD & PBJ ==================== */
  M.push({
    id: 'aud-bpkp-metodologi-fraud-v62',
    group: 'SKB',
    skbCategory: 'AUDITOR',
    title: 'Metodologi Audit BPKP: Audit Universe/Plan, Probis-Risiko, KKA, Fraud & Keuangan/PBJ',
    summary: 'Menguasai teknik inti penugasan lapangan Auditor Ahli Pertama BPKP: penyusunan Audit Universe, PKPT berbasis risiko, analisis proses bisnis, pergeseran metodologi audit, KKA & hierarki bukti, Fraud Forensik/PKKN, serta Keuangan Negara, PBJ & Siskeudes.',
    buckets: ['SKB_AUDITOR'],
    subs: ['Audit Universe & Risk Plan', 'Metodologi & KKA', 'Risiko Fraud & PKKN', 'Keuangan Negara, PBJ & Desa'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Audit Universe, Risk-Based Audit Plan (PKPT), Proses Bisnis & Audit Program',
        fam: ['aud62-universe-plan'],
        html: '<p>Keempat istilah ini membentuk tulang punggung perencanaan pengawasan intern modern di BPKP:</p>'
          + auditFlowSvg
          + '<table class="table table-sm"><thead><tr><th>Tahap Perencanaan</th><th>Definisi &amp; Isi Teknis yang Diuji Soal SKB</th></tr></thead><tbody>'
          + '<tr><td><b>1. Audit Universe (Semesta Audit)</b></td><td>Daftar menyeluruh dan terstruktur atas seluruh unit kerja, program, kegiatan, sistem informasi, maupun proses bisnis strategis dalam lingkup pengawasan instansi yang berpotensi diaudit. Penyusunan <i>audit universe</i> yang baik berangkat dari <b>peta proses bisnis dan sasaran strategis</b>—bukan sekadar daftar kantor tahun lalu.</td></tr>'
          + '<tr><td><b>2. Proses Bisnis &amp; Control Matrix</b></td><td>Memetakan alur masukan–proses–keluaran suatu layanan/anggaran untuk menemukan <b>titik kendali kunci (<i>key controls</i>)</b> dan kelemahan desain (misal pegawai input transaksi merangkap otorisasi pencairan kas = <i>segregation of duties</i> gagal!).</td></tr>'
          + '<tr><td><b>3. Risk-Based Audit Plan (PKPT Berbasis Risiko)</b></td><td>Menilai setiap objek pada <i>audit universe</i> berdasar <b>risiko inheren + residual, materialitas anggaran, hasil audit sebelumnya, serta isu strategis</b>, lalu menyusun prioritas penugasan dalam <b>PKPT</b> (Program Kerja Pengawasan Tahunan) agar waktu &amp; tenaga auditor tertuju ke area risiko paling tinggi.</td></tr>'
          + '<tr><td><b>4. Audit Program (Program Kerja Audit / PKA)</b></td><td>Dokumen panduan rinci langkah-langkah teknis pengawasan di lapangan untuk satu penugasan tertentu: memuat tujuan audit tiap sub-proses, kriteria, teknik pengujian bukti, jumlah sampel, serta penanggung jawab anggota tim dan estimasi hari kerja.</td></tr>'
          + '<tr><td><b>5. Model Risiko Audit</b><br><code>AR = IR × CR × DR</code></td><td><b>Inherent Risk (IR):</b> risiko bawaan sebelum pengendalian; <b>Control Risk (CR):</b> risiko pengendalian gagal cegah salah saji; <b>Detection Risk (DR):</b> risiko auditor gagal mendeteksi salah saji. <i>Kaidah Terbalik:</i> Apabila pengendalian internal auditi sangat lemah (<b>CR tinggi</b>), agar Risiko Audit (<i>AR</i>) tetap rendah, auditor <b>wajib menurunkan Detection Risk (DR)</b> dengan <b>memperbanyak sampel, memperluas uji substantif, dan memakai konfirmasi langsung!</b></td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Metodologi Pengawasan, Kertas Kerja Audit (KKA), Hierarki Bukti & Perubahan Metodologi',
        fam: ['aud62-metodologi-kka'],
        html: '<p>Kisi-kisi Kemampuan Khusus PANRB menekankan ketepatan memilih jenis pengawasan, menyusun KKA, serta memahami transformasi metodologi pengawasan modern:</p>'
          + '<ul>'
          + '<li><b>Lima Pilar Jenis Penugasan Pengawasan Intern (PP 60/2008 &amp; SAIPI):</b><br>'
          + '1. <b>Audit</b> (<i>Reasonable Assurance</i>): meliputi Audit Keuangan/Ketaatan, Audit Kinerja (menguji <b>3E</b>: Ekonomis input, Efisien rasio output/input, Efektif ketercapaian outcome), dan Audit Tujuan Tertentu/Investigatif.<br>'
          + '2. <b>Reviu</b> (<i>Limited Assurance</i>): penelaahan analitik &amp; permintaan keterangan atas dokumen RKA/LKPD/Penyerapan tanpa uji substantif penuh → output <b>CHR / LHR</b>.<br>'
          + '3. <b>Evaluasi</b>: membandingkan capaian program/kelembagaan terhadap tolok ukur untuk mengukur nilai keberhasilan kebijakan (contoh: <b>Evaluasi SAKIP / RB</b>).<br>'
          + '4. <b>Pemantauan</b>: pelacakan kemajuan pelaksanaan rekomendasi hasil pengawasan (<b>TLHP</b> — wajib ditindaklanjuti paling lambat <b>60 hari</b> sesuai UU 15/2004).<br>'
          + '5. <b>Kegiatan Pengawasan Lainnya</b>: sosialisasi pengawasan, bimbingan teknis SPIP, fasilitasi manajemen risiko.</li>'
          + '<li><b>Perubahan Metodologi Pengawasan Audit Intern:</b> Bergeser dari audit tradisional periodik berbasis sampel statis pascakejadian (<i>post-audit compliance</i>) menuju: (a) <b>Risk-Based &amp; Agile Auditing</b> yang lincah menyesuaikan perubahan risiko, (b) <b>Continuous Auditing / CAATs / TABK</b> yang menganalisis <b>100% populasi data transaksi digital</b> (mendeteksi anomali pemecahan kuitansi &amp; tanggal ganda otomatis), serta (c) <b>Probity / Pengawalan Preventif Lintas Sektor</b> terhadap proyek strategis nasional.</li>'
          + '<li><b>Syarat &amp; Fungsi Kertas Kerja Audit (KKA):</b> KKA adalah dokumentasi jejak seluruh prosedur, bukti, dan simpulan tim audit yang memenuhi syarat bukti <b>Cukup (kuantitas), Kompeten/Andal (valid &amp; objektif), dan Relevan (sesuai tujuan)</b>. Hierarki reliabilitas tertinggi dimiliki oleh <b>pemeriksaan fisik langsung oleh auditor &amp; konfirmasi tertulis langsung pihak ketiga independen</b>, di atas dokumen internal maupun pernyataan lisan.</li>'
          + '<li><b>Sampling Audit Kuantitatif (MUS &amp; Attribute Sampling):</b> Pada uji kepatuhan kontrol, gunakan <b>Attribute Sampling</b> (mengukur tingkat penyimpangan/deviasi kontrol vs <i>tolerable deviation rate</i>). Pada uji saldo rupiah belanja/piutang, gunakan <b>Monetary Unit Sampling (MUS / PPS)</b> di mana transaksi bernilai besar berpeluang lebih besar terpilih dan proyeksi salah saji dihitung lewat rasio <i>tainting</i> dikalikan <i>sampling interval</i>.</li>'
          + '<li><b>Audit Konstruksi Kritis (SCM, PHO &amp; FHO):</b> Bila progres fisik terlambat melewati ambang deviasi kritis, PPK wajib menggelar rapat pembuktian keterlambatan (<b>Show Cause Meeting / SCM</b>) berjenjang dengan target uji coba pemulihan. Setelah serah terima pertama (<b>PHO 100%</b>), penyedia menjalani masa pemeliharaan dengan <b>retensi 5% atau Jaminan Pemeliharaan 5%</b> hingga serah terima akhir (<b>FHO</b>).</li>'
          + '<li><b>Alur Pelaporan Temuan:</b> Catatan Hasil Pengawasan sementara → dibahas pada <b>Exit Meeting</b> bersama manajemen auditi → terbit <b>LHA final</b> berisi temuan lengkap unsur <b>5C</b> (<i>Kondisi, Kriteria, Sebab, Akibat, Rekomendasi</i>) yang menyasar akar penyebab.</li>'
          + '</ul>'
      },
      {
        title: 'Risiko Fraud Sektor Publik, ACFE Fraud Tree, Red Flags & Penghitungan Kerugian Negara (PKKN)',
        fam: ['aud62-fraud-forensik'],
        html: '<p>BPKP memiliki reputasi kuat dalam pengawasan investigatif, deteksi kecurangan (<i>fraud</i>), dan pemberian keterangan ahli <b>Penghitungan Kerugian Keuangan Negara (PKKN)</b>:</p>'
          + '<table class="table table-sm"><thead><tr><th>Kerangka / Skema Fraud</th><th>Detail yang Wajib Dipahami Auditor Ahli Pertama</th></tr></thead><tbody>'
          + '<tr><td><b>Evolusi Teori Pemicu Fraud</b></td><td><b>Fraud Triangle (Cressey):</b> <i>Pressure</i> (tekanan finansial/target), <i>Opportunity</i> (celah SPI lemah), <i>Rationalization</i> (pembenaran moral).<br><b>Fraud Diamond (+ <i>Capability</i>):</b> posisi wewenang/kecerdikan teknis menembus sistem.<br><b>Fraud Pentagon (+ <i>Arrogance/Ego</i>):</b> rasa kebal aturan karena jabatan. <i>Pencegahan paling efektif di tangan organisasi = memutus Opportunity via pemisahan fungsi &amp; digitalisasi transparan!</i></td></tr>'
          + '<tr><td><b>ACFE Fraud Tree (3 Cabang Utama)</b></td><td>1. <b>Corruption:</b> suap/<i>kickback</i>, benturan kepentingan PBJ (mengatur spek mengarah ke 1 merek/perusahaan terafiliasi), pemerasan.<br>2. <b>Asset Misappropriation:</b> pencurian kas, <i>skimming</i> (mengambil uang sebelum masuk pembukuan), <i>lapping</i> (menutup penggelapan kas/piutang lama dengan setoran berikutnya), <i>billing scheme</i> (tagihan vendor fiktif/perjalanan dinas ganda).<br>3. <b>Fraudulent Statements:</b> memoles angka laporan keuangan/capaian kinerja (mengakui belanja fiktif atau memundurkan tanggal BAST akhir Desember).</td></tr>'
          + '<tr><td><b>Audit Investigatif, TABK Benford &amp; PKKN</b></td><td>Berbeda dari audit reguler yang menguji kelayakan kewajaran umum, <b>Audit Investigatif</b> diarahkan dengan asas <i>praduga tak bersalah</i> &amp; pembuktian sistematis atas penyimpangan berindikasi pidana (wawancara kognitif <b>PEACE</b>, penelusuran aliran dana / <i>follow the money</i>, cek fisik forensik). Pada analisis TABK ratusan ribu kuitansi, <b>Benford\'s Law</b> mendeteksi angka rekayasa manusia (yang cenderung sering memalsu digit awal 5/6/7 dan menghindari angka 1, padahal secara alamiah digit 1 muncul ~30,1%!) serta uji duplikasi/celah (<i>duplicates &amp; gaps test</i>) nomor faktur. Pada <b>PKKN</b>, penghitungan kerugian negara memakai prinsip <b>actual loss</b>—<i>total loss</i> jika proyek 100% fiktif, atau selisih kekurangan volume/mutu riil.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Pengawasan Keuangan Negara/Daerah, PBJ Strategis, SAKIP & Dana Desa (Siskeudes–Siswaskeudes)',
        fam: ['aud62-keuangan-pbj-desa'],
        html: '<p>Lingkup substansi keuangan pemerintah yang terus muncul pada paket soal CAT SKB Auditor:</p>'
          + '<ul>'
          + '<li><b>Trilogi UU Keuangan Negara:</b> <b>UU 17/2003</b> (keuangan negara, APBN/APBD, fungsi otorisasi-perencanaan-pengawasan), <b>UU 1/2004</b> (perbendaharaan negara, mekanisme UP/GU/TU/LS, penyelesaian kerugian negara oleh TPTGR dalam 60 hari/sanksi ganti rugi), dan <b>UU 15/2004</b> (pemeriksaan BPK &amp; tindak lanjut 60 hari), plus <b>UU 1/2022 HKPD</b> (hubungan keuangan pusat-daerah).</li>'
          + '<li><b>Evaluasi AKIP / SAKIP (Perpres No. 29 Tahun 2014):</b> Menilai keselarasan perencanaan kinerja (RPJMD/Renstra/IKU/PK) → pengukuran kinerja → pelaporan (LKjIP) → evaluasi kinerja, agar anggaran benar-benar menghasilkan <b><i>outcome</i> nyata</b>, bukan sekadar serapan anggaran habis akhir tahun.</li>'
          + '<li><b>Angka Kunci Probity &amp; Pembaruan PBJ (Perpres 16/2018 jo. Perpres 12/2021 jo. Perpres No. 46 Tahun 2025):</b><br>• Pengadaan Langsung Barang/Konstruksi/JL <b>≤ Rp200 juta</b>; Jasa Konsultansi <b>≤ Rp100 juta</b> (di atas itu Tender / Seleksi).<br>• Total <b>HPS bersifat TERBUKA</b> (rincian harga satuan rahasia); penawaran menang <b>&lt; 80% HPS</b> wajib menyerahkan Jaminan Pelaksanaan <b>5% dari TOTAL HPS</b>!<br>• Batas <b>Adendum tambah nilai kontrak (CCO)</b> maksimal <b>+10%</b> nilai awal kontrak; Denda keterlambatan = <b>1 permil (0,1%) per hari</b> sebelum PPN.<br>• <b>Pembaruan Perpres No. 46 Tahun 2025 (30 April 2025):</b> menegaskan pergeseran dari prosedural ke <b>orientasi hasil (<i>outcomes &amp; value for money</i>)</b>, penguatan kompetensi PPK sesuai tipologi paket &amp; peran PA/KPA, kewenangan <b>diskresi pengadaan</b> mengatasi kekosongan/stagnasi layanan, percepatan <b>e-Purchasing Katalog Elektronik</b>, serta syarat jaminan yang bersifat <b><i>unconditional</i> (tanpa syarat)</b> agar mudah dicairkan saat wanprestasi.<br>• Afirmasi PDN/UMK: minimal <b>40% anggaran belanja barang/jasa</b> untuk UMK-Koperasi PDN; wajib beli PDN bila <b>TKDN + BMP ≥ 40%</b>.</li>'
          + '<li><b>Pengawasan Dana Transfer Daerah (DAK Fisik/DBH) &amp; BLUD:</b> APIP/BPKP menguji ketepatan salur, kecukupan dokumen syarat salur di aplikasi OM-SPAN, serta pengelolaan kas fleksibel <b>BLUD</b> agar tetap tunduk pada Rencana Bisnis dan Anggaran (RBA), tarif layanan sah, dan pelaporan akuntansi SAP.</li>'
          + '<li><b>Pengawasan Keuangan Desa:</b> Tata kelola desa berbasis <b>Permendagri 20/2018</b> dioperasikan lewat aplikasi <b>Siskeudes</b>, sementara pengawasan APIP/BPKP memakai aplikasi <b>Siswaskeudes</b> untuk mendeteksi <i>red flags</i> pengadaan fiktif desa, penyimpangan pajak Bendahara Desa, serta proyek fisik tanpa swakelola padat karya semestinya.</li>'
          + '</ul>'
      }
    ],
    tips: [
      '<b>Model Risiko Audit:</b> jika <code>CR</code> tinggi (SPI lemah), turunkan <code>DR</code> dengan memperbanyak sampel &amp; konfirmasi eksternal langsung.',
      '<b>Vouching</b> (Buku → Bukti sumber) menguji <i>Keterjadian/Eksistensi</i>; <b>Tracing</b> (Bukti sumber → Buku) menguji <i>Kelengkapan</i>.',
      '<b>Fraud Tree (ACFE):</b> <i>Skimming</i> = uang dicuri sebelum dicatat; <i>Lapping</i> = gali lubang tutup lubang setoran kas/piutang.',
      '<b>Angka Mati PBJ:</b> Jasa Konsultansi PL ≤ <b>100 jt</b>; Barang/Konstruksi PL ≤ <b>200 jt</b>; penawaran &lt; 80% HPS → Jaminan <b>5% total HPS</b>; Addendum maks <b>+10%</b>.'
    ]
  });

  /* ==================== MODUL 3: WAWANCARA KOMPETENSI, PSIKOTES & SJT BPKP ==================== */
  M.push({
    id: 'aud-bpkp-wawancara-psikotes-v62',
    group: 'SKB',
    skbCategory: 'AUDITOR',
    title: 'Sukses SKB Tambahan BPKP: Wawancara Kompetensi (STAR), SJT & Psikotes Auditor',
    summary: 'Strategi khusus menghadapi SKB Tambahan BPKP: pertanyaan khas pewawancara BPKP (motivasi, tupoksi auditor Presiden, penempatan nasional, dilema integritas), metode STAR berdasar PermenPANRB 38/2017, serta taktik EPPS/PAPI Kostick/Kraepelin & SJT.',
    buckets: ['SKB_AUDITOR'],
    subs: ['Wawancara Kompetensi STAR BPKP', 'Psikotes & SJT Auditor'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Membedah Wawancara Kompetensi & Teknis BPKP: Metode STAR & 9 Kompetensi PermenPANRB 38/2017',
        fam: ['aud62-sjt-wawancara'],
        html: '<p>Tim pewawancara SKB Tambahan BPKP lazimnya menggabungkan <b>psikolog/asesor</b> dan <b>auditor senior/pejabat struktural</b>. Mereka tidak hanya menanyakan hafalan, melainkan menguji ketangguhan mental dan kesesuaian karakter Anda terhadap nilai BPKP (<b>PIONIR</b>: Profesional, Integritas, Orientasi Pengguna, Nurani &amp; Akal Sehat, Independen, Responsif):</p>'
          + '<table class="table table-sm"><thead><tr><th>Pola Pertanyaan Wajib Pewawancara BPKP</th><th>Jawaban Lemah (Dihindari)</th><th>Kerangka Jawaban Tajam &amp; Tepat Sasaran</th></tr></thead><tbody>'
          + '<tr><td><b>1. "Mengapa memilih BPKP, apa bedanya dengan BPK/Inspektorat, dan siapkah ditempatkan di Perwakilan daerah terpencil?"</b></td><td>"Karena gaji/tukin BPKP bagus; tugasnya menangkap koruptor sama seperti KPK/BPK; siap ditempatkan di mana saja asal kota besar."</td><td>Tekankan mandat strategis <b>Perpres 192/2014</b> (auditor intern langsung di bawah Presiden yang mengawal efektivitas pembangunan nasional via <i>assurance + consulting</i> + pembinaan SPIP/JFA seluruh KL/Pemda). Tegaskan kesiapan penuh ditempatkan di <b>seluruh Perwakilan BPKP RI</b> dan buktikan fleksibilitas mobilitas Anda dari pengalaman organisasi/kerja sebelumnya.</td></tr>'
          + '<tr><td><b>2. "Jika saat audit di daerah terpencil atasan tim atau kepala dinas mengajak berkompromi menyembunyikan temuan fisik demi alasan kemanusiaan/kondusivitas, sikap Anda?"</b></td><td>"Saya akan menolak marah-marah dan mempublikasikannya langsung ke media sosial agar semua tahu."</td><td>Pegang prinsip <b>Integritas &amp; Objektivitas SAIPI</b> secara tenang dan terstruktur: (a) verifikasi bukti faktual dan catat jujur di <b>KKA</b>, (b) tolak tegas gratifikasi/intervensi secara profesional tanpa konfrontasi emosional, (c) komunikasikan dan eskalasikan berjenjang ke <b>Pengendali Teknis/Pengendali Mutu/Kepala Perwakilan</b> serta Unit Pengendalian Gratifikasi (UPG) jika berupa tekanan tidak sah.</td></tr>'
          + '<tr><td><b>3. "Bagaimana latar belakang ilmu Anda (Akuntansi/Manajemen/TI/Hukum/Sipil) membantu tugas Auditor Ahli Pertama?"</b></td><td>Menjawab normatif tanpa menyambungkannya ke audit pemerintahan.</td><td>Sambungkan persis ke metode pengawasan BPKP: misalnya <b>Akuntansi/Keuangan</b> untuk reviu LKPD/analisis aset/PKKN; <b>TI</b> untuk audit SPBE &amp; <b>TABK (CAATs)</b> analisis transaksi raksasa; <b>Teknik Sipil</b> untuk pemeriksaan mutu &amp; volume konstruksi fisik; <b>Manajemen/Hukum</b> untuk <b>Audit Kinerja 3E</b>, evaluasi SAKIP, &amp; pembuktian unsur pelanggaran regulasi PBJ.</td></tr>'
          + '<tr><td><b>4. Pertanyaan Perilaku 8+1 Kompetensi ASN (PermenPANRB 38/2017)</b></td><td>Menceritakan "biasanya saya orangnya..." (hipotesis tanpa cerita nyata).</td><td>Gunakan selalu <b>STAR Spesifik</b> (1–2 menit): <b><i>S</i>ituation</b> (konteks nyata konflik/tenggat/tekanan integritas), <b><i>T</i>ask</b> (tanggung jawab spesifik Anda), <b><i>A</i>ction</b> (langkah konkret berbasis bukti/analisis Anda — bukan "kami"), <b><i>R</i>esult</b> (hasil terukur + pembelajaran perbaikan sistem).</td></tr>'
          + '<tr><td><b>5. Pertanyaan Jebakan Psikolog: "Apa kelemahan terbesar Anda &amp; kegagalan terakhir Anda?"</b></td><td>"Saya terlalu perfeksionis/rajin kerja" (klise), "Saya tidak punya kelemahan", atau jujur menyebut "Saya ceroboh dan susah hitung angka" (fatal bagi auditor!).</td><td>Pilih <b>satu kelemahan non-kritis yang nyata</b> (misal <i>dulu lambat mempresentasikan temuan teknis secara singkat ke audiens non-keuangan</i>), lalu tunjukkan <b>sistem kontrol perbaikan terukur</b> yang sudah berhasil Anda bangun (pakai ringkasan eksekutif 1 halaman &amp; tabel visual) sehingga masalah tersebut kini terkendali.</td></tr>'
          + '<tr><td><b>6. Intervensi Tekanan Politik/DPRD di Daerah</b></td><td>Membentak atau diam pasif menghapus temuan atas nama harmoni.</td><td>Pegang bukti <b>KKA dan kriteria hukum</b>, tolak perubahan temuan tak berbukti lewat jalur konsultasi Pengendali Teknis/Kepala Perwakilan BPKP, dan tetap hormat menjelaskan mekanisme klarifikasi Exit Meeting resmi.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Strategi Psikotes (EPPS, PAPI Kostick, Kraepelin/Pauli, Klerikal KKA & Wartegg) BPKP',
        fam: ['aud62-psikotes-sjt'],
        html: '<p>Selain TPA verbal–numerik–spasial, asesmen psikologi BPKP (berbobot sekitar <b>40% dari total porsi SKB</b> dengan standar kelulusan ketat) mengukur konsistensi kepribadian kerja dan ketelitian detail Anda sebagai calon auditor lapangan:</p>'
          + '<ul>'
          + '<li><b>Profil Inventori Kepribadian (EPPS / PAPI Kostick) Auditor Ideal:</b> Jangan memilih jawaban asal bertolak belakang antarpernyataan yang mirip (ada skala pengukur konsistensi!). Tunjukkan profil konsisten yang tinggi pada <b>ketelitian &amp; keteraturan kerja</b> (<i>order/detail</i>), <b>analisis berbasis data</b>, <b>ketekunan menuntaskan tugas di bawah tekanan</b> (<i>endurance/achievement</i>), dan <b>keseimbangan kerja sama tim</b> (karena audit dilakukan dalam Tim: Anggota → Ketua Tim → Pengendali Teknis → Dalmut), sambil menghindari pernyataan ekstrem suka memerintah otoriter atau menghindar dari tanggung jawab.</li>'
          + '<li><b>Tes Konsentrasi Kraepelin / Pauli &amp; Klerikal KKA:</b> Pada Kraepelin, jaga <b>ritme tetap/stabil hingga cenderung naik pelan</b> tanpa ngebut habis lalu anjlok di tengah. Pada tes klerikal audit (<i>clerical checking</i>), bandingkan nomor SPM/SP2D/akun/desimal rupiah secara <b>digit demi digit dari kanan/desimal</b> agar tidak terkecoh transposisi angka (misal <code>84.560.000</code> vs <code>84.650.000</code>).</li>'
          + '<li><b>Tes Grafis (Wartegg, DAP/BAUM):</b> Gambar garis tegas-bersih tanpa ragu berulang (tidak tipis patah-patah maupun menebal kasar gelap), selesaikan semua kotak seimbang (bukan menyisakan kotak kosong), dan tunjukkan struktur logis-adaptif.</li>'
          + '<li><b>Pola Menjawab Situational Judgment Test (SJT) BPKP:</b> Ketika dihadapkan pada dilema penugasan audit, jawaban terbaik selalu memadukan <b>verifikasi bukti KKA</b>, <b>komunikasi profesional berjenjang ke Ketua Tim/Dalnis</b>, dan <b>kerahasiaan data sebelum LHA final</b>.</li>'
          + '</ul>'
          + '<div class="callout"><b>🎙️ Latih Suara, Kraepelin &amp; Profil Auditor Sekarang:</b> Buka menu <b>SKB → Lab Non-CAT</b> untuk mencoba timer wawancara BPKP, Kraepelin interaktif, dan cek profil EPPS!</div>'
      }
    ],
    tips: [
      'Jawab wawancara BPKP dengan kerangka <b>STAR konkret</b> — sebutkan tindakan pribadi ("Saya melakukan..."), bukan sekadar "biasanya tim kami".',
      'Kuasai nilai inti &amp; mandat BPKP: <b>Perpres 192/2014 (Auditor Presiden)</b>, <i>Assurance + Consulting</i>, dan kesiapan penempatan seluruh Perwakilan RI.',
      'Pada <b>EPPS/PAPI</b>: jaga konsistensi pada profil teliti, analitis, tahan tekanan, dan kolaboratif dalam struktur tim audit.',
      'Pada <b>Kraepelin/Pauli</b>: grafik stabil-menanjak dengan minim salah jauh lebih disukai ketimbang cepat di awal lalu jatuh drastis.',
      'Pada <b>SJT Auditor</b>: utamakan verifikasi KKA berbasis bukti, konsultasi berjenjang ke Ketua Tim/Dalnis, dan jaga kerahasiaan dokumen pengawasan.'
    ]
  });
})();
