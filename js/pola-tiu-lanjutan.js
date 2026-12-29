/* Latihan orisinal untuk bentuk yang belum memiliki langkah khusus di Pola TIU. */
(function () {
  const { add, answers, number } = window.CPNSTiuPola;
  const frac = (a,b) => `⟦${a}|${b}⟧`;

  add('Numerik', 'cerita-lanjutan', 'Soal Cerita Lanjutan', 'Numerik - Soal Cerita', [
    ['papasan-terlambat', 'Berpapasan dengan waktu mulai berbeda', 'Kurangi jarak dengan tempuh peserta yang berangkat lebih dulu. Saat keduanya sudah bergerak saling mendekat, pakai jumlah laju.', 'Waktu berpapasan = sisa jarak ÷ (laju A + laju B).', i => {
      const a = 36 + 4*i, b = 24 + 2*i, head = a/2, time = (i+2)/2, distance = head + (a+b)*time;
      return number(`Dua kota berjarak ${distance} km. Bus A berangkat menuju kota B dengan laju ${a} km/jam. Tiga puluh menit kemudian, bus B berangkat menuju kota A dengan laju ${b} km/jam. Berapa menit setelah bus B berangkat keduanya berpapasan?`, time*60,
        [time*60+30,time*60-30,time*60+15,time*60+60],
        `Bus A sudah menempuh ${head} km. Jarak ketika B mulai adalah ${distance} − ${head} = ${distance-head} km.`,
        `Laju saling mendekat ${a} + ${b} = ${a+b} km/jam. Waktu setelah bus B mulai adalah ${distance-head} ÷ ${a+b} jam, atau ${time*60} menit.`);
    }],
    ['rata-pulang-pergi', 'Kecepatan rata-rata termasuk waktu berhenti', 'Jumlahkan seluruh jarak dan seluruh waktu, termasuk berhenti jika yang ditanya rata-rata sejak berangkat sampai kembali.', 'Kecepatan rata-rata = total jarak ÷ total waktu.', i => {
      const k = 8 + 2*i, oneWay = 12*k, a = 4*k, b = 6*k;
      return number(`Seorang petugas menempuh jalur ${oneWay} km dengan laju ${a} km/jam. Ia berhenti tiga jam di tujuan, lalu kembali lewat jalur yang sama dengan laju ${b} km/jam. Berapa kecepatan rata-rata seluruh perjalanan sejak berangkat sampai kembali, dalam km/jam?`, 3*k,
        [4*k,5*k,6*k,2.5*k],
        `Jarak pergi-pulang ${2*oneWay} km. Waktu pergi ${oneWay} ÷ ${a} = 3 jam; waktu pulang ${oneWay} ÷ ${b} = 2 jam.`,
        `Sertakan tiga jam berhenti. Waktu total delapan jam, sehingga rata-rata ${2*oneWay} ÷ 8 = ${3*k} km/jam.`);
    }],
    ['target-setelah-jeda', 'Tambah pekerja setelah proyek terhenti', 'Ukur proyek dengan satuan orang-hari. Kurangi pekerjaan yang sudah selesai, lalu bagi sisanya dengan hari efektif yang masih tersedia.', 'Pekerja yang diperlukan = sisa orang-hari ÷ sisa hari efektif.', i => {
      const n = 8 + 2*i, total = 15*n, left = total - 3*n, totalCrew = left/8;
      return number(`Proyek harus selesai dalam 15 hari kalender. Tim ${n} orang bekerja tiga hari pertama, lalu proyek berhenti total empat hari. Laju kerja tiap orang sama dan tetap. Berapa pekerja tambahan yang harus bergabung mulai hari kedelapan agar tenggat tercapai?`, totalCrew-n,
        [n,totalCrew,2*n,totalCrew-n+1],
        `Proyek memerlukan ${n} × 15 = ${total} orang-hari. Tiga hari kerja menyelesaikan ${3*n} orang-hari; empat hari berhenti tidak menghasilkan pekerjaan.`,
        `Sisa waktu 15 − 3 − 4 = 8 hari. Tim perlu ${left} ÷ 8 = ${totalCrew} orang, jadi perlu ${totalCrew} − ${n} = ${totalCrew-n} pekerja tambahan.`);
    }],
    ['dua-paket-harga', 'Eliminasi harga dari dua paket berbeda', 'Tuliskan setiap harga paket sebagai persamaan. Buat jumlah salah satu barang sama pada kedua persamaan, lalu kurangkan.', '', i => {
      const a = 4+i, b = 7+2*i, first = 2*a+b, second = a+3*b, total = 4*a+b;
      return number(`Dua buku tulis dan satu map berharga ${first} ribu rupiah. Satu buku tulis dan tiga map berharga ${second} ribu rupiah. Harga satuan sama di setiap paket. Berapa harga empat buku tulis dan satu map dalam ribu rupiah?`, total,
        [total-a,total+b,total+a,total+2*b],
        `Tuliskan 2x + y = ${first} dan x + 3y = ${second}. Kalikan persamaan kedua dengan dua dan kurangi persamaan pertama.`,
        `Tersisa 5y = ${2*second-first}. Maka y = ${b} dan x = (${first} − ${b}) ÷ 2 = ${a}.`,
        `Nilai paket yang ditanya 4x + y = ${total} ribu rupiah.`);
    }],
    ['markup-rabat', 'Untung setelah harga label didiskon', 'Hitung harga setelah diskon terhadap harga label. Ukur untung terhadap modal awal.', 'Persentase untung = (harga jual akhir − modal) ÷ modal × 100%.', i => {
      const modal = 200 + 100*i, label = 1.5*modal, discount = 12 + 2*i, sale = label*(100-discount)/100;
      const profit = 50 - 1.5*discount;
      return number(`Sebuah barang bermodal Rp${modal}.000 diberi label 50% di atas modal. Pembeli mendapat diskon ${discount}% dari harga label. Berapa persen keuntungan penjual terhadap modal?`, profit,
        [50-discount,100-discount,50,profit+1],
        `Harga label ${label} ribu rupiah. Setelah diskon ${discount}%, penjual menerima ${sale} ribu rupiah.`,
        `Keuntungan terhadap modal adalah (${sale} − ${modal}) ÷ ${modal} × 100% = ${profit}%.`);
    }],
    ['isi-pipa-neto', 'Debit pengisian ketika ada saluran keluar', 'Pakai tanda positif pada laju masuk dan tanda negatif pada laju keluar. Waktu ditentukan oleh volume yang masih harus ditambahkan.', 'Waktu = volume yang harus ditambahkan ÷ debit bersih.', i => {
      const net = 5+i, leak = 4+i, inlet = net+leak, time = 11+i, missing = net*time, capacity = 2*missing;
      return number(`Tangki berkapasitas ${capacity} liter mula-mula setengah penuh. Pipa memasukkan ${inlet} liter per menit, sedangkan saluran keluar membuang ${leak} liter per menit. Jika keduanya dibuka bersamaan, berapa menit sampai tangki penuh?`, time,
        [time-1,time+1,2*time,time+leak],
        `Volume yang perlu ditambah adalah ${capacity} ÷ 2 = ${missing} liter.`,
        `Debit bersih ${inlet} − ${leak} = ${net} liter/menit. Waktunya ${missing} ÷ ${net} = ${time} menit.`);
    }],
    ['tepat-dua-kelompok', 'Bedakan “tepat dua” dari irisan biasa', 'Jika data irisan tiap pasangan mencakup anggota tiga kelompok, satu orang di ketiga kelompok dihitung tiga kali dalam jumlah irisan pasangan.', 'Tepat dua = (A∩B) + (A∩C) + (B∩C) − 3 × (A∩B∩C).', i => {
      const all = 2+i, ab = all+4+i, ac = all+3+i, bc = all+2+i, sum = ab+ac+bc, answer = sum-3*all;
      return number(`Petugas memiliki tiga keterampilan A, B, dan C. Irisan A dan B berjumlah ${ab}, A dan C ${ac}, serta B dan C ${bc}. Setiap irisan pasangan itu termasuk ${all} petugas yang memiliki ketiganya. Berapa petugas yang memiliki tepat dua keterampilan?`, answer,
        [answer+all,answer+2*all,sum,answer-all],
        `Jumlah tiga irisan pasangan ${sum}. Petugas dengan tepat dua muncul sekali, sedangkan masing-masing petugas dengan tiga keterampilan muncul tiga kali.`,
        `Buang ketiga hitungan bagi ${all} petugas tersebut: ${sum} − 3 × ${all} = ${answer}.`);
    }],
    ['kapasitas-dua-keadaan', 'Kapasitas wadah dari perubahan bagian terisi', 'Cari selisih fraksi isi akhir dan awal dahulu. Volume yang dituang mengisi selisih bagian itu.', 'Kapasitas = volume tambahan ÷ (fraksi akhir − fraksi awal).', i => {
      const k = 3+i, delta = 7*k, capacity = 12*k;
      return number(`Sebelum ditambah, wadah berisi ${frac(1,6)} dari kapasitasnya. Setelah dituangi ${delta} liter tanpa tumpah, permukaan menunjukkan ${frac(3,4)} kapasitas. Berapa kapasitas wadah dalam liter?`, capacity,
        [delta,capacity-k,capacity+k,capacity*2],
        `Bagian yang baru terisi adalah ${frac(3,4)} − ${frac(1,6)} = ${frac(7,12)}.`,
        `Jika ${frac(7,12)} wadah sama dengan ${delta} liter, kapasitas penuh = ${delta} × ${frac(12,7)} = ${capacity} liter.`);
    }]
  ]);

  const statements = [
    ['permohonan disetujui', 'dokumen lengkap', 'pemohon mendapat notifikasi'],
    ['peserta mendapat kartu ujian', 'identitas terverifikasi', 'ruang ujian telah ditetapkan'],
    ['barang dikirim', 'pembayaran diterima', 'nomor pelacakan terbit'],
    ['akun diaktifkan', 'alamat surel terkonfirmasi', 'sandi sementara dikirim'],
    ['ruangan dapat dipakai', 'pemesanan tervalidasi', 'petugas membuka pintu'],
    ['laporan dipublikasikan', 'naskah telah diperiksa', 'pemberitahuan untuk pembaca terbit'],
    ['peminjaman diperpanjang', 'buku belum dipesan anggota lain', 'tanggal baru tercatat'],
    ['pesanan diteruskan', 'alamat tujuan sudah diverifikasi', 'jadwal pengantaran tampil'],
    ['akses ruang diberikan', 'izin kunjungan terdaftar', 'pemohon menerima kode pintu'],
    ['mesin boleh dijalankan','pemeriksaan keselamatan selesai','operator mencatat kesiapan'],
    ['permintaan diproses','identitas pemohon sah','status permintaan tampil'],
    ['surat diterbitkan','pejabat memberi persetujuan','arsip digital diperbarui'],
    ['bahan boleh digunakan','hasil uji mutu memenuhi standar','pengawas mencatat hasil']
  ];
  const members = [
    ['petugas loket','anggota tim verifikasi'], ['pengelola katalog','pemegang kartu khusus'],
    ['peserta orientasi','penerima sertifikat'], ['anggota koperasi','pengurus unit keuangan'],
    ['pemohon layanan','pengguna mesin antrean'], ['penguji internal','pegawai bersertifikat'],
    ['relawan desa','peserta pelatihan daring'], ['pengurus gudang','anggota tim pemeriksa'],
    ['pemeriksa fasilitas','petugas terdaftar'],
    ['peserta pelatihan','anggota kelompok belajar'],['petugas gudang','pemegang izin akses'],
    ['anggota panitia','pengguna ruang rapat'],['pengelola data','penerima mandat']
  ];
  const tasks = [
    ['Arsip','Barang','Cetak','Data','Entri','Foto'], ['Gudang','Humas','Izin','Jadwal','Katalog','Loket'],
    ['Memo','Nota','Otorisasi','Pajak','Rapat','Surat'], ['Tiket','Unggah','Verifikasi','Wawancara','Audit','Bukti'],
    ['Kas','Terima','Dokumen','Mutasi','Label','Uji'], ['Saring','Bagi','Hitung','Cap','Salin','Kirim'],
    ['Kunci','Atur','Terbit','Buka','Umum','Validasi'], ['Terima','Sisir','Bungkus','Serah','Beri kode','Catat'],
    ['Cetak ulang','Pustaka','Jilid','Distribusi','Simpan','Pindai'],
    ['Rancang','Periksa','Susun','Terbitkan','Arsipkan','Laporkan'],
    ['Ambil','Timbang','Kemas','Kirim','Segel','Terima'],
    ['Daftar','Uji','Validasi','Umumkan','Dokumentasi','Sunting'],
    ['Siapkan','Audit','Telaah','Setujui','Salin','Laporkan']
  ];

  add('Verbal', 'logika-lanjutan', 'Logika dan Penjadwalan Lanjutan', 'Verbal - Silogisme', [
    ['negasi-ada', 'Ingkaran dari “ada setidaknya satu”', 'Negasi dari keberadaan satu anggota membutuhkan ketiadaan semua anggota yang memenuhi dua sifat sekaligus.', '¬∃x(A(x) ∧ B(x)) ⇔ tidak ada irisan antara A dan B.', i => {
      const [a,b] = members[i];
      return answers(`Ingkari pernyataan “Ada setidaknya satu ${a} yang merupakan ${b}.”`,
        `Tidak ada ${a} yang merupakan ${b}.`,
        [`Tidak semua ${a} adalah ${b}.`,`Semua ${a} adalah ${b}.`,`Ada ${a} yang bukan ${b}.`,`Tidak ada ${a} sama sekali.`],
        `Pernyataan semula cukup benar bila ditemukan satu ${a} yang juga ${b}.`,
        `Untuk menyatakan kebalikannya, tidak boleh ada satu pun anggota irisan tersebut. Keberadaan ${a} di luar irisan tidak dilarang.`);
    }],
    ['syarat-hanya-jika', 'Bedakan “jika” dan “hanya jika”', 'Dalam “P hanya jika Q”, Q adalah syarat yang wajib dipenuhi saat P benar. Tulis panah dari P ke Q.', 'P hanya jika Q ⇔ P → Q.', i => {
      const [p,q,r] = statements[i];
      return answers(`Ketentuan: ${p} hanya jika ${q}. Diketahui tidak benar bahwa ${q}. Apa simpulan yang pasti?`,
        `Tidak benar bahwa ${p}.`,
        [`Tetap berlaku bahwa ${p}.`,`Pasti ${r}.`,`Kebenaran “${p}” tidak dapat ditentukan.`,`Ketentuan memastikan ${p} dan ${q}.`],
        `Bentuknya “${p}” → “${q}”. Jika P benar, Q harus benar.`,
        `Fakta menyatakan Q salah. Dengan kontraposisi, P pasti salah.`);
    }],
    ['gagal-implikasi', 'Keadaan yang membantah janji “jika–maka”', 'Cari keadaan yang membuat syarat terpenuhi dan akibatnya gagal. Itulah satu-satunya keadaan yang membantah implikasi.', '¬(P → Q) ⇔ P ∧ ¬Q.', i => {
      const [p,q] = statements[i];
      return answers(`Aturan berbunyi “Jika ${q}, maka ${p}.” Situasi mana yang membuktikan aturan itu gagal?`,
        `Benar bahwa ${q}, tetapi tidak benar bahwa ${p}.`,
        [`Tidak benar bahwa ${q}, dan benar bahwa ${p}.`,`Benar bahwa ${q}, dan benar bahwa ${p}.`,`Tidak benar bahwa ${q} maupun ${p}.`,`Setidaknya satu dari keduanya benar.`],
        `Syarat dalam janji itu adalah “${q}”. Pilih kejadian ketika syarat ini terpenuhi.`,
        `Aturan baru terbantahkan jika dalam keadaan itu akibat “${p}” gagal terjadi.`);
    }],
    ['implikasi-atau', 'Ubah implikasi menjadi pernyataan “atau”', 'Singkirkan hanya satu kombinasi yang dilarang: syarat benar tetapi akibat salah. Bentuk ekuivalen memakai negasi syarat atau akibat.', 'P → Q ⇔ ¬P ∨ Q.', i => {
      const [p,q] = statements[i];
      return answers(`Nyatakan ulang “Jika ${q}, maka ${p}” dalam bentuk “atau” dengan arti setara. Kata “atau” berarti minimal salah satu benar.`,
        `Tidak benar bahwa ${q}, atau benar bahwa ${p}.`,
        [`Benar bahwa ${q}, atau tidak benar bahwa ${p}.`,`Benar bahwa ${q}, atau benar bahwa ${p}.`,`Tidak benar bahwa ${q}, atau tidak benar bahwa ${p}.`,`Benar bahwa ${p} hanya jika ${q}.`],
        `Misalkan P berarti “${q}” dan Q berarti “${p}”. Satu-satunya keadaan terlarang adalah P benar dengan Q salah.`,
        `Pernyataan ¬P atau Q pun salah tepat dalam keadaan terlarang tersebut. Jadi keduanya setara.`);
    }],
    ['jadwal-pasti', 'Cari urutan yang pasti pada beberapa jadwal sah', 'Buat panah ketergantungan. Fakta yang benar pada satu jadwal belum pasti; cari hubungan yang bertahan ketika pekerjaan bebas ditukar.', '', i => {
      const [a,b,c,d,e,f] = tasks[i];
      return answers(`Enam pekerjaan (${a}, ${b}, ${c}, ${d}, ${e}, dan ${f}) memakai slot 1–6, satu pekerjaan tiap slot. ${d} hanya boleh dikerjakan setelah ${b} dan ${c} selesai. ${c} hanya boleh dikerjakan setelah ${a} selesai. ${f} ada di slot 2, sedangkan ${e} dapat ditempatkan di slot tersisa mana pun. Mana yang selalu benar?`,
        `${a} dilakukan sebelum ${d}.`,
        [`${b} selalu sebelum ${c}.`,`${e} selalu setelah ${d}.`,`${d} selalu menempati slot terakhir.`,`${a} selalu menempati slot pertama.`],
        `Aturan memberi rantai ${a} → ${c} → ${d}, sehingga ${a} wajib lebih dulu dari ${d}.`,
        `Jadwal ${a}, ${f}, ${c}, ${b}, ${d}, ${e} dan ${b}, ${f}, ${a}, ${e}, ${c}, ${d} sama-sama sah. Posisi atau urutan lain dalam opsi berubah di antara kedua jadwal.`);
    }, 'Verbal - Penalaran Analitis']
  ]);
})();
