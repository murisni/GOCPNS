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
  assert, console, setTimeout: noop, clearTimeout: noop, addEventListener: noop, getSelection: empty,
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
  assert.equal(topics.length, 48);
  assert.equal(Object.keys(SKD_CHALLENGES).length, topics.length);
  const twk = topics.filter(topic => topic.group === 'TWK');
  assert.equal(Object.keys(TWK_ANIMATIONS).length, twk.length);
  for (const topic of topics) {
    const scenes = lessonTwkAnimation(topic);
    if (topic.group !== 'TWK') {
      assert.equal(scenes, undefined);
      continue;
    }
    assert.ok(scenes.length >= 4, topic.id);
    for (const [style, title, caption, narration, cards] of scenes) {
      assert.ok(['alur', 'linimasa', 'banding'].includes(style), topic.id);
      assert.ok(title && caption && narration && cards.length >= 2, topic.id);
      for (const [label, description, marker] of cards) assert.ok(label && description && marker, topic.id);
    }
  }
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
    for (const question of materiPracticePool(topic)) {
      const key = questions.key(question);
      assert.ok(isAdvancedSkdQuestion(question) && !workshopOwners.has(question.id), question.id);
      assert.ok(!drillOwners.has(key), topic.id + ' duplicates ' + drillOwners.get(key));
      drillOwners.set(key, topic.id);
    }
  }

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
  assert.ok(reader.innerHTML.includes('data-twk-player'), 'TWK membuka animasi');
  assert.ok(reader.innerHTML.includes('Bacaan lengkap'));
  lessonApi.lessonReadTwkBook();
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
  lessonApi.lessonReadTwkBook();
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
  lessonApi.lessonReadTwkBook();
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
  }
  for (const bucket of ['SKD_TWK', 'SKD_TIU', 'SKD_TKP']) {
    assert.ok(packsFor(bucket).flatMap(p => preparePack(p).questions).every(isAdvancedSkdQuestion));
  }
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

vm.runInContext(`
(() => {
  const scenes = TWK_ANIMATIONS['twk-pancasila-lengkap'];
  const callbacks = new Map();
  const deadlined = new Map();
  const actions = ['previous', 'play', 'next', 'voice', 'finish', 'nextTopic'];
  const buttons = actions.map(twkAction => ({ dataset: { twkAction }, setAttribute() {} }));
  const dom = new Map(['view', 'count', 'progress', 'status', 'finish'].map(key => ['[data-twk-' + key + ']', {}]));
  const root = {
    querySelector: key => dom.get(key),
    querySelectorAll: () => buttons,
    addEventListener: (key, cb) => callbacks.set(key, cb),
    removeEventListener: key => callbacks.delete(key)
  };
  let serial = 0, spoken, stops = 0, finished = 0, nextTopic = 0;
  const saved = [];
  window.setTimeout = callback => { deadlined.set(++serial, callback); return serial; };
  window.clearTimeout = id => deadlined.delete(id);
  window.SpeechSynthesisUtterance = class { constructor(value) { this.text = value; } };
  window.speechSynthesis = {
    getVoices: () => [{ lang: 'en-US' }, { lang: 'id-ID' }],
    speak: value => { spoken = value; },
    cancel: () => { stops++; }
  };
  const dispose = TwkPlayer.mount(root, scenes, {
    onScene: scene => saved.push(scene),
    onFinish: () => { finished++; },
    onNextTopic: () => { nextTopic++; }
  });
  const click = twkAction => callbacks.get('click')({ target: { closest: () => ({ dataset: { twkAction } }) } });
  assert.equal(dom.get('[data-twk-count]').textContent, 'Adegan 1 dari 5');
  assert.ok(dom.get('[data-twk-view]').innerHTML.includes('twk-meeting'));
  assert.ok(dom.get('[data-twk-view]').innerHTML.includes('twk-aid'));
  click('finish');
  assert.equal(finished, 0);
  click('play');
  assert.equal(spoken.lang, 'id-ID');
  assert.equal(spoken.voice.lang, 'id-ID');
  spoken.onend();
  [...deadlined.values()].at(-1)();
  assert.deepEqual(saved, [1]);
  const previousNarration = spoken;
  click('play');
  assert.ok(stops > 0);
  assert.equal(previousNarration.onend, null);
  assert.equal(deadlined.size, 0);
  click('voice');
  click('next');
  click('next');
  click('next');
  assert.equal(dom.get('[data-twk-count]').textContent, 'Adegan 5 dari 5');
  assert.equal(dom.get('[data-twk-finish]').hidden, false);
  click('finish');
  click('nextTopic');
  assert.equal(finished, 1);
  assert.equal(nextTopic, 1);
  dispose();
  assert.equal(callbacks.has('click'), false);
})()
`, context, { filename: 'test-twk-animation' });
console.log('Animasi TWK: cakupan topik, narasi id-ID, penyimpanan adegan, dan kontrol pemutar lolos.');

vm.runInContext(`
(() => {
  const clip = TwkVideo.lessons['twk-pancasila-lengkap'];
  assert.equal(Object.keys(TwkVideo.lessons).length, 1);
  assert.equal(TwkVideo.activeCue(clip.cues, 7.44), 0);
  assert.equal(TwkVideo.activeCue(clip.cues, 7.45), 1);
  assert.equal(TwkVideo.activeCue(clip.cues, 19), 2);
  assert.equal(TwkVideo.activeCue(clip.cues, 29), 3);
  assert.equal(TwkVideo.activeCue(clip.cues, 46), 4);
  let remembered, paused = false, finished = 0, next = 0;
  const browserEvents = new Map(), clickEvents = new Map();
  const media = {
    readyState: 1, duration: 47.38, currentTime: 0, paused: true,
    addEventListener: (name, fn) => browserEvents.set(name, fn),
    removeEventListener: name => browserEvents.delete(name),
    pause() { paused = true; }
  };
  const heading = {}, body = {};
  const chapters = [1, 2, 3].map(videoCue => ({
    dataset: { videoCue },
    setAttribute(attr) { this[attr] = true; },
    removeAttribute(attr) { delete this[attr]; }
  }));
  const target = {
    querySelector: key => ({ video: media, '[data-video-heading]': heading, '[data-video-text]': body })[key],
    querySelectorAll: () => chapters,
    addEventListener: (name, fn) => clickEvents.set(name, fn),
    removeEventListener: name => clickEvents.delete(name)
  };
  const dispose = TwkVideo.mount(target, clip, {
    position: 12,
    onProgress: time => { remembered = time; },
    onFinish: () => { finished++; },
    onNextTopic: () => { next++; }
  });
  assert.ok(target.innerHTML.includes('preload="metadata"'));
  assert.ok(target.innerHTML.indexOf('<video') < target.innerHTML.indexOf('twk-video-notes'));
  assert.ok(target.innerHTML.includes('Penjelasan lebih lengkap'));
  assert.equal(media.currentTime, 12);
  assert.equal(heading.textContent, clip.cues[1].title);
  browserEvents.get('timeupdate')();
  assert.equal(remembered, 12);
  const click = (selector, node) => clickEvents.get('click')({ target: { closest: key => key === selector ? node : null } });
  click('[data-video-cue]', chapters[1]);
  assert.equal(media.currentTime, clip.cues[2].at);
  assert.equal(heading.textContent, clip.cues[2].title);
  assert.equal(body.textContent, clip.cues[2].text);
  assert.equal(chapters[1]['aria-current'], true);
  assert.equal(chapters[0]['aria-current'], undefined);
  click('[data-video-finish]', {});
  click('[data-video-next]', {});
  assert.equal(finished, 1);
  assert.equal(next, 1);
  dispose();
  assert.ok(paused);
  assert.equal(clickEvents.size, 0);
  assert.equal(browserEvents.size, 0);
})()
`, context, { filename: 'test-twk-video' });
console.log('Video BPUPKI: materi di bawah video mengikuti waktu, posisi dan navigasi teruji.');
