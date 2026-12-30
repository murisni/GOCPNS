/* Satu percobaan CAT dengan naskah yang dicadangkan khusus. */
const skdBlindTest = (() => {
  const key = 'TES-UKUR-SKD-2026-1';
  const lockKey = 'cpns_skd_tes_ukur_mula_v1';
  const locked = () => Boolean(results[key]?.last || store.get(lockKey, null) || loadExamDraft(key));

  function questionsForTest() {
    const qs = Object.keys(FULL_MIX).flatMap(cat => (BANK['SKD_' + cat] || []).filter(q => q.blindSkd));
    const correctCount = Object.entries(FULL_MIX).every(([cat, n]) => qs.filter(q => q.category === cat).length === n);
    if (!correctCount || !qs.every(q => q.measureOnly && !q.pendingReview && questions.valid(q) && skdPatterns.of(q))) return [];
    return qs;
  }

  function pack() {
    const questions = questionsForTest();
    if (!questions.length) return null;
    return { key, group: 'SKD_FULL', kind: 'FULL', mode: 'SKD', title: 'Tes Ukur SKD',
      compose: '110 soal cadangan · 100 menit · satu percobaan', minutes: progressTools.minutes,
      blindSkd: true, forceTimed: true, preserveMix: true, returnHash: '#/skd/FULL', questions };
  }

  function start(p) {
    const canonical = pack();
    if (!canonical || locked() || p.key !== key || canonical.questions.some(seenBefore)) return null;
    const at = Date.now(), deadlineAt = at + canonical.minutes * 60000;
    store.set(lockKey, { at, deadlineAt });
    return { ...canonical, deadlineAt, stamp: measureStamp(canonical.questions),
      questions: Object.keys(FULL_MIX).flatMap(cat => shuffle(canonical.questions.filter(q => q.category === cat))) };
  }

  function draftIsValid(d, rebuilt) {
    const current = questionsForTest();
    const ids = new Set(current.map(q => q.id));
    return !results[key]?.last && d.pack.key === key && Number.isFinite(d.pack.deadlineAt) &&
      current.length === 110 && rebuilt.length === current.length &&
      rebuilt.every(q => ids.delete(q.id)) && d.pack.stamp === measureStamp(current);
  }

  function evidence(state) {
    const selected = state.qs.map((q, i) => [
      q.id, state.answers[i], state.spent[i] || 0, Boolean(state.doubts[i]), q._letterMap || q.options.map((_, index) => index)
    ]);
    return { stamp: state.pack.stamp, q: selected };
  }

  function card() {
    const done = results[key]?.last;
    const draft = activeExamSummary(item => item.pack.key === key);
    const qs = !done && !draft && !locked() ? questionsForTest() : [];
    const ready = qs.length > 0 && !qs.some(seenBefore);
    return `<section class="home-skd-target mb-4" aria-label="Tes Ukur SKD">
      <div><h2>Tes Ukur SKD</h2>
      <p>${done ? `Percobaan pertama · <strong>${done.score}/${done.max}</strong> · ${done.empty} kosong` :
        draft ? `Sesi berjalan · ${draft.handled}/${draft.total} soal dijawab` :
        ready ? '110 soal cadangan · 100 menit · skor, topik, dan pembahasan dibuka setelah selesai.' :
        qs.length ? 'Sesi tes ini sudah dibuka di perangkat lain.' :
        locked() ? 'Sesi ini sudah dibuka. Periksa perangkat yang memulainya.' : 'Naskah tes belum tersedia.'}</p></div>
      <div class="study-card-actions">
        ${done ? `<button type="button" class="btn btn-outline btn-sm" onclick="App.openPackDetail('${key}')">Lihat hasil</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="App.reviewBlindSkd()">Tinjau pembahasan</button>` :
          draft ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.resumeExamDraft('${key}')">Lanjutkan tes</button>` :
          ready ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.openStart('${key}')">Mulai tes ukur</button>` : ''}
      </div>
    </section>`;
  }

  function review() {
    const p = pack(), saved = results[key]?.last;
    if (!p || !saved?.blindReview || saved.blindReview.stamp !== measureStamp(p.questions)) {
      toast('Naskah pembahasan sesi ini tidak tersedia.');
      return;
    }
    const byId = new Map(p.questions.map(q => [q.id, q]));
    const records = saved.blindReview.q;
    const validRow = row => Array.isArray(row) && byId.has(row[0]) &&
      (row[1] === null || Number.isInteger(row[1]) && row[1] >= 0 && row[1] < 5) &&
      Array.isArray(row[4]) && row[4].length === 5 && new Set(row[4]).size === 5 &&
      row[4].every(i => Number.isInteger(i) && i >= 0 && i < 5);
    if (!Array.isArray(records) || records.length !== p.questions.length || !records.every(validRow)) {
      toast('Catatan jawaban pada sesi ini tidak lengkap.');
      return;
    }
    if (exam && !exam.finished) saveExamDraft();
    const qs = records.map((row, i) => ({
      ...orderQuestionOptions(byId.get(row[0]), LETTERS.map((_, index) => row[4].indexOf(index))), no: i + 1
    }));
    exam = { pack: { ...p, questions: qs }, qs, answers: records.map(row => row[1]), spent: records.map(row => row[2]),
      doubts: records.map(row => row[3]), fresh: qs.map(() => true), novel: qs.map(() => true),
      visible: new Set(), idx: 0, filter: 'ALL', elapsed: saved.elapsed, finishedAt: saved.date,
      sessionId: saved.sessionId, finished: true, strict: true, remaining: 0 };
    for (const selector of ['#dlg-pack-detail', '#dlg-profile']) $(selector)?.close?.();
    go('#/ujian');
  }
  return { key, locked, pack, start, draftIsValid, evidence, card, review };
})();
