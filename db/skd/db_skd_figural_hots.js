/* ==========================================================================
   BANK SOAL TIU FIGURAL SVG (24 SOAL HOTS):
   - 14 Figural Analogi Gambar (fig58-analogi-gambar)
   - 10 Figural Serial Gambar Dua Elemen (fig58-serial-gambar)
   ID seri: SKD-TIU-X5817 .. SKD-TIU-X5840.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const optSvg = inner => 'IMG:<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 70" width="90" height="90">'
    + '<rect x="1" y="1" width="68" height="68" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
    + inner + '</svg>';

  const wrapWide = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`
    + `<rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>`
    + inner + '</svg>';

  const analogySvg = (a, b, c) => wrapWide(340, 86,
    `<rect x="8" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(a, 7, 7)}`
    + `<text x="86" y="48" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#0284c7">:</text>`
    + `<rect x="96" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(b, 95, 7)}`
    + `<text x="176" y="48" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#64748b">=</text>`
    + `<rect x="188" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(c, 187, 7)}`
    + `<text x="266" y="48" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#0284c7">:</text>`
    + `<rect x="274" y="8" width="58" height="68" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>`
    + `<text x="303" y="49" text-anchor="middle" font-family="Arial" font-size="22" font-weight="700" fill="#b45309">?</text>`
  );

  const serialSvg = (f1, f2, f3) => wrapWide(340, 86,
    `<rect x="8" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(f1, 7, 7)}`
    + `<text x="84" y="48" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#0284c7">→</text>`
    + `<rect x="92" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(f2, 91, 7)}`
    + `<text x="168" y="48" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#0284c7">→</text>`
    + `<rect x="176" y="8" width="68" height="68" rx="7" fill="#fff" stroke="#334155" stroke-width="1.5"/>${gAt(f3, 175, 7)}`
    + `<text x="252" y="48" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#0284c7">→</text>`
    + `<rect x="260" y="8" width="70" height="68" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>`
    + `<text x="295" y="49" text-anchor="middle" font-family="Arial" font-size="22" font-weight="700" fill="#b45309">?</text>`
  );

  function gAt(s, dx, dy) { return `<g transform="translate(${dx},${dy})">${s}</g>`; }

  const poly = (n, cx, cy, r, col = '#0f172a', fill = 'none', sw = 2, rot = -Math.PI / 2) => {
    const pts = Array.from({ length: n }, (_, i) => {
      const a = rot + (2 * Math.PI * i) / n;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${pts}" fill="${fill}" stroke="${col}" stroke-width="${sw}"/>`;
  };
  const star = (cx, cy, r = 7, fill = '#0f172a') => {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const rr = i % 2 === 0 ? r : r * 0.44;
      const a = -Math.PI / 2 + (Math.PI * i) / 5;
      return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${pts}" fill="${fill}"/>`;
  };
  const arrow = (deg, len = 18, col = '#0f172a', w = 2.6) =>
    `<g transform="translate(35,35) rotate(${deg})"><line x1="0" y1="${len / 2}" x2="0" y2="${-len / 2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><polygon points="0,${-len / 2 - 5} -5,${-len / 2 + 4} 5,${-len / 2 + 4}" fill="${col}"/></g>`;
  const rotG = (deg, inner) => `<g transform="rotate(${deg},35,35)">${inner}</g>`;
  const mirrorX = inner => `<g transform="translate(70,0) scale(-1,1)">${inner}</g>`;
  const dot = (x, y, r = 3.6, col = '#dc2626') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const dotsRow = (coords, r = 3.5, col = '#0284c7') => coords.map(([x, y]) => dot(x, y, r, col)).join('');

  // Motif huruf F asimetris & bendera untuk uji kiralitas (pencerminan vs rotasi)
  const L_SHAPE = '<path d="M24,16 V52 H46" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="52" r="4" fill="#dc2626"/>';
  const FLAG_SHAPE = '<line x1="25" y1="15" x2="25" y2="55" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/><polygon points="25,15 50,23 25,31" fill="#0284c7"/>';

  const ITEMS = [];
  const pushItem = (sub, fam, id, q, optBodies, ans, trick, exp, img = '') => {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const options = optBodies.map((b, i) => `${letters[i]}. ${optSvg(b)}`);
    ITEMS.push([sub, fam, id, q, options, ans, trick, exp, img]);
  };

  /* ==================== 14 FIGURAL ANALOGI GAMBAR ==================== */
  const triUpWhite = poly(3, 35, 37, 19, '#0f172a', '#ffffff', 2);
  const triDnBlack = poly(3, 35, 33, 19, '#0f172a', '#0f172a', 2, Math.PI / 2);
  const pentUpWhite = poly(5, 35, 36, 19, '#0f172a', '#ffffff', 2);
  const pentDnBlack = poly(5, 35, 34, 19, '#0f172a', '#0f172a', 2, Math.PI / 2);
  const pentDnWhite = poly(5, 35, 34, 19, '#0f172a', '#ffffff', 2, Math.PI / 2);

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5817',
    'Amati transformasi pasangan pertama di bawah ini (kiri → kanan), lalu terapkan aturan yang sama untuk menentukan gambar pengganti tanda "?"!',
    [
      pentDnWhite + dot(35, 13, 3.2, '#dc2626'),
      pentDnBlack + dot(35, 57, 3.2, '#dc2626'),
      pentUpWhite + dot(35, 57, 3.2, '#dc2626'),
      poly(5, 35, 34, 19, '#0f172a', '#0f172a', 2, -Math.PI / 2) + dot(35, 13, 3.2, '#dc2626'),
      pentDnBlack + dot(35, 13, 3.2, '#dc2626')
    ],
    1,
    'Dua perubahan serentak: (1) bangun diputar 180° (terbalik atas-bawah + titik ikut pindah ke bawah), (2) warna bangun dibalik dari PUTIH menjadi HITAM!',
    'Pada pasangan pertama, segitiga putih menghadap atas bertitik atas diputar 180° (menghadap bawah bertitik bawah) dan dihitamkan. Menerapkan aturan sama pada segilima putih menghasilkan segilima hitam menghadap bawah dengan titik di bawah (Opsi B).',
    analogySvg(triUpWhite + dot(35, 13, 3.2, '#dc2626'), triDnBlack + dot(35, 57, 3.2, '#dc2626'), pentUpWhite + dot(35, 13, 3.2, '#dc2626'))
  );

  const sqOut = '<rect x="14" y="14" width="42" height="42" fill="none" stroke="#0f172a" stroke-width="2"/>';
  const sqIn = '<rect x="26" y="26" width="18" height="18" fill="#0284c7"/>';
  const cirOut = '<circle cx="35" cy="35" r="22" fill="none" stroke="#0f172a" stroke-width="2"/>';
  const cirIn = '<circle cx="35" cy="35" r="9" fill="#0284c7"/>';
  const diaOut = poly(4, 35, 35, 23, '#0f172a', 'none', 2, 0);
  const diaIn = poly(4, 35, 35, 10, '#0284c7', '#0284c7', 1.5, 0);
  const triOut = poly(3, 35, 38, 24, '#0f172a', 'none', 2);
  const triIn = poly(3, 35, 40, 10, '#0284c7', '#0284c7', 1.5);

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5818',
    'Tentukan pasangan gambar yang mengikuti aturan pertukaran bangun luar dan dalam pada contoh pertama!',
    [
      diaOut + cirIn,
      triOut + sqIn,
      diaOut + triIn,
      diaOut + sqIn,
      sqOut + triIn
    ],
    3,
    'Aturan tukar peran [Luar A + Dalam B] → [Luar B + Dalam A] dengan isi warna biru berpindah ke bangun yang masuk ke dalam!',
    'Lingkaran luar + segitiga dalam berubah menjadi segitiga luar + lingkaran dalam. Maka persegi luar + wajik dalam berubah menjadi WAJIK luar + PERSEGI dalam biru (Opsi D).',
    analogySvg(cirOut + triIn, triOut + cirIn, sqOut + diaIn)
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5819',
    'Perhatikan perubahan jumlah sisi poligon dan banyak garis vertikal di tengah pada contoh pertama, lalu tentukan pengganti tanda "?"!',
    [
      poly(6, 35, 35, 22) + '<line x1="25" y1="24" x2="25" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="31" y1="24" x2="31" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="39" y1="24" x2="39" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="45" y1="24" x2="45" y2="46" stroke="#0284c7" stroke-width="1.8"/>',
      poly(6, 35, 35, 22) + '<line x1="27" y1="24" x2="27" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="35" y1="24" x2="35" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="43" y1="24" x2="43" y2="46" stroke="#0284c7" stroke-width="1.8"/>',
      poly(5, 35, 35, 22) + '<line x1="25" y1="24" x2="25" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="31" y1="24" x2="31" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="39" y1="24" x2="39" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="45" y1="24" x2="45" y2="46" stroke="#0284c7" stroke-width="1.8"/>',
      poly(6, 35, 35, 22) + '<line x1="30" y1="24" x2="30" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="40" y1="24" x2="40" y2="46" stroke="#0284c7" stroke-width="1.8"/>',
      poly(8, 35, 35, 22) + '<line x1="25" y1="24" x2="25" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="31" y1="24" x2="31" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="39" y1="24" x2="39" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="45" y1="24" x2="45" y2="46" stroke="#0284c7" stroke-width="1.8"/>'
    ],
    0,
    'Sisi bangun bertambah +1 dan garis biru di dalam bertambah +1! Segi-5 dengan 3 garis → Segi-6 dengan 4 garis!',
    'Segitiga (1 garis) berubah menjadi persegi (2 garis): sisi bertambah +1 dan garis dalam +1. Diterapkan pada segilima (3 garis), hasilnya adalah segienam dengan 4 garis vertikal (Opsi A).',
    analogySvg(
      poly(3, 35, 38, 22) + '<line x1="35" y1="28" x2="35" y2="48" stroke="#0284c7" stroke-width="2"/>',
      poly(4, 35, 35, 22, '#0f172a', 'none', 2, Math.PI / 4) + '<line x1="30" y1="25" x2="30" y2="45" stroke="#0284c7" stroke-width="2"/><line x1="40" y1="25" x2="40" y2="45" stroke="#0284c7" stroke-width="2"/>',
      poly(5, 35, 36, 22) + '<line x1="27" y1="25" x2="27" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="35" y1="25" x2="35" y2="46" stroke="#0284c7" stroke-width="1.8"/><line x1="43" y1="25" x2="43" y2="46" stroke="#0284c7" stroke-width="1.8"/>'
    )
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5820',
    'Cermati pencerminan bentuk dan perubahan warna titik pada pasangan pertama. Gambar mana yang melengkapi tanda "?"?',
    [
      mirrorX(FLAG_SHAPE) + dot(18, 52, 4, '#dc2626'),
      FLAG_SHAPE + dot(52, 52, 4, '#0284c7'),
      mirrorX(FLAG_SHAPE) + dot(52, 52, 4, '#0284c7'),
      mirrorX(FLAG_SHAPE) + dot(18, 52, 4, '#0284c7'),
      FLAG_SHAPE + dot(18, 52, 4, '#0284c7')
    ],
    2,
    'Lakukan pencerminan mendatar (kiri ↔ kanan ikut memindahkan posisi titik!) dan ubah warna titik dari MERAH menjadi BIRU!',
    'Huruf L ke kanan + titik merah kiri-bawah dicerminkan horizontal menjadi L ke kiri + titik biru kanan-bawah. Pencerminan bendera menghadap kanan + titik merah kiri-bawah menghasilkan bendera menghadap kiri dengan titik BIRU di kanan-bawah (Opsi C).',
    analogySvg(L_SHAPE + '<circle cx="18" cy="52" r="4" fill="#dc2626"/>', mirrorX('<path d="M24,16 V52 H46" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="52" r="4" fill="#0f172a"/>') + '<circle cx="52" cy="52" r="4" fill="#0284c7"/>', FLAG_SHAPE + '<circle cx="18" cy="52" r="4" fill="#dc2626"/>')
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5821',
    'Perhatikan bagaimana satu bangun utuh dibelah dan dipisah menjadi dua bagian sejajar. Gambar mana yang tepat menggantikan "?"?',
    [
      '<path d="M35,15 A20,20 0 0,0 35,55 Z" fill="#0284c7"/><path d="M40,15 A20,20 0 0,1 40,55 Z" fill="#0284c7"/>',
      '<path d="M15,31 A20,20 0 0,1 55,31 Z" fill="#0284c7"/><path d="M15,40 A20,20 0 0,0 55,40 Z" fill="#0284c7"/>',
      '<circle cx="24" cy="35" r="10" fill="#0284c7"/><circle cx="46" cy="35" r="10" fill="#0284c7"/>',
      '<path d="M30,15 A20,20 0 0,0 30,55 Z" fill="#0284c7"/><path d="M40,15 A20,20 0 0,1 40,55 Z" fill="#0284c7"/>',
      '<rect x="16" y="18" width="14" height="34" fill="#0284c7"/><rect x="40" y="18" width="14" height="34" fill="#0284c7"/>'
    ],
    3,
    'Bangun dibelah tepat oleh GARIS VERTIKAL menjadi belahan KIRI dan belahan KANAN yang agak renggang!',
    'Satu persegi penuh dibelah vertikal menjadi dua potongan persegi panjang berdampingan kiri-kanan. Maka satu lingkaran penuh dibelah vertikal menjadi dua setengah lingkaran saling memunggungi kiri-kanan dengan celah renggang di tengah (Opsi D).',
    analogySvg('<rect x="18" y="18" width="34" height="34" fill="#0284c7"/>', '<rect x="16" y="18" width="14" height="34" fill="#0284c7"/><rect x="40" y="18" width="14" height="34" fill="#0284c7"/>', '<circle cx="35" cy="35" r="19" fill="#0284c7"/>')
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5822',
    'Amati transformasi dari kotak satu ke kotak dua pada contoh atas, lalu pilih gambar yang tepat untuk "?"!',
    [
      '<circle cx="35" cy="35" r="20" fill="none" stroke="#0f172a" stroke-width="2"/>' + dotsRow([[28, 28], [42, 28], [28, 42], [42, 42]]),
      '<circle cx="35" cy="35" r="20" fill="none" stroke="#0f172a" stroke-width="2"/>' + dotsRow([[35, 22], [23, 32], [47, 32], [28, 46], [42, 46]]),
      poly(5, 35, 36, 20) + dotsRow([[35, 28], [29, 41], [41, 41]]),
      '<circle cx="35" cy="35" r="20" fill="none" stroke="#0f172a" stroke-width="2"/>' + dotsRow([[35, 25], [27, 41], [43, 41]]),
      '<circle cx="35" cy="35" r="20" fill="none" stroke="#0f172a" stroke-width="2"/>' + dotsRow([[25, 25], [45, 25], [35, 35], [25, 45], [45, 45], [35, 19]])
    ],
    1,
    'Aturan konversi: poligon berjumlah sisi n berubah menjadi LINGKARAN berisi n titik biru!',
    'Segitiga (3 sisi) berubah menjadi lingkaran berisi 3 titik biru. Dengan aturan identik, segilima (5 sisi) berubah menjadi lingkaran berisi 5 titik biru (Opsi B).',
    analogySvg(poly(3, 35, 38, 22), '<circle cx="35" cy="35" r="20" fill="none" stroke="#0f172a" stroke-width="2"/>' + dotsRow([[35, 26], [26, 42], [44, 42]]), poly(5, 35, 36, 22))
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5823',
    'Tentukan analogi gambar dari penguraian bangun tertutup menjadi garis terpisah sesuai pola pertama!',
    [
      '<line x1="16" y1="22" x2="54" y2="22" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="35" x2="54" y2="35" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="48" x2="54" y2="48" stroke="#0f172a" stroke-width="3"/>',
      '<line x1="22" y1="16" x2="22" y2="54" stroke="#0f172a" stroke-width="3"/><line x1="35" y1="16" x2="35" y2="54" stroke="#0f172a" stroke-width="3"/><line x1="48" y1="16" x2="48" y2="54" stroke="#0f172a" stroke-width="3"/>',
      '<line x1="16" y1="20" x2="54" y2="20" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="30" x2="54" y2="30" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="40" x2="54" y2="40" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="50" x2="54" y2="50" stroke="#0f172a" stroke-width="3"/>',
      '<line x1="28" y1="16" x2="28" y2="54" stroke="#0f172a" stroke-width="3"/><line x1="42" y1="16" x2="42" y2="54" stroke="#0f172a" stroke-width="3"/>',
      '<line x1="16" y1="28" x2="54" y2="28" stroke="#0f172a" stroke-width="3"/><line x1="16" y1="42" x2="54" y2="42" stroke="#0f172a" stroke-width="3"/>'
    ],
    0,
    'Jumlah sisi bangun (4 atau 3) diurai menjadi ruas garis HORIZONTAL sejumlah sisinya!',
    'Persegi (4 sisi) diurai menjadi 4 ruas garis mendatar sejajar. Maka segitiga (3 sisi) diurai menjadi tepat 3 ruas garis mendatar sejajar (Opsi A).',
    analogySvg(poly(4, 35, 35, 20, '#0f172a', 'none', 2.2, Math.PI / 4), '<line x1="16" y1="19" x2="54" y2="19" stroke="#0f172a" stroke-width="2.5"/><line x1="16" y1="30" x2="54" y2="30" stroke="#0f172a" stroke-width="2.5"/><line x1="16" y1="41" x2="54" y2="41" stroke="#0f172a" stroke-width="2.5"/><line x1="16" y1="52" x2="54" y2="52" stroke="#0f172a" stroke-width="2.5"/>', poly(3, 35, 38, 22, '#0f172a', 'none', 2.2))
  );

  const arrowDot = (deg, fill, shp = 'c') => {
    const tail = shp === 'c'
      ? `<circle cx="0" cy="14" r="5" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`
      : `<rect x="-5" y="9" width="10" height="10" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`;
    return `<g transform="translate(35,35) rotate(${deg})"><line x1="0" y1="9" x2="0" y2="-13" stroke="#0f172a" stroke-width="2.5"/><polygon points="0,-20 -5,-10 5,-10" fill="#0f172a"/>${tail}</g>`;
  };

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5824',
    'Tentukan hasil rotasi dan pengisian pangkal anak panah berdasarkan contoh hubungan pertama!',
    [
      arrowDot(225, '#ffffff', 's'),
      arrowDot(135, '#0f172a', 's'),
      arrowDot(225, '#0f172a', 's'),
      arrowDot(315, '#0f172a', 's'),
      arrowDot(225, '#0f172a', 'c')
    ],
    2,
    'Arah panah berputar +135° searah jarum jam (↑ ke ↘, maka → ke ↙!), dan pangkal putih berubah penuh HITAM!',
    'Panah ke atas (0°) berputar +135° searah jarum jam menjadi serong kanan-bawah (135°) dan lingkaran pangkal terisi hitam. Diterapkan pada panah kanan (90° + 135° = 225° ke kiri-bawah) dengan pangkal kotak yang ikut terisi hitam (Opsi C).',
    analogySvg(arrowDot(0, '#ffffff', 'c'), arrowDot(135, '#0f172a', 'c'), arrowDot(90, '#ffffff', 's'))
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5825',
    'Amati apa yang terjadi pada bingkai luar dan objek di dalam pada pasangan gambar pertama!',
    [
      '<g transform="translate(-11,0)">' + arrow(0, 14) + '</g><g transform="translate(11,0)">' + arrow(0, 14) + '</g>',
      '<g transform="translate(-11,0)">' + arrow(180, 14) + '</g><g transform="translate(11,0)">' + arrow(180, 14) + '</g>',
      cirOut + '<g transform="translate(-9,0)">' + arrow(0, 11) + '</g><g transform="translate(9,0)">' + arrow(0, 11) + '</g>',
      arrow(0, 18),
      '<g transform="translate(0,-10)">' + arrow(90, 14) + '</g><g transform="translate(0,10)">' + arrow(90, 14) + '</g>'
    ],
    0,
    'Hilangkan bingkai luar, lalu GANDAKAN objek dalamnya menjadi 2 buah berjajar horizontal dengan arah yang sama!',
    'Persegi pembungkus dihilangkan dan 1 bintang di tengah digandakan menjadi 2 bintang bersebelahan. Lingkaran luar pembungkus 1 panah ↑ dihilangkan dan panah digandakan menjadi 2 panah ↑ berdampingan (Opsi A).',
    analogySvg(sqOut + star(35, 35, 9, '#0284c7'), star(23, 35, 9, '#0284c7') + star(47, 35, 9, '#0284c7'), cirOut + arrow(0, 14))
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5826',
    'Tentukan gambar pengisi tanda "?" dengan mengikuti transformasi ukuran, rotasi, dan banyak elemen pada pasangan pertama!',
    [
      '<polygon points="15,24 27,20 27,28" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><polygon points="15,46 27,42 27,50" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>',
      '<polygon points="50,24 38,19 38,29" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><polygon points="50,46 38,41 38,51" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>',
      '<polygon points="44,24 32,19 32,29" fill="#0f172a"/><polygon points="44,46 32,41 32,51" fill="#0f172a"/>',
      '<polygon points="35,16 29,28 41,28" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><polygon points="35,40 29,52 41,52" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>',
      '<polygon points="50,24 38,19 38,29" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>'
    ],
    1,
    'Tiga aturan: (1) jumlah jadi 2 bertumpuk, (2) diputar +90° searah jarum jam, (3) warna HITAM berubah menjadi PUTIH berbingkai!',
    '1 batang vertikal hitam berubah menjadi 2 batang horizontal putih (diputar 90° CW + jadi dua + putih). Maka 1 segitiga lancip hitam mengarah ke atas (↑) berubah menjadi 2 segitiga putih bertumpuk mengarah ke KANAN (→) (Opsi B).',
    analogySvg('<rect x="31" y="16" width="8" height="38" fill="#0f172a"/>', '<rect x="16" y="21" width="38" height="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><rect x="16" y="41" width="38" height="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>', '<polygon points="35,17 27,51 43,51" fill="#0f172a"/>')
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5827',
    'Amati bagaimana objek tunggal di pusat pecah berpindah ke sudut bingkai pada pasangan pertama!',
    [
      poly(4, 22, 22, 6, '#0284c7', '#0284c7', 1, 0) + poly(4, 48, 22, 6, '#0284c7', '#0284c7', 1, 0) + poly(4, 22, 48, 6, '#0284c7', '#0284c7', 1, 0) + poly(4, 48, 48, 6, '#0284c7', '#0284c7', 1, 0),
      sqOut + poly(4, 35, 35, 11, '#0284c7', '#0284c7', 1, 0),
      sqOut + poly(4, 22, 22, 5.5, '#0284c7', '#0284c7', 1, 0) + poly(4, 48, 22, 5.5, '#0284c7', '#0284c7', 1, 0) + poly(4, 22, 48, 5.5, '#0284c7', '#0284c7', 1, 0) + poly(4, 48, 48, 5.5, '#0284c7', '#0284c7', 1, 0),
      sqOut + poly(4, 35, 22, 5.5, '#0284c7', '#0284c7', 1, 0) + poly(4, 35, 48, 5.5, '#0284c7', '#0284c7', 1, 0),
      cirOut + poly(4, 24, 24, 5, '#0284c7', '#0284c7', 1, 0) + poly(4, 46, 24, 5, '#0284c7', '#0284c7', 1, 0) + poly(4, 24, 46, 5, '#0284c7', '#0284c7', 1, 0) + poly(4, 46, 46, 5, '#0284c7', '#0284c7', 1, 0)
    ],
    2,
    'Bingkai persegi tetap! Satu objek pusat berpecah mengecil menjadi 4 objek identik di empat pojok bagian dalam!',
    'Satu lingkaran biru di tengah bingkai persegi pecah menjadi 4 lingkaran kecil di 4 sudut bingkai persegi yang sama. Maka 1 wajik biru di tengah bingkai persegi menjadi 4 wajik kecil di 4 sudut bingkai persegi (Opsi C).',
    analogySvg(sqOut + '<circle cx="35" cy="35" r="10" fill="#0284c7"/>', sqOut + dotsRow([[22, 22], [48, 22], [22, 48], [48, 48]], 4.8, '#0284c7'), sqOut + poly(4, 35, 35, 11, '#0284c7', '#0284c7', 1, 0))
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5828',
    'Amati bagaimana pola garis pemotong memecah bangun utuh menjadi 4 bagian terpisah pada pasangan pertama!',
    [
      '<path d="M32,32 L17,17 A21,21 0 0,1 47,17 Z" fill="#0284c7"/><path d="M38,32 L53,17 A21,21 0 0,1 53,47 Z" fill="#0284c7"/><path d="M38,38 L53,53 A21,21 0 0,1 23,53 Z" fill="#0284c7"/><path d="M32,38 L17,53 A21,21 0 0,1 17,23 Z" fill="#0284c7"/>',
      '<rect x="17" y="17" width="15" height="15" fill="#0284c7"/><rect x="38" y="17" width="15" height="15" fill="#0284c7"/><rect x="17" y="38" width="15" height="15" fill="#0284c7"/><rect x="38" y="38" width="15" height="15" fill="#0284c7"/>',
      '<path d="M33,33 L33,14 A19,19 0 0,0 14,33 Z" fill="#0284c7"/><path d="M37,33 L56,33 A19,19 0 0,0 37,14 Z" fill="#0284c7"/><path d="M33,37 L14,37 A19,19 0 0,0 33,56 Z" fill="#0284c7"/><path d="M37,37 L37,56 A19,19 0 0,0 56,37 Z" fill="#0284c7"/>',
      '<circle cx="24" cy="24" r="8" fill="#0284c7"/><circle cx="46" cy="24" r="8" fill="#0284c7"/><circle cx="24" cy="46" r="8" fill="#0284c7"/><circle cx="46" cy="46" r="8" fill="#0284c7"/>',
      '<circle cx="35" cy="35" r="20" fill="#0284c7"/><line x1="17" y1="17" x2="53" y2="53" stroke="#fff" stroke-width="3"/><line x1="53" y1="17" x2="17" y2="53" stroke="#fff" stroke-width="3"/>'
    ],
    0,
    'Pemotong × memotong lingkaran menjadi 4 juring kuadran di posisi ATAS, KANAN, BAWAH, KIRI yang renggang (bukan + seperti contoh pertama)!',
    'Persegi dipotong garis + menjadi 4 kotak kecil renggang sesuai garis potongnya. Lingkaran dipotong garis diagonal × memisahkan diri menjadi 4 juring di sisi atas, kanan, bawah, dan kiri (Opsi A).',
    analogySvg(
      '<rect x="17" y="17" width="36" height="36" fill="#0284c7"/><line x1="35" y1="15" x2="35" y2="55" stroke="#fff" stroke-width="2.5"/><line x1="15" y1="35" x2="55" y2="35" stroke="#fff" stroke-width="2.5"/>',
      '<rect x="16" y="16" width="16" height="16" fill="#0284c7"/><rect x="38" y="16" width="16" height="16" fill="#0284c7"/><rect x="16" y="38" width="16" height="16" fill="#0284c7"/><rect x="38" y="38" width="16" height="16" fill="#0284c7"/>',
      '<circle cx="35" cy="35" r="20" fill="#0284c7"/><line x1="17" y1="17" x2="53" y2="53" stroke="#fff" stroke-width="2.2"/><line x1="53" y1="17" x2="17" y2="53" stroke="#fff" stroke-width="2.2"/>'
    )
  );

  const T_TOP = '<path d="M22,26 H48 M35,26 V54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
  const T_BOT = '<path d="M22,44 H48 M35,16 V44" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5829',
    'Perhatikan perubahan posisi vertikal, jumlah titik kecil, dan arah huruf/panah pada pasangan pertama!',
    [
      arrow(180, 14) + dot(27, 57, 3.2, '#dc2626') + dot(43, 57, 3.2, '#dc2626'),
      arrow(0, 14) + dot(27, 13, 3.2, '#dc2626') + dot(43, 13, 3.2, '#dc2626'),
      arrow(180, 14) + dot(35, 57, 3.2, '#dc2626'),
      arrow(180, 14) + dot(27, 13, 3.2, '#dc2626') + dot(43, 13, 3.2, '#dc2626'),
      arrow(90, 14) + dot(57, 27, 3.2, '#dc2626') + dot(57, 43, 3.2, '#dc2626')
    ],
    0,
    'Dibalik vertikal (T atas → T bawah; ↑ → ↓), dan 1 titik merah di sisi kepala berpindah mengikuti sisi terbalik sambil GANDA menjadi 2 titik!',
    'Huruf T (1 titik di atas) berbalik vertikal menjadi ⊥ dengan 2 titik di bawah. Diterapkan pada panah ↑ (1 titik di atas), hasilnya panah ↓ dengan 2 titik merah di bawah (Opsi A).',
    analogySvg(T_TOP + dot(35, 14, 3.2, '#dc2626'), T_BOT + dot(26, 56, 3.2, '#dc2626') + dot(44, 56, 3.2, '#dc2626'), arrow(0, 14) + dot(35, 13, 3.2, '#dc2626'))
  );

  pushItem('Figural - Analogi Gambar', 'fig58-analogi-gambar', 'SKD-TIU-X5830',
    'Amati penambahan cincin luar serta pembalikan warna pada contoh pertama untuk menentukan "?"!',
    [
      poly(3, 35, 38, 24, '#0f172a', '#ffffff', 2) + poly(3, 35, 40, 11, '#0f172a', '#0f172a', 1.5),
      poly(3, 35, 38, 24, '#0f172a', '#0f172a', 2) + poly(3, 35, 40, 11, '#ffffff', '#ffffff', 1.5),
      poly(3, 35, 38, 24, '#0f172a', 'none', 2) + poly(3, 35, 40, 11, '#0f172a', 'none', 1.5),
      poly(4, 35, 35, 22, '#0f172a', '#ffffff', 2, Math.PI / 4) + poly(3, 35, 39, 10, '#0f172a', '#0f172a', 1.5),
      poly(3, 35, 38, 24, '#0f172a', '#ffffff', 2) + '<circle cx="35" cy="40" r="8" fill="#0f172a"/>'
    ],
    0,
    'Bangun solid kecil berubah menjadi DUA lapis konsentris sejenis: lapisan luar bergaris tepi PUTIH, inti dalam tetap HITAM!',
    'Satu lingkaran hitam kecil dibungkus oleh lingkaran putih sejenis di luarnya. Dengan aturan identik, segitiga hitam dibungkus segitiga putih di luar sehingga tampak segitiga putih berinti segitiga hitam (Opsi A).',
    analogySvg('<circle cx="35" cy="35" r="11" fill="#0f172a"/>', '<circle cx="35" cy="35" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><circle cx="35" cy="35" r="10" fill="#0f172a"/>', poly(3, 35, 39, 12, '#0f172a', '#0f172a', 1.5))
  );

  /* ==================== 10 FIGURAL SERIAL GAMBAR ==================== */
  const cornerPts = { tl: [16, 16], bl: [16, 54], br: [54, 54], tr: [54, 16] };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5831',
    'Amati dua pergerakan independen: rotasi anak panah tengah dan perpindahan titik biru di sudut. Gambar manakah yang melanjutkan pola ke langkah ke-4?',
    [
      arrow(135, 16) + dot(54, 16, 4.5, '#0284c7'),
      arrow(180, 16) + dot(54, 16, 4.5, '#0284c7'),
      arrow(135, 16) + dot(16, 16, 4.5, '#0284c7'),
      arrow(315, 16) + dot(54, 16, 4.5, '#0284c7'),
      arrow(135, 16) + dot(16, 54, 4.5, '#0284c7')
    ],
    0,
    'Lacak terpisah: (1) Panah tengah: 0° → 45° → 90° → 135° (↘); (2) Titik biru gerak CCW: kiri-atas → kiri-bawah → kanan-bawah → KANAN-ATAS!',
    'Panah di pusat selalu berputar +45° searah jarum jam: ↑ → ↗ → → → ↘ (135°). Sementara titik biru bergerak +1 sudut berlawanan arah jarum jam: kiri-atas → kiri-bawah → kanan-bawah → kanan-atas (Opsi A).',
    serialSvg(arrow(0, 16) + dot(...cornerPts.tl, 4.5, '#0284c7'), arrow(45, 16) + dot(...cornerPts.bl, 4.5, '#0284c7'), arrow(90, 16) + dot(...cornerPts.br, 4.5, '#0284c7'))
  );

  const qMark = idx => ['<rect x="35" y="13" width="22" height="22" fill="#e0f2fe"/>', '<rect x="35" y="35" width="22" height="22" fill="#e0f2fe"/>', '<rect x="13" y="35" width="22" height="22" fill="#e0f2fe"/>', '<rect x="13" y="13" width="22" height="22" fill="#e0f2fe"/>'][idx]
    + '<rect x="13" y="13" width="44" height="44" fill="none" stroke="#0f172a" stroke-width="1.8"/><line x1="35" y1="13" x2="35" y2="57" stroke="#0f172a" stroke-width="1.2"/><line x1="13" y1="35" x2="57" y2="35" stroke="#0f172a" stroke-width="1.2"/>';

  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5832',
    'Amati perpindahan sel biru pada grid 2×2 dan pertambahan bertahap jumlah titik merah. Gambar manakah yang tepat mengisi "?"?',
    [
      qMark(3) + dotsRow([[20, 20], [28, 20], [42, 20], [50, 20], [20, 50], [28, 50]], 2.6, '#dc2626'),
      qMark(3) + dotsRow([[20, 20], [28, 20], [42, 20], [50, 20], [20, 50], [28, 50], [42, 50]], 2.6, '#dc2626'),
      qMark(1) + dotsRow([[20, 20], [28, 20], [42, 20], [50, 20], [20, 50], [28, 50], [42, 50]], 2.6, '#dc2626'),
      qMark(3) + dotsRow([[20, 20], [28, 20], [42, 20], [50, 20], [20, 50]], 2.6, '#dc2626'),
      qMark(0) + dotsRow([[20, 20], [28, 20], [42, 20], [50, 20], [20, 50], [28, 50], [42, 50]], 2.6, '#dc2626')
    ],
    1,
    'Sel biru melangkah +1 kotak searah jarum jam (KaA → KaB → KB → KIRI-ATAS); titik merah bertambah berurutan +1, +2, +3: 1 → 2 → 4 → 7!',
    'Kuadran biru berputar searah jarum jam: kanan-atas → kanan-bawah → kiri-bawah → kiri-atas. Jumlah titik merah mengikuti selisih bertambah +1, +2, +3 (1, 2, 4, → 7 titik) (Opsi B).',
    serialSvg(
      qMark(0) + dotsRow([[24, 24]], 2.8, '#dc2626'),
      qMark(1) + dotsRow([[24, 24], [46, 24]], 2.8, '#dc2626'),
      qMark(2) + dotsRow([[24, 24], [46, 24], [24, 46], [46, 46]], 2.8, '#dc2626')
    )
  );

  const hLines = n => Array.from({ length: n }, (_, i) => {
    const y = 35 - ((n - 1) * 4) + i * 8;
    return `<line x1="26" y1="${y}" x2="44" y2="${y}" stroke="#0284c7" stroke-width="2"/>`;
  }).join('');
  const vLines = n => Array.from({ length: n }, (_, i) => {
    const x = 35 - ((n - 1) * 4) + i * 8;
    return `<line x1="${x}" y1="26" x2="${x}" y2="44" stroke="#0284c7" stroke-width="2"/>`;
  }).join('');

  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5833',
    'Amati jumlah sisi bangun datar dan garis biru di dalamnya dari kiri ke kanan. Gambar mana yang melanjutkan deret ini?',
    [
      poly(6, 35, 35, 23) + vLines(4),
      poly(5, 35, 35, 23) + hLines(4),
      poly(6, 35, 35, 23) + hLines(4),
      poly(6, 35, 35, 23) + hLines(3),
      poly(7, 35, 35, 23) + hLines(4)
    ],
    2,
    'Sisi naik 3 → 4 → 5 → 6; jumlah garis dalam naik 1 → 2 → 3 → 4 sambil arah garis bergantian Vertikal–Horizontal–Vertikal–HORIZONTAL!',
    'Bangun bertambah satu sisi tiap langkah (segitiga → persegi → segilima → segienam), garis biru di tengah bertambah 1 (1 → 2 → 3 → 4) dengan orientasi selang-seling Vertikal → Horizontal → Vertikal → Horizontal (Opsi C).',
    serialSvg(poly(3, 35, 38, 22) + vLines(1), poly(4, 35, 35, 22, '#0f172a', 'none', 2, Math.PI / 4) + hLines(2), poly(5, 35, 36, 22) + vLines(3))
  );

  const flipTri = (cx, up, fill) => {
    const pts = up ? `${cx},23 ${cx - 8},47 ${cx + 8},47` : `${cx},47 ${cx - 8},23 ${cx + 8},23`;
    return `<polygon points="${pts}" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`;
  };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5834',
    'Amati pergeseran kolom segitiga dari kiri ke kanan, arah puncaknya, dan perubahan warnanya. Gambar ke-4 yang tepat adalah...',
    [
      flipTri(54, false, '#ffffff'),
      flipTri(54, true, '#ffffff'),
      flipTri(54, false, '#0f172a'),
      flipTri(16, false, '#ffffff'),
      flipTri(42, false, '#ffffff')
    ],
    0,
    'Cek 3 hal sekaligus: posisi geser ke kanan (1→2→3→4 paling kanan), arah puncak selang-seling (▲ ▼ ▲ ▼), warna selang-seling (Hitam Putih Hitam PUTIH)!',
    'Segitiga melangkah satu kolom ke kanan (ujung kanan), berbalik puncak bergantian (atas → bawah → atas → BAWAH), serta warnanya selang-seling (hitam → putih → hitam → PUTIH) (Opsi A).',
    serialSvg(flipTri(16, true, '#0f172a'), flipTri(28, false, '#ffffff'), flipTri(41, true, '#0f172a'))
  );

  const boxEdge = '<rect x="16" y="16" width="38" height="38" fill="none" stroke="#334155" stroke-width="1.8"/>';
  const sidePos = { top: [35, 16], right: [54, 35], bottom: [35, 54], left: [16, 35] };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5835',
    'Dua bola bergerak pada empat titik tengah sisi persegi: bola merah bergerak +1 sisi searah jarum jam, sementara bola biru melompat +2 sisi (menyeberang). Gambar ke-4 adalah...',
    [
      boxEdge + dot(...sidePos.left, 4.5, '#dc2626') + dot(...sidePos.left, 2.5, '#0284c7'),
      boxEdge + dot(...sidePos.top, 4.5, '#dc2626') + dot(...sidePos.right, 4.5, '#0284c7'),
      boxEdge + dot(...sidePos.left, 4.5, '#dc2626') + dot(...sidePos.right, 4.5, '#0284c7'),
      boxEdge + dot(...sidePos.right, 4.5, '#dc2626') + dot(...sidePos.left, 4.5, '#0284c7'),
      boxEdge + dot(...sidePos.bottom, 4.5, '#dc2626') + dot(...sidePos.right, 4.5, '#0284c7')
    ],
    2,
    'Bola merah +1 sisi CW: atas → kanan → bawah → KIRI! Bola biru lompat bolak-balik (+2 sisi): kiri → kanan → kiri → KANAN!',
    'Mengikuti langkah +1 sisi searah jarum jam, bola merah berada di ATAS → KANAN → BAWAH → KIRI. Bola biru berpindah +2 sisi (selang-seling KIRI ↔ KANAN), maka di langkah ke-4 berada di KANAN (Opsi C).',
    serialSvg(
      boxEdge + dot(...sidePos.top, 4.5, '#dc2626') + dot(...sidePos.left, 4.5, '#0284c7'),
      boxEdge + dot(...sidePos.right, 4.5, '#dc2626') + dot(...sidePos.right, 4.5, '#0284c7'),
      boxEdge + dot(...sidePos.bottom, 4.5, '#dc2626') + dot(...sidePos.left, 4.5, '#0284c7')
    )
  );

  const openBox = edges => {
    const segs = [
      '<line x1="17" y1="17" x2="53" y2="17" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
      '<line x1="53" y1="17" x2="53" y2="53" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
      '<line x1="17" y1="53" x2="53" y2="53" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>',
      '<line x1="17" y1="17" x2="17" y2="53" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>'
    ];
    return edges.map(i => segs[i]).join('');
  };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5836',
    'Amati berkurangnya jumlah sisi kotak dan bertambahnya titik merah di tengah secara berturut-turut. Langkah ke-4 yang tepat adalah...',
    [
      openBox([0, 1]) + dotsRow([[35, 35], [27, 43], [43, 43]], 3.2, '#dc2626'),
      openBox([0]) + dotsRow([[35, 29], [27, 41], [43, 41]], 3.2, '#dc2626'),
      openBox([0]) + dotsRow([[28, 35], [42, 35]], 3.2, '#dc2626'),
      openBox([0, 3]) + dotsRow([[35, 29], [27, 41], [43, 41]], 3.2, '#dc2626'),
      dotsRow([[35, 29], [27, 41], [43, 41]], 3.2, '#dc2626')
    ],
    1,
    'Sisi berkurang 4 → 3 → 2 → 1 (tersisa hanya 1 garis sisi atas!) dan jumlah titik di dalam naik 0 → 1 → 2 → 3!',
    'Setiap langkah mengurangi satu ruas sisi persegi (4 → 3 → 2 → 1 sisi atas) sambil menambahkan 1 titik merah di dalam kotak (0 → 1 → 2 → 3 titik) (Opsi B).',
    serialSvg(openBox([0, 1, 2, 3]), openBox([0, 1, 2]) + dot(35, 35, 3.2, '#dc2626'), openBox([0, 1]) + dotsRow([[28, 35], [42, 35]], 3.2, '#dc2626'))
  );

  const cellDiag = (idx, diagRight) => {
    const cells = ['<rect x="35" y="13" width="22" height="22" fill="#0f172a"/>', '<rect x="13" y="13" width="22" height="22" fill="#0f172a"/>', '<rect x="13" y="35" width="22" height="22" fill="#0f172a"/>', '<rect x="35" y="35" width="22" height="22" fill="#0f172a"/>'];
    const dLine = diagRight ? '<line x1="13" y1="57" x2="57" y2="13" stroke="#dc2626" stroke-width="2.5"/>' : '<line x1="13" y1="13" x2="57" y2="57" stroke="#dc2626" stroke-width="2.5"/>';
    return '<rect x="13" y="13" width="44" height="44" fill="#fff" stroke="#334155" stroke-width="1.6"/>'
      + cells[idx] + '<line x1="35" y1="13" x2="35" y2="57" stroke="#64748b" stroke-width="1"/><line x1="13" y1="35" x2="57" y2="35" stroke="#64748b" stroke-width="1"/>' + dLine;
  };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5837',
    'Amati perpindahan kotak hitam dan perubahan arah garis diagonal merah pada deret 2×2 berikut!',
    [
      cellDiag(3, true),
      cellDiag(0, false),
      cellDiag(3, false),
      cellDiag(2, false),
      cellDiag(1, true)
    ],
    2,
    'Kotak hitam berjalan CCW: KaA → KA → KB → KANAN-BAWAH! Diagonal merah bergantian (/ → \\ → / → \\)!',
    'Kotak hitam bergerak berlawanan arah jarum jam (kanan-atas → kiri-atas → kiri-bawah → kanan-bawah). Bersamaan, garis diagonal merah berganti miring kanan (/) dan miring kiri (\\) → kanan-bawah + diagonal \\ (Opsi C).',
    serialSvg(cellDiag(0, true), cellDiag(1, false), cellDiag(2, true))
  );

  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5838',
    'Setiap langkah menambahkan satu bangun baru yang membungkus gambar sebelumnya dari dalam ke luar. Gambar ke-4 yang benar adalah...',
    [
      poly(4, 35, 35, 25, '#16a34a', 'none', 2, 0) + poly(3, 35, 37, 20, '#0284c7', 'none', 1.8) + '<rect x="24" y="24" width="22" height="22" fill="none" stroke="#dc2626" stroke-width="1.6"/><circle cx="35" cy="35" r="5" fill="#0f172a"/>',
      poly(3, 35, 37, 24, '#0284c7', 'none', 2) + poly(4, 35, 35, 16, '#16a34a', 'none', 1.8, 0) + '<rect x="27" y="27" width="16" height="16" fill="none" stroke="#dc2626" stroke-width="1.5"/><circle cx="35" cy="35" r="4" fill="#0f172a"/>',
      poly(5, 35, 35, 25, '#16a34a', 'none', 2) + poly(3, 35, 37, 19, '#0284c7', 'none', 1.8) + '<rect x="25" y="25" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="1.6"/><circle cx="35" cy="35" r="5" fill="#0f172a"/>',
      poly(4, 35, 35, 25, '#16a34a', 'none', 2, 0) + poly(3, 35, 37, 20, '#0284c7', 'none', 1.8) + '<circle cx="35" cy="35" r="6" fill="#0f172a"/>',
      poly(4, 35, 35, 25, '#16a34a', 'none', 2, 0) + '<rect x="22" y="22" width="26" height="26" fill="none" stroke="#dc2626" stroke-width="1.6"/>' + poly(3, 35, 37, 11, '#0284c7', 'none', 1.6) + '<circle cx="35" cy="35" r="4" fill="#0f172a"/>'
    ],
    0,
    'Susun lapisan dari paling dalam ke luar: [Lingkaran hitam] → [Persegi merah] → [Segitiga biru] → [Wajik segi-4 hijau paling luar]!',
    'Lapisan bertambah dari dalam: titik lingkaran hitam (1) → dibungkus persegi merah (2) → dibungkus segitiga biru (3) → dibungkus bangun baru segi-4 belah ketupat hijau terluar (Opsi A).',
    serialSvg(
      '<circle cx="35" cy="35" r="6" fill="#0f172a"/>',
      '<rect x="24" y="24" width="22" height="22" fill="none" stroke="#dc2626" stroke-width="1.8"/><circle cx="35" cy="35" r="5" fill="#0f172a"/>',
      poly(3, 35, 37, 21, '#0284c7', 'none', 1.8) + '<rect x="25" y="25" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="1.6"/><circle cx="35" cy="35" r="5" fill="#0f172a"/>'
    )
  );

  const hands = (degShort, degLong) =>
    '<circle cx="35" cy="35" r="22" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>'
    + `<g transform="translate(35,35) rotate(${degLong})"><line x1="0" y1="0" x2="0" y2="-20" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/></g>`
    + `<g transform="translate(35,35) rotate(${degShort})"><line x1="0" y1="0" x2="0" y2="-13" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round"/></g>`
    + '<circle cx="35" cy="35" r="2.8" fill="#0f172a"/>';
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5839',
    'Jarum jam pendek hitam berputar +45° searah jarum jam tiap langkah, sedangkan jarum panjang biru berputar +90° searah jarum jam. Posisi langkah ke-4 adalah...',
    [
      hands(135, 180),
      hands(180, 270),
      hands(135, 0),
      hands(90, 270),
      hands(135, 270)
    ],
    4,
    'Hitung derajat tiap jarum: Pendek 0° → 45° → 90° → 135° (↘); Panjang biru 0° → 90° → 180° → 270° (← jam 9)!',
    'Setelah 3 langkah dari jam 12 (0°): jarum pendek maju 3 × 45° = 135° (serong kanan-bawah / ↘) dan jarum panjang biru maju 3 × 90° = 270° (mengarah ke kiri / ←) (Opsi E).',
    serialSvg(hands(0, 0), hands(45, 90), hands(90, 180))
  );

  const barsAndStars = (n, xPos, yPos) => {
    const bars = Array.from({ length: n }, (_, i) => `<line x1="16" y1="${22 + i * 7}" x2="32" y2="${22 + i * 7}" stroke="#0f172a" stroke-width="2.2"/>`).join('');
    const pts = Array.from({ length: n }, (_, i) => dot(xPos + (i % 2) * 10, yPos + Math.floor(i / 2) * 10, 3.2, '#0284c7')).join('');
    return bars + pts;
  };
  pushItem('Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5840',
    'Perhatikan penambahan jumlah garis hitam di sisi kiri dan perpindahan kuadran kumpulan titik biru di tiap langkah. Gambar ke-4 adalah...',
    [
      '<line x1="16" y1="22" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="29" x2="32" y2="29" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="36" x2="32" y2="36" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="43" x2="32" y2="43" stroke="#0f172a" stroke-width="2.2"/>' + dotsRow([[18, 46], [28, 46], [18, 56], [28, 56]], 3.2, '#0284c7'),
      '<line x1="16" y1="22" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="29" x2="32" y2="29" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="36" x2="32" y2="36" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="43" x2="32" y2="43" stroke="#0f172a" stroke-width="2.2"/>' + dotsRow([[44, 18], [54, 18], [44, 28], [54, 28]], 3.2, '#0284c7'),
      '<line x1="16" y1="22" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="29" x2="32" y2="29" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="36" x2="32" y2="36" stroke="#0f172a" stroke-width="2.2"/>' + dotsRow([[44, 46], [54, 46], [44, 56], [54, 56]], 3.2, '#0284c7'),
      '<line x1="16" y1="22" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="29" x2="32" y2="29" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="36" x2="32" y2="36" stroke="#0f172a" stroke-width="2.2"/><line x1="16" y1="43" x2="32" y2="43" stroke="#0f172a" stroke-width="2.2"/>' + dotsRow([[44, 46], [54, 46], [44, 56], [54, 56]], 3.2, '#0284c7'),
      '<line x1="42" y1="22" x2="58" y2="22" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="29" x2="58" y2="29" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="36" x2="58" y2="36" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="43" x2="58" y2="43" stroke="#0f172a" stroke-width="2.2"/>' + dotsRow([[18, 46], [28, 46], [18, 56], [28, 56]], 3.2, '#0284c7')
    ],
    3,
    'Jumlah garis naik 1 → 2 → 3 → 4 (tetap di kiri); kelompok titik bertambah 1 → 2 → 3 → 4 sambil bergerak kanan-atas → kanan-bawah (wait: cek urutan kuadran 1,2,3 → 4)!',
    null,
    null
  );
  // Make X5840 super crisp quadrant clockwise progression:
  // Step 1: 1 bar left + 1 dot TL([18,16]) -> wait bars occupy left! Put dots strictly moving on right-top -> right-bottom -> left-bottom -> left-top OR in corner boxes!
  // Better: put bars centered at bottom/top vs dots moving CW at corners: let's set X5840 cleanly!
  const centerBars = n => Array.from({ length: n }, (_, i) => {
    const y = 35 - ((n - 1) * 3.5) + i * 7;
    return `<line x1="27" y1="${y}" x2="43" y2="${y}" stroke="#0f172a" stroke-width="2.1" stroke-linecap="round"/>`;
  }).join('');
  ITEMS[ITEMS.length - 1] = [
    'Figural - Serial Gambar', 'fig58-serial-gambar', 'SKD-TIU-X5840',
    'Amati pertambahan garis di tengah kotak dan perpindahan posisi gugus titik biru di 4 pojok searah jarum jam. Gambar ke-4 yang tepat adalah...',
    [
      'A. ' + optSvg(centerBars(3) + dotsRow([[12, 12], [20, 12], [12, 20], [20, 20]], 2.8, '#0284c7')),
      'B. ' + optSvg(centerBars(4) + dotsRow([[50, 12], [58, 12], [50, 20], [58, 20]], 2.8, '#0284c7')),
      'C. ' + optSvg(centerBars(4) + dotsRow([[12, 12], [20, 12], [12, 20], [20, 20]], 2.8, '#0284c7')),
      'D. ' + optSvg(centerBars(4) + dotsRow([[12, 12], [20, 12], [12, 20]], 2.8, '#0284c7')),
      'E. ' + optSvg(centerBars(4) + dotsRow([[50, 50], [58, 50], [50, 58], [58, 58]], 2.8, '#0284c7'))
    ],
    2,
    'Garis tengah bertambah 1→2→3→4, jumlah titik biru ikut 1→2→3→4 sambil bergerak di pojok SEARAH JARUM JAM: kanan-atas → kanan-bawah → kiri-bawah → KIRI-ATAS!',
    'Garis mendatar di pusat bertambah 1 tiap langkah (1→2→3→4), dan kumpulan titik biru bertambah 1 sambil berputar +1 sudut searah jarum jam: kanan-atas (1) → kanan-bawah (2) → kiri-bawah (3) → kiri-atas (4 titik) (Opsi C).',
    serialSvg(
      centerBars(1) + dotsRow([[54, 16]], 3, '#0284c7'),
      centerBars(2) + dotsRow([[50, 52], [58, 52]], 2.8, '#0284c7'),
      centerBars(3) + dotsRow([[12, 50], [20, 50], [12, 58]], 2.8, '#0284c7')
    )
  ];

  const questions = ITEMS.map(([sub, fam, id, q, options, ans, trick, explanation, img]) => ({
    id,
    examType: 'SKD_TIU',
    category: 'TIU',
    sub,
    fam,
    q,
    options,
    ans,
    scores: options.map((_, i) => (i === ans ? 5 : 0)),
    trick,
    explanation,
    level: 'HOTS',
    practice: 'GOCPNS',
    ...(img ? { img } : {})
  }));

  window.registerCPNSQuestions({ packId: 'skd_tiu_figural_v58', bucket: 'SKD_TIU', questions });
})();
