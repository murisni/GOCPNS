/* ==========================================================================
   Library Primitif SVG Poster Dinding GOCPNS (ISO A-Series 1190 × 1684)
   Pure vector — tajam di A4/A3, aman XML, zero taint untuk ekspor PNG/PDF.
   ========================================================================== */
(function () {
  const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
  const PW = 1190, PH = 1684;
  const esc = s => String(s ?? '')
    .replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  let svgSerial = 0;
  function localSvgIds(markup) {
    const suffix = '-rkv-' + ++svgSerial;
    return markup.replace(/\bid="([\w-]+)"|url\(#([\w-]+)\)/g, (_, id, ref) =>
      id ? 'id="' + id + suffix + '"' : 'url(#' + ref + suffix + ')');
  }

  let metrics;
  function measure(text, size, weight) {
    const value = String(text).replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ({
      amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"
    })[name]);
    metrics ??= typeof document !== 'undefined' && document.createElement('canvas').getContext?.('2d');
    if (!metrics) return Array.from(value).length * size * 0.60;
    metrics.font = weight + ' ' + size + 'px ' + FONT;
    return metrics.measureText(value).width;
  }

  function fittedText(value, x, y, width, { size = 14, weight = 800, fill = '#0f172a', anchor = 'start' } = {}) {
    const measured = measure(value, size, weight);
    const fit = Math.min(size, size * width / Math.max(1, measured));
    return '<text' + ' x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" fill="' + fill +
      '" font-size="' + fit.toFixed(2) + '" font-weight="' + weight + '">' + esc(value) + '</text>';
  }

  function wrapWords(value, width, size, weight) {
    const lines = [];
    let line = '';
    for (const word of String(value).split(/\s+/)) {
      const next = (line ? line + ' ' : '') + word;
      if (!line || measure(next, size, weight) <= width) line = next;
      else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function frame(accent, accentDark, kicker, title, subtitle, pageTag, body, foot) {
    return localSvgIds(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${PH}" width="${PW}" height="${PH}" font-family="${FONT}">
      <defs>
        <marker id="rkArr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#475569"/>
        </marker>
        <marker id="rkArrB" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1d4ed8"/>
        </marker>
        <marker id="rkArrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#6d28d9"/>
        </marker>
        <marker id="rkArrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#047857"/>
        </marker>
        <marker id="rkArrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#be123c"/>
        </marker>
        <marker id="rkArrO" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/>
        </marker>
      </defs>
      <rect width="${PW}" height="${PH}" fill="#ffffff"/>
      <rect x="24" y="24" width="${PW - 48}" height="${PH - 48}" rx="22" fill="#ffffff" stroke="${accent}" stroke-width="5"/>
      <rect x="24" y="24" width="${PW - 48}" height="126" rx="19" fill="${accent}"/>
      <rect x="24" y="122" width="${PW - 48}" height="28" fill="${accent}"/>
      <rect x="24" y="144" width="${PW - 48}" height="8" fill="${accentDark}"/>
      <text x="56" y="59" fill="#fef3c7" font-size="15.5" font-weight="900" letter-spacing="1.6">${esc(kicker)}</text>
      ${fittedText(title, 56, 102, 900, { size: 36, weight: 900, fill: "#fff" })}
      ${fittedText(subtitle, 56, 132, 900, { size: 16, weight: 600, fill: "#f8fafc" })}
      <rect x="970" y="48" width="166" height="44" rx="22" fill="${accentDark}"/>
      <text x="1053" y="76" text-anchor="middle" fill="#ffffff" font-size="15.5" font-weight="900">${esc(pageTag)}</text>
      <text x="1053" y="122" text-anchor="middle" fill="#fef3c7" font-size="13.5" font-weight="800">GOCPNS · A4/A3</text>
      ${body}
      <line x1="48" y1="1622" x2="${PW - 48}" y2="1622" stroke="#cbd5e1" stroke-width="2"/>
      <text x="${PW / 2}" y="1648" text-anchor="middle" fill="#475569" font-size="13.5" font-weight="700">${esc(foot || 'GOCPNS · Cetak ukuran A4 atau A3 berwarna untuk ditempel di dinding ruang belajar')}</text>
    </svg>`);
  }

  function card(x, y, w, h, color, headText, inner, opts = {}) {
    const bg = opts.bg || '#ffffff';
    const hh = opts.headH || 36;
    const fz = opts.headFz || 15.5;
    const badge = opts.badge
      ? `<rect x="${x + w - (opts.badgeW || 110) - 10}" y="${y + 7}" width="${opts.badgeW || 110}" height="${hh - 14}" rx="999" fill="rgba(255,255,255,0.22)"/>
         <text x="${x + w - (opts.badgeW || 110) / 2 - 10}" y="${y + hh / 2 + 5}" text-anchor="middle" fill="#fef3c7" font-size="12" font-weight="900">${esc(opts.badge)}</text>`
      : '';
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${bg}" stroke="${opts.stroke || color}" stroke-width="${opts.sw || 2.2}"/>
      <rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="${color}"/>
      <rect x="${x}" y="${y + hh - 12}" width="${w}" height="12" fill="${color}"/>
      ${fittedText(headText, x + 16, y + hh / 2 + 6, w - (opts.badge ? (opts.badgeW || 110) + 42 : 32), { size: fz, weight: 900, fill: "#fff" })}
      ${badge}
      ${inner}
    </g>`;
  }

  function lines(x, y, list, opts = {}) {
    const fz = opts.fz || 14.5;
    const lh = opts.lh || fz * 1.44;
    const col = opts.color || '#0f172a';
    const fw = opts.fw || 600;
    const anchor = opts.anchor || 'start';
    return list.map((ln, i) => {
      const isStrong = typeof ln === 'string' && (ln.startsWith('★') || ln.startsWith('✓') || ln.startsWith('▸'));
      const style = { size: fz, anchor, fill: opts.hl && isStrong ? opts.hl : col, weight: isStrong ? 800 : fw };
      return fittedText(ln, x, y + i * lh, opts.width ?? Infinity, style);
    }).join('');
  }

  function qaBox(x, y, w, h, q, ans, fast, opts = {}) {
    const bg = opts.bg || '#f0f9ff';
    const border = opts.border || '#0284c7';
    const qArr = Array.isArray(q) ? q : [q];
    const fArr = Array.isArray(fast) ? fast : [fast];
    const fz = opts.fz || 13.5;
    const compact = h < 130;
    const pad = compact ? 8 : 12;
    const labelY = y + (compact ? 15 : 22);
    const qTop = labelY + (compact ? 15 : 19);
    let questions = qArr.flatMap(line => wrapWords(line, w - 28, fz, 800));
    let notes = fArr.flatMap(line => wrapWords(line, w - 28, fz, 700));
    const lineGap = compact ? 4 : 7;
    let lh = Math.min(opts.lh || fz * 1.4, (y + h - qTop - pad - lineGap * 2) / (questions.length + notes.length));
    if (lh < fz * 1.02) {
      questions = qArr;
      notes = fArr;
      lh = Math.min(opts.lh || fz * 1.4, (y + h - qTop - pad - lineGap * 2) / (questions.length + notes.length));
    }
    const font = Math.min(fz, lh * 0.9);
    const aY = qTop + questions.length * lh + lineGap;
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${bg}" stroke="${border}" stroke-width="2" stroke-dasharray="6 4"/>
      ${fittedText('CONTOH DAN CARA CEPAT', x + 14, labelY, w - 28, { size: compact ? 10 : 12, fill: '#0369a1', weight: 900 })}
      ${questions.map((line, i) => fittedText(line, x + 14, qTop + i * lh, w - 28, { size: font })).join('')}
      <rect x="${x + 14}" y="${aY - font - 2}" width="${w - 28}" height="${font + 7}" rx="6" fill="#dcfce7" stroke="#16a34a"/>
      ${fittedText('✓ ' + ans, x + 23, aY, w - 46, { size: font, fill: '#14532d', weight: 900 })}
      ${notes.map((line, i) => fittedText(line, x + 14, aY + lineGap + (i + 1) * lh, w - 28, { size: font, fill: '#334155', weight: 700 })).join('')}
    </g>`;
  }

  function pill(x, y, w, h, fill, stroke, txt, txtColor, fz = 13) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
            ${fittedText(txt, x + w / 2, y + h / 2 + fz * 0.36, w - 14, { size: fz, weight: 900, fill: txtColor, anchor: 'middle' })}`;
  }

  function formulaBar(x, y, w, h, text, accent = '#6d28d9', bg = '#f5f3ff', txtCol = '#3b0764', fz = 14) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${bg}" stroke="${accent}" stroke-width="1.5"/>
            <rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${accent}"/>
            ${fittedText(text, x + 16, y + h / 2 + fz * 0.35, w - 32, { size: fz, weight: 900, fill: txtCol })}`;
  }

  function trapBar(x, y, w, h, text, fz = 12.8) {
    const arr = Array.isArray(text) ? text : [text];
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.6"/>
            ${arr.map((ln, i) => fittedText(ln, x + 12, y + 20 + i * (fz * 1.38), w - 24, { size: fz, fill: '#991b1b' })).join('')}`;
  }

  /* ---- VISUAL LOMPATAN DERET ANGKA (Panah Lengkung + Operasi ×2, +4, ÷3, dll.) ---- */
  function arcSeq(x, y, w, nums, ops, opts = {}) {
    const n = nums.length;
    const r = opts.r || 20;
    const cy = y + (opts.arcH || 34) + r;
    const padX = r + 14;
    const step = n > 1 ? (w - padX * 2) / (n - 1) : 0;
    const col = opts.color || '#6d28d9';
    const ansIdx = opts.ansIdx ?? n - 1;
    const arcY = opts.arcH || 28;
    const opFz = opts.opFz || 11.5;
    const numFz = opts.numFz || 13.5;

    let out = '';
    // Draw arcs first
    for (let i = 0; i < n - 1; i++) {
      const x1 = x + padX + i * step;
      const x2 = x + padX + (i + 1) * step;
      const xm = (x1 + x2) / 2;
      const op = ops[i] ?? '';
      const lastOp = i === n - 2 && opts.highlightLast !== false;
      const opCol = lastOp ? '#15803d' : col;
      out += `<path d="M${(x1 + 5).toFixed(1)} ${(cy - r - 2).toFixed(1)} Q${xm.toFixed(1)} ${(cy - r - arcY).toFixed(1)} ${(x2 - 7).toFixed(1)} ${(cy - r - 4).toFixed(1)}" fill="none" stroke="${opCol}" stroke-width="${lastOp ? 2.4 : 1.9}"/>`;
      // Tiny arrowhead pointing down-right
      out += `<polygon points="${(x2 - 5).toFixed(1)},${(cy - r - 2).toFixed(1)} ${(x2 - 12).toFixed(1)},${(cy - r - 10).toFixed(1)} ${(x2 - 3).toFixed(1)},${(cy - r - 11).toFixed(1)}" fill="${opCol}"/>`;
      // Op pill background
      const pw = Math.max(30, op.length * (opFz * 0.68) + 10);
      out += `<rect x="${(xm - pw / 2).toFixed(1)}" y="${(cy - r - arcY * 0.85 - opFz * 0.5).toFixed(1)}" width="${pw.toFixed(1)}" height="${(opFz + 6).toFixed(1)}" rx="6" fill="${lastOp ? '#dcfce7' : '#ffffff'}" stroke="${opCol}" stroke-width="1.2"/>`;
      out += `<text x="${xm.toFixed(1)}" y="${(cy - r - arcY * 0.85 + opFz * 0.45).toFixed(1)}" text-anchor="middle" fill="${opCol}" font-size="${opFz}" font-weight="900">${esc(op)}</text>`;
    }
    // Draw nodes
    for (let i = 0; i < n; i++) {
      const cx = x + padX + i * step;
      const isAns = i === ansIdx;
      const txt = String(nums[i]);
      const nw = txt.length > 3 ? r * 2 + (txt.length - 3) * 7 : r * 2;
      out += `<rect x="${(cx - nw / 2).toFixed(1)}" y="${(cy - r).toFixed(1)}" width="${nw.toFixed(1)}" height="${(r * 2).toFixed(1)}" rx="${r}" fill="${isAns ? '#dcfce7' : '#ffffff'}" stroke="${isAns ? '#16a34a' : col}" stroke-width="${isAns ? 2.6 : 2}"/>`;
      out += `<text x="${cx.toFixed(1)}" y="${(cy + numFz * 0.36).toFixed(1)}" text-anchor="middle" fill="${isAns ? '#14532d' : '#0f172a'}" font-size="${numFz}" font-weight="900">${esc(txt)}</text>`;
    }
    return `<g>${out}</g>`;
  }

  /* ---- VISUAL SELISIH BERTINGKAT 2 ---- */
  function tier2Arc(x, y, w, nums, d1, d2, opts = {}) {
    const n = nums.length;
    const r = opts.r || 17;
    const cy = y + r + 2;
    const padX = r + 10;
    const step = (w - padX * 2) / (n - 1);
    const col = opts.color || '#6d28d9';
    let out = '';
    for (let i = 0; i < n; i++) {
      const cx = x + padX + i * step;
      const ans = i === n - 1;
      out += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="${r}" fill="${ans ? '#dcfce7' : '#fff'}" stroke="${ans ? '#16a34a' : col}" stroke-width="${ans ? 2.4 : 1.9}"/>`;
      out += `<text x="${cx.toFixed(1)}" y="${cy + 5}" text-anchor="middle" fill="${ans ? '#14532d' : '#0f172a'}" font-size="12.5" font-weight="900">${esc(nums[i])}</text>`;
    }
    for (let i = 0; i < d1.length; i++) {
      const x1 = x + padX + i * step + 4, x2 = x + padX + (i + 1) * step - 4, xm = (x1 + x2) / 2;
      const last = i === d1.length - 1;
      out += `<path d="M${x1.toFixed(1)} ${cy + r} Q${xm.toFixed(1)} ${cy + r + 24} ${x2.toFixed(1)} ${cy + r}" fill="none" stroke="${last ? '#16a34a' : col}" stroke-width="1.6"/>`;
      out += `<text x="${xm.toFixed(1)}" y="${cy + r + 23}" text-anchor="middle" fill="${last ? '#15803d' : col}" font-size="11.2" font-weight="900">${esc(d1[i])}</text>`;
    }
    for (let i = 0; i < d2.length; i++) {
      const xm1 = x + padX + (i + 0.5) * step, xm2 = x + padX + (i + 1.5) * step, xm = (xm1 + xm2) / 2;
      out += `<path d="M${(xm1 + 8).toFixed(1)} ${cy + r + 27} Q${xm.toFixed(1)} ${cy + r + 49} ${(xm2 - 8).toFixed(1)} ${cy + r + 27}" fill="none" stroke="#d97706" stroke-width="1.5"/>`;
      out += `<text x="${xm.toFixed(1)}" y="${cy + r + 47}" text-anchor="middle" fill="#b45309" font-size="10.8" font-weight="900">${esc(d2[i])}</text>`;
    }
    return `<g>${out}</g>`;
  }

  /* ---- VISUAL SELANG-SELING GANJIL-GENAP ---- */
  function altArc(x, y, w, nums, oddOp, evenOp, opts = {}) {
    const n = nums.length;
    const bw = opts.bw || 34, bh = opts.bh || 28;
    const cy = y + 36;
    const padX = bw / 2 + 8;
    const step = (w - padX * 2) / (n - 1);
    const ansIdx = opts.ansIdx ?? n - 1;
    let out = '';
    for (let i = 0; i < n; i++) {
      const cx = x + padX + i * step;
      const odd = i % 2 === 0;
      const ans = i === ansIdx;
      out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(cy - bh / 2).toFixed(1)}" width="${bw}" height="${bh}" rx="7" fill="${ans ? '#dcfce7' : (odd ? '#ede9fe' : '#e0f2fe')}" stroke="${ans ? '#16a34a' : (odd ? '#6d28d9' : '#0284c7')}" stroke-width="${ans ? 2.5 : 1.7}"/>`;
      out += `<text x="${cx.toFixed(1)}" y="${cy + 5}" text-anchor="middle" fill="${ans ? '#14532d' : '#0f172a'}" font-size="12" font-weight="900">${esc(nums[i])}</text>`;
    }
    for (let i = 0; i < n - 2; i += 2) {
      const x1 = x + padX + i * step, x2 = x + padX + (i + 2) * step, xm = (x1 + x2) / 2;
      out += `<path d="M${x1.toFixed(1)} ${cy - bh / 2 - 2} Q${xm.toFixed(1)} ${cy - bh / 2 - 30} ${x2.toFixed(1)} ${cy - bh / 2 - 2}" fill="none" stroke="#6d28d9" stroke-width="1.6"/>`;
      out += `<text x="${xm.toFixed(1)}" y="${cy - bh / 2 - 17}" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="900">${esc(oddOp)}</text>`;
    }
    for (let i = 1; i < n - 2; i += 2) {
      const x1 = x + padX + i * step, x2 = x + padX + (i + 2) * step, xm = (x1 + x2) / 2;
      out += `<path d="M${x1.toFixed(1)} ${cy + bh / 2 + 2} Q${xm.toFixed(1)} ${cy + bh / 2 + 30} ${x2.toFixed(1)} ${cy + bh / 2 + 2}" fill="none" stroke="#0284c7" stroke-width="1.6"/>`;
      out += `<text x="${xm.toFixed(1)}" y="${cy + bh / 2 + 26}" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="900">${esc(evenOp)}</text>`;
    }
    return `<g>${out}</g>`;
  }

  /* ---- VISUAL LONCAT 3 JALUR ---- */
  function triArc(x, y, w, nums, opts = {}) {
    const n = nums.length;
    const padX = 22;
    const step = (w - padX * 2) / (n - 1);
    const cy = y + 26;
    const fills = ['#ffe4e6', '#e0f2fe', '#dcfce7'];
    const strokes = ['#be123c', '#0284c7', '#16a34a'];
    let out = '';
    for (let lane = 0; lane < 3; lane++) {
      for (let i = lane; i + 3 < n; i += 3) {
        const x1 = x + padX + i * step, x2 = x + padX + (i + 3) * step, xm = (x1 + x2) / 2;
        const dir = lane === 1 ? 1 : -1;
        const ay = cy + dir * (lane === 2 ? 33 : 24);
        out += `<path d="M${x1.toFixed(1)} ${cy + dir * 13} Q${xm.toFixed(1)} ${ay + dir * 16} ${x2.toFixed(1)} ${cy + dir * 13}" fill="none" stroke="${strokes[lane]}" stroke-width="1.5" stroke-dasharray="${lane === 2 ? '4 2' : 'none'}"/>`;
      }
    }
    for (let i = 0; i < n; i++) {
      const cx = x + padX + i * step;
      const lane = i % 3;
      const ans = i === n - 1;
      out += `<rect x="${(cx - 17).toFixed(1)}" y="${cy - 13}" width="34" height="26" rx="6" fill="${ans ? '#16a34a' : fills[lane]}" stroke="${strokes[lane]}" stroke-width="${ans ? 2.4 : 1.7}"/>`;
      out += `<text x="${cx.toFixed(1)}" y="${cy + 5}" text-anchor="middle" fill="${ans ? '#fff' : '#0f172a'}" font-size="11.5" font-weight="900">${esc(nums[i])}</text>`;
    }
    return `<g>${out}</g>`;
  }

  /* ---- VISUAL FIBONACCI (2 Panah Sumber Bergabung) ---- */
  function fiboArc(x, y, w, nums, extraLabel = '') {
    const n = nums.length;
    const r = 17;
    const cy = y + 44;
    const padX = r + 10;
    const step = (w - padX * 2) / (n - 1);
    let out = '';
    for (let i = 2; i < n; i++) {
      const xA = x + padX + (i - 2) * step;
      const xB = x + padX + (i - 1) * step;
      const xT = x + padX + i * step;
      const isLast = i === n - 1;
      const c = isLast ? '#16a34a' : '#d97706';
      out += `<path d="M${xA.toFixed(1)} ${cy - r} Q${((xA + xT) / 2).toFixed(1)} ${cy - r - 28} ${(xT - 4).toFixed(1)} ${cy - r - 2}" fill="none" stroke="${c}" stroke-width="${isLast ? 2 : 1.3}" stroke-dasharray="${isLast ? 'none' : '3 2'}"/>`;
      out += `<path d="M${xB.toFixed(1)} ${cy - r} Q${((xB + xT) / 2).toFixed(1)} ${cy - r - 16} ${(xT - 2).toFixed(1)} ${cy - r - 2}" fill="none" stroke="${c}" stroke-width="${isLast ? 2 : 1.3}"/>`;
    }
    if (extraLabel) {
      out += `<text x="${x + w / 2}" y="${y + 10}" text-anchor="middle" fill="#b45309" font-size="11" font-weight="900">${esc(extraLabel)}</text>`;
    }
    for (let i = 0; i < n; i++) {
      const cx = x + padX + i * step;
      const ans = i === n - 1;
      out += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="${r}" fill="${ans ? '#dcfce7' : '#fffbeb'}" stroke="${ans ? '#16a34a' : '#d97706'}" stroke-width="${ans ? 2.5 : 1.8}"/>`;
      out += `<text x="${cx.toFixed(1)}" y="${cy + 5}" text-anchor="middle" fill="${ans ? '#14532d' : '#0f172a'}" font-size="12" font-weight="900">${esc(nums[i])}</text>`;
    }
    return `<g>${out}</g>`;
  }

  /* ---- VISUAL FLOWCHART ---- */
  function flowSteps(x, y, w, steps, h = 58) {
    const n = steps.length;
    const gap = 14;
    const bw = (w - gap * (n - 1)) / n;
    let out = '';
    steps.forEach(([col, top, bot], i) => {
      const bx = x + i * (bw + gap);
      out += `<rect x="${bx.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="${h}" rx="10" fill="#fff" stroke="${col}" stroke-width="2.2"/>
              <rect x="${bx.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="24" rx="8" fill="${col}"/>
              <text x="${(bx + bw / 2).toFixed(1)}" y="${y + 16}" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">${esc(top)}</text>
              <text x="${(bx + bw / 2).toFixed(1)}" y="${y + 44}" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">${esc(bot)}</text>`;
      if (i < n - 1) {
        out += `<line x1="${(bx + bw + 1).toFixed(1)}" y1="${y + h / 2}" x2="${(bx + bw + gap - 2).toFixed(1)}" y2="${y + h / 2}" stroke="#475569" stroke-width="2.4" marker-end="url(#rkArr)"/>`;
      }
    });
    return `<g>${out}</g>`;
  }

  /* ---- SIMPLE VECTOR TABLE ---- */
  function table(x, y, w, colWidths, headers, rows, opts = {}) {
    const hh = opts.headH || 30;
    const rh = opts.rowH || 28;
    const hc = opts.headBg || '#4c1d95';
    const alt = opts.altBg || '#f5f3ff';
    const fz = opts.fz || 12;
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="${hc}"/>`;
    let cx = x;
    headers.forEach((hd, i) => {
      out += fittedText(hd, cx + 10, y + hh / 2 + fz * 0.34, colWidths[i] - 20,
        { size: fz, weight: 900, fill: '#fff' });
      cx += colWidths[i];
    });
    rows.forEach((r, ri) => {
      const ry = y + hh + ri * rh;
      out += `<rect x="${x}" y="${ry}" width="${w}" height="${rh}" fill="${ri % 2 ? alt : '#fff'}"/>`;
      let rx = x;
      r.forEach((cell, ci) => {
        const color = ci === r.length - 1 && opts.hlLast ? '#14532d' : '#0f172a';
        const weight = ci === 0 || (ci === r.length - 1 && opts.hlLast) ? 800 : 600;
        const width = colWidths[ci] - 20;
        const lh = fz * 1.26;
        const wrapped = wrapWords(cell, width, fz, weight);
        const cellLines = wrapped.length * lh + 5 <= rh ? wrapped : [cell];
        for (let i = 0; i < cellLines.length; i++) {
          const baseline = ry + rh / 2 + fz * 0.34 + (i - (cellLines.length - 1) / 2) * lh;
          out += fittedText(cellLines[i], rx + 10, baseline, width, { size: fz, weight, fill: color });
        }
        rx += colWidths[ci];
      });
      out += `<line x1="${x}" y1="${ry + rh}" x2="${x + w}" y2="${ry + rh}" stroke="#e2e8f0" stroke-width="1"/>`;
    });
    return `<g>${out}</g>`;
  }

  function seaZones(x, y, width) {
    const baseline = 42;
    const rows = [
      ['Laut teritorial · 0–12 mil', 42, 191, '#1d4ed8'],
      ['Zona tambahan · 12–24 mil', 191, 350, '#0e7490'],
      ['ZEE · di luar teritorial hingga 200 mil', 191, 560, '#047857']
    ];
    return `<g transform="translate(${x},${y}) scale(${width / 584})">
      <path d="M${baseline} 36 H560" stroke="#334155" stroke-width="2"/>
      ${[[baseline,'0'], [191,'12'], [350,'24'], [560,'200']].map(([at, label]) =>
        `<path d="M${at} 30 V44" stroke="#334155" stroke-width="2"/>
         ${fittedText(label, at, 24, 70, { size: 15, anchor: 'middle' })}`).join('')}
      ${rows.map(([label, start, end, color], i) => {
        const yRow = 54 + i * 34;
        return `<rect x="${start}" y="${yRow}" width="${end - start}" height="28" rx="7" fill="${color}"/>
          ${fittedText(label, (start + end) / 2, yRow + 18, end - start - 12, { size: 12.5, fill: '#fff', anchor: 'middle' })}`;
      }).join('')}
      ${fittedText('Mil laut dari garis pangkal · diagram tidak berskala', baseline, 170, 518, { size: 12, fill: '#334155' })}
    </g>`;
  }

  window.GOCPNS_POSTER_LIB = {
    FONT, PW, PH, esc, localSvgIds, fittedText, frame, card, lines, qaBox, pill, formulaBar, trapBar,
    arcSeq, tier2Arc, altArc, triArc, fiboArc, flowSteps, table, seaZones
  };
})();
