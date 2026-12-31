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
  dataset: {}, querySelector: empty, querySelectorAll: () => [], setAttribute: noop, removeAttribute: noop,
  remove() { elements.delete('#' + this.id); },
  listeners: new Map(),
  addEventListener(name, handler) { this.listeners.set(name, handler); },
  classList: { add: noop, remove: noop, contains: () => false }
});
const sandbox = {
  assert, console, setTimeout: noop, clearTimeout: noop, addEventListener: noop, removeEventListener: noop, getSelection: empty, scrollTo: noop,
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
    body: { appendChild: el => elements.set('#' + el.id, el), classList: { add: noop, remove: noop, contains: () => false } },
    documentElement: { classList: { toggle: noop, add: noop, remove: noop }, setAttribute: noop }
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
  // Akses fungsi gabung hanya di VM uji, tanpa memuat sesi asli.
  const testSource = filename === 'js/auth.js' ? source.replace('window.Auth = {', 'window.Auth = { testMerge: merge,') : source;
  vm.runInContext(testSource, context, { filename });
}

vm.runInContext(`
(() => {
  assert.equal(skdPatterns.entries.length, 276);
  const assessments = MATERI.filter(topic => topic.assessment && !kisi2026.isNonKisiTopic(topic));
  const assessmentIds = new Set();
  for (const topic of assessments) {
    const pool = materiPracticePool(topic);
    assert.equal(pool.length, 5, topic.id);
    for (const q of pool) {
      assert.ok(questions.valid(q) && kisi2026.inScope(q, 'SKD_' + q.category) && skdPatterns.of(q), q.id);
      assert.ok(!assessmentIds.has(q.id), 'ID ganda pada Tes Akhir: ' + q.id);
      assessmentIds.add(q.id);
    }
  }
  const moved = [
    'EBOOK-MATERI-EBOOK-2026-TIU-NUMERIK-KD1', 'EBOOK-MATERI-EBOOK-2026-TIU-NUMERIK-Q2',
    'MATERI-akurat-2026-tiu-numerik-2026-12-penalaran-5'
  ];
  for (const id of moved) {
    assert.equal(planQIndex().get(id)?.nonKisiReason, 'kecukupan-data', id);
    assert.ok(nonKisiPacks('kecukupan-data').some(p => p.noHistory && p.questions.some(q => q.id === id)), id);
  }
  const mislabeled = { sub: 'Numerik - Perbandingan Kuantitatif', q: 'Pernyataan (1): P = 3. Pernyataan (2): Q = 2.',
    options: ['(1) cukup','(2) cukup','Keduanya cukup','Keduanya diperlukan','Keduanya tidak cukup'] };
  assert.equal(kisi2026.inScope(mislabeled, 'SKD_TIU'), false);
  assert.equal(kisi2026.inScope({ ...mislabeled, options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'] }, 'SKD_TIU'), true);
  for (const [id, step] of [['tiu-deret-jumlah-ke-suku', 'kumulatif'], ['tiu-banding-selisih-kuadrat', 'titik tengah']]) {
    const q = planQIndex().get('SKD-PENGUATAN-' + id + '-3');
    const hint = practiceHintFor(q, 'TIU');
    assert.equal(hint.matchedPattern, id);
    assert.ok(hint.start.includes(step) && hint.example !== q.q && hint.steps.length >= 2, id);
    const pattern = skdPatterns.get(id);
    assert.ok(skdPatternLink(pattern).endsWith('/pola-' + id));
  }
  assert.match(practiceHintFor(planQIndex().get('SKD-TIU-EB-140'), 'TIU').start, /harus terpisah/);
  const matrix = planQIndex().get('SKD-TIU-EB-FIG-M2-4');
  const rotated = orderQuestionOptions(matrix, [4,0,1,2,3]);
  assert.equal(formatOptionReferences(rotated, "opsi 'E'"), "opsi 'A'");
  assert.doesNotMatch(rotated.explanation, /opsi ['"][A-E]/);
  const work = activeBank('SKD_TKP').find(q => q.coverage2026 && q.reasons?.filter(Boolean).length === 2);
  const shuffled = orderQuestionOptions(work, [3,4,0,1,2]);
  const fourth = shuffled.scores.indexOf(4);
  assert.ok(skdStudy.feedback(shuffled, fourth).comparison.includes(work.reasons[work.scores.indexOf(4)]));
  for (const cat of ['TWK','TIU','TKP']) {
    const pool=interleaveTryoutPool('SKD_'+cat);
    for (const p of skdPatterns.entries.filter(p=>p.cat===cat)) {
      const keys=new Set(pool.filter(q=>skdPatterns.of(q)?.id===p.id).map(questions.key));
      assert.ok(keys.size>=5,p.id+' minimal lima soal TO aktif unik, dapat '+keys.size);
    }
    const ids=CPNSSkdCoverage.questionIds[cat];
    assert.ok(ids.every(id=>pool.some(q=>q.id===id)),cat+' seluruh varian baru aktif');
    const solo=new Set(packsFor('SKD_'+cat).flatMap(p=>p.questions.map(q=>q.id)));
    assert.ok(ids.every(id=>solo.has(id)),cat+' semua varian muncul di TO khusus');
    const full=new Set(packsFor('SKD_FULL').flatMap(p=>p.questions.map(q=>q.id)));
    assert.ok(ids.some(id=>full.has(id)),cat+' penguatan juga masuk TO penuh');
  }
  const studies=Object.values(CPNSSkdCoverage.studies);
  const bankKeys=new Set(Object.values(BANK).flat().map(questions.key));
  const ids=new Set(), keys=new Set();
  for (const study of studies) {
    for (const q of [study.example,...study.quiz]) {
      assert.ok(questions.valid(q)&&skdPatterns.of(q)&&!bankKeys.has(questions.key(q)),q.id+' latihan/contoh terpisah dari TO');
      assert.ok(!ids.has(q.id)&&!keys.has(questions.key(q)),q.id+' latihan tidak kembar');
      ids.add(q.id);keys.add(questions.key(q));
      assert.equal(planQIndex().get(q.id),q);
    }
  }
  const cfg=planSanitize({test:'SKD',days:21,at:Date.now()});
  const initial=planCoverageMix(cfg,'diagnostic','coverage-test');
  assert.equal(initial.length,110);
  for (const [cat,count] of Object.entries(FULL_MIX)) assert.equal(initial.filter(q=>q.category===cat).length,count);
  for (const [type,count] of Object.entries(TIU_MIX)) assert.equal(initial.filter(q=>tiuType(q)===type).length,count);
  assert.equal(new Set(initial.map(q=>kisi2026.skill(q,'SKD_'+q.category))).size,21);
  assert.equal(new Set(initial.map(questions.key)).size,110);
  assert.ok(initial.some(q=>q.materiId==='pola-tiu-kotak-angka'));
  const patterns=new Set(initial.map(q=>skdPatterns.of(q).id));
  assert.ok(patterns.size>=100,'tes awal minimal 100 pola berbeda');
  const evidence={};
  skdTryoutSkillScores({qs:initial,answers:initial.map((q,i)=>i%3===0?null:q.ans)},evidence);
  cfg.phases[1]={at:cfg.at,patternEvidence:evidence};
  const retest=planCoverageMix(cfg,'retest','coverage-retest',new Set(initial.map(questions.key)));
  assert.equal(retest.length,60);
  assert.equal(new Set(retest.map(questions.key)).size,60);
  assert.ok(retest.every(q=>!initial.some(p=>questions.key(p)===questions.key(q))));
  assert.ok(new Set(retest.filter(q=>!patterns.has(skdPatterns.of(q).id)).map(q=>skdPatterns.of(q).id)).size>=10);
  const weak=new Set(Object.values(evidence).flat().filter(row=>row[2]===null).map(row=>row[0]));
  assert.ok(retest.some(q=>weak.has(skdPatterns.of(q).id)));
  const diagnostic={id:'test-diagnostic',group:'SKD_FULL',packKey:'PLAN-test-CHK-1',planningDiagnostic:true,date:cfg.at,max:550,score:300,patternResults:evidence};
  assert.equal(isSkdHistory(diagnostic),false);
  assert.equal(isSkdHistory({...diagnostic,planningDiagnostic:false}),true);
  assert.equal(Auth.testMerge({[HISTORY_KEY]:[diagnostic]}, {})[HISTORY_KEY][0].planningDiagnostic,true);
  const prior=examHistory;
  try { examHistory=[diagnostic];assert.ok(skdCoverageRuns().includes(diagnostic));assert.ok(!skdTryoutRuns().includes(diagnostic)); } finally { examHistory=prior; }
  console.log('Cakupan SKD: 276 pola, masing-masing minimal lima TO, diagnostik dan rotasi pola, serta materi terpisah lolos.');
})()
`,context,{filename:'test-cakupan-skd-2026'});

vm.runInContext(`
(() => {
  const reserved = new Set(reservedFinalKeys());
  const idsIn = html => [...html.matchAll(/data-rkp-pattern="([^"]+)"/g)].map(match => match[1]);
  const all = [];
  for (const cat of ['TWK', 'TIU', 'TKP']) {
    const topics = skdSummary.catalog(cat);
    assert.deepEqual(topics.map(t => t.id), skdStudy.syllabus[cat].map(([id]) => id));
    const ids = topics.flatMap(t => t.patterns.map(p => p.id));
    all.push(...ids);
    assert.deepEqual([...ids].sort(), skdPatterns.entries.filter(p => p.cat === cat).map(p => p.id).sort());
    assert.deepEqual(idsIn(skdSummary.screen(cat)), ids);
    assert.deepEqual(idsIn(skdSummary.printDocument(cat).html), ids);
    for (const topic of topics) {
      const doc = skdSummary.printDocument(cat, { skill: topic.id });
      assert.deepEqual(idsIn(doc.html), topic.patterns.map(p => p.id));
      assert.ok(!doc.html.includes('<button') && doc.title.includes(topic.title));
      for (const pattern of topic.patterns) {
        const { q } = skdSummary.examples(cat).get(pattern.id);
        assert.equal(skdPatterns.of(q)?.id, pattern.id);
        assert.ok(questions.valid(q) && kisi2026.inScope(q, 'SKD_' + cat) && !reserved.has(questions.key(q)));
        assert.ok(q.explanation, q.id);
      }
    }
  }
  const full = skdSummary.printDocument('ALL');
  assert.deepEqual(idsIn(full.html), all);
  assert.equal(new Set(all).size, skdPatterns.entries.length);
  const deret = skdSummary.printDocument('TIU', { skill: 'deret' }).html;
  assert.match(deret, /tiu-index-table/);
  assert.match(deret, /tiu-pola-kotak-angka-jumlah-konstan/);
  assert.match(deret, /<svg[ >]/);
  assert.match(deret, /tiu-deret-jumlah-ke-suku/);
  const serial = skdSummary.printDocument('TIU', { skill: 'serial' }).html;
  assert.match(serial, /Periksa empat perubahan/);
  assert.match(serial, /kotak ganjil biru dan genap merah/);
  const uud = skdSummary.printDocument('TWK', { moduleId: 'twk-uud-lengkap' });
  assert.deepEqual(idsIn(uud.html), all.filter(id => skdPatterns.get(id).topicId === 'twk-uud-lengkap'));
  assert.equal(skdSummary.printDocument('TIU', { moduleId: 'pola-tiu-spasial' }), null);
  GocpnsRangkuman.printPatterns('TIU', { skill: 'deret' });
  assert.equal(document.getElementById('rk-print-sheet').innerHTML, deret);
  console.log('Rangkuman SKD: 21 topik, 276 pola dan contoh terpetakan. Cetak subtes, topik, materi UUD, dan SKD lengkap lolos.');
})()
`, context, { filename: 'test-rangkuman-pola-skd' });

vm.runInContext(String.raw`
(() => {
  const pack = skdBlindTest.pack();
  assert.equal(pack.questions.length, 110);
  assert.equal(pack.minutes, 100);
  const available = [...planQIndex().values()].filter(q => !q.blindSkd);
  const normalKeys = new Set(available.map(questions.key));
  const skills = new Set();
  assert.equal(new Set(pack.questions.map(questions.key)).size, 110);
  for (const [cat, quota] of Object.entries(FULL_MIX)) {
    const items = pack.questions.filter(q => q.category === cat);
    assert.equal(items.length, quota);
    const lengthClues = items.filter(q => {
      const lengths = q.options.map(text => text.length);
      return lengths[q.ans] === Math.max(...lengths) && new Set(lengths).size > 1;
    });
    if (cat === 'TKP' || cat === 'TWK') assert.ok(lengthClues.length <= Math.ceil(quota * .4), cat + ' isyarat dari panjang opsi');
    for (const q of items) {
      const pattern = skdPatterns.of(q);
      assert.ok(pattern?.cat === cat && kisi2026.inScope(q, 'SKD_' + cat) && questions.valid(q), q.id);
      assert.equal(pattern.topicId, q.materiId);
      skills.add(pattern.skill);
      assert.ok(q.measureOnly && !isActiveQuestion(q) && !normalKeys.has(questions.key(q)), q.id);
      assert.ok(q.explanation.length > 40, q.id);
      assert.doesNotMatch(q.explanation, /(?:jawaban|opsi|pilihan)\s*:?\s+[A-E]\b/i);
      const reordered = orderQuestionOptions(q, [4, 3, 0, 1, 2]);
      assert.equal(reordered.ans, 2);
      if (cat === 'TKP') {
        const contrast = skdStudy.feedback(reordered, reordered.scores.indexOf(4)).comparison;
        assert.ok(contrast.includes(q.reasons[0]) && contrast.includes(q.reasons[1]), q.id);
      }
      if (cat === 'TWK') assert.match(q.source, /^https:\/\//);
      if (cat === 'TIU') assert.ok(q.solutionSteps.length >= 2, q.id);
    }
  }
  assert.equal(skills.size, 21);
  for (const [type, quota] of Object.entries(TIU_MIX)) assert.equal(pack.questions.filter(q => tiuType(q) === type).length, quota);
  const cycle = prepareMeasureCycle(Date.now());
  assert.ok(cycle.state);
  assert.ok(Object.values(cycle.state.forms).flat().every(id => !id.startsWith('UKUR-SKD-')));
  assert.ok(Object.keys(FULL_MIX).every(cat => interleaveTryoutPool('SKD_' + cat).every(q => !q.blindSkd)));
  const pattern = skdPatterns.get('tiu-deret-jumlah-ke-suku');
  const wall = skdSummary.wallDocument([pattern]);
  assert.match(wall.html, /Contoh terbimbing[\s\S]+Latihan mandiri[\s\S]+Kunci latihan mandiri/);
  const before = new Map(wall.used.map(q => [q, seenKeys.has(questions.key(q))]));
  try {
    wall.used.forEach(q => seenKeys.add(questions.key(q)));
    const recheck = patternRecheckPack(pattern.id);
    assert.ok(recheck.questions.length >= 3 && recheck.questions.length <= 5);
    assert.ok(recheck.questions.every(q => skdPatterns.of(q)?.id === pattern.id && !seenBefore(q) && !q.blindSkd));
    const scores = recheck.questions.map(q => [pattern.id, q.id, 5]);
    const max = scores.length * 5, evidence = {
      id: 'test-pdf-recheck', date: Date.now(), group: 'SKD_TIU', packKey: recheck.key, patternRecheck: pattern.id,
      score: max, max, skills: { TIU: { [pattern.skill]: [max, max, 0] } }, patternResults: { TIU: scores }
    };
    const restored = Auth.testMerge({ [HISTORY_KEY]: [evidence] }, {})[HISTORY_KEY][0];
    assert.equal(restored.patternRecheck, pattern.id);
    assert.equal(isSkdHistory(restored), false);
    const { history } = skdPatternHistory('TIU', [restored]);
    assert.match(patternRecheckEvidence(history.get(pattern.id).sessions), /Uji ulang terakhir/);
    assert.equal(patternRecheckOutcome(20, 25), 'Target uji ulang tercapai');
    assert.equal(patternRecheckOutcome(15, 15), 'Bukti masih terbatas');
  } finally { for (const [q, visited] of before) if (!visited) seenKeys.delete(questions.key(q)); }
  console.log('Tes Ukur: 110 soal terpisah, 21 topik, opsi dan pembahasan tervalidasi. PDF pengingat dan soal baru uji ulang terpisah.');
})()
`, context, { filename: 'test-tes-ukur-dan-pengingat' });

vm.runInContext(`
(() => {
  const preview = packsFor('SKD_FULL', { preview: true });
  const regular = packsFor('SKD_FULL');
  assert.deepEqual(preview.map(p => [p.key,p.count,p.minutes]), regular.map(p => [p.key,p.questions.length,p.minutes]));
  assert.ok(preview.every(p => !p.questions));
  for (const p of [regular[0], regular.at(-1)]) {
    assert.deepEqual(findPack(p.key).questions.map(q => q.id), p.questions.map(q => q.id));
  }
  const enrichment = tiuEnrichmentPacks('SKD_FULL', regular);
  assert.deepEqual(tiuEnrichmentPacks('SKD_FULL', preview, { preview: true })
    .map(p => [p.key,p.count,p.compose]), enrichment.map(p => [p.key,p.questions.length,p.compose]));

  const bucket = 'SKD_TWK', previous = measureState();
  const q = interleaveTryoutPool(bucket)[0];
  try {
    storeMeasure({ forms: { 1: [q.id] } });
    assert.ok(!interleaveTryoutPool(bucket).includes(q));
  } finally {
    storeMeasure(previous);
  }
  assert.ok(interleaveTryoutPool(bucket).includes(q));

  const edited = { id: 'TEST-KISI-CACHE', category: 'TIU', sub: 'Verbal - Silogisme', q: 'Tarik kesimpulan dari premis.' };
  assert.equal(kisi2026.skill(edited, 'SKD_TIU'), 'silogisme');
  edited.sub = 'Numerik - Berhitung';
  assert.equal(kisi2026.skill(edited, 'SKD_TIU'), 'berhitung');

  const tombstoneKey = 'cpns_tombstones_v1';
  const priorTombstones = store.get(tombstoneKey, null);
  try {
    Auth.tombstone('book', 'tetap-buku');
    Auth.tombstoneMany('wrong', ['salah-1','salah-2']);
    const { wrong, book } = store.get(tombstoneKey, {});
    assert.ok(wrong['salah-1'] && wrong['salah-2'] && book['tetap-buku']);
  } finally {
    if (priorTombstones) store.set(tombstoneKey, priorTombstones);
    else store.del(tombstoneKey);
  }
  console.log('Pratinjau paket, perubahan cadangan pengukuran, klasifikasi soal yang diedit, dan penghapusan sekaligus lolos.');
})();
`, context, { filename: 'test-pack-preview-cache' });

vm.runInContext(`
(() => {
  const books = MATERI.filter(t => t.group === 'TIU' && !t.tiuExtension);
  const cases = new Set();
  let pages = 0;
  for (const topic of MATERI) {
    assert.doesNotMatch(topic.title, /ultra[- ]?hots/i, topic.id);
    assert.match(MateriVisual.card(topic), /mv-art mv-(spot|math)/, topic.id);
  }
  for (const [key, theme] of Object.entries(TRIK_THEMES)) {
    for (const set of theme.sets) {
      const art = MateriVisual.card(set, key === 'TRIK_TIU' ? 'TIU' : 'TWK');
      assert.match(art, /mv-art mv-(spot|math)/, set.id);
      assert.doesNotMatch(art, /undefined|NaN/, set.id);
    }
  }
  const core = MATERI.filter(coreLesson);
  const grouped = orderedCoreTopics(core).flatMap(([,items]) => items);
  assert.equal(new Set(grouped).size, core.length);
  for (const t of core) {
    assert.deepEqual(materiSiblings(t), grouped.filter(item => item.group === t.group));
    assert.ok(topicPracticeLabel(t).startsWith(lessonSteps(t).slice(1).reduce((n,s) => n+s.quiz.length,0)+' soal latihan'));
  }
  for (const t of books) {
    const seenInBook = new Set();
    for (const [i, chapter] of lessonBookPages({t}).entries()) {
      const html = TiuVisual.page(t.id,i);
      const key = html.match(/data-case="([^"]+)"/)?.[1];
      const label = t.id + ' / ' + chapter.title;
      assert.ok(key && !seenInBook.has(key), label);
      seenInBook.add(key);
      cases.add(key);
      assert.match(html, /<svg class="tv-graphic" role="img" aria-label="[^"]+"/, label);
      assert.doesNotMatch(html, /NaN|undefined|Infinity/, label);
      for (const way of ['Cara cepat','Rumus','Logika']) assert.ok(html.includes('>'+way+'</label><p>'), label);
      pages++;
    }
  }
  assert.match(TiuVisual.page('tiu-6pola-deret-angka-v80',0), /27.*38/);
  assert.match(TiuVisual.page('pola-tiu-deret',8), /−10/);
  assert.match(TiuVisual.page('pola-tiu-matriks',0), /segitiga dan persegi/);
  console.log('Kartu visual:', MATERI.length, 'topik. TIU:', books.length, 'buku,', pages, 'halaman,', cases.size, 'kasus berbeda.');
})();
`, context);

vm.runInContext(String.raw`
(() => {
  const topics = MATERI.filter(t => t.tiuExtension);
  const nonKisiTopics = NON_KISI_MATERI.filter(t => t.tiuExtension);
  assert.equal(topics.length, 2);
  assert.equal(nonKisiTopics.length, 4);
  const pool = activeBank('TIU_PENGAYAAN');
  assert.equal(pool.length, 70);
  const nkPengayaan = NON_KISI_BANK.filter(q => q._origBucket === 'TIU_PENGAYAAN');
  assert.equal(nkPengayaan.length, 140);
  assert.ok(pool.every(q => !q.tiuEnrichment && !q.nonKisi));
  assert.ok(nkPengayaan.every(q => q.tiuEnrichment && q.nonKisi));
  const regular = packsFor('SKD_FULL');
  const full = tiuEnrichmentPacks('SKD_FULL', regular);
  const solo = tiuEnrichmentPacks('SKD_TIU');
  assert.equal(full.length, 5);
  assert.equal(solo.length, 1);
  const extraIds = new Set(pool.map(q => q.id));
  const nkIds = new Set(NON_KISI_BANK.map(q => q.id));
  const usedExtra = [...full, ...solo].flatMap(p => p.questions.filter(q => extraIds.has(q.id)));
  assert.equal(usedExtra.length, 70);
  assert.equal(new Set(usedExtra.map(q => q.id)).size, 70);
  assert.ok(regular.every(p => p.questions.every(q => !extraIds.has(q.id) && !nkIds.has(q.id))));
  assert.ok(solo.every(p => p.questions.length === 35 && p.minutes === 35 && p.questions.every(q => !nkIds.has(q.id))));
  for (const pack of full) {
    assert.equal(pack.minutes, 100);
    assert.equal(pack.questions.filter(q => extraIds.has(q.id)).length, 7);
    assert.ok(pack.questions.every(q => !nkIds.has(q.id)));
    for (const [category,count] of Object.entries(FULL_MIX)) {
      assert.equal(pack.questions.filter(q => q.category === category).length, count);
    }
    for (const [type,count] of Object.entries(TIU_MIX)) {
      assert.equal(pack.questions.filter(q => tiuType(q) === type).length, count);
    }
  }
  for (const pack of [...full, ...solo]) {
    assert.ok(pack.noHistory && pack.preserveMix);
    assert.deepEqual(findPack(pack.key).questions.map(q => q.id), pack.questions.map(q => q.id));
    assert.equal(new Set(pack.questions.map(questions.key)).size, pack.questions.length);
  }
  const plannerTopics = planPoolTopics({ test: 'SKD' });
  const materialQuestions = [...topics, ...nonKisiTopics].flatMap(t => {
    assert.equal(lessonPlan(t).flat().length, 40, t.id);
    assert.equal(materiPracticePool(t).length, 5, t.id);
    assert.equal(plannerTopics.includes(t), !t.tiuEnrichment, t.id);
    return [...t.patterns.flatMap(p => [p.example, ...p.quiz]), ...t.questions, ...t.reviewQuestions];
  });
  for (const q of [...pool, ...nkPengayaan, ...materialQuestions]) {
    assert.ok(questions.valid(q) && q.solutionSteps.length === 3, q.id);
    assert.equal(materiForQuestion(q).id, q.materiId, q.id);
    const shuffled = orderQuestionOptions(q, [2,4,0,3,1]);
    assert.equal(shuffled.options[shuffled.ans].replace(/^[A-E]\. /, ''), q.options[q.ans], q.id);
    if (q.svg) assert.match(questionHint(q, 'TIU'), /data-figural-diagram/, q.id);
  }
  for (const q of nkPengayaan.filter(q => q.fam.endsWith('-kertas'))) {
    assert.match(q.svg, /stroke-dasharray/);
    const numberOfFolds = [...q.svg.matchAll(/stroke-dasharray/g)].length;
    const correct = q.options[q.ans];
    assert.equal([...correct.matchAll(/<circle /g)].length, 2 ** numberOfFolds, q.id);
  }
  // Pastikan seluruh kebocoran SKD & 73 Kecukupan Data sudah terpisah ke NON_KISI_BANK.
  for (const id of [
    'SKD-TWK-EB-124','SKD-TWK-EB-141','SKD-TWK-X8099','SKD-TWK-K26-BI11','SKD-TWK-X8105',
    'SKD-TWK-0032','SKD-TWK-0242','SKD-TWK-0248','SKD-TWK-N0035','SKD-TWK-N0036','SKD-TWK-N0140','SKD-TWK-X0097',
    'SKD-TIU-EB-145','SKD-TIU-X6014','SKD-TIU-K26-KD01','SKD-TIU-EB-KD-1'
  ]) {
    assert.ok(nkIds.has(id), id + ' harus berada di NON_KISI_BANK');
    assert.ok(!activeBank('SKD_TWK').some(q => q.id === id) && !activeBank('SKD_TIU').some(q => q.id === id), id + ' tidak boleh aktif di SKD');
  }
  assert.equal(NON_KISI_BANK.filter(q => q.nonKisiReason === 'kecukupan-data').length, 73);
  // Pastikan 27 label sub figural sudah bersih.
  for (const q of activeBank('SKD_TIU')) {
    assert.doesNotMatch(q.sub || '', /Odd One Out|Jaring-Jaring Kubus/i, q.id + ': ' + q.sub);
  }
  const originalShell = shell, originalTab = ui.skdTab;
  let html = '';
  shell = (_, markup) => { html = markup; };
  try {
    App.setSkdTab('SKD_FULL');
    assert.match(html, /Penguatan TIU Resmi · 5 paket/);
    assert.ok(html.includes('SKD_FULL_PENGAYAAN-5'));
    assert.ok(html.includes('href="#/non-kisi"'));
    App.setSkdTab('SKD_TIU');
    assert.match(html, /Penguatan TIU Resmi · 1 paket/);
    assert.ok(html.includes('SKD_TIU_PENGAYAAN-1'));
    renderNonKisi();
    assert.match(html, /Arsip Non Kisi-Kisi/);
    assert.match(html, /Kecukupan Data \(73\)/);
    App.setNonKisiReason('kecukupan-data');
    assert.ok(html.includes('NON_KISI-kecukupan-data-1'));
    App.setNonKisiTab('materi');
    assert.ok(html.includes('pola-tiu-analogi-bahasa') && html.includes('pola-tiu-figural-spasial'));
    App.setNonKisiTab('poster');
    assert.ok(html.includes('tiu-analogi') && html.includes('nk-kecukupan-data'));
    for (const pack of nonKisiPacks('ALL')) {
      assert.ok(pack.noHistory && pack.nonKisi && pack.preserveMix, pack.key);
      assert.deepEqual(findPack(pack.key).questions.map(q => q.id), pack.questions.map(q => q.id));
    }
    assert.ok(!window.GOCPNS_POSTERS_TIU.some(p => p.id === 'tiu-analogi'));
    assert.equal(window.GOCPNS_POSTERS_TIU.length, 10);
    // Poster resmi bernomor urut 01..10 (tanpa DARI 11 / duplikat TIU 10 / & HURUF)
    const posterNums = window.GOCPNS_POSTERS_TIU.map(p => p.title.match(/TIU (\d{2}) ·/)?.[1]);
    assert.deepEqual(posterNums, ['01','02','03','04','05','06','07','08','09','10']);
    for (const p of window.GOCPNS_POSTERS_TIU) {
      const svg = p.svg();
      assert.doesNotMatch(svg, /DARI 11|TIU · \d+\/11|DERET ANGKA &amp; HURUF/i, p.id);
      assert.match(svg, /DARI 10/, p.id);
    }
    const nkAnalogi = window.GOCPNS_POSTERS_NON_KISI.find(p => p.id === 'tiu-analogi');
    assert.ok(nkAnalogi, 'tiu-analogi harus ada di GOCPNS_POSTERS_NON_KISI');
    assert.match(nkAnalogi.svg(), /ARSIP NON KISI-KISI/);
    assert.doesNotMatch(nkAnalogi.svg(), /DARI 11|TIU · 09\/11|PALING SERING KELUAR DI CAT BKN|FAVORIT CPNS/i);

    // E-BOOK numerik aktif bebas pola/contoh/kuis Kecukupan Data
    const ebookNum = findTopicById('ebook-2026-tiu-numerik');
    assert.ok(ebookNum && !JSON.stringify(ebookNum.patterns || []).match(/Kecukupan Data|Pernyataan \(1\)/i), 'ebook-2026-tiu-numerik tidak boleh memuat pola Kecukupan Data');
    const ebookSkd = findTopicById('ebook-skd-2026');
    assert.ok(ebookSkd && !JSON.stringify(ebookSkd.patterns || []).match(/Kecukupan Data/i), 'ebook-skd-2026 tidak boleh menyebut Kecukupan Data');
    for (const tid of ['twk-kisi-terbaru-v36', 'twk-ultra-v69']) {
      const tp = findTopicById(tid);
      assert.ok(tp && !/Pilar Negara/i.test(JSON.stringify(tp)), tid + ' bebas istilah Pilar Negara');
    }
    const v38 = findTopicById('tiu-analitis-kecukupan-v38');
    assert.ok(v38 && !v38.subs.some(s => /kecukupan data/i.test(s)), 'tiu-analitis-kecukupan-v38 bebas sub Kecukupan Data');

    // Pastikan menyelesaikan paket NON_KISI-* & kuis materi Non Kisi-Kisi TIDAK mencemari pelacakan resmi
    const snapBefore = {
      daily: JSON.stringify(store.get(progressTools.logKey, [])),
      rev: JSON.stringify(reviews),
      wrong: JSON.stringify(wrongMap),
      weak: JSON.stringify(weakMateri),
      res: JSON.stringify(results),
      hist: JSON.stringify(examHistory),
      seen: seen.size
    };
    const nkExamPack = findPack('NON_KISI-kecukupan-data-1');
    const prevExam = exam, prevNonKisiRes = { ...nonKisiResults };
    const prevDlg = document.getElementById('dlg-result');
    const fakeDlg = prevDlg || Object.assign(document.createElement('dialog'), {
      id: 'dlg-result', open: false, innerHTML: '',
      showModal() { this.open = true; }, close() { this.open = false; }
    });
    if (!prevDlg) document.body.appendChild(fakeDlg);
    try {
      exam = {
        pack: nkExamPack, qs: nkExamPack.questions.slice(0, 3), sessionId: 'nk-test-1',
        fresh: [true, true, true], novel: [true, true, true],
        answers: [(nkExamPack.questions[0].ans + 1) % 5, nkExamPack.questions[1].ans, (nkExamPack.questions[2].ans + 1) % 5],
        doubts: [false, false, false], dontKnow: [false, false, false], struck: [[], [], []],
        idx: 0, filter: 'ALL', strict: false, remaining: null, elapsed: 10, spent: [5, 5, 5],
        visible: new Set([0, 1, 2]), paused: false, finished: false, instant: true, assisted: true, _trikRecorded: new Set()
      };
      assert.equal(reviewBucket(exam.qs[0], exam.pack), null);
      assert.equal(materiForQuestion(exam.qs[0]), null);
      assert.equal(materiForQuestionBest(exam.qs[0]), null);
      const nkFb = feedbackHtml(exam.qs[0], exam.answers[0], false, false);
      assert.doesNotMatch(nkFb, /Catat penyebab dan uji ulang/, 'feedback Non Kisi-Kisi tidak menawarkan uji ulang resmi');
      markSeen(exam.qs[0]);
      finishExam();
      assert.equal(JSON.stringify(store.get(progressTools.logKey, [])), snapBefore.daily, 'dailyLog bersih');
      assert.equal(JSON.stringify(reviews), snapBefore.rev, 'reviews bersih');
      assert.equal(JSON.stringify(wrongMap), snapBefore.wrong, 'wrongMap bersih');
      assert.equal(JSON.stringify(weakMateri), snapBefore.weak, 'weakMateri bersih');
      assert.equal(JSON.stringify(results), snapBefore.res, 'results resmi bersih');
      assert.equal(JSON.stringify(examHistory), snapBefore.hist, 'examHistory bersih');
      assert.equal(seen.size, snapBefore.seen, 'seen bersih');
      assert.ok(nonKisiResults['NON_KISI-kecukupan-data-1'], 'skor disimpan terpisah di nonKisiResults');
      const nkTopic = findTopicById('pola-tiu-analogi-bahasa');
      const nkStepQ = lessonPlan(nkTopic)[1][0];
      recordLessonOutcome(nkTopic, nkStepQ, (nkStepQ.ans + 1) % 5, { answered: 1, correct: 0, hintUsed: false });
      assert.equal(JSON.stringify(store.get(progressTools.logKey, [])), snapBefore.daily, 'recordLessonOutcome Non Kisi-Kisi tidak menulis dailyLog');
      assert.equal(JSON.stringify(reviews), snapBefore.rev, 'recordLessonOutcome Non Kisi-Kisi tidak menulis reviews');
      assert.equal(JSON.stringify(weakMateri), snapBefore.weak, 'recordLessonOutcome Non Kisi-Kisi tidak menulis weakMateri');
    } finally {
      exam = prevExam;
      nonKisiResults = prevNonKisiRes;
      store.set(NON_KISI_RESULTS_KEY, nonKisiResults);
      if (!prevDlg) fakeDlg.remove();
    }
  } finally {
    shell = originalShell;
    ui.skdTab = originalTab;
    ui.nonKisiTab = 'soal';
    ui.nonKisiReason = 'ALL';
  }
  console.log('Penguatan TIU Resmi (2 modul, 70 varian) & Arsip Non Kisi-Kisi (4 modul, ' + NON_KISI_BANK.length + ' soal, ' + (window.GOCPNS_POSTERS_NON_KISI || []).length + ' poster) terisolasi bersih.');
})();
`, context, { filename: 'test-pengayaan-tiu' });

vm.runInContext(`
(() => {
  const topics = MATERI.filter(topic => !topic.theme && ['TWK', 'TIU', 'TKP'].includes(topic.group));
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
  renderTryout();
  assert.equal((rendered.match(/id="tryout-sessions"/g) || []).length, 1);
  assert.ok(rendered.includes('<details id="tryout-sessions" class="ui-tryout-sessions">'));
  assert.ok(rendered.lastIndexOf('class="ui-choice-card"') < rendered.indexOf('id="tryout-sessions"'));
  assert.match(rendered, /ui-tryout-sessions-count">4 sesi/);
  assert.deepEqual(resumeKeys(), [latestSkd, otherSkbDraft, auditDraft, olderSkd].map(d => d.pack.key));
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
  assert.ok(PANDUAN_SKD.TIU.topics.every(guide => MATERI.some(topic => topic.id === guide.id)));
  assert.ok(renderPanduanSkd().includes('#/materi/pola-tiu-induktif'));
  assert.doesNotMatch(renderPanduanSkd(), /Analogi dan padanan kata|dua lemparan koin/);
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
  assert.equal(bankTotal(), Object.values(BANK).flat().filter(q => !archivedQuestions.has(q.id) && !q.measureOnly && !q.reviewOnly).length);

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
  assert.ok(fullPacks.length >= 20, 'harus tersedia minimal 20 paket tryout penuh SKD, dapat: ' + fullPacks.length);
  const diagnostic = planChkKey(planCfg, 1);
  const easy = BANK.SKD_TWK.find(q => !isAdvancedSkdQuestion(q));
  planQ = { at: planCfg.at, sets: { 'CHK-1': [easy.id] } };
  assert.equal(planPackByKey(diagnostic).questions.length, 110);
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
  assert.ok(three.length >= 8, 'perbandingan-tiga-data minimal 8');
  assert.ok(three.every(q => questions.valid(q) && q.options.length === 5));
  const threeHint = questionHint(three.find(q => q.id === 'SKD-TIU-K26-P1'), 'TIU');
  assert.ok(threeHint.indexOf('Logika dulu') < threeHint.indexOf('Rumus jika perlu'));
  assert.match(threeHint, /berkas per jam/);
  const kd = studyHintFor(planQIndex().get('SKD-TIU-EB-KD-1'), 'TIU');
  assert.equal(kd.kind, 'data-compare', 'petunjuk kecukupan data mendahului label perbandingan tiga data');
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
  const tiPack = preparePack(findPack(AUDITOR_TI_PACK_KEY));
  const tiTopics = MATERI.filter(t => t.id.startsWith('aud-bpkp-ti-'));
  assert.equal(tiPack.questions.length, 36);
  assert.equal(tiPack.minutes, 33);
  assert.equal(tiTopics.length, 9);
  assert.equal(new Set(tiPack.questions.map(questions.key)).size, 36);
  assert.ok(tiPack.questions.every(q => q.auditorTi && questions.valid(q) && q.scores.filter(Boolean).length === 1));
  for (const topic of tiTopics) {
    assert.equal(materiPool(topic).length, 4);
    assert.ok(lessonPlan(topic).every(qs => qs.length >= 1));
  }
  for (const q of tiPack.questions) {
    const topic = materiForQuestionBest(q);
    assert.equal(topic.id, q.materiId);
    assert.ok(topic.sections[q.chapter].fam.includes(q.fam));
    assert.equal(kisi2026.skill(q, 'SKB_AUDITOR'), q.auditorSkill);
    assert.ok(feedbackHtml(q, q.ans).includes('Rujukan resmi'));
    assert.equal(materiLink(topic, q), '#/materi/' + topic.id + '/subbab-' + q.chapter);
  }
  for (const compare of [(a, b) => a > b, (a, b) => a < b]) {
    const extreme = tiPack.questions.filter(q => q.options.every((option, i) =>
      i === q.ans || compare(q.options[q.ans].length, option.length)
    ));
    assert.ok(extreme.length <= tiPack.questions.length / 4, 'Panjang opsi tidak boleh mendominasi kunci');
  }
  const tiGuide = MATERI.find(t => t.id === CPNSAuditorTI.guideId);
  const cases = preparePack(findPack(AUDITOR_CASE_PACK_KEY));
  assert.equal(cases.minutes, 36);
  assert.equal(cases.questions.length, 40);
  assert.equal(new Set(cases.questions.map(questions.key)).size, 40);
  assert.equal(new Set(cases.questions.map(q => q.sub)).size, 10);
  assert.equal(new Set(cases.questions.map(q => q.studyHint.example)).size, 40);
  assert.ok(auditor.questions.some(q => q.auditorCase));
  for (const compare of [(a, b) => a > b, (a, b) => a < b]) {
    const extreme = cases.questions.filter(q => q.options.every((option, i) =>
      i === q.ans || compare(q.options[q.ans].length, option.length)));
    assert.ok(extreme.length <= 10, 'Panjang opsi tidak boleh membocorkan jawaban CAT');
  }
  for (const q of cases.questions) {
    assert.equal(cases.questions.filter(item => item.sub === q.sub).length, 4);
    assert.equal(new Set(q.options).size, 5);
    assert.equal(q.scores[q.ans], 5);
    assert.equal(kisi2026.skill(q, 'SKB_AUDITOR'), q.auditorSkill);
    const topic = materiForQuestionBest(q);
    assert.equal(topic.id, q.materiId);
    assert.ok(topic.sections[q.chapter].fam.includes(q.fam));
    assert.equal(materiPool(topic).length, 8);
    assert.ok(lessonPlan(topic).every(qs => qs.length >= 1));
    assert.ok(studyHintFor(q, q.category).example);
    assert.ok(feedbackHtml(q, q.ans).includes('Rujukan resmi'));
    assert.equal(materiLink(topic, q), '#/materi/' + topic.id + '/subbab-' + q.chapter);
  }
  assert.ok(tiGuide.sections.some(section => section.html.includes('225 formasi')));
  assert.ok(tiTopics.every(topic => tiGuide.sections.some(section => section.html.includes('#/materi/' + topic.id))));
  const auditShell = shell;
  try {
    shell = (_, html) => { rendered = html; };
    renderSkb('SKB_AUDITOR');
    assert.ok(rendered.includes('Buka peta belajar') && rendered.includes('Latih 36 kasus TI'));
    assert.ok(rendered.includes('Latih 40 kasus CAT') && rendered.includes('Wawancara tertulis'));
    assert.ok(rendered.includes('SKB_PSI_AUDITOR-6'));
    assert.ok(rendered.includes('Rujukan belajar SKB'));
    assert.equal(CPNSAuditorTI.studyLinks.length, 3);
    for (const [label, url] of CPNSAuditorTI.studyLinks) {
      assert.ok(rendered.includes('href="' + url + '"') && rendered.includes(label), label);
    }
  } finally {
    shell = auditShell;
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
  assert.equal(psiOnline.size, 200);
  assert.equal(new Set(skbPsikotesAuditorPack(5).questions.map(q => q.studyHint.example)).size, 40);
  const psiKey = id => {
    const q = planQIndex().get(id);
    return q.options[q.ans];
  };
  assert.equal(psiKey('PSI-BPKP26-1R01'), '2'); // Reviu selesai 08.32, 08.45, 08.58, 09.11.
  assert.equal(psiKey('PSI-BPKP26-1R07'), '60'); // A saja 22, B saja 18, C saja 20.
  assert.equal(psiKey('PSI-BPKP26-5R06'), String(72 * (3 * 30 + 10) / (4 * 30)));
  assert.equal(psiKey('PSI-BPKP26-5R11'), String((12 * 85 - 64 + 46) / 12).replace('.', ','));
  assert.equal(psiKey('PSI-BPKP26-5T08'), '47326');
  assert.equal(psiKey('PSI-BPKP26-5T11'), String([...'840731956201'].filter((d, i) => d !== '804731966021'[i]).length));
  assert.equal(psiKey('SKB-AUD-CAT-fraud-X0004'), 'Rp' + (18 - 7 - 5) * 3 + ' juta');
  assert.equal(psiKey('SKB-AUD-CAT-perubahan-X0002'), 100 * 60 / (60 + 15) + '%');
  assert.ok(psiKey('PSI-BPKP26-1R10').includes('<title>panah ke kiri, titik penuh, titik penuh, titik kosong</title>'));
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
    assert.ok(pack.questions.some(q => q.auditorTi), test + ' memuat kasus Auditor TI');
    assert.ok(pack.questions.some(q => q.auditorCase), test + ' memuat kasus CAT Auditor');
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
const nested = fractionText('⟦⟦a|b⟧|2 + ⟦1|2⟧⟧');
assert.equal(nested.split('role="math"').length - 1, 3);
assert.match(nested, /aria-label="\(a per b\) per \(2 \+ \(1 per 2\)\)"/);
assert.doesNotMatch(nested, /[⟦⟧]/);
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
  const bucket = 'SKD_TKP';
  const tkpIndex = planQIndex();
  for (const [id, pair] of Object.entries(window.CPNSTkpScoreReasons)) {
    assert.equal(tkpIndex.get(id)?.category, 'TKP', id);
    assert.equal(new Set(pair).size, 2, id);
    for (const reason of pair) {
      assert.ok(reason.length >= 24, id);
      assert.doesNotMatch(reason, /(?:opsi|pilihan|jawaban) [A-E]\\b/i, id);
    }
  }
  const tested = [...tkpIndex.values()].filter(q => q.category === 'TKP' && !q.nonKisi &&
    !archivedQuestions.has(q.id) && q.scores?.includes(4) && q.scores.includes(5));
  for (const base of tested) {
    const q = orderQuestionOptions(base, [3, 1, 4, 0, 2]);
    const pair = window.CPNSTkpScoreReasons[q.id];
    for (const picked of [q.ans, q.scores.indexOf(4), q.scores.indexOf(1), null]) {
      const { comparison } = skdStudy.feedback(q, picked, picked === null);
      assert.doesNotMatch(comparison, /Alasan per opsi belum tersedia/, q.id);
      assert.ok(q.scoreContrast || comparison.split('tkp-contrast-reason').length === 3, q.id);
      if (!pair) continue;
      for (const score of [4, 5]) {
        const row = comparison.split('data-score="' + score + '"')[1].split('</div>')[0];
        assert.ok(row.includes(LETTERS[q.scores.indexOf(score)] + ' (+' + score + ')'), q.id);
        assert.ok(row.includes(questionText(q, pair[score - 4])), q.id);
      }
    }
  }
  console.log('Pembeda skor TKP teruji pada', tested.length, 'butir termasuk opsi diacak dan jawaban kosong.');
  const complete = packsFor('SKD_FULL').map(preparePack);
  const dedicated = packsFor(bucket).map(preparePack);
  const variants = [skdHotsPack(), skdUltraPack(), skdUltraPack(bucket)];
  assert.ok(complete.length >= 23 && dedicated.length >= 36);
  assert.ok([...complete, ...variants].every(pack => pack.questions.filter(q => q.category === 'TKP').length === 45));

  const candidates = new Map([
    ...advancedSkdPool(bucket),
    ...[...complete, ...dedicated, ...variants].flatMap(pack => pack.questions.filter(q => q.category === 'TKP'))
  ].map(q => [q.id, q]));
  for (const q of candidates.values()) {
    assert.ok(questions.valid(q), q.id);
    const actions = q.options.map(text => text.replace(/^[A-E]\\.\\s*/, '').trim().toLowerCase());
    assert.equal(new Set(actions).size, 5, q.id);
    assert.deepEqual(q.scores.slice().sort(), [1, 2, 3, 4, 5], q.id);
    assert.equal(q.scores[q.ans], 5, q.id);
    for (const text of [q.q, ...q.options, q.trick, q.explanation]) {
      assert.doesNotMatch(text || '', /Mode Gelap|lupa detailnya|MATERI SINGKAT|atBKN\\.com|Tes Karakteristik Pribadi \\(TKP\\)/i, q.id);
    }
    if (q.revision === 140) {
      assert.equal(q.explanation.split('\\n').length, 5, q.id);
      assert.deepEqual(q.explanation.split('\\n').map(line => Number(line.match(/^Skor ([1-5]) — /)?.[1])), [5, 4, 3, 2, 1], q.id);
      assert.ok(q.studyHint?.example && q.studyHint.rule === q.trick, q.id);
    }
  }
  const index = planQIndex();
  const prioritas = [...candidates.values()].filter(q => q.casePattern);
  assert.equal(prioritas.length, 576);
  assert.equal(new Set(prioritas.map(questions.pattern)).size, 72);
  for (const q of prioritas) {
    assert.doesNotMatch([q.q,...q.options,q.explanation,q.trick].join(' '), /@\\w+/, q.id);
    assert.equal(q.reasons.length, 5);
    const rotated = orderQuestionOptions(q, [3, 0, 4, 1, 2]);
    const picked = rotated.scores.indexOf(4);
    const { comparison: html, guide, explanation } = skdStudy.feedback(rotated, picked);
    assert.ok(html.includes('Pilihanmu · ' + LETTERS[picked] + ' (+4)'), q.id);
    assert.ok(html.includes('Opsi terbaik · ' + LETTERS[rotated.ans] + ' (+5)'), q.id);
    assert.ok(guide.includes('Untuk soal sejenis') && guide.includes('Contoh lain'), q.id);
    assert.ok(explanation.includes('Lihat 3 opsi lainnya'), q.id);
    assert.ok(!explanation.includes('Skor 4 —') && !explanation.includes('Skor 5 —'), q.id);
    for (const score of [1, 2, 3]) {
      const letter = LETTERS[rotated.scores.indexOf(score)];
      assert.ok(explanation.includes('Skor ' + score + ' — <b>Opsi ' + letter + '.</b>'), q.id);
      assert.ok(explanation.includes(escText(q.reasons[q.scores.indexOf(score)])), q.id);
    }
    assert.ok(html.includes(escText(q.reasons[q.scores.indexOf(4)])), q.id);
    assert.ok(html.includes(escText(q.reasons[q.ans])), q.id);
  }
  for (const id of ['SKD-TIU-EB-69','SKD-TIU-EB-298','SKD-TKP-EB-343','SKD-TKP-EB-568','SKD-TWK-EB-409']) {
    assert.ok(index.has(id) && !isActiveQuestion(index.get(id)) && !isPlanningSkdQuestion(index.get(id)), id);
  }
  const andi = orderQuestionOptions(index.get('SKD-TIU-EB-79'), [4,3,2,1,0]);
  assert.equal(andi.ans, 1);
  assert.match(feedbackHtml(andi,0), /membalik implikasi/);
  assert.match(feedbackHtml(andi,0), /Cara cepat[\\s\\S]*Untuk soal sejenis[\\s\\S]*Pembahasan[\\s\\S]*membalik implikasi/);
  assert.doesNotMatch(feedbackHtml(andi,andi.ans), /Pilihanmu ·|Untuk soal sejenis/);
  assert.doesNotMatch(feedbackHtml(andi,null,true), /Pilihanmu ·/);
  assert.doesNotMatch(feedbackHtml(andi,0), /Jawaban: E/);
  for (const [id, action] of [[432, /nomor laporan/], [119, /antrean verifikasi/], [128, /kepala unit/],
      [249, /dua jam/], [266, /kebutuhan akses/], [483, /progres dan tenggat/]]) {
    const q = index.get('SKD-TKP-EB-' + id);
    assert.ok(candidates.has(q.id), q.id);
    assert.match(q.options[q.ans], action);
    assert.ok(questionRevisionChanged(q, {}));
    assert.ok(!questionRevisionChanged(q, { rev: q.revision }));
    const shuffled = orderQuestionOptions(q, [4, 3, 2, 1, 0]);
    const html = feedbackHtml(shuffled, shuffled.ans);
    assert.match(shuffled.options[shuffled.ans], action);
    assert.ok(html.includes('data-score="4"') && html.includes('data-score="5"'));
    assert.ok(html.includes('Opsi terbaik · ' + LETTERS[shuffled.ans] + ' (+5)'));
    assert.match(html, /<p>Skor 1 — /);
  }
  const hotel = index.get('SKD-TKP-EB-432');
  assert.equal(hotel.ans, 0, 'Opsi A rancangan hotel memperoleh 5 sebelum pengacakan');
  const corrected = [...candidates.values()].find(q => q.tkpOptionTextUpdated);
  assert.ok(corrected);
  const ordered = orderQuestionOptions(corrected, [4, 3, 2, 1, 0]);
  const saved = { opts: ordered.options.map(text => text + ' (ejaan lama)'), sc: ordered.scores,
    ans: ordered.ans, lm: ordered._letterMap };
  const restored = restoreQuestionOptions(corrected, saved);
  assert.deepEqual(restored.options, ordered.options);
  assert.deepEqual(restored.scores, ordered.scores);
  assert.equal(restored.ans, ordered.ans);
  console.log('Audit TKP: ' + candidates.size + ' kandidat, ' + complete.length + ' tryout penuh, ' +
    dedicated.length + ' paket TKP, ' + [...candidates.values()].filter(q => q.revision === 140).length +
    ' rubrik revisi, pengacakan opsi, dan pemulihan ejaan.');
})();
`, context);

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

sandbox.performance = { now: () => 1 };
sandbox.setInterval = () => 1;
sandbox.clearInterval = noop;
for (const [id, element] of [
  ['#x-q', { innerHTML: '' }],
  ['#dlg-result', { ...createElement(), showModal: noop }]
]) elements.set(id, element);

vm.runInContext(String.raw`
(() => {
  const index = planQIndex();
  const runner = index.get('SKD-TIU-EB-417');
  const quantifier = index.get('SKD-TIU-EB-451');
  const permutations = xs => xs.length
    ? xs.flatMap((v, i) => permutations(xs.filter((_, k) => i !== k)).map(rest => [v, ...rest]))
    : [[]];
  assert.deepEqual(permutations(runner.options).filter(order => {
    const pos = name => order.indexOf(name);
    return pos('Ginting') === pos('Huri') + 1 && pos('Yudha') === pos('Ginting') + 2 && pos('Dana') > pos('Yudha');
  }), [['Huri', 'Ginting', 'Wakhid', 'Yudha', 'Dana']]);
  assert.match(runner.q, /Ginting finis tepat setelah Huri.*satu pelari.*Dana finis setelah Yudha/s);
  assert.equal(runner.options[runner.ans], 'Wakhid');
  assert.match(quantifier.q, /Semua laporan.*tanda tangan digital.*salah/s);
  assert.match(quantifier.options[quantifier.ans], /^Ada laporan.*tidak memiliki tanda tangan digital/);
  for (const [id, kind] of [
    [runner.id, 'order-gap'], [quantifier.id, 'not-all'], ['SKD-TIU-K26-INDU34', 'tradeoff'],
    ['SKD-TIU-0028', 'parallel-rate'], ['SKD-TIU-0112', 'repeat-time'], ['SKD-TIU-K26-KD58', 'survey-range'],
    ['EBOOK-POLA-EBOOK-2026-TIU-FIGURAL-2-QZ', 'figural-polygon-step']
  ]) {
    const q = index.get(id);
    const hint = studyHintFor(q, 'TIU');
    assert.equal(hint.kind, kind, q.id);
    assert.ok(hint.example && hint.example !== q.q, q.id);
    assert.match(questionHint(q, 'TIU', true), /Contoh lain/);
    assert.ok(!questionHint(q, 'TIU', true).includes(esc(q.options[q.ans])), q.id);
  }
  const unchanged = index.get('SKD-TIU-K26-P1');
  clearExamDraft();
  draftStore.set(EXAM_DRAFT_KEY, {
    pack: { key: 'SKD_FULL-4', mode: 'SKD', kind: 'FULL', group: 'SKD_FULL', title: 'Tryout Paket 4' },
    qs: [{ id: runner.id, ans: 1, sc: [0, 5, 0, 0, 0], opts: ['Lama A', 'Lama B', 'Lama C', 'Lama D', 'Lama E'] },
      { raw: { ...quantifier, q: 'Teks OCR lama', revision: undefined } }, { id: unchanged.id }],
    answers: [3, 1, 0], doubts: [true, true, false], struck: [[1], [2], []], spent: [15, 12, 9],
    idx: 1, strict: true, remaining: 100, savedAt: Date.now()
  });
  assert.ok(restoreExamFromDraft({ silentHash: true }));
  assert.deepEqual(exam.answers, [null, null, 0]);
  assert.deepEqual(exam.doubts, [false, false, false]);
  assert.deepEqual(exam.struck, [[], [], []]);
  assert.deepEqual(exam.spent, [0, 0, 9]);
  assert.equal(exam.idx, 1);
  assert.equal(exam.qs[0].q, runner.q);
  assert.equal(exam.qs[0].options[exam.qs[0].ans].replace(/^[A-E]\.\s*/, ''), runner.options[runner.ans]);
  assert.equal(exam.qs[1].q, quantifier.q);
  assert.equal(loadExamDraft().qs[0].rev, runner.revision);
  const selected = exam.qs[0].ans;
  exam.answers[0] = selected;
  saveExamDraft();
  exam = null;
  assert.ok(restoreExamFromDraft({ silentHash: true }));
  assert.deepEqual(exam.answers, [selected, null, 0]);
  assert.equal(exam.qs[0].ans, selected);
  clearExamDraft();
  exam = null;
})()
`, context, { filename: 'test-revised-questions-and-hints' });
console.log('Soal Paket 4, Hint sejenis, dan pemulihan draf lama lolos pemeriksaan.');

vm.runInContext(String.raw`
(() => {
  const index = planQIndex();
  const normalize = value => String(value || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const withHints = [...index.values()].filter(q => !q.trikWays && !q.measureOnly);
  for (const q of withHints) {
    const before = JSON.stringify(q);
    const practice = practiceHintFor(q, q.category);
    assert.ok(practice.start?.trim(), q.id + ' belum memiliki langkah awal');
    for (const h of [studyHintFor(q, q.category), practice]) {
      assert.ok(h.rule && (h.example || h.figure), q.id + ' belum memiliki contoh');
      assert.ok(h.figure || normalize(h.example) !== normalize(q.q) ||
        (h.sequenceTable && JSON.stringify(h.sequenceTable) !== JSON.stringify(q.sequenceTable)), q.id + ' menyalin pertanyaan');
      assert.ok((h.steps || []).every(step => typeof step === 'string' && step.trim()), q.id + ' pembahasan kosong');
    }
    assert.equal(JSON.stringify(q), before, q.id + ' berubah saat membuat hint');
  }
  for (const [id, clue] of [
    ['SKD-TIU-K26-OPT01', /22 buku/], ['SKD-TIU-K26-OPT06', /ketua/],
    ['SKD-TIU-K26-P1', /48 ÷ 3/], ['SKD-TIU-EB-KD-2', /Tutup \(2\)/],
    ['SKD-TKP-EB-432', /bagasi/], ['SKB-AUD-TI-risiko-X0003', /semester/],
    ['SKB-PRAKOM-N0077', /Formulir menerima nilai/], ['SKD-TIU-EB-298', /plakat/i]
  ]) {
    const q = index.get(id);
    const html = questionHint(q, q.category);
    assert.match(html, /Coba di soal ini/, id);
    assert.match(html, clue, id);
  }
  for (const [id, method] of [
    ['SKD-TIU-X0119', 'alternating-work'], ['SKD-TIU-X3865', 'count-integers'],
    ['SKD-TIU-X3903', 'order'], ['SKD-TIU-0019', 'seq-four-cycle'],
    ['SKD-TIU-N1127', 'figural-latin-color'], ['SKD-TIU-N1111', 'figural-add-sides'],
    ['SKD-TKP-0028', 'tsk-neutral'], ['SKD-TWK-0048', 'constitution'],
    ['SKB-AUD-V6209', 'audit-objectivity'], ['PSI-BPKP26-1R07', 'exactly-one-tag'],
    ['SKB-PRAKOM-X7405', 'availability'], ['SKB-KES-N0137', 'choking-signs'],
    ['stat-v58-32', 'inflation-change'], ['pdk-teori-vygotsky-zpd', 'scaffolding']
  ]) {
    const q = index.get(id);
    assert.equal(studyHintFor(q, q.category).kind, method, id);
    assert.match(questionHint(q, q.category), /Contoh lain/, id);
  }
  const tea = index.get('SKD-TIU-EB-94');
  assert.equal(tea.options[tea.ans], '5');
  assert.equal(studyHintFor(tea, 'TIU').kind, 'set-only');
  console.log('Hint: ' + withHints.length + ' ID soal memiliki contoh berbeda. Pola dan tampilan contoh diuji pada kasus regresi.');
})()
`, context, { filename: 'test-hint-bank-coverage' });

vm.runInContext(`
(() => {
  const byGroup = { TWK: 5, TIU: 3, TKP: 6, SKD: 1 };
  const topics = MATERI.filter(t => t.theme === 'AKURAT!');
  assert.equal(topics.length, 15);
  let rendered = '';
  shell = (_, html) => { rendered = html; };
  const displayed = t => rendered.includes('#/materi/' + t.id + '"');
  location.hash = '#/materi/akurat';
  route();
  for (const [group, count] of Object.entries(byGroup)) {
    assert.equal(topics.filter(t => t.group === group).length, count);
    assert.ok(rendered.includes('id="akurat-' + group + '"'));
  }
  assert.ok(topics.every(displayed));
  assert.ok(MATERI.filter(t => !t.theme).every(t => !displayed(t)));
  assert.ok(searchMateri('AKURAT!').some(hit => hit.topic.id === 'akurat-2026-twk-konsensus'));

  location.hash = '#/materi/skd';
  route();
  const topicLinks = () => Array.from(rendered.matchAll(/data-canonical-topic="([^"]+)"/g), m => m[1]);
  const extraLinks = () => Array.from(rendered.matchAll(/data-canonical-extra="([^"]+)"/g), m => m[1]);
  for (const filter of ['ALL', 'TWK', 'TIU', 'TKP']) {
    App.setMateriGroup(filter);
    const expected = skdCanonicalCatalog(filter).map(t => t.id);
    assert.deepEqual(topicLinks().sort(), expected.sort(), filter);
    assert.deepEqual(extraLinks().sort(), skdCanonicalExtras(filter).map(t => t.id).sort());
    assert.equal((rendered.match(/class="materi-collection-filter"/g) || []).length, 1);
    assert.ok(MATERI.filter(t => t.group !== 'SKB').every(t => !displayed(t)), 'Sumber lama bukan kartu topik utama');
    assert.ok(!rendered.includes('App.startTrik('), 'TRIK dipindah ke kartu tambahan');
  }
  for (const [group, theme] of Object.entries(TRIK_THEMES)) {
    location.hash = skdExtraRoute(group.slice(5)); route();
    assert.ok(rendered.includes('#/materi/' + theme.route), 'TRIK tetap dapat diakses dari tambahan');
    location.hash = '#/materi/' + theme.route; route();
    assert.ok(theme.sets.every(set => rendered.includes("App.startTrik('" + group + "','" + set.id + "')")));
  }
  // Sesi lima soal yang tersimpan tetap bisa dibuka lewat draf.
  for (const selected of ['TWK', 'TIU', 'TKP']) {
    for (const [skill, , main] of skdStudy.syllabus[selected]) {
      assert.ok(MATERI.some(t => t.id === main && t.group === selected), main);
      const key = 'FOKUS-' + selected + '-' + skill;
      const drill = findPack(key);
      assert.equal(drill.questions.length, 5, key);
      assert.ok(drill.questions.every(q => kisi2026.skill(q, 'SKD_' + selected) === skill), key);
    }
  }
  assert.ok(planPoolTopics({ test: 'SKD' }).every(t => !t.theme || t.theme === 'Pola TIU'));
  assert.ok(rkGlobalTopics('TWK').every(t => !t.theme));

  const ids = new Set();
  const stems = new Set();
  for (const topic of topics) {
    assert.ok(lessonSteps(topic).length >= 3, topic.id);
    assert.ok(topic.sections.every(section => section.html.includes('Dasar materi') && section.html.includes('Contoh dibahas')));
    for (const section of topic.sections) {
      assert.doesNotMatch(section.html, /Rujukan materi|Latihan pembanding|disusun oleh GOCPNS/i);
    }
    const [book, ...steps] = lessonSteps(topic);
    assert.equal(book.kind, 'pendalaman');
    assert.equal(steps.length, topic.sections.length);
    assert.deepEqual(lessonChoices(topic).map(qs => qs.length), [0, ...steps.map(() => 1)]);
    const lessonQuestions = steps.flatMap((st, chapter) => {
      assert.ok(st.cue && st.example && st.quiz.length === 1);
      const pair = [st.example, st.quiz[0]];
      for (const q of pair) {
        assert.equal(q.chapter, chapter);
        assert.ok(isActiveQuestion(q), q.id);
        assert.equal(planQIndex().get(q.id).q, q.q);
        if (q.category === 'TKP') assert.deepEqual(q.scores.slice().sort(), [1, 2, 3, 4, 5]);
      }
      return pair;
    });
    const pool = materiPracticePool(topic);
    assert.equal(pool.length, 5, topic.id);
    for (const q of [...lessonQuestions, ...pool]) {
      assert.ok(questions.valid(q), q.id);
      assert.equal(q.options.length, 5, q.id);
      assert.equal(new Set(q.options).size, 5, q.id);
      assert.equal(q.scores[q.ans], 5, q.id);
      if (q.category === 'TKP') assert.deepEqual(q.scores.slice().sort(), [1, 2, 3, 4, 5], q.id);
      const reviewTopic = materiForQuestion(q);
      assert.equal(reviewTopic.theme, topic.theme);
      if (topic.group !== 'SKD') assert.equal(reviewTopic.id, topic.id);
      assert.ok(reviewTopic.sections[q.chapter], q.id);
      assert.equal(materiLink(reviewTopic, q), skdPatterns.of(q) ? skdPatternLink(skdPatterns.of(q)) : '#/materi/' + reviewTopic.id + '/subbab-' + q.chapter);
      assert.ok(q.explanation);
      assert.ok(!ids.has(q.id));
      assert.ok(!stems.has(q.q));
      ids.add(q.id);
      stems.add(q.q);
    }
  }

  paintAll = () => {};
  for (const topic of topics) {
    const key = 'MATERI-' + topic.id;
    const resultKey = editionKey(key, topic.edition);
    const oldBook = { done: { 0: 1 }, part: { 1: { queue: [topic.id + '-2026-12-buku-1-latihan'], total: 1 } } };
    lessonStore[lessonKey(topic)] = oldBook;
    assert.equal(lessonProgress(topic).done, 1, 'kemajuan membaca tersimpan');
    assert.equal(lessonPart(topic, 1), null, 'jawaban parsial untuk soal lama tidak diteruskan');
    draftStore.set(LESSON_DRAFT_KEY, { id: topic.id, edition: topic.lessonEdition, i: 1, phase: 'quiz', ...oldBook.part[1] });
    assert.equal(loadLessonDraft(), null);
    delete lessonStore[lessonKey(topic)];
    lessonStore[editionKey(topic.id, topic.edition)] = { done: { 0: 1, 1: 1, 2: 1, 3: 1 } };
    draftStore.set(LESSON_DRAFT_KEY, { id: topic.id, edition: topic.edition, i: 2, phase: 'read' });
    assert.equal(loadLessonDraft(), null);
    assert.equal(lessonProgress(topic).done, 0);
    const oldDraft = { pack: { key, group: 'MATERI', assessment: true, edition: '2026-12' }, qs: [{ id: 'old' }], answers: [null] };
    draftStore.set(EXAM_DRAFT_KEY, oldDraft);
    draftStore.set(EXAM_DRAFTS_KEY, { [key]: oldDraft });
    assert.equal(loadExamDraft(key), null);
    location.hash = '#/materi/' + topic.id;
    route();
    assert.ok(rendered.includes('Tes Akhir · 5 soal'));
    assert.ok(rendered.includes('Tes Akhir (terkunci)'));
    assert.ok(rendered.includes('href="#/materi/akurat"'));
    let lock = '';
    toast = text => { lock = text; };
    App.startMateriPractice(topic.id);
    assert.ok(lock.includes('membuka tes akhir'));
    App.lessonOpen(topic.id, 1);
    let reader = $('#lesson');
    const pages = lessonBookPages(lesson);
    assert.equal(pages.length, topic.sections.length + 1);
    assert.ok(reader.innerHTML.includes('Halaman 1 / ' + pages.length));
    App.lessonStartQuiz();
    assert.equal(lesson.i, 0, 'buku dibaca sebelum contoh');
    for (let i = 1; i < pages.length; i++) App.lessonBookMove(1);
    assert.ok(reader.innerHTML.includes('Ke contoh soal'));
    App.lessonStartQuiz();
    for (const [i, pattern] of topic.patterns.entries()) {
      assert.equal(lesson.phase, 'read');
      assert.equal(lesson.i, i + 1);
      assert.ok(reader.innerHTML.includes('rk-opt ok'));
      assert.ok(reader.innerHTML.includes(questionText(pattern.example, pattern.example.explanation)));
      const q = pattern.quiz[0];
      assert.ok(!reader.innerHTML.includes(escQ(q)));
      App.lessonStartQuiz();
      assert.equal(lesson.queue.length, 1, topic.id + ' / ' + pattern.title);
      assert.equal(lesson.queue[0].id, q.id);
      assert.equal(lesson.checked, false);
      App.lessonPick(i === 0 ? (q.ans + 1) % 5 : q.ans);
      App.lessonCheck();
      if (q.category === 'TKP') assert.ok(reader.innerHTML.includes('Skor ' + q.scores[lesson.picked] + '/5'));
      if (i === 0) {
        App.lessonClose();
        App.lessonOpen(topic.id, 1);
        reader = $('#lesson');
        assert.equal(lesson.queue[0].id, q.id, 'soal yang sedang dikerjakan dapat dilanjutkan');
        assert.ok(lesson.checked);
      }
      App.lessonNext();
      if (i + 1 < topic.patterns.length) {
        assert.ok(lessonProgress(topic).pct < 100);
        App.lessonAdvance(i + 2);
      }
    }
    assert.equal(lessonProgress(topic).pct, 100);
    App.lessonFinalFromDone();
    assert.equal(exam.qs.length, 5);
    assert.deepEqual(exam.qs.map(q => q.id).sort(), topic.questions.map(q => q.id).sort());
    assert.equal(showKey(), false);
    App.toggleInstant(true);
    assert.equal(showKey(), false);
    paintQuestion();
    assert.ok(!$('#x-q').innerHTML.includes('ui-hint-label'), 'Tes Akhir ketat menyembunyikan Hint');
    assert.equal(exam.assisted, false);
    App.noteHint({ open: true, isConnected: true });
    assert.equal(exam.assisted, false, 'Tes Akhir ketat tidak berubah menjadi sesi berbantuan');
    assert.ok(!sideHtml().includes('Skor 5:'));
    assert.ok(!sideHtml().includes('Kurang tepat'));

    if (topic.id === 'akurat-2026-tiu-numerik') {
      const draft = serializeExamDraft();
      const old = 'MATERI-akurat-2026-tiu-numerik-2026-12-penalaran-5';
      const replace = exam.qs.findIndex(q => q.replaces === old);
      assert.ok(replace >= 0);
      draft.qs[replace] = { id: old };
      draft.answers[replace] = 1;
      draftStore.set(EXAM_DRAFT_KEY, draft);
      exam = null;
      assert.ok(restoreExamFromDraft({ silentHash: true, packKey: key }));
      assert.equal(exam.qs.length, 5);
      assert.equal(exam.qs[replace].replaces, old);
      assert.equal(exam.answers[replace], null);
      assert.equal(exam.revised, true);
    }

    const first = exam.qs[0];
    const points = first.category === 'TKP' ? 3 : 5;
    exam.answers[0] = first.scores.indexOf(points);
    saveExamDraft();
    exam = null;
    assert.ok(restoreExamFromDraft({ silentHash: true, packKey: key }));
    assert.equal(exam.qs[0].id, first.id);
    assert.equal(exam.qs[0].scores[exam.answers[0]], points);
    finishExam();
    assert.equal(computeResult().total, points);
    assert.equal(computeResult().max, 25);
    assert.ok($('#dlg-result').innerHTML.includes('Nilai per kompetensi'));
    assert.ok($('#dlg-result').innerHTML.includes('/pola-'), 'Pembahasan membuka pola yang sama');
    assert.equal(results[resultKey].first.score, points);

    location.hash = '#/materi/' + topic.id;
    App.startMateriPractice(topic.id);
    exam.answers = exam.qs.map(q => q.ans);
    finishExam();
    assert.equal(results[resultKey].first.score, points);
    assert.equal(results[resultKey].last.score, 25);
    renderMateriDetail(topic);
    assert.ok(rendered.includes('Skor terakhir <b>25/25</b>'));
  }

  console.log('AKURAT!: 15 buku, ' + topics.reduce((n, t) => n + t.patterns.length, 0) + ' pasang contoh dan latihan, 75 soal akhir, draf dan nilai per topik.');

  // Verifikasi lengkap tema E-BOOK & integrasinya di samping AKURAT!
  const ebookTopics = MATERI.filter(t => t.theme === 'E-BOOK');
  assert.equal(ebookTopics.length, 15, 'harus ada 15 topik materi tema E-BOOK');
  assert.equal(MATERI.filter(t => t.theme === 'AKURAT!').length, 15, 'jumlah topik AKURAT! tetap 15');
  location.hash = '#/materi/ebook';
  route();
  assert.equal(ui.materiGroup, 'E-BOOK');
  assert.ok(rendered.includes('Materi E-BOOK'));
  location.hash = skdExtraRoute('TIU'); route();
  const akPos = rendered.indexOf('AKURAT!');
  const ebPos = rendered.indexOf('E-BOOK');
  assert.ok(akPos >= 0 && ebPos > akPos, 'E-BOOK tampil setelah AKURAT! di pilihan koleksi');

  for (const topic of ebookTopics) {
    assert.ok(topic.sections.length >= 2, topic.id + ' minimal 2 subbab');
    assert.equal(topic.patterns.length, 3, topic.id + ' tepat 3 pola contoh+latihan');
    assert.equal(topic.questions.length, 5, topic.id + ' tepat 5 soal test');
    for (const q of topic.questions) {
      assert.ok(questions.valid(q) && q.options.length === 5, q.id + ' valid');
      assert.equal(q.level, 'HOTS', q.id + ' HOTS');
    }
    for (const p of topic.patterns) {
      assert.ok(questions.valid(p.example) && p.example.options.length === 5, p.example.id);
      assert.ok(Array.isArray(p.quiz) && p.quiz.length >= 1, p.title + ' ada latihan');
      for (const qz of p.quiz) {
        assert.ok(questions.valid(qz) && qz.options.length === 5, qz.id);
      }
    }
    assert.equal(coreLesson(topic), undefined, topic.id + ' bukan legacy SKD_CORE');
    assert.ok(hasLessonBook(topic) && lessonSteps(topic).length === 1 + topic.patterns.length, topic.id + ' lessonSteps = 1 + patterns');
    App.lessonOpen(topic.id, 0);
    assert.equal(lesson.t.id, topic.id);
    assert.equal(lessonBookPage(lesson), 0);
    for (let st = 1; st < lessonSteps(topic).length; st++) App.lessonAdvance(st);
    App.lessonFinalFromDone();
    assert.equal(exam.qs.length, 5);
    exam.answers = exam.qs.map(q => q.ans);
    finishExam();
    assert.equal(computeResult().max, 25);
    assert.equal(computeResult().total, 25);
  }
  App.setMateriGroup('ALL');
  assert.equal(location.hash, '#/materi/skd');
  App.setMateriGroup('E-BOOK');
  assert.equal(location.hash, '#/materi/ebook');
  location.hash = '#/skd';
  route();
  assert.ok(rendered.includes('SKD_FULL-1') && rendered.includes('SKD_FULL-21'), 'Halaman tryout SKD merender SKD_FULL-1 sampai SKD_FULL-21');
  console.log('E-BOOK: 15 topik, 45 pasang contoh & latihan, 75 soal test, ' + packsFor('SKD_FULL').length + ' tryout SKD lengkap, dan navigasi tema E-BOOK lolos.');
})()
`, context, { filename: 'test-materi-akurat' });

vm.runInContext(String.raw`
(() => {
  const originalShell = shell, originalUi = { ...ui }, originalStore = lessonStore, originalHash = location.hash;
  let html = '';
  shell = (_, markup) => { html = markup; };
  lessonStore = {};
  const topic = id => MATERI.find(t => t.id === id);
  const done = topic('pola-tiu-suku-n');
  const started = topic('pola-tiu-hasil-bagi');
  const fresh = topic('pola-tiu-hasil-kali');
  const book = topic('pola-tiu-berhitung');
  const entry = t => lessonStore[lessonKey(t)] = { done: {} };
  const completedEntry = entry(done);
  lessonSteps(done).forEach((_, i) => { completedEntry.done[i] = 1; });
  entry(started).done[0] = 1;
  entry(book).lastStep = 0;
  const cards = () => Array.from(html.matchAll(/href="#\/materi\/([^"]+)" data-progress="([^"]+)"/g), match => match.slice(1));
  try {
    location.hash = '#/materi/skd'; route();
    App.setMateriGroup('TIU');
    assert.ok(cards().length === 0, 'Buku sumber bukan topik ganda di katalog utama');
    assert.match(html, /data-canonical-topic="topik-TIU-deret"/);
    location.hash = skdTopicRoute('TIU', 'deret'); route();
    assert.ok(html.includes('1/6 langkah') || html.includes(lessonProgress(done).done + '/' + lessonProgress(done).total + ' langkah'));
    location.hash = '#/materi/pola-tiu'; route();
    const tableIds = new Set([done.id, started.id, fresh.id]);
    const tableCards = () => cards().filter(([id]) => tableIds.has(id));
    assert.deepEqual(tableCards(), [[fresh.id, 'new'], [done.id, 'done'], [started.id, 'started']]);
    assert.ok(cards().some(([id, status]) => id === book.id && status === 'started'));
    const patternCards = cards();
    assert.ok(patternCards.findIndex(([id]) => id === fresh.id) < patternCards.findIndex(([id]) => id === book.id));
  } finally {
    shell = originalShell;
    Object.assign(ui, originalUi);
    lessonStore = originalStore;
    location.hash = originalHash;
  }
})()
`, context, { filename: 'test-urutan-progres-materi' });

vm.runInContext(String.raw`
(() => {
  const topics = MATERI.filter(t => t.theme === 'Pola TIU' && !t.tiuExtension);
  const blueprint = progressTools.blueprint.TIU;
  assert.equal(topics.length, 16);
  assert.equal(topics.reduce((sum, t) => sum + t.patterns.length, 0), 116);
  const originalShell = shell;
  let html = '';
  shell = (_, markup) => { html = markup; };
  const skillCounts = {};
  const ids = new Set();
  const content = new Set();
  const authored = activeBank('SKD_TIU').filter(q => q.tiuPatternTryout && !q.tiuExtraGroup);
  assert.equal(authored.length, 116);
  const newIds = ['pola-tiu-suku-n','pola-tiu-hasil-bagi','pola-tiu-hasil-kali'];
  try {
    location.hash = '#/materi/skd'; route();
    for (const filter of ['ALL', 'TIU', 'TWK', 'TKP']) {
      App.setMateriGroup(filter);
      const headings = Array.from(html.matchAll(/<section class="mv-group"><h2>(TWK|TIU|TKP) · /g), match => match[1]);
      const order = headings.filter((group, index) => group !== headings[index - 1]);
      assert.deepEqual(order, filter === 'ALL' ? ['TWK', 'TIU', 'TKP'] : [filter]);
      for (const id of newIds) assert.equal(html.split('href="#/materi/' + id + '"').length - 1, 0, filter + ' · ' + id);
      if (['ALL','TIU'].includes(filter)) assert.match(html, /data-canonical-extra="topik-TIU-tambahan"/);
    }
    location.hash = skdExtraRoute('TIU'); route();
    assert.match(html, /TIU Tambahan/);
    assert.match(html, /#\/materi\/pola-tiu/);
    location.hash = '#/materi/pola-tiu'; route();
    assert.match(html, /Materi Pola TIU/);
    assert.match(html, /pola-tiu-Verbal[\s\S]+pola-tiu-Numerik[\s\S]+pola-tiu-Figural/);
    for (const topic of topics) {
      assert.ok(html.includes('#/materi/' + topic.id));
      assert.equal(topic.sections.length, topic.patterns.length);
      assert.equal(topic.questions.length, 5);
      const steps = lessonSteps(topic);
      assert.equal(steps.length, topic.patterns.length + 1);
      assert.equal(topic.reviewQuestions.length, 2 * topic.patterns.length);
      assert.equal(topic.planningQuestions.length, topic.patterns.length);
      assert.ok(planPoolTopics({ test: 'SKD' }).includes(topic));
      const forTryout = authored.filter(q => q.materiId === topic.id);
      const pool = [...topic.questions, ...topic.reviewQuestions, ...topic.planningQuestions, ...forTryout];
      assert.equal(forTryout.length, topic.patterns.length);
      assert.deepEqual(planLessonPool(topic), topic.planningQuestions.concat((topic.coverageStudy || []).flatMap(st => st.quiz)));
      assert.deepEqual(new Set(topic.planningQuestions.map(q => q.fam)), new Set(forTryout.map(q => q.fam)));
      for (const [i, step] of topic.patterns.entries()) {
        const count = step.example.sequenceTable || newIds.includes(topic.id) ? 6 : 2;
        assert.equal(lessonPlan(topic)[i + 1].length, count);
        assert.equal(step.quiz.length, count);
        pool.push(step.example, ...step.quiz);
        const example = step.example;
        for (const q of step.quiz) {
          const hint = studyHintFor(q, 'TIU');
          assert.equal(hint.kind, example.fam);
          assert.ok(hint.steps.length >= 2);
          assert.notDeepEqual([hint.example, hint.figure, hint.sequenceTable], [q.q, q.svg, q.sequenceTable]);
          assert.notDeepEqual([hint.example, hint.figure, hint.sequenceTable], [example.q, example.svg, example.sequenceTable]);
          if (topic.patternGroup === 'Figural') {
            assert.ok(q.svg && hint.figure && q.options.every(o => o.startsWith('IMG:')));
            assert.match(questionHint(q, 'TIU', false, '', false, step), /data-figural-diagram/);
          }
        }
      }
      for (const q of pool) {
        if (newIds.includes(topic.id)) {
          assert.equal(q.solutionSteps.length, 3);
          assert.ok(q.explanation.includes('Cara cepat') && q.explanation.includes('Rumus') && q.explanation.includes('Logika'));
          if (q.sequenceTable) {
            const [[a,u],[b,v]] = q.sequenceTable;
            const [n] = q.sequenceTable.find(([,x]) => x === null);
            let expected = u + (n-a)*(v-u)/(b-a);
            if (q.fam.endsWith('pengali')) {
              expected = u;
              for(let k=a+1;k<=n;k++) expected *= k;
            }
            assert.equal(q.options[q.ans], expected.toLocaleString('id-ID'), q.id);
            const layout = q.horizontal ? 'tiu-index-table' : 'tiu-sequence-table';
            assert.ok(escQ(q).includes(layout) && questionHint(q,'TIU').includes(layout));
          } else if (q.options.some(s => s.includes('='))) {
            const valid = q.options.map(s => {
              const [a,b,c,d] = s.match(/[0-9]+/g).map(Number);
              return s.includes(':') ? a*d === b*c : a*b === c*d;
            });
            assert.equal(valid.filter(Boolean).length,1,q.id);
            assert.ok(valid[q.ans],q.id);
          }
        }
        const skill = kisi2026.skill(q, 'SKD_TIU');
        assert.ok(skill && Object.hasOwn(blueprint, skill), q.id);
        skillCounts[skill] = (skillCounts[skill] || 0) + 1;
        assert.ok(questions.valid(q) && q.explanation && q.options.length === 5 && new Set(q.options).size === 5, q.id);
        assert.ok(!ids.has(q.id) && !content.has(questions.key(q)), q.id);
        ids.add(q.id); content.add(questions.key(q));
      }
    }
    assert.equal(Object.keys(skillCounts).length, 10);
    const prepared = packsFor('SKD_FULL').map(preparePack);
    const inTryouts = new Set(prepared.flatMap(p => p.questions.filter(q => q.tiuPatternTryout).map(q => q.id)));
    assert.ok(authored.every(q => inTryouts.has(q.id)), 'seluruh varian pola TIU masuk ke tryout lengkap');
    for (const pack of prepared) {
      assert.equal(pack.questions.length, 110, pack.key);
      for (const [category, count] of Object.entries(FULL_MIX)) {
        assert.equal(pack.questions.filter(q => q.category === category).length, count, pack.key);
      }
    }
    location.hash = '#/materi/ebook'; route();
    for (const topic of topics) assert.ok(html.includes('#/materi/' + topic.id));
    assert.match(html, /id="akurat-TIU"[\s\S]+Pola TIU · Verbal[\s\S]+Pola TIU · Numerik[\s\S]+Pola TIU · Figural/);
    const ceritaLanjutan = topics.find(t => t.id === 'pola-tiu-cerita-lanjutan');
    const logikaLanjutan = topics.find(t => t.id === 'pola-tiu-logika-lanjutan');
    assert.equal(ceritaLanjutan.patterns.length, 8);
    assert.equal(logikaLanjutan.patterns.length, 5);
    assert.ok(logikaLanjutan.patterns.some(p => kisi2026.skill(p.example, 'SKD_TIU') === 'analitis'));
    for (const [slug, topic] of [['verbal', logikaLanjutan], ['numerik', ceritaLanjutan]]) {
      renderMateriDetail(MATERI.find(t => t.id === 'ebook-2026-tiu-' + slug));
      assert.ok(html.includes('#/materi/' + topic.id));
    }
    const expected = ['60', '24', '4', '23', '32', '11', '9', '36'];
    assert.deepEqual(ceritaLanjutan.patterns.map(p => p.example.options[p.example.ans]), expected);

    const book = topics.find(t => t.id === 'pola-tiu-berhitung');
    const first = book.patterns[0].example, balance = book.patterns.find(st => st.example.fam.endsWith('-dua-perkalian')).example;
    assert.equal(first.options[first.ans], '3');
    assert.equal(balance.options[balance.ans], '38');
    renderMateriDetail(book);
    assert.match(html, /#\/materi\/pola-tiu/);
    clearLessonDraft();
    App.lessonOpen(book.id, 0);
    while (lessonBookPage(lesson) < lessonBookPages(lesson).length - 1) App.lessonBookMove(1);
    App.lessonStartQuiz();
    assert.equal(lesson.i, 1);
    App.lessonStartQuiz();
    assert.match(document.querySelector('#lesson').innerHTML, /Soal 1 dari 2/);
    App.lessonPick(lesson.queue[0].ans); App.lessonCheck(); App.lessonNext();
    const remaining = lesson.queue[0].id;
    assert.match(document.querySelector('#lesson').innerHTML, /Soal 2 dari 2/);
    App.lessonOpen(book.id, 1);
    assert.equal(lesson.phase, 'quiz');
    assert.equal(lesson.queue[0].id, remaining);
    assert.equal(lesson.answered, 1);
    App.lessonPick(lesson.queue[0].ans); App.lessonCheck(); App.lessonNext();
    assert.equal(lesson.correct, 2);
    assert.ok(lessonDone(book)[1]);
    const previous = book.patterns[0].quiz[0];
    const entry = { id: previous.id, due: Date.now() };
    const firstReview = reviewAlternate(entry);
    assert.ok(firstReview?.reviewOnly && firstReview.fam === previous.fam);
    assert.ok(unseenInSession([firstReview], true)[0]);
    markSeen(firstReview);
    const secondReview = reviewAlternate(entry);
    assert.ok(secondReview?.reviewOnly && secondReview.fam === previous.fam && secondReview.id !== firstReview.id);
    for (let i = 2; i < lessonSteps(book).length; i++) {
      App.lessonAdvance(i);
      App.lessonStartQuiz();
      for (let j = 0; j < 2; j++) {
        App.lessonPick(lesson.queue[0].ans);
        App.lessonCheck();
        App.lessonNext();
      }
    }
    assert.equal(lessonProgress(book).pct, 100);
    App.lessonFinalFromDone();
    assert.equal(exam.qs.length, 5);
    assert.ok(exam.qs.every(q => book.questions.some(test => test.id === q.id)));
    const deret = topics.find(t => t.id === 'pola-tiu-deret');
    const tablePatterns = deret.patterns.filter(st => st.example.sequenceTable);
    assert.equal(tablePatterns.length, 8);
    assert.equal(tablePatterns.flatMap(st => st.quiz).length, 48);
    assert.equal(deret.questions.length, 5);
    const table = /<table class="tiu-sequence-table"[\s\S]+Suku ke-[\s\S]+Nilai/;
    for (const st of tablePatterns) {
      const { example, quiz } = st;
      assert.match(escQ(example), table);
      for (const q of quiz) {
        assert.equal(q.sequenceTable.flat().filter(cell => cell === null).length, 1);
        assert.notDeepEqual(q.sequenceTable, q.studyHint.sequenceTable);
        assert.match(questionHint(q, 'TIU'), table);
      }
    }
    const firstTable = tablePatterns[0];
    const firstStep = deret.patterns.indexOf(firstTable) + 1;
    assert.match(lessonChapterContent(deret, referenceLessonSteps(deret)[firstStep - 1]), table);
    assert.notEqual(questions.key(firstTable.example),
      questions.key({ ...firstTable.example, sequenceTable: [[1, 5], [3, null]] }));
    lessonMarkDone(deret, 0);
    lesson = null;
    App.lessonOpen(deret.id, firstStep);
    assert.match(document.querySelector('#lesson').innerHTML, table);
    App.lessonStartQuiz();
    assert.equal(lesson.queue.length, 6);
    assert.match(document.querySelector('#lesson').innerHTML, /Soal 1 dari 6/);
    const q = lesson.queue[0];
    App.lessonPick(q.ans);
    App.lessonCheck();
    assert.match(document.querySelector('#lesson').innerHTML, /Pembahasan/);
    assert.ok(document.querySelector('#lesson').innerHTML.includes(questionText(q, q.explanation)));
    App.lessonNext();
    App.lessonOpen(deret.id, firstStep);
    assert.equal(lesson.queue.length, 5);
    assert.match(document.querySelector('#lesson').innerHTML, /Soal 2 dari 6/);
  } finally {
    shell = originalShell;
    lesson = null;
    exam = null;
    clearLessonDraft();
    clearExamDraft('__ALL__');
  }
})()
`, context, { filename: 'test-pola-tiu' });
console.log('Pola TIU: 16 buku, 116 pola, tabel suku ke-n, kesetaraan hasil bagi dan hasil kali. Contoh, Hint, pembahasan, dan draf latihan lolos.');

vm.runInContext(String.raw`
(() => {
  const previous = { cfg: planCfg, q: planQ, exam, weak: weakMateri };
  const at = Date.now();
  planCfg = planSanitize({ test: 'SKD', days: 30, at });
  planQ = null;
  weakMateri = {};
  try {
    const locked = planBuild(planCfg)[1];
    assert.equal(locked.ready, false);
    assert.equal(planPackByKey(locked.drillKey), null);

    const diagnostic = planPackByKey(planChkKey(planCfg, 1));
    assert.equal(new Set(diagnostic.questions.map(q => q.category)).size, 3);
    const newTiu = diagnostic.questions.filter(q => q.tiuPatternTryout);
    assert.deepEqual(new Set(newTiu.map(tiuType)), new Set(Object.keys(TIU_MIX)));
    exam = { pack: diagnostic, qs: diagnostic.questions, spent: diagnostic.questions.map(() => 0),
      answers: diagnostic.questions.map(q => q.category === 'TIU' ? null : q.ans) };
    const result = computeResult();
    planOnCheckpointFinish(exam, result, syncWeakMateriFromExam(result, exam));
    assert.equal(planCfg.phases[1].sectionScores.TIU.score, 0);
    const day = planBuild(planCfg)[1];
    assert.equal(day.focusGroup, 'TIU');
    assert.ok(day.topics.some(t => newTiu.some(q => q.materiId === t.id)));
    const dialog = planDlg('dlg-plan-day');
    dialog.showModal = () => { dialog.open = true; };
    App.planDay(day.no);
    assert.match(dialog.innerHTML, /Hari 2 · Fokus TIU/);
    assert.match(dialog.innerHTML, /Hasil tes Hari 1 · <b>TIU 0\/175/);
    dialog.remove();
    const drill = planPackByKey(day.drillKey);
    const topicKeys = new Set(day.topics.flatMap(planLessonPool).map(questions.key));
    assert.ok(drill.questions.length && drill.questions.length <= 15);
    assert.ok(drill.questions.every(q => q.category === 'TIU' && topicKeys.has(questions.key(q)) && isPlanningSkdQuestion(q)));
    assert.ok(drill.questions.some(q => q.tiuPatternPlanning && day.topics.some(t => t.id === q.materiId)));
    planTouchDay(day.no, { lockFocus: true });
    const savedTopics = day.topics.map(t => t.id);

    weakMateri = {};
    const tkp = planPoolTopics(planCfg).find(t => t.group === 'TKP');
    const tkpGap = { sectionScores: { TWK: { score: 75, max: 75 }, TIU: { score: 75, max: 75 }, TKP: { score: 18, max: 75 } },
      weakGroups: ['TKP'], weakIds: [tkp.id] };
    Object.assign(planCfg.phases[1], tkpGap, { dkIds: [] });
    planCfg.phases[5] = tkpGap;
    const days = planBuild(planCfg);
    assert.deepEqual(days[1].topics.map(t => t.id), savedTopics, 'hari yang sudah dimulai tetap pada materi semula');
    assert.equal(days[2].focusGroup, 'TKP', 'hasil tes terbaru mengubah fokus hari berikutnya');
    assert.equal(days[5].focusGroup, 'TKP');
    for (const d of days.filter(d => d.kind === 'learn' && d.ready)) {
      assert.ok(d.topics.length && d.topics.every(t => t.group === d.focusGroup), 'Hari ' + d.no);
      const qs = planPackByKey(d.drillKey).questions;
      const owns = new Set(d.topics.flatMap(planLessonPool).map(questions.key));
      assert.ok(qs.length && qs.every(q => q.category === d.focusGroup && owns.has(questions.key(q))), 'Latihan hari ' + d.no);
    }
    const unrelated = planQIndex().get('SKD-TIU-EB-69');
    assert.ok(!planLessonPool(MATERI.find(t => t.id === 'tiu-silogisme-kasus-v25')).some(q => q.id === unrelated.id));
    planCfg = planSanitize({ test: 'GABUNG', cat: 'AUDITOR', days: 7, at, phases: { 1: tkpGap } });
    const skdKey = combinedKey(planCfg, 1, 'SKD'), skbKey = combinedKey(planCfg, 1, 'SKB');
    results[skdKey] = results[skbKey] = {};
    try {
      const combined = planBuild(planCfg)[1];
      assert.equal(combined.focusGroup, 'TKP');
      assert.ok(planPackByKey(combined.drillKey).questions.every(q => q.category === 'TKP'));
    } finally {
      delete results[skdKey];
      delete results[skbKey];
    }
  } finally {
    planCfg = previous.cfg;
    planQ = previous.q;
    exam = previous.exam;
    weakMateri = previous.weak;
  }
})()
`, context, { filename: 'test-planning-fokus-harian' });
console.log('Planning memilih satu bagian per hari dan hanya mengambil soal dari materi hari tersebut.');

vm.runInContext(String.raw`
(() => {
  const previous = { cfg: planCfg, q: planQ, lessonStore, lesson, exam, weak: weakMateri, reviews, wrongMap, shell, hash: location.hash };
  const storageBefore = new Map([PLAN_KEY, PLANQ_KEY, LESSON_KEY, REVIEW_KEY, WEAK_MATERI_KEY, WRONG_KEY].map(k => [k, localStorage.getItem(k)]));
  planCfg = planSanitize({ test: 'SKD', days: 30, at: Date.now() });
  planQ = null;
  lessonStore = {};
  weakMateri = {};
  reviews = {};
  wrongMap = {};
  exam = null;
  lesson = null;
  shell = () => {};
  location.hash = '#/progres';
  const dialog = planDlg('dlg-plan-day');
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  clearLessonDraft();
  try {
    const topics = planPoolTopics(planCfg).filter(t => t.group === 'TWK' && coreLesson(t) && ebookCompanionForTopic(t));
    const t = topics.find(t => t.title.includes('Bahasa Indonesia')) || topics[0];
    const ebook = ebookCompanionForTopic(t);
    const other = topics.find(o => ebookCompanionForTopic(o).id !== ebook.id);
    const dayNo = 2;
    const ids = [t.id, other.id];
    planCfg.phases[1] = { at: planCfg.at, weakIds: ids, dkIds: ids, weakGroups: ['TWK'],
      sectionScores: { TWK: { score: 40, max: 150 }, TIU: { score: 170, max: 175 }, TKP: { score: 220, max: 225 } } };
    planCfg.focusDays[dayNo] = ids;
    planCfg.focusDetails[dayNo] = { recallIds: [], patternIds: [], regressionIds: [] };
    const day = () => planBuild(planCfg)[dayNo - 1];
    const card = () => dialog.innerHTML.split('data-topic="' + t.id + '"')[1].split('</details>')[0];
    const green = () => (card().match(/class="pl-activity is-done"/g) || []).length;
    const finishQuiz = () => {
      App.lessonStartQuiz();
      for (let n = 0; lesson.phase === 'quiz' && n < 40; n++) {
        App.lessonPick(lesson.queue[0].ans);
        App.lessonCheck();
        App.lessonNext();
      }
      assert.equal(lesson.phase, 'result');
    };

    // Materi sudah pernah selesai sebelum hari ini, tetapi ulasan hari 2 belum.
    for (let i = 0; i < stepCount(t); i++) lessonMarkDone(t, i);
    for (let i = 0; i < stepCount(ebook) - 1; i++) lessonMarkDone(ebook, i);
    App.planDay(dayNo);
    assert.equal((dialog.innerHTML.match(/<details class="pl-topic"/g) || []).length, 2);
    assert.match(card(), /^>/, 'dropdown tertutup awalnya');
    assert.match(card(), /Ulangi materi/);
    assert.match(card(), /Materi E-Book/);
    assert.equal(green(), 0);
    assert.doesNotMatch(dialog.innerHTML, /✓ Latihan selesai/);
    assert.equal(planDayProg(day()).pct, 0);

    // Membuka lalu menutup sebelum mengerjakan tidak menandai selesai.
    App.planStudyDay(dayNo, t.id);
    assert.equal(lesson.i, 1, 'review buku langsung membuka contoh dan latihan');
    App.lessonClose();
    assert.equal(dialog.open, true);
    assert.match(card(), /^ open>/, 'kembali ke topik yang tadi dibuka');
    assert.equal(green(), 0);
    assert.equal(planDayProg(day()).pct, 0);

    App.planStudyDay(dayNo, t.id);
    finishQuiz();
    App.lessonClose();
    assert.equal(planTopicReviewed(planCfg, dayNo, t.id), true);
    assert.equal(green(), 1, 'hanya materi utama yang berubah hijau');
    assert.match(card(), /1\/2 aktivitas selesai/);
    assert.equal(planDayProg(day()).pct, 33);

    // E-book berlanjut dari bagian belum tuntas, tidak menggandakan progress wajib.
    App.planStudyDay(dayNo, t.id, true);
    assert.equal(lesson.t.id, ebook.id);
    assert.equal(lesson.i, stepCount(ebook) - 1);
    assert.equal(lesson.planning.companionFor, t.id);
    finishQuiz();
    App.lessonClose();
    assert.equal(green(), 2);
    assert.match(dialog.innerHTML, /class="pl-topic is-done" data-topic="/);
    assert.match(card(), /Semua aktivitas selesai/);
    assert.equal(planDayProg(day()).pct, 33);
    assert.equal(planTopicReviewed(store.get(PLAN_KEY), dayNo, t.id), true);
    assert.equal(planTopicReviewed(planCfg, dayNo, other.id), false);
    dialog.close();
    App.planDay(dayNo);
    assert.match(card(), /^>/, 'setelah dibuka ulang dropdown kembali ringkas');
    assert.equal(green(), 2, 'status tetap tersimpan');

    // Bila E-Book selesai terlebih dahulu, materi utama tidak ikut hijau.
    delete planCfg.reviewed[dayNo + ':' + t.id];
    App.planDay(dayNo);
    assert.equal(green(), 1);
    assert.equal(planDayProg(day()).pct, 0);
    assert.match(card(), /class="pl-activity is-done"[^>]*onclick="App.planStudyDay\(2, [^)]*, true\)"/);
  } finally {
    planCfg = previous.cfg; planQ = previous.q;
    lessonStore = previous.lessonStore; lesson = previous.lesson; exam = previous.exam;
    weakMateri = previous.weak; reviews = previous.reviews; wrongMap = previous.wrongMap;
    shell = previous.shell; location.hash = previous.hash;
    for (const [k, v] of storageBefore) { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
    clearLessonDraft();
    dialog.remove();
  }
})()
`, context, { filename: 'test-planning-dropdown-harian' });
console.log('Planning Harian: dropdown, status latihan dan E-Book independen, kembali ke topik, dan progres tersimpan lolos.');


vm.runInContext(String.raw`
(() => {
  clearExamDraft('__ALL__');
  planCfg = null;
  planQ = null;
  lesson = null;
  seen.clear(); seenKeys.clear(); seenPatterns.clear();
  storeMeasure(null);
  assert.match(homeSkdTargetHTML(), /Target SKD 505/);
  assert.match(homeSkdTargetHTML(), /Ukur skor awal/);
  assert.match(measureCardHTML(), /TWK 140 · TIU 160 · TKP 205/);
  const originalShell = shell;
  try {
    let rendered = '';
    shell = (_, html) => { rendered = html; };
    renderTryout();
    assert.equal(rendered.split('class="ui-choice-card"').length - 1, 2);
    assert.ok(!rendered.includes('id="tryout-sessions"'));
    assert.ok(rendered.includes('href="#/skd"'));
    const skbPath = activeSkbBucket() ? '#/skb/' + activeSkbBucket() : '#/profil';
    assert.ok(rendered.includes('href="' + skbPath + '"'));
    renderHome();
    assert.equal(rendered.split('class="home-launcher-item"').length - 1, 4);
    assert.match(rendered, /class="home-launcher-item" href="#\/progres"/);
    assert.match(rendered, /Terakhir dibuka/);
    assert.ok(!rendered.includes('href="#/non-kisi"'));
    assert.deepEqual(NAV_MAIN.map(item => item[1]), ['Beranda', 'Materi', 'Tryout', 'Progres']);
    assert.match(rendered, /href="#\/planning">Ukur skor awal/);
    assert.deepEqual(progressRouteParts(['progres']), ['planning']);
    assert.deepEqual(progressRouteParts(['progres', 'peta', 'SKB']), ['mapping', 'SKB']);
    assert.deepEqual(progressRouteParts(['progres', 'statistik', 'SKD_FULL']), ['statistik', 'SKD_FULL']);
    assert.deepEqual(progressRouteParts(['profil', 'SKD_FULL']), ['statistik', 'SKD_FULL']);
    assert.ok(['planning', 'mapping', 'kelemahan', 'statistik'].every(view => isNavOn(view, 'progres')));
    assert.match(progressTabs('mapping'), /href="#\/progres\/peta\/SKD" aria-current="page"/);
    renderTryout();
    assert.match(rendered, /href="#\/hots"/);
    renderMateri();
    assert.match(rendered, /Rangkuman/);
    assert.match(rendered, /href="#\/non-kisi"/);
    renderMapping('SKD');
    assert.match(rendered, /id="study-map-status"/);
    assert.match(rendered, /Bank salah/);
    assert.match(rendered, /data-map-status="unseen"/);
    renderMapping('SKB');
    assert.ok(!rendered.includes('id="study-map-status"'));
    renderProgressStats();
    assert.match(rendered, /id="profile-progress"/);
    assert.ok(!rendered.includes('pf-skill-content'));
    assert.match(rendered, /href="#\/progres\/peta\/SKD\/TIU"/);
    renderProfil();
    assert.ok(!rendered.includes('id="profile-progress"'));
    renderPlanning();
    assert.match(rendered, /Siapkan tes/);
    assert.match(rendered, /Target latihan 505\/550/);
    assert.ok(!rendered.includes('aria-labelledby="home-daily-focus-title" inert'));
  } finally {
    shell = originalShell;
  }
  const oldNow = Date.now, dayOne = new Date(2026, 11, 12, 12).getTime();
  let now = dayOne;
  Date.now = () => now;
  try {
    for (const pack of packsFor('SKD_FULL').slice(0, 4)) preparePack(pack).questions.forEach(markSeen);
    const preview = prepareMeasureCycle(dayOne);
    assert.ok(preview.state, JSON.stringify(preview.missing));
    const persistedOnly = preview.state.forms[1][0];
    assert.ok(!seen.has(persistedOnly));
    store.set('cpns_seen_qids_v2', [...seen, persistedOnly]);
    const cycle = prepareMeasureCycle(dayOne);
    assert.ok(cycle.state, JSON.stringify(cycle.missing));
    const m = cycle.state, index = planQIndex();
    assert.deepEqual(Object.keys(m.forms), ['1', '15', '30']);
    const all = Object.values(m.forms).flat().map(id => index.get(id));
    assert.equal(new Set(all.map(questions.pattern)).size, 330);
    assert.ok(all.every(q => !seenBefore(q) && !seenPatterns.has(questions.pattern(q)) && isPlanningSkdQuestion(q) && !q.tiuPatternTryout));
    assert.ok(!all.some(q => questions.pattern(q) === questions.pattern(index.get(persistedOnly))));
    for (const ids of Object.values(m.forms)) {
      const pack = ids.map(id => index.get(id));
      const counts = {};
      for (const q of pack) {
        const category = counts[q.category] ||= {};
        const key = kisi2026.skill(q, 'SKD_' + q.category);
        category[key] = (category[key] || 0) + 1;
      }
      assert.deepEqual(counts, progressTools.blueprint);
      const tkp = pack.filter(q => q.category === 'TKP');
      for (const category of ['TWK', 'TIU', 'TKP']) assert.ok(pack.some(q => q.category === category && q.reserve2026));
      const sizeScore = tkp.reduce((sum, q) => sum + progressTools.optionShape(q).long, 0);
      assert.ok(sizeScore > 112 && sizeScore < 155, 'uji petunjuk panjang pilihan TKP: ' + sizeScore);
    }
    m.attempts[1] = { at: now, deadline: now + 6000000 };
    storeMeasure(m);
    for (const q of all) assert.ok(inMeasureBank(q) && !isActiveQuestion(q), q.id);
    const focusTopic = MATERI.find(t => t.id === 'pola-tiu-deret');
    const focusedDrill = planBuildWeightedDrill({ at: dayOne, test: 'SKD' }, { no: 2, focusGroup: 'TIU', topics: [focusTopic] });
    assert.equal(focusedDrill.length, Math.min(PLAN_DRILL_N, planLessonPool(focusTopic).length));
    assert.ok(focusedDrill.every(q => q.materiId === focusTopic.id && planLessonPool(focusTopic).includes(q) && !inMeasureBank(q)));
    const qs = m.forms[1].map(id => index.get(id));
    const key = measurePackKey(m, 1);
    location.hash = '#/planning';
    startExam({ key, group: 'UKUR_SKD', kind: 'FULL', mode: 'SKD', title: 'Pengukuran SKD Hari 1', questions: qs,
      measureDay: 1, measureAt: m.at, deadlineAt: m.attempts[1].deadline, minutes: 100 }, { strict: true });
    assert.equal(exam.remaining, 6000);
    assert.doesNotMatch(sideHtml(), /Kurang tepat|Skor 5:/);
    assert.ok(exam.novel.every(Boolean));
    exam.answers[0] = exam.qs[0].ans;
    paintQuestion();
    assert.doesNotMatch($('#x-q').innerHTML, /class="ui-hint"|Jawaban benar/);
    saveExamDraft();
    exam = null;
    now += 60000;
    assert.ok(restoreExamFromDraft({ silentHash: true, pauseIfTimed: true }));
    assert.equal(exam.remaining, 5940);
    assert.equal(exam.elapsed, 60);
    assert.equal(exam.paused, false);
    assert.equal(exam.answers[0], exam.qs[0].ans);
    now = m.attempts[1].deadline + 1000;
    assert.ok(refreshMeasureClock());
    assert.equal(exam.remaining, 0);
    const summary = computeResult();
    recordMeasuredResult(exam, summary);
    recordMeasuredResult(exam, { ...summary, total: 550 });
    assert.equal(measureState().results[1].score, 5);
    assert.equal(measureState().results[1].empty, 109);
    const measureRun = examHistory.find(h => h.id === exam.sessionId);
    assert.equal(measureRun.measureDay, 1);
    assert.equal(measureRun.timeExpired, true);
    assert.equal(skdCoverageRuns().filter(h => h.id === exam.sessionId).length, 1);
    assert.ok(!skdTryoutRuns().some(h => h.id === exam.sessionId));
    assert.equal(independentTryout(measureRun), false);
    assert.match(measureCardHTML(), /Rincian pola/);
    const syncedRun = Auth.testMerge({ [HISTORY_KEY]: [measureRun] }, {})[HISTORY_KEY][0];
    assert.equal(syncedRun.timeExpired, true);
    assert.equal(syncedRun.measureDay, 1);
    assert.deepEqual(syncedRun.patternResults, measureRun.patternResults);
    const config = planSanitize({ test: 'SKD', days: 30, at: dayOne });
    const measuredEvidence = planTryoutEvidence(config, planPoolTopics(config), [syncedRun]);
    const tracked = [...measuredEvidence.evidence.values()].flatMap(row => row.patterns);
    for (const [cat, n] of Object.entries(FULL_MIX)) {
      const rows = syncedRun.patternResults[cat];
      assert.equal(rows.length, n);
      assert.equal(rows.filter(row => row[2] === null).length, cat === 'TWK' ? n - 1 : n);
      const { history } = skdPatternHistory(cat, [syncedRun]);
      for (const [id, qid, score] of rows) {
        assert.equal(history.get(id).latest.get(qid), score);
        assert.ok(tracked.some(p => p.id === id), id);
      }
    }
    const priorHistory = examHistory;
    const day1 = measureState();
    try {
      for (const day of [15, 30]) {
        const next = measureState();
        const set = next.forms[day].map(id => index.get(id));
        const state = { ...exam, qs: set, answers: set.map(q => q.ans), sessionId: 'measurement-' + day,
          pack: { ...exam.pack, key: measurePackKey(next,day), measureDay: day } };
        const sum = Object.fromEntries(Object.entries(FULL_MIX).map(([cat,n]) => [cat, { score: n*5, max: n*5 }]));
        recordMeasuredResult(state, { ...summary, sum, max: 550, total: 550, empty: 0, correct: 110, bySub: {} });
        const record = examHistory.at(-1);
        assert.equal(record.measureDay, day);
        assert.equal(Object.values(record.patternResults).flat().length, 110);
        assert.ok(Object.values(record.patternResults).flat().every(row => row[2] === 5));
      }
      const swapped = { ...day1, results: {} };
      storeMeasure(swapped);
      const count = examHistory.length;
      recordMeasuredResult({ ...exam, sessionId: 'invalid', assisted: true }, summary);
      assert.equal(measureState().results[1].invalid, true);
      assert.equal(examHistory.length, count);
    } finally {
      examHistory = priorHistory;
      store.set(HISTORY_KEY, examHistory);
      storeMeasure({ ...day1, results: { 1: day1.results[1] } });
    }
    const mk = progressTools.measureKey, rk = progressTools.reviewKey;
    const restored = Auth.testMerge({ [mk]: measureState() }, {});
    assert.equal(restored[mk].results[1].score, 5);
    const firstAttempt = restored[mk].attempts[1];
    const outdated = { ...measureState(), results: {}, attempts: {} };
    const merged = Auth.testMerge({ [mk]: outdated }, restored);
    assert.deepEqual(merged[mk].attempts[1], firstAttempt);
    assert.equal(merged[mk].results[1].score, 5);
    assert.equal(Auth.testMerge({ [mk]: { ...outdated, forms: {} } }, restored)[mk].results[1].score, 5);
    assert.equal(Auth.testMerge({ [mk]: { ...outdated, at: now } }, restored)[mk].at, now);
    assert.ok(!Auth.testMerge(restored, { cpns_daily_log_reset_at: now })[mk]);
    const originalJalur = studyJalur;
    try {
      studyJalur = 'KHUSUS';
      openResult();
      assert.match($('#dlg-result').innerHTML, /SKD 505\/550/);
      assert.match($('#dlg-result').innerHTML, /Kembali ke Planning/);
      studyJalur = 'OLAHRAGA';
      openResult();
      assert.match($('#dlg-result').innerHTML, /mengikuti nilai terendah pelamar/);
      assert.doesNotMatch($('#dlg-result').innerHTML, /Memenuhi ambang jalur/);
    } finally {
      studyJalur = originalJalur;
    }
    assert.match(measureCardHTML(), /Hari 15|5\/550/);
    const score = (score, TWK, TIU, TKP) => ({ score, max: 550, parts: { TWK, TIU, TKP } });
    const initial = { edition: progressTools.edition, results: { 1: score(470, 135, 130, 205) } };
    assert.match(measureTargetHTML(initial), /Kurang 35 poin/);
    assert.match(measureTargetHTML(initial), /Lihat topik TIU/);
    initial.results[15] = score(511, 145, 155, 211);
    assert.match(measureTargetHTML(initial), /Uji lagi pada paket berikutnya/);
    assert.doesNotMatch(measureTargetHTML(initial), /Lihat topik/);
    initial.results[30] = { invalid: true };
    assert.match(measureTargetHTML(initial), /Skor hari 15/);
    initial.results[30] = score(505, 140, 160, 205);
    assert.match(measureTargetHTML(initial), /Dua tes pengukuran terakhir mencapai target/);
    initial.results[30] = score(495, 135, 160, 200);
    assert.match(measureTargetHTML(initial), /Kurang 10 poin/);
    assert.doesNotMatch(measureTargetHTML({ ...initial, edition: 'lama' }), /Skor hari/);
    assert.equal(progressTools.calendarDay(dayOne, progressTools.dateOffset(dayOne, 14)), 15);
    const log = progressTools.mergeDaily([{ id: 'one', at: now, title: 'Kuis', kind: 'kuis', score: 4, max: 5 }], [
      { id: 'one', at: now, title: 'Kuis', kind: 'kuis', score: 4, max: 5 }
    ]);
    assert.equal(log.length, 1);
    assert.equal(log[0].score, 4);
    store.set(progressTools.logKey, log);
    recordDailyExam(exam, summary);
    assert.equal(store.get(progressTools.logKey, []).find(e => e.kind === 'ukur').score, 5);
    const source = index.get('SKD-TIU-EB-417');
    const review = scheduleSkillReview(source, 'baca', 0, now);
    assert.equal(dueForReview(review, now), false);
    now = review.due;
    assert.ok(dueForReview(review, now));
    const other = reviewAlternate(review);
    assert.ok(other && other.id !== source.id && !inMeasureBank(other));
    assert.equal(studyHintFor(other, 'TIU').kind, 'order-gap');
    recordSkillReviewResult({ pack: { skillReview: review.id, reviewDue: review.due }, novel: [true] }, { answered: 1, total: 5, max: 5 }, now);
    const stageTwo = skillReviews()[review.id];
    assert.equal(stageTwo.stage, 1);
    const fromPhone = { [rk]: { [review.id]: review } };
    const fromLaptop = { [rk]: { [review.id]: stageTwo } };
    for (const combined of [Auth.testMerge(fromPhone,fromLaptop), Auth.testMerge(fromLaptop,fromPhone)]) {
      assert.equal(combined[rk][review.id].stage, 1);
      assert.equal(combined[rk][review.id].due, stageTwo.due);
    }
    assert.equal(progressTools.calendarDay(now, stageTwo.due), 8);
    recordSkillReviewResult({ pack: { skillReview: review.id, reviewDue: review.due }, novel: [true] }, { answered: 1, total: 5, max: 5 }, now);
    assert.equal(skillReviews()[review.id].stage, 1);
  } finally {
    Date.now = oldNow;
    clearExamDraft('__ALL__');
    exam = null;
    storeMeasure(null);
  }
})()
`, context, { filename: 'test-progress-30-days' });
console.log('Tes pengukuran, batas waktu, laporan harian, dan uji ulang lolos pemeriksaan.');

vm.runInContext(String.raw`
(() => {
  const { sets } = CPNSTrikTiu;
  const all = sets.flatMap(set => set.questions);
  assert.equal(sets.length, 53);
  assert.equal(all.length, 888);
  const deret = sets.find(set => set.id === 'pola-deret');
  assert.equal(deret.questions.filter(q => q.sequenceTable).length, 48);
  assert.equal(new Set(all.map(questions.key)).size, all.length);
  assert.equal(new Set(sets.map(set => set.group)).size, 9);
  assert.ok(sets.every(set => set.trickSummary && set.guide && set.guide.rumus && set.guide.trikInti && set.guide.contoh?.ways?.length === 3));
  assert.ok(all.every(q => questions.valid(q) && q.trikWays.length === 3 && q.trikWays.every(steps => steps.length >= 2)));
  const getSet = id => sets.find(set => set.id === id);
  for (const slug of ['deret', 'silogisme', 'induktif', 'analitis', 'serial', 'analogi', 'matriks']) {
    const set = getSet('pola-' + slug);
    assert.ok(set.questions.length >= 10);
    assert.ok(set.questions.every(q => q.q !== set.guide.contoh.q || q.svg !== set.guide.contoh.svg));
  }
  const setAnswers = (id, from) => getSet(id).questions.slice(from).map(q => q.options[q.ans]);
  assert.deepEqual(setAnswers('kecepatan-papasan-pp', 16), ['45', '90', '72', '45']);
  assert.deepEqual(setAnswers('kerja-bersama-bocor', 16), ['Bak tidak akan penuh', 'Bak tidak akan penuh']);
  assert.deepEqual(setAnswers('perbandingan-p-q-cepat', 16), [
    'Hubungan P dan Q tidak dapat ditentukan', 'Hubungan P dan Q tidak dapat ditentukan', 'P < R < Q', 'Q < P = R'
  ]);
  for (const q of getSet('pecahan-bertingkat').questions) {
    assert.equal(questionText(q).split('role="math"').length - 1, 2);
    assert.doesNotMatch(questionText(q), /[⟦⟧]/);
  }
  const neto = getSet('bunga-untung-bruto').questions.filter(q => q.q.startsWith('Sekarung'));
  assert.ok(neto.every(q => !/\.\d{11,}/.test(q.trikWays.flat().join(' '))));
  assert.match(neto[0].trikWays[0][1], /40 − 0,8 = 39,2 kg/);
  const originalShell = shell, originalResult = openResult;
  const suffix = '#/materi/trik-tiu';
  let markup = '';
  shell = (_, html) => { markup = html; };
  const ensureEl = id => {
    const existing = $(id);
    if (existing) return { el: existing, created: false };
    const el = document.createElement('div');
    el.id = id.slice(1);
    document.body.appendChild(el);
    return { el, created: true };
  };
  const appMock = ensureEl('#app');
  const boxMock = ensureEl('#x-q');
  const scoresMock = ensureEl('#x-scores');
  const subMock = ensureEl('#x-sub');
  const box = boxMock.el;
  try {
    App.setMateriGroup('TRIK TIU');
    assert.equal(location.hash, suffix);
    route();
    assert.match(markup, /<option selected value="TRIK TIU">TRIK TIU<\/option>/);
    assert.match(markup, /888 soal verbal, numerik, dan figural/);
    assert.equal((markup.match(/App\.startTrik\('TRIK_TIU',/g) || []).length, 53);
    assert.match(markup, /App\.openStart\('SKD_ULTRA_TIU-1'\)[^>]*>Tryout TIU 35 soal/);
    const timed = findPack('SKD_ULTRA_TIU-1');
    assert.equal(timed.minutes, 35);
    assert.equal(timed.questions.length, 35);
    assert.deepEqual(new Set(timed.questions.map(tiuType)), new Set(['Verbal', 'Numerik', 'Figural']));
    App.startTrik('TRIK_TIU', 'coret-tiga');
    assert.equal(exam.qs.length, 16);
    assert.equal(exam.pack.returnHash, suffix);
    assert.equal(exam.instant, true);
    paintQuestion();
    paintScores();
    assert.match(scoresMock.el.innerHTML, /Benar[\s\S]*0[\s\S]*Salah[\s\S]*0/);
    assert.doesNotMatch(box.innerHTML, /Cara Cepat|Pakai Rumus|Pakai Logika|>Hint</);
    const first = exam.qs[0];
    const wrong = (first.ans + 1) % 5;
    App.pick(wrong);
    paintScores();
    assert.match(scoresMock.el.innerHTML, /Salah[\s\S]*1/);
    assert.equal(exam.answers[0], wrong);
    assert.match(box.innerHTML, /Kurang tepat[\s\S]+Cara Cepat[\s\S]+Pakai Rumus[\s\S]+Pakai Logika/);
    assert.doesNotMatch(box.innerHTML, /<details[^>]*trik-metode|<summary>/, 'tiga metode langsung terbuka tanpa tombol');
    const coretSet = sets.find(s => s.id === 'coret-tiga');
    assert.equal(trikSetStats('TRIK_TIU', coretSet).done, 1);
    assert.equal(trikSetStats('TRIK_TIU', coretSet).wrong, 1);
    App.clearAnswer();
    App.pick(first.ans);
    assert.equal(exam.answers[0], wrong, 'pilihan pertama terkunci setelah pembahasan terbuka');
    saveExamDraft();
    exam = null;
    assert.ok(restoreExamFromDraft({ silentHash: true }));
    assert.equal(exam.answers[0], wrong);
    paintQuestion();
    assert.match(box.innerHTML, /Pakai Logika/);
    exam.idx = 1;
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /Cara Cepat|Pakai Rumus|Pakai Logika|>Hint</);
    App.pick(exam.qs[1].ans);
    assert.match(box.innerHTML, /Jawaban benar[\s\S]+Pakai Logika/);
    assert.equal(trikSetStats('TRIK_TIU', coretSet).done, 2);
    assert.equal(trikSetStats('TRIK_TIU', coretSet).correct, 1);
    assert.equal(trikSetStats('TRIK_TIU', coretSet).wrong, 1);
    openResult = () => {};
    finishExam();
    assert.equal(results['TRIK_TIU-coret-tiga'].last.score, 5);
    assert.equal(results['TRIK_TIU-coret-tiga'].last.max, 80);
    exam.idx = 2;
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /Cara Cepat|Pakai Rumus|Pakai Logika|is-correct/);

    // Verifikasi tampilan progres, kelemahan, ulangi semua & ulangi per materi
    exam = null;
    App.setMateriGroup('TRIK TIU');
    route();
    assert.match(markup, /2\/16<\/b>\s*soal dikerjakan/);
    assert.match(markup, /App\.startTrikWrong\('TRIK_TIU','coret-tiga'\)/);
    assert.match(markup, /App\.startTrikAllWrong\('TRIK_TIU'\)/);
    App.setTrikFilter('WEAK');
    route();
    assert.equal((markup.match(/App\.startTrik\('TRIK_TIU',/g) || []).length, 1);
    App.setTrikFilter('ALL');
    App.startTrikAllWrong('TRIK_TIU');
    assert.equal(exam.qs.length, 1);
    assert.equal(exam.qs[0].id, first.id);
    exam = null;
    App.startTrikWrong('TRIK_TIU', 'coret-tiga');
    assert.equal(exam.qs.length, 1);
    assert.equal(exam.qs[0].id, first.id);
    assert.equal(exam.pack.isTrikWrongRetry, true);
    App.pick(exam.qs[0].ans);
    finishExam();
    assert.equal(trikSetStats('TRIK_TIU', coretSet).wrong, 0);
    assert.equal(trikSetStats('TRIK_TIU', coretSet).correct, 2);
    assert.equal(results['TRIK_TIU-coret-tiga'].last.score, 5, 'ulangi soal salah tidak menimpa skor sesi penuh');

    // Verifikasi modal keluar & panduan materi terbuka
    App.startTrik('TRIK_TIU', 'akar-kuadrat-ribuan');
    const leaveDlg = planDlg('dlg-leave-exam');
    leaveDlg.showModal = () => { leaveDlg.open = true; };
    App.leaveExam();
    assert.match(leaveDlg.innerHTML, /ui-leave-actions/);
    assert.doesNotMatch(leaveDlg.innerHTML, /act-stack/);
    assert.match(leaveDlg.innerHTML, /Simpan &amp; Keluar \(Lanjut Nanti\)/);
    leaveDlg.remove();

    const guideDlg = planDlg('dlg-trik-guide');
    guideDlg.showModal = () => { guideDlg.open = true; };
    App.openTrikGuide('TRIK_TIU', 'akar-kuadrat-ribuan');
    assert.match(guideDlg.innerHTML, /Rumus &amp; Pola Kunci[\s\S]+Cara Cepat[\s\S]+Pakai Rumus[\s\S]+Pakai Logika/);
    assert.doesNotMatch(guideDlg.innerHTML, /<details[^>]*trik-metode|<summary>/);
    App.openTrikAllGuides('TRIK_TIU');
    assert.match(guideDlg.innerHTML, /Buku Rumus &amp; Trik Cepat[\s\S]+Trik cepat akar kuadrat/);
    App.openTrikGuide('TRIK_TIU', 'pola-matriks');
    assert.match(guideDlg.innerHTML, /<figure class="q-svg[^>]*><svg/);
    assert.match(guideDlg.innerHTML, /Jawaban: <img src="data:image\/svg/);
    App.startTrik('TRIK_TIU', 'pola-matriks');
    paintQuestion();
    assert.match(box.innerHTML, /<svg/);
    assert.equal((box.innerHTML.match(/<img src="data:image\/svg/g) || []).length, 5);
    App.pick(exam.qs[0].ans);
    assert.match(box.innerHTML, /Jawaban benar[\s\S]+Cara Cepat[\s\S]+Pakai Rumus[\s\S]+Pakai Logika/);
    guideDlg.remove();

    const twk = CPNSTrikTwk.sets;
    const twkQuestions = twk.flatMap(set => set.questions);
    assert.equal(twk.length, 18);
    assert.ok(twk.every(set => set.questions.length === 12));
    assert.equal(new Set(twk.map(set => set.group)).size, 5);
    assert.equal(new Set(twkQuestions.map(q => q.id)).size, 216);
    assert.equal(new Set(twkQuestions.map(questions.key)).size, 216);
    const indexed = planQIndex();
    assert.ok(twkQuestions.every(q => indexed.get(q.id) === q && q.category === 'TWK' && questions.valid(q)
      && q.scores[q.ans] === 5 && q.scores.filter(score => score === 5).length === 1
      && new Set(q.trikWays.flat()).size === 3 && q.trikWays.every(steps => steps.length && steps.every(step => step.trim()))));

    exam = null;
    App.setMateriGroup('TRIK TWK');
    assert.equal(location.hash, '#/materi/trik-twk');
    route();
    assert.match(markup, /216 soal TWK/);
    assert.equal((markup.match(/App\.startTrik\('TRIK_TWK',/g) || []).length, 18);
    assert.match(markup, /Empat Konsensus Kebangsaan[\s\S]+Bahasa Indonesia/);
    assert.doesNotMatch(markup, /App\.startTrik\('TRIK_TIU',/);
    assert.match(markup, /Progres &amp; Kelemahan TRIK TWK[\s\S]+App\.openTrikGuide\('TRIK_TWK','hafalan-uud'\)[\s\S]+Peta Hafalan UUD 1945/);

    const twkGuideDlg = planDlg('dlg-trik-guide');
    twkGuideDlg.showModal = () => { twkGuideDlg.open = true; };
    App.openTrikGuide('TRIK_TWK', 'hafalan-uud');
    assert.equal((twkGuideDlg.innerHTML.match(/<details/g) || []).length, 4);
    assert.match(twkGuideDlg.innerHTML, /Pasal 24A ayat \(1\)[\s\S]+Pasal 27 ayat \(1\)[\s\S]+Pasal 30 ayat \(1\)/);
    assert.ok(twkGuideDlg.innerHTML.includes('s.mkri.id'));
    assert.ok(twkGuideDlg.innerHTML.includes("App.startTrik('TRIK_TWK','hafalan-uud')"));
    twkGuideDlg.remove();

    const twkSet = twk.find(set => set.id === 'lembaga-negara');
    App.startTrik('TRIK_TWK', twkSet.id);
    const twkKey = exam.pack.key;
    assert.equal(exam.qs.length, 12);
    assert.equal(exam.pack.returnHash, '#/materi/trik-twk');
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /trik-ways-grid|>Hint</);
    const firstTwk = exam.qs[0];
    const firstChoice = (firstTwk.ans + 1) % 5;
    App.pick(firstChoice);
    assert.match(box.innerHTML, /Kurang tepat[\s\S]+Cara Cepat[\s\S]+Dasar Jawaban[\s\S]+Pakai Logika/);
    assert.doesNotMatch(box.innerHTML, /Pakai Rumus|>Rumus</);
    App.pick(firstTwk.ans);
    assert.equal(exam.answers[0], firstChoice);

    saveExamDraft();
    exam = null;
    assert.ok(restoreExamFromDraft({ silentHash: true, packKey: twkKey }));
    assert.equal(exam.qs[0].id, firstTwk.id);
    assert.equal(exam.answers[0], firstChoice);
    paintQuestion();
    assert.match(box.innerHTML, /Dasar Jawaban/);
    exam.idx = 1;
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /trik-ways-grid|>Hint</);
    App.pick(exam.qs[1].ans);
    assert.match(box.innerHTML, /Jawaban benar[\s\S]+Pakai Logika/);
    finishExam();
    assert.equal(results[twkKey].last.score, 5);
    assert.equal(results[twkKey].last.max, 60);
    exam.idx = 2;
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /trik-ways-grid|is-correct/);

    exam = null;
    App.setMateriGroup('TRIK TWK');
    route();
    assert.match(markup, /2\/216 soal dikerjakan/);
    App.startTrikAllWrong('TRIK_TWK');
    assert.equal(exam.qs.length, 1);
    assert.equal(exam.qs[0].id, firstTwk.id);
    App.pick(exam.qs[0].ans);
    finishExam();
    assert.equal(trikThemeStats('TRIK_TWK').wrongQ, 0);
    assert.equal(trikThemeStats('TRIK_TWK').correctQ, 2);
    assert.equal(results[twkKey].last.score, 5);

    App.startTrik('TRIK_TWK', 'hafalan-uud');
    assert.equal(exam.qs.length, 12);
    assert.ok(exam.qs.every(q => q.fam === 'trik-twk-hafalan-uud'));
    paintQuestion();
    assert.doesNotMatch(box.innerHTML, /trik-ways-grid/);
    App.pick(exam.qs[0].ans);
    assert.match(box.innerHTML, /Jawaban benar[\s\S]+Cara Cepat[\s\S]+Dasar Jawaban[\s\S]+Pakai Logika/);
    assert.equal(trikSetStats('TRIK_TWK', twk.find(set => set.id === 'hafalan-uud')).correct, 1);
  } finally {
    if (appMock.created) appMock.el.remove();
    if (boxMock.created) boxMock.el.remove();
    if (scoresMock.created) scoresMock.el.remove();
    if (subMock.created) subMock.el.remove();
    openResult = originalResult;
    shell = originalShell;
    trikProgress = {};
    store.del(TRIK_PROGRESS_KEY);
    ui.trikFilter = 'ALL';
    clearExamDraft('__ALL__');
    exam = null;
  }
})()
`, context, { filename: 'test-trik-tiu' });
console.log('TRIK TIU: 53 materi (888 soal), panduan figural, tiga cara pembahasan, progres, dan ulangi soal salah lolos.');

console.log('TRIK TWK: 216 soal, peta hafalan UUD, pembahasan setelah memilih, progres, dan ulang soal salah lolos.');

vm.runInContext(`
(() => {
  for (const key of [AUDITOR_CASE_PACK_KEY, 'SKB_PSI_AUDITOR-6']) {
    location.hash = '#/skb/SKB_AUDITOR';
    const pack = findPack(key);
    startExam(pack, { strict: true });
    assert.equal(exam.qs.length, 40);
    assert.equal(exam.remaining, pack.minutes * 60);
    for (const [i, q] of exam.qs.entries()) {
      assert.equal(q.options[q.ans].replace(/^[A-E][.] /, ''), pack.questions[i].options[pack.questions[i].ans]);
      exam.answers[i] = i === 0 ? null : q.ans;
    }
    assert.equal(computeResult().total, 195);
    openResult();
    const result = $('#dlg-result').innerHTML;
    if (pack.psiAuditor) {
      assert.match(result, /Hasil Latihan Psikotes GOCPNS/);
      assert.match(result, /Ambang 61 berlaku untuk nilai resmi/);
    } else {
      assert.match(result, /Nilai per kompetensi/);
      assert.match(result, /15\\/20/);
      for (const q of exam.qs) assert.ok(result.includes(q.sub));
      assert.ok(result.includes(materiLink(materiForQuestion(exam.qs[0]), exam.qs[0])));
    }
    clearExamDraft('__ALL__');
    exam = null;
  }
})()
`, context, { filename: 'test-auditor-results' });
console.log('Auditor BPKP · hasil 10 topik CAT, 5 paket psikotes, acak opsi dan tautan bab lulus.');

vm.runInContext(String.raw`
(() => {
  const dateNow = Date.now;
  let now = dateNow();
  Date.now = () => now;
  try {
    const pack = findPack(AUDITOR_MEASURE_KEY);
    assert.equal(pack.questions.length, 100);
    assert.equal(pack.minutes, 90);
    assert.equal(new Set(pack.questions.map(questions.pattern)).size, 100);
    assert.equal(new Set(pack.questions.map(q => kisi2026.skill(q, 'SKB_AUDITOR'))).size, 9);
    assert.ok(pack.questions.every(q => questions.valid(q) && !isActiveQuestion(q)));
    location.hash = '#/skb/SKB_AUDITOR';
    startExam(pack);
    assert.ok(exam.strict && !exam.instant && exam.novel.every(Boolean));
    assert.equal(exam.remaining, 5400);
    assert.equal(exam.elapsed, 0);
    paintQuestion();
    assert.doesNotMatch($('#x-q').innerHTML, /class="ui-hint"|Jawaban benar/);
    assert.match($('#x-q').innerHTML, /Lapor soal/);
    assert.equal(auditorMeasurePack(), null);
    saveExamDraft();
    exam = null;
    now += 60000;
    assert.ok(restoreExamFromDraft({ packKey: AUDITOR_MEASURE_KEY, silentHash: true, pauseIfTimed: true }));
    assert.equal(exam.remaining, 5340);
    assert.equal(exam.elapsed, 60);
    assert.equal(exam.paused, false);
    assert.match(auditorMeasureHTML(), /Lanjutkan/);

    for (const source of [planQIndex().get('SKD-TIU-0005'), activeBank('SKD_TWK')[0], activeBank('SKD_TKP')[0]]) {
      const pattern = skdPatterns.of(source);
      recordDailyFocus({ pack: { group:'SKD_FULL', mode:'SKD', title:'Uji Fokus' }, qs:[source],
        answers:[null], sessionId:'focus-pattern' }, { answered:0 }, now);
      assert.equal(focusAttempt().best.patternId, pattern.id);
      assert.ok(dailyFocusHTML().includes(skdPatternLink(pattern)));
      const legacy = focusAttempt();
      delete legacy.best.patternId;
      for (const daily of [dailyFocusDrill(), dailyFocusDrill(legacy)]) {
        assert.ok(daily.questions.length > 0 && daily.questions.length <= 5);
        assert.ok(daily.questions.every(q => skdPatterns.of(q).id === pattern.id &&
          questions.key(q) !== questions.key(source) && !seenBefore(q) && !inMeasureBank(q) && !q.blindSkd));
        if (source.id === 'SKD-TIU-0005') {
          assert.equal(pattern.title, 'Modus ponens');
          assert.equal(daily.questions.length, 5);
        }
      }
    }
    const source = activeBank('SKD_TIU').find(q => kisi2026.skill(q, 'SKD_TIU') === 'deret' && !q.hintKind && !q.fam);
    assert.ok(source);
    recordDailyFocus({ pack: { group:'SKD_TIU', mode:'SKD', title:'Tryout Uji' }, qs:[source],
      answers:[(source.ans + 1) % 5], spent:[93], sessionId:'focus-test' }, { answered:1 }, now);
    assert.equal(focusAttempt().best.skill, 'deret');
    const drill = dailyFocusDrill();
    assert.ok(drill && drill.questions.length === 5);
    assert.ok(drill.questions.every(q => kisi2026.skill(q,'SKD_TIU') === 'deret' && !seenBefore(q)));
    recordDailyFocus({ pack: drill, qs: drill.questions, answers: drill.questions.map(q => q.ans),
      elapsed:125, fresh:drill.questions.map(() => true) }, { answered:5, total:25 }, now);
    assert.equal(focusAttempt().proof.right, 5);
    assert.match(dailyFocusHTML(), /5 soal baru/);
    assert.equal(dailyFocusDrill(), null);
  } finally {
    Date.now = dateNow;
    store.del(DAILY_FOCUS_KEY);
    clearExamDraft('__ALL__');
    exam = null;
  }
})();
`, context, { filename: 'test-cadangan-dan-fokus' });

elements.set('#dlg-pack-detail', { open: false, innerHTML: '', showModal() { this.open = true; }, close() { this.open = false; } });
vm.runInContext(String.raw`
(() => {
  results = {};
  reviews = {};
  examHistory = [];
  studyJalur = 'UMUM';
  const now = Date.now;
  const date = new Date(2026, 11, 27, 12).getTime();
  let finishedAt = date;
  Date.now = () => finishedAt;
  const originalPaint = paintAll;
  paintAll = () => {};
  try {
    const pack = preparePack(findPack('SKD_FULL-1'));
    location.hash = '#/skd';
    startExam(pack, { strict: true });
    assert.equal(exam.qs.length, 110);
    exam.answers[0] = exam.qs[0].ans;
    exam.visible.add(0);
    finishExam();
    const first = results[editionKey(pack.key, pack.edition)].last;
    assert.equal(first.empty, 109);
    assert.equal(first.score, 5);
    const partial = examHistory[0];
    assert.equal(independentTryout(partial), false);
    assert.match(profileProgressHTML(), /Sesi parsial/);
    const complete = { ...partial, id: 'complete', empty: 0, score: 300, date: date + 10, novel: 110 };
    const timeout = { ...complete, id: 'timeout', empty: 8, date: date + 20, timeExpired: true, score: 325 };
    assert.equal(independentTryout(complete), true);
    assert.equal(independentTryout(timeout), true);
    assert.equal(independentTryout({ ...timeout, empty: 110 }), false);
    assert.equal(independentTryout({ ...complete, assisted: true }), false);
    assert.equal(independentTryout({ ...complete, empty: 109 }), false);
    const originalRuns = examHistory;
    try {
      examHistory = [partial, complete, timeout];
      const chart = profileProgressHTML();
      assert.doesNotMatch(chart, /295 poin/);
      assert.match(chart, /[+]25 poin/);
      assert.match(chart, /2 dari 3 sesi/);
      assert.match(chart, /1[/]110 terjawab/);
    } finally { examHistory = originalRuns; }
    assert.equal(first.date, date);
    assert.ok(first.weakComplete && first.weak.length > 5);
    assert.equal(first.weak.reduce((n, row) => n + row.empty, 0), 109);
    assert.equal(Object.values(examHistory[0].skills.TIU).reduce((sum, row) => sum + row[2], 0), 35);
    assert.deepEqual([...new Set(first.weak.map(w => w.cat))].sort(), ['TIU', 'TKP', 'TWK']);
    assert.equal(Object.values(reviews).flatMap(r => r.issues).filter(row => row.empty).length, 109);
    const key = HISTORY_KEY;
    const legacy = { ...examHistory[0], weak: examHistory[0].weak.slice(0, 5), weakComplete: false };
    for (const inputs of [[legacy, examHistory[0]], [examHistory[0], legacy]]) {
      const synced = Auth.testMerge({ [key]: [inputs[0]] }, { [key]: [inputs[1]] })[key][0];
      assert.equal(synced.weak.reduce((n, row) => n + row.empty, 0), 109);
      assert.deepEqual(synced.skills, examHistory[0].skills);
    }
    const resultActions = $('#dlg-result').innerHTML.split('class="study-tryout-actions"')[1];
    assert.match(resultActions, /Ulangi[\s\S]*Tinjau Pembahasan[\s\S]*Keluar/);
    assert.doesNotMatch(resultActions, />Paket<\/button>/);
    const fullRun = examHistory[0];
    const tiuRun = { id: 'to-khusus-tiu', group: 'SKD_TIU', date: date + 1, max: 150, score: 120,
      skills: { TIU: { silogisme: [25, 25, 0] } } };
    const sameTiu = { ...tiuRun, date: date + 2, max: 175, score: 140 };
    assert.equal(skdSectionSeries('TIU', [fullRun, tiuRun, sameTiu]).at(-1).score, 80);
    assert.equal(skdSectionSeries('TIU', [fullRun, tiuRun]).at(-1).score, 80);
    const tiuCard = profileSectionCard('TIU', [fullRun, tiuRun], { open: true });
    assert.match(tiuCard, /<details[^>]*pf-skill-dropdown[^>]* open>[\s\S]*<summary[^>]*Rincian topik TIU[\s\S]*<\/summary>[\s\S]*data-status="weak"[\s\S]*<\/details>/);
    assert.equal(skdTopicOverview('TIU', [tiuRun]).find(row => row.title === 'Silogisme dan logika').status, 'ready');
    assert.equal(skdTopicOverview('TIU', [fullRun]).find(row => row.title === 'Silogisme dan logika').status, 'weak');
    assert.ok(skdTopicOverview('TIU', [fullRun]).filter(row => row.status === 'weak').every(row => row.material));
    const silogisme = BANK.SKD_TIU.find(q => kisi2026.skill(q, 'SKD_TIU') === 'silogisme' && !archivedQuestions.has(q.id));
    const archivedTiu = NON_KISI_BANK.find(q => q.category === 'TIU');
    const priorWrong = wrongMap, priorReviews = reviews;
    try {
      wrongMap = { [silogisme.id]: { bucket: 'SKD_TIU', lastScore: 0 }, [archivedTiu.id]: { bucket: 'SKD_TIU', lastScore: 0 } };
      reviews = { SKD_TIU: { issues: [{ id: silogisme.id, score: 0 }] } };
      const oldRun = { ...tiuRun, skills: undefined, weak: [{ sub: silogisme.sub, score: 5, max: 15, pct: 33, empty: 1 }] };
      const [oldTopic] = skdTopicOverview('TIU', [oldRun]).filter(row => row.status === 'weak');
      assert.equal(oldTopic.title, 'Silogisme dan logika');
      assert.equal(oldTopic.legacyPct, 33);
      assert.equal(oldTopic.savedIssues, 1);
      assert.equal(oldTopic.pct, null);
      const oldCard = profileSectionCard('TIU', [oldRun]);
      assert.match(oldCard, /data-status="weak"[\s\S]*Tryout lama[\s\S]*33%[\s\S]*1 soal perlu ditinjau/);
      assert.equal(skdTopicOverview('TIU', [oldRun, tiuRun]).find(row => row.title === oldTopic.title).status, 'ready');
    } finally {
      wrongMap = priorWrong;
      reviews = priorReviews;
    }
    const older = progressTools.trimTryoutSkills(Array.from({ length: 9 }, () => tiuRun));
    assert.equal(older.filter(run => run.skills).length, progressTools.skillWindow);
    assert.ok(canDeferTryout(pack) && !canDeferTryout({ ...pack, measureDay: 1 }));
    assert.match($('#dlg-result').innerHTML, /TIU · \d+ topik · 35 soal kosong/);
    assert.match($('#dlg-result').innerHTML, /27 Des 2026/);
    openPackDetail(pack.key);
    const html = $('#dlg-pack-detail').innerHTML;
    assert.match(html, /TWK · \d+ topik · 29 soal kosong/);
    assert.match(html, /TKP · \d+ topik · 45 soal kosong/);
    assert.doesNotMatch(html, /total minimal 311/);
    openHistoryDetail(first.sessionId);
    assert.match($('#dlg-pack-detail').innerHTML, /35 soal kosong/);

    // Format sebelum rincian topik lengkap, seperti hasil yang sudah tersimpan di Paket 1.
    const resultKey = editionKey(pack.key, pack.edition);
    const storedRecord = results[resultKey];
    const storedHistory = examHistory;
    const legacyWeak = first.weak.slice(0, 5).map(({ sub, cat, pct, score, max }) => ({ sub, cat, pct, score, max }));
    const legacySnap = {
      date, score: 5, max: 550, correct: 1, wrong: 0, empty: 109, weak: legacyWeak,
      parts: { TWK: { score: 5, max: 150 }, TIU: { score: 0, max: 175 }, TKP: { score: 0, max: 225 } }
    };
    results[resultKey] = { attempts: 1, last: legacySnap, best: legacySnap };
    examHistory = [];
    openPackDetail(pack.key);
    const legacyHtml = $('#dlg-pack-detail').innerHTML;
    assert.match(legacyHtml, /Soal kosong per subtes/);
    assert.match(legacyHtml, /TWK<\/b> · 29 kosong/);
    assert.match(legacyHtml, /TIU<\/b> · 35 kosong/);
    assert.match(legacyHtml, /TKP<\/b> · 45 kosong/);
    assert.match(legacyHtml, /Topik yang sempat tersimpan/);
    assert.equal(legacySnap.weak.length, 5);
    assert.equal(legacySkdBlankCounts({ ...legacySnap, empty: 108, wrong: 1 }, legacySnap.parts), null);
    const partsWithAnswers = { ...legacySnap.parts, TWK: { ...legacySnap.parts.TWK, ans: 2 },
      TIU: { ...legacySnap.parts.TIU, ans: 0 }, TKP: { ...legacySnap.parts.TKP, ans: 0 } };
    const mixed = { ...legacySnap, empty: 108, wrong: 1 };
    results[resultKey].last = mixed;
    examHistory = [{ ...mixed, id: 'tryout-lama', group: 'SKD_FULL', packKey: pack.key, parts: partsWithAnswers }];
    openPackDetail(pack.key);
    assert.match($('#dlg-pack-detail').innerHTML, /TWK<\/b> · 28 kosong/);
    openHistoryDetail('tryout-lama');
    assert.match($('#dlg-pack-detail').innerHTML, /TWK<\/b> · 28 kosong/);
    results[resultKey] = storedRecord;
    examHistory = storedHistory;

    const q = pack.questions[0];
    assert.equal(resultWeakTopics({ bySub: { sample: { q, score:20, max:25, empty:1, wrong:0 } } }, pack)[0].empty, 1);

    finishedAt += 86400000;
    location.hash = '#/skd';
    startExam(pack, { strict: true });
    exam.answers[0] = exam.qs[0].ans;
    exam.answers[1] = exam.qs[1].ans;
    finishExam();
    const timeline = profileProgressHTML();
    assert.match(timeline, /28 Des 2026/);
    assert.match(timeline, /2\/110 terjawab/);
    assert.match(timeline, /\+5 poin/);
  } finally {
    paintAll = originalPaint;
    Date.now = now;
    clearExamDraft('__ALL__');
    exam = null;
  }
})();
`, context, { filename: 'test-rincian-tryout-kosong' });

vm.runInContext(`
(() => {
  const previous = { exam, reviews, wrongMap, examHistory };
  const pattern = skdPatterns.get('tiu-pola-silogisme-ponens');
  const qs = skdPatternPools('TIU').get(pattern.id).slice(0, 6);
  assert.equal(qs.length, 6);
  const at = Date.now();
  const issue = { id: qs[5].id, bucket: 'SKD_TIU', score: 0, sub: qs[0].sub, fam: qs[0].fam, at: at - 100 };
  const run = { id: 'proof', packKey: 'UJI-POLA-' + pattern.id, group: 'SKD_TIU', date: at,
    packTitle: 'Uji ulang', patternRecheck: pattern.id, strict: true, assisted: false, fresh: 5,
    max: 25, score: 25, empty: 0, skills: { TIU: { silogisme: [25,25,0] } },
    patternResults: { TIU: qs.slice(0,5).map(q => [pattern.id, q.id, 5]) } };
  const old = { ...run, id: 'old', date: at - 200, patternRecheck: null,
    packKey: 'SKD_TIU-1', score: 0, skills: { TIU: { silogisme: [0,25,0] } },
    patternResults: { TIU: qs.slice(0,5).map((q, i) => [pattern.id, 'old-' + i, 0]) } };
  const aided = { ...run, id: 'aided', packKey: 'SKD_TIU-2', patternRecheck: null, assisted: true };
  const cfg = planSanitize({ test: 'SKD', days: 30, at: at - 500 });
  const getPlan = runs => planTryoutEvidence(cfg, planPoolTopics(cfg), runs).evidence.get(pattern.topicId);
  try {
    wrongMap = {}; reviews = {};
    assert.equal(skdCanonicalEvidence('TIU', [aided]).get(pattern.id).status.key, 'sample');
    assert.equal(getPlan([aided]).ready, false);
    assert.equal(getPlan([old, aided]).weak, true);
    assert.equal(skdTopicOverview('TIU', [aided]).find(t => t.skill === 'silogisme').status, 'sample');
    reviews = { SKD_TIU: { issues: [issue], at: issue.at } };
    exam = { pack: { patternRecheck: { id: pattern.id }, reviewScope: 'SKD_TIU', mode: 'REVIEW', adaptive: true },
      qs: qs.slice(0,5), answers: qs.slice(0,5).map(q => q.ans), doubts: [], spent: [], visible: new Set(), finishedAt: at };
    saveReview();
    assert.ok(reviewIssues('SKD_TIU').some(i => i.id === issue.id));
    const synced = Auth.testMerge({ [HISTORY_KEY]: [old,run] }, {})[HISTORY_KEY];
    assert.equal(getPlan(synced).patterns.find(p => p.id === pattern.id).ready, true);
    const leaf = skdMappingBranches(synced)[1].topics.flatMap(t => t.leaves).find(p => p.id === pattern.id);
    assert.equal(leaf.priorIssues, 1);
    assert.equal(leaf.status.key, 'ready');
    assert.equal(leaf.result.correct, 5);
    const topic = skdTopicOverview('TIU', synced).find(t => t.skill === pattern.skill);
    assert.equal(topic.pct, 100);
    assert.equal(topic.status, 'ready');
    assert.equal(topic.unattributed, 0);
    const otherChecks = Array.from({length: 6}, (_, i) => ({...run, patternRecheck:'other-' + i}));
    assert.ok(progressTools.trimTryoutSkills([run, ...otherChecks])[0].patternResults);
    assert.match(mapLeafHTML({name:'TIU'}, {name:'Silogisme'}, leaf, 'SKD'), /Tinjau catatan/);
    assert.equal(skdCanonicalEvidence('TIU', synced).get(pattern.id).status.key, 'ready');
    for (const override of [{ fresh: 4 }, { assisted: true }, { strict: false }]) {
      assert.equal(skdCanonicalEvidence('TIU', [old, {...run, ...override}]).get(pattern.id).status.key, 'weak');
    }
    reviews.SKD_TIU.issues[0].at = at + 10;
    assert.equal(skdCanonicalEvidence('TIU', synced).get(pattern.id).status.key, 'weak');
    console.log('Bukti mandiri, uji ulang pola, catatan lama dan tindak lanjut Planning lolos.');
  } finally {
    exam = previous.exam; reviews = previous.reviews; wrongMap = previous.wrongMap; examHistory = previous.examHistory;
    store.set(REVIEW_KEY, reviews);
  }
})()
`, context, { filename: 'test-mutu-bukti-pola' });

vm.runInContext(`
(() => {
  const { articles } = window.CPNSUudNaskah;
  const study = window.CPNSUudLatihan;
  const expected = '1 2 3 4 5 6 6A 7 7A 7B 7C 8 9 10 11 12 13 14 15 16 17 18 18A 18B 19 20 20A 21 22 22A 22B 22C 22D 22E 23 23A 23B 23C 23D 23E 23F 23G 24 24A 24B 24C 25 25A 26 27 28 28A 28B 28C 28D 28E 28F 28G 28H 28I 28J 29 30 31 32 33 34 35 36 36A 36B 36C 37 P-I P-II P-III T-I T-II'.split(' ');
  assert.deepEqual(articles.map(article => article.id), expected);
  assert.equal(Object.keys(study).length, articles.length);
  assert.equal(articles.flatMap(article => article.text).filter(text => /^\\(\\d+\\)/.test(text)).length, 170);
  for (const article of articles) {
    const lesson = study[article.id];
    assert.ok(lesson.title && lesson.summary && lesson.cue && lesson.question, article.id);
    assert.ok(!lesson.ayat || article.text.some(text => text.startsWith('(' + lesson.ayat + ') ')), article.id);
    assert.equal(lesson.choices.length, 5, article.id);
    assert.equal(new Set(lesson.choices.map(([choice]) => choice)).size, 5, article.id);
    assert.deepEqual(lesson.scores.slice().sort(), [0, 0, 0, 0, 5], article.id);
    assert.ok(lesson.choices.every(([choice, reason]) => choice && reason), article.id);
  }
  const topic = findTopicById('twk-uud-lengkap');
  assert.match(topic.sections.find(s => s.title === 'Peta Pasal UUD 1945 per Bab').html, /Pasal 22A[\\s\\S]*Pasal 22B[\\s\\S]*Pasal 25<\\/b>/);
  let html;
  const originalShell = shell;
  const originalHash = location.hash;
  shell = (_, body) => { html = body; };
  try {
    renderMateriDetail(topic);
    assert.match(html, /href="#\\/materi\\/twk-uud-lengkap\\/pasal"/);
    location.hash = '#/materi/twk-uud-lengkap/pasal';
    route();
    assert.equal((html.match(/data-uud-id=/g) || []).length, articles.length);
    location.hash += '/8';
    route();
    assert.match(html, /Pasal 8 · Pengisian kekosongan/);
    assert.match(html, /paling lambat 60 hari/);
    assert.match(html, /MPR menyelenggarakan sidang untuk memilih Presiden dan Wakil Presiden/);
    assert.equal((html.match(/name="uud-choice"/g) || []).length, 5);
  } finally {
    shell = originalShell;
    location.hash = originalHash;
  }
  console.log('Indeks UUD, seluruh ayat, dan latihan kasus per pasal lolos.');
})();
`, context, { filename: 'test-indeks-pasal-uud' });

vm.runInContext(String.raw`
(() => {
  const expected = {
    N: ['twk-sejarah-tanggal', 'nasionalisme', 'Nasionalisme dan Tonggak Sejarah', 'Uji kepentingan bersama'],
    S: ['twk-sejarah-tokoh', 'nasionalisme', 'Tokoh Pergerakan dan Makna Perjuangan', 'Dari peristiwa sejarah'],
    B: ['twk-bahasa-lengkap', 'bahasa', 'Bahasa Indonesia', 'Ide pokok, rincian'],
    I: ['twk-integritas-lengkap', 'integritas', 'Integritas dan Antikorupsi ASN', 'Benturan kepentingan'],
    K: ['twk-nkri-lengkap', 'konsensus', 'NKRI, Bhinneka Tunggal Ika', 'Bhinneka Tunggal Ika dalam layanan']
  };
  const questions = activeBank('SKD_TWK').filter(q => q.id.startsWith('SKD-TWK-PG-'));
  assert.equal(questions.length, 36);
  for (const q of questions) {
    const [id, skill] = expected[q.id.split('-').at(-1)[0]];
    assert.equal(kisi2026.skill(q, 'SKD_TWK'), skill, q.id);
    assert.equal(materiForQuestionBest(q).id, id, q.id);
    assert.equal(q.options.length, 5, q.id);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.deepEqual(q.scores.slice().sort(), [0, 0, 0, 0, 5], q.id);
    assert.equal(q.scores[q.ans], 5, q.id);
    assert.equal(q.reasons.filter(Boolean).length, 5, q.id);
    assert.doesNotMatch([q.explanation, q.trick, ...q.reasons].join(' '), /\b(?:opsi|jawaban)\s+[A-E]\b/i, q.id);
    assert.match(q.explanation, /KepmenPANRB 674\/2026/, q.id);
  }
  for (const [id, , title, chapter] of Object.values(expected)) {
    const topic = findTopicById(id);
    assert.ok(topic.title.includes(title), id);
    assert.ok(lessonBookPages({ t: topic })[0].title.startsWith(chapter), id);
    assert.ok(lessonSteps(topic).some(step => step.example?.id.startsWith('SKD-TWK-PG-')), id);
    assert.ok(materiPracticePool(topic).some(q => q.id.startsWith('SKD-TWK-PG-')), id);
  }
  const bahasa = findTopicById('twk-bahasa-lengkap');
  assert.ok(!bahasa.sections.some(chapter => /kamus kata baku|daftar kata baku/i.test(chapter.title)));
  for (const id of ['SKD-TWK-X5617', 'SKD-TWK-X6017', 'SKD-TWK-X6016', 'SKD-TWK-X5908']) {
    const revised = planQIndex().get(id);
    assert.equal(revised.revision, 'twk-penguatan-174', id);
    assert.equal(revised.reasons.length, 5, id);
  }
  const q = planQIndex().get('SKD-TWK-PG-B02');
  const order = [4, 3, 2, 1, 0];
  const shuffled = orderQuestionOptions(q, order);
  const picked = shuffled.ans === 0 ? 1 : 0;
  const feedback = skdStudy.feedback(shuffled, picked);
  assert.ok(feedback.comparison.includes(q.reasons[order[picked]]));
  assert.ok(feedback.comparison.includes(q.reasons[q.ans]));
  assert.match(feedback.explanation, /Bahas opsi lainnya/);
  for (const reason of q.reasons.filter((_, i) => i !== order[picked] && i !== q.ans)) {
    assert.ok(feedback.explanation.includes(reason));
  }
  assert.match(rkQuestion(q, 1), /Bahas semua opsi/);
  console.log('Penguatan TWK: kisi-kisi, materi inti, latihan tambahan, revisi dan alasan opsi teracak lolos.');
})();
`, context, { filename: 'test-penguatan-twk' });

vm.runInContext(String.raw`
(() => {
  const bank = planQIndex();
  const quad = skdPatterns.get('tiu-pola-deret-kuadrat-koreksi');
  const oddEven = skdPatterns.get('tiu-pola-deret-selang');
  assert.equal(skdPatterns.of(bank.get('SKD-TIU-X0439')).id, quad.id);
  assert.equal(skdPatterns.of(bank.get('SKD-TIU-X0437')).id, oddEven.id);
  assert.equal(skdPatterns.of(bank.get('SKD-TIU-EB-FIG-M2-5')).id, 'tiu-pola-matriks-xor');
  assert.equal(skdPatterns.of(bank.get('SKD-TIU-N1135')).id, 'tiu-analogi-cermin-tegak');
  assert.equal(skdPatterns.of(bank.get('SKD-TIU-N1136')).id, 'tiu-pola-analogi-cermin-datar');
  assert.notEqual(skdPatterns.of(bank.get('SKD-TIU-V8017')).id, quad.id);
  for (const name of ['ponens', 'tollens', 'rantai']) {
    const q = bank.get('TIU-POLA-silogisme-' + name + '-8');
    assert.equal(skdPatterns.of(q).id, 'tiu-pola-silogisme-' + name);
  }
  assert.equal(skdPatterns.of({ ...bank.get('SKD-TIU-X0439'), nonKisi: true }), null);
  assert.equal(skdPatterns.of({ ...bank.get('SKD-TIU-X0439'), id: 'unmapped', fam: '' }), null);
  for (const [cat, rows] of Object.entries(skdStudy.syllabus)) {
    for (const [skill] of rows) assert.ok(skdPatterns.entries.some(p => p.cat === cat && p.skill === skill), cat + '/' + skill);
  }

  const date = Date.UTC(2026, 11, 29, 10);
  const examples = [bank.get('SKD-TIU-X0439'), bank.get('SKD-TIU-X0440'), bank.get('SKD-TIU-X0437')];
  const mockRun = (i, group, qs, points) => {
    const patternResults = {};
    const skills = skdTryoutSkillScores({ qs, answers: qs.map((q, k) =>
      points[k] === null ? null : points[k] === 5 ? q.ans : (q.ans + 1) % q.options.length) }, patternResults);
    return { id: 'pola-' + i, group, max: group === 'SKD_FULL' ? 550 : 150, score: 100, date: date + i, skills, patternResults,
      packTitle: group === 'SKD_FULL' ? 'Tryout SKD Lengkap' : 'Paket Khusus TIU' };
  };
  const full = mockRun(1, 'SKD_FULL', [examples[0], examples[2]], [0, 5]);
  const cat = mockRun(2, 'SKD_TIU', [examples[1], examples[0]], [null, 5]);
  const { history, covered } = skdPatternHistory('TIU', [full, cat]);
  assert.deepEqual([...history.get(quad.id).latest.values()], [5, null]);
  assert.equal(history.get(quad.id).sessions.length, 2);
  assert.equal(covered.get('deret'), 4);
  assert.equal(skdPatternStatus(patternScore([5])).key, 'sample');
  assert.equal(skdPatternStatus(patternScore([0, 0])).key, 'weak');
  assert.equal(skdPatternStatus(patternScore([5, 5, 0, 5, 5])).key, 'ready');
  assert.equal(skdPatternStatus(patternScore([]), 1).key, 'weak');

  // Fixture sesi ini tidak boleh mewarisi kesalahan dari tes Planning sebelumnya.
  const priorIssues = { reviews, wrongMap };
  let dashboard;
  try { reviews = {}; wrongMap = {}; dashboard = skdTopicDetails('TIU', [full, cat]); }
  finally { reviews = priorIssues.reviews; wrongMap = priorIssues.wrongMap; }
  assert.match(dashboard, /Deret kuadrat dan koreksi tetap.*Perlu dilatih · 1[/]2 benar · 1 kosong/s);
  assert.match(dashboard, /Rincian pola Silogisme dan logika.*Modus tollens.*Belum terukur/s);
  assert.match(dashboard, /topik-TIU-deret[/]pola-tiu-(?:pola-)?deret-/);
  assert.match(dashboard, /data-session-id="pola-2"/);
  assert.match(resultPatternsHTML(cat, cat.group), /Hasil per pola pada sesi ini.*1[/]2 benar/s);
  assert.match(resultPatternsHTML({ ...full, patternResults: undefined }, full.group), /Rincian pola sesi ini tidak tersedia/);
  assert.doesNotMatch(resultPatternsHTML(cat, 'NON_KISI'), /pola/);
  assert.match(resultPatternsHTML(cat, 'MATERI', true), /Hasil per pola pada sesi ini/);
  assert.match(feedbackHtml(examples[0], (examples[0].ans + 1) % 5), /Deret kuadrat dan koreksi tetap/);
  const practicePatterns = {};
  skdTryoutSkillScores({ qs: examples, answers: [0, null, null] }, practicePatterns, true);
  assert.equal(practicePatterns.TIU.length, 1, 'Soal latihan yang belum dijawab tidak dicatat sebagai salah');

  const skdMap = skdMappingBranches([full, cat]);
  assert.deepEqual(skdMap.map(branch => branch.name), ['TWK', 'TIU', 'TKP']);
  assert.ok(skdMap[1].topics.some(topic => topic.leaves.some(leaf => leaf.count > 0 && leaf.name === quad.title)));
  const mapTopic = skdMap[1].topics.find(topic => topic.leaves.some(leaf => leaf.id === quad.id));
  const mapPattern = mapTopic.leaves.find(leaf => leaf.id === quad.id);
  assert.equal(mapPattern.status.key, 'weak');
  assert.deepEqual(mapPattern.result, patternScore([5, null]));
  assert.equal(mapPattern.sessions.length, 2);
  assert.match(mapLeafHTML(skdMap[1], mapTopic, mapPattern, 'SKD'), /data-session-id="pola-2"/);
  const skbMap = skbMappingBranches();
  assert.equal(skbMap[0].name, 'Auditor BPKP');
  assert.equal(skbMap[0].topics.flatMap(topic => topic.leaves).reduce((sum, leaf) => sum + (leaf.count || 0), 0), activeBank('SKB_AUDITOR').length);
  const auditQuestion = activeBank('SKB_AUDITOR')[0];
  assert.match(skbPatternResultHTML({ pack: {}, qs: [auditQuestion], answers: [null] }, 'SKB_AUDITOR'), /Pola SKB yang perlu ditinjau.*Tinjau soal 1/s);
  assert.ok(NON_KISI_BANK.some(q => q.id === 'SKD-TIU-N0017' && q.nonKisiReason === 'salah-topik-tiu'));

  const legacy = { ...full, patternResults: undefined, weak: [{ sub: 'Deret angka', pct: 50, score: 5, max: 10 }] };
  const key = HISTORY_KEY;
  for (const [a, b] of [[full, legacy], [legacy, full]]) {
    const merged = Auth.testMerge({ [key]: [a] }, { [key]: [b] })[key];
    assert.deepEqual(merged[0].patternResults, full.patternResults);
  }
  const invalid = { ...cat, patternResults: { TIU: [['../x', 'salah', 5], [quad.id, 'skor-salah', 12]], TKP: [[quad.id, 'salah-subtes', 0]] } };
  assert.deepEqual(Auth.testMerge({ [key]: [invalid] }, {})[key][0].patternResults, { TIU: [] });
  const trimmed = progressTools.trimTryoutSkills([full, ...Array.from({ length: 5 }, (_, i) => ({ ...cat, date: date + 5 + i }))]);
  assert.equal(trimmed[0].patternResults, undefined);
  assert.equal(trimmed.filter(run => run.patternResults?.TIU).length, 5);

  const originalStart = startExam;
  let picked;
  startExam = pack => { picked = pack; };
  try {
    startPatternPractice(quad.id);
    assert.ok(picked.questions.length);
    assert.ok(picked.noHistory && picked.noSave);
    assert.ok(picked.questions.every(q => skdPatterns.of(q).id === quad.id && !seenBefore(q)));
  } finally {
    startExam = originalStart;
  }
  const unmapped = { id: 'TEST-POLA-UNMAPPED', sub: 'Numerik - Deret Angka', q: 'Deret angka 27, 38, 49, 60, …',
    options: ['70', '71', '72', '73', '74'], ans: 1, scores: [0, 5, 0, 0, 0], explanation: 'Tambah 11 pada setiap suku.' };
  const mapped = { ...unmapped, id: 'TEST-POLA-MAPPED', patternId: 'tiu-pola-deret-beda' };
  assert.equal(registerCPNSQuestions({ packId: 'test-pola-unmapped', bucket: 'SKD_TIU', requirePattern: true, questions: [unmapped] }), 0);
  assert.equal(registerCPNSQuestions({ packId: 'test-pola-mapped', bucket: 'SKD_TIU', requirePattern: true, questions: [mapped] }), 1);
  console.log('Kelemahan per pola: katalog, hasil gabungan dan per sesi, sinkronisasi, serta latihan tepat sasaran lolos.');
})();
`, context, { filename: 'test-kelemahan-per-pola' });

vm.runInContext(String.raw`
(() => {
  const previous = { cfg: planCfg, q: planQ, history: examHistory, weak: weakMateri, exam };
  const at = Date.now() - 100000;
  try {
    planCfg = planSanitize({ test: 'SKD', days: 30, at, phases: { 1: {
      at: at + 10, sectionScores: Object.fromEntries(['TWK','TIU','TKP'].map(cat => [cat, {score: 75, max:75}]))
    } } });
    planQ = null; examHistory = []; weakMateri = {}; exam = null;
    const pool = planPoolTopics(planCfg);
    const examples = {};
    for (const cat of ['TWK','TIU','TKP']) {
      for (const topic of pool.filter(t => t.group === cat)) {
        const patterns = new Map();
        for (const q of planLessonPool(topic)) {
          const pattern = skdPatterns.of(q);
          if (!pattern || pattern.topicId !== topic.id) continue;
          if (!patterns.has(pattern.id)) patterns.set(pattern.id, new Map());
          patterns.get(pattern.id).set(questions.resolve(q.id), q);
        }
        const hit = [...patterns].find(([,qs]) => qs.size >= 5);
        if (hit) { examples[cat] = { topic, pattern: hit[0], qs: [...hit[1].values()].slice(0,5) }; break; }
      }
      assert.ok(examples[cat], 'Tersedia soal satu pola untuk ' + cat);
    }
    const run = (i, cats, failing = []) => {
      const parts = {}, skills = {}, patternResults = {};
      for (const cat of cats) {
        const {pattern, qs} = examples[cat];
        const sc = failing.includes(cat) ? (cat === 'TKP' ? 2 : 0) : 5;
        parts[cat] = { score: sc * 5, max: 25 };
        skills[cat] = {};
        patternResults[cat] = qs.map(q => [pattern, q.id, sc]);
      }
      return { id: 'adapt-' + i, date: at + 20 + i, group: cats.length === 3 ? 'SKD_FULL' : 'SKD_' + cats[0],
        packKey: 'SKD_' + (cats.length === 3 ? 'FULL' : cats[0]) + '-999',
        score: Object.values(parts).reduce((sum,p) => sum+p.score,0), max: cats.length*25, parts, skills, patternResults };
    };
    const cats = ['TWK','TIU','TKP'];
    const snap = planCfg.phases[1];
    snap.masteredIds = cats.map(cat => examples[cat].topic.id);
    const full = run(1, cats);
    examHistory = [full];
    const initial = planBuild(planCfg)[1];
    const initialPack = planPackByKey(initial.drillKey);
    planTouchDay(initial.no, { lockFocus: true });
    const initialQuestionIds = initialPack.questions.map(q => q.id);

    for (const [i, cat] of cats.entries()) {
      const drop = run(i+2, [cat], [cat]);
      examHistory.push(drop);
      const live = planTryoutEvidence(planCfg, pool);
      assert.equal(live.evidence.get(examples[cat].topic.id).regressed, true);
      assert.equal(live.evidence.get(examples[cat].topic.id).weak, true);
      for (const other of cats.slice(i+1)) {
        assert.equal(live.evidence.get(examples[other].topic.id).ready, true, 'TO khusus tidak mengubah ' + other);
        assert.equal(live.sections[other].at, full.date);
      }
      const days = planBuild(planCfg);
      assert.deepEqual(days[1].topics.map(t => t.id), initial.topics.map(t => t.id));
      assert.deepEqual(days[1].recallIds, initial.recallIds);
      assert.deepEqual(planPackByKey(initial.drillKey).questions.map(q => q.id), initialQuestionIds);
      const selected = days.find(d => d.kind === 'learn' && d.no > initial.no && d.ready && d.regressionIds.includes(examples[cat].topic.id));
      assert.ok(selected, 'Topik yang turun kembali dijadwalkan: ' + cat);
      assert.ok(selected.patternIds.includes(examples[cat].pattern));
      const drill = planPackByKey(selected.drillKey);
      assert.ok(drill.questions.some(q => skdPatterns.of(q)?.id === examples[cat].pattern), 'Drill pola spesifik ' + cat);
      assert.ok(drill.questions.every(q => q.category === cat && isPlanningSkdQuestion(q)));
      assert.ok(drill.questions.length <= 15);
    }
    const afterSkipped = planBuild(planCfg)[5];
    assert.equal(afterSkipped.ready, true, 'belajar tetap berjalan meski checkpoint ulang dilewati');
    assert.equal(afterSkipped.evidenceCheckpoint, 1);
    assert.equal(planDayProg(planBuild(planCfg)[4]).full, false, 'checkpoint tidak otomatis ditandai selesai');
    // Hasil baru yang cukup kuat pada soal berbeda memulihkan prioritas.
    examHistory.push(run(10, ['TIU']));
    const refreshed = planBuild(planCfg).filter(d => d.kind === 'learn' && d.ready);
    assert.ok(refreshed.slice(1).every(d => d.masteredIds.includes(examples.TIU.topic.id) && !d.weakIds.includes(examples.TIU.topic.id)));
    assert.ok(refreshed.slice(1).some(d => d.weakIds.includes(examples.TWK.topic.id)));
    assert.ok(refreshed.slice(1).some(d => d.weakIds.includes(examples.TKP.topic.id)));
    // Satu soal yang berulang tidak menjadi lima bukti penguasaan.
    const single = run(11, ['TIU']);
    single.patternResults.TIU = [single.patternResults.TIU[0]];
    const repeated = Array.from({length: 5}, (_,i) => ({...single,id: 'single-'+i,date:single.date+i}));
    assert.equal(planTryoutEvidence(planCfg,pool,repeated).evidence.get(examples.TIU.topic.id).ready, false);

    // Checkpoint alternatif: hanya TO lengkap dengan rincian semua subtes, tanpa duplikasi riwayat.
    const fullPack = packsFor('SKD_FULL')[0];
    const patternResults = {};
    const skills = skdTryoutSkillScores({ qs: fullPack.questions, answers: fullPack.questions.map(q => q.ans) }, patternResults);
    const realFull = {id:'adapt-full', date: at+100, group:'SKD_FULL', packKey:fullPack.key, packTitle:fullPack.title,
      score:550, max:550, strict:true, assisted:false, skills, patternResults,
      parts:Object.fromEntries(cats.map(cat => [cat,{score:FULL_MIX[cat]*5,max:FULL_MIX[cat]*5}]))};
    planCfg = planSanitize({test:'SKD', days:7, at});
    examHistory = [realFull];
    assert.equal(planCheckpointCandidate(planCfg,1).id, realFull.id);
    assert.equal(planCheckpointCandidate(planCfg,7), null);
    assert.equal(planCheckpointCandidate(planCfg,4), null);
    assert.equal(planAdoptCheckpoint(planCfg,1), true);
    assert.equal(planDayProg(planBuild(planCfg)[0]).full, true);
    assert.equal(planBuild(planCfg)[1].ready, true);
    assert.equal(planCheckpointCandidate(planCfg,4), null);
    assert.equal(examHistory.length,1);
    assert.equal(results[planChkKey(planCfg,1)],undefined);
    const syncPlan = { at, updated: at + 5, focusDays: { 2: ['topic'] } };
    const sync = Auth.testMerge(
      { cpns_plan_v1: syncPlan, cpns_plan_q_v1: { at, sets: {'DR-2':['new-q']}, curriculum: {'DR-2':'fokus-harian:topic'} } },
      { cpns_plan_v1: {...syncPlan, updated: at+1}, cpns_plan_q_v1: {at, sets: {'DR-2':['old-q']}} }
    );
    assert.deepEqual(sync.cpns_plan_q_v1.sets['DR-2'], ['new-q']);
    assert.equal(sync.cpns_plan_q_v1.curriculum['DR-2'], 'fokus-harian:topic');
  } finally {
    planCfg = previous.cfg; planQ = previous.q; examHistory = previous.history; weakMateri = previous.weak; exam = previous.exam;
  }
})()
`, context, { filename: 'test-planning-adaptif-recall' });
console.log('Planning adaptif: TWK/TIU/TKP, penurunan & pemulihan pola, drill terarah, jadwal terkunci, dan checkpoint alternatif lolos.');

vm.runInContext(String.raw`
(() => {
  const groups = { SKD_FULL: 7, SKD_TWK: 2, SKD_TIU: 7, SKD_TKP: 2 };
  const originalShell = shell, originalTab = ui.skdTab;
  const dialogs = ['dlg-start', 'dlg-skd-coverage'].map(id => {
    const d = planDlg(id);
    d.showModal = () => { d.open = true; };
    d.close = () => { d.open = false; };
    return d;
  });
  const strictToggle = document.createElement('input');
  strictToggle.id = 'st-strict';
  strictToggle.checked = true;
  document.body.appendChild(strictToggle);
  let html = '';
  shell = (_, markup) => { html = markup; };
  const active = measureState();
  try {
    for (const [group, count] of Object.entries(groups)) {
      location.hash = '#/skd';
      App.setSkdTab(group);
      const series = skdCoveragePacks.forGroup(group);
      assert.equal(series.packs.length, count, group);
      assert.ok(html.includes('Cakupan Pola · ' + series.total + '/' + series.total + ' pola · ' + count + ' paket'));
      const [pack] = series.packs;
      assert.ok(html.includes('data-pack-key="' + pack.key + '"'));
      assert.ok(html.includes('Lihat pola ' + pack.title));
      App.openSkdCoverage(pack.key);
      assert.equal(dialogs[1].open, true);
      const patterns = pack.patternIds.map(skdPatterns.get);
      assert.ok(patterns.every(p => dialogs[1].innerHTML.includes(skdPatternLink(p))));
      dialogs[1].close();

      App.openStart(pack.key);
      assert.match(dialogs[0].innerHTML, /id="st-strict"[^>]*checked/, group);
      assert.ok(pendingPack.rotation, group);
      const preview = pendingPack.questions.map(q => q.id);
      assert.deepEqual(pendingPack.questions.map(q => skdPatterns.of(q).id).sort(),
        pack.questions.map(q => skdPatterns.of(q).id).sort(), group);
      App.confirmStart(pack.key);
      assert.equal(exam.pack.key, pack.key);
      assert.equal(exam.strict, true);
      assert.equal(exam.remaining, pack.minutes * 60);
      assert.deepEqual(exam.qs.map(q => q.id), preview);
      exam.answers = exam.qs.map(q => q.ans);
      const question = exam.qs[0];
      exam.answers[0] = question.scores.indexOf(question.category === 'TKP' ? 4 : 0);
      const expected = pack.questions.length * 5 - (question.category === 'TKP' ? 1 : 5);
      finishExam();
      assert.equal(results[pack.key].last.score, expected);
      const run = skdTryoutRuns().findLast(result => result.packKey === pack.key);
      assert.equal(run?.group, group);
      assert.equal(run.score, expected);
      assert.equal(new Set(Object.values(run.patternResults).flat().map(([id]) => id)).size, pack.patternIds.length);
      const pattern = skdPatterns.of(question);
      assert.ok(skdPatternHistory(question.category, [run]).history.get(pattern.id).latest.has(question.id));
      clearExamDraft(pack.key);
      exam = null;
      location.hash = '#/skd';
    }
    const state = prepareMeasureCycle(Date.UTC(2026, 11, 30, 4)).state;
    assert.ok(state);
    storeMeasure(state);
    const reserved = new Set(Object.values(state.forms).flat());
    for (const [group, count] of Object.entries(groups)) {
      const series = skdCoveragePacks.forGroup(group);
      assert.equal(series.packs.length, count, group);
      assert.equal(series.covered, series.total, group);
      assert.ok(series.packs.every(pack => pack.questions.every(q => !reserved.has(q.id) && !inMeasureBank(q))));
    }
  } finally {
    storeMeasure(active);
    clearExamDraft('__ALL__');
    shell = originalShell;
    ui.skdTab = originalTab;
    strictToggle.remove();
    dialogs.forEach(d => d.remove?.());
  }
  console.log('Cakupan Pola: 18 paket, modal per paket, Mulai CAT, hasil per pola, dan isolasi Pengukuran lolos.');
})()
`, context, { filename: 'test-skd-coverage-packs' });

vm.runInContext(String.raw`
(async () => {
  const previous = { ask, shell, hash: location.hash };
  const dialog = planDlg('dlg-start');
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  const resultDialog = planDlg('dlg-result');
  resultDialog.close = () => { resultDialog.open = false; };
  const strict = document.createElement('input');
  strict.id = 'st-strict';
  strict.checked = true;
  document.body.appendChild(strict);
  shell = () => {};
  ask = async () => true;
  const key = 'SKD_FULL-1';
  try {
    location.hash = '#/skd';
    App.openStart(key);
    const initial = pendingPack.questions.map(q => q.id);
    assert.equal(initial.length, 110);
    App.confirmStart(key);
    assert.equal(exam.remaining, 6000);
    assert.deepEqual(exam.qs.map(q => q.id), initial);
    for (const q of exam.qs) markSeen(q);
    exam.answers = exam.qs.map(q => q.ans);
    finishExam();
    assert.equal(results[key].last.score, 550);
    store.del(skdTryoutRotation.storageKey); // Simulasikan hasil dari versi sebelum pengacakan.
    location.hash = '#/skd';
    await App.resetProgress();
    assert.equal(results[key], undefined);
    assert.equal(examHistory.length, 0);
    assert.equal(seen.size, 0);
    const preserved = store.get(skdTryoutRotation.storageKey);
    assert.equal(preserved.last[key].ids.length, 110);
    assert.ok(initial.every(id => preserved.retained.includes(id)));

    App.openStart(key);
    const second = pendingPack.questions.map(q => q.id);
    const overlaps = second.filter(id => initial.includes(id)).length;
    assert.ok(overlaps <= 10, 'batas pengulangan setelah reset');
    assert.equal(pendingPack.rotation.former, 110);
    assert.equal(pendingPack.rotation.same, overlaps);
    assert.ok(dialog.innerHTML.includes(overlaps + ' dari 110 soal sama'));
    App.confirmStart(key);
    const answers = [exam.qs[0].ans, exam.qs[1].ans];
    exam.answers.splice(0, 2, ...answers);
    exam.idx = 1;
    exam.remaining = 5712;
    exam.paused = true;
    saveExamDraft();
    exam = null;
    assert.ok(restoreExamFromDraft({ silentHash: true, packKey: key }));
    assert.deepEqual(exam.qs.map(q => q.id), second);
    assert.deepEqual(exam.answers.slice(0, 2), answers);
    assert.equal(exam.idx, 1);
    assert.equal(exam.remaining, 5712);

    const outdated = serializeExamDraft();
    outdated.qs[0] = { id: 'SKD-TWK-EB-124' }; // Soal lama yang dipindahkan ke Non Kisi-Kisi.
    draftStore.set(EXAM_DRAFT_KEY, outdated);
    exam = null;
    assert.ok(restoreExamFromDraft({ silentHash: true, packKey: key }));
    assert.equal(exam.qs.length, 110);
    assert.equal(exam.qs[0].category, 'TWK');
    assert.ok(exam.qs.every(skdTryoutRotation.eligible));
    assert.equal(exam.answers[0], null);
    assert.equal(exam.answers[1], answers[1]);
    assert.deepEqual(exam.qs.slice(1).map(q => q.id), second.slice(1));
    assert.equal(exam.remaining, 5712);
    assert.equal(exam.revised, true);

    location.hash = '#/skd';
    await App.restartExam(false);
    assert.equal(dialog.open, true);
    assert.equal(pendingPack.key, key);
    assert.ok(pendingPack.rotation.same <= 10);
    assert.equal(exam.remaining, 5712, 'membuka dialog Ulangi tidak mengubah draf aktif');

    const disguised = {
      ...interleaveTryoutPool('SKD_TIU').find(q => kisi2026.skill(q, 'SKD_TIU') === 'analitis'),
      id: 'TEST-ANALITIS-LUAR', materiId: 'pola-tiu-analogi-bahasa'
    };
    assert.equal(kisi2026.inScope(disguised, 'SKD_TIU'), false);
    const combinatorics = planQIndex().get('SKD-TIU-X8083');
    assert.equal(combinatorics.nonKisiReason, 'peluang-kombinatorika');
    assert.ok(!activeBank('SKD_TIU').includes(combinatorics));
    const newStory = planQIndex().get('SKD-TIU-X8083R');
    assert.equal(skdPatterns.of(newStory).id, 'tiu-cerita-total-sisa');
    assert.ok(interleaveTryoutPool('SKD_TIU').includes(newStory));
    const remaining = 420 - (420 * 2 / 5 + 14);
    assert.equal(newStory.options[newStory.ans], (remaining - remaining * 2 / 7 + 9) + ' paket');
    const rejected = { ...findPack(key), questions: [disguised] };
    assert.equal(startExam(rejected), false, 'gerbang resmi juga berlaku saat jalur persiapan dilewati');
  } finally {
    ask = previous.ask;
    shell = previous.shell;
    location.hash = previous.hash;
    clearExamDraft('__ALL__');
    strict.remove();
  }
  console.log('Pengacakan TO: ulang paket, migrasi sebelum reset, rasio pengulangan, draf tertunda, dan penggantian soal Non Kisi-Kisi lolos.');
})()
`, context, { filename: 'test-skd-tryout-rotation' }).catch(error => {
  console.error(error);
  process.exitCode = 1;
});

vm.runInContext(String.raw`
(() => {
  const originalShell = shell, originalUi = {...ui}, originalHash = location.hash;
  const previousReviews = reviews, previousWrong = wrongMap;
  let html = '';
  shell = (_, markup) => { html = markup; };
  try {
    const catalog = skdCanonicalCatalog();
    const variants = catalog.flatMap(t => t.patterns.flatMap(p => p.variants));
    assert.equal(catalog.length, 21);
    assert.equal(new Set(catalog.map(t => t.id)).size, 21);
    assert.equal(catalog.flatMap(t => t.patterns).length, 268, 'Eight overlapping variants co-located, not deleted');
    assert.deepEqual(variants.map(p => p.id).sort(), skdPatterns.entries.map(p => p.id).sort());
    const definitions = Object.values(SKD_PATTERN_GROUPS).flat();
    assert.equal(definitions.length, 75, 'Approved group count');
    assert.equal(Object.keys(SKD_PATTERN_GROUPS).length, catalog.length);
    assert.equal(definitions.flatMap(g => g[2]).length, 268);
    assert.equal(new Set(definitions.flatMap(g => g[2])).size, 268);
    assert.equal(SKD_GROUP_BY_PATTERN.size, 268);
    for (const cat of ['TWK','TIU','TKP']) {
      assert.equal(catalog.filter(t => t.cat === cat).flatMap(t => skdCanonicalPatternGroups(t)).length,
        {TWK:15,TIU:43,TKP:17}[cat]);
    }
    assert.equal(Object.keys(SKD_PATTERN_ART).length, 276);
    assert.equal(new Set(variants.map(p => skdPatternArt(p))).size, variants.length);
    const sourceIndex = skdCanonicalSources();
    const mapped = new Set([...sourceIndex.topics.values()].flatMap(ids => [...ids]));
    assert.ok(MATERI.filter(t => t.group !== 'SKB').every(t => mapped.has(t.id)), 'All 93 active source modules are reachable');
    assert.ok([...mapped].every(id => !kisi2026.isNonKisiTopic(findTopicById(id))));
    const pools = new Map(['TWK','TIU','TKP'].map(cat => [cat, skdPatternPools(cat)]));
    for (const t of catalog) {
      location.hash = t.href; route();
      const ids = [...html.matchAll(/data-canonical-pattern="([^"]+)"/g)].map(m => m[1]);
      const groups = skdCanonicalPatternGroups(t);
      const configured = SKD_PATTERN_GROUPS[t.cat + ':' + t.skill];
      assert.deepEqual(groups.map(g => g.id), configured.map(g => g[0]), t.id + ' no uncurated folder');
      assert.deepEqual(groups.flatMap(g => g.patterns.map(p => p.id)).sort(), t.patterns.map(p => p.id).sort(), t.id);
      assert.deepEqual(ids, groups.flatMap(g => g.patterns.map(p => p.id)), t.id + ' same cards in grouped order');
      assert.equal(new Set(ids).size, ids.length, t.title);
      assert.equal(new Set(groups.map(g => g.id)).size, groups.length);
      assert.ok(groups.every(g => g.patterns.length >= 2), 'Each approved folder has related patterns');
      const renderedGroups = [...html.matchAll(/data-canonical-group="([^"]+)"/g)].map(m => m[1]);
      assert.deepEqual(renderedGroups, groups.map(g => g.id));
      assert.equal((html.match(/data-canonical-group="[^"]+" data-status="[^"]+" open/g) || []).length, 1);
      for (const group of groups) {
        for (const p of group.patterns) {
          assert.ok(p.variants.every(v => skdPatternGroup(v.id).title === group.title), p.id);
        }
      }
      for (const p of t.patterns) {
        assert.ok(SKD_PATTERN_ART[p.id].every(Boolean), p.id);
        assert.ok(p.variants.every(v => v.cat === t.cat && v.skill === t.skill));
        const exercises = canonicalPatternPool(p, pools.get(t.cat));
        const ids = new Set(p.variants.map(v => v.id));
        const examples = new Set(p.variants.map(v => questions.key(skdSummary.examples(t.cat).get(v.id).q)));
        assert.ok(exercises.length >= 5, p.id + ' has enough practice');
        assert.ok(exercises.every(q => ids.has(skdPatterns.of(q)?.id) && !examples.has(questions.key(q))
          && kisi2026.inScope(q, 'SKD_' + t.cat) && isActiveQuestion(q) && !q.measureOnly && !q.pendingReview), p.id);
        assert.equal(new Set(exercises.map(questions.key)).size, exercises.length, p.id);
        for (const v of p.variants) {
          const forms = skdVisualLesson.variants(v, exercises);
          assert.ok(forms.length, v.id + ' has a visual lesson and matching practice');
          for (const { format, example, exercises: drills } of forms) {
            assert.equal(skdPatterns.of(example.q)?.id, v.id);
            assert.equal(skdVisualLesson.formatOf(example.q, v), format);
            assert.ok(drills.length && drills.every(q => skdPatterns.of(q)?.id === v.id && skdVisualLesson.formatOf(q, v) === format), v.id);
            assert.ok(drills.every(q => questions.key(q) !== questions.key(example.q)));
          }
          assert.ok(skdSummary.workedExample(v).includes('Cara menjawab'), v.id);
          assert.ok(skdPatternLink(v).startsWith(t.href + '/pola-'), v.id);
        }
      }
    }
    for (const cat of ['TWK','TIU','TKP']) {
      location.hash = skdExtraRoute(cat); route();
      assert.match(html, new RegExp(cat + ' Tambahan'));
      assert.match(html, /#\/materi\/akurat/);
      assert.match(html, /#\/materi\/ebook/);
      const links = [...html.matchAll(/data-canonical-pattern="([^"]+)"/g)].map(m => m[1]);
      assert.equal(links.length, new Set(links).size, cat + ' supplementary patterns are deduplicated');
      assert.ok(links.every(id => skdPatterns.get(id).cat === cat));
      const themes = new Set(['AKURAT!', 'E-BOOK', ...(cat === 'TIU' ? ['Pola TIU'] : []),
        ...Object.values(TRIK_THEMES).filter(t => t.name.includes(cat)).map(t => t.name)]);
      const expected = catalog.filter(t => t.cat === cat).flatMap(t => t.patterns.filter(p =>
        p.variants.some(v => [...(sourceIndex.patterns.get(v.id) || []), v.topicId].some(id => themes.has(findTopicById(id)?.theme)))));
      assert.deepEqual(links.sort(), expected.map(p => p.id).sort(), 'No supplementary card is lost');
      assert.ok(html.includes('data-canonical-group-scope='));
      const v = skdPatterns.entries.find(p => p.cat === cat);
      location.hash = skdPatternLink(v); route();
      assert.match(html, /Konsep & cara mengenali/);
      assert.match(html, /Cara menjawab/);
      assert.match(html, /Latih pola ini · 5 soal/);
      assert.ok(html.includes('data-lesson-pattern="' + v.id + '"'));
    }
    const alias = skdPatterns.get('tiu-pola-suku-n-loncat');
    location.hash = skdPatternLink(alias); route();
    assert.equal([...html.matchAll(/data-lesson-pattern="([^"]+)"/g)][0][1], alias.id, 'Deep link opens the exact weak variant first');
    assert.equal([...html.matchAll(/data-lesson-pattern="([^"]+)"/g)].length, 1, 'Only the selected variant is read');
    assert.equal(skdCanonicalPattern(alias.id).id, 'tiu-pola-deret-tabel-indeks-lompat');
    const q = skdSummary.examples('TIU').get(alias.id).q;
    assert.equal(materiLink(findTopicById(alias.topicId), q), skdPatternLink(alias));
    reviews = {};
    wrongMap = {};
    const evidence = skdCanonicalEvidence('TIU', [{date:Date.now(), skills:{TIU:{deret:[0,5,0]}}, patternResults:{TIU:[[alias.id,q.id,0]]}}]);
    reviews = previousReviews;
    wrongMap = previousWrong;
    assert.equal(skdFamilyEvidence(skdCanonicalPattern(alias.id), evidence).status, 'weak');
    const deret = catalog.find(t => t.cat === 'TIU' && t.skill === 'deret');
    const aliasGroup = skdCanonicalPatternGroups(deret).find(g => g.patterns.some(p => p.id === skdPrimaryPattern(alias.id)));
    assert.equal(aliasGroup.id, 'suku-jumlah');
    assert.equal(skdPatternGroup(alias.id).id, 'suku-jumlah');
    assert.equal(skdCanonicalGroupEvidence(aliasGroup, evidence).weak, 1);
    assert.equal(skdCanonicalGroupEvidence(aliasGroup, evidence).status, 'weak');
    // A weak variant does not mark the whole group / its other cards as mastered.
    assert.notEqual(skdCanonicalGroupEvidence(aliasGroup, evidence).status, 'ready');
    canonicalOpenGroups.clear();
    const groupMarkup = skdCanonicalGroupList(deret, evidence);
    assert.match(groupMarkup, /data-canonical-group="suku-jumlah" data-status="weak" open/);
    assert.equal((groupMarkup.match(/data-canonical-group="[^"]+" data-status="[^"]+" open/g) || []).length, 1);
    const clicked = {open:false, dataset:{canonicalGroup:'kotak'}};
    const initial = {open:true, dataset:{canonicalGroup:'suku-jumlah'}};
    clicked.parentElement = {dataset:{canonicalGroupScope:deret.id+':materi'}, children:[clicked,initial]};
    rememberCanonicalGroups({parentElement:clicked});
    assert.match(skdCanonicalGroupList(deret,evidence), /data-canonical-group="kotak" data-status="unseen" open/);
    clicked.open = true;
    rememberCanonicalGroups({parentElement:clicked});
    assert.doesNotMatch(skdCanonicalGroupList(deret,evidence), /data-canonical-group="kotak" data-status="unseen" open/);
    location.hash = skdPatternLink(alias); route();
    assert.ok(html.includes('Suku ke-n dan Jumlah Deret'), 'Exact pattern detail displays group context');
    location.hash = deret.href; route();
    assert.match(html, /data-canonical-group="suku-jumlah" data-status="[^"]+" open/, 'Return to topic retains the selected group');
    assert.ok(questionPatternHTML(q).includes('Suku ke-n dan Jumlah Deret'), 'Review displays the same group while preserving exact pattern link');
    const story = catalog.find(t => t.cat === 'TIU' && t.skill === 'cerita');
    const speed = skdCanonicalPatternGroups(story).find(g => g.id === 'jarak');
    assert.deepEqual(speed.patterns.map(p => p.id), [
      'tiu-pola-cerita-menyusul', 'tiu-pola-cerita-lanjutan-papasan-terlambat',
      'tiu-pola-cerita-lanjutan-rata-pulang-pergi', 'tiu-cerita-jarak-kecepatan'
    ]);
    const fallback = {...story.patterns[0], id:'test-future-pattern'};
    assert.deepEqual(skdCanonicalPatternGroups(story,[fallback]).map(g => [g.id,g.patterns[0].id]), [['lainnya',fallback.id]]);
    assert.equal(skdCanonicalPatternGroups(story, [speed.patterns[1]])[0].patterns[0].id, speed.patterns[1].id);

    assert.ok(searchCanonicalMateri('Deret angka').some(hit => hit.topic.id === 'topik-TIU-deret'));
    assert.ok(searchCanonicalMateri('Selisih tetap').some(hit => hit.topic.href === skdPatternLink(skdPatterns.get('tiu-pola-deret-beda'))));
    // Preserve the original source link including a previous lesson book.
    location.hash = '#/materi/tiu-deret-kasus-v25'; route();
    assert.match(html, /Mengenali Pola Deret Angka/);
    const previousStart = startExam;
    try {
      let pack;
      startExam = p => { pack = p; return true; };
      startCanonicalPatternPractice(alias.id);
      assert.ok(pack && pack.questions.length === 5);
      assert.ok(pack.questions.some(q => skdPatterns.of(q).id === alias.id));
      assert.ok(pack.questions.every(q => skdCanonicalPattern(skdPatterns.of(q).id).id === skdPrimaryPattern(alias.id)));
      assert.equal(pack.returnHash, skdPatternLink(alias));
      assert.equal(pack.noHistory, true, 'Guided practice does not inflate CAT tryout trends');
      assert.equal(pack.noSave, false, 'Practice result persists');
      const kumulatif = skdPatterns.get('tiu-deret-jumlah-ke-suku');
      const formatRoute = skdPatternLink(kumulatif) + '/bentuk-tabel';
      location.hash = formatRoute; route();
      assert.match(html, /Bentuk soal/);
      assert.match(html, /<th scope="col">Jumlah kumulatif</);
      assert.match(html, /Coba sendiri · 1 soal/);
      assert.equal([...html.matchAll(/onclick="App\.answerPatternCheck\(this\)"/g)].length, 5);
      assert.doesNotMatch(html, /Periksa jawaban/);
      const inlineId = /data-question-id="([^"]+)"/.exec(html)[1];
      startCanonicalPatternPractice(kumulatif.id, 'tabel', inlineId);
      assert.ok(pack.questions.length && pack.questions.every(q => q.id !== inlineId &&
        skdPatterns.of(q)?.id === kumulatif.id && skdVisualLesson.formatOf(q, kumulatif) === 'tabel'));
      assert.equal(pack.returnHash, formatRoute);
      const kisiExample = skdSummary.examples('TIU').get('tiu-pola-deret-selisih-bertingkat').q;
      assert.match(skdVisualLesson.stepDiagram(kisiExample, skdPatterns.of(kisiExample)), /Beda kedua/);
      assert.equal(skdPatterns.of(planQIndex().get('SKD-TKP-EB-110')).id, 'tkp-versi');
      assert.equal(skdPatterns.of(planQIndex().get('TRIK-TIU-kali-sebelas-sembilan-1')).id, 'tiu-berhitung-operasi-dasar');
      const tkpExample = skdSummary.examples('TKP').get('tkp-pelayanan-kebutuhan-warga').q;
      assert.equal(tkpExample.reasons.length, 5);
      const t = findTopicById('pola-tiu-deret');
      const old = t.patterns[0];
      assert.ok(t.sections[0].workedPatternId === old.example.patternId);
      const count = rkBody(t).split('Contoh soal & cara mengerjakannya').length - 1;
      assert.equal(count, 0, 'Rangkuman native no longer repeats the embedded example');
    } finally { startExam = previousStart; }
    console.log('Katalog SKD: 21 topik, 75 kelompok, 3 tambahan, 268 kartu/276 ID pola, semua 93 sumber, ikon, latihan, tautan dan bukti pola lolos.');
  } finally {
    reviews = previousReviews; wrongMap = previousWrong;
    shell = originalShell; Object.assign(ui,originalUi); location.hash = originalHash;
  }
})()
`, context, { filename: 'test-canonical-skd-catalog' });
