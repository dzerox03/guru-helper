/* Soal game Lari Sel per materi (biologi SMA/MA).
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah. Jawaban pendek supaya terbaca sambil bermain.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_LARI (index.html) dan di sw.js. */
const SOAL_MATERI = [
  { id: 'hayati', nama: 'Keanekaragaman hayati', ikon: '🌏', soal: `
Keanekaragaman tingkat ini tampak pada warna mawar yang berbeda-beda|Gen|Spesies|Ekosistem
Keanekaragaman tingkat ini tampak pada kelapa, aren, dan pinang|Spesies|Gen|Ekosistem
Keanekaragaman tingkat ini tampak pada hutan hujan, sabana, dan terumbu karang|Ekosistem|Gen|Spesies
Perbedaan sifat antarindividu dalam satu spesies|Variasi|Evolusi|Suksesi
Sebutan spesies yang hanya ditemukan di satu wilayah tertentu|Endemik|Kosmopolit|Invasif
Kadal raksasa yang hanya hidup liar di Nusa Tenggara Timur|Komodo|Biawak|Buaya muara
Kera besar berbulu kemerahan dari Kalimantan dan Sumatra|Orangutan|Bekantan|Beruang madu
Monyet berhidung panjang khas Kalimantan|Bekantan|Orangutan|Lutung
Kerbau kerdil khas Sulawesi|Anoa|Banteng|Babirusa
Burung khas Sulawesi yang menimbun telurnya di pasir hangat|Maleo|Kasuari|Rangkong
Hewan khas Sulawesi, taring jantannya tumbuh menembus moncong|Babirusa|Anoa|Tapir
Burung dari Papua yang dijuluki burung surga|Cendrawasih|Maleo|Jalak
Burung besar Papua yang tidak bisa terbang|Kasuari|Cendrawasih|Merak
Burung putih yang terancam punah, yaitu ... Bali|Jalak|Elang|Kakatua
Bunga raksasa berbau busuk dari Sumatra dan Kalimantan|Rafflesia|Anggrek|Teratai
Buah khas Papua yang rasanya mirip rambutan dan lengkeng|Matoa|Salak|Manggis
Kayu khas Kalimantan yang dijuluki kayu besi|Ulin|Jati|Sengon
Garis yang memisahkan fauna Asiatis dan fauna peralihan|Wallace|Weber|Lydekker
Garis yang memisahkan fauna peralihan dan fauna Australis|Weber|Wallace|Khatulistiwa
Tipe fauna di Sumatra, Jawa, dan Kalimantan|Asiatis|Australis|Peralihan
Tipe fauna di Papua dan Kepulauan Aru|Australis|Asiatis|Peralihan
Tipe fauna di Sulawesi dan Nusa Tenggara|Peralihan|Asiatis|Australis
Pelestarian makhluk hidup di habitat aslinya|In situ|Ex situ|Reboisasi
Pelestarian makhluk hidup di luar habitat aslinya|Eksitu|In situ|Reboisasi
Upaya melindungi dan melestarikan sumber daya alam|Konservasi|Eksploitasi|Fragmentasi
Kawasan suaka alam untuk melindungi tumbuhan dan hewan khas disebut ... alam|Cagar|Kebun|Taman
Kawasan khusus pelindung satwa tertentu disebut ... margasatwa|Suaka|Cagar|Kebun
Tempat pelestarian eksitu untuk berbagai tumbuhan disebut ... raya|Kebun|Suaka|Cagar
Keadaan spesies yang seluruh anggotanya sudah tidak ada|Punah|Langka|Endemik
Sebutan spesies yang jumlahnya tinggal sedikit|Langka|Punah|Melimpah
Penggundulan hutan yang mengancam keanekaragaman hayati|Deforestasi|Reboisasi|Konservasi
Penangkapan satwa liar, salah satu penyebab kepunahan|Perburuan|Penangkaran|Reboisasi
Terpecahnya habitat menjadi bagian kecil yang terpisah|Fragmentasi|Reboisasi|Suksesi
Sebutan spesies asing yang menyebar dan mendesak spesies asli|Invasif|Endemik|Langka
Hutan di pantai berlumpur yang dipengaruhi pasang surut air laut|Mangrove|Sabana|Gambut
Padang rumput yang diselingi pepohonan|Sabana|Tundra|Mangrove
Lahan basah kaya bahan organik yang banyak terdapat di Kalimantan Tengah|Gambut|Sabana|Gurun
Bahan pembawa sifat keturunan yang perlu dilestarikan disebut ... nutfah|Plasma|Sito|Kloro
Ilmu tentang pengelompokan dan penamaan makhluk hidup|Taksonomi|Ekologi|Fisiologi
Sistem penamaan ilmiah dengan dua kata disebut ... nomenklatur|Binomial|Trinomial|Numerik
Harimau dan kucing: keanekaragaman tingkat?|Spesies|Gen|Ekosistem
Kucing persia dan kucing anggora: keanekaragaman tingkat?|Gen|Spesies|Ekosistem
Contoh keanekaragaman tingkat gen?|Beragam varietas mangga|Hutan dan sawah|Ayam dan bebek
Badak bercula satu dilindungi di Taman Nasional?|Ujung Kulon|Komodo|Way Kambas
Way Kambas terkenal sebagai pusat pelatihan?|Gajah|Badak Jawa|Komodo
Taman Nasional di Kalimantan Tengah tempat orangutan?|Tanjung Puting|Baluran|Bunaken
Taman laut terkenal di Sulawesi Utara?|Bunaken|Baluran|Kerinci
Contoh pelestarian in situ?|Taman nasional|Kebun binatang|Kebun raya
Contoh pelestarian ex situ?|Kebun binatang|Cagar alam|Taman nasional
Contoh fauna Asiatis?|Gajah|Kanguru pohon|Kasuari
Contoh fauna Australis di Indonesia?|Kanguru pohon|Harimau|Orangutan
Contoh fauna peralihan?|Anoa|Gajah|Badak
Garis Wallace berada di antara pulau?|Kalimantan dan Sulawesi|Sumatra dan Jawa|Papua dan Maluku
Tingkat klasifikasi tertinggi di bawah ini?|Kingdom|Famili|Spesies
Tingkat takson tepat di atas spesies?|Genus|Famili|Ordo
Penulisan nama ilmiah padi yang benar?|Oryza sativa|oryza Sativa|Oryza Sativa
Kata kedua pada nama ilmiah menunjukkan?|Penunjuk spesies|Famili|Genus
Bapak taksonomi?|Carolus Linnaeus|Charles Darwin|Gregor Mendel
Pencetus sistem lima kingdom?|Whittaker|Linnaeus|Aristoteles
Alat bantu mengenali makhluk hidup lewat pilihan ciri?|Kunci determinasi|Kariotipe|Piramida ekologi
Bioma yang tanahnya selalu membeku?|Tundra|Taiga|Gurun
Bioma dengan curah hujan sangat rendah?|Gurun|Hutan hujan tropis|Taiga
Bioma yang didominasi tumbuhan konifer?|Taiga|Sabana|Tundra
Mamalia air tawar khas Sungai Mahakam?|Pesut|Anoa|Komodo
Burung lambang masyarakat Dayak?|Enggang|Maleo|Kasuari
Penyebab utama hilangnya habitat orangutan?|Alih fungsi hutan|Hujan deras|Penyerbukan
Lembaga dunia penerbit Daftar Merah spesies terancam?|IUCN|WHO|FAO
Penanaman kembali hutan gundul disebut?|Reboisasi|Deforestasi|Abrasi
Contoh manfaat hayati sebagai bahan obat?|Kunyit|Kayu jati|Kapas
Contoh tumbuhan penghasil sandang?|Kapas|Sagu|Kunyit
Menanam satu jenis tanaman saja di lahan luas?|Monokultur|Tumpang sari|Rotasi tanaman
Ikan purba yang ditemukan di perairan Sulawesi Utara?|Coelacanth|Arwana|Lele
Hewan bercula satu yang dilindungi di Ujung Kulon|Badak|Tapir|Banteng
Mamalia Sumatra berwarna hitam putih dengan moncong seperti belalai pendek|Tapir|Harimau|Gajah
Mamalia darat terbesar yang hidup di Sumatra|Gajah|Rusa|Harimau
Kucing besar loreng yang tersisa di Sumatra|Harimau|Banteng|Tapir
Mamalia pemakan madu yang menjadi maskot Balikpapan|Beruang|Harimau|Rusa
Sapi liar yang hidup di Baluran|Banteng|Tapir|Gajah
Hewan bertanduk cabang dari Pulau Bawean|Rusa|Badak|Tapir
Taman nasional di Banten, habitat badak bercula satu|Ujung Kulon|Lorentz|Sebangau
Taman nasional di Jawa Timur yang terkenal dengan padang rumputnya|Baluran|Bunaken|Ujung Kulon
Taman nasional di Aceh dan Sumatra Utara|Leuser|Ujung Kulon|Way Kambas
Taman nasional terluas di Papua|Lorentz|Way Kambas|Ujung Kulon
Taman nasional rawa gambut di Kalimantan Tengah|Sebangau|Way Kambas|Wakatobi
Taman nasional laut di Sulawesi Tenggara|Wakatobi|Lorentz|Way Kambas
Taman nasional di Lampung, pusat pelatihan gajah|Way Kambas|Ujung Kulon|Leuser
Primata kecil bermata besar dari Sulawesi|Tarsius|Owa|Lutung
Kera tanpa ekor dari Jawa yang bersuara nyaring|Owa|Siamang|Tarsius
Monyet berbulu hitam pemakan daun|Lutung|Siamang|Tarsius
Kera hitam berkantong suara besar dari Sumatra|Siamang|Lutung|Owa
Hewan berkantong pemanjat pohon di Papua dan Sulawesi|Kuskus|Kancil|Walabi
Hewan berkantong pelompat yang jenis pohonnya hidup di Papua|Kanguru|Kancil|Walabi
Hewan berkantong mirip kanguru berukuran kecil di Papua|Walabi|Kanguru|Kuskus
Hewan berkuku genap kecil yang terkenal dalam dongeng|Kancil|Walabi|Kanguru
Lumba-lumba air tawar di Sungai Mahakam|Pesut|Penyu|Paus
Mamalia laut pemakan lamun|Dugong|Pesut|Paus
Reptil laut bercangkang yang bertelur di pantai|Penyu|Paus|Pesut
Burung berparuh besar bercula yang menjadi lambang Kalimantan|Enggang|Nuri|Merak
Burung pemangsa dari Jawa yang disamakan dengan garuda|Elang|Enggang|Nuri
Burung berjambul dari Indonesia timur|Kakatua|Enggang|Elang
Burung berwarna cerah dari Maluku dan Papua|Nuri|Merak|Kakatua
Burung dengan bulu ekor berbentuk kipas|Merak|Enggang|Nuri
Ikan air tawar mahal dari Kalimantan yang bersisik mengilap|Arowana|Mujair|Gurami
Ikan air tawar pendatang dari Afrika yang menyebar di Indonesia|Mujair|Arowana|Lele
Kucing besar bertotol di Pulau Jawa disebut ... tutul|Macan|Kucing|Musang
Mamalia bersisik pemakan semut|Trenggiling|Landak|Kancil
Mamalia berduri panjang|Landak|Kancil|Trenggiling
Mamalia malam penghasil kopi luwak|Musang|Trenggiling|Landak
Nama jenis bunga bangkai raksasa Amorphophallus ...|Titanum|arnoldii|sativa
Tanaman umbi yang sekerabat dengan bunga bangkai|Suweg|Wortel|Ubi jalar
Tanaman umbi bernama ilmiah Manihot esculenta|Singkong|Ubi jalar|Suweg
Pohon berkayu harum dari Nusa Tenggara Timur|Cendana|Ramin|Eboni
Pohon hutan Kalimantan penghasil kayu lapis dari suku Dipterocarpaceae|Meranti|Eboni|Jati
Pohon rawa gambut Kalimantan yang kayunya bernilai tinggi|Ramin|Meranti|Cendana
Kayu berdamar harum yang terbentuk karena infeksi jamur|Gaharu|Meranti|Eboni
Kayu bernilai tinggi yang banyak ditanam di Jawa|Jati|Gaharu|Eboni
Kayu hitam khas Sulawesi|Eboni|Ramin|Cendana
Tumbuhan memanjat bahan mebel dari hutan Kalimantan|Rotan|Bakau|Sagu
Tumbuhan penghasil tepung pokok di Papua dan Maluku|Sagu|Nipah|Bakau
Pohon pantai dengan akar tunjang|Bakau|Aren|Sagu
Palem yang tumbuh di hutan bakau|Nipah|Bakau|Rotan
Palem penghasil gula merah dan kolang-kaling|Aren|Bakau|Rotan
Tanaman pangan utama Indonesia bernama ilmiah Oryza sativa|Padi|Singkong|Kecapi
Tanaman pangan bernama ilmiah Zea mays|Jagung|Salak|Mangga
Buah berduri bernama ilmiah Durio zibethinus|Durian|Kecapi|Mangga
Buah bersisik bernama ilmiah Salacca zalacca|Salak|Durian|Singkong
Buah bernama ilmiah Mangifera indica|Mangga|Kecapi|Salak
Buah bernama ilmiah Sandoricum koetjape|Kecapi|Singkong|Durian
Rimpang kuning bernama ilmiah Curcuma domestica|Kunyit|Jahe|Lengkuas
Rimpang penghangat bernama ilmiah Zingiber officinale|Jahe|Kencur|Lengkuas
Rimpang bahan beras yang dijadikan minuman bersama beras|Kencur|Jahe|Lengkuas
Tumbuhan penghasil serat bahan pakaian|Kapas|Tembakau|Rami
Tumbuhan yang serat batangnya dijadikan tekstil|Rami|Tembakau|Kapas
Rempah asli Kepulauan Banda|Pala|Cengkeh|Lada
Rempah kuncup bunga asli Maluku|Cengkeh|Lada|Pala
Tumbuhan hias yang jenis hitamnya khas Kalimantan Timur|Anggrek|Edelweis|Melati
Bunga putih harum yang menjadi puspa bangsa|Melati|Edelweis|Anggrek
Bunga abadi yang tumbuh di gunung|Edelweis|Melati|Anggrek
Taman nasional terluas di Sumatra bernama ... Seblat|Kerinci|Merapi|Rinjani
Taman nasional Tanjung ... di Kotawaringin, pusat pelestarian orangutan|Puting|Priok|Perak
Taman nasional ... Mentarang di Kalimantan Utara|Kayan|Kutai|Betung
Kota tempat kebun raya tertua di Indonesia|Bogor|Cibodas|Bedugul
Kebun raya di kaki Gunung Gede|Cibodas|Bedugul|Purwodadi
Kebun raya yang berada di Bali|Bedugul|Bogor|Cibodas
Seluruh tumbuhan di suatu wilayah|Flora|Mikroba|Fauna
Seluruh hewan di suatu wilayah|Fauna|Mikroba|Flora
Tempat hidup alami makhluk hidup|Habitat|Bioma|Populasi
Ekosistem darat luas dengan iklim dan vegetasi khas|Bioma|Habitat|Populasi
Peran dan cara hidup suatu spesies di lingkungannya disebut ... ekologi|Relung|Suksesi|Piramida
Bioma dingin yang ditumbuhi lumut di dekat kutub|Tundra|Gurun|Stepa
Bioma hutan konifer|Taiga|Gurun|Stepa
Bioma kering dengan curah hujan sangat rendah|Gurun|Tundra|Stepa
Padang rumput luas tanpa pohon|Stepa|Tundra|Taiga
Tumbuhan berbunga yang hidup di dasar laut dangkal|Lamun|Teratai|Kangkung
Ekosistem laut dangkal yang dibangun hewan Cnidaria disebut terumbu ...|Karang|Pasir|Bakau
Ekosistem muara tempat bertemunya air tawar dan air laut|Estuari|Rawa|Danau
Ekosistem air tawar yang mengalir|Sungai|Estuari|Rawa
Ekosistem air tawar yang tergenang luas|Danau|Estuari|Sungai
Lahan yang tergenang air secara alami|Rawa|Estuari|Danau
Sebutan ekosistem perairan|Akuatik|Terestrial|Arboreal
Sebutan ekosistem daratan|Terestrial|Arboreal|Akuatik
Zona laut paling dalam yang gelap|Abisal|Litoral|Neritik
Zona pantai yang dipengaruhi pasang surut|Litoral|Neritik|Abisal
Zona laut dangkal yang masih ditembus cahaya|Neritik|Abisal|Litoral
Tingkat takson di atas spesies|Genus|Kelas|Famili
Tingkat takson di atas genus|Famili|Filum|Ordo
Tingkat takson di atas famili|Ordo|Famili|Kelas
Tingkat takson di antara filum dan ordo|Kelas|Kingdom|Filum
Tingkat takson hewan di bawah kingdom|Filum|Famili|Genus
Tingkat takson yang membawahi filum|Kingdom|Kelas|Famili
Tingkat takson tertinggi menurut Woese|Domain|Kingdom|Ordo
Tingkat takson tumbuhan yang setara dengan filum|Divisi|Ordo|Genus
Ilmuwan pencetus sistem tiga domain|Woese|Whittaker|Aristoteles
Ilmuwan pencetus sistem lima kingdom|Whittaker|Woese|Haeckel
Ilmuwan Swedia yang disebut Bapak Taksonomi|Linnaeus|Woese|Whittaker
Filsuf Yunani perintis pengelompokan hewan dan tumbuhan|Aristoteles|Whittaker|Haeckel
Ilmuwan yang mengusulkan kingdom Protista|Haeckel|Woese|Aristoteles
Bahasa yang digunakan dalam nama ilmiah|Latin|Arab|Inggris
Cara mencetak nama ilmiah agar berbeda dari tulisan lain|Miring|Kapital semua|Tebal
Jenis huruf pertama pada nama genus|Kapital|Kecil|Romawi
Setiap tingkatan dalam klasifikasi|Takson|Kladogram|Varietas
Diagram bercabang yang menunjukkan kekerabatan|Kladogram|Varietas|Takson
Tingkat takson di bawah spesies untuk tumbuhan|Varietas|Kladogram|Kultivar
Varietas tanaman hasil budidaya|Kultivar|Takson|Kladogram
Pengelompokan makhluk hidup berdasarkan persamaan ciri|Klasifikasi|Reproduksi|Adaptasi
Kunci berisi pasangan pernyataan untuk mengenali makhluk hidup disebut kunci ...|Determinasi|Jawaban|Inggris
Klasifikasi berdasarkan persamaan ciri yang tampak|Fenetik|Artifisial|Filogenetik
Klasifikasi berdasarkan sejarah evolusi|Filogenetik|Artifisial|Fenetik
Pencemaran yang mengancam kehidupan|Polusi|Monokultur|Reboisasi
Penangkapan ikan secara berlebihan|Overfishing|Penangkaran|Monokultur
Penanaman kembali hutan yang gundul|Reboisasi|Overfishing|Polusi
Pembiakan satwa dalam pemeliharaan manusia|Penangkaran|Reboisasi|Overfishing
Penanaman satu jenis tanaman saja di lahan luas|Monokultur|Polusi|Reboisasi
Cara menambah variasi tanaman melalui perkawinan antarvarietas|Persilangan|Pengasapan|Kriogenik
Penyimpanan benih atau sperma pada suhu sangat rendah|Kriogenik|Persilangan|Pengasapan
Lembaga penyusun Daftar Merah spesies terancam|IUCN|CITES|Ramsar
Perjanjian internasional tentang perdagangan satwa dan tumbuhan liar|CITES|IUCN|WWF
Konvensi internasional tentang lahan basah|Ramsar|IUCN|WWF
Organisasi pelestarian alam berlambang panda|WWF|IUCN|Ramsar
Sebutan negara dengan keanekaragaman hayati sangat tinggi|Megadiverse|Hotspot|Monokultur
Wilayah kaya spesies khas yang sangat terancam|Hotspot|Megadiverse|Monokultur
Pencurian sumber daya hayati suatu negara|Biopirasi|Reboisasi|Ekowisata
Kegiatan wisata yang mendukung pelestarian alam|Ekowisata|Reboisasi|Biopirasi
Manfaat padi, sagu, dan jagung bagi manusia|Pangan|Sandang|Papan
Manfaat kapas dan ulat sutra bagi manusia|Sandang|Pangan|Papan
Manfaat kayu jati dan meranti untuk rumah|Papan|Obat|Sandang
Manfaat kunyit dan kina bagi kesehatan|Obat|Papan|Sandang
Pohon yang kulitnya menjadi obat malaria|Kina|Jati|Karet
Nilai keindahan dari keanekaragaman hayati|Estetika|Medis|Ekonomi
Peran komodo atau badak sebagai lambang daerah|Maskot|Predator|Hama
Paparan benua yang pernah menyatukan Sumatra, Jawa, dan Kalimantan|Sunda|Sahul|Malesiana
Paparan benua yang pernah menyatukan Papua dan Australia|Sahul|Malesiana|Sunda
Wilayah persebaran flora yang mencakup Indonesia|Malesiana|Sunda|Sahul
Sebutan tumbuhan yang menempel pada pohon lain tanpa merugikan|Epifit|Parasit|Liana
Tumbuhan berkayu yang memanjat pohon di hutan hujan|Liana|Parasit|Epifit
Tudung hutan yang dibentuk tajuk pohon|Kanopi|Lantai hutan|Rizosfer
Gulma air yang menutupi danau disebut ... gondok|Enceng|Kacang|Rumput
Siput pendatang hama padi disebut ... mas|Keong|Ikan|Udang
Ikan pendatang bersisik keras yang memakan lumut di sungai|Sapu-sapu|Mujair|Arowana
Sebutan hewan berkantong seperti di Papua|Marsupial|Primata|Reptil
Kelompok monyet, kera, dan manusia|Primata|Marsupial|Reptil
Kumpulan tumbuhan yang dikeringkan dan diawetkan|Herbarium|Insektarium|Akuarium
Tempat koleksi serangga|Insektarium|Akuarium|Herbarium
Tempat pemeliharaan ikan hias|Akuarium|Insektarium|Herbarium
Contoh makhluk hidup yang diawetkan untuk penelitian|Spesimen|Prototipe|Fosil
Tingkat kekhasan spesies di suatu wilayah|Endemisitas|Dominansi|Kemerataan
Perbandingan jumlah individu setiap spesies di suatu komunitas|Kemerataan|Endemisitas|Dominansi
Banyaknya jenis spesies di suatu wilayah disebut ... spesies|Kekayaan|Dominansi|Kepadatan
Metode pencuplikan tumbuhan memakai petak|Kuadrat|Capture-recapture|Transek
Metode pengamatan spesies di sepanjang garis|Transek|Capture-recapture|Kuadrat
Palem berbiji untuk menyirih yang sekerabat dengan kelapa|Pinang|Aren|Sagu` },

  { id: 'sel', nama: 'Struktur sel & fungsi organel', ikon: '🔬', soal: `
Organel yang mengendalikan seluruh kegiatan sel dan menyimpan DNA|Nukleus|Lisosom|Badan Golgi
Anak inti, tempat pembentukan RNA ribosom|Nukleolus|Sentriol|Lisosom
Organel tanpa membran tempat sintesis protein|Ribosom|Lisosom|Peroksisom
Organel tempat respirasi aerob yang menghasilkan ATP|Mitokondria|Kloroplas|Vakuola
Lipatan membran dalam mitokondria|Krista|Grana|Stroma
Organel tempat fotosintesis|Kloroplas|Mitokondria|Leukoplas
Kantong pipih di dalam kloroplas yang mengandung klorofil|Tilakoid|Krista|Vesikel
Tumpukan tilakoid|Granum|Krista|Stroma
Cairan di dalam kloroplas|Stroma|Matriks|Sitosol
Organel penyimpan air dan zat sisa yang besar pada sel tumbuhan|Vakuola|Ribosom|Nukleolus
Membran yang menyelubungi vakuola|Tonoplas|Plasmalema|Membran inti
Organel berisi enzim pencerna intrasel|Lisosom|Ribosom|Sentriol
Pencernaan organel sel sendiri yang sudah rusak oleh lisosom|Autofagi|Pinositosis|Eksositosis
Organel yang mengandung enzim katalase untuk menguraikan H₂O₂|Peroksisom|Ribosom|Badan Golgi
Organel pada biji berminyak yang mengubah lemak menjadi gula|Glioksisom|Lisosom|Sentriol
Badan yang mengemas dan mengirim hasil sekresi sel|Golgi|Nissl|Barr
Kantong kecil pengangkut zat di dalam sel|Vesikel|Ribosom|Kromatin
Organel pembentuk benang spindel pada sel hewan|Sentriol|Lisosom|Nukleolus
Bagian sel di antara membran plasma dan inti|Sitoplasma|Nukleoplasma|Tonoplas
Cairan kental tempat organel tersuspensi|Sitosol|Nukleoplasma|Stroma
Protein penyusun mikrofilamen|Aktin|Tubulin|Kolagen
Protein penyusun mikrotubulus|Tubulin|Aktin|Keratin
Rambut getar pendek dan banyak di permukaan sel|Silia|Flagela|Mikrovili
Alat gerak sel berbentuk cambuk panjang|Flagela|Silia|Pseudopodia
Lapisan kaku di luar membran sel tumbuhan disebut ... sel|Dinding|Kutub|Badan
Polisakarida penyusun utama pelindung kaku sel tumbuhan|Selulosa|Kitin|Glikogen
Molekul yang membentuk dua lapisan pada membran sel|Fosfolipid|Selulosa|Asam nukleat
Lipid yang menjaga kestabilan membran sel hewan|Kolesterol|Selulosa|Kitin
Protein yang tertanam menembus membran disebut protein ...|Integral|Perifer|Globular
Perpindahan zat dari konsentrasi tinggi ke konsentrasi rendah|Difusi|Transpor aktif|Endositosis
Perpindahan air melalui membran semipermeabel|Osmosis|Transpor aktif|Eksositosis
Pemasukan zat ke dalam sel dengan pelekukan membran|Endositosis|Eksositosis|Osmosis
Pengeluaran zat dari sel melalui vesikel|Eksositosis|Endositosis|Osmosis
Proses sel menelan partikel padat|Fagositosis|Pinositosis|Eksositosis
Proses sel menelan tetes cairan|Pinositosis|Fagositosis|Eksositosis
Lepasnya membran sel tumbuhan dari dindingnya karena kehilangan air|Plasmolisis|Krenasi|Turgor
Mengerutnya sel hewan di larutan hipertonik|Krenasi|Plasmolisis|Lisis
Pecahnya sel hewan karena terlalu banyak air masuk|Lisis|Krenasi|Plasmolisis
Tipe sel yang tidak memiliki membran inti|Prokariotik|Eukariotik|Diploid
Tipe sel yang memiliki membran inti|Eukariotik|Prokariotik|Archaea
Saluran penghubung antarsel tumbuhan|Plasmodesma|Gap junction|Desmosom
Benang halus berisi DNA dan protein di dalam inti|Kromatin|Mikrotubulus|Krista
Plastida yang tidak berwarna|Leukoplas|Kromoplas|Kloroplas
Plastida berwarna kuning, jingga, atau merah|Kromoplas|Leukoplas|Kloroplas
Ilmuwan yang pertama memberi nama sel setelah mengamati gabus|Hooke|Leeuwenhoek|Schwann
Organel yang dimiliki sel hewan tetapi umumnya tidak pada sel tumbuhan tinggi?|Sentriol|Ribosom|Mitokondria
Organel yang dimiliki sel tumbuhan saja?|Kloroplas|Mitokondria|Ribosom
Retikulum endoplasma kasar tampak kasar karena ada?|Ribosom|Lisosom|Pori
Fungsi retikulum endoplasma halus?|Sintesis lipid|Sintesis protein|Fotosintesis
Fungsi retikulum endoplasma kasar?|Sintesis protein|Sintesis lipid|Respirasi
Sel otot kaya akan organel?|Mitokondria|Kloroplas|Vakuola besar
Model membran sel menurut Singer dan Nicolson?|Mosaik fluida|Sandwich|Gembok dan kunci
Bagian fosfolipid yang suka air?|Kepala|Ekor|Asam lemak
Bagian fosfolipid yang takut air?|Ekor|Kepala|Gugus fosfat
Transpor yang memerlukan ATP?|Transpor aktif|Difusi|Osmosis
Contoh transpor aktif?|Pompa natrium-kalium|Osmosis air|Difusi oksigen
Difusi dengan bantuan protein membran?|Difusi terfasilitasi|Eksositosis|Difusi sederhana
Sel tumbuhan di air murni akan?|Turgid|Krenasi|Plasmolisis
Sel darah merah di larutan garam pekat akan?|Mengerut|Pecah|Membelah
Larutan yang konsentrasinya sama dengan isi sel?|Isotonik|Hipotonik|Hipertonik
Larutan yang lebih pekat daripada isi sel?|Hipertonik|Hipotonik|Isotonik
Tokoh yang menyatakan sel berasal dari sel sebelumnya?|Rudolf Virchow|Robert Hooke|Robert Brown
Penemu inti sel?|Robert Brown|Robert Hooke|Louis Pasteur
Tokoh teori sel dari pengamatan tumbuhan?|Schleiden|Schwann|Virchow
Tokoh teori sel dari pengamatan hewan?|Schwann|Schleiden|Hooke
Organel yang memiliki DNA sendiri?|Mitokondria|Lisosom|Badan Golgi
Organel bermembran ganda?|Kloroplas|Ribosom|Lisosom
Organel yang tidak bermembran?|Ribosom|Lisosom|Vakuola
Penyusun dinding sel tumbuhan yang membuatnya berkayu?|Lignin|Kitin|Pektin
Sel yang tidak memiliki inti saat dewasa?|Eritrosit|Leukosit|Neuron
Polisakarida cadangan pada sel hewan?|Glikogen|Amilum|Selulosa
Lubang pada membran inti disebut?|Pori inti|Stomata|Lentisel
Cairan di dalam mitokondria disebut?|Matriks|Stroma|Sitosol
Enzim di lisosom bekerja baik pada suasana?|Asam|Basa kuat|Garam pekat
Satuan struktural dan fungsional terkecil makhluk hidup?|Sel|Jaringan|Organ
Mikroskop dengan perbesaran paling tinggi?|Mikroskop elektron|Mikroskop cahaya|Lup
Leukoplas penyimpan pati disebut?|Amiloplas|Kromoplas|Elaioplas
Ahli botani yang menyatakan tumbuhan tersusun atas sel|Schleiden|Virchow|Schwann
Ahli zoologi yang menyatakan hewan tersusun atas sel|Schwann|Leeuwenhoek|Purkinje
Ilmuwan yang menyatakan semua sel berasal dari sel sebelumnya|Virchow|Leeuwenhoek|Purkinje
Ilmuwan Belanda yang pertama melihat mikroorganisme hidup|Leeuwenhoek|Virchow|Dujardin
Ilmuwan yang memperkenalkan istilah protoplasma|Purkinje|Leeuwenhoek|Palade
Ilmuwan yang menyatakan isi sel berupa cairan hidup|Dujardin|Schwann|Purkinje
Penemu ribosom|Palade|Virchow|Schwann
Robert ..., penemu inti sel|Brown|Koch|Hooke
Pencetus model mosaik fluida bersama Nicolson|Singer|Schwann|Watson
Pencetus model mosaik fluida bersama Singer|Nicolson|Schleiden|Crick
Christian de ..., penemu lisosom|Duve|Vries|Graaf
Bahan yang diamati Robert Hooke|Gabus|Darah|Bawang
Kata Latin asal istilah sel yang berarti kamar kecil|Cellula|Corpus|Nucleus
Seluruh isi hidup sel|Protoplasma|Tonoplas|Karioteka
Nama lain getah inti|Kariolimfa|Karioteka|Protoplasma
Nama lain membran inti|Karioteka|Protoplasma|Tonoplas
Model membran plasma disebut ... fluida|Mosaik|Kaca|Kristal
Sifat kepala fosfolipid yang suka air|Hidrofilik|Netral|Hidrofobik
Sifat ekor fosfolipid yang takut air|Hidrofobik|Hidrofilik|Netral
Protein yang menempel di permukaan membran|Perifer|Integral|Transmembran
Lapisan karbohidrat di permukaan luar sel hewan|Glikokaliks|Dinding sel|Kutikula
Protein membran yang menerima sinyal dari luar|Reseptor|Kanal|Akuaporin
Protein membran yang menjadi saluran ion|Kanal|Reseptor|Akuaporin
Protein saluran khusus air|Akuaporin|Reseptor|Kanal
Protein pengangkut natrium dan kalium disebut ... ion|Pompa|Pori|Gerbang
Transpor yang tidak memerlukan energi|Pasif|Kolektif|Aktif
Ion yang dikeluarkan sel oleh pompa ion|Natrium|Kalium|Klorida
Ion yang dimasukkan ke sel oleh pompa ion|Kalium|Klorida|Natrium
Larutan yang lebih encer daripada isi sel|Hipotonik|Hipertonik|Isotonik
Larutan yang kepekatannya sama dengan isi sel|Isotonik|Hipertonik|Hipotonik
Tekanan isi sel tumbuhan pada dindingnya|Turgor|Difusi|Osmosis
Keadaan sel tumbuhan yang kencang karena penuh air|Turgid|Layu|Plasmolisis
Pecahnya sel darah merah di larutan encer|Hemolisis|Nekrosis|Apoptosis
Penghancuran sel oleh lisosomnya sendiri|Autolisis|Apoptosis|Hemolisis
Kematian sel yang terprogram|Apoptosis|Hemolisis|Autolisis
Kematian sel karena cedera|Nekrosis|Hemolisis|Apoptosis
Perbedaan konsentrasi antara dua tempat|Gradien|Ekuilibrium|Saturasi
Sifat membran yang hanya dilewati zat tertentu disebut permeabel ...|Selektif|Total|Permanen
Vakuola yang terbentuk setelah sel menelan partikel|Fagosom|Proteasom|Mikrobodi
Vesikel yang terbentuk setelah sel memasukkan zat dari luar|Endosom|Mikrobodi|Desmosom
Kompleks protein penghancur protein rusak di sitoplasma|Proteasom|Fagosom|Endosom
Sambungan kuat antarsel hewan|Desmosom|Endosom|Fagosom
Nama lain kelompok peroksisom dan glioksisom|Mikrobodi|Proteasom|Fagosom
Protein pembentuk sambungan celah pada sel hewan|Koneksin|Keratin|Integrin
Lapisan perekat antarsel tumbuhan disebut ... tengah|Lamela|Kutikula|Dinding
Zat perekat pada lamela tengah|Pektin|Kitin|Lignin
Zat kayu yang memperkuat dinding sekunder|Lignin|Pektin|Suberin
Zat gabus pada dinding sel tumbuhan|Suberin|Lignin|Kitin
Penyusun dinding sel jamur|Kitin|Suberin|Pektin
Nama lain peptidoglikan|Murein|Kitin|Selulosa
Dinding sel tumbuhan yang terbentuk paling awal|Primer|Tersier|Sekunder
Dinding sel tumbuhan yang terbentuk setelah sel berhenti tumbuh|Sekunder|Tersier|Primer
Bagian dinding sel yang tidak menebal|Noktah|Kutikula|Lamela
Cairan di dalam inti sel|Karioplasma|Stroma|Sitosol
Lubang pada membran inti untuk keluar masuknya RNA|Pori|Kanal ion|Stomata
Protein yang membentuk kromatin bersama DNA|Histon|Keratin|Dinein
Protein motor yang bekerja dengan aktin|Miosin|Histon|Dinein
Protein motor pada silia dan flagela|Dinein|Histon|Kinesin
Protein motor yang berjalan di sepanjang mikrotubulus|Kinesin|Histon|Miosin
Protein filamen antara pada sel kulit|Keratin|Miosin|Dinein
Bentuk padat kromatin saat sel membelah|Kromosom|Ribosom|Nukleolus
Zat pembawa informasi genetik di dalam inti|DNA|Lipid|ATP
Jaringan membran di sitoplasma disebut ... endoplasma|Retikulum|Badan|Matriks
Retikulum endoplasma yang ditempeli ribosom disebut RE ...|Kasar|Padat|Halus
Retikulum endoplasma tempat sintesis lemak disebut RE ...|Halus|Kasar|Padat
Zat yang disintesis oleh RE halus|Lipid|Protein|Selulosa
Kantong pipih penyusun badan Golgi|Sisterna|Krista|Diktiosom
Nama badan Golgi pada sel tumbuhan|Diktiosom|Sisterna|Krista
Fungsi utama badan Golgi, yaitu pengeluaran zat berguna|Sekresi|Fotosintesis|Respirasi
Penambahan gula pada protein di badan Golgi|Glikosilasi|Metilasi|Fosforilasi
Cairan di bagian dalam mitokondria|Matriks|Stroma|Sitosol
Molekul energi yang dihasilkan mitokondria|ATP|DNA|Laktosa
Proses penghasil energi di dalam mitokondria|Respirasi|Fotosintesis|Sekresi
Pigmen hijau di dalam tilakoid|Klorofil|Karoten|Antosianin
Pigmen jingga di dalam kromoplas|Karoten|Antosianin|Klorofil
Pigmen kuning di dalam plastida|Xantofil|Klorofil|Antosianin
Pigmen ungu atau merah di dalam vakuola|Antosianin|Karoten|Xantofil
Kelompok organel tumbuhan yang meliputi kloroplas dan leukoplas|Plastida|Vakuola|Mikrobodi
Plastida penyimpan pati|Amiloplas|Proplastid|Proteoplas
Plastida penyimpan minyak|Elaioplas|Proplastid|Amiloplas
Plastida penyimpan protein|Proteoplas|Proplastid|Amiloplas
Plastida pada tumbuhan yang ditempatkan di tempat gelap|Etioplas|Proplastid|Proteoplas
Bentuk muda semua plastida|Proplastid|Elaioplas|Amiloplas
Vakuola pemompa air pada protista disebut vakuola ...|Kontraktil|Sentral|Makanan
Kelompok enzim pencerna di dalam lisosom|Hidrolase|Polimerase|Katalase
Enzim di peroksisom yang mengurai hidrogen peroksida|Katalase|Polimerase|Hidrolase
Suasana pH di dalam lisosom|Asam|Basa|Netral
Hidrogen ... adalah zat beracun yang diurai di badan mikro|Peroksida|Klorida|Sulfida
Daerah dekat inti tempat sepasang sentriol berada|Sentrosom|Lisosom|Ribosom
Benang penarik kromosom saat pembelahan|Spindel|Plasmodesma|Mikrofibril
Berkas halus selulosa di dinding sel|Mikrofibril|Spindel|Plasmodesma
Pembagian sitoplasma saat sel membelah|Sitokinesis|Mitosis|Interfase
Fase persiapan sebelum sel membelah|Interfase|Mitosis|Sitokinesis
Pembelahan yang menghasilkan dua sel identik|Mitosis|Sitokinesis|Interfase
Kumpulan sel sejenis dengan fungsi sama|Jaringan|Koloni|Organ
Sebutan makhluk hidup bersel satu|Uniseluler|Aseluler|Multiseluler
Organisme satu sel yang bentuknya berubah-ubah|Amoeba|Paramecium|Hydra
Contoh organisme prokariotik|Bakteri|Ragi|Amoeba
Sel manusia dewasa yang tidak memiliki inti|Eritrosit|Ovum|Sperma
Sel terpanjang di dalam tubuh manusia|Neuron|Sperma|Eritrosit
Sel terbesar di dalam tubuh manusia|Ovum|Neuron|Sperma
Sel manusia yang memiliki flagela|Sperma|Eritrosit|Ovum
Lensa mikroskop yang dekat dengan mata|Okuler|Cermin|Objektif
Lensa mikroskop yang dekat dengan preparat|Objektif|Diafragma|Kondensor
Bagian mikroskop yang memusatkan cahaya|Kondensor|Objektif|Cermin
Pengatur banyaknya cahaya pada mikroskop|Diafragma|Okuler|Revolver
Bagian mikroskop yang memantulkan cahaya|Cermin|Kondensor|Diafragma
Pemutar lensa objektif|Revolver|Okuler|Objektif
Tempat meletakkan preparat pada mikroskop|Meja|Kaki|Lengan
Sediaan yang diamati dengan mikroskop|Preparat|Reagen|Katalis
Pemutar kasar untuk menggerakkan tabung mikroskop|Makrometer|Kondensor|Mikrometer
Pemutar halus pada mikroskop|Mikrometer|Kondensor|Makrometer
Mikroskop dengan perbesaran sangat tinggi disebut mikroskop ...|Elektron|Stereo|Cahaya
Pewarna merah untuk sitoplasma|Eosin|Iodin|Metilen biru
Pewarna inti sel pipi disebut ... biru|Metilen|Lugol|Kristal
Pewarna merah untuk preparat tumbuhan|Safranin|Metilen biru|Biuret
Bahan tumbuhan berlapis yang epidermisnya sering diamati|Bawang|Rhoeo|Kentang
Tanaman berdaun ungu untuk percobaan plasmolisis|Rhoeo|Kentang|Bawang
Senyawa terbanyak di dalam sel|Air|Protein|Lemak
Unsur kerangka semua senyawa organik sel|Karbon|Besi|Kalium
Senyawa penyusun membran bersama lipid|Protein|Selulosa|Garam
Senyawa sumber energi utama sel|Karbohidrat|Vitamin|Air
Cadangan gula pada sel hewan|Glikogen|Lignin|Amilum
Cadangan gula pada sel tumbuhan|Amilum|Glikogen|Lignin
Protein pemercepat reaksi di dalam sel|Enzim|Lemak|Vitamin
Asam nukleat penyusun ribosom bersama protein|RNA|ATP|DNA
Rangkaian ribosom pada satu mRNA|Polisom|Lisosom|Kromosom
Ribosom tersusun atas dua ... besar dan kecil|Subunit|Lamela|Krista
Satuan ukuran ribosom yang disingkat S|Svedberg|Dalton|Angstrom
Kristal kalsium oksalat berbentuk jarum|Rafid|Drus|Sistolit
Bagian-bagian kecil di dalam sitoplasma dengan fungsi khusus|Organel|Organ|Sel
Selaput tipis yang membatasi isi sel dengan lingkungan|Membran|Sitosol|Dinding sel
Nama lain membran sel adalah membran ...|Plasma|Tilakoid|Inti
Mikroskop yang memakai zat berpendar disebut mikroskop ...|Fluoresens|Stereo|Elektron
Alat penjepit untuk mengambil irisan tipis jaringan|Pinset|Pipet|Silet
Alat tajam untuk mengiris bahan preparat|Silet|Pipet|Pinset
Alat untuk meneteskan cairan pada preparat|Pipet|Silet|Pinset
Kaca tempat meletakkan irisan jaringan|Gelas benda|Cawan petri|Kaca penutup
Kaca tipis di atas irisan jaringan|Kaca penutup|Cawan petri|Gelas benda
Cairan hasil penghancuran sel sebelum disentrifugasi|Homogenat|Serum|Buffer
Alat pemutar untuk memisahkan organel|Sentrifuge|Inkubator|Mikroskop
Teknik pemisahan organel berdasarkan massanya disebut ... sel|Fraksinasi|Destilasi|Fermentasi
Penumbuhan sel di luar tubuh disebut ... jaringan|Kultur|Biopsi|Fusi
Kemampuan satu sel tumbuhan menjadi tanaman lengkap|Totipotensi|Regenerasi|Mutasi
Sel yang dapat berkembang menjadi berbagai jenis sel disebut sel ...|Punca|Saraf|Darah
Sel pertama makhluk hidup hasil pembuahan|Zigot|Sperma|Ovum
Kumpulan organisme bersel satu yang hidup bersama|Koloni|Jaringan|Organ
Partikel penyebab penyakit yang bukan berupa sel|Virus|Bakteri|Protozoa
Gula sederhana bahan bakar utama sel|Glukosa|Selulosa|Kolesterol` },

  { id: 'animalia', nama: 'Kingdom Animalia', ikon: '🦋', soal: `
Filum hewan berpori, contohnya spons|Porifera|Cnidaria|Mollusca
Rangka kecil penyusun tubuh spons|Spikula|Kitin|Radula
Sel leher berflagela pada spons|Koanosit|Knidosit|Osteosit
Lubang besar tempat keluarnya air pada spons|Oskulum|Ostium|Anus
Filum ubur-ubur, hydra, dan anemon laut|Cnidaria|Porifera|Annelida
Kapsul penyengat pada tentakel ubur-ubur|Nematosis|Spikula|Klitelum
Bentuk tubuh Cnidaria yang menempel di dasar|Polip|Medusa|Planula
Bentuk tubuh Cnidaria yang berenang bebas seperti payung|Medusa|Polip|Skoleks
Cnidaria air tawar yang bertunas|Hydra|Aurelia|Euspongia
Cacing pipih air tawar yang mampu beregenerasi|Planaria|Ascaris|Lintah
Kelas cacing pita|Cestoda|Trematoda|Turbellaria
Kelas cacing isap|Trematoda|Cestoda|Polychaeta
Kepala cacing pita yang memiliki alat pengait|Skoleks|Proglotid|Klitelum
Ruas tubuh cacing pita|Proglotid|Skoleks|Segmen dada
Filum cacing gilik yang tubuhnya tidak beruas|Nematoda|Annelida|Platyhelminthes
Genus cacing gelang di usus manusia|Ascaris|Taenia|Fasciola
Filum cacing yang tubuhnya beruas-ruas seperti gelang|Annelida|Nematoda|Platyhelminthes
Annelida pengisap darah yang menghasilkan hirudin|Lintah|Cacing tanah|Cacing palolo
Penebalan pada tubuh cacing tanah untuk membentuk kokon|Klitelum|Skoleks|Mantel
Filum hewan bertubuh lunak|Mollusca|Annelida|Echinodermata
Kelas hewan yang berjalan dengan perut, contohnya siput|Gastropoda|Bivalvia|Cephalopoda
Kelas cumi-cumi dan gurita|Cephalopoda|Gastropoda|Bivalvia
Kelas kerang yang bercangkang dua|Bivalvia|Gastropoda|Cephalopoda
Lidah parut pada siput|Radula|Mandibula|Probosis
Lapisan tubuh Mollusca yang menghasilkan cangkang|Mantel|Radula|Klitelum
Filum hewan berkaki beruas, jumlah spesiesnya paling banyak|Arthropoda|Mollusca|Chordata
Zat penyusun rangka luar serangga dan udang|Kitin|Keratin|Kapur saja
Proses pergantian kulit pada Arthropoda|Ekdisis|Metagenesis|Regenerasi
Kelas hewan berkaki enam|Insecta|Arachnida|Crustacea
Kelas laba-laba dan kalajengking|Arachnida|Insecta|Myriapoda
Kelompok udang dan kepiting|Crustacea|Arachnida|Insecta
Tahap kepompong pada metamorfosis sempurna|Pupa|Larva|Nimfa
Sistem pembuluh air pada bintang laut disebut sistem ...|Ambulakral|Limfatik|Trakea
Echinodermata bertubuh lunak yang disebut mentimun laut|Teripang|Bulu babi|Lili laut
Filum hewan yang memiliki notokord|Chordata|Arthropoda|Echinodermata
Hewan air bersisik yang bernapas dengan insang|Pisces|Amphibia|Reptilia
Kelas katak dan salamander|Amphibia|Reptilia|Pisces
Kelas buaya, kura-kura, dan ular|Reptilia|Amphibia|Mammalia
Kelas hewan yang tubuhnya ditutupi bulu|Aves|Mammalia|Reptilia
Kelas hewan yang memiliki kelenjar susu|Mammalia|Aves|Amphibia
Rongga tubuh sejati pada hewan triploblastik|Selom|Spongosol|Mesoglea
Kelompok hewan bertulang belakang|Vertebrata|Avertebrata|Urochordata
Simetri tubuh ubur-ubur?|Radial|Bilateral|Asimetri
Simetri tubuh kupu-kupu?|Bilateral|Radial|Asimetri
Hewan yang memiliki tiga lapisan embrional?|Triploblastik|Diploblastik|Monoblastik
Contoh hewan diploblastik?|Ubur-ubur|Cacing tanah|Belalang
Cacing tanpa rongga tubuh (aselomata)?|Planaria|Cacing tanah|Ascaris
Alat ekskresi Planaria?|Sel api|Ginjal|Tubulus Malpighi
Alat ekskresi belalang?|Tubulus Malpighi|Nefridia|Sel api
Alat ekskresi cacing tanah?|Nefridia|Tubulus Malpighi|Ginjal
Inang perantara cacing hati?|Siput air|Nyamuk|Babi
Inang perantara Taenia saginata?|Sapi|Babi|Ikan
Inang perantara Taenia solium?|Babi|Sapi|Siput
Cacing penyebab kaki gajah?|Wuchereria bancrofti|Ascaris lumbricoides|Taenia solium
Cacing tambang masuk ke tubuh lewat?|Kulit kaki|Gigitan nyamuk|Hidung
Lapisan cangkang kerang yang mengilap seperti mutiara?|Nakreas|Periostrakum|Prismatik
Alat gerak bintang laut?|Kaki tabung|Kaki perut|Sirip
Hewan Echinodermata yang berduri panjang?|Bulu babi|Teripang|Cumi-cumi
Jumlah kaki laba-laba?|8|6|10
Kaki seribu termasuk kelompok?|Myriapoda|Insecta|Arachnida
Alat pernapasan serangga?|Trakea|Insang|Paru-paru buku
Alat pernapasan laba-laba?|Paru-paru buku|Insang|Kulit
Metamorfosis kupu-kupu tergolong?|Sempurna|Tidak sempurna|Tanpa metamorfosis
Metamorfosis belalang tergolong?|Tidak sempurna|Sempurna|Tanpa metamorfosis
Serangga muda yang mirip dewasanya disebut?|Nimfa|Pupa|Larva
Kelelawar termasuk kelas?|Mammalia|Aves|Reptilia
Paus bernapas dengan?|Paru-paru|Insang|Kulit
Jumlah ruang jantung ikan?|2|3|4
Jumlah ruang jantung katak?|3|2|4
Hewan berdarah panas (homoioterm)?|Burung|Ular|Katak
Hewan berdarah dingin (poikiloterm)?|Kadal|Ayam|Kucing
Hewan berkantung termasuk ordo?|Marsupialia|Carnivora|Primata
Hewan yang bertelur sekaligus menyusui?|Platipus|Kelelawar|Penguin
Ikan bertulang rawan?|Hiu|Lele|Mujair
Serat protein lentur pada spons mandi|Spongin|Kitin|Spikula
Pori kecil tempat masuknya air pada spons|Ostium|Gemula|Spongosol
Rongga tubuh spons|Spongosol|Ostium|Mesohil
Lapisan seperti gelatin pada spons|Mesohil|Spongosol|Ostium
Tunas internal spons air tawar yang tahan kekeringan|Gemula|Spongosol|Mesohil
Sel pengedar makanan pada spons|Amebosit|Koanosit|Knidosit
Sel penyengat pada ubur-ubur|Knidosit|Koanosit|Amebosit
Tipe saluran air spons yang paling sederhana|Askonoid|Sikonoid|Leukonoid
Tipe saluran air spons yang bercabang ke kantong berflagela|Sikonoid|Askonoid|Leukonoid
Tipe saluran air spons yang paling rumit|Leukonoid|Askonoid|Sikonoid
Kelas spons berangka kapur|Calcarea|Hexactinellida|Demospongiae
Genus spons yang dipakai untuk mandi|Euspongia|Aurelia|Acropora
Genus ubur-ubur bulan|Aurelia|Obelia|Physalia
Cnidaria berkoloni yang mengalami pergiliran polip dan medusa|Obelia|Aurelia|Acropora
Cnidaria berkoloni yang disebut kapal perang Portugis|Physalia|Euspongia|Aurelia
Genus karang bercabang seperti tanduk|Acropora|Obelia|Aurelia
Sebutan hewan yang memiliki dua jenis kelamin|Hermafrodit|Vivipar|Partenogenesis
Lengan penangkap mangsa di sekitar mulut anemon|Tentakel|Oskulum|Mesoglea
Lapisan agar di antara ektoderma dan endoderma ubur-ubur|Mesoglea|Oskulum|Tentakel
Kelas Cnidaria yang mencakup Obelia|Hydrozoa|Cubozoa|Scyphozoa
Kelas ubur-ubur sejati|Scyphozoa|Cubozoa|Hydrozoa
Kelas anemon laut dan karang|Anthozoa|Cubozoa|Hydrozoa
Kelas ubur-ubur kotak|Cubozoa|Scyphozoa|Anthozoa
Larva bersilia pada ubur-ubur|Planula|Nimfa|Efira
Medusa muda ubur-ubur|Efira|Planula|Nimfa
Simetri tubuh ubur-ubur dan bintang laut|Radial|Bilateral|Asimetri
Simetri tubuh kiri kanan yang sama|Bilateral|Asimetri|Radial
Lapisan tubuh terluar pada embrio hewan|Ektoderma|Mesoderma|Endoderma
Lapisan tubuh tengah pada embrio hewan|Mesoderma|Ektoderma|Endoderma
Lapisan tubuh terdalam pada embrio hewan|Endoderma|Mesoderma|Ektoderma
Hewan tanpa rongga tubuh, contohnya cacing pipih|Aselomata|Selomata|Pseudoselomata
Hewan yang memiliki rongga tubuh sejati|Selomata|Aselomata|Pseudoselomata
Kelas cacing pipih yang hidup bebas|Turbellaria|Hirudinea|Oligochaeta
Kelas cacing berambut banyak|Polychaeta|Hirudinea|Oligochaeta
Kelas cacing tanah|Oligochaeta|Turbellaria|Polychaeta
Kelas lintah dan pacet|Hirudinea|Turbellaria|Oligochaeta
Genus cacing hati|Fasciola|Nereis|Taenia
Genus cacing pita|Taenia|Fasciola|Nereis
Genus cacing tanah|Lumbricus|Nereis|Taenia
Genus cacing laut berambut di pantai|Nereis|Lumbricus|Taenia
Taenia yang ditularkan lewat daging sapi|Saginata|Solium|Echinococcus
Taenia yang ditularkan lewat daging babi|Solium|Echinococcus|Saginata
Cacing isap yang hidup di pembuluh darah manusia|Schistosoma|Clonorchis|Trichinella
Cacing hati yang ditularkan lewat ikan mentah|Clonorchis|Schistosoma|Trichinella
Cacing yang larvanya hidup di otot babi|Trichinella|Clonorchis|Schistosoma
Larva cacing hati yang menetas dari telur|Mirasidium|Sistiserkus|Serkaria
Larva cacing hati setelah masuk ke tubuh siput|Sporokista|Mirasidium|Sistiserkus
Larva cacing hati yang berkembang dari sporokista|Redia|Mirasidium|Sporokista
Larva cacing hati yang berekor|Serkaria|Sporokista|Mirasidium
Larva cacing pita berbentuk gelembung di otot|Sistiserkus|Redia|Sporokista
Siput inang perantara cacing hati|Limnaea|Achatina|Pila
Cacing kremi penyebab gatal di anus|Oksiur|Filaria|Cacing pita
Cacing penyebab penyakit kaki gajah|Filaria|Cacing pita|Oksiur
Cacing pengisap darah di usus bernama ilmiah Ancylostoma|Tambang|Kremi|Pita
Filariasis disebut juga penyakit ... gajah|Kaki|Tangan|Telinga
Cacing laut yang dimakan masyarakat Maluku|Palolo|Pacet|Cacing sutra
Annelida pengisap darah di hutan lembap|Pacet|Cacing sutra|Palolo
Zat antipembeku darah pada lintah|Hirudin|Insulin|Pepsin
Rambut kaku pada cacing tanah|Seta|Silia|Radula
Tubuh yang beruas-ruas serupa|Metamer|Aselomata|Radial
Pembuluh ekskresi serangga disebut pembuluh ...|Malpighi|Nefridium|Ginjal
Mollusca berlengan sepuluh yang menyemprotkan tinta|Cumi|Kiton|Bekicot
Mollusca berlengan delapan tanpa cangkang|Gurita|Kiton|Bekicot
Cephalopoda yang masih memiliki cangkang luar|Nautilus|Gurita|Bekicot
Mollusca dengan delapan keping cangkang|Kiton|Bekicot|Cumi
Siput darat bernama ilmiah Achatina fulica|Bekicot|Kiton|Nautilus
Mollusca bertubuh pipih yang memiliki cangkang dalam|Sotong|Siput|Gurita
Mollusca bercangkang dua yang dimakan|Kerang|Siput|Gurita
Mollusca bercangkang spiral|Siput|Kerang|Gurita
Kerang penghasil mutiara|Tiram|Cumi-cumi|Keong
Benda berharga yang terbentuk di dalam mantel kerang|Mutiara|Karang|Gading
Lapisan cangkang mengilap pada kerang|Nakre|Periostrakum|Kitin
Cairan hitam pertahanan cumi-cumi|Tinta|Lendir|Bisa
Massa ... adalah bagian tubuh Mollusca yang berisi organ dalam|Viseral|Kaki|Mantel
Corong penyemprot air pada cumi-cumi|Sifon|Tentakel|Radula
Pemutaran tubuh pada perkembangan siput|Torsi|Regenerasi|Ekdisis
Gabungan kepala dan dada pada udang disebut ...toraks|Sefalo|Metato|Abdomino
Bagian dada serangga tempat kaki menempel|Toraks|Kepala|Abdomen
Bagian perut serangga|Abdomen|Kepala|Toraks
Alat peraba di kepala serangga|Antena|Spirakel|Mandibula
Mata majemuk serangga disebut mata ...|Faset|Tunggal|Sipit
Mata tunggal serangga|Oselus|Antena|Mata faset
Lubang napas pada sisi tubuh belalang|Spirakel|Insang|Trakea
Saluran napas yang bercabang di tubuh serangga|Trakea|Insang|Spirakel
Kelompok kaki seribu dan lipan|Myriapoda|Arachnida|Crustacea
Kelas lipan|Chilopoda|Diplopoda|Insecta
Kelas kaki seribu|Diplopoda|Chilopoda|Insecta
Hewan berkaki banyak yang menggigit dengan racun|Lipan|Caplak|Laron
Arachnida kecil penyebab kudis|Tungau|Lipan|Caplak
Arachnida pengisap darah pada sapi dan anjing|Caplak|Tungau|Laron
Hewan berkaki delapan pembuat jaring|Laba-laba|Semut|Kecoak
Crustacea yang banyak dibudidayakan di tambak|Udang|Kepiting|Lobster
Crustacea bercapit yang berjalan menyamping|Kepiting|Lobster|Daphnia
Udang laut berukuran besar|Lobster|Teritip|Udang
Crustacea kecil yang disebut kutu air|Daphnia|Udang|Kepiting
Crustacea yang menempel di badan kapal|Teritip|Udang|Kepiting
Tahap ulat pada metamorfosis kupu-kupu|Larva|Imago|Pupa
Tahap dewasa pada serangga|Imago|Larva|Pupa
Tahap muda pada belalang|Nimfa|Kepompong|Pupa
Bentuk muda kupu-kupu|Ulat|Berudu|Belatung
Ordo kumbang|Coleoptera|Hymenoptera|Orthoptera
Ordo lalat dan nyamuk|Diptera|Hemiptera|Coleoptera
Ordo kupu-kupu dan ngengat|Lepidoptera|Orthoptera|Diptera
Ordo lebah dan semut|Hymenoptera|Orthoptera|Lepidoptera
Ordo belalang dan jangkrik|Orthoptera|Isoptera|Hymenoptera
Ordo capung|Odonata|Coleoptera|Hemiptera
Ordo walang sangit dan kepik|Hemiptera|Hymenoptera|Diptera
Ordo rayap|Isoptera|Diptera|Coleoptera
Serangga bersayap dua penular demam berdarah|Nyamuk|Lebah|Capung
Serangga penghasil madu|Lebah|Capung|Nyamuk
Serat yang dihasilkan ulat Bombyx mori|Sutra|Wol|Kapas
Echinodermata berlengan lima disebut ... laut|Bintang|Mentimun|Lili
Kelas bintang laut|Asteroidea|Ophiuroidea|Echinoidea
Kelas landak laut|Echinoidea|Ophiuroidea|Crinoidea
Kelas bintang ular|Ophiuroidea|Asteroidea|Crinoidea
Kelas lili laut|Crinoidea|Ophiuroidea|Asteroidea
Lubang masuknya air pada bintang laut|Madreporit|Ampula|Anus
Gelembung otot di atas kaki tabung bintang laut|Ampula|Madreporit|Anus
Echinodermata bulat berduri panjang|Bulu babi|Teripang|Bintang ular
Sumbu penyokong tubuh pada Chordata|Notokord|Tulang rawan|Spikula
Hewan Cephalochordata mirip ikan kecil|Amphioxus|Salamander|Belut
Kelompok ikan tanpa rahang|Agnatha|Chondrichthyes|Osteichthyes
Ikan bertulang rawan yang menjadi pemangsa di laut|Hiu|Tuna|Pari
Ikan bertulang rawan yang bertubuh pipih|Pari|Tuna|Hiu
Tutup insang pada ikan|Operkulum|Sirip|Sisik
Penutup tubuh ikan|Sisik|Operkulum|Sirip
Alat gerak ikan|Sirip|Sisik|Operkulum
Indra tekanan air pada ikan disebut ... sisi|Gurat|Sirip|Insang
Amfibi berkulit licin yang pandai melompat|Katak|Cicak|Buaya
Amfibi berekor|Salamander|Cicak|Katak
Reptil berjantung empat ruang|Buaya|Katak|Cicak
Reptil tanpa kaki|Ular|Cicak|Katak
Reptil dinding yang memutuskan ekornya|Cicak|Katak|Salamander
Larva katak yang bernapas dengan insang|Berudu|Ulat|Nimfa
Ordo katak dan kodok|Anura|Testudinata|Squamata
Ordo ular dan kadal|Squamata|Testudinata|Anura
Ordo kura-kura dan penyu|Testudinata|Squamata|Anura
Kemampuan cicak memutuskan ekornya|Autotomi|Mimikri|Kamuflase
Reptil purba dari Selandia Baru|Tuatara|Bunglon|Komodo
Hewan berdarah dingin|Poikiloterm|Nokturnal|Homoioterm
Hewan berdarah panas|Homoioterm|Poikiloterm|Nokturnal
Bagian kerongkongan burung tempat menyimpan makanan|Tembolok|Empedal|Siring
Lambung otot penggiling makanan pada burung|Empedal|Siring|Tembolok
Alat suara pada burung|Siring|Empedal|Tembolok
Burung kutub yang pandai berenang|Penguin|Kasuari|Elang
Mamalia laut terbesar|Paus|Kelelawar|Kanguru
Mamalia yang dapat terbang|Kelelawar|Kanguru|Platipus
Mamalia bertelur dari Australia|Platipus|Kanguru|Paus
Mamalia berkantong dari Australia|Kanguru|Platipus|Paus
Mamalia laut cerdas yang melakukan ekolokasi|Lumba-lumba|Hiu|Penyu
Ordo monyet dan manusia|Primata|Rodentia|Cetacea
Ordo tikus dan tupai|Rodentia|Chiroptera|Cetacea
Ordo kucing dan anjing|Carnivora|Rodentia|Primata
Ordo paus dan lumba-lumba|Cetacea|Chiroptera|Carnivora
Ordo kelelawar|Chiroptera|Carnivora|Rodentia` },

  { id: 'plantae', nama: 'Kingdom Plantae', ikon: '🌿', soal: `
Nama ilmiah divisi tumbuhan lumut|Bryophyta|Pteridophyta|Spermatophyta
Tumbuhan perintis yang belum memiliki pembuluh angkut|Lumut|Paku|Pinus
Struktur mirip akar pada lumut|Rizoid|Rimpang|Stolon
Fase penghasil gamet, dominan pada lumut|Gametofit|Sporofit|Zigot
Fase penghasil spora, dominan pada tumbuhan paku|Sporofit|Gametofit|Protonema
Gametofit berbentuk hati pada tumbuhan paku|Protalium|Protonema|Sorus
Hasil perkecambahan spora lumut yang berbentuk benang|Protonema|Protalium|Rimpang
Pergiliran keturunan antara fase gametofit dan sporofit|Metagenesis|Metamorfosis|Mitosis
Alat kelamin jantan pada lumut dan paku|Anteridium|Arkegonium|Sporangium
Alat kelamin betina pada lumut dan paku|Arkegonium|Anteridium|Sorus
Kumpulan sporangium di bawah daun paku|Sorus|Strobilus|Anteridium
Selaput pelindung sorus|Indusium|Kutikula|Kaliptra
Daun paku yang menghasilkan spora|Sporofil|Tropofil|Protalium
Daun paku yang khusus untuk fotosintesis|Tropofil|Sporofil|Sorus
Batang di dalam tanah pada paku dan jahe|Rimpang|Umbi lapis|Rizoid
Genus lumut gambut|Sphagnum|Marchantia|Azolla
Paku air yang daunnya berhelai empat|Semanggi|Suplir|Eceng gondok
Paku hias berdaun kecil dan bertangkai hitam mengilap|Suplir|Semanggi|Paku ekor kuda
Paku air yang bersimbiosis dengan Anabaena|Azolla|Semanggi|Suplir
Alat reproduksi berbentuk kerucut pada tumbuhan berbiji terbuka|Strobilus|Bunga|Sorus
Tumbuhan berdaun jarum penghasil terpentin|Pinus|Melinjo|Mangga
Tumbuhan berbiji terbuka yang bijinya dibuat emping|Melinjo|Kedelai|Pinus
Tanaman hias mirip palem dari kelompok Cycas disebut ... haji|Pakis|Pinang|Jambe
Kelompok tumbuhan berkeping biji dua|Dikotil|Monokotil|Gymnospermae
Kelompok tumbuhan berkeping biji satu|Monokotil|Dikotil|Gymnospermae
Sistem perakaran tumbuhan berkeping biji dua|Tunggang|Serabut|Gantung
Sistem perakaran padi dan jagung|Serabut|Tunggang|Napas
Jaringan yang membuat batang bertambah besar|Kambium|Epidermis|Empulur
Pembuluh pengangkut air dan mineral|Xilem|Floem|Kambium
Pembuluh pengangkut hasil fotosintesis|Floem|Xilem|Kambium
Celah pada daun untuk pertukaran gas|Stomata|Lentisel|Kutikula
Lapisan lilin pencegah penguapan pada daun|Kutikula|Kambium|Mesofil
Alat perkembangbiakan generatif Angiospermae|Bunga|Akar|Tunas
Alat kelamin betina pada tumbuhan berbiji tertutup|Putik|Benang sari|Mahkota
Nama lain benang sari|Stamen|Pistilum|Sepal
Bakal biji|Ovulum|Ovarium|Stigma
Jaringan cadangan makanan di dalam biji|Endosperma|Epidermis|Kutikula
Menempelnya serbuk sari pada kepala putik|Penyerbukan|Pembuahan|Perkecambahan
Suku rumput-rumputan, contohnya padi|Poaceae|Fabaceae|Solanaceae
Suku polong-polongan, contohnya kedelai|Fabaceae|Poaceae|Arecaceae
Kloroplas paling banyak terdapat di jaringan?|Palisade|Epidermis|Xilem
Jaringan meristem berfungsi untuk?|Membelah|Menyimpan air|Mengangkut air
Jaringan penyokong pada tumbuhan muda?|Kolenkim|Sklerenkim|Parenkim
Jaringan penyokong berdinding lignin?|Sklerenkim|Kolenkim|Epidermis
Jaringan dasar pada tumbuhan?|Parenkim|Xilem|Kolenkim
Pelindung ujung akar?|Kaliptra|Kutikula|Kelopak
Tempat pertukaran gas pada batang?|Lentisel|Stomata|Rambut akar
Celah stomata diatur oleh?|Sel penjaga|Sel gabus|Sel kipas
Pertulangan daun monokotil umumnya?|Sejajar|Menjari|Menyirip
Pertulangan daun mangga?|Menyirip|Sejajar|Melengkung
Jumlah mahkota bunga monokotil kelipatan?|3|4|5
Berkas pengangkut batang dikotil tersusun?|Melingkar|Tersebar|Acak di kulit
Tumbuhan berbiji terbuka disebut?|Gymnospermae|Angiospermae|Pteridophyta
Tumbuhan berbiji tertutup disebut?|Angiospermae|Gymnospermae|Bryophyta
Pembuahan ganda terjadi pada?|Angiospermae|Gymnospermae|Bryophyta
Inti kandung lembaga dibuahi menjadi?|Endosperma|Embrio|Kulit biji
Tumbuhan paku yang sporanya sama besar?|Homospora|Heterospora|Peralihan
Contoh paku peralihan?|Paku ekor kuda|Semanggi|Suplir
Contoh lumut hati?|Marchantia|Sphagnum|Polytrichum
Daun paku yang masih muda bentuknya?|Menggulung|Berduri|Bercabang dua
Tumbuhan paku yang hidup menempel di pohon?|Paku sarang burung|Paku ekor kuda|Semanggi
Lumut tidak punya pembuluh, disebut?|Nontracheophyta|Tracheophyta|Spermatophyta
Penyerbukan yang dibantu angin?|Anemogami|Entomogami|Hidrogami
Penyerbukan yang dibantu serangga?|Entomogami|Anemogami|Hidrogami
Suku kelapa dan pinang?|Arecaceae|Poaceae|Fabaceae
Suku tomat dan cabai?|Solanaceae|Malvaceae|Poaceae
Bunga yang punya putik dan benang sari?|Bunga sempurna|Bunga jantan|Bunga betina
Bagian bunga yang menarik serangga?|Mahkota|Kelopak|Tangkai
Hormon tumbuhan yang memacu pematangan buah?|Etilen|Auksin|Sitokinin
Hormon tumbuhan untuk pemanjangan sel?|Auksin|Etilen|Asam absisat
Tekanan yang mendorong air naik dari akar?|Tekanan akar|Tekanan udara|Tekanan osmotik daun
Kantong semar menangkap serangga untuk mendapat?|Nitrogen|Oksigen|Cahaya
Genus lumut hati|Marchantia|Anthoceros|Polytrichum
Genus lumut daun yang tegak seperti pohon kecil|Polytrichum|Anthoceros|Marchantia
Genus lumut tanduk|Anthoceros|Polytrichum|Marchantia
Kelas lumut hati|Hepaticae|Musci|Filicinae
Kelas lumut daun|Musci|Filicinae|Hepaticae
Kuncup di dalam mangkuk lumut hati untuk reproduksi aseksual|Gemma|Sorus|Indusium
Tubuh lumut hati yang berbentuk lembaran|Talus|Rimpang|Kormus
Peran lumut yang pertama tumbuh di batu gundul|Perintis|Klimaks|Parasit
Tudung kapsul spora lumut|Kaliptra|Seta|Anulus
Kotak spora pada lumut|Kapsul|Anulus|Kaliptra
Cincin sel yang membuka kotak spora paku|Anulus|Kapsul|Seta
Tangkai kapsul pada sporofit lumut|Seta|Kaliptra|Kapsul
Kotak penghasil spora pada tumbuhan paku|Sporangium|Arkegonium|Strobilus
Zat yang diperlukan sel kelamin jantan lumut untuk berenang|Air|Nektar|Angin
Genus paku purba tanpa daun|Psilotum|Selaginella|Equisetum
Genus paku kawat|Lycopodium|Cyathea|Platycerium
Genus paku rane yang sporanya berbeda ukuran|Selaginella|Lycopodium|Platycerium
Genus paku ekor kuda|Equisetum|Selaginella|Platycerium
Genus paku tanduk rusa|Platycerium|Equisetum|Lycopodium
Genus paku tiang yang mirip pohon|Cyathea|Equisetum|Lycopodium
Nama genus suplir|Adiantum|Marsilea|Asplenium
Nama genus semanggi|Marsilea|Azolla|Adiantum
Genus paku sarang burung|Asplenium|Adiantum|Marsilea
Paku yang menghasilkan spora berukuran sama|Homospora|Heterospora|Partenospora
Paku yang menghasilkan mikrospora dan makrospora|Heterospora|Partenospora|Homospora
Paku ekor kuda termasuk paku ...|Peralihan|Homospora|Heterospora
Daun paku kecil seperti sisik|Mikrofil|Makrofil|Sporofil
Daun paku besar yang bertulang daun|Makrofil|Mikrofil|Sporofil
Spora kecil yang tumbuh menjadi gametofit jantan|Mikrospora|Megaspora|Zoospora
Spora besar yang tumbuh menjadi gametofit betina|Megaspora|Mikrospora|Zoospora
Tumbuhan berdaun kipas asal Cina yang disebut fosil hidup|Ginkgo|Damar|Kelapa
Pohon berbiji terbuka penghasil getah untuk pernis|Damar|Ginkgo|Kelapa
Tumbuhan berdaun jarum yang sering menjadi pohon hias|Cemara|Ginkgo|Damar
Nama genus melinjo|Gnetum|Agathis|Cycas
Genus damar|Agathis|Cycas|Gnetum
Genus pakis haji|Cycas|Agathis|Gnetum
Kelompok pohon berkerucut|Konifer|Rumput|Palem
Minyak yang disadap dari pohon pinus|Terpentin|Minyak kelapa|Minyak atsiri
Gymnospermae berarti tumbuhan berbiji ...|Terbuka|Tertutup|Tunggal
Angiospermae berarti tumbuhan berbiji ...|Tertutup|Terbuka|Tunggal
Pembuahan pada Angiospermae disebut pembuahan ...|Ganda|Tunggal|Silang
Pembuahan pada Gymnospermae disebut pembuahan ...|Tunggal|Ganda|Silang
Perantara penyerbukan pinus dan rumput|Angin|Kelelawar|Lebah
Bagian bunga berwarna menarik|Mahkota|Reseptakel|Kelopak
Bagian bunga pelindung kuncup|Kelopak|Mahkota|Tangkai
Bagian yang menyangga bunga|Tangkai|Mahkota|Reseptakel
Dasar bunga|Reseptakel|Tangkai|Kelopak
Kepala sari|Antera|Ovarium|Filamen
Tangkai sari|Filamen|Ovarium|Antera
Kepala putik|Stigma|Stilus|Filamen
Tangkai putik|Stilus|Stigma|Ovarium
Bakal buah|Ovarium|Filamen|Stigma
Serbuk sari|Polen|Nektar|Ovulum
Lubang masuk buluh serbuk pada bakal biji|Mikropil|Hilum|Stomata
Saluran yang tumbuh dari serbuk sari disebut ... serbuk|Buluh|Kotak|Kepala
Hasil peleburan sel telur dan inti generatif|Zigot|Endosperma|Polen
Keping biji atau daun lembaga|Kotiledon|Radikula|Testa
Calon batang dan daun pada biji|Plumula|Radikula|Kotiledon
Calon akar pada biji|Radikula|Plumula|Testa
Kulit biji|Testa|Kotiledon|Plumula
Dinding buah|Perikarp|Endokarp|Mesokarp
Daging buah|Mesokarp|Perikarp|Endokarp
Kulit luar buah|Eksokarp|Mesokarp|Endokarp
Lapisan buah terdalam, keras pada kelapa|Endokarp|Eksokarp|Perikarp
Masa istirahat biji|Dormansi|Polinasi|Germinasi
Perkecambahan dengan keping biji terangkat ke atas tanah|Epigeal|Hipogeal|Apikal
Perkecambahan dengan keping biji tetap di dalam tanah|Hipogeal|Epigeal|Apikal
Tumbuhan muda yang baru keluar dari biji|Kecambah|Spora|Umbi
Organ penyerap air dan mineral|Akar|Daun|Batang
Organ penegak tubuh tumbuhan|Batang|Daun|Akar
Organ utama fotosintesis|Daun|Batang|Akar
Tonjolan epidermis akar yang memperluas penyerapan disebut ... akar|Rambut|Cabang|Tudung
Pita pada endodermis akar disebut pita ...|Kaspari|Havers|Henle
Lapisan terdalam korteks akar|Endodermis|Korteks|Epidermis
Lapisan tempat munculnya akar cabang|Perisikel|Endodermis|Epidermis
Bagian di antara epidermis dan silinder pusat|Korteks|Empulur|Perisikel
Bagian tengah batang|Empulur|Perisikel|Epidermis
Jaringan pelindung terluar tumbuhan|Epidermis|Perisikel|Empulur
Jaringan dasar tumbuhan|Parenkim|Kolenkim|Meristem
Jaringan penyokong hidup pada batang muda|Kolenkim|Parenkim|Meristem
Jaringan penyokong mati yang berdinding tebal|Sklerenkim|Kolenkim|Parenkim
Jaringan yang aktif membelah|Meristem|Parenkim|Kolenkim
Jaringan tiang di dalam daun|Palisade|Mesofil|Kutikula
Jaringan di antara epidermis atas dan bawah daun|Mesofil|Kutikula|Palisade
Jaringan bunga karang pada daun disebut jaringan ...|Spons|Tiang|Gabus
Sel batu pada tempurung kelapa|Sklereid|Trikoma|Serat
Sel sklerenkim yang panjang pada batang rami|Serat|Sklereid|Trikoma
Meristem di ujung akar dan batang|Apikal|Interkalar|Lateral
Meristem samping yang mempertebal batang|Lateral|Apikal|Interkalar
Meristem di pangkal ruas batang rumput|Interkalar|Lateral|Apikal
Sel pengangkut air berujung runcing|Trakeid|Sel tapis|Trakea
Sel pengangkut air berbentuk pipa pada Angiospermae|Trakea|Sel tapis|Trakeid
Sel berlubang pada floem disebut sel ...|Tapis|Penutup|Pengiring
Sel pendamping sel tapis disebut sel ...|Pengiring|Tapis|Penutup
Sel yang mengatur buka tutupnya stomata disebut sel ...|Penutup|Tapis|Pengiring
Sebutan berkas pengangkut|Vaskuler|Meristematik|Epidermal
Berkas pengangkut dengan xilem dan floem berdampingan|Kolateral|Konsentris|Radial
Silinder pusat pada akar dan batang|Stele|Epidermis|Korteks
Pori pada batang berkayu untuk pertukaran gas|Lentisel|Hidatoda|Trikoma
Rambut pada permukaan daun|Trikoma|Lentisel|Hidatoda
Celah tempat keluarnya tetes air di tepi daun|Hidatoda|Trikoma|Lentisel
Lapisan pelindung batang tua hasil felogen|Gabus|Empulur|Felogen
Kambium gabus|Felogen|Empulur|Gabus
Garis pada kayu akibat aktivitas kambium disebut lingkaran ...|Tahun|Bulan|Kambium
Pigmen hijau daun|Klorofil|Antosianin|Karoten
Penguapan air lewat daun|Transpirasi|Respirasi|Gutasi
Keluarnya air dari tepi daun pada pagi hari|Gutasi|Respirasi|Transpirasi
Daya naiknya air melalui pembuluh sempit|Kapilaritas|Gravitasi|Turgor
Hormon pemanjangan sel tumbuhan|Auksin|Etilen|Giberelin
Hormon yang memacu pemanjangan batang dan perkecambahan|Giberelin|Sitokinin|Auksin
Hormon yang memacu pembelahan sel tumbuhan|Sitokinin|Auksin|Kalin
Hormon gas yang mematangkan buah|Etilen|Kalin|Sitokinin
Hormon pembentuk organ tumbuhan|Kalin|Auksin|Etilen
Asam yang menyebabkan gugurnya daun|Absisat|Sitrat|Laktat
Asam yang membantu penyembuhan luka tumbuhan|Traumalin|Asam sitrat|Asam laktat
Gerak tumbuhan yang arahnya dipengaruhi arah rangsang|Tropisme|Taksis|Etiolasi
Gerak tumbuhan yang arahnya tidak dipengaruhi arah rangsang|Nasti|Tropisme|Taksis
Gerak berpindah seluruh tubuh karena rangsang|Taksis|Nasti|Tropisme
Pertumbuhan cepat dan pucat di tempat gelap|Etiolasi|Dormansi|Fotosintesis
Memperbanyak singkong dengan potongan batang|Stek|Cangkok|Okulasi
Menumbuhkan akar pada cabang yang dikuliti|Cangkok|Okulasi|Stek
Menempelkan mata tunas pada tanaman lain|Okulasi|Cangkok|Stek
Batang atau akar yang membesar menyimpan makanan|Umbi|Tunas|Geragih
Batang menjalar pada stroberi|Geragih|Tunas|Umbi
Alat reproduksi vegetatif pisang dan bambu|Tunas|Umbi|Geragih
Umbi pada bawang merah disebut umbi ...|Lapis|Batang|Akar
Bentuk tulang daun pepaya dan singkong|Menjari|Menyirip|Melengkung
Bentuk tulang daun mangga|Menyirip|Menjari|Melengkung
Bentuk tulang daun tebu dan padi|Sejajar|Menyirip|Menjari
Bentuk tulang daun sirih dan gadung|Melengkung|Menyirip|Sejajar
Suku palem-paleman|Arecaceae|Malvaceae|Orchidaceae
Suku terung-terungan|Solanaceae|Myrtaceae|Orchidaceae
Suku jambu-jambuan|Myrtaceae|Malvaceae|Orchidaceae
Suku jeruk-jerukan|Rutaceae|Malvaceae|Arecaceae
Suku kembang sepatu dan kapas|Malvaceae|Rutaceae|Arecaceae
Suku anggrek|Orchidaceae|Musaceae|Solanaceae
Suku pisang|Musaceae|Myrtaceae|Malvaceae
Genus jahe|Zingiber|Zea|Oryza
Genus padi|Oryza|Zingiber|Hevea
Genus jagung|Zea|Cocos|Oryza
Genus karet|Hevea|Cocos|Oryza
Genus kelapa|Cocos|Oryza|Zea
Jumlah atau kelipatan bagian bunga monokotil|Tiga|Empat|Lima
Jumlah bagian bunga yang umum pada dikotil selain empat|Lima|Tiga|Tujuh
Tumbuhan air berdaun lebar mengapung|Teratai|Kaktus|Bakau
Tumbuhan gurun yang daunnya berubah menjadi duri|Kaktus|Bakau|Teratai
Tumbuhan yang hidup di tempat kering|Xerofit|Higrofit|Hidrofit
Tumbuhan yang hidup di air|Hidrofit|Higrofit|Xerofit
Tumbuhan yang hidup di tempat lembap|Higrofit|Hidrofit|Xerofit
Tumbuhan pemakan serangga Nepenthes disebut ... semar|Kantong|Lidah|Kumis
Genus kantong semar|Nepenthes|Rafflesia|Benalu
Tumbuhan setengah parasit pada dahan mangga|Benalu|Rafflesia|Nepenthes
Cuscuta adalah tumbuhan parasit yang disebut ... putri|Tali|Pita|Kumis
Kelompok tumbuhan berbunga yang bakal bijinya terlindungi|Angiosperma|Pteridofita|Gimnosperma
Suku bunga matahari|Asteraceae|Poaceae|Lamiaceae
Suku kemangi dan mint|Lamiaceae|Poaceae|Asteraceae
Genus labu kuning|Cucurbita|Zingiber|Oryza
Rumput raksasa berbatang beruas dan berongga|Bambu|Kelapa|Kemiri
Tumbuhan berbiji minyak yang dipakai sebagai bumbu, Aleurites moluccana|Kemiri|Kelapa|Bambu` },

  { id: 'fungi', nama: 'Kingdom Fungi', ikon: '🍄', soal: `
Benang-benang halus penyusun tubuh jamur|Hifa|Rizoid|Silia
Kumpulan benang jamur yang membentuk jaringan|Miselium|Talus|Sorus
Zat penyusun dinding sel jamur|Kitin|Selulosa|Peptidoglikan
Sel reproduksi jamur yang mudah tersebar oleh angin|Spora|Biji|Zigot
Sekat pada benang jamur|Septa|Bilah|Tudung
Sebutan benang jamur yang tidak bersekat dan berinti banyak|Senositik|Uniseluler|Bersepta
Benang khusus jamur parasit untuk menyerap makanan dari inang|Haustorium|Stolon|Volva
Sifat jamur yang tidak dapat membuat makanan sendiri|Heterotrof|Autotrof|Fotoautotrof
Sebutan jamur yang hidup dari sisa organisme mati|Saprofit|Parasit|Mutualis
Ilmu yang mempelajari jamur|Mikologi|Virologi|Botani
Divisi jamur roti|Zygomycota|Basidiomycota|Ascomycota
Divisi jamur yang membentuk spora di dalam askus|Ascomycota|Zygomycota|Basidiomycota
Kantong penghasil spora seksual pada ragi dan Penicillium|Askus|Basidium|Sporangium
Struktur berbentuk gada penghasil spora pada jamur merang|Basidium|Askus|Zigospora
Spora aseksual pada Aspergillus dan Penicillium|Konidia|Askospora|Basidiospora
Kotak penghasil spora aseksual pada Rhizopus|Sporangium|Askus|Basidium
Benang Rhizopus yang menjalar di permukaan roti|Stolon|Rizoid|Haustorium
Benang Rhizopus yang menembus substrat seperti akar|Rizoid|Stolon|Sporangium
Genus jamur pembuat tempe|Rhizopus|Penicillium|Aspergillus
Genus jamur roti dan kotoran ternak yang berkerabat dengan Rhizopus|Mucor|Amanita|Ganoderma
Genus jamur penghasil antibiotik pertama|Penicillium|Rhizopus|Candida
Antibiotik yang ditemukan Alexander Fleming|Penisilin|Streptomisin|Aflatoksin
Genus jamur yang dipakai membuat kecap dan tauco|Aspergillus|Rhizopus|Saccharomyces
Racun yang dihasilkan jamur pada kacang yang disimpan lembap|Aflatoksin|Penisilin|Nikotin
Jamur bersel satu untuk mengembangkan adonan roti|Ragi|Kuping|Merang
Tonjolan pada ragi yang menjadi individu baru|Kuncup|Hifa|Askospora
Proses ragi mengubah gula menjadi alkohol dan karbon dioksida|Fermentasi|Fotosintesis|Transpirasi
Genus jamur pembuat oncom|Neurospora|Rhizopus|Penicillium
Genus jamur penyebab keputihan dan sariawan|Candida|Mucor|Neurospora
Jamur konsumsi yang tumbuh pada jerami padi|Merang|Tiram|Shiitake
Jamur konsumsi berwarna cokelat, kenyal, mirip daun telinga|Kuping|Tiram|Merang
Jamur konsumsi putih yang dibudidayakan pada serbuk kayu|Tiram|Kuping|Merang
Jamur konsumsi asal Jepang bernama ilmiah Lentinula edodes|Shiitake|Enoki|Kuping
Genus jamur payung yang sangat beracun|Amanita|Volvariella|Pleurotus
Genus jamur kayu yang dipakai sebagai obat, dikenal sebagai lingzhi|Ganoderma|Volvariella|Auricularia
Simbiosis jamur dengan alga atau sianobakteri|Liken|Mikoriza|Miselium
Simbiosis jamur dengan akar tumbuhan|Mikoriza|Liken|Bintil akar
Penyakit kulit berupa bercak putih akibat jamur Malassezia|Panu|Kurap|Kudis
Penyakit kulit berbentuk cincin akibat jamur|Kurap|Panu|Kusta
Bagian atas jamur payung yang melebar|Tudung|Volva|Bilah
Lembaran di bawah tudung jamur tempat basidium berada|Bilah|Volva|Tangkai
Sisa selubung berbentuk cawan di pangkal tangkai jamur|Volva|Tudung|Bilah
Tipe sel jamur?|Eukariotik|Prokariotik|Tanpa sel
Jamur tidak dapat berfotosintesis karena tidak punya?|Klorofil|Dinding sel|Inti sel
Cadangan makanan jamur disimpan sebagai?|Glikogen|Amilum|Selulosa
Nama ilmiah ragi roti?|Saccharomyces cerevisiae|Rhizopus oryzae|Candida albicans
Reproduksi aseksual ragi?|Bertunas|Membentuk biji|Konjugasi
Spora seksual Ascomycota?|Askospora|Basidiospora|Zigospora
Spora seksual Basidiomycota?|Basidiospora|Askospora|Konidia
Spora seksual Zygomycota?|Zigospora|Askospora|Basidiospora
Jumlah askospora dalam satu askus umumnya?|8|3|20
Jumlah basidiospora pada satu basidium umumnya?|4|8|16
Jamur payung termasuk divisi?|Basidiomycota|Ascomycota|Zygomycota
Jamur yang belum diketahui reproduksi seksualnya?|Deuteromycota|Zygomycota|Basidiomycota
Bahan baku tempe?|Kedelai|Singkong|Susu
Tapai singkong diragikan oleh jamur?|Saccharomyces|Penicillium|Amanita
Kondisi yang disukai jamur?|Lembap|Kering terik|Sangat asin
Peran jamur saprofit di ekosistem?|Pengurai|Produsen|Predator
Jamur kutu air menyerang?|Sela jari kaki|Paru-paru|Mata
Nama ilmiah jamur merang?|Volvariella volvacea|Pleurotus ostreatus|Amanita phalloides
Nama ilmiah jamur tiram putih?|Pleurotus ostreatus|Volvariella volvacea|Auricularia auricula
Nama ilmiah jamur kuping?|Auricularia auricula|Volvariella volvacea|Mucor mucedo
Liken sering disebut tumbuhan perintis karena?|Tumbuh di batu gundul|Berbunga cepat|Berakar dalam
Liken dapat dipakai sebagai petunjuk?|Pencemaran udara|Gempa bumi|Kadar garam laut
Pada liken, alga berperan?|Membuat makanan|Menyerap air|Melindungi dari sinar
Pada mikoriza, jamur membantu tumbuhan menyerap?|Air dan mineral|Cahaya|Oksigen
Mikoriza yang hifanya masuk ke dalam sel akar?|Endomikoriza|Ektomikoriza|Liken
Cara jamur mencerna makanan?|Di luar tubuh|Di lambung|Di vakuola makanan
Penyakit karat pada gandum disebabkan?|Puccinia graminis|Rhizopus oryzae|Candida albicans
Aflatoksin terutama merusak organ?|Hati|Tulang|Mata
Jamur untuk pembuatan keju biru?|Penicillium roqueforti|Aspergillus flavus|Rhizopus oryzae
Aspergillus wentii dipakai membuat?|Kecap|Roti|Yoghurt
Obat untuk infeksi jamur?|Antimikotik|Antibiotik|Antivirus
Bagian seperti kapas pada roti basi adalah?|Miselium|Bilah|Volva
Tipe sel yang dimiliki semua jamur|Eukariotik|Aseluler|Prokariotik
Cara jamur mengambil makanan dari luar tubuh|Absorpsi|Fotosintesis|Mengunyah
Cadangan makanan jamur|Glikogen|Amilum|Selulosa
Nama lain ragi yang bersel satu|Khamir|Kapang|Cendawan
Jamur berbentuk benang yang tumbuh pada roti atau tempe|Kapang|Cendawan|Khamir
Nama lain jamur yang tubuh buahnya besar|Cendawan|Khamir|Kapang
Nama jenis ragi roti Saccharomyces ...|Cerevisiae|Albicans|Oryzae
Rhizopus ... adalah jamur tempe|Oligosporus|Cerevisiae|Albicans
Aspergillus ... menghasilkan asam sitrat|Niger|Flavus|Cerevisiae
Aspergillus ... menghasilkan racun pada kacang|Flavus|Cerevisiae|Fumigatus
Aspergillus ... menyebabkan gangguan paru-paru|Fumigatus|Cerevisiae|Flavus
Aspergillus ... dipakai dalam pembuatan tauco|Oryzae|Fumigatus|Flavus
Aspergillus ... dipakai dalam pembuatan kecap|Wentii|Flavus|Fumigatus
Penicillium ... menghasilkan antibiotik temuan Fleming|Notatum|Roqueforti|Oryzae
Penicillium ... dipakai membuat keju biru|Roqueforti|Notatum|Oryzae
Penicillium ... dipakai industri untuk memproduksi antibiotik|Chrysogenum|Camemberti|Flavus
Penicillium ... dipakai membuat keju lunak berkulit putih|Camemberti|Chrysogenum|Flavus
Neurospora ... memberi warna jingga pada oncom|Sitophila|Cerevisiae|Oligosporus
Candida ... menyebabkan sariawan dan keputihan|Albicans|Oryzae|Cerevisiae
Nama genus jamur merang|Volvariella|Lentinula|Pleurotus
Nama genus jamur kuping|Auricularia|Agaricus|Lentinula
Nama genus jamur tiram|Pleurotus|Volvariella|Lentinula
Nama genus jamur kancing|Agaricus|Lentinula|Auricularia
Nama genus jamur shiitake|Lentinula|Pleurotus|Auricularia
Genus jamur api pada tongkol jagung|Ustilago|Histoplasma|Trichoderma
Genus jamur karat pada daun gandum|Puccinia|Ustilago|Fusarium
Genus jamur yang dipakai untuk mengendalikan jamur penyakit tanaman|Trichoderma|Ustilago|Histoplasma
Genus jamur penyebab layu pada pisang dan tomat|Fusarium|Histoplasma|Trichoderma
Genus jamur dari kotoran kelelawar yang menginfeksi paru-paru|Histoplasma|Ustilago|Puccinia
Genus jamur penyebab panu|Malassezia|Fusarium|Histoplasma
Genus jamur ergot pada gandum hitam|Claviceps|Histoplasma|Fusarium
Puccinia ... menyebabkan karat pada gandum|Graminis|Infestans|Niger
Kutu air disebut tinea ...|Pedis|Korporis|Kapitis
Infeksi jamur di kulit kepala disebut tinea ...|Kapitis|Korporis|Pedis
Infeksi jamur di sela jari kaki disebut ... air|Kutu|Kencing|Mata
Serpihan kulit kepala yang dipicu Malassezia|Ketombe|Jerawat|Kutil
Penyakit gandum hitam oleh Claviceps purpurea|Ergot|Blas|Antraknosa
Penyakit padi akibat jamur Pyricularia|Blas|Ergot|Antraknosa
Penyakit busuk buah cabai akibat jamur Colletotrichum|Antraknosa|Ergot|Blas
Genus jamur morel yang bertudung seperti sarang lebah|Morchella|Phallus|Cordyceps
Genus jamur mangkuk|Peziza|Cordyceps|Xylaria
Genus jamur kayu berbentuk jari hitam|Xylaria|Morchella|Cordyceps
Genus jamur tudung pengantin yang berbau busuk|Phallus|Morchella|Peziza
Genus jamur kotoran kuda yang melontarkan sporanya|Pilobolus|Phallus|Cordyceps
Genus jamur yang tumbuh pada tubuh serangga|Cordyceps|Morchella|Xylaria
Jamur mahal yang tumbuh di bawah tanah dekat akar pohon ek|Truffle|Enoki|Lingzhi
Jamur konsumsi kecil panjang berwarna putih|Enoki|Kancing|Lingzhi
Jamur bulat putih yang sering dipakai pada piza|Kancing|Lingzhi|Enoki
Jamur kayu keras yang dipakai sebagai obat tradisional Cina|Lingzhi|Enoki|Truffle
Bentuk basidium|Gada|Kantong|Bintang
Bagian yang menyangga tudung jamur|Tangkai|Cincin|Tudung
Sisa selubung yang melingkari tangkai jamur|Cincin|Tangkai|Tudung
Nama ilmiah bilah di bawah tudung jamur|Lamela|Pileus|Anulus
Istilah asing untuk tangkai jamur|Stipe|Anulus|Lamela
Istilah ilmiah untuk tudung jamur|Pileus|Lamela|Anulus
Istilah ilmiah untuk cincin pada tangkai jamur|Anulus|Stipe|Lamela
Tubuh buah jamur merang dan jamur kuping|Basidiokarp|Sporangium|Askokarp
Tubuh buah pada Ascomycota|Askokarp|Basidiokarp|Sporangium
Spora yang terbentuk di dalam kantong pada Ascomycota|Askospora|Zigospora|Basidiospora
Spora berdinding tebal hasil peleburan dua hifa Rhizopus|Zigospora|Basidiospora|Askospora
Tangkai penyangga konidia|Konidiofor|Rizomorf|Kolumela
Bagian tengah sporangium Rhizopus|Kolumela|Konidiofor|Sklerotium
Gumpalan hifa keras untuk bertahan hidup|Sklerotium|Himenium|Rizomorf
Lapisan penghasil spora pada tubuh buah jamur|Himenium|Konidiofor|Kolumela
Berkas hifa menyerupai akar pada jamur kayu|Rizomorf|Sklerotium|Kolumela
Alat kelamin jantan pada Ascomycota|Anteridium|Askogonium|Basidium
Alat kelamin betina pada Ascomycota|Askogonium|Anteridium|Basidium
Ujung benang jamur yang melebur saat reproduksi seksual Rhizopus|Gametangium|Konidium|Haustorium
Peleburan sitoplasma dua hifa|Plasmogami|Kariogami|Fragmentasi
Peleburan inti dua hifa|Kariogami|Plasmogami|Fragmentasi
Hifa yang memiliki dua inti di setiap selnya|Dikariotik|Haploid|Diploid
Keadaan kromosom pada sebagian besar hifa jamur|Haploid|Dikariotik|Diploid
Keadaan kromosom zigot jamur|Diploid|Dikariotik|Haploid
Pembelahan yang menghasilkan askospora|Meiosis|Mitosis|Amitosis
Jumlah spora yang umum di dalam satu askus|Delapan|Empat|Dua puluh
Jumlah spora yang umum pada satu basidium|Empat|Delapan|Dua puluh
Reproduksi jamur yang melibatkan peleburan inti|Seksual|Aseksual|Vegetatif saja
Reproduksi jamur melalui konidia|Aseksual|Seksual|Vegetatif saja
Perkembangbiakan jamur dengan pemutusan hifa|Fragmentasi|Meiosis|Kariogami
Istilah asing pembentukan kuncup pada ragi|Budding|Splicing|Blooming
Rangkaian sel ragi yang menyerupai benang|Pseudohifa|Stolon|Rizoid
Jamur tidak sempurna disebut ...mycota|Deutero|Asco|Basidio
Jamur air berflagela termasuk divisi ...mycota|Chytridio|Zygo|Basidio
Jamur pembentuk mikoriza arbuskula termasuk ...mycota|Glomero|Deutero|Asco
Spora berflagela pada jamur air|Zoospora|Askospora|Konidia
Jamur yang belum diketahui reproduksi seksualnya disebut Fungi ...|Imperfecti|Eubacteria|Perfecti
Mikoriza yang hifanya menembus sel akar disebut ...mikoriza|Endo|Ekto|Meso
Mikoriza yang hifanya menyelubungi permukaan akar disebut ...mikoriza|Ekto|Meso|Endo
Cabang hifa menyerupai pohon kecil di dalam sel akar|Arbuskula|Basidium|Volva
Unsur hara yang penyerapannya paling dibantu mikoriza|Fosfor|Emas|Helium
Jenis simbiosis pada mikoriza|Mutualisme|Amensalisme|Parasitisme
Sebutan jamur yang mengambil makanan dari makhluk hidup lain|Parasit|Produsen|Pengurai
Peran utama jamur saprofit di ekosistem|Pengurai|Produsen|Parasit
Istilah lain untuk peran jamur yang menguraikan sampah organik|Dekomposer|Produsen|Predator
Makhluk hidup yang ditumpangi jamur parasit|Inang|Vektor|Substrat
Tempat tumbuh jamur|Substrat|Inang|Vektor
Keadaan udara yang disukai jamur|Lembap|Kering|Beku
Kondisi pH yang disukai sebagian besar jamur|Asam|Basa kuat|Asin pekat
Jamur dapat tumbuh di tempat ... karena tidak berfotosintesis|Gelap|Hampa|Beku
Pigmen yang tidak dimiliki jamur|Klorofil|Karoten|Melanin
Zat pada kayu yang dapat diuraikan jamur|Selulosa|Kitin|Lignin
Zat kayu yang diuraikan jamur pelapuk putih|Lignin|Selulosa|Kitin
Enzim jamur pengurai selulosa|Selulase|Protease|Amilase
Enzim jamur pengurai pati|Amilase|Selulase|Protease
Enzim jamur tempe pengurai protein kedelai|Protease|Selulase|Amilase
Liken yang menempel erat seperti kerak pada batu|Krustosa|Foliosa|Frutikosa
Liken yang berbentuk lembaran daun|Foliosa|Krustosa|Frutikosa
Liken yang tegak atau menggantung seperti semak|Frutikosa|Krustosa|Foliosa
Genus liken yang disebut kayu angin|Usnea|Amanita|Parmelia
Genus liken berbentuk lembaran|Parmelia|Usnea|Amanita
Alat reproduksi liken berupa kumpulan alga yang dibungkus hifa|Soredia|Isidia|Rizin
Tonjolan pada talus liken untuk berkembang biak|Isidia|Soredia|Rizin
Pasangan alga di dalam liken|Fikobion|Mikobion|Epifit
Pasangan jamur di dalam liken|Mikobion|Epifit|Fikobion
Liken menjadi petunjuk alami tingkat pencemaran ...|Udara|Laut|Tanah
Zat penunjuk asam basa yang berasal dari liken|Lakmus|Iodin|Biuret
Peran liken yang pertama tumbuh di batu|Perintis|Predator|Parasit
Penemu penisilin|Fleming|Koch|Whittaker
Ilmuwan yang memisahkan jamur menjadi kingdom sendiri|Whittaker|Fleming|Koch
Obat penghambat bakteri yang dihasilkan Penicillium|Antibiotik|Antasida|Siklosporin
Obat dari jamur untuk mencegah penolakan cangkok organ|Siklosporin|Antasida|Antibiotik
Makanan kedelai hasil kerja Rhizopus|Tempe|Tape|Kecap
Makanan fermentasi khas Jawa Barat berwarna jingga|Oncom|Tape|Roti
Makanan fermentasi dari singkong atau ketan|Tape|Tempe|Keju
Penyedap cair hasil fermentasi kedelai hitam|Kecap|Tempe|Roti
Produk susu yang dimatangkan dengan Penicillium|Keju|Tape|Roti
Makanan yang mengembang oleh gas dari ragi|Roti|Tape|Tempe
Bumbu kental dari kedelai yang difermentasi|Tauco|Terasi|Cuka
Hasil fermentasi gula oleh ragi selain karbon dioksida|Alkohol|Asam laktat|Oksigen
Bahan utama tempe|Kedelai|Jagung|Singkong
Bahan umbi untuk membuat tape|Singkong|Jagung|Kedelai
Media tumbuh jamur merang|Jerami|Kompos daun|Pasir
Media tumbuh jamur tiram adalah ... gergaji|Serbuk|Tepung|Besi
Kantong media tanam jamur tiram|Baglog|Kumbung|Polibag
Rumah budidaya jamur|Kumbung|Polibag|Baglog
Miselium siap tanam pada budidaya jamur|Bibit|Pupuk|Kompos
Bahan bakar hasil fermentasi ragi|Bioetanol|Biogas|Bensin
Zat gizi utama yang membuat jamur baik untuk dikonsumsi|Protein|Gula|Garam
Racun pada jamur Amanita muscaria|Muskarin|Penisilin|Faloidin
Racun hati pada jamur Amanita phalloides|Faloidin|Penisilin|Muskarin
Istilah umum racun yang dihasilkan jamur|Mikotoksin|Antitoksin|Antibiotik
Organ yang dirusak oleh aflatoksin|Hati|Tulang|Mata
Penyakit yang disebabkan jamur|Mikosis|Sirosis|Virosis
Obat antijamur berawalan huruf K|Ketokonazol|Amoksisilin|Mikonazol
Obat antijamur berbentuk krim berawalan huruf M|Mikonazol|Ketokonazol|Amoksisilin
Obat sariawan akibat jamur Candida|Nistatin|Parasetamol|Insulin
Penyakit daun gandum akibat Puccinia disebut penyakit ...|Karat|Gosong|Layu
Penyakit tongkol jagung akibat Ustilago disebut penyakit ...|Gosong|Layu|Karat
Penyakit pisang akibat Fusarium disebut penyakit ...|Layu|Karat|Gosong
Bahan pembasmi jamur|Fungisida|Insektisida|Herbisida
Bercak putih nyeri di mulut yang dapat disebabkan Candida|Sariawan|Campak|Cacar
Genus jamur untuk mengendalikan hama serangga|Beauveria|Penicillium|Rhizopus
Asam yang diproduksi dengan Aspergillus niger|Sitrat|Asetat|Laktat
Sterol khas pada membran sel jamur|Ergosterol|Kolesterol|Selulosa
Jamur yang dapat berbentuk ragi dan benang|Dimorfik|Monotrik|Senositik` },

  { id: 'protista', nama: 'Kingdom Protista', ikon: '🦠', soal: `
Kelompok protista yang mirip hewan|Protozoa|Alga|Jamur lendir
Kelompok protista yang mirip tumbuhan|Alga|Protozoa|Jamur air
Protista yang bentuk tubuhnya selalu berubah|Amoeba|Paramecium|Euglena
Nama ilmiah kaki semu|Pseudopodia|Flagela|Silia
Protista berbentuk sandal yang bergerak dengan silia|Paramecium|Amoeba|Euglena
Rambut getar pada Ciliata|Silia|Flagela|Pseudopodia
Alat gerak Euglena yang berbentuk cambuk|Flagela|Silia|Pseudopodia
Protista hijau berbintik mata yang dapat berfotosintesis|Euglena|Paramecium|Amoeba
Bintik mata yang peka cahaya pada Euglena|Stigma|Pelikel|Sitostoma
Lapisan lentur pelindung tubuh Euglena|Pelikel|Stigma|Kitin
Genus protista penyebab malaria|Plasmodium|Trypanosoma|Giardia
Penyakit yang ditularkan nyamuk Anopheles betina|Malaria|Disentri|Demam berdarah
Genus nyamuk perantara Plasmodium|Anopheles|Aedes|Culex
Bentuk Plasmodium yang masuk ke tubuh manusia lewat gigitan nyamuk|Sporozoit|Merozoit|Gametosit
Bentuk Plasmodium yang menyerang sel darah merah|Merozoit|Sporozoit|Ookinet
Kelompok protozoa yang tidak memiliki alat gerak khusus|Sporozoa|Ciliata|Rhizopoda
Genus protista penyebab penyakit tidur|Trypanosoma|Plasmodium|Toxoplasma
Lalat penular penyakit tidur di Afrika|Tsetse|Buah|Rumah
Genus protista yang dapat ditularkan melalui kotoran kucing|Toxoplasma|Giardia|Trypanosoma
Genus protozoa berflagela penyebab diare|Giardia|Toxoplasma|Plasmodium
Penyakit diare berdarah akibat Entamoeba histolytica|Disentri|Malaria|Tifus
Rongga berdenyut pengatur kadar air pada protozoa disebut ... kontraktil|Vakuola|Lisosom|Ribosom
Mulut sel pada Paramecium|Sitostoma|Stigma|Makronukleus
Reproduksi seksual pada Paramecium dan Spirogyra|Konjugasi|Pembelahan biner|Bertunas
Cara reproduksi aseksual Amoeba disebut ... biner|Pembelahan|Konjugasi|Fragmentasi
Protozoa laut berangka silika dengan kaki semu halus menjari|Radiolaria|Amoeba|Paramecium
Alga bersel satu yang dindingnya mengandung silika|Diatom|Spirogyra|Volvox
Zat penyusun dinding sel alga kotak|Silika|Kitin|Selulosa
Alga hijau berbentuk benang dengan kloroplas spiral|Spirogyra|Volvox|Ulva
Alga hijau yang berkoloni membentuk bola|Volvox|Spirogyra|Chlorella
Alga hijau bersel satu yang dijadikan makanan suplemen|Chlorella|Sargassum|Gelidium
Alga hijau berbentuk lembaran yang disebut selada laut|Ulva|Eucheuma|Sargassum
Alga cokelat laut yang memiliki gelembung udara|Sargassum|Ulva|Eucheuma
Alga merah yang dibudidayakan sebagai penghasil karagenan|Eucheuma|Sargassum|Ulva
Alga merah bahan pembuat agar-agar|Gelidium|Chlorella|Sargassum
Zat dari alga cokelat yang dipakai sebagai pengental es krim|Algin|Agar|Klorofil
Pigmen merah pada Rhodophyta|Fikoeritrin|Fukosantin|Klorofil
Pigmen cokelat pada Phaeophyta|Fukosantin|Fikoeritrin|Melanin
Organisme kecil yang melayang di perairan|Plankton|Nekton|Bentos
Tipe sel semua anggota protista|Eukariotik|Prokariotik|Aseluler
Tubuh alga yang tidak memiliki akar, batang, dan daun sejati|Talus|Hifa|Rimpang
Protista mirip jamur berbeda dari jamur sejati karena dinding selnya?|Selulosa|Kitin|Peptidoglikan
Paramecium termasuk kelompok?|Ciliata|Rhizopoda|Flagellata
Amoeba termasuk kelompok?|Rhizopoda|Ciliata|Sporozoa
Trypanosoma bergerak dengan?|Flagela|Silia|Kaki semu
Jumlah inti pada Paramecium?|Dua jenis inti|Tanpa inti|Banyak inti sama
Inti Paramecium yang mengatur kegiatan sehari-hari?|Makronukleus|Mikronukleus|Nukleolus
Inti Paramecium yang berperan saat konjugasi?|Mikronukleus|Makronukleus|Nukleoid
Plasmodium penyebab malaria paling berat?|P. falciparum|P. vivax|P. malariae
Inang tetap Plasmodium?|Nyamuk Anopheles|Manusia|Lalat rumah
Sporozoit pertama kali berkembang di organ?|Hati|Otak|Paru-paru
Obat malaria dari kulit pohon kina?|Kinin|Penisilin|Parasetamol
Entamoeba histolytica hidup di?|Usus manusia|Otot jantung|Kulit
Toxoplasma berbahaya terutama bagi?|Ibu hamil|Atlet|Anak laki-laki
Alga hijau disebut juga?|Chlorophyta|Rhodophyta|Phaeophyta
Alga merah disebut juga?|Rhodophyta|Chlorophyta|Chrysophyta
Alga cokelat disebut juga?|Phaeophyta|Rhodophyta|Chlorophyta
Alga keemasan disebut juga?|Chrysophyta|Phaeophyta|Chlorophyta
Tanah diatom dimanfaatkan sebagai?|Bahan penggosok|Obat batuk|Bahan tempe
Penyebab pasang merah (red tide)?|Dinoflagellata|Diatom|Spirogyra
Alga laut yang bercahaya di malam hari?|Noctiluca|Ulva|Spirogyra
Reproduksi Spirogyra selain konjugasi?|Fragmentasi|Spora terbang|Biji
Peran fitoplankton di laut?|Produsen|Pengurai|Predator
Euglena disebut mirip hewan karena?|Dapat bergerak|Punya klorofil|Punya kloroplas
Euglena disebut mirip tumbuhan karena?|Punya klorofil|Punya flagela|Dapat bergerak
Protozoa bercangkang kapur, petunjuk sumber minyak bumi?|Foraminifera|Ciliata|Sporozoa
Phytophthora infestans menyerang tanaman?|Kentang|Jagung|Kelapa
Jamur lendir termasuk kingdom?|Protista|Fungi|Monera
Lingkungan hidup protista umumnya?|Berair atau lembap|Kering|Panas ekstrem
Alga raksasa yang membentuk hutan bawah laut?|Kelp|Chlorella|Volvox
Trichomonas vaginalis menyebabkan?|Keputihan|Malaria|Penyakit tidur
Leishmania ditularkan oleh?|Lalat pasir|Nyamuk Aedes|Kutu rambut
Fukosantin dominan membuat alga tampak?|Cokelat|Merah|Biru
Ilmuwan yang mencetuskan kingdom Protista|Haeckel|Linnaeus|Ross
Penemu parasit malaria|Laveran|Linnaeus|Haeckel
Ilmuwan yang membuktikan nyamuk menularkan malaria|Ross|Haeckel|Linnaeus
Kelompok protozoa yang bergerak dengan kaki semu|Rhizopoda|Flagellata|Ciliata
Kelompok protozoa yang bergerak dengan rambut getar|Ciliata|Rhizopoda|Apicomplexa
Kelompok protozoa yang bergerak dengan bulu cambuk|Flagellata|Rhizopoda|Apicomplexa
Nama lain filum Sporozoa|Apicomplexa|Flagellata|Rhizopoda
Divisi alga hijau|Chlorophyta|Chrysophyta|Phaeophyta
Divisi alga cokelat|Phaeophyta|Rhodophyta|Pyrrophyta
Divisi alga merah|Rhodophyta|Chlorophyta|Chrysophyta
Divisi alga keemasan|Chrysophyta|Pyrrophyta|Rhodophyta
Divisi alga api|Pyrrophyta|Chlorophyta|Phaeophyta
Divisi jamur lendir plasmodial|Myxomycota|Zygomycota|Oomycota
Divisi jamur air|Oomycota|Myxomycota|Zygomycota
Bagian luar sitoplasma Amoeba yang jernih|Ektoplasma|Endoplasma|Nukleoplasma
Bagian dalam sitoplasma Amoeba yang berbutir|Endoplasma|Ektoplasma|Nukleoplasma
Genus protozoa penyebab disentri|Entamoeba|Naegleria|Trichomonas
Amoeba pemakan otak yang hidup di air tawar hangat|Naegleria|Trichomonas|Entamoeba
Genus protozoa penyebab penyakit kala-azar|Leishmania|Babesia|Entamoeba
Genus protozoa penyebab keputihan|Trichomonas|Entamoeba|Eimeria
Genus Sporozoa penyebab berak darah pada ayam|Eimeria|Trichomonas|Naegleria
Genus Sporozoa penyebab demam pada sapi yang ditularkan caplak|Babesia|Entamoeba|Eimeria
Entamoeba ... menyebabkan disentri|Histolytica|Falciparum|Gingivalis
Entamoeba ... hidup di sela gigi|Gingivalis|Histolytica|Falciparum
Entamoeba ... hidup di usus besar tanpa menimbulkan penyakit berat|Coli|Vivax|Histolytica
Amoeba bercangkang berbentuk piring|Arcella|Heliozoa|Globigerina
Amoeba bercangkang dari butiran pasir|Difflugia|Globigerina|Heliozoa
Foraminifera yang cangkangnya membentuk lumpur dasar laut|Globigerina|Heliozoa|Difflugia
Protozoa air tawar berbentuk seperti matahari|Heliozoa|Arcella|Globigerina
Unsur cangkang Foraminifera, yaitu ... karbonat|Kalsium|Natrium|Magnesium
Fosil Foraminifera menjadi petunjuk adanya ... bumi|Minyak|Panas|Air
Ciliata berbentuk terompet|Stentor|Vorticella|Didinium
Ciliata berbentuk lonceng dengan tangkai yang dapat memendek|Vorticella|Balantidium|Didinium
Ciliata pemangsa Paramecium|Didinium|Vorticella|Stylonychia
Ciliata penyebab gangguan usus pada manusia|Balantidium|Vorticella|Stentor
Ciliata yang merayap dengan rambut menyerupai kaki|Stylonychia|Didinium|Vorticella
Nama jenis Paramecium yang umum diamati|Caudatum|Viridis|Vivax
Lubang pembuangan sisa makanan pada Paramecium|Sitopige|Trikosista|Sitofaring
Kapsul pertahanan di bawah permukaan Paramecium|Trikosista|Sitopige|Sitofaring
Saluran yang melanjutkan mulut sel Paramecium|Sitofaring|Sitopige|Trikosista
Vakuola yang mencerna mangsa pada Amoeba disebut vakuola ...|Makanan|Kontraktil|Sentral
Jumlah macam inti pada Paramecium|Dua|Tujuh|Lima
Inti-inti kecil pada Ciliata|Mikronuklei|Makronuklei|Nukleolus
Pembelahan satu sel Amoeba menjadi dua disebut pembelahan ...|Biner|Berganda|Meiosis
Arah pembelahan Paramecium|Melintang|Melingkar|Membujur
Arah pembelahan Euglena|Membujur|Melingkar|Melintang
Pembelahan berganda Plasmodium di tubuh manusia|Skizogoni|Konjugasi|Sporogoni
Pembentukan sporozoit di tubuh nyamuk|Sporogoni|Konjugasi|Skizogoni
Bentuk Plasmodium yang diisap nyamuk untuk reproduksi seksual|Gametosit|Ookista|Trofozoit
Zigot Plasmodium yang dapat bergerak menembus usus nyamuk|Ookinet|Ookista|Trofozoit
Kista Plasmodium di dinding usus nyamuk|Ookista|Trofozoit|Ookinet
Bentuk Plasmodium yang makan di dalam sel darah merah|Trofozoit|Ookinet|Gametosit
Organ manusia yang pertama diserang sporozoit|Hati|Kulit|Otak
Sel darah yang dihancurkan Plasmodium|Eritrosit|Leukosit|Trombosit
Plasmodium ... menyebabkan demam setiap 72 jam|Malariae|Gambiense|Falciparum
Plasmodium ... menyebabkan malaria tropika yang paling berbahaya|Falciparum|Malariae|Gambiense
Plasmodium ... menyebabkan malaria tertiana|Vivax|Falciparum|Malariae
Plasmodium ... menyebabkan malaria tertiana ringan|Ovale|Falciparum|Malariae
Malaria dengan demam setiap 48 jam|Tertiana|Kuartana|Tropika
Malaria dengan demam setiap 72 jam|Kuartana|Tertiana|Tropika
Malaria paling berat akibat Plasmodium falciparum|Tropika|Kuartana|Tertiana
Penyakit limpa akibat Leishmania donovani|Kala-azar|Surra|Chagas
Penyakit kuda dan sapi akibat Trypanosoma evansi|Surra|Kala-azar|Chagas
Penyakit di Amerika Selatan yang ditularkan kutu penggigit|Chagas|Kala-azar|Surra
Trypanosoma ... menyebabkan penyakit Chagas|Cruzi|Evansi|Gambiense
Trypanosoma ... menyebabkan penyakit tidur di Afrika Barat|Gambiense|Cruzi|Evansi
Trypanosoma ... menyebabkan penyakit surra pada ternak|Evansi|Gambiense|Cruzi
Serangga yang ususnya dihuni Trichonympha|Rayap|Lebah|Belalang
Zat kayu yang dicerna flagelata di usus rayap|Selulosa|Keratin|Kitin
Hewan yang menjadi inang utama Toxoplasma gondii|Kucing|Ayam|Ikan
Toxoplasma berbahaya bagi ibu hamil karena dapat merusak ...|Janin|Rambut|Gigi
Ilmu yang mempelajari alga|Fikologi|Mikologi|Virologi
Pigmen yang dimiliki semua alga|Klorofil|Fikosianin|Hemoglobin
Pigmen biru pada sebagian alga merah|Fikosianin|Klorofil|Hemoglobin
Pigmen jingga pada alga keemasan|Karoten|Fikosianin|Xantofil
Pigmen kuning pada alga|Xantofil|Fikosianin|Karoten
Tempat penyimpanan pati di kloroplas alga hijau|Pirenoid|Stigma|Pelikel
Cadangan makanan alga hijau|Amilum|Laminarin|Glikogen
Cadangan makanan alga cokelat|Laminarin|Glikogen|Amilum
Cadangan makanan Euglena|Paramilon|Laminarin|Glikogen
Cadangan makanan alga merah disebut pati ...|Floridean|Jagung|Resisten
Alga hijau bersel satu dengan dua flagela adalah ...monas|Chlamydo|Tricho|Pseudo
Bentuk kloroplas Spirogyra|Spiral|Mangkuk|Jala
Bentuk kloroplas Chlamydomonas|Mangkuk|Jala|Spiral
Bentuk kloroplas Oedogonium|Jala|Mangkuk|Spiral
Alga hijau berbentuk benang dengan kloroplas seperti jala|Oedogonium|Chara|Cladophora
Alga hijau berbentuk benang yang bercabang|Cladophora|Oedogonium|Chara
Alga hijau yang bentuknya mirip tumbuhan tingkat tinggi|Chara|Oedogonium|Codium
Alga hijau laut yang dimakan sebagai anggur laut|Caulerpa|Chara|Oedogonium
Alga hijau laut bercabang seperti jari yang lunak|Codium|Caulerpa|Oedogonium
Alga hijau berbentuk benang yang tidak bercabang|Ulothrix|Scenedesmus|Pediastrum
Alga hijau berkoloni empat sel yang berjajar|Scenedesmus|Gonium|Pediastrum
Alga hijau bersel satu dengan lekukan di tengah|Cosmarium|Pediastrum|Gonium
Alga hijau berkoloni pipih seperti bintang|Pediastrum|Gonium|Scenedesmus
Alga hijau berkoloni 4 sampai 16 sel berbentuk lempeng|Gonium|Pediastrum|Ulothrix
Alga cokelat yang hidup menempel di batu pantai|Fucus|Macrocystis|Laminaria
Alga cokelat besar yang dimakan sebagai kombu|Laminaria|Padina|Macrocystis
Alga cokelat raksasa pembentuk hutan bawah laut|Macrocystis|Laminaria|Turbinaria
Alga cokelat laut dengan talus menyerupai corong|Turbinaria|Laminaria|Fucus
Alga cokelat yang berbentuk kipas|Padina|Laminaria|Macrocystis
Sebutan hutan alga cokelat raksasa|Kelp|Lamun|Mangrove
Alga merah bahan pembuat nori|Porphyra|Gracilaria|Corallina
Alga merah penghasil agar yang dibudidayakan di tambak|Gracilaria|Corallina|Porphyra
Alga merah berkapur|Corallina|Gracilaria|Porphyra
Lembaran rumput laut pembungkus sushi|Nori|Karagenan|Agar
Bahan makanan kenyal yang dibuat dari Gelidium|Agar|Karagenan|Nori
Zat pengental dari Eucheuma|Karagenan|Agar|Nori
Diatom berbentuk seperti perahu|Navicula|Volvox|Pinnularia
Diatom bersel satu dengan garis menyirip|Pinnularia|Navicula|Volvox
Tanah hasil timbunan cangkang diatom|Diatomit|Gambut|Lempung
Bahan peledak yang memakai tanah diatom sebagai penyerap|Dinamit|Kaca|Semen
Tutup kotak pada dinding diatom|Epiteka|Frustula|Hipoteka
Bagian bawah kotak pada dinding diatom|Hipoteka|Epiteka|Frustula
Cangkang silika pada diatom|Frustula|Epiteka|Hipoteka
Diatom disebut juga ganggang ...|Kotak|Benang|Hijau
Dinoflagelata yang membuat laut bercahaya pada malam hari|Noctiluca|Gonyaulax|Ceratium
Dinoflagelata yang memiliki tanduk|Ceratium|Noctiluca|Gonyaulax
Dinoflagelata beracun penyebab pasang merah|Gonyaulax|Ceratium|Noctiluca
Dinoflagelata berpelat selulosa di air tawar dan laut|Peridinium|Ulva|Spirogyra
Ledakan populasi dinoflagelata menimbulkan pasang ...|Merah|Hitam|Hijau
Hewan laut yang menjadi beracun saat pasang merah|Kerang|Paus|Penyu
Bioluminesensi adalah kemampuan menghasilkan ...|Cahaya|Suara|Listrik
Zooxanthellae bersimbiosis dengan hewan ...|Karang|Siput darat|Udang
Alat pelekat alga cokelat pada batu|Holdfast|Stipe|Blade
Bagian mirip batang pada alga cokelat|Stipe|Holdfast|Blade
Istilah asing bagian mirip daun pada kelp|Blade|Stipe|Holdfast
Bagian mirip akar tempat melekatnya alga|Rizoid|Flagela|Stigma
Spora alga yang dapat bergerak|Zoospora|Zigospora|Konidia
Hasil konjugasi pada Spirogyra|Zigospora|Konidia|Zoospora
Alat kelamin betina pada alga|Oogonium|Anteridium|Sporangium
Alat kelamin jantan pada alga|Anteridium|Oogonium|Sporangium
Reproduksi aseksual Spirogyra dengan pemutusan benang|Fragmentasi|Konjugasi|Oogami
Peleburan dua gamet yang sama bentuk dan ukuran|Isogami|Oogami|Anisogami
Peleburan dua gamet yang berbeda ukuran|Anisogami|Isogami|Oogami
Peleburan sperma kecil dengan sel telur besar pada alga|Oogami|Isogami|Anisogami
Peran alga dalam rantai makanan di perairan|Produsen|Karnivora|Pengurai
Alga mikroskopis yang melayang disebut ...plankton|Fito|Zoo|Bakterio
Protozoa yang melayang di air disebut ...plankton|Zoo|Bakterio|Fito
Ledakan pertumbuhan alga di perairan|Blooming|Abrasi|Eutrofikasi
Penyuburan air oleh pupuk yang memicu ledakan alga|Eutrofikasi|Abrasi|Blooming
Genus jamur air penyebab bercak kapas pada ikan|Saprolegnia|Plasmopara|Pythium
Jamur air yang menyerang daun anggur|Plasmopara|Pythium|Saprolegnia
Jamur air penyebab rebah pada semai|Pythium|Saprolegnia|Plasmopara
Phytophthora ... menyebabkan busuk pada kentang|Infestans|Caudatum|Vivax
Tanaman yang diserang Phytophthora infestans|Kentang|Padi|Kelapa
Genus jamur lendir kuning|Physarum|Pythium|Saprolegnia
Myxomycota disebut jamur ...|Lendir|Roti|Payung
Sifat Amoeba yang memakan organisme lain|Heterotrof|Autotrof|Miksotrof
Sifat alga yang dapat membuat makanannya sendiri|Autotrof|Miksotrof|Heterotrof
Sifat Euglena yang dapat berfotosintesis dan juga memakan zat organik|Miksotrof|Autotrof|Heterotrof
Bentuk Entamoeba yang tahan di lingkungan kering|Kista|Trofozoit|Gametosit
Rendaman ... sering dipakai untuk membiakkan Paramecium|Jerami|Pasir|Garam
Cara Amoeba menelan makanan|Fagositosis|Fotosintesis|Eksositosis
Ciri tubuh sebagian besar protozoa|Uniseluler|Multiseluler|Aseluler
Euglena ... adalah jenis yang berwarna hijau|Viridis|Caudatum|Proteus
Bentuk tunggal bulu cambuk|Flagelum|Pilus|Silium
Protozoa di usus rayap berperan sebagai ... mutualistik|Simbion|Predator|Parasit` },

  { id: 'monera', nama: 'Kingdom Monera', ikon: '🧫', soal: `
Organisme bersel satu tanpa membran inti|Bakteri|Amoeba|Ragi
Tipe sel yang dimiliki semua anggota Monera|Prokariotik|Eukariotik|Aseluler
Daerah tempat DNA berada pada sel bakteri|Nukleoid|Nukleus|Mesosom
DNA kecil berbentuk lingkaran di luar kromosom bakteri|Plasmid|Kapsul|Endospora
Lapisan lendir pelindung di luar dinding sel bakteri|Kapsul|Pili|Plasmid
Rambut halus untuk melekat dan bertukar DNA|Pili|Flagela|Kapsul
Alat gerak bakteri|Flagela|Pili|Pseudopodia
Struktur tempat sintesis protein pada sel bakteri|Ribosom|Mesosom|Nukleoid
Lekukan ke dalam pada membran sel bakteri|Mesosom|Ribosom|Plasmid
Bentuk bakteri seperti bola|Kokus|Basilus|Vibrio
Bentuk bakteri seperti batang|Basilus|Kokus|Spiral
Bentuk bakteri yang berpilin|Spiral|Kokus|Basilus
Bentuk bakteri seperti koma|Vibrio|Kokus|Spiral
Pewarnaan yang membedakan bakteri berdasarkan dinding selnya|Gram|Iodin|Biuret
Warna bakteri Gram positif setelah pewarnaan|Ungu|Merah|Hijau
Warna bakteri Gram negatif setelah pewarnaan|Merah|Ungu|Biru
Struktur tahan panas untuk bertahan di lingkungan buruk|Endospora|Konidia|Kapsul
Pemindahan DNA antarbakteri melalui jembatan sel|Konjugasi|Transduksi|Transformasi
Pemindahan DNA bakteri dengan perantara virus|Transduksi|Konjugasi|Transformasi
Kumpulan bakteri yang tampak pada media biakan|Koloni|Jaringan|Miselium
Sebutan bakteri yang memerlukan oksigen|Aerob|Anaerob|Autotrof
Sebutan bakteri yang dapat hidup tanpa oksigen|Anaerob|Aerob|Fototrof
Sebutan bakteri yang membuat makanannya sendiri|Autotrof|Heterotrof|Saprofit
Sebutan mikroorganisme penyebab penyakit|Patogen|Probiotik|Pengurai
Kelompok prokariotik yang banyak hidup di lingkungan ekstrem|Archaea|Sianobakteri|Protozoa
Kelompok Archaea penghasil gas metana|Metanogen|Halofil|Termofil
Kelompok Archaea yang hidup di tempat berkadar garam tinggi|Halofil|Metanogen|Termofil
Kelompok prokariotik yang hidup di tempat bersuhu tinggi|Termofil|Halofil|Psikrofil
Sianobakteri pengikat nitrogen yang hidup bersama Azolla|Anabaena|Spirulina|Rhizobium
Sel khusus pengikat nitrogen pada sianobakteri|Heterokista|Endospora|Akinet
Sianobakteri yang dijadikan makanan kaya protein|Spirulina|Anabaena|Rhizobium
Bakteri pengikat nitrogen pada bintil akar kacang-kacangan|Rhizobium|Anabaena|Azotobacter
Minuman susu hasil fermentasi Lactobacillus bulgaricus|Yoghurt|Tempe|Kecap
Hasil fermentasi air kelapa oleh Acetobacter xylinum disebut ... de coco|Nata|Agar|Selai
Penyakit diare berat akibat Vibrio cholerae|Kolera|Tifus|Tetanus
Penyakit demam akibat Salmonella typhi|Tifus|Kolera|Lepra
Penyakit kejang otot akibat Clostridium tetani|Tetanus|Tifus|Sifilis
Nama lain penyakit kusta|Lepra|Sifilis|Tetanus
Penyakit menular seksual akibat Treponema pallidum|Sifilis|Lepra|Kolera
Obat untuk membunuh atau menghambat pertumbuhan bakteri|Antibiotik|Antivirus|Antihistamin
Proses memusnahkan semua mikroorganisme pada alat|Sterilisasi|Fermentasi|Inokulasi
Bahan pemadat pada media biakan bakteri|Agar|Pati|Minyak
Ilmuwan Jerman penemu bakteri penyebab TBC|Koch|Pasteur|Fleming
Penyusun dinding sel bakteri?|Peptidoglikan|Selulosa|Kitin
Bakteri berkembang biak dengan?|Pembelahan biner|Spora bunga|Bertelur
Bakteri dengan satu flagela di salah satu ujung?|Monotrik|Peritrik|Atrik
Bakteri dengan flagela di seluruh permukaan?|Peritrik|Monotrik|Lofotrik
Bakteri tanpa flagela disebut?|Atrik|Amfitrik|Peritrik
Bola bakteri berderet seperti rantai?|Streptokokus|Stafilokokus|Diplokokus
Bola bakteri bergerombol seperti anggur?|Stafilokokus|Streptokokus|Diplokokus
Bola bakteri berpasangan dua-dua?|Diplokokus|Stafilokokus|Sarkina
Dinding peptidoglikan tebal dimiliki bakteri?|Gram positif|Gram negatif|Tanpa dinding
Pengambilan DNA bebas dari lingkungan oleh bakteri?|Transformasi|Konjugasi|Transduksi
Bakteri yang membantu pembuatan yoghurt?|Lactobacillus bulgaricus|Escherichia coli|Vibrio cholerae
Bakteri di usus besar yang membantu membentuk vitamin K?|Escherichia coli|Salmonella typhi|Clostridium tetani
Bakteri penyebab TBC?|Mycobacterium tuberculosis|Treponema pallidum|Vibrio cholerae
Bakteri penyebab botulisme pada makanan kaleng?|Clostridium botulinum|Lactobacillus casei|Rhizobium
Bakteri penyebab antraks?|Bacillus anthracis|Bacillus subtilis|Escherichia coli
Bakteri yang mengubah amonia menjadi nitrit?|Nitrosomonas|Nitrobacter|Rhizobium
Bakteri yang mengubah nitrit menjadi nitrat?|Nitrobacter|Nitrosomonas|Pseudomonas
Bakteri penghasil insulin manusia lewat rekayasa genetika?|Escherichia coli|Salmonella typhi|Nitrobacter
Bakteri penghasil antibiotik streptomisin?|Streptomyces griseus|Vibrio cholerae|Clostridium tetani
Bakteri tanah untuk pestisida hayati?|Bacillus thuringiensis|Mycobacterium leprae|Salmonella typhi
Pemanasan susu untuk membunuh kuman?|Pasteurisasi|Fermentasi|Sentrifugasi
Alat sterilisasi dengan uap bertekanan?|Autoklaf|Inkubator|Mikroskop
Sianobakteri dapat berfotosintesis karena memiliki?|Klorofil|Kloroplas|Mitokondria
Nama lama sianobakteri?|Ganggang hijau biru|Ganggang cokelat|Ganggang merah
Dinding sel Archaea tidak mengandung?|Peptidoglikan|Protein|Polisakarida
Bakteri yang memakai energi dari reaksi kimia?|Kemoautotrof|Fotoautotrof|Parasit
Bakteri yang memakai energi cahaya?|Fotoautotrof|Kemoautotrof|Saprofit
Fase pertumbuhan bakteri paling cepat?|Fase log|Fase lag|Fase kematian
Fase bakteri menyesuaikan diri dengan media?|Fase lag|Fase log|Fase stasioner
Penemu antibiotik penisilin?|Alexander Fleming|Robert Koch|Louis Pasteur
Kebal antibiotik karena minum obat sembarangan disebut?|Resistensi|Imunisasi|Alergi
Escherichia coli dalam air menandakan pencemaran?|Tinja|Logam berat|Minyak
Bakteri memperbanyak diri dengan pembelahan ...|Biner|Meiosis|Bertunas
Jumlah sel pada tubuh bakteri|Satu|Dua|Banyak
Orang yang pertama melihat bakteri dengan mikroskop|Leeuwenhoek|Ehrenberg|Fleming
Ilmuwan yang menemukan cara mengawetkan susu dengan pemanasan|Pasteur|Leeuwenhoek|Hansen
Penemu antibiotik pertama|Fleming|Pasteur|Hansen
Penemu bakteri penyebab kusta|Hansen|Leeuwenhoek|Ehrenberg
Ilmuwan yang memperkenalkan istilah bakteri|Ehrenberg|Leeuwenhoek|Pasteur
Ilmuwan yang memisahkan Archaea dari bakteri|Woese|Griffith|Pasteur
Ilmuwan yang menemukan transformasi pada bakteri|Griffith|Woese|Pasteur
Nama lain peptidoglikan pada dinding bakteri|Murein|Lignin|Kitin
Peptidoglikan menyusun ... sel bakteri|Dinding|Ribosom|Inti
Lapisan yang mengatur keluar masuk zat pada sel bakteri|Membran|Kapsul|Sitoplasma
Cairan tempat ribosom bakteri berada|Sitoplasma|Membran|Kapsul
Kapsul bakteri tersusun atas lapisan ...|Lendir|Kapur|Silika
Rambut pendek bakteri untuk menempel pada permukaan|Fimbria|Kapsul|Flagela
Struktur berpigmen pada bakteri hijau untuk fotosintesis|Klorosom|Lisosom|Kromatofor
Struktur berpigmen pada bakteri ungu|Kromatofor|Klorosom|Lisosom
Vakuola yang membuat bakteri air mengapung disebut vakuola ...|Gas|Makanan|Kontraktil
Bakteri dengan flagela di kedua ujung|Amfitrik|Lofotrik|Peritrik
Bakteri dengan seberkas flagela di satu ujung|Lofotrik|Monotrik|Amfitrik
Bakteri yang tidak memiliki flagela|Atrik|Monotrik|Lofotrik
Bakteri bulat yang hidup sendiri-sendiri|Monokokus|Diplokokus|Sarkina
Bakteri bulat yang berpasangan|Diplokokus|Sarkina|Monokokus
Bakteri bulat yang membentuk kubus delapan sel|Sarkina|Tetrakokus|Monokokus
Bakteri bulat yang berkelompok empat|Tetrakokus|Monokokus|Diplokokus
Bakteri bulat yang membentuk rantai disebut ...kokus|Strepto|Diplo|Stafilo
Bakteri bulat yang bergerombol seperti anggur disebut ...kokus|Stafilo|Diplo|Strepto
Bakteri batang yang berpasangan|Diplobasil|Spiroketa|Spirilum
Bakteri berpilin yang tubuhnya lentur|Spiroketa|Spirilum|Diplobasil
Bakteri berpilin yang tubuhnya kaku|Spirilum|Diplobasil|Spiroketa
Bentuk bakteri Escherichia coli|Batang|Koma|Bola
Bentuk bakteri penyebab kolera|Koma|Batang|Bola
Genus bakteri usus yang membantu membentuk vitamin K|Escherichia|Yersinia|Clostridium
Genus bakteri penyebab demam tifoid|Salmonella|Yersinia|Clostridium
Genus bakteri penyebab disentri basiler|Shigella|Clostridium|Escherichia
Genus bakteri anaerob penyebab tetanus dan botulisme|Clostridium|Yersinia|Salmonella
Genus bakteri penyebab pes|Yersinia|Shigella|Clostridium
Escherichia ... menjadi petunjuk pencemaran tinja pada air|Coli|Aureus|Pylori
Helicobacter ... menyebabkan tukak lambung|Pylori|Aureus|Mutans
Staphylococcus ... menyebabkan bisul|Aureus|Coli|Mutans
Streptococcus ... menyebabkan gigi berlubang|Mutans|Pylori|Coli
Keracunan makanan kaleng akibat Clostridium botulinum|Botulisme|Gonore|Antraks
Penyakit tenggorokan akibat Corynebacterium|Difteri|Meningitis|Botulisme
Radang paru-paru akibat Streptococcus|Pneumonia|Gonore|Botulisme
Penyakit akibat Yersinia pestis yang ditularkan kutu tikus|Pes|Antraks|Meningitis
Penyakit sapi akibat Bacillus yang dapat menular ke manusia|Antraks|Botulisme|Difteri
Radang selaput otak yang dapat disebabkan Neisseria|Meningitis|Pes|Difteri
Penyakit kencing nanah akibat bakteri diplokokus|Gonore|Meningitis|Antraks
Clostridium ... tumbuh pada makanan kaleng rusak|Botulinum|Pertusis|Anthracis
Clostridium ... masuk melalui luka kotor|Tetani|Anthracis|Pertusis
Bordetella ... menyebabkan batuk rejan|Pertusis|Anthracis|Botulinum
Bacillus ... menyebabkan antraks|Anthracis|Botulinum|Tetani
Bacillus ... adalah bakteri jerami yang tidak berbahaya|Subtilis|Anthracis|Cereus
Genus bakteri penyebab gonore|Neisseria|Bacillus|Treponema
Genus bakteri penyebab sifilis|Treponema|Neisseria|Chlamydia
Genus bakteri dari air kencing tikus|Leptospira|Neisseria|Bacillus
Genus bakteri sangat kecil penyebab trakoma mata|Chlamydia|Neisseria|Rickettsia
Genus bakteri parasit intrasel penyebab tifus epidemik|Rickettsia|Leptospira|Neisseria
Genus bakteri berbentuk batang penghasil endospora|Bacillus|Neisseria|Leptospira
Hewan penular leptospirosis|Tikus|Ayam|Ikan
Leptospirosis sering muncul setelah bencana ...|Banjir|Longsor|Gempa
TBC disebabkan oleh ...bacterium tuberculosis|Myco|Lacto|Aceto
Benjolan bernanah akibat Staphylococcus|Bisul|Karies|Trakoma
Gigi berlubang akibat asam dari bakteri|Karies|Bisul|Trakoma
Infeksi mata akibat Chlamydia|Trakoma|Karies|Bisul
Bakteri terkecil yang tidak memiliki dinding sel|Mikoplasma|Spiroketa|Basilus
Penyakit akibat Borrelia yang ditularkan caplak|Lyme|Pes|Tifus
Bakteri pembuat yoghurt termasuk genus ...bacillus|Lacto|Aceto|Rhizo
Pembuat cuka adalah bakteri ...bacter aceti|Aceto|Rhizo|Lacto
Asam yang membuat yoghurt terasa masam|Laktat|Sitrat|Asetat
Lactobacillus ... dipakai pada minuman probiotik|Casei|Tetani|Aureus
Bakteri baik yang menyehatkan usus|Probiotik|Parasit|Patogen
Minuman susu fermentasi oleh bakteri dan ragi|Kefir|Keju|Cuka
Makanan dari susu yang digumpalkan bakteri asam laktat|Keju|Kimchi|Cuka
Sayuran fermentasi khas Korea oleh bakteri asam laktat|Kimchi|Kefir|Cuka
Bumbu udang hasil fermentasi bakteri|Terasi|Keju|Kimchi
Asam asetat hasil kerja Acetobacter|Cuka|Kimchi|Terasi
Antibiotik yang dihasilkan Streptomyces aureofaciens|Tetrasiklin|Penisilin|Eritromisin
Antibiotik yang dihasilkan Streptomyces erythreus|Eritromisin|Penisilin|Tetrasiklin
Sebutan bakteri yang kebal antibiotik|Resisten|Patogen|Sensitif
Hormon manusia yang diproduksi bakteri rekayasa genetika|Insulin|Klorofil|Auksin
Bahan bakar hasil kerja bakteri metanogen pada kotoran ternak|Biogas|Kompos|Bensin
Pupuk hasil penguraian sampah organik oleh bakteri|Kompos|Bensin|Biogas
Gas yang dihasilkan bakteri pembusuk di rawa|Metana|Oksigen|Helium
Genus bakteri yang dapat menguraikan tumpahan minyak|Pseudomonas|Treponema|Lactobacillus
Bakteri pemisah logam dari bijih adalah ...bacillus ferrooxidans|Thio|Lacto|Strepto
Logam yang dipisahkan dari bijih dengan bantuan bakteri|Tembaga|Aluminium foil|Kaca
Bakteri pengikat nitrogen yang hidup bebas di tanah|Azotobacter|Nitrobacter|Nitrosomonas
Bakteri pengubah amonia menjadi nitrit adalah ...monas|Nitroso|Azoto|Pseudo
Pengubahan amonia menjadi nitrat oleh bakteri|Nitrifikasi|Denitrifikasi|Fermentasi
Gas udara yang diikat Rhizobium|Nitrogen|Oksigen|Hidrogen
Tanaman yang akarnya bersimbiosis dengan Rhizobium|Kedelai|Jagung|Padi
Tonjolan akar tempat Rhizobium hidup|Bintil|Umbi|Rizoid
Bentuk nitrogen yang paling mudah diserap tumbuhan|Nitrat|Gas nitrogen|Nitrit
Senyawa hasil kerja Nitrosomonas|Nitrit|Nitrat|Gas nitrogen
Peran bakteri yang menguraikan bangkai|Dekomposer|Predator|Produsen
Sebutan bakteri yang hidup dari sisa organisme|Saprofit|Parasit|Autotrof
Sebutan bakteri yang merugikan inangnya|Parasit|Autotrof|Saprofit
Sebutan bakteri yang memperoleh makanan dari organisme lain|Heterotrof|Autotrof|Fotoautotrof
Bakteri yang memakai energi cahaya disebut ...autotrof|Foto|Kemo|Hetero
Bakteri yang memakai energi reaksi kimia disebut ...autotrof|Kemo|Hetero|Foto
Bakteri yang dapat hidup dengan atau tanpa oksigen disebut anaerob ...|Fakultatif|Obligat|Aerotoleran
Bakteri yang mati bila terkena oksigen disebut anaerob ...|Obligat|Fakultatif|Aerotoleran
Bakteri yang memerlukan sedikit oksigen disebut ...aerofil|Mikro|Hiper|Makro
Bakteri penyuka suhu dingin|Psikrofil|Mesofil|Asidofil
Bakteri penyuka suhu sedang|Mesofil|Asidofil|Psikrofil
Bakteri penyuka lingkungan asam|Asidofil|Mesofil|Psikrofil
Bakteri penyuka lingkungan basa|Alkalifil|Mesofil|Asidofil
Alga hijau biru disebut ...bacteria|Cyano|Myco|Purpureo
Pigmen biru pada alga hijau biru|Fikosianin|Klorofil|Fikoeritrin
Pigmen hijau pada sianobakteri|Klorofil|Fikosianin|Fikoeritrin
Sianobakteri berbentuk benang yang berkoloni dalam lendir|Nostoc|Chroococcus|Rivularia
Sianobakteri bersel satu yang berselubung lendir|Chroococcus|Nostoc|Microcystis
Sianobakteri berbentuk cambuk di batu perairan|Rivularia|Nostoc|Chroococcus
Sianobakteri beracun penyebab ledakan alga di danau|Microcystis|Nostoc|Rivularia
Sianobakteri bersel satu yang hidup di batu lembap|Gloeocapsa|Nostoc|Rivularia
Spora istirahat pada sianobakteri|Akinet|Hormogonium|Trikom
Potongan benang sianobakteri yang tumbuh menjadi individu baru|Hormogonium|Trikom|Akinet
Deretan sel berbentuk benang pada sianobakteri|Trikom|Hormogonium|Akinet
Reproduksi sianobakteri dengan pemutusan benang|Fragmentasi|Bertunas|Konjugasi
Batuan berlapis yang dibentuk sianobakteri purba|Stromatolit|Marmer|Granit
Gas hasil fotosintesis sianobakteri yang mengubah atmosfer purba|Oksigen|Metana|Amonia
Paku air tempat hidup Anabaena|Azolla|Lumut|Teratai
Anabaena azollae hidup pada tumbuhan ... air|Paku|Lumut|Rumput
Halofil hidup di tempat yang tinggi kadar ...nya|Garam|Gula|Oksigen
Termoasidofil hidup di tempat ... dan asam|Panas|Kering|Dingin
Tempat bersuhu tinggi di gunung api yang dihuni termofil|Kawah|Gletser|Rawa
Habitat metanogen selain saluran pencernaan ternak|Rawa|Gletser|Kawah
Bagian lambung sapi yang dihuni metanogen|Rumen|Omasum|Paru-paru
Genus Archaea penyuka panas dan asam|Sulfolobus|Methanobacterium|Halobacterium
Archaea banyak hidup di lingkungan yang ...|Ekstrem|Sejuk|Steril
Alat pensterilan dengan uap bertekanan|Otoklaf|Sentrifuge|Inkubator
Alat penumbuh bakteri pada suhu tetap|Inkubator|Otoklaf|Sentrifuge
Cawan tempat membiakkan bakteri|Petri|Porselen|Uap
Kawat pemindah bakteri|Ose|Bunsen|Pipet
Pembakar untuk mensterilkan kawat ose|Bunsen|Pipet|Ose
Media cair dari sari daging untuk menumbuhkan bakteri|Kaldu|Pasir|Minyak
Teknik kerja yang bebas pencemaran mikroorganisme|Aseptik|Manual|Septik
Pewarna ungu pada pewarnaan Gram disebut ... violet|Kristal|Metilen|Benedict
Larutan penguat warna pada pewarnaan Gram|Iodin|Safranin|Alkohol
Pewarna penutup berwarna merah pada pewarnaan Gram|Safranin|Alkohol|Iodin
Larutan peluntur pada pewarnaan Gram|Alkohol|Safranin|Iodin
Bakteri dengan peptidoglikan tebal disebut Gram ...|Positif|Negatif|Netral
Bakteri dengan peptidoglikan tipis disebut Gram ...|Negatif|Positif|Netral
Racun yang dihasilkan bakteri|Toksin|Antibodi|Vaksin
Racun yang dilepaskan bakteri ke luar sel|Eksotoksin|Antitoksin|Endotoksin
Racun pada dinding bakteri Gram negatif yang lepas saat sel mati|Endotoksin|Antitoksin|Eksotoksin
Zat pembunuh kuman pada kulit|Antiseptik|Antibiotik|Disinfektan
Zat pembunuh kuman pada benda mati|Disinfektan|Antiseptik|Antibiotik
Bahan untuk mencegah penyakit bakteri seperti TBC dan tetanus|Vaksin|Vitamin|Hormon
Vaksin pencegah TBC|BCG|MMR|DPT
Vaksin pencegah difteri, pertusis, dan tetanus|DPT|MMR|BCG
Pengawetan ikan dengan garam agar bakteri tidak tumbuh|Pengasinan|Pengeringan|Pembekuan
Pengawetan dengan mengurangi kadar air|Pengeringan|Pembekuan|Pengasinan` },

  { id: 'reproduksi', nama: 'Sistem reproduksi', ikon: '👶', soal: `
Organ penghasil sperma|Testis|Prostat|Epididimis
Kantong pembungkus testis|Skrotum|Uretra|Prostat
Tempat pematangan dan penyimpanan sementara sperma|Epididimis|Uretra|Vesikula seminalis
Saluran keluarnya semen dan urine pada laki-laki|Uretra|Ureter|Vas deferens
Kelenjar penghasil cairan basa yang mengelilingi pangkal uretra laki-laki|Prostat|Testis|Epididimis
Campuran sperma dan cairan kelenjar kelamin|Semen|Urine|Limfe
Sel kelamin jantan|Sperma|Ovum|Zigot
Bagian kepala sperma yang berisi enzim penembus sel telur|Akrosom|Ekor|Mitokondria
Hormon utama pada laki-laki|Testosteron|Estrogen|Prolaktin
Sel penghasil hormon kelamin di dalam testis|Leydig|Sertoli|Granulosa
Sel yang memberi makan sperma yang sedang berkembang|Sertoli|Leydig|Schwann
Organ penghasil sel telur|Ovarium|Uterus|Oviduk
Sel kelamin betina|Ovum|Sperma|Zigot
Nama lain tuba fallopi|Oviduk|Serviks|Uterus
Jumbai penangkap sel telur di ujung tuba fallopi|Fimbria|Serviks|Endometrium
Nama ilmiah rahim|Uterus|Ovarium|Vagina
Leher rahim|Serviks|Fimbria|Oviduk
Saluran yang menjadi jalan lahir bayi|Vagina|Uretra|Oviduk
Lapisan dinding rahim yang luruh saat haid|Endometrium|Miometrium|Amnion
Lapisan otot dinding rahim|Miometrium|Endometrium|Korion
Kantong di ovarium tempat berkembangnya sel telur|Folikel|Fimbria|Plasenta
Peristiwa lepasnya sel telur dari ovarium|Ovulasi|Menstruasi|Implantasi
Peristiwa luruhnya dinding rahim setiap bulan|Menstruasi|Ovulasi|Fertilisasi
Hormon pembentuk ciri kelamin sekunder perempuan|Estrogen|Testosteron|Oksitosin
Hormon yang mempertahankan ketebalan dinding rahim|Progesteron|Oksitosin|Testosteron
Peleburan sperma dan sel telur|Fertilisasi|Ovulasi|Implantasi
Sel hasil pembuahan|Zigot|Morula|Gastrula
Tahap embrio berupa bola sel padat|Morula|Blastula|Gastrula
Tahap embrio berupa bola sel berongga|Blastula|Morula|Zigot
Tahap embrio saat lapisan-lapisan jaringan terbentuk|Gastrula|Morula|Zigot
Menempelnya embrio pada dinding rahim|Implantasi|Ovulasi|Fertilisasi
Calon bayi sampai usia sekitar delapan minggu|Embrio|Janin|Ovum
Calon bayi sejak usia sekitar sembilan minggu|Janin|Embrio|Zigot
Tempat pertukaran zat antara ibu dan calon bayi|Plasenta|Amnion|Ovarium
Selaput berisi cairan ketuban|Amnion|Korion|Endometrium
Selaput terluar embrio yang ikut membentuk plasenta|Korion|Amnion|Miometrium
Hormon yang merangsang kontraksi rahim saat persalinan|Oksitosin|Progesteron|Prolaktin
Hormon yang merangsang pembentukan air susu|Prolaktin|Oksitosin|Testosteron
Air susu pertama yang kaya antibodi|Kolostrum|Ketuban|Lendir
Masa ketika organ kelamin mulai matang|Pubertas|Menopause|Balita
Kontrasepsi mantap laki-laki dengan memotong saluran sperma|Vasektomi|Tubektomi|Histerektomi
Kontrasepsi mantap perempuan dengan memotong atau mengikat oviduk|Tubektomi|Vasektomi|Sunat
Penyakit menular seksual yang disebut kencing nanah|Gonore|Sifilis|Herpes
Berhentinya haid secara permanen|Menopause|Pubertas|Ovulasi
Pembentukan sperma disebut?|Spermatogenesis|Oogenesis|Ovulasi
Pembentukan sel telur disebut?|Oogenesis|Spermatogenesis|Embriogenesis
Tempat pembentukan sperma di testis?|Tubulus seminiferus|Vas deferens|Uretra
Saluran sperma dari epididimis?|Vas deferens|Ureter|Oviduk
Satu spermatosit primer menghasilkan berapa sperma?|4|1|2
Satu oosit primer menghasilkan berapa ovum fungsional?|1|2|4
Jumlah kromosom sperma manusia?|23|46|22
Tempat pembuahan biasanya terjadi?|Oviduk|Rahim|Vagina
Tempat janin berkembang?|Rahim|Ovarium|Oviduk
Lama kehamilan manusia sekitar?|38-40 minggu|20 minggu|52 minggu
Folikel yang sudah melepas sel telur menjadi?|Korpus luteum|Plasenta|Zigot
Korpus luteum menghasilkan hormon?|Progesteron|Oksitosin|Testosteron
Hormon yang memicu ovulasi?|LH|Prolaktin|Oksitosin
Hormon yang merangsang perkembangan folikel?|FSH|HCG|ADH
Hormon yang dideteksi pada tes kehamilan?|HCG|FSH|LH
FSH dan LH dihasilkan kelenjar?|Hipofisis|Tiroid|Adrenal
Siklus haid rata-rata berlangsung?|28 hari|7 hari|60 hari
Pada siklus 28 hari, ovulasi terjadi sekitar hari ke-?|14|1|27
Penghubung janin dengan plasenta?|Tali pusar|Oviduk|Serviks
Fungsi cairan ketuban?|Pelindung benturan|Memberi oksigen|Membuat hormon
Bagian sperma penghasil energi untuk bergerak?|Bagian tengah|Akrosom|Inti
Alat kontrasepsi yang mencegah sperma masuk?|Kondom|Pil KB|Suntik KB
Alat kontrasepsi yang dipasang di rahim?|IUD|Kondom|Pil KB
Lapisan embrio pembentuk kulit dan saraf?|Ektoderm|Mesoderm|Endoderm
Lapisan embrio pembentuk otot dan tulang?|Mesoderm|Ektoderm|Endoderm
Lapisan embrio pembentuk saluran pencernaan?|Endoderm|Ektoderm|Mesoderm
Kehamilan di luar rahim disebut kehamilan?|Ektopik|Kembar|Normal
Virus penyebab kanker leher rahim?|HPV|HIV|Influenza
Suhu testis dibanding suhu tubuh?|Lebih rendah|Lebih tinggi|Sama
Ciri kelamin sekunder laki-laki?|Suara membesar|Panggul melebar|Haid
Ciri kelamin sekunder perempuan?|Payudara membesar|Tumbuh jakun|Suara berat
Makanan terbaik bayi usia 0-6 bulan?|ASI eksklusif|Bubur nasi|Susu kental manis
Saluran halus di dalam testis disebut ... seminiferus|Tubulus|Vas|Korpus
Saluran sperma dari epididimis disebut ... deferens|Vas|Korpus|Tubulus
Tubulus tempat pembentukan sperma disebut tubulus ...|Seminiferus|Kolektivus|Kontortus
Vas ... adalah saluran pengangkut sperma dari epididimis|Deferens|Eferen|Seminalis
Keluarnya semen dari tubuh laki-laki|Ejakulasi|Ereksi|Ovulasi
Menegangnya penis karena terisi darah|Ereksi|Ejakulasi|Ovulasi
Alat kelamin luar laki-laki|Penis|Preputium|Glans
Kepala penis|Glans|Penis|Preputium
Kulit yang dipotong saat khitan|Preputium|Penis|Glans
Pemotongan kulit penutup ujung penis|Khitan|Sesar|Vasektomi
Kelenjar penghasil cairan gula bagi sperma disebut ... seminalis|Vesikula|Tuba|Korpus
Vesikula ... menghasilkan cairan yang mengandung fruktosa|Seminalis|Urinaria|Fellea
Kelenjar penghasil lendir penetral asam di uretra|Cowper|Tiroid|Bartholin
Kelenjar pelumas di dekat mulut vagina|Bartholin|Tiroid|Cowper
Nama lain kelenjar Cowper adalah ...uretral|Bulbo|Endo|Para
Gula sumber energi bagi sperma|Fruktosa|Maltosa|Laktosa
Bagian ekor sperma|Flagela|Pseudopodia|Silia
Organel penghasil energi di leher sperma|Mitokondria|Lisosom|Ribosom
Enzim sperma yang mencerna zona pelusida|Akrosin|Lipase|Pepsin
Sel haploid yang akan matang menjadi sperma|Spermatid|Oogonium|Oosit
Sel induk telur|Oogonium|Polosit|Spermatid
Sel calon telur yang mengalami meiosis|Oosit|Spermatid|Oogonium
Badan kutub hasil pembentukan sel telur|Polosit|Ootid|Spermatid
Sel hasil meiosis II yang menjadi ovum|Ootid|Oogonium|Polosit
Pembelahan pembentuk sel kelamin|Meiosis|Mitosis|Amitosis
Pembelahan zigot menjadi embrio|Mitosis|Meiosis|Amitosis
Proses pembentukan sel telur|Oogenesis|Spermatogenesis|Embriogenesis
Pematangan spermatid menjadi sperma disebut ...genesis|Spermio|Organo|Oo
Folikel yang matang disebut folikel de ...|Graaf|Leydig|Langerhans
Folikel yang telah melepaskan sel telur berubah menjadi ... luteum|Korpus|Folikel|Tubulus
Korpus ... menghasilkan progesteron|Luteum|Kalosum|Albikans
Korpus luteum yang mengecil menjadi korpus ...|Albikans|Luteum|Kalosum
Hormon hipofisis perangsang pertumbuhan folikel|FSH|Inhibin|HCG
Hormon yang dideteksi alat uji kehamilan|HCG|Relaksin|Inhibin
Hormon yang melenturkan tulang panggul menjelang persalinan|Relaksin|FSH|HCG
Hormon testis yang menghambat FSH|Inhibin|HCG|FSH
Kelenjar penghasil FSH dan LH|Hipofisis|Tiroid|Pineal
Kelompok hormon kelamin jantan|Androgen|Estrogen|Insulin
Lama kehamilan manusia dalam bulan|Sembilan|Enam|Dua belas
Istilah lain masa kehamilan|Gestasi|Menopause|Laktasi
Masa menyusui|Laktasi|Menopause|Gestasi
Nama lain menstruasi|Haid|Fertilisasi|Ovulasi
Haid pertama pada remaja perempuan|Menarke|Dismenore|Amenore
Nyeri saat haid|Dismenore|Amenore|Menarke
Keadaan tidak mengalami haid|Amenore|Menarke|Dismenore
Fase menebalnya dinding rahim setelah haid|Proliferasi|Sekresi|Menstruasi
Fase dinding rahim siap menerima embrio setelah ovulasi|Sekresi|Menstruasi|Proliferasi
Rangkaian haid yang berulang sekitar 28 hari disebut ... menstruasi|Siklus|Hormon|Puncak
Saluran telur disebut ... fallopi|Tuba|Tubulus|Vas
Tuba ... adalah tempat pembuahan|Fallopi|Malpighi|Eustachius
Bagian tuba fallopi tempat pembuahan umumnya terjadi|Ampula|Fimbria|Serviks
Alat kelamin luar perempuan|Vulva|Himen|Serviks
Selaput tipis di mulut vagina|Himen|Serviks|Vulva
Miometrium tersusun atas jaringan ... polos|Otot|Tulang|Saraf
Tempat tumbuhnya janin|Rahim|Vagina|Ovarium
Lapisan sel di luar zona pelusida disebut korona ...|Radiata|Pelusida|Luteum
Lapisan bening pembungkus sel telur disebut zona ...|Pelusida|Luteum|Radiata
Masuknya lebih dari satu sperma ke sel telur|Polispermi|Ovulasi|Implantasi
Tahap embrio yang menempel di rahim|Blastokista|Zigot|Morula
Sel luar blastokista yang membentuk plasenta|Trofoblas|Fibroblas|Embrioblas
Massa sel dalam blastokista yang menjadi janin|Embrioblas|Fibroblas|Trofoblas
Pembentukan organ embrio disebut ...genesis|Organo|Spermio|Oo
Penghubung janin dengan plasenta disebut ... pusat|Tali|Selaput|Kantong
Bekas menempelnya tali pusat pada perut|Pusar|Vulva|Himen
Cairan pelindung janin di dalam rahim disebut air ...|Ketuban|Mani|Susu
Selaput embrio yang ikut membentuk tali pusat|Alantois|Endometrium|Amnion
Kantong kuning telur pada embrio disebut ... sac|Yolk|Milk|Air
Jonjot pada korion tempat pertukaran zat|Vili|Fimbria|Labium
Pembagian masa kehamilan per tiga bulan|Trimester|Kuartal|Semester
Proses keluarnya bayi dari rahim|Persalinan|Keguguran|Ovulasi
Berakhirnya kehamilan sebelum janin mampu hidup|Keguguran|Ovulasi|Persalinan
Mengerutnya otot rahim saat melahirkan|Kontraksi|Relaksasi|Dilatasi
Operasi melahirkan melalui dinding perut|Sesar|Tubektomi|Vasektomi
Bayi yang lahir sebelum cukup bulan|Prematur|Kembar|Sungsang
Posisi janin dengan bokong di bawah|Sungsang|Kembar|Prematur
Dua janin dalam satu kehamilan|Kembar|Sungsang|Prematur
Kehamilan di luar rahim|Ektopik|Prematur|Sungsang
Makanan terbaik bagi bayi enam bulan pertama|ASI|Madu|Bubur
Kelenjar susu disebut glandula ...|Mamae|Sudorifera|Tiroid
Pemberian ASI saja selama enam bulan disebut ASI ...|Eksklusif|Campuran|Formula
Upaya mencegah kehamilan|Kontrasepsi|Laktasi|Inseminasi
Alat kontrasepsi berupa sarung karet|Kondom|Pil|Diafragma
Kontrasepsi hormon yang diminum setiap hari|Pil|Kondom|Kalender
Kontrasepsi hormon yang diberikan tiap satu atau tiga bulan|Suntik|Diafragma|Kalender
Kontrasepsi hormon berbentuk batang kecil di bawah kulit lengan|Implan|Suntik|Spermisida
Zat kimia pembunuh sperma|Spermisida|Suntik|Implan
Alat kontrasepsi penutup mulut rahim|Diafragma|Spermisida|Implan
Kontrasepsi alami dengan menghitung masa subur|Kalender|Spermisida|Implan
Nama umum alat kontrasepsi dalam rahim|Spiral|Pil KB|Kondom
Singkatan asing alat kontrasepsi dalam rahim|IUD|ASI|HCG
Keadaan tidak dapat memiliki keturunan|Mandul|Prematur|Impotensi
Ketidakmampuan mempertahankan ereksi|Impotensi|Prematur|Mandul
Pemasukan sperma ke rahim dengan bantuan alat|Inseminasi|Vasektomi|Aborsi
Bayi tabung dilakukan dengan fertilisasi in ...|Vitro|Vivo|Situ
Pembuahan di luar tubuh menghasilkan bayi ...|Tabung|Kembar|Prematur
Penyakit menular seksual yang disebut raja singa|Sifilis|Gonore|Herpes
Penyakit kulit kelamin melepuh akibat virus HSV|Herpes|Gonore|Sifilis
Virus penyebab AIDS yang menular lewat hubungan seksual|HIV|HPV|Dengue
Infeksi jamur Candida pada vagina|Kandidiasis|Gonore|Sifilis
Penyakit menular seksual akibat Chlamydia trachomatis|Klamidia|Sifilis|Kondiloma
Kutil kelamin|Kondiloma|Sifilis|Klamidia
Keluarnya lendir dari vagina selain darah|Keputihan|Menstruasi|Lokia
Pemeriksaan sel leher rahim untuk mendeteksi kanker dini|Pap smear|USG|Sadari
Pemeriksaan payudara sendiri|Sadari|USG|Pap smear
Alat pemantau janin dengan gelombang suara|USG|Sadari|Pap smear
Tumor jinak pada otot rahim|Mioma|Kanker|Kista
Kantong berisi cairan yang dapat tumbuh di ovarium|Kista|Kanker|Mioma
Pertumbuhan sel ganas yang dapat menyerang payudara|Kanker|Kista|Mioma
Tumbuhnya jaringan dinding rahim di luar rahim disebut ...sis|Endometrio|Fibro|Hemato
Kekurangan fungsi testis atau ovarium disebut ...isme|Hipogonad|Gigant|Kretin
Keadaan testis tidak turun ke kantongnya|Kriptorki|Hernia|Orkitis
Radang pada testis|Orkitis|Kriptorki|Hernia
Pelebaran pembuluh vena di dalam skrotum|Varikokel|Hernia|Orkitis
Turunnya usus ke dalam kantong skrotum atau lipat paha|Hernia|Varikokel|Orkitis
Penentu jenis kelamin bayi|Kromosom|Golongan darah|Hormon
Orang tua yang spermanya menentukan jenis kelamin anak|Ayah|Ibu|Kakek
Jumlah kromosom pada sel sperma dan sel telur|Haploid|Diploid|Triploid
Jumlah kromosom pada zigot|Diploid|Triploid|Haploid
Ciri kelamin sekunder laki-laki di atas bibir|Kumis|Pinggul|Jakun
Tonjolan di leher laki-laki setelah puber|Jakun|Kumis|Pinggul
Ciri puber laki-laki adalah membesarnya ...|Suara|Mata|Kuku
Bagian tubuh perempuan yang melebar saat puber|Pinggul|Payudara|Betis
Bagian tubuh perempuan yang membesar saat puber|Payudara|Pinggul|Betis
Kebersihan diri untuk menjaga organ reproduksi|Higiene|Diet|Olahraga
Asam yang diperlukan ibu hamil untuk mencegah cacat saraf janin|Folat|Sitrat|Urat
Mineral pencegah anemia pada ibu hamil|Zat besi|Natrium|Fluor
Kekurangan darah yang sering dialami ibu hamil|Anemia|Preeklamsia|Diabetes
Tekanan darah tinggi pada kehamilan|Preeklamsia|Diabetes|Anemia
Benda berasap yang membahayakan janin|Rokok|Susu|Sayur
Penyakit campak Jerman yang berbahaya bagi janin|Rubela|Campak biasa|Influenza
Keadaan subur|Fertil|Prematur|Steril
Masa di sekitar ovulasi disebut masa ...|Subur|Nifas|Tua
Radang pada tuba fallopi|Salpingitis|Vaginitis|Mastitis
Radang pada leher rahim|Servisitis|Vaginitis|Mastitis
Radang pada payudara|Mastitis|Salpingitis|Vaginitis
Radang pada vagina|Vaginitis|Servisitis|Salpingitis
Tenaga kesehatan yang membantu persalinan|Bidan|Apoteker|Ahli gizi laboratorium
Pelebaran leher rahim menjelang melahirkan|Bukaan|Lokia|Nifas
Masa pemulihan sekitar enam minggu setelah melahirkan|Nifas|Lokia|Bukaan
Darah yang keluar pada masa nifas|Lokia|Bukaan|Nifas
Bagian berwarna gelap di sekitar puting|Areola|Puting|Alveoli
Tempat keluarnya ASI|Puting|Alveoli|Areola
Kantong kecil penghasil susu di dalam payudara|Alveoli|Puting|Areola
Kesiapan jiwa sebelum menikah disebut kesiapan ...|Mental|Fisik|Finansial
Istilah umum untuk sperma dan ovum|Gamet|Zigot|Gonad
Istilah umum untuk testis dan ovarium|Gonad|Gamet|Zigot` },

  { id: 'imun', nama: 'Sistem pertahanan tubuh', ikon: '🛡️', soal: `
Zat asing yang memicu tanggapan kekebalan|Antigen|Antibodi|Hormon
Protein berbentuk Y yang mengikat zat asing|Antibodi|Antigen|Enzim
Nama ilmiah sel darah putih|Leukosit|Eritrosit|Trombosit
Sel darah putih yang berperan dalam kekebalan spesifik|Limfosit|Neutrofil|Basofil
Sel darah putih terbanyak yang memfagosit bakteri|Neutrofil|Basofil|Eosinofil
Sel darah putih yang melawan cacing parasit|Eosinofil|Neutrofil|Monosit
Sel darah putih yang paling sedikit dan melepaskan histamin|Basofil|Limfosit|Neutrofil
Sel darah putih besar yang berkembang menjadi makrofag|Monosit|Basofil|Eosinofil
Sel besar pemakan kuman di jaringan|Makrofag|Eritrosit|Trombosit
Proses sel menelan dan mencerna kuman|Fagositosis|Eksositosis|Aglutinasi
Peradangan|Inflamasi|Alergi|Imunisasi
Zat yang melebarkan pembuluh darah saat peradangan dan alergi|Histamin|Insulin|Lisozim
Sel jaringan penghasil zat pemicu alergi|Mastosit|Eritrosit|Osteosit
Kenaikan suhu tubuh yang membantu melawan infeksi|Demam|Nanah|Bersin
Zat yang merangsang naiknya suhu tubuh|Pirogen|Histamin|Lisozim
Cairan berisi sel darah putih dan bakteri yang mati|Nanah|Lendir|Serum
Pertahanan fisik terluar tubuh|Kulit|Hati|Timus
Cairan kental di saluran napas yang menjebak kuman|Lendir|Serum|Nanah
Enzim perusak dinding bakteri di air mata dan air liur|Lisozim|Pepsin|Amilase
Protein yang dilepaskan sel yang terinfeksi virus|Interferon|Histamin|Lisozim
Kelompok protein plasma yang membantu melubangi sel bakteri|Komplemen|Hormon|Alergen
Organ tempat pematangan limfosit T|Timus|Limpa|Tonsil
Tempat pembentukan dan pematangan limfosit B, yaitu ... tulang|Sumsum|Batang|Rawan
Organ limfatik terbesar yang menyaring darah|Limpa|Timus|Tonsil
Nama ilmiah amandel|Tonsil|Timus|Limpa
Kekebalan yang diperantarai antibodi|Humoral|Seluler|Nonspesifik
Kekebalan yang diperantarai sel T|Seluler|Humoral|Pasif
Sel hasil perkembangan sel B yang menghasilkan antibodi|Plasma|Memori|Helper
Sel yang mengingat kuman yang pernah menyerang|Memori|Plasma|Mast
Sel T yang membunuh sel terinfeksi|Sitotoksik|Helper|Memori
Sel T yang membantu mengaktifkan sel imun lain|Helper|Sitotoksik|Plasma
Bahan berisi kuman yang dilemahkan untuk membentuk kekebalan|Vaksin|Serum|Antibiotik
Pemberian kekebalan secara sengaja|Imunisasi|Sterilisasi|Transfusi
Kekebalan yang dibentuk sendiri oleh tubuh|Aktif|Pasif|Bawaan
Kekebalan yang diperoleh dari antibodi jadi, misalnya dari ASI|Pasif|Aktif|Seluler
Cairan berisi antibodi siap pakai, misalnya untuk gigitan ular|Serum|Vaksin|Antibiotik
Dokter Inggris perintis vaksin cacar|Jenner|Pasteur|Fleming
Reaksi berlebihan terhadap zat yang umumnya tidak berbahaya|Alergi|Autoimun|Inflamasi
Zat pemicu alergi|Alergen|Antibodi|Interferon
Penyakit ketika kekebalan menyerang tubuh sendiri|Autoimun|Alergi|Infeksi
Penyakit autoimun dengan ruam berbentuk kupu-kupu di wajah|Lupus|Asma|Campak
Virus yang menyerang sel T helper|HIV|HPV|Influenza
Kumpulan gejala akibat rusaknya kekebalan oleh HIV|AIDS|Lupus|Hepatitis
Penggumpalan kuman oleh antibodi|Aglutinasi|Fagositosis|Inflamasi
Pertahanan lapis pertama tubuh?|Kulit dan mukosa|Antibodi|Sel T
Pertahanan lapis kedua tubuh?|Fagosit dan inflamasi|Kulit|Antibodi
Pertahanan lapis ketiga tubuh?|Limfosit dan antibodi|Air mata|Kulit
Antibodi disebut juga?|Imunoglobulin|Hemoglobin|Fibrinogen
Sel B matang di?|Sumsum tulang|Timus|Hati
Bagian antigen yang dikenali antibodi?|Epitop|Paratop|Enzim
Antibodi paling banyak dalam darah?|IgG|IgE|IgD
Antibodi yang berperan pada alergi?|IgE|IgG|IgM
Antibodi yang banyak terdapat pada ASI?|IgA|IgE|IgD
Antibodi yang dapat menembus plasenta?|IgG|IgM|IgA
Antibodi pertama yang muncul saat infeksi baru?|IgM|IgG|IgE
Contoh kekebalan aktif alami?|Setelah sembuh cacar|Suntik serum|Menerima ASI
Contoh kekebalan aktif buatan?|Vaksinasi|Menerima ASI|Suntik serum
Contoh kekebalan pasif alami?|Menerima ASI|Vaksinasi|Sembuh dari campak
Contoh kekebalan pasif buatan?|Suntik serum antitetanus|Vaksin polio|Menerima ASI
Vaksin untuk mencegah TBC?|BCG|MMR|DPT
Vaksin MMR mencegah campak, gondongan, dan?|Rubela|Polio|Tetanus
Vaksin DPT mencegah difteri, pertusis, dan?|Tetanus|TBC|Polio
Respons kedua terhadap kuman yang sama biasanya?|Lebih cepat dan kuat|Lebih lambat|Tidak ada
Penularan HIV dapat melalui?|Jarum suntik bersama|Berjabat tangan|Gigitan nyamuk
HIV tidak menular melalui?|Berpelukan|Transfusi darah|Jarum suntik
Tanda peradangan pada luka?|Merah dan bengkak|Pucat dan dingin|Kering dan putih
Asam di lambung membantu pertahanan dengan?|Membunuh kuman|Membuat antibodi|Membentuk lendir
Reaksi alergi berat yang mengancam jiwa?|Anafilaksis|Inflamasi ringan|Demam
Obat pereda alergi?|Antihistamin|Antibiotik|Insulin
Autoimun yang menyerang sendi?|Artritis reumatoid|Asma|Lepra
Autoimun yang menyerang selubung mielin?|Multiple sclerosis|Diabetes tipe 2|Asma
Autoimun yang merusak sel beta pankreas?|Diabetes tipe 1|Lupus|Vitiligo
Sel yang membunuh sel kanker tanpa pengenalan khusus?|Sel natural killer|Eritrosit|Sel plasma
Penolakan organ cangkok terutama oleh?|Sel T|Eritrosit|Trombosit
Organ yang mengecil setelah masa pubertas?|Timus|Limpa|Hati
Sel yang menampilkan antigen kepada sel T?|Sel dendritik|Eritrosit|Trombosit
Ilmu yang mempelajari kekebalan tubuh|Imunologi|Hematologi|Virologi
Kemampuan tubuh melawan penyakit|Imunitas|Homeostasis|Metabolisme
Pertahanan tubuh bawaan yang tidak membedakan jenis kuman|Nonspesifik|Pasif buatan|Spesifik
Pertahanan tubuh yang mengenali jenis kuman tertentu|Spesifik|Pasif buatan|Nonspesifik
Kekebalan yang dimiliki sejak lahir|Bawaan|Pasif|Adaptif
Kekebalan yang terbentuk setelah terpapar kuman|Adaptif|Pasif|Bawaan
Protein kulit yang sulit ditembus kuman|Keratin|Kolagen|Elastin
Minyak kulit yang menghambat pertumbuhan bakteri|Sebum|Keringat|Air mata
Cairan kulit yang mengandung garam dan asam penghambat kuman|Keringat|Sebum|Air mata
Air liur yang mengandung lisozim|Saliva|Air mata|Keringat
Cairan pembersih permukaan bola mata|Air mata|Keringat|Saliva
Selaput lendir yang melapisi saluran napas dan pencernaan|Mukosa|Silia|Epidermis
Rambut getar penyapu kuman di saluran napas|Silia|Epidermis|Mukosa
Organ yang asamnya membunuh kuman pada makanan|Lambung|Jantung|Ginjal
Asam lambung yang membunuh bakteri adalah asam ...|Klorida|Laktat|Sitrat
Refleks mengeluarkan kuman dari tenggorokan|Batuk|Bersin|Cegukan
Refleks mengeluarkan kuman dari hidung|Bersin|Batuk|Cegukan
Bakteri baik penghuni tubuh disebut ... normal|Flora|Fauna|Virus
Bagian jari yang harus dipotong agar tidak menjadi sarang kuman|Kuku|Ruas|Sendi
Kelompok sel darah putih yang sitoplasmanya berbutir|Granulosit|Eritrosit|Agranulosit
Kelompok sel darah putih tanpa butiran|Agranulosit|Eritrosit|Granulosit
Sel penyaji antigen yang bercabang-cabang|Dendritik|Epitel|Plasma
Sel pembunuh alami disebut natural ... cell|Killer|Helper|Memory
Protein pembuat lubang pada sel sasaran|Perforin|Properdin|Granzim
Enzim sel T pembunuh yang memicu kematian sel sasaran|Granzim|Properdin|Perforin
Protein sinyal antarsel imun|Sitokin|Properdin|Granzim
Protein plasma yang membantu sistem komplemen|Properdin|Sitokin|Granzim
Protein sinyal antarleukosit yang disingkat IL|Interleukin|Interferon|Histamin
Sebutan sel yang mampu menelan kuman|Fagosit|Eritrosit|Trombosit
Vakuola berisi kuman di dalam makrofag|Fagosom|Ribosom|Lisosom
Organel yang mencerna kuman di dalam makrofag|Lisosom|Ribosom|Fagosom
Gerak sel darah putih menuju zat kimia di tempat infeksi|Kemotaksis|Opsonisasi|Diapedesis
Keluarnya sel darah putih menembus dinding kapiler|Diapedesis|Kemotaksis|Opsonisasi
Pelapisan kuman agar mudah ditelan fagosit|Opsonisasi|Kemotaksis|Diapedesis
Tanda peradangan karena cairan keluar ke jaringan|Bengkak|Dingin|Pucat
Warna kulit di daerah yang meradang|Merah|Kuning|Biru
Kenaikan suhu setempat pada daerah yang meradang|Panas|Kebas|Nyeri
Rasa sakit sebagai tanda peradangan|Nyeri|Panas|Kebas
Istilah Latin kemerahan pada peradangan|Rubor|Tumor|Kalor
Istilah Latin panas pada peradangan|Kalor|Dolor|Rubor
Istilah Latin nyeri pada peradangan|Dolor|Tumor|Kalor
Istilah Latin bengkak pada peradangan|Tumor|Dolor|Kalor
Molekul kecil yang menjadi antigen bila terikat protein|Hapten|Paratop|Epitop
Bagian antibodi yang mengikat epitop|Paratop|Epitop|Hapten
Antibodi disebut juga ...globulin|Imuno|Mio|Hemo
Golongan protein plasma penyusun antibodi|Globulin|Albumin|Fibrinogen
Antibodi terbanyak dalam darah yang dapat menembus plasenta|IgG|IgD|IgM
Antibodi di dalam ASI, air liur, dan air mata|IgA|IgM|IgD
Antibodi yang pertama dibentuk saat infeksi|IgM|IgG|IgA
Antibodi yang berperan dalam alergi|IgE|IgG|IgM
Antibodi di permukaan sel B yang membantu aktivasinya|IgD|IgE|IgM
Penutupan bagian aktif virus oleh antibodi|Netralisasi|Lisis|Presipitasi
Pengendapan antigen terlarut oleh antibodi|Presipitasi|Netralisasi|Lisis
Pecahnya sel kuman|Lisis|Netralisasi|Presipitasi
Antibodi tersusun atas ... berat dan ringan|Rantai|Inti|Ruas
Bagian ujung antibodi yang berbeda-beda disebut daerah ...|Variabel|Engsel|Konstan
Kumpulan limfosit identik hasil perbanyakan satu sel|Klon|Koloni|Hibrid
Sel T yang menghentikan respons imun|Supresor|Sitotoksik|Helper
Respons imun saat pertama kali terpapar antigen|Primer|Sekunder|Tersier
Respons imun yang lebih cepat pada paparan berikutnya|Sekunder|Primer|Tersier
Protein pengenal antigen pada permukaan limfosit|Reseptor|Histamin|Komplemen
Nama ilmiah kelenjar getah bening|Limfonodus|Timus|Limpa
Kelenjar getah bening disebut ... limfa|Nodus|Duktus|Vena
Jaringan limfatik di usus halus disebut plak ...|Peyer|Langerhans|Malpighi
Umbai cacing yang mengandung jaringan limfatik|Apendiks|Adenoid|Timus
Jaringan limfatik di belakang rongga hidung|Adenoid|Timus|Apendiks
Cairan bening yang mengalir di pembuluh getah bening|Limfe|Urine|Empedu
Tempat kelenjar getah bening yang mudah teraba saat sakit tenggorokan|Leher|Betis|Ketiak
Tempat kelenjar getah bening di pangkal lengan|Ketiak|Betis|Leher
Kekebalan aktif setelah sembuh dari sakit disebut aktif ...|Alami|Buatan|Pasif
Kekebalan aktif setelah divaksin disebut aktif ...|Buatan|Pasif|Alami
ASI pertama yang memberi kekebalan pasif pada bayi|Kolostrum|Tali pusar|Plasenta
Jalan antibodi ibu menuju janin|Plasenta|Kolostrum|Tali pusar
Louis ..., penemu vaksin rabies|Pasteur|Koch|Jenner
Penyakit anjing gila yang dicegah dengan VAR|Rabies|Polio|Tetanus
Penyakit yang telah dimusnahkan di dunia berkat vaksin|Cacar|Tetanus|Polio
Penyakit lumpuh layu yang dicegah dengan vaksin tetes|Polio|Campak|Tetanus
Penyakit ruam merah yang dicegah imunisasi pada anak|Campak|Tetanus|Polio
Penyakit kejang yang dicegah dengan vaksin TT|Tetanus|Campak|Polio
Radang hati yang jenis B-nya dicegah dengan vaksin sejak lahir|Hepatitis|Malaria|Rubela
Penyakit yang dicegah bersama campak melalui vaksin MR|Rubela|Hepatitis|Malaria
Vaksin untuk mencegah tuberkulosis|BCG|HPV|DPT
Vaksin gabungan difteri, pertusis, dan tetanus|DPT|BCG|HPV
Vaksin pencegah kanker leher rahim|HPV|DPT|BCG
Penyakit yang vaksinnya diwajibkan bagi jemaah haji|Meningitis|Kusta|Malaria
Pandemi mulai 2020 yang memicu vaksinasi massal di dunia|Covid|Pes|Kolera
Vaksin dari racun bakteri yang dilemahkan|Toksoid|Serum|Antibiotik
Pelemahan kuman untuk pembuatan vaksin|Atenuasi|Fermentasi|Presipitasi
Jenis vaksin yang membawa kode protein virus|mRNA|Kuman mati|Toksoid
Dosis vaksin penguat|Booster|Placebo|Serum
Cara umum pemberian vaksin|Suntikan|Salep|Hirupan
Keadaan tubuh yang tahan terhadap penyakit|Kebal|Peka|Rentan
Tempat imunisasi balita di desa atau kelurahan|Posyandu|Koperasi|Balai desa
Perlindungan masyarakat karena banyak yang divaksin disebut kekebalan ...|Kawanan|Seluler|Pasif
Racun ular yang dilawan dengan serum|Bisa|Lendir|Getah
Hewan yang sering dipakai menghasilkan serum|Kuda|Ayam|Kucing
Tes laboratorium untuk mendeteksi antibodi HIV|ELISA|Benedict|Mantoux
Kelompok virus tempat HIV berada|Retrovirus|Adenovirus|Bakteriofag
Materi genetik HIV|RNA|Protein|DNA
Singkatan orang dengan HIV|ODHA|ARV|BCG
Singkatan obat antiretroviral|ARV|ODHA|BCG
Alat suntik yang bila dipakai bergantian dapat menularkan HIV|Jarum|Sendok|Handuk
Cairan tubuh yang dapat menularkan HIV saat transfusi|Darah|Air mata|Keringat
Infeksi yang muncul saat kekebalan lemah disebut infeksi ...|Oportunis|Kronis|Primer
Kelainan bawaan tanpa kekebalan yang dikenal lewat anak dalam gelembung|SCID|AIDS|Lupus
Kanker kulit pada penderita AIDS disebut ... Kaposi|Sarkoma|Melanoma|Limfoma
Alergen yang berasal dari rumah dan mengandung tungau|Debu|Serbuk sari|Pasir
Alergen dari bunga|Serbuk sari|Pasir|Debu
Hewan kecil di kasur yang memicu alergi|Tungau|Cicak|Semut
Makanan laut yang sering memicu alergi|Udang|Apel|Bayam
Biji-bijian polong yang sering memicu alergi|Kacang|Beras|Gandum
Minuman sapi yang dapat memicu alergi pada bayi|Susu|Teh|Air putih
Nama ilmiah biduran|Urtikaria|Rinitis|Asma
Radang kulit kering dan gatal karena alergi|Eksem|Urtikaria|Rinitis
Penyempitan saluran napas yang dapat dipicu alergi|Asma|Eksem|Rinitis
Pilek alergi disebut ... alergi|Rinitis|Eksem|Urtikaria
Bentol gatal pada kulit karena alergi|Biduran|Bisul|Panu
Rasa pada kulit akibat pelepasan histamin|Gatal|Kebas|Dingin
Paparan pertama yang membuat tubuh peka terhadap alergen|Sensitisasi|Imunisasi|Anafilaksis
Obat suntik darurat untuk syok alergi|Adrenalin|CTM|Penisilin
Obat alergi yang menyebabkan kantuk|CTM|Adrenalin|Penisilin
Autoimun yang menyerang sendi disebut artritis ...|Rematoid|Septik|Gout
Autoimun yang melemahkan otot disebut ... gravis|Miastenia|Distrofi|Atrofi
Autoimun yang membuat kelenjar tiroid terlalu aktif disebut penyakit ...|Graves|Celiac|Hashimoto
Autoimun yang merusak kelenjar tiroid disebut penyakit ...|Hashimoto|Celiac|Addison
Autoimun yang merusak kelenjar adrenal disebut penyakit ...|Addison|Celiac|Graves
Autoimun usus yang dipicu gluten disebut penyakit ...|Celiac|Addison|Hashimoto
Autoimun yang merusak selubung mielin disebut sklerosis ...|Multipel|Hepatis|Lateral
Autoimun yang merusak sel beta pankreas menyebabkan ... tipe 1|Diabetes|Anemia|Hepatitis
Autoimun yang membuat kulit bersisik tebal|Psoriasis|Panu|Vitiligo
Autoimun yang menimbulkan bercak putih kehilangan pigmen|Vitiligo|Panu|Psoriasis
Obat penekan peradangan disebut ...steroid|Kortiko|Andro|Kole
Pemindahan organ yang dapat ditolak sistem imun|Cangkok|Penolakan|Transfusi
Reaksi tubuh terhadap organ asing dari donor|Penolakan|Cangkok|Transfusi
Orang yang memberikan organnya|Donor|Karier|Resipien
Protein penanda jaringan yang dicocokkan sebelum cangkok organ|HLA|ATP|HCG
ABO adalah sistem ... darah yang memakai antigen|Golongan|Warna|Tekanan
Antigen pada darah yang dapat menimbulkan eritroblastosis janin|Rhesus|Epitop|Hapten
Tekanan pikiran yang menurunkan kekebalan|Stres|Tidur|Olahraga
Istirahat malam yang menjaga kekebalan|Tidur|Stres|Olahraga
Kegiatan fisik teratur yang meningkatkan daya tahan|Olahraga|Stres|Tidur
Zat makanan yang diperlukan untuk menjaga kekebalan|Gizi|Racun|Vitamin
Zat seperti C dan E yang membantu daya tahan tubuh|Vitamin|Racun|Gizi
Mineral Zn yang membantu kerja sistem imun|Seng|Timbal|Merkuri
Bahan untuk mencuci tangan agar kuman hilang|Sabun|Minyak|Masker
Penutup hidung dan mulut untuk mencegah penularan|Masker|Minyak|Sabun
Penyebab infeksi yang dilawan sel T sitotoksik|Virus|Cacing|Bakteri
Penyebab infeksi yang banyak ditelan neutrofil|Bakteri|Jamur|Cacing
Patogen penyebab panu dan kurap|Jamur|Bakteri|Cacing
Parasit yang dilawan eosinofil|Cacing|Virus|Jamur
Mikroorganisme penyebab penyakit|Patogen|Vaksin|Probiotik
Masuk dan berkembangnya kuman di dalam tubuh|Infeksi|Imunisasi|Inkubasi
Masa sejak kuman masuk sampai gejala muncul|Inkubasi|Imunisasi|Infeksi
Sel ganas yang juga dilawan sel natural killer|Kanker|Darah merah|Tulang` },

  { id: 'koordinasi', nama: 'Sistem koordinasi & endokrin', ikon: '🧠', soal: `
Sel saraf|Neuron|Nefron|Neuroglia
Bagian sel saraf yang menerima rangsang|Dendrit|Akson|Mielin
Bagian sel saraf yang mengirim impuls menjauhi badan sel|Akson|Dendrit|Badan sel
Selubung lemak yang mempercepat hantaran impuls|Mielin|Neurilema|Sinapsis
Bagian akson yang tidak terbungkus selubung disebut nodus ...|Ranvier|Schwann|Nissl
Sel pembentuk selubung pada saraf tepi|Schwann|Purkinje|Leydig
Celah pertemuan antarsel saraf|Sinapsis|Dendrit|Nodus
Neurotransmiter yang merangsang kontraksi otot rangka|Asetilkolin|Insulin|Melatonin
Sinyal listrik yang dihantarkan sel saraf|Impuls|Hormon|Enzim
Saraf yang membawa rangsang dari indra ke pusat saraf|Sensorik|Motorik|Konektor
Saraf yang membawa perintah ke otot atau kelenjar|Motorik|Sensorik|Konektor
Sel saraf penghubung di pusat saraf|Interneuron|Neuron motorik|Neuron sensorik
Gerak cepat tanpa disadari|Refleks|Gerak sadar|Gerak peristaltik
Nama ilmiah otak besar|Serebrum|Serebelum|Medula oblongata
Nama ilmiah otak kecil, pengatur keseimbangan|Serebelum|Serebrum|Talamus
Bagian otak pengatur suhu tubuh, lapar, dan haus|Hipotalamus|Serebelum|Hipofisis
Selaput pelindung otak dan sumsum tulang belakang|Meninges|Pleura|Perikardium
Saraf otonom yang mempercepat denyut jantung|Simpatik|Parasimpatik|Somatik
Sistem saraf tak sadar|Otonom|Somatik|Sensorik
Saraf kranial kesepuluh yang menuju jantung dan lambung|Vagus|Optik|Olfaktori
Lapisan mata yang mengandung fotoreseptor|Retina|Kornea|Sklera
Lapisan bening terdepan pada mata|Kornea|Retina|Koroid
Bagian mata yang memberi warna dan mengatur lebar pupil|Iris|Lensa|Retina
Rumah siput di telinga dalam|Koklea|Sakulus|Martil
Zat pengatur yang diedarkan melalui darah|Hormon|Enzim|Impuls
Kelenjar yang tidak memiliki saluran|Endokrin|Eksokrin|Sebasea
Kelenjar yang dijuluki master of glands|Hipofisis|Tiroid|Adrenal
Kelenjar gondok di leher|Tiroid|Timus|Paratiroid
Hormon pengatur laju metabolisme yang memerlukan iodium|Tiroksin|Insulin|Adrenalin
Kelenjar pengatur kadar kalsium darah|Paratiroid|Pineal|Adrenal
Kelenjar anak ginjal|Adrenal|Tiroid|Hipofisis
Hormon yang meningkat saat takut atau terkejut|Adrenalin|Melatonin|Insulin
Hormon stres dari korteks anak ginjal|Kortisol|Melatonin|Tiroksin
Kelenjar yang memiliki pulau Langerhans|Pankreas|Tiroid|Hipofisis
Hormon penurun kadar gula darah|Insulin|Glukagon|Adrenalin
Hormon penaik kadar gula darah|Glukagon|Insulin|Kalsitonin
Hormon pengatur siklus tidur|Melatonin|Tiroksin|Insulin
Kelenjar kecil di otak penghasil melatonin|Pineal|Paratiroid|Hipofisis
Penyakit akibat gangguan insulin sehingga gula darah tinggi|Diabetes|Gondok|Hipertensi
Pembengkakan leher akibat kekurangan iodium|Gondok|Diabetes|Akromegali
Pertumbuhan raksasa akibat kelebihan hormon pertumbuhan sejak anak-anak|Gigantisme|Akromegali|Kretinisme
Membesarnya tangan dan wajah akibat kelebihan hormon pertumbuhan saat dewasa|Akromegali|Gigantisme|Gondok
Gangguan listrik otak yang menimbulkan kejang berulang|Epilepsi|Parkinson|Alzheimer
Penyakit tremor akibat kekurangan dopamin|Parkinson|Epilepsi|Meningitis
Pusat gerak refleks lutut berada di?|Sumsum tulang belakang|Otak besar|Otak kecil
Urutan gerak refleks setelah saraf sensorik?|Saraf konektor|Otot|Saraf motorik
Susunan saraf pusat terdiri dari otak dan?|Sumsum tulang belakang|Saraf tepi|Ganglion
Pusat pengatur napas dan denyut jantung?|Medula oblongata|Serebrum|Serebelum
Lobus otak pusat penglihatan?|Oksipital|Frontal|Temporal
Lobus otak pusat pendengaran?|Temporal|Oksipital|Parietal
Lobus otak untuk berpikir dan mengambil keputusan?|Frontal|Oksipital|Temporal
Jumlah pasang saraf kranial?|12|31|10
Jumlah pasang saraf spinal?|31|12|24
Efek saraf parasimpatik pada jantung?|Memperlambat denyut|Mempercepat denyut|Menghentikan denyut
Efek saraf simpatik pada pupil?|Melebar|Mengecil|Tidak berubah
Ion yang masuk saat depolarisasi neuron?|Natrium|Kalium|Klorida
Muatan dalam neuron saat istirahat?|Negatif|Positif|Netral
Sel fotoreseptor untuk cahaya redup?|Sel batang|Sel kerucut|Sel ganglion
Sel fotoreseptor untuk melihat warna?|Sel kerucut|Sel batang|Sel rambut
Bagian retina yang tidak punya fotoreseptor?|Bintik buta|Bintik kuning|Fovea
Rabun jauh disebut?|Miopia|Hipermetropia|Presbiopia
Rabun dekat disebut?|Hipermetropia|Miopia|Astigmatisme
Lensa kacamata untuk miopia?|Cekung|Cembung|Datar
Bagian telinga pengatur keseimbangan?|Saluran setengah lingkaran|Koklea|Gendang telinga
Urutan tulang pendengaran dari gendang telinga?|Martil, landasan, sanggurdi|Sanggurdi, martil, landasan|Landasan, martil, sanggurdi
Penghubung telinga tengah dengan faring?|Saluran Eustachius|Saluran semisirkular|Koklea
Hormon yang mengatur kadar air dalam urine?|ADH|Tiroksin|Prolaktin
ADH dilepaskan oleh bagian hipofisis?|Posterior|Anterior|Korteks
Hormon pertumbuhan dihasilkan oleh?|Hipofisis anterior|Tiroid|Pankreas
Hormon penurun kadar kalsium darah?|Kalsitonin|Parathormon|Kortisol
Sel penghasil insulin?|Sel beta|Sel alfa|Sel delta
Sel penghasil glukagon?|Sel alfa|Sel beta|Sel Leydig
Insulin mengubah glukosa menjadi?|Glikogen|Asam amino|Urea
Kekurangan tiroksin sejak bayi menyebabkan?|Kretinisme|Gigantisme|Akromegali
Kelebihan hormon korteks adrenal menyebabkan penyakit?|Cushing|Addison|Parkinson
Zat adiktif dalam kopi yang merangsang saraf?|Kafein|Nikotin|Morfin
Radang selaput otak disebut?|Meningitis|Nefritis|Hepatitis
Hormon bekerja dibanding saraf?|Lebih lambat, lebih lama|Lebih cepat, singkat|Sama saja
Sistem yang mengatur tubuh dengan impuls listrik|Saraf|Gerak|Ekskresi
Nama ilmiah badan sel saraf|Soma|Dendrit|Akson
Butiran pensintesis protein di badan sel saraf disebut badan ...|Nissl|Barr|Golgi
Sel penyokong neuron|Neuroglia|Neurit|Osteosit
Sel penunjang yang memberi makan neuron|Glia|Kapiler|Motorik
Sel penyokong berbentuk bintang di otak|Astrosit|Sel Schwann|Mikroglia
Sel fagosit di sistem saraf pusat|Mikroglia|Sel Schwann|Astrosit
Nama lain akson|Neurit|Dendrit|Neurilema
Selaput terluar sel Schwann|Neurilema|Dendrit|Neurit
Ujung akson disebut akson ...|Terminal|Mielin|Sentral
Kantong berisi neurotransmiter di ujung akson|Vesikel|Ribosom|Lisosom
Neurotransmiter yang berkurang pada penyakit Parkinson|Dopamin|Serotonin|GABA
Neurotransmiter pengatur suasana hati|Serotonin|Dopamin|GABA
Zat pereda nyeri alami dari otak|Endorfin|Serotonin|GABA
Neurotransmiter penghambat utama di otak|GABA|Serotonin|Dopamin
Ion yang masuk ke akson saat depolarisasi|Natrium|Klorida|Kalium
Ion yang keluar dari akson saat repolarisasi|Kalium|Natrium|Klorida
Ion yang memicu pelepasan neurotransmiter|Kalsium|Magnesium|Besi
Keadaan membran saraf saat istirahat|Polarisasi|Saltatori|Depolarisasi
Masa ketika saraf belum dapat dirangsang lagi|Refrakter|Saltatori|Polarisasi
Hantaran impuls yang meloncat antarnodus|Saltatori|Polarisasi|Depolarisasi
Rangsang terkecil yang menimbulkan impuls disebut rangsang ...|Ambang|Subliminal|Kuat
Nama lain saraf sensorik|Aferen|Konektor|Eferen
Nama lain saraf motorik|Eferen|Konektor|Aferen
Nama lain neuron penghubung|Konektor|Eferen|Aferen
Neuron dengan satu juluran dari badan sel|Unipolar|Bipolar|Multipolar
Neuron dengan dua juluran, contohnya di retina|Bipolar|Unipolar|Multipolar
Neuron dengan banyak dendrit|Multipolar|Bipolar|Unipolar
Kumpulan badan sel saraf di luar pusat saraf|Ganglion|Sinapsis|Nodus
Otak dan sumsum tulang belakang termasuk saraf ...|Pusat|Otonom|Tepi
Saraf kranial dan spinal termasuk saraf ...|Tepi|Pusat|Otonom
Dua belas pasang saraf yang keluar dari otak|Kranial|Spinal|Simpatik
Tiga puluh satu pasang saraf dari sumsum tulang belakang|Spinal|Simpatik|Kranial
Pusat kendali tubuh yang dilindungi tengkorak|Otak|Hati|Jantung
Selaput otak terluar yang tebal|Duramater|Piamater|Araknoid
Selaput otak yang mirip sarang laba-laba|Araknoid|Duramater|Piamater
Selaput otak terdalam yang penuh pembuluh darah|Piamater|Araknoid|Duramater
Lapisan luar otak besar|Korteks|Meninges|Hemisfer
Belahan otak besar|Hemisfer|Meninges|Korteks
Penghubung dua belahan otak disebut korpus ...|Kalosum|Striatum|Luteum
Lobus otak di dahi, pusat berpikir dan gerak sadar|Frontal|Oksipital|Parietal
Lobus otak pusat rasa sentuhan|Parietal|Oksipital|Frontal
Lobus otak bagian belakang, pusat penglihatan|Oksipital|Frontal|Temporal
Daerah otak yang mengatur kemampuan berbicara|Broca|Wernicke|Varol
Daerah otak untuk memahami bahasa|Wernicke|Varol|Broca
Bagian otak penerus rangsang indra selain bau|Talamus|Hipokampus|Amigdala
Jembatan Varol di batang otak|Pons|Talamus|Hipokampus
Bagian otak pembentuk ingatan|Hipokampus|Pons|Amigdala
Bagian otak pengatur emosi takut|Amigdala|Talamus|Hipokampus
Pusat pengatur denyut jantung dan napas disebut ... oblongata|Medula|Kapsula|Korteks
Medula ... mengatur pernapasan dan denyut jantung|Oblongata|Spinalis|Renalis
Sistem otak pengatur emosi|Limbik|Vestibular|Limfatik
Warna bagian otak yang berisi badan sel saraf|Kelabu|Hitam|Putih
Warna bagian otak yang berisi akson bermielin|Putih|Kelabu|Hitam
Akar saraf spinal tempat masuknya impuls sensorik|Dorsal|Ventral|Lateral
Akar saraf spinal tempat keluarnya impuls motorik|Ventral|Dorsal|Lateral
Bagian tubuh yang diketuk pada uji refleks patela|Lutut|Siku|Tumit
Refleks ... diuji dengan mengetuk bawah tempurung lutut|Patela|Batuk|Pupil
Sistem saraf sadar|Somatik|Simpatik|Parasimpatik
Pengecilan pupil|Konstriksi|Dilatasi|Akomodasi
Pelebaran pupil|Dilatasi|Akomodasi|Konstriksi
Kemampuan lensa mata menebal dan menipis|Akomodasi|Konstriksi|Dilatasi
Indra penglihat|Mata|Telinga|Lidah
Indra pendengar|Telinga|Lidah|Kulit
Indra pembau|Hidung|Mata|Telinga
Indra pengecap|Lidah|Mata|Hidung
Indra peraba|Kulit|Mata|Lidah
Lapisan putih pelindung mata|Sklera|Lensa|Koroid
Lapisan mata yang kaya pembuluh darah|Koroid|Sklera|Lensa
Celah tempat masuknya cahaya ke mata|Pupil|Koroid|Sklera
Bagian mata yang memfokuskan bayangan|Lensa|Koroid|Pupil
Otot pengatur kecembungan lensa mata|Siliaris|Trisep|Masseter
Cairan bening seperti gel di bola mata disebut humor ...|Vitreus|Serosa|Akueus
Sel fotoreseptor untuk membedakan warna|Kerucut|Batang|Ganglion
Pigmen peka cahaya pada sel batang|Rodopsin|Hemoglobin|Melanin
Bagian retina dengan penglihatan paling tajam|Fovea|Bintik buta|Iris
Bagian retina tanpa fotoreseptor disebut bintik ...|Buta|Kuning|Hitam
Saraf penglihatan disebut saraf ...|Optik|Vagus|Olfaktori
Saraf pembau disebut saraf ...|Olfaktori|Optik|Vagus
Penutup dan pelindung bola mata|Kelopak|Retina|Konjungtiva
Selaput bening pelapis kelopak dan bagian putih mata|Konjungtiva|Retina|Kelopak
Kelenjar penghasil air mata|Lakrimal|Parotis|Sebasea
Rabun jauh|Miopia|Katarak|Glaukoma
Mata tua|Presbiopia|Glaukoma|Miopia
Kekeruhan lensa mata|Katarak|Presbiopia|Miopia
Penyakit mata karena tekanan bola mata tinggi|Glaukoma|Katarak|Miopia
Lensa untuk mata astigmatis|Silindris|Cekung|Cembung
Lensa kacamata bagi penderita rabun jauh|Cekung|Cembung|Silindris
Lensa kacamata bagi penderita rabun dekat|Cembung|Silindris|Cekung
Kekurangan vitamin A menyebabkan ... senja|Rabun|Buta|Katarak
Nama ilmiah daun telinga|Aurikula|Otolit|Vestibulum
Bagian telinga dalam untuk keseimbangan|Vestibulum|Otolit|Aurikula
Butiran kapur di telinga dalam yang membantu keseimbangan|Otolit|Vestibulum|Aurikula
Gendang telinga disebut membran ...|Timpani|Basilaris|Mukosa
Tulang martil|Maleus|Stapes|Inkus
Tulang landasan|Inkus|Stapes|Maleus
Tulang sanggurdi, tulang terkecil tubuh|Stapes|Inkus|Maleus
Saluran penghubung telinga tengah dan tenggorokan|Eustachius|Havers|Fallopi
Organ berisi reseptor suara di koklea|Corti|Golgi|Pacini
Kotoran telinga|Serumen|Sebum|Mukus
Radang telinga|Otitis|Ensefalitis|Neuritis
Radang saraf|Neuritis|Meningitis|Otitis
Radang otak|Ensefalitis|Meningitis|Otitis
Radang selaput otak|Meningitis|Ensefalitis|Otitis
Kehilangan kemampuan mendengar|Tuli|Anosmia|Amnesia
Kehilangan kemampuan membau|Anosmia|Tuli|Amnesia
Hilang ingatan|Amnesia|Anosmia|Tuli
Tonjolan di permukaan lidah|Papila|Vili|Silia
Rasa yang dikecap saat makan gula|Manis|Umami|Pahit
Rasa yang dikecap saat minum jamu|Pahit|Manis|Umami
Rasa gurih yang dikecap lidah|Umami|Pahit|Manis
Reseptor sentuhan ringan pada kulit|Meissner|Ruffini|Krause
Reseptor tekanan dalam pada kulit|Pacini|Krause|Ruffini
Reseptor panas pada kulit|Ruffini|Krause|Meissner
Reseptor dingin pada kulit|Krause|Meissner|Pacini
Reseptor sentuhan di epidermis disebut cakram ...|Merkel|Krause|Ruffini
Bagian yang menerima rangsang|Reseptor|Konduktor|Efektor
Otot atau kelenjar yang menanggapi impuls|Efektor|Reseptor|Konduktor
Nama lain hipofisis|Pituitari|Tiroid|Pineal
Hormon hipofisis yang merangsang tiroid|TSH|FSH|Prolaktin
Hormon hipofisis yang merangsang korteks adrenal|ACTH|Prolaktin|FSH
Hormon hipofisis yang merangsang folikel ovarium|FSH|Oksitosin|TSH
Hormon hipofisis perangsang produksi ASI|Prolaktin|FSH|ACTH
Hormon neurohipofisis perangsang kontraksi rahim|Oksitosin|TSH|ACTH
Nama lain hormon antidiuretik|Vasopresin|Parathormon|Kalsitonin
Hormon tiroid penurun kadar kalsium darah|Kalsitonin|Aldosteron|Parathormon
Hormon penaik kadar kalsium darah|Parathormon|Aldosteron|Vasopresin
Hormon adrenal pengatur natrium|Aldosteron|Kalsitonin|Vasopresin
Mineral pada garam dapur untuk membuat hormon tiroid|Iodium|Zat besi|Fluor
Kekerdilan karena kekurangan hormon tiroid sejak bayi|Kretinisme|Gigantisme|Kerdil
Kekurangan hormon tiroid pada orang dewasa|Miksedema|Kretinisme|Kerdil
Akibat kekurangan hormon pertumbuhan pada anak|Kerdil|Kretinisme|Gigantisme
Kelebihan hormon tiroid disebut penyakit ...|Basedow|Cushing|Addison
Kelebihan hormon kortisol menyebabkan sindrom ...|Cushing|Addison|Basedow
Kekurangan hormon korteks adrenal menyebabkan penyakit ...|Addison|Basedow|Cushing
Pulau penghasil insulin di pankreas|Langerhans|Peyer|Reticulata
Sel pankreas penghasil glukagon|Alfa|Delta|Beta
Sel pankreas penghasil insulin|Beta|Delta|Alfa
Bentuk simpanan glukosa di hati|Glikogen|Amilum|Laktosa
Kelenjar di dada penghasil timosin|Timus|Tiroid|Adrenal
Hormon yang membantu pematangan limfosit T|Timosin|Testosteron|Estrogen
Hormon kelamin pria dari testis|Testosteron|Gastrin|Sekretin
Hormon kelamin wanita dari ovarium|Estrogen|Gastrin|Timosin
Hormon perangsang getah lambung|Gastrin|Testosteron|Estrogen
Hormon usus perangsang pankreas mengeluarkan getah basa|Sekretin|Gastrin|Estrogen
Kekurangan ADH menyebabkan diabetes ...|Insipidus|Melitus|Gestasional
Kencing manis disebut diabetes ...|Melitus|Gestasional|Insipidus
Kejang otot karena kekurangan parathormon|Tetani|Migren|Stroke
Penyakit pikun akibat kerusakan otak|Alzheimer|Insomnia|Stroke
Kelumpuhan akibat gangguan pembuluh darah otak|Stroke|Tetani|Alzheimer
Pusing berputar|Vertigo|Insomnia|Alzheimer
Sakit kepala sebelah|Migren|Insomnia|Alzheimer
Kesulitan tidur|Insomnia|Migren|Alzheimer
Kerusakan sumsum tulang belakang sehingga bagian bawah tubuh lumpuh|Transeksi|Epilepsi|Meningitis` },

  { id: 'ekskresi', nama: 'Sistem ekskresi', ikon: '💧', soal: `
Organ berbentuk kacang yang menyaring darah|Ginjal|Hati|Limpa
Satuan fungsional terkecil penyaring darah|Nefron|Neuron|Alveolus
Bagian luar ginjal|Korteks|Medula|Pelvis
Bagian dalam ginjal|Medula|Korteks|Kapsul
Rongga penampung urine di dalam ginjal|Pelvis|Korteks|Ureter
Gulungan kapiler tempat filtrasi darah|Glomerulus|Alveolus|Tubulus distal
Kapsul yang membungkus glomerulus|Bowman|Henle|Malpighi
Lengkung di antara tubulus proksimal dan distal|Henle|Bowman|Langerhans
Tubulus kontortus yang paling dekat dengan glomerulus|Proksimal|Distal|Kolektivus
Tubulus kontortus tempat augmentasi|Distal|Proksimal|Seminiferus
Tahap penyaringan darah|Filtrasi|Reabsorpsi|Augmentasi
Tahap penyerapan kembali zat yang masih berguna|Reabsorpsi|Filtrasi|Augmentasi
Tahap penambahan zat sisa ke dalam tubulus|Augmentasi|Filtrasi|Reabsorpsi
Saluran dari ginjal ke kandung kemih|Ureter|Uretra|Vas deferens
Saluran pembuangan urine dari kandung kemih ke luar tubuh|Uretra|Ureter|Pelvis
Kandung kemih disebut ... urinaria|Vesika|Tubulus|Glandula
Cairan sisa yang dihasilkan ginjal|Urine|Empedu|Keringat
Zat sisa utama yang dibentuk hati dari amonia|Urea|Glukosa|Bilirubin
Zat beracun hasil perombakan asam amino|Amonia|Melanin|Glukosa
Zat sisa metabolisme otot, penanda fungsi ginjal|Kreatinin|Bilirubin|Melanin
Hormon yang meningkatkan penyerapan kembali natrium|Aldosteron|Insulin|Tiroksin
Singkatan hormon antidiuretik|ADH|LH|FSH
Peningkatan pengeluaran urine|Diuresis|Anuria|Dialisis
Organ ekskresi yang mengeluarkan keringat|Kulit|Hati|Paru-paru
Cairan yang membantu mendinginkan tubuh|Keringat|Empedu|Urine
Lapisan terluar kulit|Epidermis|Dermis|Hipodermis
Lapisan kulit tempat kelenjar keringat berada|Dermis|Epidermis|Stratum korneum
Pigmen yang memberi warna kulit|Melanin|Keratin|Bilirubin
Kelenjar minyak pada kulit|Sebasea|Tiroid|Adrenal
Lubang kecil tempat keluarnya keringat|Pori|Papila|Folikel
Organ penghasil empedu dan urea|Hati|Ginjal|Limpa
Cairan kehijauan hasil perombakan sel darah merah|Empedu|Urine|Insulin
Pigmen kuning dari perombakan hemoglobin|Bilirubin|Melanin|Karoten
Zat warna kuning pada urine|Urobilin|Melanin|Hemoglobin
Peradangan pada hati|Hepatitis|Nefritis|Sirosis
Pengerasan hati akibat terbentuknya jaringan parut|Sirosis|Hepatitis|Uremia
Cuci darah|Dialisis|Transfusi|Diuresis
Peradangan pada nefron|Nefritis|Hepatitis|Artritis
Adanya protein di dalam urine|Albuminuria|Glukosuria|Hematuria
Adanya gula di dalam urine|Glukosuria|Albuminuria|Hematuria
Adanya darah di dalam urine|Hematuria|Albuminuria|Anuria
Kegagalan ginjal menghasilkan urine|Anuria|Diuresis|Glukosuria
Penumpukan urea di dalam darah|Uremia|Anemia|Leukemia
Penyakit asam urat pada persendian|Gout|Skoliosis|Rakitis
Gangguan kulit akibat tersumbatnya kelenjar minyak|Jerawat|Panu|Kurap
Ruam gatal akibat tersumbatnya kelenjar keringat disebut ... keringat|Biang|Buli|Kantong
Zat sisa yang dikeluarkan paru-paru?|CO₂ dan uap air|Urea|Empedu
Hasil filtrasi di glomerulus disebut?|Urine primer|Urine sekunder|Urine sesungguhnya
Hasil reabsorpsi disebut?|Urine sekunder|Urine primer|Plasma
Setelah augmentasi terbentuk?|Urine sesungguhnya|Urine primer|Filtrat glomerulus
Zat yang normalnya tidak lolos filtrasi?|Protein|Urea|Garam
Zat yang normalnya diserap kembali seluruhnya?|Glukosa|Urea|Kreatinin
Reabsorpsi glukosa terutama terjadi di?|Tubulus proksimal|Tubulus distal|Tubulus kolektivus
Badan Malpighi terdiri atas glomerulus dan?|Kapsul Bowman|Lengkung Henle|Ureter
Kelebihan hormon ADH membuat urine menjadi?|Sedikit dan pekat|Banyak dan encer|Bercampur darah
Kekurangan ADH menyebabkan?|Diabetes insipidus|Diabetes melitus|Batu ginjal
Banyak minum membuat urine?|Banyak dan encer|Sedikit dan pekat|Berwarna merah
Urine diabetes melitus mengandung?|Glukosa|Darah|Empedu
Pembentukan urea terjadi di?|Hati|Ginjal|Kulit
Siklus pembentukan urea disebut siklus?|Ornitin|Krebs|Calvin
Kelenjar keringat terletak di lapisan?|Dermis|Epidermis|Otot
Keringat terutama mengandung air dan?|Garam|Gula|Lemak
Empedu disimpan sementara di?|Kantong empedu|Lambung|Kandung kemih
Empedu membantu pencernaan?|Lemak|Protein|Karbohidrat
Sel hati yang menelan kuman dan eritrosit tua?|Sel Kupffer|Sel Schwann|Sel Leydig
Kulit dan mata menguning disebut?|Ikterus|Gout|Anuria
Penyakit kuning terjadi karena penumpukan?|Bilirubin|Melanin|Urea
Endapan kristal di saluran kemih disebut?|Batu ginjal|Biang keringat|Jerawat
Kebiasaan yang memicu batu ginjal?|Kurang minum|Banyak minum|Banyak tidur
Sering menahan kencing dapat memicu?|Infeksi saluran kemih|Anemia|Asma
Alat ekskresi ikan?|Ginjal|Tubulus Malpighi|Sel api
Zat sisa nitrogen utama burung?|Asam urat|Amonia|Urea
Zat sisa nitrogen utama ikan air tawar?|Amonia|Asam urat|Empedu
Jumlah ginjal pada manusia normal?|2|1|4
Pembuluh yang membawa darah masuk ke ginjal?|Arteri renalis|Vena renalis|Vena porta
Pembuluh yang membawa darah keluar dari ginjal?|Vena renalis|Arteri renalis|Aorta
Hormon ginjal yang merangsang pembentukan eritrosit?|Eritropoietin|Insulin|Aldosteron
Saat cuaca dingin, pengeluaran urine cenderung?|Bertambah|Berkurang|Berhenti
Pengeluaran zat sisa metabolisme|Ekskresi|Miksi|Defekasi
Pengeluaran zat yang masih berguna oleh kelenjar|Sekresi|Ekskresi|Miksi
Pengeluaran sisa pencernaan melalui anus|Defekasi|Miksi|Sekresi
Istilah ilmiah buang air kecil|Miksi|Sekresi|Defekasi
Nama Latin ginjal|Ren|Pulmo|Hepar
Nama Latin hati|Hepar|Ren|Pulmo
Selaput pembungkus ginjal disebut ... renalis|Kapsula|Arteri|Vesika
Arteri yang membawa darah ke ginjal adalah arteri ...|Renalis|Koroner|Karotis
Lekukan ginjal tempat masuknya pembuluh darah|Hilus|Kaliks|Piramida
Bangunan berbentuk kerucut di medula ginjal|Piramida|Kaliks|Hilus
Saluran penampung urine sebelum pelvis renalis|Kaliks|Hilus|Piramida
Badan ... terdiri atas glomerulus dan kapsul Bowman|Malpighi|Nissl|Barr
Arteriol yang membawa darah masuk ke glomerulus|Aferen|Renalis|Eferen
Arteriol yang membawa darah keluar dari glomerulus|Eferen|Aferen|Renalis
Sel berkaki pada kapsul Bowman|Podosit|Hepatosit|Kupffer
Sel hati|Hepatosit|Kupffer|Melanosit
Sel hati yang merombak eritrosit tua|Kupffer|Podosit|Melanosit
Sel pembentuk pigmen kulit|Melanosit|Podosit|Kupffer
Tubulus berliku di nefron disebut tubulus ...|Kontortus|Kolektivus|Seminiferus
Tubulus pengumpul disebut tubulus ...|Kolektivus|Kontortus|Seminiferus
Lengkung Henle bagian menurun|Desenden|Asenden|Transversal
Lengkung Henle bagian menaik|Asenden|Desenden|Transversal
Tonjolan halus sel tubulus proksimal disebut mikro...|Vili|Tubulus|Fibril
Urine hasil filtrasi disebut urine ...|Primer|Sekunder|Sesungguhnya
Urine hasil reabsorpsi disebut urine ...|Sekunder|Sesungguhnya|Primer
Zat gula yang normalnya diserap kembali seluruhnya|Glukosa|Urea|Kreatinin
Asam penyusun protein yang diserap kembali di tubulus proksimal|Amino|Urat|Laktat
Ion garam yang diserap kembali di bawah pengaruh aldosteron|Natrium|Kalium|Hidrogen
Ion yang dibuang tubulus bersama ion hidrogen|Kalium|Hidrogen|Natrium
Ion yang dibuang ginjal untuk mengatur pH darah|Hidrogen|Natrium|Kalium
Zat terbanyak di dalam urine|Air|Garam|Urea
Cara air diserap kembali di tubulus|Osmosis|Filtrasi|Endositosis
Zat bermolekul besar yang normalnya tidak ada dalam urine|Protein|Garam|Urea
Enzim ginjal yang membantu menaikkan tekanan darah|Renin|Insulin|Angiotensin
Zat penyempit pembuluh yang terbentuk karena renin|Angiotensin|Renin|Insulin
Hormon ginjal pemicu sel darah merah adalah ...poietin|Eritro|Trombo|Leuko
Kelenjar yang melepaskan ADH ke dalam darah|Hipofisis|Pankreas|Tiroid
Suhu udara yang membuat kita sering buang air kecil|Dingin|Hangat|Panas
Suhu udara yang membuat banyak berkeringat|Panas|Hangat|Dingin
Zat dalam kopi yang meningkatkan produksi urine|Kafein|Kalsium|Gula
Obat yang memperbanyak pengeluaran urine|Diuretik|Antibiotik|Antasida
Otot cincin penutup kandung kemih|Sfingter|Bisep|Erektor
Otot penegak rambut disebut otot ... pili|Erektor|Sfingter|Bisep
Penampung urine sementara disebut kandung ...|Kemih|Renang|Empedu
Warna normal urine|Kuning|Merah|Biru
Bau khas urine yang didiamkan|Pesing|Amis|Harum
Larutan penguji protein dalam urine|Biuret|Nessler|Benedict
Larutan biru penguji gula dalam urine|Benedict|Nessler|Biuret
Larutan penguji amonia dalam urine|Nessler|Biuret|Benedict
Warna hasil positif kuat uji Benedict|Merah bata|Hitam|Biru
Warna hasil positif uji Biuret|Ungu|Merah bata|Hijau
Asam hasil perombakan purin|Urat|Sitrat|Laktat
Zat dalam jeroan yang menaikkan asam urat|Purin|Serat|Gula
Siklus pembentukan urea di hati disebut siklus ...|Ornitin|Calvin|Krebs
Asam amino yang diuraikan menjadi urea dan ornitin|Arginin|Metionin|Valin
Enzim hati pengurai arginin|Arginase|Katalase|Amilase
Enzim hati pengurai hidrogen peroksida|Katalase|Arginase|Amilase
Pelepasan gugus amino dari asam amino|Deaminasi|Fermentasi|Glikolisis
Satuan struktural hati|Lobulus|Nefron|Alveolus
Vena yang membawa darah dari usus ke hati adalah vena ... hepatika|Porta|Pulmonalis|Kava
Pigmen hijau hasil perombakan heme|Biliverdin|Melanin|Sterkobilin
Zat warna pada feses|Sterkobilin|Melanin|Biliverdin
Zat eritrosit yang dirombak menjadi bilirubin|Hemoglobin|Kolagen|Feritin
Bentuk simpanan besi di hati|Feritin|Kolagen|Hemoglobin
Bagian hemoglobin yang diubah menjadi zat warna empedu|Hemin|Albumin|Globin
Cadangan gula yang disimpan di hati|Glikogen|Laktosa|Selulosa
Bagian usus tempat empedu disalurkan|Duodenum|Kolon|Lambung
Tempat penyimpanan cairan hijau di bawah hati disebut ... empedu|Kantong|Kandung kemih|Batu
Zat makanan yang diemulsikan empedu|Lemak|Vitamin|Protein
Zat yang ditawarkan oleh hati|Racun|Oksigen|Vitamin
Nama ilmiah penyakit kuning|Ikterus|Anemia|Edema
Pembengkakan jaringan karena penumpukan cairan|Edema|Anemia|Ikterus
Lapisan kulit mati terluar disebut stratum ...|Korneum|Spinosum|Lusidum
Lapisan epidermis yang berbutir disebut stratum ...|Granulosum|Basale|Korneum
Lapisan bening pada telapak kaki disebut stratum ...|Lusidum|Korneum|Spinosum
Lapisan epidermis bertaju disebut stratum ...|Spinosum|Basale|Lusidum
Lapisan epidermis terbawah yang aktif membelah disebut stratum ...|Basale|Granulosum|Korneum
Lapisan lemak di bawah dermis|Hipodermis|Stratum korneum|Epidermis
Jaringan lemak di bawah kulit disebut jaringan ...|Adiposa|Saraf|Otot
Kelenjar keringat disebut kelenjar ...|Sudorifera|Adrenal|Sebasea
Kelenjar keringat yang tersebar di seluruh tubuh|Ekrin|Sebasea|Apokrin
Kelenjar keringat di ketiak|Apokrin|Ekrin|Sebasea
Kantong tempat tumbuhnya rambut|Folikel|Lobulus|Nefron
Minyak yang dihasilkan kelenjar kulit|Sebum|Kolagen|Mukus
Protein penyusun lapisan tanduk|Keratin|Sebum|Mukus
Protein penguat jaringan dermis|Kolagen|Sebum|Keratin
Struktur kulit yang tegak saat kita merinding|Rambut|Gigi|Kuku
Lempeng tanduk pada ujung jari|Kuku|Gigi|Rambut
Zat yang membuat keringat terasa asin|Garam|Gula|Asam empedu
Bagian otak pengatur suhu yang merangsang pengeluaran keringat|Hipotalamus|Talamus|Serebelum
Zat yang dibentuk kulit dengan bantuan sinar matahari|Vitamin D|Vitamin C|Vitamin A
Pembuluh darah halus di sekitar kelenjar keringat|Kapiler|Aorta|Vena kava
Tempat karbon dioksida keluar dari darah|Alveolus|Trakea|Faring
Gas sisa pernapasan adalah ... dioksida|Karbon|Nitrogen|Belerang
Air dikeluarkan paru-paru dalam bentuk ...|Uap|Es|Lendir
Titik air pada kaca yang diembusi napas|Embun|Garam|Minyak
Air ... menjadi keruh bila ditiup napas|Kapur|Gula|Sabun
Pemeriksaan laboratorium terhadap urine|Urinalisis|Biopsi|Litotripsi
Pengambilan sedikit jaringan ginjal untuk diperiksa|Biopsi|Urinalisis|Litotripsi
Pemecahan batu ginjal dengan gelombang kejut|Litotripsi|Urinalisis|Biopsi
Radang kandung kemih|Sistitis|Uretritis|Gastritis
Radang saluran kencing bagian luar|Uretritis|Sistitis|Gastritis
Hilangnya fungsi organ penyaring darah disebut ... ginjal|Gagal|Radang|Batu
Pemberi ginjal pada transplantasi|Donor|Karier|Resipien
Penggantian ginjal rusak dengan ginjal sehat|Cangkok|Dialisis|Biopsi
Endapan kalsium oksalat di ginjal disebut ... ginjal|Batu|Radang|Kanker
Senyawa kalsium ... sering membentuk batu ginjal|Oksalat|Hidroksida|Klorida
Pengeluaran urine yang berlebihan|Poliuria|Nokturia|Ketonuria
Produksi urine yang sangat sedikit|Oliguria|Poliuria|Nokturia
Sering buang air kecil pada malam hari|Nokturia|Poliuria|Oliguria
Adanya senyawa keton dalam urine|Ketonuria|Nokturia|Poliuria
Mengompol|Enuresis|Dehidrasi|Anhidrosis
Ketidakmampuan mengeluarkan keringat|Anhidrosis|Enuresis|Dehidrasi
Kekurangan cairan tubuh|Dehidrasi|Anhidrosis|Enuresis
Diabetes karena kekurangan ADH|Insipidus|Gestasional|Melitus
Diabetes dengan gula di dalam urine|Melitus|Gestasional|Insipidus
Ilmu tentang ginjal|Nefrologi|Hepatologi|Urologi
Cabang kedokteran tentang saluran kemih|Urologi|Nefrologi|Hepatologi
Orang yang kulitnya tidak memiliki pigmen|Albino|Karier|Vegetarian
Penyakit kulit gatal akibat tungau|Kudis|Panu|Psoriasis
Radang kulit yang kering dan gatal|Eksem|Panu|Kudis
Radang bernanah pada folikel rambut|Bisul|Kudis|Panu
Bercak putih pada kulit akibat jamur|Panu|Eksem|Psoriasis
Kulit menebal dan bersisik keperakan|Psoriasis|Panu|Kudis
Bercak melingkar pada kulit akibat jamur|Kurap|Bisul|Kutil
Istilah umum radang kulit|Dermatitis|Hepatitis|Nefritis
Kerusakan kulit yang membuka jalan masuk kuman|Luka|Bulu|Pigmen
Kanker kulit yang berasal dari sel pigmen|Melanoma|Leukemia|Hepatoma
Kanker hati|Hepatoma|Melanoma|Leukemia
Minuman keras yang merusak hati|Alkohol|Susu|Air putih
Penumpukan lipid di hati disebut ... hati|Perlemakan|Abses|Sirosis
Lemak penyusun batu empedu|Kolesterol|Glikogen|Urea
Alat ekskresi cacing tanah|Nefridia|Sel api|Tubulus Malpighi
Alat ekskresi planaria adalah sel ...|Api|Darah|Kelamin
Alat ekskresi udang adalah kelenjar ...|Hijau|Biru|Merah
Organ ikan yang membuang amonia|Insang|Kloaka|Gurat sisi
Lubang bersama untuk urine, feses, dan telur pada burung|Kloaka|Insang|Gurat sisi
Tipe ginjal pada ikan dan amfibi dewasa|Mesonefros|Pronefros|Metanefros
Tipe ginjal pada mamalia|Metanefros|Mesonefros|Pronefros
Vakuola pengatur air pada Amoeba|Kontraktil|Makanan|Gas
Hewan yang mengeluarkan zat sisa lewat pembuluh Malpighi|Serangga|Burung|Cacing tanah
Hewan yang membuang nitrogen berupa asam urat berwarna putih|Burung|Serangga|Cacing tanah
Sebutan hewan yang membuang amonia|Amonotelik|Ureotelik|Urikotelik
Sebutan hewan yang membuang urea|Ureotelik|Urikotelik|Amonotelik
Sebutan hewan yang membuang asam urat|Urikotelik|Ureotelik|Amonotelik
Kemampuan tubuh menjaga keseimbangan keadaan dalam|Homeostasis|Adaptasi|Fermentasi
Kebiasaan ... air cukup mencegah batu ginjal|Minum|Menahan|Mengurangi
Letak ginjal di tubuh bagian belakang|Pinggang|Leher|Dada
Letak hati di rongga perut sebelah ... atas|Kanan|Tengah|Kiri
Istilah ilmiah kudis|Skabies|Akne|Tinea
Cairan pencuci pada mesin cuci darah|Dialisat|Reagen|Plasma
Organ ekskresi yang mengeluarkan karbon dioksida|Paru-paru|Kulit|Ginjal` },

  { id: 'darah', nama: 'Sistem peredaran darah', ikon: '❤️', soal: `
Organ berotot pemompa darah|Jantung|Hati|Limpa
Nama lain serambi|Atrium|Ventrikel|Septum
Nama lain bilik|Ventrikel|Atrium|Aorta
Sekat pemisah bagian kanan dan kiri jantung|Septum|Katup|Atrium
Pembuluh nadi terbesar|Aorta|Vena kava|Kapiler
Pembuluh yang membawa darah meninggalkan jantung|Arteri|Vena|Kapiler
Pembuluh yang membawa darah menuju jantung|Vena|Arteri|Aorta
Pembuluh paling halus tempat pertukaran zat|Kapiler|Aorta|Arteri
Bagian yang mencegah darah mengalir balik|Katup|Septum|Atrium
Nama lain katup di antara serambi kiri dan bilik kiri|Mitral|Trikuspidalis|Aorta
Pembuluh yang memberi darah ke otot jantung|Koroner|Pulmonalis|Jugularis
Lapisan otot jantung|Miokardium|Endokardium|Perikardium
Selaput pembungkus jantung|Perikardium|Pleura|Miokardium
Fase ketika bilik jantung menguncup|Sistol|Diastol|Refleks
Fase ketika bilik jantung mengembang|Diastol|Sistol|Kontraksi
Sel darah merah|Eritrosit|Leukosit|Trombosit
Sel darah putih|Leukosit|Eritrosit|Trombosit
Keping darah|Trombosit|Leukosit|Eritrosit
Protein pengikat oksigen yang mengandung besi|Hemoglobin|Albumin|Fibrinogen
Bagian cair dari darah|Plasma|Limfe|Trombosit
Benang-benang yang menutup luka|Fibrin|Albumin|Hemoglobin
Protein plasma yang diubah menjadi benang penutup luka|Fibrinogen|Albumin|Globulin
Enzim yang mengubah fibrinogen|Trombin|Pepsin|Amilase
Protein plasma yang diaktifkan oleh trombokinase dan kalsium|Protrombin|Hemoglobin|Albumin
Ion mineral yang diperlukan dalam pembekuan darah|Kalsium|Iodium|Fluor
Protein plasma yang menjaga tekanan osmotik darah|Albumin|Hemoglobin|Trombin
Arteri yang membawa darah miskin oksigen ke paru-paru|Pulmonalis|Koroner|Karotis
Peredaran darah besar|Sistemik|Pulmonal|Portal
Nama lain getah bening|Limfe|Plasma|Serum
Penemu golongan darah ABO|Landsteiner|Harvey|Mendel
Penggolongan darah menjadi positif dan negatif|Rhesus|MN|Lewis
Zat anti di dalam plasma yang menggumpalkan darah|Aglutinin|Aglutinogen|Hemoglobin
Orang yang menerima transfusi darah|Resipien|Donor|Karier
Orang yang memberikan darahnya|Donor|Resipien|Pasien
Penyakit kekurangan sel darah merah atau hemoglobin|Anemia|Leukemia|Hemofilia
Kanker darah|Leukemia|Anemia|Talasemia
Kelainan darah sukar membeku|Hemofilia|Anemia|Varises
Tekanan darah tinggi|Hipertensi|Hipotensi|Anemia
Tekanan darah rendah|Hipotensi|Hipertensi|Leukemia
Gangguan otak akibat pembuluh darah tersumbat atau pecah|Stroke|Varises|Asma
Pelebaran vena, sering tampak di betis|Varises|Hemoroid|Stroke
Alat pengukur tekanan darah|Tensimeter|Termometer|Spirometer
Alat untuk mendengarkan denyut jantung|Stetoskop|Tensimeter|Mikroskop
Gumpalan darah yang menyumbat pembuluh|Trombus|Plasma|Limfe
Bagian jantung berdinding otot paling tebal?|Bilik kiri|Bilik kanan|Serambi kiri
Darah kaya oksigen dari paru-paru masuk ke?|Serambi kiri|Serambi kanan|Bilik kanan
Darah dari seluruh tubuh masuk ke?|Serambi kanan|Serambi kiri|Bilik kiri
Bilik kiri memompa darah ke?|Aorta|Arteri pulmonalis|Vena kava
Vena yang membawa darah kaya oksigen?|Vena pulmonalis|Vena kava|Vena porta
Katup di antara serambi kanan dan bilik kanan?|Trikuspidalis|Bikuspidalis|Semilunaris
Katup di pangkal aorta?|Semilunaris|Trikuspidalis|Bikuspidalis
Pemacu alami denyut jantung?|Nodus SA|Berkas His|Katup mitral
Jumlah ruang jantung manusia?|4|2|3
Peredaran darah kecil: jantung ke?|Paru-paru|Otak|Ginjal
Tekanan darah normal orang dewasa sekitar?|120/80 mmHg|180/120 mmHg|70/40 mmHg
Angka 120 pada 120/80 mmHg adalah tekanan?|Sistol|Diastol|Osmotik
Umur sel darah merah sekitar?|120 hari|7 hari|1 tahun
Eritrosit dibentuk di?|Sumsum merah tulang|Limpa|Ginjal
Eritrosit tua dirombak terutama di?|Limpa dan hati|Lambung|Paru-paru
Bentuk sel darah merah manusia?|Bikonkaf|Bulat berduri|Batang
Golongan darah tanpa antigen A dan B?|O|A|AB
Golongan darah dengan antigen A dan B?|AB|O|B
Donor universal sel darah merah?|O|AB|A
Resipien universal?|AB|O|B
Golongan darah A memiliki aglutinin?|Anti-B|Anti-A|Anti-A dan anti-B
Golongan darah O memiliki aglutinin?|Anti-A dan anti-B|Anti-A saja|Tidak ada
Vitamin yang berperan dalam pembekuan darah?|Vitamin K|Vitamin C|Vitamin A
Mineral utama penyusun hemoglobin?|Zat besi|Iodium|Fluor
Plasma darah tanpa fibrinogen disebut?|Serum|Limfe|Hemoglobin
Komponen terbanyak dalam plasma darah?|Air|Protein|Garam
Denyut nadi dapat diraba pada?|Pergelangan tangan|Rambut|Kuku
Dinding pembuluh yang tebal dan elastis?|Arteri|Vena|Kapiler
Pembuluh yang memiliki katup di sepanjangnya?|Vena|Arteri|Kapiler
Peredaran darah serangga?|Terbuka|Tertutup|Ganda
Peredaran darah ikan?|Tertutup tunggal|Tertutup ganda|Terbuka
Penyempitan arteri akibat timbunan lemak?|Aterosklerosis|Hemofilia|Anemia
Kelainan bawaan sekat jantung berlubang disebut?|Jantung bocor|Leukemia|Varises
Penemu sistem peredaran darah tertutup?|William Harvey|Karl Landsteiner|Robert Hooke
Jaringan ikat cair yang mengalir di dalam tubuh|Darah|Tulang|Otot
Plasma tanpa protein pembeku|Serum|Fibrin|Limfe
Ilmu tentang darah|Hematologi|Osteologi|Histologi
Persentase volume sel darah merah dalam darah|Hematokrit|Trombosit|Hemoglobinuria
Pembentukan sel darah disebut ...poiesis|Hemato|Gluko|Lipo
Sel induk eritrosit yang masih berinti|Eritroblas|Osteoblas|Fibroblas
Tempat pembentukan sel darah pada orang dewasa adalah ... merah tulang|Sumsum|Korteks|Kelenjar
Organ perombak sel darah merah tua|Limpa|Ginjal|Hati
Tempat pembentukan sel darah pada janin|Hati|Ginjal|Limpa
Mineral penyusun hemoglobin|Besi|Fluor|Iodium
Bagian hemoglobin yang mengandung besi|Heme|Globin|Albumin
Bentuk cakram eritrosit yang cekung di kedua sisi|Bikonkaf|Silindris|Bikonveks
Hemoglobin yang mengikat oksigen disebut ...globin|Oksihemo|Imuno|Mio
Hemoglobin yang mengikat karbon monoksida disebut ...hemoglobin|Karboksi|Oksi|Met
Leukosit terbanyak yang memakan bakteri|Neutrofil|Eosinofil|Basofil
Leukosit berbutir merah yang meningkat saat alergi|Eosinofil|Limfosit|Basofil
Leukosit berbutir biru penghasil heparin|Basofil|Limfosit|Eosinofil
Leukosit pembentuk antibodi|Limfosit|Eosinofil|Neutrofil
Leukosit berukuran paling besar|Monosit|Basofil|Neutrofil
Zat antipembeku darah alami|Heparin|Fibrin|Trombin
Istilah pembekuan darah|Koagulasi|Hemolisis|Aglutinasi
Penggumpalan darah karena salah transfusi|Aglutinasi|Hemolisis|Koagulasi
Enzim yang keluar saat keping darah pecah adalah ...kinase|Trombo|Hekso|Uro
Kerusakan jaringan yang memicu pembekuan darah|Luka|Haus|Lapar
Protein plasma yang berperan dalam kekebalan|Globulin|Albumin|Fibrinogen
Komponen terbesar plasma darah|Air|Protein|Garam
Antigen pada permukaan eritrosit|Aglutinogen|Fibrinogen|Aglutinin
Golongan O disebut donor ...|Universal|Selektif|Tunggal
Pemindahan darah dari satu orang ke orang lain|Transfusi|Infus gula|Dialisis
Ilmuwan yang bersama Landsteiner menemukan faktor rhesus|Wiener|Mendel|Harvey
Ilmuwan Inggris yang menjelaskan peredaran darah|Harvey|Wiener|Mendel
Genus kera yang menjadi asal nama faktor rhesus|Macaca|Hylobates|Pongo
Kelainan bayi karena beda rhesus disebut ...blastosis fetalis|Eritro|Osteo|Fibro
Ruang jantung penerima darah|Serambi|Bilik|Sekat
Ruang jantung pemompa darah|Bilik|Sekat|Serambi
Lapisan dalam jantung|Endokardium|Miokardium|Perikardium
Bilik jantung yang dindingnya paling tebal|Kiri|Kanan|Tengah
Serambi jantung yang menerima darah dari vena kava|Kanan|Tengah|Kiri
Katup dengan dua daun di jantung kiri|Bikuspid|Semilunar|Trikuspid
Katup berbentuk bulan sabit di pangkal arteri besar|Semilunar|Bikuspid|Trikuspid
Tali jantung penahan katup disebut ... tendineae|Kordae|Vena|Miofibril
Pemacu denyut jantung adalah nodus ...|Sinoatrial|Atrioventrikular|Ranvier
Simpul alami pemacu jantung di serambi kanan disebut nodus ...|Sinus|Limfa|Atrioventrikular
Berkas penghantar impuls di sekat jantung disebut berkas ...|His|Golgi|Barr
Serabut penghantar impuls di dinding bilik|Purkinje|Schwann|Sharpey
Gerakan jantung yang terasa di pergelangan tangan|Denyut|Kejang|Refleks
Pembuluh yang diraba untuk menghitung denyut|Nadi|Balik|Limfe
Arteri di pergelangan tangan tempat meraba denyut|Radialis|Femoralis|Karotis
Arteri di leher menuju kepala|Karotis|Renalis|Femoralis
Arteri menuju ginjal|Renalis|Femoralis|Radialis
Arteri besar di paha|Femoralis|Radialis|Karotis
Vena terbesar yang bermuara di serambi kanan adalah vena ...|Kava|Porta|Pulmonalis
Vena kava yang membawa darah dari kepala|Superior|Lateral|Inferior
Vena kava yang membawa darah dari tubuh bagian bawah|Inferior|Superior|Lateral
Cabang kecil arteri|Arteriol|Kapiler|Venula
Cabang kecil vena|Venula|Kapiler|Arteriol
Vena yang keluar dari hati|Hepatika|Jugularis|Subklavia
Vena besar di leher|Jugularis|Hepatika|Subklavia
Vena tempat bermuaranya pembuluh limfe|Subklavia|Hepatika|Jugularis
Sifat dinding arteri yang lentur|Elastis|Rapuh|Kaku
Sifat dinding vena dibandingkan arteri|Tipis|Tebal|Keras
Lapisan sel terdalam pembuluh darah|Endotelium|Perikardium|Miokardium
Peredaran darah manusia yang melewati jantung dua kali disebut peredaran darah ...|Ganda|Tunggal|Terbuka
Peredaran darah ikan termasuk peredaran darah ...|Tunggal|Terbuka|Ganda
Darah manusia selalu mengalir di dalam pembuluh sehingga peredarannya disebut ...|Tertutup|Campuran|Terbuka
Peredaran darah belalang termasuk peredaran darah ...|Terbuka|Campuran|Tertutup
Peredaran darah kecil dari jantung ke paru-paru|Pulmonal|Sistemik|Portal
Peredaran darah jantung-paru-paru-jantung disebut peredaran darah ...|Kecil|Besar|Portal
Peredaran darah jantung-seluruh tubuh-jantung disebut peredaran darah ...|Besar|Kecil|Portal
Gas yang dilepaskan darah ke jaringan|Oksigen|Nitrogen|Metana
Nama lain sebelah kiri pada ruang jantung|Sinistra|Medial|Dekstra
Nama lain sebelah kanan pada ruang jantung|Dekstra|Medial|Sinistra
Pembuluh limfe di usus yang menyerap lemak disebut pembuluh ...|Kil|Dada kanan|Balik
Pembuluh limfe besar di dada kiri disebut duktus ...|Torasikus|Koledokus|Dekster
Pembuluh limfe yang menampung cairan dari kepala kanan disebut duktus limfatikus ...|Dekster|Torasikus|Sinister
Penyaring kuman pada pembuluh limfe disebut ... getah bening|Kelenjar|Kapsul|Simpul saraf
Amandel yang termasuk jaringan limfe|Tonsil|Pankreas|Tiroid
Penumpukan cairan jaringan|Edema|Emboli|Filariasis
Penyumbatan pembuluh limfe akibat cacing|Filariasis|Emboli|Edema
Kelainan darah turunan karena rantai globin tidak normal|Talasemia|Leukopenia|Trombopenia
Kelebihan sel darah merah|Polisitemia|Trombopenia|Talasemia
Kekurangan leukosit|Leukopenia|Trombopenia|Polisitemia
Kekurangan trombosit|Trombopenia|Leukopenia|Talasemia
Anemia dengan eritrosit seperti bulan sabit disebut anemia ...|Sikla|Pernisiosa|Aplastik
Anemia karena gangguan penyerapan vitamin B12|Pernisiosa|Aplastik|Sel sabit
Anemia karena sumsum tulang rusak|Aplastik|Sel sabit|Pernisiosa
Penyakit ... berdarah menurunkan jumlah trombosit|Demam|Muntah|Tekanan
Genus nyamuk penular demam berdarah|Aedes|Culex|Anopheles
Keracunan darah akibat infeksi berat|Sepsis|Anemia|Hemofilia
Pengerasan pembuluh nadi oleh zat kapur disebut ...sklerosis|Arterio|Multipel|Atero
Penyempitan pembuluh nadi oleh lemak disebut ...sklerosis|Atero|Arterio|Multipel
Endapan lemak pada dinding pembuluh nadi|Plak|Glukosa|Kolesterol
Lemak yang mengendap di pembuluh darah|Kolesterol|Glukosa|Plak
Kolesterol jahat|LDL|HDL|ATP
Kolesterol baik|HDL|ATP|LDL
Kematian otot karena tersumbatnya koroner disebut ... miokard|Infark|Aritmia|Angina
Nyeri dada karena kurangnya aliran koroner|Angina|Infark|Aritmia
Gangguan irama denyut jantung|Aritmia|Infark|Angina
Denyut jantung terlalu cepat|Takikardia|Bradikardia|Hipertensi
Denyut jantung terlalu lambat|Bradikardia|Hipertensi|Takikardia
Wasir|Hemoroid|Varises|Aneurisma
Pelebaran vena di sekitar anus|Wasir|Gangren|Aneurisma
Gumpalan yang terbawa aliran darah lalu menyumbat|Embolus|Gangren|Aneurisma
Penggelembungan dinding arteri|Aneurisma|Embolus|Gangren
Kematian jaringan karena aliran darah terhenti|Gangren|Embolus|Wasir
Penyakit jantung akibat infeksi streptokokus disebut jantung ...|Rematik|Koroner|Bawaan
Kelainan jantung sejak lahir disebut jantung ...|Bawaan|Rematik|Koroner
Warna kulit bayi yang jantungnya berlubang|Biru|Hijau|Kuning
Penyempitan pembuluh jari karena dingin disebut penyakit ...|Raynaud|Graves|Addison
Alat perekam aktivitas listrik jantung|EKG|USG|Spirometer
Nama lain tensimeter adalah ...manometer|Sphygmo|Kalori|Spiro
Cairan logam pada tensimeter lama|Merkuri|Minyak|Alkohol
Tekanan sistol normal sekitar ... dua puluh mmHg|Seratus|Dua ratus|Tiga ratus
Denyut jantung normal kira-kira ... kali per menit|Tujuh puluh|Dua puluh|Seratus lima puluh
Volume darah orang dewasa kira-kira|Lima liter|Sepuluh liter|Satu liter
Alat pacu jantung buatan|Pacemaker|Stent|Kateter
Tabung kecil pembuka pembuluh koroner|Stent|Kateter|Pacemaker
Selang kecil yang dimasukkan ke pembuluh darah|Kateter|Stent|Pacemaker
Operasi membuat jalan pintas aliran koroner|Bypass|Sesar|Laser mata
Organisasi pengelola donor darah di Indonesia|PMI|BMKG|IDI
Usia minimal donor darah|Tujuh belas|Tiga belas|Sepuluh
Kegiatan yang mempercepat denyut dan menyehatkan jantung|Olahraga|Tidur|Rokok
Benda yang asapnya mempersempit pembuluh darah|Rokok|Olahraga|Tidur
Bumbu yang bila berlebihan menaikkan tekanan darah|Garam|Lada|Gula
Keadaan tertekan yang menaikkan tekanan darah|Stres|Umur|Tinggi badan
Faktor usia yang memengaruhi denyut jantung|Umur|Stres|Tinggi badan
Cairan tubuh serangga|Hemolimfa|Plasma|Limfe
Vertebrata berjantung dua ruang|Ikan|Ayam|Katak
Vertebrata berjantung tiga ruang|Katak|Ikan|Ayam
Vertebrata bersayap yang berjantung empat ruang|Ayam|Katak|Ikan
Reptil dengan foramen Panizza|Buaya|Ular|Kadal
Lubang di antara dua lengkung aorta buaya disebut foramen ...|Panizza|Ovale|Magnum
Lubang di antara dua serambi jantung janin disebut foramen ...|Ovale|Panizza|Magnum
Hewan tanah yang memiliki lima pasang lengkung aorta|Cacing|Belalang|Laba-laba
Pigmen darah berwarna biru pada udang dan gurita|Hemosianin|Mioglobin|Hemoglobin
Sel darah merah muda yang baru lepas dari sumsum tulang|Retikulosit|Limfosit|Trombosit
Zat antipembeku darah dari semanggi busuk|Dikumarol|Statin|Aspirin
Obat pengencer darah yang juga meredakan nyeri|Aspirin|Dikumarol|Statin
Golongan obat penurun kolesterol|Statin|Aspirin|Dikumarol
Obat pelebar pembuluh koroner adalah ...in|Nitrogliser|Peni|Insul
Alat kejut jantung disebut ...lator|Defibri|Osci|Venti
Singkatan resusitasi jantung paru|RJP|EKG|PMI
Ilmu tentang jantung|Kardiologi|Neurologi|Nefrologi
Sistem peredaran darah disebut sistem ...vaskuler|Kardio|Neuro|Gastro
Penyempitan katup atau pembuluh|Stenosis|Palpitasi|Syok
Jantung berdebar yang terasa oleh penderitanya|Palpitasi|Stenosis|Pingsan
Keadaan gawat karena tekanan darah turun drastis|Syok|Stenosis|Palpitasi
Hilang kesadaran sementara karena kurangnya aliran darah ke otak|Pingsan|Palpitasi|Syok
Lebam karena pecahnya kapiler di bawah kulit|Memar|Hemoragi|Hematoma
Kumpulan darah beku di bawah kulit|Hematoma|Memar|Hemoragi
Istilah ilmiah perdarahan|Hemoragi|Memar|Hematoma
Kulit menguning karena bilirubin darah tinggi|Ikterus|Anemia|Sianosis
Jarum kecil untuk menusuk ujung jari saat tes darah|Lanset|Kateter|Stetoskop
Tempat pengambilan darah untuk tes golongan|Jari|Telinga|Lutut` },

  { id: 'napas', nama: 'Sistem pernapasan', ikon: '🫁', soal: `
Tempat udara disaring, dihangatkan, dan dilembapkan|Hidung|Laring|Bronkus
Persimpangan saluran napas dan saluran makanan|Faring|Laring|Trakea
Pangkal tenggorokan tempat pita suara|Laring|Faring|Trakea
Katup yang menutup saluran napas saat menelan|Epiglotis|Uvula|Diafragma
Batang tenggorokan|Trakea|Laring|Esofagus
Cabang batang tenggorokan menuju paru-paru|Bronkus|Trakea|Laring
Cabang halus di dalam paru-paru|Bronkiolus|Bronkus|Trakea
Gelembung tempat pertukaran gas|Alveolus|Bronkus|Pleura
Selaput pembungkus paru-paru|Pleura|Perikardium|Meninges
Sekat antara rongga dada dan rongga perut|Diafragma|Pleura|Interkostal
Otot di antara tulang rusuk|Interkostal|Diafragma|Bisep
Proses menghirup udara|Inspirasi|Ekspirasi|Difusi
Proses mengembuskan udara|Ekspirasi|Inspirasi|Osmosis
Pernapasan yang menggunakan otot antartulang rusuk disebut pernapasan ...|Dada|Perut|Kulit
Pernapasan yang menggunakan otot diafragma disebut pernapasan ...|Perut|Dada|Kulit
Gas yang diperlukan untuk respirasi sel|Oksigen|Karbon dioksida|Nitrogen
Cara gas berpindah dari alveolus ke kapiler darah|Difusi|Osmosis|Fagositosis
Zat yang mencegah gelembung paru-paru mengempis|Surfaktan|Mukus|Hemoglobin
Rambut getar yang mendorong lendir dan debu keluar|Silia|Alveolus|Surfaktan
Lendir penangkap debu di saluran napas|Mukus|Surfaktan|Pleura
Udara pernapasan biasa sekitar 500 mL disebut volume ...|Tidal|Residu|Cadangan
Udara yang selalu tersisa di dalam paru-paru|Residu|Tidal|Komplementer
Kapasitas maksimum udara yang dapat diembuskan setelah menarik napas sedalam-dalamnya|Vital|Tidal|Residu
Alat pengukur volume udara pernapasan|Spirometer|Oksimeter|Tensimeter
Alat pengukur kadar oksigen darah yang dijepit di jari|Oksimeter|Spirometer|Termometer
Pusat pengatur pernapasan di otak disebut ... oblongata|Medula|Korteks|Lobus
Bentuk ion sebagian besar karbon dioksida saat diangkut darah|Bikarbonat|Klorida|Fosfat
Penyempitan saluran napas yang menimbulkan bunyi mengi|Asma|Sinusitis|Difteri
Radang cabang batang tenggorokan|Bronkitis|Faringitis|Rinitis
Radang paru-paru sehingga alveolus berisi cairan|Pneumonia|Asma|Rinitis
Rusaknya dinding alveolus, sering akibat merokok|Emfisema|Influenza|Sinusitis
Penyakit paru-paru akibat Mycobacterium tuberculosis|TBC|Asma|Influenza
Radang tenggorokan|Faringitis|Sinusitis|Pneumonia
Radang rongga di sekitar hidung|Sinusitis|Bronkitis|Pleuritis
Radang selaput lendir hidung|Rinitis|Faringitis|Bronkitis
Gangguan pengangkutan atau penggunaan oksigen oleh jaringan|Asfiksia|Asidosis|Rinitis
Kekurangan oksigen pada jaringan|Hipoksia|Anoreksia|Hipotermia
Penyakit virus dengan gejala demam, batuk, dan pilek|Influenza|Asma|Emfisema
Infeksi bakteri yang membentuk selaput putih di tenggorokan|Difteri|Rinitis|Asma
Zat penyebab kecanduan pada rokok|Nikotin|Tar|Karbon monoksida
Zat lengket pada asap rokok yang memicu kanker|Tar|Nikotin|Kafein
Saluran udara terhalus pada serangga|Trakeolus|Bronkiolus|Alveolus
Lubang pernapasan pada serangga|Spirakel|Stomata|Lentisel
Alat pernapasan ikan|Insang|Paru-paru|Trakea
Refleks mengeluarkan debu dari hidung|Bersin|Cegukan|Menguap
Urutan udara setelah laring?|Trakea|Faring|Alveolus
Otot antartulang rusuk berkontraksi, rongga dada?|Membesar|Mengecil|Tetap
Saat inspirasi, diafragma?|Mendatar|Melengkung ke atas|Diam
Saat ekspirasi, tekanan udara paru-paru?|Lebih tinggi dari luar|Lebih rendah dari luar|Nol
Oksigen diangkut darah terutama sebagai?|Oksihemoglobin|Bikarbonat|Karbaminohemoglobin
CO₂ yang terikat hemoglobin disebut?|Karbaminohemoglobin|Oksihemoglobin|Methemoglobin
Enzim pembentuk asam karbonat di eritrosit?|Karbonat anhidrase|Amilase|Katalase
Gas beracun yang mengikat Hb lebih kuat dari oksigen?|Karbon monoksida|Nitrogen|Helium
Jumlah lobus paru-paru kanan?|3|2|4
Jumlah lobus paru-paru kiri?|2|3|5
Dinding trakea tersusun atas cincin?|Tulang rawan|Tulang keras|Otot lurik
Dinding alveolus setebal?|Satu lapis sel|Sepuluh lapis sel|Satu sentimeter
Pertukaran gas di alveolus disebut pernapasan?|Eksternal|Internal|Seluler
Pertukaran gas di jaringan tubuh disebut pernapasan?|Internal|Eksternal|Perut
Volume residu paru-paru orang dewasa sekitar?|1.000 mL|100 mL|5.000 mL
Volume tidal ditambah cadangan inspirasi dan ekspirasi?|Kapasitas vital|Kapasitas total|Volume residu
Napas cepat setelah lari dipicu naiknya kadar?|CO₂ darah|Oksigen darah|Nitrogen darah
Burung menyimpan udara di?|Pundi-pundi udara|Insang|Labirin
Katak dewasa bernapas dengan paru-paru dan?|Kulit|Trakea|Pundi udara
Kecebong bernapas dengan?|Insang|Paru-paru buku|Trakea
Cacing tanah bernapas dengan?|Kulit|Insang|Trakea
Alat bantu napas ikan lele di air berlumpur?|Arborescent|Pundi udara|Spirakel
Penutup insang ikan bertulang keras?|Operkulum|Epiglotis|Spirakel
Pita suara terdapat di?|Laring|Faring|Bronkus
Jakun tersusun dari tulang rawan?|Tiroid|Epiglotis|Hialin sendi
Tersedak terjadi bila makanan masuk ke?|Trakea|Esofagus|Lambung
Persentase oksigen di udara bebas sekitar?|21%|78%|50%
Persentase nitrogen di udara bebas sekitar?|78%|21%|4%
Penggunaan masker terutama mencegah penularan lewat?|Percikan ludah|Makanan|Gigitan serangga
Kanker paru-paru paling sering dikaitkan dengan?|Merokok|Kurang tidur|Makan pedas
Di dataran tinggi, jumlah eritrosit tubuh akan?|Bertambah|Berkurang|Habis
Radang selaput paru-paru disebut?|Pleuritis|Rinitis|Laringitis
Istilah ilmiah pernapasan|Respirasi|Digesti|Ekskresi
Tempat pertama masuknya udara adalah ... hidung|Rongga|Tulang|Lendir
Tulang berlapis di hidung yang menghangatkan udara|Konka|Septum|Sinus
Rongga berisi udara di tulang wajah|Sinus|Konka|Septum
Sel pembau di hidung disebut sel ...|Olfaktori|Optik|Goblet
Penyaring debu di lubang hidung|Rambut|Epiglotis|Pita suara
Tekak bagian belakang hidung|Nasofaring|Orofaring|Glotis
Tekak bagian belakang mulut|Orofaring|Nasofaring|Glotis
Celah di antara dua pita suara|Glotis|Nasofaring|Orofaring
Tonjolan tulang rawan tiroid pada leher|Jakun|Epiglotis|Karina
Tulang rawan laring yang membentuk jakun|Tiroid|Epiglotis|Krikoid
Tulang rawan laring berbentuk cincin|Krikoid|Tiroid|Epiglotis
Pita yang bergetar di laring disebut pita ...|Suara|Telinga|Udara
Bentuk tulang rawan penyangga trakea menyerupai ... tidak penuh|Cincin|Tabung|Bola
Titik percabangan trakea|Karina|Glotis|Alveolus
Sel penghasil lendir di trakea|Goblet|Kupffer|Schwann
Nama Latin paru-paru|Pulmo|Ren|Hepar
Gelambir paru-paru|Lobus|Karina|Pleura
Jumlah gelambir paru-paru kanan|Tiga|Dua|Empat
Jumlah gelambir paru-paru kiri|Dua|Empat|Tiga
Pleura yang menempel pada paru-paru|Viseralis|Parietalis|Pulmonalis
Pleura yang menempel pada dinding dada|Parietalis|Viseralis|Pulmonalis
Sel penyusun dinding alveolus|Pneumosit|Osteosit|Hepatosit
Pembuluh darah halus yang membungkus alveolus|Kapiler|Vena kava|Aorta
Sifat paru-paru yang mudah mengembang dan mengempis|Elastis|Rapuh|Kaku
Tulang yang terangkat saat menarik napas|Rusuk|Belikat|Selangka
Gerak diafragma saat mendatar ketika inspirasi|Turun|Berputar|Naik
Keadaan otot diafragma saat ekspirasi|Relaksasi|Kejang|Kontraksi
Keadaan otot diafragma saat inspirasi|Kontraksi|Relaksasi|Kejang
Tekanan rongga dada saat inspirasi menjadi lebih ... daripada udara luar|Rendah|Sama|Tinggi
Tekanan oksigen di alveolus lebih ... daripada di darah|Tinggi|Sama|Rendah
Pertukaran gas antara alveolus dan darah disebut respirasi ...|Eksternal|Seluler|Internal
Pertukaran gas antara darah dan jaringan disebut respirasi ...|Internal|Eksternal|Seluler
Penggunaan oksigen di mitokondria disebut respirasi ...|Seluler|Internal|Eksternal
Tekanan masing-masing gas dalam campuran disebut tekanan ...|Parsial|Turgor|Osmotik
Pengikat oksigen di sel darah merah|Hemoglobin|Mioglobin|Albumin
Protein pengikat oksigen di otot|Mioglobin|Albumin|Hemoglobin
Sel pengangkut oksigen|Eritrosit|Trombosit|Leukosit
Asam yang terbentuk dari karbon dioksida dan air|Karbonat|Laktat|Klorida
Enzim yang mempercepat pembentukan asam karbonat adalah karbonat ...|Anhidrase|Oksidase|Sintase
Karbon dioksida yang terikat Hb membentuk ...hemoglobin|Karbamino|Met|Oksi
Tempat reseptor kimia pemantau oksigen darah selain karotis|Aorta|Vena porta|Vena kava
Bagian batang otak yang ikut mengatur irama napas|Pons|Talamus|Serebrum
Saraf yang menggerakkan diafragma|Frenikus|Vagus|Optikus
Udara yang masih dapat dihirup setelah inspirasi biasa disebut udara ...ter|Komplemen|Residu|Suplemen
Udara yang masih dapat diembuskan setelah ekspirasi biasa|Suplementer|Residu|Komplementer
Udara suplementer disebut juga volume ... ekspirasi|Cadangan|Tidal|Residu
Jumlah kapasitas vital dan udara residu disebut kapasitas ... paru-paru|Total|Vital|Inspirasi
Volume udara pernapasan biasa dalam mL|Lima ratus|Seratus|Dua ribu
Volume udara residu kira-kira ... mL|Seribu|Lima ribu|Seratus
Banyaknya napas dalam satu menit disebut ... pernapasan|Frekuensi|Kapasitas|Volume
Faktor yang membuat napas bayi lebih cepat daripada orang dewasa|Umur|Suhu|Aktivitas
Faktor pernapasan yang meningkat saat demam|Suhu|Aktivitas|Umur
Faktor yang membuat napas lebih cepat saat berlari|Aktivitas|Umur|Suhu
Laki-laki dan perempuan berbeda frekuensi napas karena faktor jenis ...|Kelamin|Pekerjaan|Makanan
Pernapasan normal|Eupnea|Bradipnea|Takipnea
Berhentinya napas sementara|Apnea|Eupnea|Takipnea
Sesak napas|Dispnea|Takipnea|Apnea
Napas terlalu cepat|Takipnea|Dispnea|Bradipnea
Napas terlalu lambat|Bradipnea|Apnea|Takipnea
Grafik hasil pengukuran volume napas|Spirogram|Kariogram|Kardiogram
Alat untuk mendengarkan suara napas|Stetoskop|Nebulizer|Bronkoskop
Mesin bantu napas|Ventilator|Stetoskop|Bronkoskop
Alat pengubah obat cair menjadi uap|Nebulizer|Inhaler|Bronkoskop
Alat semprot hirup bagi penderita asma|Inhaler|Bronkoskop|Stetoskop
Alat untuk melihat bagian dalam saluran napas|Bronkoskop|Ventilator|Stetoskop
Foto dada dibuat dengan sinar ...|Rontgen|Inframerah|Gamma
Operasi membuat lubang napas di leher|Trakeostomi|Apendektomi|Tonsilektomi
Zat pengikat karbon dioksida pada percobaan respirasi|KOH|NaCl|Gula
Cairan berwarna penunjuk gerak udara pada respirometer|Eosin|Biuret|Iodin
Bahan biji yang sering dipakai pada percobaan respirasi|Kecambah|Kapas|Batu kecil
Air ... keruh membuktikan napas mengandung karbon dioksida|Kapur|Garam|Gula
Radang pangkal tenggorokan|Laringitis|Pleuritis|Tonsilitis
Radang amandel|Tonsilitis|Pleuritis|Laringitis
Radang selaput paru-paru|Pleuritis|Laringitis|Tonsilitis
Nama lain pilek|Selesma|Asma|Pneumonia
Hidung berair akibat infeksi virus|Pilek|Mimisan|Polip
Keluarnya darah dari hidung|Mimisan|Pilek|Polip
Daging tumbuh di dalam hidung|Polip|Pilek|Mimisan
Refleks membersihkan tenggorokan|Batuk|Menguap|Mendengkur
Kontraksi diafragma mendadak yang menimbulkan bunyi|Cegukan|Menguap|Mendengkur
Menarik napas dalam dengan mulut terbuka karena mengantuk|Menguap|Cegukan|Batuk
Suara napas saat tidur|Mendengkur|Menguap|Cegukan
Istilah medis mimisan|Epistaksis|Sianosis|Dispnea
Penyakit paru-paru yang paling erat dengan merokok|Kanker|Polip|Amandel
Penyakit paru-paru karena menghirup serat asbes|Asbestosis|Antrakosis|Bisinosis
Penyakit paru-paru karena menghirup debu pasir|Silikosis|Antrakosis|Bisinosis
Penyakit paru-paru karena menghirup debu batu bara|Antrakosis|Asbestosis|Bisinosis
Penyakit paru-paru karena menghirup debu kapas|Bisinosis|Silikosis|Asbestosis
Batuk rejan|Pertusis|Difteri|Tetanus
Singkatan infeksi saluran pernapasan akut|ISPA|PPOK|SARS
Singkatan penyakit paru obstruktif kronik|PPOK|SARS|ISPA
Penyakit pernapasan berat yang mewabah tahun 2003|SARS|ISPA|PPOK
Penyakit akibat virus corona 2019|Covid|Influenza|TBC
Penumpukan cairan di paru-paru disebut ... paru|Edema|Polip|Efusi
Penumpukan cairan di rongga pleura disebut ... pleura|Efusi|Edema|Polip
Masuknya udara ke rongga pleura disebut ...toraks|Pneumo|Hemo|Hidro
Mengempisnya paru-paru|Atelektasis|Anosmia|Sianosis
Membirunya bibir karena kekurangan oksigen|Sianosis|Atelektasis|Anosmia
Kecelakaan di air yang menyebabkan paru-paru terisi air|Tenggelam|Tersengat|Terkilir
Gas karbon ... pada asap kendaraan mengikat hemoglobin sangat kuat|Monoksida|Tetraklorida|Dioksida
Hasil pembakaran yang mengganggu pernapasan|Asap|Uap air|Embun
Pencemaran karena kebakaran hutan disebut ... asap|Kabut|Hujan|Awan
Lahan di Kalimantan yang asap kebakarannya mengganggu pernapasan|Gambut|Pasir|Kapur
Penutup hidung untuk menyaring debu|Masker|Topi|Sarung tangan
Benda yang asapnya merusak silia saluran napas|Rokok|Inhaler|Masker
Nama lain rokok elektrik|Vape|Cerutu|Shisha
Orang yang menghirup asap rokok orang lain disebut perokok ...|Pasif|Aktif|Berat
Penemu bakteri penyebab TBC|Koch|Fleming|Pasteur
Tes kulit untuk TBC|Mantoux|Ishihara|Widal
Obat TBC yang membuat urine kemerahan|Rifampisin|Antasida|Insulin
Imunisasi untuk mencegah TBC|BCG|MMR|DPT
Lendir yang diperiksa untuk memastikan TBC|Dahak|Urine|Keringat
Tutup insang ikan bertulang sejati|Operkulum|Filamen|Labirin
Lembaran insang berwarna merah|Filamen|Labirin|Operkulum
Lipatan halus pada lembaran insang|Lamela|Labirin|Filamen
Alat bantu napas pada ikan gabus dan lele|Labirin|Lamela|Filamen
Ikan yang dapat hidup di air miskin oksigen|Lele|Hiu|Tuna
Paru-paru laba-laba disebut paru-paru ...|Buku|Pohon|Daun
Alat pernapasan cacing tanah|Kulit|Insang|Trakea
Keadaan kulit cacing agar dapat bernapas|Lembap|Bersisik|Kering
Kegiatan burung ketika kantong udara paling berperan|Terbang|Tidur|Makan
Kotak suara burung|Siring|Epiglotis|Laring
Saluran pertukaran gas pada paru-paru burung|Parabronkus|Alveolus|Trakeolus
Anak katak yang bernapas dengan insang|Berudu|Nimfa|Larva nyamuk
Lubang hubungan rongga hidung dan mulut pada katak|Koana|Glotis|Spirakel
Mamalia laut yang bernapas dengan paru-paru|Paus|Hiu|Pari
Celah pernapasan pada daun|Stomata|Pneumatofor|Lentisel
Celah pernapasan pada batang|Lentisel|Stomata|Pneumatofor
Akar napas pada bakau|Pneumatofor|Stomata|Lentisel
Gas terbanyak di dalam udara yang dihirup|Nitrogen|Argon|Oksigen
Jalan napas yang tidak menyaring udara|Mulut|Hidung|Insang
Masuknya makanan ke saluran napas|Tersedak|Bersin|Cegukan
Pertolongan pertama orang tersedak disebut manuver ...|Heimlich|Valsava|Mantoux
Tempat tinggi dengan kadar oksigen tipis|Gunung|Lembah|Pantai
Olahraga air yang melatih kapasitas paru-paru|Renang|Panahan|Catur
Medula ... adalah pusat pengendali napas|Oblongata|Renalis|Spinalis
Ilmu tentang paru-paru|Pulmonologi|Kardiologi|Nefrologi
Tekanan di antara dua selaput paru-paru disebut tekanan ...|Intrapleura|Osmotik|Arteri
Pertukaran udara masuk dan keluar paru-paru|Ventilasi|Difusi|Oksidasi
Bagian rumah yang harus dibuka agar udara segar masuk|Jendela|Tirai|Lemari
Tempat paru-paru berada|Rongga dada|Rongga panggul|Rongga perut
Bunyi napas penderita asma|Mengi|Cegukan|Dengkur
Sekat pemisah dua lubang hidung|Septum|Sinus|Konka
Istilah medis dahak|Sputum|Serumen|Saliva
Respirasi sel yang memerlukan oksigen|Aerob|Fermentasi|Anaerob
Organel tempat oksigen dipakai|Mitokondria|Ribosom|Lisosom
Bahan yang dioksidasi dalam respirasi sel|Glukosa|Selulosa|Urea
Hasil utama respirasi sel yang dipakai untuk beraktivitas|Energi|Protein|Selulosa
Bakteri penyebab pneumonia dari pendingin ruangan|Legionella|Lactobacillus|Salmonella
Virus penyebab infeksi tenggorokan dan mata merah|Adenovirus|Rotavirus|HIV
Alat selam yang dilengkapi tabung udara|Skuba|Kateter|Sonar
Penyakit penyelam yang naik terlalu cepat|Dekompresi|Hipertensi|Asbestosis
Fibrosis ... membuat lendir paru-paru mengental|Kistik|Renal|Hepatik
Istilah medis kanker yang berasal dari jaringan epitel|Karsinoma|Sarkoma|Leukemia` },

  { id: 'gerak', nama: 'Sistem gerak', ikon: '🦴', soal: `
Alat gerak pasif|Tulang|Otot|Tendon
Alat gerak aktif|Otot|Tulang|Sendi
Hubungan antartulang yang memungkinkan gerakan|Sendi|Tendon|Sumsum
Kumpulan tulang pelindung otak|Tengkorak|Rusuk|Panggul
Tulang rahang bawah|Mandibula|Maksila|Klavikula
Tulang selangka|Klavikula|Skapula|Sternum
Tulang belikat|Skapula|Klavikula|Patela
Tulang dada|Sternum|Kosta|Skapula
Tulang rusuk|Kosta|Sternum|Sakrum
Tulang lengan atas|Humerus|Femur|Ulna
Tulang pengumpil|Radius|Ulna|Humerus
Tulang hasta|Ulna|Radius|Fibula
Tulang pergelangan tangan|Karpal|Tarsal|Falang
Ruas tulang jari|Falang|Karpal|Kosta
Tulang paha, tulang terpanjang pada manusia|Femur|Tibia|Humerus
Tulang tempurung lutut|Patela|Tibia|Tarsal
Tulang kering|Tibia|Fibula|Femur
Tulang betis|Fibula|Tibia|Patela
Tulang pergelangan kaki|Tarsal|Karpal|Metakarpal
Ruas tulang leher|Servikal|Lumbal|Torakal
Ruas tulang pinggang|Lumbal|Servikal|Torakal
Tulang kelangkang|Sakrum|Skapula|Sternum
Sel pembentuk tulang|Osteoblas|Osteoklas|Kondrosit
Sel perombak tulang|Osteoklas|Osteoblas|Osteosit
Sel tulang dewasa|Osteosit|Kondrosit|Osteoklas
Proses pembentukan tulang|Osifikasi|Fraktura|Fleksi
Tulang rawan|Kartilago|Ligamen|Tendon
Sel tulang rawan|Kondrosit|Osteosit|Miosit
Saluran berisi pembuluh darah dan saraf pada tulang kompak|Havers|Eustachius|Volkmann
Mineral utama penguat tulang|Kalsium|Iodium|Natrium
Jenis sendi pada siku dan lutut|Engsel|Peluru|Putar
Jenis sendi pada bahu dan pangkal paha|Peluru|Engsel|Pelana
Jenis sendi di antara tulang atlas dan pemutar|Putar|Engsel|Peluru
Jenis sendi pada pangkal ibu jari|Pelana|Peluru|Engsel
Cairan pelumas pada persendian|Sinovial|Limfe|Serebrospinal
Jaringan pengikat antartulang|Ligamen|Tendon|Kartilago
Jaringan pengikat otot dengan tulang|Tendon|Ligamen|Kartilago
Protein tipis pada serabut otot|Aktin|Miosin|Kolagen
Protein tebal pada serabut otot|Miosin|Aktin|Keratin
Satuan kontraksi otot di antara dua garis Z|Sarkomer|Nefron|Osteon
Otot lengan atas bagian depan|Bisep|Trisep|Deltoid
Otot lengan atas bagian belakang|Trisep|Bisep|Kuadrisep
Kerja dua otot yang berlawanan|Antagonis|Sinergis|Refleks
Kerja dua otot yang searah|Sinergis|Antagonis|Pasif
Gerak menekuk|Fleksi|Ekstensi|Abduksi
Gerak meluruskan|Ekstensi|Fleksi|Rotasi
Patah tulang|Fraktura|Artritis|Kram
Tulang belakang melengkung ke samping|Skoliosis|Kifosis|Lordosis
Tulang punggung terlalu melengkung ke belakang|Kifosis|Lordosis|Skoliosis
Tulang pinggang terlalu melengkung ke depan|Lordosis|Kifosis|Skoliosis
Peradangan pada persendian|Artritis|Fraktura|Rakitis
Kontraksi otot mendadak yang terasa nyeri|Kram|Atrofi|Hipertrofi
Otot yang bekerja sadar dan bergaris?|Otot lurik|Otot polos|Otot jantung
Otot pada dinding usus?|Otot polos|Otot lurik|Otot jantung
Otot bercabang yang bekerja tak sadar?|Otot jantung|Otot polos|Otot rangka
Jumlah tulang orang dewasa sekitar?|206|106|306
Jumlah pasang tulang rusuk manusia?|12|10|14
Jumlah ruas tulang leher?|7|5|12
Jumlah ruas tulang punggung?|12|7|5
Jumlah ruas tulang pinggang?|5|7|12
Hubungan tulang yang tidak dapat digerakkan?|Sinartrosis|Diartrosis|Amfiartrosis
Hubungan tulang yang bergerak bebas?|Diartrosis|Sinartrosis|Amfiartrosis
Hubungan antartulang tengkorak termasuk?|Sinartrosis|Diartrosis|Amfiartrosis
Rangka aksial meliputi?|Tengkorak dan rusuk|Lengan dan tungkai|Bahu dan panggul
Rangka apendikuler meliputi?|Lengan dan tungkai|Tulang belakang|Tengkorak
Contoh tulang pipa?|Tulang paha|Tulang dada|Tulang belikat
Contoh tulang pipih?|Tulang belikat|Tulang paha|Tulang hasta
Contoh tulang pendek?|Pergelangan tangan|Tulang betis|Tulang lengan atas
Sumsum merah tulang berfungsi membuat?|Sel darah|Cairan sendi|Empedu
Saat bisep berkontraksi, lengan bawah?|Terangkat|Lurus ke bawah|Berputar
Saat bisep berkontraksi, trisep?|Relaksasi|Berkontraksi|Putus
Gerak menjauhi sumbu tubuh?|Abduksi|Adduksi|Fleksi
Gerak mendekati sumbu tubuh?|Adduksi|Abduksi|Ekstensi
Gerak menengadahkan telapak tangan?|Supinasi|Pronasi|Elevasi
Gerak menelungkupkan telapak tangan?|Pronasi|Supinasi|Depresi
Energi langsung untuk kontraksi otot?|ATP|Urea|Laktat
Ion yang memicu kontraksi otot?|Kalsium|Klorida|Iodida
Protein pengikat oksigen di otot?|Mioglobin|Keratin|Kolagen
Kelainan tulang anak akibat kurang vitamin D?|Rakitis|Skorbut|Beri-beri
Tulang keropos pada lansia disebut?|Osteoporosis|Skoliosis|Rakitis
Vitamin yang membantu penyerapan kalsium?|Vitamin D|Vitamin K|Vitamin B1
Otot yang mengecil karena jarang digunakan?|Atrofi|Hipertrofi|Tetanus
Otot yang membesar karena latihan?|Hipertrofi|Atrofi|Distrofi
Kaku leher karena gerak yang salah?|Stiff|Tetanus|Fraktura
Tulang patah yang menembus kulit disebut patah tulang?|Terbuka|Tertutup|Retak rambut
Zat perekat yang membuat tulang anak lentur?|Kolagen|Kalsium fosfat|Kapur
Susunan tulang penyokong tubuh|Rangka|Sendi|Otot
Rangka sumbu tubuh|Aksial|Apendikuler|Viseral
Rangka anggota gerak|Apendikuler|Viseral|Aksial
Nama Latin tempurung kepala|Cranium|Sternum|Pelvis
Tulang dahi|Frontal|Parietal|Temporal
Tulang ubun-ubun|Parietal|Etmoid|Frontal
Tulang kepala belakang|Oksipital|Sfenoid|Temporal
Tulang pelipis|Temporal|Parietal|Sfenoid
Tulang baji|Sfenoid|Frontal|Etmoid
Tulang tapis|Etmoid|Sfenoid|Temporal
Tulang hidung|Nasal|Palatum|Lakrimal
Tulang rahang atas|Maksila|Lakrimal|Zigomatik
Tulang pipi|Zigomatik|Hioid|Lakrimal
Tulang air mata|Lakrimal|Nasal|Vomer
Tulang langit-langit|Palatum|Lakrimal|Zigomatik
Tulang sekat hidung|Vomer|Hioid|Lakrimal
Tulang pangkal lidah|Hioid|Palatum|Maksila
Ruas tulang belakang|Vertebra|Koksigeus|Torakal
Ruas tulang punggung|Torakal|Lumbal|Koksigeus
Tulang ekor|Koksigeus|Vertebra|Torakal
Ruas tulang leher pertama|Atlas|Aksis|Sakrum
Ruas tulang leher kedua|Aksis|Atlas|Sakrum
Tujuh pasang rusuk yang melekat langsung ke tulang dada disebut rusuk ...|Sejati|Melayang|Palsu
Tiga pasang rusuk yang melekat ke rusuk di atasnya disebut rusuk ...|Palsu|Melayang|Sejati
Dua pasang rusuk yang ujungnya bebas disebut rusuk ...|Melayang|Palsu|Sejati
Bagian hulu tulang dada|Manubrium|Skapula|Klavikula
Taju pedang di ujung tulang dada disebut prosesus ...|Xifoid|Mastoid|Koronoid
Tulang telapak tangan|Metakarpal|Metatarsal|Kalkaneus
Tulang telapak kaki|Metatarsal|Kalkaneus|Metakarpal
Tulang tumit|Kalkaneus|Metakarpal|Metatarsal
Gelang panggul|Pelvis|Asetabulum|Iskium
Tulang usus pada panggul|Ilium|Pubis|Pelvis
Tulang duduk|Iskium|Asetabulum|Pelvis
Tulang kemaluan|Pubis|Pelvis|Iskium
Lekuk panggul tempat kepala tulang paha|Asetabulum|Iskium|Pelvis
Tulang paha termasuk bentuk tulang ...|Pipa|Pipih|Pendek
Tulang belikat dan dada termasuk bentuk tulang ...|Pipih|Pipa|Pendek
Tulang pergelangan tangan termasuk bentuk tulang ...|Pendek|Pipa|Pipih
Tulang belakang termasuk tulang tidak beraturan atau tulang ...|Irreguler|Sesamoid|Pipih
Ujung tulang pipa|Epifisis|Metafisis|Diafisis
Batang tulang pipa|Diafisis|Metafisis|Epifisis
Bagian di antara ujung dan batang tulang pipa|Metafisis|Diafisis|Epifisis
Tempat pertumbuhan memanjang tulang disebut ... epifisis|Cakra|Rongga|Sendi
Selaput pembungkus tulang|Periosteum|Endosteum|Sarkolema
Selaput pelapis rongga dalam tulang|Endosteum|Fasia|Sarkolema
Selaput pembungkus otot|Fasia|Sarkolema|Endosteum
Membran sel otot|Sarkolema|Endosteum|Periosteum
Tulang keras yang rapat disebut tulang ...|Kompak|Rawan|Spons
Tulang berongga disebut tulang ...|Spons|Kompak|Rawan
Balok-balok kecil pada tulang spons|Trabekula|Kanalikuli|Lamela
Rongga tempat sel tulang|Lakuna|Trabekula|Lamela
Lapisan matriks melingkar pada tulang|Lamela|Kanalikuli|Lakuna
Saluran halus penghubung antarsel tulang|Kanalikuli|Lakuna|Trabekula
Pengisi rongga tulang yang membentuk sel darah|Sumsum|Sinovial|Limfe
Nama lain sistem Havers|Osteon|Nefron|Sarkomer
Protein pada matriks tulang|Kolagen|Miosin|Hemoglobin
Mineral tulang selain kalsium|Fosfor|Seng|Iodium
Sumber sinar pembentuk vitamin D|Matahari|Lampu neon|Bulan
Zat perekat pada tulang rawan|Kondrin|Lignin|Pektin
Tulang rawan bening pada ujung rusuk|Hialin|Elastis|Fibrosa
Tulang rawan pada ruas tulang belakang|Fibrosa|Elastis|Hialin
Tulang rawan pada daun telinga|Elastis|Fibrosa|Hialin
Istilah ilmiah persendian|Artikulasi|Ekskresi|Osifikasi
Persendian yang tidak dapat digerakkan|Sinartrosis|Amfiartrosis|Diartrosis
Persendian yang dapat digerakkan bebas|Diartrosis|Amfiartrosis|Sinartrosis
Sambungan antartulang tengkorak|Sutura|Diartrosis|Simfisis
Hubungan antara dua tulang kemaluan|Simfisis|Diartrosis|Sutura
Sendi di antara tulang pergelangan tangan disebut sendi ...|Geser|Peluru|Gulung
Sendi pergelangan tangan yang berbentuk elips disebut sendi ...|Gulung|Peluru|Geser
Istilah ilmiah sendi yang bergerak dua arah di pergelangan tangan|Ellipsoid|Sellaris|Sferoidal
Persendian di tengah lengan|Siku|Bahu|Lutut
Persendian di tengah tungkai|Lutut|Siku|Bahu
Persendian di pangkal lengan|Bahu|Siku|Lutut
Bantalan tulang rawan di lutut|Meniskus|Bursa|Ligamen
Kantong cairan kecil pengurang gesekan di sekitar sendi|Bursa|Ligamen|Meniskus
Nama lain otot rangka|Lurik|Jantung|Polos
Otot pada dinding organ dalam|Polos|Jantung|Lurik
Otot yang bekerja seumur hidup tanpa lelah|Jantung|Polos|Lurik
Kerja otot rangka dipengaruhi kehendak sehingga disebut otot ...|Sadar|Refleks|Otonom
Bentuk sel otot polos|Gelendong|Silindris|Kubus
Jumlah inti sel otot rangka|Banyak|Tidak ada|Satu
Bagian tengah otot yang menggembung disebut empal atau ...|Ventrikel|Origo|Tendon
Ujung otot yang melekat pada tulang yang tidak bergerak|Origo|Ventrikel|Insersio
Ujung otot yang melekat pada tulang yang bergerak|Insersio|Origo|Ventrikel
Serabut halus di dalam sel otot|Miofibril|Sarkoplasma|Sarkolema
Sitoplasma sel otot|Sarkoplasma|Miofibril|Sarkolema
Protein otot yang mengikat kalsium|Troponin|Tropomiosin|Kolagen
Protein penutup sisi aktif aktin|Tropomiosin|Troponin|Kolagen
Zat pemicu kontraksi otot dari ujung saraf|Asetilkolin|Insulin|Melatonin
Sumber energi langsung untuk kontraksi otot|ATP|DNA|Urea
Cadangan energi otot adalah ... fosfat|Kreatin|Seng|Kalsium
Cadangan gula di dalam otot|Glikogen|Laktosa|Amilum
Asam penyebab pegal saat otot kekurangan oksigen|Laktat|Urat|Klorida
Protein penyimpan oksigen di otot|Mioglobin|Hemosianin|Keratin
Ilmuwan pencetus teori pergeseran filamen otot|Huxley|Mendel|Fischer
Kontraksi ringan otot yang terus-menerus|Tonus|Relaksasi|Kontraksi
Pemendekan otot|Kontraksi|Relaksasi|Tonus
Kembalinya otot ke keadaan semula|Relaksasi|Tonus|Kontraksi
Gerak mengangkat|Elevasi|Adduksi|Abduksi
Gerak menurunkan|Depresi|Elevasi|Abduksi
Gerak memiringkan telapak kaki ke dalam|Inversi|Supinasi|Eversi
Gerak memiringkan telapak kaki ke luar|Eversi|Inversi|Rotasi
Gerak memutar|Rotasi|Eversi|Supinasi
Otot bahu berbentuk segitiga|Deltoid|Pektoralis|Trapezius
Otot dada|Pektoralis|Deltoid|Gluteus
Otot punggung atas dan leher|Trapezius|Pektoralis|Gluteus
Otot bokong|Gluteus|Trapezius|Deltoid
Otot paha depan berkepala empat|Kuadrisep|Diafragma|Hamstring
Otot paha belakang|Hamstring|Kuadrisep|Masseter
Otot pengunyah|Masseter|Kuadrisep|Diafragma
Otot sekat rongga dada dan perut|Diafragma|Hamstring|Masseter
Otot betis disebut ...knemius|Gastro|Neuro|Kardio
Tendon di atas tumit|Achilles|Patela|Bisep
Mengecilnya otot|Atrofi|Hipertrofi|Distrofi
Membesarnya otot karena latihan|Hipertrofi|Distrofi|Atrofi
Ligamen tertarik karena gerakan tiba-tiba|Keseleo|Fraktura|Dislokasi
Bergesernya tulang dari sendi|Dislokasi|Ankilosis|Keseleo
Sendi kaku karena tulang menyatu|Ankilosis|Fraktura|Keseleo
Nama lain keseleo|Terkilir|Patah|Lumpuh
Kaki berbentuk O atau X karena kekurangan vitamin D pada anak|Rakitis|Artritis|Gout
Pelunakan tulang pada orang dewasa disebut ...ia|Osteomalas|Leukem|Hemofil
Tulang keropos disebut ...sis|Osteoporo|Skolio|Nekro
Osteoporosis disebut tulang ...|Keropos|Kompak|Rawan
Masa ketika perempuan lebih berisiko mengalami pengeroposan tulang|Menopause|Pubertas|Balita
Radang sendi karena asam urat|Gout|Rematik|Skoliosis
Istilah umum nyeri sendi menahun|Rematik|Gout|Skoliosis
Patah tulang tanpa merobek kulit disebut fraktura ...|Tertutup|Kompresi|Terbuka
Patah tulang yang menembus kulit disebut fraktura ...|Terbuka|Kompresi|Tertutup
Patah tulang yang tidak sempurna pada anak|Greenstick|Dislokasi|Kominutif
Pembalut keras untuk menyangga tulang patah|Gips|Bidai|Plester luka
Penyangga sementara tulang yang patah|Bidai|Plester luka|Gips
Pemeriksaan patah tulang dengan sinar X disebut foto ...|Rontgen|EKG|USG
Cabang kedokteran tentang tulang|Ortopedi|Kardiologi|Pediatri
Otot leher yang salah gerak disebut ... leher|Kaku|Kram|Lemas
Istilah asing kaku leher adalah ... neck|Stiff|Weak|Long
Kejang otot akibat racun bakteri Clostridium|Tetanus|Tifus|Polio
Terjepitnya saraf oleh bantalan ruas tulang belakang disebut ... nukleus pulposus|Hernia|Kista|Tumor
Istilah asing kelelahan otot|Fatigue|Stretching|Reflex
Kegiatan sebelum olahraga untuk mencegah cedera|Pemanasan|Istirahat total|Pendinginan
Minuman sumber kalsium untuk tulang|Susu|Teh|Kopi
Ikan kecil yang dimakan bersama tulangnya sebagai sumber kalsium|Ikan teri|Ikan paus|Ikan hiu` },

  { id: 'enzim', nama: 'Enzim & metabolisme', ikon: '⚗️', soal: `
Biokatalisator yang mempercepat reaksi dalam tubuh|Enzim|Hormon|Vitamin
Zat yang diubah oleh biokatalisator|Substrat|Produk|Inhibitor
Zat hasil reaksi|Produk|Substrat|Kofaktor
Zat penyusun utama biokatalisator|Protein|Lemak|Karbohidrat
Bagian protein pada enzim yang lengkap|Apoenzim|Koenzim|Kofaktor
Komponen bukan protein yang membantu kerja enzim|Kofaktor|Substrat|Inhibitor
Senyawa organik pembantu enzim, contohnya NAD|Koenzim|Apoenzim|Substrat
Enzim lengkap yang terdiri atas bagian protein dan bukan protein|Holoenzim|Apoenzim|Koenzim
Energi yang diturunkan oleh enzim agar reaksi mudah berlangsung|Aktivasi|Kinetik|Potensial
Pencetus teori gembok dan kunci|Fischer|Koshland|Krebs
Pencetus teori kecocokan terinduksi|Koshland|Fischer|Calvin
Zat penghambat kerja enzim|Inhibitor|Aktivator|Kofaktor
Penghambat yang bersaing menempati sisi aktif|Kompetitif|Nonkompetitif|Aktivator
Rusaknya struktur protein akibat suhu terlalu tinggi|Denaturasi|Fermentasi|Replikasi
Faktor kerja enzim yang diukur dengan termometer|Suhu|pH|Konsentrasi
Enzim pengurai hidrogen peroksida|Katalase|Amilase|Lipase
Enzim pengurai pati|Amilase|Lipase|Protease
Enzim pengurai lemak|Lipase|Amilase|Protease
Kelompok enzim pengurai protein|Protease|Lipase|Amilase
Enzim pengurai maltosa|Maltase|Laktase|Sukrase
Enzim pengurai gula susu|Laktase|Maltase|Lipase
Seluruh reaksi kimia di dalam sel|Metabolisme|Anabolisme|Homeostasis
Reaksi penyusunan zat sederhana menjadi kompleks|Anabolisme|Katabolisme|Ekskresi
Reaksi penguraian zat kompleks menjadi sederhana|Katabolisme|Anabolisme|Sintesis
Molekul pembawa energi yang memiliki tiga gugus fosfat|ATP|ADP|AMP
Tahap pemecahan glukosa menjadi asam piruvat di sitosol|Glikolisis|Siklus Krebs|Transpor elektron
Senyawa akhir pemecahan glukosa di sitosol|Piruvat|Sitrat|Laktat
Nama lain siklus asam sitrat|Krebs|Calvin|Cori
Senyawa pertama yang terbentuk pada siklus di matriks mitokondria|Sitrat|Piruvat|Laktat
Senyawa hasil dekarboksilasi oksidatif adalah ...-KoA|Asetil|Metil|Etil
Pembawa elektron hasil reduksi NAD|NADH|ADP|FAD
Penerima elektron terakhir pada respirasi aerob|Oksigen|Nitrogen|Karbon dioksida
Respirasi yang memerlukan oksigen|Aerob|Anaerob|Fermentatif
Respirasi yang berlangsung tanpa oksigen|Anaerob|Aerob|Fotosintetik
Penguraian glukosa tanpa oksigen yang menghasilkan alkohol atau asam laktat|Fermentasi|Fotosintesis|Transpirasi
Asam yang terbentuk pada otot saat kekurangan oksigen|Laktat|Sitrat|Klorida
Alkohol hasil kerja ragi|Etanol|Metanol|Gliserol
Pigmen hijau penangkap energi cahaya|Klorofil|Melanin|Hemoglobin
Penguraian air oleh cahaya|Fotolisis|Glikolisis|Hidrolisis
Kumpulan pigmen penangkap cahaya di membran tilakoid|Fotosistem|Ribosom|Polisom
Tempat berlangsungnya reaksi gelap|Stroma|Grana|Krista
Siklus pengikatan karbon dioksida pada reaksi gelap|Calvin|Krebs|Ornitin
Enzim pengikat karbon dioksida pada fotosintesis|Rubisco|Katalase|Amilase
Gula sederhana yang menjadi bahan utama respirasi|Glukosa|Selulosa|Gliserol
Nama lain pati|Amilum|Glikogen|Selulosa
Ilmuwan yang membuktikan tumbuhan air melepas oksigen saat terkena cahaya|Ingenhousz|Engelmann|Blackman
Bagian enzim tempat substrat menempel?|Sisi aktif|Sisi alosterik|Gugus fosfat
Penghambat nonkompetitif menempel di?|Sisi alosterik|Sisi aktif|Substrat
Enzim bekerja khusus untuk satu substrat, disebut?|Spesifik|Reversibel|Alosterik
Setelah reaksi selesai, enzim?|Tetap dan dipakai lagi|Habis bereaksi|Menjadi produk
Suhu optimum enzim tubuh manusia sekitar?|37°C|10°C|80°C
Pada suhu sangat rendah, enzim?|Tidak aktif sementara|Rusak permanen|Bekerja tercepat
pH optimum pepsin sekitar?|2|7|10
pH optimum tripsin sekitar?|8|2|4
Pepsin bekerja di organ?|Lambung|Mulut|Usus besar
Amilase di mulut disebut juga?|Ptialin|Renin|Tripsin
Glikolisis berlangsung di?|Sitosol|Matriks mitokondria|Stroma
Siklus Krebs berlangsung di?|Matriks mitokondria|Sitosol|Tilakoid
Transpor elektron respirasi berlangsung di?|Krista mitokondria|Sitosol|Stroma
Hasil bersih ATP dari glikolisis?|2|4|34
Satu glukosa menghasilkan berapa asam piruvat?|2|1|6
Tahap respirasi penghasil ATP terbanyak?|Transpor elektron|Glikolisis|Siklus Krebs
Hasil akhir transpor elektron selain ATP?|Air|Glukosa|Etanol
Gas yang dilepaskan pada siklus Krebs?|CO₂|O₂|H₂
Fermentasi alkohol menghasilkan etanol dan?|CO₂|O₂|Asam laktat
Pegal setelah lari cepat dikaitkan dengan?|Asam laktat|Etanol|Asam sitrat
Reaksi terang berlangsung di?|Tilakoid|Stroma|Sitosol
Reaksi terang menghasilkan ATP, O₂, dan?|NADPH|Glukosa|CO₂
Oksigen fotosintesis berasal dari penguraian?|Air|CO₂|Glukosa
Bahan baku fotosintesis?|CO₂ dan air|O₂ dan glukosa|Glukosa dan air
Pusat reaksi fotosistem II adalah klorofil?|P680|P700|P500
Pusat reaksi fotosistem I adalah klorofil?|P700|P680|P400
Molekul pengikat CO₂ pada siklus Calvin?|RuBP|PGA|PGAL
Contoh tumbuhan C4?|Jagung|Kaktus|Kedelai
Contoh tumbuhan CAM?|Nanas|Jagung|Padi
Contoh reaksi anabolisme?|Fotosintesis|Respirasi|Glikolisis
Contoh reaksi katabolisme?|Respirasi sel|Fotosintesis|Sintesis protein
Uji iodin pada daun membuktikan adanya?|Amilum|Protein|Lemak
Percobaan Engelmann memakai alga dan?|Bakteri aerob|Jamur|Cacing
Lemak diuraikan menjadi asam lemak dan?|Gliserol|Glukosa|Asam amino
Protein diuraikan menjadi?|Asam amino|Asam lemak|Glukosa
Sebutan enzim sebagai pemercepat reaksi di dalam makhluk hidup|Biokatalis|Substrat|Inhibitor
Ilmuwan yang menemukan enzim dalam sari ragi|Buchner|Sumner|Mitchell
Ilmuwan yang pertama mengkristalkan enzim urease|Sumner|Buchner|Mitchell
Ilmuwan yang mencetuskan istilah enzim|Kuhne|Buchner|Mitchell
Ilmuwan pencetus teori kemiosmosis|Mitchell|Kuhne|Sumner
Enzim pengurai urea|Urease|Nuklease|Selulase
Enzim pengurai gula tebu|Sukrase|Selulase|Nuklease
Enzim pengurai serat tumbuhan|Selulase|Nuklease|Fosfatase
Enzim pengurai asam nukleat|Nuklease|Sukrase|Selulase
Enzim pelepas gugus fosfat|Fosfatase|Nuklease|Urease
Bentuk protein enzim yang membulat|Globular|Kristal|Fibrosa
Bagian enzim tempat melekatnya substrat disebut sisi ...|Aktif|Pasif|Alosterik
Sisi lain enzim tempat melekatnya penghambat nonkompetitif|Alosterik|Sisi netral|Sisi aktif
Gabungan enzim dan substrat membentuk ... enzim-substrat|Kompleks|Kristal|Polimer
Sifat enzim yang hanya bekerja pada zat tertentu|Spesifik|Reversibel|Termolabil
Sifat reaksi enzim yang dapat berjalan bolak-balik|Reversibel|Spesifik|Koloid
Sifat enzim yang mudah rusak oleh panas|Termolabil|Koloid|Reversibel
Sifat enzim yang memiliki permukaan luas di dalam larutan|Koloid|Spesifik|Reversibel
Enzim yang bekerja di dalam sel|Intrasel|Ekstrasel|Antarsel
Enzim yang bekerja di luar sel|Ekstrasel|Intrasel|Antarsel
Teori Fischer disebut teori ... dan kunci|Gembok|Magnet|Paku
Peran substrat dalam teori Fischer|Kunci|Engsel|Gembok
Teori Koshland disebut kecocokan ter...|Induksi|Kunci|Hambat
Kofaktor yang terikat kuat pada enzim disebut gugus ...|Prostetik|Hidroksil|Karboksil
Zat yang meningkatkan kerja enzim|Aktivator|Substrat|Inhibitor
Ion seperti seng dan magnesium termasuk kofaktor ion ...|Logam|Hidroksida|Klorida
Mineral pusat molekul klorofil|Magnesium|Besi|Tembaga
Bahan pembentuk koenzim, terutama golongan B|Vitamin|Karbohidrat|Lemak
Vitamin pembentuk NAD|Niasin|Tiamin|Riboflavin
Vitamin pembentuk FAD|Riboflavin|Tiamin|Niasin
Vitamin B1 yang membantu reaksi piruvat menjadi asetil-KoA|Tiamin|Niasin|Riboflavin
Suhu atau pH terbaik bagi kerja enzim|Optimum|Maksimum|Minimum
Suasana pH yang cocok bagi amilase ludah|Netral|Asam|Basa
Suasana pH yang cocok bagi pepsin|Asam|Netral|Basa
Suasana pH yang cocok bagi tripsin|Basa|Asam|Netral
Kepekatan enzim atau substrat yang memengaruhi laju reaksi|Konsentrasi|Warna|Bau
Keadaan ketika semua sisi aktif sudah terisi substrat|Jenuh|Beku|Encer
Racun yang menghambat enzim respirasi|Sianida|Glukosa|Garam
Enzim lambung pemecah protein|Pepsin|Tripsin|Renin
Enzim pankreas pemecah protein|Tripsin|Pepsin|Renin
Enzim penggumpal susu di lambung bayi|Renin|Tripsin|Pepsin
Enzim pemindah gugus fosfat dari ATP|Kinase|Hidrolase|Isomerase
Kelompok enzim penyambung dua molekul|Ligase|Hidrolase|Liase
Kelompok enzim pengubah susunan molekul menjadi isomernya|Isomerase|Hidrolase|Ligase
Kelompok enzim yang memutus ikatan dengan bantuan air|Hidrolase|Isomerase|Kinase
Kelompok enzim yang memutus ikatan tanpa bantuan air|Liase|Hidrolase|Ligase
Enzim yang bekerja pertama kali dalam glikolisis|Heksokinase|Katalase|Lipase
Kelompok enzim pemindah gugus|Transferase|Hidrolase|Isomerase
ATP ... adalah enzim pembuat ATP|Sintase|Fosfatase|Hidrolase
Enzim getah pepaya pelunak daging|Papain|Bromelin|Renin
Enzim pada nanas pelunak daging|Bromelin|Papain|Renin
Gula hasil penguraian pati oleh amilase|Maltosa|Sukrosa|Laktosa
Gula dalam susu|Laktosa|Sukrosa|Maltosa
Gula tebu|Sukrosa|Laktosa|Maltosa
Zat yang diuraikan lipase|Lipid|Protein|Pati
Hasil penguraian lemak selain asam lemak|Gliserol|Asam amino|Glukosa
Hasil akhir penguraian protein adalah asam ...|Amino|Laktat|Lemak
Bahan hewan yang dipakai pada percobaan katalase|Hati|Bulu|Kuku
Umbi yang dapat dipakai pada percobaan katalase|Kentang|Kertas|Kapas
Tanda adanya oksigen pada percobaan katalase|Gelembung|Endapan merah|Bau harum
Bara lidi yang dimasukkan ke tabung oksigen akan me...|Nyala|Leleh|Beku
Hasil penguraian hidrogen peroksida selain oksigen|Air|Garam|Glukosa
Air pada keadaan ini merusak enzim katalase|Mendidih|Suam-suam kuku|Dingin
Nama lain katabolisme|Disimilasi|Asimilasi|Ekskresi
Nama lain anabolisme|Asimilasi|Disimilasi|Ekskresi
Reaksi yang memerlukan energi|Endergonik|Eksergonik|Isotonik
Reaksi yang melepaskan energi|Eksergonik|Isotonik|Endergonik
Reaksi pelepasan elektron|Oksidasi|Reduksi|Hidrolisis
Reaksi penerimaan elektron|Reduksi|Hidrolisis|Oksidasi
Molekul yang terbentuk setelah ATP kehilangan satu fosfat|ADP|GTP|AMP
Molekul adenosin yang memiliki satu gugus fosfat|AMP|ADP|GTP
Huruf A pada ATP berasal dari kata ...|Adenosin|Asetil|Amonium
Penambahan gugus fosfat|Fosforilasi|Metilasi|Deaminasi
Gula penyusun ATP|Ribosa|Deoksiribosa|Glukosa
Koenzim pembawa hidrogen yang berasal dari niasin|NAD|FAD|Koenzim A
Koenzim pembawa hidrogen yang berasal dari riboflavin|FAD|Koenzim A|NAD
Pembawa elektron hasil reduksi FAD|FADH|ATP|NADH
Tempat berlangsungnya glikolisis|Sitosol|Matriks|Krista
Tempat berlangsungnya siklus Krebs|Matriks|Sitosol|Krista
Tempat berlangsungnya transpor elektron pada mitokondria|Krista|Matriks|Sitosol
Organel tempat respirasi aerob|Mitokondria|Kloroplas|Ribosom
Organel tempat pembentukan glukosa pada tumbuhan|Kloroplas|Ribosom|Mitokondria
Jumlah ATP bersih dari glikolisis|Dua|Delapan|Empat
Jumlah seluruh ATP yang dihasilkan glikolisis sebelum dikurangi pemakaian|Empat|Dua|Tiga puluh dua
Jumlah atom karbon pada asam piruvat|Tiga|Enam|Lima
Jumlah atom karbon pada glukosa|Enam|Lima|Tiga
Penguraian glukosa untuk menghasilkan energi|Respirasi|Transpirasi|Fotosintesis
Gas sisa respirasi adalah ... dioksida|Karbon|Belerang|Nitrogen
Protein pembawa elektron yang mengandung besi|Sitokrom|Ubikuinon|Hemoglobin
Pembawa elektron yang disebut juga koenzim Q|Ubikuinon|Hemoglobin|Sitokrom
Pembentukan ATP karena aliran ion hidrogen melalui ATP sintase|Kemiosmosis|Glikolisis|Fotolisis
Ion hidrogen yang mengalir melalui ATP sintase|Proton|Neutron|Elektron
Partikel yang dipindahkan dalam rantai transpor|Elektron|Proton|Neutron
Nama depan Krebs, penemu siklus asam sitrat|Hans|Louis|Robert
Jalur glikolisis disebut juga jalur ...-Meyerhof|Embden|Krebs|Calvin
Senyawa siklus Krebs berkarbon empat yang diubah menjadi fumarat|Suksinat|Malat|Fumarat
Senyawa siklus Krebs yang diubah menjadi malat|Fumarat|Malat|Suksinat
Senyawa siklus Krebs yang diubah menjadi oksaloasetat|Malat|Fumarat|Suksinat
Senyawa antara pada fermentasi alkohol|Asetaldehid|Asam sitrat|Asam laktat
Mikroorganisme pelaku fermentasi alkohol|Ragi|Acetobacter|Lactobacillus
Rasa pada otot karena penumpukan asam laktat|Pegal|Dingin|Manis
Bakteri pelaku fermentasi asam susu adalah ...bacillus|Lacto|Aceto|Rhizo
Jaringan manusia yang dapat melakukan fermentasi asam laktat|Otot|Tulang|Kuku
Makanan hasil fermentasi singkong oleh ragi|Tape|Roti|Yoghurt
Hasil fermentasi asam laktat pada susu|Yoghurt|Tape|Cuka
Hasil fermentasi alkohol oleh Acetobacter|Cuka|Yoghurt|Tape
Adonan yang mengembang karena karbon dioksida dari ragi|Roti|Cuka|Tape
Tahap fotosintesis di membran tilakoid disebut reaksi ...|Terang|Oksidatif|Gelap
Tahap fotosintesis di stroma disebut reaksi ...|Gelap|Oksidatif|Terang
Membran tempat penangkapan cahaya di kloroplas|Tilakoid|Stroma|Membran luar
Tumpukan tilakoid tempat reaksi terang|Grana|Krista|Stroma
Fotofosforilasi yang elektronnya kembali ke pusat reaksi semula|Siklik|Oksidatif|Nonsiklik
Fotofosforilasi yang menghasilkan ATP, NADPH, dan oksigen|Nonsiklik|Oksidatif|Siklik
Pembawa elektron hasil reaksi terang|NADPH|FADH₂|NADH
Tahap pengikatan karbon dioksida pada siklus Calvin|Fiksasi|Reduksi|Regenerasi
Tahap pembentukan kembali RuBP pada siklus Calvin|Regenerasi|Reduksi|Fiksasi
Senyawa berkarbon lima pengikat karbon dioksida|RuBP|PGAL|PGA
Senyawa berkarbon tiga pertama pada siklus Calvin|PGA|PGAL|RuBP
Senyawa berkarbon tiga yang keluar dari siklus Calvin untuk membentuk glukosa|PGAL|RuBP|PGA
Sumber energi untuk fotosintesis|Cahaya|Bunyi|Listrik
Cahaya yang diserap kuat oleh klorofil selain biru|Merah|Inframerah|Hijau
Cahaya yang paling banyak dipantulkan daun|Hijau|Inframerah|Merah
Paket energi cahaya|Foton|Atom|Elektron
Pigmen kuning jingga pembantu klorofil|Karotenoid|Klorofil a|Hemoglobin
Kumpulan pigmen penangkap cahaya disebut kompleks ...|Antena|Enzim|Ribosom
Ilmuwan yang membuktikan oksigen berasal dari air pada kloroplas terpisah|Hill|Sachs|Priestley
Ilmuwan yang memakai bakteri aerob dan Spirogyra|Engelmann|Blackman|Sachs
Ilmuwan yang membuktikan adanya amilum pada daun|Sachs|Hill|Priestley
Ilmuwan yang memakai tikus dan tanaman mint dalam sungkup|Priestley|Sachs|Blackman
Ilmuwan yang namanya dipakai untuk reaksi gelap|Blackman|Priestley|Sachs
Tumbuhan air pada percobaan Ingenhousz|Hydrilla|Jagung|Kaktus
Larutan penguji amilum pada daun|Iodin|Benedict|Biuret
Larutan berwarna cokelat penguji pati|Lugol|Biuret|Benedict
Warna amilum setelah ditetesi iodin adalah ... kehitaman|Biru|Hijau|Merah
Cairan pelarut klorofil pada percobaan Sachs|Alkohol|Air dingin|Minyak
Kertas penutup daun pada percobaan Sachs|Aluminium|Minyak|Koran
Celah masuknya karbon dioksida untuk fotosintesis|Stomata|Lentisel|Kutikula
Tanaman pangan bertongkol yang termasuk tumbuhan C4|Jagung|Kentang|Padi
Tanaman pangan yang termasuk tumbuhan C3|Padi|Kentang|Jagung
Tanaman penghasil gula yang termasuk tumbuhan C4|Tebu|Kedelai|Padi
Tanaman buah yang termasuk tumbuhan CAM|Nanas|Mangga|Kaktus
Tumbuhan CAM penghuni gurun|Kaktus|Mangga|Nanas
Waktu stomata tumbuhan CAM membuka|Malam|Pagi|Siang
Anatomi khas daun tumbuhan C4|Kranz|Dorsiventral|Kasparian
Penyusunan zat organik dengan energi reaksi kimia disebut ...sintesis|Kemo|Bio|Foto
Bahan yang dioksidasi Nitrobacter|Nitrit|Besi|Amonia
Unsur yang dioksidasi bakteri Thiobacillus|Belerang|Amonia|Besi
Logam yang dioksidasi bakteri Ferrobacillus|Besi|Amonia|Nitrit
Bahan yang dioksidasi Nitrosomonas|Amonia|Belerang|Besi
Pembentukan lemak|Lipogenesis|Lipolisis|Glikolisis
Penguraian lemak|Lipolisis|Glikolisis|Lipogenesis
Cadangan gula hewan|Glikogen|Amilum|Selulosa
Pembentukan glukosa dari bukan karbohidrat disebut ...genesis|Glukoneo|Lipo|Bio
Pelepasan gugus amino dari asam amino|Deaminasi|Metilasi|Fosforilasi` },

  { id: 'genetika', nama: 'Genetika', ikon: '🧬', soal: `
Segmen DNA yang membawa informasi sifat|Gen|Histon|Sentromer
Asam nukleat berbentuk heliks ganda|DNA|RNA|ATP
Asam nukleat yang umumnya berantai tunggal|RNA|DNA|Protein
Bentuk alternatif gen pada lokus yang sama|Alel|Lokus|Kodon
Letak gen pada kromosom|Lokus|Alel|Telomer
Struktur berisi DNA yang terpadatkan saat sel membelah|Kromosom|Ribosom|Nukleolus
Bagian kromosom tempat melekatnya benang spindel|Sentromer|Telomer|Lokus
Bagian ujung kromosom|Telomer|Sentromer|Kinetokor
Protein tempat DNA menggulung|Histon|Kolagen|Aktin
Satuan penyusun DNA yang terdiri atas gula, basa, dan fosfat|Nukleotida|Asam amino|Kodon
Gula penyusun RNA|Ribosa|Deoksiribosa|Glukosa
Gugus yang bersama gula membentuk tulang punggung DNA|Fosfat|Amina|Karboksil
Basa nitrogen pasangan timin|Adenin|Guanin|Sitosin
Basa nitrogen yang hanya terdapat pada DNA|Timin|Urasil|Guanin
Basa nitrogen pasangan sitosin|Guanin|Adenin|Timin
Basa pirimidin yang berikatan rangkap tiga dengan pasangannya|Sitosin|Timin|Urasil
Basa nitrogen pengganti timin pada RNA|Urasil|Adenin|Sitosin
Kelompok basa adenin dan guanin|Purin|Pirimidin|Pentosa
Kelompok basa sitosin, timin, dan urasil|Pirimidin|Purin|Pentosa
Ikatan yang menghubungkan pasangan basa DNA|Hidrogen|Peptida|Fosfodiester
Proses penggandaan DNA|Replikasi|Transkripsi|Translasi
Enzim pembuka pilinan DNA|Helikase|Ligase|Polimerase
Enzim penyusun rantai DNA baru|Polimerase|Helikase|Lipase
Enzim penyambung potongan DNA|Ligase|Helikase|Amilase
Fragmen DNA pendek yang terbentuk pada untai lambat|Okazaki|Klenow|Barr
Pencetakan RNA dari DNA|Transkripsi|Translasi|Replikasi
Penerjemahan kode genetik menjadi protein|Translasi|Transkripsi|Replikasi
Tiga basa pada mRNA yang mengodekan asam amino|Kodon|Antikodon|Intron
Tiga basa pada tRNA|Antikodon|Kodon|Ekson
Tempat penerjemahan mRNA|Ribosom|Lisosom|Nukleolus
Daerah DNA tempat RNA polimerase mulai melekat|Promoter|Terminator|Ekson
Bagian gen eukariotik yang diterjemahkan menjadi protein|Ekson|Intron|Promoter
Bagian gen yang dibuang saat pematangan mRNA|Intron|Ekson|Kodon
Asam amino yang dikodekan AUG|Metionin|Valin|Triptofan
Kodon UAA, UAG, dan UGA disebut kodon ...|Stop|Start|Sense
Rantai panjang asam amino|Polipeptida|Polisakarida|Polinukleotida
Penemu struktur DNA bersama Crick|Watson|Mendel|Darwin
Penemu struktur DNA bersama Watson|Crick|Mendel|Morgan
Pembelahan yang menghasilkan dua sel anak identik|Mitosis|Meiosis|Amitosis
Pembelahan yang menghasilkan empat sel haploid|Meiosis|Mitosis|Amitosis
Sel yang memiliki dua perangkat kromosom|Diploid|Haploid|Triploid
Sel yang memiliki satu perangkat kromosom|Haploid|Diploid|Tetraploid
Tahap awal pembelahan ketika kromosom mulai menebal|Profase|Anafase|Telofase
Tahap ketika kromosom berjajar di bidang ekuator|Metafase|Profase|Anafase
Tahap ketika kromatid tertarik ke kutub berlawanan|Anafase|Metafase|Profase
Tahap ketika membran inti terbentuk kembali|Telofase|Profase|Metafase
Pasangan basa adenin pada DNA?|Timin|Guanin|Sitosin
Pasangan basa adenin pada RNA?|Urasil|Timin|Guanin
Jumlah ikatan hidrogen antara A dan T?|2|3|1
Jumlah ikatan hidrogen antara G dan S?|3|2|1
Untai DNA ATG berpasangan dengan?|TAC|ATG|UAC
Untai DNA GCA berpasangan dengan?|CGT|GCA|CGU
DNA cetakan TAC ditranskripsi menjadi mRNA?|AUG|ATG|UAC
DNA cetakan GGA ditranskripsi menjadi mRNA?|CCU|CCT|GGA
Kodon AUG memiliki antikodon?|UAC|AUG|TAC
Kodon GCU memiliki antikodon?|CGA|GCU|CGT
Kodon start pada sintesis protein?|AUG|UAA|UGA
Contoh kodon stop?|UAA|AUG|GGC
RNA yang membawa kode dari inti ke ribosom?|mRNA|tRNA|rRNA
RNA yang membawa asam amino ke ribosom?|tRNA|mRNA|rRNA
RNA penyusun ribosom?|rRNA|mRNA|tRNA
Model replikasi DNA yang terbukti benar?|Semikonservatif|Konservatif|Dispersif
Replikasi DNA terjadi pada fase?|S|G1|G2
Transkripsi pada sel eukariotik terjadi di?|Inti sel|Ribosom|Lisosom
Translasi terjadi di?|Ribosom|Inti sel|Badan Golgi
Bila DNA mengandung 30% A, kadar T adalah?|30%|20%|70%
Bila DNA mengandung 20% A, kadar G adalah?|30%|20%|60%
Jumlah kromosom sel tubuh manusia?|46|23|48
Jumlah autosom pada sel tubuh manusia?|44|46|22
Kromosom seks perempuan?|XX|XY|XO
Kromosom seks laki-laki?|XY|XX|YY
Pindah silang terjadi pada fase?|Profase I|Metafase II|Telofase I
Jumlah sel anak hasil meiosis?|4|2|8
Jumlah sel anak hasil mitosis?|2|4|1
Mitosis pada tumbuhan mudah diamati di?|Ujung akar|Daun tua|Kulit buah
Pembentukan gamet hewan melalui?|Meiosis|Mitosis|Amitosis
Fase istirahat sebelum sel membelah?|Interfase|Anafase|Telofase
Kromosom dengan sentromer di tengah?|Metasentrik|Telosentrik|Akrosentrik
Kromosom dengan sentromer di ujung?|Telosentrik|Metasentrik|Submetasentrik
Enzim pembentuk mRNA?|RNA polimerase|DNA ligase|Helikase
12 basa mRNA mengodekan paling banyak?|4 asam amino|12 asam amino|3 asam amino
Gula penyusun DNA?|Deoksiribosa|Ribosa|Glukosa
Ilmu tentang pewarisan sifat|Genetika|Taksonomi|Ekologi
Ilmuwan yang memperkenalkan istilah gen|Johannsen|Griffith|Morgan
Ilmuwan yang meneliti gen pada lalat buah|Morgan|Avery|Johannsen
Ilmuwan yang pertama menemukan nuklein dalam sel nanah|Miescher|Griffith|Avery
Ilmuwan yang menemukan prinsip transformasi pada pneumokokus|Griffith|Johannsen|Chargaff
Ilmuwan yang membuktikan DNA sebagai zat pentransformasi|Avery|Chargaff|Miescher
Ilmuwan yang menyatakan jumlah A sama dengan T|Chargaff|Johannsen|Miescher
Genus lalat buah yang dipakai dalam penelitian genetika|Drosophila|Anopheles|Neurospora
Jamur yang dipakai Beadle dan Tatum|Neurospora|Anopheles|Drosophila
Nama awal asam nukleat dari Miescher|Nuklein|Histon|Insulin
Ilmuwan yang bersama Chase memakai bakteriofag|Hershey|Watson|Meselson
Ilmuwan yang bersama Hershey membuktikan DNA sebagai materi genetik|Chase|Crick|Stahl
Ilmuwan pemotret DNA dengan sinar X|Franklin|Wilkins|Morgan
Ilmuwan penerima Nobel bersama Watson dan Crick|Wilkins|Morgan|Franklin
Ilmuwan yang bersama Stahl membuktikan replikasi semikonservatif|Meselson|Hershey|Beadle
Ilmuwan yang bersama Meselson memakai nitrogen berat|Stahl|Tatum|Chase
Ilmuwan pencetus satu gen satu enzim bersama Tatum|Beadle|Jacob|Watson
Ilmuwan pencetus satu gen satu enzim bersama Beadle|Tatum|Monod|Crick
Ilmuwan yang bersama Monod menemukan operon|Jacob|Beadle|Hershey
Ilmuwan yang bersama Jacob menemukan operon|Monod|Tatum|Chase
Ilmuwan yang memecahkan kode genetik|Nirenberg|Mullis|McClintock
Ilmuwan penemu gen melompat pada jagung|McClintock|Mullis|Sanger
Penemu PCR|Mullis|Sanger|McClintock
Ilmuwan penemu metode pembacaan urutan DNA|Sanger|Mullis|Nirenberg
Ilmuwan pembuat domba kloning|Wilmut|McClintock|Mullis
Benang spiral di dalam lengan kromosom|Kromonema|Kinetokor|Kromatid
Salah satu lengan kembar kromosom hasil penggandaan|Kromatid|Kromatin|Nukleosom
Benang DNA dan protein saat sel tidak membelah|Kromatin|Kromonema|Kromatid
Protein pada sentromer tempat menempelnya benang spindel|Kinetokor|Kromonema|Satelit
Satuan DNA yang menggulung pada histon|Nukleosom|Kromatin|Satelit
Bulatan kecil di ujung lengan kromosom tertentu|Satelit|Kinetokor|Kromatin
Cairan pengisi kromosom|Matriks|Sitosol|Stroma
Pasangan kromosom dengan bentuk dan urutan lokus sama|Homolog|Haploid|Analog
Kromosom dengan sentromer tepat di tengah|Metasentrik|Telosentrik|Akrosentrik
Kromosom dengan sentromer dekat ujung|Akrosentrik|Metasentrik|Telosentrik
Kromosom dengan sentromer dekat tengah disebut ...sentrik|Submeta|Telo|Akro
Kromosom tubuh|Autosom|Gonosom|Sentrosom
Kromosom penentu jenis kelamin|Gonosom|Sentrosom|Autosom
Gambaran susunan kromosom suatu makhluk hidup|Kariotipe|Fenotipe|Genom
Keseluruhan informasi genetik suatu organisme|Genom|Fenotipe|Kariotipe
Bentuk pilinan DNA disebut ... ganda|Heliks|Untai|Lembaran
DNA tersusun atas untai ...|Ganda|Tiga|Tunggal
RNA tersusun atas untai ...|Tunggal|Ganda|Tiga
Gabungan gula dan basa nitrogen tanpa fosfat|Nukleosida|Nukleotida|Polipeptida
Ikatan antarnukleotida disebut ikatan ...diester|Fosfo|Gliko|Peptido
Gula berkarbon lima pada asam nukleat|Pentosa|Heksosa|Triosa
Gula penyusun DNA adalah ...ribosa|Deoksi|Gluko|Oksi
Komponen nitrogen pada nukleotida|Basa|Gula|Fosfat
Jumlah ikatan hidrogen antara adenin dan timin|Dua|Empat|Tiga
Jumlah ikatan hidrogen antara guanin dan sitosin|Tiga|Dua|Empat
Arah dua untai DNA yang berlawanan|Antiparalel|Paralel|Tegak lurus
Pasangan basa yang saling melengkapi disebut ...ter|Komplemen|Regulasi|Suplemen
Jumlah pasang basa dalam satu putaran DNA model Watson-Crick|Sepuluh|Seratus|Tiga
Replikasi DNA yang mempertahankan satu untai lama disebut ...konservatif|Semi|Super|Non
Model replikasi yang mempertahankan seluruh DNA lama|Konservatif|Semikonservatif|Dispersif
Model replikasi dengan potongan DNA lama dan baru bercampur|Dispersif|Konservatif|Semikonservatif
Enzim pembentuk RNA pemula pada replikasi|Primase|Telomerase|Girase
Enzim pengurang ketegangan pilinan DNA|Girase|Telomerase|Primase
Enzim yang memperpanjang ujung kromosom|Telomerase|Girase|Primase
RNA pendek pemula replikasi|Primer|Terminator|Promoter
Untai DNA baru yang disusun terus-menerus disebut ... strand|Leading|Lagging|Coding
Untai DNA baru yang disusun terputus-putus disebut ... strand|Lagging|Coding|Leading
Enzim pelepas puntiran DNA disebut ...isomerase|Topo|Fosfo|Gluko
Fase S pada interfase adalah fase ... DNA|Sintesis|Pembelahan|Istirahat
Kepanjangan huruf m pada mRNA|Messenger|Transfer|Ribosomal
Kepanjangan huruf t pada tRNA|Transfer|Messenger|Ribosomal
Kepanjangan huruf r pada rRNA|Ribosomal|Transfer|Messenger
RNA pembawa kode genetik ke ribosom disebut RNA ...|Duta|Transfer|Ribosom
Tahap awal transkripsi dan translasi|Inisiasi|Terminasi|Elongasi
Tahap pemanjangan rantai RNA atau protein|Elongasi|Inisiasi|Terminasi
Tahap akhir transkripsi dan translasi|Terminasi|Elongasi|Inisiasi
Urutan DNA yang menghentikan transkripsi|Terminator|Enhancer|Operator
Urutan DNA yang meningkatkan transkripsi|Enhancer|Operator|Terminator
Tempat menempelnya protein penekan pada operon|Operator|Enhancer|Terminator
Istilah asing pemotongan intron dan penyambungan ekson|Splicing|Cloning|Crossing
Tempat transkripsi pada sel eukariotik|Inti|Membran sel|Ribosom
Tempat translasi pada sel eukariotik|Sitoplasma|Vakuola|Inti sel
AUG disebut kodon ...|Start|Stop|Diam
Kode tiga basa disebut kode ...|Triplet|Singlet|Duplet
Satu asam amino dapat dikode beberapa kodon, disebut sifat ...|Degeneratif|Spesifik|Universal
Kode genetik berlaku pada hampir semua makhluk hidup sehingga bersifat ...|Universal|Spesifik|Degeneratif
Jumlah macam asam amino penyusun protein|Dua puluh|Empat|Enam puluh empat
Ikatan antarasam amino|Peptida|Hidrogen|Ion
Deretan ribosom pada satu mRNA|Polisom|Lisosom|Nukleosom
Asam yang dibawa tRNA|Amino|Laktat|Lemak
Tempat A pada ribosom disebut situs ...|Aminoasil|Peptidil|Promoter
Tempat P pada ribosom disebut situs ...|Peptidil|Aminoasil|Promoter
Alur DNA ke RNA ke protein disebut ... sentral|Dogma|Teori|Hukum
Perwujudan gen menjadi protein atau sifat disebut ... gen|Ekspresi|Mutasi|Delesi
Kelompok gen bakteri yang diatur bersama|Operon|Struktural|Regulator
Protein penekan operon|Represor|Operon|Struktural
Gen yang menghasilkan protein penekan|Regulator|Struktural|Operon
Gen yang mengode enzim atau protein disebut gen ...|Struktural|Regulator|Operon
Gula penginduksi operon lac|Laktosa|Sukrosa|Selulosa
Transkriptase ... membentuk DNA dari RNA|Terbalik|Tunggal|Ganda
Virus yang membentuk DNA dari RNA|Retrovirus|Bakteriofag|Adenovirus
Fase panjang sebelum pembelahan sel|Interfase|Sitokinesis|Anafase
Pembagian sitoplasma|Sitokinesis|Interfase|Anafase
Benang penarik kromosom|Spindel|Krista|Sentrosom
Pusat pembentukan benang spindel pada sel hewan|Sentrosom|Krista|Spindel
Tempat tujuan kromatid saat anafase|Kutub|Ekuator|Membran
Bidang tengah tempat kromosom berjajar|Ekuator|Kutub|Membran
Subtahap pertama profase I meiosis|Leptoten|Diploten|Pakiten
Subtahap profase I ketika kromosom homolog mulai berpasangan|Zigoten|Diploten|Pakiten
Subtahap profase I ketika pindah silang terjadi|Pakiten|Leptoten|Diploten
Subtahap profase I ketika kiasma tampak|Diploten|Leptoten|Pakiten
Subtahap terakhir profase I|Diakinesis|Zigoten|Leptoten
Berpasangannya kromosom homolog|Sinapsis|Kiasma|Sitokinesis
Pasangan kromosom homolog yang bersatu|Bivalen|Tetrad|Kiasma
Empat kromatid pada pasangan kromosom homolog|Tetrad|Kiasma|Bivalen
Titik persilangan kromatid|Kiasma|Bivalen|Tetrad
Pertukaran segmen kromatid homolog disebut pindah ...|Silang|Tempat|Alih
Kromosom atau DNA hasil penggabungan baru|Rekombinan|Homolog|Parental
Sel hasil meiosis pada hewan|Gamet|Somatik|Zigot
Sel tubuh yang membelah secara mitosis|Somatik|Gamet|Zigot
Tempat meiosis pada hewan|Gonad|Kulit|Hati
Pembelahan langsung tanpa benang spindel|Amitosis|Mitosis|Meiosis
Ujung organ bawang yang dipakai mengamati mitosis|Akar|Kulit|Bunga
Tanaman yang ujung akarnya dipakai mengamati mitosis|Bawang|Kelapa|Stroberi
Buah merah yang sering dipakai pada praktikum pengambilan DNA|Stroberi|Kelapa|Bawang
DNA lingkaran bakteri yang dipakai sebagai vektor|Plasmid|Vektor|Ribosom
Pembawa gen pada rekayasa genetika|Vektor|Plasmid|Ribosom
Enzim pemotong DNA disebut enzim ...|Restriksi|Ligase|Polimerase
Perbanyakan gen atau individu yang identik|Kloning|Sekuensing|PCR
Teknik memperbanyak DNA di laboratorium|PCR|Kloning|CRISPR
Penentuan urutan basa DNA|Sekuensing|CRISPR|Kloning
Teknik penyuntingan gen dengan Cas9|CRISPR|PCR|Sekuensing
Domba pertama hasil kloning|Dolly|Polly|Laika
Organisme yang menerima gen dari organisme lain|Transgenik|Poliploid|Hibrid alami
Singkatan asing organisme hasil modifikasi genetik|GMO|WHO|DNA
Hormon yang diproduksi bakteri melalui rekayasa gen|Insulin|Melanin|Auksin
Pemisahan potongan DNA dengan listrik disebut ...foresis|Elektro|Fono|Foto
Media agarosa pada pemisahan DNA berbentuk ...|Gel|Serbuk|Kertas lilin
Sidik jari DNA disebut DNA ...printing|Finger|Blue|Foot
Bidang penyelidikan kejahatan yang memakai DNA|Forensik|Geologi|Agronomi
Tes DNA untuk memastikan hubungan ayah dan anak disebut tes ...|Paternitas|Alergi|Buta warna
Pengobatan dengan memasukkan gen normal disebut ... gen|Terapi|Mutasi|Delesi
Pemanfaatan makhluk hidup untuk menghasilkan produk disebut ...nologi|Biotek|Bakterio|Eko
Perubahan ekspresi gen tanpa mengubah urutan DNA|Epigenetik|Transposon|Poliploidi
Gen yang dapat berpindah tempat|Transposon|Epigenetik|Poliploidi
Penambahan gugus metil pada DNA|Metilasi|Hidrolisis|Fosforilasi
Pengambilan DNA dari sel|Ekstraksi|Fermentasi|Transkripsi
Alkohol dingin untuk mengendapkan DNA|Etanol|Sabun|Gula
Bahan pemecah membran sel pada praktikum DNA|Sabun|Etanol|Gula
Asam amino yang hanya dikode oleh UGG|Triptofan|Leusin|Serin
Organel dengan DNA yang diwariskan dari ibu|Mitokondria|Lisosom|Badan Golgi
Bagian kromatin yang longgar dan aktif ditranskripsi|Eukromatin|Heterokromatin|Nukleolus
Bagian kromatin yang padat dan tidak aktif disebut ...kromatin|Hetero|Homo|Eu
Virus bakteri yang dipakai Hershey dan Chase|Fage|Rota|Retro
Unsur penanda protein pada percobaan Hershey dan Chase|Sulfur|Nitrogen|Fosfor
Unsur penanda DNA pada percobaan Hershey dan Chase|Fosfor|Sulfur|Nitrogen
Unsur berat yang dipakai Meselson dan Stahl|Nitrogen|Fosfor|Sulfur` },

  { id: 'evolusi', nama: 'Evolusi', ikon: '🐒', soal: `
Perubahan makhluk hidup secara bertahap dalam waktu sangat lama|Evolusi|Suksesi|Metamorfosis
Penulis buku On the Origin of Species|Darwin|Lamarck|Wallace
Ilmuwan yang berpendapat leher jerapah memanjang karena sering digunakan|Lamarck|Darwin|Weismann
Ilmuwan yang mencetuskan gagasan seleksi alam bersamaan dengan Darwin|Wallace|Lamarck|Lyell
Ahli geologi yang bukunya memengaruhi pemikiran Darwin|Lyell|Malthus|Miller
Penulis esai kependudukan yang memengaruhi pemikiran Darwin|Malthus|Lyell|Pasteur
Ilmuwan yang memotong ekor tikus untuk menguji pendapat Lamarck|Weismann|Darwin|Malthus
Nama kapal yang ditumpangi Darwin|Beagle|Titanic|Endeavour
Kepulauan tempat Darwin mengamati burung finch|Galapagos|Hawaii|Maluku
Burung yang bentuk paruhnya beragam menurut jenis makanan|Finch|Merpati|Penguin
Proses alam mempertahankan individu yang paling sesuai|Seleksi|Isolasi|Mutasi
Penyesuaian makhluk hidup dengan lingkungannya|Adaptasi|Migrasi|Spesiasi
Perbedaan sifat dalam satu spesies sebagai bahan seleksi alam|Variasi|Isolasi|Klasifikasi
Sisa atau jejak makhluk hidup purba yang membatu|Fosil|Mineral|Lava
Jenis batuan tempat fosil paling banyak ditemukan|Sedimen|Beku|Metamorf
Organ dengan struktur asal sama tetapi fungsinya berbeda|Homolog|Analog|Vestigial
Organ dengan fungsi sama tetapi struktur asalnya berbeda|Analog|Homolog|Vestigial
Sebutan organ sisa yang sudah tidak berfungsi|Vestigial|Homolog|Analog
Ilmu perkembangan awal makhluk hidup yang dipakai membandingkan kekerabatan|Embriologi|Ekologi|Geologi
Umbai cacing, sering dijadikan contoh organ sisa|Apendiks|Lambung|Jantung
Evolusi dari satu nenek moyang menjadi berbagai bentuk|Divergen|Konvergen|Koevolusi
Evolusi yang membuat spesies berkerabat jauh menjadi mirip|Konvergen|Divergen|Koevolusi
Evolusi dua spesies yang saling memengaruhi|Koevolusi|Divergen|Spesiasi
Proses terbentuknya spesies baru|Spesiasi|Kepunahan|Migrasi
Keterpisahan populasi yang memicu terbentuknya spesies baru|Isolasi|Migrasi|Persilangan
Pemisahan populasi oleh gunung atau laut disebut isolasi ...|Geografi|Musim|Perilaku
Pembentukan spesies baru karena terpisah secara geografis|Alopatrik|Simpatrik|Parapatrik
Pembentukan spesies baru di wilayah yang sama|Simpatrik|Alopatrik|Peripatrik
Keturunan hasil persilangan dua spesies|Hibrid|Galur murni|Mutan
Sifat bagal yang tidak dapat menghasilkan keturunan|Steril|Fertil|Dominan
Hasil persilangan kuda betina dan keledai jantan|Bagal|Zebra|Kuda poni
Hukum keseimbangan frekuensi gen dicetuskan oleh ... dan Weinberg|Hardy|Darwin|Mendel
Perbandingan jumlah suatu alel dalam populasi disebut ... alel|Frekuensi|Dominansi|Segregasi
Satuan makhluk hidup yang mengalami evolusi|Populasi|Individu|Ekosistem
Perpindahan individu yang menyebabkan aliran gen|Migrasi|Isolasi|Seleksi
Perubahan materi genetik yang menjadi sumber sifat baru|Mutasi|Adaptasi|Migrasi
Perubahan frekuensi alel secara kebetulan pada populasi kecil disebut ... genetik|Hanyutan|Aliran|Tautan
Genus ngengat yang warnanya diamati pada masa Revolusi Industri|Biston|Drosophila|Bombyx
Nenek moyang kuda yang berukuran kecil dan berjari empat di kaki depan|Eohippus|Equus|Pliohippus
Sejarah kekerabatan evolusi makhluk hidup|Filogeni|Ontogeni|Ekologi
Teori bahwa makhluk hidup berasal dari benda mati|Abiogenesis|Biogenesis|Kreasionisme
Teori bahwa makhluk hidup berasal dari makhluk hidup sebelumnya|Biogenesis|Abiogenesis|Kosmozoa
Ilmuwan yang memakai labu leher angsa|Pasteur|Redi|Needham
Ilmuwan yang memakai daging dalam stoples untuk menguji asal belatung|Redi|Pasteur|Miller
Ilmuwan yang membuat asam amino dari gas atmosfer purba tiruan|Miller|Redi|Darwin
Ilmuwan Rusia pencetus teori sup purba|Oparin|Miller|Darwin
Sayap burung dan sayap kupu-kupu adalah organ?|Analog|Homolog|Vestigial
Tangan manusia dan sayap kelelawar adalah organ?|Homolog|Analog|Vestigial
Sirip paus dan kaki kuda adalah organ?|Homolog|Analog|Vestigial
Sirip hiu dan sirip lumba-lumba menunjukkan?|Konvergensi|Divergensi|Spesiasi
Menurut Darwin, leher jerapah panjang karena?|Seleksi alam|Sering digunakan|Kehendak sendiri
Beragam paruh burung finch dipengaruhi oleh?|Jenis makanan|Warna bulu|Suhu telur
Satu nenek moyang menyebar ke banyak relung disebut?|Radiasi adaptif|Suksesi|Regenerasi
Tokoh yang bersama Weinberg mencetuskan hukum genetika populasi?|Hardy|Mendel|Darwin
Rumus Hardy-Weinberg: p + q = ?|1|2|0
Pada p² + 2pq + q², heterozigot dilambangkan?|2pq|p²|q²
Bila q = 0,4 maka p adalah?|0,6|0,4|1,4
Bila frekuensi aa 0,25 maka q adalah?|0,5|0,25|0,75
Bila q = 0,1 maka frekuensi aa adalah?|0,01|0,1|0,2
Syarat hukum Hardy-Weinberg?|Tidak ada mutasi|Populasi kecil|Ada seleksi alam
Syarat lain hukum Hardy-Weinberg?|Perkawinan acak|Banyak migrasi|Populasi sangat kecil
Ngengat gelap bertambah saat Revolusi Industri karena?|Batang pohon menghitam|Suka asap|Makan jelaga
Ilmu yang mempelajari fosil?|Paleontologi|Ornitologi|Mikologi
Fosil peralihan antara reptil dan burung?|Archaeopteryx|Eohippus|Trilobita
Perubahan evolusi pada kaki kuda?|Jumlah jari berkurang|Jumlah jari bertambah|Kaki memendek
Perubahan ukuran tubuh kuda selama evolusi?|Makin besar|Makin kecil|Tetap
Contoh organ sisa pada manusia?|Tulang ekor|Tulang paha|Jantung
Penemu fosil Pithecanthropus erectus di Trinil?|Eugene Dubois|Von Koenigswald|Charles Darwin
Situs manusia purba terkenal di Jawa Tengah?|Sangiran|Borobudur|Dieng
Nama ilmiah manusia modern?|Homo sapiens|Homo erectus|Homo habilis
Pendukung abiogenesis klasik?|Aristoteles|Redi|Pasteur
Spallanzani menguji abiogenesis memakai?|Air kaldu|Daging busuk|Batu
Teori kehidupan berasal dari luar angkasa?|Kosmozoa|Biogenesis|Sup purba
Gas pada percobaan Miller?|CH₄, NH₃, H₂, H₂O|O₂ dan N₂|CO₂ dan O₂
Percobaan Miller menghasilkan?|Asam amino|Sel hidup|Bakteri
Bukti evolusi secara molekuler didapat dari?|Kemiripan DNA|Kemiripan warna|Kesamaan habitat
Isolasi karena waktu kawin berbeda?|Isolasi temporal|Isolasi mekanik|Isolasi geografi
Isolasi karena bentuk alat kelamin tidak cocok?|Isolasi mekanik|Isolasi temporal|Isolasi perilaku
Kebal pestisida pada serangga adalah contoh?|Seleksi alam|Metamorfosis|Ekdisis
Pemilihan bibit unggul oleh manusia disebut seleksi?|Buatan|Alam|Seksual
Hewan yang mirip sejak dahulu disebut?|Fosil hidup|Hewan hibrid|Hewan mutan
Evolusi skala besar yang memunculkan kelompok baru disebut ...evolusi|Makro|Mikro|Koe
Evolusi berupa perubahan kecil dalam populasi disebut ...evolusi|Mikro|Koe|Makro
Evolusi yang menghasilkan bentuk yang mampu bertahan|Progresif|Regresif|Konvergen
Evolusi yang menuju kepunahan|Regresif|Konvergen|Progresif
Pandangan bahwa perubahan terjadi sedikit demi sedikit|Gradualisme|Katastrofe|Saltasi
Teori Cuvier tentang bencana yang memusnahkan makhluk hidup|Katastrofe|Gradualisme|Saltasi
Ilmuwan Prancis perintis ilmu fosil|Cuvier|Haeckel|Linnaeus
Naturalis Prancis yang menduga spesies dapat berubah|Buffon|Hutton|Cuvier
Ilmuwan yang menyusun klasifikasi sebelum teori evolusi|Linnaeus|Buffon|Hutton
Ilmuwan pencetus hukum rekapitulasi|Haeckel|Hutton|Buffon
Ahli geologi pencetus gradualisme|Hutton|Linnaeus|Haeckel
Kakek Charles Darwin yang juga menulis tentang perubahan makhluk hidup|Erasmus|Gregor|Robert
Nama depan Darwin|Charles|Alfred|Thomas
Nama depan Wallace|Alfred|Charles|Francis
Ilmuwan yang dijuluki anjing penjaga Darwin|Huxley|Dobzhansky|Mayr
Ilmuwan pencetus konsep spesies biologis|Mayr|Huxley|Dobzhansky
Ahli genetika yang ikut menyusun teori evolusi modern|Dobzhansky|Gould|Huxley
Ilmuwan pencetus kesetimbangan bersela|Gould|Huxley|Dobzhansky
Negara asal Charles Darwin|Inggris|Prancis|Jerman
Negara yang memiliki Kepulauan Galapagos|Ekuador|Meksiko|Brasil
Lama pelayaran Darwin dalam tahun|Lima|Dua puluh|Satu
Wallace menulis buku tentang Kepulauan ... atau The Malay Archipelago|Malaya|Karibia|Galapagos
Pulau di Maluku tempat Wallace mengirim surat kepada Darwin|Ternate|Ambon|Seram
Hewan berleher panjang contoh teori Lamarck dan Darwin|Jerapah|Zebra|Unta
Bagian tubuh jerapah yang dibahas Lamarck|Leher|Ekor|Telinga
Teori Lamarck disebut ... and disuse|Use|Loss|Gain
Teori Lamarck disebut use and ...|Disuse|Loss|Gain
Lamarck menyatakan sifat ... dapat diwariskan|Dapatan|Resesif|Dominan
Hewan yang ekornya dipotong Weismann selama banyak generasi|Tikus|Kelinci|Merpati
Bagian tubuh tikus yang dipotong Weismann|Ekor|Kaki|Telinga
Weismann menyatakan sifat diwariskan lewat ... nutfah|Plasma|Kelenjar|Lembaga
Bertahannya yang paling sesuai disebut survival of the ...|Fittest|Fastest|Biggest
Persaingan memperebutkan makanan dan ruang|Kompetisi|Mutualisme|Migrasi
Faktor utama yang membentuk paruh burung finch|Makanan|Kecepatan angin|Warna laut
Makanan burung finch berparuh tebal|Biji|Serangga|Kaktus
Makanan burung finch berparuh ramping|Serangga|Biji|Kaktus
Tumbuhan Galapagos makanan finch berparuh panjang|Kaktus|Serangga|Biji
Reptil raksasa Galapagos dengan bentuk tempurung berbeda|Kura-kura|Iguana|Komodo
Reptil Galapagos yang berenang di laut|Iguana|Komodo|Kura-kura
Bagian tubuh kura-kura Galapagos yang berbeda antarpulau|Tempurung|Mata|Ekor
Serangga Biston betularia|Ngengat|Kumbang|Lebah
Zat hitam dari pabrik yang menggelapkan pohon di Inggris|Jelaga|Debu emas|Kapur
Warna ngengat yang meningkat setelah Revolusi Industri|Gelap|Cerah|Belang
Warna ngengat yang banyak sebelum Revolusi Industri|Cerah|Gelap|Belang
Penyamaran warna tubuh dengan lingkungan|Kamuflase|Mimikri|Resistensi
Peniruan bentuk atau warna makhluk lain untuk bertahan hidup|Mimikri|Resistensi|Kamuflase
Kekebalan hama terhadap insektisida sebagai contoh seleksi|Resistensi|Kamuflase|Mimikri
Insektisida yang memicu munculnya nyamuk kebal|DDT|Kompos|Urea
Hewan peliharaan dengan banyak ras hasil seleksi buatan|Anjing|Kubis|Harimau
Tanaman yang satu asal dengan brokoli dan kembang kol|Kubis|Harimau|Anjing
Nenek moyang anjing|Serigala|Hyena|Rubah
Seleksi yang menggeser ke satu sifat ekstrem disebut seleksi ...|Terarah|Disruptif|Stabilisasi
Seleksi yang mempertahankan sifat rata-rata disebut seleksi ...|Stabilisasi|Terarah|Disruptif
Seleksi yang mempertahankan dua sifat ekstrem|Disruptif|Terarah|Stabilisasi
Seleksi karena pemilihan pasangan kawin disebut seleksi ...|Seksual|Buatan|Stabilisasi
Burung dengan ekor indah contoh seleksi seksual|Merak|Merpati|Bebek
Proses pembentukan fosil|Fosilisasi|Metamorfosis|Erosi
Getah pohon membatu yang mengawetkan serangga|Amber|Cetakan|Stalaktit
Fosil berupa bekas bentuk tubuh pada batuan|Cetakan|Stalaktit|Amber
Bagian tubuh keras yang paling sering menjadi fosil|Tulang|Kulit|Otot
Lapisan batuan tempat fosil ditemukan|Strata|Delta|Kawah
Unsur radioaktif untuk menentukan umur fosil muda adalah ... empat belas|Karbon|Helium|Emas
Penentuan umur batuan dengan unsur radioaktif|Radiometri|Titrasi|Spirometri
Arthropoda laut purba yang banyak menjadi fosil|Trilobit|Dinosaurus|Amonit
Mollusca purba bercangkang spiral|Amonit|Trilobit|Dinosaurus
Reptil raksasa yang punah pada akhir zaman Kapur|Dinosaurus|Mamut|Trilobit
Gajah purba berbulu lebat|Mamut|Dinosaurus|Amonit
Benda langit yang diduga menyebabkan punahnya dinosaurus|Meteorit|Tornado|Tsunami
Zaman terakhir dinosaurus|Kapur|Kambrium|Jura
Zaman kejayaan dinosaurus di antara Trias dan Kapur|Jura|Kambrium|Trias
Zaman pertama pada era Mesozoikum|Trias|Kambrium|Kapur
Zaman munculnya banyak kelompok hewan laut secara cepat|Kambrium|Kapur|Trias
Era reptil|Mesozoikum|Kenozoikum|Paleozoikum
Era mamalia|Kenozoikum|Mesozoikum|Paleozoikum
Era sebelum Mesozoikum|Paleozoikum|Mesozoikum|Kenozoikum
Fosil peralihan reptil dan burung adalah ...pteryx|Archaeo|Ptero|Brachio
Fosil peralihan ikan dan hewan darat|Tiktaalik|Coelacanth|Archaeopteryx
Ikan purba yang masih hidup dan ditemukan di Sulawesi|Coelacanth|Tiktaalik|Archaeopteryx
Pohon yang disebut fosil hidup|Ginkgo|Jati|Mahoni
Hewan pantai fosil hidup yang disebut belangkas atau ...|Mimi|Rajungan|Teripang
Hewan dengan rangkaian fosil terlengkap dari kaki berjari banyak ke satu|Kuda|Badak|Gajah
Genus kuda modern|Equus|Mesohippus|Pliohippus
Fosil kuda pemakan rumput sebelum Pliohippus|Merychippus|Pliohippus|Mesohippus
Fosil kuda berjari tiga setelah Eohippus|Mesohippus|Equus|Pliohippus
Fosil kuda berjari satu sebelum Equus|Pliohippus|Equus|Merychippus
Bagian kaki kuda modern yang tinggal satu|Kuku|Tumit|Gigi
Perbandingan struktur tubuh sebagai petunjuk evolusi disebut perbandingan ...|Anatomi|Geografi|Biokimia
Perbandingan protein dan DNA antarspesies disebut perbandingan ...|Biokimia|Geografi|Anatomi
Organ burung yang analog dengan organ terbang kupu-kupu|Sayap|Sirip|Tangan
Organ depan paus yang homolog dengan tangan manusia|Sirip|Sayap|Tangan
Organ manusia yang homolog dengan sayap kelelawar|Tangan|Sayap|Sirip
Mamalia yang sayapnya homolog dengan tangan manusia|Kelelawar|Kupu-kupu|Lebah
Tulang ekor manusia yang dianggap organ sisa|Koksigeus|Femur|Geraham
Gigi bungsu yang dianggap sisa evolusi adalah gigi ... terakhir|Geraham|Koksigeus|Femur
Otot penggerak daun ... pada manusia dianggap struktur sisa|Telinga|Pintu|Lidah
Ular yang masih memiliki sisa tulang kaki belakang|Piton|Ular laut|Kobra
Celah pada embrio vertebrata yang mirip pada ikan|Insang|Sirip ekor|Paruh
Tahap awal individu yang mirip pada berbagai vertebrata|Embrio|Remaja|Lansia
Protein c yang dibandingkan untuk melihat kekerabatan|Sitokrom|Hemoglobin|Kolagen
Protein darah yang urutan asam aminonya dibandingkan antarspesies|Hemoglobin|Kolagen|Sitokrom
Uji serum untuk melihat kekerabatan hewan disebut uji ...|Presipitin|Biuret|Benedict
Molekul yang dibandingkan untuk melihat kekerabatan secara genetik|DNA|Glukosa|Kolesterol
Diagram kekerabatan berbentuk cabang|Kladogram|Histogram|Spirogram
Ilmu persebaran makhluk hidup di bumi|Biogeografi|Embriologi|Sitologi
Benua tunggal purba|Pangaea|Gondwana|Laurasia
Benua purba belahan selatan|Gondwana|Pangaea|Laurasia
Benua purba belahan utara|Laurasia|Gondwana|Pangaea
Penyebaran satu nenek moyang menjadi banyak bentuk disebut ... adaptif|Radiasi|Mutasi|Isolasi
Evolusi serupa pada garis keturunan berkerabat dekat disebut evolusi ...|Paralel|Divergen|Regresif
Ikan yang bentuk tubuhnya mirip lumba-lumba karena evolusi konvergen|Hiu|Belut|Paus
Serangga yang berkoevolusi dengan bunga berbentuk tabung|Kupu-kupu|Kolibri|Elang
Burung kecil pengisap nektar yang berkoevolusi dengan bunga|Kolibri|Kupu-kupu|Elang
Hambatan kawin antarspesies disebut isolasi ...|Reproduksi|Benua|Geografi
Isolasi yang terjadi sebelum pembuahan|Prazigotik|Pascazigotik|Geografis
Isolasi setelah pembuahan disebut isolasi ...ik|Pascazigot|Prazigot|Geograf
Isolasi karena perbedaan habitat disebut isolasi ...|Ekologi|Gametik|Mekanik
Isolasi karena perbedaan waktu kawin disebut isolasi ...|Musim|Gametik|Perilaku
Isolasi karena perbedaan cara menarik pasangan disebut isolasi ...|Perilaku|Musim|Gametik
Isolasi karena ketidakcocokan alat kelamin disebut isolasi ...|Mekanik|Gametik|Ekologi
Isolasi karena sperma tidak dapat membuahi sel telur disebut isolasi ...|Gametik|Perilaku|Mekanik
Istilah ilmiah isolasi waktu kawin|Temporal|Spasial|Mekanik
Pembentukan spesies di wilayah yang berbatasan|Parapatrik|Simpatrik|Peripatrik
Pembentukan spesies dari populasi kecil di tepi wilayah|Peripatrik|Simpatrik|Parapatrik
Penggandaan kromosom yang memicu spesies tumbuhan baru|Poliploidi|Monosomi|Delesi
Tingkat di bawah spesies yang masih dapat saling kawin|Subspesies|Genus|Famili
Hasil persilangan singa jantan dan harimau betina|Liger|Zebroid|Bagal
Dokter Jerman pencetus hukum kesetimbangan bersama Hardy|Weinberg|Mendel|Morgan
Syarat hukum Hardy-Weinberg adalah perkawinan terjadi secara ...|Acak|Sekerabat|Terpilih
Syarat hukum Hardy-Weinberg adalah ukuran populasi harus ...|Besar|Kecil|Terisolasi
Nilai p + q dalam hukum Hardy-Weinberg|Satu|Nol|Dua
Huruf p dan q pada hukum Hardy-Weinberg melambangkan frekuensi ...|Alel|Spesies|Kromosom
Nilai 2pq pada hukum Hardy-Weinberg menunjukkan frekuensi ...|Heterozigot|Homozigot dominan|Homozigot resesif
Kumpulan semua gen dalam populasi|Gene pool|Gene map|Gene bank
Penyusutan populasi secara drastis disebut efek leher botol atau ... effect|Bottleneck|Founder|Greenhouse
Terbentuknya populasi baru oleh sedikit individu disebut ... effect|Founder|Greenhouse|Bottleneck
Istilah Inggris hanyutan genetik adalah genetic ...|Drift|Link|Flow
Istilah Inggris aliran gen adalah gene ...|Flow|Link|Drift
Ilmuwan yang merebus kaldu dalam labu tertutup rapat|Spallanzani|Aristoteles|Needham
Ilmuwan pendukung abiogenesis yang memakai kaldu|Needham|Aristoteles|Spallanzani
Filsuf pendukung teori generatio spontanea|Aristoteles|Spallanzani|Needham
Abiogenesis disebut juga generatio ...|Spontanea|Naturalis|Aequivoca
Semboyan ... vivum ex ovo|Omne|Terra|Homo
Omne vivum ex ... berarti kehidupan berasal dari telur|Ovo|Aqua|Vivo
Larva lalat pada percobaan Redi|Belatung|Ulat|Jentik
Bahan percobaan Redi|Daging|Roti|Kaldu
Bahan percobaan Pasteur|Kaldu|Daging|Roti
Serangga yang hinggap pada stoples terbuka milik Redi|Lalat|Semut|Nyamuk
Guru sekaligus rekan Stanley Miller|Urey|Oparin|Redi
Nama depan Miller|Stanley|Harold|Francesco
Ilmuwan Inggris yang berpendapat serupa dengan Oparin|Haldane|Pasteur|Lamarck
Oparin menyatakan kehidupan bermula di sup ...|Purba|Panas|Buatan
Gas CH4 pada percobaan Miller|Metana|Oksigen|Amonia
Gas NH3 pada percobaan Miller|Amonia|Metana|Oksigen` },

  { id: 'mutasi', nama: 'Mutasi', ikon: '☢️', soal: `
Perubahan pada materi genetik|Mutasi|Modifikasi|Adaptasi
Zat atau faktor penyebab perubahan materi genetik|Mutagen|Antigen|Alergen
Individu yang mengalami perubahan materi genetik|Mutan|Hibrid|Karier
Ilmuwan yang membuktikan sinar X mengubah gen lalat buah|Muller|Mendel|Morgan
Perubahan pada satu pasang basa disebut mutasi ...|Titik|Kromosom|Genom
Penggantian satu basa dengan basa lain|Substitusi|Delesi|Insersi
Penggantian purin dengan purin lain|Transisi|Transversi|Inversi
Penggantian purin dengan pirimidin atau sebaliknya|Transversi|Transisi|Duplikasi
Penyisipan basa ke dalam urutan DNA|Insersi|Delesi|Substitusi
Hilangnya basa atau potongan kromosom|Delesi|Duplikasi|Insersi
Bertambahnya potongan kromosom sehingga gen berulang|Duplikasi|Delesi|Inversi
Terbaliknya urutan gen pada potongan kromosom|Inversi|Translokasi|Delesi
Pindahnya potongan kromosom ke kromosom lain yang tidak homolog|Translokasi|Inversi|Duplikasi
Pergeseran pembacaan kodon akibat penyisipan atau hilangnya basa|Frameshift|Silent|Transisi
Perubahan basa yang mengganti satu asam amino|Missense|Nonsense|Silent
Perubahan basa yang menghasilkan kodon stop|Nonsense|Missense|Silent
Perubahan basa yang tidak mengubah asam amino|Silent|Nonsense|Missense
Nama lain perubahan struktur atau jumlah kromosom|Aberasi|Segregasi|Replikasi
Perubahan jumlah kromosom pada sebagian pasangan saja|Aneuploidi|Euploidi|Diploidi
Perubahan jumlah seluruh perangkat kromosom|Euploidi|Aneuploidi|Trisomi
Sebutan organisme dengan lebih dari dua perangkat kromosom|Poliploid|Haploid|Monosomi
Organisme dengan tiga perangkat kromosom, contohnya semangka tanpa biji|Triploid|Diploid|Tetraploid
Organisme dengan empat perangkat kromosom|Tetraploid|Triploid|Diploid
Kekurangan satu kromosom pada satu pasangan|Monosomi|Trisomi|Nulisomi
Kelebihan satu kromosom pada satu pasangan|Trisomi|Monosomi|Nulisomi
Hilangnya kedua kromosom pada satu pasangan|Nulisomi|Monosomi|Trisomi
Zat dari tanaman Colchicum yang menghambat pembentukan spindel|Kolkisin|Insulin|Kafein
Pancaran energi penyebab perubahan gen, misalnya sinar gamma|Radiasi|Evaporasi|Konduksi
Sinar matahari yang dapat memicu kanker kulit|Ultraviolet|Inframerah|Radio
Sinar radioaktif yang dipakai menghasilkan bibit unggul|Gamma|Inframerah|Tampak
Kelompok mutagen seperti formalin dan benzopirena|Kimia|Fisika|Biologi
Kelompok mutagen seperti virus|Biologi|Kimia|Fisika
Kelompok mutagen seperti sinar X|Fisika|Kimia|Biologi
Mutasi yang terjadi secara alami|Spontan|Buatan|Terinduksi
Mutasi yang sengaja ditimbulkan manusia|Buatan|Spontan|Alami
Mutasi pada sel tubuh yang tidak diwariskan|Somatik|Germinal|Gametik
Mutasi pada sel kelamin yang dapat diwariskan|Germinal|Somatik|Vegetatif
Penyakit pembelahan sel tak terkendali|Kanker|Anemia|Asma
Zat pemicu kanker|Karsinogen|Antigen|Pirogen
Sindrom akibat kelebihan kromosom nomor 21|Down|Turner|Edwards
Sindrom pada perempuan yang hanya memiliki satu kromosom X|Turner|Klinefelter|Down
Sindrom pada laki-laki berkromosom XXY|Klinefelter|Turner|Jacobs
Sindrom akibat kelebihan kromosom nomor 18|Edwards|Patau|Down
Sindrom akibat kelebihan kromosom nomor 13|Patau|Edwards|Turner
Sindrom pada laki-laki berkromosom XYY|Jacobs|Klinefelter|Patau
Kelainan sel darah merah berbentuk bulan sabit disebut anemia sel ...|Sikla|Mast|Kupffer
Urutan ABCDE menjadi ABDE adalah mutasi?|Delesi|Inversi|Duplikasi
Urutan ABCDE menjadi ABCBCDE adalah mutasi?|Duplikasi|Delesi|Inversi
Urutan ABCDE menjadi ADCBE adalah mutasi?|Inversi|Delesi|Translokasi
Basa A diganti G tergolong?|Transisi|Transversi|Delesi
Basa A diganti T tergolong?|Transversi|Transisi|Insersi
Basa S diganti T tergolong?|Transisi|Transversi|Delesi
Basa G diganti S tergolong?|Transversi|Transisi|Insersi
Kodon UAU menjadi UAA (stop) adalah mutasi?|Nonsense|Silent|Missense
Kodon berubah tetapi asam amino tetap, disebut?|Silent|Nonsense|Frameshift
Rumus kromosom monosomi?|2n - 1|2n + 1|2n - 2
Rumus kromosom trisomi?|2n + 1|2n - 1|3n
Rumus kromosom nulisomi?|2n - 2|2n - 1|2n + 2
Rumus kromosom tetrasomi?|2n + 2|4n|2n + 1
Rumus kromosom triploid?|3n|2n + 1|n
Jumlah kromosom penderita sindrom Down?|47|46|45
Jumlah kromosom penderita sindrom Turner?|45|47|46
Kariotipe sindrom Klinefelter?|47, XXY|45, XO|47, XYY
Kariotipe sindrom Turner?|45, XO|47, XXY|46, XX
Kariotipe sindrom Jacobs?|47, XYY|47, XXY|45, XO
Gagal berpisahnya kromosom saat meiosis?|Nondisjungsi|Pindah silang|Konjugasi
Delesi lengan kromosom 5 menyebabkan sindrom?|Cri du chat|Down|Turner
Cri du chat dikenal dari ciri?|Tangis seperti kucing|Jari lebih banyak|Rambut putih
Anemia sel sabit terjadi karena mutasi pada gen?|Hemoglobin|Melanin|Insulin
Pada anemia sel sabit, asam glutamat diganti?|Valin|Metionin|Lisin
Keuntungan tanaman poliploid?|Buah lebih besar|Tidak perlu air|Tahan segala hama
Contoh buah triploid?|Semangka tanpa biji|Kelapa|Salak
Mutasi umumnya bersifat bagi individu?|Merugikan|Selalu menguntungkan|Selalu mematikan
Contoh mutagen kimia?|Benzopirena|Sinar X|Virus
Contoh mutagen fisika?|Sinar gamma|Formalin|Virus
Contoh mutagen biologi?|Virus|Sinar UV|Pestisida
Mutasi yang mengubah kerangka baca bila jumlah basa sisipan?|1 basa|3 basa|6 basa
Perubahan jumlah kromosom disebut mutasi?|Genom|Gen|Titik
Pencegahan mutasi akibat sinar matahari?|Memakai tabir surya|Berjemur siang|Minum kopi
Perubahan warna kulit karena berjemur termasuk?|Modifikasi|Mutasi gametik|Aberasi
Pencetus istilah mutasi?|Hugo de Vries|Gregor Mendel|Watson
Ahli genetika yang memakai lalat buah?|Morgan|Mendel|Hugo de Vries
Hugo de ..., ilmuwan yang memperkenalkan istilah mutasi|Vries|Duve|Graaf
Bunga yang diteliti Hugo de Vries|Oenothera|Pisum|Mirabilis
Lalat buah yang disinari Muller|Drosophila|Bombyx|Anopheles
Molekul yang berubah pada mutasi gen|DNA|Lipid|Glikogen
Mutasi titik disebut juga mutasi ...|Gen|Kromosom|Genom
Mutasi besar yang mengubah struktur atau jumlah pembawa gen disebut mutasi ...|Kromosom|Gen|Titik
Mutasi gen disebut juga mutasi ...|Kecil|Besar|Sedang
Mutasi kromosom disebut juga mutasi ...|Besar|Sedang|Kecil
Satuan DNA yang berganti pada mutasi titik|Basa|Gula|Fosfat
Tiga basa yang maknanya dapat berubah karena mutasi|Kodon|Lokus|Alel
Golongan basa adenin dan guanin|Purin|Pentosa|Pirimidin
Golongan basa sitosin dan timin|Pirimidin|Pentosa|Purin
Basa yang diganti guanin pada transisi purin|Adenin|Sitosin|Guanin
Basa yang menggantikan adenin pada transisi purin|Guanin|Sitosin|Timin
Basa yang menggantikan sitosin pada transisi pirimidin|Timin|Guanin|Adenin
Basa yang digantikan timin pada transisi pirimidin|Sitosin|Timin|Guanin
Dua timin berdekatan yang berikatan akibat sinar UV disebut ... timin|Dimer|Isomer|Polimer
Nama lain penambahan basa|Adisi|Delesi|Substitusi
Terjemahan mutasi missense|Salah arti|Diam|Tanpa arti
Terjemahan mutasi silent|Diam|Salah arti|Tanpa arti
Kodon yang muncul terlalu awal pada mutasi nonsense|Stop|Ganda|Start
Mutasi yang tidak menguntungkan maupun merugikan disebut mutasi ...|Netral|Menguntungkan|Letal
Mutasi yang menyebabkan kematian|Letal|Menguntungkan|Netral
Sifat sebagian besar mutasi yang berdampak pada tubuh|Merugikan|Jarang|Acak
Sifat mutasi yang tidak dapat diarahkan|Acak|Jarang|Merugikan
Peluang terjadinya mutasi alami|Jarang|Merugikan|Acak
Mutasi yang langsung tampak pada keadaan heterozigot|Dominan|Resesif|Letal
Mutasi yang baru tampak pada keadaan homozigot|Resesif|Letal|Dominan
Mutasi pada kromosom tubuh disebut mutasi ...al|Autosom|Gonosom|Sentrosom
Sel tempat mutasi germinal terjadi|Gamet|Sel kulit|Sel otot
Delesi pada ujung kromosom disebut delesi ...|Terminal|Interkalar|Sentral
Delesi di bagian tengah lengan kromosom|Interkalar|Terminal|Sentral
Bentuk kromosom setelah kedua ujungnya hilang lalu bersambung|Cincin|Bintang|Spiral
Inversi yang tidak melibatkan sentromer|Parasentrik|Perisentrik|Metasentrik
Inversi yang melibatkan sentromer|Perisentrik|Parasentrik|Metasentrik
Translokasi yang saling bertukar potongan|Resiprok|Tunggal|Robertson
Translokasi berupa penggabungan dua kromosom akrosentrik disebut translokasi ...|Robertson|Resiprok|Tunggal
Translokasi satu patahan yang pindah ke kromosom lain disebut translokasi ...|Tunggal|Resiprok|Robertson
Kromosom dengan dua lengan yang sama akibat pembelahan sentromer melintang|Isokromosom|Katenasi|Nondisjungsi
Kromosom homolog yang ujung-ujungnya bertemu membentuk lingkaran|Katenasi|Isokromosom|Nondisjungsi
Tahap pembelahan ketika gagal berpisah terjadi|Anafase|Interfase|Profase
Benang yang pembentukannya dihambat kolkisin|Spindel|Histon|Mielin
Peristiwa kromosom tidak memisah disebut gagal ...|Pisah|Tumbuh|Jantung
Pembelahan sel kelamin tempat gagal berpisah sering terjadi|Meiosis|Amitosis|Mitosis
Mutasi yang mengubah jumlah seluruh kromosom disebut mutasi ...|Genom|Gen|Titik
Organisme dengan satu perangkat kromosom|Haploid|Diploid|Heksaploid
Organisme normal dengan dua perangkat kromosom|Diploid|Heksaploid|Haploid
Organisme dengan enam perangkat kromosom|Heksaploid|Haploid|Diploid
Euploidi dengan satu set kromosom|Monoploid|Triploid|Tetraploid
Poliploid dari perangkat kromosom spesies yang sama disebut ...poliploid|Auto|Aneu|Alo
Poliploid dari dua spesies berbeda disebut ...poliploid|Alo|Auto|Aneu
Kelebihan dua kromosom pada satu pasangan|Tetrasomi|Monosomi|Disomi
Keadaan normal dua kromosom sepasang|Disomi|Tetrasomi|Monosomi
Buah tanpa biji hasil triploid|Semangka|Mangga|Kelapa
Tanaman bahan tepung terigu yang heksaploid|Gandum|Anggur|Pisang
Buah budidaya triploid yang bijinya tidak berkembang|Pisang|Gandum|Anggur
Umbi budidaya yang tetraploid|Kentang|Anggur|Pisang
Buah kecil bergerombol yang dibuat tanpa biji|Anggur|Kentang|Gandum
Sifat tanaman triploid yang tidak menghasilkan biji|Steril|Resesif|Fertil
Tanaman hasil mutasi yang bermanfaat dijadikan bibit ...|Unggul|Rusak|Liar
Varietas padi hasil radiasi di Indonesia|Atomita|Pandan wangi|Rojolele
Tanaman pangan yang bibit unggulnya diperoleh dengan sinar gamma|Padi|Kedelai|Karet
Tanaman polong yang varietas unggulnya dihasilkan dengan radiasi|Kedelai|Karet|Padi
Badan tenaga nuklir Indonesia yang dahulu menghasilkan padi mutan|Batan|Bulog|BMKG
Antibiotik yang hasilnya meningkat berkat jamur mutan|Penisilin|Insulin|Kinin
Mutasi dapat membuat ... kebal insektisida|Hama|Bakteri|Manusia
Mutasi dapat membuat ... kebal antibiotik|Bakteri|Hama|Manusia
Organisme renik yang sering bermutasi seperti influenza|Virus|Jamur payung|Cacing
Bentuk baru virus akibat mutasi, misalnya Delta dan Omicron|Varian|Antibodi|Vaksin
Varian virus corona yang menyebar mulai akhir 2021|Omicron|Delta|Alpha
Varian virus corona yang mewabah pertengahan 2021|Delta|Alpha|Omicron
Penemu sinar X|Rontgen|Curie|Einstein
Sinar pemotret tulang yang bersifat mutagen|Sinar X|Inframerah|Cahaya tampak
Partikel radioaktif bermuatan positif|Alfa|Kosmik|Beta
Partikel radioaktif berupa elektron|Beta|Neutron|Kosmik
Partikel inti tanpa muatan yang dapat menyebabkan mutasi|Neutron|Kosmik|Beta
Sinar dari luar angkasa yang dapat menyebabkan mutasi|Kosmik|Beta|Neutron
Unsur radioaktif bahan bakar nuklir|Uranium|Radium|Kobalt
Unsur radioaktif yang ditemukan Marie Curie|Radium|Uranium|Kobalt
Unsur Co-60 sumber sinar gamma|Kobalt|Radium|Uranium
Kecelakaan nuklir tahun 1986 di Ukraina|Chernobyl|Fukushima|Bhopal
Kota Jepang yang terkena bom atom pertama|Hiroshima|Tokyo|Nagasaki
Sumber alami sinar ultraviolet|Matahari|Lampu pijar|Bulan
Lapisan atmosfer penahan ultraviolet|Ozon|Awan|Troposfer
Faktor fisik berupa panas yang dapat memicu mutasi|Suhu|Gravitasi|Bunyi
Pengawet mayat yang bersifat mutagen|Formalin|Mustard|Benzopiren
Zat karsinogen pada asap rokok dan daging gosong|Benzopiren|Pestisida|Formalin
Racun hama yang dapat menjadi mutagen|Pestisida|Mustard|Benzopiren
Gas beracun perang dunia yang bersifat mutagen|Mustard|Pestisida|Benzopiren
Asam yang mengubah sitosin menjadi urasil|Nitrit|Sitrat|Laktat
Insektisida terlarang yang disingkat tiga huruf|DDT|MSG|KOH
Pemanis buatan yang diduga bersifat mutagen|Siklamat|Boraks|Rhodamin
Pewarna tekstil merah yang terlarang pada makanan|Rhodamin|Siklamat|Boraks
Pengenyal terlarang pada bakso|Boraks|Siklamat|Rhodamin
Racun jamur pada kacang yang memicu kanker hati|Aflatoksin|Histamin|Penisilin
Zat warna yang menyisip di antara basa DNA|Akridin|Bromourasil|Kolkisin
Zat mirip timin yang menyebabkan salah berpasangan|Bromourasil|Akridin|Kolkisin
Zat yang mirip basa DNA disebut ... basa|Analog|Homolog|Antagonis
Penambahan gugus alkil pada basa DNA|Alkilasi|Deaminasi|Transkripsi
Hilangnya gugus amino pada basa DNA|Deaminasi|Transkripsi|Alkilasi
Zat lengket pada rokok yang memicu kanker|Tar|Nikotin cair|Kafein
Bahan atap yang seratnya memicu kanker paru-paru|Asbes|Kayu|Genting
Logam cair yang dapat merusak kromosom|Merkuri|Besi|Aluminium
Nama Indonesia merkuri|Air raksa|Air aki|Air keras
Virus pemicu kanker leher rahim|HPV|HIV|Influenza
Gen pemicu kanker|Onkogen|Antigen|Alergen
Gen penekan tumor disebut tumor ... gene|Supresor|Operator|Promotor
Benjolan akibat pertumbuhan sel berlebihan|Tumor|Memar|Bengkak alergi
Istilah medis tumor jinak|Benigna|Maligna|Metastatik
Istilah medis tumor ganas|Maligna|Benigna|Metastatik
Penyebaran kanker ke organ lain|Metastasis|Remisi|Mitosis
Kanker darah|Leukemia|Melanoma|Hepatoma
Kanker sel pigmen kulit|Melanoma|Hepatoma|Leukemia
Organ yang terkena kanker akibat ultraviolet|Kulit|Hati|Paru-paru
Kelainan perbaikan DNA dengan kulit sangat peka matahari disebut ... pigmentosum|Xeroderma|Retinitis|Vitiligo
Perbaikan DNA oleh enzim|Reparasi|Replikasi|Denaturasi
Protein sel yang memperbaiki DNA rusak|Enzim|Lipid|Hormon
Enzim penyusun DNA yang dapat melakukan salah pasang|Polimerase|Amilase|Lipase
Sindrom ... du chat akibat delesi kromosom nomor 5|Cri|Marfan|Down
Tangisan bayi sindrom cri du chat mirip suara ...|Kucing|Anjing|Burung
Nomor kromosom yang terdelesi pada sindrom cri du chat|Lima|Tiga belas|Dua puluh satu
Sindrom delesi lengan pendek kromosom 4 adalah ...-Hirschhorn|Wolf|Lynch|Fox
Nama lama sindrom Down|Mongolisme|Gigantisme|Kretinisme
Nama tengah dokter John ... Down|Langdon|Hugo|Gregor
Orang tua yang usianya memengaruhi peluang sindrom Down|Ibu|Paman|Kakek
Jumlah kromosom nomor 21 pada penderita sindrom Down|Tiga|Satu|Dua
Susunan kromosom kelamin pada sindrom Klinefelter|XXY|XXX|XYY
Susunan kromosom kelamin pada sindrom Jacobs|XYY|XXY|XXX
Susunan kromosom kelamin pada perempuan super|XXX|XXY|XYY
Perempuan berkromosom XXX disebut wanita ...|Super|Karier|Turner
Jenis kelamin penderita sindrom Turner|Perempuan|Laki-laki|Keduanya
Jenis kelamin penderita sindrom Klinefelter|Laki-laki|Keduanya|Perempuan
Ciri tinggi badan penderita sindrom Turner|Pendek|Sangat tinggi|Rata-rata
Keadaan kesuburan pada umumnya penderita Turner dan Klinefelter|Mandul|Sangat subur|Kembar
Celah bibir yang sering terdapat pada sindrom Patau|Sumbing|Tebal|Merah
Nama lain sikla|Sel sabit|Aplastik|Pernisiosa
Asam amino pengganti glutamat pada anemia sel sabit|Valin|Lisin|Glutamat
Asam amino yang digantikan valin pada anemia sel sabit|Glutamat|Valin|Lisin
Protein yang berubah pada anemia sel sabit|Hemoglobin|Insulin|Kolagen
Penyakit yang lebih sulit menyerang pembawa sifat sel sabit|Malaria|Kolera|Tifus
Kelainan tanpa pigmen akibat mutasi gen|Albino|Marfan|Hemofilia
Mutasi gen globin yang menyebabkan anemia turunan|Thalassemia|Albino|Hemofilia
Mutasi gen faktor pembeku darah|Hemofilia|Albino|Marfan
Penuaan dini pada anak akibat mutasi|Progeria|Marfan|Thalassemia
Sindrom jari panjang akibat mutasi gen fibrilin|Marfan|Thalassemia|Hemofilia
Mutasi gen CFTR yang mengentalkan lendir paru-paru disebut ... kistik|Fibrosis|Sklerosis|Sirosis
Individu dengan susunan genetik sel yang berbeda-beda|Mozaik|Karier|Hibrid
Mutasi menjadi bahan baku proses ... makhluk hidup|Evolusi|Ekskresi|Respirasi
Keragaman sifat yang bertambah karena mutasi|Variasi|Populasi|Keseragaman
Uji bakteri untuk mengetahui sifat mutagen suatu zat disebut uji ...|Ames|Biuret|Mantoux
Bakteri yang dipakai pada uji Ames|Salmonella|Lactobacillus|Rhizobium
Pemeriksaan kromosom janin dari air ketuban disebut ...sentesis|Amnio|Torako|Parasin
Pemeriksaan susunan kromosom untuk menemukan kelainan|Kariotipe|Rontgen|Urinalisis` },

  { id: 'waris', nama: 'Pewarisan sifat manusia', ikon: '👨‍👩‍👧', soal: `
Pewarisan sifat dari orang tua kepada keturunannya|Hereditas|Evolusi|Mutasi
Bapak genetika yang meneliti kacang ercis|Mendel|Darwin|Morgan
Tanaman kacang yang disilangkan Mendel|Ercis|Kedelai|Tanah
Induk persilangan yang dilambangkan P|Parental|Filial|Gamet
Keturunan yang dilambangkan F|Filial|Parental|Resesif
Sel kelamin|Gamet|Zigot|Autosom
Sifat yang menutupi sifat pasangannya|Dominan|Resesif|Intermediat
Sifat yang tertutupi oleh sifat pasangannya|Resesif|Dominan|Kodominan
Sifat campuran karena kedua alel sama kuat|Intermediat|Dominan|Resesif
Susunan gen suatu individu|Genotipe|Fenotipe|Kariotipe
Sifat yang tampak dari luar|Fenotipe|Genotipe|Kariotipe
Pasangan alel yang sama, misalnya AA|Homozigot|Heterozigot|Hemizigot
Pasangan alel yang berbeda, misalnya Aa|Heterozigot|Homozigot|Hemizigot
Persilangan dengan satu sifat beda|Monohibrid|Dihibrid|Trihibrid
Persilangan dengan dua sifat beda|Dihibrid|Monohibrid|Trihibrid
Hukum I Mendel, pemisahan alel secara bebas|Segregasi|Asortasi|Tautan
Hukum II Mendel, pengelompokan gen secara bebas|Asortasi|Segregasi|Dominansi
Diagram kotak untuk menentukan hasil persilangan|Punnett|Venn|Pedigree
Persilangan individu dengan induk yang homozigot resesif|Testcross|Backcross|Resiprok
Persilangan keturunan pertama dengan salah satu induknya|Backcross|Testcross|Dihibrid
Peta silsilah keluarga|Pedigree|Kariotipe|Punnett
Pembawa sifat yang tampak normal|Karier|Penderita|Mutan
Kromosom tubuh, berjumlah 22 pasang pada manusia|Autosom|Gonosom|Sentrosom
Kromosom seks|Gonosom|Autosom|Ribosom
Susunan kromosom lengkap suatu individu|Kariotipe|Genotipe|Fenotipe
Gen-gen yang terletak pada kromosom yang sama|Tautan|Epistasis|Segregasi
Gen yang menutupi gen lain yang bukan alelnya|Epistasis|Hipostasis|Tautan
Gen yang tertutupi oleh gen lain yang bukan alelnya|Hipostasis|Epistasis|Kodominan
Pewarisan sifat oleh banyak gen, misalnya tinggi badan|Poligen|Alel ganda|Tautan
Dua anak yang lahir dari satu kehamilan|Kembar|Bungsu|Prematur
Dua bersaudara yang berasal dari satu zigot disebut kembar ...|Identik|Fraternal|Dihibrid
Dua bersaudara yang berasal dari dua zigot disebut kembar ...|Fraternal|Identik|Siam
Kelainan karena tubuh tidak membentuk melanin|Albino|Hemofilia|Butawarna
Kelainan terpaut X yang sulit membedakan merah dan hijau|Buta warna|Rabun senja|Katarak
Tes berupa gambar titik-titik warna untuk memeriksa penglihatan|Ishihara|Snellen|Rorschach
Kelainan terpaut X yang membuat darah sukar membeku|Hemofilia|Thalassemia|Albino
Ratu Inggris yang menjadi pembawa sifat darah sukar membeku|Victoria|Elizabeth|Diana
Kelainan darah menurun akibat gangguan pembentukan hemoglobin|Thalassemia|Hemofilia|Leukemia
Kelainan berupa jumlah jari lebih dari normal|Polidaktili|Brakidaktili|Albino
Penyakit saraf menurun akibat alel dominan yang muncul saat dewasa|Huntington|Parkinson|Epilepsi
Sifat dua alel yang sama-sama muncul, misalnya golongan darah AB|Kodominan|Resesif|Intermediat
Golongan darah ABO dikendalikan oleh alel ...|Ganda|Tunggal|Letal
Sistem golongan darah selain ABO yang diwariskan dari orang tua|Rhesus|Rorschach|Ishihara
Sebutan alel yang menyebabkan kematian|Letal|Dominan|Karier
Upaya memperbaiki sifat keturunan manusia|Eugenika|Etologi|Ekologi
Perbandingan genotipe Aa × Aa?|1 : 2 : 1|3 : 1|1 : 1
Perbandingan fenotipe Aa × Aa (dominan penuh)?|3 : 1|1 : 2 : 1|1 : 1
Perbandingan fenotipe Aa × aa?|1 : 1|3 : 1|1 : 2 : 1
Persilangan AA × aa menghasilkan F1?|Semua Aa|Semua aa|AA dan aa
Perbandingan F2 dihibrid Mendel?|9 : 3 : 3 : 1|3 : 1|1 : 1 : 1 : 1
Perbandingan testcross AaBb?|1 : 1 : 1 : 1|9 : 3 : 3 : 1|3 : 1
Macam gamet dari AaBb?|4|2|8
Macam gamet dari AaBB?|2|4|1
Macam gamet dari AaBbCc?|8|6|4
F2 epistasis dominan?|12 : 3 : 1|9 : 7|15 : 1
F2 komplementer?|9 : 7|12 : 3 : 1|9 : 3 : 4
F2 polimeri?|15 : 1|9 : 7|9 : 3 : 4
F2 kriptomeri?|9 : 3 : 4|15 : 1|12 : 3 : 1
F2 intermediat memiliki fenotipe?|1 : 2 : 1|3 : 1|9 : 7
Mawar merah × putih menghasilkan merah muda, sifatnya?|Intermediat|Dominan penuh|Letal
Genotipe golongan darah O?|ii|IᴬIᴮ|Iᴬi
Genotipe golongan darah AB?|IᴬIᴮ|ii|Iᴮi
Ayah O dan ibu AB, golongan darah anak?|A atau B|AB atau O|O saja
Ayah O dan ibu O, golongan darah anak?|O|A|AB
Ayah A (Iᴬi) dan ibu B (Iᴮi), anaknya bisa?|A, B, AB, O|A dan B saja|AB saja
Penentu jenis kelamin anak adalah?|Sperma ayah|Ovum ibu|Rahim ibu
Peluang anak laki-laki setiap kelahiran?|50%|25%|75%
Gen buta warna terletak pada kromosom?|X|Y|Autosom 21
Ibu karier buta warna dan ayah normal, peluang anak laki-laki buta warna?|50%|100%|0%
Ayah buta warna dan ibu normal homozigot, anak perempuannya?|Karier|Buta warna|Normal bukan karier
Laki-laki tidak bisa menjadi karier buta warna karena?|Hanya punya satu X|Punya dua X|Tidak punya Y
Genotipe perempuan karier hemofilia?|XᴴXʰ|XᴴXᴴ|XʰY
Genotipe laki-laki hemofilia?|XʰY|XᴴY|XᴴXʰ
Sifat rambut di telinga (hypertrichosis) terpaut kromosom?|Y|X|Autosom
Albino diwariskan melalui alel?|Resesif autosom|Dominan autosom|Terpaut Y
Suami istri normal karier albino (Aa), peluang anak albino?|25%|50%|75%
Polidaktili diwariskan melalui alel?|Dominan autosom|Resesif autosom|Terpaut Y
Pada peta silsilah, kotak melambangkan?|Laki-laki|Perempuan|Kembar
Pada peta silsilah, lingkaran melambangkan?|Perempuan|Laki-laki|Karier saja
Botak dipengaruhi hormon dan lebih sering pada?|Laki-laki|Perempuan|Bayi
Penyakit gagal mengubah fenilalanin sejak lahir?|Fenilketonuria|Diabetes insipidus|Gout
Nama depan Mendel|Gregor|Hugo|Charles
Negara asal Mendel pada masanya|Austria|Inggris|Belanda
Pekerjaan Mendel selain meneliti|Biarawan|Dokter|Tentara
Nama genus kacang ercis|Pisum|Glycine|Phaseolus
Pisum ... adalah nama ilmiah ercis|Sativum|Sativa|Mays
Jumlah sifat beda ercis yang diteliti Mendel|Tujuh|Tiga|Sepuluh
Warna bunga ercis yang dominan|Ungu|Kuning|Putih
Warna bunga ercis yang resesif|Putih|Ungu|Biru
Bentuk biji ercis yang dominan|Bulat|Kisut|Pipih
Bentuk biji ercis yang resesif|Kisut|Bulat|Pipih
Warna biji ercis yang dominan|Kuning|Cokelat|Hijau
Warna biji ercis yang resesif|Hijau|Kuning|Cokelat
Ukuran batang ercis yang dominan|Tinggi|Pendek|Merambat
Ukuran batang ercis yang resesif|Pendek|Merambat|Tinggi
Ercis mudah diteliti karena dapat menyerbuk ...|Sendiri|Malam|Silang
Tanaman yang selalu menghasilkan keturunan sama disebut ... murni|Galur|Hibrid|Alel
Galur ... adalah tanaman dengan sifat homozigot|Murni|Hibrid|Campuran
Pembuangan benang sari sebelum penyilangan|Kastrasi|Stek|Okulasi
Penyerbukan yang dilakukan Mendel antara dua tanaman berbeda disebut penyerbukan ...|Silang|Tetangga|Sendiri
Ilmuwan yang menemukan kembali hukum Mendel bersama de Vries|Correns|Bateson|Tschermak
Ilmuwan Austria yang ikut menemukan kembali hukum Mendel|Tschermak|Correns|Bateson
Ilmuwan yang memperkenalkan istilah genetika|Bateson|Correns|Tschermak
Gen sepasang yang mengatur sifat yang sama|Alel|Gen|Gamet
Faktor keturunan menurut istilah sekarang|Gen|Lokus|Alel
Tempat gen di kromosom|Lokus|Gen|Gamet
Istilah Mendel untuk gen|Faktor|Unsur|Atom
Alel dominan dilambangkan dengan huruf ...|Besar|Kecil|Miring
Alel resesif dilambangkan dengan huruf ...|Kecil|Besar|Miring
Perbandingan fenotipe F2 monohibrid dominan penuh|Tiga banding satu|Sembilan banding tujuh|Satu banding satu
Angka pertama perbandingan F2 dihibrid|Sembilan|Dua belas|Tiga
Jumlah kotak persilangan dihibrid|Enam belas|Empat|Delapan
Jumlah macam gamet dari individu AaBb|Empat|Delapan|Dua
Jumlah macam gamet dari individu Aa|Dua|Empat|Delapan
Jumlah macam gamet dari individu AaBbCc|Delapan|Empat|Dua
Persilangan dengan tiga sifat beda|Trihibrid|Resiprok|Monohibrid
Persilangan dengan menukar jenis kelamin induk|Resiprok|Monohibrid|Trihibrid
Keadaan sifat F1 dari induk galur murni|Seragam|Separuh beda|Beragam
Kemungkinan munculnya suatu sifat pada keturunan|Peluang|Korelasi|Rasio
Perbandingan sifat pada keturunan|Rasio|Korelasi|Peluang
Warna F1 bunga Mirabilis merah dan putih|Merah muda|Merah tua|Ungu
Bunga pukul empat contoh dominansi tidak penuh|Mirabilis|Pisum|Linaria
Tanaman contoh kriptomeri|Linaria|Mirabilis|Pisum
Pembentukan pial ayam oleh dua gen disebut ... gen|Interaksi|Delesi|Mutasi
Pial ayam bergenotipe R_P_|Walnut|Single|Rose
Pial ayam bergerigi yang disebut pial mawar|Rose|Single|Pea
Pial ayam berbentuk biji|Pea|Single|Walnut
Pial ayam bilah bergenotipe rrpp|Single|Pea|Walnut
Gen dominan yang tersembunyi bila sendiri|Kriptomeri|Polimeri|Atavisme
Banyak gen yang memengaruhi satu sifat secara bertingkat|Polimeri|Atavisme|Kriptomeri
Munculnya kembali sifat nenek moyang|Atavisme|Polimeri|Kriptomeri
Tanaman contoh polimeri pada warna biji|Gandum|Jagung|Kedelai
Dua gen yang saling melengkapi disebut gen ...ter|Komplemen|Suplemen|Regulasi
Ilmuwan ...-Ehle yang meneliti polimeri pada gandum|Nilsson|Hardy|Tay
Jumlah kromosom kelamin manusia|Sepasang|Dua pasang|Dua puluh dua pasang
Jenis kelamin manusia berkromosom XX|Perempuan|Keduanya|Laki-laki
Jenis kelamin manusia berkromosom XY|Laki-laki|Perempuan|Keduanya
Orang tua pemberi kromosom Y|Ayah|Ibu|Kakak
Orang tua yang mewariskan kromosom X kepada anak laki-laki|Ibu|Kakak|Ayah
Sel pembawa kromosom X atau Y|Sperma|Ovum|Zigot
Sel telur yang selalu membawa kromosom X|Ovum|Sperma|Zigot
Peluang memperoleh anak laki-laki pada setiap kelahiran|Setengah|Tiga perempat|Seperempat
Peluang anak albino dari dua orang tua pembawa sifat|Seperempat|Tiga perempat|Setengah
Kromosom X yang tidak aktif disebut badan ...|Barr|Golgi|Nissl
Sifat pada kromosom X atau Y disebut terpaut ...|Seks|Alel ganda|Autosom
Sifat yang hanya diwariskan lewat kromosom Y|Holandrik|Poligenik|Autosomal
Ilmuwan penemu pautan seks|Morgan|Galton|Mendel
Lalat buah yang diteliti Morgan|Drosophila|Anopheles|Musca
Warna mata lalat buah normal|Merah|Putih|Hitam
Organ lalat buah yang warnanya diteliti Morgan|Mata|Kaki|Sayap
Satuan jarak antargen|Centimorgan|Dalton|Angstrom
Gambar letak gen pada kromosom disebut ... kromosom|Peta|Grafik|Tabel
Keturunan dengan kombinasi sifat baru|Rekombinan|Parental|Galur murni
Buta warna merah|Protanopia|Deutanopia|Tritanopia
Buta warna hijau|Deutanopia|Tritanopia|Protanopia
Buta warna biru|Tritanopia|Deutanopia|Protanopia
Buta warna sebagian disebut buta warna ...|Parsial|Total|Musiman
Buta warna yang hanya melihat hitam dan putih disebut buta warna ...|Total|Musiman|Parsial
Keluarga kaisar Rusia yang memiliki anak penderita hemofilia|Romanov|Habsburg|Windsor
Putra kaisar Rusia penderita hemofilia|Alexei|Nikolai|Ivan
Jaringan yang sulit membeku pada hemofilia|Darah|Otot|Tulang
Jaringan yang melemah pada distrofi Duchenne|Otot|Tulang|Darah
Kelemahan otot terpaut X disebut distrofi otot ...|Duchenne|Marfan|Huntington
Kelainan tidak memiliki gigi|Anodontia|Sindaktili|Iktiosis
Kulit bersisik yang diwariskan disebut ...|Iktiosis|Sindaktili|Anodontia
Kelainan jari yang menyatu|Sindaktili|Iktiosis|Anodontia
Tumbuhnya rambut berlebih di daun telinga disebut ...sis|Hipertriko|Anodon|Polidaktil
Selaput di antara jari kaki yang terpaut Y disebut ... toes|Webbed|Curly|Long
Bagian tangan yang berlebih pada polidaktili|Jari|Kuku|Siku
Kelainan jari pendek disebut ...i|Brakidaktil|Polidaktil|Sindaktil
Pigmen yang tidak terbentuk pada albino|Melanin|Keratin|Hemoglobin
Enzim pembentuk melanin yang tidak ada pada albino|Tirosinase|Amilase|Laktase
Bagian tubuh yang sangat pucat pada albino|Kulit|Lidah|Gusi
Asam amino yang menumpuk pada penderita PKU|Fenilalanin|Glisin|Valin
Singkatan fenilketonuria|PKU|PTC|DNA
Penyakit turunan dengan urine menghitam disebut ...uria|Alkapton|Fenilketon|Glukos
Warna urine penderita alkaptonuria setelah terkena udara|Hitam|Bening|Merah muda
Gangguan turunan mengolah gula susu disebut ...semia|Galakto|Leuke|Uri
Penyakit saraf turunan akibat penumpukan lipid|Tay-Sachs|Parkinson|Buta warna
Lendir kental pada paru-paru yang diwariskan disebut ... kistik|Fibrosis|Sklerosis|Sirosis
Fibrosis ... adalah penyakit turunan dengan lendir kental|Kistik|Renal|Hepatik
Kelainan eritrosit bulan sabit yang diwariskan|Sikla|Leukemia|Polisitemia
Thalassemia berat disebut thalassemia ...|Mayor|Medial|Minor
Thalassemia ringan pada pembawa sifat disebut thalassemia ...|Minor|Medial|Mayor
Tindakan rutin bagi penderita thalassemia berat|Transfusi|Dialisis|Kemoterapi
Kencing manis yang kecenderungannya dapat diwariskan|Diabetes|Influenza|Asma
Sesak napas berbunyi mengi yang kecenderungannya dapat diwariskan|Asma|Diabetes|Influenza
Bagian tubuh yang mengalami kebotakan|Kepala|Alis|Lengan
Zat yang membuat kebotakan lebih sering pada laki-laki|Hormon|Vitamin|Enzim
Penemu penggolongan darah ABO|Landsteiner|Mendel|Bernstein
Ilmuwan yang menjelaskan pewarisan golongan darah ABO|Bernstein|Mendel|Landsteiner
Golongan darah ABO diatur oleh alel ...|Multipel|Tunggal|Letal
Jumlah alel pengatur golongan darah ABO|Tiga|Empat|Dua
Rhesus dengan faktor D disebut Rh ...|Positif|Netral|Negatif
Rhesus tanpa faktor D disebut Rh ...|Negatif|Positif|Netral
Kelainan bayi karena beda rhesus disebut ...blastosis|Eritro|Fibro|Osteo
Kehamilan ke berapa yang berisiko karena beda rhesus|Kedua|Pertama|Tidak ada
Kemampuan menggulung ... merupakan sifat dominan|Lidah|Telinga|Bibir
Cekungan pada pipi yang merupakan sifat dominan disebut ... pipi|Lesung|Tahi lalat|Tulang
Bagian tubuh yang bentuk lurus atau keritingnya diwariskan|Rambut|Gigi|Kuku
Bentuk rambut yang dominan terhadap lurus|Keriting|Botak|Beruban
Bagian telinga yang menggantung sebagai sifat dominan disebut ... telinga|Cuping|Lubang|Gendang
Garis rambut meruncing di dahi disebut ...s peak|Widow|King|Tower
Zat pahit untuk menguji perasa pengecap yang diwariskan|PTC|KOH|MSG
Orang yang dapat merasakan pahit PTC|Taster|Kidal|Karier
Orang yang cenderung memakai tangan kiri|Kidal|Karier|Taster
Faktor luar yang memengaruhi fenotipe|Lingkungan|Kromosom|Gizi
Faktor makanan yang memengaruhi tinggi badan|Gizi|Kromosom|Lingkungan
Sifat yang diatur oleh banyak gen|Poligenik|Holandrik|Monogenik
Pola garis ujung jari yang unik pada setiap orang|Sidik jari|Garis senyum|Warna kuku
Istilah ilmiah kembar identik|Monozigot|Heterozigot|Dizigot
Istilah ilmiah kembar fraternal|Dizigot|Heterozigot|Monozigot
Kembar yang tubuhnya berdempetan|Siam|Fraternal|Identik terpisah
Orang yang menjadi awal penelusuran silsilah|Proband|Karier|Donor
Lambang laki-laki pada peta silsilah|Kotak|Segitiga|Lingkaran
Lambang perempuan pada peta silsilah|Lingkaran|Kotak|Segitiga
Tanda pada lambang penderita di peta silsilah|Arsir|Garis|Bintang
Tanda penghubung perkawinan pada peta silsilah|Garis|Arsir|Bintang
Baris angka Romawi pada peta silsilah menunjukkan ...|Generasi|Kromosom|Golongan darah
Nasihat bagi pasangan tentang penyakit turunan disebut ... genetik|Konseling|Rekayasa|Mutasi
Upaya memperbaiki fenotipe dengan pengobatan atau diet|Eufenika|Eutanasia|Eugenika
Ilmuwan pencetus istilah eugenika|Galton|Morgan|Mendel
Perkawinan antar... dekat meningkatkan peluang penyakit resesif|Kerabat|Kota|Suku
Anak paman atau bibi yang disebut dalam perkawinan kerabat|Sepupu|Kakek|Ipar
Pembawa gen yang diwariskan orang tua|Kromosom|Lisosom|Ribosom
Organel yang penyakitnya hanya diwariskan dari ibu|Mitokondria|Vakuola|Lisosom
Penyakit saraf mata yang diwariskan lewat mitokondria|Leber|Huntington|Marfan
Sindrom dominan dengan tubuh tinggi dan jari panjang|Marfan|Down|Turner
Kekerdilan karena alel dominan disebut ...plasia|Akondro|Meta|Hiper
Sifat A, B, AB, dan O disebut ... darah|Golongan|Tekanan|Kadar
Lengan kembar kromosom yang bertukar saat pindah silang|Kromatid|Sentromer|Kiasma
Titik persilangan pada peristiwa pindah silang|Kiasma|Kromatid|Sentromer
Istilah Inggris perkawinan sekerabat|Inbreeding|Cloning|Crossing
Kelompok tempat frekuensi alel suatu sifat dihitung|Populasi|Organ|Jaringan
Kelainan ... warna diperiksa dengan buku Ishihara|Buta|Rabun|Peka
Perbedaan sifat antara kakak dan adik|Variasi|Evolusi|Adaptasi` }
].map(m => Object.assign(m, { soal: m.soal.trim().split('\n').map(b => b.trim().split('|')) }));
