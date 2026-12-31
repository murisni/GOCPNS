/* Penyusunan paket pengukuran dan riwayat belajar. */
(function () {
  const days = [1, 15, 30];
  const minutes = 100;
  const edition = 'skd-2026-1';
  const logKey = 'cpns_daily_log_v1';
  const measureKey = 'cpns_measure_v1';
  const reviewKey = 'cpns_skill_review_v1';
  const skillWindow = 5;
  const labels = {
    konsep: 'Konsep belum kuat',
    baca: 'Salah membaca soal',
    hitung: 'Salah langkah atau hitung',
    waktu: 'Kehabisan waktu',
    opsi: 'Sulit membedakan opsi'
  };
  const blueprint = {
    TWK: { konsensus: 6, nasionalisme: 6, 'bela-negara': 6, integritas: 6, bahasa: 6 },
    TIU: { silogisme: 4, induktif: 3, analitis: 3, berhitung: 5, deret: 4, perbandingan: 4, cerita: 4, serial: 3, 'analogi-gambar': 2, matriks: 3 },
    TKP: { pelayanan: 8, jejaring: 8, 'sosial-budaya': 7, 'adaptasi-tik': 7, profesionalisme: 8, antiradikalisme: 7 }
  };
  // Batasi rincian per kompetensi agar riwayat yang disinkronkan tetap ringkas.
  function trimTryoutSkills(history) {
    const counts = Object.create(null);
    return history.slice().reverse().map(record => {
      if (!record.skills) return record;
      const { skills, patternResults, ...rest } = record;
      const recent = Object.fromEntries(Object.entries(skills).filter(([cat]) => {
        const evidence = record.patternRecheck ? ':recheck:' + record.patternRecheck : record.measureDay ? ':benchmark' :
          record.blindSkd ? ':measure' : record.planningDiagnostic ? ':diagnostic' : record.assisted ? ':practice' : ':tryout';
        const key = cat + evidence;
        counts[key] = (counts[key] || 0) + 1;
        return counts[key] <= skillWindow;
      }));
      if (!Object.keys(recent).length) return rest;
      const recentPatterns = Object.fromEntries(Object.entries(patternResults || {}).filter(([cat]) => Object.hasOwn(recent, cat)));
      return { ...rest, skills: recent, ...(Object.keys(recentPatterns).length ? { patternResults: recentPatterns } : {}) };
    }).reverse();
  }
  function dateKey(value = Date.now()) {
    const d = new Date(value);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dateOffset(value, offset = 0) {
    const d = new Date(value);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset, 12).getTime();
  }
  function calendarDay(start, now = Date.now()) {
    const stamp = t => {
      const d = new Date(t);
      return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    };
    return Math.floor((stamp(now) - stamp(start)) / 86400000) + 1;
  }
  function textLength(value) {
    return String(value || '').replace(/^[A-E][.)]\s+/, '').replace(/<[^>]*>/g, '').trim().length;
  }
  function optionShape(q) {
    const sizes = q.options.map(textLength);
    const min = Math.min(...sizes), max = Math.max(...sizes);
    const highest = sizes.flatMap((size, i) => size === max ? [q.scores[i]] : []);
    const shortest = sizes.flatMap((size, i) => size === min ? [q.scores[i]] : []);
    const avg = scores => scores.reduce((a, b) => a + b, 0) / scores.length;
    const gap = max - min;
    const bestSize = sizes[q.ans];
    const bestGap = Math.min(...sizes.filter((_, i) => i !== q.ans).map(size => Math.abs(size - bestSize)));
    return { long: avg(highest), short: avg(shortest), gap, min, max, bestGap };
  }
  function isMeasureCandidate(q, category) {
    if (!q || q.options.length !== 5 || textLength(q.explanation) < 30 || q._customHots) return false;
    if (category !== 'TKP') return true;
    const { gap, min, max, long, short, bestGap } = optionShape(q);
    if (q.scores.slice().sort().join(',') !== '1,2,3,4,5') return false;
    return min >= 17 && gap <= Math.max(62, min * 0.9) &&
      (long !== 5 && short !== 5 || bestGap <= Math.max(12, max * 0.16));
  }
  function measuredForms({ pools, skill, pattern, excluded, order }) {
    const forms = days.map(() => []);
    const chosen = new Set(excluded);
    const tkpTotals = days.map(() => ({ long: 0, short: 0 }));
    const missing = [];
    for (const [category, targets] of Object.entries(blueprint)) {
      const src = pools[category].filter(q => isMeasureCandidate(q, category));
      for (const [name, target] of Object.entries(targets)) {
        const bins = new Map();
        const patterns = new Set(chosen);
        for (const q of order(src.filter(q => skill(q, category) === name), category + ':' + name)) {
          const token = pattern(q);
          if (patterns.has(token)) continue;
          patterns.add(token);
          const difficulty = q.level === 'HOTS' ? 'hots' : 'umum';
          const size = textLength(q.q);
          const band = size < 150 ? 0 : size < 360 ? 1 : 2;
          const key = difficulty + ':' + band;
          if (!bins.has(key)) bins.set(key, []);
          bins.get(key).push({ q, token, size, difficulty, shape: category === 'TKP' ? optionShape(q) : null });
        }
        const remaining = [...bins.values()].reduce((sum, bin) => sum + bin.length, 0);
        const skillSize = new Map();
        for (let row = 0; row < target; row++) {
          const available = [...bins.entries()].filter(([, bin]) => bin.length >= forms.length);
          const leftovers = available.length ? [] : [...bins.values()].flat();
          if (!available.length && leftovers.length < forms.length) {
            missing.push({ category, skill: name, required: target * forms.length, available: remaining });
            break;
          }
          // Utamakan label dan rentang panjang yang sama. Dekatkan sisa butir
          // menurut panjang dan label ketika satu kelompok tidak lagi cukup.
          const hasReserveRow = bin => bin.filter(({q}) => q.reserve2026).length >= forms.length;
          available.sort(([a, xs], [b, ys]) => Number(hasReserveRow(ys)) - Number(hasReserveRow(xs)) ||
            (skillSize.get(a) || 0) - (skillSize.get(b) || 0) || ys.length - xs.length);
          const [band, items] = available[0] || ['gabungan', leftovers];
          skillSize.set(band, (skillSize.get(band) || 0) + 1);
          const useReserve = hasReserveRow(items);
          const anchor = useReserve ? items.find(({q}) => q.reserve2026) : items[0];
          for (let f = 0; f < forms.length; f++) {
            const slot = (f + row) % forms.length;
            // Sebarkan petunjuk panjang opsi di setiap paket, termasuk opsi terpendek.
            const totals = tkpTotals[slot];
            const priority = ({ q, shape, size, difficulty }) => {
              const balance = shape ? Math.abs(totals.long + shape.long - 3) +
                Math.abs(totals.short + shape.short - 3) + 0.007 * shape.gap : 0;
              return balance + (useReserve && !q.reserve2026 ? 100 : 0) +
                (band === 'gabungan' ? Math.abs(size - anchor.size) / 100 + (difficulty !== anchor.difficulty ? 2 : 0) : 0);
            };
            items.sort((a, b) => priority(a) - priority(b));
            const item = items.shift();
            if (band === 'gabungan') {
              const bin = [...bins.values()].find(rows => rows.includes(item));
              bin.splice(bin.indexOf(item), 1);
            }
            const { q, token, shape } = item;
            if (shape) {
              totals.long += shape.long - 3;
              totals.short += shape.short - 3;
            }
            chosen.add(token);
            forms[slot].push(q);
          }
        }
      }
    }
    const count = Object.values(blueprint).reduce((sum, targets) => sum + Object.values(targets).reduce((n, q) => n + q, 0), 0);
    if (missing.length || forms.some(form => form.length !== count)) return { forms: null, missing };
    const byDay = Object.fromEntries(days.map((day, i) => [day, Object.keys(blueprint).flatMap(c =>
      order(forms[i].filter(q => q.category === c), 'day-' + day + ':' + c).map(q => q.id))]));
    return { forms: byDay, missing };
  }
  function mergeDaily(...values) {
    const map = new Map();
    for (const event of values.flatMap(value => Array.isArray(value) ? value : [])) {
      if (!event || typeof event.id !== 'string' || !Number.isFinite(event.at) || !Number.isFinite(new Date(event.at).getTime()) ||
          typeof event.title !== 'string' || !['baca', 'kuis', 'tes', 'ukur', 'ulang'].includes(event.kind)) continue;
      map.set(event.id.slice(0, 140), {
        id: event.id.slice(0, 140), at: event.at, title: event.title.slice(0, 160), kind: event.kind,
        ...(typeof event.detail === 'string' ? { detail: event.detail.slice(0, 180) } : {}),
        ...(Number.isFinite(event.max) && event.max > 0 && Number.isFinite(event.score) && event.score >= 0 && event.score <= event.max
          ? { score: event.score, max: event.max, assisted: !!event.assisted } : {}),
        ...(Number.isFinite(event.seconds) && event.seconds > 0 ? { seconds: event.seconds } : {})
      });
    }
    return [...map.values()].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id)).slice(-600);
  }
  window.CPNSProgress = {
    days, minutes, edition, logKey, measureKey, reviewKey, labels, blueprint,
    dateKey, dateOffset, calendarDay, optionShape, isMeasureCandidate, measuredForms, mergeDaily, skillWindow, trimTryoutSkills
  };
})();
