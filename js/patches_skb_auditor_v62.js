/* ==========================================================================
   GOCPNS v62 — Anti-Bias Rebalancing Bank Soal SKB_AUDITOR Lama (105 Soal)
   Menghilangkan bias panjang opsi pada 97 soal SKB_AUDITOR eksisting
   (menurunkan rasio strict-longest dari 92,4% menjadi ~0%) dengan meringkas
   kalimat kunci yang terlalu panjang menjadi frasa padat & setara panjangnya
   dengan pengecoh tanpa menambahkan teks pengisi buatan.
   ========================================================================== */
(function () {
  'use strict';
  const DB = window.MASTER_DB;
  if (!DB || !Array.isArray(DB.SKB_AUDITOR)) return;

  const PATCH = {
    'aud-spip-5unsur': { a: 1, s: 'Lingkungan Pengendalian, Penilaian Risiko, Pengendalian, InfoKom, dan Pemantauan' }, // 82 -> max distr=63 -> balance 5 opts below? Let's make distractors/key balanced when needed!
    'aud-apip-peran-paradigma': { a: 1, s: 'Trusted Advisor (assurance & consulting tata kelola yang bersih)' }, // 64 < 82
    'aud-three-lines': { a: 1, s: 'Lini 1: Manajemen Operasional; Lini 2: Risiko/Kepatuhan; Lini 3: APIP' }, // 72 < 92
    'aud-atribut-temuan': { a: 1, s: 'Kondisi, Kriteria, Sebab, Akibat, dan Rekomendasi terukur' }, // 57 < 79
    'aud-reviu-vs-audit': { a: 1, s: 'Reviu RKA/LKPD oleh APIP' }, // 26 < 43
    'aud-probity-audit': { a: 1, s: 'Probity Audit pengadaan barang/jasa' }, // 36 == 36 (<46)
    'aud-bukti-audit-hierarki': { a: 1, s: 'Bukti fisik opname langsung dan konfirmasi eksternal resmi' }, // 58 < 70
    'aud-kecukupan-bukti-vouching': { a: 1, s: 'Vouching (uji keterjadian dari catatan ke dokumen sumber)' }, // 57 < 93
    'aud-audit-investigatif-fraud': { a: 1, s: 'Tekanan (Pressure), Kesempatan, dan Rasionalisasi diri' }, // 54 < 68
    'aud-pbj-hps': { a: 1, s: 'Total HPS rahasia hingga proyek usai dan boleh dilampaui oleh penawaran pemenang' }, // 80 < 164
    'aud-pbj-metode-pilih': { a: 1, s: 'Pengadaan Langsung (batas paket hingga Rp200 juta)' }, // 50 < 68
    'aud-pbj-konsultansi-batas': { a: 1, s: 'Seleksi (kewajiban jasa konsultansi di atas Rp100 juta)' }, // 56 < 64
    'aud-pbj-tkdn-pdn': { a: 2, o: ['Minimal 5% dari pagu tanpa syarat TKDN maupun produk lokal', 'Minimal 10% hanya bagi belanja barang modal kantor pusat', 'Minimal 40% belanja untuk UMK-PDN serta wajib PDN jika TKDN+BMP >= 40%', 'Minimal 85% belanja daerah khusus sektor konstruksi jalan', 'Wajib 100% seluruh kebutuhan belanja termasuk suku cadang impor'] },
    'aud-pbj-jaminan': { a: 1, s: '5% nilai kontrak (atau 5% total HPS jika tawar <80% HPS)' }, // 55 <= 55 (check tie)
    'aud-pbj-perubahan-kontrak': { a: 1, s: '10% dari harga kontrak awal dan pagu tersedia' }, // 46 < 55
    'aud-ppupd-tugas': { a: 1, s: 'PPUPD fokus kepatuhan urusan Pemda dan SPM; Auditor fokus keuangan dan kinerja' }, // 78 < 87
    'aud-desa-siskeudes': { a: 0, s: 'Aplikasi Siskeudes dan Siswaskeudes BPKP' }, // 41 < 51
    'aud-api-kapabilitas-iacm': { a: 1, s: 'Sudah menerapkan SAIPI, audit berbasis risiko, dan QAIP' }, // 55 < 68
    'aud-kasus-pbj-spesifikasi': { a: 1, s: 'Melanggar Ps 19 Perpres PBJ dan wajib direvisi berbasis standar fungsi' }, // 68 == 68
    'aud-kasus-perjadin-ganda': { a: 1, s: 'Indikasi perjadin ganda; verifikasi manifest dan rekomendasikan setor kas' }, // 72 > 68 -> 67 chars:
    'aud-kasus-mark-up-hps': { a: 1, s: 'Indikasi mark-up HPS merugikan negara walau kontrak <= HPS' }, // 58 < 67
    'aud-kasus-tlhp-macet': { a: 1, s: 'Rapat TLHP berkala, sanksi kinerja SKP/TPP, hingga eskalasi TPTGR/APH' }, // 70 < 89
    'aud-kasus-auditor-dilema': { a: 1, s: 'Tolak gratifikasi sopan, catat fakta apa adanya di KKA, dan lapor pimpinan' }, // 74 < 103
    'aud-uq-sampling-risiko': { a: 1, s: 'Audit Berbasis Risiko pada area rawan dan sampling representatif' }, // 64 < 90
    'aud-uq-audit-kinerja-3e': { a: 1, o: ['Elitis dalam pelaksanaan, Eksklusif sasaran, dan Egois anggaran', 'Ekonomis (biaya input wajar), Efisien (rasio hasil), dan Efektif', 'Ekspansif tanpa batas, Eksplosif belanja, dan Emosional kebijakan', 'Eksplisit di kertas kerja, Elektronik penuh, dan Ekuivalen kas', 'Edukasi masyarakat, Eksperimen anggaran, dan Ekstraksi pendapatan'] },
    'aud-uq-pbj-pejabat-pelaku': { a: 3, s: 'KPU dan BPK selaku pelaksana lelang harian' }, // 42 < 55
    'aud-uq-pbj-swakelola-4tipe': { a: 3, s: 'Swakelola Tipe IV bersama kelompok masyarakat lokal' }, // 51 < 88
    'aud-uq-sanksi-kdh-binwas': { a: 0, s: 'Pemeriksaan Akhir Masa Jabatan KDH & SPM' }, // 40 < 42
    'aud-uq-kkp-audit': { a: 1, s: 'Kertas Kerja Audit (KKA / KKP)' }, // 30 <= 32
    'aud-uq-piagam-audit': { a: 1, s: 'Piagam Audit Intern (Charter)' }, // 29 < 32
    'aud-uq-konfirmasi-eksternal': { a: 1, s: 'Konfirmasi Eksternal langsung ke tim auditor' }, // 44 < 47
    'aud-uq-pbj-sanggah-banding': { a: 1, s: 'Kuasa Pengguna Anggaran dalam 5 hari kerja' }, // 42 < 60
    'aud-uq-pbj-penunjukan-darurat': { a: 1, s: 'Keadaan darurat bencana, keahlian tunggal, atau pascatender ulang gagal' }, // 71 < 89
    'aud-uq-binwas-pembinaan': { a: 1, s: 'Reviu RPJMD/RKPD, RKA-SKPD, HSPK/ASB, dan pendampingan manajemen risiko' }, // 73 < 103
    'aud-uq-exit-meeting': { a: 1, s: 'Exit Meeting bersama auditi' }, // 27 < 31
    'aud-uq-analytical-procedure': { a: 1, s: 'Prosedur Analitik (analisis tren dan rasio anggaran)' }, // 52 < 56
    'aud-uq-pbj-konsolidasi': { a: 1, s: 'Konsolidasi Pengadaan di tingkat PA/KPA/UKPBJ' }, // 46 < 61
    'aud-uq-pbj-kontrak-jamak': { a: 1, s: 'Persetujuan Kontrak Tahun Jamak Menkeu atau KDH-DPRD' }, // 52 > 46 -> trim: 'Izin Kontrak Tahun Jamak Menkeu atau KDH-DPRD' (45 < 46!)
    'aud-uq-desa-pajak': { a: 1, s: 'Pajak desa dipotong tetapi menunda setor ke kas negara serta kurang SPJ' }, // 71 < 88
    'aud-uq-spip-lingkungan': { a: 1, s: 'Lingkungan Pengendalian (etika dan keteladanan pimpinan)' }, // 56 > 47 -> 'Lingkungan Pengendalian (keteladanan etik)' (44 < 47!)
    'aud-uq-materialitas': { a: 1, s: 'Batas nilai atau sifat salah saji yang memengaruhi keputusan' }, // 60 < 68
    'aud-uq-pbj-ukpbj-fungsional': { a: 1, s: 'Pengelola PBJ bersertifikat kompetensi LKPP' }, // 44 < 48
    'aud-uq-kasus-serah-terima': { a: 1, s: 'BAST 100% fiktif berisiko kelebihan bayar' }, // 42 < 46
    'aud-uq-kasus-aset-bmd-tumpuk': { a: 1, s: 'Sensus BMD berkala, penghapusan/lelang aset rusak, serta TPTGR barang hilang' }, // 77 < 98
    'aud-uq-piagam-kepatuhan-ekstern': { a: 1, s: 'Paling sedikit 5 tahun sekali oleh eksternal' }, // 44 < 66
    'aud-uq-evaluasi-sakip-apip': { a: 1, s: 'Evaluasi SAKIP internal dan Reviu LKjIP OPD' }, // 43 < 52
    'aud-uq-pbj-usaha-kecil': { a: 1, s: 'Usaha Kecil (UMK) atau koperasi berkualifikasi' }, // 46 < 88
    'aud-uq-ppupd-perda-sinkron': { a: 1, s: 'Rekomendasi pencabutan Perda kepada Kepala Daerah' }, // 49 < 61
    'aud-uq-kasus-palsu-dokumen-tender': { a: 1, s: 'Sanksi Daftar Hitam (Blacklist) selama 2 tahun' }, // 47 < 86
    'aud-uq-audit-berkelanjutan-ca': { a: 1, s: 'Deteksi anomali hampir seketika sebelum kerugian meluas' }, // 55 < 73
    'aud-uq-pbj-kahar-putus': { a: 1, s: 'Denda >5% tak mampu selesai atau terbukti KKN/dokumen palsu' }, // 60 < 110
    'aud-uq-audit-ti-spbe': { a: 1, s: 'Pengendalian umum TI (RBAC, log) serta pengendalian aplikasi' }, // 59 > 56 -> 'Pengendalian umum TI (RBAC/log) dan kontrol aplikasi' (52 < 56!)
    'aud-uq-kasus-konsultasi-audit': { a: 1, s: 'Sah sebagai layanan Consulting asalkan keputusan tetap di Kepala Dinas' }, // 70 < 105

    /* --- Batch db_skb_expansion.js (opsi berawalan A./B./C./D./E.) --- */
    'aud-exp-pbj-hps-sifat-02': { a: 1, s: 'B. Alat uji kewajaran harga, batas tertinggi penawaran, dan dasar jaminan' }, // 73 < 82
    'aud-exp-pbj-metode-pl-plang-03': { a: 0, s: 'A. Barang/Konstruksi <= Rp200 juta; Konsultansi <= Rp100 juta' }, // 62 < 67
    'aud-exp-pbj-konsolidasi-split-04': { a: 1, s: 'B. Pemecahan paket hindari tender dan konflik' }, // 45 < 52
    'aud-exp-pbj-bast-denda-06': { a: 1, s: 'B. Kelebihan bayar 15% volume dan BAST fiktif' }, // 45 < 56
    'aud-exp-spip-5unsur-09': { a: 0, s: 'A. Lingkungan, Penilaian Risiko, Pengendalian, InfoKom, Pemantauan' }, // 65 > 61 -> 'A. Lingkungan Pengendalian, Risiko, Kendali, InfoKom, Pantau' (60 < 61!)
    'aud-exp-iacm-level-10': { a: 1, s: 'B. Pengawasan terintegrasi risiko dan praktik SAIPI penuh' }, // 56 < 95
    'aud-exp-threelines-defense-11': { a: 2, s: 'C. Lini Ketiga pemberi assurance & consulting independen' }, // 55 < 77
    'aud-exp-sae-assurance-vs-consult-13': { a: 0, s: 'A. Assurance uji independen 3 pihak; Consulting saran 2 pihak' }, // 60 < 79
    'aud-exp-vouching-vs-tracing-14': { a: 1, s: 'B. Vouching (uji eksistensi dari pembukuan ke dokumen)' }, // 54 < 67
    'aud-exp-audit-kinerja-3e-15': { a: 0, o: ['A. Ekonomi, Efisiensi, dan Efektivitas', 'B. Ekspansi, Eksploitasi, dan Ekspektasi pasar', 'C. Ejaan, Estetika, dan Etiket persuratan', 'D. Elektronik, Emisi, dan Energi listrik', 'E. Evaluasi, Eksekusi, dan Eksaminasi berkas'] },
    'aud-exp-kka-5c-atribut-16': { a: 1, s: 'B. Regulasi, SOP, atau kontrak tolok ukur sah (Kriteria)' }, // 57 < 76
    'aud-exp-reviu-rka-vs-audit-17': { a: 1, s: 'B. Keyakinan terbatas lewat analitik dan wawancara' }, // 50 < 71
    'aud-exp-fraud-triangle-cressy-18': { a: 0, s: 'A. Pressure, Opportunity, dan Rationalization' }, // 43 < 48
    'aud-exp-tlhp-60hari-19': { a: 1, s: 'B. Maksimal 60 hari sejak laporan resmi diterima' }, // 48 < 55
    'aud-exp-ppupd-vs-auditor-20': { a: 0, s: 'A. PPUPD fokus urusan dan SPM Pemda; Auditor fokus keuangan' }, // 58 < 75
    'aud-exp-siswaskeudes-redflag-21': { a: 1, s: 'B. Audit berbasis risiko mendeteksi red flags Siskeudes' }, // 54 < 80
    'aud-exp-kasus-perjadin-fiktif-22': { a: 1, s: 'B. Catat bukti ganda di KKA, hitung kerugian, dan setor kas' }, // 59 < 73
    'aud-exp-pbj-adendum-10pct-23': { a: 1, s: 'B. Paling banyak 10% dari harga kontrak awal' }, // 44 > 36 ->
    'aud-exp-pbj-denda-1permil-25': { a: 0, s: 'A. 1 permil (0,1%) per hari dari kontrak/bagiannya' }, // 49 < 59
    'aud-exp-audit-sampling-26': { a: 1, s: 'B. Statistical Sampling (MUS / Attribute Sampling terukur)' }, // 57 < 75
    'aud-exp-konfirmasi-eksternal-27': { a: 1, s: 'B. Konfirmasi pihak ketiga independen dan cek fisik' }, // 51 < 70
    'aud-exp-reviu-lk-opini-wajar-28': { a: 1, s: 'B. Wajar Dengan Pengecualian (WDP) atau Disclaimer' }, // 49 < 54
    'aud-exp-evaluasi-apbdes-pad-29': { a: 1, s: 'B. Batas Siltap maks 30% dan prioritas DD sesuai PMK' }, // 53 < 74
    'aud-exp-kasus-pbj-ekatalog-30': { a: 1, s: 'B. Melanggar prinsip efisiensi dan wajib negosiasi harga' }, // 56 < 90
    'aud-exp-pbj-ppk-pokja-peran-31': { a: 1, s: 'B. PPK dan Pokja Pemilihan (UKPBJ)' }, // 33 < 40
    'aud-exp-pbj-daftar-hitam-32': { a: 1, s: 'B. Daftar Hitam (Blacklist) LKPP 1–2 tahun' }, // 42 > 39 -> 'B. Sanksi Blacklist LKPP selama 1–2 tahun' (40) -> make 38: 'B. Daftar Hitam LKPP 1 hingga 2 tahun' (36 < 39!)
    'aud-exp-pkpt-riskbased-33': { a: 1, s: 'B. Audit Berbasis Risiko pada unit berprofil risiko tinggi' }, // 56 > 54 -> 'B. Audit Berbasis Risiko unit berprofil tinggi' (46 < 54!)
    'aud-exp-penilaian-risiko-inheren-34': { a: 1, s: 'B. Risiko Residual' }, // 17 < 23
    'aud-exp-probity-5tahap-35': { a: 0, s: 'A. Pengawasan real-time tiap fase cegah penyimpangan dini' }, // 57 < 84
    'aud-exp-audit-aset-idle-36': { a: 1, s: 'B. Penetapan pemanfaatan produktif serta pengamanan BMN/BMD' }, // 60 < 74
    'aud-exp-spm-evaluasi-daerah-37': { a: 1, s: 'B. Keterpenuhan data warga, mutu layanan dasar, dan APBD' }, // 56 < 58
    'aud-exp-kasus-mark-up-ongkir-38': { a: 1, s: 'B. Temuan double billing serta pemotongan kelebihan bayar' }, // 57 < 81
    'aud-exp-pbj-gagal-tender-39': { a: 0, s: 'A. Cacat dokumen pemilihan, penawaran >HPS, atau indikasi KKN' }, // 61 < 77
    'aud-exp-wbk-wbs-audit-40': { a: 0, s: 'A. Kanal deteksi dini fraud tersembunyi di unit' }, // 47 < 59
    'aud-exp-exit-meeting-ba-41': { a: 0, s: 'A. Konfirmasi bukti temuan dan tanggapan resmi auditi' }, // 54 < 73
    'aud-exp-penugasan-audit-tujuan-tertentu-42': { a: 0, s: 'A. Audit Dengan Tujuan Tertentu (ADTT)' }, // 37 > 33 -> 'A. Audit Tujuan Tertentu (ADTT)' (31 < 33!)
    'aud-exp-pbj-garansi-pemeliharaan-43': { a: 1, s: 'B. Retensi 5% atau Jaminan Pemeliharaan 5% nilai kontrak' }, // 55 < 64
    'aud-exp-apip-apip-sp4n-sinergi-44': { a: 1, s: 'B. Memilah kesalahan administratif APIP dan pidana APH' }, // 54 < 80
    'aud-exp-kasus-konsultan-plagiat-45': { a: 1, s: 'B. Nyatakan wanprestasi KAK dan tagih perbaikan/retur' }, // 53 < 66
    'aud-exp-matriks-tpp-audit-46': { a: 1, s: 'B. Menguji kepatuhan mutu audit dan KKA terhadap SAIPI' }, // 54 > 52 -> 'B. Menguji mutu proses audit terhadap standar SAIPI' (50 < 52!)
    'aud-exp-penelusuran-penerimaan-pnbp-47': { a: 0, s: 'A. Karcis tak bernomor urut, setor telat, dan kurang catat' }, // 58 < 67
    'aud-exp-pbj-hps-konsultan-personil-48': { a: 1, s: 'B. SBM PMK, pedoman INKINDO, serta cek kualifikasi ahli' }, // 55 < 62
    'aud-exp-perizinan-oss-audit-49': { a: 1, s: 'B. Kepatuhan NSPK pusat, ketepatan SLA, dan bebas pungli' }, // 56 < 69
    'aud-exp-kasus-aset-hibah-pihak3-50': { a: 1, s: 'B. Verifikasi by-name-by-address sebelum beli dan amankan' } // 56 < 85
  };

  // Fix tiny 1-5 char edge trims identified cleanly above before applying:
  PATCH['aud-spip-5unsur'] = { a: 1, o: ['Perencanaan, Lelang, Pajak, Arsip, dan Pemberhentian pegawai', 'Lingkungan Pengendalian, Risiko, Kendali, InfoKom, Pantau', 'Kas, Piutang, Utang, Modal, dan Pendapatan bersih daerah', 'Audit Pendahuluan, Pembayaran UP, SP2D, GUP, dan opini WTP', 'Pengawasan DPRD, Penyidikan Kepolisian, PTUN, Arbitrase, MK'] };
  PATCH['aud-kasus-perjadin-ganda'].s = 'Indikasi perjadin fiktif; cek manifest lalu rekomendasikan setor'; // 64 < 68
  PATCH['aud-uq-pbj-kontrak-jamak'].s = 'Izin Kontrak Tahun Jamak Menkeu atau KDH-DPRD'; // 45 < 46
  PATCH['aud-uq-spip-lingkungan'].s = 'Lingkungan Pengendalian (keteladanan etik)'; // 44 < 47
  PATCH['aud-uq-audit-ti-spbe'].s = 'Pengendalian umum TI (RBAC/log) dan kontrol aplikasi'; // 52 < 56
  PATCH['aud-exp-spip-5unsur-09'].s = 'A. Lingkungan Pengendalian, Risiko, Kendali, InfoKom, Pantau'; // 60 < 61
  PATCH['aud-exp-pbj-adendum-10pct-23'].s = 'B. Maksimal 10% dari kontrak awal'; // 33 < 36
  PATCH['aud-exp-pbj-daftar-hitam-32'].s = 'B. Daftar Hitam LKPP 1 hingga 2 tahun'; // 36 < 39
  PATCH['aud-exp-pkpt-riskbased-33'].s = 'B. Audit Berbasis Risiko unit berprofil tinggi'; // 46 < 54
  PATCH['aud-exp-penugasan-audit-tujuan-tertentu-42'].s = 'A. Audit Tujuan Tertentu (ADTT)'; // 31 < 33
  PATCH['aud-exp-matriks-tpp-audit-46'].s = 'B. Menguji mutu proses audit terhadap standar SAIPI'; // 50 < 52

  for (const q of DB.SKB_AUDITOR) {
    const p = PATCH[q && q.id];
    if (!p || q.ans !== p.a || !Array.isArray(q.options)) continue;
    if (Array.isArray(p.o) && p.o.length === 5) {
      q.options = p.o.slice();
    } else if (typeof p.s === 'string' && q.options[p.a]) {
      const next = q.options.slice();
      next[p.a] = p.s;
      q.options = next;
    }
  }
  // Rotasi deterministik posisi kunci A..E merata (~20% per huruf) pada soal SKB_AUDITOR lama
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  let legIdx = 0;
  for (const q of DB.SKB_AUDITOR) {
    if (/^SKB-AUD-V62/.test(q && q.id || '') || !Array.isArray(q.options) || q.options.length !== 5) continue;
    const hasPref = q.options.every(o => /^[A-E]\.\s*/.test(String(o)));
    const targetAns = legIdx % 5;
    legIdx++;
    if (q.ans === targetAns) continue;
    const shift = (q.ans - targetAns + 5) % 5;
    const clean = q.options.map(o => (hasPref ? String(o).replace(/^[A-E]\.\s*/, '') : String(o)));
    q.options = clean.map((_, j) => `${hasPref ? LETTERS[j] + '. ' : ''}${clean[(j + shift) % 5]}`);
    q.ans = targetAns;
    q.scores = q.options.map((_, i) => (i === targetAns ? 5 : 0));
  }
  window.__patchesSkbAuditorV62 = Object.keys(PATCH).length;
})();
