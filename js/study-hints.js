/* Hints guide the method. Rules never inspect answer options, scores, or explanations. */
(function () {
  const hints = {
    TIU: [
      [/berpapasan|saling mendekat|arah berlawanan/i, 'Gambar garis waktu. Kurangi jarak yang sudah ditempuh sebelum bergerak bersama, lalu jumlahkan laju penutup jarak.'],
      [/menyusul|mengejar/i, 'Catat jarak awal antara keduanya. Hitung berapa jarak yang ditutup setiap jam dari selisih laju mereka.'],
      [/kecepatan rata|cerita-v-rata/i, 'Hitung waktu tiap fase dan jumlahkan. Kecepatan rata-rata diperoleh dari total jarak ÷ total waktu.'],
      [/kecepatan|jarak.?waktu|jarak.?laju|cerita-jarak/i, 'Tandai fase bergerak dan berhenti pada garis waktu. Samakan satuan, lalu gunakan jarak = laju × waktu pada tiap fase.'],
      [/pekerja|pekerjaan|keran|kran|debit|pipa|cerita-kerja|cerita-campuran/i, 'Anggap total pekerjaan atau isi bak sebagai sejumlah unit yang mudah dibagi. Hitung unit per jam atau hari, lalu jumlahkan laju yang membantu dan kurangi laju yang menghambat.'],
      [/usia|umur/i, 'Selisih usia tetap. Jika ada perbandingan, gambar bagian untuk tiap orang dan cocokkan selisih bagiannya dengan selisih usia.'],
      [/diskon|harga|untung|rugi|persen|persentase|ppn|aritmetika sosial/i, 'Tentukan dasar 100% dulu. Pada diskon bertingkat, nilai setelah potongan pertama menjadi dasar untuk potongan berikutnya.'],
      [/rata.?rata|median|statistik/i, 'Untuk rata-rata, kembalikan setiap kelompok ke jumlah total (rata-rata × jumlah data). Untuk median, urutkan nilai terlebih dahulu.'],
      [/kombinasi|permutasi|peluang|dadu|koin|kejadian/i, 'Cek apakah urutan berpengaruh. Buat daftar kasus kecil. Untuk “minimal satu”, coba hitung kebalikannya, yaitu tidak ada kejadian.'],
      [/pecahan|desimal|kuantitatif|perbandingan|p vs q/i, 'Samakan satuan atau bandingkan dengan patokan yang mudah. Untuk perbandingan dengan variabel, uji nilai yang memenuhi syarat. Dua hasil berbeda cukup untuk menunjukkan hubungan tidak pasti.'],
      [/figural|serial gambar|matriks gambar|putar|refleksi|bayangan|jaring.?jaring|gambar/i, 'Lacak satu ciri setiap kali: arah, posisi, jumlah, atau arsiran. Uji pola pada bagian gambar yang lengkap sebelum membandingkan pilihan.'],
      [/silogisme|kontraposisi|kondisional|premis|simpulan logis/i, 'Gambar himpunan untuk “semua” dan “sebagian”. Untuk “jika P maka Q”, panah yang juga sah adalah bukan Q → bukan P. Periksa apakah kesimpulan berlaku pada semua keadaan yang memenuhi premis.'],
      [/kecukupan data|pernyataan \(1\)/i, 'Uji pernyataan pertama dan kedua secara terpisah. Gabungkan hanya jika masing-masing belum cukup. Dua hasil yang mungkin berarti datanya belum menentukan satu jawaban.'],
      [/analitis|jadwal|susun|urutan|posisi|tempat duduk|seleksi tim/i, 'Gambar slot kosong. Isi posisi yang sudah pasti, lalu perlakukan pasangan yang harus bersebelahan sebagai satu blok.'],
      [/analogi|padanan|sinonim|antonim|law[a-z]+ kata/i, 'Buat satu kalimat yang menghubungkan kedua kata. Pakai kalimat dan arah yang sama untuk pilihan lain. Untuk padanan, uji kata dalam satu konteks.'],
      [/induktif|generalisasi|kausal|kesimpulan|simpulan/i, 'Tandai apa yang benar-benar ditunjukkan data. Waspadai pilihan yang memperluas sampel atau menyatakan sebab hanya dari dua hal yang muncul bersamaan.'],
      [/deret|barisan|larik|fibonacci|kotak angka|rekurs/i, 'Tulis selisih dulu, lalu cek kali atau bagi. Jika naik-turunnya bergantian, coba pisahkan posisi ganjil dan genap. Uji pola di lebih dari satu perpindahan.'],
      [/pangkat|akar|logaritma|aljabar|persamaan/i, 'Cari bagian yang bisa disamakan. Samakan basis untuk pangkat, atau kurangkan dua persamaan untuk menghilangkan suku yang sama.'],
      [/geometri|luas|volume|sudut|keliling|segitiga/i, 'Buat sketsa dan tulis sisi atau sudut yang diketahui. Untuk arsiran, coba hitung bangun utuh lalu kurangi bagian kosong.'],
      [/rasio|senilai|berbalik nilai/i, 'Periksa apakah kedua besaran naik bersama atau yang satu turun ketika yang lain naik. Tuliskan satu bagian yang sama sebelum menghitung.']
    ],
    TWK: [
      [/pasal|uud|konstitusi|amandemen|pancasila.*lembaga|mahkamah|tata negara/i, 'Tentukan dulu jenis petunjuknya: hak warga, kewenangan lembaga, atau prosedur. Jika soalnya meminta pasal, ingat tema babnya lebih dahulu lalu bedakan kata kunci pasal yang serupa.'],
      [/sejarah|tonggak|proklamasi|bpupki|ppki|sumpah pemuda|perjanjian|kolonial|kemerdekaan|tanggal/i, 'Taruh peristiwa pada garis waktu, sebelum atau sesudah Proklamasi. Cocokkan tanggal dengan peristiwa dan bedakan peran tokoh, misalnya pengusul, penandatangan, atau pembaca.'],
      [/bahasa|eyd|baku|kalimat efektif|paragraf|ejaan|wacana/i, 'Cari bagian yang berubah antaropsi. Untuk ejaan, cek imbuhan, kata depan, dan bentuk baku. Untuk wacana, baca pertanyaan dulu lalu cari satu kalimat pendukung dari teks.'],
      [/pancasila|sila|pengamalan/i, 'Cari fokus tindakan: martabat manusia, persatuan, proses musyawarah, atau keadilan hasil. Satu kasus bisa memuat beberapa nilai, jadi ikuti aspek yang ditanya.'],
      [/integritas|gratifikasi|korupsi|netralitas|akuntabilitas/i, 'Cari konflik antara kepentingan pribadi dan tugas publik. Periksa tindakan yang menjaga bukti, tanggung jawab, dan prosedur sesuai peran.'],
      [/nasionalisme|bela negara|nkri|nusantara|bhinneka|kedaulatan/i, 'Bedakan tujuan tindakannya: menjaga persatuan, melindungi negara dari ancaman, atau merawat keberagaman. Tentukan tujuan yang paling ditekankan dalam kasus.']
    ],
    TKP: [
      [/pelayanan|loket|pemohon|warga|inklusif/i, 'Cari kebutuhan warga yang paling mendesak. Pilih tindakan yang memberi bantuan nyata, mengikuti prosedur, dan memberi kepastian tindak lanjut.'],
      [/jejaring|sinergi|kolaborasi|lintas unit|konflik/i, 'Cari pihak yang dapat membantu dan cara berbagi tugas sesuai wewenang. Bandingkan koordinasi yang menghasilkan tindak lanjut dengan janji koordinasi saja.'],
      [/sosial|budaya|toleransi|adat|diskriminasi/i, 'Pertimbangkan dampak tindakan pada semua pihak. Cari opsi yang menghargai perbedaan dan tetap menjaga akses atau kerja sama.'],
      [/teknologi|digital|\btik\b|phishing|privasi|keamanan data|\bai\b/i, 'Periksa data apa yang perlu dilindungi dan siapa yang berwenang. Cari opsi yang memakai kanal resmi, memverifikasi informasi, dan membatasi risiko.'],
      [/radikal|moderasi|hoaks|intoleransi/i, 'Cek fakta dan konteks sebelum bertindak. Pilih respons yang proporsional dan gunakan jalur resmi bila masalah perlu diteruskan.'],
      [/profesional|akuntabilitas|etika|atasan|pelanggaran|tenggat/i, 'Pisahkan prioritas tugas dari tekanan situasional. Pertimbangkan tindakan yang dapat kamu lakukan sesuai kewenangan dan dapat dipertanggungjawabkan.']
    ],
    SKB: [
      [/hukum|regulasi|peraturan|pasal|undang.?undang|kewenangan/i, 'Kenali pelaku, kewenangan, dan tahap prosedur yang ditanya. Periksa apakah kasus memerlukan aturan umum atau aturan khusus.'],
      [/program|kode|algoritma|struktur data|query|sql/i, 'Lacak satu masukan sederhana langkah demi langkah. Perhatikan urutan operasi, kondisi batas, dan keadaan setelah tiap langkah.'],
      [/jaringan|server|keamanan|sistem|konfigurasi/i, 'Identifikasi gejala dan bagian sistem yang terdampak. Bandingkan langkah berdasarkan penyebab yang didukung fakta dan batas kewenangan.'],
      [/audit|pengawasan|risiko|sampel|bukti/i, 'Bedakan tujuan pengujian, risiko, dan bukti yang diperlukan. Tanyakan apakah langkah tersebut langsung menjawab tujuan kasus.'],
      [/angka|persen|pendapatan|pengeluaran|pajak|anggaran|keuangan/i, 'Tuliskan angka dasar dan satuannya, lalu urutkan penyesuaian sesuai kasus. Periksa apakah nilai yang diminta adalah jumlah, persentase, atau selisih.']
    ]
  };
  const fallback = {
    TIU: 'Tentukan apa yang dicari dan jenis polanya. Mulai dari sketsa, tabel, atau contoh kecil untuk menyingkirkan pilihan yang tidak konsisten.',
    TWK: 'Perhatikan kata tugas seperti “kecuali” dan “paling tepat”. Hubungkan situasi dengan konsep, tokoh, atau aturan yang ditanyakan, lalu cari pembeda antarpilihan.',
    TKP: 'Baca peran dan tujuan yang paling mendesak. Bandingkan dua pilihan terkuat dari dampak, batas wewenang, dan tindak lanjut.',
    SKB: 'Tentukan apakah soal meminta definisi, tindakan, atau hasil hitungan. Catat syarat pentingnya, lalu sisihkan pilihan yang melanggar satu syarat.'
  };

  window.studyHintFor = (q, group) => {
    const category = Object.hasOwn(hints, q.category) ? q.category : Object.hasOwn(hints, group) ? group : 'SKB';
    const byTopic = [q.fam, q.sub].filter(Boolean).join(' ');
    const rules = hints[category];
    const match = (value) => rules.find(([pattern]) => pattern.test(value));
    const stem = q.q || '';
    const focused = category === 'TIU' && /berpapasan|saling mendekat|arah berlawanan|menyusul|mengejar|kecepatan rata/i.test(stem) ? match(stem) : null;
    return (focused || match(byTopic) || match(stem))?.[1] || fallback[category];
  };
})();
