/* Format TIU at display time so saved questions and bank matching keep their original text. */
(function () {
  const glyphs = {
    '¼': '1/4', '½': '1/2', '¾': '3/4', '⅐': '1/7', '⅑': '1/9', '⅒': '1/10',
    '⅓': '1/3', '⅔': '2/3', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5',
    '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8', '↉': '0/3'
  };
  const lifted = '⁰¹²³⁴⁵⁶⁷⁸⁹', lowered = '₀₁₂₃₄₅₆₇₈₉';
  const bracket = { '(': ')', '[': ']', '{': '}' };
  const slash = /[/⁄∕]/g;
  const protectedText = /(?:https?:\/\/|www\.)[^\s<]+|\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b(?:tanggal|tgl\.?)\s+\d{1,2}\/\d{1,2}\b/gi;
  const units = /^(?:km|cm|mm|m|kg|mg|g|mL|L|s|dtk|menit|jam|hari|th|tahun|Rp|USD|proyek|pekerjaan|bak)$/i;
  const variable = '[A-Za-z](?:[0-9]+(?:[A-Za-z][0-9]+)*)?';
  const operand = '(?:√[ \\t]*)?(?:[0-9]+(?:[.,][0-9]+)*(?:' + variable + ')?|' +
    variable + '|[⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]+)(?:[⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]+|!|\\^[0-9]+)*';
  const leftAtom = new RegExp(operand + '$', 'u');
  const rightAtom = new RegExp('^' + operand, 'u');
  const wordCharacter = /[\p{L}\p{N}_]/u;

  const escape = value => String(value).replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function pairs(text) {
    const stack = [], open = new Map(), close = new Map();
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (bracket[ch]) stack.push(i);
      else if (')]}'.includes(ch)) {
        const from = stack.pop();
        if (bracket[text[from]] !== ch) { stack.length = 0; continue; }
        open.set(i, from);
        close.set(from, i);
      }
    }
    return { open, close };
  }

  function mathematical(value) {
    return value.trim() && /[\p{L}\p{N}]/u.test(value) &&
      !/[A-Za-z]{3,}|<|>|:|;|\n/.test(value) && !(value.length > 1 && units.test(value));
  }

  function trimGroup(value) {
    const text = value.trim();
    return bracket[text[0]] && pairs(text).close.get(0) === text.length - 1 ? text.slice(1, -1).trim() : text;
  }

  function normalizedDigits(value) {
    return /^[⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]+$/.test(value) ? [...value].map(ch =>
      lifted.includes(ch) ? lifted.indexOf(ch) : lowered.indexOf(ch)).join('') : value;
  }

  function fractionMarkers(text) {
    const stack = [], markers = [];
    for (const { 0: token, index } of text.matchAll(/[⟦|⟧]/g)) {
      const current = stack.at(-1);
      if (token === '⟦') stack.push({ start: index, divider: null });
      else if (token === '|' && current) current.divider ??= index;
      else if (token === '⟧' && current) {
        stack.pop();
        const { start, divider } = current;
        if (divider !== null && divider > start + 1 && divider < index - 1) {
          markers.push({ start, end: index + 1,
            top: text.slice(start + 1, divider), bottoms: [text.slice(divider + 1, index)] });
        }
      }
    }
    return markers;
  }

  function fractionLabel(value) {
    const marker = value.includes('⟦') ? fractionMarkers(value).at(-1) : null;
    if (!marker) return normalizedDigits(value);
    const label = value.replaceAll('⟦', '(').replaceAll('|', ' per ').replaceAll('⟧', ')');
    return marker.start === 0 && marker.end === value.length ? label : '(' + label + ')';
  }

  function fraction(top, bottom, label) {
    return '<span class="frac" role="math" aria-label="' + escape(label) + '">' +
      '<span class="fn" aria-hidden="true">' + top + '</span>' +
      '<span class="fd" aria-hidden="true">' + bottom + '</span></span>';
  }

  function ends(text, at, groups) {
    const end = text.slice(0, at).replace(/[ \t\u00a0]+$/, '').length;
    const close = groups.open.get(end - 1);
    if (close != null) {
      if (!mathematical(text.slice(close + 1, end - 1))) return null;
      const baseEnd = text[close - 1] === '^' ? close - 1 : close;
      const base = text.slice(0, baseEnd).match(leftAtom);
      return { start: base && !wordCharacter.test(text[base.index - 1] || '') ? base.index : close, end };
    }
    const match = text.slice(0, end).match(leftAtom);
    if (!match || wordCharacter.test(text[match.index - 1] || '') || text[match.index - 1] === '^') return null;
    return { start: match.index, end };
  }

  function starts(text, at, groups) {
    const start = at + text.slice(at).match(/^[ \t\u00a0]*/)[0].length;
    const valueStart = /^[+−-]/.test(text[start] || '') ? start + 1 : start;
    const close = groups.close.get(valueStart);
    let end;
    if (close != null) {
      if (!mathematical(text.slice(valueStart + 1, close))) return null;
      end = close + 1;
    } else {
      const match = text.slice(valueStart).match(rightAtom);
      if (!match) return null;
      end = valueStart + match[0].length;
      if (wordCharacter.test(text[end] || '')) return null;
    }
    const next = text[end] === '^' ? end + 1 : end;
    if (groups.close.has(next) && mathematical(text.slice(next + 1, groups.close.get(next)))) {
      end = groups.close.get(next) + 1;
    } else if (next > end) return null;
    return { start, end };
  }

  function matchBalanced(text, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < text.length; i++) {
      if (text[i] === '(') depth++;
      else if (text[i] === ')') {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function superscripts(value, encode) {
    const text = String(value ?? '');
    if (!text.includes('^') || /\bXOR\b/i.test(text)) return encode(text);
    const baseRe = /([0-9A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹ᵃᵇᵐⁿˣ⁾\)\]])$/;
    let out = '', pos = 0, i = 0;
    while (i < text.length) {
      if (text[i] !== '^') { i++; continue; }
      const before = text.slice(pos, i);
      const prevChar = before.slice(-1);
      if (!prevChar || /\s/.test(prevChar) || !baseRe.test(prevChar)) { i++; continue; }
      let exp = '', end = i + 1;
      if (text[end] === '(') {
        const close = matchBalanced(text, end);
        if (close > end + 1) {
          exp = text.slice(end + 1, close);
          end = close + 1;
        }
      } else {
        const m = text.slice(end).match(/^(?:[0-9]+(?:\.[0-9]+)?|[A-Za-z](?:\([A-Za-z0-9+\-−]+\))?|[⁰¹²³⁴⁵⁶⁷⁸⁹ᵃᵇᵐⁿˣ]+)/);
        if (m) { exp = m[0]; end += exp.length; }
      }
      if (!exp || /^\s|\s$/.test(exp)) { i++; continue; }
      out += encode(before) + '<sup>' + superscripts(exp, encode) + '</sup>';
      pos = end;
      i = end;
    }
    return out + encode(text.slice(pos));
  }

  function render(text, encode, depth = 0) {
    if (!/[/⁄∕⟦¼½¾⅐-⅞↉]/.test(text) || depth >= 24) return superscripts(text, encode);
    const protect = [...text.matchAll(protectedText)].map(m => [m.index, m.index + m[0].length]);
    const tagged = fractionMarkers(text);
    // Older TIU questions also use a tight ASCII x between two numbers for
    // multiplication. Keep it as a boundary without replacing the stored text.
    const scan = text.replace(/(\d)[xX](?=\d)/g, '$1×');
    const groups = pairs(scan);
    const candidates = tagged.slice();
    const overlaps = (start, end, ranges) => ranges.some(range => start < range[1] && end > range[0]);
    for (const match of text.matchAll(slash)) {
      const i = match.index;
      if (overlaps(i, i + 1, protect) || tagged.some(tag => i >= tag.start && i < tag.end)) continue;
      const left = ends(scan, i, groups), right = starts(scan, i + 1, groups);
      if (!left || !right || overlaps(left.start, right.end, protect)) continue;
      const top = trimGroup(text.slice(left.start, left.end));
      const bottom = trimGroup(text.slice(right.start, right.end));
      if (!mathematical(top) || !mathematical(bottom) ||
          (units.test(top) && units.test(bottom)) || /^(?:A\/B|P\/Q|N\/A|n\/a)$/.test(top + '/' + bottom)) continue;
      const bottoms = [bottom];
      let end = right.end;
      // A bare run of division operators is left-associative.
      for (let next = scan.slice(end).match(/^[ \t]*[/⁄∕]/); next; next = scan.slice(end).match(/^[ \t]*[/⁄∕]/)) {
        const divisor = starts(scan, end + next[0].length, groups);
        if (!divisor || overlaps(end, divisor.end, protect)) break;
        const part = trimGroup(text.slice(divisor.start, divisor.end));
        if (!mathematical(part)) break;
        bottoms.push(part);
        end = divisor.end;
      }
      candidates.push({ start: left.start, end, top, bottoms });
    }
    const glyphsOutsideFractions = value => {
      let start = 0, out = '';
      for (const match of value.matchAll(/[¼½¾⅐-⅞↉]/g)) {
        const [top, bottom] = glyphs[match[0]].split('/');
        out += superscripts(value.slice(start, match.index), encode) + fraction(top, bottom, top + ' per ' + bottom);
        start = match.index + 1;
      }
      return out + superscripts(value.slice(start), encode);
    };
    const part = operandText => render(normalizedDigits(operandText), encode, depth + 1);
    let from = 0, result = '';
    candidates.sort((a, b) => a.start - b.start || b.end - a.end);
    for (const candidate of candidates) {
      if (candidate.start < from) continue;
      result += glyphsOutsideFractions(text.slice(from, candidate.start));
      let html = part(candidate.top), label = fractionLabel(candidate.top);
      for (const bottom of candidate.bottoms) {
        label += ' per ' + fractionLabel(bottom);
        html = fraction(html, part(bottom), label);
      }
      result += html;
      from = candidate.end;
    }
    return result + glyphsOutsideFractions(text.slice(from));
  }

  window.TiuFractions = {
    text: value => render(String(value ?? ''), escape),
    sup: (value, encode = escape) => superscripts(String(value ?? ''), encode),
    // Trusted lesson HTML is already escaped at its source. Keep links, code
    // and figures intact while formatting their surrounding prose.
    html: value => String(value ?? '').split(/(<(?:svg|code|pre|script|style|math)\b[^>]*>[\s\S]*?<\/(?:svg|code|pre|script|style|math)\s*>|<!--[^]*?-->|<\/?[A-Za-z](?:"[^"]*"|'[^']*'|[^"'<>])*?>)/gi)
      .map((piece, i) => i % 2 ? piece : render(piece, text => text)).join('')
  };
})();
