(function () {
  const { add, answers } = window.CPNSTiuPola;
  const { patternBoard } = window.TiuFigural;
  const shapes = ['circle','triangle','square','star'];
  const shapeNames = { circle: 'lingkaran', triangle: 'segitiga', square: 'persegi', star: 'bintang' };
  const shape = name => ({ items: [name] });
  const wrap = n => ((n % 360) + 360) % 360;
  const corners = ['kiri atas','kanan atas','kanan bawah','kiri bawah'];
  function describe(cell) {
    const details = [];
    if (Number.isInteger(cell.angle)) details.push(`panah ${cell.angle}° (${['atas','serong kanan atas','kanan','serong kanan bawah','bawah','serong kiri bawah','kiri','serong kiri atas'][cell.angle/45]})`);
    if (Number.isInteger(cell.corner)) details.push(`penanda di ${corners[cell.corner]}`);
    if (cell.items) details.push(cell.items.map(item => shapeNames[item]).join(' dan ') || 'tanpa bentuk');
    if (Number.isInteger(cell.count)) details.push(`${cell.count} titik`);
    if (typeof cell.shade === 'boolean') details.push(cell.shade ? 'latar hijau' : 'latar putih');
    return details.join(', ');
  }
  const choice = cell => 'IMG:' + patternBoard(describe(cell), [[cell]]);
  function figure(q, rows, right, wrong, steps, paired = false) {
    const result = answers(q, choice(right), wrong.map(choice), ...steps);
    const overview = rows.map(row => row.map(cell => cell === null ? 'kotak kosong' : describe(cell)).join(' lalu ')).join('. Baris berikutnya: ');
    return { ...result, svg: patternBoard(overview, rows, paired) };
  }
  const angle = value => ({ angle: wrap(value) });
  const turnOptions = degrees => [45,90,180,270].map(step => angle(degrees+step));

  add('Figural','serial','Serial Gambar','Figural - Serial', [
    ['putar-tetap','Rotasi tetap antarpanel','Lacak ujung panah dan ukur sudut perubahan dari panel ke panel.','', i => {
      const start=45*i, step=i===8?135:i%2===0?90:45, end=wrap(start+4*step);
      return figure('Pilih gambar yang melanjutkan serial panah.', [[0,1,2,3].map(j=>angle(start+j*step)).concat(null)],
        angle(end), turnOptions(end), [`Panah bergeser ${step}° searah jarum jam pada setiap panel.`, `Tambahkan ${step}° sekali lagi sehingga arah akhir ${end}° dari atas.`]);
    }],
    ['warna-arah','Arah tetap berubah, warna berselang','Baca arah panah dan warna latar sebagai dua urutan terpisah.','', i => {
      const start=45*i, step=i===8?45:90, c=(j)=>({ angle:wrap(start+step*j), shade:(i+j)%2===0 });
      const end=c(3);
      return figure('Panel mana yang meneruskan pola arah dan warna?', [[c(0),c(1),c(2),null]], end,
        [{...end,shade:!end.shade},{...end,angle:wrap(end.angle+90)},{...end,angle:wrap(end.angle+180)},{...end,angle:wrap(end.angle+270),shade:!end.shade}],
        [`Panah berputar ${step}° searah jarum jam setiap langkah. Latar hijau dan putih bergantian.`, `Panel berikutnya memiliki ${describe(end)}.`]);
    }],
    ['sudut','Penanda bergerak di empat sudut','Beri nomor sudut dan tentukan arah perpindahan titik. Bentuk di tengah dapat tetap.','', i => {
      const start=i%4, step=i%2===0?1:3, shapeIndex=(i+(i===8?2:1))%4, item=shapes[shapeIndex];
      const c=j=>({corner:(start+step*j)%4,items:[item],shade:i>=4});
      const end=c(3);
      return figure('Panel mana yang menjadi langkah keempat pada rangkaian penanda?', [[c(0),c(1),c(2),null]], end,
        [0,1,2].map(c).concat({...end,items:[shapes[(shapeIndex+1)%4]]}),
        [`Bentuk ${shapeNames[item]} di tengah tetap.`, `Penanda bergerak satu sudut ${step===1?'searah':'berlawanan arah'} jarum jam, lalu tiba di ${corners[end.corner]}.`]);
    }],
    ['jumlah','Jumlah titik tumbuh dengan aturan selang-seling','Catat jumlah titik per panel. Periksa apakah selisihnya membentuk dua langkah berulang.','', i => {
      const [first,second,third,fourth,expected]=[[1,3,4,6,7],[6,4,3,1,0],[0,2,3,5,6],[7,5,4,2,1],[2,4,5,7,8],[8,6,5,3,2],[3,5,6,8,9],[9,7,6,4,3],[1,2,4,5,7]][i];
      const seq=[first,second,third,fourth], end={count:expected,shade:i>=2};
      const cells=seq.map(count=>({count,shade:i>=2}));
      const make=count=>({count,shade:i>=2});
      return figure('Perhatikan perubahan jumlah titik. Pilih panel berikutnya.', [cells.concat(null)], end,
        [make(fourth),make(third),make(second),{...end,shade:!end.shade}],
        [`Selisih jumlahnya ${second-first}, ${third-second}, ${fourth-third}. Dua perubahan itu bergantian.`, `Perubahan berikutnya ${expected-fourth}, sehingga jumlah titik ${expected}.`]);
    }],
    ['bentuk-siklus','Siklus tiga bentuk','Catat tiga bentuk awal lalu periksa bentuk mana yang memulai putaran kedua.','', i => {
      const base=(i===8?[0,2,1]:[0,1,2]).map(j=>shapes[(i+j)%4]);
      const c=j=>({items:[base[j%3]],shade:i>=4});
      const end=c(5);
      return figure('Panel terakhir melanjutkan siklus tiga bentuk. Gambar mana yang tepat?', [[0,1,2,3,4].map(c).concat(null)],end,
        [c(0),c(1),{...end,items:[shapes[(i+3)%4]]},{...end,shade:!end.shade}],
        [`Tiga bentuk berulang dalam urutan ${base.map(item=>shapeNames[item]).join(', ')}.`, `Panel keenam adalah bentuk ketiga putaran kedua, yaitu ${shapeNames[base[2]]}.`]);
    }]
  ]);

  const applyTransform = (q, start, next, change, wrong, steps) => {
    const end=change(next);
    return figure(q,[[start,change(start)],[next,null]],end,wrong(end),steps(end),true);
  };
  add('Figural','analogi','Analogi Gambar','Figural - Analogi', [
    ['putar','Padankan sudut putar','Ukur rotasi dari gambar kiri atas ke kanan atas. Ulangi arah dan sudut putar yang sama pada baris bawah.','', i => {
      const delta=i===8?180:i%2===0?90:270;
      return applyTransform('Terapkan perubahan pada baris pertama ke panah di baris kedua.',angle(45*i),angle(135+45*i),
        cell=>angle(cell.angle+delta), end=>turnOptions(end.angle), end=>[`Pasangan atas berputar ${delta}° searah jarum jam.`,`Panah bawah menjadi ${describe(end)}.`]);
    }],
    ['cermin-datar','Refleksi terhadap garis mendatar','Cerminkan posisi atas–bawah. Sisi kiri–kanan tetap dalam refleksi mendatar.','', i => {
      const c=(a,p)=>({angle:wrap(a),corner:p,...(i>=7?{shade:true}:{})});
      const change=(cell)=>c(180-cell.angle,3-cell.corner);
      return applyTransform('Pilih pencerminan yang mengikuti pasangan pada baris atas.',c(45+45*i,i%4),c(135+45*i,(i+1)%4),change,
        end=>[c(end.angle+90,end.corner),c(end.angle+180,end.corner),c(end.angle,(end.corner+1)%4),c(end.angle+270,(end.corner+2)%4)],
        end=>['Refleksi mendatar menukar bagian atas dengan bawah. Posisi kiri atau kanan tidak berubah.',`Pada baris kedua hasilnya ${describe(end)}.`]);
    }],
    ['sudut-seberang','Pindahkan titik ke sudut berseberangan','Bedakan pindah menyilang ke sudut seberang dari pindah hanya ke sudut tetangga.','', i => {
      const c=(p,item)=>({corner:p,items:[item],shade:i>=4});
      return applyTransform('Ganti posisi penanda dengan aturan yang sama. Bentuk tengah menjadi acuan.',c(i%4,i===8?'triangle':'square'),c((i+1)%4,shapes[i%4]),
        cell=>({...cell,corner:(cell.corner+2)%4}),
        end=>[1,2,3].map(j=>({...end,corner:(end.corner+j)%4})).concat({...end,items:[shapes[(i+1)%4]]}),
        end=>['Pasangan pertama memindahkan titik secara diagonal ke sudut seberang. Bentuk tetap.',`Sudut seberang penanda di baris bawah adalah ${corners[end.corner]}.`]);
    }],
    ['lapis-dua','Rotasi sekaligus pembalikan warna','Periksa perubahan arah dan warna secara terpisah, lalu gabungkan pada opsi yang sama.','', i => {
      const c=(a,shade)=>({angle:wrap(a),shade});
      const delta=i===8?180:90;
      return applyTransform('Pasangan pertama memberi dua perubahan. Lengkapi pasangan kedua.',c(45*i,i%2===0),c(135+45*i,i%2!==0),
        cell=>c(cell.angle+delta,!cell.shade), end=>[c(end.angle,!end.shade),c(end.angle+90,end.shade),c(end.angle+180,end.shade),c(end.angle+270,!end.shade)],
        end=>[`Di pasangan pertama panah berputar ${delta}° searah jarum jam dan warna latar dibalik.`,`Hasil pada pasangan kedua adalah ${describe(end)}.`]);
    }],
    ['jumlah-bentuk','Gandakan atribut yang berubah','Hitung titik sebelum dan sesudah, lalu pastikan setiap titik dihitung sebagai unsur terpisah.','', i => {
      const c=(count,shade)=>({count,shade});
      const n=i===8?1:i%3+1;
      return applyTransform('Cari perubahan jumlah titik pada pasangan pertama. Terapkan pada pasangan kedua.',c(n,i>=5),c((i+1)%3+1,i>1),
        cell=>c(2*cell.count,cell.shade), end=>[c(end.count+1,end.shade),c(end.count/2,end.shade),c(end.count,!end.shade),c(end.count-1,!end.shade)],
        end=>['Pasangan pertama menggandakan jumlah titik. Latar tetap.',`Pasangan kedua mengikuti aturan itu sehingga tampak ${describe(end)}.`]);
    }]
  ]);

  const contents = items => ({ items });
  const setRules = {
    xor: (a,b)=>[...a.filter(x=>!b.includes(x)), ...b.filter(x=>!a.includes(x))],
    union: (a,b)=>[...new Set([...a,...b])],
    intersection: (a,b)=>a.filter(x=>b.includes(x))
  };
  function matrixShapes(i, operation, explanation) {
    const [a,b,c,d]=(i===8?[0,2,1,3]:[0,1,2,3]).map(j=>shapes[(i+j)%4]);
    const pairs=[[[a,b],[b,c]],[[c,d],[b,d]],[[b,d],[a,d]]];
    const rule=setRules[operation];
    const [left,middle]=pairs[2];
    const result=rule(left,middle);
    const alternatives=[[],[a],[d],[a,b],[a,b,d],[a,b,c,d]].filter(items=>items.length!==result.length || items.some(item=>!result.includes(item))).slice(0,4);
    const cell = items => ({ ...contents(items), shade: i>=4 });
    const rows=pairs.map(([x,y],j)=>[cell(x),cell(y),j===2?null:cell(rule(x,y))]);
    return figure('Isi kotak kosong dengan mengikuti aturan horizontal pada dua baris lengkap.', rows,cell(result),alternatives.map(cell),
      [explanation, `Pada baris terakhir, hasilnya ${result.map(item=>shapeNames[item]).join(' dan ')}.`]);
  }
  add('Figural','matriks','Matriks Gambar','Figural - Matriks', [
    ['xor','Elemen kembar dihapus','Cari elemen yang muncul dua kali dan coret keduanya. Elemen yang muncul sekali adalah hasil.','XOR = (A ∪ B) tanpa (A ∩ B).',
      i=>matrixShapes(i,'xor','Bentuk yang muncul di dua kotak awal dicoret. Hanya bentuk yang muncul sekali yang masuk kotak ketiga.')],
    ['union','Gabungan tanpa penggandaan','Kumpulkan semua jenis bentuk dari dua kotak. Bentuk yang sama tetap ditulis satu kali.','Isi hasil = A ∪ B.',
      i=>matrixShapes(i,'union','Kotak hasil berisi semua jenis dari dua kotak awal. Jika satu bentuk muncul dua kali, simpan hanya satu.')],
    ['intersection','Irisan dua kotak','Pertahankan hanya bentuk yang muncul di kotak pertama sekaligus di kotak kedua.','Isi hasil = A ∩ B.',
      i=>matrixShapes(i,'intersection','Kotak hasil hanya menyimpan bentuk yang sama-sama tampak di kedua kotak awal.')],
    ['jumlah','Jumlah titik pada baris','Hitung titik di dua kolom awal dan uji hasil penjumlahan pada dua baris lengkap.','', i => {
      const a=1+i%3, b=2+i%3, c=count=>({count,shade:i>=3});
      const first=i>=6?3:1;
      const rows=[[first,a,first+a],[2,b,2+b],[a,b,null]].map(row=>row.map(value=>value===null?null:c(value)));
      const x=a+b;
      return figure('Berapa titik pada kotak kanan bawah?',rows,c(x),[c(x-1),c(x+1),c(x-2),c(x+2)],
        ['Dua baris lengkap menunjukkan kolom ketiga memuat jumlah titik kolom satu dan dua.',`Di baris terakhir, ${a} + ${b} = ${x} titik.`]);
    }],
    ['baris-kolom','Lengkapi bentuk dari baris dan kolom','Cari satu bentuk yang belum ada pada baris target dan pastikan juga belum ada pada kolom target.','', i => {
      const base=(i===8?[0,2,1]:[0,1,2]).map(j=>shapes[(i+j)%4]);
      const rows=[0,1,2].map(j=>[0,1,2].map(k=>j===2&&k===2?null:{...shape(base[(j+k)%3]),shade:i>=4}));
      const end={...shape(base[1]),shade:i>=4};
      const wrong=[base[0],base[2],shapes[(i+3)%4]].map(item=>({...shape(item),shade:i>=4})).concat({...end,shade:i<4});
      return figure('Isi kotak kosong agar tiap baris dan kolom mencakup tiga bentuk yang sama persis, satu kali tiap bentuk.',rows,end,wrong,
        [`Bentuk yang dipakai adalah ${base.map(v=>shapeNames[v]).join(', ')}.`, `Kotak kosong berada di satu baris dan satu kolom yang sama-sama belum memiliki ${shapeNames[base[1]]}.`]);
    }]
  ]);
})();
