/* Lampiran I F KepmenPANRB 674/2026. Pembagian internal paket adalah rancangan latihan GOCPNS. */
(function () {
  const skdSource = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=15';
  const auditorSource = 'https://www.bkn.go.id/wp-content/uploads/2024/11/5457_Materi-Pokok-SKB-dengan-CAT-Pengadaan-CPNS-TA-2024.pdf#page=12';
  const tiuTypes = {
    Verbal: ['silogisme', 'induktif', 'analitis'],
    Numerik: ['berhitung', 'deret', 'perbandingan', 'cerita'],
    Figural: ['serial', 'analogi-gambar', 'matriks']
  };

  // Ingatan sejarah yang diuji sendiri sebagai nama, tanggal, nomor ketetapan/UU, atau lokasi.
  const trivia = new Set(`
    0031 0063 0068 0074 0089 0099 0186 0196 0207 0223 0240
    N0002 N0022 N0023 N0025 N0041 N0042 N0125 N0203 N0210 N0222 N0223 N0224 N0225 N0226 N0227 N0228 N0229 N0230 N0231 N0232 N0233 N0234 N0235
    X0007 X0010 X0011 X0056 X0061 X0062 X0063 X0064 X0065 X0066 X0067 X0068 X0069 X0070 X0072 X0075 X0076 X0077 X0078
    X0105 X0106 X0107 X0211 X0212 X0213 X0216 X0217 X0321 X0323 X3829 X3830 X3831 X3832
    EB-65 EB-115 EB-117 EB-118 EB-221 EB-223 EB-224 EB-225 EB-227 EB-228 EB-229 EB-230 EB-231 EB-233 EB-234 EB-235 EB-236 EB-237
    EB-240 EB-241 EB-242 EB-243 EB-244 EB-245 EB-246 EB-248 EB-249 EB-254 EB-255 EB-257 EB-262 EB-298 EB-327 EB-347 EB-355 EB-370 EB-481
  `.trim().split(/\s+/).map(id => 'SKD-TWK-' + id));

  // Soal sinonim/antonim/peribahasa/kata baku lepas yang tidak menguji penalaran wacana/kaidah EYD V.
  const kataBakuSinonim = new Set([
    'SKD-TWK-EB-124', 'SKD-TWK-EB-141', 'SKD-TWK-EB-142', 'SKD-TWK-X8099', 'SKD-TWK-K26-BI11', 'SKD-TWK-X8105',
    'SKD-TWK-0032', 'SKD-TWK-0242', 'SKD-TWK-0248', 'SKD-TWK-N0035', 'SKD-TWK-N0036',
    'SKD-TWK-N0140', 'SKD-TWK-X0097', 'SKD-TWK-X3833', 'SKD-TWK-X8094', 'SKD-TIU-EB-145'
  ]);
  const peluangKombinatorika = new Set(['SKD-TIU-X6014', 'SKD-TIU-X8083']);
  // Sandi huruf, bahasa, dan soal sikap yang salah kamar di TIU lama.
  const wrongTiuTopic = new Set([
    'SKD-TIU-N0017', 'SKD-TIU-EB-63', 'SKD-TIU-EB-147', 'SKD-TIU-EB-148',
    'SKD-TIU-EB-150', 'SKD-TIU-EB-151', 'SKD-TIU-EB-152', 'SKD-TIU-EB-153',
    'SKD-TIU-EB-156', 'SKD-TIU-EB-157', 'SKD-TIU-EB-159',
  ]);
  // Soal cacat/ambigu, kunci faktual salah, OCR ganda, atau salah kamar (TKP/non-TWK di SKD_TWK).
  const defectiveExcluded = new Set([
    'SKD-TIU-X5602',
    // TKP & non-TWK salah kamar di skd_ebook_2026_twk
    'SKD-TWK-EB-39', 'SKD-TWK-EB-47', 'SKD-TWK-EB-48', 'SKD-TWK-EB-49', 'SKD-TWK-EB-50',
    'SKD-TWK-EB-51', 'SKD-TWK-EB-52', 'SKD-TWK-EB-53', 'SKD-TWK-EB-172', 'SKD-TWK-EB-173', 'SKD-TWK-EB-174',
    'SKD-TWK-EB-119', 'SKD-TWK-EB-264', 'SKD-TWK-EB-272', 'SKD-TWK-EB-296',
    // Kunci faktual salah / tanggal atau redaksi rusak parah
    'SKD-TWK-EB-116', 'SKD-TWK-EB-156', 'SKD-TWK-EB-175', 'SKD-TWK-EB-176', 'SKD-TWK-EB-222',
    'SKD-TWK-EB-226', 'SKD-TWK-EB-232', 'SKD-TWK-EB-239', 'SKD-TWK-EB-252', 'SKD-TWK-EB-256',
    'SKD-TWK-EB-314', 'SKD-TWK-EB-317', 'SKD-TWK-EB-356',
    // Duplikat OCR rusak (" 1 " di tengah kalimat)
    'SKD-TWK-EB-155', 'SKD-TWK-EB-158', 'SKD-TWK-EB-160', 'SKD-TWK-EB-161', 'SKD-TWK-EB-162',
    'SKD-TWK-EB-164', 'SKD-TWK-EB-165', 'SKD-TWK-EB-166', 'SKD-TWK-EB-167', 'SKD-TWK-EB-168',
    'SKD-TWK-EB-169', 'SKD-TWK-EB-170', 'SKD-TWK-EB-171'
  ]);

  // 4 modul pengayaan TIU di luar kisi-kisi resmi SKD 2026 (dipisahkan ke #/non-kisi).
  const NON_KISI_TOPIC_IDS = new Set([
    'pola-tiu-analogi-bahasa',
    'pola-tiu-deret-huruf',
    'pola-tiu-peluang-kombinatorika',
    'pola-tiu-figural-spasial'
  ]);
  const NON_KISI_LABELS = {
    'kecukupan-data': { label: 'Kecukupan Data', desc: 'Tipe Pernyataan (1) & (2) tidak tercantum sebagai judul terpisah dalam ringkasan Lampiran I huruf F KepmenPANRB 674/2026.' },
    'analogi-bahasa': { label: 'Analogi Kata & Kalimat', desc: 'Analogi verbal (A : B = C : …) berada di luar kisi-kisi resmi TIU Verbal 2026.' },
    'kata-baku-sinonim': { label: 'Sinonim, Antonim & Kata Baku', desc: 'Hafalan sinonim/antonim/makna atau daftar kata baku lepas tanpa penalaran wacana/EYD V.' },
    'deret-huruf': { label: 'Deret Huruf (EJOTY)', desc: 'Deret huruf maupun campuran huruf berada di luar kisi-kisi resmi Numerik (Deret Angka).' },
    'peluang-kombinatorika': { label: 'Peluang & Kombinatorika', desc: 'Permutasi, kombinasi, dan peluang sebagai tipe soal tersendiri.' },
    'figural-spasial': { label: 'Odd One Out, Kubus & Kertas', desc: 'Ketidaksamaan gambar, dadu/jaring-jaring kubus, dan lipatan kertas.' },
    'hafalan-sejarah': { label: 'Hafalan Sejarah Lepas', desc: 'Ingatan nama, tanggal, atau lokasi sejarah berdiri sendiri tanpa penalaran makna/konsep.' },
    'salah-topik-tiu': { label: 'Soal di Luar Topik TIU', desc: 'Soal lama tentang sandi huruf, penyuntingan bahasa, atau pilihan sikap yang pernah diberi label TIU.' }
  };

  const induction = new Set([
    'SKD-TIU-N0019', 'SKD-TIU-N0020', 'SKD-TIU-X0036', 'SKD-TIU-X0038'
  ]);
  const legacySyllogisms = new Set(['SKD-TIU-EB-138', 'SKD-TIU-EB-406', 'SKD-TIU-EB-410']);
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

  const isKecukupanData = q => {
    const sub = String(q?.sub || '').toLowerCase();
    const fam = String(q?.fam || '').toLowerCase();
    const id = String(q?.id || '');
    if (fam === 'kecukupan-data' || /kecukupan data/.test(sub) || /^SKD-TIU-(?:K26-KD|EB-KD-)/.test(id)) return true;
    const options = q.options || [];
    if (options.filter(option => /\b(?:cukup|memadai)\b/i.test(option)).length < 3) return false;
    const statements = /pernyataan\s*\(?1\)?[\s\S]*pernyataan\s*\(?2\)?/i;
    return statements.test(String(q.q || '')) || statements.test(options.join(' '));
  };

  function nonKisiReason(q, bucket) {
    if (!q || defectiveExcluded.has(q.id)) return null;
    if (NON_KISI_TOPIC_IDS.has(q.materiId)) {
      if (q.materiId === 'pola-tiu-analogi-bahasa') return 'analogi-bahasa';
      if (q.materiId === 'pola-tiu-deret-huruf') return 'deret-huruf';
      if (q.materiId === 'pola-tiu-peluang-kombinatorika') return 'peluang-kombinatorika';
      return 'figural-spasial';
    }
    const sub = String(q.sub || '').toLowerCase();
    const stem = String(q.q || '').toLowerCase();
    const fam = String(q.fam || '').toLowerCase();
    if (bucket === 'TIU_PENGAYAAN') return q.tiuEnrichment ? 'figural-spasial' : null;
    if (bucket === 'SKD_TWK') {
      if (trivia.has(q.id)) return 'hafalan-sejarah';
      if (kataBakuSinonim.has(q.id)) return 'kata-baku-sinonim';
      return null;
    }
    if (bucket === 'SKD_TIU') {
      if (wrongTiuTopic.has(q.id)) return 'salah-topik-tiu';
      if (isKecukupanData(q)) return 'kecukupan-data';
      if (kataBakuSinonim.has(q.id)) return 'kata-baku-sinonim';
      if (peluangKombinatorika.has(q.id)) return 'peluang-kombinatorika';
      if (/^numerik/.test(sub) && /\b(?:dipilih|memilih|disusun|dibentuk) dari\b/.test(stem) &&
        /berapa(?:kah)? banyak(?:nya)? susunan .*?(?:dapat|bisa) dibentuk/.test(stem)) return 'peluang-kombinatorika';
      if (/^figural/.test(sub)) {
        if (/(ketidaksamaan|odd one out)/.test(sub) && !/matriks, serial/.test(sub)) return 'figural-spasial';
        if (/^(?:skd-tiu-x810[5-7]|skd-tiu-x6019)$/i.test(q.id) || /kubus|jaring-jaring|lipatan kertas/.test(stem)) return 'figural-spasial';
      }
      if (/^verbal/.test(sub)) {
        if (/analogi|padanan/.test(sub) && !/induktif/.test(sub)) return 'analogi-bahasa';
        if (/sinonim|antonim|kosakata/.test(sub)) return 'kata-baku-sinonim';
      }
      if (/deret huruf|(?:dua )?huruf berikut/.test(stem) || /deret huruf/.test(sub)) return 'deret-huruf';
      if (/deret angka & huruf/.test(sub) && /huruf/.test(fam + ' ' + stem)) return 'deret-huruf';
      if (/soal cerita|aplikasi cerita|grafik data|tabel .*(data|debit)|proyek & tambah/.test(sub) &&
        /\bpeluang\b|berapa (?:banyak )?cara membentuk/.test(stem)) return 'peluang-kombinatorika';
      if (/himpunan|peluang|kombinator/.test(sub) &&
        !(/himpunan-tiga-lingkaran/.test(fam) || /mahir keduanya|bisa keduanya|menyukai materi|siswa mengikuti kelas|memakai materi|dua lampu menyala/.test(stem))) {
        return 'peluang-kombinatorika';
      }
    }
    return null;
  }

  const skillCache = new WeakMap();
  function skill(q, bucket) {
    const { id, sub, q: stem, options, fam, materiId, nonKisi, tiuEnrichment, auditorTi, auditorCase, auditorSkill } = q;
    const prev = skillCache.get(q);
    if (prev && prev.bucket === bucket && prev.id === id && prev.sub === sub && prev.stem === stem &&
      prev.options === options && prev.fam === fam && prev.materiId === materiId && prev.nonKisi === nonKisi && prev.tiuEnrichment === tiuEnrichment &&
      prev.auditorTi === auditorTi && prev.auditorCase === auditorCase && prev.auditorSkill === auditorSkill) {
      return prev.value;
    }
    const value = classifySkill(q, bucket);
    skillCache.set(q, { bucket, id, sub, stem, options, fam, materiId, nonKisi, tiuEnrichment, auditorTi, auditorCase, auditorSkill, value });
    return value;
  }

  function classifySkill(q, bucket) {
    const sub = String(q.sub || '').toLowerCase();
    const stem = String(q.q || '').toLowerCase();
    const fam = q.fam || '';
    if (bucket?.startsWith('SKD_') || bucket === 'TIU_PENGAYAAN') {
      if (q.nonKisi || defectiveExcluded.has(q.id) || nonKisiReason(q, bucket)) return null;
    }
    switch (bucket) {
      case 'SKD_TWK':
        if (/strategi nilai/.test(sub)) return null;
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
          if (/matriks/.test(stem)) return 'matriks';
          if (/deret gambar|gambar ke-\d|gambar (?:berikutnya|selanjutnya)|gambar berikut yang melanjutkan/.test(stem)) return 'serial';
          if (/analogi/.test(sub) || /pasangan (?:gambar|kedua)|gambar pertama ke gambar kedua/.test(stem)) return 'analogi-gambar';
          if (/matriks/.test(sub)) return 'matriks';
          if (/serial/.test(sub)) return 'serial';
          return null;
        }
        if (/^verbal/.test(sub)) {
          if (/induktif/.test(sub) || induction.has(q.id)) return 'induktif';
          if (/silogisme|premis|de morgan|negasi|penalaran logis/.test(sub) || legacySyllogisms.has(q.id)) return 'silogisme';
          if (/analitis|logika tim|penalaran posisi/.test(sub)) return 'analitis';
          return null;
        }
        if (/kuantitatif|kuantitas p vs q/.test(sub)) return 'perbandingan';
        if (/pangkat memangkat/.test(sub)) return null;
        if (/deret & hitung/.test(sub)) {
          if (/deret/.test(stem)) return 'deret';
          return /\b2\^\(3x|sisa pembagian 3¹⁰⁰/.test(stem) ? null : 'berhitung';
        }
        if (/deret angka/.test(sub)) return 'deret';
        if (/soal cerita|aplikasi cerita|grafik data|tabel .*(data|debit)|proyek & tambah/.test(sub)) {
          return 'cerita';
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
      case 'TIU_PENGAYAAN':
        if (/analitis/.test(sub)) return 'analitis';
        if (/soal cerita/.test(sub)) return 'cerita';
        if (/berhitung/.test(sub)) return 'berhitung';
        if (/kuantitatif|perbandingan/.test(sub)) return 'perbandingan';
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

  const GATED_BUCKETS = new Set(['SKD_TWK', 'SKD_TIU', 'SKD_TKP', 'SKB_AUDITOR', 'TIU_PENGAYAAN']);
  const inScope = (q, bucket) => !GATED_BUCKETS.has(bucket) || Boolean(skill(q, bucket));
  const isNonKisiTopic = t => Boolean(t && (NON_KISI_TOPIC_IDS.has(t.id) || t.tiuEnrichment));
  const subtest = q => {
    const name = skill(q, 'SKD_TIU');
    return Object.keys(tiuTypes).find(type => tiuTypes[type].includes(name));
  };

  function filterBank(bank) {
    const nonKisi = window.NON_KISI_BANK = window.NON_KISI_BANK || [];
    const seenNk = new Set(nonKisi.map(q => q.id));
    for (const bucket of ['SKD_TWK', 'SKD_TIU', 'SKD_TKP', 'SKB_AUDITOR', 'TIU_PENGAYAAN']) {
      bank[bucket] = (bank[bucket] || []).filter(q => {
        if (bucket === 'SKB_AUDITOR' && /^Wawancara/.test(q.sub)) {
          (bank.WAWANCARA_AUDITOR ||= []).push(q);
          return false;
        }
        if (bucket === 'SKB_AUDITOR' && /^Psikotes/.test(q.sub) && !oldPsychFormat.has(q.id)) {
          q.fam = q.id === 'SKB-AUD-V6278' ? 'aud72-psi-klerikal' : 'aud72-psi-kepribadian';
          (bank.PSIKOTES_AUDITOR ||= []).push(q);
          return false;
        }
        if (inScope(q, bucket)) return true;
        const reason = bucket === 'SKB_AUDITOR' ? null : nonKisiReason(q, bucket);
        if (reason && !seenNk.has(q.id)) {
          q.nonKisi = true;
          q.nonKisiReason = reason;
          q._origBucket = bucket;
          seenNk.add(q.id);
          nonKisi.push(q);
        }
        return false;
      });
    }
  }

  window.CPNSKisi2026 = {
    skill, inScope, subtest, tiuTypes, filterBank, skdSource, auditorSource,
    nonKisiReason, isNonKisiTopic, isKecukupanData, NON_KISI_TOPIC_IDS, NON_KISI_LABELS
  };
})();
