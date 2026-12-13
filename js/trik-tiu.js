/* Latihan hitung orisinal. Nilai pecahan disimpan sebagai pasangan bilangan bulat. */
(function () {
  const sets = [];
  const questionsPerSet = 16;
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const integer = n => n.toLocaleString('id-ID');
  const frac = (a, b) => `⟦${a}|${b}⟧`;
  const rational = (a, b) => {
    const d = gcd(a, b) * Math.sign(b);
    return [a / d, b / d];
  };
  const display = value => Array.isArray(value) ? (value[1] === 1 ? integer(value[0]) : frac(...value))
    : typeof value === 'number' ? integer(value) : value;
  const result = (q, answer, distractors, fast, formula, logic) => ({ q, answer, distractors, ways: [fast, formula, logic] });
  const perturb = (n, scale = 1) => [n - scale, n + scale, n - 2*scale, n + 2*scale];

  function set(group, id, title, create) {
    const questions = Array.from({ length: questionsPerSet }, (_, i) => {
      const data = create(i);
      const answer = display(data.answer);
      const variants = [answer, ...data.distractors.map(display)];
      if (new Set(variants).size !== 5) throw new Error(`Opsi latihan ${id} #${i + 1} harus unik`);
      const rotation = (sets.length + i*3 + Math.floor(i/5)) % variants.length;
      const options = variants.slice(rotation).concat(variants.slice(0, rotation));
      const ans = options.indexOf(answer);
      return {
        id: `TRIK-TIU-${id}-${i + 1}`, category: 'TIU', sub: title, fam: `trik-tiu-${id}`, q: data.q,
        options, ans, scores: options.map((_, index) => index === ans ? 5 : 0),
        trikWays: data.ways, explanation: data.ways[1].join(' ')
      };
    });
    sets.push({ id, group, title, questions });
  }

  const fractions = 'Pecahan';
  set(fractions, 'coret-tiga', 'Coret silang tiga pecahan', i => {
    const p = 11+i, d = 17+i, a = 2+i%5, b = 7+i%4;
    const answer = rational(p,d);
    return result(`Hitung nilai ${frac(a*p,3*b)} × ${frac(3*d,b*p)} × ${frac(b*b*p,a*d*d)}.`, answer,
      perturb(p).map(n => rational(n,d)),
      [`Sebelum mengalikan, tandai faktor 3, ${a}, dan kedua faktor ${b} yang muncul di atas dan di bawah.`, `Sisanya ${p}² × ${d} dibagi ${p} × ${d}², jadi ${display(answer)}.`],
      [`Gunakan ${frac('a','b')} × ${frac('c','d')} × ${frac('e','f')} = ${frac('a × c × e','b × d × f')}.`, `Hasil kali pembilang ${a*p*3*d*b*b*p}; hasil kali penyebut ${3*b*b*p*a*d*d}. Bagi keduanya dengan FPB untuk memperoleh ${display(answer)}.`],
      [`Faktor ketiga mengembalikan faktor ${b} yang sebelumnya muncul dua kali sebagai pembagi. Besaran lain yang tersisa adalah satu faktor ${p} lebih banyak di atas dan satu faktor ${d} lebih banyak di bawah.`, `Artinya setiap ${d} bagian menjadi ${p} bagian; hasilnya ${display(answer)}.`]);
  });

  set(fractions, 'bagi-empat', 'Rantai kali–bagi empat pecahan', i => {
    const a=9+i, b=5+i%4, c=3+i%5, d=19+i, answer=rational(a,d);
    return result(`Hitung dari kiri ke kanan. ${frac(a,b)} ÷ ${frac(c,b)} × ${frac(2*c,d)} ÷ ${frac(6,3)}.`, answer,
      [rational(2*a,d),rational(a,2*d),rational(a+c,d),rational(a+1,d)],
      [`Dua pecahan pertama berpenyebut sama; hasil pembagiannya langsung ${frac(a,c)}.`, `Faktor ${c} dan pengali 2 dari bagian ketiga habis oleh pembagi terakhir. Tinggal ${display(answer)}.`],
      [`Balik hanya pecahan pembagi: ${frac(a,b)} × ${frac(b,c)} × ${frac(2*c,d)} × ${frac(3,6)}.`, `Kalikan bagian atas dan bawah, lalu reduksi menjadi ${display(answer)}.`],
      [`Bayangkan ${a} potong dan ${c} potong diukur dengan satuan yang sama, yaitu 1/${b}. Banyak satuan ${c} yang termuat di ${a} adalah ${frac(a,c)}.`, `Tahap berikutnya mengalikan hasil dengan dua kali ${frac(c,d)}, lalu membaginya lagi dengan dua. Kedua perubahan skala itu saling menghapus.`]);
  });

  set(fractions, 'pinjam', 'Selisih bilangan campuran dengan pinjaman', i => {
    const a=15+2*i, b=7+i%4, d=8+i%6, e=3+i%3;
    const x=a-b+e, answer=rational(6*d*x-d+6,6*d);
    return result(`Berapa hasil (${a} ${frac(1,3)} − ${b} ${frac(1,2)}) + ${e} ${frac(1,d)}?`, answer,
      [rational(6*d*x+d+6,6*d),rational(6*d*x-d-6,6*d),rational(6*d*(x-1)-d+6,6*d),rational(6*d*(x+1)-d+6,6*d)],
      [`Hitung bagian utuh sekaligus: ${a} − ${b} + ${e} = ${x}.`, `Utuhnya dikurangi 1/6 karena 1/2 lebih besar dari 1/3, lalu tambah 1/${d}. Hasil ${display(answer)}.`],
      [`Satukan pecahan dengan penyebut bersama ${6*d}. Pembilang total = ${6*d*x} + ${2*d} − ${3*d} + 6.`, `Sederhanakan menjadi ${display(answer)}.`],
      [`Di garis bilangan, maju ke ${x}, mundur satu per enam, lalu maju satu per ${d}. Karena ${d} lebih besar dari 6, langkah maju terakhir lebih pendek.`, `Hasilnya sedikit di bawah ${x}, yaitu ${display(answer)}.`]);
  });

  set(fractions, 'tiga-penyebut', 'Penjumlahan dan pengurangan tiga pecahan', i => {
    const m=7+i, a=3+i%4, b=5+i%5, c=2+i%3, n=3*a+2*b-c, d=6*m, answer=rational(n,d);
    return result(`Sederhanakan ${frac(a,2*m)} + ${frac(b,3*m)} − ${frac(c,d)}.`, answer,
      [n-2,n-1,n+1,n+2].map(x => rational(x,d)),
      [`Penyebut ${d} sudah kelipatan ${2*m} dan ${3*m}; pakai itu langsung.`, `Bobot pembilangnya 3, 2, dan −1, sehingga ${3*a} + ${2*b} − ${c} = ${n}. Hasil ${display(answer)}.`],
      [`Kalikan atas-bawah pecahan pertama dengan 3 dan pecahan kedua dengan 2.`, `Hitung ${frac(3*a,d)} + ${frac(2*b,d)} − ${frac(c,d)}, lalu sederhanakan ${frac(n,d)} menjadi ${display(answer)}.`],
      [`Bagilah setiap unit menjadi ${d} potongan kecil. Pecahan pertama memberi ${3*a} potongan, pecahan kedua menambah ${2*b}, dan pecahan ketiga mengambil ${c} potongan.`, `Tersisa ${n} dari ${d} potongan, setara dengan ${display(answer)}.`]);
  });

  set(fractions, 'pecahan-majemuk', 'Bandingkan dua hasil selisih pecahan', i => {
    const a=11+i, b=5+i%7, c=2+i%3, n=a-b, d=b-c, answer=rational(n,d);
    return result(`Berapa hasil (${frac(a,a+b)} − ${frac(b,a+b)}) ÷ (${frac(b,a+b)} − ${frac(c,a+b)})?`, answer,
      [n-2,n-1,n+1,n+2].map(value => rational(value,d)),
      [`Semua pecahan memiliki satuan yang sama, yaitu 1/${a+b}. Cukup bandingkan selisih pembilang.`, `Selisih pertama ${n} dan kedua ${d}, jadi ${display(answer)}.`],
      [`Kurangkan di dalam kurung dahulu: ${frac(n,a+b)} ÷ ${frac(d,a+b)}.`, `Balik pecahan kedua, coret faktor ${a+b}, lalu reduksi hasilnya menjadi ${display(answer)}.`],
      [`Pikirkan pembagian itu sebagai pertanyaan “berapa kali panjang yang kedua muat dalam panjang yang pertama?”.`, `Kedua panjang diukur dengan potongan sama besar. Yang pertama ${n} potongan dan yang kedua ${d} potongan, jadi jawabannya ${display(answer)}.`]);
  });

  set(fractions, 'dekat-satu', 'Urutkan tiga pecahan yang dekat dengan satu', i => {
    const n=47+3*i;
    const rows=[['P',n-1,n,1],['Q',2*n-3,2*n,3],['R',3*n-2,3*n,2]];
    const rotate=i%3;
    const entries = rows.map((_,j)=>rows[(j+rotate)%3]);
    const [p,q,r] = rows.map(row=>entries.findIndex(item=>item===row)).map(j=>'PQR'[j]);
    return result(`Urutkan dari nilai terkecil. ${entries.map(([,a,b],j)=>`${'PQR'[j]} = ${frac(a,b)}`).join(', ')}.`, `${q} < ${p} < ${r}`,
      [`${p} < ${q} < ${r}`,`${r} < ${p} < ${q}`,`${p} < ${r} < ${q}`,`${q} < ${r} < ${p}`],
      [`Bandingkan kekurangannya dari 1 dan balik urutannya. Kekurangan ${p}, ${q}, dan ${r} dalam penyebut ${6*n} berturut-turut 6, 9, dan 4 bagian.`, `Yang paling jauh di bawah 1 adalah ${q}. Urutannya ${q} < ${p} < ${r}.`],
      [`Samakan penyebut ketiganya menjadi ${6*n}. Pembilang ${p} adalah ${6*n-6}, ${q} adalah ${6*n-9}, dan ${r} adalah ${6*n-4}.`, `Penyebutnya positif dan sama, jadi urutkan langsung dari pembilang terkecil.`],
      [`Bayangkan tiga batang yang panjang awalnya sama. Dari batang ${q} dibuang 9 potongan kecil, dari ${p} dibuang 6, dan dari ${r} dibuang 4.`, `Batang yang paling banyak dipangkas menjadi yang terpendek, yaitu ${q}; kemudian ${p}, lalu ${r}.`]);
  });

  const products = 'Perkalian dan pembagian';
  set(products, 'dua-hasil-kali', 'Samakan dua perkalian besar', i => {
    const d=13+i, k=3+i%5, b=73+7*i, a=d*k, answer=b*k;
    return result(`Jika ${a} × ${b} = ${d} × x, berapa x?`, answer,
      [answer-b,answer+b,answer+d,answer-d],
      [`Urai ${a} sebagai ${d} × ${k}. Coret ${d} dari kedua ruas.`, `Tinggal ${k} × ${b} = ${answer}.`],
      [`Bagi kedua ruas dengan ${d}: x = ${frac(`${a} × ${b}`,d)}.`, `Hitung ${a} ÷ ${d} terlebih dahulu, lalu kalikan ${b}. Hasil ${answer}.`],
      [`Ada ${a} kelompok, masing-masing berisi ${b}. Untuk membaginya kembali ke ${d} kelompok dengan total tetap, satu kelompok baru harus memuat ${k} kelompok lama.`, `Isi tiap kelompok baru ${k} × ${b} = ${answer}.`]);
  });

  set(products, 'sekitar-ribuan', 'Perkalian dua bilangan dekat ribuan', i => {
    const n=1000*(1+i%3), a=8+i, b=13+i%5, answer=(n-a)*(n+b), core=n+b-a;
    return result(`Hitung ${integer(n-a)} × ${integer(n+b)}.`, answer,
      [n*core+a*b,n*core,n*(core+1)-a*b,n*(core-1)-a*b],
      [`Koreksi silang terhadap ${integer(n)}: ${integer(n)} + ${b} − ${a} = ${integer(core)}.`, `Kalikan ${integer(core)} dengan ${integer(n)}, lalu kurangi ${a} × ${b}. Hasil ${integer(answer)}.`],
      [`Gunakan (n − a)(n + b) = n² + n(b − a) − ab.`, `Masukkan n=${integer(n)}, a=${a}, dan b=${b}. Hasilnya ${integer(answer)}.`],
      [`Bayangkan persegi panjang dengan lebar ${integer(n-a)} dan tinggi ${integer(n+b)}. Buat persegi panjang besar berukuran ${integer(n)} × ${integer(n+b)}.`, `Buang lajur selebar ${a}: ${integer(n*(n+b))} − ${integer(a*(n+b))} = ${integer(answer)}.`]);
  });

  set(products, 'bagi-125', 'Pembagian beruntun melalui 125', i => {
    const x=29+7*i, n=2000*x;
    return result(`Hitung (${integer(n)} ÷ 125) ÷ 16.`, x,
      [8*x,2*x,x+8,x-8],
      [`Satukan pembagi 125 × 16. Karena 125 × 8 = 1.000, kalikan dua lagi menjadi 2.000.`, `${integer(n)} ÷ 2.000 cukup dibagi 1.000 lalu dibelah dua. Hasil ${x}.`],
      [`Gunakan (a ÷ b) ÷ c = a ÷ (bc).`, `Bagi ${integer(n)} dengan 125 × 16 = 2.000, sehingga hasilnya ${x}.`],
      [`Pembagian pertama membentuk ${16*x} kelompok berisi 125 unit. Pembagian kedua meminta berapa tandan berisi 16 kelompok tersebut.`, `Karena ada ${16*x} kelompok, jumlah tandannya ${x}.`]);
  });

  set(products, 'lengkapi-ribuan', 'Pasangkan faktor 25 dan 125', i => {
    const a=7+i, b=3+i%7, x=4*a, y=8*b, answer=100000*a*b;
    return result(`Hitung 25 × ${x} × 125 × ${y}.`, answer,
      [answer/10,answer/2,answer+x*y,answer+100000*b],
      [`Pasangkan 25 dengan faktor 4 di ${x}; pasangkan 125 dengan faktor 8 di ${y}.`, `Dapat 100 × 1.000 × ${a} × ${b}, jadi ${integer(answer)}.`],
      [`Tulis 25 = 100/4 dan 125 = 1.000/8.`, `Ekspresinya menjadi (100 × 1.000) × (${x} ÷ 4) × (${y} ÷ 8) = ${integer(answer)}.`],
      [`Empat kelompok 25 membentuk seratus, sehingga ${x} kelompok 25 sama dengan ${integer(100*a)}.`, `Delapan kelompok 125 membentuk seribu, sehingga ${y} kelompok 125 sama dengan ${integer(1000*b)}. Kalikan kedua nilai itu.`]);
  });

  const roots = 'Akar dan pangkat';
  set(roots, 'akar-tiga-lapis', 'Akar di dalam akar tiga lapis', i => {
    const r=7+i, h=5+i%6, k=3+i%4, a=r*r-h, b=h*h-k, c=k*k, answer=r-2;
    return result(`Hitung √(${a} + √(${b} + √${c})) − √4.`, answer,
      [r,r-1,r+1,r+2],
      [`Tuntaskan akar dari kanan terdalam: √${c} = ${k}.`, `Lapisan berikutnya menjadi √${h*h} = ${h}, lalu √${r*r} = ${r}. Kurangi 2 dan dapatkan ${answer}.`],
      [`Gunakan √(u²) = |u| pada setiap lapisan. Bagian dalam memberi √(${b} + ${k}) = ${h}.`, `Akar terluar √(${a} + ${h}) = ${r}. Angka √4 berada di luar, maka hasilnya ${answer}.`],
      [`Tanyakan bilangan mana yang jika dikalikan dengan dirinya memberi ${c}. Jawabannya ${k}.`, `Setelah dimasukkan, bilangan yang kuadratnya ${h*h} adalah ${h}; yang kuadratnya ${r*r} adalah ${r}. Terakhir kurangi dua.`]);
  });

  set(roots, 'akar-dua-bentuk', 'Pecah akar bersarang menjadi dua akar', i => {
    const a=[2,3,5,6][i%4], b=[7,10,11,13][Math.floor(i/4)];
    const correct = `√${a} + √${b}`;
    return result(`Manakah bentuk yang sama dengan √(${a+b} + 2√${a*b})?`, correct,
      [`√${b} − √${a}`,`√${a+b}`,`2√${a*b}`,`√${a} + ${b}`],
      [`Cari dua angka berjumlah ${a+b} dan berproduk ${a*b}. Pasangannya ${a} dan ${b}.`, `Tulis dua akar dengan tanda tambah: ${correct}.`],
      [`Gunakan (√m + √n)² = m + n + 2√(mn).`, `m = ${a}, n = ${b} memenuhi kedua syarat. Jumlah akarnya positif, jadi tanda akar utama memberi ${correct}.`],
      [`Luaskan bayangan persegi bersisi √${a} + √${b}. Luas dua persegi kecilnya ${a} dan ${b}, dan dua petak silang masing-masing berluas √${a*b}.`, `Luas tersebut tepat sama dengan isi akar. Panjang sisinya adalah ${correct}.`]);
  });

  set(roots, 'akar-selisih', 'Akar bersarang dengan tanda kurang', i => {
    const a=[2,3,5,6][i%4], b=[7,10,11,13][Math.floor(i/4)];
    const correct=`√${b} − √${a}`;
    return result(`Sederhanakan √(${a+b} − 2√${a*b}).`, correct,
      [`√${a} − √${b}`,`√${a} + √${b}`,`√${b-a}`,`√${a*b}`],
      [`Cari ${a} dan ${b} dari jumlah ${a+b} dan produk ${a*b}. Gunakan tanda kurang di antara dua akar.`, `Tempatkan akar yang lebih besar di depan agar hasil tidak negatif: ${correct}.`],
      [`(√${b} − √${a})² = ${a+b} − 2√${a*b}.`, `Akar utama dari suatu kuadrat adalah nilai mutlaknya. Karena ${b} > ${a}, hasilnya ${correct}.`],
      [`Tujuannya mencari panjang, jadi hasil negatif gugur. Selisih dua akar memiliki kuadrat lebih kecil daripada jumlah ${a+b}, cocok dengan suku negatif dalam soal.`, `Cek urutan besar-kecilnya: ${correct}.`]);
  });

  set(roots, 'sekawan-pecahan', 'Rasionalkan pecahan dengan sekawan', i => {
    const a=5+i, b=[2,3,5,6][i%4], n=a*a-b;
    const answer=`${a} + √${b}`;
    return result(`Bentuk penyebut rasional yang setara dengan ${frac(n,`${a} − √${b}`)} adalah …`, answer,
      [`${a} − √${b}`,`${n} + √${b}`,`${a} + ${b}`,frac(a,`√${b}`)],
      [`Lihat pembilang: ${n} adalah ${a}² − ${b}. Pecah menjadi (${a} − √${b})(${a} + √${b}).`, `Faktor penyebut langsung tercoret. Sisanya ${answer}.`],
      [`Kalikan atas dan bawah dengan sekawan ${a} + √${b}.`, `Penyebut menjadi ${a}² − ${b} = ${n}. Coret faktor ${n} sehingga hasil ${answer}.`],
      [`Tanyakan bilangan apa yang jika dikalikan ${a} − √${b} memberi ${n}. Pilih kebalikannya dalam tanda saja supaya dua suku silang saling habis.`, `Hasil kali pasangan tersebut menjadi ${a}² − ${b}. Jadi bilangan yang dicari ${answer}.`]);
  });

  set(roots, 'rasio-akar-kuadrat', 'Ubah hasil bagi akar menjadi pecahan', i => {
    const a=7+i, b=19+2*i, d=[2,3,5,7][i%4], answer=rational(a,b);
    return result(`Ubah ${frac(`√${a*a*d}`,`√${b*b*d}`)} ke dalam pecahan paling sederhana.`, answer,
      [rational(b,a),rational(a*a,b*b),rational(a+1,b),rational(a,b+1)],
      [`Kedua radikan punya faktor ${d}. Keluarkan ${a}² dan ${b}², lalu coret √${d}.`, `Tinggal ${frac(a,b)}, yang disederhanakan menjadi ${display(answer)}.`],
      [`Gunakan √x ÷ √y = √(x/y) untuk x ≥ 0 dan y > 0.`, `Faktor ${d} tercoret di dalam akar. Hasil √(${frac(a*a,b*b)}) = ${display(answer)}.`],
      [`Anggap pembilang dan penyebut sebagai panjang sisi dari dua persegi yang sama-sama diperbesar dengan faktor luas ${d}.`, `Faktor pembesaran sisinya sama sehingga tidak mengubah rasio. Perbandingan sisi awal ${a} : ${b}, yaitu ${display(answer)}.`]);
  });

  set(roots, 'akar-pecahan-sejenis', 'Pecahan berkoefisien akar sejenis', i => {
    const d=[2,3,5,7][i%4], a=5+i, b=2+i%4, m=9+i%5;
    const n=2*a-b, denom=2*m;
    const f = num => `${display(rational(num,denom))} × √${d}`;
    return result(`Sederhanakan ${frac(`√${a*a*d}`,m)} − ${frac(`√${b*b*d}`,denom)}.`, f(n),
      [f(2*a+b),f(n-1),f(n+1),f(a-b)],
      [`Ubah kedua akar menjadi ${a}√${d} dan ${b}√${d}.`, `Setarakan penyebut dengan menggandakan pembilang pertama. Koefisiennya ${frac(n,denom)}, jadi ${f(n)}.`],
      [`Gunakan √(k²d) = k√d dan faktorkan √${d}.`, `Koefisien sisa ${frac(a,m)} − ${frac(b,denom)} = ${display(rational(n,denom))}. Hasil ${f(n)}.`],
      [`Ambil satu potongan berukuran √${d}/${denom}. Suku pertama memuat ${2*a} potongan dan suku kedua mengambil ${b}.`, `Tersisa ${n} potongan. Ubah kembali ukurannya dan peroleh ${f(n)}.`]);
  });

  const algebra = 'Aljabar hitung cepat';
  set(algebra, 'selisih-kuadrat-besar', 'Selisih kuadrat dua bilangan besar', i => {
    const a=1016+14*i, d=9+i, b=a-d, sum=a+b, answer=sum*d;
    return result(`Cari ${integer(a)}² − ${integer(b)}².`, answer,
      [sum,d*d,answer+sum,answer-sum],
      [`Jangan kuadratkan dua bilangan besar. Catat jumlahnya ${integer(sum)} dan selisihnya ${d}.`, `Hasilnya ${integer(sum)} × ${d} = ${integer(answer)}.`],
      [`Gunakan a² − b² = (a + b)(a − b).`, `Substitusikan: (${integer(a)} + ${integer(b)})(${integer(a)} − ${integer(b)}) = ${integer(answer)}.`],
      [`Jika persegi besar dipotong persegi kecil, sisa bentuk L dapat dipisah menjadi dua lajur dengan lebar ${d}.`, `Satukan kedua lajur sehingga panjangnya ${integer(a)} + ${integer(b)} dan lebar ${d}. Luas sisanya ${integer(answer)}.`]);
  });

  set(algebra, 'cari-a', 'Temukan a dari jumlah dan selisih kuadrat', i => {
    const a=37+i, b=14+i%7, sum=a+b, d=a-b, product=sum*d;
    return result(`Diketahui a + b = ${sum} dan a² − b² = ${integer(product)}. Tentukan a.`, a,
      [b,d,sum,a+1],
      [`Bagi ${integer(product)} dengan ${sum} untuk mendapatkan selisih ${d}.`, `Bilangan yang lebih besar adalah separuh dari jumlah ditambah selisih: (${sum} + ${d}) ÷ 2 = ${a}.`],
      [`Faktorkan a² − b² = (a+b)(a−b), sehingga a−b = ${frac(product,sum)} = ${d}.`, `Jumlahkan persamaan a+b=${sum} dan a−b=${d} untuk mendapat 2a=${2*a}, jadi a=${a}.`],
      [`Dua bilangan berjumlah ${sum}. Bayangkan dipisah sama rata terlebih dahulu, masing-masing ${frac(sum,2)}.`, `Agar salah satunya lebih besar ${d}, pindahkan setengah selisih dari bagian kecil ke bagian besar. Bagian besar menjadi ${a}.`]);
  });

  set(algebra, 'titik-tengah', 'Bandingkan hasil kali dengan titik tengah sama', i => {
    const n=270+17*i, a=8+i, b=3+i%4, answer=b*b-a*a;
    return result(`Tentukan (${n-a} × ${n+a}) − (${n-b} × ${n+b}).`, answer,
      [-answer,answer-1,answer+1,a-b],
      [`Kedua pasangan berpusat di ${n}. Coret ${n}² yang sama di kedua hasil kali.`, `Yang tersisa ${b}² − ${a}² = ${answer}.`],
      [`Gunakan (n−t)(n+t)=n²−t².`, `Kurangkan (${n}² − ${a}²) dengan (${n}² − ${b}²). Hasilnya ${b}² − ${a}² = ${answer}.`],
      [`Kedua hasil kali berawal dari persegi tengah yang sama. Produk pertama kehilangan persegi sisi ${a}, produk kedua kehilangan persegi sisi ${b}.`, `Yang pertama berkurang lebih banyak karena ${a} > ${b}. Selisih luas yang tersisa ${answer}.`]);
  });

  set(algebra, 'persamaan-pecahan', 'Persamaan pecahan dengan dua koefisien', i => {
    const d=7+i, k=5+i%6, x=6*d*k;
    return result(`Nilai x yang memenuhi ${frac('x',2*d)} − ${frac('x',3*d)} = ${k} adalah …`, x,
      [2*d*k,3*d*k,5*d*k,12*d*k],
      [`Bayangkan penyebut bersama ${6*d}. Pecahan pertama berbobot tiga dan yang kedua dua.`, `Selisih bobot hanya satu, jadi ${frac('x',6*d)} = ${k}. Maka x = ${integer(x)}.`],
      [`Kalikan kedua ruas dengan KPK ${2*d} dan ${3*d}, yaitu ${6*d}.`, `Diperoleh 3x − 2x = ${6*d} × ${k}. Jadi x adalah ${integer(x)}.`],
      [`Seandainya total x dibagi menjadi ${6*d} bagian sama, suku pertama mengambil tiga bagian dan suku kedua dua bagian. Selisihnya satu bagian.`, `Karena satu bagian bernilai ${k}, keseluruhan ${6*d} bagian bernilai ${integer(x)}.`]);
  });

  window.CPNSTrikTiu = { sets };
})();
