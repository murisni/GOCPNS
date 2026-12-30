/* Pengacakan Tryout SKD. Simpan ID soal secara lokal, terpisah dari skor. */
const skdTryoutRotation = (() => {
  const storageKey = 'cpns_skd_tryout_rotation_v1';
  const packKey = /^SKD_(?:(?:FULL|TIU)(?:_PENGAYAAN)?|TWK|TKP|HOTS|ULTRA(?:_TWK|_TIU|_TKP)?)(?:_CAKUPAN)?-\d+$/;
  const supports = pack => pack?.mode === 'SKD' && !pack.plan && !pack.nonKisi && !pack.measureDay &&
    !pack.skillReview && !pack.adaptive && packKey.test(pack.key);
  const read = () => {
    const saved = store.get(storageKey, null);
    return {
      last: saved?.last && typeof saved.last === 'object' ? { ...saved.last } : {},
      retained: Array.isArray(saved?.retained) ? saved.retained : []
    };
  };
  const resolveId = id => typeof id === 'string' && id ? questions.resolve(id) : null;
  const uniqueIds = items => [...new Set(items.map(resolveId).filter(Boolean))];
  const draftIds = d => d.qs.map(ref => ref?.id || ref?.raw?.id);
  const historyIds = run => Object.values(run.patternResults || {}).flatMap(rows => rows.map(row => row[1]));

  function keepLatest(last, key, ids, at) {
    if (!packKey.test(key || '') || !Number.isFinite(at) || at <= 0) return;
    const list = uniqueIds(ids).slice(0, 110), prev = last[key];
    // Nilai agregat lama tidak dapat menggantikan daftar ID yang diketahui.
    const hasPreviousIds = Array.isArray(prev?.ids) && prev.ids.length > 0;
    if (!prev || (list.length ? !hasPreviousIds || at >= prev.at : !hasPreviousIds && at >= prev.at)) {
      last[key] = { at, ids: list };
    }
  }

  function archivedExposure(retained) {
    const ids = new Set(uniqueIds(retained)), keys = new Set(), templates = new Set();
    const index = planQIndex();
    for (const id of ids) {
      const q = index.get(id);
      if (q) { keys.add(questions.key(q)); templates.add(questions.pattern(q)); }
    }
    return { ids, keys, templates };
  }

  function exposure(qs) {
    const old = archivedExposure(read().retained);
    const fresh = qs.map(q => !seenBefore(q) && !old.ids.has(questions.resolve(q.id)) && !old.keys.has(questions.key(q)));
    const patterns = new Set([...seenPatterns, ...old.templates]);
    const novel = qs.map((q, i) => {
      const pattern = questions.pattern(q);
      const different = fresh[i] && !patterns.has(pattern);
      patterns.add(pattern);
      return different;
    });
    return { fresh, novel };
  }

  function lastFor(key, saved) {
    const last = { [key]: saved };
    const draft = loadExamDraft(key);
    if (draft) keepLatest(last, key, draftIds(draft), draft.savedAt);
    const latest = examHistory.findLast(run => run.packKey === key);
    if (latest) keepLatest(last, key, historyIds(latest), latest.date);
    const rec = results[key];
    if (rec) keepLatest(last, key, [], rec.last?.date || rec.prevDate || rec.best?.date);
    return last[key];
  }

  function remember(pack) {
    if (!supports(pack)) return;
    const data = read();
    data.last[pack.key] = { at: Date.now(), ids: uniqueIds(pack.questions.map(q => q.id)) };
    store.set(storageKey, data);
  }

  function retainBeforeReset() {
    const data = read();
    for (const run of examHistory) keepLatest(data.last, run.packKey, historyIds(run), run.date);
    for (const [key, rec] of Object.entries(results)) {
      keepLatest(data.last, key, [], rec.last?.date || rec.prevDate || rec.best?.date);
    }
    const drafts = loadExamDraftsMap(), draft = loadExamDraft();
    if (draft) drafts[draft.pack.key] = draft;
    for (const [key, d] of Object.entries(drafts)) keepLatest(data.last, key, draftIds(d), d.savedAt);
    // Hanya ID SKD. Ini dipakai saat memilih soal, tanpa membawa nilai atau jawaban.
    const index = planQIndex();
    data.retained = uniqueIds([...data.retained, ...seen]).filter(id => Object.hasOwn(FULL_MIX, index.get(id)?.category));
    store.set(storageKey, data);
  }

  function eligible(q) {
    if (!q || q.pendingReview || !Object.hasOwn(FULL_MIX, q.category) || !isActiveQuestion(q) ||
      q.options?.length !== 5 || !questions.valid(q) || !skdPatterns.of(q)) return false;
    return q.scores.slice().sort().join('') === (q.category === 'TKP' ? '12345' : '00005');
  }

  function replaceDraftQuestion(pack, target, blocked, oldId) {
    if (!target) return null;
    const pattern = skdPatterns.of(target), cat = target.category;
    const bucket = bucketOfId[target.id] || 'SKD_' + cat;
    const candidates = bucket === 'TIU_PENGAYAAN' ? activeBank(bucket) : interleaveTryoutPool('SKD_' + cat);
    const legal = q => q.category === cat && eligible(q) && !blocked.has(questions.key(q));
    const sameTopic = q => legal(q) && skdPatterns.of(q).skill === pattern?.skill;
    const samePattern = q => legal(q) && skdPatterns.of(q).id === pattern?.id;
    if (!pack.coverageSeries && oldId) {
      const curated = candidates.find(q => q.replaces === oldId && legal(q));
      if (curated) return curated;
    }
    const exact = candidates.find(q => samePattern(q) && !seenBefore(q)) || candidates.find(samePattern);
    if (exact || pack.coverageSeries || bucket === 'TIU_PENGAYAAN') return exact;
    return candidates.find(q => sameTopic(q) && !seenBefore(q)) || candidates.find(sameTopic) || candidates.find(legal);
  }

  function slot(pack, q, pattern) {
    if (pack.coverageSeries || pack.tiuFocusPatterns?.includes(pattern.id)) return pattern.id;
    const bucket = bucketOfId[q.id] || 'SKD_' + q.category;
    return bucket + ':' + pattern.skill;
  }

  function tiuFocus(pack) {
    if (!/^SKD_FULL-\d+$/.test(pack.key)) return [];
    const count = packsFor('SKD_FULL', { preview: true }).length;
    const focus = [];
    for (const skills of Object.values(kisi2026.tiuTypes)) {
      const patterns = skills.flatMap(skill => skdPatterns.entries.filter(p => p.cat === 'TIU' && p.skill === skill));
      patterns.forEach((p, i) => { if (i % count === pack.no - 1) focus.push(p.id); });
    }
    return focus;
  }

  function quotas(pack) {
    const out = new Map();
    for (const q of pack.questions) {
      const pattern = skdPatterns.of(q);
      if (!pattern) return null;
      const key = slot(pack, q, pattern);
      if (!out.has(key)) out.set(key, { cat: q.category, skill: pattern.skill, count: 0 });
      out.get(key).count++;
    }
    // Sebarkan Tryout khusus reguler ke seluruh topik subtes bila cukup slot.
    if (!/^SKD_(TWK|TIU|TKP)-\d+$/.test(pack.key)) return out;
    const cat = pack.group.slice(4), bucket = pack.group;
    const typeFor = skill => Object.keys(kisi2026.tiuTypes).find(type => kisi2026.tiuTypes[type].includes(skill));
    for (const [skill] of skdStudy.syllabus[cat]) {
      const key = bucket + ':' + skill;
      if (out.has(key)) continue;
      const rows = [...out.values()].filter(row => row.count > 1 && (cat !== 'TIU' || typeFor(row.skill) === typeFor(skill)));
      const donor = rows.sort((a, b) => b.count - a.count)[0];
      if (donor) { donor.count--; out.set(key, { cat, skill, count: 1 }); }
    }
    return out;
  }

  function pick(pack, options = {}) {
    const blueprint = quotas(pack);
    if (!blueprint || !pack.questions.length) return null;
    const data = read();
    const last = lastFor(pack.key, data.last[pack.key]);
    const prior = archivedExposure(Array.isArray(last?.ids) ? last.ids : []);
    const before = archivedExposure(data.retained);
    const reserved = new Set(reservedFinalKeys());
    const wanted = new Set(blueprint.keys()), pool = new Map();
    const cats = new Set(pack.questions.map(q => q.category));
    const available = [...cats].flatMap(cat => interleaveTryoutPool('SKD_' + cat));
    if (pack.key.includes('_PENGAYAAN-')) available.push(...activeBank('TIU_PENGAYAAN'));
    for (const q of shuffle(available.concat(pack.questions), options.seed)) {
      const pattern = skdPatterns.of(q);
      if (!pattern || !eligible(q)) continue;
      const key = slot(pack, q, pattern), identity = questions.key(q);
      if (!wanted.has(key) || reserved.has(identity)) continue;
      if (!pool.has(key)) pool.set(key, new Map());
      if (pool.get(key).has(identity)) continue;
      const id = questions.resolve(q.id), template = questions.pattern(q);
      const repeat = prior.ids.has(id) || prior.keys.has(identity);
      const old = repeat || seenBefore(q) || before.ids.has(id) || before.keys.has(identity);
      const style = pack.ultra ? 60 - Math.min(60, ultraRank(q)) : pack.hots && !isHotsQuestion(q) ? 20 : 0;
      const shape = q.category === 'TKP' ? progressTools.optionShape(q) : null;
      const rank = Number(repeat) * 100000 + Number(old) * 10000 + style +
        Number(seenPatterns.has(template) || before.templates.has(template) || prior.templates.has(template)) * 80;
      pool.get(key).set(identity, { q, id, identity, pattern: pattern.id, template, repeat, rank, shape });
    }

    const keys = new Set(), ids = new Set(), patterns = new Set(), templates = new Set(), picked = [];
    let long = 0, short = 0, tkp = 0;
    for (const [key, { count }] of blueprint) {
      for (let i = 0; i < count; i++) {
        let next, best = Infinity;
        for (const item of pool.get(key)?.values() || []) {
          if (keys.has(item.identity) || ids.has(item.id)) continue;
          const bias = item.shape ? Math.abs(long + item.shape.long - 3 * (tkp + 1)) +
            Math.abs(short + item.shape.short - 3 * (tkp + 1)) : 0;
          const rank = item.rank + bias + (templates.has(item.template) ? 200 : 0) + (patterns.has(item.pattern) ? 24 : 0);
          if (rank < best) { best = rank; next = item; }
        }
        if (!next) return null;
        picked.push(next); keys.add(next.identity); ids.add(next.id); patterns.add(next.pattern); templates.add(next.template);
        if (next.shape) { tkp++; long += next.shape.long; short += next.shape.short; }
      }
    }
    const selected = [...cats].flatMap(cat => shuffle(
      picked.filter(item => item.q.category === cat).map(item => item.q), options.seed == null ? undefined : options.seed + ':' + cat));
    return {
      ...pack, questions: selected,
      rotation: { former: last ? prior.ids.size : null, same: picked.filter(item => item.repeat).length,
        target: Math.floor(selected.length * 10 / 110) }
    };
  }

  return { storageKey, supports, eligible, replaceDraftQuestion, tiuFocus, pick, exposure, remember, retainBeforeReset };
})();
window.CPNSSkdTryoutRotation = skdTryoutRotation;
