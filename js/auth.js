/* Akun sederhana (nama panggilan + PIN 6 digit) & sinkron progres.
   Progres tetap ditulis ke localStorage seperti biasa (app tetap jalan offline);
   salinannya dikirim ke server akun agar bisa dibuka di browser / HP lain. */
(function () {
  const API = window.CPNS_API || '', HAS_SERVER = !!API && !/GANTI/.test(API), SK = 'cpns_session_v1', GUEST = 'cpns_guest_v1';
  const KEYS = ['cpns_lesson_v1', 'cpns_seen_qids_v2', 'cpns_results_v3',
    'cpns_review_v1', 'cpns_plan_v1', 'cpns_plan_q_v1', 'cpns_target_v1', 'cpns_exam_history_v1'];
  const EXTRA_KEYS = [
    'cpns_rk_read_v1', 'cpns_weak_materi_v1', 'cpns_plan_ended_v1', 'cpns_bookmarks_v1',
    'cpns_wrong_qids_v1', 'cpns_jalur_v1', 'cpns_interview_notes_v1', 'cpns_pauli_best_v1',
    'cpns_custom_packs_v2', 'cpns_tombstones_v1', 'cpns_hots_v1'
  ];
  const dict = value => value && typeof value === 'object' && !Array.isArray(value);
  const records = value => Object.entries(value || {}).filter(([key]) => !['__proto__', 'constructor', 'prototype'].includes(key));
  const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const del = k => { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } };
  const sess = () => rd(SK);
  const hasDeveloperSession = () => HAS_SERVER && sess()?.developer === true;
  let developerVerified = false;
  const DRAFT_KEYS = ['cpns_exam_draft_v1', 'cpns_exam_drafts_v1', 'cpns_lesson_draft_v1', 'cpns_rk_draft_v1'];
  const DRAFT_UPDATES = 'cpns_draft_updates_v1', ACCOUNT_DRAFTS = 'cpns_account_drafts_v1';
  function snapshot(includeDrafts = hasDeveloperSession()) {
    const data = KEYS.concat(EXTRA_KEYS).reduce((o, k) => { const v = rd(k); if (v != null) o[k] = v; return o; }, {});
    if (includeDrafts) {
      const updates = rd(DRAFT_UPDATES) || {};
      data[ACCOUNT_DRAFTS] = {};
      for (const key of DRAFT_KEYS) {
        const value = rd(key);
        if (value != null || updates[key]) data[ACCOUNT_DRAFTS][key] = { at: updates[key] || value?.savedAt || value?.at || 1, value };
      }
    }
    return data;
  }

  async function call(body) {
    let r;
    try { r = await fetch(API, { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: window.AbortSignal?.timeout?.(12000) }); }
    catch (e) { throw new Error('Tidak bisa terhubung ke server. Periksa koneksi internet.'); }
    let j = {}; try { j = await r.json(); } catch (e) { throw new Error('Server akun tidak merespons dengan benar. Periksa alamat Worker di js/config.js.'); }
    if (!r.ok) throw new Error(j.error || 'Terjadi kesalahan.');
    return j;
  }

  async function loadDeveloperContent() {
    const s = sess();
    if (!hasDeveloperSession()) return null;
    const r = await call({ action: 'developer_content', username: s.u, token: s.t });
    if (r.role !== 'Developer' || r.content?.version !== 1 || sess()?.t !== s.t) return null;
    developerVerified = true;
    return r.content;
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
    for (const source of [a, b]) {
      for (const [key, next] of records(source.cpns_results_v3)) {
        if (!dict(next) || !dict(next.best)) continue;
        const last = dict(next.last) ? next.last : next.best;
        const prev = R[key];
        if (!prev) { R[key] = { ...next, last }; continue; }
        const newer = (last.date || 0) >= (prev.last.date || 0);
        const best = next.best.score > prev.best.score || (next.best.score === prev.best.score && newer) ? next.best : prev.best;
        R[key] = { attempts: Math.max(next.attempts || 0, prev.attempts || 0), best, last: newer ? last : prev.last };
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
    for (const source of [a, b]) {
      if (!Array.isArray(source.cpns_exam_history_v1)) continue;
      for (const item of source.cpns_exam_history_v1) {
        if (!dict(item) || typeof item.id !== 'string' || !/^(?:SKD_FULL|SKB_[A-Z0-9_]+)$/.test(item.group)
          || !Number.isFinite(item.date) || item.date <= 0 || item.date > 8.64e15 || !Number.isFinite(item.max) || item.max <= 0
          || !Number.isFinite(item.score) || item.score < 0 || item.score > item.max) continue;
        const parts = Object.fromEntries(records(item.parts).filter(([name, value]) =>
          ['TWK', 'TIU', 'TKP', 'Verbal', 'Numerik', 'Figural'].includes(name) && dict(value)
          && Number.isFinite(value.score) && Number.isFinite(value.max)));
        sessions.set(item.id, { id: item.id, date: item.date, group: item.group, score: item.score,
          max: item.max, parts, fresh: Number.isFinite(item.fresh) ? item.fresh : 0,
          lessons: Number.isFinite(item.lessons) ? item.lessons : 0, assisted: !!item.assisted });
      }
    }

    const ap = a.cpns_plan_v1, bp = b.cpns_plan_v1;
    const plan = (ap?.updated || ap?.at || 0) > (bp?.updated || bp?.at || 0) ? ap : bp || ap || null;
    const aTarget = a.cpns_target_v1, bTarget = b.cpns_target_v1;
    const target = (aTarget?.at || 0) > (bTarget?.at || 0) ? aTarget : bTarget || aTarget || null;
    const sets = plan && !plan.reset ? [a.cpns_plan_q_v1, b.cpns_plan_q_v1].filter(p => p && p.at === plan.at) : [];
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
      cpns_exam_history_v1: [...sessions.values()].sort((x, y) => x.date - y.date || x.id.localeCompare(y.id)).slice(-160),
      cpns_target_v1: target, cpns_plan_v1: plan, cpns_plan_q_v1: sets.length ? { at: plan.at, sets: Object.assign({}, ...sets.map(p => p.sets)) } : null,
      cpns_tombstones_v1: tombstones
    };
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
    if (dict(a.cpns_hots_v1?.cats) || dict(b.cpns_hots_v1?.cats)) {
      const hots = [a.cpns_hots_v1, b.cpns_hots_v1].filter(src => dict(src?.cats));
      const stepTime = step => Number(step.history?.[0]?.date) || 0;
      const cats = {};
      for (const cat of ['TWK', 'TIU', 'TKP']) {
        const states = hots.map(src => src.cats[cat]).filter(state => Array.isArray(state?.steps));
        const steps = new Map();
        for (const state of states) {
          for (const step of state.steps) {
            if (!dict(step) || typeof step.id !== 'string') continue;
            const prev = steps.get(step.id);
            if (!prev) { steps.set(step.id, step); continue; }
            const recent = Boolean(prev.frozen || prev.done) !== Boolean(step.frozen || step.done)
              ? (prev.frozen || prev.done ? prev : step)
              : (stepTime(step) >= stepTime(prev) ? step : prev);
            const best = (step.bestScore ?? -1) >= (prev.bestScore ?? -1) ? step : prev;
            const history = new Map();
            for (const entry of [...(Array.isArray(prev.history) ? prev.history : []), ...(Array.isArray(step.history) ? step.history : [])]) {
              if (dict(entry)) history.set(JSON.stringify(entry), entry);
            }
            steps.set(step.id, { ...recent, done: !!(prev.done || step.done), frozen: !!(prev.frozen || step.frozen),
              attempts: Math.max(prev.attempts || 0, step.attempts || 0),
              bestScore: best.bestScore, bestMax: best.bestMax, bestPct: best.bestPct,
              history: [...history.values()].sort((a, b) => b.date - a.date).slice(0, 20) });
          }
        }
        cats[cat] = { nextSeq: Math.max(1, ...states.map(state => Number(state.nextSeq) || 1)), steps: [...steps.values()] };
      }
      out.cpns_hots_v1 = { v: 1, customBatchSeq: Math.max(0, ...hots.map(src => Number(src.customBatchSeq) || 0)), cats };
    }
    return out;
  }

  function restore(data, withDrafts = false) {
    const before = snapshot(withDrafts), merged = merge(data, before), written = [];
    for (const key of KEYS.concat(EXTRA_KEYS)) if (merged[key] == null) delete merged[key];
    if (withDrafts) {
      const updates = {};
      for (const key of DRAFT_KEYS) {
        const cloud = data?.[ACCOUNT_DRAFTS]?.[key], local = before[ACCOUNT_DRAFTS]?.[key];
        const draft = (local?.at || 0) >= (cloud?.at || 0) ? local : cloud;
        if (draft) { merged[key] = draft.value ?? null; updates[key] = draft.at; }
      }
      merged[DRAFT_UPDATES] = updates;
    }
    const previous = Object.fromEntries(Object.keys(merged).map(k => [k, rd(k)]));
    for (const [key, value] of Object.entries(merged)) {
      if (!wr(key, value)) {
        for (const restored of written) {
          if (previous[restored] == null) del(restored);
          else wr(restored, previous[restored]);
        }
        throw new Error('Penyimpanan perangkat penuh atau diblokir. Simpan kode dan coba lagi.');
      }
      written.push(key);
    }
    del('cpns_onboard_skip_v1');
  }

  /* ---------- kirim ke server (ditunda agar hemat) & pelacakan progres offline ---------- */
  const OFFLINE_KEY = 'cpns_offline_sync_v1';
  const TRACKED_KEYS = KEYS.concat(EXTRA_KEYS, ACCOUNT_DRAFTS);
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
    if (hasDeveloperSession() && !developerVerified) return false;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { wr('cpns_dirty', 1); notifySync(); return false; }
    const sent = revision;
    pending = (async () => {
      try {
        const body = JSON.stringify({ action: 'push', username: s.u, token: s.t, data: snapshot() });
        const background = !!keepalive && new TextEncoder().encode(body).length < 64000;
        const r = await fetch(API, { method: 'POST', keepalive: background, cache: 'no-store',
          headers: { 'Content-Type': 'application/json' }, body, signal: window.AbortSignal?.timeout?.(12000) });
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
  function touchDraft(key) {
    if (!hasDeveloperSession() || !developerVerified || !DRAFT_KEYS.includes(key)) return;
    wr(DRAFT_UPDATES, { ...(rd(DRAFT_UPDATES) || {}), [key]: Date.now() });
    touch(ACCOUNT_DRAFTS);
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
  window.addEventListener('storage', event => {
    if (developerVerified && (event.key === SK || event.key === null)) location.reload();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && developerVerified && !hasDeveloperSession()) location.reload();
  });
  if (rd('cpns_dirty')) setTimeout(() => syncNow(), 1500);


  /* ---------- mode TANPA server: pindah perangkat lewat kode progres ---------- */
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = t => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  async function toCode() {
    const json = JSON.stringify(snapshot(false));
    if (window.CompressionStream && window.DecompressionStream) {
      try {
        const buf = new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
        return 'CPNS1.' + b64(buf);
      } catch (e) { /* Browser lama dapat memakai format tanpa kompresi. */ }
    }
    return 'CPNS0.' + b64(new TextEncoder().encode(json));
  }
  async function fromCode(code) {
    const m = /^CPNS([01])\.([A-Za-z0-9_-]+)$/.exec(String(code).replace(/\s+/g, ''));
    if (!m) throw new Error('Kode tidak valid. Salin kode lengkap dari perangkat lama.');
    if (m[1] === '1' && !window.DecompressionStream) throw new Error('Browser ini belum mendukung kode terkompresi. Coba kode ini di browser yang lebih baru.');
    const bytes = unb64(m[2]);
    let u8 = bytes;
    if (m[1] === '1') {
      try {
        u8 = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      } catch (e) { throw new Error('Kode terkompresi rusak atau belum didukung browser ini. Periksa kode atau gunakan browser yang lebih baru.'); }
    }
    let data;
    try { data = JSON.parse(new TextDecoder().decode(u8)); }
    catch (e) { throw new Error('Kode tidak valid. Salin kode lengkap dari perangkat lama.'); }
    if (!dict(data) || (Object.keys(data).length && !KEYS.concat(EXTRA_KEYS).some(k => Object.hasOwn(data, k)))) throw new Error('Kode ini tidak berisi data progres GOCPNS.');
    return Object.fromEntries(KEYS.concat(EXTRA_KEYS).filter(k => Object.hasOwn(data, k)).map(k => [k, data[k]]));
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
    const reg = mode === 'daftar', dev = mode === 'developer', d = ensureDlg();
    d.innerHTML = `
      <div class="modal-box max-w-sm">
        <div class="text-center">
          <h3 class="text-xl font-extrabold">${dev ? 'Masuk Developer' : (reg ? 'Buat akun belajar' : 'Masuk ke akun')}</h3>
          <p class="mt-1 text-sm text-base-content/70">${dev ? 'Gunakan nama akun, PIN, dan kunci akses pribadi.' : (reg ? 'Progres tersimpan di akunmu dan bisa dibuka di HP / browser lain.' : 'Pakai nama panggilan & PIN yang dulu kamu buat.')}</p>
        </div>
        <label class="mt-4 block"><span class="mb-1 block text-xs font-bold text-base-content/70">Nama panggilan</span>
          <input id="au-user" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="mis. budi_cpns" class="input input-bordered w-full">
        </label>
        ${pinBoxes('au-pin', 'PIN 6 digit')}
        ${reg ? pinBoxes('au-pin2', 'Ulangi PIN') : ''}
        ${dev ? `<label class="mt-3 block"><span class="mb-1 block text-xs font-bold">Kunci akses Developer</span>
          <input id="au-access" type="password" autocomplete="current-password" maxlength="512" class="input input-bordered w-full">
        </label>` : ''}
        <p id="au-err" class="mt-3 min-h-5 text-center text-sm font-semibold text-error" role="alert"></p>
        ${reg ? '<p class="mb-3 text-center text-xs text-base-content/60">Ingat PIN-mu. PIN tidak bisa dipulihkan jika lupa.</p>' : ''}
        <button id="au-go" class="btn btn-primary w-full">${reg ? 'Buat akun &amp; mulai' : 'Masuk'}</button>
        <div class="divider my-3 text-xs">atau</div>
        <button id="au-sw" class="btn btn-outline w-full">${dev || reg ? 'Masuk ke akun biasa' : 'Belum punya akun? Daftar'}</button>
        <div class="mt-3 text-center">
          ${!dev && HAS_SERVER ? '<button id="au-dev" class="btn btn-ghost btn-xs">Masuk Developer</button>' : ''}
          <button id="au-skip" class="btn btn-ghost btn-xs text-base-content/60">${forced ? 'Lanjut tanpa akun (data hanya di perangkat ini)' : 'Tutup'}</button>
        </div>
      </div>`;
    const $ = s => d.querySelector(s), err = m => { $('#au-err').textContent = m || ''; };
    const user = $('#au-user'), p1 = $('#au-pin'), p2 = $('#au-pin2'), go = $('#au-go');
    user.addEventListener('input', () => { user.value = user.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); });
    user.addEventListener('keydown', e => { if (e.key === 'Enter') p1.querySelector('input').focus(); });
    wirePin(p1, submit); if (p2) wirePin(p2, submit);
    $('#au-sw').onclick = () => view(reg || dev ? 'masuk' : 'daftar');
    const devButton = $('#au-dev'), access = $('#au-access');
    if (devButton) devButton.onclick = () => view('developer');
    if (access) access.onkeydown = e => { if (e.key === 'Enter') submit(); };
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
      if (dev && !access.value) return err('Masukkan kunci akses Developer.');
      if (sess() && (sess().u !== u || (sess().developer && !dev))) {
        return err('Keluar dari akun yang sedang aktif sebelum mengganti akun.');
      }
      err(''); go.disabled = true; go.classList.add('loading');
      try {
        if (reg) {
          const r = await call({ action: 'register', username: u, pin, data: snapshot() });
          wr(SK, { u, t: r.token }); del(GUEST); forced = false; d.close();
          if (window.toast) window.toast('Akun dibuat. Pilih formasi CPNS tujuanmu untuk menyaring SKB & Materi!');
          if (typeof window.route === 'function' && !document.documentElement.classList.contains('in-exam')) window.route();
          if (!rd('cpns_onboard_done_v1') && !(window.App?.targetPreference?.().bucket)) openOnboarding();
        } else {
          const r = await call(dev
            ? { action: 'developer_login', username: u, pin, accessKey: access.value }
            : { action: 'login', username: u, pin });
          restore(r.data, dev);
          if (!wr(SK, { u, t: r.token, ...(dev ? { developer: true } : {}) })) {
            throw new Error('Browser gagal menyimpan sesi akun.');
          }
          if (dev) access.value = '';
          del(GUEST); wr('cpns_dirty', 1);
          if (!dev) await push(false);
          else location.hash = '#/profil';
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
    if (hasDeveloperSession()) {
      const s = sess();
      try { await call({ action: 'developer_logout', username: s.u, token: s.t }); }
      catch (e) { window.toast?.(e.message); return; }
    }
    KEYS.concat(EXTRA_KEYS).forEach(del);
    [...DRAFT_KEYS, DRAFT_UPDATES, 'cpns_offline_sync_v1', 'cpns_onboard_done_v1', 'cpns_onboard_skip_v1', SK, GUEST, 'cpns_dirty'].forEach(del);
    location.reload();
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
        <p class="mt-1 text-center text-sm text-base-content/70">Kode ini membawa progres materi, hasil latihan, daftar kelemahan, hafalan, grafik, profil, dan Planning. Tempel kode progres lama untuk memulihkan datamu di sini.</p>
        ${fromOnboard ? '' : '<button id="bk-copy" class="btn btn-primary mt-4 w-full">Salin kode progres</button><textarea id="bk-out" readonly rows="3" class="textarea textarea-bordered mt-2 hidden w-full text-xs" aria-label="Kode progres"></textarea><div class="divider my-3 text-xs">atau pulihkan</div>'}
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
    const copyBtn = q('#bk-copy');
    if (copyBtn) copyBtn.onclick = async () => {
      try {
        const code = await toCode(), o = q('#bk-out');
        o.value = code; o.classList.remove('hidden'); o.select();
        if (navigator.clipboard) {
          try { await navigator.clipboard.writeText(code); msg('Kode disalin. Tempel di perangkat baru.', true); return; } catch (e) {}
        }
        msg('Salin kode yang dipilih, lalu tempel di perangkat baru.', true);
      } catch (e) { msg('Gagal membuat kode progres.'); }
    };
    const loadBtn = q('#bk-load');
    if (loadBtn) loadBtn.onclick = async () => {
      loadBtn.disabled = true;
      try {
        restore(await fromCode(q('#bk-in').value));
        const account = sess();
        if (account) touch('cpns_plan_v1');
        msg('Progres berhasil dipulihkan di perangkat ini. Memuat ulang…', true);
        setTimeout(() => location.reload(), 700);
      } catch (e) { msg(e.message || 'Kode tidak valid.'); loadBtn.disabled = false; }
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
    if (!['weak', 'wrong', 'book'].includes(kind) || !id) return;
    const t = rd('cpns_tombstones_v1') || { weak: {}, wrong: {}, book: {} };
    t[kind] = dict(t[kind]) ? t[kind] : {};
    t[kind][id] = Date.now();
    // Batasi ukuran tombstone per jenis agar localStorage tetap ramping
    const ents = Object.entries(t[kind]).sort((a, b) => b[1] - a[1]).slice(0, 250);
    t[kind] = Object.fromEntries(ents);
    wr('cpns_tombstones_v1', t);
    touch('cpns_tombstones_v1');
  }

  window.Auth = { hasServer: HAS_SERVER, touchDraft, hasDeveloperSession, loadDeveloperContent, isDeveloper: () => developerVerified && hasDeveloperSession(), _toCode: toCode, _fromCode: fromCode, touch, tombstone, syncStatus, syncNow, open, openProfile, openOnboarding, accountPanelHTML, openRestore: () => openBackup(ensureProfileDlg(), { returnToOnboarding: false }), logout, menuHTML, user: () => (sess() || {}).u || null };

  /* gerbang awal: tampil bila belum login dan belum memilih "tanpa akun" */
  if (HAS_SERVER && !sess() && !rd(GUEST)) {
    const start = () => { forced = true; view('daftar'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})();
