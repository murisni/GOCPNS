/* Setiap langkah inti mempunyai satu soal cek pemahaman dengan identitas tetap. */
(function () {
  const lessons = Object.create(null);
  const priorities = Object.create(null);
  const escape = value => String(value).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

  function define(group, priority, topics) {
    priorities[group] = priority;
    for (const [id, rows] of Object.entries(topics)) {
      lessons[id] = rows.map(([key, title, logic, example, check, formula, visual]) => {
        const [prompt, correct, close, wrong, why] = check;
        const options = visual?.options ? visual.options.map(svg => 'IMG:' + svg) : [correct, close, wrong];
        const scores = group === 'TKP' ? [5, 4, 2] : [5, 0, 0];
        const questionId = 'INTI-' + id + '-' + key;
        const offset = [...questionId].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % options.length;
        const label = group === 'TIU' ? 'Logika dulu' : 'Cara membedakan';
        return {
          kind: 'core', title,
          html: '<div class="study-core-method"><h3>' + label + '</h3><p>' + escape(logic) +
            '</p><h3>Contoh dibahas</h3>' +
            (visual?.example ? '<figure class="study-figural">' + visual.example + '</figure>' : '') +
            '<p>' + escape(example) + '</p>' +
            (formula ? '<h3>Rumus jika perlu</h3><p>' + escape(formula) + '</p>' : '') + '</div>',
          quiz: [{
            id: questionId, category: group, sub: title, q: prompt,
            options: options.slice(offset).concat(options.slice(0, offset)),
            ans: (options.length - offset) % options.length,
            scores: scores.slice(offset).concat(scores.slice(0, offset)),
            explanation: why, svg: visual?.prompt,
            studyHint: { rule: logic, example, steps: [], formula, figure: visual?.example }
          }]
        };
      });
    }
  }
  window.SKD_CORE = { lessons, priorities, define };
})();
