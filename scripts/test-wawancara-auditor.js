// Exercise the actual dialog, with a controllable clock and an isolated local store.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const data = new Map();
let now = Date.UTC(2026, 11, 1);
const timers = new Set();
const dialog = {
  dataset: {}, open: false,
  showModal() { this.open = true; },
  close() { this.open = false; this.onclose(); },
  querySelector() { return null; }
};
const ctx = vm.createContext({
  Date: { now: () => now },
  setInterval(fn) { timers.add(fn); return fn; },
  clearInterval(fn) { timers.delete(fn); },
  confirm: () => true,
  document: { getElementById: () => dialog, querySelector: () => null, addEventListener() {} },
  CPNSAuditorTI: { sources: { jadwal: ['Jadwal', '/jadwal'], peran: ['Peran', '/peran'] } },
  GocpnsBridge: {
    store: {
      get(k, d) { return data.has(k) ? JSON.parse(data.get(k)) : d; },
      set(k, v) { data.set(k, JSON.stringify(v)); }
    },
    planDlg: () => dialog,
    getTargetBucket: () => '',
    rerender() {},
    esc: s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  }
});
ctx.window = ctx;
for (const file of ['wawancara-auditor.js', 'kemen_suite.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', file), 'utf8'), ctx, { filename: file });
}
const suite = ctx.KemenSuite;
const open = () => suite.openNonCat('tertulis', 'SKB_AUDITOR');
const html = () => dialog.innerHTML;
open();
assert.match(html(), /Mulai latihan/);
assert.doesNotMatch(html(), /<textarea|Contoh jawaban/);
suite.written('start');
assert.equal(html().match(/<textarea/g).length, 5);
assert.match(html(), /75:00/);
assert.doesNotMatch(html(), /Contoh jawaban/);
ctx.AuditorWritten.input(0, 'Satu <b>contoh</b></textarea>');
suite.closeAll();
assert.equal(timers.size, 0);
now += 60000;
open();
assert.match(html(), /74:00/);
assert.match(html(), /Satu &lt;b&gt;contoh/);
assert.doesNotMatch(html(), /Satu <b>/);
suite.written('ti');
assert.match(html(), /Mulai latihan/);
suite.written('start');
assert.match(html(), /Pemulihan layanan/);
assert.doesNotMatch(html(), /Satu &lt;b/);
ctx.AuditorWritten.input(1, 'Jawaban jalur TI');
suite.written('finish');
assert.match(html(), /1\/5 terjawab/);
assert.match(html(), /Jawaban jalur TI/);
assert.equal(html().match(/Contoh jawaban/g).length, 5);
assert.equal(html().match(/type="checkbox"/g).length, 15);
assert.equal(timers.size, 0);
ctx.AuditorWritten.check(3, true);
suite.written('umum');
assert.equal(timers.size, 1);
now += 74 * 60000;
ctx.AuditorWritten.input(0, 'terlambat');
for (const tick of [...timers]) tick();
assert.doesNotMatch(html(), /<textarea|terlambat/);
assert.match(html(), /Satu &lt;b/);
assert.equal(timers.size, 0);
suite.written('ti');
assert.match(html(), /checked onchange/);
suite.written('reset');
assert.match(html(), /Mulai latihan/);
suite.written('umum');
assert.match(html(), /Satu &lt;b/);
suite.ncTab('wawancara');
assert.match(html(), /BPKP/);
suite.ncTab('psikotes');
assert.match(html(), /Refleksi kebiasaan kerja/);
suite.openNonCat('wawancara', 'SKB_PRAKOM');
assert.doesNotMatch(html(), /Wawancara tertulis/);
console.log('Wawancara Auditor · dua paket, simpan draf, batas waktu, hasil, cek mandiri, dan isolasi peran lulus.');
ctx.GocpnsBridge.getTargetBucket = () => 'SKB_AUDITOR';
suite.openCalc(440, 90, null);
assert.match(html(), /Psikotes · 40% SKB/);
assert.match(html(), /Wawancara · 10% SKB/);
suite.calcSet('psychology', '60');
suite.calcSet('interview', '70');
assert.match(html(), /Psikotes di bawah ambang 61/);
assert.ok(html().includes((440 / 550 * 40 + 90 * .30 + 60 * .24 + 70 * .06).toFixed(2)));
suite.calcSet('psychology', '61');
assert.doesNotMatch(html(), /Psikotes di bawah ambang 61/);
suite.calcPreset(0);
assert.doesNotMatch(html(), /Psikotes · 40% SKB/);
assert.ok(html().includes((440 / 550 * 40 + 90 * .60).toFixed(2)));
console.log('Simulasi Auditor · bobot CAT, psikotes, wawancara dan ambang 61 lulus.');
