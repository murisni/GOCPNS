/* ==========================================================================
   GOCPNS — aplikasi belajar & simulasi (tanpa framework, jalan di file:// )
   Bagian: util · ikon · penyimpanan · bank soal & paket · materi · tampilan ·
           mesin ujian · dialog (mulai, hasil, database)
   ========================================================================== */
'use strict';

/* ---------- util ---------- */
const $ = (s, r = document) => r.querySelector(s);
const escText = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const esc = s => escText(s)
  /* v25: penanda pecahan ⟦pembilang|penyebut⟧ (dibuat js/patches_v25.js) ditampilkan bertingkat */
  .replace(/\u27E6([^|\u27E7]*)\|([^\u27E7]*)\u27E7/g, '<span class="frac"><span class="fn">$1</span><span class="fd">$2</span></span>');

const quantitativeText = (value, group) => group === 'TIU'
  ? window.TiuFractions.text(value)
  : window.TiuFractions.sup(esc(value), text => text);
const questionText = (q, value = q.q) => quantitativeText(value, q.category);

// v21: dukungan gambar (SVG) pada soal figural. Opsi berformat "A. IMG:<svg ...>"; soal memakai properti q.img (string svg).
const svgUri = v => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v);
const figuralTitle = svg => svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" data-figural-diagram="1"')
  ? svg.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/&(amp|lt|gt|quot);/g, (_, name) =>
    ({ amp: '&', lt: '<', gt: '>', quot: '"' })[name])
  : '';
function escO(option, question) {
  const text = String(option ?? '').replace(/^[A-E]\.\s*/, '');
  if (!text.startsWith('IMG:')) return questionText(question, text);
  const svg = text.slice(4);
  const title = figuralTitle(svg);
  return `<img src="${svgUri(svg)}" alt="${escText(title || 'gambar pilihan')}" style="height:72px;width:auto;max-width:100%;background:#fff;border-radius:6px">`;
}
const escQ = q => skdVisualLesson.formattedStem(q) + window.CPNSTiuPola.sequenceTableHtml(q.sequenceTable, q.horizontal) + (q.img ? `<div class="mt-3"><img src="${svgUri(q.img)}" alt="${escText(figuralTitle(q.img) || 'gambar soal')}" style="max-width:100%;height:auto;max-height:220px;background:#fff;border-radius:8px"></div>` : '');
const fmtNum = n => Number(n).toLocaleString('id-ID');
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const pad2 = n => String(n).padStart(2, '0');
function fmtClock(sec) {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return (h ? pad2(h) + ':' : '') + pad2(m) + ':' + pad2(s);
}

/* ---------- ikon (gaya outline) ---------- */
const ICON = {
  star: 'M12 3l2.78 5.63 6.22.91-4.5 4.38 1.06 6.2L12 17.2l-5.56 2.92 1.06-6.2L3 9.54l6.22-.91L12 3z',
  user: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z',
  lock: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z',
  tick: 'M4.5 12.75l6 6 9-13.5',
  menu: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
  bell: 'M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0',
  puzzle: 'M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z',
  book: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
  clipboard: 'M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0118 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75',
  briefcase: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z',
  back: 'M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18',
  arrowR: 'M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3',
  clock: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
  check: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  grid: 'M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z',
  bolt: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  db: 'M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125',
  x: 'M6 18L18 6M6 6l12 12',
  dots: 'M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z',
  flag: 'M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5',
  play: 'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z',
  pause: 'M15.75 5.25v13.5m-7.5-13.5v13.5',
  trash: 'M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0',
  bulb: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
  home: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
  refresh: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99',
  upload: 'M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5',
  trophy: 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
  calendar: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5',
  sliders: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75',
  search: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
  bookmark: 'M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z',
  moon: 'M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z',
  sun: 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z',
  printer: 'M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z',
  chart: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
  mic: 'M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z',
  archive: 'M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z'
};
const icon = (n, cls = 'h-5 w-5') =>
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor" class="${cls}" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${ICON[n] || ''}"/></svg>`;

/* ---------- penyimpanan (localStorage, aman bila diblokir) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* abaikan */ } if (window.Auth) window.Auth.touch(k); },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
};
const questions = window.CPNSQuestions;
const seen = new Set(store.get('cpns_seen_qids_v2', []).map(questions.resolve));
const seenKeys = new Set(), seenPatterns = new Set();
let results = store.get('cpns_results_v3', {});
const NON_KISI_RESULTS_KEY = 'cpns_non_kisi_results_v1';
let nonKisiResults = store.get(NON_KISI_RESULTS_KEY, {});
const REVIEW_KEY = 'cpns_review_v1';
let reviews = store.get(REVIEW_KEY, {});
const HISTORY_KEY = 'cpns_exam_history_v1';
let examHistory = store.get(HISTORY_KEY, []);
const BOOKMARK_KEY = 'cpns_bookmarks_v1';
let bookmarks = store.get(BOOKMARK_KEY, {});
const WRONG_KEY = 'cpns_wrong_qids_v1';
let wrongMap = store.get(WRONG_KEY, {});
const WEAK_MATERI_KEY = 'cpns_weak_materi_v1';
let weakMateri = store.get(WEAK_MATERI_KEY, {});
const TRIK_PROGRESS_KEY = 'cpns_trik_progress_v1';
let trikProgress = store.get(TRIK_PROGRESS_KEY, {}) || {};
const PLAN_ENDED_KEY = 'cpns_plan_ended_v1';
let planEnded = store.get(PLAN_ENDED_KEY, null);
const activePlanEnded = () => (planEnded && !planEnded.reset && planEnded.days ? planEnded : null);
const RK_READ_KEY = 'cpns_rk_read_v1';
let rkRead = store.get(RK_READ_KEY, {});
const EXAM_DRAFT_KEY = 'cpns_exam_draft_v1';
const EXAM_DRAFTS_KEY = 'cpns_exam_drafts_v1';
const LESSON_DRAFT_KEY = 'cpns_lesson_draft_v1';
const RK_DRAFT_KEY = 'cpns_rk_draft_v1';
const draftStore = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (_) { } }
};
const THEME_KEY = 'cpns_theme_v1';
let themeMode = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
function applyTheme(mode) {
  themeMode = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', themeMode === 'dark');
  document.documentElement.setAttribute('data-theme', themeMode === 'dark' ? 'dark' : 'cpns');
  try { localStorage.setItem(THEME_KEY, themeMode); } catch (e) { /* abaikan */ }
}
applyTheme(themeMode);
const isBookmarked = q => !!(q && bookmarks[questions.resolve(q.id)]);
function toggleBookmarkById(id, note = null) {
  const q = planQIndex().get(questions.resolve(id));
  const rid = questions.resolve(id);
  if (bookmarks[rid] && note === null) { delete bookmarks[rid]; window.Auth?.tombstone?.('book', rid); }
  else {
    bookmarks[rid] = {
      id: rid,
      sub: q?.sub || bookmarks[rid]?.sub || '',
      bucket: bucketOfId[rid] || bookmarks[rid]?.bucket || '',
      note: note !== null ? String(note).slice(0, 200) : (bookmarks[rid]?.note || ''),
      at: Date.now()
    };
  }
  store.set(BOOKMARK_KEY, bookmarks);
  return !!bookmarks[rid];
}
const rkReadKey = (tId, title) => `${tId}::${String(title || '').slice(0, 80)}`;
const isRkRead = (tId, title) => !!rkRead[rkReadKey(tId, title)];
function toggleRkReadState(tId, title) {
  return setRkReadState(tId, title, !rkRead[rkReadKey(tId, title)]);
}
function setRkReadState(tId, title, val) {
  const k = rkReadKey(tId, title);
  if (val) {
    if (!rkRead[k]) {
      rkRead[k] = Date.now();
      recordDaily({ kind: 'baca', title: MATERI.find(t => t.id === tId)?.title || title, detail: title });
    }
  } else delete rkRead[k];
  store.set(RK_READ_KEY, rkRead);
  return !!rkRead[k];
}
function rkFormatAgo(ts) {
  if (!ts) return 'belum ditandai';
  const now = new Date(), d = new Date(ts);
  const startNow = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startD = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startNow - startD) / 86400000);
  if (diffDays <= 0) {
    const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    return `hari ini (${hm})`;
  }
  if (diffDays === 1) return 'kemarin';
  if (diffDays < 7) return `${diffDays} hari lalu`;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
function rkSavedSummary() {
  const items = [];
  const byGroup = { TWK: { read: 0, total: 0 }, TIU: { read: 0, total: 0 }, TKP: { read: 0, total: 0 }, SKB: { read: 0, total: 0 } };
  MATERI.forEach(t => {
    if (!isMateriVisibleForTarget(t)) return;
    const grp = byGroup[t.group] ? t.group : 'SKB';
    referenceLessonSteps(t).forEach((st, idx) => {
      const at = rkRead[rkReadKey(t.id, st.title)] || 0;
      const read = !!at;
      byGroup[grp].total++;
      if (read) byGroup[grp].read++;
      items.push({ tId: t.id, topic: t.title, group: grp, skbCategory: t.skbCategory || '', stepIdx: idx, stepTitle: st.title, at, read });
    });
  });
  const saved = items.filter(x => x.read).sort((a, b) => b.at - a.at);
  return { items, saved, totalAll: items.length, byGroup, last: saved[0] || null };
}
const SKD_REVIEW_SECONDS = { TWK: 60, TIU: 90 };
function isSlowSkdQuestion(q, seconds) {
  return seconds > (SKD_REVIEW_SECONDS[q.category] ?? Infinity);
}
const seenBefore = q => seen.has(questions.resolve(q.id)) || seenKeys.has(questions.key(q));
function markSeen(q) {
  if (!q || q.nonKisi) return;
  const id = questions.resolve(q.id);
  seenKeys.add(questions.key(q));
  seenPatterns.add(questions.pattern(q));
  if (seen.has(id)) return;
  seen.add(id);
  store.set('cpns_seen_qids_v2', Array.from(seen));
}

// Pilih soal baru dulu. Sebarkan variasi satu templat agar tiap sesi beragam.
function selectQuestions(pool, count, blocked = new Set(), allowReserved = false) {
  if (count <= 0) return [];
  const unique = new Set(allowReserved ? blocked : [...blocked, ...reservedFinalKeys()]), patterns = new Set(), picked = [], deferred = [];
  for (const q of pool) {
    if (!isActiveQuestion(q)) continue;
    const key = questions.key(q);
    if (unique.has(key)) continue;
    unique.add(key);
    const pattern = questions.pattern(q), old = seenBefore(q);
    if (!old && !seenPatterns.has(pattern) && !patterns.has(pattern)) {
      picked.push(q);
      patterns.add(pattern);
      if (picked.length === count) return picked;
    } else deferred.push({ q, pattern, old });
  }
  for (const old of [false, true]) {
    const repeats = [];
    for (const entry of deferred) {
      if (old !== entry.old) continue;
      if (patterns.has(entry.pattern)) { repeats.push(entry.q); continue; }
      picked.push(entry.q);
      patterns.add(entry.pattern);
      if (picked.length === count) return picked;
    }
    picked.push(...repeats.slice(0, count - picked.length));
    if (picked.length === count) return picked;
  }
  return picked;
}

/* ---------- bank soal & pembuatan paket ---------- */
const BANK = window.MASTER_DB;
const kisi2026 = window.CPNSKisi2026;
kisi2026.filterBank(BANK);
const bankTotal = () => Object.keys(BANK).reduce((total, bucket) => total + bankLen(bucket), 0);
const bankLen = bucket => activeBank(bucket).length;
const activeBank = bucket => (BANK[bucket] || []).filter(isActiveQuestion);
const NON_KISI_BANK = window.NON_KISI_BANK || [];
const isActiveQuestion = q => Boolean(q && !q.nonKisi && !q.measureOnly && !q.reviewOnly && !archivedQuestions.has(q.id) && !inMeasureBank(q) &&
  kisi2026.inScope(q, bucketOfId[q.id] || (SKD_GROUPS['SKD_' + q.category] ? 'SKD_' + q.category : '')));

function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, seedStr) {
  const r = seedStr == null ? Math.random : rng(hashStr(seedStr));
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/* Urutan tetap (acak berbiji) supaya isi "Paket 1, 2, 3…" selalu sama setiap dibuka. */
const orderCache = {};
const advancedPoolCache = new WeakMap();
const interleavedPoolCache = new WeakMap();
function invalidateBankPools() {
  Object.keys(orderCache).forEach(key => delete orderCache[key]);
  corePracticeByTopic = null;
}
const isAddedTiuPattern = q => q.tiuPatternTryout && q.tiuExtraGroup;
function ordered(bucket) {
  const key = bucket + ':' + (BANK[bucket] || []).length;
  if (!orderCache[key]) {
    const arr = activeBank(bucket);
    /* Soal lama (id tanpa akhiran -Nxxxx) tetap di urutan semula, soal baru v18 ditambahkan di belakang,
       sehingga isi Paket lama tidak berubah dan progres "selesai" tetap valid. */
    const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const isNew = q => /-N\d{4}$/.test(q.id);
    const isLate = q => /-X\d{4}$/.test(q.id) || isAddedTiuPattern(q);
    const base = arr.filter(q => !isNew(q) && !isLate(q)).sort(byId);
    const added = arr.filter(q => isNew(q)).sort(byId);
    const late = arr.filter(isLate).sort(byId);
    orderCache[key] = shuffle(base, 'pack:' + bucket).concat(shuffle(added, 'pack2:' + bucket), late);
  }
  return orderCache[key];
}
// Prioritaskan HOTS dan gambar, lalu sebarkan antar paket berturut-turut.
function interleaveTryoutPool(bucket) {
  const advanced = advancedSkdPool(bucket);
  if (interleavedPoolCache.has(advanced)) return interleavedPoolCache.get(advanced);
  const pool = advanced.filter(q => q.hotsBatch !== SKD_2026_BATCH && !isAddedTiuPattern(q) && !q.coverage2026);
  const isLongVisual = q => isV60Question(q) || hasQuestionVisual(q) || q.hotsBatch === 'kisi2026-v120' || String(q.q || '').length >= 280;
  const isPriority = q => q.level === 'HOTS' || isLongVisual(q);
  const longMain = shuffle(pool.filter(isLongVisual), 'tryout-longhots:' + bucket);
  const medMain = shuffle(pool.filter(q => isPriority(q) && !isLongVisual(q)), 'tryout-hots:' + bucket);
  // Sebar proporsional agar soal HOTS wacana panjang & visual terdistribusi merata dari Tryout 1 s.d. terakhir.
  const main = [];
  const totalMain = longMain.length + medMain.length;
  let li = 0, mi = 0;
  for (let k = 0; k < totalMain; k++) {
    if (li < longMain.length && (mi >= medMain.length || li * totalMain <= k * longMain.length)) {
      main.push(longMain[li++]);
    } else {
      main.push(medMain[mi++]);
    }
  }
  const rest = shuffle(pool.filter(q => !isPriority(q)), 'tryout-advanced:' + bucket);
  const out = [];
  for (let i = 0; i < Math.max(Math.ceil(main.length / 3), rest.length); i++) {
    out.push(...main.slice(i * 3, i * 3 + 3), ...rest.slice(i, i + 1));
  }
  const additions = shuffle(advanced.filter(q => q.coverage2026), 'tryout-penguatan:' + bucket);
  // TWK has fewer additions: distribute the new cases after the initial
  // familiarisation packets instead of leaving them all at the tail.
  if (bucket === 'SKD_TWK') additions.forEach((q,i) => out.splice(Math.min(out.length, 150 + i*5),0,q));
  const orderedPool = out.concat(advanced.filter(isAddedTiuPattern), bucket === 'SKD_TWK' ? [] : additions);
  interleavedPoolCache.set(advanced, orderedPool);
  return orderedPool;
}
const bucketOfId = {};
function indexBuckets() { Object.entries(BANK).forEach(([b, arr]) => arr.forEach(q => { bucketOfId[q.id] = b; })); }

const CAT_SIZE = 30;   // soal per paket latihan TWK / TIU / TKP
const SKB_SIZE = 20;   // soal per paket SKB
const FULL_MIX = { TWK: 30, TIU: 35, TKP: 45 };
const TIU_MIX = { Verbal: 11, Numerik: 16, Figural: 8 }; // Komposisi latihan GOCPNS (selaras stok aktif setelah pemisahan Non Kisi-Kisi).
const tiuType = q => q.category === 'TIU' && (q.tiuExtraGroup || kisi2026.subtest(q));
const PASSING = { TWK: 65, TIU: 80, TKP: 166 };
const SKD_SECTION_TARGETS = { TWK: 140, TIU: 160, TKP: 205 };
const SKD_TARGET = Object.values(SKD_SECTION_TARGETS).reduce((total, score) => total + score, 0);
const SKB_TARGET = 0.9;
const JALUR_KEY = 'cpns_jalur_v1';
const JALUR_META = {
  UMUM: { id: 'UMUM', short: 'Umum', label: 'Kebutuhan Umum', pg: PASSING, minTotal: null, targetSkd: SKD_TARGET },
  CUMLAUDE: { id: 'CUMLAUDE', short: 'Cumlaude / Diaspora', label: 'Cumlaude atau Diaspora', pg: { TIU: 85 }, minTotal: 311, targetSkd: SKD_TARGET },
  KHUSUS: { id: 'KHUSUS', short: 'Disabilitas / Papua', label: 'Penyandang Disabilitas atau Putra/Putri Papua', pg: { TIU: 60 }, minTotal: 286, targetSkd: 450 },
  OLAHRAGA: { id: 'OLAHRAGA', short: 'Olahragawan', label: 'Olahragawan Berprestasi', pg: {}, minTotal: null, targetSkd: SKD_TARGET }
};
let studyJalur = store.get(JALUR_KEY, 'UMUM');
if (!JALUR_META[studyJalur]) studyJalur = 'UMUM';
const activeJalur = () => JALUR_META[studyJalur] || JALUR_META.UMUM;

const SKD_GROUPS = {
  SKD_FULL: { label: 'Tryout Lengkap', short: 'Tryout', desc: '30 TWK, 35 TIU, dan 45 TKP dalam 100 menit. Untuk memantau perubahan skor pada paket baru, gunakan Pengukuran SKD di Planning.' },
  SKD_TWK: { label: 'TWK', short: 'TWK', desc: 'Tes Wawasan Kebangsaan: nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan bahasa Indonesia.' },
  SKD_TIU: { label: 'TIU', short: 'TIU', desc: 'Tes Intelegensia Umum: verbal (silogisme, penalaran induktif, analitis), numerik, dan figural.' },
  SKD_TKP: { label: 'TKP', short: 'TKP', desc: 'Tes Karakteristik Pribadi: skor 1–5 pada tiap opsi.' }
};
const SKB_META = {
  SKB_PRAKOM: { name: 'Pranata Komputer', short: 'Prakom', desc: 'Tata kelola TI & SPBE/GovTech, UU PDP, OWASP, jaringan, SQL/Data Lakehouse, DevSecOps & cloud.' },
  SKB_HUKUM: { name: 'Hukum, Pemerintahan & Peraturan', short: 'Hukum', desc: 'UU Pemda 23/2014, UU ASN 20/2023, Legal Drafting UU 13/2022, PTUN, PBJ, Tipikor & administrasi.' },
  SKB_KEUANGAN: { name: 'Keuangan, APBN/APBD & Pajak', short: 'Keuangan', desc: 'SAP akrual PP 71/2010, APBN & perbendaharaan, UU HKPD 1/2022 Pemda, audit BPK & perpajakan.' },
  SKB_KESEHATAN: { name: 'Kesehatan & Layanan Primer', short: 'Kesehatan', desc: 'UU Kesehatan 17/2023, 6 Pilar Kemenkes, 12 SPM Pemda, ILP Puskesmas, PPI, triase & KIA.' },
  SKB_PENDIDIKAN: { name: 'Pendidikan, Guru, Dosen & Dinas', short: 'Pendidikan', desc: 'Kurikulum Merdeka, Deep Learning, asesmen HOTS/SOLO, SPM Pendidikan Pemda, PPKSP & pedagogik.' },
  SKB_KEBIJAKAN: { name: 'Analis Kebijakan, Perencana & Tata Kelola', short: 'Kebijakan', desc: 'SPPN UU 25/2004, RPJMN/RPJMD Pemda, RIA, Policy Brief, SAKIP, RB, Zona Integritas & OSS-RBA.' },
  SKB_SDMA: { name: 'Analis SDMA, Kepegawaian, Arsiparis & Humas', short: 'SDMA & Arsip', desc: 'UU ASN 20/2023, Sistem Merit, Anjab-ABK, e-Kinerja SKP, SRIKANDI Arsiparis, PPID & Protokol.' },
  SKB_AUDITOR: { name: 'Auditor Ahli Pertama (BPKP / APIP)', short: 'Auditor BPKP', desc: 'Standar dan etika audit, perencanaan berbasis risiko, SPIP, fraud, KKA, serta penerapan pada TI dan SPBE.' },
  SKB_TEKNIK: { name: 'Teknik Sipil, PUPR & Penataan Ruang', short: 'Teknik & PUPR', desc: 'Struktur Beton/Gempa SNI 2847/1726, Jalan-Jembatan, Irigasi-SPAM, RDTR/KKPR OSS, PBG, EVM & SMKK.' },
  SKB_STATISTIK: { name: 'Statistisi, Pranata Data & Survei', short: 'Statistisi', desc: 'Satu Data Indonesia, Sampling PPS/Stratified, Uji Hipotesis-Regresi, EPSS/GSBPM & Indikator BPS.' },
  SKB_SOSIAL: { name: 'Pekerja Sosial, Penyuluh & Pemberdayaan', short: 'Sosial & Peksos', desc: 'UU 11/2009, 26 PPKS, Casework/Groupwork, DTSEN/PKH/ATENSI, UU SPPA/TPKS, Disabilitas & Bencana.' },
  SKB_PERKANTORAN: { name: 'Pengadministrasi Perkantoran (Kemenkum · Instansi Pemerintah)', short: 'Adm. Perkantoran', desc: 'Kemenkum Kanwil (Perpres 155/2024), Tata Naskah Dinas & SRIKANDI, Kearsipan JRA UU 43/2009, BMN, Protokol/SPPD, KIP/PDP, Excel, Disiplin & In-Basket.' },
  SKB_INGGRIS: { name: 'Bahasa Inggris Kementerian & TI', short: 'Inggris Kemen', desc: 'Grammar/Structure, Written Expression, Reading kebijakan digital & kosakata pemerintahan.' }
};
const skbKeys = () => Object.keys(BANK).filter(k => k.startsWith('SKB_') && BANK[k].length);
const TARGET_KEY = 'cpns_target_v1';
const skbMeta = k => SKB_META[k] || { name: k.replace('SKB_', '').replace(/_/g, ' '), short: k.replace('SKB_', ''), desc: 'Bank soal bidang formasi CPNS.' };

const ONBOARD_DONE_KEY = 'cpns_onboard_done_v1';
const FORMASI_INST = {
  SKB_AUDITOR: 'BPKP · Inspektorat · APIP · PBJ',
  SKB_PRAKOM: 'Kemen · Pemda · Komdigi · SPBE',
  SKB_HUKUM: 'Kemenkum · Kejaksaan · Pemda',
  SKB_KEUANGAN: 'Kemenkeu · BPK · BPKP · Keuangan',
  SKB_KESEHATAN: 'Kemenkes · RSUD · Puskesmas',
  SKB_PENDIDIKAN: 'Kemendikdasmen · Kemenag · Guru',
  SKB_KEBIJAKAN: 'LAN · Bappenas · KemenPANRB · Pemda',
  SKB_SDMA: 'BKN · ANRI · Biro SDM Kemen/Pemda',
  SKB_TEKNIK: 'Kementerian PU · Pemda Tata Ruang',
  SKB_STATISTIK: 'BPS · Wali Data Kemen/Pemda',
  SKB_SOSIAL: 'Kemensos · Dinsos · Pemberdayaan',
  SKB_PERKANTORAN: 'Kemenkum (Kanwil) · Kementerian · Pemda',
  SKB_INGGRIS: 'Kemenlu · Kemenkeu · Kemen Pusat'
};
const DEFAULT_ROLES = {
  SKB_AUDITOR: 'Auditor Ahli Pertama — BPKP',
  SKB_PRAKOM: 'Pranata Komputer Ahli Pertama',
  SKB_HUKUM: 'Analis Hukum / Perancang Peraturan',
  SKB_KEUANGAN: 'Analis Keuangan Pusat & Daerah',
  SKB_KESEHATAN: 'Administrator Kesehatan / Tenaga Medis',
  SKB_PENDIDIKAN: 'Guru / Pengembang Kurikulum Ahli Pertama',
  SKB_KEBIJAKAN: 'Analis Kebijakan Ahli Pertama',
  SKB_SDMA: 'Analis SDMA / Arsiparis Ahli Pertama',
  SKB_TEKNIK: 'Penata Kelola Jalan/Bangunan PUPR',
  SKB_STATISTIK: 'Statistisi Ahli Pertama',
  SKB_SOSIAL: 'Pekerja Sosial / Penyuluh Sosial',
  SKB_PERKANTORAN: 'Pengadministrasi Perkantoran — Kanwil Kemenkum',
  SKB_INGGRIS: 'Analis Kebijakan Internasional / Bahasa'
};
const formasiRole = bucket => bucket ? (DEFAULT_ROLES[bucket] || skbMeta(bucket).name) : '';
const isGradedQ = q => Boolean(q && (q.category === 'TKP' || (Array.isArray(q.scores) && q.scores.some(s => s > 0 && s < 5))));
const targetSkbKeys = () => skbKeys().filter(key => key !== 'SKB_SKD' && /^SKB_[A-Z0-9_]+$/.test(key));
let studyTarget = store.get(TARGET_KEY, null);
if (studyTarget && studyTarget.jalur && JALUR_META[studyTarget.jalur] && !store.get(JALUR_KEY, null)) {
  studyJalur = studyTarget.jalur;
}
function targetPreference() {
  if (studyTarget) {
    const b = String(studyTarget.bucket || '');
    return {
      name: String(studyTarget.name || ''),
      role: formasiRole(b),
      bucket: b,
      confirmed: !!(studyTarget.confirmed || store.get(ONBOARD_DONE_KEY, false) || studyTarget.bucket)
    };
  }
  return { name: '', role: '', bucket: planCfg?.cat ? 'SKB_' + planCfg.cat : '', confirmed: false };
}
const activeSkbBucket = () => {
  const b = targetPreference().bucket;
  return b && targetSkbKeys().includes(b) ? b : '';
};
const activeSkbCat = () => {
  const b = activeSkbBucket();
  return b ? b.slice(4) : '';
};
function isMateriVisibleForTarget(t) {
  if (!t || t.group !== 'SKB') return true;
  const b = activeSkbBucket();
  if (!b) return true;
  const cat = b.slice(4);
  return t.skbCategory === cat || (Array.isArray(t.buckets) && t.buckets.includes(b));
}
function syncPlanCategoryToTarget(validBucket) {
  const newCat = validBucket ? validBucket.slice(4) : '';
  if (!planCfg || !newCat || planCfg.test === 'SKD' || planCfg.cat === newCat) return false;
  const hasProgress = Object.keys(planCfg.phases || {}).length > 0
    || Object.keys(planCfg.reviewed || {}).length > 0
    || Object.keys(results).some(k => k.startsWith('PLAN-' + planCfg.at + '-'));
  if (!hasProgress) {
    planCfg.cat = newCat;
    planCfg.updated = Date.now();
    store.set(PLAN_KEY, planCfg);
    planQ = { at: planCfg.at, sets: {} };
    store.set(PLANQ_KEY, planQ);
    if (planCfg.test === 'GABUNG' && planHasSkbBank(planCfg)) reserveFinalSkb(planCfg);
    return true;
  }
  return false;
}
function saveStudyTarget(bucket, name = targetPreference().name, jalur = studyJalur) {
  const previous = targetPreference();
  const prevJalur = studyJalur;
  if (jalur && JALUR_META[jalur]) { studyJalur = jalur; store.set(JALUR_KEY, jalur); }
  const cleanBucket = targetSkbKeys().includes(bucket) ? bucket : '';
  const next = { name: String(name || '').trim().slice(0, 80), role: formasiRole(cleanBucket), bucket: cleanBucket };
  const changed = previous.name !== next.name || previous.bucket !== next.bucket || prevJalur !== studyJalur || !studyTarget || !studyTarget.confirmed;
  if (changed) {
    studyTarget = { ...next, jalur: studyJalur, confirmed: true, at: Date.now() };
    store.set(TARGET_KEY, studyTarget);
  }
  store.set(ONBOARD_DONE_KEY, 1);
  store.del('cpns_onboard_skip_v1');
  if (cleanBucket) {
    ui.materiSkbGroup = cleanBucket.slice(4);
    syncPlanCategoryToTarget(cleanBucket);
  }
  return next;
}

function skbTargetChoicesHTML(selectedBucket = targetPreference().bucket) {
  return targetSkbKeys().map(key => `<option value="${esc(key)}"${key === selectedBucket ? ' selected' : ''}>${esc(skbMeta(key).name)} · ${bankLen(key)} soal</option>`).join('');
}

function formasiSelectorHTML(opts = {}) {
  const current = targetPreference();
  const selBucket = targetSkbKeys().includes(opts.bucket) ? opts.bucket : (current.bucket || (opts.suggestDefault ? 'SKB_AUDITOR' : ''));
  const selName = opts.name !== undefined ? opts.name : current.name;
  const idPre = opts.idPrefix || 'pf';
  const skbPrio = x => (x === 'SKB_AUDITOR' ? 2 : x === 'SKB_PERKANTORAN' ? 1 : 0);
  const keys = targetSkbKeys().slice().sort((a, b) => skbPrio(b) - skbPrio(a));
  const cards = keys.map(k => {
    const m = skbMeta(k), on = k === selBucket, inst = FORMASI_INST[k] || '';
    const recTag = k === 'SKB_AUDITOR' ? 'BPKP Ready' : k === 'SKB_PERKANTORAN' ? 'Kemenkum Ready' : '';
    return `<button type="button" class="pf-fcard${on ? ' on' : ''}" data-bucket="${esc(k)}" aria-pressed="${on}" onclick="App.pickFormasiCard(this, '${esc(k)}')">
      <span class="pf-fcard-top"><b>${esc(m.short)}</b>${recTag ? `<span class="pf-fcard-tag">${recTag}</span>` : ''}</span>
      ${inst ? `<span class="pf-fcard-inst">${esc(inst)}</span>` : ''}
      <span class="pf-fcard-meta">${fmtNum(bankLen(k))} soal · ${rkGlobalTopics(k).length} modul</span>
    </button>`;
  }).join('');
  const jalurChoices = Object.values(JALUR_META).map(j => `<option value="${j.id}"${j.id === studyJalur ? ' selected' : ''}>${esc(j.label)}</option>`).join('');
  const activePlan = planCfg?.cat ? ' Perubahan formasi akan menyelaraskan Planning & Materi SKB secara otomatis.' : '';
  return `<form class="pf-editor" ${opts.formAttr || ''} onsubmit="return App.saveTarget(event)">
    <input type="hidden" name="targetBucket" value="${esc(selBucket)}">
    <div class="pf-fgrid-head">
      <label class="block text-xs font-extrabold uppercase tracking-wide text-slate-600">1. Pilih Formasi / Bidang SKB Tujuan <span class="text-rose-600">*</span></label>
      <span class="text-[0.7rem] font-semibold text-slate-500" data-pick-preview>${selBucket ? 'Dipilih: ' + esc(skbMeta(selBucket).short) : 'Belum dipilih'}</span>
    </div>
    <div class="pf-fgrid mt-1.5" role="group" aria-label="Pilihan Formasi SKB">${cards}</div>
    <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      <div>
        <label class="block text-xs font-bold" for="${idPre}-name">2. Nama panggilan (opsional)</label>
        <input id="${idPre}-name" name="targetName" class="input input-bordered input-sm mt-1 w-full"
          maxlength="80" value="${esc(selName)}">
      </div>
      <div>
        <label class="block text-xs font-bold" for="${idPre}-jalur">3. Jalur Seleksi</label>
        <select id="${idPre}-jalur" name="targetJalur" class="select select-bordered select-sm mt-1 w-full">${jalurChoices}</select>
      </div>
    </div>
    <p class="mt-2 text-xs text-base-content/70">Seluruh <b>Materi SKB</b>, <b>Tryout SKB</b>, <b>Flashcard</b>, dan <b>Planning</b> otomatis disaring agar fokus 100% pada formasi pilihanmu.${activePlan}</p>
    <div class="pf-editor-actions">
      ${opts.skipBtnHtml || ''}
      ${opts.cancelBtnHtml || ''}
      <button class="btn btn-primary" type="submit">${esc(opts.submitLabel || 'Simpan & Fokuskan Tes')}</button>
    </div>
    <p class="mt-1 text-xs font-semibold" role="status" data-target-status></p>
  </form>`;
}

function targetEditorHTML() {
  return formasiSelectorHTML({
    idPrefix: 'target',
    submitLabel: 'Simpan profil',
    cancelBtnHtml: `<button class="btn btn-ghost" type="button" onclick="Auth.openProfile($('#dlg-profile')?.dataset.scope)">Batal</button>`
  });
}

function chunk(arr, size) { const out = []; for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size)); return out; }

function hasQuestionVisual(q) {
  return Boolean(q && (q.img || q.svg || (Array.isArray(q.options) && q.options.some(o => String(o).includes('<svg')))));
}
function isV60Question(q) {
  return Boolean(q && /-X6[069]\d\d$/.test(q.id || ''));
}
function isEbookQuestion(q) {
  return Boolean(q && (/^SKD-(?:TWK|TIU|TKP)-EB-|^EBOOK-/.test(q.id || '') || q.hotsBatch === 'kisi2026-v120' ||
    (q.materiId && q.materiId.startsWith('ebook-'))));
}
function isHotsQuestion(q) {
  if (!q) return false;
  if (q.level === 'HOTS' || hasQuestionVisual(q)) return true;
  const s = `${q.sub || ''} ${q.q || ''}`;
  return /hots|sulit|studi kasus|analis|perbandingan|evaluasi|dampak|selisih|grafik|diagram|tabel|silogisme|figural|penerapan|dilema/i.test(s) || String(q.q || '').length >= 165;
}
function rankSkdPool(bucket, rankFn) {
  return interleaveTryoutPool(bucket).map(q => ({ q, rank: rankFn(q) }))
    .sort((a, b) => b.rank - a.rank).map(item => item.q);
}
function selectBySkill(pool, bucket, count, targets, blocked = new Set(), initial = []) {
  const picked = initial.slice(), keys = new Set(picked.map(questions.key));
  const add = (candidates, size) => {
    if (size <= 0) return;
    const fresh = selectQuestions(candidates, size, new Set([...blocked, ...keys]));
    for (const q of fresh) keys.add(questions.key(q));
    const repeats = selectQuestions(candidates, size - fresh.length, keys);
    for (const q of repeats) keys.add(questions.key(q));
    picked.push(...fresh, ...repeats);
  };
  for (const [skill, minimum] of targets) {
    const candidates = pool.filter(q => kisi2026.skill(q, bucket) === skill);
    if (skill === 'perbandingan') {
      const three = candidates.filter(q => q.fam === 'perbandingan-tiga-data' && !seenBefore(q));
      if (three.length) add(three, Math.min(1, count - picked.length));
    }
    const alreadyForSkill = picked.filter(q => kisi2026.skill(q, bucket) === skill).length;
    add(candidates, Math.min(Math.max(0, minimum - alreadyForSkill), count - picked.length));
    if (picked.length === count) break;
  }
  if (bucket === 'SKD_TIU' && count - picked.length > 0) {
    const countsBySkill = {};
    for (const q of pool) {
      if (!isActiveQuestion(q) || seenBefore(q) || keys.has(questions.key(q))) continue;
      const sk = kisi2026.skill(q, bucket) || '';
      countsBySkill[sk] = (countsBySkill[sk] || 0) + 1;
    }
    const balanced = pool.slice().sort((a, b) =>
      (countsBySkill[kisi2026.skill(b, bucket) || ''] || 0) - (countsBySkill[kisi2026.skill(a, bucket) || ''] || 0));
    add(balanced, count - picked.length);
  } else {
    add(pool, count - picked.length);
  }
  return picked;
}

function selectTiuByMix(pool, total, seed, blocked = new Set(), initial = []) {
  const mix = Object.entries(TIU_MIX);
  const quotas = mix.map(([, count]) => Math.round(count * total / FULL_MIX.TIU));
  quotas[1] += total - quotas.reduce((sum, count) => sum + count, 0);
  const tiuTargetsFor = (type, qCount) => {
    if (type === 'Verbal' && qCount >= 10) return [['silogisme', 3], ['induktif', 3], ['analitis', 3]];
    if (type === 'Numerik' && qCount >= 16) return [['berhitung', 3], ['deret', 2], ['perbandingan', 2], ['cerita', 4]];
    if (type === 'Figural' && qCount >= 8) return [['matriks', 2], ['serial', 2], ['analogi-gambar', 2]];
    return kisi2026.tiuTypes[type].map(skill => [skill, qCount >= 8 && skill !== 'perbandingan' ? 2 : 1]);
  };
  const picked = mix.flatMap(([type], i) => {
    if (quotas[i] <= 0) return [];
    const targets = tiuTargetsFor(type, quotas[i]);
    return selectBySkill(pool.filter(q => tiuType(q) === type), 'SKD_TIU', quotas[i], targets, blocked, initial.filter(q => tiuType(q) === type));
  });
  const fill = selectQuestions(pool, total - picked.length, new Set(picked.map(questions.key)));
  return shuffle(picked.concat(fill), seed);
}

function selectSkdBySkill(pool, bucket, count, blocked = new Set()) {
  const skills = bucket === 'SKD_TWK'
    ? ['konsensus', 'nasionalisme', 'bela-negara', 'integritas', 'bahasa']
    : ['antiradikalisme', 'sosial-budaya', 'adaptasi-tik', 'pelayanan', 'jejaring', 'profesionalisme'];
  const minPerSkill = bucket === 'SKD_TWK'
    ? (count >= 15 ? 2 : 1)
    : (count >= 45 ? 6 : count >= 18 ? 3 : 1);
  return selectBySkill(pool, bucket, count, skills.map(skill => [skill, minPerSkill]), blocked);
}

function hotsPool(bucket, n) {
  const rank = q => (!seenBefore(q) ? 12 : 0) + (String(q.q || '').length >= 650 ? 5 : 0) + (q.level === 'HOTS' ? 4 : 0) + (hasQuestionVisual(q) ? 3 : 0) + (isHotsQuestion(q) ? 2 : 0);
  return selectSkdBySkill(rankSkdPool(bucket, rank), bucket, n);
}
function skdHotsPack() {
  const twk = hotsPool('SKD_TWK', FULL_MIX.TWK);
  const rankTiu = q => (!seenBefore(q) ? 12 : 0) + (String(q.q || '').length >= 420 ? 4 : 0) + (isV60Question(q) ? 4 : 0) + (q.level === 'HOTS' ? 4 : 0) + (hasQuestionVisual(q) ? 3 : 0) + (isHotsQuestion(q) ? 1 : 0);
  const tiuBase = rankSkdPool('SKD_TIU', rankTiu);
  const tiu = selectTiuByMix(tiuBase, FULL_MIX.TIU, 'hots:tiu:' + seen.size);
  const tkp = hotsPool('SKD_TKP', FULL_MIX.TKP);
  return {
    key: 'SKD_HOTS-1', group: 'SKD_FULL', no: 'HOTS', kind: 'FULL', mode: 'SKD', preserveMix: true, hots: true,
    title: 'Tryout Penalaran dan Visual',
    compose: `TWK ${twk.length} · TIU ${tiu.length} (Visual dan Induktif) · TKP ${tkp.length}`,
    questions: [...twk, ...tiu, ...tkp],
    minutes: 100
  };
}
const ULTRA_META = {
  SKD_FULL: { key: 'SKD_ULTRA-1', title: 'Tryout Wacana Panjang', minutes: 100 },
  SKD_TWK: { key: 'SKD_ULTRA_TWK-1', n: 30, minutes: 30, title: 'TWK Konstitusi dan Integritas', compose: '30 soal TWK wacana panjang (konstitusi, integritas, bela negara & EYD V)' },
  SKD_TIU: { key: 'SKD_ULTRA_TIU-1', n: 35, minutes: 35, title: 'TIU Analitis, Silogisme dan Figural', compose: '35 soal TIU analitis bersyarat, logika 3-premis, numerik cerita & figural SVG' },
  SKD_TKP: { key: 'SKD_ULTRA_TKP-1', n: 45, minutes: 35, title: 'TKP Dilema Birokrasi', compose: '45 soal TKP wacana panjang 6 aspek BerAKHLAK (opsi skor 5 vs 4 tipis)' }
};
const ULTRA_KEY_TO_GROUP = Object.fromEntries(Object.entries(ULTRA_META).map(([grp, meta]) => [meta.key, grp]));
function ultraRank(q) {
  const len = String(q.q || '').length;
  const lenScore = len >= 700 ? 10 : len >= 500 ? 7 : len >= 380 ? 4 : len >= 220 ? 2 : 0;
  return (isV60Question(q) ? 14 : 0) + (q.level === 'HOTS' ? 8 : 0) + lenScore + (hasQuestionVisual(q) ? 6 : 0) + (isHotsQuestion(q) ? 3 : 0) + (!seenBefore(q) ? 2 : 0);
}
function skdUltraPack(group = 'SKD_FULL') {
  const meta = ULTRA_META[group] || ULTRA_META.SKD_FULL;
  if (group !== 'SKD_FULL') {
    const ranked = rankSkdPool(group, ultraRank);
    const qs = group === 'SKD_TIU'
      ? selectTiuByMix(ranked, meta.n, 'ultra:' + group + ':' + seen.size)
      : ranked.slice(0, meta.n);
    return {
      key: meta.key, group, no: 'ULTRA', kind: 'MINI', mode: 'SKD', preserveMix: true, hots: true, ultra: true,
      title: meta.title, compose: meta.compose, questions: qs, minutes: meta.minutes
    };
  }
  const twk = selectSkdBySkill(rankSkdPool('SKD_TWK', ultraRank), 'SKD_TWK', FULL_MIX.TWK);
  const tiu = selectTiuByMix(rankSkdPool('SKD_TIU', ultraRank), FULL_MIX.TIU, 'ultra:tiu:' + seen.size);
  const tkp = selectSkdBySkill(rankSkdPool('SKD_TKP', ultraRank), 'SKD_TKP', FULL_MIX.TKP);
  return {
    key: meta.key, group: 'SKD_FULL', no: 'ULTRA', kind: 'FULL', mode: 'SKD', preserveMix: true, hots: true, ultra: true,
    title: meta.title,
    compose: `TWK ${twk.length} (Wacana Panjang) · TIU ${tiu.length} (Analitis, Logika & Figural) · TKP ${tkp.length} (Dilema Birokrasi)`,
    questions: [...twk, ...tiu, ...tkp],
    minutes: meta.minutes
  };
}

function skbFullPack(group) {
  if (!group || !group.startsWith('SKB_') || !BANK[group] || !BANK[group].length) return null;
  const m = skbMeta(group), pool = ordered(group);
  const count = Math.min(100, pool.length);
  const qs = typeof planPickStratified === 'function' ? planPickStratified(pool, count, 'skbfull:' + group, []) : selectQuestions(pool, count);
  const mins = Math.min(90, Math.max(25, Math.round(qs.length * 0.9)));
  return {
    key: `SKBFULL-${group}`, group, no: 'CAT', kind: 'SKB', mode: 'SKB', skbBucket: group,
    title: `Simulasi SKB CAT BKN · ${m.short} (${qs.length} Soal)`,
    compose: `${qs.length} soal proporsional seluruh materi ${m.name}`,
    questions: qs, minutes: mins
  };
}
function skbAuditorUltraPack() {
  const pool = ordered('SKB_AUDITOR');
  const rank = q => (/^SKB-AUD-V62/.test(q.id || '') ? 20 : 0) + (q.level === 'HOTS' ? 6 : 0) + (String(q.q || '').length >= 300 ? 4 : 0) + (!seenBefore(q) ? 3 : 0);
  const qs = [...pool].sort((a, b) => rank(b) - rank(a)).slice(0, Math.min(80, pool.length));
  return {
    key: 'SKB_ULTRA_AUDITOR-1', group: 'SKB_AUDITOR', no: 'BPKP', kind: 'SKB', mode: 'SKB', skbBucket: 'SKB_AUDITOR', preserveMix: true, hots: true,
    title: 'Latihan Teknis Auditor Ahli Pertama',
    compose: `${qs.length} soal teknis · Standar, kode etik, risiko, prosedur, bukti dan KKA`,
    questions: qs, minutes: Math.min(90, Math.max(30, qs.length))
  };
}
const AUDITOR_TI_PACK_KEY = 'SKB_AUDITOR_TI-1';
function skbAuditorTiPack() {
  const qs = ordered('SKB_AUDITOR').filter(q => q.auditorTi);
  return {
    key: AUDITOR_TI_PACK_KEY, group: 'SKB_AUDITOR', kind: 'SKB', mode: 'SKB', skbBucket: 'SKB_AUDITOR',
    preserveMix: true, title: 'Latihan Kasus Auditor TI BPKP',
    compose: `${qs.length} soal penerapan standar, risiko, kontrol TI, bukti, dan pelaporan`,
    questions: qs, minutes: Math.ceil(qs.length * 0.9)
  };
}
const AUDITOR_CASE_PACK_KEY = 'SKB_AUDITOR_KASUS-1';
function skbAuditorCasePack() {
  const qs = ordered('SKB_AUDITOR').filter(q => q.auditorCase);
  return {
    key: AUDITOR_CASE_PACK_KEY, group: 'SKB_AUDITOR', kind: 'SKB', mode: 'SKB', skbBucket: 'SKB_AUDITOR',
    preserveMix: true, title: 'CAT Auditor · 10 pokok materi',
    compose: 'Kasus umum dan TI · 4 soal per topik acuan 2024',
    questions: qs, minutes: Math.ceil(qs.length * 0.9)
  };
}
const PSI_TRYOUT_SETS = [1, 2, 3, 4, 5];
function skbPsikotesAuditorPack(set = 0) {
  const key = `SKB_PSI_AUDITOR-${set + 1}`;
  const qs = ordered('PSIKOTES_AUDITOR').filter(q => (q.psiSet || 0) === set);
  return {
    key, group: 'PSIKOTES_AUDITOR', no: set || 'PSIKO', kind: 'SKB', mode: 'SKB',
    skbBucket: 'SKB_AUDITOR', psiAuditor: true, psiSet: set, preserveMix: true, noHistory: true,
    forceTimed: !!set, returnHash: '#/skb/SKB_AUDITOR',
    title: set ? `Tryout Psikotes BPKP · Paket ${set}` : 'Latihan Psikotes Auditor BPKP',
    compose: set
      ? 'Tingkat lanjut · 12 penalaran, 12 ketelitian, 8 konsistensi pernyataan, 8 respons kerja'
      : `${qs.length} soal latihan GOCPNS · Penalaran, ketelitian dan respons kerja`,
    questions: qs, minutes: set ? 45 : 30
  };
}
function skbPerkantoranUltraPack() {
  const pool = ordered('SKB_PERKANTORAN');
  const rank = q => (/^SKB-PRK-V81/.test(q.id || '') ? 20 : 0) + (q.level === 'HOTS' ? 6 : 0) + (String(q.q || '').length >= 260 ? 4 : 0) + (!seenBefore(q) ? 3 : 0);
  const qs = [...pool].sort((a, b) => rank(b) - rank(a)).slice(0, Math.min(75, pool.length));
  return {
    key: 'SKB_ULTRA_PERKANTORAN-1', group: 'SKB_PERKANTORAN', no: 'KEMENKUM', kind: 'SKB', mode: 'SKB', skbBucket: 'SKB_PERKANTORAN', preserveMix: true, hots: true,
    title: 'Simulasi Khusus Kemenkum · Pengadministrasi Perkantoran',
    compose: `${qs.length} soal Perpres 155/2024 Kanwil, Tata Naskah PerANRI 5/2021, SRIKANDI/TTE BSrE, Arsip JRA UU 43/2009, BMN, Protokol/SPPD, KIP/PDP, Excel, Disiplin PP 94/2021 & In-Basket`,
    questions: qs, minutes: Math.min(90, Math.max(30, qs.length))
  };
}

function distributeTiuTryoutPatterns(questions, count) {
  const forms = Array.from({ length: count }, () => new Map());
  if (!count) return forms;
  for (const skill of Object.values(kisi2026.tiuTypes).flat()) {
    const variants = questions.filter(q => kisi2026.skill(q, 'SKD_TIU') === skill);
    const offset = hashStr(skill) % count;
    variants.forEach((q, i) => {
      const form = forms[(offset + i) % count];
      if (!form.has(skill)) form.set(skill, []);
      form.get(skill).push(q);
    });
  }
  return forms;
}

// Sebar kasus per keluarga. Tampilkan satu contoh setiap prioritas di empat
// paket awal sebelum memakai konteks lain dengan pola yang sama.
function distributeTkp(pool, count) {
  if (!count) return [];
  const parts = Array.from({ length: count }, () => []);
  const cases = new Map(), other = [];
  for (const q of pool) {
    if (!q.casePattern) { other.push(q); continue; }
    if (!cases.has(q.fam)) cases.set(q.fam, [[], []]);
    cases.get(q.fam)[q.casePattern.endsWith('-1') ? 1 : 0].push(q);
  }
  const hasSpace = pool.length - other.length <= (count - 4) * Math.floor(pool.length / count);
  const early = count >= 18 && other.length >= 120 && hasSpace ? 4 : 0;
  let intro = 0, cursor = 0;
  for (const variants of cases.values()) {
    if (early) for (const list of variants) {
      if (list.length) parts[intro++ % early].push(list.shift());
    }
    for (const q of variants.flat()) parts[early + cursor++ % (count - early)].push(q);
  }
  const ranked = other.map(q => ({ q, skill: kisi2026.skill(q, 'SKD_TKP'), long: progressTools.optionShape(q).long }));
  ranked.sort((a, b) => a.skill.localeCompare(b.skill) || a.long - b.long);
  // Isi sampai ukuran hampir sama, dengan kompetensi dan panjang opsi tersebar.
  const capacity = parts.map((_, i) => Math.floor(pool.length / count) + Number(i < pool.length % count));
  cursor = 0;
  const slots = new Map();
  for (const { q, skill, long } of ranked) {
    while (parts[cursor].length >= capacity[cursor]) cursor = (cursor + 1) % count;
    if (!slots.has(skill)) slots.set(skill, []);
    slots.get(skill).push({ part: cursor, index: parts[cursor].length, long, eligible: progressTools.isMeasureCandidate(q, 'TKP') });
    parts[cursor].push(q);
    cursor = (cursor + 1) % count;
  }
  // Sisakan lebih banyak pilihan untuk pengukuran jika peserta memulainya
  // belakangan. Tukar soal sekompetensi dengan skor opsi terpanjang serupa.
  if (!measureState()) for (const group of slots.values()) {
    group.sort((a, b) => a.part - b.part);
    const later = group.filter(item => !item.eligible).reverse();
    for (const a of group) {
      if (!a.eligible) continue;
      const i = later.findIndex(b => b.part > a.part && Math.abs(b.long - a.long) <= (a.part < early ? 0 : 1));
      if (i < 0) continue;
      const [b] = later.splice(i, 1);
      const save = parts[a.part][a.index];
      parts[a.part][a.index] = parts[b.part][b.index];
      parts[b.part][b.index] = save;
    }
  }
  balanceTkpOptionLength(parts, early);
  return parts.map((part, i) => shuffle(part, 'tkp-paket-' + i));
}

function balanceTkpOptionLength(parts, early) {
  const label = q => kisi2026.skill(q, 'SKD_TKP');
  const shapes = new Map(parts.flat().map(q => [q, progressTools.optionShape(q)]));
  const totals = parts.map(part => part.reduce((sum, q) => {
    const { long, short } = shapes.get(q);
    return { long: sum.long + long, short: sum.short + short };
  }, { long: 0, short: 0 }));
  const earlyPatterns = new Map();
  for (const q of parts.slice(0, early).flat()) {
    const key = questions.pattern(q);
    earlyPatterns.set(key, (earlyPatterns.get(key) || 0) + 1);
  }
  const allows = (index, incoming, outgoing) => index >= early ||
    questions.pattern(incoming) === questions.pattern(outgoing) || !earlyPatterns.has(questions.pattern(incoming));
  // Turunkan paket yang mudah ditebak dari panjang opsi saja. Tukar hanya
  // dalam kompetensi yang sama dan pertahankan slot kasus khusus.
  const limit = 162 / 45;
  for (const metric of ['long', 'short']) for (const [i, part] of parts.entries()) {
    const otherMetric = metric === 'long' ? 'short' : 'long';
    const cap = limit * part.length;
    if (totals[i][metric] < cap) continue;
    const peers = totals.map((_, j) => j).filter(j => j !== i)
      .sort((a, b) => totals[a][metric] / parts[a].length - totals[b][metric] / parts[b].length);
    for (const [ai, q] of part.entries()) {
      if (totals[i][metric] < cap) break;
      if (q.casePattern || shapes.get(q)[metric] < 4) continue;
      const skill = label(q);
      for (const j of peers) {
        const other = parts[j];
        if (totals[j][metric] > (limit - 0.15) * other.length) continue;
        const bi = other.findIndex(r => {
          if (r.casePattern || label(r) !== skill || !allows(i, r, q) || !allows(j, q, r)) return false;
          const shapeQ = shapes.get(q), shapeR = shapes.get(r), gain = shapeQ[metric] - shapeR[metric];
          const shift = shapeQ[otherMetric] - shapeR[otherMetric];
          return gain > 0 && totals[j][metric] + gain < limit * other.length &&
            (shift >= 0 || totals[i][otherMetric] - shift < cap) &&
            (shift <= 0 || totals[j][otherMetric] + shift < limit * other.length);
        });
        if (bi < 0) continue;
        const r = other[bi];
        if ((i < early) !== (j < early)) {
          const outgoing = questions.pattern(i < early ? q : r), incoming = questions.pattern(i < early ? r : q);
          const count = earlyPatterns.get(outgoing);
          if (count > 1) earlyPatterns.set(outgoing, count - 1);
          else earlyPatterns.delete(outgoing);
          earlyPatterns.set(incoming, (earlyPatterns.get(incoming) || 0) + 1);
        }
        part[ai] = r;
        other[bi] = q;
        for (const key of ['long', 'short']) {
          const delta = shapes.get(q)[key] - shapes.get(r)[key];
          totals[i][key] -= delta;
          totals[j][key] += delta;
        }
        break;
      }
    }
  }
}

function packsFor(group, { preview = false, limit = Infinity } = {}) {
  if (group === 'SKD_FULL') {
    const twk = interleaveTryoutPool('SKD_TWK'), tiu = interleaveTryoutPool('SKD_TIU'), tkp = interleaveTryoutPool('SKD_TKP');
    const n = Math.min(Math.floor(twk.length / FULL_MIX.TWK), Math.floor(tiu.length / FULL_MIX.TIU), Math.floor(tkp.length / FULL_MIX.TKP));
    const size = Math.min(n, limit);
    const describe = i => ({
      key: `SKD_FULL-${i + 1}`, group, no: i + 1, kind: 'FULL', mode: 'SKD', title: `Tryout Paket ${i + 1}`,
      compose: `TWK ${FULL_MIX.TWK} · TIU ${FULL_MIX.TIU} · TKP ${FULL_MIX.TKP} · Tingkat lanjut`,
      minutes: 100, count: FULL_MIX.TWK + FULL_MIX.TIU + FULL_MIX.TKP
    });
    if (preview) return Array.from({ length: size }, (_, i) => describe(i));
    const out = [];
    const ordinaryTiu = tiu.filter(q => !q.tiuPatternTryout);
    const patterns = distributeTiuTryoutPatterns(tiu.filter(q => q.tiuPatternTryout), n);
    const usedTwk = new Set(), usedTiu = new Set();
    const tkpForms = distributeTkp(tkp, n);
    for (let i = 0; i < size; i++) {
      const twkPart = shuffle(selectSkdBySkill(twk, 'SKD_TWK', FULL_MIX.TWK, usedTwk), 'skd-full-twk-' + i);
      twkPart.forEach(q => usedTwk.add(questions.key(q)));
      const tiuBase = selectTiuByMix(ordinaryTiu, FULL_MIX.TIU, 'skd-full-' + i, usedTiu);
      tiuBase.forEach(q => usedTiu.add(questions.key(q)));
      const tiuPart = tiuBase.map(q => patterns[i].get(kisi2026.skill(q, 'SKD_TIU'))?.shift() || q);
      const tkpPart = shuffle(selectSkdBySkill(tkpForms[i], 'SKD_TKP', FULL_MIX.TKP), 'skd-full-tkp-' + i);
      out.push({ ...describe(i), questions: [...twkPart, ...tiuPart, ...tkpPart] });
    }
    return out;
  }
  if (SKD_GROUPS[group]) {
    const cat = group.replace('SKD_', '');
    const pool = interleaveTryoutPool(group);
    const sets = cat === 'TKP' ? distributeTkp(pool, Math.ceil(pool.length / CAT_SIZE)) : chunk(pool, CAT_SIZE);
    return sets.map((qs, i) => ({
      key: `${group}-${i + 1}`, group, no: i + 1, kind: 'CAT', mode: 'SKD', title: `${cat} Paket ${i + 1}`,
      compose: `${qs.length} soal ${cat} tingkat lanjut`, questions: qs, minutes: Math.max(10, qs.length)
    }));
  }
  if (group.startsWith('SKB_')) {
    const m = skbMeta(group);
    return chunk(ordered(group), SKB_SIZE).map((qs, i) => ({
      key: `${group}-${i + 1}`, group, no: i + 1, kind: 'SKB', mode: 'SKB', title: `${m.short} Paket ${i + 1}`,
      compose: `${qs.length} soal ${m.name}`, questions: qs, minutes: Math.max(10, qs.length)
    }));
  }
  return [];
}
function preparePack(pack) {
  if (pack.plan || pack.preserveMix) return pack; // Planning & Mode HOTS sudah menyusun komposisi soal.
  const groups = pack.kind === 'FULL' ? Object.keys(FULL_MIX).map(c => 'SKD_' + c) : [pack.group];
  let tiuFocusPatterns;
  const selected = groups.flatMap(bucket => {
    const base = pack.kind === 'FULL' ? pack.questions.filter(q => q.category === bucket.slice(4)) : pack.questions;
    if (bucket === 'SKD_TKP' && base.every(q => isActiveQuestion(q) && !seenBefore(q))) return base;
    const pool = base.concat(SKD_GROUPS[bucket] ? interleaveTryoutPool(bucket) : ordered(bucket));
    if (pack.kind !== 'FULL') return selectQuestions(pool, base.length);
    if (bucket !== 'SKD_TIU') return selectSkdBySkill(pool, bucket, base.length);
    const target = skdTryoutRotation.tiuFocus(pack);
    const unseen = q => isActiveQuestion(q) && !seenBefore(q) && !seenPatterns.has(questions.pattern(q));
    const focus = target.map(id => pool.find(q => unseen(q) && skdPatterns.of(q)?.id === id)).filter(Boolean);
    const keys = new Set(focus.map(questions.key));
    const assigned = focus.concat(base.filter(q => q.tiuPatternTryout && unseen(q) && !keys.has(questions.key(q))));
    const part = selectTiuByMix(pool, base.length, pack.key + ':tiu', new Set(), assigned);
    const patterns = new Set(part.map(q => skdPatterns.of(q)?.id));
    tiuFocusPatterns = target.filter(id => patterns.has(id));
    return part;
  });
  const mix = Object.keys(TIU_MIX).map(type => `${selected.filter(q => tiuType(q) === type).length} ${type.toLowerCase()}`).join(', ');
  return { ...pack, questions: selected, tiuFocusPatterns, compose: pack.kind === 'FULL' ? pack.compose + ' · TIU: ' + mix : pack.compose };
}

function tiuEnrichmentPacks(group, regularPacks, { preview = false } = {}) {
  if (group !== 'SKD_FULL' && group !== 'SKD_TIU') return [];
  const families = new Map();
  for (const q of activeBank('TIU_PENGAYAAN')) {
    if (!families.has(q.fam)) families.set(q.fam, []);
    families.get(q.fam).push(q);
  }
  // Ambil satu dari setiap pola per putaran agar paket seimbang dan tetap 100% sesuai kisi-kisi resmi.
  const variants = [...families.values()];
  const orderedAll = Array.from({ length: Math.max(0, ...variants.map(list => list.length)) }, (_, round) =>
    shuffle(variants.flatMap(list => list[round] ? [list[round]] : []), 'pengayaan-tiu-' + round)).flat();
  const byType = type => orderedAll.filter(q => tiuType(q) === type);
  const verbal = byType('Verbal'), numerik = byType('Numerik');
  const full = group === 'SKD_FULL';
  const soloQuestions = shuffle([...verbal.slice(0, 18), ...numerik.slice(0, 17)], 'penguatan-tiu-solo');
  if (!full) {
    if (!soloQuestions.length) return [];
    return [{
      key: 'SKD_TIU_PENGAYAAN-1', group, no: 1, kind: 'CAT', mode: 'SKD',
      title: 'Penguatan TIU Resmi 1',
      compose: `${soloQuestions.length} soal penguatan · analitis 3 variabel & numerik terapan`,
      minutes: soloQuestions.length, preserveMix: true, noHistory: true, questions: soloQuestions
    }];
  }
  const restV = verbal.slice(18), restN = numerik.slice(17);
  const bases = regularPacks || packsFor('SKD_FULL', { preview });
  const count = Math.min(5, bases.length, Math.floor((restV.length + restN.length) / 7));
  let vi = 0, ni = 0;
  return Array.from({ length: count }, (_, i) => {
    const vNeed = i % 2 === 0 ? 4 : 3;
    const vTake = restV.slice(vi, vi + Math.min(vNeed, restV.length - vi));
    vi += vTake.length;
    const nTake = restN.slice(ni, ni + Math.min(7 - vTake.length, restN.length - ni));
    ni += nTake.length;
    const extra = [...vTake, ...nTake];
    const base = bases[Math.floor(i * bases.length / count)];
    let questions;
    if (!preview) {
      const replacements = Object.fromEntries(Object.keys(TIU_MIX).map(type => [type, extra.filter(q => tiuType(q) === type)]));
      questions = base.questions.map(q => q.category === 'TIU' ? replacements[tiuType(q)]?.shift() || q : q);
    }
    return {
      key: group + '_PENGAYAAN-' + (i + 1), group, no: i + 1, kind: 'FULL', mode: 'SKD',
      title: 'SKD Lengkap + Penguatan TIU ' + (i + 1),
      compose: `30 TWK · 35 TIU (${extra.length} soal penguatan resmi) · 45 TKP`,
      minutes: 100, preserveMix: true, noHistory: true, count: base.count, questions
    };
  });
}

function nonKisiPacks(reasonFilter = 'ALL') {
  const byReason = new Map();
  for (const q of NON_KISI_BANK) {
    if (!questions.valid(q)) continue;
    const r = q.nonKisiReason || 'lainnya';
    if (reasonFilter !== 'ALL' && r !== reasonFilter) continue;
    if (!byReason.has(r)) byReason.set(r, []);
    byReason.get(r).push(q);
  }
  const packs = [];
  for (const [reason, list] of byReason) {
    const meta = kisi2026.NON_KISI_LABELS[reason] || { label: reason };
    const size = 25;
    const chunks = chunk(list, size);
    chunks.forEach((qs, i) => {
      packs.push({
        key: `NON_KISI-${reason}-${i + 1}`,
        group: 'NON_KISI',
        reason,
        no: i + 1,
        kind: 'LATIHAN',
        mode: 'LATIHAN',
        nonKisi: true,
        noHistory: true,
        preserveMix: true,
        returnHash: '#/non-kisi',
        title: `${meta.label}${chunks.length > 1 ? ' ' + (i + 1) : ''}`,
        compose: `${qs.length} soal non kisi-kisi · skor terpisah dari Tryout resmi`,
        minutes: qs.length,
        questions: qs
      });
    });
  }
  return packs;
}

const TRIK_THEMES = {
  TRIK_TIU: {
    name: 'TRIK TIU', route: 'trik-tiu', sets: window.CPNSTrikTiu.sets,
    summary: 'soal verbal, numerik, dan figural', methods: ['Cara Cepat', 'Pakai Rumus', 'Pakai Logika']
  },
  TRIK_TWK: {
    name: 'TRIK TWK', route: 'trik-twk', sets: window.CPNSTrikTwk.sets,
    summary: 'soal TWK', methods: ['Cara Cepat', 'Dasar Jawaban', 'Pakai Logika'],
    featuredGuideId: 'hafalan-uud'
  }
};
const isTrikPack = pack => Object.hasOwn(TRIK_THEMES, pack.group);

let _trikOwnerMap = null;
function trikSetOwnerMap() {
  if (_trikOwnerMap) return _trikOwnerMap;
  _trikOwnerMap = new Map();
  Object.entries(TRIK_THEMES).forEach(([group, theme]) => {
    theme.sets.forEach(s => {
      const setKey = group + '-' + s.id;
      s.questions.forEach(q => _trikOwnerMap.set(q.id, setKey));
    });
  });
  return _trikOwnerMap;
}

function recordTrikAnswer(q, isCorrect, pack) {
  const setKey = q?._trikSetKey || trikSetOwnerMap().get(q?.id) || pack?.trikSetKey || pack?.key;
  if (!setKey || !q?.id) return;
  const entry = trikProgress[setKey] && typeof trikProgress[setKey] === 'object'
    ? trikProgress[setKey]
    : (trikProgress[setKey] = { items: {}, at: 0 });
  if (!entry.items || typeof entry.items !== 'object') entry.items = {};
  const prev = entry.items[q.id] || { ok: false, misses: 0, attempts: 0, at: 0 };
  const now = Date.now();
  entry.items[q.id] = {
    ok: !!isCorrect,
    misses: (prev.misses || 0) + (isCorrect ? 0 : 1),
    attempts: (prev.attempts || 0) + 1,
    at: now
  };
  entry.at = now;
  store.set(TRIK_PROGRESS_KEY, trikProgress);
}

function trikSetStats(group, set) {
  const key = group + '-' + set.id;
  const entry = trikProgress[key]?.items || {};
  const total = set.questions.length;
  let done = 0, correct = 0, misses = 0;
  const wrongQuestions = [];
  for (const q of set.questions) {
    const rec = entry[q.id];
    if (!rec) continue;
    done++;
    if (rec.ok) correct++;
    else wrongQuestions.push(q);
    misses += rec.misses || 0;
  }
  const wrong = wrongQuestions.length;
  return {
    key, total, done, correct, wrong, misses, wrongQuestions,
    pctDone: total ? Math.round((done / total) * 100) : 0,
    pctMastered: total ? Math.round((correct / total) * 100) : 0,
    mastered: total > 0 && done === total && wrong === 0
  };
}

function trikThemeStats(group) {
  const theme = TRIK_THEMES[group];
  if (!theme) return { totalQ: 0, doneQ: 0, correctQ: 0, wrongQ: 0, weakSets: 0, unfinSets: 0, doneSets: 0, pctDone: 0, wrongQuestions: [] };
  let totalQ = 0, doneQ = 0, correctQ = 0, wrongQ = 0, weakSets = 0, unfinSets = 0, doneSets = 0;
  const wrongQuestions = [];
  for (const s of theme.sets) {
    const st = trikSetStats(group, s);
    totalQ += st.total;
    doneQ += st.done;
    correctQ += st.correct;
    wrongQ += st.wrong;
    if (st.wrong > 0) weakSets++;
    if (st.mastered) doneSets++; else unfinSets++;
    wrongQuestions.push(...st.wrongQuestions);
  }
  return {
    totalQ, doneQ, correctQ, wrongQ, weakSets, unfinSets, doneSets,
    pctDone: totalQ ? Math.round((doneQ / totalQ) * 100) : 0,
    wrongQuestions
  };
}

function trikPack(group, id) {
  const theme = TRIK_THEMES[group];
  const set = theme?.sets.find(item => item.id === id);
  if (!set) return null;
  return {
    key: group + '-' + id, group, trikSetId: id, trikSetKey: group + '-' + id,
    kind: 'LATIHAN', mode: 'LATIHAN',
    preserveMix: true, returnHash: '#/materi/' + theme.route, minutes: 0,
    title: theme.name + ' · ' + set.title, questions: shuffle(set.questions)
  };
}

function trikWrongPack(group, id) {
  const theme = TRIK_THEMES[group];
  const set = theme?.sets.find(item => item.id === id);
  if (!set) return null;
  const st = trikSetStats(group, set);
  if (!st.wrongQuestions.length) return null;
  return {
    key: 'TRIK_WRONG-' + group + '-' + id, group, trikSetId: id, trikSetKey: group + '-' + id,
    isTrikWrongRetry: true, noSave: true, kind: 'LATIHAN', mode: 'LATIHAN',
    preserveMix: true, returnHash: '#/materi/' + theme.route, minutes: 0,
    title: `${theme.name} · Ulangi Salah: ${set.title}`,
    compose: `${st.wrongQuestions.length} soal salah untuk diulang`,
    questions: shuffle(st.wrongQuestions)
  };
}

function trikAllWrongPack(group) {
  const theme = TRIK_THEMES[group];
  if (!theme) return null;
  const ts = trikThemeStats(group);
  if (!ts.wrongQuestions.length) return null;
  return {
    key: 'TRIK_ALL_WRONG-' + group, group, isTrikWrongRetry: true, noSave: true,
    kind: 'LATIHAN', mode: 'LATIHAN', preserveMix: true,
    returnHash: '#/materi/' + theme.route, minutes: 0,
    title: `${theme.name} · Ulangi Semua Kelemahan`,
    compose: `${ts.wrongQuestions.length} soal salah lintas materi`,
    questions: shuffle(ts.wrongQuestions)
  };
}

function findPack(key, { preview = false } = {}) {
  if (key === skdBlindTest.key) return skdBlindTest.pack();
  if (key === AUDITOR_MEASURE_KEY) return auditorMeasurePack();
  if (key.startsWith('FOKUS-')) return skdStudy.drill(key);
  const separator = key.indexOf('-');
  const prefix = key.slice(0, separator);
  if (Object.hasOwn(TRIK_THEMES, prefix)) return trikPack(prefix, key.slice(separator + 1));
  if (key.indexOf('HOTS_STEP-') === 0) return hotsPackByKey(key);
  if (key.indexOf('PLAN-') === 0) return planPackByKey(key);   // v34: Try Out / latihan harian dari Planning
  if (key.indexOf('SKBFULL-') === 0) return skbFullPack(key.slice(8));
  const psi = /^SKB_PSI_AUDITOR-([1-6])$/.exec(key);
  if (psi) return skbPsikotesAuditorPack(Number(psi[1]) - 1);
  if (key === AUDITOR_CASE_PACK_KEY) return skbAuditorCasePack();
  if (key === AUDITOR_TI_PACK_KEY) return skbAuditorTiPack();
  if (key === 'SKB_ULTRA_AUDITOR-1') return skbAuditorUltraPack();
  if (key === 'SKB_ULTRA_PERKANTORAN-1') return skbPerkantoranUltraPack();
  if (key === 'SKD_HOTS-1') return skdHotsPack();
  if (ULTRA_KEY_TO_GROUP[key]) return skdUltraPack(ULTRA_KEY_TO_GROUP[key]);
  const coverage = skdCoveragePacks.seriesKey.exec(key);
  if (coverage) return skdCoveragePacks.forGroup(coverage[1]).packs.find(pack => pack.key === key) || null;
  const enrichment = /^(SKD_FULL|SKD_TIU)_PENGAYAAN-[1-9]\d*$/.exec(key);
  if (enrichment) return tiuEnrichmentPacks(enrichment[1], null, { preview }).find(p => p.key === key) || null;
  if (key.startsWith('NON_KISI-')) return nonKisiPacks('ALL').find(p => p.key === key) || null;
  const i = key.lastIndexOf('-');
  const group = key.slice(0, i);
  const full = /^SKD_FULL-([1-9]\d*)$/.exec(key);
  return packsFor(group, { preview, limit: full ? Number(full[1]) : undefined }).find(p => p.key === key) || null;
}

/* ==========================================================================
   MODE HOTS! TERBARU — STEP BERURUTAN (40 SOAL / STEP · 1 MENIT / SOAL) + STATISTIK NILAI
   Menjaga step lama tetap utuh (append-only): penambahan soal HOTS baru otomatis
   membentuk step baru tanpa mengubah atau mengulang soal pada step sebelumnya.
   ========================================================================== */
const HOTS_KEY = 'cpns_hots_v1';
const HOTS_STEP_SIZE = 40;
const HOTS_CATS = ['TWK', 'TIU', 'TKP'];
const SKD_2026_BATCH = 'skd-latihan-2026';
const HOTS_META = {
  TWK: {
    id: 'TWK', title: 'TWK HOTS!', fullTitle: 'Tes Wawasan Kebangsaan HOTS Terbaru',
    desc: 'Penalaran konstitusi UUD 1945, Pancasila terapan, integritas anti-gratifikasi, bela negara siber & EYD V.',
    tone: 'twk', benchmark: 65, icon: 'flag'
  },
  TIU: {
    id: 'TIU', title: 'TIU HOTS!', fullTitle: 'Tes Intelegensia Umum HOTS Terbaru',
    desc: 'Analitis multi-syarat, silogisme 3-premis, penalaran induktif, numerik cerita/perbandingan & figural matriks.',
    tone: 'tiu', benchmark: 65, icon: 'puzzle'
  },
  TKP: {
    id: 'TKP', title: 'TKP HOTS!', fullTitle: 'Tes Karakteristik Pribadi HOTS Terbaru',
    desc: 'Dilema birokrasi berlapis, pelayanan publik inklusif, kolaborasi lintas sektor, UU PDP/AI & moderasi ASN.',
    tone: 'tkp', benchmark: 80, icon: 'bulb'
  }
};

function defaultHotsStore() {
  return {
    v: 1,
    customBatchSeq: 0,
    cats: {
      TWK: { nextSeq: 1, steps: [] },
      TIU: { nextSeq: 1, steps: [] },
      TKP: { nextSeq: 1, steps: [] }
    }
  };
}
let hotsStore = (() => {
  const raw = store.get(HOTS_KEY, null);
  if (!raw || typeof raw !== 'object' || !raw.cats) return defaultHotsStore();
  HOTS_CATS.forEach(c => {
    if (!raw.cats[c]) raw.cats[c] = { nextSeq: 1, steps: [] };
    if (!Array.isArray(raw.cats[c].steps)) raw.cats[c].steps = [];
    if (!Number.isInteger(raw.cats[c].nextSeq) || raw.cats[c].nextSeq < 1) raw.cats[c].nextSeq = raw.cats[c].steps.length + 1;
  });
  return raw;
})();

const isEligibleHotsQ = q => Boolean(q && (q.level === 'HOTS' || q._customHots || (q.hotsBatch && q.hotsBatch !== 'v78')) &&
  isActiveQuestion(q) && questions.valid(q));
function currentHotsOpenBatch(cat) {
  const steps = hotsStore.cats[cat]?.steps || [];
  const last = steps[steps.length - 1];
  if (last && !last.frozen && !last.done && !(last.attempts > 0) && !results[last.id] && !activeExamSummary(s => s.pack?.key === last.id) && last.qids.length < HOTS_STEP_SIZE && String(last.batch || '').startsWith('user_hots_' + cat + '_')) {
    return last.batch;
  }
  hotsStore.customBatchSeq = (hotsStore.customBatchSeq || 0) + 1;
  return `user_hots_${cat}_${hotsStore.customBatchSeq}_${Date.now()}`;
}

/** Pertahankan soal step yang sudah dimulai. Kurasi diterapkan pada step yang belum dikerjakan. */
function syncHotsSteps(cat) {
  if (!HOTS_CATS.includes(cat)) return [];
  const state = hotsStore.cats[cat] || (hotsStore.cats[cat] = { nextSeq: 1, steps: [] });
  const bankArr = BANK['SKD_' + cat] || [];
  const byId = new Map();
  bankArr.forEach((q, idx) => {
    byId.set(q.id, q);
    if (q._bankIdx === undefined) q._bankIdx = idx;
  });
  const drafts = examDraftsByPack();

  const prevJson = JSON.stringify(state);
  const assignedIds = new Set();
  const assignedKeys = new Set();
  const cleanSteps = [];

  for (const st of state.steps) {
    if (!st || !Array.isArray(st.qids)) continue;
    const isAttempted = Boolean(st.done || st.attempts > 0 || results[st.id] || drafts.has(st.id));
    const validIds = [];
    for (const rawId of st.qids) {
      const q = byId.get(questions.resolve(rawId)) || byId.get(rawId);
      if (!q || (!isAttempted && !isActiveQuestion(q)) || !questions.valid(q)) continue;
      const k = questions.key(q);
      if (assignedIds.has(q.id) || assignedKeys.has(k)) continue;
      assignedIds.add(q.id);
      assignedKeys.add(k);
      validIds.push(q.id);
    }
    if (!validIds.length && !isAttempted) continue;
    cleanSteps.push({
      ...st,
      qids: validIds,
      minutes: Math.max(1, validIds.length),
      frozen: Boolean(st.frozen || st.batch === 'v78' || isAttempted || validIds.length >= HOTS_STEP_SIZE)
    });
  }

  const pushNewStep = (batchKey, qList, freeze) => {
    const idNum = state.nextSeq++;
    const stepId = `HOTS_STEP-${cat}-${idNum}`;
    cleanSteps.push({
      id: stepId,
      no: cleanSteps.length + 1,
      batch: batchKey,
      frozen: Boolean(freeze || batchKey === 'v78' || qList.length >= HOTS_STEP_SIZE),
      qids: qList.map(q => q.id),
      minutes: Math.max(1, qList.length),
      done: false,
      attempts: 0,
      lastScore: null,
      bestScore: null,
      lastPct: null,
      bestPct: null,
      history: []
    });
  };

  // 1. Baseline v78 HOTS (terurut dari paket terbaru; tidak pernah tercampur soal baru pasca-v78)
  const v78Unassigned = bankArr
    .filter(q => q._hotsGen === 'v78' && !assignedIds.has(q.id) && isEligibleHotsQ(q) && !assignedKeys.has(questions.key(q)))
    .sort((a, b) => (a._hotsOrder ?? 0) - (b._hotsOrder ?? 0) || (a._bankIdx ?? 0) - (b._bankIdx ?? 0));
  const v78Deduped = [];
  v78Unassigned.forEach(q => {
    const k = questions.key(q);
    if (assignedIds.has(q.id) || assignedKeys.has(k)) return;
    assignedIds.add(q.id);
    assignedKeys.add(k);
    v78Deduped.push(q);
  });
  chunk(v78Deduped, HOTS_STEP_SIZE).forEach(grp => pushNewStep('v78', grp, true));

  // 2. Batch soal HOTS terbaru setelah v78 atau yang ditambahkan/dibuat pengguna
  const postUnassigned = bankArr
    .filter(q => q._hotsGen !== 'v78' && !assignedIds.has(q.id) && isEligibleHotsQ(q) && !assignedKeys.has(questions.key(q)))
    .sort((a, b) => (a._packSeq ?? 0) - (b._packSeq ?? 0) || (a._bankIdx ?? 0) - (b._bankIdx ?? 0));
  const groupedPost = [];
  const batchIdxMap = new Map();
  postUnassigned.forEach(q => {
    const k = questions.key(q);
    if (assignedIds.has(q.id) || assignedKeys.has(k)) return;
    assignedIds.add(q.id);
    assignedKeys.add(k);
    const bKey = q.hotsBatch || q._pack || 'custom';
    if (!batchIdxMap.has(bKey)) {
      batchIdxMap.set(bKey, groupedPost.length);
      groupedPost.push({ bKey, qs: [] });
    }
    groupedPost[batchIdxMap.get(bKey)].qs.push(q);
  });

  groupedPost.forEach(({ bKey, qs }) => {
    let rem = qs.slice();
    const last = cleanSteps[cleanSteps.length - 1];
    if (last && !last.frozen && last.batch === bKey && !last.done && !(last.attempts > 0) && !results[last.id] && !drafts.has(last.id) && last.qids.length < HOTS_STEP_SIZE) {
      const space = HOTS_STEP_SIZE - last.qids.length;
      const take = rem.splice(0, space);
      last.qids = last.qids.concat(take.map(q => q.id));
      last.minutes = Math.max(1, last.qids.length);
      if (last.qids.length >= HOTS_STEP_SIZE) last.frozen = true;
    }
    chunk(rem, HOTS_STEP_SIZE).forEach(ch => pushNewStep(bKey, ch, ch.length >= HOTS_STEP_SIZE));
  });

  cleanSteps.forEach((st, idx) => { st.no = idx + 1; });
  state.steps = cleanSteps;
  if (JSON.stringify(state) !== prevJson) store.set(HOTS_KEY, hotsStore);
  return state.steps;
}
function syncAllHotsSteps() { HOTS_CATS.forEach(syncHotsSteps); }
function hotsStepsFor(cat) { return syncHotsSteps(cat); }
function isHotsStepUnlocked(cat, i, steps = hotsStepsFor(cat)) {
  const step = steps[i];
  const previous = steps.slice(0, i).findLast(s => s.batch !== SKD_2026_BATCH && s.qids.length);
  return Boolean(step && (step.done || step.batch === SKD_2026_BATCH || !previous || previous.done));
}

function hotsPackByKey(key) {
  const m = /^HOTS_STEP-(TWK|TIU|TKP)-(\d+)$/.exec(String(key || ''));
  if (!m) return null;
  const cat = m[1];
  const steps = hotsStepsFor(cat);
  const idx = steps.findIndex(s => s.id === key);
  if (idx < 0) return null;
  const step = steps[idx];
  const qMap = new Map((BANK['SKD_' + cat] || []).map(q => [q.id, q]));
  const qs = step.qids.map(id => qMap.get(questions.resolve(id)) || qMap.get(id)).filter(q => isActiveQuestion(q) && questions.valid(q));
  if (!qs.length) return null;
  return {
    key: step.id,
    group: 'SKD_' + cat,
    no: step.no,
    kind: 'HOTS',
    mode: 'SKD',
    hots: true,
    preserveMix: true,
    hotsStep: { cat, idx, no: step.no, id: step.id, batch: step.batch },
    returnHash: '#/hots/' + cat,
    title: step.batch === SKD_2026_BATCH ? `Latihan SKD 2026 · ${cat}` : `${cat} HOTS! · Step ${step.no}`,
    compose: `${qs.length} soal HOTS ${cat} terbaru · ${qs.length} menit (1 menit/soal)`,
    questions: qs,
    minutes: Math.max(1, qs.length)
  };
}

function recordHotsFinish(ex, r) {
  const hs = ex && ex.pack && ex.pack.hotsStep;
  if (!hs || !HOTS_CATS.includes(hs.cat)) return null;
  const steps = syncHotsSteps(hs.cat);
  const st = steps.find(s => s.id === hs.id);
  if (!st) return null;
  const max = r.max || (ex.qs.length * 5);
  const pct = max ? Math.round(r.total / max * 100) : 0;
  const minPassAns = Math.max(1, Math.ceil(ex.qs.length * 0.5));
  const qualified = r.answered >= minPassAns;
  st.attempts = (st.attempts || 0) + 1;
  st.lastScore = r.total;
  st.lastMax = max;
  st.lastPct = pct;
  if (st.bestScore == null || r.total > st.bestScore) {
    st.bestScore = r.total;
    st.bestMax = max;
    st.bestPct = pct;
  }
  st.frozen = true;
  if (qualified) st.done = true;
  if (!Array.isArray(st.history)) st.history = [];
  st.history.unshift({
    score: r.total, max, pct, correct: r.correct, answered: r.answered,
    total: ex.qs.length, elapsed: ex.elapsed || 0, date: Date.now(), qualified
  });
  if (st.history.length > 20) st.history.length = 20;
  store.set(HOTS_KEY, hotsStore);
  return { cat: hs.cat, step: st, qualified, minPassAns, unlockedNext: qualified && !steps[hs.idx + 1]?.done && isHotsStepUnlocked(hs.cat, hs.idx + 1, steps) };
}

function hotsCategoryStats(cat) {
  const steps = hotsStepsFor(cat);
  const doneSteps = steps.filter(s => s.done);
  const attempted = steps.filter(s => s.attempts > 0);
  const totalQ = steps.reduce((a, s) => a + s.qids.length, 0);
  const doneQ = doneSteps.reduce((a, s) => a + s.qids.length, 0);
  const avgPct = attempted.length ? Math.round(attempted.reduce((a, s) => a + (s.lastPct || 0), 0) / attempted.length) : null;
  const bestPct = attempted.length ? Math.max(...attempted.map(s => s.bestPct || 0)) : null;
  const bestItem = attempted.slice().sort((a, b) => (b.bestPct || 0) - (a.bestPct || 0))[0] || null;
  const nowIdx = steps.findIndex(s => !s.done && s.qids.length);
  const newSteps = steps.filter(s => s.batch !== 'v78' && !s.done && s.qids.length);
  return {
    cat, meta: HOTS_META[cat], steps, totalSteps: steps.length, doneCount: doneSteps.length,
    attemptedCount: attempted.length, totalQ, doneQ, avgPct, bestPct, bestItem,
    nowIdx, nowStep: nowIdx >= 0 ? steps[nowIdx] : null, newStepsCount: newSteps.length,
    pctProgress: steps.length ? Math.round(doneSteps.length / steps.length * 100) : 0
  };
}

function hotsOverallStats() {
  const byCat = {};
  let totalSteps = 0, doneSteps = 0, totalQ = 0, doneQ = 0, hasNew = false;
  const allAttempts = [];
  HOTS_CATS.forEach(cat => {
    const cs = hotsCategoryStats(cat);
    byCat[cat] = cs;
    totalSteps += cs.totalSteps;
    doneSteps += cs.doneCount;
    totalQ += cs.totalQ;
    doneQ += cs.doneQ;
    if (cs.newStepsCount > 0) hasNew = true;
    cs.steps.forEach(st => {
      (st.history || []).forEach(h => allAttempts.push({ cat, no: st.no, id: st.id, batch: st.batch, ...h }));
    });
  });
  const recent = allAttempts.slice().sort((a, b) => b.date - a.date);
  const catTried = HOTS_CATS.map(c => byCat[c]).filter(c => c.attemptedCount > 0);
  const avgPct = recent.length ? Math.round(recent.reduce((a, h) => a + h.pct, 0) / recent.length) : null;
  const bestEntry = recent.length ? recent.slice().sort((a, b) => b.pct - a.pct || b.score - a.score)[0] : null;
  const avgCats = catTried.length ? Math.round(catTried.reduce((a, c) => a + c.avgPct, 0) / catTried.length) : null;
  return {
    byCat, totalSteps, doneSteps, totalQ, doneQ, hasNew,
    avgPct: avgPct != null ? avgPct : avgCats,
    bestEntry,
    recent: recent.slice(0, 8),
    attemptTotal: recent.length
  };
}

function openHotsStep(cat, i) {
  const steps = hotsStepsFor(cat);
  const st = steps[i];
  if (!st) return;
  if (!isHotsStepUnlocked(cat, i, steps)) {
    toast(`Selesaikan Step ${i} dulu ya 🔒`);
    return;
  }
  openStart(st.id);
}

function resetHotsProgress() {
  HOTS_CATS.forEach(cat => {
    const state = hotsStore.cats[cat];
    if (!state || !Array.isArray(state.steps)) return;
    state.steps.forEach(st => {
      st.done = false;
      st.attempts = 0;
      st.lastScore = null;
      st.lastMax = null;
      st.lastPct = null;
      st.bestScore = null;
      st.bestMax = null;
      st.bestPct = null;
      st.history = [];
    });
  });
  store.set(HOTS_KEY, hotsStore);
  syncAllHotsSteps();
}

function registerCustomHotsQuestions(cat, items, explicitBatch = null) {
  if (!HOTS_CATS.includes(cat) || !Array.isArray(items) || !items.length) return 0;
  const batchKey = explicitBatch || currentHotsOpenBatch(cat);
  const cleanItems = items.map((raw, idx) => {
    const opts = Array.isArray(raw.options) ? raw.options.slice(0, 5) : [];
    const ans = Number.isInteger(raw.ans) && raw.ans >= 0 && raw.ans < opts.length ? raw.ans : 0;
    const isTkp = cat === 'TKP';
    let scores = Array.isArray(raw.scores) && raw.scores.length === opts.length ? raw.scores.slice() : null;
    if (!scores) {
      if (isTkp) {
        let low = 4;
        scores = opts.map((_, k) => k === ans ? 5 : Math.max(1, low--));
      } else {
        scores = opts.map((_, k) => k === ans ? 5 : 0);
      }
    }
    return {
      id: raw.id || `HOTS-USR-${cat}-${Date.now()}-${idx + 1}`,
      examType: 'SKD',
      category: cat,
      sub: raw.sub || `${cat} HOTS Terbaru`,
      ...(typeof raw.patternId === 'string' ? { patternId: raw.patternId } : {}),
      ...(typeof raw.fam === 'string' ? { fam: raw.fam } : {}),
      level: 'HOTS',
      hotsBatch: batchKey,
      q: String(raw.q || '').trim(),
      options: opts,
      ans,
      scores,
      trick: String(raw.trick || '').trim(),
      explanation: String(raw.explanation || '').trim()
    };
  });
  window.__persistPacks = true;
  let added = 0;
  try {
    added = window.registerCPNSQuestions({
      packId: batchKey + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      bucket: 'SKD_' + cat,
      hotsMode: true,
      hotsBatch: batchKey,
      questions: cleanItems
    });
  } finally {
    window.__persistPacks = false;
  }
  syncHotsSteps(cat);
  return added;
}

function hotsPatternOptions(cat) {
  return '<option value="">Pilih pola soal</option>' + (skdStudy.syllabus[cat] || []).map(([skill, title]) => {
    const options = skdPatterns.entries.filter(p => p.cat === cat && p.skill === skill).map(p =>
      `<option value="${escText(p.id)}">${esc(p.title)}</option>`).join('');
    return options ? `<optgroup label="${escText(title)}">${options}</optgroup>` : '';
  }).join('');
}

function openHotsCreator(defaultCat = 'TWK') {
  const catSel = HOTS_CATS.includes(defaultCat) ? defaultCat : 'TWK';
  const d = planDlg('dlg-hots-create');
  d.innerHTML = `
  <div class="modal-box max-w-2xl">
    <div class="flex items-start justify-between gap-3">
      <div>
        <span class="badge badge-sm border-0 bg-amber-100 font-extrabold text-amber-800">Tambah ke Jalur Step Baru</span>
        <h3 class="mt-1 text-lg font-extrabold text-neutral">+ Buat / Impor Soal HOTS Terbaru</h3>
        <p class="mt-0.5 text-xs text-base-content/70">Soal baru akan langsung membentuk <b>Step baru</b> pada kategori pilihanmu (40 soal/step · 1 menit/soal). Soal baru harus sesuai kompetensi SKD 2026. Riwayat skor tetap tersimpan.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-hots-create').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>

    <div class="mt-3 flex gap-2 border-b border-base-200 pb-2">
      <button type="button" id="hc-tab-form" class="btn btn-xs btn-primary rounded-full font-extrabold" onclick="App.switchHotsCreatorTab('form')">✍️ Buat 1 Soal Cepat</button>
      <button type="button" id="hc-tab-bulk" class="btn btn-xs btn-ghost rounded-full font-bold" onclick="App.switchHotsCreatorTab('bulk')">📥 Impor Banyak (JSON / File)</button>
    </div>

    <form id="hc-pane-form" class="mt-3 space-y-2.5" onsubmit="return App.submitHotsForm(event)">
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-bold" for="hc-cat">Kategori HOTS</label>
          <select id="hc-cat" name="cat" class="select select-bordered select-sm mt-1 w-full" onchange="App.updateHotsPatternOptions(this.value)">
            <option value="TWK"${catSel === 'TWK' ? ' selected' : ''}>TWK (Wawasan Kebangsaan)</option>
            <option value="TIU"${catSel === 'TIU' ? ' selected' : ''}>TIU (Intelegensia Umum)</option>
            <option value="TKP"${catSel === 'TKP' ? ' selected' : ''}>TKP (Karakteristik Pribadi · Skor 1–5)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold" for="hc-sub">Kompetensi sesuai kisi-kisi</label>
          <input id="hc-sub" name="sub" required class="input input-bordered input-sm mt-1 w-full" placeholder="Misal: Empat Konsensus Kebangsaan, Verbal - Silogisme, atau Pelayanan Publik">
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold" for="hc-pattern">Pola soal</label>
        <select id="hc-pattern" name="patternId" required class="select select-bordered select-sm mt-1 w-full">${hotsPatternOptions(catSel)}</select>
      </div>
      <div>
        <label class="block text-xs font-bold" for="hc-q">Pertanyaan HOTS <span class="text-rose-600">*</span></label>
        <textarea id="hc-q" name="q" rows="3" required class="textarea textarea-bordered textarea-sm mt-1 w-full" placeholder="Tulis wacana / studi kasus HOTS lengkap..."></textarea>
      </div>
      <div class="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        <input name="optA" required class="input input-bordered input-sm w-full" placeholder="Opsi A ...">
        <input name="optB" required class="input input-bordered input-sm w-full" placeholder="Opsi B ...">
        <input name="optC" required class="input input-bordered input-sm w-full" placeholder="Opsi C ...">
        <input name="optD" required class="input input-bordered input-sm w-full" placeholder="Opsi D ...">
        <input name="optE" required class="input input-bordered input-sm w-full sm:col-span-2" placeholder="Opsi E ...">
      </div>
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-bold" for="hc-ans">Jawaban Terbaik (Skor 5)</label>
          <select id="hc-ans" name="ans" class="select select-bordered select-sm mt-1 w-full">
            <option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option><option value="4">E</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold" for="hc-trick">Trik Cepat (opsional)</label>
          <input id="hc-trick" name="trick" class="input input-bordered input-sm mt-1 w-full" placeholder="Kata kunci jawaban...">
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold" for="hc-exp">Pembahasan (opsional)</label>
        <textarea id="hc-exp" name="explanation" rows="2" class="textarea textarea-bordered textarea-sm mt-1 w-full" placeholder="Penjelasan mengapa opsi kunci paling tepat..."></textarea>
      </div>
      <div id="hc-status" class="hidden rounded-xl bg-emerald-50 p-2.5 text-xs font-bold text-emerald-800"></div>
      <div class="modal-action mt-3">
        <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-hots-create').close()">Tutup</button>
        <button type="submit" class="btn btn-primary btn-sm font-extrabold">+ Simpan ke Step Baru HOTS</button>
      </div>
    </form>

    <div id="hc-pane-bulk" class="mt-3 hidden space-y-3">
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-bold" for="hc-bulk-cat">Kategori Default Impor</label>
          <select id="hc-bulk-cat" class="select select-bordered select-sm mt-1 w-full">
            <option value="TWK"${catSel === 'TWK' ? ' selected' : ''}>TWK</option>
            <option value="TIU"${catSel === 'TIU' ? ' selected' : ''}>TIU</option>
            <option value="TKP"${catSel === 'TKP' ? ' selected' : ''}>TKP</option>
          </select>
        </div>
        <label class="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 p-2.5 text-xs font-extrabold text-primary hover:bg-primary/10">
          ${icon('upload', 'h-4 w-4')}<span>Pilih File .JSON / .JS</span>
          <input type="file" multiple accept=".json,.js" class="hidden" onchange="App.uploadHotsFiles(this.files)">
        </label>
      </div>
      <div>
        <label class="block text-xs font-bold" for="hc-bulk-json">Atau Tempel Array JSON Soal HOTS (otomatis dipecah 40 soal/step)</label>
        <p class="mt-1 text-xs text-base-content/70">Tiap soal wajib menyertakan topik (<code>sub</code>) dan ID pola (<code>patternId</code>) yang cocok.</p>
        <textarea id="hc-bulk-json" rows="5" class="textarea textarea-bordered textarea-xs mt-1 w-full font-mono" placeholder='[{"category":"TIU","sub":"Verbal - Silogisme","patternId":"tiu-pola-silogisme-tollens","q":"...","options":["A. ...","B. ...","C. ...","D. ...","E. ..."],"ans":1,"explanation":"..."}]'></textarea>
      </div>
      <div id="hc-bulk-status" class="hidden rounded-xl bg-emerald-50 p-2.5 text-xs font-bold text-emerald-800"></div>
      <div class="modal-action mt-2">
        <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-hots-create').close()">Tutup</button>
        <button type="button" class="btn btn-primary btn-sm font-extrabold" onclick="App.submitHotsBulkJson()">+ Impor JSON ke Step Baru</button>
      </div>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}

function renderHots(catParam) {
  const cat = catParam ? String(catParam).toUpperCase() : null;
  if (cat && HOTS_CATS.includes(cat)) {
    const cs = hotsCategoryStats(cat);
    const drafts = examDraftsByPack();
    const meta = cs.meta;
    const steps = cs.steps;
    const skd2026Index = steps.findIndex(step => step.batch === SKD_2026_BATCH);
    const XS = [0, 40, 66, 40, 0, -40, -66, -40];
    const nodes = steps.map((st, i) => {
      if (!st.qids.length) return '';
      const unlocked = isHotsStepUnlocked(cat, i, steps);
      const isDone = !!st.done;
      const isNow = unlocked && i === cs.nowIdx;
      const locked = !unlocked;
      const draft = drafts.get(st.id);
      const cls = isDone ? 'done' : isNow ? (draft ? 'now part' : 'now') : locked ? 'lock' : 'ready';
      const ic = isDone ? 'tick' : locked ? 'lock' : 'bolt';
      const isNewBatch = st.batch !== 'v78';
      const bubbleTxt = draft
        ? `${draft.handled}/${draft.total}`
        : isNewBatch
          ? 'BARU!'
          : 'MULAI';
      const scoreMeta = isDone && st.bestScore != null
        ? `<div class="lx-sub text-emerald-700 font-bold">✓ Skor terbaik ${st.bestScore}/${st.bestMax || st.qids.length * 5} (${st.bestPct}%)</div>`
        : draft
          ? `<div class="lx-sub">Progres tersimpan · ${draft.handled}/${draft.total} soal</div>`
          : isNewBatch && !isDone
            ? `<div class="lx-sub text-amber-700 font-bold">Batch Soal Terbaru</div>`
            : '';
      return `
        <div class="lx-step" style="--x:${XS[i % XS.length]}px">
          <button type="button" class="lx-node ${cls}" onclick="App.openHotsStep('${cat}',${i})" aria-label="Step ${st.no} (${st.qids.length} soal, ${st.minutes} menit)${isDone ? ' selesai' : locked ? ' terkunci' : ' siap mulai'}">
            ${isNow ? `<span class="lx-bubble">${bubbleTxt}</span>` : ''}${icon(ic, 'h-8 w-8')}
          </button>
          <div class="lx-label ${locked ? 'dim' : ''}">Step ${st.no} · ${st.qids.length} Soal (${st.minutes} Mnt)</div>
          ${scoreMeta}
        </div>`;
    }).join('');

    const activeDraft = drafts.get(cs.nowStep?.id);
    const heroCta = cs.nowStep
      ? `<button type="button" class="lx-btn lx-green mt-4" onclick="App.openHotsStep('${cat}',${cs.nowIdx})">${icon('play', 'h-5 w-5')} ${activeDraft ? `Lanjutkan Step ${cs.nowStep.no} (${activeDraft.handled}/${activeDraft.total})` : cs.nowIdx === skd2026Index ? 'Latihan SKD 2026' : `Mulai Step ${cs.nowStep.no} (${cs.nowStep.qids.length} Soal · ${cs.nowStep.minutes} Mnt)`}</button>`
      : `<button type="button" class="lx-btn lx-gold mt-4" onclick="App.openHotsCreator('${cat}')">${icon('bolt', 'h-5 w-5')} Semua Step Tuntas · + Tambah Soal HOTS Baru</button>`;

    shell('hots', `
      ${breadcrumb([['#/', 'Beranda'], ['#/hots', 'HOTS!'], [null, cat]])}
      <div class="mx-auto max-w-xl">
        <a href="#/hots" class="mt-3 inline-flex items-center gap-1.5 min-h-10 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs ring-1 ring-slate-200 active:scale-95 sm:hidden">${icon('back', 'h-3.5 w-3.5 text-primary')}<span>HOTS!</span></a>
        <div class="lx-hero lx-hero-${meta.tone} mt-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="flex flex-wrap items-center gap-1.5">
              <span class="badge border-0 bg-white/20 font-extrabold text-white">${cat} HOTS</span>
              <span class="text-xs font-bold text-white/90">${cs.doneCount}/${cs.totalSteps} Step · ${cs.totalQ} Soal Terbaru</span>
            </span>
            <button type="button" class="lx-sum" onclick="App.openHotsCreator('${cat}')">+ Soal Baru</button>
          </div>
          <h1 class="mt-2 text-xl font-extrabold leading-snug">${esc(meta.fullTitle)}</h1>
          <p class="mt-1 text-xs leading-relaxed text-white/90">${esc(meta.desc)} Selesaikan tiap step secara berurutan (1 menit/soal).</p>
          <div class="lx-track mt-3" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${cs.pctProgress}"><div class="lx-fill" style="width:${Math.max(cs.pctProgress, 4)}%"></div></div>
          ${heroCta}
          ${skd2026Index >= 0 && skd2026Index !== cs.nowIdx ? `<button type="button" class="lx-btn lx-gold mt-2" onclick="App.openHotsStep('${cat}',${skd2026Index})">${icon('play', 'h-5 w-5')} Latihan SKD 2026</button>` : ''}
        </div>

        <div class="hots-mini-stat-row mt-3">
          <div class="hots-mini-box"><span>Rata-rata</span><b>${cs.avgPct != null ? `${cs.avgPct}%` : '—'}</b></div>
          <div class="hots-mini-box"><span>Tertinggi</span><b>${cs.bestPct != null ? `${cs.bestPct}%` : '—'}</b></div>
          <div class="hots-mini-box"><span>Dikuasai</span><b>${cs.doneQ}/${cs.totalQ}</b></div>
        </div>

        ${renderExamResumeCard(s => s.pack?.hotsStep?.cat === cat, 'mt-3')}
        <div class="lx-path" aria-label="Jalur Step ${cat} HOTS">${nodes}</div>
        <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
          <a href="#/hots" class="btn btn-ghost btn-sm rounded-full font-bold">${icon('back', 'h-4 w-4')} Kembali ke Statistik HOTS!</a>
          <button type="button" class="btn btn-outline btn-sm rounded-full font-extrabold" onclick="App.openHotsCreator('${cat}')">+ Buat / Impor Soal HOTS ${cat}</button>
        </div>
      </div>
    `);
    return;
  }

  const ov = hotsOverallStats();
  const catCards = HOTS_CATS.map(c => {
    const cs = ov.byCat[c];
    const m = cs.meta;
    const statusBadge = cs.newStepsCount > 0
      ? `<span class="hots-new-pill">${cs.newStepsCount} Step Baru!</span>`
      : cs.nowStep
        ? `<span class="hots-step-pill">Aktif Step ${cs.nowStep.no}</span>`
        : `<span class="hots-done-pill">Tuntas ${cs.totalSteps}/${cs.totalSteps}</span>`;
    return `
      <div class="hots-cat-card hots-tone-${m.tone}">
        <div class="flex items-start justify-between gap-2">
          <span class="hots-cat-ic">${icon(m.icon, 'h-5 w-5')}</span>
          ${statusBadge}
        </div>
        <h2 class="mt-2.5 text-lg font-extrabold text-slate-900">${esc(m.title)}</h2>
        <p class="mt-1 text-xs leading-relaxed text-slate-600">${esc(m.desc)}</p>
        <div class="hots-cat-metrics">
          <div><span>Soal Terbaru</span><b>${fmtNum(cs.totalQ)} soal</b></div>
          <div><span>Jumlah Step</span><b>${cs.totalSteps} step (${HOTS_STEP_SIZE}/step)</b></div>
          <div><span>Progres Step</span><b>${cs.doneCount}/${cs.totalSteps}</b></div>
          <div><span>Rata / Terbaik</span><b>${cs.avgPct != null ? `${cs.avgPct}%` : '—'} / ${cs.bestPct != null ? `${cs.bestPct}%` : '—'}</b></div>
        </div>
        <a href="#/hots/${c}" class="btn btn-primary btn-sm mt-3 w-full rounded-xl font-extrabold" aria-label="Buka Jalur Step ${c}">
          ${cs.nowStep ? `Buka Step ${cs.nowStep.no} (${cs.nowStep.qids.length} Soal · ${cs.nowStep.minutes} Mnt)` : `Lihat ${cs.totalSteps} Step ${c}`} ${icon('arrowR', 'h-4 w-4')}
        </a>
      </div>`;
  }).join('');

  const subBars = HOTS_CATS.map(c => {
    const cs = ov.byCat[c];
    const pct = cs.avgPct != null ? cs.avgPct : 0;
    const passOk = cs.avgPct != null && cs.avgPct >= cs.meta.benchmark;
    return `
      <div class="hots-sub-row">
        <div class="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-bold">
          <span class="text-slate-800">${c} <span class="font-semibold text-slate-500">(${cs.doneCount}/${cs.totalSteps} step · target ≥${cs.meta.benchmark}%)</span></span>
          <span class="${cs.avgPct == null ? 'text-slate-400' : passOk ? 'text-emerald-700' : 'text-amber-700'}">${cs.avgPct != null ? `Rata ${cs.avgPct}% · Best ${cs.bestPct}%` : 'Belum diuji'}</span>
        </div>
        <div class="hots-bar-track"><div class="hots-bar-fill hots-bar-${cs.meta.tone}" style="width:${Math.max(pct, 2)}%"></div></div>
      </div>`;
  }).join('');

  const historyHtml = ov.recent.length
    ? `<div class="mt-3 border-t border-slate-200/80 pt-3">
         <div class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Riwayat Nilai Step Terakhir</div>
         <div class="mt-2 space-y-1.5">
           ${ov.recent.map(h => `
             <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs">
               <div class="min-w-0">
                 <span class="font-extrabold text-slate-800">${esc(h.cat)} · Step ${h.no}</span>
                 <span class="ml-1.5 text-[0.7rem] text-slate-500">${h.correct}/${h.total} benar · ${fmtClock(h.elapsed || 0)}</span>
               </div>
               <div class="flex flex-wrap items-center gap-2">
                 <span class="font-extrabold ${h.pct >= 70 ? 'text-emerald-700' : 'text-amber-700'}">${h.score}/${h.max} (${h.pct}%)</span>
                 ${hotsPackByKey(h.id) ? `<button type="button" class="btn btn-ghost btn-xs" onclick="App.openStart('${esc(h.id)}')">Buka</button>` : ''}
               </div>
             </div>`).join('')}
         </div>
       </div>`
    : `<p class="mt-3 rounded-xl bg-white/75 px-3 py-2 text-xs text-slate-600">Belum ada step HOTS yang diselesaikan. Mulai dari <b>Step 1</b> di kartu TWK, TIU, atau TKP di bawah untuk merekam statistik nilaimu!</p>`;

  shell('hots', `
    ${breadcrumb([['#/', 'Beranda'], [null, 'HOTS!']])}
    <div class="mx-auto max-w-4xl">
      <a href="#/" class="mt-3 inline-flex items-center gap-1.5 min-h-10 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs ring-1 ring-slate-200 active:scale-95 sm:hidden">${icon('back', 'h-3.5 w-3.5 text-primary')}<span>Beranda</span></a>

      <div class="hots-hero mt-3">
        <div class="study-card-header">
          <div class="study-card-copy">
            <h1 class="text-2xl font-extrabold tracking-tight text-white">Zona HOTS</h1>
            <p class="mt-1 text-sm leading-relaxed text-white/90">Latihan TWK, TIU, dan TKP berurutan. Maks. <b>${HOTS_STEP_SIZE} soal per step</b> dan <b>1 menit per soal</b>. Soal tambahan masuk ke step baru.</p>
          </div>
          <button type="button" class="btn btn-sm hots-add-btn rounded-full font-extrabold" onclick="App.openHotsCreator('TWK')">+ Tambah soal HOTS</button>
        </div>
      </div>

      ${renderExamResumeCard(s => !!s.pack?.hotsStep, 'mt-3')}

      <section class="hots-stat-card mt-4" aria-label="Statistik Nilai HOTS">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[0.68rem] font-extrabold uppercase tracking-wider text-amber-700">Rekam Performa Real-Time</div>
            <h2 class="text-base font-extrabold text-slate-900 sm:text-lg">📊 Statistik Nilai HOTS</h2>
          </div>
          <span class="badge border-0 bg-amber-100 font-extrabold text-amber-900">${ov.doneSteps}/${ov.totalSteps} Step Tuntas</span>
        </div>
        <div class="hots-stat-grid mt-3">
          <div class="hots-stat-kpi"><span>Step Selesai</span><b>${ov.doneSteps}/${ov.totalSteps}</b><small>${ov.doneQ}/${ov.totalQ} soal</small></div>
          <div class="hots-stat-kpi"><span>Rata-rata Nilai</span><b>${ov.avgPct != null ? `${ov.avgPct}%` : '—'}</b><small>${ov.attemptTotal} sesi selesai</small></div>
          <div class="hots-stat-kpi"><span>Skor Tertinggi</span><b>${ov.bestEntry ? `${ov.bestEntry.pct}%` : '—'}</b><small>${ov.bestEntry ? `${ov.bestEntry.cat} Step ${ov.bestEntry.no} (${ov.bestEntry.score}/${ov.bestEntry.max})` : 'Belum ada sesi'}</small></div>
          <div class="hots-stat-kpi"><span>Total Bank HOTS</span><b>${fmtNum(ov.totalQ)}</b><small>TWK · TIU · TKP</small></div>
        </div>
        <div class="mt-3.5 space-y-2.5">${subBars}</div>
        ${historyHtml}
      </section>

      <section class="mt-4" aria-label="Pilih Kategori Soal HOTS">
        <h2 class="mb-2.5 text-base font-extrabold text-slate-900">Pilih bidang HOTS</h2>
        <div class="hots-cat-grid">${catCards}</div>
      </section>
    </div>
  `);
}

/* ---------- materi ---------- */
const ALL_MATERI = window.MATERI || [];
const RETIRED_SKD_TOPICS = new Map([
  ['tiu-strategi-nilai-v25', 'tiu-6pola-deret-angka-v80'],
  ['strategi-tkp', 'tkp-pelayanan-lengkap'],
  ['tkp-teknik-skor-v38', 'tkp-profesional-lengkap'],
  ['tiu-analogi-padanan-kasus-v25', 'tiu-penalaran-induktif'],
  ['tiu-sulit-v31', 'tiu-perbandingan-kuantitatif-kasus-v25'],
  ['tiu-tipe-baru-v36', 'tiu-6pola-deret-angka-v80'],
  ['skb-auditor-pbj-kka-mendalam', 'aud-bpkp-metodologi-fraud-v62']
]);
const NON_KISI_MATERI = ALL_MATERI.filter(t => !RETIRED_SKD_TOPICS.has(t.id) && kisi2026.isNonKisiTopic(t));
const MATERI = ALL_MATERI.filter(t => !RETIRED_SKD_TOPICS.has(t.id) && !kisi2026.isNonKisiTopic(t));
const findTopicById = id => ALL_MATERI.find(t => t.id === id && !RETIRED_SKD_TOPICS.has(t.id)) || null;
const MATERI_THEME_ROUTES = {
  akurat: 'AKURAT!', ebook: 'E-BOOK', 'pola-tiu': 'Pola TIU',
  ...Object.fromEntries(Object.values(TRIK_THEMES).map(({ route, name }) => [route, name]))
};
const materiThemeRoute = theme => Object.keys(MATERI_THEME_ROUTES).find(route => MATERI_THEME_ROUTES[route] === theme);
const skdWorkshop = window.SKD_CHALLENGES || {};
const workshopOwners = new Map(Object.entries(skdWorkshop).flatMap(([topicId, rows]) =>
  rows.flatMap(([, , example, test]) => [example, test].map(id => [questions.resolve(id), topicId]))));
const archivedQuestions = window.CPNSBankCuration.curate(BANK, workshopOwners);
function isAdvancedSkdQuestion(q) {
  return isActiveQuestion(q) && ['TWK', 'TIU', 'TKP'].includes(q.category) && q.options?.length === 5 &&
    Boolean(q.explanation) && questions.valid(q) &&
    !/^strategi nilai/i.test(q.sub || '') && (q.coveragePractice || q.coverage2026 || q.tiuPatternTryout || workshopOwners.has(q.id) || window.CPNSBankCuration.reviewedPractice.has(q.id) || q.level === 'HOTS' || isV60Question(q) || Boolean(q.hotsBatch) ||
      /level sulit|terkini/i.test(q.sub || ''));
}
function advancedSkdPool(bucket) {
  const pool = ordered(bucket);
  if (!advancedPoolCache.has(pool)) {
    advancedPoolCache.set(pool, pool.filter(q => isAdvancedSkdQuestion(q) && !workshopOwners.has(q.id)));
  }
  return advancedPoolCache.get(pool);
}
const MATERI_GROUPS = window.MATERI_GROUPS || [];
const GROUP_STYLE = {
  TWK: { badge: 'bg-sky-100 text-sky-800', bar: 'bg-sky-500', ring: 'ring-sky-200' },
  TIU: { badge: 'bg-violet-100 text-violet-800', bar: 'bg-violet-500', ring: 'ring-violet-200' },
  TKP: { badge: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500', ring: 'ring-emerald-200' },
  SKB: { badge: 'bg-amber-100 text-amber-900', bar: 'bg-amber-500', ring: 'ring-amber-200' }
};
const catStyle = c => GROUP_STYLE[['TWK', 'TIU', 'TKP'].includes(c) ? c : 'SKB'];

const RK_GLOBAL_META = {
  TWK: {
    id: 'TWK', title: 'Rangkuman Global TWK', subtitle: 'Tes Wawasan Kebangsaan', icon: 'flag', tone: 'twk',
    desc: 'Gabungan seluruh pecahan materi TWK: Empat Konsensus Kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), Sejarah, Bela Negara, Nasionalisme, Integritas, Otda, Bahasa Indonesia & EYD V.'
  },
  TIU: {
    id: 'TIU', title: 'Rangkuman Global TIU', subtitle: 'Tes Intelegensia Umum', icon: 'puzzle', tone: 'tiu',
    desc: 'Gabungan seluruh pecahan materi TIU resmi: Berhitung & Pecahan, Deret Angka, Perbandingan Kuantitatif (2–3 data), Soal Cerita, Silogisme, Penalaran Induktif, Analitis, serta Figural (Serial, Analogi Gambar, Matriks).'
  },
  TKP: {
    id: 'TKP', title: 'Rangkuman Global TKP', subtitle: 'Tes Karakteristik Pribadi', icon: 'bulb', tone: 'tkp',
    desc: 'Gabungan seluruh pecahan materi TKP: Strategi Skor 5, Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK/AI/UU PDP, Profesionalisme & Anti Radikalisme.'
  }
};
function rkGlobalMetaFor(grp) {
  if (RK_GLOBAL_META[grp]) return RK_GLOBAL_META[grp];
  if (grp === 'SKB') {
    return { id: 'SKB', title: 'Rangkuman Global Semua SKB', subtitle: 'Seluruh Formasi Kementerian & Pemda', icon: 'briefcase', tone: 'tkp', desc: 'Gabungan seluruh ringkasan materi SKB di semua bidang formasi Kementerian maupun Pemerintah Daerah.' };
  }
  if (String(grp || '').startsWith('SKB_')) {
    const m = skbMeta(grp);
    return { id: grp, title: `Rangkuman Global SKB ${m.short}`, subtitle: m.name, icon: 'briefcase', tone: 'tkp', desc: `Gabungan lengkap seluruh topik dan rumus inti SKB ${m.name} (${m.desc}).` };
  }
  return null;
}
function rkGlobalTopics(grp) {
  if (grp === 'SKB') return MATERI.filter(t => t.group === 'SKB');
  if (String(grp || '').startsWith('SKB_')) {
    const cat = grp.slice(4);
    return MATERI.filter(t => t.group === 'SKB' && (t.skbCategory === cat || (t.buckets && t.buckets.includes(grp))));
  }
  return MATERI.filter(t => t.group === grp && !t.theme);
}
function rkGlobalStats(grp) {
  const topics = rkGlobalTopics(grp);
  const parts = topics.reduce((sum, t) => sum + referenceLessonSteps(t).length, 0);
  return { topics, count: topics.length, parts };
}
function rkGlobalPanel(activeGroup) {
  const m = rkGlobalMetaFor(activeGroup);
  if (m) {
    const st = rkGlobalStats(m.id);
    if (!st.count) return '';
    return `
      <button type="button" class="rkg-bar-btn ${m.tone}" onclick="App.rangkumanGlobal('${m.id}')" aria-label="Buka ${esc(m.title)}">
        <span class="rkg-bar-ic">${icon(m.icon, 'h-4 w-4')}</span>
        <span class="rkg-bar-txt"><b>${esc(m.title)}</b> · ${st.count} materi (${st.parts} bagian)</span>
        <span class="rkg-bar-cta">Buka →</span>
      </button>`;
  }
  const btns = ['TWK', 'TIU', 'TKP'].map(k => {
    const gm = RK_GLOBAL_META[k], st = rkGlobalStats(k);
    return `
      <button type="button" class="rkg-mini-btn ${gm.tone}" onclick="App.rangkumanGlobal('${k}')" aria-label="Buka rangkuman global ${k}">
        ${icon(gm.icon, 'h-3.5 w-3.5 shrink-0')}
        <span><b>Global ${k}</b> (${st.count})</span>
      </button>`;
  }).join('');
  return `<div class="rkg-compact-row" aria-label="Rangkuman Global SKD">${btns}</div>`;
}

function customQuestions(t) {
  return (t.questions || []).map((q, i) => {
    const c = Object.assign({}, q);
    c.id = c.id || `MATERI-${t.id}-${i + 1}`;
    c.options = c.options || [];
    c.ans = typeof c.ans === 'number' ? c.ans : 0;
    c.scores = c.scores || c.options.map((_, k) => (k === c.ans ? 5 : 0));
    c.category = c.category || t.group;
    if (t.theme) c.materiId ||= t.id;
    c.sub = c.sub || t.title;
    c.trick = c.trick || ''; c.explanation = c.explanation || '';
    return c;
  });
}
function materiTopicFams(t) {
  return new Set((t && t.sections || []).flatMap(s => [].concat(s.fam || [])));
}
const materiByFamily = new Map();
for (const topic of MATERI) {
  for (const fam of materiTopicFams(topic)) {
    if (!materiByFamily.has(fam)) materiByFamily.set(fam, []);
    materiByFamily.get(fam).push(topic);
  }
}
function materiPool(t) {
  const buckets = t.buckets || Object.keys(BANK);
  const fams = materiTopicFams(t);
  const subs = t.subs?.map(sub => sub.toLowerCase());
  const out = [];
  buckets.forEach(b => {
    ordered(b).forEach(q => {
      if (b === 'PSIKOTES_AUDITOR' && q.psiSet) return;
      const byFam = Boolean(q.fam && fams.has(q.fam));
      const label = (q.sub || '').toLowerCase();
      if (byFam || (!t.famOnly && (!subs || subs.some(sub => label.includes(sub))))) out.push(q);
    });
  });
  const reserved = new Set(reservedFinalKeys());
  return customQuestions(t).concat(out).filter(q => {
    if (reserved.has(questions.key(q))) return false;
    const bucket = 'SKD_' + q.category;
    return !SKD_GROUPS[bucket] || kisi2026.isNonKisiTopic(t) || kisi2026.inScope(q, bucket);
  });
}
// Topic drills use exclusive ownership. A base topic can own a general
// label shared with a survey topic. Explicit question families take priority.
let corePracticeByTopic = null;
function materiPracticePool(t) {
  if (!coreLesson(t)) return materiPool(t);
  if (!corePracticeByTopic) {
    const families = new Map(), labels = new Map();
    const tagKey = (group, tag) => group + ':' + String(tag || '').trim().toLowerCase();
    const add = (index, group, tag, id) => {
      const key = tagKey(group, tag);
      if (!index.has(key)) index.set(key, new Set());
      index.get(key).add(id);
    };
    MATERI.filter(coreLesson).forEach(topic => {
      materiTopicFams(topic).forEach(fam => add(families, topic.group, fam, topic.id));
      if (!topic.famOnly) (topic.subs || []).forEach(sub => add(labels, topic.group, sub, topic.id));
    });
    for (const sub of ['Teknologi Informasi dan Komunikasi', 'Teknologi Informasi dan Komunikasi (TIK)']) {
      labels.set(tagKey('TKP', sub), new Set(['tkp-tik-lengkap']));
    }
    corePracticeByTopic = new Map();
    const added = new Set();
    for (const group of ['TWK', 'TIU', 'TKP']) {
      for (const q of activeBank('SKD_' + group)) {
        if (!isAdvancedSkdQuestion(q) || workshopOwners.has(q.id)) continue;
        const byFamily = families.get(tagKey(group, q.fam));
        const byLabel = labels.get(tagKey(group, q.sub));
        const preferred = window.SKD_CORE.priorities[group];
        const direct = window.CPNSBankCuration.topicFor(q);
        const owners = byFamily || (byLabel?.size > 1 ? new Set([...byLabel].filter(id => preferred.includes(id))) : byLabel);
        const id = direct || (owners?.size === 1 ? [...owners][0] : materiForQuestion(q)?.id);
        if (!id) continue;
        const key = questions.key(q);
        if (added.has(key)) continue;
        if (!corePracticeByTopic.has(id)) corePracticeByTopic.set(id, []);
        corePracticeByTopic.get(id).push(q);
        added.add(key);
      }
    }
  }
  const reserved = new Set(reservedFinalKeys());
  return (corePracticeByTopic.get(t.id) || []).filter(q => !reserved.has(questions.key(q)) && !inMeasureBank(q));
}
function materiForQuestion(q) {
  if (!q) return null;
  if (q.nonKisi) return NON_KISI_MATERI.find(t => t.id === q.materiId) || null;
  if (q.materiId) return findTopicById(q.materiId);
  const b = bucketOfId[q.id];
  const topicId = window.CPNSBankCuration.topicFor(q);
  if (topicId) {
    const topic = MATERI.find(m => m.id === topicId && m.group === q.category);
    if (topic) return topic;
  }
  if (q.fam) {
    const byFam = materiByFamily.get(q.fam)?.find(m => !m.buckets || !b || m.buckets.includes(b));
    if (byFam) return byFam;
  }
  if (b === 'SKB_AUDITOR' && kisi2026.skill(q, b) === 'penerapan-metode') {
    return MATERI.find(t => t.id === 'aud-bpkp-metodologi-fraud-v62');
  }
  const mapped = skdStudy.lesson(q);
  if (mapped) return MATERI.find(t => t.id === mapped);
  const sub = (q.sub || '').toLowerCase();
  let t = MATERI.find(m => !m.famOnly && m.subs && m.subs.some(s => sub.includes(s.toLowerCase())) && (!m.buckets || !b || m.buckets.includes(b)));
  if (!t) t = MATERI.find(m => !m.famOnly && !m.subs && m.buckets && b && m.buckets.length === 1 && m.buckets[0] === b);
  return t || null;
}
function materiForQuestionBest(q, bucketHint = '') {
  if (!q) return null;
  if (q.nonKisi) return materiForQuestion(q);
  const owner = workshopOwners.get(q.id);
  const exact = owner ? MATERI.find(t => t.id === owner) : materiForQuestion(q);
  if (exact) return exact;
  const b = bucketOfId[q.id] || bucketHint || '';
  const cat = ['TWK', 'TIU', 'TKP'].includes(q.category) ? q.category : '';
  const cands = MATERI.filter(m => {
    if (cat) return m.group === cat && !m.theme;
    if (b && b.startsWith('SKB_')) return m.group === 'SKB' && m.skbCategory === b.slice(4);
    if (m.buckets && b) return m.buckets.includes(b);
    return false;
  });
  if (!cands.length) return null;
  const qToks = lxTokens((q.sub || '') + ' ' + (q.q || '').slice(0, 140));
  let best = cands[0], bestScore = -1;
  cands.forEach(m => {
    const mToks = lxTokens(m.title + ' ' + (m.summary || '') + ' ' + (m.sections || []).map(s => s.title).join(' '));
    let sc = 0;
    qToks.forEach(w => { if (mToks.has(w)) sc++; });
    if (m.buckets && b && m.buckets.includes(b)) sc += 0.5;
    if (sc > bestScore) { bestScore = sc; best = m; }
  });
  return best;
}
const EBOOK_BY_SKILL = {
  TWK: {
    konsensus: 'ebook-2026-twk-konsensus',
    nasionalisme: 'ebook-2026-twk-nasionalisme',
    'bela-negara': 'ebook-2026-twk-bela-negara',
    integritas: 'ebook-2026-twk-integritas',
    bahasa: 'ebook-2026-twk-bahasa'
  },
  TIU: {
    Verbal: 'ebook-2026-tiu-verbal',
    Numerik: 'ebook-2026-tiu-numerik',
    Figural: 'ebook-2026-tiu-figural'
  },
  TKP: {
    pelayanan: 'ebook-2026-tkp-pelayanan',
    jejaring: 'ebook-2026-tkp-jejaring',
    'sosial-budaya': 'ebook-2026-tkp-sosbud',
    'adaptasi-tik': 'ebook-2026-tkp-tik',
    profesionalisme: 'ebook-2026-tkp-profesional',
    antiradikalisme: 'ebook-2026-tkp-antiradikalisme'
  }
};
function ebookTopicForQuestion(q, bucketHint = '') {
  if (!q) return null;
  if (q.materiId && q.materiId.startsWith('ebook-')) return MATERI.find(m => m.id === q.materiId) || null;
  const cat = ['TWK', 'TIU', 'TKP'].includes(q.category) ? q.category : (bucketHint?.startsWith('SKD_') ? bucketHint.slice(4) : '');
  if (!cat || !EBOOK_BY_SKILL[cat]) return null;
  const key = cat === 'TIU' ? tiuType(q) : kisi2026.skill(q, 'SKD_' + cat);
  const id = key ? EBOOK_BY_SKILL[cat][key] : '';
  return id ? (MATERI.find(m => m.id === id) || null) : null;
}
function ebookCompanionForTopic(t) {
  if (!t || t.planningQuestions) return null;
  if (t.theme === 'E-BOOK') return t;
  const hint = `${t.id} ${t.title} ${(t.subs || []).join(' ')}`;
  if (t.group === 'TWK') {
    const sk = kisi2026.skill({ category: 'TWK', sub: hint, q: hint }, 'SKD_TWK');
    return MATERI.find(m => m.id === EBOOK_BY_SKILL.TWK[sk || 'konsensus']) || null;
  }
  if (t.group === 'TIU') {
    const type = /figural|matriks|serial|analogi gambar/i.test(hint) ? 'Figural'
      : /verbal|silogisme|analitis|induktif|logika/i.test(hint) ? 'Verbal' : 'Numerik';
    return MATERI.find(m => m.id === EBOOK_BY_SKILL.TIU[type]) || null;
  }
  if (t.group === 'TKP') {
    const sk = kisi2026.skill({ category: 'TKP', sub: hint, q: hint }, 'SKD_TKP');
    return MATERI.find(m => m.id === EBOOK_BY_SKILL.TKP[sk || 'profesionalisme']) || null;
  }
  return null;
}
function syncWeakMateriFromExam(r, curExam = exam) {
  if (!curExam || !curExam.qs || !curExam.qs.length) return [];
  const byMat = new Map();
  curExam.qs.forEach((q, i) => {
    const t = materiForQuestionBest(q, curExam.pack?.skbBucket || curExam.pack?.group || '');
    if (!t) return;
    const entry = byMat.get(t.id) || { t, n: 0, scoreSum: 0, maxSum: 0, wrongCount: 0, emptyCount: 0, dkCount: 0, slowCount: 0, missSubs: new Set() };
    const a = curExam.answers[i];
    const dk = !!(curExam.dontKnow && curExam.dontKnow[i]);
    const sc = (a === null || dk) ? 0 : (q.scores[a] || 0);
    const slow = !dk && a !== null && isSlowSkdQuestion(q, curExam.spent[i]);
    const miss = dk || (isGradedQ(q) ? sc < 4 : sc < 5);
    entry.n++;
    entry.scoreSum += sc;
    entry.maxSum += 5;
    if (dk) entry.dkCount++;
    if (a === null && !dk) entry.emptyCount++;
    if (miss) { entry.wrongCount++; if (q.sub) entry.missSubs.add(q.sub); }
    if (slow) { entry.slowCount++; if (q.sub) entry.missSubs.add(q.sub); }
    byMat.set(t.id, entry);
  });
  const now = Date.now(), foundWeak = [];
  let changed = false;
  byMat.forEach(e => {
    const pct = e.maxSum ? Math.round((e.scoreSum / e.maxSum) * 100) : 0;
    if (e.dkCount > 0 || pct < 80 || e.slowCount > 0 || (isScoredTryout(curExam.pack) && e.emptyCount > 0)) {
      const prev = weakMateri[e.t.id];
      const subs = [...new Set([...e.missSubs, ...((prev && prev.subs) || [])])].slice(0, 6);
      weakMateri[e.t.id] = {
        id: e.t.id, title: e.t.title, group: e.t.group, skbCategory: e.t.skbCategory || '',
        pct, wrongCount: e.wrongCount + e.slowCount, dkCount: e.dkCount, subs, at: now, source: curExam.pack?.title || 'Latihan / Try Out'
      };
      foundWeak.push({ t: e.t, pct, wrongCount: e.wrongCount, dkCount: e.dkCount, slowCount: e.slowCount, subs });
      changed = true;
    } else if (e.n >= 2 && pct >= 85 && e.wrongCount === 0 && e.slowCount === 0 && weakMateri[e.t.id]) {
      delete weakMateri[e.t.id];
      window.Auth?.tombstone?.('weak', e.t.id);
      changed = true;
    }
  });
  if (changed) store.set(WEAK_MATERI_KEY, weakMateri);
  return foundWeak.sort((a, b) => (b.dkCount - a.dkCount) || (a.pct - b.pct) || (b.wrongCount - a.wrongCount));
}
function weakMateriList(scope = 'ALL') {
  const byId = new Map();
  Object.values(weakMateri || {}).forEach(w => {
    const t = MATERI.find(m => m.id === w.id);
    if (!t) return;
    byId.set(t.id, { t, id: t.id, title: t.title, group: t.group, skbCategory: t.skbCategory || '', pct: w.pct, wrongCount: w.wrongCount || 1, subs: w.subs || [], at: w.at || 0, source: w.source || 'Evaluasi sebelumnya' });
  });
  const idx = planQIndex();
  reviewIssues('ALL').forEach(iss => {
    const q = idx.get(questions.resolve(iss.id)) || { id: iss.id, sub: iss.sub, category: iss.bucket?.startsWith('SKD_') ? iss.bucket.slice(4) : '' };
    const t = materiForQuestionBest(q, iss.bucket || '');
    if (!t) return;
    const prev = byId.get(t.id);
    if (!prev) {
      byId.set(t.id, {
        t, id: t.id, title: t.title, group: t.group, skbCategory: t.skbCategory || '',
        pct: iss.score ? Math.round((iss.score / 5) * 100) : 0, wrongCount: 1,
        subs: iss.sub ? [iss.sub] : [], at: iss.at || 0, source: 'Riwayat tryout'
      });
    } else {
      prev.wrongCount = Math.max(prev.wrongCount || 1, 1);
      if (iss.sub && !prev.subs.includes(iss.sub) && prev.subs.length < 6) prev.subs.push(iss.sub);
    }
  });
  let list = [...byId.values()];
  if (scope === 'ALL') list = list.filter(x => isMateriVisibleForTarget(x.t));
  else if (scope === 'SKD') list = list.filter(x => x.group !== 'SKB');
  else if (['TWK', 'TIU', 'TKP'].includes(scope)) list = list.filter(x => x.group === scope);
  else if (scope && scope.startsWith('SKB_')) list = list.filter(x => x.group === 'SKB' && x.skbCategory === scope.slice(4));
  return list.sort((a, b) => ((a.pct ?? 60) - (b.pct ?? 60)) || (b.wrongCount - a.wrongCount) || (b.at - a.at));
}
function weakMateriMap() {
  const m = new Map();
  weakMateriList('ALL').forEach(x => m.set(x.id, x));
  return m;
}
function resolveWeakMateri(tId) {
  if (weakMateri[tId]) {
    delete weakMateri[tId];
    store.set(WEAK_MATERI_KEY, weakMateri);
  }
  window.Auth?.tombstone?.('weak', tId);
  const idx = planQIndex();
  let revChanged = false;
  Object.entries(reviews).forEach(([bucket, rec]) => {
    if (!rec || !Array.isArray(rec.issues)) return;
    const keep = [];
    const now = Date.now();
    rec.issues.forEach(iss => {
      const q = idx.get(questions.resolve(iss.id)) || { id: iss.id, sub: iss.sub, category: bucket.startsWith('SKD_') ? bucket.slice(4) : '' };
      const t = materiForQuestionBest(q, bucket);
      if (t && t.id === tId) {
        rec.cleared = rec.cleared || {};
        rec.cleared[reviewConcept(iss)] = now;
        revChanged = true;
      } else keep.push(iss);
    });
    if (keep.length !== rec.issues.length) rec.issues = keep;
  });
  if (revChanged) store.set(REVIEW_KEY, reviews);
}
function clearWeaknessTracking() {
  const now = Date.now();
  window.Auth?.tombstoneMany?.('weak', Object.keys(weakMateri || {}));
  weakMateri = {};
  store.set(WEAK_MATERI_KEY, weakMateri);
  let revTouched = false;
  Object.entries(reviews || {}).forEach(([bucket, rec]) => {
    if (!rec) return;
    const cleared = { ...(rec.cleared || {}) };
    (rec.issues || []).forEach(iss => { cleared[reviewConcept(iss)] = Math.max(cleared[reviewConcept(iss)] || 0, now); });
    reviews[bucket] = { at: Math.max(now, (rec.at || 0) + 1), cleared, issues: [] };
    revTouched = true;
  });
  if (revTouched) store.set(REVIEW_KEY, reviews);
  planEnded = { reset: true, at: now };
  store.set(PLAN_ENDED_KEY, planEnded);
  if (ui.materiGroup === 'WEAK') ui.materiGroup = 'ALL';
  if (ui.materiSkbGroup === 'WEAK') ui.materiSkbGroup = 'ALL';
}
function openKelemahanMateri(scope = 'ALL') {
  const list = weakMateriList(scope);
  const d = planDlg('dlg-weak-materi');
  const rows = list.length ? list.map(w => {
    const t = w.t;
    const badge = t.group === 'SKB' ? `SKB ${t.skbCategory || ''}` : t.group;
    const subTxt = w.subs && w.subs.length ? w.subs.slice(0, 3).map(esc).join(', ') : esc(t.summary || '');
    return `
      <div class="km-weak-item">
        <div class="study-card-header">
          <div class="study-card-copy">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="materi-weak-badge">⚠ ${esc(badge)}${w.pct != null ? ` · ${w.pct}%` : ''}</span>
              <span class="text-[0.68rem] font-semibold text-slate-500">${esc(w.source)}</span>
            </div>
            <div class="mt-1 text-sm font-extrabold text-slate-900">${esc(t.title)}</div>
            ${subTxt ? `<p class="mt-0.5 text-xs text-slate-600 line-clamp-2">Fokus lemah: ${subTxt}</p>` : ''}
          </div>
          <button type="button" class="btn btn-ghost btn-xs text-slate-500" title="Tandai sudah dikuasai" onclick="App.clearWeakMateri('${esc(t.id)}')">✓ Kuasai</button>
        </div>
        <div class="mt-2.5 flex flex-wrap gap-1.5">
          <button type="button" class="btn btn-warning btn-xs font-extrabold text-amber-950" onclick="$('#dlg-weak-materi').close(); App.rangkuman('${esc(t.id)}')">📖 Rangkuman Cepat</button>
          <button type="button" class="btn btn-outline btn-xs" onclick="$('#dlg-weak-materi').close(); App.planStudy('${esc(t.id)}')">🎓 Belajar Materi</button>
          <button type="button" class="btn btn-primary btn-xs" onclick="$('#dlg-weak-materi').close(); App.startMateriPractice('${esc(t.id)}')">⚡ Latih Soal</button>
        </div>
      </div>`;
  }).join('') : '<div class="rkg-empty">Belum ada materi kelemahan tercatat. Selesaikan Tes Diagnostik atau Try Out agar kelemahanmu terpetakan otomatis!</div>';
  d.innerHTML = `
  <div class="modal-box max-w-2xl">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-neutral">⚠ Materi Kelemahan Anda Sebelumnya</h3>
        <p class="mt-0.5 text-xs text-base-content/70">Pelajari cepat rangkuman atau kerjakan ulang soal pada materi yang masih lemah sebelum tenggat tes.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-weak-materi').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    <div class="mt-3 max-h-[55vh] space-y-2.5 overflow-y-auto pr-1">${rows}</div>
    <div class="modal-action flex-wrap justify-between gap-2">
      <div class="flex flex-wrap gap-2">
        ${reviewIssues('ALL').length ? `<button type="button" class="btn btn-primary btn-sm" onclick="$('#dlg-weak-materi').close(); App.startWeakness('ALL')">⚡ Latih Campuran Kelemahan</button>` : ''}
        <button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-weak-materi').close(); App.goWeakMateri()">Buka Kartu Materi Kuning</button>
        ${(list.length || reviewIssues('ALL').length) ? `<button type="button" class="btn btn-ghost btn-sm text-error" onclick="App.clearWeaknessesPrompt()">↺ Reset Kelemahan</button>` : ''}
      </div>
      <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-weak-materi').close()">Tutup</button>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}
function materiLink(t, q) {
  const pattern = !q.nonKisi && skdPatterns.of(q);
  if (pattern) return skdPatternLink(pattern);
  const fallback = '#/materi/' + encodeURIComponent(t.id);
  if ((t.theme || (q.auditorTi || q.auditorCase) && q.materiId === t.id) && Number.isInteger(q.chapter) && t.sections?.[q.chapter]) {
    return fallback + '/subbab-' + q.chapter;
  }
  if (!t.subs && t.group === 'SKB') {
    const tokens = lxTokens(q.sub);
    const best = (t.sections || []).reduce((match, section, i) => {
      const rank = [...lxTokens(section.title)].filter(word => tokens.has(word)).length;
      return rank > match.rank ? { i, rank } : match;
    }, { i: -1, rank: 0 });
    if (best.i >= 0) return fallback + '/subbab-' + best.i;
  }
  return fallback;
}
function materiExamples(t, n = 3) {
  const pool = materiPool(t).filter(q => (q.trick || q.explanation) && (q.q || '').length < 700);
  const bySub = new Set(), picked = [];
  const sh = shuffle(pool, 'ex:' + t.id);
  sh.forEach(q => { if (picked.length < n && !bySub.has(q.sub)) { bySub.add(q.sub); picked.push(q); } });
  sh.forEach(q => { if (picked.length < n && !picked.some(x => questions.key(x) === questions.key(q))) picked.push(q); });
  return picked;
}

/* ---------- state & router ---------- */
const ui = { skdTab: 'SKD_FULL', materiTab: 'SKD', materiGroup: 'ALL', materiSkbGroup: 'ALL', trikFilter: 'ALL', nonKisiTab: 'soal', nonKisiReason: 'ALL' };
let exam = null;         // sesi ujian aktif
let timerHandle = null;

const ROUTES = {
  '': renderHome, hots: renderHots, tryout: renderTryout, skd: renderSkd, skb: renderSkb, materi: renderMateri, planning: renderPlanning, profil: renderProfil, ujian: renderExam, 'non-kisi': renderNonKisi, kelemahan: renderSkdInsights, mapping: renderMapping, statistik: renderProgressStats
};
// Keep historical URLs (including saved exam returnHash values) working.
function progressRouteParts(parts) {
  if (parts[0] === 'progres') {
    if (parts[1] === 'statistik') return ['statistik', parts[2]];
    if (parts[1] === 'peta') return ['mapping', parts[2], parts[3]].filter(x => x != null);
    return ['planning'];
  }
  if (parts[0] === 'profil' && parts[1]) return ['statistik', parts[1] === 'statistik' ? null : parts[1]];
  return parts;
}
const isPlanningRoute = () => progressRouteParts(location.hash.replace(/^#\/?/, '').split('/'))[0] === 'planning';
function route() {
  const parts = progressRouteParts(location.hash.replace(/^#\/?/, '').split('/'));
  // Buka tautan tersimpan dari versi 147 di tab Materi atau Tryout yang sesuai.
  if (parts[0] === 'belajar') {
    ui.materiGroup = Object.hasOwn(skdStudy.syllabus, parts[1]) ? parts[1] : 'ALL';
    parts.splice(0, 2, 'materi', 'skd');
  }
  if (parts[0] === 'skd' && Object.hasOwn(SKD_GROUPS, 'SKD_' + parts[1])) ui.skdTab = 'SKD_' + parts[1];
  const view = ROUTES[parts[0]] ? parts[0] : '';
  if (view !== 'ujian' && exam?.strict && !exam.finished && !timedMeasurement(exam.pack) && exam.remaining != null) {
    exam.pauseUsed = true;
    saveExamDraft();
  }
  if (view !== 'planning') pendingPlanDay = 0;
  if (view && $('#dlg-home-actions')?.open) $('#dlg-home-actions').close();
  if ($('#dlg-materi-search')?.open) $('#dlg-materi-search').close();
  if (view !== 'ujian') { const d = $('#dlg-nums'); if (d && d.open) d.close(); }
  document.documentElement.classList.toggle('in-exam', view === 'ujian');
  if (view === 'materi') {
    const sub = parts[1] ? decodeURIComponent(parts[1]) : null;
    if (sub === 'twk-uud-lengkap' && parts[2] === 'pasal') {
      renderUudReference(parts[3]?.toUpperCase());
      window.scrollTo(0, 0);
      return;
    }
    const canonical = /^topik-(TWK|TIU|TKP)-([a-z-]+)$/.exec(sub || '');
    if (canonical) {
      const patternId = /^pola-([a-z0-9-]+)$/.exec(parts[2] || '')?.[1];
      const format = /^bentuk-([a-z]+)$/.exec(parts[3] || '')?.[1];
      renderSkdCanonicalTopic(canonical[1], canonical[2], patternId, format);
      window.scrollTo(0, 0);
      return;
    }
    if (RETIRED_SKD_TOPICS.has(sub)) {
      location.replace('#/materi/' + RETIRED_SKD_TOPICS.get(sub));
      return;
    }
    if (sub === 'skd' || Object.hasOwn(MATERI_THEME_ROUTES, sub)) {
      ui.materiTab = 'SKD';
      if (Object.hasOwn(MATERI_THEME_ROUTES, sub)) ui.materiGroup = MATERI_THEME_ROUTES[sub];
      else if (materiThemeRoute(ui.materiGroup)) ui.materiGroup = 'ALL';
      renderMateri(null);
    } else if (sub === 'skb') {
      ui.materiTab = 'SKB';
      renderMateri(null);
    } else {
      const chapter = /^subbab-(\d+)$/.exec(parts[2] || '');
      const patternId = /^pola-([a-z0-9-]+)$/.exec(parts[2] || '')?.[1];
      const mappedPattern = patternId && skdPatterns.get(patternId);
      if (mappedPattern && mappedPattern.topicId === sub) {
        renderSkdCanonicalTopic(mappedPattern.cat, mappedPattern.skill, patternId);
        window.scrollTo(0, 0);
        return;
      }
      renderMateri(sub, patternId);
      if (patternId && document.getElementById('materi-pola-' + patternId)) {
        document.getElementById('materi-pola-' + patternId).scrollIntoView({ block: 'center' });
        return;
      }
      if (chapter && sub) rkOpen(sub, Number(chapter[1]));
      else if (sub && !lesson && !rk) {
        const ld = loadLessonDraft();
        if (ld && ld.id === sub && ld.open) lessonOpen(ld.id, ld.i, { resumeDraft: true });
        else {
          const rkd = loadRkDraft();
          if (rkd && rkd.mode === 'topic' && rkd.key === sub && rkd.open) rkOpen(rkd.key, rkd.ch);
        }
      }
    }
    window.scrollTo(0, 0);
    return;
  }
  ROUTES[view](parts[1] ? decodeURIComponent(parts[1]) : null, parts[2] ? decodeURIComponent(parts[2]) : undefined);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
const go = h => { if (location.hash === h) route(); else location.hash = h; };

/* ---------- kerangka halaman ---------- */
const NAV_MAIN = [['', 'Beranda', 'home'], ['materi', 'Materi', 'book'], ['tryout', 'Tryout', 'clipboard'], ['progres', 'Progres', 'chart']];
const PROFIL_LINK = ['profil', 'Profil', 'user'];
const NAV_ALL = NAV_MAIN.concat([PROFIL_LINK]);
const PROGRESS_VIEWS = ['planning', 'mapping', 'kelemahan', 'statistik'];
const isNavOn = (active, item) => active === item || (item === 'materi' && active === 'non-kisi') || (item === 'tryout' && ['skd', 'skb', 'hots'].includes(active))
  || (item === 'progres' && PROGRESS_VIEWS.includes(active));
function progressTabs(active) {
  const selected = ['mapping', 'kelemahan'].includes(active) ? 'mapping' : active;
  return `<header class="progress-hub-head">
    <h1>Progres belajar</h1>
    <nav class="progress-hub-tabs" aria-label="Bagian progres belajar">
      ${[['planning', 'Hari ini', '#/progres'], ['mapping', 'Peta belajar', '#/progres/peta/SKD'], ['statistik', 'Statistik', '#/progres/statistik']].map(([key, label, href]) =>
        `<a href="${href}"${selected === key ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
  </header>`;
}

function navbar(active) {
  const brand = `<a href="#/" class="ui-brand" aria-label="GOCPNS Beranda">
    <img src="icons/icon-192.png?v=93" width="34" height="34" alt="">
    <span>GOCPNS</span>
  </a>`;
  const themeLabel = themeMode === 'dark' ? 'Mode terang' : 'Mode gelap';
  const themeIcon = themeMode === 'dark' ? 'sun' : 'moon';
  const nav = NAV_ALL.map(([h, label, ic]) => {
    const on = isNavOn(active, h);
    return `<a href="#/${h}" ${on ? 'aria-current="page"' : ''}>${icon(ic, 'h-5 w-5')} ${label}</a>`;
  }).join('');
  return `
    <aside class="ui-sidebar">
      ${brand}
      <nav aria-label="Menu utama desktop">
        <button type="button" onclick="App.openMateriSearch()" aria-haspopup="dialog">${icon('search')} Cari materi</button>
        ${nav}
      </nav>
      <div class="ui-nav-tools">
        <button type="button" id="btn-theme" onclick="App.toggleTheme()">${icon(themeIcon, 'h-5 w-5')} ${themeLabel}</button>
        <button type="button" onclick="CPNSNotif.open()">${icon('bell', 'h-5 w-5')} Pengingat</button>
      </div>
    </aside>
    <header class="mrow ui-mobile-top">
      ${brand}
      <div class="ui-header-actions">
        <button type="button" class="ui-icon-button" onclick="App.openMateriSearch()" aria-label="Cari materi" aria-haspopup="dialog">${icon('search')}</button>
        <button type="button" class="mburger ui-icon-button" onclick="App.toggleHMenu(event)" aria-label="Menu" aria-expanded="false" aria-controls="hmenu">${icon('menu')}</button>
      </div>
      <div id="hmenu" class="hmenu" hidden>
        <button type="button" onclick="App.hmenu('notif')">${icon('bell', 'h-5 w-5')}<span>Pengingat</span></button>
        <button type="button" onclick="App.hmenu('theme')">${icon(themeIcon, 'h-5 w-5')}<span>${themeLabel}</span></button>
      </div>
    </header>`;
}
/* navigasi bawah ala aplikasi (hanya tampil di layar kecil): Beranda · Materi · Tryout · Progres · Profil */
function bottomNav(active) {
  const b = activeSkbBucket();
  return `<nav class="bnav" aria-label="Menu utama">${NAV_ALL.map(([h, t, ic]) => {
    const on = isNavOn(active, h);
    const dot = h === 'profil' ? `<i class="bnav-dot ${b ? 'ok' : 'warn'}" aria-hidden="true"></i>` : '';
    return `<a href="#/${h}" class="border-2 ${on ? 'on border-primary/30 !bg-sky-50' : 'border-transparent'}" ${on ? 'aria-current="page"' : ''}><span class="bnav-icon relative">${icon(ic, on ? 'h-6 w-6' : 'h-5 w-5')}${dot}</span><span class="bnav-label ${on ? 'font-extrabold' : ''}">${t}</span></a>`;
  }).join('')}</nav>`;
}
function shell(active, inner) {
  $('#app').innerHTML = `
    <div class="ui-frame">
      ${navbar(active)}
      <div class="ui-content">
        <main class="page-main ui-page">${PROGRESS_VIEWS.includes(active) ? progressTabs(active) : ''}${inner}</main>
        <footer class="page-foot ui-footer">Simulasi belajar mandiri. Cek aturan ujian di sumber resmi.</footer>
      </div>
      ${bottomNav(active)}
    </div>`;
}
function breadcrumb(items) {
  return `<div class="breadcrumbs hidden sm:block pt-3 text-sm sm:pt-5"><ul>${items.map(([h, t]) =>
    h ? `<li><a href="${h}">${t}</a></li>` : `<li class="font-semibold text-slate-800">${t}</li>`).join('')}</ul></div>`;
}
function pageHead(title, sub, extra = '') {
  return `<div class="study-page-head">
    <div><h1>${title}</h1>
    ${sub ? `<p>${sub}</p>` : ''}</div>${extra}</div>`;
}

/* ---------- BERANDA ---------- */
function homeHafalanCard() {
  const sum = rkSavedSummary();
  const n = sum.saved.length;
  const g = sum.byGroup;
  const lastHtml = sum.last
    ? `<b>Terakhir ditandai ${esc(rkFormatAgo(sum.last.at))}:</b> <span class="font-bold">[${esc(sum.last.group)}]</span> ${esc(sum.last.topic)} → "${esc(sum.last.stepTitle)}"`
    : 'Belum ada materi yang ditandai hafal. Tandai sub-bab yang sudah dikuasai agar besok langsung ingat hafalan kemarin.';
  return `
    <section id="home-hafalan" class="rk-home-box" aria-label="Catatan Tandai Hafal">
      <div class="rk-home-top">
        <div class="rk-home-title"><span>✓</span> <span>Tandai Hafal &amp; Ingat Hafalan Kemarin</span></div>
        <span class="rk-home-badge">${n}/${sum.totalAll} hafal</span>
      </div>
      <div class="rk-home-last">${lastHtml}</div>
      <div class="rk-home-meta">TWK ${g.TWK.read}/${g.TWK.total} · TIU ${g.TIU.read}/${g.TIU.total} · TKP ${g.TKP.read}/${g.TKP.total}${g.SKB.total ? ` · SKB ${g.SKB.read}/${g.SKB.total}` : ''}</div>
      <button type="button" class="rk-home-btn" onclick="App.openHafalan()">📌 Lihat &amp; Tandai Hafalan (${n})</button>
      <div class="rk-home-ggrid" aria-label="Buka Rangkuman Global TWK TIU TKP">
        <button type="button" class="rk-home-gbtn" onclick="App.rangkumanGlobal('TWK')">Global TWK (${g.TWK.read}/${g.TWK.total})</button>
        <button type="button" class="rk-home-gbtn" onclick="App.rangkumanGlobal('TIU')">Global TIU (${g.TIU.read}/${g.TIU.total})</button>
        <button type="button" class="rk-home-gbtn" onclick="App.rangkumanGlobal('TKP')">Global TKP (${g.TKP.read}/${g.TKP.total})</button>
      </div>
    </section>`;
}

function resumeCard({ cls, tone, glyph, label, title, description, actions }) {
  return `
    <div class="study-resume ${cls}" data-tone="${tone}">
      <div class="study-resume-content">
        <span class="study-resume-icon">${icon(glyph)}</span>
        <div class="study-resume-copy">
          <span class="study-resume-label">${escText(label)}</span>
          <strong>${escText(title)}</strong>
          ${description ? `<p>${escText(description)}</p>` : ''}
        </div>
      </div>
      <div class="study-resume-actions">${actions}</div>
    </div>`;
}

function examResumeCard(s, cls = '', grouped = false) {
  const pct = s.total ? Math.round((s.handled / s.total) * 100) : 0;
  const parts = [`${s.handled} dari ${s.total} soal ditangani`];
  if (s.dk) parts.push(`${s.dk} tidak tahu`);
  if (s.remaining != null) parts.push(`sisa ${fmtClock(s.remaining)}`);
  else if (s.elapsed) parts.push(`waktu ${fmtClock(s.elapsed)}`);
  const key = escText(s.pack.key);
  return resumeCard({
    cls,
    tone: 'exam', glyph: 'clock', label: grouped ? `Progres ${pct}%` : `Sesi belum selesai · ${pct}%`, title: s.pack.title,
    description: parts.join(' · '),
    actions: `<button type="button" class="study-resume-primary" data-pack-key="${key}" onclick="App.resumeExamDraft(this.dataset.packKey)">${icon('play', 'h-4 w-4')} Lanjutkan</button>
      ${s.pack.auditorMeasure ? '' : `<button type="button" data-pack-key="${key}" onclick="App.discardExamDraftPrompt(this.dataset.packKey)">Buang</button>`}`
  });
}

function renderExamResumeCard(filterFn = null, cls = 'mb-4', limit = Infinity) {
  const list = activeExamSummaries(filterFn).slice(0, limit);
  return list.map((s, idx) => examResumeCard(s, idx === list.length - 1 ? cls : 'mb-2.5')).join('');
}

function renderTryoutSessions() {
  const sessions = activeExamSummaries();
  if (!sessions.length) return '';
  // Pertahankan daftar terbuka setelah satu sesi dibuang.
  const open = $('#tryout-sessions')?.open ? ' open' : '';
  return `
    <details id="tryout-sessions" class="ui-tryout-sessions"${open}>
      <summary>
        <span class="ui-tryout-sessions-icon" aria-hidden="true">${icon('clock', 'h-5 w-5')}</span>
        <span class="ui-tryout-sessions-title">Sesi belum selesai</span>
        <span class="ui-tryout-sessions-count">${fmtNum(sessions.length)} sesi</span>
        <span class="ui-tryout-sessions-caret" aria-hidden="true"></span>
      </summary>
      <ul class="ui-tryout-sessions-list">${sessions.map(s => `<li>${examResumeCard(s, '', true)}</li>`).join('')}</ul>
    </details>`;
}

function renderRkResumeCard(cls = 'mb-3') {
  const rkd = loadRkDraft();
  if (!rkd || !rkd.at) return '';
  const title = rkd.mode === 'topic' ? MATERI.find(t => t.id === rkd.key)?.title : `Rangkuman Global ${rkd.key}`;
  if (!title) return '';
  return resumeCard({
    cls, tone: 'summary', glyph: 'book', label: 'Terakhir dibaca', title,
    actions: `<button type="button" class="study-resume-primary" onclick="App.resumeRkDraft()">Buka lagi</button>
      <button type="button" onclick="App.discardRkDraft()" aria-label="Tutup pengingat">${icon('x', 'h-4 w-4')}</button>`
  });
}

function renderLessonResumeCard(topicId = null, cls = 'mb-4') {
  const lr = activeLessonResume(topicId);
  if (!lr) return topicId ? '' : renderRkResumeCard(cls);
  const step = `Langkah ${lr.i + 1}/${lr.totalSteps}: ${lr.step.title}`;
  return resumeCard({
    cls, tone: 'lesson', glyph: 'book', label: 'Materi belum selesai', title: lr.t.title,
    description: lr.phase === 'quiz' ? `${step} · kuis ${lr.solved}/${Math.max(1, lr.total)}` : step,
    actions: `<button type="button" class="study-resume-primary" onclick="App.resumeLessonDraft()">${icon('play', 'h-4 w-4')} Lanjutkan</button>
      <button type="button" onclick="App.discardLessonDraft()" aria-label="Tutup pengingat">${icon('x', 'h-4 w-4')}</button>`
  });
}
function homeRecentItems() {
  const items = activeExamSummaries().map(s => ({
    type: 'Latihan', icon: 'clipboard', key: s.pack.key, at: s.savedAt, title: s.pack.title,
    detail: `${s.handled}/${s.total} soal`, resume: 'App.resumeExamDraft(this.dataset.key)',
    remove: s.pack.auditorMeasure ? '' : 'App.discardExamDraftPrompt(this.dataset.key)', removeLabel: 'Buang sesi'
  }));
  items.push(...unfinishedMateriList().map(({ t, at, p }) => ({
    type: 'Materi', icon: 'book', key: t.id, at, title: t.title,
    detail: `${p.done}/${p.total} langkah`, resume: 'App.resumeMateriTopic(this.dataset.key)',
    remove: 'App.dismissUnfinishedMateri(this.dataset.key)', removeLabel: 'Sembunyikan materi'
  })));
  const draft = loadRkDraft();
  if (draft?.at) {
    items.push({
      type: 'Rangkuman', icon: 'bookmark', at: draft.at, key: draft.key,
      title: draft.mode === 'topic' ? MATERI.find(t => t.id === draft.key)?.title : `Rangkuman Global ${draft.key}`,
      resume: 'App.resumeRkDraft()', remove: 'App.discardRkDraft()', removeLabel: 'Sembunyikan rangkuman'
    });
  }
  return items.sort((a, b) => b.at - a.at);
}

function homeStudyLinks(topics) {
  const icons = { TWK: 'flag', TIU: 'puzzle', TKP: 'bulb', SKB: 'briefcase' };
  return Object.keys(icons).map(group => {
    const relevant = topics.filter(({ t }) => t.group === group);
    if (!relevant.length) return '';
    const next = relevant.filter(({ progress }) => progress.pct < 100).sort((a, b) => b.at - a.at)[0];
    const href = next ? '#/materi/' + next.t.id : '#/materi/' + (group === 'SKB' ? 'skb' : 'skd');
    return `<a href="${esc(href)}" class="home-study-link" aria-label="Lanjut materi ${group}">
      ${icon(icons[group], 'h-4 w-4')}<b>${group}</b>
      <span>${relevant.filter(({ progress }) => progress.pct === 100).length}/${relevant.length}</span>
    </a>`;
  }).join('');
}

const MATERI_FAVORITES_KEY = 'cpns_materi_favorites_v1';
let materiFavorites = store.get(MATERI_FAVORITES_KEY, {}) || {};

function materiFavoriteButton(topic) {
  return `<button type="button" class="study-topic-favorite" data-materi-favorite="${escText(topic.id)}"
    aria-label="Favorit: ${escText(topic.title)}" title="Favorit"
    aria-pressed="${materiFavorites[topic.id]?.on === true}" onclick="App.toggleMateriFavorite(this)">${icon('star')}</button>`;
}

function toggleMateriFavorite(button) {
  const id = button.dataset.materiFavorite;
  if (!MATERI.some(t => t.id === id) && ![...skdCanonicalCatalog(), ...skdCanonicalExtras()].some(t => t.id === id)) return;
  const current = store.get(MATERI_FAVORITES_KEY, materiFavorites) || {};
  const on = !current[id]?.on;
  materiFavorites = { ...current, [id]: { on, at: Date.now() } };
  store.set(MATERI_FAVORITES_KEY, materiFavorites);
  document.querySelectorAll('[data-materi-favorite]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(materiFavorites[btn.dataset.materiFavorite]?.on === true));
  });
  const panel = button.closest('#dlg-home-actions[data-panel="favorites"]');
  if (panel?.open) {
    const index = Array.from(panel.querySelectorAll('[data-materi-favorite]')).indexOf(button);
    paintHomePanel('favorites', []);
    const remaining = panel.querySelectorAll('[data-materi-favorite]');
    remaining[Math.min(index, remaining.length - 1)]?.focus({ preventScroll: true });
  }
  toast(on ? 'Materi ditambahkan ke Favorit.' : 'Materi dihapus dari Favorit.');
}

function materiShortcut(topic, subtitle = '') {
  const glyph = { TWK: 'flag', TIU: 'puzzle', TKP: 'bulb', SKB: 'briefcase' }[topic.group] || 'book';
  const group = topic.skbCategory ? `SKB · ${skbMeta('SKB_' + topic.skbCategory).short}` : topic.group;
  return `<li class="home-recent-row">
    <a class="home-recent-open" href="${topic.href || '#/materi/' + encodeURIComponent(topic.id)}" onclick="this.closest('dialog').close()">
      <span class="ui-topic-icon">${icon(glyph)}</span>
      <span class="home-recent-text"><small>${escText(group)}</small><strong>${esc(topic.title)}</strong>
        ${subtitle ? `<span class="materi-search-match">${esc(subtitle)}</span>` : ''}
      </span>
    </a>
    ${topic.patternLink ? '' : materiFavoriteButton(topic)}
  </li>`;
}

const materiSearchText = value => ' ' + String(value ?? '')
  .normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '')
  .replace(/<[^>]*>|&[a-z#0-9]+;/gi, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
const hasSearchTerm = (text, term) => text.includes(/^\d+$/.test(term) ? ` ${term} ` : term);
let materiSearchIndex;
function searchMateri(query) {
  const phrase = materiSearchText(query).trim();
  if (phrase.length < 2) return [];
  const terms = [...new Set(phrase.split(' '))];
  materiSearchIndex ||= MATERI.map(topic => ({
    topic,
    title: materiSearchText(topic.title),
    subject: materiSearchText([topic.theme, topic.group, topic.skbCategory, topic.title, topic.summary, topic.subs, topic.subPatterns].flat().join(' ')),
    chapters: referenceLessonSteps(topic).map(step => ({
      label: MateriVisual.clean(step.title),
      title: materiSearchText(step.title),
      text: materiSearchText([step.title, step.html, ...(step.tips || [])].join(' '))
    }))
  }));
  return materiSearchIndex.flatMap(({ topic, title, subject, chapters }) => {
    const subjectMatches = terms.every(term => hasSearchTerm(subject, term));
    const titleMatches = terms.filter(term => hasSearchTerm(title, term)).length;
    let related = '', best = 0;
    for (const chapter of chapters) {
      const textMatches = terms.filter(term => hasSearchTerm(chapter.text, term));
      if (!textMatches.length || !terms.every(term => hasSearchTerm(subject, term) || textMatches.includes(term))) continue;
      const headingMatches = terms.filter(term => hasSearchTerm(chapter.title, term)).length;
      const score = textMatches.length + headingMatches * 3 + (chapter.text.includes(' ' + phrase + ' ') ? 2 : 0);
      if (score > best) { best = score; related = chapter.label; }
    }
    if (!subjectMatches && !best) return [];
    const score = titleMatches * 8 + (title.includes(' ' + phrase + ' ') ? 12 : 0) + (subjectMatches ? 5 : 0) + best;
    return [{ topic, related: titleMatches === terms.length ? '' : related, score }];
  }).sort((a, b) => b.score - a.score);
}

function searchCanonicalMateri(query) {
  const term = materiSearchText(query).trim();
  if (term.length < 2) return [];
  const words = term.split(' ');
  const matches = text => words.every(w => hasSearchTerm(materiSearchText(text), w));
  const hits = searchMateri(query);
  const sourceHits = new Map(hits.map(hit => [hit.topic.id, hit.score]));
  const sources = skdCanonicalSources();
  const out = hits.filter(hit => hit.topic.group === 'SKB');
  for (const t of skdCanonicalCatalog()) {
    const direct = matches(t.title);
    const related = Math.max(0, ...[...(sources.topics.get(t.cat + ':' + t.skill) || [])].map(id => sourceHits.get(id) || 0));
    if (direct || related) out.push({ topic: t, related: t.patterns.length + ' pola', score: direct ? 100 : related });
    for (const p of t.patterns) {
      const variant = p.variants.find(v => matches(v.title));
      if (!matches(p.title) && !variant) continue;
      out.push({ topic: { id: p.id, title: p.title, group: t.cat, href: skdPatternLink(variant || p), patternLink: true },
        related: t.title, score: direct ? 90 : 110 });
    }
  }
  for (const t of skdCanonicalExtras()) {
    const collectionMatch = /akurat|ebook|e book|pola tiu|trik|tambahan/.test(term);
    const score = Math.max(0, ...hits.filter(h => h.topic.group === t.cat && h.topic.theme).map(h => h.score));
    if (matches(t.title) || collectionMatch && score) out.push({ topic: t, related: 'Koleksi pengayaan', score: 120 });
  }
  return out.sort((a,b) => b.score - a.score);
}

function openMateriSearch() {
  const menu = $('#hmenu');
  if (menu) menu.hidden = true;
  $('.mburger')?.setAttribute('aria-expanded', 'false');
  const dialog = planDlg('dlg-materi-search');
  dialog.setAttribute('aria-labelledby', 'materi-search-title');
  dialog.innerHTML = `
    <div class="modal-box home-panel-box materi-search-box">
      <header><h2 id="materi-search-title">Cari materi</h2>
        <button type="button" class="home-panel-close" aria-label="Tutup pencarian" onclick="this.closest('dialog').close()">${icon('x')}</button>
      </header>
      <label class="materi-search-input">
        ${icon('search')}<span class="sr-only">Kata kunci materi</span>
        <input type="search" maxlength="100" autocomplete="off" placeholder="Mis. Pasal 33 atau deret angka" autofocus>
      </label>
      <p class="materi-search-status" role="status" aria-live="polite"></p>
      <ul class="home-recent-list materi-search-results"></ul>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup pencarian">Tutup</button></form>`;
  const input = $('input', dialog);
  const results = $('.materi-search-results', dialog);
  const status = $('.materi-search-status', dialog);
  input.addEventListener('input', () => {
    const query = input.value.trim();
    const matches = searchCanonicalMateri(query);
    const shown = matches.slice(0, 20);
    status.textContent = query.length < 2 ? ''
      : !matches.length ? 'Materi tidak ditemukan. Coba kata kunci lain.'
        : matches.length > shown.length ? `${shown.length} dari ${matches.length} materi` : `${matches.length} materi ditemukan`;
    results.innerHTML = shown.map(({ topic, related }) => materiShortcut(topic, related)).join('');
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) results.querySelector('a')?.click();
  });
  if (!dialog.open) dialog.showModal();
  input.focus();
}

function paintHomePanel(panel, entries) {
  const dialog = $('#dlg-home-actions');
  const recent = panel === 'recent';
  const summary = panel === 'summary';
  const favorites = panel === 'favorites';
  const title = { recent: 'Terakhir dibuka', summary: 'Rangkuman', favorites: 'Materi favorit' }[panel] || 'Alat belajar';
  let content;
  if (recent) {
    content = entries.length ? `<ul class="home-recent-list">${entries.map(item => `
      <li class="home-recent-row">
        <button type="button" class="home-recent-open" data-key="${esc(item.key)}" onclick="this.closest('dialog').close(); ${item.resume}">
          <span class="ui-topic-icon">${icon(item.icon, 'h-5 w-5')}</span>
          <span class="home-recent-text"><small>${item.type}${item.detail ? ' · ' + esc(item.detail) : ''}</small><strong>${esc(item.title)}</strong></span>
          <span class="home-recent-chevron" aria-hidden="true">›</span>
        </button>
        <button type="button" class="home-recent-remove" data-key="${esc(item.key)}" onclick="${item.remove}"
          aria-label="${esc(item.removeLabel + ': ' + item.title)}" title="${item.removeLabel}">${icon(item.type === 'Latihan' ? 'trash' : 'x', 'h-4 w-4')}</button>
      </li>`).join('')}</ul>` : '<p class="home-panel-empty">Materi, sesi latihan, dan rangkuman yang bisa dilanjutkan akan muncul di sini.</p>';
  } else if (favorites) {
    const list = [...skdCanonicalCatalog(), ...skdCanonicalExtras(), ...MATERI].filter(t => materiFavorites[t.id]?.on)
      .sort((a, b) => materiFavorites[b.id].at - materiFavorites[a.id].at);
    content = list.length ? `<ul class="home-recent-list">${list.map(t => materiShortcut(t)).join('')}</ul>`
      : '<p class="home-panel-empty">Ketuk bintang pada kartu materi untuk menyimpannya di sini.</p>';
  } else if (summary) {
    const groups = ['TWK', 'TIU', 'TKP', activeSkbBucket() || 'SKB'];
    const buttons = groups.map(group => {
      const meta = rkGlobalMetaFor(group);
      const count = rkGlobalTopics(group).length;
      if (!count) return '';
      const label = group.startsWith('SKB_') ? `SKB · ${skbMeta(group).short}` : group;
      return `<button type="button" data-group="${esc(group)}" onclick="this.closest('dialog').close(); App.rangkumanGlobal(this.dataset.group)">
        ${icon(meta.icon, 'h-5 w-5')}<span><strong>${esc(label)}</strong><small>${count} topik</small></span>
      </button>`;
    }).join('');
    content = `<section class="home-summary" aria-labelledby="home-summary-global">
      <h3 id="home-summary-global">Rangkuman Global</h3>
      <div class="home-tools-grid">${buttons}</div>
    </section>
    <section class="home-summary" aria-labelledby="home-summary-guide">
      <h3 id="home-summary-guide">Panduan cepat SKD</h3>
      ${renderPanduanSkd()}
    </section>`;
  } else {
    const target = activeSkbBucket();
    const tools = [
      ['puzzle', 'Flashcard', "App.openFlashcards('UNREAD')"],
      ['bookmark', 'Hafalan', 'App.openHafalan()'],
      ['mic', 'Non-CAT', `App.openNonCat('wawancara', '${target}')`],
      ['sliders', 'Skor 40:60', 'App.openCalc()'],
      ['printer', 'Diktat & PDF', 'App.openReport()']
    ];
    content = `<div class="home-tools-grid">${tools.map(([ic, label, action]) => `
      <button type="button" onclick="this.closest('dialog').close(); ${action}">${icon(ic, 'h-5 w-5')} ${esc(label)}</button>`).join('')}</div>`;
  }
  const refreshing = (recent || favorites) && dialog.open;
  const scrollTop = refreshing ? dialog.querySelector('.modal-box')?.scrollTop || 0 : 0;
  dialog.dataset.panel = panel;
  dialog.innerHTML = `<div class="modal-box home-panel-box">
    <header><h2 id="home-panel-title">${title}</h2>
      <button type="button" class="home-panel-close" autofocus aria-label="Tutup" onclick="this.closest('dialog').close()">${icon('x', 'h-5 w-5')}</button>
    </header>
    ${content}
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup panel">Tutup</button></form>`;
  if (refreshing) {
    dialog.querySelector('.home-panel-close').focus({ preventScroll: true });
    dialog.querySelector('.modal-box').scrollTop = scrollTop;
  }
}

function bindHomeStudyCarousel() {
  const carousel = $('#home-study-carousel');
  if (!carousel) return;
  const track = $('.home-carousel-track', carousel);
  const slides = [...track.children];
  const dots = [...carousel.querySelectorAll('[data-home-slide]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hover = window.matchMedia('(hover: hover)');
  let timer, active = 0, touching = false;
  const count = slides.length;
  const show = index => track.scrollTo({
    left: ((index + count) % count) * track.clientWidth,
    behavior: reduced.matches ? 'instant' : 'smooth'
  });
  const sync = () => {
    const index = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
    if (index === active) return;
    active = index;
    slides.forEach((slide, i) => { slide.inert = i !== active; });
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
  };
  const schedule = () => {
    clearTimeout(timer);
    if (reduced.matches || !carousel.isConnected) return;
    timer = setTimeout(() => {
      if (reduced.matches || !carousel.isConnected) return;
      const bounds = carousel.getBoundingClientRect();
      if (!document.hidden && bounds.bottom > 0 && bounds.top < window.innerHeight &&
          !touching && !(hover.matches && track.matches(':hover')) &&
          !track.contains(document.activeElement) && !$('dialog[open], [role="dialog"][aria-modal="true"]:not(dialog):not([hidden])')) show(active + 1);
      schedule();
    }, 2000);
  };
  const navigate = index => { show(index); schedule(); };
  dots.forEach((dot, index) => dot.addEventListener('click', () => navigate(index)));
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    navigate(active + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  track.addEventListener('scroll', sync, { passive: true });
  track.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  const endTouch = () => { touching = false; schedule(); };
  track.addEventListener('touchend', endTouch, { passive: true });
  track.addEventListener('touchcancel', endTouch, { passive: true });
  schedule();
}

function renderHome() {
  const preferred = targetPreference();
  const target = activeSkbBucket();
  const topics = MATERI.filter(t => !t.theme && isMateriVisibleForTarget(t) && (t.group !== 'SKB' || target))
    .map(t => ({ t, progress: lessonProgress(t), at: lessonEntry(t)?.at || lessonStore[t.id]?.at || 0 }));
  const done = topics.filter(({ progress }) => progress.total && progress.pct === 100).length;
  const entries = homeRecentItems();
  const shortcuts = [
    { label: 'Materi', ic: 'book', tone: 'leaf', href: '#/materi' },
    { label: 'Tryout', ic: 'clipboard', tone: 'clay', href: '#/tryout' },
    { label: 'Progres', ic: 'chart', tone: 'sky', href: '#/progres' },
    { label: 'Alat belajar', ic: 'grid', tone: 'sage', action: "App.openHomePanel('tools')", panel: true }
  ];
  const saved = rkSavedSummary().saved.length;
  shell('', `
    <div class="ui-home">
      <header class="ui-home-head">
        <h1>${preferred.name ? `Halo, ${esc(preferred.name)}` : 'Yok, Semangat Belajar!'}</h1>
        <a class="ui-muted-link" href="#/profil">${icon('flag', 'h-4 w-4')} ${target ? esc(preferred.role || skbMeta(target).name) : 'Pilih formasi'}</a>
      </header>
      <section id="home-study-carousel" class="home-carousel" aria-label="Target dan fokus belajar">
        <div class="home-carousel-track" id="home-carousel-track" tabindex="0" aria-label="Geser kiri atau kanan untuk berpindah kartu">
          ${homeSkdTargetHTML()}
          ${dailyFocusHTML()}
        </div>
        <div class="home-carousel-controls" role="group" aria-label="Pilih kartu beranda">
          <button type="button" data-home-slide aria-label="Target SKD" aria-current="true" aria-controls="home-carousel-track"><span></span></button>
          <button type="button" data-home-slide aria-label="Fokus Hari Ini" aria-current="false" aria-controls="home-carousel-track"><span></span></button>
        </div>
      </section>
      <nav class="home-launcher" aria-label="Pintasan beranda">
        ${shortcuts.map(({ label, ic, href, action, tone, panel, count }) => {
    const tag = href ? 'a' : 'button';
    return `<${tag} class="home-launcher-item" ${href ? `href="${href}"` : `type="button" onclick="${action}"`}
            ${panel ? 'aria-haspopup="dialog" aria-controls="dlg-home-actions"' : ''} ${count ? `aria-label="${label}, ${count} item"` : ''}>
            <span class="home-launcher-icon" data-tone="${tone}">${icon(ic, 'h-6 w-6')}
              ${count ? `<small class="home-launcher-count" aria-hidden="true">${count > 99 ? '99+' : count}</small>` : ''}
            </span>
            <span>${label}</span>
          </${tag}>`;
  }).join('')}
      </nav>
      <section class="home-continue" aria-labelledby="home-continue-title">
        <div class="home-continue-head"><h2 id="home-continue-title">Lanjut belajar</h2>
          <button type="button" class="link link-primary" onclick="App.openHomePanel('recent')" aria-haspopup="dialog">Terakhir dibuka${entries.length ? ' (' + entries.length + ')' : ''}</button></div>
        <div>
          ${homeStudyLinks(topics)}
          <button type="button" class="home-study-link" onclick="App.openHomePanel('favorites')" aria-haspopup="dialog" aria-controls="dlg-home-actions">${icon('star', 'h-4 w-4')}<b>Favorit</b></button>
        </div>
      </section>
      <dl class="home-stats" aria-label="Progres belajar">
        <div><dt>Materi selesai</dt><dd>${done}<small>/${topics.length}</small></dd></div>
        <div><dt>Soal dibuka</dt><dd>${fmtNum(seen.size)}</dd></div>
        <div><dt>Subbab dihafal</dt><dd>${saved}</dd></div>
      </dl>
    </div>
  `);
  bindHomeStudyCarousel();
  const dialog = $('#dlg-home-actions');
  if (dialog?.open && dialog.dataset.panel === 'recent') paintHomePanel('recent', entries);
}

/* ---------- TRYOUT HUB (SKD vs SKB: 2 Card Button Besar) ---------- */
function renderTryout() {
  const b = activeSkbBucket();
  const skdTotal = bankLen('SKD_TWK') + bankLen('SKD_TIU') + bankLen('SKD_TKP');
  const options = [
    { key: 'SKD', label: 'Kompetensi dasar', desc: `TWK, TIU, TKP · ${fmtNum(skdTotal)} soal`, href: '#/skd' },
    { key: 'SKB', label: 'Kompetensi bidang', desc: b ? `${skbMeta(b).short} · ${fmtNum(bankLen(b))} soal` : 'Pilih formasi untuk membuka paket', href: b ? '#/skb/' + b : '#/profil' }
  ];
  shell('tryout', `
    ${pageHead('Tryout')}
    <div class="ui-choice-grid">${options.map(o => `
      <a class="ui-choice-card" href="${o.href}">
        <div class="ui-choice-copy">
          <h2>${o.key}</h2>
          <strong>${o.label}</strong>
          <p>${esc(o.desc)}</p>
        </div>
        <span class="ui-choice-art" data-kind="${o.key}" aria-hidden="true"></span>
      </a>`).join('')}</div>
    <div class="progress-context-actions"><a href="#/hots" class="btn btn-outline">Zona HOTS</a></div>
    ${renderTryoutSessions()}
  `);
}

/* ---------- kartu paket & detail hasil TO ---------- */
const packDateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
const validTimestamp = v => Number.isFinite(v) && v > 0 && v < 8.64e15;
function relativeDayTag(ts) {
  if (!validTimestamp(ts)) return '';
  const d = new Date(ts), now = new Date();
  const dayStart = dt => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
  const diffDays = Math.round((dayStart(now) - dayStart(d)) / 86400000);
  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return 'Kemarin';
  return '';
}
function hasScoreParts(parts) {
  return Boolean(parts && typeof parts === 'object'
    && ['TWK', 'TIU', 'TKP', 'ALL'].some(k => parts[k] && Number.isFinite(parts[k].score)));
}
function findMatchingHistoryEntry(packKey, snap, fallbackDate = null) {
  if (!snap || !Number.isFinite(snap.score) || !Number.isFinite(snap.max)) return null;
  if (snap.sessionId) return examHistory.find(h => h?.id === snap.sessionId) || null;
  const refDate = validTimestamp(snap.date) ? snap.date : (validTimestamp(fallbackDate) ? fallbackDate : null);
  const hasDate = refDate !== null;
  if (packKey) {
    const byPack = examHistory.filter(h => h && h.packKey === packKey && h.score === snap.score && h.max === snap.max
      && validTimestamp(h.date) && (!hasDate || Math.abs(h.date - refDate) < 5000));
    const exact = hasDate ? byPack.filter(h => h.date === refDate) : [];
    if (exact.length === 1) return exact[0];
    if (byPack.length === 1) return byPack[0];
    if (byPack.length > 1) return null;
  }
  if (!hasDate) return null;
  const byTime = examHistory.filter(h => h && (!packKey || !h.packKey) && validTimestamp(h.date) && Math.abs(h.date - refDate) < 2000
    && h.score === snap.score && h.max === snap.max);
  return byTime.length === 1 ? byTime[0] : null;
}
function resolveResultParts(packKey, snap, { allowHistory = true, fallbackDate = null } = {}) {
  if (hasScoreParts(snap?.parts)) return snap.parts;
  if (!allowHistory) return null;
  const match = findMatchingHistoryEntry(packKey, snap, fallbackDate);
  return hasScoreParts(match?.parts) ? match.parts : null;
}
function resolveResultWeak(packKey, snap, { allowHistory = true, fallbackDate = null } = {}) {
  if (Array.isArray(snap?.weak)) return snap.weak;
  if (!allowHistory) return null;
  const match = findMatchingHistoryEntry(packKey, snap, fallbackDate);
  return Array.isArray(match?.weak) ? match.weak : null;
}
function sessionModeInfo(h) {
  if (h?.measureDay) return ['Pengukuran Hari ' + h.measureDay, ''];
  if (h?.blindSkd) return ['Tes Ukur SKD', ''];
  if (h?.patternRecheck) return ['Uji ulang pola', ''];
  if (h?.planningDiagnostic) return ['Evaluasi Planning', ''];
  if (h?.empty > 0 && !completedAttempt(h)) return ['Sesi parsial' + (h.assisted ? ' · berbantuan' : ''), ' is-practice'];
  if (h && independentTryout(h)) return ['CAT Ketat', ''];
  if (h?.assisted) return ['Berbantuan', ' is-practice'];
  if (h?.strict) return ['CAT Ketat (ulang pola)', ' is-practice'];
  return ['Latihan', ' is-practice'];
}
function resultWeakTopics(r, pack) {
  const field = pack.skbBucket || pack.group;
  return Object.values(r.bySub)
    .filter(o => o.empty > 0 || o.score / o.max < 0.8)
    .sort((a, b) => (b.max - b.score) - (a.max - a.score) || b.empty - a.empty || a.score / a.max - b.score / b.max)
    .map(({ q, max, score, empty, wrong }) => ({
      sub: MateriVisual.clean(q.sub || q.category || 'Umum'),
      pct: Math.round(score / max * 100), score, max, empty, wrong, cat: q.category,
      ...(pack.nonKisi ? {} : { materiId: materiForQuestionBest(q, field)?.id })
    }));
}
function buildResultSnapshot(r, pack) {
  const parts = {};
  for (const [k, v] of Object.entries(r.sum || {})) {
    if (v && Number.isFinite(v.score) && Number.isFinite(v.max) && v.max > 0) parts[k] = { score: v.score, max: v.max };
  }
  return {
    score: r.total, max: r.max, date: Date.now(),
    parts, weak: resultWeakTopics(r, pack), weakComplete: true, sessionId: exam?.sessionId,
    correct: r.correct, wrong: r.wrong, empty: r.empty,
    elapsed: exam?.elapsed || 0, timeExpired: exam?.remaining === 0,
    assisted: !!(exam?.assisted || exam?.pauseUsed || exam?.revised),
    strict: !!exam?.strict
  };
}
function resetPackDate(key, isNonKisi = false) {
  const map = isNonKisi ? nonKisiResults : results;
  const rec = map[key];
  if (!rec || !validTimestamp(rec.last?.date)) return false;
  const prev = rec.last.date;
  rec.prevDate = prev;
  rec.resetAt = Math.max(Date.now(), prev + 1);
  rec.last = { ...rec.last, date: null };
  rec.dateReset = true;
  store.set(isNonKisi ? NON_KISI_RESULTS_KEY : 'cpns_results_v3', map);
  return true;
}
function findMateriBySub(sub, cat = '', field = '') {
  const cleanSub = String(sub || '').toLowerCase().trim();
  if (!cleanSub) return null;
  const pool = field === 'NON_KISI' ? NON_KISI_MATERI : MATERI;
  const scoped = pool.filter(m => {
    if (['TWK', 'TIU', 'TKP'].includes(cat)) return m.group === cat;
    if (field && field.startsWith('SKB_')) return m.group === 'SKB' && m.skbCategory === field.slice(4);
    if (field && field.startsWith('SKD_')) return m.group !== 'SKB';
    return true;
  });
  const bySub = scoped.find(m => (m.subs || []).some(s => {
    const sl = String(s || '').toLowerCase().trim();
    return Boolean(sl && (cleanSub.includes(sl) || sl.includes(cleanSub)));
  }));
  if (bySub) return bySub;
  const qToks = lxTokens(cleanSub);
  if (!qToks.size) return null;
  let best = null, bestSc = 0;
  for (const m of scoped) {
    const mToks = lxTokens(m.title + ' ' + (m.summary || '') + ' ' + (m.sections || []).map(s => s.title).join(' '));
    let sc = 0; qToks.forEach(w => { if (mToks.has(w)) sc++; });
    if (sc > bestSc) { bestSc = sc; best = m; }
  }
  return bestSc > 0 ? best : null;
}
function packPartChips(parts, isFull, clsPrefix = 'ui-package-part', prevParts = null) {
  if (!parts || typeof parts !== 'object') return '';
  const keys = ['TWK', 'TIU', 'TKP'].filter(k => parts[k] && Number.isFinite(parts[k].score));
  if (!keys.length) return '';
  const jl = activeJalur();
  return keys.map(k => {
    const o = parts[k];
    const pg = isFull ? jl.pg?.[k] : null;
    const state = pg > 0 ? (o.score >= pg ? ' ok' : ' low') : '';
    let deltaHtml = '';
    if (clsPrefix === 'pf-to-part' && prevParts?.[k] && Number.isFinite(prevParts[k].score)) {
      const diff = o.score - prevParts[k].score;
      if (diff !== 0) deltaHtml = `<small class="pf-to-part-d ${diff > 0 ? 'up' : 'down'}">${signedScore(diff)}</small>`;
    }
    return `<span class="${clsPrefix}${state}">${k} ${fmtNum(o.score)}${clsPrefix === 'pf-to-part' && o.max ? `/${o.max}` : ''}${deltaHtml}</span>`;
  }).join('');
}
function packCards(packs, drafts = examDraftsByPack()) {
  return packs.map(pack => packCard(pack, drafts)).join('');
}
function tryoutStartButton(pack, drafts, label, className) {
  const draft = drafts.get(pack.key);
  const action = draft ? 'resumeExamDraft' : 'openStart';
  return `<button type="button" class="${className}" data-pack-key="${escText(pack.key)}" onclick="App.${action}(this.dataset.packKey)"
    ${draft ? `aria-label="Lanjutkan ${escText(pack.title)}"` : ''}>${draft ? 'Lanjutkan · ' + draft.handled + '/' + draft.total : label}</button>`;
}
function packCard(p, drafts) {
  const rKey = editionKey(p.key, p.edition);
  const r = p.nonKisi ? nonKisiResults[rKey] : results[rKey];
  const act = drafts.get(p.key);
  const total = p.count ?? p.questions.length;
  const display = r?.last && Number.isFinite(r.last.score)
    ? r.last
    : (r?.best && Number.isFinite(r.best.score) && r.best.score >= 0 ? r.best : null);
  const showResult = Boolean(display && !act);
  const max = display?.max || r?.best?.max || total * 5;
  const pct = display ? Math.max(0, Math.min(100, Math.round(display.score / max * 100))) : 0;
  const duration = p.minutes ? ` · ${p.minutes} menit` : '';
  const histOpts = { allowHistory: !p.nonKisi, fallbackDate: r?.dateReset ? r.prevDate : null };
  const parts = display ? resolveResultParts(rKey, display, histOpts) : null;
  const isFull = p.kind === 'FULL' && max === 550;
  const hasDate = Boolean(r && !r.dateReset && validTimestamp(r.last?.date));
  const dateBadge = r
    ? (!hasDate
      ? `<span class="ui-package-date is-reset">${r.dateReset ? 'Tanggal direset · belum selesai ulang' : 'Tanggal belum tercatat'}</span>`
      : `<span class="ui-package-date">📅 Selesai ${esc(packDateFmt.format(r.last.date))}</span>`)
    : '';
  const chips = parts ? packPartChips(parts, isFull) : '';
  const partRow = chips ? `<div class="ui-package-parts">${chips}</div>` : '';
  const safeKey = escText(p.key);
  const showBest = Boolean(r?.best && Number.isFinite(r.best.score) && r.best.score >= 0 && display && r.best.score !== display.score);
  const bodyHtml = `
    <h3>${esc(p.title)}</h3>
    <p>${total} soal${duration}</p>
    ${p.coverageSeries ? `<p>${p.patternIds.length} pola yang diuji</p>` : ''}
    ${act ? `<span class="ui-package-date is-reset">${act.handled}/${act.total} terjawab · soal ${act.idx + 1}${act.remaining != null ? ' · sisa ' + fmtClock(act.remaining) : ''}</span>` : dateBadge}
    ${showResult ? `<div class="ui-package-best">
      <span>${showBest ? `Terbaru (terbaik ${r.best.score})` : 'Skor'}</span><b>${display.score}/${max}</b>
      <progress class="progress progress-primary" value="${pct}" max="100" aria-label="Persentase skor"></progress>
    </div>${partRow}<span class="ui-package-hint">Ketuk untuk lihat rincian &amp; kelemahan →</span>` : ''}`;
  return `
  <article class="ui-package${showResult ? ' is-done' : ''}">
    ${showResult
      ? `<button type="button" class="ui-package-head" data-pack-key="${safeKey}" onclick="App.openPackDetail(this.dataset.packKey)" aria-label="Lihat hasil ${escText(p.title)}">${bodyHtml}</button>`
      : `<div class="ui-package-head">${bodyHtml}</div>`}
    <div class="ui-package-actions">
      ${showResult ? `<button type="button" class="btn ui-package-result" data-pack-key="${safeKey}" onclick="App.openPackDetail(this.dataset.packKey)">${icon('clipboard', 'h-4 w-4')} Lihat Hasil</button>` : ''}
      ${act
      ? `<button type="button" class="btn btn-primary ui-package-resume" data-pack-key="${safeKey}" onclick="App.resumeExamDraft(this.dataset.packKey)">${icon('play', 'h-4 w-4')} Lanjutkan</button>`
      : `<button type="button" class="btn ${showResult ? 'ui-package-retry' : 'btn-primary'}" data-pack-key="${safeKey}" onclick="App.openStart(this.dataset.packKey)">${showResult ? icon('refresh', 'h-4 w-4') + ' Ulangi' : 'Mulai'}</button>`}
      ${p.coverageSeries ? `<button type="button" class="btn ui-package-result" data-pack-key="${safeKey}" onclick="App.openSkdCoverage(this.dataset.packKey)" aria-label="Lihat pola ${escText(p.title)}">Lihat pola</button>` : ''}
    </div>
  </article>`;
}
function resultWeaknessHTML(weak, field, complete = false, live = false) {
  if (!Array.isArray(weak)) return '<p class="text-xs text-base-content/70">Rincian topik belum tersimpan pada percobaan versi lama.</p>';
  const legacy = complete ? '' : '<p class="mb-2 text-xs text-base-content/70">Topik yang sempat tersimpan pada percobaan ini. Rincian per topik yang lengkap tersedia untuk percobaan baru.</p>';
  if (!weak.length) return legacy || '<p class="text-sm text-success">Semua topik mencapai minimal 80% dan seluruh soal terjawab.</p>';
  const groups = new Map();
  for (const row of weak) {
    const cat = row.cat || 'Umum';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(row);
  }
  const order = ['TWK', 'TIU', 'TKP', ...[...groups.keys()].filter(cat => !['TWK', 'TIU', 'TKP'].includes(cat))];
  const pool = field === 'NON_KISI' ? NON_KISI_MATERI : MATERI;
  return legacy + order.filter(cat => groups.has(cat)).map(cat => {
    const rows = groups.get(cat);
    const empty = complete ? rows.reduce((sum, row) => sum + row.empty, 0) : 0;
    const list = `<ul class="space-y-1.5">${rows.map(w => {
      const m = pool.find(topic => topic.id === w.materiId) || findMateriBySub(w.sub, w.cat, field);
      return `<li class="flex items-center justify-between gap-3 rounded-xl bg-base-200/70 px-3 py-2 text-sm">
        <div class="min-w-0">
          <div class="font-bold leading-snug text-neutral">${esc(w.sub)}</div>
          <div class="text-xs text-base-content/70">${w.score}/${w.max} poin (${w.pct}%)${w.empty ? ` · ${w.empty} kosong` : ''}${w.wrong ? ` · ${w.wrong} kurang tepat` : ''}</div>
          <progress class="progress ui-progress-warn ui-detail-weak-bar mt-1" value="${w.pct}" max="100" aria-label="Persentase nilai topik"></progress>
        </div>
        ${m ? `<a class="btn btn-accent btn-xs shrink-0" href="#/materi/${encodeURIComponent(m.id)}" onclick="${live ? 'App.leaveToMateri()' : "$('#dlg-pack-detail')?.close(); $('#dlg-profile')?.close()"}">Pelajari</a>` : ''}
      </li>`;
    }).join('')}</ul>`;
    return groups.size === 1 ? list : `<details class="ui-result-details"><summary>${esc(cat)} · ${rows.length} topik${empty ? ` · ${empty} soal kosong` : ''}</summary>${list}</details>`;
  }).join('');
}
function legacySkdBlankCounts(display, parts, recordedParts) {
  const sections = Object.entries(FULL_MIX);
  if (!Number.isInteger(display.empty) || display.empty < 0 || !sections.every(([cat, count]) => {
    const part = parts?.[cat];
    return part?.max === count * 5 && Number.isInteger(part.score) && part.score >= 0 && part.score <= part.max &&
      (cat === 'TKP' || part.score % 5 === 0);
  })) return null;
  if (sections.reduce((sum, [cat]) => sum + parts[cat].score, 0) !== display.score) return null;
  const blanks = sections.map(([cat, count]) => {
    const saved = recordedParts?.[cat];
    if (saved?.max === parts[cat].max && saved.score === parts[cat].score &&
      Number.isInteger(saved.ans) && saved.ans >= Math.ceil(saved.score / 5) && saved.ans <= count &&
      (cat !== 'TKP' || saved.ans <= saved.score)) return count - saved.ans;
    // Jika semua jawaban bernilai penuh, setiap 5 poin mewakili satu soal terjawab.
    return display.wrong === 0 && parts[cat].score % 5 === 0 ? count - parts[cat].score / 5 : null;
  });
  if (blanks.includes(null) || blanks.reduce((sum, n) => sum + n, 0) !== display.empty) return null;
  return Object.fromEntries(sections.map(([cat], i) => [cat, blanks[i]]));
}
function renderResultDetailModal({ title, max, display, best, parts, weak, isFull, dateLbl, modeLbl, attempts, field, packKey, runsHtml, recordedParts, patternRun = display, retryLabel = 'Ulangi Paket' }) {
  const d = planDlg('dlg-pack-detail');
  const pct = max ? Math.round((display.score / max) * 100) : 0;
  const jl = activeJalur();
  const subKeys = parts ? ['TWK', 'TIU', 'TKP', 'ALL'].filter(k => parts[k] && Number.isFinite(parts[k].score)) : [];
  const fullScale = isFull && max === 550;
  const jalurNote = fullScale && parts ? (() => {
    if (jl.id === 'OLAHRAGA') return `<p class="mt-2 text-xs text-base-content/70">Jalur ${esc(jl.short)} mengikuti nilai terendah pelamar pada kebutuhan tersebut.</p>`;
    const fails = Object.keys(jl.pg).filter(k => !Number.isFinite(parts[k]?.score) || parts[k].score < jl.pg[k]);
    const lowTot = jl.minTotal != null && display.score < jl.minTotal;
    if (!fails.length && !lowTot) return `<p class="mt-2 text-xs font-semibold text-success">✓ Memenuhi ambang jalur ${esc(jl.short)}${jl.minTotal != null ? ` (total ≥ ${jl.minTotal})` : ''}.</p>`;
    const reasons = [];
    if (fails.length) reasons.push(`subtes ${fails.join(', ')}`);
    if (lowTot) reasons.push(`total minimal ${jl.minTotal} (kurang ${jl.minTotal - display.score} poin)`);
    return `<p class="mt-2 text-xs font-semibold text-error">Belum memenuhi ambang jalur ${esc(jl.short)} pada ${esc(reasons.join(' dan '))}.</p>`;
  })() : '';
  const barsHtml = subKeys.length ? `<div class="grid gap-2.5 ${subKeys.length > 1 ? 'sm:grid-cols-3' : ''}">${subKeys.map(k => {
    const o = parts[k], pg = fullScale && jl.pg?.[k] > 0 ? jl.pg[k] : null;
    const p = o.max ? Math.round(o.score / o.max * 100) : 0;
    const ok = pg != null ? o.score >= pg : p >= 70;
    return `<div class="rounded-xl border ${ok ? 'border-success/50 bg-success/5' : 'border-base-300 bg-base-100'} p-3">
      <div class="flex items-baseline justify-between gap-2"><span class="font-bold text-neutral">${k === 'ALL' ? 'Skor' : k}</span><span class="text-xl font-extrabold text-neutral">${o.score}</span></div>
      <div class="text-xs text-base-content/60">${pg != null ? `Ambang ${pg} · ` : ''}Maks ${o.max}</div>
      <progress class="progress ${ok ? 'progress-success' : 'progress-primary'} mt-2 h-2 w-full" value="${p}" max="100"></progress>
      ${pg != null ? `<div class="mt-1 text-xs font-semibold ${ok ? 'text-success' : 'text-error'}">${ok ? 'Memenuhi passing grade' : `Kurang ${pg - o.score} poin`}</div>` : ''}
    </div>`;
  }).join('')}</div>${jalurNote}` : `<div class="rounded-xl border border-base-300 bg-base-200/50 p-3 text-xs text-base-content/75">Rincian nilai TWK/TIU/TKP belum tersimpan pada riwayat versi lama. Kerjakan ulang paket ini agar rincian per subtes terekam otomatis.</div>`;
  const countsHtml = Number.isFinite(display?.correct) && Number.isFinite(display?.wrong) && Number.isFinite(display?.empty)
    ? `<div class="grid grid-cols-3 divide-x divide-base-300 rounded-2xl border border-base-300 bg-base-100 text-center">
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Benar / skor 5</div><div class="text-xl font-extrabold text-success">${display.correct}</div></div>
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Kurang tepat</div><div class="text-xl font-extrabold text-error">${display.wrong}</div></div>
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Kosong</div><div class="text-xl font-extrabold text-neutral">${display.empty}</div></div>
    </div>` : '';
  const blanks = fullScale && !display.weakComplete && display.empty > 0
    ? legacySkdBlankCounts(display, parts, recordedParts || display.parts) : null;
  const blanksHtml = blanks ? `<div class="mb-3">
    <p class="mb-1.5 text-xs font-semibold text-base-content/70">Soal kosong per subtes</p>
    <ul class="flex flex-wrap gap-1.5">${Object.entries(blanks).map(([cat, count]) => `<li class="rounded-lg bg-base-200 px-2.5 py-1 text-sm"><b>${cat}</b> · ${count} kosong</li>`).join('')}</ul>
  </div>` : '';
  const weakHtml = resultWeaknessHTML(weak, field, display.weakComplete);
  const showBest = Boolean(best && Number.isFinite(best.score) && best.score >= 0 && best.score !== display.score);
  d.innerHTML = `<div class="modal-box max-w-xl space-y-4">
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 class="text-xl font-extrabold text-neutral">${esc(title)}</h3>
        <p class="mt-0.5 text-xs text-base-content/70">📅 ${esc(dateLbl)} · ${esc(modeLbl)}${attempts ? ` · ${attempts}× percobaan` : ''}${display?.elapsed ? ` · ${fmtClock(display.elapsed)}` : ''}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle shrink-0" aria-label="Tutup" onclick="$('#dlg-pack-detail').close()">${icon('x', 'h-5 w-5')}</button>
    </div>
    <div class="flex flex-wrap items-end justify-between gap-2 rounded-2xl border border-base-300 bg-base-200/50 px-4 py-3">
      <div><div class="text-xs font-semibold text-base-content/60">${showBest ? 'Skor Terakhir' : 'Skor Total'}</div><div class="text-2xl sm:text-3xl font-black text-primary">${display.score}<span class="text-base font-bold text-base-content/60"> / ${max}</span></div></div>
      <div class="text-right text-xs text-base-content/70"><b>${pct}%</b>${showBest ? `<div>Terbaik: <b>${best.score}/${best.max || max}</b></div>` : ''}</div>
    </div>
    <div><h4 class="mb-2 text-sm font-extrabold text-neutral">Rincian Nilai</h4>${barsHtml}</div>
    ${countsHtml}
    <div><h4 class="mb-2 text-sm font-extrabold text-neutral">Kelemahan pada Paket Ini</h4>${blanksHtml}${weakHtml}</div>
    ${resultPatternsHTML(patternRun, field)}
    ${runsHtml || ''}
    <div class="modal-action act-stack mt-2">
      <button type="button" class="btn btn-ghost" onclick="$('#dlg-pack-detail').close()">Tutup</button>
      ${packKey ? `<button type="button" class="btn btn-primary" data-pack-key="${escText(packKey)}" onclick="$('#dlg-pack-detail').close(); $('#dlg-profile')?.close(); App.openStart(this.dataset.packKey)">${icon('refresh', 'h-4 w-4')} ${esc(retryLabel)}</button>` : ''}
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}
function openPackDetail(key, sessionId = null) {
  if (sessionId) return openHistoryDetail(sessionId);
  const pack = findPack(key, { preview: true });
  if (!pack) return;
  const rKey = editionKey(pack.key, pack.edition);
  const r = pack.nonKisi ? nonKisiResults[rKey] : results[rKey];
  if (!r) { openStart(key); return; }
  const display = r.last && Number.isFinite(r.last.score)
    ? r.last
    : (r.best && Number.isFinite(r.best.score) && r.best.score >= 0 ? r.best : null);
  if (!display) { openStart(key); return; }
  const max = display?.max || (pack.count ?? pack.questions.length) * 5;
  const isFull = pack.kind === 'FULL' && max === 550;
  const histOpts = { allowHistory: !pack.nonKisi, fallbackDate: r.dateReset ? r.prevDate : null };
  const parts = resolveResultParts(rKey, display, histOpts);
  const historyMatch = histOpts.allowHistory ? findMatchingHistoryEntry(key, display, histOpts.fallbackDate) : null;
  const legacyMatch = display.weakComplete ? null : historyMatch;
  const sameAttempt = legacyMatch && (legacyMatch.id === display.sessionId || legacyMatch.date === (display.date ?? histOpts.fallbackDate));
  const snapshot = sameAttempt && legacyMatch.weakComplete && Array.isArray(legacyMatch.weak)
    ? { ...display, weakComplete: true } : display;
  const weak = snapshot !== display ? legacyMatch.weak : resolveResultWeak(rKey, display, histOpts);
  const modeLbl = display.assisted ? 'Berbantuan' : display.strict ? 'CAT Ketat' : 'Latihan';
  const dateLbl = r.dateReset ? 'Tanggal direset (belum selesai ulang)' :
    validTimestamp(display.date) ? profileStamp.format(display.date) : 'Tanggal belum tercatat';
  const field = pack.nonKisi ? 'NON_KISI' : (pack.skbBucket || pack.group);
  const packRuns = !pack.nonKisi ? examHistory.filter(h => h && h.packKey === key && validTimestamp(h.date)).sort((a, b) => b.date - a.date).slice(0, 10) : [];
  const runsHtml = packRuns.length > 1 ? `<details class="rounded-xl border border-base-300 bg-base-100 p-3 text-xs">
    <summary class="cursor-pointer font-extrabold text-neutral">Riwayat pengerjaan paket ini (${packRuns.length} terbaru)</summary>
    <ul class="mt-2 divide-y divide-base-200">${packRuns.map(h => `<li><button type="button" class="flex w-full flex-wrap items-center justify-between gap-2 py-1.5 text-left" data-session-id="${escText(h.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)">
      <div><b class="text-neutral">${esc(profileStamp.format(h.date))}</b> <span class="text-base-content/60">· ${esc(sessionModeInfo(h)[0])}</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><b>${h.score}/${h.max}</b>${packPartChips(h.parts, isFull && h.max === 550)}</div>
    </button></li>`).join('')}</ul>
  </details>` : '';
  renderResultDetailModal({
    title: pack.title, max, display: snapshot, best: r.best, parts, weak, isFull, dateLbl, modeLbl,
    attempts: r.attempts, field, packKey: pack.blindSkd ? null : key, runsHtml, recordedParts: sameAttempt ? legacyMatch.parts : null,
    patternRun: historyMatch?.patternResults ? historyMatch : display
  });
}
function openHistoryDetail(sessionId) {
  const h = examHistory.find(x => x && x.id === sessionId);
  if (!h || !validTimestamp(h.date)) return;
  const pack = h.packKey ? findPack(h.packKey, { preview: true }) : null;
  const isFull = (h.group === 'SKD_FULL' || pack?.kind === 'FULL') && h.max === 550;
  const dayTag = relativeDayTag(h.date);
  const dateLbl = (dayTag ? dayTag + ' · ' : '') + profileStamp.format(h.date);
  const modeLbl = sessionModeInfo(h)[0];
  const field = pack ? (pack.nonKisi ? 'NON_KISI' : (pack.skbBucket || pack.group)) : h.group;
  const packRuns = h.packKey ? examHistory.filter(x => x && x.packKey === h.packKey && validTimestamp(x.date)).sort((a, b) => b.date - a.date).slice(0, 10) : [];
  const runsHtml = packRuns.length > 1 ? `<details class="rounded-xl border border-base-300 bg-base-100 p-3 text-xs">
    <summary class="cursor-pointer font-extrabold text-neutral">Bandingkan pengerjaan paket ini (${packRuns.length} terbaru)</summary>
    <ul class="mt-2 divide-y divide-base-200">${packRuns.map(run => `<li><button type="button" class="flex w-full flex-wrap items-center justify-between gap-2 py-1.5 text-left" data-session-id="${escText(run.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)">
      <div><b class="text-neutral">${esc(profileStamp.format(run.date))}${run.id === h.id ? ' (sedang dibuka)' : ''}</b> <span class="text-base-content/60">· ${esc(sessionModeInfo(run)[0])}</span></div>
      <div class="flex flex-wrap items-center gap-1.5"><b>${run.score}/${run.max}</b>${packPartChips(run.parts, isFull && run.max === 550)}</div>
    </button></li>`).join('')}</ul>
  </details>` : '';
  renderResultDetailModal({
    title: h.packTitle || pack?.title || (isFull ? 'Tryout SKD Lengkap' : 'Tryout ' + skbMeta(h.group).short),
    max: h.max, display: h, best: null,
    parts: hasScoreParts(h.parts) ? h.parts : null,
    weak: Array.isArray(h.weak) ? h.weak : null,
    isFull, dateLbl, modeLbl, attempts: 0, field,
    packKey: pack && !pack.blindSkd ? h.packKey : null, runsHtml, patternRun: h
  });
}

function psikotesTryoutCards() {
  const packs = PSI_TRYOUT_SETS.map(skbPsikotesAuditorPack).filter(p => p.questions.length);
  if (!packs.length) return '';
  const total = packs.reduce((sum, p) => sum + p.questions.length, 0);
  return `<section id="tryout-psikotes" class="mt-4" aria-label="Tryout Psikotes BPKP">
    <h2 class="text-base font-extrabold text-neutral">Tryout Psikotes BPKP</h2>
    <p class="mb-3 mt-1 text-sm text-base-content/75">${packs.length} paket tingkat lanjut · ${total} soal berbeda. Bahas setelah sesi selesai. Paket 5 berlatih dengan data audit. Komposisi dan skor latihan tidak memprediksi hasil resmi.</p>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">${packCards(packs)}</div>
  </section>`;
}

/* ---------- SKD ---------- */
function renderSkdCoverageSeries(group, drafts) {
  const { packs, total, covered, missing } = skdCoveragePacks.forGroup(group);
  const done = packs.filter(p => results[p.key]?.last).length;
  const open = packs.some(p => drafts.has(p.key));
  return `<details class="study-guide mb-4"${open ? ' open' : ''}>
    <summary>Cakupan Pola · ${covered}/${total} pola · ${packs.length} paket</summary>
    <p class="mb-3 text-sm">Cakupan dihitung dari seluruh paket dalam seri ini. ${done}/${packs.length} paket selesai. Gunakan <b>Lihat pola</b> untuk memeriksa topik dan pola tiap paket.</p>
    ${missing.length ? `<p class="mb-3 text-sm" role="status">Stok aktif belum cukup untuk pola ${missing.map(id => esc(skdPatterns.get(id).title)).join(', ')}.</p>` : ''}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3">${packCards(packs, drafts)}</div>
  </details>`;
}

function openSkdCoverage(key) {
  const pack = findPack(key);
  if (!pack?.coverageSeries) return;
  const included = pack.patternIds.map(skdPatterns.get);
  const d = planDlg('dlg-skd-coverage');
  d.setAttribute('aria-labelledby', 'skd-coverage-title');
  const chapters = Object.entries(skdStudy.syllabus).flatMap(([cat, topics]) => topics.map(([skill, title]) => {
    const patterns = included.filter(p => p.cat === cat && p.skill === skill);
    return patterns.length ? `<details class="rounded-xl border border-base-300 p-2.5">
      <summary class="cursor-pointer break-words font-semibold">${esc(cat + ' · ' + title)} <small class="text-base-content/60">${patterns.length} pola</small></summary>
      <ul class="mt-2 list-disc space-y-1 pl-5">${patterns.map(p => `<li><a class="link link-primary break-words" href="${skdPatternLink(p)}" onclick="this.closest('dialog').close()">${esc(p.title)}</a></li>`).join('')}</ul>
    </details>` : '';
  }));
  d.innerHTML = `<div class="modal-box max-w-lg">
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 id="skd-coverage-title" class="text-lg font-extrabold">${esc(pack.title)}</h3>
        <p class="text-sm text-base-content/70">${chapters.filter(Boolean).length} topik · ${included.length} pola</p>
      </div>
      <form method="dialog"><button class="btn btn-ghost btn-sm btn-circle" aria-label="Tutup">${icon('x', 'h-5 w-5')}</button></form>
    </div>
    <div class="mt-3 space-y-2 text-sm">${chapters.join('')}</div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">Tutup</button></form>`;
  if (!d.open) d.showModal();
}

function renderSkd() {
  const tabs = Object.entries(SKD_GROUPS).map(([id, g]) => {
    const on = ui.skdTab === id;
    return `<button type="button" role="tab" aria-selected="${on}" class="min-h-11 rounded-2xl border-2 border-b-4 px-1 text-xs font-extrabold transition active:translate-y-[2px] active:border-b-2 sm:px-4 sm:text-sm ${on ? 'border-primary bg-sky-50 text-primary' : 'border-slate-200 bg-white text-slate-600'}" onclick="App.setSkdTab('${id}')"><span class="sm:hidden">${g.short}</span><span class="hidden sm:inline">${g.label}</span></button>`;
  }).join('');
  const g = SKD_GROUPS[ui.skdTab];
  const drafts = examDraftsByPack();
  const packs = packsFor(ui.skdTab, { preview: true });
  const enrichment = tiuEnrichmentPacks(ui.skdTab, packs, { preview: true });
  const nDone = packs.filter(p => results[p.key]).length;
  const pct = packs.length ? Math.round(nDone / packs.length * 100) : 0;
  const skdCat = ui.skdTab === 'SKD_FULL' ? 'FULL' : ui.skdTab.replace('SKD_', '');
  const skdRkRow = RK_GLOBAL_META[skdCat]
    ? (() => {
      const st = rkGlobalStats(skdCat);
      return `<div class="rkg-skd-row"><div class="min-w-0 text-xs text-slate-600"><b class="text-slate-800">Rangkuman Global ${skdCat}:</b> Gabungan seluruh ${st.count} materi (${st.parts} bagian).</div><button type="button" class="lx-sum" onclick="App.rangkumanGlobal('${skdCat}')" aria-label="Buka rangkuman global ${skdCat}">${icon('book', 'h-4 w-4')} RANGKUMAN GLOBAL ${skdCat}</button></div>`;
    })()
    : `<div class="rkg-skd-row"><span class="text-xs font-bold text-slate-700">Rangkuman Global SKD:</span><div class="rkg-skd-acts">${['TWK', 'TIU', 'TKP'].map(cat => {
      const st = rkGlobalStats(cat), m = RK_GLOBAL_META[cat];
      return `<button type="button" class="rkg-pill ${m.tone}" onclick="App.rangkumanGlobal('${cat}')">${icon(m.icon, 'h-3.5 w-3.5')} Global ${cat} <span class="opacity-75">(${st.count})</span></button>`;
    }).join('')}</div></div>`;
  const hotsCard = ui.skdTab === 'SKD_FULL' ? (() => {
    const hp = skdHotsPack(), hr = results[hp.key], up = skdUltraPack('SKD_FULL'), ur = results[up.key];
    const heroSummary = (lbl, rec) => {
      if (!rec) return '';
      const last = rec.last && Number.isFinite(rec.last.score) ? rec.last : rec.best;
      const dateStr = !rec.dateReset && validTimestamp(rec.last?.date) ? packDateFmt.format(rec.last.date) : 'Tanggal direset';
      const bestNote = rec.best && Number.isFinite(rec.best.score) && rec.best.score !== last?.score ? `, terbaik ${rec.best.score}` : '';
      return ` · ${lbl}: <b>${last?.score ?? rec.best.score}/550</b> (${esc(dateStr)}${bestNote})`;
    };
    return `
      <div class="mb-4 rounded-3xl border-2 border-b-4 border-indigo-300 bg-gradient-to-br from-primary to-secondary p-4 text-white">
        <div class="study-card-header">
          <div class="study-card-copy">
            <h2 class="text-lg font-extrabold leading-snug">${esc(hp.title)}</h2>
            <p class="mt-0.5 text-xs text-white/85">${esc(hp.compose)} · Latihan GOCPNS dengan tabel, soal figural, dan wacana panjang.${heroSummary('Visual terbaru', hr)}${heroSummary('Wacana terbaru', ur)}</p>
          </div>
          <div class="study-card-actions">
            <button type="button" class="btn btn-sm border-0 bg-white/20 text-white" onclick="App.openAnalytics('SKD_FULL')">📈 Lihat Tren</button>
            ${hr && !drafts.has(hp.key) ? `<button type="button" class="btn btn-sm ui-package-result" data-pack-key="${escText(hp.key)}" onclick="App.openPackDetail(this.dataset.packKey)">Hasil Visual</button>` : ''}
            ${ur && !drafts.has(up.key) ? `<button type="button" class="btn btn-sm ui-package-result" data-pack-key="${escText(up.key)}" onclick="App.openPackDetail(this.dataset.packKey)">Hasil Wacana</button>` : ''}
            ${tryoutStartButton(up, drafts, '📜 Wacana Panjang', 'btn btn-sm bg-white/95 font-extrabold text-indigo-700 hover:bg-white')}
            ${tryoutStartButton(hp, drafts, icon('play', 'h-5 w-5') + (hr ? ' Ulangi Tryout Visual' : ' Mulai Tryout Visual'), 'lx-btn lx-gold sm:w-auto shrink-0 px-4')}
          </div>
        </div>
      </div>`;
  })() : (() => {
    const up = skdUltraPack(ui.skdTab), ur = results[up.key];
    const uLast = ur ? (ur.last && Number.isFinite(ur.last.score) ? ur.last : ur.best) : null;
    const uDate = ur ? (!ur.dateReset && validTimestamp(ur.last?.date) ? packDateFmt.format(ur.last.date) : 'Tanggal direset') : '';
    const uBest = ur && ur.best && Number.isFinite(ur.best.score) && ur.best.score !== uLast?.score ? `, terbaik ${ur.best.score}` : '';
    return `
      <div class="mb-4 rounded-3xl border-2 border-b-4 border-amber-300 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-3.5 text-slate-900">
        <div class="study-card-header">
          <div class="study-card-copy">
            <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.68rem] font-extrabold uppercase text-amber-800">Mode Soal Panjang &amp; Tingkat Kesulitan Tinggi</span>
            <h2 class="mt-1 text-base font-extrabold leading-snug text-slate-900">${esc(up.title)}</h2>
            <p class="mt-0.5 text-xs text-slate-600">${esc(up.compose)}${ur ? ` · Terbaru: <b class="text-indigo-700">${uLast.score}</b> (${esc(uDate)}${uBest})` : ''}</p>
          </div>
          <div class="study-card-actions">
            ${ur && !drafts.has(up.key) ? `<button type="button" class="btn btn-sm ui-package-result" data-pack-key="${escText(up.key)}" onclick="App.openPackDetail(this.dataset.packKey)">Lihat Hasil</button>` : ''}
            ${tryoutStartButton(up, drafts, icon('play', 'h-5 w-5') + (ur ? ' Ulangi latihan' : ' Mulai latihan'), 'lx-btn lx-gold sm:w-auto shrink-0 px-4')}
          </div>
        </div>
      </div>`;
  })();
  shell('skd', `
    ${breadcrumb([['#/', 'Beranda'], ['#/tryout', 'Tryout'], [null, 'SKD']])}
    ${pageHead('Seleksi Kompetensi Dasar (SKD)', 'Pilih jenis latihan, lalu pilih paket soal.',
    `<a href="#/tryout" class="hidden sm:inline-flex btn btn-ghost btn-sm gap-2 text-slate-700 hover:bg-slate-100 rounded-xl">${icon('back', 'h-4 w-4 text-primary')} Pilih SKD / SKB</a>`)}
    <div role="tablist" class="mb-3.5 grid w-full grid-cols-4 gap-2 sm:inline-grid sm:w-auto">${tabs}</div>
    ${renderExamResumeCard(s => s.pack.mode === 'SKD' && !s.pack.plan)}
    <div class="mb-4 rounded-2xl bg-white/80 p-3.5 ring-1 ring-slate-200">
      <p class="text-xs leading-relaxed text-slate-600 sm:text-sm">${g.desc}</p>
      ${packs.length ? `<div class="mt-2.5 flex items-center gap-3"><div class="lx-track !h-2.5"><div class="lx-fill" style="width:${pct}%"></div></div><span class="shrink-0 text-xs font-bold text-slate-600">${nDone} dari ${packs.length} paket</span></div>` : ''}
      ${skdRkRow}
    </div>
    ${ui.skdTab === 'SKD_FULL' ? skdBlindTest.card() : ''}
    ${renderSkdCoverageSeries(ui.skdTab, drafts)}
    ${hotsCard}
    ${enrichment.length ? `<details class="study-guide mb-4">
      <summary>Penguatan TIU Resmi · ${enrichment.length} paket</summary>
      <p>Latihan lanjutan yang <b>sesuai kisi-kisi resmi KepmenPANRB 674/2026</b> (Analitis 3 Variabel &amp; Numerik Terapan). Hasil tersimpan terpisah dari tren tryout reguler.</p>
      <div class="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3">${packCards(enrichment, drafts)}</div>
    </details>` : ''}
    ${packs.length
      ? `<div class="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">${packCards(packs, drafts)}</div>`
      : `<div class="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">Bank soal untuk bagian ini belum tersedia.</div>`}
    <div class="non-kisi-callout mt-5">
      <span>Mencari tipe di luar kisi-kisi resmi (Analogi Kata, Deret Huruf, Peluang, Odd One Out, Kubus, Kecukupan Data, Kata Baku)?</span>
      <a href="#/non-kisi" class="btn btn-sm btn-outline">Buka Non Kisi-Kisi →</a>
    </div>
  `);
}

/* ---------- NON KISI-KISI (Arsip Terpisah dari Bank Aktif & Tryout Resmi) ---------- */
function renderNonKisi() {
  const tab = ['soal', 'materi', 'poster'].includes(ui.nonKisiTab) ? ui.nonKisiTab : 'soal';
  const counts = {};
  for (const q of NON_KISI_BANK) counts[q.nonKisiReason] = (counts[q.nonKisiReason] || 0) + 1;
  const reasons = Object.keys(kisi2026.NON_KISI_LABELS).filter(r => counts[r]);
  const activeReason = reasons.includes(ui.nonKisiReason) ? ui.nonKisiReason : 'ALL';
  const posters = window.GOCPNS_POSTERS_NON_KISI || [];
  const tabsHtml = [
    ['soal', `Soal & Latihan (${fmtNum(NON_KISI_BANK.length)})`],
    ['materi', `Materi (${NON_KISI_MATERI.length})`],
    ['poster', `Poster (${posters.length})`]
  ].map(([id, lbl]) => `<button type="button" role="tab" aria-selected="${tab === id}" class="min-h-11 rounded-2xl border-2 border-b-4 px-3 text-xs font-extrabold transition sm:text-sm ${tab === id ? 'border-slate-700 bg-slate-100 text-slate-900' : 'border-slate-200 bg-white text-slate-600'}" onclick="App.setNonKisiTab('${id}')">${esc(lbl)}</button>`).join('');

  let body = '';
  if (tab === 'soal') {
    const chipCls = on => `shrink-0 snap-start whitespace-nowrap rounded-full border-2 border-b-4 px-3.5 py-1.5 text-xs font-extrabold transition ${on ? 'border-slate-700 bg-slate-100 text-slate-900' : 'border-slate-200 bg-white text-slate-600'}`;
    const chips = `<button type="button" aria-pressed="${activeReason === 'ALL'}" class="${chipCls(activeReason === 'ALL')}" onclick="App.setNonKisiReason('ALL')">Semua (${fmtNum(NON_KISI_BANK.length)})</button>`
      + reasons.map(r => `<button type="button" aria-pressed="${activeReason === r}" class="${chipCls(activeReason === r)}" onclick="App.setNonKisiReason('${r}')">${esc(kisi2026.NON_KISI_LABELS[r].label)} (${counts[r]})</button>`).join('');
    const note = activeReason !== 'ALL' ? `<p class="mb-3 text-xs text-slate-600 sm:text-sm"><b>${esc(kisi2026.NON_KISI_LABELS[activeReason].label)}:</b> ${esc(kisi2026.NON_KISI_LABELS[activeReason].desc)}</p>` : '';
    const packs = nonKisiPacks(activeReason);
    body = `
      <div class="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter kategori Non Kisi-Kisi">${chips}</div>
      ${note}
      ${packs.length
        ? `<div class="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2 lg:grid-cols-3">${packCards(packs)}</div>`
        : '<div class="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">Tidak ada soal pada filter ini.</div>'}`;
  } else if (tab === 'materi') {
    body = `<div class="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2">${NON_KISI_MATERI.map(t => {
      const pr = lessonProgress(t);
      const pengCount = NON_KISI_BANK.filter(q => q.materiId === t.id).length;
      return `<article class="study-topic-card">
        <a href="#/materi/${encodeURIComponent(t.id)}" class="study-topic flex min-w-0 items-center gap-3.5 rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-3.5 transition sm:hover:border-slate-400">
          <span class="mv-badges flex flex-wrap items-center gap-1.5">
            <span class="rounded-full bg-slate-200 px-2 py-0.5 text-[0.65rem] font-extrabold text-slate-800">Non Kisi-Kisi</span>
            <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[0.65rem] font-bold text-slate-600">${pengCount} varian latihan</span>
          </span>
          <span class="mv-pair"><span><span class="mv-title">${esc(t.title)}</span><span class="mt-1 block text-xs text-slate-600">${esc(t.summary)}</span></span>${MateriVisual.card(t)}</span>
          <span class="study-topic-progress mt-2 flex items-center gap-2"><span class="lx-track !h-2.5"><span class="lx-fill block" style="width:${pr.live}%"></span></span><span class="shrink-0 text-[0.7rem] font-bold text-slate-600">${pr.done}/${pr.total} langkah</span></span>
        </a>
      </article>`;
    }).join('')}</div>`;
  } else {
    body = `<div class="rkv-poster-hub">${posters.map(p => `
      <div class="rkv-poster-card">
        <div class="rkv-card-top">
          <h3 class="rkv-card-title">${p.title}</h3>
          <span class="rkv-badge">Non Kisi-Kisi</span>
        </div>
        ${p.desc ? `<p class="rkv-poster-desc">${esc(p.desc)}</p>` : ''}
        <div class="rkv-poster-preview" onclick="window.GocpnsRangkuman.zoomPoster('${p.id}')" title="Klik untuk memperbesar poster">${p.svg()}</div>
        <div class="rkv-poster-acts">
          <button type="button" class="rkv-pbtn pdf" onclick="window.GocpnsRangkuman.downloadPosterPdf('${p.id}')">📄 Unduh PDF</button>
          <button type="button" class="rkv-pbtn pri" onclick="window.GocpnsRangkuman.downloadPosterPng('${p.id}')">🖼️ PNG HD</button>
          <button type="button" class="rkv-pbtn" onclick="window.GocpnsRangkuman.zoomPoster('${p.id}')">🔍 Perbesar</button>
          <button type="button" class="rkv-pbtn" onclick="window.GocpnsRangkuman.printSinglePoster('${p.id}')">🖨️ Cetak</button>
        </div>
      </div>`).join('')}</div>`;
  }

  shell('non-kisi', `
    ${breadcrumb([['#/', 'Beranda'], [null, 'Non Kisi-Kisi']])}
    ${pageHead('Arsip Non Kisi-Kisi', 'Konten di luar kisi-kisi resmi SKD CPNS TA 2026 (KepmenPANRB 674/2026). Dipisahkan sepenuhnya dari Bank Aktif, Tryout Reguler, Planning, Pengukuran, dan tren skor.',
    `<a href="#/skd" class="hidden sm:inline-flex btn btn-ghost btn-sm gap-2 rounded-xl">${icon('back', 'h-4 w-4 text-primary')} Kembali ke Tryout SKD</a>`)}
    <div class="non-kisi-banner mb-4">
      <p><b>Status pemisahan:</b> Seluruh soal, modul, dan poster di halaman ini <b>tidak pernah masuk</b> ke Tryout lengkap/reguler, Planning, HOTS, Pengukuran, maupun Materi inti. Skor latihan disimpan terpisah dan ID riwayat pengguna lama tetap aman.</p>
      <p class="mt-1"><b>Kecukupan Data:</b> ${counts['kecukupan-data'] || 0} soal yang menilai apakah Pernyataan (1) dan (2) cukup untuk menjawab ada di arsip ini. Latihan resmi memakai Perbandingan Kuantitatif dengan dua atau tiga data sesuai <a class="link" href="${kisi2026.skdSource.split('#')[0]}#page=17" target="_blank" rel="noopener">Lampiran I huruf F KepmenPANRB 674/2026</a>.</p>
    </div>
    ${renderExamResumeCard(s => s.pack.nonKisi, 'mb-4')}
    <div role="tablist" class="mb-4 flex flex-wrap gap-2" aria-label="Bagian Non Kisi-Kisi">${tabsHtml}</div>
    ${body}
  `);
}

/* ---------- SKB (difokuskan ke Formasi Profil) ---------- */
function renderSkb(rawKey) {
  const prefBucket = activeSkbBucket();
  const key = prefBucket || (rawKey && BANK[rawKey] ? rawKey : '');
  if (!key || !BANK[key]) {
    const skbPrio = x => (x === 'SKB_AUDITOR' ? 2 : x === 'SKB_PERKANTORAN' ? 1 : 0);
    const cards = targetSkbKeys().sort((a, b) => skbPrio(b) - skbPrio(a)).map(k => {
      const m = skbMeta(k), inst = FORMASI_INST[k] || '';
      return `
      <button type="button" onclick="App.selectSkbAndFocus('${esc(k)}')" class="flex min-w-0 items-center gap-3.5 rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-4 text-left transition active:translate-y-[2px] active:border-b-2 sm:hover:border-indigo-300">
        <span class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-500 text-white">${icon('briefcase', 'h-7 w-7')}</span>
        <span class="min-w-0 flex-1">
          <span class="block text-base font-extrabold leading-snug text-slate-900">${esc(m.name)}</span>
          ${inst ? `<span class="mt-0.5 block text-[0.7rem] font-semibold text-slate-500">${esc(inst)}</span>` : ''}
          <span class="mt-1 block text-[0.7rem] font-semibold text-indigo-600">${fmtNum(bankLen(k))} soal · ${rkGlobalTopics(k).length} modul materi</span>
        </span>
        ${icon('arrowR', 'h-5 w-5 shrink-0 text-slate-400')}
      </button>`;
    }).join('');
    shell('skb', `
      ${breadcrumb([['#/', 'Beranda'], ['#/tryout', 'Tryout'], [null, 'Pilih Formasi SKB']])}
      ${pageHead('Pilih Formasi SKB Tujuan Terlebih Dahulu', 'Setelah memilih formasi di bawah ini, pilihan tersimpan ke Profil dan seluruh Materi, Tryout SKB & Planning langsung terfokus hanya ke bidang tersebut.',
      `<a href="#/profil" class="btn btn-primary btn-sm rounded-xl font-bold">Buka Halaman Profil</a>`)}
      <div class="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    `);
    return;
  }

  const m = skbMeta(key), packs = packsFor(key), pref = targetPreference();
  const drafts = examDraftsByPack();
  const fullPack = skbFullPack(key), fullRes = fullPack ? results[fullPack.key] : null;
  const nDone = packs.filter(p => results[p.key]).length;
  const pct = packs.length ? Math.round(nDone / packs.length * 100) : 0;
  const fullCard = fullPack ? (() => {
    const fLast = fullRes ? (fullRes.last && Number.isFinite(fullRes.last.score) ? fullRes.last : fullRes.best) : null;
    const fMax = fullRes ? (fLast?.max || fullRes.best.max || fullPack.questions.length * 5) : fullPack.questions.length * 5;
    const fPct = fLast ? Math.round((fLast.score / fMax) * 100) : 0;
    const fDate = fullRes ? (!fullRes.dateReset && validTimestamp(fullRes.last?.date) ? packDateFmt.format(fullRes.last.date) : 'Tanggal direset') : '';
    const fBest = fullRes && fullRes.best && Number.isFinite(fullRes.best.score) && fLast && fullRes.best.score !== fLast.score ? ` · terbaik ${fullRes.best.score}` : '';
    return `
      <div class="mb-4 rounded-3xl border-2 border-b-4 border-indigo-300 bg-gradient-to-br from-primary to-secondary p-4 text-white">
        <div class="study-card-header">
          <div class="study-card-copy">
            <span class="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[0.7rem] font-extrabold uppercase">Simulasi CAT · ${fullPack.questions.length} soal</span>
            <h2 class="mt-1.5 text-lg font-extrabold leading-snug">${esc(fullPack.title)}</h2>
            <p class="mt-0.5 text-xs text-white/85">Durasi ${fullPack.minutes} menit · soal proporsional seluruh subtopik ${esc(m.name)} (target >= 90%).</p>
            ${fullRes ? `<div class="mt-2 inline-flex flex-wrap items-center gap-2 rounded-xl bg-white/15 px-3 py-1 text-xs font-bold">Terbaru: ${fLast.score}/${fMax} (${fPct}%)${fBest} · ${esc(fDate)}</div>` : ''}
          </div>
          <div class="study-card-actions">
            ${fullRes && !drafts.has(fullPack.key) ? `<button type="button" class="btn btn-sm ui-package-result" data-pack-key="${escText(fullPack.key)}" onclick="App.openPackDetail(this.dataset.packKey)">Lihat Hasil</button>` : ''}
            ${tryoutStartButton(fullPack, drafts, icon('play', 'h-5 w-5') + (fullRes ? ' Ulangi Simulasi Penuh' : ' Mulai Simulasi CAT'), 'lx-btn lx-gold sm:w-auto shrink-0 px-4')}
          </div>
        </div>
      </div>`;
  })() : '';
  const skbRkRow = rkGlobalPanel(key);
  const firstTopic = rkGlobalTopics(key)[0] || MATERI.find(x => x.buckets && x.buckets.length === 1 && x.buckets[0] === key);
  const nonCatPanel = key === 'SKB_AUDITOR' ? '' : `
    <div class="rkg-panel mb-4">
      <div class="rkg-panel-head">
        <div><div class="rkg-panel-title">🏛️ Persiapan Lengkap SKB ${esc(m.short)} (CAT &amp; Non-CAT)</div>
        <p class="rkg-panel-sub">Wawancara STAR, LGD, Studi Kasus, Kraepelin &amp; Kepribadian khusus target <b>${esc(pref.role || m.name)}</b>.</p></div>
      </div>
      <div class="rkg-grid">
        <button type="button" class="rkg-btn twk on" onclick="App.openNonCat('wawancara', '${esc(key)}')"><span class="rkg-ic">🎙️</span><span class="rkg-meta"><span class="rkg-btn-t">Wawancara STAR, LGD &amp; Kasus</span><span class="rkg-btn-s">Khusus ${esc(m.short)} + Kerangka Penilaian</span></span></button>
        <button type="button" class="rkg-btn tiu" onclick="App.openNonCat('pauli', '${esc(key)}')"><span class="rkg-ic">⚡</span><span class="rkg-meta"><span class="rkg-btn-t">Tes Konsentrasi Kraepelin</span><span class="rkg-btn-s">Simulasi kecepatan &amp; akurasi berhitung</span></span></button>
        <button type="button" class="rkg-btn tkp" onclick="App.openCalc()"><span class="rkg-ic">📊</span><span class="rkg-meta"><span class="rkg-btn-t">Kalkulator 40% SKD + 60% SKB</span><span class="rkg-btn-s">Simulasi pembobotan ${esc(m.short)}</span></span></button>
      </div>
      <div class="mt-2.5 flex flex-wrap gap-2">
        <button type="button" class="btn btn-outline btn-xs" onclick="App.openAnalytics('${esc(key)}')">📈 Analitik ${esc(m.short)}</button>
        <button type="button" class="btn btn-outline btn-xs" onclick="App.openFlashcards('SKB')">⚡ Flashcard ${esc(m.short)}</button>
        <button type="button" class="btn btn-outline btn-xs" onclick="App.openReport()">🖨️ Cetak Diktat PDF</button>
      </div>
    </div>`;

  shell('skb', `
    ${breadcrumb([['#/', 'Beranda'], ['#/tryout', 'Tryout'], [null, 'SKB ' + esc(m.short)]])}

    <!-- Mobile App-Bar -->
    <div class="sticky top-0 z-20 -mx-3 mb-3 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2.5 backdrop-blur-md sm:hidden">
      <a href="#/tryout" class="inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 active:scale-95">
        ${icon('back', 'h-3.5 w-3.5 text-primary')}
        <span>Tryout</span>
      </a>
      <a href="#/profil" class="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-800">🎯 ${esc(m.short)} · Ganti</a>
    </div>

    ${pageHead('SKB ' + esc(m.name), (pref.role ? `Fokus Profil: <b>${esc(pref.role)}</b> · ` : '') + `${esc(m.desc)} Tersedia ${fmtNum(bankLen(key))} soal khusus bidang ini.`,
    `<div class="hidden sm:flex flex-wrap gap-2">
        <a href="#/tryout" class="btn btn-ghost btn-sm gap-1.5 text-slate-700 hover:bg-slate-100 rounded-xl">${icon('back', 'h-4 w-4 text-primary')} Pilih SKD / SKB</a>
        <a href="#/profil" class="btn btn-outline btn-sm gap-1.5 rounded-xl">🎯 Ganti Formasi</a>
      </div>`)}
    ${renderExamResumeCard(s => (s.pack.skbBucket || s.pack.group) === key && !s.pack.plan)}
    ${key === 'SKB_AUDITOR' ? auditorMeasureHTML() : ''}
    ${fullCard}
    ${key === 'SKB_AUDITOR' ? (() => {
      const ap = skbAuditorUltraPack(), ar = results[ap.key];
      const pp = skbPsikotesAuditorPack();
      const cases = skbAuditorCasePack(), caseResult = results[cases.key];
      const ti = skbAuditorTiPack(), tiResult = results[ti.key];
      const { guideId, studyLinks } = window.CPNSAuditorTI;
      return `
      <section class="mb-4 rounded-3xl border border-base-300 bg-base-100 p-4" aria-labelledby="auditor-ti-title">
        <div class="study-card-header">
          <div class="study-card-copy">
            <h2 id="auditor-ti-title" class="text-base font-extrabold">Auditor Ahli Pertama BPKP · Umum dan TI</h2>
            <p class="mt-1 text-sm text-base-content/75">Mulai dari 10 pokok materi Auditor TA 2024. Kerjakan 4 kasus per topik, lalu perdalam audit TI. Soal latihan disusun GOCPNS.${caseResult ? ` Skor terbaik CAT ${caseResult.best.score}/${caseResult.best.max}.` : ''}${tiResult ? ` Skor terbaik TI ${tiResult.best.score}/${tiResult.best.max}.` : ''}</p>
          </div>
          <div class="study-card-actions">
            <a class="btn btn-sm btn-outline" href="#/materi/${guideId}">Buka peta belajar</a>
            ${tryoutStartButton(cases, drafts, `Latih ${cases.questions.length} kasus CAT`, 'btn btn-sm btn-primary')}
            ${tryoutStartButton(ti, drafts, `Latih ${ti.questions.length} kasus TI`, 'btn btn-sm btn-primary')}
          </div>
        </div>
        <div class="mt-3">
          <h3 class="text-sm font-bold">Rujukan belajar SKB</h3>
          <ul class="mt-1 space-y-1 text-sm">
            ${studyLinks.map(([label, url]) => `
              <li><a class="link link-primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>
            `).join('')}
          </ul>
        </div>
      </section>
      <div class="mb-4 rounded-3xl border-2 border-b-4 border-amber-300 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-4 text-slate-900">
        <div class="study-card-header">
          <div class="study-card-copy">
            <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.68rem] font-extrabold uppercase text-amber-900">Latihan teknis · Acuan Auditor Ahli Pertama 2024</span>
            <h2 class="mt-1 text-base font-extrabold leading-snug text-slate-900">${esc(ap.title)}</h2>
            <p class="mt-0.5 text-xs text-slate-600">${esc(ap.compose)}${ar ? ` · Skor Terbaik: <b class="text-indigo-700">${ar.best.score}/${ap.questions.length * 5}</b>` : ''}</p>
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/aud-bpkp-saipi-grc-v62">📘 Materi BPKP &amp; GRC</a>
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/aud-bpkp-metodologi-fraud-v62">🔍 Materi Audit &amp; Fraud</a>
            </div>
          </div>
          <div class="study-card-actions">
            ${tryoutStartButton(ap, drafts, icon('play', 'h-5 w-5') + (ar ? ' Ulangi Paket BPKP' : ` Latih ${ap.questions.length} Soal BPKP`), 'lx-btn lx-gold sm:w-auto shrink-0 px-4')}
          </div>
        </div>
      </div>
      <div class="mb-4 rounded-3xl border border-base-300 bg-base-100 p-4 text-neutral">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="min-w-0">
            <h2 class="text-base font-extrabold">SKB Tambahan BPKP · Wawancara 10%</h2>
            <p class="mt-1 text-sm text-base-content/75">Dua paket tertulis berisi lima pertanyaan umum atau TI. Durasi mengacu pada 2024. Format wawancara 2026 belum dirinci.</p>
            <div class="mt-2 flex flex-wrap gap-3 text-sm">
              <a class="link" href="#/materi/aud-bpkp-wawancara-psikotes-v62">Panduan wawancara</a>
              <a class="link" href="#/materi/aud-bpkp-wawancara-it-v72">22 skenario TI</a>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="btn btn-sm btn-primary" onclick="App.openNonCat('tertulis', 'SKB_AUDITOR')">Wawancara tertulis · 75 menit</button>
            <button type="button" class="btn btn-sm btn-outline" onclick="App.openNonCat('wawancara', 'SKB_AUDITOR')">Latihan lisan · STAR</button>
          </div>
        </div>
      </div>
      <div class="mb-4 rounded-3xl border border-base-300 bg-base-100 p-4 text-neutral">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="min-w-0">
            <h2 class="text-base font-extrabold">SKB Tambahan BPKP · Psikotes 40%</h2>
            <p class="mt-1 text-sm text-base-content/75">Ambang nilai resmi TA 2026: 61.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <a class="btn btn-sm btn-outline" href="#/materi/aud-bpkp-psikotes-v72">Materi Psikotes</a>
            ${tryoutStartButton(pp, drafts, `Latihan Awal · ${pp.questions.length} Soal`, 'btn btn-sm btn-outline')}
            <button type="button" class="btn btn-sm btn-outline" onclick="App.openNonCat('psikotes', 'SKB_AUDITOR')">Refleksi kepribadian</button>
          </div>
        </div>
        ${psikotesTryoutCards()}
      </div>`;
    })() : ''}
    ${key === 'SKB_PERKANTORAN' ? (() => {
      const ppk = skbPerkantoranUltraPack(), pkr = results[ppk.key];
      return `
      <div class="mb-4 rounded-3xl border-2 border-b-4 border-amber-300 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-4 text-slate-900">
        <div class="study-card-header">
          <div class="study-card-copy">
            <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.68rem] font-extrabold uppercase text-amber-900">Fokus Formasi Kemenkum Kanwil · SLTA Sederajat</span>
            <h2 class="mt-1 text-base font-extrabold leading-snug text-slate-900">${esc(ppk.title)}</h2>
            <p class="mt-0.5 text-xs text-slate-600">${esc(ppk.compose)}${pkr ? ` · Skor Terbaik: <b class="text-indigo-700">${pkr.best.score}/${ppk.questions.length * 5}</b>` : ''}</p>
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/prk81-kelembagaan-tata-naskah">📘 Kemenkum &amp; Tata Naskah</a>
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/prk81-kearsipan-bmn">🗄️ Arsip JRA &amp; BMN</a>
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/prk81-rapat-layanan-tik">💻 Layanan KIP/PDP &amp; Excel</a>
              <a class="btn btn-xs btn-outline rounded-lg font-bold" href="#/materi/prk81-asn-disiplin-studi-kasus">⚖️ Disiplin &amp; In-Basket</a>
            </div>
          </div>
          <div class="study-card-actions">
            <button type="button" class="btn btn-sm btn-outline rounded-xl font-bold" onclick="App.openNonCat('wawancara', 'SKB_PERKANTORAN')">🎙️ Lab Wawancara &amp; In-Basket</button>
            ${tryoutStartButton(ppk, drafts, icon('play', 'h-5 w-5') + (pkr ? ' Ulangi Paket Kemenkum' : ` Latih ${ppk.questions.length} Soal`), 'lx-btn lx-gold sm:w-auto shrink-0 px-4')}
          </div>
        </div>
      </div>`;
    })() : ''}
    ${nonCatPanel}
    ${skbRkRow ? `<div class="mb-3">${skbRkRow}</div>` : ''}
    ${packs.length ? `<div class="mb-4 flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 ring-1 ring-slate-200"><div class="lx-track !h-2.5"><div class="lx-fill" style="width:${pct}%"></div></div><span class="shrink-0 text-xs font-bold text-slate-600">${nDone} dari ${packs.length} paket reguler</span></div>` : ''}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">${packCards(packs, drafts)}</div>
    ${firstTopic
      ? `<div class="mt-6 flex flex-wrap items-center gap-3 rounded-3xl border-2 border-b-4 border-teal-200 bg-teal-50 p-4"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-500 text-white">${icon('book', 'h-6 w-6')}</span><div class="min-w-0 flex-1"><div class="text-sm font-extrabold text-slate-900">Belum hafal kisi-kisi ${esc(m.short)}?</div><div class="mt-0.5 text-xs text-slate-600">Baca Rangkuman Global SKB ${esc(m.short)} atau mulai langkah belajar materinya.</div></div><div class="flex flex-wrap gap-2"><button type="button" class="btn btn-outline btn-sm rounded-xl font-bold" onclick="App.rangkumanGlobal('${esc(key)}')">Rangkuman Global</button><a class="btn btn-accent btn-sm shrink-0 rounded-xl font-bold text-white" href="#/materi/skb">Materi ${esc(m.short)}</a></div></div>` : ''}
  `);
}

/* ---------- MATERI ---------- */
function renderPanduanSkd() {
  return Object.entries(window.PANDUAN_SKD || {}).map(([group, guide]) => `
    <details class="study-guide mb-3 rounded-2xl border border-base-300 bg-base-100 p-3.5">
      <summary class="cursor-pointer font-extrabold text-primary">${esc(guide.title)}</summary>
      <p class="mt-2 text-sm">${esc(guide.intro)}</p>
      <div class="mt-2 divide-y divide-base-300">
        ${guide.topics.map(item => `
          <details class="py-2">
            <summary class="cursor-pointer text-sm font-bold">${esc(item.name)}</summary>
            <p class="mb-2 mt-2 text-sm">${quantitativeText(item.method, group)}</p>
            <p class="mb-1 text-sm font-semibold">${quantitativeText(item.prompt, group)}</p>
            <details class="mb-2 rounded-xl bg-base-200 p-2 text-sm">
              <summary class="cursor-pointer font-semibold">Lihat cara menjawab</summary>
              <p class="mt-1">${quantitativeText(item.answer, group)}</p>
            </details>
            <a href="#/materi/${esc(item.id)}" class="link link-primary text-sm font-bold">Buka materi dan latihan</a>
          </details>
        `).join('')}
      </div>
    </details>
  `).join('');
}

function trikWaysHtml(q) {
  const isTwk = q.category === 'TWK';
  const { methods } = isTwk ? TRIK_THEMES.TRIK_TWK : TRIK_THEMES.TRIK_TIU;
  const meta = [
    { tone: 'fast', ic: 'bolt', tag: 'Tercepat' },
    { tone: 'formula', ic: 'sliders', tag: isTwk ? 'Prinsip' : 'Rumus' },
    { tone: 'logic', ic: 'bulb', tag: isTwk ? 'Eliminasi' : 'Konsep' }
  ];
  return `<div class="trik-ways-grid">
    ${q.trikWays.map((steps, i) => {
    const m = meta[i] || meta[2];
    const body = steps.length > 1
      ? `<ol class="trik-way-steps">${steps.map(step => `<li>${questionText(q, step)}</li>`).join('')}</ol>`
      : `<p class="trik-way-single">${questionText(q, steps[0])}</p>`;
    return `<section class="trik-way-card trik-way-${m.tone}" aria-label="${esc(methods[i])}">
        <header class="trik-way-head">
          <span class="trik-way-icon">${icon(m.ic, 'h-4 w-4')}</span>
          <h4 class="trik-way-title">${esc(methods[i])}</h4>
          <span class="trik-way-tag">${m.tag}</span>
        </header>
        <div class="trik-way-body">${body}</div>
      </section>`;
  }).join('')}
  </div>`;
}

function openTrikGuide(group, id) {
  const theme = TRIK_THEMES[group];
  const set = theme?.sets.find(s => s.id === id);
  if (!set || !set.guide) return;
  const cat = group === 'TRIK_TWK' ? 'TWK' : 'TIU';
  const st = trikSetStats(group, set);
  const g = set.guide;
  const d = planDlg('dlg-trik-guide');
  d.innerHTML = `
  <div class="modal-box max-w-2xl">
    <div class="flex items-start justify-between gap-3">
      <div>
        <span class="badge badge-sm border-0 bg-sky-100 font-extrabold text-sky-900">${esc(theme.name)} · ${esc(set.group)}</span>
        <h3 class="mt-1 text-lg font-extrabold text-neutral">${esc(set.title)}</h3>
        <p class="mt-0.5 text-xs text-base-content/70">Progres: <b>${st.done}/${st.total} soal</b> dikerjakan · ${st.correct} benar${st.wrong ? ` · <span class="trik-wrong-text font-bold">${st.wrong} salah</span>` : ''}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-trik-guide').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    <div class="trik-guide-scroll mt-3">
      <div class="trik-guide-block rumus">
        <div class="text-xs font-extrabold uppercase tracking-wide text-primary">${g.pasalGroups ? 'Peta Kata Kunci' : '📐 Rumus &amp; Pola Kunci'}</div>
        <div class="mt-1 text-sm font-bold text-neutral">${quantitativeText(g.rumus, cat)}</div>
      </div>
      <div class="trik-guide-block">
        <div class="text-xs font-extrabold uppercase tracking-wide text-amber-700">⚡ Inti Cara Cepat</div>
        <p class="mt-1 text-sm leading-relaxed text-neutral">${quantitativeText(g.trikInti, cat)}</p>
      </div>
      ${g.jebakan ? `<div class="trik-guide-block jebakan">
        <div class="trik-wrong-text text-xs font-extrabold uppercase tracking-wide">⚠ Waspada Jebakan</div>
        <p class="mt-1 text-sm leading-relaxed text-neutral">${quantitativeText(g.jebakan, cat)}</p>
      </div>` : ''}
      ${g.pasalGroups ? `<div class="space-y-2">
        ${g.pasalGroups.map(({ title, items }, i) => `<details class="rounded-xl border border-base-300 bg-base-100 px-3" ${i === 0 ? 'open' : ''}>
          <summary class="cursor-pointer py-2.5 text-sm font-extrabold text-neutral">${esc(title)}</summary>
          <dl class="divide-y divide-base-300 border-t border-base-300">
            ${items.map(([pasal, keyword]) => `<div class="py-2">
              <dt class="text-sm font-bold text-primary">${esc(pasal)}</dt>
              <dd class="mt-0.5 text-sm leading-relaxed text-neutral">${esc(keyword)}</dd>
            </div>`).join('')}
          </dl>
        </details>`).join('')}
      </div>` : ''}
      <div class="overflow-hidden rounded-2xl border border-base-300">
        <div class="border-b border-base-300 bg-base-100 px-4 py-3">
          <div class="text-xs font-extrabold uppercase tracking-wide text-primary">📘 Contoh Soal &amp; 3 Cara Penyelesaian</div>
          <p class="mt-1 whitespace-pre-line font-semibold text-neutral">${quantitativeText(g.contoh.q, cat)}</p>
          ${g.contoh.svg ? `<figure class="q-svg mt-2 overflow-auto">${g.contoh.svg}</figure>` : ''}
          <div class="mt-1.5 text-sm font-extrabold text-emerald-700">Jawaban: ${escO(g.contoh.answer, { category: cat })}</div>
        </div>
        ${trikWaysHtml({ category: cat, trikWays: g.contoh.ways })}
      </div>
      ${g.sourceUrl ? `<a href="${esc(g.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="link link-primary text-sm">Baca naskah UUD 1945 di Mahkamah Konstitusi</a>` : ''}
      ${id === 'hafalan-uud' ? '<button type="button" class="btn btn-outline btn-sm" onclick="this.closest(\'dialog\').close(); App.openUudReference()">Buka indeks dan latihan per pasal</button>' : ''}
    </div>
    <div class="modal-action flex-wrap justify-between gap-2">
      <div>${st.done > 0 ? `<button type="button" class="btn btn-ghost btn-xs text-error" onclick="App.resetTrikSetProgress('${group}','${esc(set.id)}')">↺ Reset Progres</button>` : ''}</div>
      <div class="flex flex-wrap gap-2">
        ${st.wrong > 0 ? `<button type="button" class="btn btn-warning btn-sm font-extrabold" onclick="$('#dlg-trik-guide').close(); App.startTrikWrong('${group}','${esc(set.id)}')">🔁 Ulangi Salah (${st.wrong})</button>` : ''}
        <button type="button" class="btn btn-primary btn-sm font-extrabold" onclick="$('#dlg-trik-guide').close(); App.startTrik('${group}','${esc(set.id)}')">▶ Kerjakan (${set.questions.length} Soal)</button>
        <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-trik-guide').close()">Tutup</button>
      </div>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}

function trikAllGuidesBodyHtml(group, query = '') {
  const theme = TRIK_THEMES[group];
  if (!theme) return '';
  const cat = group === 'TRIK_TWK' ? 'TWK' : 'TIU';
  const qNorm = String(query || '').trim().toLowerCase();
  const guided = theme.sets.filter(s => s.guide && (!qNorm || `${s.group} ${s.title} ${s.trickSummary || ''} ${s.guide.rumus} ${s.guide.trikInti}`.toLowerCase().includes(qNorm)));
  const groups = [...new Set(guided.map(s => s.group))];
  return groups.length ? groups.map(grp => `
    <section class="space-y-3">
      <h4 class="trik-sticky-group sticky top-0 rounded-xl px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide">${esc(grp)}</h4>
      ${guided.filter(s => s.group === grp).map(s => `
        <article class="trik-guide-entry rounded-2xl border border-base-300 bg-base-100 p-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-sm font-extrabold text-neutral">${esc(s.title)}</strong>
            <button type="button" class="btn btn-primary btn-xs" onclick="$('#dlg-trik-guide').close(); App.startTrik('${group}','${esc(s.id)}')">▶ Latih</button>
          </div>
          <div class="trik-guide-block rumus text-xs"><b>📐 Rumus:</b> ${quantitativeText(s.guide.rumus, cat)}</div>
          <p class="text-xs leading-relaxed text-neutral"><b>⚡ Inti Cara Cepat:</b> ${quantitativeText(s.guide.trikInti, cat)}</p>
          <div class="overflow-hidden rounded-xl border border-base-300">
            <div class="trik-guide-contoh-head border-b border-base-300 px-3 py-2 text-xs">
              <div class="whitespace-pre-line"><b>Contoh:</b> ${quantitativeText(s.guide.contoh.q, cat)}</div>
              ${s.guide.contoh.svg ? `<figure class="q-svg mt-2 overflow-auto">${s.guide.contoh.svg}</figure>` : ''}
              <div class="mt-1 font-bold text-emerald-700">Jawab: ${escO(s.guide.contoh.answer, { category: cat })}</div>
            </div>
            ${trikWaysHtml({ category: cat, trikWays: s.guide.contoh.ways })}
          </div>
        </article>`).join('')}
    </section>`).join('') : '<div class="rkg-empty">Tidak ada materi trik yang cocok dengan kata kunci tersebut.</div>';
}

function openTrikAllGuides(group, query = '') {
  const theme = TRIK_THEMES[group];
  if (!theme) return;
  const d = planDlg('dlg-trik-guide');
  d.innerHTML = `
  <div class="modal-box trik-guide-modal">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-neutral">📖 Buku Rumus &amp; Trik Cepat (${esc(theme.name)})</h3>
        <p class="mt-0.5 text-xs text-base-content/70">${theme.sets.filter(s => s.guide).length} rumus cepat, inti trik, dan contoh soal langsung terbuka.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-trik-guide').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    <input type="search" value="${esc(query)}" placeholder="Cari trik (mis. akar, kubik, 125, persen, kecepatan, SPLDV)..." class="input input-bordered trik-search-input mt-3 w-full" oninput="App.filterTrikGuides('${group}', this.value)">
    <div id="trik-all-guides-body" class="trik-all-guides-scroll mt-3">${trikAllGuidesBodyHtml(group, query)}</div>
    <div class="modal-action"><button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-trik-guide').close()">Tutup</button></div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}

function renderTrikSets(key, { catalog = false, drafts = activeExamSummaries() } = {}) {
  const { name, sets, summary, methods, featuredGuideId } = TRIK_THEMES[key];
  const cat = key === 'TRIK_TWK' ? 'TWK' : 'TIU';
  const ts = catalog ? null : trikThemeStats(key);
  if (!catalog && ui.trikFilter === 'WEAK' && !ts.weakSets) ui.trikFilter = 'ALL';
  const setList = sets.map(set => ({ set, st: trikSetStats(key, set) })).filter(({ st }) => {
    if (catalog) return true;
    if (ui.trikFilter === 'WEAK') return st.wrong > 0;
    if (ui.trikFilter === 'UNFIN') return !st.mastered;
    if (ui.trikFilter === 'DONE') return st.mastered;
    return true;
  });
  const groups = [...new Set(setList.map(x => x.set.group))];
  const hasGuides = sets.some(s => s.guide);
  const featuredGuide = sets.find(s => s.id === featuredGuideId && s.guide);
  const fBtn = (id, label, warn = false) => `<button type="button" class="rkg-pill ${ui.trikFilter === id ? (warn ? 'on tkp' : 'on twk') : ''}" onclick="App.setTrikFilter('${id}')">${esc(label)}</button>`;
  const header = catalog ? '' : `<div class="mb-2 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-lg font-extrabold text-neutral">${name}</h2>
        <p class="text-sm text-base-content/70">${ts.totalQ} ${summary}. Jawab soal untuk langsung membuka ${methods[0]}, ${methods[1]}, dan ${methods[2]}.</p>
      </div>
    </div>
    <section class="trik-summary-card" aria-label="Progres dan kelemahan ${name}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold uppercase tracking-wide text-primary">Progres &amp; Kelemahan ${name}</span>
        <span class="text-xs font-bold text-neutral">${ts.doneQ}/${ts.totalQ} soal dikerjakan (${ts.pctDone}%)</span>
      </div>
      <div class="lx-track mt-2 !h-2.5" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${ts.pctDone}"><div class="lx-fill" style="width:${ts.pctDone}%"></div></div>
      <div class="trik-summary-metrics">
        <span>Benar: <b>${ts.correctQ}</b></span>
        <span>Kelemahan (Salah): <b class="${ts.wrongQ ? 'trik-wrong-text' : ''}">${ts.wrongQ} soal</b></span>
        <span>Materi Tuntas: <b>${ts.doneSets}/${sets.length}</b></span>
      </div>
      ${(ts.wrongQ > 0 || hasGuides) ? `<div class="mt-3 flex flex-wrap gap-2">
        ${ts.wrongQ > 0 ? `<button type="button" class="btn btn-warning btn-sm font-extrabold" onclick="App.startTrikAllWrong('${key}')">⚡ Ulangi Semua Salah (${ts.wrongQ} soal)</button>` : ''}
        ${featuredGuide ? `<button type="button" class="btn btn-outline btn-sm font-bold" onclick="App.openTrikGuide('${key}','${esc(featuredGuide.id)}')">${icon('book', 'h-4 w-4')} ${esc(featuredGuide.title)}</button>`
        : hasGuides ? `<button type="button" class="btn btn-outline btn-sm font-bold" onclick="App.openTrikAllGuides('${key}')">📖 Buku Rumus &amp; Trik Cepat</button>` : ''}
        ${key === 'TRIK_TIU' ? `<button type="button" class="btn btn-outline btn-sm font-bold" onclick="App.openStart('${ULTRA_META.SKD_TIU.key}')">Tryout TIU 35 soal</button>` : ''}
      </div>` : ''}
    </section>
    <div class="trik-filters" role="group" aria-label="Filter materi ${name}">
      ${fBtn('ALL', `Semua (${sets.length})`)}
      ${fBtn('WEAK', `⚠ Kelemahan (${ts.weakSets})`, true)}
      ${fBtn('UNFIN', `Belum Tuntas (${ts.unfinSets})`)}
      ${fBtn('DONE', `✓ Tuntas (${ts.doneSets})`)}
    </div>`;
  const draftByKey = new Map(drafts.map(draft => [draft.pack.key, draft]));
  const cards = groups.length ? groups.map(group => `<section class="mb-5">
      <h3 class="mb-2.5 text-sm font-extrabold text-neutral">${esc(group)}</h3>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">${setList.filter(x => x.set.group === group).map(({ set, st }) => {
    const last = results[key + '-' + set.id]?.last;
    const draft = draftByKey.get(key + '-' + set.id);
    const cardCls = st.wrong > 0 ? 'materi-card-weak' : st.mastered ? 'trik-card-done' : '';
    const statusBadge = st.wrong > 0
      ? `<span class="materi-weak-badge">⚠ Kelemahan · ${st.wrong} salah</span>`
      : st.mastered
        ? `<span class="trik-done-badge">✓ Tuntas ${st.total}/${st.total}</span>`
        : st.done > 0
          ? `<span class="trik-prog-badge">Progres ${st.done}/${st.total}</span>`
          : `<span class="trik-new-badge">${st.total} soal</span>`;
    return `<article class="trik-set-card ${cardCls}">
          <div>
            <div class="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
              ${statusBadge}
              ${last ? `<span class="text-[0.7rem] font-bold text-base-content/60">Skor terakhir ${last.score}/${last.max}</span>` : ''}
            </div>
            <div class="mv-pair"><div><strong class="trik-set-title">${esc(set.title)}</strong>
            ${set.trickSummary ? `<p class="trik-set-hint">${quantitativeText(set.trickSummary, cat)}</p>` : ''}</div>${MateriVisual.card(set, cat)}</div>
            <div class="lx-track mt-2.5 !h-2" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${st.pctDone}"><div class="lx-fill" style="width:${st.pctDone}%"></div></div>
            <span class="trik-set-stat"><b>${st.done}/${st.total}</b> soal dikerjakan${st.done ? ` · ${st.correct} benar${st.wrong ? ` · <span class="trik-wrong-text font-extrabold">${st.wrong} salah</span>` : ''}` : ''}</span>
          </div>
          <div class="trik-set-actions">
            ${set.guide ? `<button type="button" class="btn btn-outline btn-xs" onclick="App.openTrikGuide('${key}','${esc(set.id)}')">📖 Pelajari</button>` : ''}
            <button type="button" class="btn btn-primary btn-xs font-bold" onclick="App.startTrik('${key}','${esc(set.id)}')">${draft ? `▶ Lanjut (${draft.handled}/${draft.total})` : st.done > 0 ? '▶ Latih Lagi' : '▶ Kerjakan'}</button>
            ${st.wrong > 0 ? `<button type="button" class="btn btn-warning btn-xs font-extrabold" onclick="App.startTrikWrong('${key}','${esc(set.id)}')">🔁 Ulangi Salah (${st.wrong})</button>` : ''}
          </div>
        </article>`;
  }).join('')}</div>
    </section>`).join('') : '<div class="rkg-empty">Tidak ada materi di filter ini.</div>';
  return header + cards;
}

function orderedCoreTopics(topics) {
  const rank = t => {
    const index = window.SKD_CORE?.priorities[t.group]?.indexOf(t.id) ?? -1;
    return index < 0 ? Number.MAX_SAFE_INTEGER : index;
  };
  return MateriVisual.groups([...topics].sort((a, b) => rank(a) - rank(b)));
}
function materiSiblings(t) {
  if (kisi2026.isNonKisiTopic(t)) return NON_KISI_MATERI;
  if (coreLesson(t)) return orderedCoreTopics(MATERI.filter(x => x.group === t.group && coreLesson(x))).flatMap(([, items]) => items);
  const list = MATERI.filter(x => x.theme === t.theme && x.group === t.group &&
    (x.group !== 'SKB' || (x.skbCategory === t.skbCategory && isMateriVisibleForTarget(x))));
  if (t.skbCategory === 'AUDITOR') prioritizeAuditorGuide(list);
  return t.group === 'SKB' ? MateriVisual.groups(list).flatMap(([, items]) => items) : list;
}
function prioritizeAuditorGuide(list) {
  const guide = window.CPNSAuditorTI.guideId;
  list.sort((a, b) => Number(b.id === guide) - Number(a.id === guide));
}
function topicPracticeLabel(t) {
  if (hasLessonBook(t)) {
    const checks = lessonSteps(t).reduce((n, step) => n + (step.quiz?.length || 0), 0);
    const pool = materiPracticePool(t).length;
    const final = t.assessment ? `${pool} soal tes akhir` : `${Math.min(6, pool)} soal tambahan`;
    return [checks && `${checks} soal latihan`, pool && final].filter(Boolean).join(' · ');
  }
  const n = materiPool(t).length;
  return n ? `${n} soal latihan` : 'Panduan belajar · rangkuman';
}

/* Canonical SKD navigation. Source books, exams and their persisted IDs stay
 * intact; only the catalogue joins overlapping material through the taxonomy. */
const SKD_PATTERN_FAMILIES = {
  'tiu-pola-deret-tabel-indeks-lompat': {
    title: 'Suku ke-n dari tabel · beda tetap',
    variants: ['tiu-pola-suku-n-loncat', 'tiu-pola-suku-n-sisip', 'tiu-pola-suku-n-mundur', 'tiu-pola-deret-tabel-mundur-negatif']
  },
  'tiu-pola-deret-tabel-turun-lewati-nol': {
    title: 'Deret menurun · beda negatif',
    variants: ['tiu-pola-suku-n-turun']
  },
  'tiu-pola-deret-selisih-bertingkat': {
    title: 'Selisih bertingkat · beda kedua tetap',
    variants: ['tiu-deret-selisih-antar-suku', 'tiu-pola-deret-tabel-beda-kedua']
  },
  'tiu-pola-deret-selang': {
    title: 'Deret selang-seling · ganjil dan genap',
    variants: ['tiu-pola-deret-tabel-ganjil-genap']
  }
};
const SKD_PATTERN_PARENT = new Map(Object.entries(SKD_PATTERN_FAMILIES).flatMap(([id, family]) =>
  family.variants.map(alias => [alias, id])));
const skdPrimaryPattern = id => SKD_PATTERN_PARENT.get(id) || id;
const skdTopicRoute = (cat, skill) => '#/materi/topik-' + cat + '-' + skill;
const skdTopicId = (cat, skill) => 'topik-' + cat + '-' + skill;
const skdExtraRoute = cat => skdTopicRoute(cat, 'tambahan');
const skdCanonicalKey = id => 'FOKUS-POLA-MATERI-' + skdPrimaryPattern(id);

function skdCanonicalCatalog(cat = 'ALL') {
  return skdSummary.catalog(cat).map(topic => {
    const patterns = topic.patterns.filter(p => !SKD_PATTERN_PARENT.has(p.id)).map(p => {
      const family = SKD_PATTERN_FAMILIES[p.id];
      return { ...p, title: family?.title || p.title, variants: [p, ...(family?.variants || []).map(skdPatterns.get)] };
    });
    return { ...topic, patterns, group: topic.cat, skill: topic.id, id: skdTopicId(topic.cat, topic.id),
      href: skdTopicRoute(topic.cat, topic.id) };
  });
}
/* Presentation-only folders inside official topics. IDs reference the canonical
 * card, not new question classifications. Aliases stay with their parent. */
const SKD_PATTERN_GROUPS = {
  'TWK:nasionalisme': [
    ['persatuan', 'Persatuan dan Partisipasi Warga', [
      'twk-kepentingan-bersama',
      'twk-identitas-bersama',
      'twk-nasionalisme-partisipasi',
      'twk-kritik-berbukti',
    ]],
    ['sejarah', 'Sejarah dan Wawasan Kebangsaan', [
      'twk-makna-sejarah',
      'twk-budaya-dan-globalisasi',
      'twk-nasionalisme-diplomasi',
    ]],
  ],
  'TWK:integritas': [
    ['konflik', 'Konflik Kepentingan', [
      'twk-keputusan-imparsial',
      'twk-pemberian-terkait-jabatan',
      'twk-integritas-netralitas',
    ]],
    ['akuntabilitas', 'Kejujuran dan Akuntabilitas', [
      'twk-temuan-dan-bukti',
      'twk-jejak-koreksi',
    ]],
    ['etika', 'Etika Jabatan', [
      'twk-integritas-nilai-etik',
      'twk-integritas-rahasia',
    ]],
  ],
  'TWK:bela-negara': [
    ['landasan', 'Landasan dan Nilai Bela Negara', [
      'twk-bela-dasar-hukum',
      'twk-bela-nilai-tindakan',
    ]],
    ['ketahanan', 'Ancaman dan Ketahanan Nasional', [
      'twk-bela-respons-ancaman',
      'twk-bela-gotong-royong',
      'twk-bela-literasi-informasi',
    ]],
  ],
  'TWK:konsensus': [
    ['pancasila', 'Pancasila', [
      'twk-pancasila-penerapan',
      'twk-pancasila-nilai',
      'twk-pancasila-kedudukan',
      'twk-pancasila-perumusan',
      'twk-pancasila-simbol',
    ]],
    ['konstitusi', 'Konstitusi dan Sistem Pemerintahan', [
      'twk-uud-amendemen',
      'twk-uud-kedaulatan',
      'twk-uud-struktur',
      'twk-bentuk-negara',
      'twk-tatanan-negara',
    ]],
    ['lembaga', 'Lembaga dan Kewenangan Negara', [
      'twk-uud-lembaga',
      'twk-uji-norma',
      'twk-uud-presiden',
      'twk-hierarki-norma',
    ]],
    ['hak', 'Hak Konstitusional', [
      'twk-uud-ham',
      'twk-uud-hak-sosial',
    ]],
    ['nkri', 'NKRI dan Otonomi Daerah', [
      'twk-nkri-laut',
      'twk-kesatuan-dan-otonomi',
      'twk-otonomi-urusan',
      'twk-ketahanan-gatra',
    ]],
    ['bhinneka', 'Bhinneka Tunggal Ika', [
      'twk-bhinneka-dalam-layanan',
      'twk-persatuan-dalam-keputusan',
    ]],
  ],
  'TWK:bahasa': [
    ['bacaan', 'Penalaran Bacaan', [
      'twk-ide-pokok',
      'twk-bukti-teks',
      'twk-pertanyaan-wacana',
      'twk-banding-wacana',
    ]],
    ['kaidah', 'Kaidah Bahasa Indonesia', [
      'twk-bahasa-kedudukan',
      'twk-sunting-konteks',
      'twk-bahasa-kalimat-efektif',
      'twk-bahasa-tanda-baca',
    ]],
  ],
  'TIU:silogisme': [
    ['kuantor', 'Kuantor dan Himpunan', [
      'tiu-pola-silogisme-semua',
      'tiu-pola-silogisme-sebagian',
      'tiu-pola-silogisme-terpisah',
      'tiu-pola-silogisme-sebagian-negatif',
      'tiu-pola-silogisme-irisan-belum-pasti',
      'tiu-pola-silogisme-konversi-sebagian',
      'tiu-silogisme-anggota-kelompok',
      'tiu-silogisme-tiga-premis',
    ]],
    ['implikasi', 'Implikasi Logika', [
      'tiu-pola-silogisme-ponens',
      'tiu-pola-silogisme-tollens',
      'tiu-pola-silogisme-rantai',
      'tiu-pola-silogisme-ekuivalensi',
      'tiu-pola-logika-lanjutan-syarat-hanya-jika',
      'tiu-silogisme-syarat-kasus',
    ]],
    ['jebakan', 'Jebakan Logika', [
      'tiu-pola-silogisme-invers',
      'tiu-pola-silogisme-konvers',
      'tiu-pola-logika-lanjutan-gagal-implikasi',
    ]],
    ['negasi', 'Negasi dan Disjungsi', [
      'tiu-pola-silogisme-atau',
      'tiu-pola-silogisme-de-morgan',
      'tiu-pola-silogisme-negasi-semua',
      'tiu-pola-logika-lanjutan-negasi-ada',
      'tiu-pola-logika-lanjutan-implikasi-atau',
    ]],
  ],
  'TIU:induktif': [
    ['simpulan', 'Simpulan Berdasarkan Data', [
      'tiu-pola-induktif-sampel',
      'tiu-induktif-batas-klaim',
      'tiu-pola-induktif-dua-hasil',
      'tiu-pola-induktif-prediksi',
    ]],
    ['hubungan', 'Hubungan dan Kesamaan', [
      'tiu-pola-induktif-pengganggu',
      'tiu-pola-induktif-analogi',
    ]],
    ['argumen', 'Pengujian Argumen', [
      'tiu-induktif-memperkuat',
      'tiu-induktif-memperlemah',
    ]],
  ],
  'TIU:analitis': [
    ['urutan', 'Urutan dan Posisi', [
      'tiu-pola-analitis-urutan',
      'tiu-pola-analitis-jarak',
      'tiu-pola-analitis-lingkaran',
      'tiu-pola-logika-lanjutan-jadwal-pasti',
      'tiu-analitis-peringkat',
    ]],
    ['pencocokan', 'Pencocokan Data', [
      'tiu-pola-analitis-cocok',
      'tiu-pola-analitis-tiga-data-jadwal-tugas',
      'tiu-pola-analitis-tiga-data-ruangan-divisi',
      'tiu-pola-analitis-tiga-data-tugas-berantai',
    ]],
    ['batasan', 'Pemilihan dan Batasan', [
      'tiu-pola-analitis-tim',
      'tiu-pola-analitis-tiga-data-batas-slot',
      'tiu-pola-analitis-tiga-data-uji-kondisi',
    ]],
  ],
  'TIU:berhitung': [
    ['akar', 'Akar dan Bentuk Radikal', [
      'tiu-pola-berhitung-akar-bertingkat',
      'tiu-pola-berhitung-bentuk-dua-akar',
      'tiu-pola-berhitung-selisih-dua-akar',
      'tiu-pola-berhitung-radikal-sejenis',
      'tiu-pola-berhitung-akar-tanda',
      'tiu-pola-berhitung-rasionalisasi',
    ]],
    ['dasar', 'Operasi Dasar, KPK dan FPB', [
      'tiu-berhitung-operasi-dasar',
      'tiu-pola-berhitung-kpk',
      'tiu-pola-berhitung-fpb',
    ]],
    ['pecahan', 'Pecahan, Desimal dan Persentase', [
      'tiu-pola-berhitung-pecahan-campuran',
      'tiu-pola-berhitung-bagi-pecahan',
      'tiu-pola-berhitung-desimal-berulang',
      'tiu-berhitung-persentase',
      'tiu-berhitung-teleskopik',
    ]],
    ['perkalian', 'Perkalian Cepat dan Kesetaraan', [
      'tiu-pola-berhitung-selisih-kuadrat',
      'tiu-pola-berhitung-dua-perkalian',
      'tiu-pola-hasil-kali-ganda',
      'tiu-pola-hasil-kali-tukar',
      'tiu-pola-hasil-kali-ratusan',
      'tiu-pola-hasil-kali-hilang',
    ]],
    ['pembagian', 'Pembagian dan Rasio', [
      'tiu-pola-hasil-bagi-kecil',
      'tiu-pola-hasil-bagi-silang',
      'tiu-pola-hasil-bagi-skala',
      'tiu-pola-hasil-bagi-pembagi',
      'tiu-pola-hasil-bagi-satuan',
    ]],
    ['aljabar', 'Aljabar dan Pangkat', [
      'tiu-pola-berhitung-pangkat-sama',
      'tiu-pola-numerik-terapan-lanjutan-operator',
      'tiu-berhitung-persamaan',
      'tiu-berhitung-pertidaksamaan',
    ]],
    ['geometri', 'Geometri dan Ukuran Bangun', [
      'tiu-berhitung-geometri',
      'tiu-pola-hasil-kali-luas',
    ]],
    ['statistika', 'Statistika', [
      'tiu-pola-numerik-terapan-lanjutan-modus',
      'tiu-berhitung-statistik',
    ]],
  ],
  'TIU:deret': [
    ['aritmetika-geometri', 'Aritmetika dan Geometri', [
      'tiu-pola-deret-beda',
      'tiu-pola-deret-tabel-turun-lewati-nol',
      'tiu-pola-deret-selisih-bertingkat',
      'tiu-deret-geometri',
      'tiu-pola-deret-rasio-negatif',
    ]],
    ['campuran', 'Operasi Campuran', [
      'tiu-pola-deret-siklus',
      'tiu-deret-kali-tambah',
      'tiu-pola-suku-n-pengali',
      'tiu-pola-deret-dua-pendahulu',
    ]],
    ['berselang', 'Deret Berselang', [
      'tiu-pola-deret-selang',
      'tiu-deret-tiga-larik',
      'tiu-deret-larik-pangkat',
      'tiu-pola-deret-tabel-siklus-dua',
      'tiu-pola-deret-tabel-siklus-tiga',
    ]],
    ['pangkat-prima', 'Pangkat dan Bilangan Prima', [
      'tiu-pola-deret-kuadrat-koreksi',
      'tiu-deret-kubik',
      'tiu-deret-selisih-kuadrat',
      'tiu-deret-selisih-prima',
    ]],
    ['suku-jumlah', 'Suku ke-n dan Jumlah Deret', [
      'tiu-pola-deret-tabel-indeks-lompat',
      'tiu-pola-deret-tabel-cari-indeks',
      'tiu-deret-jumlah-aritmetika',
      'tiu-deret-jumlah-ke-suku',
      'tiu-deret-rumus-indeks',
    ]],
    ['kotak', 'Kotak Angka dan Piramida', [
      'tiu-pola-kotak-angka-jumlah-konstan',
      'tiu-pola-kotak-angka-selisih-lalu-kali',
      'tiu-pola-kotak-angka-produk-koreksi',
      'tiu-pola-kotak-angka-piramida-jumlah',
      'tiu-pola-kotak-angka-dua-arah-aritmetika',
      'tiu-pola-kotak-angka-diagonal-sama',
      'tiu-deret-tabel-baris-kolom',
    ]],
  ],
  'TIU:perbandingan': [
    ['rasio', 'Rasio dan Faktor', [
      'tiu-pola-perbandingan-kali-silang',
      'tiu-pola-perbandingan-faktor-bersama',
      'tiu-pola-numerik-terapan-lanjutan-rasio-berantai',
      'tiu-banding-senilai-berbalik',
    ]],
    ['data', 'Perbandingan Data dan Satuan', [
      'tiu-pola-perbandingan-tiga-laju',
      'tiu-banding-tiga-data',
      'tiu-banding-persentase-sepadan',
      'tiu-banding-besaran-dan-satuan',
    ]],
    ['aljabar', 'Perbandingan Aljabar', [
      'tiu-pola-perbandingan-akar',
      'tiu-pola-perbandingan-tanda-belum-pasti',
      'tiu-banding-selisih-kuadrat',
      'tiu-banding-pangkat-sepangkat',
      'tiu-banding-pecahan-sekawan',
    ]],
  ],
  'TIU:cerita': [
    ['jarak', 'Jarak, Kecepatan dan Waktu', [
      'tiu-pola-cerita-menyusul',
      'tiu-pola-cerita-lanjutan-papasan-terlambat',
      'tiu-pola-cerita-lanjutan-rata-pulang-pergi',
      'tiu-cerita-jarak-kecepatan',
    ]],
    ['pekerjaan', 'Pekerjaan dan Produktivitas', [
      'tiu-pola-cerita-kerja-bertahap',
      'tiu-pola-cerita-lanjutan-target-setelah-jeda',
      'tiu-pola-numerik-terapan-lanjutan-pakan',
    ]],
    ['debit', 'Debit, Kapasitas dan Campuran', [
      'tiu-pola-cerita-lanjutan-isi-pipa-neto',
      'tiu-pola-cerita-lanjutan-kapasitas-dua-keadaan',
      'tiu-pola-cerita-campuran',
    ]],
    ['keuangan', 'Persentase dan Keuangan', [
      'tiu-pola-cerita-persen-balik',
      'tiu-pola-cerita-persen-bertahap',
      'tiu-pola-cerita-lanjutan-markup-rabat',
      'tiu-cerita-bunga',
    ]],
    ['rasio', 'Rasio dan Persamaan', [
      'tiu-pola-cerita-rasio-usia',
      'tiu-cerita-rasio-sepadan',
      'tiu-pola-cerita-lanjutan-dua-paket-harga',
      'tiu-cerita-total-sisa',
    ]],
    ['data', 'Data dan Himpunan', [
      'tiu-pola-cerita-rata-tertimbang',
      'tiu-pola-cerita-lanjutan-tepat-dua-kelompok',
      'tiu-cerita-tabel-opsi',
    ]],
    ['geometri', 'Geometri Terapan', [
      'tiu-pola-cerita-skala',
      'tiu-pola-numerik-terapan-lanjutan-bangun-gabungan',
      'tiu-cerita-ukuran-bangun',
    ]],
  ],
  'TIU:serial': [
    ['rotasi', 'Rotasi dan Arah', [
      'tiu-pola-serial-putar-tetap',
      'tiu-pola-serial-warna-arah',
      'tiu-serial-dua-jarum',
    ]],
    ['posisi', 'Perpindahan Posisi', [
      'tiu-pola-serial-sudut',
      'tiu-serial-kuadran-dan-arsiran',
      'tiu-serial-tepi-bingkai',
    ]],
    ['jumlah', 'Jumlah, Bentuk dan Lapisan', [
      'tiu-pola-serial-jumlah',
      'tiu-pola-serial-bentuk-siklus',
      'tiu-serial-sisi-bertambah',
      'tiu-serial-titik-dan-warna',
      'tiu-serial-lapisan-bertambah',
    ]],
    ['kombinasi', 'Kombinasi Perubahan', [
      'tiu-serial-jumlah-sisi-warna-arah',
      'tiu-serial-rotasi-dan-jumlah',
    ]],
  ],
  'TIU:analogi-gambar': [
    ['rotasi', 'Rotasi, Refleksi dan Posisi', [
      'tiu-pola-analogi-putar',
      'tiu-pola-analogi-cermin-datar',
      'tiu-pola-analogi-sudut-seberang',
      'tiu-analogi-cermin-tegak',
    ]],
    ['warna', 'Warna dan Lapisan', [
      'tiu-pola-analogi-lapis-dua',
      'tiu-analogi-cermin-dan-warna',
      'tiu-analogi-tukar-lapisan',
      'tiu-analogi-bungkus-luar',
    ]],
    ['bentuk', 'Transformasi Bentuk dan Jumlah', [
      'tiu-pola-analogi-jumlah-bentuk',
      'tiu-analogi-sisi-jadi-titik',
      'tiu-analogi-urai-bentuk',
    ]],
  ],
  'TIU:matriks': [
    ['gabungan', 'Operasi Gabungan Gambar', [
      'tiu-pola-matriks-xor',
      'tiu-pola-matriks-union',
      'tiu-pola-matriks-intersection',
    ]],
    ['baris-kolom', 'Hubungan Baris dan Kolom', [
      'tiu-pola-matriks-jumlah',
      'tiu-pola-matriks-baris-kolom',
      'tiu-matriks-rotasi-atribut',
      'tiu-matriks-berkembang',
    ]],
  ],
  'TKP:pelayanan': [
    ['hak', 'Hak dan Kebutuhan Masyarakat', [
      'tkp-antrean',
      'tkp-akses',
      'tkp-pelayanan-kebutuhan-warga',
    ]],
    ['keluhan', 'Keluhan dan Gangguan Layanan', [
      'tkp-keluhan',
      'tkp-batas',
    ]],
    ['administrasi', 'Administrasi Pelayanan', [
      'tkp-status',
      'tkp-syarat',
    ]],
  ],
  'TKP:jejaring': [
    ['kolaborasi', 'Koordinasi dan Kolaborasi', [
      'tkp-peran',
      'tkp-mitra',
      'tkp-penghubung',
      'tkp-kapasitas',
    ]],
    ['masalah', 'Penyelesaian Masalah Tim', [
      'tkp-versi',
      'tkp-sengketa',
    ]],
  ],
  'TKP:sosial-budaya': [
    ['adaptasi', 'Adaptasi dan Komunikasi', [
      'tkp-bahasa',
      'tkp-waktu',
      'tkp-nama',
      'tkp-sosbud-adaptasi-toleransi',
    ]],
    ['inklusi', 'Inklusi dan Kesetaraan', [
      'tkp-forum',
      'tkp-ejekan',
      'tkp-ruang',
    ]],
  ],
  'TKP:adaptasi-tik': [
    ['keamanan', 'Keamanan Informasi', [
      'tkp-akses-data',
      'tkp-pesan',
      'tkp-salinan',
    ]],
    ['teknologi', 'Penerapan Teknologi', [
      'tkp-rilis',
      'tkp-tik-adaptasi-alat',
    ]],
    ['validasi', 'Validasi Data dan AI', [
      'tkp-ringkasan',
      'tkp-ganda',
    ]],
  ],
  'TKP:profesionalisme': [
    ['manajemen', 'Manajemen Pekerjaan', [
      'tkp-benturan',
      'tkp-bahan',
      'tkp-terlambat',
      'tkp-serah',
    ]],
    ['etika', 'Etika dan Kepatuhan', [
      'tkp-titipan',
      'tkp-profesionalisme-kepatuhan',
      'tkp-profesionalisme-kerahasiaan',
      'tkp-temuan',
    ]],
    ['inisiatif', 'Inisiatif dan Pengembangan Diri', [
      'tkp-profesionalisme-inisiatif',
      'tkp-profesionalisme-pengembangan',
    ]],
    ['kendali', 'Pengendalian Diri', [
      'tkp-profesionalisme-kendali-diri',
      'tkp-profesionalisme-refleksi-pribadi',
    ]],
  ],
  'TKP:antiradikalisme': [
    ['identifikasi', 'Identifikasi dan Verifikasi Informasi', [
      'tkp-pesan-benci',
      'tkp-isu',
      'tkp-materi',
    ]],
    ['toleransi', 'Toleransi dan Pencegahan', [
      'tkp-label',
      'tkp-radikal-dialog-dan-pencegahan',
    ]],
    ['risiko', 'Penanganan Risiko', [
      'tkp-keselamatan',
      'tkp-paksaan',
    ]],
  ],
};

const SKD_GROUP_BY_PATTERN = new Map(Object.values(SKD_PATTERN_GROUPS).flatMap(groups =>
  groups.flatMap(([id, title, ids]) => ids.map(pattern => [pattern, { id, title }]))));
const skdPatternGroup = id => SKD_GROUP_BY_PATTERN.get(skdPrimaryPattern(id));

function skdCanonicalPatternGroups(topic, patterns = topic.patterns) {
  const remaining = new Map(patterns.map(p => [p.id, p]));
  const groups = (SKD_PATTERN_GROUPS[topic.cat + ':' + topic.skill] || []).map(([id, title, ids]) => {
    const members = ids.flatMap(id => {
      const pattern = remaining.get(id);
      remaining.delete(id);
      return pattern ? [pattern] : [];
    });
    return { id, title, patterns: members };
  }).filter(group => group.patterns.length);
  // Newly registered patterns remain reachable even before their folder is curated.
  if (remaining.size) groups.push({ id: 'lainnya', title: 'Pola lainnya', patterns: [...remaining.values()] });
  return groups;
}

// View state only: never write to progress, scores, saved answers or planning.
const canonicalOpenGroups = new Map();
function skdCanonicalGroupEvidence(group, evidence) {
  const rows = group.patterns.map(p => skdFamilyEvidence(p, evidence));
  const weak = rows.filter(r => r.weak).length;
  const ready = rows.filter(r => r.ready).length;
  const measured = rows.filter(r => r.measured === r.total).length;
  const total = rows.length;
  const status = weak ? 'weak' : ready === total ? 'ready' : rows.some(r => r.measured) ? 'sample' : 'unseen';
  const label = weak ? `${weak} perlu dilatih` : ready === total ? 'Semua cukup mahir'
    : ready ? `${ready}/${total} cukup mahir` : measured ? `${measured}/${total} terukur`
    : status === 'sample' ? 'Bukti terbatas' : 'Belum terukur';
  return { weak, ready, measured, total, status, label };
}
function skdCanonicalGroupList(topic, evidence, patterns = topic.patterns, scope = 'materi') {
  const key = topic.id + ':' + scope;
  const groups = skdCanonicalPatternGroups(topic, patterns).map(group => ({
    ...group, state: skdCanonicalGroupEvidence(group, evidence)
  }));
  const initial = groups.find(group => group.state.weak) || groups[0];
  const open = canonicalOpenGroups.get(key) || new Set(initial ? [initial.id] : []);
  return `<div class="canonical-pattern-groups" data-canonical-group-scope="${escText(key)}">
    ${groups.map(g => `<details class="canonical-pattern-group" data-canonical-group="${escText(g.id)}" data-status="${g.state.status}"${open.has(g.id) ? ' open' : ''}>
      <summary class="canonical-pattern-group-toggle" onclick="App.rememberCanonicalGroups(this)">
        <span class="canonical-group-copy"><strong>${esc(g.title)}</strong><small>${g.patterns.length} pola · ${esc(g.state.label)}</small></span>
        <span class="canonical-group-chevron" aria-hidden="true"></span>
      </summary>
      <div class="canonical-pattern-list">${g.patterns.map(p => skdCanonicalPatternCard(p, evidence)).join('')}</div>
    </details>`).join('')}
  </div>`;
}
function rememberCanonicalGroups(summary) {
  const clicked = summary.parentElement, list = clicked.parentElement;
  // A native summary click fires before details toggles, including keyboard activation.
  canonicalOpenGroups.set(list.dataset.canonicalGroupScope, new Set([...list.children]
    .filter(d => d === clicked ? !d.open : d.open).map(d => d.dataset.canonicalGroup)));
}
function skdCanonicalRememberPattern(topic, pattern) {
  const group = skdCanonicalPatternGroups(topic).find(g => g.patterns.some(p => p.id === pattern.id));
  if (!group) return;
  const key = topic.id + ':materi';
  const open = canonicalOpenGroups.get(key) || new Set();
  open.add(group.id);
  canonicalOpenGroups.set(key, open);
}
function skdPatternGroupPath(id) {
  const group = skdPatternGroup(id);
  return group ? esc(group.title) + ' › ' : '';
}

function skdCanonicalExtras(cat = 'ALL') {
  return ['TWK', 'TIU', 'TKP'].filter(c => cat === 'ALL' || c === cat).map(c => ({
    id: skdTopicId(c, 'tambahan'), cat: c, group: c, title: c + ' Tambahan',
    href: skdExtraRoute(c)
  }));
}
function skdCanonicalPattern(id) {
  const p = skdPatterns.get(id);
  return p && skdCanonicalCatalog(p.cat).find(t => t.skill === p.skill)?.patterns.find(x => x.id === skdPrimaryPattern(id));
}
let canonicalSourcesCache;
function skdCanonicalSources() {
  if (canonicalSourcesCache) return canonicalSourcesCache;
  const topics = new Map(), patterns = new Map();
  const add = (cat, skill, id, patternId) => {
    const t = findTopicById(id);
    if (!t || kisi2026.isNonKisiTopic(t) || !skdStudy.syllabus[cat]?.some(r => r[0] === skill)) return;
    const key = cat + ':' + skill;
    if (!topics.has(key)) topics.set(key, new Set());
    topics.get(key).add(id);
    if (patternId) {
      if (!patterns.has(patternId)) patterns.set(patternId, new Set());
      patterns.get(patternId).add(id);
    }
  };
  for (const [cat, rows] of Object.entries(skdStudy.syllabus))
    for (const [skill, , ...ids] of rows) ids.forEach(id => add(cat, skill, id));
  skdPatterns.entries.forEach(p => add(p.cat, p.skill, p.topicId, p.id));
  for (const q of planQIndex().values()) {
    const p = skdPatterns.of(q);
    if (p) add(p.cat, p.skill, q.materiId, p.id);
  }
  // Older material uses workshop questions, families or section quizzes rather
  // than explicit materiId. Follow its actual question classification.
  for (const t of MATERI.filter(t => ['TWK','TIU','TKP','SKD'].includes(t.group))) {
    const associated = [...topics.values()].some(ids => ids.has(t.id));
    for (const q of [...customQuestions(t), ...referenceLessonSteps(t).flatMap((st, i) => inlineLessonQuestions(t, st, i)),
      ...(!associated ? materiPool(t) : [])]) {
      const p = skdPatterns.of(q);
      if (p) add(p.cat, p.skill, t.id, p.id);
    }
  }
  canonicalSourcesCache = { topics, patterns };
  return canonicalSourcesCache;
}
function skdCanonicalEvidence(cat, runs = skdCoverageRuns()) {
  const { history } = skdPatternHistory(cat, runs);
  const notes = skdPatternPreviousIssues(cat, history);
  return new Map(skdPatterns.entries.filter(p => p.cat === cat).map(p => {
    const seen = history.get(p.id);
    const { result, status } = patternAssessment(seen, notes.get(p.id));
    return [p.id, { score: result, status }];
  }));
}
function skdFamilyEvidence(p, evidence) {
  const rows = p.variants.map(v => evidence.get(v.id));
  const weak = rows.filter(r => r.status.key === 'weak').length;
  const measured = rows.filter(r => r.score.count).length;
  const ready = rows.every(r => r.status.key === 'ready');
  const last = results[skdCanonicalKey(p.id)]?.last;
  const status = weak ? 'weak' : ready ? 'ready' : measured ? 'sample' : 'unseen';
  const label = weak ? 'Perlu dilatih' : ready ? 'Cukup mahir' : measured ? 'Bukti terbatas' : last ? 'Sudah latihan · belum terukur' : 'Belum terukur';
  return { weak, measured, total: rows.length, ready, status, label, last };
}
function skdCanonicalTopicArt(t) {
  const source = findTopicById(skdStudy.syllabus[t.cat]?.find(r => r[0] === t.skill)?.[2]);
  return source ? MateriVisual.card(source) : MateriVisual.card({ id: t.cat.toLowerCase() + '-tambahan', title: t.title, group: t.cat });
}
function skdCanonicalTopicCard(t, evidence, topicWeak = false) {
  const rows = t.patterns.map(p => skdFamilyEvidence(p, evidence));
  const measured = rows.filter(r => r.measured === r.total).length, weak = rows.filter(r => r.weak).length;
  const ready = rows.filter(r => r.ready).length;
  const total = rows.length;
  return `<article class="study-topic-card canonical-topic-card">
    <a href="${t.href}" data-canonical-topic="${t.id}" class="canonical-topic-link">
      <span class="canonical-card-badges"><span class="badge ${catStyle(t.cat).badge}">${t.cat}</span>${weak ? `<span class="materi-weak-badge">⚠ ${weak} pola perlu latihan</span>` : topicWeak ? '<span class="materi-weak-badge">Topik perlu ditinjau</span>' : ''}</span>
      <span class="mv-pair"><span><strong class="mv-title">${esc(t.title)}</strong><small>${total} pola belajar</small></span>${skdCanonicalTopicArt(t)}</span>
      <span class="study-topic-progress"><span class="lx-track !h-2.5" role="progressbar" aria-label="Pola cukup mahir" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${ready}"><span class="lx-fill block" style="width:${total ? ready / total * 100 : 0}%"></span></span><small>${ready}/${total} mahir</small></span>
      <small>${measured}/${total} pola terukur</small>
    </a>${materiFavoriteButton(t)}
  </article>`;
}
function skdCanonicalExtraCard(t) {
  return `<article class="study-topic-card canonical-topic-card">
    <a href="${t.href}" data-canonical-extra="${t.id}" class="canonical-topic-link">
      <span class="canonical-card-badges"><span class="badge ${catStyle(t.cat).badge}">${t.cat}</span></span>
      <span class="mv-pair"><span><strong class="mv-title">${esc(t.title)}</strong><small>Pengayaan dan koleksi latihan</small></span>${skdCanonicalTopicArt(t)}</span>
      <small>Pola terkait · koleksi sumber</small>
    </a>${materiFavoriteButton(t)}
  </article>`;
}
function skdCanonicalList(group) {
  const runs = skdCoverageRuns();
  const cats = ['TWK','TIU','TKP'].filter(cat => !['TWK','TIU','TKP'].includes(group) || group === cat);
  const sections = cats.map(cat => {
    const evidence = skdCanonicalEvidence(cat, runs);
    const weakTopics = new Set(skdTopicOverview(cat, runs).filter(r => r.status === 'weak').map(r => r.skill));
    const rows = skdCanonicalCatalog(cat).filter(t => group !== 'WEAK' || weakTopics.has(t.skill) ||
      t.patterns.some(p => skdFamilyEvidence(p, evidence).weak));
    if (!rows.length && group === 'WEAK') return '';
    const extra = group !== 'WEAK' ? skdCanonicalExtraCard(skdCanonicalExtras(cat)[0]) : '';
    return `<section class="mv-group"><h2>${cat} · Topik <span>${rows.length}</span></h2><div class="canonical-grid">${rows.map(t => skdCanonicalTopicCard(t, evidence, weakTopics.has(t.skill))).join('')}${extra}</div></section>`;
  }).join('');
  return sections || '<div class="rkg-empty">Belum ada pola yang tercatat perlu dilatih.</div>';
}
function skdCanonicalPatternCard(p, evidence) {
  const s = skdFamilyEvidence(p, evidence);
  const link = skdPatternLink(p);
  return `<a class="canonical-pattern-card" data-canonical-pattern="${p.id}" data-status="${s.status}" href="${link}">
    ${skdPatternArt(p)}<span class="canonical-pattern-info"><strong>${esc(p.title)}</strong><small>${esc(s.label)}${p.variants.length > 1 ? ` · ${p.variants.length} variasi` : ''}</small></span>
    <span class="canonical-pattern-arrow" aria-hidden="true">›</span>
  </a>`;
}
function skdCanonicalSourceLinks(ids) {
  return [...new Set(ids)].map(findTopicById).filter(t => t && !kisi2026.isNonKisiTopic(t)).map(t => {
    const progress = lessonProgress(t);
    return `<a class="canonical-source-link" href="#/materi/${encodeURIComponent(t.id)}"><span><b>${esc(t.title)}</b><small>${esc(t.theme || 'Materi pendalaman')} · ${progress.done}/${progress.total} langkah</small></span><span aria-hidden="true">›</span></a>`;
  }).join('');
}
function skdCanonicalSourceDisclosure(ids, label = 'Materi pendalaman & sumber terkait') {
  const links = skdCanonicalSourceLinks(ids);
  return links ? `<details class="canonical-sources"><summary>${label}</summary>${links}</details>` : '';
}
function renderSkdCanonicalTopic(cat, skill, patternId, format) {
  const topic = skdCanonicalCatalog(cat).find(t => t.skill === skill);
  if (skill === 'tambahan') return renderSkdCanonicalExtra(cat);
  if (!topic) return renderMateri(null);
  ui.materiTab = 'SKD'; ui.materiGroup = cat;
  const evidence = skdCanonicalEvidence(cat);
  const selected = patternId && topic.patterns.find(p => p.id === skdPrimaryPattern(patternId));
  const back = '<a class="canonical-back" href="#/materi/skd">‹ Materi SKD</a>';
  if (selected) {
    const p = selected, s = skdFamilyEvidence(p, evidence);
    const variant = p.variants.find(v => v.id === patternId) || p.variants[0];
    skdCanonicalRememberPattern(topic, p);
    const group = skdPatternGroup(p.id);
    const source = skdCanonicalSources();
    const ids = new Set([variant.topicId, ...(source.patterns.get(variant.id) || [])]);
    const packKey = skdCanonicalKey(p.id);
    const formats = skdVisualLesson.variants(variant, canonicalPatternPool(p));
    const current = formats.find(row => row.format === format) || formats[0];
    const quick = current?.exercises.find(q => !seenBefore(q)) || current?.exercises[0];
    const count = Math.min(5, (current?.exercises.length || 0) - Number(Boolean(quick)));
    const last = s.last ? `<p class="canonical-meta">Latihan terakhir keluarga pola · <b>${s.last.score}/${s.last.max} poin</b></p>` : '';
    const row = evidence.get(variant.id);
    const href = skdPatternLink(variant);
    const choices = p.variants.length > 1 ? `<nav class="skd-lesson-filters" aria-label="Jenis soal">
      <span>Jenis soal</span><div>${p.variants.map(v => `<a href="${skdPatternLink(v)}"${v.id === variant.id ? ' aria-current="page"' : ''}>${esc(v.title)}</a>`).join('')}</div>
    </nav>` : '';
    const forms = formats.length > 1 ? `<nav class="skd-lesson-filters" aria-label="Bentuk penyajian soal">
      <span>Bentuk soal</span><div>${formats.map(row => `<a href="${href}/bentuk-${row.format}"${row === current ? ' aria-current="page"' : ''}>${skdVisualLesson.labels[row.format]}</a>`).join('')}</div>
    </nav>` : '';
    shell('materi', `<div class="canonical-detail">
      <a class="canonical-back" href="${topic.href}">‹ ${esc(topic.title)}</a>
      <header class="canonical-hero"><div><small>${cat} / ${esc(topic.title)}${group ? ' / ' + esc(group.title) : ''}</small><h1>${esc(p.title)}</h1><span class="canonical-status" data-status="${s.status}">${esc(s.label)}</span></div>${skdPatternArt(p)}</header>
      ${last}${renderExamResumeCard(d => d.pack.key === packKey, 'mb-3')}
      ${choices}${forms}
      ${row.score.count ? `<p class="canonical-meta">${skdPatternScoreLabel(cat, row.score)} pada penilaian terakhir untuk jenis soal ini</p>` : ''}
      ${current ? skdVisualLesson.worked(variant, current.example) : '<p class="canonical-lesson">Contoh dan latihan untuk jenis soal ini belum tersedia.</p>'}
      ${quick ? skdVisualLesson.quickCheck(quick) : ''}
      ${count > 0 ? `<button type="button" class="btn btn-primary canonical-practice" data-check-id="${escText(quick?.id)}" onclick="App.startCanonicalPatternPractice('${variant.id}', '${current.format}', this.dataset.checkId)">Latih pola ini · ${count} soal</button>` : ''}
      ${skdCanonicalSourceDisclosure(ids)}
      <a class="btn btn-outline w-full" href="${topic.href}">Pilih pola lain</a>
    </div>`);
    return;
  }
  const source = skdCanonicalSources();
  shell('materi', `<div class="canonical-detail">
    ${back}
    <header class="canonical-hero"><div><small>${cat}</small><h1>${esc(topic.title)}</h1><p>${skdCanonicalPatternGroups(topic).length} kelompok · ${topic.patterns.length} pola</p></div>${skdCanonicalTopicArt(topic)}</header>
    <p class="canonical-topic-lead">${escText(skdStudy.nextStep[skill])}</p>
    ${skdCanonicalGroupList(topic, evidence)}
    ${cat === 'TWK' && skill === 'konsensus' ? `<a class="canonical-source-link" href="${UUD_INDEX}"><span><b>Indeks Pasal UUD 1945</b><small>Bunyi resmi dan latihan per pasal</small></span><span aria-hidden="true">›</span></a>` : ''}
    ${skdCanonicalSourceDisclosure(source.topics.get(cat + ':' + skill) || [])}
  </div>`);
}
function renderSkdCanonicalExtra(cat) {
  if (!['TWK','TIU','TKP'].includes(cat)) return renderMateri(null);
  ui.materiTab = 'SKD'; ui.materiGroup = cat;
  const source = skdCanonicalSources(), evidence = skdCanonicalEvidence(cat);
  const collections = ['AKURAT!', 'E-BOOK', ...(cat === 'TIU' ? ['Pola TIU'] : []),
    ...Object.values(TRIK_THEMES).filter(t => t.name.includes(cat)).map(t => t.name)];
  const books = MATERI.filter(t => t.group === cat || t.group === 'SKD');
  const themes = new Set(collections);
  const sourceSet = new Set([...source.topics.entries()].filter(([key]) => key.startsWith(cat + ':')).flatMap(([, ids]) => [...ids]));
  const groups = skdCanonicalCatalog(cat).map(t => {
    const patterns = t.patterns.filter(p => p.variants.some(v => [...(source.patterns.get(v.id) || []), v.topicId].some(id => themes.has(findTopicById(id)?.theme))));
    return patterns.length ? `<details class="canonical-sources"><summary>${esc(t.title)} · ${patterns.length} pola</summary>${skdCanonicalGroupList(t, evidence, patterns, 'tambahan')}</details>` : '';
  }).join('');
  shell('materi', `<div class="canonical-detail">
    <a class="canonical-back" href="#/materi/skd">‹ Materi SKD</a>
    <header class="canonical-hero"><div><small>${cat} · Pengayaan</small><h1>${cat} Tambahan</h1><p>Koleksi latihan untuk memperdalam pola, bukan topik kisi-kisi baru.</p></div>${skdCanonicalTopicArt(skdCanonicalExtras(cat)[0])}</header>
    <h2 class="canonical-section-title">Pola pengayaan</h2>${groups}
    <h2 class="canonical-section-title">Koleksi sumber</h2>
    ${collections.map(theme => `<a class="canonical-source-link" href="#/materi/${materiThemeRoute(theme)}"><span><b>${esc(theme)}</b><small>Buka koleksi asli</small></span><span aria-hidden="true">›</span></a>`).join('')}
    ${skdCanonicalSourceDisclosure(books.filter(t => !sourceSet.has(t.id) || !t.theme).map(t => t.id), 'Buku pendalaman dan materi lintas topik')}
  </div>`);
}
function canonicalPatternPool(p, pools = skdPatternPools(p.cat)) {
  const examples = new Set(p.variants.map(v => skdSummary.examples(v.cat).get(v.id)?.q).filter(Boolean).map(questions.key));
  const ids = new Set(p.variants.map(v => v.id));
  const chosen = new Map(), reserved = new Set(reservedFinalKeys());
  // First use the dedicated exercises from the learning modules; use existing
  // eligible practice bank only to add variation. Never use the displayed example.
  for (const v of p.variants) {
    const native = findTopicById(v.topicId)?.patterns?.[v.chapter]?.quiz || [];
    const qs = [...(window.CPNSSkdCoverage?.studies[v.id]?.quiz || []), ...native, ...(pools.get(v.id) || [])];
    for (const q of qs) {
      const key = questions.key(q);
      if (!examples.has(key) && !reserved.has(key) && questions.valid(q) && isActiveQuestion(q) && !q.pendingReview &&
        !inMeasureBank(q) && !q.reviewOnly && !q.blindSkd && ids.has(skdPatterns.of(q)?.id) && !chosen.has(key)) chosen.set(key, q);
    }
  }
  return [...chosen.values()];
}
function startCanonicalPatternPractice(id, format, checkId) {
  const variant = skdPatterns.get(id), p = skdCanonicalPattern(id);
  if (!variant || !p) return;
  const key = skdCanonicalKey(p.id);
  const formats = skdVisualLesson.variants(variant, canonicalPatternPool(p));
  const current = format ? formats.find(row => row.format === format) : formats[0];
  if (!current) return toast('Latihan untuk jenis soal ini belum tersedia.');
  const draft = activeExamSummary(d => d.pack.key === key);
  if (draft) {
    if (draft.pack.lessonVariant === id && draft.pack.lessonFormat === current.format) return App.resumeExamDraft(key);
    return toast('Masih ada draf untuk jenis soal lain. Buka kartu Lanjutkan di halaman ini untuk menyelesaikannya.');
  }
  const qs = current.exercises.filter(q => q.id !== checkId)
    .sort((a,b) => Number(seenBefore(a)) - Number(seenBefore(b))).slice(0, 5);
  if (!qs.length) return toast('Latihan untuk pola ini belum tersedia.');
  startExam({ key, group: 'REVIEW', kind: 'LATIHAN', mode: 'REVIEW', adaptive: true, preserveMix: true,
    reviewScope: 'SKD_' + p.cat, returnHash: skdPatternLink(variant) + (format ? '/bentuk-' + format : ''),
    lessonVariant: id, lessonFormat: current.format, noHistory: true, noSave: false, minutes: 0,
    title: 'Latihan · ' + variant.title, compose: qs.length + ' soal · ' + skdVisualLesson.labels[current.format], questions: qs }, { instant: true });
}

function renderMateri(id, patternId) {
  const topic = id && id !== 'skd' && id !== 'skb' && findTopicById(id);
  if (topic) return renderMateriDetail(topic, patternId);

  const isSkd = ui.materiTab !== 'SKB';
  const actBucket = activeSkbBucket();
  const actCat = actBucket ? actBucket.slice(4) : '';
  const actMeta = actBucket ? skbMeta(actBucket) : null;
  const pref = targetPreference();

  const weakMap = weakMateriMap();
  const skdAll = MATERI.filter(t => t.group !== 'SKB');
  const skbAll = MATERI.filter(t => t.group === 'SKB' && isMateriVisibleForTarget(t));
  const weakSkbN = skbAll.filter(t => weakMap.has(t.id)).length;

  const skdChipsData = [
    { id: 'ALL', name: 'Semua SKD' },
    { id: 'TWK', name: 'TWK' },
    { id: 'TIU', name: 'TIU' },
    { id: 'TKP', name: 'TKP' }
  ];

  const skbChipsData = actBucket
    ? [{ id: actCat, name: `🎯 Semua Materi ${actMeta.short} (${skbAll.length})` }]
      .concat(weakSkbN ? [{ id: 'WEAK', name: `⚠ Kelemahan ${actMeta.short} (${weakSkbN})` }] : [])
    : [
      { id: 'ALL', name: 'Semua Bidang SKB' },
      { id: 'PRAKOM', name: 'Pranata Komputer' },
      { id: 'HUKUM', name: 'Hukum & Pemda' },
      { id: 'KEUANGAN', name: 'Keuangan & Pajak' },
      { id: 'KESEHATAN', name: 'Kesehatan & SPM' },
      { id: 'PENDIDIKAN', name: 'Pendidikan & Guru' },
      { id: 'KEBIJAKAN', name: 'Analis Kebijakan' },
      { id: 'SDMA', name: 'SDMA & Arsip' },
      { id: 'AUDITOR', name: 'Auditor & PBJ' },
      { id: 'TEKNIK', name: 'Teknik & PUPR' },
      { id: 'STATISTIK', name: 'Statistisi & Data' },
      { id: 'SOSIAL', name: 'Sosial & Peksos' },
      { id: 'INGGRIS', name: 'Bahasa Inggris Kemen' },
      { id: 'PERKANTORAN', name: 'Adm. Perkantoran' }
    ].concat(weakSkbN ? [{ id: 'WEAK', name: `⚠ Kelemahan (${weakSkbN})` }] : []);


  if (isSkd && ui.materiGroup === 'UNFIN') ui.materiGroup = 'ALL';
  if (!isSkd) {
    if (actCat && ui.materiSkbGroup !== 'WEAK') ui.materiSkbGroup = actCat;
    if ((ui.materiSkbGroup === 'WEAK' && !weakSkbN) || ui.materiSkbGroup === 'UNFIN') ui.materiSkbGroup = actCat || 'ALL';
  }
  const skdGroup = ui.materiGroup;
  const isEbook = isSkd && skdGroup === 'E-BOOK';
  const isTiuPatterns = isSkd && skdGroup === 'Pola TIU';
  const isThemed = isSkd && Boolean(materiThemeRoute(skdGroup));
  const trikKeys = Object.keys(TRIK_THEMES);
  const trikTheme = isSkd && trikKeys.find(key => TRIK_THEMES[key].name === skdGroup);
  const canonical = isSkd && !isThemed;

  const chipCls = on => `shrink-0 snap-start whitespace-nowrap rounded-full border-2 border-b-4 px-4 py-2 text-xs font-extrabold transition active:translate-y-[2px] active:border-b-2 ${on ? 'border-primary bg-sky-50 text-primary' : 'border-slate-200 bg-white text-slate-600'}`;
  const chips = isSkd
    ? skdChipsData.map(g => `<button type="button" aria-pressed="${skdGroup === g.id}" class="${chipCls(skdGroup === g.id)}" onclick="App.setMateriGroup('${g.id}')">${esc(g.name)}</button>`).join('')
    : skbChipsData.map(g => `<button type="button" ${ui.materiSkbGroup === g.id ? 'data-on="1"' : ''} class="${chipCls(ui.materiSkbGroup === g.id)}" onclick="App.setMateriSkbGroup('${g.id}')">${esc(g.name)}</button>`).join('')
    + (actBucket ? `<a href="#/profil" class="shrink-0 snap-start whitespace-nowrap rounded-full border-2 border-dashed border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-primary hover:text-primary">Ganti Formasi →</a>` : '');

  let list = [];
  if (isSkd) {
    if (isThemed) list = skdAll.filter(t => t.theme === skdGroup || (isEbook && t.theme === 'Pola TIU'));
    else if (skdGroup === 'WEAK') list = skdAll.filter(t => weakMap.has(t.id));
    else list = skdGroup === 'ALL' ? skdAll : skdAll.filter(t => t.group === skdGroup);
  } else {
    const group = ui.materiSkbGroup;
    list = group === 'WEAK' ? skbAll.filter(t => weakMap.has(t.id))
      : group === 'ALL' || actCat ? skbAll
        : skbAll.filter(t => t.skbCategory === group || t.buckets?.includes('SKB_' + group));
    if (group === 'AUDITOR') prioritizeAuditorGuide(list);
  }

  const resumeTopicIds = new Set((isSkd ? list : skbAll).map(t => t.id));
  const inMateriTab = ({ pack }) => {
    if (trikTheme && pack.group === trikTheme) return true;
    if (canonical && pack.key?.startsWith('FOKUS-POLA-MATERI-')) return skdGroup === 'ALL' || skdGroup === 'WEAK' || skdPatterns.get(pack.key.slice('FOKUS-POLA-MATERI-'.length))?.cat === skdGroup;
    if (pack.group !== 'MATERI' || typeof pack.key !== 'string' || !pack.key.startsWith('MATERI-')) return false;
    const topicId = pack.key.slice('MATERI-'.length);
    return resumeTopicIds.has(RETIRED_SKD_TOPICS.get(topicId) || topicId);
  };
  const progressById = new Map((canonical ? [] : list).map(t => {
    const progress = lessonProgress(t);
    const entry = lessonEntry(t);
    const done = progress.total > 0 && progress.done === progress.total;
    const started = progress.done > 0 || progress.cur || Number.isInteger(entry?.lastStep) || entry?.bookPage;
    const status = done ? 'DONE' : started ? 'STARTED' : 'NEW';
    return [t.id, { progress, status }];
  }));
  const nDone = [...progressById.values()].filter(({ status }) => status === 'DONE').length;
  const topicCard = t => {
    const st = GROUP_STYLE[t.group] || GROUP_STYLE.SKB;
    const { progress: pr, status } = progressById.get(t.id);
    const lastScore = t.assessment ? results[editionKey('MATERI-' + t.id, t.edition)]?.last : null;
    const wInfo = weakMap.get(t.id);
    const badgeLabel = t.group === 'SKB' ? (t.skbCategory ? `SKB ${t.skbCategory}` : 'SKB') : t.group;
    return `
    <article class="study-topic-card">
      <a href="#/materi/${encodeURIComponent(t.id)}" data-progress="${status.toLowerCase()}" class="study-topic flex min-w-0 items-center gap-3.5 rounded-3xl border-2 border-b-4 p-3.5 transition active:translate-y-[2px] active:border-b-2 sm:hover:border-primary/40 ${status === 'NEW' ? 'border-slate-200 bg-white' : ''}">
        <span class="mv-badges flex flex-wrap items-center gap-1.5">
            <span class="rounded-full px-2 py-0.5 text-[0.65rem] font-extrabold ${st.badge}">${badgeLabel}</span>
            ${wInfo ? `<span class="materi-weak-badge">⚠ Kelemahan${wInfo.pct != null ? ` · ${wInfo.pct}%` : ''}</span>` : ''}
            ${status === 'DONE' ? `<span class="materi-status-badge">${icon('tick', 'h-3 w-3')}${lastScore ? `${lastScore.score}/${lastScore.max}` : 'Selesai'}</span>` : ''}
          </span>
          <span class="mv-pair"><span><span class="mv-title">${esc(t.title)}</span>
          ${t.theme ? `<span class="mt-1 block text-xs text-slate-600">${esc(t.summary)}</span>` : ''}</span>${MateriVisual.card(t)}</span>
          <span class="study-topic-progress mt-2 flex items-center gap-2"><span class="lx-track !h-2.5" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pr.live}"><span class="lx-fill block" style="width:${pr.live}%"></span></span><span class="shrink-0 text-[0.7rem] font-bold text-slate-600">${pr.done}/${pr.total} langkah${pr.cur ? ` · soal ${pr.cur.solved}/${pr.cur.total}` : ''}</span></span>
          <span class="mt-1 block text-[0.7rem] text-slate-500">${topicPracticeLabel(t)}</span>
      </a>
      ${materiFavoriteButton(t)}
    </article>`;
  };
  const topicGrid = topics => {
    const started = t => Number(progressById.get(t.id).status !== 'NEW');
    const ordered = [...topics].sort((a, b) => started(a) - started(b));
    return `<div class="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2 lg:grid-cols-3">${ordered.map(topicCard).join('')}</div>`;
  };
  const tiuSections = ['Verbal', 'Numerik', 'Figural'].map(name => [name, name]);
  const skdSections = [['TWK', 'TWK'], ['TIU', 'TIU'], ['TKP', 'TKP'], ['SKD', 'Tes gabungan']];
  const sections = isTiuPatterns ? tiuSections : skdSections;
  const groupedCards = (groups) => groups.map(([name, topics]) =>
    `<section class="mv-group"><h2>${esc(name)} <span>${topics.length}</span></h2>${topicGrid(topics)}</section>`).join('');
  const cards = canonical ? skdCanonicalList(skdGroup) : isThemed
    ? sections.map(([group, label]) => {
      const topics = list.filter(t => (isTiuPatterns ? t.patternGroup : t.group) === group);
      const ebookTiu = isEbook && group === 'TIU';
      const grid = ebookTiu ? topicGrid(topics.filter(t => t.theme === 'E-BOOK')) +
        ['Verbal', 'Numerik', 'Figural'].map(name => {
          const patterns = topics.filter(t => t.patternGroup === name);
          return patterns.length ? `<h3 class="mb-2 mt-4 text-sm font-extrabold text-slate-900">Pola TIU · ${name}</h3>${topicGrid(patterns)}` : '';
        }).join('') : topicGrid(topics);
      return topics.length ? `<section class="mb-5" aria-labelledby="${isTiuPatterns ? 'pola-tiu' : 'akurat'}-${group}">
          <h2 id="${isTiuPatterns ? 'pola-tiu' : 'akurat'}-${group}" class="mb-2 text-sm font-extrabold text-slate-900">${label}</h2>
          ${grid}
        </section>` : '';
    }).join('')
    : groupedCards(MateriVisual.groups(list));
  const totalTopics = list.length;
  const progressLabel = 'topik selesai';
  const sum = !canonical && totalTopics
    ? `<div class="mb-3.5 flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 ring-1 ring-slate-200"><div class="min-w-0 flex-1"><div class="text-xs font-bold text-slate-800">${nDone} dari ${totalTopics} ${progressLabel}</div><div class="lx-track mt-1.5 !h-2.5"><div class="lx-fill" style="width:${Math.round(nDone / totalTopics * 100)}%"></div></div></div></div>`
    : '';

  const skbSubtitle = actBucket ? esc(pref.role || actMeta.name) : '';
  const skbPickAlert = !isSkd && !actBucket
    ? `<div class="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
         <span><b>Tips:</b> Pilih formasi tujuan di <b>Profil</b> agar daftar materi di bawah hanya menampilkan materi bidangmu.</span>
         <a href="#/profil" class="btn btn-xs btn-warning font-bold">Pilih Formasi</a>
       </div>`
    : '';
  const collectionFilter = `
    <label class="materi-collection-filter">
      <span>Filter materi</span>
      <select onchange="App.setMateriGroup(this.value)">
        <option value="ALL">Semua topik</option>
        ${isThemed ? `<option selected value="${escText(skdGroup)}">${escText(skdGroup)}</option>` : ''}
        <option value="WEAK"${skdGroup === 'WEAK' ? ' selected' : ''}>Pola perlu dilatih</option>
        <option value="NON_KISI">Non Kisi-Kisi (${NON_KISI_MATERI.length} modul terpisah →)</option>
      </select>
    </label>`;

  shell('materi', `
    ${breadcrumb([['#/', 'Beranda'], [null, isSkd ? 'Materi SKD' : `Materi SKB${actMeta ? ' · ' + esc(actMeta.short) : ''}`]])}
    ${pageHead('Materi', isSkd ? '' : skbSubtitle)}
    <div class="progress-context-actions"><button type="button" class="btn btn-outline" onclick="App.openHomePanel('summary')">Rangkuman</button><a href="#/non-kisi" class="btn btn-outline">Non Kisi-Kisi</a></div>

    <!-- 2 Pilihan Utama: MATERI SKD vs MATERI SKB (Segmented Switcher Modern) -->
    <div class="ui-materi-tabs mb-3.5 inline-flex gap-2" aria-label="Jenis materi">
      <button type="button" aria-pressed="${isSkd}" onclick="App.setMateriTab('SKD')" class="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-b-4 px-2 py-2 transition active:translate-y-[2px] active:border-b-2 ${isSkd ? 'border-primary bg-sky-50 text-primary' : 'border-slate-200 bg-white text-slate-600'}">
        <span class="grid h-8 w-8 shrink-0 place-items-center rounded-lg ${isSkd ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}">${icon('book', 'h-4 w-4')}</span>
        <span class="min-w-0 text-left leading-tight"><span class="block text-sm font-extrabold">SKD</span></span>
      </button>
      <button type="button" aria-pressed="${!isSkd}" onclick="App.setMateriTab('SKB')" class="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-b-4 px-2 py-2 transition active:translate-y-[2px] active:border-b-2 ${!isSkd ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-200 bg-white text-slate-600'}">
        <span class="grid h-8 w-8 shrink-0 place-items-center rounded-lg ${!isSkd ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-500'}">${icon('briefcase', 'h-4 w-4')}</span>
        <span class="min-w-0 text-left leading-tight"><span class="block text-sm font-extrabold">SKB</span></span>
      </button>
    </div>

    ${skbPickAlert}
    ${renderExamResumeCard(inMateriTab, 'mb-4', 1)}
    ${isSkd ? `<div class="materi-skd-filters">
      <div class="materi-subtests" role="group" aria-label="Subtes SKD">${chips}</div>
      ${collectionFilter}
    </div>` : `<div id="materi-chips" class="no-scrollbar relative -mx-3 mb-3.5 flex snap-x gap-2 overflow-x-auto px-3 pb-1.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">${chips}</div>`}
    ${isThemed && !trikTheme ? `<h2 class="mb-1 text-lg font-extrabold text-slate-900">Materi ${esc(ui.materiGroup)}</h2><p class="mb-3 text-sm text-slate-600">${isTiuPatterns ? 'Pelajari aturan, lihat contoh, lalu latih setiap pola sebelum tes akhir.' : isEbook ? 'SKD CPNS 2026 · Kurasi Materi, Contoh Soal & Uji Test E-Book' : 'SKD CPNS TA 2026 · Persiapan tes Februari 2027'}</p>` : ''}
    ${isThemed ? `<div class="progress-context-actions">${['TWK','TIU','TKP'].filter(cat => !/TIU/.test(skdGroup) || cat === 'TIU').filter(cat => !/TWK/.test(skdGroup) || cat === 'TWK').map(cat => `<a class="btn btn-outline btn-sm" href="${skdExtraRoute(cat)}">${cat} Tambahan</a>`).join('')}</div>` : ''}
    ${sum}
    ${isSkd && skdGroup === 'ALL' ? `<details class="study-guide study-core-schedule mb-4">
      <summary>Urutan belajar</summary>
      <p><b>Mulai dari materi inti</b> · Ikuti satu subtes per hari lewat Planning.</p>
      <p><b>Latih kelemahan</b> · Buka topik dan pilih pola yang perlu dilatih. Gunakan Progres dan Mapping untuk mengetahui kelemahan terbaru.</p>
      <p><b>Tambah variasi</b> · Buka kartu Tambahan untuk koleksi AKURAT!, E-BOOK, Pola TIU, dan TRIK, lalu ukur hasilnya dengan Tryout.</p>
    </details>` : ''}
    ${trikTheme ? renderTrikSets(trikTheme) : cards || '<div class="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">Belum ada materi di bagian ini.</div>'}
  `);
  const cb = $('#materi-chips'), on = cb && cb.querySelector('[data-on]');
  if (on) cb.scrollLeft = Math.max(0, on.offsetLeft - (cb.clientWidth - on.offsetWidth) / 2);
}

/* ---------- PROFIL & PUSAT KENDALI MODERN (Desktop 2-Kolom & Mobile Terfokus) ---------- */
function renderFormasiPickerCards(query = '') {
  const actB = activeSkbBucket();
  const term = String(query || '').trim().toLowerCase();
  const skbPrio = x => (x === 'SKB_AUDITOR' ? 2 : x === 'SKB_PERKANTORAN' ? 1 : 0);
  const keys = targetSkbKeys().slice().sort((a, b) => Number(b === actB) - Number(a === actB) || skbPrio(b) - skbPrio(a));
  const filtered = keys.filter(k => {
    if (!term) return true;
    const m = skbMeta(k), inst = FORMASI_INST[k] || '';
    return `${k} ${m.short} ${m.name} ${m.desc} ${inst}`.toLowerCase().includes(term);
  });
  if (!filtered.length) return '<div class="rkg-empty">Formasi tidak ditemukan. Coba kata kunci lain (misal: Kemenkum, Perkantoran, BPKP, Prakom, Guru, Kesehatan).</div>';
  return filtered.map(k => {
    const m = skbMeta(k), on = k === actB, inst = FORMASI_INST[k] || '';
    const recTag = k === 'SKB_AUDITOR' ? 'BPKP Ready' : k === 'SKB_PERKANTORAN' ? 'Kemenkum Ready' : '';
    return `<button type="button" class="pfm-fitem${on ? ' on' : ''}" data-bucket="${esc(k)}" onclick="App.selectFormasiQuick('${esc(k)}')">
      <span class="pfm-fitem-main">
        <span class="pfm-fitem-top">
          <b>${esc(m.short)}</b>
          ${on ? '<span class="pfm-ftag active">✓ Aktif</span>' : recTag ? `<span class="pfm-ftag rec">${recTag}</span>` : ''}
        </span>
        <span class="pfm-fitem-sub">${esc(inst || m.name)}</span>
        <span class="pfm-fitem-meta">${fmtNum(bankLen(k))} soal · ${rkGlobalTopics(k).length} modul</span>
      </span>
      <span class="pfm-chev" aria-hidden="true">${on ? '✓' : '›'}</span>
    </button>`;
  }).join('');
}

function openFormasiPicker() {
  const d = planDlg('dlg-formasi');
  const b = activeSkbBucket();
  d.innerHTML = `
    <div class="modal-box max-w-2xl">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-lg font-extrabold text-neutral">Pilih Formasi Tujuan SKB</h3>
          <p class="mt-0.5 text-xs text-base-content/70">Materi SKB, Tryout SKB, Planning &amp; Flashcard langsung disesuaikan ke formasi yang diklik.</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-formasi').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
      </div>
      <div class="mt-3">
        <input id="pf-formasi-search" type="search" class="input input-bordered input-sm w-full" placeholder="Cari formasi / instansi (mis. BPKP, Prakom, Kesehatan, Guru)..." oninput="App.filterFormasiPicker(this.value)" aria-label="Cari formasi">
      </div>
      <div id="pf-formasi-list" class="pfm-flist mt-3">${renderFormasiPickerCards('')}</div>
      <div class="modal-action mt-3">
        ${b ? `<span class="mr-auto text-xs font-semibold text-slate-500">Aktif sekarang: <b>${esc(skbMeta(b).short)}</b></span>` : ''}
        <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-formasi').close()">Tutup</button>
      </div>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
  setTimeout(() => $('#pf-formasi-search')?.focus(), 40);
}

function openIdentityModal() {
  const d = planDlg('dlg-identity');
  const cur = targetPreference();
  d.innerHTML = `
    <div class="modal-box max-w-md">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 id="identity-title" class="text-lg font-extrabold text-neutral">Ubah nama panggilan</h3>
        </div>
        <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-identity').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
      </div>
      <form class="mt-3 space-y-3" onsubmit="return App.saveIdentityModal(event)">
        <div>
          <label class="block text-xs font-bold" for="id-name">Nama panggilan (opsional)</label>
          <input id="id-name" name="targetName" class="input input-bordered input-sm mt-1 w-full" maxlength="80" value="${esc(cur.name)}">
        </div>
        <div class="modal-action">
          <button type="button" class="btn btn-ghost btn-sm" onclick="$('#dlg-identity').close()">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">Simpan</button>
        </div>
      </form>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  d.setAttribute('aria-labelledby', 'identity-title');
  if (!d.open) d.showModal();
  setTimeout(() => $('#id-name')?.focus(), 40);
}

function renderProfil(scopeOverride = null) {
  const dlgP = $('#dlg-profile');
  if (dlgP && dlgP.open && !dlgP.querySelector('#bk-close')) dlgP.close();
  const preferred = targetPreference();
  const b = activeSkbBucket();
  const m = b ? skbMeta(b) : null;
  const usr = window.Auth?.user?.() || '';
  const name = preferred.name || usr || 'Peserta CPNS';
  const initials = Array.from(name.trim().split(/\s+/).slice(0, 2), part => Array.from(part)[0] || '').join('').toLocaleUpperCase('id') || 'GO';
  const jalur = activeJalur();
  if (scopeOverride) return renderProgressStats(scopeOverride === 'statistik' ? 'SKD_FULL' : scopeOverride);
  const isDark = themeMode === 'dark';
  const isInstant = !!store.get('cpns_instant', false);
  const au = window.Auth, srv = !!(au && au.hasServer), u = au ? au.user() : null;
  const st = au?.syncStatus?.() || { online: typeof navigator === 'undefined' ? true : navigator.onLine !== false };

  const jalurPills = Object.values(JALUR_META).map(({ id, short }) => {
    const on = studyJalur === id;
    return `<button type="button" class="pfm-seg-btn${on ? ' on' : ''}" aria-pressed="${on}" onclick="App.setJalur('${id}')">${esc(short)}</button>`;
  }).join('');

  const settingsCol = `
    <div class="pfm-col pfm-col-settings m-show">
      <div class="pfm-group">
        <div class="pfm-glabel">Target Formasi (Penentu Tes)</div>
        <div class="pfm-list">
          <button type="button" class="pfm-row" onclick="App.openFormasiPicker()">
            <span class="pfm-ric indigo">🎯</span>
            <span class="pfm-rbody"><b>Pilihan Formasi SKB</b><small>${b ? esc(m.name) : 'Belum dipilih — ketuk untuk memilih'}</small></span>
            <span class="pfm-rval">${b ? `<span class="pfm-pill indigo">${esc(m.short)}</span>` : '<span class="pfm-pill warn">Pilih</span>'}<span class="pfm-chev" aria-hidden="true">›</span></span>
          </button>
          <button type="button" class="pfm-row" onclick="App.openIdentityModal()">
            <span class="pfm-ric sky">🪪</span>
            <span class="pfm-rbody"><b>Nama panggilan</b><small>${esc(name)}</small></span>
            <span class="pfm-rval"><span class="pfm-rnote">Ubah</span><span class="pfm-chev" aria-hidden="true">›</span></span>
          </button>
          <div class="pfm-row pfm-row-wrap">
            <span class="pfm-ric amber">🧭</span>
            <span class="pfm-rbody"><b>Jalur seleksi</b><small>Target latihan ${jalur.targetSkd} · ${jalur.id === 'OLAHRAGA' ? 'Ambang mengikuti nilai pelamar' : jalur.minTotal == null ? 'Ambang per subtes' : 'SKD min ' + jalur.minTotal}</small></span>
            <div class="pfm-seg" role="group" aria-label="Pilih jalur seleksi">${jalurPills}</div>
          </div>
        </div>
      </div>

      <div class="pfm-group">
        <div class="pfm-glabel">Tampilan &amp; Preferensi</div>
        <div class="pfm-list">
          <label class="pfm-row pfm-row-toggle">
            <span class="pfm-ric slate">${isDark ? '🌙' : '☀️'}</span>
            <span class="pfm-rbody"><b>Mode Gelap</b><small>${isDark ? 'Aktif · nyaman untuk belajar malam' : 'Nonaktif · mode terang'}</small></span>
            <span class="pfm-rval">
              <input id="pf-toggle-dark" type="checkbox" class="pfm-switch" role="switch" aria-label="Aktifkan Mode Gelap" ${isDark ? 'checked' : ''} onchange="App.toggleTheme()">
            </span>
          </label>
          <label class="pfm-row pfm-row-toggle">
            <span class="pfm-ric teal">💡</span>
            <span class="pfm-rbody"><b>Bahas Instan Default</b><small>Tampilkan kunci &amp; trik langsung saat latihan</small></span>
            <span class="pfm-rval">
              <input id="pf-toggle-instant" type="checkbox" class="pfm-switch" role="switch" aria-label="Aktifkan Bahas Instan Default" ${isInstant ? 'checked' : ''} onchange="App.setDefaultInstant(this.checked)">
            </span>
          </label>
          <button type="button" class="pfm-row" onclick="CPNSNotif.open()">
            <span class="pfm-ric rose">🔔</span>
            <span class="pfm-rbody"><b>Pengingat Belajar</b><small>Atur jam notifikasi review materi harian</small></span>
            <span class="pfm-rval"><span class="pfm-rnote">Atur</span><span class="pfm-chev" aria-hidden="true">›</span></span>
          </button>
        </div>
      </div>

      <div class="pfm-group">
        <div class="pfm-glabel">Akun &amp; Data Progres</div>
        <div class="pfm-list">
          <button type="button" class="pfm-row" onclick="Auth.openRestore()">
            <span class="pfm-ric emerald">♻</span>
            <span class="pfm-rbody"><b>Pindahkan / Pulihkan Progres</b><small>${st.online ? 'Penyimpanan lokal aktif · siap pindah via kode' : 'Mode Offline aktif · data aman lokal'}</small></span>
            <span class="pfm-rval"><span class="pfm-rnote">Kode</span><span class="pfm-chev" aria-hidden="true">›</span></span>
          </button>
          ${srv ? (u
      ? `<button type="button" class="pfm-row" onclick="Auth.logout()"><span class="pfm-ric sky">👤</span><span class="pfm-rbody"><b>Akun Tersambung (${esc(u)})</b><small>${st.dirty ? 'Menunggu sinkronisasi...' : 'Progres tersinkronisasi aman'}</small></span><span class="pfm-rval"><span class="pfm-rnote">Keluar</span><span class="pfm-chev" aria-hidden="true">›</span></span></button>`
      : `<button type="button" class="pfm-row" onclick="Auth.open('masuk')"><span class="pfm-ric sky">👤</span><span class="pfm-rbody"><b>Masuk / Daftar Akun</b><small>Sinkronkan progres lintas HP &amp; laptop</small></span><span class="pfm-rval"><span class="pfm-rnote">Masuk</span><span class="pfm-chev" aria-hidden="true">›</span></span></button>`)
      : ''}
          <button type="button" class="pfm-row danger" onclick="App.resetProgress()">
            <span class="pfm-ric red">🗑</span>
            <span class="pfm-rbody"><b>Reset Riwayat Latihan</b><small>Hapus skor paket &amp; soal terbaca di perangkat</small></span>
            <span class="pfm-rval"><span class="pfm-chev" aria-hidden="true">›</span></span>
          </button>
        </div>
      </div>
    </div>`;

  shell('profil', `
    ${breadcrumb([['#/', 'Beranda'], [null, 'Profil']])}
    <div id="pf-page" class="pfm-wrap">
      <section class="pfm-hero" aria-label="Ringkasan Profil">
        <div class="pfm-hero-top">
          <div class="pf-avatar" aria-hidden="true">${esc(initials)}</div>
          <div class="min-w-0 flex-1">
            <h1 class="pfm-hero-name">${esc(name)}</h1>
            <p class="pfm-hero-role">${esc(preferred.role || (b ? m.name : 'Pilih formasi tujuan SKB'))}</p>
            <div class="pfm-hero-chips">
              <button type="button" class="pfm-chip active" onclick="App.openFormasiPicker()">🎯 ${b ? esc(m.short) : 'Pilih Formasi'} ▾</button>
              <span class="pfm-chip">${esc(jalur.short)} · Target ${jalur.targetSkd}</span>
            </div>
          </div>
          <button type="button" class="pfm-hero-edit" onclick="App.openIdentityModal()" aria-label="Ubah nama panggilan">✏️ Ubah</button>
        </div>
      </section>
      <div class="pfm-grid profile-settings-only">${settingsCol}</div>
    </div>
  `);
}

function optionsStatic(q) {
  return q.options.map((o, i) => {
    const best = q.scores[i] === 5;
    const graded = isGradedQ(q);
    const mid = graded && q.scores[i] > 0 && !best;
    return `<div class="opt ${best ? 'is-correct' : mid ? 'is-mid' : ''} !cursor-default"><span class="letter">${LETTERS[i]}</span><span class="pt-1 text-sm">${escO(o, q)}</span>${graded ? `<span class="badge badge-sm ml-auto shrink-0">${q.scores[i]} poin</span>` : ''}</div>`;
  }).join('');
}
/* Tabel materi: di HP tabel 3 kolom+ ditampilkan sebagai kartu bertumpuk (label di atas tiap nilai),
   tabel 2 kolom tetap tabel biasa tetapi bisa digeser bila perlu. Di layar lebar tampil normal. */
function wrapTables(html, group) {
  const wrapped = String(html).replace(/<table\b[\s\S]*?<\/table>/g, tb => {
    const heads = [...tb.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    if (heads.length < 3) return `<div class="tbl-wrap">${tb}</div>`;
    const labelled = tb.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/g, row => {
      if (!/<td\b/.test(row)) return row;
      let i = 0;
      return row.replace(/<td\b([^>]*)>/g, (m, attrs) => `<td${attrs} data-label="${esc(heads[i++] || '')}">`);
    });
    return `<div class="tbl-wrap tbl-cards">${labelled}</div>`;
  });
  return group === 'TIU' ? window.TiuFractions.html(wrapped) : wrapped;
}
/* ==========================================================================
   MATERI — jalur belajar ala Duolingo (BAGIAN 1)
   Alur: pilih langkah di jalur -> baca materi -> jawab soal -> lulus -> langkah berikutnya terbuka.
   Progres tersimpan di localStorage (cpns_lesson_v1).
   ========================================================================== */
const LESSON_KEY = 'cpns_lesson_v1';
const LESSON_QS = 3;                         // soal per langkah
const lessonQuestionCount = (topic, index) => topic.patterns?.[index - 1]?.quiz.length || LESSON_QS;
let lessonStore = store.get(LESSON_KEY, {});
let lesson = null;                           // sesi langkah yang sedang dibuka

const coreLesson = t => window.SKD_CORE?.lessons[t.id];
const hasLessonBook = t => Boolean(t.patterns || coreLesson(t));
const editionKey = (key, edition) => edition ? key + '@' + edition : key;
const lessonKey = t => coreLesson(t) ? 'pendalaman:' + t.id : editionKey(t.id, t.lessonEdition || t.edition);
const lessonEntry = t => lessonStore[lessonKey(t)];
const lessonDone = t => lessonEntry(t)?.done || {};
function lessonMarkDone(t, i, state = null) {
  const key = lessonKey(t);
  const e = lessonStore[key] || (lessonStore[key] = { done: {} });
  e.done[i] = 1; e.at = Date.now();
  if (state && state.answered > 0) {
    (e.scores || (e.scores = {}))[i] = {
      correct: state.correct || 0,
      answered: state.answered,
      pct: Math.round(((state.correct || 0) / state.answered) * 100),
      at: e.at
    };
  }
  if (e.part) delete e.part[i];
  delete e.hiddenHome;
  const totalSteps = lessonSteps(t).length;
  const nextIdx = lessonSteps(t).findIndex((_, k) => !e.done[k]);
  if (nextIdx >= 0 && Object.keys(e.done).length < totalSteps) e.lastStep = nextIdx;
  else delete e.lastStep;
  store.set(LESSON_KEY, lessonStore);
  if (!state?.answered) recordDaily({ kind: 'baca', title: t.title, detail: lessonSteps(t)[i]?.title });
}

function recordLessonOutcome(t, q, pickedIdx, state) {
  if (!t || !q || q.nonKisi || kisi2026.isNonKisiTopic(t)) return;
  const group = t.patterns ? (q.category || t.group) : t.group;
  const bucket = ['TWK', 'TIU', 'TKP'].includes(group)
    ? 'SKD_' + group
    : (bucketOfId[q.id]?.startsWith('SKB_') ? bucketOfId[q.id] : (t.group === 'SKB' && t.skbCategory ? 'SKB_' + t.skbCategory : ''));
  const score = (pickedIdx !== null && Array.isArray(q.scores)) ? Number(q.scores[pickedIdx] || 0) : 0;
  const sub = (q.sub && q.sub !== 'Umum') ? q.sub : t.title;
  const fam = q.fam || '';
  recordDaily({ kind: 'kuis', title: t.title, detail: sub, score, max: 5, assisted: !!state?.hintUsed });
  if (bucket) {
    const issue = score < 5 ? [{ id: q.id, bucket, no: 1, sub, fam, score, empty: false, dontKnow: false, doubt: false, slow: false, time: 0 }] : [];
    const clean = score === 5 ? [reviewConcept({ sub, fam })] : [];
    mergeBucketReview(bucket, issue, clean, Date.now());
    store.set(REVIEW_KEY, reviews);
  }
  const answered = state?.answered || 0;
  const correct = state?.correct || 0;
  const pct = answered ? Math.round((correct / answered) * 100) : 100;
  if (score < 5 || (answered > 0 && pct < 80)) {
    const prev = weakMateri[t.id];
    const subs = [...new Set([sub, ...((prev && prev.subs) || [])])].slice(0, 6);
    weakMateri[t.id] = {
      id: t.id, title: t.title, group: t.group, skbCategory: t.skbCategory || '',
      pct, wrongCount: Math.max(1, answered - correct), dkCount: 0, subs, at: Date.now(),
      source: 'Kuis Materi' + (t.theme ? ' · ' + t.theme : '')
    };
    store.set(WEAK_MATERI_KEY, weakMateri);
  } else if (answered >= 2 && correct === answered && weakMateri[t.id]) {
    delete weakMateri[t.id];
    window.Auth?.tombstone?.('weak', t.id);
    store.set(WEAK_MATERI_KEY, weakMateri);
  }
}
/* v26: kemajuan SEBAGIAN satu langkah = materi sudah dibaca, soal baru terjawab benar `solved` dari `total` (mis. 2/3).
   Langkah baru dianggap selesai (centang) hanya setelah semua soalnya benar. */
function lessonQuizIsCurrent(t, i, state) {
  if (!t.patterns) return true;
  const quiz = t.patterns[i - 1]?.quiz;
  return Boolean(quiz && Array.isArray(state.queue) && state.queue.length &&
    state.queue.every(id => quiz.some(q => q.id === id)));
}
function lessonPart(t, i) {
  const part = lessonEntry(t)?.part?.[i];
  return part && lessonQuizIsCurrent(t, i, part) ? part : null;
}
function lessonSetPart(L) {
  if (lessonDone(L.t)[L.i]) return;
  const key = lessonKey(L.t);
  const e = lessonStore[key] || (lessonStore[key] = { done: {} });
  (e.part || (e.part = {}))[L.i] = {
    solved: L.solved, total: L.total, queue: L.queue.map(q => q.id),
    used: [...L.used], answered: L.answered, correct: L.correct,
    picked: L.picked, checked: !!L.checked, ok: !!L.ok, pendingId: L.pending?.id || null,
    hintUsed: !!L.hintUsed,
    at: Date.now()
  };
  e.at = Date.now();
  store.set(LESSON_KEY, lessonStore);
}
function saveLessonDraft(openState = true) {
  if (!lesson || !lesson.t || lesson.phase === 'result') return;
  draftStore.set(LESSON_DRAFT_KEY, {
    v: 2,
    planning: lesson.planning,
    id: lesson.t.id,
    edition: lesson.t.lessonEdition || lesson.t.edition,
    i: lesson.i,
    phase: lesson.phase,
    open: !!openState,
    picked: lesson.picked,
    checked: !!lesson.checked,
    hintUsed: !!lesson.hintUsed,
    ok: !!lesson.ok,
    pendingId: lesson.pending?.id || null,
    queue: (lesson.queue || []).map(q => q.id),
    used: [...(lesson.used || [])],
    solved: lesson.solved || 0,
    total: lesson.total || 0,
    answered: lesson.answered || 0,
    correct: lesson.correct || 0,
    at: Date.now()
  });
}
function clearLessonDraft() { draftStore.del(LESSON_DRAFT_KEY); }
function loadLessonDraft() {
  const d = draftStore.get(LESSON_DRAFT_KEY, null);
  if (!d || !d.id || !Number.isInteger(d.i)) return null;
  const id = RETIRED_SKD_TOPICS.get(d.id) || d.id;
  const t = findTopicById(id);
  if (!t || (t.lessonEdition || t.edition) !== d.edition) { clearLessonDraft(); return null; }
  if (coreLesson(t) && d.v !== 2) {
    const i = lessonSteps(t).findIndex((_, index) => !lessonDone(t)[index]);
    if (i < 0) { clearLessonDraft(); return null; }
    return { id, i, phase: 'read', open: d.open, at: d.at, v: 2 };
  }
  if (!lessonSteps(t)[d.i]) { clearLessonDraft(); return null; }
  if (d.phase === 'quiz' && (lessonDone(t)[d.i] || !lessonQuizIsCurrent(t, d.i, d))) {
    clearLessonDraft();
    return null;
  }
  return d;
}
function activeLessonResume(topicId = null) {
  const d = loadLessonDraft();
  if (!d) return null;
  if (topicId && d.id !== topicId) return null;
  const t = findTopicById(d.id);
  const st = t ? lessonSteps(t)[d.i] : null;
  if (!t || !st) return null;
  return { ...d, t, step: st, totalSteps: lessonSteps(t).length };
}
function referenceLessonSteps(t) {
  const steps = (t.sections || []).map(s => ({
    kind: 'sec', title: s.title, html: s.html || s.body || '', quiz: s.quiz, fam: s.fam, workedPatternId: s.workedPatternId
  }));
  if ((t.tips || []).length) steps.push({ kind: 'tips', title: 'Cara Menjawab Cepat', tips: t.tips, quiz: t.tipsQuiz });
  return steps;
}
function lessonSteps(t) {
  if (!hasLessonBook(t)) return referenceLessonSteps(t);
  let steps = t.patterns;
  if (!steps) {
    const index = planQIndex();
    steps = (skdWorkshop[t.id] || []).map(([title, cue, exampleId, testId]) => ({
      kind: 'core', title, cue, example: index.get(questions.resolve(exampleId)),
      quiz: [index.get(questions.resolve(testId))]
    })).filter(st => st.example && st.quiz[0]);
  }
  return [{ kind: 'pendalaman', title: 'Pendalaman · Baca materi lengkap' }, ...steps];
}
/* ringkasan progres topik: dipakai juga oleh halaman daftar / beranda */
function lessonProgress(t) {
  const total = lessonSteps(t).length, d = lessonDone(t);
  let done = 0, cur = null; for (let i = 0; i < total; i++) { if (d[i]) done++; else if (!cur) { const pt = lessonPart(t, i); if (pt && pt.total) cur = { i, solved: pt.solved, total: pt.total }; } }
  const live = total ? Math.round((done + (cur ? cur.solved / cur.total : 0)) / total * 100) : 0;   // untuk bar; pct tetap = langkah selesai penuh
  return { done, total, pct: total ? Math.round(done / total * 100) : 0, cur, live };
}
/* Daftar seluruh materi yang sudah dimulai/dibaca tapi belum tuntas 100% (meski user loncat-loncat antar topik). */
function unfinishedMateriList(filterFn = null) {
  const ld = loadLessonDraft();
  const out = [];
  MATERI.filter(t => isMateriVisibleForTarget(t) && (!filterFn || filterFn(t))).forEach(t => {
    const p = lessonProgress(t);
    if (!p.total || p.pct >= 100) return;
    const e = lessonEntry(t) || {};
    const prior = coreLesson(t) ? (lessonStore['inti:' + t.id] || lessonStore[t.id]) : null;
    if (e.hiddenHome) return;
    const isDraft = !!(ld && ld.id === t.id);
    const hasLast = Number.isInteger(e.lastStep) && !lessonDone(t)[e.lastStep];
    if (!p.done && !p.cur && !hasLast && !isDraft && !prior?.at) return;
    const steps = lessonSteps(t), done = lessonDone(t);
    const firstOpen = steps.findIndex((_, i) => !done[i]);
    let targetIdx = firstOpen >= 0 ? firstOpen : 0;
    if (isDraft && Number.isInteger(ld.i) && !done[ld.i] && (hasLessonBook(t) || ld.i === 0 || done[ld.i - 1])) targetIdx = ld.i;
    else if (p.cur && (hasLessonBook(t) || p.cur.i === 0 || done[p.cur.i - 1])) targetIdx = p.cur.i;
    else if (hasLast && (hasLessonBook(t) || e.lastStep === 0 || done[e.lastStep - 1])) targetIdx = e.lastStep;
    const at = Math.max(e.at || 0, prior?.at || 0, isDraft ? (ld.at || 0) : 0);
    out.push({ t, p, stepIdx: targetIdx, at });
  });
  return out.sort((a, b) => b.at - a.at);
}

/* --- pemilihan soal per langkah: yang paling nyambung dengan isi langkah, tanpa duplikat --- */
const LX_STOP = new Set(['yang', 'dengan', 'dalam', 'untuk', 'pada', 'dari', 'adalah', 'atau', 'oleh', 'akan', 'juga', 'sebagai', 'karena', 'tidak', 'dapat', 'bahwa', 'tersebut', 'antara', 'secara', 'merupakan', 'kepada', 'sebuah', 'seorang', 'sedang', 'harus', 'lebih', 'paling', 'manakah', 'berikut', 'berdasarkan', 'seluruh', 'setiap', 'indonesia', 'negara', 'pemerintah', 'warga', 'masyarakat', 'tahun', 'orang', 'pegawai', 'waktu', 'sistem', 'dasar', 'upaya', 'sesuai', 'bukan', 'melalui', 'menurut', 'tentang', 'memiliki', 'menjadi', 'terhadap', 'antara']);
function lxTokens(s) {
  const out = new Set();
  String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/[^a-z0-9]+/)
    .forEach(w => { if (w.length >= 5 && !LX_STOP.has(w)) out.add(w); });
  return out;
}
const lxQTok = new Map();
function lxQuestionTokens(q) {
  let s = lxQTok.get(q.id);
  if (!s) { s = lxTokens([q.q, q.options.join(' '), q.trick, q.explanation].join(' ')); lxQTok.set(q.id, s); }
  return s;
}
function lxPasals(rawHtml, includeTableCol = true) {
  const res = new Set();
  const text = String(rawHtml || '').replace(/<\/?(?:tr|td|th|li|p|div|br)\b[^>]*>/gi, ' | ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').toLowerCase();
  const uuStatuteRe = /(?:\bpph\b|\bppn\b|\bkup\b|\bhpp\b|\bpmk\b|kuhp(?:erdata)?|tipikor|uu\s*(?:no\.?|nomor)?\s*\d+(?:\/\d+)?|uu\s+(?:tipikor|pdp|psdn|asn|pemda|kup|pph|ppn|hap|hpp)|undang-undang\s+(?:no\.?|nomor|tindak|pelindungan|aparatur|pemerintahan)|perppu\s*(?:no\.?|nomor)?\s*\d|pp\s*(?:no\.?|nomor)?\s*\d|perpres\s*(?:no\.?|nomor)?\s*\d|permenpanrb\s*(?:no\.?|nomor)?\s*\d|pmk\s*(?:no\.?|nomor)?\s*\d|pph\s*(?:ps\.?|pasal)|ppn\s*(?:ps\.?|pasal))/i;
  const tagScope = (idx, endIdx) => {
    const cleanAbbr = s => s.replace(/\b(no|nomor|ps|jo|hlm)\./gi, '$1').replace(/s\.d\./gi, 'sd');
    const preRaw = cleanAbbr(text.slice(Math.max(0, idx - 65), idx));
    const postRaw = cleanAbbr(text.slice(endIdx, Math.min(text.length, endIdx + 55)));
    const pre = preRaw.split(/[.|;!?]/).pop();
    const post = postRaw.split(/[.|;!?]/)[0];
    if (/^\s*(?:ayat\s*\([^)]+\)\s*)?(?:uud|konstitusi)/i.test(post)) return 'uud:';
    if (uuStatuteRe.test(post)) return 'uu:';
    if (!/\buud\b|undang-undang dasar/i.test(pre) && uuStatuteRe.test(pre)) return 'uu:';
    return 'uud:';
  };
  const addRangeOrToken = (sc, expr) => {
    expr.split(/\s*(?:,|dan|atau|&|\/|vs\.?)\s*/i).forEach(part => {
      const p = part.trim();
      if (!p) return;
      const rng = p.match(/^(\d+)([a-z]?)\s*(?:[-–—]|s\.?d\.?|sampai)\s*(?:(\d+))?([a-z]?)$/i);
      if (rng) {
        const n1 = parseInt(rng[1], 10);
        const l1 = (rng[2] || '').toLowerCase();
        const n2 = rng[3] ? parseInt(rng[3], 10) : n1;
        const l2 = (rng[4] || '').toLowerCase();
        if (n1 === n2) {
          const fromCh = l1 ? l1.charCodeAt(0) : 'a'.charCodeAt(0);
          if (!l1) res.add(sc + n1);
          if (l2 && l2.charCodeAt(0) >= fromCh && l2.charCodeAt(0) - fromCh <= 12) {
            for (let c = fromCh; c <= l2.charCodeAt(0); c++) res.add(sc + n1 + String.fromCharCode(c));
          } else {
            res.add(sc + n1 + l1);
            if (l2) res.add(sc + n2 + l2);
          }
        } else if (n2 > n1) {
          if (n2 - n1 <= 5) {
            for (let n = n1; n <= n2; n++) res.add(sc + n);
            if (l2) {
              for (let c = 'a'.charCodeAt(0); c <= l2.charCodeAt(0); c++) res.add(sc + n2 + String.fromCharCode(c));
            }
          } else {
            res.add(sc + n1 + l1);
            res.add(sc + n2 + l2);
          }
        }
        return;
      }
      [...p.matchAll(/\b(\d+[a-z]?)\b/gi)].forEach(mm => res.add(sc + mm[1].toLowerCase()));
    });
  };
  const re = /\b(?:pasal|ps\.?)\s+(\d+[a-z]?(?:\s*(?:[-–—]|s\.?d\.?|sampai|,|dan|atau|&|\/|vs\.?)\s*(?:\d+[a-z]?|[a-z]))*)/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const endIdx = m.index + m[0].length;
    const sc = tagScope(m.index, endIdx);
    addRangeOrToken(sc, m[1]);
  }
  if (includeTableCol && typeof rawHtml === 'string' && rawHtml.includes('<table')) {
    const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const tblRe = /<table[\s\S]*?<\/table>/gi;
    let tm;
    while ((tm = tblRe.exec(rawHtml)) !== null) {
      const ths = [...tm[0].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map(x => strip(x[1]));
      const pasalCol = ths.findIndex(h => /\bpasal\b/.test(h));
      if (pasalCol >= 0) {
        const trs = [...tm[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
        for (const tr of trs) {
          const tds = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(x => strip(x[1]));
          if (!tds[pasalCol]) continue;
          const cell = tds[pasalCol];
          const sc = uuStatuteRe.test(cell) ? 'uu:' : 'uud:';
          const rng = cell.match(/^(\d+)([a-z]?)\s*[-–—]\s*(\d+)([a-z]?)$/);
          if (rng) {
            if (rng[1] === rng[3] && rng[2] && rng[4] && rng[4].charCodeAt(0) - rng[2].charCodeAt(0) <= 12) {
              for (let c = rng[2].charCodeAt(0); c <= rng[4].charCodeAt(0); c++) res.add(sc + rng[1] + String.fromCharCode(c));
            }
            continue;
          }
          const withoutAyat = cell.replace(/\([^)]*\)/g, ' ').replace(/\b(?:uu|no|nomor|tahun)\s*\d+/gi, ' ');
          [...withoutAyat.matchAll(/\b(\d+[a-z]?)\b/gi)].forEach(mm => res.add(sc + mm[1].toLowerCase()));
        }
      }
    }
  }
  return res;
}
function lxStatutes(rawHtml) {
  const res = new Set();
  const text = String(rawHtml || '').replace(/<\/?(?:tr|td|th|li|p|div|br)\b[^>]*>/gi, ' | ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').toLowerCase();
  const re = /\b(uu(?:\s+prp)?|undang-undang(?!\s+dasar)|pp|peraturan\s+pemerintah|perppu|perpres|keppres|inpres|tap\s+mprs?|pmk|perma|pojk|pbi|se\s+menpanrb)\b(?:\s+(?:no\.?|nomor|ri|pdp|asn|tipikor|kip|tpks|psdn|pemda|ku[hp])){0,3}\s*(\d+|[ivx]+)\s*(?:tahun\s*|\/\s*(?:mprs?\/)?\s*)(\d{2,4})\b/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    let kind = m[1].replace(/\s+/g, ' ').trim();
    if (kind === 'undang-undang') kind = 'uu';
    else if (kind === 'peraturan pemerintah') kind = 'pp';
    else if (kind === 'uu prp') kind = 'uu';
    const num = m[2].toUpperCase();
    let yr = m[3];
    if (yr.length === 2) yr = (parseInt(yr, 10) > 40 ? '19' : '20') + yr;
    res.add(kind.toUpperCase() + ' ' + num + '/' + yr);
  }
  return res;
}
function lxFamOwners() {
  const map = new Map();
  (MATERI || []).forEach(m => {
    materiTopicFams(m).forEach(f => {
      if (!map.has(f)) map.set(f, new Set());
      map.get(f).add(m.id);
    });
  });
  return map;
}
const lxPlans = new Map();
const lxChoices = new Map();
const EBOOK_STEP_PREFIX = {
  'ebook-2026-twk-konsensus': () => 'Empat Konsensus Kebangsaan - ',
  'ebook-2026-twk-nasionalisme': () => 'Nasionalisme - ',
  'ebook-2026-twk-bela-negara': () => 'Bela Negara - ',
  'ebook-2026-twk-integritas': () => 'Integritas - ',
  'ebook-2026-twk-bahasa': () => 'Bahasa Indonesia - EYD · ',
  'ebook-2026-tiu-verbal': s => /induktif|argumen/i.test(s) ? 'Verbal - Penalaran Induktif · ' : /analitis|slot|rute/i.test(s) ? 'Verbal - Analitis · ' : 'Verbal - Silogisme · ',
  'ebook-2026-tiu-numerik': s => /deret|tabel pola|pola bilangan/i.test(s) ? 'Numerik - Deret Angka · ' : /berhitung|setara|perbandingan 3/i.test(s) ? 'Numerik - Berhitung · ' : 'Numerik - Perbandingan Kuantitatif · ',
  'ebook-2026-tiu-figural': s => /matriks/i.test(s) ? 'Figural - Penalaran Matriks · ' : /analogi/i.test(s) ? 'Figural - Analogi · ' : 'Figural - Serial · ',
  'ebook-2026-tkp-pelayanan': () => 'Pelayanan Publik - ',
  'ebook-2026-tkp-jejaring': () => 'Jejaring Kerja - ',
  'ebook-2026-tkp-sosbud': () => 'Sosial Budaya - ',
  'ebook-2026-tkp-tik': () => 'Adaptasi TIK - ',
  'ebook-2026-tkp-profesional': () => 'Profesionalisme - ',
  'ebook-2026-tkp-antiradikalisme': () => 'Anti Radikalisme - '
};
function inlineLessonQuestions(t, st, i) {
  return (st.quiz || []).map((q, n) => {
    const ans = q.ans ?? 0;
    const category = q.category || t.group;
    let sub = q.sub || t.title;
    const item = {
      ...q, id: q.id || `LQ-${t.id}-${i}-${n + 1}`, ans,
      scores: q.scores || (q.options || []).map((_, k) => k === ans ? 5 : 0),
      category, sub, ...(t.theme ? { materiId: t.id } : {})
    };
    const bucket = ['TWK', 'TIU', 'TKP'].includes(category) ? 'SKD_' + category : '';
    if (bucket && !kisi2026.inScope(item, bucket) && EBOOK_STEP_PREFIX[t.id]) {
      item.sub = EBOOK_STEP_PREFIX[t.id](sub) + sub;
    }
    return item;
  }).filter(questions.valid);
}
function lessonChoices(t) {
  if (hasLessonBook(t)) return lessonSteps(t).map((st, i) => inlineLessonQuestions(t, st, i));
  if (t.assessment) return lessonSteps(t).map(() => []);
  if (lxChoices.has(t.id)) return lxChoices.get(t.id);
  const fams = materiTopicFams(t);
  const famOwners = lxFamOwners();
  const steps = lessonSteps(t);
  const pool = materiPool(t).filter(q => questions.valid(q) && (t.allowLong || (q.fam && fams.has(q.fam)) || q.q.length <= 650));
  const stepPasList = steps.map(st => lxPasals(st.kind === 'tips' ? (st.title || '') + ' ' + (st.tips || []).join(' ') : (st.title || '') + ' ' + (st.html || ''), st.kind !== 'tips'));
  const stepStatList = steps.map(st => lxStatutes(st.kind === 'tips' ? (st.title || '') + ' ' + (st.tips || []).join(' ') : (st.title || '') + ' ' + (st.html || '')));
  const allStepFams = new Set();
  steps.forEach(st => [].concat(st.fam || []).forEach(f => allStepFams.add(f)));
  const isSkdTopic = ['TWK', 'TIU', 'TKP'].includes(t.group);

  const choices = steps.map((st, i) => {
    const stFams = st.fam ? [].concat(st.fam) : [];
    const want = lxTokens(st.kind === 'tips' ? (st.tips || []).join(' ') : st.title + ' ' + st.html);
    const allowedPasals = stepPasList[i];
    const allowedStats = stepStatList[i];
    const otherStepFams = new Set([...allStepFams].filter(f => !stFams.includes(f)));

    const filtered = pool.filter(q => {
      if (t.famOnly && stFams.length && !stFams.includes(q.fam)) return false;
      const ansOpt = (Array.isArray(q.options) && Number.isInteger(q.ans)) ? (q.options[q.ans] || '') : '';
      const qTxt = (q.q || '') + ' ' + (q.explanation || '') + ' ' + ansOpt;
      const qPas = lxPasals(qTxt, false);
      for (const p of qPas) {
        if (!allowedPasals.has(p)) return false;
      }
      const qStats = lxStatutes(qTxt);
      for (const s of qStats) {
        if (!allowedStats.has(s)) return false;
      }
      if (isSkdTopic) {
        if (q.fam && !fams.has(q.fam) && famOwners.has(q.fam)) return false;
        if (st.kind !== 'tips' && q.fam && otherStepFams.has(q.fam)) return false;
      }
      return true;
    });

    const ranked = filtered.map(q => {
      let tok = 0;
      lxQuestionTokens(q).forEach(w => { if (want.has(w)) tok++; });
      const inFam = Boolean(q.fam && stFams.includes(q.fam));
      if (tok === 0 && !inFam) return null;
      const isRoteTempl = /^(Seorang analis kebijakan sedang menyusun naskah akademik|Dalam sistem ketatanegaraan Republik Indonesia berdasarkan UUD NRI)/i.test(q.q || '');
      const hotsBonus = isRoteTempl ? -150 : (q.level === 'HOTS' ? 60 : isHotsQuestion(q) ? 45 : 0);
      let sc = tok * 3 + hotsBonus + (inFam ? 220 : (!q.fam || st.kind === 'tips' || !otherStepFams.has(q.fam) ? 40 : 0)) + (tok === 1 && !inFam ? -35 : 0);
      const ansOpt = (Array.isArray(q.options) && Number.isInteger(q.ans)) ? (q.options[q.ans] || '') : '';
      const qTxt = (q.q || '') + ' ' + (q.explanation || '') + ' ' + ansOpt;
      lxPasals(qTxt, false).forEach(p => { if (allowedPasals.has(p)) sc += 15; });
      lxStatutes(qTxt).forEach(s => { if (allowedStats.has(s)) sc += 15; });
      return { q, sc, h: hashStr(q.id + '|' + t.id) };
    }).filter(Boolean).sort((a, b) => (b.sc - a.sc) || (a.h - b.h));
    return inlineLessonQuestions(t, st, i).concat(ranked.map(r => r.q));
  });
  lxChoices.set(t.id, choices);
  return choices;
}
function lessonPlan(t) {
  if (lxPlans.has(t.id)) return lxPlans.get(t.id);
  const used = new Set();
  const isNk = kisi2026.isNonKisiTopic(t);
  const plan = lessonChoices(t).map((pool, i) => {
    const count = lessonQuestionCount(t, i);
    const pick = isNk
      ? pool.filter(q => questions.valid(q) && !used.has(questions.key(q))).slice(0, count)
      : selectQuestions(pool, count, used);
    pick.forEach(q => used.add(questions.key(q)));
    return pick;
  });
  lxPlans.set(t.id, plan);
  return plan;
}

/* v31: soal PENGGANTI. Jika jawaban salah, soal itu tidak diulang persis, melainkan diganti soal lain
   dengan KONSEP yang sama (label fam sama; bila tidak ada -> sub-topik sama + kemiripan kata kunci). */
function lessonReplacement(L, q) {
  const choices = lessonChoices(L.t)[L.i] || [];
  const otherPlan = new Set(lessonPlan(L.t).flat().map(x => x.id));
  const planRsv = planReservedSet();
  const qt = lxQuestionTokens(q);
  const idx = planQIndex();
  const alreadyUsed = new Set([...L.used].map(id => idx.get(questions.resolve(id))).filter(Boolean).map(questions.key));
  const reserved = new Set(reservedFinalKeys());
  const candidates = choices.filter(x => !reserved.has(questions.key(x)) && !seenBefore(x) && !L.used.has(x.id) && !alreadyUsed.has(questions.key(x)))
    .map(x => {
      let common = 0;
      lxQuestionTokens(x).forEach(w => { if (qt.has(w)) common++; });
      const concept = q.fam && x.fam === q.fam;
      const relevant = concept || x.sub === q.sub || common >= 5;
      const score = (concept ? 100 : 0) + (x.sub === q.sub ? 12 : 0) + Math.min(common, 24)
        - (otherPlan.has(x.id) || planRsv.has(questions.resolve(x.id)) ? 3 : 0);
      return { x, relevant, score };
    }).filter(c => c.relevant).sort((a, b) => b.score - a.score);
  return candidates[0]?.x || null;
}
/* v31: materi bertambah di bagian akhir (sebelum "Cara Menjawab Cepat") -> pindahkan penanda selesai langkah tips lama */
function lessonMigrateV31() {
  let changed = false;
  MATERI.forEach(t => {
    if (t.tipsFrom == null || !(t.tips || []).length) return;
    const e = lessonStore[t.id]; if (!e || e.mig31) return;
    const to = (t.sections || []).length;
    if (to > t.tipsFrom) {
      const wasDone = e.done && e.done[t.tipsFrom];
      if (e.done) delete e.done[t.tipsFrom];
      if (e.part) delete e.part[t.tipsFrom];
      if (wasDone) e.done[to] = 1;
    }
    e.mig31 = 1; e.mig35 = 1; changed = true;
  });
  if (changed) store.set(LESSON_KEY, lessonStore);
}
lessonMigrateV31();
/* v35: materi digabung/diperluas lagi -> pindahkan penanda langkah tips dari posisi lama (t.__prev) ke posisi baru */
function lessonMigrateV35() {
  let changed = false;
  MATERI.forEach(t => {
    if (t.__prev == null || !(t.tips || []).length) return;
    const e = lessonStore[t.id]; if (!e || e.mig35) return;
    const to = (t.sections || []).length;
    if (to > t.__prev) {
      const wasDone = e.done && e.done[t.__prev];
      if (e.done) delete e.done[t.__prev];
      if (e.part) delete e.part[t.__prev];
      if (wasDone) e.done[to] = 1;
    }
    e.mig35 = 1; changed = true;
  });
  if (changed) store.set(LESSON_KEY, lessonStore);
}
lessonMigrateV35();

/* ---------- halaman jalur (detail materi) ---------- */
const UUD_INDEX = '#/materi/twk-uud-lengkap/pasal';
const uudArticleLabel = id => 'Pasal ' + id.replace(/^[PT]-/, '');
const uudChapterLabel = (chapter, chapters) =>
  chapter.startsWith('BAB ') ? chapter + ' · ' + chapters[chapter] : chapters[chapter];

function renderUudReference(id) {
  const { articles, chapters, source } = window.CPNSUudNaskah;
  const lessons = window.CPNSUudLatihan;
  const pos = articles.findIndex(article => article.id === id);
  const article = articles[pos];
  const topicUrl = '#/materi/twk-uud-lengkap';
  const back = (href, label) => `<a class="uud-back" href="${href}">${icon('back', 'h-4 w-4')} ${label}</a>`;
  const nav = (item, label) => item
    ? `<a href="${UUD_INDEX}/${item.id}"><span>${label}</span><strong>${uudArticleLabel(item.id)}</strong></a>` : '';

  if (!article) {
    const groups = Object.entries(chapters).map(([chapter, title]) => `
      <section data-uud-chapter>
        <h2>${esc(uudChapterLabel(chapter, chapters))}</h2>
        <ul>${articles.filter(item => item.chapter === chapter).map(item => `
          <li data-uud-id="${item.id}" data-uud-text="${esc([title, lessons[item.id].title, lessons[item.id].summary].join(' ').toLowerCase())}">
            <a href="${UUD_INDEX}/${item.id}"><b>${uudArticleLabel(item.id)}</b><span>${esc(lessons[item.id].title)}</span></a>
          </li>`).join('')}</ul>
      </section>`).join('');
    shell('materi', `
      <div class="uud-page">
        ${back(topicUrl, 'UUD 1945 dan Amandemen')}
        <header class="uud-hero">
          <div><h1>Indeks Pasal UUD 1945</h1><p>73 pasal · 170 ayat · Aturan Peralihan dan Tambahan</p></div>
          <img src="img/uud-pasal-3d.webp" width="250" height="250" alt="">
        </header>
        <label class="uud-search">Cari pasal atau kata kunci <input type="search" id="uud-search" placeholder="Misalnya 28I, pendidikan, atau BPK" autocomplete="off"></label>
        <p id="uud-empty" role="status" hidden>Pasal tidak ditemukan. Coba nomor pasal atau kata kunci lain.</p>
        <div id="uud-groups" class="uud-groups">${groups}</div>
      </div>`);
    $('#uud-search')?.addEventListener('input', event => {
      const query = event.currentTarget.value.toLowerCase().trim()
        .replace(/^(?:pasal|ps\.)\s*/, '').replace(/^(\d+)\s+([a-z])$/, '$1$2');
      const byNumber = /^\d+[a-z]?$/.test(query);
      let found = false;
      for (const group of $('#uud-groups').querySelectorAll('[data-uud-chapter]')) {
        let visible = false;
        for (const row of group.querySelectorAll('[data-uud-id]')) {
          const number = row.dataset.uudId.toLowerCase();
          row.hidden = byNumber
            ? number !== query && number.replace(/[a-z]$/, '') !== query
            : !`${number} ${row.dataset.uudText}`.includes(query);
          visible ||= !row.hidden;
        }
        group.hidden = !visible;
        found ||= visible;
      }
      $('#uud-empty').hidden = found;
    });
    return;
  }

  const study = lessons[article.id];
  const label = uudArticleLabel(article.id);
  const basis = label + (study.ayat ? ` ayat (${study.ayat})` : article.id.includes('-') ? ' ' + chapters[article.chapter] : '');
  const renderChoice = ([option, reason], i) => `<label class="uud-choice">
    <input type="radio" name="uud-choice" value="${i}" required><span>${esc(option)}</span>
    <small hidden>${esc(reason)}</small></label>`;
  const choiceOrder = () => shuffle(study.choices.map((_, i) => i)).map(i => renderChoice(study.choices[i], i)).join('');
  shell('materi', `
    <div class="uud-page">
      ${back(UUD_INDEX, 'Indeks Pasal')}
      <header class="uud-hero">
        <div><p>${esc(uudChapterLabel(article.chapter, chapters))}</p><h1>${label} · ${esc(study.title)}</h1></div>
      </header>
      <section class="uud-panel">
        <h2>Ringkasan</h2><p>${esc(study.summary)}</p>
        <h3>Cara mengenali jebakan</h3><p>${esc(study.cue)}</p>
      </section>
      <section class="uud-panel">
        <h2>Bunyi resmi</h2>
        <blockquote>${article.text.map(ayat => `<p>${esc(ayat)}</p>`).join('')}</blockquote>
        <a class="uud-source" href="${source}#page=${article.page}" target="_blank" rel="noopener noreferrer">Naskah Mahkamah Konstitusi, edisi 2024</a>
      </section>
      <section class="uud-panel">
        <h2>Latihan kasus</h2>
        <form id="uud-quiz">
          <fieldset>
            <legend>${esc(study.question)}</legend>
            <p class="uud-feedback" role="status" tabindex="-1" hidden></p>
            <div id="uud-choices">${choiceOrder()}</div>
          </fieldset>
          <button type="submit" class="btn btn-primary btn-sm">Periksa jawaban</button>
          <button type="reset" class="btn btn-outline btn-sm" hidden>Coba lagi</button>
        </form>
      </section>
      <nav class="uud-pagination" aria-label="Pasal sebelumnya dan berikutnya">${nav(articles[pos - 1], 'Sebelumnya')}${nav(articles[pos + 1], 'Berikutnya')}</nav>
    </div>`);
  const form = $('#uud-quiz');
  if (!form) return;
  const feedback = form.querySelector('.uud-feedback');
  const submit = form.querySelector('[type="submit"]');
  const retry = form.querySelector('[type="reset"]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const picked = form.querySelector('input:checked');
    if (submit.hidden || !picked) return;
    const correct = study.scores[picked.value] === 5;
    for (const choice of form.querySelectorAll('.uud-choice')) {
      const input = choice.querySelector('input');
      const right = study.scores[input.value] === 5;
      choice.dataset.result = right ? 'correct' : input.checked ? 'incorrect' : 'other';
      choice.querySelector('small').prepend(right ? 'Tepat. ' : 'Pengecoh. ');
      choice.querySelector('small').hidden = false;
      input.disabled = true;
    }
    feedback.textContent = `${correct ? 'Jawaban tepat.' : 'Jawaban belum tepat.'} Dasar jawaban ${basis} UUD NRI Tahun 1945 (hasil perubahan 1999–2002).`;
    submit.hidden = true;
    retry.hidden = false;
    feedback.hidden = false;
    feedback.focus();
  });
  form.addEventListener('reset', event => {
    event.preventDefault();
    $('#uud-choices').innerHTML = choiceOrder();
    feedback.hidden = true;
    retry.hidden = true;
    submit.hidden = false;
    form.querySelector('input').focus();
  });
}

function renderMateriDetail(t, patternId) {
  const isSkb = t.group === 'SKB';
  const st = GROUP_STYLE[t.group] || GROUP_STYLE.SKB;
  const relatedPractice = {
    'ebook-2026-tiu-verbal': ['pola-tiu-logika-lanjutan', 'Latih logika dan penjadwalan lanjutan'],
    'ebook-2026-tiu-numerik': ['pola-tiu-cerita-lanjutan', 'Latih soal cerita lanjutan']
  }[t.id];
  const list = materiSiblings(t);
  const idx = list.indexOf(t), prev = list[idx - 1], next = idx >= 0 ? list[idx + 1] : null;
  const themeRoute = materiThemeRoute(t.theme);
  const isNonKisi = kisi2026.isNonKisiTopic(t);
  const backUrl = isNonKisi ? '#/non-kisi' : '#/materi/' + (themeRoute || (isSkb ? 'skb' : 'skd'));
  const backLabel = isNonKisi ? 'Arsip Non Kisi-Kisi' : t.theme ? 'Materi ' + t.theme : isSkb ? 'Materi SKB' : 'Materi SKD';
  const badgeLabel = isNonKisi ? 'Non Kisi-Kisi' : isSkb ? (t.skbCategory ? `SKB ${t.skbCategory}` : 'SKB') : t.group;

  const steps = lessonSteps(t), done = lessonDone(t), prog = lessonProgress(t);
  const core = hasLessonBook(t);
  const nowIdx = steps.findIndex((_, i) => !done[i]);           // -1 = semua selesai
  const allDone = nowIdx === -1;
  const pool = materiPracticePool(t);
  const XS = [0, 40, 66, 40, 0, -40, -66, -40];

  const nodes = steps.map((s, i) => {
    const isDone = !!done[i], isNow = i === nowIdx, locked = !isDone && !isNow && (!core || !done[0]);
    const pt = isNow ? lessonPart(t, i) : null;                  // materi sudah dibaca, soal belum tuntas
    const cls = isDone ? 'done' : isNow ? (pt ? 'now part' : 'now') : locked ? 'lock' : 'ready';
    const ic = isDone ? 'tick' : locked ? 'lock' : (s.kind === 'tips' ? 'bolt' : s.kind === 'core' ? 'puzzle' : 'book');
    return `
      <div class="lx-step" style="--x:${XS[i % XS.length]}px">
        <button type="button" class="lx-node ${cls}" onclick="App.lessonOpen('${t.id}',${i})" aria-label="Langkah ${i + 1}: ${esc(MateriVisual.clean(s.title))}${isDone ? ' (selesai)' : locked ? ' (terkunci)' : pt ? ` (soal ${pt.solved} dari ${pt.total})` : ''}">
          ${isNow ? `<span class="lx-bubble">${pt ? pt.solved + '/' + pt.total : 'MULAI'}</span>` : ''}${icon(ic, 'h-8 w-8')}
        </button>
        <div class="lx-label ${locked ? 'dim' : ''}">${esc(MateriVisual.clean(s.title))}</div>
        ${pt ? `<div class="lx-sub">Materi dibaca · soal ${pt.solved}/${pt.total}</div>` : core && s.quiz?.length ? `<div class="lx-sub">1 contoh · ${s.quiz.length} soal latihan</div>` : ''}
      </div>`;
  }).join('');

  const hasFinalQuiz = pool.length > 0;
  const canPractice = hasFinalQuiz;
  const finalLabel = t.assessment ? 'Tes Akhir' : core ? 'Latihan tambahan' : 'Tantangan Akhir';
  const assessmentResult = t.assessment ? (isNonKisi ? nonKisiResults : results)[editionKey('MATERI-' + t.id, t.edition)] : null;
  const finalOpen = allDone;
  const finalNode = core && !hasFinalQuiz ? '' : `
      <div class="lx-step" style="--x:${XS[steps.length % XS.length]}px">
        <button type="button" class="lx-node final ${allDone ? 'now' : 'lock'}" onclick="${canPractice ? `App.lessonFinal('${t.id}')` : `App.rangkuman('${t.id}')`}" aria-label="${canPractice ? finalLabel : 'Ringkasan panduan'}${finalOpen ? '' : ' (terkunci)'}">
          ${!core && allDone ? `<span class="lx-bubble">${hasFinalQuiz ? 'COBA!' : 'TUNTAS'}</span>` : ''}
          ${icon(finalOpen ? (canPractice ? 'trophy' : 'book') : 'lock', 'h-8 w-8')}
        </button>
        <div class="lx-label ${finalOpen ? '' : 'dim'}">${canPractice ? finalLabel : 'Panduan Selesai'}${hasFinalQuiz ? ` · ${Math.min(core ? 6 : 10, pool.length)} soal` : ''}</div>
      </div>`;

  const cta = t.psiAuditor
    ? `<div class="mt-4 flex flex-col gap-2 sm:flex-row">
         <button type="button" class="lx-btn lx-gold sm:flex-1" onclick="document.getElementById('tryout-psikotes')?.scrollIntoView()">${icon('play', 'h-5 w-5')} Pilih Tryout Psikotes</button>
         <button class="lx-btn lx-green sm:flex-1" onclick="${allDone ? `App.lessonFinal('${t.id}')` : `App.lessonOpen('${t.id}',${nowIdx})`}">${icon(allDone ? 'trophy' : 'book', 'h-5 w-5')} ${allDone ? 'Tantangan 10 Soal' : (prog.done || prog.cur ? 'Lanjutkan Materi' : 'Baca Materi')}</button>
       </div>`
    : (allDone
      ? (canPractice
        ? `<button class="lx-btn lx-gold mt-4" onclick="App.lessonFinal('${t.id}')">${icon('trophy', 'h-5 w-5')} ${finalLabel}</button>`
        : `<button class="lx-btn lx-gold mt-4" onclick="App.rangkuman('${t.id}')">${icon('book', 'h-5 w-5')} Buka Rangkuman Lengkap</button>`)
      : `<button class="lx-btn lx-green mt-4" onclick="App.lessonOpen('${t.id}',${nowIdx})">${icon('play', 'h-5 w-5')} ${core ? (done[0] ? 'Lanjut ke latihan' : 'Baca Pendalaman') : prog.done || prog.cur ? 'Lanjutkan' : 'Mulai Belajar'}</button>`);

  const navBtn = (x, dir) => x
    ? `<a href="#/materi/${x.id}" class="btn btn-ghost h-auto min-h-12 w-full min-w-0 flex-nowrap justify-${dir === 'p' ? 'start' : 'end'} gap-2 rounded-xl border border-slate-200/90 bg-white py-2 normal-case text-slate-700">
         ${dir === 'p' ? icon('back', 'h-4 w-4 shrink-0') : ''}<span class="min-w-0 text-left"><span class="block text-[0.65rem] font-bold uppercase text-slate-400">${dir === 'p' ? 'Sebelumnya' : 'Berikutnya'}</span><span class="block break-words text-sm font-bold leading-snug">${esc(x.title)}</span></span>${dir === 'n' ? icon('arrowR', 'h-4 w-4 shrink-0') : ''}
       </a>` : '';

  shell('materi', `
    ${breadcrumb([['#/', 'Beranda'], [backUrl, backLabel], [null, esc(t.title)]])}
    <div class="mx-auto max-w-xl">
      <!-- Mobile App-Bar (Khusus Layar Kecil, Anti-Tumpang Tindih) -->
      <a href="${backUrl}" class="mt-3 inline-flex items-center gap-1.5 min-h-10 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs ring-1 ring-slate-200 active:scale-95 sm:hidden">${icon('back', 'h-3.5 w-3.5 text-primary')}<span>${backLabel}</span></a>
      <div class="lx-hero mt-3">
        <div class="flex items-center justify-between gap-2">
          <span class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"><span class="badge border-0 bg-white/20 font-bold text-white">${badgeLabel}</span>
          <span class="text-xs font-bold text-white/90">${prog.done}/${prog.total} langkah${prog.cur ? ` · soal ${prog.cur.solved}/${prog.cur.total}` : ''}</span></span>
          <div class="flex flex-wrap items-center justify-end gap-2">
            ${core ? '' : `<button type="button" class="lx-sum" onclick="App.rangkuman('${t.id}')">${icon('book', 'h-4 w-4')} RANGKUMAN</button>`}
            ${materiFavoriteButton(t)}
          </div>
        </div>
        <h1 class="mt-2 text-xl font-extrabold leading-snug">${esc(t.title)}</h1>
        <p class="mt-1 text-xs leading-relaxed text-white/85">${esc(t.summary)}</p>
        <div class="lx-track mt-3" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog.live}"><div class="lx-fill" style="width:${Math.max(prog.live, 4)}%"></div></div>
        ${cta}
      </div>
      ${['twk-uud-lengkap', 'ebook-2026-twk-konsensus'].includes(t.id) ? `<a class="uud-index-link" href="${UUD_INDEX}">
        <img src="img/uud-pasal-3d.webp" width="250" height="250" alt="">
        <span><b>Indeks Pasal UUD 1945</b><small>Bunyi resmi, ringkasan, dan latihan per pasal</small></span>
        ${icon('arrowR', 'h-5 w-5')}
      </a>` : ''}
      ${isNonKisi ? `<div class="non-kisi-banner mt-3"><b>Non Kisi-Kisi:</b> Modul ini berada di luar kisi-kisi resmi SKD CPNS TA 2026 (KepmenPANRB 674/2026) dan dipisahkan dari Planning, Tryout reguler, serta Materi inti. <a href="#/non-kisi" class="font-bold underline">Lihat semua Non Kisi-Kisi</a></div>` : ''}
      ${assessmentResult?.first ? `<p class="mt-3 text-sm text-slate-600">Skor pertama <b>${assessmentResult.first.score}/${assessmentResult.first.max}</b> · Skor terakhir <b>${assessmentResult.last.score}/${assessmentResult.last.max}</b></p>` : ''}
      ${renderExamResumeCard(s => s.pack.key === 'MATERI-' + t.id, 'mt-3')}
      ${renderLessonResumeCard(t.id, 'mt-3')}
      ${relatedPractice ? `<a class="btn btn-outline btn-sm mt-3" href="#/materi/${relatedPractice[0]}">${relatedPractice[1]}</a>` : ''}
      ${t.patterns ? '<p class="mt-3 text-sm text-slate-600">Geser halaman Pendalaman. Setiap pola punya contoh dengan pembahasan dan latihan. Selesaikan semua pola untuk membuka tes akhir lima soal.</p>' : core ? '<p class="mt-3 text-sm text-slate-600">Baca Pendalaman, lalu pelajari contoh dan uji pola yang sama dengan soal lima pilihan.</p>' : ''}
      ${t.coverageStudy?.length ? `<section class="mt-4 rounded-xl border border-slate-200 bg-white p-3">
        <h2 class="font-extrabold">Penguatan pola</h2>
        <p class="text-xs text-slate-600">Contoh terbimbing dan latihan berbeda dari soal Tryout.</p>
        ${t.coverageStudy.map(st => `<details id="materi-pola-${st.id}" class="ui-result-details mt-2"${st.id === patternId ? ' open' : ''}><summary>${esc(skdPatterns.get(st.id).title)}</summary>
          <p class="my-2 text-sm">${esc(st.rule)}</p>${rkQuestion(st.example, 1, true, t.group === 'TKP')}
          <button class="btn btn-primary btn-sm w-full mt-2" onclick="App.startPatternPractice('${st.id}', true)">Latih pola ini</button></details>`).join('')}
      </section>` : ''}
      <div class="lx-path" aria-label="Jalur belajar">${nodes}${finalNode}</div>
      ${t.psiAuditor ? psikotesTryoutCards() : ''}
      <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">${navBtn(prev, 'p')}${navBtn(next, 'n')}</div>
    </div>
  `);
}

/* ---------- layar satu langkah: baca -> soal -> hasil ---------- */
function lessonOpen(id, i, opts = {}) {
  const t = findTopicById(id); if (!t) return;
  const steps = lessonSteps(t); if (!steps[i]) return;
  if (hasLessonBook(t) && i > 0 && !lessonDone(t)[0]) i = 0;
  if (!hasLessonBook(t) && i > 0 && !lessonDone(t)[i - 1]) { toast('Selesaikan langkah sebelumnya dulu ya 🔒'); return; }
  const ld = loadLessonDraft();
  const ldMatch = ld && ld.id === id && ld.i === i ? ld : null;
  const pt = lessonDone(t)[i] ? null : lessonPart(t, i);
  const srcPart = pt || (ldMatch && ldMatch.phase === 'quiz' ? ldMatch : null);
  const plan = lessonPlan(t);
  const reserved = new Set(plan.flatMap((qs, n) => n === i ? [] : qs.map(questions.key)));
  const choices = lessonChoices(t)[i];
  const choiceKeys = new Set(choices.map(questions.key));
  const ordered = (plan[i] || []).concat(choices.filter(q => !reserved.has(questions.key(q))), choices);
  const idx = planQIndex();
  const used = new Set((srcPart?.used || []).map(questions.resolve));
  const saved = Array.isArray(srcPart?.queue)
    ? srcPart.queue.map(qid => idx.get(questions.resolve(qid))).filter(q => q && choiceKeys.has(questions.key(q)))
    : [];
  const savedKeys = new Set();
  const queue = saved.filter(q => {
    const key = questions.key(q);
    if (savedKeys.has(key)) return false;
    savedKeys.add(key);
    return true;
  });
  const needed = srcPart && srcPart.total > srcPart.solved ? srcPart.total - srcPart.solved : lessonQuestionCount(t, i);
  const available = ordered.filter(q => !used.has(q.id));
  queue.push(...selectQuestions(available, needed - queue.length, savedKeys));
  const resumeQuiz = !!(srcPart && queue.length && (srcPart === pt || ldMatch?.phase === 'quiz'));
  const solved = resumeQuiz ? (srcPart.solved || 0) : 0;
  queue.forEach(q => used.add(q.id));
  const phase = resumeQuiz ? 'quiz' : (ldMatch?.phase || 'read');
  const restoreCheck = phase === 'quiz' && !!(ldMatch?.checked || pt?.checked);
  const picked = phase === 'quiz' ? (ldMatch?.picked ?? pt?.picked ?? null) : null;
  const pendingId = ldMatch?.pendingId || pt?.pendingId || null;
  const pending = (restoreCheck && pendingId) ? (idx.get(questions.resolve(pendingId)) || null) : null;
  lesson = {
    t, steps, i, phase, queue, total: solved + queue.length, solved,
    picked, checked: restoreCheck && picked !== null, ok: !!(ldMatch?.ok ?? pt?.ok), used,
    planning: opts.planning || ldMatch?.planning || null, bookDirection: opts.bookDirection || 0,
    answered: resumeQuiz ? (srcPart.answered ?? solved) : 0,
    correct: resumeQuiz ? (srcPart.correct ?? solved) : 0, pending,
    hintUsed: !!(ldMatch?.hintUsed ?? pt?.hintUsed)
  };
  if (!lessonDone(t)[i]) {
    const key = lessonKey(t);
    const stEntry = lessonStore[key] || (lessonStore[key] = { done: {} });
    stEntry.lastStep = i;
    stEntry.at = Date.now();
    delete stEntry.hiddenHome;
    store.set(LESSON_KEY, lessonStore);
  }
  saveLessonDraft(true);
  document.documentElement.classList.add('lx-open');
  let el = $('#lesson');
  if (!el) {
    el = document.createElement('div'); el.id = 'lesson'; el.className = 'lx-overlay';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el);
    lessonBindBookControls(el);
  }
  try { if (!(history.state && history.state.lx)) history.pushState({ lx: 1 }, ''); } catch (e) { /* abaikan */ }
  lessonPaint();
}
function lessonClose(fromPop, returnToDay = false) {
  if (!lesson) return;
  const t = lesson.t;
  const planning = lesson.planning;
  if (lesson.phase === 'result') clearLessonDraft();
  else {
    if (lesson.phase === 'quiz') lessonSetPart(lesson);
    saveLessonDraft(false);
  }
  lesson = null;
  const el = $('#lesson'); if (el) el.remove();
  document.documentElement.classList.remove('lx-open');
  if (!fromPop) {
    try {
      if (history.state?.lxBookTrail) history.replaceState(null, '');
      else if (history.state?.lx) history.back();
    } catch (e) { /* abaikan */ }
  }
  if (location.hash.indexOf('#/materi/' + t.id) === 0) { const y = window.scrollY; renderMateriDetail(t); window.scrollTo(0, y); }
  else if (isPlanningRoute()) {
    const y = window.scrollY; renderPlanning(); window.scrollTo(0, y);
    if (returnToDay && planning && planning.at === planCfg?.at) {
      planDayOpen(planning.day, planning.companionFor || t.id);
    }
  }
  else if (!exam && (!location.hash || location.hash === '#/')) renderHome();
}
window.addEventListener('popstate', () => { if (lesson && !rk) lessonClose(true, true); });

function lessonPaint(react = false) {
  const el = $('#lesson'); if (!el || !lesson) return;
  const L = lesson, st = L.steps[L.i];
  const core = hasLessonBook(L.t);
  if (lessonBookIsOpen(L)) {
    lessonPaintBook(el, L);
    return;
  }
  const returningFromBook = el.classList.contains('lx-book-open');
  el.classList.remove('lx-book-open');
  el.removeAttribute('aria-labelledby');
  const oldBody = el.querySelector('.lx-body'), keep = oldBody ? oldBody.scrollTop : 0, keepKey = el.dataset.k;
  const key = L.phase + ':' + (L.queue[0] ? L.queue[0].id : '') + ':' + L.i;
  const pct = L.phase === 'result' ? 100 : L.phase === 'quiz' ? Math.round(L.solved / Math.max(L.total, 1) * 100) : 0;
  const top = `
    <div class="lx-top">
      <button type="button" class="lx-x" onclick="App.lessonClose()" aria-label="Tutup">${icon('x', 'h-6 w-6')}</button>
      <div class="lx-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="lx-fill" style="width:${Math.max(pct, L.phase === 'result' ? 100 : 5)}%"></div></div>
      <button type="button" class="lx-sum lx-sum-sm" onclick="${core ? 'App.lessonReferenceBook()' : `App.rangkuman('${L.t.id}')`}">${icon('book', 'h-4 w-4')} ${core ? 'PENDALAMAN' : 'RANGKUMAN'}</button>
    </div>`;
  let main = '', foot = '';

  if (L.phase === 'read') {
    const body = core ? lessonWorkedExample(st, L.t)
      : st.kind === 'tips'
        ? `<div class="lx-card tips"><ol class="space-y-3">${st.tips.map((x, n) => `<li class="flex items-start gap-3 text-[0.95rem] leading-relaxed"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-black text-amber-950">${n + 1}</span><span class="min-w-0 flex-1">${L.t.group === 'TIU' ? window.TiuFractions.html(x) : x}</span></li>`).join('')}</ol></div>`
        : `<div class="materi-body">${wrapTables(st.html, L.t.group)}</div>`;
    main = `<div class="lx-wrap">
        <span class="lx-chip ${st.kind === 'tips' ? 'tips' : ''}">${icon(st.kind === 'tips' ? 'bolt' : 'book', 'h-4 w-4')} Langkah ${L.i + 1} dari ${L.steps.length}</span>
        <h2 class="lx-title">${esc(MateriVisual.clean(st.title))}</h2>${body}</div>`;
    foot = `<div class="lx-foot"><div class="lx-foot-in"><button class="lx-btn lx-blue" onclick="App.lessonStartQuiz()">${core ? 'Kerjakan soal latihan' : L.total ? 'Lanjut ke soal' : 'Selesai membaca'} ${icon('arrowR', 'h-5 w-5')}</button></div></div>`;
  } else if (L.phase === 'quiz') {
    const q = L.queue[0];
    const group = L.t.patterns ? q.category : L.t.group;
    if (!kisi2026.isNonKisiTopic(L.t)) markSeen(q);
    const opts = q.options.map((o, k) => {
      let c = '';
      if (L.checked) c = k === q.ans ? 'is-ok' : (k === L.picked ? 'is-bad' : '');
      else if (k === L.picked) c = 'is-pick';
      return `<button type="button" class="lx-opt ${c}" ${L.checked ? 'disabled' : ''} onclick="App.lessonPick(${k})"><span class="lx-k">${LETTERS[k]}</span><span class="lx-t">${escO(o, q)}</span></button>`;
    }).join('');
    main = `<div class="lx-wrap">
        <div class="flex items-center justify-between gap-2"><span class="lx-chip">${icon('puzzle', 'h-4 w-4')} ${core && L.total === 1 ? 'Latihan · 5 pilihan' : `Soal ${Math.min(L.solved + 1, L.total)} dari ${L.total}`}</span>${!L.checked && !core ? `<button type="button" class="lx-reread" onclick="App.lessonReread()">${icon('book', 'h-4 w-4')} Baca ulang materi</button>` : ''}</div>
        <div class="mt-3 mb-4 whitespace-pre-line text-[1.02rem] font-bold leading-relaxed text-slate-900">${escQ(q)}</div>
        ${q.svg ? `<div class="q-svg mb-4 overflow-auto rounded-xl bg-base-200/60 p-3">${q.svg}</div>` : ''}
        ${L.checked ? '' : questionHint(q, group, false, '', false, L.t.patterns ? st : null, true)}
        <div role="group" aria-label="Pilihan jawaban">${opts}</div>
        ${L.showHelp ? `<section class="lx-reteach" id="lx-reteach" tabindex="-1"><h3>Belum paham? Uji pola pada kasus lain</h3>
          ${questionHint(q, group, false, '', true, L.t.patterns ? st : null)}
          ${core && !L.t.patterns ? `<details class="ui-hint"><summary>Lihat lagi contoh yang dibahas</summary>${lessonWorkedExample(st, L.t)}</details>` : ''}</section>` : ''}</div>`;
    if (!L.checked) {
      foot = `<div class="lx-foot"><div class="lx-foot-in"><button class="lx-btn lx-green" ${L.picked === null ? 'disabled' : ''} onclick="App.lessonCheck()">Periksa</button></div></div>`;
    } else {
      const { comparison, guide, explanation } = skdStudy.feedback(q, L.picked);
      const answer = comparison || (!L.ok ? `<div><b>${group === 'TKP' ? 'Opsi terbaik' : 'Jawaban benar'}:</b> ${LETTERS[q.ans]}. ${escO(q.options[q.ans], q)}</div>` : '');
      foot = `<div class="lx-sheet ${L.ok ? 'ok' : 'bad'}" role="status" aria-live="polite"><div class="lx-sheet-in">
          <h3 class="ui-feedback-heading">${reactionMark(L.ok ? 'ok' : 'retry', react)} ${core && group === 'TKP' ? `Skor ${q.scores[L.picked]}/5` : L.ok ? 'Tepat' : 'Belum tepat'}</h3>
          ${kisi2026.isNonKisiTopic(L.t) ? '' : questionPatternHTML(q, L.t.id)}
          <div class="lx-why">
            ${answer}
            ${explanation ? `<div class="mt-1.5"><b>Pembahasan:</b> ${explanation}</div>` : ''}
            ${!L.ok ? `<div class="mt-1.5">${kisi2026.isNonKisiTopic(L.t) ? 'Skor latihan Non Kisi-Kisi dipisahkan dari Bank Salah &amp; riwayat resmi.' : core ? 'Disimpan di Bank Salah untuk diulang nanti.' : L.pending ? 'Soal ini diganti soal baru dengan konsep yang sama.' : 'Baca pembahasannya, lalu lanjut.'}</div>` : ''}
            ${q.trick && !String(q.explanation || '').includes(q.trick) ? `<div class="mt-1.5"><b>Trik:</b> ${questionText(q, formatOptionReferences(q, q.trick))}</div>` : ''}
            ${guide}
          </div>
          ${!L.ok && !kisi2026.isNonKisiTopic(L.t) && !q.nonKisi ? `<div class="mt-2">${skillFeedbackButton(q)}</div>` : ''}
          <div class="lx-feedback-actions">
            ${!L.ok ? `<button type="button" class="lx-btn lx-ghost" aria-expanded="${Boolean(L.showHelp)}" onclick="App.lessonExplainAgain()">${L.showHelp ? 'Tutup bantuan' : 'Belum paham'}</button>` : ''}
            <button type="button" class="lx-btn lx-green" onclick="App.lessonNext()" ${L.ok ? '' : 'aria-label="Sudah paham, lanjut"'}>${L.ok ? 'Lanjut' : `Sudah paham ${icon('arrowR', 'h-4 w-4')}`}</button>
          </div>
        </div></div>`;
    }
  } else {
    const nextI = core ? L.steps.findIndex((_, index) => !lessonDone(L.t)[index]) : L.i + 1;
    const hasNext = nextI >= 0 && nextI < L.steps.length;
    const drillSize = materiPracticePool(L.t).length;
    const finalLabel = L.t.assessment ? 'Tes Akhir' : core ? 'Latihan tambahan' : 'Tantangan Akhir';
    const perfect = L.answered > 0 && L.correct === L.answered;
    main = `<div class="lx-wrap lx-done">
        ${perfect ? scoreConfetti() : ''}
        <div class="lx-medal" aria-hidden="true">${hasNext ? '⭐' : '🏆'}</div>
        <h2 class="mt-5 text-2xl font-black text-neutral">${hasNext ? 'Langkah selesai!' : 'Semua langkah selesai!'}</h2>
        ${perfect ? '<p class="study-perfect-note">Semua jawaban tepat</p>' : ''}
        <p class="mt-1 text-sm text-slate-600">${esc(L.t.title)}</p>
        ${L.total ? `<div class="mt-5 flex justify-center gap-3"><div class="lx-stat"><b>${L.correct}/${L.answered}</b><span>Skor (benar/dijawab)</span></div><div class="lx-stat"><b>${L.i + 1}/${L.steps.length}</b><span>Langkah</span></div></div>` : ''}
        <p class="mt-5 text-sm text-slate-600">${hasNext ? (core ? 'Lanjutkan ke langkah yang belum selesai.' : 'Langkah berikutnya sudah terbuka.') : (drillSize ? `Kamu bisa lanjut ke ${finalLabel.toLowerCase()}.` : 'Jalur belajar topik ini selesai.')}</p></div>`;
    const canFinal = !hasNext && drillSize > 0;
    foot = `<div class="lx-foot"><div class="lx-foot-in">
        ${hasNext ? `<button class="lx-btn lx-green" onclick="App.lessonAdvance(${nextI})">Langkah berikutnya ${icon('arrowR', 'h-5 w-5')}</button>`
        : canFinal ? `<button class="lx-btn lx-gold" onclick="App.lessonFinalFromDone()">${icon('trophy', 'h-5 w-5')} ${finalLabel}</button>`
          : core ? '' : `<button class="lx-btn lx-gold" onclick="const tid=lesson?.t?.id; App.lessonClose(); if(tid) App.rangkuman(tid)">${icon('book', 'h-5 w-5')} Buka Rangkuman Lengkap</button>`}
        <button class="lx-btn lx-ghost" onclick="App.lessonClose()">Kembali ke jalur</button></div></div>`;
  }

  el.dataset.k = key;
  el.innerHTML = `${top}<div class="lx-body">${main}</div>${foot}`;
  const nb = el.querySelector('.lx-body');
  if (nb) nb.scrollTop = returningFromBook ? (L.referenceScroll || 0) : (keepKey === key ? keep : 0);
  if (returningFromBook) el.querySelector('.lx-sum')?.focus?.({ preventScroll: true });
}
const lessonApi = {
  lessonOpen,
  lessonClose: () => lessonClose(false, true),
  lessonBookMove,
  lessonReferenceBook() {
    if (!lesson || !hasLessonBook(lesson.t)) return;
    lesson.previewBook = true;
    lesson.referenceScroll = $('#lesson .lx-body')?.scrollTop || 0;
    lessonPaint();
  },
  lessonBookClose() {
    if (lesson?.previewBook) {
      lesson.previewBook = false;
      lessonPaint();
    } else lessonClose(false, true);
  },
  lessonAdvance(i) {
    if (lesson) lessonOpen(lesson.t.id, i, { planning: lesson.planning });
  },
  lessonStartQuiz() {
    if (!lesson) return;
    if (lesson.steps[lesson.i].kind === 'pendalaman') {
      if (lessonBookPage(lesson) !== lessonBookPages(lesson).length - 1) return;
      if (lesson.steps.length > 1) {
        lessonMarkDone(lesson.t, lesson.i);
        if (lesson.planning) lessonRecordPlanning(lesson);
        const next = lesson.steps.findIndex((_, i) => !lessonDone(lesson.t)[i]);
        this.lessonAdvance(next < 0 ? 1 : next);
        return;
      }
    }
    if (!lesson.total) { lessonMarkDone(lesson.t, lesson.i); if (lesson.planning) lessonRecordPlanning(lesson); lesson.phase = 'result'; clearLessonDraft(); }
    else { lesson.phase = 'quiz'; lessonSetPart(lesson); saveLessonDraft(true); }   // materi selesai dibaca = tersimpan
    lessonPaint();
  },
  lessonReread() { if (!lesson || lesson.phase !== 'quiz') return; lesson.phase = 'read'; lesson.picked = null; lesson.checked = false; lesson.showHelp = false; saveLessonDraft(true); lessonPaint(); },
  lessonPick(k) {
    if (!lesson || lesson.phase !== 'quiz' || lesson.checked) return;
    const q = lesson.queue[0];
    if (!q || !Array.isArray(q.options) || k < 0 || k >= q.options.length) return;
    lesson.picked = k;
    lessonSetPart(lesson);
    saveLessonDraft(true);
    lessonPaint();
  },
  lessonCheck() {
    if (!lesson || lesson.phase !== 'quiz' || lesson.checked || lesson.picked === null) return;
    const q = lesson.queue[0];
    if (!q) return;
    const ok = lesson.picked === q.ans;
    const core = hasLessonBook(lesson.t);
    const group = lesson.t.patterns ? q.category : lesson.t.group;
    const isNkTopic = kisi2026.isNonKisiTopic(lesson.t) || Boolean(q.nonKisi);
    if (!isNkTopic && core && updateWrongQuestion(q, q.scores[lesson.picked], group === 'SKD' ? 'MATERI' : 'SKD_' + group, Date.now(), 5)) {
      store.set(WRONG_KEY, wrongMap);
    }
    let pending = null;
    if (!ok && !core) {
      try { pending = lessonReplacement(lesson, q); }
      catch (err) { console.error('lessonReplacement error:', err); }
    }
    lesson.ok = ok;
    lesson.pending = pending;
    lesson.checked = true;
    lesson.answered++;
    if (ok) lesson.correct++;
    recordLessonOutcome(lesson.t, q, lesson.picked, lesson);
    lessonSetPart(lesson);
    saveLessonDraft(true);
    lessonPaint(true);
  },
  lessonExplainAgain() {
    if (!lesson?.checked || lesson.ok) return;
    lesson.showHelp = !lesson.showHelp;
    lessonPaint();
    if (lesson.showHelp) $('#lx-reteach')?.focus();
  },
  lessonNext() {
    if (!lesson || !lesson.checked) return;
    lesson.showHelp = false;
    lesson.queue.shift();
    if (lesson.pending) {
      lesson.queue.push(lesson.pending);
      lesson.used.add(lesson.pending.id);
    } else {
      lesson.solved++;
    }
    lesson.pending = null;
    lesson.picked = null; lesson.checked = false; lesson.ok = false; lesson.hintUsed = false;
    if (lesson.queue.length) { lessonSetPart(lesson); saveLessonDraft(true); }
    else {
      lessonMarkDone(lesson.t, lesson.i, lesson);
      if (lesson.answered >= 2 && lesson.correct === lesson.answered && weakMateri[lesson.t.id]) {
        delete weakMateri[lesson.t.id];
        window.Auth?.tombstone?.('weak', lesson.t.id);
        store.set(WEAK_MATERI_KEY, weakMateri);
      }
      if (lesson.planning) lessonRecordPlanning(lesson);
      lesson.phase = 'result';
      clearLessonDraft();
    }
    lessonPaint();
  },
  lessonFinal(id) {
    const t = findTopicById(id); if (!t) return;
    const prog = lessonProgress(t);
    if (prog.done < prog.total) { toast(t.assessment ? 'Selesaikan materi untuk membuka tes akhir.' : 'Selesaikan jalur belajar untuk membuka latihan tambahan.'); return; }
    App.startMateriPractice(id);
  },
  lessonFinalFromDone() { if (!lesson) return; const id = lesson.t.id; try { if (history.state && history.state.lx) history.replaceState(null, '', location.href); } catch (e) { /* abaikan */ } lessonClose(true); App.lessonFinal(id); }
};

/* ==========================================================================
   RANGKUMAN MATERI (v36) & RANGKUMAN GLOBAL SKD
   Tombol RANGKUMAN di tiap materi, plus Rangkuman Global TWK / TIU / TKP yang
   menggabungkan seluruh pecahan materi menjadi satu halaman utuh lengkap dengan
   daftar isi, pencarian, rumus, studi kasus, tips cepat, dan contoh soal.
   ========================================================================== */
let rk = null;   // { mode: 'topic', t } | { mode: 'global', group }
function saveRkDraft(openState = true) {
  if (!rk || (rk.mode !== 'topic' && rk.mode !== 'global')) return;
  const scr = $('#rk-scroll');
  draftStore.set(RK_DRAFT_KEY, {
    v: 1,
    mode: rk.mode,
    key: rk.mode === 'topic' ? rk.t?.id : rk.group,
    ch: Number.isInteger(rk.ch) ? rk.ch : null,
    scrollTop: scr ? (scr.scrollTop || 0) : (rk.scrollTop || 0),
    open: !!openState,
    at: Date.now()
  });
}
function clearRkDraft() { draftStore.del(RK_DRAFT_KEY); }
function loadRkDraft() {
  const d = draftStore.get(RK_DRAFT_KEY, null);
  if (!d || !d.key || (d.mode !== 'topic' && d.mode !== 'global')) return null;
  if (d.mode === 'topic' && !findTopicById(d.key)) { clearRkDraft(); return null; }
  return d;
}
function rkQuestion(q, n, logicFirst = false, showWeights = false) {
  const opts = (q.options || []).map((o, k) => `<li class="rk-opt${k === q.ans ? ' ok' : ''}"><span class="rk-k">${LETTERS[k]}</span><span class="rk-t">${escO(o, q)}${showWeights ? ` · ${q.scores[k]}/5` : ''}</span>${k === q.ans ? '<b class="rk-tick">✓</b>' : ''}</li>`).join('');
  const why = q.explanation ? `<div class="rk-why"><b>Cara mengerjakan:</b> ${questionText(q, q.explanation)}</div>` : '';
  const trick = q.trick && !String(q.explanation || '').includes(q.trick) ? `<div class="rk-why"><b>Trik:</b> ${questionText(q, q.trick)}</div>` : '';
  const saved = isBookmarked(q);
  const bmBtn = q.id ? `<button type="button" class="rk-bm-btn${saved ? ' on' : ''}" data-bm="${esc(q.id)}" onclick="App.toggleBookmark('${esc(q.id)}', this)">${saved ? '★ Tersimpan' : '☆ Tandai sulit'}</button>` : '';
  return `<div class="rk-q"><div class="flex items-center justify-between gap-2"><div class="rk-qn">Contoh soal ${n}</div>${bmBtn}</div><div class="rk-qt">${escQ(q)}</div>${q.svg ? `<div class="q-svg my-2 overflow-auto rounded-xl bg-base-200/60 p-2">${q.svg}</div>` : ''}${showWeights ? '<p class="text-sm text-slate-600">Bobot pilihan menurut rubrik latihan GOCPNS. Respons terbaik mendapat 5 poin.</p>' : ''}<ul class="rk-opts">${opts}</ul>${logicFirst ? trick + why : why + trick}${skdStudy.twkReasons(q)}</div>`;
}
const lessonBookIsOpen = L => Boolean(L && (L.previewBook || (L.phase === 'read' && L.steps[L.i].kind === 'pendalaman')));
const isSharedHistoryChapter = (t, st) => coreLesson(t) && [].concat(st.fam || []).includes('twk-lampiran-tonggak-sejarah');

function lessonBookPages(L) {
  return L.bookPages ||= [
    ...referenceLessonSteps(L.t).filter(st => !isSharedHistoryChapter(L.t, st)),
    { title: 'Pola yang akan kamu pakai', kind: 'patterns' }
  ];
}
function lessonBookPage(L) {
  const pages = lessonBookPages(L);
  const saved = pages.findIndex(page => page.title === lessonEntry(L.t)?.bookPage);
  return saved < 0 ? 0 : saved;
}
function lessonBookNextTopic(L) {
  if (L.previewBook) return null;
  const topics = L.planning
    ? (L.planning.at === planCfg?.at ? planBuild(planCfg)[L.planning.day - 1]?.topics?.filter(coreLesson) || [] : [])
    : coreLesson(L.t) ? materiSiblings(L.t) : [];
  const index = topics.findIndex(t => t.id === L.t.id);
  return index < 0 ? null : topics[index + 1] || null;
}
function lessonBookMove(direction) {
  const L = lesson;
  if (!lessonBookIsOpen(L) || (direction !== -1 && direction !== 1)) return;
  const pages = lessonBookPages(L);
  const target = lessonBookPage(L) + direction;
  if (target < 0) return;
  if (target < pages.length) {
    const key = lessonKey(L.t);
    const entry = lessonStore[key] || (lessonStore[key] = { done: {} });
    entry.bookPage = pages[target].title;
    L.bookDirection = direction;
    store.set(LESSON_KEY, lessonStore);
    lessonPaint();
    return;
  }
  const next = lessonBookNextTopic(L);
  if (!next) return;
  lessonMarkDone(L.t, 0);
  const planning = L.planning ? { ...L.planning, revisit: lessonProgress(next).pct === 100 } : null;
  if (planning) planTouchDay(planning.day, { topicId: next.id });
  if (location.hash.startsWith('#/materi/')) {
    try { history.replaceState({ lx: 1, lxBookTrail: true }, '', '#/materi/' + encodeURIComponent(next.id)); } catch (e) { /* abaikan */ }
    renderMateriDetail(next);
  }
  lessonOpen(next.id, 0, { planning, bookDirection: 1 });
}
function lessonBindBookControls(el) {
  let swipe = null;
  el.addEventListener('touchstart', ev => {
    const touch = ev.touches[0];
    const table = ev.target.closest('.tiu-index-wrap') || ev.target.closest('.tbl-wrap');
    swipe = lessonBookIsOpen(lesson) && ev.touches.length === 1 &&
      ev.target.closest('.lx-book-page') && !ev.target.closest('a, button, input, select, textarea') &&
      (!table || table.scrollWidth <= table.clientWidth + 1)
      ? { id: touch.identifier, x: touch.clientX, y: touch.clientY } : null;
  }, { passive: true });
  el.addEventListener('touchcancel', () => { swipe = null; }, { passive: true });
  el.addEventListener('touchend', ev => {
    const start = swipe;
    swipe = null;
    if (!start || ev.touches.length || window.getSelection()?.toString()) return;
    const end = Array.from(ev.changedTouches).find(t => t.identifier === start.id);
    if (!end) return;
    const dx = end.clientX - start.x, dy = end.clientY - start.y;
    if (Math.abs(dx) >= 54 && Math.abs(dx) > 1.4 * Math.abs(dy)) lessonBookMove(dx < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener('keydown', ev => {
    if (!lessonBookIsOpen(lesson) || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.repeat ||
      ev.target.closest('input, select, textarea, [contenteditable], .tbl-wrap')) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      lessonApi.lessonBookClose();
    } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
      ev.preventDefault();
      lessonBookMove(ev.key === 'ArrowRight' ? 1 : -1);
    }
  });
}
function lessonPaintBook(el, L) {
  const pages = lessonBookPages(L), current = lessonBookPage(L), st = pages[current];
  const last = current === pages.length - 1;
  const next = last ? lessonBookNextTopic(L) : null;
  const key = `book:${L.t.id}:${current}:${Boolean(L.previewBook)}`;
  const turn = L.bookDirection;
  L.bookDirection = 0;
  const note = st.kind === 'patterns' ? window.CPNSBankCuration.studyNotes[L.t.id] : null;
  const generatedExample = st.workedPatternId && L.t.patterns?.find(p => p.example.patternId === st.workedPatternId);
  const content = st.kind === 'patterns'
    ? `<ul class="lx-book-patterns">${L.steps.slice(1).map(step =>
      `<li><b>${esc(MateriVisual.clean(step.title))}</b>${L.t.patterns ? '' : `<p>${quantitativeText(step.cue, L.t.group)}</p>`}</li>`).join('')}
        ${note ? `<li><b>${esc(note[0])}</b><p>${quantitativeText(note[1], L.t.group)}</p></li>` : ''}</ul>`
    : generatedExample && !L.previewBook
      ? `<div class="materi-body"><p>${quantitativeText(generatedExample.cue, L.t.group)}</p>
          ${generatedExample.formula ? `<p><b>Rumus</b> ${quantitativeText(generatedExample.formula, L.t.group)}</p>` : ''}</div>`
      : lessonChapterContent(L.t, st);
  const readOn = isRkRead(L.t.id, st.title);
  el.classList.add('lx-book-open');
  el.setAttribute('aria-labelledby', 'lx-book-topic');
  el.innerHTML = `
    <div class="lx-top lx-book-top">
      <button type="button" class="lx-x" onclick="App.lessonBookClose()" aria-label="${L.previewBook ? 'Kembali ke latihan' : 'Tutup Pendalaman'}">${icon(L.previewBook ? 'back' : 'x', 'h-5 w-5')}</button>
      <div class="lx-book-label"><span>Pendalaman · ${esc(L.t.group)}</span><b id="lx-book-topic">${esc(L.t.title)}</b></div>
    </div>
    <div class="lx-body lx-book-body">
      <article class="lx-book-page" ${turn ? `data-turn="${turn > 0 ? 'next' : 'previous'}"` : ''} aria-labelledby="lx-book-heading"
          ${st.kind === 'patterns' ? '' : `data-rk-id="${esc(L.t.id)}" data-rk-title="${esc(st.title)}" data-read="${readOn ? '1' : '0'}"`}>
        <h2 id="lx-book-heading" tabindex="-1">${esc(MateriVisual.clean(st.title))}</h2>
        ${L.t.group === 'TIU' ? TiuVisual.page(L.t.id, current) : ''}
        ${content}
        ${st.kind === 'patterns' ? '' : `<button type="button" class="rk-read-btn${readOn ? ' on' : ''}" aria-pressed="${readOn}" onclick="App.rangkumanToggleRead(this)">${readOn ? '✓ Sudah hafal / dibaca' : 'Tandai sudah hafal'}</button>`}
      </article>
    </div>
    <div class="lx-foot lx-book-foot"><div class="lx-foot-in">
      <nav class="lx-book-nav" aria-label="Halaman Pendalaman">
        <button type="button" onclick="App.lessonBookMove(-1)" aria-label="Halaman sebelumnya" ${current ? '' : 'disabled'}>${icon('back', 'h-5 w-5')}</button>
        <div class="lx-book-count" aria-live="polite">Halaman ${current + 1} / ${pages.length}
          ${next ? `<span>Selanjutnya · ${esc(next.title)}</span>` : ''}</div>
        <button type="button" onclick="App.lessonBookMove(1)" aria-label="${next ? 'Buka Pendalaman ' + esc(next.title) : 'Halaman berikutnya'}" ${last && !next ? 'disabled' : ''}>${icon('arrowR', 'h-5 w-5')}</button>
      </nav>
      ${last && !L.previewBook ? `<button type="button" class="lx-btn lx-blue lx-book-practice" onclick="App.lessonStartQuiz()">${L.t.patterns ? 'Ke contoh soal' : 'Ke latihan topik ini'}</button>` : ''}
    </div></div>`;
  const changed = el.dataset.k !== key;
  el.dataset.k = key;
  if (changed) el.querySelector('#lx-book-heading')?.focus?.({ preventScroll: true });
}
function lessonChapterContent(t, st) {
  const figure = t.group === 'TIU' && !t.tiuExtension ? window.TiuFigural.referenceFor(st.title) : '';
  const diagram = figure ? `<figure class="study-figural">${figure}</figure>` : '';
  const content = st.kind === 'tips'
    ? `<ol class="rk-tips">${st.tips.map((x, n) => `<li><span class="rk-n">${n + 1}</span><span class="min-w-0 flex-1">${t.group === 'TIU' ? window.TiuFractions.html(x) : x}</span></li>`).join('')}</ol>`
    : `<div class="materi-body">${wrapTables(st.html.replace(/Tipe Soal Ultra-HOTS/gi, 'Tipe Soal'), t.group)}</div>`;
  return diagram + content;
}
function lessonWorkedExample(st, topic) {
  const group = topic.patterns ? st.example.category : topic.group;
  return `<div class="lx-patterns"><h3>${group === 'TIU' ? 'Logika dulu' : 'Cara mengenali pola'}</h3>
    <p>${quantitativeText(st.cue, group)}</p></div>
    ${rkQuestion(st.example, '', group === 'TIU', Boolean(topic.patterns && group === 'TKP'))}
    ${questionHint(st.example, group)}`;
}
function rkBody(t, reserved = new Set(reservedFinalKeys())) {
  const steps = referenceLessonSteps(t), core = !!coreLesson(t);
  const plan = hasLessonBook(t) ? null : lessonPlan(t), d = lessonStore[core ? t.id : lessonKey(t)]?.done || {};
  const items = steps.map((st, i) => {
    const sharedHistory = isSharedHistoryChapter(t, st);
    const content = sharedHistory
      ? `<div class="materi-body"><p><button type="button" class="btn btn-outline btn-sm" onclick="App.rangkumanGoTopic('twk-sejarah-tanggal')">Buka materi Tonggak Sejarah</button></p></div>`
      : lessonChapterContent(t, st);
    const examples = t.patterns ? (st.workedPatternId ? [] : [t.patterns[i]?.example])
      : sharedHistory ? [] : core ? inlineLessonQuestions(t, st, i) : plan[i] || [];
    const qs = examples.filter(q => q && q.options && q.options.length && !reserved.has(questions.key(q)));
    const ex = qs.length ? `<div class="rk-ex"><div class="rk-ex-h">Contoh soal & cara mengerjakannya</div>${qs.map((q, n) => rkQuestion(q, n + 1, false, Boolean(t.patterns && q.category === 'TKP'))).join('')}</div>` : '';
    const readOn = isRkRead(t.id, st.title);
    const sumReadBtn = `<button type="button" class="rk-sum-read${readOn ? ' on' : ''}" aria-pressed="${readOn ? 'true' : 'false'}" title="Tandai sub-bab ini sudah hafal / dikuasai" onclick="event.preventDefault();event.stopPropagation();App.rangkumanToggleRead(this)">${readOn ? '✓ Hafal' : 'Tandai hafal'}</button>`;
    const readBtn = `<div class="rk-read-row"><button type="button" class="rk-read-btn${readOn ? ' on' : ''}" aria-pressed="${readOn ? 'true' : 'false'}" onclick="App.rangkumanToggleRead(this)">${readOn ? '✓ Sudah hafal / dibaca' : 'Tandai sudah hafal'}</button></div>`;
    const complete = d[t.patterns ? i + 1 : i];
    return `<details class="rk-item"${steps.length === 1 ? ' open' : ''} data-rk-id="${esc(t.id)}" data-rk-title="${esc(st.title)}" data-read="${readOn ? '1' : '0'}"><summary><span class="rk-num${complete ? ' done' : ''}">${complete ? '✓' : i + 1}</span><span class="rk-sum-t">${esc(MateriVisual.clean(st.title))}</span>${sumReadBtn}<span class="rk-chev" aria-hidden="true">▾</span></summary><div class="rk-in">${content}${ex}${readBtn}</div></details>`;
  }).join('');
  return items;
}
function rkEnsureOverlay() {
  document.documentElement.classList.add('lx-open');
  let el = $('#rangkuman');
  if (!el) {
    el = document.createElement('div');
    el.id = 'rangkuman';
    el.className = 'lx-overlay rk-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    try { history.pushState({ rk: 1 }, ''); } catch (e) { /* abaikan */ }
  }
  return el;
}
function rkOpen(id, chapter, restoreScroll = 0) {
  const t = findTopicById(id); if (!t) return;
  rk = { mode: 'topic', t, ch: Number.isInteger(chapter) ? chapter : null, scrollTop: restoreScroll };
  saveRkDraft(true);
  const el = rkEnsureOverlay();
  const n = referenceLessonSteps(t).length;
  const readN = referenceLessonSteps(t).filter(st => isRkRead(t.id, st.title)).length;
  const rkGrp = t.group === 'SKB' ? (t.skbCategory ? 'SKB_' + t.skbCategory : (t.buckets && t.buckets[0]) || 'SKB') : t.group;
  const rkMeta = t.theme ? null : rkGlobalMetaFor(rkGrp);
  const globalCta = rkMeta
    ? (() => {
      const st = rkGlobalStats(rkMeta.id);
      return st.count ? `<div class="rkg-hero-cta ${rkMeta.tone} mb-3"><span class="text-xs font-bold text-slate-700">Lihat semua ${st.count} materi ${esc(rkMeta.subtitle || rkGrp)} dalam 1 rangkuman</span><button type="button" class="lx-sum lx-sum-sm" onclick="App.rangkumanGlobal('${esc(rkMeta.id)}')">${icon(rkMeta.icon, 'h-3.5 w-3.5')} GLOBAL ${esc(rkGrp.replace('SKB_', ''))}</button></div>` : '';
    })()
    : '';
  el.innerHTML = `
    <div class="lx-top"><button type="button" class="lx-x" onclick="App.rangkumanClose()" aria-label="Tutup rangkuman">${icon('x', 'h-6 w-6')}</button>
      <div class="rk-head"><div class="rk-kicker">${coreLesson(t) ? 'PENDALAMAN' : 'RANGKUMAN'}</div><div class="rk-title">${esc(t.title)}</div></div></div>
    <div class="lx-body" id="rk-scroll"><div class="lx-wrap">
      <p class="rk-intro">Semua materi, rumus, studi kasus, dan contoh soal beserta cara mengerjakannya ada di sini. Ketuk judul untuk membuka atau klik <b>Tandai hafal</b> di kanan judul (<b id="rk-read-counter">${readN}/${n}</b> bagian ditandai hafal).</p>
      ${globalCta}
      ${t.group !== 'SKB' && !kisi2026.isNonKisiTopic(t) ? skdSummary.screen(t.group, t.id) : ''}
      <div class="rk-tools"><button type="button" class="rk-tool" onclick="App.rangkumanToggle(true)">Buka semua</button><button type="button" class="rk-tool" onclick="App.rangkumanToggle(false)">Tutup semua</button><button type="button" class="rk-tool" id="rk-read-btn" aria-pressed="false" onclick="App.rangkumanToggleReadOnly(this)">✓ Sudah hafal (<span id="rk-read-pill-n">${readN}</span>)</button><button type="button" class="rk-tool" id="rk-unread-btn" aria-pressed="false" onclick="App.rangkumanToggleUnread(this)">Belum hafal saja</button><button type="button" class="rk-tool" onclick="App.rangkumanPrint()">🖨️ Cetak / PDF</button></div>
      ${rkBody(t)}
      <button type="button" class="lx-btn lx-ghost mt-4" onclick="App.rangkumanClose()">Tutup rangkuman</button>
    </div></div>`;
  const b = $('#rk-scroll');
  if (Number.isInteger(chapter)) {
    const section = document.querySelectorAll('#rangkuman .rk-item')[chapter];
    if (section) { section.open = true; if (!restoreScroll) section.scrollIntoView({ block: 'start' }); }
  }
  if (b && (!Number.isInteger(chapter) || restoreScroll)) b.scrollTop = Number(restoreScroll) || 0;
}
function rkOpenGlobal(group = 'TWK', restoreScroll = 0) {
  const actB = activeSkbBucket();
  if (actB && (group === 'SKB' || (String(group || '').startsWith('SKB_') && group !== actB))) group = actB;
  const meta = rkGlobalMetaFor(group) || RK_GLOBAL_META.TWK;
  const grp = meta.id;
  const topics = rkGlobalTopics(grp);
  if (!topics.length) { toast(`Materi ${meta.title || grp} belum tersedia.`); return; }
  rk = { mode: 'global', group: grp };
  saveRkDraft(true);
  const el = rkEnsureOverlay();
  const reserved = new Set(reservedFinalKeys());
  let totalParts = 0, doneParts = 0, readParts = 0;
  const chapters = topics.map((t, ti) => {
    const steps = referenceLessonSteps(t);
    const pr = lessonProgress(t);
    const chapRead = steps.filter(st => isRkRead(t.id, st.title)).length;
    const chapAll = chapRead === steps.length && steps.length > 0;
    totalParts += steps.length;
    doneParts += pr.done;
    readParts += chapRead;
    return `
      <section id="rk-chap-${t.id}" class="rkg-chap">
        <div class="rkg-chap-head ${meta.tone}">
          <div class="rkg-chap-meta">
            <span>Topik ${ti + 1} dari ${topics.length}</span>
            <span>${pr.done}/${pr.total} langkah · <span class="rkg-chap-readstat" data-chap-read="${t.id}">✓ ${chapRead}/${steps.length} hafal</span></span>
          </div>
          <h2 class="rkg-chap-title">${ti + 1}. ${esc(t.title)}</h2>
          <p class="rkg-chap-sum">${esc(t.summary)}</p>
          <div class="rkg-chap-acts">
            <button type="button" class="rkg-chap-btn" onclick="App.rangkumanToggleChap('rk-chap-${t.id}')">Buka / tutup bab ini</button>
            <button type="button" class="rkg-chap-btn rkg-chap-read${chapAll ? ' on' : ''}" data-chap-btn="${t.id}" onclick="App.rangkumanToggleChapRead('${t.id}')">${chapAll ? '✓ Bab sudah hafal' : '✓ Tandai bab ini hafal'}</button>
            <button type="button" class="rkg-chap-btn rkg-chap-link" onclick="App.rangkumanGoTopic('${t.id}')">Buka jalur belajar →</button>
          </div>
        </div>
        ${rkBody(t, reserved)}
      </section>`;
  }).join('');

  const allSavedN = rkSavedSummary().saved.length;
  const isSkbMode = grp === 'SKB' || grp.startsWith('SKB_');
  const tabKeys = isSkbMode
    ? (actB ? [actB] : ['SKB', ...targetSkbKeys().filter(k => rkGlobalStats(k).count > 0)])
    : ['TWK', 'TIU', 'TKP'];
  const tabs = tabKeys.map(k => {
    const m = rkGlobalMetaFor(k), st = rkGlobalStats(k);
    const shortLbl = k === 'SKB' ? 'Semua SKB' : skbMeta(k).short;
    return `<button type="button" class="rkg-pill ${m.tone}${k === grp ? ' on' : ''}" onclick="App.rangkumanGlobal('${k}')">${icon(m.icon, 'h-3.5 w-3.5')} ${esc(shortLbl)} (${st.count})</button>`;
  }).join('') + `<button type="button" class="rkg-pill hafal" onclick="App.openHafalan('saved', '${isSkbMode ? 'SKB' : grp}')">✓ Hafalan Saya (<span id="rk-hafalan-tab-n">${allSavedN}</span>)</button>`;

  const toc = topics.map((t, ti) =>
    `<button type="button" class="rkg-toc-chip" onclick="App.rangkumanJump('rk-chap-${t.id}')">${ti + 1}. ${esc(t.title)}</button>`
  ).join('');

  const hasVisual = Boolean(window.GocpnsRangkuman && window.GocpnsRangkuman.supports(grp));
  el.innerHTML = `
    <div class="lx-top"><button type="button" class="lx-x" onclick="App.rangkumanClose()" aria-label="Tutup rangkuman">${icon('x', 'h-6 w-6')}</button>
      <div class="rk-head"><div class="rk-kicker">${isSkbMode ? 'RANGKUMAN GLOBAL SKB' : 'RANGKUMAN GLOBAL SKD'}</div><div class="rk-title">${esc(meta.title)}</div></div></div>
    <div class="lx-body" id="rk-scroll"><div class="lx-wrap">
      <div class="rkg-tabs" role="tablist" aria-label="Pilih Rangkuman Global">${tabs}</div>
      ${hasVisual ? '<div id="rkv-mount"></div>' : ''}
      <div id="rkg-legacy-wrap"${hasVisual ? ' hidden' : ''}>
      <p class="rk-intro">${esc(meta.desc)} Klik <b>Tandai hafal</b> di kanan tiap judul sub-bab atau <b>✓ Tandai bab ini hafal</b>. Progres: <b id="rk-read-counter">${readParts}/${totalParts}</b> bagian ditandai hafal · <b>${doneParts}</b> langkah kuis selesai.</p>
      <div class="rkg-search-wrap">
        <span class="rkg-search-ic">${icon('search', 'h-4 w-4')}</span>
        <input id="rk-search" type="search" class="rkg-search" placeholder="Cari sub-bab, rumus, UU, atau kata kunci..." oninput="App.rangkumanFilter(this.value)" aria-label="Cari di ${esc(meta.title)}">
        <div id="rk-search-stat" class="rkg-search-stat">Menampilkan semua ${totalParts} bagian dari ${topics.length} topik.</div>
      </div>
      <div class="rkg-toc" aria-label="Daftar isi topik">${toc}</div>
      <div class="rk-tools"><button type="button" class="rk-tool" onclick="App.rangkumanToggle(true)">Buka semua</button><button type="button" class="rk-tool" onclick="App.rangkumanToggle(false)">Tutup semua</button><button type="button" class="rk-tool" id="rk-read-btn" aria-pressed="false" onclick="App.rangkumanToggleReadOnly(this)">✓ Sudah hafal (<span id="rk-read-pill-n">${readParts}</span>)</button><button type="button" class="rk-tool" id="rk-unread-btn" aria-pressed="false" onclick="App.rangkumanToggleUnread(this)">Belum hafal saja</button><button type="button" class="rk-tool" onclick="App.rangkumanPrint()">🖨️ Cetak / PDF</button></div>
      <div id="rk-chapters">${chapters}</div>
      <div id="rk-empty" class="rkg-empty" hidden>Tidak ada materi atau sub-bab yang cocok dengan kata kunci tersebut.</div>
      </div>
      <button type="button" class="lx-btn lx-ghost mt-4" onclick="App.rangkumanClose()">Tutup rangkuman</button>
    </div></div>`;
  if (hasVisual) window.GocpnsRangkuman.mount(grp);
  const b = $('#rk-scroll'); if (b) b.scrollTop = Number(restoreScroll) || 0;
}
function rkRenderHafalanBody() {
  if (!rk || rk.mode !== 'hafalan') return;
  const sum = rkSavedSummary();
  const g = sum.byGroup;
  const statusTabs = [
    ['saved', `✓ Sudah Hafal (${sum.saved.length})`],
    ['unread', `Belum Hafal (${sum.totalAll - sum.saved.length})`],
    ['all', `Semua (${sum.totalAll})`]
  ].map(([id, lbl]) => `<button type="button" class="rkg-pill${rk.status === id ? ' on twk' : ''}" onclick="App.rangkumanHafalanSet('status', '${id}')">${lbl}</button>`).join('');

  const grpTabs = [
    ['ALL', `Semua (${sum.totalAll})`],
    ['TWK', `TWK (${g.TWK.read}/${g.TWK.total})`],
    ['TIU', `TIU (${g.TIU.read}/${g.TIU.total})`],
    ['TKP', `TKP (${g.TKP.read}/${g.TKP.total})`]
  ].concat(g.SKB.total ? [['SKB', `SKB (${g.SKB.read}/${g.SKB.total})`]] : [])
    .map(([id, lbl]) => {
      const tone = id === 'TWK' || id === 'TIU' || id === 'TKP' ? id.toLowerCase() : 'twk';
      return `<button type="button" class="rkg-pill ${tone}${rk.group === id ? ' on' : ''}" onclick="App.rangkumanHafalanSet('group', '${id}')">${lbl}</button>`;
    }).join('');

  const terms = String(rk.query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  let rows = sum.items.filter(x => {
    if (rk.status === 'saved' && !x.read) return false;
    if (rk.status === 'unread' && x.read) return false;
    if (rk.group !== 'ALL' && x.group !== rk.group) return false;
    if (terms.length) {
      const txt = `${x.group} ${x.topic} ${x.stepTitle}`.toLowerCase();
      if (!terms.every(w => txt.includes(w))) return false;
    }
    return true;
  });
  if (rk.status === 'saved') rows = rows.slice().sort((a, b) => b.at - a.at);

  const listHtml = rows.length
    ? rows.map(x => `
        <div class="rk-hf-card${x.read ? ' is-read' : ''}">
          <div class="rk-hf-left">
            <div class="rk-hf-tags">
              <span class="rk-hf-tag ${esc(x.group.toLowerCase())}">${esc(x.group)}</span>
              <span class="rk-hf-time${x.read ? '' : ' muted'}">${x.read ? `✓ Ditandai ${esc(rkFormatAgo(x.at))}` : 'Belum ditandai hafal'}</span>
            </div>
            <div class="rk-hf-title">${esc(x.stepTitle)}</div>
            <div class="rk-hf-topic">${esc(x.topic)}</div>
          </div>
          <div class="rk-hf-acts">
            <button type="button" class="rk-sum-read${x.read ? ' on' : ''}" data-hf-id="${esc(x.tId)}" data-hf-title="${esc(x.stepTitle)}" aria-pressed="${x.read ? 'true' : 'false'}" onclick="App.rangkumanHafalanToggle(this)">${x.read ? '✓ Hafal' : 'Tandai hafal'}</button>
            <button type="button" class="rk-hf-go" onclick="App.rangkuman('${esc(x.tId)}', ${x.stepIdx})">Buka →</button>
          </div>
        </div>`).join('')
    : `<div class="rkg-empty">${rk.status === 'saved' ? 'Belum ada materi yang ditandai hafal di kategori ini. Pilih tab "Belum Hafal" atau "Semua" untuk mulai menandai.' : 'Tidak ada sub-bab yang cocok dengan filter ini.'}</div>`;

  const lastNote = sum.last
    ? `<b>Terakhir ditandai ${esc(rkFormatAgo(sum.last.at))}:</b> [${esc(sum.last.group)}] ${esc(sum.last.topic)} → "${esc(sum.last.stepTitle)}"`
    : 'Pilih sub-bab yang sudah dikuasai lalu klik <b>Tandai hafal</b> untuk menyimpannya.';

  const tabsEl = $('#rk-hf-tabs'), grpEl = $('#rk-hf-grps'), bodyEl = $('#rk-hf-body'), sumEl = $('#rk-hf-summary');
  if (tabsEl) tabsEl.innerHTML = statusTabs;
  if (grpEl) grpEl.innerHTML = grpTabs;
  if (sumEl) sumEl.innerHTML = lastNote;
  if (bodyEl) bodyEl.innerHTML = `<div class="rkg-search-stat mb-2">Menampilkan ${rows.length} sub-bab.</div><div class="rk-hf-list">${listHtml}</div>`;
}
function rkOpenHafalan(status = null, group = 'ALL') {
  const prevGroup = rk && rk.mode === 'global' && rk.group ? rk.group : (rk && rk.mode === 'hafalan' ? rk.backGroup : null);
  const sum = rkSavedSummary();
  const st = status || (sum.saved.length ? 'saved' : 'all');
  const grp = group && (group === 'ALL' || ['TWK', 'TIU', 'TKP', 'SKB'].includes(group)) ? group : 'ALL';
  rk = { mode: 'hafalan', status: st, group: grp, query: '', backGroup: prevGroup };
  const el = rkEnsureOverlay();
  const backHtml = prevGroup
    ? `<button type="button" class="rkg-chap-btn rkg-chap-link" onclick="App.rangkumanGlobal('${prevGroup}')">← Kembali ke Global ${prevGroup}</button>`
    : '';
  el.innerHTML = `
    <div class="lx-top"><button type="button" class="lx-x" onclick="App.rangkumanClose()" aria-label="Tutup daftar hafalan">${icon('x', 'h-6 w-6')}</button>
      <div class="rk-head"><div class="rk-kicker">CATATAN HAFALAN</div><div class="rk-title">Daftar Hafalan &amp; Tandai Materi (TWK · TIU · TKP · SKB)</div></div></div>
    <div class="lx-body" id="rk-scroll"><div class="lx-wrap">
      <div class="rkg-chap-acts mb-3">
        ${backHtml}
        <button type="button" class="rkg-chap-btn" onclick="App.rangkumanGlobal('TWK')">Global TWK</button>
        <button type="button" class="rkg-chap-btn" onclick="App.rangkumanGlobal('TIU')">Global TIU</button>
        <button type="button" class="rkg-chap-btn" onclick="App.rangkumanGlobal('TKP')">Global TKP</button>
      </div>
      <div id="rk-hf-summary" class="rk-home-last mb-3"></div>
      <div id="rk-hf-tabs" class="rkg-tabs"></div>
      <div id="rk-hf-grps" class="rkg-tabs"></div>
      <div class="rkg-search-wrap">
        <span class="rkg-search-ic">${icon('search', 'h-4 w-4')}</span>
        <input id="rk-hf-q" type="search" class="rkg-search" placeholder="Cari sub-bab atau topik hafalan..." oninput="App.rangkumanHafalanSet('query', this.value)" aria-label="Cari di daftar hafalan">
      </div>
      <div id="rk-hf-body"></div>
      <button type="button" class="lx-btn lx-ghost mt-4" onclick="App.rangkumanClose()">Tutup daftar hafalan</button>
    </div></div>`;
  rkRenderHafalanBody();
  const b = $('#rk-scroll'); if (b) b.scrollTop = 0;
}
function rkClose(fromPop) {
  if (!rk) return;
  if (window.GocpnsRangkuman && window.GocpnsRangkuman.cleanup) window.GocpnsRangkuman.cleanup();
  if (rk.mode === 'topic' || rk.mode === 'global') saveRkDraft(false);
  rk = null;
  const el = $('#rangkuman'); if (el) el.remove();
  if (!lesson) document.documentElement.classList.remove('lx-open');
  if (!fromPop) { try { if (history.state && history.state.rk) history.back(); } catch (e) { /* abaikan */ } }
  const h = (location.hash || '').replace(/^#/, '');
  if (!exam && (!h || h === '/')) renderHome();
}
window.addEventListener('popstate', () => { if (rk) rkClose(true); });
const rangkumanApi = {
  rangkuman: rkOpen,
  rangkumanGlobal: rkOpenGlobal,
  openHafalan: rkOpenHafalan,
  rangkumanHafalanSet(field, val) {
    if (!rk || rk.mode !== 'hafalan') return;
    rk[field] = val;
    rkRenderHafalanBody();
  },
  rangkumanHafalanToggle(btn) {
    const tId = btn && btn.dataset && btn.dataset.hfId;
    const title = btn && btn.dataset && btn.dataset.hfTitle;
    if (!tId || !title) return;
    toggleRkReadState(tId, title);
    rkRenderHafalanBody();
  },
  rangkumanClose: () => rkClose(false),
  rangkumanToggle(on) { document.querySelectorAll('#rangkuman details.rk-item').forEach(d => { if (!d.hidden) d.open = !!on; }); },
  rangkumanToggleChap(chapId) {
    const ch = document.getElementById(chapId); if (!ch) return;
    const items = Array.from(ch.querySelectorAll('details.rk-item')).filter(d => !d.hidden);
    const open = items.some(d => !d.open);
    items.forEach(d => { d.open = open; });
  },
  rangkumanJump(chapId) {
    const el = document.getElementById(chapId); if (!el) return;
    el.hidden = false;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  rangkumanGoTopic(id, patternId) {
    rkClose(true);
    if (lesson) lessonClose(true);
    try { if (history.state && (history.state.rk || history.state.lx)) history.replaceState(null, ''); } catch (e) { /* abaikan */ }
    const pattern = skdPatterns.get(patternId);
    go(pattern?.topicId === id ? skdPatternLink(pattern) : '#/materi/' + encodeURIComponent(id));
  },
  rangkumanFilter(val) {
    const root = $('#rangkuman'); if (!root) return;
    const q = val !== undefined ? val : (($('#rk-search') && $('#rk-search').value) || '');
    const terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const unreadBtn = $('#rk-unread-btn');
    const readBtn = $('#rk-read-btn');
    const unreadOnly = !!(unreadBtn && unreadBtn.classList && unreadBtn.classList.contains('on'));
    const readOnly = !!(readBtn && readBtn.classList && (readBtn.classList.contains('read-on') || readBtn.classList.contains('on')));
    let shown = 0, chShown = 0;
    const chaps = root.querySelectorAll('.rkg-chap');
    const isReadItem = d => (d.dataset && d.dataset.read === '1') || (d.getAttribute && d.getAttribute('data-read') === '1');
    const matchReadState = d => unreadOnly ? !isReadItem(d) : (readOnly ? isReadItem(d) : true);
    if (chaps && chaps.length) {
      chaps.forEach(ch => {
        const titleEl = ch.querySelector('.rkg-chap-title');
        const chapTitle = (titleEl ? (titleEl.textContent || titleEl.innerHTML || '') : '').toLowerCase();
        const chapMatch = terms.length > 0 && terms.every(w => chapTitle.includes(w));
        let any = false;
        ch.querySelectorAll('.rk-item').forEach(d => {
          const txt = ((d.textContent || d.innerHTML || '') + ' ' + chapTitle).toLowerCase();
          const matchText = !terms.length || chapMatch || terms.every(w => txt.includes(w));
          const ok = matchText && matchReadState(d);
          d.hidden = !ok;
          if (ok) { any = true; shown++; }
        });
        ch.hidden = !any;
        if (any) chShown++;
      });
    } else {
      root.querySelectorAll('.rk-item').forEach(d => {
        const txt = (d.textContent || d.innerHTML || '').toLowerCase();
        const matchText = !terms.length || terms.every(w => txt.includes(w));
        const ok = matchText && matchReadState(d);
        d.hidden = !ok;
        if (ok) shown++;
      });
    }
    const modeTag = unreadOnly ? ' (belum hafal)' : (readOnly ? ' (sudah hafal)' : '');
    const st = $('#rk-search-stat');
    if (st) st.textContent = (terms.length || unreadOnly || readOnly)
      ? `Ditemukan ${shown} bagian${chaps && chaps.length ? ` di ${chShown} topik materi` : ''}${modeTag}.`
      : `Menampilkan semua ${shown} bagian dari ${chShown} topik.`;
    let empty = $('#rk-empty');
    if (!empty && (unreadOnly || readOnly) && root.querySelector) {
      const tools = root.querySelector('.rk-tools');
      if (tools && tools.insertAdjacentElement) {
        empty = document.createElement('div');
        empty.id = 'rk-empty';
        empty.className = 'rkg-empty';
        tools.insertAdjacentElement('afterend', empty);
      }
    }
    if (empty) {
      empty.textContent = readOnly
        ? 'Belum ada bagian yang ditandai hafal di tampilan ini.'
        : (unreadOnly && !terms.length ? 'Semua bagian di materi ini sudah ditandai hafal!' : 'Tidak ada materi atau sub-bab yang cocok dengan kata kunci tersebut.');
      empty.hidden = shown > 0;
    }
  },
  rangkumanToggleUnread(btn) {
    if (!btn) btn = $('#rk-unread-btn');
    if (!btn) return;
    const on = !btn.classList.contains('on');
    btn.classList.toggle('on', on);
    if (btn.setAttribute) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.textContent = on ? 'Tampilkan semua' : 'Belum hafal saja';
    const readBtn = $('#rk-read-btn');
    if (on && readBtn && readBtn.classList) {
      readBtn.classList.remove('read-on', 'on');
      if (readBtn.setAttribute) readBtn.setAttribute('aria-pressed', 'false');
    }
    this.rangkumanFilter();
  },
  rangkumanToggleReadOnly(btn) {
    if (!btn) btn = $('#rk-read-btn');
    if (!btn) return;
    const on = !(btn.classList.contains('read-on') || btn.classList.contains('on'));
    btn.classList.toggle('read-on', on);
    if (btn.setAttribute) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const unreadBtn = $('#rk-unread-btn');
    if (on && unreadBtn && unreadBtn.classList) {
      unreadBtn.classList.remove('on');
      if (unreadBtn.setAttribute) unreadBtn.setAttribute('aria-pressed', 'false');
      unreadBtn.textContent = 'Belum hafal saja';
    }
    this.rangkumanFilter();
  },
  rangkumanSyncCounters(root) {
    if (!root || !root.querySelectorAll) return;
    const items = Array.from(root.querySelectorAll('.rk-item'));
    const done = items.filter(d => (d.dataset && d.dataset.read === '1') || (d.getAttribute && d.getAttribute('data-read') === '1')).length;
    const counter = $('#rk-read-counter');
    if (counter) counter.textContent = `${done}/${items.length}`;
    const pillN = $('#rk-read-pill-n');
    if (pillN) pillN.textContent = String(done);
    const tabN = $('#rk-hafalan-tab-n');
    if (tabN) tabN.textContent = String(rkSavedSummary().saved.length);
  },
  rangkumanSyncChapHead(tId) {
    const ch = document.getElementById('rk-chap-' + tId);
    if (!ch) return;
    const items = Array.from(ch.querySelectorAll('.rk-item'));
    const total = items.length;
    const done = items.filter(d => (d.dataset && d.dataset.read === '1') || (d.getAttribute && d.getAttribute('data-read') === '1')).length;
    const statEl = ch.querySelector ? ch.querySelector('.rkg-chap-readstat') : null;
    if (statEl) statEl.textContent = `✓ ${done}/${total} hafal`;
    const btnEl = ch.querySelector ? ch.querySelector('.rkg-chap-read') : null;
    if (btnEl) {
      const all = total > 0 && done === total;
      btnEl.classList.toggle('on', all);
      btnEl.textContent = all ? '✓ Bab sudah hafal' : '✓ Tandai bab ini hafal';
    }
  },
  rangkumanToggleChapRead(tId) {
    const t = MATERI.find(x => x.id === tId); if (!t) return;
    const steps = referenceLessonSteps(t);
    const allRead = steps.length > 0 && steps.every(st => isRkRead(t.id, st.title));
    const target = !allRead;
    steps.forEach(st => setRkReadState(t.id, st.title, target));
    const root = $('#rangkuman');
    const ch = document.getElementById('rk-chap-' + tId);
    if (ch && ch.querySelectorAll) {
      ch.querySelectorAll('.rk-item').forEach(item => {
        if (item.dataset) item.dataset.read = target ? '1' : '0';
        else if (item.setAttribute) item.setAttribute('data-read', target ? '1' : '0');
        item.querySelectorAll('.rk-sum-read').forEach(b => {
          b.classList.toggle('on', target);
          if (b.setAttribute) b.setAttribute('aria-pressed', target ? 'true' : 'false');
          b.textContent = target ? '✓ Hafal' : 'Tandai hafal';
        });
        item.querySelectorAll('.rk-read-btn').forEach(b => {
          b.classList.toggle('on', target);
          if (b.setAttribute) b.setAttribute('aria-pressed', target ? 'true' : 'false');
          b.textContent = target ? '✓ Sudah hafal / dibaca' : 'Tandai sudah hafal';
        });
      });
    }
    this.rangkumanSyncChapHead(tId);
    this.rangkumanSyncCounters(root);
    const unreadBtn = $('#rk-unread-btn'), readBtn = $('#rk-read-btn');
    if ((unreadBtn && unreadBtn.classList && unreadBtn.classList.contains('on')) || (readBtn && readBtn.classList && readBtn.classList.contains('read-on'))) {
      this.rangkumanFilter();
    }
  },
  rangkumanToggleRead(tIdOrEl, title, btn) {
    let tId = tIdOrEl, stTitle = title, item = null;
    if (tIdOrEl && typeof tIdOrEl === 'object') {
      item = tIdOrEl.closest ? tIdOrEl.closest('.rk-item, .lx-book-page[data-rk-id]') : null;
      tId = item && item.dataset ? item.dataset.rkId : (tIdOrEl.dataset && tIdOrEl.dataset.rkId);
      stTitle = item && item.dataset ? item.dataset.rkTitle : (tIdOrEl.dataset && tIdOrEl.dataset.rkTitle);
      btn = tIdOrEl;
    }
    if (!tId || !stTitle) return false;
    const on = toggleRkReadState(tId, stTitle);
    const root = $('#rangkuman');
    if (!item && root && root.querySelectorAll) {
      item = Array.from(root.querySelectorAll('.rk-item')).find(d => d.dataset && d.dataset.rkId === tId && d.dataset.rkTitle === stTitle) || null;
    }
    if (item) {
      if (item.dataset) item.dataset.read = on ? '1' : '0';
      else if (item.setAttribute) item.setAttribute('data-read', on ? '1' : '0');
      item.querySelectorAll('.rk-sum-read').forEach(b => {
        b.classList.toggle('on', on);
        if (b.setAttribute) b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.textContent = on ? '✓ Hafal' : 'Tandai hafal';
      });
      item.querySelectorAll('.rk-read-btn').forEach(b => {
        b.classList.toggle('on', on);
        if (b.setAttribute) b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.textContent = on ? '✓ Sudah hafal / dibaca' : 'Tandai sudah hafal';
      });
    } else if (btn && btn.classList) {
      btn.classList.toggle('on', on);
      btn.textContent = on ? '✓ Sudah hafal / dibaca' : 'Tandai sudah hafal';
    }
    this.rangkumanSyncChapHead(tId);
    this.rangkumanSyncCounters(root);
    const unreadBtn = $('#rk-unread-btn'), readBtn = $('#rk-read-btn');
    if ((unreadBtn && unreadBtn.classList && unreadBtn.classList.contains('on')) || (readBtn && readBtn.classList && readBtn.classList.contains('read-on'))) {
      this.rangkumanFilter();
    }
    return on;
  },
  rangkumanPrint() {
    if (rk && rk.mode === 'global' && window.GocpnsRangkuman && window.GocpnsRangkuman.supports(rk.group)) {
      window.GocpnsRangkuman.openExport(rk.group);
      return;
    }
    document.querySelectorAll('#rangkuman details.rk-item').forEach(d => { if (!d.hidden) d.open = true; });
    try { window.print(); } catch (e) { toast('Gunakan Ctrl+P / menu Cetak browser untuk simpan ke PDF.'); }
  }
};

/* ==========================================================================
   PLANNING BELAJAR (v33, disempurnakan v34)
   Pilih SATU tes (SKD atau SKB satu bidang) + jumlah hari (maks. 30, SUDAH termasuk hari Try Out).
   - Tiap kelompok (SKD: TWK, TIU, TKP; SKB: satu bidang) mendapat blok hari belajar, lalu SATU hari TRY OUT
     berisi 30 soal campuran dari seluruh materi kelompok itu. Soal dipilih yang belum pernah muncul di langkah
     materi (dan belum pernah kamu kerjakan); soalnya disimpan supaya tetap sama saat dibuka lagi.
   - TIU: tiap hari belajar ditambah "Latihan Harian" (soal baru dari materi hari itu), karena rumus TIU sulit dihafal.
   - Persen tuntas hari belajar = langkah materi + soal (dan latihan harian TIU); hari Try Out tuntas saat sudah dikerjakan.
   Yang disimpan hanya pengaturan (cpns_plan_v1) + daftar id soal Try Out/latihan (cpns_plan_q_v1).
   ========================================================================== */
const PLAN_KEY = 'cpns_plan_v1';
const PLANQ_KEY = 'cpns_plan_q_v1';
const PLAN_MIN = 5;
const PLAN_INIT_MAX = 30;
const PLAN_MAX = 60;
const PLAN_DIAG_N = 110;     // Diagnostik awal: 30 TWK + 35 TIU + 45 TKP
const PLAN_RETEST_N = 60;    // Evaluasi ulang tengah SKD (20 TWK + 20 TIU + 20 TKP)
const PLAN_TO_N = 110;       // Final Try Out SKD lengkap
const PLAN_DRILL_N = 15;     // Soal latihan terarah kelemahan harian
let planCfg = planSanitize(store.get(PLAN_KEY, null));
let planQ = store.get(PLANQ_KEY, null);
let planDraft = null;
let pendingPlanDay = 0;

function planSanitize(c) {
  if (!c || !['SKD', 'SKB', 'GABUNG'].includes(c.test)) return null;
  const rawD = Math.round(Number(c.days));
  if (!(rawD >= 1) && c.test !== 'GABUNG') return null;
  const days = rawD >= PLAN_MIN ? Math.min(rawD, PLAN_MAX) : (c.test === 'GABUNG' ? 7 : Math.max(PLAN_MIN, rawD));
  const baseDays = Math.max(PLAN_MIN, Math.min(Math.round(Number(c.baseDays)) || days, days));
  return {
    test: c.test,
    cat: c.test === 'SKD' ? '' : (typeof c.cat === 'string' ? c.cat : 'PRAKOM'),
    days,
    baseDays,
    at: c.at || Date.now(),
    updated: c.updated || c.at || Date.now(),
    phases: c.phases && typeof c.phases === 'object' ? c.phases : {},
    extensions: Array.isArray(c.extensions) ? c.extensions : [],
    reviewed: c.reviewed && typeof c.reviewed === 'object' ? c.reviewed : {},
    focusDays: c.focusDays && typeof c.focusDays === 'object' ? c.focusDays : {},
    focusDetails: c.focusDetails && typeof c.focusDetails === 'object' ? c.focusDetails : {},
    lastDay: c.lastDay && c.lastDay.no >= 1 ? c.lastDay : null
  };
}
const planDlg = id => {
  let d = document.getElementById(id);
  if (!d) { d = document.createElement('dialog'); d.id = id; d.className = 'modal modal-bottom sm:modal-middle'; document.body.appendChild(d); }
  return d;
};
const stepCount = t => lessonSteps(t).length;
const planSkbCats = () => MATERI.reduce((a, t) => { if (t.group === 'SKB' && t.skbCategory && !a.includes(t.skbCategory)) a.push(t.skbCategory); return a; }, []);
const planCatName = c => skbMeta('SKB_' + c).name;
const planFieldOptions = test => {
  const act = activeSkbCat();
  if (act) return [act];
  return test === 'GABUNG' ? targetSkbKeys().map(key => key.slice(4)) : planSkbCats();
};
function planPoolTopics(cfg) {
  if (!cfg) return [];
  const skb = MATERI.filter(t => t.group === 'SKB' && t.skbCategory === cfg.cat && stepCount(t) > 0)
    .filter(t => cfg.cat !== 'AUDITOR' || t.buckets?.includes('SKB_AUDITOR'));
  if (cfg.test === 'SKB') return skb;
  const skd = MATERI.filter(t => (!t.theme || t.planningQuestions) && ['TWK', 'TIU', 'TKP'].includes(t.group) && stepCount(t) > 0);
  if (cfg.test === 'GABUNG' && cfg.cat) {
    return skd.concat(skb);
  }
  return skd;
}
function planLists(cfg) {
  const topics = planPoolTopics(cfg);
  return topics.length ? [{ g: cfg.test, topics }] : [];
}
const planMinDays = () => PLAN_MIN;
const planMaxDays = cfg => cfg?.extensions?.length ? PLAN_MAX : PLAN_INIT_MAX;

/* Jadwal checkpoint adaptif: Hari 1 = Diagnostik, tengah = Test Ulang berkala, Hari akhir = Final */
function planComputeCheckpoints(cfg) {
  const B = Math.max(PLAN_MIN, Math.min(cfg.baseDays || cfg.days || 7, PLAN_MAX));
  const mids = [];
  if (B <= 5) mids.push(3);
  else if (B <= 8) mids.push(Math.ceil(B / 2));     // 7 hari -> Hari 4
  else if (B <= 10) mids.push(4, 7);                // 10 hari -> Hari 4 & 7
  else if (B <= 12) mids.push(5, 9);
  else {
    for (let d = 5; d <= B - 3; d += 4) mids.push(d);
  }
  const cps = [1, ...mids.filter(d => d > 1 && d < B), B];
  let cur = B;
  (cfg.extensions || []).forEach(ext => {
    const add = Math.max(1, Math.round(Number(ext.added) || 0));
    if (add >= 6 && cur + Math.ceil(add / 2) < cur + add) cps.push(cur + Math.ceil(add / 2));
    cur += add;
    if (cur <= PLAN_MAX) cps.push(cur);
  });
  return [...new Set(cps)].filter(d => d >= 1 && d <= cfg.days).sort((a, b) => a - b);
}

const combinedKey = (cfg, day, scope) => `PLAN-${cfg.at}-GABUNG-${day}-${scope === 'SKD' ? 'SKD' : cfg.cat}`;
const planChkKey = (cfg, dayNo) => `PLAN-${cfg.at}-CHK-${dayNo}`;
const planDrillKey = (cfg, dayNo) => cfg.test === 'GABUNG' ? `PLAN-${cfg.at}-GABUNG-${dayNo}-DRILL` : `PLAN-${cfg.at}-DR-${dayNo}`;
function planHasSkbBank(cfg) { return cfg.cat && targetSkbKeys().includes('SKB_' + cfg.cat); }

function planCheckpointDone(cfg, dayNo) {
  if (!cfg) return false;
  if (cfg.test === 'GABUNG') {
    const hasSkd = !!results[combinedKey(cfg, dayNo, 'SKD')];
    const hasSkb = !planHasSkbBank(cfg) || !!results[combinedKey(cfg, dayNo, 'SKB')];
    return hasSkd && hasSkb;
  }
  return !!(results[planChkKey(cfg, dayNo)] || cfg.phases?.[dayNo]?.sourceRun);
}
function planPhaseReady(cfg, cpDay) {
  if (!cfg) return false;
  if (cfg.test === 'GABUNG') return planCheckpointDone(cfg, cpDay);
  if (cfg.phases && cfg.phases[cpDay]) return true;
  return !!results[planChkKey(cfg, cpDay)];
}

// Bukti nyata dari riwayat Tryout yang juga dipakai Peta SKD. Jangan mengisi pola
// yang tidak diujikan atau menyimpulkan penguasaan dari skor total paket.
function planTryoutEvidence(cfg, pool, runs = skdCoverageRuns()) {
  const topics = new Map(pool.map(t => [t.id, t]));
  const rows = new Map(), patternRows = new Map(), sections = {};
  const add = (map, id, run, key, score) => {
    if (!map.has(id)) map.set(id, new Map());
    const sessions = map.get(id);
    if (!sessions.has(run)) sessions.set(run, new Map());
    sessions.get(run).set(key, score);
  };
  for (const cat of ['TWK', 'TIU', 'TKP']) {
    const partRun = runs.filter(run => !run.patternRecheck && !run.assisted &&
      (run.parts?.[cat]?.max > 0 || (run.group === 'SKD_' + cat && run.max > 0))).at(-1);
    if (partRun) {
      const part = partRun.parts?.[cat] || partRun;
      sections[cat] = { score: part.score, max: part.max, at: partRun.date };
    }
    const { history } = skdPatternHistory(cat, runs);
    for (const [id, seen] of history) {
      const pattern = skdPatterns.get(id);
      const topicId = RETIRED_SKD_TOPICS.get(pattern.topicId) || pattern.topicId;
      if (topics.get(topicId)?.group !== cat) continue;
      for (const { run, answers } of seen.samples) {
        for (const [key, score] of answers) {
          add(rows, topicId, run, key, score);
          add(patternRows, id, run, key, score);
        }
      }
    }
  }
  const assess = sessions => {
    const latest = new Map(), earlier = new Map();
    const entries = [...sessions].sort(([a],[b]) => a.date - b.date);
    entries.forEach(([, answers], i) => {
      for (const [key, score] of answers) {
        latest.set(key, score);
        if (i < entries.length - 1) earlier.set(key, score);
      }
    });
    const pct = answers => patternScore([...answers.values()]).score / (answers.size * 5) * 100;
    const [run, answers] = entries.at(-1);
    const recent = pct(answers), rolling = pct(latest);
    return {
      at: run.date, pct: recent, rolling, count: latest.size,
      weak: recent < 80 || (latest.size >= 5 && rolling < 80),
      ready: entries.every(([r]) => !r.assisted && r.strict !== false &&
        (!r.patternRecheck || r.fresh * 5 === r.max && !r.empty)) &&
        recent >= 80 && rolling >= 80 && [...latest.values()].filter(value => value != null).length >= 5,
      regressed: recent < 80 && earlier.size >= 5 && pct(earlier) >= 80
    };
  };
  const evidence = new Map([...rows].map(([id, sessions]) => [id, { ...assess(sessions), patterns: [] }]));
  for (const [id, sessions] of patternRows) {
    const pattern = skdPatterns.get(id);
    const topicId = RETIRED_SKD_TOPICS.get(pattern.topicId) || pattern.topicId;
    evidence.get(topicId).patterns.push({ id, ...assess(sessions) });
  }
  return { evidence, sections };
}

// Tryout reguler lengkap dapat menggantikan checkpoint awal/ulang SKD atas
// pilihan pengguna, tanpa membuat salinan skor/riwayat atau mengganti final.
function planCheckpointCandidate(cfg, dayNo, runs = skdTryoutRuns()) {
  if (cfg.test !== 'SKD' || dayNo === cfg.days || planCheckpointDone(cfg, dayNo) ||
      activeExamSummary(s => s.pack.key === planChkKey(cfg, dayNo))) return null;
  const cps = planComputeCheckpoints(cfg), pos = cps.indexOf(dayNo);
  if (pos < 0 || (pos > 0 && !planPhaseReady(cfg, cps[pos - 1]))) return null;
  const previous = pos > 0 ? cfg.phases?.[cps[pos - 1]] : null;
  const used = new Set(Object.values(cfg.phases || {}).map(p => p.sourceRun?.id).filter(Boolean));
  return runs.filter(run => run.id && !used.has(run.id) && run.date >= cfg.at &&
    (!previous || run.date > (previous.at || cfg.at)) &&
    run.group === 'SKD_FULL' && !run.packKey?.startsWith('PLAN-') && run.max === 550 &&
    run.strict && !run.assisted && (!run.empty || completedAttempt(run)) &&
    ['TWK', 'TIU', 'TKP'].every(cat => run.parts?.[cat]?.max === FULL_MIX[cat] * 5 &&
      run.patternResults?.[cat]?.length === FULL_MIX[cat])).at(-1) || null;
}

function planAdoptCheckpoint(cfg, dayNo) {
  const run = planCheckpointCandidate(cfg, dayNo);
  if (!run) return false;
  const pool = planPoolTopics(cfg), { evidence, sections } = planTryoutEvidence(cfg, pool, [run]);
  const cps = planComputeCheckpoints(cfg), previous = cfg.phases?.[cps[cps.indexOf(dayNo) - 1]] || {};
  const weak = new Set(previous.weakIds || []), mastered = new Set(previous.masteredIds || []);
  const dk = new Set(previous.dkIds || []);
  for (const [id, row] of evidence) {
    if (row.weak || row.patterns.some(p => p.weak)) { weak.add(id); mastered.delete(id); }
    else if (row.ready) { weak.delete(id); dk.delete(id); mastered.add(id); }
  }
  const sourceRun = { id: run.id, date: run.date, score: run.score, max: run.max, packTitle: run.packTitle };
  const weakGroups = Object.entries(sections).filter(([, part]) => part.score / part.max < 0.8).map(([cat]) => cat);
  cfg.phases[dayNo] = { at: run.date, pct: Math.round(run.score / run.max * 100), weakIds: [...weak],
    masteredIds: [...mastered], weakGroups, dkIds: [...dk], weakSubs: [], sectionScores: sections, patternEvidence: run.patternResults, sourceRun,
    summary: 'Evaluasi memakai hasil Tryout SKD lengkap: ' + run.score + '/' + run.max + '.' };
  cfg.updated = Date.now();
  store.set(PLAN_KEY, cfg);
  return true;
}

function planFocusedTopics(cfg, day, pool, focusPool, recallPool, weakGroups, sessionWeak, checkpointParts, adaptive = {}) {
  const groups = [...new Set(pool.map(t => t.group))];
  const ids = cfg.focusDays?.[day.no];
  const saved = Array.isArray(ids) ? ids.map(id => pool.find(t => t.id === id)).filter(Boolean) : [];
  if (saved.length) {
    const topics = saved.filter(t => t.group === saved[0].group);
    const detail = cfg.focusDetails?.[day.no];
    return { topics, recallIds: detail?.recallIds || topics.filter(t => !focusPool.includes(t)).map(t => t.id),
      focusGroup: saved[0].group, patternIds: detail?.patternIds || [], regressionIds: detail?.regressionIds || [],
      sectionScore: detail?.sectionScore || checkpointParts?.[saved[0].group] };
  }
  if (!groups.length) return { topics: [], recallIds: [], focusGroup: '' };

  const weights = new Map(groups.map(group => {
    const missed = focusPool.filter(t => t.group === group);
    const current = missed.map(t => sessionWeak.get(t.id)).filter(w => Number.isFinite(w?.pct));
    const part = checkpointParts?.[group];
    const gap = part?.max > 0 ? 1 - part.score / part.max : weakGroups.includes(group) ? 0.35 : 0;
    const recentGap = current.reduce((sum, w) => sum + (1 - w.pct / 100), 0) / Math.max(1, current.length);
    const weight = 1 + 4 * Math.max(gap, recentGap) + Math.min(1, missed.length / 2)
      + (missed.some(t => adaptive.regressionIds?.includes(t.id)) ? 1 : 0);
    return [group, weight];
  }));
  const visits = Object.fromEntries(groups.map(group => [group, 0]));
  let focusGroup;
  for (let offset = 0; offset <= day.dayOffset; offset++) {
    const previous = cfg.focusDays?.[day.phaseStart + offset]?.[0];
    const previousGroup = pool.find(t => t.id === previous)?.group;
    focusGroup = previousGroup || groups.reduce((best, group) =>
      weights.get(group) / (visits[group] + 1) > weights.get(best) / (visits[best] + 1) ? group : best);
    if (offset < day.dayOffset) visits[focusGroup]++;
  }
  const focus = focusPool.filter(t => t.group === focusGroup);
  const recall = recallPool.filter(t => t.group === focusGroup);
  const take = (items, limit) => Array.from({ length: Math.min(items.length, limit) }, (_, i) =>
    items[(visits[focusGroup] * limit + i) % items.length]);
  const masteredRecall = recall.filter(t => adaptive.masteredIds?.includes(t.id));
  // Satu topik pengingat setiap tiga kunjungan subtes; jatah drill tetap 3/15.
  const shortRecall = focus.length > 1 && masteredRecall.length && visits[focusGroup] % 3 === 2;
  const picked = take(focus, shortRecall ? 1 : 2);
  const regression = focus.filter(t => adaptive.regressionIds?.includes(t.id));
  if (regression.length && !picked.some(t => regression.includes(t))) {
    picked[0] = regression[visits[focusGroup] % regression.length];
  }
  const patternBooks = focus.filter(t => t.planningQuestions);
  if (picked.length > 1 && patternBooks.length && !picked.some(t => t.planningQuestions)) {
    picked[1] = patternBooks[visits[focusGroup] % patternBooks.length];
  }
  const extra = take(shortRecall ? masteredRecall : recall, 2 - picked.length);
  const topics = picked.concat(extra);
  return { topics, recallIds: extra.map(t => t.id), focusGroup,
    patternIds: [...new Set(picked.flatMap(t => adaptive.patterns?.get(t.id) || []))],
    regressionIds: topics.filter(t => adaptive.regressionIds?.includes(t.id)).map(t => t.id),
    sectionScore: checkpointParts?.[focusGroup] };
}

function planSelectDayTopics(cfg, day, pool = planPoolTopics(cfg), live = null) {
  let cp = day.phaseCheckpoint;
  // Jika evaluasi terjadwal dilewati, hasil TO reguler terbaru dapat tetap
  // mengarahkan hari belajar SKD. Checkpoint yang dilewati tetap belum tuntas.
  if (cfg.test === 'SKD' && live && !planPhaseReady(cfg, cp)) {
    const prior = planComputeCheckpoints(cfg).filter(n => n < cp && planPhaseReady(cfg, n)).at(-1);
    const priorAt = cfg.phases?.[prior]?.at || cfg.at;
    if (prior && [...live.evidence.values()].some(row => row.at >= priorAt)) cp = prior;
  }
  if (!planPhaseReady(cfg, cp)) {
    return { ready: false, topics: [], recallIds: [], dkIds: [], masteredIds: [], weakSubs: [], weakGroups: [], summary: '', hasWeak: false };
  }
  const snap = (cfg.phases && cfg.phases[cp]) || {};
  const activeIds = ids => Array.isArray(ids) ? ids.map(id => RETIRED_SKD_TOPICS.get(id) || id) : [];
  let dkIdList = activeIds(snap.dkIds);
  let weakIds = activeIds(snap.weakIds);
  let masteredIds = activeIds(snap.masteredIds);
  let weakGroups = Array.isArray(snap.weakGroups) ? snap.weakGroups : [];
  const checkpointParts = { ...snap.sectionScores };
  const regressionIds = [], patterns = new Map();
  const cutoff = snap.at || cfg.at;
  if (live) {
    for (const [cat, part] of Object.entries(live.sections)) {
      if (part.at < cutoff) continue;
      checkpointParts[cat] = part;
      weakGroups = weakGroups.filter(g => g !== cat);
      if (part.score / part.max < 0.8) weakGroups.push(cat);
    }
    for (const [id, row] of live.evidence) {
      const weakPatterns = row.patterns.filter(p => p.at >= cutoff && p.weak);
      if (row.at < cutoff && !weakPatterns.length) continue;
      if (weakPatterns.length || row.weak) {
        if (masteredIds.includes(id) || row.regressed || weakPatterns.some(p => p.regressed)) regressionIds.push(id);
        masteredIds = masteredIds.filter(t => t !== id);
        if (!weakIds.includes(id)) weakIds.push(id);
        if (weakPatterns.length) patterns.set(id, weakPatterns.sort((a, b) => a.pct - b.pct).map(p => p.id));
      } else if (row.ready) {
        weakIds = weakIds.filter(t => t !== id);
        dkIdList = dkIdList.filter(t => t !== id);
        if (!masteredIds.includes(id)) masteredIds.push(id);
      }
    }
  }
  const dkSet = new Set(dkIdList);
  const masteredSet = new Set(masteredIds);
  const sessionWeak = new Map();
  Object.values(weakMateri || {}).forEach(w => {
    if (live && ['TWK', 'TIU', 'TKP'].includes(w.group)) {
      const row = live.evidence.get(w.id);
      if (!(w.at >= cutoff) || (row?.ready && !row.weak && row.at >= w.at && !patterns.has(w.id))) return;
      if (masteredSet.delete(w.id)) {
        masteredIds = masteredIds.filter(id => id !== w.id);
        if (!regressionIds.includes(w.id)) regressionIds.push(w.id);
      }
      if (!weakIds.includes(w.id)) weakIds.push(w.id);
      sessionWeak.set(w.id, w);
    } else if ((w.at || 0) >= (cfg.at || 0) && !masteredSet.has(w.id)) sessionWeak.set(w.id, w);
  });
  for (const [id, row] of live?.evidence || []) {
    if (row.at >= cutoff && weakIds.includes(id) && !sessionWeak.has(id)) sessionWeak.set(id, row);
  }

  const focusPool = [];
  const pushFocus = t => { if (t && !focusPool.includes(t)) focusPool.push(t); };
  regressionIds.forEach(id => pushFocus(pool.find(t => t.id === id)));
  dkIdList.forEach(id => pushFocus(pool.find(t => t.id === id)));
  weakIds.forEach(id => pushFocus(pool.find(t => t.id === id)));
  pool.filter(t => sessionWeak.has(t.id)).forEach(pushFocus);
  if (!focusPool.length && (weakIds.length || weakGroups.length)) {
    pool.filter(t => weakGroups.includes(t.group) && !masteredSet.has(t.id)).forEach(pushFocus);
  }

  const recallPool = [];
  const pushRecall = t => { if (t && !focusPool.includes(t) && !recallPool.includes(t)) recallPool.push(t); };
  masteredIds.forEach(id => pushRecall(pool.find(t => t.id === id)));
  pool.forEach(pushRecall);

  if (cfg.test !== 'SKB') {
    const picked = planFocusedTopics(cfg, day, pool, focusPool, recallPool, weakGroups, sessionWeak, checkpointParts,
      { regressionIds, patterns, masteredIds });
    return {
      ...picked, ready: true, evidenceCheckpoint: cp, dkIds: dkIdList, weakIds, masteredIds, weakGroups,
      weakSubs: Array.isArray(snap.weakSubs) ? snap.weakSubs : [], summary: snap.summary || '',
      hasWeak: picked.topics.some(t => focusPool.includes(t))
    };
  }

  if (!focusPool.length && !recallPool.length) {
    return { ready: true, topics: [], recallIds: [], dkIds: [], masteredIds: [], weakSubs: [], weakGroups, summary: snap.summary || '', hasWeak: false };
  }

  const perDay = Math.min(pool.length, cfg.test === 'GABUNG' ? 3 : 2);
  const phaseLen = Math.max(1, day.phaseLen || 1);
  const totalSlots = phaseLen * perDay;

  // Bangun rotasi fokus terbobot: topik TIDAK TAU didahulukan & muncul lebih sering
  const weightedFocus = [];
  if (focusPool.length) {
    focusPool.forEach(t => {
      weightedFocus.push(t);
      if (dkSet.has(t.id) && focusPool.length > 1) weightedFocus.push(t);
    });
  }

  // Hitung jatah recall ringan (strictly minority: <=25% slot fase & max 1/hari)
  const maxRecallInPhase = (focusPool.length > 0 && recallPool.length > 0 && totalSlots >= 3)
    ? Math.min(recallPool.length, phaseLen, Math.max(1, Math.floor(totalSlots / 4)))
    : (focusPool.length === 0 ? totalSlots : 0);

  // Tentukan hari mana yang kebagian 1 slot recall (tersebar merata di hari belajar akhir/tengah)
  const recallDayOrder = new Map();
  if (focusPool.length > 0 && maxRecallInPhase > 0) {
    const step = phaseLen / maxRecallInPhase;
    for (let r = 0; r < maxRecallInPhase; r++) {
      let dIdx = Math.min(phaseLen - 1, Math.floor((r + 1) * step) - 1);
      while (recallDayOrder.has(dIdx) && dIdx > 0) dIdx--;
      if (!recallDayOrder.has(dIdx)) recallDayOrder.set(dIdx, r);
    }
  }

  // Hitung akumulasi focus slot sebelum hari ini agar urutan tidak melompat
  let focusCursor = 0;
  for (let prev = 0; prev < day.dayOffset; prev++) {
    const fSlots = focusPool.length === 0 ? 0 : (perDay - (recallDayOrder.has(prev) ? 1 : 0));
    focusCursor += fSlots;
  }

  const picked = [], recallIds = [];
  const hasRecallToday = focusPool.length === 0 || recallDayOrder.has(day.dayOffset);
  const focusQuota = focusPool.length === 0 ? 0 : Math.min(perDay - (hasRecallToday ? 1 : 0), focusPool.length);

  for (let k = 0; k < focusQuota && weightedFocus.length; k++) {
    for (let probe = 0; probe < weightedFocus.length; probe++) {
      const cand = weightedFocus[(focusCursor + probe) % weightedFocus.length];
      if (cand && !picked.includes(cand)) {
        picked.push(cand);
        focusCursor += probe + 1;
        break;
      }
    }
  }

  if (hasRecallToday && recallPool.length) {
    const rStart = focusPool.length === 0 ? (day.dayOffset * perDay) : (recallDayOrder.get(day.dayOffset) || 0);
    const needRecall = perDay - picked.length;
    for (let k = 0; k < needRecall; k++) {
      const cand = recallPool[(rStart + k) % recallPool.length];
      if (cand && !picked.includes(cand)) {
        picked.push(cand);
        recallIds.push(cand.id);
      }
    }
  }
  // Isi sisa jika perDay > focusPool.length & recall belum cukup
  if (picked.length < perDay && recallPool.length) {
    for (const cand of recallPool) {
      if (picked.length >= perDay) break;
      if (!picked.includes(cand)) { picked.push(cand); recallIds.push(cand.id); }
    }
  }

  return {
    ready: true,
    topics: picked,
    recallIds,
    dkIds: dkIdList,
    weakIds,
    masteredIds,
    weakSubs: Array.isArray(snap.weakSubs) ? snap.weakSubs : [],
    weakGroups,
    summary: snap.summary || '',
    hasWeak: weakIds.length > 0 || picked.some(t => sessionWeak.has(t.id))
  };
}

function planBuild(cfg) {
  if (!cfg) return [];
  const total = Math.max(PLAN_MIN, Math.min(cfg.days || 7, PLAN_MAX));
  const cps = planComputeCheckpoints(cfg);
  const cpSet = new Set(cps);
  const pool = planPoolTopics(cfg);
  const live = cfg.test !== 'SKB' ? planTryoutEvidence(cfg, pool) : null;
  const days = [];
  for (let d = 1; d <= total; d++) {
    if (cpSet.has(d)) {
      const idx = cps.indexOf(d);
      const kind = d === 1 ? 'diagnostic' : d === total ? 'final' : 'retest';
      const prevCp = idx > 0 ? cps[idx - 1] : null;
      const nextCp = idx + 1 < cps.length ? cps[idx + 1] : null;
      days.push({
        no: d,
        kind,
        g: cfg.test,
        packKey: planChkKey(cfg, d),
        phaseFrom: prevCp ? prevCp + 1 : 1,
        phaseTo: prevCp ? d - 1 : 1,
        nextPhaseEnd: nextCp ? nextCp - 1 : total,
        label: kind === 'diagnostic' ? 'Tes Kelemahan Awal' : kind === 'final' ? 'Try Out Final' : 'Try Out Evaluasi Ulang',
        topics: pool,
        segs: []
      });
    } else {
      let prevCp = 1, nextCp = total;
      for (let i = 0; i < cps.length; i++) {
        if (cps[i] < d) prevCp = cps[i];
        if (cps[i] > d) { nextCp = cps[i]; break; }
      }
      const dayOffset = d - prevCp - 1;
      const phaseLen = Math.max(1, nextCp - prevCp - 1);
      const dayObj = {
        no: d,
        kind: 'learn',
        g: cfg.test,
        phaseCheckpoint: prevCp,
        phaseStart: prevCp + 1,
        phaseEnd: nextCp - 1,
        dayOffset,
        phaseLen,
        drillKey: planDrillKey(cfg, d),
        label: prevCp === 1 ? 'Materi & Soal Kelemahan' : 'Perbaikan Sisa Kelemahan'
      };
      const info = planSelectDayTopics(cfg, dayObj, pool, live);
      dayObj.ready = info.ready;
      dayObj.evidenceCheckpoint = info.evidenceCheckpoint || dayObj.phaseCheckpoint;
      dayObj.topics = info.topics;
      dayObj.focusGroup = info.focusGroup || '';
      dayObj.recallIds = info.recallIds || [];
      dayObj.patternIds = info.patternIds || [];
      dayObj.regressionIds = info.regressionIds || [];
      dayObj.sectionScore = info.sectionScore;
      dayObj.dkIds = info.dkIds || [];
      dayObj.weakIds = info.weakIds || [];
      dayObj.masteredIds = info.masteredIds || [];
      dayObj.weakSubs = info.weakSubs;
      dayObj.weakGroups = info.weakGroups;
      dayObj.phaseSummary = info.summary;
      dayObj.hasWeak = info.hasWeak;
      days.push(dayObj);
    }
  }
  return days;
}

const planTopicReviewed = (cfg, dayNo, tId) => !!(cfg && cfg.reviewed && cfg.reviewed[`${dayNo}:${tId}`]);
function planDayProg(d) {
  const cfg = planCfg;
  if (!cfg) return { n: 1, done: 0, full: false, pct: 0, rec: null };
  if (d.kind !== 'learn') {
    if (cfg.test === 'GABUNG') {
      const skdRec = results[combinedKey(cfg, d.no, 'SKD')] || null;
      const hasSkb = planHasSkbBank(cfg);
      const skbRec = hasSkb ? (results[combinedKey(cfg, d.no, 'SKB')] || null) : null;
      const done = Number(!!skdRec) + (hasSkb ? Number(!!skbRec) : 0);
      const total = 1 + (hasSkb ? 1 : 0);
      return { n: total, done, full: done === total, pct: Math.round((done / total) * 100), rec: skdRec, skbRec };
    }
    const source = cfg.phases?.[d.no]?.sourceRun;
    const r = results[d.packKey] || (source ? { last: source, best: source } : null);
    return { n: 1, done: r ? 1 : 0, full: !!r, pct: r ? 100 : 0, rec: r };
  }
  if (!d.ready) return { n: 1, done: 0, full: false, pct: 0, locked: true, rec: null };
  const drillRec = results[d.drillKey] || null;
  const revDone = (d.topics || []).filter(t => planTopicReviewed(cfg, d.no, t.id)).length;
  const tot = Math.max(1, (d.topics || []).length) + 1;
  const done = revDone + (drillRec ? 1 : 0);
  const full = revDone >= (d.topics || []).length && !!drillRec;
  return { n: tot, done, full, pct: full ? 100 : Math.min(99, Math.round((done / tot) * 100)), rec: drillRec, revDone };
}
const planNextStep = t => { const d = lessonDone(t), n = stepCount(t); let i = 0; while (i < n && d[i]) i++; return i < n ? i : 0; };

/* ---------- Pengelola Soal Adaptif Planning ---------- */
let planIdx = null, planIdxN = -1;
function planQIndex() {
  const n = Object.values(BANK).reduce((a, x) => a + x.length, 0) + NON_KISI_BANK.length + ALL_MATERI.length;
  if (planIdx && planIdxN === n) return planIdx;
  planIdx = new Map();
  Object.values(BANK).forEach(arr => arr.forEach(q => planIdx.set(q.id, q)));
  NON_KISI_BANK.forEach(q => planIdx.set(q.id, q));
  Object.values(TRIK_THEMES).forEach(({ sets }) => {
    sets.forEach(set => set.questions.forEach(q => planIdx.set(q.id, q)));
  });
  ALL_MATERI.forEach(t => {
    customQuestions(t).forEach(q => planIdx.set(q.id, q));
    t.patterns?.forEach(st => [st.example, ...st.quiz].forEach(q => planIdx.set(q.id, q)));
    t.reviewQuestions?.forEach(q => planIdx.set(q.id, q));
    t.planningQuestions?.forEach(q => planIdx.set(q.id, q));
    t.coverageStudy?.forEach(st => [st.example, ...st.quiz].forEach(q => planIdx.set(q.id, q)));
    referenceLessonSteps(t).forEach((st, i) => inlineLessonQuestions(t, st, i).forEach(q => planIdx.set(q.id, q)));
    coreLesson(t)?.forEach((st, i) => inlineLessonQuestions(t, st, i).forEach(q => planIdx.set(q.id, q)));
  });
  planIdxN = n;
  return planIdx;
}

function planPickStratified(pool, count, seed, preferSubs = [], blockedKeys = new Set(), allowFallback = true) {
  const prefSet = new Set(preferSubs.map(s => String(s).toLowerCase()));
  const pickPass = (exclSet, used) => {
    const valid = pool.filter(q => isActiveQuestion(q) && questions.valid(q) && (q.level === 'HOTS' || isV60Question(q) || (q.q || '').length <= 1500) && !exclSet.has(questions.key(q)) && !used.has(questions.key(q)));
    const bySub = new Map();
    valid.forEach(q => {
      const k = q.tiuPatternPlanning ? q.materiId : q.sub || 'Umum';
      if (!bySub.has(k)) bySub.set(k, []);
      bySub.get(k).push(q);
    });
    const priority = key => bySub.get(key)[0].tiuPatternPlanning ? 2 : Number(prefSet.has(key.toLowerCase()));
    const subKeys = shuffle([...bySub.keys()], seed + 'sub').sort((a, b) => priority(b) - priority(a));
    subKeys.forEach(k => {
      bySub.set(k, bySub.get(k).sort((a, b) => (seenBefore(a) ? 1 : 0) - (seenBefore(b) ? 1 : 0) || (isEbookQuestion(b) ? 1 : 0) - (isEbookQuestion(a) ? 1 : 0) || (isHotsQuestion(b) ? 1 : 0) - (isHotsQuestion(a) ? 1 : 0) || hashStr(a.id + seed) - hashStr(b.id + seed)));
    });
    const added = [];
    let guard = 0;
    while (used.size < count && guard++ < count * 5) {
      let progressed = false;
      for (const k of subKeys) {
        if (used.size >= count) break;
        const arr = bySub.get(k);
        const q = arr.find(x => !used.has(questions.key(x)));
        if (q) { added.push(q); used.add(questions.key(q)); progressed = true; }
      }
      if (!progressed) break;
    }
    return added;
  };
  const used = new Set();
  const picked = pickPass(blockedKeys || new Set(), used);
  if (allowFallback && picked.length < count && blockedKeys && blockedKeys.size) {
    picked.push(...pickPass(new Set(), used));
  }
  return shuffle(picked, seed + 'fin');
}

function planUsedKeys(cfg, excludeSlot = '') {
  const out = new Set();
  if (!cfg || !planQ || planQ.at !== cfg.at || !planQ.sets) return out;
  const idx = planQIndex();
  Object.entries(planQ.sets).forEach(([slot, ids]) => {
    if (slot === excludeSlot || !Array.isArray(ids)) return;
    ids.forEach(id => {
      const q = idx.get(questions.resolve(id));
      if (q) out.add(questions.key(q));
    });
  });
  return out;
}

function planPickWithTopics(pool, count, seed, preferSubs = [], blockedKeys = new Set(), preferTopicIds = [], bucket = '', fallbackExclKeys = new Set()) {
  if (!preferTopicIds.length || count <= 0) return planPickStratified(pool, count, seed, preferSubs, blockedKeys);
  const used = new Set(blockedKeys || []);
  const byTopic = new Map();
  const want = new Set(preferTopicIds);
  pool.forEach(q => {
    if (!isActiveQuestion(q) || !questions.valid(q)) return;
    const b = bucket || (q.category ? 'SKD_' + q.category : 'SKB_' + (planCfg?.cat || ''));
    const t = materiForQuestionBest(q, b);
    const eb = q.category ? ebookTopicForQuestion(q, b) : null;
    [t, eb].forEach(topic => {
      if (!topic || !want.has(topic.id)) return;
      if (!byTopic.has(topic.id)) byTopic.set(topic.id, []);
      byTopic.get(topic.id).push(q);
    });
  });
  const must = [];
  const perTopic = byTopic.size > 4 ? 1 : 2;
  preferTopicIds.forEach(id => {
    const sorted = (byTopic.get(id) || []).slice().sort((a, b) => (seenBefore(a) ? 1 : 0) - (seenBefore(b) ? 1 : 0) || (isEbookQuestion(b) ? 1 : 0) - (isEbookQuestion(a) ? 1 : 0) || (isHotsQuestion(b) ? 1 : 0) - (isHotsQuestion(a) ? 1 : 0) || hashStr(a.id + seed) - hashStr(b.id + seed));
    const takeFrom = (excl) => {
      let n = 0;
      for (const q of sorted) {
        if (must.length >= count || n >= perTopic) break;
        const k = questions.key(q);
        if (excl.has(k) || must.some(x => questions.key(x) === k)) continue;
        must.push(q); used.add(k); n++;
      }
      return n;
    };
    if (takeFrom(used) === 0 && fallbackExclKeys) takeFrom(fallbackExclKeys);
  });
  const rest = must.length < count ? planPickStratified(pool, count - must.length, seed, preferSubs, used) : [];
  return shuffle(must.concat(rest), seed + 'wt');
}

function planBuildSkdMix(nTwk, nTiu, nTkp, seed, preferSubs = [], blockedKeys = new Set(), preferTopicIds = [], fallbackExclKeys = new Set()) {
  const candidates = (bucket, count) => {
    const pool = advancedSkdPool(bucket).filter(isPlanningSkdQuestion);
    const ebPool = shuffle(pool.filter(isEbookQuestion), seed + ':eb:' + bucket);
    const stdPool = shuffle(pool.filter(q => !isEbookQuestion(q)), seed + ':pool:' + bucket);
    return planPickWithTopics(pool, count, seed + bucket, preferSubs, blockedKeys, preferTopicIds, bucket, fallbackExclKeys)
      .concat(ebPool, stdPool);
  };
  const tiu = candidates('SKD_TIU', nTiu);
  const newPatterns = nTiu >= 3 ? Object.keys(TIU_MIX).flatMap(type => {
    const pool = tiu.filter(q => q.tiuPatternTryout && tiuType(q) === type && !seenBefore(q));
    return selectQuestions(pool, 1, blockedKeys);
  }) : [];
  return [
    ...selectSkdBySkill(candidates('SKD_TWK', nTwk), 'SKD_TWK', nTwk, blockedKeys),
    ...selectTiuByMix(tiu, nTiu, seed + 'tiu-mix', blockedKeys, newPatterns),
    ...selectSkdBySkill(candidates('SKD_TKP', nTkp), 'SKD_TKP', nTkp, blockedKeys)
  ];
}

// Sampel per kompetensi yang memaksimalkan pola unik, lalu ulang pola lemah
// dan rotasikan pola belum terukur pada checkpoint selanjutnya.
function planCoverageMix(cfg, phase, seed, blocked = new Set()) {
  const full = phase === 'diagnostic';
  const targets = {
    TWK: full ? [6,6,6,6,6] : [4,4,4,4,4],
    TIU: full ? [4,3,4,4,5,3,4,3,2,3] : [2,2,2,2,3,2,2,2,1,2],
    TKP: full ? [8,8,7,7,8,7] : [4,3,3,3,4,3]
  };
  const order = {
    TWK: ['konsensus','nasionalisme','bela-negara','integritas','bahasa'],
    TIU: ['silogisme','induktif','analitis','berhitung','deret','perbandingan','cerita','serial','analogi-gambar','matriks'],
    TKP: ['pelayanan','jejaring','sosial-budaya','adaptasi-tik','profesionalisme','antiradikalisme']
  };
  const history = new Map();
  const addEvidence = records => {
    for (const rows of Object.values(records || {})) for (const [id, questionId, score] of rows) {
      if (!history.has(id)) history.set(id, new Map());
      const recent = history.get(id);
      // Ambil bukti pertama per soal. Mengulang soal yang sama tidak menambah sampel.
      if (!recent.has(questionId)) recent.set(questionId, score ?? 0);
    }
  };
  Object.values(cfg.phases || {}).sort((a,b)=>a.at-b.at).forEach(s => addEvidence(s.patternEvidence));
  skdCoverageRuns().filter(r => r.date >= cfg.at && !r.assisted).forEach(r => addEvidence(r.patternResults));
  const evidence = new Map([...history].map(([id, answers]) => {
    const scores = [...answers.values()].slice(-5);
    return [id, { count: scores.length, weak: scores.reduce((total, score) => total + score, 0) < 4 * scores.length }];
  }));
  const selected = [], keys = new Set(blocked), usedPatterns = new Set();
  for (const cat of Object.keys(targets)) {
    const bucket = 'SKD_' + cat;
    const pool = shuffle(advancedSkdPool(bucket).filter(isPlanningSkdQuestion), seed + ':' + cat);
    for (const [i, skill] of order[cat].entries()) {
      const candidates = pool.filter(q => kisi2026.skill(q, bucket) === skill && skdPatterns.of(q));
      const quota = targets[cat][i];
      for (let n=0; n<quota; n++) {
        const wantWeak = !full && n % 2 === 0;
        const rank = q => {
          const id = skdPatterns.of(q).id;
          const values = evidence.get(id);
          const measured = values?.count >= 2, weak = measured && values.weak;
          return (usedPatterns.has(id) ? 100 : 0) + (seenBefore(q) ? 12 : 0)
            + (wantWeak ? weak ? 0 : values?.weak ? 2 : measured ? 8 : 4 : measured ? 8 : values ? 2 : 0) - (q.coverage2026 ? 1 : 0)
            // Pastikan latihan kotak angka dan perbandingan tiga data ikut tersampel.
            - (full && n === 0 && !usedPatterns.has(id) && (
               skill === 'deret' && q.materiId === 'pola-tiu-kotak-angka' ||
               skill === 'perbandingan' && q.fam === 'perbandingan-tiga-data' ||
               cat === 'TIU' && ['silogisme','berhitung','serial'].includes(skill) && q.tiuPatternTryout
            ) ? 25 : 0);
        };
        const available = candidates.filter(q => !keys.has(questions.key(q)));
        // Hanya gunakan kembali soal fase lama jika stok kompetensinya habis.
        const fallback = candidates.filter(q => !selected.some(p => questions.key(p) === questions.key(q)));
        const q = (available.length ? available : fallback).sort((a,b)=>rank(a)-rank(b))[0];
        if (!q) break;
        selected.push(q); keys.add(questions.key(q)); usedPatterns.add(skdPatterns.of(q).id);
      }
    }
  }
  return selected;
}

function planReservedSet() {
  const s = new Set();
  if (planCfg && planQ && planQ.at === planCfg.at && planQ.sets) {
    Object.values(planQ.sets).forEach(arr => {
      if (Array.isArray(arr)) arr.forEach(id => s.add(questions.resolve(id)));
    });
  }
  return s;
}
function finalSetName(field) { return 'FINAL-' + field; }
function reservedFinalKeys() {
  if (planCfg?.test !== 'GABUNG' || planQ?.at !== planCfg.at) return [];
  const field = 'SKB_' + planCfg.cat;
  if (field === 'SKB_AUDITOR' || results[combinedKey(planCfg, planCfg.days || 7, 'SKB')]) return [];
  const saved = planQ.sets?.[finalSetName(field)] || [];
  const idx = planQIndex();
  return saved.map(id => idx.get(questions.resolve(id))).filter(Boolean).map(questions.key);
}
function finalSkbCount(len, field) {
  if (field === 'SKB_AUDITOR') return Math.min(100, len);
  return len >= 100 ? 50 : Math.min(30, Math.max(15, Math.floor(len / 2)));
}
function reserveFinalSkb(cfg) {
  const field = 'SKB_' + cfg.cat;
  const pool = activeBank(field);
  const slot = finalSetName(field);
  if (planQ?.at !== cfg.at || !planQ.sets) planQ = { at: cfg.at, sets: {} };
  const idx = planQIndex();
  const ids = planQ.sets[slot] || [];
  const count = finalSkbCount(pool.length, field);
  if (ids.length !== count || ids.some(id => !isActiveQuestion(idx.get(questions.resolve(id))))) {
    const fresh = selectQuestions(shuffle(pool, slot + cfg.at), count, new Set(), true);
    planQ.sets[slot] = fresh.map(q => q.id);
    store.set(PLANQ_KEY, planQ);
  }
  return planQ.sets[slot].map(id => idx.get(questions.resolve(id))).filter(q => q && bucketOfId[q.id] === field);
}

function planEnsureSlotQs(cfg, slot, builder, curriculumKey = '', preserve = false) {
  if (!planQ || planQ.at !== cfg.at || !planQ.sets) planQ = { at: cfg.at, sets: {} };
  const idx = planQIndex();
  const ids = planQ.sets[slot];
  const saved = Array.isArray(ids) ? ids.map(id => idx.get(questions.resolve(id))).filter(Boolean) : [];
  if (saved.length === ids?.length && saved.length && saved.every(isActiveQuestion) && (preserve || planQ.curriculum?.[slot] === curriculumKey)) return saved;
  const qs = builder();
  if (qs.length) {
    planQ.sets[slot] = qs.map(q => q.id);
    if (curriculumKey) (planQ.curriculum ||= {})[slot] = curriculumKey;
    store.set(PLANQ_KEY, planQ);
  }
  return qs;
}

function isPlanningSkdQuestion(q) {
  return !q.nonKisi && !q.tiuEnrichment && !archivedQuestions.has(q.id);
}

function planLessonPool(t) {
  const extra = (t.coverageStudy || []).flatMap(st => st.quiz);
  if (t.planningQuestions) return extra.length ? t.planningQuestions.concat(extra) : t.planningQuestions;
  if (!coreLesson(t)) return materiPool(t).concat(extra);
  const base = materiPracticePool(t).concat(lessonSteps(t).flatMap(st => st.quiz || []), extra).filter(isPlanningSkdQuestion);
  const eb = ebookCompanionForTopic(t);
  if (!eb) return base;
  const families = materiTopicFams(t);
  const related = materiPool(eb).filter(q => q.category === t.group && isAdvancedSkdQuestion(q) && isPlanningSkdQuestion(q) &&
    (families.has(q.fam) || materiForQuestion(q)?.id === t.id));
  return base.concat(related);
}

function planBuildWeightedDrill(cfg, day) {
  const topics = day.topics || [];
  const recallSet = new Set(day.recallIds || []);
  const focusTopics = topics.filter(t => !recallSet.has(t.id));
  const allPoolTopics = planPoolTopics(cfg);
  const recallTopics = topics.filter(t => recallSet.has(t.id));
  const snapRecallTopics = !day.focusGroup && !recallTopics.length && Array.isArray(day.masteredIds) && day.masteredIds.length
    ? allPoolTopics.filter(t => day.masteredIds.includes(t.id))
    : [];
  const effectiveRecall = recallTopics.length ? recallTopics : snapRecallTopics;
  const lessonQuestions = t => planLessonPool(t).filter(q => !day.focusGroup || day.focusGroup === 'SKB' || q.category === day.focusGroup);
  const focusPool = focusTopics.flatMap(lessonQuestions);
  const recallPool = effectiveRecall.flatMap(lessonQuestions);
  const planBlocked = planUsedKeys(cfg, 'DR-' + day.no);
  const weakPatterns = new Set(day.patternIds || []);
  const targeted = weakPatterns.size ? planPickStratified(
    focusPool.filter(q => weakPatterns.has(skdPatterns.of(q)?.id)),
    5, cfg.at + 'drp' + day.no, [], planBlocked, false) : [];
  const targetBlocked = new Set([...planBlocked, ...targeted.map(questions.key)]);
  if (focusPool.length && recallPool.length) {
    const recallQuota = Math.min(3, Math.max(1, Math.floor(PLAN_DRILL_N * 0.2)));
    const focusTarget = PLAN_DRILL_N - recallQuota;
    const dkTopics = new Set(day.dkIds || []);
    const dkSubs = new Set();
    topics.filter(t => dkTopics.has(t.id)).forEach(t => (t.subs || []).forEach(s => dkSubs.add(s)));
    const prefSubs = [...new Set([...(day.weakSubs || []), ...dkSubs])];
    let focusQs = targeted.concat(planPickStratified(focusPool, focusTarget - targeted.length, cfg.at + 'drf' + day.no, prefSubs, targetBlocked, false));
    if (focusQs.length < focusTarget) {
      const fk = new Set(focusQs.map(questions.key));
      focusQs = focusQs.concat(planPickStratified(focusPool, focusTarget - focusQs.length, cfg.at + 'drf2' + day.no, prefSubs, fk, false));
    }
    const usedKeys = new Set([...planBlocked, ...focusQs.map(questions.key)]);
    const recallQs = planPickStratified(recallPool, recallQuota, cfg.at + 'drr' + day.no, [], usedKeys, false);
    const merged = [...focusQs, ...recallQs];
    if (merged.length < PLAN_DRILL_N) {
      const mk = new Set(merged.map(questions.key));
      const more = planPickStratified(focusPool, PLAN_DRILL_N - merged.length, cfg.at + 'drx' + day.no, prefSubs, mk, false);
      merged.push(...more);
    }
    if (merged.length < PLAN_DRILL_N) {
      const mk = new Set(merged.map(questions.key));
      const more = planPickStratified([...focusPool, ...recallPool], PLAN_DRILL_N - merged.length, cfg.at + 'drx2' + day.no, prefSubs, mk, false);
      merged.push(...more);
    }
    return shuffle(merged, cfg.at + 'drmix' + day.no);
  }
  const combined = focusPool.length ? focusPool : recallPool.length ? recallPool : day.focusGroup ? [] : allPoolTopics.flatMap(planLessonPool);
  const remaining = PLAN_DRILL_N - targeted.length;
  let more = planPickStratified(combined, remaining, cfg.at + 'dr' + day.no, day.weakSubs || [], targetBlocked, false);
  if (more.length < remaining) {
    const used = new Set([...targeted, ...more].map(questions.key));
    more = more.concat(planPickStratified(combined, remaining - more.length, cfg.at + 'dr2' + day.no, day.weakSubs || [], used, false));
  }
  return shuffle(targeted.concat(more), cfg.at + 'drmix' + day.no);
}

const planDrillTitle = day => day.focusGroup ? `Latihan ${day.focusGroup} · Hari ${day.no}` : `Latihan Soal Kelemahan · Hari ${day.no}`;

function planPackByKey(key) {
  const cfg = planCfg;
  if (!cfg || !key || key.indexOf('PLAN-' + cfg.at + '-') !== 0) return null;
  const days = planBuild(cfg);
  const useWorkshop = (cfg.test === 'SKD' || cfg.test === 'GABUNG') && /-(SKD|DRILL|(?:CHK|DR)-\d+)$/.test(key);
  const pickPlanQuestions = (slot, builder, topics = [], patternIds = []) => {
    const topicKey = topics.map(t => t.id).join(',');
    const focusedDrill = topics.length > 0 && slot.startsWith('DR-') && cfg.test !== 'SKB';
    const locked = focusedDrill && cfg.focusDays?.[Number(slot.slice(3))]?.length;
    const keepCompleted = Boolean(locked || results[key] || activeExamSummary(s => s.pack.key === key)) && planQ?.curriculum?.[slot];
    const curriculum = (focusedDrill ? 'fokus-harian:' : useWorkshop ? 'kisi-2026-pola-cakupan:' : 'kisi-2026-eb:') + (useWorkshop ? topicKey : '')
      + (patternIds.length ? '|pola:' + patternIds.slice().sort().join(',') : '');
    return planEnsureSlotQs(cfg, slot, builder, keepCompleted || curriculum, !!locked || Boolean(results[key] || activeExamSummary(s => s.pack.key === key)));
  };

  // 1. Cek paket gabungan GABUNG (checkpoint SKD/SKB atau drill harian)
  if (cfg.test === 'GABUNG') {
    const mDrill = new RegExp(`^PLAN-${cfg.at}-GABUNG-(\\d+)-DRILL$`).exec(key);
    if (mDrill) {
      const day = days[Number(mDrill[1]) - 1];
      if (!day || day.kind !== 'learn' || !day.ready) return null;
      const qs = pickPlanQuestions('DR-' + day.no, () => planBuildWeightedDrill(cfg, day), day.topics, day.patternIds);
      if (!qs.length) return null;
      return {
        key, group: 'PLAN', kind: 'CAT', mode: 'PLAN', plan: true, planDay: day.no, planPhase: 'learn', adaptive: true,
        skbBucket: planHasSkbBank(cfg) ? 'SKB_' + cfg.cat : null,
        title: planDrillTitle(day),
        compose: `${qs.length} soal dari materi yang dijadwalkan hari ini`,
        questions: qs, minutes: Math.max(15, qs.length)
      };
    }
    const mChk = /-GABUNG-(\d+)-(SKD|[A-Z0-9_]+)$/.exec(key);
    if (!mChk) return null;
    const dayNo = Number(mChk[1]), isSkb = mChk[2] !== 'SKD', field = 'SKB_' + cfg.cat;
    if (isSkb && (mChk[2] !== cfg.cat || !planHasSkbBank(cfg))) return null;
    const day = days[dayNo - 1] || { no: dayNo, kind: dayNo === 1 ? 'diagnostic' : (dayNo === cfg.days ? 'final' : 'retest') };
    const phase = day.kind === 'learn' ? 'retest' : day.kind;
    const prevSnap = cfg.phases?.[day.phaseFrom ? day.phaseFrom - 1 : 1];
    const preferSubs = prevSnap?.weakSubs || [];
    const preferTopics = phase === 'retest' ? (prevSnap?.weakIds || []) : [];
    const diagExcl = preferTopics.length ? new Set(((planQ?.sets?.['G-SKD-1'] || []).concat(planQ?.sets?.['G-SKB-1'] || [])).map(id => planQIndex().get(questions.resolve(id))).filter(Boolean).map(questions.key)) : new Set();
    if (!isSkb) {
      if (phase === 'final') {
        const qs = pickPlanQuestions(`G-SKD-${dayNo}`, () => planBuildSkdMix(FULL_MIX.TWK, FULL_MIX.TIU, FULL_MIX.TKP, cfg.at + 'fskd' + dayNo, preferSubs, planUsedKeys(cfg, `G-SKD-${dayNo}`)));
        return { key, group: 'SKD_FULL', kind: 'FULL', mode: 'SKD', plan: true, planDay: dayNo, planPhase: 'final', planRole: 'SKD', forceTimed: true, title: `Final Try Out SKD · Hari ${dayNo}`, compose: `${qs.length} soal (30 TWK · 35 TIU · 45 TKP)`, questions: qs, minutes: 100 };
      }
      const qs = pickPlanQuestions(`G-SKD-${dayNo}`, () => planCoverageMix(cfg, phase, cfg.at + 'gskd' + dayNo, planUsedKeys(cfg, `G-SKD-${dayNo}`)));
      const mix = ['TWK','TIU','TKP'].map(cat => qs.filter(q => q.category === cat).length);
      return {
        key, group: 'SKD_FULL', kind: 'FULL', mode: 'SKD', plan: true, planDay: dayNo, planPhase: phase, planRole: 'SKD',
        title: phase === 'diagnostic' ? 'Tes Kelemahan Awal SKD · Hari 1' : `Evaluasi Ulang SKD · Hari ${dayNo}`,
        compose: `${qs.length} soal (${mix[0]} TWK · ${mix[1]} TIU · ${mix[2]} TKP) untuk memetakan kelemahan`,
        questions: qs, minutes: qs.length === 110 ? 100 : qs.length
      };
    }
    const pool = activeBank(field), short = skbMeta(field).short;
    if (phase === 'final') {
      const reserved = reserveFinalSkb(cfg);
      const count = finalSkbCount(pool.length, field);
      const qs = reserved.length >= count ? reserved.slice(0, count) : reserved.concat(planPickStratified(pool, count - reserved.length, cfg.at + 'fskb' + dayNo, preferSubs, new Set(reserved.map(questions.key))));
      return { key, group: field, kind: 'CAT', mode: 'SKB', skbBucket: field, plan: true, planDay: dayNo, planPhase: 'final', planRole: 'SKB', forceTimed: true, title: `Final Try Out SKB ${short} · Hari ${dayNo}`, compose: `${qs.length} soal SKB ${short}`, questions: qs, minutes: field === 'SKB_AUDITOR' ? 90 : Math.max(20, qs.length) };
    }
    const targetN = phase === 'diagnostic' ? Math.min(30, pool.length) : Math.min(45, pool.length);
    const qs = pickPlanQuestions(`G-SKB-${dayNo}`, () => planPickWithTopics(pool, targetN, cfg.at + 'gskb' + dayNo, preferSubs, planUsedKeys(cfg, `G-SKB-${dayNo}`), preferTopics, field, diagExcl));
    return {
      key, group: field, kind: 'CAT', mode: 'SKB', skbBucket: field, plan: true, planDay: dayNo, planPhase: phase, planRole: 'SKB',
      title: phase === 'diagnostic' ? `Tes Kelemahan Awal SKB ${short} · Hari 1` : `Evaluasi Ulang SKB ${short} · Hari ${dayNo}`,
      compose: `${qs.length} soal merata seluruh materi ${short}`, questions: qs, minutes: Math.max(20, qs.length)
    };
  }

  // 2. Paket Planning SKD atau SKB murni
  const mChk = new RegExp(`^PLAN-${cfg.at}-CHK-(\\d+)$`).exec(key);
  if (mChk) {
    const dayNo = Number(mChk[1]);
    const day = days[dayNo - 1];
    if (!day) return null;
    const phase = day.kind;
    const prevSnap = day.phaseFrom ? cfg.phases?.[day.phaseFrom - 1] : null;
    const preferSubs = prevSnap?.weakSubs || [];
    const preferTopics = phase === 'retest' ? (prevSnap?.weakIds || []) : [];
    const diagExcl = preferTopics.length ? new Set((planQ?.sets?.['CHK-1'] || []).map(id => planQIndex().get(questions.resolve(id))).filter(Boolean).map(questions.key)) : new Set();
    if (cfg.test === 'SKD') {
      if (phase === 'final') {
        const qs = pickPlanQuestions(`CHK-${dayNo}`, () => planBuildSkdMix(FULL_MIX.TWK, FULL_MIX.TIU, FULL_MIX.TKP, cfg.at + 'chk' + dayNo, preferSubs, planUsedKeys(cfg, `CHK-${dayNo}`)));
        return { key, group: 'SKD_FULL', kind: 'FULL', mode: 'SKD', plan: true, planDay: dayNo, planPhase: 'final', forceTimed: true, title: `Try Out Final SKD Lengkap · Hari ${dayNo}`, compose: `${qs.length} soal tingkat lanjut (30 TWK · 35 TIU · 45 TKP)`, questions: qs, minutes: 100 };
      }
      const qs = pickPlanQuestions(`CHK-${dayNo}`, () => planCoverageMix(cfg, phase, cfg.at + 'chk' + dayNo, planUsedKeys(cfg, `CHK-${dayNo}`)));
      const mix = ['TWK','TIU','TKP'].map(cat => qs.filter(q => q.category === cat).length);
      return {
        key, group: 'SKD_FULL', kind: 'FULL', mode: 'SKD', plan: true, planDay: dayNo, planPhase: phase,
        title: phase === 'diagnostic' ? 'Tes Kelemahan Awal SKD · Hari 1' : `Try Out Evaluasi Ulang SKD · Hari ${dayNo}`,
        compose: `${qs.length} soal (${mix[0]} TWK · ${mix[1]} TIU · ${mix[2]} TKP) untuk memetakan materi lemah`,
        questions: qs, minutes: qs.length === 110 ? 100 : qs.length
      };
    }
    const field = 'SKB_' + cfg.cat, pool = activeBank(field), short = skbMeta(field).short;
    const count = phase === 'diagnostic' ? Math.min(30, pool.length) : phase === 'retest' ? Math.min(45, pool.length) : field === 'SKB_AUDITOR' ? finalSkbCount(pool.length, field) : Math.min(50, pool.length);
    const qs = pickPlanQuestions(`CHK-${dayNo}`, () => planPickWithTopics(pool, count, cfg.at + 'chkb' + dayNo, preferSubs, planUsedKeys(cfg, `CHK-${dayNo}`), preferTopics, field, diagExcl));
    if (!qs.length) return null;
    return {
      key, group: field, kind: 'CAT', mode: 'SKB', skbBucket: field, plan: true, planDay: dayNo, planPhase: phase,
      forceTimed: phase === 'final',
      title: phase === 'diagnostic' ? `Tes Kelemahan Awal SKB ${short} · Hari 1` : phase === 'final' ? `Try Out Final SKB ${short} · Hari ${dayNo}` : `Evaluasi Ulang SKB ${short} · Hari ${dayNo}`,
      compose: `${qs.length} soal SKB ${short}`, questions: qs, minutes: phase === 'final' && field === 'SKB_AUDITOR' ? 90 : Math.max(20, qs.length)
    };
  }

  // 3. Latihan Kelemahan Harian (DR-dayNo)
  const mDr = new RegExp(`^PLAN-${cfg.at}-DR-(\\d+)$`).exec(key);
  if (mDr) {
    const day = days[Number(mDr[1]) - 1];
    if (!day || day.kind !== 'learn' || !day.ready) return null;
    const qs = pickPlanQuestions('DR-' + day.no, () => planBuildWeightedDrill(cfg, day), day.topics, day.patternIds);
    if (!qs.length) return null;
    return {
      key, group: 'PLAN', kind: 'CAT', mode: 'PLAN', plan: true, planDay: day.no, planPhase: 'learn', adaptive: true,
      skbBucket: cfg.test === 'SKB' ? 'SKB_' + cfg.cat : null,
      title: planDrillTitle(day),
      compose: day.focusGroup ? `${qs.length} soal dari materi yang dijadwalkan hari ini` : `${qs.length} soal kelemahan dan penguatan`,
      questions: qs, minutes: Math.max(15, qs.length)
    };
  }
  return null;
}

function planOnLearnDrillFinish(curExam) {
  if (!planCfg || !curExam?.pack?.plan || curExam.pack.planPhase !== 'learn') return;
  const dayNo = Number(curExam.pack.planDay) || 1;
  if (planQ && planQ.at === planCfg.at && planQ.sets) {
    const days = planBuild(planCfg);
    const curDay = days[dayNo - 1];
    const cp = curDay?.phaseCheckpoint || 1;
    let clearedAny = false;
    days.filter(d => d.kind === 'learn' && d.no > dayNo && d.phaseCheckpoint === cp && !results[d.drillKey] && !planCfg.focusDays?.[d.no]?.length).forEach(d => {
      if (planQ.sets['DR-' + d.no]) {
        delete planQ.sets['DR-' + d.no];
        clearedAny = true;
      }
    });
    if (clearedAny) store.set(PLANQ_KEY, planQ);
  }
}

function planOnCheckpointFinish(curExam, r, curWeakFromExam) {
  if (!planCfg || !curExam?.pack?.plan) return;
  if (curExam.pack.planPhase === 'learn') { planOnLearnDrillFinish(curExam); return; }
  const dayNo = Number(curExam.pack.planDay) || 1;
  const weakGroups = new Set();
  if (curExam.pack.kind === 'FULL') {
    ['TWK', 'TIU', 'TKP'].forEach(c => {
      const item = r.sum[c];
      if (!item) return;
      const scaledPg = PASSING[c] * (item.max / (FULL_MIX[c] * 5));
      if (item.score < scaledPg || (item.score / item.max) < 0.78) weakGroups.add(c);
    });
  } else if (curExam.pack.mode === 'SKB' && r.max && (r.total / r.max) < 0.8) {
    weakGroups.add('SKB');
  }
  const weakSubs = new Set();
  curWeakFromExam.forEach(w => {
    weakGroups.add(w.t.group);
    (w.subs || []).forEach(s => weakSubs.add(s));
  });
  // Untuk bab Pola TIU, dahulukan bukti langsung dari soal bab tersebut.
  const testedPatterns = new Set(curExam.qs.filter(q => q.tiuPatternTryout).map(q => q.materiId));
  const weakIds = curWeakFromExam.map(w => w.t.id).sort((a, b) => Number(testedPatterns.has(b)) - Number(testedPatterns.has(a)));
  const dkIds = curWeakFromExam.filter(w => (w.dkCount || 0) > 0).map(w => w.t.id);
  const dkCountTotal = Array.isArray(curExam.dontKnow) ? curExam.dontKnow.filter(Boolean).length : 0;
  const testedTopics = new Map();
  curExam.qs.forEach((q, i) => {
    const t = materiForQuestionBest(q, curExam.pack?.skbBucket || curExam.pack?.group || '');
    if (!t) return;
    const evidence = testedTopics.get(t.id) || { topic: t, total: 0, clean: 0 };
    evidence.total++;
    if (!curExam.dontKnow?.[i] && !curExam.doubts?.[i] && q.scores[curExam.answers[i]] === 5
      && !isSlowSkdQuestion(q, curExam.spent[i])) evidence.clean++;
    testedTopics.set(t.id, evidence);
  });
  const curWeakSet = new Set(weakIds);
  const curMastered = [...testedTopics.values()].filter(({ topic, total, clean }) =>
    !curWeakSet.has(topic.id) && (!['TWK', 'TIU'].includes(topic.group) || (clean >= 2 && clean === total))
  ).map(({ topic }) => topic.id);
  const curMasteredSet = new Set(curMastered);
  // Jika topik teruji bersih saat retest, bersihkan juga sisa tanda lemah lamanya di weakMateri
  if (curMastered.length) {
    let wDel = false;
    curMastered.forEach(id => {
      if (weakMateri[id]) { delete weakMateri[id]; window.Auth?.tombstone?.('weak', id); wDel = true; }
    });
    if (wDel) store.set(WEAK_MATERI_KEY, weakMateri);
  }

  const cps = planComputeCheckpoints(planCfg);
  const cpIdx = cps.indexOf(dayNo);
  const prevCpNo = cpIdx > 0 ? cps[cpIdx - 1] : 0;
  const prevCpSnap = prevCpNo ? planCfg.phases?.[prevCpNo] : null;
  const sameDaySnap = planCfg.phases?.[dayNo] || null;
  const sectionScores = { ...sameDaySnap?.sectionScores };
  for (const [group, part] of Object.entries(r.sum)) {
    if (part.max > 0) sectionScores[group === 'ALL' ? 'SKB' : group] = { score: part.score, max: part.max };
  }
  // Bawa sisa kelemahan dari fase sebelumnya HANYA jika belum lulus di checkpoint ini
  const carryDk = (prevCpSnap?.dkIds || []).filter(id => !curMasteredSet.has(id) && weakMateri[id]);
  const carryWeak = (prevCpSnap?.weakIds || []).filter(id => !curMasteredSet.has(id) && weakMateri[id]);
  const prevDkOnDay = (sameDaySnap?.dkIds || []).filter(id => !curMasteredSet.has(id));
  const prevWeakOnDay = (sameDaySnap?.weakIds || []).filter(id => !curMasteredSet.has(id));

  const pct = r.max ? Math.round((r.total / r.max) * 100) : 0;
  const mergedDkIds = [...new Set([...dkIds, ...prevDkOnDay, ...carryDk])];
  const mergedIds = [...new Set([...mergedDkIds, ...weakIds, ...prevWeakOnDay, ...carryWeak])];
  const mergedSet = new Set(mergedIds);
  const mergedMasteredIds = [...new Set([...(prevCpSnap?.masteredIds || []), ...(sameDaySnap?.masteredIds || []), ...curMastered])].filter(id => !mergedSet.has(id));
  const mergedSubs = [...new Set([...(sameDaySnap?.weakSubs || []), ...weakSubs])].slice(0, 8);
  const mergedGroups = [...new Set([...(sameDaySnap?.weakGroups || []), ...weakGroups])];
  const mergedDkTotal = (sameDaySnap?.dkTotal || 0) + dkCountTotal;

  const parts = { ...(sameDaySnap?.parts || {}) };
  const roleKey = curExam.pack.planRole || curExam.pack.mode || 'UTAMA';
  parts[roleKey] = {
    pct, dkTotal: dkCountTotal,
    weakTitles: curWeakFromExam.slice(0, 2).map(w => `${w.t.group} (${w.t.title})`)
  };
  const allWeakTitles = [...new Set([
    ...curWeakFromExam.map(w => `${w.t.group} (${w.t.title})`),
    ...mergedIds.map(id => MATERI.find(m => m.id === id)).filter(Boolean).map(t => `${t.group} (${t.title})`)
  ])];
  const summary = allWeakTitles.length
    ? (mergedDkTotal
      ? `Fokus Tidak Tau (${mergedDkTotal} soal) & kelemahan: ${allWeakTitles.slice(0, 4).join(', ')}`
      : `Kelemahan terdeteksi: ${allWeakTitles.slice(0, 4).join(', ')}`)
    : `Skor ${pct}% — lanjutkan penguatan dan ulasan berkala.`;
  planCfg.phases = planCfg.phases || {};
  const patternEvidence = { ...(sameDaySnap?.patternEvidence || {}) };
  if (curExam.pack.mode === 'SKD') {
    const current = {}; skdTryoutSkillScores(curExam, current); Object.assign(patternEvidence, current);
  }
  planCfg.phases[dayNo] = { at: Date.now(), pct, patternEvidence, weakGroups: mergedGroups, weakIds: mergedIds, dkIds: mergedDkIds, dkTotal: mergedDkTotal, masteredIds: mergedMasteredIds, weakSubs: mergedSubs, parts, sectionScores, summary };
  store.set(PLAN_KEY, planCfg);

  // Hapus cache soal drill fase setelah checkpoint agar digenerate ulang mengikuti kelemahan terbaru
  if (planQ && planQ.at === planCfg.at && planQ.sets) {
    const days = planBuild(planCfg);
    days.filter(d => d.kind === 'learn' && d.phaseCheckpoint === dayNo && !results[d.drillKey] && !planCfg.focusDays?.[d.no]?.length).forEach(d => {
      delete planQ.sets['DR-' + d.no];
    });
    store.set(PLANQ_KEY, planQ);
  }
}

function planTouchDay(dayNo, meta = {}) {
  if (!planCfg || !(dayNo >= 1)) return;
  const days = planBuild(planCfg), day = days[dayNo - 1];
  if (!day) return;
  if (meta.lockFocus && day.focusGroup && !planCfg.focusDays?.[dayNo]?.length) {
    (planCfg.focusDays ||= {})[dayNo] = day.topics.map(t => t.id);
    (planCfg.focusDetails ||= {})[dayNo] = { recallIds: day.recallIds, patternIds: day.patternIds,
      regressionIds: day.regressionIds, sectionScore: day.sectionScore };
  }
  planCfg.lastDay = {
    no: day.no,
    label: day.label,
    at: Date.now(),
    topicId: meta.topicId || (day.topics?.[0]?.id || '')
  };
  planCfg.updated = Date.now();
  store.set(PLAN_KEY, planCfg);
}
function planLastContext() {
  const cfg = planCfg;
  if (!cfg) return null;
  const days = planBuild(cfg);
  if (!days.length) return null;
  const progs = days.map(planDayProg);
  const nowIdx = progs.findIndex(p => !p.full);
  const allDone = nowIdx === -1;
  let latestNo = 0, latestAt = 0;
  const bump = (no, at) => { if (no >= 1 && no <= days.length && at >= latestAt) { latestAt = at; latestNo = no; } };
  if (cfg.lastDay?.no) bump(cfg.lastDay.no, cfg.lastDay.at || 1);
  days.forEach(d => {
    Object.entries(cfg.reviewed || {}).forEach(([k, ts]) => {
      if (k.startsWith(d.no + ':')) bump(d.no, Number(ts) || 1);
    });
    if (d.packKey && results[d.packKey]?.last?.date) bump(d.no, results[d.packKey].last.date);
    if (d.drillKey && results[d.drillKey]?.last?.date) bump(d.no, results[d.drillKey].last.date);
    if (cfg.test === 'GABUNG') {
      const k1 = combinedKey(cfg, d.no, 'SKD'), k2 = combinedKey(cfg, d.no, 'SKB');
      if (results[k1]?.last?.date) bump(d.no, results[k1].last.date);
      if (results[k2]?.last?.date) bump(d.no, results[k2].last.date);
    }
    if (cfg.phases?.[d.no]?.at) bump(d.no, cfg.phases[d.no].at);
  });
  let targetDay = nowIdx >= 0 ? days[nowIdx] : days[days.length - 1];
  if (latestNo && !progs[latestNo - 1]?.full && days[latestNo - 1]?.ready !== false) {
    targetDay = days[latestNo - 1];
  }
  const targetProg = progs[targetDay.no - 1] || { pct: 0, full: false };
  const pctAll = allDone ? 100 : Math.min(99, Math.floor(progs.reduce((a, p) => a + p.pct, 0) / progs.length));
  const nDone = progs.filter(p => p.full).length;
  return {
    cfg, days, progs, allDone, pctAll, nDone, totalDays: days.length, targetDay, targetProg,
    hasActivity: latestAt > 0 || nDone > 0 || progs.some(p => p.pct > 0)
  };
}

/* ---------- Halaman Planning Adaptif ---------- */
function renderPlanning() {
  const cfg = planCfg;
  const days = cfg ? planBuild(cfg) : [];
  const progs = days.map(planDayProg);
  const nowIdx = progs.findIndex(p => !p.full), allDone = days.length > 0 && nowIdx === -1;
  const pctAll = allDone ? 100 : (progs.length ? Math.min(99, Math.floor(progs.reduce((a, p) => a + p.pct, 0) / progs.length)) : 0);
  const nDaysDone = progs.filter(p => p.full).length;

  const ended = activePlanEnded();
  const hasWeakAny = weakMateriList('ALL').length > 0 || reviewIssues('ALL').length > 0;
  const actions = `
    <div class="pl-actions">
      <button type="button" class="lx-btn lx-blue" onclick="App.planSetup()">${icon('sliders', 'h-4 w-4')} ${cfg ? 'Atur planning' : 'Buat planning'}</button>
      ${cfg || ended || hasWeakAny ? `<button type="button" class="lx-btn lx-ghost" onclick="App.planReset()">${icon('refresh', 'h-4 w-4')} Reset</button>` : ''}
    </div>`;

  let body = '';
  const actB = activeSkbBucket(), actCat = activeSkbCat(), actM = actB ? skbMeta(actB) : null, pref = targetPreference();
  if (!cfg || !days.length) {
    const endedBanner = ended
      ? `<div class="km-weak-home mb-4">
           <div class="text-xs font-extrabold uppercase tracking-wide text-amber-900">✓ Planning ${ended.days || ''} Hari Telah Diselesaikan</div>
           <p class="mt-1 text-xs text-slate-700">Materi yang masih lemah sudah ditandai kuning lembut di halaman Materi dan Beranda untuk dipelajari sebelum tes.</p>
           ${weakMateriList('ALL').length ? `<div class="mt-2.5 flex flex-wrap gap-2"><button type="button" class="btn btn-warning btn-sm font-extrabold" onclick="App.openKelemahanMateri()">📖 Lihat Kelemahan (${weakMateriList('ALL').length})</button><button type="button" class="btn btn-outline btn-sm" onclick="App.goWeakMateri()">Buka Kartu Materi Kuning</button></div>` : ''}
         </div>`
      : '';
    body = `
    ${endedBanner}
    <div class="pl-empty ui-pl-empty">
      <span class="ui-topic-icon">${icon('calendar', 'h-6 w-6')}</span>
      <h2>Belum ada jadwal</h2>
      <p>Mulai dengan tes awal. Jadwal materi dan latihan mengikuti hasilmu.</p>
      ${actB ? `<small>${esc(pref.role || actM.name)}</small>` : ''}
    </div>${actions}`;
  } else {
    const label = cfg.test === 'SKB' ? `SKB ${esc(planCatName(cfg.cat))}` : cfg.test === 'GABUNG' ? `SKD + SKB ${esc(skbMeta('SKB_' + cfg.cat).short)}` : 'SKD Lengkap';
    const mismatchBanner = actCat && cfg.test !== 'SKD' && cfg.cat !== actCat
      ? `<div class="km-weak-home mb-3 flex flex-wrap items-center justify-between gap-2">
           <div class="min-w-0 flex-1 text-xs">
             <b>⚠ Planning belum sinkron dengan Profil:</b> Profil aktifmu adalah <b>${esc(actM.short)}</b>, sedangkan planning ini memakai bidang <b>${esc(skbMeta('SKB_' + cfg.cat).short)}</b>.
           </div>
           <button type="button" class="btn btn-warning btn-xs font-extrabold shrink-0" onclick="App.planSyncToProfile()">Alihkan ke ${esc(actM.short)}</button>
         </div>`
      : '';
    const cur = allDone ? days.length : nowIdx + 1;
    const cpDoneList = days.filter(d => d.kind !== 'learn' && cfg.phases?.[d.no]).sort((a, b) => b.no - a.no);
    const latestCp = cpDoneList[0] ? cfg.phases[cpDoneList[0].no] : null;
    const scopeWeak = weakMateriList(cfg.test === 'SKB' ? 'SKB_' + cfg.cat : cfg.test === 'SKD' ? 'SKD' : 'ALL').filter(w => (w.at || 0) >= (cfg.at || 0));
    const curDayObj = days[nowIdx];
    const partialGabung = !allDone && cfg.test === 'GABUNG' && curDayObj && curDayObj.kind !== 'learn' && progs[nowIdx]?.done > 0 && !progs[nowIdx]?.full;

    const weakCard = partialGabung
      ? `<div class="pl-phase-card warn">
           <div class="flex flex-wrap items-center justify-between gap-2">
             <div class="text-xs font-extrabold uppercase tracking-wide">⏳ Tes Hari ${curDayObj.no} Baru Selesai Sebagian (1 dari 2)</div>
             <button type="button" class="btn btn-primary btn-xs font-extrabold" onclick="App.planDay(${curDayObj.no})">Lanjutkan Tes Hari ${curDayObj.no}</button>
           </div>
           <p class="mt-1 text-xs leading-relaxed">Selesaikan tes pasangannya (SKD &amp; SKB) di Hari ${curDayObj.no} agar pemetaan fase berikutnya tersusun lengkap dan seimbang.</p>
         </div>`
      : latestCp
        ? `<div class="pl-phase-card ${scopeWeak.length || (latestCp.weakIds || []).length ? 'warn' : ''}">
           <div class="flex flex-wrap items-center justify-between gap-2">
             <div class="text-xs font-extrabold uppercase tracking-wide">Ringkasan checkpoint Hari ${cpDoneList[0].no}</div>
             ${scopeWeak.length ? `<button type="button" class="btn btn-warning btn-xs font-extrabold" onclick="App.openKelemahanMateri()">📖 Lihat Kelemahan (${scopeWeak.length})</button>` : ''}
           </div>
           <p class="mt-1 text-xs leading-relaxed">${esc(latestCp.summary || '')}</p>
           ${(latestCp.weakIds?.length || latestCp.masteredIds?.length) ? `<p class="mt-1 text-[0.7rem] font-semibold opacity-80">Saat checkpoint: ${(latestCp.weakIds || []).length} topik prioritas · ${(latestCp.masteredIds || []).length} topik untuk pengingat</p>` : ''}
           ${latestCp.weakSubs?.length ? `<div class="mt-1.5 flex flex-wrap gap-1">${latestCp.weakSubs.slice(0, 4).map(s => `<span class="materi-weak-badge">${esc(s)}</span>`).join('')}</div>` : ''}
         </div>`
        : `<div class="pl-phase-card">
           <div class="text-xs font-extrabold uppercase tracking-wide text-sky-900">📌 Langkah 1: Tes Pemetaan Kelemahan</div>
           <p class="mt-1 text-xs leading-relaxed text-slate-600">Mulai dari <b>Hari 1</b> terlebih dahulu agar sistem mengetahui persis materi SKD/SKB mana yang masih lemah dan otomatis menyusun jadwal Hari 2–${days.length - 1}. <b>Jika belum tahu jawabannya, gunakan tombol merah Tidak Tau</b> — jangan asal menebak.</p>
         </div>`;

    const finalDay = days[days.length - 1];
    const finalProg = progs[days.length - 1];
    const finalDone = finalDay && finalDay.kind === 'final' && finalProg?.full;
    const finalWeak = scopeWeak.slice(0, 6);
    const finalBox = finalDone
      ? `<div id="plan-final-box" class="pl-final-box ${finalWeak.length ? '' : 'ok'}">
           <div class="text-sm font-extrabold">${finalWeak.length ? `Tryout final selesai. ${scopeWeak.length} materi perlu penguatan.` : 'Tryout final selesai'}</div>
           <p class="mt-1 text-xs leading-relaxed opacity-85">${finalWeak.length
        ? 'Jika masih ada waktu menjelang tes, tambah durasi planning agar sistem menyusun siklus perbaikan baru. Jika sudah mendekati tenggat waktu, akhiri planning — semua kelemahanmu sudah ditandai kuning di Materi & Beranda.'
        : 'Anda bisa menambah hari penguatan akhir atau menyelesaikan planning sekarang.'}</p>
           ${finalWeak.length ? `<div class="mt-2 flex flex-wrap gap-1.5">${finalWeak.map(w => `<button type="button" class="materi-weak-badge cursor-pointer" onclick="App.rangkuman('${esc(w.id)}')">⚠ ${esc(w.title)}${w.pct != null ? ` (${w.pct}%)` : ''}</button>`).join('')}</div>` : ''}
           <div class="mt-3 flex flex-wrap gap-2">
             ${cfg.days + 3 <= PLAN_MAX ? '<button type="button" class="btn btn-primary btn-sm" onclick="App.planExtend(3)">➕ Tambah +3 Hari</button>' : ''}
             ${cfg.days + 5 <= PLAN_MAX ? '<button type="button" class="btn btn-primary btn-sm" onclick="App.planExtend(5)">➕ Tambah +5 Hari</button>' : ''}
             ${cfg.days + 7 <= PLAN_MAX ? '<button type="button" class="btn btn-outline btn-sm" onclick="App.planExtend(7)">+7 Hari</button>' : ''}
             <button type="button" class="btn btn-warning btn-sm font-extrabold" onclick="App.planFinishWeakness()">✓ Sudahi Planning &amp; Simpan Kelemahan</button>
           </div>
         </div>`
      : '';

    const dayLabels = { diagnostic: 'Tes awal', retest: 'Tes ulang', learn: 'Belajar', final: 'Tryout final' };
    const nodes = days.map((d, i) => {
      const p = progs[i];
      const active = i === nowIdx;
      const state = p.full ? 'Selesai' : p.pct ? `${p.pct}%` : active ? 'Hari ini' : '';
      return `<li><button type="button" class="ui-plan-day${active ? ' is-current' : ''}" onclick="App.planDay(${d.no})" ${active ? 'aria-current="step"' : ''}>
        <span class="ui-topic-icon">${p.full ? icon('tick', 'h-5 w-5') : d.no}</span>
        <span class="ui-row-body"><b>Hari ${d.no}</b><span>${d.focusGroup ? 'Fokus ' + esc(d.focusGroup) : dayLabels[d.kind]}</span></span>
        <span class="ui-row-count">${state}</span>
        <span class="ui-row-next" aria-hidden="true">›</span>
      </button></li>`;
    }).join('');

    body = `
    ${mismatchBanner}
    ${renderExamResumeCard(s => !!s.pack.plan)}
    <div class="lx-hero">
      <div class="flex items-center justify-between gap-2">
        <span class="badge border-0 bg-white/20 font-bold text-white">${label}</span>
        <span class="text-xs font-bold text-white/90">Hari ${cur} dari ${days.length}</span>
      </div>
      <h2 class="mt-2 text-xl font-extrabold leading-snug">Planning ${days.length} Hari</h2>
      <div class="mt-3 flex items-center gap-3">
        <div class="lx-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pctAll}"><div class="lx-fill" style="width:${pctAll}%"></div></div>
        <span class="shrink-0 text-xs font-bold text-white">${pctAll}%</span>
      </div>
      <p class="mt-1.5 text-[0.7rem] font-semibold text-white/85">${nDaysDone} dari ${days.length} hari tuntas</p>
      ${allDone ? '' : `<button type="button" class="lx-btn lx-green mt-3" onclick="App.planDay(${cur})">${icon('play', 'h-5 w-5')} ${progs[nowIdx].pct ? 'Lanjutkan' : 'Mulai'} Hari ${cur}</button>`}
    </div>
    ${finalBox}
    ${cfg.test !== 'SKB' ? '<p class="pf-caption">Jadwal yang belum dimulai menyesuaikan hasil Tryout SKD lengkap maupun khusus TWK, TIU, dan TKP. Topik yang melemah kembali diprioritaskan; penguasaan tetap disegarkan dengan pengulangan ringan.</p>' : ''}
    ${weakCard}
    ${actions}
    <ol class="ui-plan-days" aria-label="Jadwal belajar">${nodes}</ol>`;
  }

  shell('planning', `
    <div class="ui-planning">
      ${dailyFocusHTML({ standalone: true })}
      ${body}
      ${measureCardHTML()}
      ${planCfg?.test !== 'SKB' ? skdBlindTest.card() : ''}
      ${skillReviewCardHTML()}
      <div class="progress-context-actions">${dailyReportButton()}
        <button type="button" class="btn btn-outline btn-sm" onclick="App.openQuestionReports()">Laporan soal (${questionReports().length})</button>
      </div>
      ${planCfg?.cat === 'AUDITOR' && planCfg.test !== 'SKD' ? `<section class="card bg-base-100 border border-base-300 p-4 mt-3">
        <h2 class="font-extrabold">SKB Tambahan BPKP</h2>
        <p class="text-sm mt-1">Jadwalkan sesi psikotes dan wawancara terpisah dari latihan CAT.</p>
        <div class="flex flex-wrap gap-2 mt-2">
          <a href="#/materi/aud-bpkp-psikotes-v72" class="btn btn-outline btn-sm">Psikotes · 40%</a>
          <a href="#/materi/aud-bpkp-wawancara-psikotes-v62" class="btn btn-outline btn-sm">Wawancara · 10%</a>
        </div>
      </section>` : ''}
    </div>
  `);
  if (pendingPlanDay) {
    const act = pendingPlanDay;
    pendingPlanDay = 0;
    if (act === 'setup') planApi.planSetup();
    else if (act === 'final') setTimeout(() => document.getElementById('plan-final-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40);
    else if (typeof act === 'number') planDayOpen(act);
  }
}

const isPlanDiagnosticPack = p => Boolean(p && p.plan && (p.planPhase === 'diagnostic' || p.planPhase === 'retest'));
function planDiagRuleHTML(variant = 'setup', isDk = false) {
  if (variant === 'exam') {
    if (isDk) {
      return `<div class="pl-diag-rule exam dk-on" role="status"><div class="pl-diag-rule-h">🔴 Ditandai TIDAK TAU</div><p>Soal ini otomatis diprioritaskan paling banyak ke jadwal materi &amp; latihan Anda. Ketuk opsi A–E atau <b>Hapus</b> bila ingin mengubah.</p></div>`;
    }
    return `<div class="pl-diag-rule exam" role="note"><div class="pl-diag-rule-h">🧭 Aturan Pemetaan Planning</div><p>Jika belum tahu jawabannya, tekan tombol merah <b>Tidak Tau</b> (jangan asal menebak). Tombol Ragu diganti agar pemetaan SKD/SKB akurat.</p></div>`;
  }
  if (variant === 'setup') {
    return `<div class="pl-diag-rule" role="note" aria-label="Aturan Tes Pemetaan Planning">
      <div class="pl-diag-rule-h">🧭 Aturan Penting Tes Pemetaan (Hari 1 &amp; Test Ulang)</div>
      <p><b>Jika tidak tahu jawabannya, gunakan tombol merah <span class="underline">Tidak Tau</span> (jangan asal tebak).</b></p>
      <p class="mt-1">Khusus Tes Planning, tombol <i>Ragu</i> diganti menjadi tombol merah <b>Tidak Tau</b>. Topik yang Anda tandai Tidak Tau / salah akan mendapat <b>porsi materi &amp; soal terbanyak</b>, sedangkan materi yang sudah dikuasai tetap ada sebagai <b>pengingat (Recall)</b> namun porsinya jauh lebih sedikit.</p>
      <p class="mt-1 opacity-85"><i>Catatan:</i> Khusus <b>Try Out Final &amp; ujian CAT BKN asli</b>, tombol Ragu tetap aktif &amp; tetap jawab semua soal.</p>
    </div>`;
  }
  return `<div class="pl-diag-rule compact" role="note"><div class="pl-diag-rule-h">🔴 Khusus Tes Planning · Gunakan Tombol Tidak Tau</div><p><b>Tidak tahu jawabannya? Tekan tombol merah Tidak Tau (jangan asal tebak).</b> Topik Tidak Tau jadi prioritas belajar terbanyak, sedangkan materi yang sudah dikuasai tetap muncul secukupnya sebagai <b>Recall</b>.</p></div>`;
}

/* ---------- Lembar "Atur planning" ---------- */
function planPaintSetup() {
  const d = planDlg('dlg-plan'), dr = planDraft, cats = planFieldOptions(dr.test);
  const box = d.querySelector('.modal-box'), keep = box ? box.scrollTop : 0;
  const actB = activeSkbBucket(), actM = actB ? skbMeta(actB) : null, pref = targetPreference();
  const okSave = dr.test === 'SKD' || cats.includes(dr.cat);
  const minD = PLAN_MIN, maxD = PLAN_INIT_MAX;
  dr.days = Math.max(minD, Math.min(dr.days, maxD));
  const cps = planComputeCheckpoints({ days: dr.days, baseDays: dr.days, extensions: [] });
  const prevItems = [];
  for (let i = 0; i < cps.length; i++) {
    const c = cps[i];
    if (c === 1) prevItems.push(`<li><b>Hari 1:</b> Tes Pemetaan Kelemahan Awal (${esc(dr.test)})</li>`);
    else {
      const prevCp = cps[i - 1];
      if (c - prevCp > 1) prevItems.push(`<li><b>Hari ${prevCp + 1}${c - 1 > prevCp + 1 ? '–' + (c - 1) : ''}:</b> Materi &amp; soal terarah sesuai kelemahan Hari ${prevCp}</li>`);
      prevItems.push(`<li><b>Hari ${c}:</b> ${c === dr.days ? 'Try Out Final + Tambah waktu / Sudahi' : 'Test Ulang (Evaluasi progres &amp; sisa kelemahan)'}</li>`);
    }
  }
  const opt = (on, act, txt, sub) => `<button type="button" class="pl-opt ${on ? 'on' : ''}" aria-pressed="${on}" onclick="${act}">${txt}${sub ? `<span class="block text-[0.68rem] font-semibold opacity-75">${sub}</span>` : ''}</button>`;
  const skbSub = actM ? `Khusus ${esc(actM.short)}` : 'Satu bidang formasi';
  const gabSub = actM ? `5–30 hari · SKD + ${esc(actM.short)} terarah` : '5–30 hari · tes awal, materi & evaluasi berkala';
  const skbPickerBlock = actB
    ? `<div class="study-card-header mt-2 rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 px-3 py-2.5 text-xs">
         <div class="study-card-copy">
           <div class="font-extrabold text-indigo-900">🎯 ${esc(pref.role || actM.name)}</div>
           <div class="text-[0.7rem] text-slate-600">Bidang SKB mengikuti Formasi Profil (${esc(actM.short)})</div>
         </div>
         <a href="#/profil" onclick="$('#dlg-plan').close()" class="btn btn-xs btn-outline rounded-xl font-bold shrink-0">Ubah di Profil</a>
       </div>`
    : `<div class="pl-chips">${cats.length
      ? cats.map(c => `<button type="button" class="pl-chip ${dr.cat === c ? 'on' : ''}" aria-pressed="${dr.cat === c}" onclick="App.planSetCat('${esc(c)}')">${esc(planCatName(c))}</button>`).join('')
      : '<span class="text-sm text-slate-500">Belum ada materi SKB.</span>'}</div>`;
  d.innerHTML = `
  <div class="modal-box max-w-md">
    <div class="flex items-start justify-between gap-3">
      <div><h3 class="text-xl font-extrabold text-neutral">Atur planning</h3>
      <p class="mt-0.5 text-sm text-base-content/70">Susun jadwal belajar adaptif sesuai target formasi Anda (5–30 hari).</p></div>
      <button class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-plan').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>

    <div class="pl-label mt-4">Tes yang dipelajari</div>
    <div class="pl-seg">${opt(dr.test === 'SKD', "App.planSetTest('SKD')", 'SKD', 'TWK · TIU · TKP')}${opt(dr.test === 'SKB', "App.planSetTest('SKB')", 'SKB', skbSub)}</div>
    <div class="mt-2">${opt(dr.test === 'GABUNG', "App.planSetTest('GABUNG')", 'SKD + SKB Terpadu', gabSub)}</div>

    ${dr.test !== 'SKD' ? `
    <div class="pl-label mt-4">Bidang SKB</div>
    ${skbPickerBlock}` : ''}

    <div class="pl-label mt-4">Total hari (${minD}–${maxD} hari)</div>
    <div class="pl-step">
      <button type="button" onclick="App.planStep(-1)" aria-label="Kurangi hari" ${dr.days <= minD ? 'disabled' : ''}>−</button>
      <input type="number" inputmode="numeric" min="${minD}" max="${maxD}" value="${dr.days}" aria-label="Jumlah hari belajar" onchange="App.planSetDays(this.value)">
      <button type="button" onclick="App.planStep(1)" aria-label="Tambah hari" ${dr.days >= maxD ? 'disabled' : ''}>+</button>
    </div>
    <div class="pl-chips mt-3 justify-center">${[5, 7, 10, 14, 21, 30].map(n => `<button type="button" class="pl-chip ${dr.days === n ? 'on' : ''}" onclick="App.planSetDays(${n})">${n} hari</button>`).join('')}</div>

    <div class="pl-prev"><div class="pl-label" style="margin-bottom:.4rem">Pola siklus ${dr.days} hari</div>
      <ul class="space-y-1.5 text-xs text-slate-700">${prevItems.join('')}</ul>
    </div>
    ${planDiagRuleHTML('setup')}

    <div class="modal-action act-stack">
      <button class="btn btn-ghost" onclick="$('#dlg-plan').close()">Batal</button>
      <button class="btn btn-primary" ${okSave ? '' : 'disabled'} onclick="App.planSave()">${planCfg ? 'Simpan planning' : 'Buat planning'}</button>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  const nb = d.querySelector('.modal-box'); if (nb) nb.scrollTop = keep;
  if (!d.open) d.showModal();
}

/* ---------- Lembar detail satu hari ---------- */
function planPackRow(key, title, sub, rec, tag, daily = false) {
  const act = activeExamSummary(s => s.pack.key === key);
  const st = act
    ? `⏳ Progres tersimpan: ${act.handled}/${act.total} soal${act.dk ? ` · ${act.dk} Tidak Tau` : ''}`
    : rec ? `Skor terakhir ${rec.last.score}/${rec.last.max} · terbaik ${rec.best.score}` : 'Belum dikerjakan';
  return `
    <div class="${daily ? 'pl-daily-drill' + (rec ? ' is-done' : '') : 'pl-row ' + (act ? 'materi-card-weak' : rec ? 'ok' : '')}">
      <div class="min-w-0 flex-1">
        <span class="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-extrabold text-amber-900">${tag}</span>
        <div class="pl-row-t mt-1">${esc(title)}</div>
        <div class="pl-row-s">${esc(sub)}</div>
        <div class="pl-row-s" style="color:${act ? '#b45309' : rec ? '#15803d' : '#64748b'}">${esc(st)}</div>
      </div>
      ${act
      ? `<button type="button" class="${daily ? 'pl-activity' : 'pl-go'}" onclick="$('#dlg-plan-day')?.close(); App.resumeExamDraft('${esc(key)}')">${icon('play', 'h-4 w-4')} Lanjut</button>`
      : `<button type="button" class="${daily ? 'pl-activity' + (rec ? ' is-done' : '') : 'pl-go'}" onclick="App.planPack('${esc(key)}')">${daily && rec ? icon('tick', 'h-4 w-4') : ''} ${rec ? 'Ulangi' : 'Mulai'}</button>`}
    </div>`;
}
function planLessonLabel(t, reviewed = false) {
  const prog = lessonProgress(t);
  if (reviewed || (prog.total > 0 && prog.done === prog.total)) return 'Ulangi materi';
  if (!hasLessonBook(t)) return prog.done || prog.cur ? 'Lanjut materi' : 'Belajar materi';
  return lessonDone(t)[0] ? 'Lanjut ke latihan' : 'Baca Pendalaman';
}
function planActivityButton(label, done, glyph, action, hint = '') {
  return `<button type="button" class="pl-activity${done ? ' is-done' : ''}" onclick="${action}">
    ${icon(done ? 'tick' : glyph, 'pl-activity-icon')}
    <span class="pl-activity-body"><b>${esc(label)}</b><small>${done ? 'Selesai' : 'Belum selesai'}${hint ? ' · ' + esc(hint) : ''}</small></span>
    ${icon('arrowR', 'pl-activity-arrow')}
  </button>`;
}
function lessonRecordPlanning(L) {
  if (!planCfg || L.planning?.at !== planCfg.at || L.planning.companionFor) return;
  // Membuka atau hanya membaca Pendalaman tidak menyelesaikan latihan topik.
  const prog = lessonProgress(L.t);
  if (L.steps?.[L.i]?.kind === 'pendalaman' && prog.total > 1) return;
  if (!L.planning.revisit && (!prog.total || prog.done !== prog.total)) return;
  const day = L.planning.day;
  if (!planBuild(planCfg)[day - 1]?.topics?.some(t => t.id === L.t.id)) return;
  (planCfg.reviewed ||= {})[day + ':' + L.t.id] = Date.now();
  planTouchDay(day, { topicId: L.t.id });
}
function planDisplayCount(key, fallback) {
  const draft = activeExamSummary(s => s.pack.key === key);
  const last = results[key]?.last || results[key]?.best;
  return draft?.total || (last?.max > 0 ? last.max / 5 : fallback);
}
function planDayOpen(no, expandedId = '') {
  if (!planCfg) return;
  const days = planBuild(planCfg), day = days[no - 1];
  if (!day) return;
  if (day.kind !== 'learn' || day.ready !== false) planTouchDay(no);
  const p = planDayProg(day);
  const d = planDlg('dlg-plan-day');
  const expanded = new Set(expandedId ? [expandedId] : []);
  if (d.open && d.dataset.day === String(no)) {
    d.querySelectorAll('.pl-topic[open]').forEach(el => expanded.add(el.dataset.topic));
  }
  let rows = '', cta = '', note = '';
  if (day.kind !== 'learn') {
    const desc = day.kind === 'diagnostic'
      ? 'Tes awal memilih pola yang beragam dari seluruh kompetensi. Pola yang belum teruji bukan berarti dikuasai atau lemah; pola tersebut dirotasi pada evaluasi berikutnya. Jadwal belajar mengikuti hasil Anda.'
      : day.kind === 'final'
        ? 'Try Out Final untuk menguji seluruh hasil perbaikan Anda serta menentukan opsi tambah waktu atau selesai.'
        : `Evaluasi ulang setelah belajar Hari ${day.phaseFrom}–${day.phaseTo}. Jika masih ada materi lemah, fase berikutnya fokus ke sisa kelemahan itu.`;
    const tested = new Set();
    if (planCfg.test !== 'SKB') {
      for (const snap of Object.values(planCfg.phases || {})) for (const rows of Object.values(snap.patternEvidence || {})) for (const [id] of rows) tested.add(id);
      for (const run of skdCoverageRuns().filter(r => r.date >= planCfg.at)) for (const rows of Object.values(run.patternResults || {})) for (const [id] of rows) tested.add(id);
    }
    const coverage = planCfg.test !== 'SKB' ? `<p class="mt-2 text-xs">Pola SKD terukur sejak awal Planning: <b>${tested.size}/${skdPatterns.entries.length}</b> · Belum terukur bukan berarti dikuasai.</p>` : '';
    note = `<p class="mt-2 text-xs leading-relaxed text-slate-600">${desc}</p>${coverage}${day.kind === 'diagnostic' || day.kind === 'retest' ? planDiagRuleHTML('day') : ''}`;
    if (planCfg.test === 'GABUNG') {
      const skdK = combinedKey(planCfg, day.no, 'SKD'), skbK = combinedKey(planCfg, day.no, 'SKB');
      const hasSkb = planHasSkbBank(planCfg), short = hasSkb ? skbMeta('SKB_' + planCfg.cat).short : '';
      rows = planPackRow(skdK, day.kind === 'diagnostic' ? 'Tes Diagnostik SKD' : day.kind === 'final' ? 'Final Try Out SKD Lengkap' : 'Test Ulang SKD',
        `${planDisplayCount(skdK, day.kind === 'retest' ? PLAN_RETEST_N : PLAN_DIAG_N)} soal · TWK, TIU, TKP`, p.rec, 'SKD')
        + (hasSkb ? `<div class="mt-2"></div>` + planPackRow(skbK, day.kind === 'diagnostic' ? `Tes Diagnostik SKB ${short}` : day.kind === 'final' ? `Final SKB ${short}` : `Test Ulang SKB ${short}`,
          day.kind === 'final' && planCfg.cat === 'AUDITOR' ? '100 soal CAT teknis · 90 menit' : 'Mengukur penguasaan materi formasi', p.skbRec, 'SKB') : '');
      const activeKey = !p.rec ? skdK : (hasSkb && !p.skbRec ? skbK : skdK);
      const actSnap = activeExamSummary(s => s.pack.key === skdK || s.pack.key === skbK);
      cta = actSnap
        ? `<button class="btn btn-warning font-extrabold" onclick="$('#dlg-plan-day')?.close(); App.resumeExamDraft()">▶ Lanjutkan (${actSnap.handled}/${actSnap.total}) ${icon('arrowR', 'h-4 w-4')}</button>`
        : `<button class="btn btn-primary" onclick="App.planPack('${esc(activeKey)}')">${p.full ? 'Ulangi Tes' : 'Mulai Tes'} ${icon('arrowR', 'h-4 w-4')}</button>`;
    } else {
      const gName = planCfg.test === 'SKB' ? `SKB ${planCatName(planCfg.cat)}` : 'SKD';
      const skbField = 'SKB_' + planCfg.cat;
      const skbMax = planCfg.test === 'SKB' ? bankLen(skbField) : 0;
      const auditorFinal = day.kind === 'final' && skbField === 'SKB_AUDITOR';
      const cnt = planCfg.test === 'SKD'
        ? (planDisplayCount(day.packKey, day.kind === 'retest' ? PLAN_RETEST_N : PLAN_DIAG_N))
        : Math.min(day.kind === 'diagnostic' ? 30 : day.kind === 'retest' ? 45 : auditorFinal ? 100 : 50, skbMax || 50);
      rows = planPackRow(day.packKey, `${day.label} · ${gName}`, `${cnt} soal${auditorFinal ? ' CAT teknis · 90 menit' : ''}`, p.rec, day.kind === 'diagnostic' ? 'DIAGNOSTIK' : day.kind === 'final' ? 'FINAL TRY OUT' : 'TEST ULANG');
      const actSnap = activeExamSummary(s => s.pack.key === day.packKey);
      cta = actSnap
        ? `<button class="btn btn-warning font-extrabold" onclick="$('#dlg-plan-day')?.close(); App.resumeExamDraft()">▶ Lanjutkan (${actSnap.handled}/${actSnap.total}) ${icon('arrowR', 'h-4 w-4')}</button>`
        : `<button class="btn btn-primary" onclick="App.planPack('${esc(day.packKey)}')">${p.full ? 'Ulangi Tes' : 'Mulai Tes'} ${icon('arrowR', 'h-4 w-4')}</button>`;
    }
    const snap = planCfg.phases?.[day.no];
    const candidate = planCheckpointCandidate(planCfg, day.no);
    if (snap?.sourceRun) {
      const source = snap.sourceRun;
      rows = `<div class="pl-row ok"><div><div class="pl-row-t">Evaluasi dari Tryout SKD lengkap</div><div class="pl-row-s">${esc(source.packTitle || 'Tryout')} · ${source.score}/${source.max}</div></div></div>`;
      cta = `<button class="btn btn-primary" data-session-id="${escText(source.id)}" onclick="$('#dlg-plan-day').close(); App.openHistoryDetail(this.dataset.sessionId)">Lihat hasil Tryout</button>`;
    } else if (candidate) {
      rows += `<div class="mt-2 pl-row"><div class="min-w-0 flex-1"><div class="pl-row-t">Gunakan Tryout SKD lengkap</div><div class="pl-row-s">${esc(candidate.packTitle || 'Tryout')} · ${candidate.score}/${candidate.max}</div></div><button class="btn btn-outline btn-sm" onclick="App.planUseTryout(${day.no})">Gunakan hasil</button></div>`;
    }
    if (snap) {
      note += `<div class="mt-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900"><b>Hasil Pemetaan Hari ${day.no}:</b> ${esc(snap.summary)}</div>`;
    }
  } else if (!day.ready) {
    note = `<div class="mt-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900"><b>Menunggu Tes Hari ${day.phaseCheckpoint}:</b> Selesaikan dulu tes pemetaan/evaluasi di Hari ${day.phaseCheckpoint} agar materi dan soal Hari ${day.no} otomatis disusun sesuai kelemahanmu.</div>`;
    cta = `<button class="btn btn-primary" onclick="$('#dlg-plan-day').close(); App.planDay(${day.phaseCheckpoint})">Buka Tes Hari ${day.phaseCheckpoint} ${icon('arrowR', 'h-4 w-4')}</button>`;
  } else {
    const score = day.sectionScore || planCfg.phases?.[day.evidenceCheckpoint]?.sectionScores?.[day.focusGroup];
    note = score ? `<p class="mt-2 text-xs text-base-content/70">${score.at ? 'Hasil Tryout terbaru' : 'Hasil tes Hari ' + day.evidenceCheckpoint} · <b>${esc(day.focusGroup)} ${score.score}/${score.max}</b></p>`
      : !day.focusGroup && day.phaseSummary ? `<div class="mt-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900"><b>Evaluasi Hari ${day.phaseCheckpoint}</b> · ${esc(day.phaseSummary)}</div>` : '';
    if (day.evidenceCheckpoint !== day.phaseCheckpoint) note += `<p class="pl-row-s">Tes Hari ${day.phaseCheckpoint} belum tuntas. Jadwal ini memakai evaluasi dan Tryout terbaru yang tersedia.</p>`;
    const wMap = weakMateriMap();
    const recallSet = new Set(day.recallIds || []);
    const dkSet = new Set(day.dkIds || []);
    const snapWeakSet = new Set(day.weakIds || []);
    rows = day.topics.map(t => {
      const rev = planTopicReviewed(planCfg, day.no, t.id);
      const isRec = recallSet.has(t.id);
      const isDk = !isRec && dkSet.has(t.id);
      const wEnt = wMap.get(t.id);
      const isW = !isRec && ((wEnt && (wEnt.at || 0) >= (planCfg.at || 0)) || snapWeakSet.has(t.id));
      const isRegression = day.regressionIds.includes(t.id);
      const reviewPatterns = day.patternIds.map(id => skdPatterns.get(id)).filter(p => p && (RETIRED_SKD_TOPICS.get(p.topicId) || p.topicId) === t.id);
      const tagHtml = isRegression
        ? '<span class="materi-weak-badge">↻ Ulang ingat · Skor menurun</span>'
        : isRec
        ? '<span class="materi-recall-badge">🔄 Recall · Pengingat</span>'
        : isDk
          ? '<span class="materi-dk-badge">🔴 Fokus Tidak Tau</span>'
          : isW
            ? '<span class="materi-weak-badge">⚠ Kelemahan</span>'
            : '';
      const companion = ebookCompanionForTopic(t);
      const ebComp = companion && companion.id !== t.id ? companion : null;
      const ebProgress = ebComp ? lessonProgress(ebComp) : null;
      const ebDone = !!(ebProgress?.total && ebProgress.done === ebProgress.total);
      const hasRecall = isRec || isRegression || reviewPatterns.length > 0;
      const total = 1 + Number(!!ebComp);
      const completed = Number(rev) + Number(ebDone);
      const complete = completed === total;
      const action = `App.planStudyDay(${day.no}, '${esc(t.id)}')`;
      return `
      <details class="pl-topic${complete ? ' is-done' : ''}" data-topic="${escText(t.id)}"${expanded.has(t.id) ? ' open' : ''}>
        <summary class="pl-topic-toggle">
          <span class="pl-topic-state">${icon(complete ? 'tick' : 'book', 'pl-topic-icon')}</span>
          <span class="pl-topic-body">
            <span class="pl-topic-tags">
              <span class="inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-extrabold ${catStyle(t.group).badge}">${t.group === 'SKB' ? esc('SKB ' + (t.skbCategory || '')) : t.group}</span>
              ${t.theme ? `<span class="badge badge-sm">${esc(t.theme)}</span>` : ''}
              ${tagHtml}
            </span>
            <b class="pl-topic-title">${esc(t.title)}</b>
            <span class="pl-topic-status">${complete ? 'Semua aktivitas selesai' : completed + '/' + total + ' aktivitas selesai'}${rev && !complete ? ' · Materi utama selesai' : ''}</span>
          </span>
          <span class="pl-topic-chevron" aria-hidden="true">${icon('arrowR', 'pl-topic-chevron-icon')}</span>
        </summary>
        <div class="pl-topic-actions">
          ${reviewPatterns.length ? `<div class="pl-topic-patterns"><b>Ulang pola</b>${reviewPatterns.map(p => `<button type="button" class="pl-topic-recall canonical-day-pattern" onclick="App.planRecallTopic(${day.no}, '${esc(t.id)}', '${esc(p.id)}')"><span>${esc(skdStudy.syllabus[p.cat].find(([id]) => id === p.skill)?.[1])} › ${skdPatternGroupPath(p.id)}${esc(p.title)}</span>${icon('arrowR', 'h-4 w-4')}</button>`).join('')}</div>` : ''}
          ${planActivityButton(planLessonLabel(t, rev), rev, 'book', action, 'Materi & soal')}
          ${ebComp ? planActivityButton('Materi E-Book', ebDone, 'book', `App.planStudyDay(${day.no}, '${esc(t.id)}', true)`, 'Pelengkap opsional') : ''}
          ${hasRecall && !reviewPatterns.length ? `<button type="button" class="pl-topic-recall" onclick="App.planRecallTopic(${day.no}, '${esc(t.id)}', '${esc(reviewPatterns[0]?.id || '')}')">${icon('refresh', 'h-4 w-4')} Ulang ringkas ${icon('arrowR', 'h-4 w-4')}</button>` : ''}
          ${hasRecall || !hasLessonBook(t) ? `<button type="button" class="pl-topic-manual" onclick="App.planToggleDayTopic(${day.no}, '${esc(t.id)}')">${rev ? 'Batalkan tanda selesai' : 'Tandai selesai (belajar mandiri)'}</button>` : ''}
        </div>
      </details>`;
    }).join('') + `<div class="mt-2"></div>` + planPackRow(day.drillKey, planDrillTitle(day), day.focusGroup ? `Hingga ${PLAN_DRILL_N} soal dari materi di atas` : `Hingga ${PLAN_DRILL_N} soal kelemahan dan penguatan`, p.rec, 'LATIHAN SOAL', true);
    // Pada hari belajar, aksi sudah tersedia di masing-masing kartu.
  }
  d.dataset.day = String(no);
  d.innerHTML = `
  <div class="modal-box max-w-md">
    <div class="flex items-start justify-between gap-3">
      <div><h3 class="text-xl font-extrabold text-neutral">Hari ${day.no} · ${day.focusGroup ? 'Fokus ' + esc(day.focusGroup) : esc(day.label)}</h3>
      <p class="mt-0.5 text-sm text-base-content/70">${day.kind !== 'learn' ? 'Checkpoint Evaluasi' : day.ready ? `${day.topics.length} materi dan latihan terkait` : 'Menunggu hasil tes sebelumnya'}</p></div>
      <button class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-plan-day').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    ${note}
    <div class="mt-3 rounded-2xl ${p.full ? 'bg-green-50' : 'bg-slate-100'} p-3">
      <div class="mb-1.5 flex items-baseline justify-between gap-2 text-xs"><span class="font-semibold text-slate-600">${p.full ? 'Hari ini tuntas 🎉' : 'Tuntas hari ini'}</span><b class="text-sm text-slate-900">${p.pct}%</b></div>
      <div class="lx-track"><div class="lx-fill" style="width:${p.full ? 100 : Math.max(p.pct, 3)}%"></div></div>
    </div>
    <div class="mt-3">${rows}</div>
    <div class="modal-action act-stack">
      <button class="btn btn-ghost" onclick="$('#dlg-plan-day').close()">Tutup</button>
      ${cta}
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}

const planApi = {
  planSetup() {
    const c = planCfg, preferred = activeSkbCat();
    planDraft = c
      ? { test: c.test, cat: preferred && c.test !== 'SKD' ? preferred : c.cat, days: Math.min(PLAN_INIT_MAX, c.baseDays || c.days) }
      : { test: preferred ? 'GABUNG' : 'SKD', cat: preferred || '', days: preferred ? 14 : 7 };
    if (preferred && planFieldOptions(planDraft.test).includes(preferred)) planDraft.cat = preferred;
    planPaintSetup();
  },
  planSetTest(t) {
    if (!planDraft) return;
    planDraft.test = t;
    const cats = planFieldOptions(t);
    if (t !== 'SKD' && !cats.includes(planDraft.cat)) {
      const preferred = activeSkbCat();
      planDraft.cat = cats.includes(preferred) ? preferred : (cats[0] || '');
    }
    planPaintSetup();
  },
  planSetCat(c) { if (!planDraft || !planFieldOptions(planDraft.test).includes(c)) return; planDraft.cat = c; planPaintSetup(); },
  planSetDays(v) { if (!planDraft) return; const n = Math.round(Number(v)); planDraft.days = n >= 1 ? n : planDraft.days; planPaintSetup(); },
  planStep(k) { if (!planDraft) return; planDraft.days += k; planPaintSetup(); },
  planSyncToProfile() {
    const actCat = activeSkbCat(), actB = activeSkbBucket();
    if (!planCfg || !actCat || planCfg.test === 'SKD') return;
    const prevAt = planCfg.at || 0;
    const now = Date.now() <= prevAt ? prevAt + 1 : Date.now();
    planCfg.cat = actCat;
    planCfg.at = now;
    planCfg.phases = {};
    planCfg.reviewed = {};
    planCfg.focusDays = {};
    planCfg.focusDetails = {};
    planCfg.extensions = [];
    planCfg.days = planCfg.baseDays || planCfg.days;
    planCfg.lastDay = null;
    planCfg.updated = now;
    store.set(PLAN_KEY, planCfg);
    planQ = { at: now, sets: {} };
    store.set(PLANQ_KEY, planQ);
    clearExamDraftIf(d => d.pack?.plan);
    if (exam?.pack?.plan) exam = null;
    planEnded = { reset: true, at: now };
    store.set(PLAN_ENDED_KEY, planEnded);
    if (planCfg.test === 'GABUNG' && planHasSkbBank(planCfg)) reserveFinalSkb(planCfg);
    toast(`Planning dialihkan ke ${skbMeta(actB).short}. Mulai dari Tes Pemetaan Hari 1!`);
    if (isPlanningRoute()) renderPlanning(); else go('#/planning');
  },
  planSave() {
    if (!planDraft) return;
    const prevAt = planCfg?.at || 0;
    const now = Date.now() <= prevAt ? prevAt + 1 : Date.now();
    const c = planSanitize(Object.assign({}, planDraft, { baseDays: planDraft.days, at: now, updated: now, phases: {}, extensions: [], reviewed: {} }));
    if (!c || (c.test !== 'SKD' && !planFieldOptions(c.test).includes(c.cat))) return;
    c.days = Math.max(PLAN_MIN, Math.min(c.days, PLAN_INIT_MAX));
    c.baseDays = c.days;
    planCfg = c;
    store.set(PLAN_KEY, c);
    planQ = { at: c.at, sets: {} };
    store.set(PLANQ_KEY, planQ);
    clearExamDraftIf(d => d.pack?.plan);
    if (exam?.pack?.plan) exam = null;
    planEnded = { reset: true, at: c.at };
    store.set(PLAN_ENDED_KEY, planEnded);
    if (c.cat && !activeSkbBucket()) saveStudyTarget('SKB_' + c.cat);
    if (c.test === 'GABUNG' && planHasSkbBank(c)) reserveFinalSkb(c);
    const d = $('#dlg-plan'); if (d && d.open) d.close();
    toast(`Planning ${c.days} Hari dibuat. Mulai dari Tes Kelemahan Hari 1!`);
    if (isPlanningRoute()) renderPlanning(); else go('#/planning');
  },
  async planReset() {
    const hasWeak = weakMateriList('ALL').length > 0 || reviewIssues('ALL').length > 0;
    if (!planCfg && !activePlanEnded() && !hasWeak) { toast('Belum ada planning atau catatan kelemahan.'); return; }
    if (!await ask({ title: 'Reset planning & kelemahan?', text: 'Jadwal planning, catatan kelemahan aktif di Beranda/Materi, dan evaluasi sebelumnya akan direset ke awal (0 kelemahan). Materi selesai, bookmark & riwayat nilai tryout tetap tersimpan.', ok: 'Reset sekarang', danger: true })) return;
    planCfg = null; planQ = null; store.set(PLAN_KEY, { at: Date.now(), reset: true }); store.del(PLANQ_KEY);
    clearExamDraftIf(d => d.pack?.plan);
    if (exam?.pack?.plan) exam = null;
    clearWeaknessTracking();
    toast('Planning & catatan kelemahan direset ke 0.');
    if (isPlanningRoute()) renderPlanning(); else if (!exam) route(); else go('#/planning');
  },
  planDay: planDayOpen,
  planUseTryout(dayNo) {
    if (!planCfg || !planAdoptCheckpoint(planCfg, dayNo)) { toast('Belum ada hasil Tryout lengkap yang memenuhi syarat.'); return; }
    toast('Hasil Tryout dipakai sebagai checkpoint. Jadwal belajar diperbarui.');
    planDayOpen(dayNo);
    if (isPlanningRoute()) renderPlanning();
  },
  planStudy(id, planning = null) {
    const t = MATERI.find(x => x.id === id); if (!t) return;
    const d = $('#dlg-plan-day'); if (d && d.open) d.close();
    const next = planNextStep(t);
    const prog = lessonProgress(t);
    const revisit = Boolean(planning && prog.total && prog.done === prog.total);
    const i = revisit && hasLessonBook(t) && prog.total > 1 ? 1 : next;
    lessonOpen(id, i, { planning: planning ? { ...planning, revisit } : null });
  },
  planRecallTopic(dayNo, id, patternId = '') {
    const day = planCfg && planBuild(planCfg)[dayNo - 1];
    const t = day?.topics.find(topic => topic.id === id);
    if (!t) return;
    planTouchDay(dayNo, { topicId: id, lockFocus: true });
    $('#dlg-plan-day')?.close();
    const pattern = skdPatterns.get(patternId);
    if (pattern && day.patternIds.includes(patternId)) go(skdPatternLink(pattern));
    else App.rangkuman(id);
  },
  planStudyDay(dayNo, id, companion = false) {
    const t = MATERI.find(x => x.id === id);
    if (!planCfg || !t || !planBuild(planCfg)[dayNo - 1]?.topics.some(topic => topic.id === id)) return;
    planTouchDay(dayNo, { topicId: id, lockFocus: true });
    if (companion) {
      const ebook = ebookCompanionForTopic(t);
      if (ebook && ebook.id !== t.id) {
        $('#dlg-plan-day')?.close();
        lessonOpen(ebook.id, planNextStep(ebook), { planning: { day: dayNo, at: planCfg.at, companionFor: id } });
      }
      return;
    }
    this.planStudy(id, { day: dayNo, at: planCfg.at });
  },
  planToggleDayTopic(dayNo, id) {
    if (!planCfg) return;
    planCfg.reviewed = planCfg.reviewed || {};
    const k = `${dayNo}:${id}`;
    if (planCfg.reviewed[k]) delete planCfg.reviewed[k]; else planCfg.reviewed[k] = Date.now();
    planTouchDay(dayNo, { topicId: id, lockFocus: true });
    planDayOpen(dayNo, id);
    if (isPlanningRoute()) renderPlanning();
  },
  planExtend(addDays = 5) {
    if (!planCfg) return;
    const add = Math.max(1, Math.min(Math.round(Number(addDays) || 5), PLAN_MAX - planCfg.days));
    if (add <= 0) { toast(`Durasi planning sudah maksimal (${PLAN_MAX} hari).`); return; }
    planCfg.extensions = Array.isArray(planCfg.extensions) ? planCfg.extensions : [];
    planCfg.extensions.push({ afterDay: planCfg.days, added: add, at: Date.now() });
    planCfg.days += add;
    planCfg.updated = Date.now();
    store.set(PLAN_KEY, planCfg);
    const dr = $('#dlg-result'); if (dr && dr.open) dr.close();
    toast(`Waktu planning ditambah +${add} hari fokus sisa kelemahan!`);
    if (isPlanningRoute()) renderPlanning(); else go('#/planning');
  },
  planFinishWeakness() {
    if (!planCfg) return;
    const wList = weakMateriList('ALL');
    planEnded = { at: Date.now(), test: planCfg.test, days: planCfg.days, weakIds: wList.map(w => w.id) };
    store.set(PLAN_ENDED_KEY, planEnded);
    planCfg = null; planQ = null;
    store.set(PLAN_KEY, { at: Date.now(), reset: true });
    store.del(PLANQ_KEY);
    clearExamDraftIf(d => d.pack?.plan);
    if (exam?.pack?.plan) exam = null;
    const dr = $('#dlg-result'); if (dr && dr.open) dr.close();
    toast('Planning selesai! Materi kelemahan ditandai kuning lembut di Materi & Beranda.');
    if (isPlanningRoute()) renderPlanning(); else go('#/planning');
  },
  planPack(key) {
    const d = $('#dlg-plan-day'); if (d && d.open) d.close();
    if (!planPackByKey(key)) { toast('Soal belum tersedia untuk bagian ini.'); return; }
    openStart(key);
  }
};

/* ==========================================================================
   MESIN UJIAN
   ========================================================================== */
function shuffleQuestionOptions(q) {
  if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
  if (/kecukupan/i.test(q.sub || '') || /Pernyataan \(1\)|A dan B benar|opsi di atas|semua (pilihan |jawaban )?benar/i.test(q.q || '')) return q;
  if (q.options.some(o => /\b[A-E] dan [A-E]\b|semua (di atas|benar)/i.test(String(o || '')))) return q;
  return orderQuestionOptions(q, shuffle(q.options.map((_, k) => k)));
}
function orderQuestionOptions(q, idx) {
  const inv = new Array(idx.length);
  idx.forEach((orig, nw) => { inv[orig] = nw; });
  const options = idx.map((orig, nw) => {
    const raw = String(q.options[orig] || '').replace(/^[A-E]\.\s*/, '');
    return raw.startsWith('IMG:') ? raw : `${LETTERS[nw]}. ${raw}`;
  });
  const scores = idx.map(orig => q.scores[orig]);
  return Object.assign({}, q, { options, scores, ans: inv[q.ans], _letterMap: inv });
}
function restoreQuestionOptions(base, saved) {
  const bucket = bucketOfId[base.id];
  const auditor = bucket === 'PSIKOTES_AUDITOR' || bucket === 'SKB_AUDITOR';
  const lm = saved.lm;
  if ((auditor || base.tkpOptionTextUpdated) && saved.opts?.length === base.options.length) {
    // Tampilkan revisi soal tanpa mengubah posisi pilihan yang sudah dijawab.
    if (!lm && base.ans === saved.ans) return { ...base };
    if (Array.isArray(lm) && lm.length === base.options.length && new Set(lm).size === lm.length &&
      lm.every(i => Number.isInteger(i) && i >= 0 && i < lm.length) && lm[base.ans] === saved.ans) {
      const order = lm.map((_, i) => lm.indexOf(i));
      return orderQuestionOptions(base, order);
    }
  }
  return {
    ...base,
    options: saved.opts || base.options,
    scores: saved.sc || base.scores,
    ans: Number.isInteger(saved.ans) ? saved.ans : base.ans,
    _letterMap: lm || base._letterMap
  };
}
function questionRevisionChanged(base, saved) {
  return !!base.revision && base.revision !== (saved.rev ?? saved.raw?.revision);
}
function serializeExamDraft() {
  if (!exam || exam.finished || !exam.pack || !Array.isArray(exam.qs) || !exam.qs.length) return null;
  const idxMap = planQIndex();
  const pack = Object.assign({}, exam.pack);
  delete pack.questions;
  const qs = exam.qs.map(q => {
    const rid = questions.resolve(q.id);
    const base = idxMap.get(rid) || idxMap.get(q.id);
    if (!base) return { raw: q };
    const ref = q.revision ? { id: q.id, rev: q.revision } : { id: q.id };
    return exam.strict || q._letterMap
      ? { ...ref, opts: q.options, sc: q.scores, ans: q.ans, lm: q._letterMap || null }
      : ref;
  });
  return {
    v: 1,
    pack,
    qs,
    fresh: exam.fresh,
    novel: exam.novel,
    answers: exam.answers,
    doubts: exam.doubts,
    dontKnow: exam.dontKnow,
    struck: exam.struck,
    spent: exam.spent,
    visible: Array.from(exam.visible || []),
    sessionId: exam.sessionId,
    revised: !!exam.revised,
    idx: exam.idx,
    filter: exam.filter || 'ALL',
    strict: !!exam.strict,
    remaining: exam.remaining,
    elapsed: exam.elapsed || 0,
    paused: !!exam.paused,
    instant: !!exam.instant,
    assisted: !!exam.assisted,
    pauseUsed: !!exam.pauseUsed,
    planCfgAt: planCfg?.at || 0,
    savedAt: Date.now()
  };
}
function isStaleMateriAssessment(d) {
  if (!d.pack.assessment || d.pack.group !== 'MATERI') return false;
  const t = MATERI.find(t => 'MATERI-' + t.id === d.pack.key);
  return !t || d.pack.edition !== t.edition;
}
function loadExamDraftsMap() {
  const raw = draftStore.get(EXAM_DRAFTS_KEY, {});
  if (!raw || typeof raw !== 'object') return {};
  const valid = {};
  let changed = false;
  Object.entries(raw).forEach(([k, d]) => {
    if (!d || !d.pack || !Array.isArray(d.qs) || !d.qs.length || !Array.isArray(d.answers)) { changed = true; return; }
    if (isStaleMateriAssessment(d) || (d.pack.plan && (!planCfg || (d.planCfgAt || 0) !== (planCfg.at || 0)))) { changed = true; return; }
    valid[k] = d;
  });
  if (changed) {
    if (Object.keys(valid).length) draftStore.set(EXAM_DRAFTS_KEY, valid);
    else draftStore.del(EXAM_DRAFTS_KEY);
  }
  return valid;
}
function saveExamDraft() {
  if (!exam || exam.finished) return;
  const snap = serializeExamDraft();
  if (!snap) return;
  const primarySaved = draftStore.set(EXAM_DRAFT_KEY, snap);
  const map = loadExamDraftsMap();
  map[snap.pack.key] = snap;
  const sorted = Object.entries(map).sort((a, b) =>
    Number(Boolean(b[1].pack.auditorMeasure)) - Number(Boolean(a[1].pack.auditorMeasure)) ||
    (b[1].savedAt || 0) - (a[1].savedAt || 0)).slice(0, 8);
  const listSaved = draftStore.set(EXAM_DRAFTS_KEY, Object.fromEntries(sorted));
  return primarySaved || listSaved;
}
function clearExamDraft(targetKey = null) {
  if (targetKey === '__ALL__') {
    draftStore.del(EXAM_DRAFT_KEY);
    draftStore.del(EXAM_DRAFTS_KEY);
    return;
  }
  const curDraft = draftStore.get(EXAM_DRAFT_KEY, null);
  const k = targetKey || (exam && exam.pack && exam.pack.key) || (curDraft && curDraft.pack && curDraft.pack.key) || null;
  if (!targetKey || (curDraft && curDraft.pack && curDraft.pack.key === k)) draftStore.del(EXAM_DRAFT_KEY);
  if (k) {
    const map = loadExamDraftsMap();
    if (map[k]) {
      delete map[k];
      if (Object.keys(map).length) draftStore.set(EXAM_DRAFTS_KEY, map);
      else draftStore.del(EXAM_DRAFTS_KEY);
    }
  }
}
function clearExamDraftIf(pred) {
  const d = loadExamDraft();
  if (d && pred(d)) draftStore.del(EXAM_DRAFT_KEY);
  const map = loadExamDraftsMap();
  let changed = false;
  Object.keys(map).forEach(k => {
    if (pred(map[k])) { delete map[k]; changed = true; }
  });
  if (changed) {
    if (Object.keys(map).length) draftStore.set(EXAM_DRAFTS_KEY, map);
    else draftStore.del(EXAM_DRAFTS_KEY);
  }
}
function loadExamDraft(packKey = null) {
  const d = draftStore.get(EXAM_DRAFT_KEY, null);
  if (d?.pack && Array.isArray(d.qs) && d.qs.length && Array.isArray(d.answers) && (!packKey || d.pack.key === packKey)) {
    if (isStaleMateriAssessment(d) || (d.pack.plan && (!planCfg || (d.planCfgAt || 0) !== (planCfg.at || 0)))) clearExamDraft(d.pack.key);
    else return d;
  }
  return packKey ? loadExamDraftsMap()[packKey] || null : null;
}
function countHandledInState(pack, answers, dontKnow, len) {
  const isDiag = isPlanDiagnosticPack(pack);
  let handled = 0, answered = 0, dk = 0;
  for (let i = 0; i < len; i++) {
    const hasAns = answers[i] !== null && answers[i] !== undefined;
    const isDk = !!(isDiag && dontKnow && dontKnow[i]);
    if (hasAns) answered++;
    if (isDk) dk++;
    if (hasAns || isDk) handled++;
  }
  return { handled, answered, dk, total: len };
}
function activeExamSummaries(filterFn = null) {
  const list = [];
  const seenKeys = new Set();
  const pushSnap = (d, isLive) => {
    if (!d || !d.pack || seenKeys.has(d.pack.key)) return;
    seenKeys.add(d.pack.key);
    const len = Array.isArray(d.qs) ? d.qs.length : 0;
    const cnt = countHandledInState(d.pack, d.answers, d.dontKnow, len);
    const item = { live: isLive, pack: d.pack, idx: d.idx || 0, remaining: d.remaining, elapsed: d.elapsed || 0, savedAt: isLive ? Date.now() : (d.savedAt || 0), ...cnt };
    if (!filterFn || filterFn(item)) list.push(item);
  };
  if (exam && !exam.finished) pushSnap(exam, true);
  const primary = loadExamDraft();
  if (primary) pushSnap(primary, false);
  const map = loadExamDraftsMap();
  Object.values(map).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0)).forEach(d => pushSnap(d, false));
  return list;
}
function activeExamSummary(filterFn = null) {
  return activeExamSummaries(filterFn)[0] || null;
}
function examDraftsByPack() {
  return new Map(activeExamSummaries().map(draft => [draft.pack.key, draft]));
}
function restoreExamFromDraft(opts = {}) {
  const d = loadExamDraft(opts.packKey || null);
  if (!d) return false;
  const idxMap = planQIndex();
  const rebuilt = [], keepIndices = [], replaced = new Set();
  const assessment = d.pack.assessment && MATERI.find(t => 'MATERI-' + t.id === d.pack.key);
  const replacements = new Map((assessment?.questions || []).filter(q => q.replaces).map(q => [q.replaces, idxMap.get(q.id)]));
  const officialTryout = skdTryoutRotation.supports(d.pack);
  const savedKeys = new Set();
  let fallbackTryout;
  d.qs.forEach((item, i) => {
    let q = null;
    const id = item?.id || item?.raw?.id;
    const base = id && (idxMap.get(questions.resolve(id)) || idxMap.get(id));
    if (!officialTryout && (base?.pendingReview || item?.raw?.pendingReview)) return;
    const savedShape = (base || item?.raw) && { ...(base || item.raw), options: item.opts || item.raw?.options || base?.options };
    const isOutside = !d.pack.nonKisi && savedShape &&
      (base?.nonKisi || item.raw?.nonKisi || kisi2026.nonKisiReason(savedShape, 'SKD_' + savedShape.category));
    const successor = replacements.get(id);
    // Dua butir E-BOOK lama berbagi ID. Opsi tersimpan membedakan deret dan kecukupan.
    if (officialTryout && (isOutside || !skdTryoutRotation.eligible(savedShape) || item?.raw?.pendingReview)) {
      if (!fallbackTryout) {
        fallbackTryout = findPack(d.pack.key)?.questions || [];
        for (const ref of d.qs) {
          const old = idxMap.get(questions.resolve(ref?.id || ref?.raw?.id)) || ref?.raw;
          if (old) savedKeys.add(questions.key(old));
        }
      }
      const slot = fallbackTryout[i];
      const sameCategory = savedShape && (slot?.category === savedShape.category ? slot :
        fallbackTryout.find(q => q.category === savedShape.category) || savedShape);
      const target = savedShape && skdPatterns.of(savedShape) ? savedShape : sameCategory || slot;
      const substitute = skdTryoutRotation.replaceDraftQuestion(d.pack, target, savedKeys, id);
      if (!substitute) return;
      savedKeys.add(questions.key(substitute));
      q = d.strict ? shuffleQuestionOptions(substitute) : { ...substitute };
      replaced.add(i);
    } else if (successor && (!base || isOutside)) {
      q = d.strict ? shuffleQuestionOptions(successor) : { ...successor };
      replaced.add(i);
    } else if (isOutside) {
      return;
    } else if (base && questionRevisionChanged(base, item)) {
      // Reset hanya jawaban untuk soal yang naskahnya diganti.
      q = d.strict ? shuffleQuestionOptions(base) : { ...base };
      replaced.add(i);
    } else if (item?.raw) {
      q = { ...item.raw };
    } else if (base) {
      q = restoreQuestionOptions(base, item);
    }
    if (q && d.pack.lessonVariant) {
      const pattern = skdPatterns.of(q);
      if (pattern?.id !== d.pack.lessonVariant || skdVisualLesson.formatOf(q, pattern) !== d.pack.lessonFormat) return;
    }
    if (q && !(d.pack.skbBucket === 'SKB_AUDITOR' && !d.pack.psiAuditor &&
      /^Psikotes|^Wawancara/.test(q.sub) && d.pack.mode === 'SKB')) {
      keepIndices.push(i);
      rebuilt.push(Object.assign(q, { no: rebuilt.length + 1 }));
    }
  });
  if (d.pack.blindSkd && (replaced.size || !skdBlindTest.draftIsValid(d, rebuilt))) {
    clearExamDraft(d.pack.key);
    toast('Naskah tes ukur berubah. Sesi ini tidak bisa dilanjutkan sebagai pengukuran.');
    return false;
  }
  if (!rebuilt.length) { clearExamDraft(d.pack.key); return false; }
  if (rebuilt.length < d.qs.length) toast('Soal yang keluar dari bank aktif dilewati. Sesi ini dihitung sebagai latihan.');
  const pickIdx = (arr, defVal) => keepIndices.map(k => (!replaced.has(k) && Array.isArray(arr) && k < arr.length ? arr[k] : defVal));
  const deadline = timedMeasurement(d.pack) ? Number(d.pack.deadlineAt) : 0;
  const timedRemainder = deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : null;
  const paused = deadline || opts.unpause ? false : (opts.pauseIfTimed && d.remaining != null ? true : !!d.paused);
  const restoredPack = Object.assign({}, d.pack, { questions: rebuilt });
  exam = {
    pack: restoredPack,
    qs: rebuilt,
    fresh: pickIdx(d.fresh, false),
    novel: pickIdx(d.novel, false),
    answers: pickIdx(d.answers, null),
    doubts: pickIdx(d.doubts, false),
    dontKnow: pickIdx(d.dontKnow, false),
    struck: pickIdx(d.struck, []),
    spent: pickIdx(d.spent, 0),
    visible: new Set((Array.isArray(d.visible) ? d.visible : []).map(oldI => keepIndices.indexOf(oldI)).filter(x => x >= 0)),
    idx: Math.max(0, Math.min(rebuilt.length - 1, keepIndices.findLastIndex(i => i <= (Number(d.idx) || 0)))),
    filter: d.filter === 'WRONG' && (d.strict || !d.instant) ? 'ALL' : (d.filter || 'ALL'),
    sessionId: d.sessionId || progressId(),
    revised: !!d.revised || replaced.size > 0 || rebuilt.length !== d.qs.length,
    strict: deadline ? true : !!d.strict,
    remaining: timedRemainder ?? (d.remaining != null ? Math.max(1, Number(d.remaining) || 0) : null),
    tickAt: performance.now(),
    elapsed: deadline ? Math.max(0, d.pack.minutes * 60 - timedRemainder) : Math.max(0, Number(d.elapsed) || 0),
    paused,
    finished: false,
    instant: !deadline && !!d.instant,
    assisted: !!d.assisted,
    pauseUsed: !!d.pauseUsed || (!deadline && !!d.strict && (!!opts.pauseIfTimed || !!opts.unpause)),
    _trikRecorded: new Set(pickIdx(d.answers, null).map((a, idx) => a !== null ? idx : -1).filter(idx => idx >= 0))
  };
  saveExamDraft();
  if (!timerHandle) timerHandle = setInterval(tick, 1000);
  if (!opts.silentHash) go('#/ujian');
  return true;
}
function startExam(pack, opts = {}) {
  if (!pack || !Array.isArray(pack.questions) || !pack.questions.length) return false;
  if (pack.questions.some(q => q.pendingReview)) { toast('Soal sedang ditinjau. Pilih paket aktif.'); return false; }
  if (pack.questions.some(q => q.blindSkd) && !pack.blindSkd) return false;
  if (pack.blindSkd) {
    pack = skdBlindTest.start(pack);
    if (!pack) { toast('Tes ukur ini sudah pernah dibuka atau tidak tersedia.'); return false; }
  }
  if (!timedMeasurement(pack) && pack.questions.some(q => q.measureOnly || inMeasureBank(q))) { toast('Sebagian soal dicadangkan untuk pengukuran. Pilih paket lain.'); return false; }
  if (skdTryoutRotation.supports(pack) && !pack.questions.every(skdTryoutRotation.eligible)) {
    toast('Isi paket sudah berubah. Buka paket kembali untuk mengambil soal sesuai kisi-kisi.');
    return false;
  }
  if (pack.auditorMeasure) {
    if (!auditorMeasurePack() || pack.questions.length !== 100 || pack.questions.some(q => !q.auditorMeasureOnly)) return false;
    pack = { ...pack, deadlineAt: Date.now() + pack.minutes * 60000 };
  }
  if (!pack.skillReview && pack.questions.some(q => q.reviewOnly)) { toast('Soal ini tersedia melalui jadwal uji ulang.'); return false; }
  if (pack.plan && pack.planDay) planTouchDay(pack.planDay, { lockFocus: pack.planPhase === 'learn' });
  if (pack.planSet && planQ && pack.key.startsWith('PLAN-' + planQ.at + '-')) {
    planQ.sets[pack.planSet] = pack.questions.map(q => q.id);
    store.set(PLANQ_KEY, planQ);
  }
  const strict = !isTrikPack(pack) && (!!pack.psiAuditor || !!opts.strict || timedMeasurement(pack) || !!pack.skillReview);
  const allowInstant = isTrikPack(pack) || (!strict && !isPlanDiagnosticPack(pack) && opts.instant !== false);
  const qs = pack.questions.map((q, i) => {
    const item = strict || pack.key?.startsWith('FOKUS-') ? shuffleQuestionOptions(q) : Object.assign({}, q);
    return Object.assign(item, { no: i + 1 });
  });
  const exposure = skdTryoutRotation.supports(pack) ? skdTryoutRotation.exposure(pack.questions) : {
    fresh: qs.map(q => !seenBefore(q)),
    novel: unseenInSession(pack.questions, Boolean(pack.skillReview))
  };
  exam = {
    pack, qs, sessionId: progressId(), ...exposure,
    answers: new Array(qs.length).fill(null),
    doubts: new Array(qs.length).fill(false),
    dontKnow: new Array(qs.length).fill(false),
    struck: qs.map(() => []),
    idx: 0, filter: 'ALL', strict,
    remaining: pack.deadlineAt ? Math.max(0, Math.ceil((pack.deadlineAt - Date.now()) / 1000)) : pack.minutes ? pack.minutes * 60 : null, tickAt: performance.now(),
    elapsed: 0, spent: new Array(qs.length).fill(0), visible: new Set(), paused: false, finished: false,
    instant: allowInstant,
    assisted: allowInstant && !isTrikPack(pack),
    _trikRecorded: new Set()
  };
  saveExamDraft();
  skdTryoutRotation.remember(pack);
  if (!timerHandle) timerHandle = setInterval(tick, 1000);
  go('#/ujian');
  return true;
}
function refreshMeasureClock() {
  if (!timedMeasurement(exam?.pack) || !exam.pack.deadlineAt) return false;
  exam.remaining = Math.max(0, Math.ceil((exam.pack.deadlineAt - Date.now()) / 1000));
  exam.elapsed = Math.max(0, exam.pack.minutes * 60 - exam.remaining);
  return exam.remaining === 0;
}
function tick() {
  if (!exam || exam.finished) return;
  const now = performance.now();
  if (exam.paused || location.hash !== '#/ujian') { exam.tickAt = now; return; }
  const seconds = Math.floor((now - exam.tickAt) / 1000);
  if (seconds < 1) return;
  exam.tickAt += seconds * 1000;
  if (!timedMeasurement(exam.pack)) exam.elapsed += seconds;
  if (!document.hidden && seconds <= 2) exam.spent[exam.idx] += seconds;
  if (exam.remaining != null) {
    if (timedMeasurement(exam.pack)) refreshMeasureClock();
    else exam.remaining = Math.max(0, exam.remaining - seconds);
    paintTimer();
    if (exam.remaining <= 0) { finishExam(true); return; }
  } else paintTimer();
  if (exam.elapsed % 5 === 0) saveExamDraft();
}
function paceHtml() {
  if (!exam || exam.finished || timedMeasurement(exam.pack)) return '';
  const q = exam.qs[exam.idx];
  if (!q) return '';
  const sec = exam.spent[exam.idx] || 0;
  const lim = SKD_REVIEW_SECONDS[q.category] ?? 60;
  if (sec >= lim) {
    return `<span class="ml-1.5 inline-flex items-center rounded-md bg-warning/20 px-1.5 py-0.5 font-semibold text-warning-content tabular-nums">⏱️ ${fmtClock(sec)} · Lewati dulu?</span>`;
  }
  return sec >= 5 ? `<span class="ml-1.5 text-base-content/60 tabular-nums">⏱️ ${fmtClock(sec)}</span>` : '';
}
function paintTimer() {
  const el = $('#x-timer');
  if (!el || !exam) return;
  const sec = exam.remaining != null ? exam.remaining : exam.elapsed;
  el.innerHTML = `${icon('clock', 'h-4 w-4')}<span class="font-mono">${fmtClock(Math.max(0, sec))}</span>`;
  const urgent = exam.remaining != null && exam.remaining <= 600 && !exam.finished;
  el.className = 'badge badge-lg shrink-0 gap-2 border-0 ' + (exam.finished ? 'badge-ghost' : urgent ? 'badge-error text-white' : 'bg-base-200 text-neutral');
  const p = $('#x-pace');
  if (p) p.innerHTML = paceHtml();
}
const showKey = () => exam.finished || (!exam.strict && exam.instant);
const canDeferTryout = pack => ['SKD', 'SKB'].includes(pack.mode) &&
  !timedMeasurement(pack) && !pack.forceTimed && !pack.psiAuditor && !pack.skillReview;

// Header presentation only: keep the full pack title in results and saved drafts.
function examHeaderTitle(pack) {
  return pack.plan && pack.planPhase === 'diagnostic'
    ? String(pack.title).replace(/^Tes Kelemahan Awal\b/, 'Tes Awal') : pack.title;
}
function examHeaderSubtitle(state, summary) {
  if (state.finished) return 'Mode tinjau pembahasan';
  if (state.pack.assessment) return 'Tes akhir · Opsi diacak';
  if (state.strict) return 'Mode CAT Ketat · Opsi diacak';
  if (state.remaining == null) return 'Tanpa batas waktu';
  if (isPlanDiagnosticPack(state.pack) && state.pack.mode === 'SKD') {
    const mix = ['TWK', 'TIU', 'TKP'].filter(cat => summary[cat]?.n).map(cat => cat + ' ' + summary[cat].n);
    return [state.qs.length + ' soal', ...mix].join(' · ');
  }
  return state.pack.compose || state.qs.length + ' soal';
}
function renderExamHeader(state) {
  return `<header class="app-top ui-exam-header sticky top-0 z-30 border-b border-base-300 bg-base-100/95 backdrop-blur">
    <div class="ui-exam-top mx-auto max-w-7xl">
      <button type="button" class="btn btn-ghost btn-sm ui-exam-back" onclick="App.leaveExam()" aria-label="Keluar dari ujian">${icon('back', 'h-5 w-5')}<span class="hidden sm:inline">Keluar</span></button>
      <div class="ui-exam-heading">
        <h1 class="ui-exam-title" title="${escText(state.pack.title)}">${escText(examHeaderTitle(state.pack))}</h1>
        <div class="ui-exam-sub" id="x-sub"></div>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-square ui-exam-menu" onclick="App.openMenu()" aria-label="Menu ujian">${icon('dots', 'h-5 w-5')}</button>
      <div class="ui-exam-tools">
        <div id="x-timer" class="badge badge-lg shrink-0 gap-2 border-0 bg-base-200" role="timer" aria-label="${state.remaining == null ? 'Waktu berjalan' : 'Sisa waktu'}"></div>
        ${!state.finished && canDeferTryout(state.pack) ? `<button id="x-defer" type="button" class="btn ui-exam-defer" onclick="App.deferTryout()">${icon('pause', 'h-4 w-4')} Tunda</button>` : ''}
        <button id="x-fs-btn" type="button" class="btn btn-ghost btn-sm hidden shrink-0 px-2 sm:inline-flex" onclick="App.toggleFullscreen()" aria-label="Mode fokus layar penuh" title="Mode fokus layar penuh">⛶ Fokus</button>
        <button type="button" class="btn btn-primary btn-sm hidden sm:inline-flex" id="x-finish" onclick="App.finish()"></button>
      </div>
    </div>
    <div id="x-scores" class="ui-exam-scores no-scrollbar mx-auto max-w-7xl"></div>
  </header>`;
}

function renderExam() {
  if (!exam && !restoreExamFromDraft({ pauseIfTimed: true, silentHash: true })) { go('#/'); return; }
  $('#app').innerHTML = `
  <div class="flex min-h-dvh flex-col">
    ${renderExamHeader(exam)}
    <main class="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] gap-4 px-2 pb-0 pt-3 sm:px-3 lg:grid-cols-[minmax(0,1fr)_330px] lg:py-4">
      <section id="x-q" class="card relative min-h-[calc(100dvh-7.5rem)] overflow-clip border border-base-300 bg-base-100 shadow-sm max-lg:rounded-b-none lg:min-h-0"></section>
      <aside class="hidden lg:block"><div id="x-side" class="card sticky top-28 border border-base-300 bg-base-100 shadow-sm"></div></aside>
    </main>
  </div>`;
  paintAll();
  if (!exam.finished && refreshMeasureClock()) finishExam();
}
function paintAll() { paintTimer(); paintScores(); paintQuestion(); paintSide(); }

/* skor di header */
function scoreSummary() {
  const out = {};
  exam.qs.forEach((q, i) => {
    const c = ['TWK', 'TIU', 'TKP'].includes(q.category) ? q.category : 'ALL';
    const o = out[c] = out[c] || { score: 0, max: 0, n: 0, ans: 0, ok: 0 };
    o.n++; o.max += 5;
    const a = exam.answers[i];
    if (a !== null) { o.ans++; o.score += q.scores[a]; if (q.scores[a] === 5) o.ok++; }
  });
  return out;
}
function chip(label, val, of, pass) {
  return `<div class="ui-exam-score-chip ${pass ? 'border-success bg-success/10' : 'border-base-300 bg-base-100'}">
    <span class="ui-exam-score-label">${label}</span><span class="ui-exam-score-value"><b class="text-neutral">${val}</b>${of != null ? `<span class="text-base-content/60">/${of}</span>` : ''}</span></div>`;
}
function paintScores() {
  const box = $('#x-scores'); if (!box) return;
  const s = scoreSummary();
  const isDiag = isPlanDiagnosticPack(exam.pack);
  const ans = exam.answers.filter(a => a !== null).length;
  const dkCount = isDiag && exam.dontKnow ? exam.dontKnow.filter(Boolean).length : 0;
  let html = '';
  const hideLive = !showKey();
  if (!hideLive && exam.pack.kind === 'FULL') {
    const { pg } = activeJalur();
    html += Object.keys(FULL_MIX).filter(c => s[c]).map(c => chip(c, s[c].score, pg[c], pg[c] != null && s[c].score >= pg[c])).join('');
  }
  const tot = Object.values(s).reduce((a, b) => a + b.score, 0);
  if (!hideLive) html += chip('Skor', tot, exam.qs.length * 5, false);
  else html += chip('Mode', timedMeasurement(exam.pack) ? 'Pengukuran' : exam.pack.skillReview ? 'Uji ulang' : exam.pack.assessment ? 'Tes akhir' : exam.strict ? 'CAT Ketat' : 'Tes', null, false);
  if (isTrikPack(exam.pack)) {
    const okCount = Object.values(s).reduce((a, b) => a + b.ok, 0);
    const wrongCount = Math.max(0, ans - okCount);
    html += chip('Benar', okCount, null, okCount > 0);
    html += chip('Salah', wrongCount, null, false);
  }
  html += chip('Terjawab', ans, exam.qs.length, false);
  if (isDiag) html += chip('Tidak Tau', dkCount, exam.qs.length, false);
  box.innerHTML = html;
  const sub = $('#x-sub');
  if (sub) { sub.textContent = examHeaderSubtitle(exam, s); sub.title = sub.textContent; }
  const fin = $('#x-finish');
  if (fin) { fin.textContent = exam.finished ? 'Lihat hasil' : 'Selesai'; fin.onclick = exam.finished ? () => openResult() : () => App.finish(); }
}

/* panel soal */
function formatOptionReferences(q, text) {
  const value = String(text || '');
  if (!q._letterMap) return value;
  const reference = /(\b(?:[Oo]psi|[Pp]ilihan|[Jj]awaban(?: yang benar)?(?: adalah)?|[Kk]unci(?: jawaban)?(?:nya)?|[Ss]kor [1-5])(?:\s*[:=]\s*|\s+)['"‘“]?)([A-E])\b|\b([A-E])(?=\s*\(\s*[1-5]\s*\))/g;
  return value.replace(reference, (_, prefix, named, scored) => {
    const letter = named || scored;
    return (prefix || '') + (LETTERS[q._letterMap[LETTERS.indexOf(letter)]] || letter);
  });
}
function questionHint(q, group, inExam = false, cue = '', reveal = false, pattern = null, inLesson = false) {
  const { rule, example, steps = [], formula, figure, sequenceTable, horizontal, start, matchedPattern } = window.practiceHintFor(q, group);
  const category = q.category || group;
  const isTiu = category === 'TIU';
  const lead = (q.hotsBatch === SKD_2026_BATCH ? q.trick : '') || (matchedPattern ? rule : cue || rule);
  const other = pattern?.independentHint ? null : pattern?.example;
  const paired = other && !figure && !sequenceTable && questions.key(other) !== questions.key(q) &&
    window.practiceHintFor(other, group).example === example;
  return `<details class="ui-hint"${inExam ? ' ontoggle="App.noteHint(this)"' : inLesson ? ' ontoggle="App.noteLessonHint(this)"' : ''}${reveal ? ' open' : ''}>
    <summary>${icon('bulb', 'h-4 w-4')} Hint</summary>
    <div class="ui-hint-panel">
      <div class="ui-hint-lead">
        <img src="img/pendamping-hint.webp" width="64" height="64" alt="" loading="lazy">
        <div>
          <span class="ui-hint-label">${isTiu ? 'Logika dulu' : 'Pegangan'}</span>
          <strong>${quantitativeText(lead || rule, category)}</strong>
        </div>
      </div>
      ${example || figure ? `<div class="ui-hint-example">
          <span class="ui-hint-label">${matchedPattern || paired ? 'Contoh lain dengan pola yang sama' : 'Contoh lain untuk melatih cara berpikir'}</span>
          ${figure ? `<figure class="study-figural">${figure}</figure>` : ''}
          <div class="whitespace-pre-line">${skdVisualLesson.formattedStem({ q: example, category })}</div>
          ${window.CPNSTiuPola.sequenceTableHtml(sequenceTable, horizontal)}
          ${steps.length ? `<ol>${steps.map(step => `<li>${quantitativeText(step, category)}</li>`).join('')}</ol>` : ''}
        </div>` : ''}
      ${formula ? `<div class="ui-hint-formula"><span class="ui-hint-label">Rumus jika perlu</span><p>${quantitativeText(formula, category)}</p></div>` : ''}
      <div class="ui-hint-formula"><span class="ui-hint-label">Coba di soal ini</span><p>${quantitativeText(start, category)}</p></div>
      ${paired ? '<details><summary>Lihat lagi contoh yang dibahas</summary>' + rkQuestion(other, '', isTiu, category === 'TKP') + '</details>' : ''}
      ${inExam ? '<small>Sesi ini dicatat sebagai latihan berbantuan.</small>' : ''}
    </div>
  </details>`;
}
function reactionMark(kind, animate) {
  const symbols = { ok: 'tick', retry: 'x', partial: 'bulb', perfect: 'trophy', done: 'check' };
  const rays = animate && (kind === 'perfect' || kind === 'ok' || kind === 'done')
    ? Array.from({ length: 8 }, (_, i) => `<i style="--ray:${i * 45}deg;--ray-color:var(--ray-${i % 3})"></i>`).join('')
    : '';
  return `<span class="ui-reaction ui-reaction-${kind}${animate ? ' ui-react' : ''}" aria-hidden="true">
    ${rays}${icon(symbols[kind], 'ui-reaction-icon')}
  </span>`;
}
function feedbackHtml(q, chosen, isDk = false, react = false) {
  const key = LETTERS[q.ans];
  let cls, head;
  if (isDk) { cls = 'bg-error text-white'; head = `Ditandai Tidak Tau (fokus belajar) — kunci: opsi ${key}`; }
  else if (chosen === null) { cls = 'bg-base-200 text-neutral'; head = `Tidak dijawab — kunci: opsi ${key}`; }
  else {
    const pts = q.scores[chosen];
    if (isGradedQ(q)) {
      cls = pts === 5 ? 'bg-success text-white' : 'bg-warning text-warning-content';
      head = pts === 5 ? `Pilihan tepat — opsi ${LETTERS[chosen]} bernilai +5` : `Belum maksimal — opsi ${LETTERS[chosen]} bernilai +${pts} (terbaik: opsi ${key})`;
    } else {
      cls = pts === 5 ? 'bg-success text-white' : 'bg-error text-white';
      head = pts === 5 ? `Jawaban benar — opsi ${LETTERS[chosen]} (+5)` : `Kurang tepat — kamu memilih ${LETTERS[chosen]}, kunci: opsi ${key}`;
    }
  }
  const outcome = chosen === null || isDk ? '' : q.scores[chosen] === 5 ? 'ok' : isGradedQ(q) ? 'partial' : 'retry';
  const patternHtml = questionPatternHTML(q);
  if (q.trikWays && chosen !== null) {
    return `<div class="overflow-hidden rounded-2xl border border-base-300 fade-in">
      <div class="ui-feedback-heading ${cls}" role="status">${reactionMark(outcome, react)}<span>${head}</span></div>
      ${patternHtml}
      ${trikWaysHtml(q)}
    </div>`;
  }
  const mt = materiForQuestion(q);
  const auditorReference = (q.auditorTi || q.auditorCase) && typeof q.source === 'string' &&
    Object.values(window.CPNSAuditorTI.sources).some(([, url]) => q.source === url);
  const source = typeof q.source === 'string' && (
    auditorReference || q.source === kisi2026.skdSource || q.source === 'https://jdih.dpr.go.id/index/uu1945' || q.source.startsWith('https://jdih.lkpp.go.id/') ||
    ((q.hotsBatch === SKD_2026_BATCH || q.blindSkd) && /^https:\/\/(data-jdih\.menpan\.go\.id|jdih\.dpr\.go\.id|peraturan\.bpk\.go\.id|setneg\.go\.id|ejaan\.kemendikdasmen\.go\.id|aclc\.kpk\.go\.id)\//.test(q.source))
  ) ? q.source : '';
  const { comparison, guide, explanation } = skdStudy.feedback(q, chosen, isDk);
  const strategy = q.trick || skdStudy.nextStep[skdPatterns.of(q)?.skill];
  return `
  <div class="overflow-hidden rounded-2xl border border-base-300 fade-in">
    <div class="ui-feedback-heading ${cls}" role="status">
      ${outcome ? reactionMark(outcome, react) : ''}<span>${head}</span>
    </div>
    ${patternHtml}
    <div class="grid gap-3 bg-base-200/50 p-3 text-[0.95rem] sm:p-4 md:grid-cols-2">
      <div class="min-w-0 rounded-xl bg-amber-50 p-3.5 ring-1 ring-amber-200"><div class="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-amber-900">${icon('bolt', 'h-4 w-4')} Cara cepat</div><div class="break-words leading-relaxed">${q.trick || !guide ? questionText(q, formatOptionReferences(q, strategy)) : ''}${guide}</div></div>
      <div class="min-w-0 rounded-xl bg-base-100 p-3.5 ring-1 ring-base-300"><div class="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-primary">${icon('bulb', 'h-4 w-4')} Pembahasan</div><div class="space-y-1.5 break-words leading-relaxed">${comparison}${explanation || '—'}</div></div>
    </div>
    ${source ? `<p class="px-3 text-xs"><a class="link link-primary" href="${esc(source)}" target="_blank" rel="noopener">${source.startsWith('https://jdih.lkpp.go.id/') ? 'Rujukan resmi · JDIH LKPP' : 'Rujukan resmi'}</a></p>` : ''}
    <div class="px-4 py-2 flex flex-wrap gap-2">
      ${!q.nonKisi && !exam?.pack?.nonKisi && (chosen === null || isDk || q.scores[chosen] < 5 || (exam?.qs?.[exam.idx]?.id === q.id && isSlowSkdQuestion(q, exam.spent[exam.idx])))
      ? skillFeedbackButton(q) : ''}
      ${exam?.qs?.[exam.idx]?.id === q.id ? '<button type="button" class="btn btn-outline btn-sm" onclick="App.openQuestionReport()">Lapor soal</button>' : ''}
    </div>
    ${mt ? `<div class="border-t border-base-300 bg-base-100 px-4 py-1.5"><a class="link link-primary inline-flex min-h-[2.75rem] items-center break-words text-sm font-semibold" href="${materiLink(mt, q)}" onclick="App.leaveToMateri()">Pelajari materi: ${esc(mt.title)} →</a></div>` : ''}
  </div>`;
}
/* tombol bilah aksi: ikon + label pendek di mobile, label lengkap di desktop */
const xb = (cls, ic, short, long, onclick, dis) =>
  `<button class="xbtn ${cls}" onclick="${onclick}" ${dis ? 'disabled' : ''}>${icon(ic, 'h-5 w-5 lg:h-4 lg:w-4')}<span class="lg:hidden">${short}</span><span class="hidden lg:inline">${long}</span></button>`;
function paintQuestion(react = false) {
  const box = $('#x-q'); if (!box || !exam) return;
  const q = exam.qs[exam.idx], chosen = exam.answers[exam.idx];
  const isDiag = isPlanDiagnosticPack(exam.pack);
  const isDk = !!(isDiag && exam.dontKnow && exam.dontKnow[exam.idx]);
  if (!exam.finished) { exam.visible.add(exam.idx); if (!exam.pack.nonKisi) markSeen(q); }
  const key = showKey() && (!isTrikPack(exam.pack) || chosen !== null);
  const locked = exam.finished || (isTrikPack(exam.pack) && chosen !== null);
  const cs = catStyle(q.category);
  const catLabel = ['TWK', 'TIU', 'TKP'].includes(q.category) ? q.category : 'SKB';
  const graded = isGradedQ(q);
  const rule = (graded ? 'Skor opsi 1–5 • kosong 0' : 'Benar +5 • salah/kosong 0') + (isDiag ? ' · Tidak Tau = fokus jadwal' : '');
  const struckList = (exam.struck && exam.struck[exam.idx]) || [];
  const opts = q.options.map((o, i) => {
    let cls = '';
    if ((chosen !== null || isDk) && key) {
      if (i === q.ans) cls = 'is-correct';
      else if (i === chosen) cls = graded ? 'is-mid' : 'is-wrong';
    } else if (chosen === null && !isDk && key && exam.finished && i === q.ans) cls = 'is-correct';
    else if (chosen === i) cls = 'is-selected';
    const isStruck = !!struckList[i] && chosen !== i;
    if (isStruck) cls += ' is-struck';
    let tag = '';
    if (key && (chosen !== null || isDk || exam.finished)) {
      const v = q.scores[i];
      tag = graded
        ? `<span class="badge badge-sm ml-auto shrink-0 ${v === 5 ? 'badge-success text-white' : 'badge-ghost'}">+${v}</span>`
        : (v === 5 ? `<span class="badge badge-success badge-sm ml-auto shrink-0 text-white">Benar</span>` : '');
    }
    const strikeBtn = !exam.finished && (exam.showStrike || struckList.some(Boolean))
      ? `<button type="button" class="opt-strike${isStruck ? ' on' : ''}" onclick="App.toggleStrike(${i})" title="${isStruck ? 'Batalkan coretan' : 'Coret opsi pengecoh'}" aria-label="${isStruck ? 'Batalkan coretan opsi ' + LETTERS[i] : 'Coret opsi ' + LETTERS[i]}">${isStruck ? '↺' : '⊘'}</button>`
      : '';
    return `<div class="opt-row"><button class="opt ${cls} max-lg:min-h-[3.75rem] max-lg:items-center max-lg:py-3" ${locked ? 'disabled' : ''} onclick="App.pick(${i})" aria-pressed="${chosen === i}">
      <span class="letter max-lg:!h-9 max-lg:!w-9 max-lg:!text-base">${LETTERS[i]}</span><span class="min-w-0 flex-1 text-base leading-snug lg:pt-1 lg:text-[0.95rem]">${escO(o, q)}</span>${tag}</button>${strikeBtn}</div>`;
  }).join('');
  const last = exam.idx === exam.qs.length - 1;
  const nHandled = exam.answers.filter((a, i) => a !== null || (isDiag && exam.dontKnow && exam.dontKnow[i])).length;
  const pctAns = Math.round((nHandled / exam.qs.length) * 100);
  /* label bilah aksi sedikit lebih besar di HP */
  const nb = (cls, ...a) => xb('max-lg:!min-h-[3.5rem] max-lg:!text-[.75rem] ' + cls, ...a);
  const bmOn = isBookmarked(q);

  box.innerHTML = `
    <div class="h-1.5 w-full bg-base-200" role="progressbar" aria-label="Soal ditangani" aria-valuemin="0" aria-valuemax="${exam.qs.length}" aria-valuenow="${nHandled}"><div class="h-full bg-primary transition-[width] duration-300" style="width:${pctAns}%"></div></div>
    <div class="flex flex-1 flex-col gap-4 p-4 sm:p-6">
      <div class="ui-question-meta">
        <b>Soal ${q.no}/${exam.qs.length}</b>
        <span>${catLabel}${exam.pack.blindSkd && !exam.finished ? '' : ' · ' + esc(MateriVisual.clean(q.sub))}</span>
        <span id="x-pace">${paceHtml()}</span>
        ${exam.finished && q.category === 'TIU' && exam.spent[exam.idx] ? `<small>Waktu ${fmtClock(exam.spent[exam.idx])}</small>` : ''}
        <details class="ui-question-tools">
          <summary aria-label="Alat soal">${icon('dots', 'h-5 w-5')}</summary>
          <div>
            ${exam.pack.blindSkd && !exam.finished ? '' : `<button type="button" onclick="App.toggleBookmarkCurrent()">${icon('bookmark', 'h-4 w-4')} ${bmOn ? 'Batal simpan' : 'Simpan soal'}</button>
            <button type="button" onclick="this.closest('details').open=false; App.openQuestionReport()">${icon('flag', 'h-4 w-4')} Lapor soal</button>`}
            ${exam.finished ? '' : `${isTrikPack(exam.pack) ? '' : `<button type="button" onclick="App.clearAnswer()" ${chosen === null && !isDk ? 'disabled' : ''}>${icon('trash', 'h-4 w-4')} Hapus pilihan</button>`}
              <button type="button" onclick="App.toggleStrikeTools()" aria-pressed="${!!exam.showStrike}">${icon('sliders', 'h-4 w-4')} ${exam.showStrike ? 'Sembunyikan alat coret' : 'Coret opsi'}</button>`}
            <small>${rule}</small>
          </div>
        </details>
      </div>
      ${isDiag && !exam.finished ? planDiagRuleHTML('exam', isDk) : ''}
      <div class="study-question whitespace-pre-line break-words font-medium text-neutral">${escQ(q)}</div>
      ${q.svg ? `<div class="q-svg overflow-auto rounded-xl bg-base-200/60 p-3">${q.svg}</div>` : ''}
      ${!exam.finished && !exam.paused && chosen === null && !isDk && !exam.strict &&
      !q.trikWays && !timedMeasurement(exam.pack) && !exam.pack.skillReview && !isPlanDiagnosticPack(exam.pack) && !(exam.pack.psiAuditor && exam.pack.psiSet) ? questionHint(q, catLabel, true) : ''}
      <div class="space-y-3" role="group" aria-label="Pilihan jawaban">${opts}</div>
      ${key && (chosen !== null || isDk || exam.finished) ? feedbackHtml(q, chosen, isDk, react) : ''}
    </div>
    <div class="xnav">
      ${nb('', 'back', 'Sebelum', 'Sebelumnya', 'App.prev()', exam.idx === 0)}
      ${exam.finished ? '' : (isDiag
      ? nb(isDk ? 'dk on' : 'dk', 'x', isDk ? 'Tidak Tau ✓' : 'Tidak Tau', isDk ? 'Tidak Tau ✓' : 'Tidak Tau', 'App.toggleDontKnow()')
      : nb(exam.doubts[exam.idx] ? 'warn' : '', 'flag', 'Ragu', 'Ragu', 'App.toggleDoubt()'))}
      ${nb('hide-lg', 'grid', 'Nomor', 'Nomor', 'App.openNums()')}
      <span class="xhint">Pintasan: A–E • ← → • ${isDiag ? 'T (tidak tau)' : 'R (ragu)'}</span>
      ${last
      ? nb('pri', 'check', exam.finished ? 'Hasil' : 'Selesai', exam.finished ? 'Lihat hasil' : 'Selesai', exam.finished ? 'App.openResult()' : 'App.finish()')
      : nb('pri', 'arrowR', 'Lanjut', 'Selanjutnya', 'App.next()')}
    </div>
    ${exam.paused && !exam.finished ? `
    <div class="absolute inset-0 z-30 grid place-items-center bg-base-100/95 backdrop-blur-md">
      <div class="text-center"><div class="mb-3 text-lg font-bold text-neutral">Ujian dijeda</div>
      <button class="btn btn-primary gap-2" onclick="App.togglePause()">${icon('play', 'h-4 w-4')} Lanjutkan</button></div>
    </div>` : ''}`;
}

/* panel nomor soal */
function matchFilter(i) {
  const q = exam.qs[i], a = exam.answers[i], f = exam.filter;
  const isDiag = isPlanDiagnosticPack(exam.pack);
  const isDk = !!(isDiag && exam.dontKnow && exam.dontKnow[i]);
  if (['TWK', 'TIU', 'TKP'].includes(f)) return q.category === f;
  if (f === 'UNANSWERED') return a === null && !isDk;
  if (f === 'WRONG' && showKey()) return a !== null && q.scores[a] < 5;
  if (f === 'DONTKNOW') return isDk;
  if (f === 'DOUBT') return !isDiag && exam.doubts[i];
  return true;
}
function sideHtml() {
  const isDiag = isPlanDiagnosticPack(exam.pack);
  const multiCat = new Set(exam.qs.map(q => q.category)).size > 1 && exam.qs.every(q => ['TWK', 'TIU', 'TKP'].includes(q.category));
  const fbtn = (id, label) => `<button class="btn btn-xs max-lg:!h-10 max-lg:!min-h-10 max-lg:!px-3.5 max-lg:!text-sm ${exam.filter === id ? 'btn-primary' : 'btn-ghost bg-base-200'}" aria-pressed="${exam.filter === id}" onclick="App.setFilter('${id}')">${label}</button>`;
  let shown = 0;
  const cells = exam.qs.map((q, i) => {
    if (!matchFilter(i)) return '';
    shown++;
    const a = exam.answers[i];
    const isDk = !!(isDiag && exam.dontKnow && exam.dontKnow[i]);
    let c = '';
    if (isDk) c = 'dk';
    else if (!isDiag && exam.doubts[i] && !exam.finished) c = 'dbt';
    else if (a !== null) c = showKey() ? (q.scores[a] === 5 ? 'ok' : isGradedQ(q) ? 'mid' : 'no') : 'ans';
    else if (exam.finished) c = '';
    return `<button class="num ${c} ${i === exam.idx ? 'curr' : ''}" onclick="App.goto(${i})" aria-label="Soal ${q.no}">${q.no}</button>`;
  }).join('');
  const ans = exam.answers.filter(a => a !== null).length;
  const dkCount = isDiag && exam.dontKnow ? exam.dontKnow.filter(Boolean).length : 0;
  const showAssessmentScore = showKey();
  const right = showAssessmentScore ? exam.qs.filter((q, i) => exam.answers[i] !== null && q.scores[exam.answers[i]] === 5).length : 0;
  return `
    <div class="card-body gap-3 p-4">
      <div class="flex items-center justify-between gap-2"><h3 class="font-bold text-neutral">Nomor soal</h3><span class="text-xs text-base-content/60">${shown} soal</span></div>
      <div class="flex flex-wrap gap-1.5 max-lg:gap-2">
        ${fbtn('ALL', 'Semua')}${multiCat ? fbtn('TWK', 'TWK') + fbtn('TIU', 'TIU') + fbtn('TKP', 'TKP') : ''}
        ${fbtn('UNANSWERED', 'Belum')}${showAssessmentScore ? fbtn('WRONG', 'Kurang tepat') : ''}${exam.finished ? '' : (isDiag ? fbtn('DONTKNOW', 'Tidak Tau') : fbtn('DOUBT', 'Ragu'))}
      </div>
      <div class="grid max-h-[38dvh] grid-cols-5 gap-2 overflow-y-auto overscroll-contain p-1 sm:grid-cols-8 lg:max-h-[46vh] lg:grid-cols-6 lg:gap-1.5">${cells || '<div class="col-span-full py-4 text-center text-sm text-base-content/50">Tidak ada soal.</div>'}</div>
      <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-base-300 pt-3 text-xs leading-tight text-base-content/70">
        <span class="flex items-center"><i class="mr-1.5 inline-block h-3 w-3 shrink-0 rounded bg-success"></i>Benar / skor 5</span>
        <span class="flex items-center"><i class="mr-1.5 inline-block h-3 w-3 shrink-0 rounded bg-error"></i>Salah</span>
        <span class="flex items-center"><i class="mr-1.5 inline-block h-3 w-3 shrink-0 rounded" style="background:#fde7b0"></i>TKP skor 1–4</span>
        ${isDiag
      ? '<span class="flex items-center"><i class="mr-1.5 inline-block h-3 w-3 shrink-0 rounded border border-red-400 bg-red-200"></i>Tidak Tau (Fokus)</span>'
      : '<span class="flex items-center"><i class="mr-1.5 inline-block h-3 w-3 shrink-0 rounded bg-warning"></i>Ragu-ragu</span>'}
      </div>
      <div class="flex justify-between gap-2 text-sm font-semibold text-neutral"><span>Terjawab ${ans}/${exam.qs.length}${dkCount ? ` · Tidak Tau ${dkCount}` : ''}</span>${showAssessmentScore ? `<span>Skor 5: ${right}</span>` : ''}</div>
    </div>`;
}
function paintSide() {
  const s = $('#x-side'); if (s) s.innerHTML = sideHtml();
  const d = $('#dlg-nums');
  if (d && d.open) d.querySelector('.modal-box').innerHTML = numsDialogInner();
}
const numsDialogInner = () => `<div class="mb-1 flex items-center justify-between gap-2 px-1"><span class="text-xs font-semibold text-base-content/60">Ketuk nomor untuk pindah soal</span><button class="btn btn-ghost btn-sm btn-circle shrink-0" onclick="$('#dlg-nums').close()" aria-label="Tutup">${icon('x', 'h-5 w-5')}</button></div><div class="card">${sideHtml()}</div>`;

/* ---------- Riwayat kesalahan & latihan bertopik ---------- */
function reviewBucket(q, pack) {
  if (!q || q.nonKisi || pack?.nonKisi) return null;
  if (['TWK', 'TIU', 'TKP'].includes(q.category)) return 'SKD_' + q.category;
  const bucket = bucketOfId[q.id] || pack.skbBucket || pack.group;
  return bucket?.startsWith('SKB_') ? bucket : null;
}
function isScoredTryout(pack = {}) {
  return ['SKD', 'SKB'].includes(pack.mode) && !pack.nonKisi && !pack.noHistory &&
    !pack.adaptive && (!pack.plan || pack.planPhase === 'final');
}

function examIssues() {
  return exam.qs.flatMap((q, i) => {
    const bucket = reviewBucket(q, exam.pack);
    if (!bucket) return [];
    const answer = exam.answers[i], time = exam.spent[i];
    const isDk = !!(exam.dontKnow && exam.dontKnow[i]);
    const score = (answer === null || isDk) ? 0 : q.scores[answer];
    const slow = !isDk && answer !== null && isSlowSkdQuestion(q, time);
    if (score === 5 && !exam.doubts[i] && !slow && !isDk) return [];
    return [{ id: q.id, bucket, no: i + 1, sub: q.sub, fam: q.fam || '', score, empty: answer === null && !isDk, dontKnow: isDk, doubt: exam.doubts[i], slow, time }];
  });
}

function reviewConcept(i) { return JSON.stringify([i.sub, i.fam || '']); }

function issueWeight(i) { return 5 - i.score + (i.dontKnow ? 3 : 0) + Number(i.doubt) + 2 * Number(i.slow); }

function mergeBucketReview(bucket, weakIssues, cleanConcepts = [], at = Date.now(), keepPrevious = false) {
  if (!bucket) return;
  const previous = reviews[bucket] || {};
  const nextAt = Math.max(at, (previous.at || 0) + 1);
  const cleared = { ...previous.cleared };
  const weakConcepts = new Set(weakIssues.map(reviewConcept));
  if (!keepPrevious) cleanConcepts.forEach(key => {
    const hasHistory = previous.issues?.some(item => reviewConcept(item) === key);
    if (hasHistory && !weakConcepts.has(key)) cleared[key] = nextAt;
  });
  const saved = ((previous.issues || []).filter(i => (keepPrevious ? !weakIssues.some(w => w.id === i.id) : !weakConcepts.has(reviewConcept(i))) &&
    (cleared[reviewConcept(i)] || 0) < (i.at || previous.at || 1)))
    .concat(weakIssues.map(i => ({ ...i, at: nextAt })))
    .sort((a, b) => b.at - a.at || issueWeight(b) - issueWeight(a)).slice(0, 120);
  reviews[bucket] = { at: nextAt, issues: saved, cleared };
}

function saveReview() {
  const diag = isPlanDiagnosticPack(exam.pack);
  const allQuestions = diag || isScoredTryout(exam.pack);
  const buckets = new Set(exam.qs.filter((_, i) => allQuestions || exam.visible.has(i) || Number.isInteger(exam.answers[i]))
    .map(q => reviewBucket(q, exam.pack)).filter(Boolean));
  if (!buckets.size || (!allQuestions && exam.answers.every(a => a === null))) return;
  const issues = examIssues();
  const baseAt = exam.finishedAt || Date.now();
  buckets.forEach(bucket => {
    const weak = issues.filter(i => i.bucket === bucket && (!i.empty || allQuestions || (!exam.pack.adaptive && exam.visible.has(i.no - 1))));
    const cleanConcepts = [];
    exam.qs.forEach((q, i) => {
      if (reviewBucket(q, exam.pack) !== bucket || exam.answers[i] === null || (exam.dontKnow && exam.dontKnow[i])) return;
      if (q.scores[exam.answers[i]] === 5) cleanConcepts.push(reviewConcept(q));
    });
    // Uji ulang memakai butir baru. Jawaban benar tidak menghapus catatan
    // soal lama yang kebetulan memiliki subtopik atau keluarga yang sama.
    mergeBucketReview(bucket, weak, cleanConcepts, baseAt, Boolean(exam.pack.patternRecheck));
  });
  store.set(REVIEW_KEY, reviews);
}

function reviewIssues(scope) {
  if (scope === 'sesi') return examIssues();
  const selected = targetPreference().bucket;
  return Object.entries(reviews).flatMap(([bucket, rec]) => {
    const include = scope === 'ALL'
      ? bucket.startsWith('SKD_') || !selected || bucket === selected
      : scope === bucket || (scope === 'SKD' && bucket.startsWith('SKD_'));
    return include ? rec.issues : [];
  });
}

function weaknessQuestions(scope, number) {
  const topics = new Map(), bankIndex = planQIndex();
  for (const issue of reviewIssues(scope)) {
    if (number && issue.no !== number) continue;
    const key = JSON.stringify([issue.bucket, issue.sub, issue.fam]);
    const topic = topics.get(key) || { ...issue, weight: 0, sources: new Set() };
    topic.weight += issueWeight(issue);
    const source = bankIndex.get(questions.resolve(issue.id));
    if (source) topic.sources.add(questions.key(source));
    topics.set(key, topic);
  }
  const orderedTopics = [...topics.values()].sort((a, b) => b.weight - a.weight);
  const used = new Set(), selected = [];
  let active = 0;
  for (const topic of orderedTopics) {
    const fresh = shuffle(activeBank(topic.bucket)).filter(q => !seenBefore(q) && !topic.sources.has(questions.key(q)));
    const preferred = fresh.filter(q => topic.fam && q.fam === topic.fam);
    const sameSub = fresh.filter(q => q.sub === topic.sub);
    const set = selectQuestions(preferred.concat(sameSub), number ? 1 : 4, used);
    if (!set.length) continue;
    selected.push(...set);
    set.forEach(q => used.add(questions.key(q)));
    if (++active === 3) break;
  }
  return selected;
}

function issueLabel(i) {
  return [i.empty ? 'Kosong' : i.score < 5 ? (i.bucket === 'SKD_TKP' ? `TKP ${i.score}/5` : 'Salah') : '',
  i.doubt ? 'Ragu' : '', i.slow ? `Lambat (${fmtClock(i.time)})` : ''].filter(Boolean).join(' · ');
}

function reviewSummary(scope) {
  const list = reviewIssues(scope);
  if (!list.length) return '';
  const slow = list.filter(i => i.slow).sort((a, b) => b.time - a.time);
  const slowRows = slow.map(i => {
    const q = scope === 'sesi' ? exam.qs[i.no - 1] : planQIndex().get(questions.resolve(i.id));
    return `<li class="mt-2 text-sm"><b>Soal ${i.no} · ${esc(i.sub)} · ${fmtClock(i.time)}</b>
      ${scope === 'sesi' ? `<button type="button" class="link link-primary" onclick="$('#dlg-result').close(); App.goto(${i.no - 1})">Buka soal</button>
        <button type="button" class="link link-primary" onclick="App.startWeakness('sesi', ${i.no})">Coba soal sejenis</button>` : ''}
      ${q?.trick ? `<p>${questionText(q, formatOptionReferences(q, q.trick))}</p>` : ''}</li>`;
  }).join('');
  return `<div class="rounded-xl border border-base-300 p-3">
    <h4 class="font-extrabold">Latihan berikutnya</h4>
    <p class="text-sm text-base-content/70">${list.length} soal perlu ditinjau · ${slow.length} soal melewati batas latihan (TWK ${SKD_REVIEW_SECONDS.TWK} dtk, TIU ${SKD_REVIEW_SECONDS.TIU} dtk)</p>
    ${slowRows ? `<details class="mb-2"><summary class="cursor-pointer text-sm font-bold">Lihat soal lambat dan cara cepat</summary><ul>${slowRows}</ul></details>` : ''}
    ${scope !== 'sesi' ? `<details class="mb-2"><summary class="cursor-pointer text-sm font-bold">Lihat kelemahan yang belum dikuasai</summary><ul>${list.slice().sort((a, b) => issueWeight(b) - issueWeight(a)).map(i =>
    `<li class="mt-1 text-sm"><b>${esc(i.sub)}</b> · ${issueLabel(i)}</li>`).join('')}</ul></details>` : ''}
    <button type="button" class="btn btn-primary btn-sm mt-2" onclick="App.startWeakness('${scope}')">Latih 3 kelemahan saya</button>
  </div>`;
}

/* ---------- Dasbor profil ---------- */
const PROFILE_SECTIONS = {
  TWK: { label: 'Wawasan Kebangsaan', target: SKD_SECTION_TARGETS.TWK, accent: 'twk' },
  TIU: { label: 'Intelegensia Umum', target: SKD_SECTION_TARGETS.TIU, accent: 'tiu' },
  TKP: { label: 'Karakteristik Pribadi', target: SKD_SECTION_TARGETS.TKP, accent: 'tkp' }
};
const profileStamp = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function profileChart(points, max, target, label, compact = false) {
  const width = compact ? 232 : 584, height = compact ? 82 : 175;
  const left = compact ? 12 : 42, right = width - 18, top = 9, bottom = height - (compact ? 8 : 24);
  const x = i => points.length === 1 ? (left + right) / 2 : left + (right - left) * i / (points.length - 1);
  const y = value => bottom - (bottom - top) * Math.max(0, Math.min(max, value)) / max;
  const xy = points.map((p, i) => `${x(i)},${y(p.score)}`).join(' ');
  const grid = [0, 0.5, 1].map(r => {
    const value = Math.round(r * max), at = y(value);
    return `<path class="pf-gridline" d="M${left} ${at}H${right}"/>${compact ? '' : `<text x="2" y="${at + 4}">${value}</text>`}`;
  }).join('');
  const marks = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.score)}" r="${compact ? 3.2 : 4.5}" class="${p.repeated ? 'pf-mark pf-mark-repeat' : 'pf-mark'}">
    <title>Percobaan ${p.no} · ${esc(p.detail || p.score + '/' + max)}</title></circle>
    ${compact ? '' : `<text x="${x(i)}" y="${height - 6}" text-anchor="middle">${p.no}</text>`}`).join('');
  return `<svg class="pf-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}: ${points.map(p => p.score).join(', ')} dari ${max}">
    ${grid}<path class="pf-goal" d="M${left} ${y(target)}H${right}"/>
    <polyline class="pf-line" points="${xy}"/>${marks}</svg>`;
}

function profileTopics(scope) {
  const counts = new Map();
  for (const issue of reviewIssues(scope)) {
    const row = counts.get(issue.sub) || { label: issue.sub, weight: 0, count: 0 };
    row.count++;
    row.weight += issueWeight(issue);
    counts.set(issue.sub, row);
  }
  return [...counts.values()].sort((a, b) => b.weight - a.weight || b.count - a.count);
}

const isSkdHistory = run => /^SKD_(FULL|TWK|TIU|TKP)$/.test(run?.group) && !run.measureDay && !run.blindSkd && !run.patternRecheck && !run.packKey?.startsWith('HARIINI-') && run.packKey !== skdBlindTest.key &&
  (!run.packKey?.startsWith('PLAN-') || run.max === 550 && !run.planningDiagnostic) && validTimestamp(run.date) &&
  run.max > 0 && Number.isFinite(run.score) && run.score >= 0 && run.score <= run.max;
function skdTryoutRuns() {
  const runs = examHistory.filter(isSkdHistory);
  const signature = r => JSON.stringify([r.group, r.date, r.score, r.max]);
  const recorded = new Map(runs.map((run, i) => [signature(run), i]));
  for (const [packKey, rec] of Object.entries(results)) {
    const coverage = skdCoveragePacks.seriesKey.exec(packKey);
    const group = coverage?.[1] || /^(SKD_(?:FULL|TWK|TIU|TKP))-\d+$/.exec(packKey)?.[1];
    const last = rec?.last || rec?.best;
    if (!group || !last) continue;
    const row = {
      ...last, date: last.date ?? (rec.dateReset ? rec.prevDate : null),
      group, packKey, packTitle: coverage ? (group === 'SKD_FULL' ? 'SKD' : group.slice(4)) + ' Cakupan Pola ' + coverage[2]
        : group === 'SKD_FULL' ? 'Tryout Paket ' + packKey.split('-')[1] : packKey.slice(4).replace('-', ' Paket '), legacy: true
    };
    if (!isSkdHistory(row)) continue;
    const sig = signature(row), i = recorded.get(sig);
    if (i !== undefined) {
      const prior = runs[i];
      if (Array.isArray(row.weak) && (!Array.isArray(prior.weak) ||
        (row.weakComplete && !prior.weakComplete) || row.weak.length > prior.weak.length)) {
        runs[i] = { ...prior, weak: row.weak, weakComplete: row.weakComplete };
      }
      continue;
    }
    recorded.set(sig, runs.length);
    runs.push(row);
  }
  return runs.sort((a, b) => a.date - b.date);
}

// Diagnostik memberi bukti pola, tetapi tidak dihitung pada tren skor CAT.
function skdCoverageRuns() {
  return [...skdTryoutRuns(), ...examHistory.filter(r => (r.measureDay || r.planningDiagnostic || r.blindSkd || r.patternRecheck) && r.patternResults && validTimestamp(r.date))]
    .sort((a,b) => a.date - b.date);
}

function skdSectionSeries(cat, runs) {
  return runs.flatMap(run => {
    if (run.empty > 0 && !completedAttempt(run)) return [];
    const part = run.parts?.[cat] || (run.group === 'SKD_' + cat ? run : null);
    if (!part || !(part.max > 0) || !Number.isFinite(part.score) || part.score < 0 || part.score > part.max) return [];
    return [{
      points: part.score, max: part.max, score: Math.round(part.score / part.max * 100),
      detail: `${part.score}/${part.max} · ${run.group === 'SKD_FULL' ? 'SKD lengkap' : 'Khusus ' + cat}`,
      repeated: !independentTryout(run)
    }];
  }).slice(-7).map((item, i) => ({ ...item, no: i + 1 }));
}

function profileSectionCard(key, runs, { open = false, group = 'profile-skills', includeTopicDetails = true, evidence = runs } = {}) {
  const section = PROFILE_SECTIONS[key], max = FULL_MIX[key] * 5;
  const series = skdSectionSeries(key, runs);
  const latest = series.at(-1);
  const target = Math.round(section.target / max * 100);
  const content = `<span class="pf-card-top">
      <span><strong class="pf-skill-title">${key}</strong><span class="pf-caption block">${section.label}</span></span>
      ${includeTopicDetails ? icon('arrowR', 'pf-skill-chevron h-4 w-4') : ''}
    </span>
    <span class="pf-skill-score block">${latest ? fmtNum(latest.score) + '%' : '—'}</span>
    ${latest ? `<span class="pf-caption block">${esc(latest.detail)} · target ${target}%</span>` : ''}
    ${series.length ? profileChart(series, 100, target, 'Tren ' + key, true)
      : '<span class="pf-skill-empty block">Belum ada nilai tryout</span>'}`;
  if (!includeTopicDetails) return `<article class="pf-skill pf-tone-${section.accent}">${content}
    <a class="pf-text-btn" href="#/progres/peta/SKD/${key}">Peta belajar ${key}</a></article>`;
  return `<details class="pf-skill pf-tone-${section.accent} pf-skill-dropdown" name="${group}"${open ? ' open' : ''}>
    <summary class="pf-skill-summary" aria-label="Rincian topik ${key}">${content}
      <span class="pf-text-btn">Rincian topik ${key}</span>
    </summary>
    <div class="pf-skill-content">${skdTopicDetails(key, evidence)}</div>
  </details>`;
}

function skdLegacyWeaknesses(cat, runs, missing) {
  const notes = new Map();
  if (!missing.size) return notes;
  const bucket = 'SKD_' + cat;
  const name = sub => MateriVisual.clean(sub).toLowerCase().trim();
  const summaries = runs.flatMap(run => Array.isArray(run.weak) ? run.weak.filter(row => row &&
    (row.cat === cat || (!row.cat && run.group === bucket)) &&
    (row.empty > 0 || row.pct < 80) && !kisi2026.NON_KISI_TOPIC_IDS.has(row.materiId)) : []);
  if (summaries.length) {
    const wanted = new Set(summaries.map(row => name(row.sub)));
    const types = new Map();
    // Rincian lama hanya menyimpan label. Gabungkan jika label menunjuk satu kompetensi aktif.
    for (const q of BANK[bucket] || []) {
      const label = name(q.sub);
      if (!wanted.has(label) || q.nonKisi || archivedQuestions.has(q.id)) continue;
      const skill = kisi2026.skill(q, bucket);
      if (!skill) continue;
      if (!types.has(label)) types.set(label, skill);
      else if (types.get(label) !== skill) types.set(label, null);
    }
    for (const q of NON_KISI_BANK) {
      if (q.category === cat) types.delete(name(q.sub));
    }
    for (const row of summaries.reverse()) {
      const skill = types.get(name(row.sub));
      if (!missing.has(skill) || notes.has(skill)) continue;
      notes.set(skill, {
        legacyLabel: row.sub, legacyEmpty: row.empty,
        legacyPct: Number.isFinite(row.pct) ? row.pct : null
      });
    }
  }

  const problemIds = [
    ...reviewIssues(bucket).filter(issue => issue.empty || issue.dontKnow || issue.score < 5).map(issue => issue.id),
    ...Object.entries(wrongMap || {}).filter(([, item]) => item && (!item.bucket || item.bucket === bucket) && item.lastScore !== 5).map(([id]) => id)
  ];
  if (!problemIds.length) return notes;
  const index = planQIndex();
  for (const id of new Set(problemIds.map(questions.resolve))) {
    const q = index.get(id);
    if (!q || q.category !== cat || q.nonKisi || archivedQuestions.has(id) || kisi2026.nonKisiReason(q, bucket)) continue;
    const skill = kisi2026.skill(q, bucket);
    if (!missing.has(skill)) continue;
    const note = notes.get(skill) || {};
    note.savedIssues = (note.savedIssues || 0) + 1;
    notes.set(skill, note);
  }
  return notes;
}

function skdTopicOverview(cat, runs, history = skdPatternHistory(cat, runs).history) {
  const totals = new Map();
  // Gunakan jawaban yang sama dengan rincian pola, termasuk setelah uji ulang.
  // Agregat lama hanya menambah bagian topik yang tidak punya rincian per soal.
  for (const [id, seen] of history) {
    const skill = skdPatterns.get(id).skill;
    const row = totals.get(skill) || { score: 0, max: 0, empty: 0, unattributed: 0 };
    const sample = patternScore([...seen.latest.values()]);
    row.score += sample.score; row.max += sample.max; row.empty += sample.empty;
    if (!seen.independent) row.practice = true;
    totals.set(skill, row);
  }
  for (const run of runs.filter(r => r.skills?.[cat]).slice(-progressTools.skillWindow)) {
    const detailed = new Map();
    for (const [id, , value] of run.patternResults?.[cat] || []) {
      const pattern = skdPatterns.get(id);
      if (pattern?.cat !== cat) continue;
      const data = detailed.get(pattern.skill) || [];
      data.push(value);
      detailed.set(pattern.skill, data);
    }
    for (const [skill, [score, max, empty]] of Object.entries(run.skills[cat])) {
      const known = patternScore(detailed.get(skill) || []);
      if (known.max >= max || known.score > score || known.empty > empty) continue;
      const row = totals.get(skill) || { score: 0, max: 0, empty: 0, unattributed: 0 };
      if (run.assisted || run.strict === false) row.practice = true;
      row.score += score - known.score; row.max += max - known.max; row.empty += empty - known.empty;
      row.unattributed += (max - known.max) / 5;
      totals.set(skill, row);
    }
  }
  const missing = new Set(skdStudy.syllabus[cat].map(([skill]) => skill).filter(skill => !totals.has(skill)));
  const notes = skdLegacyWeaknesses(cat, runs, missing);
  return skdStudy.syllabus[cat].map(([skill, title, ...ids]) => {
    const row = totals.get(skill);
    const note = notes.get(skill);
    const material = ids.map(id => RETIRED_SKD_TOPICS.get(id) || id).find(id => MATERI.some(t => t.id === id && t.group === cat));
    const pct = row ? Math.round(row.score / row.max * 100) : null;
    const status = !row ? (note ? 'weak' : 'unseen') : row.score / row.max < 0.8 ? 'weak' : row.max / 5 - row.empty >= 5 && !row.practice ? 'ready' : 'sample';
    return { ...row, ...note, skill, title, material, pct, status };
  });
}

function skdPatternPools(cat) {
  const pools = new Map();
  const bucket = 'SKD_' + cat;
  const reserved = new Set(reservedFinalKeys());
  const keys = new Set();
  function include(q) {
    const pattern = skdPatterns.of(q, cat);
    if (!pattern || !questions.valid(q) || !isActiveQuestion(q) || q.pendingReview || workshopOwners.has(q.id)) return;
    const key = questions.key(q);
    if (keys.has(key) || reserved.has(key)) return;
    keys.add(key);
    if (!pools.has(pattern.id)) pools.set(pattern.id, []);
    pools.get(pattern.id).push(q);
  }
  activeBank(bucket).forEach(include);
  MATERI.filter(t => t.group === cat).forEach(t => t.coverageStudy?.forEach(st => st.quiz.forEach(include)));
  for (const set of TRIK_THEMES['TRIK_' + cat]?.sets || []) set.questions.forEach(include);
  if (cat === 'TIU') activeBank('TIU_PENGAYAAN').forEach(include);
  if (cat === 'TIU') MATERI.filter(t => t.theme === 'Pola TIU').forEach(t => {
    t.patterns?.forEach(step => step.quiz.forEach(include));
  });
  return pools;
}

function patternScore(points) {
  const max = points.length * 5;
  return {
    count: points.length, correct: points.filter(score => score === 5).length,
    empty: points.filter(score => score == null).length, max,
    score: points.reduce((sum, score) => sum + (score ?? 0), 0)
  };
}

function skdPatternHistory(cat, runs) {
  const history = new Map(), covered = new Map();
  for (const run of runs) {
    const session = new Map();
    for (const [id, questionId, score] of run.patternResults?.[cat] || []) {
      const pattern = skdPatterns.get(id);
      if (pattern?.cat !== cat) continue;
      const group = session.get(id) || new Map();
      group.set(questions.resolve(questionId), score);
      session.set(id, group);
    }
    for (const [id, answers] of session) {
      const row = history.get(id) || { latest: new Map(), sessions: [] };
      row.sessions.push({ run, answers, result: patternScore([...answers.values()]) });
      history.set(id, row);
      const skill = skdPatterns.get(id).skill;
      covered.set(skill, (covered.get(skill) || 0) + answers.size);
    }
  }
  // Sesi pola lain tidak boleh menggeser bukti terakhir untuk pola ini.
  for (const [id, row] of history) {
    const independent = row.sessions.filter(({ run, result }) => run.strict && !run.assisted &&
      (!run.patternRecheck || run.patternRecheck === id && run.fresh === result.count && result.max === run.max && !result.empty));
    row.independent = independent.length > 0;
    const selected = row.independent ? independent : row.sessions;
    const reset = independent.findLastIndex(({ run, result }) => run.patternRecheck === id && result.count >= 5);
    row.samples = selected.slice(Math.max(0, reset, selected.length - progressTools.skillWindow));
    if (reset >= 0) row.recheckedAt = selected[reset].run.date;
    for (const { answers } of row.samples) {
      for (const [key, score] of answers) row.latest.set(key, score);
    }
  }
  return { history, covered };
}

function patternAssessment(seen, notes = []) {
  const result = patternScore(seen ? [...seen.latest.values()] : []);
  const pending = notes.filter(n => !seen?.recheckedAt || n.at > seen.recheckedAt);
  let status = skdPatternStatus(result, pending.length);
  if (status.key === 'ready' && (!seen.independent || result.count - result.empty < 5)) {
    status = { key: 'sample', label: !seen.independent ? 'Perlu uji mandiri' : 'Perlu lebih banyak jawaban' };
  }
  return { result, status, priorIssues: notes.length };
}

function skdPatternLink(pattern) {
  return skdTopicRoute(pattern.cat, pattern.skill) + '/pola-' + encodeURIComponent(pattern.id);
}

function questionPatternHTML(q, currentLesson = null) {
  if (q.nonKisi) return '';
  const skbBucket = bucketOfId[q.id];
  if (skbBucket?.startsWith('SKB_') && kisi2026.inScope(q, skbBucket)) {
    const { topic, name } = skbQuestionMapping(q, skbBucket);
    return `<p class="px-3 pt-2 text-sm text-base-content/75">${esc(topic)} › <b>${esc(name)}</b></p>`;
  }
  if (!['TWK', 'TIU', 'TKP'].includes(q.category)) return '';
  const pattern = skdPatterns.of(q);
  if (!pattern) return '';
  const topic = skdStudy.syllabus[pattern.cat].find(([skill]) => skill === pattern.skill)?.[1];
  const title = currentLesson
    ? `<b>${esc(pattern.title)}</b>`
    : `<a class="link link-primary font-bold" href="${skdPatternLink(pattern)}" onclick="App.leaveToMateri()">${esc(pattern.title)}</a>`;
  return `<p class="px-3 pt-2 text-sm text-base-content/75">${esc(topic)} › ${skdPatternGroupPath(pattern.id)}${title}</p>`;
}

function skdPatternScoreLabel(cat, result) {
  const label = cat === 'TKP'
    ? `${result.score}/${result.max} poin dari ${result.count} soal`
    : `${result.correct}/${result.count} benar`;
  return label + (result.empty ? ` · ${result.empty} kosong` : '');
}

function skdPatternStatus(result, priorIssues = 0) {
  if (priorIssues) return { key: 'weak', label: 'Perlu ditinjau' };
  if (!result.count) return { key: 'unseen', label: 'Belum terukur' };
  if (result.score / result.max < 0.8) return { key: 'weak', label: 'Perlu dilatih' };
  if (result.count < 5) return { key: 'sample', label: 'Perlu lebih banyak bukti' };
  return { key: 'ready', label: 'Cukup mahir' };
}

function skdPatternPreviousIssues(cat, history) {
  const bucket = 'SKD_' + cat;
  const ids = new Map();
  for (const issue of reviewIssues(bucket)) {
    if (issue.empty || issue.dontKnow || issue.score < 5) ids.set(questions.resolve(issue.id), issue.at || 0);
  }
  for (const [id, item] of Object.entries(wrongMap || {})) {
    if (item && (!item.bucket || item.bucket === bucket) && item.lastScore !== 5) {
      const key = questions.resolve(id);
      ids.set(key, Math.max(ids.get(key) || 0, item.wrongAt || 0));
    }
  }
  const notes = new Map();
  if (!ids.size) return notes;
  const index = planQIndex();
  const tryoutDates = new Map();
  const sessions = new Set([...history.values()].flatMap(row => row.sessions.map(({ run }) => run)));
  for (const run of sessions) {
    for (const [, id] of run.patternResults?.[cat] || []) tryoutDates.set(id, Math.max(run.date, tryoutDates.get(id) || 0));
  }
  for (const [id, at] of ids) {
    const q = index.get(id);
    if (!isActiveQuestion(q)) continue;
    const pattern = skdPatterns.of(q, cat);
    if (!pattern || (tryoutDates.has(id) && at <= tryoutDates.get(id))) continue;
    const list = notes.get(pattern.id) || [];
    list.push({ q, at });
    notes.set(pattern.id, list);
  }
  return notes;
}

function resultPatternsHTML(run, field, live = false) {
  if (!/^SKD_(?:FULL|TWK|TIU|TKP)$/.test(field) && !(live && run?.patternResults && field !== 'NON_KISI')) return '';
  if (!run?.patternResults) return '<p class="text-sm text-base-content/70">Rincian pola sesi ini tidak tersedia.</p>';
  const issues = new Map();
  if (live && exam?.finished) exam.qs.forEach((q, i) => {
    if (run.practice && exam.answers[i] == null && !exam.dontKnow?.[i]) return;
    if (exam.answers[i] != null && q.scores[exam.answers[i]] === 5) return;
    const pattern = ['TWK', 'TIU', 'TKP'].includes(q.category) && skdPatterns.of(q);
    if (!pattern) return;
    const indexes = issues.get(pattern.id) || [];
    indexes.push(i);
    issues.set(pattern.id, indexes);
  });
  const groups = Object.entries(skdStudy.syllabus).map(([cat, topics]) => {
    const { history, covered } = skdPatternHistory(cat, [run]);
    const sections = topics.map(([skill, title]) => {
      const patterns = skdPatterns.entries.filter(p => p.cat === cat && p.skill === skill && history.has(p.id));
      const total = run.skills?.[cat]?.[skill]?.[1] / 5 || 0;
      const unspecified = Math.max(0, total - (covered.get(skill) || 0));
      if (!patterns.length && !unspecified) return '';
      return `<section class="pt-2">
        <h5 class="text-sm font-extrabold">${esc(title)}</h5>
        <ul>${patterns.map(pattern => {
          const { result } = history.get(pattern.id).sessions[0];
          return `<li class="flex flex-wrap items-center justify-between gap-2 py-1 text-sm">
            <span>${esc(pattern.title)} · ${skdPatternScoreLabel(cat, result)}</span>
            ${result.score / result.max < 0.8 ? `<a class="link link-primary" href="${skdPatternLink(pattern)}"
              onclick="${live ? 'App.leaveToMateri()' : "$('#dlg-pack-detail')?.close(); $('#dlg-profile')?.close()"}">Pelajari</a>` : ''}
            ${issues.has(pattern.id) ? `<div class="flex w-full flex-wrap items-center gap-2 text-xs">Tinjau soal ${issues.get(pattern.id).map(i =>
              `<button type="button" class="link link-primary" onclick="$('#dlg-result').close(); App.goto(${i})" aria-label="Tinjau soal ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
          </li>`;
        }).join('')}</ul>
        ${unspecified ? `<p class="text-xs text-base-content/70">${unspecified} soal tanpa rincian pola</p>` : ''}
      </section>`;
    }).join('');
    return sections ? `<div class="rounded-xl border border-base-300 px-3 py-2"><b>${cat}</b>${sections}</div>` : '';
  }).join('');
  return groups ? `<details class="ui-result-details"><summary>Hasil per pola pada sesi ini</summary>
    <div class="space-y-2">${groups}</div></details>` : '';
}

function skdPatternDetails(topic, cat, catalog, history, notes, unattributed) {
  const order = ['weak', 'sample', 'ready', 'unseen'];
  const items = catalog.map(pattern => {
    const seen = history.get(pattern.id);
    return { pattern, seen, ...patternAssessment(seen, notes.get(pattern.id)) };
  }).sort((a, b) => order.indexOf(a.status.key) - order.indexOf(b.status.key));
  const weak = items.filter(item => item.status.key === 'weak').length;
  if (!items.length && !unattributed) return '';
  return `<details class="pf-pattern-disclosure">
    <summary>Rincian pola ${esc(topic.title)} <small>${items.length} pola${weak ? ' · ' + weak + ' perlu dilatih' : ''}</small></summary>
    ${unattributed ? `<p class="pf-caption">${unattributed} soal pada topik ini tanpa rincian pola.</p>` : ''}
    <div class="pf-pattern-list">${items.map(({ pattern, result, seen, priorIssues, status }) => `
      <article class="pf-pattern-card" data-pattern-status="${status.key}">
        <div><b>${esc(pattern.title)}</b>${skdPatternGroup(pattern.id) ? `<small>${esc(skdPatternGroup(pattern.id).title)}</small>` : ''}<small>${status.label}${result.count ? ' · ' + skdPatternScoreLabel(cat, result) : ''}</small>
          ${pattern.total ? `<small>${pattern.total} soal latihan</small>` : ''}
          ${priorIssues ? `<small>${priorIssues} catatan dari sesi sebelumnya</small>` : ''}</div>
        <div class="pf-pattern-actions">
          <a class="btn ui-package-result" href="${skdPatternLink(pattern)}" onclick="$('#dlg-profile')?.close()">${pattern.chapter == null ? 'Buka materi terkait' : 'Pelajari pola'}</a>
          ${pattern.fresh ? `<button type="button" class="btn btn-primary" data-pattern-id="${escText(pattern.id)}" onclick="App.startPatternPractice(this.dataset.patternId)">Latih soal baru (${pattern.fresh})</button>`
            : '<small>Soal baru belum tersedia</small>'}
          ${priorIssues ? `<button type="button" class="btn ui-package-result" data-pattern-id="${escText(pattern.id)}" onclick="App.openPatternMistakes(this.dataset.patternId)">Tinjau catatan (${priorIssues})</button>` : ''}
          ${['weak','sample'].includes(status.key) || seen?.sessions.some(session => session.run.patternRecheck) ? patternRecheckActions(pattern.id) : ''}
        </div>
        ${patternRecheckEvidence(seen?.sessions)}
        ${seen ? `<details class="pf-pattern-sessions">
          <summary>Riwayat pengerjaan (${seen.sessions.length})</summary>
          ${seen.sessions.slice().reverse().map(({ run, result }) => `
            <button type="button" class="link link-primary" data-session-id="${escText(run.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)">
              ${esc(run.packTitle || (run.group === 'SKD_FULL' ? 'SKD lengkap' : 'Khusus ' + cat))} · ${esc(profileStamp.format(run.date))}
              <small>${skdPatternScoreLabel(cat, result)}</small>
            </button>`).join('')}
        </details>` : ''}
      </article>`).join('')}</div>
  </details>`;
}

function skdTopicDetails(cat, runs) {
  const scope = 'SKD_' + cat;
  const { history } = skdPatternHistory(cat, runs);
  const rows = skdTopicOverview(cat, runs, history);
  const pools = skdPatternPools(cat);
  const notes = skdPatternPreviousIssues(cat, history);
  const catalog = skdPatterns.entries.filter(entry => entry.cat === cat).map(entry => {
    const pool = pools.get(entry.id) || [];
    return { ...entry, total: pool.length, fresh: pool.filter(q => !seenBefore(q)).length };
  });
  const heading = { weak: 'Perlu diperkuat', ready: 'Cukup mahir', sample: 'Perlu lebih banyak bukti', unseen: 'Belum ada penilaian topik' };
  const grouped = Object.entries(heading).map(([status, title]) => {
    const items = rows.filter(row => row.status === status).sort((a, b) => (a.pct ?? a.legacyPct ?? 101) - (b.pct ?? b.legacyPct ?? 101));
    if (!items.length) return '';
    return `<section class="pf-insight-topics" data-status="${status}"><h5>${title}</h5>
      <ul>${items.map(row => `<li class="pf-pattern-topic">
        <div class="pf-pattern-topic-head"><div><b>${esc(row.title)}</b>
          ${row.max ? `<small>${row.pct}% · ${row.score}/${row.max} poin dari ${row.max / 5} soal${row.empty ? ` · ${row.empty} kosong` : ''}</small>` : ''}
          ${row.legacyLabel ? `<small>Tryout lama · ${esc(row.legacyLabel)}${row.legacyPct == null ? '' : ` · ${row.legacyPct}%`}${row.legacyEmpty ? ` · ${row.legacyEmpty} kosong` : ''}</small>` : ''}
          ${row.savedIssues ? `<small>${row.savedIssues} soal perlu ditinjau</small>` : ''}
        </div>
        ${row.material && status !== 'ready' ? `<a class="btn ui-package-result" href="${skdTopicRoute(cat, row.skill)}" onclick="$('#dlg-profile')?.close()">Pelajari</a>` : ''}</div>
        ${skdPatternDetails(row, cat, catalog.filter(pattern => pattern.skill === row.skill), history, notes, row.unattributed)}
      </li>`).join('')}</ul></section>`;
  }).join('');
  return `${grouped}
    ${rows.some(row => row.max) ? `<p class="pf-caption mt-2">${patternEvidenceInfo}</p>` : ''}
    <div class="pf-insight-actions">
      <a class="btn btn-primary" href="#/skd/${cat}" onclick="$('#dlg-profile')?.close()">Buka Tryout ${cat}</a>
      ${reviewIssues(scope).length ? `<button type="button" class="btn ui-package-result" onclick="$('#dlg-profile')?.close(); App.openReview('${scope}')">Latih soal yang perlu diulang</button>` : ''}
    </div>`;
}

function renderSkdInsights(section = '') {
  renderMapping('SKD', section);
}

function skdMappingBranches(runs = skdCoverageRuns()) {
  const counts = new Map();
  for (const q of planQIndex().values()) {
    if (!['TWK', 'TIU', 'TKP'].includes(q.category) || q.blindSkd || archivedQuestions.has(q.id) || q.pendingReview) continue;
    const pattern = skdPatterns.of(q);
    if (pattern) counts.set(pattern.id, (counts.get(pattern.id) || 0) + 1);
  }
  return Object.entries(skdStudy.syllabus).map(([cat, topics]) => {
    const { history } = skdPatternHistory(cat, runs);
    const notes = skdPatternPreviousIssues(cat, history);
    const pools = skdPatternPools(cat);
    const overview = new Map(skdTopicOverview(cat, runs, history).map(row => [row.skill, row]));
    return {
      name: cat, href: '#/skd/' + cat, action: 'Buka Tryout ' + cat,
      topics: topics.map(([skill, name]) => {
        const row = overview.get(skill);
        const leaves = skdPatterns.entries.filter(pattern => pattern.cat === cat && pattern.skill === skill)
          .map(pattern => {
            const seen = history.get(pattern.id);
            return { id: pattern.id, name: pattern.title, href: skdPatternLink(pattern),
              count: counts.get(pattern.id) || 0, ...patternAssessment(seen, notes.get(pattern.id)),
              fresh: (pools.get(pattern.id) || []).filter(q => !seenBefore(q)).length, sessions: seen?.sessions || [] };
          });
        return { name, leaves, row, unattributed: row?.unattributed || 0 };
      })
    };
  });
}

const auditorMapTopics = {
  'standar-etika': 'Standar audit dan etika', 'assurance-consulting': 'Asurans dan konsultansi',
  'rencana-audit': 'Perencanaan audit', grc: 'Tata kelola, risiko, dan pengendalian', fraud: 'Risiko fraud',
  'proses-risiko': 'Proses bisnis dan penilaian risiko', 'penerapan-metode': 'Metodologi pengawasan',
  'buku-audit-kka': 'Buku audit dan KKA', 'perubahan-metode': 'Perubahan metodologi audit'
};

function skbQuestionMapping(q, bucket) {
  const sub = MateriVisual.clean(q.sub || 'Kompetensi teknis');
  const stem = MateriVisual.clean(q.q || '').toLowerCase();
  const skill = bucket === 'SKB_AUDITOR' ? kisi2026.skill(q, bucket) : null;
  const topic = (skill && auditorMapTopics[skill]) || sub;
  let method;
  if (/\b(berapa|hitung|menghitung|perhitungan)\b/.test(stem)) method = 'Hitung besaran atau indikator';
  else if (/kasus|langkah|tindakan|respon|respons|sebaiknya|pilihan terbaik|keputusan|rekomendasi|bukti.{0,18}tepat/.test(stem)) method = 'Tentukan keputusan dari kasus';
  else if (/pasal|undang-undang|ketentuan|peraturan|wewenang|kewenangan|dasar hukum|^uu /.test(stem)) method = 'Terapkan ketentuan dan kewenangan';
  else if (/urutan|tahap|prosedur|setelah|sebelum/.test(stem)) method = 'Tentukan prosedur atau urutan';
  else if (/bedakan|perbedaan|dibanding|bukan|kecuali|tidak termasuk/.test(stem)) method = 'Bedakan konsep dan pengecualian';
  else if (/wacana|bacaan|paragraph|passage|text above|according to/.test(stem)) method = 'Tarik informasi dari bacaan';
  else if (/lengkapilah|complete|error|grammatical|kalimat/.test(stem)) method = 'Pilih bentuk kalimat yang tepat';
  else method = 'Kenali konsep dan penerapannya';
  return { topic, sub, name: sub === topic ? method : `${sub} · ${method}` };
}

function skbPatternResultHTML(state, bucket) {
  if (!skbKeys().includes(bucket) || state.pack.nonKisi || state.pack.psiAuditor) return '';
  const groups = new Map();
  state.qs.forEach((q, i) => {
    if (state.answers[i] != null && q.scores[state.answers[i]] === 5) return;
    if (!kisi2026.inScope(q, bucket)) return;
    const { topic, name } = skbQuestionMapping(q, bucket);
    const label = topic + ' › ' + name;
    const row = groups.get(label) || [];
    row.push(i);
    groups.set(label, row);
  });
  if (!groups.size) return '';
  return `<details class="ui-result-details"><summary>Pola SKB yang perlu ditinjau</summary>
    <ul>${[...groups].map(([label, indexes]) => `<li class="py-1 text-sm"><b>${esc(label)}</b>
      <div class="flex flex-wrap gap-2">Tinjau soal ${indexes.map(i => `<button type="button" class="link link-primary"
        onclick="$('#dlg-result').close(); App.goto(${i})" aria-label="Tinjau soal ${i + 1}">${i + 1}</button>`).join('')}</div></li>`).join('')}</ul></details>`;
}

function skbMappingBranches() {
  const focus = activeSkbBucket();
  const buckets = skbKeys().sort((a, b) => a === 'SKB_AUDITOR' ? -1 : b === 'SKB_AUDITOR' ? 1 : skbMeta(a).short.localeCompare(skbMeta(b).short, 'id'));
  return buckets.map(bucket => {
    const modules = MATERI.filter(t => t.group === 'SKB' && t.skbCategory === bucket.slice(4));
    const byId = new Map(modules.map(t => [t.id, t]));
    const topics = new Map(), materials = new Map();
    for (const q of activeBank(bucket)) {
      const { topic, sub, name } = skbQuestionMapping(q, bucket);
      if (!materials.has(sub)) materials.set(sub, findMateriBySub(sub, '', bucket));
      const material = byId.get(q.materiId) || materials.get(sub);
      const leaves = topics.get(topic) || new Map();
      const leaf = leaves.get(name) || { name, href: material ? '#/materi/' + encodeURIComponent(material.id) : null, count: 0 };
      leaf.count++;
      leaves.set(name, leaf);
      topics.set(topic, leaves);
    }
    const branches = [...topics].map(([name, leaves]) => ({ name, leaves: [...leaves.values()] }));
    if (bucket === 'SKB_AUDITOR') branches.push({ name: 'Tahapan tambahan BPKP', leaves: [
      { name: 'Psikotes Auditor', href: '#/materi/aud-bpkp-psikotes-v72' },
      { name: 'Wawancara Auditor', href: '#/materi/aud-bpkp-wawancara-psikotes-v62' }
    ] });
    return { name: skbMeta(bucket).short, href: !focus || focus === bucket ? '#/skb/' + bucket : '', action: 'Buka paket', topics: branches };
  });
}

function mappingSearch() {
  const query = ($('#study-map-search')?.value || '').trim().toLowerCase();
  const status = $('#study-map-status')?.value || 'all';
  const filtering = Boolean(query || status !== 'all');
  const tree = $('#study-map-tree');
  if (!tree) return;
  const wasSearching = tree.dataset.searching === 'true';
  tree.querySelectorAll('[data-map-branch]').forEach(branch => {
    if (filtering && !wasSearching) branch.dataset.wasOpen = String(branch.open);
    branch.hidden = ![...branch.querySelectorAll('[data-map-topic]')].map(topic => {
      if (filtering && !wasSearching) topic.dataset.wasOpen = String(topic.open);
      const matching = [...topic.querySelectorAll('[data-map-leaf]')].map(leaf => {
        leaf.hidden = (Boolean(query) && !leaf.dataset.mapLeaf.toLowerCase().includes(query)) ||
          (status !== 'all' && leaf.dataset.mapStatus !== status);
        return !leaf.hidden;
      }).some(Boolean);
      const weakTopic = status === 'weak' && topic.dataset.topicStatus === 'weak' &&
        (!query || topic.dataset.topicName.toLowerCase().includes(query));
      const showTopic = matching || weakTopic;
      topic.hidden = !showTopic;
      if (filtering) topic.open = showTopic;
      else if (wasSearching) topic.open = topic.dataset.wasOpen === 'true';
      return showTopic;
    }).some(Boolean);
    if (filtering) branch.open = !branch.hidden;
    else if (wasSearching) branch.open = branch.dataset.wasOpen === 'true';
  });
  tree.dataset.searching = String(filtering);
  $('#study-map-empty').hidden = Boolean(tree.querySelector('[data-map-branch]:not([hidden])'));
}

const patternEvidenceInfo = `Cukup mahir berarti meraih minimal 80% poin dari sedikitnya 5 soal berbeda secara mandiri. Penilaian memakai hingga ${progressTools.skillWindow} sesi terbaru per pola. Uji ulang mandiri yang tuntas pada 5 soal baru memulai penilaian baru. Catatan lama tetap bisa dibuka.`;

function mapLeafHTML(branch, topic, leaf, type) {
  const status = leaf.status, group = type === 'SKD' ? skdPatternGroup(leaf.id) : null;
  return `<li class="study-map-leaf" data-map-leaf="${escText([branch.name, topic.name, group?.title, leaf.name].filter(Boolean).join(' '))}" data-map-status="${status?.key || ''}">
    <div class="map-leaf-copy"><b>${esc(leaf.name)}</b>
      ${group ? `<small>${esc(group.title)}</small>` : ''}
      ${status ? `<span class="map-pattern-status" data-status="${status.key}">${status.label}</span>
        ${leaf.result.count ? `<small>${skdPatternScoreLabel(branch.name, leaf.result)}</small>` : ''}
        ${leaf.priorIssues ? `<small>${leaf.priorIssues} catatan sebelumnya</small>` : ''}` : ''}
      ${leaf.count ? `<small>${fmtNum(leaf.count)} soal</small>` : ''}
    </div>
    <div class="map-leaf-actions">
      ${leaf.href ? `<a class="btn ui-package-result" href="${leaf.href}" aria-label="Pelajari ${escText(leaf.name)}">${type === 'SKD' ? 'Pelajari' : 'Materi terkait'}</a>` : ''}
      ${leaf.fresh ? `<button type="button" class="btn btn-primary" data-pattern-id="${escText(leaf.id)}" onclick="App.startPatternPractice(this.dataset.patternId)">Latih soal baru (${leaf.fresh})</button>` : ''}
      ${leaf.priorIssues ? `<button type="button" class="btn ui-package-result" data-pattern-id="${escText(leaf.id)}" onclick="App.openPatternMistakes(this.dataset.patternId)">Tinjau catatan</button>` : ''}
      ${type === 'SKD' && (['weak','sample'].includes(status?.key) || leaf.sessions?.some(session => session.run.patternRecheck)) ? patternRecheckActions(leaf.id) : ''}
    </div>
    ${type === 'SKD' ? patternRecheckEvidence(leaf.sessions) : ''}
    ${leaf.sessions?.length ? `<details class="map-leaf-sessions"><summary>Riwayat pola (${leaf.sessions.length})</summary>
      ${leaf.sessions.slice().reverse().map(({ run, result }) => `<button type="button" class="link link-primary" data-session-id="${escText(run.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)">${esc(run.packTitle || 'Tryout')} · ${esc(profileStamp.format(run.date))} · ${sessionModeInfo(run)[0]} · ${skdPatternScoreLabel(branch.name, result)}</button>`).join('')}
    </details>` : ''}
  </li>`;
}

function renderMapping(section = '', focusCat = '') {
  const type = String(section).toUpperCase() === 'SKB' ? 'SKB' : 'SKD';
  const branches = type === 'SKD' ? skdMappingBranches() : skbMappingBranches();
  const hasWeakPatterns = type === 'SKD' && branches.some(branch =>
    branch.topics.some(topic => topic.leaves.some(leaf => leaf.status?.key === 'weak')));
  shell('mapping', `
    <section class="study-map">
      <h2 class="progress-section-title">Peta belajar</h2>
      <nav class="study-map-tabs" aria-label="Jenis seleksi">
        ${['SKD', 'SKB'].map(tab => `<a href="#/progres/peta/${tab}" class="btn ${type === tab ? 'btn-primary' : 'btn-outline'}"${type === tab ? ' aria-current="page"' : ''}>${tab}</a>`).join('')}
      </nav>
      <div class="study-map-tools">
        <label for="study-map-search">Cari topik atau pola</label>
        <input id="study-map-search" class="input input-bordered" type="search" oninput="App.mappingSearch()">
        ${type === 'SKD' ? `<label for="study-map-status">Penguasaan</label><select id="study-map-status" class="select select-bordered" onchange="App.mappingSearch()">
          <option value="all">Semua pola</option><option value="weak">Perlu dilatih</option><option value="sample">Bukti masih sedikit</option><option value="ready">Cukup mahir</option><option value="unseen">Belum terukur</option></select>` : '<a href="#/materi/skb" class="btn ui-package-result">Buka materi SKB</a>'}
      </div>
      ${type === 'SKD' ? `<p class="map-evidence-note">${patternEvidenceInfo}</p>` : '<p class="map-evidence-note">Peta kompetensi SKB; penilaian penguasaan per pola belum tersedia.</p>'}
      <div class="progress-context-actions">
        ${hasWeakPatterns ? '<button type="button" class="btn btn-primary" onclick="App.printWeakPatterns()">Cetak pola prioritas</button>' : ''}
        <button type="button" class="btn btn-outline" onclick="App.openVault()">Bank salah &amp; bookmark</button>
        ${reviewIssues('ALL').length ? '<button type="button" class="btn btn-outline" onclick="App.openReview()">Latih kelemahan</button>' : ''}
        ${weakMateriList('ALL').length || reviewIssues('ALL').length ? '<button type="button" class="btn btn-outline" onclick="App.openKelemahanMateri()">Catatan kelemahan</button><button type="button" class="btn btn-outline" onclick="App.clearWeaknessesPrompt()">Reset kelemahan</button>' : ''}
      </div>
      <div class="study-map-root"><b>${type}</b><span>${type === 'SKD' ? 'Subtes → topik → pola' : 'Formasi → topik → pola'}</span></div>
      <div id="study-map-tree" class="study-map-branches">
        ${branches.map(branch => `<details class="study-map-branch" data-map-branch${branch.name === focusCat ? ' open' : ''}>
          <summary><strong>${esc(branch.name)}</strong><small>${branch.topics.length} topik</small></summary>
          <div class="study-map-topics">
            ${branch.topics.map(topic => `<details class="study-map-topic" data-map-topic data-topic-status="${topic.row?.status || ''}" data-topic-name="${escText(branch.name + ' ' + topic.name)}">
              <summary><strong>${esc(topic.name)}</strong><small>${topic.leaves.length} pola${topic.leaves.some(l => l.status?.key === 'weak') ? ' · ' + topic.leaves.filter(l => l.status?.key === 'weak').length + ' perlu dilatih' : ''}</small>
              ${topic.row?.max ? `<small>Topik: ${topic.row.pct}% · ${topic.row.score}/${topic.row.max} poin${topic.row.empty ? ' · ' + topic.row.empty + ' kosong' : ''}</small>` : ''}
              ${topic.row?.legacyLabel ? `<small>Tryout lama: ${esc(topic.row.legacyLabel)}${topic.row.legacyPct == null ? '' : ' · ' + topic.row.legacyPct + '%'}${topic.row.legacyEmpty ? ' · ' + topic.row.legacyEmpty + ' kosong' : ''}</small>` : ''}
              ${topic.row?.status === 'weak' ? '<small>Topik perlu diperkuat</small>' : ''}
              ${topic.row?.savedIssues ? `<small>${topic.row.savedIssues} soal perlu ditinjau</small>` : ''}
              ${topic.unattributed ? `<small>${topic.unattributed} soal tanpa rincian pola</small>` : ''}</summary>
              ${topic.row?.material ? `<a class="link link-primary study-map-branch-action" href="${type === 'SKD' ? skdTopicRoute(branch.name, topic.row.skill) : '#/materi/' + encodeURIComponent(topic.row.material)}">Materi topik</a>` : ''}
              <ul class="study-map-leaves">${topic.leaves.map(leaf => mapLeafHTML(branch, topic, leaf, type)).join('')}</ul>
            </details>`).join('')}
            ${branch.href ? `<a class="link link-primary study-map-branch-action" href="${branch.href}">${branch.action}</a>` : ''}
          </div>
        </details>`).join('')}
      </div>
      <p id="study-map-empty" role="status" hidden>Topik atau pola tidak ditemukan.</p>
    </section>`);
}

function renderProgressStats(scope = 'SKD_FULL') {
  shell('statistik', `<div id="pf-page" class="pfm-wrap" data-progress-stats>
    <section class="pfm-stats-card" aria-label="Statistik Tryout">
      <div id="profile-progress">${profileProgressHTML(scope || 'SKD_FULL', { includeTopicDetails: false })}</div>
    </section>
    <div class="progress-context-actions"><button type="button" class="btn btn-outline" onclick="App.openAnalytics(document.getElementById('profile-score-test')?.value?.split(':')[0] || 'SKD_FULL')">Analitik rinci</button></div>
  </div>`);
}

function signedScore(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + fmtNum(Math.abs(n)); }

function profileMateriRecapHTML() {
  const sumTheme = (label, accent, href, filterFn) => {
    const list = MATERI.filter(t => ['TWK', 'TIU', 'TKP', 'SKD'].includes(t.group) && filterFn(t));
    if (!list.length) return '';
    let stepsDone = 0, stepsTotal = 0, stepCor = 0, stepAns = 0, pracDone = 0, pracPctSum = 0;
    list.forEach(t => {
      const p = lessonProgress(t);
      stepsDone += p.done; stepsTotal += p.total;
      Object.values(lessonEntry(t)?.scores || {}).forEach(sc => {
        stepCor += sc.correct || 0; stepAns += sc.answered || 0;
      });
      const rec = results[editionKey('MATERI-' + t.id, t.edition)]?.last;
      if (rec && rec.max > 0) {
        pracDone++;
        pracPctSum += Math.round((rec.score / rec.max) * 100);
      }
    });
    const avgStep = stepAns ? Math.round((stepCor / stepAns) * 100) : null;
    const avgPrac = pracDone ? Math.round(pracPctSum / pracDone) : null;
    const progPct = stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0;
    const headline = avgPrac != null ? `${avgPrac}%` : (avgStep != null ? `${avgStep}%` : `${progPct}%`);
    const subMetric = avgPrac != null ? 'rata-rata tes/latihan' : (avgStep != null ? 'skor kuis step materi' : 'progres belajar');
    return `<article class="pf-skill pf-tone-${accent}">
      <div class="pf-card-top">
        <div><h4>${esc(label)}</h4><p>${list.length} topik · ${stepsDone}/${stepsTotal} langkah</p></div>
      </div>
      <div class="pf-skill-score">${headline} <span>${subMetric}</span></div>
      <p class="pf-caption">${pracDone ? `${pracDone}/${list.length} tes/latihan topik selesai` : (stepAns ? `${stepCor}/${stepAns} jawaban kuis tepat` : 'Mulai baca & kerjakan kuis step')}</p>
      <a class="pf-text-btn" href="${href}" onclick="$('#dlg-profile')?.close()">Buka ${esc(label)} ${icon('arrowR', 'h-4 w-4')}</a>
    </article>`;
  };

  const themesHtml = [
    sumTheme('Materi Standar', 'twk', '#/materi/skd', t => !t.theme),
    sumTheme('Buku AKURAT!', 'tiu', '#/materi/akurat', t => t.theme === 'AKURAT!'),
    sumTheme('Kurasi E-BOOK', 'tkp', '#/materi/ebook', t => t.theme === 'E-BOOK' || t.theme === 'Pola TIU')
  ].filter(Boolean).join('');

  const subStats = ['TWK', 'TIU', 'TKP'].map(cat => {
    const prefix = `SKD_${cat}-`;
    const recs = Object.entries(results).filter(([k, r]) => k.startsWith(prefix) && r?.last?.max > 0).map(([, r]) => r);
    const bestPct = recs.length ? Math.max(...recs.map(r => Math.round((r.best.score / r.best.max) * 100))) : null;
    return { cat, count: recs.length, bestPct };
  });
  const hots = hotsOverallStats();
  const weakList = weakMateriList('SKD').slice(0, 5);

  return `
    <section class="pf-breakdown" aria-labelledby="profile-materi-title">
      <div class="pf-section-head">
        <div><h3 id="profile-materi-title">Nilai Materi, Latihan Subtes &amp; HOTS!</h3>
          <p>Ringkasan hasil belajar per tema materi (Standar, AKURAT!, E-BOOK), latihan satuan, dan Mode HOTS!.</p></div>
      </div>
      <div class="pf-skills">${themesHtml}</div>
      <div class="pf-overview" style="margin-top:.75rem">
        <div class="pf-kpis" style="grid-template-columns:repeat(auto-fit,minmax(7.2rem,1fr))">
          ${subStats.map(s => `<div><span>Latihan ${s.cat}</span><strong>${s.bestPct != null ? s.bestPct + '%' : '—'}<small> · ${s.count} paket</small></strong></div>`).join('')}
          <div><span>Mode HOTS!</span><strong>${hots.avgPct != null ? hots.avgPct + '%' : '—'}<small> · ${hots.doneSteps}/${hots.totalSteps} step</small></strong></div>
        </div>
      </div>
      ${weakList.length ? `<div class="pf-skill" style="margin-top:.75rem">
        <h4>Topik Materi yang Perlu Diperkuat (Termasuk Kuis Materi &amp; Tes Akhir)</h4>
        <ul class="pf-skb-topics">
          ${weakList.map(w => `<li>
            <span class="min-w-0 flex-1" style="color:var(--pf-ink);white-space:normal">${esc(w.title)} <small style="color:var(--pf-muted)">(${esc(w.source)}${w.pct != null ? ' · ' + w.pct + '%' : ''})</small></span>
            <span class="shrink-0">
              <button type="button" class="link link-primary text-xs font-bold" onclick="$('#dlg-profile')?.close(); App.rangkuman('${esc(w.id)}')">Rangkuman</button> ·
              <button type="button" class="link link-primary text-xs font-bold" onclick="$('#dlg-profile')?.close(); App.startMateriPractice('${esc(w.id)}')">Latih</button>
            </span>
          </li>`).join('')}
        </ul>
        ${reviewIssues('SKD').length ? `<button type="button" class="pf-text-btn" onclick="$('#dlg-profile')?.close(); App.startWeakness('SKD')">⚡ Latih semua kelemahan SKD ${icon('arrowR', 'h-4 w-4')}</button>` : ''}
      </div>` : ''}
    </section>`;
}

function profileProgressHTML(scope = 'SKD_FULL', { includeTopicDetails = true } = {}) {
  const actB = activeSkbBucket();
  const extraHistBuckets = actB ? [] : targetSkbKeys();
  const histBuckets = examHistory.map(r => r.group).filter(g => g && g.startsWith('SKB_') && targetSkbKeys().includes(g));
  const options = Array.from(new Set(['SKD_FULL', ...(actB ? [actB] : extraHistBuckets), ...histBuckets]));
  if (options.includes('SKB_AUDITOR')) options.splice(options.indexOf('SKB_AUDITOR'), 0, 'SKB_AUDITOR:500');
  const selected = options.includes(scope) ? scope : 'SKD_FULL';
  scope = selected.split(':')[0];
  const isSkd = scope === 'SKD_FULL';
  const skdRuns = isSkd ? skdTryoutRuns() : [];
  const max = isSkd ? 550 : selected === 'SKB_AUDITOR:500' ? 500 : Math.min(SKB_SIZE, bankLen(scope)) * 5;
  const target = isSkd ? SKD_TARGET : Math.ceil(max * SKB_TARGET);
  const comparable = examHistory.filter(r => r && r.group === scope && r.max === max &&
    (isSkd ? isSkdHistory(r) : validTimestamp(r.date))).sort((a, b) => a.date - b.date);
  const chartSource = comparable.filter(independentTryout);
  const shown = chartSource.slice(-7).map((record, i) => ({ record, no: chartSource.length - Math.min(7, chartSource.length) + i + 1 }));
  const latest = chartSource.at(-1);
  const delta = chartSource.length > 1 ? latest.score - chartSource.at(-2).score : null;
  const older = Object.entries(results).filter(([key, rec]) => key.startsWith(scope + '-') && rec.last?.date && rec.last.max === max)
    .map(([, rec]) => rec.last).sort((a, b) => b.date - a.date)[0];
  const fallback = !latest && !comparable.length && older;
  const scopeName = isSkd ? 'SKD lengkap' : 'SKB ' + skbMeta(scope).short;
  const modeLabel = sessionModeInfo;

  const summary = `<div class="pf-section-head">
    <div><h3 id="profile-tryout-title">Perkembangan tryout</h3><p>${isSkd ? 'Tren skor total SKD lengkap' : esc(scopeName)}</p></div>
    <div class="pf-picker"><label for="profile-score-test">Jenis tes</label>
      <select id="profile-score-test" class="select select-bordered" onchange="App.showProfileProgress(this.value)">
        ${options.map(key => `<option value="${esc(key)}"${key === selected ? ' selected' : ''}>${key === 'SKD_FULL' ? 'SKD · Semua tryout' : key === 'SKB_AUDITOR:500' ? 'CAT Auditor · 100 soal' : 'SKB · ' + esc(skbMeta(key).short)}</option>`).join('')}
      </select>
    </div>
  </div>`;

  const primary = latest ? `<div class="pf-overview">
    <div class="pf-kpis">
      <div><span>Nilai terbaru · CAT Ketat</span><strong>${fmtNum(latest.score)}<small>/${max}</small></strong></div>
      <div><span>Selisih sesi sebelumnya</span><strong class="${delta > 0 ? 'pf-trend-up' : delta < 0 ? 'pf-trend-down' : ''}">${delta === null ? '—' : signedScore(delta) + ' poin'}</strong></div>
      <div><span>Target latihan</span><strong>${target}<small>/${max}</small></strong></div>
    </div>
    ${profileChart(shown.map(({ record, no }) => ({ score: record.score, repeated: !independentTryout(record), no })), max, target, 'Tren ' + scopeName)}
    <div class="pf-legend"><span class="pf-legend-goal">Target latihan</span><span>CAT Ketat dengan soal baru · ${chartSource.length} dari ${comparable.length} sesi. Semua soal dijawab atau waktu habis.</span></div>
  </div>` : `<div class="pf-empty">
    <span class="pf-empty-icon">${icon('trophy', 'h-6 w-6')}</span>
    <div><strong>${fallback ? `Skor tersimpan ${older.score}/${max}` : isSkd ? 'Grafik skor total menunggu tryout lengkap' : 'Grafik menunggu tryout pertama'}</strong>
      <p>Grafik membandingkan CAT Ketat tanpa bantuan dengan soal baru. Jawab seluruh soal atau kerjakan hingga waktu habis. Sesi lainnya tetap ada di riwayat.</p></div>
    <a class="btn btn-primary btn-sm" href="${isSkd ? '#/skd' : '#/skb/' + esc(scope)}" onclick="$('#dlg-profile')?.close()">Buka tryout</a>
  </div>`;

  const evidence = isSkd && includeTopicDetails ? skdCoverageRuns() : skdRuns;
  const skills = isSkd ? `<section class="pf-breakdown" aria-labelledby="profile-sections-title">
    <div class="pf-section-head"><div><h3 id="profile-sections-title">Rincian SKD</h3><p>Nilai dari SKD lengkap dan tryout khusus ditampilkan sebagai persentase tiap subtes.</p></div>
      <a href="#/progres/peta/SKD" class="btn ui-package-result" onclick="$('#dlg-profile')?.close()">Peta belajar</a></div>
    <div class="pf-skills">${Object.keys(PROFILE_SECTIONS).map(key => profileSectionCard(key, skdRuns, { includeTopicDetails, evidence })).join('')}</div>
  </section>` : '';
  const topics = isSkd ? [] : profileTopics(scope).slice(0, 4);
  const weaknesses = !isSkd && topics.length ? `<section class="pf-skill">
    <h4>Topik yang perlu diperkuat</h4>
    <ul class="pf-skb-topics">${topics.map(t => `<li>${esc(t.label)} <span>${t.count} catatan</span></li>`).join('')}</ul>
    <button class="pf-text-btn" type="button" onclick="$('#dlg-profile')?.close(); App.openReview('${esc(scope)}')">Latih kelemahan SKB ${icon('arrowR', 'h-4 w-4')}</button>
  </section>` : '';

  const timelineRuns = isSkd ? skdRuns : comparable;
  const renderToCard = (record, idx) => {
    const prev = timelineRuns.findLast((r, i) => i < idx && r.group === record.group && r.max === record.max &&
      sessionModeInfo(r)[0] === sessionModeInfo(record)[0] && completedAttempt(r) === completedAttempt(record));
    const diff = prev ? record.score - prev.score : null;
    const [mLbl, mCls] = modeLabel(record);
    const title = record.packTitle || `Percobaan ${idx + 1}`;
    const dayTag = relativeDayTag(record.date);
    const chips = packPartChips(record.parts, record.group === 'SKD_FULL' && record.max === 550, 'pf-to-part', prev?.parts || null);
    const open = record.legacy ? `data-pack-key="${escText(record.packKey)}" onclick="App.openPackDetail(this.dataset.packKey)"`
      : `data-session-id="${escText(record.id)}" onclick="App.openHistoryDetail(this.dataset.sessionId)"`;
    const weakHtml = Array.isArray(record.weak)
      ? (record.weak.length
        ? `<div class="pf-to-weak"><strong>${record.weak.length} topik perlu ditinjau${record.weakComplete ? '' : ' dalam ringkasan lama'}</strong><div class="pf-to-weak-list">${record.weak.slice(0, 3).map(w => `<span class="pf-to-weak-chip">${esc(w.sub)} · ${w.pct}%</span>`).join('')}</div></div>`
        : record.weakComplete ? '<div class="pf-to-weak">Semua topik mencapai minimal 80% dan seluruh soal terjawab.</div>' : '')
      : `<div class="pf-to-weak">Rincian kelemahan belum terekam pada riwayat versi lama.</div>`;
    return `<article class="pf-to-card">
      <button type="button" class="pf-to-head" ${open} aria-label="Lihat rincian ${escText(title)}">
        <div class="pf-to-top">
          <div class="min-w-0">
            <div class="pf-to-title">${esc(title)}</div>
            <div class="pf-to-meta">${dayTag ? `<span class="pf-to-day">${dayTag}</span>` : ''}<span>📅 ${esc(profileStamp.format(record.date))}</span><span class="pf-to-badge${mCls}">${mLbl}</span>${isSkd ? `<span>${record.group === 'SKD_FULL' ? 'SKD Lengkap' : 'Khusus ' + record.group.slice(4)}</span>` : ''}${Number.isInteger(record.empty) ? `<span>${record.max / 5 - record.empty}/${record.max / 5} terjawab</span>` : ''}</div>
          </div>
          <div class="pf-to-score">
            <strong>${fmtNum(record.score)}<small>/${record.max}</small></strong>
            <span class="pf-to-delta${diff > 0 ? ' up' : diff < 0 ? ' down' : ''}">${diff === null ? 'Belum ada pembanding' : signedScore(diff) + ' poin' + (record.empty && !completedAttempt(record) ? ' antar sesi parsial' : '')}</span>
          </div>
        </div>
        ${chips ? `<div class="pf-to-parts">${chips}</div>` : ''}
        ${weakHtml}
        <div class="pf-to-foot"><span class="pf-to-hint">${isSkd ? 'Ketuk untuk rincian TWK/TIU/TKP &amp; kelemahan →' : 'Ketuk untuk rincian nilai &amp; kelemahan →'}</span></div>
      </button>
    </article>`;
  };
  const indexedDesc = timelineRuns.map((record, idx) => ({ record, idx })).reverse();
  const recentCards = indexedDesc.slice(0, 10).map(({ record, idx }) => renderToCard(record, idx)).join('');
  const olderSlice = indexedDesc.slice(10);
  const olderCards = olderSlice.map(({ record, idx }) => renderToCard(record, idx)).join('');
  const timeline = timelineRuns.length ? `<section class="pf-to-section" aria-labelledby="profile-to-list-title">
    <div class="pf-section-head"><div><h3 id="profile-to-list-title">Tryout dari waktu ke waktu</h3><p>${isSkd ? 'Riwayat gabungan SKD lengkap dan tryout khusus TWK, TIU, TKP.' : 'Bandingkan skor total, tanggal, dan kelemahan tiap TO.'}</p></div></div>
    <div class="pf-to-list">${recentCards}</div>
    ${olderCards ? `<details class="pf-history"><summary>Lihat sesi lebih lama <span>${olderSlice.length} sesi</span></summary><div class="pf-to-list" style="margin-top:.6rem">${olderCards}</div></details>` : ''}
  </section>` : '';
  const recap = isSkd ? profileMateriRecapHTML() : '';
  return `<section class="pf-tryout" aria-labelledby="profile-tryout-title">${summary}${primary}</section>
    ${skills}${timeline}${recap}${weaknesses}`;
}

function openReview(scope = 'ALL') {
  const d = planDlg('dlg-review');
  d.innerHTML = `<div class="modal-box max-w-xl"><h3 class="mb-3 text-lg font-extrabold">Latihan dari hasil tryout</h3>
    ${reviewSummary(scope) || '<p>Belum ada kelemahan yang tercatat. Mulai dari satu tryout.</p>'}
    <form method="dialog" class="modal-action"><button class="btn">Tutup</button></form></div>`;
  if (!d.open) d.showModal();
}

function startWeakness(scope, number) {
  const qs = weaknessQuestions(scope, number);
  if (!qs.length) { toast('Soal baru untuk topik ini sudah habis. Gunakan pembahasan atau coba topik lain.'); return; }
  ['#dlg-review', '#dlg-result'].forEach(id => { const d = $(id); if (d?.open) d.close(); });
  const bucket = reviewBucket(qs[0], {});
  const reviewScope = scope === 'sesi' ? (bucket?.startsWith('SKB_') ? bucket : 'SKD') : scope;
  const ret = location.hash && location.hash !== '#/ujian' ? location.hash : (reviewScope.startsWith('SKB_') ? '#/skb/' + reviewScope : '#/');
  startExam({
    key: 'KELEMAHAN', group: 'REVIEW', kind: 'LATIHAN', mode: 'REVIEW',
    adaptive: true, preserveMix: true, reviewScope, returnHash: ret, noSave: true, minutes: 0, title: 'Latihan kelemahan',
    compose: `${qs.length} soal baru dari topik prioritas`, questions: qs
  }, { instant: true });
}

function startPatternPractice(id, material = false) {
  const pattern = skdPatterns.get(id);
  if (!pattern) return;
  const fresh = (skdPatternPools(pattern.cat).get(id) || []).filter(q => !seenBefore(q));
  const exercises = window.CPNSSkdCoverage?.studies[id]?.quiz || [];
  const quizKeys = new Set(exercises.map(questions.key));
  const freshQuiz = exercises.filter(q => !seenBefore(q));
  const qs = material ? selectQuestions(freshQuiz.length ? freshQuiz : exercises, exercises.length)
    : selectQuestions([...freshQuiz, ...shuffle(fresh.filter(q => !quizKeys.has(questions.key(q))))], 5);
  if (!qs.length) { toast('Soal baru untuk pola ini belum tersedia. Kamu bisa membuka materi terkait.'); return; }
  for (const selector of ['#dlg-pack-detail', '#dlg-profile']) {
    const dialog = $(selector);
    if (dialog?.open) dialog.close();
  }
  startExam({
    key: 'FOKUS-POLA-' + id, group: 'REVIEW', kind: 'LATIHAN', mode: 'REVIEW', adaptive: true,
    preserveMix: true, reviewScope: 'SKD_' + pattern.cat, returnHash: material ? skdPatternLink(pattern) : '#/kelemahan/' + pattern.cat,
    noSave: true, noHistory: true, minutes: 0, title: 'Latihan · ' + pattern.title,
    compose: qs.length + ' soal baru dari pola ini', questions: qs
  }, { instant: true });
}

function patternRecheckActions(id) {
  const data = `data-pattern-id="${escText(id)}"`;
  return `<button type="button" class="btn ui-package-result" ${data} onclick="App.printWeakPatterns(this.dataset.patternId)">Cetak pengingat A4</button>
    <button type="button" class="btn btn-primary" ${data} onclick="App.startPatternRecheck(this.dataset.patternId)">Uji ulang pola</button>`;
}

function patternRecheckOutcome(score, max) {
  if (max < 25) return 'Bukti masih terbatas';
  return score / max >= 0.8 ? 'Target uji ulang tercapai' : 'Perlu dilatih lagi';
}

function patternRecheckEvidence(sessions) {
  const last = sessions?.findLast(session => session.run.patternRecheck);
  if (!last) return '';
  const { score, max, count, empty } = last.result;
  const verified = last.run.strict && !last.run.assisted && last.run.fresh === count && !empty;
  return `<p class="map-evidence-note"><b>Uji ulang terakhir</b> · ${score}/${max} poin dari ${count} soal${verified ? ' baru' : ''} · ${verified ? patternRecheckOutcome(score, max) : 'Bukti mandiri belum lengkap'}.</p>`;
}

function printWeakPatterns(id) {
  const selected = skdPatterns.get(id);
  const priority = selected ? [selected] : skdMappingBranches().flatMap(branch => branch.topics.flatMap(topic => topic.leaves))
    .filter(leaf => leaf.status?.key === 'weak')
    .sort((a, b) => (b.result.max - b.result.score) - (a.result.max - a.result.score) || b.priorIssues - a.priorIssues)
    .slice(0, 3).map(leaf => skdPatterns.get(leaf.id));
  if (!priority.length) { toast('Belum ada pola yang perlu dicetak.'); return; }
  for (const selector of ['#dlg-pack-detail', '#dlg-profile']) $(selector)?.close?.();
  window.GocpnsRangkuman.printWeakPatterns(priority);
}

function patternRecheckPack(id) {
  const pattern = skdPatterns.get(id);
  if (!pattern) return null;
  const pool = skdSummary.freshForPattern(pattern);
  const qs = selectQuestions(shuffle(pool), 5);
  if (qs.length < 3) return null;
  const seen = skdPatternHistory(pattern.cat, skdCoverageRuns()).history.get(id);
  const baseline = patternScore(seen ? [...seen.latest.values()] : []);
  return { key: 'UJI-POLA-' + id, group: 'REVIEW', kind: 'LATIHAN', mode: 'REVIEW',
    adaptive: true, preserveMix: true, reviewScope: 'SKD_' + pattern.cat, returnHash: '#/kelemahan/' + pattern.cat,
    patternRecheck: { id, baseline }, noSave: true, forceTimed: true, minutes: 0,
    title: 'Uji ulang · ' + pattern.title, compose: qs.length + ' soal berbeda tanpa Hint', questions: qs };
}

function startPatternRecheck(id) {
  const existing = activeExamSummary(s => s.pack.key === 'UJI-POLA-' + id);
  const pack = existing ? null : patternRecheckPack(id);
  if (!existing && !pack) { toast('Uji ulang perlu minimal tiga soal yang belum pernah dilihat.'); return; }
  for (const selector of ['#dlg-pack-detail', '#dlg-profile']) $(selector)?.close?.();
  if (existing) App.resumeExamDraft(existing.pack.key);
  else startExam(pack, { strict: true, instant: false });
}

function patternRecheckResult(pack, result) {
  const baseline = pack.patternRecheck.baseline;
  const pct = Math.round(result.total / result.max * 100);
  return `<section class="ui-result-details">
    <h3><b>Bukti uji ulang pola</b></h3>
    <p>${result.total}/${result.max} poin · ${pct}% dari ${result.max / 5} soal baru.</p>
    ${baseline.max ? `<p>Sebelum uji ulang · ${baseline.score}/${baseline.max} poin (${Math.round(baseline.score / baseline.max * 100)}% dari ${baseline.count} soal).</p>` : ''}
    <p>${result.empty ? 'Uji ulang belum tuntas' : patternRecheckOutcome(result.total, result.max)}. Status cukup mahir perlu minimal 5 soal berbeda dan 80% poin.</p>
  </section>`;
}

function openPatternMistakes(id) {
  const pattern = skdPatterns.get(id);
  if (!pattern) return;
  const { history } = skdPatternHistory(pattern.cat, skdCoverageRuns());
  const rows = skdPatternPreviousIssues(pattern.cat, history).get(id);
  if (!rows?.length) return;
  const d = planDlg('dlg-pattern-mistakes');
  d.innerHTML = `<div class="modal-box max-w-2xl">
    <h3 class="text-lg font-extrabold">Tinjau ${esc(pattern.title)}</h3>
    <div class="mt-3 space-y-2">${rows.slice().sort((a, b) => b.at - a.at).map(({ q, at }, i) => `<details class="ui-result-details">
      <summary>Soal ${i + 1}${at ? ' · ' + esc(profileStamp.format(at)) : ''}</summary>${rkQuestion(q, i + 1, true, pattern.cat === 'TKP')}
    </details>`).join('')}</div>
    <form method="dialog" class="modal-action"><button class="btn">Tutup</button></form></div>`;
  $('#dlg-profile')?.close();
  if (!d.open) d.showModal();
}

/* hasil */
function computeResult() {
  const sum = scoreSummary();
  const total = Object.values(sum).reduce((a, b) => a + b.score, 0);
  const max = exam.qs.length * 5;
  const answered = exam.answers.filter(a => a !== null).length;
  const correct = exam.qs.filter((q, i) => exam.answers[i] !== null && q.scores[exam.answers[i]] === 5).length;
  const bySub = Object.create(null);
  const byTime = {};
  exam.qs.forEach((q, i) => {
    const key = JSON.stringify([q.category, q.sub]);
    const o = bySub[key] ||= { q, n: 0, score: 0, max: 0, empty: 0, wrong: 0 };
    o.n++; o.max += 5;
    if (exam.answers[i] === null) o.empty++;
    else {
      const score = q.scores[exam.answers[i]];
      o.score += score;
      if (score < 5) o.wrong++;
    }
    const cat = ['TWK', 'TIU', 'TKP'].includes(q.category) ? q.category : 'SKB';
    const bt = byTime[cat] = byTime[cat] || { sec: 0, n: 0 };
    bt.n++; bt.sec += exam.spent[i] || 0;
  });
  return { sum, total, max, answered, correct, wrong: answered - correct, empty: exam.qs.length - answered, bySub, byTime };
}
function scoreByExposure() {
  const splits = [{ label: 'Soal baru', score: 0, max: 0 }, { label: 'Soal pengulangan', score: 0, max: 0 }];
  exam.qs.forEach((q, i) => {
    const out = splits[exam.fresh[i] ? 0 : 1];
    out.max += 5;
    if (exam.answers[i] !== null) out.score += q.scores[exam.answers[i]];
  });
  return splits;
}

function tiuScores() {
  const out = {};
  exam.qs.forEach((q, i) => {
    const type = tiuType(q);
    if (!type) return;
    const part = out[type] ||= { score: 0, max: 0 };
    part.max += 5;
    if (exam.answers[i] !== null) part.score += q.scores[exam.answers[i]];
  });
  return out;
}

function skdTryoutSkillScores(state, patternResults = null, answeredOnly = false) {
  const scores = {};
  state.qs.forEach((q, i) => {
    const cat = q.category, bucket = 'SKD_' + cat;
    if (!Object.hasOwn(skdStudy.syllabus, cat) || q.nonKisi) return;
    const skill = kisi2026.skill(q, bucket);
    if (!skill) return;
    const answer = state.answers[i];
    if (answeredOnly && answer == null && !state.dontKnow?.[i]) return;
    const row = (scores[cat] ||= {})[skill] ||= [0, 0, 0];
    row[0] += answer == null ? 0 : q.scores[answer];
    row[1] += 5;
    if (answer == null) row[2]++;
    if (patternResults) {
      const records = (patternResults[cat] ||= []);
      const pattern = skdPatterns.of(q, cat, skill);
      if (pattern) records.push([pattern.id, questions.resolve(q.id), answer == null ? null : q.scores[answer]]);
    }
  });
  return scores;
}

function appendExamRun(run) {
  if (examHistory.some(item => item.id === run.id)) return;
  examHistory = progressTools.trimTryoutSkills([...examHistory, run].slice(-160));
  store.set(HISTORY_KEY, examHistory);
}

function saveExamHistory(r, snap = null) {
  if (exam.pack.measureDay || exam.pack.skillReview) return;
  const recheck = exam.pack.patternRecheck;
  const group = recheck ? exam.pack.reviewScope : exam.pack.kind === 'FULL' ? 'SKD_FULL'
    : exam.pack.skbBucket || (/^(?:SKD_(?:TWK|TIU|TKP)|SKB_)/.test(exam.pack.group) ? exam.pack.group : '');
  if (!group || (!r.answered && !isScoredTryout(exam.pack) && !exam.pack.plan && !recheck) ||
    (!recheck && (exam.pack.adaptive || exam.pack.noHistory)) ||
    (recheck && (exam.revised || exam.assisted || !exam.strict))) return;
  const cur = snap || buildResultSnapshot(r, exam.pack);
  const date = cur.date, parts = { ...r.sum, ...tiuScores() };
  const patternResults = {};
  const planningDiagnostic = exam.pack.mode === 'SKD' && exam.pack.plan && ['diagnostic','retest'].includes(exam.pack.planPhase);
  const skills = recheck || exam.pack.mode === 'SKD' && (isScoredTryout(exam.pack) || planningDiagnostic || exam.pack.blindSkd)
    ? skdTryoutSkillScores(exam, patternResults) : null;
  appendExamRun({
    id: cur.sessionId || progressId(), date, group,
    packKey: exam.pack.key, packTitle: exam.pack.title,
    ...(planningDiagnostic ? { planningDiagnostic: true } : {}),
    ...(exam.pack.blindSkd ? { blindSkd: true } : {}),
    ...(recheck ? { patternRecheck: recheck.id } : {}),
    score: r.total, max: r.max, parts, weak: cur.weak, weakComplete: cur.weakComplete,
    correct: cur.correct, wrong: cur.wrong, empty: cur.empty, elapsed: cur.elapsed, timeExpired: cur.timeExpired,
    ...(skills ? { skills, patternResults } : {}),
    fresh: scoreByExposure()[0].max / 5, assisted: exam.assisted || exam.pauseUsed || exam.revised || false,
    policy: 'no-live-score-v125', strict: !!exam.strict,
    novel: (exam.novel || []).filter(Boolean).length,
    lessons: MATERI.filter(t => group === 'SKD_FULL' ? t.group !== 'SKB' && !t.theme : 'SKB_' + t.skbCategory === group)
      .reduce((n, t) => n + lessonProgress(t).done, 0)
  });
}

function scoreConfetti() {
  const colors = ['#fac868', '#7fe8c5', '#85baff', '#f696aa'];
  const pieces = Array.from({ length: 20 }, (_, i) => {
    const left = 4 + i * 4.8;
    const drift = (i % 2 ? -1 : 1) * (16 + (i % 5) * 7);
    return `<i style="--left:${left}%;--drift:${drift}px;--delay:${i % 5 * 36}ms;--piece:${colors[i % colors.length]}"></i>`;
  });
  return `<span class="study-confetti" aria-hidden="true">${pieces.join('')}</span>`;
}
function openResult({ animate = false } = {}) {
  if (!exam) return;
  const r = computeResult();
  const perfect = r.max > 0 && r.total === r.max;
  const split = scoreByExposure();
  const tiu = Object.entries(tiuScores());
  const pct = Math.round((r.total / r.max) * 100);
  const isSkdMix = exam.pack.kind === 'FULL';
  const full = isSkdMix && r.max === 550;
  const jl = activeJalur();
  const fails = full ? Object.keys(jl.pg).filter(c => (r.sum[c]?.score ?? 0) < jl.pg[c]) : [];
  const metTarget = full ? jl.id !== 'OLAHRAGA' && (jl.minTotal == null || r.total >= jl.minTotal) && !fails.length
    : pct >= (exam.pack.psiAuditor ? 70 : 80);
  const mood = perfect ? 'perfect' : metTarget ? 'done' : 'partial';
  const bars = Object.entries(r.sum).map(([c, o]) => {
    const rawPg = full ? jl.pg[c] : null;
    const pg = rawPg != null && rawPg > 0 ? rawPg : null;
    const p = Math.round((o.score / o.max) * 100);
    const ok = pg != null ? o.score >= pg : p >= 70;
    const lbl = c === 'ALL' ? 'Skor' : c;
    return `<div class="rounded-xl border ${ok ? 'border-success/50 bg-success/5' : 'border-base-300 bg-base-100'} p-3">
      <div class="flex items-baseline justify-between gap-2"><span class="font-bold text-neutral">${lbl}</span>
        <span class="text-xl font-extrabold text-neutral">${o.score}</span></div>
      <div class="text-xs text-base-content/60">${pg != null ? `Ambang ${pg} · ` : ''}Maks ${o.max}</div>
      <progress class="progress ${ok ? 'progress-success' : 'progress-primary'} mt-2 h-2 w-full" value="${p}" max="100"></progress>
      ${pg != null ? `<div class="mt-1 text-xs ${ok ? 'text-success' : 'text-error'} font-semibold">${ok ? 'Memenuhi passing grade' : `Kurang ${pg - o.score} poin dari passing grade`}</div>` : ''}
    </div>`;
  }).join('');

  const jalurPills = full ? `<div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-bold">Jalur acuan</span>${Object.values(JALUR_META).map(j => `<button type="button" class="pl-chip ${j.id === jl.id ? 'on' : ''}" aria-pressed="${j.id === jl.id}" onclick="App.setJalur('${j.id}')">${esc(j.short)}</button>`).join('')}</div>` : '';

  let verdict = '';
  if (full) {
    const lowTot = jl.minTotal != null && r.total < jl.minTotal;
    if (jl.id === 'OLAHRAGA') {
      verdict = '<p class="text-sm">Ambang jalur olahragawan berprestasi mengikuti nilai terendah pelamar pada kebutuhan tersebut.</p>';
    } else if (fails.length || lowTot) {
      const reasons = [];
      if (fails.length) reasons.push(`subtes ${fails.join(', ')}`);
      if (lowTot) reasons.push(`total minimal ${jl.minTotal} (kurang ${jl.minTotal - r.total} poin)`);
      verdict = `<div role="alert" class="alert border-warning/50 bg-warning/15 text-sm"><span><b>Belum memenuhi ambang jalur ${esc(jl.short)}</b> pada ${reasons.join(' dan ')}. Fokuskan latihan dan materi pada bagian tersebut.</span></div>`;
    } else {
      verdict = `<div role="status" class="alert border-success/40 bg-success/10 text-sm">${icon('trophy', 'h-5 w-5 text-success')}<span><b>Memenuhi ambang jalur ${esc(jl.short)} pada simulasi ini.</b> Peringkat resmi mengikuti nilai peserta dan kuota jabatan.</span></div>`;
    }
  } else if (exam.pack.assessment || exam.pack.key === AUDITOR_CASE_PACK_KEY) {
    verdict = '<div class="rounded-xl border border-base-300 p-3 text-sm"><p><b>Nilai per kompetensi</b></p><ul class="mt-1 space-y-1">'
      + Object.values(r.bySub).map(item => {
        const topic = item.score < item.max ? materiForQuestion(item.q) : null;
        const section = topic?.sections?.[item.q.chapter];
        const link = section ? ` · <a class="link link-primary" href="${materiLink(topic, item.q)}" onclick="App.leaveToMateri()">Baca ulang ${esc(section.title)}</a>` : '';
        return `<li>${esc(item.q.category)} · ${esc(item.q.sub)} <b>${item.score}/${item.max}</b>${link}</li>`;
      }).join('') + '</ul></div>';
  } else if (exam.pack.psiAuditor) {
    verdict = '<div class="alert border-primary/30 bg-primary/10 text-sm"><span>Ini skor latihan GOCPNS. Ambang 61 berlaku untuk nilai resmi BPKP. Gunakan rincian di bawah untuk memilih fokus latihan berikutnya.</span></div>';
  } else {
    const msg = perfect ? '' : pct >= 90 ? 'Sangat baik. Tinjau pembahasan untuk soal yang masih meragukan.'
      : pct >= 80 ? 'Baik. Tinjau jawaban yang kurang tepat untuk meningkatkan hasil.'
        : pct >= 60 ? 'Cukup baik. Pelajari pembahasan soal yang kurang tepat.'
          : 'Pelajari materi terkait, lalu coba paket ini lagi.';
    verdict = msg ? `<div role="alert" class="alert border-primary/30 bg-primary/10 text-sm"><span>${msg}</span></div>` : '';
  }

  const field = exam.pack.skbBucket || exam.pack.group;
  const target = full ? (exam.pack.measureDay ? SKD_TARGET : jl.targetSkd)
    : (!exam.pack.psiAuditor && field.startsWith('SKB_') ? Math.ceil(r.max * SKB_TARGET) : null);
  if (target) {
    const msg = r.total >= target ? 'Target skor tercapai pada sesi ini.' : `Kurang ${target - r.total} poin dari target latihan.`;
    verdict += `<p class="text-sm text-base-content/80"><b>Target latihan ${full ? `SKD ${target}/550` : 'SKB ' + esc(skbMeta(field).short) + ' 90%'}.</b> ${msg}</p>`;
  }

  const psiReportHtml = exam.pack.psiAuditor ? (() => {
    const pillars = [
      ['aud72-psi-kognitif', 'Penalaran'],
      ['aud72-psi-klerikal', 'Ketelitian dan tempo'],
      ['psi26-konsistensi', 'Konsistensi membaca pernyataan'],
      ['aud72-psi-kepribadian', 'Respons kerja']
    ].map(([fam, label]) => {
      let sc = 0, mx = 0;
      exam.qs.forEach((q, i) => {
        if (q.fam !== fam) return;
        mx += 5;
        if (exam.answers[i] !== null) sc += q.scores[exam.answers[i]] || 0;
      });
      const p = mx ? Math.round(sc / mx * 100) : 0;
      return { label, sc, mx, p };
    }).filter(part => part.mx);
    const weakest = [...pillars].sort((a, b) => a.p - b.p)[0];
    return `
      <div class="rounded-2xl border-2 border-sky-300 bg-sky-50/70 p-4 text-slate-900">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[0.68rem] font-extrabold uppercase tracking-wide text-sky-800">Hasil Latihan Psikotes GOCPNS</span>
            <div class="mt-0.5 flex items-baseline gap-2">
              <span class="text-2xl font-black text-slate-900">${pct}/100</span>
              <span class="text-xs font-bold text-slate-600">(${r.total}/${r.max} poin latihan)</span>
            </div>
          </div>
        </div>
        <div class="mt-3 grid gap-2 grid-cols-2">
          ${pillars.map(pl => `<div class="rounded-xl border border-sky-200 bg-white p-2.5 text-xs">
            <div class="font-bold text-slate-800 leading-snug">${esc(pl.label)}</div>
            <div class="mt-1 flex items-baseline justify-between"><b class="text-base ${pl.p >= 75 ? 'text-emerald-700' : pl.p >= 60 ? 'text-amber-700' : 'text-rose-700'}">${pl.p}%</b><span class="text-slate-500">${pl.sc}/${pl.mx}</span></div>
            <progress class="progress ${pl.p >= 75 ? 'progress-success' : pl.p >= 60 ? 'progress-warning' : 'progress-error'} mt-1.5 h-1.5 w-full" value="${pl.p}" max="100"></progress>
          </div>`).join('')}
        </div>
        <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
          ${weakest ? `<span>Fokus latihan berikutnya <b>${esc(weakest.label)} (${weakest.p}%)</b></span>` : ''}
          <a href="#/materi/aud-bpkp-psikotes-v72" onclick="App.leaveToMateri()" class="btn btn-xs btn-primary font-bold">📘 Buka Materi Psikotes</a>
        </div>
      </div>`;
  })() : '';

  const weak = exam.pack.key === AUDITOR_CASE_PACK_KEY ? [] : resultWeakTopics(r, exam.pack);
  const weakHtml = weak.length ? `
    <div><h4 class="mb-2 font-bold text-neutral">Topik yang perlu diperkuat</h4>
    ${resultWeaknessHTML(weak, exam.pack.nonKisi ? 'NON_KISI' : field, true, true)}</div>` : '';
  let patternRun = null;
  if (exam.finished && !exam.pack.nonKisi) {
    patternRun = examHistory.find(run => run.id === exam.sessionId && run.patternResults);
    if (!patternRun) {
      const practice = !isScoredTryout(exam.pack) && !exam.pack.measureDay;
      const patternResults = {};
      const skills = skdTryoutSkillScores(exam, patternResults, practice);
      if (Object.keys(skills).length) patternRun = { skills, patternResults, practice };
    }
  }

  const headerChips = isSkdMix ? packPartChips(r.sum, full) : '';
  const isMateri = exam.pack.group === 'MATERI' || isTrikPack(exam.pack);
  const measurement = exam.pack.measureDay ? measureState()?.results?.[exam.pack.measureDay] : null;
  const d = $('#dlg-result');
  d.innerHTML = `
  <div class="modal-box study-result-box max-w-2xl p-0">
    <header class="study-result-head ui-result-${mood}${animate ? ' is-new' : ''}">
      ${animate && perfect ? scoreConfetti() : ''}
      <button type="button" class="study-result-close" aria-label="Tutup hasil" onclick="$('#dlg-result').close()">${icon('x', 'h-5 w-5')}</button>
      <div class="study-result-copy">
        <h2 id="study-result-title">${perfect ? 'Skor sempurna' : 'Hasil latihan'}</h2>
        <p class="study-result-pack">${esc(exam.pack.title)}</p>
        <p class="study-result-points">${r.total}<span> / ${r.max}</span></p>
        ${headerChips ? `<div class="ui-package-parts mt-2">${headerChips}</div>` : ''}
        <p class="study-result-time">${pct}% · ${fmtClock(exam.elapsed)}${exam.assisted ? ' · Berbantuan' : ''}</p>
        ${exam.finishedAt ? `<p class="study-result-time"><time datetime="${new Date(exam.finishedAt).toISOString()}">${esc(profileStamp.format(exam.finishedAt))}</time></p>` : ''}
      </div>
      ${reactionMark(mood, animate)}
      <progress class="ui-result-progress" value="${pct}" max="100" aria-label="Persentase skor"></progress>
    </header>
    <div class="safe-pad study-result-body space-y-4${isMateri ? ' has-practice-actions' : ''}">
      ${jalurPills}
      ${verdict}
      ${psiReportHtml}
      <div class="grid gap-3 ${Object.keys(r.sum).length > 1 ? 'sm:grid-cols-3' : ''}">${bars}</div>
      <div class="grid grid-cols-3 divide-x divide-base-300 rounded-2xl border border-base-300 bg-base-100 text-center">
        <div class="px-1.5 py-3"><div class="text-xs leading-tight text-base-content/70">Benar / skor 5</div><div class="text-2xl font-extrabold text-success">${r.correct}</div></div>
        <div class="px-1.5 py-3"><div class="text-xs leading-tight text-base-content/70">Kurang tepat</div><div class="text-2xl font-extrabold text-error">${r.wrong}</div></div>
        <div class="px-1.5 py-3"><div class="text-xs leading-tight text-base-content/70">Kosong</div><div class="text-2xl font-extrabold text-neutral">${r.empty}</div></div>
      </div>
      <details class="ui-result-details">
      <summary>Rincian nilai dan waktu</summary>
      <p class="text-sm text-base-content/70">${split.filter(item => item.max).map(item => `${item.label} ${item.score}/${item.max} (${item.max / 5} soal)`).join(' · ')}</p>
      ${tiu.length ? `<p class="text-sm text-base-content/70">TIU · ${tiu.map(([name, item]) => `${name} ${item.score}/${item.max}`).join(' · ')}</p>` : ''}
      ${Object.keys(r.byTime).length ? (() => {
      const rec = { TWK: '≤18m', TIU: '≥45m', TKP: '≤25m' };
      const rows = Object.entries(r.byTime).map(([c, t]) => {
        const avg = Math.round(t.sec / Math.max(t.n, 1));
        return `<div class="rounded-xl border border-base-300 bg-base-200/40 px-3 py-2 text-xs"><b class="text-neutral">${c}</b> · ${fmtClock(t.sec)} <span class="text-base-content/60">(${avg} dtk/soal${full && rec[c] ? ` · ideal ${rec[c]}` : ''})</span></div>`;
      }).join('');
      return `<div><h4 class="mb-1.5 text-sm font-bold text-neutral">Manajemen Waktu Pengerjaan</h4><div class="grid gap-2 sm:grid-cols-3">${rows}</div></div>`;
    })() : ''}
      </details>
      ${(() => {
      if (!exam.pack.plan) return '';
      const snap = planCfg?.phases?.[exam.pack.planDay];
      const isFinal = exam.pack.planPhase === 'final';
      if (exam.pack.planPhase === 'learn') {
        return `<div class="rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-slate-800"><b>Latihan Planning Hari ${exam.pack.planDay} selesai!</b> <button type="button" class="link link-primary font-bold ml-1" onclick="App.exitToList()">Kembali ke Planning →</button></div>`;
      }
      const dkTotal = isPlanDiagnosticPack(exam.pack) && exam.dontKnow ? exam.dontKnow.filter(Boolean).length : 0;
      const emptyOnly = Math.max(0, r.empty - dkTotal);
      const tailNote = !isFinal && (dkTotal || emptyOnly)
        ? ` (${dkTotal ? `${dkTotal} Tidak Tau` : ''}${dkTotal && emptyOnly ? ', ' : ''}${emptyOnly ? `${emptyOnly} kosong` : ''} otomatis masuk prioritas belajar.)`
        : '';
      return `<div class="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          <b>${isFinal ? 'Try Out Final Planning Selesai!' : `Peta Kelemahan Hari ${exam.pack.planDay} Diperbarui!`}</b>
          ${snap?.summary ? `<p class="mt-1">${esc(snap.summary)}${tailNote}</p>` : ''}
          <div class="mt-2 flex flex-wrap gap-2">
            <button type="button" class="btn btn-primary btn-xs" onclick="App.exitToList()">Lanjut ke Planning →</button>
            ${isFinal && planCfg && planCfg.days + 5 <= PLAN_MAX ? '<button type="button" class="btn btn-outline btn-xs" onclick="App.planExtend(5)">➕ Tambah +5 Hari</button>' : ''}
            ${isFinal && planCfg ? '<button type="button" class="btn btn-warning btn-xs font-extrabold" onclick="App.planFinishWeakness()">✓ Sudahi Planning</button>' : ''}
          </div>
        </div>`;
    })()}
      ${(() => {
      const hs = exam.pack.hotsStep;
      if (!hs) return '';
      const stList = hotsStepsFor(hs.cat);
      const curSt = stList.find(s => s.id === hs.id);
      const nextSt = curSt ? stList[curSt.no] : null;
      const qualified = curSt && curSt.done;
      return `<div class="rounded-xl border ${qualified ? 'border-emerald-300 bg-emerald-50 text-emerald-950' : 'border-amber-300 bg-amber-50 text-amber-950'} p-3 text-xs">
          <b>${qualified ? `✓ ${esc(hs.cat)} HOTS Step ${hs.no} Tuntas!` : `⚠ ${esc(hs.cat)} HOTS Step ${hs.no} Belum Tuntas`}</b>
          <p class="mt-1">${qualified ? (nextSt ? `Skor tercatat ke Statistik Nilai HOTS &amp; <b>Step ${nextSt.no} (${nextSt.qids.length} soal · ${nextSt.minutes} mnt)</b> sekarang terbuka!` : `Seluruh Step ${esc(hs.cat)} saat ini telah tuntas dan terekam di Statistik Nilai!`) : `Jawab minimal 50% soal (${Math.max(1, Math.ceil(exam.qs.length * 0.5))} dari ${exam.qs.length} soal) agar Step ini tuntas dan membuka Step berikutnya.`}</p>
          <div class="mt-2 flex flex-wrap gap-2">
            ${qualified && nextSt ? `<button type="button" class="btn btn-primary btn-xs font-extrabold" onclick="$('#dlg-result').close(); App.exitToList(); App.openStart('${esc(nextSt.id)}')">Lanjut Step ${nextSt.no} →</button>` : ''}
            <button type="button" class="btn btn-outline btn-xs font-bold" onclick="App.exitToList()">Lihat Jalur Step ${esc(hs.cat)}</button>
          </div>
        </div>`;
    })()}
      ${(() => {
      if (!isTrikPack(exam.pack)) return '';
      const theme = TRIK_THEMES[exam.pack.group];
      const setObj = exam.pack.trikSetId ? theme?.sets.find(s => s.id === exam.pack.trikSetId) : null;
      const st = setObj ? trikSetStats(exam.pack.group, setObj) : null;
      const ts = !setObj ? trikThemeStats(exam.pack.group) : null;
      const wrongCount = st ? st.wrong : (ts ? ts.wrongQ : 0);
      const doneLabel = st ? `${st.done}/${st.total} soal dikerjakan · ${st.correct} benar` : `${ts.doneQ}/${ts.totalQ} soal dikerjakan · ${ts.correctQ} benar`;
      return `<div class="trik-result-banner ${wrongCount ? 'is-weak' : 'is-ok'}">
          <b>${wrongCount ? `⚠ Kelemahan ${esc(setObj ? setObj.title : theme.name)}: ${wrongCount} soal salah` : `✓ Mantap! Tidak ada soal salah tersisa`}</b>
          <p class="mt-1">Progres saat ini: ${doneLabel}${wrongCount ? ` · <b>${wrongCount} salah</b> siap diulang` : ''}.</p>
          ${wrongCount ? `<div class="mt-2"><button type="button" class="btn btn-warning btn-xs font-extrabold" onclick="App.startTrikWrongFromResult()">🔁 Ulangi Yang Salah (${wrongCount} soal)</button></div>` : ''}
        </div>`;
    })()}
      ${weakHtml}
      ${patternRun ? resultPatternsHTML(patternRun, field, true) : ''}
      ${exam.finished ? skbPatternResultHTML(exam, field) : ''}
      ${focusAttempt()?.session === exam.sessionId && focusAttempt()?.best ?
      '<button type="button" class="btn btn-outline btn-sm" onclick="App.exitToList(\'#/\')">Lihat Fokus Hari Ini</button>' : ''}
      ${reviewSummary('sesi')}
      ${exam.pack.measureDay ? `<p class="text-sm">${measurement?.invalid
      ? 'Sesi ini tercatat di Laporan Harian. Siapkan siklus baru di Planning untuk mendapatkan skor yang bisa dibandingkan.'
      : 'Hasil per pola tersimpan di Peta belajar dan dipakai Planning untuk memilih latihan berikutnya.'}</p>` : ''}
      ${exam.pack.skillReview ? '<button class="btn btn-outline btn-sm" onclick="App.openSkillReviews()">Lihat jadwal uji ulang</button>' : ''}
      ${exam.pack.patternRecheck ? patternRecheckResult(exam.pack, r) : ''}
      ${exam.pack.blindSkd ? '<button class="btn btn-outline btn-sm" onclick="App.exitToList(\'#/kelemahan\')">Lihat pola yang perlu dilatih</button>' : ''}
      <details class="ui-result-details">
        <summary>Alat hasil</summary>
        <div class="flex flex-wrap gap-2">
        ${(full || exam.pack.mode === 'SKB') ? `<button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-result').close(); App.openCalc(${full ? r.total : 'null'}, ${exam.pack.mode === 'SKB' && !exam.pack.psiAuditor ? pct : 'null'}, null)">📊 Hitung Nilai Akhir 40:60</button>` : ''}
        ${(full || exam.pack.mode === 'SKB') ? `<button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-result').close(); App.openNonCat('wawancara', '${esc(field.startsWith('SKB_') ? field : '')}')">${field === 'SKB_AUDITOR' ? '🎙️ Latihan Wawancara BPKP' : '🎙️ Lab Non-CAT'}</button>` : ''}
        <button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-result').close(); App.openAnalytics('${full ? 'SKD_FULL' : esc(field.startsWith('SKB_') ? field : 'SKD_FULL')}')">📈 Analitik Tren</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-result').close(); App.openVault()">🔖 Soal Salah &amp; Bookmark</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="$('#dlg-result').close(); App.openReport()">🖨️ Cetak PDF</button>
        </div>
      </details>
      <div class="${isMateri ? 'study-practice-actions' : 'study-tryout-actions'}">
        ${isMateri ? `<button type="button" class="btn study-practice-exit" aria-label="Keluar ke materi" onclick="App.exitToList()">${icon('back', 'h-4 w-4')} Keluar</button>` : ''}
        ${timedMeasurement(exam.pack) || exam.pack.skillReview || exam.pack.patternRecheck ? '' : `<button class="btn btn-outline max-sm:h-12" onclick="App.restartExam(true)">${icon('refresh', 'h-4 w-4')} Ulangi</button>`}
        <button class="btn btn-primary max-sm:h-12" onclick="$('#dlg-result').close()">Tinjau Pembahasan</button>
        ${isMateri ? '' : `<button type="button" class="btn study-practice-exit" onclick="App.exitToList()">${exam.pack.measureDay ? 'Kembali ke Planning' : 'Keluar'}</button>`}
      </div>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  if (!d.open) d.showModal();
}
function updateWrongQuestion(q, score, bucket, now, missBelow) {
  const dayMs = 86400000;
  const id = questions.resolve(q.id);
  const prev = wrongMap[id];
  if (score < missBelow) {
    wrongMap[id] = {
      id, bucket, sub: q.sub || '', count: (prev?.count || 0) + 1,
      wrongAt: now, interval: 1, nextDueAt: now + dayMs, lastScore: score
    };
    return true;
  }
  if (score !== 5 || !prev) return false;
  if ((prev.interval || 1) >= 3) {
    delete wrongMap[id];
    window.Auth?.tombstone?.('wrong', id);
  } else {
    prev.interval = (prev.interval || 1) * 3;
    prev.nextDueAt = now + prev.interval * dayMs;
    prev.lastScore = 5;
  }
  return true;
}
function recordWrongQuestions() {
  const now = exam.finishedAt || Date.now();
  let changed = false;
  exam.qs.forEach((q, i) => {
    const a = exam.answers[i];
    if (a === null) return;
    const core = q.id.startsWith('INTI-');
    const missBelow = isGradedQ(q) && q.category !== 'TKP' && !core ? 4 : 5;
    if (updateWrongQuestion(q, q.scores[a], reviewBucket(q, exam.pack) || '', now, missBelow)) changed = true;
  });
  if (changed) store.set(WRONG_KEY, wrongMap);
}
function finishExam() {
  if (!exam || exam.finished) return;
  refreshMeasureClock();
  exam.finished = true; exam.paused = false;
  $('#x-defer')?.remove();
  clearExamDraft();
  if (isTrikPack(exam.pack)) {
    const recSet = exam._trikRecorded || (exam._trikRecorded = new Set());
    exam.qs.forEach((q, idx) => {
      if (exam.answers[idx] !== null && !recSet.has(idx)) {
        recordTrikAnswer(q, q.scores[exam.answers[idx]] === 5, exam.pack);
        recSet.add(idx);
      }
    });
  }
  const r = computeResult();
  const snap = buildResultSnapshot(r, exam.pack);
  if (exam.pack.blindSkd) snap.blindReview = skdBlindTest.evidence(exam);
  exam.finishedAt = snap.date;
  let curWeakFromExam = [];
  if (exam.pack.nonKisi) {
    if (!exam.pack.noSave) {
      const key = editionKey(exam.pack.key, exam.pack.edition);
      const rec = nonKisiResults[key] || { attempts: 0, best: { score: -1, max: r.max } };
      rec.attempts++;
      delete rec.dateReset; delete rec.prevDate; delete rec.resetAt;
      if (exam.pack.assessment && !rec.first) rec.first = snap;
      rec.last = snap;
      if (r.total >= rec.best.score) rec.best = snap;
      nonKisiResults[key] = rec;
      store.set(NON_KISI_RESULTS_KEY, nonKisiResults);
    }
  } else {
    recordDailyExam(exam, r);
    const measured = recordMeasuredResult(exam, r, snap);
    if (!exam.pack.measureDay || measured) recordDailyFocus(exam, r);
    recordSkillReviewResult(exam, r);
    if (!exam.pack.measureDay || measured) {
      saveReview();
      recordWrongQuestions();
    }
    if (exam.pack.patternRecheck) saveExamHistory(r, snap);
    if (!exam.pack.noSave) {
      saveExamHistory(r, snap);
      const key = editionKey(exam.pack.key, exam.pack.edition);
      const rec = results[key] || { attempts: 0, best: { score: -1, max: r.max } };
      rec.attempts++;
      delete rec.dateReset; delete rec.prevDate; delete rec.resetAt;
      if (exam.pack.assessment && !rec.first) rec.first = snap;
      rec.last = snap;
      if (r.total >= rec.best.score) rec.best = snap;
      results[key] = rec;
      store.set('cpns_results_v3', results);
    }
    if (!exam.pack.measureDay || measured) curWeakFromExam = syncWeakMateriFromExam(r, exam);
    if (exam.pack.hotsStep) recordHotsFinish(exam, r);
    if (exam.pack.plan) planOnCheckpointFinish(exam, r, curWeakFromExam);
    if (exam.pack.plan && exam.pack.planDay) planTouchDay(exam.pack.planDay);
  }
  paintAll();
  openResult({ animate: true });
}

/* ---------- dialog: konfirmasi ---------- */
function ask(o) {
  return new Promise(res => {
    const d = $('#dlg-confirm');
    $('#confirm-title').textContent = o.title; $('#confirm-text').textContent = o.text;
    const ok = $('#confirm-ok'), ca = $('#confirm-cancel');
    ok.textContent = o.ok || 'Ya'; ok.className = 'btn ' + (o.danger ? 'btn-error text-white' : 'btn-primary');
    let done = false;
    const fin = v => { if (done) return; done = true; if (d.open) d.close(); res(v); };
    ok.onclick = () => fin(true); ca.onclick = () => fin(false);
    d.onclose = () => { if (!d.open) fin(false); };
    d.showModal();
  });
}
function toast(msg) {
  let t = $('#toast'); if (t) t.remove();
  t = document.createElement('div'); t.id = 'toast'; t.className = 'toast toast-center toast-bottom z-50 mb-16 md:mb-0';
  t.innerHTML = `<div class="alert alert-info py-2 text-sm shadow-lg"><span>${esc(msg)}</span></div>`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

/* ---------- dialog: mulai paket ---------- */
let pendingPack = null;
let pendingDiagStart = null;
function openDiagConfirmModal(p, opts) {
  pendingDiagStart = { p, opts };
  const d = planDlg('dlg-diag-confirm');
  d.innerHTML = `
  <div class="modal-box max-w-md">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-xl font-extrabold text-neutral">🧭 Konfirmasi Kejujuran Pemetaan</h3>
        <p class="mt-0.5 text-sm text-base-content/70">Sebelum masuk ke <b>${esc(p.title)}</b>, mohon baca aturan berikut:</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-diag-confirm').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    <div class="pl-diag-rule dk-on mt-4 space-y-2 text-xs leading-relaxed">
      <p><b>1. Tidak tahu jawabannya? Pilih tombol merah <u>Tidak Tau</u>.</b><br>Jangan menebak acak. Tombol <i>Ragu</i> di tes ini diganti khusus menjadi tombol merah <b>Tidak Tau</b> agar kelemahan SKD/SKB terdeteksi nyata.</p>
      <p><b>2. Materi &amp; soal paling banyak untuk topik <u>Tidak Tau</u> / salah.</b><br>Jadwal belajar Anda akan dipusatkan ke topik yang benar-benar belum Anda kuasai.</p>
      <p><b>3. Materi yang sudah dikuasai tetap ada sebagai pengingat (<u>Recall</u>).</b><br>Topik yang sudah Anda kuasai tetap disisipkan untuk menjaga ingatan, namun <b>tidak sebanyak</b> materi yang tidak Anda tahu.</p>
    </div>
    <div class="modal-action act-stack mt-5">
      <button type="button" class="btn btn-ghost" onclick="$('#dlg-diag-confirm').close()">Kembali</button>
      <button type="button" class="btn btn-error text-white font-extrabold" onclick="App.launchConfirmedDiag()">Mengerti, Mulai Pemetaan ${icon('arrowR', 'h-4 w-4')}</button>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  d.showModal();
}
function openStart(key) {
  const pack = findPack(key); if (!pack) return;
  const prepared = preparePack(pack);
  const p = skdTryoutRotation.supports(prepared) ? skdTryoutRotation.pick(prepared) : prepared;
  if (!p) { toast('Stok soal aktif belum cukup untuk mengisi paket ini sesuai kisi-kisi.'); return; }
  pendingPack = p;
  const d = $('#dlg-start');
  const hasTkp = p.questions.some(q => q.category === 'TKP');
  const hasGraded = p.questions.some(isGradedQ);
  const isDiag = isPlanDiagnosticPack(p);
  const rules = (p.kind === 'FULL'
    ? 'TWK &amp; TIU: benar +5, salah 0. TKP: tiap opsi bernilai 1–5. Soal kosong bernilai 0.'
    : hasTkp ? 'TKP: tiap opsi bernilai 1–5, kosong 0.' : hasGraded ? 'Campuran benar +5 (kognitif/klerikal) &amp; skor 1–5 (respons kerja), kosong 0.' : 'Benar +5, salah atau kosong 0.')
    + (isDiag ? ' Jika tidak tahu jawabannya, tekan tombol merah Tidak Tau.' : '');
  const exposure = p.rotation ? skdTryoutRotation.exposure(p.questions) : null;
  const fresh = exposure ? exposure.fresh.filter(Boolean).length : p.questions.filter(q => !seenBefore(q)).length;
  const novel = (exposure?.novel || unseenInSession(p.questions)).filter(Boolean).length;
  const rotationNotice = p.rotation ? (() => {
    const { former, same, target } = p.rotation;
    if (former == null) return 'Isi soal diacak sesuai cakupan paket.';
    const counted = same + ' dari ' + p.questions.length + ' soal sama dengan sesi paket terakhir.';
    const incomplete = former > 0 && former < p.questions.length ? ` Pembanding lama mencatat ${former} ID soal.` : '';
    return (former ? counted : 'Riwayat lama belum mencatat ID soal paket ini.') + incomplete +
      (same > target ? ` Stok sesuai cakupan belum cukup untuk membatasi pengulangan ke ${target} soal.` : '');
  })() : '';
  const existingSame = activeExamSummary(s => s.pack.key === p.key);
  const existingOther = !existingSame ? activeExamSummary() : null;
  const prevRes = (p.nonKisi ? nonKisiResults : results)[editionKey(p.key, p.edition)];
  const hasPrevDate = Boolean(!p.noSave && !(existingSame && timedMeasurement(p)) && prevRes && !prevRes.dateReset && validTimestamp(prevRes.last?.date));
  const resetDateNotice = hasPrevDate
    ? `<div class="ui-date-reset-notice mt-3">
         <b>📅 Terakhir selesai: ${esc(packDateFmt.format(prevRes.last.date))}.</b> ${isDiag
      ? 'Jika Anda melanjutkan konfirmasi pemetaan dan mulai mengerjakan ulang, tanggal pada kartu paket ini akan direset hingga pengerjaan ulang selesai. Tekan <b>Batal</b> untuk membiarkan tanggal tetap seperti semula.'
      : existingSame
        ? 'Jika Anda menekan <b>Mulai Baru dari Nol</b>, progres tersimpan dan tanggal pada kartu paket ini akan direset hingga pengerjaan ulang selesai. Tekan <b>Lanjutkan Progres Sebelumnya</b> atau <b>Batal</b> untuk membiarkan tanggal tetap seperti semula.'
        : 'Jika Anda menekan <b>Ulangi &amp; Reset Tanggal</b>, tanggal pada kartu paket ini akan direset hingga pengerjaan ulang selesai. Tekan <b>Batal</b> untuk membiarkan tanggal tetap seperti semula.'}
       </div>`
    : '';
  const draftNoticeHtml = existingSame
    ? `<div class="mt-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
         <div class="font-extrabold">⏳ Ada progres tersimpan (${existingSame.handled}/${existingSame.total} soal${existingSame.remaining != null ? ` · sisa ${fmtClock(existingSame.remaining)}` : ''})</div>
         <p class="mt-0.5 opacity-85">Anda dapat melanjutkan langsung dari nomor terakhir tanpa mengulang dari awal.</p>
         <button type="button" class="btn btn-warning btn-sm mt-2 w-full font-extrabold" onclick="App.resumeExamFromStart('${esc(p.key)}')">▶ Lanjutkan Progres Sebelumnya</button>
       </div>`
    : existingOther
      ? `<div class="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
         <b>📌 Sesi lain tersimpan:</b> ${esc(existingOther.pack.title)} (${existingOther.handled}/${existingOther.total} soal). Sesi tersebut tetap aman di daftar Lanjutkan Beranda.
         <div class="mt-1.5"><button type="button" class="btn btn-warning btn-xs font-extrabold" onclick="App.resumeExamFromStart('${esc(existingOther.pack.key)}')">▶ Lanjutkan Sesi Itu</button></div>
       </div>`
      : '';
  d.innerHTML = `
  <div class="modal-box max-w-md">
    <h3 class="text-xl font-extrabold text-neutral">${esc(p.title)}</h3>
    <p class="mt-1 text-sm text-base-content/70">${esc(p.compose)}</p>
    ${rotationNotice ? `<p class="mt-2 rounded-lg bg-base-200 p-2 text-sm" role="status">${esc(rotationNotice)}</p>` : ''}
    ${draftNoticeHtml}
    ${resetDateNotice}
    <div class="mt-4 grid grid-cols-3 divide-x divide-base-300 rounded-2xl border border-base-300 text-center">
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Jumlah soal</div><div class="text-xl font-extrabold text-primary">${p.questions.length}</div></div>
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Waktu</div><div class="text-xl font-extrabold text-primary">${p.minutes}<span class="text-sm font-semibold"> mnt</span></div></div>
      <div class="px-2 py-2.5"><div class="text-xs text-base-content/60">Skor maks</div><div class="text-xl font-extrabold text-primary">${p.questions.length * 5}</div></div>
    </div>
    <ul class="mt-4 space-y-1.5 text-sm text-base-content/80">
      <li class="flex gap-2">${icon('check', 'h-4 w-4 shrink-0 text-success')}<span>${rules}${hasTkp ? ' Skor TKP mengikuti rubrik latihan GOCPNS. Satu pola dapat muncul dalam beberapa situasi.' : ''}</span></li>
      <li class="flex gap-2">${icon('bolt', 'h-4 w-4 shrink-0 text-primary')}<span>${p.blindSkd ? 'Satu percobaan. Topik, pola, dan pembahasan tersedia setelah tes selesai.' : `${fresh} soal belum pernah dibuka · ${novel} pola baru${fresh < p.questions.length ? ` · ${p.questions.length - fresh} soal untuk pengulangan` : ''}`}</span></li>
      <li class="flex gap-2">${icon('check', 'h-4 w-4 shrink-0 text-success')}<span>${timedMeasurement(p) ? 'Waktu tetap berjalan saat sesi ditinggalkan.' : canDeferTryout(p) ? 'Tunda menyimpan jawaban, posisi soal, dan sisa waktu. Sesi yang ditunda tercatat sebagai latihan.' : p.psiAuditor ? 'Simulasi tanpa jeda.' : 'Jeda waktu tersedia pada mode latihan biasa.'}</span></li>
      <li class="hidden gap-2 md:flex">${icon('check', 'h-4 w-4 shrink-0 text-success')}<span>Pintasan keyboard: A–E untuk memilih, ← → untuk pindah soal.</span></li>
    </ul>
    ${isDiag ? planDiagRuleHTML('start') : ''}
    ${p.forceTimed ? `<p class="mt-4 text-xs text-base-content/70">${p.psiAuditor || timedMeasurement(p) ? 'Soal dikerjakan tanpa Hint. ' : ''}Pembahasan tersedia setelah simulasi selesai.</p>` : (() => {
      const defStrict = p.coverageSeries || store.get(p.kind === 'FULL' ? 'cpns_strict_full' : 'cpns_strict', p.kind === 'FULL');
      const defInst = isDiag ? false : (defStrict ? false : store.get('cpns_instant', p.kind !== 'FULL'));
      return `<div class="mt-4 space-y-2.5">
      ${isDiag ? `<div class="flex items-center justify-between gap-4 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3">
        <span><span class="block text-sm font-semibold text-neutral">Bahas instan dikunci OFF</span><span class="text-xs text-base-content/65">Kunci &amp; pembahasan hanya dibuka setelah tes pemetaan selesai agar pemetaan kelemahan akurat.</span></span>
        <span class="badge badge-sm border-rose-500/30 bg-rose-500/10 font-bold text-rose-700 shrink-0">Terkunci</span>
      </div>` : `<label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-base-200 px-4 py-3">
        <span><span class="block text-sm font-semibold text-neutral">Bahas instan</span><span class="text-xs text-base-content/60">Kunci &amp; pembahasan langsung tampil setelah menjawab. Matikan untuk suasana ujian sebenarnya.</span></span>
        <input type="checkbox" id="st-instant" class="toggle toggle-primary shrink-0" ${defInst ? 'checked' : ''} onchange="if(this.checked && $('#st-strict')) $('#st-strict').checked=false">
      </label>`}
      <label class="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-base-200 px-4 py-3">
        <span><span class="block text-sm font-semibold text-neutral">Mode CAT BKN Ketat</span><span class="text-xs text-base-content/60">Acak urutan opsi A–E, sembunyikan skor langsung saat ujian, tanpa tombol jeda waktu.</span></span>
        <input type="checkbox" id="st-strict" class="toggle toggle-secondary shrink-0" ${defStrict ? 'checked' : ''} onchange="if(this.checked && $('#st-instant')) $('#st-instant').checked=false">
      </label>
    </div>`;
    })()}
    <div class="modal-action act-stack">
      <button class="btn btn-ghost" onclick="$('#dlg-start').close()">Batal</button>
      ${existingSame && timedMeasurement(p) ? '' : `<button class="btn ${existingSame ? 'btn-outline' : 'btn-primary'}" data-pack-key="${escText(p.key)}" onclick="App.confirmStart(this.dataset.packKey)">${isDiag ? 'Lanjut Konfirmasi Pemetaan' : (existingSame ? 'Mulai Baru dari Nol' : hasPrevDate ? 'Ulangi & Reset Tanggal' : 'Mulai ujian')} ${icon('arrowR', 'h-4 w-4')}</button>`}
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  d.showModal();
}

/* ---------- dialog: database ---------- */
function dbRows() {
  const row = (k, name, jenis) => `<tr><td class="font-semibold">${name}</td><td><span class="badge badge-ghost badge-sm">${jenis}</span></td><td class="text-right font-bold">${fmtNum(bankLen(k))}</td></tr>`;
  const rows = [row('SKD_TWK', 'TWK', 'SKD'), row('SKD_TIU', 'TIU', 'SKD'), row('SKD_TKP', 'TKP', 'SKD')]
    .concat(Object.keys(BANK).filter(k => k.startsWith('SKB_')).map(k => row(k, skbMeta(k).name, 'SKB')));
  return rows.join('') + `<tr class="bg-base-200 font-bold"><td colspan="2">Total</td><td class="text-right">${fmtNum(bankTotal())}</td></tr>`;
}
function openDb() {
  const d = $('#dlg-db');
  d.innerHTML = `
  <div class="modal-box max-w-2xl">
    <div class="flex items-start justify-between gap-3">
      <div><h3 class="text-xl font-extrabold text-neutral">Database soal</h3>
      <p class="text-sm text-base-content/70">Tambahkan file soal (<code>.js</code> / <code>.json</code>) atau taruh di folder <code>db/skd/</code> dan <code>db/skb/</code>.</p></div>
      <button class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-db').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
    </div>
    <div class="mt-4 grid gap-3 sm:grid-cols-2">
      <label class="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-base-300 bg-base-200/50 p-4 text-center transition hover:border-primary">
        ${icon('upload', 'h-6 w-6 text-primary')}<span class="text-sm font-semibold">Pilih file</span><span class="text-xs text-base-content/60">Boleh banyak file</span>
        <input type="file" multiple accept=".js,.json" class="hidden" onchange="App.uploadDb(this.files)">
      </label>
      <label class="hidden cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-base-300 bg-base-200/50 p-4 text-center transition hover:border-primary sm:flex">
        ${icon('db', 'h-6 w-6 text-primary')}<span class="text-sm font-semibold">Pilih folder db/</span><span class="text-xs text-base-content/60">Muat seluruh isi folder</span>
        <input type="file" webkitdirectory directory multiple class="hidden" onchange="App.uploadDb(this.files)">
      </label>
    </div>
    ${window.Auth ? window.Auth.menuHTML() : ''}
    <div id="db-status" class="alert alert-success mt-3 hidden py-2 text-sm"></div>
    <div class="mt-4 overflow-x-auto rounded-xl border border-base-300">
      <table class="table table-sm"><thead><tr><th>Bank soal</th><th>Jenis</th><th class="text-right">Soal</th></tr></thead><tbody id="db-tbody">${dbRows()}</tbody></table>
    </div>
    <div class="modal-action flex-wrap justify-between">
      <div class="flex flex-wrap gap-2">
        <button class="btn btn-ghost btn-sm" onclick="App.downloadTemplate()">Unduh template</button>
        <button class="btn btn-ghost btn-sm text-error" onclick="App.resetProgress()">Reset progres &amp; skor</button>
      </div>
      <button class="btn btn-primary btn-sm" onclick="$('#dlg-db').close()">Selesai</button>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
  d.showModal();
}

/* ==========================================================================
   AKSI PUBLIK (dipanggil dari atribut onclick)
   ========================================================================== */
const App = {
  rememberCanonicalGroups,
  openUudReference() {
    if (rk || lesson) {
      if (rk) rkClose(true);
      if (lesson) lessonClose(true);
      location.replace(UUD_INDEX);
    } else {
      go(UUD_INDEX);
    }
  },
  openMenu() {
    if (!exam) return;
    const d = $('#dlg-menu');
    const row = (ic, label, act) => `<button class="flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-left text-[0.95rem] font-semibold active:bg-base-200" onclick="${act}">${icon(ic, 'h-5 w-5 shrink-0 text-neutral')}<span>${label}</span></button>`;
    const timed = !exam.finished && exam.remaining != null;
    d.innerHTML = `
    <div class="modal-box max-w-sm">
      <div class="mb-2 flex items-center justify-between">
        <h3 class="text-lg font-extrabold text-neutral">Menu ujian</h3>
        <button class="btn btn-ghost btn-sm btn-circle" onclick="$('#dlg-menu').close()" aria-label="Tutup">${icon('x', 'h-4 w-4')}</button>
      </div>
      <div class="divide-y divide-base-200">
        ${timed && !exam.strict ? row(exam.paused ? 'play' : 'pause', exam.paused ? 'Lanjutkan waktu' : 'Jeda waktu', "$('#dlg-menu').close();App.togglePause()") : ''}
        ${exam.finished || isTrikPack(exam.pack) || exam.pack.forceTimed || exam.strict || isPlanDiagnosticPack(exam.pack) ? '' : `<label class="flex cursor-pointer items-center justify-between gap-3 px-3 py-3.5"><span class="flex items-center gap-3 text-[0.95rem] font-semibold">${icon('bulb', 'h-5 w-5 shrink-0 text-neutral')}Bahas instan</span><input type="checkbox" class="toggle toggle-primary shrink-0" ${exam.instant ? 'checked' : ''} onchange="App.toggleInstant(this.checked)"></label>`}
        ${timedMeasurement(exam.pack) || exam.pack.skillReview || exam.pack.patternRecheck ? '' : row('refresh', 'Mulai ulang paket', "$('#dlg-menu').close();App.restartExam()")}
      </div>
      <button class="btn btn-primary mt-4 w-full" onclick="$('#dlg-menu').close();${exam.finished ? 'App.openResult()' : 'App.finish()'}">${exam.finished ? 'Lihat hasil' : 'Akhiri ujian'}</button>
    </div>
    <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    d.showModal();
  },
  openMateriSearch, toggleMateriFavorite,
  openSkdCoverage,
  setSkdTab(id) { ui.skdTab = id; renderSkd(); },
  setNonKisiTab(id) { ui.nonKisiTab = ['soal', 'materi', 'poster'].includes(id) ? id : 'soal'; renderNonKisi(); },
  setNonKisiReason(id) { ui.nonKisiReason = id || 'ALL'; renderNonKisi(); },
  setMateriTab(tab) {
    ui.materiTab = tab;
    const route = materiThemeRoute(ui.materiGroup);
    if (tab === 'SKB' && route && location.hash === '#/materi/' + route) { go('#/materi/skb'); return; }
    if (tab === 'SKD' && route && location.hash === '#/materi/skb') { go('#/materi/' + route); return; }
    if (tab === 'SKB') {
      const actCat = activeSkbCat();
      if (actCat && ui.materiSkbGroup !== 'WEAK') ui.materiSkbGroup = actCat;
    }
    renderMateri(null);
  },
  setMateriGroup(id) {
    if (id === 'NON_KISI') { go('#/non-kisi'); return; }
    ui.materiGroup = id;
    ui.trikFilter = 'ALL';
    const route = materiThemeRoute(id);
    if (route) go('#/materi/' + route);
    else if (Object.hasOwn(MATERI_THEME_ROUTES, location.hash.split('/')[2]) || /^topik-(TWK|TIU|TKP)-/.test(location.hash.split('/')[2] || '')) go('#/materi/skd');
    else renderMateri(null);
  },
  setMateriSkbGroup(id) { ui.materiSkbGroup = id; renderMateri(null); },
  setTrikFilter(filter) {
    ui.trikFilter = ['ALL', 'WEAK', 'UNFIN', 'DONE'].includes(filter) ? filter : 'ALL';
    renderMateri(null);
  },
  openTrikGuide,
  openTrikAllGuides,
  filterTrikGuides(group, query) {
    const body = $('#trik-all-guides-body');
    if (body) body.innerHTML = trikAllGuidesBodyHtml(group, query);
    else openTrikAllGuides(group, query);
  },
  resetTrikSetProgress(group, id) {
    const key = group + '-' + id;
    if (trikProgress[key]) {
      delete trikProgress[key];
      store.set(TRIK_PROGRESS_KEY, trikProgress);
    }
    const d = $('#dlg-trik-guide');
    if (d && d.open) openTrikGuide(group, id);
    toast('Progres materi direset.');
    if (!exam && location.hash !== '#/ujian') route();
  },
  startTrik(group, id) {
    const pack = trikPack(group, id);
    if (!pack) return;
    if (activeExamSummary(session => session.pack.key === pack.key)) {
      App.resumeExamDraft(pack.key);
      return;
    }
    if (exam && !exam.finished) saveExamDraft();
    startExam(pack, { instant: true });
  },
  startTrikWrong(group, id) {
    const pack = trikWrongPack(group, id);
    if (!pack) { toast('Tidak ada soal salah untuk diulang pada materi ini.'); return; }
    clearExamDraft(pack.key);
    if (exam && !exam.finished) saveExamDraft();
    startExam(pack, { instant: true });
  },
  startTrikAllWrong(group) {
    const pack = trikAllWrongPack(group);
    if (!pack) { toast('Belum ada soal salah pada tema ini.'); return; }
    clearExamDraft(pack.key);
    if (exam && !exam.finished) saveExamDraft();
    startExam(pack, { instant: true });
  },
  startTrikWrongFromResult() {
    if (!exam || !isTrikPack(exam.pack)) return;
    const { group, trikSetId } = exam.pack;
    const d = $('#dlg-result'); if (d && d.open) d.close();
    if (trikSetId) App.startTrikWrong(group, trikSetId);
    else App.startTrikAllWrong(group);
  },
  scrollTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  ...lessonApi,
  ...rangkumanApi,
  ...planApi,
  openStart, openDb,
  openHotsStep, openHotsCreator,
  updateHotsPatternOptions(cat) { $('#hc-pattern').innerHTML = hotsPatternOptions(cat); },
  switchHotsCreatorTab(tab) {
    const isForm = tab !== 'bulk';
    $('#hc-pane-form')?.classList.toggle('hidden', !isForm);
    $('#hc-pane-bulk')?.classList.toggle('hidden', isForm);
    const fBtn = $('#hc-tab-form'), bBtn = $('#hc-tab-bulk');
    if (fBtn) fBtn.className = isForm ? 'btn btn-xs btn-primary rounded-full font-extrabold' : 'btn btn-xs btn-ghost rounded-full font-bold';
    if (bBtn) bBtn.className = !isForm ? 'btn btn-xs btn-primary rounded-full font-extrabold' : 'btn btn-xs btn-ghost rounded-full font-bold';
  },
  submitHotsForm(ev) {
    ev.preventDefault();
    const f = ev.target;
    const cat = String(f.cat?.value || 'TWK').toUpperCase();
    const qText = String(f.q?.value || '').trim();
    const rawOpts = [f.optA?.value, f.optB?.value, f.optC?.value, f.optD?.value, f.optE?.value].map(v => String(v || '').trim());
    if (!qText || rawOpts.some(o => !o)) { toast('Lengkapi pertanyaan dan kelima opsi A–E.'); return false; }
    const opts = rawOpts.map((o, i) => (/^[A-E][.)]\s+/i.test(o) ? o : `${LETTERS[i]}. ${o}`));
    const ans = Math.max(0, Math.min(4, Number(f.ans?.value || 0)));
    const sub = String(f.sub?.value || '').trim();
    const patternId = f.patternId?.value;
    if (!skdPatterns.of({ q: qText, sub, category: cat, patternId })) {
      toast('Pilih pola yang sesuai dengan kompetensi soal.');
      return false;
    }
    const added = registerCustomHotsQuestions(cat, [{
      sub, patternId,
      q: qText, options: opts, ans,
      trick: String(f.trick?.value || '').trim(),
      explanation: String(f.explanation?.value || '').trim()
    }]);
    if (added < 1) { toast('Soal tidak valid atau duplikat dengan bank yang ada.'); return false; }
    const steps = hotsStepsFor(cat);
    const last = steps[steps.length - 1];
    f.reset();
    if (f.cat) f.cat.value = cat;
    App.updateHotsPatternOptions(cat);
    const stEl = $('#hc-status');
    if (stEl) {
      stEl.classList.remove('hidden');
      stEl.textContent = `✓ Berhasil menambahkan 1 soal HOTS ke ${cat} Step ${last ? last.no : ''} (${last ? last.qids.length : 1} soal · ${last ? last.minutes : 1} menit).`;
    }
    toast(`+${added} soal HOTS masuk Step baru ${cat}!`);
    if (!exam && location.hash !== '#/ujian') route();
    return false;
  },
  uploadHotsFiles(files) {
    if (!files || !files.length) return;
    const catDefault = String($('#hc-bulk-cat')?.value || 'TWK').toUpperCase();
    const list = Array.from(files).filter(f => /\.(js|json)$/i.test(f.name));
    if (!list.length) return;
    let processed = 0, added = 0;
    list.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const before = bankTotal();
        const batchId = `hots_file_${file.name.replace(/[^a-z0-9]+/gi, '_')}_${Date.now()}`;
        try {
          if (/\.json$/i.test(file.name)) {
            const parsed = JSON.parse(e.target.result);
            const arr = Array.isArray(parsed) ? parsed : (parsed.questions || []);
            const packCat = String(parsed.bucket || '').replace(/^SKD_/, '') || catDefault;
            const byCat = { TWK: [], TIU: [], TKP: [] };
            arr.forEach(item => {
              const c = HOTS_CATS.includes(String(item.category || '').toUpperCase()) ? String(item.category).toUpperCase() : (HOTS_CATS.includes(packCat) ? packCat : catDefault);
              byCat[c].push(item);
            });
            HOTS_CATS.forEach(c => {
              if (byCat[c].length) added += registerCustomHotsQuestions(c, byCat[c], `${batchId}_${c}`);
            });
          } else {
            window.__persistPacks = true;
            try { new Function(e.target.result)(); } finally { window.__persistPacks = false; }
            indexBuckets();
            syncAllHotsSteps();
            added += bankTotal() - before;
          }
        } catch (err) {
          window.__persistPacks = false;
          toast('Gagal membaca file: ' + file.name);
        }
        processed++;
        if (processed === list.length) {
          indexBuckets(); syncAllHotsSteps();
          const stEl = $('#hc-bulk-status');
          if (stEl) { stEl.classList.remove('hidden'); stEl.textContent = `✓ ${processed} file diproses (+${Math.max(0, added)} soal HOTS baru ke Step baru).`; }
          if (!exam && location.hash !== '#/ujian') route();
        }
      };
      reader.readAsText(file);
    });
  },
  submitHotsBulkJson() {
    const rawTxt = String($('#hc-bulk-json')?.value || '').trim();
    const catDefault = String($('#hc-bulk-cat')?.value || 'TWK').toUpperCase();
    if (!rawTxt) { toast('Tempel data JSON soal terlebih dahulu.'); return; }
    let parsed;
    try { parsed = JSON.parse(rawTxt); } catch (e) { toast('Format JSON tidak valid.'); return; }
    const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.questions) ? parsed.questions : []);
    if (!arr.length) { toast('Array soal JSON kosong.'); return; }
    const batchBase = `hots_json_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const byCat = { TWK: [], TIU: [], TKP: [] };
    arr.forEach(item => {
      const c = HOTS_CATS.includes(String(item.category || '').toUpperCase()) ? String(item.category).toUpperCase() : catDefault;
      byCat[c].push(item);
    });
    let totalAdded = 0;
    HOTS_CATS.forEach(c => {
      if (byCat[c].length) totalAdded += registerCustomHotsQuestions(c, byCat[c], `${batchBase}_${c}`);
    });
    const stEl = $('#hc-bulk-status');
    if (stEl) { stEl.classList.remove('hidden'); stEl.textContent = `✓ +${totalAdded} soal HOTS ditambahkan menjadi Step baru terpisah.`; }
    if (totalAdded > 0 && $('#hc-bulk-json')) $('#hc-bulk-json').value = '';
    toast(`+${totalAdded} soal HOTS baru masuk Step baru!`);
    if (!exam && location.hash !== '#/ujian') route();
  },
  /* v33: menu garis tiga (HP): Input DB / Profil */
  toggleHMenu(ev) {
    if (ev) ev.stopPropagation();
    const m = $('#hmenu'); if (!m) return;
    m.hidden = !m.hidden;
    const b = $('.mburger'); if (b) b.setAttribute('aria-expanded', String(!m.hidden));
  },
  hmenu(which) {
    const m = $('#hmenu'); if (m) m.hidden = true;
    const b = $('.mburger'); if (b) b.setAttribute('aria-expanded', 'false');
    if (which === 'theme') App.toggleTheme();
    else if (which === 'notif' && window.CPNSNotif) window.CPNSNotif.open();
    else if (which === 'profile') go('#/profil');
  },
  toggleTheme() {
    applyTheme(themeMode === 'dark' ? 'light' : 'dark');
    if (!exam) route();
    else {
      const btn = $('#btn-theme');
      if (btn) btn.innerHTML = icon(themeMode === 'dark' ? 'sun' : 'moon', 'h-5 w-5');
    }
  },
  toggleBookmark(id, btn) {
    const on = toggleBookmarkById(id);
    if (btn) { btn.classList.toggle('on', on); btn.textContent = on ? '★ Tersimpan' : '☆ Tandai sulit'; }
    toast(on ? 'Soal disimpan ke Bookmark.' : 'Bookmark dihapus.');
  },
  toggleBookmarkCurrent() {
    if (!exam) return;
    if (exam.pack.blindSkd && !exam.finished) return;
    const q = exam.qs[exam.idx];
    const on = toggleBookmarkById(q.id);
    paintQuestion();
    toast(on ? 'Soal ditandai ke Bookmark.' : 'Tanda Bookmark dihapus.');
  },
  toggleStrike(i) {
    if (!exam || exam.finished || exam.paused) return;
    const arr = exam.struck[exam.idx] || (exam.struck[exam.idx] = []);
    arr[i] = !arr[i];
    if (arr[i] && exam.answers[exam.idx] === i) exam.answers[exam.idx] = null;
    saveExamDraft();
    paintScores(); paintQuestion(); paintSide();
  },
  toggleFullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else document.documentElement?.requestFullscreen?.();
    } catch (_) { }
  },
  openNonCat(tab, role = null) { window.KemenSuite?.openNonCat(tab, role); },
  openCalc(skdScore, skbScore, nonCatScore) { window.KemenSuite?.openCalc(skdScore, skbScore, nonCatScore); },
  openVault() { window.KemenSuite?.openVault(); },
  openAnalytics(scope) { window.KemenSuite?.openAnalytics(scope); },
  openPackDetail,
  openHistoryDetail,
  openFlashcards(scope) { window.KemenSuite?.openFlashcards(scope); },
  openReport() { window.KemenSuite?.openReport(); },
  openKelemahanMateri,
  clearWeakMateri(tId) {
    resolveWeakMateri(tId);
    toast('Materi ditandai sudah dikuasai.');
    const d = $('#dlg-weak-materi');
    if (d && d.open) openKelemahanMateri();
    if (!exam) route();
  },
  async clearWeaknessesPrompt() {
    if (!await ask({ title: 'Reset catatan kelemahan?', text: 'Semua daftar kelemahan di Beranda, kartu kuning Materi, dan evaluasi sebelumnya akan dibersihkan ke 0. Nilai tryout & materi selesai tetap aman.', ok: 'Reset ke 0', danger: true })) return;
    clearWeaknessTracking();
    const d = $('#dlg-weak-materi');
    if (d && d.open) d.close();
    toast('Catatan kelemahan berhasil direset ke 0.');
    if (!exam) route();
  },
  goWeakMateri() {
    ui.materiTab = 'SKD';
    const w = weakMateriList('ALL');
    const hasSkdW = w.some(x => x.group !== 'SKB');
    const hasSkbW = w.some(x => x.group === 'SKB');
    if (!hasSkdW && hasSkbW) { ui.materiTab = 'SKB'; ui.materiSkbGroup = 'WEAK'; }
    else ui.materiGroup = hasSkdW ? 'WEAK' : 'ALL';
    go('#/materi');
  },
  goLastPlanning() {
    const info = planLastContext();
    if (!info) {
      if (!activePlanEnded()) pendingPlanDay = 'setup';
      go('#/planning');
      return;
    }
    if (!info.allDone && info.targetDay) pendingPlanDay = info.targetDay.no;
    else if (info.allDone) pendingPlanDay = 'final';
    go('#/planning');
  },

  confirmStart(key) {
    const p = pendingPack;
    if (!p || p.key !== key) return;
    pendingPack = null;
    const isDiag = isPlanDiagnosticPack(p);
    const strict = !!p.psiAuditor || !!(p.plan && p.forceTimed && p.mode === 'SKD') || (!p.forceTimed && !!$('#st-strict')?.checked);
    const inst = !p.forceTimed && !isDiag && !strict && !!$('#st-instant')?.checked;
    if (!p.forceTimed) { if (!isDiag) store.set('cpns_instant', inst); store.set(p.kind === 'FULL' ? 'cpns_strict_full' : 'cpns_strict', strict); }
    $('#dlg-start').close();
    if (isDiag) {
      openDiagConfirmModal(p, { instant: false, strict });
      return;
    }
    const started = startExam(p, { instant: inst, strict });
    if (started && !p.noSave) resetPackDate(editionKey(p.key, p.edition), p.nonKisi);
  },
  launchConfirmedDiag() {
    const req = pendingDiagStart;
    pendingDiagStart = null;
    const d = $('#dlg-diag-confirm');
    if (d && d.open) d.close();
    if (req && req.p) {
      const started = startExam(req.p, { ...(req.opts || {}), ...(isPlanDiagnosticPack(req.p) ? { instant: false } : {}) });
      if (started && !req.p.noSave) resetPackDate(editionKey(req.p.key, req.p.edition), req.p.nonKisi);
    }
  },
  startMateriPractice(id) {
    const t = findTopicById(id); if (!t) return;
    const core = !!coreLesson(t);
    const assessment = !!t.assessment;
    if (assessment && lessonProgress(t).pct < 100) {
      toast('Selesaikan materi untuk membuka tes akhir.');
      return;
    }
    const pool = materiPracticePool(t).filter(questions.valid);
    if (!pool.length) {
      if (core) go('#/hots/' + t.group);
      else toast('Belum ada soal untuk topik ini.');
      return;
    }
    const isNk = kisi2026.isNonKisiTopic(t);
    const qs = assessment ? shuffle(pool) : (isNk ? shuffle(pool).slice(0, 10) : selectQuestions(shuffle(pool), core ? 6 : 10));
    startExam({
      key: 'MATERI-' + id, group: isNk ? 'NON_KISI' : 'MATERI', kind: 'LATIHAN', mode: 'LATIHAN', preserveMix: true,
      returnHash: isNk ? '#/non-kisi' : '#/materi/' + id, noSave: false, noHistory: isNk, nonKisi: isNk, minutes: 0,
      assessment, edition: t.edition,
      title: (assessment ? 'Tes Akhir · ' : 'Latihan: ') + (isNk ? '[Non Kisi-Kisi] ' : '') + t.title,
      compose: `${qs.length} soal latihan topik${isNk ? ' (non kisi-kisi)' : ''}`, questions: qs
    }, { instant: !assessment, strict: assessment });
  },

  /* navigasi soal */
  noteHint(panel) {
    if (!panel.open || !panel.isConnected || !exam || exam.finished || exam.paused || exam.assisted || exam.strict || timedMeasurement(exam.pack)) return;
    exam.assisted = true;
    saveExamDraft();
  },
  noteLessonHint(panel) {
    if (!panel.open || !panel.isConnected || !lesson || lesson.checked || lesson.hintUsed) return;
    lesson.hintUsed = true;
    lessonSetPart(lesson);
    saveLessonDraft(true);
  },
  toggleStrikeTools() {
    if (!exam || exam.finished || exam.paused) return;
    exam.showStrike = !exam.showStrike;
    paintQuestion();
  },
  pick(i) {
    if (!exam || exam.finished || exam.paused) return;
    if (isTrikPack(exam.pack) && exam.answers[exam.idx] !== null) return;
    if (!Number.isInteger(i) || i < 0 || i >= exam.qs[exam.idx].options.length) return;
    if (refreshMeasureClock()) { finishExam(); return; }
    const changed = exam.answers[exam.idx] !== i;
    exam.answers[exam.idx] = i;
    if (exam.dontKnow) exam.dontKnow[exam.idx] = false;
    if (isTrikPack(exam.pack)) {
      const curQ = exam.qs[exam.idx];
      recordTrikAnswer(curQ, curQ.scores[i] === 5, exam.pack);
      (exam._trikRecorded ||= new Set()).add(exam.idx);
    }
    saveExamDraft();
    paintScores(); paintQuestion(changed); paintSide();
    if (exam.instant) setTimeout(() => {
      const feedback = $('#x-q .ui-feedback-heading');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (feedback) feedback.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    }, 40);
  },
  clearAnswer() {
    if (!exam || exam.finished || exam.paused || isTrikPack(exam.pack)) return;
    exam.answers[exam.idx] = null;
    if (exam.dontKnow) exam.dontKnow[exam.idx] = false;
    saveExamDraft();
    paintScores(); paintQuestion(); paintSide();
  },
  toggleDoubt() {
    if (!exam || exam.finished || exam.paused) return;
    if (isPlanDiagnosticPack(exam.pack)) return App.toggleDontKnow();
    exam.doubts[exam.idx] = !exam.doubts[exam.idx];
    saveExamDraft();
    paintQuestion(); paintSide();
  },
  toggleDontKnow() {
    if (!exam || exam.finished || exam.paused || !isPlanDiagnosticPack(exam.pack)) return;
    if (!exam.dontKnow) exam.dontKnow = new Array(exam.qs.length).fill(false);
    const next = !exam.dontKnow[exam.idx];
    exam.dontKnow[exam.idx] = next;
    if (next) {
      exam.answers[exam.idx] = null;
      exam.doubts[exam.idx] = false;
    }
    saveExamDraft();
    paintScores(); paintQuestion(); paintSide();
  },
  goto(i) { exam.idx = i; saveExamDraft(); paintQuestion(); paintSide(); const d = $('#dlg-nums'); if (d.open) d.close(); const q = $('#x-q'); if (q && window.innerWidth < 1024) q.scrollIntoView({ block: 'start' }); },
  prev() { if (exam.idx > 0) App.goto(exam.idx - 1); },
  next() { if (exam.idx < exam.qs.length - 1) App.goto(exam.idx + 1); },
  setFilter(f) { exam.filter = f === 'WRONG' && !showKey() ? 'ALL' : f; paintSide(); },
  openNums() { const d = $('#dlg-nums'); d.innerHTML = `<div class="modal-box mx-auto w-full p-3 sm:max-w-2xl sm:p-6">${numsDialogInner()}</div><form method="dialog" class="modal-backdrop"><button>tutup</button></form>`; d.showModal(); },

  /* kontrol ujian */
  deferTryout() {
    if (!exam || exam.finished || !canDeferTryout(exam.pack)) return;
    tick();
    if (!exam.finished) App.confirmLeaveSave(true);
  },
  togglePause() { if (!exam || exam.finished || exam.strict || timedMeasurement(exam.pack)) return; exam.paused = !exam.paused; if (exam.paused) exam.pauseUsed = true; exam.tickAt = performance.now(); if (document.activeElement) document.activeElement.blur(); saveExamDraft(); paintQuestion(); const l = $('#x-pause-lbl'); if (l) l.textContent = exam.paused ? 'Lanjutkan waktu' : 'Jeda waktu'; },
  toggleInstant(v) { if (!exam || exam.strict || isTrikPack(exam.pack) || exam.pack.forceTimed || exam.pack.assessment || isPlanDiagnosticPack(exam.pack)) return; exam.instant = v; if (v) exam.assisted = true; store.set('cpns_instant', v); saveExamDraft(); paintQuestion(); paintSide(); },
  async finish() {
    if (!exam || exam.finished) return;
    const isDiag = isPlanDiagnosticPack(exam.pack);
    const dkCount = isDiag && exam.dontKnow ? exam.dontKnow.filter(Boolean).length : 0;
    const empty = exam.answers.filter((a, i) => a === null && !(isDiag && exam.dontKnow && exam.dontKnow[i])).length;
    const text = isDiag
      ? (dkCount || empty
        ? `${dkCount ? `Ada ${dkCount} soal ditandai Tidak Tau` : ''}${dkCount && empty ? ' dan ' : ''}${empty ? `${empty} soal belum dijawab` : ''}. Materi terkait otomatis menjadi fokus utama jadwal belajar Anda.`
        : 'Semua soal terjawab (pastikan tidak ada tebakan acak). Akhiri tes dan susun peta kelemahan + Recall sekarang?')
      : (empty ? `Masih ada ${empty} soal yang belum dijawab. Soal kosong bernilai 0.${isScoredTryout(exam.pack) && !timedMeasurement(exam.pack) ? ' Jika diakhiri sekarang, sesi ini tetap tersimpan di riwayat dan tidak masuk grafik pembanding CAT Ketat.' : ''}` : 'Semua soal sudah dijawab. Lihat hasil sekarang?');
    const ok = await ask({
      title: isDiag ? 'Akhiri tes pemetaan?' : 'Akhiri ujian?',
      text,
      ok: isDiag ? 'Akhiri & susun planning' : 'Akhiri & lihat hasil'
    });
    if (ok) finishExam();
  },
  openResult,
  targetEditorHTML,
  formasiSelectorHTML,
  skbTargetChoicesHTML,
  targetPreference,
  pickFormasiCard(btn, bucket) {
    const form = btn?.closest?.('form');
    if (!form || !targetSkbKeys().includes(bucket)) return;
    form.querySelectorAll('.pf-fcard').forEach(el => {
      const on = el.dataset.bucket === bucket;
      el.classList.toggle('on', on);
      el.setAttribute('aria-pressed', String(on));
    });
    if (form.elements.targetBucket) form.elements.targetBucket.value = bucket;
    const prevEl = form.querySelector('[data-pick-preview]');
    if (prevEl) prevEl.textContent = 'Dipilih: ' + skbMeta(bucket).short;
  },
  openFormasiPicker,
  filterFormasiPicker(q) {
    const el = $('#pf-formasi-list');
    if (el) el.innerHTML = renderFormasiPickerCards(q);
  },
  selectFormasiQuick(bucket) {
    if (!targetSkbKeys().includes(bucket)) return;
    saveStudyTarget(bucket);
    const d = $('#dlg-formasi');
    if (d && d.open) d.close();
    toast(`Fokus diperbarui ke ${skbMeta(bucket).short}! Materi, SKB & Planning tersinkron.`);
    if (!exam || exam.finished) route();
  },
  openIdentityModal,
  saveIdentityModal(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const cur = targetPreference();
    saveStudyTarget(cur.bucket, form.elements.targetName.value);
    const d = $('#dlg-identity');
    if (d && d.open) d.close();
    toast('Nama panggilan diperbarui.');
    if (!exam || exam.finished) route();
    return false;
  },
  setProfilTab(tab) { go(tab === 'stats' ? '#/progres/statistik' : '#/profil'); },
  setDefaultInstant(v) {
    store.set('cpns_instant', !!v);
    toast(v ? 'Bahas Instan default diaktifkan.' : 'Bahas Instan default dimatikan.');
    if (location.hash === '#/profil') renderProfil();
  },
  selectSkbAndFocus(bucket) {
    if (!targetSkbKeys().includes(bucket)) return;
    saveStudyTarget(bucket);
    toast(`Fokus Profil diset ke ${skbMeta(bucket).short}.`);
    go('#/skb/' + bucket);
  },
  openOnboarding: () => window.Auth?.openOnboarding?.(),
  profileFieldName: bucket => bucket ? skbMeta(bucket).name : '',
  profileProgressHTML,
  dailyReportButton,
  openDailyReport: paintDailyReport,
  setupMeasure,
  openMeasureDay,
  reviewBlindSkd: skdBlindTest.review,
  openSkillReviews: paintSkillReviews,
  startDailyFocus,
  openQuestionReport,
  openQuestionReports,
  openSkillFeedback,
  startSkillReview,
  showProfileProgress(scope) {
    const view = $('#profile-progress');
    if (!view) return;
    view.innerHTML = profileProgressHTML(scope, { includeTopicDetails: !view.closest?.('[data-progress-stats]') });
    const selected = $('#profile-score-test');
    const dialog = $('#dlg-profile');
    if (dialog && selected) dialog.dataset.scope = selected.value;
    selected?.focus({ preventScroll: true });
  },
  saveTarget(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const pickedBucket = form.elements.targetBucket?.value || '';
    if (!targetSkbKeys().includes(pickedBucket)) {
      const st = form.querySelector('[data-target-status]');
      if (st) st.textContent = 'Pilih salah satu kartu formasi SKB terlebih dahulu.';
      return false;
    }
    const saved = saveStudyTarget(pickedBucket, form.elements.targetName?.value, form.elements.targetJalur?.value);
    const dialog = form.closest?.('#dlg-profile') || $('#dlg-profile');
    const shortLbl = skbMeta(saved.bucket).short;
    if (!exam || exam.finished) route();
    if (form.dataset && form.dataset.onboard === '1') {
      if (dialog?.open) dialog.close();
      toast(`Profil tersimpan! Materi, SKB & Planning fokus ke ${shortLbl}.`);
    } else if (form.dataset && form.dataset.pageProfile === '1') {
      toast(`Fokus diperbarui ke ${shortLbl}! Materi, Tryout SKB & Planning tersinkron.`);
    } else if (dialog?.open) {
      window.Auth?.openProfile(dialog.dataset.scope, `Profil tersimpan · Fokus ${shortLbl}.`);
    }
    return false;
  },
  setJalur(id) {
    if (!JALUR_META[id]) return;
    studyJalur = id;
    store.set(JALUR_KEY, id);
    if (exam && $('#dlg-result')?.open) openResult();
    else if (!exam && location.hash !== '#/ujian') route();
  },
  openReview,
  mappingSearch, openPatternMistakes,
  startWeakness,
  startPatternPractice,
  startCanonicalPatternPractice,
  observePatternQuestion: skdVisualLesson.observe,
  answerPatternCheck: skdVisualLesson.answer,
  printWeakPatterns,
  startPatternRecheck,
  async restartExam(skipAsk) {
    if (!exam || timedMeasurement(exam.pack) || exam.pack.skillReview || exam.pack.patternRecheck) return;
    if (skdTryoutRotation.supports(exam.pack)) {
      $('#dlg-result')?.close();
      openStart(exam.pack.key);
      return;
    }
    const rKey = editionKey(exam.pack.key, exam.pack.edition);
    const prevRes = (exam.pack.nonKisi ? nonKisiResults : results)[rKey];
    const hasDate = Boolean(!exam.pack.noSave && prevRes && !prevRes.dateReset && validTimestamp(prevRes.last?.date));
    if (!skipAsk && !exam.finished) {
      if (!await ask({ title: 'Mulai ulang paket?', text: 'Semua jawaban pada sesi ini akan dihapus.' + (hasDate ? ' Tanggal pengerjaan sebelumnya pada kartu paket ini juga akan direset.' : ''), ok: 'Mulai ulang', danger: true })) return;
    }
    clearExamDraft();
    const d = $('#dlg-result'); if (d.open) d.close();
    const p = exam.pack, inst = isPlanDiagnosticPack(p) ? false : exam.instant;
    let started = true;
    if (p.isTrikWrongRetry) {
      if (p.trikSetId) App.startTrikWrong(p.group, p.trikSetId);
      else App.startTrikAllWrong(p.group);
    } else if (p.group === 'MATERI') App.startMateriPractice(p.key.replace('MATERI-', ''));
    else if (exam.finished && p.adaptive && !p.plan) startWeakness(p.reviewScope);
    else started = startExam(exam.finished ? preparePack(findPack(p.key) || p) : p, { instant: inst, strict: exam.strict });
    if (started && hasDate) resetPackDate(rKey, p.nonKisi);
    if (document.activeElement) document.activeElement.blur();
  },
  resumeExamDraft(packKey = null) {
    if (exam && !exam.finished && (!packKey || exam.pack?.key === packKey)) {
      exam.paused = false;
      exam.tickAt = performance.now();
      saveExamDraft();
      go('#/ujian');
      return true;
    }
    if (exam && !exam.finished && packKey) saveExamDraft();
    const ok = restoreExamFromDraft({ unpause: true, packKey });
    if (!ok) toast('Sesi ujian tersimpan tidak ditemukan atau sudah selesai.');
    return ok;
  },
  openHomePanel(panel) {
    const dialog = $('#dlg-home-actions');
    paintHomePanel(panel, panel === 'recent' ? homeRecentItems() : []);
    if (!dialog.open) dialog.showModal();
  },
  resumeExamFromStart(packKey = null) {
    const key = packKey || pendingPack?.key || null;
    const d = $('#dlg-start'); if (d && d.open) d.close();
    pendingPack = null;
    App.resumeExamDraft(key);
  },
  async discardExamDraftPrompt(packKey = null) {
    if (loadExamDraft(packKey)?.pack.auditorMeasure) return;
    if (!await ask({ title: 'Buang sesi tersimpan?', text: 'Progres soal yang belum selesai akan dihapus dari cache.', ok: 'Buang sesi', danger: true })) return;
    clearExamDraft(packKey || null);
    if (exam && !exam.finished && (!packKey || exam.pack?.key === packKey)) exam = null;
    toast('Sesi tersimpan dibuang.');
    if (location.hash === '#/ujian') go('#/');
    else {
      const fromTryoutSessions = Boolean($('#tryout-sessions')?.open);
      route();
      if (fromTryoutSessions) ($('#tryout-sessions > summary') || $('.ui-choice-card'))?.focus();
    }
  },
  resumeLessonDraft() {
    const lr = activeLessonResume();
    if (!lr) { toast('Materi terakhir tidak ditemukan.'); return; }
    lessonOpen(lr.id, lr.i);
  },
  resumeMateriTopic(id) {
    const item = unfinishedMateriList().find(x => x.t.id === id);
    if (item) { lessonOpen(id, item.stepIdx); return; }
    const t = MATERI.find(x => x.id === id);
    if (!t) return;
    const done = lessonDone(t), steps = lessonSteps(t);
    const idx = steps.findIndex((_, i) => !done[i]);
    lessonOpen(id, idx >= 0 ? idx : 0);
  },
  dismissUnfinishedMateri(id) {
    const topic = MATERI.find(t => t.id === id);
    if (!topic) return;
    const key = lessonKey(topic);
    const st = lessonStore[key] || (lessonStore[key] = { done: {} });
    st.hiddenHome = Date.now();
    store.set(LESSON_KEY, lessonStore);
    if (loadLessonDraft()?.id === id) clearLessonDraft();
    toast('Disembunyikan dari daftar Lanjutkan.');
    if (location.hash !== '#/ujian' && (!exam || $('#dlg-home-actions')?.open)) route();
  },
  discardLessonDraft() {
    lesson = null;
    const el = $('#lesson'); if (el) el.remove();
    if (!rk) document.documentElement.classList.remove('lx-open');
    clearLessonDraft();
    if (!exam && location.hash !== '#/ujian') route();
  },
  resumeRkDraft() {
    const d = loadRkDraft();
    if (!d) return;
    if (d.mode === 'topic') rkOpen(d.key, d.ch, d.scrollTop || 0);
    else if (d.mode === 'global') rkOpenGlobal(d.key, d.scrollTop || 0);
  },
  discardRkDraft() {
    rk = null;
    const el = $('#rangkuman'); if (el) el.remove();
    if (!lesson) document.documentElement.classList.remove('lx-open');
    clearRkDraft();
    if (location.hash !== '#/ujian' && (!exam || $('#dlg-home-actions')?.open)) route();
  },
  confirmLeaveSave(deferred = false) {
    const d = $('#dlg-leave-exam'); if (d && d.open) d.close();
    if (!exam || exam.finished) { App.exitToList(); return; }
    const prior = { paused: exam.paused, pauseUsed: exam.pauseUsed };
    if (deferred) exam.paused = true;
    if (deferred || (exam.strict && !timedMeasurement(exam.pack) && exam.remaining != null)) exam.pauseUsed = true;
    if (!saveExamDraft()) {
      Object.assign(exam, prior);
      toast('Progres belum tersimpan. Periksa ruang penyimpanan browser.');
      return;
    }
    const back = exam.pack.plan ? '#/planning'
      : exam.pack.returnHash ? exam.pack.returnHash
        : exam.pack.group === 'MATERI' ? '#/materi'
          : exam.pack.mode === 'SKB' ? '#/skb/' + exam.pack.group
            : exam.pack.mode === 'SKD' ? '#/skd' : '#/';
    if (Object.hasOwn(SKD_GROUPS, exam.pack.group)) ui.skdTab = exam.pack.group;
    exam = null;
    toast(deferred ? 'Tryout ditunda. Pilih Lanjutkan pada kartu paket.' : 'Progres disimpan. Pilih Lanjutkan untuk kembali ke soal.');
    go(back);
  },
  confirmLeaveDiscard() {
    const d = $('#dlg-leave-exam'); if (d && d.open) d.close();
    clearExamDraft();
    App.exitToList();
  },
  async leaveExam() {
    if (!exam || exam.finished) { App.exitToList(); return; }
    if (timedMeasurement(exam.pack)) {
      if (await ask({ title: 'Keluar sementara dari tes?', text: 'Jawaban tersimpan dan waktu pengukuran terus berjalan.', ok: 'Simpan dan keluar' })) App.confirmLeaveSave();
      return;
    }
    const s = activeExamSummary();
    const d = planDlg('dlg-leave-exam');
    d.innerHTML = `
      <div class="modal-box max-w-md">
        <h3 class="text-xl font-extrabold text-neutral">Keluar Sementara atau Buang Sesi?</h3>
        <p class="mt-2 text-sm text-base-content/75">Anda telah menangani <b>${s ? s.handled : 0} dari ${exam.qs.length} soal</b> (${esc(exam.pack.title)}). Pilih <b>Simpan &amp; Keluar</b> agar bisa melanjutkan nanti persis dari posisi ini.</p>
        <div class="ui-leave-actions">
          <button type="button" class="btn btn-primary font-extrabold" onclick="App.confirmLeaveSave()">💾 Simpan &amp; Keluar (Lanjut Nanti)</button>
          <button type="button" class="btn btn-outline btn-error" onclick="App.confirmLeaveDiscard()">🗑 Buang Sesi Ini</button>
          <button type="button" class="btn btn-ghost" onclick="$('#dlg-leave-exam').close()">Kembali ke Soal</button>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Tutup">tutup</button></form>`;
    if (!d.open) d.showModal();
  },
  exitToList(returnHash) {
    const d = $('#dlg-result'); if (d.open) d.close();
    clearExamDraft();
    const back = returnHash || (exam && exam.pack.plan ? '#/planning'
      : exam && exam.pack.returnHash ? exam.pack.returnHash
        : exam && exam.pack.group === 'MATERI' ? '#/materi'
          : exam && exam.pack.mode === 'SKB' ? '#/skb/' + exam.pack.group
            : exam && exam.pack.mode === 'SKD' ? '#/skd' : '#/');
    if (exam && exam.pack.mode === 'SKD' && !exam.pack.measureDay) ui.skdTab = exam.pack.group;
    exam = null;
    go(back);
  },
  leaveToMateri() { const d = $('#dlg-result'); if (d && d.open) d.close(); },

  /* database */
  uploadDb(files) {
    if (!files || !files.length) return;
    let processed = 0, added = 0;
    const list = Array.from(files).filter(f => /\.(js|json)$/i.test(f.name));
    if (!list.length) return;
    list.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const before = bankTotal();
        window.__persistPacks = true;
        try {
          if (/\.json$/i.test(file.name)) {
            const parsed = JSON.parse(e.target.result);
            const isHotsFile = /hots/i.test(file.name);
            const packObj = Array.isArray(parsed)
              ? { packId: file.name, hotsMode: isHotsFile, hotsBatch: isHotsFile ? `db_${file.name}_${Date.now()}` : undefined, questions: parsed }
              : { ...parsed, hotsMode: Boolean(parsed?.hotsMode || isHotsFile), hotsBatch: parsed?.hotsBatch || (isHotsFile ? `db_${file.name}_${Date.now()}` : undefined) };
            window.registerCPNSQuestions(packObj);
          } else {
            new Function(e.target.result)();   // file .js bank soal milikmu sendiri
          }
        } catch (err) { console.warn('Gagal membaca file DB:', file.name, err); }
        window.__persistPacks = false;
        added += bankTotal() - before; processed++;
        if (processed === list.length) {
          indexBuckets();
          const st = $('#db-status');
          if (st) { st.classList.remove('hidden'); st.textContent = `${processed} file diproses • +${added} soal baru • total ${fmtNum(bankTotal())} soal.`; }
          const tb = $('#db-tbody'); if (tb) tb.innerHTML = dbRows();
        }
      };
      reader.readAsText(file);
    });
  },
  downloadTemplate() {
    const tpl = `// Template file soal — simpan sebagai db/skb/db_skb_extra.js atau db/skd/db_skd_extra.js
window.registerCPNSQuestions({
  packId: "pack_contoh_1",
  bucket: "SKB_PRAKOM",          // SKD_TWK | SKD_TIU | SKD_TKP | SKB_PRAKOM | SKB_HUKUM | ...
  questions: [
    {
      id: "CUSTOM-0001",
      examType: "SKB_PRAKOM",
      category: "SKB PRANATA KOMPUTER",   // untuk SKD isi: TWK / TIU / TKP
      sub: "Jaringan Komputer & Subnetting",
      q: "Berapa jumlah host valid pada subnet /26?",
      options: ["A. 30", "B. 62", "C. 64", "D. 126", "E. 254"],
      ans: 1,                              // index jawaban benar (0 = A)
      scores: [0, 5, 0, 0, 0],             // TKP: isi skor 1-5 untuk tiap opsi
      trick: "Host = 2ⁿ − 2, /26 punya 6 bit host => 64 − 2 = 62.",
      explanation: "Netmask /26 = 255.255.255.192 → 2⁶ − 2 = 62 host."
    }
  ]
});
`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([tpl], { type: 'text/javascript' }));
    a.download = 'db_tambahan_contoh.js'; a.click(); URL.revokeObjectURL(a.href);
  },
  async resetProgress() {
    if (!await ask({ title: 'Reset progres latihan?', text: 'Riwayat skor, laporan harian, siklus pengukuran, soal salah, dan catatan kelemahan akan dihapus. Target formasi dan catatan ID soal untuk pengacakan Tryout tetap tersimpan.', ok: 'Reset sekarang', danger: true })) return;
    skdTryoutRotation.retainBeforeReset();
    seen.clear(); seenKeys.clear(); seenPatterns.clear(); results = {}; nonKisiResults = {};
    exam = null; lesson = null; rk = null;
    clearExamDraft('__ALL__'); clearLessonDraft(); clearRkDraft();
    Object.values(lessonStore || {}).forEach(e => { if (e) { delete e.lastStep; delete e.hiddenHome; delete e.scores; } });
    store.set(LESSON_KEY, lessonStore);
    examHistory = []; store.set(HISTORY_KEY, examHistory);
    store.set('cpns_daily_log_reset_at', Date.now());
    store.set(progressTools.logKey, []);
    store.del(progressTools.reviewKey);
    store.del(DAILY_FOCUS_KEY);
    storeMeasure(null);
    store.del('cpns_seen_qids_v2'); store.del('cpns_results_v3'); store.del(NON_KISI_RESULTS_KEY);
    window.Auth?.tombstoneMany?.('wrong', Object.keys(wrongMap || {}));
    wrongMap = {}; store.set(WRONG_KEY, wrongMap);
    clearWeaknessTracking();
    trikProgress = {}; store.del(TRIK_PROGRESS_KEY);
    resetHotsProgress();
    if (planCfg) {
      const prevAt = planCfg.at || 0;
      const now = Date.now() <= prevAt ? prevAt + 1 : Date.now();
      planCfg.at = now; planCfg.updated = now; planCfg.phases = {}; planCfg.reviewed = {}; planCfg.focusDays = {}; planCfg.focusDetails = {}; planCfg.lastDay = null;
      store.set(PLAN_KEY, planCfg);
      planQ = { at: now, sets: {} }; store.set(PLANQ_KEY, planQ);
    }
    toast('Seluruh riwayat & catatan kelemahan direset.'); route();
  }
};
window.App = App;
window.GocpnsBridge = {
  store, BANK, questions, planDlg, planQIndex, toast, ask, esc, questionText, questionOption: escO, icon, fmtNum,
  getTargetBucket: () => targetPreference().bucket,
  getTargetRole: () => targetPreference().role,
  skbMeta,
  getMateriList: () => MATERI,
  getResults: () => results,
  getReviews: () => reviews,
  getHistory: () => examHistory,
  getBookmarks: () => bookmarks,
  setBookmarkNote: (id, note) => toggleBookmarkById(id, note),
  removeBookmark: id => { const rid = questions.resolve(id); delete bookmarks[id]; delete bookmarks[rid]; store.set(BOOKMARK_KEY, bookmarks); window.Auth?.tombstone?.('book', rid); },
  getWrongMap: () => wrongMap,
  removeWrong: id => { const rid = questions.resolve(id); delete wrongMap[id]; delete wrongMap[rid]; store.set(WRONG_KEY, wrongMap); window.Auth?.tombstone?.('wrong', rid); },
  clearWrong: () => { window.Auth?.tombstoneMany?.('wrong', Object.keys(wrongMap)); wrongMap = {}; store.set(WRONG_KEY, wrongMap); },
  isRkRead,
  setRkReadState,
  hotsStepsFor,
  hotsCategoryStats,
  hotsOverallStats,
  hotsPackByKey,
  registerCustomHotsQuestions,
  syncAllHotsSteps,
  startCustomExam: (pack, opts) => startExam(pack, opts),
  rerender: () => { if (!exam && location.hash !== '#/ujian') route(); },
  onSyncChange(st) {
    const el = $('#home-sync-status');
    if (!el || !st) return;
    if (!st.online) {
      el.className = 'mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900';
      el.innerHTML = `<b>Offline Mode Aktif</b> · Seluruh materi &amp; CAT berjalan tanpa internet. Progres otomatis disimpan lokal${st.pending ? ` (${st.pending} perubahan)` : ''} &amp; siap disinkron saat online.`;
    } else if (st.dirty) {
      el.className = 'mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900';
      el.innerHTML = '<span><b>Online kembali</b> · Mengamankan progres yang dikerjakan saat offline...</span><button type="button" class="btn btn-xs btn-primary" onclick="window.Auth?.syncNow?.()">Sinkronkan</button>';
    } else {
      el.className = 'mt-1.5 text-[0.72rem] font-semibold text-emerald-700';
      el.innerHTML = `✓ Offline PWA siap · progres otomatis tersimpan lokal${st.hasServer && st.loggedIn ? ' &amp; tersinkron ke akun' : ''}`;
    }
  }
};

/* ---------- pengaman: auto-simpan cache sesi ujian, materi & rangkuman saat keluar / refresh / pindah app ---------- */
const persistOpenSessionDrafts = () => {
  saveExamDraft();
  if (lesson && lesson.phase !== 'result') {
    if (lesson.phase === 'quiz') lessonSetPart(lesson);
    saveLessonDraft(true);
  }
  if (rk) saveRkDraft(true);
};
document.addEventListener('visibilitychange', () => { if (document.hidden) persistOpenSessionDrafts(); });
window.addEventListener('pagehide', persistOpenSessionDrafts);
window.addEventListener('beforeunload', persistOpenSessionDrafts);

/* ---------- v33: tutup menu garis tiga bila klik di luar / tekan Esc ---------- */
document.addEventListener('click', e => {
  const m = $('#hmenu');
  if (m && !m.hidden && !e.target.closest('#hmenu') && !e.target.closest('.mburger')) { m.hidden = true; const b = $('.mburger'); if (b) b.setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('keydown', e => {
  const m = $('#hmenu');
  if (e.key === 'Escape' && m && !m.hidden) { m.hidden = true; const b = $('.mburger'); if (b) b.setAttribute('aria-expanded', 'false'); }
});

/* ---------- keyboard ---------- */
document.addEventListener('keydown', e => {
  if (location.hash !== '#/ujian' || !exam || document.querySelector('dialog[open]')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;
  const k = e.key.toUpperCase();
  if (e.key === 'ArrowRight') App.next();
  else if (e.key === 'ArrowLeft') App.prev();
  else if (k === 'T' && isPlanDiagnosticPack(exam.pack)) App.toggleDontKnow();
  else if (k === 'R' && !isPlanDiagnosticPack(exam.pack)) App.toggleDoubt();
  else if (LETTERS.includes(k) && exam.qs[exam.idx] && (k.charCodeAt(0) - 65) < exam.qs[exam.idx].options.length) App.pick(k.charCodeAt(0) - 65);
});

/* ---------- mulai ---------- */
function init() {
  try { (store.get('cpns_custom_packs_v2', [])).forEach(p => window.registerCPNSQuestions(p)); } catch (e) { /* abaikan */ }
  // db_skd_extra.js kini dimuat sinkron dari index.html agar langsung siap offline;
  // db_skb_extra.js tetap opsional bila pengguna menambahkan bank soal tambahan lokal.
  ['./db/skb/db_skb_extra.js'].forEach(src => {
    const s = document.createElement('script'); s.src = src; s.async = true; s.onerror = () => { };
    document.head.appendChild(s);
  });
  function updateBankIndex() {
    invalidateBankPools();
    planIdx = null;
    indexBuckets();
    const ids = Array.from(seen, questions.resolve);
    seen.clear();
    ids.forEach(id => seen.add(id));
    const idx = planQIndex();
    seen.forEach(id => {
      const q = idx.get(id);
      if (q) { seenKeys.add(questions.key(q)); seenPatterns.add(questions.pattern(q)); }
    });
  }
  updateBankIndex();
  syncAllHotsSteps();
  if (planCfg?.test === 'GABUNG' && targetSkbKeys().includes('SKB_' + planCfg.cat)) reserveFinalSkb(planCfg);
  window.__onDbChange = () => {
    lxChoices.clear(); lxPlans.clear();
    updateBankIndex();
    syncAllHotsSteps();
    if (!exam && location.hash !== '#/ujian') route();
  };
  route();
  const skipOb = store.get('cpns_onboard_skip_v1', false);
  const hasConfirmedTarget = !!(studyTarget && activeSkbBucket() && (studyTarget.confirmed || store.get(ONBOARD_DONE_KEY, false) || studyTarget.at));
  const authOpen = !!document.getElementById('dlg-auth')?.open;
  if (!skipOb && !hasConfirmedTarget && !authOpen && location.hash !== '#/ujian') {
    window.Auth?.openOnboarding?.();
  }
}
init();
