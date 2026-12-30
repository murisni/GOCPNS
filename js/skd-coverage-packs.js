/* Seri Tryout yang menjadwalkan seluruh pola di Mapping. */
const skdCoveragePacks = (() => {
  const categories = ['TWK', 'TIU', 'TKP'];
  const seriesKey = /^(SKD_(?:FULL|TWK|TIU|TKP))_CAKUPAN-([1-9]\d*)$/;
  let cache;

  function blocksFor(cats) {
    return cats.flatMap(cat => cat === 'TIU'
      ? Object.entries(TIU_MIX).map(([type, size]) => ({
        cat, type, size, skills: kisi2026.tiuTypes[type]
      }))
      : [{
        cat, type: cat, size: FULL_MIX[cat],
        skills: skdStudy.syllabus[cat].map(([skill]) => skill)
      }]);
  }

  function catalogBlocks(cats) {
    return blocksFor(cats).map(block => ({
      ...block,
      patterns: block.skills.map(skill => skdPatterns.entries.filter(p => p.cat === block.cat && p.skill === skill))
    }));
  }

  function buildSeries(group) {
    const cat = group.slice(4);
    const blocks = catalogBlocks(cat === 'FULL' ? categories : [cat]);
    let count = Math.max(...blocks.map(block => Math.ceil(block.patterns.flat().length / block.size)));
    // Tiap kompetensi perlu muncul di setiap paket. Pola yang sedikit
    // muncul kembali dengan soal berbeda supaya cakupan topiknya merata.
    while (blocks.some(block => block.patterns.reduce((n, list) => n + Math.max(count, list.length), 0) > count * block.size)) {
      count++;
    }
    return {
      group, count, keys: new Set(), templates: new Set(),
      blocks: blocks.map(block => ({
        ...block,
        rows: Array.from({ length: count }, () => ({ questions: [], patterns: new Set(), long: 0, short: 0 }))
      }))
    };
  }

  function takeQuestion(pattern, row, series, candidates, acrossSeries, allowShared = false) {
    let next, best = Infinity;
    for (const item of candidates.get(pattern.id) || []) {
      if (series.keys.has(item.key) || (!allowShared && acrossSeries.has(item.key))) continue;
      // Jaga variasi konteks dan kurangi peluang menebak TKP dari panjang opsi.
      const lengthBias = item.shape
        ? Math.abs(row.long + item.shape.long - 3 * (row.questions.length + 1)) +
          Math.abs(row.short + item.shape.short - 3 * (row.questions.length + 1)) : 0;
      const rank = Number(acrossSeries.has(item.key)) * 1000 + Number(series.templates.has(item.template)) * 100 +
        lengthBias + item.editorial;
      if (rank < best) { next = item; best = rank; }
    }
    if (!next) return false;
    series.keys.add(next.key);
    series.templates.add(next.template);
    acrossSeries.add(next.key);
    row.questions.push(next.q);
    row.patterns.add(pattern.id);
    row.long += next.shape?.long || 0;
    row.short += next.shape?.short || 0;
    return true;
  }

  function build(pools) {
    const candidates = new Map(), acrossSeries = new Set();
    for (const [i, cat] of categories.entries()) {
      const scores = cat === 'TKP' ? '12345' : '00005';
      for (const q of shuffle(pools[i], 'cakupan-kandidat:' + cat)) {
        const p = skdPatterns.of(q, cat);
        if (!p || q.category !== cat || q.pendingReview || q.options.length !== 5 || !questions.valid(q) ||
          q.scores.slice().sort().join('') !== scores) continue;
        if (!candidates.has(p.id)) candidates.set(p.id, []);
        const shape = cat === 'TKP' ? progressTools.optionShape(q) : null;
        const editorial = cat === 'TKP' ? Number(!q.scoreContrast && !q.reasons?.some(Boolean)) * 2
          : cat === 'TWK' ? Number(!q.source) : 0;
        candidates.get(p.id).push({ q, key: questions.key(q), template: questions.pattern(q), shape, editorial });
      }
    }

    const allSeries = ['SKD_FULL', ...categories.map(cat => 'SKD_' + cat)].map(buildSeries);
    for (const series of allSeries) {
      // Jadwalkan semua pola wajib sebelum menambah soal pengisi.
      for (const block of series.blocks) {
        let slot = 0;
        for (const list of block.patterns) {
          for (let i = 0; i < Math.max(series.count, list.length); i++) {
            const row = block.rows[slot++ % series.count];
            takeQuestion(list[i % list.length], row, series, candidates, acrossSeries, true);
          }
        }
      }
    }

    const packsByGroup = new Map();
    for (const series of allSeries) {
      const full = series.group === 'SKD_FULL', label = full ? 'SKD' : series.group.slice(4);
      for (const block of series.blocks) {
        const patterns = block.patterns.flat();
        for (const [i, row] of block.rows.entries()) {
          const rotating = shuffle(patterns, series.group + ':' + block.type + ':' + i);
          for (const p of rotating) {
            if (row.questions.length === block.size) break;
            if (!row.patterns.has(p.id)) takeQuestion(p, row, series, candidates, acrossSeries);
          }
          // Pola yang stoknya sudah habis tetap tercakup di paket sebelumnya.
          // Isi sisa slot dengan soal berbeda dari pola yang stoknya masih ada.
          while (row.questions.length < block.size) {
            const length = row.questions.length;
            for (const p of rotating) {
              if (row.questions.length === block.size) break;
              takeQuestion(p, row, series, candidates, acrossSeries);
            }
            if (row.questions.length === length) break;
          }
        }
      }

      const packs = [];
      for (let i = 0; i < series.count; i++) {
        const rows = series.blocks.map(block => block.rows[i]);
        if (rows.some((row, j) => row.questions.length !== series.blocks[j].size)) continue;
        const no = i + 1, key = series.group + '_CAKUPAN-' + no;
        const qs = (full ? categories : [label]).flatMap(cat => shuffle(
          series.blocks.flatMap((block, j) => block.cat === cat ? rows[j].questions : []), key + ':' + cat));
        packs.push({
          key, group: series.group, no, kind: full ? 'FULL' : 'CAT', mode: 'SKD',
          title: label + ' Cakupan Pola ' + no,
          compose: full ? '30 TWK · 35 TIU · 45 TKP' : qs.length + ' soal ' + label,
          minutes: full ? 100 : qs.length, questions: qs, preserveMix: true, coverageSeries: true,
          patternIds: [...new Set(rows.flatMap(row => [...row.patterns]))]
        });
      }
      const expected = series.blocks.flatMap(block => block.patterns.flat().map(p => p.id));
      const available = new Set(packs.flatMap(pack => pack.patternIds));
      packsByGroup.set(series.group, {
        packs, total: expected.length, covered: available.size,
        missing: expected.filter(id => !available.has(id))
      });
    }
    return packsByGroup;
  }

  function forGroup(group) {
    const pools = categories.map(cat => interleaveTryoutPool('SKD_' + cat));
    if (!cache || pools.some((pool, i) => pool !== cache.pools[i])) cache = { pools, groups: build(pools) };
    return cache.groups.get(group);
  }

  return { forGroup, seriesKey };
})();
