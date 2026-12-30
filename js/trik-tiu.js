/* Latihan TRIK TIU dan ringkasan cara cepat. Pecahan memakai pasangan bilangan bulat. */
(function () {
  const sets = [];
  const questionsPerSet = 16;
  const word = 'Kecepatan, kerja, perbandingan & rata-rata';
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const integer = n => Number(n).toLocaleString('id-ID');
  const frac = (a, b) => `⟦${a}|${b}⟧`;
  const supMap = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '−': '⁻', '(': '⁽', ')': '⁾', x: 'ˣ', n: 'ⁿ' };
  const sup = value => String(value).replace(/./g, ch => supMap[ch] || ch);
  const rational = (a, b) => {
    const d = gcd(a, b) * Math.sign(b);
    return [a / d, b / d];
  };
  const display = value => Array.isArray(value) ? (value[1] === 1 ? integer(value[0]) : frac(...value))
    : typeof value === 'number' ? integer(value) : value;
  const result = (q, answer, distractors, fast, formula, logic) => ({ q, answer, distractors, ways: [fast, formula, logic] });
  const perturb = (n, scale = 1) => [n - scale, n + scale, n - 2 * scale, n + 2 * scale];

  function uniqueFour(correctValue, candidates, fallbackFn) {
    const target = display(correctValue);
    const out = [], seen = new Set([target]);
    for (const c of candidates) {
      const d = display(c);
      if (!seen.has(d)) { seen.add(d); out.push(c); }
      if (out.length === 4) return out;
    }
    let step = 1;
    while (out.length < 4 && step < 100) {
      const c = fallbackFn(step++);
      const d = display(c);
      if (!seen.has(d)) { seen.add(d); out.push(c); }
    }
    return out;
  }

  function uniqueRationals(ans, cands) {
    const [n, d] = ans;
    return uniqueFour(ans, cands, k => rational(n + (k % 2 ? k : -k), d + Math.floor(k / 3)));
  }

  function uniqueInts(ans, cands, delta = 1) {
    return uniqueFour(ans, cands, k => ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * delta);
  }

  function set(group, id, title, guideData, create) {
    const sub = ['pecahan-majemuk', 'dekat-satu', 'rumah-akar', 'perbandingan-p-q-cepat'].includes(id)
      ? 'Numerik - Perbandingan Kuantitatif' : ['deret-pasangan', 'deret-suku-n'].includes(id) || group === 'Deret angka'
        ? 'Numerik - Deret Angka' : group === word || ['persen-terbalik', 'bunga-untung-bruto'].includes(id)
          ? 'Numerik - Soal Cerita' : 'Numerik - Berhitung';
    const questions = Array.from({ length: questionsPerSet + (guideData.extraQuestions || 0) }, (_, i) => {
      const data = create(i);
      const answer = display(data.answer);
      const variants = [answer, ...data.distractors.map(display)];
      if (new Set(variants).size !== 5) throw new Error(`Opsi latihan ${id} #${i + 1} harus unik: ${JSON.stringify(variants)}`);
      const rotation = (sets.length + i * 3 + Math.floor(i / 5)) % variants.length;
      const options = variants.slice(rotation).concat(variants.slice(0, rotation));
      const ans = options.indexOf(answer);
      return {
        id: `TRIK-TIU-${id}-${i + 1}`, category: 'TIU', sub: sub + ' · ' + title, fam: `trik-tiu-${id}`, q: data.q,
        options, ans, scores: options.map((_, index) => index === ans ? 5 : 0),
        patternId: guideData.patternId, trikWays: data.ways, explanation: data.ways[1].join(' ')
      };
    });
    addSet(group, id, title, guideData, questions, questions[0]);
  }

  function addSet(group, id, title, { summary, rumus, trikInti, jebakan }, questions, sample) {
    const guide = {
      rumus, trikInti, jebakan,
      contoh: {
        q: sample.q,
        svg: sample.svg,
        answer: sample.options[sample.ans],
        ways: sample.trikWays
      }
    };
    sets.push({ id, group, title, trickSummary: summary || rumus, guide, questions });
  }

  /* ========================================================================
     1. PECAHAN (9 set × 16 = 144 soal)
     ======================================================================== */
  const fractions = 'Pecahan';
  set(fractions, 'coret-tiga', 'Coret silang tiga pecahan', {
    summary: 'Coret faktor kembar atas–bawah sebelum mengalikan',
    rumus: `${frac('a', 'b')} × ${frac('c', 'd')} × ${frac('e', 'f')} = coret faktor sekutu pembilang & penyebut`,
    trikInti: 'Jangan pernah mengalikan pembilang dan penyebut raksasa terlebih dulu. Tandai semua faktor kembar di atas dan di bawah lalu coret berpasangan.',
    jebakan: 'Mengalikan semua angka besar di awal membuat hitungan rawan salah hitung dan menghabiskan waktu.'
  }, i => {
    const p = 11 + i, d = 17 + i, a = 2 + i % 5, b = 7 + i % 4;
    const answer = rational(p, d);
    return result(`Hitung nilai ${frac(a * p, 3 * b)} × ${frac(3 * d, b * p)} × ${frac(b * b * p, a * d * d)}.`, answer,
      perturb(p).map(n => rational(n, d)),
      [`Sebelum mengalikan, tandai faktor 3, ${a}, dan kedua faktor ${b} yang muncul di atas dan di bawah.`, `Sisanya ${p}² × ${d} dibagi ${p} × ${d}², jadi ${display(answer)}.`],
      [`Gunakan ${frac('a', 'b')} × ${frac('c', 'd')} × ${frac('e', 'f')} = ${frac('a × c × e', 'b × d × f')}.`, `Hasil kali pembilang ${a * p * 3 * d * b * b * p}; hasil kali penyebut ${3 * b * b * p * a * d * d}. Bagi keduanya dengan FPB untuk memperoleh ${display(answer)}.`],
      [`Faktor ketiga mengembalikan faktor ${b} yang sebelumnya muncul dua kali sebagai pembagi. Besaran lain yang tersisa adalah satu faktor ${p} lebih banyak di atas dan satu faktor ${d} lebih banyak di bawah.`, `Artinya setiap ${d} bagian menjadi ${p} bagian; hasilnya ${display(answer)}.`]);
  });

  set(fractions, 'bagi-empat', 'Rantai kali–bagi empat pecahan', {
    summary: 'Balik hanya pecahan pembagi, lalu coret beruntun dari kiri ke kanan',
    rumus: `${frac('a', 'b')} ÷ ${frac('c', 'b')} = ${frac('a', 'c')} · hanya pecahan di kanan tanda ÷ yang dibalik`,
    trikInti: 'Dua pecahan berpenyebut sama yang saling membagi langsung menghasilkan perbandingan pembilangnya.',
    jebakan: 'Membalik pecahan pengali (×) atau mengerjakan perkalian sebelah kanan sebelum pembagian sebelah kiri.'
  }, i => {
    const a = 9 + i, b = 5 + i % 4, c = 3 + i % 5, d = 19 + i, answer = rational(a, d);
    return result(`Hitung dari kiri ke kanan. ${frac(a, b)} ÷ ${frac(c, b)} × ${frac(2 * c, d)} ÷ ${frac(6, 3)}.`, answer,
      [rational(2 * a, d), rational(a, 2 * d), rational(a + c, d), rational(a + 1, d)],
      [`Dua pecahan pertama berpenyebut sama; hasil pembagiannya langsung ${frac(a, c)}.`, `Faktor ${c} dan pengali 2 dari bagian ketiga habis oleh pembagi terakhir. Tinggal ${display(answer)}.`],
      [`Balik hanya pecahan pembagi: ${frac(a, b)} × ${frac(b, c)} × ${frac(2 * c, d)} × ${frac(3, 6)}.`, `Kalikan bagian atas dan bawah, lalu reduksi menjadi ${display(answer)}.`],
      [`Bayangkan ${a} potong dan ${c} potong diukur dengan satuan yang sama, yaitu 1/${b}. Banyak satuan ${c} yang termuat di ${a} adalah ${frac(a, c)}.`, `Tahap berikutnya mengalikan hasil dengan dua kali ${frac(c, d)}, lalu membaginya lagi dengan dua. Kedua perubahan skala itu saling menghapus.`]);
  });

  set(fractions, 'pinjam', 'Selisih bilangan campuran dengan pinjaman', {
    summary: 'Pisahkan bilangan bulat dari pecahannya terlebih dulu',
    rumus: `(A ${frac(1, 3)} − B ${frac(1, 2)}) + C ${frac(1, 'd')} = (A − B + C) + (${frac(1, 3)} − ${frac(1, 2)} + ${frac(1, 'd')})`,
    trikInti: 'Hitung bagian bilangan bulatnya sekaligus. Jika hasil pecahannya minus, cukup pinjam 1 dari bagian bulat.',
    jebakan: 'Mengubah semua bilangan campuran ke pecahan biasa raksasa sebelum menjumlah/mengurang.'
  }, i => {
    const a = 15 + 2 * i, b = 7 + i % 4, d = 8 + i % 6, e = 3 + i % 3;
    const x = a - b + e, answer = rational(6 * d * x - d + 6, 6 * d);
    return result(`Berapa hasil (${a} ${frac(1, 3)} − ${b} ${frac(1, 2)}) + ${e} ${frac(1, d)}?`, answer,
      [rational(6 * d * x + d + 6, 6 * d), rational(6 * d * x - d - 6, 6 * d), rational(6 * d * (x - 1) - d + 6, 6 * d), rational(6 * d * (x + 1) - d + 6, 6 * d)],
      [`Hitung bagian utuh sekaligus: ${a} − ${b} + ${e} = ${x}.`, `Utuhnya dikurangi 1/6 karena 1/2 lebih besar dari 1/3, lalu tambah 1/${d}. Hasil ${display(answer)}.`],
      [`Satukan pecahan dengan penyebut bersama ${6 * d}. Pembilang total = ${6 * d * x} + ${2 * d} − ${3 * d} + 6.`, `Sederhanakan menjadi ${display(answer)}.`],
      [`Di garis bilangan, maju ke ${x}, mundur satu per enam, lalu maju satu per ${d}. Karena ${d} lebih besar dari 6, langkah maju terakhir lebih pendek.`, `Hasilnya sedikit di bawah ${x}, yaitu ${display(answer)}.`]);
  });

  set(fractions, 'tiga-penyebut', 'Penjumlahan dan pengurangan tiga pecahan', {
    summary: 'Pakai penyebut terbesar jika sudah menjadi kelipatan dua penyebut lainnya',
    rumus: `${frac('a', '2m')} + ${frac('b', '3m')} − ${frac('c', '6m')} = ${frac('3a + 2b − c', '6m')}`,
    trikInti: 'Cek apakah penyebut terbesar habis dibagi oleh setiap penyebut lain. Untuk 2m, 3m, dan 6m, bobot pembilangnya 3, 2, dan −1.',
    jebakan: 'Mengalikan semua penyebut (2m × 3m × 6m) sehingga angkanya membengkak.'
  }, i => {
    const m = 7 + i, a = 3 + i % 4, b = 5 + i % 5, c = 2 + i % 3, n = 3 * a + 2 * b - c, d = 6 * m, answer = rational(n, d);
    return result(`Sederhanakan ${frac(a, 2 * m)} + ${frac(b, 3 * m)} − ${frac(c, d)}.`, answer,
      [n - 2, n - 1, n + 1, n + 2].map(x => rational(x, d)),
      [`Penyebut ${d} sudah kelipatan ${2 * m} dan ${3 * m}; pakai itu langsung.`, `Bobot pembilangnya 3, 2, dan −1, sehingga ${3 * a} + ${2 * b} − ${c} = ${n}. Hasil ${display(answer)}.`],
      [`Kalikan atas-bawah pecahan pertama dengan 3 dan pecahan kedua dengan 2.`, `Hitung ${frac(3 * a, d)} + ${frac(2 * b, d)} − ${frac(c, d)}, lalu sederhanakan ${frac(n, d)} menjadi ${display(answer)}.`],
      [`Bagilah setiap unit menjadi ${d} potongan kecil. Pecahan pertama memberi ${3 * a} potongan, pecahan kedua menambah ${2 * b}, dan pecahan ketiga mengambil ${c} potongan.`, `Tersisa ${n} dari ${d} potongan, setara dengan ${display(answer)}.`]);
  });

  set(fractions, 'pecahan-majemuk', 'Bandingkan dua hasil selisih pecahan', {
    summary: 'Jika penyebut semua pecahan sama, langsung bandingkan selisih pembilangnya',
    rumus: `(${frac('a', 'k')} − ${frac('b', 'k')}) ÷ (${frac('b', 'k')} − ${frac('c', 'k')}) = ${frac('a − b', 'b − c')}`,
    trikInti: 'Penyebut yang seragam saling meniadakan saat dibagi; cukup hitung selisih pembilang atas dibagi selisih pembilang bawah.',
    jebakan: 'Menghitung satu per satu nilai desimal pembilang dan penyebutnya.'
  }, i => {
    const a = 11 + i, b = 5 + i % 7, c = 2 + i % 3, n = a - b, d = b - c, answer = rational(n, d);
    return result(`Berapa hasil (${frac(a, a + b)} − ${frac(b, a + b)}) ÷ (${frac(b, a + b)} − ${frac(c, a + b)})?`, answer,
      [n - 2, n - 1, n + 1, n + 2].map(value => rational(value, d)),
      [`Semua pecahan memiliki satuan yang sama, yaitu 1/${a + b}. Cukup bandingkan selisih pembilang.`, `Selisih pertama ${n} dan kedua ${d}, jadi ${display(answer)}.`],
      [`Kurangkan di dalam kurung dahulu: ${frac(n, a + b)} ÷ ${frac(d, a + b)}.`, `Balik pecahan kedua, coret faktor ${a + b}, lalu reduksi hasilnya menjadi ${display(answer)}.`],
      [`Pikirkan pembagian itu sebagai pertanyaan “berapa kali panjang yang kedua muat dalam panjang yang pertama?”.`, `Kedua panjang diukur dengan potongan sama besar. Yang pertama ${n} potongan dan yang kedua ${d} potongan, jadi jawabannya ${display(answer)}.`]);
  });

  set(fractions, 'dekat-satu', 'Urutkan tiga pecahan yang dekat dengan satu', {
    summary: 'Bandingkan jaraknya dari 1: makin kecil kekurangannya, makin besar pecahannya',
    rumus: `Untuk pecahan < 1: bandingkan (1 − pecahan). Sisa terkecil = nilai terbesar`,
    trikInti: 'Jika pembilang dan penyebut selisihnya kecil (hampir 1), samakan hanya pembilang kekurangannya terhadap 1, lalu balik urutannya.',
    jebakan: 'Mengira kekurangan terbesar berarti nilai pecahannya terbesar.'
  }, i => {
    const n = 47 + 3 * i;
    const rows = [['P', n - 1, n, 1], ['Q', 2 * n - 3, 2 * n, 3], ['R', 3 * n - 2, 3 * n, 2]];
    const rotate = i % 3;
    const entries = rows.map((_, j) => rows[(j + rotate) % 3]);
    const [p, q, r] = rows.map(row => entries.findIndex(item => item === row)).map(j => 'PQR'[j]);
    return result(`Urutkan dari nilai terkecil. ${entries.map(([, a, b], j) => `${'PQR'[j]} = ${frac(a, b)}`).join(', ')}.`, `${q} < ${p} < ${r}`,
      [`${p} < ${q} < ${r}`, `${r} < ${p} < ${q}`, `${p} < ${r} < ${q}`, `${q} < ${r} < ${p}`],
      [`Bandingkan kekurangannya dari 1 dan balik urutannya. Kekurangan ${p}, ${q}, dan ${r} dalam penyebut ${6 * n} berturut-turut 6, 9, dan 4 bagian.`, `Yang paling jauh di bawah 1 adalah ${q}. Urutannya ${q} < ${p} < ${r}.`],
      [`Samakan penyebut ketiganya menjadi ${6 * n}. Pembilang ${p} adalah ${6 * n - 6}, ${q} adalah ${6 * n - 9}, dan ${r} adalah ${6 * n - 4}.`, `Penyebutnya positif dan sama, jadi urutkan langsung dari pembilang terkecil.`],
      [`Bayangkan tiga batang yang panjang awalnya sama. Dari batang ${q} dibuang 9 potongan kecil, dari ${p} dibuang 6, dan dari ${r} dibuang 4.`, `Batang yang paling banyak dipangkas menjadi yang terpendek, yaitu ${q}; kemudian ${p}, lalu ${r}.`]);
  });

  set(fractions, 'deret-teleskopik', 'Deret pecahan teleskopik berurutan', {
    summary: 'Pecah 1/(n(n+1)) = 1/n − 1/(n+1), tersisa awal dikurangi akhir',
    rumus: `${frac(1, 's(s+1)')} + … + ${frac(1, '(s+k−1)(s+k)')} = ${frac(1, 's')} − ${frac(1, 's+k')} = ${frac('k', 's(s+k)')}`,
    trikInti: 'Kenali penyebut hasil kali dua bilangan berurutan (2, 6, 12, 20, 30, …). Cukup hitung pecahan awal dikurangi pecahan ekor terakhir.',
    jebakan: 'Mencari KPK seluruh penyebut satu per satu atau salah membaca batas akhir (s+k).'
  }, i => {
    const s = 1 + (i % 4), len = 3 + Math.floor(i / 4), end = s + len;
    const terms = Array.from({ length: len }, (_, k) => frac(1, (s + k) * (s + k + 1))).join(' + ');
    const answer = rational(len, s * end);
    const distractors = uniqueRationals(answer, [
      rational(len + 1, s * end),
      rational(len - 1, s * end),
      rational(len, (s + 1) * end),
      rational(len, s * (end + 1))
    ]);
    return result(`Hitung nilai ${terms}.`, answer, distractors,
      [`Tulis penyebut sebagai perkalian berurutan mulai ${s}×${s + 1} sampai ${end - 1}×${end}. Suku tengah saling menghapus.`, `Tersisa ${frac(1, s)} − ${frac(1, end)} = ${frac(len, s * end)}, disederhanakan menjadi ${display(answer)}.`],
      [`Gunakan identitas teleskopik ${frac(1, 'n(n+1)')} = ${frac(1, 'n')} − ${frac(1, 'n+1')}.`, `Jumlahnya = (${frac(1, s)} − ${frac(1, s + 1)}) + … + (${frac(1, end - 1)} − ${frac(1, end)}) = ${frac(1, s)} − ${frac(1, end)} = ${display(answer)}.`],
      [`Setiap suku mengisi satu langkah di garis pecahan dari ${frac(1, end)} menuju ${frac(1, s)}.`, `Karena seluruh langkah bersambung tanpa celah, panjang totalnya adalah selisih ujung awal dan ujung akhir, yaitu ${display(answer)}.`]);
  });

  set(fractions, 'pecahan-bertingkat', 'Pecahan bersusun (tangga pecahan)', {
    summary: 'Selesaikan dari lantai paling bawah, balik penyebut saat naik satu tingkat',
    rumus: `a + ${frac(1, `b + ${frac('c', 'd')}`)} = a + ${frac('d', 'bd + c')}`,
    trikInti: 'Mulai dari pecahan terdalam paling bawah: ubah (b + c/d) menjadi (bd+c)/d, lalu balik langsung menjadi d/(bd+c).',
    jebakan: 'Salah membalik pembilang dan penyebut di lapisan tengah atau lupa menambahkan bilangan bulat a.'
  }, i => {
    const a = 1 + (i % 4), b = 2 + Math.floor(i / 4);
    const [c, d] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]][i % 5];
    const bottomDen = b * d + c;
    const answer = rational(a * bottomDen + d, bottomDen);
    const distractors = uniqueRationals(answer, [
      rational(a * bottomDen + c, bottomDen),
      rational(a * d + bottomDen, d),
      rational((a + 1) * bottomDen + d, bottomDen),
      rational(a * bottomDen - d, bottomDen)
    ]);
    return result(`Tentukan nilai ${a} + ${frac(1, `${b} + ${frac(c, d)}`)}.`, answer, distractors,
      [`Tuntaskan penyebut terbawah dulu: ${b} + ${frac(c, d)} = ${frac(bottomDen, d)}.`, `Karena menjadi pembagi 1, balik langsung menjadi ${frac(d, bottomDen)}, lalu tambah ${a} sehingga diperoleh ${display(answer)}.`],
      [`Gunakan aturan 1 ÷ (${frac('p', 'q')}) = ${frac('q', 'p')}. Hitung p = ${b}×${d} + ${c} = ${bottomDen} dan q = ${d}.`, `Jumlahkan ${a} + ${frac(d, bottomDen)} = ${frac(a * bottomDen + d, bottomDen)} = ${display(answer)}.`],
      [`Nilai di bawah 1 lebih besar dari ${b}, maka kebalikannya pasti pecahan kecil kurang dari 1/${b}.`, `Menambahkan ke ${a} memberi hasil sedikit di atas ${a}, tepat pada ${display(answer)}.`]);
  });

  set(fractions, 'pecahan-istimewa-campuran', 'Pecahan, persen & desimal istimewa', {
    summary: 'Ubah 12,5%=1/8 · 37,5%=3/8 · 62,5%=5/8 · 87,5%=7/8 · 0,5=1/2 sebelum dikali',
    rumus: `12,5%=${frac(1, 8)} · 37,5%=${frac(3, 8)} · 62,5%=${frac(5, 8)} · 87,5%=${frac(7, 8)} · 0,25=${frac(1, 4)}`,
    trikInti: 'Jangan mengalikan koma desimalnya! Ubah angka persen/desimal istimewa menjadi pecahan per-8 atau per-4, lalu bagi penyebutnya ke pengali.',
    jebakan: 'Mengalikan desimal 3 angka di belakang koma (0,375 × 128) secara manual yang lambat dan rentan salah koma.'
  }, i => {
    const specs = [['12,5%', 1], ['37,5%', 3], ['62,5%', 5], ['87,5%', 7]];
    const [lbl1, n1] = specs[i % 4];
    const [lbl2, n2] = specs[(i + 1) % 4];
    const m1 = 24 * (3 + i), m2 = 16 * (3 + (i % 4)), k3 = 2 * (2 + (i % 4));
    const t1 = (n1 * m1) / 8, t2 = (n2 * m2) / 8, t3 = k3 * 2;
    const answer = t1 + t2 - t3;
    const distractors = uniqueInts(answer, [t1 + t2 + t3, answer + 8, answer - 6, t1 + t2 - k3 / 2], 4);
    return result(`Hitung (${lbl1} × ${integer(m1)}) + (${lbl2} × ${m2}) − (${k3} ÷ 0,5).`, answer, distractors,
      [`Konversi instan: ${lbl1} = ${frac(n1, 8)}, ${lbl2} = ${frac(n2, 8)}, dan bagi 0,5 berarti kali 2.`, `Hitung ${n1}×(${integer(m1)}÷8) + ${n2}×(${m2}÷8) − ${k3}×2 = ${t1} + ${t2} − ${t3} = ${integer(answer)}.`],
      [`Substitusikan bentuk pecahan: (${frac(n1, 8)} × ${integer(m1)}) + (${frac(n2, 8)} × ${m2}) − (${k3} ÷ ${frac(1, 2)}).`, `Diperoleh ${t1} + ${t2} − ${t3} = ${integer(answer)}.`],
      [`Setiap 12,5% adalah seperdelapan bagian. Membagi ${integer(m1)} dan ${m2} oleh 8 menghasilkan bilangan bulat kecil (${m1 / 8} dan ${m2 / 8}).`, `Pembagian dengan setengah menggandakan ${k3} menjadi ${t3}, sehingga hasil bersihnya ${integer(answer)}.`]);
  });

  set(fractions, 'perkalian-domino', 'Perkalian pecahan berantai', {
    summary: '(1 − 1/2)(1 − 1/3)…(1 − 1/n) → angka tengah saling coret, sisa pembilang awal per penyebut akhir',
    rumus: `(1 − ${frac(1, 'k')})(1 − ${frac(1, 'k+1')})…(1 − ${frac(1, 'n')}) = ${frac('k − 1', 'n')}`,
    trikInti: 'Ubah tiap kurung menjadi pecahan biasa lalu coret angka tengah secara menyilang. Jika mulai dari (1 − 1/2) sampai (1 − 1/n), langsung ambil 1/n.',
    jebakan: 'Menghitung semua pecahan satu per satu dari kiri ke kanan, padahal hampir semua angkanya langsung tercoret.'
  }, i => {
    const start = i % 2 === 0 ? 2 : 3 + ((i >> 1) % 4);
    const n = start === 2 ? 15 + 5 * (i >> 1) : 18 + 6 * (i >> 1) + start;
    const answer = rational(start - 1, n);
    const s1 = start, s2 = start + 1;
    const expr = `(1 − ${frac(1, s1)}) × (1 − ${frac(1, s2)}) × … × (1 − ${frac(1, n)})`;
    const expanded = `${frac(s1 - 1, s1)} × ${frac(s2 - 1, s2)} × … × ${frac(n - 1, n)}`;
    const distractors = uniqueRationals(answer, [
      rational(start, n),
      rational(start - 1, n - 1),
      rational(1, n),
      rational(start - 1, n + 1),
      rational(n - 1, n)
    ]);
    return result(`Hitung nilai ${expr}.`, answer, distractors,
      [`Ubah jadi pecahan biasa: ${expanded}. Angka tengah (${s1} sampai ${n - 1}) saling mencoret menyilang.`, `Tersisa angka atas paling kiri (${start - 1}) per angka bawah paling kanan (${n}), yaitu ${display(answer)}.`],
      [`Setiap faktor (1 − 1/m) sama dengan (m − 1)/m. Setelah dikalikan beruntun, pembilang dan penyebut yang sama saling habis.`, `Hasil akhirnya ${frac(start - 1, n)}, disederhanakan menjadi ${display(answer)}.`],
      [`Bayangkan barisan domino yang saling menjatuhkan: penyebut pecahan depan langsung dicoret pembilang pecahan berikutnya.`, `Yang selamat hanya ujung paling kiri di atas (${start - 1}) dan ujung paling kanan di bawah (${n}).`]);
  });

  /* ========================================================================
     2. PERKALIAN DAN PEMBAGIAN (8 set × 16 = 128 soal)
     ======================================================================== */
  const products = 'Perkalian dan pembagian';
  set(products, 'dua-hasil-kali', 'Samakan dua perkalian besar', {
    summary: 'Urai faktor yang bisa dibagi di kedua ruas sebelum mengalikan',
    rumus: `a × b = d × x ⇒ x = (a ÷ d) × b`,
    trikInti: 'Cari kelipatan d di dalam a terlebih dahulu, coret d di kiri dan kanan, lalu kalikan sisa faktor kecilnya dengan b.',
    jebakan: 'Mengalikan a × b dulu menjadi ribuan lalu membagi panjang dengan d.'
  }, i => {
    const d = 13 + i, k = 3 + i % 5, b = 73 + 7 * i, a = d * k, answer = b * k;
    return result(`Jika ${a} × ${b} = ${d} × x, berapa x?`, answer,
      [answer - b, answer + b, answer + d, answer - d],
      [`Urai ${a} sebagai ${d} × ${k}. Coret ${d} dari kedua ruas.`, `Tinggal ${k} × ${b} = ${integer(answer)}.`],
      [`Bagi kedua ruas dengan ${d}: x = ${frac(`${a} × ${b}`, d)}.`, `Hitung ${a} ÷ ${d} terlebih dahulu, lalu kalikan ${b}. Hasil ${integer(answer)}.`],
      [`Ada ${a} kelompok, masing-masing berisi ${b}. Untuk membaginya kembali ke ${d} kelompok dengan total tetap, satu kelompok baru harus memuat ${k} kelompok lama.`, `Isi tiap kelompok baru ${k} × ${b} = ${integer(answer)}.`]);
  });

  set(products, 'sekitar-ribuan', 'Perkalian dua bilangan dekat ribuan', {
    summary: 'Gunakan selisihnya terhadap 1.000 / 2.000 / 3.000: (n−a)(n+b)',
    rumus: `(n − a)(n + b) = n(n + b − a) − ab`,
    trikInti: 'Ambil salah satu bilangan dan koreksi dengan selisih bilangan lainnya terhadap patokan n, kalikan n, lalu kurangi hasil kali dua selisih kecil.',
    jebakan: 'Mengalikan dua bilangan empat digit dengan perkalian bersusun panjang.'
  }, i => {
    const n = 1000 * (1 + i % 3), a = 8 + i, b = 13 + i % 5, answer = (n - a) * (n + b), core = n + b - a;
    return result(`Hitung ${integer(n - a)} × ${integer(n + b)}.`, answer,
      [n * core + a * b, n * core, n * (core + 1) - a * b, n * (core - 1) - a * b],
      [`Koreksi silang terhadap ${integer(n)}: ${integer(n)} + ${b} − ${a} = ${integer(core)}.`, `Kalikan ${integer(core)} dengan ${integer(n)}, lalu kurangi ${a} × ${b}. Hasil ${integer(answer)}.`],
      [`Gunakan (n − a)(n + b) = n² + n(b − a) − ab.`, `Masukkan n=${integer(n)}, a=${a}, dan b=${b}. Hasilnya ${integer(answer)}.`],
      [`Bayangkan persegi panjang dengan lebar ${integer(n - a)} dan tinggi ${integer(n + b)}. Buat persegi panjang besar berukuran ${integer(n)} × ${integer(n + b)}.`, `Buang lajur selebar ${a}: ${integer(n * (n + b))} − ${integer(a * (n + b))} = ${integer(answer)}.`]);
  });

  set(products, 'bagi-125', 'Pembagian beruntun melalui 125', {
    summary: 'Gabungkan pembagi: 125 × 8 = 1.000 dan 125 × 16 = 2.000',
    rumus: `(a ÷ 125) ÷ 16 = a ÷ (125 × 16) = a ÷ 2.000`,
    trikInti: 'Satukan dua pembagi beruntun. Karena 125 × 8 = 1.000, maka 125 × 16 = 2.000; tinggal coret tiga nol lalu bagi 2.',
    jebakan: 'Membagi dengan 125 lalu membagi lagi dengan 16 secara manual.'
  }, i => {
    const x = 29 + 7 * i, n = 2000 * x;
    return result(`Hitung (${integer(n)} ÷ 125) ÷ 16.`, x,
      [8 * x, 2 * x, x + 8, x - 8],
      [`Satukan pembagi 125 × 16. Karena 125 × 8 = 1.000, kalikan dua lagi menjadi 2.000.`, `${integer(n)} ÷ 2.000 cukup dibagi 1.000 lalu dibelah dua. Hasil ${x}.`],
      [`Gunakan (a ÷ b) ÷ c = a ÷ (bc).`, `Bagi ${integer(n)} dengan 125 × 16 = 2.000, sehingga hasilnya ${x}.`],
      [`Pembagian pertama membentuk ${16 * x} kelompok berisi 125 unit. Pembagian kedua meminta berapa tandan berisi 16 kelompok tersebut.`, `Karena ada ${16 * x} kelompok, jumlah tandannya ${x}.`]);
  });

  set(products, 'lengkapi-ribuan', 'Pasangkan faktor 25 dan 125', {
    summary: 'Pinjam 4 untuk 25 (=100) dan pinjam 8 untuk 125 (=1.000)',
    rumus: `25 × 4 = 100 · 125 × 8 = 1.000`,
    trikInti: 'Setiap 25 butuh faktor 4 dan setiap 125 butuh faktor 8. Bagi pengalinya dengan 4 dan 8, lalu tempel 5 buah nol (100.000).',
    jebakan: 'Mengalikan dari kiri ke kanan secara berurutan tanpa mengelompokkan pasangan puluhan/ribuan.'
  }, i => {
    const a = 7 + i, b = 3 + i % 7, x = 4 * a, y = 8 * b, answer = 100000 * a * b;
    return result(`Hitung 25 × ${x} × 125 × ${y}.`, answer,
      [answer / 10, answer / 2, answer + x * y, answer + 100000 * b],
      [`Pasangkan 25 dengan faktor 4 di ${x}; pasangkan 125 dengan faktor 8 di ${y}.`, `Dapat 100 × 1.000 × ${a} × ${b}, jadi ${integer(answer)}.`],
      [`Tulis 25 = 100/4 dan 125 = 1.000/8.`, `Ekspresinya menjadi (100 × 1.000) × (${x} ÷ 4) × (${y} ÷ 8) = ${integer(answer)}.`],
      [`Empat kelompok 25 membentuk seratus, sehingga ${x} kelompok 25 sama dengan ${integer(100 * a)}.`, `Delapan kelompok 125 membentuk seribu, sehingga ${y} kelompok 125 sama dengan ${integer(1000 * b)}. Kalikan kedua nilai itu.`]);
  });

  set(products, 'kuadrat-ekor-lima', 'Kuadrat bilangan akhiran 5 & kali 5', {
    summary: 'Kuadrat ...5 = k(k+1) tempel 25 · kali 5 = bagi 2 tambah 0',
    rumus: `(10k + 5)² = 100k(k + 1) + 25 · m × 5 = (m ÷ 2) × 10`,
    trikInti: 'Untuk mengkuadratkan bilangan berakhiran 5, kalikan angka depannya (k) dengan (k+1), lalu tempelkan 25 di belakangnya.',
    jebakan: 'Menulis hasil kuadrat ...5 tidak berakhiran 25, atau lupa menggeser dua tempat ribuan (×100).'
  }, i => {
    const k = 2 + i, n = 10 * k + 5, m = 2 * (12 + i);
    const sq = n * n, halfM = m / 2, answer = sq - m * 5;
    const distractors = uniqueInts(answer, [sq + m * 5, (k * k * 100 + 25) - m * 5, sq - halfM, answer + 100], 10);
    return result(`Hitung ${n}² − (${m} × 5).`, answer, distractors,
      [`Kuadrat ${n}²: angka depan ${k} × ${k + 1} = ${k * (k + 1)}, tempel 25 menjadi ${integer(sq)}.`, `Hitung ${m} × 5 = (${m} ÷ 2) × 10 = ${m * 5}. Selisihnya ${integer(answer)}.`],
      [`Pakai identitas (10k + 5)² = 100k(k + 1) + 25 dengan k = ${k}, dan 5 = 10/2.`, `Diperoleh ${integer(sq)} − ${m * 5} = ${integer(answer)}.`],
      [`Dua bagian perkalian: persegi sisi ${n} memiliki luas tepat ${k * (k + 1)} ratusan lebih 25. Lima kelompok sebesar ${m} sama dengan separuh dari sepuluh kelompok, yaitu ${m * 5}.`, `Kurangkan keduanya untuk mendapat ${integer(answer)}.`]);
  });

  set(products, 'kali-sebelas-sembilan', 'Perkalian kilat ×11 dan ×99', {
    summary: 'a × 99 = 100a − a · b × 11 = 10b + b (sisip jumlah digit)',
    rumus: `99a = 100a − a · 11b = 10b + b`,
    trikInti: 'Ganti ×99 menjadi (×100 lalu kurangi angka awal), dan ganti ×11 menjadi (×10 lalu tambah angka awal).',
    jebakan: 'Lupa menyimpan puluhan saat dua digit yang disisipkan pada perkalian ×11 berjumlah ≥ 10.'
  }, i => {
    const a = 18 + 3 * i, b = 21 + 2 * (i % 7);
    const t1 = 99 * a, t2 = 11 * b, answer = t1 + t2;
    const distractors = uniqueInts(answer, [100 * a + t2, t1 + 10 * b, answer - a, answer + b], 2);
    return result(`Tentukan nilai (${a} × 99) + (${b} × 11).`, answer, distractors,
      [`${a} × 99 = ${integer(100 * a)} − ${a} = ${integer(t1)}.`, `${b} × 11 = ${10 * b} + ${b} = ${t2}. Jumlahkan menjadi ${integer(answer)}.`],
      [`Gunakan sifat distributif: 99a + 11b = (100 − 1)${a} + (10 + 1)${b}.`, `Evaluasi (${integer(100 * a)} − ${a}) + (${10 * b} + ${b}) = ${integer(t1)} + ${t2} = ${integer(answer)}.`],
      [`Sembilan puluh sembilan adalah seratus kurang satu, sedangkan sebelas adalah sepuluh tambah satu.`, `Menjumlahkan keduanya sama dengan menggabungkan ${integer(t1)} dan ${t2}, menghasilkan ${integer(answer)}.`]);
  });

  set(products, 'pembagi-sisa-habis', 'Ciri habis dibagi 4, 8, 9, dan 11', {
    summary: 'Cek digit akhir (4 & 8), jumlah digit (9), atau jumlah selang-seling (11)',
    rumus: `÷4: 2 digit akhir · ÷8: 3 digit akhir · ÷9: jumlah digit ÷9 · ÷11: selisih digit ganjil−genap ÷11`,
    trikInti: 'Jangan membagi bilangan puluhan ribu dengan porogapit! Pakai ciri keterbagian dari digit penyusunnya.',
    jebakan: 'Mengira ciri habis dibagi 8 cukup melihat 2 digit terakhir atau lupa menjumlah selang-seling pada pembagi 11.'
  }, i => {
    const divisors = [9, 11, 4, 8];
    const d = divisors[i % 4];
    const base = 24156 + i * 1371;
    const good = base - (base % d);
    const offs = d === 4 ? [1, 2, 3, -1] : d === 8 ? [2, 4, 6, -2] : d === 9 ? [1, 3, 5, -1] : [1, 2, 4, -2];
    const distractors = offs.map(o => good + o);
    const rules = {
      9: [`Jumlahkan semua digit tiap opsi. Hanya bilangan yang jumlah digitnya kelipatan 9 yang habis dibagi 9.`, `Pada ${integer(good)}, jumlah digitnya kelipatan 9.`],
      11: [`Jumlahkan digit secara selang-seling (+ − + − …). Hasilnya harus 0 atau kelipatan 11.`, `Pada ${integer(good)}, selisih jumlah digit posisi ganjil dan genap habis dibagi 11.`],
      4: [`Cukup periksa dua digit terakhir setiap opsi; cari yang habis dibagi 4.`, `Dua digit terakhir ${integer(good)} adalah ${String(good).slice(-2)}, yang habis dibagi 4.`],
      8: [`Cukup periksa tiga digit terakhir setiap opsi karena 1.000 habis dibagi 8.`, `Tiga digit terakhir ${integer(good)} adalah ${String(good).slice(-3)}, yang habis dibagi 8.`]
    };
    const formulas = {
      9: [`Suatu bilangan bulat habis dibagi 9 jika dan hanya jika jumlah seluruh digitnya habis dibagi 9.`, `Uji tiap opsi: ${integer(good)} memenuhi aturan jumlah digit mod 9 = 0.`],
      11: [`Suatu bilangan habis dibagi 11 jika (d₁ − d₂ + d₃ − d₄ + …) kelipatan 11.`, `Pengujian pada ${integer(good)} menghasilkan sisa 0.`],
      4: [`Karena 100 ≡ 0 (mod 4), keterbagian oleh 4 hanya bergantung pada dua digit terakhir.`, `${String(good).slice(-2)} ÷ 4 bersisa 0, sehingga ${integer(good)} habis dibagi 4.`],
      8: [`Karena 1.000 ≡ 0 (mod 8), keterbagian oleh 8 hanya ditentukan oleh tiga digit terakhir.`, `${String(good).slice(-3)} ÷ 8 bersisa 0, sehingga ${integer(good)} habis dibagi 8.`]
    };
    const logics = {
      9: [`Setiap puluhan, ratusan, atau ribuan selalu menyisakan 1 per satuan ketika dibagi 9.`, `Karena itu, sisa pembagian seluruh bilangan persis sama dengan sisa penjumlahan digitnya.`],
      11: [`Nilai tempat genap bersisa −1 terhadap 11, sedangkan nilai tempat ganjil bersisa +1.`, `Mengurangkan dan menambah digit secara bergantian langsung memberi sisa pembagian oleh 11.`],
      4: [`Setiap kelipatan 100 pasti bisa dibagi 4 secara utuh tanpa sisa.`, `Jadi bagian ratusan ke atas bisa diabaikan dan cukup mengecek ekor dua digitnya.`],
      8: [`Setiap kelipatan 1.000 pasti bisa dibagi 8 secara utuh (1.000 ÷ 8 = 125).`, `Kita cukup menguji tiga angka paling kanan apakah terbagi habis oleh 8.`]
    };
    return result(`Manakah bilangan berikut yang habis dibagi ${d}?`, good, distractors, rules[d], formulas[d], logics[d]);
  });

  set(products, 'digit-satuan-pangkat', 'Angka satuan bilangan berpangkat besar', {
    summary: 'Bagi pangkat dengan 4, ambil sisanya (sisa 0 pakai pangkat 4)',
    rumus: `Satuan(aⁿ) bergantung pada (satuan a)^(n mod 4), dengan sisa 0 → 4`,
    trikInti: 'Abaikan digit puluhan pada basis dan bagi pangkatnya dengan 4. Sisa 1, 2, 3, atau 4 (jika habis dibagi 4) menentukan digit terakhir.',
    jebakan: 'Mengira pangkat kelipatan 4 menghasilkan sisa 0 sehingga dipangkatkan 0 (=1), padahal untuk basis genap satuannya 6!'
  }, i => {
    const bases1 = [2, 3, 7, 8], bases2 = [3, 7, 2, 8];
    const b1 = bases1[i % 4] + 10 * (1 + (i % 3));
    const b2 = bases2[i % 4] + 10 * (2 + (i % 2));
    const e1 = 2019 + i * 3 + (i % 2);
    const e2 = 2021 + i * 2;
    const unit = (b, e) => Math.pow(b % 10, (e % 4) || 4) % 10;
    const u1 = unit(b1, e1), u2 = unit(b2, e2), r1 = (e1 % 4) || 4, r2 = (e2 % 4) || 4;
    const answer = (u1 + u2) % 10;
    const distractors = uniqueInts(answer, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== answer).slice(i % 5, (i % 5) + 4), 1);
    return result(`Berapa angka satuan (digit terakhir) dari ${b1}${sup(e1)} + ${b2}${sup(e2)}?`, answer, distractors,
      [`Ambil hanya satuan basis (${b1 % 10} dan ${b2 % 10}) lalu bagi pangkatnya dengan 4: sisa efektifnya ${r1} dan ${r2}.`, `Satuan ${b1 % 10}${sup(r1)} = ${u1}, satuan ${b2 % 10}${sup(r2)} = ${u2}. Jumlah ${u1} + ${u2} berujung ${answer}.`],
      [`Pola satuan digit {2, 3, 7, 8} berulang setiap 4 pangkat.`, `Karena ${e1} mod 4 → ${r1} (${b1 % 10}${sup(r1)} ≡ ${u1} mod 10) dan ${e2} mod 4 → ${r2} (${b2 % 10}${sup(r2)} ≡ ${u2} mod 10), digit terakhir jumlahnya (${u1} + ${u2}) mod 10 = ${answer}.`],
      [`Perkalian berulang hanya memengaruhi digit paling kanan oleh digit paling kanan sebelumnya.`, `Setiap 4 kali pengalian membawa satuan kembali ke siklus awal, sehingga posisi di siklus langsung terbaca dari sisa bagi 4.`]);
  });

  /* ========================================================================
     3. AKAR DAN PANGKAT (10 set × 16 = 160 soal)
     ======================================================================== */
  const roots = 'Akar dan pangkat';
  set(roots, 'akar-tiga-lapis', 'Akar di dalam akar tiga lapis', {
    summary: 'Buka lapisan akar mulai dari yang paling dalam ke luar',
    rumus: `√(a + √(b + √c)) → selesaikan √c dulu, lalu ke lapisan luar`,
    trikInti: 'Kerjakan satu per satu dari akar terdalam. Waspadai suku pengurang atau penambah di luar akar terluar.',
    jebakan: 'Mengira bilangan di luar tanda akar ikut masuk ke dalam perhitungan kuadrat akar terluar.'
  }, i => {
    const r = 7 + i, h = 5 + i % 6, k = 3 + i % 4, a = r * r - h, b = h * h - k, c = k * k, answer = r - 2;
    return result(`Hitung √(${a} + √(${b} + √${c})) − √4.`, answer,
      [r, r - 1, r + 1, r + 2],
      [`Tuntaskan akar dari kanan terdalam: √${c} = ${k}.`, `Lapisan berikutnya menjadi √${h * h} = ${h}, lalu √${r * r} = ${r}. Kurangi 2 dan dapatkan ${answer}.`],
      [`Gunakan √(u²) = |u| pada setiap lapisan. Bagian dalam memberi √(${b} + ${k}) = ${h}.`, `Akar terluar √(${a} + ${h}) = ${r}. Angka √4 berada di luar, maka hasilnya ${answer}.`],
      [`Tanyakan bilangan mana yang jika dikalikan dengan dirinya memberi ${c}. Jawabannya ${k}.`, `Setelah dimasukkan, bilangan yang kuadratnya ${h * h} adalah ${h}; yang kuadratnya ${r * r} adalah ${r}. Terakhir kurangi dua.`]);
  });

  set(roots, 'akar-dua-bentuk', 'Akar dalam akar (tanda tambah)', {
    patternId: 'tiu-pola-berhitung-bentuk-dua-akar',
    summary: '√(a + 2√b) = √m + √n · cari 2 angka: ditambah = a, dikali = b',
    rumus: `√(a + 2√b) = √m + √n (dengan m + n = a dan m × n = b)`,
    trikInti: 'Pastikan ada angka 2 di depan akar dalam. Cari dua angka yang ditambah = angka depan dan dikali = isi akar dalam, lalu beri tanda akar keduanya. Contoh: √(12 + 2√35) = √7 + √5.',
    jebakan: 'Lupa mengecek angka 2 di depan akar bagian dalam sebelum mencari pasangan angkanya.'
  }, i => {
    const a = [2, 3, 5, 6][i % 4], b = [7, 10, 11, 13][Math.floor(i / 4)];
    const correct = `√${a} + √${b}`;
    return result(`Manakah bentuk yang sama dengan √(${a + b} + 2√${a * b})?`, correct,
      [`√${b} − √${a}`, `√${a + b}`, `2√${a * b}`, `√${a} + ${b}`],
      [`Cari dua angka berjumlah ${a + b} dan berproduk ${a * b}. Pasangannya ${a} dan ${b}.`, `Tulis dua akar dengan tanda tambah: ${correct}.`],
      [`Gunakan (√m + √n)² = m + n + 2√(mn).`, `m = ${a}, n = ${b} memenuhi kedua syarat. Jumlah akarnya positif, jadi tanda akar utama memberi ${correct}.`],
      [`Luaskan bayangan persegi bersisi √${a} + √${b}. Luas dua persegi kecilnya ${a} dan ${b}, dan dua petak silang masing-masing berluas √${a * b}.`, `Luas tersebut tepat sama dengan isi akar. Panjang sisinya adalah ${correct}.`]);
  });

  set(roots, 'akar-selisih', 'Akar dalam akar (tanda kurang)', {
    patternId: 'tiu-pola-berhitung-selisih-dua-akar',
    summary: '√(a − 2√b) = √besar − √kecil · cari 2 angka: ditambah = a, dikali = b',
    rumus: `√(a − 2√b) = √m − √n (dengan m + n = a, m × n = b, dan m > n)`,
    trikInti: 'Cari dua angka yang ditambah = angka depan dan dikali = isi akar dalam. Pakai tanda kurang dan wajib taruh angka yang lebih besar di depan agar hasilnya tidak negatif. Contoh: √(12 − 2√35) = √7 − √5.',
    jebakan: 'Menulis √kecil − √besar yang bernilai negatif.'
  }, i => {
    const a = [2, 3, 5, 6][i % 4], b = [7, 10, 11, 13][Math.floor(i / 4)];
    const correct = `√${b} − √${a}`;
    return result(`Sederhanakan √(${a + b} − 2√${a * b}).`, correct,
      [`√${a} − √${b}`, `√${a} + √${b}`, `√${b - a}`, `√${a * b}`],
      [`Cari ${a} dan ${b} dari jumlah ${a + b} dan produk ${a * b}. Gunakan tanda kurang di antara dua akar.`, `Tempatkan akar yang lebih besar di depan agar hasil tidak negatif: ${correct}.`],
      [`(√${b} − √${a})² = ${a + b} − 2√${a * b}.`, `Akar utama dari suatu kuadrat adalah nilai mutlaknya. Karena ${b} > ${a}, hasilnya ${correct}.`],
      [`Tujuannya mencari panjang, jadi hasil negatif gugur. Selisih dua akar memiliki kuadrat lebih kecil daripada jumlah ${a + b}, cocok dengan suku negatif dalam soal.`, `Cek urutan besar-kecilnya: ${correct}.`]);
  });

  set(roots, 'sekawan-pecahan', 'Rasionalkan pecahan dengan sekawan', {
    summary: 'Kalikan atas–bawah dengan sekawan (a + √b) untuk coret (a² − b)',
    rumus: `${frac('a² − b', 'a − √b')} = a + √b`,
    trikInti: 'Cek apakah pembilangnya langsung sama dengan (a² − b). Jika sama, hasilnya langsung sekawan penyebut tanpa perlu mengalikan panjang.',
    jebakan: 'Salah tanda pada sekawan (tetap memakai tanda minus sehingga akar di penyebut tidak hilang).'
  }, i => {
    const a = 5 + i, b = [2, 3, 5, 6][i % 4], n = a * a - b;
    const answer = `${a} + √${b}`;
    return result(`Bentuk penyebut rasional yang setara dengan ${frac(n, `${a} − √${b}`)} adalah …`, answer,
      [`${a} − √${b}`, `${n} + √${b}`, `${a} + ${b}`, frac(a, `√${b}`)],
      [`Lihat pembilang: ${n} adalah ${a}² − ${b}. Pecah menjadi (${a} − √${b})(${a} + √${b}).`, `Faktor penyebut langsung tercoret. Sisanya ${answer}.`],
      [`Kalikan atas dan bawah dengan sekawan ${a} + √${b}.`, `Penyebut menjadi ${a}² − ${b} = ${n}. Coret faktor ${n} sehingga hasil ${answer}.`],
      [`Tanyakan bilangan apa yang jika dikalikan ${a} − √${b} memberi ${n}. Pilih kebalikannya dalam tanda saja supaya dua suku silang saling habis.`, `Hasil kali pasangan tersebut menjadi ${a}² − ${b}. Jadi bilangan yang dicari ${answer}.`]);
  });

  set(roots, 'rasio-akar-kuadrat', 'Ubah hasil bagi akar menjadi pecahan', {
    summary: 'Coret faktor pengali tak-kuadrat yang sama di dalam kedua akar',
    rumus: `${frac('√(a²d)', '√(b²d)')} = ${frac('a', 'b')}`,
    trikInti: 'Keluarkan faktor kuadrat atau langsung bagi kedua isi akar dengan faktor sama (d), lalu tarik akar pembilang dan penyebut.',
    jebakan: 'Lupa mengakar-kuadratkan atau lupa menyederhanakan pecahan akhirnya.'
  }, i => {
    const a = 7 + i, b = 19 + 2 * i, d = [2, 3, 5, 7][i % 4], answer = rational(a, b);
    return result(`Ubah ${frac(`√${a * a * d}`, `√${b * b * d}`)} ke dalam pecahan paling sederhana.`, answer,
      [rational(b, a), rational(a * a, b * b), rational(a + 1, b), rational(a, b + 1)],
      [`Kedua radikan punya faktor ${d}. Keluarkan ${a}² dan ${b}², lalu coret √${d}.`, `Tinggal ${frac(a, b)}, yang disederhanakan menjadi ${display(answer)}.`],
      [`Gunakan √x ÷ √y = √(x/y) untuk x ≥ 0 dan y > 0.`, `Faktor ${d} tercoret di dalam akar. Hasil √(${frac(a * a, b * b)}) = ${display(answer)}.`],
      [`Anggap pembilang dan penyebut sebagai panjang sisi dari dua persegi yang sama-sama diperbesar dengan faktor luas ${d}.`, `Faktor pembesaran sisinya sama sehingga tidak mengubah rasio. Perbandingan sisi awal ${a} : ${b}, yaitu ${display(answer)}.`]);
  });

  set(roots, 'akar-pecahan-sejenis', 'Pecahan berkoefisien akar sejenis', {
    summary: 'Sederhanakan akar ke bentuk k√d dulu, lalu samakan penyebut koefisiennya',
    rumus: `${frac('√(a²d)', 'm')} − ${frac('√(b²d)', '2m')} = (${frac('2a − b', '2m')})√d`,
    trikInti: 'Tarik keluar kuadrat sempurna terlebih dahulu sehingga semua suku punya ekor √d yang sama, lalu hitung seperti pecahan biasa.',
    jebakan: 'Mengurangkan isi di dalam akar (√A − √B ≠ √(A−B)).'
  }, i => {
    const d = [2, 3, 5, 7][i % 4], a = 5 + i, b = 2 + i % 4, m = 9 + i % 5;
    const n = 2 * a - b, denom = 2 * m;
    const f = num => `${display(rational(num, denom))} × √${d}`;
    return result(`Sederhanakan ${frac(`√${a * a * d}`, m)} − ${frac(`√${b * b * d}`, denom)}.`, f(n),
      [f(2 * a + b), f(n - 1), f(n + 1), f(a - b)],
      [`Ubah kedua akar menjadi ${a}√${d} dan ${b}√${d}.`, `Setarakan penyebut dengan menggandakan pembilang pertama. Koefisiennya ${frac(n, denom)}, jadi ${f(n)}.`],
      [`Gunakan √(k²d) = k√d dan faktorkan √${d}.`, `Koefisien sisa ${frac(a, m)} − ${frac(b, denom)} = ${display(rational(n, denom))}. Hasil ${f(n)}.`],
      [`Ambil satu potongan berukuran √${d}/${denom}. Suku pertama memuat ${2 * a} potongan dan suku kedua mengambil ${b}.`, `Tersisa ${n} potongan. Ubah kembali ukurannya dan peroleh ${f(n)}.`]);
  });

  set(roots, 'akar-kuadrat-ribuan', 'Trik cepat akar kuadrat bilangan ratusan–ribuan', {
    summary: 'Pisah 2 digit akhir · kuadrat puluhan ≤ depan · bandingkan sisa/tengah untuk pilih satuan',
    rumus: `Untuk kuadrat sempurna N dengan akar dua digit: puluhan p memenuhi (10p)² ≤ N < (10p + 10)². Bandingkan N dengan (10p + 5)² untuk memilih digit satuan.`,
    trikInti: 'Pisahkan dua digit kanan. Cari p terbesar dengan p² ≤ bagian kiri. Digit akhir 1, 4, 6, dan 9 memberi pasangan satuan (1 atau 9), (2 atau 8), (4 atau 6), dan (3 atau 7). Digit akhir 0 dan 5 memberi satuan yang sama. Jika ada dua kandidat, bandingkan dengan kuadrat angka berakhiran 5.',
    jebakan: 'Salah memilih pasangan digit satuan (misal ekor 9 bisa 3 atau 7; ekor 4 bisa 2 atau 8).'
  }, i => {
    const ns = [24, 27, 32, 36, 38, 42, 47, 53, 56, 63, 68, 74, 77, 84, 88, 93];
    const n = ns[i], sq = n * n;
    const tens = Math.floor(n / 10), unit = n % 10, altUnit = 10 - unit;
    const altSame = tens * 10 + altUnit, midSq = (tens * 10 + 5) ** 2;
    const cmp = sq < midSq ? '<' : '>';
    const pickNote = sq < midSq ? `lebih kecil (${unit})` : `lebih besar (${unit})`;
    const distractors = uniqueInts(n, [altSame, n - 10, n + 10, (tens + (n > 50 ? -1 : 1)) * 10 + altUnit], 2);
    return result(`Tentukan nilai √${integer(sq)}.`, n, distractors,
      [`Pisah 2 digit kanan (${integer(sq)} → ${Math.floor(sq / 100)} | ${String(sq).slice(-2)}). Kuadrat terbesar ≤ ${Math.floor(sq / 100)} adalah ${tens}² = ${tens * tens}, jadi puluhannya ${tens}.`, `Ekor ${sq % 10} memberi pilihan satuan ${Math.min(unit, altUnit)} atau ${Math.max(unit, altUnit)}. Karena ${integer(sq)} ${cmp} ${tens * 10 + 5}² (${integer(midSq)}), pilih yang ${pickNote}: ${n}.`],
      [`Gunakan pengurungan (10p)² < ${integer(sq)} < (10p + 10)² dengan p = ${tens}, dan uji batas tengah (${tens * 10 + 5})² = ${integer(midSq)}.`, `Digit satuan kuadrat hanya berpasangan {1↔9, 2↔8, 3↔7, 4↔6}. Jadi akar eksaknya ${n}.`],
      [`Setiap bilangan puluhan memiliki patokan tengah ${tens}5² = ${tens * (tens + 1)}25 yang bisa dihitung sekejap.`, `Karena bilangan di soal berada di sisi ${cmp === '<' ? 'bawah' : 'atas'} patokan tengah tersebut, satuannya pasti kandidat yang ${pickNote}.`]);
  });

  set(roots, 'akar-kubik-ribuan', 'Trik cepat akar pangkat tiga (∛) puluhan ribu', {
    summary: 'Buang 3 digit akhir · kubik puluhan ≤ depan · tukar ekor 2↔8 dan 3↔7',
    rumus: `∛(ABC|DEF): puluhan p terbesar (p³ ≤ ABC); ekor: 2↔8, 3↔7, lainnya tetap`,
    trikInti: 'Gunakan pada kubik sempurna dengan akar dua digit. Pisahkan 3 digit kanan dan pilih p terbesar dengan p³ ≤ bagian kiri. Digit satuan 2↔8 dan 3↔7 bertukar, sedangkan 0, 1, 4, 5, 6, dan 9 tetap.',
    jebakan: 'Lupa menukar ekor 2 dengan 8 atau 3 dengan 7 (mengira ekor 7 berarti satuannya 7).'
  }, i => {
    const ns = [18, 22, 23, 27, 28, 32, 34, 37, 38, 42, 43, 47, 48, 52, 53, 57];
    const n = ns[i], cube = n * n * n;
    const tens = Math.floor(n / 10), unit = n % 10, lastD = cube % 10;
    const flip = [0, 1, 8, 7, 4, 5, 6, 3, 2, 9][lastD];
    const distractors = uniqueInts(n, [tens * 10 + lastD, n - 10, n + 10, (tens + (n > 35 ? -1 : 1)) * 10 + lastD], 1);
    return result(`Hitung nilai ∛${integer(cube)}.`, n, distractors,
      [`Pisahkan 3 digit kanan (${Math.floor(cube / 1000)} | ${String(cube).slice(-3)}). Kubik terbesar ≤ ${Math.floor(cube / 1000)} adalah ${tens}³ = ${tens ** 3}, jadi puluhannya ${tens}.`, `Lihat digit paling akhir ${lastD}: ingat aturan ekor kubik (2↔8, 3↔7, lainnya tetap) → satuannya ${flip}. Hasilnya ${n}.`],
      [`Dengan (10p)³ ≤ ${integer(cube)} < (10(p+1))³, diperoleh p = ${tens}.`, `Karena u³ mod 10 bersifat satu-satu, ekor ${lastD} berpasangan tunggal dengan satuan u = ${unit}, sehingga ∛${integer(cube)} = ${n}.`],
      [`Berbeda dari kuadrat, pangkat tiga tiap angka 0–9 menghasilkan digit akhir yang unik semua.`, `Cukup hafal dua pasangan yang bertukar tempat (2↔8 dan 3↔7) untuk langsung membaca hasil ${n} tanpa coba-coba.`]);
  });

  set(roots, 'akar-tak-terhingga', 'Akar tak terhingga', {
    summary: '√(n ± √(n ± …)): cari 2 angka berurutan yang dikali = n (+ besar, − kecil)',
    rumus: `n = k(k + 1) ⇒ tanda + hasil k + 1 · tanda − hasil k`,
    trikInti: 'Jangan bingung dengan titik-titik tak terhingga! Cari dua angka berurutan yang hasil kalinya n. Jika tandanya +, ambil yang besar; jika tandanya −, ambil yang kecil. Contoh: √(20 − √(20 − …)) (4 × 5, tanda −) = 4.',
    jebakan: 'Salah memilih angka besar saat tandanya kurang (−), atau mencari dua faktor yang tidak berurutan.'
  }, i => {
    const k = 2 + Math.floor(i / 2);
    const isPlus = i % 2 === 0;
    const n = k * (k + 1);
    const sign = isPlus ? '+' : '−';
    const answer = isPlus ? k + 1 : k;
    const other = isPlus ? k : k + 1;
    const expr = `√(${n} ${sign} √(${n} ${sign} √(${n} ${sign} …)))`;
    const distractors = uniqueInts(answer, [other, n, answer + 2, Math.max(1, answer - 1)], 1);
    return result(`Tentukan nilai dari ${expr}.`, answer, distractors,
      [`Cari dua angka berurutan yang dikali = ${n}, yaitu ${k} dan ${k + 1}.`, `Karena tandanya ${sign}, ambil yang lebih ${isPlus ? 'besar' : 'kecil'}, yaitu ${answer}.`],
      [`Misalkan hasilnya x > 0, maka x = √(${n} ${sign} x) ⇒ x² ${isPlus ? '−' : '+'} x − ${n} = 0.`, `Faktorkan menjadi (x − ${answer})(x + ${other}) = 0. Karena nilai akar selalu positif, diperoleh x = ${answer}.`],
      [`Pola di dalam akar mengulang dirinya sendiri tanpa ujung.`, `Mengganti bagian yang berulang dengan x membuat soal berubah menjadi persamaan sederhana dengan dua faktor berurutan ${k} × ${k + 1} = ${n}.`]);
  });

  set(roots, 'rumah-akar', 'Memasukkan angka ke dalam akar (P vs Q)', {
    summary: 'Masukkan angka luar ke dalam akar dengan dikuadratkan: a√b = √(a² × b)',
    rumus: `a√b = √(a² × b) · bandingkan isi akar saat kedua nilai positif`,
    trikInti: 'Agar mudah dibandingkan tanpa kalkulator, masukkan angka di luar akar ke dalam tanda akar dengan cara dikuadratkan, lalu bandingkan langsung angkanya. Contoh: 5√6 vs 6 → √(25 × 6) vs √36 → √150 > √36.',
    jebakan: 'Lupa mengkuadratkan angka luar saat dimasukkan ke dalam akar (mengira 5√6 = √30).'
  }, i => {
    const opts = ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'];
    const cases = [
      ['5√6', '6', 150, 36, 0],
      ['4√3', '7', 48, 49, 1],
      ['3√5', '6', 45, 36, 0],
      ['6√2', '2√18', 72, 72, 2],
      ['5√2', '8', 50, 64, 1],
      ['7', '3√6', 49, 54, 1],
      ['4√5', '9', 80, 81, 1],
      ['3√8', '6√2', 72, 72, 2],
      ['5√3', '8', 75, 64, 0],
      ['10', '4√6', 100, 96, 0],
      ['2√11', '7', 44, 49, 1],
      ['3√7', '8', 63, 64, 1],
      ['6√3', '10', 108, 100, 0],
      ['4√7', '11', 112, 121, 1],
      ['5√5', '11', 125, 121, 0],
      ['4√12', '8√3', 192, 192, 2]
    ];
    const [pText, qText, pIn, qIn, ansIdx] = cases[i];
    const cmp = pIn === qIn ? '=' : pIn > qIn ? '>' : '<';
    const explainSide = (txt, inside) => txt.includes('√')
      ? `${txt} = √(${txt.split('√')[0]}² × ${txt.split('√')[1]}) = √${inside}`
      : `${txt} = √${inside}`;
    return result(`Diketahui P = ${pText} dan Q = ${qText}. Manakah hubungan yang benar antara P dan Q?`,
      opts[ansIdx], opts.filter((_, idx) => idx !== ansIdx),
      [`Masukkan angka luar ke dalam akar (dikuadratkan): P = ${explainSide(pText, pIn)} dan Q = ${explainSide(qText, qIn)}.`, `Bandingkan isi akarnya: √${pIn} ${cmp} √${qIn}, jadi ${opts[ansIdx]}.`],
      [`Gunakan aturan a√b = √(a² × b) untuk a, b > 0, sehingga P² = ${pIn} dan Q² = ${qIn}.`, `Karena ${pIn} ${cmp} ${qIn} dan keduanya positif, maka ${opts[ansIdx]}.`],
      [`Sulit menebak nilai desimal akar di luar kepala.`, `Mengubah keduanya ke bentuk satu akar utuh membuat kita cukup membandingkan dua bilangan bulat biasa: ${pIn} dan ${qIn}.`]);
  });

  set(roots, 'pangkat-sekutu', 'Penjumlahan dan pembagian pangkat kembar', {
    summary: 'Suku kembar dijumlahkan → hitung berapa buah lalu kali; dibagi → kurangi pangkat',
    rumus: `aⁿ + aⁿ + … (a kali) = a¹ × aⁿ = aⁿ⁺¹ · aⁿ − aⁿ⁻² = aⁿ⁻²(a² − 1)`,
    trikInti: 'Jika angka berpangkat kembar dijumlahkan, hitung ada berapa buah lalu ubah jadi perkalian (basis sama: kali = pangkat ditambah, bagi = pangkat dikurangi). Contoh: (3⁵⁰ + 3⁵⁰ + 3⁵⁰) ÷ 3⁴⁸ = (3¹ × 3⁵⁰) ÷ 3⁴⁸ = 3⁵¹ ÷ 3⁴⁸ = 3³ = 27. Bila selisih pangkatnya berbeda, tarik pangkat terkecil keluar kurung.',
    jebakan: 'Mengira 3⁵⁰ + 3⁵⁰ + 3⁵⁰ = 9⁵⁰ atau mengurangkan pangkat saat operasi pengurangan (a²⁰²⁵ − a²⁰²³ ≠ a²).'
  }, i => {
    const b = 2 + (i % 3), n = 2020 + i, isMinus = i % 2 === 0;
    const x = isMinus ? n - 2 : n - 1;
    const numExpr = isMinus ? `${b}${sup(n)} − ${b}${sup(n - 2)}` : `${b}${sup(n)} + ${b}${sup(n - 1)}`;
    const denVal = isMinus ? b * b - 1 : b + 1;
    const inner = isMinus ? `${b}² − 1` : `${b} + 1`;
    const distractors = uniqueInts(x, [x - 1, x + 1, x + 2, isMinus ? 2 : 1], 1);
    return result(`Jika ${frac(numExpr, denVal)} = ${b}ˣ, tentukan nilai x.`, x, distractors,
      [`Keluarkan pangkat terkecil ${b}${sup(x)}: pembilang menjadi ${b}${sup(x)} × (${inner}) = ${b}${sup(x)} × ${denVal}.`, `Coret ${denVal} dengan penyebut sehingga tersisa ${b}${sup(x)} = ${b}ˣ, jadi x = ${x}.`],
      [`Faktorkan suku eksponen: ${numExpr} = ${b}${sup(x)}(${inner}).`, `Substitusi (${inner}) = ${denVal}, lalu bagi dengan ${denVal} untuk memperoleh ${b}ˣ = ${b}${sup(x)} ⇒ x = ${x}.`],
      [`Pada penjumlahan atau pengurangan bilangan berpangkat, pangkatnya tidak boleh langsung dikurang.`, `Mengeluarkan ${b}${sup(x)} mengubah selisih/jumlah raksasa menjadi kelipatan bulat dari ${denVal} yang persis habis dibagi penyebut.`]);
  });

  set(roots, 'persamaan-eksponen', 'Persamaan eksponen dengan menyamakan basis', {
    summary: 'Ubah 4=2², 8=2³, 9=3², 27=3³ agar kedua ruas memiliki basis prima sama',
    rumus: `(b²)ᵘ = (b³)ᵛ ⇒ 2u = 3v`,
    trikInti: 'Turunkan kedua bilangan pokok menjadi pangkat dari basis prima yang sama (2 atau 3), lalu samakan langsung pangkat kiri dan kanan.',
    jebakan: 'Lupa mengalikan pangkat lama dengan pangkat baru pada bentuk (b²)ˣ⁺ᵃ.'
  }, i => {
    const b = i % 2 === 0 ? 2 : 3;
    const b2 = b * b, b3 = b * b * b;
    const m = 2 * (2 + Math.floor(i / 2));
    const a = 1 + (i % 5);
    const x = (3 * m) / 2 - a;
    const distractors = uniqueInts(x, [x + a, x - 1, x + 2, m - a], 1);
    return result(`Jika ${b2}ˣ⁺${sup(a)} = ${b3}${sup(m)}, tentukan nilai x.`, x, distractors,
      [`Samakan basis ke ${b}: ${b2} = ${b}² dan ${b3} = ${b}³, sehingga pangkat menjadi 2(x + ${a}) = 3 × ${m} = ${3 * m}.`, `Bagi 2: x + ${a} = ${(3 * m) / 2}, maka x = ${x}.`],
      [`Gunakan (bᵐ)ⁿ = bᵐⁿ: ${b}²ˣ⁺${sup(2 * a)} = ${b}${sup(3 * m)}.`, `Samakan eksponennya: 2x + ${2 * a} = ${3 * m} ⇒ 2x = ${2 * x} ⇒ x = ${x}.`],
      [`Setiap langkah pangkat di ${b3} setara satu setengah langkah di ${b2}.`, `${m} langkah di ${b3} menyamai ${(3 * m) / 2} langkah di ${b2}; kurangi pergeseran +${a} untuk mendapat x = ${x}.`]);
  });

  /* ========================================================================
     4. ALJABAR HITUNG CEPAT (7 set)
     ======================================================================== */
  const algebra = 'Aljabar hitung cepat';
  set(algebra, 'selisih-kuadrat-besar', 'Selisih kuadrat dua bilangan besar', {
    summary: 'a² − b² = (a + b)(a − b) · tidak perlu dikuadratkan satu per satu',
    rumus: `a² − b² = (a + b)(a − b)`,
    trikInti: 'Tidak perlu menghitung kuadratnya satu per satu. Cukup kalikan hasil jumlah dengan hasil selisihnya. Contoh: 120² − 119² = (120 + 119)(120 − 119) = 239 × 1 = 239.',
    jebakan: 'Mengira a² − b² = (a − b)².'
  }, i => {
    const a = 1016 + 14 * i, d = 9 + i, b = a - d, sum = a + b, answer = sum * d;
    return result(`Cari ${integer(a)}² − ${integer(b)}².`, answer,
      [sum, d * d, answer + sum, answer - sum],
      [`Jangan kuadratkan dua bilangan besar. Catat jumlahnya ${integer(sum)} dan selisihnya ${d}.`, `Hasilnya ${integer(sum)} × ${d} = ${integer(answer)}.`],
      [`Gunakan a² − b² = (a + b)(a − b).`, `Substitusikan: (${integer(a)} + ${integer(b)})(${integer(a)} − ${integer(b)}) = ${integer(answer)}.`],
      [`Jika persegi besar dipotong persegi kecil, sisa bentuk L dapat dipisah menjadi dua lajur dengan lebar ${d}.`, `Satukan kedua lajur sehingga panjangnya ${integer(a)} + ${integer(b)} dan lebar ${d}. Luas sisanya ${integer(answer)}.`]);
  });

  set(algebra, 'cari-a', 'Temukan a dari jumlah dan selisih kuadrat', {
    summary: 'Dari (a+b) dan (a²−b²), bagi dulu untuk dapat (a−b), lalu ½((a+b)+(a−b))',
    rumus: `a − b = (a² − b²) ÷ (a + b) · a = ((a + b) + (a − b)) ÷ 2`,
    trikInti: 'Bagi nilai selisih kuadrat dengan jumlahnya untuk langsung memperoleh (a − b), lalu rata-ratakan dengan (a + b).',
    jebakan: 'Lupa membagi 2 saat menjumlahkan (a + b) + (a − b) = 2a.'
  }, i => {
    const a = 37 + i, b = 14 + i % 7, sum = a + b, d = a - b, product = sum * d;
    return result(`Diketahui a + b = ${sum} dan a² − b² = ${integer(product)}. Tentukan a.`, a,
      [b, d, sum, a + 1],
      [`Bagi ${integer(product)} dengan ${sum} untuk mendapatkan selisih ${d}.`, `Bilangan yang lebih besar adalah separuh dari jumlah ditambah selisih: (${sum} + ${d}) ÷ 2 = ${a}.`],
      [`Faktorkan a² − b² = (a+b)(a−b), sehingga a−b = ${frac(product, sum)} = ${d}.`, `Jumlahkan persamaan a+b=${sum} dan a−b=${d} untuk mendapat 2a=${2 * a}, jadi a=${a}.`],
      [`Dua bilangan berjumlah ${sum}. Bayangkan dipisah sama rata terlebih dahulu, masing-masing ${frac(sum, 2)}.`, `Agar salah satunya lebih besar ${d}, pindahkan setengah selisih dari bagian kecil ke bagian besar. Bagian besar menjadi ${a}.`]);
  });

  set(algebra, 'titik-tengah', 'Angka kembar selisih 1 & titik tengah sama', {
    summary: 'n² − (n−1)(n+1) = 1 · dibalik jadi −1 · umum: (n−a)(n+a) − (n−b)(n+b) = b² − a²',
    rumus: `n² − (n − 1)(n + 1) = 1 · (n − 1)(n + 1) − n² = −1`,
    trikInti: 'Jika angka tengah dikuadratkan lalu dikurangi hasil kali angka kiri dan kanannya (selisih 1), hasilnya selalu 1 (jika posisinya dibalik hasilnya −1). Contoh: 2027² − (2026 × 2028) = 1. Untuk jarak a dan b berbeda, cukup hitung b² − a².',
    jebakan: 'Terbalik urutan tanda sehingga salah positif/negatif.'
  }, i => {
    const n = 270 + 17 * i, a = 8 + i, b = 3 + i % 4, answer = b * b - a * a;
    return result(`Tentukan (${n - a} × ${n + a}) − (${n - b} × ${n + b}).`, answer,
      [-answer, answer - 1, answer + 1, a - b],
      [`Kedua pasangan berpusat di ${n}. Coret ${n}² yang sama di kedua hasil kali.`, `Yang tersisa ${b}² − ${a}² = ${answer}.`],
      [`Gunakan (n−t)(n+t)=n²−t².`, `Kurangkan (${n}² − ${a}²) dengan (${n}² − ${b}²). Hasilnya ${b}² − ${a}² = ${answer}.`],
      [`Kedua hasil kali berawal dari persegi tengah yang sama. Produk pertama kehilangan persegi sisi ${a}, produk kedua kehilangan persegi sisi ${b}.`, `Yang pertama berkurang lebih banyak karena ${a} > ${b}. Selisih luas yang tersisa ${answer}.`]);
  });

  set(algebra, 'persamaan-pecahan', 'Persamaan pecahan dengan dua koefisien', {
    summary: 'Samakan penyebut pakai KPK koefisien (2d dan 3d → 6d)',
    rumus: `${frac('x', '2d')} − ${frac('x', '3d')} = k ⇒ ${frac('x', '6d')} = k ⇒ x = 6dk`,
    trikInti: 'Setarakan penyebut kedua pecahan ke 6d sehingga selisihnya langsung 1 bagian per 6d; tinggal kalikan 6d × k.',
    jebakan: 'Mengurangkan penyebut langsung (2d − 3d) alih-alih menyamakan penyebut.'
  }, i => {
    const d = 7 + i, k = 5 + i % 6, x = 6 * d * k;
    return result(`Nilai x yang memenuhi ${frac('x', 2 * d)} − ${frac('x', 3 * d)} = ${k} adalah …`, x,
      [2 * d * k, 3 * d * k, 5 * d * k, 12 * d * k],
      [`Bayangkan penyebut bersama ${6 * d}. Pecahan pertama berbobot tiga dan yang kedua dua.`, `Selisih bobot hanya satu, jadi ${frac('x', 6 * d)} = ${k}. Maka x = ${integer(x)}.`],
      [`Kalikan kedua ruas dengan KPK ${2 * d} dan ${3 * d}, yaitu ${6 * d}.`, `Diperoleh 3x − 2x = ${6 * d} × ${k}. Jadi x adalah ${integer(x)}.`],
      [`Seandainya total x dibagi menjadi ${6 * d} bagian sama, suku pertama mengambil tiga bagian dan suku kedua dua bagian. Selisihnya satu bagian.`, `Karena satu bagian bernilai ${k}, keseluruhan ${6 * d} bagian bernilai ${integer(x)}.`]);
  });

  set(algebra, 'kuadrat-sempurna', 'Pola kuadrat sempurna a² ± 2ab + b²', {
    summary: 'Gabungkan a² ± 2ab + b² menjadi (a ± b)² agar jadi puluhan/ratusan bulat',
    rumus: `a² + 2ab + b² = (a + b)² · a² − 2ab + b² = (a − b)²`,
    trikInti: 'Saat melihat dua kuadrat ditambah atau dikurangi 2 kali hasil keduanya, jangan dihitung satu per satu! Gabungkan menjadi (a+b)² atau (a−b)² yang hasilnya bilangan bulat.',
    jebakan: 'Lupa bahwa tanda tengah (−2ab) menghasilkan (a − b)², bukan (a + b)².'
  }, i => {
    const isPlus = i % 2 === 0;
    let a, b, base, answer;
    if (isPlus) {
      base = 100 * (1 + (i % 3));
      b = 7 + i * 2;
      a = base - b;
      answer = base * base;
    } else {
      base = 50 * (1 + (i % 4));
      b = 12 + i;
      a = base + b;
      answer = base * base;
    }
    const sign = isPlus ? '+' : '−';
    const opp = (isPlus ? a - b : a + b) ** 2;
    const distractors = uniqueInts(answer, [opp, a * a + b * b, answer + base, Math.max(100, answer - 2 * a * b)], 100);
    return result(`Hitung ${a}² ${sign} 2 × ${a} × ${b} + ${b}².`, answer, distractors,
      [`Kenali pola kuadrat sempurna dengan a = ${a} dan b = ${b}. Gabungkan langsung menjadi (${a} ${sign} ${b})².`, `Karena ${a} ${sign} ${b} = ${base}, hasilnya ${base}² = ${integer(answer)}.`],
      [`Gunakan identitas aljabar a² ${sign} 2ab + b² = (a ${sign} b)².`, `Substitusikan nilai: (${a} ${sign} ${b})² = ${base}² = ${integer(answer)}.`],
      [`${isPlus ? 'Menggabungkan persegi sisi a dan b beserta dua persegi panjang a×b membentuk satu persegi utuh bersisi a+b' : 'Persegi besar sisi a dikurangi dua lajur a×b lalu ditambah sudut ganda b² menyisakan persegi bersisi a−b'}.`, `Panjang sisinya tepat ${base}, jadi luasnya ${integer(answer)}.`]);
  });

  set(algebra, 'spldv-kilat', 'Trik SPLDV: cari x + y atau x − y langsung', {
    summary: 'Jumlahkan atau kurangkan kedua persamaan simetris tanpa mencari x dan y terpisah',
    rumus: `ax + by = p, bx + ay = q ⇒ x + y = (p + q) ÷ (a + b) · x − y = (p − q) ÷ (a − b)`,
    trikInti: 'Jika koefisien x dan y saling bertukar antar-persamaan, cukup jumlahkan (untuk x+y) atau kurangkan (untuk x−y) kedua ruas langsung!',
    jebakan: 'Mencari x dan y satu per satu lewat substitusi pecahan yang panjang dan memakan waktu.'
  }, i => {
    const c1 = 11 + i, c2 = 6 + (i % 4);
    const askSum = i % 2 === 0;
    const x = 9 + (i % 5), y = 2 + Math.floor(i / 4);
    const rhs1 = c1 * x + c2 * y, rhs2 = c2 * x + c1 * y;
    const answer = askSum ? x + y : x - y;
    const comb = askSum ? c1 + c2 : c1 - c2;
    const rhsComb = askSum ? rhs1 + rhs2 : rhs1 - rhs2;
    const distractors = uniqueInts(answer, [askSum ? x - y : x + y, x, y, answer + 2], 1);
    return result(`Diketahui ${c1}x + ${c2}y = ${rhs1} dan ${c2}x + ${c1}y = ${rhs2}. Tentukan nilai ${askSum ? 'x + y' : 'x − y'}.`, answer, distractors,
      [`${askSum ? 'Jumlahkan' : 'Kurangkan'} kedua persamaan langsung tanpa mencari x dan y terpisah.`, `Diperoleh ${comb}(${askSum ? 'x + y' : 'x − y'}) = ${rhsComb}, jadi ${askSum ? 'x + y' : 'x − y'} = ${rhsComb} ÷ ${comb} = ${answer}.`],
      [`(${c1}x + ${c2}y) ${askSum ? '+' : '−'} (${c2}x + ${c1}y) = ${rhs1} ${askSum ? '+' : '−'} ${rhs2}.`, `Faktorkan (${c1} ${askSum ? '+' : '−'} ${c2})(${askSum ? 'x + y' : 'x − y'}) = ${rhsComb}, maka hasilnya ${answer}.`],
      [`Kedua persamaan menukar bobot x dan y secara simetris. ${askSum ? 'Menjumlahkannya membuat x dan y memiliki bobot sama persis' : 'Mengurangkannya membuat selisih x dan y langsung muncul dengan bobot yang sama'}.`, `Membagi total bobot langsung menjawab yang diminta (${answer}) dalam dua baris.`]);
  });

  set(algebra, 'perbandingan-p-q-cepat', 'Perbandingan kuantitatif P vs Q hitung cepat', {
    extraQuestions: 4,
    summary: 'Bandingkan selisih atau satuan. Uji dua nilai yang sah saat hubungan belum pasti.',
    rumus: `a%×b = b%×a · (n−1)(n+1) = n²−1 · a ÷ ${frac(1, 'k')} = ak`,
    trikInti: 'Kurangi suku yang sama dari P dan Q atau bagi keduanya dengan faktor positif yang sama. Samakan satuan jika datanya berupa laju. Jika dua nilai variabel yang sah memberi urutan berbeda, hubungan belum bisa ditentukan.',
    jebakan: 'Membagi dengan faktor negatif tanpa membalik tanda ketaksamaan, menguadratkan bilangan yang tandanya belum diketahui, atau menyimpulkan dari satu nilai uji.'
  }, i => {
    const opts = ['P > Q', 'P < Q', 'P = Q', 'Data saling bertentangan', 'Hubungan P dan Q tidak dapat ditentukan'];
    if (i === 16) {
      return result('x adalah bilangan real tak nol. Jika P = 3x dan Q = 4x, manakah hubungan P dan Q?',
        opts[4], opts.slice(0, 4),
        ['Coba x = 1 dan x = −1. Keduanya diizinkan.', 'Hasilnya berlawanan. P < Q untuk x = 1, sedangkan P > Q untuk x = −1.'],
        ['P − Q = −x. Tandanya negatif jika x positif dan positif jika x negatif.', 'Tanda x belum diketahui, jadi hubungan P dan Q tidak dapat ditentukan.'],
        ['Untuk x positif, empat kelompok lebih besar dari tiga kelompok.', 'Untuk x negatif, empat kelompok berarti jumlah yang lebih negatif sehingga urutannya berbalik.']);
    }
    if (i === 17) {
      return result('Untuk x > 0, diketahui P = x² dan Q = x. Manakah hubungan P dan Q?',
        opts[4], opts.slice(0, 4),
        ['Coba x = ½ dan x = 2. Keduanya memenuhi x > 0.', 'Saat x = ½, P < Q. Saat x = 2, P > Q.'],
        ['P − Q = x(x − 1). Karena x positif, tanda selisih ditentukan oleh x − 1.', 'Tandanya berubah ketika x melewati 1, jadi hubungan P dan Q tidak dapat ditentukan.'],
        ['Mengalikan bilangan positif dengan faktor di bawah 1 membuatnya lebih kecil.', 'Mengalikan dengan faktor di atas 1 membuatnya lebih besar. x dapat berada di kedua sisi 1.']);
    }
    if (i >= 18) {
      const p = i === 18 ? 36 : 54, q = 48, r = i === 18 ? 7 : 9;
      const answer = i === 18 ? 'P < R < Q' : 'Q < P = R';
      const choices = ['P < R < Q', 'Q < P = R', 'R < P < Q', 'P = Q = R', 'Q < R < P'];
      return result(`Mesin P mencetak ${p} halaman dalam 6 menit, mesin Q mencetak ${q} halaman dalam 6 menit, dan mesin R mencetak ${r} halaman per menit. Urutkan laju dari yang terkecil.`,
        answer, choices.filter(option => option !== answer),
        [`Ubah R ke jumlah cetak dalam 6 menit. Hasilnya ${r} × 6 = ${r * 6} halaman.`, `Bandingkan ${p}, ${q}, dan ${r * 6} pada durasi sama. Urutannya ${answer}.`],
        ['Laju = jumlah halaman ÷ waktu.', `Laju P, Q, dan R berturut-turut ${p / 6}, ${q / 6}, dan ${r} halaman per menit. Jadi ${answer}.`],
        ['Jalankan ketiga mesin selama waktu yang sama untuk membandingkannya.', 'Mesin yang menghasilkan lebih banyak halaman memiliki laju lebih tinggi. Jumlah yang sama berarti lajunya juga sama.']);
    }
    const mode = i % 4, k = Math.floor(i / 4);
    let q, ansIdx, fast, formula, logic;
    if (mode === 0) {
      const p = 18 + k * 7, b = 50 + k * 25, c = 12 + k * 3, delta = [0, 2, -3, 0][k];
      q = `Diketahui P = ${p}% × ${b} + ${c} dan Q = ${b}% × ${p} + ${c + delta}. Manakah hubungan yang benar?`;
      ansIdx = delta === 0 ? 2 : delta > 0 ? 1 : 0;
      const cmp = delta === 0 ? '=' : delta > 0 ? '<' : '>';
      fast = [`Ingat trik tukar persen: ${p}% × ${b} persis sama dengan ${b}% × ${p}. Coret keduanya!`, `Tinggal bandingkan ${c} dengan ${c + delta}, maka ${opts[ansIdx]}.`];
      formula = [`P − Q = (${frac(p * b, 100)} + ${c}) − (${frac(b * p, 100)} + ${c + delta}) = ${-delta}.`, `Karena selisihnya ${-delta} (${cmp} 0), maka ${opts[ansIdx]}.`];
      logic = [`Dua timbangan memuat bagian persentase yang nilainya identik.`, `Pemenangnya ditentukan semata oleh bilangan tambahannya (${c} vs ${c + delta}), jadi ${opts[ansIdx]}.`];
    } else if (mode === 1) {
      const n = 201 + k * 35, t = [3, 1, 0, 4][k];
      q = `Diketahui P = ${n - 1} × ${n + 1} dan Q = ${n}² − ${t}. Manakah hubungan P dan Q?`;
      ansIdx = t === 1 ? 2 : t > 1 ? 0 : 1;
      fast = [`Ubah (${n - 1} × ${n + 1}) menjadi ${n}² − 1. Coret ${n}² di kedua sisi!`, `Tinggal bandingkan −1 dengan −${t}, sehingga ${opts[ansIdx]}.`];
      formula = [`Pakai (n − 1)(n + 1) = n² − 1, sehingga P = ${n}² − 1 dan Q = ${n}² − ${t}.`, `P − Q = ${t - 1}, maka ${opts[ansIdx]}.`];
      logic = [`Kedua nilai berangkat dari persegi ${n}². P hanya berkurang 1, sementara Q berkurang ${t}.`, `Yang berkurang lebih sedikit nilainya lebih besar (jika sama berarti P = Q), yakni ${opts[ansIdx]}.`];
    } else if (mode === 2) {
      const a = 5 + k * 2, b = 7 + k * 3, extra = [0, 4, 1, 2][k];
      q = `Diketahui P = √${a} + √${b} dan Q = √${a + b + extra}. Manakah hubungan P dan Q?`;
      ansIdx = 0; // (√a+√b)² = a+b+2√(ab) > a+b+extra since 2√35 > 11 > 4
      fast = [`Keduanya positif, kuadratkan saja! P² = ${a + b} + 2√${a * b} sedangkan Q² = ${a + b + extra}.`, `Karena 2√${a * b} > 2×${Math.floor(Math.sqrt(a * b))} = ${2 * Math.floor(Math.sqrt(a * b))} > ${extra}, pasti P > Q.`];
      formula = [`Untuk P, Q > 0 berlaku P > Q ⇔ P² > Q². Hitung P² = ${a} + ${b} + 2√${a * b}.`, `Bandingkan 2√${a * b} (≈ ${(2 * Math.sqrt(a * b)).toFixed(1).replace('.', ',')}) dengan ${extra}. Jelas P² > Q², jadi P > Q.`];
      logic = [`Kuadrat jumlah dua akar positif memuat suku silang 2√${a * b}.`, `Suku silang itu lebih besar dari tambahan ${extra} di Q², sehingga P > Q.`];
    } else {
      const m = 45 + k * 15, d = 3 + k, d2 = [d, d + 1, Math.max(2, d - 1), d][k];
      q = `Diketahui P = ${m} ÷ ${frac(1, d)} dan Q = ${m} × ${d2}. Manakah hubungan yang tepat?`;
      ansIdx = d === d2 ? 2 : d > d2 ? 0 : 1;
      fast = [`Dibagi ${frac(1, d)} sama dengan dikali ${d}, jadi P = ${m} × ${d}. Coret faktor positif ${m}.`, `Bandingkan langsung ${d} dengan ${d2}, maka ${opts[ansIdx]}.`];
      formula = [`P = ${m} × ${d} = ${m * d} dan Q = ${m} × ${d2} = ${m * d2}.`, `Karena ${m * d} ${d === d2 ? '=' : d > d2 ? '>' : '<'} ${m * d2}, diperoleh ${opts[ansIdx]}.`];
      logic = [`Membagi ${m} dengan seper-${d} berarti menanyakan ada berapa potongan berukuran 1/${d} di dalam ${m}, yaitu ${d} kali lipat.`, `Nilai itu langsung bisa dibandingkan terhadap pengali ${d2} tanpa menghitung penuh.`];
    }
    return result(q, opts[ansIdx], opts.filter((_, j) => j !== ansIdx), fast, formula, logic);
  });

  set(algebra, 'deret-pasangan', 'Deret penjumlahan berpasangan', {
    summary: 'Hitung hasil 1 pasangan lalu kali jumlah pasang (angka terakhir ÷ 2)',
    rumus: `(1 − 2) + (3 − 4) + … + ((2p − 1) − 2p) = p × (−1) = −p`,
    trikInti: 'Jangan jumlahkan satu per satu dari depan sampai belakang! Hitung hasil satu pasangan kurung, lalu kalikan dengan banyaknya pasangan (angka terakhir ÷ 2). Contoh: (1 − 2) + (3 − 4) + … + (99 − 100) = 50 pasang × (−1) = −50.',
    jebakan: 'Mengalikan isi satu pasang dengan angka terakhir (100), bukan jumlah pasangnya (50), atau salah tanda plus/minus.'
  }, i => {
    const p = 20 + 5 * i;
    const last = 2 * p;
    const flipped = i % 2 === 1;
    const answer = flipped ? p : -p;
    const expr = flipped
      ? `(2 − 1) + (4 − 3) + … + (${last} − ${last - 1})`
      : `(1 − 2) + (3 − 4) + … + (${last - 1} − ${last})`;
    const pairVal = flipped ? 1 : -1;
    const distractors = uniqueInts(answer, [-answer, flipped ? last : -last, answer + 1, answer - 1], 2);
    return result(`Tentukan hasil dari ${expr}.`, answer, distractors,
      [`Hitung satu pasangan: ${flipped ? '2 − 1 = +1' : '1 − 2 = −1'}. Banyaknya pasangan = ${last} ÷ 2 = ${p} pasang.`, `Kalikan: ${p} × (${flipped ? '+1' : '−1'}) = ${answer}.`],
      [`Ada ${last} bilangan berurutan yang dibagi menjadi ${last} ÷ 2 = ${p} pasangan bernilai sama (${flipped ? '+1' : '−1'}).`, `Jumlah total = ${p} × (${pairVal}) = ${answer}.`],
      [`Setiap pasangan dua angka menghasilkan selisih yang persis sama.`, `Karena dua angka digabung menjadi satu pasang, banyaknya pasangan cukup separuh dari angka terakhir (${last} ÷ 2 = ${p}).`]);
  });

  /* ========================================================================
     5. PERSEN, DISKON & ARITMATIKA SOSIAL (4 set × 16 = 64 soal)
     ======================================================================== */
  const social = 'Persen, diskon & aritmatika sosial';
  set(social, 'tukar-persen', 'Trik tukar persen (a% × b = b% × a)', {
    summary: 'a% dari b = b% dari a · balik letak persennya agar jadi 50%, 25%, 20%, atau 75%',
    rumus: `a% × b = b% × a`,
    trikInti: 'Jika persentase angkanya jelek (misal 28% × 50), tukar posisinya menjadi 50% × 28 = separuh dari 28 = 14!',
    jebakan: 'Mengalikan manual 28 × 50 lalu membagi 100 atau bingung dengan angka puluhan ganjil.'
  }, i => {
    const p1 = 14 + 4 * (i % 5);
    const p2 = 12 + 4 * Math.floor(i / 4) + (i % 4) * 4;
    const b1 = i % 2 === 0 ? 50 : 25;
    const b2 = i % 3 === 0 ? 75 : 20;
    const p2Clean = b2 === 75 ? (4 * (3 + (i % 6))) : (5 * (3 + (i % 6)));
    const v1 = (p1 * b1) / 100, v2 = (p2Clean * b2) / 100, answer = v1 + v2;
    const p1Label = b1 === 50 ? '50%' : '25%';
    const p2Label = b2 === 75 ? '75%' : '20%';
    const distractors = uniqueInts(answer, [answer + 5, answer - 5, v1 * 2 + v2, Math.max(1, answer - 2)], 1);
    return result(`Hitung (${p1}% × ${b1}) + (${p2Clean}% × ${b2}).`, answer, distractors,
      [`Tukar posisi persennya: ${p1}% × ${b1} = ${p1Label} × ${p1} = ${v1}, dan ${p2Clean}% × ${b2} = ${p2Label} × ${p2Clean} = ${v2}.`, `Jumlahkan kedua nilai: ${v1} + ${v2} = ${answer}.`],
      [`Karena (a/100)×b = a×(b/100), diperoleh (${b1}/100)×${p1} + (${b2}/100)×${p2Clean}.`, `Hitung ${v1} + ${v2} = ${answer}.`],
      [`Perkalian bersifat komutatif (dapat dibolak-balik), sedangkan tanda % hanya berarti dibagi 100.`, `Memindahkan “per seratus” ke bilangan 50, 25, 75, atau 20 langsung mengubahnya menjadi pecahan sederhana (½, ¼, ¾, ⅕).`]);
  });

  set(social, 'persen-bertingkat', 'Diskon ganda & perubahan persen bertingkat', {
    summary: 'Perubahan berturut tidak dijumlah langsung: pakai a + b + (a×b)/100 atau kali faktor',
    rumus: `Perubahan total = a + b + ${frac('ab', 100)}% · Diskon tunggal = d₁ + d₂ − ${frac('d₁d₂', 100)}%`,
    trikInti: 'Diskon 30% + 20% BUKAN 50%, melainkan 30 + 20 − (30×20)/100 = 44%. Naik p% lalu turun p% selalu berakhir turun (p²/100)%.',
    jebakan: 'Menjumlahkan atau mengurangkan angka persen secara mentah (mengira naik 20% lalu turun 20% = impas 0%).'
  }, i => {
    const isPrice = i % 2 === 0;
    if (isPrice) {
      const pairs = [[20, 10], [20, 25], [30, 20], [10, 20], [25, 20], [40, 25], [50, 20], [20, 30]];
      const [d1, d2] = pairs[Math.floor(i / 2)];
      const base = 100000 * (2 + Math.floor(i / 2));
      const eq = d1 + d2 - (d1 * d2) / 100;
      const finalPrice = (base * (100 - eq)) / 100;
      const wrongSum = (base * (100 - d1 - d2)) / 100;
      const distractors = uniqueInts(finalPrice, [wrongSum, finalPrice + 10000, finalPrice - 10000, (base * (100 - d1)) / 100], 5000);
      return result(`Barang seharga Rp${integer(base)} mendapat diskon ${d1}% lalu diskon tambahan ${d2}%. Berapa harga akhirnya (dalam rupiah)?`, finalPrice, distractors,
        [`Hitung faktor bayar langsung: ${String((100 - d1) / 100).replace('.', ',')} × ${String((100 - d2) / 100).replace('.', ',')} = ${String((100 - eq) / 100).replace('.', ',')} (diskon tunggal ${String(eq).replace('.', ',')}%).`, `Kalikan Rp${integer(base)} × ${String((100 - eq) / 100).replace('.', ',')} = Rp${integer(finalPrice)}.`],
        [`Harga akhir = Harga awal × (1 − ${d1}/100) × (1 − ${d2}/100).`, `Substitusikan nilai: ${integer(base)} × ${String(1 - d1 / 100).replace('.', ',')} × ${String(1 - d2 / 100).replace('.', ',')} = ${integer(finalPrice)}.`],
        [`Diskon kedua (${d2}%) dihitung dari harga yang SUDAH terpotong ${d1}%, bukan dari harga awal.`, `Karena basisnya lebih kecil, potongan keduanya lebih kecil sehingga harga akhirnya lebih tinggi daripada diskon ${d1 + d2}%.`]);
    }
    const pairs = [[10, 10], [20, 20], [30, 30], [40, 40], [20, 10], [30, 20], [50, 20], [40, 10]];
    const [u, d] = pairs[Math.floor(i / 2)];
    const net = u - d - (u * d) / 100; // negative means turun
    const label = net === 0 ? 'Tetap (0%)' : net < 0 ? `Turun ${Math.abs(net)}%` : `Naik ${net}%`;
    const cands = [
      `Turun ${Math.abs(net) + 2}%`,
      `Naik ${Math.abs(net) || 4}%`,
      `Turun ${Math.abs(net) + 4}%`,
      u === d ? 'Tetap (0%)' : `Naik ${u - d}%`,
      `Turun ${Math.abs(net) + 1}%`
    ].filter(x => x !== label);
    const distractors = uniqueFour(label, cands, k => `Turun ${Math.abs(net) + 5 + k}%`);
    return result(`Harga barang naik ${u}%, kemudian turun ${d}% dari harga barunya. Dibanding harga awal, perubahan bersihnya ialah …`, label, distractors,
      [`Pakai rumus kilat a + b + (ab)/100 dengan naik (+) dan turun (−): ${u} − ${d} + (${u}×(−${d}))/100 = ${String(net).replace('.', ',')}%.`, `Jadi hasilnya ${label}.`],
      [`Faktor total = (1 + ${String(u / 100).replace('.', ',')}) × (1 − ${String(d / 100).replace('.', ',')}) = ${String(((100 + u) * (100 - d)) / 10000).replace('.', ',')}.`, `Selisih terhadap 1 adalah ${String(net).replace('.', ',')}% → ${label}.`],
      [`Saat turun ${d}%, potongan tersebut dikenakan pada angka yang sudah lebih besar karena naik ${u}% sebelumnya.`, `Potongan dari dasar yang lebih besar menarik nilai akhir ke bawah daripada sekadar selisih ${u} − ${d}.`]);
  });

  set(social, 'persen-terbalik', 'Cari harga awal sebelum diskon atau untung', {
    summary: 'Awal = Akhir ÷ faktor pengali (jangan dikali balik dengan persennya!)',
    rumus: `Awal = Akhir ÷ (1 − d%) · Modal = Jual ÷ (1 + u%)`,
    trikInti: 'Setelah diskon 20%, sisa bayarnya 80% (= 4/5). Untuk balik ke harga awal, cukup bagi 4 lalu kali 5!',
    jebakan: 'Mengalikan harga setelah diskon 25% dengan 1,25 (125%); seharusnya dibagi 0,75 (= × 4/3).'
  }, i => {
    const isDisc = i % 2 === 0;
    const rateList = isDisc ? [[20, 4, 5], [25, 3, 4], [40, 3, 5], [10, 9, 10]] : [[20, 6, 5], [25, 5, 4], [50, 3, 2], [10, 11, 10]];
    const [pct, num, den] = rateList[Math.floor(i / 2) % 4];
    const mult = 40000 * (2 + Math.floor(i / 2));
    const awal = den * mult, akhir = num * mult;
    const wrongNaive = Math.round(isDisc ? akhir * (1 + pct / 100) : akhir * (1 - pct / 100));
    const distractors = uniqueInts(awal, [wrongNaive, awal + mult, awal - mult, awal + 2 * mult], 10000);
    if (isDisc) {
      return result(`Setelah mendapat diskon ${pct}%, harga tas menjadi Rp${integer(akhir)}. Berapa harga awal sebelum diskon?`, awal, distractors,
        [`Diskon ${pct}% berarti harga bayar = ${100 - pct}% = ${frac(num, den)} dari harga awal.`, `Balik pecahannya: Awal = Rp${integer(akhir)} × ${frac(den, num)} = Rp${integer(awal)}.`],
        [`Harga akhir = Awal × (1 − ${String(pct / 100).replace('.', ',')}), maka Awal = ${integer(akhir)} ÷ ${String((100 - pct) / 100).replace('.', ',')}.`, `Diperoleh Awal = ${integer(awal)}.`],
        [`Diskon dihitung dari harga awal, bukan harga akhir. Jadi ${integer(akhir)} mewakili ${num} bagian dari total ${den} bagian.`, `Satu bagian bernilai ${integer(mult)}, sehingga seluruh ${den} bagian bernilai Rp${integer(awal)}.`]);
    }
    return result(`Pedagang menjual barang Rp${integer(akhir)} dengan keuntungan ${pct}% terhadap modal. Berapa modalnya?`, awal, distractors,
      [`Untung ${pct}% berarti harga jual = ${100 + pct}% = ${frac(num, den)} dari modal.`, `Balik pecahannya: Modal = Rp${integer(akhir)} × ${frac(den, num)} = Rp${integer(awal)}.`],
      [`Harga jual = Modal × (1 + ${String(pct / 100).replace('.', ',')}), maka Modal = ${integer(akhir)} ÷ ${String((100 + pct) / 100).replace('.', ',')}.`, `Diperoleh Modal = ${integer(awal)}.`],
      [`Harga jual memuat modal (${den} bagian) ditambah untung (${num - den} bagian), totalnya ${num} bagian.`, `Satu bagian bernilai ${integer(mult)}, jadi modal awal (${den} bagian) ialah Rp${integer(awal)}.`]);
  });

  set(social, 'bunga-untung-bruto', 'Bunga tunggal, bruto–neto & barang rusak', {
    summary: 'Bunga = M × (p%/12) × bulan · Neto = Bruto × (100%−%tara) · Jual = Target ÷ unit baik',
    rumus: `B = M × ${frac('p', 100)} × ${frac('t', 12)} · Harga/kg = ${frac('Modal × (1+u%)', 'Unit baik')}`,
    trikInti: 'Pada bunga bulanan, coret angka bulan dengan angka 12 di penyebut. Pada barang rusak, bagi target total penjualan hanya dengan jumlah barang yang masih laku.',
    jebakan: 'Lupa membagi 12 untuk bunga dalam bulan, atau membagi target jual dengan jumlah barang awal sebelum dikurangi barang rusak.'
  }, i => {
    const kind = i % 3, k = Math.floor(i / 3);
    if (kind === 0) {
      const m = 1200000 * (2 + k), p = 6 + (k % 3) * 3, t = 4 + (k % 3) * 2;
      const bunga = (m * p * t) / 1200;
      const distractors = uniqueInts(bunga, [bunga * 2, bunga + m / 100, Math.round(bunga / 2), (m * p) / 100], 10000);
      return result(`Tabungan Rp${integer(m)} mendapat bunga tunggal ${p}% per tahun. Berapa rupiah bunga selama ${t} bulan?`, bunga, distractors,
        [`Ubah ${t}/12 tahun menjadi ${frac(t, 12)} dan coret 12 dengan Rp${integer(m)} (÷ 12 = Rp${integer(m / 12)}).`, `Kalikan (${integer(m / 12)} ÷ 100) × ${p} × ${t} = Rp${integer(bunga)}.`],
        [`Bunga = Modal × (${p}/100) × (${t}/12).`, `Bunga = ${integer(m)} × ${frac(p, 100)} × ${frac(t, 12)} = Rp${integer(bunga)}.`],
        [`Bunga ${p}% per tahun artinya per bulan mendapat ${frac(p, 12)}% dari tabungan.`, `Selama ${t} bulan, akumulasinya tinggal dikalikan ${t}, menghasilkan Rp${integer(bunga)}.`]);
    }
    if (kind === 1) {
      const bruto = 40 + k * 20, taraPct = 2 + (k % 4);
      const neto = (bruto * (100 - taraPct)) / 100;
      const taraKg = (bruto * taraPct) / 100;
      const distractors = uniqueInts(neto, [bruto + taraKg, taraKg, bruto - taraPct, neto + 2], 1);
      return result(`Sekarung beras memiliki bruto ${bruto} kg dan tara ${taraPct}%. Berapa kg netonya?`, neto, distractors,
        [`Hitung tara: ${taraPct}% × ${bruto} = ${integer(taraKg)} kg.`, `Neto = ${bruto} − ${integer(taraKg)} = ${integer(neto)} kg.`],
        [`Neto = Bruto × (100% − %Tara) = ${bruto} × ${100 - taraPct}%.`, `Hasilnya ${integer(neto)} kg.`],
        [`Bruto adalah berat kotor (isi + karung). Berat karungnya ${integer(taraKg)} kg, sehingga berat bersihnya ${integer(neto)} kg.`, `Tara ${taraPct}% dihitung dari berat bruto ${bruto} kg.`]);
    }
    const qty = 50 + k * 10, bad = 10 + k * 2, good = qty - bad;
    const price = 8000, modal = qty * price, u = 20;
    const target = (modal * (100 + u)) / 100;
    // Pick qty/bad so target/good is clean! Let's ensure clean division:
    const goodClean = 40, qtyClean = 50 + k * 5, badClean = qtyClean - goodClean;
    const modalC = qtyClean * 8000, targetC = (modalC * 120) / 100, perKg = targetC / goodClean;
    const distractors = uniqueInts(perKg, [Math.round(targetC / qtyClean), price * 1.2, perKg + 1000, perKg - 1000], 500);
    return result(`Pedagang membeli ${qtyClean} kg buah @Rp${integer(price)}. Sebanyak ${badClean} kg rusak. Agar tetap untung ${u}% dari total modal, berapa harga jual per kg buah yang baik?`, perKg, distractors,
      [`Total modal = ${qtyClean} × ${integer(price)} = Rp${integer(modalC)}. Target pemasukan (+${u}%) = Rp${integer(targetC)}.`, `Bagi hanya ke ${goodClean} kg yang layak jual: ${integer(targetC)} ÷ ${goodClean} = Rp${integer(perKg)}/kg.`],
      [`Harga/kg = [Modal × (1 + ${u / 100})] ÷ (${qtyClean} − ${badClean}).`, `= ${integer(targetC)} ÷ ${goodClean} = Rp${integer(perKg)}.`],
      [`Buah yang rusak tidak menghasilkan uang sama sekali, sehingga seluruh modal plus target untung harus ditanggung oleh ${goodClean} kg buah yang tersisa.`, `Itu sebabnya harga per kg naik menjadi Rp${integer(perKg)}.`]);
  });

  /* ========================================================================
     6. KECEPATAN, KERJA, PERBANDINGAN & RATA-RATA (4 set)
     ======================================================================== */
  set(word, 'kerja-bersama-bocor', 'Kerja bersama & keran bocor (ab/(a±b))', {
    extraQuestions: 2,
    summary: 'Jumlahkan laju yang searah. Bak kosong bisa penuh jika laju isi melebihi laju bocor.',
    rumus: `Untuk laju tetap, T_bersama = ${frac('a × b', 'a + b')}. Jika a = waktu isi dan b = waktu kosong, T_penuh = ${frac('a × b', 'b − a')} hanya saat a < b.`,
    trikInti: 'Bandingkan waktu isi dan waktu kosong sebelum menghitung. Waktu yang lebih kecil menunjukkan laju yang lebih besar. Jika laju bersih 0 atau negatif, bak yang mulai kosong tidak akan penuh.',
    jebakan: 'Merata-ratakan waktu kerja atau memakai nilai mutlak selisih sehingga laju isi yang kalah cepat menghasilkan waktu penuh palsu.'
  }, i => {
    if (i >= 16) {
      const fill = 6, drain = i === 16 ? 6 : 4;
      const net = rational(drain - fill, fill * drain);
      return result(`Keran dapat mengisi bak dalam ${fill} jam. Kebocoran dapat mengosongkannya dalam ${drain} jam. Jika keduanya bekerja dengan laju tetap dan bak mula-mula kosong, kapan bak akan penuh?`,
        'Bak tidak akan penuh', [`${fill} jam`, `${fill + drain} jam`, '18 jam', '24 jam'],
        [`Bandingkan waktu isi ${fill} jam dengan waktu kosong ${drain} jam. Waktu kosong lebih singkat atau sama.`, 'Laju isi tidak mengungguli laju bocor sehingga bak tidak akan penuh.'],
        [`Laju bersih = ${frac(1, fill)} − ${frac(1, drain)} = ${display(net)} bak per jam.`, 'Waktu hingga penuh hanya ada jika laju bersih positif.'],
        ['Agar bak penuh dari kosong, air harus dapat terakumulasi dari waktu ke waktu.', i === 16 ? 'Setiap bagian yang masuk diimbangi oleh kebocoran.' : 'Lubang dapat membuang air lebih cepat daripada keran menambahkannya.']);
    }
    const togetherPairs = [[6, 3, 2], [12, 4, 3], [10, 15, 6], [12, 6, 4], [20, 5, 4], [15, 30, 10], [12, 24, 8], [18, 9, 6]];
    const leakPairs = [[4, 12, 6], [6, 12, 12], [3, 6, 6], [6, 10, 15], [8, 24, 12], [9, 18, 18], [10, 15, 30], [12, 20, 30]];
    if (i % 2 === 0) {
      const [a, b, ans] = togetherPairs[Math.floor(i / 2)];
      const distractors = uniqueInts(ans, [(a + b) / 2, a + b, Math.abs(a - b), ans + 1], 1);
      return result(`Andi menyelesaikan tugas dalam ${a} jam dan Budi dalam ${b} jam jika bekerja sendiri. Berapa jam bila keduanya bekerja bersama?`, ans, distractors,
        [`Pakai rumus kilat kerja bersama: (${a} × ${b}) ÷ (${a} + ${b}) = ${a * b} ÷ ${a + b} = ${ans} jam.`, `Cek cepat: hasilnya harus lebih singkat daripada ${Math.min(a, b)} jam.`],
        [`${frac(1, 'T')} = ${frac(1, a)} + ${frac(1, b)} = ${frac(a + b, a * b)}, sehingga T = ${frac(a * b, a + b)} = ${ans} jam.`, `Total waktu bersama ialah ${ans} jam.`],
        [`Anggap tugas terdiri dari ${a * b} bagian. Andi mengerjakan ${b} bagian/jam dan Budi ${a} bagian/jam.`, `Bersama-sama mereka menuntaskan ${a + b} bagian tiap jam, sehingga selesai dalam ${ans} jam.`]);
    }
    const [fill, drain, ans] = leakPairs[Math.floor(i / 2)];
    const distractors = uniqueInts(ans, [fill + drain, Math.round((fill * drain) / (fill + drain)), drain - fill, ans + 2], 1);
    return result(`Keran mengisi penuh bak dalam ${fill} jam, sedangkan lubang bocor mengosongkan bak penuh dalam ${drain} jam. Jika keduanya terbuka bersama dari bak kosong, berapa jam hingga bak penuh?`, ans, distractors,
      [`Ada pengisian dan pengosongan (berlawanan): kalikan lalu bagi selisihnya → (${fill} × ${drain}) ÷ (${drain} − ${fill}) = ${fill * drain} ÷ ${drain - fill} = ${ans} jam.`, `Karena keran lebih cepat dari bocor (${fill} < ${drain}), bak pasti penuh dalam ${ans} jam.`],
      [`Laju bersih = ${frac(1, fill)} − ${frac(1, drain)} = ${frac(drain - fill, fill * drain)}.`, `Waktu penuh = ${frac(fill * drain, drain - fill)} = ${ans} jam.`],
      [`Bayangkan kapasitas bak ${fill * drain} liter. Keran mengisi ${drain} L/jam tetapi bocor membuang ${fill} L/jam.`, `Air bertambah bersih ${drain - fill} L setiap jam, sehingga butuh ${ans} jam untuk penuh.`]);
  });

  set(word, 'kecepatan-papasan-pp', 'Kecepatan rata-rata PP, papasan & menyusul', {
    extraQuestions: 4,
    summary: 'Rata-rata PP = 2v₁v₂/(v₁+v₂) · Papasan = jarak/(v₁+v₂) · Menyusul = celah/(v₂−v₁)',
    rumus: `v_PP = ${frac('2v₁v₂', 'v₁ + v₂')} untuk jarak sama · t_papasan = ${frac('celah', 'v₁ + v₂')} · t_susul = ${frac('celah', 'v₂ − v₁')} untuk v₂ > v₁`,
    trikInti: 'Untuk papasan, jumlahkan laju karena keduanya saling mendekat. Untuk menyusul, pakai selisih laju. Jika waktu berangkat berbeda, hitung dulu celah saat orang kedua mulai bergerak.',
    jebakan: 'Mengambil rata-rata biasa (v₁+v₂)÷2 pada perjalanan pulang-pergi atau tetap memakai jarak awal ketika keberangkatan berbeda waktu.'
  }, i => {
    if (i >= 16) {
      const [v1, v2, delay, minutes] = [[48, 72, 0, 45], [60, 40, 0, 90], [60, 40, 30, 72], [48, 32, 15, 45]][i - 16];
      const earlyDist = v1 * delay / 60, gap = (v1 + v2) * minutes / 60;
      const distance = gap + earlyDist;
      const departure = delay ? `Bus B baru berangkat ${delay} menit kemudian.` : 'Kedua bus berangkat bersamaan.';
      return result(`Dua kota berjarak ${distance} km. Bus A dan B berangkat dari kota berbeda, menuju satu sama lain, dengan laju masing-masing ${v1} km/jam dan ${v2} km/jam. ${departure} Berapa menit setelah bus B berangkat mereka berpapasan?`,
        minutes, uniqueInts(minutes, [minutes + delay, minutes + 15, minutes - 15, Math.round(distance / Math.abs(v1 - v2) * 60)]),
        [`Saat B berangkat, A sudah menempuh ${earlyDist} km. Jarak yang tersisa ${distance} − ${earlyDist} = ${gap} km.`, `Jumlahkan laju untuk menutup celah: ${gap} ÷ ${v1 + v2} jam = ${minutes} menit.`],
        [`Jika t dalam jam sejak B berangkat, ${v1}t + ${v2}t = ${gap}.`, `t = ${frac(gap, v1 + v2)} jam. Kalikan 60 untuk mendapat ${minutes} menit.`],
        ['Kedua bus memperpendek jarak pada saat yang sama.', `Dalam 60 menit, celah berkurang ${v1 + v2} km. Untuk menghabiskan celah ${gap} km diperlukan ${minutes} menit.`]);
    }
    const ppPairs = [[40, 60, 48], [30, 60, 40], [20, 30, 24], [60, 120, 80], [45, 90, 60], [30, 70, 42], [24, 40, 30], [21, 28, 24]];
    if (i % 2 === 0) {
      const [v1, v2, ans] = ppPairs[Math.floor(i / 2)];
      const meanTrap = (v1 + v2) / 2;
      const distractors = uniqueInts(ans, [meanTrap, ans - 2, ans + 2, v2 - v1], 1);
      return result(`Mobil berangkat dari kota A ke B dengan kecepatan ${v1} km/jam, lalu pulang kembali melalui rute yang sama dengan kecepatan ${v2} km/jam. Berapa km/jam kecepatan rata-rata pulang-pergi?`, ans, distractors,
        [`Pakai rata-rata harmonik jarak sama: (2 × ${v1} × ${v2}) ÷ (${v1} + ${v2}) = ${integer(2 * v1 * v2)} ÷ ${v1 + v2} = ${ans} km/jam.`, `Jangan terjebak memilih rata-rata biasa ${meanTrap}!`],
        [`Misal jarak satu arah S. Waktu total = S/${v1} + S/${v2} = S(${v1 + v2})/(${v1 * v2}).`, `v_rata = 2S ÷ Waktu total = ${frac(`2×${v1}×${v2}`, v1 + v2)} = ${ans} km/jam.`],
        [`Perjalanan pergi yang lebih lambat memakan waktu lebih lama daripada perjalanan pulang.`, `Karena bobot waktunya lebih besar di ${v1} km/jam, rata-ratanya tertarik ke bawah ${meanTrap}, tepat di ${ans} km/jam.`]);
    }
    const idx = Math.floor(i / 2);
    const v1 = 40 + idx * 4, v2 = v1 + 10 + (idx % 2) * 5;
    const headMins = 30; // 0.5 jam
    const gapKm = v1 / 2;
    const diff = v2 - v1; // 10 or 15
    const catchHours = gapKm / diff;
    const ansMins = Math.round(catchHours * 60);
    const distractors = uniqueInts(ansMins, [ansMins + headMins, Math.max(10, ansMins - 20), ansMins + 15, Math.round((gapKm / (v1 + v2)) * 60)], 10);
    return result(`Sepeda motor A berangkat dengan laju ${v1} km/jam. Setengah jam kemudian, motor B menyusul dari titik sama pada rute yang sama dengan laju ${v2} km/jam. Berapa menit setelah B berangkat ia menyusul A?`, ansMins, distractors,
      [`Hitung keunggulan awal A: ${v1} × ½ jam = ${gapKm} km. Selisih laju B − A = ${diff} km/jam.`, `Waktu susul = ${gapKm} ÷ ${diff} jam = ${ansMins} menit.`],
      [`Jarak awal = ${v1} × 0,5 = ${gapKm} km. t = ${frac(gapKm, `${v2} − ${v1}`)} jam = ${frac(gapKm * 60, diff)} menit.`, `Diperoleh t = ${ansMins} menit.`],
      [`Setiap jam, motor B memangkas jarak ketertinggalannya sebesar ${diff} km.`, `Untuk menutup celah awal ${gapKm} km, B memerlukan ${ansMins} menit.`]);
  });

  set(word, 'perbandingan-pekerja', 'Perbandingan berbalik nilai & pekerja berhenti', {
    summary: 'Tambahan pekerja akibat berhenti h hari = (pekerja awal × h) ÷ sisa hari efektif',
    rumus: `Tambahan pekerja = ${frac('n × h', 'sisa hari efektif')}`,
    trikInti: 'Jika seluruh proyek berhenti selama h hari dan laju tiap pekerja sama, pekerjaan yang tertunda setara n × h orang-hari. Bagi dengan sisa hari efektif dan bulatkan ke atas jika jumlah pekerja harus utuh.',
    jebakan: 'Lupa mengurangi jumlah hari yang sudah berjalan DAN hari berhenti dari total target hari.'
  }, i => {
    const sisa = 5 + (i % 4), h = 2 + (i % 3), m = 1 + Math.floor(i / 4);
    const n = m * sisa, k = 3 + (i % 4), d = k + h + sisa;
    const extra = m * h, totalNeeded = n + extra;
    const distractors = uniqueInts(extra, [totalNeeded, extra + 1, Math.max(1, extra - 1), n], 1);
    return result(`Proyek ditargetkan selesai dalam ${d} hari oleh ${n} pekerja. Setelah bekerja ${k} hari, pekerjaan terhenti ${h} hari. Agar selesai tepat waktu, berapa pekerja tambahan yang dibutuhkan?`, extra, distractors,
      [`Sisa hari efektif = ${d} − ${k} − ${h} = ${sisa} hari. Beban yang tertunda = ${n} × ${h} = ${n * h} orang-hari.`, `Tambahan pekerja = ${n * h} ÷ ${sisa} = ${extra} orang.`],
      [`Sisa beban kerja = ${n} × (${d} − ${k}) = ${n * (d - k)} orang-hari. Dibagi sisa waktu ${sisa} hari memberi total pekerja = ${totalNeeded}.`, `Tambahan = ${totalNeeded} − ${n} = ${extra} pekerja.`],
      [`Selama ${h} hari libur paksa, proyek kehilangan tenaga setara ${n} orang × ${h} hari.`, `Kehilangan itu cukup ditutup dengan membagi ${n * h} ke ${sisa} hari kerja yang masih tersisa.`]);
  });

  set(word, 'rata-rata-alligasi', 'Rata-rata gabungan & trik alligasi silang', {
    summary: 'Rasio jumlah anggota nA : nB = |rata B − gabungan| : |gabungan − rata A|',
    rumus: `nA : nB = (x̄_B − x̄_gab) : (x̄_gab − x̄_A)`,
    trikInti: 'Tulis dua rata-rata kelompok di kiri dan rata-rata gabungan di tengah, lalu ambil selisih menyilang untuk langsung mendapatkan perbandingan jumlah anggotanya.',
    jebakan: 'Terbalik meletakkan rasio selisih (kelompok yang lebih dekat rata-rata gabungannya justru beranggota lebih BANYAK).'
  }, i => {
    const r1 = 1 + (i % 3), r2 = 2 + ((i + 1) % 3), k = 5 + i;
    const nA = r1 * k, nB = r2 * k, total = nA + nB;
    const step = 2 + (i % 4), a = 68 + (i % 5), m = a + r2 * step, b = m + r1 * step;
    const distractors = uniqueInts(nA, [nB, total - nA + k, nA + 2, Math.max(1, nA - 2)], 1);
    return result(`Rata-rata nilai kelas A adalah ${a} dan kelas B adalah ${b}. Jika rata-rata gabungan kedua kelas (${total} siswa seluruhnya) adalah ${m}, berapa jumlah siswa kelas A?`, nA, distractors,
      [`Pakai alligasi silang! Selisih B ke gabungan = ${b} − ${m} = ${b - m}; selisih gabungan ke A = ${m} − ${a} = ${m - a}.`, `Rasio nA : nB = ${b - m} : ${m - a} = ${r1} : ${r2}. Jadi nA = (${r1}/${r1 + r2}) × ${total} = ${nA} siswa.`],
      [`Dari persamaan ${a}·nA + ${b}·(${total} − nA) = ${m}·${total}, pindahkan suku untuk mendapat (${b - a})nA = (${b - m})×${total}.`, `Diperoleh nA = ${nA}.`],
      [`Rata-rata gabungan berfungsi sebagai titik keseimbangan jungkat-jungkit. Jarak ke B (${b - m}) dan jarak ke A (${m - a}) menentukan beban berat masing-masing sisi.`, `Karena rasio jaraknya berbalik dengan jumlah siswa, siswa A = ${nA} orang.`]);
  });

  // Gunakan varian latihan dari Pola TIU. Contoh panduan memakai varian yang berbeda.
  const patternGuides = [
    ['deret', 'Deret angka',
      'Periksa selisih per lompatan indeks, rasio, dan pola selang-seling.',
      'Selisih tetap: Uₙ = Uₙ₋₁ + d. Rasio tetap: Uₙ = r × Uₙ₋₁.',
      'Jika selisih pertama tidak tetap, hitung perubahan selisihnya. Jika operasi bergantian, pisahkan suku ganjil dan genap.',
      'Uji aturan setidaknya pada beberapa transisi, termasuk suku setelah bagian kosong jika tersedia.'],
    ['silogisme', 'Verbal',
      'Tandai kuantor dan hubungkan premis melalui istilah yang sama.',
      'Semua A adalah B dan semua B adalah C ⇒ semua A adalah C. Jika A ⇒ B, maka bukan B ⇒ bukan A.',
      'Gambar himpunan kecil atau pakai panah. Bedakan “semua”, “sebagian”, dan “tidak ada” sebelum menarik kesimpulan.',
      'Satu contoh yang memenuhi semua premis tetapi membantah kesimpulan cukup untuk menggugurkan kesimpulan itu.'],
    ['induktif', 'Verbal',
      'Cari simpulan yang paling sesuai dengan bukti dan cakupan data.',
      'Simpulan harus sesuai dengan kelompok, periode, dan variabel yang diamati.',
      'Tandai tren, perubahan, atau pola yang didukung data. Saat memperkirakan hasil selanjutnya, periksa asumsi bahwa pola bertahan.',
      'Periksa apakah opsi memperluas sampel atau menyatakan sebab tunggal padahal ada faktor lain.'],
    ['analitis', 'Verbal',
      'Mulai dari syarat pasti, lalu isi sisa kemungkinan.',
      'Urutan: A tepat sebelum B ⇒ A dan B membentuk blok AB. Jika ada k tempat di antaranya, selisih posisi = k + 1.',
      'Buat slot untuk urutan atau tabel silang untuk pembagian tugas. Masukkan batasan paling ketat terlebih dahulu.',
      'Cocokkan setiap calon jawaban dengan semua syarat dan perhatikan apa yang diminta, yaitu pasti atau hanya mungkin.'],
    ['serial', 'Figural',
      'Lacak arah, posisi, jumlah, dan warna secara terpisah.',
      'Pola tetap: perubahan setiap langkah sama. Pola selang: dua atau lebih perubahan berulang bergantian.',
      'Pilih satu ciri yang mudah dibaca, seperti arah panah atau jumlah titik, lalu periksa ciri lain untuk menyaring opsi.',
      'Pastikan aturan bekerja pada setiap panel yang tersedia. Satu pasangan gambar saja bisa mendukung beberapa pola.'],
    ['analogi', 'Figural',
      'Temukan perubahan lengkap pada pasangan pertama.',
      'A → B memberi transformasi T. Terapkan T yang sama pada C untuk memperoleh D.',
      'Bandingkan perubahan posisi, arah, bentuk, jumlah, dan warna dari A ke B. Terapkan semuanya pada C.',
      'Periksa sumbu saat mencerminkan gambar. Jika opsi cocok pada arah tetapi berbeda warna atau posisi, cek kembali aturan kedua.'],
    ['matriks', 'Figural',
      'Temukan aturan pada baris atau kolom yang lengkap.',
      'Gabungan menyimpan semua unsur. Irisan menyimpan unsur yang sama. XOR menyimpan unsur yang hanya muncul di salah satu kotak.',
      'Uji hubungan pada baris atau kolom lengkap sebelum mengisi sel kosong. Bila ada beberapa ciri, lacak masing-masing secara terpisah.',
      'Cari aturan yang menjelaskan semua baris atau kolom yang relevan sebelum memilih opsi.']
  ];

  for (const [slug, group, summary, rumus, trikInti, jebakan] of patternGuides) {
    const topic = window.MATERI.find(item => item.id === 'pola-tiu-' + slug);
    const id = 'pola-' + slug;
    const toTrik = ({ cue }, { id: sourceId, sub, q, svg, sequenceTable, options, ans, scores, patternId, studyHint, solutionSteps }) => ({
      id: 'TRIK-' + sourceId, category: 'TIU', sub, q, svg, sequenceTable, options, ans, scores, patternId, fam: studyHint.kind,
      explanation: solutionSteps.join(' '),
      trikWays: [
        [cue, solutionSteps.at(-1)],
        [...(studyHint.formula ? [studyHint.formula] : []), ...solutionSteps],
        [...solutionSteps.slice(0, -1), jebakan]
      ]
    });
    const first = topic.patterns[0];
    const questions = topic.patterns.flatMap(pattern => pattern.quiz.map(question => toTrik(pattern, question)));
    addSet(group, id, topic.title, { summary, rumus, trikInti, jebakan }, questions, toTrik(first, first.example));
  }

  window.CPNSTrikTiu = { sets };
})();
