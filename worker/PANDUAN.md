# Memasang server akun (Cloudflare Worker, gratis)

1. Daftar/masuk di https://dash.cloudflare.com (gratis, tanpa kartu kredit).
2. **Buat tempat penyimpanan**: Storage & Databases → **KV** → *Create* → nama `cpns-akun-kv`.
3. **Buat Worker**: Workers & Pages → *Create* → *Create Worker* → nama `cpns-akun` → *Deploy* →
   *Edit code* → hapus isinya, tempel seluruh isi `worker/worker.js` → *Deploy*.
4. **Sambungkan KV**: Worker `cpns-akun` → Settings → Bindings → *Add* → KV namespace →
   Variable name **`AKUN`** (huruf besar persis) → pilih `cpns-akun-kv` → Save.
5. **(Disarankan) Batasi asal**: Settings → Variables → *Add* → `ALLOWED_ORIGIN` =
   `https://USERNAME.github.io` (tanpa garis miring dan tanpa nama repo) → Deploy.
6. Salin alamat Worker (mis. `https://cpns-akun.nama-anda.workers.dev`) lalu isi ke
   `js/config.js` pada baris `window.CPNS_API = '...'`. Commit & push ke GitHub Pages.
7. Tes: buka alamat Worker di browser, harus tampil `{"error":"Metode tidak didukung."}`.

Folder `api/` dan `data/` (versi PHP) tidak dipakai di GitHub Pages; boleh dihapus.

## Mengaktifkan akun Developer

Gunakan Worker dan namespace `AKUN` yang sama jika sudah ada akun dengan progres lama.

1. Deploy kode Worker terbaru. Isi `ALLOWED_ORIGIN` dengan origin web app, misalnya
   `https://USERNAME.github.io`. Set `DEVELOPER_USERNAME` ke nama akun pemilik yang
   sudah digunakan. Tambahkan `DEVELOPER_ACCESS_KEY` bertipe **Secret** dengan kunci
   acak minimal 32 karakter, misalnya dari `openssl rand -hex 32`. Simpan di pengelola
   kata sandi. PIN lama tetap digunakan jika akun sudah ada.
2. Di namespace KV privat yang terikat sebagai `AKUN`, isi entri
   `developer:content` dari berkas JSON yang diberikan secara pribadi kepada
   pemilik akun. Simpan berkas tersebut di luar repositori dan direktori publik.
3. Isi `window.CPNS_API` di `js/config.js` dengan URL Worker. URL ini boleh disimpan
   di GitHub. Simpan kunci akses dan PIN di luar repositori.
4. Buka perangkat yang masih menyimpan progres lama. Pilih **Profil → Masuk
   Developer** lalu masukkan nama akun, PIN dan kunci akses. Pada akun baru, gunakan
   PIN yang akan dipakai seterusnya. Tunggu progres tersinkron sebelum membuka
   akun di perangkat lain. Progres yang sudah disimpan di KV yang sama dipulihkan
   saat masuk. Progres lokal yang sudah terhapus memerlukan cadangan lama.
5. Uji situs dengan jendela privat. Materi umum harus terbuka. Menu privat hanya
   muncul dalam sesi akun yang terverifikasi.

Sesi Developer berakhir setelah 30 hari atau saat kunci akses dirotasi. Membuka
kembali materi privat membutuhkan koneksi untuk verifikasi. Arsip Git publik dan
salinan situs sebelum perubahan ini masih dapat memuat bahan belajar lama.
