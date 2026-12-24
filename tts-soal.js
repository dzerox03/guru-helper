/* Bank soal teka-teki silang per materi (biologi SMA/MA), 200 soal per materi.
   Satu baris = satu soal: JAWABAN|petunjuk. Jawaban satu kata, huruf A–Z saja, 3–11 huruf, tidak berulang dalam satu materi.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_TTS (index.html) dan di sw.js. */
const SOAL_TTS = [
  { id: 'hayati', nama: 'Keanekaragaman hayati', ikon: '🌏', soal: `
GEN|Keanekaragaman tingkat ini tampak pada warna mawar yang berbeda-beda
SPESIES|Keanekaragaman tingkat ini tampak pada kelapa, aren, dan pinang
EKOSISTEM|Keanekaragaman tingkat ini tampak pada hutan hujan, sabana, dan terumbu karang
VARIASI|Perbedaan sifat antarindividu dalam satu spesies
ENDEMIK|Sebutan spesies yang hanya ditemukan di satu wilayah tertentu
KOMODO|Kadal raksasa yang hanya hidup liar di Nusa Tenggara Timur
ORANGUTAN|Kera besar berbulu kemerahan dari Kalimantan dan Sumatra
BEKANTAN|Monyet berhidung panjang khas Kalimantan
ANOA|Kerbau kerdil khas Sulawesi
MALEO|Burung khas Sulawesi yang menimbun telurnya di pasir hangat
BABIRUSA|Hewan khas Sulawesi, taring jantannya tumbuh menembus moncong
CENDRAWASIH|Burung dari Papua yang dijuluki burung surga
KASUARI|Burung besar Papua yang tidak bisa terbang
JALAK|Burung putih yang terancam punah, yaitu ... Bali
RAFFLESIA|Bunga raksasa berbau busuk dari Sumatra dan Kalimantan
MATOA|Buah khas Papua yang rasanya mirip rambutan dan lengkeng
ULIN|Kayu khas Kalimantan yang dijuluki kayu besi
WALLACE|Garis yang memisahkan fauna Asiatis dan fauna peralihan
WEBER|Garis yang memisahkan fauna peralihan dan fauna Australis
ASIATIS|Tipe fauna di Sumatra, Jawa, dan Kalimantan
AUSTRALIS|Tipe fauna di Papua dan Kepulauan Aru
PERALIHAN|Tipe fauna di Sulawesi dan Nusa Tenggara
INSITU|Pelestarian makhluk hidup di habitat aslinya
EKSITU|Pelestarian makhluk hidup di luar habitat aslinya
KONSERVASI|Upaya melindungi dan melestarikan sumber daya alam
CAGAR|Kawasan suaka alam untuk melindungi tumbuhan dan hewan khas disebut ... alam
SUAKA|Kawasan khusus pelindung satwa tertentu disebut ... margasatwa
KEBUN|Tempat pelestarian eksitu untuk berbagai tumbuhan disebut ... raya
PUNAH|Keadaan spesies yang seluruh anggotanya sudah tidak ada
LANGKA|Sebutan spesies yang jumlahnya tinggal sedikit
DEFORESTASI|Penggundulan hutan yang mengancam keanekaragaman hayati
PERBURUAN|Penangkapan satwa liar, salah satu penyebab kepunahan
FRAGMENTASI|Terpecahnya habitat menjadi bagian kecil yang terpisah
INVASIF|Sebutan spesies asing yang menyebar dan mendesak spesies asli
MANGROVE|Hutan di pantai berlumpur yang dipengaruhi pasang surut air laut
SABANA|Padang rumput yang diselingi pepohonan
GAMBUT|Lahan basah kaya bahan organik yang banyak terdapat di Kalimantan Tengah
PLASMA|Bahan pembawa sifat keturunan yang perlu dilestarikan disebut ... nutfah
TAKSONOMI|Ilmu tentang pengelompokan dan penamaan makhluk hidup
BINOMIAL|Sistem penamaan ilmiah dengan dua kata disebut ... nomenklatur
BADAK|Hewan bercula satu yang dilindungi di Ujung Kulon
UJUNGKULON|Taman nasional di Banten, habitat badak bercula satu
TAPIR|Mamalia Sumatra berwarna hitam putih dengan moncong seperti belalai pendek
GAJAH|Mamalia darat terbesar yang hidup di Sumatra
HARIMAU|Kucing besar loreng yang tersisa di Sumatra
BERUANG|Mamalia pemakan madu yang menjadi maskot Balikpapan
TARSIUS|Primata kecil bermata besar dari Sulawesi
KUSKUS|Hewan berkantong pemanjat pohon di Papua dan Sulawesi
KANGURU|Hewan berkantong pelompat yang jenis pohonnya hidup di Papua
WALABI|Hewan berkantong mirip kanguru berukuran kecil di Papua
PESUT|Lumba-lumba air tawar di Sungai Mahakam
DUGONG|Mamalia laut pemakan lamun
PENYU|Reptil laut bercangkang yang bertelur di pantai
ENGGANG|Burung berparuh besar bercula yang menjadi lambang Kalimantan
ELANG|Burung pemangsa dari Jawa yang disamakan dengan garuda
AROWANA|Ikan air tawar mahal dari Kalimantan yang bersisik mengilap
KAKATUA|Burung berjambul dari Indonesia timur
NURI|Burung berwarna cerah dari Maluku dan Papua
MERAK|Burung dengan bulu ekor berbentuk kipas
BANTENG|Sapi liar yang hidup di Baluran
BALURAN|Taman nasional di Jawa Timur yang terkenal dengan padang rumputnya
OWA|Kera tanpa ekor dari Jawa yang bersuara nyaring
LUTUNG|Monyet berbulu hitam pemakan daun
SIAMANG|Kera hitam berkantong suara besar dari Sumatra
MACAN|Kucing besar bertotol di Pulau Jawa disebut ... tutul
TRENGGILING|Mamalia bersisik pemakan semut
LANDAK|Mamalia berduri panjang
MUSANG|Mamalia malam penghasil kopi luwak
RUSA|Hewan bertanduk cabang dari Pulau Bawean
KANCIL|Hewan berkuku genap kecil yang terkenal dalam dongeng
TITANUM|Nama jenis bunga bangkai raksasa Amorphophallus ...
SUWEG|Tanaman umbi yang sekerabat dengan bunga bangkai
CENDANA|Pohon berkayu harum dari Nusa Tenggara Timur
MERANTI|Pohon hutan Kalimantan penghasil kayu lapis dari suku Dipterocarpaceae
RAMIN|Pohon rawa gambut Kalimantan yang kayunya bernilai tinggi
GAHARU|Kayu berdamar harum yang terbentuk karena infeksi jamur
JATI|Kayu bernilai tinggi yang banyak ditanam di Jawa
EBONI|Kayu hitam khas Sulawesi
ROTAN|Tumbuhan memanjat bahan mebel dari hutan Kalimantan
SAGU|Tumbuhan penghasil tepung pokok di Papua dan Maluku
PADI|Tanaman pangan utama Indonesia bernama ilmiah Oryza sativa
JAGUNG|Tanaman pangan bernama ilmiah Zea mays
SINGKONG|Tanaman umbi bernama ilmiah Manihot esculenta
KUNYIT|Rimpang kuning bernama ilmiah Curcuma domestica
JAHE|Rimpang penghangat bernama ilmiah Zingiber officinale
KENCUR|Rimpang bahan beras yang dijadikan minuman bersama beras
KAPAS|Tumbuhan penghasil serat bahan pakaian
RAMI|Tumbuhan yang serat batangnya dijadikan tekstil
PALA|Rempah asli Kepulauan Banda
CENGKEH|Rempah kuncup bunga asli Maluku
DURIAN|Buah berduri bernama ilmiah Durio zibethinus
SALAK|Buah bersisik bernama ilmiah Salacca zalacca
MANGGA|Buah bernama ilmiah Mangifera indica
KECAPI|Buah bernama ilmiah Sandoricum koetjape
ANGGREK|Tumbuhan hias yang jenis hitamnya khas Kalimantan Timur
MELATI|Bunga putih harum yang menjadi puspa bangsa
EDELWEIS|Bunga abadi yang tumbuh di gunung
LEUSER|Taman nasional di Aceh dan Sumatra Utara
KERINCI|Taman nasional terluas di Sumatra bernama ... Seblat
BUNAKEN|Taman laut terkenal di Sulawesi Utara
LORENTZ|Taman nasional terluas di Papua
SEBANGAU|Taman nasional rawa gambut di Kalimantan Tengah
PUTING|Taman nasional Tanjung ... di Kotawaringin, pusat pelestarian orangutan
WAKATOBI|Taman nasional laut di Sulawesi Tenggara
KAYAN|Taman nasional ... Mentarang di Kalimantan Utara
BOGOR|Kota tempat kebun raya tertua di Indonesia
CIBODAS|Kebun raya di kaki Gunung Gede
BEDUGUL|Kebun raya yang berada di Bali
WAYKAMBAS|Taman nasional di Lampung, pusat pelatihan gajah
FLORA|Seluruh tumbuhan di suatu wilayah
FAUNA|Seluruh hewan di suatu wilayah
HABITAT|Tempat hidup alami makhluk hidup
RELUNG|Peran dan cara hidup suatu spesies di lingkungannya disebut ... ekologi
BIOMA|Ekosistem darat luas dengan iklim dan vegetasi khas
TUNDRA|Bioma dingin yang ditumbuhi lumut di dekat kutub
TAIGA|Bioma hutan konifer
GURUN|Bioma kering dengan curah hujan sangat rendah
STEPA|Padang rumput luas tanpa pohon
LAMUN|Tumbuhan berbunga yang hidup di dasar laut dangkal
KARANG|Ekosistem laut dangkal yang dibangun hewan Cnidaria disebut terumbu ...
ESTUARI|Ekosistem muara tempat bertemunya air tawar dan air laut
RAWA|Lahan yang tergenang air secara alami
SUNGAI|Ekosistem air tawar yang mengalir
DANAU|Ekosistem air tawar yang tergenang luas
AKUATIK|Sebutan ekosistem perairan
TERESTRIAL|Sebutan ekosistem daratan
ABISAL|Zona laut paling dalam yang gelap
LITORAL|Zona pantai yang dipengaruhi pasang surut
NERITIK|Zona laut dangkal yang masih ditembus cahaya
GENUS|Tingkat takson di atas spesies
FAMILI|Tingkat takson di atas genus
ORDO|Tingkat takson di atas famili
KELAS|Tingkat takson di antara filum dan ordo
FILUM|Tingkat takson hewan di bawah kingdom
DIVISI|Tingkat takson tumbuhan yang setara dengan filum
KINGDOM|Tingkat takson yang membawahi filum
DOMAIN|Tingkat takson tertinggi menurut Woese
WOESE|Ilmuwan pencetus sistem tiga domain
WHITTAKER|Ilmuwan pencetus sistem lima kingdom
LINNAEUS|Ilmuwan Swedia yang disebut Bapak Taksonomi
ARISTOTELES|Filsuf Yunani perintis pengelompokan hewan dan tumbuhan
HAECKEL|Ilmuwan yang mengusulkan kingdom Protista
LATIN|Bahasa yang digunakan dalam nama ilmiah
MIRING|Cara mencetak nama ilmiah agar berbeda dari tulisan lain
KAPITAL|Jenis huruf pertama pada nama genus
TAKSON|Setiap tingkatan dalam klasifikasi
KLASIFIKASI|Pengelompokan makhluk hidup berdasarkan persamaan ciri
DETERMINASI|Kunci berisi pasangan pernyataan untuk mengenali makhluk hidup disebut kunci ...
KLADOGRAM|Diagram bercabang yang menunjukkan kekerabatan
FENETIK|Klasifikasi berdasarkan persamaan ciri yang tampak
FILOGENETIK|Klasifikasi berdasarkan sejarah evolusi
VARIETAS|Tingkat takson di bawah spesies untuk tumbuhan
KULTIVAR|Varietas tanaman hasil budidaya
POLUSI|Pencemaran yang mengancam kehidupan
OVERFISHING|Penangkapan ikan secara berlebihan
MONOKULTUR|Penanaman satu jenis tanaman saja di lahan luas
REBOISASI|Penanaman kembali hutan yang gundul
PENANGKARAN|Pembiakan satwa dalam pemeliharaan manusia
PERSILANGAN|Cara menambah variasi tanaman melalui perkawinan antarvarietas
KRIOGENIK|Penyimpanan benih atau sperma pada suhu sangat rendah
IUCN|Lembaga penyusun Daftar Merah spesies terancam
CITES|Perjanjian internasional tentang perdagangan satwa dan tumbuhan liar
RAMSAR|Konvensi internasional tentang lahan basah
WWF|Organisasi pelestarian alam berlambang panda
MEGADIVERSE|Sebutan negara dengan keanekaragaman hayati sangat tinggi
HOTSPOT|Wilayah kaya spesies khas yang sangat terancam
BIOPIRASI|Pencurian sumber daya hayati suatu negara
PANGAN|Manfaat padi, sagu, dan jagung bagi manusia
SANDANG|Manfaat kapas dan ulat sutra bagi manusia
PAPAN|Manfaat kayu jati dan meranti untuk rumah
OBAT|Manfaat kunyit dan kina bagi kesehatan
KINA|Pohon yang kulitnya menjadi obat malaria
ESTETIKA|Nilai keindahan dari keanekaragaman hayati
EKOWISATA|Kegiatan wisata yang mendukung pelestarian alam
MASKOT|Peran komodo atau badak sebagai lambang daerah
SUNDA|Paparan benua yang pernah menyatukan Sumatra, Jawa, dan Kalimantan
SAHUL|Paparan benua yang pernah menyatukan Papua dan Australia
MALESIANA|Wilayah persebaran flora yang mencakup Indonesia
EPIFIT|Sebutan tumbuhan yang menempel pada pohon lain tanpa merugikan
LIANA|Tumbuhan berkayu yang memanjat pohon di hutan hujan
KANOPI|Tudung hutan yang dibentuk tajuk pohon
BAKAU|Pohon pantai dengan akar tunjang
NIPAH|Palem yang tumbuh di hutan bakau
ENCENG|Gulma air yang menutupi danau disebut ... gondok
MUJAIR|Ikan air tawar pendatang dari Afrika yang menyebar di Indonesia
KEONG|Siput pendatang hama padi disebut ... mas
SAPUSAPU|Ikan pendatang bersisik keras yang memakan lumut di sungai
MARSUPIAL|Sebutan hewan berkantong seperti di Papua
PRIMATA|Kelompok monyet, kera, dan manusia
HERBARIUM|Kumpulan tumbuhan yang dikeringkan dan diawetkan
INSEKTARIUM|Tempat koleksi serangga
AKUARIUM|Tempat pemeliharaan ikan hias
SPESIMEN|Contoh makhluk hidup yang diawetkan untuk penelitian
ENDEMISITAS|Tingkat kekhasan spesies di suatu wilayah
KEMERATAAN|Perbandingan jumlah individu setiap spesies di suatu komunitas
KEKAYAAN|Banyaknya jenis spesies di suatu wilayah disebut ... spesies
KUADRAT|Metode pencuplikan tumbuhan memakai petak
TRANSEK|Metode pengamatan spesies di sepanjang garis
PINANG|Palem berbiji untuk menyirih yang sekerabat dengan kelapa
AREN|Palem penghasil gula merah dan kolang-kaling` },

  { id: 'sel', nama: 'Struktur sel & fungsi organel', ikon: '🔬', soal: `
NUKLEUS|Organel yang mengendalikan seluruh kegiatan sel dan menyimpan DNA
NUKLEOLUS|Anak inti, tempat pembentukan RNA ribosom
RIBOSOM|Organel tanpa membran tempat sintesis protein
MITOKONDRIA|Organel tempat respirasi aerob yang menghasilkan ATP
KRISTA|Lipatan membran dalam mitokondria
KLOROPLAS|Organel tempat fotosintesis
TILAKOID|Kantong pipih di dalam kloroplas yang mengandung klorofil
GRANUM|Tumpukan tilakoid
STROMA|Cairan di dalam kloroplas
VAKUOLA|Organel penyimpan air dan zat sisa yang besar pada sel tumbuhan
TONOPLAS|Membran yang menyelubungi vakuola
LISOSOM|Organel berisi enzim pencerna intrasel
AUTOFAGI|Pencernaan organel sel sendiri yang sudah rusak oleh lisosom
PEROKSISOM|Organel yang mengandung enzim katalase untuk menguraikan H₂O₂
GLIOKSISOM|Organel pada biji berminyak yang mengubah lemak menjadi gula
GOLGI|Badan yang mengemas dan mengirim hasil sekresi sel
VESIKEL|Kantong kecil pengangkut zat di dalam sel
SENTRIOL|Organel pembentuk benang spindel pada sel hewan
SITOPLASMA|Bagian sel di antara membran plasma dan inti
SITOSOL|Cairan kental tempat organel tersuspensi
AKTIN|Protein penyusun mikrofilamen
TUBULIN|Protein penyusun mikrotubulus
SILIA|Rambut getar pendek dan banyak di permukaan sel
FLAGELA|Alat gerak sel berbentuk cambuk panjang
DINDING|Lapisan kaku di luar membran sel tumbuhan disebut ... sel
SELULOSA|Polisakarida penyusun utama pelindung kaku sel tumbuhan
FOSFOLIPID|Molekul yang membentuk dua lapisan pada membran sel
KOLESTEROL|Lipid yang menjaga kestabilan membran sel hewan
INTEGRAL|Protein yang tertanam menembus membran disebut protein ...
DIFUSI|Perpindahan zat dari konsentrasi tinggi ke konsentrasi rendah
OSMOSIS|Perpindahan air melalui membran semipermeabel
ENDOSITOSIS|Pemasukan zat ke dalam sel dengan pelekukan membran
EKSOSITOSIS|Pengeluaran zat dari sel melalui vesikel
FAGOSITOSIS|Proses sel menelan partikel padat
PINOSITOSIS|Proses sel menelan tetes cairan
PLASMOLISIS|Lepasnya membran sel tumbuhan dari dindingnya karena kehilangan air
KRENASI|Mengerutnya sel hewan di larutan hipertonik
LISIS|Pecahnya sel hewan karena terlalu banyak air masuk
PROKARIOTIK|Tipe sel yang tidak memiliki membran inti
EUKARIOTIK|Tipe sel yang memiliki membran inti
PLASMODESMA|Saluran penghubung antarsel tumbuhan
KROMATIN|Benang halus berisi DNA dan protein di dalam inti
LEUKOPLAS|Plastida yang tidak berwarna
KROMOPLAS|Plastida berwarna kuning, jingga, atau merah
HOOKE|Ilmuwan yang pertama memberi nama sel setelah mengamati gabus
SCHLEIDEN|Ahli botani yang menyatakan tumbuhan tersusun atas sel
SCHWANN|Ahli zoologi yang menyatakan hewan tersusun atas sel
VIRCHOW|Ilmuwan yang menyatakan semua sel berasal dari sel sebelumnya
LEEUWENHOEK|Ilmuwan Belanda yang pertama melihat mikroorganisme hidup
BROWN|Robert ..., penemu inti sel
PURKINJE|Ilmuwan yang memperkenalkan istilah protoplasma
DUJARDIN|Ilmuwan yang menyatakan isi sel berupa cairan hidup
SINGER|Pencetus model mosaik fluida bersama Nicolson
NICOLSON|Pencetus model mosaik fluida bersama Singer
PALADE|Penemu ribosom
DUVE|Christian de ..., penemu lisosom
GABUS|Bahan yang diamati Robert Hooke
CELLULA|Kata Latin asal istilah sel yang berarti kamar kecil
PROTOPLASMA|Seluruh isi hidup sel
MOSAIK|Model membran plasma disebut ... fluida
HIDROFILIK|Sifat kepala fosfolipid yang suka air
HIDROFOBIK|Sifat ekor fosfolipid yang takut air
PERIFER|Protein yang menempel di permukaan membran
GLIKOKALIKS|Lapisan karbohidrat di permukaan luar sel hewan
RESEPTOR|Protein membran yang menerima sinyal dari luar
KANAL|Protein membran yang menjadi saluran ion
AKUAPORIN|Protein saluran khusus air
POMPA|Protein pengangkut natrium dan kalium disebut ... ion
AKTIF|Transpor yang memerlukan ATP
PASIF|Transpor yang tidak memerlukan energi
FASILITASI|Difusi yang dibantu protein disebut difusi ter...
NATRIUM|Ion yang dikeluarkan sel oleh pompa ion
KALIUM|Ion yang dimasukkan ke sel oleh pompa ion
HIPERTONIK|Larutan yang lebih pekat daripada isi sel
HIPOTONIK|Larutan yang lebih encer daripada isi sel
ISOTONIK|Larutan yang kepekatannya sama dengan isi sel
TURGOR|Tekanan isi sel tumbuhan pada dindingnya
TURGID|Keadaan sel tumbuhan yang kencang karena penuh air
HEMOLISIS|Pecahnya sel darah merah di larutan encer
GRADIEN|Perbedaan konsentrasi antara dua tempat
SELEKTIF|Sifat membran yang hanya dilewati zat tertentu disebut permeabel ...
FAGOSOM|Vakuola yang terbentuk setelah sel menelan partikel
DESMOSOM|Sambungan kuat antarsel hewan
KONEKSON|Protein pembentuk sambungan celah pada sel hewan
LAMELA|Lapisan perekat antarsel tumbuhan disebut ... tengah
PEKTIN|Zat perekat pada lamela tengah
LIGNIN|Zat kayu yang memperkuat dinding sekunder
SUBERIN|Zat gabus pada dinding sel tumbuhan
KITIN|Penyusun dinding sel jamur
MUREIN|Nama lain peptidoglikan
PRIMER|Dinding sel tumbuhan yang terbentuk paling awal
SEKUNDER|Dinding sel tumbuhan yang terbentuk setelah sel berhenti tumbuh
NOKTAH|Bagian dinding sel yang tidak menebal
KARIOPLASMA|Cairan di dalam inti sel
KARIOLIMFA|Nama lain getah inti
KARIOTEKA|Nama lain membran inti
PORI|Lubang pada membran inti untuk keluar masuknya RNA
HISTON|Protein yang membentuk kromatin bersama DNA
KROMOSOM|Bentuk padat kromatin saat sel membelah
DNA|Zat pembawa informasi genetik di dalam inti
RETIKULUM|Jaringan membran di sitoplasma disebut ... endoplasma
KASAR|Retikulum endoplasma yang ditempeli ribosom disebut RE ...
HALUS|Retikulum endoplasma tempat sintesis lemak disebut RE ...
LIPID|Zat yang disintesis oleh RE halus
SISTERNA|Kantong pipih penyusun badan Golgi
DIKTIOSOM|Nama badan Golgi pada sel tumbuhan
SEKRESI|Fungsi utama badan Golgi, yaitu pengeluaran zat berguna
GLIKOSILASI|Penambahan gula pada protein di badan Golgi
MATRIKS|Cairan di bagian dalam mitokondria
ATP|Molekul energi yang dihasilkan mitokondria
RESPIRASI|Proses penghasil energi di dalam mitokondria
SIMBIOSIS|Teori asal mitokondria dari bakteri yang hidup di dalam sel disebut teori endo...
KLOROFIL|Pigmen hijau di dalam tilakoid
KAROTEN|Pigmen jingga di dalam kromoplas
XANTOFIL|Pigmen kuning di dalam plastida
PLASTIDA|Kelompok organel tumbuhan yang meliputi kloroplas dan leukoplas
AMILOPLAS|Plastida penyimpan pati
ELAIOPLAS|Plastida penyimpan minyak
PROTEOPLAS|Plastida penyimpan protein
ETIOPLAS|Plastida pada tumbuhan yang ditempatkan di tempat gelap
PROPLASTID|Bentuk muda semua plastida
ANTOSIANIN|Pigmen ungu atau merah di dalam vakuola
KONTRAKTIL|Vakuola pemompa air pada protista disebut vakuola ...
HIDROLASE|Kelompok enzim pencerna di dalam lisosom
AUTOLISIS|Penghancuran sel oleh lisosomnya sendiri
ASAM|Suasana pH di dalam lisosom
KATALASE|Enzim di peroksisom yang mengurai hidrogen peroksida
PEROKSIDA|Hidrogen ... adalah zat beracun yang diurai di badan mikro
MIKROBODI|Nama lain kelompok peroksisom dan glioksisom
SENTROSOM|Daerah dekat inti tempat sepasang sentriol berada
SPINDEL|Benang penarik kromosom saat pembelahan
MIKROFIBRIL|Berkas halus selulosa di dinding sel
KERATIN|Protein filamen antara pada sel kulit
MIOSIN|Protein motor yang bekerja dengan aktin
DINEIN|Protein motor pada silia dan flagela
KINESIN|Protein motor yang berjalan di sepanjang mikrotubulus
VILI|Tonjolan halus permukaan sel usus disebut mikro...
SITOKINESIS|Pembagian sitoplasma saat sel membelah
INTERFASE|Fase persiapan sebelum sel membelah
MITOSIS|Pembelahan yang menghasilkan dua sel identik
APOPTOSIS|Kematian sel yang terprogram
NEKROSIS|Kematian sel karena cedera
JARINGAN|Kumpulan sel sejenis dengan fungsi sama
UNISELULER|Sebutan makhluk hidup bersel satu
AMOEBA|Organisme satu sel yang bentuknya berubah-ubah
BAKTERI|Contoh organisme prokariotik
ERITROSIT|Sel manusia dewasa yang tidak memiliki inti
NEURON|Sel terpanjang di dalam tubuh manusia
OVUM|Sel terbesar di dalam tubuh manusia
SPERMA|Sel manusia yang memiliki flagela
OKULER|Lensa mikroskop yang dekat dengan mata
OBJEKTIF|Lensa mikroskop yang dekat dengan preparat
KONDENSOR|Bagian mikroskop yang memusatkan cahaya
DIAFRAGMA|Pengatur banyaknya cahaya pada mikroskop
CERMIN|Bagian mikroskop yang memantulkan cahaya
REVOLVER|Pemutar lensa objektif
MEJA|Tempat meletakkan preparat pada mikroskop
PREPARAT|Sediaan yang diamati dengan mikroskop
MAKROMETER|Pemutar kasar untuk menggerakkan tabung mikroskop
MIKROMETER|Pemutar halus pada mikroskop
ELEKTRON|Mikroskop dengan perbesaran sangat tinggi disebut mikroskop ...
EOSIN|Pewarna merah untuk sitoplasma
METILEN|Pewarna inti sel pipi disebut ... biru
SAFRANIN|Pewarna merah untuk preparat tumbuhan
BAWANG|Bahan tumbuhan berlapis yang epidermisnya sering diamati
RHOEO|Tanaman berdaun ungu untuk percobaan plasmolisis
AIR|Senyawa terbanyak di dalam sel
KARBON|Unsur kerangka semua senyawa organik sel
PROTEIN|Senyawa penyusun membran bersama lipid
KARBOHIDRAT|Senyawa sumber energi utama sel
GLIKOGEN|Cadangan gula pada sel hewan
AMILUM|Cadangan gula pada sel tumbuhan
ENZIM|Protein pemercepat reaksi di dalam sel
RNA|Asam nukleat penyusun ribosom bersama protein
POLISOM|Rangkaian ribosom pada satu mRNA
SUBUNIT|Ribosom tersusun atas dua ... besar dan kecil
SVEDBERG|Satuan ukuran ribosom yang disingkat S
RAFID|Kristal kalsium oksalat berbentuk jarum
SEL|Satuan struktural dan fungsional terkecil makhluk hidup
ORGANEL|Bagian-bagian kecil di dalam sitoplasma dengan fungsi khusus
MEMBRAN|Selaput tipis yang membatasi isi sel dengan lingkungan
PLASMA|Nama lain membran sel adalah membran ...
FLUORESENS|Mikroskop yang memakai zat berpendar disebut mikroskop ...
PINSET|Alat penjepit untuk mengambil irisan tipis jaringan
SILET|Alat tajam untuk mengiris bahan preparat
PIPET|Alat untuk meneteskan cairan pada preparat
GELASBENDA|Kaca tempat meletakkan irisan jaringan (tulis tanpa spasi)
KACAPENUTUP|Kaca tipis di atas irisan jaringan (tulis tanpa spasi)
HOMOGENAT|Cairan hasil penghancuran sel sebelum disentrifugasi
SENTRIFUGE|Alat pemutar untuk memisahkan organel
FRAKSINASI|Teknik pemisahan organel berdasarkan massanya disebut ... sel
KULTUR|Penumbuhan sel di luar tubuh disebut ... jaringan
TOTIPOTENSI|Kemampuan satu sel tumbuhan menjadi tanaman lengkap
PUNCA|Sel yang dapat berkembang menjadi berbagai jenis sel disebut sel ...
ZIGOT|Sel pertama makhluk hidup hasil pembuahan
KOLONI|Kumpulan organisme bersel satu yang hidup bersama
VIRUS|Partikel penyebab penyakit yang bukan berupa sel
ENDOSOM|Vesikel yang terbentuk setelah sel memasukkan zat dari luar
PROTEASOM|Kompleks protein penghancur protein rusak di sitoplasma
GLUKOSA|Gula sederhana bahan bakar utama sel` },

  { id: 'animalia', nama: 'Kingdom Animalia', ikon: '🦋', soal: `
PORIFERA|Filum hewan berpori, contohnya spons
SPIKULA|Rangka kecil penyusun tubuh spons
KOANOSIT|Sel leher berflagela pada spons
OSKULUM|Lubang besar tempat keluarnya air pada spons
CNIDARIA|Filum ubur-ubur, hydra, dan anemon laut
NEMATOSIS|Kapsul penyengat pada tentakel ubur-ubur
POLIP|Bentuk tubuh Cnidaria yang menempel di dasar
MEDUSA|Bentuk tubuh Cnidaria yang berenang bebas seperti payung
HYDRA|Cnidaria air tawar yang bertunas
PLANARIA|Cacing pipih air tawar yang mampu beregenerasi
CESTODA|Kelas cacing pita
TREMATODA|Kelas cacing isap
SKOLEKS|Kepala cacing pita yang memiliki alat pengait
PROGLOTID|Ruas tubuh cacing pita
NEMATODA|Filum cacing gilik yang tubuhnya tidak beruas
ASCARIS|Genus cacing gelang di usus manusia
ANNELIDA|Filum cacing yang tubuhnya beruas-ruas seperti gelang
LINTAH|Annelida pengisap darah yang menghasilkan hirudin
KLITELUM|Penebalan pada tubuh cacing tanah untuk membentuk kokon
MOLLUSCA|Filum hewan bertubuh lunak
GASTROPODA|Kelas hewan yang berjalan dengan perut, contohnya siput
CEPHALOPODA|Kelas cumi-cumi dan gurita
BIVALVIA|Kelas kerang yang bercangkang dua
RADULA|Lidah parut pada siput
MANTEL|Lapisan tubuh Mollusca yang menghasilkan cangkang
ARTHROPODA|Filum hewan berkaki beruas, jumlah spesiesnya paling banyak
KITIN|Zat penyusun rangka luar serangga dan udang
EKDISIS|Proses pergantian kulit pada Arthropoda
INSECTA|Kelas hewan berkaki enam
ARACHNIDA|Kelas laba-laba dan kalajengking
CRUSTACEA|Kelompok udang dan kepiting
PUPA|Tahap kepompong pada metamorfosis sempurna
AMBULAKRAL|Sistem pembuluh air pada bintang laut disebut sistem ...
TERIPANG|Echinodermata bertubuh lunak yang disebut mentimun laut
CHORDATA|Filum hewan yang memiliki notokord
PISCES|Hewan air bersisik yang bernapas dengan insang
AMPHIBIA|Kelas katak dan salamander
REPTILIA|Kelas buaya, kura-kura, dan ular
AVES|Kelas hewan yang tubuhnya ditutupi bulu
MAMMALIA|Kelas hewan yang memiliki kelenjar susu
SELOM|Rongga tubuh sejati pada hewan triploblastik
VERTEBRATA|Kelompok hewan bertulang belakang
SPONGIN|Serat protein lentur pada spons mandi
OSTIUM|Pori kecil tempat masuknya air pada spons
SPONGOSOL|Rongga tubuh spons
AMEBOSIT|Sel pengedar makanan pada spons
MESOHIL|Lapisan seperti gelatin pada spons
GEMULA|Tunas internal spons air tawar yang tahan kekeringan
ASKONOID|Tipe saluran air spons yang paling sederhana
SIKONOID|Tipe saluran air spons yang bercabang ke kantong berflagela
LEUKONOID|Tipe saluran air spons yang paling rumit
CALCAREA|Kelas spons berangka kapur
EUSPONGIA|Genus spons yang dipakai untuk mandi
HERMAFRODIT|Sebutan hewan yang memiliki dua jenis kelamin
KNIDOSIT|Sel penyengat pada ubur-ubur
TENTAKEL|Lengan penangkap mangsa di sekitar mulut anemon
MESOGLEA|Lapisan agar di antara ektoderma dan endoderma ubur-ubur
HYDROZOA|Kelas Cnidaria yang mencakup Obelia
SCYPHOZOA|Kelas ubur-ubur sejati
ANTHOZOA|Kelas anemon laut dan karang
CUBOZOA|Kelas ubur-ubur kotak
AURELIA|Genus ubur-ubur bulan
OBELIA|Cnidaria berkoloni yang mengalami pergiliran polip dan medusa
PHYSALIA|Cnidaria berkoloni yang disebut kapal perang Portugis
ACROPORA|Genus karang bercabang seperti tanduk
PLANULA|Larva bersilia pada ubur-ubur
EFIRA|Medusa muda ubur-ubur
RADIAL|Simetri tubuh ubur-ubur dan bintang laut
BILATERAL|Simetri tubuh kiri kanan yang sama
EKTODERMA|Lapisan tubuh terluar pada embrio hewan
MESODERMA|Lapisan tubuh tengah pada embrio hewan
ENDODERMA|Lapisan tubuh terdalam pada embrio hewan
ASELOMATA|Hewan tanpa rongga tubuh, contohnya cacing pipih
SELOMATA|Hewan yang memiliki rongga tubuh sejati
TURBELLARIA|Kelas cacing pipih yang hidup bebas
FASCIOLA|Genus cacing hati
TAENIA|Genus cacing pita
SAGINATA|Taenia yang ditularkan lewat daging sapi
SOLIUM|Taenia yang ditularkan lewat daging babi
SCHISTOSOMA|Cacing isap yang hidup di pembuluh darah manusia
CLONORCHIS|Cacing hati yang ditularkan lewat ikan mentah
MIRASIDIUM|Larva cacing hati yang menetas dari telur
SPOROKISTA|Larva cacing hati setelah masuk ke tubuh siput
REDIA|Larva cacing hati yang berkembang dari sporokista
SERKARIA|Larva cacing hati yang berekor
SISTISERKUS|Larva cacing pita berbentuk gelembung di otot
LIMNAEA|Siput inang perantara cacing hati
SAPI|Inang perantara Taenia saginata
BABI|Inang perantara Taenia solium
OKSIUR|Cacing kremi penyebab gatal di anus
FILARIA|Cacing penyebab penyakit kaki gajah
TAMBANG|Cacing pengisap darah di usus bernama ilmiah Ancylostoma
TRICHINELLA|Cacing yang larvanya hidup di otot babi
KAKI|Filariasis disebut juga penyakit ... gajah
POLYCHAETA|Kelas cacing berambut banyak
OLIGOCHAETA|Kelas cacing tanah
HIRUDINEA|Kelas lintah dan pacet
LUMBRICUS|Genus cacing tanah
PALOLO|Cacing laut yang dimakan masyarakat Maluku
NEREIS|Genus cacing laut berambut di pantai
PACET|Annelida pengisap darah di hutan lembap
HIRUDIN|Zat antipembeku darah pada lintah
SETA|Rambut kaku pada cacing tanah
METAMER|Tubuh yang beruas-ruas serupa
NEFRIDIUM|Alat ekskresi cacing tanah
CUMI|Mollusca berlengan sepuluh yang menyemprotkan tinta
GURITA|Mollusca berlengan delapan tanpa cangkang
NAUTILUS|Cephalopoda yang masih memiliki cangkang luar
SOTONG|Mollusca bertubuh pipih yang memiliki cangkang dalam
KERANG|Mollusca bercangkang dua yang dimakan
TIRAM|Kerang penghasil mutiara
MUTIARA|Benda berharga yang terbentuk di dalam mantel kerang
NAKRE|Lapisan cangkang mengilap pada kerang
SIPUT|Mollusca bercangkang spiral
BEKICOT|Siput darat bernama ilmiah Achatina fulica
TINTA|Cairan hitam pertahanan cumi-cumi
VISERAL|Massa ... adalah bagian tubuh Mollusca yang berisi organ dalam
SIFON|Corong penyemprot air pada cumi-cumi
KITON|Mollusca dengan delapan keping cangkang
TORSI|Pemutaran tubuh pada perkembangan siput
SEFALO|Gabungan kepala dan dada pada udang disebut ...toraks
TORAKS|Bagian dada serangga tempat kaki menempel
ABDOMEN|Bagian perut serangga
ANTENA|Alat peraba di kepala serangga
FASET|Mata majemuk serangga disebut mata ...
OSELUS|Mata tunggal serangga
SPIRAKEL|Lubang napas pada sisi tubuh belalang
TRAKEA|Saluran napas yang bercabang di tubuh serangga
MALPIGHI|Pembuluh ekskresi serangga disebut pembuluh ...
MYRIAPODA|Kelompok kaki seribu dan lipan
CHILOPODA|Kelas lipan
DIPLOPODA|Kelas kaki seribu
LIPAN|Hewan berkaki banyak yang menggigit dengan racun
TUNGAU|Arachnida kecil penyebab kudis
CAPLAK|Arachnida pengisap darah pada sapi dan anjing
LABALABA|Hewan berkaki delapan pembuat jaring
UDANG|Crustacea yang banyak dibudidayakan di tambak
KEPITING|Crustacea bercapit yang berjalan menyamping
LOBSTER|Udang laut berukuran besar
DAPHNIA|Crustacea kecil yang disebut kutu air
TERITIP|Crustacea yang menempel di badan kapal
LARVA|Tahap ulat pada metamorfosis kupu-kupu
IMAGO|Tahap dewasa pada serangga
NIMFA|Tahap muda pada belalang
ULAT|Bentuk muda kupu-kupu
COLEOPTERA|Ordo kumbang
DIPTERA|Ordo lalat dan nyamuk
LEPIDOPTERA|Ordo kupu-kupu dan ngengat
HYMENOPTERA|Ordo lebah dan semut
ORTHOPTERA|Ordo belalang dan jangkrik
ODONATA|Ordo capung
HEMIPTERA|Ordo walang sangit dan kepik
ISOPTERA|Ordo rayap
NYAMUK|Serangga bersayap dua penular demam berdarah
LEBAH|Serangga penghasil madu
SUTRA|Serat yang dihasilkan ulat Bombyx mori
BINTANG|Echinodermata berlengan lima disebut ... laut
ASTEROIDEA|Kelas bintang laut
ECHINOIDEA|Kelas landak laut
OPHIUROIDEA|Kelas bintang ular
CRINOIDEA|Kelas lili laut
MADREPORIT|Lubang masuknya air pada bintang laut
AMPULA|Gelembung otot di atas kaki tabung bintang laut
BULUBABI|Echinodermata bulat berduri panjang
NOTOKORD|Sumbu penyokong tubuh pada Chordata
AMPHIOXUS|Hewan Cephalochordata mirip ikan kecil
AGNATHA|Kelompok ikan tanpa rahang
HIU|Ikan bertulang rawan yang menjadi pemangsa di laut
PARI|Ikan bertulang rawan yang bertubuh pipih
OPERKULUM|Tutup insang pada ikan
SISIK|Penutup tubuh ikan
SIRIP|Alat gerak ikan
GURAT|Indra tekanan air pada ikan disebut ... sisi
KATAK|Amfibi berkulit licin yang pandai melompat
BERUDU|Larva katak yang bernapas dengan insang
SALAMANDER|Amfibi berekor
ANURA|Ordo katak dan kodok
BUAYA|Reptil berjantung empat ruang
ULAR|Reptil tanpa kaki
CICAK|Reptil dinding yang memutuskan ekornya
AUTOTOMI|Kemampuan cicak memutuskan ekornya
TUATARA|Reptil purba dari Selandia Baru
SQUAMATA|Ordo ular dan kadal
TESTUDINATA|Ordo kura-kura dan penyu
POIKILOTERM|Hewan berdarah dingin
HOMOIOTERM|Hewan berdarah panas
TEMBOLOK|Bagian kerongkongan burung tempat menyimpan makanan
EMPEDAL|Lambung otot penggiling makanan pada burung
SIRING|Alat suara pada burung
PENGUIN|Burung kutub yang pandai berenang
PAUS|Mamalia laut terbesar
LUMBALUMBA|Mamalia laut cerdas yang melakukan ekolokasi
KELELAWAR|Mamalia yang dapat terbang
PLATIPUS|Mamalia bertelur dari Australia
KANGURU|Mamalia berkantong dari Australia
PRIMATA|Ordo monyet dan manusia
RODENTIA|Ordo tikus dan tupai
CARNIVORA|Ordo kucing dan anjing
CETACEA|Ordo paus dan lumba-lumba
CHIROPTERA|Ordo kelelawar` },

  { id: 'plantae', nama: 'Kingdom Plantae', ikon: '🌿', soal: `
BRYOPHYTA|Nama ilmiah divisi tumbuhan lumut
LUMUT|Tumbuhan perintis yang belum memiliki pembuluh angkut
RIZOID|Struktur mirip akar pada lumut
GAMETOFIT|Fase penghasil gamet, dominan pada lumut
SPOROFIT|Fase penghasil spora, dominan pada tumbuhan paku
PROTALIUM|Gametofit berbentuk hati pada tumbuhan paku
PROTONEMA|Hasil perkecambahan spora lumut yang berbentuk benang
METAGENESIS|Pergiliran keturunan antara fase gametofit dan sporofit
ANTERIDIUM|Alat kelamin jantan pada lumut dan paku
ARKEGONIUM|Alat kelamin betina pada lumut dan paku
SORUS|Kumpulan sporangium di bawah daun paku
INDUSIUM|Selaput pelindung sorus
SPOROFIL|Daun paku yang menghasilkan spora
TROPOFIL|Daun paku yang khusus untuk fotosintesis
RIMPANG|Batang di dalam tanah pada paku dan jahe
SPHAGNUM|Genus lumut gambut
SEMANGGI|Paku air yang daunnya berhelai empat
SUPLIR|Paku hias berdaun kecil dan bertangkai hitam mengilap
AZOLLA|Paku air yang bersimbiosis dengan Anabaena
STROBILUS|Alat reproduksi berbentuk kerucut pada tumbuhan berbiji terbuka
PINUS|Tumbuhan berdaun jarum penghasil terpentin
MELINJO|Tumbuhan berbiji terbuka yang bijinya dibuat emping
PAKIS|Tanaman hias mirip palem dari kelompok Cycas disebut ... haji
DIKOTIL|Kelompok tumbuhan berkeping biji dua
MONOKOTIL|Kelompok tumbuhan berkeping biji satu
TUNGGANG|Sistem perakaran tumbuhan berkeping biji dua
SERABUT|Sistem perakaran padi dan jagung
KAMBIUM|Jaringan yang membuat batang bertambah besar
XILEM|Pembuluh pengangkut air dan mineral
FLOEM|Pembuluh pengangkut hasil fotosintesis
STOMATA|Celah pada daun untuk pertukaran gas
KUTIKULA|Lapisan lilin pencegah penguapan pada daun
BUNGA|Alat perkembangbiakan generatif Angiospermae
PUTIK|Alat kelamin betina pada tumbuhan berbiji tertutup
STAMEN|Nama lain benang sari
OVULUM|Bakal biji
ENDOSPERMA|Jaringan cadangan makanan di dalam biji
PENYERBUKAN|Menempelnya serbuk sari pada kepala putik
POACEAE|Suku rumput-rumputan, contohnya padi
FABACEAE|Suku polong-polongan, contohnya kedelai
MARCHANTIA|Genus lumut hati
HEPATICAE|Kelas lumut hati
MUSCI|Kelas lumut daun
POLYTRICHUM|Genus lumut daun yang tegak seperti pohon kecil
ANTHOCEROS|Genus lumut tanduk
GEMMA|Kuncup di dalam mangkuk lumut hati untuk reproduksi aseksual
TALUS|Tubuh lumut hati yang berbentuk lembaran
PERINTIS|Peran lumut yang pertama tumbuh di batu gundul
KALIPTRA|Tudung kapsul spora lumut
SETA|Tangkai kapsul pada sporofit lumut
KAPSUL|Kotak spora pada lumut
SPORANGIUM|Kotak penghasil spora pada tumbuhan paku
ANULUS|Cincin sel yang membuka kotak spora paku
AIR|Zat yang diperlukan sel kelamin jantan lumut untuk berenang
PSILOTUM|Genus paku purba tanpa daun
LYCOPODIUM|Genus paku kawat
SELAGINELLA|Genus paku rane yang sporanya berbeda ukuran
EQUISETUM|Genus paku ekor kuda
ADIANTUM|Nama genus suplir
MARSILEA|Nama genus semanggi
ASPLENIUM|Genus paku sarang burung
PLATYCERIUM|Genus paku tanduk rusa
CYATHEA|Genus paku tiang yang mirip pohon
HOMOSPORA|Paku yang menghasilkan spora berukuran sama
HETEROSPORA|Paku yang menghasilkan mikrospora dan makrospora
PERALIHAN|Paku ekor kuda termasuk paku ...
MIKROFIL|Daun paku kecil seperti sisik
MAKROFIL|Daun paku besar yang bertulang daun
GULUNG|Ciri daun muda paku adalah meng...
MIKROSPORA|Spora kecil yang tumbuh menjadi gametofit jantan
MEGASPORA|Spora besar yang tumbuh menjadi gametofit betina
GINKGO|Tumbuhan berdaun kipas asal Cina yang disebut fosil hidup
GNETUM|Nama genus melinjo
AGATHIS|Genus damar
DAMAR|Pohon berbiji terbuka penghasil getah untuk pernis
CEMARA|Tumbuhan berdaun jarum yang sering menjadi pohon hias
CYCAS|Genus pakis haji
KONIFER|Kelompok pohon berkerucut
TERPENTIN|Minyak yang disadap dari pohon pinus
TERBUKA|Gymnospermae berarti tumbuhan berbiji ...
TERTUTUP|Angiospermae berarti tumbuhan berbiji ...
GANDA|Pembuahan pada Angiospermae disebut pembuahan ...
TUNGGAL|Pembuahan pada Gymnospermae disebut pembuahan ...
ANGIN|Perantara penyerbukan pinus dan rumput
MAHKOTA|Bagian bunga berwarna menarik
KELOPAK|Bagian bunga pelindung kuncup
TANGKAI|Bagian yang menyangga bunga
RESEPTAKEL|Dasar bunga
ANTERA|Kepala sari
FILAMEN|Tangkai sari
STIGMA|Kepala putik
STILUS|Tangkai putik
OVARIUM|Bakal buah
POLEN|Serbuk sari
MIKROPIL|Lubang masuk buluh serbuk pada bakal biji
BULUH|Saluran yang tumbuh dari serbuk sari disebut ... serbuk
ZIGOT|Hasil peleburan sel telur dan inti generatif
KOTILEDON|Keping biji atau daun lembaga
PLUMULA|Calon batang dan daun pada biji
RADIKULA|Calon akar pada biji
TESTA|Kulit biji
PERIKARP|Dinding buah
MESOKARP|Daging buah
EKSOKARP|Kulit luar buah
ENDOKARP|Lapisan buah terdalam, keras pada kelapa
DORMANSI|Masa istirahat biji
EPIGEAL|Perkecambahan dengan keping biji terangkat ke atas tanah
HIPOGEAL|Perkecambahan dengan keping biji tetap di dalam tanah
KECAMBAH|Tumbuhan muda yang baru keluar dari biji
AKAR|Organ penyerap air dan mineral
BATANG|Organ penegak tubuh tumbuhan
DAUN|Organ utama fotosintesis
RAMBUT|Tonjolan epidermis akar yang memperluas penyerapan disebut ... akar
KASPARI|Pita pada endodermis akar disebut pita ...
ENDODERMIS|Lapisan terdalam korteks akar
PERISIKEL|Lapisan tempat munculnya akar cabang
KORTEKS|Bagian di antara epidermis dan silinder pusat
EMPULUR|Bagian tengah batang
EPIDERMIS|Jaringan pelindung terluar tumbuhan
PARENKIM|Jaringan dasar tumbuhan
PALISADE|Jaringan tiang di dalam daun
SPONS|Jaringan bunga karang pada daun disebut jaringan ...
MESOFIL|Jaringan di antara epidermis atas dan bawah daun
KOLENKIM|Jaringan penyokong hidup pada batang muda
SKLERENKIM|Jaringan penyokong mati yang berdinding tebal
SKLEREID|Sel batu pada tempurung kelapa
SERAT|Sel sklerenkim yang panjang pada batang rami
MERISTEM|Jaringan yang aktif membelah
APIKAL|Meristem di ujung akar dan batang
LATERAL|Meristem samping yang mempertebal batang
INTERKALAR|Meristem di pangkal ruas batang rumput
TRAKEID|Sel pengangkut air berujung runcing
TRAKEA|Sel pengangkut air berbentuk pipa pada Angiospermae
TAPIS|Sel berlubang pada floem disebut sel ...
PENGIRING|Sel pendamping sel tapis disebut sel ...
VASKULER|Sebutan berkas pengangkut
KOLATERAL|Berkas pengangkut dengan xilem dan floem berdampingan
STELE|Silinder pusat pada akar dan batang
LENTISEL|Pori pada batang berkayu untuk pertukaran gas
TRIKOMA|Rambut pada permukaan daun
PENUTUP|Sel yang mengatur buka tutupnya stomata disebut sel ...
GABUS|Lapisan pelindung batang tua hasil felogen
FELOGEN|Kambium gabus
TAHUN|Garis pada kayu akibat aktivitas kambium disebut lingkaran ...
KLOROFIL|Pigmen hijau daun
TRANSPIRASI|Penguapan air lewat daun
GUTASI|Keluarnya air dari tepi daun pada pagi hari
HIDATODA|Celah tempat keluarnya tetes air di tepi daun
KAPILARITAS|Daya naiknya air melalui pembuluh sempit
AUKSIN|Hormon pemanjangan sel tumbuhan
GIBERELIN|Hormon yang memacu pemanjangan batang dan perkecambahan
SITOKININ|Hormon yang memacu pembelahan sel tumbuhan
ETILEN|Hormon gas yang mematangkan buah
ABSISAT|Asam yang menyebabkan gugurnya daun
KALIN|Hormon pembentuk organ tumbuhan
TRAUMALIN|Asam yang membantu penyembuhan luka tumbuhan
TROPISME|Gerak tumbuhan yang arahnya dipengaruhi arah rangsang
NASTI|Gerak tumbuhan yang arahnya tidak dipengaruhi arah rangsang
TAKSIS|Gerak berpindah seluruh tubuh karena rangsang
ETIOLASI|Pertumbuhan cepat dan pucat di tempat gelap
STEK|Memperbanyak singkong dengan potongan batang
CANGKOK|Menumbuhkan akar pada cabang yang dikuliti
OKULASI|Menempelkan mata tunas pada tanaman lain
UMBI|Batang atau akar yang membesar menyimpan makanan
TUNAS|Alat reproduksi vegetatif pisang dan bambu
GERAGIH|Batang menjalar pada stroberi
LAPIS|Umbi pada bawang merah disebut umbi ...
MENJARI|Bentuk tulang daun pepaya dan singkong
MENYIRIP|Bentuk tulang daun mangga
SEJAJAR|Bentuk tulang daun tebu dan padi
MELENGKUNG|Bentuk tulang daun sirih dan gadung
ARECACEAE|Suku palem-paleman
SOLANACEAE|Suku terung-terungan
MYRTACEAE|Suku jambu-jambuan
RUTACEAE|Suku jeruk-jerukan
MALVACEAE|Suku kembang sepatu dan kapas
ORCHIDACEAE|Suku anggrek
ZINGIBER|Genus jahe
ORYZA|Genus padi
ZEA|Genus jagung
HEVEA|Genus karet
COCOS|Genus kelapa
MUSACEAE|Suku pisang
TIGA|Jumlah atau kelipatan bagian bunga monokotil
LIMA|Jumlah bagian bunga yang umum pada dikotil selain empat
TERATAI|Tumbuhan air berdaun lebar mengapung
KAKTUS|Tumbuhan gurun yang daunnya berubah menjadi duri
XEROFIT|Tumbuhan yang hidup di tempat kering
HIDROFIT|Tumbuhan yang hidup di air
HIGROFIT|Tumbuhan yang hidup di tempat lembap
KANTONG|Tumbuhan pemakan serangga Nepenthes disebut ... semar
NEPENTHES|Genus kantong semar
BENALU|Tumbuhan setengah parasit pada dahan mangga
TALI|Cuscuta adalah tumbuhan parasit yang disebut ... putri
ANGIOSPERMA|Kelompok tumbuhan berbunga yang bakal bijinya terlindungi
ASTERACEAE|Suku bunga matahari
CUCURBITA|Genus labu kuning
LAMIACEAE|Suku kemangi dan mint
BAMBU|Rumput raksasa berbatang beruas dan berongga
KEMIRI|Tumbuhan berbiji minyak yang dipakai sebagai bumbu, Aleurites moluccana` },

  { id: 'fungi', nama: 'Kingdom Fungi', ikon: '🍄', soal: `
HIFA|Benang-benang halus penyusun tubuh jamur
MISELIUM|Kumpulan benang jamur yang membentuk jaringan
KITIN|Zat penyusun dinding sel jamur
SPORA|Sel reproduksi jamur yang mudah tersebar oleh angin
SEPTA|Sekat pada benang jamur
SENOSITIK|Sebutan benang jamur yang tidak bersekat dan berinti banyak
HAUSTORIUM|Benang khusus jamur parasit untuk menyerap makanan dari inang
HETEROTROF|Sifat jamur yang tidak dapat membuat makanan sendiri
SAPROFIT|Sebutan jamur yang hidup dari sisa organisme mati
MIKOLOGI|Ilmu yang mempelajari jamur
ZYGOMYCOTA|Divisi jamur roti
ASCOMYCOTA|Divisi jamur yang membentuk spora di dalam askus
ASKUS|Kantong penghasil spora seksual pada ragi dan Penicillium
BASIDIUM|Struktur berbentuk gada penghasil spora pada jamur merang
KONIDIA|Spora aseksual pada Aspergillus dan Penicillium
SPORANGIUM|Kotak penghasil spora aseksual pada Rhizopus
STOLON|Benang Rhizopus yang menjalar di permukaan roti
RIZOID|Benang Rhizopus yang menembus substrat seperti akar
RHIZOPUS|Genus jamur pembuat tempe
MUCOR|Genus jamur roti dan kotoran ternak yang berkerabat dengan Rhizopus
PENICILLIUM|Genus jamur penghasil antibiotik pertama
PENISILIN|Antibiotik yang ditemukan Alexander Fleming
ASPERGILLUS|Genus jamur yang dipakai membuat kecap dan tauco
AFLATOKSIN|Racun yang dihasilkan jamur pada kacang yang disimpan lembap
RAGI|Jamur bersel satu untuk mengembangkan adonan roti
KUNCUP|Tonjolan pada ragi yang menjadi individu baru
FERMENTASI|Proses ragi mengubah gula menjadi alkohol dan karbon dioksida
NEUROSPORA|Genus jamur pembuat oncom
CANDIDA|Genus jamur penyebab keputihan dan sariawan
MERANG|Jamur konsumsi yang tumbuh pada jerami padi
KUPING|Jamur konsumsi berwarna cokelat, kenyal, mirip daun telinga
TIRAM|Jamur konsumsi putih yang dibudidayakan pada serbuk kayu
SHIITAKE|Jamur konsumsi asal Jepang bernama ilmiah Lentinula edodes
AMANITA|Genus jamur payung yang sangat beracun
GANODERMA|Genus jamur kayu yang dipakai sebagai obat, dikenal sebagai lingzhi
LIKEN|Simbiosis jamur dengan alga atau sianobakteri
MIKORIZA|Simbiosis jamur dengan akar tumbuhan
PANU|Penyakit kulit berupa bercak putih akibat jamur Malassezia
KURAP|Penyakit kulit berbentuk cincin akibat jamur
TUDUNG|Bagian atas jamur payung yang melebar
BILAH|Lembaran di bawah tudung jamur tempat basidium berada
VOLVA|Sisa selubung berbentuk cawan di pangkal tangkai jamur
EUKARIOTIK|Tipe sel yang dimiliki semua jamur
ABSORPSI|Cara jamur mengambil makanan dari luar tubuh
GLIKOGEN|Cadangan makanan jamur
KHAMIR|Nama lain ragi yang bersel satu
KAPANG|Jamur berbentuk benang yang tumbuh pada roti atau tempe
CENDAWAN|Nama lain jamur yang tubuh buahnya besar
SACCHARO|Nama ilmiah ragi roti adalah ...myces cerevisiae
CEREVISIAE|Nama jenis ragi roti Saccharomyces ...
OLIGOSPORUS|Rhizopus ... adalah jamur tempe
NIGER|Aspergillus ... menghasilkan asam sitrat
FLAVUS|Aspergillus ... menghasilkan racun pada kacang
ORYZAE|Aspergillus ... dipakai dalam pembuatan tauco
WENTII|Aspergillus ... dipakai dalam pembuatan kecap
FUMIGATUS|Aspergillus ... menyebabkan gangguan paru-paru
NOTATUM|Penicillium ... menghasilkan antibiotik temuan Fleming
CHRYSOGENUM|Penicillium ... dipakai industri untuk memproduksi antibiotik
ROQUEFORTI|Penicillium ... dipakai membuat keju biru
CAMEMBERTI|Penicillium ... dipakai membuat keju lunak berkulit putih
SITOPHILA|Neurospora ... memberi warna jingga pada oncom
ALBICANS|Candida ... menyebabkan sariawan dan keputihan
VOLVARIELLA|Nama genus jamur merang
AURICULARIA|Nama genus jamur kuping
PLEUROTUS|Nama genus jamur tiram
AGARICUS|Nama genus jamur kancing
LENTINULA|Nama genus jamur shiitake
USTILAGO|Genus jamur api pada tongkol jagung
PUCCINIA|Genus jamur karat pada daun gandum
GRAMINIS|Puccinia ... menyebabkan karat pada gandum
TRICHODERMA|Genus jamur yang dipakai untuk mengendalikan jamur penyakit tanaman
FUSARIUM|Genus jamur penyebab layu pada pisang dan tomat
HISTOPLASMA|Genus jamur dari kotoran kelelawar yang menginfeksi paru-paru
MALASSEZIA|Genus jamur penyebab panu
TINEA|Istilah medis untuk infeksi jamur kulit seperti kurap
PEDIS|Kutu air disebut tinea ...
KAPITIS|Infeksi jamur di kulit kepala disebut tinea ...
KUTU|Infeksi jamur di sela jari kaki disebut ... air
KETOMBE|Serpihan kulit kepala yang dipicu Malassezia
CLAVICEPS|Genus jamur ergot pada gandum hitam
ERGOT|Penyakit gandum hitam oleh Claviceps purpurea
MORCHELLA|Genus jamur morel yang bertudung seperti sarang lebah
TRUFFLE|Jamur mahal yang tumbuh di bawah tanah dekat akar pohon ek
PEZIZA|Genus jamur mangkuk
XYLARIA|Genus jamur kayu berbentuk jari hitam
PHALLUS|Genus jamur tudung pengantin yang berbau busuk
GADA|Bentuk basidium
TANGKAI|Bagian yang menyangga tudung jamur
CINCIN|Sisa selubung yang melingkari tangkai jamur
LAMELA|Nama ilmiah bilah di bawah tudung jamur
STIPE|Istilah asing untuk tangkai jamur
PILEUS|Istilah ilmiah untuk tudung jamur
ANULUS|Istilah ilmiah untuk cincin pada tangkai jamur
BASIDIOKARP|Tubuh buah jamur merang dan jamur kuping
ASKOKARP|Tubuh buah pada Ascomycota
ASKOSPORA|Spora yang terbentuk di dalam kantong pada Ascomycota
ZIGOSPORA|Spora berdinding tebal hasil peleburan dua hifa Rhizopus
KONIDIOFOR|Tangkai penyangga konidia
ANTERIDIUM|Alat kelamin jantan pada Ascomycota
ASKOGONIUM|Alat kelamin betina pada Ascomycota
GAMETANGIUM|Ujung benang jamur yang melebur saat reproduksi seksual Rhizopus
PLASMOGAMI|Peleburan sitoplasma dua hifa
KARIOGAMI|Peleburan inti dua hifa
DIKARIOTIK|Hifa yang memiliki dua inti di setiap selnya
HAPLOID|Keadaan kromosom pada sebagian besar hifa jamur
DIPLOID|Keadaan kromosom zigot jamur
MEIOSIS|Pembelahan yang menghasilkan askospora
DELAPAN|Jumlah spora yang umum di dalam satu askus
EMPAT|Jumlah spora yang umum pada satu basidium
SEKSUAL|Reproduksi jamur yang melibatkan peleburan inti
ASEKSUAL|Reproduksi jamur melalui konidia
FRAGMENTASI|Perkembangbiakan jamur dengan pemutusan hifa
BUDDING|Istilah asing pembentukan kuncup pada ragi
PSEUDOHIFA|Rangkaian sel ragi yang menyerupai benang
DEUTERO|Jamur tidak sempurna disebut ...mycota
CHYTRIDIO|Jamur air berflagela termasuk divisi ...mycota
ZOOSPORA|Spora berflagela pada jamur air
GLOMERO|Jamur pembentuk mikoriza arbuskula termasuk ...mycota
IMPERFECTI|Jamur yang belum diketahui reproduksi seksualnya disebut Fungi ...
ENDO|Mikoriza yang hifanya menembus sel akar disebut ...mikoriza
EKTO|Mikoriza yang hifanya menyelubungi permukaan akar disebut ...mikoriza
ARBUSKULA|Cabang hifa menyerupai pohon kecil di dalam sel akar
FOSFOR|Unsur hara yang penyerapannya paling dibantu mikoriza
MUTUALISME|Jenis simbiosis pada mikoriza
PARASIT|Sebutan jamur yang mengambil makanan dari makhluk hidup lain
PENGURAI|Peran utama jamur saprofit di ekosistem
DEKOMPOSER|Istilah lain untuk peran jamur yang menguraikan sampah organik
INANG|Makhluk hidup yang ditumpangi jamur parasit
SUBSTRAT|Tempat tumbuh jamur
LEMBAP|Keadaan udara yang disukai jamur
ASAM|Kondisi pH yang disukai sebagian besar jamur
GELAP|Jamur dapat tumbuh di tempat ... karena tidak berfotosintesis
KLOROFIL|Pigmen yang tidak dimiliki jamur
SELULOSA|Zat pada kayu yang dapat diuraikan jamur
LIGNIN|Zat kayu yang diuraikan jamur pelapuk putih
SELULASE|Enzim jamur pengurai selulosa
AMILASE|Enzim jamur pengurai pati
PROTEASE|Enzim jamur tempe pengurai protein kedelai
KRUSTOSA|Liken yang menempel erat seperti kerak pada batu
FOLIOSA|Liken yang berbentuk lembaran daun
FRUTIKOSA|Liken yang tegak atau menggantung seperti semak
USNEA|Genus liken yang disebut kayu angin
PARMELIA|Genus liken berbentuk lembaran
SOREDIA|Alat reproduksi liken berupa kumpulan alga yang dibungkus hifa
ISIDIA|Tonjolan pada talus liken untuk berkembang biak
FIKOBION|Pasangan alga di dalam liken
MIKOBION|Pasangan jamur di dalam liken
UDARA|Liken menjadi petunjuk alami tingkat pencemaran ...
LAKMUS|Zat penunjuk asam basa yang berasal dari liken
PERINTIS|Peran liken yang pertama tumbuh di batu
FLEMING|Penemu penisilin
WHITTAKER|Ilmuwan yang memisahkan jamur menjadi kingdom sendiri
ANTIBIOTIK|Obat penghambat bakteri yang dihasilkan Penicillium
SIKLOSPORIN|Obat dari jamur untuk mencegah penolakan cangkok organ
TEMPE|Makanan kedelai hasil kerja Rhizopus
ONCOM|Makanan fermentasi khas Jawa Barat berwarna jingga
TAPE|Makanan fermentasi dari singkong atau ketan
KECAP|Penyedap cair hasil fermentasi kedelai hitam
TAUCO|Bumbu kental dari kedelai yang difermentasi
KEJU|Produk susu yang dimatangkan dengan Penicillium
ROTI|Makanan yang mengembang oleh gas dari ragi
ALKOHOL|Hasil fermentasi gula oleh ragi selain karbon dioksida
KEDELAI|Bahan utama tempe
SINGKONG|Bahan umbi untuk membuat tape
JERAMI|Media tumbuh jamur merang
SERBUK|Media tumbuh jamur tiram adalah ... gergaji
BAGLOG|Kantong media tanam jamur tiram
KUMBUNG|Rumah budidaya jamur
BIBIT|Miselium siap tanam pada budidaya jamur
BIOETANOL|Bahan bakar hasil fermentasi ragi
PROTEIN|Zat gizi utama yang membuat jamur baik untuk dikonsumsi
MUSKARIN|Racun pada jamur Amanita muscaria
FALOIDIN|Racun hati pada jamur Amanita phalloides
MIKOTOKSIN|Istilah umum racun yang dihasilkan jamur
HATI|Organ yang dirusak oleh aflatoksin
MIKOSIS|Penyakit yang disebabkan jamur
KETOKONAZOL|Obat antijamur berawalan huruf K
MIKONAZOL|Obat antijamur berbentuk krim berawalan huruf M
NISTATIN|Obat sariawan akibat jamur Candida
KARAT|Penyakit daun gandum akibat Puccinia disebut penyakit ...
GOSONG|Penyakit tongkol jagung akibat Ustilago disebut penyakit ...
LAYU|Penyakit pisang akibat Fusarium disebut penyakit ...
BLAS|Penyakit padi akibat jamur Pyricularia
FUNGISIDA|Bahan pembasmi jamur
ANTRAKNOSA|Penyakit busuk buah cabai akibat jamur Colletotrichum
SARIAWAN|Bercak putih nyeri di mulut yang dapat disebabkan Candida
CORDYCEPS|Genus jamur yang tumbuh pada tubuh serangga
BEAUVERIA|Genus jamur untuk mengendalikan hama serangga
SKLEROTIUM|Gumpalan hifa keras untuk bertahan hidup
HIMENIUM|Lapisan penghasil spora pada tubuh buah jamur
RIZOMORF|Berkas hifa menyerupai akar pada jamur kayu
KOLUMELA|Bagian tengah sporangium Rhizopus
PILOBOLUS|Genus jamur kotoran kuda yang melontarkan sporanya
ENOKI|Jamur konsumsi kecil panjang berwarna putih
KANCING|Jamur bulat putih yang sering dipakai pada piza
LINGZHI|Jamur kayu keras yang dipakai sebagai obat tradisional Cina
SITRAT|Asam yang diproduksi dengan Aspergillus niger
ERGOSTEROL|Sterol khas pada membran sel jamur
DIMORFIK|Jamur yang dapat berbentuk ragi dan benang
SPOROFOR|Tangkai atau bagian penyangga pembentuk spora` },

  { id: 'protista', nama: 'Kingdom Protista', ikon: '🦠', soal: `
PROTOZOA|Kelompok protista yang mirip hewan
ALGA|Kelompok protista yang mirip tumbuhan
AMOEBA|Protista yang bentuk tubuhnya selalu berubah
PSEUDOPODIA|Nama ilmiah kaki semu
PARAMECIUM|Protista berbentuk sandal yang bergerak dengan silia
SILIA|Rambut getar pada Ciliata
FLAGELA|Alat gerak Euglena yang berbentuk cambuk
EUGLENA|Protista hijau berbintik mata yang dapat berfotosintesis
STIGMA|Bintik mata yang peka cahaya pada Euglena
PELIKEL|Lapisan lentur pelindung tubuh Euglena
PLASMODIUM|Genus protista penyebab malaria
MALARIA|Penyakit yang ditularkan nyamuk Anopheles betina
ANOPHELES|Genus nyamuk perantara Plasmodium
SPOROZOIT|Bentuk Plasmodium yang masuk ke tubuh manusia lewat gigitan nyamuk
MEROZOIT|Bentuk Plasmodium yang menyerang sel darah merah
SPOROZOA|Kelompok protozoa yang tidak memiliki alat gerak khusus
TRYPANOSOMA|Genus protista penyebab penyakit tidur
TSETSE|Lalat penular penyakit tidur di Afrika
TOXOPLASMA|Genus protista yang dapat ditularkan melalui kotoran kucing
GIARDIA|Genus protozoa berflagela penyebab diare
DISENTRI|Penyakit diare berdarah akibat Entamoeba histolytica
VAKUOLA|Rongga berdenyut pengatur kadar air pada protozoa disebut ... kontraktil
SITOSTOMA|Mulut sel pada Paramecium
KONJUGASI|Reproduksi seksual pada Paramecium dan Spirogyra
PEMBELAHAN|Cara reproduksi aseksual Amoeba disebut ... biner
RADIOLARIA|Protozoa laut berangka silika dengan kaki semu halus menjari
DIATOM|Alga bersel satu yang dindingnya mengandung silika
SILIKA|Zat penyusun dinding sel alga kotak
SPIROGYRA|Alga hijau berbentuk benang dengan kloroplas spiral
VOLVOX|Alga hijau yang berkoloni membentuk bola
CHLORELLA|Alga hijau bersel satu yang dijadikan makanan suplemen
ULVA|Alga hijau berbentuk lembaran yang disebut selada laut
SARGASSUM|Alga cokelat laut yang memiliki gelembung udara
EUCHEUMA|Alga merah yang dibudidayakan sebagai penghasil karagenan
GELIDIUM|Alga merah bahan pembuat agar-agar
ALGIN|Zat dari alga cokelat yang dipakai sebagai pengental es krim
FIKOERITRIN|Pigmen merah pada Rhodophyta
FUKOSANTIN|Pigmen cokelat pada Phaeophyta
PLANKTON|Organisme kecil yang melayang di perairan
EUKARIOTIK|Tipe sel semua anggota protista
TALUS|Tubuh alga yang tidak memiliki akar, batang, dan daun sejati
HAECKEL|Ilmuwan yang mencetuskan kingdom Protista
RHIZOPODA|Kelompok protozoa yang bergerak dengan kaki semu
CILIATA|Kelompok protozoa yang bergerak dengan rambut getar
FLAGELLATA|Kelompok protozoa yang bergerak dengan bulu cambuk
APICOMPLEXA|Nama lain filum Sporozoa
CHLOROPHYTA|Divisi alga hijau
PHAEOPHYTA|Divisi alga cokelat
RHODOPHYTA|Divisi alga merah
CHRYSOPHYTA|Divisi alga keemasan
PYRROPHYTA|Divisi alga api
MYXOMYCOTA|Divisi jamur lendir plasmodial
OOMYCOTA|Divisi jamur air
ACRASIO|Jamur lendir seluler termasuk divisi ...mycota
EKTOPLASMA|Bagian luar sitoplasma Amoeba yang jernih
ENDOPLASMA|Bagian dalam sitoplasma Amoeba yang berbutir
ENTAMOEBA|Genus protozoa penyebab disentri
HISTOLYTICA|Entamoeba ... menyebabkan disentri
GINGIVALIS|Entamoeba ... hidup di sela gigi
COLI|Entamoeba ... hidup di usus besar tanpa menimbulkan penyakit berat
ARCELLA|Amoeba bercangkang berbentuk piring
DIFFLUGIA|Amoeba bercangkang dari butiran pasir
GLOBIGERINA|Foraminifera yang cangkangnya membentuk lumpur dasar laut
KALSIUM|Unsur cangkang Foraminifera, yaitu ... karbonat
MINYAK|Fosil Foraminifera menjadi petunjuk adanya ... bumi
NAEGLERIA|Amoeba pemakan otak yang hidup di air tawar hangat
HELIOZOA|Protozoa air tawar berbentuk seperti matahari
STENTOR|Ciliata berbentuk terompet
VORTICELLA|Ciliata berbentuk lonceng dengan tangkai yang dapat memendek
DIDINIUM|Ciliata pemangsa Paramecium
BALANTIDIUM|Ciliata penyebab gangguan usus pada manusia
STYLONYCHIA|Ciliata yang merayap dengan rambut menyerupai kaki
CAUDATUM|Nama jenis Paramecium yang umum diamati
SITOPIGE|Lubang pembuangan sisa makanan pada Paramecium
TRIKOSISTA|Kapsul pertahanan di bawah permukaan Paramecium
SITOFARING|Saluran yang melanjutkan mulut sel Paramecium
MAKANAN|Vakuola yang mencerna mangsa pada Amoeba disebut vakuola ...
DUA|Jumlah macam inti pada Paramecium
MIKRONUKLEI|Inti-inti kecil pada Ciliata
BINER|Pembelahan satu sel Amoeba menjadi dua disebut pembelahan ...
MELINTANG|Arah pembelahan Paramecium
MEMBUJUR|Arah pembelahan Euglena
SKIZOGONI|Pembelahan berganda Plasmodium di tubuh manusia
SPOROGONI|Pembentukan sporozoit di tubuh nyamuk
GAMETOSIT|Bentuk Plasmodium yang diisap nyamuk untuk reproduksi seksual
OOKINET|Zigot Plasmodium yang dapat bergerak menembus usus nyamuk
OOKISTA|Kista Plasmodium di dinding usus nyamuk
TROFOZOIT|Bentuk Plasmodium yang makan di dalam sel darah merah
HATI|Organ manusia yang pertama diserang sporozoit
ERITROSIT|Sel darah yang dihancurkan Plasmodium
VIVAX|Plasmodium ... menyebabkan malaria tertiana
MALARIAE|Plasmodium ... menyebabkan demam setiap 72 jam
OVALE|Plasmodium ... menyebabkan malaria tertiana ringan
FALCIPARUM|Plasmodium ... menyebabkan malaria tropika yang paling berbahaya
TERTIANA|Malaria dengan demam setiap 48 jam
KUARTANA|Malaria dengan demam setiap 72 jam
TROPIKA|Malaria paling berat akibat Plasmodium falciparum
KININ|Obat malaria dari kulit pohon kina
LAVERAN|Penemu parasit malaria
ROSS|Ilmuwan yang membuktikan nyamuk menularkan malaria
LEISHMANIA|Genus protozoa penyebab penyakit kala-azar
KALAAZAR|Penyakit limpa akibat Leishmania donovani
CRUZI|Trypanosoma ... menyebabkan penyakit Chagas
GAMBIENSE|Trypanosoma ... menyebabkan penyakit tidur di Afrika Barat
EVANSI|Trypanosoma ... menyebabkan penyakit surra pada ternak
SURRA|Penyakit kuda dan sapi akibat Trypanosoma evansi
CHAGAS|Penyakit di Amerika Selatan yang ditularkan kutu penggigit
TRICHOMONAS|Genus protozoa penyebab keputihan
RAYAP|Serangga yang ususnya dihuni Trichonympha
SELULOSA|Zat kayu yang dicerna flagelata di usus rayap
KUCING|Hewan yang menjadi inang utama Toxoplasma gondii
JANIN|Toxoplasma berbahaya bagi ibu hamil karena dapat merusak ...
EIMERIA|Genus Sporozoa penyebab berak darah pada ayam
BABESIA|Genus Sporozoa penyebab demam pada sapi yang ditularkan caplak
FIKOLOGI|Ilmu yang mempelajari alga
KLOROFIL|Pigmen yang dimiliki semua alga
PIRENOID|Tempat penyimpanan pati di kloroplas alga hijau
AMILUM|Cadangan makanan alga hijau
LAMINARIN|Cadangan makanan alga cokelat
PARAMILON|Cadangan makanan Euglena
FLORIDEAN|Cadangan makanan alga merah disebut pati ...
KAROTEN|Pigmen jingga pada alga keemasan
FIKOSIANIN|Pigmen biru pada sebagian alga merah
XANTOFIL|Pigmen kuning pada alga
CHLAMYDO|Alga hijau bersel satu dengan dua flagela adalah ...monas
SPIRAL|Bentuk kloroplas Spirogyra
MANGKUK|Bentuk kloroplas Chlamydomonas
JALA|Bentuk kloroplas Oedogonium
OEDOGONIUM|Alga hijau berbentuk benang dengan kloroplas seperti jala
CLADOPHORA|Alga hijau berbentuk benang yang bercabang
CHARA|Alga hijau yang bentuknya mirip tumbuhan tingkat tinggi
CAULERPA|Alga hijau laut yang dimakan sebagai anggur laut
CODIUM|Alga hijau laut bercabang seperti jari yang lunak
ULOTHRIX|Alga hijau berbentuk benang yang tidak bercabang
SCENEDESMUS|Alga hijau berkoloni empat sel yang berjajar
COSMARIUM|Alga hijau bersel satu dengan lekukan di tengah
PEDIASTRUM|Alga hijau berkoloni pipih seperti bintang
GONIUM|Alga hijau berkoloni 4 sampai 16 sel berbentuk lempeng
FUCUS|Alga cokelat yang hidup menempel di batu pantai
LAMINARIA|Alga cokelat besar yang dimakan sebagai kombu
MACROCYSTIS|Alga cokelat raksasa pembentuk hutan bawah laut
KELP|Sebutan hutan alga cokelat raksasa
TURBINARIA|Alga cokelat laut dengan talus menyerupai corong
PADINA|Alga cokelat yang berbentuk kipas
PORPHYRA|Alga merah bahan pembuat nori
NORI|Lembaran rumput laut pembungkus sushi
GRACILARIA|Alga merah penghasil agar yang dibudidayakan di tambak
CORALLINA|Alga merah berkapur
KARAGENAN|Zat pengental dari Eucheuma
AGAR|Bahan makanan kenyal yang dibuat dari Gelidium
NAVICULA|Diatom berbentuk seperti perahu
PINNULARIA|Diatom bersel satu dengan garis menyirip
DIATOMIT|Tanah hasil timbunan cangkang diatom
DINAMIT|Bahan peledak yang memakai tanah diatom sebagai penyerap
EPITEKA|Tutup kotak pada dinding diatom
HIPOTEKA|Bagian bawah kotak pada dinding diatom
FRUSTULA|Cangkang silika pada diatom
KOTAK|Diatom disebut juga ganggang ...
NOCTILUCA|Dinoflagelata yang membuat laut bercahaya pada malam hari
CERATIUM|Dinoflagelata yang memiliki tanduk
GONYAULAX|Dinoflagelata beracun penyebab pasang merah
PERIDINIUM|Dinoflagelata berpelat selulosa di air tawar dan laut
MERAH|Ledakan populasi dinoflagelata menimbulkan pasang ...
KERANG|Hewan laut yang menjadi beracun saat pasang merah
CAHAYA|Bioluminesensi adalah kemampuan menghasilkan ...
KARANG|Zooxanthellae bersimbiosis dengan hewan ...
RIZOID|Bagian mirip akar tempat melekatnya alga
HOLDFAST|Alat pelekat alga cokelat pada batu
STIPE|Bagian mirip batang pada alga cokelat
BLADE|Istilah asing bagian mirip daun pada kelp
ZOOSPORA|Spora alga yang dapat bergerak
OOGONIUM|Alat kelamin betina pada alga
ANTERIDIUM|Alat kelamin jantan pada alga
ZIGOSPORA|Hasil konjugasi pada Spirogyra
FRAGMENTASI|Reproduksi aseksual Spirogyra dengan pemutusan benang
ISOGAMI|Peleburan dua gamet yang sama bentuk dan ukuran
ANISOGAMI|Peleburan dua gamet yang berbeda ukuran
OOGAMI|Peleburan sperma kecil dengan sel telur besar pada alga
PRODUSEN|Peran alga dalam rantai makanan di perairan
FITO|Alga mikroskopis yang melayang disebut ...plankton
ZOO|Protozoa yang melayang di air disebut ...plankton
BLOOMING|Ledakan pertumbuhan alga di perairan
EUTROFIKASI|Penyuburan air oleh pupuk yang memicu ledakan alga
SAPROLEGNIA|Genus jamur air penyebab bercak kapas pada ikan
INFESTANS|Phytophthora ... menyebabkan busuk pada kentang
KENTANG|Tanaman yang diserang Phytophthora infestans
PLASMOPARA|Jamur air yang menyerang daun anggur
PYTHIUM|Jamur air penyebab rebah pada semai
PHYSARUM|Genus jamur lendir kuning
LENDIR|Myxomycota disebut jamur ...
HETEROTROF|Sifat Amoeba yang memakan organisme lain
AUTOTROF|Sifat alga yang dapat membuat makanannya sendiri
MIKSOTROF|Sifat Euglena yang dapat berfotosintesis dan juga memakan zat organik
KISTA|Bentuk Entamoeba yang tahan di lingkungan kering
JERAMI|Rendaman ... sering dipakai untuk membiakkan Paramecium
FAGOSITOSIS|Cara Amoeba menelan makanan
UNISELULER|Ciri tubuh sebagian besar protozoa
VIRIDIS|Euglena ... adalah jenis yang berwarna hijau
FLAGELUM|Bentuk tunggal bulu cambuk
SIMBION|Protozoa di usus rayap berperan sebagai ... mutualistik` },

  { id: 'monera', nama: 'Kingdom Monera', ikon: '🧫', soal: `
BAKTERI|Organisme bersel satu tanpa membran inti
PROKARIOTIK|Tipe sel yang dimiliki semua anggota Monera
NUKLEOID|Daerah tempat DNA berada pada sel bakteri
PLASMID|DNA kecil berbentuk lingkaran di luar kromosom bakteri
KAPSUL|Lapisan lendir pelindung di luar dinding sel bakteri
PILI|Rambut halus untuk melekat dan bertukar DNA
FLAGELA|Alat gerak bakteri
RIBOSOM|Struktur tempat sintesis protein pada sel bakteri
MESOSOM|Lekukan ke dalam pada membran sel bakteri
KOKUS|Bentuk bakteri seperti bola
BASILUS|Bentuk bakteri seperti batang
SPIRAL|Bentuk bakteri yang berpilin
VIBRIO|Bentuk bakteri seperti koma
GRAM|Pewarnaan yang membedakan bakteri berdasarkan dinding selnya
UNGU|Warna bakteri Gram positif setelah pewarnaan
MERAH|Warna bakteri Gram negatif setelah pewarnaan
ENDOSPORA|Struktur tahan panas untuk bertahan di lingkungan buruk
KONJUGASI|Pemindahan DNA antarbakteri melalui jembatan sel
TRANSDUKSI|Pemindahan DNA bakteri dengan perantara virus
KOLONI|Kumpulan bakteri yang tampak pada media biakan
AEROB|Sebutan bakteri yang memerlukan oksigen
ANAEROB|Sebutan bakteri yang dapat hidup tanpa oksigen
AUTOTROF|Sebutan bakteri yang membuat makanannya sendiri
PATOGEN|Sebutan mikroorganisme penyebab penyakit
ARCHAEA|Kelompok prokariotik yang banyak hidup di lingkungan ekstrem
METANOGEN|Kelompok Archaea penghasil gas metana
HALOFIL|Kelompok Archaea yang hidup di tempat berkadar garam tinggi
TERMOFIL|Kelompok prokariotik yang hidup di tempat bersuhu tinggi
ANABAENA|Sianobakteri pengikat nitrogen yang hidup bersama Azolla
HETEROKISTA|Sel khusus pengikat nitrogen pada sianobakteri
SPIRULINA|Sianobakteri yang dijadikan makanan kaya protein
RHIZOBIUM|Bakteri pengikat nitrogen pada bintil akar kacang-kacangan
YOGHURT|Minuman susu hasil fermentasi Lactobacillus bulgaricus
NATA|Hasil fermentasi air kelapa oleh Acetobacter xylinum disebut ... de coco
KOLERA|Penyakit diare berat akibat Vibrio cholerae
TIFUS|Penyakit demam akibat Salmonella typhi
TETANUS|Penyakit kejang otot akibat Clostridium tetani
LEPRA|Nama lain penyakit kusta
SIFILIS|Penyakit menular seksual akibat Treponema pallidum
ANTIBIOTIK|Obat untuk membunuh atau menghambat pertumbuhan bakteri
STERILISASI|Proses memusnahkan semua mikroorganisme pada alat
AGAR|Bahan pemadat pada media biakan bakteri
KOCH|Ilmuwan Jerman penemu bakteri penyebab TBC
BINER|Bakteri memperbanyak diri dengan pembelahan ...
SATU|Jumlah sel pada tubuh bakteri
LEEUWENHOEK|Orang yang pertama melihat bakteri dengan mikroskop
EHRENBERG|Ilmuwan yang memperkenalkan istilah bakteri
PASTEUR|Ilmuwan yang menemukan cara mengawetkan susu dengan pemanasan
FLEMING|Penemu antibiotik pertama
HANSEN|Penemu bakteri penyebab kusta
WOESE|Ilmuwan yang memisahkan Archaea dari bakteri
MUREIN|Nama lain peptidoglikan pada dinding bakteri
DINDING|Peptidoglikan menyusun ... sel bakteri
MEMBRAN|Lapisan yang mengatur keluar masuk zat pada sel bakteri
SITOPLASMA|Cairan tempat ribosom bakteri berada
LENDIR|Kapsul bakteri tersusun atas lapisan ...
FIMBRIA|Rambut pendek bakteri untuk menempel pada permukaan
KLOROSOM|Struktur berpigmen pada bakteri hijau untuk fotosintesis
KROMATOFOR|Struktur berpigmen pada bakteri ungu
GAS|Vakuola yang membuat bakteri air mengapung disebut vakuola ...
MONOTRIK|Bakteri dengan satu flagela di salah satu ujung
AMFITRIK|Bakteri dengan flagela di kedua ujung
LOFOTRIK|Bakteri dengan seberkas flagela di satu ujung
PERITRIK|Bakteri dengan flagela di seluruh permukaan
ATRIK|Bakteri yang tidak memiliki flagela
MONOKOKUS|Bakteri bulat yang hidup sendiri-sendiri
DIPLOKOKUS|Bakteri bulat yang berpasangan
STREPTO|Bakteri bulat yang membentuk rantai disebut ...kokus
STAFILO|Bakteri bulat yang bergerombol seperti anggur disebut ...kokus
SARKINA|Bakteri bulat yang membentuk kubus delapan sel
TETRAKOKUS|Bakteri bulat yang berkelompok empat
DIPLOBASIL|Bakteri batang yang berpasangan
SPIROKETA|Bakteri berpilin yang tubuhnya lentur
SPIRILUM|Bakteri berpilin yang tubuhnya kaku
BATANG|Bentuk bakteri Escherichia coli
KOMA|Bentuk bakteri penyebab kolera
ESCHERICHIA|Genus bakteri usus yang membantu membentuk vitamin K
COLI|Escherichia ... menjadi petunjuk pencemaran tinja pada air
SALMONELLA|Genus bakteri penyebab demam tifoid
SHIGELLA|Genus bakteri penyebab disentri basiler
CLOSTRIDIUM|Genus bakteri anaerob penyebab tetanus dan botulisme
BOTULISME|Keracunan makanan kaleng akibat Clostridium botulinum
BOTULINUM|Clostridium ... tumbuh pada makanan kaleng rusak
TETANI|Clostridium ... masuk melalui luka kotor
PERTUSIS|Bordetella ... menyebabkan batuk rejan
DIFTERI|Penyakit tenggorokan akibat Corynebacterium
PNEUMONIA|Radang paru-paru akibat Streptococcus
PES|Penyakit akibat Yersinia pestis yang ditularkan kutu tikus
YERSINIA|Genus bakteri penyebab pes
ANTRAKS|Penyakit sapi akibat Bacillus yang dapat menular ke manusia
ANTHRACIS|Bacillus ... menyebabkan antraks
SUBTILIS|Bacillus ... adalah bakteri jerami yang tidak berbahaya
BACILLUS|Genus bakteri berbentuk batang penghasil endospora
MENINGITIS|Radang selaput otak yang dapat disebabkan Neisseria
NEISSERIA|Genus bakteri penyebab gonore
GONORE|Penyakit kencing nanah akibat bakteri diplokokus
TREPONEMA|Genus bakteri penyebab sifilis
LEPTOSPIRA|Genus bakteri dari air kencing tikus
TIKUS|Hewan penular leptospirosis
BANJIR|Leptospirosis sering muncul setelah bencana ...
MYCO|TBC disebabkan oleh ...bacterium tuberculosis
PYLORI|Helicobacter ... menyebabkan tukak lambung
AUREUS|Staphylococcus ... menyebabkan bisul
BISUL|Benjolan bernanah akibat Staphylococcus
MUTANS|Streptococcus ... menyebabkan gigi berlubang
KARIES|Gigi berlubang akibat asam dari bakteri
CHLAMYDIA|Genus bakteri sangat kecil penyebab trakoma mata
TRAKOMA|Infeksi mata akibat Chlamydia
RICKETTSIA|Genus bakteri parasit intrasel penyebab tifus epidemik
MIKOPLASMA|Bakteri terkecil yang tidak memiliki dinding sel
LYME|Penyakit akibat Borrelia yang ditularkan caplak
LACTO|Bakteri pembuat yoghurt termasuk genus ...bacillus
LAKTAT|Asam yang membuat yoghurt terasa masam
CASEI|Lactobacillus ... dipakai pada minuman probiotik
PROBIOTIK|Bakteri baik yang menyehatkan usus
KEFIR|Minuman susu fermentasi oleh bakteri dan ragi
KEJU|Makanan dari susu yang digumpalkan bakteri asam laktat
CUKA|Asam asetat hasil kerja Acetobacter
ACETO|Pembuat cuka adalah bakteri ...bacter aceti
KIMCHI|Sayuran fermentasi khas Korea oleh bakteri asam laktat
TERASI|Bumbu udang hasil fermentasi bakteri
TETRASIKLIN|Antibiotik yang dihasilkan Streptomyces aureofaciens
ERITROMISIN|Antibiotik yang dihasilkan Streptomyces erythreus
RESISTEN|Sebutan bakteri yang kebal antibiotik
INSULIN|Hormon manusia yang diproduksi bakteri rekayasa genetika
BIOGAS|Bahan bakar hasil kerja bakteri metanogen pada kotoran ternak
METANA|Gas yang dihasilkan bakteri pembusuk di rawa
KOMPOS|Pupuk hasil penguraian sampah organik oleh bakteri
PSEUDOMONAS|Genus bakteri yang dapat menguraikan tumpahan minyak
THIO|Bakteri pemisah logam dari bijih adalah ...bacillus ferrooxidans
TEMBAGA|Logam yang dipisahkan dari bijih dengan bantuan bakteri
NITROBACTER|Bakteri yang mengubah nitrit menjadi nitrat
NITROSO|Bakteri pengubah amonia menjadi nitrit adalah ...monas
NITRIFIKASI|Pengubahan amonia menjadi nitrat oleh bakteri
NITROGEN|Gas udara yang diikat Rhizobium
AZOTOBACTER|Bakteri pengikat nitrogen yang hidup bebas di tanah
KEDELAI|Tanaman yang akarnya bersimbiosis dengan Rhizobium
BINTIL|Tonjolan akar tempat Rhizobium hidup
NITRAT|Bentuk nitrogen yang paling mudah diserap tumbuhan
NITRIT|Senyawa hasil kerja Nitrosomonas
DEKOMPOSER|Peran bakteri yang menguraikan bangkai
SAPROFIT|Sebutan bakteri yang hidup dari sisa organisme
PARASIT|Sebutan bakteri yang merugikan inangnya
HETEROTROF|Sebutan bakteri yang memperoleh makanan dari organisme lain
FOTO|Bakteri yang memakai energi cahaya disebut ...autotrof
KEMO|Bakteri yang memakai energi reaksi kimia disebut ...autotrof
FAKULTATIF|Bakteri yang dapat hidup dengan atau tanpa oksigen disebut anaerob ...
OBLIGAT|Bakteri yang mati bila terkena oksigen disebut anaerob ...
MIKRO|Bakteri yang memerlukan sedikit oksigen disebut ...aerofil
PSIKROFIL|Bakteri penyuka suhu dingin
MESOFIL|Bakteri penyuka suhu sedang
ASIDOFIL|Bakteri penyuka lingkungan asam
ALKALIFIL|Bakteri penyuka lingkungan basa
CYANO|Alga hijau biru disebut ...bacteria
FIKOSIANIN|Pigmen biru pada alga hijau biru
KLOROFIL|Pigmen hijau pada sianobakteri
NOSTOC|Sianobakteri berbentuk benang yang berkoloni dalam lendir
CHROOCOCCUS|Sianobakteri bersel satu yang berselubung lendir
GLOEOCAPSA|Sianobakteri bersel satu yang hidup di batu lembap
RIVULARIA|Sianobakteri berbentuk cambuk di batu perairan
MICROCYSTIS|Sianobakteri beracun penyebab ledakan alga di danau
AKINET|Spora istirahat pada sianobakteri
HORMOGONIUM|Potongan benang sianobakteri yang tumbuh menjadi individu baru
TRIKOM|Deretan sel berbentuk benang pada sianobakteri
FRAGMENTASI|Reproduksi sianobakteri dengan pemutusan benang
STROMATOLIT|Batuan berlapis yang dibentuk sianobakteri purba
OKSIGEN|Gas hasil fotosintesis sianobakteri yang mengubah atmosfer purba
AZOLLA|Paku air tempat hidup Anabaena
PAKU|Anabaena azollae hidup pada tumbuhan ... air
GARAM|Halofil hidup di tempat yang tinggi kadar ...nya
PANAS|Termoasidofil hidup di tempat ... dan asam
KAWAH|Tempat bersuhu tinggi di gunung api yang dihuni termofil
RAWA|Habitat metanogen selain saluran pencernaan ternak
RUMEN|Bagian lambung sapi yang dihuni metanogen
SULFOLOBUS|Genus Archaea penyuka panas dan asam
EKSTREM|Archaea banyak hidup di lingkungan yang ...
OTOKLAF|Alat pensterilan dengan uap bertekanan
INKUBATOR|Alat penumbuh bakteri pada suhu tetap
PETRI|Cawan tempat membiakkan bakteri
OSE|Kawat pemindah bakteri
BUNSEN|Pembakar untuk mensterilkan kawat ose
KALDU|Media cair dari sari daging untuk menumbuhkan bakteri
ASEPTIK|Teknik kerja yang bebas pencemaran mikroorganisme
KRISTAL|Pewarna ungu pada pewarnaan Gram disebut ... violet
IODIN|Larutan penguat warna pada pewarnaan Gram
SAFRANIN|Pewarna penutup berwarna merah pada pewarnaan Gram
ALKOHOL|Larutan peluntur pada pewarnaan Gram
POSITIF|Bakteri dengan peptidoglikan tebal disebut Gram ...
NEGATIF|Bakteri dengan peptidoglikan tipis disebut Gram ...
TOKSIN|Racun yang dihasilkan bakteri
EKSOTOKSIN|Racun yang dilepaskan bakteri ke luar sel
ENDOTOKSIN|Racun pada dinding bakteri Gram negatif yang lepas saat sel mati
ANTISEPTIK|Zat pembunuh kuman pada kulit
DISINFEKTAN|Zat pembunuh kuman pada benda mati
VAKSIN|Bahan untuk mencegah penyakit bakteri seperti TBC dan tetanus
BCG|Vaksin pencegah TBC
DPT|Vaksin pencegah difteri, pertusis, dan tetanus
PENGASINAN|Pengawetan ikan dengan garam agar bakteri tidak tumbuh
PENGERINGAN|Pengawetan dengan mengurangi kadar air
GRIFFITH|Ilmuwan yang menemukan transformasi pada bakteri` },

  { id: 'reproduksi', nama: 'Sistem reproduksi', ikon: '👶', soal: `
TESTIS|Organ penghasil sperma
SKROTUM|Kantong pembungkus testis
EPIDIDIMIS|Tempat pematangan dan penyimpanan sementara sperma
URETRA|Saluran keluarnya semen dan urine pada laki-laki
PROSTAT|Kelenjar penghasil cairan basa yang mengelilingi pangkal uretra laki-laki
SEMEN|Campuran sperma dan cairan kelenjar kelamin
SPERMA|Sel kelamin jantan
AKROSOM|Bagian kepala sperma yang berisi enzim penembus sel telur
TESTOSTERON|Hormon utama pada laki-laki
LEYDIG|Sel penghasil hormon kelamin di dalam testis
SERTOLI|Sel yang memberi makan sperma yang sedang berkembang
OVARIUM|Organ penghasil sel telur
OVUM|Sel kelamin betina
OVIDUK|Nama lain tuba fallopi
FIMBRIA|Jumbai penangkap sel telur di ujung tuba fallopi
UTERUS|Nama ilmiah rahim
SERVIKS|Leher rahim
VAGINA|Saluran yang menjadi jalan lahir bayi
ENDOMETRIUM|Lapisan dinding rahim yang luruh saat haid
MIOMETRIUM|Lapisan otot dinding rahim
FOLIKEL|Kantong di ovarium tempat berkembangnya sel telur
OVULASI|Peristiwa lepasnya sel telur dari ovarium
MENSTRUASI|Peristiwa luruhnya dinding rahim setiap bulan
ESTROGEN|Hormon pembentuk ciri kelamin sekunder perempuan
PROGESTERON|Hormon yang mempertahankan ketebalan dinding rahim
FERTILISASI|Peleburan sperma dan sel telur
ZIGOT|Sel hasil pembuahan
MORULA|Tahap embrio berupa bola sel padat
BLASTULA|Tahap embrio berupa bola sel berongga
GASTRULA|Tahap embrio saat lapisan-lapisan jaringan terbentuk
IMPLANTASI|Menempelnya embrio pada dinding rahim
EMBRIO|Calon bayi sampai usia sekitar delapan minggu
JANIN|Calon bayi sejak usia sekitar sembilan minggu
PLASENTA|Tempat pertukaran zat antara ibu dan calon bayi
AMNION|Selaput berisi cairan ketuban
KORION|Selaput terluar embrio yang ikut membentuk plasenta
OKSITOSIN|Hormon yang merangsang kontraksi rahim saat persalinan
PROLAKTIN|Hormon yang merangsang pembentukan air susu
KOLOSTRUM|Air susu pertama yang kaya antibodi
PUBERTAS|Masa ketika organ kelamin mulai matang
VASEKTOMI|Kontrasepsi mantap laki-laki dengan memotong saluran sperma
TUBEKTOMI|Kontrasepsi mantap perempuan dengan memotong atau mengikat oviduk
GONORE|Penyakit menular seksual yang disebut kencing nanah
MENOPAUSE|Berhentinya haid secara permanen
TUBULUS|Saluran halus di dalam testis disebut ... seminiferus
SEMINIFERUS|Tubulus tempat pembentukan sperma disebut tubulus ...
VAS|Saluran sperma dari epididimis disebut ... deferens
DEFERENS|Vas ... adalah saluran pengangkut sperma dari epididimis
EJAKULASI|Keluarnya semen dari tubuh laki-laki
EREKSI|Menegangnya penis karena terisi darah
PENIS|Alat kelamin luar laki-laki
GLANS|Kepala penis
PREPUTIUM|Kulit yang dipotong saat khitan
KHITAN|Pemotongan kulit penutup ujung penis
VESIKULA|Kelenjar penghasil cairan gula bagi sperma disebut ... seminalis
SEMINALIS|Vesikula ... menghasilkan cairan yang mengandung fruktosa
COWPER|Kelenjar penghasil lendir penetral asam di uretra
BULBO|Nama lain kelenjar Cowper adalah ...uretral
FRUKTOSA|Gula sumber energi bagi sperma
FLAGELA|Bagian ekor sperma
MITOKONDRIA|Organel penghasil energi di leher sperma
AKROSIN|Enzim sperma yang mencerna zona pelusida
SPERMATID|Sel haploid yang akan matang menjadi sperma
MEIOSIS|Pembelahan pembentuk sel kelamin
OOGENESIS|Proses pembentukan sel telur
SPERMIO|Pematangan spermatid menjadi sperma disebut ...genesis
OOGONIUM|Sel induk telur
OOSIT|Sel calon telur yang mengalami meiosis
POLOSIT|Badan kutub hasil pembentukan sel telur
OOTID|Sel hasil meiosis II yang menjadi ovum
GRAAF|Folikel yang matang disebut folikel de ...
KORPUS|Folikel yang telah melepaskan sel telur berubah menjadi ... luteum
LUTEUM|Korpus ... menghasilkan progesteron
ALBIKANS|Korpus luteum yang mengecil menjadi korpus ...
FSH|Hormon hipofisis perangsang pertumbuhan folikel
HIPOFISIS|Kelenjar penghasil FSH dan LH
HCG|Hormon yang dideteksi alat uji kehamilan
RELAKSIN|Hormon yang melenturkan tulang panggul menjelang persalinan
ANDROGEN|Kelompok hormon kelamin jantan
INHIBIN|Hormon testis yang menghambat FSH
SEMBILAN|Lama kehamilan manusia dalam bulan
GESTASI|Istilah lain masa kehamilan
HAID|Nama lain menstruasi
MENARKE|Haid pertama pada remaja perempuan
DISMENORE|Nyeri saat haid
AMENORE|Keadaan tidak mengalami haid
PROLIFERASI|Fase menebalnya dinding rahim setelah haid
SEKRESI|Fase dinding rahim siap menerima embrio setelah ovulasi
SIKLUS|Rangkaian haid yang berulang sekitar 28 hari disebut ... menstruasi
EMPATBELAS|Pada siklus 28 hari, ovulasi terjadi sekitar hari ke-... (tulis tanpa spasi)
TUBA|Saluran telur disebut ... fallopi
FALLOPI|Tuba ... adalah tempat pembuahan
AMPULA|Bagian tuba fallopi tempat pembuahan umumnya terjadi
VULVA|Alat kelamin luar perempuan
LABIUM|Bibir kemaluan perempuan
KLITORIS|Bagian peka di alat kelamin luar perempuan
HIMEN|Selaput tipis di mulut vagina
BARTHOLIN|Kelenjar pelumas di dekat mulut vagina
OTOT|Miometrium tersusun atas jaringan ... polos
RAHIM|Tempat tumbuhnya janin
RADIATA|Lapisan sel di luar zona pelusida disebut korona ...
PELUSIDA|Lapisan bening pembungkus sel telur disebut zona ...
POLISPERMI|Masuknya lebih dari satu sperma ke sel telur
BLASTOKISTA|Tahap embrio yang menempel di rahim
TROFOBLAS|Sel luar blastokista yang membentuk plasenta
EMBRIOBLAS|Massa sel dalam blastokista yang menjadi janin
MITOSIS|Pembelahan zigot menjadi embrio
EKTODERM|Lapisan embrio pembentuk kulit dan saraf
MESODERM|Lapisan embrio pembentuk otot dan tulang
ENDODERM|Lapisan embrio pembentuk saluran pencernaan
ORGANO|Pembentukan organ embrio disebut ...genesis
TALI|Penghubung janin dengan plasenta disebut ... pusat
PUSAR|Bekas menempelnya tali pusat pada perut
KETUBAN|Cairan pelindung janin di dalam rahim disebut air ...
ALANTOIS|Selaput embrio yang ikut membentuk tali pusat
YOLK|Kantong kuning telur pada embrio disebut ... sac
VILI|Jonjot pada korion tempat pertukaran zat
TRIMESTER|Pembagian masa kehamilan per tiga bulan
PERSALINAN|Proses keluarnya bayi dari rahim
KONTRAKSI|Mengerutnya otot rahim saat melahirkan
SESAR|Operasi melahirkan melalui dinding perut
PREMATUR|Bayi yang lahir sebelum cukup bulan
SUNGSANG|Posisi janin dengan bokong di bawah
KEGUGURAN|Berakhirnya kehamilan sebelum janin mampu hidup
EKTOPIK|Kehamilan di luar rahim
LAKTASI|Masa menyusui
ASI|Makanan terbaik bagi bayi enam bulan pertama
MAMAE|Kelenjar susu disebut glandula ...
EKSKLUSIF|Pemberian ASI saja selama enam bulan disebut ASI ...
KEMBAR|Dua janin dalam satu kehamilan
KONTRASEPSI|Upaya mencegah kehamilan
KONDOM|Alat kontrasepsi berupa sarung karet
PIL|Kontrasepsi hormon yang diminum setiap hari
SUNTIK|Kontrasepsi hormon yang diberikan tiap satu atau tiga bulan
IMPLAN|Kontrasepsi hormon berbentuk batang kecil di bawah kulit lengan
SPIRAL|Nama umum alat kontrasepsi dalam rahim
IUD|Singkatan asing alat kontrasepsi dalam rahim
KALENDER|Kontrasepsi alami dengan menghitung masa subur
SPERMISIDA|Zat kimia pembunuh sperma
DIAFRAGMA|Alat kontrasepsi penutup mulut rahim
MANDUL|Keadaan tidak dapat memiliki keturunan
IMPOTENSI|Ketidakmampuan mempertahankan ereksi
INSEMINASI|Pemasukan sperma ke rahim dengan bantuan alat
VITRO|Bayi tabung dilakukan dengan fertilisasi in ...
TABUNG|Pembuahan di luar tubuh menghasilkan bayi ...
SIFILIS|Penyakit menular seksual yang disebut raja singa
HERPES|Penyakit kulit kelamin melepuh akibat virus HSV
HIV|Virus penyebab AIDS yang menular lewat hubungan seksual
KLAMIDIA|Penyakit menular seksual akibat Chlamydia trachomatis
KANDIDIASIS|Infeksi jamur Candida pada vagina
KEPUTIHAN|Keluarnya lendir dari vagina selain darah
KONDILOMA|Kutil kelamin
HPV|Virus penyebab kanker leher rahim
PAPSMEAR|Pemeriksaan sel leher rahim untuk mendeteksi kanker dini
MIOMA|Tumor jinak pada otot rahim
KISTA|Kantong berisi cairan yang dapat tumbuh di ovarium
ENDOMETRIO|Tumbuhnya jaringan dinding rahim di luar rahim disebut ...sis
KANKER|Pertumbuhan sel ganas yang dapat menyerang payudara
SADARI|Pemeriksaan payudara sendiri
HIPOGONAD|Kekurangan fungsi testis atau ovarium disebut ...isme
KRIPTORKI|Keadaan testis tidak turun ke kantongnya
ORKITIS|Radang pada testis
VARIKOKEL|Pelebaran pembuluh vena di dalam skrotum
HERNIA|Turunnya usus ke dalam kantong skrotum atau lipat paha
KROMOSOM|Penentu jenis kelamin bayi
AYAH|Orang tua yang spermanya menentukan jenis kelamin anak
HAPLOID|Jumlah kromosom pada sel sperma dan sel telur
DIPLOID|Jumlah kromosom pada zigot
KUMIS|Ciri kelamin sekunder laki-laki di atas bibir
JAKUN|Tonjolan di leher laki-laki setelah puber
SUARA|Ciri puber laki-laki adalah membesarnya ...
PINGGUL|Bagian tubuh perempuan yang melebar saat puber
PAYUDARA|Bagian tubuh perempuan yang membesar saat puber
MIMPI|Tanda puber pada laki-laki berupa keluarnya semen saat tidur disebut ... basah
HIGIENE|Kebersihan diri untuk menjaga organ reproduksi
USG|Alat pemantau janin dengan gelombang suara
FOLAT|Asam yang diperlukan ibu hamil untuk mencegah cacat saraf janin
ZATBESI|Mineral pencegah anemia pada ibu hamil (tulis tanpa spasi)
ANEMIA|Kekurangan darah yang sering dialami ibu hamil
ROKOK|Benda berasap yang membahayakan janin
RUBELA|Penyakit campak Jerman yang berbahaya bagi janin
PREEKLAMSIA|Tekanan darah tinggi pada kehamilan
SPERMATOGON|Sel induk sperma disebut ...ium
FERTIL|Keadaan subur
SUBUR|Masa di sekitar ovulasi disebut masa ...
KOITUS|Istilah ilmiah hubungan kelamin
SALPINGITIS|Radang pada tuba fallopi
SERVISITIS|Radang pada leher rahim
MASTITIS|Radang pada payudara
VAGINITIS|Radang pada vagina
BIDAN|Tenaga kesehatan yang membantu persalinan
BUKAAN|Pelebaran leher rahim menjelang melahirkan
NIFAS|Masa pemulihan sekitar enam minggu setelah melahirkan
LOKIA|Darah yang keluar pada masa nifas
AREOLA|Bagian berwarna gelap di sekitar puting
PUTING|Tempat keluarnya ASI
ALVEOLI|Kantong kecil penghasil susu di dalam payudara
MENTAL|Kesiapan jiwa sebelum menikah disebut kesiapan ...
GAMET|Istilah umum untuk sperma dan ovum
GONAD|Istilah umum untuk testis dan ovarium` },

  { id: 'imun', nama: 'Sistem pertahanan tubuh', ikon: '🛡️', soal: `
ANTIGEN|Zat asing yang memicu tanggapan kekebalan
ANTIBODI|Protein berbentuk Y yang mengikat zat asing
LEUKOSIT|Nama ilmiah sel darah putih
LIMFOSIT|Sel darah putih yang berperan dalam kekebalan spesifik
NEUTROFIL|Sel darah putih terbanyak yang memfagosit bakteri
EOSINOFIL|Sel darah putih yang melawan cacing parasit
BASOFIL|Sel darah putih yang paling sedikit dan melepaskan histamin
MONOSIT|Sel darah putih besar yang berkembang menjadi makrofag
MAKROFAG|Sel besar pemakan kuman di jaringan
FAGOSITOSIS|Proses sel menelan dan mencerna kuman
INFLAMASI|Peradangan
HISTAMIN|Zat yang melebarkan pembuluh darah saat peradangan dan alergi
MASTOSIT|Sel jaringan penghasil zat pemicu alergi
DEMAM|Kenaikan suhu tubuh yang membantu melawan infeksi
PIROGEN|Zat yang merangsang naiknya suhu tubuh
NANAH|Cairan berisi sel darah putih dan bakteri yang mati
KULIT|Pertahanan fisik terluar tubuh
LENDIR|Cairan kental di saluran napas yang menjebak kuman
LISOZIM|Enzim perusak dinding bakteri di air mata dan air liur
INTERFERON|Protein yang dilepaskan sel yang terinfeksi virus
KOMPLEMEN|Kelompok protein plasma yang membantu melubangi sel bakteri
TIMUS|Organ tempat pematangan limfosit T
SUMSUM|Tempat pembentukan dan pematangan limfosit B, yaitu ... tulang
LIMPA|Organ limfatik terbesar yang menyaring darah
TONSIL|Nama ilmiah amandel
HUMORAL|Kekebalan yang diperantarai antibodi
SELULER|Kekebalan yang diperantarai sel T
PLASMA|Sel hasil perkembangan sel B yang menghasilkan antibodi
MEMORI|Sel yang mengingat kuman yang pernah menyerang
SITOTOKSIK|Sel T yang membunuh sel terinfeksi
HELPER|Sel T yang membantu mengaktifkan sel imun lain
VAKSIN|Bahan berisi kuman yang dilemahkan untuk membentuk kekebalan
IMUNISASI|Pemberian kekebalan secara sengaja
AKTIF|Kekebalan yang dibentuk sendiri oleh tubuh
PASIF|Kekebalan yang diperoleh dari antibodi jadi, misalnya dari ASI
SERUM|Cairan berisi antibodi siap pakai, misalnya untuk gigitan ular
JENNER|Dokter Inggris perintis vaksin cacar
ALERGI|Reaksi berlebihan terhadap zat yang umumnya tidak berbahaya
ALERGEN|Zat pemicu alergi
AUTOIMUN|Penyakit ketika kekebalan menyerang tubuh sendiri
LUPUS|Penyakit autoimun dengan ruam berbentuk kupu-kupu di wajah
HIV|Virus yang menyerang sel T helper
AIDS|Kumpulan gejala akibat rusaknya kekebalan oleh HIV
AGLUTINASI|Penggumpalan kuman oleh antibodi
IMUNOLOGI|Ilmu yang mempelajari kekebalan tubuh
IMUNITAS|Kemampuan tubuh melawan penyakit
NONSPESIFIK|Pertahanan tubuh bawaan yang tidak membedakan jenis kuman
SPESIFIK|Pertahanan tubuh yang mengenali jenis kuman tertentu
BAWAAN|Kekebalan yang dimiliki sejak lahir
ADAPTIF|Kekebalan yang terbentuk setelah terpapar kuman
KERATIN|Protein kulit yang sulit ditembus kuman
SEBUM|Minyak kulit yang menghambat pertumbuhan bakteri
KERINGAT|Cairan kulit yang mengandung garam dan asam penghambat kuman
MUKOSA|Selaput lendir yang melapisi saluran napas dan pencernaan
SILIA|Rambut getar penyapu kuman di saluran napas
SALIVA|Air liur yang mengandung lisozim
AIRMATA|Cairan pembersih permukaan bola mata (tulis tanpa spasi)
LAMBUNG|Organ yang asamnya membunuh kuman pada makanan
KLORIDA|Asam lambung yang membunuh bakteri adalah asam ...
BATUK|Refleks mengeluarkan kuman dari tenggorokan
BERSIN|Refleks mengeluarkan kuman dari hidung
FLORA|Bakteri baik penghuni tubuh disebut ... normal
KUKU|Bagian jari yang harus dipotong agar tidak menjadi sarang kuman
GRANULOSIT|Kelompok sel darah putih yang sitoplasmanya berbutir
AGRANULOSIT|Kelompok sel darah putih tanpa butiran
DENDRITIK|Sel penyaji antigen yang bercabang-cabang
KILLER|Sel pembunuh alami disebut natural ... cell
PERFORIN|Protein pembuat lubang pada sel sasaran
GRANZIM|Enzim sel T pembunuh yang memicu kematian sel sasaran
FAGOSIT|Sebutan sel yang mampu menelan kuman
FAGOSOM|Vakuola berisi kuman di dalam makrofag
LISOSOM|Organel yang mencerna kuman di dalam makrofag
KEMOTAKSIS|Gerak sel darah putih menuju zat kimia di tempat infeksi
DIAPEDESIS|Keluarnya sel darah putih menembus dinding kapiler
OPSONISASI|Pelapisan kuman agar mudah ditelan fagosit
BENGKAK|Tanda peradangan karena cairan keluar ke jaringan
MERAH|Warna kulit di daerah yang meradang
PANAS|Kenaikan suhu setempat pada daerah yang meradang
NYERI|Rasa sakit sebagai tanda peradangan
RUBOR|Istilah Latin kemerahan pada peradangan
KALOR|Istilah Latin panas pada peradangan
DOLOR|Istilah Latin nyeri pada peradangan
TUMOR|Istilah Latin bengkak pada peradangan
SITOKIN|Protein sinyal antarsel imun
INTERLEUKIN|Protein sinyal antarleukosit yang disingkat IL
PROPERDIN|Protein plasma yang membantu sistem komplemen
EPITOP|Bagian antigen yang dikenali antibodi
HAPTEN|Molekul kecil yang menjadi antigen bila terikat protein
PARATOP|Bagian antibodi yang mengikat epitop
IMUNO|Antibodi disebut juga ...globulin
GLOBULIN|Golongan protein plasma penyusun antibodi
IGG|Antibodi terbanyak dalam darah yang dapat menembus plasenta
IGA|Antibodi di dalam ASI, air liur, dan air mata
IGM|Antibodi yang pertama dibentuk saat infeksi
IGE|Antibodi yang berperan dalam alergi
IGD|Antibodi di permukaan sel B yang membantu aktivasinya
NETRALISASI|Penutupan bagian aktif virus oleh antibodi
PRESIPITASI|Pengendapan antigen terlarut oleh antibodi
LISIS|Pecahnya sel kuman
RANTAI|Antibodi tersusun atas ... berat dan ringan
VARIABEL|Bagian ujung antibodi yang berbeda-beda disebut daerah ...
KLON|Kumpulan limfosit identik hasil perbanyakan satu sel
SUPRESOR|Sel T yang menghentikan respons imun
PRIMER|Respons imun saat pertama kali terpapar antigen
SEKUNDER|Respons imun yang lebih cepat pada paparan berikutnya
RESEPTOR|Protein pengenal antigen pada permukaan limfosit
LIMFONODUS|Nama ilmiah kelenjar getah bening
NODUS|Kelenjar getah bening disebut ... limfa
PEYER|Jaringan limfatik di usus halus disebut plak ...
APENDIKS|Umbai cacing yang mengandung jaringan limfatik
ADENOID|Jaringan limfatik di belakang rongga hidung
LIMFE|Cairan bening yang mengalir di pembuluh getah bening
LEHER|Tempat kelenjar getah bening yang mudah teraba saat sakit tenggorokan
KETIAK|Tempat kelenjar getah bening di pangkal lengan
ALAMI|Kekebalan aktif setelah sembuh dari sakit disebut aktif ...
BUATAN|Kekebalan aktif setelah divaksin disebut aktif ...
KOLOSTRUM|ASI pertama yang memberi kekebalan pasif pada bayi
PLASENTA|Jalan antibodi ibu menuju janin
PASTEUR|Louis ..., penemu vaksin rabies
RABIES|Penyakit anjing gila yang dicegah dengan VAR
CACAR|Penyakit yang telah dimusnahkan di dunia berkat vaksin
POLIO|Penyakit lumpuh layu yang dicegah dengan vaksin tetes
CAMPAK|Penyakit ruam merah yang dicegah imunisasi pada anak
BCG|Vaksin untuk mencegah tuberkulosis
DPT|Vaksin gabungan difteri, pertusis, dan tetanus
HEPATITIS|Radang hati yang jenis B-nya dicegah dengan vaksin sejak lahir
RUBELA|Penyakit yang dicegah bersama campak melalui vaksin MR
HPV|Vaksin pencegah kanker leher rahim
TETANUS|Penyakit kejang yang dicegah dengan vaksin TT
MENINGITIS|Penyakit yang vaksinnya diwajibkan bagi jemaah haji
COVID|Pandemi mulai 2020 yang memicu vaksinasi massal di dunia
TOKSOID|Vaksin dari racun bakteri yang dilemahkan
ATENUASI|Pelemahan kuman untuk pembuatan vaksin
MRNA|Jenis vaksin yang membawa kode protein virus
BOOSTER|Dosis vaksin penguat
SUNTIKAN|Cara umum pemberian vaksin
KEBAL|Keadaan tubuh yang tahan terhadap penyakit
POSYANDU|Tempat imunisasi balita di desa atau kelurahan
KAWANAN|Perlindungan masyarakat karena banyak yang divaksin disebut kekebalan ...
BISA|Racun ular yang dilawan dengan serum
KUDA|Hewan yang sering dipakai menghasilkan serum
ELISA|Tes laboratorium untuk mendeteksi antibodi HIV
RETROVIRUS|Kelompok virus tempat HIV berada
RNA|Materi genetik HIV
ODHA|Singkatan orang dengan HIV
ARV|Singkatan obat antiretroviral
JARUM|Alat suntik yang bila dipakai bergantian dapat menularkan HIV
DARAH|Cairan tubuh yang dapat menularkan HIV saat transfusi
OPORTUNIS|Infeksi yang muncul saat kekebalan lemah disebut infeksi ...
SCID|Kelainan bawaan tanpa kekebalan yang dikenal lewat anak dalam gelembung
SARKOMA|Kanker kulit pada penderita AIDS disebut ... Kaposi
DEBU|Alergen yang berasal dari rumah dan mengandung tungau
TUNGAU|Hewan kecil di kasur yang memicu alergi
SERBUKSARI|Alergen dari bunga (tulis tanpa spasi)
UDANG|Makanan laut yang sering memicu alergi
KACANG|Biji-bijian polong yang sering memicu alergi
SUSU|Minuman sapi yang dapat memicu alergi pada bayi
URTIKARIA|Nama ilmiah biduran
BIDURAN|Bentol gatal pada kulit karena alergi
GATAL|Rasa pada kulit akibat pelepasan histamin
ASMA|Penyempitan saluran napas yang dapat dipicu alergi
EKSEM|Radang kulit kering dan gatal karena alergi
RINITIS|Pilek alergi disebut ... alergi
ANAFILAKSIS|Reaksi alergi berat yang mengancam jiwa
ADRENALIN|Obat suntik darurat untuk syok alergi
CTM|Obat alergi yang menyebabkan kantuk
SENSITISASI|Paparan pertama yang membuat tubuh peka terhadap alergen
REMATOID|Autoimun yang menyerang sendi disebut artritis ...
MIASTENIA|Autoimun yang melemahkan otot disebut ... gravis
GRAVES|Autoimun yang membuat kelenjar tiroid terlalu aktif disebut penyakit ...
HASHIMOTO|Autoimun yang merusak kelenjar tiroid disebut penyakit ...
MULTIPEL|Autoimun yang merusak selubung mielin disebut sklerosis ...
DIABETES|Autoimun yang merusak sel beta pankreas menyebabkan ... tipe 1
ADDISON|Autoimun yang merusak kelenjar adrenal disebut penyakit ...
PSORIASIS|Autoimun yang membuat kulit bersisik tebal
VITILIGO|Autoimun yang menimbulkan bercak putih kehilangan pigmen
CELIAC|Autoimun usus yang dipicu gluten disebut penyakit ...
KORTIKO|Obat penekan peradangan disebut ...steroid
CANGKOK|Pemindahan organ yang dapat ditolak sistem imun
PENOLAKAN|Reaksi tubuh terhadap organ asing dari donor
DONOR|Orang yang memberikan organnya
HLA|Protein penanda jaringan yang dicocokkan sebelum cangkok organ
GOLONGAN|ABO adalah sistem ... darah yang memakai antigen
RHESUS|Antigen pada darah yang dapat menimbulkan eritroblastosis janin
STRES|Tekanan pikiran yang menurunkan kekebalan
TIDUR|Istirahat malam yang menjaga kekebalan
OLAHRAGA|Kegiatan fisik teratur yang meningkatkan daya tahan
GIZI|Zat makanan yang diperlukan untuk menjaga kekebalan
VITAMIN|Zat seperti C dan E yang membantu daya tahan tubuh
SENG|Mineral Zn yang membantu kerja sistem imun
SABUN|Bahan untuk mencuci tangan agar kuman hilang
MASKER|Penutup hidung dan mulut untuk mencegah penularan
VIRUS|Penyebab infeksi yang dilawan sel T sitotoksik
BAKTERI|Penyebab infeksi yang banyak ditelan neutrofil
JAMUR|Patogen penyebab panu dan kurap
CACING|Parasit yang dilawan eosinofil
PATOGEN|Mikroorganisme penyebab penyakit
INFEKSI|Masuk dan berkembangnya kuman di dalam tubuh
INKUBASI|Masa sejak kuman masuk sampai gejala muncul
KANKER|Sel ganas yang juga dilawan sel natural killer` },

  { id: 'koordinasi', nama: 'Sistem koordinasi & endokrin', ikon: '🧠', soal: `
NEURON|Sel saraf
DENDRIT|Bagian sel saraf yang menerima rangsang
AKSON|Bagian sel saraf yang mengirim impuls menjauhi badan sel
MIELIN|Selubung lemak yang mempercepat hantaran impuls
RANVIER|Bagian akson yang tidak terbungkus selubung disebut nodus ...
SCHWANN|Sel pembentuk selubung pada saraf tepi
SINAPSIS|Celah pertemuan antarsel saraf
ASETILKOLIN|Neurotransmiter yang merangsang kontraksi otot rangka
IMPULS|Sinyal listrik yang dihantarkan sel saraf
SENSORIK|Saraf yang membawa rangsang dari indra ke pusat saraf
MOTORIK|Saraf yang membawa perintah ke otot atau kelenjar
INTERNEURON|Sel saraf penghubung di pusat saraf
REFLEKS|Gerak cepat tanpa disadari
SEREBRUM|Nama ilmiah otak besar
SEREBELUM|Nama ilmiah otak kecil, pengatur keseimbangan
HIPOTALAMUS|Bagian otak pengatur suhu tubuh, lapar, dan haus
MENINGES|Selaput pelindung otak dan sumsum tulang belakang
SIMPATIK|Saraf otonom yang mempercepat denyut jantung
OTONOM|Sistem saraf tak sadar
VAGUS|Saraf kranial kesepuluh yang menuju jantung dan lambung
RETINA|Lapisan mata yang mengandung fotoreseptor
KORNEA|Lapisan bening terdepan pada mata
IRIS|Bagian mata yang memberi warna dan mengatur lebar pupil
KOKLEA|Rumah siput di telinga dalam
HORMON|Zat pengatur yang diedarkan melalui darah
ENDOKRIN|Kelenjar yang tidak memiliki saluran
HIPOFISIS|Kelenjar yang dijuluki master of glands
TIROID|Kelenjar gondok di leher
TIROKSIN|Hormon pengatur laju metabolisme yang memerlukan iodium
PARATIROID|Kelenjar pengatur kadar kalsium darah
ADRENAL|Kelenjar anak ginjal
ADRENALIN|Hormon yang meningkat saat takut atau terkejut
KORTISOL|Hormon stres dari korteks anak ginjal
PANKREAS|Kelenjar yang memiliki pulau Langerhans
INSULIN|Hormon penurun kadar gula darah
GLUKAGON|Hormon penaik kadar gula darah
MELATONIN|Hormon pengatur siklus tidur
PINEAL|Kelenjar kecil di otak penghasil melatonin
DIABETES|Penyakit akibat gangguan insulin sehingga gula darah tinggi
GONDOK|Pembengkakan leher akibat kekurangan iodium
GIGANTISME|Pertumbuhan raksasa akibat kelebihan hormon pertumbuhan sejak anak-anak
AKROMEGALI|Membesarnya tangan dan wajah akibat kelebihan hormon pertumbuhan saat dewasa
EPILEPSI|Gangguan listrik otak yang menimbulkan kejang berulang
PARKINSON|Penyakit tremor akibat kekurangan dopamin
SARAF|Sistem yang mengatur tubuh dengan impuls listrik
SOMA|Nama ilmiah badan sel saraf
NISSL|Butiran pensintesis protein di badan sel saraf disebut badan ...
NEUROGLIA|Sel penyokong neuron
GLIA|Sel penunjang yang memberi makan neuron
ASTROSIT|Sel penyokong berbentuk bintang di otak
MIKROGLIA|Sel fagosit di sistem saraf pusat
NEURIT|Nama lain akson
NEURILEMA|Selaput terluar sel Schwann
TERMINAL|Ujung akson disebut akson ...
VESIKEL|Kantong berisi neurotransmiter di ujung akson
DOPAMIN|Neurotransmiter yang berkurang pada penyakit Parkinson
SEROTONIN|Neurotransmiter pengatur suasana hati
ENDORFIN|Zat pereda nyeri alami dari otak
GABA|Neurotransmiter penghambat utama di otak
NATRIUM|Ion yang masuk ke akson saat depolarisasi
KALIUM|Ion yang keluar dari akson saat repolarisasi
KALSIUM|Ion yang memicu pelepasan neurotransmiter
POLARISASI|Keadaan membran saraf saat istirahat
REFRAKTER|Masa ketika saraf belum dapat dirangsang lagi
SALTATORI|Hantaran impuls yang meloncat antarnodus
AMBANG|Rangsang terkecil yang menimbulkan impuls disebut rangsang ...
AFEREN|Nama lain saraf sensorik
EFEREN|Nama lain saraf motorik
KONEKTOR|Nama lain neuron penghubung
UNIPOLAR|Neuron dengan satu juluran dari badan sel
BIPOLAR|Neuron dengan dua juluran, contohnya di retina
MULTIPOLAR|Neuron dengan banyak dendrit
GANGLION|Kumpulan badan sel saraf di luar pusat saraf
PUSAT|Otak dan sumsum tulang belakang termasuk saraf ...
TEPI|Saraf kranial dan spinal termasuk saraf ...
KRANIAL|Dua belas pasang saraf yang keluar dari otak
SPINAL|Tiga puluh satu pasang saraf dari sumsum tulang belakang
OTAK|Pusat kendali tubuh yang dilindungi tengkorak
DURAMATER|Selaput otak terluar yang tebal
ARAKNOID|Selaput otak yang mirip sarang laba-laba
PIAMATER|Selaput otak terdalam yang penuh pembuluh darah
KORTEKS|Lapisan luar otak besar
HEMISFER|Belahan otak besar
KALOSUM|Penghubung dua belahan otak disebut korpus ...
FRONTAL|Lobus otak di dahi, pusat berpikir dan gerak sadar
PARIETAL|Lobus otak pusat rasa sentuhan
TEMPORAL|Lobus otak pusat pendengaran
OKSIPITAL|Lobus otak bagian belakang, pusat penglihatan
BROCA|Daerah otak yang mengatur kemampuan berbicara
WERNICKE|Daerah otak untuk memahami bahasa
TALAMUS|Bagian otak penerus rangsang indra selain bau
PONS|Jembatan Varol di batang otak
MEDULA|Pusat pengatur denyut jantung dan napas disebut ... oblongata
OBLONGATA|Medula ... mengatur pernapasan dan denyut jantung
HIPOKAMPUS|Bagian otak pembentuk ingatan
AMIGDALA|Bagian otak pengatur emosi takut
LIMBIK|Sistem otak pengatur emosi
KELABU|Warna bagian otak yang berisi badan sel saraf
PUTIH|Warna bagian otak yang berisi akson bermielin
DORSAL|Akar saraf spinal tempat masuknya impuls sensorik
VENTRAL|Akar saraf spinal tempat keluarnya impuls motorik
LUTUT|Bagian tubuh yang diketuk pada uji refleks patela
PATELA|Refleks ... diuji dengan mengetuk bawah tempurung lutut
SOMATIK|Sistem saraf sadar
KONSTRIKSI|Pengecilan pupil
DILATASI|Pelebaran pupil
MATA|Indra penglihat
SKLERA|Lapisan putih pelindung mata
KOROID|Lapisan mata yang kaya pembuluh darah
PUPIL|Celah tempat masuknya cahaya ke mata
LENSA|Bagian mata yang memfokuskan bayangan
AKOMODASI|Kemampuan lensa mata menebal dan menipis
SILIARIS|Otot pengatur kecembungan lensa mata
VITREUS|Cairan bening seperti gel di bola mata disebut humor ...
BATANG|Sel fotoreseptor untuk cahaya redup
KERUCUT|Sel fotoreseptor untuk membedakan warna
RODOPSIN|Pigmen peka cahaya pada sel batang
FOVEA|Bagian retina dengan penglihatan paling tajam
BUTA|Bagian retina tanpa fotoreseptor disebut bintik ...
OPTIK|Saraf penglihatan disebut saraf ...
KELOPAK|Penutup dan pelindung bola mata
LAKRIMAL|Kelenjar penghasil air mata
MIOPIA|Rabun jauh
PRESBIOPIA|Mata tua
SILINDRIS|Lensa untuk mata astigmatis
CEKUNG|Lensa kacamata bagi penderita rabun jauh
CEMBUNG|Lensa kacamata bagi penderita rabun dekat
KATARAK|Kekeruhan lensa mata
GLAUKOMA|Penyakit mata karena tekanan bola mata tinggi
KONJUNGTIVA|Selaput bening pelapis kelopak dan bagian putih mata
RABUN|Kekurangan vitamin A menyebabkan ... senja
TELINGA|Indra pendengar
AURIKULA|Nama ilmiah daun telinga
TIMPANI|Gendang telinga disebut membran ...
MALEUS|Tulang martil
INKUS|Tulang landasan
STAPES|Tulang sanggurdi, tulang terkecil tubuh
EUSTACHIUS|Saluran penghubung telinga tengah dan tenggorokan
CORTI|Organ berisi reseptor suara di koklea
VESTIBULUM|Bagian telinga dalam untuk keseimbangan
OTOLIT|Butiran kapur di telinga dalam yang membantu keseimbangan
SERUMEN|Kotoran telinga
OTITIS|Radang telinga
TULI|Kehilangan kemampuan mendengar
HIDUNG|Indra pembau
OLFAKTORI|Saraf pembau disebut saraf ...
ANOSMIA|Kehilangan kemampuan membau
LIDAH|Indra pengecap
PAPILA|Tonjolan di permukaan lidah
MANIS|Rasa yang dikecap saat makan gula
PAHIT|Rasa yang dikecap saat minum jamu
UMAMI|Rasa gurih yang dikecap lidah
KULIT|Indra peraba
MEISSNER|Reseptor sentuhan ringan pada kulit
PACINI|Reseptor tekanan dalam pada kulit
RUFFINI|Reseptor panas pada kulit
KRAUSE|Reseptor dingin pada kulit
MERKEL|Reseptor sentuhan di epidermis disebut cakram ...
RESEPTOR|Bagian yang menerima rangsang
EFEKTOR|Otot atau kelenjar yang menanggapi impuls
PITUITARI|Nama lain hipofisis
TSH|Hormon hipofisis yang merangsang tiroid
ACTH|Hormon hipofisis yang merangsang korteks adrenal
FSH|Hormon hipofisis yang merangsang folikel ovarium
PROLAKTIN|Hormon hipofisis perangsang produksi ASI
OKSITOSIN|Hormon neurohipofisis perangsang kontraksi rahim
VASOPRESIN|Nama lain hormon antidiuretik
KALSITONIN|Hormon tiroid penurun kadar kalsium darah
PARATHORMON|Hormon penaik kadar kalsium darah
IODIUM|Mineral pada garam dapur untuk membuat hormon tiroid
KRETINISME|Kekerdilan karena kekurangan hormon tiroid sejak bayi
MIKSEDEMA|Kekurangan hormon tiroid pada orang dewasa
BASEDOW|Kelebihan hormon tiroid disebut penyakit ...
ALDOSTERON|Hormon adrenal pengatur natrium
LANGERHANS|Pulau penghasil insulin di pankreas
ALFA|Sel pankreas penghasil glukagon
BETA|Sel pankreas penghasil insulin
GLIKOGEN|Bentuk simpanan glukosa di hati
TIMUS|Kelenjar di dada penghasil timosin
TIMOSIN|Hormon yang membantu pematangan limfosit T
TESTOSTERON|Hormon kelamin pria dari testis
ESTROGEN|Hormon kelamin wanita dari ovarium
GASTRIN|Hormon perangsang getah lambung
SEKRETIN|Hormon usus perangsang pankreas mengeluarkan getah basa
KERDIL|Akibat kekurangan hormon pertumbuhan pada anak
CUSHING|Kelebihan hormon kortisol menyebabkan sindrom ...
ADDISON|Kekurangan hormon korteks adrenal menyebabkan penyakit ...
INSIPIDUS|Kekurangan ADH menyebabkan diabetes ...
MELITUS|Kencing manis disebut diabetes ...
TETANI|Kejang otot karena kekurangan parathormon
ALZHEIMER|Penyakit pikun akibat kerusakan otak
STROKE|Kelumpuhan akibat gangguan pembuluh darah otak
MENINGITIS|Radang selaput otak
ENSEFALITIS|Radang otak
NEURITIS|Radang saraf
AMNESIA|Hilang ingatan
VERTIGO|Pusing berputar
MIGREN|Sakit kepala sebelah
TRANSEKSI|Kerusakan sumsum tulang belakang sehingga bagian bawah tubuh lumpuh
INSOMNIA|Kesulitan tidur` },

  { id: 'ekskresi', nama: 'Sistem ekskresi', ikon: '💧', soal: `
GINJAL|Organ berbentuk kacang yang menyaring darah
NEFRON|Satuan fungsional terkecil penyaring darah
KORTEKS|Bagian luar ginjal
MEDULA|Bagian dalam ginjal
PELVIS|Rongga penampung urine di dalam ginjal
GLOMERULUS|Gulungan kapiler tempat filtrasi darah
BOWMAN|Kapsul yang membungkus glomerulus
HENLE|Lengkung di antara tubulus proksimal dan distal
PROKSIMAL|Tubulus kontortus yang paling dekat dengan glomerulus
DISTAL|Tubulus kontortus tempat augmentasi
FILTRASI|Tahap penyaringan darah
REABSORPSI|Tahap penyerapan kembali zat yang masih berguna
AUGMENTASI|Tahap penambahan zat sisa ke dalam tubulus
URETER|Saluran dari ginjal ke kandung kemih
URETRA|Saluran pembuangan urine dari kandung kemih ke luar tubuh
VESIKA|Kandung kemih disebut ... urinaria
URINE|Cairan sisa yang dihasilkan ginjal
UREA|Zat sisa utama yang dibentuk hati dari amonia
AMONIA|Zat beracun hasil perombakan asam amino
KREATININ|Zat sisa metabolisme otot, penanda fungsi ginjal
ALDOSTERON|Hormon yang meningkatkan penyerapan kembali natrium
ADH|Singkatan hormon antidiuretik
DIURESIS|Peningkatan pengeluaran urine
KULIT|Organ ekskresi yang mengeluarkan keringat
KERINGAT|Cairan yang membantu mendinginkan tubuh
EPIDERMIS|Lapisan terluar kulit
DERMIS|Lapisan kulit tempat kelenjar keringat berada
MELANIN|Pigmen yang memberi warna kulit
SEBASEA|Kelenjar minyak pada kulit
PORI|Lubang kecil tempat keluarnya keringat
HATI|Organ penghasil empedu dan urea
EMPEDU|Cairan kehijauan hasil perombakan sel darah merah
BILIRUBIN|Pigmen kuning dari perombakan hemoglobin
UROBILIN|Zat warna kuning pada urine
HEPATITIS|Peradangan pada hati
SIROSIS|Pengerasan hati akibat terbentuknya jaringan parut
DIALISIS|Cuci darah
NEFRITIS|Peradangan pada nefron
ALBUMINURIA|Adanya protein di dalam urine
GLUKOSURIA|Adanya gula di dalam urine
HEMATURIA|Adanya darah di dalam urine
ANURIA|Kegagalan ginjal menghasilkan urine
UREMIA|Penumpukan urea di dalam darah
GOUT|Penyakit asam urat pada persendian
JERAWAT|Gangguan kulit akibat tersumbatnya kelenjar minyak
BIANG|Ruam gatal akibat tersumbatnya kelenjar keringat disebut ... keringat
EKSKRESI|Pengeluaran zat sisa metabolisme
SEKRESI|Pengeluaran zat yang masih berguna oleh kelenjar
DEFEKASI|Pengeluaran sisa pencernaan melalui anus
REN|Nama Latin ginjal
KAPSULA|Selaput pembungkus ginjal disebut ... renalis
RENALIS|Arteri yang membawa darah ke ginjal adalah arteri ...
HILUS|Lekukan ginjal tempat masuknya pembuluh darah
PIRAMIDA|Bangunan berbentuk kerucut di medula ginjal
KALIKS|Saluran penampung urine sebelum pelvis renalis
MALPIGHI|Badan ... terdiri atas glomerulus dan kapsul Bowman
AFEREN|Arteriol yang membawa darah masuk ke glomerulus
EFEREN|Arteriol yang membawa darah keluar dari glomerulus
PODOSIT|Sel berkaki pada kapsul Bowman
KONTORTUS|Tubulus berliku di nefron disebut tubulus ...
KOLEKTIVUS|Tubulus pengumpul disebut tubulus ...
DESENDEN|Lengkung Henle bagian menurun
ASENDEN|Lengkung Henle bagian menaik
VILI|Tonjolan halus sel tubulus proksimal disebut mikro...
PRIMER|Urine hasil filtrasi disebut urine ...
SEKUNDER|Urine hasil reabsorpsi disebut urine ...
GLUKOSA|Zat gula yang normalnya diserap kembali seluruhnya
AMINO|Asam penyusun protein yang diserap kembali di tubulus proksimal
NATRIUM|Ion garam yang diserap kembali di bawah pengaruh aldosteron
AIR|Zat terbanyak di dalam urine
OSMOSIS|Cara air diserap kembali di tubulus
HIDROGEN|Ion yang dibuang ginjal untuk mengatur pH darah
KALIUM|Ion yang dibuang tubulus bersama ion hidrogen
PROTEIN|Zat bermolekul besar yang normalnya tidak ada dalam urine
RENIN|Enzim ginjal yang membantu menaikkan tekanan darah
ANGIOTENSIN|Zat penyempit pembuluh yang terbentuk karena renin
ERITRO|Hormon ginjal pemicu sel darah merah adalah ...poietin
HIPOFISIS|Kelenjar yang melepaskan ADH ke dalam darah
DINGIN|Suhu udara yang membuat kita sering buang air kecil
PANAS|Suhu udara yang membuat banyak berkeringat
KAFEIN|Zat dalam kopi yang meningkatkan produksi urine
DIURETIK|Obat yang memperbanyak pengeluaran urine
MIKSI|Istilah ilmiah buang air kecil
SFINGTER|Otot cincin penutup kandung kemih
KEMIH|Penampung urine sementara disebut kandung ...
KUNING|Warna normal urine
PESING|Bau khas urine yang didiamkan
BIURET|Larutan penguji protein dalam urine
MERAHBATA|Warna hasil positif kuat uji Benedict (tulis tanpa spasi)
UNGU|Warna hasil positif uji Biuret
NESSLER|Larutan penguji amonia dalam urine
URAT|Asam hasil perombakan purin
PURIN|Zat dalam jeroan yang menaikkan asam urat
ORNITIN|Siklus pembentukan urea di hati disebut siklus ...
ARGININ|Asam amino yang diuraikan menjadi urea dan ornitin
ARGINASE|Enzim hati pengurai arginin
DEAMINASI|Pelepasan gugus amino dari asam amino
HEPAR|Nama Latin hati
HEPATOSIT|Sel hati
KUPFFER|Sel hati yang merombak eritrosit tua
LOBULUS|Satuan struktural hati
PORTA|Vena yang membawa darah dari usus ke hati adalah vena ... hepatika
BILIVERDIN|Pigmen hijau hasil perombakan heme
STERKOBILIN|Zat warna pada feses
HEMOGLOBIN|Zat eritrosit yang dirombak menjadi bilirubin
HEMIN|Bagian hemoglobin yang diubah menjadi zat warna empedu
FERITIN|Bentuk simpanan besi di hati
GLIKOGEN|Cadangan gula yang disimpan di hati
DUODENUM|Bagian usus tempat empedu disalurkan
KANTONG|Tempat penyimpanan cairan hijau di bawah hati disebut ... empedu
LEMAK|Zat makanan yang diemulsikan empedu
RACUN|Zat yang ditawarkan oleh hati
KATALASE|Enzim hati pengurai hidrogen peroksida
IKTERUS|Nama ilmiah penyakit kuning
KORNEUM|Lapisan kulit mati terluar disebut stratum ...
GRANULOSUM|Lapisan epidermis yang berbutir disebut stratum ...
LUSIDUM|Lapisan bening pada telapak kaki disebut stratum ...
SPINOSUM|Lapisan epidermis bertaju disebut stratum ...
BASALE|Lapisan epidermis terbawah yang aktif membelah disebut stratum ...
MELANOSIT|Sel pembentuk pigmen kulit
HIPODERMIS|Lapisan lemak di bawah dermis
ADIPOSA|Jaringan lemak di bawah kulit disebut jaringan ...
SUDORIFERA|Kelenjar keringat disebut kelenjar ...
EKRIN|Kelenjar keringat yang tersebar di seluruh tubuh
APOKRIN|Kelenjar keringat di ketiak
FOLIKEL|Kantong tempat tumbuhnya rambut
SEBUM|Minyak yang dihasilkan kelenjar kulit
KERATIN|Protein penyusun lapisan tanduk
KOLAGEN|Protein penguat jaringan dermis
RAMBUT|Struktur kulit yang tegak saat kita merinding
EREKTOR|Otot penegak rambut disebut otot ... pili
KUKU|Lempeng tanduk pada ujung jari
GARAM|Zat yang membuat keringat terasa asin
HIPOTALAMUS|Bagian otak pengatur suhu yang merangsang pengeluaran keringat
VITAMIND|Zat yang dibentuk kulit dengan bantuan sinar matahari (tulis tanpa spasi)
KAPILER|Pembuluh darah halus di sekitar kelenjar keringat
ALVEOLUS|Tempat karbon dioksida keluar dari darah
KARBON|Gas sisa pernapasan adalah ... dioksida
UAP|Air dikeluarkan paru-paru dalam bentuk ...
EMBUN|Titik air pada kaca yang diembusi napas
KAPUR|Air ... menjadi keruh bila ditiup napas
URINALISIS|Pemeriksaan laboratorium terhadap urine
SISTITIS|Radang kandung kemih
URETRITIS|Radang saluran kencing bagian luar
GAGAL|Hilangnya fungsi organ penyaring darah disebut ... ginjal
DONOR|Pemberi ginjal pada transplantasi
CANGKOK|Penggantian ginjal rusak dengan ginjal sehat
BATU|Endapan kalsium oksalat di ginjal disebut ... ginjal
OKSALAT|Senyawa kalsium ... sering membentuk batu ginjal
LITOTRIPSI|Pemecahan batu ginjal dengan gelombang kejut
POLIURIA|Pengeluaran urine yang berlebihan
OLIGURIA|Produksi urine yang sangat sedikit
ENURESIS|Mengompol
NOKTURIA|Sering buang air kecil pada malam hari
INKONTINEN|Ketidakmampuan menahan kencing disebut ...sia
EDEMA|Pembengkakan jaringan karena penumpukan cairan
INSIPIDUS|Diabetes karena kekurangan ADH
MELITUS|Diabetes dengan gula di dalam urine
KETONURIA|Adanya senyawa keton dalam urine
NEFROLOGI|Ilmu tentang ginjal
UROLOGI|Cabang kedokteran tentang saluran kemih
ALBINO|Orang yang kulitnya tidak memiliki pigmen
KUDIS|Penyakit kulit gatal akibat tungau
EKSEM|Radang kulit yang kering dan gatal
BISUL|Radang bernanah pada folikel rambut
PANU|Bercak putih pada kulit akibat jamur
KURAP|Bercak melingkar pada kulit akibat jamur
PSORIASIS|Kulit menebal dan bersisik keperakan
DERMATITIS|Istilah umum radang kulit
ANHIDROSIS|Ketidakmampuan mengeluarkan keringat
LUKA|Kerusakan kulit yang membuka jalan masuk kuman
MELANOMA|Kanker kulit yang berasal dari sel pigmen
HEPATOMA|Kanker hati
ALKOHOL|Minuman keras yang merusak hati
PERLEMAKAN|Penumpukan lipid di hati disebut ... hati
KOLESTEROL|Lemak penyusun batu empedu
NEFRIDIA|Alat ekskresi cacing tanah
API|Alat ekskresi planaria adalah sel ...
HIJAU|Alat ekskresi udang adalah kelenjar ...
INSANG|Organ ikan yang membuang amonia
KLOAKA|Lubang bersama untuk urine, feses, dan telur pada burung
MESONEFROS|Tipe ginjal pada ikan dan amfibi dewasa
METANEFROS|Tipe ginjal pada mamalia
KONTRAKTIL|Vakuola pengatur air pada Amoeba
SERANGGA|Hewan yang mengeluarkan zat sisa lewat pembuluh Malpighi
BURUNG|Hewan yang membuang nitrogen berupa asam urat berwarna putih
AMONOTELIK|Sebutan hewan yang membuang amonia
UREOTELIK|Sebutan hewan yang membuang urea
URIKOTELIK|Sebutan hewan yang membuang asam urat
HOMEOSTASIS|Kemampuan tubuh menjaga keseimbangan keadaan dalam
DEHIDRASI|Kekurangan cairan tubuh
MINUM|Kebiasaan ... air cukup mencegah batu ginjal
DUA|Jumlah ginjal pada manusia normal
PINGGANG|Letak ginjal di tubuh bagian belakang
KANAN|Letak hati di rongga perut sebelah ... atas
BENEDICT|Larutan biru penguji gula dalam urine
SKABIES|Istilah ilmiah kudis
DIALISAT|Cairan pencuci pada mesin cuci darah
PARUPARU|Organ ekskresi yang mengeluarkan karbon dioksida (tulis tanpa spasi)
BIOPSI|Pengambilan sedikit jaringan ginjal untuk diperiksa` },

  { id: 'darah', nama: 'Sistem peredaran darah', ikon: '❤️', soal: `
JANTUNG|Organ berotot pemompa darah
ATRIUM|Nama lain serambi
VENTRIKEL|Nama lain bilik
SEPTUM|Sekat pemisah bagian kanan dan kiri jantung
AORTA|Pembuluh nadi terbesar
ARTERI|Pembuluh yang membawa darah meninggalkan jantung
VENA|Pembuluh yang membawa darah menuju jantung
KAPILER|Pembuluh paling halus tempat pertukaran zat
KATUP|Bagian yang mencegah darah mengalir balik
MITRAL|Nama lain katup di antara serambi kiri dan bilik kiri
KORONER|Pembuluh yang memberi darah ke otot jantung
MIOKARDIUM|Lapisan otot jantung
PERIKARDIUM|Selaput pembungkus jantung
SISTOL|Fase ketika bilik jantung menguncup
DIASTOL|Fase ketika bilik jantung mengembang
ERITROSIT|Sel darah merah
LEUKOSIT|Sel darah putih
TROMBOSIT|Keping darah
HEMOGLOBIN|Protein pengikat oksigen yang mengandung besi
PLASMA|Bagian cair dari darah
FIBRIN|Benang-benang yang menutup luka
FIBRINOGEN|Protein plasma yang diubah menjadi benang penutup luka
TROMBIN|Enzim yang mengubah fibrinogen
PROTROMBIN|Protein plasma yang diaktifkan oleh trombokinase dan kalsium
KALSIUM|Ion mineral yang diperlukan dalam pembekuan darah
ALBUMIN|Protein plasma yang menjaga tekanan osmotik darah
PULMONALIS|Arteri yang membawa darah miskin oksigen ke paru-paru
SISTEMIK|Peredaran darah besar
LIMFE|Nama lain getah bening
LANDSTEINER|Penemu golongan darah ABO
RHESUS|Penggolongan darah menjadi positif dan negatif
AGLUTININ|Zat anti di dalam plasma yang menggumpalkan darah
RESIPIEN|Orang yang menerima transfusi darah
DONOR|Orang yang memberikan darahnya
ANEMIA|Penyakit kekurangan sel darah merah atau hemoglobin
LEUKEMIA|Kanker darah
HEMOFILIA|Kelainan darah sukar membeku
HIPERTENSI|Tekanan darah tinggi
HIPOTENSI|Tekanan darah rendah
STROKE|Gangguan otak akibat pembuluh darah tersumbat atau pecah
VARISES|Pelebaran vena, sering tampak di betis
TENSIMETER|Alat pengukur tekanan darah
STETOSKOP|Alat untuk mendengarkan denyut jantung
TROMBUS|Gumpalan darah yang menyumbat pembuluh
DARAH|Jaringan ikat cair yang mengalir di dalam tubuh
SERUM|Plasma tanpa protein pembeku
HEMATOLOGI|Ilmu tentang darah
HEMATOKRIT|Persentase volume sel darah merah dalam darah
HEMATO|Pembentukan sel darah disebut ...poiesis
ERITROBLAS|Sel induk eritrosit yang masih berinti
SUMSUM|Tempat pembentukan sel darah pada orang dewasa adalah ... merah tulang
LIMPA|Organ perombak sel darah merah tua
HATI|Tempat pembentukan sel darah pada janin
BESI|Mineral penyusun hemoglobin
HEME|Bagian hemoglobin yang mengandung besi
BIKONKAF|Bentuk cakram eritrosit yang cekung di kedua sisi
OKSIHEMO|Hemoglobin yang mengikat oksigen disebut ...globin
KARBOKSI|Hemoglobin yang mengikat karbon monoksida disebut ...hemoglobin
NEUTROFIL|Leukosit terbanyak yang memakan bakteri
EOSINOFIL|Leukosit berbutir merah yang meningkat saat alergi
BASOFIL|Leukosit berbutir biru penghasil heparin
LIMFOSIT|Leukosit pembentuk antibodi
MONOSIT|Leukosit berukuran paling besar
HEPARIN|Zat antipembeku darah alami
KOAGULASI|Istilah pembekuan darah
TROMBO|Enzim yang keluar saat keping darah pecah adalah ...kinase
LUKA|Kerusakan jaringan yang memicu pembekuan darah
GLOBULIN|Protein plasma yang berperan dalam kekebalan
AIR|Komponen terbesar plasma darah
AGLUTINOGEN|Antigen pada permukaan eritrosit
AGLUTINASI|Penggumpalan darah karena salah transfusi
UNIVERSAL|Golongan O disebut donor ...
TRANSFUSI|Pemindahan darah dari satu orang ke orang lain
WIENER|Ilmuwan yang bersama Landsteiner menemukan faktor rhesus
MACACA|Genus kera yang menjadi asal nama faktor rhesus
ERITRO|Kelainan bayi karena beda rhesus disebut ...blastosis fetalis
SERAMBI|Ruang jantung penerima darah
BILIK|Ruang jantung pemompa darah
EMPAT|Jumlah ruang jantung manusia
ENDOKARDIUM|Lapisan dalam jantung
KIRI|Bilik jantung yang dindingnya paling tebal
KANAN|Serambi jantung yang menerima darah dari vena kava
TRIKUSPID|Katup di antara serambi kanan dan bilik kanan
BIKUSPID|Katup dengan dua daun di jantung kiri
SEMILUNAR|Katup berbentuk bulan sabit di pangkal arteri besar
KORDAE|Tali jantung penahan katup disebut ... tendineae
SINOATRIAL|Pemacu denyut jantung adalah nodus ...
SINUS|Simpul alami pemacu jantung di serambi kanan disebut nodus ...
HIS|Berkas penghantar impuls di sekat jantung disebut berkas ...
PURKINJE|Serabut penghantar impuls di dinding bilik
DENYUT|Gerakan jantung yang terasa di pergelangan tangan
NADI|Pembuluh yang diraba untuk menghitung denyut
RADIALIS|Arteri di pergelangan tangan tempat meraba denyut
KAROTIS|Arteri di leher menuju kepala
KAVA|Vena terbesar yang bermuara di serambi kanan adalah vena ...
SUPERIOR|Vena kava yang membawa darah dari kepala
INFERIOR|Vena kava yang membawa darah dari tubuh bagian bawah
ARTERIOL|Cabang kecil arteri
VENULA|Cabang kecil vena
HEPATIKA|Vena yang keluar dari hati
RENALIS|Arteri menuju ginjal
JUGULARIS|Vena besar di leher
FEMORALIS|Arteri besar di paha
ELASTIS|Sifat dinding arteri yang lentur
TIPIS|Sifat dinding vena dibandingkan arteri
ENDOTELIUM|Lapisan sel terdalam pembuluh darah
GANDA|Peredaran darah manusia yang melewati jantung dua kali disebut peredaran darah ...
TERTUTUP|Darah manusia selalu mengalir di dalam pembuluh sehingga peredarannya disebut ...
PULMONAL|Peredaran darah kecil dari jantung ke paru-paru
KECIL|Peredaran darah jantung-paru-paru-jantung disebut peredaran darah ...
BESAR|Peredaran darah jantung-seluruh tubuh-jantung disebut peredaran darah ...
OKSIGEN|Gas yang dilepaskan darah ke jaringan
HARVEY|Ilmuwan Inggris yang menjelaskan peredaran darah
SINISTRA|Nama lain sebelah kiri pada ruang jantung
DEKSTRA|Nama lain sebelah kanan pada ruang jantung
KIL|Pembuluh limfe di usus yang menyerap lemak disebut pembuluh ...
TORASIKUS|Pembuluh limfe besar di dada kiri disebut duktus ...
DEKSTER|Pembuluh limfe yang menampung cairan dari kepala kanan disebut duktus limfatikus ...
SUBKLAVIA|Vena tempat bermuaranya pembuluh limfe
KELENJAR|Penyaring kuman pada pembuluh limfe disebut ... getah bening
TONSIL|Amandel yang termasuk jaringan limfe
EDEMA|Penumpukan cairan jaringan
FILARIASIS|Penyumbatan pembuluh limfe akibat cacing
TALASEMIA|Kelainan darah turunan karena rantai globin tidak normal
SIKLA|Anemia dengan eritrosit seperti bulan sabit disebut anemia ...
PERNISIOSA|Anemia karena gangguan penyerapan vitamin B12
APLASTIK|Anemia karena sumsum tulang rusak
POLISITEMIA|Kelebihan sel darah merah
LEUKOPENIA|Kekurangan leukosit
TROMBOPENIA|Kekurangan trombosit
DEMAM|Penyakit ... berdarah menurunkan jumlah trombosit
AEDES|Genus nyamuk penular demam berdarah
SEPSIS|Keracunan darah akibat infeksi berat
ARTERIO|Pengerasan pembuluh nadi oleh zat kapur disebut ...sklerosis
ATERO|Penyempitan pembuluh nadi oleh lemak disebut ...sklerosis
PLAK|Endapan lemak pada dinding pembuluh nadi
KOLESTEROL|Lemak yang mengendap di pembuluh darah
LDL|Kolesterol jahat
HDL|Kolesterol baik
INFARK|Kematian otot karena tersumbatnya koroner disebut ... miokard
ANGINA|Nyeri dada karena kurangnya aliran koroner
ARITMIA|Gangguan irama denyut jantung
TAKIKARDIA|Denyut jantung terlalu cepat
BRADIKARDIA|Denyut jantung terlalu lambat
HEMOROID|Wasir
WASIR|Pelebaran vena di sekitar anus
EMBOLUS|Gumpalan yang terbawa aliran darah lalu menyumbat
ANEURISMA|Penggelembungan dinding arteri
GANGREN|Kematian jaringan karena aliran darah terhenti
REMATIK|Penyakit jantung akibat infeksi streptokokus disebut jantung ...
BAWAAN|Kelainan jantung sejak lahir disebut jantung ...
BIRU|Warna kulit bayi yang jantungnya berlubang
RAYNAUD|Penyempitan pembuluh jari karena dingin disebut penyakit ...
EKG|Alat perekam aktivitas listrik jantung
SPHYGMO|Nama lain tensimeter adalah ...manometer
MERKURI|Cairan logam pada tensimeter lama
SERATUS|Tekanan sistol normal sekitar ... dua puluh mmHg
TUJUHPULUH|Denyut jantung normal kira-kira ... kali per menit (tulis tanpa spasi)
LIMALITER|Volume darah orang dewasa kira-kira (tulis tanpa spasi)
PACEMAKER|Alat pacu jantung buatan
STENT|Tabung kecil pembuka pembuluh koroner
BYPASS|Operasi membuat jalan pintas aliran koroner
KATETER|Selang kecil yang dimasukkan ke pembuluh darah
PMI|Organisasi pengelola donor darah di Indonesia
TUJUHBELAS|Usia minimal donor darah (tulis tanpa spasi)
OLAHRAGA|Kegiatan yang mempercepat denyut dan menyehatkan jantung
ROKOK|Benda yang asapnya mempersempit pembuluh darah
GARAM|Bumbu yang bila berlebihan menaikkan tekanan darah
STRES|Keadaan tertekan yang menaikkan tekanan darah
UMUR|Faktor usia yang memengaruhi denyut jantung
HEMOLIMFA|Cairan tubuh serangga
TERBUKA|Peredaran darah belalang termasuk peredaran darah ...
IKAN|Vertebrata berjantung dua ruang
KATAK|Vertebrata berjantung tiga ruang
AYAM|Vertebrata bersayap yang berjantung empat ruang
BUAYA|Reptil dengan foramen Panizza
PANIZZA|Lubang di antara dua lengkung aorta buaya disebut foramen ...
OVALE|Lubang di antara dua serambi jantung janin disebut foramen ...
TUNGGAL|Peredaran darah ikan termasuk peredaran darah ...
CACING|Hewan tanah yang memiliki lima pasang lengkung aorta
HEMOSIANIN|Pigmen darah berwarna biru pada udang dan gurita
RETIKULOSIT|Sel darah merah muda yang baru lepas dari sumsum tulang
DIKUMAROL|Zat antipembeku darah dari semanggi busuk
ASPIRIN|Obat pengencer darah yang juga meredakan nyeri
STATIN|Golongan obat penurun kolesterol
NITROGLISER|Obat pelebar pembuluh koroner adalah ...in
DEFIBRI|Alat kejut jantung disebut ...lator
RJP|Singkatan resusitasi jantung paru
KARDIOLOGI|Ilmu tentang jantung
KARDIO|Sistem peredaran darah disebut sistem ...vaskuler
STENOSIS|Penyempitan katup atau pembuluh
PALPITASI|Jantung berdebar yang terasa oleh penderitanya
SYOK|Keadaan gawat karena tekanan darah turun drastis
PINGSAN|Hilang kesadaran sementara karena kurangnya aliran darah ke otak
MEMAR|Lebam karena pecahnya kapiler di bawah kulit
HEMATOMA|Kumpulan darah beku di bawah kulit
HEMORAGI|Istilah ilmiah perdarahan
IKTERUS|Kulit menguning karena bilirubin darah tinggi
LANSET|Jarum kecil untuk menusuk ujung jari saat tes darah
JARI|Tempat pengambilan darah untuk tes golongan` },

  { id: 'napas', nama: 'Sistem pernapasan', ikon: '🫁', soal: `
HIDUNG|Tempat udara disaring, dihangatkan, dan dilembapkan
FARING|Persimpangan saluran napas dan saluran makanan
LARING|Pangkal tenggorokan tempat pita suara
EPIGLOTIS|Katup yang menutup saluran napas saat menelan
TRAKEA|Batang tenggorokan
BRONKUS|Cabang batang tenggorokan menuju paru-paru
BRONKIOLUS|Cabang halus di dalam paru-paru
ALVEOLUS|Gelembung tempat pertukaran gas
PLEURA|Selaput pembungkus paru-paru
DIAFRAGMA|Sekat antara rongga dada dan rongga perut
INTERKOSTAL|Otot di antara tulang rusuk
INSPIRASI|Proses menghirup udara
EKSPIRASI|Proses mengembuskan udara
DADA|Pernapasan yang menggunakan otot antartulang rusuk disebut pernapasan ...
PERUT|Pernapasan yang menggunakan otot diafragma disebut pernapasan ...
OKSIGEN|Gas yang diperlukan untuk respirasi sel
DIFUSI|Cara gas berpindah dari alveolus ke kapiler darah
SURFAKTAN|Zat yang mencegah gelembung paru-paru mengempis
SILIA|Rambut getar yang mendorong lendir dan debu keluar
MUKUS|Lendir penangkap debu di saluran napas
TIDAL|Udara pernapasan biasa sekitar 500 mL disebut volume ...
RESIDU|Udara yang selalu tersisa di dalam paru-paru
VITAL|Kapasitas maksimum udara yang dapat diembuskan setelah menarik napas sedalam-dalamnya
SPIROMETER|Alat pengukur volume udara pernapasan
OKSIMETER|Alat pengukur kadar oksigen darah yang dijepit di jari
MEDULA|Pusat pengatur pernapasan di otak disebut ... oblongata
BIKARBONAT|Bentuk ion sebagian besar karbon dioksida saat diangkut darah
ASMA|Penyempitan saluran napas yang menimbulkan bunyi mengi
BRONKITIS|Radang cabang batang tenggorokan
PNEUMONIA|Radang paru-paru sehingga alveolus berisi cairan
EMFISEMA|Rusaknya dinding alveolus, sering akibat merokok
TBC|Penyakit paru-paru akibat Mycobacterium tuberculosis
FARINGITIS|Radang tenggorokan
SINUSITIS|Radang rongga di sekitar hidung
RINITIS|Radang selaput lendir hidung
ASFIKSIA|Gangguan pengangkutan atau penggunaan oksigen oleh jaringan
HIPOKSIA|Kekurangan oksigen pada jaringan
INFLUENZA|Penyakit virus dengan gejala demam, batuk, dan pilek
DIFTERI|Infeksi bakteri yang membentuk selaput putih di tenggorokan
NIKOTIN|Zat penyebab kecanduan pada rokok
TAR|Zat lengket pada asap rokok yang memicu kanker
TRAKEOLUS|Saluran udara terhalus pada serangga
SPIRAKEL|Lubang pernapasan pada serangga
INSANG|Alat pernapasan ikan
BERSIN|Refleks mengeluarkan debu dari hidung
RESPIRASI|Istilah ilmiah pernapasan
RONGGA|Tempat pertama masuknya udara adalah ... hidung
KONKA|Tulang berlapis di hidung yang menghangatkan udara
SINUS|Rongga berisi udara di tulang wajah
OLFAKTORI|Sel pembau di hidung disebut sel ...
RAMBUT|Penyaring debu di lubang hidung
NASOFARING|Tekak bagian belakang hidung
OROFARING|Tekak bagian belakang mulut
GLOTIS|Celah di antara dua pita suara
JAKUN|Tonjolan tulang rawan tiroid pada leher
TIROID|Tulang rawan laring yang membentuk jakun
KRIKOID|Tulang rawan laring berbentuk cincin
SUARA|Pita yang bergetar di laring disebut pita ...
CINCIN|Bentuk tulang rawan penyangga trakea menyerupai ... tidak penuh
KARINA|Titik percabangan trakea
GOBLET|Sel penghasil lendir di trakea
PULMO|Nama Latin paru-paru
LOBUS|Gelambir paru-paru
TIGA|Jumlah gelambir paru-paru kanan
DUA|Jumlah gelambir paru-paru kiri
VISERALIS|Pleura yang menempel pada paru-paru
PARIETALIS|Pleura yang menempel pada dinding dada
PNEUMOSIT|Sel penyusun dinding alveolus
KAPILER|Pembuluh darah halus yang membungkus alveolus
ELASTIS|Sifat paru-paru yang mudah mengembang dan mengempis
RUSUK|Tulang yang terangkat saat menarik napas
TURUN|Gerak diafragma saat mendatar ketika inspirasi
RELAKSASI|Keadaan otot diafragma saat ekspirasi
KONTRAKSI|Keadaan otot diafragma saat inspirasi
RENDAH|Tekanan rongga dada saat inspirasi menjadi lebih ... daripada udara luar
EKSTERNAL|Pertukaran gas antara alveolus dan darah disebut respirasi ...
INTERNAL|Pertukaran gas antara darah dan jaringan disebut respirasi ...
SELULER|Penggunaan oksigen di mitokondria disebut respirasi ...
PARSIAL|Tekanan masing-masing gas dalam campuran disebut tekanan ...
TINGGI|Tekanan oksigen di alveolus lebih ... daripada di darah
HEMOGLOBIN|Pengikat oksigen di sel darah merah
ERITROSIT|Sel pengangkut oksigen
KARBONAT|Asam yang terbentuk dari karbon dioksida dan air
ANHIDRASE|Enzim yang mempercepat pembentukan asam karbonat adalah karbonat ...
KARBAMINO|Karbon dioksida yang terikat Hb membentuk ...hemoglobin
AORTA|Tempat reseptor kimia pemantau oksigen darah selain karotis
PONS|Bagian batang otak yang ikut mengatur irama napas
FRENIKUS|Saraf yang menggerakkan diafragma
KOMPLEMEN|Udara yang masih dapat dihirup setelah inspirasi biasa disebut udara ...ter
SUPLEMENTER|Udara yang masih dapat diembuskan setelah ekspirasi biasa
CADANGAN|Udara suplementer disebut juga volume ... ekspirasi
TOTAL|Jumlah kapasitas vital dan udara residu disebut kapasitas ... paru-paru
LIMARATUS|Volume udara pernapasan biasa dalam mL (tulis tanpa spasi)
SERIBU|Volume udara residu kira-kira ... mL
FREKUENSI|Banyaknya napas dalam satu menit disebut ... pernapasan
UMUR|Faktor yang membuat napas bayi lebih cepat daripada orang dewasa
SUHU|Faktor pernapasan yang meningkat saat demam
KELAMIN|Laki-laki dan perempuan berbeda frekuensi napas karena faktor jenis ...
AKTIVITAS|Faktor yang membuat napas lebih cepat saat berlari
EUPNEA|Pernapasan normal
APNEA|Berhentinya napas sementara
DISPNEA|Sesak napas
TAKIPNEA|Napas terlalu cepat
BRADIPNEA|Napas terlalu lambat
SPIROGRAM|Grafik hasil pengukuran volume napas
STETOSKOP|Alat untuk mendengarkan suara napas
RONTGEN|Foto dada dibuat dengan sinar ...
VENTILATOR|Mesin bantu napas
NEBULIZER|Alat pengubah obat cair menjadi uap
INHALER|Alat semprot hirup bagi penderita asma
BRONKOSKOP|Alat untuk melihat bagian dalam saluran napas
TRAKEOSTOMI|Operasi membuat lubang napas di leher
KOH|Zat pengikat karbon dioksida pada percobaan respirasi
EOSIN|Cairan berwarna penunjuk gerak udara pada respirometer
KECAMBAH|Bahan biji yang sering dipakai pada percobaan respirasi
KAPUR|Air ... keruh membuktikan napas mengandung karbon dioksida
LARINGITIS|Radang pangkal tenggorokan
TONSILITIS|Radang amandel
PLEURITIS|Radang selaput paru-paru
SELESMA|Nama lain pilek
PILEK|Hidung berair akibat infeksi virus
BATUK|Refleks membersihkan tenggorokan
CEGUKAN|Kontraksi diafragma mendadak yang menimbulkan bunyi
MENGUAP|Menarik napas dalam dengan mulut terbuka karena mengantuk
MENDENGKUR|Suara napas saat tidur
POLIP|Daging tumbuh di dalam hidung
MIMISAN|Keluarnya darah dari hidung
EPISTAKSIS|Istilah medis mimisan
KANKER|Penyakit paru-paru yang paling erat dengan merokok
ASBESTOSIS|Penyakit paru-paru karena menghirup serat asbes
SILIKOSIS|Penyakit paru-paru karena menghirup debu pasir
ANTRAKOSIS|Penyakit paru-paru karena menghirup debu batu bara
BISINOSIS|Penyakit paru-paru karena menghirup debu kapas
PERTUSIS|Batuk rejan
ISPA|Singkatan infeksi saluran pernapasan akut
SARS|Penyakit pernapasan berat yang mewabah tahun 2003
COVID|Penyakit akibat virus corona 2019
PPOK|Singkatan penyakit paru obstruktif kronik
EDEMA|Penumpukan cairan di paru-paru disebut ... paru
EFUSI|Penumpukan cairan di rongga pleura disebut ... pleura
PNEUMO|Masuknya udara ke rongga pleura disebut ...toraks
ATELEKTASIS|Mengempisnya paru-paru
SIANOSIS|Membirunya bibir karena kekurangan oksigen
TENGGELAM|Kecelakaan di air yang menyebabkan paru-paru terisi air
MONOKSIDA|Gas karbon ... pada asap kendaraan mengikat hemoglobin sangat kuat
ASAP|Hasil pembakaran yang mengganggu pernapasan
KABUT|Pencemaran karena kebakaran hutan disebut ... asap
GAMBUT|Lahan di Kalimantan yang asap kebakarannya mengganggu pernapasan
MASKER|Penutup hidung untuk menyaring debu
ROKOK|Benda yang asapnya merusak silia saluran napas
VAPE|Nama lain rokok elektrik
PASIF|Orang yang menghirup asap rokok orang lain disebut perokok ...
KOCH|Penemu bakteri penyebab TBC
MANTOUX|Tes kulit untuk TBC
RIFAMPISIN|Obat TBC yang membuat urine kemerahan
BCG|Imunisasi untuk mencegah TBC
DAHAK|Lendir yang diperiksa untuk memastikan TBC
OPERKULUM|Tutup insang ikan bertulang sejati
FILAMEN|Lembaran insang berwarna merah
LAMELA|Lipatan halus pada lembaran insang
LABIRIN|Alat bantu napas pada ikan gabus dan lele
LELE|Ikan yang dapat hidup di air miskin oksigen
BUKU|Paru-paru laba-laba disebut paru-paru ...
KULIT|Alat pernapasan cacing tanah
LEMBAP|Keadaan kulit cacing agar dapat bernapas
TERBANG|Kegiatan burung ketika kantong udara paling berperan
SIRING|Kotak suara burung
PARABRONKUS|Saluran pertukaran gas pada paru-paru burung
BERUDU|Anak katak yang bernapas dengan insang
KOANA|Lubang hubungan rongga hidung dan mulut pada katak
PAUS|Mamalia laut yang bernapas dengan paru-paru
STOMATA|Celah pernapasan pada daun
LENTISEL|Celah pernapasan pada batang
PNEUMATOFOR|Akar napas pada bakau
NITROGEN|Gas terbanyak di dalam udara yang dihirup
MULUT|Jalan napas yang tidak menyaring udara
TERSEDAK|Masuknya makanan ke saluran napas
HEIMLICH|Pertolongan pertama orang tersedak disebut manuver ...
MIOGLOBIN|Protein pengikat oksigen di otot
GUNUNG|Tempat tinggi dengan kadar oksigen tipis
RENANG|Olahraga air yang melatih kapasitas paru-paru
OBLONGATA|Medula ... adalah pusat pengendali napas
PULMONOLOGI|Ilmu tentang paru-paru
INTRAPLEURA|Tekanan di antara dua selaput paru-paru disebut tekanan ...
VENTILASI|Pertukaran udara masuk dan keluar paru-paru
JENDELA|Bagian rumah yang harus dibuka agar udara segar masuk
RONGGADADA|Tempat paru-paru berada (tulis tanpa spasi)
MENGI|Bunyi napas penderita asma
SEPTUM|Sekat pemisah dua lubang hidung
SPUTUM|Istilah medis dahak
AEROB|Respirasi sel yang memerlukan oksigen
MITOKONDRIA|Organel tempat oksigen dipakai
GLUKOSA|Bahan yang dioksidasi dalam respirasi sel
ENERGI|Hasil utama respirasi sel yang dipakai untuk beraktivitas
LEGIONELLA|Bakteri penyebab pneumonia dari pendingin ruangan
ADENOVIRUS|Virus penyebab infeksi tenggorokan dan mata merah
SKUBA|Alat selam yang dilengkapi tabung udara
DEKOMPRESI|Penyakit penyelam yang naik terlalu cepat
KISTIK|Fibrosis ... membuat lendir paru-paru mengental
KARSINOMA|Istilah medis kanker yang berasal dari jaringan epitel` },

  { id: 'gerak', nama: 'Sistem gerak', ikon: '🦴', soal: `
TULANG|Alat gerak pasif
OTOT|Alat gerak aktif
SENDI|Hubungan antartulang yang memungkinkan gerakan
TENGKORAK|Kumpulan tulang pelindung otak
MANDIBULA|Tulang rahang bawah
KLAVIKULA|Tulang selangka
SKAPULA|Tulang belikat
STERNUM|Tulang dada
KOSTA|Tulang rusuk
HUMERUS|Tulang lengan atas
RADIUS|Tulang pengumpil
ULNA|Tulang hasta
KARPAL|Tulang pergelangan tangan
FALANG|Ruas tulang jari
FEMUR|Tulang paha, tulang terpanjang pada manusia
PATELA|Tulang tempurung lutut
TIBIA|Tulang kering
FIBULA|Tulang betis
TARSAL|Tulang pergelangan kaki
SERVIKAL|Ruas tulang leher
LUMBAL|Ruas tulang pinggang
SAKRUM|Tulang kelangkang
OSTEOBLAS|Sel pembentuk tulang
OSTEOKLAS|Sel perombak tulang
OSTEOSIT|Sel tulang dewasa
OSIFIKASI|Proses pembentukan tulang
KARTILAGO|Tulang rawan
KONDROSIT|Sel tulang rawan
HAVERS|Saluran berisi pembuluh darah dan saraf pada tulang kompak
KALSIUM|Mineral utama penguat tulang
ENGSEL|Jenis sendi pada siku dan lutut
PELURU|Jenis sendi pada bahu dan pangkal paha
PUTAR|Jenis sendi di antara tulang atlas dan pemutar
PELANA|Jenis sendi pada pangkal ibu jari
SINOVIAL|Cairan pelumas pada persendian
LIGAMEN|Jaringan pengikat antartulang
TENDON|Jaringan pengikat otot dengan tulang
AKTIN|Protein tipis pada serabut otot
MIOSIN|Protein tebal pada serabut otot
SARKOMER|Satuan kontraksi otot di antara dua garis Z
BISEP|Otot lengan atas bagian depan
TRISEP|Otot lengan atas bagian belakang
ANTAGONIS|Kerja dua otot yang berlawanan
SINERGIS|Kerja dua otot yang searah
FLEKSI|Gerak menekuk
EKSTENSI|Gerak meluruskan
FRAKTURA|Patah tulang
SKOLIOSIS|Tulang belakang melengkung ke samping
KIFOSIS|Tulang punggung terlalu melengkung ke belakang
LORDOSIS|Tulang pinggang terlalu melengkung ke depan
ARTRITIS|Peradangan pada persendian
KRAM|Kontraksi otot mendadak yang terasa nyeri
RANGKA|Susunan tulang penyokong tubuh
AKSIAL|Rangka sumbu tubuh
APENDIKULER|Rangka anggota gerak
CRANIUM|Nama Latin tempurung kepala
FRONTAL|Tulang dahi
PARIETAL|Tulang ubun-ubun
OKSIPITAL|Tulang kepala belakang
TEMPORAL|Tulang pelipis
SFENOID|Tulang baji
ETMOID|Tulang tapis
NASAL|Tulang hidung
MAKSILA|Tulang rahang atas
ZIGOMATIK|Tulang pipi
LAKRIMAL|Tulang air mata
PALATUM|Tulang langit-langit
VOMER|Tulang sekat hidung
HIOID|Tulang pangkal lidah
VERTEBRA|Ruas tulang belakang
TORAKAL|Ruas tulang punggung
ATLAS|Ruas tulang leher pertama
AKSIS|Ruas tulang leher kedua
KOKSIGEUS|Tulang ekor
TUJUH|Jumlah ruas tulang leher
DUABELAS|Jumlah ruas tulang punggung (tulis tanpa spasi)
LIMA|Jumlah ruas tulang pinggang
SEJATI|Tujuh pasang rusuk yang melekat langsung ke tulang dada disebut rusuk ...
PALSU|Tiga pasang rusuk yang melekat ke rusuk di atasnya disebut rusuk ...
MELAYANG|Dua pasang rusuk yang ujungnya bebas disebut rusuk ...
MANUBRIUM|Bagian hulu tulang dada
XIFOID|Taju pedang di ujung tulang dada disebut prosesus ...
METAKARPAL|Tulang telapak tangan
METATARSAL|Tulang telapak kaki
KALKANEUS|Tulang tumit
PELVIS|Gelang panggul
ILIUM|Tulang usus pada panggul
ISKIUM|Tulang duduk
PUBIS|Tulang kemaluan
ASETABULUM|Lekuk panggul tempat kepala tulang paha
PIPA|Tulang paha termasuk bentuk tulang ...
PIPIH|Tulang belikat dan dada termasuk bentuk tulang ...
PENDEK|Tulang pergelangan tangan termasuk bentuk tulang ...
IRREGULER|Tulang belakang termasuk tulang tidak beraturan atau tulang ...
EPIFISIS|Ujung tulang pipa
DIAFISIS|Batang tulang pipa
METAFISIS|Bagian di antara ujung dan batang tulang pipa
CAKRA|Tempat pertumbuhan memanjang tulang disebut ... epifisis
PERIOSTEUM|Selaput pembungkus tulang
ENDOSTEUM|Selaput pelapis rongga dalam tulang
KOMPAK|Tulang keras yang rapat disebut tulang ...
SPONS|Tulang berongga disebut tulang ...
TRABEKULA|Balok-balok kecil pada tulang spons
SUMSUM|Pengisi rongga tulang yang membentuk sel darah
LAKUNA|Rongga tempat sel tulang
LAMELA|Lapisan matriks melingkar pada tulang
KANALIKULI|Saluran halus penghubung antarsel tulang
OSTEON|Nama lain sistem Havers
KOLAGEN|Protein pada matriks tulang
FOSFOR|Mineral tulang selain kalsium
MATAHARI|Sumber sinar pembentuk vitamin D
KONDRIN|Zat perekat pada tulang rawan
HIALIN|Tulang rawan bening pada ujung rusuk
FIBROSA|Tulang rawan pada ruas tulang belakang
ELASTIS|Tulang rawan pada daun telinga
ARTIKULASI|Istilah ilmiah persendian
SINARTROSIS|Persendian yang tidak dapat digerakkan
DIARTROSIS|Persendian yang dapat digerakkan bebas
SUTURA|Sambungan antartulang tengkorak
SIMFISIS|Hubungan antara dua tulang kemaluan
GESER|Sendi di antara tulang pergelangan tangan disebut sendi ...
GULUNG|Sendi pergelangan tangan yang berbentuk elips disebut sendi ...
ELIPSOID|Istilah ilmiah sendi yang bergerak dua arah di pergelangan tangan
SIKU|Persendian di tengah lengan
LUTUT|Persendian di tengah tungkai
BAHU|Persendian di pangkal lengan
MENISKUS|Bantalan tulang rawan di lutut
BURSA|Kantong cairan kecil pengurang gesekan di sekitar sendi
LURIK|Nama lain otot rangka
POLOS|Otot pada dinding organ dalam
JANTUNG|Otot yang bekerja seumur hidup tanpa lelah
SADAR|Kerja otot rangka dipengaruhi kehendak sehingga disebut otot ...
GELENDONG|Bentuk sel otot polos
BANYAK|Jumlah inti sel otot rangka
FASIA|Selaput pembungkus otot
VENTRIKEL|Bagian tengah otot yang menggembung disebut empal atau ...
ORIGO|Ujung otot yang melekat pada tulang yang tidak bergerak
INSERSIO|Ujung otot yang melekat pada tulang yang bergerak
MIOFIBRIL|Serabut halus di dalam sel otot
SARKOLEMA|Membran sel otot
SARKOPLASMA|Sitoplasma sel otot
TROPONIN|Protein otot yang mengikat kalsium
TROPOMIOSIN|Protein penutup sisi aktif aktin
ASETILKOLIN|Zat pemicu kontraksi otot dari ujung saraf
ATP|Sumber energi langsung untuk kontraksi otot
KREATIN|Cadangan energi otot adalah ... fosfat
GLIKOGEN|Cadangan gula di dalam otot
LAKTAT|Asam penyebab pegal saat otot kekurangan oksigen
MIOGLOBIN|Protein penyimpan oksigen di otot
HUXLEY|Ilmuwan pencetus teori pergeseran filamen otot
TONUS|Kontraksi ringan otot yang terus-menerus
KONTRAKSI|Pemendekan otot
RELAKSASI|Kembalinya otot ke keadaan semula
ABDUKSI|Gerak menjauhi sumbu tubuh
ADDUKSI|Gerak mendekati sumbu tubuh
ELEVASI|Gerak mengangkat
DEPRESI|Gerak menurunkan
SUPINASI|Gerak menengadahkan telapak tangan
PRONASI|Gerak menelungkupkan telapak tangan
INVERSI|Gerak memiringkan telapak kaki ke dalam
EVERSI|Gerak memiringkan telapak kaki ke luar
ROTASI|Gerak memutar
DELTOID|Otot bahu berbentuk segitiga
PEKTORALIS|Otot dada
TRAPEZIUS|Otot punggung atas dan leher
GLUTEUS|Otot bokong
KUADRISEP|Otot paha depan berkepala empat
HAMSTRING|Otot paha belakang
GASTRO|Otot betis disebut ...knemius
MASSETER|Otot pengunyah
DIAFRAGMA|Otot sekat rongga dada dan perut
ACHILLES|Tendon di atas tumit
ATROFI|Mengecilnya otot
HIPERTROFI|Membesarnya otot karena latihan
KESELEO|Ligamen tertarik karena gerakan tiba-tiba
TERKILIR|Nama lain keseleo
DISLOKASI|Bergesernya tulang dari sendi
ANKILOSIS|Sendi kaku karena tulang menyatu
RAKITIS|Kaki berbentuk O atau X karena kekurangan vitamin D pada anak
OSTEOMALAS|Pelunakan tulang pada orang dewasa disebut ...ia
OSTEOPORO|Tulang keropos disebut ...sis
KEROPOS|Osteoporosis disebut tulang ...
MENOPAUSE|Masa ketika perempuan lebih berisiko mengalami pengeroposan tulang
GOUT|Radang sendi karena asam urat
REMATIK|Istilah umum nyeri sendi menahun
TERTUTUP|Patah tulang tanpa merobek kulit disebut fraktura ...
TERBUKA|Patah tulang yang menembus kulit disebut fraktura ...
GREENSTICK|Patah tulang yang tidak sempurna pada anak
GIPS|Pembalut keras untuk menyangga tulang patah
BIDAI|Penyangga sementara tulang yang patah
RONTGEN|Pemeriksaan patah tulang dengan sinar X disebut foto ...
ORTOPEDI|Cabang kedokteran tentang tulang
KAKU|Otot leher yang salah gerak disebut ... leher
STIFF|Istilah asing kaku leher adalah ... neck
TETANUS|Kejang otot akibat racun bakteri Clostridium
HERNIA|Terjepitnya saraf oleh bantalan ruas tulang belakang disebut ... nukleus pulposus
FATIGUE|Istilah asing kelelahan otot
PEMANASAN|Kegiatan sebelum olahraga untuk mencegah cedera
SUSU|Minuman sumber kalsium untuk tulang
IKANTERI|Ikan kecil yang dimakan bersama tulangnya sebagai sumber kalsium (tulis tanpa spasi)` },

  { id: 'enzim', nama: 'Enzim & metabolisme', ikon: '⚗️', soal: `
ENZIM|Biokatalisator yang mempercepat reaksi dalam tubuh
SUBSTRAT|Zat yang diubah oleh biokatalisator
PRODUK|Zat hasil reaksi
PROTEIN|Zat penyusun utama biokatalisator
APOENZIM|Bagian protein pada enzim yang lengkap
KOFAKTOR|Komponen bukan protein yang membantu kerja enzim
KOENZIM|Senyawa organik pembantu enzim, contohnya NAD
HOLOENZIM|Enzim lengkap yang terdiri atas bagian protein dan bukan protein
AKTIVASI|Energi yang diturunkan oleh enzim agar reaksi mudah berlangsung
FISCHER|Pencetus teori gembok dan kunci
KOSHLAND|Pencetus teori kecocokan terinduksi
INHIBITOR|Zat penghambat kerja enzim
KOMPETITIF|Penghambat yang bersaing menempati sisi aktif
DENATURASI|Rusaknya struktur protein akibat suhu terlalu tinggi
SUHU|Faktor kerja enzim yang diukur dengan termometer
KATALASE|Enzim pengurai hidrogen peroksida
AMILASE|Enzim pengurai pati
LIPASE|Enzim pengurai lemak
PROTEASE|Kelompok enzim pengurai protein
MALTASE|Enzim pengurai maltosa
LAKTASE|Enzim pengurai gula susu
METABOLISME|Seluruh reaksi kimia di dalam sel
ANABOLISME|Reaksi penyusunan zat sederhana menjadi kompleks
KATABOLISME|Reaksi penguraian zat kompleks menjadi sederhana
ATP|Molekul pembawa energi yang memiliki tiga gugus fosfat
GLIKOLISIS|Tahap pemecahan glukosa menjadi asam piruvat di sitosol
PIRUVAT|Senyawa akhir pemecahan glukosa di sitosol
KREBS|Nama lain siklus asam sitrat
SITRAT|Senyawa pertama yang terbentuk pada siklus di matriks mitokondria
ASETIL|Senyawa hasil dekarboksilasi oksidatif adalah ...-KoA
NADH|Pembawa elektron hasil reduksi NAD
OKSIGEN|Penerima elektron terakhir pada respirasi aerob
AEROB|Respirasi yang memerlukan oksigen
ANAEROB|Respirasi yang berlangsung tanpa oksigen
FERMENTASI|Penguraian glukosa tanpa oksigen yang menghasilkan alkohol atau asam laktat
LAKTAT|Asam yang terbentuk pada otot saat kekurangan oksigen
ETANOL|Alkohol hasil kerja ragi
KLOROFIL|Pigmen hijau penangkap energi cahaya
FOTOLISIS|Penguraian air oleh cahaya
FOTOSISTEM|Kumpulan pigmen penangkap cahaya di membran tilakoid
STROMA|Tempat berlangsungnya reaksi gelap
CALVIN|Siklus pengikatan karbon dioksida pada reaksi gelap
RUBISCO|Enzim pengikat karbon dioksida pada fotosintesis
GLUKOSA|Gula sederhana yang menjadi bahan utama respirasi
AMILUM|Nama lain pati
INGENHOUSZ|Ilmuwan yang membuktikan tumbuhan air melepas oksigen saat terkena cahaya
BIOKATALIS|Sebutan enzim sebagai pemercepat reaksi di dalam makhluk hidup
BUCHNER|Ilmuwan yang menemukan enzim dalam sari ragi
SUMNER|Ilmuwan yang pertama mengkristalkan enzim urease
UREASE|Enzim pengurai urea
KUHNE|Ilmuwan yang mencetuskan istilah enzim
GLOBULAR|Bentuk protein enzim yang membulat
AKTIF|Bagian enzim tempat melekatnya substrat disebut sisi ...
ALOSTERIK|Sisi lain enzim tempat melekatnya penghambat nonkompetitif
KOMPLEKS|Gabungan enzim dan substrat membentuk ... enzim-substrat
SPESIFIK|Sifat enzim yang hanya bekerja pada zat tertentu
REVERSIBEL|Sifat reaksi enzim yang dapat berjalan bolak-balik
TERMOLABIL|Sifat enzim yang mudah rusak oleh panas
KOLOID|Sifat enzim yang memiliki permukaan luas di dalam larutan
INTRASEL|Enzim yang bekerja di dalam sel
EKSTRASEL|Enzim yang bekerja di luar sel
GEMBOK|Teori Fischer disebut teori ... dan kunci
KUNCI|Peran substrat dalam teori Fischer
INDUKSI|Teori Koshland disebut kecocokan ter...
PROSTETIK|Kofaktor yang terikat kuat pada enzim disebut gugus ...
AKTIVATOR|Zat yang meningkatkan kerja enzim
LOGAM|Ion seperti seng dan magnesium termasuk kofaktor ion ...
MAGNESIUM|Mineral pusat molekul klorofil
VITAMIN|Bahan pembentuk koenzim, terutama golongan B
NIASIN|Vitamin pembentuk NAD
RIBOFLAVIN|Vitamin pembentuk FAD
TIAMIN|Vitamin B1 yang membantu reaksi piruvat menjadi asetil-KoA
OPTIMUM|Suhu atau pH terbaik bagi kerja enzim
NETRAL|Suasana pH yang cocok bagi amilase ludah
ASAM|Suasana pH yang cocok bagi pepsin
BASA|Suasana pH yang cocok bagi tripsin
KONSENTRASI|Kepekatan enzim atau substrat yang memengaruhi laju reaksi
JENUH|Keadaan ketika semua sisi aktif sudah terisi substrat
SIANIDA|Racun yang menghambat enzim respirasi
PEPSIN|Enzim lambung pemecah protein
TRIPSIN|Enzim pankreas pemecah protein
RENIN|Enzim penggumpal susu di lambung bayi
SUKRASE|Enzim pengurai gula tebu
SELULASE|Enzim pengurai serat tumbuhan
NUKLEASE|Enzim pengurai asam nukleat
FOSFATASE|Enzim pelepas gugus fosfat
KINASE|Enzim pemindah gugus fosfat dari ATP
HEKSOKINASE|Enzim yang bekerja pertama kali dalam glikolisis
LIGASE|Kelompok enzim penyambung dua molekul
ISOMERASE|Kelompok enzim pengubah susunan molekul menjadi isomernya
TRANSFERASE|Kelompok enzim pemindah gugus
HIDROLASE|Kelompok enzim yang memutus ikatan dengan bantuan air
LIASE|Kelompok enzim yang memutus ikatan tanpa bantuan air
SINTASE|ATP ... adalah enzim pembuat ATP
PAPAIN|Enzim getah pepaya pelunak daging
BROMELIN|Enzim pada nanas pelunak daging
MALTOSA|Gula hasil penguraian pati oleh amilase
LAKTOSA|Gula dalam susu
SUKROSA|Gula tebu
LIPID|Zat yang diuraikan lipase
GLISEROL|Hasil penguraian lemak selain asam lemak
AMINO|Hasil akhir penguraian protein adalah asam ...
HATI|Bahan hewan yang dipakai pada percobaan katalase
KENTANG|Umbi yang dapat dipakai pada percobaan katalase
GELEMBUNG|Tanda adanya oksigen pada percobaan katalase
NYALA|Bara lidi yang dimasukkan ke tabung oksigen akan me...
AIR|Hasil penguraian hidrogen peroksida selain oksigen
MENDIDIH|Air pada keadaan ini merusak enzim katalase
DISIMILASI|Nama lain katabolisme
ASIMILASI|Nama lain anabolisme
ENDERGONIK|Reaksi yang memerlukan energi
EKSERGONIK|Reaksi yang melepaskan energi
OKSIDASI|Reaksi pelepasan elektron
REDUKSI|Reaksi penerimaan elektron
ADP|Molekul yang terbentuk setelah ATP kehilangan satu fosfat
AMP|Molekul adenosin yang memiliki satu gugus fosfat
ADENOSIN|Huruf A pada ATP berasal dari kata ...
FOSFORILASI|Penambahan gugus fosfat
RIBOSA|Gula penyusun ATP
NAD|Koenzim pembawa hidrogen yang berasal dari niasin
FADH|Pembawa elektron hasil reduksi FAD
FAD|Koenzim pembawa hidrogen yang berasal dari riboflavin
SITOSOL|Tempat berlangsungnya glikolisis
MATRIKS|Tempat berlangsungnya siklus Krebs
KRISTA|Tempat berlangsungnya transpor elektron pada mitokondria
MITOKONDRIA|Organel tempat respirasi aerob
DUA|Jumlah ATP bersih dari glikolisis
EMPAT|Jumlah seluruh ATP yang dihasilkan glikolisis sebelum dikurangi pemakaian
TIGA|Jumlah atom karbon pada asam piruvat
ENAM|Jumlah atom karbon pada glukosa
RESPIRASI|Penguraian glukosa untuk menghasilkan energi
KARBON|Gas sisa respirasi adalah ... dioksida
SITOKROM|Protein pembawa elektron yang mengandung besi
UBIKUINON|Pembawa elektron yang disebut juga koenzim Q
KEMIOSMOSIS|Pembentukan ATP karena aliran ion hidrogen melalui ATP sintase
PROTON|Ion hidrogen yang mengalir melalui ATP sintase
ELEKTRON|Partikel yang dipindahkan dalam rantai transpor
MITCHELL|Ilmuwan pencetus teori kemiosmosis
HANS|Nama depan Krebs, penemu siklus asam sitrat
EMBDEN|Jalur glikolisis disebut juga jalur ...-Meyerhof
SUKSINAT|Senyawa siklus Krebs berkarbon empat yang diubah menjadi fumarat
FUMARAT|Senyawa siklus Krebs yang diubah menjadi malat
MALAT|Senyawa siklus Krebs yang diubah menjadi oksaloasetat
ASETALDEHID|Senyawa antara pada fermentasi alkohol
RAGI|Mikroorganisme pelaku fermentasi alkohol
PEGAL|Rasa pada otot karena penumpukan asam laktat
LACTO|Bakteri pelaku fermentasi asam susu adalah ...bacillus
OTOT|Jaringan manusia yang dapat melakukan fermentasi asam laktat
TAPE|Makanan hasil fermentasi singkong oleh ragi
YOGHURT|Hasil fermentasi asam laktat pada susu
CUKA|Hasil fermentasi alkohol oleh Acetobacter
ROTI|Adonan yang mengembang karena karbon dioksida dari ragi
KLOROPLAS|Organel tempat pembentukan glukosa pada tumbuhan
TERANG|Tahap fotosintesis di membran tilakoid disebut reaksi ...
GELAP|Tahap fotosintesis di stroma disebut reaksi ...
TILAKOID|Membran tempat penangkapan cahaya di kloroplas
GRANA|Tumpukan tilakoid tempat reaksi terang
SIKLIK|Fotofosforilasi yang elektronnya kembali ke pusat reaksi semula
NONSIKLIK|Fotofosforilasi yang menghasilkan ATP, NADPH, dan oksigen
NADPH|Pembawa elektron hasil reaksi terang
FIKSASI|Tahap pengikatan karbon dioksida pada siklus Calvin
REGENERASI|Tahap pembentukan kembali RuBP pada siklus Calvin
RUBP|Senyawa berkarbon lima pengikat karbon dioksida
PGA|Senyawa berkarbon tiga pertama pada siklus Calvin
PGAL|Senyawa berkarbon tiga yang keluar dari siklus Calvin untuk membentuk glukosa
CAHAYA|Sumber energi untuk fotosintesis
MERAH|Cahaya yang diserap kuat oleh klorofil selain biru
HIJAU|Cahaya yang paling banyak dipantulkan daun
FOTON|Paket energi cahaya
KAROTENOID|Pigmen kuning jingga pembantu klorofil
ANTENA|Kumpulan pigmen penangkap cahaya disebut kompleks ...
HILL|Ilmuwan yang membuktikan oksigen berasal dari air pada kloroplas terpisah
ENGELMANN|Ilmuwan yang memakai bakteri aerob dan Spirogyra
SACHS|Ilmuwan yang membuktikan adanya amilum pada daun
PRIESTLEY|Ilmuwan yang memakai tikus dan tanaman mint dalam sungkup
BLACKMAN|Ilmuwan yang namanya dipakai untuk reaksi gelap
HYDRILLA|Tumbuhan air pada percobaan Ingenhousz
IODIN|Larutan penguji amilum pada daun
LUGOL|Larutan berwarna cokelat penguji pati
BIRU|Warna amilum setelah ditetesi iodin adalah ... kehitaman
ALKOHOL|Cairan pelarut klorofil pada percobaan Sachs
ALUMINIUM|Kertas penutup daun pada percobaan Sachs
STOMATA|Celah masuknya karbon dioksida untuk fotosintesis
JAGUNG|Tanaman pangan bertongkol yang termasuk tumbuhan C4
TEBU|Tanaman penghasil gula yang termasuk tumbuhan C4
PADI|Tanaman pangan yang termasuk tumbuhan C3
NANAS|Tanaman buah yang termasuk tumbuhan CAM
KAKTUS|Tumbuhan CAM penghuni gurun
MALAM|Waktu stomata tumbuhan CAM membuka
KRANZ|Anatomi khas daun tumbuhan C4
KEMO|Penyusunan zat organik dengan energi reaksi kimia disebut ...sintesis
NITRIT|Bahan yang dioksidasi Nitrobacter
BELERANG|Unsur yang dioksidasi bakteri Thiobacillus
BESI|Logam yang dioksidasi bakteri Ferrobacillus
AMONIA|Bahan yang dioksidasi Nitrosomonas
LIPOGENESIS|Pembentukan lemak
LIPOLISIS|Penguraian lemak
GLIKOGEN|Cadangan gula hewan
GLUKONEO|Pembentukan glukosa dari bukan karbohidrat disebut ...genesis
DEAMINASI|Pelepasan gugus amino dari asam amino` },

  { id: 'genetika', nama: 'Genetika', ikon: '🧬', soal: `
GEN|Segmen DNA yang membawa informasi sifat
DNA|Asam nukleat berbentuk heliks ganda
RNA|Asam nukleat yang umumnya berantai tunggal
ALEL|Bentuk alternatif gen pada lokus yang sama
LOKUS|Letak gen pada kromosom
KROMOSOM|Struktur berisi DNA yang terpadatkan saat sel membelah
SENTROMER|Bagian kromosom tempat melekatnya benang spindel
TELOMER|Bagian ujung kromosom
HISTON|Protein tempat DNA menggulung
NUKLEOTIDA|Satuan penyusun DNA yang terdiri atas gula, basa, dan fosfat
RIBOSA|Gula penyusun RNA
FOSFAT|Gugus yang bersama gula membentuk tulang punggung DNA
ADENIN|Basa nitrogen pasangan timin
TIMIN|Basa nitrogen yang hanya terdapat pada DNA
GUANIN|Basa nitrogen pasangan sitosin
SITOSIN|Basa pirimidin yang berikatan rangkap tiga dengan pasangannya
URASIL|Basa nitrogen pengganti timin pada RNA
PURIN|Kelompok basa adenin dan guanin
PIRIMIDIN|Kelompok basa sitosin, timin, dan urasil
HIDROGEN|Ikatan yang menghubungkan pasangan basa DNA
REPLIKASI|Proses penggandaan DNA
HELIKASE|Enzim pembuka pilinan DNA
POLIMERASE|Enzim penyusun rantai DNA baru
LIGASE|Enzim penyambung potongan DNA
OKAZAKI|Fragmen DNA pendek yang terbentuk pada untai lambat
TRANSKRIPSI|Pencetakan RNA dari DNA
TRANSLASI|Penerjemahan kode genetik menjadi protein
KODON|Tiga basa pada mRNA yang mengodekan asam amino
ANTIKODON|Tiga basa pada tRNA
RIBOSOM|Tempat penerjemahan mRNA
PROMOTER|Daerah DNA tempat RNA polimerase mulai melekat
EKSON|Bagian gen eukariotik yang diterjemahkan menjadi protein
INTRON|Bagian gen yang dibuang saat pematangan mRNA
METIONIN|Asam amino yang dikodekan AUG
STOP|Kodon UAA, UAG, dan UGA disebut kodon ...
POLIPEPTIDA|Rantai panjang asam amino
WATSON|Penemu struktur DNA bersama Crick
CRICK|Penemu struktur DNA bersama Watson
MITOSIS|Pembelahan yang menghasilkan dua sel anak identik
MEIOSIS|Pembelahan yang menghasilkan empat sel haploid
DIPLOID|Sel yang memiliki dua perangkat kromosom
HAPLOID|Sel yang memiliki satu perangkat kromosom
PROFASE|Tahap awal pembelahan ketika kromosom mulai menebal
METAFASE|Tahap ketika kromosom berjajar di bidang ekuator
ANAFASE|Tahap ketika kromatid tertarik ke kutub berlawanan
TELOFASE|Tahap ketika membran inti terbentuk kembali
GENETIKA|Ilmu tentang pewarisan sifat
JOHANNSEN|Ilmuwan yang memperkenalkan istilah gen
MORGAN|Ilmuwan yang meneliti gen pada lalat buah
DROSOPHILA|Genus lalat buah yang dipakai dalam penelitian genetika
MIESCHER|Ilmuwan yang pertama menemukan nuklein dalam sel nanah
NUKLEIN|Nama awal asam nukleat dari Miescher
GRIFFITH|Ilmuwan yang menemukan prinsip transformasi pada pneumokokus
AVERY|Ilmuwan yang membuktikan DNA sebagai zat pentransformasi
HERSHEY|Ilmuwan yang bersama Chase memakai bakteriofag
CHASE|Ilmuwan yang bersama Hershey membuktikan DNA sebagai materi genetik
FRANKLIN|Ilmuwan pemotret DNA dengan sinar X
WILKINS|Ilmuwan penerima Nobel bersama Watson dan Crick
CHARGAFF|Ilmuwan yang menyatakan jumlah A sama dengan T
MESELSON|Ilmuwan yang bersama Stahl membuktikan replikasi semikonservatif
STAHL|Ilmuwan yang bersama Meselson memakai nitrogen berat
BEADLE|Ilmuwan pencetus satu gen satu enzim bersama Tatum
TATUM|Ilmuwan pencetus satu gen satu enzim bersama Beadle
NEUROSPORA|Jamur yang dipakai Beadle dan Tatum
JACOB|Ilmuwan yang bersama Monod menemukan operon
MONOD|Ilmuwan yang bersama Jacob menemukan operon
NIRENBERG|Ilmuwan yang memecahkan kode genetik
KROMONEMA|Benang spiral di dalam lengan kromosom
KROMATID|Salah satu lengan kembar kromosom hasil penggandaan
KROMATIN|Benang DNA dan protein saat sel tidak membelah
KINETOKOR|Protein pada sentromer tempat menempelnya benang spindel
NUKLEOSOM|Satuan DNA yang menggulung pada histon
SATELIT|Bulatan kecil di ujung lengan kromosom tertentu
MATRIKS|Cairan pengisi kromosom
HOMOLOG|Pasangan kromosom dengan bentuk dan urutan lokus sama
METASENTRIK|Kromosom dengan sentromer tepat di tengah
SUBMETA|Kromosom dengan sentromer dekat tengah disebut ...sentrik
AKROSENTRIK|Kromosom dengan sentromer dekat ujung
TELOSENTRIK|Kromosom dengan sentromer di ujung
AUTOSOM|Kromosom tubuh
GONOSOM|Kromosom penentu jenis kelamin
KARIOTIPE|Gambaran susunan kromosom suatu makhluk hidup
GENOM|Keseluruhan informasi genetik suatu organisme
HELIKS|Bentuk pilinan DNA disebut ... ganda
GANDA|DNA tersusun atas untai ...
TUNGGAL|RNA tersusun atas untai ...
NUKLEOSIDA|Gabungan gula dan basa nitrogen tanpa fosfat
FOSFO|Ikatan antarnukleotida disebut ikatan ...diester
PENTOSA|Gula berkarbon lima pada asam nukleat
DEOKSI|Gula penyusun DNA adalah ...ribosa
BASA|Komponen nitrogen pada nukleotida
DUA|Jumlah ikatan hidrogen antara adenin dan timin
TIGA|Jumlah ikatan hidrogen antara guanin dan sitosin
ANTIPARALEL|Arah dua untai DNA yang berlawanan
KOMPLEMEN|Pasangan basa yang saling melengkapi disebut ...ter
SEPULUH|Jumlah pasang basa dalam satu putaran DNA model Watson-Crick
SEMI|Replikasi DNA yang mempertahankan satu untai lama disebut ...konservatif
KONSERVATIF|Model replikasi yang mempertahankan seluruh DNA lama
DISPERSIF|Model replikasi dengan potongan DNA lama dan baru bercampur
PRIMASE|Enzim pembentuk RNA pemula pada replikasi
PRIMER|RNA pendek pemula replikasi
LEADING|Untai DNA baru yang disusun terus-menerus disebut ... strand
LAGGING|Untai DNA baru yang disusun terputus-putus disebut ... strand
GIRASE|Enzim pengurang ketegangan pilinan DNA
TOPO|Enzim pelepas puntiran DNA disebut ...isomerase
TELOMERASE|Enzim yang memperpanjang ujung kromosom
SINTESIS|Fase S pada interfase adalah fase ... DNA
MESSENGER|Kepanjangan huruf m pada mRNA
TRANSFER|Kepanjangan huruf t pada tRNA
RIBOSOMAL|Kepanjangan huruf r pada rRNA
DUTA|RNA pembawa kode genetik ke ribosom disebut RNA ...
INISIASI|Tahap awal transkripsi dan translasi
ELONGASI|Tahap pemanjangan rantai RNA atau protein
TERMINASI|Tahap akhir transkripsi dan translasi
TERMINATOR|Urutan DNA yang menghentikan transkripsi
SPLICING|Istilah asing pemotongan intron dan penyambungan ekson
INTI|Tempat transkripsi pada sel eukariotik
SITOPLASMA|Tempat translasi pada sel eukariotik
START|AUG disebut kodon ...
TRIPLET|Kode tiga basa disebut kode ...
DEGENERATIF|Satu asam amino dapat dikode beberapa kodon, disebut sifat ...
UNIVERSAL|Kode genetik berlaku pada hampir semua makhluk hidup sehingga bersifat ...
DUAPULUH|Jumlah macam asam amino penyusun protein (tulis tanpa spasi)
PEPTIDA|Ikatan antarasam amino
POLISOM|Deretan ribosom pada satu mRNA
AMINO|Asam yang dibawa tRNA
AMINOASIL|Tempat A pada ribosom disebut situs ...
PEPTIDIL|Tempat P pada ribosom disebut situs ...
DOGMA|Alur DNA ke RNA ke protein disebut ... sentral
EKSPRESI|Perwujudan gen menjadi protein atau sifat disebut ... gen
OPERON|Kelompok gen bakteri yang diatur bersama
OPERATOR|Tempat menempelnya protein penekan pada operon
REPRESOR|Protein penekan operon
LAKTOSA|Gula penginduksi operon lac
REGULATOR|Gen yang menghasilkan protein penekan
TERBALIK|Transkriptase ... membentuk DNA dari RNA
RETROVIRUS|Virus yang membentuk DNA dari RNA
INTERFASE|Fase panjang sebelum pembelahan sel
SITOKINESIS|Pembagian sitoplasma
SPINDEL|Benang penarik kromosom
SENTROSOM|Pusat pembentukan benang spindel pada sel hewan
KUTUB|Tempat tujuan kromatid saat anafase
EKUATOR|Bidang tengah tempat kromosom berjajar
LEPTOTEN|Subtahap pertama profase I meiosis
ZIGOTEN|Subtahap profase I ketika kromosom homolog mulai berpasangan
PAKITEN|Subtahap profase I ketika pindah silang terjadi
DIPLOTEN|Subtahap profase I ketika kiasma tampak
DIAKINESIS|Subtahap terakhir profase I
SINAPSIS|Berpasangannya kromosom homolog
BIVALEN|Pasangan kromosom homolog yang bersatu
TETRAD|Empat kromatid pada pasangan kromosom homolog
KIASMA|Titik persilangan kromatid
SILANG|Pertukaran segmen kromatid homolog disebut pindah ...
REKOMBINAN|Kromosom atau DNA hasil penggabungan baru
EMPAT|Jumlah sel anak hasil meiosis
GAMET|Sel hasil meiosis pada hewan
SOMATIK|Sel tubuh yang membelah secara mitosis
GONAD|Tempat meiosis pada hewan
AMITOSIS|Pembelahan langsung tanpa benang spindel
AKAR|Ujung organ bawang yang dipakai mengamati mitosis
BAWANG|Tanaman yang ujung akarnya dipakai mengamati mitosis
PLASMID|DNA lingkaran bakteri yang dipakai sebagai vektor
VEKTOR|Pembawa gen pada rekayasa genetika
RESTRIKSI|Enzim pemotong DNA disebut enzim ...
KLONING|Perbanyakan gen atau individu yang identik
DOLLY|Domba pertama hasil kloning
WILMUT|Ilmuwan pembuat domba kloning
TRANSGENIK|Organisme yang menerima gen dari organisme lain
GMO|Singkatan asing organisme hasil modifikasi genetik
INSULIN|Hormon yang diproduksi bakteri melalui rekayasa gen
PCR|Teknik memperbanyak DNA di laboratorium
MULLIS|Penemu PCR
ELEKTRO|Pemisahan potongan DNA dengan listrik disebut ...foresis
GEL|Media agarosa pada pemisahan DNA berbentuk ...
SEKUENSING|Penentuan urutan basa DNA
SANGER|Ilmuwan penemu metode pembacaan urutan DNA
CRISPR|Teknik penyuntingan gen dengan Cas9
FINGER|Sidik jari DNA disebut DNA ...printing
FORENSIK|Bidang penyelidikan kejahatan yang memakai DNA
PATERNITAS|Tes DNA untuk memastikan hubungan ayah dan anak disebut tes ...
TERAPI|Pengobatan dengan memasukkan gen normal disebut ... gen
BIOTEK|Pemanfaatan makhluk hidup untuk menghasilkan produk disebut ...nologi
EPIGENETIK|Perubahan ekspresi gen tanpa mengubah urutan DNA
METILASI|Penambahan gugus metil pada DNA
TRANSPOSON|Gen yang dapat berpindah tempat
MCCLINTOCK|Ilmuwan penemu gen melompat pada jagung
STRUKTURAL|Gen yang mengode enzim atau protein disebut gen ...
EKSTRAKSI|Pengambilan DNA dari sel
STROBERI|Buah merah yang sering dipakai pada praktikum pengambilan DNA
ETANOL|Alkohol dingin untuk mengendapkan DNA
SABUN|Bahan pemecah membran sel pada praktikum DNA
TRIPTOFAN|Asam amino yang hanya dikode oleh UGG
MITOKONDRIA|Organel dengan DNA yang diwariskan dari ibu
EUKROMATIN|Bagian kromatin yang longgar dan aktif ditranskripsi
HETERO|Bagian kromatin yang padat dan tidak aktif disebut ...kromatin
FAGE|Virus bakteri yang dipakai Hershey dan Chase
SULFUR|Unsur penanda protein pada percobaan Hershey dan Chase
FOSFOR|Unsur penanda DNA pada percobaan Hershey dan Chase
NITROGEN|Unsur berat yang dipakai Meselson dan Stahl
ENHANCER|Urutan DNA yang meningkatkan transkripsi` },

  { id: 'evolusi', nama: 'Evolusi', ikon: '🐒', soal: `
EVOLUSI|Perubahan makhluk hidup secara bertahap dalam waktu sangat lama
DARWIN|Penulis buku On the Origin of Species
LAMARCK|Ilmuwan yang berpendapat leher jerapah memanjang karena sering digunakan
WALLACE|Ilmuwan yang mencetuskan gagasan seleksi alam bersamaan dengan Darwin
LYELL|Ahli geologi yang bukunya memengaruhi pemikiran Darwin
MALTHUS|Penulis esai kependudukan yang memengaruhi pemikiran Darwin
WEISMANN|Ilmuwan yang memotong ekor tikus untuk menguji pendapat Lamarck
BEAGLE|Nama kapal yang ditumpangi Darwin
GALAPAGOS|Kepulauan tempat Darwin mengamati burung finch
FINCH|Burung yang bentuk paruhnya beragam menurut jenis makanan
SELEKSI|Proses alam mempertahankan individu yang paling sesuai
ADAPTASI|Penyesuaian makhluk hidup dengan lingkungannya
VARIASI|Perbedaan sifat dalam satu spesies sebagai bahan seleksi alam
FOSIL|Sisa atau jejak makhluk hidup purba yang membatu
SEDIMEN|Jenis batuan tempat fosil paling banyak ditemukan
HOMOLOG|Organ dengan struktur asal sama tetapi fungsinya berbeda
ANALOG|Organ dengan fungsi sama tetapi struktur asalnya berbeda
VESTIGIAL|Sebutan organ sisa yang sudah tidak berfungsi
EMBRIOLOGI|Ilmu perkembangan awal makhluk hidup yang dipakai membandingkan kekerabatan
APENDIKS|Umbai cacing, sering dijadikan contoh organ sisa
DIVERGEN|Evolusi dari satu nenek moyang menjadi berbagai bentuk
KONVERGEN|Evolusi yang membuat spesies berkerabat jauh menjadi mirip
KOEVOLUSI|Evolusi dua spesies yang saling memengaruhi
SPESIASI|Proses terbentuknya spesies baru
ISOLASI|Keterpisahan populasi yang memicu terbentuknya spesies baru
GEOGRAFI|Pemisahan populasi oleh gunung atau laut disebut isolasi ...
ALOPATRIK|Pembentukan spesies baru karena terpisah secara geografis
SIMPATRIK|Pembentukan spesies baru di wilayah yang sama
HIBRID|Keturunan hasil persilangan dua spesies
STERIL|Sifat bagal yang tidak dapat menghasilkan keturunan
BAGAL|Hasil persilangan kuda betina dan keledai jantan
HARDY|Hukum keseimbangan frekuensi gen dicetuskan oleh ... dan Weinberg
FREKUENSI|Perbandingan jumlah suatu alel dalam populasi disebut ... alel
POPULASI|Satuan makhluk hidup yang mengalami evolusi
MIGRASI|Perpindahan individu yang menyebabkan aliran gen
MUTASI|Perubahan materi genetik yang menjadi sumber sifat baru
HANYUTAN|Perubahan frekuensi alel secara kebetulan pada populasi kecil disebut ... genetik
BISTON|Genus ngengat yang warnanya diamati pada masa Revolusi Industri
EOHIPPUS|Nenek moyang kuda yang berukuran kecil dan berjari empat di kaki depan
FILOGENI|Sejarah kekerabatan evolusi makhluk hidup
ABIOGENESIS|Teori bahwa makhluk hidup berasal dari benda mati
BIOGENESIS|Teori bahwa makhluk hidup berasal dari makhluk hidup sebelumnya
PASTEUR|Ilmuwan yang memakai labu leher angsa
REDI|Ilmuwan yang memakai daging dalam stoples untuk menguji asal belatung
MILLER|Ilmuwan yang membuat asam amino dari gas atmosfer purba tiruan
OPARIN|Ilmuwan Rusia pencetus teori sup purba
MAKRO|Evolusi skala besar yang memunculkan kelompok baru disebut ...evolusi
MIKRO|Evolusi berupa perubahan kecil dalam populasi disebut ...evolusi
PROGRESIF|Evolusi yang menghasilkan bentuk yang mampu bertahan
REGRESIF|Evolusi yang menuju kepunahan
GRADUALISME|Pandangan bahwa perubahan terjadi sedikit demi sedikit
KATASTROFE|Teori Cuvier tentang bencana yang memusnahkan makhluk hidup
CUVIER|Ilmuwan Prancis perintis ilmu fosil
LINNAEUS|Ilmuwan yang menyusun klasifikasi sebelum teori evolusi
BUFFON|Naturalis Prancis yang menduga spesies dapat berubah
ERASMUS|Kakek Charles Darwin yang juga menulis tentang perubahan makhluk hidup
CHARLES|Nama depan Darwin
ALFRED|Nama depan Wallace
HUXLEY|Ilmuwan yang dijuluki anjing penjaga Darwin
HAECKEL|Ilmuwan pencetus hukum rekapitulasi
MAYR|Ilmuwan pencetus konsep spesies biologis
DOBZHANSKY|Ahli genetika yang ikut menyusun teori evolusi modern
HUTTON|Ahli geologi pencetus gradualisme
GOULD|Ilmuwan pencetus kesetimbangan bersela
INGGRIS|Negara asal Charles Darwin
EKUADOR|Negara yang memiliki Kepulauan Galapagos
LIMA|Lama pelayaran Darwin dalam tahun
MALAYA|Wallace menulis buku tentang Kepulauan ... atau The Malay Archipelago
TERNATE|Pulau di Maluku tempat Wallace mengirim surat kepada Darwin
JERAPAH|Hewan berleher panjang contoh teori Lamarck dan Darwin
LEHER|Bagian tubuh jerapah yang dibahas Lamarck
USE|Teori Lamarck disebut ... and disuse
DISUSE|Teori Lamarck disebut use and ...
DAPATAN|Lamarck menyatakan sifat ... dapat diwariskan
TIKUS|Hewan yang ekornya dipotong Weismann selama banyak generasi
EKOR|Bagian tubuh tikus yang dipotong Weismann
PLASMA|Weismann menyatakan sifat diwariskan lewat ... nutfah
FITTEST|Bertahannya yang paling sesuai disebut survival of the ...
KOMPETISI|Persaingan memperebutkan makanan dan ruang
MAKANAN|Faktor utama yang membentuk paruh burung finch
BIJI|Makanan burung finch berparuh tebal
SERANGGA|Makanan burung finch berparuh ramping
KAKTUS|Tumbuhan Galapagos makanan finch berparuh panjang
KURAKURA|Reptil raksasa Galapagos dengan bentuk tempurung berbeda
IGUANA|Reptil Galapagos yang berenang di laut
TEMPURUNG|Bagian tubuh kura-kura Galapagos yang berbeda antarpulau
NGENGAT|Serangga Biston betularia
JELAGA|Zat hitam dari pabrik yang menggelapkan pohon di Inggris
GELAP|Warna ngengat yang meningkat setelah Revolusi Industri
CERAH|Warna ngengat yang banyak sebelum Revolusi Industri
KAMUFLASE|Penyamaran warna tubuh dengan lingkungan
MIMIKRI|Peniruan bentuk atau warna makhluk lain untuk bertahan hidup
RESISTENSI|Kekebalan hama terhadap insektisida sebagai contoh seleksi
DDT|Insektisida yang memicu munculnya nyamuk kebal
BUATAN|Pemilihan bibit unggul oleh manusia disebut seleksi ...
ANJING|Hewan peliharaan dengan banyak ras hasil seleksi buatan
SERIGALA|Nenek moyang anjing
KUBIS|Tanaman yang satu asal dengan brokoli dan kembang kol
TERARAH|Seleksi yang menggeser ke satu sifat ekstrem disebut seleksi ...
STABILISASI|Seleksi yang mempertahankan sifat rata-rata disebut seleksi ...
DISRUPTIF|Seleksi yang mempertahankan dua sifat ekstrem
SEKSUAL|Seleksi karena pemilihan pasangan kawin disebut seleksi ...
MERAK|Burung dengan ekor indah contoh seleksi seksual
FOSILISASI|Proses pembentukan fosil
AMBER|Getah pohon membatu yang mengawetkan serangga
CETAKAN|Fosil berupa bekas bentuk tubuh pada batuan
TULANG|Bagian tubuh keras yang paling sering menjadi fosil
STRATA|Lapisan batuan tempat fosil ditemukan
KARBON|Unsur radioaktif untuk menentukan umur fosil muda adalah ... empat belas
RADIOMETRI|Penentuan umur batuan dengan unsur radioaktif
TRILOBIT|Arthropoda laut purba yang banyak menjadi fosil
AMONIT|Mollusca purba bercangkang spiral
DINOSAURUS|Reptil raksasa yang punah pada akhir zaman Kapur
METEORIT|Benda langit yang diduga menyebabkan punahnya dinosaurus
KAPUR|Zaman terakhir dinosaurus
JURA|Zaman kejayaan dinosaurus di antara Trias dan Kapur
TRIAS|Zaman pertama pada era Mesozoikum
KAMBRIUM|Zaman munculnya banyak kelompok hewan laut secara cepat
MESOZOIKUM|Era reptil
KENOZOIKUM|Era mamalia
PALEOZOIKUM|Era sebelum Mesozoikum
ARCHAEO|Fosil peralihan reptil dan burung adalah ...pteryx
TIKTAALIK|Fosil peralihan ikan dan hewan darat
COELACANTH|Ikan purba yang masih hidup dan ditemukan di Sulawesi
GINKGO|Pohon yang disebut fosil hidup
MIMI|Hewan pantai fosil hidup yang disebut belangkas atau ...
KUDA|Hewan dengan rangkaian fosil terlengkap dari kaki berjari banyak ke satu
EQUUS|Genus kuda modern
KUKU|Bagian kaki kuda modern yang tinggal satu
MAMUT|Gajah purba berbulu lebat
MERYCHIPPUS|Fosil kuda pemakan rumput sebelum Pliohippus
MESOHIPPUS|Fosil kuda berjari tiga setelah Eohippus
PLIOHIPPUS|Fosil kuda berjari satu sebelum Equus
ANATOMI|Perbandingan struktur tubuh sebagai petunjuk evolusi disebut perbandingan ...
SAYAP|Organ burung yang analog dengan organ terbang kupu-kupu
SIRIP|Organ depan paus yang homolog dengan tangan manusia
TANGAN|Organ manusia yang homolog dengan sayap kelelawar
KELELAWAR|Mamalia yang sayapnya homolog dengan tangan manusia
KOKSIGEUS|Tulang ekor manusia yang dianggap organ sisa
GERAHAM|Gigi bungsu yang dianggap sisa evolusi adalah gigi ... terakhir
TELINGA|Otot penggerak daun ... pada manusia dianggap struktur sisa
PITON|Ular yang masih memiliki sisa tulang kaki belakang
INSANG|Celah pada embrio vertebrata yang mirip pada ikan
EMBRIO|Tahap awal individu yang mirip pada berbagai vertebrata
BIOKIMIA|Perbandingan protein dan DNA antarspesies disebut perbandingan ...
SITOKROM|Protein c yang dibandingkan untuk melihat kekerabatan
HEMOGLOBIN|Protein darah yang urutan asam aminonya dibandingkan antarspesies
PRESIPITIN|Uji serum untuk melihat kekerabatan hewan disebut uji ...
DNA|Molekul yang dibandingkan untuk melihat kekerabatan secara genetik
KLADOGRAM|Diagram kekerabatan berbentuk cabang
BIOGEOGRAFI|Ilmu persebaran makhluk hidup di bumi
PANGAEA|Benua tunggal purba
GONDWANA|Benua purba belahan selatan
LAURASIA|Benua purba belahan utara
RADIASI|Penyebaran satu nenek moyang menjadi banyak bentuk disebut ... adaptif
PARALEL|Evolusi serupa pada garis keturunan berkerabat dekat disebut evolusi ...
HIU|Ikan yang bentuk tubuhnya mirip lumba-lumba karena evolusi konvergen
KUPUKUPU|Serangga yang berkoevolusi dengan bunga berbentuk tabung
KOLIBRI|Burung kecil pengisap nektar yang berkoevolusi dengan bunga
REPRODUKSI|Hambatan kawin antarspesies disebut isolasi ...
PRAZIGOTIK|Isolasi yang terjadi sebelum pembuahan
PASCAZIGOT|Isolasi setelah pembuahan disebut isolasi ...ik
EKOLOGI|Isolasi karena perbedaan habitat disebut isolasi ...
MUSIM|Isolasi karena perbedaan waktu kawin disebut isolasi ...
TEMPORAL|Istilah ilmiah isolasi waktu kawin
PERILAKU|Isolasi karena perbedaan cara menarik pasangan disebut isolasi ...
MEKANIK|Isolasi karena ketidakcocokan alat kelamin disebut isolasi ...
GAMETIK|Isolasi karena sperma tidak dapat membuahi sel telur disebut isolasi ...
PARAPATRIK|Pembentukan spesies di wilayah yang berbatasan
PERIPATRIK|Pembentukan spesies dari populasi kecil di tepi wilayah
POLIPLOIDI|Penggandaan kromosom yang memicu spesies tumbuhan baru
SUBSPESIES|Tingkat di bawah spesies yang masih dapat saling kawin
LIGER|Hasil persilangan singa jantan dan harimau betina
WEINBERG|Dokter Jerman pencetus hukum kesetimbangan bersama Hardy
ACAK|Syarat hukum Hardy-Weinberg adalah perkawinan terjadi secara ...
BESAR|Syarat hukum Hardy-Weinberg adalah ukuran populasi harus ...
SATU|Nilai p + q dalam hukum Hardy-Weinberg
ALEL|Huruf p dan q pada hukum Hardy-Weinberg melambangkan frekuensi ...
HETEROZIGOT|Nilai 2pq pada hukum Hardy-Weinberg menunjukkan frekuensi ...
GENEPOOL|Kumpulan semua gen dalam populasi (istilah Inggris, tanpa spasi)
BOTTLENECK|Penyusutan populasi secara drastis disebut efek leher botol atau ... effect
FOUNDER|Terbentuknya populasi baru oleh sedikit individu disebut ... effect
DRIFT|Istilah Inggris hanyutan genetik adalah genetic ...
FLOW|Istilah Inggris aliran gen adalah gene ...
SPALLANZANI|Ilmuwan yang merebus kaldu dalam labu tertutup rapat
NEEDHAM|Ilmuwan pendukung abiogenesis yang memakai kaldu
ARISTOTELES|Filsuf pendukung teori generatio spontanea
SPONTANEA|Abiogenesis disebut juga generatio ...
OMNE|Semboyan ... vivum ex ovo
OVO|Omne vivum ex ... berarti kehidupan berasal dari telur
BELATUNG|Larva lalat pada percobaan Redi
DAGING|Bahan percobaan Redi
KALDU|Bahan percobaan Pasteur
LALAT|Serangga yang hinggap pada stoples terbuka milik Redi
UREY|Guru sekaligus rekan Stanley Miller
STANLEY|Nama depan Miller
HALDANE|Ilmuwan Inggris yang berpendapat serupa dengan Oparin
PURBA|Oparin menyatakan kehidupan bermula di sup ...
METANA|Gas CH4 pada percobaan Miller
AMONIA|Gas NH3 pada percobaan Miller` },

  { id: 'mutasi', nama: 'Mutasi', ikon: '☢️', soal: `
MUTASI|Perubahan pada materi genetik
MUTAGEN|Zat atau faktor penyebab perubahan materi genetik
MUTAN|Individu yang mengalami perubahan materi genetik
MULLER|Ilmuwan yang membuktikan sinar X mengubah gen lalat buah
TITIK|Perubahan pada satu pasang basa disebut mutasi ...
SUBSTITUSI|Penggantian satu basa dengan basa lain
TRANSISI|Penggantian purin dengan purin lain
TRANSVERSI|Penggantian purin dengan pirimidin atau sebaliknya
INSERSI|Penyisipan basa ke dalam urutan DNA
DELESI|Hilangnya basa atau potongan kromosom
DUPLIKASI|Bertambahnya potongan kromosom sehingga gen berulang
INVERSI|Terbaliknya urutan gen pada potongan kromosom
TRANSLOKASI|Pindahnya potongan kromosom ke kromosom lain yang tidak homolog
FRAMESHIFT|Pergeseran pembacaan kodon akibat penyisipan atau hilangnya basa
MISSENSE|Perubahan basa yang mengganti satu asam amino
NONSENSE|Perubahan basa yang menghasilkan kodon stop
SILENT|Perubahan basa yang tidak mengubah asam amino
ABERASI|Nama lain perubahan struktur atau jumlah kromosom
ANEUPLOIDI|Perubahan jumlah kromosom pada sebagian pasangan saja
EUPLOIDI|Perubahan jumlah seluruh perangkat kromosom
POLIPLOID|Sebutan organisme dengan lebih dari dua perangkat kromosom
TRIPLOID|Organisme dengan tiga perangkat kromosom, contohnya semangka tanpa biji
TETRAPLOID|Organisme dengan empat perangkat kromosom
MONOSOMI|Kekurangan satu kromosom pada satu pasangan
TRISOMI|Kelebihan satu kromosom pada satu pasangan
NULISOMI|Hilangnya kedua kromosom pada satu pasangan
KOLKISIN|Zat dari tanaman Colchicum yang menghambat pembentukan spindel
RADIASI|Pancaran energi penyebab perubahan gen, misalnya sinar gamma
ULTRAVIOLET|Sinar matahari yang dapat memicu kanker kulit
GAMMA|Sinar radioaktif yang dipakai menghasilkan bibit unggul
KIMIA|Kelompok mutagen seperti formalin dan benzopirena
BIOLOGI|Kelompok mutagen seperti virus
FISIKA|Kelompok mutagen seperti sinar X
SPONTAN|Mutasi yang terjadi secara alami
BUATAN|Mutasi yang sengaja ditimbulkan manusia
SOMATIK|Mutasi pada sel tubuh yang tidak diwariskan
GERMINAL|Mutasi pada sel kelamin yang dapat diwariskan
KANKER|Penyakit pembelahan sel tak terkendali
KARSINOGEN|Zat pemicu kanker
DOWN|Sindrom akibat kelebihan kromosom nomor 21
TURNER|Sindrom pada perempuan yang hanya memiliki satu kromosom X
KLINEFELTER|Sindrom pada laki-laki berkromosom XXY
EDWARDS|Sindrom akibat kelebihan kromosom nomor 18
PATAU|Sindrom akibat kelebihan kromosom nomor 13
JACOBS|Sindrom pada laki-laki berkromosom XYY
SIKLA|Kelainan sel darah merah berbentuk bulan sabit disebut anemia sel ...
VRIES|Hugo de ..., ilmuwan yang memperkenalkan istilah mutasi
OENOTHERA|Bunga yang diteliti Hugo de Vries
DROSOPHILA|Lalat buah yang disinari Muller
DNA|Molekul yang berubah pada mutasi gen
GEN|Mutasi titik disebut juga mutasi ...
KROMOSOM|Mutasi besar yang mengubah struktur atau jumlah pembawa gen disebut mutasi ...
KECIL|Mutasi gen disebut juga mutasi ...
BESAR|Mutasi kromosom disebut juga mutasi ...
BASA|Satuan DNA yang berganti pada mutasi titik
KODON|Tiga basa yang maknanya dapat berubah karena mutasi
PURIN|Golongan basa adenin dan guanin
PIRIMIDIN|Golongan basa sitosin dan timin
ADENIN|Basa yang diganti guanin pada transisi purin
GUANIN|Basa yang menggantikan adenin pada transisi purin
TIMIN|Basa yang menggantikan sitosin pada transisi pirimidin
SITOSIN|Basa yang digantikan timin pada transisi pirimidin
DIMER|Dua timin berdekatan yang berikatan akibat sinar UV disebut ... timin
ADISI|Nama lain penambahan basa
SALAHARTI|Terjemahan mutasi missense (tulis tanpa spasi)
DIAM|Terjemahan mutasi silent
STOP|Kodon yang muncul terlalu awal pada mutasi nonsense
NETRAL|Mutasi yang tidak menguntungkan maupun merugikan disebut mutasi ...
LETAL|Mutasi yang menyebabkan kematian
MERUGIKAN|Sifat sebagian besar mutasi yang berdampak pada tubuh
ACAK|Sifat mutasi yang tidak dapat diarahkan
JARANG|Peluang terjadinya mutasi alami
DOMINAN|Mutasi yang langsung tampak pada keadaan heterozigot
RESESIF|Mutasi yang baru tampak pada keadaan homozigot
AUTOSOM|Mutasi pada kromosom tubuh disebut mutasi ...al
GAMET|Sel tempat mutasi germinal terjadi
TERMINAL|Delesi pada ujung kromosom disebut delesi ...
INTERKALAR|Delesi di bagian tengah lengan kromosom
CINCIN|Bentuk kromosom setelah kedua ujungnya hilang lalu bersambung
PARASENTRIK|Inversi yang tidak melibatkan sentromer
PERISENTRIK|Inversi yang melibatkan sentromer
RESIPROK|Translokasi yang saling bertukar potongan
ROBERTSON|Translokasi berupa penggabungan dua kromosom akrosentrik disebut translokasi ...
TUNGGAL|Translokasi satu patahan yang pindah ke kromosom lain disebut translokasi ...
ISOKROMOSOM|Kromosom dengan dua lengan yang sama akibat pembelahan sentromer melintang
KATENASI|Kromosom homolog yang ujung-ujungnya bertemu membentuk lingkaran
ANAFASE|Tahap pembelahan ketika gagal berpisah terjadi
SPINDEL|Benang yang pembentukannya dihambat kolkisin
PISAH|Peristiwa kromosom tidak memisah disebut gagal ...
MEIOSIS|Pembelahan sel kelamin tempat gagal berpisah sering terjadi
GENOM|Mutasi yang mengubah jumlah seluruh kromosom disebut mutasi ...
HAPLOID|Organisme dengan satu perangkat kromosom
DIPLOID|Organisme normal dengan dua perangkat kromosom
MONOPLOID|Euploidi dengan satu set kromosom
HEKSAPLOID|Organisme dengan enam perangkat kromosom
AUTO|Poliploid dari perangkat kromosom spesies yang sama disebut ...poliploid
ALO|Poliploid dari dua spesies berbeda disebut ...poliploid
TETRASOMI|Kelebihan dua kromosom pada satu pasangan
DISOMI|Keadaan normal dua kromosom sepasang
SEMANGKA|Buah tanpa biji hasil triploid
GANDUM|Tanaman bahan tepung terigu yang heksaploid
PISANG|Buah budidaya triploid yang bijinya tidak berkembang
KENTANG|Umbi budidaya yang tetraploid
ANGGUR|Buah kecil bergerombol yang dibuat tanpa biji
STERIL|Sifat tanaman triploid yang tidak menghasilkan biji
UNGGUL|Tanaman hasil mutasi yang bermanfaat dijadikan bibit ...
ATOMITA|Varietas padi hasil radiasi di Indonesia
PADI|Tanaman pangan yang bibit unggulnya diperoleh dengan sinar gamma
KEDELAI|Tanaman polong yang varietas unggulnya dihasilkan dengan radiasi
BATAN|Badan tenaga nuklir Indonesia yang dahulu menghasilkan padi mutan
PENISILIN|Antibiotik yang hasilnya meningkat berkat jamur mutan
HAMA|Mutasi dapat membuat ... kebal insektisida
BAKTERI|Mutasi dapat membuat ... kebal antibiotik
VIRUS|Organisme renik yang sering bermutasi seperti influenza
VARIAN|Bentuk baru virus akibat mutasi, misalnya Delta dan Omicron
OMICRON|Varian virus corona yang menyebar mulai akhir 2021
DELTA|Varian virus corona yang mewabah pertengahan 2021
RONTGEN|Penemu sinar X
SINARX|Sinar pemotret tulang yang bersifat mutagen (tulis tanpa spasi)
ALFA|Partikel radioaktif bermuatan positif
BETA|Partikel radioaktif berupa elektron
NEUTRON|Partikel inti tanpa muatan yang dapat menyebabkan mutasi
KOSMIK|Sinar dari luar angkasa yang dapat menyebabkan mutasi
URANIUM|Unsur radioaktif bahan bakar nuklir
RADIUM|Unsur radioaktif yang ditemukan Marie Curie
KOBALT|Unsur Co-60 sumber sinar gamma
CHERNOBYL|Kecelakaan nuklir tahun 1986 di Ukraina
HIROSHIMA|Kota Jepang yang terkena bom atom pertama
MATAHARI|Sumber alami sinar ultraviolet
OZON|Lapisan atmosfer penahan ultraviolet
SUHU|Faktor fisik berupa panas yang dapat memicu mutasi
FORMALIN|Pengawet mayat yang bersifat mutagen
BENZOPIREN|Zat karsinogen pada asap rokok dan daging gosong
NITRIT|Asam yang mengubah sitosin menjadi urasil
MUSTARD|Gas beracun perang dunia yang bersifat mutagen
PESTISIDA|Racun hama yang dapat menjadi mutagen
DDT|Insektisida terlarang yang disingkat tiga huruf
SIKLAMAT|Pemanis buatan yang diduga bersifat mutagen
RHODAMIN|Pewarna tekstil merah yang terlarang pada makanan
BORAKS|Pengenyal terlarang pada bakso
AFLATOKSIN|Racun jamur pada kacang yang memicu kanker hati
AKRIDIN|Zat warna yang menyisip di antara basa DNA
BROMOURASIL|Zat mirip timin yang menyebabkan salah berpasangan
ANALOG|Zat yang mirip basa DNA disebut ... basa
ALKILASI|Penambahan gugus alkil pada basa DNA
DEAMINASI|Hilangnya gugus amino pada basa DNA
TAR|Zat lengket pada rokok yang memicu kanker
ASBES|Bahan atap yang seratnya memicu kanker paru-paru
MERKURI|Logam cair yang dapat merusak kromosom
AIRRAKSA|Nama Indonesia merkuri (tulis tanpa spasi)
HPV|Virus pemicu kanker leher rahim
ONKOGEN|Gen pemicu kanker
SUPRESOR|Gen penekan tumor disebut tumor ... gene
TUMOR|Benjolan akibat pertumbuhan sel berlebihan
BENIGNA|Istilah medis tumor jinak
MALIGNA|Istilah medis tumor ganas
METASTASIS|Penyebaran kanker ke organ lain
LEUKEMIA|Kanker darah
MELANOMA|Kanker sel pigmen kulit
KULIT|Organ yang terkena kanker akibat ultraviolet
XERODERMA|Kelainan perbaikan DNA dengan kulit sangat peka matahari disebut ... pigmentosum
REPARASI|Perbaikan DNA oleh enzim
ENZIM|Protein sel yang memperbaiki DNA rusak
POLIMERASE|Enzim penyusun DNA yang dapat melakukan salah pasang
CRI|Sindrom ... du chat akibat delesi kromosom nomor 5
KUCING|Tangisan bayi sindrom cri du chat mirip suara ...
LIMA|Nomor kromosom yang terdelesi pada sindrom cri du chat
WOLF|Sindrom delesi lengan pendek kromosom 4 adalah ...-Hirschhorn
MONGOLISME|Nama lama sindrom Down
LANGDON|Nama tengah dokter John ... Down
IBU|Orang tua yang usianya memengaruhi peluang sindrom Down
DUASATU|Nomor kromosom yang berlebih pada sindrom Down (dibaca per angka, tanpa spasi)
TIGA|Jumlah kromosom nomor 21 pada penderita sindrom Down
XXY|Susunan kromosom kelamin pada sindrom Klinefelter
XYY|Susunan kromosom kelamin pada sindrom Jacobs
XXX|Susunan kromosom kelamin pada perempuan super
SUPER|Perempuan berkromosom XXX disebut wanita ...
PEREMPUAN|Jenis kelamin penderita sindrom Turner
LAKILAKI|Jenis kelamin penderita sindrom Klinefelter (tulis tanpa spasi)
PENDEK|Ciri tinggi badan penderita sindrom Turner
MANDUL|Keadaan kesuburan pada umumnya penderita Turner dan Klinefelter
SUMBING|Celah bibir yang sering terdapat pada sindrom Patau
SELSABIT|Nama lain sikla (tulis tanpa spasi)
VALIN|Asam amino pengganti glutamat pada anemia sel sabit
GLUTAMAT|Asam amino yang digantikan valin pada anemia sel sabit
HEMOGLOBIN|Protein yang berubah pada anemia sel sabit
MALARIA|Penyakit yang lebih sulit menyerang pembawa sifat sel sabit
ALBINO|Kelainan tanpa pigmen akibat mutasi gen
THALASSEMIA|Mutasi gen globin yang menyebabkan anemia turunan
FIBROSIS|Mutasi gen CFTR yang mengentalkan lendir paru-paru disebut ... kistik
PROGERIA|Penuaan dini pada anak akibat mutasi
HEMOFILIA|Mutasi gen faktor pembeku darah
MARFAN|Sindrom jari panjang akibat mutasi gen fibrilin
MOZAIK|Individu dengan susunan genetik sel yang berbeda-beda
EVOLUSI|Mutasi menjadi bahan baku proses ... makhluk hidup
VARIASI|Keragaman sifat yang bertambah karena mutasi
AMES|Uji bakteri untuk mengetahui sifat mutagen suatu zat disebut uji ...
SALMONELLA|Bakteri yang dipakai pada uji Ames
AMNIO|Pemeriksaan kromosom janin dari air ketuban disebut ...sentesis
KARIOTIPE|Pemeriksaan susunan kromosom untuk menemukan kelainan` },

  { id: 'waris', nama: 'Pewarisan sifat manusia', ikon: '👨‍👩‍👧', soal: `
HEREDITAS|Pewarisan sifat dari orang tua kepada keturunannya
MENDEL|Bapak genetika yang meneliti kacang ercis
ERCIS|Tanaman kacang yang disilangkan Mendel
PARENTAL|Induk persilangan yang dilambangkan P
FILIAL|Keturunan yang dilambangkan F
GAMET|Sel kelamin
DOMINAN|Sifat yang menutupi sifat pasangannya
RESESIF|Sifat yang tertutupi oleh sifat pasangannya
INTERMEDIAT|Sifat campuran karena kedua alel sama kuat
GENOTIPE|Susunan gen suatu individu
FENOTIPE|Sifat yang tampak dari luar
HOMOZIGOT|Pasangan alel yang sama, misalnya AA
HETEROZIGOT|Pasangan alel yang berbeda, misalnya Aa
MONOHIBRID|Persilangan dengan satu sifat beda
DIHIBRID|Persilangan dengan dua sifat beda
SEGREGASI|Hukum I Mendel, pemisahan alel secara bebas
ASORTASI|Hukum II Mendel, pengelompokan gen secara bebas
PUNNETT|Diagram kotak untuk menentukan hasil persilangan
TESTCROSS|Persilangan individu dengan induk yang homozigot resesif
BACKCROSS|Persilangan keturunan pertama dengan salah satu induknya
PEDIGREE|Peta silsilah keluarga
KARIER|Pembawa sifat yang tampak normal
AUTOSOM|Kromosom tubuh, berjumlah 22 pasang pada manusia
GONOSOM|Kromosom seks
KARIOTIPE|Susunan kromosom lengkap suatu individu
TAUTAN|Gen-gen yang terletak pada kromosom yang sama
EPISTASIS|Gen yang menutupi gen lain yang bukan alelnya
HIPOSTASIS|Gen yang tertutupi oleh gen lain yang bukan alelnya
POLIGEN|Pewarisan sifat oleh banyak gen, misalnya tinggi badan
KEMBAR|Dua anak yang lahir dari satu kehamilan
IDENTIK|Dua bersaudara yang berasal dari satu zigot disebut kembar ...
FRATERNAL|Dua bersaudara yang berasal dari dua zigot disebut kembar ...
ALBINO|Kelainan karena tubuh tidak membentuk melanin
BUTAWARNA|Kelainan terpaut X yang sulit membedakan merah dan hijau
ISHIHARA|Tes berupa gambar titik-titik warna untuk memeriksa penglihatan
HEMOFILIA|Kelainan terpaut X yang membuat darah sukar membeku
VICTORIA|Ratu Inggris yang menjadi pembawa sifat darah sukar membeku
THALASSEMIA|Kelainan darah menurun akibat gangguan pembentukan hemoglobin
POLIDAKTILI|Kelainan berupa jumlah jari lebih dari normal
HUNTINGTON|Penyakit saraf menurun akibat alel dominan yang muncul saat dewasa
KODOMINAN|Sifat dua alel yang sama-sama muncul, misalnya golongan darah AB
GANDA|Golongan darah ABO dikendalikan oleh alel ...
RHESUS|Sistem golongan darah selain ABO yang diwariskan dari orang tua
LETAL|Sebutan alel yang menyebabkan kematian
EUGENIKA|Upaya memperbaiki sifat keturunan manusia
GREGOR|Nama depan Mendel
AUSTRIA|Negara asal Mendel pada masanya
BIARAWAN|Pekerjaan Mendel selain meneliti
PISUM|Nama genus kacang ercis
SATIVUM|Pisum ... adalah nama ilmiah ercis
TUJUH|Jumlah sifat beda ercis yang diteliti Mendel
UNGU|Warna bunga ercis yang dominan
PUTIH|Warna bunga ercis yang resesif
BULAT|Bentuk biji ercis yang dominan
KISUT|Bentuk biji ercis yang resesif
KUNING|Warna biji ercis yang dominan
HIJAU|Warna biji ercis yang resesif
TINGGI|Ukuran batang ercis yang dominan
PENDEK|Ukuran batang ercis yang resesif
SENDIRI|Ercis mudah diteliti karena dapat menyerbuk ...
GALUR|Tanaman yang selalu menghasilkan keturunan sama disebut ... murni
MURNI|Galur ... adalah tanaman dengan sifat homozigot
KASTRASI|Pembuangan benang sari sebelum penyilangan
SILANG|Penyerbukan yang dilakukan Mendel antara dua tanaman berbeda disebut penyerbukan ...
CORRENS|Ilmuwan yang menemukan kembali hukum Mendel bersama de Vries
TSCHERMAK|Ilmuwan Austria yang ikut menemukan kembali hukum Mendel
BATESON|Ilmuwan yang memperkenalkan istilah genetika
ALEL|Gen sepasang yang mengatur sifat yang sama
GEN|Faktor keturunan menurut istilah sekarang
FAKTOR|Istilah Mendel untuk gen
LOKUS|Tempat gen di kromosom
BESAR|Alel dominan dilambangkan dengan huruf ...
KECIL|Alel resesif dilambangkan dengan huruf ...
TIGASATU|Perbandingan fenotipe F2 monohibrid dominan penuh (tulis tanpa spasi)
SEMBILAN|Angka pertama perbandingan F2 dihibrid
ENAMBELAS|Jumlah kotak persilangan dihibrid (tulis tanpa spasi)
EMPAT|Jumlah macam gamet dari individu AaBb
DUA|Jumlah macam gamet dari individu Aa
DELAPAN|Jumlah macam gamet dari individu AaBbCc
TRIHIBRID|Persilangan dengan tiga sifat beda
RESIPROK|Persilangan dengan menukar jenis kelamin induk
SERAGAM|Keadaan sifat F1 dari induk galur murni
PELUANG|Kemungkinan munculnya suatu sifat pada keturunan
MERAHMUDA|Warna F1 bunga Mirabilis merah dan putih (tulis tanpa spasi)
MIRABILIS|Bunga pukul empat contoh dominansi tidak penuh
RASIO|Perbandingan sifat pada keturunan
INTERAKSI|Pembentukan pial ayam oleh dua gen disebut ... gen
WALNUT|Pial ayam bergenotipe R_P_
ROSE|Pial ayam bergerigi yang disebut pial mawar
PEA|Pial ayam berbentuk biji
SINGLE|Pial ayam bilah bergenotipe rrpp
KRIPTOMERI|Gen dominan yang tersembunyi bila sendiri
LINARIA|Tanaman contoh kriptomeri
POLIMERI|Banyak gen yang memengaruhi satu sifat secara bertingkat
GANDUM|Tanaman contoh polimeri pada warna biji
ATAVISME|Munculnya kembali sifat nenek moyang
KOMPLEMEN|Dua gen yang saling melengkapi disebut gen ...ter
NILSSON|Ilmuwan ...-Ehle yang meneliti polimeri pada gandum
SEPASANG|Jumlah kromosom kelamin manusia
PEREMPUAN|Jenis kelamin manusia berkromosom XX
LAKILAKI|Jenis kelamin manusia berkromosom XY (tulis tanpa spasi)
AYAH|Orang tua pemberi kromosom Y
IBU|Orang tua yang mewariskan kromosom X kepada anak laki-laki
SPERMA|Sel pembawa kromosom X atau Y
OVUM|Sel telur yang selalu membawa kromosom X
SETENGAH|Peluang memperoleh anak laki-laki pada setiap kelahiran
BARR|Kromosom X yang tidak aktif disebut badan ...
SEKS|Sifat pada kromosom X atau Y disebut terpaut ...
HOLANDRIK|Sifat yang hanya diwariskan lewat kromosom Y
MORGAN|Ilmuwan penemu pautan seks
DROSOPHILA|Lalat buah yang diteliti Morgan
MERAH|Warna mata lalat buah normal
MATA|Organ lalat buah yang warnanya diteliti Morgan
CENTIMORGAN|Satuan jarak antargen
PETA|Gambar letak gen pada kromosom disebut ... kromosom
REKOMBINAN|Keturunan dengan kombinasi sifat baru
PROTANOPIA|Buta warna merah
DEUTANOPIA|Buta warna hijau
TRITANOPIA|Buta warna biru
PARSIAL|Buta warna sebagian disebut buta warna ...
TOTAL|Buta warna yang hanya melihat hitam dan putih disebut buta warna ...
ROMANOV|Keluarga kaisar Rusia yang memiliki anak penderita hemofilia
ALEXEI|Putra kaisar Rusia penderita hemofilia
DARAH|Jaringan yang sulit membeku pada hemofilia
DUCHENNE|Kelemahan otot terpaut X disebut distrofi otot ...
OTOT|Jaringan yang melemah pada distrofi Duchenne
ANODONTIA|Kelainan tidak memiliki gigi
IKTIOSIS|Kulit bersisik yang diwariskan disebut ...
HIPERTRIKO|Tumbuhnya rambut berlebih di daun telinga disebut ...sis
WEBBED|Selaput di antara jari kaki yang terpaut Y disebut ... toes
JARI|Bagian tangan yang berlebih pada polidaktili
BRAKIDAKTIL|Kelainan jari pendek disebut ...i
SINDAKTILI|Kelainan jari yang menyatu
MELANIN|Pigmen yang tidak terbentuk pada albino
TIROSINASE|Enzim pembentuk melanin yang tidak ada pada albino
KULIT|Bagian tubuh yang sangat pucat pada albino
SEPEREMPAT|Peluang anak albino dari dua orang tua pembawa sifat
FENILALANIN|Asam amino yang menumpuk pada penderita PKU
PKU|Singkatan fenilketonuria
ALKAPTON|Penyakit turunan dengan urine menghitam disebut ...uria
HITAM|Warna urine penderita alkaptonuria setelah terkena udara
GALAKTO|Gangguan turunan mengolah gula susu disebut ...semia
TAYSACHS|Penyakit saraf turunan akibat penumpukan lipid (tulis tanpa spasi)
FIBROSIS|Lendir kental pada paru-paru yang diwariskan disebut ... kistik
KISTIK|Fibrosis ... adalah penyakit turunan dengan lendir kental
SIKLA|Kelainan eritrosit bulan sabit yang diwariskan
MAYOR|Thalassemia berat disebut thalassemia ...
MINOR|Thalassemia ringan pada pembawa sifat disebut thalassemia ...
TRANSFUSI|Tindakan rutin bagi penderita thalassemia berat
DIABETES|Kencing manis yang kecenderungannya dapat diwariskan
ASMA|Sesak napas berbunyi mengi yang kecenderungannya dapat diwariskan
KEPALA|Bagian tubuh yang mengalami kebotakan
HORMON|Zat yang membuat kebotakan lebih sering pada laki-laki
LANDSTEINER|Penemu penggolongan darah ABO
BERNSTEIN|Ilmuwan yang menjelaskan pewarisan golongan darah ABO
MULTIPEL|Golongan darah ABO diatur oleh alel ...
TIGA|Jumlah alel pengatur golongan darah ABO
POSITIF|Rhesus dengan faktor D disebut Rh ...
NEGATIF|Rhesus tanpa faktor D disebut Rh ...
ERITRO|Kelainan bayi karena beda rhesus disebut ...blastosis
KEDUA|Kehamilan ke berapa yang berisiko karena beda rhesus
LIDAH|Kemampuan menggulung ... merupakan sifat dominan
LESUNG|Cekungan pada pipi yang merupakan sifat dominan disebut ... pipi
RAMBUT|Bagian tubuh yang bentuk lurus atau keritingnya diwariskan
KERITING|Bentuk rambut yang dominan terhadap lurus
CUPING|Bagian telinga yang menggantung sebagai sifat dominan disebut ... telinga
WIDOW|Garis rambut meruncing di dahi disebut ...s peak
PTC|Zat pahit untuk menguji perasa pengecap yang diwariskan
TASTER|Orang yang dapat merasakan pahit PTC
KIDAL|Orang yang cenderung memakai tangan kiri
LINGKUNGAN|Faktor luar yang memengaruhi fenotipe
GIZI|Faktor makanan yang memengaruhi tinggi badan
POLIGENIK|Sifat yang diatur oleh banyak gen
SIDIKJARI|Pola garis ujung jari yang unik pada setiap orang (tulis tanpa spasi)
MONOZIGOT|Istilah ilmiah kembar identik
DIZIGOT|Istilah ilmiah kembar fraternal
SIAM|Kembar yang tubuhnya berdempetan
PROBAND|Orang yang menjadi awal penelusuran silsilah
KOTAK|Lambang laki-laki pada peta silsilah
LINGKARAN|Lambang perempuan pada peta silsilah
ARSIR|Tanda pada lambang penderita di peta silsilah
GARIS|Tanda penghubung perkawinan pada peta silsilah
GENERASI|Baris angka Romawi pada peta silsilah menunjukkan ...
KONSELING|Nasihat bagi pasangan tentang penyakit turunan disebut ... genetik
EUFENIKA|Upaya memperbaiki fenotipe dengan pengobatan atau diet
GALTON|Ilmuwan pencetus istilah eugenika
KERABAT|Perkawinan antar... dekat meningkatkan peluang penyakit resesif
SEPUPU|Anak paman atau bibi yang disebut dalam perkawinan kerabat
KROMOSOM|Pembawa gen yang diwariskan orang tua
MITOKONDRIA|Organel yang penyakitnya hanya diwariskan dari ibu
LEBER|Penyakit saraf mata yang diwariskan lewat mitokondria
MARFAN|Sindrom dominan dengan tubuh tinggi dan jari panjang
AKONDRO|Kekerdilan karena alel dominan disebut ...plasia
GOLONGAN|Sifat A, B, AB, dan O disebut ... darah
KROMATID|Lengan kembar kromosom yang bertukar saat pindah silang
KIASMA|Titik persilangan pada peristiwa pindah silang
INBREEDING|Istilah Inggris perkawinan sekerabat
POPULASI|Kelompok tempat frekuensi alel suatu sifat dihitung
BUTA|Kelainan ... warna diperiksa dengan buku Ishihara
VARIASI|Perbedaan sifat antara kakak dan adik` }
].map(t => Object.assign(t, { soal: t.soal.trim().split('\n').map(b => b.trim().split('|')) }));
