/* Gambar pengayaan dibuat dari posisi bentuk, muka, dan lubang yang terukur. */
(() => {
  const { add, answers, ways } = window.CPNSTiuPola;
  const { panelDiagram, gridDiagram } = window.TiuFigural;
  const sub = 'Figural - Pengayaan Spasial';
  const directions = ['up','up-right','right','down-right','down','down-left','left','up-left'];
  const pair = (start, gap) => `${directions[start%8]} ${directions[(start+gap)%8]}`;
  function oddFigure(variants, odd, position, property, steps) {
    const panels = variants.slice();
    panels.splice(position, 0, odd);
    const labels = panels.map((_,i)=>'Panel ' + (i+1));
    return { ...answers(`${property} Nomor panel dihitung dari kiri ke kanan.`,labels[position],
      labels.filter((_,i)=>i!==position),...steps),svg:panelDiagram([panels]) };
  }
  const shapes = ['circle','triangle','square','diamond','star'];
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const opposite = [2,3,0,1,5,4];
  const coordinates = [[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]];
  function cube(i) {
    const faces = coordinates.map((_,j)=>letters[(i+j*3)%letters.length]);
    const turned = i%2===1;
    const cells = coordinates.map(([col,row],j)=>({ col: turned ? row : col, row: turned ? col : row, caption: faces[j], shade: j===1 }));
    const diagram = gridDiagram(`Jaring kubus: ${turned?'kolom tengah dari atas ke bawah':'baris tengah dari kiri ke kanan'} ${faces.slice(0,4).join(', ')}. ${faces[4]} dan ${faces[5]} adalah sayap di sisi berlawanan pada muka ${faces[1]}.`,
      turned?3:4,turned?4:3,cells);
    return { faces, diagram };
  }
  function gridCells(columns, rows, holes, folded) {
    const marks = new Set(holes.map(([x,y])=>`${x}:${y}`));
    return Array.from({length:rows*columns},(_,i)=>{
      const row=Math.floor(i/columns),col=i%columns;
      return { row,col,marked:marks.has(`${col}:${row}`),shade:folded?.(col,row) };
    });
  }

  add('Figural','figural-spasial','Ketidaksamaan Gambar, Kubus, dan Lipatan Kertas',sub,[
    ['sudut-berbeda','Bandingkan sudut antara dua panah','Tentukan sudut terkecil antarpanah. Arah keseluruhan suatu panel boleh berubah.','Satu langkah dari satu arah kompas ke arah diagonal berikutnya = 45°.',i=>{
      const refGap=1+i%3, wrongGap=(i%3+1)%3+1, basis= i%8;
      const examples = [pair(basis,refGap),pair(basis+2,refGap),pair(basis+4,refGap),pair(basis+6,refGap)];
      const odd = pair((i+Math.floor(i/8))%8, wrongGap);
      return oddFigure(examples, odd, i%5, 'Pilih satu panel yang sudut terkecil di antara dua panahnya berbeda dari empat panel lain.', ways(
          `Empat panel memiliki selisih arah ${refGap} langkah. Satu panel memiliki selisih ${wrongGap} langkah.`,
          `Kalikan jumlah langkah dengan 45°. Empat sudut bernilai ${refGap*45}°, satu sudut ${wrongGap*45}°.`,
          'Memutar dua panah bersama tidak mengubah sudut di antaranya. Acuannya adalah besar sudut relatif.'));
    },sub,8],
    ['isian-berbeda','Bandingkan pola isian dua bentuk','Baca posisi bentuk penuh dan kosong. Periksa hubungan isian di setiap panel.', 'Dua bentuk sama isian atau berlainan isian.',i=>{
      const order = shapes.map((_,j)=>shapes[(j+i)%shapes.length]);
      const same=i%2===0, phase=Math.floor(i/5);
      const label=(shape,full)=>full ? 'solid-'+shape : shape;
      const pairAt=j=>{
        const filled=(j+phase)%2===0;
        const counterpart=order[(j+1+phase%3)%5];
        const shareFill = j===4 ? !same : same;
        return `${label(order[j],filled)} ${label(counterpart,shareFill ? filled : !filled)}`;
      };
      return oddFigure([0,1,2,3].map(pairAt),pairAt(4),i%5,'Abaikan jenis bentuknya. Pilih panel yang hubungan antara isian kedua bentuknya berbeda dari empat panel lain.',ways(
          `Empat pilihan memiliki dua bentuk yang ${same?'sama jenis isiannya':'berbeda jenis isiannya'}.`,
          'Periksa masing-masing bentuk sebagai penuh atau kosong. Bandingkan kedua isian dalam satu panel.',
          `Hanya satu pilihan yang memiliki isian ${same?'berbeda':'sama'} pada kedua bentuknya.`));
    },sub,8],
    ['kubus-lawan','Temukan muka yang saling berhadapan','Mulai dari empat muka segaris. Tandai lawan tiap muka sebelum memilih.', 'Di jaring ini, muka ke-1 berlawanan dengan ke-3, ke-2 dengan ke-4, dan kedua sayap saling berlawanan.',i=>{
      const {faces,diagram}=cube(i), anchor=i%6, target=opposite[anchor];
      return { ...answers(`Jaring pada gambar dilipat menjadi kubus. Muka manakah yang berhadapan dengan muka ${faces[anchor]}?`,
        faces[target],faces.filter((_,j)=>j!==anchor && j!==target),...ways(
          `Pisahkan empat muka segaris dari dua sayap. Pasangan muka ${faces[anchor]} adalah ${faces[target]}.`,
          `Pasangan yang berhadapan ialah ${faces[0]}–${faces[2]}, ${faces[1]}–${faces[3]}, dan ${faces[4]}–${faces[5]}.`,
          'Empat muka segaris membungkus sisi kubus. Kedua sayap menutup ujung yang berlawanan.')),
        svg: diagram };
    },sub,8],
    ['kubus-sudut','Uji tiga muka yang bertemu di sudut','Coret opsi yang memuat muka berhadapan.', 'Tiga muka di satu sudut mengambil satu muka dari tiap pasangan yang berhadapan.',i=>{
      const {faces,diagram}=cube(i);
      const triple = indices=>indices.map(j=>faces[j]).sort().join(', ');
      const choices = [[0,2,4],[1,3,5],[0,4,5],[1,4,5]].map(triple);
      const choice=[i%2?2:0,i%3?3:1,i%4?4:5];
      return { ...answers('Saat jaring dilipat, manakah tiga muka yang dapat bertemu di satu sudut kubus?',triple(choice),choices,...ways(
        'Tandai pasangan sisi berlawanan dan coret setiap pilihan yang mengandung dua muka dari pasangan itu.',
        `Pasangan lawan: ${faces[0]}–${faces[2]}, ${faces[1]}–${faces[3]}, dan ${faces[4]}–${faces[5]}.`,
        `Pilihan ${triple(choice)} mengambil satu muka dari tiap pasangan. Ketiganya bisa bertemu di satu sudut.`)),
        svg: diagram };
    },sub,8],
    ['kertas','Tempatkan lubang setelah lipatan dibuka','Buka lipatan dari yang terakhir dan cerminkan posisi lubang setiap kali.', 'Refleksi kolom c menjadi w + 1 − c; refleksi baris r menjadi h + 1 − r.',i=>{
      const w=6+2*(i%3), h=6+2*Math.floor(i/6), double=i%2===1;
      const x=i%(w/2), y=(i+Math.floor(i/5))%(double?h/2:h), xMirror=w-1-x, yMirror=h-1-y;
      const left=[[x,y],[xMirror,y]], above=[[x,y],[x,yMirror]], correct=double?left.concat([[x,yMirror],[xMirror,yMirror]]):left;
      const nearby=(x+1)%(w/2);
      const distractors=double
        ? [left,above,[[x,y],[xMirror,yMirror]],correct.map(([c,r])=>[c===x?nearby:w-1-nearby,r])]
        : [[[x,y]],[[x,y],[w-1-nearby,y]],[[nearby,y],[w-1-nearby,y]],[[x,y],[xMirror,(y+1)%h]]];
      const figure = coords=>'IMG:'+gridDiagram(`Lubang pada ${coords.map(([c,r])=>`kolom ${c+1} baris ${r+1}`).join(', ')}.`,w,h,gridCells(w,h,coords));
      const folded=gridDiagram(`Kertas ${w} kolom, ${h} baris. Sisi kanan dilipat ke kiri${double?' lalu sisi bawah ke atas':''}. Tumpukan dilubangi di kolom ${x+1}, baris ${y+1}.`,
        w,h,gridCells(w,h,[[x,y]],(c,r)=>c<w/2 && (!double || r<h/2)),double?[['x',w/2],['y',h/2]]:[['x',w/2]]);
      return { ...answers(`Sisi kanan kertas dilipat ke kiri${double?', lalu sisi bawah ke atas':''}. Satu lubang menembus semua lapisan di sel hitam. Saat semua lipatan dibuka, gambar mana yang benar?`,
        figure(correct),distractors.map(figure),...ways(
          double?'Buka lipatan mendatar dulu, lalu cerminkan kedua titik yang muncul terhadap lipatan tegak.':'Cerminkan lubang ke sisi kanan pada baris yang sama.',
          `Sel asal di kolom ${x+1}, baris ${y+1}. Kolom cermin adalah ${w}+1−${x+1} = ${xMirror+1}${double?` dan baris cermin ${h}+1−${y+1} = ${yMirror+1}`:''}.`,
          `Setiap lapisan yang tertembus kembali ke posisi asal. Ada ${correct.length} lubang pada lembar terbuka.`)),
        svg: folded };
    },sub,8]
  ],{ extension: true, enrichment: true });
})();
