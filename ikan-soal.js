/* Soal game Ikan Lapar: soal pendek dan mudah tentang ikan dan ekosistem perairan.
   SOAL_PERAIRAN = 50 soal untuk tiap perairan (kuncinya sama dengan id di PERAIRAN, ikan.js); SOAL_IKAN_UMUM dipakai sesudahnya.
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_IKAN (index.html) dan di sw.js. */
const SOAL_IKAN_UMUM = `
Alat pernapasan ikan?|Insang|Paru-paru|Trakea
Ikan bergerak maju terutama dengan?|Sirip ekor|Sirip dada|Tutup insang
Bagian yang menutupi insang ikan?|Operkulum|Sisik|Gurat sisi
Organ yang membantu ikan mengapung?|Gelembung renang|Lambung|Hati
Penutup tubuh kebanyakan ikan?|Sisik|Rambut|Bulu
Gurat sisi pada ikan berguna untuk merasakan?|Getaran air|Warna|Rasa manis
Jantung ikan mempunyai berapa ruang?|Dua|Tiga|Empat
Ikan termasuk hewan berdarah?|Dingin|Panas|Putih
Peredaran darah ikan termasuk peredaran darah?|Tunggal|Ganda|Terbuka
Kebanyakan ikan berkembang biak dengan?|Bertelur|Bertunas|Membelah diri
Pembuahan pada kebanyakan ikan terjadi di?|Luar tubuh|Dalam tubuh|Dalam cangkang
Bentuk tubuh ikan yang lancip di kedua ujung disebut?|Streamline|Asimetris|Radial
Ikan termasuk kelompok hewan?|Vertebrata|Avertebrata|Protista
Rangka ikan hiu tersusun dari?|Tulang rawan|Tulang keras|Kitin
Ikan yang rangkanya dari tulang rawan?|Pari|Tongkol|Lele
Kelompok ikan bertulang rawan?|Chondrichthyes|Osteichthyes|Amphibia
Kelompok ikan bertulang sejati?|Osteichthyes|Chondrichthyes|Reptilia
Ikan berikut yang bertulang sejati?|Bandeng|Hiu|Pari
Hewan laut yang bernapas dengan paru-paru?|Lumba-lumba|Hiu|Pari
Paus termasuk kelompok?|Mamalia|Ikan|Amfibi
Penyu termasuk kelompok?|Reptil|Ikan|Amfibi
Hewan laut berikut yang bukan ikan?|Cumi-cumi|Kuda laut|Belut laut
Kuda laut termasuk kelompok?|Ikan|Reptil|Moluska
Pada kuda laut, yang mengerami telur adalah?|Jantan|Betina|Anaknya
Ubur-ubur dan cumi-cumi bergerak dengan?|Semburan air|Kaki beruas|Sayap
Sel penyengat pada ubur-ubur disebut?|Knidosit|Neuron|Osteosit
Ubur-ubur termasuk filum?|Cnidaria|Mollusca|Arthropoda
Terumbu karang dibentuk oleh hewan kecil bernama?|Polip|Kopepoda|Larva
Alga yang hidup di dalam tubuh karang?|Zooxanthellae|Spirogyra|Sargassum
Karang yang kehilangan alganya karena air terlalu hangat mengalami?|Pemutihan|Pelapukan|Pembuahan
Hubungan ikan badut dan anemon laut?|Mutualisme|Parasitisme|Predasi
Hubungan ikan remora dan hiu biasanya disebut?|Komensalisme|Parasitisme|Kompetisi
Hubungan hiu yang memakan ikan lain?|Predasi|Mutualisme|Komensalisme
Dua ikan berebut makanan yang sama disebut?|Kompetisi|Mutualisme|Predasi
Produsen utama di laut lepas?|Fitoplankton|Ikan kecil|Hiu
Hewan kecil yang melayang terbawa arus?|Zooplankton|Nekton|Bentos
Makhluk yang hidup di dasar perairan disebut?|Bentos|Plankton|Neuston
Hewan air yang berenang aktif disebut?|Nekton|Plankton|Bentos
Ikan pemakan fitoplankton berperan sebagai?|Konsumen I|Produsen|Pengurai
Dalam rantai makanan laut, hiu biasanya menjadi?|Konsumen puncak|Produsen|Pengurai
Urutan yang benar: fitoplankton, udang kecil, ikan kecil, lalu?|Ikan besar|Rumput laut|Bakteri
Fitoplankton membuat makanan dengan?|Fotosintesis|Berburu|Pembusukan
Sumber energi utama ekosistem laut?|Matahari|Bulan|Garam
Pada rantai makanan, energi yang sampai ke tingkat atas?|Semakin sedikit|Semakin banyak|Tetap sama
Jumlah predator puncak di alam biasanya?|Paling sedikit|Paling banyak|Sama dengan produsen
Jika semua hiu hilang, ikan mangsanya mula-mula akan?|Bertambah|Habis|Berubah jadi hiu
Jika fitoplankton habis, ikan di laut akan?|Kekurangan makanan|Bertambah banyak|Tidak terpengaruh
Pengurai di dasar laut?|Bakteri|Udang|Kepiting
Beberapa rantai makanan yang saling terhubung disebut?|Jaring-jaring makanan|Piramida|Populasi
Hewan pemakan daging disebut?|Karnivora|Herbivora|Omnivora
Hewan pemakan tumbuhan disebut?|Herbivora|Karnivora|Omnivora
Sekumpulan ikan sejenis di satu tempat disebut?|Populasi|Komunitas|Bioma
Semua ikan, karang, dan alga di satu tempat membentuk?|Komunitas|Individu|Populasi
Air, cahaya, dan suhu termasuk faktor?|Abiotik|Biotik|Genetik
Ikan dan alga termasuk faktor?|Biotik|Abiotik|Kimia
Tumbuhan berbunga yang hidup di dasar laut dangkal?|Lamun|Rumput laut|Eceng gondok
Rumput laut sebenarnya termasuk?|Alga|Tumbuhan berbunga|Lumut
Hutan di pantai yang berakar napas?|Mangrove|Pinus|Sabana
Akar mangrove menjadi tempat ikan muda untuk?|Berlindung|Bertelur di udara|Tidur musim dingin
Hewan laut pemakan lamun yang dilindungi?|Dugong|Hiu paus|Tuna
Ikan terbesar di dunia?|Hiu paus|Hiu putih|Marlin
Makanan utama hiu paus?|Plankton|Anjing laut|Penyu
Hewan terbesar di laut?|Paus biru|Hiu paus|Cumi-cumi raksasa
Ikan berenang bergerombol antara lain untuk?|Menghindari pemangsa|Menghangatkan air|Menghasilkan garam
Warna perut ikan yang terang membuatnya sulit dilihat dari?|Bawah|Atas|Samping
Hewan yang mengubah warna agar mirip lingkungannya melakukan?|Kamuflase|Autotomi|Hibernasi
Cumi-cumi mengeluarkan tinta untuk?|Mengelabui musuh|Menarik mangsa|Mewarnai telur
Ikan buntal menggembung untuk?|Menakuti pemangsa|Berenang cepat|Mencari makan
Cahaya dari tubuh ikan laut dalam disebut?|Bioluminesensi|Fotosintesis|Fermentasi
Umpan bercahaya ikan pemancing dibuat oleh?|Bakteri|Lumut|Jamur
Laut dalam gelap karena tidak terjangkau?|Cahaya matahari|Air|Garam
Makhluk laut dalam banyak memakan sisa yang jatuh dari atas, disebut?|Salju laut|Hujan laut|Pasir laut
Semakin dalam laut, tekanan airnya?|Semakin besar|Semakin kecil|Tetap
Ikan air laut banyak minum karena tubuhnya cenderung?|Kehilangan air|Kelebihan air|Kekurangan garam
Ikan air tawar mengeluarkan urine yang?|Banyak dan encer|Sedikit dan pekat|Tidak ada
Perpindahan air melalui selaput semipermeabel?|Osmosis|Difusi oksigen|Endositosis
Ikan bernapas memakai?|Oksigen terlarut|Gelembung hidrogen|Garam laut
Gas yang dilepas ikan saat bernapas?|Karbon dioksida|Oksigen|Nitrogen
Ikan salmon bertelur di?|Sungai|Laut dalam|Pantai pasir
Ikan yang dapat mengambil oksigen dari udara dengan labirin?|Gurami|Tuna|Hiu
Ikan air tawar khas sungai Kalimantan berikut?|Seluang|Tuna|Kerapu
Ikan hias dilindungi dari sungai Kalimantan dan Sumatra?|Arwana|Mujair|Lele
Ikan pemangsa bertubuh panjang di sungai dan rawa Kalimantan?|Toman|Sepat|Seluang
Lele mencari makan dalam air keruh dengan bantuan?|Sungut|Sirip ekor|Sisik
Merkuri di sungai dapat menumpuk pada ikan, terutama ikan?|Pemangsa puncak|Pemakan alga|Yang baru menetas
Penumpukan racun yang makin tinggi di sepanjang rantai makanan?|Biomagnifikasi|Fotosintesis|Suksesi
Ledakan alga akibat kelebihan pupuk di perairan?|Eutrofikasi|Erosi|Evaporasi
Eutrofikasi membuat ikan mati karena kekurangan?|Oksigen|Karbon dioksida|Garam
Menangkap ikan secara berlebihan disebut?|Overfishing|Restorasi|Budidaya
Menangkap ikan dengan bom merusak?|Terumbu karang|Awan|Arus laut
Cara menangkap ikan yang ramah lingkungan?|Memancing|Memakai racun|Memakai bom
Ikan kecil sebaiknya dilepas kembali supaya sempat?|Berkembang biak|Berubah jenis|Berhenti makan
Penyu sering menelan plastik karena mengira itu?|Ubur-ubur|Karang|Pasir
Plastik yang hancur menjadi butiran sangat kecil disebut?|Mikroplastik|Plankton|Sedimen
Cara mengurangi sampah plastik di laut?|Memakai tas kain|Membakarnya di kapal|Menguburnya di pantai
Memelihara ikan di kolam atau keramba disebut?|Budidaya|Migrasi|Perburuan
Anak ikan yang baru menetas disebut?|Larva|Nimfa|Pupa
Sumber gizi utama dari daging ikan?|Protein|Serat|Karbohidrat
Asam lemak baik yang banyak terdapat pada ikan laut?|Omega-3|Asam sitrat|Asam laktat
Udang termasuk kelompok?|Crustacea|Pisces|Insecta
Rangka luar udang mengandung?|Kitin|Selulosa|Tulang rawan
Udang bertambah besar setelah?|Berganti kulit|Berkepompong|Bertunas
Bintang laut termasuk filum?|Echinodermata|Cnidaria|Mollusca
Kerang penghasil mutiara termasuk filum?|Mollusca|Arthropoda|Porifera
Mutiara terbentuk ketika kerang melapisi?|Benda asing|Telurnya|Makanannya
Spons laut termasuk filum?|Porifera|Annelida|Chordata
Gurita mempunyai berapa lengan?|Delapan|Enam|Sepuluh
Ikan terbang keluar dari air terutama untuk?|Menghindari pemangsa|Bernapas|Bertelur
Pari manta memakan?|Plankton|Penyu|Lamun
Ikan betina melepaskan sel?|Telur|Sperma|Darah
Buaya bernapas dengan?|Paru-paru|Insang|Kulit
`.trim().split('\n').map(b => b.trim().split('|'));
const SOAL_PERAIRAN = {
  karang: `
Hewan pembangun terumbu karang?|Karang batu|Bintang laut|Kepiting
Kerangka karang batu tersusun dari?|Kalsium karbonat|Kitin|Selulosa
Karang keras tumbuh baik di air yang?|Jernih dan hangat|Keruh dan dingin|Tawar dan gelap
Terumbu karang umumnya tumbuh di laut?|Dangkal|Sangat dalam|Beku
Zooxanthellae memberi karang?|Hasil fotosintesis|Kalsium murni|Air tawar
Karang memberi zooxanthellae?|Tempat tinggal|Cahaya|Telur
Hubungan karang dan zooxanthellae?|Mutualisme|Parasitisme|Kompetisi
Warna karang terutama berasal dari?|Alga di jaringannya|Pasir|Garam
Karang yang memutih masih bisa pulih jika?|Suhu air kembali normal|Air makin panas|Sinar matahari hilang
Penyebab utama pemutihan karang?|Naiknya suhu laut|Turunnya gelombang|Banyaknya ikan
Terumbu yang tumbuh menempel di tepi pantai?|Terumbu tepi|Atol|Terumbu penghalang
Terumbu karang berbentuk cincin mengelilingi laguna?|Atol|Delta|Terumbu tepi
Terumbu yang dipisahkan laguna dari daratan?|Terumbu penghalang|Terumbu tepi|Gosong pasir
Wilayah laut dengan jenis karang terbanyak di dunia?|Segitiga Terumbu Karang|Laut Tengah|Laut Baltik
Taman laut terkenal di Papua Barat Daya?|Raja Ampat|Bunaken|Karimunjawa
Taman laut terkenal di Sulawesi Utara?|Bunaken|Wakatobi|Raja Ampat
Taman nasional laut di Sulawesi Tenggara?|Wakatobi|Bunaken|Komodo
Terumbu karang melindungi pantai dari?|Gelombang|Hujan|Angin gunung
Terumbu karang dijuluki hutan hujan di laut karena?|Kaya jenis makhluk hidup|Banyak pohon|Sering hujan
Bintang laut yang memakan polip karang?|Mahkota duri|Bintang biru|Bintang pasir
Siput besar pemangsa bintang laut mahkota duri?|Triton|Bekicot|Keong mas
Ikan pembersih parasit di tubuh ikan lain?|Wrasse pembersih|Lepu ayam|Kerapu
Ikan yang tinggal di antara tentakel anemon?|Ikan badut|Tongkol|Bandeng
Ikan badut tahan sengatan anemon karena?|Lapisan lendirnya|Sisik besi|Cangkangnya
Semua ikan badut mula-mula berkelamin?|Jantan|Betina|Tidak punya kelamin
Dalam kelompok ikan badut, yang terbesar adalah?|Betina|Jantan|Anaknya
Kerang raksasa di terumbu karang disebut?|Kima|Tiram|Remis
Kima mendapat sebagian makanan dari?|Alga di mantelnya|Ikan besar|Pasir
Ikan kakatua memakan?|Alga di karang|Hiu|Burung laut
Jika ikan pemakan alga habis, karang akan?|Tertutup alga|Tumbuh lebih cepat|Berubah jadi batu bara
Hewan terumbu yang berduri dan pemakan alga?|Bulu babi|Teripang|Ubur-ubur
Teripang membantu ekosistem dengan?|Membersihkan pasir|Memangsa hiu|Membuat cahaya
Karang berkembang biak secara aseksual dengan?|Bertunas|Bertelur|Beranak
Pelepasan telur dan sperma karang serentak disebut?|Pemijahan massal|Migrasi|Metamorfosis
Larva karang yang berenang bebas disebut?|Planula|Berudu|Nimfa
Tentakel polip karang dipakai untuk?|Menangkap plankton|Berjalan|Bernapas di udara
Kebanyakan polip karang mencari makan pada?|Malam hari|Siang hari|Musim hujan saja
Transplantasi karang adalah usaha?|Menanam potongan karang|Mengambil ikan hias|Menambang pasir
Racun yang sering dipakai menangkap ikan hias secara ilegal?|Sianida|Garam dapur|Cuka
Endapan lumpur merusak karang karena?|Menghalangi cahaya|Menambah oksigen|Mendinginkan air
Menginjak karang saat berwisata dapat?|Mematahkan karang|Menyuburkan karang|Memutihkan pasir
Jangkar kapal sebaiknya dipasang pada?|Pelampung tambat|Karang besar|Kima
Pengasaman laut terjadi karena air menyerap?|Karbon dioksida|Oksigen|Helium
Pengasaman laut membuat karang sulit membentuk?|Kerangka kapur|Lendir|Tentakel
Belut laut yang bersembunyi di celah karang?|Moray|Sidat|Lele
Ikan berduri beracun yang mirip batu?|Ikan batu|Ikan terbang|Ikan mas
Sirip ikan lepu ayam berbahaya karena?|Berbisa|Bercahaya|Beraliran listrik
Udang kecil berwarna yang membersihkan ikan?|Udang pembersih|Udang rebon|Udang galah
Hewan seperti bunga yang menempel di dasar laut?|Anemon|Lamun|Teratai
Penyu pemakan spons di terumbu karang?|Penyu sisik|Penyu belimbing|Penyu hijau dewasa`,
  sungai: `
Bagian sungai tempat aliran bermula?|Hulu|Hilir|Muara
Bagian sungai tempat bertemu laut?|Muara|Hulu|Jeram
Arus sungai paling deras biasanya di?|Hulu|Hilir|Muara
Air di hulu sungai umumnya?|Dingin dan jernih|Asin|Hangat dan keruh
Ikan di sungai berarus deras umumnya bertubuh?|Ramping|Bulat besar|Sangat lebar
Sungai terpanjang di Indonesia?|Kapuas|Barito|Mahakam
Sungai yang melewati kota Sampit?|Mentaya|Kapuas|Musi
Sungai besar di Kalimantan Timur?|Mahakam|Musi|Bengawan Solo
Mamalia air tawar langka di Sungai Mahakam?|Pesut|Dugong|Paus biru
Pesut bernapas dengan?|Paru-paru|Insang|Kulit
Ekosistem sungai termasuk ekosistem perairan?|Mengalir|Tergenang|Asin
Istilah untuk perairan mengalir?|Lotik|Lentik|Pelagik
Produsen yang menempel pada batu sungai?|Alga|Udang|Bakteri pembusuk
Lapisan licin berisi alga di batu sungai?|Perifiton|Sedimen|Humus
Sumber energi penting di sungai kecil berhutan?|Daun gugur|Garam|Pasir
Daun yang jatuh ke sungai diuraikan oleh?|Jamur dan bakteri|Ikan toman|Burung raja udang
Hewan yang memakan serpihan sampah organik disebut?|Detritivor|Karnivora|Produsen
Larva serangga air yang menandakan air bersih?|Larva lalat sehari|Larva nyamuk rumah|Cacing sutra
Banyaknya cacing sutra di sungai menandakan?|Pencemaran organik|Air sangat bersih|Air asin
Makhluk hidup penanda mutu lingkungan disebut?|Bioindikator|Dekomposer|Katalis
Air sungai Kalimantan berwarna seperti teh karena?|Zat dari gambut|Tinta cumi|Garam laut
Air hitam dari rawa gambut bersifat?|Asam|Sangat basa|Asin
Tumbuhan di tepi sungai berguna untuk?|Mencegah erosi|Menambah garam|Menahan cahaya bulan
Hutan ditebang di hulu, sungai menjadi?|Keruh|Asin|Beku
Pengendapan lumpur di dasar sungai disebut?|Sedimentasi|Evaporasi|Kondensasi
Penambangan emas liar sering mencemari sungai dengan?|Merkuri|Kapur|Yodium
Limbah deterjen berlebihan di sungai memicu?|Ledakan alga|Air bersih|Naiknya oksigen
Limbah organik diuraikan bakteri dengan memakai?|Oksigen|Emas|Cahaya bulan
Kebutuhan oksigen bakteri untuk mengurai limbah disebut?|BOD|DNA|ATP
Semakin tinggi BOD, air semakin?|Tercemar|Bersih|Jernih
Air deras kaya oksigen karena?|Bercampur udara|Mengandung garam|Selalu panas
Alat untuk mengukur kejernihan air?|Cakram Secchi|Barometer|Termometer
Nilai pH air yang netral?|7|2|12
Ikan toman termasuk pemakan?|Daging|Lumut|Kayu
Induk toman menjaga?|Anak-anaknya|Sarang burung|Telur buaya
Seluang berperan sebagai makanan bagi?|Ikan pemangsa|Alga|Bakteri kloroplas
Udang galah dewasa hidup di?|Air tawar|Laut dalam|Air mendidih
Larva udang galah memerlukan air?|Payau|Sangat dingin|Gambut kering
Ikan yang bermigrasi dari sungai ke laut untuk bertelur?|Sidat|Salmon|Lele
Ikan yang hidup di laut lalu bertelur di sungai disebut?|Anadrom|Katadrom|Bentik
Burung penangkap ikan di tepi sungai?|Raja udang|Pipit|Merpati
Primata Kalimantan yang pandai berenang?|Bekantan|Orangutan|Kukang
Buaya senyulong mudah dikenal dari?|Moncong yang ramping|Sirip punggung|Kumis panjang
Telur buaya menetas karena panas dari?|Sarangnya|Air laut|Tubuh ikan
Menangkap ikan dengan setrum berbahaya karena?|Membunuh ikan kecil juga|Menambah oksigen|Mengasinkan air
Ikan asing yang dilepas ke sungai dapat?|Mengalahkan ikan asli|Menambah hujan|Menghilangkan arus
Ikan sapu-sapu berasal dari?|Amerika Selatan|Kalimantan|Papua
Wilayah daratan yang airnya mengalir ke satu sungai?|Daerah aliran sungai|Laguna|Palung
Luapan air sungai ke daratan sekitarnya disebut?|Banjir|Pasang|Kemarau
Belokan sungai yang berkelok-kelok disebut?|Meander|Atol|Palung`,
  lamun: `
Lamun termasuk tumbuhan?|Berbunga|Lumut|Paku
Lamun mempunyai akar, batang, dan?|Daun|Spora saja|Tentakel
Batang lamun yang menjalar di bawah pasir disebut?|Rimpang|Umbi lapis|Sulur
Rumput laut berbeda dari lamun karena tidak punya?|Akar sejati|Sel|Klorofil
Penyerbukan lamun umumnya dibantu oleh?|Air|Angin|Lebah
Lamun hidup di laut dangkal karena memerlukan?|Cahaya matahari|Tekanan tinggi|Lumpur beracun
Hamparan lamun yang luas disebut?|Padang lamun|Sabana|Tundra
Akar lamun membantu pantai dengan?|Menahan pasir|Membuat garam|Menarik ombak
Daun lamun memperlambat?|Arus|Pasang bulan|Hujan
Padang lamun membuat air lebih jernih karena?|Lumpur mengendap|Garam hilang|Air menguap
Padang lamun menjadi tempat ikan muda untuk?|Tumbuh dan berlindung|Terbang|Berjemur
Dugong termasuk kelompok?|Mamalia|Ikan|Reptil
Nama lain dugong di Indonesia?|Duyung|Pesut|Lumba-lumba
Dugong bernapas di?|Permukaan air|Dasar laut|Dalam pasir
Dugong betina memberi makan anaknya dengan?|Susu|Plankton|Lamun kunyah
Dugong adalah hewan pemakan?|Tumbuhan|Daging|Segala
Dugong muncul ke permukaan untuk?|Mengambil napas|Mencari serangga|Mengeringkan kulit
Penyu pemakan lamun saat dewasa?|Penyu hijau|Penyu sisik|Penyu belimbing
Peran lamun dalam rantai makanan?|Produsen|Konsumen I|Pengurai
Peran dugong dalam rantai makanan?|Konsumen I|Produsen|Konsumen puncak
Rantai yang benar?|Lamun, baronang, barakuda|Barakuda, lamun, dugong|Baronang, lamun, hiu
Karbon yang disimpan lamun dan mangrove disebut?|Karbon biru|Karbon hitam|Karbon hijau daun
Lamun menyerap gas rumah kaca berupa?|Karbon dioksida|Oksigen|Nitrogen
Gas yang dihasilkan lamun saat fotosintesis?|Oksigen|Metana|Karbon monoksida
Alga dan hewan kecil yang menempel di daun lamun disebut?|Epifit dan epifauna|Akar serabut|Terumbu
Kuda laut berpegangan pada lamun dengan?|Ekor|Mulut|Sirip dada
Kuda laut memakan?|Udang kecil|Daun lamun|Kerang besar
Hewan yang menyaring makanan dan hidup di pasir lamun?|Kerang|Barakuda|Baronang
Kepiting berkembang dan tumbuh dengan cara?|Berganti cangkang|Bertunas|Menambah ruas ekor
Jumlah kaki kepiting, termasuk capitnya?|Sepuluh|Delapan|Enam
Bintang laut bergerak dengan?|Kaki tabung|Sirip|Ekor
Bintang laut dapat menumbuhkan kembali?|Lengannya|Tulang punggungnya|Siripnya
Ikan baronang terutama memakan?|Alga dan lamun|Kepiting|Cumi-cumi
Belanak dapat hidup di air payau karena mampu mengatur?|Kadar garam tubuh|Warna sisik|Detak ekor
Hewan laut mirip mentimun?|Teripang|Bulu babi|Kima
Bulu babi termasuk kelompok?|Echinodermata|Mollusca|Crustacea
Duri bulu babi berguna untuk?|Perlindungan|Fotosintesis|Bernapas di udara
Terlalu banyak bulu babi di padang lamun menyebabkan?|Lamun habis dimakan|Lamun berbunga|Air menjadi tawar
Pemangsa bulu babi dijaga agar?|Lamun tidak rusak|Air tidak asin|Ikan tidak berenang
Baling-baling perahu di air dangkal dapat?|Merusak lamun|Menyuburkan lamun|Menambah garam
Reklamasi pantai dapat menyebabkan?|Padang lamun hilang|Lamun bertambah|Laut membeku
Air yang keruh merugikan lamun karena?|Fotosintesis terhambat|Terlalu banyak oksigen|Akar membeku
Jenis lamun berdaun panjang di Indonesia?|Enhalus|Sargassum|Rafflesia
Saat air laut surut, lamun kadang?|Terlihat di permukaan|Berubah jadi karang|Berpindah tempat
Naik turunnya air laut karena tarikan bulan disebut?|Pasang surut|Arus balik|Tsunami
Wilayah pantai antara pasang tertinggi dan surut terendah?|Zona intertidal|Zona abisal|Zona hadal
Hewan yang hidup terkubur di pasir disebut?|Infauna|Plankton|Nekton
Bekas jalur makan dugong di padang lamun disebut?|Jejak makan|Sarang|Kepompong
Lamun, karang, dan mangrove saling?|Melindungi|Memangsa|Meracuni
Cara menjaga padang lamun?|Tidak membuang limbah|Mengeruk pasir|Menarik jangkar`,
  lepas: `
Wilayah perairan terbuka jauh dari pantai disebut?|Zona pelagik|Zona litoral|Zona bentik
Lapisan laut yang terkena cahaya matahari?|Zona fotik|Zona afotik|Zona hadal
Fotosintesis di laut terjadi di zona?|Fotik|Afotik|Abisal
Kedalaman zona fotik umumnya sampai sekitar?|200 meter|5 meter|5.000 meter
Fitoplankton menghasilkan sekitar berapa bagian oksigen dunia?|Setengah|Seperseratus|Seluruhnya
Fitoplankton bersel satu yang bercangkang silika?|Diatom|Amoeba|Ragi
Fitoplankton membutuhkan cahaya dan?|Zat hara|Tanah liat|Udara kering
Naiknya air dingin kaya zat hara ke permukaan?|Upwelling|Tsunami|Evaporasi
Daerah upwelling biasanya kaya akan?|Ikan|Gurun|Karang mati
Rata-rata kadar garam air laut?|Sekitar 3,5 persen|Sekitar 20 persen|0 persen
Kadar garam air laut disebut?|Salinitas|Densitas|Viskositas
Garam terbanyak dalam air laut?|Natrium klorida|Kalsium fosfat|Besi sulfat
Laut menutupi sekitar berapa bagian Bumi?|71 persen|30 persen|95 persen
Samudra terluas di dunia?|Pasifik|Hindia|Arktik
Samudra di selatan Pulau Jawa?|Hindia|Atlantik|Arktik
Samudra di utara Papua?|Pasifik|Atlantik|Hindia
Aliran besar air laut disebut?|Arus laut|Muara|Pasang
Arus laut permukaan terutama digerakkan oleh?|Angin|Ikan|Cahaya bulan
Arus hangat dari Pasifik ke Hindia lewat Indonesia?|Arlindo|Arus Teluk|Arus Labrador
Tubuh tuna berbentuk torpedo agar?|Hambatan air kecil|Mudah terapung|Tampak besar
Tuna harus terus berenang supaya?|Air melewati insangnya|Tidak terlihat|Tubuhnya dingin
Otot tuna berwarna merah karena banyak?|Mioglobin|Klorofil|Kalsium
Perpindahan hewan secara berkala ke tempat lain?|Migrasi|Mutasi|Adaptasi
Paus bungkuk bermigrasi untuk?|Mencari makan dan beranak|Mencari air tawar|Menghindari hujan
Paus biru menyaring makanan dengan?|Balin|Gigi taring|Paruh
Makanan utama paus biru?|Krill|Tuna|Penyu
Lumba-lumba mencari mangsa dengan?|Ekolokasi|Sinar inframerah|Sungut
Ekolokasi memanfaatkan?|Pantulan bunyi|Pantulan cahaya|Bau
Penyu terbesar di dunia?|Penyu belimbing|Penyu hijau|Penyu lekang
Makanan utama penyu belimbing?|Ubur-ubur|Karang|Kelapa
Penyu bertelur di?|Pantai berpasir|Laut lepas|Dasar laut
Jenis kelamin anak penyu dipengaruhi oleh?|Suhu pasir|Warna telur|Ukuran induk
Hiu mendeteksi listrik lemah dengan?|Ampula Lorenzini|Gurat ekor|Gelembung renang
Gigi hiu yang lepas akan?|Diganti gigi baru|Tidak tumbuh lagi|Berubah jadi sisik
Kulit hiu terasa kasar karena bersisik?|Plakoid|Sikloid|Ganoid
Hiu tidak memiliki?|Gelembung renang|Insang|Jantung
Sebagian jenis hiu berkembang biak dengan?|Melahirkan|Bertunas|Membelah diri
Penangkapan hiu untuk diambil siripnya berakibat?|Populasi hiu turun|Laut makin tawar|Ikan hiu bertambah
Ikan kecil bergerombol besar membentuk?|Kawanan|Koloni polip|Terumbu
Punggung ikan yang gelap menyulitkan dilihat dari?|Atas|Bawah|Depan
Jaring raksasa yang ikut menjerat lumba-lumba menghasilkan?|Tangkapan sampingan|Budidaya|Umpan hidup
Jaring nelayan yang hilang di laut disebut jaring?|Hantu|Emas|Terbang
Kumpulan sampah besar terkenal ada di Samudra?|Pasifik|Arktik|Selatan
Mikroplastik masuk ke tubuh manusia antara lain lewat?|Makanan laut|Cahaya matahari|Suara
Tumpahan minyak di laut berbahaya bagi burung karena?|Bulunya lengket|Sayapnya tumbuh|Matanya bercahaya
Lapisan minyak di permukaan laut menghalangi?|Cahaya dan oksigen|Garam|Arus dalam
Kuota tangkapan ikan dibuat agar?|Ikan tidak habis|Harga selalu naik|Laut lebih asin
Lautan membantu mengurangi pemanasan karena menyerap?|Panas dan karbon dioksida|Plastik|Cahaya bintang
Ikan remora menempel pada hiu dengan?|Cakram isap|Gigi|Ekor
Jumlah energi yang pindah ke tingkat berikutnya sekitar?|10 persen|90 persen|100 persen`,
  dalam: `
Palung laut terdalam di dunia?|Palung Mariana|Palung Jawa|Palung Banda
Palung Mariana terletak di Samudra?|Pasifik|Atlantik|Hindia
Dalamnya Palung Mariana sekitar?|11 kilometer|2 kilometer|50 kilometer
Zona laut tanpa cahaya matahari disebut?|Afotik|Fotik|Litoral
Zona remang-remang di bawah zona fotik disebut zona?|Senja|Pasang|Muara
Zona laut di dalam palung terdalam disebut?|Hadal|Litoral|Neritik
Suhu air laut dalam umumnya?|Sangat dingin|Hangat|Mendidih
Suhu air laut dalam umumnya sekitar?|2 sampai 4 derajat C|25 sampai 30 derajat C|60 derajat C
Tekanan bertambah satu atmosfer setiap kedalaman?|10 meter|1 meter|1.000 meter
Tidak ada tumbuhan di laut dalam karena?|Tidak ada cahaya|Tidak ada air|Tidak ada garam
Sumber makanan utama laut dalam berasal dari?|Sisa dari permukaan|Daun mangrove|Tanah gurun
Bangkai paus di dasar laut menjadi?|Sumber makanan|Batu karang|Gunung api
Mata air panas di dasar laut disebut?|Ventilasi hidrotermal|Geiser darat|Sumur bor
Cerobong air panas hitam di dasar laut dijuluki?|Perokok hitam|Menara putih|Gua biru
Produsen di sekitar mata air panas laut dalam?|Bakteri kemosintetik|Fitoplankton|Lamun
Kemosintesis memakai energi dari?|Reaksi kimia|Cahaya matahari|Angin
Bakteri di mata air panas laut dalam memanfaatkan?|Hidrogen sulfida|Cahaya bulan|Plastik
Cacing tabung raksasa hidup bersama?|Bakteri|Alga hijau|Ikan badut
Cacing tabung raksasa dewasa tidak punya?|Mulut dan usus|Darah|Kulit
Warna merah cacing tabung berasal dari?|Hemoglobin|Klorofil|Karoten wortel
Ikan pemancing betina memikat mangsa dengan?|Umpan bercahaya|Suara keras|Bau bunga
Pada sebagian ikan pemancing, jantan yang kecil?|Menempel pada betina|Menjaga sarang|Memangsa betina
Bioluminesensi dihasilkan dari reaksi?|Kimia|Nuklir|Pembekuan
Zat yang menghasilkan cahaya pada bioluminesensi?|Lusiferin|Klorofil|Melanin
Enzim yang membantu bioluminesensi?|Lusiferase|Amilase|Pepsin
Cahaya makhluk laut dalam kebanyakan berwarna?|Biru|Merah|Cokelat
Banyak hewan laut dalam berwarna merah sehingga tampak?|Gelap|Terang|Hijau
Mata ikan zona senja umumnya berukuran?|Besar|Sangat kecil|Tidak ada
Mata besar pada ikan laut dalam berguna untuk?|Menangkap cahaya lemah|Mengusir musuh|Menyimpan air
Mulut besar pada ikan laut dalam berguna karena?|Makanan jarang ditemui|Air terlalu asin|Banyak rumput
Gerak hewan laut dalam umumnya lambat untuk?|Menghemat energi|Menambah panas|Membuat gelombang
Hewan yang naik ke atas malam hari dan turun siang hari melakukan?|Migrasi vertikal|Hibernasi|Metamorfosis
Migrasi vertikal dilakukan antara lain oleh?|Ikan lentera|Kima|Teripang
Cumi-cumi terbesar hidup di?|Laut dalam|Sungai|Danau
Pemangsa utama cumi-cumi raksasa?|Paus sperma|Penyu hijau|Dugong
Paus sperma menyelam dalam untuk?|Mencari cumi-cumi|Bertelur|Tidur musim dingin
Gurita berdarah biru karena mengandung?|Tembaga|Besi|Emas
Gurita dumbo berenang dengan sirip mirip?|Telinga|Ekor kuda|Jari
Isopoda raksasa laut dalam adalah kerabat?|Kutu kayu|Laba-laba|Cacing tanah
Teripang banyak terdapat di dasar laut dalam dan memakan?|Endapan organik|Ikan besar|Lamun
Spons kaca laut dalam berangka?|Silika|Tulang keras|Kayu
Ikan coelacanth pernah dikira telah?|Punah|Berkaki empat|Tinggal di darat
Coelacanth di Indonesia ditemukan di perairan?|Sulawesi Utara|Kalimantan Tengah|Bali Barat
Coelacanth dijuluki?|Fosil hidup|Raja sungai|Ikan terbang
Dataran luas di dasar laut dalam disebut dataran?|Abisal|Tinggi|Banjir
Gunung di bawah laut disebut?|Gunung laut|Atol|Delta
Lempeng samudra menunjam ke bawah lempeng lain membentuk?|Palung|Muara|Laguna
Kendaraan kecil untuk menjelajah laut dalam?|Kapal selam riset|Perahu layar|Rakit
Alat tanpa awak untuk memotret laut dalam?|Robot bawah air|Layang-layang|Teropong bintang
Kedalaman laut diukur dengan pantulan bunyi memakai?|Sonar|Radar cuaca|Higrometer`,
  bakau: `
Mangrove tumbuh di daerah?|Pantai berlumpur|Puncak gunung|Gurun
Air tempat mangrove tumbuh umumnya?|Payau|Mendidih|Selalu tawar
Air payau adalah campuran air tawar dan?|Air laut|Air hujan|Air gambut
Akar mangrove yang mencuat ke atas untuk mengambil oksigen?|Akar napas|Akar tunggang|Umbi
Pohon mangrove dengan akar tunjang?|Rhizophora|Cemara|Meranti
Mangrove yang berakar napas seperti pensil?|Api-api|Nipah|Bakau minyak
Palem yang tumbuh di hutan mangrove?|Nipah|Sawit|Pinang
Lumpur mangrove miskin?|Oksigen|Air|Bakteri
Biji mangrove yang berkecambah di pohon induk disebut?|Vivipari|Partenokarpi|Stek
Bibit bakau yang menggantung di pohon disebut?|Propagul|Spora|Umbi
Bibit bakau yang jatuh dapat menyebar karena?|Terapung di air|Dibawa lebah|Meledak
Sebagian mangrove membuang garam lewat?|Kelenjar daun|Bunga|Ujung akar napas
Mangrove melindungi pantai dari?|Abrasi|Sinar bulan|Salju
Pengikisan pantai oleh gelombang disebut?|Abrasi|Akresi|Sedimentasi
Hutan mangrove yang rapat meredam?|Ombak besar|Gempa|Petir
Negara dengan hutan mangrove terluas?|Indonesia|Mesir|Jepang
Daun mangrove yang jatuh menjadi?|Serasah|Garam|Batu bara
Serasah mangrove diuraikan menjadi?|Detritus|Plastik|Mutiara
Detritus dimakan antara lain oleh?|Kepiting dan udang|Elang laut|Buaya
Kepiting dengan satu capit besar pada jantannya?|Kepiting biola|Kepiting bakau|Rajungan
Jantan kepiting biola melambaikan capit untuk?|Menarik betina|Berenang|Fotosintesis
Lubang kepiting di lumpur membantu?|Udara masuk ke tanah|Air menjadi tawar|Pohon tumbang
Ikan yang dapat berjalan di lumpur?|Gelodok|Tongkol|Bandeng
Gelodok dapat bernapas di darat melalui?|Kulit yang basah|Ekor|Sisik kering
Ikan sumpit menjatuhkan serangga dengan?|Semburan air|Lidah lengket|Sengat
Bandeng banyak dibudidayakan di?|Tambak|Sawah kering|Akuarium laut dalam
Udang windu dibudidayakan di?|Tambak|Kebun|Kolam es
Mengubah mangrove menjadi tambak secara luas menyebabkan?|Tempat ikan muda hilang|Ikan bertambah|Pantai makin kuat
Hewan mangrove berhidung besar khas Kalimantan?|Bekantan|Owa|Lutung
Makanan bekantan antara lain?|Daun muda|Ikan|Kepiting besar
Burung pemakan ikan berkaki panjang di mangrove?|Bangau|Pipit|Beo
Buaya muara dapat hidup di air asin karena punya?|Kelenjar garam|Insang|Sirip
Buaya mengatur suhu tubuh dengan?|Berjemur|Berkeringat|Menggigil
Buaya termasuk hewan berdarah?|Dingin|Panas|Biru
Peran buaya muara di ekosistem mangrove?|Pemangsa puncak|Produsen|Pengurai
Rantai yang tepat di mangrove?|Detritus, udang, kakap|Kakap, detritus, daun|Udang, kakap, daun
Tanah mangrove menyimpan banyak?|Karbon|Emas|Es
Menanam kembali mangrove disebut?|Rehabilitasi|Eksploitasi|Abrasi
Kunang-kunang di mangrove biasa tampak pada?|Malam hari|Siang hari|Pagi buta saja
Madu dari hutan mangrove dihasilkan oleh?|Lebah|Kupu-kupu|Semut
Daun nipah biasa dimanfaatkan sebagai?|Atap rumah|Bahan bakar pesawat|Obat nyamuk listrik
Tiram menempel pada akar mangrove dan memakan?|Plankton|Kepiting|Daun
Kerang menyaring makanan sehingga air menjadi?|Lebih jernih|Lebih asin|Lebih panas
Wilayah pertemuan air tawar dan laut disebut?|Estuari|Palung|Atol
Kadar garam di estuari?|Berubah-ubah|Selalu nol|Selalu sama
Hewan estuari harus tahan perubahan?|Salinitas|Gravitasi|Musim salju
Ular yang sering dijumpai di mangrove berpola kuning hitam?|Ular cincin emas|Piton salju|Ular derik
Urutan mangrove dari laut ke darat disebut?|Zonasi|Migrasi|Mutasi
Sampah plastik yang menutup akar napas menyebabkan?|Pohon kekurangan oksigen|Pohon berbunga|Tanah subur
Hari Mangrove Sedunia diperingati setiap?|26 Juli|1 Januari|17 Agustus`,
  danau: `
Danau termasuk perairan yang?|Tergenang|Mengalir deras|Selalu asin
Istilah untuk perairan tergenang?|Lentik|Lotik|Pelagik
Danau terluas di Indonesia?|Danau Toba|Danau Sentani|Danau Poso
Danau Toba terbentuk karena?|Letusan gunung api|Galian manusia|Tumbukan bintang
Danau banjir musiman di Kalimantan Barat?|Danau Sentarum|Danau Maninjau|Danau Batur
Danau di Papua yang terkenal di dekat Jayapura?|Danau Sentani|Danau Ranau|Danau Singkarak
Danau terdalam di Indonesia?|Danau Matano|Danau Tempe|Danau Limboto
Ikan bilih berasal dari danau?|Singkarak|Toba|Sentani
Bagian tepi danau yang dangkal disebut zona?|Litoral|Abisal|Hadal
Bagian tengah danau yang terkena cahaya disebut zona?|Limnetik|Litoral|Hadal
Bagian danau dalam yang gelap disebut zona?|Profundal|Limnetik|Litoral
Danau miskin zat hara dan jernih disebut?|Oligotrofik|Eutrofik|Asin
Danau kaya zat hara dan banyak alga disebut?|Eutrofik|Oligotrofik|Vulkanik
Tumbuhan air yang mengapung bebas?|Eceng gondok|Teratai|Kangkung darat
Eceng gondok yang terlalu banyak membuat?|Cahaya terhalang|Air lebih asin|Ikan bertambah
Eceng gondok mengapung karena tangkainya berisi?|Rongga udara|Garam|Minyak
Daun teratai lebar dan terapung berguna untuk?|Menangkap cahaya|Menangkap ikan|Menyerap garam
Stomata teratai terletak di?|Permukaan atas daun|Bawah daun saja|Akar
Tumbuhan air yang seluruhnya terendam?|Hydrilla|Eceng gondok|Kiambang
Gelembung dari Hydrilla saat terkena cahaya berisi?|Oksigen|Metana|Nitrogen
Berudu bernapas dengan?|Insang|Paru-paru|Trakea
Perubahan bentuk dari berudu menjadi katak?|Metamorfosis|Regenerasi|Mutasi
Katak dewasa bernapas dengan paru-paru dan?|Kulit|Insang luar|Sisik
Telur katak diletakkan di?|Air|Pasir kering|Pohon tinggi saja
Katak termasuk kelompok?|Amfibi|Reptil|Ikan
Makanan katak dewasa?|Serangga|Lumut|Lamun
Jentik di air tenang akan menjadi?|Nyamuk|Lebah|Kupu-kupu
Ikan pemakan jentik membantu mencegah?|Demam berdarah|Sakit gigi|Batuk
Capung meletakkan telurnya di?|Air|Tanah kering|Bulu burung
Anak capung yang hidup di air disebut?|Nimfa|Planula|Berudu
Serangga yang dapat berjalan di permukaan air?|Anggang-anggang|Belalang|Jangkrik
Anggang-anggang tidak tenggelam karena?|Tegangan permukaan air|Punya pelampung|Bersisik
Betok dapat bertahan lama di luar air karena punya?|Organ labirin|Paru-paru besar|Kulit kering
Ikan gabus banyak dimakan karena kaya?|Albumin|Selulosa|Kafein
Ikan tapah mirip dengan ikan?|Lele|Hiu|Mas
Lele berkembang biak dengan?|Bertelur|Melahirkan|Bertunas
Ikan nila berasal dari?|Afrika|Kalimantan|Antartika
Induk nila betina mengerami telur di dalam?|Mulut|Insang|Perut
Ikan mas termasuk pemakan?|Segala|Daging saja|Kayu
Keong mas merusak tanaman?|Padi|Kelapa|Karet
Keramba jaring apung yang terlalu padat menyebabkan?|Sisa pakan menumpuk|Air makin jernih|Danau makin dalam
Sisa pakan yang membusuk mengurangi?|Oksigen|Garam|Cahaya bulan
Kematian ikan massal di danau sering terjadi saat?|Air dasar naik ke atas|Bulan purnama|Ikan bertelur
Hujan asam membuat pH danau?|Turun|Naik|Tetap 7
Danau yang makin dangkal lalu menjadi daratan mengalami?|Suksesi|Erupsi|Migrasi
Lahan basah yang tanahnya dari sisa tumbuhan?|Rawa gambut|Gurun|Tebing karang
Gambut terbentuk karena tumbuhan mati terurai secara?|Tidak sempurna|Sangat cepat|Meledak
Gambut basah berguna karena menyimpan?|Air dan karbon|Garam dapur|Emas
Gambut yang dikeringkan mudah?|Terbakar|Membeku|Berbunga
Danau buatan untuk menampung air disebut?|Waduk|Palung|Selat`,
  selat: `
Selat adalah laut sempit di antara dua?|Pulau|Sungai|Gunung
Laut yang menjorok ke daratan disebut?|Teluk|Tanjung|Palung
Selat antara Kalimantan dan Belitung?|Selat Karimata|Selat Sunda|Selat Bali
Selat antara Kalimantan dan Sulawesi?|Selat Makassar|Selat Malaka|Selat Lombok
Selat antara Jawa dan Sumatra?|Selat Sunda|Selat Karimata|Selat Makassar
Laut di selatan Kalimantan Tengah?|Laut Jawa|Laut Banda|Laut Arafura
Laut Jawa termasuk laut?|Dangkal|Sangat dalam|Beku
Laut dangkal di atas landas benua disebut zona?|Neritik|Abisal|Hadal
Landas benua di barat Indonesia disebut Paparan?|Sunda|Sahul|Banda
Paparan di antara Papua dan Australia?|Sahul|Sunda|Mariana
Zona neritik kaya ikan karena?|Banyak cahaya dan zat hara|Tekanannya tinggi|Airnya tawar
Zat hara di laut pesisir banyak dibawa oleh?|Sungai|Salju|Hiu
Garis Wallace melewati selat?|Makassar|Karimata|Malaka
Bawal berbentuk tubuh?|Pipih tegak|Bulat panjang|Seperti ular
Bawal putih memakan antara lain?|Ubur-ubur kecil|Lamun|Kerapu besar
Tenggiri banyak diolah menjadi?|Pempek|Tahu|Tempe
Amplang, kerupuk khas Kalimantan, dibuat dari?|Ikan|Singkong saja|Jagung
Ikan pari berenang dengan mengibaskan?|Sirip dada|Ekor|Insang
Celah insang ikan pari terletak di?|Bawah tubuh|Punggung|Ekor
Ekor beberapa ikan pari berbahaya karena?|Berduri bisa|Bercahaya|Mengeluarkan tinta
Ikan sebelah memiliki kedua mata di?|Satu sisi tubuh|Ekor|Perut
Ikan sebelah berbaring di dasar laut untuk?|Berkamuflase|Bernapas udara|Berjemur
Cumi-cumi termasuk filum?|Mollusca|Chordata|Cnidaria
Cumi-cumi dan gurita termasuk kelas?|Cephalopoda|Gastropoda|Bivalvia
Kerang bercangkang dua termasuk kelas?|Bivalvia|Cephalopoda|Gastropoda
Siput laut termasuk kelas?|Gastropoda|Bivalvia|Cephalopoda
Jumlah jantung cumi-cumi?|Tiga|Satu|Dua
Rajungan dan udang termasuk filum?|Arthropoda|Mollusca|Annelida
Sotong memiliki kerangka dalam yang disebut?|Tulang sotong|Tulang rusuk|Cangkang luar
Sel pengubah warna pada cumi-cumi disebut?|Kromatofor|Kloroplas|Eritrosit
Umur ikan dapat diperkirakan dari?|Lingkaran pada otolit|Jumlah sirip|Warna mata
Ukuran mata jaring yang terlalu kecil berakibat?|Anak ikan ikut tertangkap|Ikan besar lolos|Jaring tenggelam
Alat tangkap yang mengeruk dasar laut dan merusak habitat?|Pukat dasar|Pancing tangan|Bubu kecil
Alat tangkap ikan berbentuk perangkap?|Bubu|Tombak|Pancing
Rumpon digunakan nelayan untuk?|Mengumpulkan ikan|Menjemur ikan|Mengasinkan air
Nelayan melaut malam memakai lampu untuk menarik?|Cumi dan ikan kecil|Penyu|Dugong
Masa larangan menangkap ikan bertujuan agar ikan sempat?|Memijah|Berjemur|Berganti warna
Hiu martil punya mata di?|Kedua ujung kepala|Punggung|Ekor
Kepala lebar hiu martil membantunya?|Mendeteksi mangsa|Terbang|Menggali minyak
Kakap merah hidup di?|Dasar berkarang|Permukaan sungai|Danau gambut
Ikan yang hidup dekat dasar laut disebut ikan?|Demersal|Pelagis|Terbang
Ikan yang hidup di lapisan atas laut disebut ikan?|Pelagis|Demersal|Bentik
Tongkol termasuk ikan?|Pelagis|Demersal|Air tawar
Cara segar mengawetkan ikan di kapal?|Didinginkan dengan es|Dijemur di air|Disimpan di oli
Ikan segar bermata?|Jernih dan menonjol|Keruh dan cekung|Kering dan putih
Insang ikan segar berwarna?|Merah cerah|Cokelat kusam|Hijau
Ikan asin awet karena garam membuat bakteri?|Kehilangan air|Tumbuh cepat|Berfotosintesis
Pengawet berbahaya yang dilarang untuk ikan?|Formalin|Garam|Es
Air balas kapal dapat membawa?|Spesies asing|Salju|Terumbu utuh
Jangan membuang sampah ke laut karena arus akan?|Menyebarkannya|Menguraikannya semua|Menghilangkannya`,
  kutub: `
Benua di Kutub Selatan?|Antartika|Eropa|Afrika
Laut di sekitar Antartika disebut Samudra?|Selatan|Atlantik|Hindia
Beruang kutub hidup di sekitar?|Arktik|Antartika|Khatulistiwa
Penguin hidup liar terutama di belahan Bumi?|Selatan|Utara|Barat
Es mengapung di air karena?|Massa jenisnya lebih kecil|Massa jenisnya lebih besar|Mengandung minyak
Sebagian besar gunung es berada?|Di bawah permukaan|Di atas permukaan|Di udara
Es laut terbentuk dari?|Air laut yang membeku|Salju di gunung|Uap air panas
Gunung es berasal dari?|Gletser yang patah|Karang mati|Garam mengeras
Air laut membeku pada suhu sekitar?|-2 derajat C|10 derajat C|4 derajat C
Air laut membeku di bawah 0 derajat karena mengandung?|Garam|Ikan|Oksigen
Makhluk kecil yang menjadi kunci rantai makanan Antartika?|Krill|Rayap|Semut
Krill termasuk kelompok?|Crustacea|Mollusca|Pisces
Makanan utama krill?|Fitoplankton|Penguin|Cumi-cumi
Alga yang tumbuh di bawah es menjadi makanan?|Krill|Orca|Anjing laut
Jika krill berkurang, hewan yang ikut terancam?|Penguin dan paus|Bekantan|Kerbau
Ikan di Antartika tidak membeku berkat protein?|Antibeku|Keratin|Gluten
Darah ikan es tampak bening karena tidak ada?|Hemoglobin|Air|Plasma
Air dingin lebih banyak melarutkan?|Oksigen|Minyak|Pasir
Lapisan lemak tebal di bawah kulit hewan kutub berguna untuk?|Menahan panas|Berenang cepat|Berkamuflase
Bulu penguin tersusun rapat agar?|Tubuh kering dan hangat|Bisa terbang|Mudah terlihat
Sayap penguin berfungsi untuk?|Berenang|Terbang|Menggali
Penguin termasuk kelompok?|Burung|Ikan|Mamalia
Penguin terbesar?|Penguin kaisar|Penguin Adelie|Penguin biru
Telur penguin kaisar dierami oleh?|Jantan|Betina|Kakaknya
Telur penguin kaisar diletakkan di atas?|Kaki induk|Pohon|Pasir panas
Penguin berkerumun rapat untuk?|Menghangatkan tubuh|Mencari ikan|Belajar terbang
Perut putih penguin menyulitkan pemangsa melihat dari?|Bawah|Atas|Belakang
Anjing laut Weddell bernapas melalui?|Lubang di es|Insang|Kulit
Anjing laut Weddell menjaga lubang es dengan?|Giginya|Ekornya|Air panas
Anjing laut termasuk kelompok?|Mamalia|Ikan|Reptil
Anjing laut pemangsa penguin di Antartika?|Anjing laut macan tutul|Anjing laut Weddell|Dugong
Orca sebenarnya termasuk keluarga?|Lumba-lumba|Hiu|Anjing laut
Orca berburu secara?|Berkelompok|Selalu sendiri|Dengan racun
Pemangsa puncak di laut Antartika?|Orca|Krill|Ikan es
Rantai makanan yang tepat di Antartika?|Alga, krill, penguin|Penguin, alga, krill|Krill, alga, orca
Paus datang ke perairan kutub pada musim panas untuk?|Makan|Bertelur|Bersembunyi dari hujan
Pada musim panas, siang di kutub berlangsung?|Sangat lama|Hanya satu jam|Sama dengan malam
Lapisan ozon yang menipis ditemukan di atas?|Antartika|Kalimantan|Gurun Sahara
Lubang ozon membahayakan plankton karena menambah?|Sinar ultraviolet|Garam|Hujan
Zat yang merusak lapisan ozon?|CFC|Oksigen|Uap air
Pemanasan global membuat es kutub?|Mencair|Menebal|Berwarna
Es daratan yang mencair menyebabkan permukaan laut?|Naik|Turun|Tetap
Kenaikan permukaan laut mengancam?|Pulau-pulau kecil|Puncak gunung|Gurun
Es putih mendinginkan Bumi karena?|Memantulkan sinar matahari|Menyerap panas|Menghasilkan angin
Benua Antartika digunakan terutama untuk?|Penelitian|Pertanian|Perkotaan
Perjanjian Antartika melarang kegiatan?|Militer|Penelitian|Pengamatan cuaca
Inti es dipelajari untuk mengetahui?|Iklim masa lalu|Umur penguin|Rasa garam
Burung laut kutub yang bermigrasi paling jauh?|Dara laut Arktik|Camar rumah|Pipit
Hewan kutub utara bergading panjang mirip tanduk?|Narwhal|Orca|Walrus
Cumi-cumi besar Antartika dimangsa oleh?|Paus sperma|Krill|Kopepoda`,
  purba: `
Sisa makhluk hidup purba yang membatu?|Fosil|Kompos|Lava
Ilmu yang mempelajari kehidupan purba?|Paleontologi|Astronomi|Ekologi
Fosil umumnya ditemukan pada batuan?|Sedimen|Beku|Lelehan
Lapisan batuan paling bawah biasanya?|Paling tua|Paling muda|Paling ringan
Kehidupan pertama di Bumi diduga muncul di?|Air|Gurun|Udara
Makhluk hidup tertua yang diketahui berupa?|Mikroba|Ikan|Dinosaurus
Batuan berlapis buatan bakteri fotosintetik purba?|Stromatolit|Granit|Marmer
Oksigen di udara Bumi purba dihasilkan oleh?|Sianobakteri|Dinosaurus|Gunung es
Hewan laut purba berbadan tiga lajur?|Trilobit|Amonit|Cumi-cumi
Trilobit termasuk kelompok?|Arthropoda|Mollusca|Vertebrata
Ledakan keanekaragaman hewan terjadi pada zaman?|Kambrium|Kapur|Kuarter
Ikan purba berlapis pelat keras di kepala?|Dunkleosteus|Megalodon|Lele
Zaman yang dijuluki zaman ikan?|Devon|Jura|Kapur
Nenek moyang hewan darat berkaki empat adalah?|Ikan bersirip daging|Ubur-ubur|Cumi-cumi
Fosil peralihan dari ikan ke hewan berkaki empat?|Tiktaalik|Archaeopteryx|Mammoth
Sirip ikan bersirip daging berkembang menjadi?|Kaki|Bulu|Insang
Fosil peralihan reptil dan burung?|Archaeopteryx|Tiktaalik|Trilobit
Kepunahan massal terbesar terjadi di akhir zaman?|Perm|Jura|Devon
Dinosaurus nonunggas punah di akhir zaman?|Kapur|Trias|Devon
Penyebab utama punahnya dinosaurus diduga?|Tumbukan asteroid|Banjir sungai|Kekurangan garam
Kawah tumbukan Chicxulub terletak di?|Meksiko|Indonesia|Mesir
Kepunahan dinosaurus terjadi sekitar berapa tahun lalu?|66 juta|10 ribu|4 miliar
Zaman Trias, Jura, dan Kapur termasuk era?|Mesozoikum|Kenozoikum|Paleozoikum
Zaman Kapur terjadi setelah zaman?|Jura|Kuarter|Neogen
Amonit masih berkerabat dengan?|Cumi-cumi|Bintang laut|Kepiting
Cangkang amonit berbentuk?|Spiral|Kubus|Kipas
Kerabat jauh amonit bercangkang yang masih hidup?|Nautilus|Kima|Triton
Cangkang nautilus berisi ruang gas untuk?|Mengatur daya apung|Menyimpan telur|Bernapas
Mosasaurus berkerabat dekat dengan?|Biawak dan ular|Hiu|Paus
Mosasaurus bernapas dengan?|Paru-paru|Insang|Kulit
Mosasaurus termasuk?|Reptil laut|Dinosaurus|Ikan
Reptil laut purba berleher sangat panjang?|Elasmosaurus|Triceratops|Ichthyosaurus
Reptil laut purba yang bentuknya mirip lumba-lumba?|Ichthyosaurus|Plesiosaurus|Mosasaurus
Kemiripan ichthyosaurus dan lumba-lumba adalah contoh evolusi?|Konvergen|Divergen|Buatan
Persamaan bentuk karena lingkungan yang sama disebut?|Analogi|Homologi|Mutasi
Hiu raksasa purba bernama?|Megalodon|Mosasaurus|Gillicus
Fosil megalodon yang paling sering ditemukan?|Gigi|Kulit|Jantung
Kerangka hiu jarang menjadi fosil karena?|Terbuat dari tulang rawan|Terlalu besar|Berwarna gelap
Hiu sudah ada sejak?|Sebelum dinosaurus|Zaman manusia|Seratus tahun lalu
Nenek moyang paus adalah hewan?|Darat berkaki empat|Ikan bertulang rawan|Burung laut
Tulang panggul kecil pada paus merupakan sisa?|Kaki belakang|Sayap|Insang
Bagian tubuh sisa evolusi yang fungsinya berkurang disebut organ?|Vestigial|Analog|Buatan
Perubahan makhluk hidup dari generasi ke generasi disebut?|Evolusi|Respirasi|Migrasi
Seleksi alam membuat yang bertahan adalah yang?|Paling sesuai lingkungan|Paling besar|Paling tua
Tokoh yang menjelaskan seleksi alam?|Charles Darwin|Isaac Newton|Louis Pasteur
Ilmuwan yang meneliti di Nusantara dan sepemikiran dengan Darwin?|Alfred Wallace|Gregor Mendel|Robert Hooke
Umur fosil muda dapat dihitung dengan karbon?|14|12|2
Hewan yang hampir tidak berubah selama jutaan tahun disebut?|Fosil hidup|Hibrida|Mutan
Contoh fosil hidup di pantai Indonesia?|Belangkas|Kucing|Ayam
Kepunahan saat ini banyak disebabkan oleh?|Kegiatan manusia|Asteroid|Dinosaurus`
};
Object.keys(SOAL_PERAIRAN).forEach(k => SOAL_PERAIRAN[k] = SOAL_PERAIRAN[k].trim().split('\n').map(b => b.trim().split('|')));
const SOAL_IKAN = SOAL_IKAN_UMUM.concat(...Object.values(SOAL_PERAIRAN));
