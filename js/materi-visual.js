// Identitas topik tetap dipakai oleh progres, favorit, rencana dan bank soal.
window.MateriVisual = (() => {
  const catalog = {};
  function section(name, rows) {
    for (const [id, title, art] of rows) catalog[id] = { name, title, art };
  }
  section('Dasar negara dan kebangsaan', [
    ['twk-pancasila-lengkap','Pancasila dan Butir Sila',0],
    ['twk-uud-lengkap','UUD 1945 dan Amandemen',1],
    ['twk-nkri-lengkap','NKRI, Bhinneka Tunggal Ika, dan Wawasan Nusantara',2],
    ['twk-bela-negara-lengkap','Bela Negara dan Ancaman',5],
    ['twk-bedah-hots-ebook','Empat Konsensus dan Bela Negara',3],
    ['twk-kisi-terbaru-v36','Nasionalisme dan Peran Indonesia',2]
  ]);
  section('Nasionalisme dan bahasa', [
    ['twk-sejarah-tanggal','Nasionalisme dan Tonggak Sejarah',4],
    ['twk-sejarah-tokoh','Tokoh Pergerakan dan Makna Perjuangan',3],
    ['twk-bahasa-lengkap','Bahasa Indonesia · Ejaan dan Penalaran Bacaan',7]
  ]);
  section('Pemerintahan dan integritas', [
    ['twk-integritas-lengkap','Integritas dan Antikorupsi ASN',6],
    ['twk-otda-hierarki','Otonomi Daerah dan Hierarki Peraturan',14],
    ['twk-kasus-hots-v38','Netralitas dan Kebijakan Negara',6],
    ['twk-tren-terbaru-2026','Konstitusi dan Nasionalisme Digital',11],
    ['twk-ultra-hots-v60','Perppu, Diskresi dan Korupsi',1],
    ['twk-ultra-v69','Kewenangan MK dan MA serta Integritas ASN',14]
  ]);
  section('Numerik', [
    ['tiu-pecahan-persen-kasus-v25','Pecahan, Persen dan Desimal','fraction'],
    ['tiu-perbandingan-kuantitatif-kasus-v25','Perbandingan Dua dan Tiga Data','ratio'],
    ['tiu-soal-cerita-kasus-v25','Soal Cerita dalam Kehidupan Sehari-hari','speed'],
    ['tiu-himpunan-peluang-kasus-v25','Himpunan dan Diagram Venn','venn'],
    ['tiu-deret-kasus-v25','Mengenali Pola Deret Angka','sequence'],
    ['tiu-6pola-deret-angka-v80','Enam Pola Deret Angka','diff'],
    ['tiu-6pola-soal-cerita-v80','Enam Pola Soal Cerita dan Satuan','work'],
    ['tiu-numerik-terapan-v38','Geometri dan Statistika Terapan','triangle']
  ]);
  section('Tabel dan operasi setara', [
    ['pola-tiu-suku-n','Suku ke-n dari Tabel','nth'],
    ['pola-tiu-hasil-bagi','Menyamakan Hasil Pembagian','division'],
    ['pola-tiu-hasil-kali','Menyamakan Hasil Perkalian','product']
  ]);
  section('Penguatan resmi (sesuai kisi-kisi)', [
    ['pola-tiu-analitis-tiga-data','Penalaran Analitis · Tiga Variabel','table'],
    ['pola-tiu-numerik-terapan-lanjutan','Numerik Terapan · Operasi dan Soal Cerita','triangle']
  ]);
  section('Arsip Non Kisi-Kisi', [
    ['pola-tiu-analogi-bahasa','Analogi Kata dan Kalimat','logic'],
    ['pola-tiu-deret-huruf','Deret Huruf · EJOTY','serial'],
    ['pola-tiu-peluang-kombinatorika','Permutasi, Kombinasi, dan Peluang','venn'],
    ['pola-tiu-figural-spasial','Ketidaksamaan Gambar, Kubus, dan Lipatan Kertas','matrix']
  ]);
  section('Verbal dan analitis', [
    ['tiu-silogisme-kasus-v25','Silogisme dan Penarikan Kesimpulan','logic'],
    ['tiu-logika-analitis','Urutan dan Batasan Posisi','slots'],
    ['tiu-analitis-kecukupan-v38','Penjadwalan dan Pemilihan Tim','slots'],
    ['tiu-logika-bersyarat-v38','Syarat, Kontraposisi dan Negasi','if'],
    ['tiu-penalaran-induktif','Generalisasi, Sebab Akibat dan Analogi','induction']
  ]);
  section('Figural dan penalaran terpadu', [
    ['tiu-figural-kasus-v25','Serial, Analogi dan Matriks Gambar','matrix'],
    ['tiu-tren-terbaru-2026','Silogisme, Deret dan Perbandingan','sequence'],
    ['tiu-bedah-hots-ebook','Tabel Data dan Matriks','table'],
    ['tiu-ultra-hots-v60','Analisis Banyak Syarat dan Tiga Premis','logic'],
    ['tiu-ultra-v66','Jadwal, Batas Nilai dan Matriks','matrix']
  ]);
  section('Layanan dan kerja sama', [
    ['tkp-pelayanan-lengkap','Pelayanan Publik dan Empati',8],
    ['tkp-jejaring-lengkap','Jejaring Kerja dan Konflik Tim',9],
    ['tkp-sosbud-lengkap','Keberagaman dan Adaptasi Sosial',10],
    ['tkp-profesional-lengkap','Profesionalisme dan Beban Kerja',12]
  ]);
  section('Dilema birokrasi', [
    ['tkp-bedah-hots-ebook','Menimbang Pilihan dengan BerAKHLAK',6],
    ['tkp-ultra-hots-v60','Dilema Birokrasi dan Integritas Digital',15],
    ['tkp-ultra-v66','Krisis Layanan dan Risiko Digital',8]
  ]);
  section('Teknologi dan kehidupan sosial', [
    ['tkp-tik-lengkap','Literasi Digital dan Keamanan Informasi',11],
    ['tkp-radikal-lengkap','Antiradikalisme dan Moderasi',13],
    ['tkp-kisi-terbaru-v36','Layanan Digital dan Koordinasi Tim',9],
    ['tkp-tren-terbaru-2026','Etika AI dan Pelindungan Data Pribadi',5],
    ['tkp-ultra-v69','Kerja Jarak Jauh dan Konflik Peran',15]
  ]);
  const clean = value => String(value || '')
    .replace(/^(TWK|TKP|TIU) (?:Ultra[- ]?)?HOTS\s*[-:·]?\s*/i, '')
    .replace(/\s*\(?\b(?:Ultra[- ]?)?HOTS\b\)?/gi, '').trim();

  for (const t of window.MATERI) {
    if (catalog[t.id]) {
      t.title = catalog[t.id].title;
      t.summary = clean(t.summary);
    }
    if (t.id === 'skb-pendidikan-kurikulum-asesmen') t.title = 'Kurikulum Merdeka, Pembelajaran Mendalam dan Asesmen';
  }

  function groups(topics) {
    const map = new Map();
    for (const t of topics) {
      const key = t.skbCategory || t.group;
      let label = catalog[t.id]?.name || 'Materi dan latihan';
      if (t.group === 'SKB') {
        label = t.skbCategory !== 'AUDITOR' ? 'Materi dan latihan'
          : /wawancara|psikotes/.test(t.id) ? 'Wawancara dan psikotes'
          : /-ti-/.test(t.id) ? 'Audit teknologi informasi' : 'Kompetensi auditor';
      }
      const heading = key + ' · ' + label;
      if (!map.has(heading)) map.set(heading, []);
      map.get(heading).push(t);
    }
    const order = ['TWK','TIU','TKP'];
    return [...map].sort((a,b) => order.indexOf(a[1][0].group) - order.indexOf(b[1][0].group));
  }

  const subjects = [
    [/konsensus|pancasila/,0], [/uud/,1], [/nkri/,2], [/nasionalisme|kepentingan|peran-warga/,3],
    [/pergerakan/,4], [/bela-negara/,5], [/integritas|gratifikasi|benturan/,6],
    [/bahasa|kalimat|ejaan|bacaan/,7], [/pelayanan/,8], [/jejaring|solidaritas/,9],
    [/sosbud|bhinneka/,10], [/tik$/,11], [/profesional|akuntabilitas/,12],
    [/radikal/,13], [/lembaga/,14], [/skd-2026/,15]
  ];
  // Nomor 16–31 menggunakan lembar kedua.
  const fields = { PRAKOM:16, KESEHATAN:17, HUKUM:18, KEUANGAN:19, PENDIDIKAN:20,
    TEKNIK:21, STATISTIK:22, AUDITOR:23, SDMA:30, KEBIJAKAN:14, SOSIAL:10, INGGRIS:7, PERKANTORAN:24 };
  const specialist = [
    [/psikotes-v72/,29], [/wawancara|rapat/,28], [/peta-|rencana/,12],
    [/data|basis/,25], [/protokol|jaringan|subnetting|infrastruktur/,26], [/cloud|spbe/,27],
    [/akses|keamanan|risiko/,11], [/etika|disiplin|standar|regulasi/,6], [/aplikasi/,16],
    [/layanan|vendor|pbj/,9], [/kka|arsip|bukti/,24], [/proses|ea-togaf|struktur-jalan/,31],
    [/tata-kelola|kelembagaan/,14], [/metodologi|audit/,23]
  ];
  const math = [
    [/suku-n$/,'nth'], [/hasil-kali$/,'product'], [/hasil-bagi$/,'division'],
    [/silogisme|verbal/, 'logic'], [/induktif/,'induction'], [/analitis|logika/,'slots'],
    [/serial/,'serial'], [/analogi/,'analogy'], [/matriks|figural/,'matrix'],
    [/berhitung|akar|sekawan/,'root'], [/deret/,'diff'], [/cerita-lanjutan|pekerja|kerja/,'work'],
    [/cerita|kecepatan/,'speed'], [/perbandingan|rata-rata/,'ratio'], [/numerik|persen|bunga/,'percent'],
    [/pangkat|eksponen/,'power'], [/kuadrat|tengah/,'square'], [/cari-a|persamaan|spldv/,'equation'],
    [/kali|ribuan|125|sebelas|pembagi/,'product']
  ];
  function art(t, cat) {
    if (catalog[t.id]) return catalog[t.id].art;
    const pick = rules => rules.find(([pattern]) => pattern.test(t.id))?.[1];
    if (cat === 'TIU') return pick(math) || 'fraction';
    if (cat === 'SKB') return pick(specialist) ?? fields[t.skbCategory] ?? 12;
    return pick(subjects) ?? 7;
  }

  // Contoh singkat untuk kartu TRIK, terpisah dari soal latihan.
  const tricks = {
    'pola-tiu-hasil-kali':['48 × 35','24 × 70'],
    'pola-tiu-hasil-bagi':['24 : 420','32 : 560'],
    'coret-tiga':['½ × ⅔ × ¾','¼'],
    'bagi-empat':['½ ÷ ¼','× ⅔ ÷ ⅓'],
    pinjam:['3¼ − 1½','2 + 5/4 − 1½'],
    'tiga-penyebut':['½ + ⅓ − ¼','7/12'],
    'pecahan-majemuk':['¾ − ½','⅔ − ⅓'],
    'dekat-satu':['8/9  9/10','→ 1'],
    'deret-teleskopik':['1/6 + 1/12','½ − ¼'],
    'pecahan-bertingkat':['1 ÷ (1 + ½)','⅔'],
    'pecahan-istimewa-campuran':['⅛ = 0,125','12,5%'],
    'dua-hasil-kali':['48 × 35','24 × 70'],
    'sekitar-ribuan':['998 × 1002','1000² − 2²'],
    'bagi-125':['÷ 125','× 8 ÷ 1000'],
    'lengkapi-ribuan':['25 × 40','125 × 8'],
    'kuadrat-ekor-lima':['35²','1225'],
    'kali-sebelas-sembilan':['32 × 99','3200 − 32'],
    'pembagi-sisa-habis':['729 ÷ 9','7 + 2 + 9'],
    'digit-satuan-pangkat':['2⁵⁷','2  4  8  6'],
    'akar-tiga-lapis':['√(5+√(5+√16))','√8'],
    'akar-dua-bentuk':['√(12 + 2√35)','√7 + √5'],
    'akar-selisih':['√(12 − 2√35)','√7 − √5'],
    'akar-tak-terhingga':['√(20 − √20…)','4 × 5 → 4'],
    'rumah-akar':['5√6 vs 6','√150 > √36'],
    'deret-pasangan':['(1−2)+(3−4)…','50×(−1) = −50'],
    'perkalian-domino':['(1−½)…(1−1/50)','1/50'],
    'sekawan-pecahan':['√7 + 1','√7 − 1'],
    'rasio-akar-kuadrat':['√9 ÷ √16','¾'],
    'akar-pecahan-sejenis':['½√2 + ½√2','√2'],
    'akar-kuadrat-ribuan':['√2025','45² = 2025'],
    'akar-kubik-ribuan':['∛15625','25³ = 15625'],
    'pangkat-sekutu':['2⁷ + 2⁸','2⁷ × 3'],
    'persamaan-eksponen':['4ˣ = 64','2²ˣ = 2⁶'],
    'cari-a':['a + b = 8','a² − b² = 16'],
    'titik-tengah':['48 × 52','50² − 2²'],
    'persamaan-pecahan':['x/2 + x/3','5x/6'],
    'kuadrat-sempurna':['a² + 2ab + b²','(a + b)²'],
    'spldv-kilat':['2x + y = 7','x + 2y = 8'],
    'tukar-persen':['16% × 75','75% × 16'],
    'persen-bertingkat':['−20%  −10%','100 → 80 → 72'],
    'persen-terbalik':['80% = 160','100% = ?'],
    'bunga-untung-bruto':['Modal 100','+ 20% → 120'],
    'kerja-bersama-bocor':['¼ − 1/12','⅙ bak/jam'],
    'kecepatan-papasan-pp':['60 →  ← 40','100 km/jam'],
    'perbandingan-pekerja':['6 × 12 hari','8 × 9 hari'],
    'rata-rata-alligasi':['70   ↘  ↙   90','80']
  };
  function mini(type, id) {
    const ink = '#423675', green = '#087660', lime = '#9ae4ce', gold = '#ffcb60', violet = '#c7baff';
    const word = (x,y,s,size=21,color=ink) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${color}">${s}</text>`;
    const box = (x,y,w,h,fill,r=7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
    const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
    const line = d => `<path d="${d}" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const row = (values,y,colors) => values.map((v,i)=>box(5+i*33,y,30,32,colors[i])+word(20+i*33,y+23,v,18)).join('');
    const colors = [violet,lime,violet,gold];
    const formulas = { root:['√81','9² = 81'], square:['a² − b²','(a+b)(a−b)'], power:['2³ × 2²','2⁵'], product:['25 × 16','100 × 4'],
      if:['P → Q','¬Q → ¬P'], equation:['3x = 12','x = 4'], speed:['60 km','2 jam'], work:['6 × 4','8 × 3'] };
    let svg;
    if (tricks[id]) {
      svg = tricks[id].map((s,i)=>box(5,8+i*44,128,39,i?lime:violet)+word(69,35+i*44,s,Math.min(22,190/s.length))).join('');
    } else switch(type) {
      case 'nth':
        svg = box(4,7,130,39,violet)+box(4,49,130,39,lime)+line('M49 8v79M88 8v79')
          +word(26,33,'n',21)+word(68,33,'68',18)+word(112,33,'93',18)
          +word(26,76,'Uₙ',21)+word(68,75,'276',17)+circle(112,69,16,gold)+word(112,76,'?',21);
        break;
      case 'diff':
      case 'sequence': {
        const d = type === 'diff';
        svg = row(d?['3','6','11','?']:['4','8','12','?'],39,colors) +
          [0,1,2].map(i=>line(`M${20+i*33} 36q16 -17 33 0`)+word(36+i*33,22,'+'+(d?3+2*i:4),16,green)).join('');
        break;
      }
      case 'fraction':
      case 'percent':
        svg = circle(43,49,34,lime)+'<path d="M43 49V15a34 34 0 1 1-34 34Z" fill="#8065d8"/><path d="M43 14V84M8 49H78" stroke="white" stroke-width="3"/>' +
          (type==='percent'?word(106,57,'75%',22):word(106,41,'3',25)+line('M93 49h26')+word(106,76,'4',25));
        break;
      case 'logic':
        svg = ['A','B','C'].map((letter,i)=>circle(20+i*49,38,17,colors[i===2?3:i])+word(20+i*49,45,letter,19)).join('')
          + line('M40 38h9l-4 -4m4 4l-4 4M89 38h9l-4 -4m4 4l-4 4')+word(69,83,'A → C',19,green);
        break;
      case 'venn':
        svg = `<g opacity=".86">${circle(49,50,36,violet)}${circle(90,50,36,lime)}</g>` + word(35,57,'A')+word(103,57,'B')+word(69,56,'∩',18);
        break;
      case 'induction':
        svg = line('M14 16v70h110M25 68l29 -12 29 -18')+circle(25,68,6,green)+circle(54,56,6,green)
          +circle(83,38,6,green)+circle(112,23,15,gold)+word(112,30,'?',20);
        break;
      case 'table':
        svg = row(['A','B','C','D'],13,colors)+row([3,5,7,'?'],50,colors);
        break;
      case 'ratio':
        svg = [3,5,4].map((n,i)=>word(15,29+26*i,'PQR'[i],16)+box(30,14+26*i,19*n,19,colors[i===2?3:i],5)+word(19+19*n,29+26*i,n,14)).join('');
        break;
      case 'matrix':
      case 'analogy':
      case 'serial':
        svg = type==='matrix' ? row(['●','▲','■','◆'],13,colors)+row(['▲','■','◆','?'],50,colors.slice(1).concat(violet))
          : row(type==='serial'?['↑','→','↓','?']:['◀','▶','◢','?'],32,colors);
        break;
      case 'slots': svg = row(['A','?','C','D'],32,colors)+line('M20 70v6h66v-6'); break;
      case 'triangle': svg='<path d="M28 14V78H122Z" fill="#98dfce"/>'+line('M28 14V78H122ZM28 67h11v11')+word(14,56,3)+word(74,97,4)+word(88,39,5); break;
      default: {
        const [a,b] = formulas[type];
        svg = box(8,9,120,39,violet)+word(68,36,a,22)+box(8,52,120,38,lime)+word(68,78,b,18);
      }
    }
    return `<svg viewBox="0 0 138 102" focusable="false">${svg}</svg>`;
  }
  function card(t, cat = t.group) {
    const value = art(t, cat);
    if (typeof value === 'string') return `<span class="mv-art mv-math" aria-hidden="true">${mini(value,t.id)}</span>`;
    const x = value % 4, y = Math.floor(value % 16 / 4);
    return `<span class="mv-art mv-spot mv-${value < 16 ? 'skd' : 'skb'}" aria-hidden="true" style="--mx:${x*100/3}%;--my:${y*100/3}%"></span>`;
  }
  return { card, groups, clean };
})();
