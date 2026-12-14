/* Buku TIU per pola. Varian contoh, latihan, Hint, dan tes memakai data yang berbeda. */
(function () {
  const theme = 'Pola TIU';
  const edition = 'tiu-pola-1';
  const escape = value => String(value).replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);

  function answers(q, correct, distractors, ...steps) {
    return { q, correct, distractors, steps };
  }

  function number(q, correct, distractors, ...steps) {
    const format = value => typeof value === 'number' ? value.toLocaleString('id-ID', { maximumFractionDigits: 8 }) : value;
    return answers(q, format(correct), distractors.map(format), ...steps);
  }

  function add(group, slug, title, sub, entries) {
    const topicId = 'pola-tiu-' + slug;
    const patterns = entries.map(([name, title, rule, formula, variant, questionSub = sub], index) => {
      const kind = 'tiu-pola-' + slug + '-' + name;
      const hint = variant(3);
      const studyHint = { kind, rule, formula, example: hint.q, steps: hint.steps, figure: hint.svg };
      const make = (i, data = variant(i)) => {
        const options = [...new Set([data.correct, ...data.distractors])];
        if (options.length !== 5) throw new Error('Pola TIU membutuhkan lima opsi unik: ' + kind + ' #' + i);
        const shift = (index + i * 2) % options.length;
        const ordered = options.slice(shift).concat(options.slice(0, shift));
        const ans = ordered.indexOf(data.correct);
        return {
          id: `TIU-POLA-${slug}-${name}-${i}`, category: 'TIU', examType: 'SKD', sub: questionSub, fam: kind,
          materiId: topicId, q: data.q, svg: data.svg, options: ordered, ans,
          scores: ordered.map((_, j) => j === ans ? 5 : 0), explanation: data.steps.join(' '), solutionSteps: data.steps,
          studyHint
        };
      };
      const worked = variant(0);
      return { kind: 'core', title, cue: rule, formula, example: make(0, worked), steps: worked.steps, quiz: [make(1), make(2)],
        final: make(4), retests: [5, 6].map(i => ({ ...make(i), reviewOnly: true })),
        planning: { ...make(7), tiuPatternPlanning: true }, tryout: { ...make(8), tiuPatternTryout: true } };
    });
    const test = Array.from({ length: 5 }, (_, i) => patterns[Math.round(i * (patterns.length - 1) / 4)].final);
    const sections = patterns.map(pattern => ({
      title: pattern.title,
      html: `<p>${escape(pattern.cue)}</p>${pattern.formula ? `<p><strong>Aturan</strong> ${escape(pattern.formula)}</p>` : ''}` +
        `<h3>Langkah pada contoh</h3><p>${escape(pattern.example.q).replace(/\n/g, '<br>')}</p>` +
        (pattern.example.svg ? `<figure class="study-figural">${pattern.example.svg}</figure>` : '') +
        `<ol>${pattern.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>`
    }));
    window.MATERI.push({
      id: topicId, title, group: 'TIU', theme, patternGroup: group, assessment: true,
      summary: `${patterns.length} pola · 2 soal latihan tiap pola`,
      subPatterns: patterns.map(pattern => pattern.title),
      edition, lessonEdition: edition, buckets: [], sections,
      patterns: patterns.map(({ title, cue, kind, example, quiz }) => ({ title, cue, kind, example, quiz, independentHint: true })),
      reviewQuestions: patterns.flatMap(pattern => pattern.retests),
      planningQuestions: patterns.map(pattern => pattern.planning),
      questions: test
    });
    window.registerCPNSQuestions({ packId: topicId + '-tryout', bucket: 'SKD_TIU', questions: patterns.map(pattern => pattern.tryout) });
  }

  window.CPNSTiuPola = { add, answers, number };
})();
