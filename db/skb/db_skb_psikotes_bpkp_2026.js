/* Soal orisinal GOCPNS. Empat paket dengan data berbeda dan komposisi yang sama. */
(function () {
  const bucket = 'PSIKOTES_AUDITOR';
  const groups = {
    reasoning: ['aud72-psi-kognitif', 'Penalaran'],
    checking: ['aud72-psi-klerikal', 'Ketelitian dan tempo'],
    consistency: ['psi26-konsistensi', 'Konsistensi membaca pernyataan'],
    response: ['aud72-psi-kepribadian', 'Respons kerja']
  };
  const make = (prompt, answer, distractors, trick, explanation) => ({ prompt, answer, distractors, trick, explanation });
  const num = value => value.toLocaleString('id-ID');
  const time = value => String(Math.floor(value / 60)).padStart(2, '0') + '.' + String(value % 60).padStart(2, '0');
  const numeric = (prompt, values, trick, explanation, format = num) => {
    const [answer, ...distractors] = values;
    return make(prompt, format(answer), distractors.map(format), trick, explanation);
  };

  function pipeline(task, start, spacing, first, review, deadline) {
    const times = [0, 1, 2, 3].map(i => start + i * spacing);
    const finishes = [];
    let firstEnds = 0;
    for (const ready of times) {
      firstEnds = Math.max(ready, firstEnds) + first;
      finishes.push(Math.max(firstEnds, finishes.at(-1) ?? 0) + review);
    }
    const yes = finishes.filter(t => t <= deadline).length;
    return numeric(
      `Empat ${task} siap berturut-turut pada ${times.map(time).join(', ')}. Masing-masing pemeriksa memulai berkas berikutnya begitu petugas dan berkas siap, satu per satu menurut urutan masuk. Pemeriksa 1 memerlukan ${first} menit per berkas. Pemeriksa 2 mereviu berkas yang sudah selesai di Pemeriksa 1 selama ${review} menit per berkas. Berapa berkas selesai direviu paling lambat pukul ${time(deadline)}?`,
      [yes, ...[0, 1, 2, 3, 4].filter(n => n !== yes)],
      'Hitung waktu selesai setiap tahap. Reviu berikutnya mulai setelah dokumen siap dan pereviu bebas.',
      `Akhir reviu tiap berkas adalah ${finishes.map(time).join(', ')}. Ada ${yes} waktu selesai yang tidak melewati ${time(deadline)}.`
    );
  }

  function conditional(subject, result, alternative) {
    return make(
      `Untuk ${subject}, sebuah kasus ditinjau jika ditandai sebagai pengecualian atau masuk sampel wajib. Jika ditinjau, kasus itu tercatat di ${result} atau sistem sedang dalam ${alternative}. Sistem tidak dalam ${alternative}, dan kasus ini tidak tercatat di ${result}. Apa simpulan yang pasti benar?`,
      'Kasus tidak ditandai sebagai pengecualian dan tidak masuk sampel wajib.',
      ['Kasus masuk sampel wajib tetapi tidak ditandai.', 'Kasus ditandai sebagai pengecualian tetapi tidak masuk sampel wajib.', 'Kasus ditinjau meskipun sumber pemilihannya belum diketahui.', 'Salah satu dari dua alasan peninjauan pasti terpenuhi.'],
      'Mulai dari syarat akibat yang tidak terjadi. Tarik kesimpulan mundur satu aturan dalam tiap langkah.',
      `Tidak ada entri di ${result} dan tidak ada ${alternative}. Kedua akibat peninjauan tidak terjadi, sehingga kasus tidak ditinjau. Karena salah satu alasan saja sudah cukup untuk peninjauan, kedua alasan itu tidak terpenuhi.`
    );
  }

  function balance(task, total, extra, factor, transfer) {
    const b = (total - extra) / (factor + 2);
    const a = b + extra, c = b * factor, remaining = c - transfer;
    return numeric(
      `Ada ${total} ${task} terbagi ke Tim A, B, dan C. A menerima ${extra} lebih banyak daripada B. C menerima ${factor} kali jumlah B. Setelah pembagian, C mengirim ${transfer} berkas ke A. Berapa berkas yang masih dipegang C?`,
      [remaining, c, b, c + transfer, a + transfer],
      'Sisihkan kelebihan A dulu. Bagi sisa ke bagian yang besarnya sama dengan jatah B.',
      `Setelah mengurangi kelebihan A sebesar ${extra}, ada ${factor + 2} bagian yang sama. B menerima ${b}, sehingga C awalnya ${c}. Sesudah perpindahan, C memegang ${c} − ${transfer} = ${remaining} berkas.`
    );
  }

  function union(task, a, b, c, ab, ac, bc, all) {
    const one = a + b + c - 2 * (ab + ac + bc) + 3 * all;
    const two = ab + ac + bc - 3 * all;
    const any = one + two + all;
    return numeric(
      `Dalam ${task}, temuan dikelompokkan berdasarkan tanda A, B, dan C. Jumlah yang memiliki A adalah ${a}, B ${b}, C ${c}. Irisan A–B ada ${ab}, A–C ${ac}, B–C ${bc}. Setiap irisan tersebut masih mencakup ${all} temuan yang mempunyai ketiga tanda. Berapa temuan yang memiliki tepat satu tanda?`,
      [one, any, one + all, a + b + c - 2 * (ab + ac + bc), two],
      'Pisahkan irisan tiga dari irisan berpasangan terlebih dahulu, kemudian cari bagian A saja, B saja, dan C saja.',
      `Bagian satu tanda adalah A: ${a - ab - ac + all}, B: ${b - ab - bc + all}, C: ${c - ac - bc + all}. Jumlahnya ${one}. Temuan dengan tiga tanda masuk ke kedua irisan yang dikurangkan dari setiap kelompok, sehingga dihitung kembali sekali saat mencari bagian kelompok itu saja.`
    );
  }

  function transform(task, domain, start, pivot, shift) {
    const rotated = (start.indexOf(pivot) + shift) % start.length;
    const reversed = start.slice(0, rotated + 1).split('').reverse().join('') + start.slice(rotated + 1);
    const answer = reversed.slice(1) + reversed[0];
    const left = start.slice(1) + start[0];
    const atPivot = start.indexOf(pivot) + 1;
    const incorrectOrder = left.slice(0, rotated + 1).split('').reverse().join('') + left.slice(rotated + 1);
    const oldPivot = start.slice(0, atPivot).split('').reverse().join('') + start.slice(atPivot);
    return make(
      `Pada ${task}, sebuah kode awal untuk ${domain} adalah ${start}. Cari posisi simbol ${pivot}, lalu maju ${shift} posisi dari simbol itu. Jika melewati ujung, lanjutkan dari kiri. Balik urutan dari posisi pertama sampai posisi yang ditemukan, termasuk kedua ujungnya. Terakhir pindahkan simbol paling kiri ke paling kanan. Apa kode akhirnya?`,
      answer, [reversed, incorrectOrder, oldPivot.slice(1) + oldPivot[0], left],
      'Tandai posisi tujuan pada kode asli. Terapkan perubahan terpisah sesuai urutannya.',
      `Posisi tujuan adalah ${rotated + 1}. Setelah bagian awal dibalik, kodenya ${reversed}. Memindahkan simbol paling kiri ke ujung kanan menghasilkan ${answer}.`
    );
  }

  function visual(label, arrowStart, oddSpin, evenSpin, dotsStart) {
    const arrows = ['up', 'right', 'down', 'left'];
    const directions = ['Atas', 'Kanan', 'Bawah', 'Kiri'];
    const cells = [];
    let direction = arrowStart, dots = dotsStart;
    for (let step = 0; step < 6; step++) {
      cells.push([direction, dots]);
      direction = (direction + (step % 2 ? evenSpin : oddSpin) + 4) % 4;
      if (step % 2 === 0) dots = 3 - dots;
    }
    const [lastDirection, lastDots] = cells[5];
    const panel = (direction, count) => [arrows[direction],
      ...Array.from({ length: 3 }, (_, i) => i < count ? 'point' : 'hollow-point')].join(' ');
    const choice = (direction, count) => window.TiuFigural.panelChoice(panel(direction, count));
    const example = cells.slice(0, 5).map(([direction, count]) => panel(direction, count));
    const item = make(
      `Amati deret panel ${label}. Arah kepala panah dan jumlah titik hitam mengikuti siklus yang berulang tiap dua perpindahan. Pilih panel keenam.`,
      choice(lastDirection, lastDots),
      [choice(lastDirection, 3 - lastDots), choice((lastDirection + 1) % 4, lastDots),
        choice((lastDirection + 2) % 4, lastDots), choice((lastDirection + 3) % 4, 3 - lastDots)],
      'Pisahkan pola kepala panah dan jumlah titik. Bandingkan perpindahan 1→2 dengan 3→4, lalu 2→3 dengan 4→5.',
      `Perpindahan 5→6 mengikuti jenis perubahan yang sama seperti 1→2 dan 3→4. Arah berubah dari ${directions[cells[4][0]].toLowerCase()} menjadi ${directions[lastDirection].toLowerCase()}, dan jumlah titik hitam menjadi ${lastDots}.`
    );
    return { ...item, img: window.TiuFigural.panelDiagram([[...example, '']]) };
  }

  function rate(task, done, hours, returned, added, target) {
    const current = done - returned, total = done + added;
    const need = Math.ceil(total * target / 100) - current;
    const toMinutes = count => Math.ceil(count * hours * 60 / done);
    const minutes = toMinutes(need);
    return numeric(
      `Tim menyelesaikan ${done} ${task} dalam ${hours} jam. Dari jumlah itu, ${returned} dikembalikan sehingga kembali berstatus belum selesai. Masuk ${added} berkas tambahan, sehingga total menjadi ${total}. Dengan laju awal tetap, berapa menit paling sedikit lagi agar setidaknya ${target}% dari total berkas selesai? Bulatkan ke atas ke menit utuh bila perlu.`,
      [minutes, toMinutes(need - returned), minutes + 15,
        toMinutes(need + returned), toMinutes(total - current)],
      'Hitung berkas yang masih berstatus selesai. Ubah target persen menjadi jumlah berkas utuh.',
      `Target minimal ${Math.ceil(total * target / 100)} berkas. Saat ini selesai ${current}, jadi perlu ${need}. Lajunya ${done / hours} per jam, sehingga perlu ${minutes} menit.`,
      n => `${n} menit`
    );
  }

  const rotate = (rows, offset) => rows.slice(offset).concat(rows.slice(0, offset));

  function compare(task, base, flags) {
    const rows = [
      [base[0], flags[0], base[2], base[3], base[4]],
      [flags[1], base[1], flags[2], base[3], base[4]],
      [base[0], base[1], flags[2], flags[3], base[4]],
      [base[0], flags[0], flags[2], base[3], flags[4]],
      [base[0], base[1], base[2], flags[3], flags[4]]
    ];
    const shown = rotate(rows, Number(base[0].slice(-2)) % rows.length);
    const found = shown.indexOf(rows[2]) + 1;
    const line = row => row.join(' | ');
    return make(
      `Periksa salinan data ${task}. Kolom berurutan adalah kode, unit, tanggal, nilai, dan status. Baris mana yang berbeda tepat pada tanggal dan nilai?
Acuan: ${line(base)}
${shown.map((row, i) => (i + 1) + '. ' + line(row)).join('\n')}`,
      `Baris ${found}`, [1, 2, 3, 4, 5].filter(n => n !== found).map(n => `Baris ${n}`),
      'Cari tanggal yang berbeda, lalu uji nilai dan pastikan tiga kolom lain tetap sama.',
      `Baris ${found} mengubah tanggal ${base[2]} menjadi ${flags[2]} dan nilai ${base[3]} menjadi ${flags[3]}. Kode, unit, dan statusnya tetap sama.`
    );
  }

  function ledger(task, rows) {
    const gap = rows.filter(([a, b]) => a > 0 && b > 0).reduce((s, [a, b]) => s + Math.abs(a - b), 0);
    const net = rows.filter(([a, b]) => a > 0 && b > 0).reduce((s, [a, b]) => s + a - b, 0);
    const gross = rows.reduce((s, [a, b]) => s + Math.abs(a - b), 0);
    const first = Math.abs(rows[0][0] - rows[0][1]);
    return numeric(
      `Hitung total selisih absolut untuk rekonsiliasi ${task}, tetapi hanya untuk pasangan yang tercatat pada kedua sisi. Angka 0 menandakan sisi itu belum tercatat.
${rows.map(([a, b], i) => `${i + 1}. ${num(a)} | ${num(b)}`).join('\n')}`,
      [gap, Math.abs(net), gross, first, gap + first],
      'Singkirkan pasangan dengan nilai 0 terlebih dahulu. Ubah selisih setiap pasangan menjadi positif sebelum penjumlahan.',
      `Pasangan yang tercatat pada kedua sisi memberi selisih ${rows.filter(([a, b]) => a > 0 && b > 0).map(([a, b]) => num(Math.abs(a - b))).join(' + ')} = ${num(gap)}.`
    );
  }

  function logs(task, a, b, c, mark, excluded) {
    return make(
      `Log ${task} memuat kode, urutan versi, dan status. Untuk tiap kode, pakai hanya versi terbesar. Laporkan kode yang pada versi akhir berstatus ${mark}. Status lain adalah ${excluded}.
${a}-3 ${mark} | ${b}-1 ${excluded} | ${c}-4 ${excluded} | ${a}-1 ${excluded} | ${b}-4 ${mark} | ${a}-5 ${excluded} | ${c}-6 ${mark} | ${b}-2 ${excluded} | ${c}-2 ${mark}`,
      `${b} dan ${c}`, [`${a} dan ${b}`, `${a} dan ${c}`, `Hanya ${c}`, 'Ketiganya'],
      'Kelompokkan kode, catat versi terbesar masing-masing, lalu lihat statusnya.',
      `Versi terakhir adalah ${a}-5 (${excluded}), ${b}-4 (${mark}), dan ${c}-6 (${mark}). Versi lama untuk kode ${a} sempat memenuhi kriteria.`
    );
  }

  function ruleRows(task, key, limit, target, extra) {
    const data = [
      [key, limit, true, extra], [key, limit + 1, false, target],
      [key, limit, false, target], [key, limit - 1, true, target], [key + 'X', limit, true, target]
    ];
    return make(
      `Tandai baris ${task} yang memenuhi ketiga syarat. Unit harus persis ${key}. Nilai harus minimal ${limit}. Baris harus terverifikasi atau berstatus ${target} (boleh keduanya).
${data.map(([unit, value, checked, status], i) => `${i + 1}. ${unit} | ${value} | ${checked ? 'Terverifikasi' : 'Belum verifikasi'} | ${status}`).join('\n')}`,
      'Baris 1, 2, dan 3', ['Baris 1 dan 3', 'Baris 2, 3, dan 4', 'Baris 3, 4, dan 5', 'Baris 2 dan 5'],
      'Coret unit dan nilai yang tidak memenuhi ambang lebih dulu. Periksa kata “atau” pada baris yang tersisa.',
      'Baris 1 memenuhi syarat lewat verifikasi. Baris 2 dan 3 memenuhi syarat lewat status. Baris 4 di bawah ambang, sedangkan unit baris 5 berbeda.'
    );
  }

  function twins(task, prefix, base) {
    const rows = [
      [prefix[0], base, 1],
      [prefix[1], base, 2],
      [prefix[0], base, 2],
      [prefix[1], base + 1, 1],
      [prefix[1], base, 1],
      [prefix[0], base, 2]
    ];
    return make(
      `Cari dua baris yang memiliki tiga kolom identik pada rekap ${task}. Nomor faktur yang sama boleh dipakai penyedia berbeda, dan satu faktur boleh dibayar bertahap.
Penyedia | Faktur | Termin
${rows.map((row, i) => (i + 1) + '. ' + row.join(' | ')).join('\n')}`,
      'Baris 3 dan 6', ['Baris 1 dan 3', 'Baris 2 dan 3', 'Baris 2 dan 5', 'Baris 4 dan 5'],
      'Anggap tiga kolom sebagai satu kode. Perbedaan satu kolom berarti kombinasi berbeda.',
      `Baris 3 dan 6 sama-sama ${rows[2].join(' | ')}. Baris lain tampak dekat jika satu dari tiga kolom saja diabaikan.`
    );
  }

  function calendar(task, month, day) {
    const fmt = (d, m) => String(d).padStart(2, '0') + '/' + String(m).padStart(2, '0');
    const control = [
      [day, month, day, month], [day + 1, month, day, month],
      [day, month + 1, day, month + 1], [day + 1, month + 1, day + 1, month],
      [day + 2, month, day + 1, month + 1]
    ];
    return make(
      `Bandingkan tanggal register dan dokumen untuk ${task}. Semua memakai format DD/MM. Pada baris mana hari tetap sama, tetapi bulannya berbeda?
${control.map(([d, m, dd, mm], i) => `${i + 1}. ${fmt(d, m)} | ${fmt(dd, mm)}`).join('\n')}`,
      'Baris 4', ['Baris 1', 'Baris 2', 'Baris 3', 'Baris 5'],
      'Tandai kesamaan bagian DD lebih dulu, baru bandingkan MM.',
      `Baris 4 membandingkan ${fmt(day + 1, month + 1)} dan ${fmt(day + 1, month)}. Hari sama, bulan berbeda. Baris 5 mengubah keduanya.`
    );
  }

  function consistency([context, first, second, key, why]) {
    const options = [
      'Pernyataan (1) sesuai dan (2) bertentangan.',
      'Pernyataan (2) sesuai dan (1) bertentangan.',
      'Kedua pernyataan terbukti sesuai.',
      'Kedua pernyataan bertentangan dengan catatan.',
      'Salah satu terbukti sesuai, tetapi pernyataan lainnya belum bisa dinilai.'
    ];
    return make(
      `${context}
(1) ${first}
(2) ${second}
Bagaimana hubungan kedua pernyataan dengan fakta pada catatan?`,
      options[key], options.filter((_, i) => i !== key),
      'Untuk tiap pernyataan, tandai terbukti, bertentangan, atau belum diketahui. Perhatikan batas waktu dan lingkupnya.',
      why
    );
  }

  function situation([context, answer, first, second, third, fourth, why]) {
    return make(
      `${context} Apa langkah pertama yang paling tepat?`,
      answer, [first, second, third, fourth],
      'Cari tindakan yang menangani risiko saat ini, memberi tahu pihak yang berwenang, dan tetap menyisakan waktu untuk verifikasi.',
      why
    );
  }

  const reasoningCases = [
    [
      ['laporan kas', 490, 6, 9, 13, 537], ['permintaan data', 570, 6, 11, 7, 610],
      ['register piutang', 'rekap harian', 'mode pemeliharaan'], ['laporan lembur', 'log pemeriksaan', 'mode luring'],
      ['berkas pembayaran', 118, 10, 2, 13], ['dokumen reviu', 164, 14, 3, 17],
      ['rekap laporan', 43, 37, 36, 15, 12, 10, 6], ['rekap pengesahan', 36, 49, 38, 17, 11, 14, 7],
      ['arsip digital', 'label rak', 'K7F2M9', '7', 2], ['pada kartu pertama', 0, 1, 2, 1],
      ['berkas bukti', 48, 3, 7, 26, 80], ['lembar kendali', 72, 4, 9, 30, 85]
    ],
    [
      ['berkas perjalanan', 495, 10, 6, 14, 544], ['ringkasan loket', 540, 5, 9, 8, 585],
      ['penerimaan arsip', 'log loket', 'gangguan daya'], ['pengujian aset', 'daftar tindak lanjut', 'pemulihan data'],
      ['lembar rekonsiliasi', 214, 16, 4, 25], ['bukti penyerahan', 156, 12, 2, 9],
      ['rekap inventaris', 52, 45, 47, 18, 16, 15, 9], ['rekap antrean', 31, 44, 42, 14, 13, 12, 5],
      ['loket pemeriksaan', 'kode penanda', 'P8Z1N5', 'N', 4], ['pada kartu kedua', 1, -1, 2, 2],
      ['dokumen transfer', 60, 4, 6, 32, 75], ['bukti inventaris', 81, 3, 8, 29, 90]
    ],
    [
      ['rekap mutasi', 465, 8, 10, 12, 499], ['berita acara', 600, 12, 7, 15, 667],
      ['tiket verifikasi', 'dashboard', 'mode antre'], ['disposisi barang', 'register mutasi', 'sinkronisasi tertunda'],
      ['surat konfirmasi', 132, 12, 3, 11], ['bukti kontrak', 155, 15, 5, 21],
      ['rekap konfirmasi', 48, 33, 46, 13, 17, 14, 7], ['rekap pengiriman', 35, 42, 50, 14, 19, 16, 8],
      ['pengiriman', 'kode kotak', 'S5L8A2', '8', 1], ['pada kartu ketiga', 2, 2, 1, 1],
      ['lembar hasil', 64, 4, 5, 34, 83], ['berkas pengujian', 84, 3, 11, 28, 88]
    ],
    [
      ['rekap stok', 480, 7, 10, 16, 535], ['klarifikasi kontrak', 555, 10, 8, 11, 593],
      ['surat masuk', 'log perkara', 'pemindahan server'], ['laporan produksi', 'daftar pengecekan', 'mode pencadangan'],
      ['catatan penerimaan', 200, 20, 4, 29], ['berkas pengujian', 148, 8, 3, 19],
      ['rekap uji mutu', 53, 41, 39, 16, 15, 13, 7], ['rekap transaksi', 41, 44, 38, 17, 10, 15, 5],
      ['register akhir', 'kode ruang', '8B3U7Q', '3', 1], ['pada kartu keempat', 3, 2, -1, 2],
      ['surat pengantar', 54, 3, 9, 35, 92], ['entri koreksi', 75, 5, 8, 31, 85]
    ]
  ];
  const checkingCases = [
    [
      ['daftar penerimaan', ['KA-7012', 'U21', '18/07', '87.910', 'OK'], ['U12', 'KA-7102', '18/09', '87.190', 'REVIU']],
      ['pemeriksaan kas', ['PB-6207', 'B91', '05/12', '90.234', 'ARSIP'], ['B19', 'PB-6270', '05/11', '90.324', 'BUKA']],
      ['transaksi kas', [[9150, 9600], [8450, 8060], [9075, 0], [7180, 7910], [9020, 8800], [7220, 7220]]],
      ['saldo material', [[4126, 4216], [5710, 5107], [6650, 6820], [0, 470], [2345, 2335], [3310, 3320]]],
      ['tanda kirim', 'KL', 'KR', 'KZ', 'VALID', 'CEK'], ['permintaan dokumen', 'DU', 'DA', 'DB', 'LENGKAP', 'KURANG'],
      ['pengadaan meja', 'UP-08', 850, 'FINAL', 'DRAF'], ['koreksi kas', 'PA-29', 120, 'CEK', 'ANTRE'],
      ['faktur distribusi', ['PS-09', 'PS-90'], 41620], ['daftar barang IT', ['KN-237', 'KN-273'], 82507],
      ['register serah terima', 6, 13], ['bank dokumen pengujian', 3, 19]
    ],
    [
      ['buku aset', ['AS-5812', 'F31', '24/06', '32.703', 'MASUK'], ['F13', 'AS-5821', '24/07', '32.073', 'RETUR']],
      ['register revisi', ['DL-8471', 'T60', '15/10', '90.158', 'KIRIM'], ['T06', 'DL-8417', '15/11', '90.185', 'TUNDA']],
      ['tagihan jasa', [[8110, 8670], [4100, 4010], [9000, 0], [7280, 7802], [8620, 8260], [7282, 7292]]],
      ['pembukuan bahan', [[3140, 3104], [5212, 5122], [9120, 9210], [0, 490], [1325, 1253], [1330, 1303]]],
      ['tiket layanan', 'PL', 'PR', 'PT', 'BUKA', 'TUTUP'], ['mutasi gudang', 'GQ', 'GZ', 'GY', 'MASUK', 'BATAL'],
      ['persetujuan loket', 'TG-11', 790, 'SAH', 'ANTRE'], ['reviu kegiatan', 'RA-09', 100, 'SELESAI', 'DRAF'],
      ['tagihan pelatihan', ['KU-451', 'KU-415'], 67091], ['kas unit', ['OP-725', 'OP-752'], 53802],
      ['tanda serah', 8, 21], ['pengiriman awal', 1, 8]
    ],
    [
      ['lembar koreksi', ['ZK-3826', 'P13', '14/03', '25.819', 'REVIU'], ['P31', 'ZK-3862', '14/02', '25.891', 'FINAL']],
      ['daftar perubahan', ['SN-3714', 'G08', '26/05', '68.902', 'SAH'], ['G80', 'SN-3741', '26/07', '68.092', 'CEK']],
      ['laporan perjalanan', [[3215, 3315], [8710, 8170], [1000, 0], [8178, 8710], [6421, 6412], [6601, 6610]]],
      ['biaya distribusi', [[5110, 5101], [6240, 6420], [7063, 7036], [0, 540], [7835, 7853], [4330, 4303]]],
      ['dokumen revisi', 'RA', 'RB', 'RC', 'FINAL', 'DRAF'], ['nomor antrean', 'NM', 'MN', 'SM', 'INVALID', 'VALID'],
      ['verifikasi buku', 'BU-45', 912, 'SIAP', 'REVISI'], ['pemindahan sampel', 'SM-51', 365, 'FINAL', 'ANTRE'],
      ['dokumen prioritas', ['PD-480', 'PD-408'], 61807], ['faktur koreksi', ['KR-509', 'KR-590'], 28536],
      ['permintaan masuk', 4, 16], ['buktipotong', 11, 23]
    ],
    [
      ['inspeksi lokasi', ['SR-4318', 'T15', '21/03', '45.709', 'TUTUP'], ['T51', 'SR-4381', '21/04', '45.790', 'BUKA']],
      ['log pencairan', ['VN-8103', 'K43', '11/09', '59.204', 'LENGKAP'], ['K34', 'VN-8130', '11/08', '59.240', 'REVISI']],
      ['rekap pemeliharaan', [[7231, 7321], [9108, 9081], [350, 0], [5610, 5160], [9460, 9640], [5340, 5430]]],
      ['kas operator', [[9810, 9180], [3711, 3171], [8150, 8510], [0, 670], [8231, 8321], [7330, 7303]]],
      ['validasi pengukuran', 'VU', 'VR', 'VT', 'SAH', 'TOLAK'], ['lampiran laporan', 'LA', 'LB', 'LC', 'MASUK', 'PERIKSA'],
      ['telaah lampiran', 'KL-13', 870, 'CEK', 'DRAF'], ['serah terima', 'BT-78', 900, 'LENGKAP', 'REVIU'],
      ['koreksi penerimaan', ['DS-219', 'DS-291'], 93463], ['inventaris alat', ['NT-98', 'NT-89'], 82107],
      ['berita acara', 9, 18], ['disposisi pengaduan', 2, 7]
    ]
  ];

  const consistencyCases = [
    [
      ['Rika biasa memeriksa ringkasan sebelum mengirim dan meminta pemeriksaan kedua hanya bila nilai berubah.', 'Rika dapat mengirim ringkasan tanpa pemeriksaan kedua jika nilai tetap.', 'Rika selalu melibatkan pemeriksa kedua sebelum mengirim.', 0, 'Kata “hanya” membatasi pemeriksaan kedua pada kasus nilai berubah.'],
      ['Adi menunda keputusan ketika bukti inti belum ada. Jika bukti inti cukup dan yang tertunda hanya format lampiran, ia menyampaikan hasil bertanda sementara.', 'Adi selalu menunggu semua lampiran selesai.', 'Status sementara memungkinkan hasil dikirim ketika yang tertunda hanya format lampiran.', 1, 'Format lampiran dan bukti inti punya perlakuan berbeda.'],
      ['Lina biasa bekerja sendiri untuk pencocokan data, tetapi selalu mengajak rekan saat harus menilai perubahan prosedur.', 'Lina umumnya bekerja sendiri ketika mencocokkan data.', 'Saat menilai perubahan prosedur, Lina melibatkan rekan.', 2, 'Kedua pernyataan berbicara tentang pekerjaan berbeda.'],
      ['Bima mulai dari antrean tertua, kecuali satu kasus dekat tenggat layanan. Dalam pengecualian itu ia mendahulukan kasus dekat tenggat.', 'Bima tidak pernah menyimpang dari antrean tertua.', 'Bima selalu memakai tenggat sebagai prioritas utama.', 3, 'Kedua klaim mutlak bertentangan dengan aturan umum dan pengecualiannya.'],
      ['Rudi mengirim ringkasan awal pukul 10.00. Catatan berhenti di situ dan tidak memuat riwayat pengiriman berikutnya.', 'Ringkasan awal dikirim pada pukul 10.00.', 'Rudi mengirim pembaruan setelah makan siang.', 4, 'Pengiriman awal terbukti. Catatan tidak cukup untuk menilai ada atau tidaknya pengiriman lanjutan.'],
      ['Dewi baru mulai memberi catatan sebelum rapat sejak minggu kedua. Pada minggu pertama ia selalu menyampaikan catatan sesudah rapat.', 'Pada minggu pertama Dewi sudah biasa memberi catatan sebelum rapat.', 'Mulai minggu kedua Dewi memberi catatan sebelum rapat.', 1, 'Kedua periode harus dibaca terpisah.'],
      ['Sandi langsung berdiskusi untuk pertanyaan kebijakan. Untuk koreksi salah ketik, ia memperbaikinya sendiri.', 'Sandi meminta diskusi segera untuk pertanyaan kebijakan.', 'Sandi juga selalu meminta diskusi untuk salah ketik.', 0, 'Jenis kendala menentukan kapan diskusi diperlukan.'],
      ['Tari menolak memakai data lama jika tanggal versi tidak dapat dipastikan. Di sesi Selasa tanggal versi dapat dipastikan, lalu ia memakai data lama itu.', 'Ada satu sesi ketika Tari memakai data lama.', 'Versi yang dipakai pada sesi Selasa mempunyai tanggal yang dapat dipastikan.', 2, 'Syarat untuk contoh yang dicatat terpenuhi, sehingga kedua klaim sesuai.']
    ],
    [
      ['Dalam pekerjaan rutin, Dani mengikuti daftar periksa lengkap. Jika sistem berhenti, ia menggunakan prosedur darurat tertulis.', 'Dalam gangguan sistem, Dani memakai prosedur darurat tertulis.', 'Catatan menyebut berapa kali sistem berhenti bulan ini.', 4, 'Prosedurnya diketahui. Jumlah gangguan belum bisa ditentukan.'],
      ['Nia lebih sering mengambil tugas analitis. Setiap rotasi bulanan ia juga bersedia menjadi koordinator bila dijadwalkan.', 'Nia menerima giliran koordinasi saat dijadwalkan.', 'Preferensi Nia untuk pekerjaan analitis tidak menutup tugas koordinasi.', 2, 'Pilihan yang lebih sering dan kesediaan saat diminta dapat berlaku bersama.'],
      ['Eka memberi umpan balik secara pribadi jika kesalahan menyangkut individu. Ia mengumumkan perubahan yang berlaku untuk semua orang.', 'Eka mengumumkan semua kesalahan individu di forum.', 'Eka menyampaikan perubahan untuk seluruh tim di forum.', 1, 'Lingkup individu dan aturan bersama menentukan jalur komunikasi yang berbeda.'],
      ['Dino meminta persetujuan untuk pengiriman eksternal. Untuk catatan internal biasa, ia mengirim sesuai jadwal tanpa persetujuan tambahan.', 'Dino meminta persetujuan untuk pengiriman eksternal.', 'Dino selalu meminta persetujuan tambahan untuk semua pesan internal.', 0, 'Persetujuan eksternal tidak otomatis berlaku untuk catatan internal.'],
      ['Rani bertanya lebih awal bila tujuan tugas belum jelas. Bila tujuan sudah ditulis lengkap, ia mulai bekerja dan mencatat pertanyaan teknis untuk kemudian.', 'Rani selalu menunda pekerjaan hingga dapat bertanya.', 'Rani tidak bertanya lebih awal dalam keadaan apa pun.', 3, 'Aturan Rani bergantung pada kejelasan tujuan. Kedua klaim mutlak keliru.'],
      ['Mila memeriksa semua transaksi di atas 100 juta dan hanya mengambil sampel untuk transaksi sampai dengan 100 juta.', 'Transaksi tepat 100 juta masuk kelompok yang selalu diperiksa.', 'Transaksi di atas 100 juta diperiksa semuanya.', 1, 'Batasnya “di atas”, sehingga angka tepat 100 juta masih masuk kelompok sampel.'],
      ['Pada rapat Senin, Gilang menyampaikan masalah pengiriman dan meminta bantuan. Catatan rapat tidak mencantumkan apa yang terjadi pada Jumat.', 'Gilang meminta bantuan pada Senin.', 'Gilang kembali meminta bantuan pada Jumat.', 4, 'Bukti Senin jelas. Kejadian Jumat tidak dapat diputuskan dari catatan.'],
      ['Untuk berkas umum, Ika biasa memilih penyimpanan bersama. Berkas terbatas disimpan di ruang kerja dengan kontrol akses.', 'Berkas umum dan terbatas punya perlakuan berbeda.', 'Ika menyimpan berkas terbatas di ruang kerja terkontrol.', 2, 'Berkas dibedakan berdasarkan lingkup akses.']
    ],
    [
      ['Sebelum jadwal berubah, Vina memeriksa data pada Jumat. Setelah jadwal berubah, ia selalu memeriksanya pada Rabu.', 'Vina memeriksa data pada Rabu baik sebelum maupun sesudah perubahan.', 'Setelah perubahan, Vina masih selalu memeriksa pada Jumat.', 3, 'Satu periode memakai Jumat dan yang lain Rabu.'],
      ['Wawan suka menyiapkan catatan sendiri. Untuk keputusan yang memerlukan otorisasi, ia tetap menghubungi penanggung jawab.', 'Wawan lebih suka menyiapkan catatan sendiri.', 'Untuk keputusan berotorisasi, Wawan menyelesaikan semuanya sendiri.', 0, 'Kebiasaan menyiapkan catatan berbeda dari kewenangan mengambil keputusan.'],
      ['Tia mengecek dua kali jika sumbernya hasil salin manual. Untuk data yang ditarik otomatis, ia melakukan satu pemeriksaan.', 'Tia selalu mengecek data dua kali.', 'Data otomatis diperiksa satu kali.', 1, 'Asal data menentukan jumlah pemeriksaan.'],
      ['Novi menguji lima dokumen dengan aturan lama dan lima dengan aturan baru. Revisi aturan terjadi tepat di antaranya.', 'Tidak semua dokumen diuji dengan aturan lama.', 'Ada dokumen yang diuji dengan aturan baru.', 2, 'Masing-masing aturan dipakai pada lima dokumen.'],
      ['Damar memperbaiki entri pada Selasa pukul 15.30. Daftar yang ditampilkan hanya memuat perubahan hari Selasa.', 'Damar melakukan perbaikan pada Selasa sore.', 'Damar melakukan perbaikan tambahan pada Rabu pagi.', 4, 'Catatan yang dibatasi hari Selasa tidak menjawab kejadian Rabu.'],
      ['Setiap kali dampak masalah ditaksir besar, Ira langsung melapor. Untuk dampak kecil, ia menunggu laporan berkala.', 'Ira melaporkan segera jika taksiran dampak besar.', 'Ira tidak pernah membedakan dampak saat memilih kapan melapor.', 0, 'Ambang dampak menentukan kapan tindakan diambil.'],
      ['Hani menyukai pembagian tugas jelas, tetapi bersedia menukar tugas jika ada kesepakatan baru dengan tim.', 'Hani tidak menukar tugas tanpa kesepakatan baru.', 'Preferensi Hani untuk pembagian yang jelas masih memungkinkan pertukaran tugas.', 2, 'Kesepakatan tim adalah syarat untuk pengecualian itu.'],
      ['Pada lokakarya terakhir, Putra memilih mencatat masukan secara tertulis. Catatan hanya meliputi lokakarya terakhir.', 'Putra mencatat secara tertulis pada lokakarya itu.', 'Putra selalu mencatat secara tertulis pada setiap lokakarya sebelumnya.', 4, 'Satu kejadian tidak cukup untuk menilai kebiasaan pada periode lain.']
    ],
    [
      ['Nanda melayani permintaan lengkap segera. Untuk yang belum lengkap, ia mencatat bagian yang kurang sebelum meminta perbaikan.', 'Nanda langsung memproses semua permintaan meski belum lengkap.', 'Pada permintaan belum lengkap, Nanda mencatat kekurangannya terlebih dahulu.', 1, 'Kelengkapan adalah kondisi yang membedakan tindakan.'],
      ['Susi memakai target harian untuk pekerjaan yang selesai dalam satu hari. Proyek panjang diukur lewat capaian mingguan.', 'Target harian berlaku untuk semua proyek panjang.', 'Tidak ada pekerjaan yang diukur berdasarkan target harian.', 3, 'Aturan secara eksplisit menyebut dua rentang waktu dan dua kelompok pekerjaan.'],
      ['Reno mengirim draf pada Sabtu. Riwayat unduhan oleh penerima belum tersedia.', 'Reno mengirim draf pada Sabtu.', 'Penerima sudah mengunduhnya pada Sabtu.', 4, 'Mengirim dan mengunduh adalah dua peristiwa berbeda. Bukti hanya mencatat yang pertama.'],
      ['Maya mengerjakan tugas cepat sendiri. Untuk analisis berisiko ia meminta penelaahan rekan sebelum menyampaikan hasil.', 'Maya dapat bekerja sendiri pada tugas cepat.', 'Analisis berisiko ditelaah rekan sebelum hasil disampaikan.', 2, 'Kebiasaan berbeda tetap konsisten karena tingkat risiko dan jenis tugas berbeda.'],
      ['Alif menggunakan daftar baku kecuali ketika instruksi baru telah disetujui. Pada Selasa ada instruksi baru yang disetujui dan dipakai.', 'Pada Selasa Alif memakai instruksi baru.', 'Alif tidak pernah menyimpang dari daftar baku.', 0, 'Selasa merupakan contoh pengecualian yang sah.'],
      ['Yuni biasa menyampaikan perbedaan pendapat setelah memastikan data. Untuk risiko keselamatan yang segera, ia memberi peringatan awal sambil melengkapi data.', 'Yuni selalu menunggu verifikasi penuh sebelum semua bentuk komunikasi.', 'Untuk risiko keselamatan mendesak, ia memberi peringatan sebelum seluruh data lengkap.', 1, 'Peringatan dini untuk situasi mendesak berbeda dari simpulan biasa.'],
      ['Sesi latihan 1 memuat pencocokan 30 catatan. Laporan yang tersedia hanya menyebut sesi 1.', 'Ada 30 catatan dalam sesi 1.', 'Sesi 2 memuat 30 catatan juga.', 4, 'Jumlah untuk sesi 1 diketahui. Tidak tersedia informasi tentang sesi 2.'],
      ['Ketika berkas sah dan lengkap, Joko menyimpan salinan. Ketika berkas belum sah, ia hanya menyimpan daftar kekurangan. Berkas K lengkap tetapi belum sah.', 'Berkas K masuk jalur daftar kekurangan.', 'Berkas K tidak memenuhi dua syarat penyimpanan salinan.', 2, 'Kelengkapan saja tidak cukup jika keabsahan belum terpenuhi.']
    ]
  ];

  const responseCases = [
    [
      ['Ringkasan akan dibahas sepuluh menit lagi. Angka utama berubah setelah sumber terbaru masuk, dan angkanya belum sempat diperiksa oleh rekan.',
        'Beritahu pemimpin rapat tentang perubahan dan batas verifikasi, lalu tampilkan angka terakhir yang sudah diuji.',
        'Gunakan angka baru dengan catatan kaki kecil.', 'Gunakan angka lama tanpa menjelaskan ada perubahan.', 'Tunda seluruh rapat sendiri sampai sumber baru diperiksa.', 'Rata-ratakan angka baru dan lama.',
        'Ketua dapat menentukan cara memakai angka sementara jika perubahan dan status verifikasinya diketahui.'],
      ['Dua rekan memberi instruksi berbeda untuk memilih sampel. Pekerjaan hari ini tetap bisa berjalan untuk bagian yang kriterianya sama.',
        'Kerjakan bagian yang kriterianya disepakati dan minta pemilik tugas menetapkan perlakuan untuk bagian berbeda.',
        'Ambil cara yang menghasilkan paling sedikit pemeriksaan.', 'Gabungkan sampel dari kedua cara tanpa catatan.', 'Kerjakan semua sesuai instruksi yang datang belakangan.', 'Tunda semua pekerjaan sampai kedua rekan kembali.',
        'Memisahkan bagian yang pasti dari bagian yang butuh keputusan menjaga kemajuan dan keterlacakan pilihan.'],
      ['Rekan baru salah menyalin angka dari formulir. Ia sudah melapor sendiri. Tabel belum dibagikan, tetapi rumus pada beberapa baris memakai nilai yang salah.',
        'Telusuri baris yang terdampak bersama rekan, koreksi rujukan, dan cek ulang hasil turunan.',
        'Perbaiki satu sel sumber dan langsung kirim.', 'Minta rekan mengulang seluruh kerja seorang diri.', 'Beri pelatihan singkat terlebih dahulu dan biarkan tabel menunggu.', 'Ganti rekan pada semua tugas berikutnya.',
        'Perbaikan harus mencakup sumber kesalahan dan angka yang diturunkan darinya.'],
      ['Sebelum menyerahkan daftar, Anda melihat satu data sensitif ikut tersalin di kolom tersembunyi. Penerima hanya memerlukan total.',
        'Siapkan versi terpisah berisi total saja dan periksa isi berkas sebelum mengirim lewat jalur yang disetujui.',
        'Kunci lembar dengan kata sandi dan kirim versi lengkap.', 'Kirim berkas dengan kolom tetap tersembunyi.', 'Kirim tangkapan layar lembar lengkap untuk mempercepat.', 'Hapus data dari berkas sumber bersama.',
        'Versi ringkas memberi informasi yang diperlukan sambil membatasi informasi yang dibagikan.'],
      ['Anda menerima koreksi hasil dari unit lain. Buktinya kuat untuk satu bagian, tetapi unit meminta semua catatan terkait dihapus.',
        'Ubah bagian yang didukung bukti, catat dasar revisi, dan pertahankan bagian lain sampai ada bukti tambahan.',
        'Pertahankan semua catatan agar versi lama konsisten.', 'Hapus semua catatan atas dasar kredibilitas unit.', 'Ubah semua lalu jelaskan ketidakpastiannya secara lisan.', 'Tunda bagian yang jelas sampai seluruh sengketa selesai.',
        'Nilai setiap klaim menurut bukti yang tersedia dan simpan jejak perubahan.'],
      ['Dua permintaan datang bersamaan. Satu pengiriman rutin jatuh tempo sore ini. Yang lain melibatkan kesalahan yang sedang memengaruhi pengiriman data lintas tim.',
        'Beritahu penanggung jawab tentang dampak yang sedang terjadi dan sepakati penanganan segera serta penyesuaian pekerjaan rutin.',
        'Ikuti urutan datang agar aturan antre konsisten.', 'Diam-diam beralih ke insiden sampai selesai.', 'Kerjakan tugas rutin dulu karena batas waktunya tertulis.', 'Teruskan nama orang yang diduga memicu kesalahan ke grup umum.',
        'Risiko yang sedang meluas perlu ditangani cepat. Penanggung jawab harus mengetahui dampaknya pada pekerjaan lain.'],
      ['Anggota tim mengirim dua versi laporan dengan nama sama. Satu sudah disetujui, versi lain berisi revisi yang belum pernah dibahas.',
        'Konfirmasi versi yang berstatus sah dan simpan versi revisi untuk ditelaah sebelum mengganti berkas yang disetujui.',
        'Pakai versi yang tanggal filenya paling baru.', 'Gabungkan kedua versi lalu minta persetujuan menyusul.', 'Kirim kedua versi agar penerima memilih.', 'Hapus versi revisi untuk menghindari kebingungan.',
        'Tanggal berkas belum memastikan versi terotorisasi. Pisahkan versi kerja dan versi yang sah.'],
      ['Anda diminta menyelesaikan 50 pemeriksaan dalam 30 menit. Estimasi dari pengerjaan awal menunjukkan separuh baru dapat diperiksa tepat waktu.',
        'Laporkan estimasi awal dan usulkan prioritas berdasarkan risiko dengan catatan jelas mengenai bagian yang belum diuji.',
        'Percepat dengan melewati kolom yang sering cocok.', 'Tandai semua yang belum sempat diperiksa sebagai lolos sementara.', 'Tunggu sampai tenggat untuk melaporkan hambatan.', 'Serahkan semua baris sisa kepada petugas lain tanpa koordinasi.',
        'Usulan yang transparan memungkinkan penanggung jawab mengatur kapasitas dan batas simpulan.']
    ],
    [
      ['Sumber data penerimaan belum memperbarui dua hari terakhir. Tim lain perlu hasil untuk mengambil keputusan besok.',
        'Tampilkan hasil sampai tanggal terakhir yang lengkap dan jelaskan dampak dua hari yang belum tercakup.',
        'Gunakan rerata dua hari dari minggu sebelumnya dalam hasil utama.', 'Berikan data tanpa menyebut batas periode.', 'Tahan semua hasil tanpa kabar sampai pembaruan masuk.', 'Campur data terakhir dan pembacaan sementara tanpa penanda.',
        'Batasi simpulan pada periode yang terbukti lengkap dan komunikasikan celah saat keputusan belum diambil.'],
      ['Petugas memberi versi dokumen baru setelah mendengar pertanyaan tim. Dokumen lama menunjukkan perbedaan yang penting bagi simpulan.',
        'Simpan kedua versi, catat kapan diperoleh, dan minta penjelasan serta dasar perubahannya.',
        'Pakai versi baru dan gantikan versi lama.', 'Simpulkan dokumen baru sengaja direkayasa.', 'Pakai versi lama saja karena diterima lebih awal.', 'Ambil bagian tiap versi yang paling mudah dipahami.',
        'Perbedaan versi perlu diusut. Jejak waktu dan alasan perubahan dapat membantu menilai bukti.'],
      ['Kesalahan satu petugas muncul lagi setelah umpan balik. Rekan lain mengusulkan mengumumkan namanya di rapat.',
        'Bahas polanya secara pribadi, cek apakah instruksi dipahami, dan sepakati cara meninjau pekerjaan berikutnya.',
        'Umumkan namanya agar menjadi pelajaran.', 'Perbaiki kesalahannya diam-diam setiap kali muncul.', 'Tarik semua tugasnya tanpa mencari penyebab.', 'Tunda pembicaraan sampai evaluasi tahun depan.',
        'Umpan balik pribadi dan langkah tindak lanjut mengatasi risiko kerja tanpa mempermalukan individu.'],
      ['Terdapat satu permintaan mendesak dari pejabat di luar jalur resmi. Data yang diminta terbatas, tetapi ia menawarkan persetujuan lewat pesan pribadi.',
        'Arahkan permintaan ke jalur resmi dan hubungi pemilik data untuk memeriksa otorisasi serta lingkup yang diperlukan.',
        'Kirim potongan data karena permintaannya mendesak.', 'Minta balasan pesan sebagai izin final.', 'Berikan akses sementara lalu cabut besok.', 'Tolak tanpa menjelaskan cara mengajukan ulang.',
        'Kebutuhan mendesak dapat ditangani sambil memeriksa otorisasi dan batas data yang boleh disampaikan.'],
      ['Pemeriksaan sampel mengungkap dua selisih serupa. Atasan ingin hasil awal dibahas hari ini, sementara penyebabnya belum diketahui.',
        'Laporkan dua selisih sebagai temuan awal, jelaskan bukti yang ada, dan usulkan pengujian tambahan sebelum menyimpulkan sebab.',
        'Anggap pola tersebut berlaku pada semua transaksi.', 'Tulis kesalahan sistem sebagai penyebab utama.', 'Hilangkan selisih dari ringkasan sampai semua diuji.', 'Langsung ubah prosedur tanpa mencatat hasil sampel.',
        'Komunikasi awal bisa spesifik tentang apa yang terbukti dan pertanyaan apa yang masih harus diuji.'],
      ['Jadwal tim berbenturan dengan perawatan sistem selama dua jam. Beberapa pemeriksaan dapat dikerjakan dari salinan sah yang sudah tersedia.',
        'Susun ulang urutan untuk bagian yang bisa dilakukan dan pastikan bagian lain diperiksa sesudah sistem kembali.',
        'Gunakan unduhan pribadi agar seluruh pekerjaan bisa selesai.', 'Paksa tim TI menghentikan perawatan tanpa konsultasi.', 'Beri status selesai pada bagian yang belum sempat diuji.', 'Tunda seluruh pekerjaan tanpa mengubah daftar prioritas.',
        'Menggunakan sumber sah untuk tugas independen menjaga laju kerja dan mencegah simpulan dari data tak terverifikasi.'],
      ['Rekan menafsirkan aturan berbeda. Keputusan masih bisa ditunda singkat dan kedua tafsir menghasilkan perlakuan yang jauh berbeda.',
        'Bandingkan dasar tertulis kedua tafsir dan eskalasikan poin spesifik sebelum memutuskan.',
        'Pilih penafsiran yang paling cepat diterapkan.', 'Pilih tafsir mayoritas tanpa melihat dasar aturan.', 'Pakai kedua tafsir pada subkelompok berbeda agar pekerjaan jalan.', 'Tunda tanpa menetapkan kapan keputusan harus dibuat.',
        'Perselisihan perlu dipersempit ke teks dan dampak keputusan supaya penelaah dapat menyelesaikannya.'],
      ['Tim perlu memperbaiki spreadsheet bersama. Anda punya versi lama dengan rumus benar, tetapi versi tim memuat beberapa data terbaru.',
        'Buat salinan kerja, identifikasi bagian rumus yang rusak, lalu uji perbaikan tanpa menimpa data terbaru.',
        'Ganti seluruh versi tim dengan salinan lama.', 'Perbarui rumus langsung tanpa menyisakan salinan.', 'Salin data terbaru ke spreadsheet pribadi dan abaikan versi tim.', 'Minta anggota tim memasukkan ulang semua data dari awal.',
        'Pemisahan data dan rumus menjaga pembaruan tetap utuh serta memudahkan pemulihan.']
    ],
    [
      ['Instruksi lisan meminta percepatan validasi, tetapi formulir masih menuntut satu persetujuan yang belum terbit. Tenggat tinggal satu jam.',
        'Konfirmasi ke pemilik proses apakah jalur percepatan resmi tersedia, lalu dokumentasikan persetujuan yang dipakai sebelum validasi.',
        'Tandai valid karena instruksi atasan sudah memadai.', 'Tambahkan nama pemberi persetujuan agar sistem menerima.', 'Lewati seluruh bagian yang sudah bisa dikerjakan.', 'Ganti tanggal formulir supaya tenggat bergeser.',
        'Percepatan dapat mengubah jalur proses hanya jika dasar otorisasinya sah dan tercatat.'],
      ['Pola kesalahan Anda meningkat pada akhir sesi panjang. Masih ada tugas berikutnya, dan jeda singkat diperbolehkan.',
        'Ambil jeda yang diperbolehkan, lalu lanjutkan dengan urutan cek yang tetap dan tandai bagian berisiko untuk pemeriksaan ulang.',
        'Naikkan tempo agar sesi segera selesai.', 'Serahkan semua keputusan ke rekan tanpa memberi konteks.', 'Ulang seluruh pekerjaan dari awal tanpa menilai bagian yang terpengaruh.', 'Kurangi jumlah kolom yang diperiksa tanpa izin.',
        'Tindakan tersebut menanggapi penurunan ketelitian sambil memusatkan cek ulang pada bagian yang berisiko.'],
      ['Jawaban sementara sudah diteruskan ke tim lain. Anda baru menyadari satu syarat penting tidak ikut dibaca saat menyiapkannya.',
        'Segera beri tahu penerima mengenai batas penggunaan jawaban itu, periksa ulang syarat, lalu kirim revisi tercatat.',
        'Ganti berkas lama di folder tanpa memberi tahu penerima.', 'Tunggu sampai penerima bertanya mengenai syaratnya.', 'Kirim pembaruan tanpa menandai bagian yang berubah.', 'Batalkan seluruh hasil tanpa menyebut letak masalah.',
        'Pembaca versi lama perlu mengetahui dampak perubahan agar tidak memakai simpulan yang salah.'],
      ['Atasan ingin memakai ringkasan untuk rapat. Tim sudah setuju dengan angka akhir, tetapi sumbernya mengandung informasi yang hanya boleh dilihat tim.',
        'Tawarkan ringkasan yang hanya memuat angka yang diperlukan dan periksa izin sebelum memberi akses ke sumber.',
        'Bagikan sumber lengkap dalam mode baca saja.', 'Kirim salinan lengkap dengan pesan agar tidak diteruskan.', 'Tahan angka yang sudah disetujui sampai rapat berakhir.', 'Gunakan tautan publik sementara untuk menghindari permintaan akses.',
        'Batas akses sumber tetap berlaku meski angka ringkasan dapat dibagikan secara sah.'],
      ['Seorang rekan melewatkan revisi instruksi karena menerima file awal. Ia telah mengerjakan sebagian tugas dengan versi lama.',
        'Tentukan bagian yang terkena perubahan, bagikan versi sah, dan sepakati pengerjaan ulang terbatas.',
        'Minta seluruh tugas diulang dari nol.', 'Terima seluruh hasil demi menjaga tenggat.', 'Teruskan revisi tanpa menyebut bagian yang sudah salah.', 'Perbaiki sendiri seluruh hasil tanpa memberi tahu rekan.',
        'Uji dampak perubahan dan lakukan koreksi terarah agar kualitas serta waktu terjaga.'],
      ['Pihak yang diperiksa keberatan pada satu calon temuan dan menyodorkan bukti baru dengan waktu validasi terbatas.',
        'Catat tanggapannya, periksa bukti yang dapat diverifikasi, dan beri status sementara pada bagian yang belum selesai diperiksa.',
        'Hapus calon temuan agar pembahasan segera selesai.', 'Tolak bukti karena datang setelah draf dibuat.', 'Terima seluruh tanggapan tanpa menguji kaitannya.', 'Kunci simpulan lama sambil menyisipkan bukti baru di lampiran.',
        'Tanggapan dapat mengubah simpulan setelah diperiksa. Status sementara melindungi pembaca dari simpulan prematur.'],
      ['Anda menerima daftar prioritas baru, sementara dua tugas lama sudah hampir selesai dan tidak ada penjelasan apakah harus dihentikan.',
        'Sampaikan posisi tugas lama dan minta klarifikasi urutan serta tenggat sambil meneruskan bagian yang tidak bertentangan.',
        'Hentikan semua tugas lama tanpa mencatat statusnya.', 'Selesaikan seluruh tugas lama sebelum membaca yang baru.', 'Kerjakan semua secara bergantian tanpa memberi kabar.', 'Hapus daftar lama dari pelacak agar tidak terlihat ganda.',
        'Arti perubahan prioritas perlu jelas agar keputusan waktu diambil dengan informasi yang cukup.'],
      ['Seorang peserta rapat meminta teks utuh keluhan pegawai. Tujuan rapat hanya menilai frekuensi masalah prosedur.',
        'Sediakan ringkasan pola tanpa pengenal dan ajukan akses teks utuh melalui jalur khusus bila benar-benar diperlukan.',
        'Kirim teks utuh karena rapat bersifat internal.', 'Hapus nama saja, lalu bagikan semua rincian lain.', 'Kirim salinan ke perangkat pribadi untuk memilih bagian.', 'Batalkan pembahasan meskipun data agregat tersedia.',
        'Berikan rincian sesuai tujuan, dengan pembatasan akses dan perlindungan identitas yang memadai.']
    ],
    [
      ['Dua indikator saling bertentangan. Hanya satu sumber yang menyertakan periode dan definisi lengkap, tetapi rapat sebentar lagi.',
        'Tampilkan kedua hasil dengan definisi yang tersedia, jelaskan ketidakpastian, dan minta klarifikasi sumber yang belum lengkap.',
        'Pilih hasil yang lebih menguntungkan unit.', 'Pilih hasil yang lebih baru tanpa memeriksa definisi.', 'Rata-ratakan hasil agar perbedaan tidak terlihat.', 'Gunakan satu hasil sebagai simpulan final tanpa menyebut perbedaan.',
        'Perbedaan periode atau definisi bisa menyebabkan angka berlainan. Pengambil keputusan perlu mengetahui keterbatasan perbandingan.'],
      ['Pekerjaan tim menumpuk. Rekan menawarkan bantuan, tetapi belum berwenang melihat dokumen terbatas.',
        'Alihkan tugas terbuka yang ia bisa tangani dan minta penanggung jawab mengatur pemeriksaan dokumen terbatas.',
        'Bagikan dokumen terbatas melalui akun Anda.', 'Kirim data lengkap dengan nama file disamarkan.', 'Tolak semua bantuan agar prosedur aman.', 'Beri akses terbatas sementara tanpa persetujuan.',
        'Pembagian tugas dapat mengurangi antrean sambil mempertahankan pembatasan akses.'],
      ['Setelah pengambilan sampel, Anda sadar tiga entri berasal dari luar periode yang diminta. Ketiganya sudah diperiksa.',
        'Keluarkan entri di luar periode, catat perubahan, dan sesuaikan sampel sesuai aturan yang telah ditetapkan.',
        'Pertahankan ketiganya karena sudah dikerjakan.', 'Hapus tiga entri lain agar ukuran sampel tetap.', 'Masukkan hasil pemeriksaan itu ke temuan periode berjalan.', 'Ganti periode setelah pengujian agar seluruh entri termasuk.',
        'Periode mendefinisikan populasi. Sampel harus tetap mengikuti desain setelah koreksi.'],
      ['Seorang koordinator meminta Anda memakai istilah “sudah diverifikasi” untuk angka yang baru dicocokkan dengan ringkasan sekunder.',
        'Sebut prosedur yang benar-benar sudah dilakukan dan tawarkan jadwal untuk konfirmasi ke sumber utama.',
        'Pakai istilah itu dengan asumsi sumber ringkasan andal.', 'Gunakan “diverifikasi” dan jelaskan lewat pesan terpisah.', 'Hapus semua angka dari laporan tanpa menawarkan cara verifikasi.', 'Tambahkan tanda centang agar pembaca melihat bahwa pekerjaan berjalan.',
        'Istilah pada laporan harus sesuai dengan jenis pemeriksaan yang telah dilakukan.'],
      ['Di akhir sesi, jumlah input tampak sesuai target, tetapi beberapa entri terlihat digandakan saat sistem sempat tersendat.',
        'Pisahkan entri yang dicurigai, cocokkan dengan log atau sumber, dan laporkan hasil bersih yang sudah dapat dipastikan.',
        'Hapus semua entri bernominal sama secara massal.', 'Gunakan hitungan total karena sesuai target.', 'Tahan seluruh laporan tanpa menyebut masalahnya.', 'Tandai semua entri pada jam gangguan sebagai tidak sah.',
        'Nominal sama dan waktu gangguan adalah pemicu verifikasi. Penghapusan memerlukan identifikasi entri yang benar-benar ganda.'],
      ['Tim mengubah cara pengecekan setelah menemukan kontrol tambahan. Sebagian dokumen telah diuji sebelum perubahan itu.',
        'Catat alasan perubahan, nilai apakah pengujian lama masih memadai, dan tambahkan prosedur bila ada bagian yang belum tercakup.',
        'Samakan tanggal semua lembar kerja dengan tanggal perubahan.', 'Hapus pengujian lama agar dokumentasi ringkas.', 'Ulang semua tanpa menilai dampak perubahannya.', 'Mulai cara baru tanpa menjelaskan perbedaan periode.',
        'Jejak perubahan dan penilaian dampak menentukan pengujian mana yang perlu dilengkapi.'],
      ['Daftar tindakan berisi permintaan perbaikan segera dari penerima layanan dan permintaan pengembangan jangka panjang dari manajemen.',
        'Tangani hambatan layanan yang sedang terjadi sesuai kewenangan, lalu catat pengembangan untuk dibahas beserta dampaknya.',
        'Dahulukan permintaan manajemen karena berasal dari pimpinan.', 'Buat perubahan sistem permanen saat itu juga.', 'Satukan keduanya dalam satu tenggat tanpa menilai risikonya.', 'Limpahkan kedua permintaan kepada satu petugas tanpa konteks.',
        'Respons jangka pendek dan rencana perbaikan jangka panjang punya risiko dan kebutuhan persetujuan yang berbeda.'],
      ['Draft akhir tidak mencantumkan satu pengecualian yang jarang terjadi tetapi dapat mengubah keputusan pembaca pada dua kasus.',
        'Cantumkan pengecualian beserta dua kasus yang terdampak, lalu minta penelaahan bagian yang berubah sebelum pengiriman.',
        'Sebut pengecualian jika pembaca bertanya.', 'Biarkan draf karena pengecualian jarang terjadi.', 'Ubah semua simpulan menjadi sementara tanpa menjelaskan sebab.', 'Letakkan pengecualian hanya pada file kerja yang tak dibagikan.',
        'Pengecualian yang mengubah keputusan perlu tampil di informasi yang diterima pembaca dan diperiksa sebelum dikirim.']
    ]
  ];

  const keyOrder = [3, 0, 2, 4, 1, 4, 1, 3, 0, 2, 1, 3];

  function buildQuestion(item, group, set, index) {
    const choices = [item.answer, ...item.distractors];
    const ans = (keyOrder[index] + set) % choices.length;
    const options = choices.map((_, i) => choices[(i - ans + choices.length) % choices.length]);
    const [fam, sub] = groups[group];
    const kind = group === 'reasoning' ? 'R' : group === 'checking' ? 'T' : group === 'consistency' ? 'K' : 'S';
    return {
      id: `PSI-BPKP26-${set}${kind}${String(index + 1).padStart(2, '0')}`,
      examType: bucket, category: 'SKB', psiSet: set, fam, sub, level: 'HOTS', practice: 'GOCPNS',
      q: item.prompt, ...(item.img ? { img: item.img } : {}), options, ans, scores: options.map((_, i) => i === ans ? 5 : 0),
      trick: item.trick, explanation: item.explanation
    };
  }

  const reasoningTypes = [pipeline, pipeline, conditional, conditional, balance, balance, union, union, transform, visual, rate, rate];
  const checkingTypes = [compare, ledger, logs, ruleRows, twins, calendar];
  window.registerCPNSQuestions({
    packId: 'psikotes_bpkp_2026', bucket,
    questions: reasoningCases.flatMap((rows, i) => {
      const set = i + 1;
      const section = (cases, group, build) => cases.map((args, n) => buildQuestion(build(args, n), group, set, n));
      return [
        ...section(rows, 'reasoning', (args, n) => reasoningTypes[n](...args)),
        ...section(checkingCases[i], 'checking', (args, n) => checkingTypes[Math.floor(n / 2)](...args)),
        ...section(consistencyCases[i], 'consistency', consistency),
        ...section(responseCases[i], 'response', situation)
      ];
    })
  });
})();
