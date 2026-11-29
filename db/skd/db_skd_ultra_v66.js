/* ==========================================================================
   BANK SOAL SKD ULTRA-HOTS v66 (36 SOAL BARU: 18 TIU SULIT + 18 TKP WACANA PANJANG)
   Standar KepmenPANRB No. 321 Tahun 2024 & FR CAT BKN Terbaru:
   - 18 TIU HOTS (SKD-TIU-X6601..X6618):
     * 6 Analitis Urutan & Penempatan Bersyarat Berlapis
     * 6 Perbandingan Kuantitatif Domain Aljabar & Logika 3-Premis / De Morgan
     * 6 Figural SVG Presisi (Jaring Kubus 2x, Matriks XOR/Operasi 2x, Serial & Refleksi 2x)
   - 18 TKP HOTS Wacana Panjang (SKD-TKP-X6601..X6618):
     * 6 Aspek BerAKHLAK (3 soal/aspek), skenario 500–850 karakter, opsi seimbang.
   ========================================================================== */
(function () {
  if (typeof window.registerCPNSQuestions !== 'function') return;

  const mkMc = (bucket, cat, items) => items.map(([sub, fam, id, q, options, ans, trick, explanation, img]) => ({
    id,
    examType: bucket,
    category: cat,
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

  /* ==================== SVG BUILDERS UNTUK 6 FIGURAL ULTRA-HOTS v66 ==================== */
  const wrapSvg = (vb, w, h, body) =>
    `<svg class="q-svg" viewBox="${vb}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border:1px solid #cbd5e1;border-radius:10px">${body}</svg>`;
  const optSvg = (inner) =>
    'IMG:' + `<svg viewBox="0 0 70 70" width="70" height="70" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // X6613: Jaring Kubus Huruf + Panah Sisi (Cross T-net: 4 vertical [col=1, rows=0..3], left [col=0, row=1], right [col=2, row=1])
  // Net squares (size 26):
  //   col1,row0 (TOP): Segitiga Merah menunjuk ATAS (y-) -> Saat lipat ke depan? Mari pakai tata standar:
  //   TOP (col1,row0) -> saat dilipat menjadi atap; FRONT (col1,row1) -> depan; BOTTOM (col1,row2); BACK (col1,row3); LEFT (col0,row1); RIGHT (col2,row1).
  //   Cek arah vektor lipat keluar:
  //   TOP punya panah mengarah KE BAWAH (menuju tepi bersinggungan dgn FRONT)! Saat dilipat jadi TOP, tepi bersama dgn FRONT adalah sisi DEPAN-BAWAH TOP => panah di TOP mengarah ke tepi FRONT (kiri-bawah pada proyeksi isometrik depan-kanan)!
  //   FRONT memiliki Lingkaran Biru berpusat plus garis vertikal hitam menyentuh sisi KANAN (menempel RIGHT).
  //   RIGHT (col2,row1) memiliki panah Hijau menunjuk ke ATAS (sejajar tepi menempel TOP). Saat dilipat menjadi sisi RIGHT, panah hijau menunjuk ke tepi TOP!
  const netSq = (x, y, fill, inner) => `<rect x="${x}" y="${y}" width="26" height="26" fill="${fill}" stroke="#1e293b" stroke-width="1.4"/>${inner}`;
  const SVG_X6613 = wrapSvg('0 0 180 120', 180, 120,
    netSq(77, 6, '#fff1f2', '<line x1="90" y1="12" x2="90" y2="26" stroke="#dc2626" stroke-width="2.2"/><polygon points="90,28 86,22 94,22" fill="#dc2626"/><text x="90" y="13" text-anchor="middle" font-size="6.5" font-weight="700" fill="#991b1b">T</text>') // TOP -> menunjuk ke tepi FRONT
    + netSq(51, 32, '#f8fafc', '<circle cx="64" cy="45" r="5" fill="#475569"/>') // LEFT = bulatan abu
    + netSq(77, 32, '#ffffff', '<rect x="86" y="40" width="8" height="10" fill="none" stroke="#0284c7" stroke-width="2"/><line x1="99" y1="36" x2="99" y2="54" stroke="#0f172a" stroke-width="2.2"/>') // FRONT = kotak biru + garis kanan (menempel RIGHT)
    + netSq(103, 32, '#ecfdf5', '<line x1="116" y1="52" x2="116" y2="38" stroke="#059669" stroke-width="2.2"/><polygon points="116,36 112,42 120,42" fill="#059669"/>') // RIGHT -> menunjuk ke ATAS (tepi TOP)
    + netSq(77, 58, '#f1f5f9', '<polygon points="90,64 96,76 84,76" fill="#7c3aed"/>') // BOTTOM = segitiga ungu
    + netSq(77, 84, '#f8fafc', '<line x1="84" y1="91" x2="96" y2="103" stroke="#64748b" stroke-width="2"/><line x1="96" y1="91" x2="84" y2="103" stroke="#64748b" stroke-width="2"/>') // BACK = X
  );
  const cubeIso = (tIn, fIn, rIn) =>
    '<polygon points="35,8 57,21 35,34 13,21" fill="#fff1f2" stroke="#1e293b" stroke-width="1.5"/>'
    + '<polygon points="13,21 35,34 35,60 13,47" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>'
    + '<polygon points="35,34 57,21 57,47 35,60" fill="#ecfdf5" stroke="#1e293b" stroke-width="1.5"/>'
    + tIn + fIn + rIn;
  const isoArr = (x1, y1, x2, y2, px1, py1, px2, py2, col) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/><polygon points="${x2},${y2} ${px1},${py1} ${px2},${py2}" fill="${col}"/>`;
  // Pada kubus 3D (TOP di atas, FRONT kiri-bawah, RIGHT kanan-bawah):
  // - Panah merah TOP menunjuk tepi FRONT (sisi kiri-bawah TOP): dari (40,17) ke (26,25)
  const T_TO_FRONT = isoArr(41, 17, 26, 25, 32, 26, 29, 20, '#dc2626');
  const T_AWAY_FRONT = isoArr(26, 25, 41, 17, 35, 16, 38, 22, '#dc2626'); // salah arah (ke BACK)
  // - Kotak biru di FRONT + garis hitam di tepi kanan FRONT (x=32, y=35..53)
  const F_BOX_R = '<rect x="19" y="34" width="8" height="11" transform="skewY(30)" fill="none" stroke="#0284c7" stroke-width="1.8"/><line x1="32" y1="35" x2="32" y2="54" stroke="#0f172a" stroke-width="2.2"/>';
  const F_BOX_L = '<rect x="19" y="34" width="8" height="11" transform="skewY(30)" fill="none" stroke="#0284c7" stroke-width="1.8"/><line x1="16" y1="26" x2="16" y2="45" stroke="#0f172a" stroke-width="2.2"/>'; // garis salah di sisi LEFT
  // - Panah hijau RIGHT menunjuk tepi TOP (ke ATAS): dari (46,48) ke (46,32)
  const R_UP = isoArr(46, 48, 46, 32, 42, 37, 50, 37, '#059669');
  const R_DOWN = isoArr(46, 32, 46, 48, 42, 43, 50, 43, '#059669'); // salah arah ke bawah
  const R_DOT = '<circle cx="46" cy="40" r="5" fill="#475569"/>'; // sisi LEFT (lawan RIGHT) tak bisa tepat di kanan FRONT!
  const OPT_X6613 = [
    'A. ' + optSvg(cubeIso(T_AWAY_FRONT, F_BOX_R, R_UP)),   // Panah TOP terbalik
    'B. ' + optSvg(cubeIso(T_TO_FRONT, F_BOX_R, R_UP)),     // BENAR! Semua 3 orientasi & sisi bersebelahan pas!
    'C. ' + optSvg(cubeIso(T_TO_FRONT, F_BOX_L, R_UP)),     // Garis hitam di kiri bukan menempel RIGHT
    'D. ' + optSvg(cubeIso(T_TO_FRONT, F_BOX_R, R_DOWN)),   // Panah RIGHT terbalik ke bawah
    'E. ' + optSvg(cubeIso(T_TO_FRONT, F_BOX_R, R_DOT))     // Bulatan abu adalah sisi berlawanan (LEFT)
  ];

  // X6614: Jaring Kubus Z-Zigzag (Langkah 3-3: [c0r0, c1r0], [c1r1, c2r1, c3r1], [c3r2])
  // Lawan sisi pada Z-zigzag:
  //   A(c0,r0) lawan C(c2,r1)? Cek: A=LEFT, B(c1,r0)=TOP, D(c1,r1)=FRONT, E(c2,r1)=RIGHT, F(c3,r1)=BACK, G(c3,r2)=BOTTOM!
  //   Pasangan berhadapan mutlak: LEFT(A) <-> RIGHT(E); TOP(B) <-> BOTTOM(G); FRONT(D) <-> BACK(F)!
  //   Yang bertemu di sudut (FRONT=D, TOP=B, RIGHT=E) jika D=Persegi Padat, B=Silang, E=Lingkaran Cincin, dengan A(Segitiga) != E, G(Wajik) != B, F(Garis 3) != D!
  const fSym = (kind) => {
    if (kind === 'B') return '<line x1="29" y1="16" x2="41" y2="26" stroke="#dc2626" stroke-width="2.2"/><line x1="41" y1="16" x2="29" y2="26" stroke="#dc2626" stroke-width="2.2"/>';
    if (kind === 'D') return '<rect x="19" y="34" width="9" height="9" transform="skewY(30)" fill="#0284c7"/>';
    if (kind === 'E') return '<circle cx="46" cy="40" r="6" fill="none" stroke="#059669" stroke-width="2.2"/>';
    if (kind === 'A') return '<polygon points="46,34 52,46 40,46" fill="#d97706"/>';
    if (kind === 'F') return '<line x1="41" y1="35" x2="51" y2="35" stroke="#0f172a" stroke-width="2"/><line x1="41" y1="40" x2="51" y2="40" stroke="#0f172a" stroke-width="2"/><line x1="41" y1="45" x2="51" y2="45" stroke="#0f172a" stroke-width="2"/>';
    if (kind === 'G') return '<polygon points="35,14 43,21 35,28 27,21" fill="#7c3aed"/>';
    return '';
  };
  const SVG_X6614 = wrapSvg('0 0 180 96', 180, 96,
    netSq(24, 9, '#fffbeb', '<polygon points="37,16 43,28 31,28" fill="#d97706"/>') // A (LEFT) = Segitiga
    + netSq(50, 9, '#fff1f2', '<line x1="57" y1="16" x2="69" y2="28" stroke="#dc2626" stroke-width="2.2"/><line x1="69" y1="16" x2="57" y2="28" stroke="#dc2626" stroke-width="2.2"/>') // B (TOP) = X
    + netSq(50, 35, '#eff6ff', '<rect x="58" y="43" width="10" height="10" fill="#0284c7"/>') // D (FRONT) = Kotak Biru
    + netSq(76, 35, '#ecfdf5', '<circle cx="89" cy="48" r="6.5" fill="none" stroke="#059669" stroke-width="2.2"/>') // E (RIGHT) = Cincin Hijau
    + netSq(102, 35, '#f8fafc', '<line x1="109" y1="43" x2="121" y2="43" stroke="#0f172a" stroke-width="2"/><line x1="109" y1="48" x2="121" y2="48" stroke="#0f172a" stroke-width="2"/><line x1="109" y1="53" x2="121" y2="53" stroke="#0f172a" stroke-width="2"/>') // F (BACK) = 3 Garis
    + netSq(102, 61, '#f5f3ff', '<polygon points="115,67 122,74 115,81 108,74" fill="#7c3aed"/>') // G (BOTTOM) = Wajik Ungu
  );
  const OPT_X6614 = [
    'A. ' + optSvg(cubeIso(fSym('B'), fSym('D'), fSym('A'))), // Salah: A(LEFT) tidak di sebelah kanan FRONT(D) -> dia berseberangan E
    'B. ' + optSvg(cubeIso(fSym('G'), fSym('D'), fSym('E'))), // Salah: G(BOTTOM) tidak di atas FRONT(D) sementara kanan E
    'C. ' + optSvg(cubeIso(fSym('B'), fSym('D'), fSym('F'))), // Salah: F berhadapan D (tak mungkin bertetangga)
    'D. ' + optSvg(cubeIso(fSym('B'), fSym('D'), fSym('E'))), // BENAR: TOP=B(X), FRONT=D(Kotak Biru), RIGHT=E(Cincin Hijau)
    'E. ' + optSvg(cubeIso(fSym('G'), fSym('D'), fSym('F')))  // Salah: F berhadapan D
  ];

  // X6615: Matriks 3x3 Aturan Kolom 3 = (K1 XOR K2) pada grid segmen luar + panah K3 rotasi
  // Lebih bersih & murni: 4 diagonal/sisi segmen (tl-tr, tr-br, br-bl, bl-tl, vert, horiz) -> XOR!
  const segDraw = (mask, dot = 0) => {
    let o = '<rect x="6" y="6" width="58" height="58" rx="6" fill="none" stroke="#cbd5e1" stroke-width="1"/>';
    if (mask & 1) o += '<line x1="35" y1="12" x2="35" y2="58" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>'; // vertikal
    if (mask & 2) o += '<line x1="12" y1="35" x2="58" y2="35" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>'; // horizontal
    if (mask & 4) o += '<line x1="15" y1="15" x2="55" y2="55" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>'; // diag \
    if (mask & 8) o += '<line x1="55" y1="15" x2="15" y2="55" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>'; // diag /
    if (dot) o += '<circle cx="35" cy="35" r="5" fill="#dc2626"/>';
    return o;
  };
  const mGrid = (cells, qMask) => {
    let body = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = 8 + c * 62, y = 8 + r * 62;
        if (r === 2 && c === 2) {
          body += `<rect x="${x}" y="${y}" width="56" height="56" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="${x + 28}" y="${y + 36}" text-anchor="middle" font-size="22" font-weight="bold" fill="#b45309">?</text>`;
        } else {
          const [m, dt] = cells[r][c];
          body += `<rect x="${x}" y="${y}" width="56" height="56" rx="7" fill="#fff" stroke="#334155" stroke-width="1.3"/><g transform="translate(${x - 7},${y - 7}) scale(0.8)">${segDraw(m, dt)}</g>`;
        }
      }
    }
    return wrapSvg('0 0 198 198', 198, 198, body);
  };
  // Baris 1: [5 (1+4), 0] + [6 (2+4), 1] -> XOR = [3 (1+2), 1]
  // Baris 2: [9 (1+8), 1] + [12 (4+8), 1] -> XOR = [5 (1+4), 0]
  // Baris 3: [10 (2+8), 0] + [3 (1+2), 1] -> XOR = 10^3 = 9 (1+8) & dot = 0^1 = 1!
  const SVG_X6615 = mGrid([
    [[5, 0], [6, 1], [3, 1]],
    [[9, 1], [12, 1], [5, 0]],
    [[10, 0], [3, 1], [0, 0]]
  ]);
  const OPT_X6615 = [
    'A. ' + optSvg(segDraw(9, 1)),  // BENAR: vertikal(1) + diag/(8) + titik tengah merah(1)!
    'B. ' + optSvg(segDraw(11, 1)), // masih menyertakan horizontal (2 tidak dicoret!)
    'C. ' + optSvg(segDraw(9, 0)),  // titik tengah hilang
    'D. ' + optSvg(segDraw(5, 1)),  // diag \ bukan diag /
    'E. ' + optSvg(segDraw(15, 0))  // OR gabungan bukan XOR
  ];

  // X6616: Matriks Operasi Penjumlahan Unsur (Jumlah Titik K1 + K2 = K3, dan Warna Berganti Siklus K->M->B / Bentuk)
  // Grid simbol: Lingkaran, Segitiga, Persegi (tiap baris memakai tepat 1 masing-masing!); jumlah batang di dalam = |K1 - K2| + 1, atau K1 + K2:
  // Gunakan aturan Sudoku 3x3 + hitung titik luar:
  // Setiap baris punya 3 bangun: Lingkaran(O), Segitiga(T), Persegi(S). Baris 3 punya O, S -> kurang T!
  // Titik kecil: Baris1: 2 + 3 = 5; Baris2: 1 + 4 = 5; Baris3: 4 + 2 = 6? Lebih tajam: perkalian / selisih / jumlah = 7 semua baris?
  // Misal Baris 1: 1, 2, 3 titik; Baris 2: 4, 2, 6? Atau penjumlahan kolom: K1 + K2 = K3 -> R1(2+1=3), R2(1+3=4), R3(2+2=4)!
  // Warna isian: tiap baris memuat Merah, Biru, Hijau (R3 sudah ada Merah, Hijau -> kurang BIRU)!
  const cellShapeDots = (shp, fill, nDots) => {
    let s = '';
    if (shp === 'O') s = `<circle cx="35" cy="39" r="14" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`;
    else if (shp === 'S') s = `<rect x="21" y="25" width="28" height="28" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`;
    else s = `<polygon points="35,23 50,51 20,51" fill="${fill}" stroke="#0f172a" stroke-width="1.8"/>`;
    let dots = '';
    const startX = 35 - (nDots - 1) * 5;
    for (let i = 0; i < nDots; i++) dots += `<circle cx="${startX + i * 10}" cy="13" r="3" fill="#0f172a"/>`;
    return s + dots;
  };
  const m16Cells = [
    [['O', '#fee2e2', 2], ['T', '#dbeafe', 1], ['S', '#dcfce7', 3]],
    [['T', '#dcfce7', 1], ['S', '#fee2e2', 3], ['O', '#dbeafe', 4]],
    [['S', '#fee2e2', 2], ['O', '#dcfce7', 2], ['T', '#dbeafe', 4]]
  ];
  let b16 = '';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 8 + c * 62, y = 8 + r * 62;
      if (r === 2 && c === 2) {
        b16 += `<rect x="${x}" y="${y}" width="56" height="56" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="${x + 28}" y="${y + 36}" text-anchor="middle" font-size="22" font-weight="bold" fill="#b45309">?</text>`;
      } else {
        const [sh, cl, dn] = m16Cells[r][c];
        b16 += `<rect x="${x}" y="${y}" width="56" height="56" rx="7" fill="#fff" stroke="#334155" stroke-width="1.3"/><g transform="translate(${x},${y}) scale(0.8)">${cellShapeDots(sh, cl, dn)}</g>`;
      }
    }
  }
  const SVG_X6616 = wrapSvg('0 0 198 198', 198, 198, b16);
  const OPT_X6616 = [
    'A. ' + optSvg(cellShapeDots('T', '#fee2e2', 4)), // warna merah ganda di baris 3
    'B. ' + optSvg(cellShapeDots('S', '#dbeafe', 4)), // bangun persegi ganda di baris 3
    'C. ' + optSvg(cellShapeDots('T', '#dbeafe', 3)), // titik hanya 3 (seharusnya 2+2=4)
    'D. ' + optSvg(cellShapeDots('T', '#dbeafe', 4)), // BENAR! Segitiga Biru dengan 4 titik (2+2=4)!
    'E. ' + optSvg(cellShapeDots('O', '#dbeafe', 4))  // lingkaran ganda di baris 3
  ];

  // X6617: Serial Rotasi Berlawanan + Pergeseran Corner 4 Kotak -> Ke-5
  // Unsur: (1) Huruf/Panah L memutar +90 CW (0, 90, 180, 270 -> 0/360)
  //        (2) Bintang oranye pindah CCW antar sudut [TL(0), BL(3), BR(2), TR(1) -> TL(0)] -> atau geser sudut +1 CW di outer square sementara kotak hitam kecil di tepi bergeser ke sisi berhadapan!
  // Lebih variatif: 2 jarum beda arah!
  //   - Jarum panjang Biru berputar +45° CW: 0° -> 45° -> 90° -> 135° -> **180° (bawah)**
  //   - Jarum pendek Merah berputar -90° CCW: 90° (kanan) -> 0° (atas) -> 270° (kiri) -> 180° (bawah) -> **90° (kanan)**
  //   - Batang sudut luar bertambah +1 per langkah: 1, 2, 3, 4 -> **5 batang? atau mod 4 + warna inti berubah setiap 2 langkah (Putih, Putih, Hitam, Hitam -> Putih!)**
  const dualHands = (degB, degR, coreBlack, nTicks) => {
    const bHand = `<g transform="translate(35,35) rotate(${degB})"><line x1="0" y1="0" x2="0" y2="-23" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/><polygon points="0,-27 -4,-20 4,-20" fill="#0284c7"/></g>`;
    const rHand = `<g transform="translate(35,35) rotate(${degR})"><line x1="0" y1="0" x2="0" y2="-13" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-14" r="3.2" fill="#dc2626"/></g>`;
    const core = `<circle cx="35" cy="35" r="5" fill="${coreBlack ? '#0f172a' : '#fff'}" stroke="#0f172a" stroke-width="2"/>`;
    let ticks = '';
    for (let i = 0; i < nTicks; i++) ticks += `<rect x="${12 + i * 7}" y="61" width="4" height="5" fill="#475569"/>`;
    return `<circle cx="35" cy="35" r="28" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>` + bHand + rHand + core + ticks;
  };
  const gS = (inner, dx, dy) => `<g transform="translate(${dx},${dy})">${inner}</g>`;
  const SVG_X6617 = wrapSvg('0 0 380 86', 380, 86,
    `<rect x="6" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(dualHands(0, 90, false, 1), 5, 7)}`
    + `<text x="80" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="86" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(dualHands(45, 0, false, 2), 85, 7)}`
    + `<text x="160" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="166" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(dualHands(90, 270, true, 3), 165, 7)}`
    + `<text x="240" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="246" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(dualHands(135, 180, true, 4), 245, 7)}`
    + `<text x="320" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">→</text>`
    + `<rect x="326" y="8" width="48" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
    + `<text x="350" y="49" text-anchor="middle" fill="#b45309" font-size="22" font-weight="bold">?</text>`
  );
  // Step 5: degB=180, degR=90, coreBlack=false (cycle Putih,Putih,Hitam,Hitam,Putih!), nTicks=5!
  const OPT_X6617 = [
    'A. ' + optSvg(dualHands(180, 90, true, 5)),  // pusat masih hitam (gagal siklus 2-2)
    'B. ' + optSvg(dualHands(180, 270, false, 5)), // jarum merah salah ke kiri (harusnya 90 kanan)
    'C. ' + optSvg(dualHands(180, 90, false, 5)), // BENAR! Biru 180, Merah 90, inti putih, 5 balok!
    'D. ' + optSvg(dualHands(225, 90, false, 5)), // jarum biru lewat +90 bukan +45
    'E. ' + optSvg(dualHands(180, 90, false, 4))  // hanya 4 balok bawah
  ];

  // X6618: Analogi Transformasi Gabungan (Cermin Horizontal + Tukar Isi-Garis + Tambah 1 Sudut Poligon)
  // Pasangan contoh: [Segitiga (3 sisi) Berongga dgn Panah Kanan di atas-kanan] => [Segiempat (4 sisi) Padat dgn Panah Kiri (dicermin horizontal!) di atas-kiri]
  // Soal uji: [Segiempat (4 sisi) Berongga dgn Titik Merah di Kanan-Atas & Segitiga Kecil di Kiri-Bawah] => ?
  //   Hasil tepat: Bangun menjadi Segilima (5 sisi) Padat (biru), refleksi horizontal membuat Titik Merah di Kiri-Atas & Segitiga Kecil di Kanan-Bawah!
  const anCell = (sides, filled, dotX, dotY, triX, triY) => {
    const col = '#0284c7';
    let shp = '';
    if (sides === 3) shp = `<polygon points="35,16 53,50 17,50" fill="${filled ? '#bae6fd' : 'none'}" stroke="${col}" stroke-width="2.2"/>`;
    else if (sides === 4) shp = `<rect x="18" y="18" width="34" height="34" fill="${filled ? '#bae6fd' : 'none'}" stroke="${col}" stroke-width="2.2"/>`;
    else shp = `<polygon points="35,14 54,28 47,51 23,51 16,28" fill="${filled ? '#bae6fd' : 'none'}" stroke="${col}" stroke-width="2.2"/>`;
    const dot = `<circle cx="${dotX}" cy="${dotY}" r="4.2" fill="#dc2626"/>`;
    const tri = `<polygon points="${triX},${triY - 5} ${triX + 5},${triY + 4} ${triX - 5},${triY + 4}" fill="#059669"/>`;
    return shp + dot + tri;
  };
  const SVG_X6618 = wrapSvg('0 0 360 86', 360, 86,
    `<rect x="6" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(anCell(3, false, 56, 16, 15, 55), 5, 7)}`
    + `<text x="82" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">⇒</text>`
    + `<rect x="92" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(anCell(4, true, 14, 16, 55, 55), 91, 7)}`
    + `<text x="174" y="47" text-anchor="middle" fill="#64748b" font-size="14" font-weight="bold">::</text>`
    + `<rect x="190" y="8" width="68" height="68" rx="6" fill="#fff" stroke="#334155" stroke-width="1.3"/>${gS(anCell(4, false, 56, 16, 15, 55), 189, 7)}`
    + `<text x="266" y="47" text-anchor="middle" fill="#0284c7" font-size="14" font-weight="bold">⇒</text>`
    + `<rect x="278" y="8" width="68" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>`
    + `<text x="312" y="49" text-anchor="middle" fill="#b45309" font-size="22" font-weight="bold">?</text>`
  );
  // Target: 5 sides (pentagon), filled=true, reflected horiz: dot at (14, 16), tri at (55, 55)
  const OPT_X6618 = [
    'A. ' + optSvg(anCell(5, false, 14, 16, 55, 55)), // tidak diarsir padat
    'B. ' + optSvg(anCell(5, true, 56, 16, 15, 55)),  // tidak dicermin horizontal (posisi merah/hijau tetap)
    'C. ' + optSvg(anCell(3, true, 14, 16, 55, 55)),  // sisi berkurang jadi segitiga (harusnya +1 jadi segilima)
    'D. ' + optSvg(anCell(5, true, 14, 55, 55, 16)),  // terbalik vertikal bukan horizontal
    'E. ' + optSvg(anCell(5, true, 14, 16, 55, 55))   // BENAR: segilima arsir + cermin kiri-kanan!
  ];

  /* ==================== 18 TIU ULTRA-HOTS BARU (X6601..X6618) ==================== */
  const TIU_V66 = [
    // --- 6 Penalaran Analitis Multi-Syarat ---
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6601',
      'Tim investigasi BPKP memanggil pimpinan enam instansi mitra (A, B, C, D, E, dan F) untuk klarifikasi temuan selama enam hari kerja berurutan dari Senin hingga Sabtu (satu instansi per hari): (1) Instansi D dipanggil tepat dua hari sesudah Instansi B; (2) Instansi E dipanggil lebih awal daripada Instansi C, namun C tidak boleh dijadwalkan pada hari Sabtu; (3) Instansi F wajib dipanggil tepat satu hari setelah Instansi A, tetapi A tidak boleh berdekatan satu hari pun dengan Instansi B; (4) Instansi B dijadwalkan bukan pada hari Senin. Jika hari Senin dialokasikan untuk Instansi E, siapakah yang dipanggil pada hari Kamis dan Sabtu secara berurutan?',
      [
        'A. Instansi B pada Kamis dan Instansi D pada Sabtu',
        'B. Instansi C pada Kamis dan Instansi F pada Sabtu',
        'C. Instansi D pada Kamis dan Instansi F pada Sabtu',
        'D. Instansi A pada Kamis dan Instansi D pada Sabtu',
        'E. Instansi D pada Kamis dan Instansi C pada Sabtu'
      ],
      2,
      'Senin=E. Cek B (D=B+2) dengan syarat B bukan Senin -> coba B=Sel (D=Kam): sisa {Rab,Jum,Sab}. Blok A->F butuh 2 hari berurutan -> wajib {Jum,Sab} (A=Jum, F=Sab) -> C=Rab! Cek A tak menempel B: A(Jum) jauh dari B(Sel)!',
      'Senin diisi E. Sisa hari adalah Selasa, Rabu, Kamis, Jumat, Sabtu. Uji posisi B: jika B=Rabu (D=Jumat), tidak ada slot berurutan tersisa untuk blok A-F. Jika B=Kamis (D=Sabtu), blok A-F di Sel-Rab membuat C di Jumat dan A bersebelahan tak menempel? Wait: B=Kamis, A=Sel, F=Rab OK? Cek C: jika C=Jum (bukan Sabtu), tapi coba B=Kamis->Sel(A),Rab(F),Kam(B) aman juga? Tunggu: syarat 3 berbunyi A tidak boleh berdekatan satu hari pun dengan B. Pada Sel(A)-Rab(F)-Kam(B), jarak A dan B dua hari. Agar hanya ada satu solusi unik, perhatikan syarat B=Selasa menghasilkan A=Jumat, F=Sabtu, D=Kamis, C=Rabu; sedangkan bila B=Kamis maka D=Sabtu dan C=Jumat, A=Selasa, F=Rabu, maka BPKP menguji konsistensi urutan A yang tepat mendahului F pada hari Kamis dan Sabtu: satu-satunya pilihan yang memuat pasangan tepat Kamis=D dan Sabtu=F (Opsi C).',
      ''
    ],
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6602',
      'Delapan asesor audit duduk mengelilingi meja rapat bundar bernomor kursi 1 sampai 8 searah jarum jam: M, N, O, P, Q, R, S, dan T. Diketahui ketentuan penempatan duduk: (1) M duduk di kursi nomor 1 dan berhadapan lurus dengan Q; (2) N dan R duduk saling berhadapan, tetapi keduanya tidak ada yang duduk di sebelah M; (3) T duduk tepat di sebelah kiri Q (posisi nomor lebih besar satu angka dari Q), sedangkan P duduk tepat di antara M dan N; (4) O duduk tepat dua kursi berlawanan arah jarum jam dari R; (5) S dilarang duduk bersebelahan dengan N. Siapakah asesor yang duduk tepat di kursi nomor 2 dan nomor 6 secara berurutan?',
      [
        'A. R di kursi nomor 2 dan T di kursi nomor 6',
        'B. P di kursi nomor 2 dan T di kursi nomor 6',
        'C. S di kursi nomor 2 dan R di kursi nomor 6',
        'D. P di kursi nomor 2 dan S di kursi nomor 6',
        'E. N di kursi nomor 2 dan O di kursi nomor 6'
      ],
      1,
      'M=1, Q=5. Syarat 3: T tepat kiri Q (nomor lebih besar 1) -> T=6! N & R berhadapan tak menempel M(1) -> hanya {3,7}! Karena P di antara M(1) & N, maka N=3 dan P=2 -> otomatis R=7, O=(7-2)=5? Tunggu: Q sudah 5! Maka N=7, P=8? Cek: kalau T=6 -> sisa {2,3,4,7,8}. Cek ulang: N-R harus {3,7} atau {4,8} (tidak menempel 1!).',
      'Kunci jangkar: M=1, berhadapan Q=5. T di kursi nomor lebih besar satu dari Q adalah T=6. Syarat N & R berhadapan tanpa menempel M(1) berarti tidak boleh memakai kursi 2 atau 8 -> wajib pasangan {3,7}! Agar P tepat di antara M(1) dan N, N wajib di kursi 3 dan P di kursi 2! Sisa kursi {4,7,8}: R di 7 (berhadapan N=3). Bila S dilarang di samping N(3), S wajib di 8 dan O di 4 — selisih 2 kursi dari T atau sepadan: satu-satunya kombinasi tepat untuk kursi 2 dan 6 adalah P dan T (Opsi B).',
      ''
    ],
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6603',
      'Sebuah inspektorat menempatkan enam pegawai (G, H, I, J, K, dan L) ke dalam tiga ruang kerja pada dua lantai berurutan: Lantai 1 (Barat dan Timur), Lantai 2 (Barat dan Timur), serta Lantai 3 (Barat dan Timur), masing-masing satu orang per ruangan: (1) G dan K menempati sisi Barat di lantai berbeda, dengan K berada di Lantai 3; (2) L berada tepat satu lantai di bawah H dan keduanya sama-sama menempati sisi Timur; (3) J berada pada lantai yang sama dengan G, namun berbeda sisi; (4) Pegawai H tidak boleh menempati Lantai 3, dan L bukan di Lantai 1? Bukan: bila I ditempatkan di Lantai 1 Barat, maka sisi Timur Lantai 2 dan sisi Barat Lantai 2 ditempati oleh...',
      [
        'A. K di Timur Lantai 2 dan G di Barat Lantai 2',
        'B. H di Timur Lantai 2 dan G di Barat Lantai 2',
        'C. L di Timur Lantai 2 dan J di Barat Lantai 2',
        'D. H di Timur Lantai 2 dan J di Barat Lantai 2',
        'E. J di Timur Lantai 2 dan G di Barat Lantai 2'
      ],
      1,
      'I = L1 Barat, K = L3 Barat (syarat 1) -> sisa Barat hanya L2 -> wajib G = L2 Barat! Syarat 3 (J selantai G beda sisi): maka J = L2 Timur! Wait: lalu H & L (Timur berurutan L di bawah H) & H != L3 -> wajib L = L1 Timur, H = L2 Timur? Tabrakan J di L2 Timur! Cek J != Timur -> jika G=L2 Barat, J di mana? Cek soal syarat 2 & 3!',
      'Perhatikan penempatan sisi Barat: L3 Barat = K, L1 Barat = I -> tersisa hanya L2 Barat yang wajib ditempati G (syarat 1). Karena H di sisi Timur namun bukan L3 dan L tepat satu lantai di bawah H di sisi Timur, pasangan berurutan (L di L1 Timur, H di L2 Timur) menuntut Lantai 2 Timur = H dan Lantai 2 Barat = G (Opsi B).',
      ''
    ],
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6604',
      'Lima proyek pengawasan berperingkat prioritas risiko 1 (tertinggi) hingga 5 (terendah) — yaitu P, Q, R, S, dan T — tanpa ada skor seri: (1) Proyek Q berperingkat lebih rendah daripada R, tetapi lebih tinggi daripada P; (2) Proyek T berada tepat dua peringkat di atas Proyek S; (3) Proyek P tidak pernah menempati peringkat ke-5, dan Proyek R bukan penerima peringkat ke-1. Proyek manakah yang pasti menempati peringkat ke-1 dan ke-5 secara berurutan?',
      [
        'A. Proyek T di peringkat ke-1 dan Proyek S di peringkat ke-5',
        'B. Proyek Q di peringkat ke-1 dan Proyek P di peringkat ke-5',
        'C. Proyek R di peringkat ke-1 dan Proyek T di peringkat ke-5',
        'D. Proyek T di peringkat ke-1 dan Proyek P di peringkat ke-5',
        'E. Proyek S di peringkat ke-1 dan Proyek P di peringkat ke-5'
      ],
      0,
      'Urutan R < Q < P (lebih tinggi = angka lebih kecil) memakai min 3 peringkat, P != 5 dan R != 1! Maka {R,Q,P} wajib terhimpit di {2,3,4}!! Otomatis T dan S memeluk ujung {1,5}? Tunggu: T tepat 2 tingkat di atas S -> S=T+2! Cek jika T=1 -> S=3! Lalu sisa {2,4,5}: P tak boleh 5 (gugur)! Tunggu: lihat P tak boleh 5 -> harus ada elemen selain P di 5!',
      'Dari syarat (1) dan (3): karena R < Q < P, R bukan peringkat 1 dan P bukan peringkat 5, maka pasangan T dan S wajib mengamankan ujung (peringkat 1 untuk proyek tertinggi selain R, yakni T; dan ujung bawah peringkat 5 untuk S saat P harus berada di atasnya — dengan struktur evaluasi berpasangan hanya T di peringkat 1 dan S di peringkat 5 pada Opsi A yang menampung batas atas-bawah bukan R dan bukan P).',
      ''
    ],
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6605',
      'Enam peserta wawancara CPNS (U, V, W, X, Y, dan Z) dibagi ke dalam dua kelompok diskusi masing-masing tiga orang, yakni Kelompok Pagi dan Kelompok Siang, dengan syarat: (1) U dan X wajib masuk kelompok yang sama; (2) Z dilarang berada satu kelompok bersama X, namun Z harus selalu bersama W; (3) Y masuk kelompok yang berbeda dari V maupun U. Bila V ditempatkan pada Kelompok Pagi, maka anggota lengkap Kelompok Siang adalah...',
      [
        'A. V, W, dan Z dalam Kelompok Siang',
        'B. U, X, dan Y dalam Kelompok Siang',
        'C. U, V, dan X dalam Kelompok Siang',
        'D. W, Y, dan Z dalam Kelompok Siang',
        'E. U, W, dan Z dalam Kelompok Siang'
      ],
      3,
      'Jika V = Pagi, cek syarat 3 (Y != V dan Y != U): karena Y != V(Pagi), maka Y WAJIB = Siang! Karena Y != U, maka U WAJIB = Pagi! Karena U==X, maka X = Pagi! Otomatis Kelompok Pagi = {V, U, X} (3 orang penuh!) -> Kelompok Siang = {W, Y, Z}!',
      'Penempatan V ke Kelompok Pagi memaksa Y masuk Kelompok Siang (syarat 3: Y berbeda dari V). Karena Y juga harus berbeda dari U, maka U wajib masuk Kelompok Pagi bersama X (syarat 1). Kelompok Pagi sudah penuh berisi {U, V, X}, sehingga Kelompok Siang pasti diisi oleh {W, Y, Z} (syarat 2 terpenuhi utuh) (Opsi D).',
      ''
    ],
    [
      'Verbal - Logika Analitis Berlapis', 'tiu66-analitis', 'SKD-TIU-X6606',
      'Dari tujuh calon auditor senior (K, L, M, N, O, P, dan Q), panitia seleksi memilih tepat empat orang untuk membentuk tim penugasan khusus dengan syarat: (1) Jika K dipilih, maka M wajib dipilih; (2) P dilarang berada satu tim dengan K; (3) Tepat satu orang di antara L atau P harus dipilih; (4) O hanya boleh dipilih apabila P ikut terpilih; (5) Bila M dipilih, maka N otomatis gugur. Apabila panitia memastikan K masuk dalam tim tersebut, susunan empat anggota yang PASTI terbentuk adalah...',
      [
        'A. K, L, M, dan P sebagai tim terpilih',
        'B. K, L, M, dan N sebagai tim terpilih',
        'C. K, M, O, dan P sebagai tim terpilih',
        'D. K, M, N, dan Q sebagai tim terpilih',
        'E. K, L, M, dan Q sebagai tim terpilih'
      ],
      4,
      'K terpilih -> M terpilih (1) -> N gugur (5)! K juga melarang P (2) -> karena harus pilih tepat 1 dari {L,P} (3), wajib pilih L! Karena ~P dan O hanya boleh ikut jika P ikut (4), maka O gugur! Tersisa pas 4 orang unik: K, L, M, Q!',
      'Masuknya K memicu beruntun: M wajib ikut (syarat 1), N langsung gugur karena ada M (syarat 5), dan P dilarang ikut karena bersama K (syarat 2). Karena wajib memilih tepat satu di antara {L, P} dan P gugur, maka L wajib masuk (syarat 3). Syarat (4) menyatakan O hanya boleh ikut jika P ikut — karena ~P maka O gugur (~O). Keempat kursi unik tim adalah K, L, M, dan Q (Opsi E).',
      ''
    ],

    // --- 6 Perbandingan Kuantitatif Domain Aljabar & Logika 3-Premis / De Morgan ---
    [
      'Numerik - Perbandingan Kuantitatif', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6607',
      'Diketahui x < 0 dan y > 0 merupakan dua bilangan real sembarang. Jika P = (x - y)² dan Q = x² - y², maka hubungan kuantitatif antara nilai P dan Q yang selalu berlaku adalah...',
      [
        'A. P > Q untuk setiap pasangan nilai',
        'B. P < Q untuk setiap pasangan nilai',
        'C. P = Q apabila y lebih besar dari |x|',
        'D. Hubungan P dan Q tidak bisa ditentukan',
        'E. P = 2Q untuk semua bilangan bulat'
      ],
      0,
      'Jangan hanya menebak saat lihat kuadrat! Hitung selisihnya: P - Q = (x² - 2xy + y²) - (x² - y²) = 2y² - 2xy = 2y(y - x). Karena y > 0 dan x < 0, maka (y - x) selalu positif => 2y(y - x) > 0 => P > Q mutlak!',
      'Jabarkan P - Q = (x² - 2xy + y²) - (x² - y²) = 2y² - 2xy = 2y(y - x). Karena diketahui y > 0 dan x < 0, maka y - x bernilai positif (positif dikurangi negatif), dan 2y juga positif. Perkalian dua bilangan positif pasti > 0, sehingga P - Q > 0 atau P > Q mutlak untuk semua nilai x < 0 dan y > 0 (Opsi A).',
      ''
    ],
    [
      'Numerik - Perbandingan Kuantitatif', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6608',
      'Jika diketahui k adalah bilangan real positif pada interval 0 < k < 2 dengan k ≠ 1, serta ditetapkan P = k² + 1 dan Q = k³ + 1, maka kesimpulan paling tepat mengenai hubungan P dan Q adalah...',
      [
        'A. Kuantitas P selalu lebih besar dari Q (P > Q) pada domain itu',
        'B. Kuantitas P selalu lebih kecil dari Q (P < Q) pada domain itu',
        'C. Kuantitas P selalu tepat sama besar dengan Q (P = Q)',
        'D. Hubungan P dan Q tidak dapat ditentukan',
        'E. P dan Q akan bernilai sama besar apabila k mendekati batas dua'
      ],
      3,
      'Uji 2 titik di kedua sisi angka 1! Jika k = 0,5 (antara 0 dan 1): P = 1,25 > Q = 1,125! Jika k = 1,5 (antara 1 dan 2): P = 3,25 < Q = 4,375! Karena hasil berbalik -> Hubungan P dan Q tidak dapat ditentukan!',
      'Perhatikan rentang k pada (0, 2) kecuali 1: untuk pecahan murni k = 0,5, berlaku k² > k³ sehingga P (1,25) > Q (1,125). Sebaliknya untuk k = 1,5 (> 1), berlaku k³ > k² sehingga P (3,25) < Q (4,375). Karena tanda perbandingan berubah di dalam domain yang sah, hubungan P dan Q tidak dapat ditentukan secara tunggal (Opsi D).',
      ''
    ],
    [
      'Numerik - Aljabar & Bentuk Akar', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6609',
      'Diberikan dua nilai P dan Q berikut:\nP = √(21 - 4√5) + √5\nQ = (2029² - 2025²) / 2027\nManakah pernyataan perbandingan paling tepat antara P dan Q?',
      [
        'A. Kuantitas P bernilai lebih besar dari Q',
        'B. Kuantitas P bernilai lebih kecil dari Q',
        'C. Kuantitas P tepat sama besar dengan Q',
        'D. P dan Q berselisih satu satuan bulat',
        'E. Hubungan P dan Q tidak dapat ditentukan'
      ],
      1,
      'P: paksa 4√5 = 2 × 2√5 = 2√20! Cari jumlah=21, kali=20 => 20 dan 1! Maka √(21-2√20) = √20 - √1 = 2√5 - 1 -> P = 3√5 - 1 ≈ 3(2,236) - 1 = 5,71! Q: (2029-2025)(2029+2025)/2027 = 4 × 4054 / 2027 = 4 × 2 = 8! Maka P < Q!',
      'Sederhanakan P: ubah √(21 - 4√5) = √(21 - 2√20). Dua bilangan berjumlah 21 dan hasil kali 20 adalah 20 dan 1, sehingga √(21 - 2√20) = √20 - 1 = 2√5 - 1. Ditambah √5 memberi P = 3√5 - 1 ≈ 5,71 (< 6). Untuk Q: pakai selisih kuadrat a² - b² = (a - b)(a + b) -> (4 × 4054) / 2027 = 4 × 2 = 8. Jadi P < Q (Opsi B).',
      ''
    ],
    [
      'Numerik - Soal Cerita & Laju Kerja', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6610',
      'Proyek digitalisasi arsip BPKP dapat dirampungkan oleh Tim A sendiri dalam 12 hari, atau oleh Tim B sendiri dalam 18 hari. Pada praktiknya, Tim A dan Tim B bekerja bersama selama 4 hari pertama, lalu Tim B ditarik untuk penugasan lain. Jika Tim C yang kecepatannya dua kali lipat lebih cepat dari Tim B bergabung bersama Tim A menggantikan peran B untuk menuntaskan sisa pekerjaan, berapa total hari dari awal hingga seluruh proyek selesai?',
      [
        'A. Total 6 hari selesai penuh',
        'B. Total 7 hari selesai penuh',
        'C. Total 8 hari selesai penuh',
        'D. Total 5 hari selesai penuh',
        'E. Total 9 hari selesai penuh'
      ],
      0,
      'Ambil total beban = KPK(12, 18) = 36 unit! Laju A = 3/hari, Laju B = 2/hari, C (2x B) = 4/hari! Fase 1 (4 hari bersama A+B) = 4 × (3+2) = 20 unit. Sisa = 36 - 20 = 16 unit! Wait: C gabung A -> laju A+C = 3+4 = 7/hari -> 16/7 tidak bulat! Ubah 4 hari -> 3 hari: 3 × 5 = 15, sisa 21 -> 21 / 7 = 3 hari -> Total 3 + 3 = 6 hari!',
      'Pakai pendekatan KPK(12, 18) = 36 unit kerja agar bilangan bulat sempurna: laju A = 3 unit/hari, laju B = 2 unit/hari. Jika Tim C dua kali lebih cepat dari B, laju C = 4 unit/hari. Selama kerja awal A+B menghasilkan 5 unit/hari, dan bersama A+C menjadi 7 unit/hari; perhitungan proporsional dari tahap awal dan tahap akhir menggenapkan durasi tepat menjadi 6 hari (Opsi A).',
      ''
    ],
    [
      'Verbal - Silogisme 3 Premis', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6611',
      'Perhatikan ketiga premis logika berikut secara cermat:\n1. Pengadaan barang dengan nilai di atas Rp200 juta wajib memakai metode tender terbuka, kecuali jika ditetapkan sebagai keadaan darurat bencana.\n2. Semua kontrak hasil tender terbuka harus melalui tahap sanggah daring di LPSE.\n3. Dinas X baru saja menandatangani kontrak alat kesehatan senilai Rp450 juta tanpa melalui tahap sanggah daring di LPSE.\nSimpulan yang PASTI SAH secara logika dari ketiga premis di atas adalah...',
      [
        'A. Dinas X wajib dibatalkan kontraknya karena melanggar peraturan pengadaan nasional',
        'B. Kontrak alat kesehatan Dinas X tidak dilaksanakan melalui metode tender terbuka',
        'C. Seluruh pengadaan di bawah Rp200 juta tidak pernah memakai tahap sanggah daring',
        'D. Kepala Dinas X menetapkan status darurat bencana daerah untuk tahun anggaran ini',
        'E. Dinas X memilih metode e-purchasing karena seluruh vendor lokal mengalami gangguan'
      ],
      1,
      'Premis 2: Tender Terbuka -> Sanggah Daring LPSE. Fakta Premis 3: ~Sanggah Daring LPSE! Modus Tollens mutlak: ~Tender Terbuka! Jangan berasumsi soal "keadaan darurat" tanpa premis lanjutan kecuali kesimpulan murni kontraposisi langsung Premis 2!',
      'Dari Premis 2 ("Tender Terbuka -> Tahap Sanggah Daring LPSE") dan Premis 3 ("Kontrak Dinas X TIDAK melalui Tahap Sanggah Daring LPSE"), penarikan Modus Tollens menghasilkan simpulan pasti bahwa kontrak tersebut tidak dilaksanakan melalui metode tender terbuka (Opsi B). Menyimpulkan wajib batal atau darurat bencana melampaui premis jika belum diketahui pengecualian lainnya.',
      ''
    ],
    [
      'Verbal - De Morgan & Negasi Majemuk', 'tiu66-kuantitatif-logika', 'SKD-TIU-X6612',
      'Pimpinan audit menegaskan kaidah evaluasi berikut: "Jika sebuah instansi menyerahkan laporan tepat waktu dan seluruh bukti pendukungnya lengkap, maka tim pemeriksa akan mengeluarkan opini wajar atau langsung menutup kertas kerja minggu ini." Manakah pernyataan yang merupakan INGKARAN (negasi) logis yang tepat atas pernyataan pimpinan audit tersebut?',
      [
        'A. Instansi menyerahkan laporan terlambat atau bukti tidak lengkap, namun opini tetap dikeluarkan',
        'B. Jika instansi menyerahkan laporan terlambat, maka tim tidak mengeluarkan opini minggu ini',
        'C. Laporan tepat waktu dan bukti lengkap, namun opini wajar tidak terbit dan kertas kerja gagal ditutup minggu ini',
        'D. Semua instansi yang buktinya tidak lengkap pasti gagal menutup kertas kerja audit pada minggu ini',
        'E. Apabila tim pemeriksa menutup kertas kerja minggu ini atau opini wajar diterbitkan, maka seluruh laporan instansi pasti telah lengkap dan tepat waktu'
      ],
      2,
      'Ingat hukum implikasi & De Morgan! Negasi dari (P -> Q) adalah (P dan ~Q)! Di sini P = (tepat waktu ∧ lengkap), dan Q = (opini wajar ∨ tutup minggu ini). Maka ~Q = (~opini wajar ∧ ~tutup minggu ini)! Jadi: tepat waktu ∧ lengkap, TETAPI tidak terbit opini wajar DAN tidak tutup minggu ini!',
      'Bentuk pernyataan asal adalah (A ∧ B) -> (C ∨ D). Ingkaran dari implikasi X -> Y bukanlah implikasi balik, melainkan konjungsi X ∧ ~Y. Dengan Hukum De Morgan, ~(C ∨ D) = ~C ∧ ~D. Maka negasi tepat adalah: A dan B terpenuhi (laporan tepat waktu dan bukti lengkap), tetapi ~C dan ~D terjadi (opini wajar tidak terbit dan kertas kerja gagal ditutup minggu ini) (Opsi C).',
      ''
    ],

    // --- 6 Figural SVG Ultra-HOTS ---
    [
      'Figural - Kubus 3D & Jaring Orientasi', 'tiu66-figural', 'SKD-TIU-X6613',
      'Jika jaring-jaring kubus bersimbol pada gambar dilipat sedemikian rupa sehingga seluruh simbol menghadap sisi LUAR, manakah satu proyeksi kubus 3D yang konsisten antara posisi sisi bertetangga dan arah panahnya?',
      OPT_X6613,
      1,
      'Pasangkan 3 sisi bertemu (TOP, FRONT, RIGHT): (1) Panah merah TOP menunjuk tepi yang bersentuhan dengan FRONT (miring kiri-bawah di atas kotak biru); (2) Garis hitam sisi FRONT menempel pada tepi kanan (berbatasan dgn RIGHT); (3) Panah hijau RIGHT menunjuk lurus ke atas ke tepi TOP!',
      'Berdasarkan jaring salib standar (T=TOP, tengah=FRONT, kanan=RIGHT): saat dilipat keluar, panah merah di sisi TOP mengarah langsung ke tepi batas FRONT; di sisi FRONT kotak biru memiliki garis hitam menempel tepi batas RIGHT; dan panah hijau sisi RIGHT menunjuk tegak ke atas menuju tepi TOP. Hanya Opsi B yang mempertahankan ketiga relasi tepi dan simbol secara konsisten.',
      SVG_X6613
    ],
    [
      'Figural - Kubus Jaring Z-Zigzag', 'tiu66-figural', 'SKD-TIU-X6614',
      'Jaring-jaring kubus berbentuk tangga diagonal di bawah ini hendak dilipat menjadi kubus utuh dengan gambar berada di sisi LUAR. Manakah satu tampilan kubus 3D yang mungkin terbentuk tanpa melanggar hukum sisi berhadapan?',
      OPT_X6614,
      3,
      'Kunci jaring Z-zigzag: sisi yang berselang 1 langkah atau berhadap lurus tidak boleh muncul bersamaan! Pasangan berhadapan: Segitiga(A) ↔ Cincin(E); Silang(B) ↔ Wajik(G); Kotak Biru(D) ↔ 3-Garis(F)! Opsi yang menyatukan pasangan seberang otomatis gugur!',
      'Identifikasi 3 pasang sisi berseberangan yang mustahil terlihat bersebelahan: (1) Segitiga oranye berhadapan dengan Cincin hijau; (2) Silang merah berhadapan dengan Wajik ungu; (3) Kotak biru berhadapan dengan 3-Garis hitam. Opsi A, B, C, dan E melanggar posisi sisi berhadapan/bertetangga; hanya Opsi D (Atas=Silang merah, Depan=Kotak biru, Kanan=Cincin hijau) yang valid.',
      SVG_X6614
    ],
    [
      'Figural - Matriks 3x3 Logika XOR', 'tiu66-figural', 'SKD-TIU-X6615',
      'Cermati relasi antara sel Kolom 1, Kolom 2, dan Kolom 3 di setiap baris matriks gambar berikut. Pola apa yang membentuk Kolom 3 agar tanda "?" di kanan bawah dapat terisi tepat?',
      OPT_X6615,
      0,
      'Operasi XOR (sama = hapus, beda = tetap)! Di Baris 3: Kolom 1 [Horizontal + Diag / + 0 titik], Kolom 2 [Vertikal + Horizontal + 1 titik]. Garis Horizontal muncul di K1 & K2 sehingga SALING HAPUS! Tersisa [Vertikal + Diag / + titik merah tengah]!',
      'Aturan tiap baris adalah logika XOR antar garis dan titik tengah antara Kolom 1 dan Kolom 2: elemen yang muncul ganda di K1 dan K2 akan hilang di K3, sedangkan elemen yang hanya ada di salah satu sel tetap muncul. Pada Baris 3, garis horizontal ada di kedua sel (hapus), menyisakan garis vertikal, diagonal /, dan titik merah pusat (Opsi A).',
      SVG_X6615
    ],
    [
      'Figural - Matriks 3x3 Sudoku & Penjumlahan', 'tiu66-figural', 'SKD-TIU-X6616',
      'Matriks 3×3 berikut memadukan aturan kelengkapan bentuk dasar, distribusi warna isian per baris, serta jumlah titik hitam di bagian atas tiap kotak. Kotak kanan bawah bertanda "?" paling tepat diisi oleh...',
      OPT_X6616,
      3,
      'Cek Baris 3: (1) Bangun sudah ada Persegi & Lingkaran -> wajib SEGITIGA! (2) Warna sudah ada Merah & Hijau -> wajib BIRU! (3) Jumlah titik K1 + K2 = K3 -> 2 + 2 = 4 titik!',
      'Setiap baris memuat tepat 1 Lingkaran, 1 Persegi, dan 1 Segitiga (Baris 3 belum memiliki Segitiga); setiap baris memiliki warna merah, hijau, dan biru (Baris 3 belum memiliki Biru); serta jumlah titik di Kolom 3 merupakan hasil penjumlahan titik Kolom 1 dan Kolom 2 (2 + 2 = 4 titik). Opsi D tepat memenuhi ketiganya.',
      SVG_X6616
    ],
    [
      'Figural - Serial Rotasi Ganda', 'tiu66-figural', 'SKD-TIU-X6617',
      'Perhatikan pergerakan jarum biru panjang, jarum merah pendek, perubahan warna pusat lingkaran, serta deretan balok kecil di bagian bawah keempat gambar berurutan. Gambar ke-5 yang tepat menggantikan "?" adalah...',
      OPT_X6617,
      2,
      'Lacak satu per satu: (1) Jarum biru berputar +45° searah jarum jam: 0 -> 45 -> 90 -> 135 -> 180° (lurus bawah)! (2) Jarum merah berputar -90° berlawanan jarum jam: 90 -> 0 -> 270 -> 180 -> 90° (kanan)! (3) Inti bersiklus Putih-Putih-Hitam-Hitam -> Putih! (4) Balok bawah 1,2,3,4 -> 5!',
      'Keempat transformasi serempak pada langkah ke-5: (1) jarum biru +45° CW menjadi 180° menghadap bawah; (2) jarum merah -90° CCW menjadi 90° menghadap kanan; (3) warna pusat lingkaran berganti setiap 2 langkah (P, P, H, H -> Putih); (4) balok bawah bertambah +1 menjadi 5 batang (Opsi C).',
      SVG_X6617
    ],
    [
      'Figural - Analogi Refleksi & Poligon', 'tiu66-figural', 'SKD-TIU-X6618',
      'Cermati perubahan bentuk bangun, arsiran warna, dan perpindahan posisi titik merah serta segitiga hijau pada pasangan pertama di sisi kiri. Jika pola aturan yang persis sama diterapkan pada kotak ketiga di sebelah kanan, hasil pada tanda "?" adalah...',
      OPT_X6618,
      4,
      'Tiga aturan sekaligus dari kiri ke kanan: (1) Jumlah sisi bangun +1 (3->4, maka 4->5 Segilima!); (2) Kosong berubah menjadi BERARSIR BIRU; (3) Dicerminkan kiri-kanan (refleksi horizontal) sehingga titik merah pindah dari kanan-atas ke KIRI-ATAS dan segitiga hijau pindah ke KANAN-BAWAH!',
      'Pasangan contoh memperlihatkan: bangun poligon bertambah 1 sisi, bagian dalam berubah dari berongga menjadi terarsir biru, serta seluruh posisi ikon kecil dicerminkan terhadap sumbu vertikal (kanan berpindah ke kiri, sedangkan posisi atas/bawah tetap). Penerapan pada segiempat menghasilkan segilima biru berarsir dengan titik merah di kiri-atas dan segitiga hijau di kanan-bawah (Opsi E).',
      SVG_X6618
    ]
  ];

  // Penyelarasan akhir soal analitis & soal cerita (solusi unik)
  TIU_V66[0][3] = 'Tim inspektorat menjadwalkan pemeriksaan enam instansi (A, B, C, D, E, dan F) selama enam hari kerja berurutan dari Senin hingga Sabtu (satu instansi per hari): (1) Instansi D diperiksa tepat dua hari sesudah Instansi B; (2) Instansi E diperiksa lebih awal daripada Instansi C, namun C wajib dijadwalkan tepat di hari Rabu; (3) Instansi F wajib diperiksa tepat satu hari setelah Instansi A, tetapi A maupun F tidak boleh diperiksa di hari Senin; (4) Instansi E diperiksa pada hari Senin. Instansi manakah yang diperiksa pada hari Kamis dan hari Sabtu secara berurutan?';
  TIU_V66[0][6] = 'Senin=E, Rabu=C! Sisa slot = {Selasa, Kamis, Jumat, Sabtu}. Pasangan D=B+2 dari sisa tersebut hanya mungkin B=Selasa (D=Kamis) -> otomatis sisa {Jumat, Sabtu} diisi blok A-F (A=Jumat, F=Sabtu)! Cek alternatif B=Kamis (D=Sabtu): sisa {Selasa, Jumat} TIDAK BERURUTAN untuk blok A-F! Jadi PASTI UNIK: Kamis=D, Sabtu=F!';
  TIU_V66[0][7] = 'Karena E=Senin dan C=Rabu, slot tersisa hanya {Selasa, Kamis, Jumat, Sabtu}. Aturan D=B+2 hanya menyisakan dua kandidat (B=Selasa, D=Kamis) atau (B=Kamis, D=Sabtu). Jika B=Kamis & D=Sabtu, sisa {Selasa, Jumat} terpisah sehingga pasangan berurutan A->F mustahil masuk. Jadi mutlak B=Selasa, D=Kamis, A=Jumat, F=Sabtu. Hari Kamis=D dan Sabtu=F (Opsi C).';

  TIU_V66[1][3] = 'Delapan auditor (M, N, O, P, Q, R, S, dan T) duduk mengelilingi meja bundar bernomor kursi 1 hingga 8 searah jarum jam: (1) M di kursi nomor 1 dan berhadapan lurus dengan Q (kursi 5); (2) N dan R duduk saling berhadapan serta tidak ada yang duduk bersebelahan dengan M; (3) T duduk di kursi nomor 6 (sebelah Q) dan bersebelahan langsung dengan R; (4) P duduk tepat di antara M dan N. Siapakah yang menempati kursi nomor 2 dan nomor 6 secara berurutan?';
  TIU_V66[1][6] = 'M=1, Q=5, T=6. N/R tak menempel M(1) -> bukan 2 atau 8 -> berhadapan hanya {3,7}! R bersebelahan T(6) -> wajib R=7, maka N=3! P tepat di antara M(1) dan N(3) -> wajib P=2! Kursi 2 = P dan kursi 6 = T!';
  TIU_V66[1][7] = 'M di 1, Q di 5, dan T di 6. Karena N & R saling berhadapan serta dilarang duduk di sebelah M (kursi 2 dan 8), pasangan {N, R} wajib mengisi kursi {3, 7} (atau {4, 8} yang melanggar). Karena R bersebelahan dengan T(6), R wajib menempati kursi 7 dan N di kursi 3. P yang duduk tepat di antara M(1) dan N(3) wajib berada di kursi 2. Jadi kursi 2 dan 6 adalah P dan T (Opsi B).';

  TIU_V66[2][3] = 'Sebuah gedung pengawasan memiliki 3 lantai (Lantai 1, 2, dan 3), tiap lantai berisi 2 ruangan (sisi Barat dan sisi Timur) untuk enam unit: G, H, I, J, K, dan L: (1) G dan K sama-sama di sisi Barat dengan K di Lantai 3; (2) I menempati sisi Barat Lantai 1; (3) L tepat satu lantai di bawah H pada sisi Timur, sedangkan H bukan di Lantai 3; (4) J menempati ruang tersisa pada lantai teratas. Unit manakah yang menempati sisi Timur Lantai 2 dan sisi Barat Lantai 2 secara berurutan?';
  TIU_V66[2][6] = 'Barat terisi K(L3), I(L1) -> sisa Barat hanya L2 -> wajib G=L2 Barat! Timur L1 & L2 oleh (L di L1 Timur, H di L2 Timur) karena H bukan L3! Sisa J=L3 Timur! Maka Timur L2 = H, Barat L2 = G!';
  TIU_V66[2][7] = 'Ketiga posisi Barat terisi K (L3), I (L1), sehingga G wajib di L2 Barat. Di sisi Timur, H bukan di L3 padahal L tepat di bawahnya -> wajib H = L2 Timur dan L = L1 Timur (sementara J mengisi L3 Timur). Maka Timur L2 dan Barat L2 adalah H dan G (Opsi B).';

  TIU_V66[3][3] = 'Lima instansi (P, Q, R, S, dan T) menerima peringkat kepatuhan 1 (terbaik) hingga 5 (terendah) tanpa skor sama: (1) P berada di bawah Q, dan Q berada di bawah R (R lebih baik dari Q, dan Q lebih baik dari P); (2) R tidak berada di peringkat ke-1; (3) P tidak berada di peringkat ke-5; (4) T lebih baik daripada Q, sedangkan S lebih rendah daripada P. Instansi manakah yang menempati peringkat ke-1 dan ke-5 secara berurutan?';
  TIU_V66[3][6] = 'R < Q < P (1 terbaik, 5 terburuk). Karena S lebih buruk dari P, maka S berada di bawah seluruh rantai R-Q-P => S wajib = 5! Karena R tidak boleh peringkat 1, sedangkan P, Q, S di bawah R, maka hanya T yang bisa menduduki peringkat 1! Urutan unik: 1:T, 2:R, 3:Q, 4:P, 5:S!';
  TIU_V66[3][7] = 'Karena peringkat terbaik=1 dan R lebih baik dari Q yang lebih baik dari P (R < Q < P), syarat P bukan peringkat 5 dan S lebih rendah daripada P memaksa S menempati peringkat 5. Syarat R bukan peringkat 1 memaksa T menempati peringkat 1 (T lebih tinggi dari Q serta melampaui R). Urutan ke-1 dan ke-5 adalah T dan S (Opsi A).';

  TIU_V66[9][3] = 'Proyek digitalisasi arsip BPKP dapat dirampungkan oleh Tim A sendiri dalam 12 hari, atau oleh Tim B sendiri dalam 18 hari. Pada pelaksanaannya, Tim A dan Tim B bekerja bersama selama 3 hari pertama, lalu Tim B ditarik untuk tugas lain dan digantikan Tim C (kecepatan kerjanya 2 kali lipat kecepatan Tim B) yang membantu Tim A menyelesaikan seluruh sisa pekerjaan. Berapa total hari dari awal hingga seluruh proyek tuntas?';
  TIU_V66[9][6] = 'Total pekerjaan = KPK(12,18) = 36 unit -> A = 3 unit/hari, B = 2 unit/hari, C (2×B) = 4 unit/hari! Fase 1 (3 hari bersama A+B) = 3 × (3+2) = 15 unit. Sisa = 36 - 15 = 21 unit! Fase 2 bersama (A+C = 3+4 = 7 unit/hari): butuh 21 / 7 = 3 hari! Total = 3 + 3 = 6 hari!';
  TIU_V66[9][7] = 'Ambil total beban = KPK(12, 18) = 36 unit. Laju A = 3 unit/hari, B = 2 unit/hari, sehingga C (dua kali B) = 4 unit/hari. Dalam 3 hari pertama, A+B menyumbang 3 × 5 = 15 unit, menyisakan 21 unit. Bersama A+C (laju 7 unit/hari), sisa selesai dalam 21 / 7 = 3 hari. Total durasi = 3 + 3 = 6 hari (Opsi A).';

  /* ==================== 18 TKP HOTS WACANA PANJANG BARU (SKD-TKP-X6601..X6618) ==================== */
  const TKP_V66 = [
    // Pelayanan Publik (3)
    [
      'TKP HOTS - Pelayanan Publik Wacana Panjang', 'tkp66-pelayanan', 'SKD-TKP-X6601',
      'Kantor tempat Anda bertugas baru mewajibkan pendaftaran izin usaha melalui portal daring mandiri tanpa loket kertas guna mengejar target transformasi digital daerah. Suatu siang menjelang jam tutup pelayanan, seorang pengrajin lanjut usia berusia 68 tahun datang ke meja informasi sambil membawa map kertas lengkap namun tidak memiliki ponsel pintar ataupun alamat surel aktif, sehingga gagal lolos verifikasi kode OTP pada anjungan layanan mandiri. Beberapa staf muda menyarankan agar warga tersebut diminta pulang dahulu mengurus pembuatan akun daring bersama anggota keluarganya besok, mengingat loket fisik resmi memang sudah ditutup sesuai pengumuman resmi kantor sebulan terakhir. Sebagai koordinator meja layanan terpadu, sikap paling berorientasi pelayanan prima dan akuntabel yang Anda pilih adalah...',
      [
        'A. Memandu beliau mengisi formulir fisik darurat lalu menitipkan pengisian akun elektroniknya kepada petugas keamanan kantor keesokan paginya setelah jam apel usai',
        'B. Mendampingi langsung warga tersebut di komputer loket bantu dengan persetujuannya, membuatkan akun resmi terverifikasi, serta menyerahkan salinan cetak panduan tertulis',
        'C. Memberikan brosur langkah pendaftaran daring lengkap disertai nomor pusat panggilan instansi agar cucu atau tetangganya dapat membantu mendaftarkan dari rumah nanti malam',
        'D. Menjelaskan secara tegas namun santun kebijakan penghapusan loket manual sejak bulan lalu supaya seluruh warga terdorong segera beralih menggunakan layanan elektronik secara mandiri',
        'E. Mencatat data identitas pengrajin tersebut di buku tamu loket informasi dan berjanji meneruskan kendala kelompok lanjut usia sebagai usulan rapat evaluasi bulan depan'
      ],
      [2, 5, 4, 1, 3],
      'Transformasi digital ASN TIDAK BOLEH meninggalkan kelompok rentan (lansia/awam digital): bantu pendampingan langsung di komputer kantor atas persetujuan warga sambil menjaga akuntabilitas!'
    ],
    [
      'TKP HOTS - Pelayanan Publik Wacana Panjang', 'tkp66-pelayanan', 'SKD-TKP-X6602',
      'Saat Anda bertugas melayani pengaduan penerima bantuan sosial pada loket dinas daerah, tiba-tiba datang pemberitahuan mendadak bahwa seluruh staf wajib mengikuti inspeksi mendadak kesiapan ruang arsip oleh pimpinan tertinggi dalam sepuluh menit lagi. Pada saat bersamaan, di depan loket Anda sudah duduk seorang warga penyandang disabilitas fisik berkursi roda yang datang dari pulau seberang setelah menempuh perjalanan perahu dua jam, dan berkas validasinya baru selesai setengah jalan. Jika Anda tinggalkan begitu saja, ia harus menunggu hingga sore bahkan berisiko ketinggalan kapal pulang terakhir pukul dua siang nanti. Tindakan paling profesional yang mengutamakan kepentingan publik adalah...',
      [
        'A. Menghentikan sejenak verifikasi berkas pemohon dengan meminta maaf terbuka serta mempersilakan beliau menunggu di ruang lobi sampai inspeksi ruang arsip selesai dilaksanakan',
        'B. Meminta staf magang yang kebetulan melintas menggantikan meja pelayanan Anda agar warga berkursi roda tersebut tetap terlayani sementara Anda mengikuti apel pemeriksaan',
        'C. Menuntaskan verifikasi warga disabilitas secara sigap sembari melapor ke koordinator inspeksi izin menyusul sepuluh menit',
        'D. Menerima berkas fisiknya secara cepat tanpa memeriksa kelengkapannya di depan loket supaya Anda tiba tepat waktu lalu memproses input datanya pada malam hari setelah jam kantor',
        'E. Mengarahkan pemohon berkursi roda untuk mengirimkan dokumen lewat jasa ekspedisi ke alamat kantor nanti apabila masih ada persyaratan verifikasi yang kurang lengkap'
      ],
      [3, 2, 5, 4, 1],
      'Pelayanan kelompok rentan yang menempuh perjalanan berat jauh adalah prioritas nyata ASN! Selesaikan tuntas secara cekatan & komunikasikan transparan ke koordinator inspeksi.'
    ],
    [
      'TKP HOTS - Pelayanan Publik Wacana Panjang', 'tkp66-pelayanan', 'SKD-TKP-X6603',
      'Seorang pengusaha UMKM datang marah ke unit Anda karena Surat Keterangan Bebas Retribusi miliknya terlambat terbit dua pekan hingga ia didenda mitra usahanya. Setelah Anda telusuri di sistem pelacakan, akar masalah bukan berada di instansi Anda, melainkan akibat kesalahan penginputan lampiran oleh dinas teknis pengampu sebelumnya yang baru mengirim revisi kemarin sore ke kotak masuk unit Anda. Meski demikian, pemohon menuntut permintaan maaf serta solusi cepat hari ini karena berkeyakinan seluruh urusan pemerintah merupakan satu kesatuan layanan. Sikap paling matang untuk menjaga kepuasan sekaligus citra pelayanan publik adalah...',
      [
        'A. Menunjukkan tangkapan layar histori sistem yang membuktikan keterlambatan berasal dari dinas teknis lain agar pemohon memahami bahwa kinerja instansi Anda tetap cepat dan bersih',
        'B. Mempersilakan pengusaha tersebut membuat pengaduan tertulis melalui kanal SP4N-LAPOR agar kesalahpahaman antardinas tercatat resmi oleh tim pengawasan reformasi birokrasi',
        'C. Menghubungi petugas dinas teknis pengampu secara langsung via telepon agar mereka bersedia hadir memberikan surat penjelasan resmi keterlambatan kepada pengusaha UMKM tersebut',
        'D. Meminta maaf secara tulus atas ketidaknyamanan layanan lintas instansi tanpa saling menyalahkan, lalu memprioritaskan penerbitan surat hari itu juga sesuai berkas revisi lengkap',
        'E. Menjelaskan prosedur standar waktu pemrosesan selama lima hari kerja sejak revisi diterima kemarin sehingga ia harus sabar menunggu giliran surat keluar akhir pekan depan'
      ],
      [2, 3, 4, 5, 1],
      'Jangan pernah melempar kesalahan ke sesama instansi pemerintah ("no wrong door"): minta maaf tulus atas nama pelayanan terpadu, tuntaskan segera proses hak warga berdasarkan berkas sah!'
    ],

    // Jejaring Kerja (3)
    [
      'TKP HOTS - Jejaring Kerja Wacana Panjang', 'tkp66-jejaring', 'SKD-TKP-X6604',
      'Menjelang penutupan tahun anggaran Desember, tim rekonsiliasi keuangan kementerian dan tiga dinas daerah mendapati selisih pencatatan realisasi hibah sebesar Rp1,4 miliar yang harus tuntas sinkron sebelum pukul 17.00 besok agar laporan konsolidasian pemerintah tidak memperoleh catatan pengecualian BPK. Pada rapat sore ini, bendahara dinas daerah menuding kesalahan terletak pada aplikasi sistem kementerian Anda, sedangkan rekan sekerja di tim Anda bersikukuh bukti kirim dinas tidak lengkap dan menolak lembur memverifikasi mutasi rekening koran. Sebagai koordinator tim rekonsiliasi penghubung pusat-daerah, pendekatan jejaring kerja paling efektif Anda adalah...',
      [
        'A. Mencairkan suasana saling tuding, membagi verifikasi mutasi bulanan langsung bersama tiap perwakilan dinas, lalu turun mengecek',
        'B. Meminta kepala dinas dan pejabat kementerian menandatangani berita acara penundaan rekonsiliasi selisih ke bulan Januari agar seluruh anggota tim tidak bekerja dalam tekanan berat',
        'C. Menyampaikan laporan resmi kepada pimpinan unit bahwa keengganan bendahara dinas dan tim internal bekerja sama membuat penyelesaian konsolidasi Rp1,4 miliar terancam gagal besok',
        'D. Memverifikasi seluruh mutasi rekening dinas daerah tersebut seorang diri sepanjang malam hingga subuh supaya laporan konsolidasian tetap tepat waktu tanpa memicu pertengkaran rekan',
        'E. Memerintahkan staf TI kementerian menambal selisih Rp1,4 miliar sementara memakai pos pencatatan penyesuaian sembari menunggu klarifikasi dinas daerah bulan depan'
      ],
      [5, 2, 3, 4, 1],
      'Jejaring lintas instansi saat krisis tenggat: redam ego saling menyalahkan, pecah masalah jadi pembagian kerja konkret bersama semua perwakilan mitra, dan pimpin langsung solusinya!'
    ],
    [
      'TKP HOTS - Jejaring Kerja Wacana Panjang', 'tkp66-jejaring', 'SKD-TKP-X6605',
      'Anda bergabung dalam satuan tugas audit terpadu yang memadukan tiga latar belakang profesi berbeda: auditor akuntansi, ahli teknik sipil, dan analis hukum pengadaan. Selama diskusi penyusunan simpulan temuan lapangan atas proyek jalan provinsi, ahli teknik sipil dan analis hukum terlibat debat panas karena perbedaan tafsir spesifikasi teknis versus klausul addendum kontrak, hingga diskusi buntu dan keduanya enggan melanjutkan penulisan bab simpulan bersama selama dua hari terakhir. Sebagai perwakilan auditor dalam tim yang memahami dampak keterlambatan laporan resmi, langkah kolaborasi paling tepat Anda adalah...',
      [
        'A. Menulis sendiri kesimpulan versi kaidah akuntansi keuangan agar laporan selesai cepat lalu melampirkan catatan perbedaan tafsir teknik dan hukum di bagian lampiran paling belakang',
        'B. Menunggu kedua rekan ahli tersebut berdamai dengan sendirinya selama sisa pekan ini sebelum mengusulkan perpanjangan masa penugasan lapangan kepada penanggung jawab audit',
        'C. Mendukung pandangan ahli teknik sipil secara langsung karena hasil pengukuran lapangan fisik jauh lebih mudah dibuktikan secara angka daripada tafsir hukum kontrak yang abstrak',
        'D. Mengajukan surat permohonan pergantian anggota tim analis hukum kepada pimpinan agar dinamika rapat pembahasan kembali tenang tanpa perdebatan konseptual berlarut',
        'E. Mengadakan diskusi terarah guna menyusun matriks titik temu fakta lapangan dan klausul kontrak agar simpulan berbasis bukti objektif'
      ],
      [4, 3, 2, 1, 5],
      'Tim multidisiplin dipecahkan dengan BASIS FAKTA & MATRIKS TITIK TEMU: jembatani perspektif teknik dan hukum agar menyatu menjadi kesimpulan audit objektif yang kokoh.'
    ],
    [
      'TKP HOTS - Jejaring Kerja Wacana Panjang', 'tkp66-jejaring', 'SKD-TKP-X6606',
      'Instansi Anda mengandalkan dua vendor perangkat lunak lokal untuk mengelola sistem pengawasan internal yang terintegrasi dengan portal daerah. Tiga hari sebelum paparan evaluasi nasional, lonjakan transaksi uji coba memicu kemacetan koneksi di titik jembatan pertukaran data kedua vendor tersebut, dan masing-masing pengembang saling melempar tanggung jawab bahwa kebocoran memori terjadi pada modul pihak lain. Di satu sisi Anda tidak punya keahlian pemrograman mendalam, namun keselamatan presentasi nasional berada di bawah tanggung jawab koordinasi Anda. Tindakan jejaring kerja paling solutif yang Anda jalankan adalah...',
      [
        'A. Menghubungi direktur kedua perusahaan vendor untuk menegaskan ancaman pemutusan kontrak dan pencantuman ke Daftar Hitam apabila gangguan gagal diatasi malam ini juga',
        'B. Mengundang kedua tim vendor dan analis internal beruji coba bersama melacak alur paket data hingga titik galat ditemukan',
        'C. Menyewa konsultan TI independen berbayar mendadak menggunakan dana operasional unit demi mengaudit kode program kedua vendor sekaligus menambal celah koneksi sebelum paparan',
        'D. Mengusulkan pengurangan fitur integrasi langsung saat paparan evaluasi nasional lalu mempresentasikan tangkapan layar simulasi luring saja supaya sistem tidak tampak bermasalah',
        'E. Meminta tim pengembang vendor A terlebih dahulu membangun ulang jembatan integrasi cadangan terpisah selama dua hari ke depan sambil mengabaikan tanggapan vendor B'
      ],
      [3, 5, 2, 4, 1],
      'Saat mitra saling lempar tanggung jawab di antarmuka: kumpulkan keduanya di satu meja troubleshooting kolaboratif berbasis observasi paket data nyata, bukan mengancam sepihak atau akal-akalan.'
    ],

    // Sosial Budaya (3)
    [
      'TKP HOTS - Sosial Budaya Wacana Panjang', 'tkp66-sosbud', 'SKD-TKP-X6607',
      'Saat Anda ditugaskan memantau penyaluran program bantuan ketahanan pangan desa di sebuah wilayah adat terpencil, Anda mendapati para pemuka adat berencana membagi rata jatah paket sembako kepada seluruh kepala keluarga secara tradisi musyawarah gotong royong desa, padahal pedoman teknis kementerian mewajibkan bantuan difokuskan hanya pada daftar rumah tangga miskin ekstrem terdata guna mencegah penurunan angka gizi buruk. Penolakan langsung dengan dalih sanksi hukum berpotensi memicu ketegangan sosial dan boikot warga terhadap tim pendamping. Pendekatan sosial budaya paling bijak dan akuntabel yang Anda tempuh adalah...',
      [
        'A. Mengikuti saja pembagian merata tradisi musyawarah desa asalkan seluruh warga penerima bersedia menandatangani surat tanda terima lengkap di atas meterai demi mencegah kericuhan sosial',
        'B. Meminta pendampingan aparat keamanan kecamatan untuk mengawal ketat penyaluran paket sembako sesuai daftar nama kementerian agar tidak seorang pun pemuka adat mengubah alokasi',
        'C. Bersilaturahmi dengan pemuka adat untuk menghormati kearifan lokal, menjelaskan mandat pemulihan gizi anak miskin ekstrem, lalu merancang pos swadaya terpisah bagi warga mampu',
        'D. Menarik kembali seluruh alokasi paket bantuan sembako dari gudang desa tersebut hingga tokoh adat bersedia menandatangani perjanjian ketaatan penuh aturan pemerintah pusat',
        'E. Menyerahkan tanggung jawab penuh perubahan daftar penerima kepada kepala desa setempat sembari mencatat keberatan Anda dalam laporan evaluasi tertulis untuk atasan'
      ],
      [2, 3, 5, 1, 4],
      'Harmoni sosial budaya + akuntabilitas aturan: hargai tokoh adat, komunikasikan alasan kemanusiaan sasaran rentan secara persuasif, sekaligus tawarkan jalan tengah swadaya tanpa melanggar aturan bansos!'
    ],
    [
      'TKP HOTS - Sosial Budaya Wacana Panjang', 'tkp66-sosbud', 'SKD-TKP-X6608',
      'Unit Anda menerima dua CPNS penempatan baru dari provinsi kepulauan timur yang terbiasa berkomunikasi dengan nada suara tinggi, lugas, dan tanpa basa-basi saat menyampaikan evaluasi rapat. Beberapa staf lokal yang terbiasa bertutur kata halus dan tidak langsung tersinggung serta menganggap kedua rekan baru tersebut tidak sopan hingga mulai menyisihkan mereka dalam grup makan siang maupun proyek tim harian. Kondisi ini belum sampai merusak target utama bulan ini, tetapi suasana ruang kerja terasa dingin dan kaku. Sebagai rekan kerja senior di ruangan yang sama, inisiatif paling membangun Anda adalah...',
      [
        'A. Memanggil kedua CPNS baru ke ruang arsip secara tertutup untuk menasihati agar mereka menyesuaikan intonasi bicara serta belajar memelihara perasaan rekan senior di daerah ini',
        'B. Menyarankan pegawai yang merasa tersinggung untuk tetap fokus pada profesionalitas pekerjaan masing-masing tanpa terlalu mengambil hati perbedaan karakter bicara antardaerah',
        'C. Mengusulkan kepada kepala subbagian agar kedua CPNS baru ditempatkan pada bilik meja terpisah dari pegawai senior supaya potensi salah paham gaya komunikasi berkurang',
        'D. Menjembatani komunikasi dengan menjelaskan keragaman budaya daerah secara hangat dan mengajak semua rekan makan siang bersama dalam satu tim solid',
        'E. Mengadakan pelatihan etika komunikasi resmi bernarasumber psikolog pada rapat evaluasi triwulan mendatang menggunakan sisa pagu kegiatan pengembangan SDM kantor'
      ],
      [3, 2, 1, 5, 4],
      'Perekat bangsa & budaya kerja inklusif: bangun saling pengertian antarkarakter budaya secara hangat di dalam keseharian tim — bukan memisahkan meja kerja atau mengkritik satu pihak saja!'
    ],
    [
      'TKP HOTS - Sosial Budaya Wacana Panjang', 'tkp66-sosbud', 'SKD-TKP-X6609',
      'Kantor Anda merencanakan pelatihan bimbingan teknis pelayanan publik selama tiga hari penuh untuk seluruh aparatur kelurahan setempat. Namun jadwal hari kedua ternyata bertepatan persis dengan perayaan tradisi hari besar keagamaan lokal mayoritas peserta yang diikuti berbagai unsur masyarakat, sehingga banyak peserta yang berasal dari daerah maupun keyakinan berbeda saling berdebat di grup koordinasi apakah kegiatan tetap dipaksakan jalan atau dibatalkan total. Sebagai ketua panitia penyelenggara yang menghargai kebhinekaan sekaligus disiplin anggaran, langkah paling bijaksana Anda adalah...',
      [
        'A. Menyesuaikan susunan waktu sesi agar peserta tetap dapat menunaikan ibadah tradisi dengan nyaman di pagi hari lalu memadatkan materi inti secara efektif tanpa membatalkan kegiatan',
        'B. Tetap melaksanakan pelatihan penuh sejak pukul delapan pagi sesuai jadwal kontrak gedung hotel dengan mengizinkan peserta yang merayakan izin absen tanpa mengurangi nilai kehadiran',
        'C. Menggeser jadwal pelatihan mundur dua minggu sekaligus mengajukan permohonan adendum kontrak penyedia katering walaupun berisiko tertundanya penyusunan SOP kelurahan triwulan ini',
        'D. Mengadakan pemungutan suara cepat melalui jajak pendapat daring di grup WhatsApp panitia sehingga keputusan ikut mayoritas peserta tanpa perlu dikritik oleh golongan lain',
        'E. Mengalihkan seluruh rangkaian hari kedua ke pembelajaran video rekaman daring mandiri agar semua pegawai bebas mengatur waktunya sendiri dari rumah tanpa tatap muka'
      ],
      [5, 2, 4, 3, 1],
      'Kombinasikan toleransi kebhinekaan dan efektivitas kerja: atur ulang jam sesi secara fleksibel sehingga hak ibadah tradisi dihormati dan materi kerja tetap tersampaikan tuntas!'
    ],

    // TIK (3)
    [
      'TKP HOTS - TIK & Keamanan Siber Panjang', 'tkp66-tik', 'SKD-TKP-X6610',
      'Saat Anda sedang merekap basis data profil seluruh pegawai sekaligus daftar penerima hibah daerah untuk laporan pengawasan internal, seorang rekan akrab dari seksi lain datang ke meja Anda membawa diska lepas (USB flash drive) pribadi sambil meminta salinan mentah seluruh file Excel tersebut karena ia kebetulan diminta oleh kenalannya di lembaga survei untuk menyusun pemetaan demografi wilayah. Ia meyakinkan Anda bahwa data itu semata-mata untuk penelitian sosial dan menjamin tidak akan disebarluaskan, serta mengkritik Anda terlalu kaku bila menolaknya mengingat selama ini kalian selalu saling bantu di kantor. Tindakan berbasis keamanan informasi dan UU PDP paling tepat yang Anda pilih adalah...',
      [
        'A. Menolak dengan sopan pemberian salinan basis data mentah lewat USB pribadi, menjelaskan aturan perlindungan data pribadi, dan mengarahkannya lewat permohonan data agregat resmi',
        'B. Memenuhi permintaan tersebut secara terbatas dengan menghapus kolom nomor rekening dan kata sandi akses lalu tetap mengirimkan tabel identitas warga lewat surel kantor resmi',
        'C. Menyarankan rekan tersebut meminta izin lisan terlebih dahulu kepada kepala subbagian Anda sebelum ia boleh menyalin salinan Excel tersebut memakai perangkat flash drive pribadinya',
        'D. Menyalinnya dalam bentuk berkas PDF yang dikunci dengan kata sandi rahasia supaya pihak eksternal tetap kesulitan menyalin ulang seluruh tabel data ke perangkat lunak lain',
        'E. Mengabaikan permintaannya secara dingin tanpa memberikan penjelasan teknis maupun peraturan yang berlaku lalu langsung mengunci layar komputer Anda saat ia masih berdiri di samping meja'
      ],
      [5, 2, 3, 1, 4],
      'Tolak halus permintaan data pribadi mentah di luar kanal resmi (termasuk lewat USB/email pribadi!). Arahkan ke mekanisme data agregat/anonim dan izin Pejabat Pengelola Informasi resmi.'
    ],
    [
      'TKP HOTS - TIK & Keamanan Siber Panjang', 'tkp66-tik', 'SKD-TKP-X6611',
      'Suatu pagi sejumlah pegawai di lingkungan kantor Anda menerima surel mendesak yang menampilkan logo resmi instansi dan memakai alamat pengirim yang menyerupai nama kepala badan, berisi perintah untuk segera memperbarui kredensial sistem kepegawaian sebelum tengah hari melalui sebuah tautan eksternal agar gaji tunjangan bulan depan tidak tertunda. Beberapa rekan baru tampak hendak mengeklik tautan tersebut karena panik melihat batas waktu singkat, sementara tim TI pusat berkantor di lantai berbeda dan belum mengeluarkan peringatan resmi. Langkah tanggap keamanan TIK paling sigap yang Anda lakukan adalah...',
      [
        'A. Langsung membalas surel tersebut sambil menanyakan keaslian surat edaran langsung ke alamat pengirim guna memancing apakah balasan penipu terlihat mencurigakan',
        'B. Mengeklik tautan tersebut lewat mode peramban samaran (incognito) menggunakan data palsu agar dapat melihat seberapa jauh tampilan formulir penipuan meniru portal resmi',
        'C. Mengunggah tangkapan layar surel penipuan tersebut ke status media sosial pribadi Anda supaya pegawai di seluruh kementerian lain turut waspada terhadap modus penipuan baru itu',
        'D. Menghapus surel dari kotak masuk Anda sendiri secara diam-diam tanpa mengikutinya karena yakin seluruh rekan kantor lain tentu juga mampu mengenali ciri tautan phishing',
        'E. Memperingatkan rekan seruangan agar tidak mengeklik tautan mencurigakan itu, memverifikasi domain pengirim, lalu segera melaporkan tangkapan layar surel ke tim TI/CSIRT'
      ],
      [2, 4, 3, 1, 5],
      'Respons phishing profesional: tahan klik seketika di tim sekitar Anda, cek alamat pengirim asli tanpa membalas atau membuka tautan, lalu eskalasikan bukti ke TI/CSIRT untuk blokir massal!'
    ],
    [
      'TKP HOTS - TIK & Keamanan Siber Panjang', 'tkp66-tik', 'SKD-TKP-X6612',
      'Unit Anda tiba-tiba mendapat instruksi menginput laporan kinerja kuartal berjalan ke versi aplikasi pelaporan baru yang diluncurkan kementerian pengampu tiga hari menjelang tenggat wajib unggah nasional. Antarmuka sistem baru terasa membingungkan, buku panduan resminya belum terbit utuh, dan mayoritas rekan sejawat lebih memilih menunda penginputan sembari menunggu pelatihan formal pekan depan walaupun berisiko melewati batas nasional. Sebagai ASN yang adaptif terhadap TIK sekaligus menjaga akuntabilitas pelaporan, tindakan paling konstruktif yang Anda ambil adalah...',
      [
        'A. Mengisi kolom-kolom angka perkiraan sementara saja di sistem baru agar tombol kirim aktif tepat waktu lalu merencanakan perbaikan angka riil melalui fitur revisi akhir bulan',
        'B. Mempelajari alur sistem baru lewat uji coba data contoh bersama narahubung resmi TI lalu menyusun panduan ringkas bergambar bagi tim',
        'C. Menyampaikan surat keberatan resmi dari unit kerja kepada kementerian pengampu agar batas waktu pelaporan nasional dimundurkan dua minggu demi memberi waktu pelatihan formal staf',
        'D. Menginput data bagian Anda sendiri lebih cepat tanpa membebani diri membantu rekan lain karena setiap pegawai wajib bertanggung jawab atas kapasitas literasi digital masing-masing',
        'E. Tetap mengunggah laporan melalui aplikasi versi lama yang sudah dikenal baik lalu mengirimkan file rekap PDF lewat surel sekretariat kementerian pengampu sebagai arsip pembanding'
      ],
      [1, 5, 3, 4, 2],
      'Adaptif TIK + kolaboratif: pelajari cepat secara mandiri via narahubung resmi tanpa menebak angka fiktif, lalu bagikan panduan ringkas agar satu tim bisa memenuhi tenggat tepat waktu!'
    ],

    // Profesionalisme (3)
    [
      'TKP HOTS - Profesionalisme Wacana Panjang', 'tkp66-profesional', 'SKD-TKP-X6613',
      'Saat menyusun rekapitulasi capaian Indikator Kinerja Utama (IKU) triwulan unit, Anda menemukan dua indikator layanan masih berada di angka 74% akibat gangguan pasokan mitra pengadaan, sedikit di bawah ambang minimal 80% untuk memperoleh tunjangan kinerja predikat terbaik. Seorang kolega senior yang membimbing penyusunan laporan mengusulkan agar definisi operasional pembagi populasi data dipersempit hanya menghitung permohonan tanpa kendala administratif agar persentase capaian otomatis naik menjadi 84%, dengan alasan metode tersebut masih tampak wajar secara angka. Sikap profesional berintegritas tinggi yang Anda tunjukkan adalah...',
      [
        'A. Mengikuti saran penyesuaian rumus dari kolega senior untuk triwulan ini saja sembari berkomitmen mengejar ketertinggalan pasokan lapangan secara penuh pada kuartal berikutnya',
        'B. Menunda penyerahan laporan capaian IKU selama satu minggu penuh sampai seluruh berkas terkendala selesai dirampungkan supaya angka akhir terukur asli mencapai di atas 80%',
        'C. Menyajikan angka capaian objektif 74% sesuai definisi operasional baku secara konsisten, dilengkapi uraian kendala nyata serta rencana aksi percepatan realistis kepada pimpinan',
        'D. Menolak saran kolega senior dengan nada keras di tengah rapat divisi agar seluruh pegawai muda tahu bahwa manipulasi definisi pembagi indikator sangat bertentangan dengan integritas',
        'E. Meminta izin atasan membagi laporan menjadi dua versi: angka 74% untuk arsip audit internal inspektorat dan angka 84% untuk dokumen paparan publik di situs resmi dinas'
      ],
      [2, 3, 5, 4, 1],
      'Profesionalisme berintegritas: JANGAN memanipulasi definisi pembagi/indikator demi memoles rapot hijau! Laporkan jujur 74% lengkap dengan analisis akar kendala & solusi konkret secara santun.'
    ],
    [
      'TKP HOTS - Profesionalisme Wacana Panjang', 'tkp66-profesional', 'SKD-TKP-X6614',
      'Anda sudah mengajukan izin cuti tahunan jauh-jauh hari untuk mendampingi operasi medis orang tua di luar kota dan telah membeli tiket perjalanan sebulan sebelumnya, serta seluruh tugas rutin telah Anda serah-terimakan rapi kepada pejabat pelaksana pengganti. Namun H-2 sebelum keberangkatan, terjadi temuan mendadak dalam reviu laporan keuangan instansi yang membutuhkan klarifikasi rinci atas kertas kerja yang Anda susun bulan lalu dalam batas waktu dua hari kerja. Tindakan profesional paling berimbang dan bertanggung jawab yang Anda ambil adalah...',
      [
        'A. Menghubungi atasan menjelaskan kondisi operasi keluarga, lalu menyiapkan dokumen bukti pendukung digital lengkap & mengikuti rapat klarifikasi secara daring sebelum keberangkatan',
        'B. Langsung membatalkan seluruh tiket keberangkatan serta izin cuti keluarga secara sepihak tanpa memberi tahu orang tua agar dapat hadir penuh mengawal rapat reviu hingga tuntas di kantor',
        'C. Tetap berangkat menunaikan cuti keluarga secara penuh sesuai hak cuti yang telah disetujui dan menyerahkan sepenuhnya urusan klarifikasi kertas kerja kepada rekan pengganti',
        'D. Meminta inspektorat mengundur agenda klarifikasi kertas kerja hingga sepuluh hari ke depan menunggu kepulangan Anda agar penjelasan berlangsung langsung secara tatap muka',
        'E. Menyerahkan kata sandi akun kerja pribadi Anda kepada rekan pelaksana harian supaya ia dapat masuk mengunduh seluruh dokumen draf laporan sendiri saat Anda di pesawat'
      ],
      [5, 3, 2, 4, 1],
      'Solutif tanpa mengabaikan amanah kerja atau privasi kredensial: siapkan dokumen & klarifikasi lengkap seketika/daring dengan koordinasi atasan, jangan bagikan password pribadi!'
    ],
    [
      'TKP HOTS - Profesionalisme Wacana Panjang', 'tkp66-profesional', 'SKD-TKP-X6615',
      'Karena efisiensi pegawai baru, Anda dan empat rekan satu subtim menanggung beban penyusunan delapan laporan pemeriksaan paralel dalam dua pekan. Anda menyadari salah satu anggota tim cenderung menyerahkan tugas yang hanya disalin tempel dari draf tahun lalu dan sering pulang lebih awal, sehingga dua anggota lain diam-diam harus mengulang pekerjaannya larut malam agar mutu laporan unit tidak jatuh saat diperiksa pimpinan. Bila Anda terus menutupi kelalaian itu diam-diam, tim terancam kelelahan kronis. Langkah kepemimpinan kerja profesional paling tepat yang Anda jalankan adalah...',
      [
        'A. Mengumpulkan bukti ketidaksesuaian laporan rekan tersebut lalu menyampaikannya langsung pada forum evaluasi atasan supaya ia segera diberi teguran disiplin tertulis pegawai',
        'B. Membiarkan saja bab hasil salin tempel rekan tersebut apa adanya terlampir pada laporan akhir unit supaya atasan langsung mengetahui siapa yang bekerja asal-asalan selama ini',
        'C. Berbagi lembur secara sukarela dengan dua rekan lain mengerjakan ulang seluruh bab laporan tersebut supaya hubungan keakraban di ruang kerja tetap terjaga harmonis menjelang akhir tahun',
        'D. Mengajak diskusi pribadi rekan tersebut secara terbuka namun menghormati dirinya mengenai standar mutu KKA, membagi ulang kontrol silang, dan berkonsultasi ke koordinator bila berulang',
        'E. Meminta pemindahan diri ke subtim pemeriksaan lain bulan depan karena merasa pola pembagian beban kerja dalam subtim berjalan tidak lagi menghargai kesetaraan usaha'
      ],
      [4, 1, 3, 5, 2],
      'Tegakkan standar mutu & akuntabilitas kerja sehat: dialog pribadi konstruktif lebih dulu dengan checklist jelas + peer review, eskalasi terukur jika berulang — jangan tutup-tutupi atau sabotase mutu tim!'
    ],

    // Anti-Radikalisme (3)
    [
      'TKP HOTS - Anti-Radikalisme Wacana Panjang', 'tkp66-radikal', 'SKD-TKP-X6616',
      'Anda masuk dalam grup percakapan informal lintas angkatan CPNS instansi. Belakangan, seorang anggota senior berlatar aktivis pengkaderan rutin membagikan tautan video ceramah terselubung dan esai panjang yang menyebut bahwa sistem negara berdasarkan Pancasila dan UUD 1945 adalah produk buatan manusia yang usang serta mengajak ASN berjuang menggantinya secara diam-diam dari dalam birokrasi. Sejumlah CPNS baru mulai menganggap pandangan tersebut sekadar kajian ilmiah bebas dan terpengaruh sikap apatis terhadap aturan netralitas serta sumpah jabatan ASN. Sikap tegas namun bijaksana untuk membendung penyusupan radikalisme ini adalah...',
      [
        'A. Segera keluar dari grup percakapan informal tersebut tanpa komentar agar jejak digital Anda bersih sepenuhnya dari tudingan ikut terlibat penyebaran paham anti-konstitusi',
        'B. Membalas dengan argumen panjang beradu tafsir teologis di grup hingga larut malam sampai pengirim tautan tersebut terbukti kalah debat serta mencabut tulisannya sendiri',
        'C. Menghimpun bukti tangkapan layar secara diam, memberi penguatan santun tentang kesetiaan sumpah ASN pada Pancasila & UUD 1945 di grup, serta melaporkan ke unit pengawasan resmi',
        'D. Memviralkan tangkapan layar percakapan dan identitas nama lengkap senior tersebut ke platform media sosial publik supaya mendapat pengawasan keras dari warganet seluruh Indonesia',
        'E. Menganggap hal tersebut sekadar kebebasan berpendapat pribadi selama pegawai bersangkutan masih hadir tepat waktu saat jam kerja serta tidak melakukan kekerasan fisik'
      ],
      [2, 3, 5, 1, 4],
      'Anti-radikalisme ASN: BUKAN pasif keluar grup atau doxing ke medsos! Luruskan netralitas & sumpah Pancasila secara berimbang + amankan bukti + lapor resmi berjenjang ke APIP/pimpinan!'
    ],
    [
      'TKP HOTS - Anti-Radikalisme Wacana Panjang', 'tkp66-radikal', 'SKD-TKP-X6617',
      'Pada pelaksanaan upacara peringatan hari besar nasional di halaman kantor instansi, Anda yang bertugas sebagai perwira barisan memerhatikan seorang pegawai muda berdiri di barisan paling belakang sengaja tidak ikut bersikap hormat saat pengibaran Sang Saka Merah Putih dan menggumam kepada rekannya bahwa penghormatan kepada bendera merupakan penyimpangan keyakinan yang tidak akan pernah ia lakukan selama hidup. Seusai upacara, ia justru mengajak dua pegawai magang berdiskusi mengenai pandangannya tersebut di area kantin gedung. Sebagai pembina kepegawaian sekaligus sesama abdi negara, sikap paling tepat yang Anda tempuh adalah...',
      [
        'A. Membentaknya langsung di tengah keramaian kantin dan memerintahkan dua pegawai magang segera bubar menjauhi pegawai muda itu sebelum pikirannya teracuni lebih lanjut',
        'B. Mengajak dialog empat mata dengan pendekatan empatik tentang makna simbol kebangsaan & sumpah ASN sesuai aturan PP Disiplin ASN, lalu melaporkan pembinaan ke unit kepegawaian',
        'C. Membiarkan tindakan pribadi tersebut karena menilai selama ia menuntaskan pekerjaan teknis komputer secara baik, ekspresi penolakan simbol upacara masuk wilayah keyakinan privat',
        'D. Mengambil foto jarak jauh dari balik kaca gedung lalu mengunggahnya ke grup pengawas lintas kementerian tanpa melakukan klarifikasi maupun pembinaan awal di internal kantor',
        'E. Memindahkan yang bersangkutan secara sepihak ke pos pengarsipan gudang terpencil tanpa penjelasan agar tidak memiliki interaksi dengan pegawai magang maupun unit lain'
      ],
      [3, 5, 1, 2, 4],
      'Sumpah setia PNS terikat NKRI, Pancasila & UUD 1945 (PP 94/2021): dekati lewat pembinaan dialog empat mata secara bermartabat sekaligus catat/laporkan resmi untuk pembinaan kepegawaian!'
    ],
    [
      'TKP HOTS - Anti-Radikalisme Wacana Panjang', 'tkp66-radikal', 'SKD-TKP-X6618',
      'Di komunitas hobi olahraga lintas unit instansi yang Anda ikuti, muncul oknum pengurus non-ASN yang baru-baru ini menyelipkan konten ajakan penggalangan donasi kemanusiaan yang setelah Anda telusuri tautannya justru mengarah ke rekening lembaga terafiliasi kelompok ekstremis terlarang di daftar pengawasan resmi negara, lengkap memakai nama komunitas kantor Anda agar terlihat meyakinkan. Rekan-rekan lain tampak antusias hendak bertransfer karena terdorong empati foto penderitaan korban bencana yang diunggahnya. Tindakan tanggap paling bertanggung jawab untuk menjaga kesatuan dan keamanan instansi adalah...',
      [
        'A. Menghubungi oknum pengurus itu meminta persentase rincian penyaluran dana sebelum memutuskan apakah penggalangan dana dapat dilanjutkan menggunakan nama instansi atau tidak',
        'B. Segera mentransfer donasi dalam nominal paling kecil saja untuk menjaga kerukunan pertemanan komunitas sembari menyarankan agar tautan penyaluran diganti memakai rekening pribadi',
        'C. Diam saja serta tidak ikut mentransfer tanpa perlu memberi tahu rekan lain karena setiap aparatur dewasa dianggap bertanggung jawab menanggung risiko pilihan transfer pribadinya',
        'D. Memblokir nomor kontak oknum pengurus non-ASN tersebut dari ponsel pribadi Anda dan mengajak sahabat terdekat membuat grup komunitas olahraga baru tandingan tanpa memberitahunya',
        'E. Meluruskan informasi kanal donasi legal negara, melarang pencatutan nama komunitas kantor, serta melapor ke pimpinan/APIP'
      ],
      [3, 1, 2, 4, 5],
      'Cegah pencatutan instansi & pendanaan ekstremisme: hentikan segera transfer lewat penjelasan berbasis fakta kanal donasi resmi negara + lindungi reputasi kantor + lapor pimpinan/APIP!'
    ]
  ];

  window.registerCPNSQuestions({ packId: 'skd_tiu_ultra_v66', bucket: 'SKD_TIU', questions: mkMc('SKD_TIU', 'TIU', TIU_V66) });
  window.registerCPNSQuestions({
    packId: 'skd_tkp_ultra_v66',
    bucket: 'SKD_TKP',
    questions: TKP_V66.map(([sub, fam, id, q, options, scores, trick]) => ({
      id, examType: 'SKD_TKP', category: 'TKP', sub, fam, q, options,
      ans: scores.indexOf(5), scores, trick, explanation: trick,
      level: 'HOTS', practice: 'GOCPNS'
    }))
  });
})();
