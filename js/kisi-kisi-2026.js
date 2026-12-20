/* Lampiran I F KepmenPANRB 674/2026. Pembagian internal paket adalah rancangan latihan GOCPNS. */
(function () {
  const skdSource = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=15';
  const auditorSource = 'https://www.bkn.go.id/wp-content/uploads/2024/11/5457_Materi-Pokok-SKB-dengan-CAT-Pengadaan-CPNS-TA-2024.pdf#page=12';
  const tiuTypes = {
    Verbal: ['silogisme', 'induktif', 'analitis'],
    Numerik: ['berhitung', 'deret', 'perbandingan', 'cerita'],
    Figural: ['serial', 'analogi-gambar', 'matriks']
  };

  // Ingatan sejarah yang diuji sendiri sebagai nama, tanggal, atau lokasi.
  const trivia = new Set(`
    0031 0063 0068 0186 0196 0223 N0041 N0042 N0223 N0224 N0225 N0226 N0227 N0228 N0229 N0230 N0231
    N0234 X0061 X0062 X0063 X0064 X0065 X0066 X0067 X0068 X0069 X0070 X0072 X0075 X0076 X0077 X0078
    X0211 X0212 X0213 X3829 X3830 X3831 X3832
  `.trim().split(/\s+/).map(id => 'SKD-TWK-' + id));

  const induction = new Set([
    'SKD-TIU-N0019', 'SKD-TIU-N0020', 'SKD-TIU-X0036', 'SKD-TIU-X0038'
  ]);
  const appliedAudit = new Set([
    'aud-uq-pbj-konsolidasi', 'aud-exp-pbj-konsolidasi-split-04', 'aud-exp-pbj-bast-denda-06',
    'aud-uq-desa-pajak', 'aud-exp-siswaskeudes-redflag-21', 'aud-exp-evaluasi-apbdes-pad-29',
    'aud-exp-spm-evaluasi-daerah-37', 'aud-exp-perizinan-oss-audit-49',
    'SKB-AUD-V6203', 'SKB-AUD-V6204', 'SKB-AUD-V6206', 'SKB-AUD-V6207',
    'SKB-AUD-V6256', 'SKB-AUD-V6257', 'SKB-AUD-V6268', 'SKB-AUD-V6269', 'SKB-AUD-V6270'
  ]);
  const oldPsychFormat = new Set(['SKB-AUD-V6263', 'SKB-AUD-V6279']);
  const auditorSkills = new Set([
    'standar-etika', 'assurance-consulting', 'rencana-audit', 'grc', 'fraud',
    'proses-risiko', 'penerapan-metode', 'buku-audit-kka', 'perubahan-metode'
  ]);

  function skill(q, bucket) {
    const sub = String(q.sub || '').toLowerCase();
    const stem = String(q.q || '').toLowerCase();
    const fam = q.fam || '';
    switch (bucket) {
      case 'SKD_TWK':
        if (trivia.has(q.id) || /strategi nilai/.test(sub)) return null;
        if (/bahasa|eyd|ejaan|kalimat efektif/.test(sub)) return 'bahasa';
        if (/bela negara|ketahanan|pertahanan/.test(sub)) return 'bela-negara';
        if (/integritas|akuntabilitas|etika|netralitas/.test(sub)) return 'integritas';
        if (/pilar negara|konsensus|pancasila|uud|konstitusi|tata negara|pemerintahan|otonomi|ham|regulasi asn/.test(sub)) return 'konsensus';
        if (/nasionalisme|sejarah|persatuan|geopolitik|wawasan nusantara/.test(sub)) return 'nasionalisme';
        return null;
      case 'SKD_TKP':
        if (/radikalisme|moderasi|hoaks/.test(sub)) return 'antiradikalisme';
        if (/jejaring|sinergi|kolaborasi/.test(sub)) return 'jejaring';
        if (/sosial budaya|toleransi|harmoni/.test(sub)) return 'sosial-budaya';
        if (/layanan|pelayanan/.test(sub)) return 'pelayanan';
        if (/teknologi|\btik\b|keamanan data|etika ai/.test(sub)) return 'adaptasi-tik';
        if (/profesional|akuntabilitas|etos kerja/.test(sub)) return 'profesionalisme';
        return null;
      case 'SKD_TIU':
        if (/^figural/.test(sub)) {
          if (/(ketidaksamaan|odd one out)/.test(sub) && !/matriks, serial/.test(sub)) return null;
          if (/^(?:skd-tiu-x810[5-7]|skd-tiu-x6019)$/i.test(q.id) || /kubus|jaring-jaring/.test(stem)) return null;
          if (/matriks/.test(stem)) return 'matriks';
          if (/deret gambar|gambar ke-\d|gambar (?:berikutnya|selanjutnya)|gambar berikut yang melanjutkan/.test(stem)) return 'serial';
          if (/analogi/.test(sub) || /pasangan (?:gambar|kedua)|gambar pertama ke gambar kedua/.test(stem)) return 'analogi-gambar';
          if (/matriks/.test(sub)) return 'matriks';
          if (/serial/.test(sub)) return 'serial';
          return null;
        }
        if (/^verbal/.test(sub)) {
          if (/induktif/.test(sub) || induction.has(q.id)) return 'induktif';
          if (/silogisme|premis|de morgan|negasi|penalaran logis/.test(sub)) return 'silogisme';
          if (/analitis|logika tim|penalaran posisi/.test(sub) && !/kecukupan data/.test(sub)) return 'analitis';
          return null;
        }
        if (/kuantitatif|kuantitas p vs q/.test(sub)) return 'perbandingan';
        if (/deret huruf|(?:dua )?huruf berikut/.test(stem) || /deret huruf|pangkat memangkat/.test(sub)) return null;
        if (/deret angka & huruf/.test(sub) && /huruf/.test(fam + ' ' + stem)) return null;
        if (/deret & hitung/.test(sub)) {
          if (/deret/.test(stem)) return 'deret';
          return /\b2\^\(3x|sisa pembagian 3¹⁰⁰/.test(stem) ? null : 'berhitung';
        }
        if (/deret angka/.test(sub)) return 'deret';
        if (/soal cerita|aplikasi cerita|grafik data|tabel .*(data|debit)|proyek & tambah/.test(sub)) {
          return /\bpeluang\b|berapa (?:banyak )?cara membentuk/.test(stem) ? null : 'cerita';
        }
        if (/himpunan|peluang|kombinator/.test(sub)) {
          if (/himpunan-tiga-lingkaran/.test(fam) || /mahir keduanya|bisa keduanya|menyukai materi|siswa mengikuti kelas|memakai materi|dua lampu menyala/.test(stem)) return 'cerita';
          return null;
        }
        if (/aljabar & pola bilangan/.test(sub)) {
          if (fam === 'geometri-tak-hingga' && /bola/.test(stem)) return 'cerita';
          return /selisih-kuadrat-pola|desimal-berulang/.test(fam) ? 'berhitung' : null;
        }
        if (/pola n\+1/.test(sub)) {
          if (/pola|suku|uₙ/.test(stem) && !/faktorial/.test(fam)) return 'deret';
          return null;
        }
        if (/berhitung|desimal realistis|ketimpangan ganda/.test(sub)) return 'berhitung';
        if (/^numerik - perbandingan$/.test(sub)) return 'cerita';
        if (/taktis/.test(sub)) {
          return /bandingkan|hubungan antara nilai p/.test(stem) ? 'perbandingan' : 'berhitung';
        }
        return null;
      case 'SKB_AUDITOR':
        if ((q.auditorTi || q.auditorCase) && auditorSkills.has(q.auditorSkill)) return q.auditorSkill;
        if (appliedAudit.has(q.id)) return 'penerapan-metode';
        if (/wawancara|psikotes/.test(sub)) return null;
        if (/buku audit/.test(sub)) return 'buku-audit-kka';
        if (/audit universe/.test(sub)) return 'rencana-audit';
        if (/fraud|investigatif/.test(sub)) return 'fraud';
        if (/assurance|consulting/.test(sub)) return 'assurance-consulting';
        if (/^grc/.test(sub)) return 'grc';
        if (/metodologi|teknik audit|studi kasus audit/.test(sub)) return 'penerapan-metode';
        if (/saipi|standar audit/.test(sub)) return 'standar-etika';
        return null;
      default:
        return null;
    }
  }

  const inScope = (q, bucket) => !['SKD_TWK', 'SKD_TIU', 'SKD_TKP', 'SKB_AUDITOR'].includes(bucket) || Boolean(skill(q, bucket));
  const subtest = q => Object.keys(tiuTypes).find(type => tiuTypes[type].includes(skill(q, 'SKD_TIU')));

  function filterBank(bank) {
    for (const bucket of ['SKD_TWK', 'SKD_TIU', 'SKD_TKP', 'SKB_AUDITOR']) {
      bank[bucket] = (bank[bucket] || []).filter(q => {
        if (bucket === 'SKB_AUDITOR' && /^Wawancara/.test(q.sub)) {
          (bank.WAWANCARA_AUDITOR ||= []).push(q);
        } else if (bucket === 'SKB_AUDITOR' && /^Psikotes/.test(q.sub) && !oldPsychFormat.has(q.id)) {
          q.fam = q.id === 'SKB-AUD-V6278' ? 'aud72-psi-klerikal' : 'aud72-psi-kepribadian';
          (bank.PSIKOTES_AUDITOR ||= []).push(q);
        } else {
          return inScope(q, bucket);
        }
        return false;
      });
    }
  }

  window.CPNSKisi2026 = { skill, inScope, subtest, tiuTypes, filterBank, skdSource, auditorSource };
})();
