/* Buku numerik. Setiap pola memakai varian berbeda untuk contoh, latihan,
   petunjuk, tes akhir, uji ulang, Planning dan tryout. */
(() => {
  const { add, answers, number } = window.CPNSTiuPola;
  const deret = 'Numerik - Deret Angka', hitung = 'Numerik - Berhitung';
  const pola = (id, title, cue, rule, variant, sub = hitung) =>
    [id, title, cue, rule, variant, sub, 6];
  const ways = (fast, formula, logic) => ['Cara cepat — ' + fast, 'Rumus — ' + formula, 'Logika — ' + logic];
  const fmt = n => n.toLocaleString('id-ID');
  const value = n => n < 0 ? '(' + fmt(n) + ')' : fmt(n);
  function numeric(q, answer, candidates, steps) {
    const options = [...new Set(candidates)].filter(n => n !== answer).slice(0, 4);
    return number(q, answer, options, ...steps);
  }

  // Posisi di dalam tabel belum tentu sama dengan nomor suku.
  const linear = (indices, n, d, c, horizontal) => {
    const at = k => k*d+c;
    const known = indices.filter(k => k !== n);
    const [a,b] = known;
    const k = known.reduce((x,y) => Math.abs(n-x) < Math.abs(n-y) ? x : y);
    const y = at(n), dist = n-k;
    const change = dist*d;
    const options = [y-d, y+d, n*d, y-2*d, y+2*d, y+1];
    const steps = ways(
      `Dari suku ke-${a} ke suku ke-${b}, beda tiap langkah = (${fmt(at(b))} − ${value(at(a))}) ÷ ${b-a} = ${d}. Dari suku ke-${k}, ${dist<0?'mundur':'maju'} ${Math.abs(dist)} langkah. Hasilnya ${fmt(at(k))} ${change<0?'−':'+'} ${fmt(Math.abs(change))} = ${fmt(y)}.`,
      `Uₙ = Uₖ + (n − k) × d. Jadi U(${n}) = ${fmt(at(k))} + (${n} − ${k}) × ${value(d)} = ${fmt(y)}.`,
      `Nomor suku menunjukkan jarak. Cek aturan ${d} × n ${c<0?'−':'+'} ${Math.abs(c)} pada semua kolom nilai. Saat n = ${n}, diperoleh ${fmt(y)}.`);
    return { ...numeric(`Beda tiap suku pada barisan aritmetika ini tetap. Berapa nilai suku ke-${n}?`,y,options,steps),
      horizontal, sequenceTable: indices.map(j => [j,j===n?null:at(j)]) };
  };
  const anchor = 'Uₙ = Uₖ + (n − k) × d. Beda d = (Uⱼ − Uᵢ) ÷ (j − i).';
  add('Numerik','suku-n','Suku ke-n dari Tabel',deret,[
    pola('loncat','Indeks melompat dengan jarak berbeda',
      'Bagi perubahan nilai dengan jarak nomor suku. Uji pada pasangan lain, lalu hitung dari suku terdekat.', anchor, i => {
        const k = 11+i*2, s = 9+i%5;
        return linear([k,k+s,k+2*s,k+2*s+16,k+2*s+37],k+2*s+37,5+i,9-3*i,false);
      },deret),
    pola('sisip','Mencari suku di antara dua kolom',
      'Temukan beda per satu indeks. Ambil kolom terdekat agar perkalian kecil.',anchor, i => {
        const k = 3+i, s = 8+i%6;
        return linear([k,k+s,k+s+3,k+2*s],k+s+3,4+2*i,7+i,true);
      },deret),
    pola('mundur','Mundur dari tetangga kanan',
      'Saat satu kolom sesudah tanda tanya sudah diketahui, mundur satu langkah dari sana.',
      'Uₖ₋₁ = Uₖ − d. Jika d negatif, mundur berarti menambah nilai.',i => {
        const k = 5+i;
        return linear([k,k+3,k+4,k+7,k+8,k+9],k+7,i%2?-(5+i):9+i,120-i*7,true);
      },deret),
    pola('turun','Beda negatif dan perubahan tanda',
      'Jaga tanda beda saat nilai menurun. Nomor suku bertambah meski nilainya melewati nol.',anchor,i => {
        const k = 10+i, d = -7-i;
        return linear([k,k+5,k+9,k+11,k+22+i],k+22+i,d,-d*(k+10)+3,false);
      },deret),
    pola('pengali','Pengali mengikuti nomor suku',
      'Jika beda tidak tetap, cek rasio suku berturut-turut. Di sini setiap nilai dikali nomor suku tujuan.',
      'Uₙ = n × Uₙ₋₁. Dari Uₖ kalikan berturut-turut dengan k + 1 sampai n.', i => {
        const v = 6+2*i, n = i%2 ? 7 : 6;
        const a = [0,0,v];
        for(let k=3;k<=n;k++) a.push(k*a[k-1]);
        const y = a[n], steps = ways(
          `Dari ${v} ke ${a[3]} dikali 3, lalu ke ${a[4]} dikali 4. Lanjutkan ${a[4]} × 5 × 6${n===7?' × 7':''} = ${fmt(y)}.`,
          `Uₙ = U₂ × n! ÷ 2! = ${v} × ${n===7?'5.040':'720'} ÷ 2 = ${fmt(y)}.`,
          `Tiap tahap menggandakan jumlah kelompok sesuai nomor baru. Suku kelima bernilai ${fmt(a[5])}, jadi suku keenam ${fmt(a[6])}${n===7?', lalu suku ketujuh '+fmt(y):''}.`);
        return { ...numeric(`Mulai dari suku ketiga, setiap suku diperoleh dengan mengalikan suku sebelumnya dengan nomor suku yang dituju. Berapa nilai suku ke-${n}?`,y,[a[n-1],y+n,y*2,y-a[n-1],y+v],steps),
          sequenceTable:[[2,v],[3,a[3]],[4,a[4]],[n,null]] };
      },deret)
  ]);

  // Bentuk lima persamaan yang hampir sama. Empat pengecoh meleset
  // pada tepat satu faktor. Tidak ada penilaian lewat pembulatan desimal.
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const pairText = ([a,b,c,d],op) => `${a} ${op} ${b} = ${c} ${op} ${d}`;
  function pair(i, op, prompt, build, explain) {
    const rows = Array.from({length:5},(_,j)=>build(i*5+j));
    const right = (i*3+1)%5;
    const options = rows.map((tuple,j)=>{
      const row = tuple.slice();
      if (j !== right) row[(i+j)%4] += [1,-2,3,-1,2][j];
      return pairText(row,op);
    });
    const target = options[right];
    const question = i===3 ? `Mengapa kedua ruas pada ${target} bernilai sama?`
      : `${prompt} Pilih satu pasangan yang setara.`;
    return answers(question,target,options.filter((_,j)=>j!==right),...explain(...rows[right]));
  }
  function quotient(i,prompt,base) {
    return pair(i,':',prompt,base,(a,b,c,d)=>{
      const u = gcd(a,b), v = gcd(c,d);
      return ways(
        `Pilih ${a} : ${b} = ${c} : ${d}. Bagi kedua angka kiri dengan ${u} dan kedua angka kanan dengan ${v}. Keduanya menjadi ${a/u} : ${b/u}.`,
        `Untuk a : b = c : d, uji a × d = b × c. Di sini ${a} × ${d} = ${b} × ${c} = ${fmt(a*d)}.`,
        `Angka depan dan belakang berubah dengan faktor yang sama, yaitu ${v/gcd(u,v)}/${u/gcd(u,v)}. Besar satu bagian tetap, meski ukuran kelompok berubah.`);
    });
  }
  function product(i,prompt,base) {
    return pair(i,'×',prompt,base,(a,b,c,d)=>{
      const g = gcd(a,c), x = a/g, y = c/g;
      return ways(
        `Pilih ${a} × ${b} = ${c} × ${d}. Coret faktor ${g} dari ${a} dan ${c}, sehingga tinggal ${x} × ${b} = ${y} × ${d} = ${fmt(x*b)}.`,
        `Jika a × b = c × d, maka d = (a ÷ c) × b. Di sini d = (${x} × ${b}) ÷ ${y} = ${d}.`,
        `Faktor pertama berubah menjadi ${y}/${x} kali, faktor kedua menjadi ${x}/${y} kali. Perubahannya saling meniadakan sehingga kedua hasilnya ${fmt(a*b)}.`);
    });
  }
  const ratioRule = 'a : b = c : d jika a × d = b × c, dengan b dan d tidak nol.';
  add('Numerik','hasil-bagi','Menyamakan Hasil Pembagian',hitung,[
    pola('kecil','Rasio kecil dengan penyebut besar',
      'Bila ruas kiri kurang dari 1, ruas kanan juga harus kurang dari 1. Sederhanakan keduanya.',ratioRule,
      i=>quotient(i,'Dua tim membandingkan pemakaian bahan per unit.',j=>{
        const a=2+j%7,b=a+13+j%9,k=5+j,l=7+j;
        return [a*k,b*k,a*l,b*l];
      })),
    pola('silang','Kali silang untuk rasio yang berdekatan',
      'Coret faktor yang sama pada dua hasil kali silang sebelum menghitung.',ratioRule,
      i=>quotient(i,'Setiap baris memuat dua perhitungan pembagian.',j=>{
        const x=17+j,y=x+1,k=3+j%6,l=k+2;
        return [x*k,y*k,x*l,y*l];
      })),
    pola('skala','Perubahan skala pada dua bilangan',
      'Cari perubahan dari pembagi pertama ke pembagi kedua, lalu cek apakah bilangan yang dibagi ikut berubah dengan faktor yang sama.',
      'a : b = (ka) : (kb), untuk k dan b tidak nol.',
      i=>quotient(i,'Panitia memeriksa apakah jatah per kelompok sama dalam dua rancangan.',j=>{
        const x=35+j*2,y=6+j%7,k=3+j%4;
        return [x*k,y*k,x*(k+1),y*(k+1)];
      })),
    pola('pembagi','Cari pembagi yang hilang',
      'Ubah ruas yang lengkap menjadi rasio sederhana. Pertahankan skala saat mencari pembagi.',ratioRule,i=>{
        const p=5+i,q=p+4,k=9+i,l=16+2*i,a=p*k,b=q*k,c=p*l,d=q*l;
        return numeric(`Tentukan x agar ${a} : ${b} = ${c} : x.`,d,[b,d+q,d-q,c,d+1],ways(
          `Sederhanakan kiri menjadi ${p} : ${q}. Karena ${c} = ${p} × ${l}, maka x = ${q} × ${l} = ${d}.`,
          `${a} × x = ${b} × ${c}, sehingga x = ${b} × ${c} ÷ ${a} = ${d}.`,
          `Bilangan pertama naik dari ${k} bagian menjadi ${l} bagian. Pembaginya harus naik sebanding agar jatah tetap.`));
      }),
    pola('satuan','Harga per unit pada dua kemasan',
      'Bandingkan harga per unit setelah satuan disamakan. Harga dan jumlah harus sama-sama dikali atau dibagi faktor yang sama.',
      'Harga baru = harga awal × jumlah baru ÷ jumlah awal.',i=>{
        const p=17+2*i,q=31+i,k=350+i*50,a=p*k,y=q*k;
        return numeric(`Paket ${p} pulpen berharga Rp${fmt(a)}. Jika harga per pulpen sama, berapa rupiah harga paket ${q} pulpen?`,y,[y+k,y-k,y+2*k,y-2*k],ways(
          `Satu pulpen berharga Rp${fmt(a)} ÷ ${p} = Rp${fmt(k)}. Kalikan ${q} menjadi Rp${fmt(y)}.`,
          `${fmt(a)} : ${p} = x : ${q}. Maka x = ${fmt(a)} × ${q} ÷ ${p} = ${fmt(y)}.`,
          `Paket kedua memuat ${q-p} pulpen tambahan. Tambahkan Rp${fmt((q-p)*k)} pada harga semula untuk mendapat Rp${fmt(y)}.`));
      })
  ]);
  const factorRule = 'a × b = (a ÷ k) × (b × k), dengan k tidak nol.';
  add('Numerik','hasil-kali','Menyamakan Hasil Perkalian',hitung,[
    pola('ganda','Gandakan satu faktor dan bagi dua yang lain',
      'Cari faktor yang menjadi dua kali lipat. Pasangannya harus tinggal separuh.',factorRule,
      i=>product(i,'Setiap pasangan menunjukkan dua cara menyusun barang.',j=>{
        const a=41+j*2,b=26+j;
        return [2*a,b,a,2*b];
      })),
    pola('tukar','Tukar faktor persekutuan',
      'Lihat hubungan antarfaktor pertama. Jika berubah dari tiga bagian menjadi lima bagian, faktor kedua harus berubah dari lima menjadi tiga.',factorRule,
      i=>product(i,'Periksa kesetaraan hasil kali tanpa menghitung semua produk.',j=>{
        const a=27+j,b=14+2*j;
        return [3*a,5*b,5*a,3*b];
      })),
    pola('ratusan','Pindahkan faktor untuk membentuk ratusan',
      'Pasangkan 25 dengan 4 atau 125 dengan 8. Periksa sisa faktor di ruas lain.',factorRule,
      i=>product(i,'Carilah kesetaraan dengan mengelompokkan faktor pembentuk ratusan atau ribuan.',j=>{
        const a=(j%2?125:25), k=(j%2?8:4), b=19+j;
        return [a,k*b,k*a,b];
      })),
    pola('hilang','Menentukan faktor yang hilang',
      'Coret faktor bersama di kedua ruas sebelum mengalikan.', 'a × b = c × x menghasilkan x = (a ÷ c) × b jika c ≠ 0.',i=>{
        const k=17+3*i,m=13+i,a=7*k,b=5*m,c=5*k,y=7*m;
        return numeric(`Berapakah nilai x agar ${a} × ${b} = ${c} × x?`,y,[b,y-7,y+7,y+5],ways(
          `Bagi ${a} dan ${c} dengan ${k}. Tersisa 7 × ${b} = 5 × x. Bagi ${b} dengan 5, lalu kalikan 7 menjadi ${y}.`,
          `x = (${a} × ${b}) ÷ ${c} = 7 × ${m} = ${y}.`,
          `Faktor pertama turun dari tujuh bagian menjadi lima. Agar jumlah barang tetap, faktor kedua naik dari 5 × ${m} ke 7 × ${m}.`));
      }),
    pola('luas','Luas tetap dengan panjang dan lebar berbeda',
      'Sederhanakan perbandingan panjang lama dan baru. Lebar berubah dengan faktor kebalikan.',
      'Panjang awal × lebar awal = panjang baru × lebar baru.',i=>{
        const k=11+i,m=16+i,p=4*k,l=9*m,r=6*k,y=6*m;
        return numeric(`Dua lahan berbentuk persegi panjang luasnya sama. Lahan pertama berukuran ${p} m × ${l} m. Jika salah satu sisi lahan kedua ${r} m, berapa meter sisi lainnya?`,y,[l,y-6,y+6,y+3],ways(
          `Sederhanakan ${p} : ${r} menjadi 2 : 3. Ambil dua pertiga dari ${l}, yaitu ${y} m.`,
          `Lebar baru = (${p} × ${l}) ÷ ${r} = ${y} m.`,
          `Sisi pertama menjadi satu setengah kali semula. Agar luas tetap, sisi kedua harus menyusut menjadi dua pertiga dari ${l} m.`));
      })
  ]);
})();
