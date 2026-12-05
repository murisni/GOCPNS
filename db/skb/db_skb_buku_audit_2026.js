(function () {
  const items = [
    [
      'Pereviu menerima simpulan “dua pembayaran ganda” dari penugasan pengadaan. Berkas memuat daftar sampel, foto, dan lembar temuan, tetapi simpulan tidak menunjukkan transaksi mana yang didukung bukti. Langkah yang paling memperbaiki berkas?',
      ['Beri tautan dari tiap transaksi pada simpulan ke prosedur, hasil uji, dan bukti sumbernya.', 'Simpan kembali semua berkas dengan urutan tanggal unggah.', 'Tambahkan paraf pada simpulan dan pindahkan daftar sampel ke depan.', 'Ganti simpulan dengan daftar seluruh transaksi yang dipilih.', 'Gabungkan seluruh lampiran menjadi satu PDF dan beri nomor halaman.'],
      0, 'Pereviu harus dapat menelusuri dasar setiap simpulan tanpa menebak lampiran yang dimaksud.',
      'Referensi silang menghubungkan simpulan, prosedur, dan bukti transaksi. Penomoran, penggabungan, dan paraf membantu administrasi, tetapi belum menjelaskan bukti yang mendasari temuan.'
    ], [
      'Ketua tim membuka berkas audit tahun lalu. Ia menemukan peta proses yang masih berlaku dan lembar pengujian atas sampel pembayaran tahun lalu. Bagaimana memakainya untuk penugasan tahun ini?',
      ['Gunakan keduanya sebagai bukti tahun ini karena auditi dan prosesnya sama.', 'Perbarui peta proses bila ada perubahan, lalu dokumentasikan pengujian dan bukti periode baru dalam KKA tahun ini.', 'Pindahkan lembar pengujian lama ke berkas tahun ini dengan tanggal baru.', 'Uji kembali tahun lalu agar data tahun ini dapat disimpulkan dari periode sebelumnya.', 'Hapus peta proses lama, lalu pakai hasil pengujian lama sebagai tolok ukur kelulusan semua sampel baru.'],
      1, 'Pisahkan informasi yang masih menjadi latar dari bukti yang hanya berlaku pada periode saat diuji.',
      'Peta proses bisa digunakan setelah diverifikasi. Kesimpulan atas periode berjalan memerlukan dokumentasi prosedur, sampel, hasil, dan bukti yang relevan untuk periode itu.'
    ], [
      'KKA menyimpulkan penerimaan barang terjadi sebelum pembayaran. Konfirmasi penerima yang datang setelah reviu menunjukkan tanggal berbeda dari berita acara. Apa yang sebaiknya masuk dalam berkas?',
      ['Versi pertama saja agar konsisten dengan rencana kerja.', 'Tanggal baru saja, dengan menghapus berita acara agar tidak membingungkan.', 'Bukti lama dan baru, langkah rekonsiliasi, dan jejak perubahan simpulan beserta reviunya.', 'Catatan konflik tanggal tanpa dampak terhadap simpulan.', 'Hasil konfirmasi saja karena bukti eksternal selalu menyelesaikan kontradiksi.'],
      2, 'Bukti bertentangan perlu ditelusuri. Simpan dasar perubahan agar pereviu bisa memahami keputusan tim.',
      'Dokumentasikan bukti yang bertentangan, cara menilai dan menindaklanjutinya, simpulan setelah rekonsiliasi, serta jejak reviu. Kekuatan sumber tidak membebaskan tim dari kewajiban menjelaskan selisih.'
    ], [
      'Dalam berkas penugasan, sebuah KKA berisi tangkapan layar hasil analitik. Tanpa bertanya pada pembuatnya, pereviu harus bisa mengulangi pengujian. Tambahan apa yang paling diperlukan?',
      ['Tanda tangan lengkap semua anggota tim dan nama jabatan auditi.', 'Daftar perangkat yang dipakai tim dan tangkapan layar dalam resolusi lebih besar.', 'Laporan akhir dan surat tugas yang menunjukkan penugasan sah.', 'Sumber dan periode data, aturan pemilihan dan langkah pengolahan, serta kaitan hasil dengan simpulan.', 'Salinan semua data auditi tanpa penjelasan pengolahan.'],
      3, 'Coba ulangi uji dari berkas saja. Informasi apa yang masih kurang?',
      'Sumber data, periode, aturan seleksi, dan langkah pengolahan membuat prosedur dapat diulang. Jejak dari hasil ke simpulan membantu memastikan bahwa simpulan didukung bukti.'
    ]
  ];
  window.registerCPNSQuestions({
    packId: 'skb-auditor-buku-audit', bucket: 'SKB_AUDITOR',
    questions: items.map(([q, options, ans, trick, explanation], i) => ({
      id: 'SKB-AUD-BUKU-' + (i + 1), examType: 'SKB', category: 'Auditor',
      sub: 'Buku Audit dan KKA', fam: 'aud62-buku-audit', level: 'HOTS', q, options, ans, trick, explanation
    }))
  });
})();
