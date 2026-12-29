(function () {
  const { add, answers, number } = window.CPNSTiuPola;
  const frac = (a,b) => `⟦${a}|${b}⟧`;
  const num = v => v.toLocaleString('id-ID');

  add('Numerik', 'berhitung', 'Berhitung · Pecahan, Pangkat, dan Akar', 'Numerik - Berhitung', [
    ['akar-bertingkat', 'Hitung akar dari bagian terdalam', 'Selesaikan akar paling dalam, gantikan nilainya, lalu hitung akar lapisan luar.', '√(a + √b): hitung √b terlebih dahulu.', i => {
      const r=5+i, b=3+i, a=r*r-b;
      return number(`Hitung nilai √(${a} + √${b*b}) − √4.`, r-2, [r,r-1,r+2,r+1],
        `Akar bagian dalam √${b*b} = ${b}, sehingga akar luar adalah √(${a} + ${b}) = √${r*r} = ${r}.`, `Pengurangannya di luar akar. Hasilnya ${r} − 2 = ${r-2}.`);
    }],
    ['bentuk-dua-akar', 'Sederhanakan √(a + 2√b)', 'Cari dua bilangan yang jumlahnya sama dengan bagian rasional dan hasil kalinya sama dengan isi akar bagian dalam.', '(√m + √n)² = m + n + 2√(mn).', i => {
      const m=2, n=[3,5,7,11,13,17,19,23,29,31,37,41,43][i];
      return answers(`Bentuk setara dari √(${m+n} + 2√${m*n}) adalah …`, `√${m} + √${n}`,
        [`√${n} − √${m}`, `√${m+n}`, `${m} + √${n}`, `√${m*n}`],
        `${m} + ${n} = ${m+n} dan ${m} × ${n} = ${m*n}.`, `Kuadrat dari √${m} + √${n} menghasilkan bentuk di dalam akar luar. Jumlahnya positif, maka itulah nilai akar utama.`);
    }],
    ['selisih-dua-akar', 'Sederhanakan √(a − 2√b)', 'Cari dua bilangan yang cocok dengan jumlah dan hasil kali. Urutkan akar yang lebih besar dahulu agar selisihnya tidak negatif.', '√(m + n − 2√(mn)) = |√m − √n|.', i => {
      const m=[5,7,11,13,17,19,23,29,31,37,41,43,47][i], n=3;
      return answers(`Bentuk setara dari √(${m+n} − 2√${m*n}) adalah …`, `√${m} − √${n}`,
        [`√${n} − √${m}`,`√${m} + √${n}`,`√${m-n}`,`√${m*n}`],
        `${m} + ${n} = ${m+n} dan ${m} × ${n} = ${m*n}.`, `Bentuk dalam akar sama dengan (√${m} − √${n})². Karena ${m} > ${n}, hasil akar utamanya √${m} − √${n}.`);
    }],
    ['radikal-sejenis', 'Gabungkan akar sejenis', 'Keluarkan faktor kuadrat sempurna dari setiap akar. Jumlahkan koefisien hanya setelah bentuk akarnya sama.', '√(k²d) = k√d untuk k ≥ 0.', i => {
      const d=[2,3,5,6,7,10,11,13,14,15,17,19,21][i], a=4+i, b=2;
      return answers(`Sederhanakan √${a*a*d} + √${b*b*d} − √${d}.`, `${a+b-1}√${d}`,
        [`${a}√${d}`,`${a+b}√${d}`,`${a+b+1}√${d}`,`√${(a*a+b*b-1)*d}`],
        `Pecah √${a*a*d} menjadi ${a}√${d}, dan √${b*b*d} menjadi ${b}√${d}.`, `Koefisiennya ${a} + ${b} − 1 = ${a+b-1}, jadi hasilnya ${a+b-1}√${d}.`);
    }],
    ['akar-tanda', 'Akar kuadrat dan nilai mutlak', 'Periksa tanda nilai sebelum menghapus pasangan akar dan pangkat dua. Akar utama selalu tidak negatif.', '√(x²) = |x|.', i => {
      const x=4+i;
      return number(`Untuk x = −${x}, berapa nilai √(x²) − x?`, 2*x, [0,x,-x,-2*x],
        `√(x²) = |x| = ${x}.`, `Mengurangkan x yang negatif berarti menambah ${x}. Hasilnya ${2*x}.`);
    }],
    ['rasionalisasi', 'Rasionalisasi dengan sekawan', 'Ubah tanda di antara dua suku penyebut. Kalikan pembilang dan penyebut dengan bentuk sekawan yang sama.', '(a − b)(a + b) = a² − b².', i => {
      const d=[2,3,5,6,7,10,11,13,14,15,17,19,21][i], k=3+i, top=k*k-d;
      return answers(`Sederhanakan ${frac(top,`${k} − √${d}`)}.`, `${k} + √${d}`,
        [`${k} − √${d}`, `${top} + √${d}`, `${k} + ${d}`, `√${top}`],
        `Kalikan pecahan dengan (${k} + √${d})/(${k} + √${d}).`, `Penyebut menjadi ${k}² − ${d} = ${top}. Faktor ${top} habis dicoret, menyisakan ${k} + √${d}.`);
    }],
    ['pangkat-sama', 'Samakan basis pada kedua ruas', 'Pecah bilangan menjadi pangkat dari basis yang sama agar hubungan eksponennya terlihat.', 'Jika a > 0 dan a ≠ 1, aᵘ = aᵛ ⇒ u = v.', i => {
      const sup = v => String(v).replace(/[0-9]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
      const b=i%2===0?2:3, x=i+2, k=2+i%3, p=x+2*k;
      return number(`Jika ${b}ˣ × (${b*b})${sup(k)} = ${b}${sup(p)}, berapa x?`, x, [x-1,x+1,p,p+2],
        `${b*b} = ${b}², jadi (${b*b})${sup(k)} = ${b}${sup(2*k)}.`, `Ruas kiri menjadi ${b}ˣ⁺${sup(2*k)}, sehingga x + ${2*k} = ${p} dan x = ${x}.`);
    }],
    ['selisih-kuadrat', 'Setarakan hasil kali lewat titik tengah', 'Cari dua faktor yang berjarak sama dari sebuah nilai tengah. Ubah hasil kalinya menjadi selisih dua kuadrat.', '(n − d)(n + d) = n² − d².', i => {
      const n=37+3*i, d=2+i;
      return number(`Hitung ${n-d} × ${n+d} − ${n}² tanpa menghitung kedua bilangan besar satu per satu.`, -d*d,
        [d*d,-d,0,2*d+1], `Faktor pertama ${n} − ${d}, faktor kedua ${n} + ${d}.`, `Hasil kali mereka ${n}² − ${d}². Setelah dikurangi ${n}², sisanya −${d*d}.`);
    }],
    ['dua-perkalian', 'Temukan faktor pada dua perkalian yang setara', 'Gunakan pembagian yang sama pada kedua ruas untuk menyisakan peubah. Bila faktor di kedua sisi saling membagi, sederhanakan sebelum mengalikan.', 'a × b = c × x ⇒ x = (a ÷ c) × b jika c ≠ 0.', i => {
      const c=7+2*i, f=2+i, b=19+2*i, a=c*f, x=f*b;
      return number(`Jika ${a} × ${b} = ${c} × x, berapa nilai x?`,x,[b,x-1,x+1,a*b],
        `Bagi kedua ruas dengan ${c}. Di kiri, ${a} ÷ ${c} = ${f}; di kanan tinggal x.`, `Sekarang x = ${f} × ${b} = ${x}.`);
    }],
    ['pecahan-campuran', 'Operasi pecahan dengan tanda kurung', 'Selesaikan tanda kurung dan perkalian sebelum penjumlahan. Untuk beda penyebut, gunakan satu penyebut bersama.', 'a/b + c/d = (ad + bc)/(bd), dengan b,d ≠ 0.', i => {
      const a=2+i, b=3+i, x=2*(b-a)+b;
      return answers(`Nilai 2 × (${frac(b,b+2)} − ${frac(a,b+2)}) + ${frac(b,b+2)} adalah …`, frac(x,b+2),
        [frac(x-1,b+2),frac(x+1,b+2),frac(x+2,b+2),frac(x+3,b+2)],
        `Selisih di dalam kurung ${frac(b-a,b+2)}. Kalikan dua menjadi ${frac(2*(b-a),b+2)}.`, `Penyebut tetap ${b+2}; jumlahkan pembilang dan peroleh ${frac(x,b+2)}.`);
    }],
    ['bagi-pecahan', 'Membagi dengan pecahan', 'Balik pecahan pembagi, ubah pembagian menjadi perkalian, lalu coret faktor yang sama.', 'a/b ÷ c/d = a/b × d/c.', i => {
      const a=3+i, b=2*a+1;
      return number(`Berapa nilai ${frac(2*a,b)} ÷ ${frac(a,b)} + ${i+1}?`, i+3,
        [i+1,i+2,i+4,i+5], `Bagian pembagian menjadi ${frac(2*a,b)} × ${frac(b,a)} = 2.`, `Tambahkan ${i+1} untuk memperoleh ${i+3}.`);
    }],
    ['desimal-berulang', 'Ubah desimal berulang ke pecahan', 'Geser koma sebanyak panjang blok berulang. Kurangkan dua bilangan yang ekor desimalnya sejajar.', 'Jika x = 0,abab…, maka 99x = ab.', i => {
      const block=[22,33,44,55,66,77,88,11,29,26,38,47,58][i];
      const divisor = [99,33,11,9,3,1].find(factor => block % factor === 0);
      const reduced = frac(block/divisor,99/divisor);
      const k = block/11;
      const distractors = i < 7 ? [frac(k,11),frac(k,10),frac(k+1,9),frac(k-1,9)]
        : [frac(block,100),frac(block,90),frac(block+1,99),frac(block-1,99)];
      return answers(`Pecahan paling sederhana untuk desimal 0,${block}${block}${block}… adalah …`, reduced,
        distractors, `Misalkan x = 0,${block}${block}…. Maka 100x = ${block},${block}${block}….`,
        `Kurangkan sehingga 99x = ${block}. Bentuk paling sederhana dari ${frac(block,99)} adalah ${reduced}.`);
    }],
    ['kpk', 'KPK untuk hitungan berimpit', 'Uraikan setiap bilangan ke faktor prima. Ambil pangkat tertinggi dari tiap prima yang muncul.', '', i => {
      const m=i+1, a=6*m, b=10*m;
      return number(`Berapakah bilangan positif terkecil yang sekaligus kelipatan ${a} dan ${b}?`,30*m,[2*m,12*m,15*m,60*m],
        `${a} = ${m} × 6 dan ${b} = ${m} × 10. Lepaskan faktor bersama ${m}.`, `KPK dari 6 dan 10 adalah 30. Kalikan kembali ${m} untuk mendapat ${30*m}.`);
    }],
    ['fpb', 'FPB untuk pembagi bersama', 'Ambil hanya faktor yang dimiliki kedua bilangan. Faktor prima muncul dengan pangkat paling kecil di antara keduanya.', '', i => {
      const g=6+2*i, a=3*g, b=5*g;
      return number(`Berapa pembagi positif terbesar yang membagi habis ${a} dan ${b}?`, g, [g/2,g+1,2*g,3*g],
        `Keduanya bisa ditulis ${g} × 3 dan ${g} × 5.`, `Karena 3 dan 5 saling prima, pembagi terbesar adalah faktor bersama ${g}.`);
    }]
  ]);

  const seq = (values, next, wrong, ...steps) => number(`Lengkapi deret angka berikut.\n${values.join(', ')}, …`, next, wrong, ...steps);
  const signed = value => value < 0 ? '−' + num(-value) : num(value);

  function tableProblem(prompt, sequenceTable, correct, distractors, ...steps) {
    const options = [...new Set(distractors)].filter(value => value !== correct).slice(0, 4);
    return { ...number(prompt, correct, options, ...steps), sequenceTable };
  }

  function arithmeticTable(indices, target, at, step) {
    const [first, second, check] = [...indices].sort((a, b) => a - b);
    const a = at(first), b = at(second);
    const jumps = target - first;
    const answer = at(target);
    const rows = indices.map(index => [index, at(index)]).concat([[target, null]]);
    return tableProblem(`Beda antarsuku tetap. Berapa nilai suku ke-${target}?`, rows, answer,
      [answer - step, answer + step, a - jumps * step, a + Math.sign(jumps) * step],
      `Urutkan menurut nomor suku. Dari suku ke-${first} ke suku ke-${second}, nilai berubah ${signed(b - a)} dalam ${second - first} lompatan. Beda per lompatan = ${signed(b - a)} ÷ ${second - first} = ${signed(step)}.`,
      `Cek suku ke-${check}: ${signed(a)} + ${check - first} × (${signed(step)}) = ${signed(at(check))}, sesuai tabel.`,
      `Dari suku ke-${first}, ${jumps < 0 ? 'mundur' : 'maju'} ${Math.abs(jumps)} lompatan. Suku ke-${target} = ${signed(a)} + (${signed(jumps)}) × (${signed(step)}) = ${signed(answer)}.`);
  }

  const tablePatterns = [
    ['tabel-indeks-lompat', 'Tabel indeks melompat dan tidak berurutan',
      'Urutkan berdasarkan indeks. Bagilah perubahan nilai dengan jarak antarindeks untuk menemukan beda per suku.',
      'd = (Uⱼ − Uᵢ) ÷ (j − i).', i => {
        const first = 4 + i, gap = 5 + i % 4, step = 9 + 2 * i;
        const second = first + gap, last = second + 9 + i % 5;
        const target = i % 2 ? second + 4 : last + 15 + i;
        const at = n => -35 - 11 * i + (n - first) * step;
        return arithmeticTable([second, last, first, last + 6], target, at, step);
      }],
    ['tabel-mundur-negatif', 'Cari suku sebelumnya sampai bernilai negatif',
      'Hitung jarak dari posisi yang diketahui ke posisi tujuan. Mundur pada barisan naik mengurangi nilai.',
      'Uₙ = Uₖ + (n − k) × d. Untuk n < k, lompatan bertanda negatif.', i => {
        const anchor = 19 + i, step = 13 + 3 * i;
        const target = 5 + i % 4;
        const at = n => 64 + 5 * i + (n - anchor) * step;
        return arithmeticTable([anchor, anchor + 2, anchor + 5, anchor + 11], target, at, step);
      }],
    ['tabel-turun-lewati-nol', 'Barisan turun yang melewati nol',
      'Pertahankan tanda beda ketika nilai turun. Hitung perubahan total dengan mengalikan beda negatif dan jarak indeks.',
      'Jika d < 0, setiap perpindahan maju mengurangi nilai sebesar |d|.', i => {
        const first = 7 + i, step = -(16 + 3 * i), target = 39 + 2 * i;
        const at = n => 144 + 4 * i + (n - first) * step;
        return arithmeticTable([first, first + 4, first + 7, first + 13], target, at, step);
      }],
    ['tabel-cari-indeks', 'Temukan nomor suku dari nilainya',
      'Cari beda per lompatan. Bagi perubahan nilai menuju target dengan beda bertanda untuk mendapat jarak indeks.',
      'n = k + (Uₙ − Uₖ) ÷ d, selama d ≠ 0.', i => {
        const first = 11 + i, gap = 4 + i % 4;
        const step = (i % 2 ? 1 : -1) * (11 + 2 * i);
        const firstValue = i % 2 ? -180 - 4 * i : 172 + 3 * i;
        const jumps = 24 + i % 7, target = first + jumps;
        const at = n => firstValue + (n - first) * step;
        const second = first + gap, last = second + 7;
        const sought = at(target);
        return tableProblem(`Beda antarsuku tetap. Nilai ${signed(sought)} berada pada suku ke berapa?`,
          [[second, at(second)], [first, firstValue], [last, at(last)], [null, sought]],
          target, [target - 1, target + 1, jumps, target - gap, target + gap],
          `Dari indeks ${first} ke ${second}, nilai berubah ${signed(at(second) - firstValue)} dalam ${gap} lompatan. Beda per lompatan adalah ${signed(step)}.`,
          `Untuk mencapai ${signed(sought)} dari ${signed(firstValue)}, perubahan nilainya ${signed(sought - firstValue)}. Bagi dengan ${signed(step)} dan peroleh ${jumps} lompatan maju.`,
          `Nomor sukunya ${first} + ${jumps} = ${target}. Cek: ${signed(firstValue)} + ${jumps} × (${signed(step)}) = ${signed(sought)}.`);
      }],
    ['tabel-ganjil-genap', 'Dua barisan ganjil dan genap dengan tanda berbeda',
      'Pisahkan baris berdasarkan paritas nomor suku. Dalam satu kelompok, perpindahan dua indeks asli dihitung sebagai satu lompatan.',
      'Beda dalam satu kelompok = perubahan nilai ÷ (jarak indeks ÷ 2).', i => {
        const odd = 15 + 2 * i, even = odd + 1;
        const oddStep = 9 + i % 7, evenStep = -(13 + i % 5);
        const oddValue = -33 + 2 * i, evenValue = 110 - 3 * i;
        const at = n => n % 2 ? oddValue + ((n - odd) / 2) * oddStep
          : evenValue + ((n - even) / 2) * evenStep;
        const target = i % 2 ? even + 26 + 2 * i : odd - 8 - 2 * (i % 3);
        const base = target % 2 ? odd : even;
        const same = base + (target % 2 ? 6 : 8), step = target % 2 ? oddStep : evenStep;
        const jumps = (target - base) / 2, answer = at(target);
        const known = [even + 8, odd, even, odd + 6, even + 16, odd + 14];
        return tableProblem(`Suku bernomor ganjil dan genap masing-masing membentuk barisan dengan beda tetap. Berapa nilai suku ke-${target}?`,
          known.map(n => [n, at(n)]).concat([[target, null]]),
          answer, [at(target + 1), at(base) + 2 * jumps * step, answer - step, answer + step, answer - 2 * step],
          `Posisi ${target} ${target % 2 ? 'ganjil' : 'genap'}. Pakai suku ke-${base} dan ke-${same} yang berada dalam kelompok yang sama.`,
          `Jaraknya ${same - base} indeks atau ${(same - base) / 2} lompatan di kelompok itu. Perubahan nilai ${signed(at(same) - at(base))}, jadi beda per lompatan ${signed(step)}.`,
          `Lompatan di kelompok yang sama = (${target} − ${base}) ÷ 2 = ${signed(jumps)}. Hasilnya ${signed(at(base))} + (${signed(jumps)}) × (${signed(step)}) = ${signed(answer)}.`);
      }],
    ['tabel-siklus-dua', 'Tambah dan kurang bergantian dengan lompatan jauh',
      'Baca dua perubahan berturut-turut. Gabungkan keduanya, hitung putaran utuh, lalu kerjakan sisa satu lompatan.',
      'Satu putaran dua lompatan mengubah nilai sebesar jumlah kedua beda bertanda.', i => {
        const anchor = 25 + 2 * i, initial = 20 - 3 * i;
        const rise = 12 + i % 7, fall = 24 + 2 * i, net = rise - fall;
        const distance = i % 2 ? -(11 + 2 * i) : 17 + 2 * i;
        const target = anchor + distance;
        const at = n => {
          const jump = n - anchor, pairs = Math.floor(jump / 2);
          return initial + pairs * net + (jump - 2 * pairs) * rise;
        };
        const pairs = Math.floor(distance / 2), edge = anchor + 2 * pairs;
        const answer = at(target);
        return tableProblem(`Dua beda bertanda berulang bergantian. Berapa nilai suku ke-${target}?`,
          [anchor + 2, anchor, anchor + 1, anchor + 6, target].map(n => [n, n === target ? null : at(n)]),
          answer, [at(edge), at(edge) - fall, at(target + 2), at(target - 2), answer + 2 * rise],
          `Dari indeks ${anchor} ke ${anchor + 1}, tambahkan ${rise}. Dari ${anchor + 1} ke ${anchor + 2}, kurangi ${fall}. Setiap pasangan maju mengubah nilai sebesar ${signed(net)}.`,
          `Dari ${anchor} ke ${edge} ada ${Math.abs(pairs)} pasangan ${pairs < 0 ? 'mundur' : 'maju'}. Nilai di indeks itu adalah ${signed(initial)} + (${signed(pairs)}) × (${signed(net)}) = ${signed(at(edge))}.`,
          `Indeks ${target} tepat satu lompatan maju dari ${edge}. Lompatan pertama pasangan menambah ${rise}, sehingga nilainya ${signed(answer)}.`);
      }],
    ['tabel-beda-kedua', 'Selisih kedua tetap dan arah hitung bisa mundur',
      'Cari dua beda pertama dari tiga suku berurutan. Lanjutkan perubahan pada deret bedanya, lalu jumlahkan beda yang dilalui.',
      'Dengan t = n − k, Uₙ = Uₖ + t × d + t(t − 1) × c ÷ 2. d adalah beda dari k ke k + 1 dan c adalah beda kedua.', i => {
        const anchor = 21 + i, initial = 44 - 7 * i;
        const delta = 5 + i % 6, accel = (i % 2 ? 1 : -1) * (4 + i % 4);
        const target = i % 2 ? anchor - (7 + i % 5) : anchor + 14 + i;
        const at = n => {
          const t = n - anchor;
          return initial + t * delta + (t * (t - 1) / 2) * accel;
        };
        const t = target - anchor, correction = (t * (t - 1) / 2) * accel;
        const answer = at(target);
        return tableProblem(`Beda antarsuku berubah dengan kenaikan atau penurunan tetap. Berapa nilai suku ke-${target}?`,
          [anchor + 4, anchor + 2, anchor, anchor + 1, target].map(n => [n, n === target ? null : at(n)]),
          answer, [at(target - 1), at(target + 1), initial + t * delta, answer + t * accel, answer - t * accel, answer - correction * 2],
          `Dari tiga indeks berurutan ${anchor}, ${anchor + 1}, dan ${anchor + 2}, beda pertamanya ${signed(delta)} dan ${signed(delta + accel)}. Perubahan bedanya c = ${signed(accel)}.`,
          `Gunakan posisi acuan ${anchor}. Jarak bertanda t = ${target} − ${anchor} = ${signed(t)}. Karena bedanya ikut berubah, jumlah perubahan adalah t × d + t(t − 1) × c ÷ 2.`,
          `Suku ke-${target} = ${signed(initial)} + (${signed(t * delta)}) + (${signed(correction)}) = ${signed(answer)}.`);
      }],
    ['tabel-siklus-tiga', 'Siklus tiga beda dengan sisa dua lompatan',
      'Temukan tiga beda bertanda dari empat indeks berurutan. Bergerak dengan putaran utuh, lalu terapkan dua beda yang masih tersisa.',
      'Satu putaran tiga lompatan mengubah nilai sebesar d₁ + d₂ + d₃.', i => {
        const anchor = 32 + i, initial = 64 - 8 * i;
        const firstStep = 10 + i % 6, secondStep = -(18 + i % 6), thirdStep = -(5 + i % 5);
        const prefix = [0, firstStep, firstStep + secondStep];
        const net = firstStep + secondStep + thirdStep;
        const cycles = i % 2 ? -(5 + i % 4) : 7 + i % 5;
        const target = anchor + 3 * cycles + 2, edge = target - 2;
        const at = n => {
          const t = n - anchor, full = Math.floor(t / 3);
          return initial + full * net + prefix[t - 3 * full];
        };
        const answer = at(target);
        return tableProblem(`Tiga beda bertanda berulang dalam urutan yang sama. Berapa nilai suku ke-${target}?`,
          [anchor + 3, anchor + 1, anchor, anchor + 2, target].map(n => [n, n === target ? null : at(n)]),
          answer, [at(edge), at(edge + 1), at(target + 3), at(target - 3), answer - thirdStep],
          `Urutkan empat indeks yang diketahui. Dari ${anchor} ke ${anchor + 3}, bedanya ${signed(firstStep)}, ${signed(secondStep)}, lalu ${signed(thirdStep)}. Total satu putaran maju adalah ${signed(net)}.`,
          `Posisi ${edge} berjarak ${Math.abs(cycles)} putaran ${cycles < 0 ? 'mundur' : 'maju'} dari ${anchor}. Nilainya ${signed(initial)} + (${signed(cycles)}) × (${signed(net)}) = ${signed(at(edge))}.`,
          `Untuk mencapai ${target}, maju dua langkah. Tambahkan ${signed(firstStep)} dan ${signed(secondStep)} pada ${signed(at(edge))}. Hasilnya ${signed(answer)}.`);
      }]
  ].map(pattern => [...pattern, 'Numerik - Deret Angka · Tabel', 6]);

  const basicSequences = [
    ['beda', 'Selisih tetap dengan suku kosong', 'Pakai dua suku berdekatan untuk mencari selisih. Periksa hasil dengan suku setelah titik kosong.', 'Uₙ = Uₙ₋₁ + d.', i => {
      const a=9+4*i, d=3+i, x=a+3*d;
      return number(`Isi suku kosong pada deret dengan selisih tetap.\n${a}, ${a+d}, ${a+2*d}, …, ${a+4*d}`,x,[x-2,x-1,x+1,x+2],
        `Selisih tetap ${d}.`, `Setelah ${a+2*d}, sukunya ${x}. Menambah ${d} sekali lagi menghasilkan ${a+4*d}.`);
    }],
    ['rasio-negatif', 'Rasio tetap dan tanda berselang', 'Cek tanda dan besar suku sekaligus. Rasio negatif membuat tanda berganti setiap langkah.', 'Uₙ = r × Uₙ₋₁.', i => {
      const a=2+i;
      return seq([a,-2*a,4*a,-8*a,16*a],-32*a,[32*a,-16*a,64*a,-64*a],
        'Setiap suku dikali −2; tanda berganti dan besarnya menjadi dua kali lipat.', `Berikutnya ${16*a} × (−2) = −${32*a}.`);
    }],
    ['selisih-bertingkat', 'Selisih yang bertambah teratur', 'Buat baris selisih pertama. Jika selisihnya tumbuh tetap, lanjutkan pertumbuhannya sebelum kembali ke angka asli.', '', i => {
      const a=5+i, d=2+i, p=3+i, vals=[a];
      for (let j=0;j<4;j++) vals.push(vals[j]+d+j*p);
      const last=vals[4], next=last+d+4*p;
      return seq(vals,next,[next-p,next+p,next+2*p,last],`Selisih pertama ${[0,1,2,3].map(j=>d+j*p).join(', ')}. Antar-selisih selalu bertambah ${p}.`,
        `Selisih berikutnya ${d+4*p}. Tambahkan pada ${last} menjadi ${next}.`);
    }],
    ['selang', 'Dua deret ganjil dan genap', 'Pisahkan suku bernomor ganjil dan genap. Tentukan deret mana yang mengisi tempat kosong.', '', i => {
      const a=3+i, b=7+i, x=5*b;
      return seq([a,b,a+4,2*b,a+8,3*b,a+12,4*b,a+16],x,[x-1,x+1,6*b,a+20],
        `Suku ganjil bertambah 4. Suku genap adalah ${b}, ${2*b}, ${3*b}, ${4*b}.`, `Posisi ke-10 genap, jadi nilai berikutnya ${4*b} + ${b} = ${x}.`);
    }],
    ['siklus', 'Siklus tiga operasi', 'Tulis operasi di atas panah dan cari tiga langkah yang berulang sejak angka awal.', '', i => {
      const a=4+i, n=2+i, u=a+n,v=2*u,w=v-1,t=w+n,k=2*t,l=k-1;
      return seq([a,u,v,w,t,k,l],l+n,[l,l-1,2*l,l+n+1],
        `Langkah ${a} → ${u} → ${v} → ${w} memakai +${n}, ×2, lalu −1.`, `Urutan yang sama berulang. Setelah ${l}, tambahkan ${n} menjadi ${l+n}.`);
    }],
    ['dua-pendahulu', 'Jumlah dua suku dengan tambahan', 'Kurangi suku ketiga dengan jumlah dua suku sebelumnya. Verifikasi konstanta yang sama di beberapa posisi.', 'Uₙ = Uₙ₋₁ + Uₙ₋₂ + c.', i => {
      const a=2+i,b=4+i,c=2+i, vals=[a,b];
      for(let j=2;j<6;j++) vals.push(vals[j-1]+vals[j-2]+c);
      const x=vals[5]+vals[4]+c;
      return seq(vals,x,[x-c,x+c,x-1,x+1], `U₃ − U₂ − U₁ = ${c}. Selisih itu bertahan sampai U₆.`, `Suku ketujuh = ${vals[5]} + ${vals[4]} + ${c} = ${x}.`);
    }],
    ['kuadrat-koreksi', 'Deret kuadrat dengan koreksi tetap', 'Bandingkan suku dengan kuadrat bilangan bulat berurutan. Periksa tambahan atau pengurang yang sama.', 'Uₙ = n² + c untuk indeks yang sesuai.', i => {
      const a=3+i, c=2+i, r=a+4, x=r*r+c;
      return seq([0,1,2,3].map(j=>(a+j)**2+c),x,[x-1,x+1,r*r,(r+1)**2+c],
        `Keempat suku adalah ${a}² + ${c} hingga ${a+3}² + ${c}.`, `Berikutnya ${r}² + ${c} = ${x}.`);
    }]
  ];
  add('Numerik', 'deret', 'Deret Angka', 'Numerik - Deret Angka', basicSequences.concat(tablePatterns),
    { finalPatternCount: basicSequences.length });

  const compare = (q, winner, ...steps) => {
    const options=['P > Q','P < Q','P = Q','Hubungan berubah bergantung pada data yang belum diberikan.','Data saling bertentangan.'];
    return answers(q,options[winner],options.filter((_,i)=>i!==winner),...steps);
  };
  add('Numerik', 'perbandingan', 'Perbandingan Kuantitatif', 'Kuantitatif - Perbandingan', [
    ['kali-silang', 'Samakan perkalian kiri dan kanan', 'Ubah perbandingan dua pecahan menjadi dua perkalian silang setelah memastikan penyebutnya positif.', 'a/b = c/d jika dan hanya jika ad = bc, dengan b,d ≠ 0.', i => {
      const a=3+i,b=5+i,k=2+i;
      return compare(`Bandingkan P = ${frac(a,b)} dan Q = ${frac(k*a,k*b)}.`, 2,
        `Perkalian diagonal kiri adalah ${a} × ${k*b} = ${k*a*b}.`, `Di sebelah kanan ${b} × ${k*a} = ${k*a*b}. Karena sama, P = Q.`);
    }],
    ['faktor-bersama', 'Mencoret faktor positif yang sama', 'Jika dua hasil kali memiliki faktor positif yang sama, bandingkan faktor yang masih tersisa.', 'Untuk k > 0, ka < kb ⇔ a < b.', i => {
      const a=15+3*i,k=37+2*i, d=i%2===0?1:-1;
      return compare(`Bandingkan P = ${k} × ${a} dan Q = ${a+d} × ${k}.`,d>0?1:0,
        `${k} positif dan merupakan faktor bersama, sehingga bisa dicoret tanpa mengubah arah.`, `Bandingkan ${a} dengan ${a+d}. Jadi P ${d>0?'<':'>'} Q.`);
    }],
    ['akar', 'Bandingkan akar dengan bilangan positif', 'Kuadratkan kedua nilai bila keduanya tidak negatif. Bandingkan hasil kuadrat untuk menghindari pembulatan.', 'Jika P,Q ≥ 0, P < Q ⇔ P² < Q².', i => {
      const k=5+i, d=i%2===0?2:-2;
      return compare(`Bandingkan P = √${k*k+d} dan Q = ${k}.`,d>0?0:1,
        `Keduanya tidak negatif. Kuadrat P adalah ${k*k+d} dan kuadrat Q adalah ${k*k}.`, `Maka P ${d>0?'>':'<'} Q.`);
    }],
    ['tanda-belum-pasti', 'Bandingkan saat tanda variabel belum diketahui', 'Cari dua nilai variabel yang diizinkan dan memberi hasil berbeda. Dua contoh yang berlawanan cukup untuk menolak keputusan tunggal.', '', i => {
      const k=2+i;
      return compare(`x adalah bilangan real tak nol. Bandingkan P = ${k}x dan Q = ${k+1}x.`,3,
        `Jika x = 1, P = ${k} dan Q = ${k+1}, sehingga P < Q.`, `Jika x = −1, P = −${k} dan Q = −${k+1}, sehingga P > Q. Hubungan bergantung pada tanda x.`);
    }],
    ['tiga-laju', 'Urutkan tiga rasio dengan satuan sama', 'Ubah semua data ke satuan per jam yang sama. Jika ada angka per menit, konversikan lebih dulu.', 'Laju = jumlah ÷ waktu.', i => {
      const a=12+2*i;
      const list=['P < Q = R','Q < P = R','P = Q < R','R < P < Q','P = Q = R'];
      return answers(`P mengolah ${a} berkas dalam 60 menit, Q ${2*(a+3)} berkas dalam 2 jam, dan R ${3*(a+3)} berkas dalam 3 jam. Urutkan laju dari yang paling kecil.`,list[0],list.slice(1),
        `Laju per jam P = ${a}, Q = ${a+3}, dan R = ${a+3}.`, 'Paling rendah P. Q dan R memiliki laju yang sama.');
    }]
  ]);

  add('Numerik', 'cerita', 'Soal Cerita Numerik', 'Numerik - Soal Cerita', [
    ['persen-balik', 'Temukan nilai awal dari nilai akhir', 'Tanyakan berapa bagian nilai awal yang tersisa. Bagi nilai akhir dengan fraksi sisa itu.', 'Awal = akhir ÷ (1 − persentase turun).', i => {
      const base=160+40*i, end=0.75*base;
      return number(`Persediaan suku cadang turun 25% sepanjang satu bulan. Pada akhir bulan masih ada ${end} unit. Berapa unit persediaan awal?`,base,[end,end-0.25*end,end+0.25*end,base+20],
        `Sisa ${end} unit adalah 75% atau ¾ dari nilai awal.`, `Nilai awal = ${end} ÷ ¾ = ${base} unit.`);
    }],
    ['persen-bertahap', 'Persentase bertahap dengan dasar berubah', 'Hitung persentase kedua dari hasil tahap pertama. Tentukan apakah tahap itu naik atau turun.', '', i => {
      const base=200+100*i, first=0.8*base, x=first+first/10;
      return number(`Klub memiliki ${base} anggota. Pada awal tahun jumlahnya turun 20%. Pada semester kedua jumlah saat itu naik 10%. Berapa jumlah akhir?`, x,
        [base,first,0.9*base,x+3], `Setelah turun 20% tersisa ${first} anggota.`, `Kenaikan 10% dari ${first} adalah ${first/10}, sehingga akhir ${x}.`);
    }],
    ['campuran', 'Konsentrasi saat menambah pelarut', 'Pisahkan volume larutan dari jumlah zat terlarut. Saat ditambah air murni, jumlah zat terlarut tetap.', 'Konsentrasi akhir = zat terlarut ÷ volume akhir.', i => {
      const a=80+20*i;
      return number(`Wadah berisi ${a} mL larutan berkonsentrasi 30%. Berapa persen konsentrasinya setelah ditambah ${a/2} mL air murni?`,20,[10,15,25,30],
        `Zat terlarut semula 30% × ${a} = ${0.3*a} mL.`, `Volume menjadi ${1.5*a} mL. Bagi ${0.3*a} dengan ${1.5*a}, hasilnya 20%.`);
    }],
    ['rata-tertimbang', 'Rata-rata gabungan dua kelompok', 'Ubah rata-rata masing-masing kelompok menjadi jumlah keseluruhan, lalu bagi dengan jumlah anggota gabungan.', '', i => {
      const a=60+i*3,b=a+12,n=4+i,m=2*n,x=a+8;
      return number(`Tim A punya ${n} peserta dengan nilai rata-rata ${a}. Tim B punya ${m} peserta dengan rata-rata ${b}. Berapa rata-rata jika digabung?`,x,[a,b,a+6,a+4],
        `Jumlah nilai A ${a*n}, jumlah nilai B ${b*m}.`, `Bagi ${a*n+b*m} dengan ${n+m}, hasilnya ${x}.`);
    }],
    ['kerja-bertahap', 'Laju kerja sebelum dan sesudah bergabung', 'Hitung hasil dari tahap pertama. Bagi sisa pekerjaan dengan laju gabungan saat keduanya mulai bekerja.', '', i => {
      const f=3*(i+1), first=2*f, rest=4*f, all=6*f;
      return number(`Tim A menyelesaikan proyek sendiri dalam ${all} jam, Tim B dalam ${3*f} jam. A bekerja sendiri ${first} jam, lalu B bergabung sampai proyek selesai. Berapa lama proyek berlangsung sejak A mulai?`, first+rest/3,
        [first,rest,first+rest,first+rest/2+1], `Ambil pekerjaan senilai ${all} unit. Laju A 1 unit/jam, B 2 unit/jam.`, `Sesudah ${first} jam, tersisa ${rest} unit. Pekerjaan itu selesai dalam ${rest} ÷ 3 = ${rest/3} jam lagi.`, `Totalnya ${first} + ${rest/3} = ${first+rest/3} jam.`);
    }],
    ['menyusul', 'Menyusul setelah berangkat terlambat', 'Hitung jarak yang tercipta sebelum pengejar mulai. Saat keduanya bergerak, pakai selisih laju.', 'Waktu menyusul = jarak awal ÷ selisih laju.', i => {
      const a=30+6*i, b=a+10;
      return number(`Sebuah mobil melaju ${a} km/jam. Dua puluh menit kemudian, mobil kedua berangkat dari tempat sama mengikuti rute yang sama dengan laju ${b} km/jam. Berapa menit setelah mobil kedua berangkat mereka bertemu?`, 2*a,
        [a,2*a+20,a+20,3*a], `Mobil pertama unggul ${a/3} km ketika mobil kedua berangkat.`, `Keunggulan susut 10 km per jam. Waktunya ${frac(a/3,10)} jam = ${2*a} menit.`);
    }],
    ['rasio-usia', 'Rasio usia berubah, selisih tetap', 'Gunakan selisih usia sebagai satuan bagian untuk rasio baru. Usia bertambah sama banyak bagi kedua orang.', '', i => {
      const b=8+2*i, a=2*b, x=b;
      return number(`Saat ini kakak berusia ${a} tahun dan adik ${b} tahun. Berapa tahun lagi rasio usia mereka 3 : 2?`,x,[b/2,2*b,b+2,b-2],
        `Selisih mereka tetap ${b}, sama dengan satu bagian dalam rasio 3 : 2.`, `Usia adik saat itu ${2*b}. Dari ${b} ke ${2*b} perlu ${x} tahun.`);
    }],
    ['skala', 'Skala untuk luas yang berubah kuadrat', 'Ubah sisi menjadi satuan yang diinginkan dahulu. Luas berubah menurut kuadrat faktor skala panjang.', 'Luas asli = luas gambar × faktor panjang² dalam satuan yang sama.', i => {
      const a=3+i,b=6+i,k=2, x=a*b*k*k;
      return number(`Denah berskala 1 : 200 menunjukkan ruang berukuran ${a} cm × ${b} cm. Berapa luas asli ruang dalam m²?`,x,
        [a*b,2*a*b,x+4,x-4], `Pada denah 1 cm mewakili 200 cm atau 2 m. Sisi aslinya ${a*k} m dan ${b*k} m.`, `Kalikan kedua sisi untuk mendapat ${num(x)} m².`);
    }]
  ]);
})();
