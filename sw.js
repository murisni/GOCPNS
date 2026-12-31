/* Service worker GOCPNS — agar bisa dipasang & dibuka offline.
   Strategi: jaringan dulu (selalu dapat versi terbaru), cadangan dari cache saat offline.
   Naikkan VERSI jika menambah/mengganti file agar cache lama dibersihkan. */
const VERSI = 'cat-cpns-v191';
const INTI = [
  './js/skd-pattern-assignments.js',
  './js/skd-patterns.js', './js/pola-tiu-kotak.js', './js/skd-penguatan-2026.js', './js/skd-coverage-packs.js', './js/skd-tryout-rotation.js',
  './db/skd/twk-penguatan.js', './js/materi-twk-terapan.js',
  './js/uud-naskah.js', './js/uud-latihan.js', './img/uud-pasal-3d.webp',
  './img/home-target-skd.webp', './img/home-fokus-hari-ini.webp',
  './img/tryout-icons.png',
  './js/pola-tiu-tabel-setara.js',
  './js/pola-tiu-terapan.js', './js/pola-tiu-hubungan.js', './js/pola-tiu-peluang.js', './js/pola-tiu-spasial.js',
  './js/materi-visual.js', './js/tiu-visual.js', './css/materi-visual.css', './img/materi-skd.png', './img/materi-skb.png',
  './db/skd/twk-terapan.js', './db/skd/kasus-prioritas.js', './db/skd/revisi-skd.js', './js/skd-study.js',
  './', './index.html', './manifest.webmanifest',
  './js/tiu-figural-visuals.js', './js/tiu-fractions.js', './js/skd-challenges.js', './js/materi-inti-skd.js', './js/materi-inti-twk.js', './js/materi-inti-tiu.js', './js/materi-inti-tkp.js',
  './js/hint-scenarios.js', './js/hint-reasoning.js', './js/hint-context.js', './js/hint-professions.js', './js/hint-practice.js',
  './css/app.css', './css/study-ui.css', './js/hint-patterns.js', './js/hint-cases.js', './js/study-hints.js', './img/pendamping-hint.webp', './css/profile.css', './js/panduan_skd.js',
  './js/hint-cases-technical.js', './js/hint-cases-health.js', './js/hint-cases-government.js', './js/hint-cases-learning.js',
  './js/hint-cases-practice.js',
  './js/hint-cases-audit.js',
  './js/progress-tools.js', './js/app-progress.js', './db/skd/db_skd_pengukuran.js',
  './db/skd/db_skd_cadangan_2026.js', './db/skb/db_skb_auditor_cadangan_2026.js',
  './js/materi-tiu-pola.js', './js/pola-tiu-verbal.js', './js/pola-tiu-numerik.js', './js/pola-tiu-figural.js', './js/pola-tiu-lanjutan.js', './js/trik-tiu.js', './js/trik-twk.js',
  './js/db-core.js', './js/materi.js', './js/materi_extra.js', './js/materi_extra2.js', './js/materi_extra3.js', './js/materi_fix_v23.js', './js/materi_uud_pasal_v23.js', './db/skd/db_skd_twk_v4.js', './db/skb/db_skb_prakom_v4.js', './js/patches_v21.js', './js/patches_v24.js', './js/materi_tiu_v25.js', './js/materi_tiu_studi_v27.js', './js/patches_v25.js', './js/patches_v28.js', './db/skd/db_skd_fix_v30.js', './js/patches_v30.js', './db/skd/db_skd_tiu_v4.js', './db/skd/db_skd_tiu_figural.js', './db/skb/db_skb_prakom_v3.js', './js/materi_v31_core.js', './js/materi_twk_v31.js', './js/materi_twk_v31b.js', './js/materi_tiu_v31.js', './js/materi_tiu_sulit_v31.js', './db/skd/db_skd_twk_v31.js', './db/skd/db_skd_tiu_v31a.js', './db/skd/db_skd_tiu_v31b.js', './db/skd/db_skd_tkp_v7.js', './js/materi_tiu_v32.js', './db/skd/db_skd_tiu_v32.js', './db/skd/db_skd_twk_v32.js', './js/patches_v35.js', './js/materi_skb_hukum_v35.js', './js/materi_skb_keuangan_v35.js', './js/materi_skb_pendidikan_v35.js', './js/materi_skb_kesehatan_v35.js', './db/skb/db_skb_hukum_v35.js', './db/skb/db_skb_keuangan_v35.js', './db/skb/db_skb_pendidikan_v35.js', './db/skb/db_skb_kesehatan_v35.js', './db/skd/db_skd_tiu_v36.js', './db/skd/db_skd_twk_v36.js', './db/skd/db_skd_tiu_v38.js', './db/skd/db_skd_twk_v38.js', './db/skd/db_skd_tkp_v38.js', './js/materi_tiu_v36.js', './js/materi_twk_v36.js', './js/materi_tkp_v36.js', './db/skd/db_skd_gocpns.js', './db/skb/db_skb_prakom_gocpns.js', './js/materi_gocpns.js', './js/materi_v38.js', './db/skb/db_skb_kemen_prakom.js', './db/skb/db_skb_all_formasi.js', './db/skb/db_skb_expansion.js', './db/skb/db_skb_profesi_v53.js', './db/skd/db_skd_visual_hots.js', './db/skd/db_skd_ebook_hots.js', './js/materi_hots_ebook.js', './db/skd/db_skd_induktif.js', './js/materi_induktif.js', './db/skd/db_skd_figural_hots.js', './db/skd/db_skd_wacana_bkn.js', './db/skd/db_skd_hots_bkn_v60.js', './db/skd/db_skd_ultra_v66.js', './db/skd/db_skd_ultra_v69.js', './db/skd/db_skd_tkp_hots_v75.js', './db/skd/db_skd_tiu_pola_v80.js', './js/materi_strategi_v58.js', './js/materi_ultra_hots_v60.js', './js/materi_ultra_hots_v66.js', './js/materi_ultra_hots_v69.js', './db/skb/db_skb_profesi_expand_v58.js', './db/skb/db_skb_auditor_bpkp_v62.js', './js/materi_bpkp_auditor_v62.js', './db/skb/db_skb_auditor_psikotes_v72.js', './js/materi_bpkp_psikotes_wawancara_v72.js', './db/skb/db_skb_perkantoran_v81.js', './js/materi_perkantoran_kemenkum_v81.js', './js/patches_quality_v58.js', './js/patches_antibias_v59.js', './js/patches_skb_auditor_v62.js', './js/patches_hots_align_v78.js', './js/patches_v80_materi_tiu.js', './js/dedupe_v35.js', './js/study-content-v43.js', './js/config.js', './js/auth.js', './js/app.js', './js/kemen_suite.js', './js/notif_v37.js', './db/skd/db_skd_extra.js', './db/skd/db_skd_tiu_cepat.js',
  './db/skd/db_skd_twk.js', './db/skd/db_skd_tiu.js', './db/skd/db_skd_tkp.js',
  './db/skd/db_skd_latihan_2026.js', './db/skb/db_skb_psikotes_bpkp_2026.js',
  './db/skd/patch-skd-tkp-quality.js', './db/skd/tkp-alasan-skor.js',
  './js/question-curation.js', './js/kisi-kisi-2026.js', './js/materi-kisi-2026.js',
  './db/skd/db_skd_kisi_2026.js', './js/materi-akurat-2026.js', './db/skd/db_skd_akurat_2026.js', './db/skd/db_skd_pola_akurat_2026.js',
  './db/skd/db_skd_ebook_2026_twk.js', './db/skd/db_skd_ebook_2026_tiu.js', './db/skd/db_skd_ebook_figural_2026.js', './db/skd/db_skd_ebook_2026_tkp.js', './db/skd/db_skd_pola_ebook_2026.js', './js/materi-ebook-2026.js', './db/skd/db_skd_kisi2026_v120.js',
  './db/skb/db_skb_buku_audit_2026.js', './js/materi-auditor-ti.js', './db/skb/db_skb_auditor_ti.js',
  './db/skb/db_skb_auditor_kasus.js', './js/wawancara-auditor.js',
  './db/skd/db_skd_twk_v2.js', './db/skd/db_skd_twk_v3.js', './db/skd/db_skd_tiu_v2.js', './db/skd/db_skd_tiu_v3.js', './db/skb/db_skb_prakom_v2.js',
  './db/skb/db_skb_prakom.js', './db/skb/db_skb_kesehatan.js', './db/skb/db_skb_hukum.js',
  './db/skb/db_skb_keuangan.js', './db/skb/db_skb_pendidikan.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './img/garuda-pancasila.png', './img/sila-1-bintang.png', './img/sila-2-rantai.png', './img/sila-3-pohon-beringin.png',
  './img/sila-4-kepala-banteng.png', './img/sila-5-padi-kapas.png', './img/struktur-lembaga-negara.png',
  './img/hierarki-peraturan.png', './img/wilayah-laut-indonesia.png', './img/osi-7-layer.png',
  './img/topologi-jaringan.png', './img/arsitektur-spbe.png', './img/triase-igd.png',
  './img/segitiga-epidemiologi.png', './img/transformasi-kesehatan.png', './img/diagram-venn-tiu.png',
  './img/kecepatan-papasan-tiu.png',
  './img/twk-amandemen-uud.svg', './img/twk-asta-gatra.svg', './img/twk-bela-negara-nilai.svg', './img/twk-berakhlak.svg', './img/twk-dpr-dpd.svg', './img/twk-hak-presiden.svg', './img/twk-identitas-negara.svg', './img/twk-ideologi-terbuka.svg', './img/twk-jenis-paragraf.svg', './img/twk-kehakiman.svg', './img/twk-komponen-pertahanan.svg', './img/twk-kpk-9-nilai.svg', './img/twk-menuju-proklamasi.svg', './img/twk-mpr-susunan.svg', './img/twk-otda-urusan.svg', './img/twk-pembeda-korupsi.svg', './img/twk-pembukaan-uud.svg', './img/twk-pergerakan-nasional.svg', './img/twk-perjanjian-belanda.svg', './img/twk-perumusan-pancasila.svg', './img/twk-sistem-politik.svg', './img/twk-tonggak-sejarah.svg',
  './css/rangkuman.css', './js/rangkuman-data-twk.js', './js/rangkuman-data-tiu.js', './js/rangkuman-data-tkp.js',
  './js/rangkuman-posters-lib.js', './js/rangkuman-posters-tiu.js', './js/rangkuman-posters-twk.js', './js/rangkuman-posters-tkp.js',
  './js/rangkuman-visual.js',
  './js/rangkuman-pola-skd.js', './js/materi-pattern-icons.js', './js/materi-visual-pola.js', './js/skd-tes-ukur.js',
  './db/skd/db_skd_tes_ukur_twk.js', './db/skd/db_skd_tes_ukur_tiu.js', './db/skd/db_skd_tes_ukur_tkp.js',
  './img/rangkuman/banner-deret.jpg', './img/rangkuman/banner-tiu.jpg', './img/rangkuman/banner-twk.jpg', './img/rangkuman/banner-tkp.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI.map(src => new Request(src, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI && (/^cat-cpns-v\d+$/.test(k) || (k.startsWith('gocpns-v') && k.endsWith(':' + self.registration.scope)))).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const cache = caches.open(VERSI);
  e.respondWith(fetch(req).then(res => {
    if (res.ok) {
      const copy = res.clone();
      e.waitUntil(cache.then(c => c.put(req, copy)).catch(() => { }));
    }
    return res;
  }).catch(async () => {
    const c = await cache;
    return (await c.match(req, { ignoreSearch: true }))
      || (req.mode === 'navigate' && await c.match('./index.html'))
      || Response.error();
  }));
});

/* v37: klik notifikasi pengingat belajar -> buka/fokuskan aplikasi ke materi terkait */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const hash = (e.notification.data && e.notification.data.url) || '#/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) {
      if ('focus' in c) { c.focus(); if ('navigate' in c) { try { c.navigate(new URL(hash, self.registration.scope).href); } catch (x) { /* abaikan */ } } return; }
    }
    return self.clients.openWindow(new URL(hash, self.registration.scope).href);
  }));
});
