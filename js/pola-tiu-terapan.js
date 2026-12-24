/* Contoh, tes, dan varian tryout untuk TIU terapan. */
(() => {
  const { add, answers, number, ways } = window.CPNSTiuPola;
  const verbal = 'Verbal - Penalaran Analitis';
  const calc = 'Numerik - Berhitung';
  const story = 'Numerik - Soal Cerita';
  const comparison = 'Numerik - Perbandingan Kuantitatif';
  const options = { extension: true };
  const names = ['Arum', 'Bagas', 'Citra', 'Damar', 'Elin', 'Farah', 'Gilang', 'Hana', 'Ilham', 'Jalu', 'Kirana'];
  const tasks = ['Rekap', 'Validasi', 'Unggah', 'Arsip', 'Verifikasi', 'Entri', 'Telaah', 'Pindai', 'Pelaporan'];
  function setting(i, kind) {
    const pick = (items, start) => Array.from({ length: 4 }, (_, j) => items[(start + j) % items.length]);
    const [a,b,c,d] = pick(names, i), [w,x,y,z] = pick(tasks, i + kind);
    return { a,b,c,d,w,x,y,z,
      intro: `Empat petugas (${[a,b,c,d].join(', ')}) mengisi sesi 1–4. Tiap petugas mendapat satu sesi dan satu tugas berbeda (${[w,x,y,z].join(', ')}).` };
  }
  const lines = (...parts) => parts.join('\n');
  const role = (person, position, task) => `${person} di sesi ${position} mengerjakan ${task}`;
  add('Verbal', 'analitis-tiga-data', 'Penalaran Analitis · Tiga Variabel', verbal, [
    ['jadwal-tugas', 'Padankan orang, sesi, dan tugas', 'Isi sesi yang pasti. Kaitkan tugas dengan orang melalui nomor sesi.', 'Tiap sesi digunakan tepat satu orang dan satu tugas.', i => {
      const { a,b,c,d,w,x,y,z,intro } = setting(i, 0);
      return answers(lines(intro, `${b} mengisi sesi 2, tepat sebelum ${a}. ${d} setelah ${c}. ${w} tepat sebelum ${y}. ${z} dikerjakan ${d}. ${x} ada di sesi 1.`,
        `Siapa yang mengerjakan ${y}?`), a, [b,c,d,'Tidak dapat ditentukan'], ...ways(
        `${b} dan ${a} mengisi sesi 2–3. Karena ${d} sesudah ${c}, ${c} ada di 1 dan ${d} di 4. ${x} dan ${z} sudah mengisi sesi 1 dan 4.`,
        `${w} dan ${y} hanya bisa menempati sesi 2 dan 3 dengan urutan itu.`,
        `${role(a,3,y)}. Menempatkan ${y} di sesi 2 akan membuat ${w} harus mengambil sesi 1 yang sudah terisi.`));
    }, verbal, 8],
    ['ruangan-divisi', 'Cocokkan divisi, lantai, dan sisi ruangan', 'Gambar empat slot dari dua lantai dan dua sisi.', 'Tingkat dan sisi harus diperiksa terpisah.', i => {
      const { w,x,y,z } = setting(i, 1);
      const low = 1 + i, high = low + 1;
      return answers(lines(`Tim ${w}, ${x}, ${y}, dan ${z} menempati empat ruangan berbeda. Pada lantai ${low} dan ${high} masing-masing ada ruang Barat dan Timur.`,
        `Tim ${w} ada di Barat lantai ${high}. Tim ${x} berada satu lantai dengan ${y}. Tim ${x} ada di Timur. Di mana tim ${y}?`),
        `Barat lantai ${low}`, [`Timur lantai ${low}`, `Barat lantai ${high}`, `Timur lantai ${high}`, 'Tidak dapat ditentukan'], ...ways(
        `Lantai ${high} hanya punya satu slot kosong sehingga tidak bisa menampung ${x} dan ${y} sekaligus.`,
        `Tempatkan ${x} di Timur dan ${y} di Barat lantai ${low}. ${z} mengisi Timur lantai ${high}.`,
        `${y} harus satu lantai dengan ${x}, namun berbeda sisi karena keduanya menempati ruangan berbeda.`));
    }, verbal, 8],
    ['tugas-berantai', 'Ikuti rantai petunjuk lintas kolom', 'Mulai dari posisi yang diberikan, lalu kaitkan petugas dan tugasnya.', '“Tepat setelah” berarti indeks sesi bertambah 1.', i => {
      const { a,b,c,d,w,x,y,z,intro } = setting(i, 2);
      return answers(lines(intro, `${c} mengerjakan ${z} di sesi 4. ${a} tepat sebelum ${c}. ${b} mendahului ${d}. Tugas ${x} tepat setelah ${w}. ${y} ada di sesi 3.`,
        `Tugas apa yang diterima ${d}?`), x, [w,y,z,'Tidak dapat ditentukan'], ...ways(
        `${a} ada di 3. ${b} dan ${d} berturut-turut ada di 1 dan 2.`,
        `${w} dan ${x} mengisi sesi yang tersisa, yaitu 1 dan 2. Karena ${x} tepat sesudah ${w}, ${x} di sesi 2.`,
        `${role(d,2,x)}. ${y} dan ${z} sudah pasti di sesi 3 dan 4.`));
    }, verbal, 8],
    ['batas-slot', 'Gunakan batas yang menyisakan satu slot', 'Terjemahkan “sesudah” dan “sebelum” menjadi daftar slot yang mungkin.', 'Cari irisan batas bawah dan batas atas.', i => {
      const { a,b,c,d,w,x,y,z,intro } = setting(i, 3);
      return answers(lines(intro, `${d} ada di sesi 4. ${a} ada di sesi 1. ${b} setelah ${c}. ${w} dikerjakan tepat sebelum ${y}, sedangkan ${x} di sesi 1. ${z} setelah ${y}.`,
        'Pernyataan manakah yang pasti benar?'), role(c,2,w), [role(b,2,w),role(c,3,y),role(d,4,w),role(a,1,y)], ...ways(
        `${c} sebelum ${b}, jadi keduanya mengisi sesi 2 dan 3 berturut-turut.`,
        `Tugas tersisa pada sesi 2, 3, dan 4 membentuk urutan ${w} → ${y} → ${z}.`,
        `Gabungkan kedua urutan. Sesi 2 ditempati ${c} dengan tugas ${w}.`));
    }, verbal, 8],
    ['uji-kondisi', 'Uji susunan setelah satu keputusan diketahui', 'Tambahkan syarat baru ke tabel yang sama. Periksa apakah ada sesi atau tugas yang terpakai dua kali.', 'Posisi mutlak mengunci hubungan lain yang bersifat relatif.', i => {
      const { a,b,c,d,w,x,y,z,intro } = setting(i, 4);
      return answers(lines(intro, `${b} tepat setelah ${a}. ${c} mendahului ${d}. ${x} ada di sesi 2. Tugas ${y} tepat setelah ${z}.`,
        `Jika ${d} ada di sesi 2 dan ${b} mengerjakan ${y}, siapa yang mengerjakan ${w}?`), c, [a,b,d,'Tidak dapat ditentukan'], ...ways(
        `${c} harus berada di 1 karena mendahului ${d}. Pasangan ${a}–${b} mengisi 3–4.`,
        `Jika ${b} di 4 mengerjakan ${y}, ${z} tepat di sesi 3. Sesi 2 sudah mengerjakan ${x}.`,
        `Sesi 1 adalah satu-satunya tempat tugas ${w}. Petugas sesi itu adalah ${c}.`));
    }, verbal, 8]
  ], options);

  const fmt = n => n.toLocaleString('id-ID');
  const solve = (q, right, values, fast, rule, why) => {
    const wrong = [...new Set([...values, right + 1, right - 1, right + 2, right + 3])].filter(n => n !== right).slice(0, 4);
    return number(q, right, wrong, ...ways(fast, rule, why));
  };
  add('Numerik', 'numerik-terapan-lanjutan', 'Numerik Terapan · Operasi dan Soal Cerita', calc, [
    ['operator', 'Operasi simbol dengan urutan berbeda', 'Salin aturan pengganti dan cocokkan posisi angka kiri dan kanan.', 'Masukkan kedua nilai sesuai definisi sebelum mengerjakan operasi lain.', i => {
      const a=4+i, b=2+i%5, n=2+i%3;
      const op = (x,y) => n*x + y*y - y, left=op(a,b), right=op(b,a), value=left-right;
      return solve(`Didefinisikan a ★ b = ${n}a + b² − b. Berapakah hasil (${a} ★ ${b}) − (${b} ★ ${a})?`,value,
        [right-left,left+right,n*(a-b),a*a-b*b],
        `Hitung ${a} ★ ${b} = ${left} dan ${b} ★ ${a} = ${right}. Kurangkan sehingga hasilnya ${value}.`,
        `(a ★ b) − (b ★ a) = (a − b)(${n} + 1 − a − b). Substitusi memberi ${value}.`,
        'Bilangan pertama dikalikan koefisien. Bilangan kedua dikuadratkan lalu dikurangi. Pertukaran posisi mengubah perlakuan kedua bilangan.');
    }, calc, 8],
    ['pakan', 'Sisa pakan saat jumlah ternak berubah', 'Hitung persediaan dengan satuan ekor-hari setelah periode pertama.', 'Hari tersisa = sisa ekor-hari ÷ jumlah hewan sekarang.', i => {
      const n=10+i, after=n+(i%2 ? 3 : -2), used=3+i%5, remaining=6+i%7, grams=250+50*(i%4);
      const total=n*used+after*remaining, usedFeed=n*used, left=after*remaining;
      return solve(`Peternak memiliki ${fmt(total*grams)} g pakan untuk ${n} hewan. Tiap hewan makan ${grams} g sehari. Setelah ${used} hari jumlah hewan berubah menjadi ${after}. Berapa hari pakan sisanya dapat digunakan dengan jumlah baru?`,remaining,
        [remaining+used,Math.floor(left/n),Math.floor(total/after),used],
        `Bagi total gram dengan ${grams} untuk memperoleh ${total} ekor-hari. Kurangi ${n} × ${used} = ${usedFeed}; bagi sisanya dengan ${after}. Hasilnya ${remaining} hari.`,
        `(${total} − ${n} × ${used}) ÷ ${after} = ${remaining}.`,
        'Jumlah baru baru berlaku pada pakan sisa. Menerapkannya pada seluruh persediaan akan keliru menghitung hari yang sudah lewat.');
    }, story, 8],
    ['bangun-gabungan', 'Luas dan keliling bangun berbentuk L', 'Kurangi luas yang dipotong dan lacak sisi yang berada di batas luar.', 'Pemotongan sudut ini mengganti dua sisi luar dengan dua sisi dalam yang sama panjang.', i => {
      const w=14+i, h=11+i%9, x=3+i%4, y=2+i%5, area=w*h-x*y, perimeter=2*(w+h), askArea=i%2===0;
      return solve(`Sebuah pelat persegi panjang berukuran ${w} cm × ${h} cm dipotong tepat di sudut kanan atas. Potongannya berbentuk persegi panjang ${x} cm mendatar × ${y} cm tegak, dengan sisi sejajar tepi pelat. Berapakah ${askArea?'luas (cm²)':'keliling (cm)'} pelat berbentuk L yang tersisa?`,askArea?area:perimeter,
        askArea?[w*h,w*h+x*y,area-x,perimeter]:[perimeter-x-y,perimeter+2*(x+y),perimeter-2*(x+y),area],
        askArea?`Kurangi luas potongan ${x*y} cm² dari luas awal ${w*h} cm². Sisanya ${area} cm².`:`Dua bagian tepi yang terpotong diganti dua sisi baru sepanjang itu juga. Kelilingnya tetap ${perimeter} cm.`,
        askArea?`L = ${w} × ${h} − ${x} × ${y} = ${area}.`:`K = ${w} + ${h-y} + ${x} + ${y} + ${w-x} + ${h} = ${perimeter}.`,
        'Telusuri bentuk L. Luas berkurang karena area sudut hilang. Panjang tepi yang hilang sama dengan panjang tepi baru.');
    }, story, 8],
    ['modus', 'Modus setelah frekuensi berubah', 'Ubah frekuensi yang disebutkan, lalu ambil nilai dengan frekuensi terbesar.', 'Modus ditentukan oleh frekuensi, bukan besar nilai.', i => {
      const values=Array.from({length:5},(_,j)=>30+i+5*j), frequency=[3+i%2,7,9,6,5];
      const move=2+i%3, next=frequency.map((f,j)=>f+(j===2?-move:j===3?move:0)), mode=values[next.indexOf(Math.max(...next))];
      return solve(lines(`Nilai ${values.join(', ')} masing-masing mempunyai frekuensi ${frequency.join(', ')}.`,
        `Setelah dicek, ${move} pencatatan dari nilai ${values[2]} sebenarnya bernilai ${values[3]}. Apa modus setelah dikoreksi?`),mode,values,
        `Pindahkan ${move} dari frekuensi ${values[2]} ke ${values[3]}. Frekuensi baru: ${next.join(', ')}.`,
        `Frekuensi maksimum ${Math.max(...next)} ada pada nilai ${mode}, jadi itulah modus.`,
        'Jumlah catatan tetap sama. Modus memilih nilai yang paling sering muncul sesudah pemindahan.');
    }, calc, 8],
    ['rasio-berantai', 'Bandingkan besaran dari dua rasio berantai', 'Samakan bagian tengah, lalu hitung dengan satu skala yang konsisten.', 'A:B = a:b dan B:C = c:d memberi A:B:C = ac:bc:bd.', i => {
      const a=2+i%5, b=3+i%6, c=5+i, d=4+i%3, scale=1+i%4;
      const left=a*c, mid=b*c, right=b*d, amount=scale*(left+mid+right);
      const p=scale*left, q=scale*right+(i%3-1);
      const relation=p===q?'P = Q':p>q?'P > Q':'P < Q';
      return answers(`A : B = ${a} : ${b}, B : C = ${c} : ${d}, dan A + B + C = ${amount}. Ketiganya positif. Bandingkan P = A dan Q = ${q}.`,relation,
        ['P = Q','P > Q','P < Q','Hubungan P dan Q tidak dapat ditentukan','P + Q = 0'].filter(s=>s!==relation),
        ...ways(`Samakan bagian B menjadi ${mid}. A : B : C = ${left} : ${mid} : ${right}. Total ${amount} memberi skala ${scale}.`,
          `P = ${left} × ${scale} = ${p}. Dengan Q = ${q}, hubungan yang benar ${relation}.`,
          'Nilai B pada dua rasio adalah besaran yang sama. Menjumlahkan bagian dari dua skala berbeda akan mengubah hasil.'));
    }, comparison, 8]
  ], options);
})();
