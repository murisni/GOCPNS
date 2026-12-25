/* Latihan orisinal TA 2026. Cakupan mengikuti KepmenPANRB 674/2026 Lampiran I F.
   Soal dipakai pengukuran mandiri. Frekuensi topik di setiap paket diatur oleh progress-tools. */
(() => {
  const source = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=15';
  function register(category, rows) {
    const tkp = category === 'TKP';
    const questions = rows.map(([sub, q, input, explanation, visual], i) => {
      const offset = [2,4,1,0,3][i % 5];
      const shift = options => options.slice(offset).concat(options.slice(0,offset));
      const options = shift(tkp ? input.map(([text]) => text) : input);
      const scores = shift(tkp ? [5,4,3,2,1] : [5,0,0,0,0]);
      return {
        id: 'SKD-' + category + '-CAD26-' + String(i + 1).padStart(3,'0'),
        category, examType: 'SKD', sub, q, options, scores, ans: scores.indexOf(5),
        explanation: tkp ? input.map(([,why], index)=>'Skor ' + (5-index) + ' — ' + why).join('\n') : explanation,
        ...(tkp ? { reasons: shift(input.map(([,why]) => why)), scoreContrast: explanation } : {}),
        source, level:'HOTS', measureOnly:true, reserve2026:true, ...visual
      };
    });
    window.registerCPNSQuestions({ bucket: 'SKD_' + category, packId: 'cadangan-skd-2026-' + category, questions });
  }
  const service = 'Pelayanan Publik', team = 'Jejaring Kerja', culture = 'Sosial Budaya';
  const digital = 'Adaptasi Teknologi Informasi', work = 'Profesionalisme', peace = 'Anti Radikalisme';
  register('TKP',[
    [service,'Dua puluh warga telah mendapat nomor antrean ketika pencetak bukti penerimaan rusak. SOP mengizinkan bukti manual bernomor dan mewajibkan rekonsiliasi di akhir giliran. Atasan sedang menangani gangguan di gedung lain. Sebagai petugas loket, bagaimana Anda menjaga layanan dan jejak berkas?',[
      ['Pakai bukti manual bernomor sesuai urutan, jelaskan kepada warga, lalu cocokkan buku dan sistem saat serah terima.','Pelayanan berlanjut dengan bukti sah dan status berkas dipastikan sebelum giliran berpindah.'],
      ['Lanjutkan antrean dengan bukti manual bernomor, lalu kirim daftar nomor kepada petugas giliran berikutnya untuk dicocokkan.','Warga menerima bukti, tetapi rekonsiliasi yang harus tuntas pada giliran Anda belum dilakukan.'],
      ['Periksa berkas dan catat urutan warga, lalu tunggu pencetak pulih sebelum menerbitkan bukti apa pun.','Urutan terjaga. Penundaan bukti membuat layanan yang bisa selesai hari ini tetap menggantung.'],
      ['Hubungi atasan untuk meminta persetujuan baru, sambil meminta warga tetap menunggu panggilan dari loket.','Kanal koordinasi benar, tetapi SOP telah memberi cara sah untuk melanjutkan layanan.'],
      ['Terima semua berkas dan tulis nomor antrean pada map tanpa menerbitkan bukti penerimaan kepada warga.','Tidak ada bukti resmi yang dapat dipakai warga untuk melacak berkas.']
    ],'Rekonsiliasi pada giliran yang sama merupakan syarat SOP. Mengirim daftar ke petugas berikutnya hanya memindahkan pekerjaan itu.'],
    [service,'Situs layanan menampilkan status “belum lengkap” untuk 14 permohonan yang sebenarnya sudah diverifikasi. Nasabah meminta kepastian karena berkas diperlukan besok. Anda boleh membaca log verifikasi dan membuat tiket koreksi. Unit aplikasi berwenang mengubah status. Tindakan terbaik apa?',[
      ['Cek log, buat tiket koreksi berisi ID permohonan, dan beri warga nomor tiket serta waktu pembaruan.','Petugas menyampaikan keadaan yang bisa ia pastikan dan membuat tindak lanjut terlacak tanpa mengubah status di luar wewenangnya.'],
      ['Cek log, jelaskan penyebab selisih kepada warga, lalu teruskan hasil cek lewat surat elektronik ke unit aplikasi.','Koreksi sudah diminta, tetapi warga kehilangan nomor rujukan dan batas waktu untuk menindaklanjuti.'],
      ['Berikan waktu pemrosesan normal dan arahkan warga membuka situs lagi besok sambil menunggu koreksi terjadwal.','Informasi masih umum padahal ketidaksesuaian spesifik dapat dicatat hari ini.'],
      ['Buat tiket umum tentang gangguan tanpa mencocokkan permohonan satu per satu agar unit aplikasi memeriksanya.','Gangguan tercatat, tetapi tiket belum memuat identitas berkas yang diperlukan untuk koreksi tepat sasaran.'],
      ['Sampaikan status sudah disetujui berdasarkan log dan minta warga mengabaikan tampilan situs sampai akhir pekan.','Pernyataan persetujuan mendahului koreksi dan dapat menyesatkan warga dalam mengurus tenggat.']
    ],'Opsi terbaik menggabungkan verifikasi, tiket yang bisa ditelusuri, dan waktu pembaruan yang dapat ditagih warga.'],
    [service,'Kanal antrean daring penuh. Pemohon dengan keterbatasan pendengaran meminta bantuan agar dapat mendaftar tanpa telepon. SOP menyediakan formulir teks aksesibel dengan kuota yang sama dan memungkinkan petugas menguji format bersama pemohon. Konfirmasi jadwal hanya dikirim setelah pendaftaran tercatat. Apa tindakan Anda?',[
      ['Tanyakan cara komunikasi yang ia pilih, dampingi pendaftaran melalui formulir teks, dan pastikan nomor antrean diterima.','Pilihan bantuan menghormati pemohon dan memastikan peserta memperoleh hasil layanan di kuota yang sama.'],
      ['Tawarkan formulir teks dan tulis petunjuk dengan jelas, lalu minta pemohon menghubungi loket bila belum mendapat nomor.','Akses disediakan, tetapi keberhasilan pendaftaran masih bergantung pada pemohon kembali melapor.'],
      ['Minta persetujuan pemohon untuk dibantu anggota keluarga yang dapat menelepon, lalu jelaskan jam layanan telepon.','Persetujuan dihormati, tetapi pilihan yang tersedia masih membuat pemohon bergantung pada orang lain.'],
      ['Berikan nomor khusus di luar kuota agar pemohon tetap bisa hadir, lalu catat alasannya di buku loket.','Kemudahan yang diberikan menyimpang dari aturan kuota meski ada kanal resmi yang aksesibel.'],
      ['Sarankan pemohon mencari jadwal selain yang penuh, karena komunikasi tertulis dianggap memperlambat petugas lain.','Hambatan akses dibiarkan dan dibebankan kepada pemohon.']
    ],'Langkah tambahan pada skor 5 adalah memastikan formulir berhasil menghasilkan nomor antrean melalui kanal yang aksesibel.'],
    [service,'Satu izin usaha melewati standar waktu karena perpindahan berkas antarunit. Log menunjukkan verifikasi teknis telah selesai, namun status belum diterima loket. Sebagai petugas loket Anda boleh membuka tiket, memberi estimasi sesuai standar, dan meminta penanggung jawab perbaikan. Pilihan terbaik apa?',[
      ['Akui keterlambatan, cek status teknis, buka tiket dengan penanggung jawab, dan beri waktu menghubungi warga lagi.','Warga memperoleh kepastian tindakan sementara masalah internal tetap ditangani unit berwenang.'],
      ['Minta maaf dan teruskan kasus kepada penanggung jawab dengan bukti dari log, lalu tunggu jawabannya.','Penyebab internal ditangani, tetapi warga belum diberi cara melacak kasus atau waktu pembaruan.'],
      ['Jelaskan tahapan yang tersendat dan standar waktu normal, lalu sarankan warga mengecek status pada portal.','Ada transparansi, tetapi tidak ada tindakan internal untuk memindahkan berkas yang macet.'],
      ['Minta warga menyerahkan kembali seluruh dokumen agar permohonan dapat diteruskan dari tahap awal.','Warga menanggung kegagalan internal dan berkas berpotensi tercatat ganda.'],
      ['Terbitkan keluaran sementara dari loket agar warga memegang bukti izin sembari menunggu unit teknis.','Loket melampaui kewenangannya dengan memberikan keluaran yang menyerupai izin.']
    ],'Skor 5 mencakup dua hal yang berbeda. Memperbaiki hambatan di dalam kantor dan memberi warga pembaruan yang dapat ditagih.'],
    [service,'Listrik padam saat pembagian bantuan. Ada daftar penerima tercetak, tetapi tiga warga muncul dengan nama serupa. SOP mengizinkan bagian yang cocok diproses manual dan mewajibkan verifikasi identitas ganda untuk nama serupa. Daftar asli memuat nomor kependudukan yang tidak boleh diumumkan. Apa yang Anda lakukan?',[
      ['Layani data yang cocok, verifikasi nama serupa secara privat, dan catat transaksi manual untuk rekonsiliasi.','Petugas menjaga kelancaran untuk kasus jelas sekaligus mencegah salah salur dan kebocoran data.'],
      ['Layani data yang cocok, simpan catatan manual, dan jadwalkan kembali tiga warga ketika sistem pulih.','Pembayaran yang jelas aman, tetapi prosedur verifikasi privat yang dapat dipakai sekarang dilewatkan.'],
      ['Hentikan penyerahan dan umumkan antrean akan diteruskan setelah layanan elektronik kembali normal.','Risiko salah salur terkendali tetapi penundaan juga mengenai penerima yang telah lolos pemeriksaan.'],
      ['Minta penerima bernama serupa menyebutkan identitas di hadapan antrean agar petugas dapat mencocokkan daftar.','Verifikasi mungkin berhasil dengan mengungkap data pribadi kepada pihak yang tidak berkepentingan.'],
      ['Bagikan bantuan kepada semua yang membawa tanda antrean, lalu perbaiki selisih setelah sistem pulih.','Tanda antrean tidak membuktikan kelayakan penerima dan dapat menimbulkan salah salur.']
    ],'Skor 5 menuntaskan verifikasi khusus secara privat saat kanal manual tersedia.'],
    [service,'Sebuah klinik pendaftaran penuh. Jalur prioritas tersedia untuk kasus dengan kriteria triase tertentu. Seorang pengunjung meminta diproses lebih dulu karena harus mengejar kendaraan pulang. Anda tidak berwenang menentukan triase. Tersedia slot sore dan kanal penjadwalan ulang. Apa respons terbaik?',[
      ['Cek apakah ia perlu dirujuk ke petugas triase, jelaskan urutan, lalu tawarkan slot yang dapat ia pilih.','Kebutuhan medis dinilai petugas berwenang dan kendala waktu ditangani melalui opsi sah.'],
      ['Jelaskan kriteria jalur prioritas dan tawarkan penjadwalan ulang tanpa memeriksa apakah perlu dirujuk ke triase.','Aturan antrean dihormati, tetapi kemungkinan kebutuhan yang berhak diprioritaskan belum diperiksa.'],
      ['Minta pengunjung tetap duduk dan berikan nomor pengaduan untuk menyampaikan kendala perjalanan.','Ada kanal yang benar, tetapi persoalan praktis dapat ditangani melalui slot alternatif saat itu.'],
      ['Tawarkan tukar posisi dengan peserta lain yang setuju, lalu catat perubahan urutan pada buku loket.','Persetujuan individu belum menjamin perubahan urutan sesuai sistem triase dan aturan layanan.'],
      ['Berikan nomor cadangan atas pertimbangan pribadi karena alasan perjalanan dianggap cukup mendesak.','Petugas memakai kriteria yang berada di luar kewenangannya dan mengabaikan keadilan antrean.']
    ],'Opsi terbaik memeriksa kebutuhan rujukan triase dan menawarkan solusi yang masih sesuai aturan antrean.'],
    [service,'Setelah tarif baru berlaku, loket mengutip angka lama pada papan informasi, sementara sistem menghitung tarif baru. Anda diberi wewenang menghentikan papan yang keliru dan meminta bendahara meninjau transaksi. Dua warga sudah membayar dan meminta selisihnya dikembalikan. Bagaimana bertindak?',[
      ['Tarik informasi lama, bantu kedua warga mengajukan verifikasi bukti bayar, dan beri kanal tindak lanjut bendahara.','Sumber kesalahan dibereskan dan proses pengembalian dapat ditentukan pihak berwenang berdasarkan bukti.'],
      ['Perbaiki papan tarif dan serahkan salinan bukti bayar kepada bendahara dengan permintaan peninjauan.','Koreksi internal dilakukan, tetapi warga belum memperoleh informasi pelacakan permohonan.'],
      ['Terangkan tarif yang berlaku lalu terima keluhan warga melalui buku saran sesuai urutan antrean.','Tarif dijelaskan, tetapi papan keliru masih dapat menyesatkan warga dan pengembalian belum diproses.'],
      ['Berikan potongan senilai selisih melalui transaksi layanan berikutnya setelah mencatat nama keduanya.','Potongan transaksi melewati prosedur koreksi penerimaan dan bisa menghasilkan catatan yang salah.'],
      ['Pakai tarif lama selama hari ini agar seluruh warga mendapat perlakuan yang dirasa sama di loket.','Keadilan tidak dicapai dengan terus menggunakan informasi tarif yang diketahui keliru.']
    ],'Pemulihan layanan mencakup pencegahan kesalahan selanjutnya dan kejelasan bagi warga yang terkena dampak.'],
    [service,'Petugas membawa berkas sensitif ke loket terbuka saat seorang pemohon membantah hasil verifikasi. SOP mengizinkan pemeriksaan bersama di ruang konsultasi, mewajibkan pencatatan keberatan, dan memberi batas jawaban dua hari kerja. Pilihan terbaik?',[
      ['Ajak pemeriksaan di ruang konsultasi, catat substansi keberatan, dan beri bukti serta tenggat tanggapan.','Kerahasiaan terjaga, warga didengar dan keberatan bisa ditindaklanjuti sesuai standar.'],
      ['Ajak ke ruang konsultasi, telaah berkas bersama, lalu langsung kirim temuan kepada verifikator.','Kerahasiaan dan tindak lanjut dijaga, tetapi jalur keberatan resmi beserta batas tanggapannya belum diberikan.'],
      ['Tanyakan masalah secara umum, berikan formulir keberatan, dan minta warga mengisi sendiri setelah pulang.','Tersedia jalur keberatan tetapi pemeriksaan berkas yang bisa memperjelas masalah belum dimanfaatkan.'],
      ['Tetap di loket dan tunjukkan bagian berkas yang dipermasalahkan agar antrean tidak terhenti.','Tujuan efisiensi mengabaikan ruang konsultasi untuk melindungi informasi sensitif.'],
      ['Minta pemohon menerima hasil dahulu agar berkas selesai, kemudian kembali dengan permohonan baru jika tidak setuju.','Hak keberatan atas berkas yang sama tidak diberikan.']
    ],'Pencatatan, bukti keberatan, dan tenggat adalah pembeda antara memberi penjelasan dan benar-benar menangani keberatan.'],
    [service,'Pembaruan alamat penerima layanan tertahan karena lampiran dari unit arsip salah versi. Warga sudah dua kali datang dengan dokumen yang benar. SOP mengizinkan petugas loket meminta konfirmasi arsip melalui kanal internal, tetapi keputusan verifikasi tetap milik unit arsip. Apa respons terbaik?',[
      ['Minta konfirmasi versi melalui kanal resmi, catat kendala dan nomor kasus, lalu beri warga waktu pembaruan.','Pemohon tidak mengulang pekerjaan dan unit yang berwenang tetap menetapkan versi dokumen yang sah.'],
      ['Koordinasikan versi lampiran dengan unit arsip dan minta warga menunggu hasil verifikasi melalui portal.','Koordinasi tepat, tetapi warga belum memperoleh nomor kasus dan waktu yang jelas.'],
      ['Jelaskan bahwa versi lampiran berbeda dan bantu warga menyiapkan kembali format sesuai daftar persyaratan.','Penjelasan akurat, tetapi meminta pekerjaan ulang karena kesalahan internal membebani warga.'],
      ['Unggah ulang dokumen sendiri ke kolom persetujuan arsip agar layanan selesai tanpa menunggu konfirmasi.','Petugas loket mengambil alih keputusan verifikasi yang bukan kewenangannya.'],
      ['Tahan seluruh perubahan alamat sampai ada instruksi tahunan tentang penggunaan versi lampiran.','Penanganan tertunda meski sudah tersedia jalur konfirmasi kasus.']
    ],'Nomor kasus dan waktu pembaruan membuat hasil koordinasi bisa ditelusuri oleh warga.'],
    [service,'Aplikasi pendaftaran memblokir pemohon ketika dokumen berukuran lebih dari batas unggahan. Dalam dua jam banyak aduan masuk. Ada kanal bantuan kompresi yang diizinkan SOP serta formulir alternatif yang harus dicatat dengan ID yang sama. Anda tidak boleh menerima dokumen melalui akun pribadi. Apa tindakan terbaik?',[
      ['Berikan bantuan resmi, pakai formulir alternatif bila dibutuhkan, dan pastikan ID pendaftaran tetap sama.','Pemohon mendapat alternatif sah dengan jejak berkas tunggal dan tanpa memakai akun pribadi.'],
      ['Berikan bantuan kompresi resmi lalu minta pemohon mencoba lagi dan menghubungi loket bila hambatan berulang.','Bantuan awal layak, tetapi jalur alternatif untuk kasus yang masih gagal belum ditawarkan.'],
      ['Umumkan batas ukuran dan minta unit aplikasi memperbaiki petunjuk pada halaman depan.','Informasi membaik, tetapi pemohon yang sudah terhambat belum ditolong menuntaskan pendaftaran.'],
      ['Arahkan pemohon mengunggah melalui akun keluarga selama nama di dokumen tetap sama dengan pemohon.','Identitas akun dan jejak dokumen dapat terpisah, berlawanan dengan syarat pencatatan per pemohon.'],
      ['Kumpulkan lampiran lewat akun pesan pribadi untuk sementara dan unggah memakaikan satu akun petugas.','Kanal tidak sah membuka risiko kehilangan kontrol atas dokumen pribadi dan jejak permohonan.']
    ],'Skor 5 menyiapkan jalur sah bila bantuan kompresi belum cukup dan menjaga satu identitas permohonan.'],
    [service,'Aduan pencairan belanja diterima melalui loket. Setengah aduan sebenarnya tertuju ke kantor lain yang sudah punya kanal rujukan. SOP Anda mewajibkan mencatat aduan sebelum mengarahkan pemohon dan memastikan penerima rujukan mengakui serah terima. Pilihan paling tepat?',[
      ['Catat aduan, rujuk melalui kanal resmi, lalu konfirmasi penerimaan dan sampaikan nomor rujukan kepada pemohon.','Rujukan terpantau sampai unit tujuan menerima aduan sehingga pemohon tahu kelanjutannya.'],
      ['Catat aduan dan arahkan pemohon ke kantor tujuan dengan memberikan alamat serta nomor kontaknya.','Aduan tercatat, tetapi pemohon masih harus memastikan sendiri bahwa kantor tujuan menerima rujukan.'],
      ['Sortir aduan yang bukan kewenangan loket lalu minta kantor tujuan meninjau daftar pada rapat pekan depan.','Ada koordinasi internal, tetapi aduan tertunda dan status setiap pemohon tidak jelas.'],
      ['Berikan petunjuk kanal kantor tujuan sebelum mencatat aduan agar nomor keluhan tidak tercatat ganda.','Melewatkan pencatatan yang diperlukan untuk menelusuri rujukan.'],
      ['Tutup aduan karena kantor tidak berwenang serta sarankan pemohon mengulang pengajuan dari awal.','Warga kehilangan bantuan peralihan yang diatur dalam prosedur.']
    ],'Skor 5 memastikan kantor tujuan mengakui serah terima. Memberikan alamat saja masih membebankan perpindahan kepada pemohon.'],
    [service,'Di hari terakhir pendaftaran, warga menerima dua pengumuman berbeda tentang waktu penutupan. Bukti resmi menunjukkan tenggat yang lebih lambat, tetapi halaman kantor belum diperbarui. Anda mengurus layanan informasi dan pengajuan tetap diperiksa tim verifikasi. Apa respons terbaik?',[
      ['Cocokkan pengumuman resmi, beri pembaruan di seluruh kanal, dan arahkan pengajuan terdampak untuk verifikasi.','Informasi resmi dibuat konsisten dan pengajuan terdampak tetap diperiksa tanpa menjanjikan hasil.'],
      ['Betulkan halaman kantor dan jawab pemohon yang menghubungi loket sesuai tenggat yang sudah diverifikasi.','Halaman utama benar, tetapi pesan lama di kanal lain masih dapat membuat warga melewatkan kesempatan.'],
      ['Minta verifikator menghubungi pemohon yang bertanya dan biarkan dua informasi tampil hingga ada pengumuman lanjutan.','Pemohon aktif dapat terbantu, namun sumber kebingungan tetap ada.'],
      ['Gunakan tenggat yang lebih awal sebagai batas operasional agar unit verifikasi sempat menerima semua berkas.','Pemohon kehilangan waktu resmi pendaftaran akibat ketentuan internal yang berbeda.'],
      ['Terima semua berkas setelah dua tenggat karena warga bisa saja membaca informasi yang berbeda.','Petugas informasi tidak berwenang membuat perpanjangan tanpa keputusan resmi.']
    ],'Pembaruan semua kanal mencegah kerugian juga pada warga yang belum sempat bertanya.'],
    [team,'Tim pengaduan menghitung kasus berdasarkan tiket masuk. Unit teknis menghitung berdasarkan gangguan unik. Selisih akan dipakai untuk menilai kinerja bulanan. Kedua angka dibutuhkan, tetapi pimpinan meminta satu tabel untuk rapat besok. Apa yang sebaiknya dilakukan?',[
      ['Samakan periode, pasangkan tiket dengan gangguan bersama kedua unit, lalu sajikan kedua ukuran beserta definisinya.','Definisi yang berbeda dipertahankan dan angka dapat direkonsiliasi bersama.'],
      ['Sepakati dua ukuran dengan kedua unit dan masukkan keduanya ke dalam tabel dengan catatan definisi.','Perbedaan definisi jelas, tetapi hubungan tiket dengan gangguan belum diperiksa sehingga selisih belum terjelaskan.'],
      ['Gunakan angka tiket sebagai indikator utama karena paling rinci dan sebut angka gangguan sebagai data tambahan.','Laporan bisa dipakai tetapi satu angka diberi prioritas tanpa persetujuan fungsi pengguna data.'],
      ['Kirim angka masing-masing ke pimpinan secara terpisah agar kedua unit bertanggung jawab terhadap datanya.','Akuntabilitas sumber terjaga tetapi pengguna harus menyelesaikan sendiri perbedaan definisi.'],
      ['Gunakan rata-rata kedua angka sebagai angka rapat dan lakukan koreksi pada laporan bulanan berikutnya.','Merata-ratakan ukuran yang berbeda menciptakan angka tanpa makna operasional.']
    ],'Skor 5 menambah rekonsiliasi data sumber bersama. Ini memberi dasar untuk menjelaskan selisih kepada pimpinan.'],
    [team,'Inspektorat dan unit program butuh data keluhan serupa. Tim program boleh melihat ringkasan, sedangkan inspektorat punya izin mengakses identitas saat pemeriksaan. Seluruh akses harus tercatat. Ada tenggat besok pagi. Langkah terbaik apa?',[
      ['Sepakati kolom dan tujuan, buat dua keluaran sesuai akses, lalu tunjuk penanggung jawab penyelarasan data.','Data dibagikan sesuai tujuan dan peran serta tetap punya penanggung jawab untuk selisih versi.'],
      ['Siapkan ringkasan untuk program dan keluaran lengkap bagi inspektorat lewat jalur tercatat.','Kontrol akses terpenuhi, tetapi koordinasi definisi dan perubahan data masih perlu disepakati.'],
      ['Sediakan satu ringkasan anonim untuk semua pihak agar tenggat terpenuhi dan perubahan format bisa dibicarakan nanti.','Data sensitif aman, tetapi kebutuhan verifikasi inspektorat sesuai mandat belum ditangani.'],
      ['Berikan file lengkap kepada ketua kedua unit dan minta masing-masing menghapus kolom yang tidak diperlukan.','Penghapusan dilakukan setelah data telanjur diterima pihak yang tidak berhak.'],
      ['Minta setiap unit menarik data sendiri dari sumber masing-masing agar tidak ada pemindahan data antarunit.','Risiko perbedaan data tetap ada dan tujuan kolaborasi tidak ditangani.']
    ],'Pembeda utamanya adalah kesepakatan definisi dan kepemilikan perubahan, di samping pemisahan akses.'],
    [team,'Dua unit menerima permintaan lintas instansi. Unit A dapat mengirim data dalam dua hari, sedangkan unit B butuh lima hari untuk validasi. Tenggat resmi tiga hari dan pemberi tugas menerima laporan bertahap. Apa cara koordinasi terbaik?',[
      ['Sepakati keluaran tahap pertama, tetapkan pemilik tiap bagian dan jadwal validasi, lalu beri pemberi tugas pembaruan.','Pekerjaan terbagi jelas, tenggat tetap terjaga dan data susulan dijanjikan secara realistis.'],
      ['Kirim bagian yang valid pada tenggat dan sebut bagian lainnya menyusul setelah validasi selesai.','Pengiriman bertahap diizinkan, tetapi jadwal dan siapa yang menangani susulan belum dipastikan.'],
      ['Tunggu semua data valid dan sampaikan satu laporan utuh setelah unit B selesai melakukan pemeriksaan.','Mutu data terjaga, tetapi tenggat dapat dipenuhi secara bertahap sesuai arahan.'],
      ['Bantu unit B menyusun angka sementara dan kirim bagian tersebut bersama data A dengan penanda internal.','Pemilik data belum menyetujui angka yang berpotensi dibaca sebagai kesimpulan laporan.'],
      ['Minta pemberi tugas memilih salah satu unit agar tidak timbul tanggung jawab ganda saat penyampaian data.','Memutus peran unit lain meski kontribusi keduanya diperlukan.']
    ],'Skor 5 mengikat siapa mengerjakan setiap bagian dan tanggal susulan yang disepakati.'],
    [culture,'Rapat konsultasi warga dijadwalkan pada waktu yang bertepatan dengan kegiatan komunitas setempat. Surat undangan sudah terbit dan keputusan belum harus disahkan hari itu. Dua kelompok sulit hadir, tetapi hasil rapat mempengaruhi layanan mereka. Apa yang sebaiknya dilakukan?',[
      ['Bahas kendala bersama perwakilan, buka sesi alternatif dengan hak masukan yang sama, dan satukan catatan keputusan.','Kelompok terdampak tetap memiliki kesempatan yang setara dan masukan dari semua sesi masuk keputusan.'],
      ['Pertahankan rapat dan sediakan formulir masukan susulan sebelum keputusan diumumkan.','Ada akses tambahan, tetapi kualitas partisipasi dapat berbeda bagi peserta yang perlu berdialog.'],
      ['Tunda rapat dan minta setiap kelompok menyepakati satu jadwal baru setelah semua kegiatan selesai.','Kesempatan diperhatikan, namun proses bisa tertunda meski ada opsi sesi alternatif.'],
      ['Minta peserta yang hadir menyampaikan pendapat kelompok yang berhalangan tanpa menghubungi kelompok tersebut.','Pandangan kelompok yang belum dimintai persetujuan tidak dapat diwakili dengan andal.'],
      ['Lanjutkan rapat dan catat ketidakhadiran kelompok sebagai persetujuan atas keputusan yang diambil.','Ketidakhadiran diperlakukan sebagai persetujuan tanpa bukti.']
    ],'Skor 5 membuat alternatif yang setara dan menyatukan masukan itu sebelum keputusan.'],
    [culture,'Dalam diskusi publik, peserta baru susah mengikuti singkatan yang dipakai kelompok lama. Moderator melihat peserta tersebut berkali-kali meminta arti istilah. Agenda punya waktu cukup, dan catatan rapat akan digunakan semua peserta. Bagaimana bertindak?',[
      ['Sepakati penggunaan bahasa sederhana, cek pemahaman seluruh peserta, dan berikan giliran menanggapi sebelum keputusan.','Peserta dapat memahami isi sekaligus ikut mempengaruhi keputusan tanpa dipermalukan.'],
      ['Jelaskan singkatan yang belum dipahami dan bagikan glosarium ringkas kepada seluruh peserta.','Pemahaman dibantu, tetapi kesempatan menanggapi keputusan belum dipastikan.'],
      ['Tunjuk seorang peserta lama untuk menjelaskan singkatan kepada peserta baru sesudah diskusi.','Ada dukungan, tetapi datang setelah pembahasan dan mungkin terlambat mempengaruhi keputusan.'],
      ['Minta peserta baru membaca dokumen pengantar dahulu agar diskusi utama dapat berjalan sesuai kebiasaan.','Beban adaptasi ada pada peserta baru meski moderator bisa menyesuaikan cara komunikasi.'],
      ['Simpulkan diamnya peserta baru sebagai tanda sudah memahami penjelasan dan segera lanjut ke pemungutan suara.','Diamnya peserta tidak membuktikan pemahaman atau persetujuan.']
    ],'Skor 5 memastikan kesempatan berpendapat setelah hambatan bahasa dikurangi.'],
    [culture,'Seorang rekan membuat lelucon tentang logat pemohon. Pemohon tampak tidak nyaman, tetapi masih membutuhkan layanan. Anda memimpin giliran dan aturan kerja mewajibkan catatan kejadian bila perilaku memengaruhi kualitas layanan. Apa tindakan terbaik?',[
      ['Hentikan lelucon, lanjutkan layanan dengan hormat, lalu bicarakan perilaku dan catat kejadian sesuai prosedur.','Dampak langsung dihentikan, hak warga dipulihkan, dan penanganan internal dapat ditelusuri.'],
      ['Alihkan percakapan secara halus, bantu pemohon hingga selesai, lalu tegur rekan secara pribadi.','Layanan diselamatkan dan perilaku dibahas, tetapi catatan yang diwajibkan tidak dibuat.'],
      ['Minta rekan meminta maaf saat itu dan pindahkan pemohon ke petugas lain tanpa meninjau kejadian.','Ada langkah mengurangi ketegangan tetapi tindak lanjut atas perilaku belum jelas.'],
      ['Catat masalah bila pemohon menyampaikan aduan resmi dan biarkan layanan berjalan dengan petugas awal.','Respons terlambat dan warga harus mengurus aduan sebelum perilaku ditangani.'],
      ['Sebut lelucon sebagai cara mencairkan suasana dan bantu pemohon menyelesaikan layanan secepat mungkin.','Mengabaikan dampak diskriminatif meski berkas selesai.']
    ],'Catatan dan penanganan yang sesuai prosedur membantu mencegah kejadian berulang.'],
    [digital,'Sistem deteksi duplikasi menandai 37 permohonan bantuan. Uji awal menemukan beberapa tanda salah karena alamat rumah susun sama. SOP meminta petugas memverifikasi identitas dengan data minimal dan mencatat pengesampingan keputusan sistem. Bagaimana memilih tindak lanjut?',[
      ['Periksa ID seperlunya, pisahkan tanda salah dari yang perlu ditelusuri, dan catat alasan setiap pengesampingan.','Keluaran otomatis diverifikasi dan keputusan koreksi dapat diperiksa kembali dengan data minimal.'],
      ['Periksa ID dan proses yang terbukti berbeda, lalu sampaikan jumlah tanda salah kepada pengelola aplikasi.','Kesalahan diperbaiki, tetapi alasan koreksi per kasus belum cukup terlacak.'],
      ['Tahan semua kasus terindikasi dan minta pengelola memperbaiki aturan pencocokan alamat sebelum layanan lanjut.','Risiko pembayaran ganda ditahan, tetapi warga yang sah tidak memperoleh verifikasi manual yang tersedia.'],
      ['Minta semua pemohon menyertakan data keluarga tambahan agar duplikasi mudah dipastikan oleh petugas.','Permintaan data lebih luas daripada kebutuhan pemeriksaan yang diizinkan.'],
      ['Matikan deteksi untuk seluruh hunian bertingkat dan terima hasil pendaftaran tanpa pemeriksaan lanjutan.','Kontrol dibuang pada kelompok yang tetap mungkin memuat duplikasi nyata.']
    ],'Skor 5 menambah alasan koreksi per permohonan, sehingga keputusan manusia atas keluaran sistem dapat diaudit.'],
    [digital,'Tim ingin memakai alat transkripsi untuk rapat berisi data pribadi. Lisensi instansi menyediakan transkripsi lokal, tetapi beberapa pegawai terbiasa dengan layanan publik yang menyimpan rekaman. Aturan hanya mengizinkan hasil transkripsi yang relevan dan membuat peserta tahu penggunaan rekaman. Tindakan Anda?',[
      ['Pakai transkripsi instansi, beri tahu peserta, batasi catatan yang disimpan, dan atur akses serta masa simpan.','Perekaman transparan dan data dikelola sesuai tujuan serta pembatasan akses.'],
      ['Pakai alat instansi dan beri tahu peserta, lalu simpan catatan di folder tim untuk keperluan arsip.','Platform tepat dan peserta diberi informasi, tetapi akses dan retensi belum dibatasi dengan jelas.'],
      ['Catat manual bagian penting saja dan kirim laporan ringkas tanpa menyepakati siapa yang boleh melihatnya.','Paparan audio dikurangi meski penyebaran catatan sensitif tetap perlu dikelola.'],
      ['Minta satu pegawai memakai layanan publik dengan akun kantor lalu menghapus rekaman setelah transkripsi jadi.','Penghapusan lokal tidak memastikan penyedia berhenti menyimpan atau memproses audio.'],
      ['Biarkan peserta memilih alat pribadi masing-masing selama tidak membagikan rekaman di luar grup kantor.','Instansi kehilangan kendali atas banyak salinan dan pengaturan akses.']
    ],'Pemilihan alat resmi masih perlu diikuti pembatasan pihak yang boleh mengakses dan lama penyimpanan.'],
    [digital,'Aplikasi persetujuan baru memberi semua penyelia akses untuk melihat dan mengubah data lintas wilayah. Penutupan akses total akan menghentikan layanan. Tersedia peran baca saja dan petugas cadangan yang telah ditunjuk. Bagaimana merespons?',[
      ['Kembalikan akses sesuai wilayah, aktifkan peran cadangan yang sah, dan tinjau log perubahan sejak peluncuran.','Layanan berlanjut, akses dibatasi dan potensi perubahan masa lalu diperiksa.'],
      ['Batasi akses penyelia sesuai wilayah dan aktifkan peran cadangan agar permohonan berjalan.','Paparan baru dikurangi, tetapi penggunaan akses yang telanjur terbuka belum ditelusuri.'],
      ['Alihkan seluruh penyelia ke baca saja sampai rapat evaluasi, lalu catat transaksi yang sementara tertahan.','Mengurangi risiko perubahan tetapi layanan terhenti meski otorisasi cadangan tersedia.'],
      ['Minta penyelia berjanji tidak mengubah data wilayah lain sampai pengaturan aplikasi diperbaiki.','Pengingat perilaku tidak membatasi kewenangan sistem yang keliru.'],
      ['Tetapkan semua penyelia tetap bisa mengubah data dan andalkan persetujuan tertulis bagi perubahan lintas wilayah.','Akses tetap lebih luas dari kebutuhan dan persetujuan di luar sistem sulit dilacak.']
    ],'Skor 5 memeriksa apa yang terjadi selama akses terlalu luas, selain membatasi perubahan berikutnya.'],
    [work,'Dua laporan penting tenggat hari ini. Atasan meminta revisi laporannya dan Anda tetap bertanggung jawab atas laporan layanan warga. Masing-masing membutuhkan dua jam, sementara waktu tersisa dua setengah jam. Revisi dapat dibagi menjadi bagian teknis dan bagian pengesahan atasan. Apa yang Anda lakukan?',[
      ['Sampaikan waktu dan dampak, sepakati prioritas, lalu tawarkan bantuan teknis dengan pengesahan tetap oleh atasan.','Prioritas diputuskan dengan informasi cukup dan batas kewenangan pengesahan dijaga.'],
      ['Jelaskan benturan tenggat dan sarankan rekan lain menangani revisi teknis apabila tersedia.','Ada pilihan praktis, tetapi tanggung jawab dan prioritas dua laporan masih belum disepakati.'],
      ['Tuntaskan laporan warga, kemudian mulai revisi jika waktu tersisa dan informasikan sisa pekerjaan lewat pesan.','Tanggung jawab utama dijaga, tetapi atasan terlambat memperoleh informasi untuk menetapkan prioritas.'],
      ['Penuhi permintaan atasan dahulu, lalu minta petugas pengganti meneruskan laporan warga tanpa serah terima data.','Risiko mutu dan keterlambatan berpindah kepada rekan tanpa koordinasi.'],
      ['Selesaikan revisi sekaligus mengesahkan isinya atas nama atasan supaya dua laporan dapat langsung diproses.','Pengesahan melampaui kewenangan dan menghapus akuntabilitas pihak yang berwenang.']
    ],'Bantuan teknis sah ketika prioritas dan batas tugas disepakati. Pengesahan tetap tanggung jawab atasan.'],
    [work,'Angka capaian sudah diumumkan di rapat internal. Anda baru menemukan kategori yang terhitung dua kali, sehingga kenaikan 11% seharusnya 6%. Pimpinan meminta angka malam ini dan belum mengirim publikasi. Bagaimana bertindak?',[
      ['Verifikasi hitungan, beri pimpinan angka terkoreksi dan dampaknya, lalu simpan perubahan sebagai revisi terlacak.','Keputusan memakai angka yang benar dan asal koreksi dapat ditelusuri.'],
      ['Kirim hitungan terkoreksi dan minta pimpinan mengganti tabel sebelum publikasi hari ini.','Angka akhir benar, tetapi dasar perubahan dan siapa yang terdampak belum dijelaskan.'],
      ['Tetap gunakan angka 11% untuk rapat, tambahkan catatan bahwa angka masih dapat berubah.','Catatan sementara tidak memadai saat kesalahan hitung yang material sudah diketahui.'],
      ['Koreksi salinan Anda dan tunggu pimpinan meminta versi final agar tidak menambah kebingungan.','Perbaikan tertahan pada salinan pribadi, sehingga risiko angka salah dipublikasikan tetap ada.'],
      ['Gabungkan kategori ke bentuk lain agar kenaikan mendekati angka yang telah diumumkan sebelumnya.','Penyesuaian perlakuan hanya untuk mempertahankan angka merusak integritas laporan.']
    ],'Skor 5 memperjelas dampak dan menyimpan jejak revisi, sehingga pihak yang memakai angka lama dapat mengoreksi keputusan.'],
    [work,'Satu berkas contoh gagal uji kelengkapan. Ketua tim ingin menutup penilaian agar jadwal terjaga. Pedoman menyatakan satu penyimpangan harus dianalisis, dan ketua boleh menyetujui perubahan sampel berdasarkan alasan tertulis. Apa langkah paling profesional?',[
      ['Catat penyimpangan, uji sebabnya, lalu ajukan perluasan yang proporsional beserta konsekuensi jadwal.','Temuan dipertahankan, penyesuaian menggunakan bukti dan keputusan tetap dapat ditelusuri.'],
      ['Catat penyimpangan dan minta ketua menyetujui penambahan sejumlah berkas agar pemeriksaan lebih mantap.','Masalah diangkat dengan benar, tetapi jumlah tambahan belum ditautkan pada sebab dan sebaran risiko.'],
      ['Kunci kesimpulan sementara dan masukkan penyimpangan sebagai catatan kecil untuk pemeriksaan berikutnya.','Jadwal terjaga tetapi hasil belum menilai arti penyimpangan yang ditemukan.'],
      ['Ganti berkas yang gagal dengan berkas lain sejenis supaya perhitungan sampel sesuai rencana awal.','Mengeluarkan penyimpangan yang nyata merusak dasar kesimpulan.'],
      ['Tolak penutupan dan periksa semua berkas tanpa menyampaikan alasan atau dampak waktunya kepada tim.','Respons mengabaikan persetujuan dan tidak proporsional dengan bukti yang tersedia.']
    ],'Skor 5 mengaitkan perluasan pemeriksaan dengan penyebab penyimpangan dan menjelaskan dampak ke jadwal.'],
    [peace,'Poster kegiatan warga dilaporkan karena panitianya berasal dari komunitas yang dianggap berbeda. Poster tidak memuat ancaman, tetapi ada pesan terpisah yang mengajak merusak tempat kegiatan. Saluran resmi bisa menerima bukti. Mana tindakan paling tepat?',[
      ['Pisahkan laporan prasangka dan pesan ancaman, lindungi kegiatan yang sah, lalu laporkan bukti tindakan kekerasan.','Respons diarahkan pada bukti ancaman tanpa mengucilkan komunitas atau membatasi kegiatan yang sah.'],
      ['Catat dan laporkan pesan ancaman kepada penanggung jawab keamanan sambil meminta kegiatan berjalan sesuai izin.','Ancaman ditangani, tetapi salah sasaran dalam laporan awal belum dijelaskan kepada pihak terkait.'],
      ['Tunda kegiatan dengan persetujuan panitia sampai semua tuduhan terhadap kelompok dapat diperiksa.','Pencegahan risiko perlu, tetapi pembatasan umum tidak berpijak pada perilaku yang terbukti.'],
      ['Minta panitia menghapus identitas komunitas dari poster agar keributan mereda sebelum laporan diproses.','Kendala dipindahkan ke kelompok yang menjadi sasaran, bukan ke sumber ancaman.'],
      ['Sebarkan ulang pesan ancaman ke grup warga supaya pengirim dapat dikenali oleh orang banyak.','Penyebaran dapat memperluas intimidasi serta mengganggu pemeriksaan bukti.']
    ],'Skor 5 membedakan tindakan kekerasan yang perlu ditangani dari identitas kelompok yang tidak membuktikan ancaman.'],
    [peace,'Sebuah pesan anonim menuduh pegawai tertentu mendukung gerakan kekerasan berdasarkan foto lama di acara terbuka. Pesan meminta rekan menjauhinya. Aturan kantor menyediakan saluran etik dan melarang menyebarkan tuduhan yang belum terverifikasi. Apa respons terbaik?',[
      ['Hentikan penyebaran, periksa konteks tanpa menstigma, dan gunakan kanal etik jika ada bukti tindakan berbahaya.','Integritas pemeriksaan dijaga dan langkah lanjutan didasarkan pada bukti perilaku.'],
      ['Ingatkan rekan untuk tidak meneruskan pesan dan teruskan materi awal kepada petugas etik secara terbatas.','Penyebaran dibatasi, tetapi konteks dan sifat tuduhan belum dijelaskan saat meneruskan materi.'],
      ['Tanyakan langsung kepada pegawai yang dituduh di depan beberapa rekan agar semua memperoleh penjelasan.','Konfirmasi berubah menjadi tekanan publik tanpa dasar bukti yang cukup.'],
      ['Pindahkan pegawai dari rapat terbuka untuk sementara atas dasar kehati-hatian dan beri tahu atasan.','Pengucilan berbasis dugaan diberlakukan sebelum penilaian bukti.'],
      ['Bagikan foto lengkap ke grup untuk mencari saksi dan gunakan tanggapan mayoritas sebagai simpulan.','Popularitas tanggapan tidak membuktikan tindakan berbahaya dan tuduhan makin tersebar.']
    ],'Skor 5 melindungi pihak yang dituduh dan memberi batas bukti yang relevan untuk pelaporan.'],
    [peace,'Dalam forum daring kantor, seorang peserta menyampaikan pandangan keras tetapi sah. Akun lain menanggapi dengan ancaman konkret dan menyebut lokasi rumah peserta. Moderator dapat menyimpan bukti, menyembunyikan pesan, dan menghubungi penanggung jawab keamanan. Apa tindakan Anda?',[
      ['Simpan bukti terbatas, sembunyikan ancaman, lalu hubungi korban dan petugas berwenang untuk langkah perlindungan.','Ancaman dihentikan, bukti terjaga, dan korban memperoleh bantuan yang sesuai.'],
      ['Simpan bukti dan sembunyikan pesan ancaman, lalu kirim laporan ke penanggung jawab keamanan kantor.','Konten dan bukti sudah ditangani, tetapi kebutuhan perlindungan langsung bagi orang yang ditarget belum diperiksa.'],
      ['Bekukan forum dan minta admin menyimpan semua percakapan sampai ada rapat evaluasi aturan moderasi.','Forum terlindung sementara, tetapi penanganan risiko terhadap target tertunda.'],
      ['Hapus kedua pendapat agar forum netral dan minta peserta menyelesaikannya di luar kanal kantor.','Pendapat yang sah dan ancaman diperlakukan seolah sama, sementara bukti bisa hilang.'],
      ['Balas ancaman secara terbuka dengan menunjukkan data pribadi akun pengancam untuk menghentikannya.','Penyebaran data pribadi baru dapat meningkatkan ancaman dan melampaui kewenangan.']
    ],'Ancaman yang menyebut rumah memerlukan tindak lanjut perlindungan pada orang yang ditarget.']
  ]);
  const nationalism = 'Nasionalisme', ethics = 'Integritas', defense = 'Bela Negara';
  const pillars = 'Empat Konsensus Kebangsaan', language = 'Bahasa Indonesia';
  register('TWK',[
    [nationalism,'Dua daerah sepakat membangun pasar bersama. Pedagang dari daerah yang memberi lahan meminta hak veto atas semua keputusan. Daerah lain mendanai jalan akses. Bentuk kerja sama yang paling mencerminkan persatuan dalam kepentingan nasional adalah …',[
      'Tetapkan hak dan kewajiban kedua daerah, aturan akses terbuka, dan mekanisme menyelesaikan sengketa bersama.',
      'Berikan hak veto pengelolaan pada penyedia lahan dengan kewajiban membuka akses sesekali.',
      'Bagikan jumlah kios sama banyak tanpa membahas perawatan jalan dan dampak bagi pembeli.',
      'Serahkan seluruh keputusan kepada penyandang dana jalan dan bagi keuntungan menurut jumlah penduduk.',
      'Pisahkan kegiatan dagang kedua daerah di dua sisi pasar supaya kepentingannya tidak berbenturan.'
    ],'Persatuan diwujudkan dengan tujuan bersama dan pembagian kewajiban yang mengikat, sekaligus menjaga akses bagi masyarakat kedua daerah.'],
    [nationalism,'Panitia museum ingin menampilkan kontribusi beberapa daerah dalam pergerakan nasional. Satu usulan memakai satu kisah perjuangan untuk semua daerah. Usulan lain memamerkan kisah lokal tanpa menjelaskan hubungannya. Apa rancangan yang paling menunjukkan tumbuhnya kesadaran kebangsaan?',[
      'Tampilkan keragaman gerakan lokal, lalu tunjukkan bagaimana jaringan dan tujuan bersama terbentuk.',
      'Pusatkan pameran pada gerakan daerah dengan anggota terbanyak agar kesatuan pesan terjaga.',
      'Susun kisah tiap daerah secara kronologis dan hindari memperbandingkan tujuan gerakannya.',
      'Samakan istilah dan strategi tiap gerakan agar semua daerah terlihat berperan setara.',
      'Gunakan porsi pajangan yang sama dan jadikan identitas tiap daerah sebagai penutup pameran.'
    ],'Kesadaran kebangsaan berkembang saat gerakan yang berlatar beragam terhubung pada tujuan bersama. Hubungan antargerakan perlu terlihat.'],
    [nationalism,'Program subsidi perahu memprioritaskan koperasi yang didirikan di ibu kota kabupaten. Evaluasi menunjukkan nelayan pulau kecil juga memenuhi kebutuhan program, tetapi kerap tidak punya akses ke koperasi tersebut. Perubahan yang paling sesuai dengan wawasan kesatuan wilayah adalah …',[
      'Nilai kebutuhan dan akses nelayan di seluruh kepulauan serta buat tata cara pendaftaran yang dapat dijangkau.',
      'Pertahankan pendaftaran terpusat dan sediakan perahu pinjaman untuk satu pulau setiap tahun.',
      'Tentukan pembagian berdasarkan jarak terdekat ke ibu kota agar dana pengawasan efisien.',
      'Bagikan jumlah subsidi sama rata ke setiap pulau tanpa pemeriksaan kebutuhan atau penggunaan.',
      'Serahkan program kepada tiap pulau dengan syarat bantuan hanya boleh dipakai warga setempat.'
    ],'Kesatuan wilayah menuntut agar hambatan geografis diperhitungkan dalam pelaksanaan program bersama. Kriteria kebutuhan tetap dapat diterapkan secara adil.'],
    [ethics,'Seorang panitia baru mengetahui bahwa saudara kandungnya menjadi konsultan salah satu peserta seleksi. Ia belum melihat berkas penilaian. Langkah yang paling menjaga integritas keputusan ialah …',[
      'Ungkap hubungan kepada pihak berwenang dan minta penggantian sebelum memeriksa berkas terkait.',
      'Minta saudara membuat pernyataan bahwa ia tidak mengetahui isi evaluasi.',
      'Tetap menilai menggunakan rubrik yang sama dengan meminta tanda tangan penilai lain.',
      'Ikut rapat pembahasan tanpa memberikan suara pada keputusan akhir.',
      'Periksa kelengkapan berkas administratif dan mengundurkan diri bila ada keberatan.'
    ],'Pengungkapan dan penggantian sejak awal menangani risiko pengaruh pada keseluruhan penilaian. Rubrik atau abstain pada tahap akhir tidak menyelesaikan pengaruh pada pembahasan.'],
    [ethics,'Laporan program mencatat 92% tepat waktu. Pemeriksaan mendapati 18 kasus terlambat dikeluarkan dari penyebut tanpa aturan yang memperbolehkan. Atasan meminta angka lama dipakai sampai presentasi selesai. Tindakan yang paling dapat dipertanggungjawabkan ialah …',[
      'Hitung ulang menurut definisi resmi, dokumentasikan perubahan, dan sampaikan angka terkoreksi dengan penjelasan.',
      'Tampilkan angka lama dengan catatan bahwa metode akan diuji setelah presentasi.',
      'Pertahankan angka lama agar dapat dibandingkan, lalu tambahkan angka kasus terlambat di lampiran.',
      'Ganti angka dengan nilai periode lalu sambil menunggu rekapitulasi disetujui.',
      'Pisahkan kasus terlambat dan sebut sebagai pengecualian operasional untuk menjaga kontinuitas laporan.'
    ],'Penyebut harus mengikuti definisi resmi. Jejak koreksi membuat perubahan dapat diperiksa tanpa mempertahankan angka yang menyesatkan.'],
    [ethics,'Setelah izin selesai diproses, pemohon menawarkan tiket acara kepada petugas. Tiket tidak memengaruhi satu pun keputusan yang sudah terbit. Instansi menyediakan kanal pelaporan pemberian. Respons yang paling menjaga kepercayaan publik ialah …',[
      'Tolak dengan sopan dan dokumentasikan melalui mekanisme instansi sesuai ketentuan yang berlaku.',
      'Terima atas nama tim dan masukkan tiket ke undian terbuka di kantor.',
      'Tawarkan menukar tiket dengan ucapan terima kasih tertulis yang tetap menyebut nominalnya.',
      'Terima karena layanan selesai, lalu pastikan tiket tidak digunakan untuk kepentingan keluarga.',
      'Minta pemohon memberikannya kepada petugas lain yang tidak menangani izin langsung.'
    ],'Pemberian berkaitan dengan pelayanan jabatan walau izin sudah selesai. Penolakan dan pelaporan sesuai tata cara instansi melindungi independensi layanan.'],
    [defense,'Pusat data puskesmas tidak dapat diakses saat banjir. Tim warga menawarkan bantuan, sementara daftar pasien memuat informasi pribadi. Tindakan yang paling tepat sebagai kontribusi bela negara di lingkungan sipil adalah …',[
      'Dukung layanan darurat melalui peran yang ditetapkan posko dan batasi akses data menurut tugas.',
      'Serahkan daftar pasien ke semua relawan terdaftar supaya bantuan segera merata.',
      'Biarkan aparat menangani gangguan dan hentikan layanan sampai sistem nasional pulih.',
      'Bentuk jaringan bantuan terpisah dan gunakan data yang beredar sebagai rujukan awal.',
      'Bagikan peta dan jadwal evakuasi sambil menunda koordinasi sampai relawan cukup.'
    ],'Bela negara dalam peran sipil mencakup menjaga fungsi layanan masyarakat, bekerja terkoordinasi, dan melindungi data yang tidak diperlukan.'],
    [defense,'Desa di perbatasan mempunyai jaringan radio yang rutin melaporkan cuaca dan arus laut. Informasi dari akun tidak resmi mengajak relawan mendatangi zona berbahaya untuk membuktikan kesetiaan. Respons warga yang paling tepat ialah …',[
      'Saring informasi bersama posko resmi dan teruskan peringatan terverifikasi melalui jaringan warga.',
      'Datangi zona dalam kelompok kecil agar aparat setempat mendapat pembanding langsung.',
      'Tutup seluruh kanal warga dan serahkan pemberitahuan kepada pengelola akun yang lebih populer.',
      'Teruskan ajakan dengan tanda belum terverifikasi supaya setiap orang dapat memutuskan.',
      'Gunakan radio hanya untuk warga desa sendiri agar informasi keamanan tidak keluar.'
    ],'Kesiapsiagaan sipil memakai kemampuan warga untuk melindungi masyarakat melalui informasi terverifikasi dan koordinasi sesuai kewenangan.'],
    [defense,'Di sekolah, lokakarya kesiapsiagaan mengusulkan lomba hafalan slogan atau latihan simulasi gempa bersama petugas resmi. Sekolah memiliki dua siswa pengguna kursi roda dan satu jalur evakuasi yang sempit. Pilihan yang paling bermakna ialah …',[
      'Uji rencana evakuasi bersama siswa dan petugas, lalu tetapkan perbaikan jalur serta peran pendamping.',
      'Latih semua kelas memakai rute yang sama dan catat tiga siswa dengan waktu evakuasi tercepat.',
      'Pisahkan simulasi bagi siswa yang membutuhkan pendamping tanpa melibatkan kelas lain.',
      'Sosialisasikan peraturan keselamatan sekarang dan jadwalkan evaluasi jalur hanya jika ada insiden.',
      'Gunakan hafalan slogan untuk seluruh siswa dan arahkan pelatihan ke pengurus kelas.'
    ],'Kesiapsiagaan menjadi tindakan nyata saat hambatan diidentifikasi dan rute, peran, serta bantuan diuji untuk seluruh warga sekolah.'],
    [pillars,'Keputusan rapat desa diawali musyawarah. Setelah rapat, usulan kelompok kecil yang telah lolos syarat layanan dihapus dari berita acara tanpa alasan. Prinsip Sila Keempat yang langsung perlu dipulihkan ialah …',[
      'Pertimbangkan usulan dan keberatan secara terbuka serta catat dasar keputusan yang dapat diperiksa.',
      'Tentukan penerima layanan dengan undian agar kelompok yang lebih kecil punya peluang sama.',
      'Pastikan semua kelompok menerima hasil layanan dengan jumlah yang sama pada periode pertama.',
      'Pindahkan pemilihan penerima kepada pejabat yang tidak hadir agar bebas pengaruh rapat.',
      'Tunda semua keputusan sampai setiap warga menyampaikan pendapat secara tertulis.'
    ],'Musyawarah yang bertanggung jawab menuntut agar pandangan didengar dan keputusan dapat ditelusuri. Pilihan pemerataan manfaat membahas tujuan lain.'],
    [pillars,'Pemda mengundang semua komunitas ke forum kebudayaan. Sebagian peserta mengusulkan supaya kelompok kecil boleh hadir hanya jika semua pertunjukan memakai adat mayoritas. Makna Bhinneka Tunggal Ika yang paling tepat untuk menilai usulan itu adalah …',[
      'Identitas bersama menyediakan ruang bagi ekspresi kebudayaan yang beragam dalam aturan forum yang setara.',
      'Kesatuan tercapai jika adat yang paling dikenal menjadi bentuk bersama di semua kegiatan.',
      'Kebebasan tiap komunitas mengharuskan agar seluruh kelompok hadir di forum yang saling terpisah.',
      'Semua komunitas wajib mendapat durasi sama, sedangkan bentuk ekspresi dapat diseragamkan.',
      'Pemerintah boleh memberi ruang berbeda selama satu kelompok mendapat gilirannya pada tahun berikutnya.'
    ],'Semboyan tersebut menegaskan persatuan yang merangkul keragaman. Aturan forum yang setara dapat berjalan bersama ekspresi adat yang berbeda.'],
    [pillars,'Sebuah aturan layanan menjamin peluang yang sama untuk warga, tetapi satu kecamatan tidak bisa memakai loket digital akibat jaringan terputus. Instansi dapat menyediakan petugas bergerak dengan syarat layanan yang sama. Pertimbangan utama berdasarkan Sila Kelima ialah …',[
      'Bantuan dapat diarahkan pada hambatan akses sambil menerapkan kriteria layanan yang sama.',
      'Keadilan mengharuskan setiap kecamatan memakai kanal digital yang sama sampai jaringan pulih.',
      'Hak seluruh warga dipenuhi dengan menambah kuota hanya bagi kecamatan berpenduduk terbanyak.',
      'Warga di wilayah berbeda harus menerima manfaat identik walau kebutuhannya berbeda.',
      'Syarat substantif dapat ditiadakan bagi semua warga kecamatan tersebut demi pemerataan.'
    ],'Keadilan sosial dapat memerlukan dukungan yang berbeda untuk mengatasi hambatan yang berbeda. Kriteria pokok layanan tetap berlaku.'],
    [language,'Memo asli berbunyi, “Menurut hasil pemantauan petugas menemukan bahwa hanya loket malam yang sering terlambat.” Revisi paling efektif yang menjaga batas temuan ialah …',[
      'Berdasarkan pemantauan, petugas menemukan bahwa keterlambatan sering terjadi hanya di loket malam.',
      'Menurut petugas hasil pemantauan, keterlambatan hanya selalu terjadi pada malam hari.',
      'Pemantauan menemukan seluruh loket sering terlambat, khususnya loket malam.',
      'Petugas hanya menemukan bahwa semua pelayanan malam selalu terlambat.',
      'Berdasarkan pemantauan, keterlambatan loket selalu terjadi hanya pada malam hari.'
    ],'Koma mengakhiri keterangan pembuka. Posisi kata “hanya” membatasi loket yang sering terlambat, dan kata “sering” tetap menjaga frekuensinya.'],
    [language,'“Mayoritas pengaduan diterima lewat situs. Namun, dua desa lebih sering memakai loket karena koneksi terbatas. Ketika tersedia formulir teks ringan, pemakaian situs di dua desa naik.” Ringkasan yang mempertahankan lingkup dan hubungan kalimat ialah …',[
      'Situs dominan secara keseluruhan. Pola di dua desa berbeda dan penggunaan situs naik setelah tersedia formulir yang lebih ringan.',
      'Sebagian besar desa memakai loket karena situs selalu sulit diakses di daerah terpencil.',
      'Koneksi terbatas membuat penggunaan situs lebih tinggi setelah loket dipindah ke pusat desa.',
      'Mayoritas pengaduan di kedua desa sejak awal disampaikan lewat situs, lalu pemakaiannya meningkat.',
      'Formulir ringan terbukti menghilangkan seluruh hambatan koneksi di dua desa.'
    ],'Ringkasan perlu membedakan pola keseluruhan dan pengecualian di dua desa, lalu menyebut kenaikan yang teramati tanpa membesar-besarkan akibatnya.'],
    [language,'Tim ingin menegaskan bahwa petugas memeriksa identitas dan memeriksa izin, kemudian tim hanya mengarsipkan izin. Kalimat paling jelas ialah …',[
      'Petugas memeriksa identitas dan izin. Sesudah pemeriksaan, tim hanya mengarsipkan izin.',
      'Setelah petugas memeriksa identitas dan izin, tim mengarsipkannya saja.',
      'Petugas memeriksa identitas lalu izin yang hanya diarsipkan tim sesudah memeriksanya.',
      'Izin dan identitas diperiksa dan yang terakhir hanya diarsipkan sesudahnya.',
      'Identitas dan izin diperiksa petugas, lalu tim mengarsipkan keduanya setelah diperiksa.'
    ],'Dua kalimat membuat pelaku dan objek tiap tindakan eksplisit. Kata “hanya” membatasi objek pengarsipan menjadi izin.']
  ]);

  const syllogism = 'Verbal - Silogisme', induction = 'Verbal - Induktif', analytical = 'Verbal - Penalaran Analitis';
  const calc = 'Numerik - Berhitung', sequence = 'Numerik - Deret Angka';
  const compare = 'Numerik - Perbandingan Kuantitatif', story = 'Numerik - Soal Cerita';
  const { patternBoard } = window.TiuFigural;
  const angle = (value, corner, shade = false) => ({ angle:(value+360)%360, corner, shade });
  const marks = (...items) => ({ items });
  const figural = (sub, prompt, rows, best, falseOptions, why, paired = false) => {
    const name = cell => cell ? (cell.items || []).concat(
      Number.isInteger(cell.angle) ? 'arah ' + cell.angle + ' derajat' : [],
      Number.isInteger(cell.corner) ? ['kiri atas','kanan atas','kanan bawah','kiri bawah'][cell.corner] : [],
      cell.shade ? 'berlatar hijau' : []).join(', ') || 'panel tanpa bentuk' : 'panel kosong';
    const choice = cell => 'IMG:' + patternBoard(name(cell),[[cell]]);
    const overview = rows.map(row => row.map(name).join(' | ')).join('. Baris berikutnya: ');
    return [sub, prompt,[best,...falseOptions].map(choice),why,{svg:patternBoard(overview,rows,paired)}];
  };
  const serial = 'Figural - Serial', analogy = 'Figural - Analogi Gambar', matrix = 'Figural - Matriks';
  register('TIU',[
    [syllogism,'Setiap berkas yang diberi stempel biru telah lolos verifikasi, dan setiap berkas lolos verifikasi memiliki nomor kendali. Sebagian berkas jalur cepat tidak memiliki nomor kendali. Kesimpulan yang mesti benar ialah …',['Sebagian berkas jalur cepat tidak diberi stempel biru.','Sebagian berkas bernomor kendali berasal dari jalur cepat.','Semua berkas tanpa stempel biru tidak memiliki nomor kendali.','Sebagian berkas lolos verifikasi tidak diberi nomor kendali.','Tak ada berkas jalur cepat yang diberi stempel biru.'],'Biru → verifikasi → nomor. Kontraposisinya, tanpa nomor → tanpa stempel biru. Sifat ini hanya dipastikan untuk sebagian berkas jalur cepat.'],
    [syllogism,'Semua pemeriksa lapangan memiliki surat tugas. Tidak satu pun pemilik surat tugas boleh menyetujui pengeluaran kasus yang ia periksa. Sebagian penyetuju pengeluaran kasus X adalah pegawai unit lain. Kesimpulan yang pasti ialah …',['Tidak ada pemeriksa lapangan kasus X yang boleh menyetujui pengeluaran kasus X.','Semua pegawai unit lain boleh menyetujui pengeluaran kasus X.','Semua pemilik surat tugas menjalankan pemeriksaan lapangan.','Tidak ada pemeriksa lapangan yang boleh menyetujui pengeluaran kasus mana pun.','Sebagian penyetuju kasus X adalah pemeriksa lapangan kasus X.'],'Larangan melekat pada kasus yang diperiksa pemilik surat tugas. Jadi pemeriksa lapangan kasus X terkena larangan untuk kasus X, tanpa implikasi untuk kasus lain.'],
    [syllogism,'Jika notifikasi massal dikirim, kanal antrean dibuka atau petugas mengaktifkan nomor bantuan. Jika nomor bantuan aktif, piket tambahan dijadwalkan. Kanal antrean tetap tertutup. Piket tambahan tidak dijadwalkan. Apa yang pasti?', ['Notifikasi massal tidak dikirim.','Notifikasi massal dikirim melalui jalur berbeda.','Nomor bantuan aktif meski tidak ada piket.','Kanal antrean dibuka pada giliran berikutnya.','Piket tambahan hanya dibutuhkan untuk membuka kanal antrean.'],'Tanpa piket berarti nomor bantuan tidak aktif. Kedua pilihan yang menjadi syarat pengiriman tidak terjadi, sehingga notifikasi massal tidak dikirim.'],
    [induction,'Tiga unit minggu ini memakai panduan baru dan waktu verifikasi menurun. Ketiganya juga menerima tambahan petugas. Peneliti menyimpulkan bahwa panduanlah yang mempercepat proses. Bukti mana yang paling melemahkan kesimpulan?', ['Pada unit serupa, tambahan petugas tanpa panduan menurunkan waktu sebesar itu, sedangkan panduan tanpa tambahan petugas tidak menurunkannya.','Panduan versi cetak lebih sering dibaca daripada versi daring.','Unit dengan panduan baru memiliki volume berkas harian yang cukup tinggi.','Panduan dibuat setelah meninjau laporan kinerja tiga unit tersebut.','Waktu verifikasi turun terutama pada hari kedua dan ketiga.'],'Perbandingan memisahkan dua perubahan yang semula terjadi bersamaan. Hasilnya mendukung tambahan petugas sebagai penjelasan alternatif.'],
    [induction,'Di empat kota yang mengganti lampu jalan, laporan kecelakaan malam turun. Pada saat yang sama, kecepatan maksimum juga diturunkan di sebagian ruas. Data mana paling memperkuat dugaan bahwa penerangan baru ikut menurunkan kecelakaan?', ['Di pasangan ruas serupa dengan batas kecepatan tetap, penurunan konsisten terjadi pada ruas yang lampunya diganti.','Di ruas baru, kendaraan melaju lebih lambat setelah batas baru dipasang.','Laporan kecelakaan siang menurun lebih tajam di keempat kota.','Kota yang mengganti lampu memiliki anggaran lalu lintas yang lebih tinggi.','Pengemudi menilai lampu baru terlihat jauh lebih terang pada survei pertama.'],'Membandingkan ruas sepadan dengan batas kecepatan tetap membantu mengisolasi perubahan penerangan. Penilaian terang saja tidak mengukur kecelakaan.'],
    [induction,'Pada 8 dari 10 loket yang menerapkan reservasi, waktu tunggu median turun. Pada dua loket lain volume naik tajam dan median naik. Simpulan yang paling didukung ialah …',['Penurunan terlihat di sebagian besar loket yang diamati, tetapi reservasi tidak menjamin median turun di setiap loket.','Pada tiap loket yang reservasinya baik, waktu tunggu pasti berkurang.','Semua loket dengan median naik memiliki jumlah petugas yang lebih sedikit.','Reservasi menyebabkan waktu tunggu turun, terlepas dari volume pemohon.','Median waktu tunggu seluruh loket pasti turun karena delapan loket turun.'],'Data menjelaskan frekuensi hasil pada loket sampel. Tanpa data gabungan per pemohon atau pembanding, tidak dapat menyimpulkan median gabungan atau efek sebab-akibat.'],
    [analytical,'Enam presentasi A–F berlangsung berurutan. A tepat sebelum D. B tepat sesudah E. C pada urutan keenam. F sebelum E dan sesudah D. Pada urutan berapa B tampil?',['5','4','3','2','1'],'C menempati posisi 6. Syarat membentuk rantai A–D–F–E–B pada lima posisi lain, sehingga B muncul kelima.'],
    [analytical,'Lima petugas N, P, Q, R, S masing-masing mendapat satu giliran Senin–Jumat. P tepat setelah R. N tepat sebelum S. Q lebih awal dari P dan tidak bertugas pada Rabu. S tidak bertugas Jumat. Hari apa R bertugas?',['Kamis','Senin','Selasa','Rabu','Jumat'],'R–P tidak bisa Senin–Selasa karena Q harus lebih awal dari P. Jika R–P Selasa–Rabu dan Q Senin, N–S berakhir Jumat. Jika R–P Rabu–Kamis, N–S harus Senin–Selasa dan Q Jumat, terlambat. Susunan yang lolos memakai R Kamis.'],
    [analytical,'Untuk memilih tiga dari A, B, C, D, E: jika A dipilih, D ikut. Tepat satu di antara B dan D dipilih. C dan E tidak dapat dipilih bersamaan. B hanya boleh dipilih jika E dipilih. Tim mana yang memenuhi semua aturan?', ['A, C, D','A, B, E','B, C, E','B, D, E','C, D, E'],'A–C–D memenuhi A → D, memilih hanya D dari B/D, serta tidak memasangkan C dan E. Setiap pilihan lain melanggar sedikitnya satu syarat.'],
    [calc,'Hitung tepat (1003² − 997²) ÷ (25² − 15²) × (14/33) × (22/35).',['8','6','10','12','16'],'Selisih kuadrat pertama 6 × 2000, yang kedua 10 × 40. Hasil baginya 30. Dua pecahan menjadi 4/15, sehingga hasil akhirnya 8.'],
    [calc,'Jika x = √(18 + √(121 + 48)), berapakah nilai (x² − 13)/(x² + 13)?',['9/22','13/22','5/11','18/31','9/13'],'121 + 48 = 169, sehingga x² = 18 + 13 = 31. Pecahan menjadi 18/44 = 9/22.'],
    [calc,'Tanpa membulatkan, hitung (0,45 ÷ 1,125) × (17/28) × (14/51) × 7,5.',['1/2','1/4','2/5','3/5','3/4'],'Rasio desimalnya 2/5. Dua pecahan tengah menyederhana menjadi 1/6. Kalikan 2/5 × 1/6 × 15/2 = 1/2.'],
    [calc,'Sederhanakan [(5/12)² − (1/4)²] ÷ [(13/15 − 2/5) × 5/7].',['1/3','1/4','2/9','5/12','7/15'],'Pembilang = (5/12 − 3/12)(5/12 + 3/12) = 1/9. Penyebut = (7/15) × (5/7) = 1/3. Hasil 1/3.'],
    [sequence,'Suku-suku suatu barisan aritmetika memenuhi U₇ = 94, U₁₉ = 10, dan U₃₁ = −74. Tentukan U₄ + U₄₃.',['−43','−85','−15','−29','−57'],'Beda = (10−94)/12 = −7. U₄ = 94 + 21 = 115, U₄₃ = −74 − 84 = −158. Jumlahnya −43.'],
    [sequence,'Dua jalur pada deret 76, 13, 53, 21, 30, 37, 7, 69, …, … mengikuti aturan tetap masing-masing. Berapakah jumlah dua suku yang kosong?', ['117','101','124','133','149'],'Posisi ganjil berkurang 23 sehingga suku berikutnya −16. Posisi genap bertambah 8, 16, 32, lalu 64 sehingga suku berikutnya 133. Jumlah 117.'],
    [sequence,'Pola yang digunakan untuk maju satu suku berulang secara bergantian. Berapakah suku ke-8 dari −5, −13, −9, −21, −17, −37, …?', ['−69','−65','−61','−57','−73'],'Operasi bergantian ×2−3 lalu +4. Suku ke-7 = −33 dan suku ke-8 = (−33 × 2) − 3 = −69.'],
    [sequence,'Tabel memuat sebagian suku dari barisan aritmetika. Berapakah U₄ − U₃₇?', ['297','−297','−162','162','279'],'Antara U₁₃ dan U₂₁, beda per indeks = (−43−29)/8 = −9. Karena indeks turun 33 langkah dari 37 ke 4, selisih U₄ − U₃₇ = (−33) × (−9) = 297.',{sequenceTable:[[4,null],[13,29],[21,-43],[30,-124],[37,null]]}],
    [compare,'Bandingkan P = (249² − 151²)/49 dan Q = (503² − 497²)/8.',['P > Q','P < Q','P = Q','P = 2Q','Hubungan tidak dapat ditentukan.'],'P = (98 × 400)/49 = 800. Q = (6 × 1000)/8 = 750. P sedikit lebih besar dari Q.'],
    [compare,'Jika x dan y positif, x/y = 7/5 dan xy = 315, bandingkan P = x − y dan Q = √20.',['P > Q','P < Q','P = Q','P = 2Q','Hubungan tidak dapat ditentukan.'],'Tulis x = 7k, y = 5k. Karena 35k² = 315 dan k positif, k = 3. P = 6 dan Q² = 20 < 36.'],
    [compare,'Untuk semua x yang memenuhi −3 < x < 3, apa hubungan P = (6+x)(6−x) dan Q = 34?', ['Hubungan tidak dapat ditentukan.','P > Q selalu.','P < Q selalu.','P = Q selalu.','P ≥ Q selalu.'],'P = 36−x². Saat x = 0, P > 34. Saat x = 2, P < 34. Kedua contoh berada dalam syarat.'],
    [story,'Untuk satu proyek, mesin A menyelesaikan pekerjaan sendiri dalam 12 jam, B dalam 18 jam. Keduanya bekerja 3 jam, lalu A berhenti 2 jam sementara B tetap bekerja. Setelah itu keduanya kembali bekerja. Berapa lama waktu total sampai pekerjaan selesai?', ['8 jam 24 menit','7 jam 12 menit','8 jam 12 menit','8 jam 36 menit','9 jam 36 menit'],'Laju gabungan 5/36. Dalam 5 jam pertama laju gabungan berjalan 3 jam (15/36) dan B sendiri 2 jam (4/36). Sisa 17/36 membutuhkan 17/5 jam = 3 jam 24 menit, total 8 jam 24 menit.'],
    [story,'Toko mengenakan diskon 20% kemudian 15% pada harga label. Sebelum diskon, label sudah dinaikkan dari harga pokok. Bila toko masih untung 19% atas harga pokok, berapa persen kenaikan label dari harga pokok?', ['75%','70%','68%','81%','85%'],'Faktor harga akhir dari label 0,80 × 0,85 = 0,68. Label terhadap pokok = 1,19/0,68 = 1,75, berarti naik 75%.'],
    [story,'Tangki memuat 60 liter campuran berkadar 35%. Sebanyak 12 liter campuran diambil. Larutan 65% kemudian ditambahkan sehingga kadar akhir tepat 45%. Berapa liter larutan 65% yang ditambahkan?', ['24','18','20','26','30'],'Sisa 48 liter dengan 16,8 liter bahan. Persamaan (16,8 + 0,65x)/(48 + x) = 0,45 memberi 0,20x = 4,8, jadi x = 24.'],
    figural(serial,'Pilih panel kelima untuk serial panah dan penanda.',
      [[angle(0,0),angle(45,1),angle(180,2,true),angle(225,3,true),null]],
      angle(0,0),[angle(0,0,true),angle(270,0),angle(0,3),angle(45,1)],
      'Panah berputar bergantian +45° dan +135°. Penanda maju satu sudut setiap langkah. Warna berganti dalam pasangan putih–putih, hijau–hijau.'),
    figural(serial,'Pilih gambar berikut yang melanjutkan dua jalur panel yang berselang.',
      [[angle(45,3),angle(0,0,true),angle(135,2),angle(315,1,true),angle(225,1),null]],
      angle(270,2,true),[angle(315,2,true),angle(270,2),angle(270,0,true),angle(315,0,true)],
      'Panel genap 0°, 315°, 270° (−45°), penandanya bergerak 0, 1, 2. Latar genap hijau. Jalur ganjil berputar dengan pola berbeda.'),
    figural(serial,'Pilih gambar ke-6 dalam serial ini. Perhatikan panah dan titik sudut.',
      [[angle(0,0),angle(45,2,true),angle(135,3),angle(270,1,true),angle(90,2),null]],
      angle(315,0,true),[angle(270,0,true),angle(315,1,true),angle(315,0),angle(90,0,true)],
      'Putaran panah bertambah 45° tiap langkah: +45°, +90°, +135°, +180°, lalu +225°. Penanda bergantian maju dua sudut lalu satu. Latar berselang.'),
    figural(analogy,'Panah dan penanda dicerminkan pada sumbu yang sama, lalu warna latar dibalik. Gunakan pasangan pertama untuk menentukan cermin yang dipakai dan isi pasangan kedua.',
      [[angle(45,0,true),angle(315,1)],[angle(135,2),null]],
      angle(225,3,true),[angle(225,3),angle(225,0,true),angle(45,3,true),angle(135,3,true)],
      'Panel dicerminkan pada sumbu vertikal. Panah kanan bawah menjadi kiri bawah dan sudut kanan bawah menjadi kiri bawah. Latar berubah.',true),
    figural(analogy,'Lengkapi analogi gambar dengan menerapkan pertukaran atribut dan transformasi arah yang sama.',
      [[angle(0,1),angle(270,2,true)],[angle(180,3,true),null]],
      angle(90,0),[angle(90,0,true),angle(90,2),angle(270,0),angle(0,0)],
      'Hubungan yang ditunjukkan adalah panah berputar 90° melawan jarum jam, penanda maju satu sudut searah jarum jam, dan warna latar dibalik. Terapkan ketiganya.',true),
    figural(matrix,'Pada matriks berikut, bentuk hasil di kolom ketiga mempertahankan bentuk yang hanya muncul di salah satu dari dua kotak pertama pada tiap baris. Lengkapi panel.',
      [[marks('circle','triangle'),marks('circle','square'),marks('triangle','square')],
       [marks('circle','star'),marks('star','square'),marks('circle','square')],
       [marks('triangle','star','square'),marks('star','square','circle'),null]],
      marks('triangle','circle'),[marks('triangle','square'),marks('star','square'),marks('circle','star'),marks('triangle','star','circle')],
      'Bintang dan persegi berulang pada keduanya sehingga dihapus. Segitiga serta lingkaran masing-masing hanya muncul sekali.'),
    figural(matrix,'Terapkan hubungan arah, warna latar, dan penanda yang konsisten di setiap baris matriks.',
      [[angle(0,0),angle(90,1,true),angle(180,2)],
       [angle(45,1,true),angle(135,2),angle(225,3,true)],
       [angle(180,2),angle(270,3,true),null]],
      angle(0,0),[angle(0,0,true),angle(0,2),angle(315,0),angle(180,0)],
      'Di setiap baris, panah berputar 90° searah jarum jam tiap kolom, titik maju satu sudut, dan latar berselang.'),
    figural(matrix,'Di matriks ini setiap bentuk muncul satu kali di masing-masing baris dan kolom. Lacak juga putaran panah di setiap baris.',
      [[{...marks('star'),angle:0},{...marks('circle'),angle:90},{...marks('square'),angle:180}],
       [{...marks('circle'),angle:45},{...marks('square'),angle:135},{...marks('star'),angle:225}],
       [{...marks('square'),angle:135},{...marks('star'),angle:225},null]],
      {...marks('circle'),angle:315},[{...marks('square'),angle:315},{...marks('circle'),angle:270},
        {...marks('star'),angle:315},{...marks('circle'),angle:0}],
      'Lingkaran melengkapi distribusi bentuk pada baris dan kolom. Arah ketiga adalah 225° + 90° = 315°.'),
  ]);
})();
