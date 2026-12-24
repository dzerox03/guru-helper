/* Soal game Pertahanan Tubuh: 500 soal biologi dasar yang pendek dan mudah, dikelompokkan menurut TOPIK_GAME (index.html).
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_IMUN (index.html) dan di sw.js. */
const SOAL_IMUN = {
  sel: `
Satuan terkecil penyusun makhluk hidup?|Sel|Organ|Jaringan
Pusat pengatur kegiatan sel?|Inti sel|Vakuola|Dinding sel
Organel tempat pernapasan sel?|Mitokondria|Kloroplas|Ribosom
Organel tempat fotosintesis?|Kloroplas|Mitokondria|Lisosom
Organel pembuat protein?|Ribosom|Vakuola|Sentriol
Organel yang mencerna zat sisa sel?|Lisosom|Ribosom|Kloroplas
Bagian sel tumbuhan yang membuatnya kaku?|Dinding sel|Membran sel|Sitoplasma
Cairan yang mengisi sel?|Sitoplasma|Darah|Getah lambung
Kantong penyimpan cairan pada sel?|Vakuola|Ribosom|Kromosom
Selaput pembungkus sel?|Membran sel|Kulit|Kutikula
Dinding sel tumbuhan tersusun dari?|Selulosa|Lemak|Protein
Zat hijau di dalam kloroplas?|Klorofil|Melanin|Hemoglobin
Sel yang punya kloroplas?|Sel tumbuhan|Sel hewan|Sel manusia
Sel yang tidak punya dinding sel?|Sel hewan|Sel tumbuhan|Sel bakteri
Alat untuk mengamati sel?|Mikroskop|Teleskop|Stetoskop
Penemu sel dari irisan gabus?|Robert Hooke|Isaac Newton|Louis Pasteur
Kumpulan sel sejenis membentuk?|Jaringan|Organ|Organisme
Kumpulan jaringan membentuk?|Organ|Sel|Populasi
Kumpulan organ yang bekerja sama?|Sistem organ|Jaringan|Sel
Kumpulan sistem organ membentuk?|Organisme|Jaringan|Organel
Makhluk hidup yang hanya punya satu sel?|Uniseluler|Multiseluler|Invertebrata
Makhluk hidup yang punya banyak sel?|Multiseluler|Uniseluler|Prokariotik
Contoh makhluk hidup bersel satu?|Bakteri|Semut|Rumput
Contoh makhluk hidup bersel banyak?|Kucing|Amoeba|Bakteri
Sel yang tidak punya membran inti?|Prokariotik|Eukariotik|Sel hewan
Sel yang punya membran inti?|Eukariotik|Prokariotik|Sel bakteri
Contoh sel prokariotik?|Bakteri|Sel hewan|Sel daun
Pembawa informasi sifat di dalam sel?|DNA|Air|Garam
DNA tersimpan di bagian?|Inti sel|Vakuola|Dinding sel
Jaringan pelapis permukaan tubuh?|Epitel|Otot|Saraf
Jaringan untuk bergerak?|Otot|Epitel|Lemak
Jaringan penghantar rangsang?|Saraf|Tulang|Lemak
Jaringan pengangkut oksigen?|Darah|Tulang|Epitel
Jaringan penyimpan cadangan energi?|Lemak|Saraf|Tulang
Jaringan yang menopang tubuh?|Tulang|Saraf|Darah
Sel penyusun jaringan saraf?|Neuron|Osteosit|Eritrosit
Sel penyusun tulang?|Osteosit|Neuron|Leukosit
Bagian mikroskop dekat mata?|Lensa okuler|Lensa objektif|Cermin
Bagian mikroskop dekat benda?|Lensa objektif|Lensa okuler|Tabung
Bagian mikroskop pemantul cahaya?|Cermin|Meja|Tabung
Tempat meletakkan preparat?|Meja mikroskop|Lensa okuler|Cermin
Kaca tempat benda yang diamati?|Kaca objek|Kaca spion|Kaca pembesar
Lensa okuler 10×, objektif 40×. Perbesarannya?|400×|50×|40×
Perpindahan air lewat membran sel?|Osmosis|Evaporasi|Mitosis
Parfum menyebar di ruangan, contoh?|Difusi|Osmosis|Fotosintesis
Pembelahan sel untuk pertumbuhan?|Mitosis|Meiosis|Osmosis
Pembelahan sel untuk membentuk gamet?|Meiosis|Mitosis|Difusi
Satu sel bermitosis menjadi?|2 sel|3 sel|8 sel
Satu sel bermeiosis menjadi?|4 sel|2 sel|3 sel
Sel terpanjang di tubuh manusia?|Sel saraf|Sel darah|Sel kulit
Amoeba bergerak dengan?|Kaki semu|Sirip|Sayap
Paramecium bergerak dengan?|Rambut getar|Kaki semu|Ekor
Euglena bergerak dengan?|Bulu cambuk|Kaki semu|Sayap
Bentuk sel tumbuhan umumnya?|Kotak dan tetap|Berubah-ubah|Seperti bintang
Hasil pernapasan sel yang dipakai tubuh?|Energi|Pasir|Klorofil
Gas yang dibutuhkan mitokondria?|Oksigen|Nitrogen|Helium
Organel yang tidak ada di sel hewan?|Kloroplas|Ribosom|Mitokondria
Vakuola berukuran besar ada di sel?|Tumbuhan|Hewan|Bakteri
Bahan paling banyak di dalam sel?|Air|Besi|Lemak
Sel saraf berbentuk?|Panjang bercabang|Kotak|Bulat pipih
Sel darah merah berbentuk?|Cakram|Bintang|Batang
Organel yang mengemas protein?|Badan Golgi|Lisosom|Vakuola
Ukuran sel umumnya?|Sangat kecil|Sebesar biji|Sebesar bola
Cabang biologi tentang sel?|Sitologi|Zoologi|Botani
Cabang biologi tentang hewan?|Zoologi|Botani|Sitologi
Cabang biologi tentang tumbuhan?|Botani|Zoologi|Ekologi
Ilmu tentang makhluk hidup?|Biologi|Fisika|Geologi
Urutan dari yang terkecil?|Sel, jaringan, organ|Organ, sel, jaringan|Jaringan, organ, sel
Jantung termasuk tingkatan?|Organ|Jaringan|Sel
Daun termasuk tingkatan?|Organ|Sel|Jaringan
Pewarna untuk mengamati sel bawang?|Iodin|Cuka|Minyak
Sel bawang merah termasuk sel?|Tumbuhan|Hewan|Bakteri
Sel pipi manusia termasuk sel?|Hewan|Tumbuhan|Jamur
Membran sel mengatur zat yang?|Masuk dan keluar|Hanya masuk|Hanya keluar
Kromosom terdapat di dalam?|Inti sel|Vakuola|Lisosom`,
  ragam: `
Hewan yang punya tulang belakang?|Vertebrata|Invertebrata|Protista
Hewan tanpa tulang belakang?|Invertebrata|Vertebrata|Mamalia
Kucing termasuk kelompok?|Mamalia|Reptil|Amfibi
Paus termasuk kelompok?|Mamalia|Ikan|Reptil
Kelelawar termasuk kelompok?|Mamalia|Burung|Serangga
Ayam termasuk kelompok?|Burung|Mamalia|Reptil
Penguin termasuk kelompok?|Burung|Ikan|Mamalia
Buaya termasuk kelompok?|Reptil|Amfibi|Ikan
Kura-kura termasuk kelompok?|Reptil|Amfibi|Ikan
Cicak termasuk kelompok?|Reptil|Amfibi|Serangga
Kodok termasuk kelompok?|Amfibi|Reptil|Ikan
Hiu termasuk kelompok?|Ikan|Mamalia|Reptil
Kuda laut termasuk kelompok?|Ikan|Mamalia|Reptil
Semut termasuk kelompok?|Serangga|Laba-laba|Cacing
Kupu-kupu termasuk kelompok?|Serangga|Burung|Cacing
Udang termasuk kelompok?|Krustasea|Ikan|Serangga
Kepiting termasuk kelompok?|Krustasea|Serangga|Moluska
Siput termasuk kelompok?|Moluska|Serangga|Cacing
Cumi-cumi termasuk kelompok?|Moluska|Ikan|Krustasea
Gurita termasuk kelompok?|Moluska|Ikan|Cacing
Bintang laut termasuk kelompok?|Echinodermata|Moluska|Ikan
Ubur-ubur termasuk kelompok?|Cnidaria|Moluska|Ikan
Hewan berpori termasuk kelompok?|Porifera|Cnidaria|Annelida
Cacing tanah termasuk cacing?|Gelang|Pipih|Gilig
Cacing pita termasuk cacing?|Pipih|Gelang|Gilig
Jumlah kaki laba-laba?|8|6|10
Jumlah kaki semut?|6|8|4
Hewan dengan kaki beruas?|Arthropoda|Moluska|Porifera
Tubuh burung ditutupi?|Bulu|Sisik|Lendir
Tubuh ikan umumnya ditutupi?|Sisik|Rambut|Bulu
Tubuh mamalia umumnya ditutupi?|Rambut|Sisik|Cangkang
Ciri khas mamalia?|Menyusui anaknya|Bertelur di air|Bernapas dengan insang
Katak dewasa bernapas dengan?|Paru-paru dan kulit|Insang|Trakea
Berudu bernapas dengan?|Insang|Paru-paru|Trakea
Belalang bernapas dengan?|Trakea|Insang|Paru-paru
Cacing tanah bernapas dengan?|Kulit|Insang|Paru-paru
Paus bernapas dengan?|Paru-paru|Insang|Kulit
Hewan bersuhu tubuh tetap?|Burung|Ikan|Katak
Hewan berdarah dingin?|Ular|Ayam|Kucing
Mamalia yang bisa terbang?|Kelelawar|Tupai|Burung hantu
Burung yang tidak bisa terbang?|Penguin|Merpati|Elang
Ikan bergerak di air dengan?|Sirip|Sayap|Kaki semu
Mamalia yang bertelur?|Platipus|Kucing|Paus
Mamalia berkantung?|Kanguru|Kelinci|Gajah
Hewan khas Pulau Komodo?|Komodo|Orangutan|Anoa
Burung khas Papua?|Cendrawasih|Jalak bali|Maleo
Orangutan hidup liar di?|Kalimantan|Papua|Bali
Badak bercula satu hidup di?|Ujung Kulon|Way Kambas|Pulau Komodo
Bekantan adalah hewan khas?|Kalimantan|Jawa|Papua
Anoa adalah hewan khas?|Sulawesi|Sumatra|Bali
Burung lambang negara Indonesia?|Garuda|Merpati|Merak
Bunga terbesar di dunia?|Rafflesia arnoldii|Melati|Matahari
Puspa bangsa Indonesia?|Melati putih|Mawar|Tulip
Jamur tidak punya?|Klorofil|Sel|Spora
Jamur berkembang biak dengan?|Spora|Biji|Bunga
Jamur untuk membuat tempe?|Rhizopus|Penicillium|Amanita
Jamur untuk mengembangkan roti?|Ragi|Jamur kuping|Jamur merang
Jamur penghasil antibiotik?|Penicillium|Ragi|Jamur tiram
Jamur yang bisa dimakan?|Jamur tiram|Jamur panu|Jamur kurap
Bakteri untuk membuat yoghurt?|Lactobacillus|Salmonella|Vibrio
Bakteri penyebab tifus?|Salmonella typhi|Lactobacillus|Rhizobium
Bakteri berbentuk bulat disebut?|Kokus|Basil|Spiral
Bakteri berbentuk batang disebut?|Basil|Kokus|Spiral
Virus hanya bisa bertambah banyak di?|Sel hidup|Air|Batu
Contoh penyakit karena virus?|Influenza|Kolera|Panu
Contoh penyakit karena jamur?|Panu|Flu|Tifus
Contoh penyakit karena bakteri?|Tuberkulosis|Campak|Influenza
Penyebab demam berdarah?|Virus dengue|Bakteri|Jamur
Pembawa virus demam berdarah?|Nyamuk Aedes|Lalat|Kecoak
Penyebab malaria?|Plasmodium|Virus|Bakteri
Pembawa malaria?|Nyamuk Anopheles|Lalat|Semut
Amoeba termasuk kingdom?|Protista|Animalia|Fungi
Rumput termasuk kingdom?|Plantae|Fungi|Animalia
Harimau termasuk kingdom?|Animalia|Plantae|Protista
Bakteri termasuk kingdom?|Monera|Fungi|Plantae
Ragi termasuk kingdom?|Fungi|Monera|Plantae
Bapak taksonomi?|Linnaeus|Mendel|Darwin
Nama ilmiah terdiri dari berapa kata?|2|4|5
Nama ilmiah manusia?|Homo sapiens|Felis catus|Zea mays
Nama ilmiah padi?|Oryza sativa|Zea mays|Musa paradisiaca
Nama ilmiah jagung?|Zea mays|Oryza sativa|Cocos nucifera
Nama ilmiah kelapa?|Cocos nucifera|Zea mays|Oryza sativa
Nama ilmiah harimau?|Panthera tigris|Felis catus|Canis lupus
Tingkat takson terendah?|Spesies|Kingdom|Kelas
Tingkat takson tertinggi di bawah ini?|Kingdom|Spesies|Genus
Ilmu pengelompokan makhluk hidup?|Taksonomi|Genetika|Anatomi
Hewan yang bernapas dengan insang?|Ikan mas|Lumba-lumba|Buaya
Hewan yang mengalami metamorfosis?|Kupu-kupu|Kucing|Ayam
Metamorfosis kupu-kupu disebut?|Sempurna|Tidak sempurna|Tanpa perubahan
Metamorfosis belalang disebut?|Tidak sempurna|Sempurna|Tanpa perubahan
Ulat berubah menjadi?|Kepompong|Telur|Berudu
Berudu akan tumbuh menjadi?|Katak|Ikan|Cicak
Jentik akan tumbuh menjadi?|Nyamuk|Lalat|Kupu-kupu
Hewan malam disebut?|Nokturnal|Diurnal|Herbivora
Contoh hewan malam?|Burung hantu|Ayam|Kupu-kupu
Hewan yang mengubah warna kulit?|Bunglon|Kucing|Sapi
Cicak melindungi diri dengan?|Memutus ekor|Berbau busuk|Bersengat
Cumi-cumi melindungi diri dengan?|Menyemburkan tinta|Memutus ekor|Berduri
Landak melindungi diri dengan?|Duri|Tinta|Racun
Tempat hidup unta?|Gurun|Laut|Kutub
Tempat hidup beruang putih?|Kutub utara|Gurun|Hutan hujan`,
  tubuh: `
Organ yang memompa darah?|Jantung|Paru-paru|Hati
Organ untuk bernapas?|Paru-paru|Lambung|Ginjal
Organ untuk berpikir?|Otak|Jantung|Hati
Organ penyaring darah?|Ginjal|Lambung|Paru-paru
Organ terluas pada tubuh?|Kulit|Hati|Otak
Organ penghasil empedu?|Hati|Ginjal|Jantung
Organ penghasil insulin?|Pankreas|Ginjal|Lambung
Organ untuk melihat?|Mata|Telinga|Hidung
Organ untuk mendengar?|Telinga|Lidah|Mata
Organ untuk mencium bau?|Hidung|Lidah|Kulit
Organ untuk mengecap rasa?|Lidah|Hidung|Kulit
Jumlah pancaindra manusia?|5|4|7
Jumlah ruang jantung manusia?|4|2|3
Jumlah ginjal manusia umumnya?|2|1|4
Jumlah gigi tetap orang dewasa?|32|20|40
Jumlah gigi susu anak?|20|32|12
Gigi untuk memotong makanan?|Gigi seri|Gigi geraham|Gigi taring
Gigi untuk merobek makanan?|Gigi taring|Gigi seri|Gigi geraham
Gigi untuk mengunyah makanan?|Gigi geraham|Gigi seri|Gigi taring
Pencernaan makanan dimulai dari?|Mulut|Lambung|Usus halus
Saluran dari mulut ke lambung?|Kerongkongan|Tenggorokan|Usus besar
Saluran yang dilalui udara napas?|Tenggorokan|Kerongkongan|Usus
Sari makanan diserap di?|Usus halus|Usus besar|Lambung
Air dari sisa makanan diserap di?|Usus besar|Lambung|Mulut
Gerakan mendorong makanan di kerongkongan?|Peristaltik|Refleks|Difusi
Asam di dalam lambung?|Asam klorida|Asam cuka|Asam sitrat
Enzim pencerna karbohidrat di mulut?|Amilase|Lipase|Pepsin
Enzim pencerna lemak?|Lipase|Amilase|Pepsin
Enzim pencerna protein di lambung?|Pepsin|Lipase|Amilase
Sumber energi utama tubuh?|Karbohidrat|Vitamin|Air
Zat untuk membangun tubuh?|Protein|Garam|Serat
Contoh makanan sumber karbohidrat?|Nasi|Telur|Minyak
Contoh makanan sumber protein?|Ikan|Nasi|Gula
Contoh makanan sumber lemak?|Mentega|Bayam|Singkong
Vitamin yang baik untuk mata?|Vitamin A|Vitamin C|Vitamin K
Vitamin yang banyak pada jeruk?|Vitamin C|Vitamin A|Vitamin D
Vitamin dari bantuan sinar matahari?|Vitamin D|Vitamin C|Vitamin B
Vitamin untuk pembekuan darah?|Vitamin K|Vitamin A|Vitamin C
Mineral untuk tulang dan gigi?|Kalsium|Yodium|Besi
Mineral untuk membentuk sel darah merah?|Zat besi|Yodium|Natrium
Kekurangan yodium menyebabkan?|Gondok|Anemia|Rabun senja
Kekurangan vitamin A menyebabkan?|Rabun senja|Sariawan|Gondok
Kekurangan vitamin C menyebabkan?|Sariawan|Gondok|Rabun senja
Kekurangan vitamin D menyebabkan?|Rakitis|Sariawan|Gondok
Kekurangan darah disebut?|Anemia|Hipertensi|Diare
Tekanan darah tinggi disebut?|Hipertensi|Anemia|Maag
Gula darah terlalu tinggi, penyakitnya?|Diabetes|Anemia|Asma
Penyakit pada lambung?|Maag|Asma|Katarak
Penyakit menyempitnya saluran napas?|Asma|Maag|Gondok
Pertukaran gas di paru-paru terjadi di?|Alveolus|Trakea|Hidung
Gas yang dihirup untuk pernapasan sel?|Oksigen|Karbon dioksida|Helium
Gas yang dikeluarkan saat bernapas?|Karbon dioksida|Hidrogen|Helium
Otot utama untuk bernapas?|Diafragma|Bisep|Otot jantung
Penyaring debu di hidung?|Rambut hidung|Tulang hidung|Pita suara
Suara manusia dihasilkan oleh?|Pita suara|Alveolus|Diafragma
Bahaya merokok terutama bagi?|Paru-paru|Rambut|Kuku
Warna darah berasal dari?|Hemoglobin|Klorofil|Melanin
Zat warna kulit?|Melanin|Klorofil|Hemoglobin
Bagian darah yang cair?|Plasma|Trombosit|Eritrosit
Nama lain sel darah merah?|Eritrosit|Leukosit|Trombosit
Nama lain sel darah putih?|Leukosit|Eritrosit|Trombosit
Nama lain keping darah?|Trombosit|Eritrosit|Leukosit
Tugas sel darah merah?|Mengangkut oksigen|Melawan kuman|Membekukan darah
Tugas sel darah putih?|Melawan kuman|Mengangkut oksigen|Mencerna makanan
Tugas trombosit?|Membekukan darah|Mengangkut oksigen|Membuat empedu
Sel darah dibuat di?|Sumsum tulang|Lambung|Kulit
Pembuluh darah dari jantung?|Arteri|Vena|Kapiler
Pembuluh darah menuju jantung?|Vena|Arteri|Kapiler
Pembuluh darah terkecil?|Kapiler|Arteri|Vena
Pembuluh yang denyutnya terasa di nadi?|Arteri|Vena|Kapiler
Golongan darah pendonor universal?|O|A|AB
Golongan darah penerima universal?|AB|O|B
Golongan darah sistem ABO ada berapa?|4|2|6
Sel darah putih yang menelan kuman?|Fagosit|Eritrosit|Trombosit
Sel darah putih terbanyak?|Neutrofil|Basofil|Eosinofil
Sel darah putih yang membuat antibodi?|Limfosit B|Neutrofil|Basofil
Sel yang menghancurkan sel terinfeksi virus?|Limfosit T|Eritrosit|Trombosit
Monosit di jaringan berubah menjadi?|Makrofag|Eritrosit|Neuron
Sel yang melepaskan histamin?|Basofil|Eritrosit|Neuron
Sel darah putih pelawan cacing?|Eosinofil|Eritrosit|Trombosit
Zat tubuh untuk melawan antigen?|Antibodi|Hormon|Enzim
Benda asing pemicu kekebalan?|Antigen|Antibodi|Vitamin
Cara menelan kuman oleh sel?|Fagositosis|Fotosintesis|Osmosis
Pelindung tubuh paling luar?|Kulit|Darah|Otot
Suntikan untuk membentuk kekebalan?|Vaksin|Vitamin|Obat bius
Kekebalan bayi didapat dari?|ASI|Air putih|Teh
Demam adalah tanda tubuh sedang?|Melawan kuman|Tidur|Tumbuh tinggi
Virus yang menyerang kekebalan tubuh?|HIV|Dengue|Influenza
Cara mudah mencegah kuman?|Mencuci tangan|Begadang|Berbagi sikat gigi
Reaksi berlebihan terhadap debu?|Alergi|Anemia|Rakitis
Tempat sel kekebalan berkumpul di leher?|Kelenjar getah bening|Gigi|Tulang rawan
Alat gerak aktif?|Otot|Tulang|Sendi
Alat gerak pasif?|Tulang|Otot|Kulit
Hubungan antartulang disebut?|Sendi|Otot|Tendon
Sendi pada lutut?|Sendi engsel|Sendi peluru|Sendi putar
Sendi pada pangkal paha?|Sendi peluru|Sendi engsel|Sendi pelana
Tulang pelindung otak?|Tengkorak|Tulang rusuk|Tulang paha
Tulang pelindung paru-paru?|Tulang rusuk|Tengkorak|Tulang kering
Tulang terpanjang pada manusia?|Tulang paha|Tulang lengan|Tulang jari
Otot yang bekerja tanpa henti?|Otot jantung|Otot lengan|Otot paha
Otot lengan atas bagian depan?|Bisep|Trisep|Diafragma
Punggung terlalu membungkuk?|Kifosis|Lordosis|Skoliosis
Tulang belakang melengkung ke samping?|Skoliosis|Kifosis|Lordosis
Tulang keropos disebut?|Osteoporosis|Anemia|Asma
Telinga dan hidung luar tersusun dari tulang?|Rawan|Keras|Paha
Ginjal menghasilkan?|Urine|Empedu|Keringat
Kulit mengeluarkan zat sisa berupa?|Keringat|Urine|Empedu
Tempat menampung urine sementara?|Kandung kemih|Ginjal|Usus besar
Urine berwarna gelap tanda kurang?|Minum|Tidur|Makan
Bagian otak pengatur keseimbangan?|Otak kecil|Otak besar|Batang otak
Bagian otak untuk berpikir?|Otak besar|Otak kecil|Sumsum tulang
Gerak cepat tanpa dipikir dulu?|Refleks|Gerak biasa|Peristaltik
Contoh gerak refleks?|Berkedip|Menulis|Menyapu
Bagian mata yang mengatur cahaya?|Pupil|Retina|Kelopak
Bayangan benda jatuh di bagian mata?|Retina|Kornea|Alis
Sulit melihat benda jauh?|Rabun jauh|Rabun dekat|Buta warna
Kacamata untuk rabun jauh?|Lensa cekung|Lensa cembung|Kaca datar
Lensa mata keruh disebut?|Katarak|Rabun senja|Buta warna
Bagian telinga yang bergetar oleh suara?|Gendang telinga|Daun telinga|Lubang telinga
Hormon pemicu saat kaget atau takut?|Adrenalin|Insulin|Estrogen
Hormon penurun gula darah?|Insulin|Adrenalin|Testosteron
Rasa gula di lidah?|Manis|Pahit|Asin
Rasa garam di lidah?|Asin|Asam|Manis
Lama tidur baik untuk remaja?|8–10 jam|3–4 jam|15–16 jam`,
  tumbuhan: `
Bagian tumbuhan penyerap air?|Akar|Bunga|Buah
Bagian tumbuhan tempat fotosintesis?|Daun|Akar|Biji
Bagian tumbuhan yang menarik serangga?|Bunga|Akar|Batang
Bagian tumbuhan penopang daun?|Batang|Akar|Biji
Bagian tumbuhan pelindung biji?|Buah|Daun|Akar
Zat hijau daun?|Klorofil|Melanin|Selulosa
Fotosintesis membutuhkan cahaya dari?|Matahari|Bulan|Petir
Gas yang dibutuhkan fotosintesis?|Karbon dioksida|Oksigen|Nitrogen
Gas yang dihasilkan fotosintesis?|Oksigen|Karbon dioksida|Nitrogen
Zat makanan hasil fotosintesis?|Glukosa|Garam|Protein
Cairan yang dibutuhkan fotosintesis?|Air|Minyak|Susu
Hasil fotosintesis disimpan sebagai?|Pati|Pasir|Garam
Lubang kecil pada daun untuk gas?|Stomata|Kutikula|Xilem
Pembuluh pengangkut air?|Xilem|Floem|Arteri
Pembuluh pengangkut hasil fotosintesis?|Floem|Xilem|Vena
Penguapan air dari daun?|Transpirasi|Fotosintesis|Respirasi
Jaringan yang membuat batang membesar?|Kambium|Epidermis|Floem
Lapisan lilin pada daun?|Kutikula|Kambium|Xilem
Akar padi termasuk akar?|Serabut|Tunggang|Napas
Akar mangga termasuk akar?|Tunggang|Serabut|Gantung
Akar jagung termasuk akar?|Serabut|Tunggang|Napas
Akar bakau di atas lumpur?|Akar napas|Akar serabut|Akar pelekat
Akar pohon beringin yang menjuntai?|Akar gantung|Akar tunggang|Akar napas
Akar wortel menyimpan?|Cadangan makanan|Udara|Serbuk sari
Daun padi bertulang?|Sejajar|Menyirip|Menjari
Daun mangga bertulang?|Menyirip|Sejajar|Menjari
Daun singkong bertulang?|Menjari|Sejajar|Melengkung
Tumbuhan biji berkeping satu?|Monokotil|Dikotil|Lumut
Tumbuhan biji berkeping dua?|Dikotil|Monokotil|Paku
Contoh tumbuhan monokotil?|Padi|Mangga|Kacang tanah
Contoh tumbuhan dikotil?|Kacang hijau|Jagung|Kelapa
Kelapa termasuk tumbuhan?|Monokotil|Dikotil|Paku
Alat kelamin jantan pada bunga?|Benang sari|Putik|Mahkota
Alat kelamin betina pada bunga?|Putik|Benang sari|Kelopak
Bagian bunga yang berwarna menarik?|Mahkota|Tangkai|Putik
Bagian bunga pelindung kuncup?|Kelopak|Putik|Benang sari
Serbuk sari menempel di kepala putik?|Penyerbukan|Pembuahan|Penguapan
Lebah datang ke bunga untuk mencari?|Nektar|Air hujan|Getah
Penyerbukan padi dibantu oleh?|Angin|Ikan|Kelelawar
Bakal biji tumbuh menjadi?|Biji|Daun|Akar
Bakal buah tumbuh menjadi?|Buah|Biji|Bunga
Biji mulai tumbuh disebut?|Perkecambahan|Penyerbukan|Pembuahan
Agar berkecambah, biji membutuhkan?|Air|Garam|Minyak
Kecambah di tempat gelap tumbuh?|Lebih cepat tinggi|Lebih hijau|Tidak berubah
Tumbuhan membelok ke arah cahaya?|Fototropisme|Geotropisme|Hidrotropisme
Akar tumbuh ke arah pusat bumi?|Geotropisme|Fototropisme|Tigmotropisme
Akar tumbuh ke arah air?|Hidrotropisme|Fototropisme|Tigmotropisme
Daun putri malu menutup karena?|Sentuhan|Suara burung|Bau bunga
Tumbuhan pemakan serangga?|Kantong semar|Kaktus|Pakis
Daun kaktus berubah menjadi?|Duri|Bunga|Umbi
Kaktus menyimpan air di?|Batang|Bunga|Duri
Daun teratai lebar supaya?|Mudah terapung|Cepat gugur|Menyimpan garam
Pohon jati menggugurkan daun saat?|Kemarau|Hujan|Malam hari
Tujuan jati menggugurkan daun?|Mengurangi penguapan|Menarik lebah|Menyerap garam
Tumbuhan lumut berkembang biak dengan?|Spora|Biji|Umbi
Tumbuhan paku berkembang biak dengan?|Spora|Biji|Bunga
Contoh tumbuhan paku?|Suplir|Padi|Mangga
Contoh tumbuhan berbiji terbuka?|Pinus|Mangga|Jeruk
Contoh tumbuhan berbiji tertutup?|Mangga|Pinus|Pakis
Biji melinjo dipakai membuat?|Emping|Tempe|Tahu
Kentang adalah umbi?|Batang|Akar|Daun
Ubi jalar adalah umbi?|Akar|Batang|Bunga
Bawang merah adalah umbi?|Lapis|Batang|Akar
Jahe berkembang biak dengan?|Rimpang|Umbi lapis|Spora
Stroberi berkembang biak dengan?|Stolon|Umbi|Spora
Pisang berkembang biak dengan?|Tunas|Spora|Stolon
Cocor bebek bertunas dari?|Daun|Bunga|Akar
Mangga sering diperbanyak dengan?|Cangkok|Spora|Rimpang
Menggabungkan dua batang tanaman?|Menyambung|Merunduk|Menyiram
Singkong ditanam dengan potongan?|Batang|Daun|Bunga
Sayur yang dimakan bunganya?|Brokoli|Bayam|Wortel
Sayur yang dimakan akarnya?|Wortel|Kangkung|Brokoli
Sayur yang dimakan daunnya?|Bayam|Wortel|Terong
Bahan pembuat tempe?|Kedelai|Jagung|Beras
Tumbuhan bernapas pada waktu?|Siang dan malam|Siang saja|Malam saja
Pupuk alami dari kotoran hewan?|Pupuk kandang|Urea|Pestisida
Menanam tanpa tanah disebut?|Hidroponik|Mencangkok|Reboisasi
Tanaman obat dari rimpang?|Kunyit|Bayam|Tomat
Warna daun yang kekurangan cahaya?|Kuning pucat|Biru|Hitam
Kelapa menyebar ke pantai lain lewat?|Air|Angin|Semut`,
  eko: `
Makhluk hidup dan lingkungannya disebut?|Ekosistem|Populasi|Individu
Satu ekor kucing disebut?|Individu|Populasi|Komunitas
Sekumpulan bebek di kolam disebut?|Populasi|Individu|Bioma
Semua populasi di satu tempat?|Komunitas|Individu|Spesies
Tempat hidup makhluk hidup?|Habitat|Populasi|Produsen
Bagian hidup dalam ekosistem?|Biotik|Abiotik|Mineral
Bagian tak hidup dalam ekosistem?|Abiotik|Biotik|Populasi
Contoh komponen biotik?|Rumput|Batu|Udara
Contoh komponen abiotik?|Cahaya matahari|Jamur|Ikan
Makhluk yang membuat makanan sendiri?|Produsen|Konsumen|Pengurai
Makhluk yang memakan makhluk lain?|Konsumen|Produsen|Abiotik
Pengubah sisa makhluk hidup jadi zat hara?|Pengurai|Produsen|Predator
Contoh produsen di laut?|Fitoplankton|Hiu|Kepiting
Contoh pengurai di tanah?|Bakteri|Rumput|Tikus
Hewan pemakan tumbuhan?|Herbivora|Karnivora|Omnivora
Hewan pemakan daging?|Karnivora|Herbivora|Produsen
Pemakan tumbuhan dan daging?|Omnivora|Herbivora|Karnivora
Contoh herbivora?|Sapi|Harimau|Elang
Contoh karnivora?|Harimau|Kambing|Kelinci
Contoh omnivora?|Ayam|Sapi|Singa
Peristiwa makan dan dimakan berurutan?|Rantai makanan|Siklus air|Simbiosis
Gabungan beberapa rantai makanan?|Jaring-jaring makanan|Daur air|Populasi
Padi, tikus, ular. Konsumen pertama?|Tikus|Padi|Ular
Rumput, belalang, katak. Produsennya?|Rumput|Belalang|Katak
Hewan yang memburu hewan lain?|Predator|Mangsa|Produsen
Hewan yang diburu predator?|Mangsa|Pengurai|Produsen
Simbiosis yang saling menguntungkan?|Mutualisme|Parasitisme|Komensalisme
Simbiosis yang merugikan satu pihak?|Parasitisme|Mutualisme|Komensalisme
Simbiosis ikan badut dan anemon?|Mutualisme|Parasitisme|Predasi
Simbiosis kerbau dan burung jalak?|Mutualisme|Parasitisme|Kompetisi
Simbiosis benalu dan pohon?|Parasitisme|Mutualisme|Komensalisme
Simbiosis ikan remora dan hiu?|Komensalisme|Parasitisme|Predasi
Dua hewan berebut makanan disebut?|Kompetisi|Mutualisme|Netralisme
Jika ular di sawah habis, tikus akan?|Bertambah|Habis|Tetap sama
Contoh ekosistem buatan?|Sawah|Laut|Hutan
Contoh ekosistem alami?|Hutan|Akuarium|Sawah
Contoh ekosistem air tawar?|Danau|Laut|Gurun
Contoh ekosistem darat?|Padang rumput|Sungai|Laut
Hutan di pantai berlumpur?|Hutan bakau|Hutan jati|Hutan pinus
Fungsi hutan bakau di pantai?|Mencegah abrasi|Menambah garam|Membuat ombak
Menanam kembali hutan gundul?|Reboisasi|Erosi|Abrasi
Hutan gundul dapat menyebabkan?|Banjir|Gerhana|Pelangi
Pengikisan tanah oleh air?|Erosi|Reboisasi|Kondensasi
Pengikisan pantai oleh ombak?|Abrasi|Reboisasi|Evaporasi
Gas penyebab pemanasan global?|Karbon dioksida|Helium|Argon
Asap kendaraan mencemari?|Udara|Batu|Cahaya
Deterjen dan limbah mencemari?|Air|Cahaya|Bulan
Sampah yang mudah terurai?|Daun kering|Plastik|Kaca
Sampah yang sulit terurai?|Plastik|Kulit pisang|Daun
Sampah daun bisa dibuat menjadi?|Kompos|Plastik|Kaca
Mengolah sampah menjadi barang baru?|Daur ulang|Menimbun|Membakar
Arti "reduce" pada 3R?|Mengurangi|Memakai ulang|Mendaur ulang
Arti "reuse" pada 3R?|Memakai ulang|Mengurangi|Membakar
Lapisan pelindung bumi dari sinar UV?|Ozon|Awan|Kabut
Perubahan air menjadi uap?|Penguapan|Pembekuan|Pengembunan
Uap air berubah menjadi awan?|Pengembunan|Penguapan|Pencairan
Tempat melindungi hewan dan habitatnya?|Suaka margasatwa|Pasar hewan|Pabrik
Pelestarian di habitat aslinya?|In situ|Ex situ|Reboisasi
Kebun binatang termasuk pelestarian?|Ex situ|In situ|Alami
Hewan langka tidak boleh?|Diburu|Dilindungi|Dilestarikan`,
  waris: `
Bapak genetika?|Gregor Mendel|Robert Hooke|Carolus Linnaeus
Tanaman yang diteliti Mendel?|Kacang ercis|Padi|Mawar
Pembawa sifat keturunan?|Gen|Enzim|Hormon
Ilmu tentang pewarisan sifat?|Genetika|Ekologi|Botani
Gen terletak pada?|Kromosom|Vakuola|Ribosom
Sifat yang mengalahkan sifat lain?|Dominan|Resesif|Intermediat
Sifat yang tertutup sifat lain?|Resesif|Dominan|Parental
Sifat yang tampak dari luar?|Fenotipe|Genotipe|Gamet
Susunan gen suatu makhluk?|Genotipe|Fenotipe|Zigot
Lambang keturunan pertama?|F1|P|G
Lambang induk pada persilangan?|P|F1|F2
AA × aa menghasilkan keturunan?|Aa semua|AA semua|aa semua
Genotipe Aa disebut?|Heterozigot|Homozigot|Gamet
Genotipe AA disebut?|Homozigot|Heterozigot|Resesif
Kromosom seks perempuan?|XX|XY|YY
Kromosom seks laki-laki?|XY|XX|YY
Jumlah kromosom sel tubuh manusia?|46|23|92
Jumlah kromosom sel sperma manusia?|23|46|48
Penentu jenis kelamin anak berasal dari?|Sperma ayah|Makanan ibu|Golongan darah
Contoh sifat yang diturunkan?|Warna mata|Luka di kaki|Potongan rambut
Contoh sifat yang tidak diturunkan?|Bekas luka|Warna kulit|Bentuk hidung
Penyakit menurun, darah sulit membeku?|Hemofilia|Influenza|Malaria
Tidak bisa membedakan warna tertentu?|Buta warna|Katarak|Rabun jauh
Kulit dan rambut tanpa pigmen?|Albino|Anemia|Panu
Perubahan pada gen disebut?|Mutasi|Nutrisi|Rotasi
Kembar identik berasal dari?|Satu zigot|Dua zigot|Empat zigot
Sel kelamin jantan?|Sperma|Ovum|Zigot
Sel kelamin betina?|Ovum|Sperma|Zigot
Bertemunya sperma dan ovum?|Pembuahan|Penyerbukan|Persalinan
Hasil pembuahan sperma dan ovum?|Zigot|Gamet|Plasenta
Penghasil sperma?|Testis|Ovarium|Rahim
Penghasil sel telur?|Ovarium|Testis|Ginjal
Tempat janin tumbuh?|Rahim|Lambung|Ovarium
Penyalur makanan dari ibu ke janin?|Plasenta|Lambung|Paru-paru
Lama kehamilan manusia sekitar?|9 bulan|3 bulan|15 bulan
Hormon kelamin laki-laki?|Testosteron|Insulin|Estrogen
Hormon kelamin perempuan?|Estrogen|Testosteron|Insulin
Masa peralihan anak ke dewasa?|Pubertas|Balita|Lansia
Tanda pubertas pada laki-laki?|Suara membesar|Tumbuh gigi susu|Menstruasi
Peluruhan dinding rahim tiap bulan?|Menstruasi|Pubertas|Pembuahan
Hewan yang berkembang biak dengan bertelur?|Ovipar|Vivipar|Herbivora
Hewan yang melahirkan?|Vivipar|Ovipar|Karnivora
Hewan yang bertelur?|Bebek|Kambing|Kelinci
Contoh hewan yang melahirkan?|Kambing|Bebek|Cicak
Contoh hewan ovovivipar?|Ikan guppy|Ayam|Kucing
Ayam mengerami telur supaya?|Tetap hangat|Berubah warna|Lebih berat
Hydra berkembang biak dengan?|Tunas|Biji|Spora
Bakteri berkembang biak dengan?|Membelah diri|Bertelur|Melahirkan
Amoeba berkembang biak dengan?|Membelah diri|Bertunas|Bertelur
Cacing planaria berkembang biak dengan?|Fragmentasi|Spora|Biji
Kawin dengan sel kelamin disebut?|Generatif|Vegetatif|Regeneratif
Perkembangbiakan tanpa kawin?|Vegetatif|Generatif|Pembuahan
Contoh perkembangbiakan vegetatif buatan?|Stek|Biji|Pembuahan
Domba kloning pertama di dunia?|Dolly|Molly|Bella
Tokoh teori evolusi?|Charles Darwin|Gregor Mendel|Isaac Newton
Sisa makhluk purba di batuan?|Fosil|Kompos|Pupuk
Perubahan makhluk hidup dalam waktu lama?|Evolusi|Respirasi|Adaptasi sesaat
Burung finch Darwin berbeda pada?|Bentuk paruh|Jumlah kaki|Jumlah mata
Penyesuaian diri dengan lingkungan?|Adaptasi|Mutasi|Reproduksi
Hewan purba yang sudah punah?|Dinosaurus|Komodo|Gajah`
};
Object.keys(SOAL_IMUN).forEach(k => SOAL_IMUN[k] = SOAL_IMUN[k].trim().split('\n').map(b => b.trim().split('|')));
