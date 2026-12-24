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
Ikan purba yang ditemukan di perairan Sulawesi Utara?|Coelacanth|Arwana|Lele` },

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
Leukoplas penyimpan pati disebut?|Amiloplas|Kromoplas|Elaioplas` },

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
Ikan bertulang rawan?|Hiu|Lele|Mujair` },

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
Kantong semar menangkap serangga untuk mendapat?|Nitrogen|Oksigen|Cahaya` },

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
Bagian seperti kapas pada roti basi adalah?|Miselium|Bilah|Volva` },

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
Fukosantin dominan membuat alga tampak?|Cokelat|Merah|Biru` },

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
Escherichia coli dalam air menandakan pencemaran?|Tinja|Logam berat|Minyak` },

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
Makanan terbaik bayi usia 0-6 bulan?|ASI eksklusif|Bubur nasi|Susu kental manis` },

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
Sel yang menampilkan antigen kepada sel T?|Sel dendritik|Eritrosit|Trombosit` },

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
Hormon bekerja dibanding saraf?|Lebih lambat, lebih lama|Lebih cepat, singkat|Sama saja` },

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
Saat cuaca dingin, pengeluaran urine cenderung?|Bertambah|Berkurang|Berhenti` },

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
Penemu sistem peredaran darah tertutup?|William Harvey|Karl Landsteiner|Robert Hooke` },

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
Radang selaput paru-paru disebut?|Pleuritis|Rinitis|Laringitis` },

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
Zat perekat yang membuat tulang anak lentur?|Kolagen|Kalsium fosfat|Kapur` },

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
Protein diuraikan menjadi?|Asam amino|Asam lemak|Glukosa` },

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
Gula penyusun DNA?|Deoksiribosa|Ribosa|Glukosa` },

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
Hewan yang mirip sejak dahulu disebut?|Fosil hidup|Hewan hibrid|Hewan mutan` },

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
Ahli genetika yang memakai lalat buah?|Morgan|Mendel|Hugo de Vries` },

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
Penyakit gagal mengubah fenilalanin sejak lahir?|Fenilketonuria|Diabetes insipidus|Gout` }
].map(m => Object.assign(m, { soal: m.soal.trim().split('\n').map(b => b.trim().split('|')) }));
