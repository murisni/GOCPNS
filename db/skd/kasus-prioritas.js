/* Kasus latihan mandiri. Setiap pasangan mengubah satu prioritas yang dinyatakan
   dalam soal. Dua tindakan sama-sama layak, urutan pelaksanaannya menentukan 4/5.
   Skor adalah rubrik latihan GOCPNS, bukan kunci CAT. */
(() => {
  const services = [
    ['pendaftaran beasiswa', 'calon mahasiswa', 'sekolah', 'bukti pendaftaran', 'seleksi berkas'],
    ['pelatihan kerja', 'pencari kerja', 'balai latihan', 'kartu peserta', 'tes penempatan'],
    ['bantuan usaha', 'pelaku usaha', 'koperasi', 'tanda terima', 'verifikasi lapangan'],
    ['layanan perpustakaan keliling', 'pembaca', 'perpustakaan desa', 'kartu anggota', 'peminjaman buku'],
    ['uji kompetensi', 'peserta ujian', 'lembaga sertifikasi', 'kartu ujian', 'uji praktik'],
    ['pendaftaran pasar murah', 'pendaftar', 'kelurahan', 'kupon belanja', 'pengambilan paket'],
    ['mudik bersama', 'calon penumpang', 'pengelola terminal', 'tiket perjalanan', 'pemeriksaan penumpang'],
    ['pendaftaran pameran', 'perajin', 'panitia daerah', 'kartu akses', 'penataan stan']
  ];
  const questions = [];
  function pair(id, sub, situation, rule, first, second, ...rest) {
    services.forEach(([program, people, partner, document, stage], i) => {
      const words = { program, warga: people, mitra: partner, bukti: document, tahap: stage };
      const fill = str => str.replace(/@(program|warga|mitra|bukti|tahap)/g, (_, key) => words[key]);
      for (const side of [0, 1]) {
        const [urgent, next] = side ? [second, first] : [first, second];
        const actions = [urgent.slice(1), next.slice(1), ...rest];
        const order = [0, 1, 2, 3, 4];
        let seed = (id.length + i * 41 + side * 17 + id.charCodeAt(0)) * 19;
        for (let n = 4; n > 0; n--) {
          seed = (seed * 73 + 19) % 997;
          const k = seed % (n + 1);
          [order[k], order[n]] = [order[n], order[k]];
        }
        const reasons = actions.map(([, why], j) => fill(
          j === 0 ? why + ' Ini langsung menjawab kendala utama. ' + urgent[0] :
          j === 1 ? why + ' Masih ada prioritas yang lebih mendesak. ' + urgent[0] : why
        ));
        questions.push({
          id: 'SKD-TKP-KASUS-' + id + '-' + side + '-' + (i+1), examType: 'SKD', category: 'TKP',
          sub, fam: 'prioritas-' + id, casePattern: id + '-' + side, hotsBatch: 'latihan-prioritas',
          q: fill('Anda bertugas dalam program @program bersama @mitra. ' + situation + ' ' + urgent[0] + ' Apa langkah pertama Anda?'),
          options: order.map(j => fill(actions[j][0])), scores: order.map(j => 5 - j), ans: order.indexOf(0),
          trick: fill(rule), reasons: order.map(j => reasons[j]),
          explanation: actions.map(([action], j) => 'Skor ' + (5 - j) + ' — ' + fill(action) + ' ' + reasons[j]).join('\n')
        });
      }
    });
  }
  const service = 'Pelayanan Publik';
  pair('antrean', service, 'Sistem sempat berhenti. Ada antrean baru dan daftar pemohon lama yang sah. Anda berwenang mengaktifkan loket cadangan serta memulihkan nomor lama.',
    'Cari bagian antrean yang belum terlindungi. Menambah kapasitas dan menjaga hak urut menyelesaikan masalah berbeda.',
    ['Nomor lama sudah dipulihkan petugas lain, tetapi antrean baru meluas ke jalan.', 'Buka loket cadangan bagi @warga dengan urutan antrean yang sama.', 'Loket tambahan mengurangi kepadatan tanpa mengubah hak urut.'],
    ['Loket cadangan sudah disiapkan rekan, tetapi nomor lama hilang dari layar.', 'Pulihkan urutan dari daftar sah dan umumkan nomor aktif kepada @warga.', 'Daftar sah melindungi giliran sebelum gangguan.'],
    ['Umumkan waktu tunggu dan sediakan kursi bagi @warga.', 'Kenyamanan terjaga, tetapi hambatan alur masih ada.'],
    ['Batasi penerimaan baru sampai seluruh antrean lama selesai.', 'Pembatasan sepihak mengurangi akses meski ada kapasitas lain.'],
    ['Buat nomor baru setelah sistem pulih.', 'Hak pemohon yang telah menunggu hilang.']);
  pair('keluhan', service, 'Seorang @warga mengeluhkan kesalahan pada @bukti. Anda dapat memeriksa kasus di kanal privat dan memperbarui panduan publik.',
    'Bedakan kendala perseorangan dan informasi yang sedang merugikan banyak orang.',
    ['Panduan umum sudah benar, tetapi kasus ini menghambat @tahap hari ini.', 'Periksa kasus secara privat dan berikan waktu penyelesaian.', 'Penelusuran privat menangani hak pemohon dan menjaga datanya.'],
    ['Kasus pribadi sudah ditangani rekan. Panduan salah masih diikuti banyak orang.', 'Ralat panduan di kanal resmi dan umumkan cara koreksinya.', 'Ralat menghentikan kesalahan berulang pada pemohon lain.'],
    ['Kirim daftar pertanyaan umum dan nomor layanan pengaduan.', 'Ada jalan untuk meminta bantuan, tetapi kesalahan belum ditangani.'],
    ['Alihkan seluruh keluhan itu ke @mitra tanpa nomor laporan.', 'Pemohon harus mengulang proses tanpa jejak tindak lanjut.'],
    ['Tunjukkan berkas asli di forum agar salahnya terlihat.', 'Identitas pemohon ikut tersebar ke publik.']);
  pair('akses', service, 'Beberapa @warga kesulitan mengikuti instruksi. Tersedia jalur pendampingan langsung dan templat digital yang ramah pembaca layar.',
    'Temukan hambatan akses yang disebutkan pemohon, lalu pertahankan haknya untuk mengisi sendiri.',
    ['Pemohon di loket meminta bantuan langsung karena tidak membawa gawai.', 'Dampingi pengisian di loket dengan persetujuan pemohon.', 'Bantuan langsung mengatasi ketiadaan perangkat.'],
    ['Pemohon berada di luar kota dan meminta formulir yang bisa dibaca mandiri.', 'Kirim templat aksesibel lewat kanal resmi dan cek aksesnya.', 'Format yang sesuai memungkinkan pengisian mandiri dari jauh.'],
    ['Kirim informasi jam pendampingan kepada pemohon tersebut.', 'Informasi berguna tetapi pemohon belum bisa melanjutkan.'],
    ['Sarankan mencari keluarga untuk menyelesaikan seluruh tahapan.', 'Beban layanan beralih ke keluarga tanpa memastikan pilihan pengguna.'],
    ['Lengkapi data kosong dengan perkiraan sendiri.', 'Data tidak terverifikasi dan kendali pemohon hilang.']);
  pair('batas', service, 'Menjelang @tahap ada gangguan. SOP menyediakan pencatatan manual bila gangguan berlanjut dan rekonsiliasi saat sistem pulih.',
    'Bedakan tindakan menjaga hak saat gangguan dan memulihkan catatan sesudahnya.',
    ['Sistem kembali mati. Waktu pengajuan tinggal beberapa menit.', 'Catat permohonan @warga secara manual dan beri tanda waktu yang sah.', 'Tanda waktu melindungi hak mengajukan sebelum tenggat.'],
    ['Sistem telah pulih. Data manual kemarin belum masuk daftar hari ini.', 'Cocokkan catatan manual dengan sistem dan cek entri ganda.', 'Rekonsiliasi memastikan permohonan tercatat tepat satu kali.'],
    ['Jelaskan kondisi dan beri jadwal pembaruan status berikutnya.', 'Transparansi membantu tetapi catatan tetap perlu ditangani.'],
    ['Tunda semua permohonan sampai datang instruksi tambahan.', 'SOP sudah menyediakan langkah yang dapat segera dijalankan.'],
    ['Samakan jam penerimaan semua berkas.', 'Jejak waktu menjadi tidak dapat dipercaya.']);
  pair('status', service, 'Anda mendapat keluhan karena @bukti belum diterima. Anda dapat melacak setiap kiriman dan memproses cetak ulang sesuai SOP.',
    'Periksa status bukti dan persyaratan penerbitan ulang sebelum bertindak.',
    ['Lokasi kiriman belum diketahui. Cetak ulang baru diproses setelah pelacakan.', 'Telusuri nomor kiriman @bukti dan kabarkan hasilnya secara privat.', 'Pelacakan memastikan status kiriman asli.'],
    ['Pelacakan resmi sudah menyatakan kiriman hilang dan identitas telah cocok.', 'Jalankan prosedur cetak ulang termasuk pemeriksaan prasyarat.', 'Penerbitan pengganti memulihkan akses setelah syarat terpenuhi.'],
    ['Beri kontak pengiriman dan tawarkan bantuan bila dibutuhkan.', 'Pemohon masih harus mengoordinasikan tindak lanjut sendiri.'],
    ['Minta pemohon datang kembali esok hari tanpa memeriksa status.', 'Penundaan tidak menghasilkan informasi baru.'],
    ['Terbitkan salinan aktif tanpa memeriksa catatan.', 'Dua bukti aktif berpotensi disalahgunakan.']);
  pair('syarat', service, 'Tim menerima banyak berkas kurang lengkap untuk @tahap. Anda dapat menghubungi pemohon dan memperbarui daftar periksa.',
    'Cari apakah sumber hambatan ada di petunjuk umum atau di berkas yang segera jatuh tempo.',
    ['Petunjuk sudah benar. Ada satu pemohon yang masa perbaikannya berakhir siang ini.', 'Hubungi pemohon secara privat dengan rincian yang kurang untuk @tahap.', 'Rincian yang spesifik membantu pemohon mengejar tenggat.'],
    ['Semua berkas lama sudah ditangani. Daftar resmi daring masih memuat syarat lama.', 'Perbarui daftar periksa @tahap sesuai ketentuan dan tandai revisi.', 'Revisi menghindarkan pemohon baru dari persyaratan usang.'],
    ['Tawarkan sesi tanya jawab umum untuk menjelaskan persyaratan.', 'Sesi ini membantu pemahaman tetapi tidak langsung memperbaiki hambatan.'],
    ['Tetapkan bahwa semua pemohon harus datang lagi secara langsung.', 'Kehadiran tambahan belum tentu diperlukan dan menambah beban.'],
    ['Terima semua berkas tanpa memeriksa syarat.', 'Persyaratan tidak diterapkan secara konsisten.']);
  const network = 'Jejaring Kerja';
  pair('peran', network, 'Dalam persiapan @tahap, dua unit bekerja pada tugas yang sama. Ada daftar tugas bersama dan forum koordinasi.',
    'Cari apakah masalahnya penetapan tanggung jawab atau pelaksanaan kesepakatan.',
    ['Belum ada keputusan tentang unit yang memegang tanggung jawab akhir.', 'Sepakati penanggung jawab dan batas tugas bersama @mitra.', 'Pembagian peran menutup celah kepemilikan tugas.'],
    ['Pembagian sudah disahkan, tetapi dua unit masih memakai daftar berbeda.', 'Satukan daftar kerja mengacu pada kesepakatan yang berlaku.', 'Satu daftar membuat pelaksanaan konsisten dengan mandat.'],
    ['Minta kedua unit melaporkan kemajuan kepada Anda tiap sore.', 'Pemantauan berguna namun belum menghentikan pekerjaan ganda.'],
    ['Kerjakan sementara tugas kedua unit.', 'Hasil sementara menutupi masalah koordinasi dan kapasitas.'],
    ['Hapus pekerjaan salah satu unit tanpa membahasnya dengan mereka.', 'Ada risiko kehilangan hasil yang belum diperiksa.']);
  pair('mitra', network, 'Tim @mitra kesulitan memenuhi jadwal pengiriman data @warga. Tim Anda memiliki petugas pendamping dan opsi penjadwalan ulang bersama.',
    'Bedakan masalah keterampilan dari masalah ketersediaan waktu.',
    ['Waktu masih cukup. Petugas baru belum memahami format yang diwajibkan.', 'Tawarkan pendampingan untuk menguji contoh isian bersama.', 'Contoh bersama menutup kesenjangan pemahaman.'],
    ['Format sudah dikuasai. Waktu kirim bertabrakan dengan agenda wajib kedua unit.', 'Sepakati waktu kirim baru dengan @mitra yang tetap memenuhi batas akhir.', 'Jadwal baru menghilangkan benturan tanpa melanggar tenggat.'],
    ['Kirim ulang panduan dan minta konfirmasi jadwal kerja saat ini.', 'Konfirmasi membantu komunikasi tetapi hambatan masih ada.'],
    ['Selesaikan pekerjaan unit mitra sendiri selama beberapa hari.', 'Beban berpindah tanpa menjaga keberlanjutan kerja sama.'],
    ['Teruskan tuduhan bahwa unit mitra sengaja menghambat program.', 'Tuduhan tanpa bukti merusak kepercayaan.']);
  pair('versi', network, 'Dua laporan memuat angka @warga yang berbeda. Forum bersama berwenang menyamakan definisi dan memeriksa data sumber.',
    'Samakan definisi sebelum membandingkan angka yang seharusnya setara.',
    ['Satu unit menghitung pendaftar, unit lain menghitung penerima @bukti.', 'Sepakati definisi indikator bersama sebelum menghitung ulang.', 'Definisi yang sama membuat hasil kedua unit bisa dibandingkan.'],
    ['Definisi sudah sama dan disahkan. Entri ganda muncul di satu sumber.', 'Periksa baris ganda bersama pemilik data dan catat koreksi.', 'Pemeriksaan langsung menghilangkan sumber selisih.'],
    ['Sampaikan kedua angka beserta catatan bahwa masih ada perbedaan.', 'Ketidakpastian diakui tetapi belum diselesaikan.'],
    ['Pilih angka dari pengirim pertama.', 'Kecepatan mengirim tidak menentukan ketepatan data.'],
    ['Ambil rata-rata kedua angka dan nyatakan sebagai angka terverifikasi.', 'Angka buatan disajikan seperti hasil pemeriksaan.']);
  pair('penghubung', network, 'Menjelang @tahap, pesan penting dari @mitra sering terlewat. Ada jalur koordinasi tetap dan prosedur pengganti petugas.',
    'Bedakan masalah jalur komunikasi dan kekosongan pemegang peran.',
    ['Petugas aktif, tetapi pesan tersebar di banyak grup berbeda.', 'Pusatkan pesan dari @mitra di kanal yang disepakati dan cek penerimaan.', 'Kanal tunggal mengurangi informasi yang tercecer.'],
    ['Kanal tunggal sudah dipakai. Penghubung utama sedang cuti tanpa serah terima.', 'Koordinasikan pengganti resmi dan serah terima tugas terbuka.', 'Pengganti menjaga kesinambungan saat petugas utama absen.'],
    ['Susun rekap mingguan tentang pesan yang sempat terlewat.', 'Rekap membantu evaluasi namun pesan hari ini masih berisiko terlewat.'],
    ['Teruskan setiap pesan yang masuk ke semua grup internal lain.', 'Salinan tambahan menyulitkan penelusuran pesan utama.'],
    ['Pakai satu akun penghubung bergantian.', 'Berbagi akun menghilangkan kejelasan tanggung jawab.']);
  pair('kapasitas', network, 'Tim @mitra meminta bantuan untuk memproses @bukti. Anda dapat mengoordinasikan dukungan lintas unit.',
    'Cek siapa yang dapat membantu, lalu pastikan keputusan bersama dilaksanakan.',
    ['Jumlah petugas yang dapat dilepas belum diketahui dan layanan inti harus tetap berjalan.', 'Petakan kapasitas dan batas bantuan untuk @mitra dengan koordinator unit.', 'Pemetaan mencegah janji yang mengganggu tugas utama.'],
    ['Kapasitas disetujui dan petugas siap. Mitra belum menerima jadwal penugasan.', 'Konfirmasi pembagian sif yang disetujui kepada kedua tim.', 'Kesepakatan operasional dapat segera dijalankan.'],
    ['Tawarkan petunjuk tertulis dan catat permintaan dukungan mitra.', 'Ada respons awal tetapi bantuan personel belum jelas.'],
    ['Sarankan mitra mencari petugas sendiri dari jejaring di luar tim.', 'Peluang kerja sama internal terlewat tanpa pemeriksaan.'],
    ['Janjikan semua petugas tanpa mengecek beban.', 'Komitmen melebihi mandat dan membahayakan layanan inti.']);
  pair('sengketa', network, 'Dua unit berbeda pendapat tentang alur @tahap. SOP memberi ruang musyawarah dan keputusan koordinator bila ada kebuntuan.',
    'Cari apakah proses mencapai mufakat masih berjalan atau telah mencapai batas kewenangan.',
    ['Belum ada pembahasan bersama. Kedua pihak bersedia bertemu hari ini.', 'Fasilitasi diskusi berbasis data dengan tujuan yang disetujui.', 'Diskusi memungkinkan kedua pihak menguji alternatif.'],
    ['Diskusi dua kali menemui jalan buntu dan keputusan diperlukan hari ini.', 'Ajukan opsi beserta konsekuensinya kepada koordinator forum.', 'Koordinator memiliki mandat memutuskan kebuntuan.'],
    ['Catat usulan tiap unit dan bagikan rangkuman kepada peserta.', 'Catatan mendukung keputusan tetapi belum ada proses untuk memutuskan.'],
    ['Biarkan masing-masing unit menjalankan alurnya selama satu pekan.', 'Pemohon berisiko menerima perlakuan berbeda.'],
    ['Paksakan usulan unit Anda dengan mengatasnamakan keputusan forum.', 'Klaim kesepakatan palsu merusak kepercayaan.']);
  const culture = 'Sosial Budaya';
  pair('bahasa', culture, 'Di lokasi @mitra, sejumlah @warga mengalami kendala bahasa saat menerima petunjuk.',
    'Cocokkan dukungan bahasa dengan bentuk dan skala kebutuhan pengguna.',
    ['Satu orang sedang dilayani dan meminta penjelasan lisan dalam bahasa daerah.', 'Libatkan penerjemah layanan atas persetujuan pemohon saat konsultasi.', 'Penerjemah memfasilitasi percakapan dua arah.'],
    ['Pertemuan sudah selesai. Banyak warga meminta panduan tertulis dwibahasa untuk dibawa pulang.', 'Sediakan panduan dwibahasa yang diperiksa penutur setempat.', 'Panduan dapat digunakan kembali secara mandiri.'],
    ['Ulangi petunjuk dalam bahasa Indonesia dengan kalimat singkat.', 'Bahasa sederhana membantu sebagian pengguna tetapi kebutuhan bahasa tetap ada.'],
    ['Minta pendatang membawa penerjemah pribadi.', 'Beban akses berpindah ke pengguna.'],
    ['Dahulukan hanya orang yang lancar berbahasa Indonesia agar cepat selesai.', 'Kemampuan bahasa dijadikan dasar pembedaan layanan.']);
  pair('waktu', culture, 'Ada benturan antara jadwal @tahap dan kegiatan adat. Standar dan jumlah kesempatan harus tetap setara.',
    'Bedakan jadwal yang masih bisa disepakati dan jadwal tetap yang menyediakan mekanisme pengganti.',
    ['Jadwal masih berupa rancangan dan seluruh perwakilan tersedia untuk bermusyawarah.', 'Bahas waktu yang inklusif bersama berbagai perwakilan warga.', 'Perwakilan dapat mencegah benturan sebelum jadwal ditetapkan.'],
    ['Jadwal utama sudah final. Sesi setara yang disahkan untuk pengganti belum diumumkan.', 'Sampaikan pilihan sesi pengganti dengan syarat yang sama.', 'Sesi pengganti menjaga akses tanpa mengubah standar.'],
    ['Terangkan alasan jadwal awal kepada tokoh setempat secara pribadi.', 'Komunikasi terbuka belum memberikan jalan keluar bagi peserta.'],
    ['Serahkan penentuan waktu sepenuhnya kepada kelompok terbanyak.', 'Kebutuhan kelompok kecil dapat terabaikan.'],
    ['Gugurkan pendaftar dari daerah itu.', 'Asal daerah dijadikan dasar pencabutan kesempatan.']);
  pair('forum', culture, 'Masukan @warga diperlukan untuk evaluasi @tahap. Sebagian peserta tidak menyampaikan pendapat.',
    'Periksa alasan peserta diam sebelum menentukan bentuk partisipasi.',
    ['Peserta ingin bicara langsung, namun waktu habis dikuasai beberapa pembicara.', 'Beri giliran singkat dan setara bagi peserta yang ingin bicara.', 'Giliran yang teratur membuka ruang berbicara langsung.'],
    ['Peserta khawatir dikenali jika mengkritik tokoh setempat dan ingin identitasnya terlindungi.', 'Sediakan saluran anonim dan rangkum tanggapan @warga tanpa nama.', 'Perlindungan identitas mengurangi risiko bagi pemberi masukan.'],
    ['Perpanjang forum dengan cara diskusi yang sama seperti sebelumnya.', 'Waktu tambahan belum mengatasi penyebab peserta diam.'],
    ['Minta satu tokoh yang hadir merangkum pendapat semua kelompok.', 'Satu sudut pandang berisiko menghilangkan pengalaman kelompok lain.'],
    ['Catat peserta yang diam sebagai pihak yang setuju.', 'Diam tidak membuktikan persetujuan.']);
  pair('ejekan', culture, 'Seorang petugas menirukan logat @warga sebagai candaan. Tim memiliki mekanisme koreksi perilaku dan pendampingan.',
    'Bedakan perlindungan segera dari pemulihan dan tindak lanjut setelah kejadian.',
    ['Ejekan masih berlangsung di depan antrean dan Anda memimpin sif.', 'Hentikan candaan secara tegas dan pulihkan suasana hormat di depan @warga.', 'Intervensi langsung mencegah penghinaan berlanjut.'],
    ['Candaan sudah dihentikan koordinator. Pemohon meminta berbicara di ruang tenang.', 'Dampingi pemohon secara privat dan jelaskan opsi pengaduan.', 'Privasi dan pilihan tindak lanjut memulihkan kendali pemohon.'],
    ['Usulkan pelatihan komunikasi lintas budaya pada rapat mendatang.', 'Pencegahan jangka panjang belum memenuhi kebutuhan saat kejadian.'],
    ['Minta pemohon memaklumi kebiasaan bercanda petugas setempat.', 'Jawaban ini mengecilkan dampak perilaku pada pemohon.'],
    ['Ikut menirukan logat tersebut untuk mencairkan suasana antrean.', 'Tindakan ini memperkuat penghinaan.']);
  pair('nama', culture, 'Format nama sebagian @warga tidak sesuai contoh di panduan @bukti. SOP mengizinkan pencatatan sesuai identitas resmi.',
    'Bedakan kesalahan pada dokumen pribadi dari contoh panduan yang tidak inklusif.',
    ['Nama satu pemohon terpotong di dokumen yang harus digunakan hari ini.', 'Verifikasi identitas dan koreksi nama lengkap sesuai bukti.', 'Koreksi individual melindungi akses pemegang dokumen.'],
    ['Dokumen individual sudah sesuai. Contoh panduan masih mewajibkan nama keluarga.', 'Tambahkan contoh format nama yang beragam sesuai aturan.', 'Contoh beragam menghilangkan kesan bahwa semua orang memiliki nama keluarga.'],
    ['Jelaskan secara umum bahwa setiap daerah memiliki tradisi nama.', 'Penghargaan terhadap keragaman perlu diikuti perbaikan operasional.'],
    ['Sarankan penggunaan singkatan meski pemohon keberatan atas perubahan.', 'Singkatan bisa menimbulkan perbedaan dengan identitas resmi.'],
    ['Tambahkan nama keluarga rekaan agar semua dokumen tampak seragam.', 'Data identitas menjadi tidak benar.']);
  pair('ruang', culture, 'Pertemuan @mitra melibatkan peserta dengan kebutuhan budaya dan keyakinan yang beragam. Tersedia ruang dan waktu yang fleksibel.',
    'Tanyakan kebutuhan nyata dan tindak lanjuti kesepakatan tanpa menebak kebutuhan dari identitas.',
    ['Belum ada informasi tentang dukungan yang diinginkan peserta.', 'Tanyakan kebutuhan secara sukarela dan jaga kerahasiaannya.', 'Informasi langsung menghindari asumsi tentang suatu kelompok.'],
    ['Kebutuhan sudah disepakati. Ruang tenang yang dijanjikan masih terkunci.', 'Koordinasikan pembukaan ruang sesuai kesepakatan peserta.', 'Fasilitas yang siap dipakai memenuhi komitmen panitia.'],
    ['Sampaikan kembali pernyataan panitia tentang sikap saling menghargai.', 'Imbauan mendukung suasana tetapi fasilitas belum dipastikan.'],
    ['Gunakan kebiasaan kelompok terbesar sebagai acuan bagi seluruh peserta.', 'Kebutuhan yang berbeda dapat luput.'],
    ['Pisahkan peserta berdasarkan dugaan keyakinan dari nama masing-masing.', 'Pengelompokan mengandalkan stereotip dan melanggar privasi.']);
  const tech = 'Adaptasi Teknologi';
  pair('akses-data', tech, 'Tautan berkas @warga pernah terbuka bagi pihak yang tidak berwenang. Insiden sudah dilaporkan. SOP mengatur pembatasan dan evaluasi akses.',
    'Periksa apakah paparan masih berlangsung. Jaga bukti untuk pemeriksaan tim.',
    ['Akses publik masih aktif, log tersimpan otomatis dan Anda berwenang mengubah izin.', 'Batasi tautan ke penerima sah dan konfirmasi izin efektif.', 'Pembatasan menghentikan paparan lanjutan.'],
    ['Akses publik sudah dicabut dan diuji. Tim membutuhkan cakupan pengguna terdampak.', 'Telusuri log dengan petugas berwenang dan catat dampak.', 'Log mendukung penilaian cakupan insiden.'],
    ['Ingatkan tim agar memeriksa izin sebelum berbagi berkas lagi.', 'Pencegahan ke depan tidak menyelesaikan insiden sekarang.'],
    ['Minta penerima menghapus pesan lalu anggap akses sudah aman.', 'Menghapus pesan belum tentu menonaktifkan tautan.'],
    ['Hapus riwayat akses untuk menghindari salah tafsir pemeriksa.', 'Bukti pemeriksaan hilang.']);
  pair('rilis', tech, 'Ada versi baru aplikasi untuk penerbitan @bukti. Tim mengatur uji fungsi dan dukungan pengguna.',
    'Bedakan kesiapan perangkat lunak dari kesiapan petugas memakainya.',
    ['Fungsi cetak belum pernah diuji. Lingkungan uji dan data simulasi sudah siap.', 'Uji alur cetak memakai data simulasi dan catat hasilnya.', 'Pengujian mendeteksi kegagalan fungsi sebelum berdampak.'],
    ['Uji cetak sudah lulus. Petugas masih keliru memakai menu baru saat simulasi.', 'Latih petugas lewat simulasi menu baru dan cek penguasaan.', 'Praktik langsung menutup kesenjangan keterampilan.'],
    ['Kirim catatan perubahan aplikasi dan minta tim membacanya.', 'Pengetahuan tertulis belum membuktikan kesiapan.'],
    ['Tunda pemakaian versi baru tanpa mencatat kendala yang dihadapi.', 'Tim kehilangan dasar untuk memperbaiki hambatan.'],
    ['Coba semua fungsi memakai data pribadi asli di komputer bersama.', 'Data pemohon terpapar dalam proses uji.']);
  pair('salinan', tech, 'Data @tahap dipindahkan ke sistem baru. SOP mewajibkan cadangan teruji dan verifikasi hasil migrasi.',
    'Kenali tahap migrasi. Amankan pemulihan sebelum perubahan, uji kesesuaian data setelahnya.',
    ['Pemindahan belum dimulai. Cadangan terakhir belum pernah diuji pulih.', 'Uji pemulihan cadangan di lingkungan terpisah yang aman.', 'Uji pulih memastikan opsi kembali bila migrasi gagal.'],
    ['Cadangan sudah teruji. Migrasi selesai tetapi jumlah entri tujuan berbeda.', 'Cocokkan catatan sumber dan tujuan lalu telusuri selisih.', 'Pemeriksaan entri menunjukkan letak kehilangan atau duplikasi.'],
    ['Bagikan jadwal migrasi ke tim operasional.', 'Jadwal membantu koordinasi namun belum menguji integritas data.'],
    ['Cek tampilan awal dan anggap semua catatan sudah lengkap.', 'Tampilan awal tidak mencakup keseluruhan data.'],
    ['Hapus data sumber sebelum verifikasi untuk menghemat ruang.', 'Pemulihan dan perbandingan bisa kehilangan sumber acuan.']);
  pair('pesan', tech, 'Pesan yang mengatasnamakan @mitra meminta petugas memperbarui akun melalui tautan asing. Tim keamanan sudah menerima laporan.',
    'Cari tanda apakah akun sudah terpapar atau masih dalam tahap pencegahan.',
    ['Belum ada yang membuka tautan. Pengirim belum terverifikasi dan pesan masih beredar.', 'Peringatkan tim dan konfirmasi melalui kontak resmi terpisah.', 'Verifikasi independen mencegah orang mengikuti pesan palsu.'],
    ['Peringatan tim sudah disampaikan. Anda baru tahu akun Anda dipakai pihak lain.', 'Amankan akun sesuai SOP dan minta admin mencabut seluruh sesi aktif.', 'Pengamanan akun membatasi penyalahgunaan yang sedang terjadi.'],
    ['Simpan waktu penerimaan dan identitas pengirim untuk evaluasi.', 'Bukti berguna tetapi risiko langsung belum dibatasi.'],
    ['Hapus pesan di perangkat sendiri dan tunggu arahan berikutnya.', 'Menghilangkan pesan lokal belum melindungi tim atau akun.'],
    ['Buka tautan dan masukkan kredensial untuk memeriksa keasliannya.', 'Kredensial diserahkan ke tujuan yang belum diverifikasi.']);
  pair('ringkasan', tech, 'Tim memakai alat bantu AI yang disetujui untuk merangkum umpan balik @warga. SOP mensyaratkan anonimisasi serta pemeriksaan manusia.',
    'Tentukan apakah risiko muncul pada masukan atau hasil olahan.',
    ['Bahan belum diproses. Berkas masih memuat nomor identitas pemohon.', 'Singkirkan identitas dan periksa ulang berkas masukan.', 'Minimisasi melindungi informasi pribadi sebelum pemrosesan.'],
    ['Masukan sudah anonim. Ringkasan memuat angka yang berbeda dari sumber.', 'Bandingkan ringkasan dengan sumber dan perbaiki hasilnya.', 'Verifikasi manusia mencegah angka keliru dipakai mengambil keputusan.'],
    ['Catat nama alat dan tujuan penggunaannya dalam laporan kerja.', 'Jejak pemakaian penting tetapi belum mengendalikan risiko utama.'],
    ['Andalkan pengaturan bawaan alat.', 'Kewajiban pemeriksaan manusia belum dijalankan.'],
    ['Uji berkas asli di aplikasi publik.', 'Ada paparan data pada layanan yang belum disetujui.']);
  pair('ganda', tech, 'Setelah pembaruan sistem, nomor @bukti tercatat ganda. Tim memiliki prosedur penghentian sementara dan koreksi tercatat.',
    'Periksa apakah kesalahan masih diproduksi atau tinggal memperbaiki dampaknya.',
    ['Sistem masih membuat nomor ganda. Jalur cadangan tervalidasi tersedia.', 'Alihkan ke jalur cadangan dan laporkan modul yang gagal.', 'Jalur cadangan menjaga layanan sambil membatasi kesalahan baru.'],
    ['Modul sudah diperbaiki. Duplikasi lama masih menghalangi @tahap.', 'Cocokkan nomor ganda dengan sumber dan catat perbaikan.', 'Rekonsiliasi memperbaiki dampak yang masih dirasakan pengguna.'],
    ['Informasikan gangguan dan waktu pembaruan kepada pengguna.', 'Keterbukaan membantu tetapi duplikasi masih memerlukan penanganan.'],
    ['Minta setiap pemohon mengirim ulang berkas melalui aplikasi.', 'Pengajuan ulang dapat memperbanyak duplikasi.'],
    ['Hapus semua baris dengan nomor ganda.', 'Entri sah berisiko dihapus dan hak pemohon hilang.']);
  const profession = 'Profesionalisme';
  pair('benturan', profession, 'Atasan meminta dua laporan @tahap selesai hari ini. Waktu cukup untuk satu laporan lengkap dan satu ringkasan.',
    'Tentukan apakah keputusan prioritas masih perlu persetujuan atau sudah dapat dijalankan.',
    ['Atasan belum menetapkan urutan dan kedua unit meminta laporan lengkap.', 'Ajukan perkiraan waktu dan minta penetapan prioritas.', 'Pihak yang berwenang dapat memilih berdasarkan konsekuensi nyata.'],
    ['Atasan sudah menyetujui pembagian hasil. Penerima belum mengetahuinya.', 'Konfirmasi keluaran yang disetujui lalu kerjakan sesuai urutan.', 'Tindakan ini mengubah keputusan menjadi komitmen yang jelas.'],
    ['Mulai bagian yang dipakai bersama oleh kedua laporan dahulu.', 'Ada kemajuan tetapi ekspektasi penerima belum diselaraskan.'],
    ['Utamakan laporan yang paling mudah tanpa memberi kabar ke unit lain.', 'Pilihan pribadi menggantikan pertimbangan kebutuhan unit.'],
    ['Tandai kedua laporan sudah lengkap agar indikator harian terpenuhi.', 'Catatan capaian tidak mencerminkan pekerjaan sebenarnya.']);
  pair('temuan', profession, 'Anda menemukan kesalahan hitung pada rekap @warga yang menjadi tanggung jawab Anda. Tersedia prosedur koreksi versi dan pemberitahuan.',
    'Telusuri sejauh mana angka salah sudah dipakai sebelum menentukan urutan koreksi.',
    ['Kesalahan hanya ada pada draf pribadi yang belum dikirim.', 'Hitung ulang dari sumber dan catat perubahan sebelum rilis.', 'Perbaikan di sumber mencegah angka salah masuk laporan.'],
    ['Rekap sudah beredar dan akan dipakai rapat yang dimulai sekarang.', 'Peringatkan penerima agar menahan penggunaan versi keliru.', 'Peringatan menghentikan keputusan yang didasarkan pada angka salah.'],
    ['Mintakan pemeriksaan tambahan kepada rekan setelah jam rapat.', 'Pemeriksaan membantu tetapi waktunya dapat terlambat.'],
    ['Tunggu pertanyaan dari penerima sebelum membahas kekeliruan.', 'Anda membiarkan risiko yang telah diketahui.'],
    ['Ubah angka sumber tanpa catatan agar cocok dengan rekap yang dibuat.', 'Manipulasi menghilangkan integritas bukti.']);
  pair('titipan', profession, 'Kerabat mengajukan permohonan @bukti melalui prosedur biasa. Ada mekanisme pengalihan pemeriksa dan pengawasan konflik kepentingan.',
    'Kenali peran Anda sebelum memutuskan perlu mundur dari pemeriksaan atau memeriksa kepatuhan proses.',
    ['Nama Anda masih tercantum sebagai pemeriksa dan atasan belum mengetahui hubungan itu.', 'Ungkap hubungan keluarga dan minta pengalihan pemeriksa kepada atasan.', 'Pengungkapan memungkinkan pengalihan sebelum keputusan.'],
    ['Pengalihan sudah disetujui. Anda masih menerima notifikasi akses berkas kerabat.', 'Minta admin menutup akses lama dan konfirmasi pengalihannya.', 'Penutupan akses membuat pemisahan peran benar-benar berjalan.'],
    ['Ingatkan kerabat untuk selalu menggunakan jalur layanan resmi.', 'Pesan yang tepat belum mengatasi posisi Anda dalam proses.'],
    ['Menjauh dari komunikasi tim tanpa menyampaikan alasannya.', 'Tim tidak mengetahui konflik yang harus dikelola.'],
    ['Periksa sendiri berkas kerabat sebelum diserahkan ke petugas lain.', 'Keterlibatan pribadi mengganggu independensi pemeriksaan.']);
  pair('serah', profession, 'Sif Anda berakhir sebelum semua @bukti selesai diproses. SOP mewajibkan daftar pekerjaan terbuka dan konfirmasi penerima.',
    'Bedakan catatan serah terima dari kepastian ada petugas yang menerima tanggung jawab.',
    ['Petugas pengganti sudah hadir. Status berkas belum tercatat.', 'Lengkapi catatan status, tenggat, dan kendala tiap berkas.', 'Catatan lengkap mencegah langkah penting terlewat.'],
    ['Daftar sudah lengkap. Pengganti berhalangan dan koordinator masih ada.', 'Koordinasikan penerima pengganti dan pastikan konfirmasinya.', 'Ada orang yang benar-benar mengambil alih pekerjaan.'],
    ['Sampaikan informasi umum pergantian sif di kanal kerja internal.', 'Informasi awal belum memastikan penanganan berkas terbuka.'],
    ['Letakkan daftar di meja petugas dan anggap pekerjaan telah dialihkan.', 'Belum ada kepastian bahwa tugas diterima.'],
    ['Tutup semua pekerjaan yang belum selesai agar tidak terbawa ke sif baru.', 'Status palsu dapat menghilangkan permohonan sah.']);
  pair('bahan', profession, 'Bahan untuk menerbitkan @bukti terbatas. Unit mengizinkan redistribusi stok dan permintaan tambahan melalui prosedur resmi.',
    'Periksa sumber daya yang sah dan waktu yang diperlukan untuk mendapatkannya.',
    ['Unit sebelah memiliki stok bebas yang dapat dialihkan hari ini. Layanan segera dibuka.', 'Ajukan pengalihan stok tersedia dan catat mutasinya.', 'Redistribusi sah dapat menjaga operasi hari ini.'],
    ['Pengecekan menunjukkan semua unit kekurangan stok. Jendela permintaan resmi segera tutup.', 'Ajukan kebutuhan tambahan resmi disertai data kekurangan.', 'Permintaan berbukti menangani kekurangan menyeluruh.'],
    ['Hitung ulang kebutuhan minimum dan susun prioritas pemakaian.', 'Penghematan membantu tetapi belum mendapatkan tambahan bahan.'],
    ['Tunggu petugas gudang bertindak sendiri.', 'Penundaan memperbesar risiko berhentinya layanan.'],
    ['Ambil persediaan unit lain tanpa persetujuan dan lengkapi catatan nanti.', 'Penguasaan stok tanpa otorisasi merusak akuntabilitas.']);
  pair('terlambat', profession, 'Rekan terlambat memasukkan data @warga dan Anda bertanggung jawab menggabungkan hasil. Ada pendampingan dan jalur eskalasi.',
    'Timbang riwayat dukungan, batas waktu, dan siapa yang dapat menghilangkan hambatan.',
    ['Kendala baru muncul sekali, penyebab belum diketahui dan masih ada waktu.', 'Tanyakan kendala dan sepakati bantuan dengan titik cek.', 'Dialog mengungkap penyebab sekaligus menjaga tanggung jawab rekan.'],
    ['Dua kali pendampingan gagal. Perlu tambahan petugas yang hanya bisa ditugaskan atasan.', 'Laporkan progres dan ajukan dukungan spesifik ke atasan.', 'Keputusan sumber daya dapat diambil pada tingkat yang berwenang.'],
    ['Kirim pengingat tenggat dan tawarkan contoh berkas yang benar.', 'Ada dukungan dasar tetapi penyebab keterlambatan belum ditangani.'],
    ['Ambil alih seluruh porsi rekan tanpa membahas dampak ke tugas Anda.', 'Beban baru bisa menghambat konsolidasi dan menutupi masalah.'],
    ['Tunggu tanpa tindakan hingga waktu habis.', 'Tanggung jawab menggabungkan hasil diabaikan.']);
  const civic = 'Anti-radikalisme';
  pair('pesan-benci', civic, 'Di forum @program muncul pesan yang mengajak mengucilkan suatu kelompok. Anda moderator, bukti sudah tersimpan. SOP mengatur moderasi dan pelaporan.',
    'Pisahkan pengendalian sebaran yang sedang terjadi dari pemeriksaan bukti oleh petugas berwenang.',
    ['Unggahan masih terlihat dan mulai diteruskan oleh anggota.', 'Batasi unggahan sesuai aturan dan ingatkan tata tertib forum @program.', 'Moderasi menghentikan penyebaran aktif dalam forum.'],
    ['Unggahan sudah dibatasi. Bukti ajakan berulang belum diterima pengelola kanal pengaduan.', 'Kirim bukti terbatas kepada petugas pengaduan resmi.', 'Pelaporan memungkinkan tindak lanjut sesuai kewenangan.'],
    ['Usulkan agenda literasi bermedia dalam pertemuan berikutnya.', 'Literasi membantu pencegahan tetapi insiden masih perlu ditangani.'],
    ['Keluar dari forum tanpa menyerahkan tugas kepada moderator lain.', 'Tanggung jawab moderasi ditinggalkan.'],
    ['Unggah isi pesan dan identitas pengirim.', 'Konten berbahaya tersebar lebih luas dan privasi terancam.']);
  pair('isu', civic, 'Beredar kabar bahwa @mitra melarang kelompok tertentu mengikuti @tahap. Anda ditugaskan menangani informasi resmi.',
    'Pastikan status verifikasi. Pisahkan dugaan perlakuan diskriminatif dari koreksi kabar yang keliru.',
    ['Sumber kabar belum jelas dan petugas lapangan belum dimintai konfirmasi.', 'Cek aturan dan fakta pelaksanaan melalui jalur tepercaya.', 'Pemeriksaan mencegah kesimpulan sebelum ada bukti.'],
    ['Verifikasi lengkap membuktikan kabar itu keliru. Warga mulai mengurungkan keikutsertaan.', 'Terbitkan klarifikasi terverifikasi beserta jalur pengaduan.', 'Klarifikasi memulihkan akses warga yang terdampak kabar keliru.'],
    ['Ajak warga menjaga ketenangan dan tidak membagikan kabar itu.', 'Imbauan membatasi kepanikan tetapi belum menjelaskan faktanya.'],
    ['Abaikan kabar tersebut agar perdebatan di antara warga mereda.', 'Kekhawatiran publik berpotensi bertahan tanpa pemeriksaan.'],
    ['Tuduh kelompok tertentu sebagai penyebar tanpa memeriksa sumber.', 'Tuduhan kolektif memperkuat prasangka.']);
  pair('keselamatan', civic, 'Seorang @warga menerima ancaman kekerasan terkait identitasnya di lokasi @tahap. Protokol mencakup perlindungan segera dan bantuan lanjutan.',
    'Utamakan keselamatan saat ancaman aktif. Setelah aman, jaga privasi dan akses dukungan.',
    ['Ancaman masih berlangsung dan petugas keamanan belum mengetahui kejadian.', 'Aktifkan bantuan darurat dan arahkan warga ke tempat aman.', 'Respons petugas terlatih menangani risiko fisik langsung.'],
    ['Petugas telah mengamankan lokasi. Korban meminta bantuan menyampaikan laporan secara privat.', 'Dampingi pelaporan privat dan hubungkan ke dukungan resmi.', 'Korban memperoleh akses bantuan dengan kendali atas informasinya.'],
    ['Catat kronologi dari tempat aman untuk pemeriksaan lanjutan.', 'Kronologi membantu pemeriksaan, namun kebutuhan langsung korban belum dipenuhi.'],
    ['Tunggu pernyataan publik dari penyelenggara sebelum membantu.', 'Penundaan mengabaikan kebutuhan korban.'],
    ['Ajak massa mendatangi orang yang diduga terlibat untuk menghakimi.', 'Mobilisasi massa memperbesar ancaman kekerasan.']);
  pair('label', civic, 'Ada tuduhan ekstremisme terhadap relawan @mitra berdasarkan penampilan. SOP melindungi hak relawan dan memeriksa tindakan konkret.',
    'Bedakan ekspresi pribadi dari bukti perilaku yang mengancam orang lain.',
    ['Satu-satunya dasar adalah penampilan. Relawan hendak ditolak bertugas.', 'Cegah pengucilan dan ingatkan standar penilaian perilaku.', 'Keputusan berbasis perilaku melindungi relawan dari stigma.'],
    ['Stigma sudah dihentikan. Ada laporan terpisah berisi bukti ajakan kekerasan yang perlu ditelaah.', 'Sampaikan bukti perilaku yang relevan melalui jalur resmi.', 'Pemeriksaan terbatas memungkinkan penilaian bukti secara adil.'],
    ['Jadwalkan diskusi umum tentang keragaman di organisasi.', 'Pendidikan umum belum menangani keputusan dalam kasus ini.'],
    ['Pindahkan relawan diam-diam demi meredakan perdebatan tim.', 'Relawan tetap mendapat perlakuan berbeda tanpa pemeriksaan.'],
    ['Susun daftar orang berbahaya dari cara berpakaian.', 'Pelabelan berdasarkan penampilan diskriminatif dan berbahaya.']);
  pair('materi', civic, 'Materi orientasi @program dilaporkan memuat ajakan permusuhan. Anda bertanggung jawab atas penerbitan dan koreksi materi.',
    'Tentukan bagian yang masih bisa dicegah dan bagian yang perlu dikoreksi setelah beredar.',
    ['Naskah belum terbit dan laporan masih harus diperiksa sebelum rilis hari ini.', 'Tahan rilis sementara dan telaah bagian yang dilaporkan.', 'Penelaahan sebelum rilis menjaga akurasi dan mencegah penyebaran.'],
    ['Versi lama sudah beredar. Hasil pemeriksaan dan versi koreksi sudah disahkan.', 'Tarik versi lama dan kirim koreksi resmi ke para penerima.', 'Koreksi menjangkau orang yang telah menerima materi bermasalah.'],
    ['Bahas standar bahasa inklusif dalam rapat editorial berikutnya.', 'Pencegahan berikutnya perlu disertai tindakan atas versi sekarang.'],
    ['Serahkan seluruh keputusan ke penyusun tanpa batas waktu pemeriksaan.', 'Penanggung jawab penerbitan tidak menjaga kendali proses.'],
    ['Tampilkan potongan bermasalah ke publik untuk memancing perdebatan.', 'Sebaran pesan permusuhan bertambah luas.']);
  pair('paksaan', civic, 'Ada laporan bahwa panitia memaksa @warga mendukung kelompok intoleran untuk memperoleh @bukti. Pengaduan diterima secara rahasia.',
    'Jaga akses yang setara dan tindak lanjuti bukti pemaksaan tanpa mengumumkan identitas.',
    ['Pemohon masih di loket dan ditahan prosesnya meski syarat sah lengkap. Anda memimpin layanan.', 'Pastikan penerbitan @bukti diproses sesuai syarat resmi tanpa paksaan.', 'Hak pemohon dipulihkan saat itu juga.'],
    ['Hak pemohon sudah dipulihkan. Pelapor setuju meneruskan bukti ke tim yang berwenang.', 'Teruskan bukti secara terbatas sesuai prosedur pengaduan.', 'Pemeriksaan resmi dapat mencegah pemaksaan berulang.'],
    ['Kirim pengingat netralitas kepada semua petugas setelah sif.', 'Pengingat umum belum menyelesaikan kasus konkret.'],
    ['Sarankan pelapor datang kembali saat petugas lain berjaga.', 'Pelapor dibebani akibat penyimpangan petugas.'],
    ['Minta pemohon mengikuti tuntutan panitia agar berkas segera selesai.', 'Petugas ikut melanggengkan pemaksaan.']);
  window.registerCPNSQuestions({ bucket: 'SKD_TKP', packId: 'latihan-prioritas-147', questions });
})();
