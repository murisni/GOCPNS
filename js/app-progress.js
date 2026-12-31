/* Pengukuran mandiri, laporan harian, dan pengulangan dari hasil latihan. */
const progressTools = window.CPNSProgress;
let cachedMeasure, measurePatterns = new Set(), measureIds = new Set();
const measureFingerprints = new WeakMap();
const dailyDateLabel = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dailyTimeLabel = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' });
const progressId = () => globalThis.crypto?.randomUUID?.() || (Date.now() + '-' + Math.random().toString(36).slice(2));
// Riwayat lama tidak menyimpan penyebab selesai. Jika masih kosong, jangan
// menganggap waktu habis hanya berdasarkan skor atau durasi perkiraan.
const completedAttempt = r => r.empty === 0 || (r.timeExpired === true && r.empty < r.max / 5);
const independentTryout = r => !r.measureDay && !r.blindSkd && !r.planningDiagnostic &&
  !r.patternRecheck && completedAttempt(r) && !r.assisted && r.strict &&
  r.policy === 'no-live-score-v125' && r.novel * 5 === r.max;
function unseenInSession(qs, review = false) {
  const used = new Set();
  return qs.map(q => {
    // Authored rechecks share a method, including numeric templates, but use a new item.
    const authoredReview = review && q.reviewOnly && q.materiId;
    const pattern = authoredReview ? questions.key(q) : questions.pattern(q);
    const fresh = !seenBefore(q) && (authoredReview || !seenPatterns.has(pattern)) && !used.has(pattern);
    used.add(pattern);
    return fresh;
  });
}

function measureState() {
  if (cachedMeasure === undefined) {
    cachedMeasure = store.get(progressTools.measureKey, null);
    measureIds = new Set(Object.values(cachedMeasure?.forms || {}).flat());
    measurePatterns = new Set(cachedMeasure?.patterns || []);
  }
  return cachedMeasure;
}
function storeMeasure(state) {
  const previous = measureState();
  store.set(progressTools.measureKey, state);
  cachedMeasure = undefined;
  if (previous?.forms !== state?.forms || previous?.patterns !== state?.patterns) invalidateBankPools();
}
function inMeasureBank(q) {
  if (!measureState() || !['TWK', 'TIU', 'TKP'].includes(q.category)) return false;
  return measureIds.has(questions.resolve(q.id)) || measurePatterns.has(measureFingerprint(q));
}
const AUDITOR_MEASURE_KEY = 'SKB-UKUR-AUDITOR-2026-1';
const timedMeasurement = pack => Boolean(pack?.measureDay || pack?.auditorMeasure || pack?.blindSkd);

function auditorMeasurePack() {
  const pool = (BANK.SKB_AUDITOR || []).filter(q => q.auditorMeasureOnly && q.measureOnly && !q.pendingReview &&
    questions.valid(q) && kisi2026.inScope(q, 'SKB_AUDITOR'));
  const ordered = shuffle(pool, AUDITOR_MEASURE_KEY);
  if (ordered.length !== 100 || !unseenInSession(ordered).every(Boolean) || results[AUDITOR_MEASURE_KEY]) return null;
  return { key: AUDITOR_MEASURE_KEY, group: 'SKB_AUDITOR', skbBucket: 'SKB_AUDITOR', kind: 'SKB', mode: 'SKB',
    title: 'Pengukuran CAT Auditor Ahli Pertama', compose: '100 soal baru · 90 menit · CAT ketat', returnHash: '#/skb/SKB_AUDITOR',
    minutes: 90, auditorMeasure: true, forceTimed: true, preserveMix: true, questions: ordered };
}

function auditorMeasureHTML() {
  const res = results[AUDITOR_MEASURE_KEY]?.last;
  const draft = activeExamSummary(s => s.pack.key === AUDITOR_MEASURE_KEY);
  const ready = !res && !draft && auditorMeasurePack();
  return `<section class="home-skd-target mb-4" aria-label="Pengukuran CAT Auditor">
    <div><h2>Pengukuran CAT Auditor</h2>
      <p>${res ? `Hasil percobaan pertama · <strong>${res.score}/${res.max}</strong>` :
        draft ? `Sesi tersimpan · ${draft.handled}/${draft.total} soal dijawab` :
        ready ? '100 soal cadangan baru · 90 menit · tanpa Hint' : 'Cadangan untuk pengukuran sudah pernah dibuka.'}</p>
    </div>
    ${draft ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.resumeExamDraft('${AUDITOR_MEASURE_KEY}')">Lanjutkan</button>` :
      ready ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.openStart('${AUDITOR_MEASURE_KEY}')">Mulai pengukuran</button>` : ''}
  </section>`;
}
function measureFingerprint(q) {
  if (!measureFingerprints.has(q)) measureFingerprints.set(q, hashStr(questions.pattern(q)));
  return measureFingerprints.get(q);
}
function measurePackKey(state, day) { return 'UKUR-' + state.at + '-' + day; }
function measureStamp(qs) {
  return String(hashStr(qs.map(q => JSON.stringify([q.id, questions.key(q), q.options, q.scores, q.revision || 0])).join('\n')));
}
function measureSeenPatterns(index = planQIndex()) {
  const excluded = new Set(seenPatterns);
  const saved = store.get('cpns_seen_qids_v2', []);
  for (const id of new Set([...seen, ...(Array.isArray(saved) ? saved : [])])) {
    const q = index.get(questions.resolve(id));
    if (q) excluded.add(questions.pattern(q));
  }
  return excluded;
}
function prepareMeasureCycle(at = Date.now()) {
  const index = planQIndex(), excluded = measureSeenPatterns(index);
  const block = q => { if (q) excluded.add(questions.pattern(q)); };
  for (const draft of Object.values(loadExamDraftsMap())) {
    for (const item of draft.qs || []) block(item?.raw || index.get(questions.resolve(item?.id)));
  }
  for (const ids of Object.values(planQ?.sets || {})) {
    for (const id of ids || []) block(index.get(questions.resolve(id)));
  }
  for (const id of loadLessonDraft()?.queue || []) block(index.get(questions.resolve(id)));
  for (const t of MATERI) {
    for (const q of customQuestions(t)) block(q);
    for (const q of t.planningQuestions || []) block(q);
    for (const step of t.patterns || []) {
      block(step.example);
      for (const q of step.quiz || []) block(q);
    }
  }
  const pools = Object.fromEntries(Object.keys(progressTools.blueprint).map(c => {
    const bucket = 'SKD_' + c;
    const dedicated = (BANK[bucket] || []).filter(q => q.measureOnly && !q.blindSkd && questions.valid(q) && !inMeasureBank(q) && kisi2026.inScope(q, bucket));
    const general = advancedSkdPool(bucket).filter(q => !q.tiuPatternTryout);
    return [c, dedicated.concat(general).filter(q => !q.casePattern && isPlanningSkdQuestion(q))];
  }));
  const built = progressTools.measuredForms({
    pools, excluded, pattern: questions.pattern,
    skill: (q, c) => kisi2026.skill(q, 'SKD_' + c),
    order: (qs, suffix) => shuffle(qs, at + ':ukur:' + suffix)
  });
  if (!built.forms) return built;
  const stamps = {}, patterns = [];
  for (const day of progressTools.days) {
    const qs = built.forms[day].map(id => index.get(id));
    stamps[day] = measureStamp(qs);
    patterns.push(...qs.map(measureFingerprint));
  }
  return { state: { at, edition: progressTools.edition, forms: built.forms, stamps, patterns, attempts: {}, results: {} } };
}
function recordDaily(activity) {
  const at = activity.at || Date.now();
  const old = store.get(progressTools.logKey, []);
  const event = { ...activity, at, id: activity.id || progressId() };
  store.set(progressTools.logKey, progressTools.mergeDaily(old, [event]));
}

const DAILY_FOCUS_KEY = 'cpns_daily_focus_v1';
const focusAttempt = () => store.get(DAILY_FOCUS_KEY, null);

function focusPattern(q) {
  const bucket = ['TWK', 'TIU', 'TKP'].includes(q.category) ? 'SKD_' + q.category : bucketOfId[q.id];
  if (!bucket) return null;
  if (bucket.startsWith('SKD_')) {
    const pattern = skdPatterns.of(q);
    return pattern && { bucket, skill: pattern.skill, patternId: pattern.id, key: pattern.id };
  }
  const skill = kisi2026.skill(q, bucket);
  if (!skill) return null;
  const family = /^(tiu-pola-|tiu-enrich-)/.test(q.fam || '') ? q.fam : '';
  const method = family || q.hintKind || '';
  return { bucket, skill, family, method, key: [bucket, skill, method].join(':') };
}

function recordDailyFocus(run, result, at = Date.now()) {
  if (run.pack.dailyFocus) {
    const previous = focusAttempt();
    if (previous?.session !== run.pack.dailyFocus || !result.answered) return;
    const proof = { date: progressTools.dateKey(at), total: run.qs.length, points: result.total,
      right: result.correct ?? run.qs.filter((q, i) => q.scores[run.answers[i]] === 5).length,
      seconds: run.elapsed, assisted: Boolean(run.assisted || run.pauseUsed),
      fresh: run.fresh.filter(Boolean).length };
    store.set(DAILY_FOCUS_KEY, { ...previous, proof });
    return;
  }
  const auditor = run.pack.skbBucket === 'SKB_AUDITOR' && !run.pack.psiAuditor &&
    (run.pack.kind === 'SKB' || run.pack.planPhase === 'final');
  const skd = run.pack.mode === 'SKD' && !run.pack.adaptive &&
    (run.pack.measureDay || ['SKD_FULL', 'SKD_TIU', 'SKD_TWK', 'SKD_TKP'].includes(run.pack.group)) &&
    (!run.pack.plan || run.pack.planPhase !== 'learn');
  if (!skd && !auditor) return;
  const groups = new Map();
  run.qs.forEach((q, i) => {
    const answered = Number.isInteger(run.answers[i]);
    const dontKnow = run.dontKnow?.[i];
    const seconds = run.spent?.[i] || 0;
    const pattern = focusPattern(q);
    if (!pattern) return;
    const score = answered && !dontKnow ? q.scores[run.answers[i]] : 0;
    const slow = auditor ? seconds > 90 : isSlowSkdQuestion(q, seconds);
    const effort = (5 - score) + (slow ? 2 : 0) + (dontKnow ? 1 : 0);
    const current = groups.get(pattern.key) || { ...pattern, total: 0, missed: 0, slow: 0, weight: 0, worst: 0 };
    current.total++;
    current.missed += Number(score < 5);
    current.slow += Number(slow);
    current.weight += effort;
    if (effort > current.worst) Object.assign(current, { worst: effort, question: q.id });
    groups.set(pattern.key, current);
  });
  const best = [...groups.values()].filter(group => group.weight > 0)
    .sort((a,b) => b.weight - a.weight || b.missed - a.missed || b.worst - a.worst)[0];
  store.set(DAILY_FOCUS_KEY, { session: run.sessionId || progressId(), title: run.pack.title, at, best });
}

function dailyFocusDrill(current = focusAttempt()) {
  const focus = current?.best;
  if (!focus || current.proof?.date === progressTools.dateKey()) return null;
  const source = planQIndex().get(questions.resolve(focus.question));
  if (!source) return null;
  // Fokus lama hanya menyimpan ID soal. Cari ulang polanya pada katalog aktif.
  if (focus.bucket.startsWith('SKD_')) {
    const pattern = skdPatterns.of(source);
    if (!pattern || 'SKD_' + pattern.cat !== focus.bucket) return null;
    const sourceKey = questions.key(source);
    const pool = skdSummary.freshForPattern(pattern).filter(q => questions.key(q) !== sourceKey);
    const picked = shuffle(pool, current.session + ':fokus:' + progressTools.dateKey()).slice(0, 5);
    if (!picked.length) return null;
    return { key: 'HARIINI-' + current.session, dailyFocus: current.session, patternId: pattern.id,
      title: 'Fokus Hari Ini · ' + pattern.title, compose: picked.length + ' soal baru',
      kind: 'LATIHAN', mode: 'LATIHAN', group: focus.bucket, questions: picked,
      preserveMix: true, noHistory: true, minutes: 0, returnHash: '#/' };
  }
  const topic = materiForQuestionBest(source, focus.bucket);
  const candidates = [...(BANK[focus.bucket] || []), ...(topic?.planningQuestions || []),
    ...(topic?.patterns || []).flatMap(step => step.quiz)];
  const picked = [], used = new Set(), reserved = new Set(reservedFinalKeys());
  for (const q of shuffle(candidates, current.session + ':fokus:' + progressTools.dateKey())) {
    if (q.id === source.id || !isActiveQuestion(q) || seenBefore(q) || !questions.valid(q)) continue;
    const tag = focusPattern(q);
    if (!tag || tag.bucket !== focus.bucket || tag.skill !== focus.skill ||
      (focus.method && tag.method !== focus.method)) continue;
    const id = questions.key(q);
    if (used.has(id) || reserved.has(id)) continue;
    used.add(id);
    picked.push(q);
    if (picked.length === 5) break;
  }
  if (!picked.length) return null;
  return { key: 'HARIINI-' + current.session, dailyFocus: current.session, title: 'Fokus Hari Ini · ' + (focus.method ? source.sub : (focusLabel(focus) || source.sub)),
    compose: picked.length + ' soal baru', kind: 'LATIHAN', mode: 'LATIHAN', group: focus.bucket,
    questions: picked, preserveMix: true, noHistory: true, minutes: 0, returnHash: '#/' };
}

function focusLabel(focus) {
  return skdStudy.syllabus[focus.bucket.slice(4)]?.find(([id]) => id === focus.skill)?.[1];
}

function dailyFocusHTML({ standalone = false } = {}) {
  const current = focusAttempt();
  const selected = current?.best;
  const q = selected && planQIndex().get(questions.resolve(selected.question));
  const pattern = q && selected.bucket.startsWith('SKD_') && skdPatterns.of(q);
  const topic = q && !pattern && materiForQuestionBest(q, selected.bucket);
  const href = pattern ? skdPatternLink(pattern) : topic && '#/materi/' + encodeURIComponent(topic.id);
  const label = pattern?.title || (selected?.method ? q?.sub : selected && focusLabel(selected)) || q?.sub;
  const draft = current && activeExamSummary(s => s.pack.dailyFocus === current.session);
  const drill = q && !draft && dailyFocusDrill(current);
  const proof = current?.proof?.date === progressTools.dateKey() ? current.proof : null;
  return `<section class="home-feature-card home-feature-focus" aria-labelledby="home-daily-focus-title"${standalone ? '' : ' inert'}>
    <div class="home-feature-copy">
      <h2 id="home-daily-focus-title">Fokus Hari Ini</h2>
      ${q && label ? `<p><strong>${esc(label)}</strong> · ${esc(current.title)}</p>
        <p>${selected.missed}/${selected.total} soal kehilangan poin${selected.slow ? ' · ' + selected.slow + ' melewati batas waktu latihan' : ''}.</p>` :
        current ? '<p>Hasil terakhir sudah terkendali. Cek kemampuan dengan paket campuran berikutnya.</p>' :
        '<p>Selesaikan satu tryout untuk mendapat rekomendasi latihan dari hasil Anda.</p>'}
      ${pattern && !proof && !drill && !draft ? '<p>Soal baru untuk pola ini sudah habis. Buka materi untuk mengulang contoh.</p>' : ''}
      ${proof ? `<p>Latihan hari ini · ${proof.points}/${proof.total * 5} poin · ${proof.right}/${proof.total} soal skor penuh · ${proof.fresh} soal baru${proof.seconds ? ' · ' + fmtClock(proof.seconds) : ''} · ${proof.assisted ? 'dengan bantuan' : 'mandiri'}</p>` : ''}
    </div>
    <img class="home-feature-art" src="img/home-fokus-hari-ini.webp" width="288" height="288" alt="" draggable="false">
    <div class="home-feature-actions">
      ${href ? `<a class="btn btn-outline btn-sm" href="${href}">Buka materi</a>` : ''}
      ${draft || drill ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.startDailyFocus()">${draft ? 'Lanjutkan latihan' : 'Latih ' + drill.questions.length + ' soal baru'}</button>`
        : `<a class="btn btn-primary btn-sm" href="${proof && !standalone ? '#/progres' : '#/tryout'}">${proof && !standalone ? 'Buka Progres' : 'Buka Tryout'}</a>`}
    </div>
  </section>`;
}

function startDailyFocus() {
  const current = focusAttempt();
  const draft = current && activeExamSummary(s => s.pack.dailyFocus === current.session);
  if (draft) { App.resumeExamDraft(draft.pack.key); return; }
  const pack = dailyFocusDrill(current);
  if (!pack) { toast('Belum ada soal baru untuk fokus ini.'); return; }
  startExam(pack, { instant: false });
}

const QUESTION_REPORT_KEY = 'cpns_question_reports_v1';
const questionReportTypes = {
  ambigu: 'Soal atau opsi ambigu',
  skor: 'Kunci, skor, atau pembahasan',
  tampilan: 'Teks, tabel, atau gambar rusak',
  lainnya: 'Lainnya'
};
const questionReports = () => store.get(QUESTION_REPORT_KEY, []);

function openQuestionReport() {
  const q = exam?.qs?.[exam.idx];
  if (!q) return;
  const pack = exam.pack;
  const saved = questionReports().find(item => item.id === q.id && item.pack === pack.key);
  const d = planDlg('dlg-question-report');
  d.setAttribute('aria-labelledby', 'question-report-title');
  d.innerHTML = `<div class="modal-box study-question-report">
    <h3 id="question-report-title" class="font-extrabold text-lg">Lapor soal</h3>
    <p class="text-sm mt-1">${esc(pack.title)} · Soal ${q.no || exam.idx + 1} · ${esc(q.id)}</p>
    <form class="flex flex-col gap-2 mt-3">
      <label for="question-report-type">Jenis masalah</label>
      <select id="question-report-type" class="select select-bordered">
        ${Object.entries(questionReportTypes).map(([key,label])=>`<option value="${key}"${saved?.type === key ? ' selected' : ''}>${esc(label)}</option>`).join('')}
      </select>
      <label for="question-report-note">Bagian yang perlu diperiksa</label>
      <textarea id="question-report-note" class="textarea textarea-bordered" maxlength="500" rows="3" placeholder="Misalnya, opsi skor 4 dan 5 menyarankan tindakan yang sama.">${escText(saved?.note || '')}</textarea>
      <p class="text-sm text-base-content/70">Tersimpan di perangkat ini. Salin laporan dari Profil saat ingin membagikannya.</p>
      <div class="modal-action">
        <button type="submit" class="btn btn-primary">Simpan laporan</button>
        <button type="button" class="btn" data-close-report>Batal</button>
      </div>
    </form>
  </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  d.querySelector('[data-close-report]').onclick = () => d.close();
  // Simpan urutan opsi yang dilihat agar keluhan tentang huruf tetap bisa dilacak.
  const entry = { id: q.id, no: q.no || exam.idx + 1, pack: pack.key, title: pack.title, revision: q.revision || 0,
    optionOrder: q.options.map((_, i) => q._letterMap ? q._letterMap.indexOf(i) : i) };
  d.querySelector('.modal-box form').onsubmit = ev => {
    ev.preventDefault();
    const type = d.querySelector('#question-report-type').value;
    if (!Object.hasOwn(questionReportTypes, type)) return;
    const note = d.querySelector('#question-report-note').value.trim().slice(0, 500);
    const items = questionReports().filter(item => item.id !== q.id || item.pack !== pack.key);
    store.set(QUESTION_REPORT_KEY, [{ ...entry, type, note, at: Date.now() }, ...items].slice(0, 100));
    d.close();
    toast('Laporan soal tersimpan di Profil.');
  };
  if (!d.open) d.showModal();
}

function openQuestionReports() {
  const rows = questionReports();
  const d = planDlg('dlg-question-reports');
  d.setAttribute('aria-labelledby', 'question-report-list-title');
  d.innerHTML = `<div class="modal-box">
    <h3 id="question-report-list-title" class="text-lg font-extrabold">Laporan soal (${rows.length})</h3>
    <p class="text-sm my-2">${rows.length ? 'Salin catatan ini untuk dibagikan ke pengelola GOCPNS.' : 'Gunakan tombol Lapor soal pada halaman ujian.'}</p>
    ${rows.length ? `<textarea readonly rows="9" class="textarea textarea-bordered w-full" aria-label="Isi laporan soal">${escText(rows.map(row => {
      const order = row.optionOrder.map((original,i)=> LETTERS[i] + ' berasal dari ' + LETTERS[original]).join(', ');
      return `${row.id} · ${row.title} · No. ${row.no} · Revisi ${row.revision}\n${questionReportTypes[row.type] || 'Lainnya'}\nUrutan tampil: ${order}${row.note ? '\n' + row.note : ''}`;
    }).join('\n\n'))}</textarea>` : ''}
    <div class="modal-action"><form method="dialog"><button class="btn">Tutup</button></form></div>
  </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  if (!d.open) d.showModal();
}
function dailyReportButton() {
  return '<button type="button" class="btn btn-outline btn-sm" onclick="App.openDailyReport()">Laporan Harian</button>';
}
function paintDailyReport(key = progressTools.dateKey()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !Number.isFinite(new Date(key + 'T12:00:00').getTime())) key = progressTools.dateKey();
  const today = progressTools.dateKey(), date = new Date(key + 'T12:00:00');
  const activities = progressTools.mergeDaily(store.get(progressTools.logKey, []))
    .filter(e => progressTools.dateKey(e.at) === key).reverse();
  const labels = { baca: 'Materi dibaca', kuis: 'Kuis materi', tes: 'Latihan atau tryout', ukur: 'Tes pengukuran', ulang: 'Uji ulang kelemahan' };
  const d = planDlg('dlg-daily-report');
  d.setAttribute('aria-labelledby', 'daily-report-title');
  d.innerHTML = `<div class="modal-box study-progress-modal">
    <header class="study-progress-title"><div><h2 id="daily-report-title">Laporan Harian</h2><p>Materi dan skor yang tercatat setiap hari.</p></div>
      <form method="dialog"><button class="btn btn-sm btn-ghost" aria-label="Tutup laporan harian">×</button></form></header>
    <div class="study-progress-dates">
      <button class="btn btn-ghost btn-sm" type="button" aria-label="Tanggal sebelumnya" onclick="App.openDailyReport('${progressTools.dateKey(progressTools.dateOffset(date, -1))}')">←</button>
      <label class="study-progress-date"><span class="sr-only">Pilih tanggal laporan</span><input type="date" value="${key}" max="${today}" onchange="App.openDailyReport(this.value)" /></label>
      <button class="btn btn-ghost btn-sm" type="button" aria-label="Tanggal berikutnya" ${key >= today ? 'disabled' : ''} onclick="App.openDailyReport('${progressTools.dateKey(progressTools.dateOffset(date, 1))}')">→</button>
    </div>
    <section aria-label="Aktivitas pada tanggal yang dipilih">
      <h3 class="font-bold">${esc(dailyDateLabel.format(date))}</h3>
      ${activities.length ? `<ul class="study-progress-list">${activities.map(e => `<li>
        <div><small>${esc(dailyTimeLabel.format(e.at))} · ${labels[e.kind]}</small><strong>${esc(e.title)}</strong>
          ${e.detail ? `<span>${esc(e.detail)}</span>` : ''}</div>
        <div class="study-progress-points">${e.max ? `<strong>${e.score}/${e.max}</strong>` : 'Dibaca'}
          ${e.assisted ? '<small>Berbantuan</small>' : ''}${e.seconds ? `<small>${fmtClock(e.seconds)}</small>` : ''}</div>
      </li>`).join('')}</ul>` : '<p class="study-progress-empty">Belum ada aktivitas yang tercatat pada tanggal ini.</p>'}
    </section>
  </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  if (!d.open) d.showModal();
}
function measuredTargetProgress(state) {
  const results = state?.edition === progressTools.edition ? state.results : null;
  const completed = progressTools.days.map(day => ({ day, result: results?.[day] }))
    .filter(({ result }) => !result?.invalid && result?.max === 550 &&
      Number.isFinite(result.score) && result.score >= 0 && result.score <= result.max);
  const latest = completed.at(-1);
  if (!latest) return null;
  const gap = SKD_TARGET - latest.result.score;
  const previous = completed.at(-2);
  const message = gap > 0 ? `Kurang ${gap} poin dari target ${SKD_TARGET}.`
    : previous?.result.score >= SKD_TARGET ? 'Dua tes pengukuran terakhir mencapai target.'
    : 'Target tercapai pada tes ini. Uji lagi pada paket berikutnya.';
  return { ...latest, gap, message };
}
function homeSkdTargetHTML() {
  const state = measureState(), latest = measuredTargetProgress(state);
  return `<section class="home-feature-card" aria-labelledby="home-skd-target-title">
    <div class="home-feature-copy">
      <h2 id="home-skd-target-title">Target SKD ${SKD_TARGET}</h2>
      <p>${latest ? `Hari ${latest.day} · <strong>${latest.result.score}/${latest.result.max}</strong>. ${latest.message}`
        : 'Ketahui skor awalmu lewat tes 110 soal baru dalam 100 menit.'}</p>
      ${latest ? `<progress class="home-feature-progress" value="${latest.result.score}" max="${latest.result.max}" aria-label="Skor pengukuran terakhir"></progress>` : ''}
    </div>
    <img class="home-feature-art" src="img/home-target-skd.webp" width="288" height="288" alt="" draggable="false">
    <div class="home-feature-actions">
      <a class="btn btn-primary btn-sm" href="#/planning">${state ? 'Lihat pengukuran' : 'Ukur skor awal'}</a>
    </div>
  </section>`;
}
function measureTargetHTML(state) {
  const latest = measuredTargetProgress(state);
  const targets = Object.entries(SKD_SECTION_TARGETS);
  const breakdown = targets.map(([category, target]) => `${category} ${target}`).join(' · ');
  const priority = latest?.gap > 0 ? targets.reduce((most, [category, target]) => {
    const score = latest.result.parts?.[category];
    if (!Number.isFinite(score)) return most;
    const shortfall = target - score;
    return shortfall > (most?.shortfall || 0) ? { category, shortfall } : most;
  }, null) : null;
  return `<div class="mt-3 rounded-xl border border-base-300 bg-base-200/60 p-3 text-sm">
    <p><b>Target latihan ${SKD_TARGET}/550</b> · Contoh pembagian ${breakdown}.</p>
    ${latest ? `<p class="mt-1">Skor hari ${latest.day} <b>${latest.result.score}/${latest.result.max}</b>. ${latest.message}</p>` : ''}
    ${priority ? `<p class="mt-1">Fokus berikutnya <b>${priority.category}</b>, kurang ${priority.shortfall} poin dari patokan bagian ini.</p>
      <button class="btn btn-outline btn-sm mt-2" type="button" onclick="App.openKelemahanMateri('${priority.category}')">Lihat topik ${priority.category} yang perlu dilatih</button>` : ''}
  </div>`;
}
function measureCardHTML() {
  const m = measureState(), baseline = m?.results?.[1];
  const current = m ? Math.max(1, progressTools.calendarDay(m.at)) : 1;
  const canRestart = !!m && (m.results?.[30] || m.edition !== progressTools.edition || progressTools.days.some(day => m.results?.[day]?.invalid));
  const rows = m ? progressTools.days.map(day => {
    const result = m.results?.[day], attempt = m.attempts?.[day];
    const available = (day === 1 || (current >= day && baseline && !baseline.invalid)) && !result;
    const delta = baseline && !baseline.invalid && result && !result.invalid && day !== 1 ? result.score - baseline.score : null;
    const info = result?.invalid ? 'Sesi tidak dapat dibandingkan' : result
      ? `${result.score}/${result.max}${delta == null ? '' : ' · ' + signedScore(delta) + ' poin dari hari 1'}`
      : available ? 'Siap dikerjakan' : dailyDateLabel.format(progressTools.dateOffset(m.at, day - 1));
    const parts = result && !result.invalid ? Object.entries(result.parts).map(([c, score]) =>
      `${c} ${score}${day !== 1 && baseline ? ' (' + signedScore(score - baseline.parts[c]) + ')' : ''}`).join(' · ') : '';
    return `<li><div><strong>Hari ${day}${day === 1 ? ' · Tes awal' : day === 15 ? ' · Tengah' : ' · Akhir'}</strong><span>${esc(info)}</span>
      ${parts ? `<small>${esc(parts)} · ${result.empty} kosong · ${fmtClock(result.seconds)} · ${esc(reviewDates.format(result.at))}</small>` : ''}</div>
      ${result && !result.invalid ? measureDetailButton(m, day) : ''}
      ${available ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.openMeasureDay(${day})">${attempt ? 'Lanjutkan' : 'Mulai tes'}</button>` : ''}</li>`;
  }).join('') : '';
  return `<section class="card bg-base-100 border border-base-300 p-4 mb-3 study-progress-card" aria-labelledby="measure-title">
    <div class="study-progress-title"><div><h2 class="font-extrabold" id="measure-title">Ukur Kemajuan SKD 30 Hari</h2>
    <p>Kerjakan 110 soal dalam 100 menit tanpa bantuan. Hari 1, 15, dan 30 memakai paket berbeda.</p></div>
    ${m ? `<span class="badge badge-outline">${m.results?.[30] ? 'Selesai' : 'Hari ' + current}</span>`
      : '<button class="btn btn-primary btn-sm" onclick="App.setupMeasure()">Siapkan tes</button>'}</div>
    ${measureTargetHTML(m)}
    ${rows ? `<ul class="study-progress-list">${rows}</ul>` : ''}
    <p class="mt-2 text-xs text-base-content/70">Paket disusun dengan komposisi sebanding. Perubahan dihitung dari percobaan pertama di setiap tes.</p>
    ${canRestart ? '<button type="button" class="btn btn-outline btn-sm mt-3 self-start" onclick="App.setupMeasure(true)">Mulai siklus baru</button>' : ''}
  </section>`;
}
async function setupMeasure(replace = false) {
  const old = measureState();
  if (old && !replace) { renderPlanning(); return; }
  const ok = await ask({ title: 'Siapkan pengukuran 30 hari?', text: 'Tiga paket akan dicadangkan. Hari 1 dimulai hari ini. Setiap tes diberi 100 menit dan hanya bisa dimulai satu kali.', ok: 'Siapkan paket' });
  if (!ok || measureState() !== old) return;
  const prepared = prepareMeasureCycle();
  if (!prepared.state) {
    const skill = prepared.missing?.[0]?.skill?.replace(/-/g, ' ');
    toast(skill ? 'Soal layak dan belum dilihat tidak cukup untuk tiga paket pada topik ' + skill + '.' : 'Belum cukup soal baru untuk tiga paket pengukuran.');
    return;
  }
  storeMeasure(prepared.state);
  renderPlanning();
}
async function openMeasureDay(day) {
  const m = measureState();
  if (!m || !progressTools.days.includes(day) || m.results[day] ||
    (day !== 1 && (progressTools.calendarDay(m.at) < day || !m.results?.[1] || m.results[1].invalid))) return;
  const key = measurePackKey(m, day);
  if (m.attempts[day]) {
    if (!App.resumeExamDraft(key)) {
      m.results[day] = { invalid: true, at: Date.now() };
      storeMeasure(m);
      renderPlanning();
    }
    return;
  }
  const index = planQIndex();
  const qs = m.forms[day].map(id => index.get(questions.resolve(id))).filter(Boolean);
  const wasExposed = () => {
    const excluded = measureSeenPatterns(index);
    return qs.some(q => seenBefore(q) || excluded.has(questions.pattern(q)));
  };
  const invalidate = () => {
    m.results[day] = { invalid: true, at: Date.now() };
    storeMeasure(m);
    toast('Paket sudah berubah atau pernah terbuka. Siapkan siklus baru untuk pengukuran.');
    renderPlanning();
  };
  if (m.edition !== progressTools.edition || qs.length !== 110 || qs.some(q => q.pendingReview) || measureStamp(qs) !== m.stamps[day] || wasExposed()) return invalidate();
  const ok = await ask({ title: 'Mulai tes mandiri Hari ' + day + '?', text: 'Waktu 100 menit tetap berjalan saat halaman ditutup atau ditinggalkan.', ok: 'Mulai sekarang' });
  if (!ok || measureState() !== m || m.attempts[day] || m.results[day]) return;
  if (wasExposed()) return invalidate();
  const at = Date.now(), deadline = at + progressTools.minutes * 60000;
  m.attempts[day] = { at, deadline };
  storeMeasure(m);
  if (exam && !exam.finished) saveExamDraft();
  startExam({
    key, group: 'UKUR_SKD', kind: 'FULL', mode: 'SKD', title: 'Pengukuran SKD · Hari ' + day,
    questions: qs, measureDay: day, measureAt: m.at, deadlineAt: deadline,
    forceTimed: true, preserveMix: true, returnHash: '#/planning', minutes: progressTools.minutes
  }, { strict: true, instant: false });
}
function measureDetailButton(state, day) {
  const run = examHistory.find(r => r.measureDay === day && r.packKey === measurePackKey(state, day) && r.patternResults);
  return run ? `<button type="button" class="btn btn-outline btn-sm" data-session-id="${escText(run.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)">Rincian pola</button>` : '';
}

function recordMeasuredResult(curExam, result, snapshot) {
  const m = measureState(), day = curExam.pack.measureDay;
  if (!m || !day || m.at !== curExam.pack.measureAt || m.results[day]) return;
  const valid = progressTools.days.includes(day) && curExam.pack.key === measurePackKey(m, day) &&
    curExam.strict && result.max === 550 && curExam.qs.length === 110 &&
    curExam.fresh.filter(Boolean).length === 110 && curExam.novel.filter(Boolean).length === 110 &&
    !curExam.assisted && !curExam.pauseUsed && !curExam.revised;
  m.results[day] = valid ? {
    at: Date.now(), score: result.total, max: result.max, seconds: curExam.elapsed, empty: result.empty,
    parts: Object.fromEntries(['TWK', 'TIU', 'TKP'].map(c => [c, result.sum[c]?.score || 0]))
  } : { invalid: true, at: Date.now() };
  storeMeasure(m);
  if (!valid) return;
  // Simpan satu kali saat jawaban masih tersedia. Agregat siklus lama
  // tidak cukup untuk menyimpulkan butir mana yang dijawab atau kosong.
  const patternResults = {};
  const skills = skdTryoutSkillScores(curExam, patternResults);
  const snap = snapshot || buildResultSnapshot(result, curExam.pack);
  appendExamRun({
    ...snap, id: curExam.sessionId || progressId(), group: 'SKD_FULL', measureDay: day,
    packKey: curExam.pack.key, packTitle: curExam.pack.title, skills, patternResults,
    fresh: 110, novel: 110, strict: true, assisted: false, policy: 'no-live-score-v125'
  });
  return true;
}
function recordDailyExam(curExam, r) {
  const detail = ['TWK', 'TIU', 'TKP'].filter(c => r.sum[c]).map(c => c + ' ' + r.sum[c].score).join(' · ');
  recordDaily({
    id: curExam.sessionId,
    kind: timedMeasurement(curExam.pack) ? 'ukur' : curExam.pack.skillReview ? 'ulang' : 'tes',
    title: curExam.pack.title,
    detail: detail || r.answered + '/' + curExam.qs.length + ' terjawab',
    score: r.total, max: r.max, seconds: curExam.elapsed, assisted: curExam.assisted || curExam.pauseUsed
  });
}

const skillReviews = () => store.get(progressTools.reviewKey, {});
const dueForReview = (entry, now = Date.now()) => entry && entry.stage < 2 && progressTools.dateKey(entry.due) <= progressTools.dateKey(now);
const reviewDates = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });
const nextReview = (stage, at = Date.now()) => progressTools.dateOffset(at, stage === 1 ? 7 : 1);
function scheduleSkillReview(q, reason, score, at = Date.now()) {
  if (!q?.id || !Object.hasOwn(progressTools.labels, reason)) return null;
  const data = skillReviews(), id = questions.resolve(q.id), old = data[id];
  const updated = old && old.stage < 2
    ? { ...old, reason, score, at }
    : { id, reason, score, at, due: nextReview(0, at), stage: 0, attempts: 0 };
  if (!reviewAlternate(updated)) return null;
  data[id] = updated;
  store.set(progressTools.reviewKey, Object.fromEntries(Object.entries(data).sort(([, a], [, b]) => b.at - a.at).slice(0, 90)));
  return updated;
}
// Simpan hanya metadata statis. Reservasi, riwayat, dan draf diperiksa saat memilih.
const reviewTags = new WeakMap();
function reviewTag(q, bucket) {
  if (!reviewTags.has(q)) {
    const hint = window.studyHintFor(q, q.category);
    reviewTags.set(q, { skill: kisi2026.skill(q, bucket), kind: hint.kind, rule: hint.rule });
  }
  return reviewTags.get(q);
}
function reviewAlternate(entry) {
  const source = planQIndex().get(questions.resolve(entry.id));
  if (!source) return null;
  const seed = entry.id + ':' + entry.due;
  const reserved = new Set(reservedFinalKeys());
  const available = q => q.id !== source.id && !q.pendingReview && !inMeasureBank(q) &&
    !reserved.has(questions.key(q)) && !seenBefore(q);
  const authored = source.materiId && MATERI.find(t => t.id === source.materiId)?.reviewQuestions;
  if (authored) {
    const fresh = authored.filter(q => q.fam === source.fam && available(q));
    if (fresh.length) return shuffle(fresh, seed)[0];
  }
  const bucket = bucketOfId[source.id] === 'PSIKOTES_AUDITOR' ? 'PSIKOTES_AUDITOR' : reviewBucket(source, {group: ''});
  if (!bucket) return null;
  const tag = reviewTag(source, bucket), fingerprint = questions.pattern(source);
  let best = 0, matched = [];
  for (const q of BANK[bucket] || []) {
    if (q.reviewOnly ? q.reviewFor && q.reviewFor !== source.id : !isActiveQuestion(q)) continue;
    const other = reviewTag(q, bucket);
    if (tag.skill && other.skill !== tag.skill) continue;
    const family = !!source.fam && source.fam === q.fam;
    const sub = source.sub && source.sub !== 'Umum' && q.sub === source.sub;
    const hint = tag.kind && tag.kind === other.kind;
    if (q.reviewOnly && !q.reviewFor && !hint) continue;
    if (source.reviewFamily && source.reviewFamily !== q.reviewFamily) continue;
    if (!tag.skill && !sub && !family && !hint) continue;
    if (bucket === 'PSIKOTES_AUDITOR' && !sub) continue;
    const rank = q.reviewOnly ? 30 : (family ? 8 : 0) + (hint ? 6 : 0) + (sub ? 3 : 0) + (tag.rule === other.rule ? 2 : 0) + 1;
    if (rank < best || !available(q) || !questions.valid(q) ||
        questions.pattern(q) === fingerprint || seenPatterns.has(questions.pattern(q))) continue;
    if (rank > best) { best = rank; matched = []; }
    matched.push(q);
  }
  return shuffle(matched, seed)[0] || null;
}
function recordSkillReviewResult(curExam, result, at = Date.now()) {
  const id = curExam.pack.skillReview;
  if (!id || result.answered < 1) return;
  const data = skillReviews(), entry = data[id];
  if (!entry || entry.stage >= 2 || entry.due !== curExam.pack.reviewDue) return;
  const correct = result.total === result.max && curExam.novel.every(Boolean) && !curExam.assisted;
  const stage = correct ? entry.stage + 1 : 0;
  data[id] = { ...entry, stage, due: stage < 2 ? nextReview(stage, at) : null, at,
    attempts: (entry.attempts || 0) + 1, last: result.total };
  store.set(progressTools.reviewKey, data);
}
function skillReviewCardHTML() {
  const data = Object.values(skillReviews()), due = data.filter(entry => dueForReview(entry)).length;
  return `<section class="card bg-base-100 border border-base-300 p-4 mb-3 study-progress-card">
    <div class="study-progress-title"><div><h2 class="font-extrabold">Uji ulang kelemahan</h2>
    <p>${due ? due + ' topik siap diuji hari ini.' : 'Jadwalkan soal yang sulit dari pembahasan.'}</p></div>
    <button type="button" class="btn btn-outline btn-sm" onclick="App.openSkillReviews()">Lihat jadwal</button></div>
  </section>`;
}
function paintSkillReviews() {
  const d = planDlg('dlg-skill-reviews');
  d.setAttribute('aria-labelledby', 'skill-reviews-title');
  const entries = Object.values(skillReviews()).sort((a, b) => Number(a.stage === 2) - Number(b.stage === 2) || (a.due || 0) - (b.due || 0));
  const rows = entries.map(e => {
    const q = planQIndex().get(questions.resolve(e.id));
    const title = q?.sub || 'Soal yang pernah ditinjau';
    const ready = dueForReview(e) && !!q && (activeExamSummary(s => s.pack.key === 'ULANG-' + e.id + '-' + e.due) || reviewAlternate(e));
    const state = e.stage === 2 ? 'Sudah tepat dua kali pada soal berbeda' : dueForReview(e) ? (ready ? 'Siap diuji' : 'Variasi baru belum tersedia') : 'Uji kembali ' + reviewDates.format(e.due);
    return `<li><div><strong>${esc(title)}</strong><span>${esc(progressTools.labels[e.reason] || '')} · ${esc(state)}</span></div>
      ${ready ? `<button class="btn btn-primary btn-sm" data-review-id="${esc(e.id)}" onclick="App.startSkillReview(this.dataset.reviewId)">Uji sekarang</button>` : ''}</li>`;
  });
  d.innerHTML = `<div class="modal-box study-progress-modal">
    <header class="study-progress-title"><div><h2 id="skill-reviews-title">Uji ulang kelemahan</h2><p>Uji kompetensi yang sama setelah satu hari, lalu tujuh hari. Pola soal bisa berbeda.</p></div>
    <form method="dialog"><button class="btn btn-sm btn-ghost" aria-label="Tutup jadwal uji ulang">×</button></form></header>
    ${rows.length ? `<ul class="study-progress-list">${rows.join('')}</ul>` : '<p class="study-progress-empty">Pilih penyebab kesalahan dari pembahasan soal untuk menambah jadwal.</p>'}
  </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  if (!d.open) d.showModal();
}
function startSkillReview(id) {
  const entry = skillReviews()[id];
  if (!dueForReview(entry)) return;
  const key = 'ULANG-' + id + '-' + entry.due;
  const draft = activeExamSummary(s => s.pack.key === key);
  if (draft) {
    $('#dlg-skill-reviews')?.close();
    App.resumeExamDraft(key);
    return;
  }
  const q = reviewAlternate(entry);
  if (!q) { toast('Variasi baru dengan pola yang sama belum tersedia. Jadwal tetap tersimpan.'); return; }
  $('#dlg-skill-reviews')?.close();
  $('#dlg-result')?.close();
  if (exam && !exam.finished) saveExamDraft();
  startExam({ key, group: 'REVIEW', kind: 'LATIHAN', mode: 'LATIHAN', title: 'Uji ulang · ' + q.sub,
    skillReview: id, reviewDue: entry.due, preserveMix: true, noSave: true, returnHash: '#/planning', questions: [q] },
    { strict: true, instant: false });
}
function skillFeedbackButton(q) {
  return `<button type="button" class="btn btn-outline btn-sm" data-review-id="${esc(q.id)}" onclick="App.openSkillFeedback(this.dataset.reviewId)">Catat penyebab dan uji ulang</button>`;
}
function openSkillFeedback(id) {
  const current = exam?.qs?.[exam.idx], lessonQuestion = lesson?.queue?.[0];
  const inTryout = current?.id === id;
  const fromLesson = !inTryout && lessonQuestion?.id === id;
  if (inTryout && !showKey() || fromLesson && !lesson.checked) return;
  const q = inTryout ? current : fromLesson ? lessonQuestion : planQIndex().get(questions.resolve(id));
  if (!q) return;
  const chosen = inTryout ? exam.answers[exam.idx] : fromLesson ? lesson.picked : null;
  const previous = skillReviews()[questions.resolve(id)];
  const score = Number.isInteger(chosen) ? q.scores[chosen] : null;
  const graded = q.category === 'TKP' && q.scores.includes(4);
  const isSlow = inTryout && isSlowSkdQuestion(q, exam.spent[exam.idx]);
  const selected = previous?.reason || (isSlow ? 'waktu' : graded ? 'opsi' : '');
  const hint = window.practiceHintFor(q, q.category);
  const compare = q.category === 'TKP' && ({
    pelayanan: 'Periksa siapa yang terbantu, apakah prosedur tetap dipenuhi, dan apakah solusi menyelesaikan kebutuhan warga.',
    jejaring: 'Periksa pembagian peran, komitmen antarunit, dan cara mengecek tindak lanjut.',
    'sosial-budaya': 'Periksa apakah penyesuaian menghilangkan hambatan tanpa menghilangkan tujuan bersama.',
    'adaptasi-tik': 'Periksa apakah tindakan menjaga akses, privasi, dan keberlangsungan layanan.',
    profesionalisme: 'Periksa prioritas, tanggung jawab, dan kualitas hasil yang dapat diperiksa.',
    antiradikalisme: 'Periksa upaya verifikasi, perlindungan pihak terdampak, serta jalur tindak lanjut yang berwenang.'
  })[kisi2026.skill(q, 'SKD_TKP')];
  const strip = value => String(value || '').replace(/<[^>]*>/g, '').replace(/^IMG:.+/, '[pilihan berupa gambar]').trim();
  const note = ['Soal GOCPNS ' + q.id, strip(q.q),
    chosen == null ? 'Jawaban saya: belum dijawab.' : 'Jawaban saya: ' + strip(q.options[chosen]),
    'Jawaban acuan: ' + strip(q.options[q.ans]), 'Langkah yang ingin saya tanyakan: ' + strip(hint.rule),
    'Di bagian mana penalaran saya keliru? Mohon satu contoh lain untuk saya coba.', 'Catatan saya:'].join('\n\n');
  const d = planDlg('dlg-skill-feedback');
  d.setAttribute('aria-labelledby', 'skill-feedback-title');
  d.innerHTML = `<div class="modal-box study-progress-modal">
    <header class="study-progress-title"><div><h2 id="skill-feedback-title">Tinjau cara menjawab</h2><p>${esc(q.sub)}${score == null ? '' : ' · ' + score + '/5 poin'}</p></div>
      <form method="dialog"><button class="btn btn-sm btn-ghost" aria-label="Tutup tinjauan">×</button></form></header>
    <p class="mt-2 text-sm">${esc(hint.rule)}</p>
    ${graded ? `<dl class="study-progress-list">
      <div><dt><b>5 poin</b></dt><dd>${esc(strip(q.options[q.ans]))}</dd></div>
      <div><dt><b>4 poin</b></dt><dd>${esc(strip(q.options[q.scores.indexOf(4)]))}</dd></div>
    </dl><p class="mt-2 text-sm">${esc(compare || 'Bandingkan siapa yang bertindak, langkah pertama, dan tindak lanjutnya.')}</p>
    ${q.explanation ? `<p class="mt-1.5 text-sm">${esc(strip(formatOptionReferences(q, q.explanation)))}</p>` : ''}` : ''}
    <form id="skill-feedback-form" class="mt-3 space-y-2">
      <label for="skill-error-reason" class="text-sm font-bold">Apa penyebab yang paling mungkin?</label>
      <select class="select select-bordered w-full" id="skill-error-reason" required>
        <option value="">Pilih penyebab</option>
        ${Object.entries(progressTools.labels).map(([key, label]) => `<option value="${key}" ${selected === key ? 'selected' : ''}>${label}</option>`).join('')}
      </select>
      <button type="submit" class="btn btn-primary btn-sm">Simpan dan jadwalkan uji ulang</button>
    </form>
    <details class="ui-result-details mt-3"><summary>Siapkan pertanyaan untuk mentor</summary>
      <label for="mentor-note" class="text-sm">Lengkapi bagian yang membuat Anda buntu, lalu salin untuk ditanyakan.</label>
      <textarea class="textarea textarea-bordered w-full mt-2" id="mentor-note" rows="5">${esc(note)}</textarea>
      <button type="button" class="btn btn-outline btn-sm" id="copy-mentor-note">Salin pertanyaan</button>
    </details>
  </div><form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  d.querySelector('#skill-feedback-form').onsubmit = event => {
    event.preventDefault();
    const saved = scheduleSkillReview(q, d.querySelector('#skill-error-reason').value, score);
    if (!saved) return toast('Variasi baru untuk kompetensi ini belum tersedia. Pelajari kembali materi pada pembahasan.');
    d.close();
    toast('Uji ulang tercatat untuk ' + reviewDates.format(saved.due) + '.');
  };
  d.querySelector('#copy-mentor-note').onclick = async () => {
    const field = d.querySelector('#mentor-note');
    try { await navigator.clipboard.writeText(field.value); toast('Pertanyaan disalin.'); }
    catch (_) { field.focus(); field.select(); toast('Pilih Salin untuk menyalin pertanyaan.'); }
  };
  if (!d.open) d.showModal();
}
