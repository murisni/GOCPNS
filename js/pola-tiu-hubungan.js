/* Pengayaan hubungan bahasa dan pola huruf. */
(() => {
  const { add, answers, ways } = window.CPNSTiuPola;
  const options = { extension: true, enrichment: true };
  const relationships = [
    ['sebab','Sebab dan akibat','pemicu → akibat', ([a,b])=>`${a} dapat menyebabkan ${b}.`, [
      ['Korsleting','kebakaran'], ['Kekeringan','gagal panen'], ['Embun beku','kerusakan tanaman'], ['Angin kencang','atap terlepas'],
      ['Hujan deras','banjir'], ['Longsor','jalan terputus'], ['Gesekan','panas']
    ]],
    ['fungsi','Alat dan fungsi','alat → tugas', ([a,b])=>`${a} dipakai untuk ${b}.`, [
      ['Kompas','menentukan arah'], ['Termometer','mengukur suhu'], ['Gunting','memotong kertas'], ['Kaca pembesar','memperbesar tampilan benda kecil'],
      ['Timbangan','menimbang massa'], ['Saringan','memisahkan ampas'], ['Kunci pas','memutar mur']
    ]],
    ['bagian','Bagian dan keseluruhan','komponen → benda utuh', ([a,b])=>`${a} adalah bagian dari ${b}.`, [
      ['Roda','mobil'], ['Kelopak','bunga'], ['Halaman','buku'], ['Senar','gitar'],
      ['Pedal','sepeda'], ['Gagang','pintu'], ['Tuts','piano']
    ]],
    ['profesi','Profesi dan tempat kerja','profesi → tempat bertugas', ([a,b])=>`${a} biasa bekerja di ${b}.`, [
      ['Koki','dapur'], ['Hakim','pengadilan'], ['Pustakawan','perpustakaan'], ['Apoteker','apotek'],
      ['Astronom','observatorium'], ['Arsiparis','pusat arsip'], ['Kurator museum','museum']
    ]],
    ['tingkat','Tingkatan dan urutan','satuan lebih kecil → satuan lebih besar', ([a,b])=>`${a} adalah satuan yang lebih kecil daripada ${b}.`, [
      ['Detik','menit'], ['Jam','hari'], ['Hari','pekan'], ['Bulan','tahun'],
      ['Sentimeter','meter'], ['Mililiter','liter'], ['Gram','kilogram']
    ]]
  ];
  const wordPair = pair => pair.join(' : ');
  const capital = word => word[0].toUpperCase() + word.slice(1);
  const reversedSentences = [
    ([a,b]) => `${capital(b)} dapat dipicu oleh ${a.toLowerCase()}.`,
    ([a,b]) => `Untuk ${b}, gunakan ${a.toLowerCase()}.`,
    ([a,b]) => `${capital(b)} memiliki bagian berupa ${a.toLowerCase()}.`,
    ([a,b]) => `${capital(b)} adalah tempat bekerja seorang ${a.toLowerCase()}.`,
    ([a,b]) => `${capital(b)} adalah satuan yang lebih besar daripada ${a.toLowerCase()}.`
  ];
  function analogy(index, i) {
    const [, , relation, sentence, pairs] = relationships[index];
    // Sisihkan satu contoh acuan khusus untuk Hint.
    const left = i === 3 ? pairs.length - 1 : i % (pairs.length - 1);
    const reference = pairs[left];
    const match = pairs[(left + 1 + Math.floor(i/(pairs.length - 1))) % pairs.length];
    const write = i%2 ? sentence : wordPair;
    const wrong = relationships.filter((_, j) => j!==index)
      .map(([, , , describe, examples], j) => (i%2 ? describe : wordPair)(examples[(i+j)%examples.length]));
    wrong[i%4] = i%2 ? reversedSentences[index](match) : wordPair(match.slice().reverse());
    const prompt = i%2
      ? `“${write(reference)}”\nKalimat mana yang mempunyai hubungan logis dengan arah yang sama?`
      : `${write(reference)}\nPasangan mana yang mempunyai hubungan logis dengan arah yang sama?`;
    return answers(prompt,write(match),wrong,...ways(
      `Ucapkan kalimat penghubung: “${sentence(reference)}” Lalu pakai hubungan yang sama pada pilihan yang tersedia.`,
      `Hubungan yang dicari ialah ${relation}. Pilihan yang cocok: ${write(match)}`,
      `“${sentence(match)}” Sisi kiri harus memiliki peran yang sama seperti sisi kiri contoh. Menukar urutan mengubah relasinya.`));
  }
  const verbal = 'Verbal - Analogi Bahasa';
  add('Verbal','analogi-bahasa','Analogi Kata dan Kalimat',verbal,relationships.map(([id,title,rule],i)=>[
    id,title,'Hubungkan sisi kiri ke kanan dengan kalimat yang spesifik dan terapkan urutannya pada pilihan.',rule,n=>analogy(i,n),verbal,8
  ]),options);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', wrap = n => ((n % 26) + 26) % 26;
  const letter = n => alphabet[wrap(n)];
  const index = n => (wrap(n) + 1);
  function sequence(values, n, fast, rule, why) {
    const target = values[n], correct = letter(target);
    return answers(`Urutan alfabet kembali ke A setelah Z. Tentukan huruf yang mengisi tanda tanya.\n${values.map((x,i)=>i===n?'?':letter(x)).join(', ')}.`,correct,
      [-2,-1,1,2].map(d=>letter(target+d)),...ways(fast,rule,why));
  }
  const letters = 'Numerik - Deret Huruf';
  add('Numerik','deret-huruf','Deret Huruf · EJOTY',letters,[
    ['tetap','Langkah tetap maju','Ubah huruf menjadi posisi alfabet dan bandingkan kenaikannya.','E = 5, J = 10, O = 15, T = 20, Y = 25.',i=>{
      const start=i+1, step=2+i%5, values=Array.from({length:5},(_,j)=>start+step*j);
      return sequence(values,4,`Setiap huruf maju ${step} posisi. Dari ${letter(values[3])} maju lagi menjadi ${letter(values[4])}.`,
        `Posisi ${index(values[3])} + ${step} = ${index(values[3])+step}. Jika lebih dari 26, kurangi 26.`,'Jarak yang sama berlaku pada semua pasangan berturut-turut, termasuk melewati Z.');
    },letters,8],
    ['mundur','Langkah tetap mundur','Hitung gerakan ke belakang dengan A–Z sebagai lingkaran.','Satu langkah mundur dari A tiba di Z.',i=>{
      const start=25-i, step=3+i%6, values=Array.from({length:5},(_,j)=>start-step*j);
      return sequence(values,4,`Mundur ${step} posisi lagi dari ${letter(values[3])}. Tiba di ${letter(values[4])}.`,
        `Posisi ${index(values[3])} − ${step}. Bila kurang dari 1, tambah 26.`,'Jumlah langkah antarsuku tetap. Gunakan arah mundur ketika melalui batas alfabet.');
    },letters,8],
    ['selang','Selang dua langkah','Pisahkan gerakan ganjil dan genap.','Ulang dua perubahan dengan urutan tetap.',i=>{
      const a=3+i%4,b=2+i%3, values=[i];
      for (let j=0;j<6;j++) values.push(values[j]+(j%2?-b:a));
      return sequence(values,6,`Gerakannya maju ${a} lalu mundur ${b}. Langkah terakhir mundur ${b}, jadi ${letter(values[6])}.`,
        `Perubahan berpasangan: +${a}, −${b}, +${a}, −${b}, +${a}, −${b}.`,'Periksa dua putaran lengkap sebelum memakai pola pada putaran berikutnya.');
    },letters,8],
    ['dua-larik','Pisahkan posisi ganjil dan genap','Lihat nomor suku dan pisahkan dua barisan.','Posisi ke-7 mengikuti larik 1, 3, 5, 7.',i=>{
      const step=2+i%4, offset=3+i%5, values=Array.from({length:7},(_,j)=>j%2 ? i+offset-2*Math.floor(j/2) : i+step*j/2);
      return sequence(values,6,`Larik ganjil: ${[0,2,4].map(j=>letter(values[j])).join(', ')}. Maju ${step} posisi sekali lagi menjadi ${letter(values[6])}.`,
        `Posisi ganjil bertambah ${step}; posisi genap berkurang 2.`,'Suku yang ditanya berada di larik ganjil. Bandingkan dengan suku kelima dalam larik yang sama.');
    },letters,8],
    ['bertambah','Jarak antarsuku bertambah','Tulis daftar selisih, lalu lihat perubahan selisihnya.','Selisih mula-mula naik satu pada tiap langkah.',i=>{
      const step=2+i%5, values=[i];
      for(let j=0;j<4;j++) values.push(values[j]+step+j);
      return sequence(values,4,`Tiga gerakan awal +${step}, +${step+1}, +${step+2}. Lanjutkan +${step+3} sehingga hasilnya ${letter(values[4])}.`,
        `d berikutnya = d sebelumnya + 1 = ${step+3}.`,'Huruf memang bergerak alfabetis, tetapi jumlah lompatan membesar. Cek pola selisihnya sebelum memilih.');
    },letters,8]
  ],options);
})();
