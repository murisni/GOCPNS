/* Geometry for the worked examples and their independent practice diagrams. */
(function () {
  const navy = '#263a31';
  const green = '#36634b';
  const line = '#82958a';
  const fill = '#e6f1e8';
  const hintFigures = new Set();
  const titleText = text => text.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);

  function diagram(w, h, title, inner) {
    const name = titleText(title);
    return `<svg xmlns="http://www.w3.org/2000/svg" data-figural-diagram="1" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${name}"><title>${name}</title><rect width="${w}" height="${h}" rx="8" fill="#fff"/><g fill="none" stroke="${navy}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  }
  const box = (x, y, w, h, highlight = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${highlight ? fill : '#fff'}" stroke="${highlight ? green : line}"/>`;
  const label = (x, y, value) =>
    `<text x="${x}" y="${y}" fill="${navy}" stroke="none" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-size="15" font-weight="650">${value}</text>`;
  const arrow = (x, y, angle) => `<path d="M0 12V-12 M-6-6 0-12 6-6" transform="translate(${x} ${y}) rotate(${angle})"/>`;
  const dot = (x, y, solid) => `<circle cx="${x}" cy="${y}" r="4" fill="${solid ? navy : '#fff'}"/>`;

  const panelShapes = {
    circle: '<circle r="8"/>',
    triangle: '<path d="M0-10 9 7H-9Z"/>',
    square: '<rect x="-8" y="-8" width="16" height="16"/>',
    diamond: '<path d="M0-10 9 0 0 10-9 0Z"/>',
    star: '<path d="M0-10 3-3 10-3 5 2 6 9 0 5-6 9-5 2-10-3-3-3Z"/>'
  };
  const directions = ['up', 'up-right', 'right', 'down-right', 'down', 'down-left', 'left', 'up-left'];
  const directionNames = ['atas', 'kanan atas', 'kanan', 'kanan bawah', 'bawah', 'kiri bawah', 'kiri', 'kiri atas'];
  const shapeNames = { circle: 'lingkaran', triangle: 'segitiga', square: 'persegi', diamond: 'wajik', star: 'bintang' };

  function panelMark(mark, x, y) {
    if (mark === 'point' || mark === 'hollow-point') return dot(x, y, mark === 'point');
    const direction = directions.indexOf(mark);
    if (direction >= 0) return arrow(x, y, direction * 45);
    const shape = mark.replace(/^solid-/, '');
    return `<g transform="translate(${x} ${y})" fill="${mark === shape ? '#fff' : navy}">${panelShapes[shape]}</g>`;
  }

  function describePanel(panel) {
    if (!panel) return 'panel kosong';
    if (panel === 'next') return 'menjadi';
    return panel.split(' ').map(mark => {
      if (mark === 'point') return 'titik penuh';
      if (mark === 'hollow-point') return 'titik kosong';
      const direction = directions.indexOf(mark);
      if (direction >= 0) return 'panah ke ' + directionNames[direction];
      const shape = mark.replace(/^solid-/, '');
      return shapeNames[shape] + (mark === shape ? ' kosong' : ' penuh');
    }).join(', ');
  }

  function panelDiagram(rows) {
    const width = 84, gap = 6, height = 46;
    const rowWidth = row => row.reduce((sum, panel) => sum + (panel === 'next' ? 26 : width) + gap, gap);
    const title = rows.map(row => row.map(describePanel).join(' | ')).join('. Baris berikutnya: ');
    const body = rows.map((row, rowIndex) => {
      const y = gap + rowIndex * (height + gap);
      let x = gap;
      return row.map(panel => {
        if (panel === 'next') {
          const connector = arrow(x + 13, y + height / 2, 90);
          x += 26 + gap;
          return connector;
        }
        const panelX = x;
        x += width + gap;
        const marks = panel ? panel.split(' ') : [];
        return box(panelX, y, width, height) + (marks.length
          ? marks.map((mark, index) => panelMark(mark, panelX + width * (index + 1) / (marks.length + 1), y + height / 2)).join('')
          : label(panelX + width / 2, y + height / 2, '?'));
      }).join('');
    }).join('');
    const panel = diagram(Math.max(...rows.map(rowWidth)), gap + rows.length * (height + gap), title, body);
    hintFigures.add(panel);
    return panel;
  }

  const panelChoice = panel => 'IMG:' + panelDiagram([[panel]]);

  function card(x, y, angle, marker, options = {}) {
    const mx = options.dotSide === 'left' ? x + 10 : x + 38;
    return box(x, y, 48, 48, options.highlight) +
      (angle == null ? label(x + 24, y + 24, '?') : arrow(x + 24, y + 20, angle) + (marker == null ? '' : dot(mx, y + 37, marker)));
  }
  const choice = (title, angle, mark, side) =>
    diagram(60, 60, title, card(6, 6, angle, mark, { dotSide: side }));
  const serial = (title, states) => diagram(246, 64, title, states.map(([angle, mark], i) =>
    card(6 + 62 * i, 8, angle, mark, { highlight: i === states.length - 1 })).join(''));

  function net(title, names, highlighted = []) {
    const coords = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]];
    return diagram(210, 158, title, coords.map(([col, row], i) => {
      const x = 9 + col * 48, y = 7 + row * 48;
      return box(x, y, 48, 48, highlighted.includes(names[i])) + label(x + 24, y + 24, names[i]);
    }).join(''));
  }

  function reflection(title, left, right) {
    return diagram(166, 72, title, card(8, 12, left, true, { dotSide: 'left' }) +
      `<path d="M83 7V65" stroke="${line}" stroke-dasharray="4 5"/>` +
      card(110, 12, right, right == null ? null : true, { highlight: right != null }));
  }

  function glyph(type, x, y) {
    if (type === 'circle') return `<circle cx="${x}" cy="${y}" r="5" fill="${navy}"/>`;
    const paths = { triangle: 'M0-6 6 5H-6Z', square: 'M-5-5H5V5H-5Z', star: 'M0-7 2-2 7-2 3 1 4 6 0 3-4 6-3 1-7-2-2-2Z' };
    return `<path d="${paths[type]}" transform="translate(${x} ${y})" fill="${type === 'star' ? fill : '#fff'}"/>`;
  }

  function shapes(items, x, y, width) {
    return items == null ? label(x + width / 2, y, '?') :
      items.map((item, i) => glyph(item, x + width / (items.length + 1) * (i + 1), y)).join('');
  }

  function matrix(title, rows) {
    return diagram(286, 10 + 49 * rows.length, title, rows.map((cells, row) =>
      cells.map((items, col) => {
        const x = 5 + 94 * col, y = 6 + 49 * row;
        return box(x, y, 86, 42, col === 2 && items != null) + shapes(items, x, y + 21, 86);
      }).join('')).join(''));
  }

  const shapeChoice = (title, items) => diagram(102, 56, title, box(4, 5, 94, 46) + shapes(items, 4, 28, 94));

  function analogy(title, rows) {
    return diagram(156, 132, title, rows.map((cells, row) =>
      cells.map(([angle, mark], col) => card(12 + 84 * col, 11 + 62 * row, angle, mark,
        { highlight: col === 1 && angle != null })).join('') +
      `<path d="M66 ${35 + 62 * row}h22m-6-5 6 5-6 5" stroke="${green}"/>`).join(''));
  }

  const cube = diagram(186, 155, 'Kubus terlipat. Muka A di depan, C di atas, E di kanan.',
    `<path d="M31 53 91 24l65 26-60 31Z" fill="${fill}"/><path d="M31 53v65l65 25V81Z" fill="#fff"/><path d="M96 81l60-31v63l-60 30Z" fill="#cfe4d3"/>` +
    label(91, 52, 'C') + label(63, 96, 'A') + label(130, 99, 'E'));

  const letters = ['B', 'A', 'E', 'D', 'C', 'F'];
  const netPrompt = net('Jaring kubus. Baris tengah B, A, E, D. C di atas A dan F di bawah A.', letters);
  const circle = 'circle', triangle = 'triangle', square = 'square', star = 'star';
  const firstRow = [[circle, triangle], [triangle, square], [circle, square]];
  const secondRow = [[circle, star], [star, square], [circle, square]];
  const latinRows = [
    ['circle', 'triangle', 'square'],
    ['triangle', 'square', 'circle'],
    ['square', 'circle', 'triangle']
  ];
  const colors = { merah: '#b91c1c', biru: '#1d4ed8', hijau: '#15803d' };
  const colorRows = [
    ['triangle merah', 'circle biru', 'square hijau'],
    ['circle hijau', 'square merah', 'triangle biru'],
    ['square biru', 'triangle hijau', 'circle merah']
  ];

  function colorMatrix() {
    return diagram(222, 152, 'Bentuk dan warna masing-masing muncul sekali di setiap baris dan kolom. Sel kanan bawah berisi lingkaran merah.',
      colorRows.flatMap((row, r) => row.map((cell, c) => {
        const [shape, color] = cell.split(' ');
        const x = 6 + c * 72, y = 6 + r * 48;
        return box(x, y, 66, 42) +
          `<g transform="translate(${x + 33} ${y + 21})" fill="${colors[color]}" stroke="none">${panelShapes[shape]}</g>`;
      })).join(''));
  }

  const dots = count => Array(count).fill('point').join(' ');
  function sideCountExample() {
    return diagram(222, 60, 'Persegi, segi lima, lalu segi enam.', [4, 5, 6].map((sides, index) => {
      const x = index * 72 + 6;
      const points = Array.from({ length: sides }, (_, vertex) => {
        const angle = vertex * 2 * Math.PI / sides - Math.PI / 2 + (sides === 4 ? Math.PI / 4 : 0);
        return `${x + 33 + 16 * Math.cos(angle)},${30 + 16 * Math.sin(angle)}`;
      }).join(' ');
      return box(x, 6, 66, 48) + `<polygon points="${points}"/>`;
    }).join(''));
  }

  const quadrant = diagram(240, 64, 'Titik bergerak dari kiri atas, kanan atas, kanan bawah, lalu kiri bawah.',
    [[16, 18], [40, 18], [40, 42], [16, 42]].map(([u,v], i) => {
      const x = 4 + i * 59;
      return box(x, 6, 56, 50, i === 3) +
        `<path d="M${x + 28} 7v48 M${x + 1} 31h54" stroke="${line}"/>` + dot(x + u, v, i % 2 === 0);
    }).join(''));

  const lessons = {
    serial: {
      example: serial('Empat panel: panah atas, kanan, bawah, kiri. Titik penuh tetap.', [[0, true], [90, true], [180, true], [270, true]]),
      prompt: serial('Tiga panel diketahui: panah atas dengan titik kosong, kanan dengan titik penuh, bawah dengan titik kosong. Panel keempat kosong.', [[0, false], [90, true], [180, false], [null, null]]),
      options: [choice('Panah kiri, titik penuh', 270, true), choice('Panah kiri, titik kosong', 270, false), choice('Panah atas, titik penuh', 0, true)],
      hint: 'Lacak putaran panah dan isi titik secara terpisah. Di contoh ini arah bergeser seperempat putaran searah jarum jam, sementara titik tetap penuh.'
    },
    net: {
      example: net('Jaring dadu. Baris tengah 2, 1, 5, 6. Angka 3 di atas 1 dan 4 di bawah 1. Muka 1 dan 6 disorot.', ['2', '1', '5', '6', '3', '4'], ['1', '6']),
      prompt: netPrompt,
      hint: 'Gunakan muka 1 sebagai jangkar. Ketika empat kotak pada baris tengah dilipat, muka 6 yang berjarak dua kotak dari 1 menghadap ke arah sebaliknya.'
    },
    mirror: {
      example: reflection('Di kiri sumbu, panah serong kanan bawah dengan titik kiri bawah. Di kanan sumbu, panah serong kiri bawah dengan titik kanan bawah.', 135, 225),
      prompt: reflection('Di kiri sumbu vertikal ada panah serong kanan atas dan titik kiri bawah. Panel di kanan sumbu masih kosong.', 45, null),
      options: [choice('Panah kiri atas, titik kanan bawah', 315, true), choice('Panah kanan bawah, titik kanan bawah', 135, true), choice('Panah kiri bawah, titik kiri bawah', 225, true, 'left')],
      hint: 'Bandingkan fitur di kiri dan kanan sumbu. Pada cermin vertikal, kanan–kiri bertukar, sementara atas–bawah tetap.'
    },
    matrix: {
      example: matrix('Satu baris contoh: lingkaran dan segitiga, bertemu segitiga dan persegi. Hasilnya lingkaran dan persegi.', [firstRow]),
      prompt: matrix('Matriks tiga kali tiga. Dua baris pertama menunjukkan bentuk ganda hilang. Baris terakhir memuat lingkaran, persegi, segitiga di kiri dan persegi, segitiga, bintang di tengah. Sel kanan bawah kosong.', [
        firstRow, secondRow, [[circle, square, triangle], [square, triangle, star], null]
      ]),
      options: [shapeChoice('Lingkaran dan bintang', [circle, star]), shapeChoice('Persegi dan segitiga', [square, triangle]), shapeChoice('Lingkaran, persegi, segitiga, dan bintang', [circle, square, triangle, star])],
      hint: 'Di baris contoh, segitiga ada di kedua kotak awal dan hilang dari hasil. Lingkaran dan persegi masing-masing muncul sekali sehingga tetap ada.'
    },
    analogy: {
      example: analogy('Panah atas dengan titik kosong menjadi panah kanan dengan titik penuh.', [[[0, false], [90, true]]]),
      prompt: analogy('Baris contoh: panah kanan bertitik penuh menjadi panah bawah bertitik kosong. Di baris kedua, panah kiri bertitik kosong dan kotak hasil masih kosong.', [
        [[90, true], [180, false]], [[270, false], [null, null]]
      ]),
      options: [choice('Panah atas, titik penuh', 0, true), choice('Panah atas, titik kosong', 0, false), choice('Panah bawah, titik penuh', 180, true)],
      hint: 'Tarik aturan dari pasangan pertama. Panah diputar seperempat putaran searah jarum jam dan isi titik dibalik.'
    },
    spatial: {
      example: cube,
      prompt: netPrompt,
      hint: 'Tiga muka yang bertemu di satu sudut harus saling bertetangga. Jika dua muka berhadapan, ketiganya tidak bisa bertemu pada sudut yang sama.'
    },
    'two-tracks': {
      example: serial('Tiga panel: panah kiri bertitik penuh, panah atas bertitik kosong, panah kanan bertitik penuh. Panel keempat berpanah bawah dengan titik kosong.', [[270,true],[0,false],[90,true],[180,false]]),
      hint: 'Buat satu baris catatan tiap unsur. Pada contoh ini panah berputar 90° per panel, sementara isi titik berganti penuh dan kosong. Panel keempat menggabungkan panah bawah dan titik kosong.'
    },
    quadrant: {
      example: quadrant,
      hint: 'Beri nomor empat kotak searah jarum jam. Pada contoh ini posisi maju satu kotak sementara isi berganti penuh dan kosong. Panel keempat jatuh di kiri bawah dengan isi kosong. Lacak tiap penanda pada soal dengan daftar terpisah.'
    },
    latin: {
      example: panelDiagram(latinRows),
      hint: 'Periksa baris dan kolom yang melewati kotak kosong. Pada contoh, baris bawah sudah memuat persegi dan lingkaran. Kolom terakhir juga kehilangan segitiga. Jadi keduanya mengarah pada segitiga.'
    },
    'latin-color': {
      example: colorMatrix(),
      hint: 'Baris bawah dan kolom kanan masing-masing masih memerlukan lingkaran dan merah. Kedua atribut diperiksa sendiri, sehingga sel terakhir berisi lingkaran merah.'
    },
    'rotate-count': {
      example: panelDiagram([['left ' + dots(1), 'up ' + dots(2), 'right ' + dots(3)]]),
      hint: 'Dalam deret contoh, rotasi tiap tahap 90° searah jarum jam dan titik bertambah satu. Panel berikutnya panah bawah dan empat titik. Catat perubahan arah dan jumlah di dua baris.'
    },
    'inner-outer': {
      example: diagram(186, 65, 'Persegi luar dan lingkaran dalam bertukar menjadi lingkaran luar dan persegi dalam.',
        '<rect x="10" y="10" width="42" height="42" fill="#d9e8db"/><circle cx="31" cy="31" r="7" fill="white"/>' +
        '<path d="M66 31h40m-6-5 6 5-6 5"/><circle cx="145" cy="31" r="22" fill="white"/>' +
        '<rect x="139" y="25" width="12" height="12" fill="#d9e8db"/>'),
      hint: 'Persegi tetap berwarna hijau muda meski pindah ke dalam. Lingkaran tetap putih meski menjadi bangun luar. Tukar posisi sesuai demonstrasi dan lacak warna pada objek masing-masing.'
    },
    'add-sides': {
      example: sideCountExample(),
      hint: 'Hitung sisi pada tiap gambar. Bila urutannya 4, 5, 6, aturan tambah satu memberi 7 sisi pada panel berikutnya.'
    },
    'split-shape': {
      example: diagram(178, 65, 'Belah persegi tegak lurus menjadi dua persegi panjang.',
        '<rect x="12" y="11" width="40" height="40"/><path d="M32 11v40" stroke-dasharray="3 4"/>' +
        '<path d="M63 31h42m-6-5 6 5-6 5"/><rect x="121" y="11" width="20" height="40"/><rect x="146" y="11" width="20" height="40"/>'),
      hint: 'Tandai arah belahan vertikal, bentuk dua potongan, dan cara keduanya digeser. Pindahkan aturan belah yang sama pada bentuk baru.'
    },
    'separate-sides': {
      example: diagram(192, 60, 'Tiga sisi segitiga menjadi tiga ruas sejajar.',
        box(6, 6, 68, 48) + panelMark('triangle', 40, 30) + arrow(96, 30, 90) +
        box(118, 6, 68, 48) + '<path d="M140 20h24m-24 10h24m-24 10h24"/>'),
      hint: 'Bangun hanya diuraikan menjadi sisinya. Segitiga memberi tiga ruas. Angka di hasil mengikuti jumlah sisi, sedangkan orientasi ruas mengikuti contoh.'
    },
    'remove-cover': {
      example: diagram(192, 108, 'Hapus bingkai bagian dalam, lalu gandakan isi.',
        ['solid-circle', 'diamond'].map((shape, i) => {
          const y = 30 + i * 48;
          return box(6, y - 21, 68, 42) + box(26, y - 14, 28, 28) + panelMark(shape, 40, y) +
            arrow(96, y, 90) + box(118, y - 21, 68, 42) + panelMark(shape, 140, y) + panelMark(shape, 164, y);
        }).join('')),
      hint: 'Pada setiap pasangan, bingkai hilang dan isi muncul dua kali. Pertahankan bentuk, warna dan arah isi sebelum menggandakannya.'
    },
    count: {
      example: panelDiagram([[1, 2, 3], [2, 3, 5], [3, 1, 4]].map(row => row.map(dots))),
      hint: 'Tulis jumlah titik tiap sel. Pada dua baris penuh, jumlah sel ketiga adalah penjumlahan dua sel awal. Maka pada baris bawah 3 + 1 = 4 titik. Periksa bentuk dan warna secara terpisah.'
    },
    'polygon-dot': {
      example: panelDiagram([['triangle', 'next', dots(3)], ['square', 'next', dots(4)]]),
      hint: 'Hitung banyak sisi dan titik pada pasangan lengkap. Jika poligon berubah menjadi titik sebanyak sisinya, terapkan hitungan yang sama pada poligon berikutnya. Catat perubahan warna atau posisi secara terpisah.'
    },
    'polygon-step': {
      example: diagram(183, 70, 'Segitiga dengan dua titik dan panah ke atas menjadi persegi dengan tiga titik dan panah ke kanan.',
        '<path d="M30 22 51 60H9Z M131 23h40v40h-40Z"/>' +
        dot(25, 50, true) + dot(35, 50, true) + dot(141, 52, true) + dot(150, 43, true) + dot(159, 34, true) +
        arrow(30, 12, 0) + arrow(151, 12, 90) + '<path d="M69 42h42m-6-5 6 5-6 5"/>'),
      hint: 'Contohnya segitiga berisi dua titik. Tambah satu sisi menjadi segi empat dan tambah satu titik menjadi tiga. Setelah seperempat putaran searah jarum jam, penanda yang semula ke atas menghadap ke kanan. Kerjakan hitungan sisi, titik, lalu arah satu per satu.'
    },
    'mirror-y': {
      example: analogy('Bayangan terhadap sumbu mendatar. Arah kanan atas menjadi kanan bawah.', [[[45,null],[135,null]]]),
      hint: 'Pada pencerminan terhadap sumbu mendatar, atas–bawah bertukar dan kiri–kanan tetap. Lihat posisi titik dan arah panah, kemudian uji apakah isian warnanya ikut berganti.'
    },
    rotate: {
      example: analogy('Pada muka persegi, panah kiri menjadi panah atas saat diputar seperempat putaran searah jarum jam.', [[[270, null], [0, null]]]),
      prompt: diagram(100, 96, 'Muka persegi dengan panah mengarah ke atas.', box(9, 7, 82, 82) + arrow(50, 48, 0)),
      options: [choice('Panah kanan', 90, null), choice('Panah kiri', 270, null), choice('Panah bawah', 180, null)],
      hint: 'Bayangkan mengikuti arah angka jam pada putaran: dari kiri ke atas, lalu ke kanan, lalu ke bawah untuk masing-masing seperempat putaran searah jarum jam.'
    }
  };

  function hintFor(q) {
    const tags = [q.fam, q.sub].filter(Boolean).join(' ');
    const prompt = q.q || '';
    const visualTopic = /figural|serial gambar|matriks gambar|rotasi|refleksi|bayangan cermin|jaring.?jaring kubus/i.test(tags) ||
      Boolean((q.img || q.svg) && /panel|matriks|gambar|panah/i.test(prompt));
    const visualPrompt = /analogi gambar|pola gambar|putar gambar|bayangan cermin|jaring.?jaring kubus|matriks gambar|matriks latin square|matriks 3[×x]3.*(?:xor|bentuk|isian)|kisi 2[×x]2/i.test(prompt);
    if (!visualTopic && !visualPrompt) return null;
    const explanation = q.explanation || '';
    const match = text => {
      if (/jaring|kubus|dadu/i.test(text)) return ['Lipat dari satu muka jangkar', lessons.net];
      if (/matriks|xor|tumpang.tindih/i.test(text)) return ['Uji aturan dari baris yang sudah lengkap', lessons.matrix];
      if (/cermin|refleksi|bayangan/i.test(text)) return ['Periksa sisi yang bertukar pada cermin', lessons.mirror];
      if (/analogi/i.test(text)) return ['Terapkan aturan pasangan pertama', lessons.analogy];
      if (/rotasi|putar/i.test(text)) return ['Lacak satu penanda saat diputar', lessons.rotate];
      return null;
    };
    const supported = [
      [/tiap baris dan kolom memuat tiga bentuk berbeda dan tiga warna berbeda/i, 'Cari bentuk dan warna yang belum muncul', lessons['latin-color']],
      [/pertukaran posisi.{0,42}luar.dalam|bangun luar dan dalam|luar.{0,30}dalam.{0,40}(?:bertukar|menjadi)/i, 'Tukar posisi bentuk luar dan dalam', lessons['inner-outer']],
      [/jumlah sisi bertambah 1 pada tiap langkah/i, 'Hitung sisi pada setiap panel', lessons['add-sides']],
      [/jumlah (?:bola|titik).{0,90}(?:bertambah|meningkat)/i, 'Lacak putaran dan pertambahan jumlah secara terpisah', lessons['rotate-count']],
      [/dibelah vertikal.{0,50}(?:potongan|setengah|bagian)/i, 'Uji arah belah dan posisi potongan', lessons['split-shape']],
      [/berubah menjadi lingkaran berisi [34567] titik/i, 'Ubah jumlah sisi menjadi jumlah titik', lessons['polygon-dot']],
      [/diurai menjadi.{0,35}ruas garis/i, 'Cocokkan jumlah ruas dengan sisi bangun', lessons['separate-sides']],
      [/pembungkus dihilangkan|bingkai.{0,30}dihilangkan.{0,40}digandakan/i, 'Pisahkan aturan bingkai dan isi', lessons['remove-cover']]
    ].find(([re]) => re.test(explanation));
    const moreExact = [
      [/konversi bangun.*titik/i, 'Cari hubungan jumlah sisi dan titik', lessons['polygon-dot']],
      [/menambah satu sisi dan satu titik/i, 'Lacak sisi, titik, dan arah secara terpisah', lessons['polygon-step']],
      [/pencerminan mendatar|sumbu mendatar|sumbu horizontal/i, 'Tukar atas dan bawah terhadap sumbu mendatar', lessons['mirror-y']],
      [/jumlah titik.{0,56}(?:setiap baris|matriks)|matriks.{0,100}jumlah titik/i, 'Hitung titik dan uji aturan pada dua baris', lessons.count],
      [/latin square|setiap baris memuat 3 bentuk|setiap baris dan kolom.*(?:sekali|berbeda)/i, 'Cari unsur yang hilang di baris dan kolom', lessons.latin],
      [/kisi 2[×x]2|perpindahan lingkaran|posisi penanda/i, 'Beri nomor posisi untuk tiap penanda', lessons.quadrant],
      [/operasi elemen kolom|xor|simetris berbeda/i, 'Uji aturan tumpang tindih pada baris lengkap', lessons.matrix],
      [/warna isi persis|pertukaran posisi bangun|pasangan pertama.*perubahan warna/i, 'Lacak perubahan bentuk dan isi sebagai dua aturan', lessons.analogy],
      [/deret gambar.*(?:warna|poligon)|rotasi panah pusat|rotasi bingkai|serial tiga atribut|serial gerak/i, 'Catat arah, jumlah dan warna pada baris terpisah', lessons['two-tracks']]
    ].find(([re]) => re.test(prompt)) || (!match(prompt) && [
      [/serial tiga atribut|serial gerak/i, 'Catat arah, jumlah dan warna pada baris terpisah', lessons['two-tracks']]
    ].find(([re]) => re.test(tags)));
    const exact = moreExact || supported;
    const [rule, visual] = exact ? exact.slice(1) : match(prompt) || match(tags) || ['Lacak satu fitur pada tiap panel', lessons.serial];
    return { rule, example: visual.hint, figure: visual.example, steps: [], kind: 'figural-' + Object.keys(lessons).find(key => lessons[key] === visual) };
  }
  function referenceFor(title) {
    if (/jaring|kubus|dadu|spasial/i.test(title)) return lessons.net.example;
    if (/matriks/i.test(title)) return lessons.matrix.example;
    if (/refleksi|cermin|kiralitas/i.test(title)) return lessons.mirror.example;
    if (/rotasi|putar|transformasi/i.test(title)) return lessons.rotate.example;
    if (/figural.*analogi|analogi.*figural/i.test(title)) return lessons.analogy.example;
    return /figural|soal gambar/i.test(title) ? lessons.serial.example : '';
  }
  Object.values(lessons).forEach(visual => hintFigures.add(visual.example));
  function patternBoard(title, rows, paired = false) {
    const size = 54;
    const space = paired ? 22 : 6;
    const pitch = size + space;
    const columns = Math.max(...rows.map(row => row.length));
    const board = diagram(12 + columns * pitch - space, 10 + rows.length * 60, title,
      rows.map((row, i) => row.map((cell, j) => {
        const x = 6 + j * pitch, y = 5 + i * 60;
        const frame = box(x, y, size, size, cell?.shade);
        if (cell === null) return frame + label(x + 27, y + 27, '?');
        const corners = [[8,8], [46,8], [46,46], [8,46]];
        const marker = Number.isInteger(cell.corner) ? dot(x + corners[cell.corner][0], y + corners[cell.corner][1], true) : '';
        const direction = Number.isInteger(cell.angle) ? arrow(x + 27, y + 24, cell.angle) : '';
        const cluster = cell.items ? shapes(cell.items, x + 3, y + 27, 48) : '';
        const points = Array.from({ length: cell.count || 0 }, (_, k) => dot(x + 14 + 13 * (k % 3), y + (direction ? 43 : 20 + 14 * Math.floor(k / 3)), true)).join('');
        const bridge = paired && j === 0 ? `<path d="M${x+56} ${y+27}h16m-5-4 5 4-5 4" stroke="${green}"/>` : '';
        return frame + marker + direction + cluster + points + bridge;
      }).join('')).join(''));
    hintFigures.add(board);
    return board;
  }
  function gridDiagram(title, columns, rows, cells, folds = []) {
    const size = Math.min(32, Math.floor(300 / Math.max(columns, rows)));
    const width = columns * size, height = rows * size;
    const squares = cells.map(({ col, row, caption, marked, shade }) => {
      const x = col * size + 4, y = row * size + 4;
      const shape = box(x, y, size, size, shade);
      if (marked) return shape + dot(x + size / 2, y + size / 2, true);
      return caption ? shape + label(x + size / 2, y + size / 2, titleText(String(caption))) : shape;
    }).join('');
    const axes = folds.map(([direction, index]) => {
      const pos = 4 + index * size;
      const points = direction === 'x' ? `M${pos} 4v${height}` : `M4 ${pos}h${width}`;
      return `<path d="${points}" stroke="${green}" stroke-dasharray="4 3"/>`;
    }).join('');
    const grid = diagram(width + 8, height + 8, title, squares + axes);
    hintFigures.add(grid);
    return grid;
  }
  const trustedHintFigure = figure => hintFigures.has(figure) ? figure : undefined;
  window.TiuFigural = { lessons, hintFor, referenceFor, trustedHintFigure, patternBoard, panelDiagram, panelChoice, gridDiagram };
})();
