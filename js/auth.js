/* Akun sederhana (nama panggilan + PIN 6 digit) & sinkron progres.
   Progres tetap ditulis ke localStorage seperti biasa (app tetap jalan offline);
   salinannya dikirim ke server (api/sync.php) agar bisa dibuka di browser / HP lain. */
(function () {
  const API = window.CPNS_API || '', HAS_SERVER = !!API && !/GANTI/.test(API), SK = 'cpns_session_v1', GUEST = 'cpns_guest_v1';
  const KEYS = ['cpns_lesson_v1', 'cpns_seen_qids_v2', 'cpns_results_v3',
    'cpns_review_v1', 'cpns_plan_v1', 'cpns_plan_q_v1', 'cpns_target_v1', 'cpns_exam_history_v1'];
  const EXTRA_KEYS = [
    'cpns_rk_read_v1', 'cpns_weak_materi_v1', 'cpns_plan_ended_v1', 'cpns_bookmarks_v1',
    'cpns_wrong_qids_v1', 'cpns_jalur_v1', 'cpns_interview_notes_v1', 'cpns_pauli_best_v1',
    'cpns_custom_packs_v2', 'cpns_tombstones_v1', 'cpns_materi_favorites_v1',
    'cpns_trik_progress_v1',
    window.CPNSProgress.measureKey, window.CPNSProgress.reviewKey,
    window.CPNSProgress.logKey, 'cpns_daily_log_reset_at', 'cpns_skd_tes_ukur_mula_v1'
  ];
  const dict = value => value && typeof value === 'object' && !Array.isArray(value);
  const records = value => Object.entries(value || {}).filter(([key]) => !['__proto__', 'constructor', 'prototype'].includes(key));
  const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const del = k => { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } };
  const sess = () => rd(SK);
  const snapshot = () => KEYS.concat(EXTRA_KEYS).reduce((o, k) => { const v = rd(k); if (v != null) o[k] = v; return o; }, {});

  async function call(body) {
    let r;
    try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
    catch (e) { throw new Error('Tidak bisa terhubung ke server. Periksa koneksi internet.'); }
    let j = {}; try { j = await r.json(); } catch (e) { throw new Error('Server akun tidak merespons dengan benar. Periksa alamat Worker di js/auth.js.'); }
    if (!r.ok) throw new Error(j.error || 'Terjadi kesalahan.');
    return j;
  }

  const time = value => Number.isSafeInteger(value) && value > 0 && value < 8640000000000000;
  const inRange = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  function checkedMeasure(m, reset) {
    const { days, edition, minutes } = window.CPNSProgress;
    if (!dict(m) || !time(m.at) || m.at <= reset || m.edition !== edition ||
        !dict(m.forms) || !dict(m.stamps) || !dict(m.attempts) || !dict(m.results) ||
        !Array.isArray(m.patterns) || m.patterns.length !== days.length * 110 ||
        !m.patterns.every(n => inRange(n, 0xffffffff))) return null;
    const state = { at: m.at, edition, forms: {}, stamps: {}, patterns: m.patterns, attempts: {}, results: {} };
    for (const day of days) {
      const ids = m.forms[day], stamp = m.stamps[day], attempt = m.attempts[day], result = m.results[day];
      if (!Array.isArray(ids) || ids.length !== 110 || !ids.every(id => typeof id === 'string' && id.length && id.length < 250) ||
          typeof stamp !== 'string' || !/^\d{1,10}$/.test(stamp)) return null;
      state.forms[day] = ids;
      state.stamps[day] = stamp;
      if (attempt != null) {
        if (!time(attempt.at) || attempt.deadline !== attempt.at + minutes * 60000) return null;
        state.attempts[day] = { at: attempt.at, deadline: attempt.deadline };
      }
      if (result == null) continue;
      if (!time(result.at)) return null;
      if (result.invalid === true) { state.results[day] = { invalid: true, at: result.at }; continue; }
      const { at, score, max, seconds, empty, parts } = result;
      if (!attempt || max !== 550 || !inRange(empty,110) || !inRange(seconds, minutes * 60) ||
          !dict(parts) || !inRange(parts.TWK,150) || !inRange(parts.TIU,175) || !inRange(parts.TKP,225) ||
          parts.TWK + parts.TIU + parts.TKP !== score) return null;
      state.results[day] = { at, score, max, seconds, empty, parts: { TWK: parts.TWK, TIU: parts.TIU, TKP: parts.TKP } };
    }
    return new Set(Object.values(state.forms).flat()).size === days.length * 110 ? state : null;
  }

  function mergeStudy(a, b, out, reset) {
    const { reviewKey, measureKey, labels, days } = window.CPNSProgress;
    const reviews = new Map();
    for (const source of [b, a]) {
      if (!dict(source[reviewKey])) continue;
      for (const [id, e] of records(source[reviewKey])) {
        if (!dict(e) || e.id !== id || !time(e.at) || e.at <= reset || !Object.hasOwn(labels, e.reason) ||
            !inRange(e.stage,2) || (e.stage < 2 && !time(e.due)) || (e.score != null && !inRange(e.score,5)) ||
            !inRange(e.attempts, 100000) || (reviews.get(id)?.at || 0) >= e.at) continue;
        reviews.set(id, { id, reason: e.reason, score: e.score, at: e.at, stage: e.stage, attempts: e.attempts,
          due: e.stage < 2 ? e.due : null, ...(inRange(e.last,5) ? {last: e.last} : {}) });
      }
    }
    if (reviews.size || reset) out[reviewKey] = Object.fromEntries([...reviews].sort((x,y) => y[1].at - x[1].at).slice(0,90));
    const incoming = checkedMeasure(a[measureKey], reset), local = checkedMeasure(b[measureKey], reset);
    if (!incoming && !local) {
      if (reset && b[measureKey]?.at <= reset) out[measureKey] = null;
      return;
    }
    const cycle = !local || incoming?.at > local.at ? incoming : local;
    // Hanya gabung hasil untuk paket identik. Jangan membuka kembali kesempatan yang sudah dipakai.
    if (incoming && local && incoming.at === local.at && days.every(day =>
        incoming.stamps[day] === local.stamps[day] && incoming.forms[day].every((id,i) => id === local.forms[day][i]))) {
      for (const day of days) {
        if (!local.attempts[day] && incoming.attempts[day]) cycle.attempts[day] = incoming.attempts[day];
        if (!local.results[day] && incoming.results[day]) cycle.results[day] = incoming.results[day];
      }
    }
    out[measureKey] = cycle;
  }

  /* gabung dua data progres tanpa menghilangkan apa pun */
  function merge(a, b) {
    a = a || {}; b = b || {};
    const L = Object.create(null);
    for (const source of [a, b]) {
      for (const [id, item] of records(source.cpns_lesson_v1)) {
        if (!dict(item)) continue;
        const e = L[id] || (L[id] = { done: Object.create(null), at: 0 });
        for (const [i, done] of records(item.done)) if (done) e.done[i] = done;
        e.at = Math.max(e.at, item.at || 0);
        for (const [i, next] of records(item.part)) {
          if (!dict(next)) continue;
          const part = e.part || (e.part = Object.create(null));
          const prev = part[i];
          if (!prev || next.solved > prev.solved || (next.solved === prev.solved && (next.at || 0) >= (prev.at || 0))) part[i] = next;
        }
      }
    }
    Object.values(L).forEach(e => {
      if (e.part) Object.keys(e.done).forEach(i => delete e.part[i]);
    });

    const R = Object.create(null), review = Object.create(null);
    const hasScoreParts = parts => dict(parts) && ['TWK', 'TIU', 'TKP', 'ALL'].some(k => dict(parts[k]) && Number.isFinite(parts[k].score));
    const validFirstDate = x => (Number.isFinite(x?.date) && x.date > 0 && x.date <= 8.64e15) ? x.date : Infinity;
    const resultEff = rec => rec.dateReset
      ? Math.max(Number.isFinite(rec.resetAt) ? rec.resetAt : 0, Number.isFinite(rec.prevDate) ? rec.prevDate + 0.5 : 0)
      : (Number.isFinite(rec.last?.date) ? rec.last.date : 0);
    for (const source of [a, b]) {
      for (const [key, next] of records(source.cpns_results_v3)) {
        if (!dict(next) || !dict(next.best)) continue;
        const last = dict(next.last) ? next.last : next.best;
        const nextRec = {
          attempts: Math.max(0, Number.isFinite(next.attempts) ? next.attempts : 0),
          best: next.best,
          last,
          ...(dict(next.first) ? { first: next.first } : {}),
          ...(next.dateReset ? { dateReset: true } : {}),
          ...(next.dateReset && Number.isFinite(next.prevDate) && next.prevDate > 0 ? { prevDate: next.prevDate } : {}),
          ...(next.dateReset && Number.isFinite(next.resetAt) && next.resetAt > 0 ? { resetAt: next.resetAt } : {})
        };
        const prev = R[key];
        if (!prev) { R[key] = nextRec; continue; }
        const nextEff = resultEff(nextRec), prevEff = resultEff(prev);
        const newer = nextEff > prevEff || (nextEff === prevEff && !nextRec.dateReset &&
          (prev.dateReset || (nextRec.last.weakComplete && !prev.last.weakComplete)));
        const winner = newer ? nextRec : prev;
        const bestDateNext = Number.isFinite(nextRec.best.date) ? nextRec.best.date : 0;
        const bestDatePrev = Number.isFinite(prev.best.date) ? prev.best.date : 0;
        const nextHasParts = hasScoreParts(nextRec.best.parts), prevHasParts = hasScoreParts(prev.best.parts);
        const best = nextRec.best.score > prev.best.score
          || (nextRec.best.score === prev.best.score && (
            (nextHasParts && !prevHasParts)
            || (nextHasParts === prevHasParts && bestDateNext >= bestDatePrev)
          ))
          ? nextRec.best : prev.best;
        const merged = {
          attempts: Math.max(nextRec.attempts, prev.attempts),
          best,
          last: winner.last
        };
        if (winner.dateReset) {
          merged.dateReset = true;
          if (Number.isFinite(winner.prevDate) && winner.prevDate > 0) merged.prevDate = winner.prevDate;
          if (Number.isFinite(winner.resetAt) && winner.resetAt > 0) merged.resetAt = winner.resetAt;
        }
        const first = [prev.first, nextRec.first].filter(dict).sort((x, y) => {
          const dx = validFirstDate(x), dy = validFirstDate(y);
          return dx === dy ? 0 : dx - dy;
        })[0];
        if (first) merged.first = first;
        R[key] = merged;
      }
      for (const [bucket, next] of records(source.cpns_review_v1)) {
        if (!/^(?:SKD_(TWK|TIU|TKP)|SKB_[A-Z0-9_]+)$/.test(bucket) || !dict(next) || !Array.isArray(next.issues)) continue;
        const prev = review[bucket] || { at: 0, issues: [], cleared: {} };
        const cleared = Object.create(null);
        for (const values of [prev.cleared, next.cleared]) {
          for (const [key, time] of records(values)) if (Number.isFinite(time)) cleared[key] = Math.max(cleared[key] || 0, time);
        }
        const issues = new Map();
        for (const record of [prev, next]) {
          for (const item of record.issues) {
            if (!dict(item) || item.bucket !== bucket || typeof item.id !== 'string' || typeof item.sub !== 'string'
              || !Number.isFinite(item.score) || !Number.isFinite(item.time)) continue;
            const at = item.at || record.at || 1;
            const key = JSON.stringify([item.sub, item.fam || '']);
            if ((cleared[key] || 0) >= at) continue;
            if (!issues.has(item.id) || issues.get(item.id).at <= at) issues.set(item.id, { ...item, at });
          }
        }
        review[bucket] = { at: Math.max(prev.at, next.at || 0), cleared,
          issues: [...issues.values()].sort((x, y) => y.at - x.at).slice(0, 120) };
      }
    }

    const sessions = new Map();
    const sessionRichness = e => (e.weakComplete ? 20 : Array.isArray(e.weak) ? 4 : 0) + (e.packKey ? 2 : 0) + (e.packTitle ? 1 : 0)
      + (Number.isFinite(e.correct) ? 1 : 0) + (Number.isFinite(e.elapsed) ? 1 : 0) + Object.keys(e.parts || {}).length;
    for (const source of [a, b]) {
      if (!Array.isArray(source.cpns_exam_history_v1)) continue;
      for (const item of source.cpns_exam_history_v1) {
        if (!dict(item) || typeof item.id !== 'string' || !/^(?:SKD_(?:FULL|TWK|TIU|TKP)|SKB_[A-Z0-9_]+)$/.test(item.group)
          || !Number.isFinite(item.date) || item.date <= 0 || item.date > 8.64e15 || !Number.isFinite(item.max) || item.max <= 0
          || !Number.isFinite(item.score) || item.score < 0 || item.score > item.max) continue;
        const parts = Object.fromEntries(records(item.parts).filter(([name, value]) =>
          ['TWK', 'TIU', 'TKP', 'ALL', 'Verbal', 'Numerik', 'Figural'].includes(name) && dict(value)
          && Number.isFinite(value.score) && Number.isFinite(value.max)));
        const weak = Array.isArray(item.weak) ? item.weak
          .filter(w => dict(w) && typeof w.sub === 'string' && Number.isFinite(w.pct) && Number.isFinite(w.score) && Number.isFinite(w.max)
            && w.max > 0 && w.score >= 0 && w.score <= w.max && w.pct >= 0 && w.pct <= 100)
          .map(w => ({
            sub: w.sub.slice(0, 120), pct: w.pct, score: w.score, max: w.max,
            cat: typeof w.cat === 'string' ? w.cat.slice(0, 20) : '',
            ...(Number.isInteger(w.empty) && w.empty >= 0 && w.empty <= w.max / 5 ? { empty: w.empty } : {}),
            ...(Number.isInteger(w.wrong) && w.wrong >= 0 && w.wrong <= w.max / 5 ? { wrong: w.wrong } : {}),
            ...(typeof w.materiId === 'string' ? { materiId: w.materiId.slice(0, 160) } : {})
          }))
          : undefined;
        const entry = { id: item.id, date: item.date, group: item.group, score: item.score,
          max: item.max, parts, fresh: Number.isFinite(item.fresh) ? item.fresh : 0,
          lessons: Number.isFinite(item.lessons) ? item.lessons : 0, assisted: !!item.assisted,
          strict: !!item.strict, policy: item.policy === 'no-live-score-v125' ? item.policy : '',
          novel: Number.isFinite(item.novel) ? item.novel : 0 };
        if (typeof item.packKey === 'string' && item.packKey.length < 160) entry.packKey = item.packKey;
        if (item.timeExpired === true) entry.timeExpired = true;
        if (item.group === 'SKD_FULL' && item.max === 550 && window.CPNSProgress.days.includes(item.measureDay) &&
            /^UKUR-\d+-(1|15|30)$/.test(entry.packKey || '') && entry.packKey.endsWith('-' + item.measureDay)) {
          entry.measureDay = item.measureDay;
        }
        if (item.planningDiagnostic === true && item.group === 'SKD_FULL' && entry.packKey?.startsWith('PLAN-')) entry.planningDiagnostic = true;
        if (item.blindSkd === true && item.group === 'SKD_FULL' && /^TES-UKUR-SKD-\d{4}-\d+$/.test(entry.packKey || '')) entry.blindSkd = true;
        if (typeof item.patternRecheck === 'string' && /^[a-z0-9-]{1,100}$/.test(item.patternRecheck) &&
          entry.packKey === 'UJI-POLA-' + item.patternRecheck) entry.patternRecheck = item.patternRecheck;
        if (typeof item.packTitle === 'string' && item.packTitle.length < 160) entry.packTitle = item.packTitle;
        if (weak) {
          entry.weak = weak;
          if (item.weakComplete && weak.length === item.weak.length &&
              weak.every(w => Number.isInteger(w.empty))) entry.weakComplete = true;
        }
        if (Number.isFinite(item.correct) && item.correct >= 0) entry.correct = item.correct;
        if (Number.isFinite(item.wrong) && item.wrong >= 0) entry.wrong = item.wrong;
        if (Number.isFinite(item.empty) && item.empty >= 0) entry.empty = item.empty;
        if (Number.isFinite(item.elapsed) && item.elapsed >= 0) entry.elapsed = item.elapsed;
        if (item.group.startsWith('SKD_') && dict(item.skills)) {
          const skills = {};
          for (const [cat, limits] of Object.entries(window.CPNSProgress.blueprint)) {
            if (item.group !== 'SKD_FULL' && item.group !== 'SKD_' + cat) continue;
            const scores = Object.fromEntries(records(item.skills[cat]).filter(([skill, value]) => {
              if (!Object.hasOwn(limits, skill) || !Array.isArray(value) || value.length !== 3) return false;
              const [score, max, empty] = value;
              return Number.isInteger(max) && max > 0 && max <= item.max && max % 5 === 0 &&
                inRange(score, max) && inRange(empty, max / 5) && score <= max - empty * 5;
            }));
            if (Object.keys(scores).length) skills[cat] = scores;
          }
          if (Object.keys(skills).length) entry.skills = skills;
        }
        if (entry.skills && dict(item.patternResults)) {
          const patternResults = {};
          for (const [cat, levels] of Object.entries(entry.skills)) {
            const rows = item.patternResults[cat];
            if (!Array.isArray(rows)) continue;
            const limit = Math.min(item.max, Object.values(levels).reduce((n, row) => n + row[1], 0)) / 5;
            const ids = new Set();
            patternResults[cat] = rows.slice(0, limit).filter(row => {
              if (!Array.isArray(row) || row.length !== 3) return false;
              const [pattern, id, score] = row;
              if (typeof pattern !== 'string' || !/^[a-z0-9][a-z0-9-]{0,119}$/.test(pattern) ||
                  typeof id !== 'string' || !id || id.length > 160 || ids.has(id) ||
                  (score !== null && (!inRange(score, 5) || (cat !== 'TKP' && score !== 0 && score !== 5)))) return false;
              ids.add(id);
              return true;
            });
          }
          if (Object.keys(patternResults).length) entry.patternResults = patternResults;
        }
        const prevEntry = sessions.get(item.id);
        const winner = !prevEntry || sessionRichness(entry) >= sessionRichness(prevEntry) ? entry : prevEntry;
        if (prevEntry?.planningDiagnostic || entry.planningDiagnostic) winner.planningDiagnostic = true;
        if (prevEntry?.timeExpired || entry.timeExpired) winner.timeExpired = true;
        if (prevEntry?.measureDay || entry.measureDay) winner.measureDay = entry.measureDay || prevEntry.measureDay;
        if (prevEntry?.skills && entry.skills) winner.skills = { ...prevEntry.skills, ...entry.skills };
        else if (prevEntry?.skills || entry.skills) winner.skills = prevEntry?.skills || entry.skills;
        if (prevEntry?.patternResults || entry.patternResults) {
          const patterns = { ...prevEntry?.patternResults };
          for (const [cat, rows] of Object.entries(entry.patternResults || {})) {
            if (!patterns[cat] || rows.length >= patterns[cat].length) patterns[cat] = rows;
          }
          winner.patternResults = patterns;
        }
        sessions.set(item.id, winner);
      }
    }

    const ap = a.cpns_plan_v1, bp = b.cpns_plan_v1;
    const plan = (ap?.updated || ap?.at || 0) > (bp?.updated || bp?.at || 0) ? ap : bp || ap || null;
    const aTarget = a.cpns_target_v1, bTarget = b.cpns_target_v1;
    const target = (aTarget?.at || 0) > (bTarget?.at || 0) ? aTarget : bTarget || aTarget || null;
    // Pertahankan kunci kurikulum berpasangan dengan paket soal yang dipilih.
    // Saat bertabrakan, dahulukan salinan dari perangkat dengan planning terbaru.
    const planSources = plan === ap ? [b, a] : [a, b];
    const sets = plan && !plan.reset ? planSources.map(source => source.cpns_plan_q_v1).filter(p => p && p.at === plan.at) : [];
    const mergedSets = {}, curriculum = {};
    for (const source of sets) {
      for (const [slot, ids] of Object.entries(source.sets || {})) {
        mergedSets[slot] = ids;
        if (source.curriculum?.[slot]) curriculum[slot] = source.curriculum[slot];
        else delete curriculum[slot];
      }
    }
    const tombstones = Object.create(null);
    for (const kind of ['weak', 'wrong', 'book']) {
      tombstones[kind] = Object.create(null);
      for (const source of [b, a]) {
        for (const [id, ts] of records(source?.cpns_tombstones_v1?.[kind])) {
          if (Number.isFinite(ts)) tombstones[kind][id] = Math.max(tombstones[kind][id] || 0, ts);
        }
      }
    }

    const jalur = (aTarget?.at || 0) >= (bTarget?.at || 0)
      ? (a.cpns_jalur_v1 || b.cpns_jalur_v1 || aTarget?.jalur || bTarget?.jalur || null)
      : (b.cpns_jalur_v1 || a.cpns_jalur_v1 || bTarget?.jalur || aTarget?.jalur || null);

    const out = {
      cpns_lesson_v1: L, cpns_results_v3: R, cpns_review_v1: review,
      cpns_seen_qids_v2: Array.from(new Set([a.cpns_seen_qids_v2, b.cpns_seen_qids_v2]
        .flatMap(ids => Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []))),
      cpns_exam_history_v1: window.CPNSProgress.trimTryoutSkills([...sessions.values()]
        .sort((x, y) => x.date - y.date || x.id.localeCompare(y.id)).slice(-160)),
      cpns_target_v1: target, cpns_plan_v1: plan, cpns_plan_q_v1: sets.length ? { at: plan.at, sets: mergedSets, curriculum } : null,
      cpns_tombstones_v1: tombstones
    };
    const logKey = window.CPNSProgress.logKey;
    const blindLockKey = 'cpns_skd_tes_ukur_mula_v1';
    const blindLock = [a[blindLockKey], b[blindLockKey]]
      .filter(value => Number.isFinite(value?.at) && value.deadlineAt === value.at + window.CPNSProgress.minutes * 60000)
      .sort((x, y) => x.at - y.at)[0];
    if (blindLock) out[blindLockKey] = blindLock;
    const resetLogAt = Math.max(Number(a.cpns_daily_log_reset_at) || 0, Number(b.cpns_daily_log_reset_at) || 0);
    mergeStudy(a,b,out,resetLogAt);
    if (resetLogAt || Array.isArray(a[logKey]) || Array.isArray(b[logKey])) {
      out.cpns_daily_log_reset_at = resetLogAt;
      out[logKey] = window.CPNSProgress.mergeDaily(a[logKey], b[logKey]).filter(event => event.at > resetLogAt);
    }
    if (jalur) out.cpns_jalur_v1 = jalur;

    if (dict(a.cpns_rk_read_v1) || dict(b.cpns_rk_read_v1)) {
      out.cpns_rk_read_v1 = Object.assign({}, dict(b.cpns_rk_read_v1) ? b.cpns_rk_read_v1 : {}, dict(a.cpns_rk_read_v1) ? a.cpns_rk_read_v1 : {});
    }
    const ae = dict(a.cpns_plan_ended_v1) ? a.cpns_plan_ended_v1 : null;
    const be = dict(b.cpns_plan_ended_v1) ? b.cpns_plan_ended_v1 : null;
    if (ae || be) out.cpns_plan_ended_v1 = Number(ae?.at || 0) >= Number(be?.at || 0) ? (ae || be) : be;

    // Merge weakMateri, wrongQids, bookmarks dengan menghormati tombstone hapus/kuasai
    for (const [k, kind] of [['cpns_weak_materi_v1', 'weak'], ['cpns_wrong_qids_v1', 'wrong'], ['cpns_bookmarks_v1', 'book']]) {
      if (!dict(a[k]) && !dict(b[k])) continue;
      const merged = Object.create(null);
      for (const src of [b[k], a[k]]) {
        for (const [id, item] of records(src)) {
          if (!dict(item)) continue;
          const itemAt = Number(item.at || item.wrongAt || 0);
          if ((tombstones[kind][id] || 0) >= itemAt) continue;
          const prev = merged[id];
          const prevAt = prev ? Number(prev.at || prev.wrongAt || 0) : -1;
          if (!prev || itemAt >= prevAt) merged[id] = item;
        }
      }
      out[k] = merged;
    }

    const favoriteKey = 'cpns_materi_favorites_v1';
    if (dict(a[favoriteKey]) || dict(b[favoriteKey])) {
      const merged = Object.create(null);
      for (const source of [a[favoriteKey], b[favoriteKey]]) {
        for (const [id, item] of records(source)) {
          if (!dict(item) || typeof item.on !== 'boolean' || !Number.isFinite(item.at)) continue;
          if (!merged[id] || item.at >= merged[id].at) merged[id] = item;
        }
      }
      out[favoriteKey] = merged;
    }

    const trikKey = 'cpns_trik_progress_v1';
    if (dict(a[trikKey]) || dict(b[trikKey])) {
      const merged = Object.create(null);
      for (const source of [a[trikKey], b[trikKey]]) {
        for (const [setKey, entry] of records(source)) {
          if (!dict(entry) || !dict(entry.items)) continue;
          const target = merged[setKey] || (merged[setKey] = { items: Object.create(null), at: 0 });
          for (const [qid, item] of records(entry.items)) {
            if (!dict(item) || typeof item.ok !== 'boolean') continue;
            const prev = target.items[qid];
            const itemAt = Number(item.at || 0);
            const prevAt = prev ? Number(prev.at || 0) : -1;
            if (!prev || itemAt > prevAt || (itemAt === prevAt && (item.attempts || 0) >= (prev.attempts || 0))) {
              target.items[qid] = {
                ok: item.ok,
                misses: Math.max(Number(item.misses) || 0, Number(prev?.misses) || 0),
                attempts: Math.max(Number(item.attempts) || 0, Number(prev?.attempts) || 0),
                at: itemAt
              };
            }
          }
          target.at = Math.max(target.at, Number(entry.at) || 0);
        }
      }
      out[trikKey] = merged;
    }

    // Merge draf wawancara STAR
    if (dict(a.cpns_interview_notes_v1) || dict(b.cpns_interview_notes_v1)) {
      const notes = Object.create(null);
      for (const src of [b.cpns_interview_notes_v1, a.cpns_interview_notes_v1]) {
        for (const [id, txt] of records(src)) {
          if (typeof txt !== 'string') continue;
          if (!notes[id] || txt.length > notes[id].length) notes[id] = txt;
        }
      }
      out.cpns_interview_notes_v1 = notes;
    }

    // Merge rekor Kraepelin-Pauli terbaik
    const pa = a.cpns_pauli_best_v1, pb = b.cpns_pauli_best_v1;
    if (dict(pa) || dict(pb)) {
      const ra = Number(pa?.rate || 0), rb = Number(pb?.rate || 0);
      out.cpns_pauli_best_v1 = ra > rb ? pa : rb > ra ? pb : ((pa?.acc || 0) >= (pb?.acc || 0) ? pa : pb);
    }

    // Merge bank soal custom user (array)
    if (Array.isArray(a.cpns_custom_packs_v2) || Array.isArray(b.cpns_custom_packs_v2)) {
      const byPack = new Map();
      for (const p of [...(Array.isArray(b.cpns_custom_packs_v2) ? b.cpns_custom_packs_v2 : []), ...(Array.isArray(a.cpns_custom_packs_v2) ? a.cpns_custom_packs_v2 : [])]) {
        if (dict(p)) byPack.set(p.packId || p.id || JSON.stringify(p).slice(0, 64), p);
      }
      out.cpns_custom_packs_v2 = [...byPack.values()];
    }
    return out;
  }

  function restore(data) {
    const before = snapshot(), merged = merge(data, before), written = [];
    for (const key of KEYS.concat(EXTRA_KEYS)) {
      if (merged[key] == null && !(key === window.CPNSProgress.measureKey && Object.hasOwn(merged,key))) continue;
      if (!wr(key, merged[key])) {
        for (const restored of written) del(restored);
        for (const restored of written) if (Object.hasOwn(before, restored)) wr(restored, before[restored]);
        throw new Error('Penyimpanan perangkat penuh atau diblokir. Simpan kode dan coba lagi.');
      }
      written.push(key);
    }
    del('cpns_onboard_skip_v1');
  }

  /* ---------- kirim ke server (ditunda agar hemat) & pelacakan progres offline ---------- */
  const OFFLINE_KEY = 'cpns_offline_sync_v1';
  const TRACKED_KEYS = KEYS.concat(EXTRA_KEYS);
  const readOfflineMeta = () => {
    const raw = rd(OFFLINE_KEY);
    return dict(raw) ? { pending: Number(raw.pending) || 0, lastLocalAt: Number(raw.lastLocalAt) || 0, lastSyncAt: Number(raw.lastSyncAt) || 0 } : { pending: 0, lastLocalAt: 0, lastSyncAt: 0 };
  };
  const writeOfflineMeta = next => wr(OFFLINE_KEY, next);
  const notifySync = () => { try { window.GocpnsBridge?.onSyncChange?.(syncStatus()); } catch (e) { /* abaikan */ } };

  function syncStatus() {
    const online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
    const s = sess(), meta = readOfflineMeta(), dirty = !!rd('cpns_dirty');
    return {
      online,
      hasServer: HAS_SERVER,
      loggedIn: !!s,
      username: (s && s.u) || null,
      dirty,
      pending: meta.pending,
      lastLocalAt: meta.lastLocalAt,
      lastSyncAt: meta.lastSyncAt
    };
  }

  let timer = null, pending = null, revision = 0;
  async function push(keepalive) {
    if (pending) {
      await pending;
      if (keepalive || !rd('cpns_dirty')) return null;
      return push(false);
    }
    const s = sess(); if (!s || !HAS_SERVER) return null;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { wr('cpns_dirty', 1); notifySync(); return false; }
    const sent = revision;
    pending = (async () => {
      try {
        const r = await fetch(API, { method: 'POST', keepalive: !!keepalive, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'push', username: s.u, token: s.t, data: snapshot() }) });
        if (r.ok && sent === revision) {
          del('cpns_dirty');
          const m = readOfflineMeta();
          writeOfflineMeta({ pending: 0, lastLocalAt: m.lastLocalAt, lastSyncAt: Date.now() });
        } else if (!r.ok) { wr('cpns_dirty', 1); }
        notifySync();
        return r.ok;
      } catch (e) { wr('cpns_dirty', 1); notifySync(); return false; }
    })();
    try { return await pending; } finally { pending = null; }
  }
  function touch(k) {
    if (TRACKED_KEYS.indexOf(k) < 0) return;
    const now = Date.now(), meta = readOfflineMeta();
    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const hasCloud = !!(sess() && HAS_SERVER);
    writeOfflineMeta({ pending: (isOffline || hasCloud) ? (meta.pending + 1) : 0, lastLocalAt: now, lastSyncAt: meta.lastSyncAt });
    if (hasCloud) {
      revision++;
      wr('cpns_dirty', 1);
      clearTimeout(timer);
      if (!isOffline) timer = setTimeout(() => push(false), 1200);
    } else if (isOffline) {
      wr('cpns_dirty', 1);
    }
    notifySync();
  }
  async function syncNow() {
    if (sess() && HAS_SERVER) return push(false);
    const meta = readOfflineMeta();
    if (typeof navigator === 'undefined' || navigator.onLine !== false) {
      del('cpns_dirty');
      writeOfflineMeta({ pending: 0, lastLocalAt: meta.lastLocalAt, lastSyncAt: Date.now() });
      notifySync();
      return true;
    }
    return false;
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && rd('cpns_dirty')) push(true); });
  window.addEventListener('online', () => { syncNow(); });
  window.addEventListener('offline', () => { notifySync(); });
  if (rd('cpns_dirty')) setTimeout(() => syncNow(), 1500);


  /* ---------- mode TANPA server: pindah perangkat lewat kode progres ---------- */
  const BACKUP_FORMAT = 'GOCPNS-progress';
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = t => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  function progressData(data) {
    if (!dict(data) || (Object.keys(data).length && !TRACKED_KEYS.some(k => Object.hasOwn(data, k)))) {
      throw new Error('Cadangan ini tidak berisi data progres GOCPNS.');
    }
    return Object.fromEntries(TRACKED_KEYS.filter(k => Object.hasOwn(data, k)).map(k => [k, data[k]]));
  }
  function downloadBackup() {
    const backup = { format: BACKUP_FORMAT, version: 1, data: snapshot() };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'GOCPNS-progres.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function fromBackupFile(file) {
    let backup;
    try { backup = JSON.parse(await file.text()); }
    catch (e) { throw new Error('File cadangan tidak terbaca. Unduh ulang file dari perangkat lama.'); }
    if (backup?.format !== BACKUP_FORMAT || backup.version !== 1) {
      throw new Error('Pilih file cadangan progres GOCPNS (.json).');
    }
    return progressData(backup.data);
  }
  async function toCode(compress = true) {
    const json = JSON.stringify(snapshot());
    if (compress && window.CompressionStream && window.DecompressionStream) {
      try {
        const buf = new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
        return 'CPNS1.' + b64(buf);
      } catch (e) { /* Browser lama dapat memakai format tanpa kompresi. */ }
    }
    return 'CPNS0.' + b64(new TextEncoder().encode(json));
  }
  async function fromCode(code) {
    const invalid = 'Kode tidak lengkap atau rusak. Salin ulang dari perangkat lama, atau gunakan file cadangan.';
    const m = /^CPNS([01])\.([A-Za-z0-9_-]+)$/.exec(String(code).replace(/\s+/g, ''));
    if (!m) throw new Error(invalid);
    let bytes;
    try { bytes = unb64(m[2]); } catch (e) { throw new Error(invalid); }
    let inflate;
    if (m[1] === '1') {
      try {
        inflate = new DecompressionStream('deflate-raw');
      } catch (e) {
        throw new Error('Browser ini belum mendukung kode terkompresi. Gunakan file cadangan atau buka kode di browser yang mendukungnya.');
      }
    }
    let data;
    try {
      if (inflate) bytes = await new Response(new Blob([bytes]).stream().pipeThrough(inflate)).arrayBuffer();
      data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    } catch (e) { throw new Error(invalid); }
    return progressData(data);
  }

  /* ---------- UI ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pinBoxes = (id, label) => `
    <div class="mt-3"><span class="mb-1 block text-xs font-bold text-base-content/70">${label}</span>
      <div id="${id}" class="flex justify-center gap-2" role="group" aria-label="${label}">${[0, 1, 2, 3, 4, 5].map(i =>
        `<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="off" aria-label="Digit ${i + 1}" class="input input-bordered h-14 w-11 p-0 text-center text-2xl font-bold">`).join('')}
      </div></div>`;
  function wirePin(root, onEnter) {
    const b = Array.from(root.querySelectorAll('input'));
    b.forEach((el, i) => {
      el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(-1); if (el.value && b[i + 1]) b[i + 1].focus(); });
      el.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !el.value && b[i - 1]) { b[i - 1].focus(); b[i - 1].value = ''; }
        else if (e.key === 'Enter') onEnter();
        else if (e.key === 'ArrowLeft' && b[i - 1]) b[i - 1].focus();
        else if (e.key === 'ArrowRight' && b[i + 1]) b[i + 1].focus();
      });
      el.addEventListener('paste', e => {
        const t = ((e.clipboardData && e.clipboardData.getData('text')) || '').replace(/\D/g, '').slice(0, 6); if (!t) return;
        e.preventDefault(); b.forEach((x, j) => { x.value = t[j] || ''; }); b[Math.min(t.length, 5)].focus();
      });
    });
  }
  const pinVal = root => Array.from(root.querySelectorAll('input')).map(i => i.value).join('');

  let dlg = null, forced = false;
  function ensureDlg() {
    if (dlg) return dlg;
    dlg = document.createElement('dialog'); dlg.id = 'dlg-auth'; dlg.className = 'modal modal-bottom sm:modal-middle';
    dlg.addEventListener('cancel', e => { if (forced) e.preventDefault(); });
    document.body.appendChild(dlg); return dlg;
  }

  function view(mode) {
    const reg = mode === 'daftar', d = ensureDlg();
    d.innerHTML = `
      <div class="modal-box max-w-sm">
        <div class="text-center">
          <h3 class="text-xl font-extrabold">${reg ? 'Buat akun belajar' : 'Masuk ke akun'}</h3>
          <p class="mt-1 text-sm text-base-content/70">${reg ? 'Progres tersimpan di akunmu dan bisa dibuka di HP / browser lain.' : 'Pakai nama panggilan & PIN yang dulu kamu buat.'}</p>
        </div>
        <label class="mt-4 block"><span class="mb-1 block text-xs font-bold text-base-content/70">Nama panggilan</span>
          <input id="au-user" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="mis. budi_cpns" class="input input-bordered w-full">
        </label>
        ${pinBoxes('au-pin', 'PIN 6 digit')}
        ${reg ? pinBoxes('au-pin2', 'Ulangi PIN') : ''}
        <p id="au-err" class="mt-3 min-h-5 text-center text-sm font-semibold text-error" role="alert"></p>
        ${reg ? '<p class="mb-3 text-center text-xs text-base-content/60">Ingat PIN-mu. PIN tidak bisa dipulihkan jika lupa.</p>' : ''}
        <button id="au-go" class="btn btn-primary w-full">${reg ? 'Buat akun &amp; mulai' : 'Masuk'}</button>
        <div class="divider my-3 text-xs">atau</div>
        <button id="au-sw" class="btn btn-outline w-full">${reg ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}</button>
        <div class="mt-3 text-center">
          <button id="au-skip" class="btn btn-ghost btn-xs text-base-content/60">${forced ? 'Lanjut tanpa akun (data hanya di perangkat ini)' : 'Tutup'}</button>
        </div>
      </div>`;
    const $ = s => d.querySelector(s), err = m => { $('#au-err').textContent = m || ''; };
    const user = $('#au-user'), p1 = $('#au-pin'), p2 = $('#au-pin2'), go = $('#au-go');
    user.addEventListener('input', () => { user.value = user.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); });
    user.addEventListener('keydown', e => { if (e.key === 'Enter') p1.querySelector('input').focus(); });
    wirePin(p1, submit); if (p2) wirePin(p2, submit);
    $('#au-sw').onclick = () => view(reg ? 'masuk' : 'daftar');
    $('#au-skip').onclick = () => {
      const wasForced = forced;
      if (forced) wr(GUEST, 1);
      forced = false; d.close();
      if (wasForced && !rd('cpns_onboard_done_v1') && !(window.App?.targetPreference?.().bucket)) openOnboarding();
    };

    async function submit() {
      const u = user.value.trim(), pin = pinVal(p1);
      if (u.length < 3) return err('Nama panggilan minimal 3 karakter (huruf, angka, _).');
      if (pin.length !== 6) return err('PIN harus 6 digit angka.');
      if (reg && pin !== pinVal(p2)) return err('PIN dan ulangi PIN tidak sama.');
      err(''); go.disabled = true; go.classList.add('loading');
      try {
        if (reg) {
          const r = await call({ action: 'register', username: u, pin, data: snapshot() });
          wr(SK, { u, t: r.token }); del(GUEST); forced = false; d.close();
          if (window.toast) window.toast('Akun dibuat. Pilih formasi CPNS tujuanmu untuk menyaring SKB & Materi!');
          if (typeof window.route === 'function' && !document.documentElement.classList.contains('in-exam')) window.route();
          if (!rd('cpns_onboard_done_v1') && !(window.App?.targetPreference?.().bucket)) openOnboarding();
        } else {
          const r = await call({ action: 'login', username: u, pin });
          restore(r.data);
          wr(SK, { u, t: r.token }); del(GUEST); wr('cpns_dirty', 1);
          await push(false);
          location.reload();
        }
      } catch (e) { err(e.message); }
      go.disabled = false; go.classList.remove('loading');
    }
    go.onclick = submit;
    if (!d.open) d.showModal();
    setTimeout(() => user.focus(), 50);
  }

  function open(mode) { forced = false; view(mode || 'daftar'); }
  async function logout() {
    const ok = window.ask ? await window.ask({ title: 'Keluar dari akun?', text: 'Progres sudah tersimpan di akunmu. Data di perangkat ini akan dibersihkan; masuk lagi untuk memulihkannya.', ok: 'Keluar', danger: true }) : true;
    if (!ok) return;
    clearTimeout(timer);
    if (await push(false) !== true || rd('cpns_dirty')) { if (window.toast) window.toast('Gagal menyimpan ke server. Coba lagi saat online.'); return; }
    KEYS.concat(EXTRA_KEYS).forEach(del);
    if (window.CPNSSkdTryoutRotation) del(window.CPNSSkdTryoutRotation.storageKey);
    del(SK); del(GUEST); del('cpns_dirty'); location.reload();
  }
  function menuHTML() {
    if (!HAS_SERVER) return '';
    const s = sess();
    return s
      ? `<div class="mb-3 flex items-center justify-between gap-2 rounded-xl border border-base-300 px-3 py-2 text-sm"><span>Akun: <b>${esc(s.u)}</b></span><button class="btn btn-ghost btn-xs text-error" onclick="Auth.logout()">Keluar</button></div>`
      : `<div class="mb-3 flex items-center justify-between gap-2 rounded-xl border border-base-300 px-3 py-2 text-sm"><span>Belum masuk akun</span><button class="btn btn-primary btn-xs" onclick="Auth.open('masuk')">Masuk / Daftar</button></div>`;
  }

  function openReset(d, back) {
    d.setAttribute('aria-labelledby', 'profile-reset-title');
    d.innerHTML = `
      <div class="modal-box max-w-sm">
        <h3 id="profile-reset-title" class="text-center text-lg font-extrabold text-error">Reset progres belajar</h3>
        <p class="mt-1 text-center text-sm text-base-content/70">Seluruh progres materi, soal yang sudah dikerjakan, dan hasil latihan akan dikosongkan${sess() ? ' (termasuk di akunmu)' : ''}. Sebelum itu, kode cadangan progres lamamu dibuat di bawah. Simpan kode ini agar progres bisa dikembalikan kapan saja lewat "Pulihkan progres".</p>
        <textarea id="rs-out" readonly rows="4" class="textarea textarea-bordered mt-3 w-full text-xs" aria-label="Kode cadangan progres lama">Membuat kode…</textarea>
        <button id="rs-copy" class="btn btn-primary mt-2 w-full" disabled>Salin kode cadangan</button>
        <p id="rs-msg" class="mt-2 min-h-5 text-center text-sm font-semibold text-error" role="alert"></p>
        <button id="rs-go" class="btn btn-error w-full" disabled>Reset sekarang</button>
        <button id="rs-back" class="btn btn-ghost mt-1 w-full">Batal</button>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    const q = s => d.querySelector(s), msg = (t, ok) => { const m = q('#rs-msg'); m.textContent = t || ''; m.className = 'mt-2 min-h-5 text-center text-sm font-semibold ' + (ok ? 'text-success' : 'text-error'); };
    let code = '', copied = false;
    q('#rs-back').onclick = () => back();
    toCode().then(c => {
      code = c; q('#rs-out').value = c; q('#rs-copy').disabled = false;
    }).catch(() => msg('Gagal membuat kode cadangan. Reset dibatalkan.'));
    q('#rs-copy').onclick = async () => {
      const o = q('#rs-out'); o.select();
      try {
        await navigator.clipboard.writeText(code);
        msg('Kode disalin. Simpan di catatan pribadimu.', true);
      } catch (e) {
        msg('Clipboard tidak tersedia. Salin manual kode yang dipilih sebelum mereset.', true);
      }
      copied = true; q('#rs-go').disabled = false;
    };
    q('#rs-go').onclick = async () => {
      if (!copied || !code) return;
      q('#rs-go').disabled = true; q('#rs-go').classList.add('loading');
      clearTimeout(timer);
      window.CPNSSkdTryoutRotation?.retainBeforeReset();
      KEYS.concat(EXTRA_KEYS).filter(key => key !== 'cpns_target_v1').forEach(del); del('cpns_dirty');
      if (sess()) { wr('cpns_dirty', 1); await push(false); }
      location.reload();
    };
    if (!d.open) d.showModal();
  }

  function ensureProfileDlg() {
    let d = document.getElementById('dlg-profile');
    if (!d) { d = document.createElement('dialog'); d.id = 'dlg-profile'; d.className = 'modal modal-bottom sm:modal-middle'; document.body.appendChild(d); }
    return d;
  }

  function openBackup(d = ensureProfileDlg(), opts = {}) {
    const fromOnboard = !!opts.returnToOnboarding;
    d.setAttribute('aria-labelledby', 'profile-backup-title');
    d.innerHTML = `
      <div class="modal-box max-w-sm">
        <h3 id="profile-backup-title" class="text-center text-lg font-extrabold">${fromOnboard ? 'Pulihkan progres belajar' : 'Pindahkan progres'}</h3>
        <p class="mt-1 text-center text-sm text-base-content/70">Buka file cadangan atau tempel kode progres. Cadangan menggabungkan riwayat, jadwal uji ulang, dan siklus pengukuran terbaru. Selesaikan tes sebelum berpindah perangkat karena draf ujian hanya tersimpan di perangkat asal.</p>
        <div class="mt-4 flex flex-wrap gap-2">
          ${fromOnboard ? '' : '<button type="button" id="bk-download" class="btn btn-outline flex-1">Unduh file progres</button>'}
          <button type="button" id="bk-open-file" class="btn btn-primary flex-1">Buka file cadangan</button>
          <input type="file" id="bk-file" accept=".json,application/json" hidden>
        </div>
        <div class="divider my-3 text-xs">atau gunakan kode</div>
        ${fromOnboard ? '' : `<label class="mb-2 flex items-center gap-2 text-sm">
          <input type="checkbox" id="bk-compatible" class="checkbox checkbox-sm"> Kode kompatibel (lebih panjang)
        </label>
        <button type="button" id="bk-copy" class="btn btn-outline mb-2 w-full">Salin kode progres</button>
        <textarea id="bk-out" readonly rows="3" class="textarea textarea-bordered mb-2 hidden w-full text-xs" aria-label="Kode progres"></textarea>`}
        <textarea id="bk-in" rows="4" placeholder="Tempel kode progres dari perangkat / browser lama di sini…" class="textarea textarea-bordered ${fromOnboard ? 'mt-4 ' : ''}w-full text-xs"></textarea>
        <p id="bk-msg" class="mt-2 min-h-5 text-center text-sm font-semibold text-error" role="alert"></p>
        <button id="bk-load" class="btn btn-primary w-full">Pulihkan progres</button>
        ${fromOnboard ? '' : '<div class="divider my-3 text-xs">atau mulai dari awal</div><button id="bk-reset" class="btn btn-outline btn-error w-full">Reset progres</button>'}
        <button id="bk-close" class="btn btn-ghost mt-2 w-full">${fromOnboard ? 'Kembali ke isi profil' : 'Kembali ke Profil'}</button>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    const q = s => d.querySelector(s), msg = (t, ok) => { const m = q('#bk-msg'); if (!m) return; m.textContent = t || ''; m.className = 'mt-2 min-h-5 text-center text-sm font-semibold ' + (ok ? 'text-success' : 'text-error'); };
    const closeBtn = q('#bk-close');
    if (closeBtn) closeBtn.onclick = () => {
      if (fromOnboard) openOnboarding();
      else if (location.hash === '#/profil') d.close();
      else openProfile(d.dataset.scope);
    };
    const resetBtn = q('#bk-reset'); if (resetBtn) resetBtn.onclick = () => openReset(d, () => openBackup(d, opts));
    const downloadBtn = q('#bk-download');
    if (downloadBtn) downloadBtn.onclick = () => {
      try { downloadBackup(); }
      catch (e) { msg('Gagal mengunduh file progres. Coba lagi atau gunakan kode progres.'); }
    };
    const copyBtn = q('#bk-copy');
    if (copyBtn) copyBtn.onclick = async () => {
      try {
        const code = await toCode(!q('#bk-compatible').checked), o = q('#bk-out');
        o.value = code; o.classList.remove('hidden'); o.select();
        if (navigator.clipboard) {
          try { await navigator.clipboard.writeText(code); msg('Kode disalin. Tempel di perangkat baru.', true); return; } catch (e) {}
        }
        msg('Salin kode yang dipilih, lalu tempel di perangkat baru.', true);
      } catch (e) { msg('Gagal membuat kode progres.'); }
    };
    const loadBtn = q('#bk-load');
    const fileInput = q('#bk-file'), openFileBtn = q('#bk-open-file');
    const recover = async read => {
      loadBtn.disabled = openFileBtn.disabled = true;
      try {
        restore(await read());
        const account = sess();
        if (account) touch('cpns_plan_v1');
        msg('Progres berhasil dipulihkan di perangkat ini. Memuat ulang…', true);
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        msg(e.message || 'Progres tidak dapat dipulihkan.');
        loadBtn.disabled = openFileBtn.disabled = false;
      }
    };
    loadBtn.onclick = () => recover(() => fromCode(q('#bk-in').value));
    openFileBtn.onclick = () => fileInput.click();
    fileInput.onchange = () => {
      const file = fileInput.files[0];
      fileInput.value = '';
      if (file) return recover(() => fromBackupFile(file));
    };
    if (!d.open) d.showModal();
  }

  /* Modal awal ketika belum ada profil / formasi dipilih saat masuk atau baru daftar */
  function openOnboarding() {
    const d = ensureProfileDlg();
    const preferred = window.App?.targetPreference?.() || {};
    const formHtml = window.App?.formasiSelectorHTML?.({
      idPrefix: 'ob',
      suggestDefault: true,
      formAttr: 'data-onboard="1"',
      submitLabel: '✓ Simpan Formasi ke Profil & Mulai',
      skipBtnHtml: '<button class="btn btn-ghost" type="button" id="ob-skip">Nanti saja</button>'
    }) || '';
    d.setAttribute('aria-labelledby', 'profile-onboard-title');
    d.innerHTML = `
      <div class="modal-box pf-modal">
        <header class="pf-hero">
          <div class="pf-avatar" aria-hidden="true">GO</div>
          <div class="pf-identity">
            <h2 id="profile-onboard-title">Mau Masuk Formasi &amp; Instansi Apa?</h2>
            <dl class="pf-target-card">
              <div><dt>Penentu Materi, SKB &amp; Planning</dt><dd>Otomatis tersaring khusus formasi pilihanmu</dd></div>
              <div><dt>Penyimpanan Profil</dt><dd>Tersimpan otomatis · bisa diubah kapan saja</dd></div>
            </dl>
          </div>
          <button type="button" id="ob-close" class="pf-close" aria-label="Tutup">×</button>
        </header>
        <section class="pf-content" aria-label="Pengaturan formasi awal">
          ${formHtml}
        </section>
        <footer class="pf-footer">
          <span class="text-xs font-semibold opacity-75">Sudah punya progres di perangkat / browser sebelumnya?</span>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="ob-restore" class="btn btn-outline btn-sm">♻ Pulihkan progres</button>
            ${HAS_SERVER ? '<button type="button" id="ob-login" class="btn btn-primary btn-sm">Masuk ke akun</button>' : ''}
          </div>
        </footer>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    const q = s => d.querySelector(s);
    const skipFn = () => { wr('cpns_onboard_skip_v1', 1); d.close(); };
    if (q('#ob-close')) q('#ob-close').onclick = skipFn;
    if (q('#ob-skip')) q('#ob-skip').onclick = skipFn;
    if (q('#ob-restore')) q('#ob-restore').onclick = () => openBackup(d, { returnToOnboarding: true });
    if (q('#ob-login')) q('#ob-login').onclick = () => { d.close(); open('masuk'); };
    if (!d.open) d.showModal();
    if (q('#ob-name')) q('#ob-name').focus();
  }

  function accountPanelHTML() {
    const u = (sess() || {}).u, st = syncStatus();
    const tone = !st.online ? 'text-amber-700' : (st.dirty ? 'text-sky-700' : 'text-emerald-700');
    const msg = !st.online
      ? `Mode Offline aktif · progres otomatis disimpan lokal${st.pending ? ` (${st.pending} perubahan menunggu sinkron saat online)` : ''}.`
      : (st.hasServer && st.loggedIn
        ? (st.dirty ? 'Online · menunggu sinkronisasi ke akun...' : 'Online · seluruh progres tersinkronisasi aman.')
        : 'Online · penyimpanan lokal 100% aktif (gunakan Pindahkan Progres untuk transfer antar perangkat).');
    return `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-extrabold text-slate-900">Akun &amp; Cadangan Progres</h2>
          <p class="mt-0.5 text-xs font-semibold ${tone}">${esc(msg)}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          ${st.dirty && st.online && st.hasServer && st.loggedIn ? '<button type="button" class="btn btn-xs btn-primary" onclick="Auth.syncNow().then(() => route())">Sinkronkan sekarang</button>' : ''}
          <button type="button" class="btn btn-outline btn-sm" onclick="Auth.openRestore()">♻ Pindahkan / Pulihkan progres</button>
          ${HAS_SERVER ? (u
            ? '<button type="button" class="btn btn-ghost btn-sm" onclick="Auth.logout()">Keluar akun</button>'
            : '<button type="button" class="btn btn-ghost btn-sm" onclick="Auth.open(\'masuk\')">Masuk</button><button type="button" class="btn btn-primary btn-sm" onclick="Auth.open(\'daftar\')">Daftar</button>') : ''}
        </div>
      </div>`;
  }

  /* lembar profil: default mengarahkan ke halaman #/profil (ujung kanan navbar), fallback dialog saat ujian */
  function openProfile(scope = 'SKD_FULL', notice = '') {
    if (!document.documentElement.classList.contains('in-exam') && !document.getElementById('dlg-profile')?.open) {
      if (notice && window.toast) window.toast(notice);
      if (location.hash === '#/profil' && typeof window.route === 'function') window.route();
      else location.hash = '#/profil';
      return;
    }
    const u = (sess() || {}).u, dirty = !!rd('cpns_dirty');
    let d = document.getElementById('dlg-profile');
    if (!d) { d = document.createElement('dialog'); d.id = 'dlg-profile'; d.className = 'modal modal-bottom sm:modal-middle'; document.body.appendChild(d); }
    d.dataset.scope = scope;
    d.setAttribute('aria-labelledby', 'profile-display-name');
    const preferred = window.App?.targetPreference() || {};
    const name = preferred.name || u || 'Profil belajar';
    const initials = Array.from(name.trim().split(/\s+/).slice(0, 2), part => Array.from(part)[0] || '').join('').toLocaleUpperCase('id');
    const field = window.App?.profileFieldName(preferred.bucket);
    d.innerHTML = `
      <div class="modal-box pf-modal">
        <header class="pf-hero">
          <div class="pf-avatar" aria-hidden="true">${esc(initials)}</div>
          <div class="pf-identity">
            <h2 id="profile-display-name">${esc(name)}</h2>
            <dl class="pf-target-card">
              <div><dt>Jabatan yang diincar</dt><dd>${esc(preferred.role || 'Belum ditentukan')}</dd></div>
              <div><dt>Bidang latihan SKB</dt><dd>${esc(field || 'Belum dipilih')}</dd></div>
            </dl>
          </div>
          <button type="button" id="pf-close" class="pf-close" aria-label="Tutup profil">×</button>
          <button type="button" id="pf-edit" class="btn btn-sm pf-edit">Edit profil</button>
        </header>
        ${notice ? `<p class="pf-notice" role="status">${esc(notice)}</p>` : ''}
        <div class="study-progress-profile">${window.App?.dailyReportButton() || ''}</div>
        <section id="profile-progress" class="pf-content" aria-label="Grafik dan kelemahan">${window.App?.profileProgressHTML(scope) || ''}</section>
        <footer class="pf-footer">
          <div id="pf-sync-box" class="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-base-300 bg-base-200/60 px-3 py-2 text-xs">
            ${(() => {
              const st = syncStatus();
              const tone = !st.online ? 'text-amber-700' : (st.dirty ? 'text-sky-700' : 'text-emerald-700');
              const msg = !st.online
                ? `Mode Offline aktif · progres otomatis disimpan lokal${st.pending ? ` (${st.pending} perubahan menunggu sinkron saat online)` : ''}.`
                : (st.hasServer && st.loggedIn
                  ? (st.dirty ? 'Online · menunggu sinkronisasi ke akun...' : 'Online · seluruh progres tersinkronisasi aman.')
                  : 'Online · penyimpanan lokal 100% aktif (isi URL Cloudflare Worker di js/config.js untuk auto-sync cloud, atau pindahkan lewat Kode Progres kapan saja).');
              return `<span class="font-semibold ${tone}">${esc(msg)}</span>${st.dirty && st.online && st.hasServer && st.loggedIn ? '<button type="button" id="pf-sync-now" class="btn btn-xs btn-primary">Sinkronkan sekarang</button>' : ''}`;
            })()}
          </div>
          <button type="button" id="pf-backup" class="btn btn-outline btn-sm">Pindahkan progres</button>
          ${HAS_SERVER ? (u
            ? '<button id="pf-out" class="btn btn-ghost btn-sm">Keluar dari akun</button>'
            : '<button id="pf-in" class="btn btn-ghost btn-sm">Masuk</button><button id="pf-reg" class="btn btn-ghost btn-sm">Daftar</button>') : ''}
          ${HAS_SERVER && u ? `<p>${dirty ? 'Progres tersimpan di perangkat ini & otomatis tersinkron saat online.' : 'Progres tersimpan aman di perangkat dan akun ini.'}</p>` : ''}
        </footer>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    const q = s => d.querySelector(s);
    q('#pf-close').onclick = () => d.close();
    if (q('#pf-sync-now')) q('#pf-sync-now').onclick = async () => {
      const ok = await syncNow();
      openProfile(d.dataset.scope, ok ? 'Progres offline berhasil disinkronkan.' : 'Sinkronisasi tertunda — progres tetap aman di perangkat.');
    };
    q('#pf-edit').onclick = () => {
      d.setAttribute('aria-labelledby', 'profile-edit-title');
      d.innerHTML = `<div class="modal-box pf-edit-modal"><h2 id="profile-edit-title">Edit profil</h2>
        ${window.App?.targetEditorHTML() || ''}</div>
        <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
      d.querySelector('#target-name')?.focus();
    };
    q('#pf-backup').onclick = () => openBackup(d);
    if (q('#pf-out')) q('#pf-out').onclick = () => { d.close(); logout(); };
    if (q('#pf-in')) q('#pf-in').onclick = () => { d.close(); open('masuk'); };
    if (q('#pf-reg')) q('#pf-reg').onclick = () => { d.close(); open('daftar'); };
    if (!d.open) d.showModal();
  }

  function tombstone(kind, id) {
    if (id) tombstoneMany(kind, [id]);
  }

  function tombstoneMany(kind, ids) {
    if (!['weak', 'wrong', 'book'].includes(kind) || !ids.length) return;
    const t = rd('cpns_tombstones_v1') || { weak: {}, wrong: {}, book: {} };
    t[kind] = dict(t[kind]) ? t[kind] : {};
    const at = Date.now();
    for (const id of ids) t[kind][id] = at;
    // Batasi ukuran tombstone per jenis agar localStorage tetap ramping
    const ents = Object.entries(t[kind]).sort((a, b) => b[1] - a[1]).slice(0, 250);
    t[kind] = Object.fromEntries(ents);
    wr('cpns_tombstones_v1', t);
    touch('cpns_tombstones_v1');
  }

  window.Auth = { hasServer: HAS_SERVER, _toCode: toCode, _fromCode: fromCode, touch, tombstone, tombstoneMany, syncStatus, syncNow, open, openProfile, openOnboarding, accountPanelHTML, openRestore: () => openBackup(ensureProfileDlg(), { returnToOnboarding: false }), logout, menuHTML, user: () => (sess() || {}).u || null };

  /* gerbang awal: tampil bila belum login dan belum memilih "tanpa akun" */
  if (HAS_SERVER && !sess() && !rd(GUEST)) {
    const start = () => { forced = true; view('daftar'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})();
