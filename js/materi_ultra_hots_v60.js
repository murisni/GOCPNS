/* ==========================================================================
   MATERI ULTRA-HOTS v60 — PANDUAN BELAJAR LENGKAP 55 SOAL SKD WACANA PANJANG
   Menutup seluruh celah materi untuk SKD-TWK-X6001..X6020, SKD-TIU-X6001..X6020,
   dan SKD-TKP-X6001..X6015 agar setiap soal tersulit punya rujukan materi utuh:
   1. twk-ultra-hots-v60 : Konstitusi & MK 138/2009, Diskresi UU 30/2014, Sila
      Proporsional, Delik Tipikor Ps 12i vs 12e, IIV Perpres 82/2022, EYD V.
   2. tiu-ultra-hots-v60 : Analitis Multi-Syarat, De Morgan & "Hanya Jika",
      Numerik Susul+Jeda/KPK/PPN+Denda/Peluang, Akar Sekawan & Kubus Isometrik SVG.
   3. tkp-ultra-hots-v60 : Layanan Inklusif Tunarungu, UU PDP 27/2022 & Shadow AI,
      Respons Insiden 2FA, Etika WBK & Anti-Budget-Burning, Moderasi BerAKHLAK.
   ========================================================================== */
(function () {
  const M = window.MATERI;
  if (!Array.isArray(M) || window.__materiUltraHotsV60) return;
  window.__materiUltraHotsV60 = 1;

  const cubeGuideSvg = '<div style="margin:.45rem 0"><svg viewBox="0 0 360 116" width="100%" style="max-width:400px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px" role="img" aria-label="Panduan membaca orientasi jaring kubus 3D isometrik" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="12" y="14" width="32" height="32" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><text x="28" y="34" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="#991b1b">TOP →</text>'
    + '<rect x="12" y="46" width="32" height="32" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><text x="28" y="65" text-anchor="middle" font-family="Arial" font-size="8.5" font-weight="700" fill="#0f172a">FRONT ↑</text>'
    + '<rect x="44" y="46" width="32" height="32" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/><text x="60" y="65" text-anchor="middle" font-family="Arial" font-size="8.5" font-weight="700" fill="#065f46">RIGHT ↓</text>'
    + '<text x="108" y="64" font-family="Arial" font-size="16" font-weight="700" fill="#0284c7">⇒</text>'
    + '<g transform="translate(132,12)">'
    + '<polygon points="44,8 78,27 44,46 10,27" fill="#fee2e2" stroke="#1e293b" stroke-width="1.5"/>'
    + '<polygon points="10,27 44,46 44,84 10,65" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>'
    + '<polygon points="44,46 78,27 78,65 44,84" fill="#dcfce7" stroke="#1e293b" stroke-width="1.5"/>'
    + '<line x1="34" y1="21" x2="54" y2="33" stroke="#dc2626" stroke-width="2.4"/><polygon points="54,33 50,26 46,34" fill="#dc2626"/>'
    + '<line x1="27" y1="68" x2="27" y2="48" stroke="#0f172a" stroke-width="2.4"/><polygon points="27,48 22,55 32,55" fill="#0f172a"/>'
    + '<line x1="61" y1="45" x2="61" y2="66" stroke="#059669" stroke-width="2.4"/><polygon points="61,66 56,59 66,59" fill="#059669"/>'
    + '</g>'
    + '<text x="234" y="34" font-family="Arial" font-size="9.5" font-weight="700" fill="#0f172a">Rumus 3 Tepi Bersinggungan:</text>'
    + '<text x="234" y="51" font-family="Arial" font-size="8.8" fill="#dc2626">1. Panah TOP menghadap tepi RIGHT</text>'
    + '<text x="234" y="66" font-family="Arial" font-size="8.8" fill="#0f172a">2. Panah FRONT naik ke tepi TOP</text>'
    + '<text x="234" y="81" font-family="Arial" font-size="8.8" fill="#059669">3. Panah RIGHT menjauhi TOP (ke bawah)</text>'
    + '<text x="234" y="98" font-family="Arial" font-size="8.5" font-weight="700" fill="#475569">Lipat keluar = arah ke tetangga jaring!</text>'
    + '</svg></div>';

  /* ==================== 1. TWK ULTRA-HOTS v60 ==================== */
  M.push({
    id: 'twk-ultra-hots-v60',
    group: 'TWK',
    title: 'TWK Ultra-HOTS Wacana Panjang: Perppu MK 138/2009, Diskresi, Tipikor Ps 12 & EYD V',
    summary: 'Panduan lengkap memahami 20 soal wacana panjang TWK tersulit: hukum tata negara (Perppu, DPD, asas UU, Diskresi UU 30/2014, BPK), penerapan mendalam Pancasila & integritas Tipikor, ketahanan siber & UNCLOS, serta EYD V tingkat lanjut.',
    buckets: ['SKD_TWK'],
    subs: ['Konstitusi & Tata Negara', 'Pancasila & Kenegaraan', 'Integritas & Antikorupsi', 'Nasionalisme & Bela Negara', 'EYD V & Penalaran Wacana'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Hukum Tata Negara HOTS: Perppu (MK 138/2009), DPD Ps 22D, Asas UU, Diskresi & BPK',
        fam: ['twk60-konstitusi'],
        html: '<p>Soal TWK konstitusi tingkat tinggi tidak lagi menanyakan bunyi pasal mentah, melainkan <b>penerapan yurisprudensi dan batas kewenangan</b> dalam sengketa lembaga negara:</p>'
          + '<table class="table table-sm"><thead><tr><th>Topik &amp; Dasar Hukum</th><th>Inti Aturan yang Wajib Dikuasai</th><th>Jebakan Klasik CAT BKN</th></tr></thead><tbody>'
          + '<tr><td><b>1. Perppu &amp; Putusan MK No. 138/PUU-VII/2009</b><br>(Pasal 22 UUD 1945)</td><td>Tiga syarat objektif <i>kegentingan yang memaksa</i>: (a) kebutuhan mendesak menyelesaikan masalah hukum secara cepat; (b) UU yang dibutuhkan belum ada (kekosongan hukum) atau tidak memadai; (c) kekosongan tidak bisa diatasi lewat prosedur legislasi DPR biasa yang lama.<br>Jika pada masa sidang berikut <b>DPR menolak</b>, Perppu <b>tidak berlaku dan wajib dicabut</b> melalui RUU Pencabutan oleh Presiden untuk menata akibat hukumnya.</td><td>Mengira Perppu batal otomatis tanpa RUU Pencabutan, atau mengira DPD/MA ikut menyetujui Perppu.</td></tr>'
          + '<tr><td><b>2. Kewenangan DPD</b><br>(Pasal 22D vs Pasal 20)</td><td>Indonesia menganut <i>bikameral lunak (asimetris)</i>: DPD dapat mengajukan dan ikut <b>membahas (Tingkat I)</b> RUU otonomi daerah, hubungan pusat-daerah, pemekaran, SDA, dan perimbangan keuangan pusat-daerah. Namun <b>persetujuan bersama pengesahan (Tingkat II)</b> tetap mutlak berada di tangan <b>DPR dan Presiden</b>.</td><td>Mengira DPD berhak memveto atau ikut mengetuk pengesahan di rapat paripurna Tingkat II.</td></tr>'
          + '<tr><td><b>3. Tiga Asas Pertentangan UU</b><br>(UU 12/2011 jo. UU 13/2022)</td><td><b>Lex Superior Derogat Legi Inferiori</b> (aturan lebih tinggi mengalahkan yang rendah — mis. PP bertentangan UU diuji ke MA; UU bertentangan UUD diuji ke MK). <b>Lex Specialis Derogat Legi Generali</b> (UU khusus seperti UU Tipikor/UU Otsus menyampingkan KUHP/UU umum pada kedudukan setara). <b>Lex Posterior Derogat Legi Priori</b> (aturan baru mengalahkan aturan lama yang setara).</td><td>Mencampur <i>lex specialis</i> untuk aturan beda tingkat, atau mengira MK menguji Perda/PP (seharusnya <b>MA</b>).</td></tr>'
          + '<tr><td><b>4. Diskresi Pejabat</b><br>(UU No. 30 Tahun 2014)</td><td>Diskresi adalah keputusan pejabat untuk mengatasi persoalan konkret saat peraturan tidak mengatur, tidak lengkap, atau stagnan demi <b>kepentingan umum</b> dan sesuai <b>Asas-Asas Umum Pemerintahan yang Baik (AUPB)</b>, dengan syarat <b>iktikad baik dan bebas benturan kepentingan</b>. Penggunaan diskresi yang mengubah alokasi anggaran atau berpotensi membebani keuangan negara wajib memenuhi persetujuan atasan/mekanisme sah dan tidak boleh menjadi tameng melanggar larangan pengadaan.</td><td>Menganggap diskresi membolehkan pejabat memindahkan pos APBN sesuka hati atau menabrak larangan UU Tipikor selama demi cepatnya serapan.</td></tr>'
          + '<tr><td><b>5. Pemeriksaan BPK</b><br>(Pasal 23E, 23F, 23G UUD 1945)</td><td>BPK lembaga bebas-mandiri menyerahkan hasil pemeriksaan ke <b>DPR, DPD, dan DPRD</b>. Opini <b>Wajar Tanpa Pengecualian (WTP)</b> menilai kewajaran penyajian laporan keuangan berbasis SAP — <b>bukan jaminan bebas korupsi</b>. Temuan BPK wajib ditindaklanjuti paling lambat <b>60 hari</b>; unsur pidana diserahkan ke aparat penegak hukum.</td><td>Mengira status WTP otomatis menutup pemeriksaan indikasi kecurangan atau BPK menjatuhkan vonis pidana langsung.</td></tr>'
          + '</tbody></table>'
          + '<div class="studi"><div class="studi-h">📘 CONTOH BEDAH SOAL — Diskresi vs Penyelewengan</div><div class="studi-soal"><b>KASUS:</b> Pejabat daerah mengalihkan dana darurat sosial untuk membeli kendaraan dinas baru lewat skema penunjukan langsung kepada perusahaan saudaranya dengan dalih "diskresi keadaan mendesak". Apakah sah?</div><ol class="studi-langkah"><li>Cek UU 30/2014: diskresi wajib memenuhi tujuan kepentingan umum, sesuai AUPB, dan <b>bebas benturan kepentingan</b>.</li><li>Cek objek: alih fungsi APBN + konflik kepentingan keluarga melanggar batas wewenang.</li></ol><div class="studi-jawab\">✅ <b>SIMPULAN:</b> Tidak sah (cacat wewenang/penyalahgunaan diskresi + indikasi benturan kepentingan).</div></div>'
      },
      {
        title: 'Pancasila Tingkat Lanjut: Keadilan Proporsional, Sila 4 vs Tirani Mayoritas & Integralistik',
        fam: ['twk60-pancasila'],
        html: '<p>Di level HOTS, batas antara Sila ke-2, Sila ke-3, Sila ke-4, dan Sila ke-5 dibuat sangat tipis. Gunakan kunci pembeda berikut:</p>'
          + '<ul>'
          + '<li><b>Sila 5 (Keadilan Sosial) vs Sila 2 (Kemanusiaan):</b> Bantuan bencana/perlakuan beradab tanpa diskriminasi = <b>Sila 2</b>. Keadilan <b>distributif/proporsional</b> (misalnya pembagian subsidi tepat sasaran agar kelompok rentan mendapat porsi proteksi lebih dibanding kelompok mapan, pemerataan infrastruktur pusat–3T, serta keseimbangan hak dan kewajiban warga negara) = <b>Sila 5</b>.</li>'
          + '<li><b>Sila 4 (Hikmat Kebijaksanaan) vs Voting Mayoritarian Mutlak:</b> Demokrasi Pancasila mengutamakan <b>musyawarah mufakat berlandaskan akal sehat, etika publik, serta perlindungan kelompok kecil</b>. Suara terbanyak (<i>voting</i>) hanya menjadi jalan terakhir bila musyawarah menemui jalan buntu, dan <b>bukan pembenaran mayoritas untuk menginjak hak konstitusional minoritas</b>.</li>'
          + '<li><b>Sila 3 (Persatuan Indonesia) Era Algoritma Digital:</b> Tantangan kontemporer persatuan bukan sekadar konflik fisik daerah, melainkan <b>polarisasi ruang gema algoritma media sosial (<i>echo chamber</i>)</b> dan konten pecah-belah SARA yang memicu sentimen sektarian. Sikap Pancasila: literasi tabayyun, menolak konten provokatif, dan memelihara ruang bersama lintas identitas.</li>'
          + '<li><b>Paham Negara Integralistik (Soepomo) vs UUD NRI 1945 Pascaperubahan (Bab XA HAM):</b> Pada sidang BPUPKI 31 Mei 1945, Soepomo mengusulkan gagasan negara integralistik (pemimpin dan rakyat menyatu tanpa batas tajam individu–negara). UUD NRI 1945 hasil reformasi <b>menolak absolutisme negara</b> dengan menambahkan jaminan eksplisit <b>HAM Pasal 28A–28J (Bab XA)</b> dan pembatasan kekuasaan (<i>checks and balances</i>) dalam bingkai negara hukum demokratis yang mengedepankan gotong royong kekeluargaan namun tetap melindungi hak konstitusional warga negara.</li>'
          + '</ul>'
          + '<div class="ingat">⚠️ <b>Kunci Emas UUD Bab XA:</b> Setiap kali soal menyebut hubungan kekuasaan negara yang dibatasi konstitusi agar tidak sewenang-wenang sekaligus tetap berjiwa kekeluargaan, jawabannya selalu memadukan <b>negara hukum (Pasal 1 ayat 3)</b> dan <b>jaminan HAM Bab XA</b> — bukan otoritarianisme negara.</div>'
      },
      {
        title: 'Integritas Antikorupsi Mendalam: Benturan Kepentingan, Teladan Lopa/Hoegeng, LPSK & Tipikor Ps 12',
        fam: ['twk60-integritas'],
        html: '<p>Pelajari detail pasal-pasal paling sering mengecoh di materi Integritas BKN:</p>'
          + '<table class="table table-sm"><thead><tr><th>Konsep Integritas / Hukum</th><th>Penjelasan Kritis untuk Menjawab Soal Panjang</th></tr></thead><tbody>'
          + '<tr><td><b>Benturan Kepentingan PBJ</b><br>(UU 20/2023 ASN &amp; Perpres PBJ)</td><td>Meskipun keluarga pejabat ikut tender "secara resmi dan harga paling murah", penyelenggara atau tim evaluasi yang memiliki hubungan afiliasi/keluarga <b>wajib mengundurkan diri/menyatakan konflik kepentingan</b> sejak awal. Transparansi harga tidak menghapus cacat benturan kepentingan.</td></tr>'
          + '<tr><td><b>Keteladanan Baharuddin Lopa &amp; Hoegeng Iman Santoso</b></td><td><b>Baharuddin Lopa</b> (Jaksa Agung teladan): menolak fasilitas/pemberian kecil sekalipun (termasuk uang bensin atau tiket dinas ganda) dan menindak pelaku kejahatan tanpa pandang bulu jabatan. <b>Hoegeng Iman Santoso</b> (Kapolri): menolak hadiah toko bunga milik istri demi menghindari konflik profesi serta jujur menutup celah upeti. Keduanya relevan melawan budaya pragmatis seperti <b>merekayasa tanggal Berita Acara Serah Terima (<i>backdate</i> BAST)</b> demi mengejar batas tutup anggaran akhir tahun.</td></tr>'
          + '<tr><td><b>Pelindungan <i>Whistleblower</i></b><br>(UU 31/2014 tentang LPSK &amp; PP 43/2018)</td><td>Pelapor tindak pidana korupsi beriktikad baik berhak atas <b>perlindungan hukum, keamanan pribadi, kerahasiaan identitas, serta jaminan tidak dapat dituntut secara pidana/perdata maupun dimutasi sewenang-wenang</b> akibat kesaksiannya—melalui kanal pengawasan resmi (APIP/KPK/WBS) serta LPSK.</td></tr>'
          + '<tr><td><b>Delik Tipikor Pasal 12 huruf i, Pasal 12 huruf e, Pasal 3 &amp; Pasal 8</b><br>(UU 31/1999 jo. UU 20/2001)</td><td><b>Pasal 12 huruf i:</b> Pegawai negeri atau penyelenggara negara dengan sengaja <b>langsung maupun tidak langsung turut serta dalam pemborongan, pengadaan, atau persewaan</b> yang pada saat dilakukan perbuatan itu ia ditugaskan mengurus atau mengawasinya.<br><b>Pasal 12 huruf e:</b> Pegawai negeri dengan maksud menguntungkan diri sendiri/orang lain secara melawan hukum, <b>menyalahgunakan kekuasaan memaksa seseorang memberikan sesuatu atau membayar (pemerasan jabatan)</b>.<br><b>Pasal 3 &amp; Pasal 8:</b> Penyalahgunaan wewenang yang merugikan keuangan negara serta penggelapan uang/surat berharga yang disimpan karena jabatan (misal mengantongi sisa uang dinas).<br><b>Pasal 12B:</b> Gratifikasi yang dianggap suap bila berhubungan dengan jabatan dan tidak dilaporkan ke KPK dalam <b>30 hari kerja</b>.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Bela Negara Kontemporer: UU PSDN Ketahanan Pangan, Infrastruktur Vital Siber & ZEE UNCLOS',
        fam: ['twk60-bela-siber'],
        html: '<p>Bela negara modern dalam soal BKN menekankan bentuk <b>pengabdian sesuai profesi</b> dan ancaman nirmiliter:</p>'
          + '<ul>'
          + '<li><b>Bela Negara Nirmiliter &amp; Ketahanan Pangan (UU No. 23 Tahun 2019 tentang PSDN):</b> Ancaman negara tidak hanya invasi militer, tetapi juga krisis pangan, ketergantungan impor benih/pupuk strategis, serta disinformasi logistik. Peran ASN pertanian/ekonomi menjaga kedaulatan pangan lokal merupakan implementasi sah <b>pengabdian sesuai profesi</b>.</li>'
          + '<li><b>Ketahanan Siber &amp; Infrastruktur Informasi Vital — IIV (Perpres 82/2022 · No. 82 Tahun 2022):</b> Serangan <i>ransomware</i> terhadap pusat data layanan publik, rumah sakit, atau sistem perbankan masuk ancaman siber strategis. Langkah bela negara &amp; profesionalitas: lindungi aset data vital lewat enkripsi, <i>backup</i> luring terisolasi (<i>air-gapped</i>), koordinasi dengan <b>BSSN/CSIRT</b>, serta tolak pembayaran tebusan tanpa otorisasi hukum.</li>'
          + '<li><b>Hukum Laut UNCLOS 1982 (ZEE 200 Mil &amp; <i>Grey-Zone Tactics</i>):</b> Bedakan tegas dua rezim laut:<br>• <b>Laut Teritorial (12 mil laut):</b> Indonesia memiliki <b>kedaulatan penuh (<i>sovereignty</i>)</b> atas wilayah laut, dasar laut, dan ruang udara di atasnya.<br>• <b>Zona Ekonomi Eksklusif / ZEE (200 mil laut dari garis pangkal):</b> Indonesia memiliki <b>hak berdaulat (<i>sovereign rights</i>)</b> untuk eksplorasi/eksploitasi kekayaan alam hayati maupun nonhayati dan yurisdiksi perlindungan lingkungan laut, namun kapal asing tetap memiliki kebebasan pelayaran (<i>freedom of navigation</i>). Taktik "zona abu-abu" (<i>grey-zone tactics</i>) menggunakan kapal riset/penjaga pantai sipil secara agresif tanpa deklarasi perang dihadapi lewat <b>penegakan hukum maritim terkoordinasi, patroli BAKAMLA/TNI AL, serta diplomasi berbasis hukum UNCLOS 1982</b>.</li>'
          + '</ul>'
      },
      {
        title: 'EYD Edisi V Tingkat Lanjut & Penalaran Wacana Kritis Dua Paragraf',
        fam: ['twk60-eydv-wacana'],
        html: '<p>Empat kaidah EYD V dan penalaran paragraf yang paling sering membedakan nilai TWK 110+ dari nilai rata-rata:</p>'
          + '<table class="table table-sm"><thead><tr><th>Aturan EYD Edisi V / Tata Kalimat</th><th>Penulisan BENAR</th><th>Penulisan SALAH &amp; Alasannya</th></tr></thead><tbody>'
          + '<tr><td><b>Judul Undang-Undang &amp; Nama Lembaga Resmi</b></td><td>Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara <b>(dicetak TEGAK)</b></td><td><i>*Undang-Undang Nomor 20 Tahun 2023...*</i> (SALAH: judul UU/Peraturan perundangan <b>tidak dicetak miring</b>; yang dimiringkan hanyalah judul buku/koran/majalah atau kata asing).</td></tr>'
          + '<tr><td><b>Unsur Geografis: Jenis vs Nama Geografi</b></td><td><b>garam madura</b>, gula jawa, jeruk bali; <b>Selat Madura</b>, Gunung Merapi</td><td><b>garam Madura</b> (SALAH: bila hanya menyebut jenis/varietas non-geografis, unsur tempat ditulis huruf kecil; huruf kapital wajib jika menunjuk nama geografis asli seperti Selat Madura).</td></tr>'
          + '<tr><td><b>Imbuhan Indonesia + Kata Asing Utuh</b></td><td><b>mem-<i>backup</i></b>, di-<i>update</i>, men-<i>download</i> (atau pakai padanan Indonesia: mencadangkan/memutakhirkan)</td><td><b>membackup</b> atau <b>mem-backup</b> tanpa memiringkan kata asing (kata asing yang belum diserap wajib dicetak miring dan dipisahkan tanda hubung bila diberi awalan).</td></tr>'
          + '<tr><td><b>Peluluhan Awalan me(N)- (K, T, S, P)</b></td><td><b>memesona</b>, <b>memengaruhi</b>, <b>mencolok</b>, <b>mengkritik</b> (kluster konsonan <i>kr-</i> tidak luluh!)</td><td><b>mempesona</b>, <b>mempengaruhi</b>, <b>menyolok</b>, <b>mengritik</b>. (Catatan: kata dasar tunggal K/T/S/P + vokal luluh, sedangkan kluster dua konsonan seperti <i>kritik, produksi, transfer</i> tidak luluh -> <i>memproduksi, mentransfer</i>).</td></tr>'
          + '<tr><td><b>Konjungsi Intrakalimat vs Antarkalimat + Kalimat Rancu</b></td><td>Intrakalimat: <i>...sedangkan..., ...melainkan...</i>.<br>Antarkalimat (awal kalimat + koma): <i>Oleh karena itu, ...</i> / <i>Namun, ...</i></td><td>Menulis <i>"Sedangkan..."</i> di awal kalimat, atau <b>kalimat rancu (kontaminasi)</b> dan pleonasme seperti <i>"agar supaya"</i>, <i>"para hadirin sekalian"</i>, atau predikat tak paralel (<i>melakukan pemetaan, mengaudit, dan evaluasi</i> -> harus seragam <i>memetakan, mengaudit, dan mengevaluasi</i>).</td></tr>'
          + '</tbody></table>'
          + '<div class="callout"><b>📌 Teknik Simpulan Wacana Dua Paragraf:</b> Pada soal wacana panjang dua paragraf, opsi pengecoh hampir selalu hanya merangkum <b>Paragraf 1 saja</b>, <b>Paragraf 2 saja</b>, atau memutarbalikkan sebab-akibat dengan kata ekstrem (<i>selalu, tidak pernah, semua</i>). Jawaban benar wajib <b>merangkum sintesis gagasan utama kedua paragraf secara proporsional</b>.</div>'
      }
    ],
    tips: [
      'Perppu (Ps 22 + MK 138/2009): 3 syarat kegentingan; jika ditolak DPR <b>wajib dicabut lewat RUU Pencabutan</b>.',
      'DPD (Ps 22D) ikut membahas <b>Tingkat I</b> RUU otonomi/perimbangan, pengesahan tetap oleh <b>DPR + Presiden</b>.',
      'Diskresi (UU 30/2014) sah hanya jika sesuai AUPB &amp; bebas konflik kepentingan; BPK opini <b>WTP bukan bukti bebas korupsi</b>.',
      'Tipikor <b>Ps 12 huruf i</b> = turut serta dalam pemborongan yang diawasinya; <b>Ps 12 huruf e</b> = memeras dengan kekuasaan.',
      'UNCLOS 1982: 12 mil Laut Teritorial = <b>kedaulatan penuh</b>; 200 mil ZEE = <b>hak berdaulat</b> sumber daya alam.',
      'EYD V: judul UU ditulis <b>tegak</b>, nama jenis (<i>garam madura</i>) huruf kecil, gabungan awalan + kata asing memakai tanda hubung + miring (<i>mem-<i>backup</i></i>).'
    ]
  });

  /* ==================== 2. TIU ULTRA-HOTS v60 ==================== */
  M.push({
    id: 'tiu-ultra-hots-v60',
    group: 'TIU',
    title: 'TIU Ultra-HOTS: Analitis Multi-Syarat, Logika 3-Premis, Numerik & Figural Spasial',
    summary: 'Panduan langkah demi langkah untuk 20 soal TIU tingkat lanjut: penjadwalan/meja bundar 8 kursi/gedung 3 lantai, De Morgan & syarat perlu ("hanya jika"), hitungan susul-istirahat/KPK kerja/PPN+denda/kombinasi/domain aljabar/akar sekawan, serta Matriks XOR & Kubus 3D Isometrik.',
    buckets: ['SKD_TIU'],
    subs: ['Analitis Multi-Syarat', 'Silogisme & De Morgan', 'Numerik Cerita Multi-Tahap', 'Aljabar & Bentuk Akar', 'Figural XOR & Kubus 3D'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Penalaran Analitis Multi-Syarat: Jadwal 6 Slot, Meja Bundar 8 Kursi, Sub-Tim & Gedung',
        fam: ['tiu60-analitis-syarat'],
        html: '<p>Soal analitis panjang terlihat rumit jika dicoba secara acak, tetapi selalu hanya menyisakan <b>satu kemungkinan unik</b> bila dikerjakan lewat 4 langkah jangkar:</p>'
          + '<table class="table table-sm"><thead><tr><th>Tipe Soal Analitis</th><th>Strategi Mengunci dalam 45–60 Detik</th></tr></thead><tbody>'
          + '<tr><td><b>1. Penjadwalan &amp; Rute 6 Posisi</b></td><td>Gambar kotak <code>[1][2][3][4][5][6]</code>. Isi <b>posisi pasti</b> dulu (misal <i>N=Senin, R=2</i>), lalu tempelkan <b>blok utuh</b> (seperti <i>K + 2 = M</i> atau rangkaian menempel <i>S–T–U</i>). Uji maksimal 2 cabang tersisa dan coret yang melanggar larangan bersinggungan.</td></tr>'
          + '<tr><td><b>2. Meja Bundar 8 Kursi (1–8)</b></td><td>Gambar lingkaran bernomor 1–8 searah jarum jam (<i>1 berhadapan dengan 5, 2 dengan 6, 3 dengan 7, 4 dengan 8</i>). Kunci jangkar berhadapan dulu (misal <i>A=1, E=5</i>, lalu pasangan tak bersebelahan <i>{B,F}={3,7}</i>), kemudian uji kondisi larangan (<i>D tidak bersebelahan dengan B</i>) untuk menggugurkan cabang salah!</td></tr>'
          + '<tr><td><b>3. Pembagian 2 Sub-Tim (3 vs 3)</b></td><td>Buat dua kolom <code>[Tim I | Tim II]</code>. Ikuti efek domino: kelompokkan pasangan <i>wajib bersama</i> (<code>P=R</code>, <code>U=T</code>), lalu pisahkan pasangan <i>wajib berlawanan</i> (<code>U≠R</code>, <code>Q≠S</code>, <code>Q≠R</code>). Otomatis semua keanggotaan terkunci.</td></tr>'
          + '<tr><td><b>4. Gedung 3 Lantai Barat/Timur &amp; Pemeringkatan</b></td><td>Buat matriks <code>3×2</code> (<code>L3-B/T, L2-B/T, L1-B/T</code>) atau garis vertikal 1..6. Jika <i>Hukum selantai dengan TI</i> dan sisi Timur lantai 2 sudah terisi divisi lain, maka pasangan TI–Hukum otomatis terdorong ke lantai 3!</td></tr>'
          + '</tbody></table>'
          + '<div class="callout"><b>💡 Trik Menghemat Waktu di CAT:</b> Jangan menulis nama lengkap di kertas buram! Gunakan selalu <b>inisial huruf kapital tunggal</b> (<code>K, L, M, N</code>) dan simbol panah <code>&lt;</code> (lebih awal) atau <code>≠</code> (tidak menempel).</div>'
      },
      {
        title: 'Logika 3-Premis, Syarat Perlu ("Hanya Jika") & Ingkaran Majemuk De Morgan',
        fam: ['tiu60-logika-premis'],
        html: '<p>Soal silogisme tersulit memadukan <b>tiga aturan bersyarat</b> plus variasi kata penghubung <i>dan/atau</i> serta kuantor <i>semua/sebagian</i>:</p>'
          + '<table class="table table-sm"><thead><tr><th>Bentuk Logika Formal</th><th>Rumus Ekuivalensi &amp; Kesalahan Fatal yang Harus Dihindari</th></tr></thead><tbody>'
          + '<tr><td><b>1. Syarat Perlu:<br>"A hanya jika B" / "hanya akan A apabila B"</b></td><td><b>A → B</b> (setara kontraposisi: <b>~B → ~A</b>).<br>⚠️ <i>Kesalahan fatal:</i> Mengira artinya <code>B → A</code>! Padahal jika B lengkap, A belum tentu terjadi; namun jika <b>B gagal (~B)</b>, maka <b>A PASTI gagal (~A)</b>.</td></tr>'
          + '<tr><td><b>2. Modus Tollens pada Disjungsi</b><br>P1: <code>(E ∧ U) → (L ∨ I)</code></td><td>Jika muncul fakta <code>~L ∧ ~I</code> (tidak keduanya), itu tepat ingkaran dari <code>(L ∨ I)</code>! Maka akibat Modus Tollens: <code>~(E ∧ U) ≡ ~E ∨ ~U</code>. Bila premis berikutnya memastikan <b>E benar</b>, maka otomatis <b>~U pasti terjadi</b>!</td></tr>'
          + '<tr><td><b>3. Hukum De Morgan pada Kuantor Universal</b></td><td>Negasi pernyataan <b>"Semua x bersifat (P dan Q)"</b>:<br><code>~(∀x (P(x) ∧ Q(x))) ≡ ∃x (~P(x) ∨ ~Q(x))</code><br>Dibaca: <b>"Ada/Sebagian x yang tidak P ATAU tidak Q"</b> (⚠️ BUKAN "semua" dan BUKAN pakai kata penghubung "dan"!).</td></tr>'
          + '<tr><td><b>4. Rantai 3 Premis Partikular–Universal</b></td><td>Rangkai premis universal dulu (<code>~Akreditasi → ~Lolos3x → ~SKB</code>), baru suntikkan premis <i>sebagian</i> (<code>Sebagian Analis → ~Akreditasi</code>) untuk menyimpulkan <b>Sebagian Analis tidak dipanggil SKB</b>.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Numerik Soal Cerita Multi-Tahap: Susul+Jeda BBM, Kerja Bergilir, PPN+Denda & Peluang',
        fam: ['tiu60-numerik-cerita'],
        html: '<p>Empat rumus kunci numerik cerita real-BKN yang sering muncul dengan perangkap dua atau tiga tahap:</p>'
          + '<table class="table table-sm"><thead><tr><th>Tipe Soal Cerita</th><th>Rumus &amp; Langkah Anti-Keliru</th></tr></thead><tbody>'
          + '<tr><td><b>1. Susul-Menyusul dengan Jeda Istirahat</b></td><td>Jangan pakai rumus kilat tanpa mengoreksi posisi saat kendaraan ke-2 berhenti! Hitung <b>jarak masing-masing tepat saat penyusul mulai melaju lagi pasca-jeda</b> (<code>ΔS = S_awal − S_susul</code>), lalu bagi selisih kecepatan: <code>t_sisa = ΔS / (v₂ − v₁)</code>.</td></tr>'
          + '<tr><td><b>2. Proyek Kerja Bergilir (3 Tim)</b></td><td>Ambil <b>Total Pekerjaan = KPK(hari A, hari B, hari C)</b> agar menghindari pecahan rumit! Hitung laju unit/hari tiap tim (misal KPK(12,15,20)=60 → laju 5, 4, 3). Kurangi progres fase 1 &amp; fase 2, baru bagi sisa unit dengan laju tim gabungan fase akhir!</td></tr>'
          + '<tr><td><b>3. Diskon Bertahap + PPN 11% + Denda Keterlambatan PBJ</b></td><td>⚠️ <i>Diskon 10% lalu 5%</i> ≠ 15%, melainkan <code>× 0,90 × 0,95 = × 0,855</code> (14,5%). Lalu hitung <b>PPN 11% dari harga kontrak setelah diskon</b>. Denda <b>1 permil (0,1% = 0,001) per hari</b> keterlambatan umumnya dihitung dari <b>nilai kontrak sebelum PPN</b> (bukan bruto + PPN), baru dikurangkan dari pembayaran bruto!</td></tr>'
          + '<tr><td><b>4. Peluang Keterwakilan Minimal 1 dari 3 Profesi</b></td><td>Untuk memilih 4 dari total <code>(4 + 3 + 2 = 9)</code> pegawai dengan syarat minimal 1 tiap profesi, hanya ada 3 pola distribusi <code>(2,1,1)</code>: jumlahkan <code>C(4,2)C(3,1)C(2,1) + C(4,1)C(3,2)C(2,1) + C(4,1)C(3,1)C(2,2)</code> lalu bagi dengan ruang sampel <code>C(9,4) = 126</code>.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Perbandingan Kuantitatif HOTS: Uji Domain Negatif Pecahan & Trik Selisih Kuadrat/Akar',
        fam: ['tiu60-aljabar-akar'],
        html: '<p>Soal perbandingan <b>P vs Q</b> paling sering menjebak ketika peserta hanya menguji <b>satu</b> angka contoh!</p>'
          + '<ul>'
          + '<li><b>Waspada Domain Pecahan Negatif (<code>−1 &lt; x &lt; 0</code>):</b> Ekspresi seperti <code>Q = x² − x + 1/x</code> sangat sensitif di ujung-ujung interval! Wajib uji <b>DUA titik berjauhan</b> (misalnya <code>x = −0,5</code> dan <code>x = −0,9</code>). Jika satu titik memberi <code>P &gt; Q</code> dan titik lain memberi <code>Q &gt; P</code>, jawabannya pasti <b>Hubungan P dan Q tidak dapat ditentukan</b>!</li>'
          + '<li><b>Identitas Selisih Kuadrat Tahun Kembar:</b> <code>a² − b² = (a − b)(a + b)</code> langsung meruntuhkan angka besar dalam 3 detik (contoh: <code>(2027² − 2023²) / 4050 = (4 × 4050) / 4050 = 4</code>).</li>'
          + '<li><b>Menyederhanakan Akar Ganda <code>√(P ± 2√Q)</code>:</b> Selalu ubah angka di depan akar dalam menjadi tepat <b>2</b> (misal <code>8√2 = 2 × 4√2 = 2√32</code>)! Cari dua bilangan yang bila <i>dijumlah = 18</i> dan <i>dikali = 32</i> → <b>16 dan 2</b>! Sehingga <code>√(18 + 8√2) = √16 + √2 = 4 + √2</code>!</li>'
          + '</ul>'
      },
      {
        title: 'Figural Ultra-HOTS: Matriks XOR, Dual-Transformasi & Kubus Isometrik Panah Berorientasi',
        fam: ['tiu60-figural-spasial'],
        html: '<p>Empat teknik cepat menaklukkan Figural tersulit BKN tanpa menebak-nebak:</p>'
          + cubeGuideSvg
          + '<table class="table table-sm"><thead><tr><th>Jenis Figural Sulit</th><th>Aturan Main &amp; Cara Baca Presisi</th></tr></thead><tbody>'
          + '<tr><td><b>1. Matriks 3×3 Logika XOR</b></td><td>Kolom 3 adalah penggabungan Kolom 1 dan Kolom 2 dengan sifat <b>XOR</b>: setiap segmen garis, diagonal, atau titik yang muncul di <b>KEDUA sel (K1 &amp; K2) saling menghapus</b>; elemen yang muncul di <b>SALAH SATU sel saja tetap tampil</b>. Fokus hanya pada Baris ke-3!</td></tr>'
          + '<tr><td><b>2. Matriks Dual-Transformasi Simultan</b></td><td>Lacak per unsur secara terpisah: misalnya titik hitam pindah +1 kuadran searah jarum jam (<b>CW</b>), cincin biru pindah berlawanan jarum jam (<b>CCW</b>), dan jumlah batang sudut bersiklus <code>1 → 2 → 3</code>.</td></tr>'
          + '<tr><td><b>3. Kubus 3D Isometrik Panah Berorientasi</b></td><td>Setelah jaring dilipat dengan simbol di <b>sisi LUAR</b>, jangan hanya menghafal pasangan sisi berhadapan—cek <b>arah ujung panah menunjuk ke tepi mana</b>! Seperti diagram di atas, lihat selalu 3 sisi yang bertemu di satu sudut (TOP–FRONT–RIGHT) secara serempak.</td></tr>'
          + '<tr><td><b>4. Serial 3 Fitur Simultan</b></td><td>Pisahkan: (a) rotasi jarum per langkah (mis. <code>-45° CCW</code>), (b) pertambahan loncatan posisi titik (mis. <code>+1, +2, +3, +4</code> searah keliling), dan (c) siklus bangun tengah.</td></tr>'
          + '</tbody></table>'
      }
    ],
    tips: [
      'Analitis panjang: pakai <b>inisial 1 huruf</b> dan mulai dari syarat <b>posisi tetap / blok menempel</b>.',
      'Ingat <code>A hanya jika B</code> = <b>A → B</b>; negasi <code>Semua (P dan Q)</code> = <b>Ada (~P ATAU ~Q)</b>.',
      'Numerik PPN + denda PBJ: denda keterlambatan harian dihitung dari <b>harga kontrak sebelum PPN</b>.',
      'Perbandingan aljabar pada <code>-1 &lt; x &lt; 0</code>: selalu uji <b>dua titik ekstrem</b> (mis. <code>-0,5</code> dan <code>-0,9</code>).',
      'Akar ganda <code>√(18 + 8√2)</code>: paksa angka depan akar dalam jadi <b>2</b> → <code>2√32</code> → faktor <code>16 × 2</code> → <b>4 + √2</b>.'
    ]
  });

  /* ==================== 3. TKP ULTRA-HOTS v60 ==================== */
  M.push({
    id: 'tkp-ultra-hots-v60',
    group: 'TKP',
    title: 'TKP Ultra-HOTS: Dilema Birokrasi Berlapis, UU PDP, Shadow AI, WBK & Moderasi ASN',
    summary: 'Pembahasan prinsip skor 5 vs skor 4 tipis untuk 15 skenario dilema birokrasi paling realistis sesuai Core Values BerAKHLAK, UU 27/2022 PDP, PP 94/2021, serta kepekaan sosial-moderasi ASN.',
    buckets: ['SKD_TKP'],
    subs: ['Pelayanan Inklusif & Krisis', 'Jejaring Setara & Kontrak', 'Harmoni & Anti-Gentrifikasi', 'UU PDP & Insiden Siber', 'WBK & Etika Anggaran', 'Pencegahan Radikalisme'],
    famOnly: true,
    allowLong: true,
    sections: [
      {
        title: 'Pelayanan Publik Krisis & Inklusif: Loket Gangguan, Disabilitas Tunarungu & Kanal Cepat Sah',
        fam: ['tkp60-pelayanan'],
        html: '<p>Pada soal TKP tingkat lanjut, hampir semua pilihan terdengar baik—perbedaan <b>Skor 5 vs Skor 4</b> terletak pada kombinasi <b>empati tanpa melanggar keadilan prosedural</b>:</p>'
          + '<ul>'
          + '<li><b>Krisis Digital &amp; Warga Merekam Keluhan:</b> Jangan pernah menutup loket sepihak, merampas ponsel, atau mengintimidasi warga yang merekam secara represif (Skor 1–2). Sikap Skor 5: <b>tetap buka loket, verifikasi berkas manual agar progres pemohon tidak hilang, sampaikan estimasi pemulihan jujur, serta beri kanal konfirmasi proaktif</b>.</li>'
          + '<li><b>Layanan Disabilitas Tunarungu Saat Layar Mati:</b> Melompati urutan antrean secara sepihak tanpa alasan prosedur resmi mengganggu hak pemohon lain (Skor 3), sedangkan menyuruh warga pulang membawa pendamping mengabaikan kewajiban aksesibilitas (Skor 1). Skor 5: <b>berkomunikasi tertulis jelas di tablet/kartu di tempat, jaga urutan hak antreannya, sekaligus ajukan pengadaan fasilitas aksesibilitas ke atasan</b>.</li>'
          + '<li><b>Kenalan Minta Prioritas vs Kanal Resmi:</b> Tolak serobot antrean berdasar hubungan pribadi, tetapi jangan pula kaku menolak bila memang ada <b>kanal layanan cepat resmi</b> yang terbuka bagi siapa pun dengan syarat objektif sah (seperti bukti tiket tugas). Arahkan &amp; bantu ia mendaftar lewat kanal resmi tersebut!</li>'
          + '</ul>'
      },
      {
        title: 'Jejaring Kerja Setara & Mitra Eksternal: Berbagi Data Lintas OPD, Ahli Kritis & Sengketa Kontrak',
        fam: ['tkp60-jejaring'],
        html: '<p>Dalam kolaborasi antar-instansi dan vendor TI, hindari dua kutub salah: <b>mengancam lewat nota tekanan sepihak</b> ataupun <b>membongkar hak cipta/anggaran seenaknya</b>:</p>'
          + '<ul>'
          + '<li><b>Kebuntuan Pertukaran Data Lintas Instansi:</b> Saat OPD mitra khawatir soal risiko privasi/galat TI dan Anda tidak punya kewenangan menghukum mereka, Skor 5 adalah <b>menggelar pertemuan teknis setara untuk memetakan risiko dan menyepakati Perjanjian Kerja Sama (PKS) berbagi data berakses terbatas</b> yang melindungi semua instansi.</li>'
          + '<li><b>Konflik Metodologi dengan Analis Senior:</b> Terima ketajaman ahli dengan merangkulnya secara personal terlebih dahulu, lalu ajak diskusi bersama tim inti memadukan keunggulan dua pendekatan tanpa mengorbankan tenggat maupun kerja rekan lain.</li>'
          + '<li><b>Sengketa UAT Vendor di Luar Lingkup Kontrak:</b> Jangan memodifikasi kode sumber vendor tanpa izin (ilegal) atau menambah biaya darurat di luar kontrak berjalan. Skor 5: <b>kumpulkan dokumen spesifikasi &amp; notulen awal, lalu negosiasikan penyesuaian minimal yang memenuhi fungsi layanan esensial sesuai klausul kontrak sah</b>.</li>'
          + '</ul>'
      },
      {
        title: 'Sosial Budaya Kontemporer: Penataan Pasar Tradisional & Harmoni Lintas Generasi/Dialek',
        fam: ['tkp60-sosbud'],
        html: '<p>Konflik kebijakan daerah dan gesekan internal unit majemuk menguji kecakapan komunikasi sosial ASN:</p>'
          + '<ul>'
          + '<li><b>Penolakan Revitalisasi Pasar Rakyat (Isu Gentrifikasi):</b> Memaksakan proyek memakai aparat ketertiban tanpa dialog memicu eskalasi sosial (Skor 1–2), sedangkan menunda setahun penuh mengorbankan kinerja pembangunan. Skor 5: <b>fasilitasi musyawarah terbuka, dengar aspirasi pedagang, paparkan jaminan proteksi lapak serta skema tarif terjangkau, lalu susun penataan bertahap</b>.</li>'
          + '<li><b>Gesekan Pegawai Senior vs Staf Muda vs Rekan Berlogat Keras:</b> Jangan sekadar diam fokus tugas sendiri atau memisahkan tugas hingga menciptakan sekat (Skor 1–3). Ambil peran aktif sebagai jembatan: <b>gunakan bahasa sederhana (kurangi jargon asing), hormati pengalaman senior, dan bangun empati antarlogat di forum kerja</b>.</li>'
          + '</ul>'
      },
      {
        title: 'TIK Berbasis UU PDP (UU 27/2022), Larangan "Shadow AI" & Protokol Insiden Peretasan (2FA)',
        fam: ['tkp60-tik-pdp'],
        html: '<p>Topik TIK TKP terbaru menguji literasi hukum data pribadi dan respons darurat siber sesuai prinsip profesional:</p>'
          + '<table class="table table-sm"><thead><tr><th>Situasi TIK Berisiko Tinggi</th><th>Kesalahan Fatal (Skor 1–3)</th><th>Protokol Skor 5</th></tr></thead><tbody>'
          + '<tr><td><b>"Shadow AI" Data Bansos</b><br>(NIK + Riwayat Penyakit + Rekening)</td><td>Mengunggah tabel mentah ke situs AI publik gratis/berbayar pribadi (meski nama dihapus, NIK &amp; data kesehatan adalah <b>Data Pribadi Spesifik</b> menurut UU No. 27 Tahun 2022 tentang PDP!), atau menyerah meminta tunda rapat karena tak bisa mengolahnya manual.</td><td><b>Tolak situs AI publik</b>, <b>anonimkan/pisahkan data pribadi</b> di perangkat resmi kantor, olah ringkasan cepat memakai <b>pengolah angka internal aman</b>, lalu sampaikan tepat waktu.</td></tr>'
          + '<tr><td><b>Peretasan Akun Media Sosial Instansi</b><br>(Kredensial Pegawai Mutasi Belum Dicabut)</td><td>Hanya menghapus unggahan tanpa mengganti kata sandi (peretas masih bisa masuk!), atau panik diam menunggu hari Senin/menuduh mantan admin ke publik.</td><td><b>Amankan akun seketika</b> (cabut akses akun lama, ganti kata sandi kuat, aktifkan <b>autentikasi dua faktor / 2FA</b>, hentikan seluruh sesi aktif), <b>simpan log bukti</b> untuk eskalasi CSIRT/TI, bersihkan unggahan asing, lalu siapkan rilis klarifikasi jujur.</td></tr>'
          + '</tbody></table>'
      },
      {
        title: 'Profesionalisme Akuntabel: Tolak Manipulasi WBK, Prioritas Darurat & Anti-Budget-Burning',
        fam: ['tkp60-profesional'],
        html: '<p>Profesionalisme ASN berdiri di atas integritas fakta dan efektivitas publik—bukan sekadar menyenangkan atasan atau menghabiskan anggaran:</p>'
          + '<ul>'
          + '<li><b>Tekanan Memoles Angka Predikat WBK (81,5% → 85%):</b> Menghitung pengaduan yang baru dibalas normatif awal sebagai "selesai" mengkhianati makna Wilayah Bebas dari Korupsi (Skor 1–2). Skor 5: <b>sampaikan data riil 81,5% secara santun disertai rincian faktual, serta ajukan paparan progres objektif plus rencana percepatan penyelesaian</b>.</li>'
          + '<li><b>Beban Tugas Bersamaan + Cuti Darurat Rekan + Agenda Keluarga:</b> Mengarang angka perkiraan cepat atau melempar tanggung jawab inti ke pegawai magang melanggar akuntabilitas (Skor 1–3). Skor 5: <b>petakan estimasi durasi dan urgensi secara jujur kepada atasan untuk menyepakati prioritas/dukungan tim cadangan</b> sembari menuntaskan pekerjaan paling kritis.</li>'
          + '<li><b>Anti-"Budget Burning" Akhir Tahun (Rapat Hotel Luar Provinsi):</b> Meski kuitansi sah secara administratif, menghamburkan sisa pagu untuk kegiatan non-esensial melanggar prinsip <i>value for money</i>. Skor 5: <b>sampaikan pandangan objektif di forum resmi agar rapat diefisienkan di aula kantor dan sisa anggaran dikembalikan atau dialihkan lewat prosedur revisi sah</b>.</li>'
          + '</ul>'
      },
      {
        title: 'Anti-Radikalisme & Moderasi ASN: Deteksi Dini Rekrutmen CPNS & Hoaks SARA Seleksi JPT',
        fam: ['tkp60-radikal'],
        html: '<p>Hadapi paparan paham anti-konstitusi maupun politik identitas di lingkungan kerja secara terukur, santun, dan institusional:</p>'
          + '<ul>'
          + '<li><b>Indoktrinasi Anti-Konstitusi di Forum Kajian CPNS Baru:</b> Mendebat terbuka seorang diri berisiko konfrontasi emosional tanpa penyelesaian sistemik, sedangkan membiarkan 2 bulan memberi ruang perekrutan meluas. Skor 5: <b>amankan bukti materi/pesan tanpa memviralkannya ke media sosial, berdialog penguatan wawasan kebangsaan &amp; Pancasila dengan CPNS baru, lalu laporkan berjenjang ke pimpinan/unit pengawasan (APIP)</b>.</li>'
          + '<li><b>Pesan Berantai SARA Menjelang Seleksi Terbuka JPT:</b> Ikut diam "netral" membiarkan pembusukan meritokrasi terus berputar di grup pegawai, sementara menyebarkan tangkapan layar ke grup alumni justru memperluas konten provokatif. Skor 5: <b>luruskan secara santun bahwa seleksi ASN menganut sistem merit berbasis kompetensi tanpa diskriminasi SARA, putus rantai penyebaran pesan provokatif, dan gunakan kanal pengawasan resmi bila terus berlanjut</b>.</li>'
          + '</ul>'
      }
    ],
    tips: [
      'Pelayanan Krisis/Disabilitas: selalu cari solusi <b>adil menjaga hak antrean + aksesibel seketika + usul perbaikan sistem</b>.',
      '<b>UU 27/2022 PDP:</b> NIK, rekam medis/penyakit, dan data keuangan adalah data pribadi spesifik — haram diunggah ke AI publik!',
      'Akun resmi diretas: <b>Cabut akses lama → Ganti sandi → Aktifkan 2FA → Hentikan sesi → Simpan log → Hapus &amp; Klarifikasi</b>.',
      '<b>Anti-Budget-Burning &amp; Anti-Manipulasi WBK:</b> selalu bela kejujuran data dan efisiensi anggaran lewat mekanisme sah.',
      'Deteksi dini ekstremisme/SARA: <b>lindungi korban/CPNS baru + amankan bukti tertutup (jangan viralkan!) + eskalasi berjenjang ke APIP</b>.'
    ]
  });
})();
