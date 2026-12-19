# Catatan temuan tryout GOCPNS

Audit mencakup bank kandidat TKP untuk tryout penuh, paket khusus TKP, serta HOTS dan Ultra-HOTS. Pemeriksaan otomatis mengikuti pemilih soal aplikasi dan menguji apakah tiap soal memuat lima pilihan berbeda, bobot 1–5, dan kunci yang menunjuk pilihan skor 5. Penyuntingan manual menargetkan kasus yang ditemukan bermasalah, termasuk naskah terpotong, gangguan salin PDF, opsi tumpang tindih, dan pembahasan yang menyebut huruf lama.

Pemeriksaan mencakup 1.063 kandidat TKP. Sebanyak 74 soal mendapat naskah dan rubrik baru. Pemilih soal tetap menghasilkan 23 tryout penuh dengan 45 TKP per paket serta 36 paket khusus TKP.

Untuk revisi substansi, pilihan ditulis berdasarkan tindakan yang dapat dibedakan dalam skenario. Pembahasan menjabarkan kelima bobot dan Hint memakai contoh pembanding. Untuk perbaikan ejaan, posisi pilihan dan skor yang tersimpan di draf dipertahankan. Revisi substansi memakai versi soal baru sehingga hanya jawaban soal yang naskahnya diganti yang diminta ulang ketika draf lama dilanjutkan. [Revisi bank TKP](../db/skd/patch-skd-tkp-quality.js)

Kompetensi dan rentang skor diverifikasi terhadap ketentuan SKD. Nilai tiap pilihan pada kasus berikut adalah rubrik editorial GOCPNS untuk skenario yang telah direvisi. [KepmenPANRB 674/2026](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=17)

## 01. Opsi dan bobot TKP pada kasus resepsionis hotel

**Status** Sudah diterapkan. Tindakan pendampingan sampai tiket diteruskan memperoleh 5 pada opsi A sebelum diacak. Dua varian terkait memakai kasus dan rubrik tersendiri.

**Lokasi** Tryout Paket 5, TKP Adaptasi Teknologi Informasi dan Komunikasi. Gunakan ID `SKD-TKP-EB-432` untuk menelusuri soal meskipun urutan soal atau opsi berubah. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L11146)

**Yang terlihat** Pilihan A mendapat +4 dan aplikasi menampilkan “Belum maksimal”. Pilihan B mendapat +5. Bobot untuk A sampai E di tangkapan layar adalah 4, 5, 1, 3, dan 2.

**Temuan**

- A menawarkan mendengarkan, mencari solusi, dan mengajari tamu menggunakan kanal daring. Kunci mengutamakan B karena pembahasan berasumsi bahwa resepsionis menerima keluhan dan meneruskannya kepada bagian berwenang. Soal belum menetapkan batas kewenangan resepsionis. Opsi B juga belum menyebut cara mencatat atau meneruskan keluhan.
- B dan C sama-sama menerima keluhan serta mengajari tamu menggunakan kanal daring. C menambahkan tindakan “menanggapi”, yang bisa berarti memberi respons awal. Pembahasan tidak menjelaskan mengapa tambahan tersebut membuat skornya turun dari 5 menjadi 1. D dan E juga hampir sama dan memperoleh +3 serta +2.
- Pembahasan menyebut jawaban terbaik sebagai “A”, tetapi mengutip isi B. Opsi A di data juga berakhir dengan angka “2” yang ikut terlihat pada layar.
- Bagian “Cara cepat” membahas SPBE dan keamanan data. Kasus ini lebih langsung menguji pendampingan tamu, pencatatan keluhan melalui kanal resmi, dan batas kewenangan petugas.
- Dua varian dengan opsi serupa perlu diperiksa saat perbaikan. `SKD-TKP-EB-283` diawali kata “Padahal” tanpa konteks sebelumnya dan memberi +5 pada tindakan menerima sekaligus menanggapi. `SKD-TKP-EB-816` memberi tindakan yang sama +1 dan menyisakan angka “396” di pembahasan.

**Perbaikan yang diusulkan**

1. Tegaskan peran resepsionis dan prosedur keluhan dalam skenario. Jelaskan apakah petugas boleh membantu pengisian, bagaimana laporan dicatat, dan kapan keluhan diteruskan.
2. Tulis lima respons yang berbeda lewat tindakan yang bisa dinilai. Untuk skor tertinggi, pertimbangkan mendengarkan keluhan, membantu tamu mencatatnya melalui kanal resmi, dan meneruskannya sesuai prosedur. Bedakan skor berikutnya berdasarkan langkah yang benar-benar dilewatkan atau kewenangan yang dilampaui.
3. Selaraskan bobot, kunci, dan alasan setiap opsi. Hapus angka sisa dan rujukan huruf yang keliru. Sesuaikan “Cara cepat” dengan skenario ini.
4. Tinjau kedua varian terkait dan uji tampilan pembahasan ketika opsi mengikuti urutan asli maupun urutan acak.

### Redaksi revisi dan bobot

**Soal**

Anda bertugas sebagai resepsionis hotel. Seorang tamu datang ke meja resepsionis untuk melaporkan AC kamarnya rusak. Ia sudah mencoba membuka formulir keluhan hotel, tetapi belum tahu cara mengirimnya. SOP mewajibkan setiap keluhan dicatat di portal agar tamu mendapat nomor laporan. Resepsionis boleh membantu tamu mengisi formulir dan meneruskan laporan ke bagian terkait. Bagian teknis menentukan jadwal pemeriksaan dan perbaikan. Apa tindakan yang paling tepat?

| Opsi | Tindakan | Poin | Alasan |
| --- | --- | ---: | --- |
| A | Dengarkan keluhan, dampingi tamu sampai mendapat nomor laporan, lalu teruskan laporan ke bagian teknis. | 5 | Tamu mendapat bantuan sampai laporan tercatat. Penerusan laporan memastikan bagian yang berwenang dapat menindaklanjuti. |
| B | Dampingi tamu mengirim formulir dan berikan nomor laporannya. Tunggu bagian teknis melihat laporan di antrean portal. | 4 | Keluhan sudah tercatat, tetapi resepsionis melewatkan langkah meneruskan laporan kepada bagian terkait. |
| C | Peragakan cara mengirim formulir, lalu minta tamu menyelesaikan pengisian sendiri di kamarnya. | 3 | Tamu mendapat petunjuk, tetapi petugas belum memastikan kendala teratasi atau laporan berhasil dikirim. |
| D | Dengarkan keluhan dan kirim tautan portal. Arahkan tamu membaca petunjuk pengisian yang tersedia di sana. | 2 | Petugas menunjukkan kanal resmi, tetapi bantuan itu belum menjawab kesulitan tamu yang sudah membuka formulir. |
| E | Catat keluhan di buku meja depan dan janjikan AC selesai diperbaiki hari itu tanpa membuat laporan di portal. | 1 | Keluhan melewati prosedur pencatatan dan petugas menjanjikan hasil di luar kewenangannya. |

**Cara cepat** Cari respons yang membantu sampai laporan resmi tercatat, meneruskannya ke bagian yang bertugas, dan menghindari janji di luar kewenangan.

**Saat diterapkan** Tampilkan alasan berdasarkan tindakan pada opsi. Jika pilihan diacak, pastikan bobot 5 mengikuti isi opsi pendampingan hingga penerusan laporan.

## 02. Frasa “mempercepat proses” pada kasus KTP hilang

**Status** Sudah diterapkan. Skor 5 mensyaratkan bantuan mengisi dan memeriksa berkas sebelum antrean verifikasi resmi.

**Lokasi** Tryout Paket 5, soal 84 pada sesi yang ditinjau. TKP Pelayanan Publik, ID `SKD-TKP-EB-119`. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L3023)

**Yang terlihat** Pilihan A memperoleh +4. Opsi D memperoleh +5 dengan tambahan tawaran “mempercepat proses jika memungkinkan”.

**Temuan**

- Opsi D tidak menjelaskan cara mempercepat proses. Membantu mengisi formulir atau mengecek berkas dapat menghemat waktu dalam prosedur resmi. Mendahulukan warga tanpa dasar atau melewati verifikasi berpotensi menjadi penyimpangan pelayanan, terlepas dari ada atau tidaknya pembayaran. [Ombudsman RI](https://ombudsman.go.id/pengumuman/r/artikel--maladministrasi-pangkal-korupsi)
- Soal tidak menyebut uang, hadiah, atau imbalan. KPK memberi contoh uang pelicin yang diberikan untuk mempercepat urusan sebagai suap. Karena itu, persoalan langsung pada soal ini adalah batas bantuan dan keadilan pelayanan. [Penjelasan KPK](https://aclc.kpk.go.id/aksi-informasi/Eksplorasi/20251123--bayar-supaya-urusan-lancar-awas-pemerasan-dan-suap)
- Pembahasan menyebut opsi skor 5 sebagai “c.”, sementara bank memberi skor 5 pada D. Pembahasan juga terpotong dan belum menjelaskan kelima bobot.
- Opsi A dapat menimbulkan kesan surat kehilangan diterbitkan di loket kependudukan. Tegaskan instansi yang dimaksud jika persyaratan itu dipertahankan, atau nyatakan persyaratannya di skenario.

**Usulan perbaikan**

1. Ganti tawaran mempercepat proses dengan tindakan yang terukur. Opsi skor 5 dapat berbunyi “Menenangkan warga, menjelaskan persyaratan dan perkiraan waktu layanan, membantu mengisi formulir dan memeriksa kelengkapan berkas, lalu mengarahkan warga ke loket yang sesuai dengan prosedur dan antrean resmi.”
2. Bedakan bobot menurut bantuan yang dilakukan. Opsi skor 4 cukup menjelaskan syarat, memberi formulir, dan mengarahkan warga. Opsi skor 5 juga membantu warga menyelesaikan pengisian dan mengecek berkas sesuai kewenangan.
3. Lengkapi alasan kelima skor. Jelaskan bahwa pemeriksaan berkas mengurangi kemungkinan warga harus kembali karena dokumen kurang. Cocokkan pembahasan dengan isi opsi dan uji urutan acak.

## 03. Spasi memecah kata pada soal kontribusi warga negara

**Status** Sudah diterapkan. Soal ditulis ulang sebagai kontribusi konkret relawan perpustakaan, dengan opsi skor 5 berupa komitmen sesuai kebutuhan dan kapasitas.

**Lokasi** Tryout Paket 5, soal 86 pada sesi yang ditinjau. TKP Pelayanan Publik, ID `SKD-TKP-EB-249`. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L6371)

**Temuan** Spasi yang membelah kata sudah ada pada naskah bank soal. Rapikan pertanyaan, kelima opsi, dan pembahasan sesuai konteks masing-masing.

| Naskah | Perapian |
| --- | --- |
| mem berikan, memberi kan | memberikan |
| ang gota | anggota |
| kontribu si | kontribusi |
| bang sa | bangsa |
| ber karya | berkarya |
| pe jabat | pejabat |
| ber ada | berada |
| Dimanapun | Di mana pun, atau di mana pun di tengah kalimat |

**Saat diterapkan** Rapikan kapitalisasi “warga negara Indonesia” dan “saya”. Di pembahasan, bersihkan pengulangan kata dan angka sisa “986”. Cocokkan huruf kunci dengan opsi yang menyatakan kesediaan berkontribusi di mana pun. Opsi tersebut tampil sebagai D pada tangkapan layar, sedangkan pembahasan lama menyebut B. Gunakan isi pilihan saat menerangkan bobot agar tetap cocok ketika opsi diacak.

## 04. Catatan informal ikut tampil pada soal rekrutmen

**Status** Sudah diterapkan pada topik Sosial Budaya. Skor 5 diberikan untuk menyediakan akses uji dan memakai rubrik kompetensi yang sama.

**Lokasi** Tryout Paket 5, soal 87 pada sesi yang ditinjau. TKP, ditampilkan sebagai Pelayanan Publik. ID `SKD-TKP-EB-266`. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L6820)

**Temuan**

- Naskah bank soal memuat catatan informal “atau apa gtu gw lupa detailnya” di dalam pertanyaan. Kata “kerjainan” juga salah ketik. Peran, jabatan yang dilamar, dan tahapan seleksi perlu ditulis jelas.
- Opsi A mendapat 5 poin karena mempertimbangkan kemampuan yang dibutuhkan. Pembahasan lama menyebut D dan tidak menjelaskan perbedaan skor. Opsi yang memakai istilah “normal” juga mengasumsikan kemampuan pelamar berdasarkan disabilitasnya.
- Bagian “Cara cepat” membahas keluhan pemohon. Skenarionya menguji keputusan rekrutmen berdasarkan kompetensi dan kesempatan yang setara. Tinjau kembali kecocokan label topiknya ketika redaksi diterapkan.

**Usulan redaksi**

“Anda memimpin perusahaan kerajinan yang membuka lowongan bagi warga sekitar. Seorang pelamar penyandang disabilitas memenuhi syarat administrasi untuk posisi penyortir produk. Kemampuan praktiknya akan dinilai melalui uji keterampilan. Bagaimana Anda menindaklanjuti lamarannya?”

Opsi skor 5 mengikutsertakan pelamar pada seleksi dengan kriteria kompetensi yang sama serta menyediakan penyesuaian uji bila diperlukan. Bedakan opsi lain lewat tindakan yang dapat dinilai, misalnya menilai berkas tanpa memfasilitasi uji atau mengambil keputusan berdasarkan asumsi sebelum memeriksa kemampuan. Tulis pembahasan berdasarkan tindakan pada opsi agar tetap cocok saat pilihan diacak.

## 05. Keluhan izin usaha karena hambatan internal

**Status** Sudah diterapkan. Skor 5 diberikan untuk memeriksa status, meneruskan kendala secara internal, dan menjadwalkan pembaruan bagi warga. Berkas warga tetap berlaku.

**Lokasi** Tryout Paket 5, TKP Pelayanan Publik, ID `SKD-TKP-EB-128`. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L3257)

**Yang terlihat** Pilihan A mendapat +4. A meminta maaf dan segera meneruskan keluhan kepada atasan. Pilihan C mendapat +5 karena memberi informasi kepada warga tentang penyebab keterlambatan dan langkah yang akan diambil.

**Temuan**

- Soal menyatakan hambatan berasal dari prosedur internal. Menginformasikan status kepada warga berguna, dan frasa “langkah-langkah yang akan diambil” bisa merujuk pada tindakan petugas. Namun C belum menjelaskan siapa yang menindaklanjuti atau tindakan apa yang dilakukan.
- A sudah menyentuh penyebab internal melalui eskalasi. Opsi ini masih dapat diperkuat dengan memberi tahu warga tentang status permohonan, tindak lanjut yang bisa dipastikan, dan waktu pembaruan informasi.
- Opsi D secara eksplisit melewati prosedur dan masih mendapat +3. Alasan urutan skornya perlu ditinjau. Pembahasan terpotong, memuat huruf yang berbeda dari opsi di layar, dan menyebut tindakan yang tidak persis sama dengan opsi saat ini.

**Usulan redaksi untuk skor 5** “Meminta maaf, memeriksa status permohonan, mencatat dan meneruskan hambatan kepada unit yang berwenang, lalu menjelaskan kepada warga kapan ia akan mendapat pembaruan.” Tegaskan bahwa penanganan dan perbaikan alur ada di pihak instansi. Tulis alasan kelima bobot tanpa bergantung pada huruf opsi.

## 06. Tugas tambahan dari atasan menjelang tenggat

**Status** Sudah diterapkan. Naskah menyatakan bagian yang dapat didelegasikan dan siapa yang memegang keputusan akhir. Skor 5 mengutamakan pembicaraan tentang tenggat, kapasitas, dan pembagian kerja.

**Lokasi** Tryout Paket 5, soal 96 pada sesi yang ditinjau. TKP Profesionalisme, ID `SKD-TKP-EB-483`. [Data soal](../db/skd/db_skd_ebook_2026_tkp.js#L12472)

**Yang terlihat** Pilihan D, menolak permintaan dengan halus, mendapat +2. Pilihan C, menyelesaikan pekerjaan sendiri lalu mengerjakan tugas atasan, mendapat +5. Pilihan E, mengusulkan rekan yang sedang tidak memiliki tenggat dekat, mendapat +4.

**Temuan**

- Soal tidak menjelaskan apakah permintaan itu bantuan kedinasan yang dapat didelegasikan, seberapa mendesak tenggat kedua, atau siapa yang berwenang menyelesaikannya. Asumsi tersebut menentukan apakah urutan dalam C layak.
- Meminta bantuan pada bagian tugas yang sesuai peran bisa masuk akal. Pemilik tanggung jawab dan keputusan akhir harus jelas. C langsung berkomitmen mengerjakan keduanya tanpa mengonfirmasi prioritas, kapasitas, dan batas peran dengan atasan.
- D menjaga fokus pada pekerjaan awal, tetapi tidak menyampaikan alasan atau menawarkan penyesuaian. E menawarkan alternatif, tetapi keputusan penugasan tetap perlu disepakati dengan atasan.
- Pembahasan hanya mengulang isi C dengan huruf “b.” dan tidak memberi alasan untuk bobot lain. Rapikan “tanggungjawab” menjadi “tanggung jawab” dan “Menolah” menjadi “Menolak”.

**Usulan redaksi untuk skor 5** “Jelaskan tenggat dan progres pekerjaan sendiri kepada atasan, lalu sepakati prioritas serta bagian tugas tambahan yang dapat dibantu. Jika keduanya mendesak, usulkan pembagian tugas.” Nyatakan di skenario bahwa bagian yang diminta memang dapat didelegasikan, sementara keputusan akhir tetap pada pihak berwenang.
