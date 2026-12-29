/* Pola verbal TIU. Semua simpulan berlaku dalam batas premis pada soal. */
(function () {
  const { add, answers, number } = window.CPNSTiuPola;
  const classes = [
    ['relawan lapangan', 'peserta orientasi', 'pemegang kartu akses'],
    ['penguji internal', 'pegawai bersertifikat', 'pengguna ruang verifikasi'],
    ['peminjam buku', 'anggota perpustakaan', 'pengguna aplikasi katalog'],
    ['teknisi mesin', 'peserta pelatihan', 'pemegang izin kerja'],
    ['pengelola arsip', 'operator terdaftar', 'pemilik akun aktif'],
    ['pembina kelompok', 'lulusan pelatihan', 'peserta forum evaluasi'],
    ['petugas sortir', 'anggota unit logistik', 'pemegang kunci gudang'],
    ['petugas pengadaan', 'anggota kelompok kerja', 'pemegang surat tugas'],
    ['pelatih teknis', 'peserta pembekalan', 'pemegang akses laboratorium'],
    ['petugas inspeksi', 'anggota tim mutu', 'pemegang kartu wilayah'],
    ['pendamping peserta', 'relawan terdaftar', 'penerima jadwal tugas'],
    ['pranata komputer', 'pengelola aplikasi', 'pemegang hak akses'],
    ['peserta lokakarya', 'anggota forum', 'penerima undangan']
  ];
  const propositions = [
    ['berkas lolos verifikasi', 'status berubah hijau', 'notifikasi terkirim'],
    ['sensor mendeteksi asap', 'sirene menyala', 'operator menerima peringatan'],
    ['kartu terbaca', 'pintu terbuka', 'catatan masuk dibuat'],
    ['pesanan disetujui', 'stok dicadangkan', 'jadwal kirim dibuat'],
    ['laporan diterima', 'nomor tiket terbit', 'petugas mendapat pesan'],
    ['kendaraan tiba', 'palang terbuka', 'petugas mencatat pelat nomor'],
    ['sampel lengkap', 'jadwal uji disetujui', 'laboratorium mengonfirmasi jadwal'],
    ['peminjaman diperpanjang', 'tagihan diperbarui', 'bukti pembayaran diterbitkan'],
    ['petugas selesai memeriksa inventaris', 'jumlah akhir dicatat', 'pengawas menerima ringkasan'],
    ['paket tiba di gudang', 'kode paket dipindai', 'status penerimaan diperbarui'],
    ['ruang selesai dibersihkan', 'daftar periksa ditandatangani', 'pengelola menerima laporan'],
    ['jadwal disepakati', 'undangan dikirim', 'peserta menerima pengingat'],
    ['dokumen lolos pemeriksaan', 'nomor arsip diterbitkan', 'salinan tersimpan']
  ];
  const premises = (lines, ask = 'Simpulan manakah yang pasti benar?') => lines.join('\n') + '\n\n' + ask;
  const all = (a, b) => `Semua ${a} adalah ${b}.`;
  const some = (a, b) => `Sebagian ${a} adalah ${b}.`;
  const none = (a, b) => `Tidak ada ${a} yang merupakan ${b}.`;
  const someNot = (a, b) => `Sebagian ${a} bukan ${b}.`;
  const ifThen = (p, q) => `Jika ${p}, maka ${q}.`;
  const no = p => `Tidak benar bahwa ${p}.`;
  const may = 'Statusnya tidak dapat ditentukan dari premis.';

  add('Verbal', 'silogisme', 'Silogisme', 'Verbal - Silogisme', [
    ['semua', 'Rantai dua premis “semua”', 'Letakkan kelompok pertama di dalam kelompok kedua, lalu keduanya di dalam kelompok ketiga.', 'A ⊆ B dan B ⊆ C ⇒ A ⊆ C.', i => {
      const [a,b,c] = classes[i];
      return answers(premises([all(a,b),all(b,c)]), all(a,c), [all(c,a),none(a,c),all(b,a),someNot(a,c)],
        `Setiap ${a} sudah termasuk ${b}.`, `Setiap ${b} juga termasuk ${c}. Maka setiap ${a} termasuk ${c}.`);
    }],
    ['sebagian', '“Sebagian” bertemu “semua”', 'Pilih satu anggota yang dijamin ada oleh kata “sebagian”. Bawa anggota itu melewati aturan “semua”.', 'Sebagian A adalah B, B ⊆ C ⇒ sebagian A adalah C.', i => {
      const [a,b,c] = classes[i];
      return answers(premises([some(a,b),all(b,c)]), some(a,c), [all(a,c),none(a,c),all(c,a),all(a,b)],
        `Ambil satu ${a} yang juga ${b}.`, `Karena semua ${b} termasuk ${c}, orang yang sama membuktikan irisan ${a} dan ${c}.`);
    }],
    ['terpisah', 'Dua kelompok tidak beririsan', 'Kelompok kecil mewarisi larangan yang berlaku pada kelompok induknya.', 'A ⊆ B dan B ∩ C = ∅ ⇒ A ∩ C = ∅.', i => {
      const [a,b,c] = classes[i];
      return answers(premises([all(a,b),none(b,c)]), none(a,c), [some(a,c),all(c,a),all(b,a),some(b,c)],
        `${a} termasuk ${b}.`, `Tidak ada anggota ${b} yang termasuk ${c}. Itu berlaku juga bagi setiap anggota kelompok ${a}.`);
    }],
    ['sebagian-negatif', 'Simpulan “sebagian bukan”', 'Buktikan ada anggota yang berada di kelompok terlarang untuk sifat ketiga.', 'Sebagian A adalah B, B ∩ C = ∅ ⇒ sebagian A bukan C.', i => {
      const [a,b,c] = classes[i];
      return answers(premises([some(a,b),none(b,c)]), someNot(a,c), [none(a,c),all(a,c),all(b,c),none(a,b)],
        `Anggota ${a} yang termasuk ${b} dijamin ada.`, `Anggota itu tidak mungkin menjadi ${c}. Untuk anggota ${a} lain, premis tidak memberi kepastian.`);
    }],
    ['irisan-belum-pasti', 'Dua kelompok punya induk yang sama', 'Coba gambar dua kemungkinan. Dua kelompok dapat beririsan atau terpisah walaupun berada dalam kelompok induk yang sama.', 'A ⊆ C dan B ⊆ C belum menentukan A ∩ B.', i => {
      const [a,b,c] = classes[i];
      return answers(premises([all(a,c),all(b,c)], `Apa hubungan ${a} dengan ${b} yang dijamin oleh kedua premis?`),
        'Bisa beririsan atau terpisah.', [all(a,b),all(b,a),none(a,b),some(a,b)],
        `Dua kelompok dapat menempati bagian berbeda dari ${c}.`, 'Aturan juga mengizinkan anggotanya bertumpang tindih. Oleh karena itu, irisan belum dapat ditentukan.');
    }],
    ['konversi-sebagian', 'Membalik pernyataan “sebagian”', 'Orang yang ada di irisan A dan B tetap orang yang sama jika urutan nama kelompok dibalik.', 'Sebagian A adalah B ⇔ sebagian B adalah A.', i => {
      const [a,b] = classes[i];
      return answers(premises([some(a,b)], 'Manakah pernyataan yang setara dengan premis?'), some(b,a),
        [all(b,a),all(a,b),none(a,b),someNot(b,a)], `Ada satu anggota yang sekaligus ${a} dan ${b}.`, `Anggota itu membuktikan sebagian ${b} juga ${a}.`);
    }],
    ['ponens', 'Modus ponens', 'Masuk dari sisi syarat yang ternyata terjadi, kemudian ikuti arah panah.', 'P → Q, P ⇒ Q.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([ifThen(p,q),p + '.']), q + '.', [no(q),r + '.',no(p),may], `Syarat “${p}” dipenuhi.`, `Ketentuannya menjamin “${q}”.`);
    }],
    ['tollens', 'Modus tollens', 'Jika akibat yang wajib tidak terjadi, syarat pemicunya tidak mungkin terpenuhi.', 'P → Q, ¬Q ⇒ ¬P.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([ifThen(p,q),no(q)]), no(p), [p + '.',q + '.',r + '.',may],
        `Jika “${p}” benar, “${q}” wajib benar.`, `Premis menyatakan akibatnya tidak terjadi, jadi “${p}” juga tidak benar.`);
    }],
    ['rantai', 'Rantai tiga pernyataan bersyarat', 'Sambungkan akibat aturan pertama ke syarat aturan kedua, lalu ikuti rantainya.', 'P → Q, Q → R, P ⇒ R.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([ifThen(p,q),ifThen(q,r),p + '.'], 'Apa hasil pada ujung rantai aturan?'), r + '.',
        [no(r),no(q),no(p),may], `Dari “${p}” didapat “${q}”.`, `Gunakan akibat itu sebagai syarat kedua, sehingga “${r}”.`);
    }],
    ['invers', 'Jebakan menyangkal syarat', 'Jika pemicu P tidak ada, akibat Q masih mungkin terjadi lewat jalur lain.', 'P → Q dan ¬P tidak menentukan Q.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([ifThen(p,q),no(p)], `Apa yang pasti diketahui tentang “${q}”?`), may,
        [q + '.',no(q),p + '.',r + '.'], `Aturan hanya mengatur keadaan ketika “${p}” terjadi.`, `Saat syarat itu tidak terjadi, “${q}” masih bisa benar atau salah.`);
    }],
    ['konvers', 'Jebakan membalik arah implikasi', 'Bedakan akibat yang teramati dari penyebabnya. Akibat yang sama dapat muncul dari pemicu lain.', 'P → Q dan Q tidak menentukan P.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([ifThen(p,q),q + '.'], `Apa yang pasti diketahui tentang “${p}”?`), may,
        [p + '.',no(p),no(q),r + '.'], `Ada aturan dari “${p}” menuju “${q}”.`, 'Karena aturan balik tidak diberikan, akibat yang terjadi tidak cukup untuk menetapkan penyebabnya.');
    }],
    ['atau', 'Eliminasi pilihan pada “atau”', 'Arti “atau” inklusif adalah minimal satu benar. Coret satu pilihan jika premis menyatakan pilihan itu salah.', 'P ∨ Q, ¬P ⇒ Q.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([`Minimal satu pernyataan benar: ${p}, atau ${q}.`,no(p)]), q + '.',
        [no(q),p + '.',r + '.',may], `“${p}” sudah dicoret oleh premis kedua.`, `Agar minimal satu tetap benar, “${q}” harus benar.`);
    }],
    ['de-morgan', 'Negasi gabungan “dan”', 'Agar kalimat “keduanya benar” gagal, cukup satu bagian salah. Kedua bagian pun boleh sama-sama salah.', '¬(P ∧ Q) ⇔ ¬P ∨ ¬Q.', i => {
      const [p,q] = propositions[i];
      return answers(`P = ${p}. Q = ${q}.\nApa negasi dari pernyataan “P dan Q”?`,
        `Minimal satu salah di antara “${p}” dan “${q}”.`, ['Keduanya pasti salah.', 'Tepat satu benar.', 'Minimal satu benar.', 'Keduanya tetap benar.'],
        'Kalimat P dan Q benar hanya ketika keduanya benar.', 'Semua keadaan selain itu termasuk negasinya. Jadi minimal satu salah.');
    }],
    ['negasi-semua', 'Negasi pernyataan “semua”', 'Satu pengecualian cukup untuk menyangkal klaim bahwa semua anggota memiliki sifat tertentu.', '¬(semua A adalah B) ⇔ ada A yang bukan B.', i => {
      const [a,b,c] = classes[i];
      return answers(`Apa negasi dari “Semua ${a} adalah ${b}”?`, `Ada ${a} yang bukan ${b}.`,
        [none(a,b),all(b,a),some(a,b),someNot(a,c)], `Cari satu contoh ${a} yang tidak termasuk ${b}.`, 'Begitu pengecualian itu ada, klaim “semua” sudah gugur, walaupun anggota lain memenuhi.');
    }],
    ['ekuivalensi', 'Syarat perlu dan cukup', '“Jika dan hanya jika” memberi panah dua arah. Gunakan arah yang sesuai dengan fakta, termasuk jika faktanya negatif.', 'P ⇔ Q berarti P → Q dan Q → P.', i => {
      const [p,q,r] = propositions[i];
      return answers(premises([`${p} jika dan hanya jika ${q}.`,no(p)]), no(q),
        [q + '.',p + '.',r + '.',may], `Gunakan arah dari “${q}” menuju “${p}”.`, `Karena “${p}” salah, akibat pada arah itu gagal, jadi “${q}” juga salah.`);
    }]
  ]);

  const projects = ['layanan arsip', 'peminjaman alat', 'pendaftaran pelatihan', 'verifikasi akun', 'reservasi ruang', 'izin kegiatan', 'pembaruan kartu anggota', 'pemulihan akun', 'penerbitan kartu pelanggan','pengaduan kebersihan','permintaan informasi','registrasi relawan','pengujian perangkat'];
  add('Verbal', 'induktif', 'Penalaran Induktif', 'Verbal - Penalaran Induktif', [
    ['sampel', 'Generalisasi sesuai sampel', 'Sebutkan siapa yang benar-benar diamati. Hasil dari satu lokasi belum mewakili seluruh tempat.', '', i => {
      const n = 40 + 10*i, hits = 30 + 7*i;
      return answers(`Di satu kantor, ${hits} dari ${n} responden pengguna ${projects[i]} memilih pendaftaran daring. Responden dari kantor lain belum disurvei. Simpulan mana paling didukung?`,
        'Mayoritas responden di kantor yang disurvei memilih pendaftaran daring.', ['Seluruh warga di kota memilih daring.', 'Pemohon di semua kantor memiliki pilihan yang sama.', 'Semua responden sudah pernah mendaftar daring.', 'Pendaftaran tatap muka tidak diperlukan.'],
        `${hits} lebih dari setengah ${n}.`, 'Klaim yang sah tetap merujuk pada responden di kantor yang diamati.');
    }],
    ['pengganggu', 'Hubungan data dan faktor pengganggu', 'Catat perubahan lain yang terjadi bersamaan sebelum menyimpulkan penyebab tunggal.', '', i => {
      const drop = 8 + 3*i;
      return answers(`Setelah portal ${projects[i]} diperbarui, waktu tunggu turun ${drop} menit. Pada pekan yang sama, jumlah petugas loket juga bertambah. Evaluasi mana paling tepat?`,
        'Kedua perubahan bisa berkaitan dengan penurunan. Data ini belum memisahkan pengaruh masing-masing.', ['Portal pasti penyebab tunggal.', 'Tambahan petugas pasti penyebab tunggal.', 'Waktu tunggu sebenarnya naik.', 'Perubahan portal terbukti tidak berpengaruh.'],
        'Pembaruan portal dan penambahan petugas terjadi bersamaan.', 'Bandingkan kondisi saat hanya satu faktor berubah untuk memperkirakan pengaruhnya secara terpisah.');
    }],
    ['dua-hasil', 'Simpulan yang mencakup dua hasil', 'Ambil kedua hasil yang dilaporkan. Batasi simpulan pada lokasi dan periode pengamatan.', '', i => {
      const rise = 11 + 2*i, loss = 3 + i;
      return answers(`Uji enam minggu pada ${projects[i]} menunjukkan proporsi permohonan yang selesai hari yang sama naik ${rise} poin persentase, sementara jumlah pengaduan akses dari pengguna baru naik ${loss}%. Apa simpulan paling tepat?`,
        'Proporsi permohonan yang selesai hari yang sama naik, dan jumlah pengaduan akses juga naik.', ['Kualitas meningkat pada semua ukuran.', 'Kecepatan layanan memburuk meski akses selalu mudah.', 'Peningkatan pengaduan membuktikan semua pengguna gagal.', 'Perubahan dapat diterapkan di semua tempat tanpa evaluasi.'],
        'Penyelesaian hari yang sama menangkap kecepatan. Pengaduan menangkap kendala akses.', 'Kedua hasil terjadi bersama. Cakupan uji belum memberi kesimpulan tentang semua tempat.');
    }],
    ['prediksi', 'Prediksi jika tren bertahan', 'Hitung perubahan dari satu periode ke periode berikutnya dan nyatakan asumsi proyeksi.', '', i => {
      const a = 23 + 10*i, d = 4+i, last = a+3*d;
      return number(`Empat laporan ${projects[i]} mencatat ${a}, ${a+d}, ${a+2*d}, dan ${last} permohonan per minggu. Jika laju kenaikan itu berlanjut satu minggu, perkiraan jumlah berikutnya berapa?`, last+d,
        [last, last+2*d, last+d-1, last+d+2], `Perubahannya konsisten, bertambah ${d} setiap minggu.`, `Dengan asumsi tren bertahan, perkiraan berikutnya ${last} + ${d} = ${last+d}.`);
    }],
    ['analogi', 'Menguji kesamaan yang relevan', 'Pilih kasus pembanding yang berbagi kondisi penyebab utama, termasuk karakter pengguna dan cara layanan.', '', i => {
      return answers(`Di kecamatan A, pengingat sehari sebelum janji ${projects[i]} menurunkan jumlah warga yang absen. Kondisi kecamatan mana yang paling kuat untuk menguji apakah hasilnya berulang?`,
        'Jadwal janji serupa dan mayoritas warga dapat menerima pengingat melalui ponsel.', ['Gedungnya dicat dengan warna yang sama.', 'Jumlah lantai kantornya sama, tetapi layanan tanpa janji.', 'Nama programnya sama, tetapi warga tidak punya akses ponsel.', 'Kantornya paling dekat, meski jadwal dan akses komunikasinya berbeda.'],
        'Pengingat perlu mencapai warga yang memiliki janji.', 'Kasus pembanding terbaik mempertahankan dua kondisi yang mendasari efek tersebut.');
    }]
  ]);

  const names = [
    ['Ratih','Banu','Citra','Danu','Eka'], ['Farah','Hasan','Indri','Jalu','Kirana'],
    ['Lani','Mirza','Nara','Oki','Putri'], ['Qori','Rafi','Sinta','Tomi','Uli'], ['Vina','Wira','Yani','Zaki','Ayu'],
    ['Amin','Bela','Cakra','Dita','Ega'], ['Fina','Giri','Hana','Ilham','Jeni'],
    ['Kiki','Laras','Miko','Ninda','Omar'], ['Prita','Qasim','Rani','Seno','Tara'],
    ['Alma','Bima','Cika','Dodi','Erna'], ['Gita','Hadi','Ira','Johan','Karin'],
    ['Lukman','Maya','Niko','Olin','Pandu'], ['Rika','Sari','Tegar','Umar','Vera']
  ];
  add('Verbal', 'analitis', 'Penalaran Analitis', 'Verbal - Penalaran Analitis', [
    ['urutan', 'Urutan dengan posisi tetap', 'Isi posisi pasti, buat blok untuk “tepat sebelum”, lalu eliminasi posisi yang sudah terpakai.', '', i => {
      const [a,b,c,d,e]=names[i];
      return answers(premises([`Lima peserta ${b}, ${e}, ${c}, ${a}, dan ${d} tampil dalam sesi 1–5, satu orang per sesi.`, `${c} tampil pada sesi 3. ${d} tampil tepat sebelum ${e}, dan keduanya tampil setelah sesi 3. ${a} tampil sebelum ${b}.`], 'Siapa tampil pada sesi 2?'),
        b, [a,c,d,e], `Blok setelah sesi 3 berisi ${d} dan ${e} pada sesi 4 dan 5.`, `Sesi 1 dan 2 tersisa. Karena ${a} lebih awal, sesi 2 ditempati ${b}.`);
    }],
    ['jarak', 'Jarak posisi dan larangan', 'Ubah jumlah orang di antara dua posisi menjadi selisih nomor posisi. Gunakan larangan untuk menyisakan satu pasangan.', 'Ada k orang di antara dua posisi ⇒ selisih nomor posisi = k + 1.', i => {
      const [a,b,c,d,e]=names[i];
      return answers(premises([`${a}, ${b}, ${c}, ${d}, dan ${e} berbaris dalam posisi 1–5. ${c} di posisi 3.`, `${a} berada sebelum ${e} dengan tepat dua orang di antaranya. ${e} tidak berada di posisi 5.`], `Posisi mana yang pasti ditempati oleh ${a}?`),
        'Posisi 1', ['Posisi 2','Posisi 3','Posisi 4','Posisi 5'], 'Selisih posisi 3. Pasangan yang mungkin hanya (1,4) atau (2,5).', `${e} tidak boleh di 5, sehingga ${a} di 1.`);
    }],
    ['cocok', 'Pencocokan satu orang satu tugas', 'Buat daftar silang. Gunakan pilihan pasti untuk mencoret orang lain dari tugas yang sudah terisi.', '', i => {
      const [a,b,c]=names[i];
      const [x,y,z] = [['arsip','loket','gudang'],['data','jadwal','inventaris'],['verifikasi','pendataan','penerimaan'],['agenda','surat','notulen'],['katalog','peminjaman','pengembalian'],['pengemasan','pengiriman','konfirmasi'],['registrasi','pemantauan','pelaporan'],['penyortiran','pencetakan','pengujian'],['pengadaan','pencatatan','penagihan'],['perakitan','uji mutu','pengiriman'],['loket','aduan','informasi'],['perawatan','kalibrasi','inventaris'],['pencarian','pengindeksan','publikasi']][i];
      return answers(premises([`${a}, ${b}, dan ${c} mendapat masing-masing satu tugas berbeda dari ${x}, ${y}, dan ${z}.`, `${b} mendapat ${y}. ${c} tidak mendapat ${x}.`], `Tugas apa yang diterima ${a}?`),
        x, [y,z,`${x} dan ${z}`,'Tidak dapat ditentukan'], `${y} sudah diambil ${b}; ${c} hanya bisa mendapat ${z}.`, `Tugas tersisa untuk ${a} adalah ${x}.`);
    }],
    ['tim', 'Memilih tim dengan aturan jika–maka', 'Uji setiap tim terhadap ukuran tim, syarat masuk, dan pasangan yang dilarang.', '', i => {
      const [a,b,c,d,e]=names[i];
      return answers(premises([`Tim berisi tiga orang dari ${a}, ${b}, ${c}, ${d}, dan ${e}.`, `${a} wajib masuk. Jika ${b} masuk, ${c} juga masuk. ${c} tidak boleh bersama ${d}.`], `Jika ${d} wajib masuk untuk jadwal ini, tim mana yang dapat dibentuk?`),
        `${a}, ${d}, ${e}`, [`${a}, ${b}, ${d}`,`${a}, ${c}, ${d}`,`${b}, ${d}, ${e}`,`${a}, ${b}, ${e}`],
        `Dengan ${d} di tim, ${c} gugur. Itu membuat ${b} ikut gugur karena mensyaratkan ${c}.`, `Isi tiga tempat dengan ${a}, ${d}, dan ${e}.`);
    }],
    ['lingkaran', 'Duduk melingkar dengan acuan arah', 'Kunci satu orang sebagai acuan. Tetapkan arah searah jarum jam dari sudut pandang atas.', '', i => {
      const [a,b,c,d]=names[i];
      return answers(premises([`${a}, ${b}, ${c}, dan ${d} duduk melingkar pada empat kursi berjarak sama.`, `${c} berhadapan dengan ${a}. Jika dilihat dari atas, ${b} duduk satu kursi searah jarum jam dari ${a}.`], `Siapa yang duduk satu kursi berlawanan arah jarum jam dari ${a}?`),
        d, [a,b,c,'Tidak dapat ditentukan'], `Dengan ${a} di atas, urutan searah jarum jam adalah ${a}, ${b}, ${c}, ${d}.`, `Satu kursi berlawanan arah jarum jam dari ${a} ditempati ${d}.`);
    }]
  ]);
})();
