/* Isi Pendalaman dan latihan yang mengikuti cakupan SKD 2026 serta acuan Auditor. */
(function () {
  const { skdSource, auditorSource } = window.CPNSKisi2026;
  const all = new Map(window.MATERI.map(topic => [topic.id, topic]));
  const workshops = window.SKD_CHALLENGES;
  const update = (id, changes) => Object.assign(all.get(id), changes);
  const selectSections = (id, test) => {
    const topic = all.get(id);
    topic.sections = topic.sections.filter(section => test.test(section.title));
  };
  const page = (title, html) => ({ title, html });
  const ref = (url, label) => `<p><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></p>`;

  const history = 'twk-sejarah-tanggal';
  update(history, { title: 'Tonggak Sejarah · Keputusan dan Dampaknya', summary: 'Urutkan keputusan penting dan hubungkan dengan kemerdekaan, persatuan, dan perubahan konstitusi.' });
  selectSections(history, /garis waktu kunci|menuju proklamasi|perang kemerdekaan|orde lama/i);
  all.get(history).tips = ['Hubungkan peristiwa → pilihan pelaku → dampak bagi bangsa. Ingat tanggal penting sebagai penanda urutan.'];
  const actors = 'twk-sejarah-tokoh';
  selectSections(actors, /organisasi pergerakan|menuju proklamasi|perjanjian dengan|nasionalisme: konsep/i);
  all.get(actors).tips = ['Bedakan tujuan organisasi dari cara yang dipilih. Cocokkan tindakan tokoh dengan hasil perundingan.'];

  const comparison = 'tiu-perbandingan-kuantitatif-kasus-v25';
  const threeData = page('Perbandingan tiga data · Samakan dasar dulu',
    '<p><b>1. Tentukan yang dibandingkan.</b> Misalnya berkas per jam, bukan total berkas.</p>'
    + '<p><b>2. Samakan dasar dua per dua.</b> P memproses 48 berkas dalam 3 jam, Q 68 dalam 4 jam, dan R 85 dalam 5 jam. Dalam satu jam, P = 16 sementara Q = R = 17.</p>'
    + '<p><b>3. Susun urutan dan cek seri.</b> P &lt; Q = R. Jangan paksa tiga nilai selalu berbeda.</p>'
    + '<p><b>Kalau pembagiannya sulit.</b> Untuk pecahan dengan penyebut positif, gunakan kali silang. Q vs R setara dengan 68 × 5 vs 85 × 4. Keduanya 340.</p>'
    + ref(skdSource, 'KepmenPANRB 674/2026 · Lampiran I F'));
  all.get(comparison).sections.push(threeData);
  update(comparison, {
    title: 'Perbandingan Kuantitatif · Dua dan Tiga Data',
    summary: 'Samakan satuan, cek dasar pembanding, lalu urutkan dua atau tiga data dengan logika.'
  });
  workshops[comparison].push([
    'Urutkan tiga hasil, termasuk jika ada seri',
    'Samakan dasar terlebih dahulu. Bandingkan P dan Q, lalu uji tempat R pada urutan itu.',
    'SKD-TIU-K26-P1', 'SKD-TIU-K26-P2'
  ]);

  const deret = 'tiu-deret-kasus-v25';
  update(deret, { title: 'Deret Angka · Menemukan Pola', summary: 'Uji selisih, rasio, dan larik angka yang bergantian.' });
  selectSections(deret, /^(?!.*huruf)/i);
  workshops[deret][1] = [
    'Larik ganjil-genap dan lapisan selisih',
    'Jika angka naik dan turun bergantian, pisahkan larik. Jika naik terus, tulis baris selisih dan cek lapisan berikutnya.',
    'SKD-TIU-X0437', 'SKD-TIU-X0434'
  ];


  const figural = 'tiu-figural-kasus-v25';
  update(figural, {
    title: 'Figural · Serial, Analogi Gambar, dan Matriks',
    summary: 'Lacak arah, posisi, warna, dan jumlah secara terpisah pada tiga jenis soal resmi.',
    sections: [
      page('Serial gambar', '<p>Baca perubahan dari satu panel ke panel berikutnya. Misalnya, panah berputar seperempat putaran per panel, sementara titik berpindah sudut. Lanjutkan kedua siklus secara terpisah.</p>'),
      page('Analogi gambar', '<p>Jelaskan perubahan gambar pertama ke kedua: berputar, tercermin, bertambah, atau berpindah. Terapkan urutan operasi yang sama pada gambar ketiga. Tanda asimetris membantu membedakan rotasi dan cermin.</p>'),
      page('Matriks gambar', '<p>Uji aturan yang sama pada baris dan kolom yang sudah lengkap. Untuk isi kotak terakhir, cek bentuk, orientasi, dan jumlah unsur secara terpisah, lalu pilih gambar yang memenuhi semua aturan.</p>' + ref(skdSource, 'KepmenPANRB 674/2026 · Tiga jenis figural'))
    ],
    tips: ['Tulis satu perubahan per unsur. Uji tiap dugaan pada panel yang sudah diketahui sebelum melihat pilihan.']
  });
  workshops[figural][1] = [
    'Serial gambar: pertahankan dua siklus',
    'Catat posisi dan arah di dua baris terpisah, lalu jalankan satu perpindahan lagi.',
    'SKD-TIU-X8096', 'SKD-TIU-X8097'
  ];

  const cerita = 'tiu-soal-cerita-kasus-v25';
  selectSections(cerita, /^(?!.*(?:kombinatorik|rumus sakti diagram))/i);
  const overlap = 'tiu-himpunan-peluang-kasus-v25';
  update(overlap, { title: 'Soal Cerita · Data Kelompok yang Tumpang Tindih', summary: 'Cari jumlah yang ditanya tanpa menghitung orang atau barang yang sama dua kali.' });
  selectSections(overlap, /diagram venn|himpunan tiga/i);
  all.get(overlap).tips = ['Jika semua kelompok memakai dasar orang yang sama, isi bagian tiga kelompok dulu, lalu kurangi dari irisan dua kelompok.'];
  workshops[overlap].splice(1);

  const analitis = 'tiu-analitis-kecukupan-v38';
  selectSections(analitis, /penjadwalan|pemilihan tim/i);
  update(analitis, { title: 'Penalaran Analitis · Jadwal dan Tim', summary: 'Ubah syarat menjadi slot, larangan, dan panah untuk menemukan susunan yang valid.' });
  workshops[analitis].splice(0, 1);

  const tren = 'tiu-tren-terbaru-2026';
  selectSections(tren, /silogisme|posisi|perbandingan kuantitatif/i);
  all.get(tren).sections.push(
    page('Deret angka bertingkat', '<p>Cek selisih dan rasio sebelum mencoba pola bergantian. Pada 4, 9, 17, 28, selisihnya 5, 8, 11. Selisih berikutnya 14 sehingga sukunya 42.</p>'),
    page('Figural · Matriks dan serial', '<p>Pisahkan aturan bentuk, jumlah unsur, dan arah pada tiap baris. Untuk serial, uji aturan pada perpindahan yang berurutan.</p>')
  );
  update(tren, {
    title: 'TIU Terpadu · Silogisme, Deret, Perbandingan, dan Matriks',
    summary: 'Contoh lintas tipe untuk mengenali operasi yang diperlukan dari petunjuk soal.',
    tips: ['Baca apa yang ditanya dulu. Tandai satu kendala utama sebelum menghitung atau menyusun diagram.']
  });

  const bedah = 'tiu-bedah-hots-ebook';
  selectSections(bedah, /taktis|tabel|matriks|tim|desimal/i);
  update(bedah, { title: 'Bedah TIU HOTS · Tabel Data, Analitis, dan Matriks', summary: 'Latih membaca satuan, aturan kelompok, dan susunan gambar dalam kasus menantang.', tips: ['Hitung hanya besaran yang mendukung kesimpulan. Pada tabel, samakan kolom pembanding dulu.'] });
  workshops[bedah].splice(0, 1);

  const logika = 'tiu-logika-analitis';
  selectSections(logika, /^(?!.*padanan)/i);
  update(logika, { title: 'Logika Analitis · Slot dan Batasan', summary: 'Susun orang, jadwal, serta tim dengan menguji batasan paling ketat dulu.', tips: ['Gambar slot dan tulis pasangan wajib sebelum menempatkan orang lain.'] });
  for (const id of ['tiu-ultra-hots-v60', 'tiu-ultra-v66']) {
    const topic = all.get(id);
    topic.sections = topic.sections.filter(section => !/kubus|peluang/i.test(section.title));
    topic.sections.push(page('Figural berlapis · Gabungkan pola matriks',
      '<p>Uji aturan di dua baris yang lengkap. Jika unsur tertentu muncul pada kedua kotak awal, cek apakah unsur itu dipertahankan atau dihilangkan pada kotak terakhir. Baru terapkan aturan pada baris yang belum lengkap.</p>'));
    topic.tips = ['Pecahkan tiap kendala secara terpisah. Cari satu contoh lawan sebelum menyatakan sebuah kesimpulan pasti.'];
    topic.title = topic.title.replace(/Figural Spasial|Jaring Kubus SVG/gi, 'Matriks Gambar');
    topic.summary = 'Latihan lanjut penalaran analitis, silogisme, soal cerita, perbandingan, dan matriks gambar.';
  }

  // Bab dengan URL lama yang seluruh fokusnya sudah diserap bab lain.
  for (const id of ['tiu-analogi-padanan-kasus-v25', 'tiu-sulit-v31', 'tiu-tipe-baru-v36']) delete workshops[id];

  const audit = all.get('aud-bpkp-metodologi-fraud-v62');
  const book = page('Buku Audit dan Kertas Kerja Audit (KKA)',
    '<p>Gunakan contoh penugasan berikut untuk memahami pengorganisasian dokumentasi audit. Ikuti format dan pedoman instansi bila keduanya ditentukan.</p>'
    + '<ol><li><b>Berkas penugasan:</b> susun program, daftar KKA, bukti pendukung, simpulan, serta jejak reviu agar pekerjaan bisa ditelusuri.</li>'
    + '<li><b>KKA per pengujian:</b> catat tujuan, sumber, periode, populasi dan sampel, prosedur, hasil, simpulan, serta pembuat dan pereviu.</li>'
    + '<li><b>Referensi silang:</b> hubungkan temuan dengan KKA dan bukti yang menjadi dasarnya. Untuk dua pembayaran ganda, pereviu harus bisa membuka masing-masing transaksi, melihat uji yang dilakukan, dan menelusuri bukti asli.</li>'
    + '<li><b>Reviu:</b> jika bukti baru mengubah simpulan, simpan dasar perubahan dan reviunya. Batasi akses sesuai kerahasiaan penugasan.</li></ol>'
    + ref(auditorSource, 'Acuan materi teknis Auditor Ahli Pertama · Surat PANRB 2024'));
  book.fam = ['aud62-buku-audit'];
  audit.sections.splice(2, 0, book);
  audit.sections = audit.sections.filter(section => !/^Pengawasan Keuangan Negara/.test(section.title));
  audit.summary = 'Perencanaan berbasis risiko, penugasan, Buku Audit, KKA, bukti, dan risiko fraud.';
  audit.title = 'Auditor Ahli Pertama · Perencanaan, Buku Audit, KKA, dan Fraud';
  audit.tips = ['Urutkan risiko → tujuan → prosedur → bukti → simpulan. Jika satu hubungan terputus, perbaiki dokumentasinya.'];

  // Ubah hafalan pengadaan menjadi konteks penerapan prosedur audit.
  update('skb-auditor-pbj-kasus', {
    title: 'Kasus Audit Pengadaan · Risiko dan Bukti',
    summary: 'Uji risiko pemecahan paket atau pembayaran ganda dari jejak dokumen pengadaan.',
    subs: ['Studi Kasus Audit', 'Pengadaan Barang/Jasa'],
    sections: [page('Pengadaan sebagai konteks audit',
      '<p>Jika beberapa paket sejenis muncul dalam periode berdekatan, petakan kebutuhan, waktu, penyedia, pihak yang menyetujui, serta dasar penetapan paket.</p>'
      + '<p><b>Langkah awal:</b> bandingkan rencana dengan realisasi, periksa dokumen sumber, dan uji alternatif penjelasan sebelum menyimpulkan pelanggaran. Gunakan aturan yang berlaku pada tanggal kejadian.</p>'
      + ref('https://jdih.lkpp.go.id/regulation/konsolidasi/konsolidasi-nomor-46-tahun-2025', 'JDIH LKPP · Konsolidasi Perpres 46/2025'))],
    tips: ['Bedakan indikator awal dari temuan yang sudah didukung bukti.']
  });

  const wawancara = all.get('aud-bpkp-wawancara-psikotes-v62');
  wawancara.title = 'SKB Tambahan BPKP · Wawancara Kompetensi';
  wawancara.summary = 'Latih jawaban berbasis pengalaman nyata dengan Situasi, Tugas, Aksi, dan Hasil.';
  wawancara.buckets = ['WAWANCARA_AUDITOR'];
  wawancara.sections = wawancara.sections.slice(0, 1);
  wawancara.tips = ['Jawab dalam urutan STAR. Jelaskan apa yang Anda lakukan sendiri dan bagaimana hasilnya diketahui.'];

  const psi = all.get('aud-bpkp-psikotes-v72');
  psi.title = 'SKB Tambahan BPKP · Latihan Psikotes';
  psi.summary = 'Contoh latihan penalaran, ketelitian, dan respons kerja. Ambang batas resmi BPKP adalah 61.';
  psi.subs = ['Psikotes Kognitif & Logika Auditor', 'Psikotes Ketelitian Klerikal KKA/IT', 'Penilaian Situasi Kerja Auditor'];
  psi.sections[1].title = 'Latihan ketelitian data dan tempo kerja';
  psi.sections[1].html = '<p>Tentukan dulu kolom yang ditanya. Bandingkan kode per blok, nominal per tiga digit, dan tanggal sebagai pasangan hari–bulan.</p>'
    + '<p>Contoh: Rp72.180.000 dan Rp72.810.000 berbeda pada blok ribuan. Urutan <b>18</b> berubah menjadi <b>81</b>. Jika satu ID dipakai dengan dua ejaan nama, periksa kedua baris ke dokumen sumber.</p>';
  psi.sections[2].title = 'Latihan respons kerja dan konsistensi';
  psi.sections[2].html = '<p>Baca instruksi instrumen yang digunakan di sesi Anda. Pada kuesioner kecenderungan kerja, jawab sesuai pengalaman. Pada kasus penilaian situasi, bandingkan tindakan konkret, seperti memastikan bukti, menjaga dokumen, dan memberi kabar pada orang yang bertanggung jawab.</p>';
  psi.sections[0].title = 'Psikotes BPKP 2026 · Bobot dan latihan penalaran';
  psi.sections[0].html = '<p>BPKP mengumumkan ambang batas <b>61</b> untuk psikotes. Dalam SKB, CAT berbobot <b>50%</b>, psikotes <b>40%</b>, dan wawancara <b>10%</b>. Dalam hasil akhir, SKD berbobot 40% dan SKB 60%.</p>'
    + '<p>Detail instrumen dan skala konversi tidak dirinci dalam pengumuman. Latihan aplikasi membantu melatih penalaran, ketelitian, dan respons kerja. Skor latihan adalah ukuran internal GOCPNS.</p>'
    + '<p><b>Meja bundar:</b> jika semua orang menghadap pusat, beri nomor kursi mengikuti arah kanan mereka. Untuk enam kursi, pasangan yang berhadapan berselisih tiga posisi. Isi pasangan yang pasti sebelum memilih kursi yang masih kosong.</p>'
    + ref('https://www.bpkp.go.id/id/pengumuman/X69D/pengumuman-seleksi-cpns-bpkp-ta-2026', 'Pengumuman resmi BPKP TA 2026');
  psi.tips = ['Catat jenis kesalahan yang berulang. Ulangi latihan yang sama dengan fokus pada ketelitian sebelum mengejar waktu.'];

  // Rangkuman menggunakan topik yang sama dengan Materi dan Planning.
  const guide = window.PANDUAN_SKD.TIU.topics;
  const compareGuide = guide.find(item => item.id === comparison);
  compareGuide.name = 'Perbandingan dua dan tiga data · Samakan dasarnya';
  compareGuide.method = 'Ubah setiap nilai ke satuan pembanding yang sama. Jika ada tiga data, bandingkan dua dulu, lalu cari posisi nilai ketiga. Gunakan nilai uji untuk ketidakpastian pada soal variabel.';
  const scheduleGuide = guide.find(item => item.id === analitis);
  scheduleGuide.name = 'Analitis · Mulai dari batas paling ketat';
  scheduleGuide.method = 'Buat slot untuk urutan atau jadwal. Isi posisi pasti dan perlakukan “tepat sebelum” sebagai satu blok.';
  const seqGuide = guide.find(item => item.id === 'tiu-6pola-deret-angka-v80');
  seqGuide.name = 'Deret angka · Selisih, rasio, lalu selang-seling';
  seqGuide.method = 'Tulis selisih berurutan. Cek faktor kali atau bagi bila pertumbuhan cepat. Jika pola bercampur, pisahkan posisi ganjil dan genap.';
  window.PANDUAN_SKD.TIU.topics = guide.filter(item => !['tiu-sulit-v31', 'tiu-analogi-padanan-kasus-v25'].includes(item.id));
})();
