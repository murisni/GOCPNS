/* Latihan tambahan yang memakai hasil sama mungkin dan perhitungan eksak. */
(() => {
  const { add, answers, number, ways } = window.CPNSTiuPola;
  const sub = 'Numerik - Peluang dan Kombinatorika';
  const fmt = n => n.toLocaleString('id-ID');
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const frac = (a,b) => {
    const k = gcd(a,b);
    return b/k === 1 ? String(a/k) : `${a/k}/${b/k}`;
  };
  function probability(q, a, b, common, fast, rule, why) {
    const right = frac(a,b);
    const options = [...new Set([...common, 1, 2, 3, 4, 5].filter(n=>n>=0 && n<=b).map(n=>frac(n,b)))];
    return answers(q, right, options.filter(p=>p!==right).slice(0,4), ...ways(fast, rule, why));
  }
  const combinations = (n,k) => {
    let result = 1;
    for(let j=1;j<=k;j++) result = result*(n-j+1)/j;
    return Math.round(result);
  };
  add('Numerik','peluang-kombinatorika','Permutasi, Kombinasi, dan Peluang',sub,[
    ['urutan','Jabatan berbeda atau kode tanpa pengulangan','Isi setiap posisi sesuai banyak pilihan yang masih tersedia.','P(n,r) = n × (n−1) × … untuk r posisi.',i=>{
      const n=6+i, pos=i%3+2;
      const factors=Array.from({length:pos},(_,j)=>n-j), value=factors.reduce((x,y)=>x*y,1);
      const wrong=[combinations(n,pos),n**pos,value-n,n*pos];
      const roles=['ketua','sekretaris','bendahara','koordinator'].slice(0,pos).join(', ');
      const q=i%2 ? `Dari ${n} peserta, panitia akan memilih ${roles}. Satu orang mengisi paling banyak satu jabatan. Berapa susunan yang mungkin?`
        : `Ada ${n} simbol berbeda untuk menyusun penanda ${pos} posisi. Setiap posisi diisi satu simbol dan simbol tidak boleh berulang. Berapa penanda berbeda?`;
      return number(q,value,wrong,...ways(
        `Hitung pilihan setiap posisi: ${factors.join(' × ')} = ${fmt(value)}.`,
        `Gunakan P(${n},${pos}) karena posisi dapat dibedakan.`,
        'Ketika dua orang atau simbol bertukar posisi, susunan berubah. Setiap pemilihan juga mengurangi pilihan di posisi berikutnya.'));
    },sub,8],
    ['tanpa-urutan','Memilih tim dan menghitung jabat tangan','Tentukan apakah menukar dua orang menghasilkan tim baru.','C(n,r) = P(n,r) ÷ r!.',i=>{
      const n=7+i, k=i%2?2:3, value=combinations(n,k);
      const wrong=[value*(k===2?2:6),combinations(n-1,k),combinations(n+1,k),value+1];
      const q=k===2 ? `Sebanyak ${n} orang berjabat tangan. Setiap pasangan berjabat tangan tepat sekali. Berapa total jabat tangan?`
        : `Dari ${n} calon dipilih ${k} anggota delegasi tanpa pembagian jabatan. Berapa delegasi berbeda yang dapat dipilih?`;
      return number(q,value,wrong,...ways(
        `Pilih ${k} dari ${n} tanpa urutan. Hasilnya ${fmt(value)}.`,
        `Hitung C(${n},${k}) = ${n}! ÷ (${k}! × (${n} − ${k})!) = ${fmt(value)}.`,
        `Urutan orang tidak menghasilkan kelompok baru. Semua urutan internal kelompok mewakili pilihan yang sama.`));
    },sub,8],
    ['dadu','Jumlah dua dadu dan pasangan berurutan','Hitung pasangan angka yang jumlahnya sama dengan target.','P(A) = banyak pasangan yang cocok ÷ seluruh pasangan.',i=>{
      const n=6+2*(i%4), sum=4+Math.floor(i/4)+(i%2?3:0);
      const a=Math.max(1,sum-n), b=Math.min(n,sum-1), count=b-a+1, total=n*n;
      return probability(`Dua dadu adil berbeda warna masing-masing bernomor 1 sampai ${n}. Berapa peluang jumlah kedua angka tepat ${sum}?`,
        count,total,[count-1,count+1,count*2,n],`Angka dadu pertama dapat berkisar dari ${a} hingga ${b}. Untuk tiap angka itu, dadu kedua punya tepat satu pasangan.`,
        `Ada ${count} pasangan dari ${n} × ${n} = ${total}, sehingga peluangnya ${frac(count,total)}.`,
        'Kedua dadu dapat dibedakan. Pasangan (1, 3) dan (3, 1) dihitung sebagai dua hasil jika keduanya memenuhi.');
    },sub,8],
    ['koin','Melengkapi peluang dengan kejadian lawan','Untuk “sedikitnya satu”, hitung lebih dulu kejadian tanpa keberhasilan.','P(sedikitnya satu) = 1 − P(tidak satu pun).',i=>{
      const n=3+Math.floor(i/4), count=i%4, total=2**n, atLeast=count%2===0;
      const success= count<2 ? 'gambar' : 'angka', good=atLeast?total-1:combinations(n,1);
      return probability(`Sebanyak ${n} koin adil dilempar bersamaan. Berapa peluang muncul ${atLeast?'sedikitnya satu':'tepat satu'} sisi ${success}?`,
        good,total,[1,n,total-n,total-2],
        atLeast?`Hanya satu hasil tanpa sisi ${success}. Kurangi dari ${total} hasil.`:`Pilih satu dari ${n} posisi untuk sisi ${success}. Posisi lainnya harus sisi lawan.`,
        `Jumlah hasil adalah 2^${n} = ${total}. Kejadian yang diminta punya ${good} hasil, jadi peluang ${frac(good,total)}.`,
        atLeast?'Jumlah semua kejadian dan komplemennya adalah satu. Menghitung satu kejadian lawan lebih singkat.':'“Tepat satu” menentukan seluruh sisi lainnya. “Sedikitnya satu” juga menerima dua atau lebih.');
    },sub,8],
    ['bola','Bola tanpa pengembalian dan urutan warna','Kurangi jumlah total setelah bola pertama diambil. Untuk warna berbeda, cek kedua urutan.', 'Jika urutan kejadian saling lepas, jumlahkan peluangnya.',i=>{
      const r=3+i, b=4+i%7, all=r+b, anyOrder=i%2===0;
      const value=anyOrder?2*r*b:r*(r-1), total=all*(all-1);
      return probability(`Kotak berisi ${r} bola merah dan ${b} bola biru. Dua bola diambil berturut-turut tanpa pengembalian. Berapa peluang ${anyOrder?'kedua bola berbeda warna':'keduanya merah'}?`,
        value,total,[r*b,b*(b-1),r*r,all],
        anyOrder?`Hitung merah lalu biru, serta biru lalu merah. Pembilangnya masing-masing ${r} × ${b}.`:`Merah pertama punya ${r} pilihan, merah kedua tinggal ${r-1}.`,
        `Peluang = ${value} ÷ (${all} × ${all-1}) = ${frac(value,total)}.`,
        'Bola pertama sudah keluar. Total pilihan pada penarikan kedua berkurang satu. Warna yang masih tersedia ditentukan oleh hasil penarikan pertama.');
    },sub,8]
  ],{ extension: true, enrichment: true });
})();
