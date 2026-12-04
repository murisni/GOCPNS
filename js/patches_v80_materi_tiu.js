/* ==========================================================================
   PATCHES v80 — PENYELARASAN MATERI PASAL/REGULASI + MODUL 6 POLA TIU INSTAGRAM
   Dimuat SETELAH js/patches_hots_align_v78.js dan BEFORE js/dedupe_v35.js.
   1. Menjamin materi Garuda Pancasila & seluruh step TWK/SKB benar-benar
      mengajarkan setiap Pasal UUD dan UU/PP/Perpres/Keppres sebelum diujikan.
   2. Memasukkan pasal-pasal dari soal HOTS TWK (seperti Pasal 10 UU 23/2014,
      Pasal 20A & 22D UUD, PP 66/1951, UU 24/2009, UU 13/2012, UU 11/2006,
      UU 21/2001, Keppres 126/2001, UU 14/2008, UU 25/2009, UU 23/2019, UU 27/2022)
      langsung ke dalam langkah materi terkait.
   3. Menambahkan 2 modul step-by-step flagship dari kisi-kisi 2 gambar IG:
      - tiu-6pola-deret-angka-v80 (7 langkah + tips)
      - tiu-6pola-soal-cerita-v80 (6 langkah + tips)
   ========================================================================== */
(function () {
  if (!window.MATERI || !window.MASTER_DB || window.__patchesV80Done) return;
  window.__patchesV80Done = 1;

  var M = window.MATERI;
  var db = window.MASTER_DB;
  var allQs = function () { return Object.values(db).flat(); };
  var byTopic = function (id) { return M.find(function (m) { return m.id === id; }); };
  var bySec = function (m, re) {
    return m && Array.isArray(m.sections) ? m.sections.find(function (s) { return re.test(s.title || ''); }) : null;
  };
  var tagQ = function (ids, fam) {
    var set = {};
    ids.forEach(function (id) { set[id] = true; });
    allQs().forEach(function (q) { if (set[q.id]) q.fam = fam; });
  };
  var appendHtml = function (sec, snippet) {
    if (!sec) return;
    if (String(sec.html || '').indexOf(snippet.slice(0, 48)) >= 0) return;
    sec.html = (sec.html || '') + snippet;
  };
  var addTip = function (m, tipText) {
    if (!m) return;
    if (!Array.isArray(m.tips)) m.tips = [];
    if (m.tips.indexOf(tipText) < 0) m.tips.push(tipText);
  };

  /* ========================================================================
     BAGIAN A: LAMBANG NEGARA GARUDA PANCASILA & PENYELARASAN PASAL HOTS TWK
     ======================================================================== */

  // 1. twk-pancasila-lengkap:
  //    - S2 Garuda Pancasila: jelaskan tuntas Pasal 35, 36, 36A, 36B, 36C UUD 1945,
  //      PP No. 66 Tahun 1951, dan UU No. 24 Tahun 2009 + jebakan Pasal 35A-35D.
  //    - S3 Makna Simbol Kelima Sila: pasang fam khusus agar soal tes murni tentang simbol perisai.
  //    - S12 Kedudukan Pancasila & tips: masukkan Pasal 2 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022.
  var tPancasila = byTopic('twk-pancasila-lengkap');
  if (tPancasila) {
    var pS2 = bySec(tPancasila, /Lambang Negara Garuda Pancasila/i);
    appendHtml(pS2,
      '<div class="callout">' +
        '<b>📜 Dasar Hukum &amp; Pasal Resmi Lambang Negara (Wajib Dipahami Sebelum Tes!):</b><br>' +
        '• <b>Pasal 36A UUD NRI Tahun 1945</b>: Lambang Negara ialah <b>Garuda Pancasila</b> dengan semboyan <b>Bhinneka Tunggal Ika</b>.<br>' +
        '• <b>Pasal 35, 36, 36B, dan 36C UUD NRI Tahun 1945</b> (rangkaian Bab XV Simbol Negara): Pasal 35 Bendera Negara Sang Merah Putih; Pasal 36 Bahasa Negara Bahasa Indonesia; Pasal 36B Lagu Kebangsaan Indonesia Raya; dan <b>Pasal 36C</b> mengatur ketentuan lanjutan diatur dengan undang-undang (<i>waspada jebakan "Pasal 35A–35D" yang tidak ada di UUD!</i>).<br>' +
        '• <b>PP No. 66 Tahun 1951</b>: Peraturan Pemerintah tentang Lambang Negara yang meresmikan rancangan <b>Sultan Hamid II</b> (sebelumnya disetujui Kabinet RIS 11 Februari 1950).<br>' +
        '• <b>UU No. 24 Tahun 2009</b> (tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan): mengatur penempatan resmi Garuda Pancasila serta larangan memakainya sebagai cap dagang/merek komersial atau merusak martabat lambang negara.' +
      '</div>'
    );

    var pS3 = bySec(tPancasila, /Makna Simbol Kelima Sila dalam Perisai/i);
    if (pS3) {
      pS3.fam = 'twk-pancasila-perisai-simbol';
      tagQ(['SKD-TWK-0106', 'SKD-TWK-N0121', 'SKD-TWK-0202', 'SKD-TWK-N0005'], 'twk-pancasila-perisai-simbol');
    }

    var pS12 = bySec(tPancasila, /Pancasila: Dasar Negara, Pandangan Hidup/i);
    appendHtml(pS12,
      '<div class="callout">' +
        '<b>Dasar Hukum Yuridis Pancasila:</b> Rumusan autentik Pancasila tercantum pada <b>Pembukaan UUD 1945 alinea ke-4</b> (diperkuat <b>TAP MPR XVIII/MPR/1998</b>). Secara hierarki perundang-undangan, <b>Pasal 2 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022</b> menegaskan bahwa <i>Pancasila merupakan sumber dari segala sumber hukum negara</i>.' +
      '</div>'
    );

    addTip(tPancasila, '<b>Dasar Hukum Simbol &amp; Pancasila:</b> Garuda Pancasila diatur dalam <b>Pasal 36A UUD 1945</b>, diresmikan lewat <b>PP No. 66 Tahun 1951</b>, dan diatur detail dalam <b>UU No. 24 Tahun 2009</b>; Pancasila sumber segala sumber hukum dimuat pada <b>Pasal 2 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022</b>.');
  }

  // 2. twk-nkri-lengkap:
  //    Perjelas S1 (Bentuk Negara, Lambang & Semboyan) + S2 (Hari Nusantara Keppres 126/2001) + tips.
  var tNkri = byTopic('twk-nkri-lengkap');
  if (tNkri) {
    var nS1 = bySec(tNkri, /Bentuk Negara, Lambang/i);
    appendHtml(nS1,
      '<div class="callout">' +
        '<b>📜 Rincian Pasal Kunci Langkah Ini:</b><br>' +
        '• <b>Pasal 1 ayat (1) UUD NRI 1945</b>: Negara Indonesia ialah <b>Negara Kesatuan, yang berbentuk Republik</b> (bentuk negara = kesatuan, bentuk pemerintahan = republik).<br>' +
        '• <b>Pasal 37 ayat (5)</b>: Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.<br>' +
        '• <b>Pasal 35–36C &amp; PP No. 66 Tahun 1951 &amp; UU No. 24 Tahun 2009</b>: 35 (Bendera Merah Putih), 36 (Bahasa Indonesia), <b>36A</b> (Lambang Negara Garuda Pancasila &amp; semboyan Bhinneka Tunggal Ika, diresmikan <b>PP 66/1951</b>), 36B (Lagu Kebangsaan Indonesia Raya), 36C (aturan UU 24/2009). <i>Jangan tertipu pengecoh "Pasal 35A–35D"!</i><br>' +
        '• <b>Keppres No. 126 Tahun 2001</b>: Menetapkan setiap tanggal <b>13 Desember</b> sebagai <b>Hari Nusantara</b> untuk mengenang Deklarasi Djuanda 1957.' +
      '</div>'
    );
    var nS2 = bySec(tNkri, /Batas Wilayah Laut Indonesia/i);
    appendHtml(nS2, '<p>Penetapan <b>13 Desember sebagai Hari Nusantara</b> diresmikan melalui <b>Keppres No. 126 Tahun 2001</b>.</p>');
    addTip(tNkri, '<b>Pasal &amp; Regulasi Kunci:</b> <b>Pasal 1 ayat (1)</b> NKRI kesatuan berbentuk republik; <b>Pasal 37 ayat (5)</b> bentuk NKRI tak dapat diubah; <b>Pasal 35–36C</b> simbol negara &amp; <b>UU 24/2009</b> / <b>PP 66/1951</b>; <b>Keppres 126/2001</b> Hari Nusantara (13 Desember).');
  }

  // 3. twk-uud-lengkap:
  //    Lengkapi S7 (Pasal 20A, 22D, 22E, 23, 23E), S12 (Tabel Keramat tambah 20A, 22D, 24A, 24B),
  //    S13 (Pasal 20A ayat 2 DPR), dan tips ringkas pasal HOTS.
  var tUud = byTopic('twk-uud-lengkap');
  if (tUud) {
    var uS7 = bySec(tUud, /DPR, DPD, Pemilu, BPK/i);
    appendHtml(uS7,
      '<div class="callout">' +
        '<b>📜 Pasal Lembaga Negara &amp; Pemilu (Wajib Kuasai Sebelum Tes):</b><br>' +
        '• <b>Pasal 20A ayat (2) UUD 1945 (Hak DPR):</b> <b>Hak Interpelasi</b> (meminta keterangan pemerintah mengenai kebijakan penting dan strategis), <b>Hak Angket</b> (penyelidikan pelaksanaan UU/kebijakan pemerintah yang diduga melanggar hukum), dan <b>Hak Menyatakan Pendapat</b>.<br>' +
        '• <b>Pasal 22D ayat (1)–(3) UUD 1945 (Kewenangan DPD — Bikameral Terbatas):</b> DPD berhak <b>mengajukan &amp; ikut membahas</b> RUU otonomi daerah, hubungan pusat–daerah, pemekaran, pengelolaan SDA, serta perimbangan keuangan pusat–daerah, dan mengawasi pelaksanaannya; namun DPD <b>tidak memiliki hak ikut mengesahkan/persetujuan bersama</b> atas RUU (wewenang pengesahan Tingkat II berada pada DPR dan Presiden sesuai Pasal 20).<br>' +
        '• <b>Pasal 22E ayat (1)–(5) UUD 1945 (Pemilu):</b> Pemilu dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil (<b>LUBER JURDIL</b>) setiap 5 tahun sekali oleh <b>KPU</b> yang bersifat nasional, tetap, dan mandiri.' +
      '</div>'
    );

    var uS12 = bySec(tUud, /Tabel Keramat Pasal UUD 1945/i);
    appendHtml(uS12,
      '<div class="callout">' +
        '<b>Tambahan Pasal HOTS BKN:</b> <b>Pasal 20A ayat (2)</b> (hak interpelasi, angket, menyatakan pendapat DPR) · ' +
        '<b>Pasal 22D</b> (DPD mengajukan, membahas, dan mengawasi RUU terkait daerah tanpa hak pengesahan akhir) · ' +
        '<b>Pasal 24A</b> (Mahkamah Agung mengadili kasasi &amp; menguji peraturan di bawah UU terhadap UU) · ' +
        '<b>Pasal 24B</b> (Komisi Yudisial mengusulkan pengangkatan hakim agung &amp; menjaga kehormatan/perilaku hakim).' +
      '</div>'
    );

    var uS13 = bySec(tUud, /Kewenangan Lembaga Negara/i);
    appendHtml(uS13,
      '<p><b>Hak Pengawasan DPR (Pasal 20A ayat 2 UUD 1945):</b> membedakan <b>Interpelasi</b> (minta keterangan kebijakan strategis), <b>Angket</b> (penyelidikan dugaan pelanggaran UU), dan <b>Menyatakan Pendapat</b> (atas kebijakan luar biasa atau dugaan pelanggaran Presiden/Wapres).</p>'
    );

    addTip(tUud, '<b>Rujukan Pasal HOTS:</b> <b>Pasal 1(2)</b> &amp; <b>Pasal 6A</b> pilpres langsung; <b>Pasal 5, 7, 13–15, 20</b> pembatasan Presiden &amp; legislasi (Amandemen I); <b>Pasal 18 &amp; 28A–28J</b> (Amandemen II); <b>Pasal 20A(2)</b> hak DPR; <b>Pasal 22D</b> DPD terbatas; <b>Pasal 22E</b> LUBER JURDIL; <b>Pasal 24A–24C</b> MA–KY–MK; <b>Pasal 37(5)</b> NKRI tetap.');
  }

  // 4. twk-sejarah-tanggal S2: tambah UU 14/2008 (KIP), UU 25/2009 (Yanlik), UU 37/2008 (Ombudsman)
  var tSej = byTopic('twk-sejarah-tanggal');
  if (tSej) {
    var sS2 = bySec(tSej, /Lembaga Antikorupsi & Penunjang/i);
    appendHtml(sS2,
      '<div class="callout">' +
        '<b>📜 Regulasi Keterbukaan &amp; Pelayanan Publik Era Reformasi:</b> ' +
        '<b>UU No. 14 Tahun 2008</b> (Keterbukaan Informasi Publik / KIP, dilaksanakan PPID &amp; Komisi Informasi untuk akses data pengadaan/anggaran), ' +
        '<b>UU No. 25 Tahun 2009</b> (Pelayanan Publik: standar pelayanan &amp; larangan diskriminasi/penundaan), dan ' +
        '<b>UU No. 37 Tahun 2008</b> (Ombudsman RI: pengawas eksternal maladministrasi layanan publik).' +
      '</div>'
    );
  }

  // 5. twk-bela-negara-lengkap S2: tambah UU No. 23 Tahun 2019 (PSDN)
  var tBela = byTopic('twk-bela-negara-lengkap');
  if (tBela) {
    var bS2 = bySec(tBela, /Komponen Pertahanan & Jenis Ancaman/i);
    appendHtml(bS2,
      '<p><b>Dasar Hukum Komponen &amp; Ancaman:</b> Klasifikasi komponen utama/cadangan/pendukung serta penanggulangan ancaman militer, ancaman nonmiliter (siber, hoaks SARA, <i>deepfake</i>), dan ancaman hibrida berlandaskan <b>UU No. 23 Tahun 2019</b> tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (UU PSDN).</p>'
    );
  }

  // 6. twk-integritas-lengkap:
  //    - S2 (KPK & SPIP PP 60/2008): ikat SKD-TWK-N0130 ke S2 agar tidak masuk ke S6!
  //    - S6 (Perbedaan Mutlak Gratifikasi vs Suap vs Pemerasan): sebut UU 31/1999 jo. UU 20/2001 & Pasal 12B-12C.
  var tInteg = byTopic('twk-integritas-lengkap');
  if (tInteg) {
    var iS2 = bySec(tInteg, /KPK: 9 Nilai Integritas/i);
    if (iS2) {
      iS2.fam = 'twk-integ-kpk-spip';
      tagQ(['SKD-TWK-N0130'], 'twk-integ-kpk-spip');
    }
    var iS6 = bySec(tInteg, /Perbedaan Mutlak: Gratifikasi vs Suap vs Pemerasan/i);
    appendHtml(iS6,
      '<p><b>Dasar Hukum Resmi:</b> Pembeda suap (Pasal 5 &amp; 12), pemerasan jabatan (Pasal 12 huruf e), serta gratifikasi dan wajib lapor ≤ 30 hari kerja ke KPK (Pasal 12B &amp; Pasal 12C) diatur dalam <b>UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001</b> tentang Pemberantasan Tindak Pidana Korupsi.</p>'
    );
    addTip(tInteg, '<b>Rujukan Wajib Hafal:</b> <b>Pasal 12B &amp; Pasal 12C UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001</b> mewajibkan penerima gratifikasi melapor ke KPK/UPG maksimal <b>30 hari kerja</b> agar terbebas dari ancaman pidana.');
  }

  // 7. twk-otda-hierarki S1 & twk-kasus-hots-v38 S4:
  //    Pasal 10 UU 23/2014 (6 urusan absolut), UU Desa 6/2014 jo. 3/2024, serta UU DIY 13/2012, Aceh 11/2006, Papua 21/2001, DKI 29/2007.
  var tOtda = byTopic('twk-otda-hierarki');
  if (tOtda) {
    var oS1 = bySec(tOtda, /Urusan Pemerintahan \(UU 23\/2014\)/i);
    if (oS1) {
      oS1.fam = 'twk-otda-khusus';
      appendHtml(oS1,
        '<div class="callout">' +
          '<b>📜 Pasal Kunci Urusan &amp; Otonomi Khusus (Wajib Dikuasai):</b><br>' +
          '• <b>Pasal 10 ayat (1) UU 23/2014</b>: menetapkan <b>6 urusan pemerintahan absolut</b> Pemerintah Pusat (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter &amp; fiskal nasional, Agama — P-P-K-Y-M-A).<br>' +
          '• <b>UU Daerah Khusus/Istimewa</b>: <b>DI Yogyakarta</b> diatur <b>UU No. 13 Tahun 2012</b>; <b>Aceh</b> diatur <b>UU No. 11 Tahun 2006</b>; <b>Papua</b> diatur <b>UU No. 21 Tahun 2001</b> jo. UU No. 2 Tahun 2021; <b>DKI Jakarta</b> diatur <b>UU No. 29 Tahun 2007</b>; dan <b>Pemerintahan Desa &amp; Dana Desa</b> diatur <b>UU No. 6 Tahun 2014</b> jo. UU No. 3 Tahun 2024.' +
        '</div>'
      );
      tagQ(['SKD-TWK-0073', 'twk-hots-otda-urusan-08'], 'twk-otda-khusus');
    }
    addTip(tOtda, '<b>Pasal &amp; UU Otonomi:</b> <b>Pasal 18 UUD 1945</b> (otonomi seluas-luasnya) · <b>Pasal 10 UU No. 23 Tahun 2014</b> (6 urusan absolut) · <b>UU No. 13 Tahun 2012</b> (DIY), <b>UU No. 11 Tahun 2006</b> (Aceh), <b>UU No. 21 Tahun 2001</b> (Papua), <b>UU No. 6 Tahun 2014</b> (Desa).');
  }

  var tKasus38 = byTopic('twk-kasus-hots-v38');
  if (tKasus38) {
    var kS4 = bySec(tKasus38, /Checks and Balances, Hak DPR, dan Desentralisasi/i);
    appendHtml(kS4,
      '<div class="callout">' +
        '<b>📜 Dasar Pasal &amp; Undang-Undang Langkah Ini:</b> <b>Pasal 20A</b> (Hak Interpelasi &amp; Angket DPR), <b>Pasal 22</b> (Perppu), <b>Pasal 24C</b> (Uji materi UU oleh MK), <b>Pasal 28J</b> (pembatasan HAM dengan UU), <b>Pasal 18 UUD 1945</b>, <b>UU No. 23 Tahun 2014</b> (Pasal 10 urusan absolut &amp; konkuren), serta <b>UU No. 6 Tahun 2014</b> (Dana Desa).' +
      '</div>'
    );
  }

  // 8. twk-kisi-terbaru-v36, twk-tren-terbaru-2026, twk-ultra-hots-v60, twk-ultra-v69
  var tV36 = byTopic('twk-kisi-terbaru-v36');
  if (tV36) {
    var vS2 = bySec(tV36, /Nasionalisme: Kepentingan Nasional/i);
    appendHtml(vS2,
      '<div class="callout">' +
        '<b>Regulasi Pelaksana &amp; Jebakan Nomor Pasal:</b> Selain <b>Pasal 35–36C UUD 1945</b>, aturan pelaksana simbol negara termuat dalam <b>PP No. 66 Tahun 1951</b> (Garuda Pancasila) dan <b>UU No. 24 Tahun 2009</b>. <i>Waspada opsi pengecoh "Pasal 35A–35D"</i>—pasal tersebut fiktif/tidak pernah ada dalam UUD 1945!' +
      '</div>'
    );
  }

  var tTwk26 = byTopic('twk-tren-terbaru-2026');
  if (tTwk26) {
    var tw26S4 = bySec(tTwk26, /Bela Negara Nir-Militer/i);
    appendHtml(tw26S4,
      '<p>Regulasi kunci ketahanan siber &amp; data: <b>UU No. 27 Tahun 2022</b> tentang Pelindungan Data Pribadi (UU PDP) dan <b>UU No. 23 Tahun 2019</b> tentang Pengelolaan Sumber Daya Nasional (UU PSDN).</p>'
    );
  }

  var tUltra60 = byTopic('twk-ultra-hots-v60');
  addTip(tUltra60, '<b>Hierarki &amp; Asas UU:</b> Menurut <b>Pasal 7 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022</b>, terapkan <i>lex superior</i> (uji UU vs UUD ke MK, Perda/PP vs UU ke MA) serta <i>lex specialis</i> untuk UU khusus setara.');

  var tUltra69 = byTopic('twk-ultra-v69');
  if (tUltra69) {
    var u69S1 = bySec(tUltra69, /Integritas Jabatan/i);
    appendHtml(u69S1,
      '<p><b>Rujukan Regulasi Step Ini:</b> Ketentuan gratifikasi Pasal 12B–12C diatur dalam <b>UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001</b>, sedangkan penanggulangan ancaman nonmiliter/disinformasi AI mengacu pada semangat bela negara <b>UU No. 23 Tahun 2019</b> (UU PSDN).</p>'
    );
    addTip(tUltra69, '<b>Pasal Uji Materiil:</b> <b>Pasal 24A UUD 1945</b> = <b>Mahkamah Agung</b> menguji peraturan perundang-undangan di bawah UU (Perda, PP, Perpres) terhadap UU; <b>Pasal 24C</b> = <b>Mahkamah Konstitusi</b> menguji UU terhadap UUD 1945.');
  }

  /* ========================================================================
     BAGIAN B: PENYELARASAN TIPS SKB PRAKOM (AGAR 0 KEBOCORAN & >= 3 SOAL/STEP)
     ======================================================================== */
  var tPrkReg = byTopic('prakom-regulasi');
  if (tPrkReg) {
    addTip(tPrkReg, '<b>Regulasi Kunci Prakom &amp; ASN:</b> <b>PermenPANRB 32/2020</b> (<b>Pasal 5</b> jenjang Keterampilan T-M-P &amp; Keahlian P-M-M-U, <b>Pasal 7</b> 3 unsur kegiatan Prakom), <b>UU 20/2023</b> (UU ASN = PNS + PPPK), <b>PP 94/2021</b> (disiplin PNS), <b>PP 30/2019</b> (kinerja), serta <b>PP 17/2020</b> jo. <b>PP 11/2017</b> (manajemen PNS).');
  }
  var tPrkSpbe = byTopic('prakom-spbe');
  if (tPrkSpbe) {
    addTip(tPrkSpbe, '<b>Peta Regulasi SPBE &amp; Keamanan:</b> <b>Perpres 95/2018</b> (SPBE), <b>Perpres 132/2022</b> (Arsitektur SPBE), <b>PermenPANRB 59/2020</b> (Indeks SPBE), <b>Perpres 39/2019</b> (Satu Data Indonesia), <b>Perpres 82/2023</b> (Transformasi Digital), <b>UU 27/2022</b> (UU PDP), <b>Perpres 47/2023</b> (Strategi Keamanan Siber), <b>PP 71/2019</b> (PSTE), dan <b>UU 11/2008 jo. UU 19/2016 &amp; UU 1/2024</b> (UU ITE).');
  }
  var tPrkDg = byTopic('prakom-data-governance');
  if (tPrkDg) {
    addTip(tPrkDg, '<b>Regulasi Satu Data &amp; PDP:</b> <b>Perpres 39/2019</b> menetapkan 4 prinsip Satu Data (Standar Data, Metadata, Interoperabilitas, Kode Referensi/Data Induk); <b>UU 27/2022</b> mengatur data spesifik (<b>Pasal 4 UU 27/2022</b>: biometrik, kesehatan, keuangan) dan wajib notifikasi kegagalan perlindungan maks 3×24 jam (<b>Pasal 46 UU 27/2022</b>).');
  }

  /* ========================================================================
     BAGIAN C: 2 MODUL MATERI TIU FLAGSHIP DARI 2 GAMBAR INSTAGRAM (v80)
     ======================================================================== */
  var tbl = function (head, rows) {
    return '<table class="table table-sm"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  };
  var ul = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };

  var tiuModDeret = {
    id: 'tiu-6pola-deret-angka-v80',
    group: 'TIU',
    title: '6 Pola Deret Angka CPNS & Strategi Langkah Demi Langkah',
    summary: 'Bedah tuntas 6 pola utama deret angka CPNS (Aritmatika Bertingkat, Geometri, Larik Ganda 1–2 Lompatan, Fibonacci & Modifikasinya, Pangkat/Akar/Prima, dan Campuran Kombinasi Operasi) lengkap dengan alur diagnosis kilat "Selisih → Kali/Bagi → Larik".',
    buckets: ['SKD_TIU'],
    subs: ['Numerik - Deret Angka'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Langkah 0 (Diagnosis 10 Detik): Urutan Cek "Selisih → Kali/Bagi → Larik"',
        fam: 'v80-deret-diagnosis',
        html: '<p>Agar tidak pusing dan tidak menebak acak saat menghadapi deret angka di CAT BKN, jalankan <b>urutan cek pasti 3 langkah</b> berikut setiap kali melihat soal:</p>' +
          tbl(['Urutan Cek', 'Gejala Angka pada Soal', 'Tindakan &amp; Pola yang Diuji'], [
            ['<b>1. Cek SELISIH (+ / -)</b>', 'Angka naik/turun bertahap tanpa lonjakan ekstrem (mis. 3, 6, 11, 18, 27…)', 'Hitung beda antarsuku bertetangga! Jika belum rata, turunkan lagi ke <b>selisih tingkat 2 atau tingkat 3</b> (<i>Aritmatika Bertingkat</i>) — atau cek apakah selisihnya membentuk deret Fibonacci (2, 3, 5, 8, 13…).'],
            ['<b>2. Cek KALI / BAGI (× / ÷)</b>', 'Angka melonjak tajam ke kanan atau mengecil drastis (mis. 2, 6, 18, 54… atau 2, 5, 11, 23, 47…)', 'Bagi suku berdekatan (`U₂ ÷ U₁`). Jika rasio tetap → <b>Geometri</b>. Jika selisihnya sendiri selalu ×2 → uji kombinasi `×a ± b` (mis. `×2 + 1`).'],
            ['<b>3. Cek LARIK (Lompat 1 / 2)</b>', 'Angka berosilasi <b>naik-turun</b> atau acak bila dibaca berurutan (mis. 5, 100, 10, 90, 15, 80, 20…)', 'Pisahkan posisi ganjil (1, 3, 5, 7) dan posisi genap (2, 4, 6, 8) → <b>Larik Ganda</b>! Bila masih belum rapi, cek <b>3 Larik</b> (lompat 2 angka: 1–4–7, 2–5–8, 3–6–9).'],
            ['<b>4. Cek KHUSUS</b>', 'Muncul bilangan 4, 9, 16, 25, 36 atau penjumlahan beruntun 1, 2, 3, 5, 8, 13', 'Uji <b>Fibonacci / Tribonacci</b> (jumlah 2–3 suku di depannya) dan jangkar <b>Kuadrat (`n²`), Kubik (`n³`), serta Bilangan Prima</b>.']
          ]) +
          '<div class="callout"><b>Mantra Anti-Bingung Saat Tes:</b> <i>"Selisih, kali bagi, lalu larik."</i> Jangan lompat menebak larik sebelum mengecek selisih 5 detik pertama, dan langsung pindah ke larik begitu melihat pola angka besar-kecil bergantian!</div>'
      },
      {
        title: 'Pola 1 — Aritmatika Bertingkat (Tingkat 2, Tingkat 3 & Menurun)',
        fam: 'v80-deret-bertingkat',
        html: '<p>Pada <b>Aritmatika Bertingkat</b>, selisih antar-suku pertama tidak konstan, tetapi membentuk pola teratur pada lapisan selisih di bawahnya.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 3, 6, 11, 18, 27, ..., ...</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Baris Suku:</b> 3 &nbsp; 6 &nbsp; 11 &nbsp; 18 &nbsp; 27</li>' +
          '<li><b>Selisih Tingkat 1:</b> <b>+3</b>, <b>+5</b>, <b>+7</b>, <b>+9</b></li>' +
          '<li><b>Selisih Tingkat 2:</b> <b>+2</b>, <b>+2</b>, <b>+2</b> (konstan!) → maka tingkat 1 selanjutnya adalah `+9 + 2 = +11` dan `+13`.</li>' +
          '</ol><div class="studi-jawab">✅ <b>LANJUTAN:</b> `27 + 11 = 38`, lalu `38 + 13 = 51` (setara juga rumus `n² + 2`).</div></div>' +
          ul(['<b>Tingkat 3:</b> Jika tingkat 2 belum konstan (mis. `+3, +4, +5, +6`), teruskan satu baris lagi hingga selisih tingkat 3 konstan (`+1`).',
            '<b>Aritmatika Bertingkat Menurun:</b> Waspadai pengurangan yang makin besar seperti `-4, -8, -12, -16` → berikutnya `-20`, `-24`.'])
      },
      {
        title: 'Pola 2 — Geometri (Perkalian, Pembagian, Rasio Pecahan & Negatif)',
        fam: 'v80-deret-geometri',
        html: '<p>Ciri khas deret <b>Geometri</b> adalah setiap suku dikalikan atau dibagi dengan pengali/rasio yang <b>konstan</b> (`r = Uₙ ÷ Uₙ₋₁`).</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 2, 6, 18, 54, ...</div>' +
          '<ol class="studi-langkah">' +
          '<li>Uji rasio: `6 ÷ 2 = 3`, `18 ÷ 6 = 3`, `54 ÷ 18 = 3` → rasio tetap <b>×3</b>.</li>' +
          '<li>Suku ke-5 = `54 × 3 = 162`; suku ke-6 = `162 × 3 = 486`.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 162 (dan suku berikutnya 486).</div></div>' +
          ul(['<b>Rasio Pecahan:</b> Contoh `64, 96, 144, 216, 324` → `96 ÷ 64 = 3/2` (`×1,5`). Trik cepat: bagi 2 lalu kalikan 3 (`324 ÷ 2 × 3 = 486`).',
            '<b>Rasio Negatif:</b> Jika tanda positif-negatif berganti tiap suku seperti `-3, 6, -12, 24, -48, 96`, rasio pasti negatif (`×(-2)`).'])
      },
      {
        title: 'Pola 3 — Larik Ganda (Lompat 1 Angka & 3 Larik Lompat 2 Angka)',
        fam: 'v80-deret-larik-ganda',
        html: '<p>Begitu melihat angka naik-turun atau dua ritme berbeda berselang-seling, pisahkan ke jalur terpisah:</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 5, 100, 10, 90, 15, 80, 20, ..., ...</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Larik Ganjil (posisi 1, 3, 5, 7):</b> 5, 10, 15, 20 → konstan <b>+5</b> → posisi ke-9 = <b>25</b>.</li>' +
          '<li><b>Larik Genap (posisi 2, 4, 6):</b> 100, 90, 80 → konstan <b>-10</b> → posisi ke-8 = <b>70</b>.</li>' +
          '</ol><div class="studi-jawab">✅ <b>LANJUTAN:</b> Posisi ke-8 = 70, posisi ke-9 = 25 (jangan sampai terbalik menukar posisi ganjil vs genap!).</div></div>' +
          ul(['<b>Tiga Larik (Lompat 2 Angka):</b> Posisi `1–4–7–10`, `2–5–8–11`, dan `3–6–9–12` masing-masing punya aturan sendiri.',
            '<b>Larik Ganda Beda Tipe HOTS:</b> Sering di CAT BKN larik ganjil berpola bertingkat (`+3, +5, +7, +9`) sedangkan larik genap berpola perkalian (`×2, ×3, ×4, ×5`).'])
      },
      {
        title: 'Pola 4 — Fibonacci & Modifikasinya (Tribonacci & Geser +k)',
        fam: 'v80-deret-fibonacci',
        html: '<p>Ciri khas <b>Fibonacci</b> adalah angka awal kecil namun selisihnya ikut menyerupai barisan asal itu sendiri.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 1, 2, 3, 5, 8, 13, ...</div>' +
          '<ol class="studi-langkah">' +
          '<li>Cek penjumlahan 2 suku berdekatan: `1+2 = 3`, `2+3 = 5`, `3+5 = 8`, `5+8 = 13`.</li>' +
          '<li>Suku berikutnya = `8 + 13 = 21`, lalu `13 + 21 = 34`.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 21, 34.</div></div>' +
          tbl(['Modifikasi Sering Muncul', 'Rumus Pola', 'Contoh Suku'], [
            ['<b>Tribonacci</b>', '`Uₙ = Uₙ₋₁ + Uₙ₋₂ + Uₙ₋₃`', '`1, 1, 2, 4, 7, 13, 24 → 44` (`7+13+24`)'],
            ['<b>Fibonacci Geser (+k)</b>', '`Uₙ = Uₙ₋₁ + Uₙ₋₂ + 2`', '`2, 3, 7, 12, 21, 35 → 58` (`21+35+2`)']
          ])
      },
      {
        title: 'Pola 5 — Pangkat, Akar & Bilangan Prima (Hafal Jangkar!)',
        fam: 'v80-deret-pangkat-prima',
        html: '<p>Kunci menaklukkan pola ini dalam 5 detik adalah mengenali "jangkar" angka khas kuadrat, kubik, dan bilangan prima.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 4, 9, 16, 25, 36, ...</div>' +
          '<ol class="studi-langkah">' +
          '<li>Kenali angka kuadrat sempurna: `2²=4, 3²=9, 4²=16, 5²=25, 6²=36`.</li>' +
          '<li>Suku berikutnya adalah `7² = 49` (dan `8² = 64`).</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 49.</div></div>' +
          tbl(['Jangkar Hafalan Cepat', 'Daftar Wajib Dikenal Sekilas'], [
            ['<b>Kuadrat (`n²`)</b>', '1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225 (perhatikan geser `n²±1`: 0, 3, 8, 15, 24…)'],
            ['<b>Kubik (`n³`)</b>', '1, 8, 27, 64, 125, 216, 343, 512, 729, 1000 (perhatikan geser `n³-1`: 0, 7, 26, 63, 124, 215)'],
            ['<b>Bilangan Prima</b>', '2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (hati-hati jebakan `9` dan `15` — keduanya BUKAN prima! Biasa dipakai sebagai selisih `+2, +3, +5, +7, +11, +13 → +17`).']
          ])
      },
      {
        title: 'Pola 6 — Campuran / Kombinasi Operasi (Selang Operasi & Bertumbuh)',
        fam: 'v80-deret-campuran',
        html: '<p>Jika satu langkah terlihat perkalian lalu langkah berikutnya justru penjumlahan kecil, tandanya barisan memakai <b>kombinasi 2 atau 3 operasi berulang</b>.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — 2, 4, 7, 14, 17, 34, ...</div>' +
          '<ol class="studi-langkah">' +
          '<li>Pasangkan dua-dua: `2 → 4` (<b>×2</b>), `4 → 7` (<b>+3</b>), `7 → 14` (<b>×2</b>), `14 → 17` (<b>+3</b>), `17 → 34` (<b>×2</b>).</li>' +
          '<li>Langkah berikutnya mengikuti ritme: <b>+3</b> (`34 + 3 = 37`), lalu <b>×2</b> (`37 × 2 = 74`).</li>' +
          '</ol><div class="studi-jawab">✅ <b>LANJUTAN:</b> 37, lalu 74.</div></div>' +
          ul(['<b>Kombinasi 3 Operasi:</b> Contoh `×2, +4, ÷2` berulang (`5, 10, 14, 7, 14, 18, 9 → 18, 22`).',
            '<b>Kombinasi Bertumbuh dalam 1 Langkah:</b> Contoh `×1+1, ×2+2, ×3+3, ×4+4` (`2, 3, 8, 27, 112 → 112×5 + 5 = 565`).'])
      }
    ],
    tips: [
      '<b>Prosedur Cepat 10 Detik:</b> Selalu urutkan pemeriksaan dari <b>Selisih (+/−) → Kali/Bagi (×/÷) → Larik Ganda (lompat 1 atau 2) → Fibonacci/Kuadrat/Prima</b>.',
      '<b>Jebakan Aritmatika Bertingkat:</b> Jangan berhenti di baris selisih pertama; turunkan ke baris selisih kedua/ketiga sampai ketemu angka tetap.',
      '<b>Jebakan Bilangan Prima:</b> Selisih `+2, +3, +5, +7, +11, +13` dilanjut <b>+17</b> (bukan +15 karena 15 = 3×5 bukan prima!).',
      '<b>Jebakan Campuran:</b> Jika ada lonjakan disusul tambahan kecil (`×2, +3, ×2, +3`), tandai tanda panah operasi di atas tiap pasangan angka.'
    ],
    tipsQuiz: [
      {
        id: 'LQ-V80-DERET-TIP1',
        q: 'Menggabungkan diagnosis cepat pada dua deret kunci kisi-kisi: jika X adalah suku berikutnya dari 3, 6, 11, 18, 27, 38, X (aritmatika bertingkat) dan Y adalah suku berikutnya dari 2, 4, 7, 14, 17, 34, Y (kombinasi operasi), berapakah nilai X + Y?',
        options: ['A. 85', 'B. 88', 'C. 91', 'D. 94', 'E. 119'],
        ans: 1,
        trick: 'X = 38 + 13 = 51 (beda bertingkat +3,+5,+7,+9,+11,+13); Y = 34 + 3 = 37 (pola x2, +3 berulang). Jadi X+Y = 88.',
        explanation: 'Deret pertama memiliki selisih tingkat 1 (+3, +5, +7, +9, +11 -> +13), maka X = 38 + 13 = 51. Deret kedua berpola x2, +3 bergantian, maka Y = 34 + 3 = 37. Jumlah X + Y = 51 + 37 = 88.'
      },
      {
        id: 'LQ-V80-DERET-TIP2',
        q: 'Pada barisan larik ganda 5, 100, 10, 90, 15, 80, 20, X, Y, pisahkan posisi genap (X) dan posisi ganjil (Y) secara terpisah lalu hitung selisih X - Y!',
        options: ['A. 35', 'B. 40', 'C. 45', 'D. 50', 'E. 55'],
        ans: 2,
        trick: 'Larik genap (100, 90, 80 -> X = 70); Larik ganjil (5, 10, 15, 20 -> Y = 25). Jadi X - Y = 70 - 25 = 45.',
        explanation: 'Posisi ke-8 (larik genap -10) menghasilkan X = 80 - 10 = 70. Posisi ke-9 (larik ganjil +5) menghasilkan Y = 20 + 5 = 25. Maka X - Y = 70 - 25 = 45.'
      },
      {
        id: 'LQ-V80-DERET-TIP3',
        q: 'Jika P adalah suku ke-7 dari deret Fibonacci 1, 2, 3, 5, 8, 13, P dan Q adalah suku ke-6 dari deret pangkat kuadrat 4, 9, 16, 25, 36, Q, berapakah nilai Q - P?',
        options: ['A. 24', 'B. 28', 'C. 30', 'D. 36', 'E. 43'],
        ans: 1,
        trick: 'P = 8 + 13 = 21 (Fibonacci); Q = 7^2 = 49 (pola 2^2..7^2). Jadi Q - P = 49 - 21 = 28.',
        explanation: 'Pada deret Fibonacci P = 8 + 13 = 21. Pada deret pangkat kuadrat (2^2, 3^2, 4^2, 5^2, 6^2, 7^2), Q = 7^2 = 49. Maka Q - P = 49 - 21 = 28.'
      }
    ]
  };

  var tiuModCerita = {
    id: 'tiu-6pola-soal-cerita-v80',
    group: 'TIU',
    title: '6 Pola Soal Cerita TIU dengan Logika dan Satuan',
    summary: 'Gunakan garis waktu, satuan kerja, selisih usia, total jarak dan waktu, bagian campuran, dan patokan modal. Rumus membantu saat hitungannya lebih praktis.',
    buckets: ['SKD_TIU'],
    subs: ['Numerik - Soal Cerita'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Pola 1 — Jarak–Kecepatan–Waktu (Berpapasan & Menyusul)',
        fam: 'v80-cerita-jarak',
        html: '<p><b>Mulai dari jarak yang tertutup tiap jam.</b> Saat berpapasan, keduanya mengurangi jarak. Saat menyusul, pengejar hanya menutup selisih sejauh kelebihannya per jam. Jika waktu berangkat atau istirahat berbeda, catat jarak tiap kendaraan pada garis waktu.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Berpapasan Serentak</div>' +
          '<div class="studi-soal"><b>SOAL:</b> Jarak 150 km. A (40 km/jam) dan B (60 km/jam) berangkat berhadapan. Kapan bertemu?</div>' +
          '<ol class="studi-langkah">' +
          '<li>Karena bergerak saling mendekat berlawanan arah, kecepatannya <b>DIJUMLAHKAN</b>: `V_gab = 40 + 60 = 100 km/jam`.</li>' +
          '<li>Rumus kilat: `t = Jarak ÷ (V_A + V_B) = 150 ÷ 100 = 1,5 jam` (<b>1 jam 30 menit</b>). Jarak dari titik A = `40 × 1,5 = 60 km`.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 1,5 jam (90 menit) setelah berangkat.</div></div>' +
          tbl(['Skenario Lanjutan', 'Rumus Kilat'], [
            ['<b>Berpapasan Beda Jam / Istirahat</b>', 'Kurangi dulu `Jarak Total` dengan jarak yang sudah ditempuh sendirian sebelum keduanya bergerak bersamaan, lalu dibagi `(V_A + V_B)`.'],
            ['<b>Menyusul (Searah)</b>', '`t_susul = Selisih Jarak Awal ÷ (V_pengejar - V_terdepan)`.']
          ])
      },
      {
        title: 'Pola 2 — Pekerjaan Bersama (2 Orang, 3 Orang & Tambah Pekerja)',
        fam: 'v80-cerita-kerja',
        html: '<p>Jangan pernah menjumlahkan atau merata-ratakan hari kerja (`(6+3)/2` SALAH)! Gabungkan <b>kecepatan/laju kerjanya</b> (`1/t`).</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Kerja Bersama 2 Orang</div>' +
          '<div class="studi-soal"><b>SOAL:</b> A selesai 6 hari, B selesai 3 hari. Jika bekerja bersama, berapa hari selesai?</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Pakai satuan kerja.</b> Anggap pekerjaannya 6 unit. A menyelesaikan 1 unit per hari dan B 2 unit per hari. Bersama, mereka menyelesaikan 3 unit sehari, jadi 6 unit selesai dalam 2 hari.</li>' +
          '<li><b>Cek logika cepat:</b> Waktu bersama <b>selalu lebih cepat</b> daripada pekerja tercepat (B = 3 hari → bersama = 2 hari).</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 2 hari selesai.</div></div>' +
          ul(['<b>3 Pekerja (A, B, C) atau Berhenti Tengah Jalan:</b> Misalkan total beban = <b>KPK</b> waktu masing-masing, hitung unit selesai per hari (`60 ÷ A`, `60 ÷ B`, `60 ÷ C`), lalu kurangi yang sudah dikerjakan.',
            '<b>Proyek Terhenti &amp; Tambah Pekerja (Berbalik Nilai):</b> `Tambahan = (Pekerja_awal × Hari_libur) ÷ Sisa_hari_efektif`.'])
      },
      {
        title: 'Pola 3 — Usia (Kunci Emas: Selisih Usia Tidak Pernah Berubah!)',
        fam: 'v80-cerita-usia',
        html: '<p>Pada soal usia, mulai dari prinsip: <b>selisih umur dua orang selalu tetap sampai kapan pun</b>.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Kapan Umur Ayah 2× Anak?</div>' +
          '<div class="studi-soal"><b>SOAL:</b> Ayah 40 tahun, anak 10 tahun. Berapa tahun lagi umur ayah 2× umur anak?</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Cara Rumus Kilat Rasio:</b> Selisih umur = `40 - 10 = 30 tahun`. Saat umur ayah = 2× anak (rasio `2 : 1`), selisih rasio = `2 - 1 = 1` bagian = `30 tahun`. Jadi umur anak saat itu = `30 tahun` → butuh `30 - 10 = 20 tahun lagi`!</li>' +
          '<li><b>Cara Aljabar Cek:</b> `40 + t = 2(10 + t) → 40 + t = 20 + 2t → t = 20`. Jumlah usia saat itu = `60 + 30 = 90 tahun`.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 20 tahun lagi.</div></div>' +
          ul(['<b>Dua Waktu Lampau &amp; Mendatang:</b> Jika soal membandingkan <i>a tahun lalu</i> dan <i>b tahun lagi</i>, jarak rentang waktunya adalah `a + b` tahun.'])
      },
      {
        title: 'Pola 4 — Kecepatan Rata-Rata (Total Jarak dan Waktu)',
        fam: 'v80-cerita-v-rata',
        html: '<p>Saat menempuh <b>jarak pergi dan pulang yang sama</b>, waktu tempuh saat pelan jauh lebih lama—sehingga rata-rata tidak boleh dihitung `(V₁ + V₂) ÷ 2`!</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Pergi 60, Pulang 40 km/jam</div>' +
          '<div class="studi-soal"><b>SOAL:</b> Pergi 60 km/jam, pulang 40 km/jam lewat rute yang sama. Berapa kecepatan rata-ratanya?</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Hindari Jebakan:</b> `(60 + 40) ÷ 2 = 50 km/jam` adalah <b>SALAH</b>!</li>' +
          '<li><b>Pilih jarak yang mudah.</b> Jika masing-masing arah 120 km, pergi perlu 2 jam dan pulang 3 jam. Totalnya 240 km dalam 5 jam, jadi rata-ratanya 48 km/jam.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> 48 km/jam. Perjalanan dengan laju 40 km/jam mengambil porsi waktu lebih besar.</div></div>' +
          ul(['<b>Jarak Beda Antarsegmen:</b> Jangan pakai rumus harmonik apabila panjang lintasan tiap segmen berbeda! Gunakan rumus dasar mutlak: `V_rata = Total Jarak ÷ Total Waktu`.'])
      },
      {
        title: 'Pola 5 — Campuran (Kran Isi–Kuras & Campuran Kadar/Harga)',
        fam: 'v80-cerita-campuran',
        html: '<p>Untuk kasus <b>mengisi vs menguras</b> secara bersamaan, prinsipnya persis seperti kerja bersama tetapi laju kran penguras bertanda <b>minus (-)</b>.</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Kran Isi 6 Jam vs Kran Kuras 12 Jam</div>' +
          '<div class="studi-soal"><b>SOAL:</b> Kran A mengisi bak 6 jam, kran B mengosongkan 12 jam. Dibuka bersamaan, penuh berapa jam?</div>' +
          '<ol class="studi-langkah">' +
          '<li><b>Isi dan kuras dalam satuan yang sama.</b> Anggap bak berisi 12 unit saat penuh. Setiap jam A menambah 2 unit, B membuang 1 unit. Bak bertambah 1 unit per jam, sehingga penuh dalam 12 jam, dengan asumsi laju tetap.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> Penuh dalam 12 jam.</div></div>' +
          ul(['<b>Campuran Kadar / Larutan / Harga (Alligasi):</b> `Kadar/Harga Akhir = (Vol₁ × K₁ + Vol₂ × K₂) ÷ (Vol₁ + Vol₂)`. Pastikan pembagi adalah <b>total volume campuran</b>!'])
      },
      {
        title: 'Pola 6 — Untung–Rugi (Mencari Harga Beli & Jebakan Dua Barang)',
        fam: 'v80-cerita-untung-rugi',
        html: '<p>Kesalahan nomor satu peserta CPNS adalah menghitung persen untung/rugi dari harga jual (`+10% × 90.000 = 99.000`). Ingat selalu: <b>Harga Beli (Modal) = 100%</b>!</p>' +
          '<div class="studi"><div class="studi-h">📘 BEDAH CONTOH — Rugi 10%, Berapa Harga Belinya?</div>' +
          '<div class="studi-soal"><b>SOAL:</b> Dijual Rp90.000 dan rugi 10%. Berapa harga belinya?</div>' +
          '<ol class="studi-langkah">' +
          '<li>Rugi 10% artinya Harga Jual = `100% - 10% = 90%` dari Harga Beli.</li>' +
          '<li><b>Pecah modal menjadi 10 bagian.</b> Rugi 10% berarti 9 bagian bernilai Rp90.000. Satu bagian Rp10.000, modal 10 bagian Rp100.000, dan jual dengan laba 20% berarti 12 bagian atau Rp120.000.</li>' +
          '</ol><div class="studi-jawab">✅ <b>HASIL:</b> Harga beli asli Rp100.000 (bukan Rp99.000!).</div></div>' +
          tbl(['Rumus Tambahan Penting', 'Kunci Hitung Cepat'], [
            ['<b>Bila Untung `u%`</b>', '`HB = HJ × 100 ÷ (100 + u)`'],
            ['<b>Jual Harga Sama: Untung `p%` &amp; Rugi `p%`</b>', 'Hasil total <b>PASTI RUGI</b> (tidak impas!), hitung `HB₁` dan `HB₂` masing-masing lalu bandingkan `Total HJ - Total HB`.'],
            ['<b>Diskon Bertingkat `20% + 10%`</b>', '<b>BUKAN 30%</b>, melainkan dikali sisa persentase: `80% × 90% = 72%` (diskon efektif `28%`).']
          ])
      }
    ],
    tips: [
      '<b>1. Berpapasan:</b> `t = Jarak ÷ (V₁ + V₂)` · <b>Menyusul:</b> `t = Selisih Jarak ÷ (V_cepat - V_lambat)`.',
      '<b>2. Kerja Bersama:</b> `t = (A × B) ÷ (A + B)` · <b>Isi–Kuras:</b> `t = (A × B) ÷ (B - A)`.',
      '<b>3. Usia:</b> Selisih umur selalu tetap; rentang dari `a` tahun lalu ke `b` tahun lagi = `a + b`.',
      '<b>4. Kecepatan Rata-Rata PP (Jarak Sama):</b> `2·V₁·V₂ ÷ (V₁ + V₂)`, BUKAN `(V₁ + V₂) ÷ 2`!',
      '<b>5. Cari Harga Beli:</b> `HB = HJ × 100 ÷ (100 ± %)` — persen untung/rugi selalu berpatok pada Modal = 100%.'
    ],
    tipsQuiz: [
      {
        id: 'LQ-V80-CERITA-TIP1',
        q: 'Bandingkan dua rumus cepat pekerjaan & debit: (1) A selesai 6 hari dan B selesai 3 hari bila bekerja bersama tuntas dalam P hari; (2) Kran A mengisi 6 jam dan kran B menguras 12 jam bila dibuka serentak penuh dalam Q jam. Nilai P dan Q berturut-turut adalah...',
        options: ['A. 2 hari dan 6 jam', 'B. 2 hari dan 12 jam', 'C. 3 hari dan 12 jam', 'D. 4,5 hari dan 9 jam', 'E. 2 hari dan 18 jam'],
        ans: 1,
        trick: 'Kerja bersama (tanda +): (6x3)/(6+3) = 2 hari. Isi-kuras (tanda -): (6x12)/(12-6) = 12 jam.',
        explanation: 'Kerja bersama menjumlahkan laju sehingga P = (6 x 3)/(6 + 3) = 18/9 = 2 hari. Kran isi-kuras mengurangi laju sehingga Q = (6 x 12)/(12 - 6) = 72/6 = 12 jam.'
      },
      {
        id: 'LQ-V80-CERITA-TIP2',
        q: 'Seorang peserta mempraktikkan dua rumus kecepatan kilat: (1) Pergi 60 km/jam lalu pulang jalur sama 40 km/jam memberi V_rata = P km/jam; (2) A (40 km/jam) dan B (60 km/jam) berangkat serentak berhadapan berjarak 150 km bertemu dalam Q jam. Pasangan (P, Q) yang benar adalah...',
        options: ['A. (50 km/jam, 1,5 jam)', 'B. (48 km/jam, 1,5 jam)', 'C. (48 km/jam, 2 jam)', 'D. (50 km/jam, 2 jam)', 'E. (45 km/jam, 1,5 jam)'],
        ans: 1,
        trick: 'Harmonik PP: (2x60x40)/(60+40) = 48 km/jam; Berpapasan: 150/(40+60) = 1,5 jam.',
        explanation: 'Untuk pergi-pulang jarak sama berlaku V_rata = (2 x 60 x 40)/(60 + 40) = 48 km/jam. Untuk berangkat berhadapan serentak, t = 150 / (40 + 60) = 1,5 jam.'
      },
      {
        id: 'LQ-V80-CERITA-TIP3',
        q: 'Gunakan rumus kilat selisih usia tetap & modal 100%: (1) Ayah 40 tahun dan anak 10 tahun, butuh P tahun lagi agar ayah 2x umur anak; (2) Barang dijual Rp90.000 saat rugi 10%, harga belinya adalah Rp Q. Nilai P dan Q yang tepat adalah...',
        options: ['A. 15 tahun lagi dan Rp99.000', 'B. 20 tahun lagi dan Rp99.000', 'C. 20 tahun lagi dan Rp100.000', 'D. 25 tahun lagi dan Rp100.000', 'E. 20 tahun lagi dan Rp108.000'],
        ans: 2,
        trick: 'Selisih usia 30 -> 2x saat anak 30 (20 tahun lagi); HB = 90.000 x 100 / 90 = Rp100.000.',
        explanation: 'Selisih usia 40 - 10 = 30 tetap: saat ayah = 2x anak, anak = 30 tahun sehingga butuh 20 tahun lagi. Barang rugi 10% berarti Rp90.000 = 90% modal -> HB = 90.000 x 100 / 90 = Rp100.000.'
      }
    ]
  };

  // Sisipkan kedua modul TIU Pola IG tepat setelah 'tiu-deret-kasus-v25' agar langsung terlihat menonjol
  var toInsert = [tiuModDeret, tiuModCerita].filter(function (mod) {
    return !M.some(function (x) { return x.id === mod.id; });
  });
  if (toInsert.length) {
    var deretIdx = M.findIndex(function (x) { return x.id === 'tiu-deret-kasus-v25'; });
    if (deretIdx >= 0) M.splice.apply(M, [deretIdx + 1, 0].concat(toInsert));
    else M.push.apply(M, toInsert);
  }
})();
