/* Variasi numerik Deret Angka, bukan kompetensi resmi tersendiri.
   Aturan berulang dinyatakan agar jawaban dapat ditentukan secara unik. */
(function () {
  const { add, number, ways } = window.CPNSTiuPola;
  function grid(rows) {
    const w = Math.max(...rows.map(row => row.length)) * 58 + 12, h = rows.length * 48 + 12;
    const label = rows.map(row => row.join(', ')).join('; ');
    return `<svg class="tv-graphic" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${rows.map((row, y) => row.map((v, x) => `<rect x="${6+x*58}" y="${6+y*48}" width="54" height="44" rx="4" fill="${v==='?'?'#e5f2df':'#ffffff'}" stroke="#45634d"/><text x="${33+x*58}" y="${33+y*48}" text-anchor="middle" font-size="17" fill="#183d2a">${v}</text>`).join('')).join('')}</svg>`;
  }
  function item(prompt, rows, result, steps) {
    return { ...number(prompt + '\n' + rows.map(row => row.join(' | ')).join('\n'), result,
      [result-2,result-1,result+1,result+2], ...steps), svg: grid(rows) };
  }
  add('Numerik', 'kotak-angka', 'Deret Angka · Pola Kotak dan Piramida', 'Numerik - Deret Angka', [
    ['jumlah-konstan', 'Kotak jumlah baris konstan', 'Tentukan jumlah yang sama dari dua baris lengkap. Gunakan selisih untuk kotak kosong.', 'x = S − a − b', i => {
      const a=7+i,b=11+i,c=15+i,s=a+b+c,d=a+3,e=b-1,f=s-d-e,g=a+5,h=b+2,x=s-g-h;
      return item('Setiap baris memiliki jumlah yang sama. Tentukan angka kosong.',[[a,b,c],[d,e,f],[g,h,'?']],x,
        ways(`Jumlah baris pertama ${s}; kurangi ${g+h}.`,`x = ${s} − ${g} − ${h} = ${x}.`,`Baris kedua juga berjumlah ${s}, jadi aturan berlaku pada semua baris.`));
    }],
    ['selisih-lalu-kali', 'Kotak selisih kemudian kali', 'Bandingkan dua angka pertama setiap baris dengan hasilnya. Selisih dikali faktor yang tetap.', 'c = (b − a) × k', i => {
      const a=3+i,k=2+i%5,b=a+4,c=a+6,d=c+7,e=a+9,f=e+5,x=5*k;
      return item('Pada setiap baris, angka terakhir adalah selisih dua angka awal dikali faktor tetap. Cari angka kosong.',[[a,b,4*k],[c,d,7*k],[e,f,'?']],x,
        ways(`Faktor = ${4*k} ÷ 4 = ${k}.`,`(${f} − ${e}) × ${k} = ${x}.`,`Baris kedua: selisih 7 dikali ${k} menghasilkan ${7*k}.`));
    }],
    ['produk-koreksi', 'Kotak perkalian dengan koreksi', 'Kalikan dua angka pertama. Cari koreksi tetap dari dua baris lengkap.', 'c = a × b + k', i => {
      const a=3+i,b=4+i%5,k=3+2*i,c=a+2,d=b+3,e=a+4,f=b+1,x=e*f+k;
      return item('Angka ketiga tiap baris adalah hasil kali dua angka awal ditambah bilangan tetap. Tentukan angka kosong.',[[a,b,a*b+k],[c,d,c*d+k],[e,f,'?']],x,
        ways(`Koreksi = ${a*b+k} − ${a*b} = ${k}.`,`${e} × ${f} + ${k} = ${x}.`,`Koreksi pada baris kedua juga ${k}.`));
    }],
    ['piramida-jumlah', 'Piramida penjumlahan bertingkat', 'Jumlahkan dua kotak bersebelahan untuk memperoleh kotak di tingkat berikutnya. Kerjakan dari dasar ke puncak.', 'uⱼ = vⱼ + vⱼ₊₁', i => {
      const a=2+i,b=5+i,c=8+2*i,d=3+i,ab=a+b,bc=b+c,cd=c+d,x=ab+2*bc+cd;
      return item('Dalam piramida ini, setiap kotak di baris bawah adalah jumlah dua kotak yang tepat di atasnya, mulai dari kiri. Tentukan puncak (baris terakhir).',[[a,b,c,d],[ab,bc,cd],[ab+bc,bc+cd],['?']],x,
        ways(`Dua nilai terakhir sebelum puncak: ${ab+bc} dan ${bc+cd}.`,`${ab+bc} + ${bc+cd} = ${x}.`,`Setiap angka tengah dihitung dua kali pada tingkat selanjutnya; jangan hanya menjumlahkan dasar.`));
    }],
    ['dua-arah-aritmetika', 'Kotak deret dua arah', 'Periksa selisih mendatar dan menurun secara terpisah; keduanya tetap, tetapi tidak harus sama.', 'aᵣ꜀ = a + r × dᵥ + c × dₕ', i => {
      const a=12+i,dh=3+i%6,dv=7+i%4,x=a+2*dv+2*dh;
      return item('Setiap langkah ke kanan memiliki selisih tetap; setiap langkah ke bawah juga memiliki selisih tetap. Tentukan angka kosong.',[[a,a+dh,a+2*dh],[a+dv,a+dv+dh,a+dv+2*dh],[a+2*dv,a+2*dv+dh,'?']],x,
        ways(`Geser kanan +${dh}, turun +${dv}.`,`${a} + 2 × ${dh} + 2 × ${dv} = ${x}.`,`Dari kiri maupun dari atas hasilnya sama.`));
    }],
    ['diagonal-sama', 'Kotak jumlah dua diagonal', 'Jika kedua diagonal sama nilai, samakan pasangan ujung; pusat yang sama saling menghilangkan.', 'a + e + i = c + e + g', i => {
      const a=7+i,b=19+i,c=14+2*i,d=8+i,e=11+i,f=22+i,g=18+i,h=12+i,x=c+g-a;
      return item('Jumlah diagonal kiri atas–kanan bawah sama dengan jumlah diagonal kanan atas–kiri bawah. Tentukan angka kosong.',[[a,b,c],[d,e,f],[g,h,'?']],x,
        ways(`Pusat ${e} muncul pada kedua diagonal dan dapat dicoret.`,`x = ${c} + ${g} − ${a} = ${x}.`,`Kedua diagonal berjumlah ${c+e+g}; kotak tepi lain tidak digunakan.`));
    }]
  ]);
})();
