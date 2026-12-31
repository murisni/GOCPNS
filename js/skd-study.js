/* Hubungan soal SKD dengan materi, latihan tersimpan, dan pembahasan. */
const skdStudy = (() => {
  const syllabus = {
    TWK: [
      ['konsensus', 'Empat konsensus kebangsaan', 'twk-pancasila-lengkap', 'twk-uud-lengkap', 'twk-nkri-lengkap', 'twk-otda-hierarki'],
      ['nasionalisme', 'Nasionalisme', 'twk-sejarah-tanggal', 'twk-sejarah-tokoh'],
      ['bela-negara', 'Bela negara', 'twk-bela-negara-lengkap'],
      ['integritas', 'Integritas', 'twk-integritas-lengkap'],
      ['bahasa', 'Bahasa Indonesia', 'twk-bahasa-lengkap']
    ],
    TIU: [
      ['silogisme', 'Silogisme dan logika', 'tiu-silogisme-kasus-v25', 'tiu-logika-bersyarat-v38'],
      ['induktif', 'Penalaran induktif', 'tiu-penalaran-induktif'],
      ['analitis', 'Penalaran analitis', 'tiu-logika-analitis', 'tiu-analitis-kecukupan-v38', 'pola-tiu-logika-lanjutan'],
      ['berhitung', 'Berhitung', 'pola-tiu-berhitung', 'tiu-pecahan-persen-kasus-v25', 'tiu-numerik-terapan-v38'],
      ['deret', 'Deret angka', 'tiu-deret-kasus-v25', 'tiu-6pola-deret-angka-v80'],
      ['perbandingan', 'Perbandingan kuantitatif', 'tiu-perbandingan-kuantitatif-kasus-v25'],
      ['cerita', 'Soal cerita', 'tiu-soal-cerita-kasus-v25', 'tiu-himpunan-peluang-kasus-v25', 'tiu-6pola-soal-cerita-v80', 'pola-tiu-cerita-lanjutan'],
      ['serial', 'Serial gambar', 'pola-tiu-serial', 'tiu-figural-kasus-v25'],
      ['analogi-gambar', 'Analogi gambar', 'pola-tiu-analogi'],
      ['matriks', 'Penalaran matriks', 'pola-tiu-matriks']
    ],
    TKP: [
      ['pelayanan', 'Pelayanan publik', 'tkp-pelayanan-lengkap'],
      ['jejaring', 'Jejaring kerja', 'tkp-jejaring-lengkap'],
      ['sosial-budaya', 'Sosial budaya', 'tkp-sosbud-lengkap'],
      ['adaptasi-tik', 'Adaptasi teknologi', 'tkp-tik-lengkap'],
      ['profesionalisme', 'Profesionalisme', 'tkp-profesional-lengkap'],
      ['antiradikalisme', 'Anti-radikalisme', 'tkp-radikal-lengkap']
    ]
  };
  const nextStep = {
    konsensus: 'Tandai siapa yang bertindak dan kewenangan apa yang diminta. Cocokkan keduanya dengan aturan atau nilai yang ditanyakan.',
    nasionalisme: 'Temukan kepentingan bersama dalam kasus. Uji apakah tindakan itu menjaga persatuan dan menghargai perbedaan.',
    'bela-negara': 'Identifikasi ancaman dan peran pelaku. Pilih respons yang sah, sebanding dan bisa dilakukan dalam perannya.',
    integritas: 'Cari konflik kepentingan, siapa yang diuntungkan, dan apakah keputusan dapat diperiksa kembali.',
    bahasa: 'Baca perintah sekali lagi. Uji kata pengganti atau urutan kalimat dalam konteks lengkap, lalu cek makna dan ejaan.',
    silogisme: 'Cari contoh yang membuat pilihanmu salah meski semua premis benar. Satu contoh tandingan cukup untuk menggugurkan simpulan pasti.',
    induktif: 'Periksa cakupan sampel. Bedakan kecenderungan yang didukung data dari kepastian untuk semua kejadian.',
    analitis: 'Buat satu tabel posisi. Masukkan syarat paling ketat lebih dulu lalu uji setiap pilihan terhadap semua syarat.',
    berhitung: 'Taksir besar dan tanda hasil sebelum menghitung. Samakan bentuk bilangan lalu cek operasi kebalikannya.',
    deret: 'Tulis selisih atau rasio antarangka. Jika berubah-ubah, pisahkan posisi ganjil dan genap lalu cek dua langkah sebelumnya.',
    perbandingan: 'Samakan satuan P dan Q (atau P, Q, R). Uji nilai positif, pecahan 0 < x < 1, nol, dan negatif jika variabel tidak dibatasi.',
    cerita: 'Tulis apa yang ditanya beserta satuannya. Ubah kalimat ke persamaan lalu masukkan hasil ke kondisi awal.',
    serial: 'Ikuti satu atribut per putaran, misalnya arah, letak lalu jumlah. Uji perubahan pada dua perpindahan berturut-turut.',
    'analogi-gambar': 'Catat perubahan pasangan pertama dan bagian yang tetap. Terapkan perubahan yang persis sama ke gambar ketiga.',
    matriks: 'Cari aturan pada baris lengkap. Uji pada baris kedua dan kolom sebelum mengisi bagian kosong.',
    pelayanan: 'Tentukan hak pengguna yang paling terancam. Cek apakah pilihanmu menyelesaikan hambatan itu sesuai prosedur.',
    jejaring: 'Cari keputusan yang harus diambil bersama. Tentukan siapa yang berwenang, apa hasilnya dan kapan tindak lanjutnya.',
    'sosial-budaya': 'Cari kebutuhan yang benar-benar disebutkan. Uji apakah setiap pihak tetap memperoleh hak dan kesempatan yang setara.',
    'adaptasi-tik': 'Cek tahap proses, izin akses dan risiko terhadap data. Utamakan langkah yang mengendalikan risiko aktif.',
    profesionalisme: 'Periksa tenggat, tanggung jawab dan batas wewenang. Cari tindakan yang menuntaskan tugas dengan jejak yang bisa diperiksa.',
    antiradikalisme: 'Bedakan tindakan konkret dari dugaan terkait identitas. Lindungi keselamatan, verifikasi bukti dan gunakan jalur resmi.'
  };
  // Contoh singkat berdiri sendiri, sehingga tidak membocorkan soal pengukuran.
  const examples = {
    konsensus: ['Warga berbeda agama ingin memakai aula umum pada jam yang sama. Apa langkah awal panitia?', 'Dengarkan kebutuhan kedua pihak dan sepakati jadwal dengan kriteria yang sama. Musyawarah terlihat dari proses, keadilan terlihat dari kesempatan yang diberikan.'],
    nasionalisme: ['Sebuah program mempertemukan siswa dari beberapa pulau. Apa tanda kegiatannya berhasil?', 'Lihat apakah siswa lintas daerah mampu memecahkan masalah bersama. Banyaknya peserta hanya menunjukkan skala kegiatan.'],
    'bela-negara': ['Relawan tidak terlatih tiba di zona evakuasi tertutup. Apa kontribusi yang tepat?', 'Bantu posko mencatat kebutuhan sesuai arahan. Memasuki zona bahaya tanpa pelatihan dapat menambah korban.'],
    integritas: ['Saudara seorang penilai ikut mengajukan proposal. Cukupkah penilai berjanji akan netral?', 'Hubungan itu tetap berpotensi memengaruhi keputusan. Ungkapkan hubungan dan minta pengalihan penilaian agar proses dapat diperiksa.'],
    bahasa: ['Mana yang benar, “disimpan dirak” atau “disimpan di rak”?', 'Pilih “disimpan di rak”. Disimpan dapat diubah menjadi menyimpan sehingga di- merupakan imbuhan. Di rak menjawab pertanyaan di mana.'],
    silogisme: ['Semua editor membaca naskah. Nia membaca naskah. Apakah Nia pasti editor?', 'Belum tentu. Nia bisa penulis yang sedang membaca karyanya sendiri. Premis tidak mengatakan bahwa hanya editor yang membaca naskah.'],
    induktif: ['Delapan dari sepuluh pengguna yang diwawancarai menyukai aplikasi. Apakah semua warga menyukainya?', 'Simpulan terkuat hanya berlaku pada sampel itu. Delapan responden menyukai aplikasi. Belum ada dasar untuk menyimpulkan sikap semua warga.'],
    analitis: ['Tiga kursi berurutan. Ira tepat di kiri Nuri dan Tia bukan di kursi terakhir. Siapa di tengah?', 'Pasangan Ira–Nuri hanya bisa di kursi 1–2 atau 2–3. Pilihan pertama memaksa Tia di kursi terakhir. Jadi urutannya Tia, Ira, Nuri.'],
    berhitung: ['Harga naik 20% lalu turun 20%. Apakah kembali ke nilai semula?', 'Coba harga awal 100. Naik menjadi 120, lalu turun sebesar 20% × 120 = 24. Hasilnya 96 karena dasar persentase kedua berubah.'],
    deret: ['Tentukan suku berikutnya pada 2, 9, 4, 12, 8, 15, …', 'Posisi ganjil membentuk 2, 4, 8 yang selalu dikali dua. Posisi genap membentuk 9, 12, 15 yang selalu ditambah tiga. Posisi ketujuh ganjil sehingga hasilnya 16.'],
    perbandingan: ['Jika x positif, bandingkan P = x² dan Q = x.', 'Coba x = 2 sehingga P lebih besar. Coba juga x = 0,5 sehingga P lebih kecil. Dua hasil berbeda cukup untuk menyimpulkan hubungan belum pasti.'],
    cerita: ['Tiga petugas memeriksa 90 berkas dalam dua jam. Berapa berkas yang dapat diperiksa empat petugas dalam tiga jam dengan laju sama?', 'Laju tiap orang per jam adalah 90 ÷ (3 × 2) = 15. Ada 4 × 3 = 12 jam kerja orang. Totalnya 12 × 15 = 180 berkas.'],
    serial: ['Arah panah berurutan ↑ → ↓ ← … Ke mana panah berikutnya?', 'Setiap langkah memutar panah 90° searah jarum jam. Dari kiri, satu putaran berikut mengarah ke atas.'],
    'analogi-gambar': ['Aturannya membalik warna isi. Jika ○ menjadi ●, bagaimana dengan □?', 'Kotak tetap kotak. Hanya isinya yang berubah dari kosong menjadi penuh, sehingga jawabannya ■.'],
    matriks: ['Setiap baris mengikuti aturan yang sama. Baris atas berisi ○, △, ○△. Baris bawah berisi □, ●, … Apa isi sel terakhir?', 'Dua bentuk pertama digabung berurutan. Terapkan aturan yang sama pada baris bawah sehingga hasilnya □●. Warna isi tetap.'],
    pelayanan: ['Loket sedang terganggu. SOP mengizinkan antrean manual. Apakah memberi tahu waktu tunggu saja sudah cukup?', 'Perkiraan waktu membantu warga, tetapi operasi bisa tetap berjalan. Aktifkan antrean manual, jaga urutan dan beri informasi lanjutan.'],
    jejaring: ['Dua unit melaporkan angka layanan yang berbeda. Data mana yang sebaiknya langsung dipilih?', 'Periksa definisi dan periode lebih dulu. Satu unit mungkin menghitung pendaftar, unit lain menghitung berkas tuntas. Samakan ukuran sebelum mencocokkan data.'],
    'sosial-budaya': ['Seorang peserta kurang lancar memahami bahasa rapat. Bagaimana menjaga kesempatan bicara?', 'Tanyakan bantuan yang ia inginkan. Gunakan istilah sederhana atau dukungan penerjemahan dengan persetujuannya. Diam belum berarti setuju.'],
    'adaptasi-tik': ['Rekan meminta akunmu karena aksesnya belum aktif. Bagaimana membantu tanpa berbagi kata sandi?', 'Bantu ia mengajukan akses resmi sesuai peran. Selama menunggu, jelaskan alur kerja dengan data contoh agar tugas bisa dipelajari.'],
    profesionalisme: ['Dua tugas mendesak ternyata tidak mungkin selesai bersamaan. Apa yang disampaikan ke atasan?', 'Berikan perkiraan waktu, dampak dan usulan urutan penyelesaian. Ini memberi atasan dasar untuk menyepakati prioritas sebelum tenggat lewat.'],
    antiradikalisme: ['Seseorang dicurigai hanya karena cara berpakaian. Apa yang perlu diperiksa?', 'Nilai tindakan konkret. Penampilan tidak membuktikan ancaman. Cegah pengucilan dan laporkan bukti perilaku berbahaya melalui kanal resmi bila ada.']
  };
  const topic = (cat, key) => syllabus[cat]?.find(([id]) => id === key);
  const skillOf = q => kisi2026.skill(q, 'SKD_' + q.category);
  const lesson = q => topic(q.category, skillOf(q))?.[2];
  function pool(cat) {
    const reserved = new Set(reservedFinalKeys());
    return advancedSkdPool('SKD_' + cat).filter(q => !reserved.has(questions.key(q)));
  }
  function drill(key) {
    const match = /^FOKUS-(TWK|TIU|TKP)-([a-z-]+)$/.exec(key);
    if (!match) return null;
    const [, cat, skill] = match, row = topic(cat, skill);
    if (!row) return null;
    const qs = selectQuestions(shuffle(pool(cat).filter(q => skillOf(q) === skill)), 5);
    if (!qs.length) return null;
    return { key, group: 'SKD_' + cat, kind: 'LATIHAN', mode: 'LATIHAN', preserveMix: true,
      returnHash: '#/materi/skd', minutes: 0, title: cat + ' · ' + row[1],
      compose: qs.length + ' soal dengan pembahasan', questions: qs };
  }
  function guidance(q, skill) {
    const example = examples[skill];
    return `<div class="mt-1.5"><b>Untuk soal sejenis</b> · ${escText(nextStep[skill])}</div>
      ${example ? `<details class="ui-hint"><summary>${icon('bulb', 'h-4 w-4')} Contoh lain</summary>
        <div class="ui-hint-panel"><b>${questionText(q, example[0])}</b><p>${questionText(q, example[1])}</p></div>
      </details>` : ''}`;
  }
  function optionReason(q, index) {
    // Alasan tersimpan dalam urutan asli walaupun opsi diacak.
    const original = q._letterMap ? q._letterMap.indexOf(index) : index;
    const reason = q.reasons?.[original];
    return reason ? formatOptionReferences(q, reason) : '';
  }
  function twkReasons(q, excluded = []) {
    if (q.category !== 'TWK' || q.reasons?.length !== q.options?.length || !q.reasons?.every(Boolean)) return '';
    const rows = q.options.flatMap((option, index) => excluded.includes(index) ? [] : [
      `<div class="mt-1.5"><b>${LETTERS[index]}. ${escO(option, q)}</b>
        <p><b>${index === q.ans ? 'Tepat' : 'Pengecoh'}</b> · ${questionText(q, optionReason(q, index))}</p></div>`
    ]);
    if (!rows.length) return '';
    return `<details class="ui-hint"><summary>${excluded.length ? 'Bahas opsi lainnya' : 'Bahas semua opsi'}</summary>
      <div class="ui-hint-panel">${rows.join('')}</div></details>`;
  }
  // Materi dan tryout memakai urutan opsi yang terlihat oleh peserta.
  function feedback(q, chosen, skipped = false) {
    const skill = skillOf(q);
    const graded = q.category === 'TKP';
    const text = formatOptionReferences(q, q.explanation);
    const lines = graded ? text.split('\n') : [];
    const rubric = lines.map(line => line.match(/^Skor ([1-5]) — (.+)$/));
    const scoreReasons = new Map();
    if (graded) {
      // Sebagian buku lama menulis alasan langsung sesudah skor atau huruf opsi.
      // Baca dari naskah asli supaya huruf dalam rubrik tetap menunjuk ke opsi aslinya.
      const matchesScore = (letter, score) => {
        const original = LETTERS.indexOf(letter.toUpperCase());
        return q.scores[q._letterMap?.[original] ?? original] === score;
      };
      const saveReason = (score, reason) => {
        const value = reason.trim().replace(/[,;.]$/, '');
        if (value.length >= 12 && !scoreReasons.has(score)) scoreReasons.set(score, formatOptionReferences(q, value));
      };
      const rank = /(?:^|[\n.;]\s*)(?:Skor ([1-5])\s*(?:[:—–-]\s*)?|([A-E])\s*\(([1-5])\)\s*:?\s*)(.*?)(?=[\n.;]\s*(?:skor [1-5]\b|[A-E]\s*\([1-5]\))|$)/gis;
      for (const match of (q.explanation || '').matchAll(rank)) {
        const [, numbered, fromOption, fromScore, body] = match;
        const score = Number(numbered || fromScore);
        const bracket = body.match(/^([A-E])\s*\((.+)\)\.?\s*$/s);
        const letter = fromOption || bracket?.[1];
        if (!letter || matchesScore(letter, score)) saveReason(score, bracket?.[2] || body);
      }
      const signedRank = /(?:^|\s)\+([1-5])\s*:\s*(.+?)(?=\s\+[1-5]\s*:|$)/gs;
      for (const [, score, reason] of (q.explanation || '').matchAll(signedRank)) saveReason(Number(score), reason);
      const afterOrder = (q.explanation || '').match(/^(?:Urutan skor tertinggi ke terendah:\s*)?(?:[A-E]\s*\([1-5]\)\s*,\s*){4}[A-E]\s*\([1-5]\)\.\s*(.+)$/s);
      if (afterOrder) saveReason(5, afterOrder[1]);
      const byOption = /\bBandingkan dengan ([A-E])\s*:\s*([^\n.]+(?:\.[^\n.]+)?)/gi;
      for (const [, letter, reason] of (q.explanation || '').matchAll(byOption)) {
        if (matchesScore(letter, 4)) saveReason(4, reason);
      }
      const contrasted = (q.explanation || '').match(/\b(?:berbeda dari|sedangkan|sementara)\s+(?:opsi|skor)\s+4\s+(?:yang\s+)?([^.)\n]+?)(?=\s+atau opsi [1-5]\b|[.)\n]|$)/i);
      if (contrasted) saveReason(4, contrasted[1]);
    }
    const complete = rubric.length === 5 && rubric.every(Boolean) &&
      new Set(rubric.map(m => m[1])).size === 5 && new Set(q.scores).size === 5;
    const show = nextStep[skill] && (skipped || chosen !== q.ans);
    const picked = Number.isInteger(chosen) && !skipped;
    const compared = show ? (picked ? [chosen, q.ans] : [q.ans]) : [];

    const pairReasons = graded && window.CPNSTkpScoreReasons?.[q.id];
    function reasonFor(index) {
      const score = q.scores[index];
      return pairReasons?.[score - 4] || optionReason(q, index) || scoreReasons.get(score);
    }
    function choice(index) {
      const score = q.scores[index];
      const title = index !== q.ans ? 'Pilihanmu' : graded ? 'Opsi terbaik' : 'Jawaban benar';
      const why = reasonFor(index);
      return `<div class="mt-1.5"><b>${title} · ${LETTERS[index]}${graded ? ' (+' + score + ')' : ''}</b> ${escO(q.options[index], q)}
        ${why ? `<p>${questionText(q, why)}</p>` : ''}</div>`;
    }

    const scorePair = graded && [4,5].every(score => q.scores.filter(s => s === score).length === 1) ? [4,5] : [];
    const pairIndices = scorePair.map(score => q.scores.indexOf(score));
    const comparisonPrompts = {
      pelayanan: 'Mana yang menyelesaikan kebutuhan pemohon tepat waktu dan memberi kepastian sesuai wewenang?',
      jejaring: 'Mana yang menyepakati penanggung jawab, hasil yang dibutuhkan, dan waktu tindak lanjut dengan mitra?',
      'sosial-budaya': 'Mana yang menghapus hambatan partisipasi sambil menjaga tujuan dan standar yang setara?',
      'adaptasi-tik': 'Mana yang menguji hasil, melindungi data sesuai tugas, dan menjaga kelangsungan layanan?',
      profesionalisme: 'Mana yang menjaga prioritas, mutu hasil, dan tanggung jawab jika ada yang perlu dikoreksi?',
      antiradikalisme: 'Mana yang mengurangi dampak nyata, melindungi pihak terdampak, dan menggunakan saluran berwenang?'
    };
    const contrast = scorePair.length ? `<section class="tkp-contrast" aria-label="Perbedaan skor 4 dan 5">
      <h4>Perbedaan skor 4 dan 5</h4>
      ${pairIndices.map(index => {
        const score = q.scores[index], why = reasonFor(index);
        return `<div class="tkp-contrast-row" data-score="${score}">
          <strong>${index === q.ans ? 'Opsi terbaik' : index === chosen && !skipped ? 'Pilihanmu' : 'Alternatif'} · ${LETTERS[index]} (+${score})</strong>
          <p>${escO(q.options[index], q)}</p>
          ${why ? `<p class="tkp-contrast-reason">${questionText(q, why)}</p>` : ''}
        </div>`;
      }).join('')}
      ${q.scoreContrast ? `<p><b>Pembeda dalam kasus ini</b> · ${questionText(q, formatOptionReferences(q, q.scoreContrast))}</p>` :
        pairIndices.some(index => !reasonFor(index)) ? `<p><b>Panduan membandingkan</b> · ${escText(comparisonPrompts[skill] || 'Periksa tindakan langsung, wewenang, dan tindak lanjut di kedua opsi.')} Alasan per opsi belum tersedia lengkap.</p>` : ''}
    </section>` : '';
    let explanation;
    if (complete) {
      // Dua opsi yang sudah dibahas di atas tidak perlu muncul dua kali.
      const rest = rubric.flatMap(([, score, reason]) => {
        const index = q.scores.indexOf(Number(score));
        if (compared.includes(index) || pairIndices.includes(index)) return [];
        return [`<p>Skor ${score} — <b>Opsi ${LETTERS[index]}.</b> ${questionText(q, reason)}</p>`];
      });
      explanation = rest.length && (compared.length || contrast)
        ? `<details class="ui-hint"><summary>Lihat ${rest.length} opsi lainnya</summary><div class="ui-hint-panel space-y-1.5">${rest.join('')}</div></details>`
        : rest.join('');
    } else if ((q.tiuExtraGroup || q.blindSkd && q.category === 'TIU') && q.solutionSteps?.length) {
      explanation = q.solutionSteps.map(step => {
        const [label, ...body] = formatOptionReferences(q, step).split(' — ');
        return body.length ? `<p><b>${escText(label)}</b> · ${questionText(q, body.join(' — '))}</p>` : `<p>${questionText(q, label)}</p>`;
      }).join('');
    } else {
      const full = lines.length > 1 ? lines.map(line => `<p>${questionText(q, line)}</p>`).join('') : questionText(q, text);
      explanation = contrast && (pairReasons || scoreReasons.has(4) && scoreReasons.has(5))
        ? `<details class="ui-hint"><summary>Baca pembahasan lengkap</summary><div class="ui-hint-panel space-y-1.5">${full}</div></details>`
        : full;
    }
    return { comparison: compared.filter(index => !pairIndices.includes(index)).map(choice).join('') + contrast,
      guide: show ? guidance(q, skill) : '', explanation: explanation + twkReasons(q, compared) };
  }
  return { lesson, drill, feedback, syllabus, twkReasons, nextStep };
})();
