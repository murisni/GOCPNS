/* Pengukuran mandiri, laporan harian, dan pengulangan dari hasil latihan. */
const progressTools = window.CPNSProgress;
let cachedMeasure, measurePatterns = new Set(), measureIds = new Set();
const measureFingerprints = new WeakMap();
const dailyDateLabel = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dailyTimeLabel = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' });
const progressId = () => globalThis.crypto?.randomUUID?.() || (Date.now() + '-' + Math.random().toString(36).slice(2));
const independentTryout = r => !r.assisted && r.strict && r.policy === 'no-live-score-v125' && r.novel * 5 === r.max;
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
  store.set(progressTools.measureKey, state);
  cachedMeasure = undefined;
}
function inMeasureBank(q) {
  if (!measureState() || !['TWK', 'TIU', 'TKP'].includes(q.category)) return false;
  return measureIds.has(questions.resolve(q.id)) || measurePatterns.has(measureFingerprint(q));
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
    const dedicated = (BANK[bucket] || []).filter(q => q.measureOnly && questions.valid(q) && !inMeasureBank(q) && kisi2026.inScope(q, bucket));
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
  return `<section class="home-skd-target" aria-labelledby="home-skd-target-title">
    <div>
      <h2 id="home-skd-target-title">Target SKD ${SKD_TARGET}</h2>
      <p>${latest ? `Hari ${latest.day} · <strong>${latest.result.score}/${latest.result.max}</strong>. ${latest.message}`
        : 'Ketahui skor awalmu lewat tes 110 soal baru dalam 100 menit.'}</p>
    </div>
    <a class="btn btn-primary btn-sm" href="#/planning">${state ? 'Lihat pengukuran' : 'Ukur skor awal'}</a>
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
  corePracticeByTopic = null;
  Object.keys(orderCache).forEach(key => delete orderCache[key]);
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
function recordMeasuredResult(curExam, result) {
  const m = measureState(), day = curExam.pack.measureDay;
  if (!m || !day || m.at !== curExam.pack.measureAt || m.results[day]) return;
  const valid = result.max === 550 && curExam.fresh.every(Boolean) && curExam.novel.every(Boolean) &&
    !curExam.assisted && !curExam.pauseUsed && !curExam.revised;
  m.results[day] = valid ? {
    at: Date.now(), score: result.total, max: result.max, seconds: curExam.elapsed, empty: result.empty,
    parts: Object.fromEntries(['TWK', 'TIU', 'TKP'].map(c => [c, result.sum[c]?.score || 0]))
  } : { invalid: true, at: Date.now() };
  storeMeasure(m);
}
function recordDailyExam(curExam, r) {
  const detail = ['TWK', 'TIU', 'TKP'].filter(c => r.sum[c]).map(c => c + ' ' + r.sum[c].score).join(' · ');
  recordDaily({
    id: curExam.sessionId,
    kind: curExam.pack.measureDay ? 'ukur' : curExam.pack.skillReview ? 'ulang' : 'tes',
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
