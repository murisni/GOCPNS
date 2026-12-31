const fs = require('fs');
const path = require('path');

// Read files
const jsCode = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');

console.log('Testing app.js syntax and critical function definitions...');
const hasRenderMateri = jsCode.includes('function renderMateri');
const hasRenderMateriDetail = jsCode.includes('function renderMateriDetail');
const hasMobileAppBar = jsCode.includes('Mobile App-Bar (Khusus Layar Kecil, Anti-Tumpang Tindih)');
const hasSegmentedSwitcher = jsCode.includes('Segmented Switcher Modern');

console.log({
  hasRenderMateri,
  hasRenderMateriDetail,
  hasMobileAppBar,
  hasSegmentedSwitcher
});

if (hasRenderMateri && hasRenderMateriDetail && hasMobileAppBar && hasSegmentedSwitcher) {
  console.log('✅ ALL RENDER CHECKS PASSED!');
} else {
  console.error('❌ SOME CHECKS FAILED!');
  process.exit(1);
}


/* Regression: mobile exam header is independent of question/scoring state. */
const assert = require('node:assert/strict');
const css = fs.readFileSync(path.join(__dirname, '../css/study-ui.css'), 'utf8');
new Function(jsCode); // Parse the complete application without starting it.
const section = (start, end) => {
  const from = jsCode.indexOf(start), to = jsCode.indexOf(end, from + start.length);
  assert.ok(from >= 0 && to > from, start);
  return jsCode.slice(from, to);
};
const line = prefix => {
  const found = jsCode.split('\n').find(text => text.startsWith(prefix));
  assert.ok(found, prefix);
  return found;
};
// Use the production header, timer and scoring markup with a small DOM double.
const runHeader = new Function('exam', '$', 'icon', 'timedMeasurement', 'isTrikPack', 'activeJalur', 'FULL_MIX',
  [line('const escText ='), line('const isPlanDiagnosticPack ='),
    section('const pad2 =', '/* ---------- ikon'),
    section('function paintTimer()', 'function renderExam()'),
    section('function scoreSummary()', '/* panel soal */'),
    'const html = renderExamHeader(exam); paintTimer(); paintScores(); return html;'
  ].join('\n'));
const full = ['TWK', 'TIU', 'TKP'].flatMap((cat, i) =>
  Array.from({length: [30, 35, 45][i]}, () => ({category: cat, scores: [5, 0, 0, 0, 0]})));
const makeState = (pack, qs = full, options = {}) => ({
  pack, qs, answers: Array(qs.length).fill(null), dontKnow: Array(qs.length).fill(false),
  remaining: 5996, elapsed: 4, finished: false, strict: false, instant: false, ...options
});
const render = state => {
  const els = Object.fromEntries(['#x-timer', '#x-scores', '#x-sub', '#x-finish'].map(id => [id, {}]));
  const before = JSON.stringify(state);
  const html = runHeader(state, id => els[id] || null, name => '<svg data-icon="' + name + '"></svg>',
    p => !!p.measure, p => !!p.trik, () => ({pg:{TWK:65,TIU:80,TKP:166}}), {TWK:30,TIU:35,TKP:45});
  assert.equal(JSON.stringify(state), before, 'header does not mutate exam or answers');
  for (const id of ['x-timer','x-scores','x-sub','x-fs-btn','x-finish']) {
    assert.equal(html.split('id="' + id + '"').length - 1, 1, id + ' remains unique');
  }
  assert.match(html, /App\.leaveExam\(\)/);
  assert.match(html, /App\.openMenu\(\)/);
  assert.match(html, /App\.toggleFullscreen\(\)/);
  return {html, els};
};
const diagnostic = {plan:true, planPhase:'diagnostic', mode:'SKD', kind:'FULL',
  title:'Tes Kelemahan Awal SKD · Hari 1', compose:'110 soal (30 TWK · 35 TIU · 45 TKP) untuk memetakan materi lemah'};
const testState = makeState(diagnostic);
testState.answers[0] = 0;
testState.dontKnow[1] = true;
const planning = render(testState);
assert.match(planning.html, /<h1[^>]*>Tes Awal SKD · Hari 1<\/h1>/);
assert.match(planning.html, /title="Tes Kelemahan Awal SKD · Hari 1"/);
assert.equal(planning.els['#x-sub'].textContent, '110 soal · TWK 30 · TIU 35 · TKP 45');
assert.match(planning.html, /id="x-defer"[^>]*App\.deferTryout\(\)/);
assert.match(planning.els['#x-timer'].innerHTML, /01:39:56/);
assert.match(planning.els['#x-scores'].innerHTML, /Terjawab.*?<b[^>]*>1<\/b>.*?\/110/s);
assert.match(planning.els['#x-scores'].innerHTML, /Tidak Tau.*?<b[^>]*>1<\/b>.*?\/110/s);
assert.doesNotMatch(planning.els['#x-scores'].innerHTML, />Skor</);
for (const cat of ['TWK','TIU','TKP']) {
  const n = full.filter(q => q.category === cat);
  const single = render(makeState({mode:'SKD', title:'Tryout ' + cat, compose:n.length + ' soal'}, n));
  assert.match(single.html, new RegExp('>Tryout ' + cat + '</h1>'));
  assert.equal(single.els['#x-sub'].textContent, n.length + ' soal');
  assert.match(single.html, /id="x-defer"/);
}
const strict = render(makeState({...diagnostic, plan:false, forceTimed:true}, full, {strict:true, remaining:600}));
assert.equal(strict.els['#x-sub'].textContent, 'Mode CAT Ketat · Opsi diacak');
assert.match(strict.els['#x-timer'].className, /badge-error/);
assert.doesNotMatch(strict.html, /id="x-defer"/);
assert.doesNotMatch(strict.els['#x-scores'].innerHTML, />Skor</);
const result = render(makeState(diagnostic, full, {finished:true}));
assert.equal(result.els['#x-sub'].textContent, 'Mode tinjau pembahasan');
assert.equal(result.els['#x-finish'].textContent, 'Lihat hasil');
assert.doesNotMatch(result.html, /id="x-defer"/);
assert.match(result.els['#x-scores'].innerHTML, />Skor</);
const assessment = render(makeState({title:'A & B <C>', mode:'PLAN', assessment:true}, full, {remaining:null}));
assert.match(assessment.html, />A &amp; B &lt;C&gt;<\/h1>/);
assert.match(assessment.html, /aria-label="Waktu berjalan"/);
assert.equal(assessment.els['#x-sub'].textContent, 'Tes akhir · Opsi diacak');
assert.match(css, /grid-template-areas:\s*"back heading menu"\s*"tools tools tools"/);
assert.match(css, /\.ui-exam-heading\s*\{[^}]*min-width:\s*0/);
assert.match(css, /\.ui-exam-title\s*\{[^}]*-webkit-line-clamp:\s*2/);
assert.match(css, /\.ui-exam-sub\s*\{[^}]*text-overflow:\s*ellipsis/);
assert.match(css, /\.ui-exam-scores\s*\{[^}]*overflow-x:\s*auto/);
console.log('✅ COMPACT EXAM HEADER: planning, TWK/TIU/TKP, strict, untimed and review checks passed.');
