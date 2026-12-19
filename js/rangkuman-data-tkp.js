/* ==========================================================================
   Rangkuman Visual TKP — Ringkas, Tajam & Siap Cetak (1 Lembar Inti)
   Disesuaikan ringkas karena konsep TKP sudah dipahami pengguna.
   ========================================================================== */
(function () {
  window.GOCPNS_RK_TKP = {
    group: 'TKP',
    tone: 'tkp',
    kicker: 'RANGKUMAN RINGKAS SKD · TKP',
    title: 'Rangkuman Cepat TKP: Tangga Skor 5 &amp; Checklist 6 Indikator',
    desc: 'Dirangkum ringkas dalam satu lembar fokus untuk penyegaran cepat sebelum try out atau ujian — cukup mengingat pembeda Skor 5 vs Skor 4 serta kasus modern (AI, UU PDP, Kerja Hybrid, Netralitas).',
    banner: 'img/rangkuman/banner-tkp.jpg',
    bannerAlt: 'Ilustrasi tangga lima tingkat menuju bintang emas melambangkan skor 5 TKP',
    stats: ['1 Lembar Padat', 'Tangga Skor 5-4-3-2-1', '6 Indikator + Kasus Modern', 'Siap Cetak'],
    sections: [
      {
        id: 'tkp-inti',
        num: '1',
        title: 'Pembeda Skor 5 dan Skor 4',
        subtitle: 'Nilai opsi berdasarkan masalah, peran, dan urgensi dalam skenario. Tangga membantu mengingat pembeda respons.',
        cols: 1,
        blocks: [
          {
            type: 'card',
            accent: 'tkp',
            title: 'Tangga Skor 5–4–3–2–1',
            badge: 'Penyegar Cepat',
            badgeTone: 'tkp',
            svgDiagram: 'tkpTangga',
            formula: 'Cari respons yang <b>aman, sesuai wewenang, dan menyelesaikan kebutuhan langsung</b>. Koordinasi dan pencegahan berguna jika relevan dengan situasi.',
            trap: '⚠️ Jika diminta langkah pertama, dahulukan tindakan yang paling mendesak dan bisa dilakukan dalam peranmu.'
          },
          {
            type: 'card',
            accent: 'tkp',
            title: 'Checklist 6 Indikator &amp; Kasus Modern',
            table: {
              headers: ['Indikator / Isu', 'Fokus Utama Skor 5', 'Respons yang Perlu Dihindari'],
              rows: [
                ['<b>Pelayanan Publik</b>', 'Cepat, akurat, empati, tanpa pungli, patuh SOP, beri jalur solusi resmi.', 'Meloloskan berkas tak lengkap karena "kasihan".'],
                ['<b>Jejaring Kerja</b>', 'Koordinasi lintas unit, berbagi tugas &amp; info terbuka, cari win-win.', 'Mengerjakan semua sendiri atau menyalahkan tim lain.'],
                ['<b>Sosial Budaya</b>', 'Inklusif, hormati keragaman, tegur santun, jembatani dialog.', 'Membiarkan candaan SARA atau bersikap apatis.'],
                ['<b>TIK, AI &amp; UU PDP</b>', 'Verifikasi data, lindungi data pribadi, pakai AI sesuai kebijakan &amp; cek fakta, lapor insiden.', 'Mengunggah data warga ke AI publik (<i>Shadow AI</i>) tanpa izin.'],
                ['<b>Profesionalisme</b>', 'Tanggung jawab, jujur atas kesalahan, terima kritik, atur prioritas &amp; tenggat.', 'Menutupi salah atau menunda pekerjaan mendesak.'],
                ['<b>Anti Radikalisme</b>', 'Moderasi, tabayyun, setia Pancasila/NKRI, lapor bila mengarah ekstrem.', 'Sebar info kebencian atau langsung menghakimi di medsos.'],
                ['<b>Kerja Hybrid &amp; Netralitas</b>', 'Susun jadwal sinkron/papan tugas terukur; tolak &amp; lapor ajakan politik praktis meski di luar jam kerja.', 'Menganggap medsos pribadi bebas dari aturan netralitas ASN.']
              ]
            },
            qa: {
              q: 'Saat memakai AI publik untuk merangkum berkas layanan masyarakat, rekan menyarankan langsung menempelkan data NIK &amp; nama warga agar cepat. Pilih aksi skor 5:',
              a: 'Menolak menempel data pribadi, menyamarkan/menghapus identitas (anonimisasi), memakai saluran resmi, dan mengingatkan rekan sesuai UU PDP',
              fast: 'Cek dua lapis: <b>verifikasi izin dan cegah pengungkapan data</b>. Penghapusan nama saja bisa menyisakan data yang dapat mengidentifikasi warga.'
            }
          }
        ]
      }
    ]
  };
})();
