// Contoh Pendalaman terpisah dari bank tes. Angka dan hubungan pada diagram
// merupakan bagian dari contoh yang sama, tanpa mengubah soal atau nilai.
window.TiuVisual = (() => {
  const ink = '#272650', green = '#126650', purple = '#5944ac';
  const mint = '#c6f2e4', lilac = '#e4deff', yellow = '#ffdd8e';
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const text = (x,y,s,w=360,size=22,color=ink) => {
    const fit = String(s).length * size * .61 > w ? `textLength="${w}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${fit}>${escape(s)}</text>`;
  };
  const rect = (x,y,w,h,color,r=9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  const circle = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const line = (d,color=purple) => `<path d="${d}" stroke="${color}" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const diagram = (label, body, h=130) => `<svg class="tv-graphic" role="img" aria-label="${escape(label)}" viewBox="0 0 400 ${h}">${body}</svg>`;
  const nodes = (values, y, fills) => {
    const step = 396/values.length;
    return values.map((v,i) => rect(5+i*step,y,step-6,42,fills[i] || lilac)+text(2+(i+.5)*step,y+29,v,step-13)).join('');
  };
  // Liukan di atas setiap pasangan menunjukkan operasi antarsuku.
  function series(values, operations, note) {
    const step = 396/values.length;
    const links = operations.map((op,i) => {
      const x = 2+(i+1)*step;
      return line(`M${x-.45*step} 48 q${.45*step} -31 ${.90*step} 0 l-8 -1 m8 1 l-2 -8`) + text(x,23,op,step-3,19,purple);
    }).join('');
    return diagram(values.join(', ')+'. '+operations.join(', ')+'. '+note,
      links + nodes(values,54,values.map((v,i)=> i===values.length-1 || v==='?' ? yellow : mint))+text(200,124,note,390,19,green));
  }
  function flow(items, hint) {
    const step = 396/items.length;
    const body = items.map((v,i) => {
      const x = 2+i*step;
      const arrow = i ? line(`M${x-11} 53h21l-7 -7m7 7l-7 7`) : '';
      return arrow+rect(x+16,24,step-32,58,i===items.length-1 ? yellow : i%2 ? lilac : mint,12)+text(x+step/2,61,v,step-41,23);
    }).join('');
    return diagram(items.join(' → ')+'. '+hint,body+text(200,115,hint,388,20,green));
  }
  function grid(rows, caption='') {
    const h = rows.length*47;
    return diagram(rows.map(r=>r.join(', ')).join('. ')+'. '+caption,
      rows.map((row,i)=>nodes(row,4+i*47,row.map((v,j)=>v==='?'?yellow:i===0?lilac:j===0?mint:'#ecf0f6'))).join('')+
      (caption?text(200,h+25,caption,384,19,green):''),h+(caption?33:4));
  }
  function bars(rows) {
    return diagram(rows.map(([name,n,d])=>name+' '+n+' dari '+d).join('. '),rows.map(([name,n,d],i)=>{
      const y = 11+i*52;
      return text(55,y+24,name,102,19) + Array.from({length:d},(_,k)=>rect(114+k*280/d,y,280/d-3,33,k<n?(i?purple:green):'#dde3ef',4)).join('');
    }).join(''),rows.length*52+5);
  }
  function venn(a,b,both,left,right) {
    return diagram(`${a} saja ${left}, keduanya ${both}, ${b} saja ${right}`,
      circle(151,81,72,lilac)+`<g opacity=".78">${circle(249,81,72,mint)}</g>`+
      text(115,62,a,68,17)+text(285,62,b,68,17)+text(120,100,left,68,26)+text(280,100,right,68,26)+
      circle(200,81,24,yellow)+text(200,89,both,42,23),162);
  }
  const cases = {};
  function add(id, question, image, quick, rule, logic) {
    cases[id] = {question,image,ways:[quick,rule,logic]};
  }
  add('pecahan','Tiga dari empat petak diwarnai. Berapa persen luas yang berwarna?',
    bars([['3/4',3,4],['75%',6,8]]),'Satu petak bernilai 25%. Tiga petak berarti 75%.',
    '3 ÷ 4 = 0,75. Kalikan 100% untuk memperoleh 75%.','Bayangkan gambar utuh sebagai 100%. Sisakan seperempat bagian putih, jadi yang berwarna 100% − 25% = 75%.');
  add('banding','Mana yang lebih besar, 5/8 atau 2/3?',
    bars([['5/8',5,8],['2/3',2,3]]),'Kali silang. Karena 5 × 3 = 15 dan 2 × 8 = 16, maka 2/3 lebih besar.',
    'Samakan penyebut menjadi 24. Bandingkan 15/24 dan 16/24. Selisihnya 1/24.',
    'Kedua batang sama panjang. Bagian kosong 3/8 sedikit lebih panjang daripada 1/3, sehingga 5/8 lebih kecil.');
  add('gaji','Gaji Rp4 juta naik 15%. Berapa gaji baru?',
    flow(['4 juta','+600 ribu','4,6 juta'],'10% + 5% = 400 ribu + 200 ribu'),
    'Ambil 10% lalu tambahkan separuhnya. Kenaikannya Rp600.000, jadi gaji baru Rp4.600.000.',
    'Nilai akhir = nilai awal × (1 + persentase). Rp4 juta × 1,15 = Rp4,6 juta.',
    'Untuk setiap Rp100.000 ada tambahan Rp15.000. Ada 40 bagian, jadi bertambah Rp600.000.');
  add('teleskop','Hitung 1/6 + 1/12 + 1/20 tanpa menyamakan semua penyebut.',
    grid([['1/6','1/12','1/20'],['½ − ⅓','⅓ − ¼','¼ − ⅕']],'−⅓ dan +⅓, −¼ dan +¼ saling hapus'),
    'Ambil ujung kiri dan kanan. 1/2 − 1/5 = 3/10.',
    'Gunakan 1/[n(n+1)] = 1/n − 1/(n+1) untuk n = 2, 3, 4. Hasilnya 1/2 − 1/5 = 3/10.',
    'Setiap suku mengukur selisih dua pecahan berurutan. Jarak dari 1/2 ke 1/5 sama dengan jumlah ketiga jarak kecil itu.');
  add('rasio','Modal A dan B berbanding 2 ∶ 3. Jika modal A naik 50%, bagaimana perbandingannya?',
    bars([['A awal',2,3],['A baru',3,3],['B',3,3]]),'Separuh dari 2 adalah 1. Tambahkan satu bagian ke A sehingga sama dengan B.',
    'A baru ∶ B = (2 × 1,5) ∶ 3 = 3 ∶ 3 = 1 ∶ 1.','Misalkan A punya dua koin dan B tiga. Bonus satu koin membuat keduanya punya tiga koin.');
  add('diskon','Tas seharga Rp200.000 didiskon 20% lalu 10%. Berapa harga akhirnya?',
    series([200,160,144],['−20%','−10%'],'Harga dalam ribu rupiah'),
    'Kurangi Rp40.000, lalu kurangi Rp16.000 dari harga kedua. Bayar Rp144.000.',
    'Harga akhir = 200.000 × (1 − 0,2) × (1 − 0,1) = Rp144.000.',
    'Diskon kedua dihitung dari harga yang sudah turun. Total potongan Rp56.000 atau 28% dari harga awal.');
  add('balik','Sesudah diskon 20%, sepatu dijual Rp160.000. Berapa harga normalnya?',
    bars([['160 ribu',4,5],['Normal',5,5]]),'Empat bagian bernilai Rp160.000. Tambahkan satu bagian Rp40.000 untuk mendapat Rp200.000.',
    'Harga awal = harga akhir ÷ (1 − diskon) = 160.000 ÷ 0,8 = Rp200.000.',
    'Harga yang dibayar mewakili 80%. Harga semula terdiri atas lima potongan 20% yang sama besar.');
  add('basis','Harga A 25% lebih tinggi daripada B. Berapa persen B lebih murah daripada A?',
    bars([['A',5,5],['B',4,5]]),'Pakai B = 100 dan A = 125. Selisih 25 dari 125 berarti 20%.',
    '(A − B) ÷ A × 100% = 25/125 × 100% = 20%.','Ukur selisih dari harga A. Dari lima petak milik A, B kurang satu, yaitu seperlima.');
  add('tukar','Bandingkan P = 16% dari 75 dan Q = 75% dari 16.',
    grid([['P','16 × 75','÷ 100'],['Q','75 × 16','÷ 100']],'Keduanya bernilai 12'),
    'Tukar angka persen dengan bilangan yang dikalikan. P = Q.',
    'a% × b = ab/100 = b% × a. Keduanya 1.200/100 = 12.',
    'Luas persegi panjang tetap sama saat panjang dan lebarnya ditukar. Membagi kedua luas dengan 100 juga memberi hasil sama.');
  add('produk','Apakah 48 × 35 sama dengan 24 × 70?',
    grid([['48','×',35],['↓ ÷ 2','','↓ × 2'],[24,'×',70]]),
    'Bagi 48 dengan 2 dan gandakan 35. Hasilnya persis 24 × 70, jadi sama.',
    'a × b = (a/k) × (kb) untuk k ≠ 0. Pilih k = 2, maka kedua hasil sama dengan 1.680.',
    'Belah persegi panjang 48 × 35 menjadi dua bagian 24 × 35. Susun berdampingan menjadi 24 × 70.');
  add('domain','Untuk 0 < x < 1, bandingkan P = x² dengan Q = x.',
    bars([['x = ½',2,4],['x² = ¼',1,4]]),'Mengalikan bilangan positif dengan pecahan antara 0 dan 1 memperkecilnya. P < Q.',
    'P − Q = x(x − 1). Faktor pertama positif dan faktor kedua negatif, jadi P < Q.',
    'Ambil sebagian dari batang yang sudah pendek. Hasilnya selalu lebih pendek dari batang awal untuk setiap x di rentang ini.');
  add('tanda','Jika x ≠ 0, dapatkah kita menentukan mana yang lebih besar antara 3x dan 2x?',
    grid([['x','3x','2x'],[1,3,2],['−1','−3','−2']]),'Uji 1 dan −1. Urutannya terbalik sehingga hubungan tidak dapat ditentukan.',
    'Selisih 3x − 2x = x. Tanda selisih bergantung pada tanda x yang belum diketahui.',
    'Tiga kali keuntungan lebih besar dari dua kali keuntungan. Tiga kali kerugian justru lebih buruk.');
  add('urut','Urutkan P = 0,45 kg, Q = 2/5 kg dan R = 4,8 ons dari yang terkecil.',
    grid([['P','Q','R'],['450 g','400 g','480 g']],'1 ons = 100 gram'),
    'Ubah ke gram. Urutannya Q < P < R.','P = 0,45 × 1.000, Q = 2 × 1.000 ÷ 5 dan R = 4,8 × 100. Jadi 400 < 450 < 480.',
    'Semuanya di bawah setengah kilogram. Q paling jauh dari 500 gram dan R paling dekat.');
  add('cukup','Berapa nilai x? (1) x² = 49. (2) x positif.',
    grid([['(1)','(2)','Gabungan'],['−7 atau 7','x > 0','7']]),'Satu petunjuk memberi dua kemungkinan, yang lain menyaring tanda. Perlu keduanya.',
    'Dari x² = 49 diperoleh x = ±7. Irisannya dengan x > 0 hanya {7}.',
    'Petunjuk kedua saja masih mengizinkan 1 dan 2. Petunjuk pertama saja mengizinkan −7. Hanya jika digabung tersisa satu nilai.');
  add('optimal','Dengan waktu 8 jam, paket A butuh 3 jam dan bernilai 5 poin, B butuh 2 jam dan bernilai 3 poin. Paket boleh diulang. Berapa poin maksimum?',
    grid([['A','B terbanyak','Poin'],[0,4,12],[1,2,11],[2,1,13]]),
    'Coba dua paket A, lalu isi sisa 2 jam dengan B. Hasilnya 13 poin.',
    'Maksimalkan 5A + 3B dengan 3A + 2B ≤ 8 dan A, B bilangan bulat nonnegatif. Untuk A = 0, 1, 2 diperoleh maksimum 12, 11, 13.',
    'A lebih menguntungkan per jam. Dua A dan satu B memakai seluruh waktu. Tiga A sudah melebihi batas.');
  add('bobot','Nilai teori 80 berbobot 30% dan praktik 90 berbobot 70%. Berapa nilai akhir?',
    grid([['Teori','Praktik'],['80 × 0,3','90 × 0,7'],[24,63]]),'Mulai dari 80, tambahkan 70% dari selisih 10. Hasilnya 87.',
    'Rata-rata tertimbang = jumlah nilai × bobot masing-masing dibagi total bobot. (24 + 63) ÷ 1 = 87.',
    'Bayangkan sepuluh nilai. Tiga bernilai 80 dan tujuh bernilai 90. Titik seimbangnya lebih dekat ke 90, yaitu 87.');

  // Studi kasus numerik
  add('kerja','A menyelesaikan satu laporan dalam 6 jam dan B dalam 3 jam. Jika bisa berbagi pekerjaan, berapa lama bersama?',
    bars([['A/jam',1,6],['B/jam',2,6],['Tim/jam',3,6]]),'Anggap ada 6 halaman. Tiap jam A menulis 1 dan B menulis 2. Enam halaman selesai dalam 2 jam.',
    '1/t = 1/6 + 1/3 = 1/2 laporan per jam, maka t = 2 jam.',
    'Dalam dua jam A menyelesaikan sepertiga pekerjaan dan B dua pertiga. Tepat satu laporan.');
  add('papasan','Dua bus berangkat bersamaan dari kota berjarak 240 km dan saling mendekat dengan kecepatan 50 dan 70 km/jam. Kapan bertemu?',
    grid([['A →','Jarak','← B'],['50 km/jam','240 km','70 km/jam'],['100 km','Bertemu','140 km']]),
    'Setiap jam jarak berkurang 120 km. Dalam 2 jam keduanya bertemu.',
    't = jarak ÷ (v₁ + v₂) = 240 ÷ (50 + 70) = 2 jam.',
    'Setelah satu jam mereka baru menutup separuh jarak. Satu jam berikutnya menutup sisanya.');
  add('susul','Pesepeda A unggul 12 km dan melaju 15 km/jam. B mengejar dengan 21 km/jam. Kapan B menyusul?',
    series(['12 km','6 km','0 km'],['−6 km','−6 km'],'Jarak tersisa setiap jam'),
    'B memangkas 6 km tiap jam, jadi butuh 2 jam.','t = jarak awal ÷ selisih kecepatan = 12 ÷ (21 − 15) = 2 jam.',
    'Dalam 2 jam B menempuh 42 km. Posisi A juga 12 + 30 = 42 km dari titik awal B.');
  add('bedaStart','Dua mobil saling mendekat dari jarak 300 km. A melaju 60 km/jam satu jam lebih awal. B melaju 40 km/jam. Berapa lama sejak B berangkat hingga bertemu?',
    series([300,240,0],['A sendiri','A dan B'],'Sisa jarak dalam km'),
    'Kurangi 60 km dahulu. Dengan laju gabungan 100 km/jam, 240 km habis dalam 2 jam 24 menit.',
    't = (300 − 60 × 1) ÷ (60 + 40) = 2,4 jam = 2 jam 24 menit.',
    'Saat B mulai, A sudah di jalan. Hitung dua jam bersama, lalu tutup 40 km terakhir dalam 24 menit.');
  add('umur','Perbandingan usia kakak dan adik 5 ∶ 3. Selisihnya 8 tahun. Berapa usia adik 4 tahun lagi?',
    bars([['Kakak',5,5],['Adik',3,5],['Adik +4',4,5]]),'Dua bagian berarti 8 tahun. Adik kini 12 tahun, jadi nanti 16 tahun.',
    'Usia adik = 3 × 8/(5 − 3) = 12. Tambahkan 4 menjadi 16 tahun.',
    'Empat tahun lagi usia mereka 24 dan 16. Selisih usia tetap 8 meski perbandingannya berubah.');
  add('untung','Modal barang Rp80.000. Label harga Rp120.000 diberi diskon 20%. Berapa persen laba?',
    grid([['Modal','Label','Terjual'],['80 ribu','120 ribu','96 ribu']],'Laba diukur dari modal'),
    'Uang masuk Rp96.000. Selisih Rp16.000 adalah seperlima modal, jadi laba 20%.',
    'Laba = (120.000 × 0,8 − 80.000) ÷ 80.000 × 100% = 20%.',
    'Setiap Rp5.000 yang dikeluarkan kembali menjadi Rp6.000. Tambahan Rp1.000 per Rp5.000 berarti 20%.');
  add('rusak','Modal 20 gelas Rp160.000. Empat pecah. Berapa harga jual per gelas utuh agar laba total 20%?',
    flow(['20 gelas','16 utuh','12 ribu'],'Target penerimaan Rp192.000'),
    'Target penjualan Rp192.000 ditanggung 16 gelas. Masing-masing Rp12.000.',
    'Harga satuan = 160.000 × 1,2 ÷ (20 − 4) = Rp12.000.',
    'Balik modal saja perlu Rp10.000 per gelas utuh. Tambah seperlima menjadi Rp12.000.');
  add('rerata','Dua siswa rata-rata 70 dan delapan siswa rata-rata 85. Berapa rata-rata gabungannya?',
    grid([['Kelompok','Jumlah','Total nilai'],['A',2,140],['B',8,680]]),'Mulai dari 85. Dua dari sepuluh siswa rata-ratanya lebih rendah 15 poin. Kurangi 3 menjadi 82.',
    '(2 × 70 + 8 × 85) ÷ (2 + 8) = 820 ÷ 10 = 82.',
    'Kelompok B empat kali lebih besar. Rata-rata gabungan berada empat kali lebih dekat ke 85 daripada ke 70.');
  add('pekerja','Enam pekerja perlu 12 hari. Setelah 4 hari, tim bertambah menjadi 8 orang dengan laju sama. Berapa hari lagi?',
    grid([['Awal','Selesai','Sisa'],['6 × 12','6 × 4','8 × ?'],[72,24,48]],'Satuan beban kerja adalah orang-hari'),
    'Tersisa pekerjaan 6 orang selama 8 hari. Jika dikerjakan 8 orang, cukup 6 hari lagi.',
    't = (6 × 12 − 6 × 4) ÷ 8 = 6 hari. Total waktu 10 hari.',
    'Penambahan orang hanya mempercepat bagian yang tersisa. Empat hari yang sudah lewat tidak ikut dibagi ulang.');
  add('jeda','Proyek 10 hari dengan 8 orang terhenti 2 hari setelah hari keempat. Berapa tambahan orang agar tepat waktu dengan laju sama?',
    grid([['Kerja','Jeda','Sisa'],['4 hari','2 hari','4 hari'],['32 unit','0 unit','48 unit']],'Satu unit = pekerjaan satu orang sehari'),
    'Beban 6 hari dipadatkan menjadi 4 hari. Butuh 1,5 kali tim awal, yaitu 12 orang. Tambah 4.',
    'Tambahan = 8 × (10 − 4)/(10 − 4 − 2) − 8 = 4 orang.',
    'Jeda menghilangkan 16 orang-hari. Bagikan kekurangan itu ke 4 hari terakhir sehingga perlu 4 orang tambahan.');
  add('pp','Kecepatan pergi 60 km/jam dan pulang 40 km/jam lewat rute yang sama. Berapa kecepatan rata-rata?',
    grid([['Pergi →','← Pulang'],['120 km','120 km'],['2 jam','3 jam']]),'Pilih jarak 120 km supaya mudah dibagi. Total 240 km selama 5 jam, jadi 48 km/jam.',
    'Untuk dua jarak sama, v = 2ab/(a + b) = 2 × 60 × 40/100 = 48 km/jam.',
    'Perjalanan lambat berlangsung lebih lama. Rata-ratanya lebih dekat ke 40 daripada ke 60.');
  add('henti','Bus menempuh 150 km dalam 2,5 jam berkendara dan istirahat 30 menit. Berapa kecepatan rata-rata sejak berangkat sampai tiba?',
    flow(['2,5 jam','+ ½ jam','3 jam'],'Jarak total 150 km'),
    'Gunakan seluruh 3 jam, hasilnya 50 km/jam.','v = jarak total ÷ waktu total = 150 ÷ (2,5 + 0,5) = 50 km/jam.',
    'Saat berhenti, waktu terus berjalan meski jarak tetap. Kecepatan rata-rata perjalanan lebih rendah dari 60 km/jam saat bergerak.');
  add('campur','Campurkan 2 liter larutan gula 10% dengan 3 liter larutan 30%. Berapa kadar campuran jika volume dijumlahkan?',
    grid([['Liter','Kadar','Gula (L)'],[2,'10%','0,2'],[3,'30%','0,9']]),
    'Mulai dari 10%, tambah 3/5 dari selisih 20 poin persentase. Hasilnya 22%.',
    '(2 × 0,10 + 3 × 0,30) ÷ 5 = 0,22 = 22%.',
    'Gula murni berjumlah 1,1 liter di dalam 5 liter. Campuran lebih dekat ke 30% karena larutan itu lebih banyak.');
  add('pipa','Keran mengisi bak dalam 4 jam. Saluran bawah mengosongkan bak penuh dalam 12 jam. Jika kedua laju tetap, kapan bak kosong menjadi penuh?',
    grid([['Masuk','Keluar','Bersih'],['3 unit','1 unit','2 unit']],'Kapasitas bak 12 unit, laju per jam'),
    'Setiap jam masuk 3 unit dan keluar 1. Untuk 12 unit perlu 6 jam.',
    '1/t = 1/4 − 1/12 = 2/12 = 1/6. Jadi t = 6 jam.',
    'Kebocoran membuang sepertiga air yang masuk. Hanya dua pertiga laju awal yang tersisa sehingga durasi menjadi satu setengah kali.');
  add('giliran','A bisa selesai dalam 4 hari, B dalam 6 hari. Mereka bergantian sehari penuh mulai dari A. Berapa lama hingga selesai?',
    series([0,3,5,8,10,12],['A +3','B +2','A +3','B +2','A +2'],'Kapasitas penuh 12 unit'),
    'Dua putaran menghasilkan 10 unit. Dua unit terakhir perlu 2/3 hari A. Total 4⅔ hari.',
    'Dalam dua hari tim menyelesaikan 1/4 + 1/6 = 5/12. Sisa setelah 4 hari adalah 1/6, dibagi laju A 1/4 menjadi 2/3 hari.',
    'Hari kelima giliran A. Ia sanggup 3 unit sehari, sehingga bisa berhenti setelah menyelesaikan 2 unit.');
  add('paket','Dua roti dan satu susu Rp18.000. Satu roti dan dua susu Rp21.000. Berapa harga satu roti dan satu susu?',
    grid([['Roti','Susu','Ribu Rp'],[2,1,18],[1,2,21],[3,3,39]]),
    'Jumlahkan harga kedua paket lalu bagi 3. Satu pasangan Rp13.000.',
    '2r + s = 18 dan r + 2s = 21. Maka 3(r + s) = 39, sehingga r + s = 13 ribu.',
    'Jika dua paket dibongkar, ada tiga roti dan tiga susu. Bagi rata menjadi tiga paket identik.');
  add('dua','Dari 30 siswa, 18 suka musik, 15 suka seni lukis dan 7 suka keduanya. Berapa yang tidak suka keduanya sama sekali?',
    venn('Musik','Lukis',7,11,8),'Yang suka minimal satu = 18 + 15 − 7 = 26. Sisanya 4 siswa.',
    'Di luar kedua himpunan = 30 − (18 + 15 − 7) = 4.',
    'Hitung tiga daerah terpisah. Ada 11 hanya musik, 7 keduanya, dan 8 hanya lukis. Empat siswa berada di luar gambar.');
  add('tiga','Irisan A dan B ada 9 orang, A dan C ada 7, B dan C ada 8. Setiap irisan itu mencakup 3 orang yang ikut ketiganya. Berapa yang ikut tepat dua?',
    grid([['A ∩ B','A ∩ C','B ∩ C'],['9 − 3','7 − 3','8 − 3'],[6,4,5]],'Keluarkan pusat dari setiap pasangan'),
    'Buang tiga peserta rangkap tiga dari setiap pasangan. Jumlahkan 6 + 4 + 5 = 15.',
    'Tepat dua = jumlah irisan pasangan − 3 × irisan rangkap tiga = 24 − 9 = 15.',
    'Setiap orang yang ikut tiga kegiatan muncul di tiga daftar. Supaya tidak ikut terhitung sama sekali, hapus dari ketiganya.');
  add('bak','Air naik dari 1/3 menjadi 3/4 bak setelah ditambah 25 liter. Berapa kapasitas bak?',
    bars([['Awal',4,12],['Akhir',9,12]]),'Lima petak mewakili 25 liter. Dua belas petak berarti 60 liter.',
    'Kapasitas = 25 ÷ (3/4 − 1/3) = 25 ÷ (5/12) = 60 liter.',
    'Hanya selisih isi yang mewakili air tambahan. Bak berisi 20 liter pada awalnya dan 45 liter sesudahnya.');
  add('luas','Pada segitiga siku-siku, kedua sisi tegak lurus berukuran 6 cm dan 8 cm. Berapa luasnya?',
    diagram('Persegi panjang 8 kali 6 dibelah diagonal',rect(125,10,152,102,lilac,0)+'<path d="M125 10V112H277Z" fill="#8ee2c5"/>'+line('M125 10L277 112M125 98h14v14')+text(84,67,'6 cm')+text(200,135,'8 cm'),142),
    'Setengahkan 6 menjadi 3, lalu 3 × 8 = 24 cm².','L = ½ × alas × tinggi = ½ × 8 × 6 = 24 cm².',
    'Diagonal membagi persegi panjang seluas 48 cm² menjadi dua segitiga yang sama luas. Masing-masing 24 cm².');
  add('skala','Pada denah berskala 1 ∶ 200, panjang taman 5 cm dan lebarnya 3 cm. Berapa luas sebenarnya?',
    grid([['Panjang','Lebar','Luas'],['5 cm','3 cm','15 cm²'],['10 m','6 m','60 m²']]),
    'Satu sentimeter mewakili dua meter. Kalikan 10 m dengan 6 m untuk memperoleh 60 m².',
    'Luas asli = 15 × 200² cm² = 600.000 cm² = 60 m².',
    'Satu kotak 1 cm × 1 cm mewakili 2 m × 2 m. Ada 15 kotak, masing-masing seluas 4 m².');
  add('volume','Kotak berukuran 6 × 4 × 3 cm diisi kubus satuan 1 cm³. Berapa banyak kubus yang muat?',
    diagram('Tiga lapisan, masing-masing 6 kolom kali 4 baris',[0,1,2].map(i=>Array.from({length:24},(_,k)=>rect(17+i*130+(k%6)*18,7+Math.floor(k/6)*18,16,16,[lilac,mint,yellow][i],3)).join('')+text(70+130*i,106,'24')).join(''),115),
    'Satu lapisan berisi 24 kubus. Tiga lapis berisi 72 kubus.',
    'Volume = p × l × t = 6 × 4 × 3 = 72 cm³. Tiap kubus mengisi 1 cm³.',
    'Susun empat baris berisi enam kubus di dasar. Ulangi dua kali di atasnya hingga terisi tiga tingkat.');

  // Deret angka. Setiap label penghubung terikat pada satu lompatan.
  function deret(id,values,ops,note,quick,rule,logic) {
    add(id,'Tentukan suku berikutnya dari '+values.join(', ')+', …',series([...values,'?'],ops,note),quick,rule,logic);
  }
  deret('diagnosis',[3,6,11,18,27],['+3','+5','+7','+9','+11'],'Selisih kedua selalu +2',
    'Perhatikan loncatan 3, 5, 7, 9. Tambahkan 11 ke 27 untuk memperoleh 38.',
    'Mulai dari n = 1, Uₙ = n² + 2. Suku keenam = 6² + 2 = 38.',
    'Kurangi setiap suku dengan 2. Tersisa 1, 4, 9, 16, 25. Sesudah 25 ada 36, lalu kembalikan 2.');
  deret('beda',[35,31,25,17,7],['−4','−6','−8','−10','−12'],'Besar pengurangan naik 2',
    'Pengurang berikutnya 12. Hasilnya 7 − 12 = −5.',
    'Beda ke-n adalah −2(n+1). Untuk langkah kelima, beda = −12. Maka U₆ = −5.',
    'Turun 10 langkah saja sudah melewati nol. Dua langkah lagi membawa kita ke −5.');
  deret('negatif',[81,'−27',9,'−3'],['÷ (−3)','÷ (−3)','÷ (−3)','÷ (−3)'],'Tanda berganti, besar nilai dibagi 3',
    'Lihat besarnya dahulu. Setelah 3 ada 1 dan gilirannya positif, jadi 1.',
    'Uₙ = 81 × (−1/3)ⁿ⁻¹. U₅ = 81 × 1/81 = 1.',
    'Setiap dua langkah tanda kembali sama dan nilai dibagi 9. Dari 81 ke 9 lalu 1.');
  deret('fibo',[2,3,5,8,13],[],'2 + 3 = 5     3 + 5 = 8     5 + 8 = 13',
    'Tambahkan dua suku terakhir. 8 + 13 = 21.',
    'Untuk n ≥ 3, Uₙ = Uₙ₋₁ + Uₙ₋₂. Maka U₆ = 13 + 8 = 21.',
    'Setiap suku menyimpan jumlah dua pendahulunya. Dari 5 dan 8 terbentuk 13, lalu dari 8 dan 13 terbentuk 21.');
  deret('geser',[1,2,4,7,12],[],'1 + 2 + 1 = 4     2 + 4 + 1 = 7',
    'Jumlah dua suku selalu kurang 1 dari target. Jadi 7 + 12 + 1 = 20.',
    'Uₙ = Uₙ₋₁ + Uₙ₋₂ + 1, sehingga U₆ = 12 + 7 + 1 = 20.',
    'Tambahkan 1 ke tiap suku. Deret 2, 3, 5, 8, 13 berlanjut ke 21. Kurangi lagi 1 menjadi 20.');
  deret('campuran',[2,5,11,23,47],['×2+1','×2+1','×2+1','×2+1','×2+1'],'Hasil kali selalu kurang satu',
    'Gandakan 47 lalu tambah 1. Jawabannya 95.',
    'Uₙ₊₁ = 2Uₙ + 1. Jadi U₆ = 2 × 47 + 1 = 95.',
    'Tambah 1 ke semua angka. Sekarang 3, 6, 12, 24, 48 selalu berlipat dua. Setelah 96, kurangi lagi 1 menjadi 95.');
  deret('kuadrat',[2,5,10,17,26],['+3','+5','+7','+9','+11'],'1² + 1, 2² + 1, 3² + 1, …',
    'Angkanya satu di atas kuadrat sempurna. Suku berikutnya 36 + 1 = 37.',
    'Uₙ = n² + 1, jadi U₆ = 6² + 1 = 37.',
    'Selisih ganjil bertambah dua. Setelah 9 ada 11, jadi 26 + 11 = 37.');
  deret('siklus',[5,10,13,12,24],['×2','+3','−1','×2','+3'],'Ulangi tiga operasi dari kiri',
    'Setelah kali dua selalu tambah tiga. Maka 24 + 3 = 27.',
    'Langkah 3k + 1 dikali 2, 3k + 2 ditambah 3, dan 3k + 3 dikurangi 1. Langkah ke-5 memberi 27.',
    'Kelompokkan 5, 10, 13 dan 12, 24, ?. Dalam tiap kelompok angka ketiga tiga lebih besar dari angka kedua.');
  deret('selang',[7,12,10,15,13],['+5','−2','+5','−2','+5'],'Dua langkah memberi kenaikan 3',
    'Setelah turun 2, naik 5. Jadi 13 + 5 = 18.',
    'Uₙ₊₂ = Uₙ + 3. Suku keenam = suku keempat + 3 = 18.',
    'Baca hanya posisi genap. Urutannya 12, 15, 18.');
  add('kosong','Lengkapi deret 23, 16, ?, 2, −5.',
    series([23,16,'?',2,'−5'],['−7','−7','−7','−7'],'Satu langkah turun tujuh'),
    'Kurangi 16 dengan 7. Jawabannya 9.','U₃ = U₁ + 2b = 23 + 2(−7) = 9.',
    'Suku tengah tepat di antara 16 dan 2, jadi setengah dari 18.');
  add('larik','Lengkapi 5, 100, 10, 90, 15, 80, ?, ?.',
    grid([['Ganjil',5,10,15,'?'],['Genap',100,90,80,'?']],'Ganjil +5, genap −10'),
    'Lompat satu suku. Setelah 15 ada 20 dan setelah 80 ada 70.',
    'U₂ₖ₋₁ = 5k dan U₂ₖ = 110 − 10k. Untuk k = 4 diperoleh 20 dan 70.',
    'Bayangkan dua orang bergiliran menghitung. Orang pertama maju lima, orang kedua mundur sepuluh.');
  add('lompat','Nilai pada indeks 1, 7 dan 30 mengikuti pola linear. Berapa U₁₅?',
    grid([['Suku ke-','Nilai'],[1,3],[7,15],[30,61],[15,'?']]),
    'Dua kali indeks ditambah satu selalu cocok. Untuk indeks 15 hasilnya 31.',
    'b = (15 − 3)/(7 − 1) = 2. U₁₅ = 3 + (15 − 1) × 2 = 31.',
    'Dari indeks 7 ke 15 ada 8 langkah, walau baris tabel tidak berurutan. Tambahkan 16 ke 15.');
  add('mundur','Jika barisan aritmetika ini dilanjutkan ke belakang, berapa U₂?',
    grid([['Suku ke-','Nilai'],[5,14],[6,22],[7,30],[2,'?']]),
    'Mundur tiga kali dari 14. Hasilnya 6, −2, lalu −10.',
    'U₂ = U₅ + (2 − 5) × 8 = 14 − 24 = −10.',
    'Jarak indeks 2 ke 5 adalah tiga langkah. Angka awal harus 24 lebih kecil daripada 14.');
  add('turun','U₄ = 11, U₇ = −4 dan beda tetap. Berapa nilai U₁₂?',
    grid([['Suku ke-','Nilai'],[4,11],[7,'−4'],[12,'?']]),
    'Penurunan 15 dalam tiga langkah berarti turun 5 per langkah. Lima langkah lagi memberi −29.',
    'b = (−4 − 11)/(7 − 4) = −5. U₁₂ = −4 + 5(−5) = −29.',
    'Dari −4 bergerak 25 satuan ke kiri pada garis bilangan. Jarak ke nol bertambah menjadi 29.');
  add('indeks','Pada barisan aritmetika 48, 56, 64, 72, …, bilangan 160 merupakan suku keberapa?',
    grid([['Suku ke-',1,2,3,'?'],['Nilai',48,56,64,160]],'Selisih nilai 112, beda tiap langkah 8'),
    '112 ÷ 8 = 14 lompatan. Tambahkan posisi awal, jadi suku ke-15.',
    'n = 1 + (Uₙ − a)/b = 1 + (160 − 48)/8 = 15.',
    'Posisi pertama sudah memuat 48. Satu lompatan tiba di posisi kedua, maka 14 lompatan tiba di posisi ke-15.');
  add('ganjil','Pada pola 4, −3, 8, −6, 12, −9, …, tentukan U₂₀.',
    grid([['Ganjil',4,8,12,'…'],['Genap','−3','−6','−9','?']]),
    'Suku ke-20 adalah anggota kesepuluh baris genap. Hasilnya −30.',
    'U₂ₖ = −3k, jadi U₂₀ = −3 × 10 = −30.',
    'Kelompokkan setiap dua angka menjadi satu pasangan. Setiap pasangan berakhir dengan kelipatan negatif tiga.');
  add('jauh','Operasi +7 dan −4 berulang dari U₁ = 2. Berapa U₃₂?',
    series([2,9,5,12,8],['+7','−4','+7','−4'],'31 langkah = 15 pasang + 1 langkah'),
    'Setiap pasang menambah 3. Dari 2 tambah 45 lalu 7, hasil 54.',
    'U₂ₖ = 9 + (k − 1) × 3. Untuk k = 16 hasilnya 54.',
    'Baca posisi genap mulai dari 9. Untuk mencapai anggota genap ke-16 ada 15 kenaikan tiga.');
  add('bedaBalik','U₄ = 9, U₅ = 16, U₆ = 25 dan beda kedua tetap. Tentukan U₂.',
    series(['?',4,9,16,25],['+3','+5','+7','+9'],'Baca dari kanan dan kurangi bedanya'),
    'Sebelum +7 ada +5 dan +3. Dari 9 mundur ke 4, lalu 1.',
    'Beda kedua = (25 − 16) − (16 − 9) = 2. Maka U₂ = 9 − (7 − 2) − (7 − 4) = 1.',
    'Ini cocok dengan urutan kuadrat 3², 4², 5². Dua posisi sebelum 3² adalah 1².');
  add('sisa','Dari U₁ = 10, ulangi +6, −9, +1. Berapa U₂₁?',
    series([10,16,7,8],['+6','−9','+1'],'Satu putaran mengurangi nilai 2'),
    'Ada 20 langkah. Enam putaran memberi −12 dan dua langkah sisa memberi −3. Jadi 10 − 12 − 3 = −5.',
    '20 = 6 × 3 + 2. U₂₁ = 10 + 6(6 − 9 + 1) + 6 − 9 = −5.',
    'Putaran lengkap keenam berakhir di suku ke-19 dengan nilai −2. Lanjut ke 4 dan akhirnya −5.');

  function hitung(id,expr,parts,hint,quick,rule,logic) {
    add(id,'Berapakah nilai '+expr+'?',flow(parts,hint),quick,rule,logic);
  }
  hitung('lapis','√(7 + √(5 + √16))',['√16','√(5+4)','√(7+3)'],'Dari dalam ke luar',
    'Mulai dari √16 = 4, lalu √9 = 3, sehingga tersisa √10.',
    'Substitusikan hasil tiap lapisan. √(7 + √(5 + 4)) = √(7 + 3) = √10.',
    'Hanya dua lapisan dalam yang berupa kuadrat sempurna. Berhenti di √10, di antara 3 dan 4.');
  hitung('akarTambah','√(13 + 4√10)',['13','8 + 5','8 × 5 = 40'],'4√10 = 2√40',
    'Cari pasangan berjumlah 13 dan berproduk 40. Pecah menjadi √8 + √5 = 2√2 + √5.',
    '(√a + √b)² = a + b + 2√(ab). Ambil a = 8 dan b = 5, sehingga akar utamanya √8 + √5.',
    'Cek balik dengan menguadratkan 2√2 + √5. Bagian biasa memberi 8 + 5 dan suku silang memberi 4√10.');
  hitung('akarKurang','√(11 − 6√2)',['11','9 + 2','9 × 2 = 18'],'6√2 = 2√18',
    'Pasangan yang dicari 9 dan 2. Kurangkan akar besar dengan akar kecil, yaitu 3 − √2.',
    '√(a + b − 2√(ab)) = |√a − √b|. Untuk 9 dan 2, hasilnya 3 − √2.',
    'Hasil akar utama tidak negatif. √2 − 3 negatif sehingga gunakan kebalikannya.');
  hitung('sejenis','√72 − √32 + √8',['6√2','− 4√2','+ 2√2'],'Keluarkan faktor 36, 16 dan 4',
    'Hitung koefisien 6 − 4 + 2 = 4. Hasilnya 4√2.',
    '√(a²b) = |a|√b untuk b ≥ 0. Setelah disederhanakan semua suku memuat √2, jadi (6 − 4 + 2)√2.',
    'Anggap √2 satu paket. Enam paket dikurangi empat dan ditambah dua menyisakan empat paket.');
  hitung('mutlak','√((3 − 8)²)',['3 − 8','(−5)²','√25'],'Akar utama tidak negatif',
    'Ambil jarak antara 3 dan 8, yaitu 5.','√(x²) = |x|, sehingga |3 − 8| = 5.',
    'Baik 5 maupun −5 jika dikuadratkan menjadi 25. Tanda akar memilih nilai yang tidak negatif.');
  hitung('sekawan','6/(√7 + 1)',['√7 + 1','× (√7 − 1)','7 − 1'],'Penyebut berubah menjadi 6',
    'Kalikan atas dan bawah dengan √7 − 1. Kedua faktor 6 habis dicoret, tersisa √7 − 1.',
    '(a+b)(a−b) = a²−b². Maka 6(√7−1)/(7−1) = √7−1.',
    'Cari bilangan yang jika dikalikan penyebut menghasilkan 6. Pasangan beda tanda menghilangkan dua suku silang.');
  hitung('pangkat','8⁴ ÷ 4⁵',['2¹²','÷ 2¹⁰','2²'],'Samakan semua basis menjadi 2',
    'Kali pangkat dalam dan luar. Selisih 12 dan 10 adalah 2, jadi jawabannya 4.',
    '(aᵐ)ⁿ = aᵐⁿ dan aᵖ/aᑫ = aᵖ⁻ᑫ untuk a ≠ 0. Maka 2¹²⁻¹⁰ = 4.',
    'Ada dua belas faktor 2 di atas dan sepuluh di bawah. Tersisa dua faktor 2 di atas.');
  hitung('tengah','98 × 102',['98','100','102'],'Keduanya berjarak 2 dari 100',
    'Ambil 100² lalu kurangi 2². Hasilnya 9.996.',
    '(a − b)(a + b) = a² − b². Dengan a = 100 dan b = 2 diperoleh 10.000 − 4 = 9.996.',
    'Dari persegi 100 × 100, pindahkan pita selebar 2 ke sisi lain. Sudut 2 × 2 tidak ikut terpakai.');
  hitung('kurung','(⅔ + ¼) × 12',['⅔ × 12','¼ × 12','8 + 3'],'Kali 12 ke tiap suku',
    'Bagikan pengali 12 ke dalam kurung. Hasilnya 8 + 3 = 11.',
    'Samakan penyebut menjadi 12. (8/12 + 3/12) × 12 = 11.',
    'Bayangkan 12 petak. Ambil delapan petak untuk dua pertiga dan tiga petak untuk seperempat, tersisa satu petak.');
  hitung('bagi','¾ ÷ ⅜',['6/8','÷ 3/8','6 ÷ 3'],'Berapa kelompok ⅜ di dalam ¾?',
    'Ubah ¾ menjadi 6/8. Ada dua kelompok 3/8.',
    'Balik pecahan pembagi lalu kalikan. 3/4 × 8/3 = 2.',
    'Potong kue menjadi delapan bagian. Enam potong bisa dibagikan kepada dua orang yang masing-masing mendapat tiga potong.');
  hitung('berulang','0,272727… dalam pecahan paling sederhana',['100x','− x','99x = 27'],'Geser dua digit agar ekornya sama',
    'Dua digit berulang berarti penyebut 99. Sederhanakan 27/99 menjadi 3/11.',
    'Misalkan x = 0,2727…. Maka 100x = 27,2727…. Kurangkan x untuk mendapat 99x = 27. Jadi x = 3/11.',
    'Menggeser dua digit penuh menghasilkan ekor desimal identik. Selisih kedua bilangan tepat 27.');
  add('kpk','Dua bel berbunyi bersama pukul 08.00 lalu setiap 6 dan 8 menit. Kapan keduanya berbunyi bersama lagi?',
    grid([['A',6,12,18,24],['B',8,16,24,'…']]),'Kelipatan positif pertama yang sama adalah 24. Jadi pukul 08.24.',
    'KPK(6,8) = 2³ × 3 = 24 menit. Waktunya 08.24.',
    'Tunggu empat putaran bel A. Pada saat yang sama bel B sudah menyelesaikan tiga putaran.');
  add('fpb','Ada 36 pensil dan 48 buku. Berapa paket identik terbanyak tanpa sisa?',
    grid([['Barang','Jumlah','Per paket'],['Pensil',36,3],['Buku',48,4]]),
    'Selisih 12 membagi keduanya tepat. Buat 12 paket.',
    'FPB(36,48) = 2² × 3 = 12. Tiap paket berisi 3 pensil dan 4 buku.',
    'Rasio paling sederhana 3 ∶ 4. Paket yang lebih kecil dari itu tidak mungkin memakai jumlah bulat dan tetap mempertahankan rasio.');
  add('coret','Bandingkan 17 × 43 dan 17 × 42.',
    grid([['P',17,'× 43'],['Q',17,'× 42']]),'Abaikan faktor positif yang sama. 43 lebih besar daripada 42, jadi P > Q.',
    'P − Q = 17 × (43 − 42) = 17 > 0, maka P > Q.',
    'Keduanya punya 17 kelompok. Setiap kelompok P memiliki satu benda lebih banyak.');
  add('akarBanding','Bandingkan P = 3√5 dan Q = 2√11.',
    grid([['','P','Q'],['Asal','3√5','2√11'],['Kuadrat',45,44]]),
    'Keduanya positif. Kuadratnya 45 dan 44, jadi P > Q.',
    'P² − Q² = 9 × 5 − 4 × 11 = 1. Karena P + Q positif, P − Q juga positif.',
    'Jika dua persegi punya luas 45 dan 44, sisi persegi pertama pasti lebih panjang.');

  // Logika verbal. Titik atau nama dalam irisan mewakili saksi yang sama.
  add('rantai','Semua petugas loket telah dilatih. Semua yang telah dilatih memegang sertifikat. Apa kesimpulannya?',
    flow(['Loket','Terlatih','Sertifikat'],'Semua anggota mengikuti dua panah'),
    'Coret penghubung “terlatih”. Semua petugas loket memegang sertifikat.',
    'Jika A ⊆ B dan B ⊆ C, maka A ⊆ C. A adalah kelompok petugas loket.',
    'Ambil sembarang petugas loket. Ia pasti melewati pelatihan sehingga ikut mendapat sertifikat.');
  add('sebagian','Sebagian relawan adalah perawat. Semua perawat terlatih. Apa yang pasti?',
    flow(['Relawan X','Perawat','Terlatih'],'Ikuti satu orang yang ada di irisan'),
    'Pertahankan kata “sebagian”. Sebagian relawan terlatih.',
    'Ada x di A ∩ B dan B ⊆ C. Maka x juga berada di A ∩ C.',
    'Cukup pilih satu relawan yang perawat. Ia pasti terlatih. Relawan lain mungkin punya latar berbeda.');
  add('terpisah','Semua berkas merah bersifat rahasia. Tidak ada berkas rahasia di rak umum. Bolehkah berkas merah ada di sana?',
    grid([['Merah','Rahasia','Rak umum'],['Ya','Ya','Tidak']]),
    'Larangan untuk berkas rahasia juga berlaku untuk semua berkas merah. Tidak boleh.',
    'A ⊆ B dan B ∩ C = ∅ mengakibatkan A ∩ C = ∅.',
    'Satu berkas merah di rak umum akan sekaligus rahasia dan berada di tempat yang melarangnya. Kedua premis akan bertentangan.');
  add('luar','Sebagian guru tidak mengikuti seminar. Semua guru adalah pendidik. Apa yang pasti tentang pendidik?',
    grid([['Orang','Pendidik','Seminar'],['Guru X','Ya','Tidak']]),
    'Guru yang absen tetap pendidik. Sebagian pendidik tidak mengikuti seminar.',
    'Ada x ∈ A di luar B. Karena A ⊆ C, ada anggota C di luar B.',
    'Tandai satu guru yang absen. Mengganti sebutan orang itu menjadi pendidik tidak mengubah kehadirannya.');
  add('induk','Semua auditor dan semua analis memakai kartu identitas. Apakah semua analis pasti auditor?',
    grid([['Peran','Kartu'],['Auditor','Ya'],['Analis','Ya']],'Dua panah menuju kelompok yang sama'),
    'Tidak dapat disimpulkan. Keduanya hanya berbagi satu ciri.',
    'A ⊆ C dan B ⊆ C tidak menjamin B ⊆ A. Hubungan A dengan B belum ditentukan.',
    'Dua orang berbeda bisa sama-sama punya kartu meskipun pekerjaan mereka berbeda. Contoh ini memenuhi semua premis.');
  add('irisan','Sebagian editor adalah penulis. Bisakah kita menyatakan sebagian penulis adalah editor?',
    venn('Editor','Penulis','X','?','?'),
    'Ya. Tukar dua kelompok yang berbagi satu anggota.',
    'A ∩ B = B ∩ A. Jika irisan pertama berisi anggota, irisan kedua juga berisi anggota.',
    'Bayangkan Rani sekaligus editor dan penulis. Rani tetap orang yang sama dari sudut pandang kedua kelompok.');
  add('modus','Jika sistem aktif, lampu menyala. Sistem aktif. Bagaimana keadaan lampu?',
    flow(['Aktif','Aturan','Menyala'],'P benar, ikuti P → Q'),
    'Syarat pertama terpenuhi. Lampu pasti menyala.',
    'Modus ponens. Dari P → Q dan P, simpulkan Q.',
    'Lampu padam saat sistem aktif akan melanggar aturan yang diberikan. Jadi lampu menyala.');
  add('tolens','Jika rapat berlangsung, pintu dikunci. Pintu tidak dikunci. Apakah rapat berlangsung?',
    grid([['Rapat','→','Terkunci'],['Tak rapat','←','Tak terkunci']],'Balik arah dan ingkari keduanya'),
    'Akibat yang wajib terjadi ternyata tidak ada. Rapat tidak berlangsung.',
    'Modus tollens. Dari P → Q dan ¬Q, simpulkan ¬P.',
    'Andaikan rapat berlangsung, pintu pasti terkunci. Fakta pintu tidak dikunci menggugurkan dugaan itu.');
  add('tigaPremis','Jika lolos seleksi, peserta mendapat akun. Pemilik akun menerima jadwal. Penerima jadwal mendapat kode. Dita lolos. Apa yang ia dapat?',
    flow(['Lolos','Akun','Jadwal','Kode'],'Tiga implikasi, satu peserta'),
    'Ikuti panah tanpa putus. Dita mendapat akun, jadwal, dan kode.',
    'P → Q, Q → R dan R → S memberi P → S. Karena P benar, S benar.',
    'Dita memenuhi syarat pertama. Setiap hasil membuat syarat berikutnya terpenuhi hingga kode diberikan.');
  add('tolakAwal','Jika hujan, jalan basah. Hari ini tidak hujan. Apakah jalan pasti kering?',
    grid([['Hujan','Jalan','Mungkin?'],['Tidak','Basah','Ya'],['Tidak','Kering','Ya']]),
    'Tidak pasti. Premis tidak menjelaskan semua penyebab jalan basah.',
    'Dari P → Q dan ¬P, nilai Q belum dapat ditentukan. Menyangkal anteseden tidak sah.',
    'Penyiram taman bisa membasahi jalan saat tidak hujan. Bisa juga tidak ada yang menyiram.');
  add('balikPanah','Jika listrik padam, alarm berbunyi. Alarm berbunyi. Apakah listrik pasti padam?',
    grid([['Sebab','Akibat'],['Listrik padam','Alarm berbunyi'],['Uji alarm?','Alarm berbunyi']]),
    'Belum tentu. Arah panah hanya dari listrik padam ke alarm.',
    'P → Q dan Q tidak menjamin P. Menegaskan konsekuen merupakan kekeliruan.',
    'Alarm bisa saja sedang diuji. Satu penyebab lain sudah cukup untuk membantah kepastian listrik padam.');
  add('atau','Dina hadir Senin atau Selasa, mungkin keduanya. Ia tidak hadir Senin. Kapan ia pasti hadir?',
    grid([['Senin','Selasa'],['Tidak','?']],'Minimal satu hari harus terpenuhi'),
    'Coret Senin. Tinggal Selasa.',
    'P ∨ Q dan ¬P mengharuskan Q. Ini disebut silogisme disjungtif.',
    'Jika Selasa juga absen, Dina tidak hadir pada kedua hari. Itu bertentangan dengan janji awal.');
  add('negasiDan','Apa ingkaran “Laporan lengkap dan tepat waktu”?',
    grid([['Lengkap','Tepat waktu','Ingkaran'],['Ya','Ya','Salah'],['Ya','Tidak','Benar'],['Tidak','Ya','Benar'],['Tidak','Tidak','Benar']]),
    'Ganti “dan” menjadi “atau” dan ingkari kedua unsur. Laporan tidak lengkap atau tidak tepat waktu.',
    'Hukum De Morgan memberi ¬(P ∧ Q) ≡ ¬P ∨ ¬Q. Keduanya juga boleh gagal sekaligus.',
    'Satu kekurangan sudah menggugurkan klaim semula. Laporan lengkap yang terlambat saja sudah cukup.');
  add('negasiSemua','Apa ingkaran “Semua peserta membawa kartu”?',
    grid([['Peserta','A','B','C'],['Kartu','Ya','Ya','Tidak']],'C saja cukup menggugurkan klaim'),
    'Ganti “semua” dengan “ada yang tidak”. Ada peserta yang tidak membawa kartu.',
    '¬(∀x P(x)) ≡ ∃x ¬P(x). Satu contoh penyangkal sudah cukup.',
    'Dua orang membawa kartu, satu tertinggal. Klaim semua membawa kartu sudah gugur meski sebagian besar membawanya.');
  add('perlu','Peserta hanya boleh masuk jika membawa kartu. Rani membawa kartu. Apakah ia pasti boleh masuk?',
    flow(['Boleh masuk','Bawa kartu'],'Kartu adalah syarat perlu'),
    'Belum pasti. “Hanya jika” menunjukkan sesuatu yang wajib dipenuhi.',
    'Masuk → kartu. Kartu adalah syarat perlu untuk masuk, tetapi kartu → masuk tidak diberikan.',
    'Mungkin ada pemeriksaan nama atau waktu. Membawa kartu memenuhi satu syarat saja.');
  add('negasiAda','Apa ingkaran “Ada berkas yang belum lengkap”?',
    grid([['Berkas','A','B','C'],['Lengkap','Ya','Ya','Ya']],'Tidak boleh tersisa satu pengecualian'),
    'Semua berkas sudah lengkap.',
    '¬(∃x ¬P(x)) ≡ ∀x P(x). Negasi “ada yang tidak” menghasilkan “semua”.',
    'Jika masih ada satu saja berkas kurang lengkap, pernyataan awal tetap benar. Jadi seluruh berkas harus lengkap untuk menyangkalnya.');
  add('setara','Lampu hijau menyala jika dan hanya jika gerbang terbuka. Lampu mati. Bagaimana gerbang?',
    grid([['Lampu','Gerbang'],['Menyala','Terbuka'],['Mati','Tertutup']]),
    'Kedua keadaan selalu sejalan. Gerbang tertutup.',
    'P ↔ Q memuat P → Q dan Q → P. Dari ¬P dan Q → P diperoleh ¬Q.',
    'Gerbang terbuka mengharuskan lampu menyala. Karena lampu mati, gerbang tidak terbuka.');
  add('bantah','Kejadian apa yang membantah “Jika berkas lengkap, permohonan diproses”?',
    grid([['Lengkap','Diproses','Aturan'],['Ya','Ya','Terpenuhi'],['Ya','Tidak','Gugur'],['Tidak','Apa pun','Tetap']]),
    'Cari syarat yang terpenuhi tetapi hasilnya gagal. Berkas lengkap dan permohonan tidak diproses.',
    '¬(P → Q) ≡ P ∧ ¬Q. Hanya kombinasi itu yang menyalahi implikasi.',
    'Janji hanya berlaku saat dokumen lengkap. Periksa kasus tersebut dan temukan layanan yang tidak diberikan.');
  add('ekuivalen','Ubah “Jika berlatih, maka terampil” ke kalimat setara dengan kata “atau”.',
    grid([['Berlatih','Terampil','P → Q'],['Ya','Tidak','Salah'],['Tidak','Apa pun','Benar'],['Ya','Ya','Benar']]),
    'Ingkari syarat awal, pertahankan akibat. Tidak berlatih atau terampil.',
    'P → Q ≡ ¬P ∨ Q. Kata “atau” di sini bersifat inklusif.',
    'Kedua kalimat hanya salah saat orang itu berlatih tetapi tidak terampil. Jadi nilai kebenarannya selalu sama.');

  // Urutan, tim dan penalaran induktif
  add('posisi','Lima kursi berjajar. A di ujung kiri, E di ujung kanan. B tepat sebelum C. D di kursi kedua. Siapa di tengah?',
    grid([['1','2','3','4','5'],['A','D','?','?','E']],'Blok B–C menempati dua kursi kosong'),
    'Sisa kursi 3 dan 4 hanya muat B lalu C. Jadi B di tengah.',
    'Posisi C = posisi B + 1. Pasangan kosong hanya (3,4), maka B = 3.',
    'Jika C di tengah, B harus di kursi kedua yang sudah ditempati D.');
  add('jarak','Lima peserta duduk berjajar. B di posisi 3. Tepat satu kursi memisahkan A dari B dan A tidak boleh di ujung kiri. Di mana A?',
    grid([['1','2','3','4','5'],['×','–','B','–','?']],'Selisih posisi dua kursi'),
    'Dari B geser dua kursi ke setiap sisi. Coret kiri, jadi A di posisi 5.',
    '|A − 3| = 2 memberi A = 1 atau 5. Larangan posisi 1 menyisakan 5.',
    'Satu kursi pemisah berarti dua langkah. Kanan adalah satu-satunya arah yang diizinkan.');
  add('jadwal','A, B, C bertugas sekali masing-masing pada Senin sampai Rabu. A harus sebelum B. C di Selasa. Siapa pada Rabu?',
    grid([['Senin','Selasa','Rabu'],['?','C','?']],'A harus mendahului B'),
    'B harus mengambil hari terakhir, Rabu.',
    'Hari kosong {1,3} dan A < B. Maka A = 1 dan B = 3.',
    'B pada Senin membuat A tidak punya hari lebih awal. Jadi B pada Rabu.');
  add('pasang','A, B, C memegang satu tugas berbeda. B menulis. A tidak memeriksa. Siapa yang menyunting?',
    grid([['Nama','Tulis','Periksa','Sunting'],['B','✓','×','×'],['A','×','×','?'],['C','×','?','?']]),
    'Coret tugas B dan larangan A. Hanya menyunting yang tersisa untuk A.',
    'Pemetaan satu ke satu memberi A ∈ {periksa, sunting}. Karena A ≠ periksa, A = sunting.',
    'Bila C menyunting, A terpaksa memeriksa. Itu melanggar larangan, maka A menyunting.');
  add('tim','Jika A terpilih, B wajib ikut. B dan C tidak bisa bersama. Jika C terpilih, bagaimana status A?',
    grid([['A','B','C'],['Perlu B','Dilarang','Terpilih']]),
    'C mencoret B. Tanpa B, A juga tidak dapat dipilih.',
    'A → B dan C → ¬B. Karena C benar, ¬B benar. Kontraposisi menghasilkan ¬A.',
    'Andaikan A ikut, B harus ikut juga. Itu membuat B dan C bersama, melanggar syarat.');
  add('lingkar','Empat peserta mengelilingi meja bundar. A di utara, B di timur. C berhadapan dengan A. Di arah mana D?',
    diagram('Meja bundar dengan A di utara, B di timur dan C di selatan',circle(200,95,61,lilac)+
      [[200,22,'A'],[273,95,'B'],[200,168,'C'],[127,95,'?']].map(([x,y,n])=>circle(x,y,21,n==='?'?yellow:mint)+text(x,y+7,n)).join(''),191),
    'Tandai C di selatan. Kursi barat tersisa untuk D.',
    'Pada 4 kursi, orang berhadapan berjarak 4 ÷ 2 = 2 posisi. A berhadapan C, sehingga B berhadapan D.',
    'Bayangkan kompas. Di seberang timur adalah barat, maka D di barat.');
  add('tetap','Empat acara A, B, C, D dijadwalkan berurutan. A paling awal dan B tepat sebelum C. Apa yang pasti tentang D?',
    grid([['1','2','3','4'],['A','B','C','D'],['A','D','B','C']]),
    'D hanya bisa kedua atau keempat. D tidak mungkin ketiga.',
    'Blok BC dapat mulai pada 2 atau 3. Komplemen kursi terisi menghasilkan D ∈ {4,2}.',
    'Jika D di tengah tiga kursi terakhir, pasangan BC akan terpisah.');
  add('sampel','Dari 100 pengguna aplikasi yang mengisi survei, 85 puas. Apakah 85% seluruh warga pasti puas?',
    bars([['Responden',17,20]]),'Batasi kesimpulan pada 85% responden. Kepuasan semua warga belum diketahui.',
    'Proporsi sampel = 85/100. Generalisasi ke warga memerlukan sampel yang mewakili populasi dan tetap mengandung ketidakpastian.',
    'Warga tanpa akses aplikasi tidak ikut menjawab. Pengalaman mereka bisa berbeda.');
  add('sebab','Sesudah antrean daring dibuka, waktu tunggu turun dari 40 menjadi 25 menit. Jumlah loket juga bertambah. Apakah aplikasi satu-satunya penyebab?',
    grid([['Periode','Loket','Menit'],['Awal',2,40],['Akhir',4,25]]),
    'Ada dua perubahan sekaligus. Penurunan 15 menit belum bisa dikaitkan hanya dengan aplikasi.',
    'Untuk menguji pengaruh aplikasi, bandingkan kondisi dengan jumlah loket, jenis layanan, dan beban pemohon yang setara.',
    'Bahkan tanpa aplikasi, penambahan petugas bisa memperpendek antrean. Perlu data pembanding.');
  add('dampak','Mesin baru menaikkan produksi, tetapi biaya naik. Apa simpulan yang didukung kedua data?',
    grid([['Periode','Unit','Biaya'],['Awal',100,'1 juta'],['Akhir',120,'1,5 juta']]),
    'Produksi naik 20% dan biaya naik 50%. Laba belum dapat dipastikan.',
    'Biaya per unit naik dari Rp10.000 ke Rp12.500. Laba memerlukan data pendapatan dikurangi biaya.',
    'Barang yang dibuat lebih banyak belum tentu seluruhnya terjual. Hindari menyimpulkan laba naik.');
  add('prediksi','Jumlah pemohon tiga pekan terakhir 50, 55, dan 60. Apa perkiraan pekan berikutnya bila tren linear berlanjut?',
    series([50,55,60,'?'],['+5','+5','+5'],'Asumsi tren mingguan tetap'),
    'Teruskan penambahan 5 menjadi sekitar 65 pemohon.',
    'Prediksi linear = 60 + (60 − 50)/2 = 65. Ini estimasi bersyarat.',
    'Dua pekan sebelumnya menunjukkan pertambahan sama. Pekan libur dapat mengubah pola sehingga 65 tidak dijamin.');
  add('analogi','Pelatihan mengurangi kesalahan di cabang A. Apa yang paling menguatkan dugaan bahwa pelatihan juga efektif di cabang B?',
    grid([['Cabang','Prosedur','Kesalahan'],['A','Sama','Entri data'],['B','Sama','Entri data']]),
    'Pilih kesamaan prosedur dan sumber kesalahan yang menjadi sasaran pelatihan.',
    'Analogi induktif menguat jika kedua kasus serupa pada ciri yang berhubungan dengan hasil. Kesimpulannya tetap berupa dugaan.',
    'Jika penyebab di B adalah kerusakan alat, pelatihan entri data belum tentu membantu. Kesamaan jenis kesalahan lebih relevan daripada ukuran gedung.');

  // Panel gambar menggunakan geometri SVG agar putaran dan pantulan konsisten.
  const arrow = (angle,fill=purple) => `<path transform="rotate(${angle})" d="M0 -25L20 1H8V22H-8V1H-20Z" stroke="${purple}" stroke-width="3" fill="${fill}"/>`;
  const corner = index => circle([-18,18,18,-18][index],[-18,-18,18,18][index],8,purple);
  const dots = count => Array.from({length:count},(_,i)=>circle(-18+(i%3)*18,-18+Math.floor(i/3)*18,6,green)).join('');
  const shapes = { A:circle(0,0,14,purple), B:rect(-14,-14,28,28,green,2), C:'<path d="M0 -17L17 14H-17Z" fill="#af6118"/>' };
  const pair = letters => [...letters].map((s,i)=>`<g transform="translate(${(i-(letters.length-1)/2)*21} 0) scale(.6)">${shapes[s]}</g>`).join('');
  function panels(label,rows) {
    return diagram(label,rows.map((row,i)=>row.map((obj,j)=>{
      const w = 396/row.length, x = 2+(j+.5)*w, y = 38+i*76;
      return rect(x-w/2+4,y-35,w-8,70,obj==='?'?yellow:'#e9e8fb')+
        `<g transform="translate(${x} ${y})">${obj==='?' ? text(0,9,'?',40,28) : obj}</g>`;
    }).join('')).join(''),rows.length*76);
  }
  add('rotasi','Ke mana arah panah pada panel berikutnya?',
    panels('Atas, kanan, bawah, lalu kosong',[[arrow(0),arrow(90),arrow(180),'?']]),
    'Dari bawah putar seperempat lingkaran searah jarum jam. Panah mengarah ke kiri.',
    'Sudut dari atas bertambah 90° setiap langkah. Sudut keempat adalah 3 × 90° = 270°, yaitu kiri.',
    'Bayangkan jarum jam bergerak dari angka 12 ke 3 lalu 6. Tujuan berikutnya angka 9.');
  add('warna','Panah berputar dan berganti isian. Seperti apa gambar keempat?',
    panels('Atas ungu, kanan putih, bawah ungu, lalu kosong',[[arrow(0),arrow(90,'white'),arrow(180),'?']]),
    'Telusuri arah dahulu, lalu warna. Jawabannya panah kiri berisi putih.',
    'Sudut = 3 × 90° = 270°. Panel genap selalu berisi putih.',
    'Panel keempat berhadapan dengan panel kedua dan warnanya sama karena sudah lewat dua perubahan.');
  add('sudut','Titik berpindah satu sudut tiap langkah. Di mana titik berikutnya?',
    panels('Kiri atas, kanan atas, kanan bawah, lalu kosong',[[corner(0),corner(1),corner(2),'?']]),
    'Ikuti tepi kotak searah jarum jam. Titik menuju kiri bawah.',
    'Nomori sudut 0, 1, 2, 3 mulai kiri atas searah jarum jam. Setelah indeks 2 ada 3, yaitu kiri bawah.',
    'Tiga sudut sudah terisi secara bergantian. Sudut tersisa sebelum kembali ke awal ialah kiri bawah.');
  add('jumlah','Jumlah titik bertambah mengikuti dua langkah yang berulang. Berapa titik berikutnya?',
    panels('Satu, tiga, empat, enam titik, lalu kosong',[[dots(1),dots(3),dots(4),dots(6),'?']]),
    'Selisihnya +2, +1, +2. Giliran +1 sehingga ada 7 titik.',
    'Setiap dua langkah bertambah 3. Panel kelima = panel ketiga + 3 = 7.',
    'Baca panel ganjil saja. Satu titik menjadi empat, lalu tujuh.');
  add('bentuk','Pola tiga bentuk ini berulang. Apa bentuk kelima?',
    panels('Lingkaran, persegi, segitiga, lingkaran, kosong',[[shapes.A,shapes.B,shapes.C,shapes.A,'?']]),
    'Setelah lingkaran selalu muncul persegi.',
    'Sisa pembagian 5 oleh 3 adalah 2. Ambil bentuk kedua, yaitu persegi.',
    'Tiga panel pertama membentuk satu kelompok. Kelompok berikutnya dimulai lagi dari lingkaran dan persegi.');
  add('putar','Terapkan perubahan arah baris atas pada baris bawah.',
    panels('Atas menjadi kanan. Kiri menjadi apa?',[[arrow(0),arrow(90)],[arrow(270),'?']]),
    'Putar panah kiri seperempat putaran searah jarum jam. Hasilnya atas.',
    'Perubahan +90°. Dari 270° ke 360° setara dengan 0° atau atas.',
    'Bayangkan kertas diputar ke kanan. Sisi kiri kertas kini berada di atas.');
  add('cermin','Titik dicerminkan terhadap garis mendatar. Lengkapi pasangan bawah.',
    panels('Kiri atas menjadi kiri bawah. Kanan atas menjadi apa?',[[corner(0),corner(3)],[corner(1),'?']]),
    'Pertahankan sisi kanan, tukar atas dengan bawah. Titik di kanan bawah.',
    'Dengan pusat sebagai titik asal, refleksi mendatar memetakan (x, y) menjadi (x, −y). Kanan atas menjadi kanan bawah.',
    'Lipat kotak sehingga tepi atas menyentuh tepi bawah. Kedua sudut kanan bertemu.');
  add('lawan','Titik berpindah ke sudut berseberangan. Ke mana titik bawah harus dipindah?',
    panels('Kiri atas menuju kanan bawah. Kanan atas menjadi apa?',[[corner(0),corner(2)],[corner(1),'?']]),
    'Ikuti diagonal dari kanan atas menuju kiri bawah.',
    'Rotasi 180° mengubah (x, y) menjadi (−x, −y). Jadi kanan atas menjadi kiri bawah.',
    'Sudut tujuan tidak berbagi satu sisi pun dengan sudut awal. Hanya kiri bawah yang memenuhi.');
  add('ganti','Pasangan atas mengubah arah dan isian. Lengkapi pasangan bawah.',
    panels('Atas ungu menjadi kanan putih. Bawah putih menjadi apa?',[[arrow(0),arrow(90,'white')],[arrow(180,'white'),'?']]),
    'Putar 90° ke kanan, lalu tukar isian. Panah kiri berwarna ungu.',
    'Tambahkan 90° pada sudut awal 180° dan balik status isian putih menjadi ungu. Hasil 270° ungu.',
    'Bayangkan dua lapisan. Lapisan bentuk berputar ke kiri dari arah bawah, sedangkan lapisan warna berganti dari putih ke ungu.');
  add('ganda','Jika jumlah titik dilipatgandakan seperti baris pertama, berapa titik di kotak kosong?',
    panels('Dua menjadi empat. Tiga menjadi berapa?',[[dots(2),dots(4)],[dots(3),'?']]),
    'Gandakan tiga menjadi enam titik.',
    'Rasio keluaran terhadap masukan = 4/2 = 2. Hasil baris kedua = 3 × 2 = 6.',
    'Buat satu salinan untuk setiap titik asal. Tiga asli ditambah tiga salinan menjadi enam.');
  const combine = (id,label,example,quick,rule,logic) =>
    add(id,'Pada setiap baris, dua kotak kiri menghasilkan kotak ketiga. '+label+' Apa isi kotak kosong?',
      panels('Baris pertama lingkaran dan persegi, persegi dan segitiga, '+example.map(s=>({A:'lingkaran',B:'persegi',C:'segitiga'})[s]).join(' dan ')+'. Baris kedua lingkaran dan segitiga, lingkaran dan persegi, kosong.',
        [[pair('AB'),pair('BC'),pair(example.join(''))],[pair('AC'),pair('AB'),'?']]),quick,rule,logic);
  combine('xor','Hapus bentuk kembar.',['A','C'],'Coret lingkaran yang muncul dua kali. Sisakan segitiga dan persegi.',
    'Selisih simetris berisi bentuk yang muncul tepat sekali. {●, ▲} △ {●, ■} = {▲, ■}.',
    'Baris atas kehilangan persegi karena muncul di dua kotak. Pada baris bawah yang ganda adalah lingkaran.');
  combine('gabung','Gabungkan semua bentuk unik.',['A','B','C'],'Ambil lingkaran dan segitiga, lalu tambahkan persegi. Ada tiga bentuk.',
    'Gabungan {●, ▲} ∪ {●, ■} = {●, ▲, ■}. Setiap bentuk dicatat sekali.',
    'Buat daftar bentuk yang pernah muncul di baris bawah. Lingkaran cukup dicatat sekali meski terlihat di dua kotak.');
  combine('iris','Pertahankan bentuk yang sama.',['B'],'Pilih satu bentuk yang ada di kedua kotak, yaitu lingkaran.',
    'Irisan {●, ▲} ∩ {●, ■} = {●}.',
    'Persegi hanya ada di kanan dan segitiga hanya di kiri. Lingkaran lolos kedua syarat.');
  add('tambahTitik','Jumlahkan titik pada dua kotak pertama tiap baris. Berapa isi kotak kosong?',
    panels('Dua dan tiga menjadi lima. Empat dan dua menjadi berapa?',[[dots(2),dots(3),dots(5)],[dots(4),dots(2),'?']]),
    'Empat ditambah dua menjadi enam titik.',
    'C = A + B. Baris pertama 2 + 3 = 5, baris kedua 4 + 2 = 6.',
    'Bayangkan memindahkan semua titik ke kotak terakhir tanpa membuang satu pun. Totalnya enam.');
  add('latin','Tiap baris dan kolom harus memuat tiga bentuk berbeda. Bentuk mana yang hilang?',
    panels('Lingkaran, persegi, segitiga. Persegi, segitiga, lingkaran. Segitiga, lingkaran, kosong.',[[shapes.A,shapes.B,shapes.C],[shapes.B,shapes.C,shapes.A],[shapes.C,shapes.A,'?']]),
    'Baris akhir sudah punya segitiga dan lingkaran. Sisanya persegi.',
    'Setiap baris memakai {●, ■, ▲} tepat sekali. Kurangi {▲, ●} sehingga tersisa {■}.',
    'Periksa lewat kolom terakhir. Segitiga dan lingkaran sudah ada sehingga persegi juga cocok secara vertikal.');

  add('teleskopPanjang','Tentukan jumlah 1/(2×3) + 1/(3×4) + … + 1/(9×10).',
    grid([['Awal','Tengah','Akhir'],['½ − ⅓','⅓ − … − ⅑','⅑ − ⅒']],'Yang tertinggal hanya ½ dan −⅒'),
    'Kurangi ujung pertama dengan pecahan terakhir. 1/2 − 1/10 = 4/10 = 2/5.',
    'Setiap 1/[n(n+1)] = 1/n − 1/(n+1). Untuk n dari 2 sampai 9, seluruh suku dalam habis berpasangan, menyisakan 2/5.',
    'Bayangkan isi tangki turun dari 1/2 ke 1/3, lalu 1/4 hingga 1/10. Total penurunan sama dengan selisih awal dan akhir.');
  add('pembilang','Bandingkan 7/12 dan 7/15 tanpa menghitung desimal.',
    bars([['7/12',7,12],['7/15',7,15]]),
    'Pembilang positif sama. Penyebut lebih kecil memberi pecahan lebih besar, maka 7/12 > 7/15.',
    'Selisihnya 35/60 − 28/60 = 7/60 > 0. Jadi 7/12 lebih besar.',
    'Bagi dua kue sama besar menjadi 12 dan 15 potong. Tujuh potong dari kue pertama lebih banyak karena tiap potong lebih besar.');
  add('duaBalik','Ada 40 orang. Sebanyak 24 bisa berenang, 21 bersepeda dan 5 tidak bisa berenang maupun bersepeda. Berapa yang bisa kedua olahraga?',
    venn('Renang','Sepeda','?',14,11),
    'Sebanyak 35 orang punya minimal satu keahlian. Jumlah dua daftar 45, sehingga 10 orang terhitung dua kali.',
    'Irisan = 24 + 21 − (40 − 5) = 10 orang.',
    'Di luar daftar renang ada 16 orang. Lima tidak bisa berenang maupun bersepeda, jadi 11 hanya bersepeda. Dari 21 pesepeda, 10 juga bisa berenang.');
  add('hanyaSatu','Dalam klub baca, 20 orang membaca fiksi, 16 membaca sejarah, dan 7 membaca keduanya. Berapa yang membaca tepat satu jenis?',
    venn('Fiksi','Sejarah',7,13,9),
    'Tambahkan bagian luar irisan, yaitu 13 + 9 = 22 orang.',
    'Tepat satu = 20 + 16 − 2 × 7 = 22 orang.',
    'Ketujuh pembaca ganda tercatat dua kali. Keluarkan mereka dari kedua daftar karena pertanyaannya meminta tepat satu jenis.');
  add('kontrol','Setelah pelatihan, kesalahan di unit A turun. Unit B tidak dilatih. Keduanya menangani jumlah berkas yang sama. Apakah data mendukung manfaat pelatihan?',
    grid([['Unit','Sebelum','Sesudah'],['A',30,12],['B',30,28]],'Banyak kesalahan per periode'),
    'Unit A turun 18 kesalahan dan B hanya 2. Selisih ini mendukung dugaan manfaat pelatihan.',
    'Bandingkan perubahan kedua unit. (30 − 12) − (30 − 28) = 16. Perbedaan awal dan faktor lain tetap perlu diperiksa.',
    'Jika penyebabnya hanya perubahan umum di kantor, kedua unit mungkin turun serupa. Penurunan lebih besar di A memperkuat dugaan, tanpa memastikan penyebab tunggal.');
  add('silang','Di setiap baris, bentuk yang muncul dua kali dihapus. Lengkapi sel terakhir.',
    panels('Lingkaran dan segitiga bertemu persegi dan segitiga, tersisa lingkaran dan persegi. Baris kedua persegi dan segitiga bertemu lingkaran dan persegi.',
      [[pair('AC'),pair('BC'),pair('AB')],[pair('BC'),pair('AB'),'?']]),
    'Hapus kedua persegi di baris kedua. Tersisa segitiga dan lingkaran.',
    'Selisih simetris memberi {■, ▲} △ {●, ■} = {▲, ●}.',
    'Periksa jumlah kemunculan tiap bentuk. Persegi muncul dua kali, sedangkan lingkaran dan segitiga masing-masing sekali.');
  add('kuantor','Semua kepala tim adalah auditor. Semua auditor adalah pegawai. Sebagian kepala tim adalah pengajar. Apa kesimpulan pasti tentang pengajar?',
    diagram('Kelompok pegawai memuat auditor, auditor memuat kepala tim. X adalah kepala tim sekaligus pengajar.',
      rect(8,4,384,173,lilac,48)+text(200,32,'Pegawai')+rect(42,42,316,127,mint,47)+text(200,70,'Auditor')+
      rect(75,80,250,80,yellow,36)+text(200,109,'Kepala tim')+text(200,140,'X juga pengajar',210,19),182),
    'Ikuti X dari kotak terdalam ke luar. Sebagian pengajar adalah auditor sekaligus pegawai.',
    'K ⊆ A ⊆ P dan ada X ∈ K ∩ G. Maka X ∈ A ∩ P ∩ G. Kata “sebagian” tetap berlaku.',
    'Cukup satu kepala tim yang mengajar untuk membuktikan adanya pengajar di kelompok pegawai. Posisi semua pengajar lain belum diketahui.');
  add('rantaiBalik','Jika aplikasi aktif, server menyala. Jika server menyala, indikator hijau. Indikator tidak hijau. Apakah aplikasi aktif?',
    flow(['Tidak hijau','Tak menyala','Tidak aktif'],'Telusuri akibat yang gagal ke arah asal'),
    'Ikuti rantai dari belakang. Indikator tidak hijau berarti server tidak menyala, jadi aplikasi tidak aktif.',
    'A → B dan B → C menghasilkan A → C. Kontraposisinya ¬C → ¬A. Karena ¬C benar, diperoleh ¬A.',
    'Jika aplikasi aktif, server harus menyala dan indikator pasti hijau. Itu bertentangan dengan fakta sehingga aplikasi tidak aktif.');

  // Dari tabel ke beda satu langkah. Suku acuan dipilih dekat target.
  add('ke93','Jika beda tiap suku tetap, berapa nilai suku ke-93?',
    grid([['Suku ke-','Nilai'],[18,76],[33,136],[48,196],[68,276],[93,'?']],'Indeks +15 → nilai +60, jadi d = 4'),
    'Dari 68 ke 93 ada 25 langkah. Tambahkan 25 × 4 = 100 ke 276. Jawabannya 376.',
    'd = (136 − 76) ÷ (33 − 18) = 4. U₉₃ = U₆₈ + (93 − 68) × 4 = 376.',
    'Kalikan nomor suku dengan 4. Hasilnya selalu kurang 4 dari nilai tabel, misalnya 18 × 4 = 72. Jadi 93 × 4 + 4 = 376. Digit terakhir saja belum membuktikan polanya.');
  add('ke17','Tentukan suku ke-17 pada barisan aritmetika berikut.',
    grid([['Suku ke-',3,14,25],['Nilai',14,47,80]],'11 langkah mengubah nilai sebesar 33'),
    'Suku ke-17 hanya tiga langkah setelah suku ke-14. Tambahkan 3 × 3 ke 47 menjadi 56.',
    'd = (47 − 14) ÷ (14 − 3) = 3. U₁₇ = U₁₄ + (17 − 14) × 3 = 56.',
    'Dari 14 ke 25 ada 11 langkah. Bagilah kenaikan 33 merata, lalu ambil tiga langkah saja. Nilainya harus berada di antara 47 dan 80.');
  add('ke12','Beda antarsuku tetap. Berapa nilai suku ke-12?',
    grid([['n',5,8,9,12,13,14],['Uₙ',67,103,115,'?',163,175]],'Dari 13 ke 14 naik 12'),
    'Mundur satu langkah dari suku ke-13. Hasilnya 163 − 12 = 151.',
    'Uₙ = Uₖ + (n − k)d. Dengan k = 13 dan d = 175 − 163 = 12, U₁₂ = 163 + (−1) × 12 = 151.',
    'Cek dari kiri. Dari suku 9 ke 12 ada tiga langkah. Nilai awal 115 ditambah 36 juga menghasilkan 151.');
  add('keMinus','Diketahui beda tetap. Berapa U₂₉?',
    grid([['Suku ke-',8,12,19,29],['Nilai',42,18,'−24','?']],'Turun 24 dalam 4 langkah'),
    'Setiap langkah turun 6. Dari suku 19 maju sepuluh langkah, jadi −24 − 60 = −84.',
    'd = (18 − 42) ÷ 4 = −6. U₂₉ = −24 + (29 − 19)(−6) = −84.',
    'Nilai nol tepat di suku ke-15. Maju 14 langkah lagi berarti berada 84 satuan di bawah nol.');
  add('ke6','Suku ke-2, ke-3, ke-4 bernilai 4, 12, 48. Jika pengali mengikuti nomor suku tujuan, berapa U₆?',
    series([4,12,48,240,'?'],['×3','×4','×5','×6'],'Dari U₂ menuju U₆'),
    'Lengkapi suku ke-5 dahulu. 48 × 5 = 240, lalu 240 × 6 = 1.440.',
    'Uₙ = n × Uₙ₋₁. Maka U₆ = U₄ × 5 × 6 = 48 × 30 = 1.440.',
    'Selisih 8 dan 36 berbeda. Rasio 3 dan 4 cocok dengan nomor suku. Dengan pola ini, lanjutkan pengali 5 lalu 6.');
  add('acuan','Pada barisan aritmetika, U₄₀ = 181 dan U₅₂ = 241. Berapa U₃₇?',
    grid([['n',37,40,52],['Uₙ','?',181,241]],'Mundur 3 langkah dari U₄₀'),
    'Kenaikan 60 dalam 12 langkah berarti naik 5 tiap suku. Mundur tiga langkah memberi 181 − 15 = 166.',
    'U₃₇ = U₄₀ + (37 − 40) × 5 = 166.',
    'Jika mulai dari 166 dan bergerak maju 15 kali sebesar 5, hasilnya 241, tepat pada suku ke-52.');

  add('bagiFoto','Apakah 24 : 420 dan 32 : 560 bernilai sama?',
    grid([['24 : 420','÷ 12','2 : 35'],['32 : 560','÷ 16','2 : 35']],'Bagi kedua angka dalam satu rasio'),
    'Ya. Dari 24 ke 32, bagi 3 lalu kali 4. Lakukan juga pada 420. Hasilnya 140 × 4 = 560.',
    'a : b = c : d jika a × d = b × c untuk pembagi tak nol. Di sini 24 × 560 = 420 × 32 = 13.440.',
    'Kedua pembagian sama-sama berarti 2 bagian untuk setiap 35 bagian. Jatah per orang tetap saat jumlah dan penerimanya naik sebanding.');
  add('ujiSilang','Benarkah 35 : 36 sama dengan 108 : 135?',
    diagram('Silangkan 35 dengan 135 dan 36 dengan 108',rect(45,5,82,44,mint)+rect(273,5,82,44,lilac)+rect(45,79,82,44,lilac)+rect(273,79,82,44,mint)+
      line('M133 28L267 101',green)+line('M133 101L267 28')+text(86,35,35)+text(314,35,108)+text(86,109,36)+text(314,109,135)),
    'Tidak. Ruas kanan setara 4/5. Jika pembagi 36, empat perlima darinya kurang dari 35.',
    '35 × 135 = 4.725, sedangkan 36 × 108 = 3.888. Kedua hasil kali silang berbeda.',
    '35/36 hampir satu utuh. Pada 108/135 masih kurang seperlima dari satu, sehingga kedua nilai berbeda.');
  add('skalaBagi','Manakah yang tetap senilai dengan 15 : 24 setelah angka pertama menjadi 45?',
    grid([['Awal',15,24],['× 3',45,'?']]),'15 menjadi 45 setelah dikali 3. Maka 24 juga dikali 3 menjadi 72.',
    '15 : 24 = 45 : x. Hitung x = 24 × 45 ÷ 15 = 72.',
    'Tiga kali lipat persediaan perlu dibagi kepada tiga kali lebih banyak orang supaya setiap bagian sama.');
  add('cariPembagi','Tentukan x pada 144 : 36 = 252 : x.',
    grid([['Dibagi','Pembagi','Hasil'],[144,36,4],[252,'?',4]]),
    'Kedua ruas harus menghasilkan 4. Bagi 252 dua kali dengan 2 menjadi 126 lalu 63.',
    '144 × x = 36 × 252. Jadi x = 36 × 252 ÷ 144 = 63.',
    'Jika tiap orang menerima 4 benda, 252 benda cukup untuk 63 orang. Periksa dengan 63 × 4 = 252.');
  add('kemasan','Harga 12 buku Rp84.000. Berapa harga 18 buku dengan harga satuan sama?',
    grid([['Buku',12,6,18],['Ribu Rp',84,42,'?']]),'18 adalah 12 ditambah separuhnya. Tambahkan Rp42.000 ke Rp84.000 menjadi Rp126.000.',
    '84.000 ÷ 12 = x ÷ 18, sehingga x = 7.000 × 18 = 126.000.',
    'Buat paket enam buku. Dua paket seharga Rp84.000 sehingga tiga paket seharga Rp126.000.');
  add('cekSatu','Apakah 36 : 60 dan 240 : 84 dapat sama?',
    grid([['36 < 60','Hasil < 1'],['240 > 84','Hasil > 1']]),
    'Tidak. Ruas kiri di bawah 1 dan ruas kanan di atas 1. Langsung eliminasi.',
    '36 × 84 = 3.024 sedangkan 60 × 240 = 14.400. Hasil kali silang tidak sama.',
    'Membagi 36 benda ke 60 orang memberi kurang dari satu per orang. Membagi 240 benda ke 84 orang memberi lebih dari dua.');

  add('lipat','Apakah 10 × 10 dan 5 × 20 sama?',
    grid([['Faktor I','Faktor II'],[10,10],['÷ 2','× 2'],[5,20]]),
    'Ya. Setengahkan 10 pertama, gandakan 10 kedua. Diperoleh 5 × 20.',
    'a × b = (a ÷ k) × (b × k) untuk k ≠ 0. Kedua ruas bernilai 100.',
    'Gabungkan sepuluh kantong berisi sepuluh benda menjadi lima kantong berisi dua puluh benda. Jumlahnya tetap.');
  add('tukarFaktor','Apakah 84 × 65 setara dengan 140 × 39?',
    grid([['84 × 65','3 × 28','5 × 13'],['140 × 39','5 × 28','3 × 13']],'Tukar letak faktor 3 dan 5'),
    'Bagi 84 dan 140 dengan 28. Tersisa 3 × 65 dan 5 × 39, keduanya 195.',
    '84/140 = 3/5 dan 39/65 = 3/5. Maka 84 × 65 = 140 × 39.',
    'Kedua produk tersusun dari empat faktor yang sama, yaitu 3, 5, 28 dan 13. Urutan perkaliannya bebas.');
  add('ribu','Apa pasangan yang setara dengan 125 × 648 jika faktor pertama diubah menjadi 1.000?',
    grid([['125','× 8','1.000'],['648','÷ 8','81']]),
    '125 butuh faktor 8 untuk menjadi 1.000. Ambil dari 648, sisanya 81. Pasangannya 1.000 × 81.',
    '125 × 648 = (125 × 8) × (648 ÷ 8) = 1.000 × 81 = 81.000.',
    'Gabungkan 648 kelompok kecil menjadi kelompok berisi delapan kali lipat. Jumlah kelompok menyusut menjadi 81.');
  add('cariFaktor','Tentukan x jika 126 × 55 = 90 × x.',
    grid([['126 × 55','÷ 18','7 × 55'],['90 × x','÷ 18','5 × x']]),
    'Coret 18 dari kedua sisi, lalu bagi 55 dengan 5. Tersisa 7 × 11 = 77.',
    'x = 126 × 55 ÷ 90 = (7 ÷ 5) × 55 = 77.',
    'Faktor pertama menyusut dari 7 bagian ke 5. Faktor kedua harus membesar menjadi 7/5 dari 55.');
  add('luasSetara','Kertas 12 × 8 cm dipotong dan disusun ulang tanpa sisa menjadi persegi panjang dengan panjang 24 cm. Berapa lebarnya?',
    diagram('Dua pita 12 kali 4 ditata dari bertumpuk menjadi berdampingan',rect(8,18,120,40,lilac,0)+rect(8,58,120,40,mint,0)+line('M136 58h12l-5 -5m5 5l-5 5')+
      rect(156,38,120,40,lilac,0)+rect(276,38,120,40,mint,0)+text(68,45,'12 × 4')+text(68,85,'12 × 4')+text(276,65,'24 × ?')),
    'Panjang menjadi dua kali semula. Lebar harus menjadi separuh dari 8 cm, yaitu 4 cm.',
    '12 × 8 = 24 × x. Luas 96 cm² dibagi 24 cm menghasilkan 4 cm.',
    'Dua pita selebar 4 cm diletakkan berjajar. Panjang keduanya menjadi 24 cm, sedangkan lebarnya tetap 4 cm.');
  add('cekKali','Benarkah 36 × 72 sama dengan 72 × 144?',
    grid([['Awal',36,72],['Baru',72,144]],'Kedua faktor dikali 2'),
    'Tidak. Kedua faktor membesar, sehingga perkalian kedua pasti lebih besar.',
    '(2a)(2b) = 4ab. Nilai awal 2.592 menjadi 10.368.',
    'Panjang dan lebar yang sama-sama digandakan membuat luas menjadi empat kali lipat. Untuk menjaga luas, salah satu sisi harus diperkecil.');

  // Urutan mengikuti referenceLessonSteps, lalu satu contoh untuk rangkuman pola.
  // Beberapa buku mendalami konsep yang sama sehingga berbagi contoh.
  const pages = {
    'pola-tiu-suku-n':'ke93 ke17 ke12 keMinus ke6 acuan',
    'pola-tiu-hasil-bagi':'bagiFoto ujiSilang skalaBagi cariPembagi kemasan cekSatu',
    'pola-tiu-hasil-kali':'lipat tukarFaktor ribu cariFaktor luasSetara cekKali',
    'tiu-pecahan-persen-kasus-v25':'pecahan banding gaji teleskop rasio teleskopPanjang diskon balik basis kurung tukar bagi pembilang',
    'tiu-perbandingan-kuantitatif-kasus-v25':'tanda tukar domain akarBanding pekerja untung urut coret produk',
    'tiu-soal-cerita-kasus-v25':'kerja papasan umur untung rerata pipa susul campur rusak pekerja pp bak bedaStart giliran bobot henti jeda',
    'tiu-himpunan-peluang-kasus-v25':'dua tiga duaBalik hanyaSatu',
    'tiu-silogisme-kasus-v25':'sebagian tolens rantai induk rantaiBalik kuantor atau terpisah modus balikPanah tigaPremis negasiSemua perlu irisan',
    'tiu-deret-kasus-v25':'diagnosis negatif beda fibo campuran larik kuadrat selang siklus lompat',
    'tiu-6pola-deret-angka-v80':'diagnosis beda negatif larik geser kuadrat selang campuran sisa',
    'tiu-6pola-soal-cerita-v80':'susul kerja umur pp campur untung pipa bedaStart',
    'tiu-figural-kasus-v25':'warna putar latin jumlah ganti',
    'tiu-logika-analitis':'jarak posisi jadwal pasang tetap',
    'tiu-analitis-kecukupan-v38':'jadwal tim tetap',
    'tiu-numerik-terapan-v38':'luas volume rerata indeks pipa kurung skala',
    'tiu-logika-bersyarat-v38':'balikPanah tolens negasiDan',
    'tiu-tren-terbaru-2026':'tigaPremis pangkat beda latin domain xor',
    'tiu-bedah-hots-ebook':'mutlak bobot latin tim berulang xor optimal gabung',
    'tiu-penalaran-induktif':'dampak sampel sebab analogi prediksi kontrol',
    'tiu-ultra-hots-v60':'posisi negasiDan tanda xor tigaPremis akarBanding',
    'tiu-ultra-v66':'tetap mutlak iris tim ganti',
    'akurat-2026-tiu-verbal':'tolens sampel tim rantai',
    'akurat-2026-tiu-numerik':'diskon larik urut cukup balik',
    'akurat-2026-tiu-figural':'warna cermin xor bentuk',
    'ebook-2026-tiu-verbal':'negasiSemua posisi dampak sebab analogi',
    'ebook-2026-tiu-numerik':'produk mutlak cukup lompat optimal tengah',
    'ebook-2026-tiu-figural':'warna sudut cermin latin ganti',
    'pola-tiu-silogisme':'rantai sebagian terpisah luar induk irisan modus tolens tigaPremis tolakAwal balikPanah atau negasiDan negasiSemua perlu bantah',
    'pola-tiu-induktif':'sampel sebab dampak prediksi analogi kontrol',
    'pola-tiu-analitis':'posisi jarak pasang tim lingkar tetap',
    'pola-tiu-berhitung':'lapis akarTambah akarKurang sejenis mutlak sekawan pangkat tengah produk kurung bagi berulang kpk fpb akarBanding',
    'pola-tiu-deret':'kosong negatif diagnosis larik siklus geser kuadrat lompat mundur turun indeks ganjil jauh bedaBalik sisa campuran',
    'pola-tiu-perbandingan':'produk coret akarBanding tanda urut tukar',
    'pola-tiu-cerita':'balik diskon campur rerata pekerja susul umur skala rusak',
    'pola-tiu-serial':'rotasi warna sudut jumlah bentuk ganti',
    'pola-tiu-analogi':'putar cermin lawan ganti ganda rotasi',
    'pola-tiu-matriks':'xor gabung iris tambahTitik latin silang',
    'pola-tiu-cerita-lanjutan':'bedaStart henti jeda paket untung pipa tiga bak giliran',
    'pola-tiu-logika-lanjutan':'negasiAda setara bantah ekuivalen tetap tim'
  };
  function page(id, index) {
    const key = pages[id]?.split(' ')[index];
    const item = cases[key];
    if (!item && id === 'pola-tiu-kotak-angka') {
      const book = window.MATERI.find(t => t.id === id);
      const step = book?.patterns[index];
      const example = step?.example || (index === book?.patterns.length ? book.patterns[0].quiz[0] : null);
      if (example?.svg) return `<section class="tv-case" data-case="${example.id}"><div class="tv-head">Studi kasus</div><p class="tv-question">${escape(example.q)}</p><div class="tv-illustration">${example.svg}</div><fieldset class="tv-ways"><legend>Pilih cara menjawab</legend>${['Cara cepat','Rumus','Logika'].map((label,i)=>`<input type="radio" name="tv-way" id="tv-way-${i}" ${i===0?'checked':''}><label for="tv-way-${i}">${label}</label><p>${escape(example.solutionSteps[i])}</p>`).join('')}</fieldset></section>`;
    }
    if (!item) return '';
    const ways = ['Cara cepat', 'Rumus', 'Logika'];
    return `<section class="tv-case" aria-label="Studi kasus TIU" data-case="${key}">
      <div class="tv-head">Studi kasus</div>
      <p class="tv-question">${escape(item.question)}</p>
      <div class="tv-illustration">${item.image}</div>
      <fieldset class="tv-ways"><legend>Pilih cara menjawab</legend>
        ${ways.map((label,i)=>`<input type="radio" name="tv-way" id="tv-way-${i}" ${i===0?'checked':''}>
          <label for="tv-way-${i}">${label}</label><p>${escape(item.ways[i])}</p>`).join('')}
      </fieldset>
    </section>`;
  }
  return {page};
})();
