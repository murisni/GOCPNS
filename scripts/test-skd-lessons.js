const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const noop = () => {};
const empty = () => null;
const storage = new Map();
const elements = new Map();
const createElement = () => ({
  dataset: {}, querySelector: empty, setAttribute: noop, removeAttribute: noop,
  listeners: new Map(),
  addEventListener(name, handler) { this.listeners.set(name, handler); },
  classList: { add: noop, remove: noop, contains: () => false }
});
const sandbox = {
  assert, console, setTimeout: noop, clearTimeout: noop, addEventListener: noop, getSelection: empty, scrollTo: noop,
  localStorage: {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: key => storage.delete(key)
  },
  document: {
    addEventListener: noop,
    querySelector: selector => elements.get(selector) || null,
    getElementById: id => elements.get('#' + id) || null,
    createElement,
    head: { appendChild: noop },
    body: { appendChild: el => elements.set('#' + el.id, el) },
    documentElement: { classList: { toggle: noop, add: noop }, setAttribute: noop }
  },
  location: { hash: '#/materi', origin: 'http://localhost', protocol: 'http:' },
  navigator: {}, history: {}
};
sandbox.window = sandbox;
const context = vm.createContext(sandbox);
const scripts = [...read('index.html').matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g)].map(match => match[1]);
for (const filename of scripts) {
  const source = read(filename);
  if (filename === 'js/app.js') {
    // Run the actual selectors with the production bank, without routing a page.
    vm.runInContext(source.replace(/\binit\(\);\s*$/, 'indexBuckets();'), context, { filename });
    break;
  }
  vm.runInContext(source, context, { filename });
}

vm.runInContext(`
(() => {
  const topics = MATERI.filter(topic => ['TWK', 'TIU', 'TKP'].includes(topic.group));
  const originalShell = shell, originalTarget = studyTarget, originalUi = { ...ui };
  let rendered = '';
  shell = (_, html) => { rendered = html; };
  studyTarget = { bucket: 'SKB_AUDITOR' };
  const audit = MATERI.find(t => t.skbCategory === 'AUDITOR');
  const otherSkb = MATERI.find(t => t.skbCategory === 'PRAKOM');
  const draft = (t, savedAt) => ({
    pack: { group: 'MATERI', key: 'MATERI-' + t.id, title: t.title },
    qs: [{ id: 'fixture' }], answers: [null], savedAt
  });
  const olderSkd = draft(topics[0], 1), latestSkd = draft(topics[1], 4);
  const auditDraft = draft(audit, 2), otherSkbDraft = draft(otherSkb, 3);
  draftStore.set(EXAM_DRAFT_KEY, latestSkd);
  draftStore.set(EXAM_DRAFTS_KEY, Object.fromEntries([olderSkd, latestSkd, auditDraft, otherSkbDraft].map(s => [s.pack.key, s])));
  const resumeKeys = () => [...new Set(Array.from(rendered.matchAll(/data-pack-key="([^"]+)"/g), m => m[1]))];
  App.setMateriTab('SKD');
  assert.deepEqual(resumeKeys(), [latestSkd.pack.key]);
  App.setMateriTab('SKB');
  assert.deepEqual(resumeKeys(), [auditDraft.pack.key]);
  location.hash = '#/materi/' + audit.id;
  route();
  assert.deepEqual(resumeKeys(), [auditDraft.pack.key]);
  clearExamDraft(auditDraft.pack.key);
  location.hash = '#/materi/skb';
  route();
  assert.deepEqual(resumeKeys(), []);
  location.hash = '#/materi/skd';
  route();
  assert.deepEqual(resumeKeys(), [latestSkd.pack.key]);
  clearExamDraft(latestSkd.pack.key);
  route();
  assert.deepEqual(resumeKeys(), [olderSkd.pack.key]);
  clearExamDraft('__ALL__');
  shell = originalShell;
  studyTarget = originalTarget;
  Object.assign(ui, originalUi);
  location.hash = '#/materi';

  assert.equal(topics.length, 45);
  assert.equal(Object.keys(SKD_CHALLENGES).length, topics.length);
  for (const [id, replacement] of RETIRED_SKD_TOPICS) {
    assert.ok(!MATERI.some(t => t.id === id), id);
    assert.ok(MATERI.some(t => t.id === replacement), replacement);
  }
  const content = new Set(), drillOwners = new Map();
  for (const topic of topics) {
    const steps = lessonSteps(topic);
    assert.equal(steps.length, SKD_CHALLENGES[topic.id].length + 1, topic.id);
    assert.equal(steps[0].kind, 'pendalaman');
    assert.equal(lessonPlan(topic)[0].length, 0);
    for (const [i, step] of steps.slice(1).entries()) {
      assert.ok(step.cue);
      const queue = lessonPlan(topic)[i + 1];
      assert.equal(queue.length, 1, topic.id);
      assert.equal(queue[0].id, step.quiz[0].id);
      for (const q of [step.example, queue[0]]) {
        const key = questions.key(q);
        assert.ok(isAdvancedSkdQuestion(q), q.id);
        assert.equal(q.options.length, 5, q.id);
        assert.equal(q.category, topic.group, q.id);
        assert.ok(!content.has(key), q.id);
        assert.equal(materiForQuestionBest(q).id, topic.id);
        content.add(key);
      }
    }
    const drills = materiPracticePool(topic);
    assert.ok(drills.length >= 2, topic.id + ' punya latihan lanjutan');
    for (const question of drills) {
      const key = questions.key(question);
      assert.ok(isAdvancedSkdQuestion(question) && !workshopOwners.has(question.id), question.id);
      assert.ok(!drillOwners.has(key), topic.id + ' duplicates ' + drillOwners.get(key));
      drillOwners.set(key, topic.id);
    }
  }

  const archivedTiu = planQIndex().get('SKD-TIU-V8011');
  assert.ok(archivedTiu && !isActiveQuestion(archivedTiu));
  assert.ok(!planQIndex().has('SKD-TIU-X5602'), 'analogi lepas dihapus dari bank');
  assert.ok(isActiveQuestion(planQIndex().get('SKD-TIU-V8002')), 'pertahankan satu contoh deret');
  assert.equal(materiForQuestionBest(planQIndex().get('SKD-TWK-X9801')).id, 'twk-sejarah-tanggal');
  const historical = hotsStore.cats.TKP;
  const tkpArchive = BANK.SKD_TKP.filter(q => archivedQuestions.get(q.id) === 'panjang-opsi');
  assert.ok(tkpArchive.length > 0);
  hotsStore.cats.TKP = { nextSeq: 102, steps: [
    { id: 'HOTS_STEP-TKP-100', qids: [tkpArchive[0].id], done: true, attempts: 1, history: [{ score: 4 }] },
    { id: 'HOTS_STEP-TKP-101', qids: [tkpArchive[1].id], done: false, attempts: 0 }
  ] };
  const migrated = hotsStepsFor('TKP');
  assert.equal(migrated[0].qids[0], tkpArchive[0].id, 'step lama tetap bisa dibaca');
  assert.equal(migrated[0].history[0].score, 4, 'riwayat lama dipertahankan');
  assert.ok(!migrated.some(s => s.qids.includes(tkpArchive[1].id)), 'latihan baru melewati arsip');
  hotsStore.cats.TKP = historical;
  for (const bucket of Object.keys(BANK)) {
    assert.ok(ordered(bucket).every(isActiveQuestion), bucket);
    assert.equal(ordered(bucket).length, bankLen(bucket), bucket);
  }
  assert.equal(bankTotal(), Object.values(BANK).flat().length - archivedQuestions.size);

  const latestIds = new Set();
  for (const group of ['TWK', 'TIU', 'TKP']) {
    const bucket = 'SKD_' + group;
    const bank = BANK[bucket].filter(q => q.hotsBatch === SKD_2026_BATCH);
    const stages = hotsStepsFor(group);
    const stageIndex = stages.findIndex(s => s.batch === SKD_2026_BATCH);
    assert.ok(stageIndex >= 0 && stages.slice(stageIndex + 1).every(s => s.batch !== 'v78'), 'latihan 2026 tersedia setelah step lama');
    const pack = hotsPackByKey(stages[stageIndex].id);
    assert.equal(bank.length, 10);
    assert.equal(pack.questions.length, bank.length);
    assert.ok(isHotsStepUnlocked(group, stageIndex, stages));
    assert.ok(!isHotsStepUnlocked(group, 1, stages), 'step reguler tetap berurutan');
    assert.ok(interleaveTryoutPool(bucket).every(q => q.hotsBatch !== SKD_2026_BATCH));
    for (const q of bank) {
      const topic = materiForQuestionBest(q);
      assert.equal(topic.id, q.topicId);
      assert.equal(drillOwners.get(questions.key(q)), topic.id);
      assert.ok(planLessonPool(topic).some(item => item.id === q.id));
      assert.ok(!latestIds.has(questions.key(q)), q.id);
      assert.equal(q.options.length, 5);
      assert.deepEqual(q.scores.slice().sort(), group === 'TKP' ? [1, 2, 3, 4, 5] : [0, 0, 0, 0, 5]);
      assert.ok(questionHint(q, group).includes(quantitativeText(q.trick, group)));
      assert.ok(feedbackHtml(q, q.ans).includes('Rujukan resmi'));
      latestIds.add(questions.key(q));
    }
  }
  assert.equal(latestIds.size, 30);
  assert.equal(materiForQuestionBest(planQIndex().get('SKD-TWK-0046')).id, 'twk-otda-hierarki');
  assert.match(planQIndex().get('SKD-TIU-V8024').explanation, /270 − 60 − 60 = 150 km/);

  const p = topics.find(topic => topic.id === 'twk-pancasila-lengkap');
  assert.equal(lessonSteps(p).length, 3);
  assert.equal(referenceLessonSteps(p).length, 14);
  assert.ok(rkBody(p).includes('Buka materi Tonggak Sejarah'));
  const oldBankId = coreLesson(p)[1].quiz[0].id;
  assert.ok(planQIndex().has(oldBankId), 'soal lama tetap bisa dimuat dari arsip');

  lessonStore['inti:' + p.id] = { done: { 0: 1 }, part: { 1: { solved: 1 } }, at: 10 };
  draftStore.set(LESSON_DRAFT_KEY, { v: 1, core: true, id: p.id, i: 2, phase: 'quiz', queue: ['old'], at: 10 });
  assert.equal(loadLessonDraft().i, 0);
  assert.equal(loadLessonDraft().phase, 'read');
  assert.equal(lessonStore['inti:' + p.id].part[1].solved, 1);
  assert.equal(lessonProgress(p).done, 0);

  planCfg = { test: 'SKD', days: 7, baseDays: 7, at: 10, phases: { 1: { weakIds: [p.id] } } };
  const day = planBuild(planCfg).find(d => d.kind === 'learn' && d.topics.some(t => t.id === p.id));
  assert.ok(day);
  const planning = { day: day.no, at: planCfg.at };
  lessonOpen(p.id, 2, { planning });
  assert.equal(lesson.i, 0, 'buka langsung ke nomor soal tetap masuk Pendalaman');
  const reader = document.querySelector('#lesson');
  const pages = lessonBookPages(lesson);
  assert.equal(pages.length, 14, 'lampiran sejarah bersama dilewati dan halaman pola tetap ada');
  assert.ok(reader.innerHTML.includes('Halaman 1 / 14'));
  assert.ok(!reader.innerHTML.includes('<details class="rk-item"'));
  assert.ok(!planTopicReviewed(planCfg, day.no, p.id));
  lessonApi.lessonStartQuiz();
  assert.equal(lesson.i, 0, 'latihan baru ditawarkan pada halaman akhir');

  const key = name => reader.listeners.get('keydown')({
    key: name, preventDefault() {}, target: { closest: () => null }
  });
  key('ArrowLeft');
  assert.equal(lessonBookPage(lesson), 0);
  key('ArrowRight');
  assert.ok(reader.innerHTML.includes('Halaman 2 / 14'));
  const swipe = (x, y, target) => {
    reader.listeners.get('touchstart')({ touches: [{ clientX: 210, clientY: 100, identifier: 1 }], target });
    reader.listeners.get('touchend')({ touches: [], changedTouches: [{ clientX: x, clientY: y, identifier: 1 }] });
  };
  const article = { closest: selector => selector === '.lx-book-page' ? {} : null };
  swipe(194, 260, article);
  assert.equal(lessonBookPage(lesson), 1, 'gulir vertikal tidak membalik halaman');
  swipe(100, 120, { closest: selector => selector === '.tbl-wrap' ? { scrollWidth: 600, clientWidth: 320 } : article.closest(selector) });
  assert.equal(lessonBookPage(lesson), 1, 'geser tabel lebar tidak membalik halaman');
  swipe(100, 110, article);
  assert.ok(reader.innerHTML.includes('Halaman 3 / 14'));
  swipe(310, 110, article);
  assert.equal(lessonBookPage(lesson), 1);
  lessonOpen(p.id, 0);
  assert.ok(reader.innerHTML.includes('Halaman 2 / 14'), 'halaman sebelumnya disimpan per topik');
  for (let i = lessonBookPage(lesson); i < pages.length - 1; i++) lessonBookMove(1);
  assert.ok(reader.innerHTML.includes('Pola yang akan kamu pakai'));
  assert.ok(reader.innerHTML.includes('Ke latihan topik ini'));
  lessonApi.lessonStartQuiz();
  assert.equal(lesson.i, 1);
  assert.equal(lesson.phase, 'read');
  assert.ok(lessonDone(p)[0]);
  assert.ok(document.querySelector('#lesson').innerHTML.includes('Contoh soal'));
  lessonApi.lessonStartQuiz();
  const wrong = lesson.queue[0];
  lessonApi.lessonPick((wrong.ans + 1) % 5);
  lessonApi.lessonReferenceBook();
  assert.ok(lesson.previewBook && reader.innerHTML.includes('Halaman 14 / 14'));
  assert.ok(!reader.innerHTML.includes('Ke latihan topik ini'), 'baca sambil mengerjakan hanya menampilkan referensi');
  lessonBookMove(1);
  assert.equal(lesson.t.id, p.id);
  lessonApi.lessonBookClose();
  assert.ok(!lesson.previewBook && lesson.phase === 'quiz');
  assert.equal(lesson.queue[0].id, wrong.id);
  assert.equal(lesson.picked, (wrong.ans + 1) % 5);
  lessonApi.lessonCheck();
  assert.equal(wrongMap[wrong.id].bucket, 'SKD_TWK');
  assert.equal(lessonPart(p, 1).checked, true);
  assert.ok(document.querySelector('#lesson').innerHTML.includes('Sudah paham, lanjut'));
  lessonApi.lessonExplainAgain();
  assert.equal(lesson.phase, 'quiz');
  assert.equal(lesson.i, 1);
  assert.ok(document.querySelector('#lesson').innerHTML.includes('id="lx-reteach"'));
  lessonOpen(p.id, 1);
  assert.equal(lesson.checked, true);
  assert.equal(lesson.planning.day, day.no);
  assert.equal(wrongMap[wrong.id].count, 1);
  lessonApi.lessonNext();
  assert.equal(lessonDone(p)[1], 1);
  assert.equal(lesson.phase, 'result');
  assert.ok(!planTopicReviewed(planCfg, day.no, p.id), 'satu pola belum menuntaskan topik');
  lessonApi.lessonAdvance(2);
  lessonApi.lessonStartQuiz();
  lessonApi.lessonPick(lesson.queue[0].ans);
  lessonApi.lessonCheck();
  lessonApi.lessonNext();
  assert.equal(lessonProgress(p).pct, 100);
  assert.ok(planTopicReviewed(planCfg, day.no, p.id));

  lessonOpen(p.id, 0);
  assert.ok(reader.innerHTML.includes('Buka Pendalaman UUD 1945'));
  lessonBookMove(1);
  assert.equal(lesson.t.id, 'twk-uud-lengkap');
  assert.equal(lesson.i, 0);
  assert.equal(lessonBookPage(lesson), 0, 'topik baru dibuka pada halaman awal');
  assert.equal(lessonProgress(p).pct, 100, 'membuka topik berikutnya menjaga progres latihan');

  const tiu = topics.find(topic => topic.id === 'tiu-pecahan-persen-kasus-v25');
  const hint = questionHint(lessonSteps(tiu)[1].example, 'TIU');
  assert.ok(hint.indexOf('Logika dulu') < hint.indexOf('Contoh lain'));
  assert.ok(hint.indexOf('Contoh lain') < hint.indexOf('Rumus jika perlu'));
  const bankHint = studyHintFor({ category: 'TIU', q: 'Harga sepatu setelah diskon 20%' }, 'TIU');
  assert.ok(bankHint.rule.includes('100') && bankHint.formula.includes('harga awal'));
  assert.ok(!studyHintFor({ category: 'TIU', sub: 'Silogisme', q: 'Semua A adalah B' }, 'TIU').formula);

  const skb = MATERI.find(topic => topic.group === 'SKB');
  assert.equal(coreLesson(skb), undefined);
  assert.equal(lessonSteps(skb).length, referenceLessonSteps(skb).length);
  const fullPacks = packsFor('SKD_FULL');
  assert.ok(fullPacks.length >= 3);
  const diagnostic = planChkKey(planCfg, 1);
  const easy = BANK.SKD_TWK.find(q => !isAdvancedSkdQuestion(q));
  planQ = { at: planCfg.at, sets: { 'CHK-1': [easy.id] } };
  assert.equal(planPackByKey(diagnostic).questions.length, 45);
  assert.ok(planPackByKey(diagnostic).questions.every(isAdvancedSkdQuestion));
  const planFinal = planPackByKey(planChkKey(planCfg, planCfg.days));
  const drill = planBuildWeightedDrill(planCfg, day);
  const dayKeys = new Set(day.topics.flatMap(planLessonPool).map(questions.key));
  assert.ok(drill.length && drill.every(q => isAdvancedSkdQuestion(q) && dayKeys.has(questions.key(q))));
  for (const pack of [...fullPacks.map(preparePack), skdHotsPack(), skdUltraPack(), planFinal]) {
    assert.equal(pack.questions.length, 110, pack.key);
    assert.ok(pack.questions.every(isAdvancedSkdQuestion), pack.key);
    assert.equal(new Set(pack.questions.map(questions.key)).size, 110, pack.key);
    for (const [cat, n] of Object.entries(FULL_MIX)) {
      assert.equal(pack.questions.filter(q => q.category === cat).length, n, pack.key);
    }
    for (const [type, n] of Object.entries(TIU_MIX)) {
      assert.equal(pack.questions.filter(q => tiuType(q) === type).length, n, pack.key);
    }
    assert.equal(pack.minutes, 100, pack.key);
    for (const [cat, n] of [['TWK', 5], ['TIU', 10], ['TKP', 6]]) {
      const group = pack.questions.filter(q => q.category === cat);
      assert.equal(new Set(group.map(q => kisi2026.skill(q, 'SKD_' + cat))).size, n, pack.key + ' ' + cat);
    }
    assert.ok(pack.questions.some(q => q.fam === 'perbandingan-tiga-data'), pack.key);

  }
  for (const bucket of ['SKD_TWK', 'SKD_TIU', 'SKD_TKP']) {
    assert.ok(packsFor(bucket).flatMap(p => preparePack(p).questions).every(isAdvancedSkdQuestion));
  }
  for (const id of ['SKD-TIU-X5801', 'SKD-TIU-X8064', 'SKD-TIU-H7822', 'SKD-TWK-X0076', 'aud-pbj-hps']) {
    assert.ok(!planQIndex().has(id), id + ' dihapus dari bank');
  }
  const three = BANK.SKD_TIU.filter(q => q.fam === 'perbandingan-tiga-data');
  assert.equal(three.length, 8);
  assert.ok(three.every(q => questions.valid(q) && q.options.length === 5));
  const threeHint = questionHint(three[1], 'TIU');
  assert.ok(threeHint.indexOf('Logika dulu') < threeHint.indexOf('Rumus jika perlu'));
  assert.ok(threeHint.includes('hasil ketiga'));
  for (const st of hotsStepsFor('TIU')) {
    assert.ok(hotsPackByKey(st.id).questions.every(q => kisi2026.skill(q, 'SKD_TIU')));
  }

  const previousPlan = planCfg, previousBank = planQ;
  const auditor = skbFullPack('SKB_AUDITOR');
  assert.equal(auditor.questions.length, 100);
  assert.equal(auditor.minutes, 90);
  for (const pack of [preparePack(auditor), skbAuditorUltraPack()]) {
    assert.ok(pack.questions.every(q => kisi2026.skill(q, 'SKB_AUDITOR')));
    assert.ok(pack.questions.every(q => q.scores.filter(Boolean).length === 1), pack.key);
  }
  assert.ok(skbPsikotesAuditorPack().questions.every(q => bucketOfId[q.id] === 'PSIKOTES_AUDITOR'));
  const psiTopic = MATERI.find(t => t.id === 'aud-bpkp-psikotes-v72');
  assert.equal(skbPsikotesAuditorPack().questions.length, 34);
  assert.ok(materiPool(psiTopic).every(q => !q.psiSet));
  assert.match(referenceLessonSteps(psiTopic)[0].html, /minimal|minimum <b>61/);
  const psiOnline = new Set();
  for (const set of PSI_TRYOUT_SETS) {
    const pack = preparePack(findPack('SKB_PSI_AUDITOR-' + (set + 1)));
    assert.equal(pack.questions.length, 40, pack.key);
    assert.equal(pack.minutes, 45, pack.key);
    assert.ok(pack.psiAuditor && pack.forceTimed && pack.noHistory);
    const counts = {};
    for (const q of pack.questions) {
      const key = questions.key(q);
      assert.equal(q.psiSet, set);
      assert.ok(!psiOnline.has(key), q.id);
      psiOnline.add(key);
      assert.equal(bucketOfId[q.id], 'PSIKOTES_AUDITOR');
      assert.equal(materiForQuestionBest(q).id, psiTopic.id);
      assert.ok(q.options.length === 5 && q.scores.filter(Boolean).length === 1 && q.explanation);
      counts[q.sub] = (counts[q.sub] || 0) + 1;
    }
    assert.deepEqual(counts, { Penalaran: 12, 'Ketelitian dan tempo': 12, 'Konsistensi membaca pernyataan': 8, 'Respons kerja': 8 });
  }
  assert.equal(psiOnline.size, 160);
  const psiKey = id => {
    const q = planQIndex().get(id);
    return q.options[q.ans];
  };
  assert.equal(psiKey('PSI-BPKP26-1R01'), '2'); // Reviu selesai 08.32, 08.45, 08.58, 09.11.
  assert.equal(psiKey('PSI-BPKP26-1R07'), '60'); // A saja 22, B saja 18, C saja 20.
  assert.equal(psiKey('PSI-BPKP26-1R10'), 'Kiri · 2 titik');
  assert.equal(psiKey('PSI-BPKP26-1T03'), '1.790'); // 450 + 390 + 730 + 220.
  assert.match(psiKey('PSI-BPKP26-1K05'), /belum bisa dinilai/);

  for (const bucket of ['SKB_AUDITOR', 'PSIKOTES_AUDITOR']) {
    assert.ok(BANK[bucket].every(q => questions.valid(q) && q.options.length === 5), bucket);
  }
  const seatQuestion = planQIndex().get('SKB-AUD-PSI7202');
  const distractors = ['Auditor IT', 'Ketua Tim', 'PPK', 'Pokja ULP', 'Direktur Vendor', 'Pengawas Internal'];
  const arrange = people => people.length
    ? people.flatMap(person => arrange(people.filter(other => other !== person)).map(tail => [person, ...tail]))
    : [[]];
  const validSeating = arrange(distractors.slice(1)).map(tail => [distractors[0], ...tail]).filter(seats => {
    const distance = (a, b) => Math.abs(seats.indexOf(a) - seats.indexOf(b));
    return seats[1] === 'Ketua Tim' && distance('Auditor IT', 'Direktur Vendor') === 3 &&
      distance('Ketua Tim', 'Pengawas Internal') === 3 && [1, 5].includes(distance('PPK', 'Direktur Vendor')) &&
      distance('PPK', 'Pokja ULP') === 3;
  });
  assert.equal(validSeating.length, 1);
  assert.equal(validSeating[0][2], 'PPK');
  assert.equal(seatQuestion.options[seatQuestion.ans].slice(3), 'PPK');
  assert.ok(seatQuestion.q.includes('menghadap pusat meja'));
  assert.ok(seatQuestion.explanation.includes('Ketua Tim → PPK'));
  assert.match(questionHint(seatQuestion, 'SKB'), /Dani menempati kursi 2/);
  assert.doesNotMatch(questionHint(seatQuestion, 'SKB'), /\bPPK\b/);
  const shuffledSeat = shuffleQuestionOptions(seatQuestion);
  assert.equal(shuffledSeat.options[shuffledSeat.ans].slice(3), 'PPK');
  const restoredSeat = restoreQuestionOptions(seatQuestion, {
    opts: ['A. Opsi lama', 'B. Opsi lama', 'C. Opsi lama', 'D. Opsi lama', 'E. Opsi lama'],
    ans: shuffledSeat.ans, lm: shuffledSeat._letterMap
  });
  assert.deepEqual(restoredSeat.options, shuffledSeat.options);
  assert.equal(restoredSeat.ans, shuffledSeat.ans);

  for (const [id, expected] of [
    ['SKB-AUD-PSI7217', /Baris 1, 2, dan 3/],
    ['SKB-AUD-PSI7220', /Rp540\.450/],
    ['SKB-AUD-V6203', /Level 2 · Terstruktur/],
    ['aud-exp-iacm-level-10', /Level 4 · Terintegrasi/],
    ['SKB-AUD-V6240', /memeriksa barangnya langsung/],
    ['SKB-AUD-V6244', /60 hari setelah laporan hasil pemeriksaan diterima/],
    ['SKB-AUD-V6274', /nilai kelayakan uji Benford/],
    ['aud-kasus-mark-up-hps', /Dasar HPS tidak andal/]
  ]) {
    const q = shuffleQuestionOptions(planQIndex().get(id));
    assert.match(q.options[q.ans], expected, id);
    assert.equal(q.scores[q.ans], 5, id);
  }
  assert.equal(BANK.WAWANCARA_AUDITOR.length, 6);
  assert.ok(planQIndex().has('SKB-AUD-V6259') && bucketOfId['SKB-AUD-V6259'] === 'WAWANCARA_AUDITOR');
  const tech = MATERI.find(t => t.id === 'aud-bpkp-metodologi-fraud-v62');
  assert.ok(referenceLessonSteps(tech).some(p => p.title.includes('Buku Audit')));
  assert.equal(materiPool(tech).filter(q => q.fam === 'aud62-buku-audit').length, 4);
  for (const test of ['SKB', 'GABUNG']) {
    planCfg = { test, cat: 'AUDITOR', days: 7, baseDays: 7, at: 20 };
    planQ = { at: planCfg.at, sets: {} };
    assert.ok(planPoolTopics(planCfg).filter(t => t.group === 'SKB').every(t => t.buckets.includes('SKB_AUDITOR')));
    const finalKey = test === 'SKB' ? planChkKey(planCfg, 7) : combinedKey(planCfg, 7, 'SKB');
    const pack = planPackByKey(finalKey);
    assert.equal(pack.questions.length, 100, test);
    assert.equal(pack.minutes, 90, test);
    assert.ok(pack.questions.every(q => kisi2026.skill(q, 'SKB_AUDITOR')));
  }
  planCfg = previousPlan;
  planQ = previousBank;

  console.log(topics.length + ' topik, ' + content.size + ' kasus unik, ' + fullPacks.length + ' paket SKD lengkap');
})()
`, context, { filename: 'test-skd-lessons' });

const { text: fractionText, html: fractionHtml } = sandbox.TiuFractions;
const half = fractionText('1/2');
assert.match(half, /aria-label="1 per 2"/);
assert.match(half, /class="fn"[^>]*>1<.*class="fd"[^>]*>2</);
for (const variant of ['½', '1 ⁄ 2', '¹⁄₂', '⟦1|2⟧']) assert.equal(fractionText(variant), half);
assert.equal(fractionText('1/2x3'), half + 'x3');
assert.equal(fractionText('3x1/2'), '3x' + half);
assert.match(fractionText('(3+8)/2'), /aria-label="3\+8 per 2"/);
assert.match(fractionText('2V1V2/(V1+V2)'), /aria-label="2V1V2 per V1\+V2"/);
assert.equal(fractionText('(1/2)/(3/4)').split('role="math"').length - 1, 3);
assert.equal(fractionText('tanggal 12/05/2026, km/jam, m/s dan https://contoh.id/1/2'),
  'tanggal 12/05/2026, km/jam, m/s dan https://contoh.id/1/2');
assert.equal(fractionHtml('<a href="/1/2">½</a><code>1/2</code>'),
  '<a href="/1/2">' + half + '</a><code>1/2</code>');
assert.ok(!fractionText('<script>1/2</script>').includes('<script>'));

const { question, option, hint, feedback, other } = vm.runInContext(`
  (() => {
    const topic = MATERI.find(t => t.id === 'tiu-pecahan-persen-kasus-v25');
    const q = planQIndex().get(coreLesson(topic)[2].quiz[0].id);
    return {
      question: escQ(q), option: escO(q.options[q.ans], q),
      hint: questionHint(q, 'TIU'), feedback: feedbackHtml(q, q.ans),
      other: questionText({category: 'TWK', q: 'Tanggal 1/2'})
    };
  })()
`, context);
assert.match(question, /aria-label="1 per 3×4"/);
assert.match(option, /aria-label="1 per 6"/);
assert.match(hint, /aria-label="1 per n\(n\+1\)"/);
assert.match(feedback, /aria-label="1 per 6"/);
assert.equal(other, 'Tanggal 1/2');

const arithmeticSlash = /[0-9)\]]\s*[/⁄∕]\s*(?:[−-]?\d|[([])/u;
const bank = vm.runInContext('BANK.SKD_TIU', context);
for (const q of bank) {
  const fields = [q.q, ...q.options, q.explanation, q.trick];
  for (const value of fields) {
    if (!value || !arithmeticSlash.test(value) || value.includes('<svg')) continue;
    const visible = fractionText(value).replace(/<[^>]+>/g, '');
    assert.ok(!arithmeticSlash.test(visible), q.id + ': ' + visible);
  }
}
console.log('Pecahan TIU: penulisan bertingkat dan kesetaraan ekspresi lolos pemeriksaan');

vm.runInContext(`
(() => {
  const visualTopics = {
    'tiu-figural-kasus-v25': 2,
    'tiu-tren-terbaru-2026': 1,
    'tiu-bedah-hots-ebook': 1,
    'tiu-ultra-hots-v60': 1,
    'tiu-ultra-v66': 1
  };
  for (const [id, count] of Object.entries(visualTopics)) {
    const topic = MATERI.find(item => item.id === id);
    const visual = lessonSteps(topic).filter(step => /^Figural/.test(step.quiz?.[0].sub || ''));
    assert.equal(visual.length, count, id);
    for (const step of visual) {
      const q = step.quiz[0];
      assert.ok(lessonWorkedExample(step, 'TIU').includes('<svg') || step.example.img);
      const hint = studyHintFor(q, 'TIU');
      assert.ok(hint.figure && hint.figure !== q.svg);
      assert.ok(questionHint(q, 'TIU').includes(hint.figure));
      const images = q.options.filter(option => /^(?:[A-E]\.\s*)?IMG:/.test(option));
      assert.ok(!images.length || images.length === q.options.length, q.id);
      for (const option of images) assert.match(escO(option, q), /alt="[^"]+"/);
    }
  }
  const reflection = MATERI.find(topic => topic.id === 'tiu-figural-kasus-v25');
  const [mirror] = coreLesson(reflection)[2].quiz;
  assert.match(escO(mirror.options[mirror.ans], mirror), /alt="Panah kiri atas, titik kanan bawah"/);
  assert.notEqual(studyHintFor({ q: 'Lempar dadu dengan enam sisi.', category: 'TIU', sub: 'Figural Jaring Kubus' }, 'TIU').figure, undefined);
  assert.equal(studyHintFor({ q: 'Peluang pada satu lemparan dadu adil?', category: 'TIU', sub: 'Peluang' }, 'TIU').figure, undefined);
  assert.equal(studyHintFor({ studyHint: { rule: 'Uji', figure: '<svg onload="unexpected()"></svg>' } }, 'TIU').figure, undefined);
})()
`, context, { filename: 'test-figural-diagrams' });
console.log('Contoh, soal, pilihan bergambar, dan Hint diperiksa pada lima topik figural.');
