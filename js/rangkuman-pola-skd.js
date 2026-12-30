/* Rangkuman mengikuti hierarki SKD yang juga dipakai Mapping dan Kelemahan. */
const skdSummary = (() => {
  const examplesByCat = new Map();
  const studies = window.CPNSSkdCoverage.studies;

  function catalog(group, { skill, moduleId } = {}) {
    return Object.entries(skdStudy.syllabus).flatMap(([cat, topics]) => {
      if (group !== 'ALL' && group !== cat) return [];
      return topics.flatMap(([id, title]) => {
        if (skill && id !== skill) return [];
        const patterns = skdPatterns.entries.filter(p => p.cat === cat && p.skill === id && (!moduleId || p.topicId === moduleId));
        return patterns.length ? [{ cat, id, title, patterns }] : [];
      });
    });
  }

  function examples(cat) {
    if (examplesByCat.has(cat)) return examplesByCat.get(cat);
    const selected = new Map();
    const reserved = new Set(reservedFinalKeys());
    const include = (q, rule, formula) => {
      const pattern = skdPatterns.of(q, cat);
      if (!pattern || selected.has(pattern.id) || !q.explanation || !questions.valid(q) ||
          !isActiveQuestion(q) || q.pendingReview || reserved.has(questions.key(q))) return;
      selected.set(pattern.id, { q, rule: rule || q.studyHint?.rule || q.trick, formula: formula || q.studyHint?.formula });
    };
    for (const { patterns } of catalog(cat)) {
      for (const p of patterns) {
        const study = studies[p.id];
        const step = findTopicById(p.topicId)?.patterns?.[p.chapter];
        include(study?.example, study?.rule);
        include(step?.example, step?.cue, step?.formula);
      }
    }
    // Dahulukan contoh buku yang sudah diberi label pola sebelum mengambil contoh dari latihan aktif.
    for (const topic of MATERI) {
      if (topic.group !== cat || kisi2026.isNonKisiTopic(topic)) continue;
      referenceLessonSteps(topic).forEach((step, i) => inlineLessonQuestions(topic, step, i).forEach(q => include(q)));
    }
    const pools = skdPatternPools(cat);
    for (const qs of pools.values()) {
      if (cat === 'TKP') qs.filter(q => q.scoreContrast || [4, 5].every(score => q.reasons?.[q.scores.indexOf(score)]))
        .forEach(q => include(q));
      qs.forEach(q => include(q));
    }
    examplesByCat.set(cat, selected);
    return selected;
  }

  function workedExample(pattern) {
    const example = examples(pattern.cat).get(pattern.id);
    if (!example) return '<p>Contoh untuk pola ini dapat dipelajari melalui materi terkait.</p>';
    const { q, rule, formula } = example;
    const format = value => questionText(q, formatOptionReferences(q, value));
    const options = q.options.map((option, i) => {
      const right = i === q.ans;
      const score = pattern.cat === 'TKP' ? ` <small>(+${q.scores[i]})</small>` : '';
      return `<li${right ? ' class="rkp-answer"' : ''}><b>${LETTERS[i]}.</b> <span>${escO(option, q)}${score}${right ? ' <small>· Jawaban</small>' : ''}</span></li>`;
    }).join('');
    const steps = q.solutionSteps?.length > 1
      ? `<ol class="rkp-steps">${q.solutionSteps.map(step => `<li>${format(step)}</li>`).join('')}</ol>`
      : `<p class="rkp-text">${format(q.explanation)}</p>`;
    const contrast = q.scoreContrast
      ? `<p><b>Pembeda skor +5 dan +4</b> · ${format(q.scoreContrast)}</p>`
      : q.category === 'TKP' && [5, 4].every(score => q.reasons?.[q.scores.indexOf(score)])
        ? [5, 4].map(score => `<p><b>Alasan +${score}</b> · ${format(q.reasons[q.scores.indexOf(score)])}</p>`).join('')
        : '';
    return `<div class="rkp-example">
      ${rule && !q.solutionSteps?.includes(rule) && !q.explanation.startsWith(rule) ? `<p><b>Cara mengenali</b> · ${format(rule)}</p>` : ''}
      ${formula ? `<p><b>Rumus</b> · ${format(formula)}</p>` : ''}
      <div class="rkp-text"><b>Contoh</b> · ${escQ(q)}</div>
      ${q.svg ? `<div class="rkp-diagram">${q.svg}</div>` : ''}
      <ol class="rkp-options">${options}</ol>
      <div class="rkp-solution"><b>Cara menjawab</b>${steps}${contrast}</div>
    </div>`;
  }

  function screen(group, moduleId) {
    const topics = catalog(group, { moduleId });
    if (!topics.length) return '';
    const count = topics.reduce((n, topic) => n + topic.patterns.length, 0);
    const scope = moduleId ? 'pola materi ini' : `semua pola ${group}`;
    return `<section class="rkp-screen${moduleId ? ' no-print' : ''}">
      <div class="rkp-screen-head">
        <div><h2>Topik &amp; Pola ${group}</h2><p>${topics.length} topik · ${count} pola. Buka pola untuk melihat contoh dan cara menjawab.</p></div>
        <button type="button" class="rkv-mode-btn ${group.toLowerCase()} on" data-module="${escText(moduleId)}" onclick="GocpnsRangkuman.printPatterns('${group}', { moduleId: this.dataset.module })">Cetak ${scope}</button>
      </div>
      ${topics.map(topic => `<details class="rkp-screen-topic">
        <summary><b>${escText(topic.title)}</b><span>${topic.patterns.length} pola</span></summary>
        ${moduleId ? '' : `<button type="button" class="rkv-mode-btn rkp-topic-print" onclick="GocpnsRangkuman.printPatterns('${group}', { skill: '${topic.id}' })">Cetak topik ini</button>`}
        ${topic.patterns.map(p => `<details class="rkp-screen-pattern" data-rkp-pattern="${escText(p.id)}" ontoggle="GocpnsRangkuman.expandPattern(this)">
          <summary>${escText(p.title)}</summary>
          <div data-rkp-example></div>
          <a class="rkp-link" href="${escText(skdPatternLink(p))}" data-topic="${escText(p.topicId)}" data-pattern="${escText(p.id)}" onclick="event.preventDefault(); App.rangkumanGoTopic(this.dataset.topic, this.dataset.pattern)">Buka materi</a>
        </details>`).join('')}
      </details>`).join('')}
    </section>`;
  }

  function printDocument(group, scope) {
    const topics = catalog(group, scope);
    if (!topics.length) return null;
    const title = `GOCPNS – Rangkuman ${group === 'ALL' ? 'SKD' : group}` +
      (scope?.moduleId ? ` – ${findTopicById(scope.moduleId).title}` : scope?.skill ? ` – ${topics[0].title}` : '');
    const count = topics.reduce((n, topic) => n + topic.patterns.length, 0);
    const html = `<main class="rkp-print">
      <header class="rkv-print-head"><div><h1>${escText(title)}</h1><p>${topics.length} topik · ${count} pola latihan GOCPNS</p></div></header>
      ${topics.map((topic, i) => `<section class="rkp-print-topic${i && topics[i - 1].cat !== topic.cat ? ' rkv-page-break' : ''}">
        <h2>${topic.cat} · ${escText(topic.title)}</h2>
        ${topic.patterns.map(p => `<article class="rkp-print-pattern" data-rkp-pattern="${escText(p.id)}">
          <h3>${escText(p.title)}</h3>${workedExample(p)}
        </article>`).join('')}
      </section>`).join('')}
    </main>`;
    return { title, html };
  }

  return { catalog, examples, screen, workedExample, printDocument };
})();
