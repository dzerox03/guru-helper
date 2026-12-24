/* =====================================================================
   LAB VIRTUAL bagian 2 — empat belas praktikum tambahan sampai tingkat SMA.
   Dimuat setelah lab.js dan memakai kerangkanya (PK_LAB, PK_COBA, pkCatat_).
   Setelah mengubah file ini, naikkan nomornya di index.html dan sw.js.
   ===================================================================== */
document.head.insertAdjacentHTML('beforeend', `<style id="gaya-lab-sma">
.pk-meja [data-sel]{cursor:pointer}
.pk-baca{display:flex;gap:8px;align-items:center;margin-bottom:12px}.pk-baca input{flex:1;min-width:0}
.pk-hitung{display:grid;grid-template-columns:1fr auto auto auto;gap:8px;align-items:center;margin-bottom:8px}.pk-hitung .btn{min-width:46px;min-height:44px}.pk-hitung output{min-width:28px;text-align:center;font-weight:800;font-size:18px}
.pk-kode{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.pk-kode span{border:2px solid var(--line);border-radius:12px;padding:6px 9px;text-align:center;font:700 16px/1.4 ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px}
.pk-kode span.on{border-color:var(--pri);background:var(--pri-soft)}.pk-kode small{display:block;font:600 12px/1.4 inherit;letter-spacing:0;color:var(--muted)}
.pk-kode u{text-decoration:none;background:var(--bintang);color:#1d2748;border-radius:4px}
.pk-papan16{display:grid;grid-template-columns:34px repeat(4,minmax(0,1fr));gap:4px;margin-bottom:12px;text-align:center;font-size:13px;font-weight:700}
.pk-papan16>*{border-radius:10px;display:grid;place-items:center;padding:4px 0}.pk-papan16 div{background:var(--mute-soft)}.pk-papan16 svg{width:26px}
.pk-hewan{font-size:64px;line-height:1.2;text-align:center}
.pk-batang{position:relative;height:300px;touch-action:manipulation}
.pk-batang button{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;padding:4px;border:0;background:none;cursor:pointer}
.pk-batang button svg{width:100%;display:block;overflow:visible}
</style>`);

Object.assign(PK_LAB, {
  mitosis: { nama: 'Mitosis Akar Bawang', sma: 1, warna: '#6d28d9', ket: 'Kenali fase pembelahan sel', waktu: 20,
    gbr: '<rect x="22" y="14" width="76" height="52" rx="8" fill="#ede9fe"/><path d="M26 40 60 20 94 40 60 60z" fill="none" stroke="#c4b5fd" stroke-width="1.5"/><path d="M50 24q-8 6-4 0M50 56q-8-6-4 0" stroke="#6d28d9"/><g stroke="#6d28d9" stroke-width="5" stroke-linecap="round" fill="none"><path d="M44 28l-8 6 8 4M44 44l-8 4 8 6M76 28l8 6-8 4M76 44l8 4-8 6"/></g>',
    tujuan: 'Mengenali fase-fase mitosis pada ujung akar bawang merah dan menghitung indeks mitosisnya.',
    alat: ['Ujung akar bawang merah', 'Asam klorida (HCl) 1 M untuk melunakkan jaringan', 'Pewarna asetokarmin', 'Mikroskop, kaca benda, dan kaca penutup'],
    langkah: ['Amati 16 sel pada bidang pandang.', 'Ketuk satu sel, lalu tentukan fasenya.', 'Lanjutkan sampai semua sel dikenali.', 'Bandingkan jumlah sel pada setiap fase.'],
    aman: 'Asam klorida dan asetokarmin dapat mengiritasi kulit. Pakai sarung tangan dan kacamata pelindung. Pada akar asli, sel interfase jauh lebih banyak daripada di gambar ini; sel yang membelah diperbanyak supaya mudah dipelajari.',
    target: [16, 'sel'],
    tabel: d => { const n = f => d.filter(x => x.f === f).length, m = d.length - n('i'); return { kepala: ['Fase', 'Jumlah sel', 'Persentase'], baris: PK_FASE.map(f => [f[1], n(f[0]), pkDes_(n(f[0]) / d.length * 100) + '%']).concat([['Indeks mitosis', `${m} dari ${d.length}`, pkDes_(m / d.length * 100) + '%']]) }; },
    soal: [
      ['Pada fase apa kromosom berjajar di bidang ekuator?', ['Metafase', 'Profase', 'Anafase', 'Telofase'], 'Pada metafase, benang spindel menempatkan semua kromosom di tengah sel sehingga paling mudah dihitung.'],
      ['Apa yang terjadi pada anafase?', ['Kromatid bergerak ke kutub yang berlawanan', 'Membran inti terbentuk kembali', 'DNA mengalami replikasi', 'Kromosom mulai menebal'], 'Sentromer terbelah, lalu kromatid ditarik ke kutub yang berlawanan.'],
      ['Sel akar bawang merah memiliki 16 kromosom. Berapa kromosom pada setiap sel anak hasil mitosis?', ['16', '8', '32', '4'], 'Mitosis menghasilkan dua sel anak dengan jumlah kromosom yang sama dengan induknya.'],
      ['Mengapa digunakan ujung akar?', ['Terdapat meristem yang aktif membelah', 'Selnya sudah berhenti tumbuh', 'Selnya tidak berdinding', 'Banyak mengandung klorofil'], 'Meristem apikal di ujung akar terus membelah untuk memanjangkan akar.'],
      ['Kapan replikasi DNA berlangsung?', ['Fase S pada interfase', 'Profase', 'Metafase', 'Telofase'], 'DNA digandakan pada fase S, sebelum sel memasuki mitosis.']
    ] },
  enzim: { nama: 'Enzim Katalase', sma: 1, warna: '#be123c', ket: 'Pengaruh suhu dan pH pada kerja enzim', waktu: 20,
    gbr: '<path d="M46 12v48a14 14 0 0 0 28 0V12" fill="#fecdd3" stroke="#fff" stroke-width="3"/><g fill="#fff"><circle cx="53" cy="34" r="5"/><circle cx="62" cy="31" r="6"/><circle cx="68" cy="37" r="4"/><circle cx="56" cy="42" r="4"/><circle cx="64" cy="43" r="4"/></g><path d="M52 58q8-6 16 0-2 9-8 9t-8-9z" fill="#7f1d1d"/><path d="m104 6-26 14" stroke="#d6a56c" stroke-width="4" stroke-linecap="round"/><path d="M78 13c5 5 5 11 0 12-5-1-5-7 0-12z" fill="#fde047"/>',
    tujuan: 'Menyelidiki pengaruh suhu, pH, dan pemanasan terhadap kerja enzim katalase.',
    alat: ['Ekstrak hati ayam segar, hati yang direbus, dan kentang', 'Hidrogen peroksida (H₂O₂) 3%', 'Larutan HCl dan NaOH encer', 'Penangas air dan air es', 'Tabung reaksi, penggaris, dan lidi membara'],
    langkah: ['Pilih bahan, suhu, dan pH.', 'Tambahkan H₂O₂, lalu amati tinggi busa.', 'Dekatkan lidi membara untuk menguji gasnya.', 'Ulangi dengan mengubah satu faktor saja. Lakukan minimal 5 percobaan.'],
    aman: 'H₂O₂, HCl, dan NaOH dapat melukai kulit dan mata. Pakai sarung tangan dan kacamata pelindung, serta jauhkan rambut dari bara.',
    target: [5, 'percobaan'],
    tabel: d => ({ kepala: ['No', 'Bahan', 'Suhu', 'pH', 'Tinggi busa', 'Bara api'], baris: d.map((x, i) => [i + 1, PK_ENZIM.b[x.b][0], x.t + ' °C', x.p, pkDes_(x.n) + ' cm', x.a]) }),
    grafik: d => pkBatang_(d.map((x, i) => [String(i + 1), x.n]), 'Tinggi busa (cm) pada tiap percobaan'),
    soal: [
      ['Katalase mengubah hidrogen peroksida menjadi …', ['Air dan oksigen', 'Air dan karbon dioksida', 'Hidrogen dan oksigen', 'Glukosa dan oksigen'], '2 H₂O₂ → 2 H₂O + O₂. Oksigen membuat bara menyala lebih terang.'],
      ['Mengapa hati yang direbus hampir tidak menghasilkan busa?', ['Enzimnya terdenaturasi', 'H₂O₂ habis menguap', 'Hatinya menjadi asam', 'Substratnya terlalu banyak'], 'Panas merusak bentuk tiga dimensi protein enzim, sehingga sisi aktifnya tidak lagi cocok dengan substrat.'],
      ['Mengapa kerja enzim lambat pada suhu 0 °C?', ['Tumbukan enzim dan substrat jarang terjadi', 'Enzimnya rusak permanen', 'Substratnya berubah bentuk', 'Oksigennya membeku'], 'Pada suhu rendah energi gerak molekul kecil. Enzim tidak rusak dan bekerja lagi setelah dihangatkan.'],
      ['Bagian enzim yang berikatan dengan substrat disebut …', ['Sisi aktif', 'Inhibitor', 'Produk', 'Ribosom'], 'Bentuk sisi aktif sesuai dengan substratnya, sehingga kerja enzim bersifat spesifik.'],
      ['Bagaimana enzim mempercepat reaksi?', ['Menurunkan energi aktivasi', 'Menaikkan suhu larutan', 'Menambah jumlah substrat', 'Ikut habis bereaksi'], 'Enzim adalah biokatalisator: energi aktivasi turun, sedangkan enzimnya tidak habis dan dapat dipakai kembali.']
    ] },
  respirasi: { nama: 'Respirasi dan Respirometer', sma: 1, warna: '#0e7490', ket: 'Ukur oksigen yang dipakai makhluk hidup', waktu: 25,
    gbr: '<path d="M14 34h34v30a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#cffafe" stroke="#fff" stroke-width="3"/><path d="M22 34V22h18v12" fill="#f59e0b"/><path d="M40 27h70" stroke="#fff" stroke-width="7"/><path d="M41 27h68" stroke="#0e7490" stroke-width="2.5"/><path d="M74 27h12" stroke="#ef4444" stroke-width="4"/><path d="M50 38v5m12-5v5m12-5v5m12-5v5m12-5v5" stroke="#fff" stroke-width="2"/><ellipse cx="30" cy="60" rx="9" ry="5" fill="#713f12"/><path d="m24 57-5-7m9 6-2-8" stroke="#713f12" stroke-width="2"/>',
    tujuan: 'Mengukur pemakaian oksigen oleh jangkrik dan kecambah, serta pengaruh massa dan suhunya.',
    alat: ['Respirometer sederhana', 'Jangkrik dan kecambah kacang hijau', 'Kristal KOH yang dibungkus kapas', 'Larutan eosin', 'Neraca, termometer, dan stopwatch'],
    langkah: ['Pilih isi tabung, suhu, dan pemakaian KOH.', 'Jalankan selama 10 menit (dipercepat).', 'Baca posisi eosin pada skala.', 'Sertakan satu percobaan tanpa makhluk hidup sebagai kontrol. Lakukan minimal 5 percobaan.'],
    aman: 'KOH bersifat korosif. Ambil dengan sendok, jangan disentuh, dan bungkus dengan kapas supaya tidak mengenai hewan. Lepaskan jangkrik setelah percobaan.',
    target: [5, 'percobaan'],
    tabel: d => ({ kepala: ['No', 'Isi tabung', 'Suhu', 'KOH', 'Oksigen (10 menit)'], baris: d.map((x, i) => [i + 1, PK_NAPAS[x.o][0], x.t + ' °C', x.k ? 'Ada' : 'Tidak', x.n.toFixed(2).replace('.', ',') + ' ml']) }),
    grafik: d => pkBatang_(d.map((x, i) => [String(i + 1), x.n]), 'Oksigen yang dipakai (ml) pada tiap percobaan'),
    soal: [
      ['Apa fungsi KOH di dalam respirometer?', ['Mengikat karbon dioksida', 'Mengikat oksigen', 'Menghasilkan oksigen', 'Memberi makan jangkrik'], 'Karena CO₂ diikat KOH, berkurangnya volume gas hanya disebabkan oleh oksigen yang dipakai.'],
      ['Mengapa eosin bergerak mendekati tabung?', ['Oksigen dipakai sehingga tekanan di tabung turun', 'Karbon dioksida mendorongnya', 'Eosin ditarik oleh KOH', 'Suhu tabung turun drastis'], 'Tekanan di dalam tabung menjadi lebih rendah daripada udara luar, sehingga eosin terdorong masuk.'],
      ['Bagaimana pengaruh suhu 35 °C dibandingkan 15 °C pada jangkrik?', ['Pemakaian oksigen lebih besar', 'Pemakaian oksigen lebih kecil', 'Tidak ada pengaruh', 'Respirasi berhenti'], 'Jangkrik berdarah dingin. Saat lingkungan lebih hangat, reaksi metabolismenya berlangsung lebih cepat.'],
      ['Untuk apa tabung tanpa makhluk hidup diuji?', ['Sebagai kontrol', 'Untuk menghemat jangkrik', 'Untuk menghasilkan oksigen', 'Untuk menghangatkan alat'], 'Kontrol memastikan gerakan eosin disebabkan oleh respirasi, bukan oleh perubahan suhu atau kebocoran.'],
      ['Tahap respirasi aerob yang paling banyak menghasilkan ATP adalah …', ['Transpor elektron', 'Glikolisis', 'Siklus Krebs', 'Dekarboksilasi oksidatif'], 'Transpor elektron berlangsung di membran dalam mitokondria. Oksigen menjadi penerima elektron terakhir dan membentuk air.']
    ] },
  potometer: { nama: 'Transpirasi Tumbuhan', sma: 1, warna: '#4d7c0f', ket: 'Ukur penguapan daun dengan potometer', waktu: 20,
    gbr: '<path d="M34 70V30" stroke="#bbf7d0" stroke-width="4"/><g fill="#86efac"><ellipse cx="22" cy="34" rx="13" ry="6" transform="rotate(20 22 34)"/><ellipse cx="47" cy="30" rx="13" ry="6" transform="rotate(-20 47 30)"/><ellipse cx="34" cy="16" rx="6" ry="12"/></g><path d="M26 52h16v18H26z" fill="#e0f2fe" stroke="#fff" stroke-width="2"/><path d="M42 66h70" stroke="#fff" stroke-width="8"/><path d="M42 66h70" stroke="#7dd3fc" stroke-width="4"/><circle cx="82" cy="66" r="3.4" fill="#fff"/><path d="M78 30c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11zM100 18c-3 5-5 7-5 9a5 5 0 0 0 10 0c0-2-2-4-5-9z" fill="#7dd3fc"/>',
    tujuan: 'Menyelidiki faktor yang memengaruhi laju transpirasi dengan mengukur gerakan gelembung pada potometer.',
    alat: ['Potometer', 'Ranting pacar air yang segar', 'Kipas angin dan lampu', 'Kantong plastik bening', 'Vaselin dan stopwatch'],
    langkah: ['Pilih keadaan lingkungan.', 'Jalankan selama 10 menit (dipercepat).', 'Baca jarak gelembung pada skala milimeter.', 'Bandingkan minimal 4 keadaan, termasuk keadaan normal.'],
    aman: 'Potong ranting di dalam air supaya udara tidak masuk ke xilem. Jauhkan kipas dan lampu dari air.',
    target: [4, 'keadaan'],
    tabel: d => ({ kepala: ['Keadaan', 'Jarak gelembung', 'Laju'], baris: d.map(x => [PK_UAP[x.k][0], x.n + ' mm', pkDes_(x.n / 10) + ' mm/menit']) }),
    grafik: d => pkBatang_(d.map(x => [PK_UAP[x.k][2], x.n]), 'Jarak gelembung (mm) dalam 10 menit'),
    soal: [
      ['Mengapa angin mempercepat transpirasi?', ['Uap air di sekitar daun terbawa pergi', 'Angin membuka lebih banyak xilem', 'Angin menambah air di akar', 'Angin menutup stomata'], 'Udara di dekat daun menjadi lebih kering, sehingga uap air lebih cepat berdifusi keluar.'],
      ['Mengapa laju transpirasi kecil saat ranting ditutup plastik?', ['Udara di sekitar daun menjadi lembap', 'Daun tidak mendapat oksigen', 'Xilem tersumbat plastik', 'Suhu daun turun sampai beku'], 'Perbedaan kadar uap air di dalam dan di luar daun mengecil, jadi difusinya melambat.'],
      ['Melalui bagian apa sebagian besar uap air keluar?', ['Stomata', 'Kutikula', 'Lentisel', 'Trikoma'], 'Stomata pada kebanyakan tumbuhan darat lebih banyak di permukaan bawah daun. Karena itu vaselin di bawah daun sangat menghambat transpirasi.'],
      ['Tarikan transpirasi membantu …', ['Mengangkut air dari akar ke daun', 'Mengangkut glukosa ke akar', 'Membentuk klorofil', 'Menyerap cahaya'], 'Air yang menguap menarik kolom air di xilem. Kolom ini tidak putus karena ada gaya kohesi dan adhesi.'],
      ['Sel apa yang mengatur membuka dan menutupnya stomata?', ['Sel penjaga', 'Sel palisade', 'Sel pengiring', 'Sel parenkim'], 'Saat sel penjaga menyerap air dan turgid, stomata membuka.']
    ] },
  tumbuh: { nama: 'Pertumbuhan Kecambah', warna: '#3f7d20', ket: 'Kacang hijau di tempat terang dan gelap', waktu: 15,
    gbr: '<path d="M14 58h92v14H14z" fill="#7c4a21"/><path d="M36 58c-4-12 4-20 0-30" stroke="#d9f99d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36 28q-14-6-16 4 10 6 16-4zm0 0q14-6 16 4-10 6-16-4z" fill="#86efac"/><path d="M82 58C76 40 90 28 80 10" stroke="#fef3c7" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M80 10q-8-3-9 3 6 3 9-3zm0 0q8-3 9 3-6 3-9-3z" fill="#fde047"/>',
    tujuan: 'Menyelidiki pengaruh cahaya dan air terhadap pertumbuhan kecambah kacang hijau selama 7 hari.',
    alat: ['Biji kacang hijau yang sudah direndam', 'Kapas dan gelas plastik', 'Kardus tertutup', 'Air dan penggaris'],
    langkah: ['Pilih tempat menyimpan dan penyiramannya.', 'Amati selama 7 hari (dipercepat).', 'Ukur tinggi kecambah dengan penggaris.', 'Bandingkan minimal 4 perlakuan.'],
    aman: 'Pakai beberapa biji pada setiap gelas, lalu hitung rata-ratanya. Hasil dari satu biji saja belum dapat dipercaya.',
    target: [4, 'perlakuan'],
    tabel: d => ({ kepala: ['Tempat', 'Air', 'Tinggi hari ke-7', 'Warna daun', 'Batang'], baris: d.map(x => { const t = PK_TEMPAT[x.c]; return [t[0], x.a ? 'Disiram' : 'Tidak disiram', x.n ? pkDes_(x.n) + ' cm' : 'Tidak tumbuh', x.n ? t[2] : '-', x.n ? t[3] : '-']; }) }),
    grafik: d => pkBatang_(d.map((x, i) => [String(i + 1), x.n]), 'Tinggi kecambah (cm) menurut urutan tabel'),
    soal: [
      ['Kecambah di tempat gelap tumbuh lebih tinggi, pucat, dan lemah. Peristiwa ini disebut …', ['Etiolasi', 'Fotosintesis', 'Dormansi', 'Transpirasi'], 'Pada etiolasi batang memanjang cepat untuk mencari cahaya, sedangkan klorofil tidak terbentuk.'],
      ['Hormon apa yang berperan dalam pemanjangan sel batang?', ['Auksin', 'Insulin', 'Tiroksin', 'Adrenalin'], 'Auksin merangsang pemanjangan sel. Cahaya memengaruhi penyebaran dan kerjanya.'],
      ['Mengapa daun kecambah di tempat gelap berwarna kuning?', ['Pembentukan klorofil memerlukan cahaya', 'Kelebihan air', 'Kekurangan oksigen', 'Terlalu banyak auksin di daun'], 'Tanpa cahaya, bahan pembentuk klorofil tidak dapat diubah menjadi klorofil.'],
      ['Mengapa biji tanpa air tidak berkecambah?', ['Air diperlukan untuk mengaktifkan enzim', 'Biji mati karena cahaya', 'Biji kekurangan klorofil', 'Air adalah sumber energi biji'], 'Perkecambahan diawali imbibisi. Air yang masuk mengaktifkan enzim yang memecah cadangan makanan.'],
      ['Dalam percobaan ini, tinggi kecambah adalah …', ['Variabel terikat', 'Variabel bebas', 'Variabel kontrol', 'Hipotesis'], 'Tinggi kecambah adalah hal yang diukur. Cahaya dan air adalah variabel bebasnya.']
    ] },
  nadi: { nama: 'Denyut Nadi dan Aktivitas', warna: '#e11d48', ket: 'Hitung denyut sebelum dan sesudah bergerak', waktu: 15,
    gbr: '<path d="M60 70C30 50 24 36 32 24c8-10 22-7 28 4 6-11 20-14 28-4 8 12 2 26-28 46z" fill="#fecdd3"/><path d="M8 44h30l6-14 10 30 10-24 5 8h43" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
    tujuan: 'Menyelidiki pengaruh aktivitas fisik terhadap frekuensi denyut nadi.',
    alat: ['Stopwatch', 'Teman sebagai subjek percobaan', 'Alat tulis'],
    langkah: ['Pilih aktivitas.', 'Hitung denyut selama 15 detik (waktu sebenarnya).', 'Masukkan jumlahnya. Frekuensi per menit = jumlah × 4.', 'Ulangi untuk keempat aktivitas.'],
    aman: 'Raba nadi di pergelangan dengan jari telunjuk dan jari tengah, bukan ibu jari. Teman yang sedang sakit atau memiliki gangguan jantung tidak perlu berlari.',
    target: [4, 'aktivitas'],
    tabel: d => ({ kepala: ['Aktivitas', 'Denyut dalam 15 detik', 'Denyut per menit'], baris: d.map(x => [PK_GERAK[x.k][0], x.n, x.n * 4]) }),
    grafik: d => pkBatang_(d.map(x => [PK_GERAK[x.k][2], x.n * 4]), 'Denyut nadi per menit'),
    soal: [
      ['Mengapa denyut nadi naik saat berlari?', ['Otot memerlukan lebih banyak oksigen dan glukosa', 'Darah menjadi lebih kental', 'Paru-paru berhenti sebentar', 'Jumlah sel darah berkurang'], 'Jantung memompa lebih cepat supaya oksigen dan glukosa cepat sampai ke otot dan CO₂ cepat dibuang.'],
      ['Denyut nadi terasa ketika darah dipompa oleh …', ['Ventrikel kiri', 'Atrium kanan', 'Ventrikel kanan', 'Atrium kiri'], 'Kontraksi ventrikel kiri mengalirkan darah ke aorta dan membuat dinding arteri berdenyut.'],
      ['Tekanan darah 120/80 mmHg. Angka 120 menunjukkan …', ['Tekanan sistol', 'Tekanan diastol', 'Jumlah denyut per menit', 'Volume darah'], 'Sistol adalah tekanan saat ventrikel berkontraksi, sedangkan diastol saat ventrikel relaksasi.'],
      ['Bagian jantung yang mengatur irama denyut adalah …', ['Nodus sinoatrial', 'Katup trikuspid', 'Septum', 'Perikardium'], 'Nodus sinoatrial (SA) di atrium kanan membangkitkan impuls listrik, sehingga disebut pemacu jantung.'],
      ['Seseorang memiliki 70 denyut per menit dan volume sekuncup 70 ml. Berapa curah jantungnya?', ['4.900 ml per menit', '140 ml per menit', '1.000 ml per menit', '700 ml per menit'], 'Curah jantung = frekuensi denyut × volume sekuncup = 70 × 70 = 4.900 ml per menit.']
    ] },
  urine: { nama: 'Uji Urine', sma: 1, warna: '#a16207', ket: 'Deteksi glukosa dan protein dalam urine', waktu: 20,
    gbr: '<path d="M38 14h44v8h-3v42a8 8 0 0 1-8 8H49a8 8 0 0 1-8-8V22h-3z" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="3"/><path d="M43 38h34v25a6 6 0 0 1-6 6H49a6 6 0 0 1-6-6z" fill="#fde047"/><path d="M66 30h8M66 40h8M66 50h8" stroke="#a16207" stroke-width="2"/><rect x="94" y="18" width="10" height="50" rx="2" fill="#fff"/><path d="M94 24h10v8H94z" fill="#b4431f"/><path d="M94 36h10v8H94z" fill="#7c3aed"/><path d="M94 48h10v8H94z" fill="#3b82f6"/>',
    tujuan: 'Menguji glukosa, protein, dan klorida dalam urine simulasi, lalu menghubungkannya dengan fungsi ginjal.',
    alat: ['Empat sampel urine simulasi', 'Larutan benedict, biuret, dan perak nitrat (AgNO₃)', 'Tabung reaksi, pipet tetes, dan penangas air'],
    langkah: ['Lakukan ketiga uji pada satu sampel.', 'Bandingkan warnanya dengan warna acuan.', 'Tentukan arti hasilnya.', 'Lanjutkan sampai keempat sampel selesai.'],
    aman: 'Perak nitrat meninggalkan noda pada kulit. Hasil uji sederhana seperti ini bukan diagnosis; pemeriksaan penyakit harus dilakukan oleh tenaga kesehatan.',
    target: [4, 'sampel'],
    tabel: d => ({ kepala: ['Sampel', 'Glukosa', 'Protein', 'Klorida', 'Kemungkinan'], baris: d.map(x => [x.o, /g/.test(x.z) ? '+' : '−', /p/.test(x.z) ? '+' : '−', '+', PK_URINE[x.z]]) }),
    soal: [
      ['Urine positif pada uji benedict. Kemungkinan orang tersebut mengalami …', ['Diabetes melitus', 'Anemia', 'Batu empedu', 'Asma'], 'Bila kadar gula darah terlalu tinggi, tidak semua glukosa dapat diserap kembali di tubulus.'],
      ['Protein ditemukan dalam urine. Bagian nefron yang mungkin terganggu adalah …', ['Glomerulus', 'Tubulus kolektivus', 'Lengkung Henle', 'Ureter'], 'Glomerulus yang sehat menahan protein. Bila rusak, protein lolos ke urine (albuminuria).'],
      ['Di bagian mana glukosa normalnya diserap kembali?', ['Tubulus kontortus proksimal', 'Glomerulus', 'Kandung kemih', 'Pelvis ginjal'], 'Pada orang sehat hampir semua glukosa diserap kembali di tubulus proksimal.'],
      ['Mengapa klorida selalu ada dalam urine yang normal?', ['Garam mineral berlebih dibuang lewat ginjal', 'Klorida berasal dari kuman', 'Ginjal membuat klorida', 'Klorida adalah hasil pencernaan protein'], 'Ion klorida dan natrium yang berlebih dikeluarkan untuk menjaga keseimbangan cairan tubuh.'],
      ['Urutan pembentukan urine yang benar adalah …', ['Filtrasi, reabsorpsi, augmentasi', 'Reabsorpsi, filtrasi, augmentasi', 'Augmentasi, filtrasi, reabsorpsi', 'Filtrasi, augmentasi, reabsorpsi'], 'Darah disaring di glomerulus, zat berguna diserap kembali, lalu sisa zat ditambahkan di tubulus distal.']
    ] },
  dihibrid: { nama: 'Persilangan Dihibrid', sma: 1, warna: '#9333ea', ket: 'Dua sifat beda dan 160 biji ercis', waktu: 20,
    gbr: '<g stroke="#fff" stroke-width="1.5"><rect x="30" y="10" width="60" height="60" rx="6" fill="#fff" fill-opacity=".2"/><path d="M45 10v60M60 10v60M75 10v60M30 25h60M30 40h60M30 55h60"/></g><g fill="#facc15"><circle cx="37" cy="17" r="5"/><circle cx="52" cy="17" r="5"/><circle cx="67" cy="17" r="5"/><circle cx="82" cy="17" r="5"/><circle cx="37" cy="32" r="5"/><circle cx="67" cy="32" r="5"/><circle cx="37" cy="47" r="5"/><circle cx="52" cy="47" r="5"/><circle cx="37" cy="62" r="5"/></g><g fill="#4ade80"><circle cx="52" cy="32" r="5"/><circle cx="82" cy="32" r="5"/><circle cx="52" cy="62" r="5"/></g><path d="m64 44 6 0 1 6-7 0zM79 44l6 0 1 6-7 0zM64 59l6 0 1 6-7 0z" fill="#facc15"/><path d="m79 59 6 0 1 6-7 0z" fill="#4ade80"/>',
    tujuan: 'Menentukan gamet, papan Punnett, dan perbandingan fenotipe pada persilangan dengan dua sifat beda.',
    alat: ['Ercis biji bulat (B) atau kisut (b)', 'Ercis biji kuning (K) atau hijau (k)', 'Papan Punnett 16 kotak', 'Lahan untuk 160 biji'],
    langkah: ['Pilih genotipe kedua induk.', 'Tentukan gamet yang dapat dibentuk setiap induk.', 'Pelajari papan Punnett yang terbentuk, lalu tanam 160 biji.', 'Bandingkan hasil dengan ramalan. Coba minimal 3 persilangan.'],
    aman: 'Hukum II Mendel berlaku untuk gen yang terletak pada kromosom berbeda. Gen yang bertautan pada kromosom yang sama memberi perbandingan yang lain.',
    target: [3, 'persilangan'],
    tabel: d => ({ kepala: ['Induk'].concat(PK_DUA.map(x => x[1])), baris: [].concat(...d.map(x => [[x.i.join(' × ') + ' (ramalan)'].concat(x.r), ['Hasil 160 biji'].concat(x.n)])) }),
    soal: [
      ['Gamet apa saja yang dapat dibentuk tanaman BbKk?', ['BK, Bk, bK, bk', 'BK dan bk', 'Bb dan Kk', 'BB, bb, KK, kk'], 'Setiap gamet menerima satu alel dari tiap pasangan. Banyaknya macam gamet 2ⁿ = 2² = 4.'],
      ['BbKk disilangkan dengan BbKk. Bagaimana perbandingan fenotipenya?', ['9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '3 : 1', '9 : 7'], '9 bulat kuning : 3 bulat hijau : 3 kisut kuning : 1 kisut hijau.'],
      ['Persilangan BbKk × bbkk disebut …', ['Uji silang (test cross)', 'Persilangan resiprok', 'Persilangan galur murni', 'Mutasi'], 'Uji silang memakai induk homozigot resesif untuk mengetahui genotipe suatu individu.'],
      ['Dari 160 biji hasil BbKk × BbKk, berapa biji kisut hijau yang diharapkan?', ['10', '30', '90', '40'], 'Peluang bbkk = 1/16. Jadi 1/16 × 160 = 10 biji.'],
      ['Pemisahan secara bebas pada hukum II Mendel terjadi saat …', ['Anafase I meiosis', 'Metafase mitosis', 'Fertilisasi', 'Interfase'], 'Pasangan kromosom homolog memisah secara acak pada anafase I, sehingga alel dari gen berbeda bebas berkombinasi.']
    ] },
  protein: { nama: 'Sintesis Protein', sma: 1, warna: '#1d4ed8', ket: 'Transkripsi, translasi, dan mutasi hemoglobin', waktu: 25,
    gbr: '<path d="M8 24q13-16 26 0t26 0 26 0 26 0" stroke="#fde68a" stroke-width="4" fill="none"/><path d="M8 24q13 16 26 0t26 0 26 0 26 0" stroke="#fca5a5" stroke-width="4" fill="none"/><path d="M60 38v10m-5-5 5 5 5-5" stroke="#fff" stroke-width="3" fill="none"/><g stroke="#fff" stroke-width="3"><path d="M22 64h76"/><circle cx="24" cy="64" r="8" fill="#86efac"/><circle cx="48" cy="64" r="8" fill="#fdba74"/><circle cx="72" cy="64" r="8" fill="#c4b5fd"/><circle cx="96" cy="64" r="8" fill="#f9a8d4"/></g>',
    tujuan: 'Melakukan transkripsi dan translasi potongan gen hemoglobin, lalu membandingkan akibat dua macam mutasi titik.',
    alat: ['Rantai cetakan DNA gen beta-globin (kodon ke-4 sampai ke-8)', 'Nukleotida RNA', 'Tabel kodon'],
    langkah: ['Pilih gen, lalu susun mRNA dengan basa pasangannya.', 'Baca setiap kodon mRNA dan cari asam aminonya pada tabel.', 'Ulangi untuk kedua gen yang bermutasi.', 'Bandingkan rantai asam aminonya.'],
    aman: 'Gen ini nyata: mutasi satu basa pada kodon ke-6 menyebabkan anemia sel sabit. Rantai protein yang sebenarnya terdiri atas 146 asam amino.',
    target: [3, 'gen'],
    tabel: d => ({ kepala: ['Gen', 'DNA cetakan', 'mRNA', 'Asam amino'], baris: d.map(x => { const g = PK_GEN[x.g]; return [g[0], g[1].map(pkDna_).join(' '), g[1].join(' '), g[1].map(k => PK_KODON[k]).join('-')]; }) }),
    soal: [
      ['DNA cetakan 3′-TAC-5′ ditranskripsi menjadi mRNA …', ['5′-AUG-3′', '5′-ATG-3′', '5′-UAC-3′', '5′-GUA-3′'], 'T berpasangan dengan A, A dengan U, dan C dengan G. AUG adalah kodon start.'],
      ['Pada anemia sel sabit, asam glutamat diganti oleh …', ['Valin', 'Lisin', 'Prolin', 'Treonin'], 'Kodon GAG berubah menjadi GUG. Valin membuat hemoglobin mudah menggumpal dan sel darah merah berbentuk sabit.'],
      ['Mutasi GAG menjadi GAA tidak mengubah protein karena …', ['Kedua kodon menyandi asam amino yang sama', 'GAA adalah kodon stop', 'mRNA tidak terbentuk', 'Ribosom melewati kodon itu'], 'Satu asam amino dapat disandi beberapa kodon. Mutasi seperti ini disebut mutasi diam (silent mutation).'],
      ['Di mana translasi berlangsung?', ['Ribosom', 'Nukleus', 'Lisosom', 'Badan Golgi'], 'mRNA dibaca di ribosom, dan tRNA membawa asam amino yang sesuai dengan kodonnya.'],
      ['Satu basa hilang di awal gen. Mengapa akibatnya sering lebih berat daripada satu basa diganti?', ['Semua kodon sesudahnya ikut bergeser', 'Gennya langsung hilang', 'mRNA menjadi untai ganda', 'Jumlah kromosom berkurang'], 'Pergeseran kerangka baca (frameshift) mengubah hampir semua asam amino setelah titik mutasi.']
    ] },
  gel: { nama: 'Elektroforesis DNA', sma: 1, warna: '#4338ca', ket: 'Sidik jari DNA untuk memecahkan kasus', waktu: 20,
    gbr: '<rect x="24" y="8" width="72" height="64" rx="6" fill="#1e1b4b"/><g fill="#a5b4fc"><path d="M31 13h8v3h-8zM46 13h8v3h-8zM61 13h8v3h-8zM76 13h8v3h-8z" opacity=".5"/><path d="M31 24h8v3h-8zM31 34h8v3h-8zM31 44h8v3h-8zM31 56h8v3h-8zM46 30h8v3h-8zM46 50h8v3h-8zM61 26h8v3h-8zM61 60h8v3h-8zM76 30h8v3h-8zM76 50h8v3h-8z"/></g><path d="M103 14h8M107 10v8" stroke="#fff" stroke-width="0"/><text x="106" y="70" font-size="16" fill="#fff" text-anchor="middle">+</text><text x="106" y="20" font-size="16" fill="#fff" text-anchor="middle">−</text>',
    tujuan: 'Memisahkan potongan DNA berdasarkan ukurannya dan membandingkan pola pitanya.',
    alat: ['Gel agarosa dan alat elektroforesis', 'Sampel DNA yang sudah diperbanyak dengan PCR', 'Penanda ukuran (DNA ladder)', 'Pewarna DNA dan lampu UV'],
    langkah: ['Pilih kasus dan masukkan sampel ke sumur gel.', 'Nyalakan arus listrik.', 'Warnai gel, lalu bandingkan pita DNA-nya.', 'Tentukan jawabannya dan selesaikan ketiga kasus.'],
    aman: 'Matikan arus sebelum membuka alat. Pakai sarung tangan karena beberapa pewarna DNA berbahaya, dan jangan melihat lampu UV tanpa pelindung. Uji sungguhan memakai belasan penanda DNA, bukan hanya beberapa pita.',
    target: [3, 'kasus'],
    tabel: d => ({ kepala: ['Kasus', 'Pita yang dibandingkan', 'Kesimpulan'], baris: d.map(x => { const k = PK_KASUS[x.k]; return [k.nama, k.bukti, k.lajur[k.benar][0]]; }) }),
    soal: [
      ['Mengapa DNA bergerak ke kutub positif?', ['Gugus fosfatnya bermuatan negatif', 'Basanya bermuatan positif', 'DNA tertarik cahaya UV', 'Gel mendorong DNA'], 'Rangka gula-fosfat DNA bermuatan negatif, sehingga DNA tertarik ke elektrode positif (anode).'],
      ['Potongan DNA mana yang bergerak paling jauh?', ['Yang paling pendek', 'Yang paling panjang', 'Yang paling banyak', 'Semuanya sama'], 'Potongan pendek lebih mudah melewati pori-pori gel.'],
      ['Untuk apa DNA ladder dimasukkan?', ['Memperkirakan ukuran potongan DNA', 'Memotong DNA', 'Mewarnai DNA', 'Memperbanyak DNA'], 'Ladder berisi potongan yang ukurannya sudah diketahui, sehingga dapat dipakai sebagai pembanding.'],
      ['Enzim yang memotong DNA pada urutan tertentu adalah …', ['Enzim restriksi', 'DNA ligase', 'Amilase', 'RNA polimerase'], 'Enzim restriksi mengenali urutan basa khusus. DNA ligase berfungsi menyambungkannya kembali.'],
      ['Mengapa setiap pita anak harus ada pada ibu atau ayahnya?', ['Separuh DNA berasal dari ibu dan separuh dari ayah', 'DNA anak sama persis dengan ibu', 'DNA berubah setiap hari', 'Ayah hanya memberi kromosom Y'], 'Anak menerima satu set kromosom dari ibu dan satu set dari ayah.']
    ] },
  seleksi: { nama: 'Seleksi Alam Ngengat', sma: 1, warna: '#57534e', ket: 'Jadilah burung pemangsa di dua hutan', waktu: 15,
    gbr: '<path d="M18 0h36v80H18z" fill="#d6d3c4"/><path d="M66 0h36v80H66z" fill="#292524"/><g fill="#1c1917"><path d="M36 34l-13-9q-5 12 4 17zm0 0 13-9q5 12-4 17z"/><rect x="34" y="28" width="4" height="18" rx="2"/></g><g fill="#e7e5d8"><path d="M84 50l-13-9q-5 12 4 17zm0 0 13-9q5 12-4 17z"/><rect x="82" y="44" width="4" height="18" rx="2"/></g>',
    tujuan: 'Menyelidiki bagaimana warna lingkungan mengubah perbandingan ngengat terang dan gelap dari generasi ke generasi.',
    alat: ['Populasi 20 ngengat: 10 terang dan 10 gelap', 'Batang pohon berlumut (terang) dan berjelaga (gelap)', 'Pemangsa: kamu'],
    langkah: ['Pilih hutan, lalu lepaskan ngengat.', 'Ketuk ngengat secepatnya. Kamu harus menangkap 10 ekor.', 'Ngengat yang selamat berkembang biak menjadi 20 ekor lagi.', 'Lakukan 3 generasi pada setiap hutan.'],
    aman: 'Percobaan ini meniru ngengat Biston betularia di Inggris. Bentuk gelapnya bertambah saat Revolusi Industri dan berkurang lagi setelah udara menjadi lebih bersih.',
    target: [6, 'generasi'],
    tabel: d => ({ kepala: ['Hutan', 'Generasi', 'Ngengat terang', 'Ngengat gelap'], baris: d.map(x => [x.h === 'c' ? 'Batang terang' : 'Batang gelap', x.g, `${20 - x.n} dari 20`, `${x.n} dari 20`]) }),
    grafik: d => pkBatang_(d.map(x => [(x.h === 'c' ? 'T' : 'G') + x.g, x.n]), 'Jumlah ngengat gelap (T = batang terang, G = batang gelap)'),
    soal: [
      ['Mengapa ngengat gelap bertambah di hutan yang berjelaga?', ['Lebih sulit dilihat pemangsa sehingga lebih banyak yang berkembang biak', 'Jelaga mengubah warna sayapnya', 'Ngengat berusaha menjadi gelap', 'Ngengat terang pindah semua'], 'Lingkungan menyeleksi variasi yang sudah ada. Individu yang selamat mewariskan gennya.'],
      ['Dari mana asalnya variasi warna ngengat?', ['Mutasi dan rekombinasi gen', 'Kebiasaan bersembunyi', 'Makanan ngengat dewasa', 'Pilihan ngengat'], 'Mutasi menghasilkan alel baru. Seleksi alam tidak menciptakan variasi, tetapi memilihnya.'],
      ['Yang mengalami evolusi adalah …', ['Populasi', 'Satu individu', 'Satu organ', 'Satu sel tubuh'], 'Evolusi adalah perubahan frekuensi alel dalam populasi dari generasi ke generasi.'],
      ['Pergeseran populasi ke satu sifat ekstrem disebut seleksi …', ['Terarah', 'Stabilisasi', 'Disruptif', 'Buatan'], 'Pada seleksi terarah, satu bentuk ekstrem lebih menguntungkan sehingga jumlahnya terus bertambah.'],
      ['Contoh lain seleksi alam yang terjadi saat ini adalah …', ['Bakteri yang kebal antibiotik', 'Ayam potong yang cepat besar', 'Rambut yang dicat', 'Otot yang membesar karena latihan'], 'Antibiotik membunuh bakteri yang peka. Bakteri yang kebal selamat dan memperbanyak diri.']
    ] },
  kunci: { nama: 'Kunci Determinasi', warna: '#0f766e', ket: 'Tentukan kelas delapan hewan bertulang belakang', waktu: 15,
    gbr: '<path d="M60 12v14M60 26H30v14M60 26h30v14M30 54v0M90 54v0" stroke="#fff" stroke-width="3" fill="none"/><circle cx="60" cy="11" r="7" fill="#fde68a"/><g font-size="26" text-anchor="middle"><text x="30" y="66">🐸</text><text x="90" y="66">🦇</text></g>',
    tujuan: 'Menggunakan kunci determinasi (kunci dikotom) untuk menentukan kelas hewan vertebrata.',
    alat: ['Kartu ciri delapan hewan', 'Kunci determinasi vertebrata'],
    langkah: ['Baca ciri hewan pada kartu.', 'Pilih pernyataan yang sesuai pada kunci.', 'Ikuti nomor berikutnya sampai menemukan kelasnya.', 'Catat jalur kuncinya untuk kedelapan hewan.'],
    aman: 'Saat mengamati hewan di alam, jangan menyentuh hewan yang tidak dikenal. Foto dan catat cirinya, lalu biarkan hewan itu tetap di tempatnya.',
    target: [8, 'hewan'],
    tabel: d => ({ kepala: ['Hewan', 'Jalur kunci', 'Kelas'], baris: d.map(x => { const h = PK_HEWAN[x.h]; return [h[1], h[3], h[4]]; }) }),
    soal: [
      ['Mengapa paus dan lumba-lumba termasuk Mammalia?', ['Menyusui dan bernapas dengan paru-paru', 'Hidup di laut', 'Memiliki sirip', 'Berdarah dingin'], 'Tempat hidup bukan dasar utama klasifikasi. Lumba-lumba menyusui, bernapas dengan paru-paru, dan bersuhu tubuh tetap.'],
      ['Kunci dikotom selalu memberi … pilihan pada setiap nomor.', ['Dua', 'Tiga', 'Empat', 'Lima'], 'Dikotom berarti bercabang dua. Kedua pernyataannya saling berlawanan.'],
      ['Ciri apa yang membedakan Amphibia dari Reptilia?', ['Kulit lembap tanpa sisik', 'Bertulang belakang', 'Suhu tubuh berubah', 'Bertelur'], 'Kulit Amphibia tipis dan lembap untuk membantu pernapasan, sedangkan kulit Reptilia kering dan bersisik.'],
      ['Penulisan nama ilmiah harimau yang benar adalah …', ['Panthera tigris', 'panthera tigris', 'Panthera Tigris', 'PANTHERA tigris'], 'Kata pertama (genus) diawali huruf besar dan kata kedua huruf kecil. Keduanya dicetak miring atau digarisbawahi terpisah.'],
      ['Urutan takson dari yang tertinggi adalah …', ['Kingdom, filum, kelas, ordo, famili, genus, spesies', 'Kingdom, kelas, filum, ordo, genus, famili, spesies', 'Spesies, genus, famili, ordo, kelas, filum, kingdom', 'Filum, kingdom, ordo, kelas, famili, genus, spesies'], 'Makin rendah takson, makin sedikit anggotanya dan makin banyak persamaan cirinya.']
    ] },
  gram: { nama: 'Pewarnaan Gram', sma: 1, warna: '#a21caf', ket: 'Bedakan bakteri Gram positif dan negatif', waktu: 20,
    gbr: '<circle cx="60" cy="40" r="34" fill="#fdf4ff"/><g fill="#6b21a8"><circle cx="44" cy="30" r="5"/><circle cx="52" cy="26" r="5"/><circle cx="50" cy="35" r="5"/><circle cx="41" cy="39" r="5"/></g><g stroke="#ec4899" stroke-width="7" stroke-linecap="round"><path d="m66 34 12-5M64 50l12 5M48 56l9 6"/></g>',
    tujuan: 'Melakukan pewarnaan Gram dengan urutan yang benar, lalu menentukan jenis Gram dan bentuk bakteri.',
    alat: ['Biakan empat bakteri', 'Kristal violet, lugol, alkohol 96%, dan safranin', 'Kaca benda, jarum ose, dan pembakar spiritus', 'Mikroskop dengan objektif 100× dan minyak imersi'],
    langkah: ['Pilih preparat yang sudah difiksasi.', 'Teteskan keempat zat dengan urutan yang tepat.', 'Amati warna dan bentuk selnya.', 'Tentukan jenis Gram dan bentuknya untuk keempat bakteri.'],
    aman: 'Sterilkan ose sebelum dan sesudah dipakai. Praktikum bakteri sungguhan memerlukan pendampingan guru, jas lab, dan sarung tangan. Bakteri penyebab penyakit tidak boleh dibiakkan di sekolah.',
    target: [4, 'bakteri'],
    tabel: d => ({ kepala: ['Bakteri', 'Warna akhir', 'Gram', 'Bentuk'], baris: d.map(x => { const b = PK_BAKTERI[x.b]; return [b[0], b[1] ? 'Ungu' : 'Merah muda', b[1] ? 'Positif' : 'Negatif', b[2] === 'k' ? 'Kokus' : 'Basil']; }) }),
    soal: [
      ['Mengapa bakteri Gram positif tetap ungu setelah diberi alkohol?', ['Lapisan peptidoglikannya tebal', 'Tidak memiliki dinding sel', 'Membran luarnya tebal', 'Memiliki klorofil'], 'Peptidoglikan yang tebal menahan kompleks kristal violet dan yodium di dalam sel.'],
      ['Apa warna akhir bakteri Gram negatif?', ['Merah muda', 'Ungu', 'Hijau', 'Tidak berwarna'], 'Alkohol melunturkan warna ungunya, lalu safranin memberi warna merah muda.'],
      ['Apa fungsi lugol dalam pewarnaan ini?', ['Mengikat kristal violet supaya lebih kuat', 'Melunturkan warna', 'Memberi warna merah', 'Membunuh bakteri'], 'Lugol berperan sebagai mordan: membentuk kompleks besar dengan kristal violet.'],
      ['Bakteri berbentuk bulat yang bergerombol seperti anggur disebut …', ['Stafilokokus', 'Streptokokus', 'Basil', 'Spirilum'], 'Streptokokus tersusun seperti rantai, basil berbentuk batang, dan spirilum berbentuk spiral.'],
      ['Mengapa jenis Gram penting diketahui dokter?', ['Membantu memilih antibiotik', 'Menentukan golongan darah', 'Mengukur suhu tubuh', 'Menghitung sel darah merah'], 'Struktur dinding sel memengaruhi kepekaan bakteri. Penisilin, misalnya, menghambat pembentukan peptidoglikan.']
    ] },
  kuadrat: { nama: 'Metode Kuadrat', warna: '#166534', ket: 'Perkirakan jumlah tumbuhan di padang', waktu: 20,
    gbr: '<rect x="14" y="8" width="92" height="64" rx="6" fill="#86efac"/><g fill="#166534"><path d="M26 62q-4-12-8-12 6 2 8 12zm0 0q4-12 8-12-6 2-8 12zM92 28q-4-12-8-12 6 2 8 12zm0 0q4-12 8-12-6 2-8 12z"/></g><g fill="#f472b6"><circle cx="56" cy="34" r="5"/><circle cx="70" cy="48" r="5"/><circle cx="34" cy="22" r="5"/></g><rect x="44" y="24" width="38" height="36" fill="none" stroke="#fff" stroke-width="4"/>',
    tujuan: 'Memperkirakan populasi tiga jenis tumbuhan di padang rumput dengan mengambil sampel kuadrat.',
    alat: ['Bingkai kuadrat 4 m × 4 m', 'Peta padang 20 m × 20 m', 'Alat tulis dan buku identifikasi'],
    langkah: ['Ketuk peta untuk meletakkan kuadrat.', 'Hitung setiap jenis tumbuhan di dalam kuadrat.', 'Ulangi di 5 tempat yang berbeda secara acak.', 'Hitung kerapatan dan perkirakan jumlah di seluruh padang.'],
    aman: 'Pakai sepatu tertutup dan lengan panjang di lapangan. Letakkan kuadrat secara acak, bukan hanya di tempat yang banyak tumbuhannya.',
    target: [5, 'kuadrat'],
    tabel: d => { const j = [0, 1, 2].map(i => d.reduce((a, x) => a + x.n[i], 0)), luas = d.length * 16;
      return { kepala: ['Kuadrat'].concat(PK_RUMPUT.map(x => x[0])), baris: d.map((x, i) => [i + 1].concat(x.n)).concat([['Kerapatan per m²'].concat(j.map(x => (x / luas).toFixed(2).replace('.', ','))), ['Perkiraan di 400 m²'].concat(j.map(x => Math.round(x / luas * 400)))]) }; },
    soal: [
      ['Dalam 5 kuadrat seluas total 80 m² ditemukan 20 putri malu. Berapa kerapatannya?', ['0,25 per m²', '4 per m²', '0,2 per m²', '16 per m²'], 'Kerapatan = jumlah individu : luas sampel = 20 : 80 = 0,25 individu per m².'],
      ['Mengapa kuadrat diletakkan secara acak?', ['Supaya sampel mewakili seluruh padang', 'Supaya cepat selesai', 'Supaya hasilnya besar', 'Supaya tumbuhan tidak rusak'], 'Memilih tempat yang ramai saja membuat perkiraan terlalu tinggi.'],
      ['Bagaimana cara membuat perkiraan lebih teliti?', ['Menambah jumlah kuadrat', 'Mengurangi jumlah kuadrat', 'Menghitung satu jenis saja', 'Memilih tempat yang kosong'], 'Makin banyak sampel, makin kecil pengaruh kebetulan.'],
      ['Semua ilalang di padang itu membentuk satu …', ['Populasi', 'Komunitas', 'Ekosistem', 'Individu'], 'Populasi adalah kumpulan individu sejenis di suatu tempat. Beberapa populasi membentuk komunitas.'],
      ['Untuk hewan yang berpindah-pindah, metode yang lebih sesuai adalah …', ['Tangkap, tandai, lepas, tangkap ulang', 'Kuadrat', 'Menghitung dari foto satu kali', 'Menimbang tanah'], 'Metode CMRR memperkirakan populasi dari perbandingan hewan bertanda pada tangkapan kedua.']
    ] }
});

/* ---------- Data percobaan ---------- */
const PK_FASE = [['i', 'Interfase'], ['p', 'Profase'], ['m', 'Metafase'], ['a', 'Anafase'], ['t', 'Telofase']];
const PK_CIRI_FASE = { i: 'Membran inti masih utuh dan kromosom belum terlihat.', p: 'Benang kromosom menebal dan membran inti mulai hilang.', m: 'Kromosom berjajar di tengah sel.', a: 'Kromatid ditarik ke dua kutub.', t: 'Dua inti baru terbentuk dan sekat sel mulai muncul.' };
/* bahan: nama, aktivitas, warna */
const PK_ENZIM = { b: { segar: ['Hati segar', 1, '#7f1d1d'], rebus: ['Hati direbus', 0, '#a8896c'], kentang: ['Kentang', .45, '#f3dc8c'] }, t: { 0: .15, 25: .7, 37: 1, 60: .25, 90: .01 }, p: { 3: .1, 7: 1, 11: .3 } };
/* organisme: nama, ml oksigen per 10 menit pada 25 derajat */
const PK_NAPAS = { j1: ['Jangkrik 1 gram', .16], j2: ['Jangkrik 2 gram', .32], k2: ['Kecambah 2 gram', .1], o: ['Kosong (kontrol)', 0] };
/* keadaan: nama, jarak gelembung (mm), nama pendek */
const PK_UAP = { n: ['Normal', 22, 'Normal'], a: ['Kipas angin', 47, 'Angin'], l: ['Lampu terang', 36, 'Lampu'], p: ['Ditutup plastik', 7, 'Plastik'], v: ['Bawah daun diberi vaselin', 4, 'Vaselin'] };
/* tempat: nama, tinggi hari ke-7, warna daun, batang, warna latar, warna gambar daun dan batang */
const PK_TEMPAT = { t: ['Terang', 9, 'Hijau', 'Tebal dan tegak', '#e8f6ff', '#4d9f33', '#9cc76b'], r: ['Remang', 12.5, 'Hijau pucat', 'Agak tipis', '#b9c6d2', '#a3bf4d', '#c3d48a'], g: ['Gelap', 17, 'Kuning pucat', 'Panjang dan lemah', '#4b5563', '#ead65c', '#f4efcf'] };
const PK_GERAK = { d: ['Duduk tenang', 72, 'Duduk'], j: ['Setelah berjalan', 96, 'Jalan'], l: ['Setelah berlari 3 menit', 140, 'Lari'], i: ['Lima menit setelah berlari', 84, 'Istirahat'] };
const PK_URINE = { n: 'Normal', g: 'Diduga diabetes melitus', p: 'Diduga gangguan glomerulus', gp: 'Diduga keduanya' };
const PK_DUA = [['BK', 'Bulat kuning'], ['Bk', 'Bulat hijau'], ['bK', 'Kisut kuning'], ['bk', 'Kisut hijau']];
const PK_KODON = { ACU: 'Thr', CCU: 'Pro', GAG: 'Glu', GAA: 'Glu', GUG: 'Val', AAG: 'Lys' };
const PK_AMINO = { Thr: 'treonin', Pro: 'prolin', Glu: 'asam glutamat', Val: 'valin', Lys: 'lisin' };
const PK_GEN = [['Hemoglobin normal', ['ACU', 'CCU', 'GAG', 'GAG', 'AAG'], 'Rantai normal: Thr-Pro-Glu-Glu-Lys.'],
  ['Mutasi 1', ['ACU', 'CCU', 'GUG', 'GAG', 'AAG'], 'Asam amino ketiga berubah dari Glu menjadi Val. Inilah mutasi penyebab anemia sel sabit.'],
  ['Mutasi 2', ['ACU', 'CCU', 'GAA', 'GAG', 'AAG'], 'Basanya berubah, tetapi asam aminonya tetap Glu. Ini mutasi diam.']];
const pkDna_ = k => k.split('').map(b => ({ A: 'T', U: 'A', G: 'C', C: 'G' })[b]).join('');
const PK_LADDER = [1000, 800, 600, 400, 200, 100];
/* pilihan jawaban ada pada lajur ber-indeks di "calon" */
const PK_KASUS = [
  { nama: 'Pencurian di sekolah', tanya: 'DNA siapa yang ditemukan di tempat kejadian?', bukti: 'TKP dan tiga tersangka', calon: [1, 2, 3], benar: 2, lajur: [['TKP', [900, 520, 300, 150]], ['Tersangka 1', [900, 450, 300, 120]], ['Tersangka 2', [900, 520, 300, 150]], ['Tersangka 3', [700, 520, 260, 150]]], ket: 'Keempat pita Tersangka 2 sejajar dengan pita dari TKP.' },
  { nama: 'Mencari ayah kandung', tanya: 'Siapa ayah kandung anak ini?', bukti: 'Ibu, anak, dan dua calon ayah', calon: [2, 3], benar: 3, lajur: [['Ibu', [850, 420]], ['Anak', [850, 280]], ['Pria A', [700, 180]], ['Pria B', [600, 280]]], ket: 'Pita 850 berasal dari ibu. Pita 280 hanya dimiliki Pria B.' },
  { nama: 'Asal daging', tanya: 'Dari hewan apa sampel daging ini?', bukti: 'Sampel daging dan tiga pembanding', calon: [1, 2, 3], benar: 1, lajur: [['Sampel', [650, 350]], ['Sapi', [650, 350]], ['Ayam', [500, 220]], ['Kambing', [760, 350]]], ket: 'Kedua pita sampel sejajar dengan pita sapi. Pita 350 juga dimiliki kambing, jadi satu pita saja tidak cukup.' }];
/* hewan: gambar, nama, ciri, jalur kunci, kelas */
const PK_HEWAN = [['🐸', 'Katak sawah', 'Suhu tubuhnya mengikuti lingkungan. Kulitnya licin dan lembap tanpa sisik. Saat berudu bernapas dengan insang, setelah dewasa dengan paru-paru dan kulit.', '1b-3b-4a', 'Amphibia'],
  ['🐬', 'Lumba-lumba', 'Hidup di laut dan memiliki sirip. Suhu tubuhnya tetap, bernapas dengan paru-paru, tidak berbulu, dan menyusui anaknya.', '1a-2b', 'Mammalia'],
  ['🐍', 'Ular sanca', 'Suhu tubuhnya mengikuti lingkungan. Kulitnya kering dan bersisik. Bernapas dengan paru-paru sejak menetas.', '1b-3b-4b', 'Reptilia'],
  ['🐧', 'Penguin', 'Suhu tubuhnya tetap. Tubuhnya tertutup bulu, bertelur, dan sayapnya dipakai untuk berenang.', '1a-2a', 'Aves'],
  ['🐟', 'Ikan nila', 'Suhu tubuhnya mengikuti lingkungan. Bernapas dengan insang seumur hidup dan berenang dengan sirip.', '1b-3a', 'Pisces'],
  ['🦇', 'Kelelawar', 'Suhu tubuhnya tetap. Dapat terbang dengan selaput di antara jarinya, tubuhnya berambut, dan menyusui anaknya.', '1a-2b', 'Mammalia'],
  ['🐢', 'Penyu hijau', 'Hidup di laut tetapi bertelur di pantai. Suhu tubuhnya mengikuti lingkungan, bernapas dengan paru-paru sejak menetas, dan kulitnya bersisik.', '1b-3b-4b', 'Reptilia'],
  ['🦅', 'Elang', 'Suhu tubuhnya tetap. Tubuhnya tertutup bulu, bertelur, dan terbang dengan sayap.', '1a-2a', 'Aves']];
/* kunci: nomor -> [pernyataan a, tujuan a, pernyataan b, tujuan b] */
const PK_KUNCI = { 1: ['Suhu tubuh tetap', 2, 'Suhu tubuh berubah mengikuti lingkungan', 3], 2: ['Tubuh tertutup bulu dan bertelur', 'Aves', 'Menyusui anaknya', 'Mammalia'], 3: ['Bernapas dengan insang seumur hidup', 'Pisces', 'Hewan dewasa bernapas dengan paru-paru', 4], 4: ['Kulit lembap tanpa sisik', 'Amphibia', 'Kulit kering dan bersisik', 'Reptilia'] };
/* bakteri: nama, Gram positif, bentuk (k/b), susunan */
const PK_BAKTERI = [['Staphylococcus aureus', 1, 'k', 'anggur'], ['Escherichia coli', 0, 'b', ''], ['Bacillus subtilis', 1, 'b', ''], ['Neisseria sicca', 0, 'k', 'pasang']];
const PK_ZAT = [['k', 'Kristal violet'], ['l', 'Lugol'], ['a', 'Alkohol'], ['s', 'Safranin']];
const PK_RUMPUT = [['Putri malu', 110], ['Rumput teki', 75], ['Ilalang', 45]];

/* ---------- Alat bantu ---------- */
const pkMeja_ = (label, tinggi, isi, meja) => `<div class="pk-meja"><svg viewBox="0 0 360 ${tinggi}" role="img" aria-label="${label}">${meja === false ? '' : `<rect y="${tinggi - 30}" width="360" height="30" fill="#c79a6b"/><rect y="${tinggi - 30}" width="360" height="5" fill="#a97d50"/>`}${isi}</svg></div>`;
/** Deretan pilihan yang mengisi S.lab.u[kunci]. Angka tetap menjadi angka. */
const pkOpsi_ = (label, kunci, list) => `<label>${label}</label><div class="pk-pilih">${list.map(([v, t]) => { const on = String(S.lab.u[kunci]) === String(v); return `<button class="chip ${on ? 'on' : ''}" aria-pressed="${on}" onclick="act.pkSet('${kunci}',${typeof v === 'number' ? v : `'${v}'`})">${t}</button>`; }).join('')}</div>`;
const pkTombol_ = (teks, aksi) => `<div id="pkSaran"></div><button class="btn full" id="pkMulai" style="min-height:50px" onclick="act.${aksi}()">${teks}</button>`;
const pkSaran_ = (teks, kls) => { $('#pkSaran').innerHTML = teks ? `<div class="pk-tanda ${kls || ''}">${teks}</div>` : ''; };
const pkTulis_ = (id, o) => { const e = $(id); for (const k in o) if (k === 'teks') e.textContent = o[k]; else e.setAttribute(k, o[k]); };
/** Menjalankan percobaan berwaktu: tiap(bagian 0..1, dt), lalu selesai(). Pilihan dikunci selama berjalan. */
function pkJalan_(lama, tiap, selesai){
  const u = S.lab.u; if (u.jalan) return;
  let w = 0; u.jalan = true; pkKunciAlat_(true); pkSaran_('');
  pkPutar_(dt => { w = Math.min(lama, w + dt); tiap(w / lama, dt); if (w < lama) return; u.jalan = false; selesai(); return false; });
}
/** Siswa membaca alat ukur sendiri. Setelah tiga kali keliru, angkanya ditunjukkan supaya tidak buntu. */
function pkBaca_(label, satuan, benar, selisih, catat){
  S.lab.u.baca = { benar, selisih, catat, satuan, coba: 0 };
  $('#pkMulai').hidden = true;
  $('#pkSaran').innerHTML = `<label for="pkAngka" style="margin-top:0">${label}</label><div class="pk-baca"><input id="pkAngka" inputmode="decimal" autocomplete="off" onkeydown="if(event.key==='Enter')act.pkCatatAngka()"><b>${satuan}</b><button class="btn" onclick="act.pkCatatAngka()">Catat</button></div><div id="pkBacaKet"></div>`;
}
const pkSudah_ = (cocok, pesan) => { const ada = S.lab.st.data.some(cocok); if (ada) pkSaran_(pesan || 'Keadaan ini sudah dicoba. Pilih yang lain.'); return ada; };
const pkSatuFaktor_ = kunci => {
  const L = S.lab, a = L.st.data[L.st.data.length - 1]; if (!a) return;
  const n = kunci.filter(k => a[k] !== L.u[k]).length;
  if (n > 1) pkSaran_('Ada lebih dari satu faktor yang berubah dari percobaan terakhir. Penyebab perbedaannya nanti sulit dipastikan.', 'no');
};

/* ---------- Mitosis ---------- */
function pkSelFase_(f, benih){
  const r = n => pkAcak_(benih, n), W = '#5b21b6';
  if (f === 'i') return `<circle r="15" fill="#c4a7ea" stroke="#7c5cb5" stroke-width="1.6"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${((r(i) - .5) * 20).toFixed(1)}" cy="${((r(i + 20) - .5) * 20).toFixed(1)}" r="1.1" fill="#8b6bc4"/>`).join('')}<circle cx="${(r(50) * 8 - 4).toFixed(1)}" cy="${(r(51) * 8 - 4).toFixed(1)}" r="3.6" fill="#6b46b0"/>`;
  if (f === 'p') return `<circle r="17" fill="none" stroke="#b39ad8" stroke-width="1" stroke-dasharray="3 5"/><g fill="none" stroke="${W}" stroke-width="2.6" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => { const a = i * .7 + r(i), R = 4 + r(i + 9) * 8, x = Math.cos(a) * R, y = Math.sin(a) * R; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(r(i + 30) * 8 - 4).toFixed(1)} ${(r(i + 40) * 10 - 5).toFixed(1)} ${(r(i + 60) * 10 - 5).toFixed(1)} ${(r(i + 70) * 10 - 5).toFixed(1)}"/>`; }).join('')}</g>`;
  const spindel = [-14, -7, 0, 7, 14].map(y => `<path d="M-32 0Q0 ${y * 2} 32 0" fill="none" stroke="#b9a4dc" stroke-width=".9"/>`).join('');
  if (f === 'm') return `${spindel}<g fill="none" stroke="${W}" stroke-width="3.4" stroke-linecap="round">${[-15, -9, -3, 3, 9, 15].map((y, i) => `<path d="M${-4 - r(i) * 2} ${y - 1}Q0 ${y + 1} ${4 + r(i + 5) * 2} ${y - 1}"/>`).join('')}</g>`;
  if (f === 'a') return `${spindel}<g fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round">${[-1, 1].map(s => [-11, -5, 1, 7, 12].map((y, i) => `<path d="M${s * (8 + r(i) * 2)} ${y - 3}L${s * 17} ${y * .7}L${s * (9 + r(i + 7) * 2)} ${y + 3}"/>`).join('')).join('')}</g>`;
  return `<path d="M0-28V28" stroke="#8b6bc4" stroke-width="2" stroke-dasharray="5 3"/><ellipse cx="-20" rx="8" ry="11" fill="#7c4fc4" stroke="#5b21b6"/><ellipse cx="20" rx="8" ry="11" fill="#7c4fc4" stroke="#5b21b6"/>`;
}
PK_COBA.mitosis = (L, el) => {
  const u = L.u, sel = acakUrutan('iiiiiippppmmaatt'.split(''), L.st.benih), kenal = i => L.st.data.some(d => d.n === i), sisa = sel.findIndex((f, i) => !kenal(i));
  if (u.n == null) u.n = -1;
  el.innerHTML = pkMeja_('Enam belas sel ujung akar bawang', 288, `<rect width="360" height="288" fill="#f3ecfb"/>${sel.map((f, i) => { const x = i % 4 * 88 + 6, y = (i >> 2) * 70 + 6;
      return `<g data-sel="${i}" role="button" tabindex="0" aria-label="Sel ${i + 1}${kenal(i) ? ', ' + PK_FASE.find(z => z[0] === f)[1] : ''}" onclick="act.pkSet('n',${i})"><rect x="${x}" y="${y}" width="84" height="66" rx="7" fill="${kenal(i) ? '#dff5e4' : '#fbf7ff'}" stroke="${u.n === i ? '#be185d' : '#9a80c4'}" stroke-width="${u.n === i ? 4 : 2}"/><g transform="translate(${x + 42} ${y + 33})">${pkSelFase_(f, i + 3)}</g>${kenal(i) ? `<text x="${x + 6}" y="${y + 15}" font-size="12" fill="#15803d">✓</text>` : ''}</g>`; }).join('')}`, false) +
    `<div class="card">${sisa < 0 ? '<div class="pk-tanda ok" style="margin:0">Semua sel sudah dikenali.</div>' : u.n < 0 ? '<div class="pk-tanda" style="margin:0">Ketuk salah satu sel untuk menentukan fasenya.</div>'
      : kenal(u.n) ? `<div class="pk-tanda ok" style="margin:0"><b>${PK_FASE.find(z => z[0] === sel[u.n])[1]}.</b> ${PK_CIRI_FASE[sel[u.n]]} Ketuk sel berikutnya.</div>`
      : `<label style="margin-top:0">Fase sel ke-${u.n + 1}</label><div class="pk-pilih">${PK_FASE.map(f => `<button class="chip" onclick="act.pkFase('${f[0]}')">${f[1]}</button>`).join('')}</div><div id="pkSaran"></div>`}</div>`;
  u.sel = sel;
};

/* ---------- Enzim ---------- */
PK_COBA.enzim = (L, el) => {
  const u = L.u; if (!u.b) Object.assign(u, { b: 'segar', t: 37, p: 7 });
  u.jalan = false;
  el.innerHTML = pkMeja_('Tabung reaksi berisi ' + PK_ENZIM.b[u.b][0], 230, `<rect x="118" y="60" width="124" height="140" rx="8" fill="${u.t >= 60 ? '#fde2d5' : u.t ? '#d9eefa' : '#e6f7ff'}" stroke="#6b93ab" stroke-width="2.5"/>${u.t ? '' : '<g fill="#fff" stroke="#a5cfe4"><path d="M126 70h16v14h-16zM218 88h16v14h-16zM128 120h16v14h-16zM216 140h16v14h-16z"/></g>'}
      <clipPath id="pkTab"><path d="M160 22v146a20 20 0 0 0 40 0V22z"/></clipPath><g clip-path="url(#pkTab)"><rect x="160" y="140" width="40" height="50" fill="#cfeaf7"/><rect id="pkBusa" x="160" y="140" width="40" height="0" fill="#fff"/><g id="pkGbusa" fill="none" stroke="#cbd5e1"></g><ellipse cx="180" cy="178" rx="15" ry="9" fill="${PK_ENZIM.b[u.b][2]}"/></g>
      <path d="M156 20h48M160 20v148a20 20 0 0 0 40 0V20" fill="none" stroke="#5f8aa6" stroke-width="3" stroke-linecap="round"/>
      ${[0, 2, 4, 6, 8].map(n => `<path d="M206 ${140 - n * 14}h8" stroke="#1d2748" stroke-width="1.5"/><text x="218" y="${144 - n * 14}" font-size="11" fill="#1d2748">${n}</text>`).join('')}<text x="232" y="32" font-size="11" fill="#1d2748">cm</text>
      <g id="pkLidi" opacity="0"><path d="M206 18 290 6" stroke="#b07b45" stroke-width="5" stroke-linecap="round"/><circle cx="204" cy="18" r="4" fill="#ef4444"/><path id="pkApi" fill="#fbbf24"/></g>
      <text x="14" y="26" font-size="13" fill="#1d2748">${u.t} °C, pH ${u.p}</text>`) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Bahan', 'b', Object.keys(PK_ENZIM.b).map(k => [k, PK_ENZIM.b[k][0]]))}${pkOpsi_('Suhu', 't', [0, 25, 37, 60, 90].map(x => [x, x + ' °C']))}${pkOpsi_('pH', 'p', [[3, '3 (asam)'], [7, '7 (netral)'], [11, '11 (basa)']])}</div>${pkTombol_('Tambahkan H₂O₂', 'pkEnzim')}</div>`;
  pkSatuFaktor_(['b', 't', 'p']);
};

/* ---------- Respirometer ---------- */
PK_COBA.respirasi = (L, el) => {
  const u = L.u; if (!u.o) Object.assign(u, { o: 'j1', t: 25, k: 1 });
  u.jalan = false;
  const isi = u.o === 'o' ? '' : u.o === 'k2' ? Array.from({ length: 9 }, (_, i) => `<g transform="translate(${30 + i % 5 * 13} ${176 - (i / 5 | 0) * 14})"><circle r="6" fill="#8aa84a"/><path d="M3-4q9-6 6-14" stroke="#f5f0d8" stroke-width="3" fill="none"/></g>`).join('')
    : Array.from({ length: u.o === 'j2' ? 4 : 2 }, (_, i) => `<g transform="translate(${36 + i % 2 * 32} ${172 - (i >> 1) * 26})" stroke="#5b3714" stroke-width="2" fill="none"><ellipse rx="12" ry="5.5" fill="#7a4a1c" stroke="none"/><circle cx="12" cy="-2" r="4.5" fill="#5b3714" stroke="none"/><path d="M-4 2-12-11l-6 16M4 4l3 6M-1 4l-2 6M14-5l10-7M15-4l12-3"/></g>`).join('');
  el.innerHTML = pkMeja_('Respirometer berisi ' + PK_NAPAS[u.o][0], 220, `<path d="M16 108h80v70a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12z" fill="#e3f6fb" stroke="#5f8aa6" stroke-width="3"/>${isi}
      <path d="M34 108V88h44v20z" fill="#b45309"/>${u.k ? '<ellipse cx="56" cy="122" rx="24" ry="9" fill="#fff" stroke="#cbd5e1"/><text x="56" y="126" text-anchor="middle" font-size="10" fill="#1d2748">KOH</text>' : ''}
      <path d="M56 88V74h290" fill="none" stroke="#5f8aa6" stroke-width="13" stroke-linejoin="round"/><path d="M56 90V74h290" fill="none" stroke="#f3fbff" stroke-width="8" stroke-linejoin="round"/>
      <rect id="pkEosin" y="70" width="16" height="8" fill="#dc2626"/>
      ${Array.from({ length: 21 }, (_, i) => `<path d="M${330 - i * 12} 84v${i % 2 ? 6 : 11}" stroke="#1d2748" stroke-width="1.3"/>${i % 4 ? '' : `<text x="${330 - i * 12}" y="108" text-anchor="middle" font-size="11" fill="#1d2748">${(i / 20).toFixed(1).replace('.', ',')}</text>`}`).join('')}
      <text x="210" y="126" text-anchor="middle" font-size="11" fill="#1d2748">ml (baca di ujung kiri eosin)</text><text x="110" y="160" font-size="13" fill="#1d2748">${u.t} °C</text><text x="110" y="178" font-size="13" fill="#1d2748" id="pkWaktu">Menit ke-0</text>`) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Isi tabung', 'o', Object.keys(PK_NAPAS).map(k => [k, PK_NAPAS[k][0]]))}${pkOpsi_('Suhu', 't', [15, 25, 35].map(x => [x, x + ' °C']))}${pkOpsi_('KOH', 'k', [[1, 'Dipakai'], [0, 'Tidak dipakai']])}</div>${pkTombol_('Jalankan 10 menit', 'pkRespirasi')}</div>`;
  pkTulis_('#pkEosin', { x: 330 }); pkSatuFaktor_(['o', 't', 'k']);
};

/* ---------- Potometer ---------- */
PK_COBA.potometer = (L, el) => {
  const u = L.u; if (!u.k) u.k = 'n';
  u.jalan = false;
  el.innerHTML = pkMeja_('Potometer, keadaan ' + PK_UAP[u.k][0], 240, `<path d="M70 172V60" stroke="#4d7c2a" stroke-width="5"/>${[[42, 70, 24], [98, 78, -24], [40, 108, 24], [100, 114, -24], [70, 42, 90]].map(d => `<g transform="translate(${d[0]} ${d[1]}) rotate(${d[2]})"><ellipse rx="27" ry="11" fill="#58a63c"/><path d="M-26 0h52" stroke="#3b7a26"/>${u.k === 'v' ? '<path d="M-24 5q24 13 48 0" stroke="#fff6cf" stroke-width="4" fill="none"/>' : ''}</g>`).join('')}
      ${u.k === 'p' ? '<path d="M24 24q46-22 92 0l6 116q-52 14-104 0z" fill="#dff3ff" fill-opacity=".55" stroke="#8fb9d3" stroke-width="2"/><g fill="#6bb3dc"><circle cx="34" cy="60" r="2.5"/><circle cx="110" cy="50" r="2.5"/><circle cx="108" cy="128" r="3"/><circle cx="32" cy="124" r="3"/></g>' : ''}
      ${u.k === 'a' ? '<g transform="translate(250 84)"><path d="M0 0v72M-20 74h40" stroke="#45566b" stroke-width="6" stroke-linecap="round"/><circle r="34" fill="#fff" stroke="#45566b" stroke-width="4"/><g id="pkKipas" fill="#60a5fa"><ellipse cy="-15" rx="7" ry="14"/><ellipse cy="-15" rx="7" ry="14" transform="rotate(120)"/><ellipse cy="-15" rx="7" ry="14" transform="rotate(240)"/></g><circle r="5" fill="#45566b"/></g><path d="M204 60h-44M198 84h-50M204 108h-44" stroke="#8db8d8" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 7"/>' : ''}
      ${u.k === 'l' ? '<path d="M262 40 120 20v110l142-62z" fill="#fff0a3" opacity=".6"/><path d="m258 38 28-12v56l-28-12z" fill="#45566b"/><ellipse cx="260" cy="54" rx="6" ry="17" fill="#fde047"/>' : ''}
      <path d="M52 150h36v54H52z" fill="#bfe3f5" stroke="#5f8aa6" stroke-width="3"/><path d="M50 144h40v12H50z" fill="#b45309"/><path d="M88 194h262" stroke="#5f8aa6" stroke-width="14"/><path d="M86 194h264" stroke="#bfe3f5" stroke-width="9"/><ellipse id="pkGel" cy="194" rx="5" ry="4.4" fill="#fff" stroke="#3b82b0"/>
      ${Array.from({ length: 51 }, (_, i) => `<path d="M${340 - i * 4.6} 183v-${i % 10 ? i % 5 ? 4 : 7 : 11}" stroke="#1d2748" stroke-width="1"/>${i % 10 ? '' : `<text x="${340 - i * 4.6}" y="168" text-anchor="middle" font-size="11" fill="#1d2748">${i}</text>`}`).join('')}
      <text x="350" y="20" text-anchor="end" font-size="13" fill="#1d2748" id="pkWaktu"></text>`) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Keadaan', 'k', Object.keys(PK_UAP).map(k => [k, (L.st.data.some(d => d.k === k) ? '✓ ' : '') + PK_UAP[k][0]]))}</div>${pkTombol_('Jalankan 10 menit', 'pkPotometer')}</div>`;
  pkTulis_('#pkGel', { cx: 340 });
};

/* ---------- Kecambah ---------- */
PK_COBA.tumbuh = (L, el) => {
  const u = L.u; if (!u.c) Object.assign(u, { c: 't', a: 1 });
  u.jalan = false;
  const T = PK_TEMPAT[u.c], tulis = u.c === 'g' ? '#fff' : '#1d2748';
  el.innerHTML = pkMeja_('Kecambah di tempat ' + T[0].toLowerCase(), 260, `<rect width="360" height="230" fill="${T[4]}"/>${u.c === 't' ? '<circle cx="318" cy="38" r="20" fill="#fbbf24"/>' : ''}
      <path d="M96 196h108l-8 34H104z" fill="#fff" fill-opacity=".85" stroke="#94a3b8" stroke-width="2"/><path d="M100 198q50-9 100 0l-3 12H103z" fill="#f8fafc" stroke="#cbd5e1"/><g id="pkBenih"></g>
      <rect x="236" y="14" width="34" height="184" fill="#fde68a" stroke="#a16207"/>${Array.from({ length: 37 }, (_, i) => `<path d="M236 ${196 - i * 5}h${i % 2 ? 7 : 12}" stroke="#713f12"/>${i % 4 ? '' : `<text x="252" y="${200 - i * 5}" font-size="10" fill="#713f12">${i / 2}</text>`}`).join('')}
      <text x="14" y="26" font-size="13" fill="${tulis}" id="pkWaktu">Hari ke-0</text>`) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Tempat', 'c', Object.keys(PK_TEMPAT).map(k => [k, PK_TEMPAT[k][0]]))}${pkOpsi_('Air', 'a', [[1, 'Disiram tiap hari'], [0, 'Tidak disiram']])}</div>${pkTombol_('Amati 7 hari', 'pkTumbuh')}</div>`;
  pkGambarKecambah_(0);
};
function pkGambarKecambah_(w){ // satu sentimeter = 10 satuan gambar
  const u = S.lab.u, T = PK_TEMPAT[u.c], n = u.a ? (u.tinggi || T[1]) * Math.pow(w, 1.5) : 0;
  $('#pkBenih').innerHTML = [122, 150, 178].map((x, i) => { const t = n * 10 * [.94, 1, .9][i], k = u.c === 't' ? 0 : (i - 1) * 6 * w, y = 196 - t, d = Math.min(1, n / 5);
    return `<ellipse cx="${x}" cy="196" rx="6" ry="4.5" fill="#6b8e3a"/>${n > .2 ? `<path d="M${x} 196C${x + k} ${196 - t * .4} ${x - k} ${196 - t * .7} ${x} ${y}" stroke="${T[6]}" stroke-width="${u.c === 't' ? 5 : u.c === 'r' ? 3.6 : 2.6}" fill="none"/><g transform="translate(${x} ${y}) scale(${d * (u.c === 'g' ? .6 : 1)})" fill="${T[5]}"><path d="M0 0Q-14-9-19 2-8 9 0 0zM0 0Q14-9 19 2 8 9 0 0z"/></g>` : ''}`; }).join('');
  $('#pkWaktu').textContent = `Hari ke-${Math.round(w * 7)}`;
}

/* ---------- Denyut nadi ---------- */
PK_COBA.nadi = (L, el) => {
  const u = L.u; if (!u.k) u.k = 'd';
  u.jalan = false;
  el.innerHTML = pkMeja_('Jantung berdenyut', 200, `<rect width="360" height="200" fill="#fff1f2"/><g transform="translate(180 92)"><g id="pkJantung"><path d="M0 52C-44 22-52-4-40-22c12-16 32-10 40 6 8-16 28-22 40-6 12 18 4 44-40 74z" fill="#e11d48"/><path d="M-24-14q6-9 14-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/></g></g>
      <text x="180" y="184" text-anchor="middle" font-size="16" fill="#1d2748" id="pkWaktu">${PK_GERAK[u.k][0]}</text>`, false) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Aktivitas', 'k', Object.keys(PK_GERAK).map(k => [k, (L.st.data.some(d => d.k === k) ? '✓ ' : '') + PK_GERAK[k][0]]))}</div><p class="small muted">Hitung dalam hati setiap kali jantung membesar.</p>${pkTombol_('Mulai hitung 15 detik', 'pkNadi')}</div>`;
};

/* ---------- Urine ---------- */
PK_COBA.urine = (L, el) => {
  const u = L.u, i = L.st.data.length, semua = acakUrutan(['n', 'g', 'p', 'gp'], L.st.benih);
  if (i >= 4) { el.innerHTML = '<div class="card"><h2>Semua sampel sudah diuji</h2><p style="margin:0">Periksa datamu di bawah, lalu lanjut ke laporan.</p></div>'; return; }
  if (u.i !== i) { u.i = i; u.s = {}; u.z = ''; }
  const z = semua[i], uji = [['g', 'Benedict', z.includes('g') ? '#b4431f' : '#3b82f6'], ['p', 'Biuret', z.includes('p') ? '#7c3aed' : '#6aa5e8'], ['c', 'AgNO₃', '#f4f4f0']], lengkap = uji.every(x => u.s[x[0]]);
  u.jawab = z;
  el.innerHTML = pkMeja_('Tiga tabung uji urine', 200, `<text x="180" y="22" text-anchor="middle" font-size="14" fill="#1d2748">Sampel ${i + 1}</text>${uji.map((x, n) => { const X = 80 + n * 100, ada = u.s[x[0]];
      return `<path d="M${X - 18} 86h36v48a18 18 0 0 1-36 0z" fill="${ada && x[0] !== 'c' ? x[2] : '#fbe27a'}"/>${ada && x[0] === 'c' ? `<path d="M${X - 18} 122h36v12a18 18 0 0 1-36 0z" fill="#fff" stroke="#d6d3c4"/>` : ''}<path d="M${X - 23} 36h46M${X - 19} 36v98a19 19 0 0 0 38 0V36" fill="none" stroke="#5f8aa6" stroke-width="3" stroke-linecap="round"/><text x="${X}" y="188" text-anchor="middle" font-size="12" fill="#fff">${x[1]}</text>`; }).join('')}`) +
    `<div class="card"><div class="pk-warna"><span><i style="background:#3b82f6"></i>Benedict −</span><span><i style="background:#b4431f"></i>Benedict + (glukosa)</span><span><i style="background:#6aa5e8"></i>Biuret −</span><span><i style="background:#7c3aed"></i>Biuret + (protein)</span><span><i style="background:#fff"></i>AgNO₃ + (endapan klorida)</span></div>
      ${lengkap ? `${pkOpsi_('Apa kemungkinannya?', 'z', Object.entries(PK_URINE))}<div id="pkSaran"></div><button class="btn full" ${u.z ? '' : 'disabled'} onclick="act.pkUrine()">Catat hasil</button>`
      : `<label>Lakukan ketiga uji</label><div class="pk-pilih">${uji.map(x => `<button class="chip" ${u.s[x[0]] ? 'disabled' : ''} onclick="act.pkTetesUrine('${x[0]}')">${u.s[x[0]] ? '✓ ' : ''}${x[1]}${x[0] === 'g' ? ' + panaskan' : ''}</button>`).join('')}</div>`}</div>`;
};

/* ---------- Dihibrid ---------- */
const pkGamet_ = g => [...new Set([0, 1].flatMap(a => [2, 3].map(b => g[a] + g[b])))];
const pkRupa_ = (a, b) => (a[0] + b[0]).includes('B') ? ((a[1] + b[1]).includes('K') ? 'BK' : 'Bk') : ((a[1] + b[1]).includes('K') ? 'bK' : 'bk');
const pkBiji_ = r => `<svg viewBox="0 0 20 20" aria-hidden="true">${r[0] === 'B' ? `<circle cx="10" cy="10" r="7.5" fill="${r[1] === 'K' ? '#facc15' : '#65a30d'}" stroke="#4a3a12" stroke-opacity=".35"/>` : `<path d="M4 6l4-3 3 2 5-1 2 5-2 3 1 4-5 2-3-2-5 1-2-5 2-3z" fill="${r[1] === 'K' ? '#facc15' : '#65a30d'}" stroke="#4a3a12" stroke-opacity=".35"/>`}</svg>`;
PK_COBA.dihibrid = (L, el) => {
  const u = L.u; if (!u.a) Object.assign(u, { a: 'BbKk', b: 'BbKk', g: [[], []], tepat: false, hasil: null });
  const G = [pkGamet_(u.a), pkGamet_(u.b)], induk = ['BBKK', 'BbKk', 'BbKK', 'bbkk'], semua = PK_DUA.map(x => x[0]);
  const A = u.tepat ? [0, 1, 2, 3].map(i => G[0][i % G[0].length]) : [], B = u.tepat ? [0, 1, 2, 3].map(i => G[1][i % G[1].length]) : [];
  const ramal = u.tepat ? semua.map(r => A.flatMap(a => B.map(b => pkRupa_(a, b))).filter(x => x === r).length * 10) : [];
  u.A = A; u.B = B; u.ramal = ramal;
  el.innerHTML = `${u.hasil ? `<div class="pk-meja"><div class="pk-kebun">${u.hasil.map(pkBiji_).join('')}</div></div>` : ''}<div class="card">${u.hasil ? `<div class="pk-tanda ok">${PK_DUA.map((x, i) => `${x[1]}: <b>${u.hasil.filter(h => h === x[0]).length}</b> (ramalan ${ramal[i]})`).join('<br>')}</div><button class="btn full" onclick="act.pkDihibridBaru()">Persilangan baru</button>`
    : `<p class="small muted">B = bulat, b = kisut, K = kuning, k = hijau.</p>${u.tepat ? `<p><b>${u.a} × ${u.b}</b></p>` : `${pkOpsi_('Induk 1', 'a', induk.map(x => [x, x]))}${pkOpsi_('Induk 2', 'b', induk.map(x => [x, x]))}
      ${[0, 1].map(p => `<label>Gamet induk ${p + 1} (${p ? u.b : u.a}), pilih semua yang mungkin</label><div class="pk-pilih">${semua.map(x => `<button class="chip ${u.g[p].includes(x) ? 'on' : ''}" aria-pressed="${u.g[p].includes(x)}" onclick="act.pkGamet(${p},'${x}')">${x}</button>`).join('')}</div>`).join('')}`}
      <div id="pkSaran"></div>${u.tepat ? `<div class="pk-papan16"><span></span>${B.map(b => `<b>${b}</b>`).join('')}${A.map(a => `<b>${a}</b>${B.map(b => `<div>${pkBiji_(pkRupa_(a, b))}</div>`).join('')}`).join('')}</div>
        <p class="small">${PK_DUA.map((x, i) => `${x[1]} ${ramal[i] / 10}/16`).join(', ')}</p><button class="btn full" onclick="act.pkTanam160()">Tanam 160 biji</button>` : '<button class="btn full" onclick="act.pkCekGamet()">Periksa gamet</button>'}`}</div>`;
};

/* ---------- Sintesis protein ---------- */
PK_COBA.protein = (L, el) => {
  const u = L.u; if (u.g == null) u.g = Math.max(0, PK_GEN.findIndex((g, i) => !L.st.data.some(d => d.g === i)));
  if (u.gen !== u.g) { u.gen = u.g; u.r = ''; u.p = []; }
  const g = PK_GEN[u.g], dna = g[1].map(pkDna_), utuh = u.r.length === 15, beres = L.st.data.some(d => d.g === u.g), n = u.p.length;
  const beda = (i, j) => PK_GEN[0][1][i][j] !== g[1][i][j];
  el.innerHTML = `<div class="card">${pkOpsi_('Gen', 'g', PK_GEN.map((x, i) => [i, (L.st.data.some(d => d.g === i) ? '✓ ' : '') + x[0]]))}
      <label>DNA cetakan (3′ ke 5′)</label><div class="pk-kode">${dna.map((k, i) => `<span class="${!beres && !utuh && (u.r.length / 3 | 0) === i ? 'on' : ''}">${k.split('').map((b, j) => beda(i, j) ? `<u>${b}</u>` : b).join('')}</span>`).join('')}</div>${u.g ? '<p class="small muted">Basa yang bermutasi diberi warna.</p>' : ''}
      <label>mRNA (5′ ke 3′)</label><div class="pk-kode">${g[1].map((k, i) => { const t = beres ? k : u.r.slice(i * 3, i * 3 + 3); return `<span class="${!beres && utuh && n === i ? 'on' : ''}">${t.padEnd(3, '·')}<small>${beres || i < n ? PK_KODON[k] : '&nbsp;'}</small></span>`; }).join('')}</div>
      ${beres ? `<div class="pk-tanda ok" style="margin:0">${g[2]}</div>` : !utuh ? `<label>Transkripsi: pasangan basa DNA <b>${dna.join('')[u.r.length]}</b> pada RNA</label><div class="pk-pilih">${['A', 'U', 'G', 'C'].map(b => `<button class="chip" style="min-width:58px;font-size:18px" onclick="act.pkBasa('${b}')">${b}</button>`).join('')}</div>`
      : `<label>Translasi: asam amino untuk kodon <b>${g[1][n]}</b></label><div class="pk-pilih">${Object.keys(PK_AMINO).map(a => `<button class="chip" onclick="act.pkAmino('${a}')">${a} <small>${PK_AMINO[a]}</small></button>`).join('')}</div>`}<div id="pkSaran"></div></div>
    ${beres ? '' : `<div class="card"><h2>Tabel kodon mRNA</h2><div class="pk-tabel"><table><tbody>${[['ACU, ACC, ACA, ACG', 'Thr'], ['CCU, CCC, CCA, CCG', 'Pro'], ['GAA, GAG', 'Glu'], ['GUU, GUC, GUA, GUG', 'Val'], ['AAA, AAG', 'Lys']].map(k => `<tr><td>${k[0]}</td><td><b>${k[1]}</b> (${PK_AMINO[k[1]]})</td></tr>`).join('')}</tbody></table></div></div>`}`;
};

/* ---------- Elektroforesis ---------- */
const pkJarak_ = bp => 46 + (Math.log(1000) - Math.log(bp)) / Math.log(10) * 150; // potongan pendek bergerak lebih jauh
PK_COBA.gel = (L, el) => {
  const u = L.u; if (u.k == null) Object.assign(u, { k: Math.max(0, PK_KASUS.findIndex((k, i) => !L.st.data.some(d => d.k === i))) });
  if (u.kasus !== u.k) { u.kasus = u.k; u.f = 0; }
  const K = PK_KASUS[u.k], beres = L.st.data.some(d => d.k === u.k); if (beres) u.f = 3;
  u.jalan = false;
  const lajur = [['Ladder', PK_LADDER]].concat(K.lajur), X = i => 58 + i * 64;
  el.innerHTML = pkMeja_('Gel elektroforesis ' + K.nama, 250, `<rect width="360" height="250" fill="#1f2937"/><rect x="26" y="26" width="324" height="194" rx="6" fill="${u.f === 3 ? '#141032' : '#9fb4d6'}"/>
      ${lajur.map((l, i) => `<rect x="${X(i) - 20}" y="34" width="40" height="7" rx="2" fill="${u.f === 3 ? '#322b66' : u.f ? '#1d4ed8' : '#7488ad'}"/><g data-pita="${i}">${u.f === 3 ? l[1].map(b => `<rect x="${X(i) - 19}" y="${pkJarak_(b)}" width="38" height="4.5" rx="2" fill="#a5b4fc"/>`).join('') : ''}</g><text x="${X(i)}" y="238" text-anchor="middle" font-size="10.5" fill="#fff">${l[0].replace("Tersangka", "Ters.")}</text>`).join('')}
      ${u.f === 3 ? PK_LADDER.map(b => `<text x="${X(0) - 23}" y="${pkJarak_(b) + 6}" text-anchor="end" font-size="9" fill="#fff">${b}</text>`).join('') : ''}<g id="pkMuka"></g>
      <text x="180" y="18" text-anchor="middle" font-size="12" fill="#fff" id="pkWaktu">${u.f === 3 ? 'Ukuran dalam pasang basa (bp)' : 'Kutub negatif (−)'}</text><text x="344" y="216" text-anchor="end" font-size="12" fill="${u.f === 3 ? '#fff' : '#1d2748'}">+</text>`, false) +
    `<div class="card"><div id="pkAtur">${pkOpsi_('Kasus', 'k', PK_KASUS.map((x, i) => [i, (L.st.data.some(d => d.k === i) ? '✓ ' : '') + x.nama]))}</div>
      ${beres ? `<div class="pk-tanda ok" style="margin:0"><b>${K.lajur[K.benar][0]}.</b> ${K.ket}</div>` : u.f === 3 ? `<label>${K.tanya}</label><div class="pk-pilih">${K.calon.map(c => `<button class="chip" onclick="act.pkTersangka(${c})">${K.lajur[c][0]}</button>`).join('')}</div><div id="pkSaran"></div>`
      : pkTombol_(['Masukkan sampel ke sumur', 'Nyalakan arus listrik', 'Warnai dan sinari UV'][u.f], 'pkGelLanjut')}</div>`;
  if (u.f === 2) pkTulisMuka_(1);
};
function pkTulisMuka_(w){ $('#pkMuka').innerHTML = [0, 1, 2, 3, 4].map(i => `<rect x="${39 + i * 64}" y="${44 + w * 158}" width="38" height="5" rx="2" fill="#1d4ed8" opacity=".75"/>`).join(''); }

/* ---------- Seleksi alam ---------- */
const PK_NGENGAT = g => `<svg viewBox="0 0 36 30" aria-hidden="true"><g fill="${g ? '#3b352f' : '#d8d2bf'}" stroke="${g ? '#2a2521' : '#c5bea8'}"><path d="M18 9L2 3Q-1 17 9 22q6 0 9-7zM18 9l16-6q3 14-7 19-6 0-9-7z"/><rect x="16" y="6" width="4" height="18" rx="2"/></g><g fill="${g ? '#544c44' : '#b9b199'}"><circle cx="8" cy="11" r="1.6"/><circle cx="28" cy="11" r="1.6"/><circle cx="11" cy="17" r="1.2"/><circle cx="25" cy="17" r="1.2"/></g></svg>`;
PK_COBA.seleksi = (L, el) => {
  const u = L.u; if (!u.h) u.h = 'c';
  const lalu = L.st.data.filter(d => d.h === u.h), gen = lalu.length + 1, gelap = lalu.length ? lalu[lalu.length - 1].n : 10, cerah = u.h === 'c';
  if (u.hutan !== u.h) { u.hutan = u.h; u.main = null; }
  const corak = Array.from({ length: 70 }, (_, i) => { const x = pkAcak_(i, 1) * 360, y = pkAcak_(i, 2) * 300, r = 4 + pkAcak_(i, 3) * 13; return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r * .6).toFixed(0)}" fill="${cerah ? ['#dcd6c4', '#c2baa2', '#e3decf'][i % 3] : ['#332d28', '#4a423a', '#3f3831'][i % 3]}"/>`; }).join('');
  el.innerHTML = `<div class="pk-meja"><div class="pk-batang"><svg viewBox="0 0 360 300" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><rect width="360" height="300" fill="${cerah ? '#d2cbb7' : '#3d362f'}"/>${corak}</svg>${u.main ? u.main.map((m, i) => m.mati ? '' : `<button data-m="${i}" style="left:${m.x}%;top:${m.y}%;transform:rotate(${m.r}deg)" aria-label="Ngengat" onclick="act.pkMangsa(${i})">${PK_NGENGAT(m.g)}</button>`).join('') : ''}</div></div>
    <div class="card">${u.main ? `<div class="pk-tanda" style="margin:0" id="pkSisa">Generasi ${gen}: tangkap ${10 - u.main.filter(m => m.mati).length} ngengat lagi</div>`
      : `${pkOpsi_('Hutan', 'h', [['c', 'Batang terang'], ['g', 'Batang gelap']])}${gen > 3 ? '<div class="pk-tanda ok" style="margin:0">Tiga generasi di hutan ini sudah selesai. Pilih hutan yang lain.</div>'
      : `<p>Generasi ${gen}: <b>${20 - gelap}</b> terang dan <b>${gelap}</b> gelap.</p><button class="btn full" style="min-height:50px" onclick="act.pkLepas(${gelap})">Lepaskan 20 ngengat</button>`}`}</div>`;
};

/* ---------- Kunci determinasi ---------- */
PK_COBA.kunci = (L, el) => {
  const u = L.u, i = L.st.data.length;
  if (i >= 8) { el.innerHTML = '<div class="card"><h2>Semua hewan sudah dikenali</h2><p style="margin:0">Periksa jalur kuncinya di bawah, lalu lanjut ke laporan.</p></div>'; return; }
  if (u.i !== i) { u.i = i; u.no = 1; u.jalur = []; }
  const h = PK_HEWAN[i], k = PK_KUNCI[u.no];
  el.innerHTML = `<div class="card"><div class="pk-hewan" aria-hidden="true">${h[0]}</div><h2 style="text-align:center">${h[1]}</h2><p style="margin:0">${h[2]}</p></div>
    <div class="card"><h2>Kunci nomor ${u.no}</h2>${u.jalur.length ? `<p class="small muted">Jalur: ${u.jalur.join('-')}</p>` : ''}<div class="pk-soal" style="border:0;padding:0"><button onclick="act.pkKunci('a')"><b>${u.no}a.</b> ${k[0]}</button><button onclick="act.pkKunci('b')"><b>${u.no}b.</b> ${k[2]}</button></div><div id="pkSaran"></div></div>`;
};

/* ---------- Pewarnaan Gram ---------- */
PK_COBA.gram = (L, el) => {
  const u = L.u; if (u.b == null) u.b = Math.max(0, PK_BAKTERI.findIndex((b, i) => !L.st.data.some(d => d.b === i)));
  if (u.lama !== u.b) { u.lama = u.b; u.n = 0; u.g = ''; u.f = ''; }
  const [nama, pos, bentuk, susun] = PK_BAKTERI[u.b], beres = L.st.data.some(d => d.b === u.b); if (beres) u.n = 4;
  const warna = ['#e7e2d6', '#7e22ce', '#5b1a99', pos ? '#5b1a99' : '#efeae0', pos ? '#5b1a99' : '#ec4899'][u.n], garis = u.n === 0 || (u.n === 3 && !pos) ? '#c9c1ae' : 'none';
  const titik = Array.from({ length: bentuk === 'k' ? (susun === 'anggur' ? 9 : 26) : 34 }, (_, i) => { const a = pkAcak_(i, u.b) * 6.283, R = Math.sqrt(pkAcak_(i, u.b, 1)) * 92, x = 180 + Math.cos(a) * R, y = 116 + Math.sin(a) * R, p = pkAcak_(i, u.b, 2) * 180;
    if (susun === 'anggur') return Array.from({ length: 11 }, (_, q) => { const b = q * 2.4, r = 3.6 * Math.sqrt(q); return `<circle cx="${(x * .82 + 32 + Math.cos(b) * r).toFixed(1)}" cy="${(y * .82 + 21 + Math.sin(b) * r).toFixed(1)}" r="4"/>`; }).join('');
    return bentuk === 'k' ? `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${p.toFixed(0)})"><circle cx="-4" r="4.4"/><circle cx="4" r="4.4"/></g>` : `<rect x="-10" y="-3.4" width="20" height="6.8" rx="3.4" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${p.toFixed(0)})"/>`; }).join('');
  el.innerHTML = pkMeja_('Bidang pandang mikroskop, ' + nama, 232, `<rect width="360" height="232" fill="#14202b"/><circle cx="180" cy="116" r="106" fill="#fbf8f0"/><g fill="${warna}" stroke="${garis}">${titik}</g>`, false) +
    `<div class="card">${pkOpsi_('Bakteri', 'b', PK_BAKTERI.map((b, i) => [i, (L.st.data.some(d => d.b === i) ? '✓ ' : '') + `<i>${b[0]}</i>`]))}
      ${beres ? `<div class="pk-tanda ok" style="margin:0"><i>${nama}</i>: Gram ${pos ? 'positif' : 'negatif'}, berbentuk ${bentuk === 'k' ? 'kokus (bulat)' : 'basil (batang)'}.</div>`
      : u.n < 4 ? `<label>Zat yang diteteskan berikutnya (langkah ${u.n + 1} dari 4)</label><div class="pk-pilih">${acakUrutan(PK_ZAT, L.st.benih).map(z => { const ke = PK_ZAT.findIndex(x => x[0] === z[0]); return `<button class="chip" ${ke < u.n ? 'disabled' : ''} onclick="act.pkZat(${ke})">${ke < u.n ? '✓ ' : ''}${z[1]}</button>`; }).join('')}</div><div id="pkSaran"></div>`
      : `${pkOpsi_('Jenis Gram', 'g', [['p', 'Positif'], ['n', 'Negatif']])}${pkOpsi_('Bentuk', 'f', [['k', 'Kokus (bulat)'], ['b', 'Basil (batang)']])}<div id="pkSaran"></div><button class="btn full" ${u.g && u.f ? '' : 'disabled'} onclick="act.pkGram()">Catat hasil</button>`}</div>`;
};

/* ---------- Kuadrat ---------- */
const pkTanaman_ = [`<g stroke="#3f7d20" stroke-width="1.6"><path d="M0 14V0"/></g><g fill="#4f9a2f"><path d="M0 8q-9-7-13-2 5 6 13 2zM0 8q9-7 13-2-5 6-13 2z"/></g><circle cy="-4" r="6.5" fill="#f472b6"/><circle cy="-4" r="2.6" fill="#fbcfe8"/>`,
  `<path d="M0 14V-6M0 14Q-8 6-13 7M0 14Q8 6 13 7" stroke="#2f6b1c" stroke-width="2.4" fill="none"/><g fill="#8a5a24"><path d="M0-6l-8-6 5 8zM0-6l8-6-5 8zM-2-6l2-10 2 10z"/></g>`,
  `<path d="M0 14Q-3-4-9-10M0 14Q3-4 9-8M0 14V-6" stroke="#a3b84a" stroke-width="2.4" fill="none"/><ellipse cy="-10" rx="3.6" ry="9" fill="#fff" stroke="#cbd5c0"/>`];
function pkPadang_(benih){
  const b = +String(benih).slice(0, 6) || 1;
  return PK_RUMPUT.flatMap((r, j) => Array.from({ length: r[1] }, (_, i) => ({ j, x: pkAcak_(b + i, j * 7 + 1) * 20, y: pkAcak_(b + i, j * 7 + 2) * 20 })));
}
PK_COBA.kuadrat = (L, el) => {
  const u = L.u, d = L.st.data; u.padang = u.padang || pkPadang_(L.st.benih);
  if (!u.n) u.n = [0, 0, 0];
  const isi = u.q ? u.padang.filter(t => t.x >= u.q[0] && t.x < u.q[0] + 4 && t.y >= u.q[1] && t.y < u.q[1] + 4) : [];
  u.benar = [0, 1, 2].map(j => isi.filter(t => t.j === j).length);
  // gambar diatur pada kisi supaya tidak bertumpuk dan bisa dihitung
  const kisi = acakUrutan(Array.from({ length: 30 }, (_, i) => i), L.st.benih + (u.q || '').toString());
  el.innerHTML = (u.q ? pkMeja_('Isi kuadrat, hitung setiap jenis', 270, `<rect width="360" height="270" fill="#b7dc8c"/><rect x="8" y="8" width="344" height="254" fill="#c8e6a2" stroke="#fff" stroke-width="7"/>${isi.map((t, i) => { const k = kisi[i % 30]; return `<g transform="translate(${45 + k % 6 * 54 + (pkAcak_(i, 5) - .5) * 14} ${40 + (k / 6 | 0) * 48 + (pkAcak_(i, 6) - .5) * 10})">${pkTanaman_[t.j]}</g>`; }).join('')}`, false)
      : pkMeja_('Peta padang, ketuk untuk meletakkan kuadrat', 300, `<rect width="360" height="300" fill="#6fae45"/><g id="pkPeta" data-sel="1" onclick="act.pkLetak(event)"><rect x="40" y="10" width="280" height="280" fill="#9ccb68"/><path d="${Array.from({ length: 6 }, (_, i) => `M${40 + i * 56} 10v280M40 ${10 + i * 56}h280`).join('')}" stroke="#fff" stroke-opacity=".45"/>${Array.from({ length: 60 }, (_, i) => `<path d="M${46 + pkAcak_(i, 8) * 268} ${20 + pkAcak_(i, 9) * 264}l-3-7m3 7 3-7" stroke="#5f9a38" stroke-width="1.5"/>`).join('')}${d.map((x, i) => `<rect x="${40 + x.q[0] * 14}" y="${10 + x.q[1] * 14}" width="56" height="56" fill="#fff" fill-opacity=".5" stroke="#166534" stroke-width="3"/><text x="${68 + x.q[0] * 14}" y="${44 + x.q[1] * 14}" text-anchor="middle" font-size="17" fill="#166534">${i + 1}</text>`).join('')}</g>`, false)) +
    `<div class="card">${u.q ? `<div class="pk-hitung">${PK_RUMPUT.map((r, j) => `<span style="display:flex;align-items:center;gap:8px"><svg viewBox="-15 -20 30 36" width="30" aria-hidden="true">${pkTanaman_[j]}</svg><b>${r[0]}</b></span><button class="btn sec" aria-label="Kurangi ${r[0]}" onclick="act.pkTambah(${j},-1)">−</button><output id="pkN${j}">${u.n[j]}</output><button class="btn sec" aria-label="Tambah ${r[0]}" onclick="act.pkTambah(${j},1)">+</button>`).join('')}</div><div id="pkSaran"></div><button class="btn full" onclick="act.pkKuadrat()">Catat hitungan</button>`
      : `<div class="pk-tanda" style="margin:0">${d.length >= 5 ? 'Data sudah cukup. Menambah kuadrat membuat perkiraan lebih teliti.' : 'Ketuk peta untuk meletakkan kuadrat 4 m × 4 m. Pilih tempat secara acak.'}</div><div id="pkSaran"></div>`}</div>`;
};

/* ---------- Aksi ---------- */
Object.assign(act, {
  pkSet(k, v){ S.lab.u[k] = v; pkLagi_(); },
  pkCatatAngka(){
    const u = S.lab.u, b = u.baca; if (!b) return;
    const v = parseFloat($('#pkAngka').value.replace(',', '.'));
    if (isNaN(v)) return toast('Tulis angkanya dulu', true);
    if (Math.abs(v - b.benar) > b.selisih + 1e-9 && ++b.coba < 3) { $('#pkBacaKet').innerHTML = '<div class="pk-tanda no">Belum tepat. Periksa lagi, lalu tulis angkanya.</div>'; return; }
    const keliru = b.coba >= 3; u.baca = null; $('#pkMulai').hidden = false; pkKunciAlat_(false);
    b.catat(b.benar); if (keliru) pkSaran_(`Angka yang benar ${String(b.benar).replace('.', ',')} ${b.satuan}. Angka itu yang dicatat.`);
  },
  pkFase(f){
    const u = S.lab.u, benar = u.sel[u.n];
    if (f !== benar) return pkSaran_('Belum tepat. ' + PK_CIRI_FASE[f] + ' Apakah itu yang terlihat?', 'no');
    pkCatat_({ n: u.n, f }, PK_FASE.find(x => x[0] === f)[1] + ', benar'); pkLagi_();
  },
  pkEnzim(){
    const u = S.lab.u, { b, t, p } = u;
    if (pkSudah_(d => d.b === b && d.t === t && d.p === p)) return;
    const a = PK_ENZIM.b[b][1] * PK_ENZIM.t[t] * PK_ENZIM.p[p], n = Math.round(80 * a) / 10, api = a > .35 ? 'Menyala terang' : a > .08 ? 'Sedikit menyala' : 'Tidak menyala';
    pkJalan_(4.5, w => {
      const h = n * 14 * Math.min(1, w * 1.5); pkTulis_('#pkBusa', { y: 140 - h, height: h });
      $('#pkGbusa').innerHTML = Array.from({ length: Math.floor(h / 4) }, (_, i) => `<circle cx="${165 + pkAcak_(i, 1) * 30}" cy="${138 - pkAcak_(i, 2) * h}" r="${2 + pkAcak_(i, 3) * 3}"/>`).join('');
      if (w > .7) { $('#pkLidi').setAttribute('opacity', 1); const s = a > .35 ? 1 : a > .08 ? .4 : 0; pkTulis_('#pkApi', { d: s ? 'M204 18C194 8 200 0 204-12 209 0 215 8 204 18z' : '', transform: `translate(${204 * (1 - s)} ${18 * (1 - s)}) scale(${s || 1})` }); }
    }, () => { pkKunciAlat_(false); pkCatat_({ b, t, p, n, a: api }, `Busa ${pkDes_(n)} cm`); pkSaran_(`Tinggi busa ${pkDes_(n)} cm. Bara: ${api.toLowerCase()}.`, 'ok'); });
  },
  pkRespirasi(){
    const { o, t, k } = S.lab.u;
    if (pkSudah_(d => d.o === o && d.t === t && d.k === k)) return;
    // tanpa KOH, CO2 yang dilepaskan hampir menggantikan volume oksigen yang dipakai
    const n = Math.round(PK_NAPAS[o][1] * Math.pow(2, (t - 25) / 10) * (k ? 1 : .1) * 50) / 50;
    pkJalan_(6, w => { pkTulis_('#pkEosin', { x: 330 - n * 240 * w }); $('#pkWaktu').textContent = `Menit ke-${Math.round(w * 10)}`; },
      () => pkBaca_('Posisi ujung kiri eosin', 'ml', n, .03, v => pkCatat_({ o, t, k, n: v })));
  },
  pkPotometer(){
    const k = S.lab.u.k; if (pkSudah_(d => d.k === k)) return;
    const n = PK_UAP[k][1]; let putar = 0;
    pkJalan_(6, (w, dt) => { pkTulis_('#pkGel', { cx: 340 - n * 4.6 * w }); $('#pkWaktu').textContent = `Menit ke-${Math.round(w * 10)}`; const f = $('#pkKipas'); if (f) f.setAttribute('transform', `rotate(${putar += dt * 700})`); },
      () => pkBaca_('Posisi gelembung', 'mm', n, 1, v => pkCatat_({ k, n: v })));
  },
  pkTumbuh(){
    const u = S.lab.u, { c, a } = u; if (pkSudah_(d => d.c === c && d.a === a)) return;
    u.tinggi = PK_TEMPAT[c][1] + Math.round(Math.random() * 2) / 2;
    pkJalan_(6, w => pkGambarKecambah_(w), () => {
      if (a) return pkBaca_('Tinggi kecambah yang di tengah', 'cm', u.tinggi, .5, v => { pkCatat_({ c, a, n: v }); pkSaran_(`Daun ${PK_TEMPAT[c][2].toLowerCase()}, batang ${PK_TEMPAT[c][3].toLowerCase()}.`, 'ok'); });
      pkKunciAlat_(false); pkCatat_({ c, a, n: 0 }); pkSaran_('Biji tidak berkecambah karena tidak mendapat air.', 'ok');
    });
  },
  pkNadi(){
    const k = S.lab.u.k; if (pkSudah_(d => d.k === k)) return;
    const n = PK_GERAK[k][1] / 4, jeda = 15 / n;
    pkJalan_(15, w => { const f = (w * 15 % jeda) / jeda, s = w < 1 ? 1 + .3 * Math.max(0, 1 - f * 3) : 1; $('#pkJantung').setAttribute('transform', `scale(${s.toFixed(3)})`); $('#pkWaktu').textContent = `${Math.floor(w * 15)} detik`; },
      () => pkBaca_('Jumlah denyut yang kamu hitung', 'denyut', n, 1, v => { pkCatat_({ k, n: v }); pkSaran_(`${v} × 4 = ${v * 4} denyut per menit.`, 'ok'); }));
  },
  pkTetesUrine(x){ S.lab.u.s[x] = 1; pkLagi_(); },
  pkUrine(){
    const u = S.lab.u; if (u.z !== u.jawab) return pkSaran_('Belum tepat. Cocokkan lagi warna tabung benedict dan biuret dengan warna acuan.', 'no');
    pkCatat_({ o: 'Sampel ' + (u.i + 1), z: u.z }, PK_URINE[u.z]); pkLagi_();
  },
  pkGamet(p, x){ const g = S.lab.u.g[p], i = g.indexOf(x); if (i < 0) g.push(x); else g.splice(i, 1); pkLagi_(); },
  pkCekGamet(){
    const L = S.lab, u = L.u, salah = [u.a, u.b].findIndex((x, p) => pkGamet_(x).slice().sort().join() !== u.g[p].slice().sort().join());
    if (salah >= 0) return pkSaran_(`Gamet induk ${salah + 1} belum tepat. Ambil satu huruf dari pasangan B dan satu huruf dari pasangan K.`, 'no');
    if (pkSudah_(d => d.i.slice().sort().join() === [u.a, u.b].sort().join(), 'Persilangan ini sudah dicatat. Ganti salah satu induknya.')) return;
    u.tepat = true; pkLagi_();
  },
  pkTanam160(){
    const L = S.lab, u = L.u, acak = l => l[Math.floor(Math.random() * 4)];
    u.hasil = Array.from({ length: 160 }, () => pkRupa_(acak(u.A), acak(u.B)));
    pkCatat_({ i: [u.a, u.b], r: u.ramal, n: PK_DUA.map(x => u.hasil.filter(h => h === x[0]).length) }); pkLagi_(); window.scrollTo(0, 0);
  },
  pkDihibridBaru(){ Object.assign(S.lab.u, { g: [[], []], tepat: false, hasil: null }); pkLagi_(); },
  pkBasa(b){
    const u = S.lab.u, benar = PK_GEN[u.g][1].join('')[u.r.length];
    if (b !== benar) return pkSaran_(b === 'A' || b === 'U' || b === 'G' || b === 'C' ? 'Belum tepat. Pasangannya: A–U, T–A, G–C, C–G.' : '', 'no');
    u.r += b; pkLagi_();
  },
  pkAmino(a){
    const u = S.lab.u, k = PK_GEN[u.g][1][u.p.length];
    if (a !== PK_KODON[k]) return pkSaran_(`Belum tepat. Cari kodon ${k} pada tabel di bawah.`, 'no');
    u.p.push(a); if (u.p.length === 5) pkCatat_({ g: u.g }, 'Rantai asam amino selesai'); pkLagi_();
  },
  pkGelLanjut(){
    const u = S.lab.u; if (u.f !== 1) { u.f++; return pkLagi_(); }
    pkJalan_(5, w => { pkTulisMuka_(w); $('#pkWaktu').textContent = `Arus menyala, menit ke-${Math.round(w * 45)}`; }, () => { u.f = 2; pkLagi_(); });
  },
  pkTersangka(c){
    const u = S.lab.u, K = PK_KASUS[u.k];
    if (c !== K.benar) return pkSaran_(u.k === 1 ? 'Belum tepat. Cari pita anak yang tidak berasal dari ibunya.' : 'Belum tepat. Semua pitanya harus sejajar.', 'no');
    pkCatat_({ k: u.k }, 'Kasus terpecahkan'); pkLagi_();
  },
  pkLepas(gelap){
    const tempat = acakUrutan(Array.from({ length: 30 }, (_, i) => i), String(Math.random()));
    S.lab.u.main = Array.from({ length: 20 }, (_, i) => ({ g: i < gelap ? 1 : 0, x: 10 + tempat[i] % 6 * 16 + (Math.random() - .5) * 4, y: 11 + (tempat[i] / 6 | 0) * 19.5 + (Math.random() - .5) * 5, r: Math.round(Math.random() * 360) }));
    pkLagi_();
  },
  pkMangsa(i){
    const L = S.lab, u = L.u; if (!u.main || u.main[i].mati) return;
    u.main[i].mati = 1; const b = $(`[data-m="${i}"]`); if (b) b.remove();
    const sisa = 10 - u.main.filter(m => m.mati).length;
    if (sisa > 0) { $('#pkSisa').textContent = $('#pkSisa').textContent.replace(/tangkap \d+/, 'tangkap ' + sisa); return; }
    const gelap = u.main.filter(m => !m.mati && m.g).length, h = u.h; u.main = null; // 10 yang selamat masing-masing menghasilkan satu keturunan
    pkCatat_({ h, g: L.st.data.filter(d => d.h === h).length + 1, n: gelap * 2 }, `Yang selamat: ${10 - gelap} terang, ${gelap} gelap`); pkLagi_();
  },
  pkKunci(p){
    const L = S.lab, u = L.u, h = PK_HEWAN[u.i], langkah = u.no + p, k = PK_KUNCI[u.no];
    if (!h[3].split('-').includes(langkah)) return pkSaran_('Belum sesuai dengan ciri hewan ini. Baca lagi kartunya.', 'no');
    u.jalur.push(langkah); const ke = k[p === 'a' ? 1 : 3];
    if (typeof ke === 'number') u.no = ke; else pkCatat_({ h: u.i }, `${h[1]}: ${ke}`);
    pkLagi_(); if (typeof ke !== 'number') window.scrollTo(0, 0);
  },
  pkZat(i){
    const u = S.lab.u;
    if (i !== u.n) return pkSaran_(['Mulai dari pewarna utama yang memberi warna ungu.', 'Sekarang warna ungunya perlu diikat (mordan).', 'Sekarang lunturkan warna yang tidak terikat kuat.', 'Terakhir, beri pewarna pembanding.'][u.n], 'no');
    u.n++; pkLagi_();
  },
  pkGram(){
    const u = S.lab.u, b = PK_BAKTERI[u.b], g = b[1] ? 'p' : 'n';
    if (u.g !== g || u.f !== b[2]) return pkSaran_(u.g !== g ? 'Jenis Gram belum tepat. Perhatikan warna akhirnya.' : 'Bentuknya belum tepat. Perhatikan lagi selnya.', 'no');
    pkCatat_({ b: u.b }); pkLagi_();
  },
  pkLetak(e){
    const L = S.lab, k = $('#pkPeta rect').getBoundingClientRect(), pas = v => Math.max(0, Math.min(16, Math.round(v * 20 - 2)));
    const q = [pas((e.clientX - k.left) / k.width), pas((e.clientY - k.top) / k.height)];
    if (L.st.data.some(d => Math.abs(d.q[0] - q[0]) < 4 && Math.abs(d.q[1] - q[1]) < 4)) return pkSaran_('Kuadrat ini bertumpuk dengan yang sudah ada. Pilih tempat lain.', 'no');
    Object.assign(L.u, { q, n: [0, 0, 0] }); pkLagi_();
  },
  pkTambah(j, n){ const u = S.lab.u; u.n[j] = Math.max(0, u.n[j] + n); $('#pkN' + j).textContent = u.n[j]; },
  pkKuadrat(){
    const u = S.lab.u, s = u.n.findIndex((x, j) => x !== u.benar[j]);
    if (s >= 0) return pkSaran_(`Hitungan ${PK_RUMPUT[s][0].toLowerCase()} belum tepat. Hitung lagi pelan-pelan.`, 'no');
    pkCatat_({ q: u.q, n: u.n.slice() }); u.q = null; pkLagi_();
  }
});
