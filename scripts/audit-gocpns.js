// node scripts/audit-gocpns.js [--review] [--csv] [--check]
// Audit lokal bank bawaan. Tanpa akun, berkas progres, atau akses jaringan.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const noop = () => {};
const storage = new Map();
const ctx = vm.createContext({
  console, addEventListener: noop, setTimeout: noop, clearTimeout: noop,
  TextEncoder, TextDecoder, atob, btoa,
  location: { hash: '#/materi', origin: 'http://localhost', protocol: 'http:' },
  history: {}, navigator: {},
  localStorage: {
    getItem: k => storage.get(k) ?? null,
    setItem: (k, v) => storage.set(k, v),
    removeItem: k => storage.delete(k)
  },
  document: {
    querySelector: () => null, getElementById: () => null, addEventListener: noop,
    createElement: () => ({}), head: { appendChild: noop }, body: { appendChild: noop },
    documentElement: { classList: { toggle: noop, add: noop, remove: noop }, setAttribute: noop }
  }
});
ctx.window = ctx;
// Sama dengan test-skd-lessons.js, hentikan sebelum perutean halaman.
for (const [, filename] of read('index.html').matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g)) {
  const source = read(filename);
  if (filename === 'js/app.js') {
    assert.match(source, /\binit\(\);\s*$/);
    vm.runInContext(source.replace(/\binit\(\);\s*$/, 'indexBuckets();'), ctx, { filename });
    break;
  }
  vm.runInContext(source, ctx, { filename });
}
const app = vm.runInContext('({activeBank, bankTotal, interleaveTryoutPool, packsFor, findPack, ' +
  'preparePack, prepareMeasureCycle, seen, seenKeys, seenPatterns, seenBefore, unseenInSession, ' +
  'questions, kisi2026, reviewAlternate, materiForQuestion, feedbackHtml, orderQuestionOptions, ' +
  'PSI_TRYOUT_SETS, skbPsikotesAuditorPack, planQIndex, skdPatterns, skdCoveragePacks, skdTryoutRotation, ' +
  'NON_KISI_BANK, skdHotsPack, skdUltraPack, tiuEnrichmentPacks, isActiveQuestion, tiuType})', ctx);
const testDate = Date.UTC(2026, 11, 21, 4); // 21 Desember, 12.00 WITA
const skd = ['SKD_TWK', 'SKD_TIU', 'SKD_TKP'];
const findings = new Map();
const count = (list, test) => list.filter(test).length;
const frequency = list => {
  const out = {};
  for (const item of list) out[item] = (out[item] || 0) + 1;
  return out;
};
const letters = 'ABCDE';
const prefix = /^(?:jawaban\s*:\s*([A-E])\b|([A-E])(?:\.(?:\s|$)|$))/i;
const normalize = text => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const strip = text => text.replace(/^[A-E][.)]\s*/, '').trim();
const review = process.argv.includes('--review');
function permutations(items) {
  return !items.length ? [[]] : items.flatMap(x =>
    permutations(items.filter(y => y !== x)).map(rest => [x, ...rest]));
}
const orders = permutations([0, 1, 2, 3, 4]);
let orderTests = 0;
function expose(q) {
  // markSeen tanpa menulis ulang seluruh riwayat setiap kali pindah soal.
  app.seen.add(app.questions.resolve(q.id));
  app.seenKeys.add(app.questions.key(q));
  app.seenPatterns.add(app.questions.pattern(q));
}
function resetSeen() {
  app.seen.clear();
  app.seenKeys.clear();
  app.seenPatterns.clear();
}
function checkReview(q, flags) {
  // Satu peserta baru per soal. Anggap uji ulang pertama dijawab benar.
  expose(q);
  const day = 86400000;
  const first = app.reviewAlternate({ id: q.id, due: testDate + day });
  if (!first) flags.push('tanpa-variasi-1');
  else {
    expose(first);
    const second = app.reviewAlternate({ id: q.id, due: testDate + 8 * day });
    if (!second) flags.push('hanya-satu-variasi');
  }
  resetSeen();
}
function inspect(q, bucket) {
  const flags = [];
  if (q.options.length === 5) {
    for (const order of orders) {
      const rotated = app.orderQuestionOptions(q, order);
      assert.equal(order[rotated.ans], q.ans, q.id);
      assert.ok(order.every((old, i) => rotated.scores[i] === q.scores[old] &&
        strip(rotated.options[i]) === strip(q.options[old])), q.id);
      orderTests++;
    }
  }
  const exp = q.explanation.trim();
  const match = exp.match(prefix);
  if (match && (match[1] || match[2]).toUpperCase() !== letters[q.ans]) flags.push('cek-huruf');
  if (/^[A-E]\.?$/i.test(exp)) flags.push('hanya-huruf');
  if (/^Tindakan skor 5\s*—/.test(exp) &&
      normalize(exp.replace(/^Tindakan skor 5\s*—/, '')) === normalize(strip(q.options[q.ans]))) {
    flags.push('mengulang-opsi');
  }
  const skill = app.kisi2026.skill(q, bucket);
  if (['berhitung', 'cerita'].includes(skill) && /^(?:padanan kata|lawan kata)\b|>\s*</i.test(q.q)) {
    flags.push('kosakata-numerik');
  }
  if (!q.trick.trim()) flags.push('cara-cepat-kosong');
  if (!app.materiForQuestion(q)) flags.push('tanpa-tautan-materi');
  const html = app.feedbackHtml(q, (q.ans + 1) % q.options.length);
  if (q.source === app.kisi2026.skdSource && html.includes('Rujukan JDIH LKPP')) flags.push('label-sumber');
  if (review) checkReview(q, flags);
  findings.set(q.id, {
    bucket, skill, flags, positions: [], sourceLink: /href="https:/.test(html),
    explicit: Boolean(match?.[1]), hots: q.level === 'HOTS'
  });
}

const summary = { active: app.bankTotal(), buckets: {}, review };
summary.materials = vm.runInContext(String.raw`
(() => {
  const active = MATERI.filter(t => !kisi2026.isNonKisiTopic(t));
  const sourceIndex = skdCanonicalSources();
  const linked = new Set([...sourceIndex.topics.values()].flatMap(ids => [...ids]));
  const official = active.filter(t => t.group !== 'SKB');
  const books = active.filter(t => t.group === 'SKB');
  const topics = skdCanonicalCatalog();
  const missing = [], contrasts = [], duplicates = [];
  let complete = 0, offerings = 0;
  for (const cat of ['TWK', 'TIU', 'TKP']) {
    const pools = skdPatternPools(cat);
    for (const family of topics.filter(t => t.cat === cat).flatMap(t => t.patterns)) {
      const pool = canonicalPatternPool(family, pools);
      for (const v of family.variants) {
        const forms = skdVisualLesson.variants(v, pool);
        if (!forms.length || forms.some(({ format, example, exercises }) => {
          const all = [example.q, ...exercises];
          return !example.rule || !exercises.length || new Set(all.map(questions.key)).size !== all.length ||
            all.some(q => !q.explanation || !isActiveQuestion(q) || !questions.valid(q) ||
              skdPatterns.of(q)?.id !== v.id || skdVisualLesson.formatOf(q, v) !== format ||
              !planQIndex().has(questions.resolve(q.id)));
        })) missing.push(v.id);
        else complete++;
        offerings += forms.length;
        if (cat === 'TKP' && forms.some(({ example: { q } }) =>
          skdStudy.feedback(q, q.ans).comparison.includes('belum tersedia lengkap'))) contrasts.push(v.id);
      }
    }
  }
  for (const t of active) {
    const keys = new Set();
    for (const step of referenceLessonSteps(t)) {
      const key = String(step.html || step.tips?.join(' ') || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      if (key && keys.has(key)) duplicates.push({ id: t.id, chapter: step.title });
      keys.add(key);
    }
  }
  return { topics: topics.length, groups: topics.flatMap(t => skdCanonicalPatternGroups(t)).length,
    complete, offerings, missing, contrasts, duplicates,
    skdModules: official.length, unlinked: official.filter(t => !linked.has(t.id)).map(t => t.id),
    skbModules: books.length,
    emptyModules: active.filter(t => !referenceLessonSteps(t).some(st => st.html?.trim() || st.tips?.length)).map(t => t.id) };
})()
`, ctx, { filename: 'audit-materi-pola' });
for (const bucket of [...skd, 'SKB_AUDITOR', 'PSIKOTES_AUDITOR']) {
  const active = app.activeBank(bucket);
  const candidates = skd.includes(bucket) ? app.interleaveTryoutPool(bucket) : active;
  for (const q of candidates) inspect(q, bucket);
  const rows = candidates.map(q => findings.get(q.id));
  summary.buckets[bucket] = {
    active: active.length, candidates: candidates.length,
    structuralErrors: count(active, q => !app.questions.valid(q) || q.options.length !== 5 ||
      !q.explanation.trim() || (bucket !== 'PSIKOTES_AUDITOR' &&
      q.scores.slice().sort().join('') !== (bucket === 'SKD_TKP' ? '12345' : '00005'))),
    packs: bucket === 'PSIKOTES_AUDITOR' ? app.PSI_TRYOUT_SETS.map(app.skbPsikotesAuditorPack)
      .filter(pack => pack.questions.length).length : app.packsFor(bucket).length,
    skills: frequency(rows.map(r => r.skill || 'lainnya')),
    hots: count(rows, r => r.hots),
    explicit: count(rows, r => r.explicit),
    explicitConflict: count(rows, r => r.explicit && r.flags.includes('cek-huruf')),
    bareConflict: count(rows, r => r.flags.includes('hanya-huruf') && r.flags.includes('cek-huruf')),
    sourceLinks: count(rows, r => r.sourceLink), flags: frequency(rows.flatMap(r => r.flags))
  };
}

// Uji bias panjang. Bila seri, gunakan nilai harapan dari pilihan terpanjang.
function longestScore(q) {
  const sizes = q.options.map(s => strip(s).length);
  const top = Math.max(...sizes);
  const scores = q.scores.filter((_, i) => sizes[i] === top);
  return scores.reduce((sum, v) => sum + v, 0) / scores.length;
}
const measurement = app.prepareMeasureCycle(testDate);
const index = app.planQIndex();
const skdIndexed = [...index.values()].filter(q => skd.includes('SKD_' + q.category) && !q.nonKisi &&
  app.kisi2026.inScope(q, 'SKD_' + q.category));
summary.patternCoverage = {
  catalog: app.skdPatterns.entries.length,
  bank: Object.fromEntries(skd.map(bucket => [bucket, app.activeBank(bucket).filter(q => !app.skdPatterns.of(q)).map(q => q.id)])),
  learning: { total: skdIndexed.length, missing: skdIndexed.filter(q => !app.skdPatterns.of(q)).map(q => q.id) }
};
summary.measure = measurement.state ? {
  unique: new Set(Object.values(measurement.state.forms).flat()).size,
  days: Object.entries(measurement.state.forms).map(([day, ids]) => ({
    day, count: ids.length, inCandidates: count(ids, id => findings.has(id)),
    flagsInCandidates: frequency(ids.flatMap(id => findings.get(id)?.flags || [])),
    tkpLongest: ids.map(id => index.get(id)).filter(q => q.category === 'TKP')
      .reduce((n, q) => n + longestScore(q), 0)
  }))
} : measurement.missing;
const full = app.packsFor('SKD_FULL');
const runs = [];
const fullPatterns = new Set();
let firstShortage = null;
for (const { key } of full) {
  // Bangun ulang daftar seperti saat menekan Mulai. Seluruh butir dianggap dibuka.
  const pack = app.preparePack(app.findPack(key));
  const qs = pack.questions;
  assert.equal(pack.minutes, 100);
  assert.equal(new Set(qs.map(q => q.id)).size, 110);
  assert.deepEqual(frequency(qs.map(q => q.category)), { TWK: 30, TIU: 35, TKP: 45 });
  const score = qs.filter(q => q.category === 'TKP').reduce((n, q) => n + longestScore(q), 0);
  runs.push({
    key, repeated: count(qs, app.seenBefore), novel: count(app.unseenInSession(qs), Boolean),
    labels: new Set(qs.map(q => findings.get(q.id).skill)).size,
    vocabulary: count(qs, q => findings.get(q.id).flags.includes('kosakata-numerik')),
    tkpShortest: qs.filter(q => q.category === 'TKP').reduce((n,q) => n + ctx.CPNSProgress.optionShape(q).short, 0),
    tkpLongest: score
  });
  qs.forEach((q, i) => {
    fullPatterns.add(app.skdPatterns.of(q)?.id);
    findings.get(q.id).positions.push('P' + pack.no + '-N' + (i + 1));
    expose(q);
  });
  if (!firstShortage) {
    const { missing } = app.prepareMeasureCycle(testDate);
    if (missing?.length) firstShortage = { after: pack.no, missing };
  }
}
summary.full = {
  runs, unique: app.seen.size, firstShortage,
  missingPatterns: app.skdPatterns.entries.map(p => p.id).filter(id => !fullPatterns.has(id)),
  tkpShortestMean: runs.reduce((n,r) => n + r.tkpShortest, 0) / runs.length,
  tkpLongestMean: runs.reduce((n, r) => n + r.tkpLongest, 0) / runs.length,
  tkpLongestAtLeast166: count(runs, r => r.tkpLongest >= 166)
};
resetSeen();
summary.dedicatedTkp = app.packsFor('SKD_TKP').map(pack => {
  const qs = app.preparePack(pack).questions;
  const at45 = metric => qs.reduce((n, q) => n + ctx.CPNSProgress.optionShape(q)[metric], 0) * 45 / qs.length;
  qs.forEach(expose);
  return { key: pack.key, longestAt45: at45('long'), shortestAt45: at45('short') };
});
resetSeen();
const coverageQuestions = new Set();
summary.coverageSeries = Object.fromEntries(['SKD_FULL', ...skd].map(group => {
  const series = app.skdCoveragePacks.forGroup(group);
  const covered = new Set();
  const topics = group === 'SKD_FULL' ? 21 : { SKD_TWK: 5, SKD_TIU: 10, SKD_TKP: 6 }[group];
  for (const { key } of series.packs) {
    const pack = app.preparePack(app.findPack(key));
    const qs = pack.questions;
    const full = group === 'SKD_FULL';
    const expected = full ? { TWK: 30, TIU: 35, TKP: 45 } : { [group.slice(4)]: { TWK: 30, TIU: 35, TKP: 45 }[group.slice(4)] };
    assert.equal(pack.minutes, full ? 100 : qs.length, key);
    assert.deepEqual(frequency(qs.map(q => q.category)), expected, key);
    for (const q of qs) {
      const pattern = app.skdPatterns.of(q);
      assert.ok(pattern && app.kisi2026.inScope(q, 'SKD_' + q.category) && !q.nonKisi && !q.measureOnly, q.id);
      assert.ok(!coverageQuestions.has(q.id), 'ID berulang antarseri Cakupan Pola: ' + q.id);
      coverageQuestions.add(q.id);
      covered.add(pattern.id);
    }
    const tested = new Set(qs.map(q => app.skdPatterns.of(q).id));
    assert.equal(new Set(qs.map(q => app.skdPatterns.of(q).skill)).size, topics, key);
    assert.equal(tested.size, pack.patternIds.length, key);
    assert.ok(pack.patternIds.every(id => tested.has(id)), key);
    const tkp = qs.filter(q => q.category === 'TKP');
    assert.ok(['long', 'short'].every(metric => tkp.reduce((sum, q) => sum + ctx.CPNSProgress.optionShape(q)[metric], 0) < 166), key);
    qs.forEach(expose);
  }
  assert.equal(covered.size, series.total, group);
  assert.equal(series.missing.length, 0, group);
  resetSeen();
  return [group, { packages: series.packs.length, topics, patterns: covered.size, total: series.total }];
}));
summary.coverageUnique = coverageQuestions.size;

const categories = ['SKD_FULL', ...skd];
const ordinary = full.concat(...skd.map(group => app.packsFor(group)));
const coverage = categories.flatMap(group => app.skdCoveragePacks.forGroup(group).packs);
const extras = [app.skdHotsPack(), ...categories.map(group => app.skdUltraPack(group)),
  ...app.tiuEnrichmentPacks('SKD_FULL', full), ...app.tiuEnrichmentPacks('SKD_TIU')];
const outsideIds = new Set(app.NON_KISI_BANK.map(q => q.id));
const outsideKeys = new Set(app.NON_KISI_BANK.map(app.questions.key));
const outside = q => q.nonKisi || outsideIds.has(q.id) || outsideKeys.has(app.questions.key(q)) ||
  !app.kisi2026.inScope(q, 'SKD_' + q.category) || !!app.kisi2026.nonKisiReason(q, 'SKD_' + q.category);
const rotations = [];
for (const base of ordinary.concat(coverage, extras)) {
  const pack = app.preparePack(base);
  for (const q of pack.questions) assert.ok(!outside(q), pack.key + ': soal Non Kisi-Kisi ' + q.id);
  const firstPack = app.skdTryoutRotation.pick(pack, { seed: 'audit-first:' + pack.key });
  assert.ok(firstPack, pack.key + ': sesi pertama');
  app.skdTryoutRotation.remember(firstPack);
  const shuffled = app.skdTryoutRotation.pick(pack, { seed: 'audit-retry:' + pack.key });
  assert.ok(shuffled, pack.key + ': sesi ulang');
  for (const session of [firstPack, shuffled]) {
    const qs = session.questions;
    assert.equal(qs.length, pack.questions.length, pack.key);
    assert.equal(new Set(qs.map(app.questions.key)).size, qs.length, pack.key);
    assert.ok(qs.every(q => app.skdTryoutRotation.eligible(q) && app.isActiveQuestion(q) && !outside(q)), pack.key);
    if (pack.kind === 'FULL') {
      assert.deepEqual(frequency(qs.map(q => q.category)), { TWK: 30, TIU: 35, TKP: 45 }, pack.key);
      assert.deepEqual(frequency(qs.filter(q => q.category === 'TIU').map(app.tiuType)), { Verbal: 11, Numerik: 16, Figural: 8 }, pack.key);
      assert.equal(session.minutes, 100, pack.key);
    }
    if (pack.coverageSeries) assert.equal(
      JSON.stringify(qs.map(q => app.skdPatterns.of(q).id).sort()),
      JSON.stringify(pack.questions.map(q => app.skdPatterns.of(q).id).sort()), pack.key);
  }
  const prev = new Set(firstPack.questions.map(app.questions.key));
  const repeats = count(shuffled.questions, q => prev.has(app.questions.key(q)));
  assert.equal(shuffled.rotation.same, repeats, pack.key);
  rotations.push({ key: pack.key, questions: shuffled.questions.length, repeats, target: shuffled.rotation.target });
}
summary.randomTryout = {
  packages: rotations.length, regular: ordinary.length, coverage: coverage.length, extras: extras.length,
  maxFullRepeat: Math.max(...rotations.filter(row => row.questions === 110).map(row => row.repeats)),
  maxRepeat: Math.max(...rotations.map(row => row.repeats)),
  aboveTarget: rotations.filter(row => row.repeats > row.target)
};

summary.auditor = [];
for (let attempt = 1; attempt <= 3; attempt++) {
  const pack = app.preparePack(app.findPack('SKBFULL-SKB_AUDITOR'));
  summary.auditor.push({
    attempt, size: pack.questions.length, minutes: pack.minutes,
    repeated: count(pack.questions, app.seenBefore),
    novel: count(app.unseenInSession(pack.questions), Boolean)
  });
  pack.questions.forEach(expose);
}

const rows = [...findings].filter(([, r]) => r.flags.length);
summary.flagged = rows.length;
summary.orderTests = orderTests;
function report() {
  if (process.argv.includes('--check')) {
    for (const name of ['missing', 'contrasts', 'duplicates', 'unlinked', 'emptyModules']) {
      assert.deepEqual(Array.from(summary.materials[name]), [], 'Materi SKD/SKB · ' + name);
    }
    for (const [bucket, stats] of Object.entries(summary.buckets)) {
      assert.equal(stats.structuralErrors, 0, bucket);
    }
    for (const [bucket, ids] of Object.entries(summary.patternCoverage.bank)) {
      assert.equal(ids.length, 0, bucket + ' tanpa pola: ' + ids.join(', '));
    }
    const missing = summary.patternCoverage.learning.missing;
    assert.equal(missing.length, 0, 'Soal SKD pada indeks belajar tanpa pola: ' + missing.join(', '));
    assert.ok(full.length >= 23);
    assert.equal(summary.measure.unique, 330);
    assert.equal(summary.full.unique, full.length * 110, 'ID soal berulang dalam simulasi berurutan');
    assert.equal(summary.full.missingPatterns.length, 0, 'Pola absen di Tryout Lengkap: ' + summary.full.missingPatterns.join(', '));
    assert.ok(!firstShortage || firstShortage.after > 15, 'Pengukuran harus bisa dibuka setelah 15 paket penuh');
    assert.ok(summary.dedicatedTkp.every(p => p.longestAt45 < 166 && p.shortestAt45 < 166));
    assert.ok(runs.every(r => r.labels === 21 && r.tkpLongest < 166 && r.tkpShortest < 166));
    assert.ok(runs.slice(0,4).every(r => r.novel === 110), 'Pola berulang di empat paket awal');
    assert.equal(summary.randomTryout.aboveTarget.length, 0, JSON.stringify(summary.randomTryout.aboveTarget));
    assert.ok(Object.values(summary.transfer).every(Boolean));
    assert.equal(summary.flagged, 0, JSON.stringify(rows.slice(0, 5)));
  }
  if (!process.argv.includes('--csv')) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }
  console.log('id,kelompok,tipe,indikator,paket_dan_nomor_simulasi');
  for (const [id, r] of rows) {
    console.log([id, r.bucket, r.skill, r.flags.join(' '), r.positions.join(' ')]
      .map(v => '"' + String(v ?? '').replaceAll('"', '""') + '"').join(','));
  }
  console.error(JSON.stringify(summary, null, 2));
}

// Uji kode pindah perangkat hanya dengan progres sintetis di Map lokal.
async function checkTransfer() {
  const { logKey, measureKey, reviewKey } = ctx.CPNSProgress;
  const sample = {
    [logKey]: [{ at: testDate, type: 'ukur' }],
    [measureKey]: measurement.state || { at: testDate },
    [reviewKey]: { 'SKD-TIU-EB-273': { id: 'SKD-TIU-EB-273', stage: 0, attempts: 0, at: testDate, reason: 'baca', score: 0, due: testDate + 86400000 } }
  };
  for (const [key, value] of Object.entries(sample)) storage.set(key, JSON.stringify(value));
  const decoded = await ctx.Auth._fromCode(await ctx.Auth._toCode(false));
  summary.transfer = Object.fromEntries(Object.entries(sample).map(([key, value]) =>
    [key, JSON.stringify(decoded[key]) === JSON.stringify(value)]));
}
checkTransfer().then(report).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
