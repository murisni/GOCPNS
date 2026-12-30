/* ==========================================================================
   Rangkuman GOCPNS: Topik & Pola SKD, Rangkuman Visual, Poster Dinding,
   dan Bab Detail. Cetak A4 di browser serta unduh poster secara luring.
   ========================================================================== */
(function () {
  const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
  const PRINT_WIDTH = 2480, PRINT_HEIGHT = 3508;
  const PNG_WIDTH = 3508, PNG_HEIGHT = 4961;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const DATA = () => ({
    TWK: window.GOCPNS_RK_TWK,
    TIU: window.GOCPNS_RK_TIU,
    TKP: window.GOCPNS_RK_TKP
  });

  const getAllPosters = () => [
    ...(window.GOCPNS_POSTERS_TIU || []),
    ...(window.GOCPNS_POSTERS_TWK || []),
    ...(window.GOCPNS_POSTERS_TKP || [])
  ];
  const findAnyPoster = id => [
    ...getAllPosters(),
    ...(window.GOCPNS_POSTERS_NON_KISI || [])
  ].find(p => p.id === id);

  const state = {
    mode: 'patterns',        // 'patterns' | 'visual' | 'posters' | 'legacy'
    posterFilter: 'ALL',     // 'ALL' | 'TIU' | 'TWK' | 'TKP'
    exportTarget: 'TIU',     // 'TWK' | 'TIU' | 'TKP' | 'DERET' | 'ALL'
    exportLayout: 'normal'   // 'normal' | 'poster' | 'bw'
  };

  /* ------------------------------------------------------------------------
     1. DIAGRAM SVG INLINE (Termasuk Panah Lompatan Deret ×2, +6, −9, ÷3!)
     ------------------------------------------------------------------------ */
  const L = () => window.GOCPNS_POSTER_LIB;
  const wrapDiag = (w, h, inner, label) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}" font-family="${FONT}"><rect width="${w}" height="${h}" rx="10" fill="#f8fafc"/>${inner}</svg>`;

  const SECTION_POSTER_MAP = {
    'twk-pasal-28-29': 'twk-pasal-28-29',
    'twk-peta-uud': 'twk-uud-pasal-favorit',
    'twk-pancasila': 'twk-pancasila',
    'twk-nkri-otda': 'twk-nkri-otda',
    'twk-bela-negara': 'twk-bela-sejarah',
    'twk-integritas': 'twk-integritas-eyd',
    'twk-bahasa': 'twk-integritas-eyd',
    'tiu-deret-atlas': 'tiu-deret-master',
    'tiu-berhitung-kilat': 'tiu-pecahan-persen',
    'tiu-soal-cerita': 'tiu-jkw-kerja',
    'tiu-kuantitatif-peluang': 'tiu-venn-peluang',
    'tiu-verbal-figural': 'tiu-silogisme',
    'tkp-inti': 'tkp-ringkas'
  };

  const SVG_DIAGRAMS = {
    twkHakDanPemakzulan: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" width="760" height="220" role="img" aria-label="Bagan Pasal 14, Pasal 7B, dan Pasal 37 UUD 1945" font-family="${FONT}">
        <rect width="760" height="220" rx="14" fill="#fff"/>
        <rect x="10" y="12" width="240" height="196" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>
        <rect x="10" y="12" width="240" height="32" rx="10" fill="#be123c"/>
        <text x="130" y="33" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">PASAL 14 · HAK PRESIDEN</text>
        <rect x="24" y="58" width="212" height="60" rx="9" fill="#fff" stroke="#fb7185" stroke-width="1.5"/>
        <text x="130" y="80" text-anchor="middle" fill="#881337" font-size="13" font-weight="900">GRASI &amp; REHABILITASI</text>
        <text x="130" y="99" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">Pertimbangan: <tspan fill="#be123c" font-weight="900">MA</tspan> (G-R = MA)</text>
        <text x="130" y="113" text-anchor="middle" fill="#64748b" font-size="9.5">Individu · sesudah/pemulihan nama baik</text>
        <rect x="24" y="130" width="212" height="60" rx="9" fill="#fff" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="130" y="152" text-anchor="middle" fill="#075985" font-size="13" font-weight="900">AMNESTI &amp; ABOLISI</text>
        <text x="130" y="171" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">Pertimbangan: <tspan fill="#0284c7" font-weight="900">DPR</tspan> (A-A = DPR)</text>
        <text x="130" y="185" text-anchor="middle" fill="#64748b" font-size="9.5">Politik/umum · pengampunan &amp; henti proses</text>

        <rect x="262" y="12" width="246" height="196" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <rect x="262" y="12" width="246" height="32" rx="10" fill="#1d4ed8"/>
        <text x="385" y="33" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">PASAL 7B · PEMAKZULAN (D-M-M)</text>
        <rect x="292" y="56" width="186" height="34" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="385" y="77" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="900">1. DPR Mengajukan Pendapat</text>
        <path d="M385 90 L385 104" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#arrB)"/>
        <rect x="292" y="106" width="186" height="38" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="385" y="124" text-anchor="middle" fill="#92400e" font-size="12" font-weight="900">2. MK Memeriksa &amp; Memutus</text>
        <text x="385" y="138" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">(paling lama 90 hari)</text>
        <path d="M385 144 L385 158" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#arrB)"/>
        <rect x="292" y="160" width="186" height="34" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
        <text x="385" y="181" text-anchor="middle" fill="#14532d" font-size="12" font-weight="900">3. MPR Memutus Usul DPR</text>

        <rect x="520" y="12" width="230" height="196" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
        <rect x="520" y="12" width="230" height="32" rx="10" fill="#047857"/>
        <text x="635" y="33" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">PASAL 37 · UBAH UUD 1945</text>
        <rect x="538" y="58" width="194" height="34" rx="8" fill="#fff" stroke="#10b981" stroke-width="1.5"/>
        <text x="635" y="80" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="900">Usul: ≥ ⅓ anggota MPR</text>
        <rect x="538" y="101" width="194" height="34" rx="8" fill="#fff" stroke="#10b981" stroke-width="1.5"/>
        <text x="635" y="123" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="900">Hadir: ≥ ⅔ anggota MPR</text>
        <rect x="538" y="144" width="194" height="34" rx="8" fill="#fff" stroke="#10b981" stroke-width="1.5"/>
        <text x="635" y="166" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="900">Setuju: ≥ 50% + 1 anggota MPR</text>
        <text x="635" y="196" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="900">★ Bentuk NKRI tidak dapat diubah!</text>
        <defs><marker id="arrB" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1d4ed8"/></marker></defs>
      </svg>`,

    tiuDeretFlow: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 112" width="760" height="112" role="img" aria-label="Alur 10 detik mendeteksi pola deret angka" font-family="${FONT}">
        <rect width="760" height="112" rx="12" fill="#f8fafc"/>
        <defs><marker id="arrP" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6d28d9"/></marker></defs>
        ${[
          [12, '#6d28d9', '1. Beda tetap?', '+d / −d (Tangga)'],
          [162, '#0284c7', '2. Rasio tetap?', '×r / ÷k (Berlipat)'],
          [312, '#0d9488', '3. Naik tak rata?', 'Cek beda tingkat 2'],
          [462, '#d97706', '4. Pola berselang?', 'Pisah Ganjil/Genap'],
          [612, '#be123c', '5. Pola khusus', 'n² · Fibo · Siklus · Tabel']
        ].map(([x, col, t1, t2], idx) => `
          <rect x="${x}" y="18" width="136" height="76" rx="11" fill="#fff" stroke="${col}" stroke-width="2.2"/>
          <rect x="${x}" y="18" width="136" height="26" rx="9" fill="${col}"/>
          <text x="${x + 68}" y="35" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">${t1}</text>
          <text x="${x + 68}" y="68" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">${t2}</text>
          ${idx < 4 ? `<line x1="${x + 136}" y1="56" x2="${x + 148}" y2="56" stroke="#6d28d9" stroke-width="2.5" marker-end="url(#arrP)"/>` : ''}
        `).join('')}
      </svg>`,

    /* ---- Inline curved jump-arrow SVGs for EVERY Deret pattern card ---- */
    deretP1: () => wrapDiag(360, 88, L().arcSeq(8, 6, 344, [5, 9, 13, 17, 21], ['+4', '+4', '+4', '+4'], { r: 17, arcH: 26, color: '#6d28d9' }), 'Lompatan +4 tetap'),
    deretP2: () => wrapDiag(360, 88, L().arcSeq(8, 6, 344, [18, 11, 4, '−3', '−10'], ['−7', '−7', '−7', '−7'], { r: 17, arcH: 26, color: '#5b21b6' }), 'Lompatan −7 melewati nol'),
    deretP3: () => wrapDiag(360, 88, L().arcSeq(8, 6, 344, [3, 9, 27, 81, 243], ['×3', '×3', '×3', '×3'], { r: 17, arcH: 26, color: '#0284c7' }), 'Lompatan ×3 geometri'),
    deretP4: () => wrapDiag(360, 88, L().arcSeq(4, 6, 352, [4, '−8', 16, '−32', 64], ['×−2', '×−2', '×−2', '×−2'], { r: 16, arcH: 26, color: '#be123c', opFz: 10 }), 'Lompatan ×(−2) selang tanda'),
    deretP5: () => wrapDiag(360, 88, L().arcSeq(8, 6, 344, [160, 80, 40, 20, 10], ['÷2', '÷2', '÷2', '÷2'], { r: 17, arcH: 26, color: '#0369a1' }), 'Lompatan ÷2 rasio pecahan'),
    deretP6: () => wrapDiag(360, 88, L().arcSeq(4, 6, 352, [2, 3, 5, 9, 17, 33], ['+1', '+2', '+4', '+8', '+16'], { r: 15, arcH: 26, color: '#0d9488', opFz: 10 }), 'Selisih dikali 2'),
    deretP9: () => wrapDiag(360, 96, L().triArc(4, 16, 352, [1, 10, 100, 2, 20, 90, 3, 30, 80]), 'Tiga deret loncat'),
    deretP10: () => wrapDiag(360, 88, L().arcSeq(4, 6, 352, [4, 6, 12, 11, 13, 26], ['+2', '×2', '−1', '+2', '×2'], { r: 15, arcH: 26, color: '#b45309', opFz: 10 }), 'Siklus 3 operasi'),
    deretP11: () => wrapDiag(360, 92, L().fiboArc(6, 10, 348, [2, 4, 8, 14, 24, 40], 'Uₙ = Uₙ₋₁ + Uₙ₋₂ + 2'), 'Fibonacci modifikasi +2'),
    deretP15: () => wrapDiag(360, 88, L().arcSeq(4, 6, 352, [10, 12, 15, 20, 27, 38], ['+2', '+3', '+5', '+7', '+11'], { r: 15, arcH: 26, color: '#be123c', opFz: 10 }), 'Selisih bilangan prima'),
    deretP16: () => wrapDiag(360, 88, L().arcSeq(6, 6, 348, ['C(3)', 'F(6)', 'J(10)', 'O(15)', 'U(21)'], ['+3', '+4', '+5', '+6'], { r: 18, arcH: 26, color: '#047857', numFz: 10.5 }), 'Konversi deret huruf EJOTY'),

    tiuDeretTingkat2: () => wrapDiag(360, 122, L().tier2Arc(8, 12, 344, [5, 7, 12, 20, 31, 45], ['+2', '+5', '+8', '+11', '+14'], ['+3', '+3', '+3', '+3'], { r: 17, color: '#6d28d9' }) + `<text x="180" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Beda tingkat 2 tetap (+3) → beda berikutnya +14 → 31 + 14 = 45</text>`, 'Contoh deret selisih bertingkat dua'),
    tiuDeretSelang: () => wrapDiag(360, 122, L().altArc(6, 16, 348, [4, 50, 7, 45, 10, 40, 13, 35], '+3', '−5', { bw: 30, bh: 26 }) + `<text x="180" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Atas (ganjil): +3  |  Bawah (genap): −5 → posisi 8 = 35</text>`, 'Contoh deret selang-seling ganjil genap'),

    tiuKotakSegitiga: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 165" width="740" height="165" role="img" aria-label="Ilustrasi kotak angka 3x3, kotak ajaib, 4 sudut, dan segitiga angka" font-family="${FONT}">
        <rect width="740" height="165" rx="12" fill="#f8fafc"/>
        <g transform="translate(22,18)">
          <text x="66" y="0" text-anchor="middle" font-size="11.5" font-weight="900" fill="#4c1d95">Kotak 3×3 (K1 + K2 = K3)</text>
          ${[[3,5,8],[6,4,10],[7,9,'?']].map((row, r) => row.map((v, c) => `
            <rect x="${c*44}" y="${12+r*36}" width="44" height="36" fill="${v==='?'?'#fef3c7':'#fff'}" stroke="#475569" stroke-width="1.5"/>
            <text x="${c*44+22}" y="${12+r*36+24}" text-anchor="middle" font-size="15" font-weight="900" fill="${v==='?'?'#b45309':'#0f172a'}">${v}</text>
          `).join('')).join('')}
          <text x="66" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">? = 7 + 9 = 16</text>
        </g>
        <g transform="translate(202,18)">
          <text x="66" y="0" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">Kotak Ajaib (Jumlah = 3×Pusat)</text>
          ${[[11,16,9],[10,12,14],[15,8,'?']].map((row, r) => row.map((v, c) => `
            <rect x="${c*44}" y="${12+r*36}" width="44" height="36" fill="${v==='?'?'#fef3c7':(r===1&&c===1?'#e0f2fe':'#fff')}" stroke="#475569" stroke-width="1.5"/>
            <text x="${c*44+22}" y="${12+r*36+24}" text-anchor="middle" font-size="15" font-weight="900" fill="${v==='?'?'#b45309':(r===1&&c===1?'#0369a1':'#0f172a')}">${v}</text>
          `).join('')).join('')}
          <text x="66" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">3×12=36 → ? = 13</text>
        </g>
        <g transform="translate(390,18)">
          <text x="60" y="0" text-anchor="middle" font-size="11.5" font-weight="900" fill="#be123c">4 Sudut → Tengah</text>
          <rect x="10" y="16" width="100" height="100" rx="10" fill="#fff" stroke="#475569" stroke-width="1.8"/>
          <line x1="22" y1="28" x2="98" y2="104" stroke="#fda4af" stroke-dasharray="4 3" stroke-width="1.6"/>
          <line x1="98" y1="28" x2="22" y2="104" stroke="#93c5fd" stroke-dasharray="4 3" stroke-width="1.6"/>
          <text x="24" y="38" font-size="15" font-weight="900" fill="#0f172a">3</text>
          <text x="88" y="38" font-size="15" font-weight="900" fill="#0f172a">2</text>
          <text x="24" y="106" font-size="15" font-weight="900" fill="#0f172a">1</text>
          <text x="88" y="106" font-size="15" font-weight="900" fill="#0f172a">5</text>
          <circle cx="60" cy="66" r="22" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="60" y="72" text-anchor="middle" font-size="17" font-weight="900" fill="#881337">13</text>
          <text x="60" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">(3×5) − (2×1) = 13</text>
        </g>
        <g transform="translate(565,18)">
          <text x="72" y="0" text-anchor="middle" font-size="11.5" font-weight="900" fill="#047857">Segitiga (T×L) + R</text>
          <polygon points="72,22 18,112 126,112" fill="#fff" stroke="#475569" stroke-width="1.8"/>
          <text x="72" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">2</text>
          <text x="10" y="122" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">3</text>
          <text x="134" y="122" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">4</text>
          <circle cx="72" cy="82" r="20" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
          <text x="72" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#064e3b">10</text>
          <text x="72" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">(2×3) + 4 = 10</text>
        </g>
      </svg>`,

    tiuSegitigaJKW: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 132" width="700" height="132" role="img" aria-label="Segitiga Jarak Kecepatan Waktu serta rumus Papasan dan Menyusul" font-family="${FONT}">
        <rect width="700" height="132" rx="12" fill="#f8fafc"/>
        <g transform="translate(26,10)">
          <polygon points="82,6 8,108 156,108" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>
          <line x1="40" y1="64" x2="124" y2="64" stroke="#6d28d9" stroke-width="2"/>
          <line x1="82" y1="64" x2="82" y2="108" stroke="#6d28d9" stroke-width="2"/>
          <text x="82" y="50" text-anchor="middle" font-size="24" font-weight="900" fill="#4c1d95">J</text>
          <text x="58" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="#4c1d95">K</text>
          <text x="106" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="#4c1d95">W</text>
        </g>
        <text x="215" y="42" font-size="12.5" font-weight="900" fill="#4c1d95">• J = K × W</text>
        <text x="215" y="68" font-size="12.5" font-weight="900" fill="#4c1d95">• K = J ÷ W</text>
        <text x="215" y="94" font-size="12.5" font-weight="900" fill="#4c1d95">• W = J ÷ K</text>
        <rect x="336" y="14" width="170" height="104" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="421" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#075985">BERPAPASAN</text>
        <text x="421" y="58" text-anchor="middle" font-size="14" font-weight="900" fill="#0284c7">A →  ← B</text>
        <text x="421" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">t = Sisa Jarak</text>
        <text x="421" y="100" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">÷ (K₁ + K₂)</text>
        <rect x="518" y="14" width="170" height="104" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="603" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#92400e">MENYUSUL</text>
        <text x="603" y="58" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">B →→  A →</text>
        <text x="603" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">t = Jarak Awal</text>
        <text x="603" y="100" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">÷ (K_cepat − K_lambat)</text>
      </svg>`,

    tiuPapasan: () => wrapDiag(560, 190, `
      <defs><marker id="toward" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7Z" fill="#1d4ed8"/></marker></defs>
      <text x="280" y="26" text-anchor="middle" font-size="17" font-weight="850" fill="#0f172a">Papasan · mulai saat keduanya bergerak</text>
      <path d="M54 105H506" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M60 80H210 M500 80H312" stroke="#1d4ed8" stroke-width="3" marker-end="url(#toward)"/>
      <circle cx="60" cy="105" r="9" fill="#6d28d9"/>
      <circle cx="500" cy="105" r="9" fill="#047857"/>
      <text x="140" y="66" text-anchor="middle" font-size="14" font-weight="800" fill="#4c1d95">A · 40 km/jam</text>
      <text x="420" y="66" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">B · 50 km/jam</text>
      <text x="280" y="125" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">Sisa jarak 180 km saat B berangkat</text>
      <rect x="82" y="144" width="396" height="30" rx="8" fill="#dbeafe"/>
      <text x="280" y="164" text-anchor="middle" font-size="14" font-weight="850" fill="#1e3a8a">180 ÷ (40 + 50) = 2 jam sejak B berangkat</text>`,
      'Dua pelaju saling mendekat. Jarak 180 km dibagi jumlah laju 90 km per jam.'),

    tiuVenn: () => wrapDiag(520, 200, `
      <rect x="15" y="14" width="490" height="170" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
      <text x="32" y="39" font-size="15" font-weight="800" fill="#334155">40 siswa</text>
      <circle cx="211" cy="101" r="69" fill="#bfdbfe" fill-opacity=".75" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="311" cy="101" r="69" fill="#bbf7d0" fill-opacity=".73" stroke="#047857" stroke-width="2"/>
      ${[[184,15,'MTK saja'], [261,10,'Keduanya'], [339,10,'Fisika saja'], [449,5,'Di luar']].map(([x, n, label]) => `
        <text x="${x}" y="105" text-anchor="middle" font-size="24" font-weight="900" fill="#0f172a">${n}</text>
        <text x="${x}" y="128" text-anchor="middle" font-size="12" font-weight="750" fill="#334155">${label}</text>`).join('')}`,
      'Diagram Venn. 15 siswa hanya matematika, 10 keduanya, 10 hanya fisika, dan 5 tidak menyukai satu pun.'),

    twkHierarki: () => wrapDiag(490, 265,
      ['UUD 1945', 'Ketetapan MPR', 'UU / Perppu', 'Peraturan Pemerintah', 'Peraturan Presiden', 'Perda Provinsi', 'Perda Kabupaten/Kota']
        .map((label, i) => {
          const w = 210 + 42 * i, y = 15 + 31 * i;
          return L().pill((490 - w) / 2, y, w, 26, i < 3 ? '#9f1239' : '#1e3a8a', 'none', (i + 1) + ' · ' + label, '#fff', 13);
        }).join('') + '<text x="245" y="249" text-anchor="middle" font-size="11.5" font-weight="750" fill="#334155">Pasal 7 UU 12/2011 · Pasal 8 mengatur jenis peraturan lainnya</text>',
      'Hierarki peraturan sesuai Pasal 7 Undang-Undang 12 Tahun 2011.'),

    twkLembaga: () => wrapDiag(620, 230,
      [
        ['MPR', 'Perubahan dan penetapan UUD', '#9f1239'],
        ['DPR &amp; Presiden', 'Persetujuan bersama RUU', '#7c2d12'],
        ['DPD', 'Usulan RUU terkait daerah', '#85520a'],
        ['MA', 'Uji peraturan di bawah UU terhadap UU', '#1e40af'],
        ['MK', 'Uji UU terhadap UUD', '#075985'],
        ['BPK', 'Pemeriksaan keuangan negara', '#065f46']
      ].map(([head, detail, color], i) => {
        const x = 12 + (i % 2) * 302, y = 12 + Math.floor(i / 2) * 70;
        return `<rect x="${x}" y="${y}" width="294" height="64" rx="9" fill="#fff" stroke="${color}" stroke-width="2"/>
          ${L().fittedText(head, x + 12, y + 26, 270, { size: 16, fill: color })}
          ${L().fittedText(detail, x + 12, y + 48, 270, { size: 12.5 })}`;
      }).join(''), 'Peta singkat fungsi MPR, DPR, DPD, MA, MK, dan BPK.'),

    twkZonaLaut: () => wrapDiag(620, 210, L().seaZones(18, 18, 584), 'Laut teritorial, zona tambahan, dan ZEE diukur dari garis pangkal.'),

    tiuKubusFigural: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 176" width="680" height="176" role="img" aria-label="Jaring-jaring kubus pasangan sisi berhadapan dan contoh matriks XOR" font-family="${FONT}">
        <rect width="680" height="176" rx="12" fill="#f8fafc"/>
        <g transform="translate(36,16)">
          <text x="90" y="10" text-anchor="middle" font-size="12" font-weight="900" fill="#4c1d95">Jaring Kubus (Lompat 1 = Berhadapan)</text>
          <rect x="64" y="22" width="32" height="32" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="80" y="44" text-anchor="middle" font-size="15" font-weight="900" fill="#881337">A</text>
          <rect x="32" y="54" width="32" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="48" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">E</text>
          <rect x="64" y="54" width="32" height="32" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="80" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">B</text>
          <rect x="96" y="54" width="32" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="112" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">F</text>
          <rect x="64" y="86" width="32" height="32" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="80" y="108" text-anchor="middle" font-size="15" font-weight="900" fill="#881337">C</text>
          <rect x="64" y="118" width="32" height="32" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="80" y="140" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">D</text>
          <text x="150" y="45" font-size="11.5" font-weight="800" fill="#be123c">A ↔ C (Merah)</text>
          <text x="150" y="72" font-size="11.5" font-weight="800" fill="#1d4ed8">B ↔ D (Biru)</text>
          <text x="150" y="99" font-size="11.5" font-weight="800" fill="#b45309">E ↔ F (Kuning)</text>
          <text x="150" y="128" font-size="10" font-weight="700" fill="#64748b">Sepasang = tidak boleh</text>
          <text x="150" y="142" font-size="10" font-weight="700" fill="#64748b">tampak bareng di 3D!</text>
        </g>
        <line x1="340" y1="22" x2="340" y2="156" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>
        <g transform="translate(372,16)">
          <text x="132" y="10" text-anchor="middle" font-size="12" font-weight="900" fill="#047857">Trik Matriks XOR (Sama Hilang, Beda Muncul)</text>
          <rect x="10" y="34" width="66" height="66" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/>
          <line x1="20" y1="67" x2="66" y2="67" stroke="#0f172a" stroke-width="3.5"/>
          <line x1="43" y1="44" x2="43" y2="90" stroke="#0f172a" stroke-width="3.5"/>
          <text x="90" y="73" text-anchor="middle" font-size="22" font-weight="900" fill="#64748b">⊕</text>
          <rect x="104" y="34" width="66" height="66" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/>
          <line x1="114" y1="67" x2="160" y2="67" stroke="#0f172a" stroke-width="3.5"/>
          <circle cx="137" cy="67" r="14" fill="none" stroke="#0284c7" stroke-width="3.5"/>
          <text x="186" y="73" text-anchor="middle" font-size="22" font-weight="900" fill="#64748b">=</text>
          <rect x="200" y="34" width="66" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
          <line x1="233" y1="44" x2="233" y2="90" stroke="#0f172a" stroke-width="3.5"/>
          <circle cx="233" cy="67" r="14" fill="none" stroke="#0284c7" stroke-width="3.5"/>
          <text x="138" y="128" text-anchor="middle" font-size="10.8" font-weight="700" fill="#334155">Garis datar ada di K1 &amp; K2 → <tspan fill="#be123c" font-weight="900">HILANG</tspan></text>
          <text x="138" y="144" text-anchor="middle" font-size="10.8" font-weight="700" fill="#334155">Garis tegak &amp; lingkaran beda → <tspan fill="#15803d" font-weight="900">MUNCUL</tspan></text>
        </g>
      </svg>`,

    tkpTangga: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 164" width="740" height="164" role="img" aria-label="Tangga skor TKP 1 sampai 5" font-family="${FONT}">
        <rect width="740" height="164" rx="12" fill="#f8fafc"/>
        ${[
          [16, 90, 134, 62, '#64748b', 'SKOR 1', 'Pasif / Abai /', 'Melanggar aturan'],
          [158, 73, 134, 79, '#0d9488', 'SKOR 2', 'Mengeluh / Menunda /', 'Menolak tugas'],
          [300, 56, 134, 96, '#0284c7', 'SKOR 3', 'Ikut SOP minimal,', 'kurang inisiatif'],
          [442, 39, 134, 113, '#10b981', 'SKOR 4', 'Sopan &amp; melapor,', 'belum tuntas sistem'],
          [584, 22, 140, 130, '#d97706', 'SKOR 5 ★', 'Taat aturan + Solusi', '+ Koordinasi + Cegah!']
        ].map(([x, y, w, h, col, s, l1, l2]) => `
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col}"/>
          <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">${s}</text>
          <text x="${x + w / 2}" y="${y + 39}" text-anchor="middle" fill="#fff" font-size="10.2" font-weight="700">${l1}</text>
          <text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" fill="#fff" font-size="10.2" font-weight="700">${l2}</text>
        `).join('')}
      </svg>`
  };

  /* Auto-match sequence cards to curved jump-arrow diagrams! */
  const TITLE_TO_DIAG = [
    ['Pola 1 ·', 'deretP1'],
    ['Pola 2 ·', 'deretP2'],
    ['Pola 3 ·', 'deretP3'],
    ['Pola 4 ·', 'deretP4'],
    ['Pola 5 ·', 'deretP5'],
    ['Pola 6 ·', 'deretP6'],
    ['Pola 9 ·', 'deretP9'],
    ['Pola 10 ·', 'deretP10'],
    ['Pola 11 ·', 'deretP11'],
    ['Pola 15 ·', 'deretP15'],
    ['Pola 16 ·', 'deretP16']
  ];

  /* ------------------------------------------------------------------------
     2. RENDERER HTML RANGKUMAN VISUAL & GALERI 18 POSTER DINDING
     ------------------------------------------------------------------------ */
  function renderBlock(b, tone) {
    if (b.type === 'visual') {
      return `<figure class="rkv-fig${b.span === 2 ? ' span-2' : ''}" style="${b.span === 2 ? 'grid-column:1/-1' : ''}">
        ${b.svgDiagram && SVG_DIAGRAMS[b.svgDiagram] ? L().localSvgIds(SVG_DIAGRAMS[b.svgDiagram]()) :
          `<img src="${esc(b.img)}" alt="${esc(b.caption || '')}" loading="lazy">`}
        ${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}
      </figure>`;
    }
    if (b.type === 'pasalGrid') {
      return `<div class="rkv-card accent-twk" style="grid-column:1/-1">
        <div class="rkv-card-top">
          <h3 class="rkv-card-title">${b.title}</h3>
          <span class="rkv-badge hot">A–J + 29</span>
        </div>
        ${b.subtitle ? `<p class="rkv-core">${b.subtitle}</p>` : ''}
        <div class="rkv-pasal-grid">
          ${b.items.map(it => `<div class="rkv-pasal-card${it.tone ? ' ' + it.tone : ''}">
            <div class="rkv-pasal-num"><span>${esc(it.pasal)}</span><span class="rkv-pasal-key">${esc(it.key)}</span></div>
            <div class="rkv-pasal-body">${it.body}</div>
            ${it.tip ? `<div class="rkv-pasal-tip">${esc(it.tip)}</div>` : ''}
          </div>`).join('')}
        </div>
      </div>`;
    }
    // Upgrade plain seq chips to curved jump-arrow SVG when a diagram exists!
    let diagKey = b.svgDiagram;
    if (!diagKey && b.title && L()) {
      const hit = TITLE_TO_DIAG.find(([prefix]) => String(b.title).startsWith(prefix));
      if (hit) diagKey = hit[1];
    }
    const svgHtml = diagKey && SVG_DIAGRAMS[diagKey] ? `<figure class="rkv-fig">${L().localSvgIds(SVG_DIAGRAMS[diagKey]())}</figure>` : '';
    const seqHtml = !svgHtml && b.seq ? `<div class="rkv-seq-chips">${b.seq.map(([val, cls]) => `<span class="${cls === 'op' ? 'rkv-seq-op' : 'rkv-seq-n' + (cls ? ' ' + cls : '')}">${val}</span>`).join('')}</div>` : '';
    const tblHtml = b.table ? `<div class="rkv-tbl-wrap"><table class="rkv-tbl ${tone}"><thead><tr>${b.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const bulletsHtml = b.bullets ? `<ul class="rkv-list">${b.bullets.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
    const qaHtml = b.qa ? `<div class="rkv-qa">
      <div class="rkv-qa-lbl">⚡ Contoh Soal &amp; Cara Cepat</div>
      <div class="rkv-qa-q">${b.qa.q}</div>
      <div class="rkv-qa-a">✓ Jawaban: ${b.qa.a}</div>
      <div class="rkv-qa-fast"><b>Cara cepat:</b> ${b.qa.fast}</div>
    </div>` : '';
    return `<article class="rkv-card${b.span === 2 ? ' span-2' : ''}${b.accent ? ' accent-' + b.accent : ''}">
      <div class="rkv-card-top">
        <h3 class="rkv-card-title">${b.title}</h3>
        ${b.badge ? `<span class="rkv-badge ${b.badgeTone || tone}">${esc(b.badge)}</span>` : ''}
      </div>
      ${b.core ? `<p class="rkv-core">${b.core}</p>` : ''}
      ${seqHtml}
      ${svgHtml}
      ${b.formula ? `<div class="rkv-formula ${tone}">${b.formula}</div>` : ''}
      ${bulletsHtml}
      ${tblHtml}
      ${b.mnemonic ? `<div class="rkv-mnemonic">${b.mnemonic}</div>` : ''}
      ${qaHtml}
      ${b.trap ? `<div class="rkv-trap">${b.trap}</div>` : ''}
    </article>`;
  }

  function renderVisualDoc(doc, { forPrint = false } = {}) {
    if (!doc) return '';
    const grpPosters = getAllPosters().filter(p => p.group === doc.group);
    const bulkLabel = doc.group === 'TKP' ? '📄 Unduh Poster TKP (.pdf)' : `📄 Unduh SEMUA ${grpPosters.length} Poster ${doc.group} (.pdf)`;
    const hero = `<section class="rkv-hero ${doc.tone}">
      <div>
        <span class="rkv-hero-tag">${esc(doc.kicker)}</span>
        <h2 class="rkv-hero-title">${doc.title}</h2>
        <p class="rkv-hero-desc">${doc.desc}</p>
        <div class="rkv-hero-stats">${(doc.stats || []).map(s => `<span class="rkv-stat">✓ ${esc(s)}</span>`).join('')}</div>
        ${forPrint ? '' : `<div class="rkv-hero-acts">
          <button type="button" class="rkv-print-cta" onclick="window.GocpnsRangkuman.downloadGroupPdf('${doc.group}')">${bulkLabel}</button>
          <button type="button" class="rkv-mode-btn ${doc.tone}" onclick="window.GocpnsRangkuman.openPosterHub('${doc.group}')">🖼️ Galeri ${grpPosters.length} Poster ${doc.group}</button>
          <button type="button" class="rkv-mode-btn ${doc.tone}" onclick="window.GocpnsRangkuman.openExport('${doc.group}')">🖨️ Opsi Cetak</button>
        </div>`}
      </div>
      <div class="rkv-hero-imgwrap"><img src="${esc(doc.banner)}" alt="${esc(doc.bannerAlt || '')}"></div>
    </section>`;

    const nav = forPrint ? '' : `
      <div class="rkv-search-row">
        <input type="search" id="rkv-search" class="rkv-search" placeholder="Cari pola deret, pasal 28, pasal 29, rumus, atau kata kunci..." oninput="window.GocpnsRangkuman.filterVisual(this.value)" aria-label="Cari di Rangkuman Visual ${doc.group}">
        <span id="rkv-search-count" class="rkv-search-count">${doc.sections.length} bagian siap dipelajari</span>
      </div>
      <div class="rkv-nav" aria-label="Lompat cepat bagian">
        ${doc.sections.map(s => `<button type="button" class="rkv-nav-chip" onclick="window.GocpnsRangkuman.jump('${s.id}')">${esc(s.num)}. ${s.title.replace(/<[^>]+>/g, '')}</button>`).join('')}
      </div>`;

    const sections = doc.sections.map(s => {
      const pid = SECTION_POSTER_MAP[s.id];
      const pdfBtn = (!forPrint && pid)
        ? `<button type="button" class="rkv-sec-pdf" onclick="window.GocpnsRangkuman.downloadPosterPdf('${pid}')">📄 PDF Poster Ini</button>`
        : '';
      return `<section class="rkv-sec" id="rkv-${esc(s.id)}">
        <div class="rkv-sec-head ${doc.tone}">
          <div class="rkv-sec-no">${esc(s.num)}</div>
          <div class="rkv-sec-head-row">
            <div>
              <h3 class="rkv-sec-t">${s.title}</h3>
              ${s.subtitle ? `<p class="rkv-sec-s">${s.subtitle}</p>` : ''}
            </div>
            ${pdfBtn}
          </div>
        </div>
        <div class="rkv-grid cols-${s.cols || 1}">
          ${s.blocks.map(b => renderBlock(b, doc.tone)).join('')}
        </div>
      </section>`;
    }).join('');

    return hero + nav + `<div id="${forPrint ? '' : 'rkv-sections'}">${sections}</div>`;
  }

  function renderPosterHub(activeGroup) {
    const all = getAllPosters();
    const banner = activeGroup === 'TIU' ? 'img/rangkuman/banner-deret.jpg' : DATA()[activeGroup].banner;
    const bannerAlt = activeGroup === 'TIU' ? 'Ilustrasi pola deret angka' : DATA()[activeGroup].bannerAlt;
    const tiuN = all.filter(p => p.group === 'TIU').length;
    const twkN = all.filter(p => p.group === 'TWK').length;
    const tkpN = all.filter(p => p.group === 'TKP').length;
    const filter = state.posterFilter || activeGroup || 'ALL';
    const list = filter === 'ALL'
      ? [...all].sort((a, b) => (a.group === activeGroup ? -1 : b.group === activeGroup ? 1 : 0))
      : all.filter(p => p.group === filter);

    const filterPills = [
      ['ALL', `Semua (${all.length})`],
      ['TIU', `TIU (${tiuN})`],
      ['TWK', `TWK (${twkN})`],
      ['TKP', `TKP (${tkpN})`]
    ].map(([id, lbl]) => `<button type="button" class="rkv-mode-btn ${id === 'ALL' ? '' : id.toLowerCase()}${filter === id ? ' on' : ''}" onclick="window.GocpnsRangkuman.setPosterFilter('${id}')">${lbl}</button>`).join('');

    return `
      <div class="rkv-hero ${activeGroup.toLowerCase()}">
        <div>
          <span class="rkv-hero-tag">${all.length} POSTER DINDING PER-MATERI · ISO A4/A3</span>
          <h2 class="rkv-hero-title">Poster Ringkas untuk Belajar</h2>
          <p class="rkv-hero-desc">Lembar visual berisi rumus, contoh dan trik pilihan. Untuk daftar pola yang lengkap, buka Topik &amp; Pola.</p>
          <div class="rkv-bulk-row">
            <button type="button" class="rkv-bulk-btn tiu" onclick="window.GocpnsRangkuman.downloadGroupPdf('TIU')">📄 Unduh SEMUA TIU (${tiuN} hal.)</button>
            <button type="button" class="rkv-bulk-btn twk" onclick="window.GocpnsRangkuman.downloadGroupPdf('TWK')">📄 Unduh SEMUA TWK (${twkN} hal.)</button>
            <button type="button" class="rkv-bulk-btn tkp" onclick="window.GocpnsRangkuman.downloadGroupPdf('TKP')">📄 Poster TKP (${tkpN} hal.)</button>
            <button type="button" class="rkv-bulk-btn all" onclick="window.GocpnsRangkuman.downloadAllPostersPdf()">📦 Semua Poster (${all.length} hal.)</button>
          </div>
        </div>
        <div class="rkv-hero-imgwrap"><img src="${esc(banner)}" alt="${esc(bannerAlt)}"></div>
      </div>
      <div class="rkv-poster-filters" role="tablist" aria-label="Filter kategori poster">${filterPills}
        <button type="button" class="rkv-pbtn" style="flex:0 0 auto;margin-left:auto" onclick="window.GocpnsRangkuman.printTarget('${filter === 'ALL' ? 'POSTERS_ALL' : 'POSTERS_' + filter}', 'normal')">🖨️ Cetak ${filter === 'ALL' ? 'Semua' : filter} (Browser)</button>
      </div>
      <div class="rkv-poster-hub">
        ${list.map(p => `
          <div class="rkv-poster-card${p.id === 'tiu-deret-master' ? ' is-featured' : ''}">
            <div class="rkv-card-top">
              <h3 class="rkv-card-title">${p.title}</h3>
              <span class="rkv-badge ${p.group.toLowerCase()}">${p.id === 'tiu-deret-master' ? 'SUPER POSTER · ' : ''}${esc(p.group)}</span>
            </div>
            ${p.desc ? `<p class="rkv-poster-desc">${esc(p.desc)}</p>` : ''}
            <div class="rkv-poster-preview" onclick="window.GocpnsRangkuman.zoomPoster('${p.id}')" title="Klik untuk memperbesar poster">${p.svg()}</div>
            <div class="rkv-poster-acts">
              <button type="button" class="rkv-pbtn pdf" onclick="window.GocpnsRangkuman.downloadPosterPdf('${p.id}')">📄 Unduh PDF</button>
              <button type="button" class="rkv-pbtn pri" onclick="window.GocpnsRangkuman.downloadPosterPng('${p.id}')">🖼️ PNG HD</button>
              <button type="button" class="rkv-pbtn" onclick="window.GocpnsRangkuman.zoomPoster('${p.id}')">🔍 Perbesar</button>
              <button type="button" class="rkv-pbtn" onclick="window.GocpnsRangkuman.printSinglePoster('${p.id}')">🖨️ Cetak</button>
            </div>
          </div>`).join('')}
      </div>
      ${(window.GOCPNS_POSTERS_NON_KISI || []).length ? `<p class="mt-4 text-center text-xs text-slate-600">Poster di luar kisi-kisi resmi (Analogi Kata, Deret Huruf, Peluang, Kubus/Odd One Out, Kecukupan Data) dipisahkan ke <a href="#/non-kisi" class="font-bold text-primary underline">Non Kisi-Kisi →</a></p>` : ''}`;
  }

  function renderModeBar(grp) {
    const tone = grp.toLowerCase();
    const totalN = getAllPosters().length;
    return `
      <div class="rkv-bar">
        <div class="rkv-modes" role="group" aria-label="Pilih tampilan rangkuman">
          ${[['patterns', 'Topik &amp; Pola'], ['visual', 'Rangkuman Visual'], ['posters', `Poster Dinding (${totalN})`], ['legacy', 'Bab Detail']]
            .map(([id, label]) => `<button type="button" class="rkv-mode-btn ${tone}${state.mode === id ? ' on' : ''}" aria-pressed="${state.mode === id}" onclick="window.GocpnsRangkuman.setMode('${id}')">${label}</button>`).join('')}
        </div>
        <button type="button" class="rkv-print-cta" onclick="window.GocpnsRangkuman.openExport('${grp}')">🖨️ Cetak / Unduh PDF</button>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     3. ZERO-DEPENDENCY CANVAS -> REAL PDF 1.4 WRITER (Multi-Page 18 Poster!)
     ------------------------------------------------------------------------ */
  function svgToCanvas(svgMarkup, width, height) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          URL.revokeObjectURL(url);
          resolve(canvas);
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Gagal merender SVG poster ke kanvas.'));
      };
      img.src = url;
    });
  }

  function encodeCanvas(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => {
        canvas.width = 0;
        canvas.height = 0;
        if (blob) resolve(blob);
        else reject(new Error('Gagal menyimpan gambar poster.'));
      }, type, quality);
    });
  }

  function buildPdfBlobFromJpegs(pages) {
    // A4 points: 595.28 x 841.89 (same ratio as 1190 x 1684)
    const W = 595.28, H = 841.89;
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let pos = 0;
    const pushStr = s => { const b = enc.encode(s); chunks.push(b); pos += b.length; };
    const pushBytes = b => { chunks.push(b); pos += b.length; };
    const startObj = id => { offsets[id] = pos; pushStr(`${id} 0 obj\n`); };

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    const pageIds = [];
    let nextId = 3;
    const items = pages.map(p => {
      const pageId = nextId++;
      const contentId = nextId++;
      const imgId = nextId++;
      pageIds.push(pageId);
      return { ...p, pageId, contentId, imgId };
    });

    startObj(1); pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    startObj(2); pushStr(`<< /Type /Pages /Kids [${pageIds.map(id => id + ' 0 R').join(' ')}] /Count ${pageIds.length} >>\nendobj\n`);

    for (const it of items) {
      const content = `q\n${W.toFixed(2)} 0 0 ${H.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
      startObj(it.pageId);
      pushStr(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /XObject << /Im0 ${it.imgId} 0 R >> >> /Contents ${it.contentId} 0 R >>\nendobj\n`);
      startObj(it.contentId);
      pushStr(`<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);
      startObj(it.imgId);
      pushStr(`<< /Type /XObject /Subtype /Image /Width ${it.width} /Height ${it.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${it.blob.size} >>\nstream\n`);
      chunks.push(it.blob);
      pos += it.blob.size;
      pushStr('\nendstream\nendobj\n');
    }

    const xrefPos = pos;
    pushStr(`xref\n0 ${nextId}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < nextId; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(`trailer\n<< /Size ${nextId} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 2000);
  }

  async function downloadPostersAsPdf(posterList, filename) {
    if (!posterList || !posterList.length) return notify('Belum ada poster pada kategori ini.');
    const single = posterList.length === 1;
    notify(`Menyiapkan PDF (${posterList.length} halaman)…`);
    try {
      const pages = [];
      for (let i = 0; i < posterList.length; i++) {
        if (!single) notify(`Merender poster ${i + 1} dari ${posterList.length}…`);
        const canvas = await svgToCanvas(posterList[i].svg(), PRINT_WIDTH, PRINT_HEIGHT);
        const blob = await encodeCanvas(canvas, 'image/jpeg', 0.94);
        pages.push({ width: PRINT_WIDTH, height: PRINT_HEIGHT, blob });
      }
      const pdfBlob = buildPdfBlobFromJpegs(pages);
      triggerDownload(pdfBlob, filename);
      notify(`✓ Berhasil mengunduh ${filename} (${posterList.length} halaman)!`);
    } catch (e) {
      notify('Gagal membuat PDF otomatis. Gunakan tombol Cetak / Simpan PDF browser.');
    }
  }

  async function downloadPosterPng(posterId) {
    const p = findAnyPoster(posterId); if (!p) return;
    notify('Menyiapkan PNG 3508 × 4961 px…');
    try {
      const canvas = await svgToCanvas(p.svg(), PNG_WIDTH, PNG_HEIGHT);
      const blob = await encodeCanvas(canvas, 'image/png');
      triggerDownload(blob, p.filename + '.png');
      notify('PNG siap dicetak hingga ukuran A3 pada 300 dpi.');
    } catch (e) {
      notify('Gagal mengekspor gambar poster.');
    }
  }

  /* ------------------------------------------------------------------------
     4. CETAK BROWSER (VEKTOR), ZOOM MODAL & UNDUH HTML MANDIRI
     ------------------------------------------------------------------------ */
  function postersForTarget(target) {
    const all = getAllPosters();
    if (target === 'DERET') return all.filter(p => p.id === 'tiu-deret-master');
    if (target === 'TIU' || target === 'POSTERS_TIU') return all.filter(p => p.group === 'TIU');
    if (target === 'TWK' || target === 'POSTERS_TWK') return all.filter(p => p.group === 'TWK');
    if (target === 'TKP' || target === 'POSTERS_TKP') return all.filter(p => p.group === 'TKP');
    return all;
  }

  function buildPrintHtml(target) {
    const docs = DATA();
    const header = (title, sub) => `<div class="rkv-print-head"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div><div class="rkv-print-brand">GOCPNS · A4 SIAP CETAK</div></div>`;
    const footer = `<div class="rkv-print-foot">GOCPNS — Rangkuman Visual SKD CPNS · Tip cetak: kertas A4, aktifkan "Grafik latar / Background graphics".</div>`;

    if (String(target).startsWith('POSTERS_') || target === 'DERET') {
      return postersForTarget(target).map(p => `<div class="rkv-poster-page">${p.svg()}</div>`).join('');
    }
    if (target === 'ALL') {
      return ['TWK', 'TIU', 'TKP'].map((k, idx) =>
        `<div class="${idx ? 'rkv-page-break' : ''}">${header('Rangkuman Visual ' + k, docs[k].desc.replace(/<[^>]+>/g, ''))}${renderVisualDoc(docs[k], { forPrint: true })}${footer}</div>`
      ).join('');
    }
    const doc = docs[target] || docs.TIU;
    return `${header(doc.title.replace(/&amp;/g, '&'), doc.desc.replace(/<[^>]+>/g, ''))}${renderVisualDoc(doc, { forPrint: true })}${footer}`;
  }

  function ensurePrintSheet() {
    let sheet = document.getElementById('rk-print-sheet');
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'rk-print-sheet';
      sheet.className = 'rkv-print-sheet';
      document.body.appendChild(sheet);
    }
    return sheet;
  }

  function printHtmlContent(html, layout = 'normal', title = '') {
    if (document.body.classList.contains('rk-printing')) return;
    const sheet = ensurePrintSheet();
    const originalTitle = document.title;
    if (title) document.title = title;
    sheet.dataset.printMode = layout;
    sheet.innerHTML = html;
    document.body.classList.add('rk-printing');
    const clean = () => {
      document.body.classList.remove('rk-printing');
      if (title && document.title === title) document.title = originalTitle;
      sheet.innerHTML = '';
      window.removeEventListener('afterprint', clean);
    };
    window.addEventListener('afterprint', clean);
    const images = [...sheet.querySelectorAll('img')];
    images.forEach(img => { img.loading = 'eager'; });
    Promise.allSettled(images.map(img => Promise.resolve().then(() => img.decode?.()))).then(() => {
      if (!document.body.classList.contains('rk-printing')) { clean(); return; }
      try { window.print(); } catch (e) { clean(); notify('Gunakan Ctrl+P / menu Cetak browser.'); }
    });
  }

  async function downloadStandaloneHtml(target, layout) {
    const content = document.createElement('div');
    content.innerHTML = buildPrintHtml(target);
    const title = target === 'POSTERS_ALL' ? 'Poster Dinding SKD GOCPNS'
      : target === 'ALL' ? 'Rangkuman Lengkap SKD GOCPNS'
      : `Rangkuman ${target} GOCPNS`;
    const asset = async path => {
      const response = await fetch(path);
      if (!response.ok) throw new Error('Berkas tidak tersedia: ' + path);
      return response;
    };
    try {
      const css = await (await asset('css/rangkuman.css')).text();
      await Promise.all([...content.querySelectorAll('img')].map(async img => {
        const blob = await (await asset(img.getAttribute('src'))).blob();
        img.src = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        img.removeAttribute('loading');
      }));
      const fullHtml = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>
        body{font-family:${FONT};margin:0;padding:18px;background:#f1f5f9;color:#0f172a}
        #rk-print-sheet{display:block;max-width:960px;margin:0 auto;background:#fff;padding:20px;box-sizing:border-box}
        .top-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;max-width:960px;margin:0 auto 12px;padding:10px 16px;background:#0f172a;color:#fff;border-radius:12px}
        .top-bar button{padding:8px 16px;border:0;border-radius:8px;background:#f59e0b;color:#fff;font-weight:900;cursor:pointer}
        ${css}
        @media print{#rk-print-sheet{padding:0;max-width:none}}
      </style></head><body class="rk-printing"><div class="top-bar"><b>${esc(title)}</b><button onclick="window.print()">Cetak / Simpan PDF</button></div><main id="rk-print-sheet" class="rkv-print-sheet" data-print-mode="${esc(layout)}">${content.innerHTML}</main></body></html>`;
      const slug = `GOCPNS-Rangkuman-${target}-${layout}.html`;
      triggerDownload(new Blob([fullHtml], { type: 'text/html;charset=utf-8' }), slug);
      notify(`✓ File siap cetak ${slug} berhasil diunduh!`);
    } catch (e) {
      notify('Gagal membuat HTML siap cetak. Gunakan opsi Cetak atau PDF.');
    }
  }

  function zoomPoster(posterId) {
    const p = findAnyPoster(posterId); if (!p) return;
    let dlg = document.getElementById('dlg-rk-zoom');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'dlg-rk-zoom';
      dlg.className = 'modal modal-middle';
      document.body.appendChild(dlg);
    }
    dlg.innerHTML = `<div class="modal-box rkv-zoom-box">
      <div class="mb-2 flex items-center justify-between gap-2">
        <b class="truncate text-sm">${p.title}</b>
        <div class="flex shrink-0 gap-1.5">
          <button type="button" class="rkv-pbtn pdf" style="flex:none" onclick="window.GocpnsRangkuman.downloadPosterPdf('${p.id}')">📄 PDF</button>
          <button type="button" class="rkv-pbtn pri" style="flex:none" onclick="window.GocpnsRangkuman.downloadPosterPng('${p.id}')">🖼️ PNG</button>
          <button type="button" class="rkv-pbtn" style="flex:none" onclick="window.GocpnsRangkuman.printSinglePoster('${p.id}')">🖨️</button>
          <button type="button" class="btn btn-circle btn-ghost btn-sm text-white" onclick="document.getElementById('dlg-rk-zoom').close()" aria-label="Tutup">✕</button>
        </div>
      </div>
      <div class="rkv-zoom-svg">${p.svg()}</div>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    if (!dlg.open && typeof dlg.showModal === 'function') dlg.showModal();
    else if (!dlg.open) dlg.setAttribute('open', '');
  }

  /* ------------------------------------------------------------------------
     5. DIALOG CETAK / UNDUH MASSAL PDF
     ------------------------------------------------------------------------ */
  function ensureExportDialog() {
    let dlg = document.getElementById('dlg-rk-export');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'dlg-rk-export';
      dlg.className = 'modal modal-bottom sm:modal-middle';
      document.body.appendChild(dlg);
    }
    return dlg;
  }

  function paintExportDialog() {
    const dlg = ensureExportDialog();
    if (state.mode === 'patterns') {
      const groups = ['TWK', 'TIU', 'TKP', 'ALL'];
      dlg.innerHTML = `<div class="modal-box rkv-dlg-box">
        <div class="flex items-start justify-between gap-2">
          <div><h3 class="text-lg font-black">Cetak Topik &amp; Pola SKD</h3>
            <p class="text-sm">Pilih printer atau <b>Simpan sebagai PDF</b> pada dialog cetak.</p></div>
          <button type="button" class="btn btn-circle btn-ghost btn-sm" onclick="this.closest('dialog').close()" aria-label="Tutup">✕</button>
        </div>
        <div class="rkv-opt-grid">
          ${groups.map(cat => {
            const topics = skdSummary.catalog(cat);
            const label = cat === 'ALL' ? 'Semua SKD' : cat;
            const selected = state.exportTarget === cat;
            return `<button type="button" class="rkv-choice${selected ? ' on' : ''}" aria-pressed="${selected}" onclick="GocpnsRangkuman.setExport('exportTarget','${cat}')"><b>${label}</b><small>${topics.length} topik · ${topics.reduce((n, t) => n + t.patterns.length, 0)} pola</small></button>`;
          }).join('')}
        </div>
        <label class="rkp-ink"><input type="checkbox" ${state.exportLayout === 'bw' ? 'checked' : ''} onchange="GocpnsRangkuman.setExport('exportLayout', this.checked ? 'bw' : 'normal')"> Hemat tinta</label>
        <div class="rkv-exp-acts"><button type="button" class="rkv-exp-btn main" onclick="GocpnsRangkuman.execPrint()">Cetak / Simpan PDF A4</button></div>
      </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
      return;
    }
    const all = getAllPosters();
    const tiuN = all.filter(p => p.group === 'TIU').length;
    const twkN = all.filter(p => p.group === 'TWK').length;
    const tkpN = all.filter(p => p.group === 'TKP').length;
    const targets = [
      ['TIU', `Kumpulan Poster TIU (${tiuN} hal.)`, 'Deret Master dan topik pilihan TIU'],
      ['TWK', `SEMUA Poster TWK (${twkN} hal.)`, 'Pasal 28 &amp; 29, UUD, Pancasila, EYD V'],
      ['TKP', `Poster TKP Ringkas (${tkpN} hal.)`, 'Tangga skor 5 &amp; checklist modern'],
      ['ALL', `Semua Poster SKD (${all.length} hal.)`, 'Kumpulan poster TWK, TIU, dan TKP'],
      ['DERET', 'Super Poster Deret (1 hal.)', '18 pola deret pilihan dalam 1 lembar']
    ];
    const layouts = [
      ['normal', 'A4 Lega', 'Teks lebih besar'],
      ['poster', 'Padat (2 Kolom)', 'Artikel lebih ringkas'],
      ['bw', 'Hemat Tinta (Hitam-Putih)', 'Irit tinta printer rumahan']
    ];
    const selList = postersForTarget(state.exportTarget);
    dlg.innerHTML = `<div class="modal-box rkv-dlg-box">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="text-lg font-black text-slate-900">🖨️ Cetak / Unduh Poster PDF Per-Materi</h3>
          <p class="mt-0.5 text-xs text-slate-500">Unduh langsung sebagai PDF multi-halaman agar tinggal cetak &amp; tempel di dinding!</p>
        </div>
        <button type="button" class="btn btn-circle btn-ghost btn-sm" onclick="document.getElementById('dlg-rk-export').close()" aria-label="Tutup">✕</button>
      </div>
      <div class="mt-3 text-xs font-extrabold uppercase tracking-wide text-slate-500">1. Pilih Paket Poster / Materi</div>
      <div class="rkv-opt-grid">
        ${targets.map(([id, lbl, sub]) => `<button type="button" class="rkv-choice${state.exportTarget === id ? ' on' : ''}" onclick="window.GocpnsRangkuman.setExport('exportTarget','${id}')"><b>${lbl}</b><small>${sub}</small></button>`).join('')}
      </div>
      <div class="mt-3 text-xs font-extrabold uppercase tracking-wide text-slate-500">2. Tata Letak (khusus Cetak Teks / HTML)</div>
      <div class="rkv-opt-grid">
        ${layouts.map(([id, lbl, sub]) => `<button type="button" class="rkv-choice${state.exportLayout === id ? ' on' : ''}" onclick="window.GocpnsRangkuman.setExport('exportLayout','${id}')"><b>${lbl}</b><small>${sub}</small></button>`).join('')}
      </div>
      <div class="rkv-exp-note">
        💡 <b>Paling Praktis:</b> Klik tombol merah <b>"Unduh PDF Poster"</b> untuk langsung mendapat file <code>.pdf</code> berisi <b>${selList.length} halaman poster A4</b> siap dibawa ke percetakan atau dicetak di rumah!
      </div>
      <div class="rkv-exp-acts">
        <button type="button" class="rkv-exp-btn pdf" onclick="window.GocpnsRangkuman.execPosterPdf()">📄 Unduh PDF Poster (${selList.length} hal.)</button>
        <button type="button" class="rkv-exp-btn main" onclick="window.GocpnsRangkuman.execPrintPosters()">🖨️ Cetak Poster Vektor</button>
        <button type="button" class="rkv-exp-btn png" onclick="window.GocpnsRangkuman.execPrint()">🖨️ Cetak Versi Artikel</button>
        <button type="button" class="rkv-exp-btn" onclick="window.GocpnsRangkuman.execHtml()">⬇️ Unduh HTML Siap Cetak</button>
      </div>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  }

  function notify(msg) {
    if (typeof window.toast === 'function') { try { window.toast(msg); return; } catch (e) { /* abaikan */ } }
    let t = document.getElementById('rkv-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'rkv-toast';
      t.style.cssText = 'position:fixed;bottom:5.2rem;left:50%;transform:translateX(-50%);z-index:120;background:#0f172a;color:#fff;padding:.55rem 1rem;border-radius:999px;font-size:.82rem;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:90vw;text-align:center;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.hidden = true; }, 3200);
  }

  /* ------------------------------------------------------------------------
     6. MOUNT & API GLOBAL
     ------------------------------------------------------------------------ */
  let currentGroup = null;

  function paintActive() {
    const slot = document.getElementById('rkv-mount');
    if (!slot || !currentGroup) return;
    const bar = renderModeBar(currentGroup);
    const legacyEl = document.getElementById('rkg-legacy-wrap');
    if (state.mode === 'legacy') {
      slot.innerHTML = bar;
      if (legacyEl) legacyEl.hidden = false;
      return;
    }
    if (legacyEl) legacyEl.hidden = true;
    const render = { patterns: skdSummary.screen, posters: renderPosterHub, visual: group => renderVisualDoc(DATA()[group]) };
    const body = render[state.mode](currentGroup);
    slot.innerHTML = bar + body;
  }

  window.GOCPNS_RK_DIAGRAMS = SVG_DIAGRAMS;
  Object.defineProperty(window, 'GOCPNS_RK_POSTERS', { get: getAllPosters, configurable: true });

  window.GocpnsRangkuman = {
    supports: grp => ['TWK', 'TIU', 'TKP'].includes(grp) && Boolean(DATA()[grp]),
    mount(grp, opts = {}) {
      currentGroup = grp;
      if (opts.mode) state.mode = opts.mode;
      if (state.mode === 'posters') state.posterFilter = grp;
      paintActive();
    },
    setMode(mode) {
      state.mode = mode;
      if (mode === 'posters' && currentGroup) state.posterFilter = currentGroup;
      paintActive();
      const scr = document.getElementById('rk-scroll');
      if (scr) scr.scrollTop = 0;
    },
    expandPattern(details) {
      if (!details.open) return;
      const slot = details.querySelector('[data-rkp-example]');
      const pattern = skdPatterns.get(details.dataset.rkpPattern);
      if (pattern && slot && !slot.firstChild) slot.innerHTML = skdSummary.workedExample(pattern);
    },
    printPatterns(group, scope, layout) {
      const doc = skdSummary.printDocument(group, scope);
      if (doc) printHtmlContent(doc.html, layout, doc.title);
    },
    printWeakPatterns(patterns) {
      const doc = skdSummary.wallDocument(patterns);
      if (!doc) return;
      doc.used.forEach(markSeen);
      printHtmlContent(doc.html, 'normal', doc.title);
    },
    openPosterHub(grp) {
      state.mode = 'posters';
      state.posterFilter = grp || 'ALL';
      paintActive();
      const scr = document.getElementById('rk-scroll');
      if (scr) scr.scrollTop = 0;
    },
    setPosterFilter(grp) {
      state.posterFilter = grp;
      paintActive();
    },
    jump(id) {
      const el = document.getElementById('rkv-' + id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    filterVisual(val) {
      const root = document.getElementById('rkv-sections'); if (!root) return;
      const terms = String(val || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shownCards = 0, shownSecs = 0;
      root.querySelectorAll('.rkv-sec').forEach(sec => {
        const secTxt = (sec.querySelector('.rkv-sec-head')?.textContent || '').toLowerCase();
        const secMatch = terms.length > 0 && terms.every(w => secTxt.includes(w));
        let any = false;
        sec.querySelectorAll('.rkv-card, .rkv-fig').forEach(card => {
          if (card.closest('.rkv-card') && card.tagName === 'FIGURE') return;
          const ok = !terms.length || secMatch || terms.every(w => (card.textContent || '').toLowerCase().includes(w));
          card.hidden = !ok;
          if (ok) { any = true; shownCards++; }
        });
        sec.hidden = !any;
        if (any) shownSecs++;
      });
      const cnt = document.getElementById('rkv-search-count');
      if (cnt) cnt.textContent = terms.length ? `Ditemukan ${shownCards} kartu di ${shownSecs} bagian.` : `${shownSecs} bagian siap dipelajari`;
    },
    openExport(defaultTarget) {
      if (defaultTarget && ['TWK', 'TIU', 'TKP', 'ALL', 'DERET'].includes(defaultTarget)) {
        state.exportTarget = defaultTarget;
      } else if (currentGroup && ['TWK', 'TIU', 'TKP'].includes(currentGroup)) {
        state.exportTarget = currentGroup;
      }
      paintExportDialog();
      const dlg = ensureExportDialog();
      if (!dlg.open && typeof dlg.showModal === 'function') dlg.showModal();
      else if (!dlg.open) dlg.setAttribute('open', '');
    },
    setExport(key, val) {
      state[key] = val;
      paintExportDialog();
    },
    execPrint() {
      document.getElementById('dlg-rk-export')?.close?.();
      if (state.mode === 'patterns') {
        this.printPatterns(state.exportTarget, {}, state.exportLayout === 'bw' ? 'bw' : 'normal');
        return;
      }
      printHtmlContent(buildPrintHtml(state.exportTarget), state.exportLayout);
    },
    execPrintPosters() {
      document.getElementById('dlg-rk-export')?.close?.();
      const key = state.exportTarget === 'DERET' ? 'DERET' : (state.exportTarget === 'ALL' ? 'POSTERS_ALL' : 'POSTERS_' + state.exportTarget);
      printHtmlContent(buildPrintHtml(key), 'normal');
    },
    execPosterPdf() {
      document.getElementById('dlg-rk-export')?.close?.();
      const list = postersForTarget(state.exportTarget);
      const name = state.exportTarget === 'ALL' ? `GOCPNS-SEMUA-SKD-${list.length}-Poster.pdf`
        : state.exportTarget === 'DERET' ? 'GOCPNS-Super-Poster-Deret-Angka.pdf'
        : `GOCPNS-SEMUA-${state.exportTarget}-${list.length}-Poster.pdf`;
      downloadPostersAsPdf(list, name);
    },
    execHtml() {
      document.getElementById('dlg-rk-export')?.close?.();
      return downloadStandaloneHtml(state.exportTarget, state.exportLayout);
    },
    downloadPosterPdf(id) {
      const p = findAnyPoster(id);
      if (p) downloadPostersAsPdf([p], p.filename + '.pdf');
    },
    downloadGroupPdf(grp) {
      const list = getAllPosters().filter(p => p.group === grp);
      downloadPostersAsPdf(list, list.length === 1 ? list[0].filename + '.pdf' : `GOCPNS-SEMUA-${grp}-${list.length}-Poster.pdf`);
    },
    downloadAllPostersPdf() {
      const list = getAllPosters();
      downloadPostersAsPdf(list, `GOCPNS-SEMUA-SKD-${list.length}-Poster.pdf`);
    },
    downloadPosterPng,
    zoomPoster,
    printSinglePoster(id) {
      const p = findAnyPoster(id);
      if (p) printHtmlContent(`<div class="rkv-poster-page">${p.svg()}</div>`, 'normal');
    },
    printTarget(target, layout) {
      printHtmlContent(buildPrintHtml(target), layout);
    },
    cleanup() {
      document.body.classList.remove('rk-printing');
      document.getElementById('dlg-rk-export')?.close?.();
      document.getElementById('dlg-rk-zoom')?.close?.();
    }
  };
})();
