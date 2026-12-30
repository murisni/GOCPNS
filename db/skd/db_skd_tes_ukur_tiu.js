/* Naskah latihan orisinal untuk Tes Ukur SKD. */
(() => {
  const rows = [
    ['pola-silogisme-tollens', 'Jika ruang pendingin lulus pemeriksaan awal, panel menampilkan kode siap pakai. Pagi ini panel tidak menampilkan kode siap pakai. Dari dua premis ini, simpulan mana yang pasti?',
      ['Ruang pendingin tidak lulus pemeriksaan awal', 'Panel belum pernah menerima perawatan', 'Kode siap pakai menyebabkan kegagalan pemeriksaan', 'Ruang pendingin lulus pemeriksaan awal', 'Petugas salah memasukkan kode ruang pendingin'],
      ['Tuliskan lulus → kode muncul.', 'Karena akibat yang dijamin tidak terjadi, syarat yang menjaminnya juga tidak terjadi. Premis tidak menjelaskan penyebab kegagalan.']],
    ['pola-silogisme-rantai', 'Jika daftar alat sudah lengkap, gudang menyerahkan peti. Jika gudang menyerahkan peti, tim menandatangani berita acara. Jika berita acara ditandatangani, salinan terkirim ke pos. Hari ini daftar alat sudah lengkap. Apa yang pasti?',
      ['Salinan berita acara terkirim ke pos', 'Hanya satu salinan berita acara diterbitkan', 'Tim menandatangani berita acara sebelum gudang menyerahkan peti', 'Petugas pos sebelumnya memeriksa daftar alat', 'Gudang menyerahkan peti hanya jika daftar alat lengkap'],
      ['Susun rantai daftar lengkap → peti diserahkan → berita acara ditandatangani → salinan dikirim.', 'Premis pertama terpenuhi sehingga akibat terakhir mengikuti.']],
    ['pola-silogisme-terpisah', 'Tidak satu pun alat ukur yang rusak dapat dipinjam. Semua alat di lemari K rusak. Sebagian alat pinjaman disimpan di lemari L. Pernyataan mana yang pasti?',
      ['Tidak ada alat di lemari K yang dapat dipinjam', 'Semua alat yang tidak dapat dipinjam berada di lemari K', 'Semua alat di lemari L dapat dipinjam', 'Alat di lemari K dapat dipinjam setelah dipindah ke lemari L', 'Semua alat yang tidak rusak pasti dapat dipinjam'],
      ['Alat di K termasuk kelompok rusak, sedangkan kelompok rusak terpisah dari kelompok yang dapat dipinjam.', 'Diketahui sebagian alat pinjaman ada di L. Premis ini tidak memberi informasi tentang seluruh isi L.']],
    ['pola-silogisme-negasi-semua', 'Aturan uji menyatakan, “Semua perangkat yang diperbaiki memiliki log kalibrasi.” Catatan audit menyatakan bahwa aturan itu gagal dipenuhi. Pernyataan mana yang pasti benar?',
      ['Ada perangkat yang diperbaiki tetapi tidak memiliki log kalibrasi', 'Semua perangkat yang diperbaiki tidak memiliki log kalibrasi', 'Ada perangkat yang tidak diperbaiki tetapi memiliki log kalibrasi', 'Tidak ada perangkat di ruang kerja yang memiliki log kalibrasi', 'Jumlah perangkat yang diperbaiki sama dengan jumlah log'],
      ['Untuk menyangkal klaim semua, cukup satu anggota kelompok tidak memenuhi sifatnya.', 'Cari anggota yang tetap termasuk kelompok diperbaiki, tetapi tidak mempunyai log.']],
    ['pola-induktif-pengganggu', 'Dalam uji layanan A, pemohon menggunakan formulir satu halaman di loket dengan dua petugas. Dalam uji B, formulirnya dua halaman dan hanya ada satu petugas. Uji A selesai lebih cepat. Bukti tambahan mana paling membantu menilai pengaruh panjang formulir?',
      ['Bandingkan kedua formulir pada jumlah petugas dan jenis permohonan yang sama', 'Bandingkan loket A dua kali dengan formulir yang sama', 'Ulangi kedua uji dengan jumlah petugas awal tanpa mengubah skenario', 'Tanyakan desain yang tampak lebih singkat kepada petugas loket A', 'Bandingkan jumlah formulir yang dicetak untuk A dan B'],
      ['Dua faktor berubah sekaligus, panjang formulir dan jumlah petugas.', 'Samakan sumber perbedaan lain agar selisih waktu dapat dikaitkan lebih kuat dengan formulir.']],
    ['induktif-batas-klaim', 'Empat puluh pelanggan yang datang pada Sabtu pagi ditanya tentang jam pelayanan. Sebanyak 31 orang memilih jam pagi. Tidak ada responden pada hari kerja. Kesimpulan mana paling didukung?',
      ['Mayoritas responden Sabtu pagi yang ditanya memilih jam pagi', 'Mayoritas seluruh pelanggan memilih jam pagi', 'Pelanggan hari kerja lebih menyukai jam pagi daripada jam sore', 'Memindahkan layanan ke jam pagi akan meningkatkan kunjungan', 'Sembilan responden sisanya pasti hanya bisa datang hari kerja'],
      ['Bukti langsung mencakup 31 dari 40 responden pada Sabtu pagi.', 'Simpulan tentang semua pelanggan membutuhkan sampel yang mencakup pengguna hari lain.']],
    ['induktif-memperlemah', 'Pengelola menyimpulkan layar petunjuk baru menurunkan jumlah orang salah antre. Kesimpulan itu didasarkan pada perbandingan minggu terakhir dan minggu sebelumnya. Temuan mana paling melemahkan simpulan sebab-akibat tersebut?',
      ['Pada minggu pemasangan, petugas baru mengarahkan pemohon di pintu sebelum mereka masuk antrean', 'Layar petunjuk menampilkan nomor ruang secara lebih terang', 'Seorang pemohon menyebut layar mudah dilihat dari pintu masuk', 'Pemasangan layar dilakukan pada malam hari sehingga layanan tidak berhenti', 'Catatan salah antre minggu terakhir memakai definisi kejadian yang sama'],
      ['Temuan yang melemahkan menghadirkan penyebab alternatif untuk penurunan.', 'Petugas di pintu bisa mencegah salah antre tanpa bantuan layar. Pembuktian pengaruh layar perlu memisahkan dua perubahan itu.']],
    ['pola-analitis-urutan', 'Lima berkas J, K, L, M, dan N diperiksa satu demi satu. M tepat sesudah N. K diperiksa sesudah M. L diperiksa sebelum N, sedangkan J diperiksa sesudah K. Berkas mana tepat di tengah?',
      ['M', 'N', 'K', 'L', 'J'],
      ['Jadikan N–M pasangan berurutan.', 'Rantai lengkapnya L–N–M–K–J, sehingga posisi ketiga ditempati M.']],
    ['pola-analitis-cocok', 'Fitri, Gina, dan Hana masing-masing menyiapkan tepat satu bahan berbeda dan bekerja di hari berbeda. Bahannya peta, laporan, dan kuitansi. Hari kerja Senin, Selasa, dan Rabu. Fitri bekerja Rabu. Laporan disiapkan Selasa oleh orang selain Gina. Gina tidak menyiapkan peta. Apa yang disiapkan Fitri?',
      ['Peta', 'Laporan', 'Kuitansi', 'Peta atau kuitansi sama mungkin', 'Belum cukup data untuk menentukan'],
      ['Fitri bukan pekerja Selasa. Gina juga tidak menyiapkan laporan, sehingga Hana membuat laporan Selasa.', 'Gina mendapat kuitansi karena laporan dan peta tidak mungkin baginya. Bahan tersisa untuk Fitri adalah peta.']],
    ['pola-analitis-tim', 'Akan dipilih tiga dari Dina, Eka, Fikri, Gita, dan Helmi. Dina harus dipilih. Jika Eka dipilih, Fikri tidak boleh dipilih. Gita boleh dipilih hanya jika Fikri dipilih. Helmi dan Dina harus berada dalam tim yang sama. Siapa pasti tidak dipilih?',
      ['Gita', 'Eka', 'Fikri', 'Helmi', 'Dina'],
      ['Dina dan Helmi mengisi dua dari tiga tempat.', 'Gita memerlukan Fikri, sehingga memilih Gita akan memerlukan dua tempat tambahan. Tempat tersisa hanya satu.']],
    ['pola-logika-lanjutan-jadwal-pasti', 'Empat sesi R, S, T, dan U masing-masing memakai satu dari empat slot. S ditaruh tepat dua slot sesudah R. T sebelum S. U sesudah T dan bukan di slot terakhir. Sesi apa di slot kedua?',
      ['R', 'T', 'U', 'S', 'Tidak dapat dipastikan'],
      ['Pasangan slot R–S hanya (1, 3) atau (2, 4).', 'Jika R di slot 1 dan S di slot 3, T harus di slot 2 dan U terpaksa terakhir. Jadi R–S di (2, 4), T di 1, U di 3. Posisi kedua ditempati R.']],

    ['berhitung-operasi-dasar', 'Didefinisikan a ◇ b = (a + 2b) ÷ (a − b). Berapa nilai (10 ◇ 4) + (11 ◇ 3)?',
      ['5,125', '4,75', '5', '5,5', '6,125'],
      ['10 ◇ 4 = 18 ÷ 6 = 3. 11 ◇ 3 = 17 ÷ 8 = 2,125.', 'Jumlah keduanya 5,125.']],
    ['pola-berhitung-bagi-pecahan', 'Berapa hasil 2¾ ÷ (1⅙ − ⅝)?',
      ['66/13', '13/66', '33/7', '44/13', '6'],
      ['Penyebut: 7/6 − 5/8 = 28/24 − 15/24 = 13/24.', '2¾ = 11/4. Kalikan dengan kebalikan 24/13 sehingga hasilnya 66/13.']],
    ['pola-berhitung-selisih-dua-akar', 'Sederhanakan √(26 − 2√105).',
      ['√21 − √5', '√21 + √5', '√15 − √7', '√26 − √105', '√19 − √7'],
      ['Cari dua bilangan dengan jumlah 26 dan hasil kali 105. Pasangannya 21 dan 5.', 'Kuadrat (√21 − √5) menghasilkan isi akar. Selisih ini positif sehingga sesuai dengan akar utama.']],
    ['berhitung-teleskopik', 'Hitung 1/(8×9) + 1/(9×10) + 1/(10×11) + … + 1/(15×16).',
      ['1/16', '1/8', '1/24', '1/32', '3/16'],
      ['Ubah tiap suku 1/[k(k+1)] menjadi 1/k − 1/(k+1).', 'Suku dalam saling hapus. Tersisa 1/8 − 1/16 = 1/16.']],
    ['pola-berhitung-pangkat-sama', 'Berapa hasil 9⁸ ÷ 27⁴?',
      ['81', '27', '243', '9', '729'],
      ['Gunakan basis 3. 9⁸ = 3¹⁶ dan 27⁴ = 3¹².', 'Dengan basis sama, kurangkan pangkatnya. 3⁴ = 81.']],

    ['pola-deret-selisih-bertingkat', 'Dengan selisih kedua tetap, lengkapi 14, 23, 39, 62, 92, ….',
      ['129', '122', '127', '136', '137'],
      ['Selisihnya 9, 16, 23, 30. Semua selisih bertambah 7.', 'Selisih selanjutnya 37. Tambahkan ke 92 sehingga hasilnya 129.']],
    ['pola-deret-tabel-beda-kedua', 'Selisih kedua nilai antarsuku tetap. Berapa nilai pada kotak terakhir?',
      ['31', '25', '30', '33', '36'],
      ['Selisih pertama 5 dan 8. Selisih kedua adalah 3.', 'Selisih berikutnya 11, sehingga nilai akhir adalah 20 + 11 = 31.'],
      { sequenceTable: [[12, 7], [13, 12], [14, 20], [15, '?']], horizontal: true }],
    ['deret-tiga-larik', 'Lengkapi urutan dengan tiga larik yang berselang: 12, 31, 4, 18, 26, 12, 24, 21, 36, 30, 16, 108, …, …, ….',
      ['36, 11, 324', '36, 21, 216', '35, 11, 324', '36, 12, 316', '42, 11, 324'],
      ['Kelompok indeks 1, 4, 7, 10 bertambah 6. Kelompok 2, 5, 8, 11 berkurang 5.', 'Kelompok 3, 6, 9, 12 dikali 3. Terapkan ketiga aturan untuk mendapat 36, 11, 324.']],

    ['banding-selisih-kuadrat', 'x berada di antara 11 dan 13. Bandingkan P = (x − 10)² dan Q = (x − 14)².',
      ['Hubungan P dan Q tidak dapat ditentukan', 'P selalu lebih besar dari Q', 'Q selalu lebih besar dari P', 'P selalu sama dengan Q', 'P selalu dua kali Q'],
      ['Titik tengah antara 10 dan 14 adalah 12. Kedua kuadrat sama di titik ini.', 'Uji x = 11,5 dan x = 12,5. P < Q pada nilai pertama dan P > Q pada nilai kedua.']],
    ['pola-perbandingan-tiga-laju', 'P menyelesaikan 27 berkas dalam 36 menit, Q 19 berkas dalam 25 menit, dan R 37 berkas dalam 50 menit. Jika laju masing-masing tetap, bagaimana urutan laju dari terbesar?',
      ['Q, P, R', 'P, Q, R', 'R, P, Q', 'Q, R, P', 'P, R, Q'],
      ['Ubah ke berkas per 100 menit: P = 75, Q = 76, R = 74.', 'Semua sudah pada dasar waktu yang sama, sehingga urutannya Q > P > R.']],
    ['banding-selisih-kuadrat', 'P = 41 × 79 dan Q = 43 × 77. Bagaimana hubungan P dan Q?',
      ['P < Q', 'P > Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
      ['Kedua hasil kali memiliki titik tengah 60. P = (60 − 19)(60 + 19) dan Q = (60 − 17)(60 + 17).', 'P = 60² − 19² dan Q = 60² − 17². Pengurang pada P lebih besar sehingga P < Q.']],
    ['banding-persentase-sepadan', 'P adalah kenaikan 18% atas 450 berkas. Q adalah kenaikan 27% atas 300 berkas. Bandingkan tambahan jumlah berkas yang dimaksud, tanpa memasukkan jumlah awal.',
      ['P = Q', 'P > Q', 'P < Q', 'P = 1,5Q', 'Tidak dapat ditentukan'],
      ['P = 0,18 × 450 = 81. Q = 0,27 × 300 = 81.', 'Pertanyaan meminta tambahan. Jumlah akhir berbeda karena jumlah awal berbeda.']],

    ['pola-cerita-kerja-bertahap', 'Mira dapat menyelesaikan satu inventaris dalam 12 jam dan Tara dalam 18 jam. Mira bekerja sendiri 3 jam lebih dahulu. Berapa lama keduanya perlu bekerja bersama untuk menuntaskan sisanya?',
      ['5 jam 24 menit', '7 jam 12 menit', '4 jam 30 menit', '5 jam 12 menit', '8 jam 24 menit'],
      ['Mira sudah mengerjakan 3/12 = 1/4, jadi sisa 3/4.', 'Laju gabungan 1/12 + 1/18 = 5/36 per jam. Waktu bersama (3/4) ÷ (5/36) = 27/5 jam atau 5 jam 24 menit.']],
    ['pola-cerita-skala', 'Lahan persegi panjang berukuran 4 cm × 7,5 cm pada denah skala 1:2.000. Berapakah luas sebenarnya dalam meter persegi?',
      ['12.000', '600', '6.000', '24.000', '120.000'],
      ['Satu sentimeter pada denah mewakili 20 meter. Sisi sebenarnya 80 m dan 150 m.', 'Luas 80 × 150 = 12.000 m². Skala panjang diterapkan pada kedua sisi.']],
    ['pola-cerita-rata-tertimbang', 'Rata-rata pemeriksaan 24 berkas tim pertama sebesar 72 menit per berkas. Rata-rata gabungan 40 berkas dari dua tim sebesar 68 menit. Berapa rata-rata waktu pemeriksaan tim kedua?',
      ['62 menit', '64 menit', '65 menit', '66 menit', '70 menit'],
      ['Jumlah waktu gabungan 40 × 68 = 2.720 menit. Tim pertama memakai 24 × 72 = 1.728 menit.', 'Sisa 992 menit untuk 16 berkas. Rata-ratanya 992 ÷ 16 = 62 menit.']],
    ['pola-cerita-persen-bertahap', 'Sebuah unit awalnya memiliki 720 map. Sebanyak 15% dipindahkan. Esoknya jumlah map tersisa ditambah persediaan baru sebesar 25% dari sisa itu. Berapa jumlah akhir map?',
      ['765', '792', '720', '810', '900'],
      ['Sesudah pemindahan tersisa 85% × 720 = 612 map.', 'Penambahan dihitung dari 612, bukan dari 720. Jumlah akhir 125% × 612 = 765 map.']]
  ];

  // Diagram orisinal. Operasi panel dan ukuran jawaban berasal dari data yang sama.
  const tile = (body, x = 0, y = 0) =>
    `<g transform="translate(${x} ${y})"><rect x="1" y="1" width="60" height="60" rx="5" fill="#fff" stroke="#64748b"/>${body}</g>`;
  const svg = (width, height, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>`;
  const arrow = (deg, shade = '#172554') =>
    `<path d="M30 9L40 23H34V46H26V23H20Z" transform="rotate(${deg} 30 30)" fill="${shade}"/>`;
  const dot = (x, y, color = '#b91c1c') => `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`;
  const grid = mask => Array.from({ length: 9 }, (_, i) => `<rect x="${12+i%3*13}" y="${12+Math.floor(i/3)*13}" width="12" height="12" fill="${mask & (1<<i) ? '#1e3a8a' : '#fff'}" stroke="#475569"/>`).join('');
  const missing = '<text x="30" y="41" font-size="27" text-anchor="middle" fill="#334155">?</text>';
  function arrange(cells, columns) {
    return svg(columns*64, Math.ceil(cells.length/columns)*64, cells.map((body, i) => tile(body, i%columns*64, Math.floor(i/columns)*64)).join(''));
  }
  function figure(id, q, panels, columns, choices, steps) {
    rows.push([id, q, choices.map(body => 'IMG:' + arrange([body], 1)), steps, { img: arrange(panels, columns) }]);
  }
  figure('pola-serial-putar-tetap', 'Pilih panel berikut dalam seri.', [15, 105, 195, 285].map(a => arrow(a)).concat(missing), 5,
    [15, 60, 105, 195, 285].map(a => arrow(a)), ['Panah berputar 90° searah jarum jam per panel.', 'Setelah 285°, satu putaran 90° membawa arah kembali ke 15° dari atas.']);
  const cornerPanel = (angle, color) => arrow(angle) + dot(12, 12, color);
  figure('pola-serial-warna-arah', 'Lengkapi seri panah dan titik sudut.', [
    cornerPanel(20, '#b91c1c'), cornerPanel(65, '#1d4ed8'), cornerPanel(110, '#b91c1c'), cornerPanel(155, '#1d4ed8'), missing
  ], 5, [cornerPanel(200, '#b91c1c'), cornerPanel(200, '#1d4ed8'), cornerPanel(155, '#b91c1c'),
    cornerPanel(110, '#1d4ed8'), cornerPanel(245, '#b91c1c')],
    ['Panah maju 45° searah jarum jam setiap panel. Titik tetap di tempat dan warnanya berselang merah serta biru.', 'Setelah arah 155° dengan titik biru, hasilnya arah 200° dengan titik merah.']);
  const lineDots = n => Array.from({length: n}, (_, i) => dot(16 + i%3*14, 20 + Math.floor(i/3)*14, '#1e3a8a')).join('');
  figure('pola-serial-jumlah', 'Lengkapi seri jumlah titik.', [3, 4, 6, 7].map(lineDots).concat(missing), 5, [9, 8, 7, 6, 5].map(lineDots),
    ['Jumlah titik bertambah 1, kemudian 2, lalu 1. Pada panel berikut penambahan kembali 2.', 'Tujuh titik pada panel keempat berubah menjadi sembilan titik.']);

  const taggedArrow = (angle, x, y) => arrow(angle) + dot(x, y);
  figure('pola-analogi-putar', 'Terapkan perubahan panel kiri atas ke kanan atas pada baris bawah.',
    [taggedArrow(10, 12, 12), taggedArrow(100, 48, 12), taggedArrow(145, 48, 12), missing], 2,
    [taggedArrow(235, 48, 48), taggedArrow(235, 12, 12), taggedArrow(55, 48, 48), taggedArrow(145, 48, 48), taggedArrow(235, 48, 12)],
    ['Panah dan titik sama-sama diputar 90° searah jarum jam terhadap pusat kotak.', 'Arah panah dari 145° menjadi 235°. Titik kanan atas bergerak ke kanan bawah.']);
  figure('analogi-cermin-tegak', 'Terapkan perubahan baris atas pada panel kiri bawah.',
    [taggedArrow(45, 12, 48), taggedArrow(315, 48, 48), taggedArrow(135, 48, 12), missing], 2,
    [taggedArrow(225, 12, 12), taggedArrow(45, 12, 12), taggedArrow(225, 48, 12), taggedArrow(315, 48, 48), taggedArrow(45, 48, 48)],
    ['Refleksi pada sumbu tegak menukar kiri dan kanan sambil mempertahankan posisi atas–bawah.', 'Panah kanan bawah menjadi kiri bawah. Titik kanan atas bergeser ke kiri atas.']);

  const matrix = (id, op, pairs, note, distractors) => {
    const correct = op(...pairs[2]);
    figure(id, 'Lengkapi matriks. Terapkan aturan yang sama pada setiap baris.',
      pairs.flatMap(([a, b], i) => [grid(a), grid(b), i === 2 ? missing : grid(op(a,b))]), 3,
      [correct, ...distractors].map(grid), [note, 'Cocokkan sel demi sel pada baris terakhir. Gunakan arsiran yang dihasilkan oleh aturan yang sama.']);
  };
  matrix('pola-matriks-xor', (a,b) => a ^ b, [[19, 22], [88, 104], [309, 113]],
    'Panel kanan mengarsir posisi yang muncul tepat sekali pada dua panel kiri. Arsiran yang tumpang tindih hilang.', [373, 49, 309, 113]);
  matrix('pola-matriks-union', (a,b) => a | b, [[37, 69], [48, 152], [139, 202]],
    'Panel kanan memuat setiap posisi yang diarsir pada paling sedikit salah satu panel kiri.', [139, 202, 65, 138]);
  matrix('pola-matriks-intersection', (a,b) => a & b, [[75, 27], [56, 104], [309, 113]],
    'Panel kanan hanya memuat posisi yang diarsir pada kedua panel kiri sekaligus.', [373, 324, 309, 113]);

  // Satu solusi diperiksa dari sisi skor, aturan langkah, dan pemetaan materi sebelum paket dirilis.
  const questions = rows.map(([id, q, options, solutionSteps, visual], i) => {
    const patternId = 'tiu-' + id, p = skdPatterns.get(patternId);
    return { id: 'UKUR-SKD-TIU-' + (i + 1), category: 'TIU', examType: 'SKD',
      sub: skdPatterns.subs[p.skill], patternId, materiId: p.topicId, measureOnly: true, blindSkd: true,
      q, options, ans: 0, scores: [5, 0, 0, 0, 0], solutionSteps, explanation: solutionSteps.join(' '), ...visual };
  });
  window.registerCPNSQuestions({ bucket: 'SKD_TIU', packId: 'tes-ukur-skd-tiu', questions });
})();
