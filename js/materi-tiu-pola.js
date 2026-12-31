/* Buku TIU per pola. Varian contoh, latihan, Hint, dan tes memakai data yang berbeda. */
(function () {
  const theme = 'Pola TIU';
  const edition = 'tiu-pola-1';
  const escape = value => String(value).replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);

  function answers(q, correct, distractors, ...steps) {
    return { q, correct, distractors, steps };
  }

  const format = value => typeof value === 'number' ? value.toLocaleString('id-ID', { maximumFractionDigits: 8 }) : value;

  function number(q, correct, distractors, ...steps) {
    return answers(q, format(correct), distractors.map(format), ...steps);
  }
  const ways = (fast, rule, reasoning) => [`Cara cepat — ${fast}`, `Rumus / aturan — ${rule}`, `Logika — ${reasoning}`];

  function sequenceTableHtml(rows, horizontal = false) {
    if (!rows?.length) return '';
    if (horizontal) {
      return `<div class="tiu-index-wrap"><table class="tiu-index-table" aria-label="Tabel suku dan nilai">
        <tbody>${['Suku ke-', 'Nilai'].map((label, i) =>
          `<tr><th scope="row">${label}</th>${rows.map(row => `<td>${escape(format(row[i] ?? '?'))}</td>`).join('')}</tr>`
        ).join('')}</tbody></table></div>`;
    }
    return `<table class="tiu-sequence-table" aria-label="Tabel suku dan nilai">
      <thead><tr><th scope="col">Suku ke-</th><th scope="col">Nilai</th></tr></thead>
      <tbody>${rows.map(([index, value]) => `<tr><td>${escape(format(index ?? '?'))}</td><td>${escape(format(value ?? '?'))}</td></tr>`).join('')}</tbody>
    </table>`;
  }

  const variantRegistry = new Map();
  function add(group, slug, title, sub, entries, { finalPatternCount = entries.length, extension = false, enrichment = false } = {}) {
    const topicId = 'pola-tiu-' + slug;
    const patterns = entries.map(([name, title, rule, formula, variant, questionSub = sub, quizSize = 2], index) => {
      const kind = 'tiu-pola-' + slug + '-' + name;
      const hint = variant(3);
      const studyHint = { kind, rule, formula, example: hint.q, steps: hint.steps, figure: hint.svg,
        ...(hint.sequenceTable ? { sequenceTable: hint.sequenceTable, horizontal: hint.horizontal } : {}) };
      const make = (i, data = variant(i)) => {
        const options = [...new Set([data.correct, ...data.distractors])];
        if (options.length !== 5) throw new Error('Pola TIU membutuhkan lima opsi unik: ' + kind + ' #' + i);
        const shift = (index + i * 2) % options.length;
        const ordered = options.slice(shift).concat(options.slice(0, shift));
        const ans = ordered.indexOf(data.correct);
        return {
          id: `TIU-POLA-${slug}-${name}-${i}`, category: 'TIU', examType: 'SKD', sub: questionSub, fam: kind, patternId: kind,
          materiId: topicId, q: data.q, svg: data.svg, options: ordered, ans,
          ...(data.sequenceTable ? { sequenceTable: data.sequenceTable, horizontal: data.horizontal, level: 'HOTS' } : {}),
          scores: ordered.map((_, j) => j === ans ? 5 : 0), explanation: data.steps.join(' '), solutionSteps: data.steps,
          ...(extension ? { tiuExtraGroup: group, trick: data.steps[0].replace(/^Cara cepat — /, '') } : {}),
          ...(enrichment ? { tiuEnrichment: true } : {}),
          studyHint
        };
      };
      variantRegistry.set(kind, { make, variant, extension, quizSize });
      const worked = variant(0);
      const quiz = [make(1), make(2), ...Array.from({ length: quizSize - 2 }, (_, i) => make(9 + i))];
      return { kind: 'core', title, cue: rule, formula, example: make(0, worked), steps: worked.steps, quiz,
        final: make(4), retests: [5, 6].map(i => ({ ...make(i), reviewOnly: true })),
        planning: { ...make(7), tiuPatternPlanning: true }, tryout: { ...make(8), tiuPatternTryout: true },
        extra: extension ? Array.from({ length: 7 }, (_, round) => make(16 + round)) : [] };
    });
    const test = Array.from({ length: 5 }, (_, i) => patterns[Math.round(i * (finalPatternCount - 1) / 4)].final);
    const sections = patterns.map(pattern => ({
      title: pattern.title,
      workedPatternId: pattern.example.patternId,
      html: `<p>${escape(pattern.cue)}</p>${pattern.formula ? `<p><strong>Aturan</strong> ${escape(pattern.formula)}</p>` : ''}` +
        `<h3>Langkah pada contoh</h3><p>${escape(pattern.example.q).replace(/\n/g, '<br>')}</p>` +
        sequenceTableHtml(pattern.example.sequenceTable, pattern.example.horizontal) +
        (pattern.example.svg ? `<figure class="study-figural">${pattern.example.svg}</figure>` : '') +
        `<ol>${pattern.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>`
    }));
    window.MATERI.push({
      id: topicId, title, group: 'TIU', theme, patternGroup: group, assessment: true,
      summary: `${enrichment ? 'Pengayaan · ' : ''}${patterns.length} pola · ${patterns.every(pattern => pattern.quiz.length === 2)
        ? '2 soal latihan tiap pola' : patterns.reduce((total, pattern) => total + pattern.quiz.length, 0) + ' soal latihan'}`,
      subPatterns: patterns.map(pattern => pattern.title),
      ...(extension ? { tiuExtension: true, tiuEnrichment: enrichment } : {}),
      edition, lessonEdition: edition, buckets: [], sections,
      patterns: patterns.map(({ title, cue, kind, example, quiz }) => ({ title, cue, kind, example, quiz, independentHint: true })),
      reviewQuestions: patterns.flatMap(pattern => pattern.retests),
      ...(enrichment ? {} : { planningQuestions: patterns.map(pattern => pattern.planning) }),
      questions: test
    });
    if (!enrichment) window.registerCPNSQuestions({ packId: topicId + '-tryout', bucket: 'SKD_TIU', questions: patterns.map(pattern => pattern.tryout) });
    if (extension) window.registerCPNSQuestions({ packId: topicId + '-tambahan', bucket: 'TIU_PENGAYAAN', questions: patterns.flatMap(pattern => pattern.extra) });
  }

  window.CPNSTiuPola = { add, answers, number, ways, sequenceTableHtml, variantRegistry };
})();
