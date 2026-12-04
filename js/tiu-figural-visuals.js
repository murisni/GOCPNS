/* Geometry for the worked examples and their independent practice diagrams. */
(function () {
  const navy = '#263a31';
  const green = '#36634b';
  const line = '#82958a';
  const fill = '#e6f1e8';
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
    const visualTopic = /figural|serial gambar|matriks gambar|rotasi|refleksi|bayangan cermin|jaring.?jaring kubus/i.test(tags);
    const visualPrompt = /pola gambar|putar gambar|bayangan cermin|jaring.?jaring kubus|matriks gambar/i.test(prompt);
    if (!visualTopic && !visualPrompt) return null;
    const match = text => {
      if (/jaring|kubus|dadu/i.test(text)) return ['Lipat dari satu muka jangkar', lessons.net];
      if (/matriks|xor|tumpang.tindih/i.test(text)) return ['Uji aturan dari baris yang sudah lengkap', lessons.matrix];
      if (/cermin|refleksi|bayangan/i.test(text)) return ['Periksa sisi yang bertukar pada cermin', lessons.mirror];
      if (/analogi/i.test(text)) return ['Terapkan aturan pasangan pertama', lessons.analogy];
      if (/rotasi|putar/i.test(text)) return ['Lacak satu penanda saat diputar', lessons.rotate];
      return null;
    };
    const [rule, visual] = match(prompt) || match(tags) || ['Lacak satu fitur pada tiap panel', lessons.serial];
    return { rule, example: visual.hint, figure: visual.example, steps: [] };
  }
  function referenceFor(title) {
    if (/jaring|kubus|dadu|spasial/i.test(title)) return lessons.net.example;
    if (/matriks/i.test(title)) return lessons.matrix.example;
    if (/refleksi|cermin|kiralitas/i.test(title)) return lessons.mirror.example;
    if (/rotasi|putar|transformasi/i.test(title)) return lessons.rotate.example;
    if (/figural.*analogi|analogi.*figural/i.test(title)) return lessons.analogy.example;
    return /figural|soal gambar/i.test(title) ? lessons.serial.example : '';
  }
  const hintFigures = new Set(Object.values(lessons).map(visual => visual.example));
  const trustedHintFigure = figure => hintFigures.has(figure) ? figure : undefined;
  window.TiuFigural = { lessons, hintFor, referenceFor, trustedHintFigure };
})();
