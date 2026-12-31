/* Soal latihan tambahan buatan GOCPNS. Bukan bocoran atau daftar pola resmi.
   Kompetensi: KepmenPANRB 674/2026, Lampiran I huruf F.
   Indeks berikut sengaja di luar contoh, latihan, hint, tes dan review buku. */
(function () {
  const catalog = window.CPNSSkdPatterns;
  const { variantRegistry, number, answers } = window.CPNSTiuPola;
  const bank = { TWK: [], TIU: [], TKP: [] };
  const studies = {};
  const approved = {
    'tiu-pola-silogisme-semua': [9,10,11,12],
    'tiu-pola-silogisme-terpisah': [9,10,11,12],
    'tiu-pola-silogisme-irisan-belum-pasti': [9,10,11,12],
    'tiu-pola-silogisme-konversi-sebagian': [9,10,11,12],
    'tiu-pola-silogisme-invers': [9,10,11,12],
    'tiu-pola-silogisme-atau': [9,10,11,12],
    'tiu-pola-silogisme-de-morgan': [9,10,11,12],
    'tiu-pola-silogisme-ekuivalensi': [9,10,11,12],
    'tiu-pola-induktif-dua-hasil': [9,10,11,12],
    'tiu-pola-induktif-prediksi': [9,10,11,12],
    'tiu-pola-analitis-cocok': [9,10,11,12],
    'tiu-pola-berhitung-akar-bertingkat': [9,10,11,12],
    'tiu-pola-berhitung-bentuk-dua-akar': [9,10,11,12],
    'tiu-pola-berhitung-selisih-dua-akar': [9,10,11,12],
    'tiu-pola-berhitung-akar-tanda': [9,10,11,12],
    'tiu-pola-berhitung-rasionalisasi': [9,10,11,12],
    'tiu-pola-berhitung-pangkat-sama': [9,10,11,12],
    'tiu-pola-berhitung-bagi-pecahan': [9,10,11,12],
    'tiu-pola-berhitung-kpk': [9,10,11,12],
    'tiu-pola-berhitung-fpb': [9,10,11,12],
    'tiu-pola-deret-beda': [9,10,11,12],
    'tiu-pola-deret-rasio-negatif': [9,10,11,12],
    'tiu-pola-deret-tabel-indeks-lompat': [13,14,15,16],
    'tiu-pola-deret-tabel-mundur-negatif': [13,14,15,16],
    'tiu-pola-deret-tabel-turun-lewati-nol': [13,14,15,16],
    'tiu-pola-deret-tabel-cari-indeks': [13,14,15,16],
    'tiu-pola-deret-tabel-ganjil-genap': [13,14,15,16],
    'tiu-pola-deret-tabel-siklus-dua': [13,14,15,16],
    'tiu-pola-deret-tabel-beda-kedua': [13,14,15,16],
    'tiu-pola-deret-tabel-siklus-tiga': [13,14,15,16],
    'tiu-pola-perbandingan-kali-silang': [9,10,11,12],
    'tiu-pola-perbandingan-faktor-bersama': [9,10,11,12],
    'tiu-pola-perbandingan-akar': [9,10,11,12],
    'tiu-pola-perbandingan-tanda-belum-pasti': [9,10,11,12],
    'tiu-pola-perbandingan-tiga-laju': [9,10,11,12],
    'tiu-pola-cerita-persen-balik': [9,10,11,12],
    'tiu-pola-cerita-kerja-bertahap': [9,10,11,12],
    'tiu-pola-cerita-menyusul': [9,10,11,12],
    'tiu-pola-cerita-skala': [9,10,11,12],
    'tiu-pola-kotak-angka-jumlah-konstan': [9,10,11,12],
    'tiu-pola-kotak-angka-selisih-lalu-kali': [9,10,11,12],
    'tiu-pola-kotak-angka-produk-koreksi': [9,10,11,12],
    'tiu-pola-kotak-angka-piramida-jumlah': [9,10,11,12],
    'tiu-pola-kotak-angka-dua-arah-aritmetika': [9,10,11,12],
    'tiu-pola-kotak-angka-diagonal-sama': [9,10,11,12],
    'tiu-pola-serial-putar-tetap': [11],
    'tiu-pola-serial-warna-arah': [11],
    'tiu-pola-analogi-putar': [11],
    'tiu-pola-analogi-cermin-datar': [9,10,11,12],
    'tiu-pola-cerita-lanjutan-papasan-terlambat': [9,10,11,12],
    'tiu-pola-cerita-lanjutan-rata-pulang-pergi': [9,10,11,12],
    'tiu-pola-cerita-lanjutan-target-setelah-jeda': [9,10,11,12],
    'tiu-pola-cerita-lanjutan-kapasitas-dua-keadaan': [9,10,11,12],
    'tiu-pola-logika-lanjutan-negasi-ada': [9,10,11,12],
    'tiu-pola-logika-lanjutan-syarat-hanya-jika': [9,10,11,12],
    'tiu-pola-logika-lanjutan-gagal-implikasi': [9,10,11,12],
    'tiu-pola-logika-lanjutan-implikasi-atau': [9,10,11,12],
    'tiu-pola-suku-n-loncat': [13,14,15,16],
    'tiu-pola-suku-n-sisip': [13,14,15,16],
    'tiu-pola-suku-n-mundur': [13,14,15,16],
    'tiu-pola-suku-n-turun': [13,14,15,16],
    'tiu-pola-suku-n-pengali': [13,14,15,16],
    'tiu-pola-hasil-bagi-kecil': [13,14,15,16],
    'tiu-pola-hasil-bagi-silang': [13,14,15,16],
    'tiu-pola-hasil-bagi-skala': [13,14,15,16],
    'tiu-pola-hasil-bagi-pembagi': [13,14,15,16],
    'tiu-pola-hasil-bagi-satuan': [13,14,15,16],
    'tiu-pola-hasil-kali-ganda': [13,14,15,16],
    'tiu-pola-hasil-kali-tukar': [13,14,15,16],
    'tiu-pola-hasil-kali-ratusan': [13,14,15,16],
    'tiu-pola-hasil-kali-hilang': [13,14,15,16],
    'tiu-pola-hasil-kali-luas': [13,14,15,16],
    'tiu-pola-analitis-tiga-data-jadwal-tugas': [23,24,25,26],
    'tiu-pola-analitis-tiga-data-ruangan-divisi': [23,24,25,26],
    'tiu-pola-analitis-tiga-data-tugas-berantai': [23,24,25,26],
    'tiu-pola-analitis-tiga-data-batas-slot': [23,24,25,26],
    'tiu-pola-analitis-tiga-data-uji-kondisi': [23,24,25,26],
    'tiu-pola-numerik-terapan-lanjutan-operator': [23,24,25,26],
    'tiu-pola-numerik-terapan-lanjutan-pakan': [23,24,25,26],
    'tiu-pola-numerik-terapan-lanjutan-bangun-gabungan': [23,24,25,26],
    'tiu-pola-numerik-terapan-lanjutan-modus': [23,24,25,26],
    'tiu-pola-numerik-terapan-lanjutan-rasio-berantai': [23,24,25,26],
  };
  for (const [id, indices] of Object.entries(approved)) {
    const { make } = variantRegistry.get(id);
    for (const i of indices) { const q = make(i); bank.TIU.push({ ...q, trick: q.trick || q.studyHint.rule, coverage2026: 'variant' }); }
  }
  function question(id, i, data, practice = false) {
    const pattern = catalog.get(id);
    if (!pattern) throw Error('Pola penguatan tidak ditemukan: ' + id);
    const raw = [data.correct, ...data.distractors];
    if (new Set(raw).size !== 5 || raw.some(o => !o || /undefined|NaN|Infinity/.test(o))) throw Error('Opsi penguatan rusak: ' + id + ':' + i);
    const shift = (i*2+id.length)%5;
    const options = raw.slice(shift).concat(raw.slice(0,shift));
    const scores = options.map(o => pattern.cat === 'TKP' ? 5-raw.indexOf(o) : o===data.correct ? 5 : 0);
    return { id: 'SKD-PENGUATAN-' + id + '-' + i, category: pattern.cat, examType:'SKD', sub: catalog.subs[pattern.skill],
      fam:id, patternId:id, materiId:pattern.topicId, q:data.q, svg:data.svg, options, scores, ans:options.indexOf(data.correct),
      explanation:data.steps.join(' '), solutionSteps:data.steps, trick: data.steps[0],
      ...(['tiu-banding-selisih-kuadrat', 'tiu-banding-persentase-sepadan', 'tiu-deret-jumlah-ke-suku'].includes(id) ? { revision: 2 } : {}),
      ...(data.reasons ? {reasons: options.map(o => data.reasons[raw.indexOf(o)])} : {}),
      ...(practice ? {coveragePractice:true} : {coverage2026:'variant'}) };
  }
  // Dua latihan dan satu contoh tidak masuk bank TO.
  function study(id, rule, variants, count = 8) {
    const items = Array.from({length:count}, (_, i) => question(id, i, variants(i), i<3));
    const p=catalog.get(id);
    const topic=window.MATERI.find(t=>t.id===p.topicId);
    if (!topic) throw Error('Materi penguatan tidak ditemukan: '+p.topicId);
    studies[id] = { rule, example:items[0], quiz:items.slice(1,3) };
    (topic.coverageStudy ||= []).push({id, ...studies[id]});
    bank[p.cat].push(...items.slice(3));
  }
  const nitem=(q,x,steps,opts=[x-2,x-1,x+1,x+2])=>number(q,x,opts,...steps);
  const sequence=(rows)=>rows.join(', ');

  study('tiu-deret-larik-pangkat','Pisahkan dua larik berdasarkan ganjil/genap. Salah satu dapat memakai pangkat, lainnya aritmetika.',i=>{
    const a=2+i,b=31+i,d=3+i,x=(a+3)**2;
    return nitem('Lengkapi dua deret berselang-seling. '+sequence([a*a,b,(a+1)**2,b+d,(a+2)**2,b+2*d,'…']),x,
      ['Suku ganjil adalah kuadrat bilangan berurutan; suku genap bertambah '+d+'.', 'Suku ganjil berikutnya = '+(a+3)+'² = '+x+'.']);
  });
  study('tiu-deret-kubik','Cari akar pangkat tiga pada suku yang merupakan kubik. Lanjutkan urutan bilangan dasarnya.',i=>{
    const a=2+i,d=1+i%2,x=(a+4*d)**3;
    return nitem('Lengkapi deret kubik berikut: '+sequence(Array.from({length:4},(_,j)=>(a+j*d)**3))+', …',x,
      ['Akar kubik suku-suku berturut-turut '+sequence(Array.from({length:4},(_,j)=>a+j*d))+'.','Bilangan dasar berikutnya '+(a+4*d)+', kubiknya '+x+'.']);
  });
  study('tiu-deret-geometri','Rasio tetap berarti setiap suku diperoleh dengan mengalikan suku sebelumnya.',i=>{
    const a=3+i,r=2+i%3,x=a*r**5;
    return nitem('Lengkapi deret dengan rasio tetap: '+sequence(Array.from({length:5},(_,j)=>a*r**j))+', …',x,
      ['Rasio adalah '+r+'.','Kalikan suku terakhir '+a*r**4+' dengan '+r+' sehingga diperoleh '+x+'.'],[x/r,x+r,x-r,x*r]);
  });
  study('tiu-deret-kali-tambah', 'Coba bagi dua selisih berurutan untuk menduga pengali, lalu periksa konstanta pada setiap perpindahan.', i => {
    const a = 3 + i, r = 2 + i % 2, c = [1, 4, -1, -2][i % 4];
    const terms = [a];
    for (let j = 0; j < 4; j++) terms.push(r * terms.at(-1) + c);
    const last = terms.at(-1), next = r * last + c;
    return nitem('Lengkapi barisan: ' + sequence(terms) + ', …', next,
      ['Rasio antarsuku berubah. Bandingkan selisih: ' + sequence(terms.slice(1).map((n,j) => n - terms[j])) + '.',
       'Setiap selisih dikali ' + r + '. Uji bentuk ' + r + ' × suku sebelumnya ' + (c < 0 ? '− ' + -c : '+ ' + c) + '; suku berikutnya ' + next + '.'],
      [r * last, r * last - c, last + c, next + 2*r + Math.abs(c)]);
  });
  study('tiu-deret-selisih-kuadrat','Hitung selisih antar suku, lalu uji apakah selisih tersebut bilangan kuadrat berurutan.',i=>{
    const a=15+i,b=2+i,rows=[a];
    for(let j=0;j<4;j++)rows.push(rows.at(-1)+(b+j)**2);
    const x=rows.at(-1)+(b+4)**2;
    return nitem('Beda antarsuku berupa kuadrat bilangan bulat berurutan. Lengkapi: '+sequence(rows)+', …',x,
      ['Beda yang tampak '+sequence(Array.from({length:4},(_,j)=>(b+j)**2))+'.','Beda berikutnya '+(b+4)+'²; hasil '+x+'.']);
  });
  study('tiu-deret-selisih-prima','Selisih dapat mengikuti urutan bilangan prima, bukan bilangan asli biasa.',i=>{
    const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41],start=i,rows=[12+3*i];
    for(let j=0;j<4;j++)rows.push(rows.at(-1)+primes[start+j]);
    const x=rows.at(-1)+primes[start+4];
    return nitem('Beda antarsuku mengikuti bilangan prima berurutan. Lengkapi: '+sequence(rows)+', …',x,
      ['Empat beda adalah '+sequence(primes.slice(start,start+4))+'.','Prima berikutnya '+primes[start+4]+', jadi '+x+'.']);
  });
  study('tiu-banding-selisih-kuadrat','Bandingkan produk faktor simetris dengan kuadrat titik tengah; cukup periksa selisih kuadrat.',i=>{
    const a = 25 + 3*i, d = 2 + i, offset = [2, 0, -3][i % 3];
    const x = a*a - d*d, y = x - offset;
    const relation = offset === 0 ? 'P = Q' : offset > 0 ? 'P > Q' : 'P < Q';
    return answers('P = '+(a-d)+' × '+(a+d)+'. Q = '+a+'² − '+(d*d+offset)+'. Tentukan hubungan P dan Q.',
      relation, ['P < Q', 'P = Q', 'P > Q', 'P = 2Q', 'Hubungan tidak dapat ditentukan'].filter(o => o !== relation),
      'P = '+a+'² − '+d+'² = '+x+'.', 'Q = '+y+', sehingga '+relation+'.');
  });
  study('tiu-banding-persentase-sepadan','Tulis kedua persen sebagai perkalian per seratus. Bandingkan faktor yang tersisa setelah faktor sama dicoret.',i=>{
    const a = 12 + i, b = 45 + 3*i, c = a + [0, 2, -1][i % 3];
    const relation = a === c ? 'P = Q' : a > c ? 'P > Q' : 'P < Q';
    return answers('Bandingkan P = '+a+'% dari '+b+' dan Q = '+b+'% dari '+c+'.', relation,
      ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan tidak dapat ditentukan'].filter(o => o !== relation),
      'P = '+a+' × '+b+' ÷ 100 dan Q = '+c+' × '+b+' ÷ 100.',
      'Karena '+b+'/100 positif dan muncul pada keduanya, cukup bandingkan '+a+' dengan '+c+'. Jadi '+relation+'.');
  });
  study('tiu-banding-pecahan-sekawan','Ubah penyebut akar dengan bentuk sekawan dan bandingkan memakai nilai positif.',i=>{
    const k=5+i,d=2+i%2,top=k*k-d;
    return answers('P = ⟦'+top+'|'+k+' + √'+d+'⟧. Q = '+k+' − √'+d+'. Bandingkan P dan Q.','P = Q',
      ['P > Q','P < Q','P = 2Q','Hubungan tidak dapat ditentukan'],
      'Kalikan pembilang dan penyebut P dengan '+k+' − √'+d+'.','Penyebut menjadi '+top+', sehingga P = '+k+' − √'+d+' = Q.');
  });
  study('tiu-banding-senilai-berbalik','Untuk beban total tetap, banyak pekerja dan lama pekerjaan berbanding terbalik.',i=>{
    const a=3+i,b=4+i,x=5*a*b;
    return answers(a+' pekerja menyelesaikan '+x+' unit dalam '+5*b+' jam. P = jam yang diperlukan '+b+' pekerja dengan laju sama. Q = '+(5*a+1)+' jam.','P < Q',
      ['P > Q','P = Q','P = 2Q','Hubungan tidak dapat ditentukan'],
      'Laju satu pekerja = satu unit/jam. Dengan '+b+' pekerja, diperlukan '+5*a+' jam.','Q lebih banyak satu jam.');
  });
  study('tiu-berhitung-pertidaksamaan','Kali atau bagi pertidaksamaan dengan bilangan negatif membalik tanda; cek batas terbuka.',i=>{
    const a=3+i,b=7+2*i,c=a*b;
    return answers('Tentukan himpunan solusi −'+a+'x + '+c+' > 0.','x < '+b,
      ['x > '+b,'x ≤ '+b,'x ≥ '+b,'x = '+b], 'Pindahkan konstanta: −'+a+'x > −'+c+'.','Bagi dengan −'+a+' sehingga tanda berbalik: x < '+b+'.');
  });
  study('tiu-berhitung-teleskopik','Uraikan setiap pecahan menjadi selisih dua pecahan berurutan; suku di tengah saling menghapus.',i=>{
    const a=2+i,b=a+5,frac=(x,y)=>'⟦'+x+'|'+y+'⟧',terms=Array.from({length:5},(_,j)=>frac(1,(a+j)*(a+j+1)));
    return answers('Hitung '+terms.join(' + ')+'.',frac(5,a*b),[frac(4,a*b),frac(6,a*b),frac(5,(a+1)*b),frac(5,a*(b+1))],
      'Gunakan 1/[n(n+1)] = 1/n − 1/(n+1).','Suku tengah hilang, tersisa '+frac(1,a)+' − '+frac(1,b)+' = '+frac(5,a*b)+'.');
  });
  study('tiu-deret-jumlah-aritmetika','Jumlah n suku aritmetika adalah banyak suku dikali rata-rata suku pertama dan terakhir.',i=>{
    const n=9+i,a=4+i,d=3+i%5,last=a+(n-1)*d,x=n*(a+last)/2;
    return nitem('Barisan aritmetika berawal '+a+', beda '+d+'. Hitung jumlah '+n+' suku pertama.',x,
      ['Suku terakhir = '+a+' + '+(n-1)+' × '+d+' = '+last+'.','S = '+n+' × ('+a+' + '+last+') ÷ 2 = '+x+'.']);
  });
  function cumulativeToTerm(i) {
    const a = 2 + i, b = 7 + i, n = 8 + i;
    const form = i % 3;
    const sum = k => form === 0 ? a*k*k+b*k : form === 1 ? k*k*k+b*k : a*k*(k+1)/2;
    const cue = form === 0 ? 'Jumlah n suku pertama Sₙ = '+a+'n² + '+b+'n.'
      : form === 1 ? 'Jumlah n suku pertama Sₙ = n³ + '+b+'n.'
      : 'Jumlah kumulatif sampai tiap indeks tercatat sebagai berikut:\nIndeks | Jumlah kumulatif\n'+
        [n-2,n-1,n,n+1].map(k => k+' | '+sum(k)).join('\n');
    const x = sum(n) - sum(n-1);
    return nitem(cue+'\nBerapakah nilai suku ke-'+n+'?', x,
      ['Uₙ = Sₙ − Sₙ₋₁.', 'Jumlah sampai suku ke-'+n+' adalah '+sum(n)+'; jumlah sebelumnya '+sum(n-1)+'. Selisihnya '+x+'.']);
  }
  const cumulativePattern = 'tiu-deret-jumlah-ke-suku';
  study(cumulativePattern, 'Jika diketahui jumlah kumulatif, suku ke-n adalah selisih dua jumlah berurutan.', cumulativeToTerm);
  for (const i of [8, 11, 14, 17, 20]) bank.TIU.push(question(cumulativePattern, i, cumulativeToTerm(i)));
  study('tiu-deret-rumus-indeks','Substitusi indeks ke rumus sebelum operasi lain; bedakan nilai suku dan jumlah.',i=>{
    const a=3+i,b=2+i,n=6+i,x=a*n*n-b*n+1;
    return nitem('Uₙ = '+a+'n² − '+b+'n + 1. Berapakah U'+n+'?',x,
      ['Substitusikan n = '+n+' ke tiap suku rumus.','Hasil '+a+' × '+n*n+' − '+b+' × '+n+' + 1 = '+x+'.']);
  });
  study('tiu-deret-selisih-antar-suku','Hitung beda pertama; jika beda berubah dengan aturan tetap, lanjutkan aturan beda.',i=>{
    const a=20+i,b=4+i,d=2+i%3,rows=[a];
    for(let j=0;j<4;j++)rows.push(rows.at(-1)+b+j*d);
    const x=rows.at(-1)+b+4*d;
    return nitem('Selisih antar suku bertambah tetap. Lengkapi: '+sequence(rows)+', …',x,
      ['Beda pertama '+sequence(Array.from({length:4},(_,j)=>b+j*d))+'; kenaikan beda '+d+'.','Beda berikut '+(b+4*d)+' sehingga suku berikutnya '+x+'.']);
  });
  study('tiu-deret-tabel-baris-kolom','Cari hubungan numerik yang sama antarkolom. Gunakan dua baris sebagai verifikasi.',i=>{
    const a=4+i,b=6+i,c=9+i,d=3+i,k=2+i%4,e=7+i,f=11+i,x=k*e+f;
    return nitem('Tiap baris menggunakan aturan ketiga = pengali tetap × pertama + kedua.\n'+a+' | '+b+' | '+(k*a+b)+'\n'+c+' | '+d+' | '+(k*c+d)+'\n'+e+' | '+f+' | ?',x,
      ['Baris pertama mengungkap pengali ('+(k*a+b)+' − '+b+') ÷ '+a+' = '+k+'.','Baris kedua mengonfirmasi. Hasil '+k+' × '+e+' + '+f+' = '+x+'.']);
  });
  const groups=[
    ['auditor internal','anggota tim pemeriksaan','pegawai bersertifikat','pemegang izin akses'],
    ['pengelola katalog','petugas perpustakaan','pegawai terdaftar','peserta orientasi'],
    ['petugas kalibrasi','anggota laboratorium','pemegang kartu akses','pegawai terlatih'],
    ['relawan desa','anggota posko','peserta pelatihan','pemegang tanda pengenal'],
    ['petugas sortir','pengelola gudang','anggota unit logistik','pemegang izin kerja'],
    ['operator jaringan','petugas teknis','anggota tim mutu','pengguna ruang audit'],
    ['petugas kas','anggota unit keuangan','pegawai terlatih','pemegang surat tugas'],
    ['pendamping warga','anggota pusat layanan','petugas terdaftar','peserta pembekalan']
  ];
  study('tiu-silogisme-anggota-kelompok','Anggota yang disebut pasti mempunyai seluruh sifat yang diwariskan kelompoknya, bukan semua sifat yang mungkin.',i=>{
    const [a,b,c]=groups[i];
    return answers('Semua '+a+' adalah '+b+'. Sebagian '+b+' merupakan '+c+'. Rani adalah '+a+'. Apa yang pasti?',
      'Rani adalah '+b+'.',['Rani pasti '+c+'.','Rani bukan '+b+'.','Semua '+b+' adalah '+a+'.','Tidak ada '+b+' yang '+c+'.'],
      'Keanggotaan Rani pada '+a+' mewarisi sifat '+b+'.','Irisan sebagian dengan '+c+' tidak menjamin Rani berada di dalamnya.');
  });
  study('tiu-silogisme-tiga-premis','Gabungkan rantai tiga premis, termasuk simpulan negatif. Jangan membalik implikasi.',i=>{
    const [a,b,c,d]=groups[i];
    return answers('Semua '+a+' adalah '+b+'. Semua '+b+' adalah '+c+'. Tidak ada '+c+' yang '+d+'. Simpulan pasti?',
      'Tidak ada '+a+' yang '+d+'.',['Sebagian '+a+' adalah '+d+'.','Semua '+c+' adalah '+a+'.','Semua '+d+' adalah '+b+'.','Sebagian '+b+' adalah '+d+'.'],
      'A ⊆ B ⊆ C, sedangkan C dan D tidak beririsan.','Dengan demikian A dan D juga tidak beririsan.');
  });
  // Figural: semua panel dan semua opsi digambar dari atribut yang dapat diuji.
  const palette=['#293f33','#2775a1','#ae6231','#794e93','#166b64','#a33d53','#5e6730','#642b6c'];
  const frame=(body,label,w=78,h=78)=>`<svg xmlns="http://www.w3.org/2000/svg" data-figural-diagram="1" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const rect=(x,y,w,h,fill='none',stroke='#34493c')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`;
  const poly=(s,r=24,fill='none',rot=-90)=>`<polygon points="${Array.from({length:s},(_,j)=>{const t=(rot+j*360/s)*Math.PI/180;return (39+r*Math.cos(t)).toFixed(2)+','+(39+r*Math.sin(t)).toFixed(2)}).join(' ')}" stroke="#34493c" stroke-width="2" fill="${fill}"/>`;
  const dots=(n,fill=palette[0])=>Array.from({length:n},(_,j)=>`<circle cx="${15+16*(j%4)}" cy="${15+16*Math.floor(j/4)}" r="5.3" fill="${fill}"/>`).join('');
  const arrow=(deg,fill=palette[0],mark=null)=>`<g transform="translate(39 39) rotate(${deg})" fill="none" stroke="${fill}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M0 20 V-20 M-9 -10 0 -20 9 -10"/></g>${mark===null?'':`<circle cx="${mark%2?63:15}" cy="${mark>1?63:15}" r="4" fill="${fill}"/>`}`;
  const mask=(bits,fill=palette[0])=>Array.from({length:9},(_,j)=>rect(9+20*(j%3),9+20*Math.floor(j/3),19,19,bits&(1<<j)?fill:'#fff')).join('');
  const panels=(arr,cols=arr.length)=>frame(arr.map((p,j)=>`<g transform="translate(${(j%cols)*82} ${Math.floor(j/cols)*82})">${rect(1,1,76,76,'#fff')}${p==='?'?'<text x="39" y="47" text-anchor="middle" font-size="25" fill="#34493c">?</text>':p}</g>`).join(''),'Panel pola gambar',cols*82,Math.ceil(arr.length/cols)*82);
  const vis=(q,arr,correct,wrong,explanation,cols)=>({q,svg:panels(arr,cols),correct:'IMG:'+frame(correct,'Pilihan gambar'),distractors:wrong.map(p=>'IMG:'+frame(p,'Pilihan gambar')),steps:[explanation]});
  const nums=(x,lo=0)=>[x-2,x-1,x+1,x+2].map((v,j)=>v<lo?x+3+j:v);
  study('tiu-pola-serial-putar-tetap','Periksa sudut antara dua panah berurutan, lalu lanjutkan rotasi dengan besaran tetap.',i=>{
    const a=45*(i%8),d=i%2?135:45,c=palette[i%8],x=(a+3*d)%360;
    return vis('Pilih panel berikutnya dari serial panah dengan rotasi tetap.',[arrow(a,c),arrow((a+d)%360,c),arrow((a+2*d)%360,c),'?'],arrow(x,c),
      [45,90,135,180].map(v=>arrow((x+v)%360,c)),'Setiap langkah berputar '+d+'° searah jarum jam, warna tetap.');
  });
  study('tiu-pola-serial-warna-arah','Arah berputar dengan sudut tetap, warna berganti sesuai siklus.',i=>{
    const a=45*(i%8),d=i%2?90:45,c=palette[i%8],e=palette[(i+1)%8],x=(a+3*d)%360;
    return vis('Pilih panel selanjutnya dari serial panah; perhatikan arah dan warnanya.',[arrow(a,c),arrow((a+d)%360,e),arrow((a+2*d)%360,c),'?'],arrow(x,e),
      [arrow(x,c),arrow((x+45)%360,e),arrow((x+180)%360,e),arrow((x+90)%360,c)],'Panah berputar '+d+'° setiap langkah; warna berganti dua warna.');
  });
  study('tiu-pola-analogi-putar','Ambil rotasi pada pasangan pertama dan terapkan sudut serta arah yang sama pada pasangan kedua.',i=>{
    const a=45*(i%8),d=i%2?135:90,b=(a+45)%360,c=palette[i%8],x=(b+d)%360;
    return vis('Terapkan perubahan arah pada pasangan gambar atas ke pasangan bawah.',[arrow(a,c),arrow((a+d)%360,c),arrow(b,c),'?'],arrow(x,c),
      [45,90,135,180].map(v=>arrow((x+v)%360,c)),'Pasangan pertama berputar '+d+'° searah jarum jam; pasangan kedua memakai rotasi sama.',2);
  });
  study('tiu-pola-serial-sudut','Ikuti perpindahan penanda di empat sudut, bukan tengah sisi; bentuk utama tetap.',i=>{
    const corners=[[14,14],[64,14],[64,64],[14,64]],start=i%4,step=i%2?3:1,c=palette[i%8],sides=3+i%4;
    const cell=(n,shape=sides)=>poly(shape,21,c)+ '<circle cx="'+corners[n%4][0]+'" cy="'+corners[n%4][1]+'" r="4" fill="'+c+'"/>';
    const x=(start+3*step)%4;
    return vis('Pilih panel selanjutnya ketika penanda berpindah di sudut dengan aturan tetap.',[cell(start),cell((start+step)%4),cell((start+2*step)%4),'?'],cell(x),
      [cell((x+1)%4),cell((x+2)%4),cell((x+3)%4),cell(x,sides+1)],
      'Titik berpindah satu sudut '+(step===1?'searah':'berlawanan arah')+' jarum jam. Bentuk tengah tetap.');
  });
  study('tiu-pola-serial-jumlah','Amati jumlah titik pada panel. Dua perubahan jumlah bergantian dan membentuk siklus.',i=>{
    const a=1+i%3,d=1+i%2,e=d+1,c=palette[i%8],values=[a,a+d,a+d+e,a+2*d+e],x=a+2*d+2*e;
    return vis('Pilih panel yang meneruskan deret gambar; jumlah titik berubah mengikuti dua selisih bergantian.',[...values.map(n=>dots(n,c)),'?'],dots(x,c),nums(x,1).map(n=>dots(n,c)),
      'Selisih '+d+' dan '+e+' bergantian. Setelah '+values.at(-1)+', tambah '+e+' sehingga hasil '+x+' titik.');
  });
  study('tiu-serial-sisi-bertambah','Hitung banyak sisi, bukan ukuran atau posisi bangun.',i=>{
    const a=3+i%3,c=palette[i%8],x=a+3;
    return vis('Pilih gambar selanjutnya dari deret bangun.',[poly(a,24,c),poly(a+1,24,c),poly(a+2,24,c),'?'],poly(x,24,c),nums(x,3).map(n=>poly(n,24,c)),
      'Banyak sisi bertambah satu: '+a+', '+(a+1)+', '+(a+2)+', '+x+'.');
  });
  study('tiu-serial-tepi-bingkai','Catat posisi penanda terhadap tepi; indeks searah jarum jam berulang.',i=>{
    const p=[[39,12],[66,39],[39,66],[12,39]],a=i%4,step=i%2?3:1,c=palette[i%8];
    const cell=(n,color=c)=>{const [x,y]=p[n%4];return rect(10,10,58,58)+`<circle cx="${x}" cy="${y}" r="6" fill="${color}"/>`;};
    const x=(a+3*step)%4;
    return vis('Tentukan panel selanjutnya saat penanda bergerak di tengah sisi bingkai.',[cell(a),cell((a+step)%4),cell((a+2*step)%4),'?'],cell(x),
      [cell((x+1)%4),cell((x+2)%4),cell((x+3)%4),cell(x,palette[(i+1)%8])],
      'Penanda bergerak satu sisi '+(step===1?'searah':'berlawanan arah')+' jarum jam tiap langkah, dengan warna tetap.');
  });
  study('tiu-pola-serial-bentuk-siklus','Baca siklus bentuk dan atribut warna; keduanya dapat berulang dengan periode berbeda.',i=>{
    const a=i%3,c=i%8,at=j=>poly(3+(a+j)%3,24,palette[(c+j%2)%8]),x=5;
    return vis('Pilih gambar selanjutnya. Bentuk dan warna masing-masing mempunyai siklus tetap.',[at(0),at(1),at(2),at(3),at(4),'?'],at(x),
      [poly(3+(a+x)%3,24,palette[c]),poly(3+(a+x+1)%3,24,palette[(c+1)%8]),poly(3+(a+x+2)%3,24,palette[(c+1)%8]),poly(3+(a+x+1)%3,24,palette[c])],
      'Bentuk berulang setiap tiga panel dan warna bergantian setiap dua panel; lanjutkan kedua siklus.',3);
  });
  study('tiu-serial-lapisan-bertambah','Hitung lapisan atau bangun konsentris, lalu lanjutkan perubahan jumlahnya.',i=>{
    const a=1+i%2,c=palette[i%8],shape=n=>Array.from({length:n},(_,j)=>rect(6+5*j,6+5*j,66-10*j,66-10*j,'none',c)).join(''),x=a+3;
    return vis('Tentukan deret gambar berikutnya berdasarkan jumlah lapisan persegi.',[shape(a),shape(a+1),shape(a+2),'?'],shape(x),nums(x,1).map(n=>shape(n)),
      'Satu bingkai ditambahkan setiap tahap. Panel berikut memiliki '+x+' bingkai.');
  });
  study('tiu-serial-rotasi-dan-jumlah','Lacak rotasi dan jumlah penanda secara terpisah.',i=>{
    const a=45*(i%8),d=i%2?90:45,c=palette[i%8],m=1+i%2;
    const cell=(angle,n)=>arrow(angle,c)+Array.from({length:n},(_,j)=>`<circle cx="${9+10*j}" cy="70" r="3" fill="${c}"/>`).join('');
    const x=(a+3*d)%360,n=m+3;
    return vis('Pilih panel yang meneruskan perubahan arah panah dan jumlah titik.',[cell(a,m),cell((a+d)%360,m+1),cell((a+2*d)%360,m+2),'?'],cell(x,n),
      [cell((x+45)%360,n),cell((x+180)%360,n),cell(x,n-1),cell(x,n+1)],'Panah berputar '+d+'° searah jarum jam dan satu titik ditambahkan pada setiap langkah.');
  });
  study('tiu-analogi-cermin-tegak','Cermin vertikal menukar kiri–kanan (bukan atas–bawah); penanda juga berpindah.',i=>{
    const a=45*(i%8),b=(a+90)%360,c=palette[i%8],m=i%4;
    const mirror=a=>(360-a)%360;
    return vis('Terapkan hubungan pasangan gambar pada baris atas ke pasangan kedua.',[arrow(a,c,m),arrow(mirror(a),c,m^1),arrow(b,c,m^2),'?'],arrow(mirror(b),c,(m^2)^1),
      [arrow((mirror(b)+90)%360,c,(m^2)^1),arrow((mirror(b)+180)%360,c,(m^2)^1),arrow(mirror(b),c,m^2),arrow(mirror(b),c,m)],'Refleksi vertikal membalik kanan–kiri, termasuk posisi titik.',2);
  });
  study('tiu-pola-analogi-sudut-seberang','Penanda berpindah ke sudut yang berseberangan; atribut lain tetap.',i=>{
    const c=palette[i%8],m=i%4,a=45*(i%8),b=(a+90)%360;
    return vis('Terapkan perubahan pasangan pertama ke pasangan kedua.',[arrow(a,c,m),arrow(a,c,m^3),arrow(b,c,m^1),'?'],arrow(b,c,(m^1)^3),
      [arrow(b,c,m^1),arrow(b,c,m),arrow(b,c,m^3),arrow((b+90)%360,c,(m^1)^3)],'Titik berpindah diagonal ke sudut seberang, arah panah dan warna tidak berubah.',2);
  });
  study('tiu-pola-analogi-jumlah-bentuk','Identifikasi faktor pengali jumlah bentuk pada pasangan pertama, lalu terapkan ke pasangan kedua.',i=>{
    const a=1+i%3,b=2+i%4,x=2*b,c=palette[i%8];
    return vis('Tentukan pasangan gambar kedua menggunakan perubahan jumlah pada pasangan atas.',[dots(a,c),dots(2*a,c),dots(b,c),'?'],dots(x,c),[dots(x-1,c),dots(x+1,c),dots(b,c),dots(x,palette[(i+1)%8])],
      'Pasangan atas menggandakan jumlah titik. Pasangan kedua dari '+b+' menjadi '+x+'.',2);
  });
  study('tiu-analogi-bungkus-luar','Pisahkan objek dalam dari bentuk pembungkus. Perubahan terjadi pada pembungkus saja.',i=>{
    const a=3+i%4,b=3+(i+1)%4,c=palette[i%8],inner=j=>poly(j,12,c),outer=j=>poly(j,34,'none'),cell=(x,y)=>outer(x)+inner(y),x=4+i%3;
    return vis('Hubungan pasangan pertama menambahkan dua sisi pada bentuk luar. Pilih pasangan kedua yang sesuai.',[cell(a,3),cell(a+2,3),cell(b,x),'?'],cell(b+2,x),
      [cell(b+1,x),cell(b+3,x),cell(b+2,x+1),cell(b,x)],'Bentuk luar mendapat dua sisi tambahan, sedangkan bentuk dalam tetap sama.',2);
  });
  study('tiu-analogi-urai-bentuk','Urai bangun gabungan menurut garis pemisah: jumlah, bentuk, dan warna bagian tetap.',i=>{
    const a=2+i%2,b=3+i%2,c=palette[i%8],joined=n=>Array.from({length:n},(_,j)=>rect(9+14*j,30,14,18,c)).join(''),
      separated=(n,color=c)=>Array.from({length:n},(_,j)=>rect(10+20*(j%3),12+28*Math.floor(j/3),14,18,color)).join('');
    return vis('Terapkan penguraian komponen pada pasangan atas untuk menentukan pasangan bawah.',[joined(a),separated(a),joined(b),'?'],separated(b),
      [separated(b-1),separated(b+1),separated(b,palette[(i+1)%8]),joined(b)],'Setiap bagian dipisahkan tanpa mengubah bentuk, warna, atau jumlah bagian.',2);
  });
  for (const [id,op,rule] of [
    ['tiu-pola-matriks-union',(a,b)=>a|b,'Gabungkan sel terisi dari kedua panel, termasuk yang bertumpuk.'],
    ['tiu-pola-matriks-intersection',(a,b)=>a&b,'Pertahankan hanya sel yang terisi pada kedua panel.']
  ]) study(id,rule,i=>{
    const k=i%9,rot=m=>((m<<k)|(m>>(9-k)))&511,c=palette[i%8],a=rot(29),b=rot(86),d=rot(115),e=rot(180),x=op(d,e),shape=m=>mask(m,c);
    const wrong=[d^e,d|e,d&e,d,e,511^x].filter((v,j,all)=>v!==x&&all.indexOf(v)===j).slice(0,4);
    return vis('Isi panel kosong dalam matriks. Aturan penggabungan sel pada baris atas juga berlaku di baris bawah.',[shape(a),shape(b),shape(op(a,b)),shape(d),shape(e),'?'],shape(x),wrong.map(shape),rule,3);
  });
  study('tiu-matriks-rotasi-atribut','Tentukan rotasi antar kolom sekaligus atribut warna tiap baris.',i=>{
    const a=45*(i%8),b=(a+90)%360,d=i%2?90:45,c=palette[i%8],e=palette[(i+1)%8],x=(b+2*d)%360;
    return vis('Lengkapi matriks gambar; arah berubah konsisten di tiap baris dan warna tetap di dalam baris.',[arrow(a,c),arrow((a+d)%360,c),arrow((a+2*d)%360,c),arrow(b,e),arrow((b+d)%360,e),'?'],arrow(x,e),
      [arrow((x+45)%360,e),arrow((x+90)%360,e),arrow(x,c),arrow((x+180)%360,e)],'Di setiap baris panah berputar '+d+'° per kolom. Warna mengikuti baris.',3);
  });
  study('tiu-matriks-berkembang','Tentukan aturan pertambahan atribut dalam baris, bukan memilih panel paling kompleks.',i=>{
    const a=1+i%3,d=1+i%2,b=3+i%3,c=palette[i%8],x=b+2*d;
    return vis('Lengkapi matriks gambar. Jumlah titik berubah menurut aturan yang sama pada kedua baris.',[dots(a,c),dots(a+d,c),dots(a+2*d,c),dots(b,c),dots(b+d,c),'?'],dots(x,c),nums(x,1).map(n=>dots(n,c)),
      'Jumlah titik bertambah '+d+' setiap kolom, sehingga jawaban berisi '+x+' titik.',3);
  });
  // TWK: tiap kasus memiliki satu dasar analisis dan rujukan normatif.
  const twk=(id,rule,source,rows)=>study(id,rule,i=>{
    const [q,right,w1,w2,w3,w4,why]=rows[i];
    return answers(q,right,[w1,w2,w3,w4],why,'Dasar: '+source+'.');
  },rows.length);
  twk('twk-kesatuan-dan-otonomi','Otonomi berarti kewenangan mengurus urusan daerah dalam NKRI, bukan kedaulatan terpisah. Uji batas kewenangan berdasarkan konstitusi.',
    'UUD NRI Tahun 1945 Pasal 1 ayat (1), Pasal 18 dan 18A',[
    ['Daerah mengatur standar pelayanan lokal sesuai kebutuhan warganya. Bagaimana hubungan kewenangannya dengan NKRI?','Otonomi berlaku dalam batas urusan yang diberikan oleh hukum nasional.','Daerah berdaulat sendiri atas urusan lokal.','Daerah bebas mengabaikan undang-undang nasional.','Pusat tidak memiliki hubungan kewenangan dengan daerah.','Otonomi hanya berarti melaksanakan semua keputusan tanpa ruang kebijakan.','Pasal 18 memberi ruang mengurus urusan sendiri dengan batas berdasarkan undang-undang; bentuk negara tetap kesatuan.'],
    ['Dalam forum daerah, ada usulan membuat perjanjian yang menjadikan daerah sebagai negara terpisah. Apa kekeliruan dasarnya?','Menyamakan otonomi dengan kedaulatan negara.','Menyamakan musyawarah dengan pemilihan.','Mengakui adanya perbedaan kebutuhan warga.','Menggunakan asas desentralisasi untuk layanan.','Mengatur kebijakan setempat dalam kewenangan daerah.','Otonomi tidak membentuk negara baru yang berdaulat.'],
    ['Dua daerah berbeda kebutuhan kesehatan, tetapi terikat standar nasional. Kebijakan mana mencerminkan NKRI dan otonomi sekaligus?','Menyesuaikan cara pelaksanaan lokal dengan tetap memenuhi standar nasional.','Menetapkan standar nasional sendiri tanpa koordinasi.','Menolak seluruh kebijakan lokal meskipun sah.','Mengutamakan penduduk asal daerah tanpa dasar kebutuhan.','Menganggap kebijakan pusat tidak berlaku di wilayahnya.','Kesatuan menjamin kerangka hukum bersama, otonomi memungkinkan penyesuaian pelaksanaan.'],
    ['Sebuah perda diduga melampaui urusan yang menjadi kewenangan kabupaten. Langkah konstitusional yang tepat adalah…','Menguji dasar kewenangan dan menggunakan mekanisme koreksi hukum.','Mengabaikan persoalan karena dipilih DPRD.','Menetapkan perda sebagai dasar yang lebih tinggi dari undang-undang.','Meminta daerah memilih sistem hukum sendiri.','Menghapus seluruh kewenangan daerah.','Kewenangan daerah tunduk pada pembagian urusan dalam undang-undang.'],
    ['Kabupaten kekurangan fasilitas saat bencana lintas wilayah. Apa bentuk pelaksanaan otonomi dalam negara kesatuan?','Bekerja sama dengan daerah lain dan pusat sesuai pembagian kewenangan.','Melarang pusat memberi dukungan apa pun.','Membatasi bantuan hanya warga asal kabupaten.','Mendirikan sistem kedaulatan darurat sendiri.','Menghentikan pelayanan sampai semua tanggung jawab diambil pusat.','Koordinasi antar tingkat pemerintahan tetap memungkinkan daerah menjalankan kewenangannya.'],
    ['Daerah berargumen bahwa pendapatan lokal hanya dapat melayani warga asli. Prinsip mana yang membantahnya?','Kebijakan daerah tetap terikat hak warga dan prinsip kesatuan.','Asal daerah menentukan tingkat kewarganegaraan.','Otonomi tidak mengenal batas hak konstitusional.','Hak warga bergantung pada persetujuan kepala daerah.','Semua pelayanan lokal wajib langsung diurus pusat.','Otonomi bukan pembenaran untuk membedakan hak kewarganegaraan.']
  ]);
  twk('twk-ketahanan-gatra','Pisahkan aspek alamiah (geografi, sumber daya alam, demografi) dari aspek sosial (ideologi, politik, ekonomi, sosial budaya, pertahanan-keamanan). Pilih aspek utama yang sedang dianalisis.',
    'Konsep Asta Gatra, Lemhannas RI, Pembekalan P4N Januari 2026; Pembukaan UUD NRI Tahun 1945 dan Pasal 30 (kerangka ketahanan)',[
    ['Evaluasi ketahanan wilayah memetakan sebaran penduduk usia produktif sebelum merencanakan layanan. Gatra utama?','Demografi','Politik','Ideologi','Ekonomi','Pertahanan-keamanan','Objek pengukuran adalah jumlah, komposisi, dan persebaran penduduk, bukan hasil ekonomi.'],
    ['Pemetaan jalur laut dan lokasi pulau terluar sebagai dasar keterhubungan nasional terutama menguji gatra…','Geografi','Demografi','Sosial budaya','Politik','Ideologi','Yang ditelaah adalah letak dan karakter wilayah fisik.'],
    ['Kajian daya dukung cadangan air dan mineral sebelum penetapan kebijakan industri menitikberatkan gatra…','Sumber daya alam','Demografi','Ideologi','Politik','Sosial budaya','Cadangan alam dinilai sebelum kegiatan produksi; ekonomi merupakan dampak berikutnya.'],
    ['Program menghadapi polarisasi akibat penolakan terhadap konsensus dasar negara. Gatra yang paling langsung diuji?','Ideologi','Demografi','Geografi','Sumber daya alam','Ekonomi','Fokus masalah ialah penerimaan nilai dan dasar negara, bukan lokasi atau jumlah warga.'],
    ['Krisis menyebabkan harga pangan naik dan pasokan riil turun. Kajian daya beli dan distribusi terutama melihat gatra…','Ekonomi','Geografi','Ideologi','Demografi','Politik','Daya beli dan aliran barang adalah aspek ekonomi.'],
    ['Pemerintah mengevaluasi partisipasi warga melalui jalur perwakilan serta stabilitas lembaga pengambilan keputusan. Gatra utama?','Politik','Demografi','Pertahanan-keamanan','Sumber daya alam','Geografi','Partisipasi politik dan kelembagaan merupakan aspek gatra politik.']
  ]);
  twk('twk-persatuan-dalam-keputusan','Persatuan tidak menyamakan semua identitas. Keputusan bersama menilai kepentingan umum, hak setara, dan partisipasi kelompok terdampak.',
    'Pembukaan UUD NRI Tahun 1945 (Pancasila), Pasal 28I ayat (2)',[
    ['Forum menyusun program bantuan lintas desa yang dihuni berbagai kelompok. Prinsip alokasi mana paling menjaga persatuan?','Kebutuhan terukur dan akses setara bagi semua kelompok.','Asal-usul mayoritas sebagai kriteria utama.','Membagi dana menurut kedekatan ketua forum.','Menolak data kebutuhan kelompok kecil.','Menyamakan nominal tanpa melihat kebutuhan yang berbeda.','Persatuan menghargai keberagaman dan menghindari diskriminasi. Kriteria kebutuhan lebih adil daripada identitas.'],
    ['Dua kelompok masyarakat berbeda pandangan mengenai tempat kegiatan bersama. Langkah terbaik?','Menyepakati kriteria keselamatan, akses dan kepentingan umum secara terbuka.','Meniadakan hak bicara kelompok kecil.','Menetapkan tempat hanya berdasarkan tradisi mayoritas.','Menutup semua ruang kegiatan agar tidak berbeda.','Memberi hak veto permanen kepada satu kelompok.','Persatuan dibangun dengan prosedur setara dan alasan yang dapat diuji.'],
    ['Sebuah kebijakan akan mengubah jadwal layanan pada hari peribadatan sebagian warga. Sikap yang mencerminkan persatuan?','Mencari pilihan jadwal yang menjamin layanan dan menghormati kebutuhan warga terdampak.','Meminta kelompok kecil mengikuti jadwal tanpa alternatif.','Menghapus seluruh layanan pada hari berbeda keyakinan.','Memberi layanan istimewa berdasarkan keyakinan petugas.','Meniadakan dialog karena jumlah warga terdampak sedikit.','Hak setara tetap berlaku saat kebutuhan warga berlainan.'],
    ['Warga dari dua kampung mengusulkan prioritas pembangunan. Keputusan disebut mempersatukan jika…','Data urgensi kedua kampung ditimbang dan alasan keputusan dijelaskan.','Kampung terbesar selalu mendapat anggaran terlebih dahulu.','Pendapat berbeda dilarang demi kekompakan.','Musyawarah hanya diikuti pendukung keputusan awal.','Kampung yang paling vokal menentukan seluruh prioritas.','Kebersamaan tidak memerlukan keseragaman pendapat; proses keputusan perlu berkeadilan.'],
    ['Panitia menyusun aturan lomba budaya lintas komunitas. Mana pilihan yang paling sesuai persatuan?','Kriteria bersama menilai karya tanpa menghapus ciri budaya masing-masing.','Hanya satu budaya boleh ditampilkan.','Peserta diurutkan menurut asal kelompok.','Penilaian mempertimbangkan hubungan pribadi ketua.','Seluruh peserta harus meniru tradisi yang sama.','Kebhinnekaan dipelihara dalam aturan yang adil dan tujuan bersama.'],
    ['Perbedaan bahasa daerah menghambat rapat layanan bersama. Kebijakan yang tepat?','Menggunakan Bahasa Indonesia untuk komunikasi bersama sambil membantu peserta yang memerlukan penjelasan.','Melarang peserta menggunakan bahasa daerah dalam kehidupan pribadi.','Mengutamakan bahasa kelompok terbanyak untuk semua keputusan.','Mengeluarkan warga yang belum fasih dari rapat.','Mencatat pendapat hanya dari satu komunitas.','Bahasa bersama mempertemukan masyarakat tanpa meniadakan identitas.'],
    ['Dua organisasi ingin berbagi fasilitas publik pada waktu bersamaan. Bagaimana persatuan diwujudkan?','Menyepakati aturan jadwal yang transparan dan memberi peluang setara.','Mendahulukan organisasi yang dekat dengan pejabat.','Melarang organisasi yang berbeda dari mayoritas.','Mewajibkan kedua organisasi melebur.','Menyerahkan seluruh fasilitas kepada satu pihak.','Persatuan menuntut kesetaraan akses dan penyelesaian kepentingan yang adil.']
  ]);
  twk('twk-kritik-berbukti','Kritik yang nasionalis bertujuan memperbaiki kepentingan bersama: uji bukti, gunakan saluran sah, hindari serangan identitas.',
    'UUD NRI Tahun 1945 Pasal 28E ayat (3), 28F dan 28J',[
    ['Laporan warga menuduh program gagal hanya berdasarkan unggahan tanpa data. Sikap kritis yang bertanggung jawab?','Memeriksa sumber, membandingkan indikator lalu menyampaikan kritik berdasarkan temuan.','Menyebarkan tuduhan agar viral.','Melarang semua kritik kebijakan.','Menyerang identitas pengelola program.','Memilih data yang mendukung tuduhan saja.','Kebebasan menyampaikan pendapat tidak meniadakan tanggung jawab terhadap hak pihak lain.'],
    ['Data resmi menunjukkan layanan membaik secara nasional, tetapi satu wilayah tertinggal. Kritik yang tepat?','Menjelaskan perbedaan wilayah berdasarkan data dan mengusulkan perbaikan terarah.','Menyimpulkan seluruh program gagal.','Menutupi data daerah agar citra nasional terjaga.','Menuntut penghentian semua layanan tanpa evaluasi.','Menyalahkan warga wilayah yang tertinggal.','Kritik akurat membatasi simpulan sesuai bukti.'],
    ['Pegawai menemukan perbedaan angka antara laporan dan catatan transaksi. Apa langkah yang paling menunjukkan tanggung jawab kebangsaan?','Menguji rekonsiliasi dan menyampaikan temuan melalui mekanisme pemeriksaan.','Menyebar dugaan sebelum angka diperiksa.','Mendiamkan semua perbedaan demi nama baik instansi.','Memilih angka yang paling menguntungkan atasan.','Mengganti catatan tanpa jejak koreksi.','Integritas kritik memperjuangkan kepentingan publik dengan bukti.'],
    ['Forum publik mempertanyakan penggunaan anggaran dengan data yang belum lengkap. Pendapat yang paling bertanggung jawab?','Membedakan fakta dari dugaan dan meminta klarifikasi dokumen melalui prosedur yang berlaku.','Mengatakan semua pengelola korup tanpa bukti.','Meniadakan hak bertanya sampai masalah selesai.','Melarang pihak pengelola menjelaskan.','Menyamakan kritik terhadap kebijakan dengan penolakan bangsa.','Hak menyampaikan pendapat disertai penghormatan terhadap hak pihak lain.'],
    ['Sebuah foto banjir dari tahun lama diklaim sebagai bukti kegagalan kebijakan saat ini. Tindakan tepat?','Memverifikasi waktu dan lokasi sebelum menggunakannya sebagai bukti kritik.','Menyebarkan foto karena sesuai pandangan pribadi.','Menghapus seluruh data banjir dari diskusi.','Menilai sumber berdasarkan suku pemilik akun.','Menetapkan semua foto banjir sebagai informasi palsu.','Relevansi waktu dan lokasi menentukan apakah bukti mendukung klaim.'],
    ['Pernyataan kebijakan dianggap merugikan masyarakat kecil. Cara mengkritik yang memperkuat demokrasi?','Mengumpulkan dampak terukur, mendengar pihak terdampak, dan menyampaikan usulan revisi.','Mengancam pihak yang mendukung kebijakan.','Membungkam semua pendapat yang berbeda.','Menyebarkan data pribadi pendukung kebijakan.','Mengklaim kerugian tanpa menilai dampak.','Kritik kebijakan yang sah dan berbukti memperkuat partisipasi demokratis.']
  ]);
  twk('twk-pertanyaan-wacana','Cocokkan pertanyaan dengan informasi eksplisit bacaan; jangan memilih simpulan yang memerlukan data tambahan.',
    'UUD NRI Tahun 1945 Pasal 36; UU 24 Tahun 2009 (Bahasa Indonesia)',[
    ['Teks: Uji layanan dilakukan di tiga loket selama dua minggu. Waktu tunggu menurun pada dua loket. Pertanyaan yang dapat dijawab oleh teks adalah…','Berapa loket mengalami penurunan waktu tunggu?','Mengapa loket ketiga tidak membaik?','Berapa biaya perbaikan loket?','Siapa petugas di loket pertama?','Apakah seluruh kantor sudah menerapkan model itu?','Teks menyebut dua loket; informasi penyebab, biaya, petugas dan perluasan tidak tersedia.'],
    ['Teks: Perpustakaan menambah jam layanan pada Sabtu pagi setelah survei pengunjung. Pertanyaan yang terjawab?','Kapan jam layanan tambahan diberikan?','Berapa pengunjung yang ikut survei?','Berapa biaya tambahan petugas?','Apakah jam Minggu juga ditambah?','Bagaimana metode pemilihan responden?','Keterangan waktu Sabtu pagi eksplisit; informasi lain tidak disebutkan.'],
    ['Teks: Tiga desa mengirim laporan air bersih. Dua laporan telah diverifikasi dan satu menunggu dokumen. Apa pertanyaan yang terjawab?','Berapa laporan masih menunggu dokumen?','Desa mana yang paling kekurangan air?','Kapan bantuan akan tiba?','Siapa penyusun seluruh laporan?','Berapa jumlah warga terdampak?','Teks menyebut satu laporan tertunda.'],
    ['Teks: Portal kantor menerima keluhan daring sejak Senin. Petugas akan menilai keluhan pada Jumat. Pertanyaan yang dapat dijawab?','Kapan keluhan dinilai?','Berapa jumlah pengadu?','Apakah semua keluhan diterima?','Siapa pembuat portal?','Berapa lama setiap perkara selesai?','Jumat adalah waktu penilaian yang disebut secara eksplisit.'],
    ['Teks: Dari empat ruang pelatihan, satu ditutup untuk perawatan dan tiga tetap dipakai. Pertanyaan terjawab?','Berapa ruang yang tetap digunakan?','Kapan ruang selesai diperbaiki?','Siapa teknisi perawatan?','Berapa peserta tiap ruang?','Berapa biaya perawatan?','Teks menyebut tiga ruang aktif.'],
    ['Teks: Evaluasi pertama menilai kecepatan surat dan evaluasi kedua menilai ketepatan isi. Pertanyaan terjawab?','Aspek apa yang dinilai pada evaluasi kedua?','Kapan evaluasi kedua dimulai?','Siapa responden evaluasi pertama?','Apakah nilai ketepatan meningkat?','Berapa surat diteliti?','Ketepatan isi disebut sebagai aspek evaluasi kedua.']
  ]);
  twk('twk-banding-wacana','Bandingkan objek, waktu, ukuran, dan batas klaim dua bacaan. Jangan menyatukan hasil yang mengukur hal berbeda.',
    'UUD NRI Tahun 1945 Pasal 36; UU 24 Tahun 2009 (Bahasa Indonesia)',[
    ['Teks I: Antrean digital memperpendek waktu pendaftaran. Teks II: Pengguna tanpa ponsel membutuhkan loket bantuan. Hubungan paling tepat?','Teks II menambahkan batas akses pada manfaat yang dilaporkan Teks I.','Teks II membuktikan waktu tunggu naik.','Kedua teks menolak layanan digital.','Teks I menyatakan semua warga memiliki ponsel.','Teks II membuktikan tidak ada pengguna sistem.','Manfaat kecepatan dan kendala akses dapat terjadi bersamaan.'],
    ['Teks I: Pengunjung taman meningkat pada musim libur. Teks II: Sampah taman bertambah pada periode itu. Simpulan gabungan tepat?','Kunjungan dan sampah sama-sama meningkat; penyebab pasti belum ditetapkan.','Peningkatan kunjungan pasti menjadi satu-satunya penyebab sampah.','Taman pasti tidak lagi aman.','Semua pengunjung membuang sampah sembarangan.','Jumlah sampah menurun meski pengunjung naik.','Dua indikator meningkat, tetapi hubungan sebab tunggal belum terbukti.'],
    ['Teks I: Survei kantor A mengukur kepuasan. Teks II: Kantor B mengukur lama proses. Apa batas perbandingannya?','Kedua hasil mengukur aspek berbeda sehingga tidak langsung menentukan kantor terbaik.','Kantor dengan survei kepuasan pasti lebih cepat.','Lama proses selalu sama dengan kepuasan.','Keduanya pasti memakai responden yang sama.','Hasil kedua kantor tidak dapat dibaca sama sekali.','Kepuasan dan lama proses merupakan indikator berbeda.'],
    ['Teks I: Penghematan listrik dihitung per bulan. Teks II: Penghematan dihitung per tahun. Apa yang harus dilakukan sebelum membandingkan?','Menyamakan satuan periode dan mempertimbangkan perubahan pemakaian.','Membandingkan angka mentah tanpa satuan.','Mengalikan kedua angka secara langsung.','Mengabaikan periode yang tertulis.','Memilih angka terbesar sebagai penghematan bulanan.','Perbandingan memerlukan periode sepadan.'],
    ['Teks I: Hasil studi berasal dari 50 pengguna baru. Teks II: Hasil berasal dari seluruh pengguna lama kantor. Mana interpretasi tepat?','Perbedaan kelompok responden membatasi generalisasi langsung.','Kedua studi berasal dari pengguna yang sama.','Pengguna baru selalu lebih puas.','Seluruh warga kota telah disurvei.','Hasil studi kedua membatalkan studi pertama.','Populasi pengguna baru dan lama berbeda.'],
    ['Teks I: Pelatihan menambah pengetahuan peserta. Teks II: Penggunaan keterampilan itu belum dipantau di tempat kerja. Hubungan kedua teks?','Teks II menunjukkan bukti dampak kerja belum tersedia meski pengetahuan naik.','Teks II membuktikan pelatihan gagal.','Teks I sudah membuktikan peningkatan produktivitas kerja.','Kedua teks mengukur produktivitas yang sama.','Pengetahuan dan penerapan pasti identik.','Hasil belajar dan penerapan di tempat kerja harus dibedakan.'],
    ['Teks I: Sebuah kebun berhasil mengurangi air irigasi. Teks II: Produktivitas kebun tersebut tetap stabil. Simpulan yang paling sesuai kedua teks?','Pada kebun itu, air berkurang tanpa penurunan produktivitas yang dilaporkan.','Semua kebun dapat mengurangi air tanpa risiko.','Produktivitas kebun meningkat dua kali lipat.','Konsumsi air seluruh wilayah turun.','Kebun tidak lagi memerlukan irigasi.','Simpulan terbatas pada objek dan indikator yang dilaporkan.']
  ]);
  twk('twk-bahasa-tanda-baca','Tanda baca mengikuti fungsi sintaksis, bukan sekadar jeda. Pisahkan unsur perincian, anak kalimat awal, dan keterangan yang memang perlu koma.',
    'Ejaan Bahasa Indonesia yang Disempurnakan edisi V (2022)',[
    ['Pilih kalimat dengan tanda koma yang tepat.','Jika data sudah lengkap, petugas akan memeriksa berkas.','Jika data sudah lengkap petugas, akan memeriksa berkas.','Jika, data sudah lengkap petugas akan memeriksa berkas.','Jika data, sudah lengkap petugas akan memeriksa berkas.','Jika data sudah lengkap petugas akan, memeriksa berkas.','Anak kalimat yang mendahului induk dipisahkan dengan koma.'],
    ['Kalimat perincian mana yang menggunakan koma dengan benar?','Peserta membawa kartu, pensil, dan penghapus.','Peserta, membawa kartu pensil dan penghapus.','Peserta membawa kartu pensil, dan, penghapus.','Peserta membawa, kartu pensil dan penghapus.','Peserta membawa kartu, pensil dan, penghapus.','Koma dipakai di antara unsur perincian, termasuk unsur sebelum dan.'],
    ['Pilih penggunaan titik dua yang tepat.','Panitia menyiapkan tiga alat: proyektor, layar, dan mikrofon.','Panitia menyiapkan: proyektor, layar, dan mikrofon.','Panitia: menyiapkan tiga alat proyektor, layar, dan mikrofon.','Panitia menyiapkan tiga: alat proyektor, layar, dan mikrofon.','Panitia menyiapkan tiga alat proyektor: layar, dan mikrofon.','Titik dua mengikuti pernyataan lengkap sebelum daftar penjelas.'],
    ['Pilih kalimat majemuk setara dengan tanda koma tepat.','Jadwal telah disusun, tetapi ruangan belum tersedia.','Jadwal, telah disusun tetapi ruangan belum tersedia.','Jadwal telah, disusun tetapi ruangan belum tersedia.','Jadwal telah disusun tetapi, ruangan belum tersedia.','Jadwal telah disusun tetapi ruangan, belum tersedia.','Koma ditempatkan sebelum penghubung tetapi dalam kalimat majemuk setara.'],
    ['Pilih penulisan sapaan langsung yang tepat.','Silakan masuk, Bu.','Silakan, masuk Bu.','Silakan masuk Bu,','Silakan masuk Bu.','Silakan masuk. Bu,','Koma memisahkan sapaan langsung dari bagian kalimat lainnya.']
  ]);
  twk('twk-integritas-rahasia','Keterbukaan informasi tidak berarti semua data pribadi bebas disebar. Bedakan data publik dan informasi terbatas, serta gunakan jalur resmi.',
    'UU 14 Tahun 2008 tentang Keterbukaan Informasi Publik Pasal 17; UUD NRI Tahun 1945 Pasal 28G',[
    ['Petugas diminta mengirim daftar berisi riwayat kesehatan pemohon kepada teman yang tidak berwenang. Prinsip integritas yang tepat?','Menolak pengiriman data pribadi dan mengarahkan permintaan ke mekanisme berwenang.','Mengirim seluruh data karena teman dikenal.','Mengunggah ke grup umum tanpa izin.','Mengubah nama pemohon tetapi membiarkan identitas lain.','Mencetak daftar lalu memberikan salinan diam-diam.','Riwayat kesehatan adalah informasi pribadi yang perlu dilindungi; akses mengikuti kewenangan.'],
    ['Media meminta ringkasan kinerja program sekaligus identitas sensitif peserta. Apa keputusan yang tepat?','Pisahkan informasi yang dapat dibuka dan lindungi bagian yang dikecualikan melalui pejabat berwenang.','Tutup seluruh informasi agar aman.','Buka semua identitas karena memakai anggaran negara.','Berikan berkas asli melalui akun pribadi.','Beri akses hanya kepada media yang disukai.','Keterbukaan harus dibedakan dari pembukaan informasi yang dikecualikan.'],
    ['Rekan tanpa penugasan meminta akses berkas pengaduan yang memuat identitas pelapor. Tindakan integritas?','Memastikan dasar kewenangan dan tidak memberi akses sebelum disetujui.','Memberi akses sementara tanpa catatan.','Mengirim foto seluruh berkas lewat pesan pribadi.','Menutup semua pengaduan agar tidak ada yang membaca.','Meminta imbalan untuk akses terbatas.','Kerahasiaan dan akuntabilitas mengharuskan verifikasi kewenangan.'],
    ['Berkas sensitif salah dikirim ke kelompok kerja lain. Langkah yang tepat?','Segera membatasi akses, melaporkan insiden melalui jalur resmi, dan membantu koreksi.','Menghapus bukti tanpa melapor.','Mengirim ulang ke semua pegawai.','Meminta penerima menyimpan berkas untuk berjaga-jaga.','Mendiamkan karena salah kirim tidak disengaja.','Integritas memerlukan koreksi insiden dan pertanggungjawaban, bukan penyembunyian.'],
    ['Petugas menyusun ringkasan publik dari dokumen yang mencakup data pribadi. Langkah benar?','Membuat ringkasan yang sah dengan menghilangkan identitas terbatas sesuai prosedur.','Menampilkan seluruh data agar transparan.','Mencampur data pribadi dengan angka agregat tanpa pemisahan.','Memilih daftar identitas milik pihak yang tidak disukai.','Menolak membuat ringkasan apa pun.','Data agregat yang layak dibuka tidak membutuhkan pembukaan identitas pribadi.'],
    ['Pihak luar menawarkan imbalan untuk bocoran berkas seleksi sebelum jadwal resmi. Sikap paling berintegritas?','Menolak dan melaporkan pendekatan tersebut sesuai mekanisme yang berlaku.','Menerima imbalan tanpa menyerahkan berkas.','Memberi sebagian berkas karena bukan seluruhnya.','Membagi informasi kepada semua pihak agar adil.','Mengirim berkas dengan nama samaran.','Kerahasiaan jabatan dan integritas tidak boleh dipertukarkan dengan keuntungan pribadi.'],
    ['Pemohon meminta berkasnya sendiri tetapi petugas belum memastikan identitasnya. Apa yang tepat?','Verifikasi identitas dan otorisasi sebelum menyerahkan bagian yang menjadi haknya.','Serahkan segera kepada siapa pun yang mengaku pemohon.','Sebarkan lewat kanal umum agar pemohon menemukan sendiri.','Tolak semua permintaan data pribadi tanpa pengecekan.','Minta kerabat pemohon mengambil tanpa kuasa.','Pemberian akses yang sah memerlukan verifikasi, bukan pembukaan tanpa batas.']
  ]);
  twk('twk-nasionalisme-partisipasi','Nasionalisme aktif tampak pada tanggung jawab warga, partisipasi sah, dan kepentingan publik di atas fanatisme kelompok.',
    'Pembukaan UUD NRI Tahun 1945; Pasal 27 ayat (1) dan Pasal 28E ayat (3)',[
    ['Warga memiliki kesempatan memberi masukan ketika rancangan layanan lingkungan dibahas. Sikap nasionalis yang aktif?','Menyampaikan usulan berdasar kebutuhan publik dan menghargai pendapat berbeda.','Menghadiri rapat hanya untuk kepentingan kelompok sendiri.','Menolak seluruh usulan dari kelompok lain.','Menganggap partisipasi cukup dengan slogan.','Meminta hak memilih aturan tanpa mengikuti prosedur.','Partisipasi yang bertanggung jawab mengutamakan kepentingan bersama.'],
    ['Program warga membantu pemulihan fasilitas bersama setelah bencana. Penerapan nasionalisme yang tepat?','Berpartisipasi sesuai kemampuan dan kebutuhan tanpa membedakan identitas korban.','Membantu hanya jika penerima satu daerah asal.','Menolak koordinasi agar organisasi sendiri paling menonjol.','Menghalangi bantuan dari kelompok berbeda.','Mencari pengakuan pribadi sebelum membantu.','Solidaritas kebangsaan melampaui identitas kelompok.'],
    ['Warga menemukan layanan publik yang kurang merata. Respons partisipatif?','Mengumpulkan bukti dan menggunakan kanal pengaduan untuk memperbaiki akses.','Menyerang kelompok penerima layanan lain.','Menghentikan layanan warga secara sepihak.','Menolak seluruh kewajiban warga.','Menyebarkan klaim tanpa verifikasi.','Partisipasi memperbaiki masalah melalui prosedur yang sah.'],
    ['Dalam pemilihan perwakilan, teman meminta dukungan hanya karena asal daerah. Sikap nasionalisme tepat?','Menilai rekam jejak, program dan tanggung jawab kepada seluruh masyarakat.','Memilih asal daerah tanpa menilai kemampuan.','Meniadakan pilihan warga pendatang.','Menjual pilihan demi keuntungan kelompok.','Meminta semua warga memilih pilihan yang sama.','Kesetaraan warga dan tanggung jawab bersama lebih utama daripada sentimen asal.'],
    ['Warga melihat ruang publik rusak tetapi bukan di wilayah tempat tinggalnya. Sikap paling menunjukkan kepedulian nasional?','Menyampaikan laporan dan mendukung perbaikan melalui mekanisme yang tepat.','Mengabaikan karena bukan lingkungan sendiri.','Menggunakan fasilitas rusak untuk keuntungan pribadi.','Menuduh warga setempat tanpa bukti.','Meminta fasilitas itu ditutup selamanya.','Fasilitas bersama adalah kepentingan publik, bukan milik identitas tertentu.'],
    ['Kelompok pemuda mempunyai keahlian teknologi untuk membantu warga mendapatkan informasi layanan. Bentuk partisipasi nasionalis?','Membuat pendampingan yang terbuka, akurat, dan tidak membedakan warga.','Membatasi bantuan kepada anggota kelompoknya.','Meminta data pribadi tanpa tujuan jelas.','Menggunakan kegiatan untuk menyebar ejekan kepada kelompok lain.','Menggantikan semua prosedur resmi dengan aturan sendiri.','Keahlian warga dapat memperkuat akses setara dalam kerangka hukum bersama.']
  ]);
  twk('twk-pancasila-simbol','Hubungkan lambang pada perisai dengan makna sila dan penerapannya, bukan sekadar menghafal gambar.',
    'UU 24 Tahun 2009 Pasal 48 ayat (2)',[
    ['Musyawarah warga memberi setiap anggota kesempatan menyampaikan alasan sebelum keputusan. Lambang yang paling sesuai?','Kepala banteng','Pohon beringin','Padi dan kapas','Bintang','Rantai','Proses permusyawaratan mengutamakan sila keempat, dilambangkan kepala banteng.'],
    ['Kebijakan memprioritaskan akses pangan dan sandang bagi warga rentan secara adil. Lambang yang paling langsung berkaitan?','Padi dan kapas','Bintang','Rantai','Kepala banteng','Pohon beringin','Kemakmuran dan keadilan sosial merupakan sila kelima (padi dan kapas).'],
    ['Kegiatan memperkuat persatuan lintas daerah tanpa menghilangkan ciri budaya. Lambang yang paling tepat?','Pohon beringin','Rantai','Bintang','Padi dan kapas','Kepala banteng','Sila ketiga tentang persatuan dilambangkan dengan pohon beringin.'],
    ['Petugas memperlakukan setiap warga bermartabat tanpa melihat kedudukan sosial. Lambang yang paling langsung?','Rantai','Padi dan kapas','Bintang','Pohon beringin','Kepala banteng','Sila kedua mengenai kemanusiaan yang adil dan beradab dilambangkan rantai.'],
    ['Warga menghormati kebebasan menjalankan ibadah dan tidak memaksakan keyakinan. Lambang sila yang paling langsung terkait?','Bintang','Padi dan kapas','Pohon beringin','Kepala banteng','Rantai','Sila pertama terkait Ketuhanan Yang Maha Esa dilambangkan bintang.']
  ]);

  const scoreFour = {
    'tkp-profesionalisme-kendali-diri': [
      'Memeriksa laporan membantu, tetapi fakta yang masih diperdebatkan belum diklarifikasi dan belum ada rencana koreksi.',
      'Mengajak bicara dapat meredakan konflik, tetapi menunggu membuat tenggat satu jam rawan terlewat tanpa rencana pemulihan.',
      'Mengganti berkas memulihkan presentasi, tetapi peserta belum tahu bagian mana dari versi sebelumnya yang perlu diverifikasi.',
      'Permintaan maaf meredakan ketegangan, tetapi warga belum mendapat alternatif layanan yang bisa dipakai.',
      'Mulai memperbaiki berguna, tetapi prioritas koreksi belum dipastikan bersama tim berdasarkan kriteria penolakan.',
      'Memberi tahu pembaca membantu, tetapi revisi perlu dapat ditelusuri dan ejekan perlu diselesaikan secara wajar.',
      'Mengurutkan pekerjaan membantu tenggat, tetapi tidak mengatasi turunnya fokus saat memverifikasi berkas.',
      'Memberi kesempatan bicara menjaga suasana. Masukan masih perlu diuji terhadap kriteria kerja.'
    ],
    'tkp-profesionalisme-refleksi-pribadi': [
      'Jadwal baru memberi struktur, tetapi sumber keterlambatan belum ditemukan dan dampak jadwal belum diperiksa.',
      'Belajar mandiri berguna. Ulasan pekerjaan dan ukuran kemajuan diperlukan untuk menemukan kekeliruan yang belum disadari.',
      'Komunikasi yang sederhana membantu, tetapi belum diketahui pesan mana yang tidak dipahami dan apakah perubahannya berhasil.',
      'Kesesuaian dengan tugas harian berguna, tetapi pilihan belum didasarkan pada kesenjangan kompetensi dan rencana penerapan.',
      'Menuntaskan bagian sendiri membantu, tetapi belum menyelesaikan pembagian peran dan tindak lanjut yang melibatkan tim.',
      'Mendengar penjelasan mengurangi salah paham. Penilaian lama tetap perlu diperiksa terhadap kriteria yang konsisten.',
      'Panduan membantu kesalahan yang sudah diketahui, tetapi penyebab penurunan dan hasil latihan ulang belum diukur.',
      'Meminta alasan memperjelas masukan. Uji dengan tujuan laporan dan contoh sebelum menetapkan perubahan.'
    ],
    'tkp-profesionalisme-inisiatif': [
      'Tawaran bantuan baik, tetapi waktu dan tugas prioritas perlu dikoordinasikan supaya tidak terlambat membantu.',
      'Mencatat saran menjaga ide. Usulan uji terbatas dan ukuran hasil memberi atasan dasar untuk memutuskan.',
      'Panduan membantu pegawai baru. Arahan awal dan kesepakatan bantuan lanjutan mengurangi risiko memilih formulir yang salah.',
      'Peringatan dini berguna, tetapi penyusun jadwal belum mendapat benturan yang terverifikasi, alternatif, dan informasi pihak terdampak.',
      'Pengingat resmi menjaga komunikasi, tetapi tenggat data dan pekerjaan yang bisa maju sambil menunggu belum disepakati.',
      'Mengusulkan panduan sesuai wewenang. Data pertanyaan berulang dan uji keterbacaan membuat usulan lebih tepat sasaran.',
      'Bantuan mendesak berguna, tetapi siapa yang mengambil alih dan siapa yang memeriksa data perlu disepakati.'
    ],
    'tkp-profesionalisme-kepatuhan': [
      'Penolakan menjaga syarat wajib. Pemohon juga dapat diarahkan ke bantuan yang tersedia sesuai prosedur.',
      'Memeriksa sumber resmi melindungi pekerjaan sendiri. Panduan lama yang beredar masih perlu diselaraskan untuk seluruh tim.',
      'Menjaga pemeriksaan wajib sudah tepat. Risiko tenggat dan cara mempercepat langkah yang sah tetap perlu ditangani.',
      'Meminta arahan menjaga kewenangan. Pengguna juga perlu kabar proses dan keputusan membutuhkan jejak alasan.',
      'Pengingat berguna, tetapi catatan yang telanjur kurang perlu diperbaiki dan pelanggaran berulang perlu ditindaklanjuti.',
      'Menanyakan alasan membuka dialog. Data beban kerja memberi dasar perubahan sambil tetap menjalankan jadwal sah.'
    ],
    'tkp-profesionalisme-kerahasiaan': [
      'Rekap agregat mengurangi paparan, tetapi izin dan kanal pengiriman masih harus dipastikan.',
      'Mengunci layar mengurangi paparan langsung. Prosedur insiden masih diperlukan agar kejadian dapat ditangani pengelola.',
      'Penolakan menjaga akun. Membantu permintaan akses yang sah atau menyiapkan bagian yang disetujui memberi jalan kerja yang nyata.',
      'Menghubungi penerima membantu, tetapi jejak insiden dan langkah pembatasan akses perlu dikoordinasikan melalui jalur resmi.',
      'Menghapus nama membantu, tetapi nomor identitas, kombinasi rincian, atau metadata masih dapat mengenali orang.',
      'Jalur resmi tepat untuk memulai. Hak peminta dan tujuan penggunaan perlu diverifikasi sebelum berkas benar-benar diserahkan.'
    ],
    'tkp-tik-adaptasi-alat': [
      'Pelatihan membangun pengetahuan. Simulasi, pemeriksaan hasil, dan rencana bantuan menunjukkan kesiapan menjalankan tugas.',
      'Bahan yang disetujui dan tinjauan hasil sudah baik. Otorisasi alat untuk jenis data dan tujuan tersebut tetap harus diperiksa.',
      'Konsultasi admin membantu menemukan sumber selisih. Bagian terdampak perlu dibatasi agar angka yang belum sah tidak dipakai.',
      'Bantuan langsung menuntaskan layanan saat itu. Uji dengan pengguna dan usulan perbaikan membantu mencegah hambatan berulang.',
      'Jadwal dan salinan cadangan mengurangi risiko. Alur cadangan layanan dan pengujian setelah pembaruan masih diperlukan.'
    ]
  };

  // Rubrik latihan. Alasan disimpan bersama isi opsi sebelum rotasi.
  function tkp(id, rule, rows) {
    study(id, rule, i => {
      const [q, best, fourth, third, second, first, why, fourthReason] = rows[i];
      const close = fourthReason || scoreFour[id]?.[i];
      if (!close) throw Error('Pembeda TKP belum diisi: ' + id + '/' + i);
      return {
        ...answers(q, best, [fourth, third, second, first], 'Skor 5 — ' + why, 'Skor 4 — ' + close),
        reasons: [why, close]
      };
    }, rows.length);
  }
  tkp('tkp-profesionalisme-pengembangan', 'Tentukan keterampilan yang masih kurang, pelajari acuannya, lalu minta peninjauan sebelum hasil dipakai.', [
    ['Anda pertama kali bertugas memeriksa lampiran kontrak. Rekan berpengalaman bisa meninjau dua berkas hari ini sebelum hasil dikirim. Bagaimana Anda belajar sambil menjaga mutu?',
      'Pelajari pedoman, uji daftar periksa pada dua berkas, lalu minta peninjauan.',
      'Baca pedoman, terapkan daftar periksa mandiri, dan serahkan hasil tepat waktu.',
      'Gunakan contoh berkas lama dan beri tanda pada bagian yang terasa sulit.',
      'Minta rekan menangani seluruh berkas selama Anda mengamati dari samping.',
      'Ikuti susunan berkas lama dan anggap syarat yang tampak sama tetap berlaku.',
      'Latihan terarah dan tinjauan pada sampel membantu menemukan kekeliruan sebelum hasil dikirim.',
      'Acuan sudah dipakai. Kesalahan dalam penerapan daftar periksa belum diuji oleh rekan berpengalaman.'],
    ['Catatan peninjauan menyebut simpulan laporan Anda sulit ditelusuri ke buktinya. Anda punya satu hari untuk memperbaiki laporan dan peninjau tersedia kembali sore ini.',
      'Pilih simpulan utama, hubungkan dengan bukti, dan minta peninjau menguji keterlacakannya.',
      'Tambahkan rujukan bukti pada simpulan yang ditandai dan kirim versi revisi.',
      'Perpanjang bagian uraian agar pembaca memiliki lebih banyak konteks umum.',
      'Tambahkan daftar dokumen di akhir tanpa menunjukkan simpulan yang didukung.',
      'Ganti format halaman agar perhatian pembaca beralih dari catatan peninjauan.',
      'Umpan balik diterjemahkan ke perubahan konkret dan diuji kembali sebelum laporan dipakai.',
      'Rujukan ditambahkan, tetapi belum diperiksa apakah pembaca dapat menelusuri hubungan bukti dan simpulan.'],
    ['Anda belajar memakai alat analisis baru. Hasil percobaan berbeda dari perhitungan manual. Atasan mengizinkan uji dengan data latihan sebelum hasil dipakai dalam rapat.',
      'Cari sumber selisih pada data latihan dan minta rekan memeriksa pengaturan yang dipakai.',
      'Ulangi perhitungan manual dan tunda memakai hasil alat sampai selisih dipahami.',
      'Ganti hasil alat dengan angka manual dan lanjutkan tanpa menelusuri selisih.',
      'Gunakan contoh bawaan alat pada laporan agar format analisis tetap seragam.',
      'Rata-ratakan kedua hasil untuk mengurangi selisih sebelum rapat berlangsung.',
      'Penyebab diuji secara aman dan pengaturan yang dipelajari diperiksa sebelum keluaran digunakan.',
      'Risiko penggunaan hasil dikendalikan, tetapi belum ada langkah belajar untuk menemukan atau memeriksa penyebab selisih.'],
    ['Pelatihan menunjukkan cara baru menyunting daftar layanan. Anda ingin memastikan tim benar-benar menguasainya sebelum memperbarui dokumen bersama.',
      'Latih contoh singkat, periksa hasil dengan kriteria bersama, lalu terapkan pada satu dokumen.',
      'Bagikan panduan dan minta tiap anggota mencoba menyunting satu contoh sederhana.',
      'Presentasikan kembali langkah pelatihan tanpa memeriksa hasil penerapan anggota.',
      'Minta anggota yang paling mahir memperbarui semua dokumen tanpa pendampingan.',
      'Terapkan perubahan pada semua dokumen supaya anggota belajar lewat koreksi nanti.',
      'Tim berlatih, memperoleh umpan balik berdasarkan kriteria, dan menguji kemampuan pada skala kecil.',
      'Latihan tersedia, tetapi tidak ada pemeriksaan bersama untuk mengetahui apakah hasilnya sudah memenuhi standar.'],
    ['Setelah memperbaiki dua naskah, mentor mengatakan Anda masih melewatkan pemeriksaan sumber. Besok Anda mendapat satu naskah baru dengan tenggat pendek.',
      'Masukkan pemeriksaan sumber ke daftar periksa dan minta mentor meninjau bagian berisiko.',
      'Buat daftar periksa sumber dan jalankan secara mandiri saat menyunting naskah baru.',
      'Fokus memperbaiki ejaan karena masalah sumber memerlukan waktu lebih lama.',
      'Tanyakan cara kerja mentor tanpa menyediakan waktu untuk memeriksa naskah.',
      'Gunakan sumber dari naskah lama agar proses pengecekan besok lebih cepat.',
      'Masukan dipakai untuk memperbaiki proses kerja dan tinjauan diarahkan pada risiko yang berulang.',
      'Daftar periksa membantu, tetapi bagian yang sering terlewat belum diuji dengan peninjauan terarah.'],
    ['Saat mencoba prosedur baru, Anda dapat menyelesaikan satu kasus sederhana. Kasus pertama besok punya syarat tambahan. Waktu untuk simulasi lanjutan masih tersedia.',
      'Simulasikan syarat tambahan, catat langkahnya, dan minta cek sebelum menangani kasus besok.',
      'Pelajari panduan bagian syarat tambahan dan susun catatan sebelum mulai bekerja.',
      'Ulangi kasus sederhana sampai langkahnya hafal dan gunakan urutan yang sama besok.',
      'Tunggu kasus besok muncul sebelum memperkirakan dukungan yang mungkin diperlukan.',
      'Langsung terapkan hasil latihan pertama pada semua kasus dengan syarat berbeda.',
      'Simulasi memeriksa apakah pengetahuan dapat diterapkan pada kondisi baru sebelum hasil berdampak pada pekerjaan.',
      'Persiapan dilakukan, tetapi penerapan syarat tambahan belum dicoba dan dikoreksi.']
  ]);
  tkp('tkp-profesionalisme-kendali-diri','Jeda sebelum bereaksi; tetap profesional, akui fakta, pulihkan mutu pekerjaan, dan gunakan bantuan bila perlu.',[
    ['Dalam rapat atasan mengkritik laporan Anda dengan nada keras. Sebagian kritik benar, sebagian perlu klarifikasi. Apa respons Anda?','Tenangkan diri, catat kritik, klarifikasi fakta dengan sopan, dan susun koreksi.','Terima masukan, lalu periksa laporan kembali setelah rapat.','Diam selama rapat dan hanya memperbaiki bagian yang jelas salah.','Hindari semua komunikasi dengan atasan hingga suasana berubah.','Balas kritik di depan peserta dengan nada yang sama kerasnya.','Mengelola emosi sekaligus menguji fakta dan memperbaiki hasil.'],
    ['Dua rekan berbeda pendapat tajam dan menyalahkan Anda atas keterlambatan. Tenggat tinggal satu jam. Anda…','Redakan ketegangan, cek fakta pembagian tugas, sepakati langkah pemulihan segera.','Ajak kedua rekan berdiskusi tenang setelah pekerjaan selesai.','Fokus menyelesaikan tugas sendiri tanpa membahas hambatan bersama.','Alihkan semua koordinasi ke rekan lain tanpa penjelasan.','Balas tuduhan dengan menyalahkan salah satu rekan di grup.','Mencegah konflik mengganggu target dan tetap mencari solusi berbukti.'],
    ['Presentasi Anda gagal karena file salah versi. Anda merasa malu dan peserta menunggu keputusan. Anda…','Akui kekeliruan, jelaskan bagian yang perlu diverifikasi, lalu ganti file secara tertib.','Minta waktu sebentar dan ambil file yang benar sebelum melanjutkan.','Lewati bagian data yang bermasalah dan lanjutkan bagian lain.','Minta orang lain mengambil alih tanpa menjelaskan kekeliruan.','Pertahankan data keliru agar kesalahan tidak tampak oleh peserta.','Transparansi, kendali emosi, dan koreksi tepat menjaga mutu keputusan.'],
    ['Pengguna layanan menuduh Anda tidak bekerja meskipun sistem sedang mengalami gangguan. Anda…','Dengarkan tanpa membalas, jelaskan kondisi terverifikasi, dan tawarkan alternatif sesuai prosedur.','Sampaikan permintaan maaf dan informasi gangguan secara tenang.','Minta pengguna menunggu sampai petugas teknis memperbaiki sistem.','Pindahkan pengguna ke loket lain tanpa memastikan bantuan tersedia.','Membalas tuduhan pribadi dan menolak memberi informasi layanan.','Mengelola reaksi sekaligus menangani kebutuhan pengguna.'],
    ['Hasil kerja Anda ditolak tim penilai dan waktu perbaikan terbatas. Anda merasa kecewa. Anda…','Tenangkan diri, identifikasi kriteria yang gagal, sepakati prioritas koreksi dengan tim.','Tinjau catatan penilaian dan mulai memperbaiki bagian terpenting.','Ulangi pekerjaan lama tanpa memastikan sumber penolakan.','Tunda pekerjaan hingga semangat kembali tanpa memberi kabar.','Menyalahkan penilai dan menolak memperbaiki hasil pekerjaan.','Emosi dipisahkan dari penilaian objektif, disertai koordinasi perbaikan.'],
    ['Anda salah menghitung dalam laporan yang sudah dibaca rekan. Seorang rekan mengejek kesalahan itu. Anda…','Kendalikan reaksi, sampaikan koreksi yang dapat ditelusuri, bahas sikap rekan secara profesional.','Segera perbaiki hitungan dan beri tahu rekan yang membaca.','Memperbaiki hitungan tanpa mencatat perubahan kepada pembaca.','Menunggu rekan melupakan kejadian sebelum mengoreksi laporan.','Membalas ejekan dengan mempermalukan rekan di hadapan tim.','Menjaga akuntabilitas koreksi dan menangani konflik secara proporsional.'],
    ['Hari kerja padat dan Anda mulai kehilangan fokus saat memeriksa berkas penting. Anda…','Ambil jeda singkat yang aman, cek ulang prioritas, minta dukungan bila target berisiko.','Atur ulang jadwal dan mulai dari berkas yang paling mendesak.','Kerjakan berkas termudah dahulu tanpa memeriksa kembali prioritas.','Menunda pekerjaan penting tanpa mengomunikasikan dampak tenggat.','Melewati verifikasi agar seluruh berkas dianggap selesai hari ini.','Mengenali keterbatasan fokus dan menjaga kualitas dengan koordinasi.'],
    ['Masukan dari rekan junior bertentangan dengan gagasan Anda di rapat. Anda merasa tersinggung. Anda…','Dengarkan dasar masukan, uji terhadap kriteria kerja, dan tanggapi tanpa merendahkan.','Persilakan rekan menyampaikan seluruh argumennya dengan tenang.','Catat masukannya tetapi tetap memilih ide sendiri tanpa menguji.','Abaikan pendapat rekan karena suasana rapat sudah tidak nyaman.','Meremehkan rekan karena kedudukannya lebih junior daripada Anda.','Pengendalian diri membuka evaluasi objektif tanpa bias kedudukan.']
  ]);
  tkp('tkp-profesionalisme-refleksi-pribadi','Refleksi profesional berarti mengenali keterbatasan, mencari umpan balik, memperbaiki sistem, dan mengukur hasil perubahan.',[
    ['Anda sering terlambat menyelesaikan laporan meskipun sudah bekerja keras. Atasan meminta perbaikan. Anda…','Petakan penyebab keterlambatan, minta umpan balik, uji jadwal baru dan tinjau hasil.','Buat jadwal yang lebih teratur dan patuhi setiap tenggat.','Tambah waktu kerja tanpa menilai penyebab keterlambatan.','Berusaha lebih keras hanya saat atasan mengingatkan.','Anggap keterlambatan hal biasa dan pertahankan cara kerja saat ini.','Refleksi menghasilkan perubahan yang bisa diuji, bukan sekadar niat.'],
    ['Anda menguasai tugas rutin tetapi masih sering keliru pada pekerjaan yang baru. Anda…','Identifikasi konsep yang belum dikuasai, belajar terarah, minta review dan ukur kemajuan.','Pelajari panduan tugas baru dan berlatih secara mandiri.','Mengerjakan bagian yang dikenal dan menunggu bantuan bagian sulit.','Meminta pengalihan semua pekerjaan baru ke rekan lain.','Menyembunyikan kekeliruan dan mengaku sudah memahami tugas baru.','Menutup kesenjangan kompetensi dengan belajar dan umpan balik nyata.'],
    ['Anda mendapat penilaian baik, tetapi catatan menyebut komunikasi kurang jelas. Anda…','Tinjau contoh komunikasi, minta masukan spesifik, perbaiki cara dan evaluasi respons.','Perhatikan masukan dan berusaha berkomunikasi lebih sederhana.','Fokus mempertahankan aspek penilaian yang sudah baik saja.','Minta catatan komunikasi dihapus karena nilai akhir sudah baik.','Tolak masukan karena nilai akhir membuktikan tidak ada kekurangan.','Nilai baik tidak meniadakan area yang dapat ditingkatkan.'],
    ['Anda hendak memilih pelatihan untuk mendukung target kerja semester depan. Dana hanya cukup satu. Anda…','Bandingkan kebutuhan nyata, pilih pelatihan relevan, rencanakan penerapan dan evaluasi.','Pilih pelatihan yang paling sesuai dengan tugas harian Anda.','Pilih pelatihan yang sudah diikuti banyak rekan kerja.','Menunda keputusan sampai kuota pelatihan hampir habis.','Pilih semata-mata karena lokasi menarik dan fasilitas peserta.','Pilihan berangkat dari kesenjangan kompetensi dan rencana penerapan.'],
    ['Dalam beberapa tugas tim, ide Anda diterima tetapi eksekusi sering tidak tuntas. Anda…','Tinjau pembagian tugas, minta masukan tim, ambil peran yang jelas dan evaluasi tindak lanjut.','Catat tugas sendiri dan mulai menyelesaikannya tepat waktu.','Usulkan lebih banyak gagasan tanpa mengubah pelaksanaan.','Kurangi partisipasi agar tidak mendapat tanggung jawab baru.','Salahkan anggota lain setiap kali gagasan tidak terlaksana.','Refleksi mengubah perilaku konkret dan meningkatkan akuntabilitas tim.'],
    ['Anda menyadari terlalu cepat menilai usulan berdasarkan pengalaman pribadi. Anda…','Gunakan kriteria objektif, dengarkan perspektif lain, lalu evaluasi keputusan sebelumnya.','Mendengar lebih banyak penjelasan sebelum memberikan penilaian.','Menunda memberi pendapat tetapi tidak menguji asumsi sendiri.','Hanya meminta pendapat rekan yang memiliki pengalaman serupa.','Pertahankan penilaian awal dan abaikan semua informasi tambahan.','Memeriksa bias sendiri dan menilai ulang berdasarkan bukti.'],
    ['Dalam evaluasi triwulan, hasil pekerjaan Anda turun pada satu jenis tugas yang sebelumnya baik. Anda…','Analisis pola kesalahan terkini, ulangi latihan terkait, lalu uji kembali kemampuan.','Baca kembali panduan tugas dan perbaiki kesalahan yang diketahui.','Hanya memperbanyak pekerjaan yang sudah Anda kuasai.','Menunggu penilaian berikutnya untuk memastikan penurunan nilai.','Menyimpulkan penilaian salah tanpa memeriksa hasil pekerjaan.','Penurunan performa adalah sinyal pengulangan terarah dan uji ulang.'],
    ['Anda menerima dua masukan bertentangan tentang gaya penyusunan laporan. Anda…','Cocokkan masukan dengan tujuan laporan, uji contoh, dan pilih perbaikan berdasarkan hasil.','Tanyakan alasan kedua masukan sebelum memperbaiki laporan.','Ikuti masukan yang diberikan oleh rekan paling dekat.','Tunda semua perbaikan karena masukan tidak seragam.','Abaikan kedua masukan dan pertahankan metode tanpa evaluasi.','Refleksi menilai kegunaan masukan melalui kriteria dan hasil, bukan kedekatan.']
  ]);
  tkp('tkp-profesionalisme-inisiatif','Inisiatif terbaik memecahkan masalah di dalam kewenangan, menjaga pekerjaan utama, dan berkoordinasi untuk risiko atau perubahan prosedur.',[
    ['Tim sebelah kekurangan petugas sementara pekerjaan utama Anda hampir selesai. Anda…','Cek tenggat tugas sendiri, koordinasikan bantuan yang disetujui, dan bantu bagian prioritas.','Tanyakan apakah tim sebelah membutuhkan bantuan setelah tugas Anda selesai.','Tawarkan bantuan umum tanpa memastikan tugas yang diperlukan.','Berpindah tim tanpa memberitahu penanggung jawab pekerjaan sendiri.','Abaikan hambatan karena pekerjaan tim lain bukan tanggung jawab Anda.','Inisiatif dibatasi prioritas dan koordinasi sehingga tidak memindahkan masalah.'],
    ['Anda menemukan proses pengarsipan dapat dipercepat tanpa mengubah kontrol. Atasan sedang sibuk. Anda…','Siapkan usulan uji coba terbatas dengan kontrol dan ukuran hasil untuk persetujuan.','Catat saran perbaikan dan sampaikan saat atasan tersedia.','Mencoba perubahan kecil hanya untuk berkas pribadi yang tidak penting.','Ubah alur seluruh unit tanpa persetujuan agar hasil segera terlihat.','Biarkan proses lambat dan jangan menyampaikan gagasan perbaikan.','Mendorong perbaikan terukur tanpa melampaui kewenangan.'],
    ['Seorang pegawai baru tampak bingung memakai formulir. Anda mempunyai tugas mendesak. Anda…','Berikan arahan singkat dan panduan relevan, lalu sepakati bantuan lanjutan sesuai tenggat.','Tunjukkan lokasi panduan dan minta ia bertanya jika perlu.','Memberi jawaban sekilas tanpa memastikan formulir yang dimaksud.','Mengambil alih seluruh tugasnya hingga pekerjaan sendiri tertunda.','Mengabaikan pegawai baru karena tidak ditugaskan membimbingnya.','Bantuan proporsional membangun kemampuan rekan tanpa mengorbankan tugas utama.'],
    ['Anda mendeteksi bahwa jadwal rapat bertabrakan dengan layanan penting. Anda bukan penyusun jadwal. Anda…','Verifikasi benturan, sampaikan alternatif kepada penyusun dan koordinasi pihak terdampak.','Beri tahu penyusun jadwal tentang potensi benturan tersebut.','Hanya informasikan masalah kepada rekan yang duduk di dekat Anda.','Membatalkan rapat secara sepihak tanpa konfirmasi penyusun.','Diam hingga peserta datang dan layanan terganggu.','Proaktif dengan bukti serta solusi yang tetap menghormati penanggung jawab.'],
    ['Data pekerjaan belum tersedia dari mitra, dan tenggat semakin dekat. Anda…','Hubungi mitra melalui jalur kerja, sepakati tenggat, dan siapkan bagian yang dapat dikerjakan.','Ingatkan mitra melalui kanal resmi dan tunggu balasan.','Kerjakan bagian lain tanpa menindaklanjuti data yang kurang.','Mengisi data yang belum diterima dengan perkiraan tanpa label.','Membiarkan seluruh pekerjaan berhenti tanpa komunikasi kepada tim.','Mengurangi hambatan sekaligus menjaga keandalan data.'],
    ['Anda melihat pertanyaan yang sama berulang dari pengguna layanan. Ada peluang mengurangi kebingungan. Anda…','Rangkum pertanyaan, usulkan panduan resmi yang ditinjau, dan uji keterbacaannya.','Usulkan pembuatan panduan kepada penanggung jawab layanan.','Menjawab pertanyaan satu per satu tanpa mencatat pola kendala.','Menerbitkan panduan sendiri meskipun prosedur belum diverifikasi.','Menyalahkan pengguna karena terus menanyakan hal yang sama.','Inisiatif menyasar akar masalah dan menjamin akurasi informasi.'],
    ['Rekan sakit tepat sebelum penyerahan laporan bersama. Bagian Anda sudah selesai. Anda…','Koordinasi pembagian ulang yang disetujui, cek bagian kritis dan jaga kualitas penyerahan.','Tawarkan bantuan pada bagian yang paling mendesak.','Tunggu tugas baru dari atasan tanpa menawarkan informasi kesiapan.','Mengisi bagian rekan dengan data yang belum diverifikasi.','Menyerahkan laporan tidak lengkap dan menyalahkan rekan sakit.','Bertindak proaktif sambil menjaga bukti dan tanggung jawab bersama.']
  ]);
  tkp('tkp-profesionalisme-kepatuhan','Patuhi aturan yang sah dan terdokumentasi. Jika permintaan meragukan, klarifikasi dan gunakan mekanisme koreksi; jangan mematuhi buta atau melanggar diam-diam.',[
    ['Atasan meminta berkas diproses sebelum dokumen wajib lengkap karena tamu sudah menunggu. Anda…','Jelaskan syarat, tawarkan jalur bantuan yang sah, dan minta arahan resmi bila ada pengecualian.','Tolak memproses sampai dokumen lengkap dan jelaskan syaratnya.','Tunda berkas tersebut sambil mengerjakan berkas lain.','Proses berkas dulu dan berharap dokumen masuk kemudian.','Ubah status dokumen seolah lengkap untuk memenuhi permintaan atasan.','Menjaga prosedur sekaligus menawarkan penyelesaian sah.'],
    ['Aturan baru mengubah tata cara arsip, tetapi panduan tim lama masih beredar. Anda…','Verifikasi aturan terbaru, koordinasikan pembaruan panduan, dan bantu penerapan transisi.','Ikuti aturan terbaru setelah mengonfirmasi sumber resminya.','Tunggu semua rekan mengganti panduan sebelum mengubah cara kerja.','Pilih prosedur yang paling cepat meskipun statusnya tidak jelas.','Terus gunakan panduan lama tanpa memeriksa perubahan.','Kepatuhan aktif memastikan tim memiliki acuan sah dan mutakhir.'],
    ['Mitra menyarankan melewati pemeriksaan kedua agar pengiriman tepat waktu. Anda…','Pertahankan kontrol wajib, koordinasikan percepatan yang sah, dan laporkan risiko tenggat.','Jelaskan bahwa pemeriksaan kedua wajib tetap dilakukan.','Menunda pengiriman tanpa mengomunikasikan sebab keterlambatan.','Mengurangi sebagian pemeriksaan tanpa mencatat pengecualian.','Lewati kontrol dan tandatangani bahwa semua pemeriksaan selesai.','Menjaga mutu sekaligus mengelola dampak jadwal secara transparan.'],
    ['SOP baru tidak jelas untuk kasus tertentu. Pengguna memerlukan keputusan hari ini. Anda…','Konfirmasi penanggung jawab, catat dasar keputusan, dan berikan informasi proses yang sah.','Minta arahan resmi sebelum mengambil keputusan mengenai kasus.','Tunda kasus tanpa memberikan perkiraan tindak lanjut kepada pengguna.','Tentukan sendiri pengecualian karena pengguna sudah menunggu lama.','Abaikan SOP karena peraturannya belum mudah dipahami.','Klarifikasi kewenangan dan komunikasi menjaga layanan serta akuntabilitas.'],
    ['Rekan rutin membuat persetujuan lisan padahal sistem mensyaratkan pencatatan. Anda…','Ajak melengkapi catatan, jelaskan alasan kontrol, dan eskalasi bila pelanggaran berlanjut.','Ingatkan rekan untuk mencatat persetujuan secara resmi.','Catat pekerjaan sendiri dan abaikan praktik dalam tim lain.','Mengikuti praktik lisan karena sebagian besar rekan melakukannya.','Menghapus kolom persetujuan untuk memudahkan alur pekerjaan tim.','Mendorong koreksi konkret sesuai mekanisme sebelum eskalasi.'],
    ['Anda merasa ketentuan jadwal piket kurang efisien. Apa respons profesional?','Jalankan jadwal sah sambil mengajukan usulan perubahan dengan bukti beban kerja.','Tanyakan alasan ketentuan dan sampaikan saran kepada penanggung jawab.','Terapkan jadwal sendiri untuk bagian yang dianggap kurang penting.','Tukar jadwal tanpa konfirmasi peserta maupun penanggung jawab.','Abaikan seluruh jadwal karena Anda tidak setuju dengan ketentuan itu.','Kepatuhan tidak menutup ruang usulan perbaikan yang sah.']
  ]);
  tkp('tkp-profesionalisme-kerahasiaan','Jangan membuka data yang tidak diperlukan. Verifikasi otorisasi, gunakan kanal resmi, dan laporkan insiden agar dampak dapat dikendalikan.',[
    ['Mitra membutuhkan rekap survei, tetapi dokumen mentah memuat identitas responden. Anda…','Verifikasi kebutuhan dan izin, buat rekap minim data, kirim melalui kanal yang disetujui.','Tawarkan rekap agregat tanpa informasi pribadi kepada mitra.','Tunda pengiriman sampai mitra menanyakan kembali data tersebut.','Kirim data mentah setelah meminta mitra tidak menyebarkannya.','Unggah dokumen mentah ke tautan terbuka agar mitra mudah mengakses.','Membatasi akses berdasarkan tujuan, kewenangan dan keamanan kanal.'],
    ['Komputer bersama masih menampilkan data terbatas dari pegawai lain. Anda…','Amankan layar tanpa membuka isi, beri tahu pemilik atau pengelola, dan ikuti prosedur insiden.','Kunci layar dan beri kabar kepada pegawai yang bersangkutan.','Tinggalkan layar tanpa membaca karena bukan akun Anda.','Buka sebagian berkas untuk memeriksa apakah data itu benar-benar penting.','Foto isi layar dan bagikan sebagai bahan bercanda di grup.','Mengurangi paparan sekaligus memastikan insiden ditangani.'],
    ['Rekan yang sedang cuti meminta kata sandi akun Anda untuk melihat berkas pekerjaan. Anda…','Tolak berbagi sandi, bantu ajukan akses berwenang atau kirim bagian yang disetujui.','Tolak berbagi sandi dan arahkan rekan ke administrator.','Minta rekan menunggu hingga kembali bekerja tanpa mencari alternatif.','Berikan akses sekali dengan meminta sandi segera diganti setelahnya.','Kirim kata sandi di grup agar semua rekan dapat memakai akun itu.','Menjaga akun pribadi dan mencari alternatif kerja dengan akses sah.'],
    ['Dokumen terbatas terkirim ke alamat surel yang salah. Anda…','Laporkan segera, minta pembatasan akses, koordinasikan pemulihan dan dokumentasi insiden.','Hubungi penerima untuk meminta penghapusan dan beri tahu penanggung jawab.','Coba tarik surel kembali tanpa memastikan penanganan insiden.','Tunggu apakah penerima akan menghubungi kantor terlebih dahulu.','Hapus catatan pengiriman agar kesalahan tidak terlihat oleh pengawas.','Insiden ditangani melalui mitigasi, pelaporan, dan jejak tindakan.'],
    ['Anda perlu memperlihatkan contoh laporan pada pelatihan umum, tetapi contoh memuat nama dan nomor identitas. Anda…','Gunakan contoh sintetis atau anonimisasi yang disetujui, lalu uji agar identitas tidak terbaca.','Hilangkan identitas dari contoh dan pastikan tidak ada nama yang tersisa.','Tampilkan hanya halaman awal tanpa memeriksa metadata dokumen.','Tampilkan laporan asli karena peserta pelatihan termasuk pegawai.','Bagikan laporan mentah sebagai bahan belajar yang dapat diunduh publik.','Kebutuhan belajar dapat dipenuhi tanpa membuka data pribadi.'],
    ['Pejabat dari unit lain meminta salinan berkas terbatas melalui pesan pribadi. Anda…','Verifikasi mandat dan kebutuhan akses, lalu gunakan prosedur penyerahan resmi bila sah.','Arahkan pejabat tersebut mengajukan permintaan pada jalur resmi.','Tunda membalas pesan hingga pejabat tersebut meminta kembali.','Kirim berkas karena jabatan peminta lebih tinggi daripada Anda.','Membagikan salinan ke seluruh unit agar semua memiliki akses data.','Jabatan saja tidak otomatis menjamin otorisasi untuk setiap berkas.']
  ]);
  tkp('tkp-tik-adaptasi-alat','Adaptasi TIK berarti belajar alat yang sah, menguji hasil, mengendalikan keamanan data, dan menjaga layanan tetap berjalan.',[
    ['Sistem baru mulai dipakai minggu depan, tetapi Anda belum terbiasa. Anda…','Pelajari panduan resmi, coba lingkungan latihan, cek hasil, dan siapkan bantuan jika gagal.','Ikuti pelatihan dan bertanya kepada petugas yang menguasai sistem.','Menunggu sistem aktif lalu belajar sambil menjalankan tugas.','Menggunakan sistem lama tanpa memastikan kompatibilitas atau izin.','Menolak sistem baru karena cara kerja sebelumnya terasa lebih mudah.','Belajar terarah disertai uji dan rencana penanganan gangguan.'],
    ['Aplikasi bantu AI diusulkan untuk meringkas dokumen pekerjaan yang berisi data terbatas. Anda…','Periksa izin alat dan data, gunakan bahan aman, verifikasi keluaran sebelum penggunaan.','Gunakan hanya dokumen yang telah disetujui dan tinjau hasilnya.','Mencoba alat pada data umum tanpa rencana memeriksa hasil.','Masukkan berkas sensitif ke alat umum karena ringkasan lebih cepat.','Salin hasil AI tanpa pemeriksaan dan anggap isinya pasti benar.','Adaptasi bertanggung jawab meliputi otorisasi, kerahasiaan, dan verifikasi.'],
    ['Aplikasi baru memberi hasil rekap berbeda dengan hitung manual. Anda…','Isolasi selisih, periksa input dan konfigurasi, laporkan masalah serta gunakan hasil yang terverifikasi.','Periksa ulang hasil rekap dan konsultasikan perbedaan dengan admin.','Menggunakan hitungan manual sementara tanpa mencatat selisih sistem.','Pilih hasil yang paling mendekati target laporan tanpa pemeriksaan.','Publikasikan hasil aplikasi karena teknologi dianggap selalu akurat.','Perbedaan diverifikasi dan ditangani tanpa mengorbankan keandalan laporan.'],
    ['Sistem baru tidak ramah bagi sebagian pengguna yang kesulitan membaca layar. Anda…','Uji kendala akses bersama pengguna, tawarkan alternatif sah, dan usulkan perbaikan terukur.','Bantu pengguna menyelesaikan layanan dengan panduan yang tersedia.','Menyarankan pengguna meminta bantuan keluarganya tanpa tindak lanjut.','Meminta pengguna beralih ke perangkat sendiri tanpa memastikan akses.','Menolak pengguna yang tidak mampu memakai aplikasi digital tersebut.','Adaptasi memperhatikan aksesibilitas sekaligus perbaikan sistem.'],
    ['Pembaruan perangkat penting mengganggu proses kerja yang sedang berlangsung. Anda…','Koordinasikan waktu pembaruan, lindungi data, uji sistem setelahnya, dan siapkan alur cadangan.','Tanyakan jadwal pembaruan kepada pengelola sistem dan buat cadangan.','Tunda pembaruan sampai pekerjaan selesai tanpa menilai risiko keamanan.','Mematikan pengaturan pembaruan tanpa persetujuan administrator.','Memasang perangkat lunak alternatif tidak resmi agar pekerjaan cepat selesai.','Perubahan dikelola dengan keamanan, kesinambungan dan verifikasi.']
  ]);

  // Pola lama yang sudah masuk TO juga punya contoh dan latihan pada materi tujuan.
  study('tiu-analitis-peringkat', 'Buat panah dari waktu terkecil ke terbesar. Bedakan waktu tempuh dari posisi juara.', i => {
    const [a,b,c,d] = [['Dina','Rani','Tomi','Bima'], ['Ari','Lina','Gita','Tari'], ['Indah','Arman','Ratna','Tono']][i];
    return answers('Waktu '+a+' lebih singkat dari '+b+'. '+c+' lebih lambat dari '+b+', tetapi lebih cepat dari '+d+'. Siapa tercepat?',
      a, [b,c,d,'Tidak dapat ditentukan'], 'Urutkan waktu dari kecil ke besar: '+a+', '+b+', '+c+', '+d+'.');
  }, 3);
  study('tiu-berhitung-geometri', 'Luas segitiga memakai tinggi yang tegak lurus pada alas.', i => {
    const a = 12 + i*2, h = 7 + i;
    return nitem('Alas segitiga '+a+' cm dan tinggi tegak lurus '+h+' cm. Berapa luasnya dalam cm²?', a*h/2,
      ['Luas = ½ × alas × tinggi = '+(a*h/2)+' cm².'], [a*h, a+h, a*h/2+h, a*h/2-h]);
  }, 3);
  study('tiu-berhitung-operasi-dasar', 'Kerjakan kurung, lalu kali atau bagi, lalu tambah atau kurang.', i => {
    const a = 18 + 3*i, b = 12 + i;
    return nitem('Hitung '+a+' − 3 × ('+b+' − 8).', a-3*(b-8),
      ['Isi kurung = '+(b-8)+'.','Kalikan dengan 3 sebelum dikurangkan dari '+a+'.']);
  }, 3);
  study('tiu-berhitung-persamaan', 'Lakukan operasi yang sama pada kedua ruas sampai variabel sendiri.', i => {
    const a = 5+i, b = 7+i, x = 12+i;
    return nitem('Jika '+a+'x − '+b+' = '+(a*x-b)+', nilai x adalah ….', x,
      ['Tambahkan '+b+' pada kedua ruas sehingga '+a+'x = '+(a*x)+'. Bagi kedua ruas dengan '+a+'.']);
  }, 3);
  study('tiu-berhitung-persentase', 'Cari nilai perubahan terhadap besaran awal, lalu sesuaikan arah naik atau turun.', i => {
    const a = 150 + i*40, p = 20 + i*5, x = a*(100-p)/100;
    return nitem('Hitung '+a+' setelah dikurangi '+p+'%.', x,
      ['Sisa adalah '+(100-p)+'% dari '+a+', sehingga hasilnya '+x+'.']);
  }, 3);
  study('tiu-berhitung-statistik', 'Untuk median, urutkan data lebih dulu. Jika banyak data genap, rata-ratakan dua nilai tengah.', i => {
    const a = 21 + 4*i;
    return nitem('Tentukan median dari '+[a+14,a,a+6,a+1,a+8,a+18].join(', ')+'.', a+7,
      ['Sesudah diurutkan, data ke-3 = '+(a+6)+' dan ke-4 = '+(a+8)+'. Rata-rata keduanya '+(a+7)+'.']);
  }, 3);
  study('tiu-cerita-bunga', 'Pada bunga tunggal, dasar bunganya tetap saldo awal. Samakan satuan waktu dengan tingkat bunga.', i => {
    const a = 600000 + 120000*i, p = 10 + 2*i, x = a*p/200;
    return nitem('Tabungan Rp'+a+' mendapat bunga tunggal '+p+'% per tahun. Berapa rupiah bunga setelah 6 bulan?', x,
      ['Enam bulan = ½ tahun. Bunga = '+a+' × '+p+'% × ½ = Rp'+x+'.'], [2*x,x/2,x+a,3*x]);
  }, 3);
  study('tiu-cerita-jarak-kecepatan', 'Gunakan jarak = laju × waktu. Ubah menit menjadi pecahan jam jika laju dalam km/jam.', i => {
    const v = 40 + i*20, x = v*3/4;
    return nitem('Bus menempuh perjalanan selama 45 menit dengan laju tetap '+v+' km/jam. Berapa jarak yang ditempuh dalam km?', x,
      ['45 menit = ¾ jam; jaraknya '+v+' × ¾ = '+x+' km.'], [v,v/2,v*1.5,x+5]);
  }, 3);
  study('tiu-cerita-rasio-sepadan', 'Samakan jumlah bagian untuk besaran penghubung sebelum menyatukan dua rasio.', i => {
    const a = 2+i, b = 3+i, c = 2, d = 5+i;
    return nitem('Rasio kotak merah : biru = '+a+' : '+b+' dan biru : hijau = '+c+' : '+d+'. Jika kotak merah ada '+(a*c*2)+' buah, berapa kotak hijau?', b*d*2,
      ['Samakan bagian biru dengan mengalikan rasio pertama dengan '+c+' dan rasio kedua dengan '+b+'.',
       'Rasio gabungan merah : biru : hijau menjadi '+[a*c,b*c,b*d].join(' : ')+'. Jumlah merah dua kali bagiannya, jadi jumlah hijau '+(2*b*d)+'.']);
  }, 3);
  study('tiu-cerita-tabel-opsi', 'Coret pilihan yang melanggar syarat minimum terlebih dahulu, lalu bandingkan biaya total pilihan yang tersisa.', i => {
    const v = 22+i;
    return answers('Pilih satu paket dengan kapasitas minimal '+v+' orang dan biaya terendah. Paket K: '+(v-1)+' orang/Rp70.000. Paket L: '+v+' orang/Rp95.000. Paket M: '+(v+3)+' orang/Rp90.000. Paket N: '+(v+5)+' orang/Rp100.000.',
      'Paket M', ['Paket K','Paket L','Paket N','Semua paket memenuhi dengan biaya sama'],
      'K gugur karena kapasitas. Dari L, M, dan N, biaya paling kecil Rp90.000.');
  }, 3);
  study('tiu-cerita-total-sisa', 'Pahami apakah bagian yang diambil dihitung dari jumlah awal atau sisa tahap pertama.', i => {
    const a = 80 + i*20, b = 20 + i*4, x = (a-b)*3/4;
    return nitem('Perpustakaan menyiapkan '+a+' buku. Sebanyak '+b+' dibawa ke kelas. Seperempat dari sisanya masuk gudang. Berapa buku yang masih di meja?', x,
      ['Sesudah ke kelas, tersisa '+(a-b)+' buku. Seperempat dipindah, sehingga tiga perempat tetap di meja: '+x+'.']);
  }, 3);
  study('tiu-cerita-ukuran-bangun', 'Periksa apakah yang diminta luas permukaan, volume wadah, atau waktu. Ubah satuan volume sebelum membagi debit.', i => {
    const h = 2+i, x = 40*h;
    return nitem('Bak berukuran dalam 5 dm × 8 dm × '+h+' dm. Berapa liter air untuk mengisi bak kosong hingga penuh?', x,
      ['Volume = 5 × 8 × '+h+' = '+x+' dm³. Satu dm³ setara satu liter.'], [x/2,2*x,4*x,x+8]);
  }, 3);
  study('tiu-induktif-batas-klaim', 'Jaga lingkup simpulan pada kelompok, waktu, dan hal yang benar-benar diamati.', i => {
    const [setting, result] = [['dua kelas perdana','keterlambatan berkurang'], ['tiga loket uji coba','waktu antre turun'], ['empat pos baca','jumlah kunjungan naik']][i];
    return answers('Laporan menyebut bahwa selama satu pekan di '+setting+', '+result+'. Simpulan apa yang dapat diambil dari data itu?',
      'Perubahan itu teramati di lokasi uji coba selama satu pekan.',
      ['Seluruh lokasi di luar uji coba mengalami perubahan serupa.','Setiap orang di lokasi itu mengalami perubahan yang sama.','Perubahan pasti bertahan sepanjang tahun.','Program menjadi satu-satunya penyebab.'],
      'Data melaporkan hasil kelompok yang diamati pada satu periode saja. Klaim lain meminta bukti tambahan.');
  }, 3);
  study('tiu-induktif-memperkuat', 'Bukti kuat menguji akibat yang diklaim dengan pembanding yang setara.', i => {
    const [tool,result] = [['pengingat SMS','ketidakhadiran'], ['label rak baru','waktu pencarian'], ['petunjuk visual','kesalahan pengisian']][i];
    return answers('Pengelola menduga '+tool+' mengurangi '+result+'. Bukti mana yang paling menguatkan?',
      'Kelompok yang mendapat perlakuan secara acak mengalami penurunan lebih besar dari kelompok pembanding.',
      ['Banyak pegawai menyukai gagasan tersebut.','Penyedia alat memberi diskon.','Kelompok lain memakai alat berbeda tanpa mengukur hasil.','Pengelola mengulang klaim dalam laporan.'],
      'Pembagian acak membantu mengurangi pengaruh perbedaan awal. Ukuran yang diuji sama dengan akibat dalam klaim.');
  }, 3);
  study('tiu-induktif-memperlemah', 'Cari penjelasan alternatif yang benar-benar dapat menyebabkan hasil yang sama.', i => {
    const [tool,result] = [['portal baru','antrean di loket'], ['notifikasi baru','kesalahan pengiriman'], ['desain baru','panggilan bantuan']][i];
    return answers('Laporan menyimpulkan '+tool+' menyebabkan penurunan '+result+'. Temuan mana yang paling melemahkan?',
      'Penurunan serupa terjadi di unit tanpa perubahan tersebut pada periode yang sama.',
      ['Pengguna dapat membedakan tampilan lama dan baru.','Unit uji coba memakai versi yang diumumkan.','Waktu penurunan sesuai hari peluncuran.','Jumlah pengguna selama uji coba sudah dicatat.'],
      'Pembanding mengalami perubahan tanpa perlakuan. Faktor bersama dapat menjelaskan hasil tersebut.');
  }, 3);
  study('tiu-silogisme-syarat-kasus', 'Tulis semua syarat wajib, lalu uji syarat itu pada kasus. Jika satu syarat wajib gagal, hasilnya tidak terpenuhi.', i => {
    const [group,a,b] = [['relawan piket','sertifikat pelatihan','surat tugas'], ['pemohon akses','izin kepala unit','akun terverifikasi'], ['peserta praktik','kartu praktik','jadwal resmi']][i];
    return answers('Setiap '+group+' yang boleh masuk wajib punya '+a+' dan '+b+'. Nia punya '+a+', tetapi tidak punya '+b+'. Simpulan yang pasti?',
      'Nia belum memenuhi syarat masuk.', ['Nia boleh masuk.','Nia otomatis menjadi pengawas.','Nia tidak punya '+a+'.','Semua orang tidak punya '+b+'.'],
      'Karena '+b+' adalah syarat wajib, ketidakadaan syarat itu cukup untuk menolak simpulan bahwa Nia boleh masuk.');
  }, 3);

  const uud = 'UUD NRI Tahun 1945';
  const perumusan = 'Keppres Nomor 24 Tahun 2016 tentang Hari Lahir Pancasila';
  function twkStudy(id, rule, rows) {
    study(id, rule, i => {
      const { stem, correct, wrong, why, basis } = rows[i];
      return answers(stem, correct, wrong, why, 'Dasar: ' + basis + '.');
    }, rows.length);
  }
  twkStudy('twk-budaya-dan-globalisasi', 'Terima unsur yang bermanfaat, lindungi hak pemilik budaya, dan pertahankan makna tradisi.', [
    {stem:'Sebuah festival ingin menayangkan cerita adat melalui platform luar negeri. Sebagian bagian hanya boleh disampaikan kepada anggota komunitas. Apa keputusan panitia?',
     correct:'Sepakati bagian yang boleh dipublikasikan bersama komunitas dan beri konteks terjemahan.',
     wrong:['Tayangkan semua bagian agar dokumentasi lengkap.','Hapus seluruh unsur lokal dari tayangan.','Batalkan seluruh kerja sama karena platformnya asing.','Serahkan keputusan kepada pengiklan.'],
     why:'Musyawarah dengan pemilik tradisi menjaga ruang komunitas sekaligus membuka pertukaran budaya.',basis:'Pasal 32 ayat (1) '+uud},
    {stem:'Aplikasi belajar bahasa asing membantu siswa, tetapi materi lokal makin jarang dipakai. Pilihan sekolah yang paling sesuai dengan pemajuan budaya?',
     correct:'Gunakan aplikasi sebagai pelengkap dan libatkan penutur setempat untuk menghasilkan bahan lokal.',
     wrong:['Ganti seluruh bahan lokal dengan konten aplikasi.','Larang siswa mempelajari bahasa asing.','Gunakan hanya materi dengan jumlah unduhan terbanyak.','Tunda pembelajaran sampai ada satu aplikasi yang memuat seluruh bahasa.'],
     why:'Teknologi membantu belajar sambil memberi ruang kepada masyarakat untuk memelihara bahasanya.',basis:'Pasal 32 ayat (1)–(2) '+uud},
    {stem:'Kelompok pemuda memadukan musik daerah dengan teknik produksi modern untuk pertunjukan. Langkah mana yang paling menjaga makna karya?',
     correct:'Sepakati pengubahan bersama pelaku tradisi, jelaskan asal karya, dan pertahankan unsur yang disepakati penting.',
     wrong:['Samarkan asal karya agar mudah dipasarkan.','Pertahankan judul tetapi ganti semua unsur sesuka produser.','Larangan memakai teknik luar diterapkan pada semua kegiatan.','Jual hak atas karya sebelum membicarakannya dengan pelaku tradisi.'],
     why:'Pertukaran teknik dapat berjalan bersama penghormatan atas asal dan makna budaya.',basis:'Pasal 32 ayat (1) '+uud}
  ]);
  twkStudy('twk-bentuk-negara', 'Bedakan bentuk negara, cara pengisian jabatan, dan pembagian kewenangan pusat dengan daerah.', [
    {stem:'Daerah menetapkan peraturan layanan dalam lingkup kewenangannya. Apakah keadaan itu menunjukkan daerah memiliki kedaulatan sendiri?',
     correct:'Tidak. Otonomi dijalankan dalam kerangka negara kesatuan.',wrong:['Ya. Semua daerah menjadi negara bagian.','Ya. Setiap daerah boleh keluar dari NKRI.','Tidak. Daerah dilarang membuat peraturan apa pun.','Ya. Otonomi memindahkan kedaulatan kepada kepala daerah.'],
     why:'Pasal 1 ayat (1) mengatur bentuk negara. Pasal 18 memberi daerah otonomi dalam kerangka tersebut.',basis:'Pasal 1 ayat (1) dan Pasal 18 '+uud},
    {stem:'Mana yang menjelaskan bentuk Republik pada tingkat nasional dalam sistem ketatanegaraan Indonesia?',
     correct:'Jabatan Presiden diisi melalui pemilihan dengan masa jabatan yang ditentukan UUD.',
     wrong:['Presiden mewariskan jabatan kepada anggota keluarga.','Ketua DPR otomatis menjadi kepala negara.','Setiap provinsi mempunyai kepala negara sendiri.','Presiden menjabat seumur hidup.'],
     why:'Pasal 6A mengatur pemilihan Presiden dan Wakil Presiden. Pasal 7 mengatur jangka masa jabatan.',basis:'Pasal 1 ayat (1), Pasal 6A, dan Pasal 7 '+uud},
    {stem:'Dalam pembahasan amendemen, ada usul mengubah bentuk Negara Kesatuan Republik Indonesia. Ketentuan mana yang menentukan nasib usul itu?',
     correct:'Bentuk NKRI tidak dapat diubah melalui perubahan UUD.',
     wrong:['Bentuk NKRI dapat diubah dengan peraturan menteri.','Bentuk NKRI dapat diubah melalui keputusan MA.','Bentuk NKRI dapat diubah dengan suara bulat satu DPRD.','Bentuk NKRI dapat diubah lewat usul Presiden tanpa sidang.'],
     why:'Ketentuan perubahan konstitusi secara khusus melindungi bentuk NKRI.',basis:'Pasal 37 ayat (5) '+uud}
  ]);
  twkStudy('twk-hierarki-norma', 'Identifikasi tingkat setiap norma dan periksa apakah aturan pelaksana selaras dengan aturan yang menjadi dasarnya.', [
    {stem:'UU menetapkan syarat layanan dan PP pelaksana justru menambah batas yang bertentangan dengan UU. Norma mana menjadi acuan untuk menilai batas dalam PP?',
     correct:'Undang-undang yang mengatur layanan tersebut.',wrong:['Keputusan pegawai loket.','Kebiasaan di satu instansi.','Komentar penulis rancangan.','Surat permintaan satu pemohon.'],
     why:'UU berada di atas PP dalam hierarki. PP menjalankan pengaturan berdasarkan UU.',basis:'Pasal 7 UU Nomor 12 Tahun 2011 sebagaimana telah diubah terakhir dengan UU Nomor 13 Tahun 2022'},
    {stem:'Penyunting diminta mengurutkan tiga aturan dari tingkat tertinggi. Manakah urutan UUD, Perpres, dan PP yang tepat?',
     correct:'UUD, PP, Perpres',wrong:['PP, UUD, Perpres','Perpres, UUD, PP','UUD, Perpres, PP','PP, Perpres, UUD'],
     why:'UUD berada di posisi teratas. PP berada pada tingkat di atas Perpres.',basis:'Pasal 7 ayat (1) UU Nomor 12 Tahun 2011 sebagaimana telah diubah terakhir dengan UU Nomor 13 Tahun 2022'},
    {stem:'Apakah aturan yang ditetapkan kementerian dapat mengesampingkan UU semata karena diterbitkan belakangan?',
     correct:'Tidak. Wewenang pembentukan dan kesesuaian dengan aturan lebih tinggi tetap harus diperiksa.',
     wrong:['Ya. Setiap aturan terbaru selalu berada pada tingkat tertinggi.','Ya. Aturan menteri setingkat dengan UUD.','Ya. Persetujuan satu instansi cukup mengganti UU.','Tidak. Aturan kementerian tidak pernah diakui.'],
     why:'Pengakuan dan daya ikat aturan kementerian bergantung pada perintah aturan lebih tinggi atau kewenangan pembentukannya.',basis:'Pasal 7–8 UU Nomor 12 Tahun 2011 sebagaimana telah diubah terakhir dengan UU Nomor 13 Tahun 2022'}
  ]);
  twkStudy('twk-pancasila-perumusan', 'Kenali peran tiap tahap: pengenalan gagasan, perumusan naskah, lalu pengesahan Pembukaan UUD.', [
    {stem:'Museum menjelaskan perjalanan dasar negara dengan tiga label. Pasangan dokumen dan tahapan mana yang tepat?',
     correct:'Piagam Jakarta — tahap perumusan oleh Panitia Sembilan.',wrong:['Piagam Jakarta — pengesahan UUD oleh PPKI.','Pembukaan UUD — naskah pidato satu tokoh sebelum perumusan.','Pidato 1 Juni — hasil pengesahan UUD oleh PPKI.','Pembukaan UUD — rancangan yang disahkan Panitia Sembilan.'],
     why:'Piagam Jakarta merupakan bagian proses perumusan. Rumusan dalam Pembukaan UUD disahkan kemudian.',basis:perumusan},
    {stem:'Seorang siswa menyebut pidato 1 Juni dan rumusan Pembukaan UUD sudah memiliki kedudukan yang sama. Bagaimana meluruskan pernyataan itu?',
     correct:'Pidato memperkenalkan gagasan, sementara Pembukaan UUD memuat rumusan yang disahkan.',
     wrong:['Keduanya hanya rancangan tanpa pengesahan.','Pengesahan Pembukaan UUD terjadi sebelum pengenalan.','Pidato adalah naskah UUD yang disahkan.','Piagam Jakarta menggantikan Pembukaan UUD sekarang.'],
     why:'Pisahkan peran historis gagasan dengan kedudukan konstitusional rumusan dalam Pembukaan.',basis:perumusan+' dan Pembukaan '+uud},
    {stem:'Penyusun arsip membutuhkan urutan yang menunjukkan perubahan dari gagasan menjadi dasar negara yang disahkan. Urutan mana yang tepat?',
     correct:'Pidato 1 Juni, Piagam Jakarta, Pembukaan UUD yang disahkan PPKI.',
     wrong:['Pembukaan UUD, Piagam Jakarta, pidato 1 Juni.','Piagam Jakarta, Pembukaan UUD, pidato 1 Juni.','Piagam Jakarta, pidato 1 Juni, Pembukaan UUD.','Pembukaan UUD, pidato 1 Juni, Piagam Jakarta.'],
     why:'Pengenalan gagasan mendahului perumusan Piagam Jakarta, lalu pengesahan Pembukaan mengikuti tahap perumusan.',basis:perumusan}
  ]);
  twkStudy('twk-tatanan-negara', 'Bedakan kedaulatan rakyat, asas negara hukum, dan batas kewenangan penyelenggara.', [
    {stem:'Pejabat menolak permohonan karena kebijakan lisan yang bertentangan dengan prosedur yang berlaku. Prinsip negara mana yang langsung membatasi keputusan tersebut?',
     correct:'Negara hukum menuntut tindakan pejabat memiliki dasar dan prosedur yang sah.',
     wrong:['Keputusan pribadi selalu berlaku bila pejabat dipilih.','Setiap prosedur bisa diganti persetujuan lisan.','Kepentingan pribadi merupakan dasar keputusan pemerintahan.','Pemohon wajib menyusun aturan layanan sendiri.'],
     why:'Asas negara hukum mengikat pemerintah dalam menggunakan kewenangan.',basis:'Pasal 1 ayat (3) '+uud},
    {stem:'Forum mengusulkan supaya keinginan sebagian warga otomatis menggantikan keputusan resmi. Apa batas prinsip kedaulatan rakyat menurut konstitusi?',
     correct:'Pelaksanaannya mengikuti mekanisme dan kewenangan menurut UUD.',
     wrong:['Setiap tuntutan mengganti keputusan seketika.','Kedaulatan diberikan kepada satu pejabat tanpa batas.','Semua keputusan publik hanya mengikuti media sosial.','Usul hanya dapat diajukan oleh pejabat pusat.'],
     why:'UUD menyatakan kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD.',basis:'Pasal 1 ayat (2) '+uud},
    {stem:'Pejabat memungut biaya untuk negara dengan alasan programnya telah disetujui mayoritas. Dasar apa yang perlu diperiksa jika pungutan itu bersifat memaksa?',
     correct:'Pengaturannya dalam undang-undang.',wrong:['Pendapat pribadi pemungut.','Persetujuan lisan beberapa pembayar.','Lokasi kas pembayaran.','Hasil jajak pendapat tanpa aturan.'],
     why:'Konstitusi mensyaratkan pengaturan pajak dan pungutan memaksa untuk keperluan negara dengan undang-undang.',basis:'Pasal 23A '+uud}
  ]);

  // Cadangan tambahan untuk Pengukuran. Tidak tersedia lewat paket latihan.
  const measureReserve = [
    ['tkp-versi', 'Tiga klinik menyerahkan rekap rujukan menggunakan periode berbeda. Rapat bersama dimulai besok dan laporan harus membandingkan periode yang sama. Tindakan Anda?',
      'Sepakati satu periode dengan klinik, minta rekap ulang, dan konfirmasi batas data.',
      'Sajikan rekap terpisah dengan catatan periode dan minta persetujuan pimpinan.',
      'Gabungkan rekap dan tandai bahwa sebagian data mungkin tidak sebanding.',
      'Gunakan periode klinik terbesar dan minta klinik lain menyesuaikan nanti.',
      'Kirim angka sementara tanpa periode supaya rapat tetap bisa dimulai.',
      'Satu periode yang dikonfirmasi ketiga klinik membuat laporan dapat dibandingkan.',
      'Penyajian terpisah mencegah simpulan keliru, tetapi belum menghasilkan rekap sebanding yang dibutuhkan.'],
    ['tkp-peran', 'Dua unit mengelola kunjungan yang sama. Keduanya sudah menyiapkan jadwal, tetapi belum ada petugas yang bertanggung jawab mengonfirmasi izin lokasi. Apa langkah Anda?',
      'Sepakati penanggung jawab izin, batas konfirmasi dan tindak lanjut bersama.',
      'Tawarkan mengambil urusan izin dan beri kabar setelah mendapat konfirmasi.',
      'Minta dua unit menghubungi lokasi sendiri agar salah satunya berhasil.',
      'Arahkan unit mitra menangani izin karena mereka memiliki kontak pertama.',
      'Teruskan jadwal awal dan anggap izin sudah termasuk tanggung jawab mitra.',
      'Kesepakatan menghindari pekerjaan ganda dan menentukan kapan tim harus bertindak bila izin belum turun.',
      'Menawarkan diri menutup celah awal, tetapi batas waktu dan jalur tindak lanjut dengan kedua unit belum jelas.'],
    ['tkp-mitra', 'Mitra pelatihan bisa menyediakan dua sesi, sedangkan permintaan awal Anda tiga sesi. Satu kelas dapat dilaksanakan oleh tim internal. Apa tindakan Anda?',
      'Sepakati dua sesi mitra, tetapkan satu sesi internal, dan cek kapasitas keduanya.',
      'Terima dua sesi mitra dan ajukan penyelenggaraan sesi tambahan kepada pimpinan.',
      'Pangkas satu sesi sebelum memeriksa dampaknya terhadap peserta yang telah mendaftar.',
      'Minta mitra memenuhi tiga sesi sesuai surat awal, dengan jadwal lain bila perlu.',
      'Pindahkan seluruh jadwal agar setiap sesi tetap ditangani oleh pihak mitra.',
      'Kebutuhan peserta terpenuhi dengan membagi tanggung jawab secara jelas dan memeriksa kapasitas nyata.',
      'Pengajuan ke pimpinan membuka solusi, tetapi kebutuhan sesi ketiga belum dikoordinasikan dengan tim pelaksana.'],
    ['tkp-penghubung', 'Kontak lama di unit mitra sudah pindah. Pengecekan bersama akan dilakukan sore ini dan petugas baru belum mengetahui tugas yang harus diverifikasi. Respons Anda?',
      'Konfirmasi pengganti resmi, kirim daftar pemeriksaan, dan cek kesiapan sebelum jadwal.',
      'Minta unit mitra menunjuk pengganti dan berikan jadwal pengecekan sore ini.',
      'Hubungi kembali petugas lama untuk meminta berkas melalui percakapan pribadi.',
      'Minta salah seorang petugas yang tersedia mewakili mitra tanpa penunjukan tertulis.',
      'Lanjutkan pemeriksaan sepihak, lalu beri tahu mitra sesudah berita acara dibuat.',
      'Penunjukan memastikan wewenang, sementara daftar dan cek kesiapan memastikan tugas bisa dilanjutkan.',
      'Penunjukan dan jadwal membantu, tetapi pengganti belum mempunyai daftar hal yang harus ia cek.'],
    ['tkp-kapasitas', 'Stok perlengkapan di satu unit habis sehari sebelum kegiatan. Unit tetangga punya stok, namun sebagian disiapkan untuk keadaan darurat. Apa langkah terbaik?',
      'Cocokkan kebutuhan minimum, lindungi stok darurat, dan sepakati jumlah serta pengembalian.',
      'Minta pinjaman sesuai stok yang dicatat tersedia dan berjanji segera mengembalikannya.',
      'Tunda kegiatan tanpa meninjau jumlah minimum yang bisa dipenuhi unit sendiri.',
      'Usulkan pelaksana kegiatan meminjam langsung tanpa berkoordinasi dengan pengelola.',
      'Minta seluruh stok cadangan dan serahkan penanganan darurat pada unit lain.',
      'Kesepakatan berbasis kebutuhan dan stok riil menolong kegiatan sambil melindungi kesiapan mitra.',
      'Peminjaman tercatat membantu, tetapi stok yang sudah dicadangkan untuk darurat belum diperiksa.'],
    ['tkp-sengketa', 'Dua unit berbeda pendapat tentang tanggal data dianggap final. Laporan gabungan perlu diserahkan dua hari lagi. Catatan sumber masih tersedia. Apa langkah Anda?',
      'Bandingkan catatan dengan kedua unit dan sepakati kriteria final serta cara memperbarui.',
      'Ajukan kedua tanggal kepada koordinator untuk memilih satu tanggal pelaporan.',
      'Pilih tanggal terbaru tanpa mengecek perbedaan yang terjadi sebelum tanggal itu.',
      'Gunakan tanggal masing-masing dan gabungkan seluruh data pada satu tabel akhir.',
      'Terbitkan laporan dengan tanggal unit sendiri agar pekerjaan selesai tepat waktu.',
      'Pemeriksaan sumber menyelesaikan penyebab sengketa dan kriteria bersama membuat pembaruan konsisten.',
      'Koordinator bisa menentukan tanggal, tetapi perbedaan catatan serta kriteria final keduanya belum diselesaikan.'],
    ['tkp-ringkasan', 'Aplikasi menyusun ringkasan pengaduan setiap sore. Pada kasus yang dibaca, ringkasan melewatkan tenggat yang tertulis di akhir satu lampiran. Laporan akan dipakai untuk menentukan prioritas besok. Apa tindakan Anda?',
      'Tandai ringkasan terdampak, uji dokumen sejenis, dan pakai tenggat yang terverifikasi.',
      'Periksa lampiran pada kasus itu, lalu masukkan tenggat yang benar pada ringkasan kasus.',
      'Tunda seluruh laporan sambil mempertahankan semua ringkasan keluaran untuk besok.',
      'Tambahkan tanda pengingat umum dan tetap pakai urutan yang disusun aplikasi.',
      'Hilangkan seluruh tenggat dari ringkasan agar hasil otomatis terlihat konsisten.',
      'Pengujian dokumen sejenis menentukan cakupan kesalahan. Prioritas mengacu pada tenggat yang sudah diperiksa.',
      'Koreksi kasus pertama berguna, tetapi ringkasan lain dengan format lampiran yang sama masih berisiko.'],
    ['tkp-rilis', 'Sistem antrean baru sudah diuji pada jam sepi. Besok puncak pendaftaran dan petugas masih bisa memakai prosedur resmi sementara. Apa langkah Anda sebelum perluasan sistem?',
      'Uji lonjakan di lingkungan latihan dan sepakati prosedur kembali bila layanan terganggu.',
      'Minta pengelola menjaga dukungan teknis dan tambah petugas bantuan selama puncak.',
      'Perluas sistem ke semua loket dan periksa kapasitas ketika antrean mulai panjang.',
      'Jadwalkan pengujian setelah perluasan dan minta petugas mencatat keluhan pemohon.',
      'Ganti alur resmi loket dengan aplikasi pribadi bila sistem baru tidak bisa diakses.',
      'Pengujian kapasitas membatasi risiko sebelum perluasan. Prosedur cadangan menjaga layanan tetap bisa berjalan.',
      'Tambahan dukungan membantu saat terjadi masalah, tetapi kapasitas dan pemulihan belum diuji sebelum penggunaan.'],
    ['tkp-akses-data', 'Sistem punya peran baca dan peran edit. Pegawai pengganti dua hari hanya harus mencocokkan jumlah dokumen, tanpa mengubah isi. Pemilik sistem bersedia menyiapkan peran baru. Apa yang Anda minta?',
      'Berikan baca folder tugas selama dua hari, dengan pencatatan persetujuan pemilik.',
      'Berikan baca folder tugas dan minta pengganti mengingatkan saat penugasan selesai.',
      'Berikan akses edit selama dua hari dengan syarat setiap perubahan dilaporkan.',
      'Gunakan akun pegawai tetap agar pengganti tak perlu proses aktivasi akses baru.',
      'Salin folder ke penyimpanan umum supaya verifikasi bisa dilakukan siapa saja.',
      'Peran baca menutup risiko perubahan data, sementara kedaluwarsa dan catatan persetujuan membatasi akses berdasarkan waktu dan wewenang.',
      'Peran yang dipilih sesuai, tetapi pencabutan akses bergantung pada ingatan pengganti dan persetujuannya belum tercatat.']
  ];
  for (const [i, [id, q, correct, fourth, third, second, first, why, close]] of measureReserve.entries()) {
    const data = {
      ...answers(q, correct, [fourth, third, second, first], 'Skor 5 — ' + why, 'Skor 4 — ' + close),
      reasons: [why, close]
    };
    bank.TKP.push({ ...question(id, 90 + i, data), coverage2026: undefined, measureOnly: true, reserve2026: true });
  }

  // Pemeriksaan gerbang dan pola dilakukan sebelum registrasi; tidak pernah
  // memindahkan soal dari Non Kisi-Kisi atau mengubah isi soal lama.
  for (const [cat, rows] of Object.entries(bank)) {
    const bucket='SKD_'+cat;
    for (const q of rows) {
      if (!window.CPNSKisi2026.inScope(q,bucket) || !catalog.of(q,cat) || !window.CPNSQuestions.valid(q)) {
        throw Error('Soal penguatan tidak memenuhi kisi/struktur: '+q.id);
      }
    }
    window.registerCPNSQuestions({packId:'skd-penguatan-2026-'+cat,bucket,requirePattern:true,questions:rows});
  }
  window.CPNSSkdCoverage={studies,questionIds:Object.fromEntries(Object.entries(bank).map(([cat,qs])=>[cat,qs.filter(q => !q.measureOnly).map(q=>q.id)]))};
})();
