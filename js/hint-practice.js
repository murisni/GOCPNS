/* Bantuan tampilan untuk latihan. Pemilihan soal uji ulang tetap memakai
   studyHintFor agar perubahan contoh tidak memengaruhi paket atau riwayat. */
(() => {
  function selectExample(q, group) {
    const base = window.studyHintFor(q, group);
    const pair = window.CPNSHintScenarios.get(q.id);
    if (pair) return { ...pair, rule: pair.rule || q.studyHint?.rule || q.trick || base.rule };
    const coverage = !q.studyHint?.example && (q.coverage2026 || q.coveragePractice || !base.example || base.matchedPattern) &&
      window.CPNSCoverageHintFor(q);
    if (coverage) return coverage;
    if (base.figure || base.sequenceTable || q.studyHint?.example || window.CPNSHintCases.forQuestion(q)) return base;
    if (q.id === 'SKB-AUD-PSI7209' || q.id === 'SKB-AUD-PSI7210') {
      const xor = q.id === 'SKB-AUD-PSI7210';
      const visual = window.TiuFigural.lessons[xor ? 'matrix' : 'quadrant'];
      return { rule: q.trick, example: visual.hint, figure: visual.example };
    }
    if (q.category === 'TIU') {
      const reasoning = window.CPNSReasoningHint(q, base);
      return reasoning === base ? window.CPNSContextHint(q, base) : reasoning;
    }
    if (q.category === 'TWK' || q.category === 'TKP' || /inggris|english|Respons kerja|Situasi Kerja/i.test([q.category, q.sub].join(' '))) {
      return window.CPNSContextHint(q, base);
    }
    return window.CPNSProfessionHint(q, base);
  }

  function firstCalculation(text) {
    const rates = [...text.matchAll(/(\d+) (berkas|paket|dokumen|unit|halaman) dalam (\d+) (jam|menit)/gi)];
    if (rates.length && rates.length <= 3 && rates.every(m => m[4] === rates[0][4] && m[2] === rates[0][2])) {
      return 'Tulis laju dalam ' + rates[0][2] + ' per ' + rates[0][4] + '. Mulai dengan ' + rates.map(m => m[1] + ' ÷ ' + m[3]).join(', ') + '.';
    }
    const average = text.split(/[.?!]/)[0].match(/rata-rata[^\d]{0,65}(\d+) (?:orang|peserta|siswa|kali)\b[^\d]{0,35}(?:adalah|sebesar|=) (\d+(?:,\d+)?)/i);
    if (average) return 'Ubah rata-rata menjadi jumlah nilai dahulu. Mulai dari ' + average[1] + ' × ' + average[2] + '.';
    const fractions = text.match(/[PX]\s*=\s*⟦(\d+)\|(\d+)⟧\s*(?:×\s*(\d+))?\s+[QY]\s*=\s*⟦(\d+)\|(\d+)⟧\s*(?:×\s*(\d+))?/i);
    if (fractions && fractions[3] === fractions[6] && fractions[3] !== '0') {
      return (fractions[3] ? 'Sisihkan faktor positif yang sama. ' : '') +
        'Bandingkan hasil kali silang ' + fractions[1] + ' × ' + fractions[5] + ' dan ' + fractions[4] + ' × ' + fractions[2] + '.';
    }
    return '';
  }

  function applyMethod(q, h) {
    const text = String(q.q || '').replace(/\s+/g, ' ').trim();
    const last = text.slice(-170);
    if (h.sequenceTable) return 'Di tabel soal, uji operasi pada dua bagian lengkap. Ikuti arah yang sama sampai sel kosong.';
    if (h.figure) {
      if (/matriks|baris|kolom/i.test(text)) return 'Tutup pilihan dulu. Cocokkan dugaanmu dengan satu baris lengkap lain sebelum mengisi kotak kosong.';
      if (/analogi|pasangan/i.test(text)) return 'Sebutkan perubahan dari gambar pertama ke kedua. Terapkan pada gambar ketiga satu ciri demi satu ciri.';
      return 'Prediksi satu ciri gambar dahulu. Sisihkan gambar yang gagal pada ciri itu, lalu uji ciri berikutnya.';
    }
    if (/\bkecuali\s*[.…:?]*$|yang (?:bukan merupakan|tidak termasuk|tidak tepat|tidak sesuai|keliru|salah)\b/i.test(last)) {
      return 'Perhatikan arah pertanyaannya. Tandai pilihan yang memenuhi aturan, lalu periksa yang tersisa sebagai pengecualian.';
    }
    if (q.category === 'TIU') {
      if (h.matchedPattern === 'tiu-deret-jumlah-ke-suku') return 'Tulis dua jumlah kumulatif yang tepat sebelum dan sesudah suku yang diminta. Kurangkan keduanya.';
      if (h.matchedPattern === 'tiu-banding-selisih-kuadrat') return 'Tandai titik tengah kedua faktor dan jaraknya. Setelah faktorisasi, coret bagian yang sama di P dan Q.';
      const topic = [q.sub, q.fam, h.kind].join(' ');
      if (/\(1\).*\(2\)/.test(text) && /kecukupan|cukup|EB-KD-/i.test([topic, text, q.id].join(' '))) {
        return 'Tutup (2) ketika menguji (1), lalu lakukan sebaliknya. Gabungkan hanya jika keduanya belum cukup sendiri.';
      }
      if (/^SKD-TIU-K26-OPT/.test(q.id)) {
        const target = text.match(/\d+ (?:rim|kotak|halaman|porsi|lisensi|orang|GB|ton|jam)\b/i);
        if (target) return 'Tulis target ' + target[0] + ' di atas tabel. Tandai batas minimum dan maksimum tiap jenis sebelum membandingkan biaya.';
      }
      if (q.id === 'SKD-TIU-NEW-S02') return 'Mulai dengan 18 × 74 + 12 × 81. Catat perubahan total nilai dan jumlah peserta di dua kolom terpisah.';
      const first = firstCalculation(text);
      if (first) return first;
      if (/padanan kata|sinonim|antonim|lawan kata/i.test(text)) return 'Gunakan kata itu dalam satu kalimat. Ganti dengan tiap kandidat dan cek arah makna yang diminta.';
      if (/analogi|hubungan objek/i.test(topic)) return 'Buat kalimat pendek dari pasangan pertama. Isi kedua posisi dengan pasangan calon tanpa membalik urutannya.';
      if (/hanya jika/i.test(text)) return 'Tulis syarat sesudah “hanya jika” di ujung panah. Periksa apakah pilihan mengikuti arah panah itu.';
      if (/memperlemah|melemahkan|dilemahkan/i.test(last)) return 'Uji pilihan dengan pertanyaan “Kalau fakta ini benar, apakah alasan untuk percaya klaim tadi berkurang?”';
      if (/memperkuat|menguatkan klaim/i.test(last)) return 'Cari bukti tambahan yang menutup celah pada penjelasan, bukan pengulangan kesimpulan.';
      if (/(?:tidak (?:boleh |pernah )?|dilarang\s+)(?:duduk\s+)?(?:berdampingan|bersebelahan)/i.test(text)) return 'Tandai pasangan yang harus terpisah. Saat menempatkan salah satunya, coret posisi tetangga untuk pasangannya.';
      if (/tepat (?:sebelum|sesudah|setelah)|berdampingan/i.test(text)) return 'Gambar pasangan yang wajib berdekatan sebagai satu blok. Geser blok utuh ketika menguji kemungkinan lain.';
      if (/suku|deret|barisan/i.test(q.sub)) return 'Uji aturan pada angka yang sudah diketahui di sekitar bagian kosong. Periksa urutan isian sebelum memilih.';
      if (/silogisme|kuantor/i.test(q.sub)) return 'Coba buat satu keadaan yang mematuhi semua premis tetapi menggugurkan opsi. Jika bisa, opsi itu belum pasti.';
      if (/perbandingan|kuantitas/i.test(q.sub)) return 'Tuliskan tanda perbandingan sesuai urutan besaran yang diminta. Cek kemungkinan nilainya sama.';
      if (/induktif|bacaan/i.test(q.sub)) return 'Periksa batas klaimnya. Sampel, waktu pengamatan dan hal yang diukur harus sesuai dengan teks.';
      if (/analitis|posisi|jadwal/i.test(q.sub)) return 'Uji susunan sementara terhadap tiap syarat. Satu pelanggaran cukup untuk mencoret sebuah susunan.';
      if (/tim bersyarat/i.test(topic)) return 'Masukkan anggota wajib dulu. Tambahkan anggota yang menjadi syaratnya, lalu cocokkan dengan kuota dan pasangan terlarang.';
      if (/negasi|ingkaran/i.test(topic + ' ' + last)) return 'Cari satu keadaan yang membuat pernyataan awal salah. Uji apakah ingkaranmu benar dalam keadaan itu.';
      if (/verbal|logika|penalaran/i.test(topic) || !/\d/.test(text)) return 'Coba buktikan setiap bagian pilihan dari informasi soal. Coret klaim yang membutuhkan asumsi tambahan.';
      if (/kerja-bertahap|target-setelah-jeda|proyek/i.test(topic)) return 'Buat garis waktu. Kurangi target dengan hasil tahap pertama, lalu hitung laju yang dibutuhkan untuk sisanya.';
      if (/rata-tertimbang|rata-rata/i.test(topic)) return 'Untuk tiap kelompok, kalikan banyak anggota dengan rata-ratanya. Jumlahkan hasilnya sebelum membagi dengan jumlah anggota.';
      if (/persen-bertahap|markup-rabat/i.test(topic)) return 'Mulai dengan harga 100. Gunakan hasil setiap tahap sebagai dasar persentase berikutnya.';
      if (/papasan|menyusul/i.test(topic)) return 'Samakan waktu mulai. Hitung dulu jarak yang sudah ditempuh orang yang berangkat lebih awal.';
      if (/pecahan|⟦/.test(topic + text)) return 'Ubah bilangan campuran ke pecahan biasa. Periksa tanda operasi sebelum menyamakan penyebut atau mencoret faktor.';
      if (/√/.test(text)) return 'Tandai batas tiap tanda akar. Kerjakan bagian terdalam lebih dulu dan periksa faktor kuadrat sempurna.';
      if (/strategi nilai|target poin/i.test(topic)) return 'Pisahkan target nilai, jumlah soal benar yang dibutuhkan dan waktu yang masih tersedia.';
      return 'Coba langkah pertama dengan data soal. Sebelum menghitung sampai akhir, cek besaran dan satuan yang diminta.';
    }
    if (q.category === 'TKP' || /respons kerja|situasi kerja/i.test(q.sub)) {
      const deadline = text.match(/\b(?:dalam \d+ (?:menit|jam|hari)|(?:sebelum|paling lambat) pukul \d{1,2}[.:]\d{2})\b/i);
      if (deadline) return 'Tandai batas waktu “' + deadline[0] + '”. Cek tindakan yang bisa diselesaikan tepat waktu tanpa melewati prosedur.';
      if (/pertama|segera|terlebih dahulu/i.test(last)) return 'Bandingkan langkah awal tiap opsi. Tindakan lanjutan yang bagus bisa datang terlalu lambat untuk masalah saat ini.';
      if (/atasan|pimpinan|kepala unit/i.test(text)) return 'Pisahkan hal yang bisa dikerjakan sekarang dari keputusan yang perlu persetujuan. Cek siapa yang menindaklanjuti.';
      if (/rekan|tim|anggota/i.test(text)) return 'Bayangkan respons itu sudah dilakukan. Apa yang bisa dilanjutkan rekan, dan apa yang masih menjadi tanggung jawabmu?';
      return 'Bandingkan dua respons yang terlihat baik. Setelah tindakan itu, bagian mana dari masalah yang masih belum selesai?';
    }
    if (/^SKB-AUD-TI-/.test(q.id)) return 'Tandai objek yang diperiksa dan batas tugas auditor. Apakah bukti yang tersedia cukup untuk mendukung seluruh klaim dalam pilihan?';
    if (/pengujian.*(?:batas|rentang)/i.test(text)) return 'Tuliskan angka tepat di bawah, tepat pada dan tepat di atas masing-masing batas. Cocokkan dengan daftar nilai uji.';
    if (/sila (?:ke|pancasila)|pengamalan pancasila/i.test(text)) return 'Garisbawahi tindakan utama pelaku. Cocokkan dengan sila yang paling langsung menjelaskan tindakan itu.';
    if (/tokoh|peristiwa|kongres|sidang/i.test(text)) return 'Susun urutan waktu singkat. Periksa siapa yang hadir dan apa hasil pertemuan pada tahap yang ditanya.';
    if (/gagasan utama|ide pokok|simpulan paragraf/i.test(last)) return 'Uji pilihan terhadap kalimat awal dan akhir. Singkirkan rincian yang hanya muncul sebagai contoh.';
    if (/inggris|english/i.test([q.sub, q.category].join(' '))) return 'Baca ulang satu kalimat utuh dengan pilihanmu. Pastikan fungsi kata dan hubungan dengan kalimat di sekitarnya tetap sesuai.';
    if (/\bpasal\b|\buu\b|peraturan|perpres/i.test(text)) return 'Cocokkan objek yang diatur dan kata kerja dalam ketentuan. Periksa nomor dan tahun setelah temanya cocok.';
    if (/makna|sinonim|padanan|antonim|arti kata/i.test(last)) return 'Baca kembali kalimat dengan kata pengganti. Perhatikan apakah yang diminta makna searah atau berlawanan.';
    if (/paling tepat|paling sesuai|sebaiknya|tindakan/i.test(last)) return 'Bandingkan dua pilihan terdekat. Mana yang langsung menjawab masalah tanpa menambah asumsi baru?';
    return 'Sebelum memilih, jelaskan dengan kata sendiri ciri yang membedakan dua pilihan terdekat.';
  }

  window.practiceHintFor = (q, group) => {
    const hint = selectExample(q, group);
    return { ...hint, start: hint.start || applyMethod(q, hint) };
  };
})();
