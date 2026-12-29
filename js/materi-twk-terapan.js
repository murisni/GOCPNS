/* Pendalaman jalur inti TWK. Acuan kompetensi KepmenPANRB 674/2026, Lampiran I F. */
(() => {
  const topics = new Map(window.MATERI.map(topic => [topic.id, topic]));
  const source = window.CPNSKisi2026.skdSource;
  const rujukan = (url, label) => `<p><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></p>`;
  const basis = rujukan(source, 'KepmenPANRB 674/2026 · Lampiran I F');
  const konstitusi = rujukan('https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf#page=75', 'Naskah UUD NRI Tahun 1945 · Mahkamah Konstitusi');
  const section = (title, pattern, html) => ({ title, fam: [].concat(pattern).map(key => 'twk-penguatan-' + key), html });
  const table = (heads, rows) => `<table class="table table-sm"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  function update(id, summary, intro, merge = []) {
    const topic = topics.get(id);
    const removed = new Set(merge.flatMap(([titles, target]) => {
      const duplicates = topic.sections.filter(chapter => titles.includes(chapter.title));
      target.fam = [...new Set([].concat(target.fam, ...duplicates.map(chapter => [].concat(chapter.fam || []))))];
      return duplicates;
    }));
    Object.assign(topic, { summary, sections: [...intro, ...topic.sections.filter(chapter => !removed.has(chapter))] });
  }

  update('twk-sejarah-tanggal',
    'Latih keputusan yang mengutamakan kepentingan bersama, kritik berbasis bukti, dan identitas kebangsaan. Hubungkan setiap tonggak sejarah dengan penerapannya.',
    [
      section('Uji kepentingan bersama dalam keputusan', 'kepentingan-bersama', `
        <p>Nasionalisme dalam keputusan publik tampak pada cara melihat kebutuhan warga lintas wilayah, menjaga persatuan, dan mempertimbangkan apakah hasilnya dapat dinikmati bersama.</p>
        <ol><li>Baca tujuan program dan lihat siapa yang belum terlayani.</li><li>Bandingkan kesiapan pelaksanaan dan dampak terhadap wilayah lain.</li><li>Uji pilihan dengan kondisi yang disebut dalam soal.</li></ol>
        ${table(['Usulan', 'Cara menilai'], [
          ['Membagi jatah sama rata', 'Periksa akses awal. Jatah yang sama bisa membiarkan kesenjangan lama.'],
          ['Memilih tempat yang paling siap', 'Kesiapan membantu pelaksanaan. Cek apakah lokasi itu menangani kebutuhan yang belum terlayani.'],
          ['Menggabungkan layanan untuk wilayah yang punya hambatan serupa', 'Cek kebutuhan, akses warga, ketersediaan sumber daya, dan kesepakatan jadwal.']
        ])}
        <div class="callout"><b>Contoh.</b> Dua pulau belum memiliki loket. Kota pengusul sudah punya layanan tetap. Jika satu kapal dapat melayani kedua pulau, rute bersama menjawab kesenjangan yang disebut dalam soal.</div>${basis}`),
      section('Sikap kritis yang menjaga kepentingan bersama', 'kritik-berbukti', `
        <p>Kepedulian terhadap bangsa dapat ditunjukkan dengan mengoreksi kebijakan memakai bukti dan prosedur yang terbuka. Saat menemukan masalah, sebutkan yang sudah diketahui, pihak yang terdampak, dan data yang masih diperlukan.</p>
        <div class="callout"><b>Contoh.</b> Dua daerah menerima kiriman pada tanggal berbeda. Tanggal adalah bukti awal. Untuk menilai keadilan alokasi, cek kebutuhan, kriteria pembagian, kendala distribusi, dan siapa yang belum mendapat layanan.</div>
        <p><b>Jebakan.</b> Opsi yang langsung menyimpulkan diskriminasi melampaui bukti. Opsi yang menunda semua masukan sampai ada kesimpulan final melewatkan kesempatan mengajukan pemeriksaan yang wajar.</p>`),
      section('Identitas daerah dan bahasa persatuan', 'identitas-bersama', `
        <p>Kepentingan nasional dan identitas lokal dapat didukung dalam kegiatan yang sama. Gunakan sarana komunikasi bersama agar peserta ikut mengambil keputusan. Jaga sumber budaya dalam bentuk yang dapat dipahami kembali.</p>
        <div class="callout"><b>Contoh.</b> Simpan cerita tutur dalam bahasa sumber. Sediakan terjemahan Bahasa Indonesia saat panel lintas daerah masih bisa membahas dan menilai ceritanya. Terjemahan sesudah pemilihan berguna bagi pembaca, tetapi datang terlalu lambat untuk peserta forum.</div>
        <p>Dari Sumpah Pemuda, ingat fungsi bahasa persatuan dan tujuan bersama. Gunakan keduanya untuk memahami kasus, misalnya membedakan kerja sama nyata dari sekadar kesamaan simbol.</p>`)
    ]);

  update('twk-sejarah-tokoh',
    'Pahami fungsi organisasi, aksi warga, dan diplomasi, lalu terapkan pelajarannya pada kasus persatuan.',
    [section('Dari peristiwa sejarah ke makna nasionalisme', 'makna-sejarah', `
      <p>Untuk membaca soal sejarah, sambungkan <b>aktor → tindakan → hasil → makna</b>. Ketika pertanyaan menyebut “arti” atau “pelajaran”, pakai informasi peristiwa sebagai bukti untuk memilih makna yang paling tepat.</p>
      ${table(['Bukti dalam kasus', 'Yang perlu dicari'], [
        ['Perkumpulan daerah menyusun agenda bersama', 'Perluasan solidaritas dan tujuan lintas kelompok.'],
        ['Perundingan membuka pengakuan atau forum lanjutan', 'Penguatan posisi Republik sesuai hasil pada tahap itu.'],
        ['Warga mendukung usaha mempertahankan kemerdekaan', 'Peran konkret warga dan hubungan dengan tujuan perjuangan.']
      ])}
      <div class="callout"><b>Jebakan.</b> Pilihan dapat memuat tokoh atau peristiwa yang benar, tetapi menjawab dampak pada tahap yang berbeda. Cocokkan hubungan tindakan dan hasil sebelum memilih.</div>${basis}`)]);

  const ejaan = section('Sunting ejaan sambil menjaga makna', 'sunting-konteks', `
    <p>Sunting dengan dua pemeriksaan. Pertama, pastikan pelaku, tindakan, tujuan, dan urutannya tetap sama. Kedua, cek ejaan dan struktur kalimat.</p>
    <ul><li><b>Kata depan dan imbuhan.</b> Pada “Surat disimpan di rak”, disimpan menyatakan tindakan, sedangkan di rak menunjukkan tempat.</li>
    <li><b>Rujukan.</b> Pada “Rina menghubungi Sari setelah ia mengecek jadwal”, kata ia dapat merujuk pada dua orang. Sebutkan pelakunya secara jelas dalam suntingan.</li>
    <li><b>Bentuk baku.</b> Baca kata di dalam kalimat. Gunakan “izin usaha diperiksa”, “petugas menilai risiko”, dan “siswa mengikuti praktik” sebagai contoh penyuntingan naskah.</li></ul>
    ${rujukan('https://ejaan.kemendikdasmen.go.id/', 'EYD Edisi V · Badan Bahasa (2022)')}`);
  update('twk-bahasa-lengkap',
    'Tentukan ide pokok, batasi simpulan pada bukti, bandingkan dua sumber, dan sunting sesuai EYD V tanpa mengubah maksud.',
    [
      section('Ide pokok, rincian, dan ringkasan', 'ide-pokok', `
        <p>Catat topik dan apa yang dikatakan penulis tentang topik itu. Uji apakah gagasan yang dipilih menaungi seluruh rincian penting. Saat meringkas, pertahankan pengecualian yang dapat mengubah makna.</p>
        <div class="callout"><b>Contoh.</b> Perpustakaan keliling menambah titik singgah, menyesuaikan jam dengan jadwal kapal, dan membuka pemesanan lewat pesan singkat. Ketiganya mendukung gagasan penyesuaian layanan untuk memperluas akses.</div>
        <p><b>Cara eliminasi.</b> Coret pilihan yang hanya mengulang satu kegiatan atau menyalahkan minat baca tanpa bukti dari teks.</p>`),
      section('Bukti, inferensi, dan klaim yang melampaui teks', 'bukti-teks', `
        ${table(['Jenis jawaban', 'Contoh dari laporan “36 dari 50 pemohon malam selesai hari itu”'], [
          ['Fakta dari teks', '36 pemohon malam selesai pada hari yang sama.'],
          ['Inferensi yang didukung', 'Sebagian besar pemohon malam dalam kelompok tersebut selesai pada hari yang sama.'],
          ['Klaim melampaui bukti', 'Loket malam lebih cepat dari loket siang, padahal data siang tidak tersedia.']
        ])}
        <p>Periksa <b>siapa, di mana, kapan, dan pembandingnya</b>. Jika dua hal berubah bersamaan, laporan pengamatan belum cukup untuk menetapkan penyebab tunggal. Jika angkanya berasal dari survei, jangan mengganti responden dengan seluruh warga.</p>
        ${rujukan(source.replace('#page=15', '#page=16'), 'KepmenPANRB 674/2026 · Bahasa Indonesia')}`),
      section('Bandingkan sumber sebelum menyimpulkan', 'banding-wacana', `
        <ol><li>Samakan indikator, periode, dan cakupan. Angka pengunjung berbeda dari angka peminjaman.</li><li>Bila teks kedua adalah revisi, tandai informasi yang berubah dan syarat yang dinyatakan tetap.</li><li>Tulis simpulan yang tetap benar ketika kedua teks dibaca bersama.</li></ol>
        <div class="callout"><b>Contoh.</b> Rilis pertama menyebut kunjungan naik dan rilis kedua menyebut peminjaman turun dalam periode yang sama. Kedua pernyataan dapat benar karena indikatornya berbeda. Hindari menyimpulkan minat baca hanya dari kedua angka itu.</div>`),
      ejaan
    ],
    [[['Daftar Kata Baku yang Paling Sering Keluar', 'Kamus Kata Baku vs Tidak Baku Keramat CAT BKN', 'Kata Baku Sering Keluar & Ketentuan Bahasa dalam UU 24/2009'], ejaan]]);

  const keputusan = section('Benturan kepentingan sebelum dan sesudah menilai', 'keputusan-imparsial', `
    <p>Tandai siapa yang mengambil keputusan, siapa yang memperoleh manfaat, serta kapan hubungan itu diketahui. Baca prosedur di soal sebelum memutuskan tindakan.</p>
    ${table(['Situasi', 'Tindakan yang menjaga proses'], [
      ['Hubungan diketahui sebelum penilaian', 'Ungkapkan hubungan dan alihkan penilaian sesuai prosedur.'],
      ['Sebagian skor sudah dibuat', 'Amankan catatan skor dan ikuti prosedur peninjauan ulang oleh pihak yang tidak berkonflik.'],
      ['Peserta terkait masih memenuhi syarat', 'Alihkan peran penilai. Kelayakan peserta tetap diperiksa menurut kriterianya.']
    ])}
    <p><b>Jebakan.</b> Janji untuk objektif atau tanda tangan dari rekan tidak menghilangkan pengaruh orang yang tetap menyusun skor.</p>`);
  const pemberian = section('Tawaran, penerimaan, dan pelaporan gratifikasi', 'pemberian-terkait-jabatan', `
    <p>Periksa hubungan pemberi dengan jabatan, keputusan yang sedang berjalan, dan apakah pemberian masih dapat ditolak. Jika pemberian yang wajib ditolak sudah terlanjur diterima, ikuti mekanisme pelaporan yang berlaku. Soal latihannya menyebut prosedur instansi ketika prosedur itu menentukan jawaban.</p>
    ${table(['Petunjuk dalam soal', 'Pembeda yang diuji'], [
      ['Pemasok memberi voucer pribadi sebelum penilaian selesai', 'Hubungan dengan kewenangan penilai tetap ada meski pemberian disebut hadiah akhir pekan.'],
      ['Barang sudah diterima atas nama pegawai melalui perantara', 'Periksa mekanisme pencatatan dan pelaporan penerimaan.'],
      ['Pemberi meminta keputusan sebagai imbalan', 'Periksa adanya transaksi atau imbalan yang ditawarkan.'],
      ['Petugas mengancam menahan layanan jika warga tidak membayar', 'Pusat persoalannya adalah tekanan melalui kewenangan.']
    ])}
    ${rujukan('https://jdih.kpk.go.id/produk-hukum/80125', 'Pelaporan gratifikasi · Peraturan KPK 2/2019 sebagaimana diubah dengan Peraturan KPK 1/2026')}`);
  update('twk-integritas-lengkap',
    'Latih keputusan saat menghadapi benturan kepentingan, pemberian terkait jabatan, selisih bukti, dan tekanan mengubah laporan.',
    [
      keputusan, pemberian,
      section('Selisih, pola terverifikasi, dan jejak koreksi', ['temuan-dan-bukti', 'jejak-koreksi'], `
        <p>Pisahkan <b>indikasi awal</b> dari <b>pola yang sudah didukung bukti</b>. Penanganan mengikuti peran dan prosedur dalam kasus.</p>
        ${table(['Kasus latihan', 'Langkah yang tepat sesuai fakta kasus'], [
          ['Satu entri berbeda dan dokumen sumber belum diperiksa', 'Verifikasi sumber dan catat koreksi bila memang terjadi salah input.'],
          ['Pemakaian dokumen berulang telah dicocokkan dan risiko berlanjut', 'Jaga bukti serta teruskan temuan ke pengawasan melalui jalur dalam prosedur.'],
          ['Laporan yang diketahui keliru sudah diterima pimpinan', 'Sampaikan versi koreksi dan dampaknya sambil menyimpan jejak perubahan.']
        ])}
        <p><b>Jebakan.</b> Melakukan koreksi diam-diam tidak memperbaiki laporan yang sudah dipakai orang lain. Temuan resmi juga tidak serta-merta menetapkan kesalahan pidana seseorang.</p>
        ${rujukan('https://peraturan.bpk.go.id/Download/326904/UU%20Nomor%2020%20Tahun%202023.pdf#page=5', 'UU 20/2023 tentang ASN · Pasal 4 ayat (2) huruf b')}${basis}`)
    ],
    [[['Perbedaan Mutlak: Gratifikasi vs Suap vs Pemerasan', 'Korupsi, Suap, Pemerasan & Gratifikasi: Pembeda dan Kewajiban Lapor'], pemberian]]);

  const laut = topics.get('twk-nkri-lengkap').sections.find(chapter => chapter.title.startsWith('Zona Maritim Indonesia'));
  update('twk-nkri-lengkap',
    'Bedakan bentuk negara dan otonomi, lalu terapkan persatuan dalam keberagaman pada keputusan bersama.',
    [
      section('Bhinneka Tunggal Ika dalam layanan', 'bhinneka-dalam-layanan', `
        <p>Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman. Dalam soal layanan, bedakan <b>kriteria bersama</b> dari <b>cara agar warga dapat memenuhi kriteria itu</b>. Penyesuaian yang diberikan setelah batas waktu belum memulihkan kesempatan.</p>
        <div class="callout"><b>Contoh.</b> Gunakan kriteria yang sama untuk semua pengusul. Berikan bantuan memahami formulir kepada warga yang memerlukannya sebelum tenggat. Peserta tetap menjelaskan usul dan menjalani penilaian yang sama.</div>
        <p><b>Jebakan.</b> Kriteria yang diperingan mengubah standar. Aturan seragam tanpa bantuan dapat membiarkan hambatan akses tetap ada.</p>
        ${konstitusi}`),
      section('Persatuan dalam keputusan lintas kelompok', 'persatuan-dalam-keputusan', `
        <p>Cari apa yang dapat disepakati bersama dan apa yang dapat dijalankan melalui praktik berbeda. Pertimbangkan kebutuhan semua pihak sebelum menetapkan satu kriteria yang dapat diperiksa.</p>
        <div class="callout"><b>Contoh.</b> Dua komunitas dapat berbagi aula melalui satu aturan pemesanan sambil mempertimbangkan kalender ibadah dan kegiatan budaya masing-masing. Ukur apakah jadwal memberi kesempatan yang setara.</div>
        <p>Dasar konstitusional semboyan ada di Pasal 36A UUD NRI Tahun 1945, hasil Perubahan Kedua (2000). Jika soal menguji hubungan daerah dan pusat, periksa Pasal 18, termasuk pengecualian urusan Pemerintah Pusat pada ayat (5).</p>${basis}`)
    ],
    [[['Wilayah Laut: Deklarasi Djuanda & UNCLOS 1982'], laut]]);
})();
