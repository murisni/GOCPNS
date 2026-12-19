/* Revisi editorial TKP. Urutan tindakan dalam setiap kasus mengikuti skor 5–1.
   Huruf yang disimpan pada rekaman lama dipertahankan untuk revisi ejaan. */
(() => {
  const bank = window.MASTER_DB.SKD_TKP;
  const questions = new Map(bank.map(question => [question.id, question]));
  const letters = 'ABCDE';

  function revise(id, prompt, trick, responses, topic) {
    const question = questions.get(typeof id === 'number' ? `SKD-TKP-EB-${id}` : id);
    if (!question) return;

    const options = [];
    const scores = [];
    for (const [rank, [letter, action]] of responses.entries()) {
      const index = letters.indexOf(letter);
      options[index] = `${letter}. ${action}`;
      scores[index] = 5 - rank;
    }
    Object.assign(question, {
      q: prompt, options, scores, ans: scores.indexOf(5), trick,
      explanation: responses.map(([, , reason], rank) => `Skor ${5 - rank} — ${reason}`).join('\n'),
      revision: 140
    });
    if (topic) {
      question.sub = topic;
      question.fam = topic;
    }
  }

  revise(432,
    'Anda bertugas sebagai resepsionis hotel. AC kamar seorang tamu rusak. Ia sudah membuka formulir keluhan hotel, tetapi belum tahu cara mengirimnya. SOP mewajibkan keluhan dicatat di portal agar tamu mendapat nomor laporan. Resepsionis boleh mendampingi pengisian dan bertugas meneruskan laporan. Bagian teknis menentukan jadwal pemeriksaan dan perbaikan. Apa tindakan yang paling tepat?',
    'Cari tindakan yang membantu tamu sampai laporan tercatat dan diteruskan, dengan jadwal penanganan tetap ditetapkan bagian teknis.', [
      ['A', 'Dengarkan keluhan, dampingi tamu sampai mendapat nomor laporan, lalu teruskan laporan ke bagian teknis.', 'Keluhan tercatat, tamu dapat melacak laporan, dan bagian teknis mendapat informasi untuk menindaklanjuti.'],
      ['B', 'Dampingi tamu mengirim formulir dan berikan nomor laporannya. Tunggu bagian teknis melihat laporan di antrean portal.', 'Keluhan tercatat, tetapi langkah penerusan yang menjadi tugas resepsionis dilewatkan.'],
      ['C', 'Peragakan pengisian formulir, lalu minta tamu menyelesaikan dan mengirimkannya sendiri di kamar.', 'Tamu mendapat petunjuk praktik, tetapi belum dipastikan bisa mengirim laporan.'],
      ['D', 'Dengarkan keluhan, kirim tautan portal, dan arahkan tamu membaca petunjuk di sana.', 'Petugas memberi petunjuk kanal, padahal tamu sudah mencapai formulir dan perlu bantuan mengirim.'],
      ['E', 'Tulis keluhan di buku meja depan dan janjikan AC selesai diperbaiki hari itu tanpa membuat laporan di portal.', 'Keluhan melewati pencatatan resmi dan petugas menjanjikan hasil di luar kewenangannya.']
    ]);

  revise(119,
    'Anda bertugas di meja informasi layanan kependudukan. Seorang warga datang dengan cemas karena KTP-nya hilang dan ia belum memahami cara mengajukan penggantian. SOP di kantor Anda membolehkan petugas informasi membantu pengisian dan mengecek berkas sebelum warga mengambil antrean verifikasi. Apa tindakan Anda?',
    'Bedakan bantuan mengurangi kesalahan berkas dari pemberian prioritas di luar antrean resmi.', [
      ['D', 'Tenangkan warga, jelaskan persyaratan dan estimasi resmi, bantu isi formulir dan periksa berkas, lalu arahkan ke antrean verifikasi.', 'Warga mendapat bantuan menyelesaikan persiapan tanpa mengubah persyaratan atau urutan layanan.'],
      ['A', 'Jelaskan persyaratan dan estimasi resmi, beri formulir, lalu tunjukkan antrean verifikasi.', 'Informasinya lengkap, tetapi warga yang belum memahami pengajuan masih harus mengisi dan memeriksa sendiri.'],
      ['E', 'Berikan formulir dan tunjukkan daftar persyaratan di meja informasi.', 'Warga mendapat bahan untuk memulai, tetapi alur verifikasi dan perkiraan waktu belum dijelaskan.'],
      ['C', 'Sampaikan bahwa verifikasi membutuhkan waktu dan minta warga mencari langkahnya di papan informasi.', 'Ada rujukan informasi, tetapi petugas belum memanfaatkan kesempatan menjelaskan langkah yang dibutuhkan.'],
      ['B', 'Selipkan berkas warga langsung ke meja verifikasi di depan antrean karena KTP diperlukan untuk bekerja.', 'Kebutuhan warga tidak memberi dasar untuk mendahulukannya di luar prosedur.']
    ]);

  revise(128,
    'Anda bertugas di loket izin usaha. Permohonan seorang warga sudah lengkap, tetapi tertahan di perpindahan berkas antarunit. Warga tidak perlu mengajukan ulang. Anda bisa menelusuri status dan meneruskan hambatan, sedangkan kepala unit berwenang mengatur penyelesaiannya. Apa tindakan yang paling tepat?',
    'Tindak lanjuti hambatan di dalam instansi dan beri warga kepastian kapan status akan diperbarui.', [
      ['A', 'Minta maaf, konfirmasi status, catat hambatan untuk diteruskan ke kepala unit, lalu beri warga waktu pembaruan dan nomor yang bisa dihubungi.', 'Petugas memberi kepastian informasi sekaligus menggerakkan tindak lanjut internal tanpa menjanjikan tanggal keputusan.'],
      ['C', 'Minta maaf, konfirmasi status, dan teruskan hambatan ke kepala unit tanpa menyepakati pembaruan informasi dengan warga.', 'Hambatan ditangani pihak yang berwenang, tetapi warga belum tahu kapan dan bagaimana mendapat kabar.'],
      ['E', 'Jelaskan posisi berkas dan berikan kanal untuk mengecek status, tanpa meneruskan kendala yang sudah diketahui.', 'Informasi membantu warga, tetapi penyebab internal belum ditindaklanjuti.'],
      ['B', 'Minta warga mengajukan kembali berkas lengkap agar masuk antrean baru.', 'Pengajuan ulang menambah beban warga dan tidak mengatasi penyebab keterlambatan.'],
      ['D', 'Lewati pemeriksaan antarunit dan terbitkan izin sendiri agar warga segera mendapat hasil.', 'Tindakan melewati pemeriksaan wajib dan melampaui kewenangan petugas.']
    ]);

  revise(249,
    'Anda membantu sebuah perpustakaan kelurahan sebagai relawan. Pengelola membutuhkan bantuan mendata buku sebelum program baca untuk anak dimulai. Anda mampu membantu dua jam setiap pekan. Bagaimana Anda menggunakan kesempatan ini untuk berkontribusi?',
    'Nilai apakah tindakan dapat dilakukan dari peran sekarang, sesuai kebutuhan, dan bisa dipertanggungjawabkan.', [
      ['D', 'Sepakati dua jam per pekan, ikuti cara pendataan pengelola, dan laporkan buku yang sudah selesai didata.', 'Kontribusi sesuai kebutuhan dan kapasitas, serta hasilnya dapat dipakai dan dilanjutkan pengelola.'],
      ['B', 'Ambil satu giliran pendataan agar pekerjaan mulai berjalan, lalu sampaikan bahwa Anda belum mengambil jadwal lanjutan.', 'Ada bantuan nyata dan keterbukaan, tetapi kebutuhan beberapa pekan belum terjawab.'],
      ['C', 'Bagikan pengumuman kebutuhan relawan di lingkungan sekitar tanpa mengambil bagian pendataan yang bisa Anda bantu.', 'Ajakan bisa menambah tenaga, tetapi belum menjawab kebutuhan saat Anda sudah bisa membantu.'],
      ['A', 'Tunggu ada surat penunjukan sebagai koordinator sebelum menawarkan bantuan pendataan.', 'Bantuan yang tersedia tertunda oleh jabatan yang tidak disyaratkan.'],
      ['E', 'Janjikan akan menuntaskan seluruh pendataan sendiri tanpa menghitung waktu dan menyepakati cara kerja.', 'Janji melebihi kapasitas dan berisiko membuat kebutuhan pengelola tidak terpenuhi.']
    ], 'Sosial Budaya');

  revise(266,
    'Anda memimpin perusahaan kerajinan yang membuka lowongan penyortir produk. Seorang pelamar penyandang disabilitas memenuhi syarat administrasi. Ketelitian menyortir dinilai melalui uji praktik, dan posisi meja dapat disesuaikan tanpa mengubah standar hasil kerja. Bagaimana Anda menindaklanjuti lamarannya?',
    'Gunakan ukuran kompetensi yang sama dan singkirkan hambatan akses yang tidak sedang dinilai.', [
      ['A', 'Tanyakan kebutuhan akses, sediakan penyesuaian yang relevan, lalu nilai hasil praktik dengan rubrik yang sama.', 'Pelamar mendapat kesempatan yang setara dan keputusan tetap berdasarkan kemampuan untuk pekerjaan itu.'],
      ['D', 'Jadwalkan uji dengan rubrik yang sama, tetapi tunggu sampai ada kendala pada hari tes sebelum memeriksa kebutuhan akses.', 'Seleksi tetap terbuka, tetapi hambatan yang dapat dipersiapkan berisiko mengganggu penilaian.'],
      ['E', 'Nilai pengalaman dari berkas saja untuk pelamar ini, sedangkan kandidat lain mengikuti uji praktik.', 'Ada pertimbangan pengalaman, tetapi dasar perbandingan ketelitian menjadi berbeda.'],
      ['C', 'Langsung terima pelamar karena ingin menunjukkan kepedulian perusahaan.', 'Keputusan dibuat tanpa menilai keterampilan yang dibutuhkan.'],
      ['B', 'Gugurkan lamaran karena menganggap penyandang disabilitas tidak dapat mencapai target kerja.', 'Keputusan didasarkan pada asumsi dan menutup peluang menilai kompetensi.']
    ], 'Sosial Budaya');

  revise(483,
    'Rekap yang menjadi tanggung jawab Anda harus dikirim pukul 15.00. Pukul 13.30, atasan meminta bantuan merapikan lampiran laporan untuk rapat pukul 15.30. Menyiapkan lampiran boleh dibagi kepada staf, sedangkan isi akhir dan persetujuan laporan tetap menjadi tanggung jawab atasan. Anda perlu sekitar satu jam untuk menuntaskan rekap, dan jumlah lampiran belum jelas. Apa tindakan Anda?',
    'Pastikan dua tenggat dan kapasitasnya jelas, sepakati pembagian kerja, dan hormati pemilik keputusan akhir.', [
      ['C', 'Sampaikan progres dan tenggat rekap, pastikan bagian lampiran yang diperlukan, lalu sepakati prioritas atau pembagian dengan atasan.', 'Dua tenggat dan batas bantuan dipertimbangkan sebelum ada komitmen. Atasan tetap bertanggung jawab atas laporan.'],
      ['E', 'Sampaikan perkiraan waktu rekap dan usulkan rekan yang mungkin tersedia, tetapi belum mengonfirmasi bagian lampiran yang perlu dibantu.', 'Pilihan ini membuka alternatif, tetapi ruang lingkup bantuan dan keputusan penugasan masih perlu disepakati.'],
      ['A', 'Beritahu atasan bahwa Anda menyelesaikan rekap dahulu dan baru akan melihat lampiran jika masih ada waktu.', 'Tenggat rekap dijaga dan atasan diberi kabar, tetapi kedua tugas belum dikoordinasikan.'],
      ['D', 'Tolak dengan sopan tanpa menjelaskan tenggat rekap atau menawarkan pilihan lain.', 'Anda menjaga pekerjaan yang sedang berjalan, tetapi atasan belum mempunyai informasi untuk menata bantuan.'],
      ['B', 'Tinggalkan rekap dan langsung ambil alih seluruh laporan hingga tahap persetujuan.', 'Tenggat rekap berisiko terlewat dan tahap persetujuan di luar lingkup bantuan.']
    ]);

  revise(283,
    'Anda bertugas di pusat kebugaran. Seorang anggota melaporkan lewat telepon bahwa pembayaran iurannya muncul dua kali. Pengaduan harus tercatat di sistem dengan nomor tiket. Anda boleh mencatat laporan atas nama anggota, sedangkan bagian keuangan memeriksa transaksi dan memutuskan pengembalian dana. Apa yang Anda lakukan?',
    'Catat bukti secukupnya, berikan nomor tiket, dan teruskan pemeriksaan ke bagian yang berwenang.', [
      ['C', 'Verifikasi identitas sesuai prosedur, catat dua referensi transaksi, beri nomor tiket, dan teruskan ke bagian keuangan.', 'Penanganan dapat ditelusuri dan keputusan pengembalian tetap dilakukan petugas berwenang.'],
      ['A', 'Verifikasi identitas dan buat tiket, lalu berikan nomornya tanpa memberi tahu bagian keuangan.', 'Pengaduan tercatat, tetapi pihak yang harus memeriksa belum menerima penerusan.'],
      ['B', 'Pandu anggota membuat tiket sendiri, walaupun Anda sudah dapat mencatat laporan melalui telepon.', 'Kanal yang dipilih sah, tetapi anggota harus mengulang pelaporan untuk mendapat nomor tiket.'],
      ['D', 'Arahkan anggota ke kasir pada kunjungan berikutnya tanpa mencatat pengaduan sekarang.', 'Rujukan mungkin berguna, tetapi pemeriksaan tertunda dan tidak ada rekam tindak lanjut.'],
      ['E', 'Janjikan uang kembali pada hari itu sebelum transaksi diverifikasi.', 'Janji melampaui peran petugas dan mendahului pemeriksaan.']
    ]);

  revise(816,
    'Seorang penghuni menghubungi petugas gedung karena lampu koridor lantainya mati. Portal pengaduan sedang mengalami gangguan. Prosedur gangguan mengizinkan tiket sementara lewat buku kendali, dan teknisi harus dihubungi segera jika gangguan menyangkut jalur lewat. Apa yang Anda lakukan?',
    'Gunakan jalur cadangan yang diizinkan, teruskan risiko keselamatan, dan lengkapi jejak laporan setelah sistem pulih.', [
      ['B', 'Catat lokasi dan waktu laporan di buku kendali, beri tahu teknisi, lalu pindahkan tiket ke portal setelah pulih.', 'Risiko segera ditangani dan jejak laporan tetap terhubung dengan proses resmi.'],
      ['A', 'Hubungi teknisi dan sampaikan lokasinya, tetapi lewatkan catatan karena portal sedang mati.', 'Tindakan cepat, tetapi bukti laporan dan pemantauan pekerjaan tidak tersedia.'],
      ['D', 'Buat catatan sementara dan tunggu pergantian sif untuk menyerahkannya kepada teknisi.', 'Informasi tersimpan, tetapi penerusan kondisi yang perlu ditangani segera tertunda.'],
      ['E', 'Minta penghuni memantau portal dan membuat laporan ulang setelah sistem pulih.', 'Kendala aplikasi dialihkan ke penghuni dan risiko lorong gelap belum ditangani.'],
      ['C', 'Nyatakan kasus selesai dan ubah jadwal perawatan tanpa mengonfirmasi kondisi kepada teknisi.', 'Penyelesaian dilaporkan tanpa pemeriksaan dan laporan risiko hilang dari tindak lanjut.']
    ]);
  revise(120,
    'Seorang warga di loket perizinan belum mendapat kabar setelah menyerahkan dokumen beberapa minggu lalu. Data awal menunjukkan berkasnya mungkin belum dikaitkan dengan nomor permohonan. Anda dapat meminta unit verifikasi menelusuri catatan penerimaan. Apa yang Anda lakukan?',
    'Amankan bukti penerimaan, lakukan penelusuran internal, dan beri batas waktu pembaruan yang dapat dipenuhi.', [
      ['A', 'Cocokkan tanda terima dengan catatan awal, buat tiket penelusuran untuk tim verifikasi, dan sepakati waktu memberi kabar.', 'Bukti pengajuan diperiksa tanpa membebani pemohon, dan kasus memiliki tindak lanjut yang bisa dipantau.'],
      ['B', 'Cocokkan tanda terima dan buat tiket penelusuran, lalu minta warga mengecek sendiri apakah tiket sudah ditangani.', 'Penelusuran dimulai, tetapi petugas belum menyediakan jadwal pembaruan kepada warga.'],
      ['C', 'Jelaskan rentang waktu layanan umum dan berikan kanal pengecekan mandiri.', 'Ada informasi umum, tetapi anomali nomor permohonan yang sudah diketahui tidak diperiksa.'],
      ['D', 'Minta warga menyerahkan semua dokumen lagi sebelum unit verifikasi menelusuri tanda terima.', 'Warga menanggung pengulangan yang belum terbukti perlu.'],
      ['E', 'Buat pengajuan baru atas nama warga dan letakkan berkasnya di awal antrean.', 'Ada risiko permohonan ganda dan urutan layanan diubah tanpa dasar.']
    ]);

  revise(210,
    'Beberapa menit sebelum Anda berangkat untuk membuka rapat komunitas, sebuah piring pecah di lantai dapur rumah. Anak kecil akan melewati area itu, dan hanya Anda yang bisa mengamankan lokasi. Rekan panitia bisa membuka rapat jika dikabari. Bagaimana Anda bertindak?',
    'Tangani bahaya yang mendesak sambil memberi kesempatan pihak lain menyesuaikan rencana.', [
      ['A', 'Tutup akses ke area pecahan, kabari rekan agar membuka rapat, lalu bersihkan lantai dan konfirmasi perkiraan waktu kedatangan.', 'Anak terlindungi dan rapat bisa dimulai dengan pembagian peran yang jelas.'],
      ['B', 'Tutup akses dan bersihkan lantai, lalu kabari panitia sebelum berangkat.', 'Bahaya ditangani, tetapi panitia terlambat mendapat waktu untuk menyiapkan pembuka.'],
      ['C', 'Kabari panitia bahwa Anda terlambat, lalu amankan dan bersihkan lantai tanpa memastikan siapa yang membuka rapat.', 'Kelompok mendapat kabar, tetapi kelangsungan agenda belum dikoordinasikan.'],
      ['D', 'Tunda keberangkatan dan kerjakan semuanya tanpa memberi tahu panitia.', 'Risiko di rumah ditangani, tetapi pihak yang menunggu tidak dapat mengatur rapat.'],
      ['E', 'Berangkat tepat waktu dan biarkan pecahan tetap terbuka di jalur yang akan dilewati anak.', 'Situasi keselamatan yang sudah diketahui dibiarkan.']
    ]);

  revise(221,
    'Saat antrean layanan bank panjang, seorang nasabah lanjut usia mengatakan ia kesulitan berdiri. Bank menyediakan kursi tunggu dan loket prioritas untuk kategori yang diumumkan. Anda dapat memeriksa kelayakan dan membantu memindahkan antrean ke loket itu. Apa respons Anda?',
    'Gunakan fasilitas yang memang disediakan dan pastikan penerapannya mengikuti kriteria yang berlaku untuk semua.', [
      ['A', 'Tawarkan kursi, cek kelayakan untuk loket prioritas, dan bantu alihkan antrean melalui petugas sesuai ketentuan.', 'Kebutuhan segera ditangani dan prioritas diterapkan secara adil.'],
      ['B', 'Tawarkan kursi dan tunjukkan loket prioritas agar nasabah menanyakan kelayakannya sendiri.', 'Fasilitas diperkenalkan, tetapi nasabah masih perlu berpindah dan mencari kepastian sendiri.'],
      ['C', 'Tawarkan kursi sambil mempertahankan nomor antrean semula tanpa mengecek fasilitas prioritas.', 'Kebutuhan untuk duduk tertangani, tetapi dukungan resmi yang relevan belum diperiksa.'],
      ['D', 'Minta nasabah terus menunggu karena nomor antreannya belum dipanggil tanpa memberi bantuan yang tersedia.', 'Urutan terjaga, tetapi kebutuhan nyata nasabah diabaikan.'],
      ['E', 'Panggil nasabah melewati seluruh antrean tanpa menggunakan kriteria atau loket khusus.', 'Urutan diubah tanpa menerapkan prosedur prioritas yang tersedia.']
    ]);

  revise(226,
    'Anda melakukan audit sekolah. Sebelum pemeriksaan selesai, pihak sekolah menawarkan uang tunai pribadi untuk mengganti ongkos Anda. Ongkos perjalanan sudah dibiayai oleh kantor dan pedoman penugasan meminta semua tawaran dari pihak yang diperiksa dicatat pada saluran internal. Uang belum Anda terima. Apa tindakan Anda?',
    'Lindungi independensi penugasan dengan menolak tawaran dan membuat catatan melalui saluran yang ditetapkan.', [
      ['A', 'Tolak dengan sopan, jelaskan mekanisme biaya resmi, dan catat tawaran melalui saluran yang ditetapkan.', 'Tidak ada penerimaan dana dan rekam integritas penugasan tetap lengkap.'],
      ['B', 'Tolak dan jelaskan bahwa ongkos sudah dibiayai kantor tanpa mencatat tawaran.', 'Independensi pembayaran dijaga, tetapi kewajiban dokumentasi belum dipenuhi.'],
      ['D', 'Tolak uangnya, lalu usulkan agar pihak sekolah mengirim paket hadiah setelah pemeriksaan selesai.', 'Uang tunai ditolak, tetapi hadiah pengganti mempertahankan konflik kepentingan.'],
      ['C', 'Terima uang sementara untuk dikembalikan sesudah hasil pemeriksaan keluar.', 'Penerimaan sementara dapat dihindari dan menimbulkan risiko selama proses pemeriksaan.'],
      ['E', 'Terima uang tanpa pencatatan karena dianggap di luar substansi pemeriksaan.', 'Dana dari pihak yang diperiksa diterima dan disembunyikan dari proses resmi.']
    ]);

  revise(243,
    'Kamera inventaris kantor terjatuh dan rusak saat berada dalam tanggung jawab Anda. Sistem aset mengharuskan kerusakan dilaporkan sebelum perbaikan dan hanya teknisi yang ditunjuk boleh membongkar perangkat. Apa tindakan Anda?',
    'Jaga kondisi barang dan bukti kejadian agar penanganan dapat dicatat oleh pengelola aset.', [
      ['D', 'Amankan kamera, laporkan kronologi secara jujur, dan ikuti prosedur pemeriksaan serta tindak lanjut pengelola aset.', 'Kondisi barang dan jejak tanggung jawab terjaga, serta kerusakan dinilai petugas berwenang.'],
      ['A', 'Sampaikan secara lisan kepada pengelola dan tunggu tindak lanjut tanpa mengisi catatan kerusakan yang diminta.', 'Pengelola mendapat kabar, tetapi pelaporan resmi belum lengkap.'],
      ['B', 'Sisihkan kamera dan tanyakan prosedur kepada rekan sebelum memberi tahu pengelola aset.', 'Kamera diamankan, tetapi pelaporan tertunda dan belum sampai pada pihak yang bertanggung jawab.'],
      ['C', 'Bawa kamera ke tempat servis pribadi dan laporkan setelah pembongkaran.', 'Niat memperbaiki ada, tetapi pemeriksaan awal dan ketentuan teknisi dilangkahi.'],
      ['E', 'Kembalikan kamera ke lemari tanpa melaporkan kerusakan.', 'Kerusakan disembunyikan dan pengguna berikutnya bisa menerima barang yang tidak siap dipakai.']
    ]);

  revise(244,
    'Atasan meminta Anda menuntaskan dokumen sebelum kantor tutup. Anda sudah berjanji mengantar pasangan ke kontrol medis yang waktunya bertabrakan. Ada dua bagian dokumen yang bisa disiapkan lebih awal dan satu bagian yang boleh diserahkan kepada rekan dengan persetujuan atasan. Apa respons Anda?',
    'Sampaikan benturan jadwal sebelum membuat komitmen dan tawarkan pembagian kerja yang bisa dipastikan.', [
      ['C', 'Sampaikan benturan waktu, tawarkan menyelesaikan dua bagian lebih awal, dan sepakati penanggung jawab bagian terakhir bersama atasan.', 'Kebutuhan keluarga disampaikan secara wajar dan tenggat kerja punya rencana serta penanggung jawab.'],
      ['A', 'Sampaikan benturan dan minta atasan menentukan pengganti, tanpa menjelaskan bagian yang bisa Anda selesaikan.', 'Atasan mengetahui kendala, tetapi masih harus mencari sendiri cara memecah pekerjaan.'],
      ['B', 'Minta keluarga mencari pendamping lain dan mulai lembur tanpa memeriksa opsi pembagian yang tersedia.', 'Tugas dijaga, tetapi keputusan mengabaikan kemungkinan memenuhi kedua komitmen.'],
      ['D', 'Serahkan bagian terakhir ke rekan tanpa menyepakatinya dengan atasan.', 'Ada upaya membagi pekerjaan, tetapi alih tugas belum disetujui.'],
      ['E', 'Tinggalkan semua dokumen saat jadwal berangkat tiba tanpa memberi kabar.', 'Tenggat dan alih tanggung jawab tidak dikelola.']
    ]);

  revise(246,
    'Atasan meminta Anda menyiapkan ringkasan dari perangkat analisis yang belum pernah Anda pakai. Ringkasan dibutuhkan dua hari lagi. Anda boleh mengolah bahan dan menyusun ringkasan, tetapi hasil analisis wajib diperiksa staf yang kompeten sebelum disampaikan. Apa tindakan Anda?',
    'Terima bagian yang bisa dikerjakan, jelaskan kebutuhan belajar, dan jadwalkan pemeriksaan sebelum tenggat.', [
      ['B', 'Konfirmasi hasil yang diminta, jelaskan keterbatasan Anda, pelajari alur bersama staf terkait, dan atur pemeriksaan hasil sebelum tenggat.', 'Anda membangun kemampuan sambil memastikan hasil divalidasi dan jadwal realistis.'],
      ['A', 'Terima bagian penyusunan ringkasan dan minta staf ahli menangani pengolahan data, dengan pembagian disetujui atasan.', 'Hasil dapat disiapkan dengan aman, tetapi kesempatan mengembangkan keterampilan pengolahan belum dimanfaatkan.'],
      ['D', 'Baca panduan sendiri dan kerjakan seluruh bahan, baru mencari pemeriksa ketika laporan sudah hampir jatuh tempo.', 'Ada inisiatif belajar, tetapi slot pemeriksaan tidak diamankan.'],
      ['E', 'Tolak seluruh tugas tanpa membahas bagian yang bisa Anda tangani.', 'Keterbatasan diakui, tetapi kesempatan berkontribusi dan mengelola risiko bersama dilewatkan.'],
      ['C', 'Kirim hasil analisis sebagai final agar pekerjaan terlihat selesai tanpa menjalani pemeriksaan yang diwajibkan.', 'Hasil belum divalidasi dan ketentuan penugasan dilanggar.']
    ]);

  revise(248,
    'Ketika memeriksa dokumen seleksi penyedia, Anda menemukan waktu unggah peserta telah diubah setelah batas pengiriman. Log perubahan tersedia dan Anda bertugas menjaga berkas, sementara unit pengawasan memeriksa dugaan pelanggaran. Apa tindakan Anda?',
    'Lindungi log dan gunakan jalur pemeriksaan yang berwenang tanpa menyimpulkan kesalahan sebelum diverifikasi.', [
      ['B', 'Simpan log dan dokumen sesuai prosedur, catat fakta, lalu teruskan ke unit pengawasan agar diperiksa.', 'Bukti yang dapat diperiksa tetap terjaga dan penanganan berada pada pihak berwenang.'],
      ['C', 'Laporkan ke atasan melalui kanal internal, tetapi belum menyertakan atau mengamankan log yang tersedia.', 'Jalur internal dipakai, tetapi informasi penting berisiko hilang atau memperlambat pemeriksaan.'],
      ['A', 'Minta penjelasan rekan secara pribadi tanpa menyimpan log atau melaporkan temuan.', 'Klarifikasi informal saja tidak menyediakan pemeriksaan independen atau perlindungan bukti.'],
      ['D', 'Umumkan nama rekan yang Anda curigai di rapat sebelum dilakukan pemeriksaan.', 'Dugaan diungkap secara terbuka tanpa verifikasi dan dapat mengganggu proses.'],
      ['E', 'Hapus catatan perubahan agar proyek bisa diteruskan sesuai target waktu.', 'Tindakan merusak bahan pemeriksaan dan mengabaikan integritas seleksi.']
    ]);

  revise(254,
    'Anda memimpin tim acara yang mulai empat hari lagi. Seorang anggota tidak bisa tinggal setelah jam kerja karena tanggungan keluarga, tetapi ia masih sanggup memeriksa daftar peserta dari rumah. Tim membutuhkan seorang petugas untuk uji lokasi malam ini. Apa yang Anda lakukan?',
    'Bedakan tugas yang wajib hadir dari kontribusi yang dapat dikerjakan terpisah, lalu pastikan tenggat keduanya jelas.', [
      ['C', 'Konfirmasi kapasitas anggota secara pribadi, sepakati tenggat pemeriksaan daftar, dan bagi uji lokasi kepada anggota yang tersedia.', 'Kebutuhan acara tertutup dan anggota tetap diminta berkontribusi secara realistis.'],
      ['A', 'Atur pengganti untuk uji lokasi dan bebaskan anggota dari seluruh pekerjaan tanpa membahas kontribusi lain.', 'Uji lokasi tertangani, tetapi potensi kontribusi yang tersedia tidak digunakan.'],
      ['B', 'Tawarkan pemeriksaan daftar dari rumah dan tunda penetapan petugas uji lokasi hingga rapat berikutnya.', 'Tugas anggota disesuaikan, tetapi pemilik pekerjaan yang mendesak belum jelas.'],
      ['D', 'Pertahankan jadwal malam yang sama dan biarkan kelompok mengatasi sendiri ketidakhadirannya.', 'Pembagian terlihat seragam, tetapi kendala sudah diketahui dan tindak lanjut tidak direncanakan.'],
      ['E', 'Umumkan urusan keluarga anggota di grup dan keluarkan dia dari tim tanpa pembicaraan.', 'Privasi dilanggar dan keputusan mengabaikan kontribusi yang masih mungkin dilakukan.']
    ]);

  revise(424,
    'Dalam rapat, seorang rekan mengusulkan alur verifikasi berbeda dari usulan Anda. Ia membawa contoh berkas yang terlewat pada alur lama. Tim harus memilih rancangan hari ini berdasarkan waktu proses dan risiko kesalahan. Apa sikap Anda?',
    'Nilai alasan dan data dari dua rancangan memakai kriteria yang sama sebelum membuat keputusan.', [
      ['B', 'Minta rekan menjelaskan contoh, bandingkan dampak kedua rancangan dengan kriteria rapat, dan revisi usulan Anda bila datanya mendukung.', 'Usulan diuji dengan ukuran bersama dan masukan dapat mengubah keputusan.'],
      ['A', 'Dengarkan alasannya dan ajukan uji terbatas, tetapi belum membandingkan contoh dengan data pada usulan Anda.', 'Uji memberi bahan tambahan, tetapi keputusan hari ini masih memerlukan perbandingan langsung.'],
      ['D', 'Serahkan pilihan kepada pimpinan rapat dan mintalah agar contoh dari rekan dicatat.', 'Bukti tidak hilang, tetapi Anda melewatkan kesempatan membantu analisis yang diperlukan forum.'],
      ['C', 'Pertahankan usulan sampai rekan dari unit yang lebih senior mendukung perubahan.', 'Bobot argumen bergantung pada kedudukan, padahal contoh dapat diperiksa sekarang.'],
      ['E', 'Minta peserta menyetujui usulan awal dan abaikan data baru agar rapat cepat selesai.', 'Keputusan dibuat dengan menutup informasi yang relevan dengan risiko kesalahan.']
    ]);

  revise(425,
    'Di ruang pelayanan Anda, penggunaan ponsel pribadi dilarang selama loket aktif karena berkas pemohon terlihat di meja. Anda melihat rekan menggunakan ponsel di area tersebut. Anda tidak mengetahui apakah ada situasi darurat, dan kantor memiliki jalur pelaporan bila pelanggaran berulang. Apa yang Anda lakukan?',
    'Cegah paparan data saat itu, klarifikasi secara sopan, lalu gunakan jalur resmi bila perlu.', [
      ['C', 'Amankan berkas, ingatkan aturan secara pribadi, dan gunakan prosedur pelaporan jika perilaku berulang.', 'Risiko langsung dikurangi dan tindak lanjut dilakukan secara proporsional.'],
      ['A', 'Ingatkan rekan secara pribadi agar menyimpan ponsel, tetapi biarkan berkas terbuka pada saat itu.', 'Ada koreksi yang wajar, tetapi risiko pada berkas belum langsung ditangani.'],
      ['E', 'Rapikan berkas dan kirim pengingat umum aturan kepada semua petugas selepas sif.', 'Data diamankan, tetapi perilaku yang sedang terjadi tidak diklarifikasi secara langsung.'],
      ['D', 'Tegur keras di depan pemohon sebelum memeriksa keadaan.', 'Ada upaya menghentikan tindakan, tetapi cara ini berpotensi mengganggu layanan dan mempermalukan rekan.'],
      ['B', 'Ikut menggunakan ponsel agar hubungan dengan rekan tetap baik.', 'Aturan yang melindungi berkas dilanggar dan risiko bertambah.']
    ]);

  revise(428,
    'Seorang teman peserta pelatihan meminta foto kunci kuis yang baru Anda kerjakan. Kelompoknya akan mengerjakan soal yang sama besok, dan aturan pelatihan melarang penyebaran materi penilaian. Apa tindakan Anda?',
    'Jaga keadilan penilaian dan tawarkan bantuan belajar dengan bahan yang boleh dibagikan.', [
      ['E', 'Tolak permintaan dengan jelas, jelaskan aturannya, dan tawarkan membahas topik dengan contoh latihan yang diizinkan.', 'Soal tetap terlindungi dan kebutuhan belajar teman tetap ditanggapi.'],
      ['A', 'Tolak dengan sopan dan jelaskan aturan kerahasiaan.', 'Aturan dijaga, tetapi dukungan belajar yang wajar belum ditawarkan.'],
      ['C', 'Abaikan pesan tanpa mengirim apa pun dan tanpa membicarakan permintaannya.', 'Kunci terlindungi, tetapi batas dan alasan belum dikomunikasikan.'],
      ['D', 'Kirim sebagian kunci tanpa foto aslinya karena dianggap hanya sebagai petunjuk.', 'Sebagian isi penilaian tetap bocor dan memberi keuntungan yang tidak tersedia bagi peserta lain.'],
      ['B', 'Kirim seluruh foto kunci dengan syarat teman tidak menyebarkannya lagi.', 'Larangan dilanggar dan validitas penilaian kelompok berikutnya berkurang.']
    ]);
  revise(431,
    'Besok Anda mempresentasikan perpanjangan kerja sama. Klien meminta jawaban atas tiga masalah layanan dan tim Anda sudah memiliki data penanganannya. Waktu paparan hanya sepuluh menit, termasuk diskusi. Bagaimana Anda menyiapkannya?',
    'Dengan waktu terbatas, prioritaskan kebutuhan audiens, bukti, dan ruang untuk menanggapi pertanyaan.', [
      ['C', 'Susun paparan berdasarkan tiga masalah klien, tampilkan bukti ringkas dan tindak lanjut, lalu latih durasi agar ada waktu bertanya.', 'Data menjawab kebutuhan klien dan waktu diskusi terlindungi.'],
      ['A', 'Rangkum ketiga masalah dan tindak lanjut, tetapi susun paparan sepanjang seluruh jatah waktu.', 'Isi relevan, tetapi kesempatan klarifikasi klien tidak disiapkan.'],
      ['B', 'Siapkan semua data operasional sebagai isi utama dan berharap klien memilih bagian yang dibutuhkan.', 'Data tersedia, tetapi materi sulit diikuti dan terlalu luas untuk waktu yang ada.'],
      ['D', 'Utamakan humor untuk suasana akrab sementara rincian tiga masalah disampaikan bila sempat.', 'Suasana bisa terbantu, tetapi inti kebutuhan klien belum diprioritaskan.'],
      ['E', 'Janjikan semua masalah telah selesai meskipun data hanya menunjukkan sebagian telah ditangani.', 'Kepercayaan dirusak melalui klaim yang melampaui bukti.']
    ]);

  revise(436,
    'Anda baru memimpin cabang dan mendapat mandat menurunkan waktu tanggap layanan. Data awal menunjukkan dua hambatan berbeda di meja penerimaan dan tim verifikasi. Anda memiliki satu bulan untuk menjalankan perbaikan terukur. Apa langkah Anda?',
    'Turunkan sasaran menjadi perubahan yang terkait penyebab, penanggung jawab, dan ukuran kemajuan.', [
      ['D', 'Bahas data dua hambatan bersama tim, sepakati perubahan tiap meja, tetapkan penanggung jawab, dan cek waktu tanggap setiap pekan.', 'Target diterjemahkan menjadi tindakan yang dapat dijalankan dan diperiksa.'],
      ['A', 'Sampaikan target, minta setiap meja mengusulkan langkah, dan jadwalkan pembahasan tanpa menetapkan indikator awal.', 'Tim dilibatkan, tetapi ukuran keberhasilan dan pembagian belum jelas.'],
      ['E', 'Minta setiap meja mencari cara memperbaiki sendiri dan laporkan hasil pada akhir bulan.', 'Ada ruang inisiatif, tetapi koordinasi antartahap dan koreksi dini tidak terjamin.'],
      ['B', 'Kirim pesan motivasi dan harapkan waktu tanggap turun tanpa mengulas hambatan.', 'Pesan memberi dorongan, tetapi tidak mengatasi penyebab yang sudah terlihat.'],
      ['C', 'Keluarkan kasus lambat dari laporan agar target terlihat tercapai.', 'Data kinerja diselewengkan dan hambatan sebenarnya tetap terjadi.']
    ]);

  revise(479,
    'Batas pengumpulan laporan kegiatan Anda tinggal tiga jam. Sebagian catatan hasil belum dikonfirmasi. Atasan dapat menerima laporan sementara dengan status setiap bagian dan jadwal penyelesaian. Apa tindakan Anda?',
    'Sampaikan data yang sudah terverifikasi, tandai bagian yang belum lengkap, dan komunikasikan lanjutannya.', [
      ['C', 'Kirim bagian terverifikasi, tandai data yang menunggu konfirmasi, dan sepakati jadwal melengkapi dengan atasan.', 'Tenggat dipenuhi sejauh mungkin dan keterbatasan laporan terlihat jelas.'],
      ['D', 'Selesaikan bagian yang terverifikasi dan laporkan kemajuan tanpa menetapkan waktu untuk kelengkapannya.', 'Data tetap jujur, tetapi tindak lanjut belum bisa dipantau.'],
      ['A', 'Minta penundaan sejak awal tanpa menyerahkan catatan yang sudah dapat digunakan.', 'Kendala disampaikan, tetapi opsi laporan sementara yang bermanfaat dilewatkan.'],
      ['E', 'Diam sampai laporan benar-benar lengkap, meski melewati tenggat tanpa kabar.', 'Keakuratan diupayakan, tetapi atasan tidak bisa mengatur dampak keterlambatan.'],
      ['B', 'Salin dan ubah laporan rekan agar kelihatan seperti hasil kegiatan Anda.', 'Mengambil karya dan data orang lain menyesatkan penilaian kegiatan.']
    ]);

  revise(567,
    'Saat Anda menyelesaikan rekap dengan tenggat siang ini, seorang rekan tertahan karena belum memahami cara memeriksa selisih pada data bersama. Anda dapat menunjukkan letak panduan dalam lima menit. Menyelesaikan semua pemeriksaan untuknya akan membuat rekap Anda terlambat. Apa tindakan yang tepat?',
    'Berikan bantuan terarah dengan batas waktu yang jelas dan atur dukungan lanjutan bila masalah berlanjut.', [
      ['C', 'Tanyakan bagian yang macet, tunjukkan contoh pada panduan singkat, lalu sepakati cara meminta bantuan lanjutan jika diperlukan.', 'Hambatan rekan ditangani dan tenggat Anda tetap terlindungi.'],
      ['B', 'Kirim panduan dan sebutkan bagian yang relevan tanpa mengecek apakah rekan bisa menerapkannya.', 'Ada bantuan yang relevan, tetapi rekan mungkin masih tertahan pada langkah penerapan.'],
      ['A', 'Jelaskan Anda sedang mengejar tenggat dan tawarkan bantuan setelah rekap selesai, tanpa memberi rujukan saat itu.', 'Batas kapasitas disampaikan, tetapi bantuan singkat yang tersedia dilewatkan.'],
      ['E', 'Ambil alih pemeriksaan rekan tanpa membicarakan dampaknya pada tenggat rekap.', 'Masalah rekan bisa berkurang, tetapi tanggung jawab sendiri terancam dan rekan tidak belajar.'],
      ['D', 'Abaikan kesulitan rekan dan biarkan data bersama tertunda tanpa memberi kabar.', 'Hambatan yang berpengaruh pada tim tidak ditindaklanjuti.']
    ]);

  revise(709,
    'Dalam rapat evaluasi, seorang rekan memotong penjelasan Anda karena memiliki data tambahan. Waktu pembahasan terbatas dan moderator meminta kesimpulan sebelum beralih topik. Apa yang Anda lakukan?',
    'Jaga giliran bicara dan pastikan data baru ikut dipertimbangkan sebelum menarik kesimpulan.', [
      ['B', 'Minta izin menyelesaikan inti penjelasan, beri rekan giliran menyampaikan data, lalu rangkum perbedaan faktual untuk moderator.', 'Kedua masukan didengar dan forum memiliki dasar untuk menyimpulkan.'],
      ['A', 'Minta moderator mengatur giliran dan lanjutkan paparan, tetapi serahkan seluruh pembandingan data kepada pihak lain.', 'Interupsi terkelola, tetapi peluang merangkum perbedaan secara langsung dilewatkan.'],
      ['D', 'Persilakan rekan bicara lalu simpan bagian penting penjelasan Anda untuk sesudah rapat.', 'Situasi tetap tenang, tetapi forum bisa melewatkan data sebelum memutuskan.'],
      ['C', 'Teruskan penjelasan tanpa memberi ruang untuk data rekan sampai topik ditutup.', 'Pemaparan Anda selesai, tetapi keputusan mungkin melewatkan informasi relevan.'],
      ['E', 'Balas dengan menyerang sikap rekan di depan peserta rapat.', 'Perhatian beralih ke konflik pribadi, sedangkan persoalan kerja belum terbahas.']
    ]);

  revise(731,
    'Anda anggota tim evaluasi tender. Setelah daftar peserta dibuka, Anda mengetahui perusahaan milik saudara Anda ikut serta. Tata tertib tender mewajibkan anggota melaporkan hubungan keluarga dan berhenti menangani paket itu sampai pengganti ditetapkan. Apa tindakan yang tepat?',
    'Deklarasikan hubungan yang relevan dan lepaskan akses serta peran dalam evaluasi sesuai prosedur.', [
      ['A', 'Nyatakan hubungan kepada penanggung jawab melalui mekanisme tertulis, hentikan keterlibatan, dan serahkan dokumen melalui prosedur penggantian.', 'Hubungan tercatat dan keputusan dapat diambil oleh tim tanpa keterlibatan Anda.'],
      ['E', 'Segera berhenti menilai dan laporkan hubungan secara lisan, tetapi belum melengkapi catatan yang diwajibkan.', 'Risiko langsung ditekan, tetapi deklarasi formal dan jejak penggantian belum lengkap.'],
      ['B', 'Minta pindah ke paket lain tanpa mengungkap alasan hubungan keluarga.', 'Keterlibatan berkurang, tetapi penanggung jawab tidak bisa menilai atau mendokumentasikan konflik.'],
      ['D', 'Tetap menilai dan berjanji kepada diri sendiri akan objektif tanpa mendeklarasikan hubungan.', 'Sikap pribadi tidak memenuhi ketentuan pengunduran diri dari paket.'],
      ['C', 'Tetap terlibat dan hubungi penilai lain agar penawaran saudara diberi nilai tambahan.', 'Penilaian sengaja dipengaruhi untuk kepentingan keluarga.']
    ]);

  revise(743,
    'Anda harus membuka meja layanan pukul 08.00. Dalam perjalanan, keadaan keluarga mendadak membuat Anda terlambat sekitar setengah jam. Petugas cadangan baru bisa membuka jika mendapat kabar dan konfirmasi dari koordinator. Tindakan Anda?',
    'Beri kabar sebelum keterlambatan berdampak, aktifkan petugas cadangan melalui koordinasi, lalu catat kejadiannya.', [
      ['C', 'Hubungi koordinator segera, beri perkiraan kedatangan, minta pengaturan cadangan, dan konfirmasi serah terima ketika tiba.', 'Koordinator dapat menjaga layanan tetap berjalan dan tahu kapan tugas kembali dialihkan.'],
      ['B', 'Sampaikan perkiraan keterlambatan kepada koordinator segera, tanpa membahas kebutuhan membuka meja.', 'Pemberitahuan cepat membantu, tetapi pengganti belum secara eksplisit dikoordinasikan.'],
      ['D', 'Kabari seorang rekan saja dan berharap informasi diteruskan ke koordinator.', 'Ada upaya memberi kabar, tetapi orang yang berwenang belum pasti menerima informasi.'],
      ['E', 'Jelaskan keadaan kepada koordinator setelah tiba.', 'Alasan disampaikan jujur, tetapi kesempatan menyiapkan cadangan sudah lewat.'],
      ['A', 'Ubah catatan kehadiran supaya terlihat datang tepat waktu.', 'Catatan menjadi tidak benar dan keterlambatan layanan tidak ditangani.']
    ]);

  revise(791,
    'Karena salah menggunakan fitur aplikasi, Anda mengirim versi rekap yang belum diperiksa ke grup kerja. Seorang rekan hendak memakainya sebagai dasar pengiriman laporan. Aplikasi dapat menandai dokumen lama, tetapi koreksi perlu dikonfirmasi penanggung jawab. Apa yang Anda lakukan?',
    'Hentikan penggunaan versi salah, koordinasikan koreksi, lalu pelajari bagian aplikasi yang menyebabkan kesalahan.', [
      ['C', 'Minta grup menahan versi lama, beri tahu penanggung jawab, periksa dan kirim koreksi, lalu ulangi langkah yang salah bersama pendamping.', 'Risiko pemakaian data salah segera dibatasi, koreksi dapat dilacak, dan penyebab ditangani.'],
      ['D', 'Minta grup menahan versi lama dan kirim pembetulan setelah diperiksa, tetapi tidak menjadwalkan latihan cara unggah.', 'Kesalahan saat ini ditangani, tetapi peluang mencegah pengulangan dilewatkan.'],
      ['A', 'Minta panduan fitur kepada staf TI sebelum memberi tahu rekan bahwa dokumen pertama keliru.', 'Ada kemauan belajar, tetapi dokumen yang salah masih berisiko dipakai.'],
      ['E', 'Unggah versi baru tanpa menandai versi lama atau memberi tahu pihak yang sudah mengunduhnya.', 'Versi benar tersedia, tetapi pemakai tidak tahu mana yang sah.'],
      ['B', 'Hapus pesan dan sangkal bahwa Anda pernah mengirim dokumen awal.', 'Kesalahan disembunyikan dan sumber data yang telanjur tersalin tidak dikoreksi.']
    ]);

  revise(808,
    'Saat antrean loket panjang, seorang pengunjung berpindah langsung ke depan dan mengatakan ia lelah berdiri. Ada kursi tunggu dan mekanisme pemeriksaan kebutuhan prioritas. Pengunjung lain mulai protes. Apa respons Anda?',
    'Tenangkan situasi, periksa kebutuhan segera, dan gunakan kriteria prioritas yang terbuka.', [
      ['A', 'Tawarkan kursi, cek kebutuhan prioritas melalui kriteria yang berlaku, dan jelaskan bahwa nomor antrean semula tetap berlaku bila tidak memenuhi kriteria.', 'Pengunjung mendapat bantuan dan hak antre peserta lain tetap terlindungi.'],
      ['D', 'Tawarkan kursi dan kembalikan ke nomor antrean semula tanpa mengecek kebutuhan prioritas.', 'Ketertiban dan kebutuhan duduk diperhatikan, tetapi ada kemungkinan kebutuhan prioritas terlewat.'],
      ['B', 'Jelaskan urutan dan minta kembali ke antrean, tanpa memberi tahu bahwa kursi tersedia.', 'Urutan ditegakkan, tetapi keluhan lelah tidak dibantu.'],
      ['E', 'Serahkan kepada pengunjung yang dilewati untuk menentukan apakah ia didahulukan.', 'Konflik dialihkan kepada pengunjung dan standar prioritas tidak diterapkan.'],
      ['C', 'Langsung layani terlebih dahulu untuk menghentikan protes, tanpa memeriksa kriteria.', 'Tindakan memberi perlakuan khusus tanpa dasar dan membuat antrean kurang adil.']
    ]);
  revise(110,
    'Anda mengoordinasikan bantuan sosial lintas instansi. Dua lembaga memiliki daftar penerima berbeda dan keduanya perlu menyalurkan bantuan pekan depan. Anda boleh mengoordinasikan pencocokan data lewat kanal terbatas, sedangkan keputusan akhir mengikuti verifikasi petugas. Apa langkah Anda?',
    'Bentuk koordinasi yang menghasilkan daftar kerja bersama, penanggung jawab, dan tenggat verifikasi.', [
      ['E', 'Pertemukan pengelola data, sepakati cara mencocokkan daftar dan penanggung jawab verifikasi, lalu jadwalkan pengecekan hasil.', 'Perbedaan data diselesaikan bersama dan tanggung jawab verifikasi tetap jelas.'],
      ['D', 'Kirim daftar perbedaan lewat kanal terbatas dan minta tanggapan tanpa menyepakati penanggung jawab.', 'Data dibagikan secara tepat, tetapi belum ada pembagian dan pemantauan pekerjaan.'],
      ['A', 'Gunakan daftar tahun lalu sebagai rujukan sementara tanpa segera mengajak kedua lembaga menyelaraskan data.', 'Ada titik awal, tetapi perubahan penerima belum ditangani.'],
      ['C', 'Kirim laporan kegiatan kepada semua pihak lalu lanjutkan penyaluran masing-masing seperti semula.', 'Informasi dibagikan, tetapi potensi penerima terlewat atau tercatat ganda tetap ada.'],
      ['B', 'Jadikan daftar salah satu lembaga sebagai daftar akhir dan hapus data perbedaan tanpa verifikasi.', 'Keputusan sepihak dapat menghilangkan penerima yang berhak dan merusak jejak pemeriksaan.']
    ]);

  revise(121,
    'Anda petugas administrasi di fasilitas kesehatan. Seorang ibu datang dengan anak yang tampak kesulitan bernapas. Prosedur mengarahkan petugas administrasi segera memanggil petugas triase bila ada tanda tersebut. Penilaian klinis dan keputusan prioritas berada pada petugas triase. Apa yang Anda lakukan?',
    'Aktifkan triase ketika ada tanda yang disebut prosedur dan biarkan tenaga kesehatan menetapkan prioritas.', [
      ['A', 'Panggil petugas triase segera, beri tahu tanda yang terlihat, dan bantu ibu mengikuti arahan petugas sebelum menuntaskan administrasi.', 'Kondisi segera dinilai oleh petugas berwenang dan keluarga mendapat bantuan selama alur darurat.'],
      ['E', 'Panggil petugas triase lalu arahkan ibu ke area penilaian tanpa memastikan arahan diterima.', 'Pemeriksaan segera diminta, tetapi serah terima masih kurang jelas.'],
      ['D', 'Tunjukkan lokasi triase kepada ibu tanpa memberi tahu petugas bahwa ada tanda yang perlu dinilai.', 'Ada rujukan yang relevan, tetapi respons yang diminta prosedur belum diaktifkan.'],
      ['C', 'Berikan nomor antrean biasa dan jelaskan prosedur pendaftaran reguler.', 'Informasi administrasi benar, tetapi tanda yang memerlukan triase tidak ditindaklanjuti.'],
      ['B', 'Minta keluarga pulang menyiapkan administrasi sebelum mengakses penilaian awal.', 'Penilaian yang perlu dilakukan segera tertunda karena syarat administrasi.']
    ]);

  revise(123,
    'Anda mendapat pengumuman terverifikasi dari posko bahwa akses utama kecamatan ditutup sementara karena banjir. Posko telah menetapkan rute pengganti dan Anda boleh menyebarkan pengumuman sebelum rapat berikutnya. Sebagian warga tidak memiliki akses internet. Apa yang Anda lakukan?',
    'Kirim informasi terverifikasi melalui kanal yang menjangkau warga dan siapkan koreksi saat situasi berubah.', [
      ['C', 'Sebarkan informasi berwaktu dan rute resmi melalui kanal daring serta pengeras suara kelurahan, lalu pastikan ada pembaruan dari posko.', 'Pesan akurat, menjangkau warga di beberapa kanal, dan bisa diperbarui.'],
      ['A', 'Sebarkan pengumuman posko melalui dua kanal yang menjangkau warga, tanpa mengatur pemantauan informasi berikutnya.', 'Peringatan awal tersebar dengan baik, tetapi perubahan rute bisa terlambat diteruskan.'],
      ['D', 'Unggah pengumuman terverifikasi di situs kecamatan saja.', 'Informasi sah, tetapi sebagian warga tidak dapat menjangkaunya.'],
      ['E', 'Tunggu rapat berikutnya sebelum menyebarkan pengumuman yang sudah diizinkan.', 'Ketepatan informasi terjaga, tetapi peringatan yang sudah dapat disampaikan tertunda.'],
      ['B', 'Sebarkan rute pintas dari pesan warga tanpa konfirmasi agar pengumuman terlihat lebih lengkap.', 'Tambahan yang belum diverifikasi dapat mengarahkan orang ke jalur yang berbahaya.']
    ]);

  revise(125,
    'Anda memandu dialog budaya. Seorang peserta berulang kali mengatakan komunitas tertentu tidak layak mendapat tempat di acara dan peserta lain mulai saling menyela. Belum ada ancaman fisik. Tata tertib acara melarang serangan terhadap identitas dan mengizinkan moderator menjeda sesi. Apa yang Anda lakukan?',
    'Tegakkan aturan perilaku yang terlihat, lindungi partisipasi peserta, dan eskalasi secara proporsional.', [
      ['E', 'Jeda percakapan, tegaskan aturan dan hak berpartisipasi, arahkan pembahasan ke topik, lalu catat dan eskalasi bila perilaku berlanjut.', 'Serangan dihentikan saat terjadi, aturan diterapkan setara, dan tindak lanjut dapat dilacak.'],
      ['A', 'Jeda sesi dan minta bantuan penyelenggara, tetapi belum menyampaikan dasar dan arah pembahasan kepada peserta.', 'Penyelenggara bisa membantu, tetapi batas perilaku dan langkah forum belum jelas.'],
      ['D', 'Ajak peserta bicara secara pribadi setelah acara sambil membiarkan pembicaraan berjalan.', 'Klarifikasi mungkin dilakukan, tetapi peserta sasaran tidak dilindungi pada saat kejadian.'],
      ['B', 'Bubarkan seluruh acara tanpa menggunakan jeda atau menegakkan aturan yang tersedia.', 'Situasi berhenti, tetapi respons meniadakan forum sebelum langkah proporsional dicoba.'],
      ['C', 'Biarkan serangan berlanjut agar moderator tidak dianggap memihak.', 'Pengabaian membuat kelompok sasaran kehilangan kesempatan berpartisipasi dengan aman.']
    ]);

  revise(176,
    'Di meja layanan, petugas harus bisa mendengar panggilan warga dan pengumuman darurat. Pedoman kantor mengizinkan musik di ruang istirahat, sedangkan di meja layanan penggunaan penyuara telinga dilarang. Rekan ingin mendengarkan musik agar lebih fokus. Apa respons Anda?',
    'Hubungkan batas kerja dengan kebutuhan layanan, lalu tawarkan pilihan yang diizinkan.', [
      ['C', 'Jelaskan alasan pedoman, minta rekan menyimpan perangkat selama pelayanan, dan sarankan memakai ruang istirahat pada waktunya.', 'Panggilan tetap terdengar dan rekan mendapat alternatif yang sesuai aturan.'],
      ['D', 'Minta rekan menyimpan perangkat selama pelayanan tanpa membahas alasan atau alternatif.', 'Pedoman dipatuhi, tetapi komunikasi belum membantu rekan memahami pilihan yang tersedia.'],
      ['A', 'Pindah ke kursi terdekat untuk membantu mendengar panggilan, tanpa meminta rekan melepaskan perangkat.', 'Ada bantuan sementara, tetapi aturan dan ketergantungan pada petugas tambahan tidak diselesaikan.'],
      ['E', 'Izinkan rekan memakai satu penyuara telinga agar telinga lainnya bisa mendengar warga.', 'Larangan di meja pelayanan tetap dilanggar meskipun perangkat hanya dipakai di satu sisi.'],
      ['B', 'Bantu rekan menutupi penggunaan perangkat saat pengawas berkeliling.', 'Pelanggaran disembunyikan dan kesiapan pelayanan berkurang.']
    ]);

  revise(242,
    'Perusahaan mengumumkan perubahan struktur yang memengaruhi divisi Anda. Rincian peran baru belum final, dan daftar tanggung jawab operasional perlu dipetakan sebelum transisi. Apa langkah Anda?',
    'Jaga pelayanan saat ini, minta informasi yang bisa dikonfirmasi, dan bantu transisi melalui jalur resmi.', [
      ['B', 'Tetap jalankan pekerjaan, tanyakan jadwal dan dampak yang diketahui, lalu tawarkan peta tugas untuk masa transisi.', 'Pekerjaan tetap berjalan dan transisi terbantu lewat informasi yang bisa dipastikan.'],
      ['E', 'Jalankan pekerjaan seperti biasa dan tanyakan kapan kejelasan peran akan dibagikan.', 'Kinerja dan komunikasi terjaga, tetapi dukungan penyiapan transisi belum diberikan.'],
      ['A', 'Tunggu pemberitahuan resmi sebelum membahas kebutuhan transisi, sambil tetap memenuhi target.', 'Target tetap dijaga, tetapi persiapan yang sudah bisa dimulai tertunda.'],
      ['D', 'Tolak berbagi catatan tugas sampai jabatan Anda dipastikan aman.', 'Catatan tertahan dan pekerjaan transisi tertunda karena syarat pribadi.'],
      ['C', 'Hentikan pekerjaan tim dan sebarkan kabar bahwa divisi akan dibubarkan sebelum ada konfirmasi.', 'Operasi terganggu dan informasi yang belum pasti disebarkan sebagai fakta.']
    ]);

  revise(250,
    'Anda memimpin tim baru dengan target mingguan yang belum tercapai. Sebagian anggota memahami target, tetapi belum tahu siapa yang berwenang mengatasi kendala di tiap tahap. Apa cara Anda mengatur tim?',
    'Kepemimpinan yang dapat dinilai terlihat dari kejelasan tanggung jawab, dukungan, dan tindak lanjut.', [
      ['E', 'Sepakati target dan pembagian peran, tunjuk jalur eskalasi, dan adakan pemeriksaan singkat atas kendala setiap pekan.', 'Tim tahu tanggung jawabnya dan mendapat dukungan untuk memperbaiki hambatan sejak awal.'],
      ['A', 'Tentukan pembagian peran dan target, tetapi tunggu laporan akhir sebelum membahas masalah.', 'Arah kerja jelas, tetapi kesempatan memperbaiki masalah lebih dini terlewat.'],
      ['D', 'Biarkan anggota membagi tugas sendiri dan minta mereka menyampaikan hasil akhir.', 'Anggota punya ruang bekerja, tetapi garis tanggung jawab dan eskalasi yang bermasalah belum diselesaikan.'],
      ['C', 'Ambil semua keputusan rutin sendiri meskipun sebagian sudah dapat diserahkan kepada staf.', 'Keputusan punya pemilik, tetapi seluruh pekerjaan bergantung pada satu orang.'],
      ['B', 'Tegur seluruh tim di depan umum tanpa menjelaskan peran dan target.', 'Teguran tidak menyelesaikan penyebab yang diketahui dan mengganggu kerja sama.']
    ]);

  revise(251,
    'Anda menyusun laporan perkembangan kinerja bulanan. Tersedia target yang disetujui, data hasil per unit, dan daftar dua kasus yang belum tervalidasi. Hanya pejabat terkait yang boleh melihat rincian per individu. Apa yang Anda lakukan?',
    'Gunakan ukuran yang disepakati dan pisahkan hasil terverifikasi dari data tertunda, dengan akses sesuai peran.', [
      ['A', 'Cocokkan hasil dengan target, konfirmasi kasus meragukan ke unit asal, dan bagikan ringkasan kepada pihak yang berhak.', 'Laporan bertumpu pada bukti, menjelaskan selisih, dan menjaga akses sesuai kewenangan.'],
      ['B', 'Gunakan hasil terverifikasi dan tandai kasus tertunda, tetapi belum menghubungi unit asal untuk mengklarifikasinya.', 'Status data jelas, tetapi pemeriksaan yang dapat meningkatkan kelengkapan belum dilakukan.'],
      ['C', 'Gunakan ringkasan dari atasan unit tanpa mencocokkan dengan target yang sudah disetujui.', 'Ada sumber resmi, tetapi dasar perbandingan perkembangan belum dipakai.'],
      ['D', 'Isi kasus yang belum tervalidasi memakai nilai bulan lalu tanpa menandainya sebagai estimasi.', 'Data historis dipakai seolah-olah menggambarkan hasil bulan ini.'],
      ['E', 'Sebarkan data kinerja per nama ke semua pegawai dan minta mereka menentukan penilaiannya sendiri.', 'Akses rincian individu melampaui batas dan kualitas laporan tidak terkendali.']
    ]);

  revise(271,
    'Dalam perjalanan, Anda melihat sampah jatuh dari bak penampungan dan menutup sebagian jalur kendaraan. Anda dapat berhenti di lokasi aman. Nomor layanan kebersihan tertera pada bak, dan petugas setempat menangani hambatan di badan jalan. Apa yang Anda lakukan?',
    'Utamakan keselamatan sambil memberi informasi yang cukup agar petugas bisa mengatasi hambatan.', [
      ['A', 'Dari tempat aman laporkan lokasi dan kondisi jalur melalui nomor resmi, lalu beri petunjuk titik yang bisa dikenali petugas.', 'Penanganan diarahkan ke pihak yang tepat dengan informasi operasional yang cukup.'],
      ['D', 'Laporkan keberadaan sampah lewat kanal resmi tanpa menjelaskan sebagian jalur sudah tertutup.', 'Masalah tercatat, tetapi tingkat urgensi dan risiko lalu lintas belum diketahui petugas.'],
      ['B', 'Beri tahu penjaga sekitar agar ia menghubungi layanan terkait, lalu lanjut tanpa memastikan lokasi sudah disampaikan.', 'Informasi diteruskan secara tidak langsung, sehingga ada risiko laporan tidak sampai.'],
      ['E', 'Unggah foto ke media sosial tanpa menghubungi petugas yang dapat menangani lokasi.', 'Unggahan memberi perhatian, tetapi belum menghasilkan permintaan penanganan yang jelas.'],
      ['C', 'Masuk ke tengah arus kendaraan sendirian untuk memungut sampah tanpa pengamanan.', 'Upaya memindahkan sampah menambah risiko kecelakaan.']
    ]);

  revise(273,
    'Anda warga baru. Tetangga mengundang Anda ke pertemuan lingkungan yang lazim diisi dengan membawa makanan khas. Panitia mengatakan sumbangan makanan sukarela dan menyebut ada warga dengan alergi tertentu. Anda ingin ikut berkenalan, tetapi anggaran terbatas. Apa tindakan Anda?',
    'Hormati tujuan tradisi, pastikan pilihan tetap sukarela, dan perhatikan kebutuhan peserta.', [
      ['C', 'Konfirmasi makanan yang aman dan kemampuan Anda, lalu hadir dengan porsi yang sanggup dibawa atau tawarkan bantuan lain.', 'Anda ikut membangun hubungan sambil menghormati kesehatan warga dan sifat sukarela.'],
      ['B', 'Hadir untuk berkenalan dan sampaikan secara wajar bahwa kali ini Anda belum membawa makanan.', 'Partisipasi dan keterbukaan terjaga, meski belum menawarkan kontribusi lain yang bisa dilakukan.'],
      ['E', 'Kirim salam melalui panitia tetapi lewatkan pertemuan karena tidak yakin boleh datang tanpa membawa makanan.', 'Tetangga mendapat salam, tetapi kesempatan berpartisipasi dilewatkan meski aturan sudah jelas.'],
      ['A', 'Tolak undangan tanpa menanggapi penjelasan panitia karena mengira tradisi ini selalu bersifat wajib.', 'Kesempatan berinteraksi hilang berdasarkan dugaan yang bertentangan dengan keterangan panitia.'],
      ['D', 'Desak warga lain membawa makanan juga agar semua orang menunjukkan kepedulian dengan cara yang sama.', 'Pilihan sukarela berubah menjadi tekanan dan hambatan setiap warga diabaikan.']
    ]);

  revise(274,
    'Anda perawat pada sif penerimaan. Seorang pasien yang baru tiba ternyata orang yang sebelumnya berselisih dengan Anda di luar tempat kerja. Pasien mengeluh nyeri dan beberapa pengunjung menonton. Prosedur meminta penilaian awal sesuai kondisi pasien dan menjaga kerahasiaan. Apa yang Anda lakukan?',
    'Gunakan kondisi klinis dan prosedur sebagai dasar layanan. Atur pengalihan melalui penanggung jawab bila objektivitas terganggu.', [
      ['D', 'Lakukan penilaian awal sesuai prosedur, jaga privasi pasien, dan hubungi penanggung jawab bila diperlukan pengalihan yang aman.', 'Kebutuhan medis ditangani tanpa pengaruh perselisihan dan kesinambungan pelayanan dijaga.'],
      ['B', 'Lakukan penilaian awal sesuai prosedur, tetapi belum mengatur privasi ketika orang lain mendengarkan.', 'Prioritas pasien tetap benar, namun kerahasiaan yang bisa dilindungi belum diperhatikan.'],
      ['A', 'Panggil rekan untuk mengambil alih tanpa menyampaikan informasi awal tentang kondisi pasien.', 'Pengalihan mungkin membantu objektivitas, tetapi serah terima kurang lengkap.'],
      ['E', 'Bahas perselisihan terlebih dahulu di depan pengunjung sebelum memulai penilaian.', 'Penanganan terlambat, privasi terganggu, dan urusan pribadi memengaruhi layanan.'],
      ['C', 'Tunda penilaian sampai pasien meminta maaf atas kejadian di luar tempat kerja.', 'Akses pelayanan dibuat bergantung pada kepentingan pribadi.']
    ]);
  revise(173,
    'Direktorat Anda ditugaskan menampilkan kesenian daerah dalam acara kantor. Beberapa anggota belum mengenal kesenian yang dipilih. Seorang rekan berasal dari daerah itu, tetapi belum tentu menguasai pementasannya. Panitia menyediakan akses ke pelatih. Apa yang Anda lakukan?',
    'Tumbuhkan kerja sama lintas budaya dengan sumber yang tepat dan kesempatan berpartisipasi bagi semua.', [
      ['C', 'Ajak tim belajar dari pelatih, sepakati latihan dan peran, serta undang masukan rekan secara sukarela.', 'Tim mendapat panduan, pembagian kerja, dan ruang berbagi tanpa membebankan keahlian pada identitas seseorang.'],
      ['B', 'Gunakan pelatih untuk belajar bagian Anda dan sampaikan ringkasannya kepada tim tanpa merancang latihan bersama.', 'Materi yang tepat dibagikan, tetapi kesiapan kelompok belum dilatih bersama.'],
      ['E', 'Ikut latihan sesuai jadwal dan minta bantuan hanya ketika bagian Anda sulit.', 'Anda menjalankan tugas, tetapi masih bisa membantu kelompok memahami kesenian dan menyelaraskan penampilan.'],
      ['D', 'Serahkan semua keputusan latihan kepada rekan asal daerah itu tanpa bertanya tentang pengalaman dan kesediaannya.', 'Tugas dibebankan berdasarkan identitas dan kebutuhan koordinasi tim tetap ada.'],
      ['A', 'Minta panitia memilih kesenian yang hanya dikenal anggota mayoritas agar anggota lain tidak perlu terlibat.', 'Pilihan menutup partisipasi lintas budaya yang menjadi tujuan kegiatan.']
    ]);

  revise(183,
    'Dalam rapat pimpinan, Anda diminta menanggapi rencana baru untuk mengurangi antrean. Data dari unit Anda menunjukkan jam sibuk berbeda dengan perkiraan awal. Rapat hanya punya lima menit untuk memutuskan uji coba. Apa kontribusi Anda?',
    'Utamakan masukan yang bisa diperiksa dan dapat langsung membantu keputusan rapat.', [
      ['C', 'Sampaikan data jam sibuk, usulkan uji coba pada periode itu, dan sebutkan ukuran waktu tunggu yang akan dipantau.', 'Bukti, tindakan, dan ukuran keberhasilan terhubung.'],
      ['D', 'Sampaikan data yang berbeda dan jelaskan sumbernya, tanpa menawarkan rancangan uji coba.', 'Forum mendapat koreksi faktual, tetapi masih harus menerjemahkannya menjadi tindakan.'],
      ['E', 'Usulkan evaluasi ulang berdasarkan pengalaman pribadi dan tawarkan mengirim data sesudah rapat.', 'Kendala dikenali, tetapi bukti yang tersedia belum ikut membentuk keputusan saat itu.'],
      ['B', 'Ajukan ide baru tanpa kaitan dengan waktu tunggu karena Anda ingin ikut memberikan masukan.', 'Anda berpartisipasi, tetapi masukan tidak menjawab keputusan yang sedang dibahas.'],
      ['A', 'Setujui perkiraan yang keliru sambil sengaja menahan data unit Anda.', 'Forum memutuskan dengan informasi yang diketahui tidak lengkap.']
    ]);

  revise(184,
    'Anda menyusun laporan sesuai format standar. Ada temuan tambahan yang berguna, tetapi atasan meminta angka inti tetap memakai metode yang baku agar bisa dibandingkan dengan bulan lalu. Batas pengumpulan besok. Apa yang Anda lakukan?',
    'Pertahankan bagian wajib dan tambahkan nilai lewat cara yang jelas serta dapat diperiksa.', [
      ['D', 'Lengkapi laporan baku, validasi temuan tambahan, lalu usulkan lampiran terpisah dengan metode dan keterbatasannya.', 'Keterbandingan dijaga dan temuan berguna dapat diuji tanpa mencampur ukuran.'],
      ['C', 'Lengkapi laporan baku dan sampaikan temuan tambahan sebagai usulan pembahasan pada evaluasi berikutnya.', 'Standar dan tenggat dijaga, tetapi nilai tambahan tidak langsung tersedia pada laporan kali ini.'],
      ['B', 'Kerjakan laporan baku dan simpan catatan temuan tanpa memberitahukan manfaatnya kepada pihak yang memerlukannya.', 'Tugas inti selesai, tetapi informasi tambahan belum dimanfaatkan.'],
      ['E', 'Gabungkan temuan baru ke angka inti tanpa menyebut perubahan metode.', 'Laporan tampak lengkap, tetapi hasilnya tidak lagi dapat dibandingkan secara jujur.'],
      ['A', 'Tunda seluruh laporan untuk mengganti format tanpa persetujuan.', 'Tenggat dan standar dikorbankan sebelum ada kesepakatan perubahan.']
    ]);

  revise(223,
    'Bagian kepegawaian menerima beberapa permintaan bantuan karena masalah keuangan rumah tangga. Kantor sudah memiliki konseling sukarela yang rahasia, tetapi belum tahu apakah kebijakan tambahan dibutuhkan. Anda diminta mengusulkan langkah awal. Apa yang Anda lakukan?',
    'Pisahkan dukungan yang dapat segera diberikan dari kebijakan baru yang perlu kajian dan persetujuan.', [
      ['E', 'Kenalkan akses konseling secara rahasia, petakan kebutuhan secara anonim, dan ajukan pilihan dukungan berdasarkan hasil serta anggaran.', 'Karyawan mendapat akses segera dan kebijakan tambahan dapat dinilai tanpa membuka informasi pribadi.'],
      ['A', 'Informasikan konseling sukarela kepada semua karyawan dan tawarkan rujukan pribadi bila diminta.', 'Dukungan cepat tersedia, tetapi kebutuhan yang lebih luas belum dipetakan.'],
      ['B', 'Ajukan satu jenis bantuan berdasarkan beberapa permintaan tanpa menguji kebutuhan lain.', 'Ada kepedulian dan opsi konkret, tetapi data untuk memilih bentuk bantuan belum cukup.'],
      ['C', 'Minta tiap karyawan membahas rincian utangnya dalam rapat tim agar solusinya mudah diputuskan.', 'Informasi sensitif dibuka pada forum yang tidak diperlukan.'],
      ['D', 'Beri tahu para pemohon bahwa meminta bantuan akan berdampak pada penilaian kinerja mereka.', 'Karyawan ditekan untuk menjauhi saluran dukungan yang telah disediakan.']
    ]);

  revise(227,
    'Beberapa pegawai berprestasi mengundurkan diri karena tidak melihat jalur pengembangan keterampilan. Anggaran kursus terbatas, tetapi ada proyek internal dan pegawai senior yang bersedia menjadi mentor. Bagaimana Anda memulai perbaikan?',
    'Cocokkan kebutuhan pengembangan dengan sumber daya yang benar-benar tersedia dan ukur tindak lanjutnya.', [
      ['B', 'Cari pola kebutuhan dari percakapan keluar, rancang pilot mentor dan proyek bersama tim, lalu tinjau partisipasi dan manfaatnya.', 'Perbaikan menjawab bukti kebutuhan dengan biaya realistis dan dapat dievaluasi.'],
      ['C', 'Tawarkan pendampingan senior dan proyek sukarela tanpa mendata kebutuhan atau jadwal peninjauan.', 'Peluang pengembangan tersedia, tetapi kesesuaian dan dampaknya kurang terlihat.'],
      ['E', 'Bagikan daftar kursus mandiri tanpa menghubungkannya dengan peran atau rencana kerja pegawai.', 'Ada sumber belajar, tetapi jalur praktik dan pengakuan kemampuan belum jelas.'],
      ['A', 'Janjikan promosi kepada seluruh pegawai yang bertahan tanpa mekanisme dan persetujuan.', 'Janji tidak bisa dipastikan dan mengabaikan kriteria promosi.'],
      ['D', 'Berhenti mendiskusikan pengembangan dengan pegawai karena dianggap penyebab perpindahan mereka.', 'Masukan yang dapat membantu memperbaiki lingkungan kerja ditutup.']
    ]);

  revise(267,
    'Anda mendampingi klub siswa yang diberi anggaran untuk kegiatan satu bulan. Kelompok telah menghabiskan setengah dana untuk konsumsi pada pekan pertama dan meminta tambahan. Ada kebutuhan kegiatan yang belum dibeli. Apa pendampingan Anda?',
    'Bantu kelompok memahami konsekuensi pengeluaran dan merencanakan prioritas dengan dana yang ada.', [
      ['B', 'Ajak kelompok meninjau catatan belanja, pisahkan kebutuhan dan keinginan, lalu sepakati batas dan catatan pengeluaran per pekan.', 'Siswa belajar dari data dan menyusun rencana agar kebutuhan utama tetap terpenuhi.'],
      ['A', 'Tetapkan batas sisa belanja serta jelaskan kebutuhan yang harus didahulukan.', 'Dana dijaga, tetapi kelompok belum berlatih menyusun keputusan sendiri.'],
      ['D', 'Berikan catatan pengeluaran dan minta kelompok menghemat tanpa menyepakati batas yang dapat diperiksa.', 'Masalah ditunjukkan, tetapi rencana pengelolaan belum jelas.'],
      ['C', 'Ambil alih semua pembelian sampai akhir tanpa membahas alasannya dengan kelompok.', 'Kontrol dana meningkat, tetapi kesempatan belajar dan tanggung jawab kelompok hilang.'],
      ['E', 'Tambahkan dana tanpa memeriksa belanja atau sisa kebutuhan.', 'Perilaku yang memicu kekurangan belum dikoreksi dan risiko kekurangan berulang.']
    ]);

  revise(376,
    'Anda membina tim yang sering salah memindahkan data. Suatu hari, Anda sendiri salah menyalin angka dalam laporan yang belum dikirim. Anda bisa mengoreksinya dan menjadikan proses pemeriksaan sebagai contoh. Apa yang Anda lakukan?',
    'Jadikan koreksi yang transparan dan bisa diulang sebagai contoh, termasuk saat kesalahan dilakukan sendiri.', [
      ['A', 'Koreksi data, sampaikan kesalahan dan cara mengeceknya, lalu gunakan pemeriksaan berpasangan untuk bagian berisiko.', 'Tim mendapat contoh akuntabilitas dan cara konkret mengurangi kekeliruan.'],
      ['B', 'Koreksi laporan dan beri tahu tim tentang kesalahan tanpa mengulas cara pencegahan.', 'Kesalahan ditangani terbuka, tetapi peluang memperbaiki proses belum dimanfaatkan.'],
      ['C', 'Koreksi data sendiri sebelum dikirim dan simpan proses koreksi untuk diri sendiri.', 'Laporan diperbaiki, tetapi tim tidak belajar dari kejadian serupa.'],
      ['D', 'Minta bawahan memperbaiki angka tanpa memberi tahu bahwa Anda yang salah menyalin.', 'Laporan dapat diperbaiki, tetapi tanggung jawab dikaburkan.'],
      ['E', 'Biarkan angka itu sambil mengingatkan tim agar lebih teliti.', 'Kesalahan yang diketahui dibiarkan dan contoh perilaku bertentangan dengan arahan.']
    ]);

  revise(406,
    'Seorang staf selalu hadir tepat waktu dan bekerja tekun. Untuk penugasan koordinator, ia juga perlu menunjukkan kemampuan mengatur pembagian tugas dan menindaklanjuti kendala tim. Apa langkah Anda sebagai atasannya?',
    'Hargai kinerja yang terbukti dan nilai kompetensi peran baru melalui kesempatan yang bisa diamati.', [
      ['A', 'Berikan umpan balik, beri kesempatan memimpin tugas terbatas, dan nilai pembagian kerja serta tindak lanjutnya dengan kriteria yang sama.', 'Ketelitian diakui dan penilaian peran baru didasarkan pada perilaku yang dapat diperiksa.'],
      ['D', 'Jelaskan kriteria dan tawarkan pelatihan sebelum proses seleksi tanpa memberi kesempatan praktik sekarang.', 'Persiapan didukung, tetapi belum ada bukti penerapan keterampilan koordinasi.'],
      ['B', 'Puji ketekunannya dan sarankan mencoba seleksi, tanpa menyebut keterampilan yang perlu dikembangkan.', 'Dorongan diberikan, tetapi staf belum tahu kesenjangan kompetensinya.'],
      ['E', 'Tetapkan langsung sebagai koordinator semata-mata karena rekam kehadirannya.', 'Kehadiran belum membuktikan keterampilan yang menjadi syarat peran.'],
      ['C', 'Abaikan staf karena berasumsi orang yang biasa bekerja sendiri tidak akan bisa memimpin.', 'Kesempatan dibatasi oleh asumsi tanpa pengujian kemampuan.']
    ]);

  revise(441,
    'Anda ditawari kursus luar kota selama enam pekan dan diminta menjawab hari Jumat. Keluarga memiliki jadwal perawatan anak yang perlu dipertahankan. Penyelenggara mengatakan ada opsi angkatan berikutnya, tetapi ketersediaannya harus dikonfirmasi. Apa langkah Anda?',
    'Perjelas pilihan yang benar-benar tersedia dan sepakati pengaturan keluarga sebelum berkomitmen.', [
      ['A', 'Konfirmasi tanggal dan opsi resmi, bahas rencana pengasuhan dengan keluarga, lalu sampaikan keputusan serta alternatif sebelum tenggat.', 'Keputusan mempertimbangkan manfaat belajar, pengasuhan, dan kepastian jadwal.'],
      ['D', 'Bahas pengasuhan dengan keluarga dan periksa jadwal angkatan saat ini tanpa menanyakan ketersediaan alternatif.', 'Kesiapan angkatan ini dipertimbangkan, tetapi kemungkinan waktu lain belum diverifikasi.'],
      ['B', 'Minta pindah angkatan tanpa lebih dulu memeriksa apakah pengaturan untuk jadwal saat ini memungkinkan.', 'Tindak lanjut dilakukan, tetapi komitmen yang mungkin bisa dipenuhi belum dipertimbangkan.'],
      ['E', 'Tolak tawaran segera tanpa berdiskusi atau menelusuri pilihan jadwal.', 'Anda menghindari benturan, tetapi kehilangan kesempatan yang mungkin bisa diatur.'],
      ['C', 'Nyatakan pasti hadir dan serahkan penyesuaian pengasuhan kepada keluarga tanpa pembicaraan.', 'Komitmen diberikan ketika pihak yang terdampak belum menyepakati rencana.']
    ]);

  revise(442,
    'Anda diminta menghadiri pelatihan wajib selama tiga hari di luar kota. Pada hari kedua Anda sudah terjadwal menjaga anggota keluarga seusai kontrol. Kantor mengizinkan permohonan angkatan pengganti bila diajukan dua pekan sebelumnya. Apa tindakan Anda?',
    'Bicarakan kebutuhan dari kedua pihak dan ajukan penyesuaian lewat mekanisme yang memang tersedia.', [
      ['B', 'Konfirmasi kebutuhan keluarga dan pelatihan, usulkan angkatan pengganti tepat waktu, dan sepakati rencana cadangan dengan atasan.', 'Kewajiban pelatihan tetap diupayakan dan kendala ditangani melalui prosedur serta rencana cadangan.'],
      ['E', 'Jelaskan benturan jadwal dan ajukan angkatan pengganti, tanpa menyiapkan opsi bila permohonan ditolak.', 'Prosedur dipakai, tetapi hasil pengajuan belum dijamin dan kendala bisa muncul lagi.'],
      ['D', 'Cari pengganti penjagaan keluarga tanpa menginformasikan kondisi kepada atasan sampai jadwal hampir tiba.', 'Ada upaya memenuhi tugas, tetapi kesempatan pengajuan penyesuaian berisiko terlewat.'],
      ['C', 'Minta dibebaskan dari seluruh pelatihan tanpa menyebut opsi angkatan lain.', 'Kendala diangkat, tetapi kewajiban pengembangan belum ditangani dengan alternatif yang ada.'],
      ['A', 'Tidak hadir dan baru menyampaikan alasan sesudah pelatihan.', 'Panitia dan atasan kehilangan waktu untuk mengatur pengganti atau penjadwalan ulang.']
    ]);

  revise(446,
    'Dua rekan mengusulkan cara mengurangi waktu antre. Salah satunya lulusan program formal dan satunya lama bekerja di loket. Tim memiliki data waktu tunggu dan bisa menjalankan uji coba kecil. Apa yang Anda lakukan?',
    'Uji gagasan dengan ukuran yang relevan dan manfaatkan pengalaman kedua rekan secara setara.', [
      ['A', 'Minta kedua rekan menjelaskan dasar usulan, uji dengan data dan percobaan singkat, lalu pilih atau gabungkan langkah yang terbukti.', 'Usulan dinilai oleh hasil dan setiap orang mendapat kesempatan berkontribusi.'],
      ['E', 'Dengarkan kedua usulan dan pilih yang paling sesuai dengan data awal, tanpa merencanakan pengujian kecil.', 'Data awal dipakai, tetapi dampak penerapan belum diuji.'],
      ['D', 'Minta kedua rekan bersepakat sendiri dan serahkan keputusan tanpa menetapkan ukuran.', 'Keduanya dilibatkan, tetapi pilihan sulit dibandingkan secara objektif.'],
      ['C', 'Terima usulan rekan lama semata-mata karena masa kerjanya.', 'Pengalaman dihargai, tetapi rancangan tidak diperiksa melalui bukti yang tersedia.'],
      ['B', 'Gugurkan satu usulan hanya karena penyusunnya tidak memiliki pendidikan formal yang sama.', 'Penilaian memakai latar belakang alih-alih mutu dan bukti usulan.']
    ]);

  revise(516,
    'Keputusan Anda mengubah giliran kerja membuat beberapa jadwal bertabrakan dengan pelayanan yang telah dijanjikan. Anda berwenang membetulkan giliran dan memberi kabar kepada unit terkait. Apa yang Anda lakukan?',
    'Akui dampaknya, perbaiki layanan yang terdampak, dan buat perubahan bisa diperiksa.', [
      ['A', 'Akui kekeliruan, identifikasi jadwal terdampak, sepakati koreksi dengan unit terkait, dan cek bahwa pembaruan diterima.', 'Tanggung jawab disertai pemulihan serta konfirmasi kepada pihak yang terdampak.'],
      ['B', 'Akui kesalahan dan buat koreksi jadwal, tetapi tunggu pihak terkait memeriksa perubahannya sendiri.', 'Benturan dijawab, tetapi pengguna jadwal belum tentu menerima informasi baru.'],
      ['C', 'Minta maaf dan catat dampak tanpa menetapkan siapa atau kapan yang membetulkan jadwal.', 'Kesalahan diakui, tetapi layanan belum dipulihkan.'],
      ['D', 'Ubah sebagian jadwal diam-diam dan jangan jelaskan data lama yang tidak berlaku.', 'Sebagian pekerjaan diperbaiki, tetapi pihak lain dapat terus memakai jadwal yang keliru.'],
      ['E', 'Salahkan petugas yang mengikuti jadwal resmi dan biarkan benturan terjadi.', 'Tanggung jawab dipindahkan dan dampak layanan tidak ditangani.']
    ]);

  revise(681,
    'Tiga operator berpengalaman keluar dalam dua bulan. Catatan pelatihan ada, tetapi belum jelas apakah jadwal rotasi menghambat akses pelatihan atau ada penyebab lain. Anda diminta menyiapkan usulan retensi minggu ini. Apa langkah Anda?',
    'Uji penyebab keluarnya pegawai sebelum memilih program yang akan memakai waktu dan anggaran.', [
      ['A', 'Bandingkan data jadwal, pelatihan, dan masukan keluar secara anonim, libatkan tim, lalu usulkan satu perbaikan yang dapat diukur.', 'Usulan bersandar pada beberapa bukti dan bisa diuji setelah diterapkan.'],
      ['B', 'Survei tim secara anonim dan rangkum kebutuhan tanpa memeriksa catatan rotasi dan pelatihan yang tersedia.', 'Suara pegawai didengar, tetapi hipotesis belum dicek dengan data pelaksanaan.'],
      ['D', 'Mulai memberi sesi belajar tambahan tanpa memeriksa apakah jadwal membuat pegawai tidak bisa ikut.', 'Ada upaya, tetapi hambatan yang sedang dicurigai belum diuji.'],
      ['E', 'Anggap pegawai keluar semata-mata karena kurang loyal dan jangan lakukan penelusuran.', 'Organisasi kehilangan kesempatan mengetahui penyebab yang dapat diperbaiki.'],
      ['C', 'Sebarkan alasan pribadi dari catatan keluar kepada semua pegawai untuk menekan yang lain agar bertahan.', 'Kerahasiaan dilanggar dan tindakan tidak menyelesaikan masalah retensi.']
    ]);

  revise(716,
    'Tim Anda beranggotakan orang dari beberapa latar pendidikan. Dua anggota jarang berbicara karena istilah teknis rapat tidak dijelaskan, padahal mereka menguasai pekerjaan lapangan. Bagaimana Anda mengelola pembahasan?',
    'Samakan akses pada konteks dan beri kesempatan menyampaikan bukti dari peran masing-masing.', [
      ['A', 'Jelaskan istilah kunci, beri semua anggota giliran untuk memberi contoh dari pengalamannya, dan rangkum masukan sebelum memutuskan.', 'Perbedaan pengetahuan dipakai sebagai masukan tanpa menjadikannya penghalang partisipasi.'],
      ['E', 'Bagikan glosarium dan minta masukan lanjutan, tetapi keputusan rapat tetap diambil sebelum umpan balik terkumpul.', 'Akses pada istilah lebih baik, tetapi masukan tidak berpengaruh pada keputusan saat itu.'],
      ['D', 'Dorong anggota bertanya bila bingung tanpa mengubah pola rapat yang mendominasi pembicaraan.', 'Ada undangan berpartisipasi, tetapi hambatan nyata belum ditangani.'],
      ['C', 'Kelompokkan masukan berdasarkan gelar agar pembahasan dianggap lebih efisien.', 'Mutu usulan disamakan dengan latar pendidikan dan pengalaman lapangan bisa tersisih.'],
      ['B', 'Keluarkan dua anggota dari pembahasan karena mereka jarang berbicara.', 'Partisipasi dikurangi justru ketika tim tahu ada hambatan yang bisa diperbaiki.']
    ]);

  revise(717,
    'Anda memimpin forum warga dari beberapa komunitas. Sebagian peserta menyampaikan masukan melalui perwakilan karena berbeda bahasa, sementara keputusan harus diumumkan pada akhir pertemuan. Apa yang Anda lakukan?',
    'Sediakan akses berpendapat dan pastikan rumusan akhir dipahami oleh kelompok yang terdampak.', [
      ['B', 'Sediakan bantuan bahasa, beri kesempatan tiap kelompok menanggapi, lalu konfirmasi rumusan akhir sebelum diumumkan.', 'Akses partisipasi tersedia dan keputusan tidak mengandalkan dugaan tentang pemahaman peserta.'],
      ['A', 'Sediakan bantuan bahasa dan dengarkan perwakilan, tetapi langsung umumkan rumusan tanpa mengecek pemahamannya.', 'Hambatan awal teratasi, tetapi kesalahan penafsiran hasil masih dapat terjadi.'],
      ['E', 'Kirim rangkuman dalam dua bahasa setelah keputusan ditetapkan tanpa melibatkan kelompok tersebut saat diskusi.', 'Hasil lebih mudah diakses, tetapi kesempatan memengaruhi keputusan belum tersedia.'],
      ['D', 'Minta perwakilan mengikuti begitu saja saran kelompok yang memakai bahasa mayoritas.', 'Proses berjalan singkat tetapi masukan kelompok terdampak tersisih.'],
      ['C', 'Tolak perwakilan hadir karena forum hanya boleh memakai bahasa yang dikuasai mayoritas.', 'Hambatan akses digunakan untuk menutup partisipasi.']
    ]);

  revise('SKD-TKP-EB-ANT-45',
    'Anda ikut menyusun jadwal kajian di kantor. Kajian belum diumumkan dan salah satu usulan narasumber belum diverifikasi. Seorang pengurus menyerahkan rekaman pernyataan yang menyudutkan kelompok tertentu. Tata kelola kantor mewajibkan verifikasi konteks dan persetujuan pengurus sebelum undangan dikirim. Apa langkah Anda?',
    'Periksa bukti yang konkret dan gunakan prosedur verifikasi yang sama terhadap setiap usulan.', [
      ['E', 'Tahan pengiriman undangan, periksa konteks rekaman melalui pengurus, dan ajukan keputusan pada rapat persetujuan dengan kriteria yang berlaku.', 'Langkah bisa dilakukan sebelum acara, bukti diperiksa, dan penilaian tidak memakai prasangka identitas.'],
      ['A', 'Bahas rekaman dengan pengusul, tetapi lanjutkan persiapan undangan sambil menunggu hasil pembicaraan.', 'Klarifikasi dimulai, tetapi persetujuan dan penghentian proses yang berisiko belum dipastikan.'],
      ['B', 'Laporkan kekhawatiran kepada atasan tanpa menyertakan bukti dan tata kelola yang diketahui.', 'Pihak yang berwenang diberi kabar, tetapi masih perlu mencari konteks agar dapat menilai.'],
      ['C', 'Teruskan rekaman ke grup umum dan minta rekan menilai pribadi narasumber.', 'Rekaman dapat kehilangan konteks dan penanganan resmi dilewatkan.'],
      ['D', 'Kirim undangan supaya jadwal tidak berubah dan biarkan masalah diperiksa jika ada keluhan.', 'Prosedur persetujuan awal dilewati meski belum ada undangan yang perlu dibatalkan.']
    ]);

  revise('SKD-TKP-X6006',
    'Anda pejabat penghubung proyek aplikasi pengaduan. Dua fungsi loket gagal pada uji terima dan vendor mengatakan revisi di luar kontrak. Dokumen kebutuhan serta catatan rapat dapat diperiksa. Pejabat pembuat komitmen menangani perubahan lingkup dan penyetuju uji menentukan kelayakan peluncuran. Apa langkah Anda?',
    'Periksa garis dasar kontrak, dokumentasikan dampak layanan, dan serahkan keputusan lingkup serta peluncuran pada pihak berwenang.', [
      ['B', 'Cocokkan temuan uji dengan dokumen, diskusikan penyesuaian dan alternatif bersama vendor, lalu ajukan rekomendasi terdokumentasi kepada pejabat terkait.', 'Perselisihan diuji berdasarkan bukti dan keputusan tetap mengikuti peran serta proses uji terima.'],
      ['D', 'Laporkan fungsi yang gagal dan minta peluncuran ditunda, tanpa terlebih dahulu memeriksa dokumen kebutuhan dengan vendor.', 'Risiko peluncuran diangkat, tetapi dasar perubahan dan pilihan perbaikan belum ditelaah.'],
      ['A', 'Sampaikan komplain kepada vendor dan tunggu mereka mengirim revisi tanpa mendokumentasikan perbedaan lingkup.', 'Vendor mendapat kabar, tetapi masalah kontrak dan ukuran keberhasilan uji tidak diselesaikan.'],
      ['C', 'Janjikan biaya tambahan kepada vendor agar mau memperbaiki sambil menunggu persetujuan.', 'Komitmen dibuat sebelum pemeriksaan dan melampaui kewenangan penghubung.'],
      ['E', 'Nyatakan modul telah lulus uji agar target bulan ini tercapai.', 'Kondisi hasil uji dipalsukan dan risiko layanan yang sudah diketahui disembunyikan.']
    ]);

  revise('SKD-TKP-X8005',
    'Seorang warga menyeberang enam jam menuju kantor Anda. Jadwal tatap muka hari ini penuh. Aturan membolehkan warga mengisi slot yang resmi dibatalkan dan konsultasi jarak jauh besok. Anda bisa memeriksa kelengkapan dokumen di meja informasi tanpa mengubah antrean. Apa respons Anda?',
    'Gunakan ruang fleksibilitas resmi lebih dahulu dan amankan opsi lanjut jika slot tidak ada.', [
      ['E', 'Periksa slot pembatalan resmi, cek dokumennya, dan bantu pesan konsultasi jarak jauh bila slot tatap muka tetap penuh.', 'Waktu perjalanan warga dipertimbangkan, berkas siap, dan hak peserta lain terjaga.'],
      ['B', 'Pesankan konsultasi jarak jauh dan jelaskan persyaratan, tanpa mengecek kesempatan tatap muka yang sah hari ini.', 'Ada jadwal pasti, tetapi kesempatan menyelesaikan kunjungan hari ini tidak diperiksa.'],
      ['C', 'Beri daftar dokumen dan nomor resmi agar warga membuat sendiri jadwal berikutnya.', 'Warga mendapat informasi, tetapi belum ada kepastian pertemuan ataupun pemeriksaan dokumen.'],
      ['A', 'Biarkan warga menunggu sampai sore tanpa mengecek pembatalan atau menawarkan jadwal lain.', 'Waktu warga terpakai tanpa keputusan atau rencana.'],
      ['D', 'Selipkan warga ke depan antrean dan tunda peserta lain tanpa dasar resmi.', 'Hak pengguna lain tergeser di luar mekanisme yang berwenang.']
    ]);

  revise('SKD-TKP-X8086',
    'Rapat penutupan dimajukan, tetapi perjanjian kerja sama meminta bukti dukung lengkap. Sebagian bukti belum diterima dan masih mungkin diperoleh jika unit asal dihubungi segera. Ketua rapat berwenang menyetujui penyesuaian waktu atau menerima dokumen sebagai laporan sementara. Apa yang Anda lakukan?',
    'Buat status setiap bukti terlihat, kejar berkas sah yang bisa diperoleh, dan minta keputusan sebelum tenggat terlewat.', [
      ['A', 'Inventarisasi bukti tersedia dan yang kurang, hubungi pemilik dokumen, lalu ajukan status dan pilihan tenggat ke ketua sebelum rapat.', 'Kelengkapan diupayakan dan pengecualian diputuskan berdasarkan informasi yang bisa ditindaklanjuti.'],
      ['C', 'Hubungi pemilik dokumen dan susun bukti, tetapi bahas perpanjangan hanya setelah tenggat gagal dipenuhi.', 'Langkah pengumpulan benar, namun pihak yang berwenang terlambat menentukan alternatif.'],
      ['E', 'Kirim bukti yang ada sebagai lampiran sementara dengan status jelas, tanpa mengupayakan bahan yang masih bisa diperoleh.', 'Laporan transparan, tetapi kesempatan melengkapi syarat sebelum rapat dilewatkan.'],
      ['B', 'Tambahkan bukti dari kegiatan sebelumnya tanpa menandai bahwa datanya dari kegiatan lain.', 'Dokumen tidak merepresentasikan kegiatan yang sedang dipertanggungjawabkan.'],
      ['D', 'Minta rekan mengganti tanda tangan pada bukti yang belum disetujui.', 'Dokumen dipalsukan dan jejak persetujuan menjadi tidak sah.']
    ]);

  revise(217,
    'Seorang tamu restoran sudah memesan hidangan tanpa cabai, tetapi hidangan yang disajikan terasa pedas. Sebagai pelayan, Anda boleh meminta pembuatan ulang kepada dapur dan memberi tahu tamu estimasi waktu. Apa tindakan yang Anda pilih?',
    'Akui pesanan yang tidak sesuai, upayakan koreksi melalui bagian yang bertugas, dan beri kepastian tindak lanjut.', [
      ['C', 'Minta maaf, ulangi permintaan tanpa cabai kepada dapur, konfirmasi waktu hidangan baru, dan beri kabar kepada tamu.', 'Kesalahan pesanan diperbaiki, syarat dikonfirmasi, dan tamu mengetahui waktu proses.'],
      ['E', 'Minta maaf dan minta dapur membuat menu pengganti sesuai pesanan tanpa menjelaskan perkiraan waktu kepada tamu.', 'Koreksi dimulai, tetapi pelanggan belum mendapat kepastian tentang waktu menunggu.'],
      ['B', 'Minta maaf dan sampaikan keluhan ke dapur tanpa memastikan apakah hidangan akan diganti.', 'Keluhan diterima, tetapi penyelesaiannya belum disepakati.'],
      ['A', 'Tunjukkan tempat menyampaikan keluhan agar tamu bisa melapor sendiri kepada pengelola.', 'Ada jalur tindak lanjut, tetapi tamu harus mengulang keluhannya meskipun pelayan bisa mengatasinya.'],
      ['D', 'Katakan bahwa rasa pedas merupakan standar, meskipun pesanan tanpa cabai sudah dikonfirmasi.', 'Ketidaksesuaian pesanan diabaikan dan solusi yang tersedia tidak digunakan.']
    ]);

  revise(255,
    'Salah satu anggota tim belajar bekerja paruh waktu sehingga tidak bisa hadir saat pertemuan sore. Ia dapat mengerjakan bagian telaah sumber pada pagi hari. Tugas kelompok harus disatukan Kamis. Apa yang Anda lakukan?',
    'Sepakati kontribusi yang setara dari segi hasil dan hubungkan jadwal setiap tugas dengan tenggat bersama.', [
      ['E', 'Bahas waktunya bersama anggota tersebut, sepakati telaah sumber dan tenggat antara, lalu informasikan pembagian kepada tim.', 'Kebutuhan tim dan kapasitas anggota diperhitungkan, dan proses integrasi punya batas waktu.'],
      ['C', 'Berikan bagian telaah sumber yang bisa dikerjakan pagi hari, tanpa mengatur kapan tim menerima hasilnya.', 'Kontribusi memungkinkan, tetapi penyatuan tugas masih berisiko terlambat.'],
      ['D', 'Tawarkan membagi sebagian pekerjaannya dengan rekan sebelum membahas kesanggupan dan jadwal anggota.',
        'Ada dukungan, tetapi kapasitas anggota dan pembagian yang adil belum dibicarakan.'],
      ['B', 'Biarkan semua pembagian tetap sama dan berharap ia menemukan waktu di luar jadwal kerjanya.', 'Kendala yang sudah diketahui tidak diselesaikan.'],
      ['A', 'Minta anggota keluar dari kelompok sebelum memeriksa peran alternatif yang bisa dikerjakan.', 'Partisipasi dihentikan meskipun ada cara berkontribusi yang sesuai.']
    ]);

  revise(427,
    'Anda menyelesaikan draf laporan harian lebih cepat. Sistem baru memindahkan beberapa kolom angka dan satu rekan masih merekap lampiran bersama. Anda punya cukup waktu untuk memeriksa keluaran dan berkoordinasi sebelum tenggat. Apa tindakan Anda?',
    'Lakukan pemeriksaan yang paling relevan, pastikan penyerahan rapi, dan gunakan sisa waktu secara terukur.', [
      ['B', 'Cocokkan kolom berisiko dengan sumber, beri tahu rekan bahwa draf siap, dan koordinasikan penambahan lampiran sebelum mengirim.', 'Kesalahan pemindahan terdeteksi dan ketergantungan terhadap lampiran ikut dikelola.'],
      ['D', 'Periksa angka dengan sumber lalu simpan draf tanpa mengonfirmasi status lampiran kepada rekan.', 'Draf lebih akurat, tetapi penyelesaian komponen bersama belum terkoordinasi.'],
      ['E', 'Tanyakan status lampiran dan beri tahu rekan tentang draf tanpa memeriksa kolom baru.', 'Koordinasi berjalan, tetapi risiko data yang telah diketahui tidak diperiksa.'],
      ['A', 'Tunggu jam pengiriman sambil meninggalkan draf dan lampiran tanpa tindak lanjut.', 'Waktu tersedia, tetapi pemeriksaan dan koordinasi dilewatkan.'],
      ['C', 'Kirim draf sebagai laporan lengkap tanpa lampiran yang diwajibkan.', 'Status laporan dinyatakan lengkap tanpa memenuhi persyaratan.']
    ]);

  revise(492,
    'Ketika Anda bekerja dari rumah, anak kecil masuk ke ruang kerja dan menarik kertas di meja. Ada dokumen yang tidak boleh dilihat atau rusak. Seorang anggota keluarga sedang di ruang sebelah dan bisa membantu menjaga anak. Apa yang Anda lakukan?',
    'Amankan dokumen terlebih dahulu sambil menangani anak dengan tenang dan membagi kebutuhan pengasuhan.', [
      ['B', 'Simpan dokumen, ajak anak keluar dengan tenang, dan sepakati dengan anggota keluarga cara menjaga ruang kerja sampai tugas selesai.', 'Kerahasiaan dan kondisi dokumen aman, sementara anak tetap mendapat pendampingan.'],
      ['D', 'Ajak anak keluar dan minta anggota keluarga menemaninya, lalu simpan dokumen setelah kembali.', 'Pengasuhan tertangani, tetapi dokumen dibiarkan terbuka selama perpindahan.'],
      ['E', 'Amankan dokumen dan lanjutkan bekerja sambil membiarkan anak bermain di sekitar meja.', 'Dokumen terlindungi, tetapi penyebab gangguan dan risiko barang lain belum ditangani.'],
      ['A', 'Beri instruksi dari meja tanpa menyimpan dokumen atau meminta bantuan pengasuhan.', 'Instruksi saja belum menjaga dokumen serta tidak memastikan situasi berubah.'],
      ['C', 'Tinggalkan ruang dan dokumen dalam keadaan terbuka agar anak berhenti menarik perhatian Anda.', 'Dokumen dan pengasuhan sama-sama dibiarkan tanpa pengamanan.']
    ]);

  revise(495,
    'Rekan yang baru bergabung ingin mengenal pekerjaan tim dan meminta akses ke folder bersama. Sebagian berkas memuat data yang aksesnya belum disetujui untuk akun baru. Ia perlu bahan dasar untuk mulai bekerja hari ini. Bagaimana Anda merespons?',
    'Bersikap terbuka sambil mengikuti batas akses dan bantu rekan memahami cara memperoleh izin yang sah.', [
      ['E', 'Sambut rekan, bagikan panduan yang terbuka bagi tim, dan bantu mengajukan akses untuk berkas yang relevan sesuai perannya.', 'Rekan bisa mulai belajar, sedangkan akses terbatas tetap memakai persetujuan.'],
      ['D', 'Jelaskan aturan akses dan beri panduan umum, tetapi minta rekan mencari sendiri cara mengajukan izin.', 'Batas data dijaga, tetapi hambatan awal bekerja belum dibantu sejauh mungkin.'],
      ['C', 'Arahkan rekan ke pemilik folder tanpa memberi bahan umum yang sudah boleh diaksesnya.', 'Ia mengetahui pihak berwenang, tetapi belum dapat menggunakan materi yang tersedia.'],
      ['A', 'Tolak semua permintaan karena belum cukup lama mengenal rekan tersebut.', 'Penilaian bergantung pada keakraban, dan bantuan yang aman tidak diberikan.'],
      ['B', 'Bagikan kredensial Anda supaya rekan bisa membuka semua berkas segera.', 'Kontrol izin dan pertanggungjawaban penggunaan akun dilanggar.']
    ]);

  revise(578,
    'Seorang rekan baru kembali dari cuti sakit. Atasan sudah menyetujui peningkatan beban kerja secara bertahap. Minggu ini ada tugas mendesak yang lebih besar daripada kapasitas yang telah disepakati. Apa yang Anda lakukan sebagai anggota tim?',
    'Tanyakan dukungan yang diperlukan dan koordinasikan pembagian tugas tanpa membuka informasi kesehatan pribadi.', [
      ['C', 'Tanyakan bagian yang sanggup ia kerjakan, susun pembagian sementara, dan konfirmasikan penyesuaian dengan atasan.', 'Tenggat terjaga, rekan tetap berperan, dan kesepakatan pemulihan dihormati.'],
      ['B', 'Tawarkan membantu bagian mendesak tanpa lebih dulu memastikan apakah pembagian sesuai kesepakatan atasan.', 'Bantuan diberikan, tetapi koordinasi beban kerja yang berlaku belum lengkap.'],
      ['E', 'Ingatkan rekan agar melapor jika kewalahan dan pertahankan pembagian semula sampai ada permintaan.', 'Ada undangan meminta bantuan, tetapi beban yang sudah melampaui kapasitas belum ditangani.'],
      ['A', 'Ambil alih seluruh tugas rekan tanpa bertanya atau menjelaskan pembagiannya kepada tim.', 'Tenggat mungkin terjaga, tetapi peran dan dukungan diubah sepihak.'],
      ['D', 'Bagikan rincian kesehatan rekan agar anggota lain memahami alasan pengalihan tugas.', 'Informasi pribadi disebarkan meski pembagian kerja dapat dibahas tanpa rincian medis.']
    ]);

  revise(258,
    'Staf baru memakai pengaturan ekspor yang salah sehingga daftar kegiatan yang diterima unit lain kehilangan beberapa kolom. Anda memimpin tim dan dapat menahan pemakaian versi itu. Kesalahan dapat diulang bila cara ekspor tidak diperbaiki. Apa tindakan Anda?',
    'Dahulukan pembatasan dampak, lalu latih langkah yang menimbulkan kesalahan dan periksa penerapannya.', [
      ['C', 'Minta unit menahan versi lama, terbitkan file yang diperiksa, dan latih langkah ekspor bersama staf dengan sebuah daftar periksa.', 'Dampak dibatasi dan penyebab kesalahan ditangani melalui latihan yang langsung relevan.'],
      ['B', 'Koreksi dan beri tahu pengguna versi lama, lalu kirim panduan ekspor tanpa memeriksa pemahaman staf.', 'Dampak saat ini dikelola, tetapi langkah pencegahan belum dipraktikkan.'],
      ['A', 'Jadwalkan pelatihan perangkat lunak dan baru beri tahu pengguna setelah pelatihan berlangsung.', 'Ada rencana belajar, tetapi file yang keliru masih dapat dipakai.'],
      ['E', 'Bahas siapa yang salah pada rapat tanpa mengatur koreksi dokumen.', 'Rapat tidak memulihkan daftar dan tidak melatih langkah yang menyebabkan kesalahan.'],
      ['D', 'Keluarkan staf dari tim dan biarkan daftar yang sudah beredar tetap digunakan.', 'Dampak pada pengguna diabaikan dan proses kerja yang rawan tidak diperbaiki.']
    ]);

  revise(268,
    'Seorang keponakan yang besar di luar negeri bertanya mengapa tetangga di satu kota punya tradisi dan cara beribadah berbeda. Anda ingin mengenalkannya pada keberagaman tanpa mengganggu kegiatan komunitas. Apa yang Anda lakukan?',
    'Gabungkan penjelasan dengan interaksi yang menghormati izin dan batas kegiatan komunitas.', [
      ['C', 'Gunakan contoh keseharian, ajak ke kegiatan budaya yang terbuka untuk umum, dan bahas pertanyaannya dengan menghormati aturan setempat.', 'Anak memperoleh pengalaman konkret, penjelasan, dan contoh menghormati batas komunitas.'],
      ['D', 'Kunjungi museum yang terbuka dan jelaskan sejarah kebiasaan yang ditemui tanpa mengaitkannya dengan keseharian anak.', 'Ada pengalaman yang aman, tetapi kaitan dengan kehidupan bersama belum dibahas.'],
      ['B', 'Jelaskan contoh keberagaman di rumah dan jawab pertanyaan tanpa mengajak melihat kegiatan yang tersedia.', 'Penjelasan benar dan memberi ruang bertanya, tetapi pengalaman langsung belum digunakan.'],
      ['E', 'Minta tetangga menjelaskan seluruh perbedaan tanpa menanyakan kesediaan, lalu serahkan pembicaraan kepada mereka.', 'Ada peluang mendengar pengalaman, tetapi beban dan batas kesediaan tetangga tidak dihormati.'],
      ['A', 'Masuk ke kegiatan ibadah yang tertutup tanpa meminta izin agar anak melihat contohnya langsung.', 'Pembelajaran dilakukan dengan melanggar batas dan kenyamanan komunitas.']
    ]);

  revise(270,
    'Dalam rapat kerja, rekan memakai telepon untuk membuka media sosial. Pimpinan mengambil telepon itu sampai rapat selesai. Pedoman rapat mengatur pengingat untuk menyimpan perangkat dan tidak memberi kewenangan mengambil barang pribadi. Anda diminta memberi masukan setelah rapat. Apa yang Anda lakukan?',
    'Bedakan pelanggaran tata tertib dari cara menanganinya, lalu gunakan cara koreksi yang proporsional.', [
      ['B', 'Sampaikan kepada pimpinan secara pribadi bahwa aturan fokus rapat perlu ditegakkan dengan pengingat dan minta perangkat dikembalikan.', 'Disiplin dibahas tanpa mengabaikan batas tindakan yang disebut pedoman.'],
      ['E', 'Usulkan agar aturan mengingatkan peserta menyimpan telepon pada rapat berikutnya tanpa menanggapi perangkat yang masih ditahan.', 'Ada pencegahan ke depan, tetapi penahanan saat ini belum dibahas.'],
      ['D', 'Ingatkan rekan untuk fokus pada rapat tanpa menyampaikan masukan tentang prosedur kepada pimpinan.', 'Perilaku rekan dibahas, tetapi pimpinan tidak mendapat masukan yang diminta.'],
      ['C', 'Kritik pimpinan di grup kantor sebelum mengklarifikasi pedoman secara pribadi.', 'Masalah diangkat, tetapi cara ini membuka konflik yang dapat ditangani melalui percakapan langsung.'],
      ['A', 'Usulkan agar semua telepon disita pada awal rapat tanpa dasar kewenangan.', 'Usul memperluas tindakan yang tidak diizinkan tata tertib.']
    ]);

  revise(275,
    'Seorang rekan menerima penghargaan setelah mempresentasikan usulan yang menurut Anda berasal dari draf yang Anda kirim kepadanya. Anda memiliki riwayat berkas dan aturan penghargaan menyediakan kanal klarifikasi kontribusi. Apa langkah Anda?',
    'Jaga bukti, klarifikasi secara profesional, dan gunakan jalur resmi untuk koreksi penghargaan.', [
      ['E', 'Simpan riwayat berkas, minta klarifikasi secara pribadi, dan ajukan bukti melalui kanal panitia jika kontribusi tidak dikoreksi.', 'Bukti terjaga, pihak terkait diberi kesempatan menjelaskan, dan keputusan berada pada panitia.'],
      ['C', 'Ajukan riwayat berkas langsung lewat kanal panitia tanpa terlebih dahulu meminta penjelasan rekan.', 'Jalur dan bukti tepat, tetapi kemungkinan menyelesaikan salah paham secara langsung belum digunakan.'],
      ['D', 'Minta rekan mengoreksi pengakuan kontribusi tanpa menyiapkan bukti atau rencana bila ia menolak.', 'Isu disampaikan kepada pihak terkait, tetapi tindak lanjut belum bisa didukung oleh berkas.'],
      ['A', 'Potong acara di panggung untuk menuduh rekan sebelum riwayat berkas diperiksa.', 'Keluhan disampaikan di depan umum tanpa pemeriksaan dan mengganggu acara.'],
      ['B', 'Ubah waktu pembuatan atau isi draf agar pengakuan kontribusi terlihat lebih kuat.', 'Bukti dimanipulasi dan keabsahan klarifikasi dirusak.']
    ]);

  revise(276,
    'Dalam perjalanan ke kantor, Anda berhenti di tempat aman ketika dua orang meminta bantuan mencari transportasi ke lokasi tes. Salah satu peserta tes harus tiba dalam 30 menit. Anda tidak bisa menyimpang jauh karena akan membuka layanan, tetapi ada pangkalan transportasi resmi dekat lokasi. Apa yang Anda lakukan?',
    'Bantu menyelesaikan hambatan yang mendesak sejauh sesuai kapasitas dan pastikan pilihan lanjutannya realistis.', [
      ['A', 'Pastikan tujuan dan batas waktunya, bantu menghubungi kendaraan resmi yang siap berangkat, lalu lanjutkan saat alternatifnya jelas.', 'Peserta mendapat bantuan praktis dan tanggung jawab membuka layanan tetap dapat dijaga.'],
      ['C', 'Tunjukkan pangkalan resmi dan jelaskan arah lokasi tes tanpa memastikan kendaraan tersedia.', 'Informasi akurat diberikan, tetapi bantuan singkat untuk memastikan keberangkatan dilewatkan.'],
      ['B', 'Antar peserta seluruh perjalanan meski sudah yakin layanan kantor akan terlambat dibuka tanpa pengganti.', 'Peserta dibantu, tetapi dampak yang diketahui terhadap layanan belum ditangani.'],
      ['D', 'Tolak permintaan tanpa memberi informasi tentang transportasi di dekat lokasi.', 'Tenggat Anda terjaga, tetapi bantuan singkat yang bisa dilakukan tidak diberikan.'],
      ['E', 'Manfaatkan kepanikan peserta dengan meminta ongkos pribadi yang jauh di atas harga normal.', 'Kebutuhan orang lain dijadikan kesempatan mengambil keuntungan.']
    ]);

  revise(286,
    'Rapat tim tiga kali terlambat dimulai karena keputusan pembuka perlu disampaikan pimpinan, sementara ia memiliki jadwal koordinasi lain. Anda mengetahui bahwa waktu buka layanan setelah rapat ikut terdampak. Bagaimana Anda menyampaikan masalahnya?',
    'Bahas dampak pada pekerjaan dan cari penyesuaian yang dapat disepakati tanpa menebak alasan pribadi.', [
      ['A', 'Sampaikan waktu dan dampak yang tercatat secara pribadi, lalu usulkan jadwal baru atau pendelegasian pembukaan jika diizinkan.', 'Masalah dibahas berdasarkan bukti dan ada solusi yang menjaga kewenangan serta layanan.'],
      ['B', 'Sampaikan bahwa rapat terlambat dan layanan terdampak tanpa menawarkan penyesuaian jadwal.', 'Pimpinan mendapat informasi, tetapi alternatif penyelesaian belum disiapkan.'],
      ['C', 'Minta tim menyusun materi sebelum rapat sembari menunggu pimpinan, tanpa membahas penyebab keterlambatan.', 'Waktu tunggu dipakai, tetapi dampak terhadap jadwal layanan belum diselesaikan.'],
      ['E', 'Bahas dugaan alasan pribadi pimpinan di grup agar tim mendukung usulan Anda.', 'Pembicaraan beralih ke asumsi dan menyulitkan pencarian solusi kerja.'],
      ['D', 'Ubah jam rapat sendiri dan nyatakan pimpinan sudah menyetujui tanpa konfirmasi.', 'Informasi persetujuan dibuat tidak benar dan koordinasi berisiko semakin buruk.']
    ]);

  revise(543,
    'Saat antrean tiket tempat wisata panjang, Anda melihat seorang pengunjung hamil di belakang tampak lelah. Ada kursi tunggu dan petugas informasi yang mengetahui aturan prioritas. Anda ingin membantu sambil menghormati pengunjung lain. Apa tindakan Anda?',
    'Tawarkan dukungan yang dibutuhkan dan gunakan mekanisme yang dapat diterapkan secara adil.', [
      ['C', 'Tawarkan tempat duduk dan, dengan persetujuan pengunjung, minta petugas memeriksa fasilitas prioritas serta menjaga nomor antreannya.', 'Kebutuhan fisik direspons dan urutan tetap diatur petugas dengan kriteria yang berlaku.'],
      ['A', 'Tawarkan tempat duduk dan bantu memberi kabar ketika nomor antreannya hampir dipanggil, tanpa memeriksa layanan prioritas.', 'Pengunjung mendapat bantuan langsung, tetapi fasilitas resmi yang relevan belum diperiksa.'],
      ['E', 'Tunjukkan posisi meja informasi agar pengunjung sendiri menanyakan pilihan yang tersedia.', 'Pengunjung mengetahui jalurnya, tetapi bantuan yang bisa meringankan perpindahan belum diberikan.'],
      ['D', 'Tetap di antrean dan lewatkan kesempatan memberi tahu petugas tentang kebutuhan yang terlihat.', 'Urutan terjaga, tetapi kesulitan yang dapat ditangani tidak direspons.'],
      ['B', 'Selipkan pengunjung ke depan kelompok lain tanpa melibatkan petugas atau memakai kriteria prioritas.', 'Urutan diubah sepihak dan berpotensi merugikan pengunjung lain.']
    ]);

  revise(546,
    'Rekan meminta masukan atas tabel evaluasi sebelum dikirim. Dua judul kolom tertukar, padahal simpulan yang ditarik dari tabel akan dipakai untuk rapat. Waktu revisi masih tersedia. Apa tanggapan Anda?',
    'Sampaikan temuan berdasarkan contoh dan tindakan yang dapat dilakukan, dengan menjaga hubungan kerja.', [
      ['A', 'Tunjukkan dua judul yang tertukar, jelaskan pengaruhnya pada simpulan, dan tawarkan membaca ulang setelah revisi.', 'Rekan tahu apa yang salah, mengapa penting, dan bagaimana memastikan koreksinya.'],
      ['C', 'Tunjukkan judul yang perlu diperbaiki dan minta rekan mengeceknya, tanpa mengulas dampak pada simpulan.', 'Masukan konkret, tetapi kaitannya dengan keputusan rapat belum disampaikan.'],
      ['D', 'Sampaikan bahwa ada bagian yang kurang jelas dan minta rekan memeriksa sendiri seluruh tabel.', 'Ada sinyal perbaikan, tetapi petunjuk spesifik yang tersedia tidak digunakan.'],
      ['E', 'Kirim teguran tentang kualitas kerja rekan di grup tanpa menunjukkan kolom yang tertukar.', 'Teguran tidak memberi arahan koreksi dan dapat merusak hubungan kerja.'],
      ['B', 'Pujilah pekerjaan dan biarkan kesalahan yang diketahui dibawa ke rapat.', 'Umpan balik menyesatkan dan keputusan dapat bertumpu pada simpulan yang keliru.']
    ]);

  revise(754,
    'Dalam perjalanan ke lokasi wawancara, Anda melihat seorang pengendara terjatuh. Beberapa orang sudah menemani korban, tetapi belum jelas siapa yang meminta bantuan. Anda bisa berhenti di tempat aman dan menghubungi panitia jika terjadi keterlambatan. Apa tindakan Anda?',
    'Pastikan bantuan yang sesuai sudah diminta dan kelola komitmen waktu tanpa menambah bahaya.', [
      ['A', 'Berhenti di tempat aman, cek apakah bantuan sudah dipanggil, hubungi layanan darurat bila belum, dan kabari panitia jika waktu berubah.', 'Kebutuhan segera dipastikan tertangani dan komitmen wawancara dikomunikasikan.'],
      ['B', 'Hubungi layanan darurat dari tempat aman dengan alamat kejadian, tetapi tidak memberi kabar jika akan terlambat.', 'Bantuan diminta, tetapi konsekuensi terhadap jadwal belum dikelola.'],
      ['D', 'Tanyakan kepada saksi apakah sudah ada yang menelepon, lalu lanjut tanpa memastikan siapa yang akan melakukannya.', 'Ada perhatian, tetapi penugasan dan panggilan masih belum jelas.'],
      ['E', 'Teruskan perjalanan dengan mengasumsikan banyaknya orang berarti bantuan sudah dipanggil.', 'Kebutuhan pertolongan tidak diperiksa padahal pengecekan dapat dilakukan dengan aman.'],
      ['C', 'Mengejar kendaraan yang diduga terlibat dan meninggalkan lokasi tanpa memastikan bantuan untuk korban.', 'Memunculkan risiko tambahan dan mengalihkan fokus dari kebutuhan segera.']
    ]);

  revise(453,
    'Anda mendapat tawaran beasiswa dua tahun. Periode awal berbenturan dengan komitmen keluarga yang sudah disepakati. Surat tawaran menyebut penundaan satu angkatan dapat dimohonkan, tetapi persetujuannya belum pasti. Anda punya satu pekan untuk menjawab. Apa yang Anda lakukan?',
    'Konfirmasi pilihan yang tersedia dan libatkan pihak yang terdampak sebelum membuat komitmen.', [
      ['C', 'Konfirmasi aturan penundaan, diskusikan pilihan dengan keluarga, lalu jawab tawaran sesuai keputusan yang dapat dipastikan sebelum tenggat.', 'Kedua komitmen dipertimbangkan berdasarkan informasi yang jelas dan kesepakatan bersama.'],
      ['A', 'Diskusikan pilihan dengan keluarga tanpa menanyakan prosedur penundaan yang disebut dalam surat.', 'Keluarga dilibatkan, tetapi pilihan resmi belum diperiksa.'],
      ['D', 'Tolak tawaran setelah membaca jadwal tanpa membahas kemungkinan penundaan.', 'Benturan dicegah, tetapi alternatif yang mungkin memungkinkan keduanya dilewatkan.'],
      ['B', 'Terima dengan asumsi penundaan pasti disetujui dan beri tahu keluarga setelah tenggat.', 'Keputusan bergantung pada persetujuan yang belum ada.'],
      ['E', 'Sembunyikan benturan jadwal dan buat janji yang tidak bisa dipenuhi kepada kedua pihak.', 'Pihak yang terdampak tidak dapat mengambil keputusan berdasarkan keadaan sebenarnya.']
    ]);

  revise(793,
    'Anda mengunjungi desa saat persiapan acara adat. Panitia khawatir hewan berkeliaran di jalur peserta. Beberapa warga mengusulkan tindakan yang bisa melukai hewan, sementara petugas setempat dapat membantu pemindahan aman. Apa tindakan Anda?',
    'Bicarakan tujuan yang sama dengan pengelola adat dan cari cara aman bersama pihak yang dapat menangani.', [
      ['C', 'Bahas kebutuhan jalur aman dengan panitia, usulkan bantuan petugas, dan sepakati penyesuaian jalur sampai bantuan tersedia.', 'Kebutuhan acara direspons, risiko pada hewan dikurangi, dan koordinasi dilakukan dengan pihak yang tepat.'],
      ['D', 'Hubungi petugas untuk meminta saran tanpa mengajak panitia membahas penyesuaian jalur.', 'Saran dicari, tetapi koordinasi dengan pihak di lokasi belum dilakukan.'],
      ['B', 'Sampaikan keberatan kepada seorang warga lalu tinggalkan lokasi tanpa meminta diteruskan kepada panitia.', 'Risiko disebutkan, tetapi pesan belum tentu sampai pada pengambil keputusan.'],
      ['E', 'Unggah kecaman terhadap seluruh warga sebelum mengklarifikasi situasi dan pilihan yang ada.', 'Kritik menyasar kelompok luas dan tidak menyiapkan penanganan di tempat.'],
      ['A', 'Dukung tindakan yang bisa melukai hewan agar acara cepat siap, meski pemindahan aman bisa dilakukan.', 'Risiko yang dapat dihindari dibiarkan demi kecepatan.']
    ]);

  const hintExamples = [
    [[432, 217, 283, 816, 120, 128, 110], 'Di pusat layanan air, warga melapor tagihan ganda. Petugas memeriksa nomor pelanggan, membuat tiket dan meneruskannya ke tim penagihan, lalu memberi jadwal kabar. Tiket mencegah warga mengulang pengaduan; perubahan tagihan diputuskan tim penagihan.'],
    [[119, 221, 121, 543, 808, 'SKD-TKP-X8005'], 'Di layanan paspor, pemohon kesulitan mengakses formulir. Petugas membantu mengisi, memeriksa berkas, lalu menggunakan alur prioritas jika syaratnya terpenuhi. Bantuan akses tidak mengubah persyaratan verifikasi.'],
    [[483, 244, 246, 255, 567, 578, 743, 441, 442, 453, 254], 'Dua laporan jatuh tempo pada sore yang sama, tetapi Anda hanya mampu memeriksa satu. Sampaikan kapasitas dan progres, konfirmasi urutan kepada penanggung jawab, lalu sepakati pembagian tahapan yang bisa diserahkan.'],
    [[266, 249, 446, 716, 717, 173, 268, 273], 'Di pameran budaya, seorang pengunjung meminta ikut latihan tari. Penyelenggara menanyakan aturan kelompok, mengundang peserta ke sesi publik, dan memberi kesempatan bertanya tanpa menganggap semua anggota komunitas punya pengalaman yang sama.'],
    [[226, 248, 275, 428, 731], 'Saat menilai proposal, seorang peserta menawarkan hadiah. Tolak, simpan catatan faktual melalui saluran resmi, dan biarkan penanggung jawab menentukan penanganan konflik.'],
    [['SKD-TKP-EB-ANT-45', 125, 270, 286, 709, 424], 'Di forum koperasi, sebagian peserta menyerang identitas kelompok lain. Moderator menjeda pembicaraan, mengingatkan aturan, meminta peserta kembali ke isi usulan, dan mencatat pengulangan pelanggaran.'],
    [[243, 258, 427, 479, 516, 376, 546, 791, 251, 'SKD-TKP-X8086'], 'Dalam rekap persediaan, dua angka belum sah dan satu versi lama telanjur dibagikan. Beri tahu pengguna, pisahkan data yang sudah diperiksa, catat koreksi, dan konfirmasi versi final sebelum dipakai.'],
    [[250, 227, 681, 436, 242, 406, 267, 223, 183, 184], 'Gudang sering terlambat mengirim pesanan. Bandingkan catatan per tahap, sepakati satu perbaikan yang bisa dicoba, tetapkan penanggung jawab, dan cek dampaknya pada waktu pengiriman.'],
    [[210, 271, 274, 276, 754, 793, 123, 425, 176], 'Lampu tangga mati sebelum ruangan dibuka. Amankan jalurnya, catat lokasi dengan jelas, dan hubungi teknisi melalui prosedur gedung sehingga pengunjung terlindungi sambil menunggu perbaikan.'],
    [[431], 'Untuk rapat pembelian, unit diberi delapan menit membahas biaya, ketepatan kirim, dan dukungan. Susun tiga bagian berdasarkan pertanyaan itu, beri satu data tiap bagian, lalu sisakan waktu untuk klarifikasi.'],
    [[492, 495], 'Tamu menunggu di ruang rapat tempat berkas pegawai masih terbuka. Simpan berkas di tempat yang berizin, pindahkan tamu ke area tunggu, dan panggil petugas yang berwenang menerima tamu.'],
    [['SKD-TKP-X6006'], 'Akses ekspor pada aplikasi pelaporan gagal saat uji. Bandingkan dengan spesifikasi, bahas perbedaan dengan penyedia, dan serahkan pilihan perbaikan kepada pemilik kontrak serta penanggung jawab uji.']
  ];
  for (const [ids, example] of hintExamples) {
    for (const id of ids) {
      const question = questions.get(typeof id === 'number' ? `SKD-TKP-EB-${id}` : id);
      if (question) question.studyHint = { rule: question.trick, example };
    }
  }

  // Pembahasan sumber berikut memuat huruf sebelum opsi diurutkan ulang,
  // potongan halaman, atau penjelasan yang hanya mengulang jawaban.
  const editorialNotes = new Map([
    [106, 'Panel perwakilan memberi tempat bagi kelompok yang berbeda dalam pembahasan rutin. Survei dan forum terbuka dapat melengkapinya, tetapi mengandalkan peserta yang punya akses, waktu, atau keberanian untuk menyampaikan masukan sendiri.'],
    [107, 'Menghubungi mitra satu per satu dengan daftar yang disahkan atasan membantu Budi mengenali peran dan kebutuhan mereka. Menunggu dikenalkan atau sekadar menghadiri pertemuan belum menghasilkan koordinasi proyek yang bisa ditindaklanjuti.'],
    [108, 'Pertemuan lintas instansi, LSM, dan komunitas menguji kebutuhan program langsung dengan pelaksana dan penerima. Surat atau kehadiran pasif membuka kontak, tetapi belum menyepakati kontribusi masing-masing.'],
    [109, 'Pertemuan bulanan memungkinkan semua pihak membandingkan kemajuan, membahas kendala, dan menyepakati tindak lanjut. Memo dan komunikasi lewat tim tetap berguna, tetapi belum memberi ruang membahas masalah bersama.'],
    [111, 'Dialog dengan kedua kelompok memberi mereka kesempatan menyampaikan kepentingan dan menyusun penyelesaian bersama. Acara budaya bisa membantu hubungan, tetapi belum langsung menangani ketegangan yang terjadi.'],
    [112, 'Perwakilan kelompok budaya perlu dimintai masukan sebelum kampanye diluncurkan. Dengan begitu, tim dapat memperbaiki pesan sebelum disebarkan dan menghindari penilaian berdasarkan pengalaman satu kelompok saja.'],
    [113, 'Pengajuan aplikasi yang sesuai kebutuhan disertai pelatihan membantu migrasi dan kesiapan pegawai. Usulan teknologi yang tidak diikuti persiapan pengguna belum menyelesaikan hambatan penerapan.'],
    [114, 'Kanal komunikasi internal yang sesuai membuat informasi mudah ditemukan dan didistribusikan. Pelatihan membantu pegawai mengikuti cara pemakaian yang sama sehingga perpindahan kanal tidak memecah arus informasi.'],
    [115, 'Mempelajari fitur yang diperlukan sambil meminta bantuan rekan menjaga tanggung jawab pada penyusun presentasi. Menyerahkan seluruh pekerjaan atau menunggu tanpa mencoba mengurangi kesempatan menuntaskan dan menguasai tugas.'],
    [116, 'Memakai aplikasi disertai sosialisasi membantu warga memahami alur baru. Mengunggah layanan saja belum menjawab kesulitan pengguna yang belum tahu manfaat atau langkah penggunaannya.'],
    [117, 'Permintaan maaf menanggapi keluhan. Pemeriksaan status memberi dasar untuk menjelaskan langkah berikutnya secara faktual. Meminta warga menunggu sebelum memeriksa posisi berkas memberi kepastian yang lebih sedikit.'],
    [118, 'Uraian prosedur dan contoh dokumen menjawab kebutuhan warga di meja informasi. Tawaran bantuan memberi kesempatan mengoreksi salah paham sebelum pemohon menyiapkan berkas.'],
    [122, 'Penjelasan langsung dan panduan tertulis memberi warga pegangan setelah pulang. Tawaran lisan untuk membantu bila ada kesulitan membuat persoalan dapat diklarifikasi sebelum warga berulang kali datang.'],
    [124, 'Percakapan pribadi membuka kesempatan memahami ucapan siswa dan memberi klarifikasi tanpa mempermalukannya. Penilaian difokuskan pada isi ucapan dan perilaku yang terlihat. Bila muncul ancaman yang konkret, kondisi tersebut perlu ditangani melalui prosedur keselamatan sekolah.'],
    [126, 'Dialog dengan tokoh yang terkait membantu memeriksa fakta dan menyepakati langkah bersama. Pembicaraan perlu berfokus pada perilaku atau informasi yang dilaporkan dan memberi kesempatan klarifikasi.'],
    [127, 'Konten yang bermasalah diperbaiki sebelum disebarkan, dan atasan memperoleh versi revisi untuk persetujuan. Mengubahnya sendiri tanpa pengesahan meninggalkan celah pada pertanggungjawaban publikasi.'],
    [129, 'Penerusan laporan beserta bukti yang tersedia ke pihak berwenang memungkinkan pemeriksaan tanpa mendahului kesimpulan. Petugas pengaduan perlu menjaga identitas pelapor, membatasi akses bukti, dan menghindari pemeriksaan di luar kewenangannya.'],
    [130, 'Gangguan dikomunikasikan melalui atasan agar penanggung jawab perbaikan dapat dilibatkan. Tindak lanjut terkoordinasi lebih tepat daripada mengubah sistem tanpa wewenang atau membiarkan gangguan tanpa laporan.'],
    [240, 'Berkenalan dengan anggota baru memulai kerja sama sesuai pembagian kelompok. Meminta hanya dikelompokkan dengan kenalan atau orang yang budayanya sama membatasi kesempatan bekerja lintas latar.'],
    [245, 'Mempertemukan kedua unit memberi kesempatan memeriksa tugas yang saling tumpang tindih dan menyepakati pembagian kerja. Menjaga pertemuan tetap profesional mendukung proses, tetapi pembagian tugas masih harus dituntaskan.'],
    [247, 'Menerima bahwa kritik adalah bagian dari kerja kelompok membantu diskusi tetap berfokus pada persoalan. Jika kritik belum jelas, mintalah contoh dan bahas isinya dengan pihak yang terlibat.'],
    [252, 'Anda sudah selesai dengan tugas semula dan panitia membutuhkan pengganti segera. Menyanggupi bantuan memungkinkan acara berlanjut. Langkah berikutnya adalah mengonfirmasi susunan acara dan pergantian dengan ketua panitia.'],
    [253, 'Tawaran bantuan bersyarat memastikan aturan registrasi diperiksa sebelum mengambil tindakan atas nama orang lain. Bila perwakilan tidak diizinkan, pendaftar perlu memakai opsi resmi yang diberikan universitas.'],
    [426, 'Memberi anggota kesempatan menjelaskan alasan menjaga partisipasi dan membantu kelompok menilai isi usulan. Ketua dapat merangkum masalah dan menetapkan cara mengambil keputusan bila mufakat tidak tercapai.'],
    [541, 'Mengajak rekan kembali saat istirahat berakhir menjaga kesiapan layanan. Ajakan yang singkat dan sopan cukup untuk membantu tim kembali bekerja tanpa mempersoalkan pilihan tayangan.']
  ]);

  // Ejaan ini berasal dari potongan kata dan penanda halaman yang tampak pada bank.
  const splitWords = new Map([
    ['pen didikan', 'pendidikan'], ['penye lenggara', 'penyelenggara'],
    ['dike lompokkan', 'dikelompokkan'], ['de ngan', 'dengan'],
    ['mem berikan', 'memberikan'], ['memberi kan', 'memberikan'],
    ['kontribu si', 'kontribusi'], ['bang sa', 'bangsa'], ['pe jabat', 'pejabat'],
    ['ber karya', 'berkarya'], ['ang gota', 'anggota'], ['anggo ta', 'anggota'],
    ['peru bahan', 'perubahan'], ['pengu rangan', 'pengurangan'],
    ['pengundur an', 'pengunduran'], ['peru sahaan', 'perusahaan'],
    ['perusa haan', 'perusahaan'], ['se baik-baiknya', 'sebaik-baiknya'],
    ['kebi jakan', 'kebijakan'], ['struk tur', 'struktur'], ['pe mecahan', 'pemecahan'],
    ['dukung an', 'dukungan'], ['meneri manya', 'menerimanya'],
    ['semam pu', 'semampu'], ['kare na', 'karena'], ['dis kusi', 'diskusi'],
    ['kam pus', 'kampus'], ['seha rusnya', 'seharusnya'], ['menda dak', 'mendadak'],
    ['ti dak', 'tidak'], ['un tuk', 'untuk'], ['sendi rian', 'sendirian'],
    ['ter jadi', 'terjadi'], ['wak tu', 'waktu'], ['ke berangkatannya', 'keberangkatannya'],
    ['mem batalkan', 'membatalkan'], ['se lama', 'selama'], ['se bagaimana', 'sebagaimana'],
    ['kegiat an', 'kegiatan'], ['ha rus', 'harus'], ['seo rang', 'seorang'],
    ['s eorang', 'seorang'], ['lain nya', 'lainnya'], ['da pat', 'dapat'],
    ['pendapat nya', 'pendapatnya'], ['menin jau', 'meninjau'],
    ['ma singmasing', 'masing-masing'], ['kon flik', 'konflik'],
    ['pani tia', 'panitia'], ['ke lancaran', 'kelancaran'], ['peker jaan', 'pekerjaan'],
    ['terse but', 'tersebut'], ['mi num', 'minum'], ['men jelaskan', 'menjelaskan'],
    ['berbe da', 'berbeda'], ['tugastugasnya', 'tugas-tugasnya'], ['pihakberwenang', 'pihak berwenang'],
    ['kator', 'kantor'], ['menymbangkan', 'menyumbangkan'], ['setipa', 'setiap'],
    ['mengatai situasi', 'mengatasi situasi'], ['yaang', 'yang'], ['istrahat', 'istirahat'],
    ['sudah menjadi gi keharusan', 'sudah menjadi keharusan'], ['secara memberikan panduan', 'secara jelas, memberikan panduan'],
    ['mengantri', 'mengantre'], ['antrian', 'antrean'], ['sekedar', 'sekadar'],
    ['kedepannya', 'ke depannya'], ['mengkomunikasikan', 'mengomunikasikan'],
    ['mengkoordinasikan', 'mengoordinasikan'], ['tanggungjawab', 'tanggung jawab'],
    ['bertanggungjawab', 'bertanggung jawab'], ['kerjasama', 'kerja sama'],
    ['diatas meja', 'di atas meja'], ['direstoran', 'di restoran'],
    ['disaat', 'di saat'], ['disekitar', 'di sekitar'], ['disana', 'di sana'],
    ['disini', 'di sini'], ['diantara', 'di antara'], ['dibawah', 'di bawah'],
    ['kelurganya', 'keluarganya'], ['memperdulikannya', 'memedulikannya'], ['untu k', 'untuk'],
    ['menyelesaikan masalah tsb', 'menyelesaikan masalah tersebut']
  ]);
  const splitPattern = new RegExp(`\\b(?:${Array.from(splitWords.keys()).join('|')})\\b`, 'gi');
  const sourceMarks = /\s*(?:☌\s*Mode Gelap|Tes Karakteristik Pribadi\s*\(TKP\)|(?:www\.)?CatBKN\.com|atBKN\.com)\s*/gi;
  const clean = value => String(value ?? '').replace(/[\u00ad\u200b\ufeff]/g, '')
    .replace(sourceMarks, ' ').replace(/[^\S\r\n]+/g, ' ')
    .replace(splitPattern, fragment => {
      const word = splitWords.get(fragment) || splitWords.get(fragment.toLowerCase());
      return /^[A-Z]/.test(fragment) ? word[0].toUpperCase() + word.slice(1) : word;
    }).replace(/ +([,.;?!])/g, '$1').trim();

  const optionText = value => value.replace(/^[A-E]\.\s*/, '').replace(/[.!?]+$/, '').trim();
  const sourceKey = /^\s*(?:[a-e][.)]\s+|[A-E]\s{1,2}(?=[A-Z]))/i;
  const rankOnly = /^(?:Opsi ['‘’][A-E]['‘’] memperoleh skor tertinggi \(5\)|Urutan poin \(5→1\):)/i;
  for (const question of bank) {
    if (question.revision === 140 || question.measureOnly || question.reviewOnly) continue;
    const id = Number(question.id.match(/^SKD-TKP-EB-(\d+)$/)?.[1]);
    let prompt = clean(question.q);
    if (id === 338) prompt = prompt.replace('yang 125 akan', 'yang akan');
    if (id === 710) prompt = prompt.replace('kurang 347 mendukung', 'kurang mendukung');
    const options = question.options.map(clean);
    const trick = clean(question.trick);
    let explanation = editorialNotes.get(id) || clean(question.explanation);
    if (id) {
      explanation = explanation.replace(/([.!?]) +\d{2,3}$/, '$1');
      const stripped = explanation.replace(sourceKey, '');
      // Jika sumber hanya menyalin satu pilihan, tampilkan isi pilihan skor 5
      // dari data yang sama dengan perhitungan CAT, tanpa label huruf lama.
      const singleKey = stripped !== explanation && !/\s[a-e][.)]\s/i.test(stripped);
      const repeatedKey = options.some(option => optionText(option).toLowerCase() === stripped.replace(/[.!?]+$/, '').toLowerCase());
      if ((singleKey && (repeatedKey || stripped.split(/\s+/).length <= 14)) || rankOnly.test(explanation)) {
        explanation = `Tindakan skor 5 — ${optionText(options[question.ans])}.`;
      }
    }
    if (options.join('\n') !== question.options.join('\n')) {
      question.options = options;
      question.tkpOptionTextUpdated = true;
    }
    if (prompt !== question.q) question.q = prompt;
    if (trick && trick !== question.trick) question.trick = trick;
    if (explanation && explanation !== question.explanation) question.explanation = explanation;
  }
})();
