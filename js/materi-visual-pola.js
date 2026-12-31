/* Materi dan latihan berangkat dari varian dan bentuk soal yang sama. */
const skdVisualLesson = (() => {
  const labels = { teks: 'Teks', tabel: 'Tabel', kotak: 'Kotak angka', gambar: 'Gambar' };
  const deretDiagramIds = new Set([
    'tiu-pola-deret-beda', 'tiu-pola-deret-selisih-bertingkat', 'tiu-pola-deret-selang'
  ]);

  function textTable(q) {
    if (q.sequenceTable?.length || q.svg || q.img) return null;
    const rows = String(q.q || '').split('\n');
    const columns = line => line.split('|').map(cell => cell.trim());
    const header = rows.findIndex(line => /^\s*(?:indeks|suku ke-?|no\.?|waktu|kelompok|kategori|data|tahun)\s*\|/i.test(line));
    if (header < 0) return null;
    const headings = columns(rows[header]), values = [];
    for (let i = header + 1; i < rows.length; i++) {
      const cells = columns(rows[i]);
      if (cells.length !== headings.length || cells.some(cell => !cell)) break;
      values.push(cells);
    }
    return values.length >= 2 ? {
      before: rows.slice(0, header).join('\n').trim(),
      after: rows.slice(header + values.length + 1).join('\n').trim(),
      headings, values
    } : null;
  }

  function table(q, headings, values, name = 'Tabel soal') {
    return `<div class="tiu-index-wrap skd-lesson-table" tabindex="0" role="region" aria-label="${name}">
      <table class="tiu-index-table"><thead><tr>${headings.map(value =>
        `<th scope="col">${questionText(q, value)}</th>`).join('')}</tr></thead>
      <tbody>${values.map(([label, ...cells]) => `<tr><th scope="row">${questionText(q, label)}</th>
        ${cells.map(value => `<td${value === '?' || value === '…' ? ' class="skd-lesson-blank"' : ''}>${questionText(q, value)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
  }

  function formattedStem(q) {
    const grid = textTable(q);
    return grid ? [grid.before && questionText(q, grid.before),
      table(q, grid.headings, grid.values),
      grid.after && questionText(q, grid.after)].filter(Boolean).join('') : questionText(q);
  }

  function formatOf(q, pattern) {
    if (pattern?.id.startsWith('tiu-pola-kotak-angka-') && q.svg) return 'kotak';
    if (q.sequenceTable?.length || textTable(q)) return 'tabel';
    if (q.svg || q.img || q.options.some(option => /(?:^|\.\s*)IMG:/.test(option))) return 'gambar';
    return 'teks';
  }

  function variants(pattern, pool) {
    const original = skdSummary.examples(pattern.cat).get(pattern.id);
    if (!original) return [];
    const eligible = pool.filter(q => q.explanation && skdPatterns.of(q)?.id === pattern.id);
    const defaultFormat = formatOf(original.q, pattern);
    const byFormat = new Map([[defaultFormat, []]]);
    for (const q of eligible) {
      const format = formatOf(q, pattern);
      if (!byFormat.has(format)) byFormat.set(format, []);
      byFormat.get(format).push(q);
    }
    // Pilihan bentuk lain tampil ketika ada satu contoh dan satu soal terpisah.
    return [...byFormat].flatMap(([format, qs]) => {
      if (format === defaultFormat) return qs.length ? [{ format, example: original, exercises: qs }] : [];
      if (qs.length < 2) return [];
      const [q, ...exercises] = qs;
      return [{ format, example: { ...original, q, rule: q.studyHint?.rule || original.rule }, exercises }];
    });
  }

  function stepDiagram(q, pattern) {
    const id = pattern?.id;
    if (id === 'tiu-deret-jumlah-ke-suku') {
      const grid = textTable(q);
      const target = Number(q.q.match(/nilai suku ke-(\d+)/i)?.[1]);
      const totals = new Map(grid?.values.map(([index, value]) => [Number(index), Number(value)]));
      const prior = totals.get(target - 1), last = totals.get(target);
      if (Number.isInteger(prior) && Number.isInteger(last)) {
        return table(q, ['Yang dibaca', 'Nilai'], [
          [`Jumlah sampai suku ke-${target - 1}`, prior],
          [`Jumlah sampai suku ke-${target}`, last],
          [`Nilai suku ke-${target}`, `${last} − ${prior} = ${last - prior}`]
        ], 'Selisih jumlah kumulatif');
      }
    }
    if ((id === 'tiu-pola-deret-tabel-indeks-lompat' || skdPrimaryPattern(id) === 'tiu-pola-deret-tabel-indeks-lompat') && q.sequenceTable?.length) {
      const known = q.sequenceTable.filter(([index,value]) => Number.isInteger(index) && Number.isInteger(value)).sort(([a], [b]) => a-b);
      if (known.length < 2) return '';
      const [[start, value], [end, next]] = known, jump = end - start, change = next - value;
      if (jump <= 0 || change % jump) return '';
      return `<figure class="skd-lesson-jump" aria-label="Cara membaca jarak indeks">
        <div><small>Suku ke-${start}</small><b>${value}</b></div>
        <div class="skd-lesson-jump-arrow"><b>${jump} lompatan</b><span aria-hidden="true">⟶</span><small>Perubahan ${change}</small></div>
        <div><small>Suku ke-${end}</small><b>${next}</b></div>
        <figcaption>Beda tiap lompatan = ${change} ÷ ${jump} = <b>${change / jump}</b></figcaption>
      </figure>`;
    }
    if (!deretDiagramIds.has(id)) return '';
    const parts = q.q.trim().split('\n').at(-1).split(/,\s+/);
    if (parts.length < 4 || !parts.every(x => /^[−+-]?\d+$|^…$|^\.{3}$|^\?$/.test(x))) return '';
    const answer = String(q.options[q.ans]).replace(/^[A-E]\.\s*/, '');
    if (!/^[−+-]?\d+$/.test(answer) || parts.filter(x => /[.…?]/.test(x)).length !== 1) return '';
    const nums = parts.map(x => Number((/[.…?]/.test(x) ? answer : x).replace('−','-')));
    if (id === 'tiu-pola-deret-selang') {
      const row = odd => nums.map((x, i) => i % 2 === Number(!odd) ? x : '—');
      return table(q, ['Posisi', ...nums.map((_,i)=>i+1)], [['Ganjil', ...row(true)], ['Genap', ...row(false)]], 'Larik ganjil dan genap');
    }
    const diff = list => list.slice(1).map((x,i) => x - list[i]);
    const first = diff(nums), second = diff(first);
    const rows = [['Nilai', ...nums], ['Beda pertama', '—', ...first]];
    if (id === 'tiu-pola-deret-selisih-bertingkat' && second.every(x => x === second[0])) rows.push(['Beda kedua', '—', '—', ...second]);
    return table(q, ['Suku ke-', ...nums.map((_,i)=>i+1)], rows, 'Jejak perubahan antar suku');
  }

  const question = q => `<div class="skd-lesson-stem">${escQ(q)}</div>${q.svg
    ? `<figure class="skd-lesson-figure">${q.svg}</figure>` : ''}`;

  function explanation(q, support = []) {
    const format = value => questionText(q, formatOptionReferences(q, value));
    const compact = value => String(value || '').replace(/^(?:rumus(?: \/ aturan)?|cara cepat|logika)\s*—\s*/i,'')
      .toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
    const steps = q.solutionSteps?.length ? q.solutionSteps : [q.explanation];
    const lead = new Set(support.map(compact));
    const lines = steps.filter(line => {
      const key = compact(line);
      if (!key || lead.has(key)) return false;
      lead.add(key);
      return true;
    });
    if (lines.length <= 1) return lines.map(line => `<p>${format(line)}</p>`).join('');
    return `<ol class="skd-lesson-steps">${lines.map(line => `<li>${format(line)}</li>`).join('')}</ol>`;
  }

  function worked(pattern, example) {
    const { q, rule, formula } = example;
    const same = rule && formula && rule.trim().replace(/\.$/, '') === formula.trim().replace(/\.$/, '');
    const prompt = rule ? questionText(q, formatOptionReferences(q, rule)) : '';
    const best = escO(q.options[q.ans], q);
    const comparison = q.category === 'TKP' ? skdStudy.feedback(q, q.ans).comparison : '';
    const diagram = stepDiagram(q, pattern);
    const source = q.category === 'TWK' && /^https:\/\/(?:[\w-]+\.)?(?:menpan\.go\.id|dpr\.go\.id|bpk\.go\.id|kemendikdasmen\.go\.id|setneg\.go\.id|kpk\.go\.id)\//i.test(q.source || '')
      ? `<a class="rkp-link" href="${escText(q.source)}" target="_blank" rel="noopener">Buka rujukan resmi</a>` : '';
    return `<article class="canonical-lesson skd-lesson-guide" data-lesson-pattern="${pattern.id}">
      <h2>Konsep & cara mengenali</h2>
      ${prompt ? `<p>${prompt}</p>` : ''}
      ${formula && !same ? `<p class="skd-lesson-formula"><b>Rumus</b> ${questionText(q, formula)}</p>` : ''}
      <section class="skd-lesson-worked">
        <h2>Contoh terbimbing</h2>
        ${question(q)}
        <details class="skd-lesson-solution" data-example-id="${escText(q.id)}" ontoggle="App.observePatternQuestion(this)">
          <summary>Cara menjawab</summary>
          ${diagram}
      ${comparison || `<p class="skd-lesson-best"><b>Jawaban</b> ${best}</p>`}
          ${q.category === 'TKP' && comparison && (q.scoreContrast || q.reasons?.length) ? '' : explanation(q, [rule, formula])}
          ${source}
        </details>
      </section>
    </article>`;
  }

  function quickCheck(q) {
    return `<details class="canonical-lesson skd-lesson-check" data-example-id="${escText(q.id)}" ontoggle="App.observePatternQuestion(this)">
      <summary>Coba sendiri · 1 soal</summary>
      ${question(q)}
      <div data-question-id="${escText(q.id)}">
        <div role="group" aria-label="Pilihan jawaban">
          ${q.options.map((option, i) => `<button type="button" class="skd-lesson-option" data-option="${i}" onclick="App.answerPatternCheck(this)">
            <b>${LETTERS[i]}.</b><span>${escO(option, q)}<small class="skd-lesson-option-state"></small></span></button>`).join('')}
        </div>
        <div class="skd-lesson-response" role="status" tabindex="-1"></div>
      </div>
    </details>`;
  }

  function observe(details) {
    if (!details.open || !details.isConnected) return;
    const q = planQIndex().get(questions.resolve(details.dataset.exampleId));
    if (q && isActiveQuestion(q)) markSeen(q);
  }

  function answer(button) {
    if (button.disabled) return;
    const check = button.closest('[data-question-id]');
    const q = planQIndex().get(questions.resolve(check.dataset.questionId));
    const index = button.dataset.option;
    if (!q || !isActiveQuestion(q) || !/^[0-4]$/.test(index)) return;
    const chosen = Number(index), score = q.scores[chosen];
    const graded = q.category === 'TKP';
    check.querySelectorAll('[data-option]').forEach((option, i) => {
      option.disabled = true;
      if (i === q.ans) {
        option.dataset.state = 'correct';
        option.querySelector('.skd-lesson-option-state').textContent = graded ? 'Respons terbaik · +5' : 'Jawaban benar';
      } else if (i === chosen) {
        option.dataset.state = graded ? 'partial' : 'wrong';
        option.querySelector('.skd-lesson-option-state').textContent = graded ? `Pilihanmu · +${score}` : 'Pilihanmu · salah';
      }
    });
    const { comparison, guide, explanation: body } = skdStudy.feedback(q, chosen);
    const status = graded ? `Skor ${score}/5` : chosen === q.ans ? 'Jawaban benar' : 'Jawaban salah';
    const result = check.querySelector('.skd-lesson-response');
    const steps = stepDiagram(q, skdPatterns.of(q));
    result.innerHTML = `<h3>${status}</h3>${steps}
      ${comparison || (chosen === q.ans ? '' : `<p><b>Jawaban</b> ${escO(q.options[q.ans], q)}</p>`)}
      ${graded ? body : explanation(q)}
      ${chosen === q.ans ? '' : guide}`;
    result.focus();
    markSeen(q);
  }

  return { labels, variants, formatOf, formattedStem, textTable, worked, quickCheck, observe, answer, stepDiagram };
})();
