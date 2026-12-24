/* Bank soal teka-teki silang per materi (biologi SMA/MA).
   Satu baris = satu soal: JAWABAN|petunjuk. Jawaban satu kata, huruf A–Z saja, 3–11 huruf.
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
BINOMIAL|Sistem penamaan ilmiah dengan dua kata disebut ... nomenklatur` },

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
HOOKE|Ilmuwan yang pertama memberi nama sel setelah mengamati gabus` },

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
VERTEBRATA|Kelompok hewan bertulang belakang` },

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
FABACEAE|Suku polong-polongan, contohnya kedelai` },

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
VOLVA|Sisa selubung berbentuk cawan di pangkal tangkai jamur` },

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
TALUS|Tubuh alga yang tidak memiliki akar, batang, dan daun sejati` },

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
KOCH|Ilmuwan Jerman penemu bakteri penyebab TBC` },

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
MENOPAUSE|Berhentinya haid secara permanen` },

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
AGLUTINASI|Penggumpalan kuman oleh antibodi` },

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
PARKINSON|Penyakit tremor akibat kekurangan dopamin` },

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
BIANG|Ruam gatal akibat tersumbatnya kelenjar keringat disebut ... keringat` },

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
TROMBUS|Gumpalan darah yang menyumbat pembuluh` },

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
BERSIN|Refleks mengeluarkan debu dari hidung` },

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
KRAM|Kontraksi otot mendadak yang terasa nyeri` },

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
INGENHOUSZ|Ilmuwan yang membuktikan tumbuhan air melepas oksigen saat terkena cahaya` },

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
TELOFASE|Tahap ketika membran inti terbentuk kembali` },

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
OPARIN|Ilmuwan Rusia pencetus teori sup purba` },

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
SIKLA|Kelainan sel darah merah berbentuk bulan sabit disebut anemia sel ...` },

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
EUGENIKA|Upaya memperbaiki sifat keturunan manusia` }
].map(t => Object.assign(t, { soal: t.soal.trim().split('\n').map(b => b.trim().split('|')) }));
