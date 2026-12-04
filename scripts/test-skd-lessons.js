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
    const q = lessonPlan(topic)[2][0];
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
    'tiu-figural-kasus-v25': 3,
    'tiu-tren-terbaru-2026': 1,
    'tiu-bedah-hots-ebook': 1,
    'tiu-ultra-hots-v60': 1,
    'tiu-ultra-v66': 1
  };
  for (const [id, count] of Object.entries(visualTopics)) {
    const topic = MATERI.find(item => item.id === id);
    const visual = lessonSteps(topic).filter(step => step.quiz[0].svg);
    assert.equal(visual.length, count, id);
    for (const step of visual) {
      const q = step.quiz[0];
      assert.ok(step.html.includes('<figure class="study-figural">'));
      assert.match(q.svg, /role="img" aria-label="[^"]+"/);
      assert.ok(q.studyHint.figure !== q.svg, q.id + ' uses its question as the hint');
      assert.ok(questionHint(q, 'TIU').includes(q.studyHint.figure));
      const images = q.options.filter(option => option.startsWith('IMG:'));
      assert.ok(!images.length || images.length === q.options.length, q.id);
      for (const option of images) {
        assert.match(escO(option, q), /alt="(?!gambar pilihan)[^"]+"/);
      }
    }
  }
  const reflection = MATERI.find(topic => topic.id === 'tiu-figural-kasus-v25');
  const [mirror] = lessonPlan(reflection)[2];
  assert.match(escO(mirror.options[mirror.ans], mirror), /alt="Panah kiri atas, titik kanan bawah"/);
  assert.notEqual(studyHintFor({ q: 'Lempar dadu dengan enam sisi.', category: 'TIU', sub: 'Figural Jaring Kubus' }, 'TIU').figure, undefined);
  assert.equal(studyHintFor({ q: 'Peluang pada satu lemparan dadu adil?', category: 'TIU', sub: 'Peluang' }, 'TIU').figure, undefined);
  assert.equal(studyHintFor({ studyHint: { rule: 'Uji', figure: '<svg onload="unexpected()"></svg>' } }, 'TIU').figure, undefined);
})()
`, context, { filename: 'test-figural-diagrams' });
console.log('Contoh, soal, pilihan bergambar, dan Hint diperiksa pada lima topik figural.');
