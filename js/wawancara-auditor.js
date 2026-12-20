/* Latihan buatan GOCPNS. Durasi mengikuti jadwal historis, pertanyaan dan rubrik bersifat latihan. */
(function () {
  'use strict';
  const sets = {
    umum: [
      ['Integritas dan keberanian menyampaikan fakta',
        'Ceritakan saat Anda pernah didesak mengubah angka atau menyembunyikan kesalahan dalam pekerjaan, kuliah, atau organisasi. Apa tanggung jawab Anda, bagaimana Anda menanggapinya, dan apa hasil yang dapat diperiksa? Jika belum pernah, gunakan pengalaman mengoreksi kesalahan sendiri.',
        ['Peran pribadi dan tekanan konkret', 'Verifikasi dan komunikasi tanpa menuduh', 'Perubahan yang bisa dibuktikan'],
        'Saat menjadi bendahara acara, saya mendapati satu pengeluaran diinput dua kali menjelang rapat. Saya cocokkan nomor kuitansi, menunjukkan duplikasi kepada ketua, lalu membagikan rekap revisi dengan alasan koreksi. Notulen mencatat saldo yang disetujui. Berikutnya saya menambah pengecekan nomor kuitansi sebelum rekap dibagikan.'],
      ['Penugasan asurans',
        'Anda anggota tim yang menilai penyaluran bantuan. Laporan menyebut 100% tersalurkan, tetapi delapan penerima sampel mengaku belum menerima. Ketua meminta rencana kerja singkat hari ini. Informasi apa yang Anda cari dan apa yang bisa Anda simpulkan sekarang?',
        ['Kriteria dan identitas transaksi', 'Rekonsiliasi dan konfirmasi independen', 'Batas simpulan serta pelaporan ke ketua'],
        'Saya cek definisi tersalurkan dan tanggal batasnya. Saya cocokkan delapan ID dengan daftar penerima, status bank, retur, dan tanggal pencairan. Konfirmasi ulang dilakukan lewat kanal yang sah tanpa menyebar identitas. Saya catat selisih per ID di KKA dan usulkan perluasan uji kepada ketua jika ada pola. Saat ini ada perbedaan informasi, sedangkan nilai kerugian belum terbukti.'],
      ['Kerja sama dan komunikasi',
        'Auditi menolak draf temuan karena tim menggunakan versi SOP yang menurutnya telah dicabut. Rapat penutupan besok pagi. Bagaimana Anda merespons, termasuk jika keberatan itu benar?',
        ['Meminta bukti versi dan tanggal efektif', 'Menguji ulang transaksi yang terpengaruh', 'Menjaga jejak koreksi serta komunikasi'],
        'Saya minta keputusan pencabutan dan ketentuan peralihannya, lalu memetakan tanggal transaksi ke SOP yang berlaku. Saya laporkan dampaknya kepada ketua dan ajukan uji ulang. Jika kriteria keliru, saya revisi atau cabut bagian yang tidak didukung melalui reviu. Saya jelaskan hasilnya dalam rapat dan catat isu yang belum selesai.'],
      ['Konsultansi dan batas kewenangan',
        'Pemda meminta bantuan merancang kontrol pencairan hibah sekaligus menandatangani daftar penerima untuk memberi rasa aman. Sebagai auditor anggota tim konsultansi, bantuan apa yang Anda tawarkan dan di mana batasnya?',
        ['Memperjelas mandat dengan ketua dan klien', 'Memberi alternatif kontrol operasional', 'Menempatkan keputusan pada pemilik proses'],
        'Saya berkoordinasi dengan ketua untuk menyepakati lingkup konsultansi. Saya petakan risiko penerima ganda dan usulkan validasi identitas, pemisahan pemeriksa dan penyetuju, serta rekonsiliasi pascabayar. Penetapan penerima tetap pada pejabat yang berwenang. Saya dokumentasikan batas peran tersebut dan tawarkan uji coba alur bersama pengelola.'],
      ['Perkembangan diri sebagai Auditor Ahli Pertama',
        'Mengapa memilih pengawasan intern di BPKP? Hubungkan satu pengalaman nyata dengan kontribusi yang bisa Anda lakukan sebagai anggota tim. Sebutkan satu keterampilan yang belum Anda kuasai dan cara menguji perkembangannya dalam 90 hari.',
        ['Motivasi terkait pengawasan intern', 'Bukti perilaku dan kontribusi realistis', 'Rencana belajar dengan hasil terukur'],
        'Saat mengevaluasi kegiatan kampus saya menemukan laporan kehadiran tanpa daftar pendukung. Setelah kami menambahkan pemeriksaan silang, penanggung jawab bisa menjelaskan selisih. Saya tertarik membantu pengelola program memperbaiki kontrol melalui pengawasan intern. Saya dapat menyiapkan data dan KKA, tetapi perlu belajar sampling. Dalam 90 hari saya ingin menyiapkan dua rancangan sampel kasus dan meminta mentor mereviu batas simpulannya.']
    ],
    ti: [
      ['Penerjemahan risiko TI',
        'Kepala unit nonteknis bertanya mengapa akses mantan pegawai masih relevan bila log tidak menunjukkan transaksi. Bagaimana Anda menjelaskan risikonya dan mengusulkan pemeriksaan tanpa menuduh?',
        ['Menjelaskan paparan dan dampak bisnis', 'Memeriksa cakupan bukti log', 'Mengusulkan perbaikan dan verifikasi'],
        'Akun aktif ibarat kunci yang belum dikembalikan. Saya cocokkan tanggal keluar dengan waktu pencabutan, hak yang tersisa, cakupan log, dan masa simpan. Akses terbuka adalah risiko meski penggunaan belum terbukti. Saya sarankan pemilik sistem menonaktifkan akses sesuai prosedur dan menyelaraskan daftar SDM dengan TI. Saya uji kembali sampel pegawai keluar berikutnya.'],
      ['Keandalan data dan analitik',
        'Sesudah Anda menggabungkan tabel pembayaran dan riwayat status, nilai belanja naik 18%. Ketua tim ingin segera melaporkan pemborosan. Susun respons, langkah teknis dan batas simpulan Anda.',
        ['Memeriksa tingkat rincian dan kardinalitas relasi', 'Merekonsiliasi jumlah dan nominal ke sumber', 'Membedakan anomali analisis dari transaksi aktual'],
        'Saya sampaikan bahwa kenaikan muncul sesudah penggabungan. Saya hitung baris per ID pada kedua tabel dan cari ID yang memiliki beberapa status. Untuk posisi akhir periode saya pilih status sah terakhir sesuai aturan waktu, lalu bandingkan jumlah ID dan total rupiah dengan buku pembayaran. Saya simpan kueri dan hasil uji. Hanya transaksi yang tetap berbeda saya usulkan untuk konfirmasi bank.'],
      ['Pemulihan layanan publik',
        'Layanan pembayaran wajib pulih dalam empat jam dengan kehilangan data maksimal 30 menit. Cadangan harian dilaporkan sukses. Bukti apa yang Anda minta dan bagaimana Anda menyampaikan hasil bila pemulihan perlu tiga jam tetapi data terakhir berumur dua jam saat gangguan?',
        ['Membedakan target waktu pulih dan kehilangan data', 'Meminta hasil uji pemulihan dan bukti waktu', 'Menyarankan mitigasi terukur dan uji ulang'],
        'Saya minta catatan awal gangguan, layanan kembali dapat dipakai dan transaksi terakhir yang pulih. Waktu pemulihan tiga jam memenuhi target empat jam. Selisih data dua jam melampaui toleransi 30 menit. Saya usulkan pemilik layanan menilai pencadangan perubahan lebih sering lalu melakukan uji pemulihan terkontrol sampai kedua sasaran terpenuhi.'],
      ['Kerahasiaan data audit',
        'Auditi menawarkan ekspor data warga melalui penyimpanan pribadi karena kanal dinas sedang lambat. Tenggat dua hari. Bagaimana Anda tetap memperoleh bukti yang diperlukan dan melindungi data?',
        ['Memeriksa mandat dan meminimalkan data', 'Menggunakan saluran dan akses yang disetujui', 'Mencatat keterbatasan serta eskalasi jadwal'],
        'Saya tentukan kolom minimum dan usulkan ID tersamar untuk mencocokkan pembayaran. Saya minta akses baca terbatas di lingkungan resmi atau transfer bertahap lewat kanal yang disetujui. Saya dokumentasikan pengambilan dan penyimpanan sesuai ketentuan. Jika data belum tersedia, saya laporkan dampaknya ke ketua dan kerjakan dulu pengujian lain yang tidak memerlukan identitas.'],
      ['Objektivitas dan pengalaman teknis',
        'Anda dulu membuat dan menyetujui perubahan tarif pada aplikasi yang enam bulan kemudian menjadi objek asurans tim Anda. Ketua ingin memanfaatkan keahlian Anda. Bagaimana Anda menjaga objektivitas sambil tetap membantu tim?',
        ['Mengungkap peran, periode dan keputusan terdahulu', 'Tidak menguji pekerjaan yang menjadi tanggung jawab sendiri', 'Menawarkan dukungan faktual dengan batas yang jelas'],
        'Saya jelaskan secara tertulis kapan saya memutuskan dan menerapkan perubahan. Saya menolak menguji area yang menjadi tanggung jawab saya tersebut dan meminta pembagian ulang. Bila disetujui ketua, saya menunjuk lokasi dokumentasi teknis agar pemeriksa independen dapat memverifikasi sendiri. Saya bisa bekerja pada area lain yang telah dinilai bebas konflik.']
    ]
  };
  const duration = 75 * 60000;
  const bridge = () => window.GocpnsBridge;
  let set = 'umum';
  let timer = null;
  const key = () => 'cpns_auditor_written_v1_' + set;
  function read() {
    const state = bridge().store.get(key(), { answers: [], checks: {} });
    if (state.deadline && !state.done && Date.now() >= state.deadline) {
      state.done = true;
      save(state);
    }
    return state;
  }
  function save(state) { bridge().store.set(key(), state); }
  function stop() { clearInterval(timer); timer = null; }
  function time(deadline) {
    const sec = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function watch(dialog, render) {
    stop();
    const s = read();
    if (!s.deadline || s.done) return;
    timer = setInterval(() => {
      if (!dialog.open) return stop();
      if (Date.now() >= s.deadline) { stop(); render(); return; }
      const clock = dialog.querySelector('#aud-time');
      if (clock) clock.textContent = time(s.deadline);
    }, 500);
  }
  function input(i, value) {
    const s = read();
    if (!s.deadline || s.done || !sets[set][i]) return;
    s.answers[i] = value;
    save(s);
  }
  function check(index, checked) {
    const s = read();
    if (!s.done) return;
    s.checks[index] = checked;
    save(s);
  }
  function action(name) {
    if (Object.hasOwn(sets, name)) { set = name; return; }
    const s = read();
    if (name === 'start' && !s.deadline) save({ ...s, deadline: Date.now() + duration });
    if (name === 'finish' && s.deadline && !s.done) save({ ...s, done: true });
    if (name === 'reset' && s.done && window.confirm('Hapus jawaban dan cek mandiri paket ini untuk mengulang?')) {
      save({ answers: [], checks: {} });
    }
  }

  function html() {
    const s = read();
    const esc = bridge().esc;
    const sources = window.CPNSAuditorTI.sources;
    const badge = s.done ? 'Selesai' : s.deadline ? 'Sisa waktu' : '75 menit';
    const count = s.answers.filter(x => x?.trim()).length;
    return `<div class="my-3 space-y-3 text-sm">
      <div class="flex flex-wrap gap-2">${[['umum', 'Auditor umum'], ['ti', 'Rumpun TI']].map(([id, title]) =>
        `<button class="btn btn-sm ${id === set ? 'btn-primary' : 'btn-outline'}" aria-pressed="${id === set}" onclick="KemenSuite.written('${id}')">${title}</button>`
      ).join('')}</div>
      <p><a class="link" target="_blank" rel="noopener noreferrer" href="${sources.jadwal[1]}">Jadwal BPKP 2024</a> memuat wawancara tertulis selama 75 menit. Format tahun berikutnya bisa berubah. Lima pertanyaan latihan per paket mengacu pada <a class="link" target="_blank" rel="noopener noreferrer" href="${sources.peran[1]}">kompetensi jabatan</a>.</p>
      <div class="sticky top-0 z-10 flex items-center justify-between gap-2 rounded-xl bg-base-200 p-3 font-bold">
        <span>${badge} <span id="aud-time" class="font-mono">${s.deadline && !s.done ? time(s.deadline) : ''}</span></span>
        ${s.done ? `<span>${count}/5 terjawab</span>` : !s.deadline ? `<button class="btn btn-sm btn-primary" onclick="KemenSuite.written('start')">Mulai latihan</button>` : `<span>${set === 'ti' ? 'TI' : 'Umum'}</span>`}
      </div>
      ${s.done ? '<p>Bandingkan jawaban Anda dengan contoh fiktif. Centang bukti yang sudah tampak dalam tulisan Anda. Ini evaluasi mandiri tanpa skor seleksi.</p>' :
        '<p>Alokasikan sekitar 15 menit per soal. Gunakan pengalaman nyata tanpa data sensitif. Draf tersimpan di peramban ini. Waktu terus berjalan saat berpindah paket atau menutup dialog.</p>'}
      ${s.deadline ? sets[set].map(([title, prompt, rubric, sample], i) => `
        <section class="space-y-2 rounded-2xl border border-base-300 p-3">
          <h4 class="font-bold">${i + 1}. ${esc(title)}</h4><p>${esc(prompt)}</p>
          ${s.done ? `
            <b>Jawaban Anda</b><p class="whitespace-pre-wrap break-words">${esc(s.answers[i]?.trim() || 'Belum dijawab')}</p>
            <div class="space-y-2 rounded-xl bg-base-200 p-3"><b>Cek mandiri</b>
            ${rubric.map((criterion, n) => `<label class="flex items-start gap-2"><input type="checkbox" class="checkbox checkbox-sm" ${s.checks[i * 3 + n] ? 'checked' : ''} onchange="AuditorWritten.check(${i * 3 + n}, this.checked)">${esc(criterion)}</label>`).join('')}
            <p><b>Contoh jawaban</b></p><p>${esc(sample)}</p></div>` :
            `<textarea class="textarea textarea-bordered w-full text-base" rows="6" aria-label="Jawaban ${i + 1}" oninput="AuditorWritten.input(${i}, this.value)">${esc(s.answers[i] || '')}</textarea>`}
        </section>`).join('') : ''}
      ${s.done ? `<button class="btn btn-outline" onclick="KemenSuite.written('reset')">Ulangi paket ini</button>` :
        s.deadline ? `<button class="btn btn-primary" onclick="KemenSuite.written('finish')">Selesai dan lihat contoh</button>` : ''}
    </div>`;
  }
  window.AuditorWritten = { html, action, input, check, watch, stop };
})();
