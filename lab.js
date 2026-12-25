/* =====================================================================
   LAB VIRTUAL — kerangka dan enam praktikum pertama. Praktikum lain ada di lab-sma.js.
   Dimuat oleh index.html saat menu Lab Virtual pertama kali dibuka.
   Setelah mengubah file ini, naikkan nomor versinya di index.html
   (BERKAS_LAB) dan di sw.js (INTI) supaya HP mengambil yang baru.
   Data, jawaban, dan kesimpulan siswa tersimpan di perangkat; nilai
   terbaik dikirim lewat kirimSkor dengan nama berawalan "pk".
   ===================================================================== */
document.head.insertAdjacentHTML('beforeend', `<style id="gaya-lab">
.pk{max-width:620px;margin:0 auto}
.pk-kelas{width:100%;display:flex;align-items:center;gap:12px;text-align:left;font:inherit;color:inherit;cursor:pointer}
.pk-kelas .grow>*{display:block}.pk-kelas .grow .small+.small{margin-top:4px}
.pk-ubah{font-weight:700;color:var(--pri)}
.pk-topik{margin-top:16px}.pk-topik .item-head{align-items:center}
.pk-saklar{display:flex;gap:12px;align-items:flex-start;margin:0;color:var(--ink);font-weight:400;cursor:pointer}.pk-saklar input{width:22px;height:22px;margin:2px 0 0;flex:none}.pk-saklar span span{display:block}
.pk .g-kepala{margin-bottom:10px}
.pk .s-tab{position:static}
/* gambar percobaan tetap terlihat saat tombol di bawahnya digulir */
.pk-meja{position:sticky;top:70px;z-index:4;border-radius:22px;overflow:hidden;background:#e8f3fb;margin-bottom:10px;color:#1d2748}
.pk-meja>svg{display:block;width:100%;height:auto;max-height:46vh}
.pk-meja text{font-family:inherit;font-weight:700}
.pk-lensa{display:grid;place-items:center;padding:14px;background:#14202b}
.pk-lensa canvas{width:min(100%,38vh,340px);aspect-ratio:1;border-radius:50%;background:#f4f1e6;touch-action:none;cursor:grab;display:block}
.pk-info{position:absolute;left:12px;top:10px;background:rgba(0,0,0,.55);color:#fff;border-radius:99px;padding:4px 12px;font-size:13px;font-weight:700}
.pk-pilih{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 12px}
.pk-pilih .chip{min-height:44px}
.pk-pilih .chip:disabled{opacity:.55;cursor:default}
.pk-geser{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;margin:0 0 12px}
.pk-geser label{margin:0;grid-column:1/3}.pk-geser output{font-weight:800;text-align:right}
.pk-geser input[type=range]{grid-column:1/-1;padding:0;border:0;background:none;height:34px;accent-color:var(--pri)}
.pk-geser.halus input[type=range]{grid-column:2}.pk-geser.halus .btn{min-width:48px;min-height:44px}
.pk-tanda{border-radius:14px;padding:11px 14px;margin:0 0 12px;font-size:14px;background:var(--info-soft);color:var(--ink)}
.pk-tanda.ok{background:var(--ok-soft)}.pk-tanda.no{background:var(--warn-soft)}
.pk-daftar{margin:0;padding-left:20px}.pk-daftar li{margin-bottom:7px}
.pk-tabel{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
.pk-tabel table{font-size:14px}.pk-tabel th,.pk-tabel td{padding:8px 10px;text-align:left;border-bottom:1px solid var(--line);white-space:normal;vertical-align:top}
.pk-tabel th{background:var(--mute-soft);color:var(--ink)}.pk-tabel tr:last-child td{border-bottom:0}
.pk-soal{border-top:1px solid var(--line);padding:14px 0 4px}.pk-soal>b{display:block;margin-bottom:8px}
.pk-soal button{display:block;width:100%;text-align:left;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;padding:10px 14px;min-height:46px;margin-bottom:8px;cursor:pointer}
.pk-soal button:disabled{cursor:default}.pk-soal button.ok{border-color:var(--ok);background:var(--ok-soft);font-weight:700}.pk-soal button.no{border-color:var(--bad);background:var(--bad-soft)}
.pk-kisi{display:grid;grid-template-columns:56px repeat(2,minmax(0,1fr));gap:6px;max-width:340px;margin:0 auto 12px;text-align:center}
.pk-kisi b{display:grid;place-items:center;font-size:19px;min-height:40px}
.pk-kisi button{min-height:64px;border:2px dashed var(--garis-drop);border-radius:14px;background:var(--mute-soft);color:var(--ink);font:inherit;font-size:20px;font-weight:800;cursor:pointer}
.pk-kisi button.ok{border:2px solid var(--ok);background:var(--ok-soft)}.pk-kisi button.no{border:2px solid var(--bad);background:var(--bad-soft)}
.pk-kebun{display:grid;grid-template-columns:repeat(20,1fr);gap:2px;padding:14px;background:#7a5236;min-height:128px}
.pk-kebun svg{width:100%;display:block;animation:letup .3s both}
.pk-warna{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin-bottom:12px}.pk-warna i{display:inline-block;width:18px;height:18px;border-radius:6px;vertical-align:-4px;margin-right:5px;border:1px solid rgba(0,0,0,.2)}
.pk-cair{transition:fill 1.6s}
.pk-grafik{width:100%;height:auto;display:block;margin-top:12px}.pk-grafik text{fill:var(--ink);font-size:11px;font-weight:600}.pk-grafik .sb{stroke:var(--line)}.pk-grafik .nol{stroke:var(--muted)}.pk-grafik .dt{fill:var(--pri)}
@keyframes pkBenedict{0%{fill:#3b82f6}30%{fill:#4d9a4a}60%{fill:#e0b02e}100%{fill:#b4431f}}
.pk-benedict{animation:pkBenedict 3.2s forwards}
@keyframes pkUap{to{transform:translateY(-26px);opacity:0}}.pk-uap{animation:pkUap 1.6s infinite}
body.guru.main-game #toast{bottom:auto;top:76px}body.guru.main-game #navBawah{display:none}
@media(prefers-reduced-motion:reduce){.pk-benedict{animation-duration:.01s}.pk-uap{animation:none}}
.petak .pk-sudah{color:var(--ok);font-weight:700}
</style>`);

const PK_LAB = {
  mikroskop: { nama: 'Mikroskop', warna: '#0369a1', ket: 'Amati sel tumbuhan, hewan, dan Paramecium', waktu: 20,
    gbr: '<path d="M38 70h48" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M70 66c18-6 20-32 2-40" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="m48 12 14-6 14 34-14 6z" fill="#7dd3fc"/><path d="m59 47 9-4 3 7-9 4z" fill="#fff"/><path d="M40 57h32" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>',
    tujuan: 'Menggunakan mikroskop dengan urutan yang benar, lalu membandingkan sel tumbuhan, sel hewan, dan makhluk bersel satu.',
    alat: ['Mikroskop cahaya (okuler 10×; objektif 4×, 10×, 40×)', 'Preparat: epidermis bawang merah, epitel pipi, daun Hydrilla, air kolam'],
    langkah: ['Pasang preparat dan mulai dari objektif terlemah, 4×.', 'Atur cahaya, lalu putar fokus kasar sampai bayangan terlihat.', 'Geser preparat supaya objek berada di tengah.', 'Pindah ke objektif 10×, lalu 40×. Pertajam dengan fokus halus.', 'Catat bagian sel yang terlihat pada perbesaran 400×.'],
    aman: 'Pada mikroskop sungguhan, jangan memakai fokus kasar saat objektif 40× terpasang karena lensa dapat menyentuh dan memecahkan preparat. Bayangan juga bergerak berlawanan dengan arah geser preparat.',
    target: [3, 'preparat'],
    tabel: d => ({ kepala: ['Preparat', 'Perbesaran', 'Bagian yang terlihat'], baris: d.map(x => [x.p, x.z, x.b]) }),
    soal: [
      ['Lensa okuler 10× dipakai bersama objektif 40×. Berapa perbesaran totalnya?', ['400×', '50×', '40×', '1.000×'], 'Perbesaran total = okuler × objektif = 10 × 40 = 400×.'],
      ['Bagian apa yang ada pada sel bawang merah, tetapi tidak ada pada sel pipi?', ['Dinding sel', 'Inti sel', 'Membran sel', 'Sitoplasma'], 'Dinding sel hanya dimiliki sel tumbuhan, sehingga bentuknya tampak kaku dan teratur.'],
      ['Mengapa sel Hydrilla tampak hijau?', ['Mengandung kloroplas', 'Diberi zat warna hijau', 'Memiliki dinding sel', 'Mengandung banyak air'], 'Kloroplas mengandung klorofil, zat hijau yang menangkap cahaya untuk fotosintesis.'],
      ['Paramecium bergerak menggunakan …', ['Silia', 'Flagela', 'Kaki semu', 'Otot'], 'Seluruh permukaan Paramecium ditutupi silia, yaitu rambut getar yang mendorong air.'],
      ['Mengapa pengamatan dimulai dari objektif terlemah?', ['Bidang pandangnya luas sehingga objek mudah ditemukan', 'Gambarnya paling besar', 'Tidak memerlukan cahaya', 'Supaya preparat tidak kering'], 'Makin kuat objektif, makin sempit bidang pandang. Cari dulu dengan lensa lemah, baru perbesar.']
    ] },
  fotosint: { nama: 'Fotosintesis Hydrilla', warna: '#15803d', ket: 'Hitung gelembung oksigen (Ingenhousz)', waktu: 20,
    gbr: '<path d="M46 22v46a6 6 0 0 0 6 6h34a6 6 0 0 0 6-6V22" fill="#7dd3fc" fill-opacity=".45" stroke="#fff" stroke-width="3"/><path d="M69 72c-3-12 3-18 0-30" stroke="#bbf7d0" stroke-width="3" fill="none"/><g fill="#86efac"><ellipse cx="61" cy="62" rx="8" ry="3"/><ellipse cx="77" cy="58" rx="8" ry="3"/><ellipse cx="61" cy="50" rx="8" ry="3"/><ellipse cx="77" cy="46" rx="8" ry="3"/></g><circle cx="66" cy="34" r="3" fill="#fff"/><circle cx="73" cy="27" r="2.4" fill="#fff"/><circle cx="18" cy="24" r="10" fill="#fde047"/><path d="m31 27 9 3M27 36l6 7" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>',
    tujuan: 'Menyelidiki pengaruh cahaya, karbon dioksida, dan suhu terhadap laju fotosintesis berdasarkan jumlah gelembung oksigen.',
    alat: ['Hydrilla segar', 'Gelas kimia, corong kaca, tabung reaksi', 'Lampu dan filter warna', 'Soda kue (NaHCO₃) sebagai sumber karbon dioksida', 'Termometer dan stopwatch'],
    langkah: ['Pilih satu faktor yang akan diubah, misalnya jarak lampu.', 'Atur alat, lalu hitung gelembung selama 1 menit.', 'Ulangi dengan mengubah faktor itu saja. Faktor lain dibuat tetap.', 'Bandingkan jumlah gelembung pada tabel.'],
    aman: 'Jauhkan lampu dan kabel listrik dari air. Lampu yang lama menyala terasa panas.',
    target: [4, 'percobaan'],
    tabel: d => ({ kepala: ['No', 'Jarak lampu', 'Cahaya', 'Soda kue', 'Suhu', 'Gelembung/menit'], baris: d.map((x, i) => [i + 1, x.j + ' cm', PK_CAHAYA[x.c][0], x.s + ' sendok', x.t + ' °C', x.n]) }),
    grafik: d => pkBatang_(d.map((x, i) => [String(i + 1), x.n]), 'Gelembung per menit pada tiap percobaan'),
    soal: [
      ['Gas apa yang ada di dalam gelembung?', ['Oksigen', 'Karbon dioksida', 'Nitrogen', 'Hidrogen'], 'Fotosintesis menghasilkan glukosa dan oksigen. Oksigen keluar sebagai gelembung.'],
      ['Apa yang terjadi jika lampu didekatkan?', ['Gelembung makin banyak', 'Gelembung makin sedikit', 'Gelembung tetap', 'Gelembung langsung hilang'], 'Makin dekat lampu, makin tinggi intensitas cahayanya, sehingga fotosintesis makin cepat sampai batas tertentu.'],
      ['Untuk apa soda kue ditambahkan ke dalam air?', ['Menambah karbon dioksida', 'Menambah oksigen', 'Membersihkan daun', 'Menurunkan suhu air'], 'NaHCO₃ menyediakan karbon dioksida terlarut, bahan baku fotosintesis.'],
      ['Cahaya warna apa yang paling sedikit menghasilkan gelembung?', ['Hijau', 'Merah', 'Biru', 'Putih'], 'Klorofil lebih banyak memantulkan cahaya hijau, sedangkan merah dan biru banyak diserap.'],
      ['Mengapa hanya satu faktor yang boleh diubah setiap kali?', ['Supaya penyebab perubahan hasilnya jelas', 'Supaya percobaan cepat selesai', 'Supaya tanaman tidak layu', 'Supaya gelembung makin banyak'], 'Faktor yang diubah disebut variabel bebas. Faktor lain dijaga tetap dan disebut variabel kontrol.']
    ] },
  makanan: { nama: 'Uji Zat Makanan', warna: '#b45309', ket: 'Cari amilum, gula, protein, dan lemak', waktu: 25,
    gbr: '<g stroke="#fff" stroke-width="2.5"><path d="M26 14v44a8 8 0 0 0 16 0V14" fill="#1e1b4b"/><path d="M52 14v44a8 8 0 0 0 16 0V14" fill="#ea580c"/><path d="M78 14v44a8 8 0 0 0 16 0V14" fill="#8b5cf6"/></g><path d="M27 15h14v14H27zM53 15h14v14H53zM79 15h14v14H79z" fill="#fff" opacity=".55"/><path d="M14 40h92" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>',
    tujuan: 'Menguji kandungan amilum, gula pereduksi, protein, dan lemak pada bahan makanan sehari-hari.',
    alat: ['Nasi, putih telur, margarin, pisang matang, tempe, susu', 'Larutan lugol, benedict, dan biuret', 'Kertas buram', 'Tabung reaksi, pipet tetes, penangas air'],
    langkah: ['Pilih bahan makanan yang sudah dihaluskan.', 'Pilih pereaksi, lalu teteskan ke bahan.', 'Khusus benedict, panaskan tabung di penangas air.', 'Bandingkan warnanya dengan warna acuan, lalu tentukan hasilnya.', 'Uji sedikitnya 3 bahan dengan keempat cara.'],
    aman: 'Pakai kacamata pelindung dan jangan menyentuh pereaksi. Arahkan mulut tabung yang dipanaskan menjauhi orang. Makanan yang sudah diuji tidak boleh dimakan.',
    target: [12, 'pengujian'],
    tabel: d => ({ kepala: ['Bahan'].concat(PK_UJI.map(u => u[2])), baris: PK_BAHAN.filter(b => d.some(x => x.b === b[0])).map(b => [b[1]].concat(PK_UJI.map(u => { const x = d.find(y => y.b === b[0] && y.u === u[0]); return x ? (x.h ? '+' : '−') : ''; }))) }),
    soal: [
      ['Bahan yang ditetesi lugol berubah menjadi biru kehitaman. Bahan itu mengandung …', ['Amilum', 'Protein', 'Lemak', 'Gula'], 'Yodium di dalam lugol bereaksi dengan amilum membentuk warna biru kehitaman.'],
      ['Pereaksi apa yang dipakai untuk menguji protein?', ['Biuret', 'Lugol', 'Benedict', 'Alkohol'], 'Biuret berubah dari biru menjadi ungu jika bahan mengandung protein.'],
      ['Apa yang harus dilakukan setelah bahan ditetesi benedict?', ['Dipanaskan', 'Didinginkan', 'Dijemur', 'Disaring'], 'Reaksi benedict dengan gula pereduksi memerlukan panas. Warnanya berubah dari biru ke hijau, kuning, sampai merah bata.'],
      ['Kertas buram menjadi tembus cahaya setelah digosok margarin. Apa artinya?', ['Margarin mengandung lemak', 'Margarin mengandung air', 'Margarin mengandung protein', 'Margarin mengandung amilum'], 'Noda lemak tidak menguap, jadi kertas tetap tembus cahaya. Noda air akan hilang setelah kering.'],
      ['Mengapa pisang matang terasa manis?', ['Sebagian amilumnya sudah berubah menjadi gula', 'Proteinnya berubah menjadi lemak', 'Airnya berubah menjadi gula', 'Kulitnya berubah menjadi kuning'], 'Saat pisang matang, enzim memecah amilum menjadi gula. Karena itu uji lugol dan benedict keduanya bisa positif.']
    ] },
  osmosis: { nama: 'Osmosis Kentang', warna: '#0f766e', ket: 'Rendam kentang di larutan garam', waktu: 15,
    gbr: '<path d="M28 18v48a8 8 0 0 0 8 8h48a8 8 0 0 0 8-8V18" fill="#99f6e4" fill-opacity=".35" stroke="#fff" stroke-width="3"/><path d="M34 34h52v32a4 4 0 0 1-4 4H38a4 4 0 0 1-4-4z" fill="#67e8f9" opacity=".6"/><rect x="44" y="44" width="32" height="14" rx="3" fill="#fde68a"/><path d="M60 40V27m-5 5 5-5 5 5M80 51h9m-4-4 4 4-4 4M40 51h-9m4-4-4 4 4 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    tujuan: 'Menyelidiki pengaruh kadar garam terhadap massa kentang dan menjelaskannya dengan peristiwa osmosis.',
    alat: ['Potongan kentang, masing-masing 10,0 gram', 'Larutan garam 0% sampai 10%', 'Gelas kimia', 'Neraca digital', 'Stopwatch dan tisu'],
    langkah: ['Pilih kadar larutan garam.', 'Rendam kentang selama 30 menit (dipercepat).', 'Baca massa kentang setelah direndam.', 'Ulangi dengan kadar lain, termasuk air tawar (0%).'],
    aman: 'Minta bantuan guru saat memotong kentang. Keringkan kentang dengan tisu sebelum ditimbang supaya sisa air tidak ikut terukur.',
    target: [4, 'kadar larutan'],
    tabel: d => ({ kepala: ['Kadar garam', 'Massa awal', 'Massa akhir', 'Perubahan'], baris: d.slice().sort((a, b) => a.c - b.c).map(x => [x.c + '%', '10,0 g', pkDes_(x.m) + ' g', pkTanda_((x.m - 10) * 10) + '%']) }),
    grafik: d => pkBatang_(d.slice().sort((a, b) => a.c - b.c).map(x => [x.c + '%', Math.round((x.m - 10) * 100) / 10]), 'Perubahan massa (%) pada tiap kadar garam'),
    soal: [
      ['Mengapa kentang bertambah berat di dalam air tawar?', ['Air masuk ke dalam sel', 'Garam masuk ke dalam sel', 'Sel kentang membelah', 'Kentang membuat makanan'], 'Air berpindah dari larutan encer di luar ke cairan sel yang lebih pekat.'],
      ['Osmosis adalah perpindahan …', ['Air melalui membran semipermeabel', 'Garam melalui dinding sel', 'Udara melalui stomata', 'Zat terlarut dengan bantuan energi'], 'Pada osmosis yang berpindah adalah air, melalui membran semipermeabel dan tanpa memerlukan energi sel.'],
      ['Di larutan garam pekat, kentang menjadi lembek karena …', ['Air keluar dari sel', 'Air masuk ke sel', 'Garam merusak inti sel', 'Suhunya naik'], 'Sel kehilangan air sehingga tekanannya turun. Membran dapat lepas dari dinding sel, yang disebut plasmolisis.'],
      ['Jika massa kentang hampir tidak berubah, artinya larutan itu …', ['Hampir sama pekat dengan cairan sel', 'Jauh lebih pekat daripada cairan sel', 'Tidak mengandung air', 'Beracun bagi kentang'], 'Larutan seperti itu disebut isotonik: air yang masuk seimbang dengan air yang keluar.'],
      ['Contoh pemanfaatan peristiwa ini adalah …', ['Mengawetkan ikan dengan garam', 'Merebus telur', 'Membuat es batu', 'Menjemur pakaian'], 'Garam menarik air keluar dari ikan dan dari sel bakteri, sehingga ikan lebih awet.']
    ] },
  darah: { nama: 'Golongan Darah', warna: '#b91c1c', ket: 'Tetesi serum, amati penggumpalan', waktu: 15,
    gbr: '<rect x="14" y="26" width="92" height="38" rx="6" fill="#fff" opacity=".92"/><circle cx="33" cy="45" r="12" fill="#dc2626"/><circle cx="60" cy="45" r="12" fill="#fecaca"/><circle cx="87" cy="45" r="12" fill="#dc2626"/><g fill="#991b1b"><circle cx="55" cy="41" r="3.4"/><circle cx="64" cy="43" r="4"/><circle cx="58" cy="50" r="3.6"/><circle cx="66" cy="51" r="2.6"/></g><path d="M60 4c5 7 7 9 7 12a7 7 0 0 1-14 0c0-3 2-5 7-12z" fill="#fde68a"/>',
    tujuan: 'Menentukan golongan darah sistem ABO dan Rhesus berdasarkan reaksi penggumpalan (aglutinasi).',
    alat: ['Sampel darah simulasi dari 4 orang', 'Serum anti-A, anti-B, dan anti-D', 'Kartu uji golongan darah', 'Tusuk gigi untuk mengaduk'],
    langkah: ['Teteskan serum anti-A, anti-B, dan anti-D ke tiap lingkaran darah.', 'Aduk, lalu amati bagian mana yang menggumpal.', 'Tentukan golongan darah dan Rhesusnya.', 'Lanjutkan ke sampel berikutnya sampai selesai.'],
    aman: 'Pada praktikum sungguhan, pengambilan darah harus didampingi guru atau petugas kesehatan. Satu lanset hanya untuk satu orang, lalu dibuang ke wadah khusus benda tajam.',
    target: [4, 'sampel'],
    tabel: d => ({ kepala: ['Sampel', 'Anti-A', 'Anti-B', 'Anti-D', 'Golongan'], baris: d.map(x => [x.o].concat([/A/, /B/, /\+/].map(r => r.test(x.g) ? 'Menggumpal' : 'Tidak'), x.g)) }),
    soal: [
      ['Darah menggumpal hanya pada anti-A dan anti-D. Apa golongannya?', ['A+', 'B+', 'AB−', 'O+'], 'Menggumpal pada anti-A berarti ada antigen A. Menggumpal pada anti-D berarti Rhesus positif.'],
      ['Mengapa darah golongan O tidak menggumpal pada anti-A maupun anti-B?', ['Tidak memiliki antigen A dan B', 'Tidak memiliki antibodi', 'Sel darahnya lebih kecil', 'Darahnya lebih encer'], 'Penggumpalan terjadi jika antigen bertemu antibodi yang sesuai. Golongan O tidak memiliki antigen A dan B.'],
      ['Di mana antigen A dan B berada?', ['Permukaan sel darah merah', 'Plasma darah', 'Keping darah', 'Inti sel darah putih'], 'Antigen (aglutinogen) ada di permukaan sel darah merah, sedangkan antibodi (aglutinin) ada di plasma.'],
      ['Antibodi apa yang dimiliki orang bergolongan darah B?', ['Anti-A', 'Anti-B', 'Anti-A dan anti-B', 'Tidak punya'], 'Tubuh tidak membentuk antibodi yang menyerang antigennya sendiri, jadi golongan B memiliki anti-A.'],
      ['Mengapa golongan darah harus diperiksa sebelum transfusi?', ['Darah yang tidak cocok dapat menggumpal', 'Supaya darah tidak dingin', 'Supaya jumlah darah tepat', 'Supaya warna darah sama'], 'Darah yang tidak cocok akan diserang antibodi penerima. Gumpalannya dapat menyumbat pembuluh darah.']
    ] },
  silang: { nama: 'Persilangan Mendel', warna: '#7e22ce', ket: 'Silangkan kacang ercis, hitung turunannya', waktu: 20,
    gbr: '<g fill="#e9d5ff"><circle cx="32" cy="22" r="7"/><circle cx="24" cy="32" r="7"/><circle cx="40" cy="32" r="7"/></g><circle cx="32" cy="29" r="4" fill="#fde047"/><g fill="#a855f7" stroke="#fff" stroke-width="1"><circle cx="88" cy="22" r="7"/><circle cx="80" cy="32" r="7"/><circle cx="96" cy="32" r="7"/></g><circle cx="88" cy="29" r="4" fill="#fde047"/><path d="m55 22 10 10m0-10L55 32M60 40v10m-5-5 5 5 5-5" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M30 64q30-14 60 0-30 16-60 0z" fill="#86efac"/><g fill="#4ade80"><circle cx="47" cy="64" r="5"/><circle cx="60" cy="64" r="6"/><circle cx="73" cy="64" r="5"/></g>',
    tujuan: 'Meramalkan hasil persilangan satu sifat beda dengan papan Punnett, lalu membandingkannya dengan 100 tanaman turunan.',
    alat: ['Tanaman kacang ercis dengan genotipe yang diketahui', 'Papan Punnett', 'Lahan untuk 100 biji'],
    langkah: ['Pilih sifat dan genotipe kedua induk.', 'Ketuk kotak papan Punnett untuk mengisi genotipe turunannya.', 'Periksa, lalu tanam 100 biji.', 'Bandingkan jumlah tiap sifat dengan ramalanmu. Coba minimal 3 persilangan yang berbeda.'],
    aman: 'Hasil 100 biji jarang tepat sama dengan ramalan karena pembuahan terjadi secara acak. Makin banyak turunannya, makin dekat perbandingannya dengan ramalan.',
    target: [3, 'persilangan'],
    tabel: d => ({ kepala: ['Sifat', 'Induk', 'Ramalan', 'Hasil 100 biji'], baris: d.map(x => { const s = PK_SIFAT.find(y => y[0] === x.s); return [s[1], `${x.i[0]} × ${x.i[1]}`, `${x.r}% ${s[3].toLowerCase()}, ${100 - x.r}% ${s[4].toLowerCase()}`, `${x.n} ${s[3].toLowerCase()}, ${100 - x.n} ${s[4].toLowerCase()}`]; }) }),
    soal: [
      ['Pp disilangkan dengan Pp. Berapa perbandingan bunga ungu dan putih?', ['3 : 1', '1 : 1', '1 : 3', '4 : 0'], 'Turunannya 1 PP : 2 Pp : 1 pp. PP dan Pp berbunga ungu, jadi perbandingannya 3 ungu : 1 putih.'],
      ['Sifat yang tertutup oleh sifat lain disebut …', ['Resesif', 'Dominan', 'Intermediet', 'Galur murni'], 'Sifat resesif baru tampak jika kedua gennya resesif, misalnya pp.'],
      ['Tanaman bergenotipe Pp berbunga ungu. Apa sebutan untuk “berbunga ungu”?', ['Fenotipe', 'Genotipe', 'Gamet', 'Kromosom'], 'Fenotipe adalah sifat yang tampak, sedangkan genotipe adalah susunan gennya.'],
      ['PP disilangkan dengan pp. Bagaimana semua turunannya?', ['Pp, berbunga ungu', 'pp, berbunga putih', 'PP, berbunga ungu', 'Separuh ungu dan separuh putih'], 'Setiap turunan menerima satu P dan satu p, sehingga semuanya Pp dan berbunga ungu.'],
      ['Mengapa hasil 100 biji tidak selalu tepat 75 : 25?', ['Pertemuan sel kelamin terjadi secara acak', 'Papan Punnett keliru', 'Gen berubah menjadi gen lain', 'Biji yang ditanam terlalu besar'], 'Papan Punnett menunjukkan peluang. Hasil nyata berada di sekitar ramalan, seperti saat melempar koin.']
    ] }
};
const PK_CAHAYA = { putih: ['Putih', 1, '#fff3b0'], merah: ['Merah', .85, '#ff9a8f'], biru: ['Biru', .9, '#9cc4ff'], hijau: ['Hijau', .22, '#a8eda0'], gelap: ['Dimatikan', 0, '#ffffff'] };
/* bahan: id, nama, warna, zat yang dikandung (sesuai id uji) */
const PK_BAHAN = [['nasi', 'Nasi', '#f7f5ea', 'a'], ['telur', 'Putih telur', '#fbf3cf', 'p'], ['margarin', 'Margarin', '#ffd84d', 'l'], ['pisang', 'Pisang matang', '#f6e3a1', 'ag'], ['tempe', 'Tempe', '#e2cfa4', 'pl'], ['susu', 'Susu', '#ffffff', 'gpl']];
/* uji: id, nama cara, judul kolom, zat, warna negatif, warna positif, arti warna negatif, arti warna positif */
const PK_UJI = [['a', 'Lugol', 'Amilum (lugol)', 'amilum', '#c98a2b', '#1d1b4b', 'cokelat', 'biru kehitaman'], ['g', 'Benedict', 'Gula (benedict)', 'gula pereduksi', '#3b82f6', '#b4431f', 'tetap biru', 'merah bata'],
  ['p', 'Biuret', 'Protein (biuret)', 'protein', '#6aa5e8', '#7c3aed', 'biru', 'ungu'], ['l', 'Kertas buram', 'Lemak (kertas buram)', 'lemak', '#d8c39a', '#fff6d8', 'tetap buram', 'tembus cahaya']];
/* sifat: id, nama, huruf gen, sifat dominan, sifat resesif */
const PK_SIFAT = [['bunga', 'Warna bunga', 'P', 'Ungu', 'Putih'], ['biji', 'Bentuk biji', 'B', 'Bulat', 'Kisut'], ['warna', 'Warna biji', 'K', 'Kuning', 'Hijau'], ['tinggi', 'Tinggi batang', 'T', 'Tinggi', 'Pendek']];

/* ---------- Penyimpanan dan bantuan ---------- */
const pkKunci_ = () => 'lab_' + S.user.id;
const pkKode_ = id => 'pk' + id;
const pkSemua_ = () => load(pkKunci_()) || {};
const pkGuru_ = () => S.user.role === 'guru';
const pkDes_ = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
const pkTanda_ = x => (Math.round(x * 10) / 10 > 0 ? '+' : '') + pkDes_(x).replace('-', '−').replace(/^−0,0$/, '0,0');
const pkKosong_ = () => ({ data: [], jwb: {}, simpul: '', benih: String(Math.random()).slice(2, 10) });
const pkTenang_ = () => !!(TENANG && TENANG.matches);
function pkSimpan_(){
  const L = S.lab, st = pkSemua_();
  if (!pkGuru_()) { L.st.ubah = Date.now() + Math.random(); pkJadwalKirim_(3000); }
  st[L.id] = L.st; store(pkKunci_(), st);
}

/* ---------- Simpanan di server, supaya bisa dilanjutkan di perangkat lain ----------
   Tiap praktikum menyimpan srv (versi server yang terakhir dilihat perangkat ini) dan ubah (penanda ada
   perubahan yang belum terkirim). Tanpa file SQL-nya, pekerjaan tetap hanya di perangkat dan nilainya diambil dari server. */
let prosesSinkron_ = null, jamKirim_ = 0, sedangKirim_ = false;
const pkServer_ = () => !!(S.labSinkron && S.user && S.labSinkron.id === S.user.id && S.labSinkron.ada);
const pkIsi_ = x => ({ data: x.data || [], jwb: x.jwb || {}, simpul: x.simpul || '', benih: x.benih, skor: x.skor, selesai: x.selesai });
const pkBobot_ = x => (x.selesai ? 1e6 : 0) + ((x.data || []).length + Object.keys(x.jwb || {}).length) * 1000 + String(x.simpul || '').trim().length;
/** kerja = { isi, ubah } dari server. Bila keduanya berubah, yang lebih lengkap dipakai. */
function pkGabung_(lokal, kerja){
  if (!kerja || (lokal && lokal.srv >= kerja.ubah)) return lokal;
  const belum = lokal && (lokal.ubah || (!lokal.srv && pkBobot_(lokal)));
  if (belum && pkBobot_(lokal) > pkBobot_(kerja.isi)) return Object.assign({}, lokal, { srv: kerja.ubah, ubah: lokal.ubah || 1 });
  const x = Object.assign(pkKosong_(), kerja.isi, { srv: kerja.ubah });
  const nilai = [lokal && lokal.terbaik, x.selesai ? x.skor : null].filter(n => n != null);
  if (nilai.length) x.terbaik = Math.max(...nilai);
  if (lokal && lokal.belumKirim) x.belumKirim = true;
  return x;
}
/** Praktikum yang sedang terbuka ikut memakai hasil penggabungan. */
function pkPakai_(id, x){
  const L = S.lab; if (!L || L.id !== id || !x) return;
  const beda = JSON.stringify(pkIsi_(L.st)) !== JSON.stringify(pkIsi_(x));
  L.st = Object.assign(pkKosong_(), x);
  if (beda) { L.u = null; L.tahap = pkTahapAwal_(L.st); renderLab_(); toast('Pekerjaanmu dari perangkat lain dimuat'); }
}
function pkSinkron_(){
  if (pkGuru_()) return Promise.resolve();
  if (prosesSinkron_) return prosesSinkron_;
  const saya = S.user.id;
  if (S.labSinkron && S.labSinkron.id === saya && Date.now() - S.labSinkron.w < 60000) return Promise.resolve();
  return prosesSinkron_ = call('dataLab', S.user.token).then(d => {
    if (!S.user || S.user.id !== saya) return;
    S.labSinkron = { id: saya, w: Date.now(), ada: !!d.kerja };
    const st = pkSemua_();
    Object.keys(PK_LAB).forEach(id => {
      let x = pkGabung_(st[id], d.kerja && d.kerja[id]);
      const nilai = d.skor[id];
      if (nilai != null && !(x && x.terbaik >= nilai)) x = Object.assign(x || pkKosong_(), { terbaik: nilai });
      if (!x) return;
      if (x.terbaik != null && !(nilai >= x.terbaik)) x.belumKirim = true;
      if (d.kerja && !d.kerja[id] && !x.ubah && pkBobot_(x)) x.ubah = 1; // dikerjakan sebelum ada simpanan di server
      st[id] = x;
    });
    store(pkKunci_(), st);
    if (S.lab) pkPakai_(S.lab.id, st[S.lab.id]);
    pkSusulkan_(st); pkKirim_();
  }).finally(() => { prosesSinkron_ = null; });
}
function pkJadwalKirim_(ms){ clearTimeout(jamKirim_); jamKirim_ = setTimeout(pkKirim_, ms); }
async function pkKirim_(){
  clearTimeout(jamKirim_);
  if (!S.user || pkGuru_() || !pkServer_()) return;
  if (sedangKirim_) return pkJadwalKirim_(1500);
  sedangKirim_ = true;
  const saya = S.user.id;
  try {
    for (const id of Object.keys(PK_LAB)) {
      const x = pkSemua_()[id]; if (!x || !x.ubah) continue;
      let r;
      try { r = await call('simpanLab', S.user.token, id, pkIsi_(x), x.srv || 0); }
      catch (e) { if (e.luring || !S.user) return; continue; } // penandanya tetap ada, dicoba lagi nanti
      if (!S.user || S.user.id !== saya) return;
      const st = pkSemua_(), y = st[id]; if (!y) continue;
      if (r.beda) { st[id] = pkGabung_(y, r); if (st[id].ubah) pkJadwalKirim_(1500); }
      else { y.srv = r.ubah; if (y.ubah === x.ubah) delete y.ubah; }
      store(pkKunci_(), st); pkPakai_(id, st[id]);
    }
  } finally { sedangKirim_ = false; }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pkKirim_(); });
window.addEventListener('online', () => { if (S.user && S.tab === 'lab') pkSinkron_().then(pkKirim_, () => {}); });
const pkJumlah_ = L => Math.min(L.E.target[0], L.st.data.length);
const pkCukup_ = L => L.st.data.length >= L.E.target[0];
/** Menggambar tiap bingkai selama layar percobaan ini masih terbuka. */
function pkPutar_(fn){
  const L = S.lab, tanda = L.putar = {};
  let lalu = 0;
  const f = w => {
    if (S.lab !== L || L.putar !== tanda || L.tahap !== 2 || S.tab !== 'lab' || !$('#pkAlat')) return;
    const dt = Math.min(.05, lalu ? (w - lalu) / 1000 : 0); lalu = w;
    if (fn(dt) !== false) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
function pkCatat_(baris, pesan){
  const L = S.lab, sudah = pkCukup_(L);
  L.st.data.push(baris); pkSimpan_(); pkTampilData_();
  toast(!sudah && pkCukup_(L) ? 'Data sudah cukup. Laporan bisa dikerjakan.' : pesan || 'Data dicatat');
}
function pkTabel_(E, data){
  const t = E.tabel(data);
  return `<div class="pk-tabel"><table><thead><tr>${t.kepala.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${t.baris.map(b => `<tr>${b.map(s => `<td>${esc(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
/** Grafik batang satu deret; nilai negatif turun dari garis nol. */
function pkBatang_(isi, judul){
  if (isi.length < 2) return '';
  const W = 340, atas = 14, bawah = 150, maks = Math.max(0, ...isi.map(x => x[1])), min = Math.min(0, ...isi.map(x => x[1])), skala = (bawah - atas - (min < 0 ? 14 : 0)) / ((maks - min) || 1);
  const nol = atas + maks * skala, lebar = W / isi.length, b = Math.min(34, lebar - 6);
  return `<h3 style="margin:16px 0 0">${judul}</h3><svg class="pk-grafik" viewBox="0 0 ${W} 172" role="img" aria-label="${esc(judul + ': ' + isi.map(x => x[0] + ' = ' + String(x[1]).replace('.', ',')).join('; '))}">
    ${isi.map((x, i) => { const t = Math.max(1, Math.abs(x[1]) * skala), X = lebar * (i + .5), naik = x[1] >= 0;
      return `<rect class="dt" x="${X - b / 2}" y="${naik ? nol - t : nol}" width="${b}" height="${t}" rx="${Math.min(4, t / 2)}"/><text x="${X}" y="${naik ? nol - t - 3 : nol + t + 11}" text-anchor="middle">${isi.length > 10 && i % 2 ? '' : String(x[1]).replace('.', ',').replace('-', '−')}</text><text x="${X}" y="169" text-anchor="middle">${esc(x[0])}</text>`; }).join('')}
    <path class="nol" d="M0 ${nol}H${W}"/></svg>`;
}
const pkChip_ = (aksi, list, kini) => `<div class="pk-pilih">${list.map(([v, t, mati]) => `<button class="chip ${String(v) === String(kini) ? 'on' : ''}" aria-pressed="${String(v) === String(kini)}" ${mati ? 'disabled' : ''} onclick="act.${aksi}('${v}')">${t}</button>`).join('')}</div>`;
const pkGeser_ = (id, label, min, maks, langkah, nilai, satuan) => `<div class="pk-geser"><label for="${id}">${label}</label><output id="${id}O">${nilai}${satuan}</output>
  <input type="range" id="${id}" min="${min}" max="${maks}" step="${langkah}" value="${nilai}" oninput="act.pkAtur('${id}',+this.value,'${satuan}')"></div>`;

/* ---------- Halaman daftar praktikum ---------- */
const PK_TOPIK = [['Sel dan metabolisme', ['mikroskop', 'osmosis', 'enzim', 'respirasi', 'mitosis']], ['Tumbuhan', ['fotosint', 'potometer', 'tumbuh']], ['Tubuh manusia', ['makanan', 'darah', 'nadi', 'urine']],
  ['Genetika, evolusi, dan bioteknologi', ['silang', 'dihibrid', 'protein', 'gel', 'seleksi']], ['Keanekaragaman dan lingkungan', ['kunci', 'gram', 'kuadrat']]];
/** Praktikum yang dibuka guru untuk siswa ini. Guru sendiri selalu melihat semuanya. */
const pkAda_ = id => { const t = labTampil_(); return !t || t.includes(id); };
const pkDaftar_ = st => PK_TOPIK.map(([judul, semua]) => [judul, semua.filter(pkAda_)]).filter(t => t[1].length).map(([judul, ids]) => `<h2 class="sec-title">${judul}</h2><div class="grid-game">${ids.map(i => pkPetak_(st, i)).join('')}</div>`).join('');
const pkPetak_ = (st, id) => {
  const E = PK_LAB[id], x = st[id] || {};
  return `<button class="petak" onclick="act.pkBuka('${id}')"><span class="g-gambar" style="background:${E.warna}"><svg viewBox="0 0 120 80" aria-hidden="true">${E.gbr}</svg></span>
    <span class="g-isi"><b>${E.nama}</b><small>${E.ket}</small><small>${x.terbaik != null ? `<span class="pk-sudah">✓ Selesai, nilai ${x.terbaik}</span>` : (x.data || []).length ? 'Sedang dikerjakan' : 'Sekitar ' + E.waktu + ' menit'}</small></span></button>`;
};
async function tampilLab_(){
  S.lab = null;
  if (pkGuru_()) return gLab();
  pkGambarDaftar_();
  await Promise.all([ambilLab_(true), pkSinkron_().catch(() => {})]); // tanpa sinyal, yang ada di perangkat tetap bisa dikerjakan
  if (S.user && S.tab === 'lab' && !S.lab) pkGambarDaftar_();
}
function pkGambarDaftar_(){
  const st = pkSemua_(), ids = Object.keys(PK_LAB).filter(pkAda_);
  if (!ids.length) { main.innerHTML = '<div class="card"><h2>Belum ada praktikum</h2><p class="muted" style="margin:0">Gurumu belum membuka Lab Virtual untuk kelasmu. Pekerjaan yang pernah kamu simpan tidak hilang.</p></div>'; return; }
  const n = ids.filter(i => st[i] && st[i].terbaik != null).length;
  main.innerHTML = `<div class="card"><div class="item-head"><h2>Pilih praktikum</h2><b style="white-space:nowrap">${n}/${ids.length} selesai</b></div>
      <p class="small muted" style="margin:0">Lakukan percobaan, catat datanya, jawab pertanyaan, lalu tulis kesimpulan. Laporannya bisa diunduh dalam bentuk Word untuk dikumpulkan. ${pkServer_() ? 'Pekerjaanmu tersimpan di akunmu dan bisa dilanjutkan di perangkat lain.' : 'Pekerjaanmu tersimpan di perangkat ini.'}</p></div>
    ${pkDaftar_(st)}`;
}
/** Nilai yang belum sampai ke server, misalnya karena sinyal hilang, dikirim lagi. */
function pkSusulkan_(st){
  Object.keys(PK_LAB).forEach(id => {
    const x = st[id];
    if (!x || x.terbaik == null || !x.belumKirim) return;
    API_LAB_(id, x.terbaik);
  });
}
function API_LAB_(id, skor){
  call('kirimSkor', S.user.token, pkKode_(id), skor).then(() => {
    const st = pkSemua_(); if (!st[id]) return;
    delete st[id].belumKirim; store(pkKunci_(), st);
    if (S.lab && S.lab.id === id) delete S.lab.st.belumKirim;
  }).catch(() => {});
}
async function gLab(idK){
  await pastikanGuru();
  if (idK) S.labKelas = idK;
  const tab = `<div class="seg">${[['', 'Praktikum'], ['atur', 'Atur kelas'], ['hasil', 'Hasil siswa']].map(t => `<button class="${(S.tabLab || '') === t[0] ? 'on' : ''}" onclick="S.tabLab='${t[0]}';gLab()">${t[1]}</button>`).join('')}</div>`;
  if (S.tabLab === 'atur') return gAturLab_(tab);
  pkMuatAtur_();
  if (S.tabLab !== 'hasil') {
    if (S.tab === 'lab' && !S.lab) main.innerHTML = `${tab}<div class="card"><p class="small muted" style="margin:0">Buka praktikum untuk diperagakan di kelas. Kunci jawaban hanya terlihat di akun guru. Di dalamnya ada tombol untuk menjadikannya tugas laporan.</p></div>${pkDaftar_({})}`;
    return;
  }
  const id = pilihKelas('labKelas');
  let d = null;
  if (id) try { d = await call('dataGame', S.user.token, id); } catch (e) { if (!S.user) throw e; }
  if (S.tab !== 'lab' || S.lab || id !== S.labKelas || S.tabLab !== 'hasil') return;
  const nilai = (s, i) => s.skor[pkKode_(i)], semua = Object.keys(PK_LAB), ikut = d ? d.siswa.filter(s => semua.some(i => nilai(s, i))) : [], belum = d ? d.siswa.filter(s => !ikut.includes(s)) : [], isi = semua.filter(i => ikut.some(s => nilai(s, i))),
    buka = (S.labAtur || {})[(S.g.kelas.find(k => k.id === id) || {}).induk || id], ids = semua.filter(i => !buka || buka.includes(i) || isi.includes(i));
  main.innerHTML = `${tab}${id ? chipsKelas(id, 'gLab') : ''}
    <div class="card">${!id ? '<p class="muted" style="margin:0">Belum ada kelas.</p>' : !d ? '<p class="muted" style="margin:0">Hasil siswa belum bisa dimuat. Praktikum tetap bisa dibuka.</p>' : `
      <p class="small muted">${ikut.length} dari ${d.siswa.length} siswa sudah menyelesaikan praktikum. Angkanya adalah nilai terbaik dari pertanyaan, 0 sampai 100.</p>
      ${ikut.length ? `<div class="tbl-wrap" style="margin:0"><table><thead><tr><th class="nama">Nama</th><th>Selesai</th>${isi.map(i => `<th style="white-space:normal;min-width:92px">${PK_LAB[i].nama}</th>`).join('')}</tr></thead><tbody>${ikut.map(s => `<tr><td class="nama">${esc(s.nama)}</td><td>${isi.filter(i => nilai(s, i)).length}/${ids.length}</td>${isi.map(i => `<td>${nilai(s, i) ? nilai(s, i).terbaik : '–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${belum.length ? `<p class="small" style="margin:12px 0 0"><b>Belum menyelesaikan praktikum:</b> ${belum.map(s => esc(s.nama)).join(', ')}</p>` : ''}
      <p class="small muted" style="margin:10px 0 0">Nilai dihitung di HP siswa dan tidak masuk ke nilai rapor. Untuk menilai kesimpulannya, minta siswa mengumpulkan laporan Word lewat tugas.</p>`}</div>`;
}

/* ---------- Guru: praktikum mana yang tampil di kelas mana ---------- */
/** S.labAtur: {idKelas: null (semua) atau daftar praktikum}. Tetap null bila database belum mengenalnya. */
const pkMuatAtur_ = () => call('dataLabKelas', S.user.token).then(d => { S.labAtur = d.kelas; }).catch(() => {});
const pkRingkasAtur_ = l => !l ? 'Semua praktikum tampil' : !l.length ? 'Tidak ditampilkan' : l.length + ' dari ' + Object.keys(PK_LAB).length + ' praktikum tampil';
async function gAturLab_(tab){
  let gagal = '';
  try { S.labAtur = (await call('dataLabKelas', S.user.token)).kelas; }
  catch (e) { if (!S.user) throw e; gagal = tanpaFungsi_(e) ? 'Pengaturan ini perlu pembaruan database. Jalankan file atur-lab.sql di Supabase, lalu buka lagi halaman ini. Sementara itu, semua praktikum tampil di semua kelas.' : e.message; }
  if (S.tab !== 'lab' || S.lab || S.tabLab !== 'atur') return;
  const kelas = kelasUtama_();
  main.innerHTML = `${tab}<div class="card"><h2>Atur per kelas</h2><p class="small muted" style="margin:0">Pilih kelas, lalu tentukan praktikum yang boleh dilihat siswanya. Kelas yang belum diatur menampilkan semua praktikum.</p></div>
    ${gagal ? `<div class="card"><p style="margin:0">${esc(gagal)}</p></div>` : !kelas.length ? '<div class="card"><p class="muted" style="margin:0">Belum ada kelas.</p></div>'
      : kelas.map(k => { const l = S.labAtur[k.id]; return `<button class="card pk-kelas" onclick="act.pkAturKelas('${k.id}')"><span class="grow"><b>${esc(k.nama)}</b><span class="small muted">${pkRingkasAtur_(l)}</span>
        ${l && l.length ? `<span class="small">${l.filter(i => PK_LAB[i]).map(i => PK_LAB[i].nama).join(', ')}</span>` : ''}</span><span class="pk-ubah">Atur</span></button>`; }).join('')}`;
}
function pkFormAtur_(id){
  const kelas = kelasUtama_(), k = kelas.find(x => x.id === id), l = S.labAtur[id], aktif = !l || l.length > 0, lain = kelas.filter(x => x.id !== id);
  const cek = (nilai, ya, teks) => `<label class="${ya ? 'on' : ''}"><input type="checkbox" value="${nilai}" ${ya ? 'checked' : ''} onchange="this.parentNode.classList.toggle('on', this.checked);act.pkHitungAtur()">${teks}</label>`;
  setCrumb('Lab Virtual / ' + k.nama);
  main.innerHTML = `<div data-jaga="semua" id="laForm">
    <div class="card"><label class="pk-saklar"><input type="checkbox" id="laAktif" ${aktif ? 'checked' : ''} onchange="act.pkHitungAtur()"><span><b>Tampilkan Lab Virtual di kelas ini</b><span class="small muted">Jika dimatikan, menu Lab Virtual hilang dari akun siswa ${esc(k.nama)}.</span></span></label></div>
    <div id="laPilih"><div class="card"><div class="item-head"><h2>Praktikum yang tampil</h2><b id="laJumlah" style="white-space:nowrap"></b></div>
      ${PK_TOPIK.map(([judul, ids], n) => `<div class="pk-topik"><div class="item-head"><b>${judul}</b><button class="btn sec sm" data-topik="${n}" onclick="act.pkTopik(${n})"></button></div>
        <div class="pilih-kelas" data-isi="${n}">${ids.map(i => cek(i, !l || !l.length || l.includes(i), PK_LAB[i].nama)).join('')}</div></div>`).join('')}</div></div>
    ${lain.length ? `<div class="card"><h2>Samakan di kelas lain</h2><p class="small muted">Pilih kelas lain yang ikut memakai pengaturan ini.</p><div class="pilih-kelas" id="laLain">${lain.map(x => cek(x.id, false, esc(x.nama))).join('')}</div></div>` : ''}
    <button class="btn full" style="min-height:52px" onclick="act.pkSimpanAtur(this)">Simpan</button></div>`;
  S.labForm = id; act.pkHitungAtur(); window.scrollTo(0, 0);
}
/** Keterangan di halaman praktikum guru: kelas mana yang bisa melihatnya. */
function pkTampilDi_(id){
  if (!S.labAtur || !S.g) return '';
  const kelas = kelasUtama_(), ada = kelas.filter(k => { const l = S.labAtur[k.id]; return !l || l.includes(id); });
  return !kelas.length ? '' : `<p class="small muted" style="text-align:center;margin:12px 0 0">${!ada.length ? 'Praktikum ini belum tampil di kelas mana pun.' : 'Tampil di ' + (ada.length === kelas.length ? 'semua kelas' : ada.map(k => esc(k.nama)).join(', ')) + '.'}</p>`;
}

/* ---------- Kerangka satu praktikum ---------- */
function renderLab_(){
  const L = S.lab, E = L.E;
  L.putar = null;
  main.innerHTML = `<div class="pk"><div class="g-kepala" style="background:${E.warna}"><button aria-label="Kembali ke daftar praktikum" onclick="go('lab')">✕</button>
      <div class="grow"><b>${E.nama}</b><div class="small" id="pkKet"></div></div></div>
    <div class="s-tab" role="tablist">${['Persiapan', 'Percobaan', 'Laporan'].map((t, i) => `<button role="tab" aria-selected="${L.tahap === i + 1}" class="${L.tahap === i + 1 ? 'on' : ''}" onclick="act.pkTahap(${i + 1})">${t}</button>`).join('')}</div>
    <div id="pkIsi"></div></div>`;
  [pkSiap_, pkCoba_, pkLapor_][L.tahap - 1](L, E);
}
function pkSiap_(L, E){
  $('#pkKet').textContent = `Sekitar ${E.waktu} menit`;
  const daftar = (l, tag) => `<${tag} class="pk-daftar">${l.map(x => `<li>${x}</li>`).join('')}</${tag}>`;
  $('#pkIsi').innerHTML = `<div class="card"><h2>Tujuan</h2><p style="margin:0">${E.tujuan}</p></div>
    <div class="card"><h2>Alat dan bahan</h2>${daftar(E.alat, 'ul')}</div>
    <div class="card"><h2>Langkah kerja</h2>${daftar(E.langkah, 'ol')}</div>
    <div class="card"><h2>Di lab sungguhan</h2><p style="margin:0">${E.aman}</p></div>
    <button class="btn full" style="min-height:52px" onclick="act.pkTahap(2)">${L.st.data.length ? 'Lanjutkan percobaan' : 'Mulai percobaan'}</button>
    ${pkGuru_() ? '<button class="btn sec full" style="min-height:48px;margin-top:10px" onclick="act.pkTugas()">Jadikan tugas laporan</button>' + pkTampilDi_(L.id) : ''}`;
}
function pkCoba_(L, E){
  $('#pkIsi').innerHTML = '<div id="pkAlat"></div><div id="pkData"></div>';
  L.u = L.u || {};
  PK_COBA[L.id](L, $('#pkAlat'));
  pkTampilData_();
}
function pkTampilData_(){
  const L = S.lab, el = $('#pkData'); if (!el) return;
  $('#pkKet').textContent = `${pkJumlah_(L)} dari ${L.E.target[0]} ${L.E.target[1]}`;
  el.innerHTML = `<div class="card"><div class="item-head"><h2>Data percobaan</h2>${L.st.data.length ? '<button class="btn sec sm" onclick="act.pkUlang()">Ulang dari awal</button>' : ''}</div>
    ${L.st.data.length ? pkTabel_(L.E, L.st.data) + (L.E.grafik ? L.E.grafik(L.st.data) : '') : '<p class="muted small" style="margin:0">Hasil percobaanmu akan tercatat di sini.</p>'}</div>
    ${pkCukup_(L) ? '<button class="btn full" style="min-height:52px" onclick="act.pkTahap(3)">Lanjut ke laporan</button>' : ''}`;
}
function pkLapor_(L, E){
  const st = L.st, guru = pkGuru_();
  $('#pkKet').textContent = guru ? 'Pratinjau dengan kunci jawaban' : 'Pertanyaan dan kesimpulan';
  if (!guru && !pkCukup_(L)) {
    $('#pkIsi').innerHTML = `<div class="card"><h2>Datanya belum cukup</h2><p>Baru ada ${st.data.length} dari ${E.target[0]} ${E.target[1]}. Lengkapi dulu, lalu kembali ke sini.</p><button class="btn" onclick="act.pkTahap(2)">Ke percobaan</button></div>`;
    return;
  }
  const semua = E.soal.every((q, i) => st.jwb[i] != null);
  $('#pkIsi').innerHTML = `${st.data.length ? `<div class="card"><h2>Hasil percobaan</h2>${pkTabel_(E, st.data)}${E.grafik ? E.grafik(st.data) : ''}</div>` : ''}
    <div class="card"><h2>Pertanyaan</h2>${E.soal.map((q, i) => {
      const kunci = q[1][0], jawab = guru ? kunci : st.jwb[i];
      return `<div class="pk-soal"><b>${i + 1}. ${q[0]}</b>${acakUrutan(q[1], st.benih + i).map(o =>
        `<button class="${jawab == null ? '' : o === kunci ? 'ok' : o === jawab ? 'no' : ''}" ${jawab == null ? '' : 'disabled'} onclick="act.pkJawab(${i},${q[1].indexOf(o)})">${jawab == null ? '' : o === kunci ? '✓ ' : o === jawab ? '✕ ' : ''}${o}</button>`).join('')}
        ${jawab == null ? '' : `<div class="pk-tanda ${jawab === kunci ? 'ok' : 'no'}">${q[2]}</div>`}</div>`;
    }).join('')}</div>
    ${guru ? '' : `<div class="card"><h2>Kesimpulan</h2><label for="pkSimpul" style="margin-top:0">Tulis dengan kata-katamu sendiri, berdasarkan data di atas</label>
      <textarea id="pkSimpul" rows="5" maxlength="1500" oninput="act.pkTulis(this.value)">${esc(st.simpul)}</textarea></div>`}
    ${st.selesai ? pkHasil_(L) : guru ? '' : `<button class="btn full" style="min-height:52px" onclick="act.pkSelesai()">Selesai</button>${semua ? '' : '<p class="small muted" style="text-align:center;margin:10px 0 0">Jawab semua pertanyaan dan tulis kesimpulan dulu.</p>'}`}`;
}
const pkHasil_ = L => `<div class="card" id="pkHasil" style="text-align:center"><h2>Praktikum selesai</h2><div style="font:800 56px/1.1 var(--judul)">${L.st.skor}</div>
  <p>${L.st.skor / 20} dari 5 pertanyaan benar${L.st.terbaik > L.st.skor ? `. Nilai terbaikmu ${L.st.terbaik}` : ''}</p>
  <button class="btn full" style="min-height:50px" onclick="act.pkWord()">Unduh laporan (Word)</button>
  <button class="btn sec full" style="min-height:48px;margin-top:10px" onclick="act.pkUlang()">Ulangi praktikum</button></div>`;
function pkDokumen_(L){
  const E = L.E, st = L.st, t = E.tabel(st.data), H = s => pWord_(s, { tebal: true, ukuran: 24, sesudah: 60, lengket: true });
  const nomor = l => l.map((x, i) => pWord_(x, { nomor: (i + 1) + '.', sesudah: 40 })).join('');
  const lebar = t.kepala.map(() => Math.floor(9600 / t.kepala.length));
  return dokumenWord_([{ isi: pWord_('LAPORAN PRAKTIKUM VIRTUAL', { tebal: true, ukuran: 28, rata: 'center' }) + pWord_(E.nama.toUpperCase(), { tebal: true, ukuran: 26, rata: 'center', sesudah: 200 }) +
    tabelWord_([2000, 7600], [['Nama', S.user.nama], ['Kelas', S.user.kelas || '-'], ['Tanggal', tglHari(st.selesai)]].map(([a, b]) => [pWord_(a), pWord_(': ' + b)])) + pWord_('') +
    H('A. Tujuan') + pWord_(E.tujuan, { sesudah: 160 }) + H('B. Alat dan bahan') + nomor(E.alat) + pWord_('') + H('C. Langkah kerja') + nomor(E.langkah) + pWord_('') +
    H('D. Hasil percobaan') + tabelWord_(lebar, [t.kepala.map(k => pWord_(k, { tebal: true, rata: 'center' }))].concat(t.baris.map(b => b.map(s => pWord_(s)))), true) + pWord_('') +
    H('E. Pertanyaan') + E.soal.map((q, i) => pWord_(q[0], { nomor: (i + 1) + '.', lengket: true }) + pWord_('Jawaban: ' + st.jwb[i], { kiri: 480, sesudah: 80 })).join('') + pWord_('') +
    H('F. Kesimpulan') + pWord_(st.simpul) }]);
}

/* ---------- Percobaan ---------- */
const PK_COBA = {};

/* Mikroskop: satuan dunia gambar = milimeter. Lebar bidang pandang = 18 / objektif. */
const PK_PREPARAT = {
  bawang: { nama: 'Bawang merah', fokus: 46, bagian: ['Dinding sel', 'Inti sel'], lain: ['Kloroplas', 'Silia'], ket: 'Sel tersusun rapat seperti batu bata. Dinding selnya tebal dan intinya terdesak ke tepi oleh vakuola yang besar.' },
  pipi: { nama: 'Epitel pipi', fokus: 58, bagian: ['Membran sel', 'Inti sel'], lain: ['Dinding sel', 'Kloroplas'], ket: 'Sel pipih dan bentuknya tidak teratur karena tidak memiliki dinding sel. Warna birunya berasal dari metilen biru.' },
  hydrilla: { nama: 'Daun Hydrilla', fokus: 63, bagian: ['Dinding sel', 'Kloroplas'], lain: ['Silia', 'Vakuola kontraktil'], ket: 'Butiran hijau adalah kloroplas. Butiran itu bergerak mengikuti aliran sitoplasma.' },
  kolam: { nama: 'Air kolam', fokus: 39, bagian: ['Silia', 'Vakuola kontraktil'], lain: ['Dinding sel', 'Kloroplas'], ket: 'Paramecium berbentuk seperti sandal. Vakuola kontraktilnya berdenyut untuk membuang kelebihan air.' }
};
const pkAcak_ = (a, b, c) => { let h = Math.imul(a + 7919, 374761393) ^ Math.imul(b + 104729, 668265263) ^ Math.imul((c || 0) + 31, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
PK_COBA.mikroskop = (L, el) => {
  const u = L.u;
  if (!u.p) Object.assign(u, { p: 'bawang', o: 4, f: 12, c: 25, x: 0, y: 0, t: 0, m: Array.from({ length: 12 }, (_, i) => ({ x: (pkAcak_(i, 1) - .5) * 2.4, y: (pkAcak_(i, 2) - .5) * 2.4, a: pkAcak_(i, 3) * 6.28 })) });
  const P = PK_PREPARAT[u.p];
  el.innerHTML = `<div class="pk-meja pk-lensa"><canvas id="pkLayar" width="640" height="640" role="img" aria-label="Bidang pandang mikroskop"></canvas><span class="pk-info" id="pkBesar"></span></div>
    <div class="card"><label style="margin-top:0">Lensa objektif</label>${pkChip_('pkObjektif', [[4, '4×'], [10, '10×'], [40, '40×']], u.o)}
      <div class="pk-geser halus"><label for="pkF">Fokus (tombol − dan + untuk fokus halus)</label><output></output>
        <button class="btn sec" aria-label="Fokus halus mundur" onclick="act.pkHalus(-1)">−</button><input type="range" id="pkF" min="0" max="100" step="1" value="${u.f}" oninput="act.pkAtur('pkF',+this.value)"><button class="btn sec" aria-label="Fokus halus maju" onclick="act.pkHalus(1)">+</button></div>
      <div class="pk-geser"><label for="pkC">Cahaya</label><output></output><input type="range" id="pkC" min="0" max="100" value="${u.c}" oninput="act.pkAtur('pkC',+this.value)"></div>
      <div id="pkCek"></div>
      <label>Preparat</label>${pkChip_('pkPreparat', Object.keys(PK_PREPARAT).map(k => [k, (L.st.data.some(d => d.p === PK_PREPARAT[k].nama) ? '✓ ' : '') + PK_PREPARAT[k].nama]), u.p)}</div>`;
  const c = $('#pkLayar');
  let jari = null;
  c.onpointerdown = e => { jari = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => {
    if (!jari) return;
    const mm = 18 / u.o / c.getBoundingClientRect().width, batas = v => Math.max(-1.6, Math.min(1.6, v));
    u.x = batas(u.x - (e.clientX - jari[0]) * mm); u.y = batas(u.y - (e.clientY - jari[1]) * mm); jari = [e.clientX, e.clientY]; u.kotor = true;
  };
  c.onpointerup = c.onpointercancel = () => { jari = null; pkCekLensa_(); };
  u.kotor = true; pkCekLensa_();
  let tunggu = 0;
  pkPutar_(dt => {
    const gerak = !pkTenang_() && (u.p === 'kolam' || (u.p === 'hydrilla' && u.o === 40));
    if (gerak) {
      u.t += dt; tunggu += dt;
      if (u.p === 'kolam') u.m.forEach((m, i) => { m.a += Math.sin(u.t * .7 + i * 2) * dt * .5; m.x += Math.cos(m.a) * .03 * dt; m.y += Math.sin(m.a) * .03 * dt; if (Math.hypot(m.x, m.y) > 1.7) m.a = Math.atan2(-m.y, -m.x); });
      if (tunggu > .04) { tunggu = 0; u.kotor = true; }
    }
    if (u.kotor) { u.kotor = false; pkGambarLensa_(c, u); }
  });
};
/** Kabur (piksel) dan terang dari posisi fokus dan cahaya sekarang. */
function pkOptik_(u){
  const beda = Math.abs(u.f - PK_PREPARAT[u.p].fokus - { 4: 0, 10: 4, 40: -3 }[u.o]);
  return { kabur: Math.max(0, beda - 1.5) * { 4: .14, 10: .3, 40: .6 }[u.o], terang: u.c * { 4: 1.25, 10: 1, 40: .85 }[u.o] };
}
function pkAdaObjek_(u){
  const r = 9 / u.o;
  if (u.p === 'kolam') return u.m.some(m => Math.hypot(m.x - u.x, m.y - u.y) < r * .75);
  if (u.p === 'pipi') return pkSelPipi_(u.x, u.y, r * .75).length > 0;
  return true;
}
function pkCekLensa_(){
  const L = S.lab, u = L.u, el = $('#pkCek'); if (!el) return;
  const c = $('#pkLayar'), O = pkOptik_(u), P = PK_PREPARAT[u.p];
  c.style.filter = `blur(${O.kabur.toFixed(1)}px) brightness(${(O.terang < 60 ? .2 + O.terang / 74 : 1.01 + (O.terang - 60) / 70).toFixed(2)})`;
  $('#pkBesar').textContent = `10 × ${u.o} = ${u.o * 10}×`;
  const pesan = O.terang < 32 ? 'Terlalu gelap. Tambah cahayanya.' : O.terang > 92 ? 'Terlalu silau. Kurangi cahayanya.' : O.kabur > 5 ? 'Bayangan masih kabur. Geser fokus pelan-pelan.' : O.kabur > .7 ? 'Hampir tajam. Pakai fokus halus.'
    : u.o < 40 ? `Tajam! Sekarang pindah ke objektif ${u.o === 4 ? '10×' : '40×'}.` : '';
  const tampil = pesan || (L.st.data.some(d => d.p === P.nama) ? 'catat' : 'siap');
  if (u.cek === tampil && el.innerHTML) return;
  u.cek = tampil;
  el.innerHTML = pesan ? `<div class="pk-tanda ${pesan.startsWith('Tajam') ? 'ok' : ''}">${pesan}</div>`
    : tampil === 'catat' ? `<div class="pk-tanda ok"><b>${P.nama} sudah dicatat.</b> ${P.ket}</div>`
    : `<div class="pk-tanda ok">Bayangan sudah tajam. Seret gambar untuk menggeser preparat. Pilih dua bagian yang kamu lihat, lalu catat.</div>
      <div class="pk-pilih">${acakUrutan(P.bagian.concat(P.lain), P.nama).map(b => `<button class="chip" aria-pressed="false" data-b="${b}" onclick="act.pkBagian(this)">${b}</button>`).join('')}</div>
      <button class="btn full" onclick="act.pkCatatSel()">Catat pengamatan</button>`;
}
function pkSelPipi_(x, y, r){
  const p = .1, hasil = [];
  for (let i = Math.floor((x - r) / p) - 1; i <= (x + r) / p + 1; i++) for (let j = Math.floor((y - r) / p) - 1; j <= (y + r) / p + 1; j++) {
    if (pkAcak_(i, j) > .5) continue;
    const s = { i, j, x: (i + pkAcak_(i, j, 1) * .5) * p, y: (j + pkAcak_(i, j, 2) * .5) * p };
    if (Math.hypot(s.x - x, s.y - y) < r + .03) hasil.push(s);
  }
  return hasil;
}
function pkGambarLensa_(c, u){
  const g = c.getContext('2d'), D = 18 / u.o, k = 640 / D, r = D / 2, x0 = u.x - r, y0 = u.y - r, dekat = u.o === 40, sedang = u.o >= 10;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = { bawang: '#f6eaf1', pipi: '#eef4f8', hydrilla: '#dff0c4', kolam: '#e6f1ea' }[u.p]; g.fillRect(0, 0, 640, 640);
  g.setTransform(k, 0, 0, k, -x0 * k, -y0 * k);
  g.lineCap = 'round';
  if (u.p === 'bawang' || u.p === 'hydrilla') {
    const B = u.p === 'bawang', w = B ? .24 : .1, h = B ? .07 : .034;
    const dinding = (b, i) => (i + (b & 1) * .5 + (pkAcak_(b, i) - .5) * .35) * w;
    for (let b = Math.floor(y0 / h) - 1; b * h < y0 + D; b++) for (let i = Math.floor(x0 / w) - 2; i * w < x0 + D + w; i++) {
      const a = dinding(b, i), z = dinding(b, i + 1), y = b * h, m = h * .12, ma = (pkAcak_(b, i, 9) - .5) * h * .7, mz = (pkAcak_(b, i + 1, 9) - .5) * h * .7;
      g.beginPath(); g.moveTo(a - ma, y); g.lineTo(z - mz, y); g.lineTo(z + mz, y + h); g.lineTo(a + ma, y + h); g.closePath();
      g.fillStyle = B ? `rgba(190,90,150,${.1 + pkAcak_(b, i, 3) * .22})` : `rgba(120,180,60,${.18 + pkAcak_(b, i, 3) * .18})`; g.fill();
      g.strokeStyle = B ? '#8d4a78' : '#4c7a2a'; g.lineWidth = Math.max(B ? .0045 : .0028, 1.1 / k); g.stroke();
      if (B && sedang) {
        const nx = a + (z - a) * (.2 + pkAcak_(b, i, 4) * .6), ny = y + (pkAcak_(b, i, 5) > .5 ? .24 : .76) * h;
        g.beginPath(); g.ellipse(nx, ny, .012, .0085, pkAcak_(b, i, 6), 0, 7); g.fillStyle = '#6d2f63'; g.globalAlpha = .75; g.fill(); g.globalAlpha = 1;
        if (dekat) { g.beginPath(); g.arc(nx + .003, ny, .0025, 0, 7); g.fillStyle = '#3f1539'; g.fill(); }
      }
      if (!B && sedang) {
        const n = dekat ? 13 : 6, P1 = z - a - m * 2, kel = 2 * (P1 + h * .5);
        for (let q = 0; q < n; q++) {
          let s = ((q + pkAcak_(b * 31 + i, q) * .7) / n * kel + u.t * .006) % kel, X, Y;
          if (s < P1) { X = a + m + s; Y = y + h * .22; } else if ((s -= P1) < h * .5) { X = z - m; Y = y + h * .25 + s; } else if ((s -= h * .5) < P1) { X = z - m - s; Y = y + h * .78; } else { X = a + m; Y = y + h * .75 - (s - P1); }
          g.fillStyle = '#2f7d1f';
          if (dekat) { g.beginPath(); g.ellipse(X, Y, .0036, .0027, 0, 0, 7); g.fill(); } else g.fillRect(X - .003, Y - .003, .006, .006);
        }
      }
    }
  } else if (u.p === 'pipi') {
    pkSelPipi_(u.x, u.y, r * 1.42).forEach(({ i, j, x, y }) => {
      g.beginPath();
      for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283, R = .029 * (.78 + pkAcak_(i * 13 + q, j, 5) * .4); g[q ? 'lineTo' : 'moveTo'](x + Math.cos(a) * R * 1.12, y + Math.sin(a) * R); }
      g.closePath(); g.lineJoin = 'round'; g.fillStyle = 'rgba(120,170,215,.42)'; g.fill(); g.strokeStyle = '#5f8fb8'; g.lineWidth = Math.max(.0011, .8 / k); g.stroke();
      if (dekat) for (let q = 0; q < 16; q++) { const a = pkAcak_(i, j, 20 + q) * 6.28, R = pkAcak_(i, j, 40 + q) * .02; g.beginPath(); g.arc(x + Math.cos(a) * R, y + Math.sin(a) * R, .0007, 0, 7); g.fillStyle = 'rgba(50,90,140,.5)'; g.fill(); }
      g.beginPath(); g.ellipse(x + (pkAcak_(i, j, 7) - .5) * .014, y + (pkAcak_(i, j, 8) - .5) * .012, .0054, .0044, .4, 0, 7); g.fillStyle = '#23407e'; g.fill();
    });
  } else {
    for (let i = Math.floor(x0 / .12) - 1; i * .12 < x0 + D; i++) for (let j = Math.floor(y0 / .12) - 1; j * .12 < y0 + D; j++) {
      if (pkAcak_(i, j) > .4) continue;
      g.beginPath(); g.arc((i + pkAcak_(i, j, 1)) * .12, (j + pkAcak_(i, j, 2)) * .12, .003 + pkAcak_(i, j, 3) * .005, 0, 7); g.fillStyle = pkAcak_(i, j, 4) > .5 ? 'rgba(70,140,60,.65)' : 'rgba(130,115,80,.4)'; g.fill();
    }
    u.m.forEach((m, n) => {
      if (Math.hypot(m.x - u.x, m.y - u.y) > r + .13) return;
      g.save(); g.translate(m.x, m.y); g.rotate(m.a);
      const badan = () => { g.beginPath(); g.moveTo(-.1, 0); g.bezierCurveTo(-.1, -.038, -.03, -.04, .02, -.03); g.bezierCurveTo(.07, -.024, .1, -.02, .1, .002); g.bezierCurveTo(.1, .028, .06, .026, .02, .034); g.bezierCurveTo(-.04, .046, -.098, .036, -.1, 0); g.closePath(); };
      if (sedang) { g.strokeStyle = '#5c7a70'; g.lineWidth = Math.max(.0009, .8 / k); const N = dekat ? 84 : 44;
        for (let q = 0; q < N; q++) { const a = q / N * 6.283, X = Math.cos(a) * .1, Y = Math.sin(a) * (.036 - .008 * Math.cos(a)), b = Math.sin(u.t * 9 + q * .6) * .004; g.beginPath(); g.moveTo(X * .97, Y * .95); g.lineTo(X * 1.07 - b - .003, Y * 1.26 + b * .4); g.stroke(); } }
      badan(); g.fillStyle = 'rgba(196,212,190,.95)'; g.fill(); g.strokeStyle = '#4d6b60'; g.lineWidth = Math.max(.002, 1 / k); g.stroke();
      if (sedang) {
        g.beginPath(); g.ellipse(-.008, .004, .021, .013, .3, 0, 7); g.fillStyle = '#7b6a9c'; g.fill();
        g.beginPath(); g.moveTo(.06, -.02); g.quadraticCurveTo(.03, .002, .012, -.014); g.strokeStyle = '#6f8b7f'; g.lineWidth = .0025; g.stroke();
        [[-.05, .014], [.03, .016], [-.035, -.018]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], .006, 0, 7); g.fillStyle = '#a98246'; g.fill(); });
        [[-.074, -.004], [.066, .008]].forEach((p, q) => { const R = .005 + .0035 * (Math.sin(u.t * 1.6 + q * 3.14 + n) + 1) / 2; g.fillStyle = '#fff'; g.strokeStyle = '#4b8bb0'; g.lineWidth = .0013;
          if (dekat) for (let z = 0; z < 6; z++) { g.beginPath(); g.moveTo(p[0] + Math.cos(z * 1.047) * .006, p[1] + Math.sin(z * 1.047) * .006); g.lineTo(p[0] + Math.cos(z * 1.047) * .0125, p[1] + Math.sin(z * 1.047) * .0125); g.stroke(); }
          g.beginPath(); g.arc(p[0], p[1], R, 0, 7); g.fill(); g.stroke(); });
      }
      g.restore();
    });
  }
}

/* Fotosintesis: laju mengikuti kejenuhan cahaya, ketersediaan CO2, dan suhu optimum sekitar 30 derajat */
function pkLaju_(u){
  const I = 400 / (u.j * u.j), t = u.t <= 30 ? .35 + .65 * (1 - Math.pow((30 - u.t) / 15, 2)) : Math.max(.05, 1 - Math.pow((u.t - 30) / 15, 2) * .95);
  return 70 * I / (I + .6) * PK_CAHAYA[u.c][1] * [.4, .78, 1][u.s] * t;
}
PK_COBA.fotosint = (L, el) => {
  const u = L.u; if (!u.j) Object.assign(u, { j: 30, c: 'putih', s: 1, t: 25 });
  u.jalan = false;
  const daun = [0, 1, 2, 3, 4, 5, 6].map(i => { const y = 186 - i * 14, x = 262 + Math.sin(i) * 3; return `<g fill="${i % 2 ? '#3f9b3a' : '#58b84c'}"><ellipse cx="${x - 13}" cy="${y - 4}" rx="13" ry="4" transform="rotate(18 ${x - 13} ${y - 4})"/><ellipse cx="${x + 13}" cy="${y - 4}" rx="13" ry="4" transform="rotate(-18 ${x + 13} ${y - 4})"/></g>`; }).join('');
  el.innerHTML = `<div class="pk-meja"><svg viewBox="0 0 360 240" role="img" aria-label="Hydrilla di bawah corong dalam gelas kimia, disinari lampu">
      <rect y="206" width="360" height="34" fill="#c79a6b"/><rect y="206" width="360" height="5" fill="#a97d50"/>
      <path id="pkSinar" opacity=".5"/>
      <path d="M196 74h132v126a8 8 0 0 1-8 8H204a8 8 0 0 1-8-8z" fill="#9bd6f5" opacity=".55"/><path d="M190 56h6v144a8 8 0 0 0 8 8h116a8 8 0 0 0 8-8V56h6" fill="none" stroke="#5f8aa6" stroke-width="3"/>
      <path d="M262 192C256 160 268 130 262 100" stroke="#2f7d32" stroke-width="3" fill="none"/>${daun}
      <path d="M212 200 252 108V78h20v30l40 92" fill="#fff" fill-opacity=".18" stroke="#6b93ab" stroke-width="2"/>
      <path d="M248 100V28a14 14 0 0 1 28 0v72" fill="#cfeafa" fill-opacity=".7" stroke="#5f8aa6" stroke-width="2.5"/><path id="pkGas" d="" fill="#fff"/>
      <g id="pkBuih" fill="#fff" stroke="#7fb4cf" stroke-width=".8"></g>
      <g id="pkLampu"><path d="M-4 206h32M12 206v-66" stroke="#45566b" stroke-width="5" stroke-linecap="round"/><path d="M4 124 26 114v42L4 146z" fill="#45566b"/><ellipse id="pkBola" cx="27" cy="135" rx="6" ry="17"/></g>
      <text x="14" y="26" font-size="13" fill="#1d2748" id="pkJarak"></text><text x="14" y="46" font-size="13" fill="#1d2748" id="pkHitung"></text></svg></div>
    <div class="card"><div id="pkAtur">
      ${pkGeser_('pkJ', 'Jarak lampu', 10, 50, 10, u.j, ' cm')}<label>Warna cahaya</label>${pkChip_('pkCahaya', Object.keys(PK_CAHAYA).map(k => [k, PK_CAHAYA[k][0]]), u.c)}
      <label>Soda kue</label>${pkChip_('pkSoda', [[0, 'Tanpa'], [1, '1 sendok'], [2, '2 sendok']], u.s)}${pkGeser_('pkT', 'Suhu air', 15, 45, 5, u.t, ' °C')}</div>
      <div id="pkSaran"></div><button class="btn full" id="pkMulai" style="min-height:50px" onclick="act.pkHitungGelembung()">Hitung gelembung 1 menit</button></div>`;
  pkSetelLampu_(); pkSaranFoto_();
};
function pkSetelLampu_(){
  const u = S.lab.u, x = 176 - u.j * 3.4, w = PK_CAHAYA[u.c][2], mati = u.c === 'gelap';
  $('#pkLampu').setAttribute('transform', `translate(${x} 0)`); $('#pkBola').setAttribute('fill', mati ? '#7b8794' : w);
  $('#pkSinar').setAttribute('d', mati ? '' : `M${x + 30} 122L330 60V204L${x + 30} 150z`); $('#pkSinar').setAttribute('fill', w); $('#pkSinar').setAttribute('opacity', (.25 + 7 / u.j).toFixed(2));
  $('#pkJarak').textContent = `Jarak ${u.j} cm, suhu ${u.t} °C`; $('#pkHitung').textContent = '';
}
function pkSaranFoto_(){
  const L = S.lab, d = L.st.data, u = L.u, a = d[d.length - 1];
  const beda = a ? ['j', 'c', 's', 't'].filter(k => a[k] !== u[k]).length : 0;
  $('#pkSaran').innerHTML = !a ? '' : beda > 1 ? '<div class="pk-tanda no">Ada lebih dari satu faktor yang berubah dari percobaan terakhir. Penyebab perbedaannya nanti sulit dipastikan.</div>' : !beda ? '<div class="pk-tanda">Ubah satu faktor saja, lalu hitung lagi.</div>' : '<div class="pk-tanda ok">Satu faktor berubah. Percobaan ini bisa dibandingkan dengan yang terakhir.</div>';
}

/* Uji zat makanan */
PK_COBA.makanan = (L, el) => {
  const u = L.u; if (!u.b) Object.assign(u, { b: 'nasi', u: 'a', f: 0 });
  const B = PK_BAHAN.find(x => x[0] === u.b), U = PK_UJI.find(x => x[0] === u.u), pos = B[3].includes(u.u), sudah = L.st.data.find(d => d.b === u.b && d.u === u.u);
  if (sudah) u.f = 2;
  const siap = u.f === 2 || (u.f === 1 && u.u !== 'g'), kertas = u.u === 'l', warna = !u.f ? B[2] : u.u === 'g' && u.f === 1 ? '#3b82f6' : pos ? U[5] : U[4];
  const n = b => PK_UJI.filter(x => L.st.data.some(d => d.b === b && d.u === x[0])).length;
  el.innerHTML = `<div class="pk-meja"><svg viewBox="0 0 360 200" role="img" aria-label="${B[1]}, uji ${U[1]}"><rect y="172" width="360" height="28" fill="#c79a6b"/><rect y="172" width="360" height="5" fill="#a97d50"/>
      ${kertas ? `<path d="M96 54h168l10 114H86z" fill="#d8c39a" stroke="#b39a69" stroke-width="2"/>${u.f ? `<ellipse class="pk-cair" id="pkCair" cx="180" cy="112" rx="50" ry="34" fill="#d8c39a"/>` : ''}`
      : `${u.u === 'g' && u.f === 2 && !sudah ? '<g fill="none" stroke="#9fb6c4" stroke-width="3" stroke-linecap="round"><path class="pk-uap" d="M150 44q-6-8 0-16"/><path class="pk-uap" style="animation-delay:.6s" d="M208 40q6-8 0-16"/></g>' : ''}
        ${u.u === 'g' && u.f === 2 ? '<path d="M112 92h136v74a6 6 0 0 1-6 6H118a6 6 0 0 1-6-6z" fill="#bfe3f5" stroke="#6b93ab" stroke-width="2.5"/>' : '<path d="M120 112h120M130 172v-60M230 172v-60" stroke="#8a5a32" stroke-width="8" stroke-linecap="round"/>'}
        <path class="pk-cair ${u.u === 'g' && u.f === 2 && pos && !sudah ? 'pk-benedict' : ''}" id="pkCair" d="M161 86h38v62a19 19 0 0 1-38 0z" fill="${u.f ? (sudah ? warna : B[2]) : B[2]}"/>
        <path d="M156 26h48M160 26v122a20 20 0 0 0 40 0V26" fill="none" stroke="#5f8aa6" stroke-width="3" stroke-linecap="round"/><path d="M168 40v90" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>`}
      <text x="14" y="26" font-size="14" fill="#1d2748">${B[1]}</text><text x="14" y="44" font-size="12" fill="#1d2748">${u.f ? '+ ' + (kertas ? 'digosokkan, lalu dikeringkan' : U[1].toLowerCase()) + (u.u === 'g' && u.f === 2 ? ', dipanaskan' : '') : ''}</text></svg></div>
    <div class="card"><label style="margin-top:0">Bahan</label>${pkChip_('pkBahan', PK_BAHAN.map(b => [b[0], `${n(b[0]) === 4 ? '✓ ' : ''}${b[1]}${n(b[0]) % 4 ? ` <small>${n(b[0])}/4</small>` : ''}`]), u.b)}
      <label>Cara uji</label>${pkChip_('pkUji', PK_UJI.map(x => [x[0], (L.st.data.some(d => d.b === u.b && d.u === x[0]) ? '✓ ' : '') + x[1]]), u.u)}
      <div class="pk-warna"><span><i style="background:${U[4]}"></i>Negatif: ${U[6]}</span><span><i style="background:${U[5]}"></i>Positif: ${U[7]}</span></div>
      ${sudah ? `<div class="pk-tanda ok">${B[1]} ${sudah.h ? 'mengandung' : 'tidak mengandung'} ${U[3]}. Pilih bahan atau cara uji lain.</div>`
      : !u.f ? `<button class="btn full" onclick="act.pkTetes()">${kertas ? 'Gosokkan ke kertas' : 'Teteskan ' + U[1].toLowerCase()}</button>`
      : !siap ? '<div class="pk-tanda">Benedict perlu panas supaya bereaksi.</div><button class="btn full" onclick="act.pkTetes()">Panaskan tabung</button>'
      : `<p style="margin:0 0 8px"><b>Apa hasilnya?</b></p><div class="dua-kol" style="grid-template-columns:1fr 1fr"><button class="btn" style="white-space:normal" onclick="act.pkNilaiUji(1)">Mengandung ${U[3]}</button><button class="btn sec" style="white-space:normal" onclick="act.pkNilaiUji(0)">Tidak mengandung</button></div>`}</div>`;
  if (u.f && !sudah) { const r = $('#pkCair'); if (!r.classList.contains('pk-benedict')) { r.getBoundingClientRect(); r.style.fill = warna; } }
};

/* Osmosis: cairan sel kentang kira-kira setara larutan garam 0,9% */
const pkMassa_ = c => 10 + (c < .9 ? 1.1 * (.9 - c) / .9 : -2.6 * (1 - Math.exp(-(c - .9) / 3.2)));
PK_COBA.osmosis = (L, el) => {
  const u = L.u; if (u.c == null) u.c = 0;
  u.jalan = false; u.w = 0;
  el.innerHTML = `<div class="pk-meja"><svg viewBox="0 0 360 236" role="img" aria-label="Kentang di larutan garam dan perbesaran satu selnya"><rect y="206" width="360" height="30" fill="#c79a6b"/><rect y="206" width="360" height="5" fill="#a97d50"/>
      <path d="M22 72h124v106a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" id="pkAir"/><path d="M16 50h6v128a8 8 0 0 0 8 8h108a8 8 0 0 0 8-8V50h6" fill="none" stroke="#5f8aa6" stroke-width="3"/>
      <rect id="pkKentang" fill="#f3dc8c" stroke="#c9a640" stroke-width="2"/>
      <rect x="32" y="186" width="104" height="20" rx="4" fill="#45566b"/><rect x="38" y="190" width="92" height="12" rx="2" fill="#cfe8c8"/><text id="pkMassa" x="84" y="200" text-anchor="middle" font-size="11" fill="#17301c"></text>
      <path d="M128 118 200 40M128 122l72 72" stroke="#7d93a8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="262" cy="112" r="86" id="pkLuar"/><circle cx="262" cy="112" r="86" fill="none" stroke="#45566b" stroke-width="4"/>
      <rect x="212" y="70" width="100" height="84" rx="10" fill="#fff" fill-opacity=".5" stroke="#8a9a3d" stroke-width="6"/><rect id="pkSel" fill="#f7e3a6" stroke="#c07b2c" stroke-width="2.5"/><rect id="pkVak" fill="#9fd4ee"/>
      <g id="pkAirGerak" fill="#1d6fd0"></g>
      <text x="14" y="24" font-size="13" fill="#1d2748" id="pkWaktu"></text><text x="262" y="19" text-anchor="middle" font-size="12" fill="#1d2748">Satu sel, diperbesar</text></svg></div>
    <div class="card"><div class="pk-warna"><span><i style="background:#1d6fd0;border-radius:50%"></i>Molekul air</span><span><i style="background:#9fd4ee"></i>Vakuola</span><span><i style="background:#fff;border:4px solid #8a9a3d"></i>Dinding sel</span></div>
      <div id="pkAtur">${pkGeser_('pkG', 'Kadar garam', 0, 10, 1, u.c, '%')}</div><div id="pkSaran"></div><button class="btn full" id="pkMulai" style="min-height:50px" onclick="act.pkRendam()">Rendam 30 menit</button></div>`;
  $('#pkAirGerak').innerHTML = Array.from({ length: 16 }, () => '<circle r="3.4" opacity="0"/>').join('');
  pkGambarOsmosis_(0);
};
function pkGambarOsmosis_(w){ // w: 0 sampai 1, bagian waktu rendam
  const u = S.lab.u, akhir = pkMassa_(u.c), m = 10 + (akhir - 10) * (1 - Math.exp(-3 * w)) / (1 - Math.exp(-3)), beda = (m - 10) / 10, set = (id, o) => { const e = $(id); for (const k in o) e.setAttribute(k, o[k]); };
  const s = 1 + beda * .7, p = Math.min(1, Math.max(.5, .93 + beda * (beda > 0 ? .6 : 1.5))), W = 94 * p, H = 78 * p;
  set('#pkKentang', { x: 84 - 32 * s, y: 128 - 15 * s, width: 64 * s, height: 30 * s, rx: 5 });
  set('#pkSel', { x: 262 - W / 2, y: 112 - H / 2, width: W, height: H, rx: 8 + (1 - p) * 30 }); set('#pkVak', { x: 262 - W * .36, y: 112 - H * .34, width: W * .72, height: H * .68, rx: 8 + (1 - p) * 24 });
  const air = `rgb(${190 - u.c * 4},${226 - u.c * 4},${245 - u.c * 3})`; set('#pkAir', { fill: air }); set('#pkLuar', { fill: air });
  $('#pkMassa').textContent = `Kentang ${pkDes_(m)} g`; $('#pkWaktu').textContent = `Menit ke-${Math.round(w * 30)}`;
}

/* Golongan darah */
const pkSampel_ = L => acakUrutan(['A+', 'B−', 'AB+', 'O+'], L.st.benih).map((g, i) => ['Sampel ' + (i + 1), g]);
PK_COBA.darah = (L, el) => {
  const u = L.u, i = L.st.data.length, semua = pkSampel_(L);
  if (i >= semua.length) { el.innerHTML = '<div class="card"><h2>Semua sampel sudah diuji</h2><p style="margin:0">Periksa datamu di bawah, lalu lanjut ke laporan.</p></div>'; return; }
  if (u.i !== i) { u.i = i; u.s = {}; u.aduk = false; u.abo = ''; u.rh = ''; }
  const [nama, gol] = semua[i], serum = [['A', 'Anti-A', '#3b82f6', /A/], ['B', 'Anti-B', '#eab308', /B/], ['D', 'Anti-D', '#cbd5e1', /\+/]];
  const lengkap = serum.every(s => u.s[s[0]]);
  el.innerHTML = `<div class="pk-meja"><svg viewBox="0 0 360 190" role="img" aria-label="Kartu uji ${nama}"><rect width="360" height="190" fill="#d7b48c"/><rect x="14" y="20" width="332" height="150" rx="12" fill="#fff"/><text x="180" y="42" text-anchor="middle" font-size="14" fill="#1d2748">${nama}</text>
      ${serum.map((s, n) => { const x = 70 + n * 110, gumpal = u.aduk && s[3].test(gol);
        return `<circle cx="${x}" cy="98" r="40" fill="${gumpal ? '#f8d3cf' : u.s[s[0]] ? '#c8201f' : '#b91c1c'}" stroke="#94a3b8" stroke-width="1.5"/>${gumpal ? Array.from({ length: 34 }, (_, q) => { const a = pkAcak_(q, n + i * 3) * 6.28, R = Math.sqrt(pkAcak_(q, n + i * 3, 1)) * 33; return `<circle cx="${(x + Math.cos(a) * R).toFixed(1)}" cy="${(98 + Math.sin(a) * R).toFixed(1)}" r="${(2.5 + pkAcak_(q, n, 2) * 4).toFixed(1)}" fill="#8f1212"/>`; }).join('') : ''}
          ${u.s[s[0]] && !u.aduk ? `<circle cx="${x}" cy="96" r="17" fill="${s[2]}" opacity=".75"/>` : ''}<text x="${x}" y="158" text-anchor="middle" font-size="13" fill="#1d2748">${s[1]}</text>`; }).join('')}</svg></div>
    <div class="card">${!u.aduk ? `<label style="margin-top:0">Teteskan serum</label>${pkChip_('pkSerum', serum.map(s => [s[0], (u.s[s[0]] ? '✓ ' : '') + s[1], u.s[s[0]]]), '')}<button class="btn full" ${lengkap ? '' : 'disabled'} onclick="act.pkAduk()">Aduk dan amati</button>`
      : `<div class="pk-tanda">Bintik merah tua berarti darah menggumpal. Darah yang rata berarti tidak menggumpal.</div><label>Golongan ABO</label>${pkChip_('pkAbo', ['A', 'B', 'AB', 'O'].map(x => [x, x]), u.abo)}<label>Rhesus</label>${pkChip_('pkRh', [['+', 'Positif (+)'], ['−', 'Negatif (−)']], u.rh)}
        <div id="pkSaran"></div><button class="btn full" ${u.abo && u.rh ? '' : 'disabled'} onclick="act.pkGolongan()">Catat golongan darah</button>`}</div>`;
};

/* Persilangan satu sifat beda */
const pkGen_ = (h, i) => [h + h, h + h.toLowerCase(), h.toLowerCase() + h.toLowerCase()][i];
function pkTurunan_(h, i){ // empat kotak papan Punnett: 0 = dominan murni, 1 = campuran, 2 = resesif
  const g = i.map(x => pkGen_(h, x).split(''));
  return [0, 1, 2, 3].map(k => [g[0][k >> 1], g[1][k & 1]].filter(x => x !== h).length);
}
function pkErcis_(s, dominan){
  const isi = { bunga: `<g fill="${dominan ? '#a855f7' : '#fff'}"><circle cx="10" cy="6" r="4.6"/><circle cx="5.5" cy="12" r="4.6"/><circle cx="14.5" cy="12" r="4.6"/></g><circle cx="10" cy="10.5" r="2.4" fill="#facc15"/>`,
    biji: dominan ? '<circle cx="10" cy="10" r="7" fill="#a3d65c"/>' : '<path d="M4 7l3-3 3 2 4-2 3 4-2 3 2 4-4 2-3-2-4 2-3-4 2-3z" fill="#a3d65c"/>',
    warna: `<circle cx="10" cy="10" r="7" fill="${dominan ? '#facc15' : '#65a30d'}"/>`,
    tinggi: dominan ? '<path d="M10 20V3" stroke="#86efac" stroke-width="2"/><path d="M10 15l-6-3M10 11l6-3M10 7 5 4" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>' : '<path d="M10 20v-7" stroke="#86efac" stroke-width="2"/><path d="M10 16l-4-2M10 14l4-2" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>' }[s];
  return `<svg viewBox="0 0 20 20" aria-hidden="true">${isi}</svg>`;
}
PK_COBA.silang = (L, el) => {
  const u = L.u; if (!u.i) Object.assign(u, { s: 'bunga', i: [0, 2], k: [null, null, null, null], cek: false, hasil: null });
  const Z = PK_SIFAT.find(x => x[0] === u.s), h = Z[2], benar = pkTurunan_(h, u.i), g = u.i.map(x => pkGen_(h, x)), tepat = u.cek && u.k.every((x, n) => x === benar[n]);
  const rupa = i => i < 2 ? Z[3] : Z[4], n = u.hasil && u.hasil.filter(Boolean).length;
  el.innerHTML = `${u.hasil ? `<div class="pk-meja"><div class="pk-kebun" role="img" aria-label="${n} ${Z[3]}, ${100 - n} ${Z[4]}">${u.hasil.map((d, q) => pkErcis_(u.s, d).replace('<svg ', `<svg style="animation-delay:${q * 9}ms" `)).join('')}</div></div>` : ''}
    <div class="card">${u.hasil ? `<div class="pk-tanda ok"><b>${n} ${Z[3].toLowerCase()} dan ${100 - n} ${Z[4].toLowerCase()}</b> dari 100 biji. Ramalannya ${benar.filter(x => x < 2).length * 25} dan ${benar.filter(x => x === 2).length * 25}.</div><button class="btn full" onclick="act.pkSilangBaru()">Persilangan baru</button>` : `
      <label style="margin-top:0">Sifat</label>${pkChip_('pkSifat', PK_SIFAT.map(x => [x[0], x[1]]), u.s)}
      ${[0, 1].map(p => `<label>Induk ${p + 1}</label>${pkChip_('pkInduk' + p, [0, 1, 2].map(x => [x, `${pkGen_(h, x)} <small>${rupa(x).toLowerCase()}</small>`]), u.i[p])}`).join('')}
      <label>Papan Punnett: ketuk kotak untuk mengisi</label>
      <div class="pk-kisi"><span></span><b>${g[1][0]}</b><b>${g[1][1]}</b>${[0, 1].map(b => `<b>${g[0][b]}</b>${[0, 1].map(c => { const q = b * 2 + c; return `<button class="${u.cek ? (u.k[q] === benar[q] ? 'ok' : 'no') : ''}" ${tepat ? 'disabled' : ''} aria-label="Kotak ${g[0][b]} dan ${g[1][c]}: ${u.k[q] == null ? 'kosong' : pkGen_(h, u.k[q])}" onclick="act.pkKotak(${q})">${u.k[q] == null ? '?' : pkGen_(h, u.k[q])}</button>`; }).join('')}`).join('')}</div>
      ${u.cek && !tepat ? '<div class="pk-tanda no">Kotak merah belum tepat. Gabungkan satu gen dari baris dan satu gen dari kolom.</div>' : ''}
      ${tepat ? `<div class="pk-tanda ok">Benar! Ramalan: ${benar.filter(x => x < 2).length * 25}% ${Z[3].toLowerCase()} dan ${benar.filter(x => x === 2).length * 25}% ${Z[4].toLowerCase()}.</div><button class="btn full" onclick="act.pkTanam()">Tanam 100 biji</button>`
      : `<button class="btn full" ${u.k.includes(null) ? 'disabled' : ''} onclick="act.pkPeriksaKisi()">Periksa papan</button>`}`}</div>`;
};

/* ---------- Aksi ---------- */
const pkLagi_ = () => PK_COBA[S.lab.id](S.lab, $('#pkAlat'));
/** Setelan dikunci selama percobaan yang memakai waktu sedang berjalan. */
function pkKunciAlat_(ya){ $$('#pkAtur input, #pkAtur button, #pkMulai').forEach(b => b.disabled = ya); }
const pkTahapAwal_ = st => st.selesai ? 3 : st.data.length ? 2 : 1;
Object.assign(act, {
  pkAturKelas(id){ pkFormAtur_(id); },
  pkHitungAtur(){
    const aktif = $('#laAktif').checked, semua = $$('#laPilih input');
    $('#laPilih').hidden = !aktif;
    $('#laJumlah').textContent = semua.filter(i => i.checked).length + '/' + semua.length;
    $$('[data-topik]').forEach(b => { b.textContent = $$(`[data-isi="${b.dataset.topik}"] input`).every(i => i.checked) ? 'Kosongkan' : 'Pilih semua'; });
  },
  pkTopik(n){
    const isi = $$(`[data-isi="${n}"] input`), ya = !isi.every(i => i.checked);
    isi.forEach(i => { i.checked = ya; i.parentNode.classList.toggle('on', ya); }); act.pkHitungAtur();
  },
  pkSimpanAtur: btn => jalan(async () => {
    const semua = $$('#laPilih input'), pilih = semua.filter(i => i.checked).map(i => i.value), aktif = $('#laAktif').checked;
    if (aktif && !pilih.length) throw new Error('Pilih minimal satu praktikum, atau matikan Lab Virtual di kelas ini.');
    const kelas = [S.labForm, ...$$('#laLain input:checked').map(i => i.value)];
    btn.disabled = true;
    try { await call('aturLab', S.user.token, kelas, !aktif ? [] : pilih.length === semua.length ? null : pilih); } finally { btn.disabled = false; }
    toast('Pengaturan tersimpan' + (kelas.length > 1 ? ' di ' + kelas.length + ' kelas' : ''));
    S.tabLab = 'atur'; go('lab', true);
  }),
  pkBuka(id){
    if (!pkAda_(id)) return toast('Praktikum ini belum dibuka gurumu.', true);
    // pekerjaan dari server sedang diambil: tunggu sebentar supaya tidak mulai dari kosong
    if (prosesSinkron_ && !S.labTunggu) {
      S.labTunggu = true;
      return Promise.race([prosesSinkron_.catch(() => {}), new Promise(ok => setTimeout(ok, 4000))]).then(() => { if (S.user && S.tab === 'lab' && !S.lab) act.pkBuka(id); S.labTunggu = false; });
    }
    const st = Object.assign(pkKosong_(), pkSemua_()[id]);
    S.lab = { id, E: PK_LAB[id], st, tahap: pkTahapAwal_(st) };
    LANGKAH++; jejak_('lab/'); document.body.classList.add('main-game'); window.scrollTo(0, 0); renderLab_();
  },
  pkTahap(n){ S.lab.tahap = n; window.scrollTo(0, 0); renderLab_(); },
  pkTugas(){ const E = S.lab.E; S.isiTugas = { judul: 'Laporan Praktikum: ' + E.nama, desk: `Buka menu Lab Virtual, pilih ${E.nama}, lalu kerjakan sampai selesai. Tekan "Unduh laporan (Word)" dan unggah filenya di sini.` }; go('tugas'); },
  pkUlang: () => jalan(async () => {
    if (!await tanya('Data, jawaban, dan kesimpulan praktikum ini akan dihapus.' + (S.lab.st.terbaik != null ? ' Nilai terbaikmu tetap tersimpan.' : '') + ' Ulang dari awal?')) return;
    const L = S.lab, { terbaik, belumKirim, srv } = L.st;
    L.st = pkKosong_(); if (terbaik != null) L.st.terbaik = terbaik; if (belumKirim) L.st.belumKirim = true; if (srv) L.st.srv = srv;
    L.u = null; pkSimpan_(); act.pkTahap(2);
  }),
  pkJawab(i, n){ const L = S.lab; if (L.st.jwb[i] != null) return; L.st.jwb[i] = L.E.soal[i][1][n]; pkSimpan_(); const y = window.scrollY; renderLab_(); window.scrollTo(0, y); },
  pkTulis(v){ S.lab.st.simpul = v; pkSimpan_(); },
  pkSelesai(){
    const L = S.lab, st = L.st, kosong = L.E.soal.findIndex((q, i) => st.jwb[i] == null);
    if (kosong >= 0) { toast(`Pertanyaan nomor ${kosong + 1} belum dijawab`, true); $$('.pk-soal')[kosong].scrollIntoView({ block: 'center' }); return; }
    if (st.simpul.trim().length < 20) { toast('Tulis kesimpulanmu dulu, minimal satu kalimat', true); $('#pkSimpul').focus(); return; }
    st.skor = L.E.soal.filter((q, i) => st.jwb[i] === q[1][0]).length * 20; st.selesai = hariIni();
    st.terbaik = Math.max(st.terbaik == null ? 0 : st.terbaik, st.skor); st.belumKirim = true;
    pkSimpan_(); pkKirim_(); API_LAB_(L.id, st.terbaik); renderLab_(); $('#pkHasil').scrollIntoView({ block: 'center' });
    if (st.skor >= 80) rayakan_();
  },
  pkWord: () => jalan(async () => { const L = S.lab; if (L.st.simpul.trim().length < 20) throw new Error('Kesimpulannya masih kosong. Tulis dulu, lalu unduh.'); unduhBlob_(pkDokumen_(L), `Laporan ${L.E.nama} - ${S.user.nama}.docx`); toast('Laporan diunduh'); }),
  pkAtur(id, v, satuan){
    const u = S.lab.u, k = { pkF: 'f', pkC: 'c', pkJ: 'j', pkT: 't', pkG: 'c' }[id]; u[k] = v;
    if (satuan) $('#' + id + 'O').textContent = v + satuan;
    if (id === 'pkF' || id === 'pkC') pkCekLensa_(); else if (id === 'pkG') { $('#pkSaran').innerHTML = ''; pkGambarOsmosis_(0); } else { pkSetelLampu_(); pkSaranFoto_(); }
  },
  pkHalus(n){ const v = Math.max(0, Math.min(100, S.lab.u.f + n)); $('#pkF').value = v; act.pkAtur('pkF', v); },
  pkPreparat(p){ Object.assign(S.lab.u, { p, o: 4, f: 12, x: 0, y: 0, cek: '' }); pkLagi_(); },
  pkObjektif(o){ Object.assign(S.lab.u, { o: +o, cek: '' }); pkLagi_(); },
  pkBagian(b){ const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); },
  pkCatatSel(){
    const u = S.lab.u, P = PK_PREPARAT[u.p], pilih = $$('#pkCek .chip.on').map(b => b.dataset.b);
    if (!pkAdaObjek_(u)) return toast(`Geser gambar sampai ${u.p === 'kolam' ? 'Paramecium' : 'selnya'} terlihat di tengah`, true);
    if (pilih.length !== 2) return toast('Pilih dua bagian yang terlihat', true);
    if (pilih.some(x => !P.bagian.includes(x))) return toast(`Belum tepat. ${pilih.find(x => !P.bagian.includes(x))} tidak ada di preparat ini.`, true);
    pkCatat_({ p: P.nama, z: `10 × ${u.o} = ${u.o * 10}×`, b: P.bagian.join(', ') }); u.cek = ''; pkLagi_();
  },
  pkCahaya(c){ S.lab.u.c = c; pkLagi_(); },
  pkSoda(s){ S.lab.u.s = +s; pkLagi_(); },
  pkHitungGelembung(){
    const L = S.lab, u = L.u; if (u.jalan) return;
    u.jalan = true; pkKunciAlat_(true);
    const n = Math.max(0, Math.round(pkLaju_(u) * (.97 + Math.random() * .06))), lama = 9, buih = []; let w = 0, keluar = 0;
    pkPutar_(dt => {
      w = Math.min(lama, w + dt);
      while (keluar < Math.floor(n * w / lama)) { keluar++; buih.push({ x: 250 + Math.random() * 24, y: 150 - Math.random() * 40, r: 1.8 + Math.random() * 1.6 }); }
      buih.forEach(b => { b.y -= 70 * dt; b.x += (262 - b.x) * dt * 1.5; });
      while (buih.length && buih[0].y < 34) buih.shift();
      $('#pkBuih').innerHTML = pkTenang_() ? '' : buih.map(b => `<circle cx="${b.x.toFixed(1)}" cy="${Math.max(30, b.y).toFixed(1)}" r="${b.r.toFixed(1)}"/>`).join('');
      const h = keluar * .35; $('#pkGas').setAttribute('d', h ? `M250 ${28 + h}V28a12 12 0 0 1 24 0v${h}z` : '');
      $('#pkHitung').textContent = `${Math.floor(w / lama * 60)} detik: ${keluar} gelembung`;
      if (w < lama) return;
      u.jalan = false; pkKunciAlat_(false); $('#pkBuih').innerHTML = '';
      pkCatat_({ j: u.j, c: u.c, s: u.s, t: u.t, n }, `${n} gelembung per menit`); pkSaranFoto_(); return false;
    });
  },
  pkBahan(b){ Object.assign(S.lab.u, { b, f: 0 }); pkLagi_(); },
  pkUji(x){ Object.assign(S.lab.u, { u: x, f: 0 }); pkLagi_(); },
  pkTetes(){ S.lab.u.f++; pkLagi_(); },
  pkNilaiUji(h){
    const u = S.lab.u, B = PK_BAHAN.find(x => x[0] === u.b), ada = B[3].includes(u.u) ? 1 : 0;
    if (h !== ada) return toast('Belum tepat. Cocokkan lagi dengan warna acuan.', true);
    pkCatat_({ b: u.b, u: u.u, h: ada }); pkLagi_();
  },
  pkRendam(){
    const L = S.lab, u = L.u; if (u.jalan) return;
    if (L.st.data.some(d => d.c === u.c)) { $('#pkSaran').innerHTML = `<div class="pk-tanda">Kadar ${u.c}% sudah dicoba. Pilih kadar lain.</div>`; return; }
    u.jalan = true; pkKunciAlat_(true); $('#pkSaran').innerHTML = '';
    const lama = 6, akhir = pkMassa_(u.c), laju = (akhir - 10) / 2.5, titik = $$('#pkAirGerak circle').map((e, i) => ({ e, a: i / 16 * 6.283 + .2, f: (i * .37) % 1 })); let w = 0;
    pkPutar_(dt => {
      w = Math.min(lama, w + dt); pkGambarOsmosis_(w / lama);
      const banyak = Math.max(2, Math.round(Math.min(1, Math.abs(laju) * 1.4) * 16)), hampir = Math.abs(laju) < .08;
      titik.forEach((p, i) => { // air masuk (massa naik) atau keluar; bila seimbang, separuh masuk dan separuh keluar
        p.f = (p.f + dt * .55) % 1; const masuk = hampir ? i % 2 : laju > 0, q = masuk ? 1 - p.f : p.f, R = 22 + q * 56;
        p.e.setAttribute('cx', 262 + Math.cos(p.a) * R); p.e.setAttribute('cy', 112 + Math.sin(p.a) * R); p.e.setAttribute('opacity', i < banyak * (hampir ? 2 : 1) && w < lama && !pkTenang_() ? Math.sin(p.f * 3.14).toFixed(2) : 0);
      });
      if (w < lama) return;
      u.jalan = false; pkKunciAlat_(false);
      const m = Math.round((akhir + (Math.random() - .5) * .1) * 10) / 10, b = m - 10;
      $('#pkMassa').textContent = `Kentang ${pkDes_(m)} g`;
      $('#pkSaran').innerHTML = `<div class="pk-tanda ok">${hampir ? 'Massanya hampir tetap: air yang masuk dan keluar seimbang.' : b > 0 ? 'Air masuk ke sel. Kentang menjadi keras dan lebih berat.' : 'Air keluar dari sel. Kentang menjadi lembek dan lebih ringan.'}</div>`;
      pkCatat_({ c: u.c, m }, `Massa akhir ${pkDes_(m)} gram`); return false;
    });
  },
  pkSerum(s){ S.lab.u.s[s] = 1; pkLagi_(); },
  pkAduk(){ S.lab.u.aduk = true; pkLagi_(); },
  pkAbo(g){ S.lab.u.abo = g; pkLagi_(); },
  pkRh(r){ S.lab.u.rh = r; pkLagi_(); },
  pkGolongan(){
    const L = S.lab, u = L.u, [o, g] = pkSampel_(L)[u.i], abo = g.slice(0, -1), rh = g.slice(-1);
    if (u.abo !== abo || u.rh !== rh) { $('#pkSaran').innerHTML = `<div class="pk-tanda no">Belum tepat. ${u.abo !== abo ? 'Perhatikan lagi lingkaran anti-A dan anti-B.' : 'Perhatikan lagi lingkaran anti-D.'}</div>`; return; }
    pkCatat_({ o, g }, `${o}: golongan ${g}`); pkLagi_();
  },
  pkSifat(s){ Object.assign(S.lab.u, { s, cek: false }); pkLagi_(); },
  pkInduk0: x => pkGantiInduk_(0, +x),
  pkInduk1: x => pkGantiInduk_(1, +x),
  pkKotak(q){ const u = S.lab.u; u.k[q] = u.k[q] == null ? 0 : (u.k[q] + 1) % 3; u.cek = false; pkLagi_(); },
  pkPeriksaKisi(){ S.lab.u.cek = true; pkLagi_(); },
  pkTanam(){
    const L = S.lab, u = L.u, h = PK_SIFAT.find(x => x[0] === u.s)[2], t = pkTurunan_(h, u.i);
    if (L.st.data.some(d => d.s === u.s && d.g === u.i.slice().sort().join(''))) return toast('Persilangan ini sudah dicatat. Ganti sifat atau induknya.', true);
    u.hasil = Array.from({ length: 100 }, () => t[Math.floor(Math.random() * 4)] < 2 ? 1 : 0);
    pkCatat_({ s: u.s, g: u.i.slice().sort().join(''), i: u.i.map(x => pkGen_(h, x)), r: t.filter(x => x < 2).length * 25, n: u.hasil.filter(Boolean).length }); pkLagi_(); window.scrollTo(0, 0);
  },
  pkSilangBaru(){ Object.assign(S.lab.u, { k: [null, null, null, null], cek: false, hasil: null }); pkLagi_(); }
});
function pkGantiInduk_(p, x){ const u = S.lab.u; u.i[p] = x; u.k = [null, null, null, null]; u.cek = false; pkLagi_(); }
