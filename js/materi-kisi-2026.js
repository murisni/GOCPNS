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
  const figSerialSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 96" width="436" height="96" style="max-width:100%;height:auto;display:block;margin:10px auto">'
    + '<rect x="0" y="0" width="436" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    + '<text x="218" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Serial Gambar: Lacak Panah (+90° CW) dan Titik Sudut (+1 Kuadran CW) Secara Terpisah</text>'
    + '<g transform="translate(12,24)"><rect width="68" height="54" rx="6" fill="#fff" stroke="#64748b"/><circle cx="14" cy="14" r="4.5" fill="#dc2626"/><line x1="34" y1="40" x2="34" y2="16" stroke="#0284c7" stroke-width="2.5"/><polygon points="34,12 29,20 39,20" fill="#0284c7"/><text x="34" y="66" font-size="8.5" fill="#475569" text-anchor="middle">Panel 1 (0°)</text></g>'
    + '<text x="89" y="54" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">→</text>'
    + '<g transform="translate(98,24)"><rect width="68" height="54" rx="6" fill="#fff" stroke="#64748b"/><circle cx="54" cy="14" r="4.5" fill="#dc2626"/><line x1="22" y1="27" x2="46" y2="27" stroke="#0284c7" stroke-width="2.5"/><polygon points="50,27 42,22 42,32" fill="#0284c7"/><text x="34" y="66" font-size="8.5" fill="#475569" text-anchor="middle">Panel 2 (90°)</text></g>'
    + '<text x="175" y="54" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">→</text>'
    + '<g transform="translate(184,24)"><rect width="68" height="54" rx="6" fill="#fff" stroke="#64748b"/><circle cx="54" cy="40" r="4.5" fill="#dc2626"/><line x1="34" y1="14" x2="34" y2="38" stroke="#0284c7" stroke-width="2.5"/><polygon points="34,42 29,34 39,34" fill="#0284c7"/><text x="34" y="66" font-size="8.5" fill="#475569" text-anchor="middle">Panel 3 (180°)</text></g>'
    + '<text x="261" y="54" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">→</text>'
    + '<g transform="translate(270,24)"><rect width="68" height="54" rx="6" fill="#fff" stroke="#64748b"/><circle cx="14" cy="40" r="4.5" fill="#dc2626"/><line x1="46" y1="27" x2="22" y2="27" stroke="#0284c7" stroke-width="2.5"/><polygon points="18,27 26,22 26,32" fill="#0284c7"/><text x="34" y="66" font-size="8.5" fill="#475569" text-anchor="middle">Panel 4 (270°)</text></g>'
    + '<text x="347" y="54" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">=</text>'
    + '<g transform="translate(356,24)"><rect width="68" height="54" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/><circle cx="14" cy="14" r="4.5" fill="#dc2626"/><line x1="34" y1="40" x2="34" y2="16" stroke="#0284c7" stroke-width="2.5"/><polygon points="34,12 29,20 39,20" fill="#0284c7"/><text x="34" y="66" font-size="8.5" font-weight="bold" fill="#0369a1" text-anchor="middle">Panel 5 (Ulang)</text></g></svg>';
  const figMirrorSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 96" width="436" height="96" style="max-width:100%;height:auto;display:block;margin:10px auto">'
    + '<rect x="0" y="0" width="436" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    + '<text x="108" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Cermin Vertikal (Tukar Kiri ↔ Kanan)</text>'
    + '<text x="328" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Rotasi 180° (Tukar Kiri↔Kanan &amp; Atas↔Bawah)</text>'
    + '<line x1="218" y1="10" x2="218" y2="88" stroke="#cbd5e1" stroke-dasharray="4 3"/>'
    + '<g transform="translate(20,25)"><rect width="68" height="48" rx="6" fill="#fff" stroke="#64748b"/><line x1="22" y1="36" x2="42" y2="14" stroke="#0284c7" stroke-width="2.5"/><polygon points="45,11 37,14 42,19" fill="#0284c7"/><circle cx="52" cy="14" r="4" fill="#dc2626"/><text x="34" y="60" font-size="8.5" fill="#475569" text-anchor="middle">Asal: ↗ + titik Kanan-Atas</text></g>'
    + '<line x1="108" y1="22" x2="108" y2="74" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>'
    + '<g transform="translate(126,25)"><rect width="68" height="48" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/><line x1="46" y1="36" x2="26" y2="14" stroke="#0284c7" stroke-width="2.5"/><polygon points="23,11 31,14 26,19" fill="#0284c7"/><circle cx="16" cy="14" r="4" fill="#dc2626"/><text x="34" y="60" font-size="8.5" font-weight="bold" fill="#0369a1" text-anchor="middle">Cermin: ↖ + Kiri-Atas</text></g>'
    + '<g transform="translate(238,25)"><rect width="68" height="48" rx="6" fill="#fff" stroke="#64748b"/><line x1="22" y1="36" x2="42" y2="14" stroke="#0284c7" stroke-width="2.5"/><polygon points="45,11 37,14 42,19" fill="#0284c7"/><circle cx="52" cy="14" r="4" fill="#dc2626"/><text x="34" y="60" font-size="8.5" fill="#475569" text-anchor="middle">Asal: ↗ + titik Kanan-Atas</text></g>'
    + '<text x="326" y="52" font-size="11" font-weight="bold" fill="#0284c7" text-anchor="middle">180°</text>'
    + '<g transform="translate(346,25)"><rect width="68" height="48" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/><line x1="46" y1="12" x2="26" y2="34" stroke="#0284c7" stroke-width="2.5"/><polygon points="23,37 31,34 26,29" fill="#0284c7"/><circle cx="16" cy="34" r="4" fill="#dc2626"/><text x="34" y="60" font-size="8.5" font-weight="bold" fill="#0369a1" text-anchor="middle">Rotasi: ↙ + Kiri-Bawah</text></g></svg>';
  const figMatrixSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 96" width="436" height="96" style="max-width:100%;height:auto;display:block;margin:10px auto">'
    + '<rect x="0" y="0" width="436" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    + '<text x="108" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Matriks Penjumlahan: Col 1 + Col 2 = Col 3</text>'
    + '<text x="328" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Superposisi XOR: Sama Hapus, Beda Bertahan</text>'
    + '<line x1="218" y1="10" x2="218" y2="88" stroke="#cbd5e1" stroke-dasharray="4 3"/>'
    + '<g transform="translate(14,25)"><rect width="48" height="44" rx="5" fill="#fff" stroke="#64748b"/><circle cx="24" cy="22" r="4" fill="#0284c7"/><text x="24" y="56" font-size="8.5" fill="#475569" text-anchor="middle">1 titik</text></g>'
    + '<text x="72" y="50" font-size="12" font-weight="bold" fill="#0284c7" text-anchor="middle">+</text>'
    + '<g transform="translate(82,25)"><rect width="48" height="44" rx="5" fill="#fff" stroke="#64748b"/><circle cx="15" cy="14" r="3.5" fill="#0284c7"/><circle cx="33" cy="14" r="3.5" fill="#0284c7"/><circle cx="24" cy="30" r="3.5" fill="#0284c7"/><text x="24" y="56" font-size="8.5" fill="#475569" text-anchor="middle">3 titik</text></g>'
    + '<text x="140" y="50" font-size="12" font-weight="bold" fill="#0284c7" text-anchor="middle">=</text>'
    + '<g transform="translate(150,25)"><rect width="48" height="44" rx="5" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/><circle cx="15" cy="13" r="3.2" fill="#dc2626"/><circle cx="33" cy="13" r="3.2" fill="#dc2626"/><circle cx="15" cy="31" r="3.2" fill="#dc2626"/><circle cx="33" cy="31" r="3.2" fill="#dc2626"/><text x="24" y="56" font-size="8.5" font-weight="bold" fill="#0369a1" text-anchor="middle">4 titik</text></g>'
    + '<g transform="translate(234,25)"><rect width="48" height="44" rx="5" fill="#fff" stroke="#64748b"/><line x1="24" y1="22" x2="24" y2="7" stroke="#0284c7" stroke-width="2.8"/><line x1="24" y1="22" x2="39" y2="22" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="3 2"/><text x="24" y="56" font-size="8" fill="#475569" text-anchor="middle">Atas+Kanan</text></g>'
    + '<text x="292" y="50" font-size="11" font-weight="bold" fill="#0284c7" text-anchor="middle">⊕</text>'
    + '<g transform="translate(302,25)"><rect width="48" height="44" rx="5" fill="#fff" stroke="#64748b"/><line x1="24" y1="22" x2="39" y2="22" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="3 2"/><line x1="24" y1="22" x2="24" y2="37" stroke="#0284c7" stroke-width="2.8"/><text x="24" y="56" font-size="8" fill="#475569" text-anchor="middle">Kanan+Bawah</text></g>'
    + '<text x="360" y="50" font-size="12" font-weight="bold" fill="#0284c7" text-anchor="middle">=</text>'
    + '<g transform="translate(370,25)"><rect width="48" height="44" rx="5" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/><line x1="24" y1="22" x2="24" y2="7" stroke="#0284c7" stroke-width="2.8"/><line x1="24" y1="22" x2="24" y2="37" stroke="#0284c7" stroke-width="2.8"/><text x="24" y="56" font-size="8" font-weight="bold" fill="#0369a1" text-anchor="middle">Atas+Bawah</text></g></svg>';
  update(figural, {
    title: 'Figural · Serial, Analogi Gambar, dan Matriks',
    summary: 'Lacak arah, posisi, warna, dan jumlah secara terpisah pada tiga jenis soal resmi.',
    sections: [
      page('Serial gambar',
        '<p>Dalam kisi-kisi resmi <strong>KepmenPANRB 674/2026</strong>, soal <strong>Serial Gambar</strong> menempatkan 3 hingga 5 panel berurutan dan meminta Anda menentukan konfigurasi langkah berikutnya. Jangan pernah mencoba menghafalkan keseluruhan isi panel sekaligus! Pecah pemindaian memakai metode <strong>Filter Atribut Tunggal</strong>:</p>'
        + figSerialSvg
        + '<table class="table table-sm"><thead><tr><th>Urutan Cek Atribut</th><th>Hal yang Diamati</th><th>Trik Eliminasi Cepat di Opsi A–E</th></tr></thead><tbody>'
        + '<tr><td><strong>1. Bentuk &amp; Jumlah Sisi</strong></td><td>Bertambah +1 sisi (segitiga → segiempat → segilima), berkurang −1, atau tetap.</td><td>Coret segera opsi yang bentuk luar atau jumlah sisinya melenceng!</td></tr>'
        + '<tr><td><strong>2. Rotasi Panah / Sudut</strong></td><td>Putaran searah jarum jam (<code>CW: +45° atau +90°</code>) vs berlawanan (<code>CCW: −45° atau −90°</code>).</td><td>Lacak hanya jarum/panah dari panel 1 sampai 4; tentukan arah tepat panel ke-5!</td></tr>'
        + '<tr><td><strong>3. Posisi Kuadran &amp; Warna Isi</strong></td><td>Objek berputar sudut pada kisi 2×2 atau arsiran berganti putih, biru muda, dan penuh.</td><td>Jika dua objek bergerak berlawanan arah (satu CW dan satu CCW), catat arah keduanya pada dua baris terpisah.</td></tr>'
        + '</tbody></table>'
        + '<div class="callout"><strong>Hukum Siklus Kuadran 2×2:</strong> Jika elemen bergerak +1 langkah sudut setiap panel pada kotak 2×2 atau rotasi +90°, maka posisi pada <strong>Panel ke-5 selalu kembali identik dengan Panel ke-1</strong>!</div>'
      ),
      page('Analogi gambar',
        '<p>Pada soal <strong>Analogi Gambar (A : B :: C : ?)</strong>, Anda mengekstrak transformasi geometris pasti dari Gambar Pertama ke Kedua, lalu menyalin operasi identik untuk Gambar Ketiga. Jebakan tersering di CAT BKN adalah tertukarnya <strong>Pencerminan</strong> dengan <strong>Rotasi 180°</strong>, serta <strong>Pertukaran Lapisan Dalam dan Luar</strong>:</p>'
        + figMirrorSvg
        + '<table class="table table-sm"><thead><tr><th>Operasi Transformasi</th><th>Dampak pada Posisi Kiri &amp; Kanan</th><th>Dampak pada Posisi Atas &amp; Bawah</th><th>Tanda Asimetris Penentu</th></tr></thead><tbody>'
        + '<tr><td><strong>Cermin Vertikal</strong></td><td>Bertukar (kiri pindah kanan)</td><td>Tetap (atas tetap atas)</td><td>Panah kiri-atas menjadi kanan-atas; titik tepi kanan pindah ke kiri.</td></tr>'
        + '<tr><td><strong>Cermin Horizontal</strong></td><td>Tetap</td><td>Bertukar (atas pindah bawah)</td><td>Panah menunjuk atas berbalik menunjuk bawah pada sisi horizontal sama.</td></tr>'
        + '<tr><td><strong>Rotasi 180°</strong></td><td>Bertukar</td><td>Bertukar sekaligus!</td><td>Keduanya terbalik diagonal (kanan-atas berpindah diagonal ke kiri-bawah).</td></tr>'
        + '<tr><td><strong>Swap Lapisan Dalam–Luar</strong></td><td colspan="3">Bangun kecil di dalam membesar ke lapisan luar, bangun luar menyusut ke dalam, disertai pertukaran warna atau jumlah sisi.</td></tr>'
        + '</tbody></table>'
      ),
      page('Matriks gambar',
        '<p>Subtes baru wajib <strong>Penalaran Matriks 3×3</strong> menggantikan Ketidaksamaan Gambar. Sembilan kotak diatur dalam 3 baris dan 3 kolom; temukan kaidah konsisten di Baris 1 dan Baris 2 (atau Kolom 1 dan 2) sebelum mengisi sel kanan bawah:</p>'
        + figMatrixSvg
        + '<ol><li><strong>Aturan Latin Square (Sudoku):</strong> setiap baris dan kolom wajib memuat tepat satu dari 3 bentuk, 3 warna isian, dan 3 arah panah yang tersedia — coret atribut yang sudah muncul dua kali untuk langsung mengunci jawaban tunggal!</li>'
        + '<li><strong>Aturan Penjumlahan Elemen:</strong> jumlah titik, sudut, atau ruas garis pada Kolom 1 ditambah Kolom 2 sama dengan Kolom 3 di setiap baris (contoh <code>1 + 3 = 4 titik</code>), sementara bentuk bingkai mengikuti pola baris atau kolom.</li>'
        + '<li><strong>Aturan Superposisi XOR &amp; Irisan AND:</strong> pada XOR, ruas garis yang muncul pada posisi sama di Kolom 1 dan Kolom 2 saling meniadakan sehingga hilang di Kolom 3; pada Irisan AND, hanya elemen kembar yang bertahan.</li></ol>'
        + ref(skdSource, 'KepmenPANRB 674/2026 · Tiga jenis figural')
      )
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
