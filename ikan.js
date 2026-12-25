/* Game Ikan Lapar: makan ikan yang lebih kecil, tumbuh, dan hindari pemangsa. Sepuluh perairan, 100 level.
   Dimuat saat game dibuka, bersama ikan-soal.js. Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_IKAN (index.html) dan di sw.js.
   Tersimpan di perangkat: ikanLevel[level] = { b: bintang, p: poin terbaik }, ikanSudah = sidik soal yang sudah dijawab benar,
   ikanTamat = berapa kali semua soal habis. Skor yang dikirim = jumlah poin terbaik semua level. */

/* ---------- Ikan ---------- */
/* h: tinggi badan dibanding panjangnya, w: warna badan, p: warna perut, ekor: cagak/bulat/sabit, pola: corak, rupa: bentuk khusus */
const JENIS_IKAN = {
  kerapu: { nama: 'Kerapu', h: .44, w: '#e2582f', p: '#ffd9b0', ekor: 'bulat', pola: 'bintik', corak: '#ffe3c2', ket: 'Pemangsa yang bersembunyi di celah karang. Banyak kerapu lahir betina, lalu sebagian berubah menjadi jantan.' },
  udang: { nama: 'Udang', rupa: 'udang', h: .4, w: '#ff8f70', ket: 'Memakan sisa makhluk hidup dan alga, sehingga ikut membersihkan dasar perairan.' },
  badut: { nama: 'Ikan badut', h: .46, w: '#ff7a1a', p: '#ffab4d', ekor: 'bulat', pola: 'pita', corak: '#ffffff', ket: 'Hidup bersama anemon laut. Keduanya saling untung (mutualisme).' },
  kepe: { nama: 'Kepe-kepe', h: .74, w: '#ffd22e', p: '#fff3a8', ekor: 'bulat', pola: 'mata', corak: '#2b2540', ket: 'Banyak jenisnya memakan polip karang. Kehadirannya menandakan karang yang sehat.' },
  kakatua: { nama: 'Kakatua', h: .5, w: '#18a99a', p: '#7df0d0', ekor: 'sabit', pola: 'sisik', corak: '#ff7fb0', ket: 'Menggerus alga dari karang dengan gigi mirip paruh. Kotorannya menjadi pasir putih.' },
  hiuk: { nama: 'Hiu sirip hitam', h: .32, w: '#8796a8', p: '#f1f5f9', ekor: 'hiu', hiu: '#1f2937', gigi: 1, ket: 'Konsumen puncak di terumbu karang. Rangkanya dari tulang rawan.' },

  toman: { nama: 'Toman', h: .27, w: '#3d5a80', p: '#e8edf2', ekor: 'bulat', pola: 'garis', corak: '#141d33', panjang: 1, ket: 'Pemangsa di sungai dan rawa Kalimantan. Induknya menjaga anak-anaknya.' },
  galah: { nama: 'Udang galah', rupa: 'udang', h: .4, w: '#5aa9c9', ket: 'Udang air tawar. Larvanya memerlukan air payau untuk tumbuh.' },
  seluang: { nama: 'Seluang', h: .28, w: '#c8d6df', p: '#ffffff', ekor: 'cagak', pola: 'garis', corak: '#33475b', warnaEkor: '#f0a24a', ket: 'Ikan kecil bergerombol, sumber makanan penting di sungai Kalimantan.' },
  sepat: { nama: 'Sepat', h: .56, w: '#a98f5a', p: '#efe0b4', ekor: 'cagak', pola: 'belang', corak: '#6b5530', ket: 'Bisa mengambil oksigen dari udara dengan organ labirin.' },
  lais: { nama: 'Lais', h: .34, w: '#a9b7c6', p: '#f8fafc', ekor: 'cagak', sungut: 1, ket: 'Ikan tanpa sisik yang aktif mencari makan pada malam hari.' },
  buaya: { nama: 'Buaya senyulong', rupa: 'buaya', h: .3, w: '#6b7a3a', ket: 'Bukan ikan, melainkan reptil. Moncongnya ramping untuk menyambar ikan. Hewan ini dilindungi.' },

  barakuda: { nama: 'Barakuda', h: .22, w: '#7fa3bd', p: '#f4f9fc', ekor: 'cagak', pola: 'belang', corak: '#4b6b86', gigi: 1, panjang: 1, ket: 'Pemburu cepat. Barakuda muda berlindung di padang lamun dan akar mangrove.' },
  rebon: { nama: 'Udang rebon', rupa: 'udang', h: .4, w: '#ffb3a7', ket: 'Udang mungil pemakan plankton, bahan membuat terasi.' },
  teri: { nama: 'Teri', h: .24, w: '#b9d3e0', p: '#ffffff', ekor: 'cagak', pola: 'garis', corak: '#e8f6ff', ket: 'Memakan plankton dan berenang dalam gerombolan besar.' },
  baronang: { nama: 'Baronang', h: .5, w: '#7c8a3f', p: '#dfe3a5', ekor: 'cagak', pola: 'bintik', corak: '#f4f7c0', ket: 'Herbivora pemakan lamun dan alga. Duri siripnya berbisa.' },
  belanak: { nama: 'Belanak', h: .32, w: '#8fa1ad', p: '#f3f6f8', ekor: 'cagak', pola: 'sisik', corak: '#5f7280', ket: 'Tahan hidup di air tawar, payau, dan laut.' },
  kuwe: { nama: 'Kuwe gerong', h: .54, w: '#66788a', p: '#eef3f6', ekor: 'sabit', gigi: 1, ket: 'Pemangsa kuat yang memburu ikan di laut dangkal.' },

  tuna: { nama: 'Tuna sirip kuning', h: .38, w: '#23539b', p: '#eaf2fa', ekor: 'sabit', warnaEkor: '#ffd02e', ket: 'Perenang cepat yang menempuh jarak sangat jauh. Penangkapannya perlu dibatasi agar tidak habis.' },
  lemuru: { nama: 'Lemuru', h: .3, w: '#3f86a8', p: '#fbf6dc', ekor: 'cagak', pola: 'garis', corak: '#ffd860', ket: 'Pemakan plankton yang kaya omega-3.' },
  kembung: { nama: 'Kembung', h: .37, w: '#2f9a86', p: '#f5fbf8', ekor: 'cagak', pola: 'belang', corak: '#176052', ket: 'Menyaring plankton dengan insangnya, dan menjadi makanan banyak pemangsa.' },
  cakalang: { nama: 'Cakalang', h: .4, w: '#34456f', p: '#e9eef5', ekor: 'sabit', pola: 'garisperut', corak: '#34456f', ket: 'Kerabat tuna dengan garis gelap di perut.' },
  marlin: { nama: 'Marlin', h: .25, w: '#1f3f86', p: '#e6edf7', ekor: 'sabit', paruh: 1, pola: 'belang', corak: '#5f8fe0', ket: 'Salah satu ikan tercepat. Paruhnya dipakai untuk menebas mangsa.' },

  pemancing: { nama: 'Ikan pemancing', h: .62, w: '#6a4a78', p: '#a07bab', ekor: 'bulat', umpan: 1, gigi: 2, ket: 'Umpannya bercahaya karena dihuni bakteri. Ikan betina jauh lebih besar daripada jantan.' },
  kopepoda: { nama: 'Kopepoda', rupa: 'kopepoda', h: .4, w: '#ff7d8e', ket: 'Zooplankton mungil yang menghubungkan fitoplankton dengan ikan.' },
  kapak: { nama: 'Ikan kapak', h: .72, w: '#8fb3c9', p: '#e4f4ff', ekor: 'cagak', pola: 'cahaya', corak: '#7ff4ff', ket: 'Cahaya di perutnya menyamarkan bayangannya dari pemangsa di bawah.' },
  lentera: { nama: 'Ikan lentera', h: .34, w: '#3f5b8f', p: '#7b9ccc', ekor: 'cagak', pola: 'cahaya', corak: '#aaff9e', ket: 'Naik ke permukaan pada malam hari untuk mencari makan, lalu turun lagi pada siang hari.' },
  viper: { nama: 'Ikan viper', h: .23, w: '#3a7078', p: '#74b0b0', ekor: 'cagak', pola: 'cahaya', corak: '#8ff0ff', gigi: 2, panjang: 1, ket: 'Taringnya sangat panjang sehingga tidak muat di dalam mulut.' },
  goblin: { nama: 'Hiu goblin', h: .27, w: '#d391a0', p: '#f8dfe3', ekor: 'hiu', hiu: '#b06a80', moncong: 1, gigi: 1, ket: 'Rahangnya bisa menjulur ke depan untuk menyambar mangsa.' },

  kakap: { nama: 'Kakap putih', h: .4, w: '#7d8f86', p: '#f2f4e4', ekor: 'bulat', pola: 'sisik', corak: '#55665e', ket: 'Hidup di muara dan mangrove. Umumnya dewasa sebagai jantan, lalu banyak yang berubah menjadi betina.' },
  windu: { nama: 'Udang windu', rupa: 'udang', h: .4, w: '#5f8f7a', ket: 'Udang muda tumbuh di antara akar mangrove, lalu pindah ke laut saat dewasa.' },
  sumpit: { nama: 'Ikan sumpit', h: .48, w: '#e9dc9a', p: '#fffbe6', ekor: 'cagak', pola: 'belang', corak: '#2e2a22', ket: 'Menyemburkan air dari mulut untuk menjatuhkan serangga di daun.' },
  kiper: { nama: 'Ikan kiper', h: .7, w: '#8fa05a', p: '#dfe6b0', ekor: 'cagak', pola: 'bintik', corak: '#2f3a1a', ket: 'Tahan hidup di air tawar, payau, dan laut. Duri siripnya berbisa.' },
  bandeng: { nama: 'Bandeng', h: .33, w: '#8fb0c4', p: '#ffffff', ekor: 'cagak', ket: 'Pemakan alga yang sering dibudidayakan di tambak payau.' },
  muara: { nama: 'Buaya muara', rupa: 'buaya', h: .3, w: '#5b6350', ket: 'Reptil terbesar yang masih hidup. Mangrove dan muara adalah tempat berburunya.' },

  belida: { nama: 'Belida', h: .46, w: '#9aa3b5', p: '#eef1f6', ekor: 'bulat', pola: 'bintik', corak: '#3a4256', ket: 'Ikan berpunggung melengkung dari sungai dan danau. Beberapa jenisnya dilindungi di Indonesia.' },
  berudu: { nama: 'Berudu', polos: 1, h: .5, w: '#4a4238', p: '#8f8470', ekor: 'bulat', ket: 'Anak katak, bukan ikan. Bernapas dengan insang sebelum bermetamorfosis.' },
  wader: { nama: 'Wader', h: .32, w: '#cdb566', p: '#fffbe2', ekor: 'cagak', pola: 'garis', corak: '#8d7430', ket: 'Ikan kecil bergerombol yang menyukai air jernih.' },
  betok: { nama: 'Betok', h: .46, w: '#5f7a45', p: '#d8dfa8', ekor: 'bulat', pola: 'sisik', corak: '#33471f', ket: 'Dengan organ labirin, ikan ini bisa merayap di darat untuk mencari air.' },
  tambakan: { nama: 'Tambakan', h: .58, w: '#a9b98c', p: '#f3f5dd', ekor: 'cagak', pola: 'garis', corak: '#6e7d55', ket: 'Dikenal dengan bibirnya yang menjulur seperti berciuman. Makanannya alga dan plankton.' },
  tapah: { nama: 'Ikan tapah', h: .36, w: '#5a5468', p: '#d9d3de', ekor: 'cagak', sungut: 1, gigi: 1, ket: 'Kerabat lele berukuran sangat besar, pemangsa di sungai dan danau Kalimantan.' },

  tenggiri: { nama: 'Tenggiri', h: .27, w: '#4f7ba0', p: '#f3f8fb', ekor: 'sabit', pola: 'belang', corak: '#27476a', panjang: 1, gigi: 1, ket: 'Pemburu ikan kecil, dan bahan pempek serta amplang.' },
  selar: { nama: 'Selar', h: .36, w: '#8fb7a0', p: '#fbfff5', ekor: 'cagak', pola: 'garis', corak: '#f3cf3c', ket: 'Berenang bergerombol di perairan pantai.' },
  bawal: { nama: 'Bawal putih', h: .72, w: '#b9c4cf', p: '#ffffff', ekor: 'cagak', ket: 'Bentuknya pipih seperti ketupat. Salah satu makanannya adalah ubur-ubur.' },
  merah: { nama: 'Kakap merah', h: .46, w: '#e0445a', p: '#ffd9d6', ekor: 'cagak', pola: 'sisik', corak: '#a92238', ket: 'Hidup di dasar berkarang dan bisa berumur puluhan tahun.' },
  martil: { nama: 'Hiu martil', h: .3, w: '#7d8a94', p: '#eef2f4', ekor: 'hiu', hiu: '#5a666f', martil: 1, gigi: 1, ket: 'Kepala lebarnya membantu merasakan listrik lemah dari tubuh mangsa.' },

  antartika: { nama: 'Ikan gigi Antartika', h: .38, w: '#6d6a78', p: '#cfcbd6', ekor: 'bulat', pola: 'belang', corak: '#474452', gigi: 1, ket: 'Darahnya mengandung protein antibeku sehingga tidak membeku di air yang sangat dingin.' },
  krill: { nama: 'Krill', rupa: 'udang', h: .4, w: '#ff7468', ket: 'Mirip udang dan jumlahnya luar biasa banyak. Makanan utama banyak paus, penguin, dan ikan di kutub.' },
  perak: { nama: 'Ikan perak Antartika', h: .25, w: '#c3cfdd', p: '#ffffff', ekor: 'cagak', ket: 'Telurnya mengapung di bawah lapisan es laut.' },
  es: { nama: 'Ikan es', h: .33, w: '#bfe3ec', p: '#ffffff', ekor: 'bulat', pola: 'belang', corak: '#86b9c9', ket: 'Darahnya bening karena tidak punya hemoglobin. Oksigen langsung larut dalam plasmanya.' },
  cumi: { nama: 'Cumi-cumi', rupa: 'cumi', h: .35, w: '#f08aa8', ket: 'Moluska, bukan ikan. Bergerak dengan semburan air dan mempunyai tiga jantung.' },
  weddell: { nama: 'Anjing laut Weddell', rupa: 'anjinglaut', h: .36, w: '#6b7280', ket: 'Mamalia yang bernapas dengan paru-paru. Ia menyelam lama di bawah es untuk berburu ikan.' },

  xifak: { nama: 'Xiphactinus', h: .3, w: '#3f7f8c', p: '#dff0e6', ekor: 'sabit', panjang: 1, gigi: 2, ket: 'Ikan purba sepanjang sekitar 5 meter. Ada fosilnya yang menyimpan ikan Gillicus utuh di dalam perut.' },
  amonit: { nama: 'Amonit', rupa: 'amonit', h: .5, w: '#d9964a', ket: 'Kerabat cumi-cumi yang bercangkang spiral. Punah bersama dinosaurus nonunggas.' },
  apso: { nama: 'Apsopelix', h: .36, w: '#a6b86a', p: '#fbffe2', ekor: 'cagak', pola: 'garis', corak: '#6d7f36', ket: 'Ikan kecil dari zaman Kapur, dikenal hanya dari fosilnya.' },
  enkodus: { nama: 'Enchodus', h: .3, w: '#a5678e', p: '#f3dcea', ekor: 'cagak', gigi: 2, ket: 'Dijuluki ikan haring bertaring karena dua gigi depannya panjang.' },
  gilikus: { nama: 'Gillicus', h: .33, w: '#5d8fc0', p: '#eaf3fb', ekor: 'sabit', pola: 'sisik', corak: '#376493', ket: 'Ikan purba sepanjang hampir 2 meter, mangsa Xiphactinus.' },
  mosa: { nama: 'Mosasaurus', rupa: 'mosa', h: .3, w: '#4c5f87', ket: 'Reptil laut raksasa zaman Kapur, masih berkerabat dengan biawak dan ular.' }
};
/* rantai: empat mangsa dari kecil ke besar, lalu pemangsa yang tidak bisa dimakan */
const PERAIRAN = [
  { id: 'karang', nama: 'Terumbu Karang', ikon: '🪸', ket: 'Jadilah kerapu muda di antara karang warna-warni.', aku: 'kerapu', rantai: ['udang', 'badut', 'kepe', 'kakatua', 'hiuk'], air: ['#46d3ee', '#0b6fa8', '#063a6b'], warna: '#0e7490', ubur: 1 },
  { id: 'sungai', nama: 'Sungai Kalimantan', ikon: '🌿', ket: 'Jadilah toman, pemburu di sungai dan rawa.', aku: 'toman', rantai: ['galah', 'seluang', 'sepat', 'lais', 'buaya'], air: ['#c9b46a', '#7d7a35', '#38401c'], warna: '#4d6b1f', ubur: 0 },
  { id: 'lamun', nama: 'Padang Lamun', ikon: '🌱', ket: 'Jadilah barakuda muda di padang lamun.', aku: 'barakuda', rantai: ['rebon', 'teri', 'baronang', 'belanak', 'kuwe'], air: ['#8df0d8', '#1f9f9a', '#0b5560'], warna: '#0f766e', ubur: 1 },
  { id: 'lepas', nama: 'Laut Lepas', ikon: '🌊', ket: 'Jadilah tuna sirip kuning di laut luas.', aku: 'tuna', rantai: ['teri', 'lemuru', 'kembung', 'cakalang', 'marlin'], air: ['#4aa8f0', '#1650a8', '#081f56'], warna: '#1d4ed8', ubur: 1 },
  { id: 'dalam', nama: 'Laut Dalam', ikon: '🔦', ket: 'Jadilah ikan pemancing di tempat tanpa cahaya matahari.', aku: 'pemancing', rantai: ['kopepoda', 'kapak', 'lentera', 'viper', 'goblin'], air: ['#17396e', '#0a1a44', '#03071c'], warna: '#3730a3', ubur: 1 },
  { id: 'bakau', nama: 'Hutan Mangrove', ikon: '🌳', ket: 'Jadilah kakap putih di antara akar mangrove.', aku: 'kakap', rantai: ['windu', 'sumpit', 'kiper', 'bandeng', 'muara'], air: ['#a9cf9a', '#3f7f68', '#173d36'], warna: '#2f6b3a', ubur: 1 },
  { id: 'danau', nama: 'Danau dan Rawa', ikon: '🪷', ket: 'Jadilah belida di danau yang tenang.', aku: 'belida', rantai: ['berudu', 'wader', 'betok', 'tambakan', 'tapah'], air: ['#a4dcc0', '#3a8a7a', '#123f45'], warna: '#0f6b5c', ubur: 0 },
  { id: 'selat', nama: 'Selat Karimata', ikon: '⛵', ket: 'Jadilah tenggiri di selat antara Kalimantan dan Belitung.', aku: 'tenggiri', rantai: ['teri', 'selar', 'bawal', 'merah', 'martil'], air: ['#7fe0e8', '#1f86b8', '#0c3b70'], warna: '#0b6a99', ubur: 1 },
  { id: 'kutub', nama: 'Laut Antartika', ikon: '🧊', ket: 'Jadilah ikan gigi Antartika di bawah lapisan es.', aku: 'antartika', rantai: ['krill', 'perak', 'es', 'cumi', 'weddell'], air: ['#d8f3ff', '#5aa6d0', '#17456f'], warna: '#33719c', ubur: 1 },
  { id: 'purba', nama: 'Laut Purba', ikon: '🦴', ket: 'Kembali ke zaman Kapur, jutaan tahun yang lalu.', aku: 'xifak', rantai: ['amonit', 'apso', 'enkodus', 'gilikus', 'mosa'], air: ['#ffd49a', '#b5647a', '#3a1f4f'], warna: '#8a3f66', ubur: 1, bersih: 1 }
];
const LEVEL_PERAIRAN = 10, LEVEL_AKHIR = PERAIRAN.length * LEVEL_PERAIRAN;
const SOAL_LEVEL = 5; // paling banyak 5 mutiara per level: 10 level x 5 = 50 soal tiap perairan
const LAUT = { L: 40, D: 24 }; // ukuran perairan; semua jarak memakai satuan yang sama
const BESAR_AKU = [.5, .85, 1.32, 2], BESAR_IKAN = [.36, .68, 1.08, 1.65, 2.5]; // setengah panjang badan
const LAJU_IKAN = [1.5, 1.8, 2, 2.1, 2.3];

const dataIkan_ = () => { const st = load(kunciGame_()) || {}; st.ikanLevel = st.ikanLevel || {}; st.ikanSudah = st.ikanSudah || []; return st; };
const totalIkan_ = st => Math.min(99999, Object.values(st.ikanLevel).reduce((a, x) => a + x.p, 0));
const levelIkanBuka_ = st => { let n = 1; while (st.ikanLevel[n]) n++; return Math.min(n, LEVEL_AKHIR); };
/** aturan satu level: makin tinggi makin gesit pemangsanya. Level ke-5 tiap perairan = Kawanan (mangsa melimpah, pemangsa bertambah),
    level ke-10 = Raja (satu pemangsa raksasa). Poin satu level paling banyak 999 supaya jumlah 100 level tetap di bawah batas server. */
function levelIkan_(n){
  const urut = (n - 1) % LEVEL_PERAIRAN, sulit = (n - 1) / LEVEL_AKHIR * .8, T = PERAIRAN[Math.floor((n - 1) / LEVEL_PERAIRAN) % PERAIRAN.length], kawanan = urut === 4, raja = urut === 9;
  return { n: n, T: T, sulit: sulit, tahap: n === 1 ? 2 : urut < 3 ? 3 : 4, kawanan: kawanan, raja: raja, butuh: Math.round((n === 1 ? 14 : 15 + urut * .35 + sulit * 4) * (kawanan ? 1.3 : 1)),
    puncak: raja || !kawanan && urut < 7 && sulit < .5 ? 1 : 2, ubur: n > 1 ? 1 + Math.round(urut / 6 + sulit * 2) : 0, plastik: n > 2 && !T.bersih ? 1 + Math.round(urut / 6 + sulit * 2) : 0 };
}
/** diambil dari belakang: soal perairan ini yang belum pernah dijawab benar, lalu soal umum, lalu perairan lain, lalu yang sudah */
function antreIkan_(id){
  const s = new Set(dataIkan_().ikanSudah), belum = q => !s.has(sidikSoal_(q[0])), lain = [].concat(...Object.keys(SOAL_PERAIRAN).filter(k => k !== id).map(k => SOAL_PERAIRAN[k]));
  return acak_(SOAL_IKAN.filter(q => !belum(q))).concat(...[lain, SOAL_IKAN_UMUM, SOAL_PERAIRAN[id]].map(b => acak_(b.filter(belum))));
}
function catatSoalIkan_(tanya){
  const st = dataIkan_(), id = sidikSoal_(tanya); if (st.ikanSudah.includes(id)) return;
  st.ikanSudah.push(id);
  const s = new Set(st.ikanSudah);
  if (SOAL_IKAN.every(q => s.has(sidikSoal_(q[0])))) { st.ikanSudah = []; st.ikanTamat = (st.ikanTamat || 0) + 1; }
  store(kunciGame_(), st);
}

/* ---------- Pilih level ---------- */
function pilihIkan(){
  S.game = null;
  const st = dataIkan_(), kini = levelIkanBuka_(st), P = LEVEL_PERAIRAN, bab = [];
  for (let d = 0; d < PERAIRAN.length; d++) {
    const T = PERAIRAN[d], usai = Array.from({ length: P }, (_, i) => st.ikanLevel[d * P + 1 + i]).filter(Boolean).length;
    bab.push(`<details class="im-bab mi-bab" style="--im:${T.warna}" ${Math.ceil(kini / P) === d + 1 ? 'open' : ''}><summary><span aria-hidden="true">${T.ikon}</span> ${T.nama}<small>${usai === P ? 'Tamat' : usai ? 'Sedang berjalan' : d * P < kini ? 'Terbuka' : '🔒'}</small></summary><p class="small muted">${T.ket}</p>
      <div class="im-level">${Array.from({ length: P }, (_, i) => {
        const k = d * P + 1 + i, x = st.ikanLevel[k], buka = k <= kini;
        return `<button ${buka ? '' : 'disabled'} class="${k === kini ? 'kini' : x ? 'usai' : ''}" aria-label="Level ${k}${x ? ', ' + x.b + ' dari 3 bintang' : buka ? '' : ', terkunci'}" onclick="act.ikanLevel(${k})"><b>${buka ? k : '🔒'}</b>${x ? `<small aria-hidden="true">${'★'.repeat(x.b)}<i>${'★'.repeat(3 - x.b)}</i></small>` : `<small>${buka ? 'Main' : k}</small>`}</button>`;
      }).join('')}</div></details>`);
  }
  const temu = Math.min(PERAIRAN.length, Math.ceil(kini / P)), jenis = [...new Set([].concat(...PERAIRAN.map((T, i) => [T.aku].concat(T.rantai).map(j => j + '|' + (i < temu ? 1 : 0)))))];
  const buku = {}; jenis.forEach(k => { const [j, b] = k.split('|'); buku[j] = buku[j] || +b; });
  main.innerHTML = `<div class="g-tebak">${kepalaGame_('Ikan Lapar', `Skor ${totalIkan_(st)}`, '#0369a1')}
    <button class="btn" style="width:100%;min-height:54px;border-radius:14px;margin-bottom:12px" onclick="act.ikanLevel(${kini})">${st.ikanLevel[kini] ? 'Ulangi' : kini > 1 ? 'Lanjut ke' : 'Mulai dari'} Level ${kini}</button>
    <div class="card">${bab.join('')}</div>
    <div class="card"><h2>Buku ikan</h2><div class="im-buku">${Object.keys(buku).map(j => `<div class="${buku[j] ? '' : 'kunci'}"><canvas data-mi="${j}" width="128" height="128" aria-hidden="true"></canvas><span><b>${buku[j] ? JENIS_IKAN[j].nama : '???'}</b><small>${buku[j] ? JENIS_IKAN[j].ket : 'Terbuka di ' + PERAIRAN.find(T => T.aku === j || T.rantai.includes(j)).nama}</small></span></div>`).join('')}</div></div></div>`;
  ikonIkan_();
}
/** menggambar semua kanvas kecil bertanda data-mi */
function ikonIkan_(){
  $$('canvas[data-mi]').forEach(cv => {
    const c = cv.getContext('2d'), n = cv.width; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, n, n);
    gambarIkan_(c, cv.dataset.mi, n / 2, n / 2, n * (JENIS_IKAN[cv.dataset.mi].paruh ? .32 : .4), { t: 0, balik: 1, f: 0 });
  });
}

/* ---------- Bermain ---------- */
function mulaiIkan(n){
  const L = levelIkan_(n), T = L.T, A = JENIS_IKAN[T.aku];
  const G = S.game = { jenis: 'ikan', L: L, T: T, t: 0, w: 0, putar: 0, jeda: true, nyawa: 3, skor: 0, tahap: 1, isi: 0, makan: 0, kombo: 0, komboSampai: 0, benar: 0, gagal: [], temu: {}, soal: antreIkan_(T.id), tanyaKe: 0,
    p: { x: LAUT.L / 2, y: LAUT.D / 2, vx: 0, vy: 0, arah: 1, balik: 1, r: BESAR_AKU[0], kebal: 2.5, sengat: 0, lesat: 0, tunggu: 0, gigit: 0, f: 0 },
    daya: { perisai: 0, gesit: 0, lahap: 0 }, ikan: [], ubur: [], plastik: [], mutiara: null, mutiaraDi: 5, efek: [], kendali: { x: 0, y: 0 }, tombol: {}, tikus: null, kam: null, rapat: 9.5, munculDi: 0 };
  main.innerHTML = `<div class="g-tebak g-ikan bermain">${kepalaGame_(`Level ${n} · ${T.nama}`, '', '#0369a1', '<button aria-label="Jeda" onclick="act.ikanJeda()">❚❚</button>', "act.mainGame('ikan')")}
    <div class="mi-rantai" id="miRantai">${T.rantai.map((j, i) => `<div data-t="${i + 1}"><canvas data-mi="${j}" width="96" height="96" aria-hidden="true"></canvas><small>${JENIS_IKAN[j].nama}</small></div>`).join('')}<div class="mi-tumbuh" role="img" id="miTumbuh"><i></i></div></div>
    <div class="lr-wadah" id="miWadah"><canvas id="miKanvas" aria-label="Perairan tempat ikanmu berenang"></canvas>
      <button class="mi-lesat" id="miLesat" aria-label="Melesat"><b aria-hidden="true">»</b>Melesat</button><div class="lr-tutup im" id="miTutup"></div></div></div>`;
  ikonIkan_();
  const cv = $('#miKanvas'), wadah = $('#miWadah');
  G.ukur = () => {
    if (!cv.isConnected) return;
    G.W = wadah.clientWidth; G.H = wadah.clientHeight; if (!G.W || !G.H) return;
    G.c = siapKanvas_(cv, G.W, G.H); G.fx = []; gambarLaut_(G);
  };
  kendaliIkan_(G, cv);
  hiasLaut_(G); for (let i = 0; i < 40; i++) isiLaut_(G, true);
  const sentuh = matchMedia('(pointer:coarse)').matches;
  tutupIkan_(`<canvas data-mi="${T.aku}" width="200" height="200" class="mi-aku" aria-hidden="true"></canvas><b>${n === 1 ? 'Kamu ' + A.nama.toLowerCase() + ' muda' : `Level ${n} · ${A.nama}`}</b>
    <p>${n === 1 ? 'Makan yang <b>lebih kecil</b> supaya tumbuh. Jauhi yang <b>lebih besar</b>!' : A.ket}</p>
    <p>${sentuh ? 'Geser jari di mana saja untuk berenang. Tombol <b>Melesat</b> untuk kabur atau menyergap.' : 'Arahkan tetikus atau tekan tombol panah untuk berenang. Klik atau spasi untuk melesat.'}</p>
    ${n === 1 ? '<p>Ambil <b>mutiara</b>, jawab soalnya, dan dapatkan kekuatan.</p>' : ''}
    ${L.kawanan ? '<p><b>Level Kawanan!</b> Mangsa melimpah, pemangsa juga bertambah.</p>' : ''}${L.raja ? `<p><b>Awas, Raja ${JENIS_IKAN[T.rantai[4]].nama}!</b> Tubuhnya raksasa dan matanya tajam.</p>` : ''}
    ${L.ubur && T.ubur && n < 5 ? '<p>Awas <b>ubur-ubur</b>, sengatannya membuatmu lambat.</p>' : ''}${L.plastik && n < 9 ? '<p>Jangan telan <b>kantong plastik</b>!</p>' : ''}
    <button class="btn im-mulai" onclick="act.ikanLanjut()">Mulai</button>`);
  ikonIkan_(); segarIkan_(); G.ukur();
}
function tutupIkan_(isi){ const t = $('#miTutup'); t.hidden = false; t.innerHTML = `<div>${isi}</div>`; t.scrollTop = 0; }
/** jari: seret dari titik mana pun; tetikus: ikan mengikuti penunjuk */
function kendaliIkan_(G, cv){
  const letak = e => { const k = cv.getBoundingClientRect(); return [(e.clientX - k.left) / k.width * G.W, (e.clientY - k.top) / k.height * G.H]; };
  let jari = null;
  cv.onpointerdown = e => {
    e.preventDefault(); if (e.pointerType === 'mouse') { G.tikus = letak(e); act.ikanLesat(); return; }
    if (jari !== null) return act.ikanLesat(); // jari kedua = melesat
    jari = e.pointerId; try { cv.setPointerCapture(jari); } catch (x) { /* jari sudah terangkat */ }
    G.tikus = null; G.tuas = letak(e).concat(letak(e));
  };
  cv.onpointermove = e => {
    if (e.pointerType === 'mouse') { G.tikus = letak(e); return; }
    if (e.pointerId !== jari || !G.tuas) return;
    const [x, y] = letak(e), t = G.tuas; t[2] = x; t[3] = y;
    const dx = x - t[0], dy = y - t[1], d = Math.hypot(dx, dy); if (d > 60) { t[0] = x - dx / d * 60; t[1] = y - dy / d * 60; } // pangkal tuas ikut terseret
  };
  cv.onpointerup = cv.onpointercancel = e => { if (e.pointerId === jari) { jari = null; G.tuas = null; } };
  cv.onpointerleave = e => { if (e.pointerType === 'mouse') G.tikus = null; };
  const b = $('#miLesat'); b.onpointerdown = e => { e.preventDefault(); act.ikanLesat(); }; b.onclick = e => { if (!e.detail) act.ikanLesat(); };
}
function arahKendali_(G){
  const k = G.tombol, x = (k.kanan ? 1 : 0) - (k.kiri ? 1 : 0), y = (k.bawah ? 1 : 0) - (k.atas ? 1 : 0);
  if (x || y) { const d = Math.hypot(x, y); return [x / d, y / d]; }
  if (G.tuas) { const dx = G.tuas[2] - G.tuas[0], dy = G.tuas[3] - G.tuas[1], d = Math.hypot(dx, dy); return d < 5 ? [0, 0] : [dx / d * Math.min(1, d / 42), dy / d * Math.min(1, d / 42)]; }
  if (G.tikus && G.kam) { const dx = G.tikus[0] / G.u + G.kam.x - G.p.x, dy = G.tikus[1] / G.u + G.kam.y - G.p.y, d = Math.hypot(dx, dy), a = G.p.r * .5; return d < a ? [0, 0] : [dx / d * Math.min(1, (d - a) / 1.6), dy / d * Math.min(1, (d - a) / 1.6)]; }
  return [0, 0];
}

/* ---------- Isi perairan ---------- */
const besarAku_ = G => { const a = BESAR_AKU[G.tahap - 1]; return a * (1 + .22 * Math.min(1, G.isi / G.L.butuh)); };
/** muncul dari luar layar, supaya tidak ada ikan yang tiba-tiba ada di depan mata */
function letakMuncul_(G, r){
  const K = G.kam || { x: G.p.x - 8, y: G.p.y - 8, l: 16, t: 16 }, kiri = K.x - r * 1.4 - .5, kanan = K.x + K.l + r * 1.4 + .5;
  let k = Math.random() < .5; if (kiri < -3) k = false; else if (kanan > LAUT.L + 3) k = true;
  return [k ? kiri : kanan, Math.max(r + .5, Math.min(LAUT.D - 1.6 - r, G.p.y + (Math.random() - .5) * K.t * 1.5)), k ? 1 : -1];
}
function ikanBaru_(G, tk, awal, dekat){
  const r = BESAR_IKAN[tk - 1] * (.93 + Math.random() * .14); let [x, y, arah] = letakMuncul_(G, r);
  if (awal) { do { x = dekat ? G.p.x + (Math.random() - .5) * 10 : Math.random() * LAUT.L; y = dekat ? G.p.y + (Math.random() - .5) * 12 : 1 + Math.random() * (LAUT.D - 3); } while (Math.hypot(x - G.p.x, y - G.p.y) < (tk <= G.tahap ? 2.5 : 5.5) + r); arah = Math.random() < .5 ? 1 : -1; }
  const n = tk === 1 ? 3 + Math.floor(Math.random() * 4) : tk === 2 && G.tahap > 1 ? 1 + Math.floor(Math.random() * 3) : 1;
  const raja = tk === 5 && G.L.raja;
  for (let i = 0; i < n; i++) G.ikan.push({ raja: raja, tk: tk, j: G.T.rantai[tk - 1], r: r * (raja ? 1.35 : n > 1 ? .92 + Math.random() * .14 : 1), x: x - arah * (i ? .5 + Math.random() * n * .5 : 0), y: Math.max(.6, Math.min(LAUT.D - 1.4, y + (i ? (Math.random() - .5) * n * .55 : 0))), arah: arah, balik: arah, vx: 0, vy: 0, f: Math.random() * 6, laju: LAJU_IKAN[tk - 1] * (.8 + Math.random() * .4), ay: 0, belok: 1 + Math.random() * 4, kejar: 0, lelah: 1 + Math.random() * 2, buka: 0 });
}
function isiLaut_(G, awal){
  const n = [0, 0, 0, 0, 0, 0]; G.ikan.forEach(f => n[f.tk]++);
  const s = G.tahap, L = G.L, target = [0, 0, 0, 0, 0, 0];
  for (let t = 1; t <= 4; t++) target[t] = t === s ? (L.kawanan ? 40 : 24) : t < s ? 9 : t === s + 1 ? 3 + Math.round(L.sulit) : t === s + 2 ? 1 : 0;
  target[5] = L.puncak;
  // layar jangan sampai kosong dari mangsa
  const K = G.kam || { x: G.p.x - 5, y: G.p.y - 7, l: 10, t: 14 }, dekat = G.ikan.filter(f => f.tk <= s && f.x > K.x - 2 && f.x < K.x + K.l + 2 && f.y > K.y && f.y < K.y + K.t).length;
  if (dekat < 5 && G.ikan.length < 100) ikanBaru_(G, s, awal, true);
  for (let t = 1; t <= 5; t++) if (n[t] < target[t]) { ikanBaru_(G, t, awal); break; }
  if (G.T.ubur && G.ubur.length < L.ubur) G.ubur.push({ x: Math.random() * LAUT.L, y: LAUT.D + 1, r: .75 + Math.random() * .35, f: Math.random() * 6 });
  if (G.plastik.length < L.plastik) G.plastik.push({ x: Math.random() * LAUT.L, y: -1.5 - Math.random() * 4, r: .8, f: Math.random() * 6 });
}

/* ---------- Satu langkah permainan ---------- */
function langkahIkan_(G, dt){
  const p = G.p, L = G.L, D = G.daya; G.t += dt;
  ['kebal', 'sengat', 'lesat', 'tunggu', 'gigit'].forEach(k => p[k] = Math.max(0, p[k] - dt)); Object.keys(D).forEach(k => D[k] = Math.max(0, D[k] - dt));
  if (G.kombo && G.t > G.komboSampai) G.kombo = 0;
  // ikan pemain
  const [ax, ay] = arahKendali_(G), laju = (p.lesat ? 13 : 5.4) * (p.sengat ? .4 : 1) * (D.gesit ? 1.35 : 1), h = Math.min(1, dt * (p.lesat ? 14 : 6));
  let mx = ax, my = ay; if (p.lesat && Math.hypot(ax, ay) < .3) { mx = p.arah; my = 0; } else if (p.lesat) { const d = Math.hypot(ax, ay); mx /= d; my /= d; }
  p.vx += (mx * laju - p.vx) * h; p.vy += (my * laju - p.vy) * h;
  p.r += (besarAku_(G) - p.r) * Math.min(1, dt * 4);
  p.x = Math.max(p.r, Math.min(LAUT.L - p.r, p.x + p.vx * dt)); p.y = Math.max(p.r * .6 + .2, Math.min(LAUT.D - .9 - p.r * .4, p.y + p.vy * dt));
  if (Math.hypot(p.vx, p.vy) > 2.5 && G.t > (G.renangDi || 0)) { G.renangDi = G.t + .5; bunyi('renang'); }
  if (Math.abs(p.vx) > .5) p.arah = Math.sign(p.vx); p.balik += (p.arah - p.balik) * Math.min(1, dt * 12);
  // penghuni perairan
  let dekatMangsa = false; const kejarLaju = 2.8 + L.sulit * .9;
  G.ikan.forEach(f => {
    const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy) || .01, mangsa = f.tk <= G.tahap; let vx = f.arah * f.laju, vy = f.ay;
    if ((f.belok -= dt) <= 0) { f.belok = 1.5 + Math.random() * 3.5; f.ay = (Math.random() - .5) * 1.3; if (f.tk > 2 && Math.random() < .12) f.arah *= -1; }
    f.lelah = Math.max(0, f.lelah - dt);
    if (mangsa) {
      if (d < 2 + p.r * 1.4 && !p.kebal) { const cepat = 2.6 + f.tk * .25 + L.sulit * .4; vx = -dx / d * cepat; vy = -dy / d * cepat; if (Math.abs(vx) > .4) f.arah = Math.sign(vx); }
      f.kejar = 0;
    } else {
      const lihat = f.tk === 5 ? 4 + G.tahap * .8 + L.sulit + (f.raja ? 2 : 0) : 2.4 + f.r + L.sulit * .5;
      if (f.kejar) { f.kejar = Math.max(0, f.kejar - dt); if (!f.kejar || p.kebal || d > lihat * 1.5) { f.kejar = 0; f.lelah = 3.8 - L.sulit; } }
      else if (!f.lelah && !p.kebal && d < lihat && dx * f.arah > 0) f.kejar = f.tk === 5 ? 1.8 + L.sulit * .8 : 1.1;
      if (f.kejar) { const v = f.tk === 5 ? kejarLaju : kejarLaju * .85; vx = dx / d * v; vy = dy / d * v; if (Math.abs(dx) > .3) f.arah = Math.sign(dx); }
    }
    if (f.y < 1 + f.r * .4 && vy < 0 || f.y > LAUT.D - 1.6 - f.r * .4 && vy > 0) { vy = 0; f.ay *= -1; }
    f.vx += (vx - f.vx) * Math.min(1, dt * 4); f.vy += (vy - f.vy) * Math.min(1, dt * 4); f.x += f.vx * dt; f.y += f.vy * dt; f.balik += (f.arah - f.balik) * Math.min(1, dt * 9);
    f.buka = f.kejar && d < f.r * 1.9 + p.r ? 1 : 0;
    // mulut bertemu badan
    if (mangsa) {
      const m = Math.min(Math.hypot(f.x - p.x - p.arah * p.r * .55, f.y - p.y), d * 1.25); if (m < p.r * 1.6 + f.r) dekatMangsa = true;
      if (m < p.r * .55 + f.r * .5) { f.mati = 1; telanIkan_(G, f); }
    } else if (!p.kebal && Math.hypot(p.x - f.x - f.arah * f.r * .62, p.y - f.y) < f.r * .34 + p.r * .45) {
      if (D.perisai) { D.perisai = 0; p.kebal = 1.5; f.kejar = 0; f.lelah = 4; f.arah *= -1; bunyi('perisai'); tulisIkan_(G, 'Perisai pecah!', p.x, p.y, '#a5f3fc'); G.acara = 'luka'; }
      else lukaIkan_(G, f);
    }
  });
  p.siap = dekatMangsa;
  G.ikan = G.ikan.filter(f => !f.mati && f.x > -6 && f.x < LAUT.L + 6 && Math.abs(f.x - p.x) < 34);
  // ubur-ubur dan kantong plastik
  G.ubur = G.ubur.filter(u => {
    u.f += dt; u.y -= (.35 + .3 * Math.max(0, Math.sin(u.f * 2.2))) * dt; u.x += Math.sin(u.f * .6) * .25 * dt;
    if (!p.kebal && !p.sengat && !D.perisai && Math.hypot(u.x - p.x, u.y + u.r * .3 - p.y) < u.r * .8 + p.r * .45) { p.sengat = 2; G.kombo = 0; bunyi('sengat'); tulisIkan_(G, 'Tersengat!', p.x, p.y, '#f5d0fe'); G.acara = 'sengat'; }
    return u.y > -2;
  });
  G.plastik = G.plastik.filter(u => {
    u.f += dt; u.y += .55 * dt; u.x += Math.sin(u.f) * .4 * dt;
    if (!p.kebal && Math.hypot(u.x - p.x, u.y - p.y) < u.r * .6 + p.r * .5) { G.isi = Math.max(0, G.isi - 2); G.kombo = 0; G.plastikTelan = 1; bunyi('plastik'); tulisIkan_(G, 'Plastik bukan makanan!', p.x, p.y, '#fecaca'); G.acara = 'luka'; return false; }
    return u.y < LAUT.D + 1;
  });
  // mutiara berisi soal
  if (!G.mutiara && G.tanyaKe < SOAL_LEVEL && G.t > G.mutiaraDi) {
    const s = Math.random() * 6.28; G.mutiara = { x: Math.max(1.5, Math.min(LAUT.L - 1.5, p.x + Math.cos(s) * 5)), y: Math.max(1.5, Math.min(LAUT.D - 2.5, p.y + Math.sin(s) * 4)), sisa: 16, f: 0 };
  }
  if (G.mutiara) {
    const m = G.mutiara; m.f += dt; m.sisa -= dt;
    if (Math.hypot(m.x - p.x, m.y - p.y) < p.r * .7 + .7) { G.mutiara = null; G.mutiaraDi = G.t + 7; G.tanya = true; G.tanyaKe++; }
    else if (m.sisa <= 0) { G.mutiara = null; G.mutiaraDi = G.t + 3; }
  }
  if ((G.munculDi -= dt) <= 0) { G.munculDi = .3; isiLaut_(G); }
  G.efek = G.efek.filter(e => (e.t += dt) < 1.1);
  if (G.kejut) G.kejut = Math.max(0, G.kejut - dt);
}
function tulisIkan_(G, teks, x, y, w){ G.efek.push({ teks: teks, x: x, y: y, w: w || '#fde047', t: 0 }); }
function telanIkan_(G, f){
  G.kombo++; G.komboSampai = G.t + 1.7; G.makan++; G.p.gigit = .16; bunyi('kunyah', { n: G.kombo }); G.temu[f.j] = 1;
  const kali = Math.min(5, 1 + Math.floor(G.kombo / 4)), poin = f.tk * 2 * kali; G.skor += poin;
  G.isi += (f.tk === G.tahap ? 1 : .4) * (G.daya.lahap ? 2 : 1);
  tulisIkan_(G, '+' + poin + (kali > 1 ? ' ×' + kali : ''), f.x, f.y, kali > 1 ? '#fb923c' : '#fde047'); (G.pecah = G.pecah || []).push([f.x, f.y, JENIS_IKAN[f.j].w, f.r]);
  if (G.isi < G.L.butuh) return;
  if (G.tahap >= G.L.tahap) { G.menang = true; return; }
  G.tahap++; G.isi = 0; bunyi('tumbuh'); G.p.kebal = Math.max(G.p.kebal, 1.2); G.kejut = .5; const pulih = G.nyawa < 3; if (pulih) G.nyawa++;
  tulisIkan_(G, 'Tumbuh besar!' + (pulih ? ' +1 ♥' : ''), G.p.x, G.p.y - G.p.r, '#86efac');
}
function lukaIkan_(G, f){
  G.nyawa--; G.kombo = 0; bunyi('luka'); G.isi = Math.max(0, G.isi - 2); G.temu[f.j] = 1; G.pemangsa = JENIS_IKAN[f.j].nama; G.acara = 'luka';
  G.p.kebal = 3; G.p.sengat = 0; f.kejar = 0; f.lelah = 5; f.arah *= -1; tulisIkan_(G, 'Digigit ' + G.pemangsa.toLowerCase() + '!', G.p.x, G.p.y, '#fecaca');
  G.ikan.forEach(x => { if (x.kejar) { x.kejar = 0; x.lelah = 3; } });
}
function jalankanIkan_(G){ G.jeda = false; G.w = 0; const id = ++G.putar; $('#miTutup').hidden = true; requestAnimationFrame(w => putarIkan_(G, w, id)); }
function putarIkan_(G, w, id){
  if (S.game !== G || G.jeda || id !== G.putar || !$('#miKanvas')) return;
  const dt = Math.min(.05, (w - (G.w || w)) / 1000); G.w = w; awasLaju_(G, dt);
  if ($('#dlg').hidden) langkahIkan_(G, dt);
  gambarLaut_(G); segarIkan_();
  if (G.menang) return selesaiIkan_(true);
  if (G.nyawa <= 0) return selesaiIkan_(false);
  if (G.tanya) { bunyi('mutiara'); G.tanya = false; G.jeda = true; return soalIkan_(); }
  requestAnimationFrame(x => putarIkan_(G, x, id));
}
/** keterangan, rantai makanan, dan bilah tumbuh di atas kanvas; DOM hanya disentuh bila berubah */
function segarIkan_(){
  const G = S.game, ket = `<span aria-label="${G.nyawa} nyawa">${'♥'.repeat(Math.max(0, G.nyawa))}<span style="opacity:.35">${'♥'.repeat(3 - Math.max(0, G.nyawa))}</span></span> · ${G.skor} poin`;
  if (G.ketLama !== ket) { G.ketLama = ket; $('#gKet').innerHTML = ket; }
  if (G.tahapLama !== G.tahap) { G.tahapLama = G.tahap; $$('#miRantai>[data-t]').forEach(b => { const ya = +b.dataset.t <= G.tahap; b.className = ya ? 'bisa' : ''; b.setAttribute('aria-label', JENIS_IKAN[G.T.rantai[b.dataset.t - 1]].nama + (ya ? ': bisa dimakan' : ': berbahaya')); }); }
  const isi = Math.round((G.tahap - 1 + Math.min(1, G.isi / G.L.butuh)) / G.L.tahap * 100); if (G.isiLama !== isi) { G.isiLama = isi; const b = $('#miTumbuh'); b.firstElementChild.style.width = isi + '%'; b.setAttribute('aria-label', 'Tumbuh ' + isi + '%'); }
  const siap = !G.p.tunggu; if (G.siapLama !== siap) { G.siapLama = siap; $('#miLesat').classList.toggle('siap', siap); }
}
function soalIkan_(){
  const G = S.game; if (!G.soal.length) G.soal = antreIkan_(G.T.id);
  const q = G.soal.pop(), p = acak_(q.slice(1)); G.q = { t: q[0], p: p, b: p.indexOf(q[1]) }; G.tuas = null; G.tombol = {};
  tutupIkan_(`<small>Mutiara! Jawab benar untuk mendapat kekuatan</small><b class="im-tanya">${esc(q[0])}</b>${p.map((x, i) => `<button class="btn im-jawab" onclick="act.ikanJawab(${i})">${esc(x)}</button>`).join('')}`);
}
const DAYA_IKAN = { perisai: ['Perisai', 'menahan satu gigitan', 10], gesit: ['Gesit', 'berenang lebih cepat', 7], lahap: ['Lahap', 'tumbuh dua kali lebih cepat', 7] };
function selesaiIkan_(menang){
  const G = S.game, n = G.L.n, st = dataIkan_(), lama = st.ikanLevel[n], semula = totalIkan_(st); S.game = null;
  if (menang) {
    const poin = Math.min(999, G.skor + G.nyawa * 25);
    st.ikanLevel[n] = { b: Math.max(G.nyawa, lama ? lama.b : 0), p: Math.max(poin, lama ? lama.p : 0) }; store(kunciGame_(), st);
  }
  const total = totalIkan_(st), naik = total - semula; catatGame_('ikan', total); bunyi(menang ? 'menang' : 'kalah');
  const akhir = n >= LEVEL_AKHIR, T = akhir ? G.T : levelIkan_(n + 1).T, pindah = menang && T !== G.T, temu = G.T.rantai.filter(j => G.temu[j]);
  window.scrollTo(0, 0); if (menang) rayakan_();
  main.innerHTML = `<div class="selesai"><div class="card">${bintangBesar_(menang ? G.nyawa : 0)}<h2 style="font-size:24px">${menang ? (akhir ? 'Hebat, semua level selesai!' : `Level ${n} selesai!`) : 'Kamu dimakan ' + G.pemangsa.toLowerCase()}</h2>
      <div>${G.makan} hewan dimakan${G.benar ? ` · ${G.benar} soal benar` : ''}${menang ? '' : '. Coba lagi, jaga jarak dari yang lebih besar!'}</div>
      <div class="small muted" style="margin-top:6px">${naik ? `<b style="color:var(--ok)">+${naik} poin</b> · ` : ''}Skor totalmu ${total}</div>
      ${pindah ? `<p style="margin:10px 0 0">Berikutnya: <b>${T.nama}</b> ${T.ikon}</p>` : ''}</div>
    ${G.plastikTelan ? '<div class="card" style="text-align:left"><b>Kantong plastik</b><p class="small" style="margin:6px 0 0">Hewan laut sering menelan plastik karena mirip ubur-ubur. Perutnya terasa penuh padahal tidak mendapat gizi. Kurangi plastik dan buang sampah pada tempatnya.</p></div>' : ''}
    ${daftarIstilah_('Pelajari lagi', G.gagal)}
    ${menang && !akhir ? `<button class="btn" style="width:100%;min-height:52px;border-radius:14px" onclick="act.ikanLevel(${n + 1})">Lanjut ke Level ${n + 1}</button>` : ''}
    <button class="btn ${menang && !akhir ? 'sec' : ''}" style="width:100%;min-height:48px;border-radius:14px;margin-top:10px" onclick="act.ikanLevel(${n})">${menang ? 'Ulangi' : 'Coba lagi'} Level ${n}</button>
    <button class="btn sec" style="width:100%;min-height:48px;border-radius:14px;margin:10px 0" onclick="act.mainGame('ikan')">Pilih level</button>
    ${daftarIstilah_('Hewan yang kamu temui', temu.map(j => [JENIS_IKAN[j].nama, JENIS_IKAN[j].ket]))}</div>`;
}

/* ================= Gambar ================= */
/* Badan digambar sekali ke kanvas kecil lalu ditempel. Ekor terpisah supaya bisa mengibas. */
let STIKER_IKAN = {};
function stiker_(kunci, px, gambar){
  const R = px > 105 ? 160 : px > 52 ? 96 : px > 24 ? 48 : 24, k = kunci + R; let v = STIKER_IKAN[k];
  if (!v) { v = STIKER_IKAN[k] = document.createElement('canvas'); v.width = v.height = Math.ceil(R * 3.4); const q = v.getContext('2d'); q.translate(v.width / 2, v.height / 2); q.scale(R, R); q.lineJoin = q.lineCap = 'round'; gambar(q); }
  return v;
}
/** o: t, f, balik = arah hadap (-1 sampai 1), miring, buka = mulut, aku, cepat */
function gambarIkan_(c, j, x, y, r, o){
  const A = JENIS_IKAN[j], px = r * (o.dpr || 1), l = r * 1.7, sx = Math.abs(o.balik) < .15 ? (o.balik < 0 ? -.15 : .15) : o.balik, kibas = Math.sin((o.t * (o.cepat ? 17 : 8)) + o.f);
  c.save(); c.translate(x, y); c.scale(sx, 1); if (o.miring) c.rotate(o.miring);
  if (!A.rupa) { const a = -.6 * r; c.save(); c.translate(a, 0); c.scale(.8 + kibas * .24, 1); c.translate(-a, 0); c.drawImage(stiker_(j + 'e' + (o.aku ? 1 : 0), px, q => ekorIkan_(q, A, o.aku)), -l, -l, l * 2, l * 2); c.restore(); }
  else if (A.rupa !== 'buaya' && A.rupa !== 'mosa') c.rotate(kibas * .08);
  c.drawImage(stiker_(j + 'b' + (o.buka ? 1 : 0) + (o.aku ? 1 : 0), px, q => (A.rupa ? RUPA_IKAN[A.rupa] : badanIkan_)(q, A, o.buka, o.aku)), -l, -l, l * 2, l * 2);
  c.restore();
}
const tegak_ = (q, h, a, b) => { const g = q.createLinearGradient(0, -h, 0, h); g.addColorStop(0, terang_(a, .18)); g.addColorStop(.45, a); g.addColorStop(.8, b); g.addColorStop(1, gelap_(b, .18)); return g; };
/** isi dan garis tepi; ikan pemain bertepi putih supaya mudah ditemukan */
function tepi_(q, jalur, isi, garis, aku, tebal){
  if (aku) { q.beginPath(); jalur(q); q.strokeStyle = '#ffffff'; q.lineWidth = .17; q.stroke(); }
  q.beginPath(); jalur(q); q.fillStyle = isi; q.fill(); q.strokeStyle = garis; q.lineWidth = tebal || .05; q.stroke();
}
function ekorIkan_(q, A, aku){
  const w = A.hiu ? A.w : A.warnaEkor || gelap_(A.w, .12), h = Math.max(.3, A.h * .85), g = gelap_(A.w, .55);
  const bentuk = {
    bulat: k => { k.moveTo(-.52, -.08); k.quadraticCurveTo(-.8, -h * .95, -1.05, -h * .6); k.quadraticCurveTo(-1.2, 0, -1.05, h * .6); k.quadraticCurveTo(-.8, h * .95, -.52, .08); k.closePath(); },
    cagak: k => { k.moveTo(-.52, -.07); k.quadraticCurveTo(-.8, -h * .55, -1.15, -h); k.quadraticCurveTo(-1, -h * .3, -.86, 0); k.quadraticCurveTo(-1, h * .3, -1.15, h); k.quadraticCurveTo(-.8, h * .55, -.52, .07); k.closePath(); },
    sabit: k => { k.moveTo(-.52, -.06); k.quadraticCurveTo(-.74, -h * .5, -1.12, -h * 1.25); k.quadraticCurveTo(-.82, -h * .3, -.8, 0); k.quadraticCurveTo(-.82, h * .3, -1.12, h * 1.25); k.quadraticCurveTo(-.74, h * .5, -.52, .06); k.closePath(); },
    hiu: k => { k.moveTo(-.52, -.06); k.quadraticCurveTo(-.8, -.2, -1.2, -.62); k.quadraticCurveTo(-1, -.12, -.88, .02); k.quadraticCurveTo(-.95, .2, -1.04, .34); k.quadraticCurveTo(-.7, .2, -.52, .07); k.closePath(); }
  }[A.ekor];
  tepi_(q, bentuk, w, g, aku);
  q.save(); q.beginPath(); bentuk(q); q.clip(); q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = .03; for (let i = -2; i <= 2; i++) { q.beginPath(); q.moveTo(-.6, i * .02); q.lineTo(-1.2, i * h * .42); q.stroke(); }
  if (A.hiu) { q.fillStyle = A.hiu; q.beginPath(); q.arc(-1.2, -.62, .2, 0, 7); q.arc(-1.05, .36, .12, 0, 7); q.fill(); } q.restore();
}
function badanIkan_(q, A, buka, aku){
  const h = A.h, g = gelap_(A.w, .55), sirip = A.warnaEkor || gelap_(A.w, .1), n = A.panjang ? .75 : .45; // n: letak bagian badan yang paling tebal
  const atas = k => k.bezierCurveTo(n + .15, -h * 1.12, .05, -h * 1.25, -.62, -.09), bawah = k => k.bezierCurveTo(.05, h * 1.25, n + .1, h * 1.12, .86, h * .5);
  const badan = buka ? k => { k.moveTo(.9, -h * .5); atas(k); k.lineTo(-.62, .09); bawah(k); k.quadraticCurveTo(.62, h * .25, .5, .02); k.quadraticCurveTo(.66, -h * .28, .9, -h * .5); k.closePath(); }
    : k => { k.moveTo(1, .02); k.quadraticCurveTo(.9, -h * .5, .7, -h * .72); k.bezierCurveTo(.4, -h * 1.12, .0, -h * 1.15, -.62, -.09); k.lineTo(-.62, .09); k.bezierCurveTo(.0, h * 1.15, .4, h * 1.12, .7, h * .72); k.quadraticCurveTo(.9, h * .5, 1, .02); k.closePath(); };
  if (A.moncong) tepi_(q, k => { k.moveTo(.6, -h * .75); k.quadraticCurveTo(1.1, -h * .9, 1.35, -h * .55); k.quadraticCurveTo(1.1, -h * .25, .7, -h * .1); k.closePath(); }, A.w, g, aku);
  if (A.paruh) tepi_(q, k => { k.moveTo(.7, -h * .5); k.quadraticCurveTo(1.1, -.06, 1.62, -.07); k.quadraticCurveTo(1.1, .06, .8, .08); k.closePath(); }, gelap_(A.w, .25), g, aku);
  if (A.umpan) { q.strokeStyle = aku ? '#fff' : g; q.lineWidth = .06; q.beginPath(); q.moveTo(.3, -h * .85); q.quadraticCurveTo(.55, -1.35, 1.12, -.92); q.stroke(); const s = q.createRadialGradient(1.14, -.86, 0, 1.14, -.86, .42); s.addColorStop(0, '#fffff0'); s.addColorStop(.25, '#d9ff7a'); s.addColorStop(1, 'rgba(180,255,90,0)'); q.fillStyle = s; q.beginPath(); q.arc(1.14, -.86, .42, 0, 7); q.fill(); }
  // sirip punggung dan sirip dubur
  if (A.hiu) { tepi_(q, k => { k.moveTo(.2, -h * .8); k.quadraticCurveTo(.02, -h * 1.7, -.2, -h * 2.05); k.quadraticCurveTo(-.16, -h * 1.2, -.25, -h * .6); k.closePath(); }, A.w, g, aku); q.fillStyle = A.hiu; q.beginPath(); q.moveTo(-.055, -h * 1.75); q.lineTo(-.2, -h * 2.05); q.lineTo(-.175, -h * 1.5); q.closePath(); q.fill(); }
  else if (!A.polos) {
    const t = A.panjang ? .32 : .3; tepi_(q, k => { k.moveTo(.32, -h * .82); k.quadraticCurveTo(.1, -h - t, -.22, -h * .72 - t * .72); k.quadraticCurveTo(-.4, -h * .3 - .16, -.48, -h * .18); k.closePath(); }, sirip, g, aku);
    tepi_(q, k => { k.moveTo(.0, h * .85); k.quadraticCurveTo(-.12, h + .22, -.3, h * .66 + .2); k.quadraticCurveTo(-.4, h * .3 + .1, -.46, h * .2); k.closePath(); }, sirip, g, aku);
  }
  if (aku) { q.beginPath(); badan(q); q.strokeStyle = '#fff'; q.lineWidth = .17; q.stroke(); }
  if (buka) { q.fillStyle = '#5b1024'; q.beginPath(); q.moveTo(.88, -h * .5); q.lineTo(.4, 0); q.lineTo(.84, h * .5); q.quadraticCurveTo(.78, 0, .88, -h * .5); q.fill(); }
  q.beginPath(); badan(q); q.fillStyle = tegak_(q, h, A.w, A.p || A.w); q.fill();
  // corak
  q.save(); q.clip(); q.strokeStyle = q.fillStyle = A.corak || '#fff';
  if (A.pola === 'pita') { [[.3, .15], [-.16, .17], [-.56, .1]].forEach(([x, l]) => { q.strokeStyle = '#1c1210'; q.lineWidth = l + .07; q.beginPath(); q.moveTo(x, -h * 1.2); q.quadraticCurveTo(x + .12, 0, x, h * 1.2); q.stroke(); q.strokeStyle = A.corak; q.lineWidth = l; q.stroke(); }); }
  else if (A.pola === 'bintik') { q.globalAlpha = .75; [[.2, -.5, .05], [.02, -.1, .06], [-.15, -.55, .05], [-.28, 0, .05], [.15, .3, .05], [-.05, .5, .05], [-.42, -.2, .04], [.35, .05, .04], [-.3, .4, .04]].forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y * h, r, 0, 7); q.fill(); }); }
  else if (A.pola === 'belang') { q.globalAlpha = .6; q.lineWidth = .07; for (let x = -.5; x < .42; x += .17) { q.beginPath(); q.moveTo(x, -h * 1.1); q.quadraticCurveTo(x + .06, -h * .4, x - .02, h * .1); q.stroke(); } }
  else if (A.pola === 'garis') { q.globalAlpha = .8; q.lineWidth = h * .3; q.beginPath(); q.moveTo(-.65, 0); q.quadraticCurveTo(0, -h * .12, .5, -h * .08); q.stroke(); }
  else if (A.pola === 'garisperut') { q.globalAlpha = .7; q.lineWidth = .035; [.3, .52, .74].forEach(y => { q.beginPath(); q.moveTo(-.5, y * h * .5); q.quadraticCurveTo(0, y * h * 1.15, .45, y * h); q.stroke(); }); }
  else if (A.pola === 'sisik') { q.globalAlpha = .55; q.lineWidth = .03; for (let x = -.5; x < .4; x += .15) for (let y = -.8; y < .8; y += .32) { q.beginPath(); q.arc(x + (Math.round(y / .32) % 2 ? .07 : 0), y * h, .08, -1.4, 1.4); q.stroke(); } }
  else if (A.pola === 'mata') { q.lineWidth = .16; q.beginPath(); q.moveTo(.62, -h * 1.1); q.lineTo(.52, h * 1.1); q.stroke(); q.beginPath(); q.arc(-.34, -h * .28, .1, 0, 7); q.fill(); q.strokeStyle = '#fff'; q.lineWidth = .035; q.stroke(); q.strokeStyle = 'rgba(200,120,0,.5)'; q.lineWidth = .03; for (let x = -.3; x < .4; x += .16) { q.beginPath(); q.moveTo(x, -h); q.lineTo(x + .2, h); q.stroke(); } }
  else if (A.pola === 'cahaya') for (let x = -.45; x < .6; x += .15) { const y = h * (.62 - Math.abs(x - .1) * .5); q.globalAlpha = .4; q.beginPath(); q.arc(x, y, .06, 0, 7); q.fill(); q.globalAlpha = 1; q.beginPath(); q.arc(x, y, .028, 0, 7); q.fill(); }
  q.globalAlpha = 1; q.fillStyle = 'rgba(255,255,255,.4)'; q.beginPath(); q.ellipse(.18, -h * .66, .34, h * .13, .06, 0, 7); q.fill(); q.restore();
  q.beginPath(); badan(q); q.strokeStyle = g; q.lineWidth = .05; q.stroke();
  // insang
  q.strokeStyle = bening_(g, .7); q.lineWidth = .035;
  if (A.hiu) [.3, .24, .18].forEach(x => { q.beginPath(); q.moveTo(x, -h * .3); q.lineTo(x - .03, h * .25); q.stroke(); }); else { q.beginPath(); q.arc(.2, 0, h * .55, -1, 1); q.stroke(); }
  // sirip dada
  if (!A.polos) tepi_(q, k => { k.moveTo(.18, h * .3); k.quadraticCurveTo(-.02, h * .35, -.18, h * .35 + (A.hiu ? .42 : .22)); k.quadraticCurveTo(.08, h * .5 + (A.hiu ? .2 : .16), .24, h * .5); k.closePath(); }, sirip, g, 0, .04);
  if (A.sungut) { q.strokeStyle = g; q.lineWidth = .03; q.beginPath(); q.moveTo(.86, h * .3); q.quadraticCurveTo(1.1, h * .5, 1.12, .42); q.moveTo(.8, h * .45); q.quadraticCurveTo(.95, .4, .88, .52); q.stroke(); }
  // mulut dan gigi
  if (!buka) { q.strokeStyle = g; q.lineWidth = .04; q.beginPath(); q.moveTo(.95, h * .2); q.quadraticCurveTo(.8, h * .38, .66, h * (A.gigi ? .3 : .18)); q.stroke(); }
  if (A.gigi) {
    const p = A.gigi > 1 ? .17 : .08; q.fillStyle = '#fff'; q.strokeStyle = 'rgba(30,20,30,.4)'; q.lineWidth = .012;
    const gigi = (x, y, s) => { q.beginPath(); q.moveTo(x - .032, y); q.lineTo(x + .01, y + p * s); q.lineTo(x + .036, y); q.closePath(); q.fill(); q.stroke(); };
    if (buka) for (let i = 0; i < 4; i++) { const u = i / 4; gigi(.86 - u * .26, -h * .46 * (1 - u) + u * -h * .08, 1); gigi(.82 - u * .24, h * .44 * (1 - u) + u * h * .1, -1); }
    else [.9, .82, .74].forEach((x, i) => gigi(x, h * (.24 + i * .05), i % 2 ? -1 : 1));
  }
  if (A.martil) tepi_(q, k => { k.moveTo(.66, -.4); k.quadraticCurveTo(.8, -.5, .92, -.4); k.lineTo(1, .02); k.lineTo(.94, .36); k.quadraticCurveTo(.8, .46, .7, .34); k.quadraticCurveTo(.76, 0, .66, -.4); k.closePath(); }, A.w, g);
  // mata
  const e = Math.max(.085, Math.min(.16, h * .3)), ex = A.martil ? .8 : A.panjang || A.paruh || A.hiu ? .6 : .52, ey = A.martil ? -.32 : -h * .32;
  if (A.pola === 'mata' ) { q.fillStyle = '#fff'; q.beginPath(); q.arc(ex, ey, e * 1.25, 0, 7); q.fill(); }
  mataIkan_(q, ex, ey, e, A.gigi && !aku);
}
function mataIkan_(q, x, y, e, galak){
  q.fillStyle = '#fff'; q.beginPath(); q.arc(x, y, e, 0, 7); q.fill(); q.strokeStyle = 'rgba(20,10,25,.6)'; q.lineWidth = .025; q.stroke();
  q.fillStyle = '#180f22'; q.beginPath(); q.arc(x + e * .22, y + e * .05, e * .62, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x + e * .02, y - e * .25, e * .24, 0, 7); q.fill();
  if (galak) { q.strokeStyle = '#180f22'; q.lineWidth = .06; q.beginPath(); q.moveTo(x - e * 1.1, y - e * 1.25); q.lineTo(x + e * 1.1, y - e * .55); q.stroke(); }
}
const RUPA_IKAN = {
  udang(q, A){
    const g = gelap_(A.w, .5); q.strokeStyle = g; q.lineWidth = .04;
    q.beginPath(); q.moveTo(.75, -.2); q.quadraticCurveTo(1.2, -.7, .5, -1); q.moveTo(.78, -.15); q.quadraticCurveTo(1.5, -.4, 1.4, .3); q.stroke();
    for (let i = 0; i < 5; i++) { q.beginPath(); q.moveTo(.45 - i * .2, .15 + (i > 2 ? .05 : 0)); q.lineTo(.42 - i * .24, .55); q.stroke(); }
    [[-1, .52, .2], [-.98, .74, .18]].forEach(([x, y, r], i) => tepi_(q, k => k.ellipse(x, y, r, .09, i ? -.7 : .1, 0, 7), terang_(A.w, .25), g));
    [[-.82, .45, .17], [-.7, .2, .22], [-.46, 0, .28], [-.16, -.1, .32]].forEach(([x, y, r]) => tepi_(q, k => k.arc(x, y, r, 0, 7), isiBulat_(q, x, y, r, A.w), g));
    tepi_(q, k => { k.moveTo(1.02, -.22); k.quadraticCurveTo(.6, -.55, .15, -.42); k.quadraticCurveTo(-.12, -.05, .2, .22); k.quadraticCurveTo(.7, .2, 1.02, -.22); }, isiBulat_(q, .4, -.12, .5, A.w), g);
    mataIkan_(q, .62, -.18, .13);
  },
  kopepoda(q, A){
    const g = gelap_(A.w, .5); q.strokeStyle = g; q.lineWidth = .05;
    q.beginPath(); q.moveTo(.6, -.2); q.quadraticCurveTo(.5, -1.1, -.4, -1.1); q.moveTo(.6, .2); q.quadraticCurveTo(.5, 1.1, -.4, 1.1); q.moveTo(-.7, 0); q.lineTo(-1.3, -.3); q.moveTo(-.7, 0); q.lineTo(-1.3, .3); q.stroke();
    tepi_(q, k => k.ellipse(-.65, 0, .3, .14, 0, 0, 7), A.w, g); tepi_(q, k => k.ellipse(.15, 0, .72, .42, 0, 0, 7), isiBulat_(q, .15, 0, .7, A.w), g);
    q.strokeStyle = bening_(g, .5); [-.2, .02, .24].forEach(x => { q.beginPath(); q.moveTo(x, -.36); q.quadraticCurveTo(x + .1, 0, x, .36); q.stroke(); }); mataIkan_(q, .6, 0, .15);
  },
  cumi(q, A){
    const g = gelap_(A.w, .5); q.lineWidth = .08; for (let i = -3; i <= 3; i++) { q.strokeStyle = i % 2 ? A.w : gelap_(A.w, .2); q.beginPath(); q.moveTo(.45, i * .05); q.quadraticCurveTo(.8, i * .16, 1.15 + (Math.abs(i) === 2 ? .35 : 0), i * .1); q.stroke(); }
    tepi_(q, k => { k.moveTo(-1.1, 0); k.quadraticCurveTo(-.95, -.5, -.45, -.42); k.lineTo(-.45, .42); k.quadraticCurveTo(-.95, .5, -1.1, 0); k.closePath(); }, terang_(A.w, .2), g);
    tepi_(q, k => { k.moveTo(-1.1, 0); k.quadraticCurveTo(-.4, -.42, .22, -.24); k.lineTo(.22, .24); k.quadraticCurveTo(-.4, .42, -1.1, 0); k.closePath(); }, tegak_(q, .32, A.w, terang_(A.w, .55)), g);
    tepi_(q, k => k.ellipse(.36, 0, .22, .2, 0, 0, 7), A.w, g); q.fillStyle = bening_(g, .45); [[-.6, -.08], [-.35, .1], [-.15, -.1], [-.4, -.16], [0, .1]].forEach(([x, y]) => { q.beginPath(); q.arc(x, y, .035, 0, 7); q.fill(); }); mataIkan_(q, .38, -.06, .12);
  },
  amonit(q, A){
    const g = gelap_(A.w, .55); q.lineWidth = .08; for (let i = 0; i < 6; i++) { q.strokeStyle = i % 2 ? '#f3a7a0' : '#d9776f'; q.beginPath(); q.moveTo(.5, .28 + i * .05); q.quadraticCurveTo(.85, .2 + i * .1, 1.15, .08 + i * .14); q.stroke(); }
    tepi_(q, k => k.ellipse(.55, .38, .24, .24, 0, 0, 7), '#eb938a', g);
    tepi_(q, k => k.arc(-.1, -.05, .72, 0, 7), isiBulat_(q, -.1, -.05, .75, A.w), g);
    q.strokeStyle = bening_(g, .55); q.lineWidth = .04; for (let a = 0; a < 6.28; a += .4) { q.beginPath(); q.moveTo(-.1 + Math.cos(a) * .42, -.05 + Math.sin(a) * .42); q.lineTo(-.1 + Math.cos(a + .12) * .69, -.05 + Math.sin(a + .12) * .69); q.stroke(); }
    q.strokeStyle = g; q.lineWidth = .05; q.beginPath(); for (let a = 0; a < 15; a += .2) { const r = .72 * Math.pow(.86, a), x = -.1 + Math.cos(a + .5) * r, y = -.05 + Math.sin(a + .5) * r; if (a) q.lineTo(x, y); else q.moveTo(x, y); } q.stroke(); mataIkan_(q, .6, .32, .13);
  },
  anjinglaut(q, A, buka){
    const g = gelap_(A.w, .55), isi = tegak_(q, .38, A.w, '#d5d9df');
    tepi_(q, k => { k.moveTo(-.85, 0); k.quadraticCurveTo(-1.2, -.3, -1.35, -.2); k.quadraticCurveTo(-1.2, 0, -1.35, .24); k.quadraticCurveTo(-1.1, .25, -.85, .06); k.closePath(); }, gelap_(A.w, .15), g);
    if (buka) tepi_(q, k => { k.moveTo(.7, .05); k.quadraticCurveTo(1, .2, 1.02, .34); k.quadraticCurveTo(.8, .36, .6, .24); k.closePath(); }, '#7f1d3a', g);
    tepi_(q, k => { k.moveTo(1.05, -.06); k.quadraticCurveTo(1, -.32, .68, -.32); k.bezierCurveTo(.3, -.34, .2, -.48, -.15, -.44); k.quadraticCurveTo(-.7, -.32, -.95, -.02); k.quadraticCurveTo(-.6, .4, -.05, .44); k.quadraticCurveTo(.45, .4, .72, .14); k.quadraticCurveTo(1.02, .12, 1.05, -.06); k.closePath(); }, isi, g);
    q.fillStyle = bening_(terang_(A.w, .6), .6); [[-.5, -.12, .06], [-.25, -.25, .07], [-.05, -.1, .05], [.12, -.26, .06], [-.35, .05, .05], [-.65, 0, .04]].forEach(([x, y, r]) => { q.beginPath(); q.ellipse(x, y, r * 1.4, r, .3, 0, 7); q.fill(); });
    tepi_(q, k => { k.moveTo(.3, .22); k.quadraticCurveTo(.12, .5, -.08, .68); k.quadraticCurveTo(0, .4, .08, .22); k.closePath(); }, gelap_(A.w, .15), g);
    q.fillStyle = '#180f22'; q.beginPath(); q.ellipse(1.02, -.12, .06, .045, 0, 0, 7); q.fill(); q.strokeStyle = g; q.lineWidth = .02; [-.04, .02, .08].forEach(y => { q.beginPath(); q.moveTo(.92, y - .02); q.lineTo(.74, y + .05); q.stroke(); }); mataIkan_(q, .78, -.16, .1, 1);
  },
  mosa(q, A, buka){
    const g = gelap_(A.w, .55), isi = tegak_(q, .36, A.w, '#cfd8e8'), sirip = gelap_(A.w, .15);
    tepi_(q, k => { k.moveTo(-.3, -.2); k.quadraticCurveTo(-.9, -.22, -1.25, -.02); k.quadraticCurveTo(-1.4, -.3, -1.62, -.42); k.quadraticCurveTo(-1.5, 0, -1.6, .3); k.quadraticCurveTo(-.95, .22, -.3, .22); k.closePath(); }, isi, g);
    [[-.5, .5], [.3, .62]].forEach(([x, y]) => tepi_(q, k => { k.moveTo(x + .16, .14); k.quadraticCurveTo(x, y * .8, x - .22, y); k.quadraticCurveTo(x - .22, .35, x - .12, .14); k.closePath(); }, sirip, g));
    const rahang = (s, r) => { q.save(); q.translate(.6, 0); q.rotate(r); tepi_(q, k => { k.moveTo(-.12, 0); k.lineTo(-.12, s * .24); k.quadraticCurveTo(.45, s * .24, .95, s * .07); k.lineTo(.97, 0); k.closePath(); }, s < 0 ? A.w : '#c3cee0', g); q.fillStyle = '#fff'; for (let x = .1; x < .88; x += .13) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x + .045, -s * .1); q.lineTo(x + .09, 0); q.fill(); } q.restore(); };
    if (buka) { q.fillStyle = '#7f1d3a'; q.beginPath(); q.moveTo(.5, 0); q.lineTo(1.3, -.28); q.lineTo(1.3, .28); q.fill(); } rahang(1, buka ? .28 : 0); rahang(-1, buka ? -.3 : 0);
    tepi_(q, k => { k.moveTo(.72, -.2); k.quadraticCurveTo(.3, -.5, -.2, -.42); k.quadraticCurveTo(-.6, -.32, -.8, -.16); k.lineTo(-.8, .18); k.quadraticCurveTo(0, .5, .66, .22); k.closePath(); }, isi, g); q.strokeStyle = bening_('#243352', .6); q.lineWidth = .06; for (let x = -.6; x < .4; x += .2) { q.beginPath(); q.moveTo(x, -.36); q.lineTo(x + .06, -.12); q.stroke(); } mataIkan_(q, .58, -.2, .1, 1);
  },
  buaya(q, A, buka){
    const g = gelap_(A.w, .55), isi = tegak_(q, .32, A.w, '#e6dfa8');
    tepi_(q, k => { k.moveTo(-.2, -.18); k.quadraticCurveTo(-.9, -.2, -1.6, .08); k.quadraticCurveTo(-.9, .25, -.2, .2); k.closePath(); }, isi, g);
    [[-.4, .5], [.22, .52]].forEach(([x, y]) => tepi_(q, k => { k.moveTo(x - .12, .12); k.lineTo(x - .22, y); k.lineTo(x + .06, y); k.lineTo(x + .12, .12); k.closePath(); }, gelap_(A.w, .12), g));
    const rahang = (s, r) => { q.save(); q.translate(.55, .02); q.rotate(r); tepi_(q, k => { k.moveTo(-.1, 0); k.lineTo(-.1, s * .2); k.quadraticCurveTo(.3, s * .13, .95, s * .13); k.quadraticCurveTo(1.05, s * .06, 1, 0); k.closePath(); }, s < 0 ? A.w : '#d8d394', g); q.fillStyle = '#fff'; for (let x = .15; x < .95; x += .11) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x + .035, -s * .08); q.lineTo(x + .07, 0); q.fill(); } q.restore(); };
    if (buka) { q.fillStyle = '#7f1d3a'; q.beginPath(); q.moveTo(.5, 0); q.lineTo(1.3, -.25); q.lineTo(1.3, .25); q.fill(); } rahang(1, buka ? .24 : 0); rahang(-1, buka ? -.3 : 0);
    tepi_(q, k => { k.moveTo(.68, -.14); k.quadraticCurveTo(.5, -.36, .3, -.27); k.quadraticCurveTo(-.2, -.42, -.7, -.16); k.lineTo(-.7, .18); k.quadraticCurveTo(0, .42, .6, .18); k.closePath(); }, isi, g);
    q.fillStyle = gelap_(A.w, .25); for (let x = -1.2; x < .3; x += .16) { const y = x < -.6 ? -.14 + (-.6 - x) * .16 : -.27; q.beginPath(); q.moveTo(x - .07, y + .05); q.lineTo(x, y - .11); q.lineTo(x + .07, y + .05); q.fill(); }
    mataIkan_(q, .5, -.22, .085, 1);
  }
};

/* ---------- Latar perairan ---------- */
/** hiasan dasar perairan; z = kedalaman (makin kecil makin jauh) */
function hiasLaut_(G){
  STIKER_IKAN = {}; const id = G.T.id, acak = (a, b) => a + Math.random() * (b - a);
  const macam = { karang: ['cabang', 'otak', 'kipas', 'cabang', 'batu', 'anemon'], sungai: ['akar', 'batu', 'rumput', 'rumput'], lamun: ['rumput', 'rumput', 'rumput', 'batu', 'otak'], lepas: ['batu'], dalam: ['tabung', 'batu', 'tabung', 'cabang'], bakau: ['akar', 'akar', 'rumput', 'batu'], danau: ['rumput', 'rumput', 'batu'], selat: ['batu', 'cabang', 'kipas', 'rumput'], kutub: ['batu', 'anemon', 'batu'], purba: ['kipas', 'batu', 'otak', 'tabung'] }[id];
  const warna = { karang: ['#ff6f91', '#ffb347', '#b57bff', '#ff8c5a', '#4fd6b8'], sungai: ['#6f7d2c', '#8a6a3a'], lamun: ['#37b26c', '#2a9460', '#63c97a'], lepas: ['#2b4c8c'], dalam: ['#7a3f8f', '#a34a5e', '#3d5a99'], bakau: ['#5f7f3a', '#7a6a3a'], danau: ['#3f9a5a', '#6fae4a'], selat: ['#f08a5a', '#c77dff', '#3fae8a'], kutub: ['#f7b5a0', '#e8d9f0'], purba: ['#d9805a', '#9a5f9f', '#c9a04a'] }[id];
  G.hias = Array.from({ length: { lepas: 8, lamun: 60 }[id] || 30 }, () => ({ j: macam[Math.floor(Math.random() * macam.length)], x: acak(-2, LAUT.L + 2), b: acak(.8, 2.1) * (id === 'lamun' ? .85 : 1), w: warna[Math.floor(Math.random() * warna.length)], f: acak(0, 6) })).sort((a, b) => b.b - a.b);
  G.butir = Array.from({ length: 46 }, () => ({ x: acak(0, 1), y: acak(0, 1), r: acak(.5, 1), z: acak(.25, 1) }));
}
const gambarHias_ = {
  cabang(c, s, w, t){ c.strokeStyle = gelap_(w, .35); [[.17, 0], [.11, 1]].forEach(([l, k]) => { if (k) c.strokeStyle = w; c.lineWidth = s * l; c.beginPath(); c.moveTo(0, .1 * s); c.lineTo(0, -s * .5); c.lineTo(-s * .32, -s * .95); c.moveTo(0, -s * .35); c.lineTo(s * .36, -s * .75); c.lineTo(s * .34, -s * 1.1); c.moveTo(0, -s * .5); c.lineTo(s * .08, -s * 1.1); c.moveTo(-s * .16, -s * .72); c.lineTo(-s * .45, -s * .7); c.stroke(); }); },
  otak(c, s, w){ c.fillStyle = gelap_(w, .25); c.beginPath(); c.ellipse(0, .1 * s, s * .7, s * .62, 0, Math.PI, 0); c.fill(); c.fillStyle = w; c.beginPath(); c.ellipse(-s * .05, .06 * s, s * .6, s * .54, 0, Math.PI, 0); c.fill(); c.strokeStyle = gelap_(w, .3); c.lineWidth = s * .035; [.18, .32, .46].forEach(r => { c.beginPath(); c.ellipse(-s * .05, .06 * s, s * r, s * r * .9, 0, Math.PI, 0); c.stroke(); }); },
  kipas(c, s, w, t){ c.strokeStyle = w; c.rotate(Math.sin(t) * .04); for (let i = -4; i <= 4; i++) { c.lineWidth = s * .05; c.beginPath(); c.moveTo(0, .1 * s); c.quadraticCurveTo(i * s * .07, -s * .5, i * s * .17, -s * (1.2 - Math.abs(i) * .1)); c.stroke(); } c.lineWidth = s * .025; [.5, .75, 1].forEach(r => { c.beginPath(); c.arc(0, .1 * s, s * r, -2.15, -1); c.stroke(); }); },
  anemon(c, s, w, t){ c.lineWidth = s * .1; for (let i = -4; i <= 4; i++) { c.strokeStyle = i % 2 ? w : terang_(w, .35); c.beginPath(); c.moveTo(i * s * .08, .1 * s); c.quadraticCurveTo(i * s * .13, -s * .3, i * s * .15 + Math.sin(t * 1.6 + i) * s * .1, -s * .62); c.stroke(); } },
  batu(c, s, w){ c.fillStyle = 'rgba(20,25,45,.55)'; c.beginPath(); c.ellipse(0, .12 * s, s * .9, s * .5, 0, Math.PI, 0); c.fill(); c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.ellipse(-s * .25, -.06 * s, s * .4, s * .18, -.2, Math.PI, 0); c.fill(); },
  rumput(c, s, w, t){ for (let i = -2; i <= 2; i++) { c.strokeStyle = i % 2 ? w : gelap_(w, .22); c.lineWidth = s * .09; c.beginPath(); c.moveTo(i * s * .13, .1 * s); c.quadraticCurveTo(i * s * .15, -s * .6, i * s * .2 + Math.sin(t + i * .5) * s * .24, -s * (1.35 - Math.abs(i) * .18)); c.stroke(); } },
  akar(c, s, w){ c.strokeStyle = '#4a3a20'; [-.7, -.25, .2, .7].forEach((x, i) => { c.lineWidth = s * (.13 - i % 2 * .04); c.beginPath(); c.moveTo(x * s, .1 * s); c.quadraticCurveTo(x * s * .7, -s, x * s * .15, -s * 2.1); c.stroke(); }); },
  tabung(c, s, w, t){ [[-.25, .8], [0, 1.15], [.24, .65]].forEach(([x, h], i) => { c.strokeStyle = '#d9d2c4'; c.lineWidth = s * .13; c.beginPath(); c.moveTo(x * s, .1 * s); c.lineTo(x * s * 1.3, -h * s); c.stroke(); c.strokeStyle = '#ef4461'; c.lineWidth = s * .1; c.beginPath(); c.moveTo(x * s * 1.3, -h * s); c.lineTo(x * s * 1.3 + Math.sin(t * 1.5 + i) * s * .06, -(h + .22) * s); c.stroke(); }); }
};
function gambarLaut_(G){
  const c = G.c, p = G.p, W = G.W, H = G.H, T = G.T; if (!c) return;
  const dekat = [9.5, 11, 13, 15.5][G.tahap - 1]; G.rapat += (dekat - G.rapat) * .03;
  const u = G.u = Math.max(Math.sqrt(W * H) / G.rapat, W / LAUT.L, H / LAUT.D), l = W / u, t = H / u, K = G.kam = G.kam || { x: p.x - l / 2, y: p.y - t / 2 };
  K.l = l; K.t = t; const kx = p.x - l / 2 + p.vx * .12, ky = p.y - t / 2 + p.vy * .12;
  K.x += (kx - K.x) * (G.jeda ? 1 : .14); K.y += (ky - K.y) * (G.jeda ? 1 : .14); K.x = Math.max(0, Math.min(LAUT.L - l, K.x)); K.y = Math.max(0, Math.min(LAUT.D - t, K.y));
  if (G.acara) { if (G.acara === 'luka') G.guncang = .4; percik_(G, (p.x - K.x) * u, (p.y - K.y) * u, G.acara === 'sengat' ? ['#f0abfc', '#ffffff'] : ['#ef4444', '#fecaca'], 14, 170); G.acara = ''; }
  (G.pecah || []).forEach(a => percik_(G, (a[0] - K.x) * u, (a[1] - K.y) * u, [a[2], '#e0f7ff', '#ffffff'], 6 + Math.round(a[3] * 4), 90 + a[3] * 50)); G.pecah = [];
  const X = x => (x - K.x) * u, Y = y => (y - K.y) * u, dpr = dprGame_(), guncang = G.guncang > 0 && !G.jeda ? (G.guncang -= .016) : 0;
  // air: makin dalam makin gelap
  const g = c.createLinearGradient(0, Y(0), 0, Y(LAUT.D)); g.addColorStop(0, T.air[0]); g.addColorStop(.5, T.air[1]); g.addColorStop(1, T.air[2]);
  c.save(); if (guncang && !tenang_()) c.translate((Math.random() - .5) * guncang * 22, (Math.random() - .5) * guncang * 22);
  c.fillStyle = g; c.fillRect(-9, -9, W + 18, H + 18);
  if (HEMAT < 2 && T.id !== 'dalam') { // berkas cahaya matahari
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = T.id === 'sungai' ? 'rgba(255,230,140,.06)' : 'rgba(200,245,255,.075)';
    for (let i = 0; i < 6; i++) { const x = ((i * 7.3 - K.x * .5 + 60) % 42 - 4) * u, s = Math.sin(G.t * .4 + i * 1.7) * u * .5, a = Y(0); c.beginPath(); c.moveTo(x, a); c.lineTo(x + u * 1.6, a); c.lineTo(x - u * 8 + s, a + u * 34); c.lineTo(x - u * 13 + s, a + u * 34); c.closePath(); c.fill(); }
    c.restore();
  }
  // bukit bawah air di kejauhan
  if (HEMAT < 2) [[.35, 5.2, .16], [.6, 3.2, .26]].forEach(([z, h, a], n) => { c.fillStyle = bening_(gelap_(T.air[2], .15), a + (T.id === 'dalam' ? .25 : .1)); const dasar = Y(LAUT.D); c.beginPath(); c.moveTo(-9, H + 9); for (let x = -9; x <= W + 24; x += 24) { const w = x / u + K.x * z + n * 9; c.lineTo(x, dasar - u * (h + Math.sin(w * .5) * 1.1 + Math.sin(w * 1.27 + 2) * .7)); } c.lineTo(W + 24, H + 9); c.closePath(); c.fill(); });
  // butir melayang: gelembung, lumpur, atau salju laut
  c.fillStyle = T.id === 'dalam' ? 'rgba(170,220,255,.6)' : T.id === 'sungai' ? 'rgba(255,240,190,.35)' : 'rgba(255,255,255,.4)';
  if (HEMAT < 2) G.butir.forEach((b, i) => { const naik = T.id === 'dalam' || T.id === 'sungai' ? G.t * .012 : -G.t * .03, x = ((b.x - K.x * b.z / l) % 1 + 1) % 1 * W, y = ((b.y + naik * b.z - K.y * b.z / t) % 1 + 1) % 1 * H; c.beginPath(); c.arc(x + Math.sin(G.t + i) * 3, y, b.r * b.z * (T.id === 'dalam' ? 2 : 3), 0, 7); c.fill(); });
  // lapisan es di permukaan Laut Antartika
  if (T.id === 'kutub' && K.y < 2.2) { c.fillStyle = '#f4fcff'; c.strokeStyle = '#a5d6ec'; c.lineWidth = u * .07; for (let i = Math.floor(K.x / 4) - 1; i * 4 < K.x + l + 1; i++) { const h = .7 + (i * 37 % 7 + 7) % 7 * .12; c.beginPath(); c.moveTo(X(i * 4), -9); c.lineTo(X(i * 4 + .25), Y(h * .7)); c.lineTo(X(i * 4 + 1.5), Y(h)); c.lineTo(X(i * 4 + 3), Y(h * .8)); c.lineTo(X(i * 4 + 3.7), -9); c.closePath(); c.fill(); c.stroke(); } }
  // permukaan dan dasar
  if (K.y < 1) { c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = u * .09; c.beginPath(); for (let x = -9; x <= W + 12; x += 12) c.lineTo(x, Y(.12) + Math.sin(x / u * 1.6 + K.x * 1.6 + G.t * 1.8) * u * .07); c.stroke(); }
  if (K.y + t > LAUT.D - 3.4) {
    const pasir = { karang: '#ecd59a', sungai: '#5d4a26', lamun: '#dfd096', lepas: '#1c3a75', dalam: '#1d1c3f', bakau: '#5a4f33', danau: '#6b6440', selat: '#d9c48f', kutub: '#8fa9bd', purba: '#a8734f' }[T.id], alas = y => { c.beginPath(); c.moveTo(-9, H + 12); for (let x = -9; x <= W + 20; x += 20) { const w = x / u + K.x; c.lineTo(x, Y(LAUT.D - y + Math.sin(w * .8) * .14 + Math.sin(w * .31) * .16)); } c.lineTo(W + 20, H + 12); c.closePath(); c.fill(); };
    c.lineCap = c.lineJoin = 'round'; c.fillStyle = gelap_(pasir, .22); alas(1.15);
    G.hias.forEach(h => { const x = X(h.x); if (x < -u * 2.5 || x > W + u * 2.5) return; c.save(); c.translate(x, Y(LAUT.D - .75)); gambarHias_[h.j](c, h.b * u, h.w, G.t + h.f); c.restore(); });
    c.fillStyle = pasir; alas(.6);
  }
  // mutiara di dalam gelembung
  if (G.mutiara) {
    const m = G.mutiara, x = X(m.x), y = Y(m.y + Math.sin(m.f * 2) * .12), r = u * .62; if (m.sisa > 3 || Math.sin(m.f * 16) > -.3) {
      pijar_(c, x, y, r * 2, '#fff2b0', .8); c.fillStyle = 'rgba(255,255,255,.2)'; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = r * .08; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
      bola_(c, x, y, r * .6, '#fbe4f0', { tepi: .05, warnaTepi: '#c99bb5' }); tulisan_(c, '?', x, y + r * .04, r * .8, '#fff');
    }
    if (x < 0 || x > W || y < 0 || y > H) { const a = Math.atan2(y - H / 2, x - W / 2), k = Math.min((W / 2 - 24) / Math.abs(Math.cos(a) || .001), (H / 2 - 24) / Math.abs(Math.sin(a) || .001)); c.save(); c.translate(W / 2 + Math.cos(a) * k, H / 2 + Math.sin(a) * k); c.rotate(a); c.fillStyle = '#fff2b0'; c.strokeStyle = 'rgba(60,30,0,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(13, 0); c.lineTo(-8, -11); c.lineTo(-8, 11); c.closePath(); c.stroke(); c.fill(); c.restore(); }
  }
  const tampak = f => { const x = X(f.x), y = Y(f.y), r = f.r * u * 1.8; return x > -r && x < W + r && y > -r && y < H + r; };
  const satu = f => { if (!tampak(f)) return; gambarIkan_(c, f.j, X(f.x), Y(f.y), f.r * u, { t: G.t, f: f.f, balik: f.balik, miring: Math.max(-.5, Math.min(.5, Math.atan2(f.vy, Math.abs(f.vx) + .6))), buka: f.buka, cepat: f.kejar, dpr: dpr }); if (f.raja) tulisan_(c, '👑', X(f.x + f.arah * f.r * .45), Y(f.y - f.r * .55), Math.max(18, f.r * u * .4), '#ffd43b'); if (f.kejar) tulisan_(c, '!', X(f.x), Y(f.y - f.r * JENIS_IKAN[f.j].h - .5), Math.max(17, u * .55), '#ff5a5a'); };
  const besar = G.ikan.filter(f => f.tk > G.tahap).sort((a, b) => b.r - a.r); besar.forEach(satu); G.ikan.forEach(f => { if (f.tk <= G.tahap) satu(f); });
  G.plastik.forEach(f => { if (tampak(f)) gambarPlastik_(c, X(f.x), Y(f.y), f.r * u, f.f); });
  // ikan pemain
  if (!(p.kebal && Math.sin(G.t * 22) > .35 && !G.jeda)) {
    const x = X(p.x), y = Y(p.y), r = p.r * u; if (T.id === 'dalam') pijar_(c, x, y, r * 3, '#d9ff7a', .5); if (p.lesat) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = Math.max(2, r * .07); [-.4, 0, .4].forEach(k => { c.beginPath(); c.moveTo(x - p.arah * r * 1.3, y + k * r); c.lineTo(x - p.arah * r * 2.3, y + k * r); c.stroke(); }); }
    gambarIkan_(c, T.aku, x, y, r, { t: G.t, f: 0, balik: p.balik, miring: Math.max(-.6, Math.min(.6, Math.atan2(p.vy, Math.abs(p.vx) + 1.2))), buka: p.siap && !p.gigit, aku: 1, cepat: p.lesat || Math.hypot(p.vx, p.vy) > 3, dpr: dpr });
    if (p.sengat) { c.strokeStyle = '#f5d0fe'; c.lineWidth = 2.5; for (let i = 0; i < 4; i++) { const a = G.t * 9 + i * 1.57; c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * .7); c.lineTo(x + Math.cos(a + .2) * r * 1.2, y + Math.sin(a + .2) * r); c.lineTo(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.1); c.stroke(); } }
    if (G.daya.perisai) { c.strokeStyle = 'rgba(165,243,252,.95)'; c.fillStyle = 'rgba(165,243,252,.16)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r * 1.3 + 5, 0, 7); c.fill(); c.stroke(); }
    if (G.kejut) { c.strokeStyle = `rgba(134,239,172,${G.kejut * 2})`; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r * 1.2 + (.5 - G.kejut) * u * 5, 0, 7); c.stroke(); }
  }
  G.ubur.forEach(f => { if (tampak(f)) gambarUbur_(c, X(f.x), Y(f.y), f.r * u, f.f); });
  // laut dalam: hanya sekitar pemain yang terang
  if (T.id === 'dalam' && HEMAT < 2) { const s = Math.max(W, H) * .8, q = c.createRadialGradient(X(p.x), Y(p.y), s * .22, X(p.x), Y(p.y), s); q.addColorStop(0, 'rgba(2,4,20,0)'); q.addColorStop(1, 'rgba(2,4,20,.62)'); c.fillStyle = q; c.fillRect(-9, -9, W + 18, H + 18); }
  gambarPercik_(c, G);
  G.efek.forEach(e => { c.globalAlpha = Math.min(1, (1.1 - e.t) * 3); tulisan_(c, e.teks, X(e.x), Math.max(16, Y(e.y) - 14 - e.t * 38), e.teks.length > 9 ? 19 : 22, e.w, W); c.globalAlpha = 1; });
  if (G.kombo >= 4) tulisan_(c, `Lahap ×${Math.min(5, 1 + Math.floor(G.kombo / 4))}`, W / 2, 26, 24, '#fb923c', W);
  const daya = Object.keys(G.daya).filter(k => G.daya[k]); daya.forEach((k, i) => tulisan_(c, `${DAYA_IKAN[k][0]} ${Math.ceil(G.daya[k])}`, 52, 22 + i * 22, 16, '#a5f3fc', W));
  if (G.tuas && !G.jeda) { const q = G.tuas; c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.beginPath(); c.arc(q[0], q[1], 42, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(q[2], q[3], 18, 0, 7); c.fill(); }
  c.restore(); if (guncang > 0) { c.fillStyle = `rgba(220,20,40,${guncang * .6})`; c.fillRect(0, 0, W, H); }
}
function gambarUbur_(c, x, y, r, f){
  const d = 1 + Math.sin(f * 2.2) * .1; c.save(); c.translate(x, y); c.lineCap = 'round'; pijar_(c, 0, 0, r * 1.8, '#f0abfc', .5);
  c.lineWidth = r * .07; for (let i = -3; i <= 3; i++) { c.strokeStyle = i % 2 ? 'rgba(245,208,254,.85)' : 'rgba(217,120,240,.85)'; c.beginPath(); c.moveTo(i * r * .22, 0); c.bezierCurveTo(i * r * .25 + Math.sin(f * 2 + i) * r * .2, r * .5, i * r * .2 - Math.sin(f * 2 + i) * r * .2, r, i * r * .24, r * (1.5 - Math.abs(i) * .12)); c.stroke(); }
  c.beginPath(); c.ellipse(0, 0, r * .82 * d, r * .75 / d, 0, Math.PI, 0); c.quadraticCurveTo(r * .55, r * .2, r * .27, 0); c.quadraticCurveTo(0, r * .2, -r * .27, 0); c.quadraticCurveTo(-r * .55, r * .2, -r * .82 * d, 0); c.closePath();
  const g = c.createRadialGradient(-r * .2, -r * .4, r * .05, 0, 0, r); g.addColorStop(0, '#fdf0ff'); g.addColorStop(.6, 'rgba(226,120,245,.88)'); g.addColorStop(1, 'rgba(160,50,200,.85)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(100,20,130,.7)'; c.lineWidth = r * .05; c.stroke(); c.restore();
}
function gambarPlastik_(c, x, y, r, f){
  c.save(); c.translate(x, y); c.rotate(Math.sin(f) * .25); c.lineJoin = 'round'; c.fillStyle = 'rgba(245,250,255,.62)'; c.strokeStyle = 'rgba(90,110,130,.85)'; c.lineWidth = r * .06;
  c.beginPath(); c.moveTo(-r * .55, -r * .3); c.lineTo(-r * .5, -r); c.lineTo(-r * .25, -r); c.lineTo(-r * .22, -r * .45); c.lineTo(r * .22, -r * .45); c.lineTo(r * .25, -r); c.lineTo(r * .5, -r); c.lineTo(r * .55, -r * .3); c.quadraticCurveTo(r * .75, r * .3, r * .55, r * .85); c.quadraticCurveTo(0, r * (.95 + Math.sin(f * 2) * .08), -r * .55, r * .85); c.quadraticCurveTo(-r * .75, r * .3, -r * .55, -r * .3); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,140,160,.5)'; c.beginPath(); c.moveTo(-r * .3, -r * .1); c.lineTo(-r * .2, r * .6); c.moveTo(r * .3, 0); c.lineTo(r * .16, r * .5); c.stroke(); c.fillStyle = '#dc2626'; c.fillRect(-r * .3, r * .08, r * .6, r * .2); c.restore();
}

/* ---------- Kendali ---------- */
Object.assign(act, {
  ikanLevel(n){ if (n > levelIkanBuka_(dataIkan_())) return; setCrumb('Game'); document.body.classList.add('main-game'); window.scrollTo(0, 0); mulaiIkan(n); },
  ikanJeda(){ const G = S.game; if (!G || G.jenis !== 'ikan' || G.jeda) return; G.jeda = true; G.tuas = null; G.tombol = {}; tutupIkan_('<b>Jeda</b><p>Permainan dihentikan sementara.</p><button class="btn" onclick="act.ikanLanjut()">Lanjutkan</button>'); },
  ikanLanjut(){ const G = S.game; if (G && G.jenis === 'ikan' && G.jeda && !G.q) jalankanIkan_(G); },
  ikanLesat(){ const G = S.game; if (!G || G.jenis !== 'ikan' || G.jeda || G.p.tunggu || G.p.sengat) return; G.p.lesat = .28; bunyi('lesat'); G.p.tunggu = 1.8; },
  ikanJawab(i){
    const G = S.game, q = G && G.q; if (!q) return; G.q = null;
    const ok = i === q.b, d = Object.keys(DAYA_IKAN)[Math.floor(Math.random() * 3)], D = DAYA_IKAN[d]; bunyi(ok ? 'benar' : 'salah');
    if (ok) { G.benar++; G.skor += 15; G.daya[d] = D[2]; catatSoalIkan_(q.t); } else G.gagal.push([q.p[q.b], q.t]);
    segarIkan_();
    tutupIkan_(ok ? `<b>Benar! +15 poin</b><p><b>${D[0]}</b>: ${D[1]}</p>` : `<b>Belum tepat</b><p>Jawabannya: ${esc(q.p[q.b])}</p>`);
    G.p.kebal = Math.max(G.p.kebal, 1.5); setTimeout(() => { if (S.game === G && !document.hidden) jalankanIkan_(G); else if (S.game === G) { G.jeda = false; act.ikanJeda(); } }, ok ? 1100 : 1900);
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) act.ikanJeda(); });
const TOMBOL_IKAN = { ArrowUp: 'atas', ArrowDown: 'bawah', ArrowLeft: 'kiri', ArrowRight: 'kanan', w: 'atas', s: 'bawah', a: 'kiri', d: 'kanan', W: 'atas', S: 'bawah', A: 'kiri', D: 'kanan' };
document.addEventListener('keydown', e => {
  const G = S.game; if (!G || G.jenis !== 'ikan' || !$('#dlg').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const a = TOMBOL_IKAN[e.key];
  if (a) { if (!G.jeda) { e.preventDefault(); G.tombol[a] = 1; } } else if (e.key === ' ' && !G.jeda) { e.preventDefault(); if (!e.repeat) act.ikanLesat(); } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') act.ikanJeda();
});
document.addEventListener('keyup', e => { const G = S.game, a = TOMBOL_IKAN[e.key]; if (a && G && G.jenis === 'ikan') delete G.tombol[a]; });
