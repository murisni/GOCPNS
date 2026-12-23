/* ==========================================================================
   11 Poster Dinding Per-Materi TIU (ISO A-Series 1190 × 1684)
   Poster #1 = MASTER ALL-IN-ONE 18 POLA DERET ANGKA, TABEL, KOTAK & HURUF!
   ========================================================================== */
(function () {
  const L = window.GOCPNS_POSTER_LIB;
  if (!L) return;
  const { frame, card, fittedText, lines, qaBox, formulaBar, trapBar, arcSeq, tier2Arc, altArc, triArc, fiboArc, flowSteps, table, esc, pill } = L;

  const TIU_POSTERS = [
    /* ================= 1. MASTER DERET ANGKA (ALL 18 POLA IN 1 POSTER!) ================= */
    {
      id: 'tiu-deret-master',
      group: 'TIU',
      materi: 'Deret Angka & Huruf',
      title: 'TIU 01 · SUPER POSTER: Semua 18 Pola Deret Angka, Tabel, Kotak &amp; Huruf',
      desc: 'Seluruh tipe pola deret dalam 1 poster lengkap dengan gambar panah lompatan (×3, +6, ÷3, tingkat 2, ganjil-genap, siklus, Fibonacci, tabel indeks, kotak angka & huruf EJOTY).',
      filename: 'GOCPNS-TIU-01-Super-Poster-Deret-Angka-Lengkap',
      svg: () => {
        const colW = 362;
        const xs = [44, 414, 784];
        const mini = (c, y, h, col, head, visual, foot) =>
          card(xs[c], y, colW, h, col, head, visual + fittedText(foot, xs[c] + 12, y + h - 11, colW - 24, { size: 11.2 }), { headH: 27, headFz: 12.2, sw: 1.8 });

        const r1 = 248, h1 = 136;
        const r2 = 394, h2 = 136;
        const r3 = 540, h3 = 148;
        const r4 = 698, h4 = 148;
        const r5 = 856, h5 = 138;
        const r6 = 1004, h6 = 142;

        const body = `
          <text x="44" y="176" fill="#4c1d95" font-size="13.5" font-weight="900" letter-spacing="0.6">URUTAN CEK POLA · UJI DUGAAN PADA ANGKA YANG SUDAH DIKETAHUI</text>
          ${flowSteps(44, 184, 1102, [
            ['#6d28d9', '1. Beda tetap?', '+d / −d (Tangga)'],
            ['#0284c7', '2. Rasio tetap?', '×r / ÷k (Berlipat)'],
            ['#0d9488', '3. Beda berubah?', 'Cek beda tingkat 2'],
            ['#d97706', '4. Pola berselang?', 'Pisah Ganjil / Genap'],
            ['#be123c', '5. Pola khusus', 'n² · Fibo · Siklus · Tabel']
          ], 54)}

          <!-- ROW 1: Pola 1, 2, 3 -->
          ${mini(0, r1, h1, '#6d28d9', '1. Aritmatika (Beda Tetap / Tangga)',
            arcSeq(xs[0] + 6, r1 + 31, colW - 12, [7, 13, 19, 25, 31], ['+6', '+6', '+6', '+6'], { r: 16, arcH: 24, color: '#6d28d9', ansIdx: 3, opFz: 10.5, numFz: 12 }),
            'Cepat: d = 13−7 = +6 → 19+6 = 25 (cek: +6 = 31 ✓)'
          )}
          ${mini(1, r1, h1, '#5b21b6', '2. Aritmatika Turun &amp; Lewati Nol',
            arcSeq(xs[1] + 6, r1 + 31, colW - 12, [15, 6, '−3', '−12', '−21'], ['−9', '−9', '−9', '−9'], { r: 16, arcH: 24, color: '#5b21b6', opFz: 10.5, numFz: 11.5 }),
            'Cepat: d negatif (−9) → −12 − 9 = −21'
          )}
          ${mini(2, r1, h1, '#0284c7', '3. Geometri (Rasio Tetap / Berlipat)',
            arcSeq(xs[2] + 6, r1 + 31, colW - 12, [2, 6, 18, 54, 162], ['×3', '×3', '×3', '×3'], { r: 16, arcH: 24, color: '#0284c7', opFz: 10.5, numFz: 11.5 }),
            'Cepat: lonjak tajam → r = 6÷2 = 3 → 54×3 = 162'
          )}

          <!-- ROW 2: Pola 4, 5, 6 -->
          ${mini(0, r2, h2, '#be123c', '4. Rasio Negatif (Tanda + − + −)',
            arcSeq(xs[0] + 6, r2 + 31, colW - 12, [3, '−6', 12, '−24', 48, '−96'], ['×−2', '×−2', '×−2', '×−2', '×−2'], { r: 15, arcH: 24, color: '#be123c', opFz: 9.2, numFz: 10.6 }),
            'Cepat: uji hasil bagi bertanda → 48×(−2) = −96'
          )}
          ${mini(1, r2, h2, '#0369a1', '5. Rasio Pecahan (Pembagian Tetap)',
            arcSeq(xs[1] + 6, r2 + 31, colW - 12, [243, 81, 27, 9, 3], ['÷3', '÷3', '÷3', '÷3'], { r: 16, arcH: 24, color: '#0369a1', opFz: 10.5, numFz: 11.5 }),
            'Cepat: mengecil teratur → bagi 3 → 9 ÷ 3 = 3'
          )}
          ${mini(2, r2, h2, '#0d9488', '6. Selisih Berlipat (Contoh Selisih ×2)',
            arcSeq(xs[2] + 6, r2 + 31, colW - 12, [2, 3, 5, 9, 17, 33], ['+1', '+2', '+4', '+8', '+16'], { r: 15, arcH: 24, color: '#0d9488', opFz: 9.6, numFz: 11 }),
            'Cepat: selisih ikut ×2 (+1,+2,+4,+8,+16) → 17+16 = 33'
          )}

          <!-- ROW 3: Pola 7 (Tier 2), 8 (Alt 2), 9 (Tri 3) -->
          ${mini(0, r3, h3, '#7c3aed', '7. Selisih Bertingkat (Tingkat 2 Tetap)',
            tier2Arc(xs[0] + 6, r3 + 33, colW - 12, [5, 7, 12, 20, 31, 45], ['+2', '+5', '+8', '+11', '+14'], ['+3', '+3', '+3', '+3'], { r: 16, color: '#7c3aed' }),
            'Cepat: beda2=+3 → beda1=+14 → 31+14 = 45'
          )}
          ${mini(1, r3, h3, '#d97706', '8. Selang-Seling Ganjil–Genap (2 Jalur)',
            altArc(xs[1] + 4, r3 + 33, colW - 8, [4, 50, 7, 45, 10, 40, 13, 35], '+3', '−5', { bw: 30, bh: 25 }),
            'Cepat: naik-turun → pisah ganjil/genap! Pos.8 = 40−5 = 35'
          )}
          ${mini(2, r3, h3, '#047857', '9. Tiga Deret Loncat (3 Jalur)',
            triArc(xs[2] + 4, r3 + 42, colW - 8, [2, 5, 20, 4, 10, 18, 6, 15, 16]),
            'Cepat: panjang 8–12! Jalur 3 (pos 3,6,9): 20,18 → 16'
          )}

          <!-- ROW 4: Pola 10 (Siklus), 11 (Fibo), 12 (Tribonacci) -->
          ${mini(0, r4, h4, '#b45309', '10. Siklus Operasi Berulang',
            arcSeq(xs[0] + 6, r4 + 34, colW - 12, [4, 6, 12, 11, 13, 26], ['+2', '×2', '−1', '+2', '×2'], { r: 16, arcH: 26, color: '#b45309', opFz: 10, numFz: 11.5 })
            + `<text x="${xs[0] + 12}" y="${r4 + 114}" fill="#78350f" font-size="10.8" font-weight="700">Soal 2-siklus: 5, 10, 8, 16, 14, 28 → 26 (×2, −2)</text>`,
            'Cek apakah blok berisi 2, 3, atau 4 operasi.'
          )}
          ${mini(1, r4, h4, '#d97706', '11. Fibonacci &amp; Jumlah 2 Pendahulu + c',
            fiboArc(xs[1] + 6, r4 + 38, colW - 12, [2, 4, 8, 14, 24, 40], 'Rumus: Uₙ = Uₙ₋₁ + Uₙ₋₂ + 2')
            + `<text x="${xs[1] + 12}" y="${r4 + 114}" fill="#78350f" font-size="10.8" font-weight="700">Cek: 8−(2+4)=2 · 14−(4+8)=2 → 14+24+2 = 40</text>`,
            'Cepat: cek U₃ − (U₁+U₂) untuk temukan konstanta c!'
          )}
          ${mini(2, r4, h4, '#9a3412', '12. Tribonacci (Jumlah 3 Sebelumnya)',
            `<text x="${xs[2] + colW / 2}" y="${r4 + 54}" text-anchor="middle" fill="#7c2d12" font-size="12" font-weight="900">1, 2, 3  →  6  →  11  →  20  →  37</text>`
            + `<rect x="${xs[2] + 16}" y="${r4 + 66}" width="${colW - 32}" height="32" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>`
            + `<text x="${xs[2] + colW / 2}" y="${r4 + 86}" text-anchor="middle" fill="#7c2d12" font-size="11.5" font-weight="900">1+2+3=6 · 2+3+6=11 · 3+6+11=20</text>`
            + `<text x="${xs[2] + colW / 2}" y="${r4 + 114}" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="900">Maka: 6 + 11 + 20 = 37 ✓</text>`,
            'Cepat: Uₙ = Uₙ₋₁ + Uₙ₋₂ + Uₙ₋₃'
          )}

          <!-- ROW 5: Pola 13 (Kuadrat/Kubik), 14 (Pecahan), 15 (Prima) -->
          ${mini(0, r5, h5, '#4338ca', '13. Kuadrat, Kubik &amp; Koreksi (n²±c)',
            lines(xs[0] + 12, r5 + 48, [
              '▸ n²       : 1, 4, 9, 16, 25 → 36',
              '▸ n² + 2   : 3, 6, 11, 18, 27 → 38',
              '▸ n(n + 1) : 2, 6, 12, 20, 30 → 42',
              '▸ n³ − 1   : 0, 7, 26, 63, 124 → 215'
            ], { fz: 11.4, lh: 18 }),
            'Cepat: dekat 1,4,9,16,25? Cek n² ± c dulu!'
          )}
          ${mini(1, r5, h5, '#0f766e', '14. Deret Pecahan (Pisah Atas &amp; Bawah)',
            `<text x="${xs[1] + 16}" y="${r5 + 52}" fill="#0f766e" font-size="12" font-weight="900">Atas  (+2):  1 → 3 → 5 → 7 → 9</text>`
            + `<line x1="${xs[1] + 14}" y1="${r5 + 62}" x2="${xs[1] + colW - 14}" y2="${r5 + 62}" stroke="#94a3b8" stroke-width="1.5"/>`
            + `<text x="${xs[1] + 16}" y="${r5 + 80}" fill="#0369a1" font-size="12" font-weight="900">Bawah (×2):  2 → 4 → 8 → 16 → 32</text>`
            + `<rect x="${xs[1] + 16}" y="${r5 + 90}" width="${colW - 32}" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>`
            + `<text x="${xs[1] + colW / 2}" y="${r5 + 106}" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="900">Hasil: 9/32 ✓  (Desimal: ×10/100 dulu!)</text>`,
            'Cepat: jangan pusing pecahan, pecah 2 baris!'
          )}
          ${mini(2, r5, h5, '#be123c', '15. Deret Bilangan Prima &amp; Selisih Prima',
            arcSeq(xs[2] + 6, r5 + 31, colW - 12, [10, 12, 15, 20, 27, 38], ['+2', '+3', '+5', '+7', '+11'], { r: 15, arcH: 22, color: '#be123c', opFz: 10, numFz: 11 })
            + `<text x="${xs[2] + 12}" y="${r5 + 112}" fill="#881337" font-size="10.2" font-weight="800">Prima: 2,3,5,7,11,13,17,19,23,29,31,37 (1 bukan!)</text>`,
            'Cepat: 2 satu-satunya prima genap!'
          )}

          <!-- ROW 6: Pola 16 (Huruf), 17 (Kotak dan Segitiga) -->
          ${card(44, r6, 540, h6, '#047857', '16. Deret Huruf — Konversi ke Angka (EJOTY!)',
            arcSeq(52, r6 + 34, 340, ['C(3)', 'F(6)', 'J(10)', 'O(15)', 'U(21)'], ['+3', '+4', '+5', '+6'], { r: 18, arcH: 24, color: '#047857', opFz: 10, numFz: 10.2 })
            + lines(404, r6 + 52, [
              'E = 5   J = 10',
              'O = 15  T = 20',
              'Y = 25  (Z = 26)',
              '★ Setelah Z → A',
              '★ A↔Z, B↔Y (=27)'
            ], { fz: 11.4, lh: 17.5, color: '#064e3b', fw: 800 }),
            { headH: 28, headFz: 12.5, bg: '#ecfdf5', sw: 2 }
          )}
          ${card(598, r6, 548, h6, '#d97706', '17. Deret Kotak 3×3, Ajaib, 4 Sudut &amp; Segitiga',
            `<g transform="translate(614, ${r6 + 38})">
              ${[[3,5,8],[6,4,10],[7,9,'?']].map((rw,r)=>rw.map((v,c)=>`<rect x="${c*30}" y="${r*26}" width="30" height="26" fill="${v==='?'?'#fef3c7':'#fff'}" stroke="#475569" stroke-width="1.2"/><text x="${c*30+15}" y="${r*26+17}" text-anchor="middle" font-size="11.5" font-weight="900" fill="${v==='?'?'#b45309':'#0f172a'}">${v}</text>`).join('')).join('')}
              <text x="45" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">K1+K2=K3 (16)</text>
            </g>`
            + `<g transform="translate(724, ${r6 + 38})">
              ${[[11,16,9],[10,12,14],[15,8,'?']].map((rw,r)=>rw.map((v,c)=>`<rect x="${c*30}" y="${r*26}" width="30" height="26" fill="${v==='?'?'#fef3c7':(r===1&&c===1?'#e0f2fe':'#fff')}" stroke="#475569" stroke-width="1.2"/><text x="${c*30+15}" y="${r*26+17}" text-anchor="middle" font-size="11" font-weight="900" fill="${v==='?'?'#b45309':'#0f172a'}">${v}</text>`).join('')).join('')}
              <text x="45" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Σ=3×12=36 (13)</text>
            </g>`
            + lines(830, r6 + 52, [
              '▸ Kotak 3×3: uji 2 baris dulu!',
              '▸ Ajaib 3×3: Σ = 3 × Pusat',
              '▸ 4 Sudut→Tengah: Σ | (KA·KaB−KaA·KB)',
              '▸ Segitiga: T+L+R | (T×L)+R | (T+L)×R',
              '★ Contoh: (3×5)−(2×1)=13 · (2×3)+4=10'
            ], { fz: 10.6, lh: 17 }),
            { headH: 28, headFz: 12.5, bg: '#fffbeb', sw: 2 }
          )}

          <!-- ROW 7: FULL WIDTH PATTERN 18 = DERET TABEL INDEKS LOMPAT (7 VARIASI + DIAGRAM GARIS LOMPAT!) -->
          ${card(44, 1158, 1102, 294, '#1d4ed8', '18. DERET TABEL INDEKS LOMPAT · 7 VARIASI',
            `<!-- Visual Number Line Jump -->
             <g transform="translate(64,1202)">
               <rect x="0" y="0" width="1062" height="58" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
               <line x1="56" y1="36" x2="1006" y2="36" stroke="#1d4ed8" stroke-width="2.5"/>
               ${[[90,'U₄ = 10'],[370,'U₉ = 25'],[650,'U₁₂ = 34 ✓'],[940,'Jika mundur']].map(([px,lbl],i)=>`
                 <circle cx="${px}" cy="36" r="7" fill="${i===2?'#16a34a':'#1d4ed8'}"/>
                 <text x="${px}" y="53" text-anchor="middle" font-size="11.5" font-weight="900" fill="${i===2?'#14532d':'#1e3a8a'}">${lbl}</text>
               `).join('')}
               <path d="M95 30 Q230 2 365 30" fill="none" stroke="#1d4ed8" stroke-width="2"/>
               <text x="230" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#1e3a8a">+5 lompatan (+15) → d = +3/langkah</text>
               <path d="M375 30 Q510 2 645 30" fill="none" stroke="#16a34a" stroke-width="2.2"/>
               <text x="510" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">+3 lompatan → 25 + 3×3 = 34</text>
               <text x="802" y="21" text-anchor="middle" font-size="10.8" font-weight="900" fill="#be123c">n &lt; k ⇒ jarak NEGATIF!</text>
             </g>`
            + table(60, 1268, 1070, [225, 365, 480],
              ['Variasi Deret Tabel', 'Rumus Kunci (Urutkan Indeks Dulu!)', 'Contoh Akurat &amp; Cara Cepat'],
              [
                ['1. Indeks lompat acak', 'd = (Uⱼ − Uᵢ) ÷ (j − i)   |   Uₙ = Uₖ + (n−k)·d', 'U₄=10, U₉=25 → d=15÷5=3 → U₁₂ = 25+3×3 = 34'],
                ['2. Mundur sampai negatif', 'Jika n &lt; k, t = (n−k) bertanda NEGATIF', 'U₁₀=20, d=7 → U₆ = 20 + (−4)×7 = −8'],
                ['3. Turun melewati nol', 'd &lt; 0: makin ke kanan makin kecil', 'U₂=18, U₆=−2 → d=−20÷4=−5 → U₁₀ = −2+4×(−5)=−22'],
                ['4. Cari nomor suku (n)', 'n = k + (Uₙ − Uₖ) ÷ d   (d ≠ 0)', 'U₅=12, d=4, cari n saat Uₙ=52 → n = 5+40÷4 = 15'],
                ['5. Ganjil &amp; genap terpisah', 'Lompatan satu paritas = (j − i) ÷ 2  [÷2!]', 'U₃=5, U₇=17 (2 lomp. ganjil) → d=6 → U₁₁ = 29'],
                ['6. Siklus 2 / 3 beda', 'Net 1 putaran = d₁+d₂(+d₃); + sisa langkah', 'U₁=10, (+6, −2) net +4/2 step → U₉ = 26, U₁₀ = 32'],
                ['7. Beda kedua tetap (c)', 'd = Uₖ₊₁−Uₖ, t = n−k  |  Uₙ = Uₖ + t·d + t(t−1)·c ÷ 2', 'U₁=2, U₂=5(+3), U₃=10(+5) c=2 → U₆(t=5) = 37']
              ], { headH: 25, rowH: 22, headBg: '#1e3a8a', altBg: '#eff6ff', fz: 10.6, hlLast: true }),
            { headH: 32, headFz: 13.5, sw: 2.2 }
          )}

          <!-- BOTTOM REFERENCE STRIP -->
          ${card(44, 1466, 362, 140, '#6d28d9', 'HAFAL KUADRAT (11²–20²)',
            lines(58, 1516, [
              '11² = 121    12² = 144    13² = 169',
              '14² = 196    15² = 225    16² = 256',
              '17² = 289    18² = 324    19² = 361',
              '20² = 400    25² = 625    (akhiran 5: n(n+1)25)'
            ], { fz: 11.4, lh: 21, fw: 800 }), { headH: 28, headFz: 12.2, bg: '#f5f3ff' })}
          ${card(414, 1466, 362, 140, '#be123c', 'HAFAL KUBIK (1³–8³) &amp; PRIMA',
            lines(428, 1516, [
              '1³=1 · 2³=8 · 3³=27 · 4³=64',
              '5³=125 · 6³=216 · 7³=343 · 8³=512',
              'Prima: 2, 3, 5, 7, 11, 13, 17, 19,',
              '23, 29, 31, 37, 41, 43, 47'
            ], { fz: 11.4, lh: 21, fw: 800 }), { headH: 28, headFz: 12.2, bg: '#fff1f2' })}
          ${card(784, 1466, 362, 140, '#0f172a', 'ATURAN EMAS SAAT UJIAN',
            lines(798, 1516, [
              '✓ Selalu cek 2 langkah berturut (uji pola!)',
              '✓ Naik-turun tajam → pisah ganjil &amp; genap',
              '✓ Deret tabel → WAJIB urutkan indeks dulu',
              '✓ Buntu &gt; 60 detik → tandai &amp; lanjut!'
            ], { fz: 11.4, lh: 21, fw: 800 }), { headH: 28, headFz: 12.2, bg: '#f1f5f9' })}
        `;
        return frame('#6d28d9', '#4c1d95', 'POSTER MASTER TIU · 01 DARI 11', 'SEMUA 18 POLA DERET ANGKA &amp; HURUF', 'Lengkap dengan gambar panah lompatan (×3, +6, ÷3, tingkat 2, ganjil-genap, siklus, Fibonacci, tabel &amp; kotak angka)', 'TIU · 01/11', body, 'GOCPNS Super Poster Deret · Cetak A3/A4 agar semua panah lompatan &amp; rumus terbaca jelas dari meja belajar');
      }
    },

    /* ================= 2. PECAHAN, PERSEN, DESIMAL, KPK & FPB ================= */
    {
      id: 'tiu-pecahan-persen',
      group: 'TIU',
      materi: 'Pecahan, Persen & KPK/FPB',
      title: 'TIU 02 · Pecahan, Persen, Desimal, Teleskopik &amp; KPK/FPB',
      desc: 'Visual potongan pie pecahan, tabel hafal sekali, trik kali silang, desimal berulang, pecahan teleskopik & KPK/FPB lengkap soal.',
      filename: 'GOCPNS-TIU-02-Pecahan-Persen-KPK-FPB',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 232, '#4338ca', 'VISUAL POTONGAN PECAHAN — HAFAL SEKALI SEUMUR HIDUP!',
            [['1/2', '50%', '0,5', 0.5, '#6366f1'], ['1/3', '33,3%', '0,33…', 1/3, '#0ea5e9'], ['1/4', '25%', '0,25', 0.25, '#10b981'], ['1/5', '20%', '0,2', 0.2, '#f59e0b'], ['1/8', '12,5%', '0,125', 0.125, '#e11d48']].map(([fr, pc, dc, ratio, col], i) => {
              const cx = 152 + i * 222, cy = 290, r = 56;
              const ang = ratio * 2 * Math.PI - Math.PI / 2;
              const x2 = cx + r * Math.cos(ang), y2 = cy + r * Math.sin(ang);
              const large = ratio > 0.5 ? 1 : 0;
              return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
                <path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col}"/>
                <text x="${cx}" y="${cy + 78}" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="900">${fr} = ${pc}</text>
                <text x="${cx}" y="${cy + 96}" text-anchor="middle" fill="#475569" font-size="12.5" font-weight="700">(${dc})</text>`;
            }).join(''), { bg: '#eef2ff' })}

          ${card(44, 424, 540, 356, '#0284c7', 'TABEL KONVERSI PECAHAN = PERSEN = DESIMAL',
            table(60, 474, 508, [100, 120, 100, 188],
              ['Pecahan', 'Persen', 'Desimal', 'Kelipatan Cepat'],
              [
                ['1/2', '50%', '0,5', '3/2 = 150%'],
                ['1/3', '33,33%', '0,333…', '2/3 = 66,67%'],
                ['1/4', '25%', '0,25', '3/4 = 75%'],
                ['1/5', '20%', '0,2', '2/5=40% · 4/5=80%'],
                ['1/6', '16,67%', '0,1666…', '5/6 = 83,33%'],
                ['1/8', '12,5%', '0,125', '3/8=37,5 · 5/8=62,5 · 7/8=87,5'],
                ['1/9', '11,11%', '0,111…', '2/9 = 22,22% · 4/9 = 44,44%'],
                ['1/11', '9,09%', '0,0909…', '3/11 = 27,27%']
              ], { headH: 28, rowH: 30, headBg: '#0369a1', altBg: '#e0f2fe', fz: 11.4, hlLast: true }), { bg: '#f0f9ff' })}

          ${card(606, 424, 540, 356, '#7c3aed', 'TRIK KALI SILANG, BAGI PECAHAN &amp; DESIMAL BERULANG',
            `<rect x="626" y="476" width="500" height="106" rx="10" fill="#fff" stroke="#a78bfa" stroke-width="1.8"/>
             <text x="876" y="498" text-anchor="middle" fill="#4c1d95" font-size="13.5" font-weight="900">Bandingkan 5/7 vs 8/11 (KALI SILANG!)</text>
             <text x="720" y="534" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="900">5 / 7</text>
             <text x="876" y="534" text-anchor="middle" fill="#6d28d9" font-size="18" font-weight="900">vs</text>
             <text x="1030" y="534" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="900">8 / 11</text>
             <path d="M748 524 L992 524" stroke="#6d28d9" stroke-width="1.8" stroke-dasharray="4 3"/>
             <text x="720" y="566" text-anchor="middle" fill="#be123c" font-size="14" font-weight="900">5 × 11 = 55</text>
             <text x="876" y="566" text-anchor="middle" fill="#15803d" font-size="15" font-weight="900">&lt;</text>
             <text x="1030" y="566" text-anchor="middle" fill="#15803d" font-size="14" font-weight="900">7 × 8 = 56 ✓</text>`
            + lines(626, 610, [
              '▸ Bagi pecahan: balik pembagi!   (a/b) ÷ (c/d) = (a/b) × (d/c)',
              '▸ Desimal berulang 1 digit:  0,aaa… = a / 9   (0,777… = 7/9)',
              '▸ Desimal berulang 2 digit:  0,abab… = ab / 99',
              '▸ Contoh: 0,272727… = 27 / 99 = 3 / 11 (bagi FPB = 9!)',
              '▸ Urut pecahan sama selisih: makin besar angkanya = makin besar!'
            ], { fz: 12.6, lh: 26 })
            + trapBar(626, 730, 500, 34, '⚠ Jebakan: 0,2727… = 27/99 (BUKAN 27/100)!'), { bg: '#f5f3ff' })}

          ${card(44, 798, 540, 396, '#047857', 'PECAHAN TELESKOPIK (SALING CORET TENGAH!)',
            formulaBar(64, 852, 500, 44, '1 ÷ (n(n+1))  =  1/n  −  1/(n+1)', '#047857', '#d1fae5', '#064e3b', 16)
            + `<rect x="64" y="910" width="500" height="84" rx="10" fill="#fff" stroke="#6ee7b7" stroke-width="1.8"/>
               <text x="314" y="936" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">(1 − ½) + (½ − ⅓) + (⅓ − ¼) + (¼ − ⅕)</text>
               <line x1="150" y1="932" x2="212" y2="932" stroke="#be123c" stroke-width="2.5"/>
               <line x1="252" y1="932" x2="314" y2="932" stroke="#be123c" stroke-width="2.5"/>
               <line x1="352" y1="932" x2="414" y2="932" stroke="#be123c" stroke-width="2.5"/>
               <text x="314" y="966" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="800">Tengah saling habis mencoret!</text>
               <text x="314" y="984" text-anchor="middle" fill="#14532d" font-size="14" font-weight="900">Tersisa ujung awal − ujung akhir = 1 − ⅕ = 4/5 ✓</text>`
            + qaBox(64, 1012, 500, 162,
              ['Hitung: 1/(1×2) + 1/(2×3) + … + 1/(9×10)'],
              '9/10',
              ['Tulis: (1 − 1/2) + (1/2 − 1/3) + … + (1/9 − 1/10).', 'Coret tengah → 1 − 1/10 = 9/10 (selesai 3 detik!).', 'Rumus umum n suku: n / (n + 1)!']),
            { bg: '#ecfdf5' })}

          ${card(606, 798, 540, 396, '#d97706', 'KPK (BERIMPIT) vs FPB (BAGI RATA)',
            table(626, 850, 500, [110, 195, 195],
              ['Aspek', 'KPK (Kelipatan)', 'FPB (Pembagi)'],
              [
                ['Ciri soal', 'Bertemu lagi, bersama, jadwal', 'Bagi sama banyak, paket'],
                ['Faktor prima', 'SEMUA prima · pangkat BESAR', 'Prima SAMA · pangkat KECIL'],
                ['Contoh 12 &amp; 18', '2²×3² = 36', '2¹×3¹ = 6']
              ], { headH: 28, rowH: 34, headBg: '#b45309', altBg: '#fef3c7', fz: 11.4, hlLast: false })
            + qaBox(626, 996, 500, 178,
              ['Lampu A nyala tiap 6 mnt, B tiap 10 mnt. Menyala', 'bersama pukul 08.00. Kapan menyala bersama lagi?'],
              'Pukul 08.30',
              ['Ada kata "bersama lagi" → pakai KPK(6, 10).', '6 = 2×3, 10 = 2×5 → KPK = 2×3×5 = 30 menit.', '08.00 + 30 menit = 08.30 ✓']),
            { bg: '#fffbeb' })}

          ${qaBox(44, 1218, 1102, 166,
            ['LATIHAN KILAT 1: Hitung cepat  37,5% × 64 + 62,5% × 16 = …'],
            '34',
            ['Ubah pakai tabel hafal: 37,5% = 3/8 dan 62,5% = 5/8!', 'Hitung: (3/8 × 64) + (5/8 × 16) = (3 × 8) + (5 × 2) = 24 + 10 = 34 ✓ (tanpa perkalian desimal!)'],
            { fz: 15, lh: 24 })}

          ${qaBox(44, 1404, 1102, 190,
            ['LATIHAN KILAT 2: Urutkan dari terkecil → terbesar:  3/4 , 5/7 , 0,72 , 70%'],
            '70% < 5/7 < 0,72 < 3/4',
            ['Ubah semua ke persen (2 angka desimal):', '▸ 3/4 = 75%    ▸ 5/7 ≈ 71,43% (500÷7)    ▸ 0,72 = 72%    ▸ 70% = 70%', 'Langsung urutkan: 70% < 71,43% < 72% < 75% → selesai 10 detik!'],
            { bg: '#f5f3ff', border: '#7c3aed', fz: 15, lh: 24 })}
        `;
        return frame('#4338ca', '#312e81', 'POSTER MATERI TIU · 02 DARI 11', 'PECAHAN, PERSEN, DESIMAL &amp; KPK/FPB', 'Visual pie chart, tabel konversi wajib hafal, kali silang, desimal berulang &amp; teleskopik + soal cepat', 'TIU · 02/11', body);
      }
    },

    /* ================= 3. PANGKAT, MENARA PANGKAT & AKAR ================= */
    {
      id: 'tiu-pangkat-akar',
      group: 'TIU',
      materi: 'Pangkat, Menara & Akar',
      title: 'TIU 03 · Pangkat, Menara Pangkat, Akar &amp; Selisih Kuadrat',
      desc: 'Pohon visual perbedaan (2³)² vs menara pangkat 2 pangkat 3², rumus dua akar, rasionalisasi sekawan, persamaan basis &amp; banding pangkat besar.',
      filename: 'GOCPNS-TIU-03-Pangkat-Menara-Akar',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 266, '#7c3aed', 'BEDA KRUSIAL: PANGKAT MEMANGKAT (aᵐ)ⁿ  vs  MENARA PANGKAT aᵐⁿ',
            `<rect x="70" y="232" width="490" height="186" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
             <text x="315" y="264" text-anchor="middle" fill="#075985" font-size="18" font-weight="900">PANGKAT MEMANGKAT:  (2³)²</text>
             <text x="315" y="294" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">Ada tanda kurung → PANGKAT DIKALI</text>
             ${pill(145, 314, 340, 42, '#fff', '#0284c7', '3 × 2 = 6  ⇒  2⁶ = 64', '#0369a1', 18)}
             <text x="315" y="388" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">✕ Salah kalau dijumlah (2⁵ = 32)!</text>

             <rect x="630" y="232" width="490" height="186" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
             <text x="875" y="264" text-anchor="middle" fill="#92400e" font-size="18" font-weight="900">MENARA PANGKAT:  2<tspan font-size="12" dy="-7">3²</tspan><tspan dy="7"></tspan></text>
             <text x="875" y="294" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">Tanpa kurung → HITUNG DARI ATAS!</text>
             ${pill(685, 314, 380, 42, '#fff', '#d97706', '3² = 9 dulu  ⇒  2⁹ = 512', '#b45309', 18)}
             <text x="875" y="388" text-anchor="middle" fill="#15803d" font-size="12.5" font-weight="800">✓ Hasilnya 8× lebih besar dari (2³)²!</text>`, { bg: '#faf5ff' })}

          ${card(44, 460, 540, 356, '#4338ca', '7 HUKUM EKSPONEN &amp; PANGKAT NEGATIF',
            table(64, 512, 500, [205, 295],
              ['Rumus', 'Makna &amp; Contoh'],
              [
                ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'Kali basis sama → tambah (2³×2²=2⁵)'],
                ['aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'Bagi basis sama → kurang (3⁶÷3⁴=9)'],
                ['(aᵐ)ⁿ = aᵐˣⁿ', 'Pangkat ber-kurung → kali'],
                ['a⁰ = 1  (a ≠ 0)', 'Semua tak-nol pangkat 0 = 1'],
                ['a⁻ⁿ = 1 / aⁿ', 'Kebalikan! (2⁻⁶ = 1/64, BUKAN −64)'],
                ['aᵐ⁄ⁿ = (ⁿ√a)ᵐ', 'Bawah = akar · Atas = pangkat'],
                ['(−a)² vs −a²', '(−3)² = +9  |  −3² = −9 (hati-hati!)']
              ], { headH: 28, rowH: 34, headBg: '#3730a3', altBg: '#eef2ff', fz: 11.8 })
            + trapBar(64, 770, 500, 32, '⚠ Pangkat negatif = pecahan positif, BUKAN minus!'), { bg: '#eef2ff' })}

          ${card(606, 460, 540, 356, '#0d9488', 'AKAR BERTINGKAT, DUA AKAR &amp; RASIONALISASI',
            formulaBar(626, 514, 500, 38, '√(m + n ± 2√(mn))  =  √m ± √n   (m &gt; n)', '#0d9488', '#ccfbf1', '#115e59', 14.5)
            + formulaBar(626, 560, 500, 38, '√(x²) = |x|   (selalu tidak negatif!)', '#0284c7', '#e0f2fe', '#075985', 14.5)
            + lines(626, 624, [
              '▸ Akar bertingkat: selesaikan dari PALING DALAM dulu!',
              '▸ Contoh: √(21 + √16) = √(21 + 4) = √25 = 5.',
              '▸ Akar sejenis: 3√2 + 5√2 − √2 = 7√2 (pecah k²d).',
              '▸ Rasionalisasi sekawan: kalikan (k + √d) / (k + √d)',
              '  sehingga penyebut jadi k² − d (akar hilang!).'
            ], { fz: 12.6, lh: 24 })
            + qaBox(626, 734, 500, 68, ['Bentuk sederhana √(8 + 2√15) = …'], '√5 + √3', ['5+3=8 dan 5×3=15 → √5 + √3 ✓'], { fz: 11.5, lh: 16 }), { bg: '#f0fdfa' })}

          ${card(44, 836, 540, 366, '#0284c7', 'BANDINGKAN PANGKAT BESAR (TRIK FPB PANGKAT)',
            lines(64, 892, [
              '▸ Basis sama (&gt;1): bandingkan pangkat saja!',
              '▸ Pangkat sama: bandingkan basis saja!',
              '▸ Basis &amp; pangkat BEDA → pakai FPB pangkat!'
            ], { fz: 13.5, lh: 26 })
            + `<rect x="64" y="968" width="500" height="84" rx="10" fill="#fff" stroke="#38bdf8" stroke-width="1.8"/>
               <text x="314" y="996" text-anchor="middle" fill="#0369a1" font-size="16" font-weight="900">P = 2³⁰   vs   Q = 3²⁰</text>
               <text x="314" y="1020" text-anchor="middle" fill="#475569" font-size="12.5" font-weight="800">FPB(30, 20) = 10  →  P = (2³)¹⁰ = 8¹⁰   |   Q = (3²)¹⁰ = 9¹⁰</text>
               <text x="314" y="1042" text-anchor="middle" fill="#14532d" font-size="14" font-weight="900">8 &lt; 9  ⇒  P &lt; Q ✓ (selesai 4 detik!)</text>`
            + qaBox(64, 1066, 500, 120,
              ['Jika 9ˣ⁺¹ = 27², berapa nilai x?'],
              'x = 2',
              ['Samakan basis prima 3: (3²)ˣ⁺¹ = (3³)² → 3²ˣ⁺² = 3⁶.', '2x + 2 = 6 → 2x = 4 → x = 2 ✓']), { bg: '#f0f9ff' })}

          ${card(606, 836, 540, 366, '#be123c', 'TRIK ALJABAR &amp; SELISIH KUADRAT',
            formulaBar(626, 890, 500, 42, '(n − d)(n + d)  =  n² − d²', '#be123c', '#ffe4e6', '#881337', 16.5)
            + formulaBar(626, 940, 500, 38, '(a ± b)²  =  a² ± 2ab + b²', '#be123c', '#ffe4e6', '#881337', 15)
            + lines(626, 1004, [
              '▸ Hafal basis prima cepat:',
              '  2→ 4, 8, 16, 32, 64, 128, 256, 512, 1024',
              '  3→ 9, 27, 81, 243    |    5→ 25, 125, 625'
            ], { fz: 12.6, lh: 22, fw: 800 })
            + qaBox(626, 1066, 500, 120,
              ['Hitung cepat tanpa kalkulator:  52 × 48 − 50²'],
              '−4',
              ['52 = 50+2 dan 48 = 50−2 → 50² − 2² − 50² = −4 ✓', 'Untuk 52 × 48 saja = 2500 − 4 = 2496!']), { bg: '#fff1f2' })}

          ${qaBox(44, 1222, 1102, 168,
            ['CONTOH JEBAKAN TANDA MUTLAK:  Untuk x = −7, berapa nilai √(x²) − x ?'],
            '14',
            ['Ingat! √(x²) = |x| = |−7| = +7 (akar utama SELALU positif, BUKAN −7!).', 'Lalu kurangkan x yang bernilai negatif:  7 − (−7) = 7 + 7 = 14 ✓ (jebakan umum: jawab 0!)'],
            { fz: 15, lh: 24 })}

          ${card(44, 1410, 1102, 190, '#0f172a', 'POHON CONTOH: BENTUK Uₙ₊₁ &amp; BILANGAN BERURUTAN',
            lines(64, 1466, [
              '▸ Ganti SEMUA huruf n dengan (n + 1):   Jika Uₙ = n² + 2n → Uₙ₊₁ = (n+1)² + 2(n+1) = n² + 4n + 3  ⇒  Uₙ₊₁ − Uₙ = 2n + 3',
              '▸ Jumlah 3 bilangan berurutan = 87 → Tengah = 87 ÷ 3 = 29 → Bilangannya 28, 29, 30 (terbesar = 30!)',
              '▸ Selisih kuadrat dua bilangan berurutan:  (n+1)² − n² = 2n + 1  (Contoh: = 41 → 2n=40 → 20 &amp; 21!)',
              '▸ Ingat! Bilangan GANJIL atau GENAP berurutan berselisih 2 (n, n+2, n+4), bukan 1!'
            ], { fz: 13.8, lh: 30, fw: 700 }), { bg: '#f1f5f9' })}
        `;
        return frame('#7c3aed', '#4c1d95', 'POSTER MATERI TIU · 03 DARI 11', 'PANGKAT, MENARA PANGKAT &amp; AKAR', 'Pembeda (aᵐ)ⁿ vs menara pangkat aᵐⁿ, hukum eksponen, dua akar, rasionalisasi, FPB pangkat &amp; bentuk n+1', 'TIU · 03/11', body);
      }
    },

    /* ================= 4. PERBANDINGAN KUANTITATIF (P vs Q) ================= */
    {
      id: 'tiu-perbandingan',
      group: 'TIU',
      materi: 'Perbandingan Kuantitatif',
      title: 'TIU 04 · Perbandingan Kuantitatif (P vs Q) &amp; Kecukupan Data',
      desc: 'Trik timbangan kiri-kanan, uji 3 jenis angka (2, ½, −2), aturan balik tanda negatif & 4 kasus jebakan paling sering keluar.',
      filename: 'GOCPNS-TIU-04-Perbandingan-Kuantitatif',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 238, '#0284c7', 'TRIK 3 LANGKAH EMAS P vs Q — SELESAI TANPA HITUNG PANJANG!',
            flowSteps(64, 232, 1062, [
              ['#0284c7', '1. Coret yg Sama', 'Hapus faktor positif kiri-kanan'],
              ['#7c3aed', '2. Cek Tanda x', 'Positif, nol, pecahan, negatif?'],
              ['#d97706', '3. Uji 3 Angka', 'x = 2  ·  x = ½  ·  x = −2'],
              ['#16a34a', '4. Kunci Jawaban', 'Berubah tanda ⇒ Tak cukup data!']
            ], 66)
            + formulaBar(64, 326, 1062, 54, 'Jebakan Utama: "x bilangan real" bisa bernilai NEGATIF (−) maupun PECAHAN (0 < x < 1) di mana x² < x!', '#be123c', '#ffe4e6', '#881337', 15),
            { bg: '#f0f9ff' })}

          ${card(44, 434, 540, 386, '#4338ca', 'ATURAN TIMBANGAN &amp; PERTIDAKSAMAAN',
            table(64, 488, 500, [215, 285],
              ['Tindakan di P &amp; Q', 'Arah Tanda (&lt; / &gt;)'],
              [
                ['Tambah / kurang angka sama', 'TETAP'],
                ['Kali / bagi bilangan POSITIF (+)', 'TETAP'],
                ['Kali / bagi bilangan NEGATIF (−)', 'WAJIB DIBALIK! (&lt; ↔ &gt;)'],
                ['Kuadratkan (bila P, Q ≥ 0)', 'TETAP (√20 vs 4 → 20 &gt; 16)'],
                ['Kuadratkan (tanda negatif!)', 'HATI-HATI (−5 &lt; 2 tapi 25 &gt; 4)'],
                ['Tanda x tidak diketahui', 'Uji x=2, ½, −2 sebelum putus!']
              ], { headH: 28, rowH: 42, headBg: '#3730a3', altBg: '#eef2ff', fz: 11.8 })
            + trapBar(64, 774, 500, 32, '⚠ Bagi/kali dengan negatif → selalu BALIK tanda!'), { bg: '#eef2ff' })}

          ${card(606, 434, 540, 386, '#d97706', 'TABEL UJI CEPAT: x² vs x  (HAFAL POLA INI!)',
            table(626, 488, 500, [130, 120, 120, 130],
              ['Nilai Uji x', 'x', 'x²', 'Pemenang'],
              [
                ['x = −2', '−2', '+4', 'x² &gt; x'],
                ['x = 0', '0', '0', 'x² = x'],
                ['x = ½', '0,50', '0,25', 'x &gt; x²  (!)'],
                ['x = 1', '1', '1', 'x² = x'],
                ['x = 2', '2', '4', 'x² &gt; x']
              ], { headH: 30, rowH: 38, headBg: '#b45309', altBg: '#fef3c7', fz: 12, hlLast: true })
            + lines(626, 728, [
              '★ Lihat baris x = ½ (pecahan di antara 0 dan 1):',
              '  Makin dipangkatkan → nilainya makin KECIL! (½ > ¼ > ⅛)',
              '  Makin diakar → nilainya makin BESAR! (√¼ = ½ > ¼)'
            ], { fz: 12.2, lh: 24, color: '#78350f', fw: 800 }), { bg: '#fffbeb' })}

          ${qaBox(44, 842, 540, 210,
            ['KASUS 1 (Coret Faktor Positif):', 'P = 37 × 19   dan   Q = 37 × 20'],
            'P < Q',
            ['37 positif &amp; sama di kiri–kanan → CORET 37!', 'Tinggal bandingkan 19 vs 20 → 19 &lt; 20 → P &lt; Q ✓', 'Hemat 15 detik tanpa menghitung 703 vs 740!'], { fz: 13.5 })}
          ${qaBox(606, 842, 540, 210,
            ['KASUS 2 (Tanda Variabel Belum Pasti):', 'x bilangan real tak nol. P = 3x, Q = 4x.'],
            'Tidak dapat ditentukan',
            ['Uji x = 1 → P(3) &lt; Q(4).', 'Uji x = −1 → P(−3) &gt; Q(−4).', 'Dua nilai yang sah memberi hubungan P dan Q yang berbeda.'], { bg: '#fff1f2', border: '#be123c', fz: 13.5 })}
          ${qaBox(44, 1072, 540, 210,
            ['KASUS 3 (Tiga Laju Beda Satuan):', 'P: 12 berkas/60 mnt · Q: 30/2 jam · R: 45/3 jam'],
            'P < Q = R',
            ['Samakan satuan ke per 1 jam!', 'P = 12/jam · Q = 30÷2 = 15/jam · R = 45÷3 = 15/jam.', 'Urut kecil → besar: P (12) &lt; Q (15) = R (15) ✓'], { bg: '#ecfdf5', border: '#047857', fz: 13.5 })}
          ${qaBox(606, 1072, 540, 210,
            ['KASUS 4 (Bandingkan Akar):', 'P = √51   dan   Q = 7'],
            'P > Q',
            ['Keduanya positif → kuadratkan kiri &amp; kanan!', 'P² = 51   |   Q² = 7² = 49.', 'Karena 51 &gt; 49 ⇒ P &gt; Q ✓ (tanpa tarik akar!).'], { bg: '#f5f3ff', border: '#7c3aed', fz: 13.5 })}

          ${card(44, 1306, 1102, 294, '#0f172a', 'KECUKUPAN DATA (PERNYATAAN 1 &amp; 2) — CHEAT SHEET PILIHAN A–E',
            table(64, 1358, 1062, [100, 320, 642],
              ['Opsi', 'Kondisi Kecukupan', 'Tips Cepat Agar Tidak Terjebak'],
              [
                ['A', 'Pernyataan (1) SAJA cukup', 'Cek (1) dulu → tutup (2)! Jika cukup, tetap wajib cek (2) siapa tahu jadi D.'],
                ['B', 'Pernyataan (2) SAJA cukup', 'Cek (2) secara mandiri tanpa melihat angka/syarat di pernyataan (1).'],
                ['C', '(1) &amp; (2) DIGABUNG baru cukup', 'Jangan gabungkan kalau salah satu saja sudah memberi 1 jawaban pasti!'],
                ['D', '(1) SAJA cukup ATAU (2) SAJA cukup', 'Paling sering bikin salah karena lupa mengecek (2) setelah (1) berhasil.'],
                ['E', '(1) &amp; (2) digabung TETAP tak cukup', 'Uji apakah dua nilai yang sah memberi jawaban berbeda.']
              ], { headH: 28, rowH: 40, headBg: '#1e293b', altBg: '#f1f5f9', fz: 12.2, hlLast: false }), { bg: '#f8fafc' })}
        `;
        return frame('#0284c7', '#075985', 'POSTER MATERI TIU · 04 DARI 11', 'PERBANDINGAN KUANTITATIF &amp; DATA', 'Trik coret faktor, uji 3 angka (2, ½, −2), aturan pertidaksamaan &amp; Kecukupan Data A–E', 'TIU · 04/11', body);
      }
    },

    /* ================= 5. SOAL CERITA: JKW, PAPASAN, MENYUSUL & KERJA ================= */
    {
      id: 'tiu-jkw-kerja',
      group: 'TIU',
      materi: 'JKW, Papasan & Pekerja',
      title: 'TIU 05 · Jarak–Kecepatan–Waktu, Papasan, Menyusul &amp; Kerja Bersama',
      desc: 'Segitiga J-K-W visual, skema mobil berpapasan & menyusul, rata-rata pulang-pergi, pekerja, proyek terhenti & debit pipa.',
      filename: 'GOCPNS-TIU-05-JKW-Papasan-Menyusul-Pekerja',
      svg: () => {
        const body = `
          ${card(44, 174, 410, 270, '#6d28d9', 'SEGITIGA J–K–W (TUTUP YG DITANYA!)',
            `<polygon points="249,226 124,412 374,412" fill="#ede9fe" stroke="#6d28d9" stroke-width="3.2"/>
             <line x1="176" y1="334" x2="322" y2="334" stroke="#6d28d9" stroke-width="2.5"/>
             <line x1="249" y1="334" x2="249" y2="412" stroke="#6d28d9" stroke-width="2.5"/>
             <text x="249" y="308" text-anchor="middle" fill="#4c1d95" font-size="40" font-weight="900">J</text>
             <text x="208" y="390" text-anchor="middle" fill="#4c1d95" font-size="34" font-weight="900">K</text>
             <text x="290" y="390" text-anchor="middle" fill="#4c1d95" font-size="34" font-weight="900">W</text>
             <text x="249" y="434" text-anchor="middle" fill="#334155" font-size="13" font-weight="800">J = K × W   ·   K = J ÷ W   ·   W = J ÷ K</text>`, { bg: '#f5f3ff' })}

          ${card(474, 174, 672, 270, '#0284c7', 'GAMBAR SKEMA: BERPAPASAN (JUMLAH) vs MENYUSUL (SELISIH)',
            `<rect x="494" y="226" width="632" height="94" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
             <text x="514" y="250" fill="#075985" font-size="14" font-weight="900">A. BERPAPASAN (Saling Mendekat → +)</text>
             <line x1="514" y1="280" x2="770" y2="280" stroke="#0284c7" stroke-width="3" stroke-dasharray="8 5"/>
             <rect x="520" y="262" width="54" height="26" rx="6" fill="#0284c7"/><text x="547" y="280" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">A →</text>
             <rect x="708" y="262" width="54" height="26" rx="6" fill="#047857"/><text x="735" y="280" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">← B</text>
             <text x="800" y="274" fill="#0f172a" font-size="14.5" font-weight="900">t = Sisa Jarak ÷ (K₁ + K₂)</text>
             <text x="800" y="298" fill="#475569" font-size="12" font-weight="700">Beda jam? Kurangi jarak si duluan dulu!</text>

             <rect x="494" y="332" width="632" height="94" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
             <text x="514" y="356" fill="#92400e" font-size="14" font-weight="900">B. MENYUSUL (Satu Arah → −)</text>
             <line x1="514" y1="386" x2="770" y2="386" stroke="#d97706" stroke-width="3" stroke-dasharray="8 5"/>
             <rect x="520" y="368" width="58" height="26" rx="6" fill="#be123c"/><text x="549" y="386" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">B →→</text>
             <rect x="646" y="368" width="52" height="26" rx="6" fill="#d97706"/><text x="672" y="386" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">A →</text>
             <text x="800" y="380" fill="#0f172a" font-size="14.5" font-weight="900">t = Jarak Awal ÷ (K_cepat − K_lambat)</text>
             <text x="800" y="404" fill="#475569" font-size="12" font-weight="700">Jarak awal = K_lambat × jeda waktu (jam!)</text>`, { bg: '#f0f9ff' })}

          ${qaBox(44, 464, 540, 178,
            ['PAPASAN BEDA JAM: Jarak 200 km. A laju 40 km/jam', 'jalan duluan 30 mnt, lalu B jalan 50 km/jam. Kapan papasan?'],
            '2 jam setelah B berangkat',
            ['A sudah tempuh 40 × 0,5 jam = 20 km → sisa jarak = 180 km.', 't = 180 ÷ (40 + 50) = 180 ÷ 90 = 2 jam ✓'], { fz: 12.8 })}
          ${qaBox(606, 464, 540, 178,
            ['MENYUSUL: A laju 40 km/jam. 30 mnt kemudian B mengejar', 'dengan 60 km/jam. Berapa lama B menyusul A?'],
            '1 jam setelah B berangkat',
            ['Keunggulan awal A = 40 × 0,5 jam = 20 km.', 't = 20 ÷ (60 − 40) = 20 ÷ 20 = 1 jam ✓'], { bg: '#fffbeb', border: '#d97706', fz: 12.8 })}

          ${card(44, 662, 1102, 178, '#be123c', 'KECEPATAN RATA-RATA PULANG–PERGI (JEBAKAN TERBESAR!)',
            formulaBar(64, 718, 530, 50, 'v̄ (jarak sama) = 2·v₁·v₂ ÷ (v₁ + v₂)', '#be123c', '#ffe4e6', '#881337', 17.5)
            + formulaBar(612, 718, 514, 50, 'Ada berhenti? v̄ = Total Jarak ÷ Total Waktu', '#0369a1', '#e0f2fe', '#075985', 16)
            + lines(64, 796, [
              '✓ Contoh: pergi 60 km/jam, pulang 40 km/jam → v̄ = (2×60×40) ÷ (60+40) = 4800 ÷ 100 = 48 km/jam!  (BUKAN (60+40)÷2 = 50!)',
              '✓ Konversi satuan cepat: 1 jam = 60 mnt = 3600 dtk  ·  m/detik → km/jam (× 3,6)  ·  km/jam → m/detik (÷ 3,6)'
            ], { fz: 13.4, lh: 24, fw: 800 }), { bg: '#fff1f2' })}

          ${card(44, 860, 540, 356, '#047857', 'PEKERJA, SENILAI vs BERBALIK NILAI &amp; PROYEK BERHENTI',
            formulaBar(64, 914, 500, 42, 'Berbalik (pekerja–hari):  A₁ × B₁ = A₂ × B₂', '#047857', '#d1fae5', '#064e3b', 15)
            + formulaBar(64, 964, 500, 42, 'Proyek berhenti: Org = Sisa org-hr ÷ Sisa hr', '#d97706', '#fef3c7', '#92400e', 14.5)
            + `<rect x="64" y="1018" width="500" height="58" rx="8" fill="#fff" stroke="#6ee7b7" stroke-width="1.6"/>
               <rect x="74" y="1028" width="120" height="38" rx="6" fill="#10b981"/><text x="134" y="1052" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">Kerja 2 hr (20)</text>
               <rect x="200" y="1028" width="100" height="38" rx="6" fill="#ef4444"/><text x="250" y="1052" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">Libur 2 hr (0)</text>
               <rect x="306" y="1028" width="248" height="38" rx="6" fill="#0284c7"/><text x="430" y="1052" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">Sisa 8 hr → butuh 100 org-hr</text>`
            + qaBox(64, 1086, 500, 114,
              ['10 org target 12 hr. Kerja 2 hr, libur 2 hr. Tambahan org?'],
              'Min. +3 orang (total 13)',
              ['100 ÷ 8 = 12,5 → bulatkan ke ATAS jadi 13 → tambah 3!'], { fz: 11.8 }), { bg: '#ecfdf5' })}

          ${card(606, 860, 540, 356, '#4338ca', 'KERJA BERSAMA &amp; DEBIT PIPA (ADA KEBOCORAN)',
            formulaBar(626, 914, 500, 44, '2 Orang bersama:   t = (A × B) ÷ (A + B)', '#4338ca', '#e0e7ff', '#312e81', 16)
            + formulaBar(626, 966, 500, 42, '3 Orang: 1/t = 1/A + 1/B + 1/C  (pakai KPK!)', '#4338ca', '#e0e7ff', '#312e81', 14.5)
            + formulaBar(626, 1016, 500, 42, 'Pipa bocor: t = Vol. yg diisi ÷ (Masuk − Keluar)', '#0369a1', '#e0f2fe', '#075985', 14)
            + qaBox(626, 1068, 500, 132,
              ['A selesai 6 jam, B selesai 3 jam. Jika bareng + pipa contoh:', 'Berapa jam jika A &amp; B bekerja bersama?'],
              '2 jam',
              ['Rumus kali-bagi: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 jam ✓', 'Trik unit: mis. total = 6 unit → A=1/jam, B=2/jam → 6÷3 = 2!'], { fz: 11.8 }), { bg: '#eef2ff' })}

          ${card(44, 1236, 1102, 166, '#0f172a', 'SOAL BONUS: KERJA BERTAHAP (A DULUAN, LALU B BERGABUNG)',
            qaBox(64, 1282, 1062, 104,
              ['A menyelesaikan proyek 12 jam, B 6 jam. A bekerja sendiri 4 jam, lalu B ikut sampai selesai. Total waktu sejak A mulai?'],
              '6 jam 40 menit (4 + 2⅔ jam)',
              ['Ambil total = 12 unit → A=1/jam, B=2/jam. Setelah 4 jam (4 unit), sisa 8 unit dikerjakan bersama (laju 3/jam) → 8÷3 = 2⅔ jam → Total 6⅔ jam ✓'],
              { bg: '#f8fafc', border: '#334155', fz: 13 }), { bg: '#f1f5f9' })}

          ${card(44, 1422, 1102, 178, '#d97706', 'CHECKLIST 4 JEBAKAN SATUAN (CEK 2 DETIK SEBELUM KLIK JAWABAN!)',
            lines(64, 1480, [
              '1. Menit vs Jam:  30 menit = ½ jam  ·  20 menit = ⅓ jam  ·  15 menit = ¼ jam  ·  45 menit = ¾ jam!',
              '2. Waktu total vs waktu setelah B mulai: baca kalimat terakhir soal dengan teliti!',
              '3. Tambahan pekerja vs jumlah pekerja total: "berapa TAMBAHAN" berarti kurangi pekerja awal!',
              '4. Pipa dari setengah penuh: volume yg perlu ditambah = kapasitas ÷ 2 (bukan kapasitas penuh!).'
            ], { fz: 14, lh: 29, fw: 800 }), { bg: '#fffbeb' })}
        `;
        return frame('#0284c7', '#075985', 'POSTER MATERI TIU · 05 DARI 11', 'JKW, PAPASAN, MENYUSUL &amp; PEKERJA', 'Segitiga J-K-W, diagram bus berpapasan/menyusul, rata-rata PP, proyek berhenti &amp; kerja bersama', 'TIU · 05/11', body);
      }
    },

    /* ================= 6. ARITMATIKA SOSIAL, CAMPURAN, RATA-RATA, USIA & SKALA ================= */
    {
      id: 'tiu-aritmatika-sosial',
      group: 'TIU',
      materi: 'Diskon, Campuran, Usia & Skala',
      title: 'TIU 06 · Diskon, Untung-Rugi, Campuran, Rata-Rata, Usia &amp; Skala',
      desc: 'Alur visual modal→label→diskon, gelas larutan campuran, timbangan rata-rata gabungan, selisih usia tetap & skala kuadrat luas.',
      filename: 'GOCPNS-TIU-06-Diskon-Campuran-Rata-Usia-Skala',
      svg: () => {
        const body = `
          ${card(44, 174, 540, 396, '#be123c', 'DISKON GANDA, MARKUP &amp; NILAI AWAL (PERSEN BALIK)',
            formulaBar(64, 228, 500, 42, 'Diskon ganda:  d₁ + d₂ − (d₁ × d₂ ÷ 100)', '#be123c', '#ffe4e6', '#881337', 14.5)
            + formulaBar(64, 278, 500, 42, 'Nilai awal:  Awal = Akhir ÷ (1 ± persen)', '#0284c7', '#e0f2fe', '#075985', 14.5)
            + lines(64, 344, [
              '▸ Diskon 20% + 10% = 30% − 2% = 28% (BUKAN 30%!)',
              '▸ Diskon 50% + 50% = 100% − 25% = 75% (BUKAN gratis!)',
              '▸ Naik 20% lalu turun 20% = 1,2 × 0,8 = 0,96 → TURUN 4%!',
              '▸ Untung selalu dihitung dari MODAL (harga beli), bukan label!'
            ], { fz: 12.6, lh: 24, fw: 800 })
            + qaBox(64, 444, 500, 112,
              ['Harga stlh diskon 20% = Rp160 rb. Harga awal?'],
              'Rp200.000',
              ['Sisa 80% = 0,8 → Awal = 160 ÷ 0,8 = 200 rb ✓'], { fz: 12.4 }), { bg: '#fff1f2' })}

          ${card(606, 174, 540, 396, '#0d9488', 'CAMPURAN LARUTAN (ZAT TERLARUT TETAP!)',
            `<g transform="translate(650,236)">
               <rect x="0" y="20" width="90" height="90" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
               <rect x="4" y="64" width="82" height="42" rx="4" fill="#0d9488"/>
               <text x="45" y="54" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="900">100 mL</text>
               <text x="45" y="90" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">30% = 30</text>
               <text x="120" y="72" text-anchor="middle" fill="#0f172a" font-size="26" font-weight="900">+</text>
               <rect x="150" y="34" width="76" height="76" rx="8" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>
               <text x="188" y="68" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="900">50 mL</text>
               <text x="188" y="88" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="800">Air murni</text>
               <text x="256" y="72" text-anchor="middle" fill="#0f172a" font-size="26" font-weight="900">=</text>
               <rect x="286" y="10" width="106" height="100" rx="8" fill="#e0f2fe" stroke="#047857" stroke-width="2.5"/>
               <rect x="290" y="68" width="98" height="38" rx="4" fill="#0d9488"/>
               <text x="339" y="48" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="900">150 mL total</text>
               <text x="339" y="92" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="900">30 ÷ 150 = 20%</text>
             </g>`
            + formulaBar(626, 368, 500, 44, 'Konsentrasi Akhir = Zat Awal ÷ Volume Akhir', '#0d9488', '#ccfbf1', '#115e59', 15)
            + qaBox(626, 428, 500, 128,
              ['Tambah air murni → zat berubah?'],
              'TIDAK — hanya volume yg bertambah!',
              ['Zat = 30% × 100 = 30 mL. Vol akhir = 150 mL → 30/150 = 20% ✓'], { fz: 12.2 }), { bg: '#f0fdfa' })}

          ${card(44, 590, 540, 356, '#6d28d9', 'RATA-RATA GABUNGAN &amp; ELIMINASI 2 PAKET',
            formulaBar(64, 646, 500, 44, 'x̄ = (n₁·x₁ + n₂·x₂) ÷ (n₁ + n₂)', '#6d28d9', '#ede9fe', '#4c1d95', 16)
            + qaBox(64, 706, 500, 114,
              ['4 siswa rata 70 + 6 siswa rata 80. Rata gabungan?'],
              '76',
              ['(4×70 + 6×80) ÷ 10 = (280 + 480) ÷ 10 = 760 ÷ 10 = 76 ✓'], { fz: 12.2 })
            + qaBox(64, 832, 500, 100,
              ['2 buku + 1 map = 15 rb · 1 buku + 3 map = 25 rb. 4 buku + 1 map?'],
              '23 ribu rupiah',
              ['Eliminasi: 2(x+3y)−(2x+y) → 5y=35 → y=7, x=4 → 4(4)+7=23 ✓'], { bg: '#f5f3ff', border: '#7c3aed', fz: 11.4 }), { bg: '#faf5ff' })}

          ${card(606, 590, 540, 356, '#d97706', 'RASIO USIA (SELISIH USIA SELALU TETAP!)',
            formulaBar(626, 646, 500, 44, 'Selisih Umur = TETAP sepanjang masa!', '#d97706', '#fef3c7', '#92400e', 16)
            + lines(626, 718, [
              '▸ Trik 1 detik: gunakan selisih rasio sebagai jangkar!',
              '▸ Usia bertambah +t untuk KEDUA orang sekaligus.'
            ], { fz: 13, lh: 24, fw: 800 })
            + qaBox(626, 774, 500, 158,
              ['Saat ini Kakak 20 thn &amp; Adik 10 thn.', 'Berapa tahun lagi rasio usia mereka 3 : 2?'],
              '10 tahun lagi',
              ['Selisih tetap = 20 − 10 = 10 tahun (= 3 − 2 = 1 bagian!).', 'Saat rasio 3:2 → Adik = 2×10 = 20 thn, Kakak = 30 thn.', 'Dari 10 ke 20 → butuh 10 tahun lagi ✓'], { bg: '#fffbeb', border: '#d97706', fz: 12.2 }), { bg: '#fffbeb' })}

          ${card(44, 966, 1102, 260, '#047857', 'SKALA PETA &amp; LUAS (AWAS — LUAS DIKUADRATKAN!)',
            `<g transform="translate(74,1022)">
               <rect x="0" y="16" width="60" height="60" fill="#d1fae5" stroke="#047857" stroke-width="2.5"/>
               <text x="30" y="50" text-anchor="middle" fill="#064e3b" font-size="11.5" font-weight="900">1×1 cm</text>
               <text x="122" y="50" text-anchor="middle" fill="#047857" font-size="14" font-weight="900">skala 1:200 ⇒</text>
               <rect x="190" y="0" width="102" height="102" fill="#a7f3d0" stroke="#047857" stroke-width="2.5"/>
               <text x="241" y="47" text-anchor="middle" fill="#064e3b" font-size="13" font-weight="900">2×2 m</text>
               <text x="241" y="67" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="900">= 4 m² (×2²!)</text>
             </g>`
            + formulaBar(414, 1024, 710, 48, 'Luas Asli = Luas Denah × (Faktor Panjang)²  (samakan satuan cm → m dulu!)', '#047857', '#d1fae5', '#064e3b', 15)
            + qaBox(414, 1084, 710, 126,
              ['Denah skala 1 : 200 menunjukkan ruang berukuran 4 cm × 5 cm. Luas asli (m²)?'],
              '80 m²',
              ['1 cm = 200 cm = 2 m! Ubah sisi dulu: 4×2 = 8 m dan 5×2 = 10 m.', 'Luas = 8 × 10 = 80 m² ✓ (Jebakan: 20 × 2 = 40 m² — salah karena lupa kuadrat!)'], { fz: 12.6 }), { bg: '#ecfdf5' })}

          ${card(44, 1246, 1102, 166, '#0284c7', 'BARISAN &amp; DERET ARITMATIKA DALAM SOAL CERITA (Sₙ)',
            formulaBar(64, 1300, 520, 44, 'Jumlah n suku:  Sₙ = n ÷ 2 × (a + Uₙ)', '#0284c7', '#e0f2fe', '#075985', 15.5)
            + formulaBar(606, 1300, 520, 44, 'Suku dari jumlah:  Uₙ = Sₙ − Sₙ₋₁', '#0284c7', '#e0f2fe', '#075985', 15.5)
            + textHint(64, 1378, 'Contoh: 1 + 2 + 3 + … + 50 = (50 ÷ 2) × (1 + 50) = 25 × 51 = 1.275 ✓   |   U₁₀ jika Sₙ = n(n+1) → 110 − 90 = 20 ✓'), { bg: '#f0f9ff' })}

          ${card(44, 1432, 1102, 168, '#0f172a', 'GEOMETRI &amp; STATISTIKA DASAR YANG SERING MUNCUL',
            lines(64, 1490, [
              '▸ Lingkaran: L = π·r²  ·  K = 2·π·r  (π = 22/7 untuk kelipatan 7!)   |   Segitiga: L = ½·a·t   |   Trapesium: ½·(a+b)·t',
              '▸ Kubus: V = s³, L_perm = 6s²   |   Balok: V = p·l·t   |   Tabung: V = π·r²·t   |   Pythagoras: 3–4–5, 5–12–13, 8–15–17',
              '▸ Mean = jumlah ÷ banyak data   ·   Median = nilai TENGAH setelah DIURUTKAN!   ·   Modus = paling sering muncul!'
            ], { fz: 13.6, lh: 30, fw: 800 }), { bg: '#f1f5f9' })}
        `;
        return frame('#be123c', '#881337', 'POSTER MATERI TIU · 06 DARI 11', 'DISKON, CAMPURAN, USIA &amp; SKALA', 'Diskon ganda, nilai awal, larutan, rata-rata gabungan, eliminasi paket, usia, skala kuadrat &amp; geometri', 'TIU · 06/11', body);
      }
    },

    /* ================= 7. HIMPUNAN (VENN), PERMUTASI, KOMBINASI & PELUANG ================= */
    {
      id: 'tiu-venn-peluang',
      group: 'TIU',
      materi: 'Venn, Permutasi, Kombinasi & Peluang',
      title: 'TIU 07 · Diagram Venn, Permutasi, Kombinasi &amp; Peluang',
      desc: 'Visual Venn 2 & 3 himpunan ("tepat dua"), pembeda cepat Permutasi vs Kombinasi, siklis & peluang dadu/koin/bola.',
      filename: 'GOCPNS-TIU-07-Venn-Permutasi-Kombinasi-Peluang',
      svg: () => {
        const body = `
          ${card(44, 174, 540, 412, '#047857', 'DIAGRAM VENN 2 HIMPUNAN (ISI TENGAH DULU!)',
            `<rect x="64" y="226" width="500" height="178" rx="12" fill="#fff" stroke="#6ee7b7" stroke-width="2"/>
             <circle cx="250" cy="316" r="68" fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="2.5"/>
             <circle cx="348" cy="316" r="68" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="2.5"/>
             <text x="218" y="320" text-anchor="middle" fill="#075985" font-size="14" font-weight="900">15</text>
             <text x="218" y="336" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="700">MTK saja</text>
             <text x="299" y="320" text-anchor="middle" fill="#14532d" font-size="16" font-weight="900">10</text>
             <text x="299" y="336" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">Keduanya</text>
             <text x="380" y="320" text-anchor="middle" fill="#065f46" font-size="14" font-weight="900">10</text>
             <text x="380" y="336" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">Fisika saja</text>
             <text x="518" y="388" text-anchor="end" fill="#be123c" font-size="12.5" font-weight="900">Luar = 5</text>`
            + formulaBar(64, 418, 500, 40, 'Total = A + B − Irisan + Di luar keduanya', '#047857', '#d1fae5', '#064e3b', 14.5)
            + qaBox(64, 470, 500, 102,
              ['40 siswa: 25 MTK, 20 Fisika, 10 keduanya. Tidak menyukai satu pun?'],
              '5 siswa',
              ['Suka min. 1 = 25 + 20 − 10 = 35 → Luar = 40 − 35 = 5 ✓'], { fz: 12 }), { bg: '#ecfdf5' })}

          ${card(606, 174, 540, 412, '#0284c7', 'VENN 3 HIMPUNAN: RUMUS "TEPAT DUA" (HOTS!)',
            `<rect x="626" y="226" width="500" height="178" rx="12" fill="#fff" stroke="#7dd3fc" stroke-width="2"/>
             <circle cx="842" cy="296" r="56" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="2"/>
             <circle cx="910" cy="296" r="56" fill="rgba(14,165,233,0.18)" stroke="#0284c7" stroke-width="2"/>
             <circle cx="876" cy="348" r="56" fill="rgba(245,158,11,0.18)" stroke="#d97706" stroke-width="2"/>
             <text x="876" y="317" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="900">3×</text>
             <text x="802" y="274" fill="#5b21b6" font-size="12" font-weight="900">A</text>
             <text x="946" y="274" fill="#0369a1" font-size="12" font-weight="900">B</text>
             <text x="876" y="392" text-anchor="middle" fill="#b45309" font-size="12" font-weight="900">C</text>
             <text x="646" y="314" fill="#991b1b" font-size="11.5" font-weight="800">Tengah dihitung 3× →</text>
             <text x="646" y="330" fill="#991b1b" font-size="11.5" font-weight="800">BUANG 3×(A∩B∩C)!</text>`
            + formulaBar(626, 418, 500, 40, 'Tepat 2 = |A∩B| + |A∩C| + |B∩C| − 3|A∩B∩C|', '#0284c7', '#e0f2fe', '#075985', 13.5)
            + qaBox(626, 470, 500, 102,
              ['A∩B=7, A∩C=6, B∩C=5, ketiganya=2. Yg tepat dua?'],
              '12 orang',
              ['(7 + 6 + 5) − (3 × 2) = 18 − 6 = 12 orang ✓'], { fz: 12 }), { bg: '#f0f9ff' })}

          ${card(44, 606, 1102, 344, '#6d28d9', 'POHON KEPUTUSAN KILAT: PERMUTASI vs KOMBINASI vs SIKLIS',
            `<rect x="68" y="660" width="510" height="172" rx="12" fill="#fff1f2" stroke="#be123c" stroke-width="2.2"/>
             <text x="323" y="690" text-anchor="middle" fill="#881337" font-size="17" font-weight="900">PERMUTASI (P) — URUTAN PENTING!</text>
             ${pill(148, 706, 350, 38, '#fff', '#be123c', 'P(n, r) = n! ÷ (n − r)!', '#9f1239', 16)}
             ${lines(90, 772, [
               '▸ Kata kunci: Ketua–Sekretaris, Juara 1–2–3, PIN, sandi',
               '▸ AB dan BA dihitung DUA susunan berbeda!',
               '▸ Contoh cepat 5 orang → Ketua &amp; Wakil: 5 × 4 = 20 ✓'
             ], { fz: 12.8, lh: 22, fw: 700 })}

             <rect x="612" y="660" width="510" height="172" rx="12" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
             <text x="867" y="690" text-anchor="middle" fill="#065f46" font-size="17" font-weight="900">KOMBINASI (C) — URUTAN BEBAS!</text>
             ${pill(692, 706, 350, 38, '#fff', '#047857', 'C(n, r) = n! ÷ (r! · (n − r)!)', '#065f46', 16)}
             ${lines(634, 772, [
               '▸ Kata kunci: panitia, tim, jabat tangan, ambil bola',
               '▸ AB dan BA dihitung SATU kelompok sama!',
               '▸ Contoh 5 org → 2 panitia: (5×4)÷2 = 10 · Jabat tangan: C(n,2)!'
             ], { fz: 12.8, lh: 22, fw: 700 })}

             <rect x="68" y="848" width="1054" height="82" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
             <text x="90" y="882" fill="#92400e" font-size="14.5" font-weight="900">▸ SIKLIS (Duduk Melingkar):  (n − 1)!     Contoh 5 org meja bundar = 4! = 24 cara ✓</text>
             <text x="90" y="910" fill="#78350f" font-size="13.5" font-weight="800">▸ PERMUTASI UNSUR SAMA (Anagram):  n! ÷ (a!·b!…)   Contoh "BOLA" = 4! = 24 · "MAMA" = 4! ÷ (2!·2!) = 6 cara ✓</text>`, { bg: '#faf5ff' })}

          ${card(44, 970, 1102, 412, '#0369a1', 'PELUANG — DADU, KOIN, KARTU &amp; PENGAMBILAN BOLA',
            formulaBar(64, 1024, 520, 44, 'Jika sama mungkin: P(A) = n(A) ÷ n(S)', '#0369a1', '#e0f2fe', '#075985', 16)
            + formulaBar(606, 1024, 520, 44, 'Komplemen:  P(tidak A) = 1 − P(A)', '#be123c', '#ffe4e6', '#881337', 16)
            + table(64, 1084, 1062, [240, 220, 602],
              ['Percobaan', 'Ruang Sampel n(S)', 'Trik Cepat'],
              [
                ['1 dadu', '6  ({1,2,3,4,5,6})', 'Genap / ganjil / prima (2,3,5) = 3/6 = ½'],
                ['2 dadu', '6 × 6 = 36', 'Jumlah 7 paling sering (6 cara → 6/36 = 1/6)!'],
                ['1 / 2 / 3 koin', '2 / 4 / 8  (2ⁿ)', 'Min. 1 Angka pada 2 koin = 1 − P(semua G) = 1 − ¼ = ¾'],
                ['ATAU (saling lepas)', 'P(A) + P(B)', 'Kata "ATAU" = DIJUMLAH (awas kurangi irisan jika bisa bareng!)'],
                ['DAN (independen)', 'P(A) × P(B)', 'Jika dependen: P(A ∩ B) = P(A) × P(B setelah A).']
              ], { headH: 28, rowH: 38, headBg: '#075985', altBg: '#e0f2fe', fz: 12 })
            + formulaBar(64, 1316, 1062, 48, '3 merah + 2 biru, ambil 2 tanpa pengembalian · Dua merah: 3/5 × 2/4 = 3/10', '#0369a1', '#e0f2fe', '#075985', 14), { bg: '#f0f9ff' })}

          ${qaBox(44, 1404, 1102, 194,
            ['LATIHAN KILAT JABAT TANGAN:  Dalam rapat ada 8 peserta yang saling berjabat tangan tepat 1 kali. Berapa banyak jabat tangan?'],
            '28 jabat tangan',
            ['Urutan A salaman B = B salaman A → pakai Kombinasi C(8, 2) = n(n − 1) ÷ 2.', 'Hitung 3 detik: (8 × 7) ÷ 2 = 56 ÷ 2 = 28 ✓', 'Hafal juga untuk kawan dekat: n=5 → 10 · n=6 → 15 · n=10 → 45!'],
            { bg: '#ecfdf5', border: '#047857', fz: 15, lh: 24 })}
        `;
        return frame('#047857', '#064e3b', 'POSTER MATERI TIU · 07 DARI 11', 'VENN, PERMUTASI, KOMBINASI &amp; PELUANG', 'Diagram Venn 2 &amp; 3 ("tepat dua"), pohon keputusan P vs C, siklis &amp; peluang dadu/koin/bola', 'TIU · 07/11', body);
      }
    },

    /* ================= 8. SILOGISME, KONTRAPOSISI & LOGIKA BERSYARAT ================= */
    {
      id: 'tiu-silogisme',
      group: 'TIU',
      materi: 'Silogisme & Logika',
      title: 'TIU 08 · Silogisme, Kontraposisi, Negasi &amp; Logika Bersyarat',
      desc: 'Diagram panah P→Q→R, Ponens vs Tollens, Venn "Semua + Sebagian", negasi kuantor, "P hanya jika Q" & 6 soal akurat.',
      filename: 'GOCPNS-TIU-08-Silogisme-Kontraposisi-Negasi',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 232, '#4c1d95', 'GAMBAR VISUAL RANTAI SILOGISME &amp; 3 ATURAN PENARIKAN SAH',
            `<rect x="64" y="232" width="340" height="148" rx="12" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
             <text x="234" y="258" text-anchor="middle" fill="#4c1d95" font-size="14" font-weight="900">1. RANTAI (Silogisme)</text>
             ${pill(84, 278, 70, 36, '#fff', '#6d28d9', 'P', '#4c1d95', 16)}
             <line x1="154" y1="296" x2="196" y2="296" stroke="#6d28d9" stroke-width="2.6" marker-end="url(#rkArrP)"/>
             ${pill(199, 278, 70, 36, '#fef3c7', '#d97706', 'Q', '#92400e', 16)}
             <line x1="269" y1="296" x2="311" y2="296" stroke="#6d28d9" stroke-width="2.6" marker-end="url(#rkArrP)"/>
             ${pill(314, 278, 70, 36, '#fff', '#6d28d9', 'R', '#4c1d95', 16)}
             <text x="234" y="346" text-anchor="middle" fill="#14532d" font-size="14" font-weight="900">Coret Q ⇒ P → R ✓</text>

             <rect x="425" y="232" width="340" height="148" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
             <text x="595" y="258" text-anchor="middle" fill="#075985" font-size="14" font-weight="900">2. MODUS PONENS (Maju)</text>
             <text x="595" y="294" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="900">P → Q   &amp;   P benar</text>
             <line x1="595" y1="306" x2="595" y2="326" stroke="#0284c7" stroke-width="2.6" marker-end="url(#rkArrB)"/>
             <text x="595" y="352" text-anchor="middle" fill="#14532d" font-size="15.5" font-weight="900">Pasti Q benar ✓</text>

             <rect x="786" y="232" width="340" height="148" rx="12" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
             <text x="956" y="258" text-anchor="middle" fill="#881337" font-size="14" font-weight="900">3. MODUS TOLLENS (Balik)</text>
             <text x="956" y="294" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="900">P → Q   &amp;   ¬Q (gagal)</text>
             <line x1="956" y1="306" x2="956" y2="326" stroke="#be123c" stroke-width="2.6" marker-end="url(#rkArrR)"/>
             <text x="956" y="352" text-anchor="middle" fill="#14532d" font-size="15.5" font-weight="900">Pasti ¬P (bukan P) ✓</text>`, { bg: '#faf5ff' })}

          ${card(44, 428, 540, 396, '#be123c', 'TABEL EKUIVALEN &amp; NEGASI WAJIB HAFAL!',
            table(64, 480, 500, [210, 290],
              ['Bentuk Asli', 'Bentuk SAH (Ekuivalen / Negasi)'],
              [
                ['P → Q  (Jika P, maka Q)', '≡  ¬Q → ¬P  (Kontraposisi)'],
                ['P → Q  (ke bentuk "atau")', '≡  ¬P ∨ Q'],
                ['"P hanya jika Q"', '≡  P → Q   (BUKAN Q → P!)'],
                ['¬(P → Q)  (Bantah janji!)', '≡  P ∧ ¬Q  (syarat OK, akibat gagal)'],
                ['¬(Semua A = B)', '≡  Ada A yang BUKAN B'],
                ['¬(Ada A = B)', '≡  Tidak ada A yang B'],
                ['¬(P ∧ Q)  /  ¬(P ∨ Q)', '¬P ∨ ¬Q   /   ¬P ∧ ¬Q']
              ], { headH: 28, rowH: 39, headBg: '#9f1239', altBg: '#fff1f2', fz: 11.4, hlLast: true })
            + trapBar(64, 784, 500, 30, '✕ AWAS: P→Q TIDAK sama dengan Q→P maupun ¬P→¬Q!'), { bg: '#fff1f2' })}

          ${card(606, 428, 540, 396, '#047857', 'GAMBAR VENN: "SEMUA + SEBAGIAN" (ANTI-TERJEBAK!)',
            `<rect x="626" y="480" width="500" height="176" rx="12" fill="#fff" stroke="#6ee7b7" stroke-width="2"/>
             <circle cx="800" cy="568" r="64" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2.4"/>
             <circle cx="800" cy="568" r="36" fill="rgba(14,165,233,0.28)" stroke="#0284c7" stroke-width="2.2"/>
             <text x="800" y="572" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="900">Peserta</text>
             <text x="800" y="520" text-anchor="middle" fill="#065f46" font-size="11" font-weight="900">Bawa Kartu</text>
             <circle cx="848" cy="580" r="34" fill="rgba(245,158,11,0.25)" stroke="#d97706" stroke-width="2.2"/>
             <text x="862" y="584" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="900">Payung</text>
             <text x="930" y="544" fill="#0f172a" font-size="12.5" font-weight="900">▸ Semua A di B, B di C</text>
             <text x="930" y="562" fill="#14532d" font-size="12" font-weight="800">  ⇒ Semua A di C</text>
             <text x="930" y="588" fill="#0f172a" font-size="12.5" font-weight="900">▸ Semua A di B</text>
             <text x="930" y="606" fill="#14532d" font-size="12" font-weight="800">  ⇒ Sebagian A di C juga di B</text>
             <text x="930" y="630" fill="#be123c" font-size="11.5" font-weight="900">▸ Dua irisan bisa terpisah</text>`
            + qaBox(626, 670, 500, 140,
              ['Semua peserta membawa kartu. Sebagian peserta', 'membawa payung. Simpulan paling sah?'],
              'Sebagian peserta membawa kartu &amp; payung',
              ['Peserta berpayung tetap berada di dalam kelompok peserta.', 'Karena semua peserta membawa kartu, mereka punya keduanya.'], { fz: 12 }), { bg: '#ecfdf5' })}

          ${qaBox(44, 846, 540, 174,
            ['SOAL 1 (Kontraposisi):', '"Jika hujan turun, maka jalanan licin."', 'Fakta: Jalanan TIDAK licin. Simpulan?'],
            'Hujan tidak turun',
            ['Bentuk Tollens: P→Q, fakta ¬Q → simpulkan ¬P!'], { fz: 13 })}
          ${qaBox(606, 846, 540, 174,
            ['SOAL 2 ("Hanya Jika"):', '"Akun aktif hanya jika email terverifikasi."', 'Fakta: email belum terverifikasi. Simpulan?'],
            'Akun tidak aktif',
            ['"P hanya jika Q" artinya P → Q! Karena ¬Q → ¬P ✓'], { bg: '#fffbeb', border: '#d97706', fz: 13 })}
          ${qaBox(44, 1038, 540, 174,
            ['SOAL 3 (Bantah Implikasi):', 'Kapan janji "Jika rajin belajar, maka lulus" TERBUKTI GAGAL?'],
            'Rajin belajar, tetapi TIDAK lulus',
            ['Rumus: ¬(P→Q) ≡ P ∧ ¬Q. Syarat terpenuhi, akibat gagal!'], { bg: '#fff1f2', border: '#be123c', fz: 13 })}
          ${qaBox(606, 1038, 540, 174,
            ['SOAL 4 (Negasi Kuantor):', 'Ingkaran dari "Ada petugas loket yang ramah" adalah…'],
            'Tidak ada petugas loket yang ramah',
            ['¬(Ada yg sifat X) = TIDAK ADA satu pun yg sifat X!'], { bg: '#f5f3ff', border: '#7c3aed', fz: 13 })}

          ${qaBox(44, 1232, 1102, 170,
            ['SOAL 5 (Bentuk "Atau" Ekuivalen):  Ubah kalimat "Jika dokumen lengkap, maka berkas diproses" menjadi kalimat setara memakai kata "ATAU"!'],
            'Dokumen tidak lengkap ATAU berkas diproses',
            ['Pakai rumus P → Q  ≡  ¬P ∨ Q! Ingkari syarat depan ("tidak lengkap"), ganti "maka" jadi "ATAU", biarkan bagian belakang tetap ("berkas diproses") ✓'],
            { bg: '#ecfdf5', border: '#047857', fz: 14.2, lh: 24 })}

          ${card(44, 1422, 1102, 178, '#0f172a', 'CEK 3 DETIK: JANGAN PERNAH JATUH KE 3 KESALAHAN INI!',
            lines(64, 1480, [
              '✕ Salah 1 (Membalik panah):  "Jika hujan → basah", fakta "basah" → BELUM TENTU hujan! (bisa disiram!).',
              '✕ Salah 2 (Menyimpulkan "semua" dari "sebagian"):  keberadaan beberapa anggota belum membuktikan sifat seluruh kelompok.',
              '✕ Salah 3 (Membawa pengetahuan pribadi):  kerjakan HANYA berdasar teks premis, meski bunyinya terasa aneh di dunia nyata!'
            ], { fz: 13.8, lh: 30, fw: 800 }), { bg: '#f1f5f9' })}
        `;
        return frame('#4c1d95', '#2e1065', 'POSTER MATERI TIU · 08 DARI 11', 'SILOGISME &amp; LOGIKA BERSYARAT', 'Rantai P→Q→R, Ponens/Tollens, Venn Semua+Sebagian, kontraposisi, negasi &amp; 5 soal akurat', 'TIU · 08/11', body);
      }
    },

    /* ================= 9. ANALOGI & PADANAN KATA ================= */
    {
      id: 'tiu-analogi',
      group: 'TIU',
      materi: 'Analogi & Padanan Kata',
      title: 'TIU 09 · Analogi Verbal: Trik Kalimat Jembatan &amp; 10 Pola Hubungan',
      desc: 'Diagram jembatan A ══ B = C ══ D, 10 relasi favorit BKN, jaga arah & jenis kata, serta contoh soal + cara jawab cepat.',
      filename: 'GOCPNS-TIU-09-Analogi-Kalimat-Jembatan',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 232, '#0d9488', 'GAMBAR TRIK KALIMAT JEMBATAN (KUNCI 5 DETIK!)',
            `<rect x="78" y="242" width="160" height="58" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
             <text x="158" y="278" text-anchor="middle" fill="#115e59" font-size="18" font-weight="900">A: GURU</text>
             <rect x="260" y="251" width="236" height="40" rx="20" fill="#0d9488"/>
             <text x="378" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">bekerja utama di →</text>
             <rect x="518" y="242" width="190" height="58" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
             <text x="613" y="278" text-anchor="middle" fill="#115e59" font-size="18" font-weight="900">B: SEKOLAH</text>
             <text x="748" y="278" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="900">=</text>
             <rect x="784" y="242" width="330" height="58" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
             <text x="949" y="278" text-anchor="middle" fill="#14532d" font-size="17" font-weight="900">C: DOKTER  →  D: RUMAH SAKIT</text>
             <text x="595" y="344" text-anchor="middle" fill="#0f172a" font-size="14.5" font-weight="900">3 SYARAT WAJIB:   (1) Jembatan SPESIFIK   ·   (2) ARAH sama (Kiri → Kanan)   ·   (3) JENIS KATA sama (benda/kerja/sifat)</text>
             <text x="595" y="378" text-anchor="middle" fill="#be123c" font-size="13.5" font-weight="800">✕ Jika dua opsi terasa cocok → persempit kalimat jembatannya (mis. "alat khusus memotong" vs "alat umum")!</text>`, { bg: '#f0fdfa' })}

          ${card(44, 428, 1102, 470, '#0284c7', '10 JENIS HUBUNGAN ANALOGI PALING SERING KELUAR DI CAT BKN',
            table(64, 480, 1062, [230, 390, 442],
              ['Jenis Hubungan', 'Pola Kalimat Jembatan', 'Contoh Pasangan Tepat'],
              [
                ['1. Profesi — Tempat', '"___ bekerja di ___"', 'Hakim : Pengadilan  =  Apoteker : Apotek'],
                ['2. Profesi — Alat utama', '"___ memakai ___ sebagai alat utama"', 'Pelukis : Kuas  =  Penjahit : Jarum'],
                ['3. Bahan baku — Produk', '"___ dibuat dari bahan ___"', 'Kain : Benang  =  Kertas : Kayu/Pulp'],
                ['4. Bagian — Keseluruhan', '"___ merupakan bagian dari ___"', 'Jari : Tangan  =  Kelopak : Bunga'],
                ['5. Sebab — Akibat', '"___ menyebabkan timbulnya ___"', 'Gempa : Kerusakan  =  Polusi : Sesak'],
                ['6. Fungsi — Objek', '"___ berfungsi untuk ___"', 'Termometer : Suhu  =  Barometer : Tekanan'],
                ['7. Tingkat / Intensitas', '"___ tingkat lebih kuat dari ___"', 'Hujan : Badai  =  Angin : Topan'],
                ['8. Jenis — Kelompok', '"___ termasuk jenis ___"', 'Elang : Burung  =  Paus : Mamalia'],
                ['9. Sinonim / Padanan', '"___ sama artinya dengan ___"', 'Cermat : Teliti  =  Gesit : Lincah'],
                ['10. Antonim / Lawan', '"___ berlawanan arti dengan ___"', 'Longgar : Ketat  =  Fana : Kekal']
              ], { headH: 30, rowH: 39, headBg: '#0369a1', altBg: '#e0f2fe', fz: 12.2, hlLast: true }), { bg: '#f0f9ff' })}

          ${qaBox(44, 920, 540, 174,
            ['SOAL 1 (Arah Terbalik Jebakan!):', 'SENAPAN : PELURU  =  …', '(A) busur : panah  (B) air : selang'],
            '(A) busur : panah',
            ['Jembatan: "SENAPAN menembakkan PELURU" (pelontar→benda).', 'Opsi (B) terbalik arahnya ("selang menyemprotkan air")!'], { fz: 12.8 })}
          ${qaBox(606, 920, 540, 174,
            ['SOAL 2 (Jembatan Spesifik):', 'INSOMNIA : TIDUR  =  …', '(A) lapar : makan  (B) amnesia : ingat'],
            '(B) amnesia : ingat',
            ['"INSOMNIA adalah gangguan ketidakmampuan untuk TIDUR."', 'Amnesia = gangguan ketidakmampuan untuk mengingat ✓'], { bg: '#fffbeb', border: '#d97706', fz: 12.8 })}
          ${qaBox(44, 1114, 540, 174,
            ['SOAL 3 (Alat Ukur):', 'TIMBANGAN : MASSA  =  HYGROMETER : …'],
            'Kelembapan udara',
            ['"Alat untuk mengukur..." → hygrometer ukur kelembapan,', 'anemometer = kecepatan angin, barometer = tekanan udara.'], { bg: '#ecfdf5', border: '#047857', fz: 12.8 })}
          ${qaBox(606, 1114, 540, 174,
            ['SOAL 4 (Sinonim/Antonim Jebakan):', 'Tentukan lawan kata (antonim) dari KENDALA &amp; PROMINEN'],
            'Pendukung · Biasa/Tidak menonjol',
            ['Kendala = penghambat → lawan: pendukung/pendorong.', 'Prominen = menonjol/terkemuka → lawan: biasa.'], { bg: '#fff1f2', border: '#be123c', fz: 12.8 })}

          ${card(44, 1308, 1102, 292, '#4338ca', 'DAFTAR ALAT UKUR &amp; SINONIM–ANTONIM FAVORIT CPNS',
            table(64, 1360, 1062, [530, 532],
              ['Pasangan Kata / Sinonim Penting', 'Alat Ukur &amp; Ilmuwan'],
              [
                ['Absurd = tidak masuk akal   ·   Ekuivalen = setara', 'Barometer = tekanan udara   ·   Hygrometer = kelembapan'],
                ['Fana = sementara  ↔  Kekal / Baka', 'Anemometer = laju angin   ·   Seismograf = gempa'],
                ['Heterogen = beragam  ↔  Homogen = seragam', 'Speedometer = kelajuan   ·   Voltmeter = tegangan listrik'],
                ['Insinuasi = sindiran   ·   Taktis = cermat/strategis', 'Amperemeter = arus listrik   ·   Termometer = suhu'],
                ['Cacah = hitung   ·   Klasik = kuno/bernilai tinggi', 'Odometer = jarak tempuh   ·   Mikrometer = ketebalan kecil']
              ], { headH: 28, rowH: 40, headBg: '#3730a3', altBg: '#eef2ff', fz: 11.8 }), { bg: '#eef2ff' })}
        `;
        return frame('#0d9488', '#115e59', 'POSTER MATERI TIU · 09 DARI 11', 'ANALOGI &amp; PADANAN KATA', 'Trik kalimat jembatan, 10 jenis hubungan favorit BKN, arah kata, sinonim-antonim &amp; alat ukur', 'TIU · 09/11', body);
      }
    },

    /* ================= 10. PENALARAN ANALITIS & INDUKTIF ================= */
    {
      id: 'tiu-analitis-induktif',
      group: 'TIU',
      materi: 'Analitis & Induktif',
      title: 'TIU 10 · Penalaran Analitis (Urutan/Jadwal) &amp; Penalaran Induktif',
      desc: 'Diagram slot posisi 1-2-3-4-5, blok pasangan, meja bundar, eliminasi cepat & aturan validitas penalaran induktif.',
      filename: 'GOCPNS-TIU-10-Analitis-Induktif',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 340, '#6d28d9', 'GAMBAR METODE SLOT POSISI (TULIS DI KERTAS CORETAN DALAM 5 DETIK!)',
            `<text x="74" y="242" fill="#4c1d95" font-size="14" font-weight="900">1. Buat Slot Berjajar (Urutan / Antrean / Jadwal):</text>
             ${[1, 2, 3, 4, 5].map(n => {
               const bx = 74 + (n - 1) * 102;
               return `<rect x="${bx}" y="258" width="90" height="58" rx="10" fill="${n === 3 ? '#fef3c7' : (n === 1 ? '#dcfce7' : '#fff')}" stroke="#6d28d9" stroke-width="2.2"/>
                 <text x="${bx + 45}" y="280" text-anchor="middle" fill="#6d28d9" font-size="11.5" font-weight="900">Pos ${n}</text>
                 <text x="${bx + 45}" y="302" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="900">${n === 1 ? 'C (pasti!)' : (n === 3 ? 'A' : (n === 4 ? 'B' : '?'))}</text>`;
             }).join('')}
             <rect x="278" y="324" width="192" height="24" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
             <text x="374" y="340" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="900">Blok [A–B] wajib menempel!</text>

             <text x="640" y="242" fill="#0369a1" font-size="14" font-weight="900">2. Meja Bundar · Sisi Berhadapan</text>
             <circle cx="886" cy="340" r="82" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
             ${[[886, 258, 'A'], [968, 340, 'B'], [886, 422, 'C'], [804, 340, 'D']].map(([cx, cy, ch]) =>
               `<circle cx="${cx}" cy="${cy}" r="22" fill="#fff" stroke="#0284c7" stroke-width="2.5"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#075985" font-size="15" font-weight="900">${ch}</text>`
             ).join('')}
             <line x1="886" y1="280" x2="886" y2="400" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
             <line x1="826" y1="340" x2="946" y2="340" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
             <text x="886" y="456" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="800">A berhadapan dengan C · B dengan D</text>

             ${lines(74, 384, [
               '▸ Langkah 1: isi syarat PASTI dulu (mis. "C di posisi 1").',
               '▸ Langkah 2: kunci syarat BLOK (mis. "A tepat di depan B").',
               '▸ Langkah 3: coret opsi yg melanggar syarat (eliminasi cepat!)',
               '▸ Langkah 4: untuk syarat "A ≠ B", uji sisa slot yg kosong.'
             ], { fz: 13.4, lh: 26, fw: 800 })}`, { bg: '#faf5ff' })}

          ${qaBox(44, 534, 1102, 184,
            ['CONTOH ANALITIS: 5 peserta A, B, C, D, E antre. Syarat: (1) A tepat di depan B; (2) D di urutan terakhir;', '(3) E tidak di urutan 1 dan tidak bersebelahan dengan C. Urutan lengkap yang MUNGKIN dari depan?'],
            'C – A – B – E – D',
            ['Isi pasti dulu: pos 5 = D (syarat 2). Blok [A–B] butuh 2 slot berurutan → coba pos 2–3: _ , A , B , _ , D.', 'Sisa slot pos 1 dan 4 untuk C &amp; E. Karena E ≠ pos 1 (syarat 3), maka pos 1 = C dan pos 4 = E! Cek: E(4) tak sebelahan C(1) ✓'],
            { fz: 13.6, lh: 23 })}

          ${card(44, 740, 1102, 344, '#047857', 'PENALARAN INDUKTIF (SIMPULAN DARI DATA / TABEL / WACANA)',
            table(64, 794, 1062, [230, 390, 442],
              ['Jenis Induktif', 'Ciri &amp; Uji Kekuatan Bukti', 'Jebakan Umum (WAJIB CORET!)'],
              [
                ['1. Generalisasi', 'Dari sampel kecil menyimpulkan populasi luas. Kuat bila sampel BESAR, ACAK &amp; MEWAKILI.', 'Sampel cuma 5 orang di 1 kota lalu menyimpulkan "SEMUA orang Indonesia…"'],
                ['2. Kausalitas (Sebab–Akibat)', 'Buktikan korelasi bukan kebetulan! Cek apakah ada faktor ke-3 tersembunyi.', '"Saat penjualan es krim naik, orang tenggelam naik" → faktor ke-3: cuaca panas!'],
                ['3. Analogi Induktif', 'Membandingkan 2 kasus yg mirip. Kuat bila kesamaan RELEVAN dengan simpulan.', 'Hanya mirip hal luar (warna/ukuran) tetapi inti sistemnya berbeda.'],
                ['4. Simpulan Tabel/Grafik', 'Bandingkan PERSENTASE vs JUMLAH MUTLAK &amp; lihat tren naik/turun.', 'Menyebut "pasti terus naik tahun depan" padahal data cuma 2 tahun!']
              ], { headH: 30, rowH: 60, headBg: '#065f46', altBg: '#ecfdf5', fz: 12 }), { bg: '#ecfdf5' })}

          ${qaBox(44, 1106, 540, 186,
            ['CONTOH INDUKTIF (Sampel Bias):', 'Survei 20 pelanggan di toko kue A menyatakan 95%', 'warga kota menyukai kue manis. Kelemahan utamanya?'],
            'Sampel kecil &amp; bias lokasi',
            ['Pelanggan toko kue bisa berbeda dari warga pada umumnya.', '+ hanya 20 orang → tidak mewakili seluruh warga kota.'], { bg: '#fffbeb', border: '#d97706', fz: 12.6 })}
          ${qaBox(606, 1106, 540, 186,
            ['KATA KUNCI EMAS PILIHAN JAWABAN INDUKTIF:', 'Bandingkan opsi "Pasti semua..." vs "Cenderung / Berpotensi..."'],
            'Pilih bahasa terukur &amp; sesuai data!',
            ['Uji klaim “semua” atau “selalu” terhadap cakupan data.', 'Periksa sampel, waktu dan ukuran yang benar-benar diamati.'], { bg: '#e0f2fe', border: '#0284c7', fz: 12.6 })}

          ${card(44, 1314, 1102, 286, '#0f172a', 'SIMBOL SINGKAT CORETAN ANALITIS (BIAR HEMAT 30 DETIK!)',
            lines(68, 1378, [
              '▸ "A lebih tua dari B"                →  tulis:   A > B',
              '▸ "A tepat di depan B"                →  tulis:   [AB]  (blok tak boleh terpisah!)',
              '▸ "A bersebelahan dengan B (bebas)"   →  tulis:   [AB] atau [BA]',
              '▸ "A tidak boleh sebelahan C"         →  tulis:   A ✕ C',
              '▸ "C harus di posisi 1 atau 5"        →  tulis:   C ∈ {1, 5}',
              '▸ Tips emas: bila 1 soal punya banyak pertanyaan (2–3 nomor), SIMPAN sketsa posisimu untuk dipakai ulang!'
            ], { fz: 14.5, lh: 34, fw: 800 }), { bg: '#f1f5f9' })}
        `;
        return frame('#6d28d9', '#4c1d95', 'POSTER MATERI TIU · 10 DARI 11', 'ANALITIS &amp; PENALARAN INDUKTIF', 'Sketsa slot posisi, blok pasangan, meja bundar, eliminasi cepat &amp; uji kekuatan bukti induktif', 'TIU · 10/11', body);
      }
    },

    /* ================= 11. FIGURAL, MATRIKS 3x3 & JARING KUBUS/DADU ================= */
    {
      id: 'tiu-figural-kubus',
      group: 'TIU',
      materi: 'Figural & Jaring Kubus',
      title: 'TIU 11 · Figural (Serial, Analogi, Matriks 3×3) &amp; Jaring Kubus/Dadu',
      desc: 'Checklist 5 elemen visual, gambar rotasi 45°/90°/180°, pencerminan, matriks XOR & pasangan sisi pada dua jaring kubus dan dadu standar.',
      filename: 'GOCPNS-TIU-11-Figural-Matriks-Kubus',
      svg: () => {
        const body = `
          ${card(44, 174, 1102, 168, '#4338ca', 'CHECKLIST 5 LANGKAH SOAL GAMBAR (URUT DARI TERMUDAH!)',
            flowSteps(64, 232, 1062, [
              ['#4338ca', '1. Jumlah', 'Tambah/kurang titik &amp; sisi'],
              ['#0284c7', '2. Warna/Arsir', 'Hitam ↔ putih ↔ arsir'],
              ['#7c3aed', '3. Rotasi', 'Putar 45° / 90° / 180°'],
              ['#d97706', '4. Cermin', 'Flip kiri↔kanan / atas↔bawah'],
              ['#047857', '5. Matriks XOR', 'Sama hilang · Beda muncul']
            ], 76), { bg: '#eef2ff' })}

          ${card(44, 364, 540, 290, '#7c3aed', 'GAMBAR ROTASI (SEARAH vs LAWAN JARUM JAM)',
            `<g transform="translate(88,434)">
               ${[[0, 'Asli (0°)'], [115, '+90° CW'], [230, '+180°'], [345, '+270° (90° CCW)']].map(([ox, lbl], i) => {
                 const ang = i * 90;
                 return `<rect x="${ox}" y="12" width="90" height="90" rx="10" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
                   <g transform="translate(${ox + 45}, 57) rotate(${ang})">
                     <polygon points="0,-28 18,16 -18,16" fill="#6d28d9"/>
                     <circle cx="0" cy="-28" r="6" fill="#f59e0b"/>
                   </g>
                   <text x="${ox + 45}" y="124" text-anchor="middle" fill="#4c1d95" font-size="11.5" font-weight="900">${lbl}</text>`;
               }).join('')}
               <path d="M142 153 v28 h21 v-7 h-14 v-21 z M222 153 v28 h-21 v-7 h14 v-21 z" fill="#6d28d9"/>
               <line x1="182" y1="147" x2="182" y2="190" stroke="#64748b" stroke-dasharray="4 3" stroke-width="2"/>
               <text x="244" y="162" fill="#334155" font-size="12.5" font-weight="800">Cermin: bandingkan kedua sisi garis.</text>
               <text x="244" y="183" fill="#334155" font-size="12.5" font-weight="800">Rotasi: ikuti posisi titik kuning.</text>
             </g>`, { bg: '#faf5ff' })}

          ${card(606, 364, 540, 290, '#047857', 'MATRIKS XOR · ELEMEN YANG SAMA HILANG',
            `<g transform="translate(643,416)">
              ${[['HV','HC','VC'], ['HC','C','H'], ['VC','V','C']].map((row, r) => row.map((shape, c) => {
                const x = c * 62, y = r * 65, answer = r === 2 && c === 2;
                return `<g transform="translate(${x},${y})">
                  <rect width="50" height="50" rx="7" fill="${answer ? '#dcfce7' : '#fff'}" stroke="${answer ? '#15803d' : '#94a3b8'}" stroke-width="2"/>
                  ${shape.includes('H') ? '<line x1="8" y1="25" x2="42" y2="25" stroke="#0f172a" stroke-width="3"/>' : ''}
                  ${shape.includes('V') ? '<line x1="25" y1="8" x2="25" y2="42" stroke="#0f172a" stroke-width="3"/>' : ''}
                  ${shape.includes('C') ? '<circle cx="25" cy="25" r="12" fill="none" stroke="#0284c7" stroke-width="3"/>' : ''}
                </g>`;
              }).join('')).join('')}
              ${lines(211, 25, [
                '1. Baris atas: garis datar hilang.',
                '2. Baris tengah: lingkaran hilang.',
                '3. Baris bawah: garis tegak hilang.',
                '✓ Hanya lingkaran yang tersisa.',
                'Kotak hijau = hasil baris terakhir.'
              ], { fz: 13, lh: 34 })}
            </g>`, { bg: '#ecfdf5' })}

          ${card(44, 676, 1102, 412, '#0284c7', 'DUA JARING KUBUS &amp; DADU STANDAR · LIPAT UNTUK MENCARI SISI BERHADAPAN',
            `<!-- Jaring 1: Salib -->
             <g transform="translate(88,742)">
               <text x="80" y="0" text-anchor="middle" fill="#075985" font-size="14" font-weight="900">Pola 1: Salib</text>
               <rect x="54" y="18" width="52" height="52" fill="#ffe4e6" stroke="#be123c" stroke-width="2.2"/><text x="80" y="51" text-anchor="middle" font-size="20" font-weight="900" fill="#881337">A</text>
               <rect x="2" y="70" width="52" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="28" y="103" text-anchor="middle" font-size="20" font-weight="900" fill="#92400e">E</text>
               <rect x="54" y="70" width="52" height="52" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/><text x="80" y="103" text-anchor="middle" font-size="20" font-weight="900" fill="#1e3a8a">B</text>
               <rect x="106" y="70" width="52" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="132" y="103" text-anchor="middle" font-size="20" font-weight="900" fill="#92400e">F</text>
               <rect x="54" y="122" width="52" height="52" fill="#ffe4e6" stroke="#be123c" stroke-width="2.2"/><text x="80" y="155" text-anchor="middle" font-size="20" font-weight="900" fill="#881337">C</text>
               <rect x="54" y="174" width="52" height="52" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/><text x="80" y="207" text-anchor="middle" font-size="20" font-weight="900" fill="#1e3a8a">D</text>
               <text x="80" y="254" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="900">A↔C · B↔D · E↔F</text>
             </g>
             <!-- Jaring 2: Tangga 2-2-2 -->
             <g transform="translate(432,742)">
               <text x="115" y="0" text-anchor="middle" fill="#075985" font-size="14" font-weight="900">Pola 2: Tangga (2-2-2)</text>
               <rect x="20" y="34" width="52" height="52" fill="#ffe4e6" stroke="#be123c" stroke-width="2.2"/><text x="46" y="67" text-anchor="middle" font-size="20" font-weight="900" fill="#881337">1</text>
               <rect x="72" y="34" width="52" height="52" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/><text x="98" y="67" text-anchor="middle" font-size="20" font-weight="900" fill="#1e3a8a">2</text>
               <rect x="72" y="86" width="52" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="98" y="119" text-anchor="middle" font-size="20" font-weight="900" fill="#92400e">3</text>
               <rect x="124" y="86" width="52" height="52" fill="#ffe4e6" stroke="#be123c" stroke-width="2.2"/><text x="150" y="119" text-anchor="middle" font-size="20" font-weight="900" fill="#881337">4</text>
               <rect x="124" y="138" width="52" height="52" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/><text x="150" y="171" text-anchor="middle" font-size="20" font-weight="900" fill="#1e3a8a">5</text>
               <rect x="176" y="138" width="52" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="202" y="171" text-anchor="middle" font-size="20" font-weight="900" fill="#92400e">6</text>
               <text x="124" y="254" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="900">1↔4 · 2↔5 · 3↔6 (pola L!)</text>
             </g>
             <!-- Jaring 3: Dadu Standar + Eliminasi -->
             <g transform="translate(768,742)">
               <rect x="0" y="10" width="332" height="260" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2"/>
               <text x="166" y="42" text-anchor="middle" fill="#075985" font-size="15" font-weight="900">TRIK DADU STANDAR (JUMLAH = 7!)</text>
               ${pill(40, 62, 252, 36, '#ffe4e6', '#be123c', '1 ↔ 6   (1 + 6 = 7)', '#881337', 15)}
               ${pill(40, 108, 252, 36, '#dbeafe', '#1d4ed8', '2 ↔ 5   (2 + 5 = 7)', '#1e3a8a', 15)}
               ${pill(40, 154, 252, 36, '#fef3c7', '#d97706', '3 ↔ 4   (3 + 4 = 7)', '#92400e', 15)}
               <text x="166" y="220" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="900">Warna menandai pasangan di contoh</text>
               <text x="166" y="242" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">Kalau tampak bareng di kubus 3D</text>
               <text x="166" y="258" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">→ langsung CORET opsi tersebut!</text>
             </g>`, { bg: '#f0f9ff' })}

          ${qaBox(44, 1110, 1102, 166,
            ['CONTOH ELIMINASI KUBUS: Dari jaring Pola 1 (Salib: A–B–C–D vertikal, E &amp; F sayap di B), kubus mana yang TIDAK MUNGKIN terbentuk?'],
            'Kubus yg memperlihatkan A &amp; C bersamaan (atau B &amp; D, atau E &amp; F)!',
            ['Warna yang sama menandai sisi berhadapan pada dua jaring di atas.', 'Dua sisi berhadapan tidak terlihat bersamaan dari satu sudut pandang.'],
            { fz: 14, lh: 24 })}

          ${card(44, 1296, 1102, 304, '#d97706', 'CONTOH SOAL POLA SERIAL &amp; KETIDAKSAMAAN (ODD ONE OUT)',
            table(64, 1348, 1062, [230, 390, 442],
              ['Tipe Soal Figural', 'Cara Menjawab 5 Detik', 'Ciri Jebakan'],
              [
                ['Serial (lanjutkan kotak 5)', 'Lacak 1 elemen kecil dulu (arah panah / titik hitam) dari kotak 1 → 4.', 'Dua elemen bergerak beda kecepatan (mis. titik +1, panah +90°).'],
                ['Analogi Gambar (A:B = C:?)', 'Tulis aturan A→B: "putar 90° + tukar warna dalam↔luar". Terapkan ke C!', 'Jangan hanya lihat bentuk besar — cek juga sudut &amp; warna garis!'],
                ['Ketidaksamaan (1 beda)', 'Uji jumlah sudut/sisi, simetri, arah rotasi (4 searah jarum jam vs 1 terbalik!).', 'Gambar identik tapi 1 adalah HASIL CERMIN (bukan rotasi)!'],
                ['Matriks 3×3', 'Cek baris 1 &amp; 2 dulu (jumlah, gabungan, irisan, XOR) → terapkan di baris 3.', 'Terkadang pola berlaku vertikal (kolom), bukan horizontal!']
              ], { headH: 28, rowH: 52, headBg: '#b45309', altBg: '#fef3c7', fz: 12 }), { bg: '#fffbeb' })}
        `;
        return frame('#4338ca', '#312e81', 'POSTER MATERI TIU · 11 DARI 11', 'FIGURAL, MATRIKS &amp; JARING KUBUS', 'Checklist 5 hal, rotasi vs cermin, matriks XOR, 2 jaring kubus &amp; dadu standar jumlah 7', 'TIU · 11/11', body);
      }
    }
  ];

  // Small local helper for one-line hint inside card 1246 on poster 6
  function textHint(x, y, txt) {
    return `<text x="${x}" y="${y}" fill="#0f172a" font-size="13.8" font-weight="800">${esc(txt)}</text>`;
  }

  window.GOCPNS_POSTERS_TIU = TIU_POSTERS;
})();
