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
const createElement = () => ({ dataset: {}, querySelector: empty, setAttribute: noop });
const sandbox = {
  assert, console, setTimeout: noop, clearTimeout: noop, addEventListener: noop,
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
  assert.equal(Object.keys(SKD_CORE.lessons).length, topics.length);
  const ids = new Set(), content = new Set(), drillOwners = new Map();
  for (const topic of topics) {
    const steps = lessonSteps(topic);
    assert.ok(steps.length >= 3 && steps.length <= 5, topic.id);
    assert.equal(steps, SKD_CORE.lessons[topic.id], topic.id);
    for (const [index, queue] of lessonPlan(topic).entries()) {
      assert.equal(queue.length, 1, topic.id);
      const [question] = queue;
      assert.ok(questions.valid(question) && question.explanation, question.id);
      assert.equal(question.category, topic.group);
      assert.equal(question.sub, steps[index].title);
      assert.ok(!ids.has(question.id) && !content.has(questions.key(question)), question.id);
      ids.add(question.id);
      content.add(questions.key(question));
      assert.equal(planQIndex().get(question.id).q, question.q);
    }
    for (const question of materiPracticePool(topic)) {
      const key = questions.key(question);
      assert.ok(!drillOwners.has(key), topic.id + ' duplicates ' + drillOwners.get(key));
      drillOwners.set(key, topic.id);
    }
  }

  const p = topics.find(topic => topic.id === 'twk-pancasila-lengkap');
  assert.equal(lessonSteps(p).length, 4);
  assert.equal(referenceLessonSteps(p).length, 14);
  assert.ok(rkBody(p).includes('Buka materi Tonggak Sejarah'));
  assert.ok(!rkBody(p).includes('Perjuangan diplomasi periode 1946–1950 menghadapi'));

  lessonStore[p.id] = { done: { 0: 1 }, part: { 1: { solved: 1 } }, at: 10 };
  draftStore.set(LESSON_DRAFT_KEY, { id: p.id, i: 10, phase: 'quiz', queue: ['old'], at: 10 });
  assert.equal(loadLessonDraft().i, 0);
  assert.equal(loadLessonDraft().phase, 'read');
  assert.equal(lessonStore[p.id].part[1].solved, 1);

  // An intentionally skipped step stays resumable, and being wrong never
  // pulls another topic's question into the new lesson.
  lessonOpen(p.id, 2);
  lessonApi.lessonStartQuiz();
  const wrong = lesson.queue[0];
  lessonApi.lessonPick((wrong.ans + 1) % wrong.options.length);
  lessonApi.lessonCheck();
  assert.equal(wrongMap[wrong.id].bucket, 'SKD_TWK');
  assert.equal(lesson.pending, null);
  assert.equal(lessonPart(p, 2).checked, true);
  lessonOpen(p.id, 2);
  assert.equal(lesson.checked, true);
  assert.equal(wrongMap[wrong.id].count, 1);
  lessonApi.lessonNext();
  assert.equal(lessonDone(p)[2], 1);
  assert.equal(lessonStore[p.id].done[2], undefined);
  assert.equal(lesson.phase, 'result');

  lessonStore[p.id].done = Object.fromEntries(referenceLessonSteps(p).map((_, index) => [index, 1]));
  assert.equal(lessonProgress(p).done, 4);

  const tiu = topics.find(topic => topic.id === 'tiu-pecahan-persen-kasus-v25');
  const hint = questionHint(lessonPlan(tiu)[1][0], 'TIU');
  assert.ok(hint.indexOf('Logika dulu') < hint.indexOf('Contoh lain'));
  assert.ok(hint.indexOf('Contoh lain') < hint.indexOf('Rumus jika perlu'));
  const bankHint = studyHintFor({ category: 'TIU', q: 'Harga sepatu setelah diskon 20%' }, 'TIU');
  assert.ok(bankHint.rule.includes('100') && bankHint.formula.includes('harga awal'));
  assert.ok(!studyHintFor({ category: 'TIU', sub: 'Silogisme', q: 'Semua A adalah B' }, 'TIU').formula);

  const tkp = topics.find(topic => topic.id === 'tkp-pelayanan-lengkap');
  assert.ok(materiPracticePool(tkp).length >= 6);
  const skb = MATERI.find(topic => topic.group === 'SKB');
  assert.equal(coreLesson(skb), undefined);
  assert.equal(lessonSteps(skb).length, referenceLessonSteps(skb).length);
  console.log(topics.length + ' topik SKD, ' + ids.size + ' kuis inti unik, ' + drillOwners.size + ' soal latihan bertopik tunggal');
})()
`, context, { filename: 'test-skd-lessons' });
