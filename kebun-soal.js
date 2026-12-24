/* Soal game Kebun Mini: 500 soal biologi umum tingkat dasar, muncul acak tanpa pilihan materi.
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah. Baris berawalan # hanya judul kelompok.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_KEBUN (index.html) dan di sw.js. */
const SOAL_KEBUN = `
# Sel dan jaringan
Satuan terkecil penyusun makhluk hidup disebut?|Sel|Organ|Jaringan
Organel yang menghasilkan energi bagi sel?|Mitokondria|Ribosom|Vakuola
Bagian sel yang mengatur seluruh kegiatan sel?|Inti sel|Dinding sel|Sitoplasma
Organel tempat berlangsungnya fotosintesis?|Kloroplas|Mitokondria|Lisosom
Tempat pembuatan protein di dalam sel?|Ribosom|Vakuola|Sentriol
Bagian yang ada di sel tumbuhan tetapi tidak ada di sel hewan?|Dinding sel|Membran sel|Inti sel
Cairan yang mengisi bagian dalam sel disebut?|Sitoplasma|Plasma darah|Limfa
Bagian yang mengatur keluar masuknya zat pada sel?|Membran sel|Ribosom|Kromosom
Organel yang mencerna zat sisa di dalam sel hewan?|Lisosom|Kloroplas|Ribosom
Tempat menyimpan cadangan air pada sel tumbuhan?|Vakuola|Nukleolus|Sentriol
Alat untuk melihat benda yang sangat kecil seperti sel?|Mikroskop|Teleskop|Stetoskop
Kumpulan sel dengan bentuk dan fungsi yang sama disebut?|Jaringan|Organ|Sistem organ
Beberapa jaringan yang bekerja sama membentuk?|Organ|Sel|Populasi
Beberapa organ yang bekerja sama membentuk?|Sistem organ|Jaringan|Komunitas
Makhluk hidup yang tubuhnya hanya satu sel disebut?|Uniseluler|Multiseluler|Koloni
Makhluk hidup yang tubuhnya tersusun dari banyak sel disebut?|Multiseluler|Uniseluler|Prokariotik
Contoh makhluk hidup bersel satu?|Amoeba|Cacing tanah|Semut
Ilmuwan yang pertama kali memberi nama sel?|Robert Hooke|Charles Darwin|Gregor Mendel
Sel yang tidak memiliki membran inti disebut?|Prokariotik|Eukariotik|Multiseluler
Contoh makhluk hidup yang selnya prokariotik?|Bakteri|Jamur|Lumut
Sel yang memiliki membran inti disebut?|Eukariotik|Prokariotik|Aseluler
Zat utama penyusun dinding sel tumbuhan?|Selulosa|Protein|Lemak
Jaringan yang menutupi permukaan tubuh hewan?|Epitel|Otot|Saraf
Jaringan yang berfungsi untuk bergerak dengan cara berkontraksi?|Otot|Epitel|Lemak
Jaringan yang menghantarkan rangsangan?|Saraf|Tulang|Lemak
Jaringan pelindung terluar pada tumbuhan?|Epidermis|Xilem|Floem
Jaringan tumbuhan yang selnya terus membelah?|Meristem|Epidermis|Sklerenkim
Sel saraf disebut juga?|Neuron|Nefron|Alveolus
Perpindahan air melalui membran semipermeabel disebut?|Osmosis|Difusi|Evaporasi
Wangi parfum yang menyebar ke seluruh ruangan adalah contoh?|Difusi|Osmosis|Fotosintesis
Pembelahan sel yang menghasilkan dua sel anak yang sama?|Mitosis|Meiosis|Fertilisasi
Pembelahan sel yang menghasilkan sel kelamin?|Meiosis|Mitosis|Amitosis
Lensa mikroskop yang dekat dengan mata pengamat?|Lensa okuler|Lensa objektif|Lensa kondensor
Lensa mikroskop yang dekat dengan benda yang diamati?|Lensa objektif|Lensa okuler|Lensa cekung
Kaca tempat meletakkan benda yang diamati di mikroskop?|Kaca objek|Kaca pembesar|Kaca arloji
Bagian inti sel yang membawa sifat keturunan?|Kromosom|Ribosom|Membran
Bagian terbesar isi sel adalah?|Air|Lemak|Mineral
Bentuk sel tumbuhan dibandingkan sel hewan?|Lebih kaku|Lebih lentur|Selalu bulat
Warna hijau pada sel daun berasal dari?|Klorofil|Karoten|Antosianin
Jaringan yang menyimpan cadangan energi di bawah kulit?|Jaringan lemak|Jaringan saraf|Jaringan otot
Urutan organisasi kehidupan dari yang terkecil?|Sel, jaringan, organ|Organ, sel, jaringan|Jaringan, organ, sel
Contoh jaringan ikat cair pada tubuh?|Darah|Kulit|Otot
Sel telur dan sperma termasuk?|Sel kelamin|Sel tubuh|Sel saraf
Organel yang membantu pembelahan pada sel hewan?|Sentriol|Kloroplas|Vakuola
Sel darah merah manusia dewasa tidak memiliki?|Inti sel|Membran sel|Hemoglobin
# Tumbuhan
Bagian tumbuhan yang menyerap air dari tanah?|Akar|Daun|Bunga
Bagian tumbuhan tempat utama fotosintesis?|Daun|Akar|Bunga
Bagian tumbuhan yang menopang daun dan bunga?|Batang|Akar|Buah
Gas yang diambil tumbuhan untuk fotosintesis?|Karbon dioksida|Oksigen|Nitrogen
Gas yang dilepaskan tumbuhan saat fotosintesis?|Oksigen|Karbon dioksida|Hidrogen
Sumber energi untuk fotosintesis?|Cahaya matahari|Pupuk|Angin
Zat makanan yang dihasilkan dari fotosintesis?|Glukosa|Protein|Vitamin
Zat hijau daun disebut?|Klorofil|Hemoglobin|Melanin
Pembuluh yang mengangkut air dari akar ke daun?|Xilem|Floem|Kambium
Pembuluh yang mengangkut hasil fotosintesis?|Floem|Xilem|Stomata
Lubang kecil di daun tempat keluar masuknya gas?|Stomata|Lentisel|Kutikula
Lubang pada batang untuk pertukaran gas?|Lentisel|Stomata|Kambium
Penguapan air dari daun disebut?|Transpirasi|Respirasi|Fermentasi
Lapisan yang membuat batang pohon bertambah besar?|Kambium|Epidermis|Empulur
Tumbuhan yang bijinya berkeping satu disebut?|Monokotil|Dikotil|Paku
Tumbuhan yang bijinya berkeping dua disebut?|Dikotil|Monokotil|Lumut
Contoh tumbuhan monokotil?|Jagung|Mangga|Kacang tanah
Contoh tumbuhan dikotil?|Mangga|Padi|Kelapa
Akar tumbuhan monokotil umumnya berbentuk?|Serabut|Tunggang|Gantung
Akar tumbuhan dikotil umumnya berbentuk?|Tunggang|Serabut|Napas
Tulang daun padi dan jagung berbentuk?|Sejajar|Menyirip|Menjari
Tulang daun mangga berbentuk?|Menyirip|Sejajar|Melengkung
Tulang daun pepaya dan singkong berbentuk?|Menjari|Sejajar|Melengkung
Tulang daun sirih berbentuk?|Melengkung|Sejajar|Menjari
Bagian ujung akar yang berfungsi melindungi akar?|Tudung akar|Bulu akar|Kambium
Bagian akar yang memperluas bidang penyerapan air?|Bulu akar|Tudung akar|Batang akar
Tumbuhan yang akarnya menyimpan cadangan makanan?|Wortel|Kangkung|Bayam
Kentang sebenarnya adalah bagian tumbuhan yang berupa?|Umbi batang|Umbi akar|Umbi lapis
Bawang merah termasuk umbi?|Umbi lapis|Umbi batang|Umbi akar
Ubi jalar dan singkong termasuk umbi?|Umbi akar|Umbi lapis|Umbi batang
Jahe dan kunyit berkembang biak dengan?|Rimpang|Stolon|Spora
Tumbuhan yang akarnya memiliki bintil berisi bakteri?|Kacang tanah|Padi|Kelapa
Pohon bakau hidup di daerah?|Pantai berlumpur|Pegunungan|Gurun
Fungsi akar napas pada pohon bakau?|Mengambil oksigen|Menyimpan makanan|Menarik serangga
Tumbuhan yang hidup di air disebut?|Hidrofit|Xerofit|Epifit
Tumbuhan yang tahan hidup di tempat kering disebut?|Xerofit|Hidrofit|Higrofit
Daun kaktus berubah bentuk menjadi?|Duri|Sulur|Umbi
Daun kaktus berbentuk duri untuk mengurangi?|Penguapan|Cahaya|Oksigen
Batang kaktus yang tebal berfungsi menyimpan?|Air|Udara|Garam
Daun teratai yang lebar membantu?|Memperbanyak penguapan|Menyimpan garam|Menangkap ikan
Batang teratai berongga berguna untuk?|Menyimpan udara|Menyimpan garam|Menangkap serangga
Tumbuhan yang menangkap serangga untuk makanannya?|Kantong semar|Bunga matahari|Pakis
Kantong semar menangkap serangga untuk mendapatkan?|Nitrogen|Oksigen|Cahaya
Gerak batang tumbuhan ke arah cahaya disebut?|Fototropisme|Geotropisme|Hidrotropisme
Gerak akar menuju pusat bumi disebut?|Geotropisme|Fototropisme|Tigmotropisme
Daun yang menutup saat disentuh terdapat pada?|Putri malu|Lidah buaya|Pandan
Gerak sulur mentimun yang membelit tiang disebut?|Tigmotropisme|Fototropisme|Kemotaksis
Hormon tumbuhan yang memacu pemanjangan batang?|Auksin|Insulin|Adrenalin
Gas yang mempercepat pematangan buah?|Etilen|Oksigen|Nitrogen
Tumbuhan yang tumbuh di tempat gelap menjadi?|Panjang dan pucat|Pendek dan hijau|Pendek dan tebal
Proses tumbuhnya biji menjadi tumbuhan baru?|Perkecambahan|Penyerbukan|Pembuahan
Syarat awal agar biji berkecambah adalah tersedia?|Air|Tanah|Pupuk
Akar pertama yang keluar dari biji disebut?|Radikula|Plumula|Kotiledon
Keping biji disebut juga?|Kotiledon|Plumula|Radikula
Pupuk kompos dibuat dari?|Sisa daun dan sampah organik|Plastik bekas|Batu kapur
Unsur yang banyak dibutuhkan untuk pertumbuhan daun?|Nitrogen|Emas|Timbal
Menanam tumbuhan dengan media air disebut?|Hidroponik|Terasering|Reboisasi
Tumbuhan yang tidak memiliki biji?|Paku|Mangga|Pinus
Fotosintesis terjadi ketika ada?|Cahaya|Angin|Hujan
Kapan tumbuhan bernapas?|Siang dan malam|Hanya siang|Hanya malam
Lingkaran tahun pada batang menunjukkan?|Umur pohon|Jenis daun|Jumlah buah
Lapisan lilin pada permukaan daun disebut?|Kutikula|Stomata|Korteks
# Bunga, buah, dan perkembangbiakan tumbuhan
Alat kelamin jantan pada bunga?|Benang sari|Putik|Mahkota
Alat kelamin betina pada bunga?|Putik|Benang sari|Kelopak
Bagian bunga yang berwarna mencolok untuk menarik serangga?|Mahkota|Kelopak|Tangkai
Bagian bunga yang melindungi kuncup?|Kelopak|Putik|Benang sari
Jatuhnya serbuk sari ke kepala putik disebut?|Penyerbukan|Pembuahan|Perkecambahan
Bertemunya sel sperma dan sel telur disebut?|Pembuahan|Penyerbukan|Pertunasan
Bagian bunga yang berkembang menjadi buah?|Bakal buah|Kepala putik|Tangkai sari
Bagian bunga yang berkembang menjadi biji?|Bakal biji|Bakal buah|Mahkota
Serbuk sari dihasilkan oleh?|Kepala sari|Kepala putik|Kelopak
Hewan yang sering membantu penyerbukan bunga?|Lebah|Laba-laba|Cacing
Penyerbukan yang dibantu angin biasa terjadi pada?|Jagung|Mawar|Anggrek
Bunga yang memiliki benang sari dan putik disebut?|Bunga sempurna|Bunga jantan|Bunga betina
Penyerbukan bunga vanili di Indonesia biasanya dibantu?|Manusia|Angin|Air
Penyerbukan pada bunga yang sama disebut penyerbukan?|Sendiri|Silang|Bastar
Hewan malam yang membantu penyerbukan bunga?|Kelelawar|Burung merpati|Ayam
Singkong diperbanyak dengan cara?|Stek batang|Cangkok|Tunas daun
Cocor bebek berkembang biak dengan?|Tunas daun|Umbi lapis|Rimpang
Pisang berkembang biak dengan?|Tunas|Spora|Stolon
Stroberi berkembang biak secara alami dengan?|Stolon|Spora|Tunas daun
Cara membuat akar pada cabang pohon sebelum dipotong?|Mencangkok|Menyetek|Merunduk
Menempelkan mata tunas pada batang tumbuhan lain disebut?|Okulasi|Stek|Cangkok
Tumbuhan paku berkembang biak dengan?|Spora|Biji|Umbi
Bintik cokelat di bawah daun paku berisi?|Spora|Biji|Serbuk sari
Perkembangbiakan tumbuhan tanpa pembuahan disebut?|Vegetatif|Generatif|Metamorfosis
Perkembangbiakan tumbuhan melalui pembuahan disebut?|Generatif|Vegetatif|Fragmentasi
Biji kelapa disebarkan dengan bantuan?|Air|Angin|Lebah
Biji yang ringan dan bersayap disebarkan oleh?|Angin|Air|Manusia
Biji yang menempel di bulu hewan contohnya?|Rumput jarum|Kelapa|Mangga
Tumbuhan berbiji terbuka contohnya?|Pinus|Mangga|Jeruk
Tumbuhan berbiji tertutup contohnya?|Rambutan|Pinus|Pakis haji
Bunga melati menarik serangga terutama dengan?|Baunya yang harum|Durinya|Daunnya yang lebar
Bunga terbesar di dunia yang tumbuh di Indonesia?|Rafflesia arnoldii|Melati|Kamboja
Puspa bangsa Indonesia adalah?|Melati putih|Mawar merah|Bunga matahari
Bagian padi yang kita makan sebagai nasi?|Biji|Akar|Daun
Bagian tebu yang diambil gulanya?|Batang|Daun|Akar
Wortel yang kita makan adalah bagian?|Akar|Batang|Buah
Bayam dimakan terutama pada bagian?|Daun|Akar|Biji
Kembang kol yang kita makan adalah bagian?|Bunga|Akar|Biji
Kacang hijau yang ditanam akan tumbuh menjadi?|Kecambah|Spora|Stolon
Tanaman hasil cangkok biasanya lebih cepat?|Berbuah|Berakar tunggang|Bertulang daun
Kelemahan tanaman hasil cangkok adalah?|Mudah roboh|Tidak bisa berbuah|Tidak berdaun
Cairan manis pada bunga yang disukai lebah?|Nektar|Getah|Lateks
Bunga matahari sebenarnya tersusun dari banyak?|Bunga kecil|Daun|Akar
Bagian teratai yang mengapung di permukaan air?|Daun|Akar|Rimpang
# Hewan
Hewan yang memiliki tulang belakang disebut?|Vertebrata|Invertebrata|Protozoa
Hewan yang tidak memiliki tulang belakang disebut?|Invertebrata|Vertebrata|Mamalia
Hewan yang menyusui anaknya disebut?|Mamalia|Reptil|Amfibi
Hewan yang hidup di air dan di darat saat dewasa?|Katak|Ayam|Lele
Ular dan kadal termasuk kelompok?|Reptil|Amfibi|Mamalia
Katak termasuk kelompok?|Amfibi|Reptil|Pisces
Ikan termasuk kelompok?|Pisces|Aves|Amfibi
Burung termasuk kelompok?|Aves|Pisces|Insekta
Paus termasuk kelompok?|Mamalia|Ikan|Reptil
Kelelawar termasuk kelompok?|Mamalia|Burung|Serangga
Mamalia yang bertelur?|Platipus|Kanguru|Kucing
Ikan bernapas dengan?|Insang|Paru-paru|Trakea
Serangga bernapas dengan?|Trakea|Insang|Paru-paru
Cacing tanah bernapas melalui?|Kulit|Insang|Hidung
Katak dewasa bernapas dengan paru-paru dan?|Kulit|Insang|Trakea
Berudu bernapas dengan?|Insang|Paru-paru|Trakea
Alat bantu pernapasan burung saat terbang?|Pundi-pundi udara|Insang|Gelembung renang
Jumlah kaki serangga?|6|8|4
Jumlah kaki laba-laba?|8|6|10
Bagian tubuh serangga terdiri atas kepala, dada, dan?|Perut|Ekor|Leher
Hewan yang tubuhnya ditutupi sisik dan bernapas dengan insang?|Ikan|Katak|Burung
Penutup tubuh burung adalah?|Bulu|Sisik|Lendir
Kulit katak selalu?|Lembap|Bersisik|Berbulu tebal
Cumi-cumi melindungi diri dengan menyemburkan?|Tinta|Racun|Lendir
Cecak melindungi diri dengan cara?|Memutuskan ekor|Mengeluarkan tinta|Menggulung tubuh
Bunglon melindungi diri dengan cara?|Mengubah warna kulit|Memutuskan ekor|Menyemburkan bau
Walang sangit melindungi diri dengan mengeluarkan?|Bau menyengat|Tinta|Cahaya
Trenggiling melindungi diri dengan cara?|Menggulung tubuh|Mengubah warna|Mengeluarkan tinta
Landak melindungi diri dengan?|Duri|Bau|Tinta
Perubahan bentuk tubuh hewan dari kecil sampai dewasa disebut?|Metamorfosis|Regenerasi|Adaptasi
Tahap setelah ulat pada kupu-kupu?|Kepompong|Telur|Berudu
Metamorfosis kupu-kupu termasuk?|Sempurna|Tidak sempurna|Ametabola
Metamorfosis belalang termasuk?|Tidak sempurna|Sempurna|Ametabola
Serangga muda yang mirip induknya disebut?|Nimfa|Pupa|Larva
Anak katak disebut?|Berudu|Nimfa|Pupa
Larva nyamuk disebut?|Jentik|Ulat|Berudu
Hewan yang berkembang biak dengan bertelur disebut?|Ovipar|Vivipar|Hermafrodit
Hewan yang berkembang biak dengan melahirkan disebut?|Vivipar|Ovipar|Partenogenesis
Contoh hewan yang melahirkan?|Sapi|Ayam|Penyu
Contoh hewan yang bertelur?|Bebek|Kambing|Kelinci
Hydra berkembang biak dengan?|Tunas|Spora|Umbi
Cacing pipih dapat berkembang biak dengan cara?|Fragmentasi|Stolon|Spora
Hewan yang memiliki dua jenis kelamin pada satu tubuh?|Cacing tanah|Kucing|Ayam
Hewan pemakan tumbuhan disebut?|Herbivora|Karnivora|Omnivora
Hewan pemakan daging disebut?|Karnivora|Herbivora|Omnivora
Hewan pemakan tumbuhan dan daging disebut?|Omnivora|Herbivora|Karnivora
Contoh hewan omnivora?|Ayam|Harimau|Kambing
Hewan yang memamah biak?|Sapi|Kucing|Ayam
Hewan yang aktif di malam hari disebut?|Nokturnal|Diurnal|Migran
Contoh hewan nokturnal?|Burung hantu|Ayam|Merpati
Kelelawar mengenali benda di sekitarnya dengan?|Pantulan bunyi|Cahaya|Warna
Unta menyimpan cadangan lemak di?|Punuk|Kaki|Leher
Kaki bebek berselaput berguna untuk?|Berenang|Memanjat|Menggali
Paruh elang tajam dan melengkung untuk?|Merobek daging|Mengisap madu|Menyaring lumpur
Burung kolibri memiliki paruh panjang untuk?|Mengisap nektar|Merobek daging|Memecah biji
Ubur-ubur termasuk kelompok hewan?|Berongga|Berbuku-buku|Bertulang belakang
Bintang laut termasuk kelompok hewan?|Berkulit duri|Bertubuh lunak|Berpori
Siput termasuk kelompok hewan?|Bertubuh lunak|Berkulit duri|Berpori
Udang dan kepiting termasuk?|Krustasea|Serangga|Moluska
Hewan darat terbesar saat ini?|Gajah|Badak|Jerapah
Hewan terbesar di dunia?|Paus biru|Gajah|Hiu paus
Hewan darat yang berlari paling cepat?|Citah|Singa|Kuda
Belalai gajah merupakan gabungan bibir atas dan?|Hidung|Lidah|Telinga
Komodo hidup liar di provinsi?|Nusa Tenggara Timur|Jawa Barat|Aceh
# Tubuh manusia: gerak, makanan, dan pencernaan
Alat gerak pasif pada manusia?|Tulang|Otot|Kulit
Alat gerak aktif pada manusia?|Otot|Tulang|Sendi
Hubungan antara dua tulang disebut?|Sendi|Otot|Tendon
Jaringan yang menghubungkan otot dengan tulang?|Tendon|Ligamen|Epitel
Sendi pada siku termasuk sendi?|Engsel|Peluru|Putar
Sendi pada bahu termasuk sendi?|Peluru|Engsel|Pelana
Sendi yang memungkinkan kepala menoleh?|Sendi putar|Sendi engsel|Sendi pelana
Tulang yang melindungi otak?|Tengkorak|Rusuk|Panggul
Tulang yang melindungi jantung dan paru-paru?|Tulang rusuk|Tulang paha|Tulang belikat
Tulang terpanjang pada tubuh manusia?|Tulang paha|Tulang kering|Tulang lengan atas
Mineral utama yang membuat tulang keras?|Kalsium|Besi|Iodium
Otot yang menempel pada rangka disebut?|Otot lurik|Otot polos|Otot jantung
Otot yang bekerja tanpa henti seumur hidup?|Otot jantung|Otot lengan|Otot paha
Otot di dinding lambung termasuk otot?|Polos|Lurik|Jantung
Kelainan tulang belakang yang bengkok ke samping?|Skoliosis|Lordosis|Kifosis
Kelainan tulang belakang yang membungkuk?|Kifosis|Skoliosis|Lordosis
Penyakit tulang keropos disebut?|Osteoporosis|Anemia|Asma
Telinga bagian luar tersusun dari tulang?|Rawan|Keras|Pipa
Zat makanan sumber energi utama?|Karbohidrat|Vitamin|Mineral
Zat makanan untuk pertumbuhan dan memperbaiki sel?|Protein|Lemak|Air
Zat makanan yang menjadi cadangan energi?|Lemak|Vitamin|Mineral
Contoh makanan sumber karbohidrat?|Nasi|Telur|Ikan
Contoh makanan sumber protein nabati?|Tempe|Daging ayam|Telur
Contoh makanan sumber protein hewani?|Ikan|Tahu|Kacang kedelai
Contoh buah yang banyak mengandung vitamin C?|Jeruk|Alpukat|Kelapa
Vitamin yang baik untuk kesehatan mata?|Vitamin A|Vitamin C|Vitamin K
Vitamin yang dibentuk tubuh dengan bantuan sinar matahari?|Vitamin D|Vitamin C|Vitamin B
Vitamin yang membantu pembekuan darah?|Vitamin K|Vitamin C|Vitamin A
Kekurangan vitamin C dapat menyebabkan?|Sariawan|Rabun senja|Gondok
Kekurangan vitamin A dapat menyebabkan?|Rabun senja|Sariawan|Beri-beri
Kekurangan vitamin B1 dapat menyebabkan?|Beri-beri|Rabun senja|Gondok
Kekurangan iodium dapat menyebabkan?|Gondok|Sariawan|Rabun jauh
Bahan untuk menguji adanya amilum pada makanan?|Lugol|Biuret|Benedict
Makanan yang mengandung amilum jika ditetesi lugol menjadi?|Biru kehitaman|Merah bata|Kuning cerah
Tempat pertama makanan dicerna?|Mulut|Lambung|Usus halus
Enzim dalam air liur yang mencerna amilum?|Amilase|Pepsin|Lipase
Saluran yang menghubungkan mulut dengan lambung?|Kerongkongan|Tenggorokan|Usus halus
Gerakan mendorong makanan di kerongkongan disebut?|Peristaltik|Refleks|Kontraksi jantung
Enzim di lambung yang mencerna protein?|Pepsin|Amilase|Lipase
Asam yang dihasilkan lambung?|Asam klorida|Asam cuka|Asam sitrat
Tempat utama penyerapan sari makanan?|Usus halus|Lambung|Usus besar
Tonjolan di usus halus yang menyerap sari makanan?|Vili|Alveolus|Nefron
Tempat penyerapan air dari sisa makanan?|Usus besar|Lambung|Mulut
Organ yang menghasilkan empedu?|Hati|Lambung|Ginjal
Fungsi empedu adalah membantu mencerna?|Lemak|Protein|Amilum
Enzim yang mencerna lemak?|Lipase|Amilase|Pepsin
Gigi yang berfungsi memotong makanan?|Gigi seri|Gigi taring|Gigi geraham
Gigi yang berfungsi merobek makanan?|Gigi taring|Gigi seri|Gigi geraham
Gigi yang berfungsi mengunyah makanan?|Gigi geraham|Gigi seri|Gigi taring
Buang air besar yang encer dan terlalu sering disebut?|Diare|Sembelit|Maag
Susah buang air besar disebut?|Sembelit|Diare|Asma
Zat makanan yang memperlancar buang air besar?|Serat|Lemak|Gula
Peradangan pada usus buntu disebut?|Apendisitis|Hepatitis|Gastritis
Peradangan pada dinding lambung disebut?|Gastritis|Hepatitis|Bronkitis
# Tubuh manusia: darah, napas, dan pengeluaran
Organ yang memompa darah ke seluruh tubuh?|Jantung|Paru-paru|Hati
Jumlah ruang pada jantung manusia?|4|2|3
Ruang jantung bagian atas disebut?|Serambi|Bilik|Katup
Ruang jantung bagian bawah disebut?|Bilik|Serambi|Aorta
Ruang jantung yang memompa darah ke seluruh tubuh?|Bilik kiri|Bilik kanan|Serambi kanan
Pembuluh yang membawa darah keluar dari jantung?|Arteri|Vena|Kapiler
Pembuluh yang membawa darah kembali ke jantung?|Vena|Arteri|Aorta
Pembuluh darah yang paling halus?|Kapiler|Arteri|Vena
Pembuluh nadi terbesar di tubuh?|Aorta|Kapiler|Vena cava
Sel darah yang mengangkut oksigen?|Sel darah merah|Sel darah putih|Keping darah
Sel darah yang melawan kuman penyakit?|Sel darah putih|Sel darah merah|Keping darah
Bagian darah yang membantu pembekuan luka?|Keping darah|Sel darah merah|Plasma darah
Zat yang memberi warna merah pada darah?|Hemoglobin|Klorofil|Melanin
Bagian cair dari darah disebut?|Plasma|Serum susu|Limpa
Penyakit kekurangan sel darah merah?|Anemia|Leukemia|Hemofilia
Penyakit darah yang sukar membeku?|Hemofilia|Anemia|Hipertensi
Tekanan darah tinggi disebut juga?|Hipertensi|Hipotensi|Anemia
Tekanan darah rendah disebut juga?|Hipotensi|Hipertensi|Leukemia
Alat untuk mengukur tekanan darah?|Tensimeter|Termometer|Barometer
Alat dokter untuk mendengar detak jantung?|Stetoskop|Mikroskop|Tensimeter
Golongan darah yang disebut donor universal?|O|A|AB
Golongan darah yang disebut resipien universal?|AB|O|B
Organ utama pernapasan manusia?|Paru-paru|Jantung|Ginjal
Tempat pertukaran oksigen di dalam paru-paru?|Alveolus|Bronkus|Laring
Batang tenggorokan disebut juga?|Trakea|Esofagus|Faring
Cabang batang tenggorokan menuju paru-paru?|Bronkus|Alveolus|Laring
Kotak suara manusia terdapat di?|Laring|Lambung|Bronkus
Fungsi rambut di dalam hidung?|Menyaring debu|Mencium bau|Mendinginkan darah
Gas yang kita hirup dan dibutuhkan tubuh?|Oksigen|Nitrogen|Karbon dioksida
Gas sisa yang kita keluarkan saat bernapas?|Karbon dioksida|Oksigen|Helium
Otot yang membatasi rongga dada dan perut?|Diafragma|Bisep|Trisep
Saat menarik napas, rongga dada akan?|Membesar|Mengecil|Tetap
Saat mengembuskan napas, rongga dada akan?|Mengecil|Membesar|Tetap
Penyakit penyempitan saluran napas yang menyebabkan sesak?|Asma|Anemia|Diabetes
Penyakit paru-paru yang disebabkan bakteri TBC?|Tuberkulosis|Asma|Hepatitis
Zat dalam rokok yang menyebabkan kecanduan?|Nikotin|Kafein|Kalsium
Gas beracun dalam asap rokok yang mengikat hemoglobin?|Karbon monoksida|Oksigen|Nitrogen
Organ yang menyaring darah dan membentuk urine?|Ginjal|Hati|Paru-paru
Jumlah ginjal pada manusia normal?|2|1|4
Tempat menampung urine sementara?|Kandung kemih|Ureter|Lambung
Saluran dari ginjal ke kandung kemih?|Ureter|Uretra|Esofagus
Saluran keluarnya urine dari tubuh?|Uretra|Ureter|Trakea
Satuan penyaring terkecil di dalam ginjal?|Nefron|Neuron|Alveolus
Zat sisa yang dikeluarkan kulit?|Keringat|Urine|Empedu
Zat sisa yang dikeluarkan paru-paru?|Karbon dioksida dan uap air|Urine|Keringat
Organ yang menawarkan racun dalam tubuh?|Hati|Jantung|Lambung
Endapan keras di dalam ginjal disebut?|Batu ginjal|Batu empedu|Karang gigi
Pencucian darah dengan mesin untuk penderita gagal ginjal?|Hemodialisis|Transfusi|Imunisasi
Manfaat keringat bagi tubuh?|Menurunkan suhu tubuh|Menambah lemak|Membekukan darah
Pemindahan darah dari satu orang ke orang lain disebut?|Transfusi|Imunisasi|Dialisis
# Indra, saraf, hormon, dan reproduksi manusia
Pusat pengendali seluruh kegiatan tubuh?|Otak|Jantung|Hati
Bagian otak yang digunakan untuk berpikir dan mengingat?|Otak besar|Otak kecil|Sumsum tulang
Bagian otak yang mengatur keseimbangan tubuh?|Otak kecil|Otak besar|Batang tenggorokan
Gerakan cepat tanpa disadari disebut gerak?|Refleks|Sadar|Ritmis
Contoh gerak refleks?|Berkedip saat kena debu|Menulis|Menendang bola
Pusat sebagian besar gerak refleks anggota badan?|Sumsum tulang belakang|Otak besar|Jantung
Alat indra penglihatan?|Mata|Telinga|Hidung
Alat indra pembau?|Hidung|Lidah|Kulit
Alat indra peraba?|Kulit|Mata|Lidah
Alat indra pengecap?|Lidah|Hidung|Telinga
Alat indra pendengaran?|Telinga|Mata|Kulit
Bagian mata yang mengatur jumlah cahaya yang masuk?|Pupil|Retina|Kornea
Bagian mata yang memberi warna pada mata?|Iris|Lensa|Retina
Bagian mata tempat jatuhnya bayangan benda?|Retina|Kornea|Iris
Lapisan bening paling depan pada mata?|Kornea|Retina|Lensa
Rabun jauh disebut juga?|Miopi|Hipermetropi|Katarak
Penderita rabun jauh dibantu kacamata berlensa?|Cekung|Cembung|Datar
Penderita rabun dekat dibantu kacamata berlensa?|Cembung|Cekung|Datar
Lensa mata yang menjadi keruh disebut?|Katarak|Miopi|Buta warna
Penyakit tidak bisa membedakan warna tertentu?|Buta warna|Katarak|Rabun dekat
Bagian telinga yang bergetar saat ada bunyi?|Gendang telinga|Daun telinga|Lubang telinga
Tulang pendengaran terdiri atas martil, landasan, dan?|Sanggurdi|Rusuk|Selangka
Bagian telinga yang berbentuk seperti rumah siput?|Koklea|Gendang telinga|Daun telinga
Tonjolan pada lidah tempat kuncup pengecap?|Papila|Vili|Pori
Lapisan kulit paling luar?|Epidermis|Dermis|Jaringan lemak
Zat yang memberi warna pada kulit?|Melanin|Hemoglobin|Klorofil
Hormon yang menurunkan kadar gula darah?|Insulin|Adrenalin|Tiroksin
Organ yang menghasilkan insulin?|Pankreas|Ginjal|Lambung
Penyakit karena kadar gula darah terlalu tinggi?|Diabetes|Anemia|Asma
Hormon yang meningkat saat kita kaget atau takut?|Adrenalin|Insulin|Estrogen
Kelenjar yang mengatur kelenjar lain disebut?|Hipofisis|Tiroid|Kelenjar keringat
Hormon tiroksin dihasilkan oleh kelenjar?|Tiroid|Pankreas|Ludah
Organ penghasil sperma?|Testis|Ovarium|Prostat
Organ penghasil sel telur?|Ovarium|Testis|Rahim
Tempat janin tumbuh selama kehamilan?|Rahim|Ovarium|Lambung
Hormon kelamin utama pada laki-laki?|Testosteron|Estrogen|Insulin
Hormon kelamin utama pada perempuan?|Estrogen|Testosteron|Adrenalin
Sel hasil pembuahan disebut?|Zigot|Gamet|Janin
Lama kehamilan manusia sekitar?|9 bulan|6 bulan|12 bulan
Saluran penghubung ibu dan janin untuk makanan dan oksigen?|Tali pusat|Usus|Trakea
Luruhnya dinding rahim setiap bulan disebut?|Menstruasi|Ovulasi|Fertilisasi
Pelepasan sel telur dari ovarium disebut?|Ovulasi|Menstruasi|Mitosis
Masa peralihan dari anak-anak ke dewasa?|Pubertas|Balita|Lansia
Ciri pubertas pada laki-laki?|Suara membesar|Menstruasi|Pinggul melebar
Makanan terbaik untuk bayi baru lahir?|ASI|Bubur|Buah
# Klasifikasi, mikroorganisme, dan kesehatan
Ilmu yang mempelajari makhluk hidup disebut?|Biologi|Fisika|Geologi
Ilmu yang mempelajari hewan disebut?|Zoologi|Botani|Mikologi
Ilmu yang mempelajari tumbuhan disebut?|Botani|Zoologi|Ekologi
Ilmu yang mempelajari jamur disebut?|Mikologi|Botani|Virologi
Ilmu yang mempelajari hubungan makhluk hidup dan lingkungannya?|Ekologi|Genetika|Anatomi
Ilmu yang mempelajari virus disebut?|Virologi|Zoologi|Ekologi
Ilmu yang mempelajari pewarisan sifat?|Genetika|Ekologi|Botani
Bapak klasifikasi makhluk hidup?|Carolus Linnaeus|Louis Pasteur|Gregor Mendel
Cara penamaan ilmiah dengan dua kata disebut?|Binomial nomenklatur|Kunci determinasi|Fotosintesis
Kata pertama dalam nama ilmiah menunjukkan?|Genus|Famili|Kingdom
Tingkat klasifikasi yang paling rendah?|Spesies|Kingdom|Famili
Nama ilmiah manusia?|Homo sapiens|Felis catus|Oryza sativa
Nama ilmiah padi?|Oryza sativa|Zea mays|Homo sapiens
Nama ilmiah jagung?|Zea mays|Oryza sativa|Rosa hybrida
Kelompok jamur disebut kingdom?|Fungi|Plantae|Animalia
Kelompok tumbuhan disebut kingdom?|Plantae|Fungi|Monera
Kelompok hewan disebut kingdom?|Animalia|Plantae|Protista
Bernapas, bergerak, dan tumbuh adalah ciri?|Makhluk hidup|Benda mati|Batuan
Kemampuan menanggapi rangsang disebut?|Iritabilitas|Reproduksi|Ekskresi
Proses mengeluarkan zat sisa metabolisme disebut?|Ekskresi|Respirasi|Reproduksi
Kemampuan menghasilkan keturunan disebut?|Reproduksi|Ekskresi|Adaptasi
Jamur tidak dapat berfotosintesis karena tidak memiliki?|Klorofil|Inti sel|Dinding sel
Jamur berkembang biak dengan?|Spora|Biji|Umbi
Benang-benang halus pada jamur disebut?|Hifa|Akar|Xilem
Jamur yang digunakan untuk membuat tempe?|Rhizopus|Penicillium|Amanita
Mikroorganisme untuk membuat tapai dan roti?|Ragi|Virus|Amoeba
Bakteri yang digunakan untuk membuat yoghurt?|Lactobacillus|Salmonella|Vibrio cholerae
Nata de coco dibuat dari?|Air kelapa|Susu|Kedelai
Oncom, tempe, dan tapai dibuat melalui proses?|Fermentasi|Fotosintesis|Penguapan
Antibiotik pertama yang ditemukan dari jamur?|Penisilin|Parasetamol|Insulin
Penemu penisilin?|Alexander Fleming|Robert Hooke|Charles Darwin
Bakteri berbentuk bulat disebut?|Kokus|Basil|Spiral
Bakteri berbentuk batang disebut?|Basil|Kokus|Spiral
Virus hanya dapat berkembang biak di dalam?|Sel hidup|Air mendidih|Tanah kering
Penyakit yang disebabkan virus?|Influenza|Tuberkulosis|Kurap
Penyakit yang disebabkan jamur?|Panu|Influenza|Campak
Penyakit yang disebabkan bakteri?|Tifus|Campak|Cacar air
Demam berdarah ditularkan oleh nyamuk?|Aedes aegypti|Anopheles|Culex
Malaria ditularkan oleh nyamuk?|Anopheles|Aedes aegypti|Culex
Virus yang menyerang kekebalan tubuh manusia?|HIV|Influenza|Dengue
Pemberian vaksin agar tubuh kebal disebut?|Imunisasi|Transfusi|Operasi
Zat yang dibentuk tubuh untuk melawan kuman tertentu?|Antibodi|Antibiotik|Hormon
Penyakit rabies dapat ditularkan melalui gigitan?|Anjing|Nyamuk|Lebah
Cara mudah mencegah penularan penyakit lewat tangan?|Mencuci tangan dengan sabun|Memakai cincin|Memotong rambut
Cara mencegah demam berdarah?|Menguras tempat air|Menebang pohon|Minum antibiotik
Ganggang hijau dapat membuat makanan sendiri karena memiliki?|Klorofil|Hemoglobin|Hifa
Hewan bersel satu yang bergerak dengan kaki semu?|Amoeba|Paramecium|Euglena
Paramecium bergerak dengan?|Silia|Kaki semu|Sayap
Euglena bergerak dengan?|Flagela|Silia|Kaki semu
Tumbuhan lumut melekat di tempatnya dengan?|Rizoid|Akar tunggang|Sulur
Lumut banyak ditemukan di tempat yang?|Lembap|Kering dan panas|Bersalju
Proses pemanasan susu untuk membunuh kuman disebut?|Pasteurisasi|Fermentasi|Imunisasi
# Ekosistem dan lingkungan
Hubungan makhluk hidup dengan lingkungannya membentuk?|Ekosistem|Jaringan|Organ
Satu makhluk hidup tunggal disebut?|Individu|Populasi|Komunitas
Sekumpulan makhluk hidup sejenis di suatu tempat?|Populasi|Individu|Komunitas
Kumpulan berbagai populasi di suatu tempat?|Komunitas|Individu|Jaringan
Tempat hidup suatu makhluk hidup disebut?|Habitat|Populasi|Niche
Komponen tak hidup dalam ekosistem disebut?|Abiotik|Biotik|Produsen
Komponen hidup dalam ekosistem disebut?|Biotik|Abiotik|Mineral
Contoh komponen abiotik?|Cahaya|Rumput|Cacing
Contoh komponen biotik?|Ikan|Air|Batu
Makhluk hidup yang dapat membuat makanan sendiri?|Produsen|Konsumen|Pengurai
Contoh produsen di sawah?|Padi|Tikus|Ular
Contoh produsen di laut?|Fitoplankton|Hiu|Udang
Hewan yang memakan produsen disebut konsumen tingkat?|Satu|Dua|Tiga
Makhluk hidup yang menguraikan sisa makhluk hidup?|Pengurai|Produsen|Konsumen
Contoh makhluk hidup pengurai?|Jamur|Rumput|Belalang
Peristiwa makan dan dimakan dalam urutan tertentu?|Rantai makanan|Daur air|Simbiosis
Gabungan beberapa rantai makanan disebut?|Jaring-jaring makanan|Piramida energi|Daur karbon
Urutan rantai makanan yang benar?|Padi, tikus, ular|Tikus, padi, ular|Ular, padi, tikus
Sumber energi utama bagi ekosistem?|Matahari|Bulan|Tanah
Hewan yang memangsa hewan lain disebut?|Predator|Mangsa|Produsen
Hewan yang dimangsa hewan lain disebut?|Mangsa|Predator|Pengurai
Hubungan erat antara dua makhluk hidup berbeda jenis?|Simbiosis|Evolusi|Reproduksi
Simbiosis yang saling menguntungkan?|Mutualisme|Parasitisme|Komensalisme
Simbiosis yang merugikan salah satu pihak?|Parasitisme|Mutualisme|Komensalisme
Simbiosis yang menguntungkan satu pihak tanpa merugikan pihak lain?|Komensalisme|Mutualisme|Parasitisme
Hubungan lebah dengan bunga adalah simbiosis?|Mutualisme|Parasitisme|Komensalisme
Hubungan kutu dengan kucing adalah simbiosis?|Parasitisme|Mutualisme|Komensalisme
Hubungan anggrek dengan pohon inangnya adalah simbiosis?|Komensalisme|Parasitisme|Mutualisme
Hubungan burung jalak dengan kerbau adalah simbiosis?|Mutualisme|Parasitisme|Komensalisme
Hubungan ikan remora dengan hiu adalah simbiosis?|Komensalisme|Parasitisme|Mutualisme
Benalu pada pohon mangga adalah contoh simbiosis?|Parasitisme|Mutualisme|Komensalisme
Kerja sama jamur dan alga membentuk?|Lumut kerak|Paku|Terumbu karang
Jika ular di sawah habis, jumlah tikus akan?|Bertambah|Berkurang|Tetap
Jika semua tikus di sawah habis, jumlah ular akan?|Berkurang|Bertambah|Tetap
Perebutan makanan antarhewan disebut?|Kompetisi|Simbiosis|Predasi
Contoh ekosistem buatan?|Sawah|Hutan hujan|Laut
Contoh ekosistem alami?|Hutan|Kolam ikan|Kebun teh
Contoh ekosistem air tawar?|Danau|Laut|Gurun
Hutan yang banyak terdapat di Kalimantan?|Hutan hujan tropis|Taiga|Tundra
Daerah yang sangat kering dan jarang hujan?|Gurun|Hutan hujan|Rawa
Penanaman kembali hutan yang gundul disebut?|Reboisasi|Erosi|Urbanisasi
Pengikisan tanah oleh air disebut?|Erosi|Reboisasi|Kondensasi
Penebangan hutan secara liar dapat menyebabkan?|Banjir dan longsor|Udara lebih bersih|Tanah lebih subur
Sampah yang mudah membusuk disebut sampah?|Organik|Anorganik|Logam
Contoh sampah organik?|Kulit pisang|Botol plastik|Kaleng
Contoh sampah anorganik?|Plastik|Daun kering|Sisa nasi
Mengolah barang bekas menjadi barang baru disebut?|Daur ulang|Penimbunan|Pembakaran
Mengurangi pemakaian plastik termasuk?|Reduce|Reuse|Recycle
Menggunakan kembali botol bekas termasuk?|Reuse|Reduce|Remove
Gas utama penyebab pemanasan global?|Karbon dioksida|Oksigen|Nitrogen
Asap kendaraan menyebabkan pencemaran?|Udara|Air|Tanah
Limbah pabrik yang dibuang ke sungai menyebabkan pencemaran?|Air|Udara|Suara
Lapisan yang melindungi bumi dari sinar ultraviolet?|Ozon|Awan|Debu
Pertumbuhan pesat eceng gondok di danau akibat kelebihan?|Pupuk|Garam|Oksigen
Hujan yang airnya bersifat asam disebabkan oleh?|Pencemaran udara|Air laut|Angin kencang
Burung khas Kalimantan yang paruhnya besar?|Enggang|Cendrawasih|Merak
Kera besar khas Kalimantan dan Sumatra?|Orangutan|Gorila|Simpanse
Monyet berhidung panjang dari Kalimantan?|Bekantan|Lutung|Kukang
Tempat perlindungan hewan langka disebut?|Suaka margasatwa|Pasar hewan|Tambak
Hilangnya seluruh anggota suatu spesies disebut?|Punah|Migrasi|Adaptasi
# Pewarisan sifat, adaptasi, dan evolusi
Bapak genetika?|Gregor Mendel|Charles Darwin|Louis Pasteur
Tanaman yang digunakan Mendel dalam percobaannya?|Kacang ercis|Jagung|Mawar
Sifat yang tampak dari luar disebut?|Fenotipe|Genotipe|Gamet
Susunan gen suatu makhluk hidup disebut?|Genotipe|Fenotipe|Fosil
Sifat yang mengalahkan sifat lain disebut?|Dominan|Resesif|Netral
Sifat yang tertutup oleh sifat dominan disebut?|Resesif|Dominan|Intermediet
Pembawa sifat keturunan yang terdapat pada kromosom?|Gen|Enzim|Hormon
Jumlah kromosom pada sel tubuh manusia?|46|23|48
Jumlah kromosom pada sel sperma manusia?|23|46|44
Kromosom kelamin pada laki-laki?|XY|XX|YY
Kromosom kelamin pada perempuan?|XX|XY|XO
Bentuk molekul DNA seperti?|Tangga berpilin|Bola|Kubus
Contoh sifat manusia yang diturunkan orang tua?|Bentuk rambut|Kepandaian berenang|Bekas luka
Perubahan pada materi genetik disebut?|Mutasi|Adaptasi|Migrasi
Kemampuan menyesuaikan diri dengan lingkungan disebut?|Adaptasi|Reproduksi|Ekskresi
Bentuk paruh burung yang berbeda adalah contoh adaptasi?|Morfologi|Fisiologi|Tingkah laku
Paus naik ke permukaan untuk bernapas, contoh adaptasi?|Tingkah laku|Morfologi|Warna
Perubahan makhluk hidup secara perlahan dalam waktu sangat lama?|Evolusi|Metamorfosis|Regenerasi
Tokoh yang mengemukakan teori seleksi alam?|Charles Darwin|Robert Hooke|Carolus Linnaeus
Sisa makhluk hidup purba yang membatu disebut?|Fosil|Kompos|Mineral
Pembuatan salinan makhluk hidup yang identik disebut?|Kloning|Hibridisasi|Mutasi
Domba hasil kloning pertama yang terkenal?|Dolly|Molly|Lucy
Tujuan mengawinkan dua tanaman unggul?|Mendapat bibit unggul|Mengurangi oksigen|Menghilangkan akar
Dua anak kembar identik berasal dari?|Satu sel telur|Dua sel telur|Dua rahim
`;
