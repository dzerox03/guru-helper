/* Bank Rantai Makanan (biologi SMA/MA): 10 tempat x 20 rantai = 200 rantai, masing-masing 5 soal.
   Satu baris = satu rantai: urutan makhluk (produsen dulu)|soal khusus|jawaban benar|salah|salah|penjelasan.
   Empat soal lain per rantai dibuat dari urutannya oleh soalRantai_ (hasilnya selalu sama untuk rantai yang sama).
   Kemajuan siswa disimpan menurut nomor baris: tambahkan rantai baru di akhir tempatnya, jangan menyisipkan atau mengurutkan ulang.
   Nama makhluk baru harus ada di MAKHLUK. Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_RANTAI (index.html) dan di sw.js. */
const MAKHLUK = {};
`🌾 Padi, Purun, Rumput kumpai
🌿 Rumput, Alga, Hydrilla, Lamun, Azolla, Rumput laut, Rumput tundra, Rumput alpen, Alga es, Lumut, Lumut kerak, Semak gurun, Semak hutan, Semak willow, Dedalu kutub, Kangkung
🌱 Fitoplankton, Singkong, Talas hutan
🌽 Jagung
🥬 Kubis, Bayam
🌶️ Cabai
🥜 Kacang tanah
🥕 Wortel
🍅 Tomat
🥭 Pohon mangga
🍌 Pohon pisang
🍊 Pohon jeruk
🍈 Pohon pepaya, Pohon jambu biji, Pohon durian
🌻 Bunga matahari
🌺 Bunga sepatu, Bunga hutan
🌼 Bunga melati
🌹 Bunga mawar
🌸 Teratai, Eceng gondok
☕ Kopi
🌴 Kelapa sawit, Kelapa
🎋 Tebu, Bambu
🌳 Pohon ara, Pohon meranti, Pohon rambai, Pohon bakau, Pohon pidada, Pohon akasia
🌲 Pohon pinus, Pohon cemara
🌵 Kaktus
🦗 Belalang, Jangkrik, Orong-orong, Belalang daun, Belalang gurun, Belalang sembah, Nimfa capung
🦟 Walang sangit, Wereng, Nyamuk, Lalat buah, Kutu daun, Jentik nyamuk, Nimfa lalat sehari, Serangga air
🐞 Kumbang koksi, Kepik hijau, Kepik pemangsa, Kumbang tanduk
🐛 Ulat grayak, Ulat kubis, Ulat daun, Ulat api, Ulat pisang, Ulat jeruk, Ulat bulu, Larva kunang-kunang
🐜 Semut, Semut rangrang, Rayap
🐝 Lebah madu, Tawon
🦋 Kupu-kupu, Capung
🕷️ Laba-laba
🦂 Kalajengking
🐌 Keong mas, Keong sawah, Keong rawa, Siput, Siput hutan, Siput sungai, Siput laut, Siput bakau, Siput triton, Bekicot, Abalon
🐸 Katak sawah, Katak, Katak pohon, Kodok, Berudu
🦎 Kadal, Bunglon, Cicak, Tokek, Biawak, Kadal gurun, Komodo
🐍 Ular, Ular tikus, Ular kobra, Ular sanca, Ular pucuk, Ular air, Ular cincin emas, Ular derik, Ular laut
🐢 Kura-kura, Kura-kura gurun, Penyu hijau, Penyu sisik, Penyu belimbing
🐊 Buaya, Buaya senyulong, Buaya muara, Buaya nil
🐀 Tikus sawah, Tikus ladang, Tikus rumah, Tikus hutan, Tikus gurun, Tikus kanguru
🐹 Lemming, Marmot, Anjing prairie
🦔 Landak, Trenggiling, Aardvark
🐿️ Bajing kelapa, Bajing, Bajing merah
🐇 Kelinci, Terwelu, Terwelu salju, Kelinci arktik
🦇 Kelelawar buah
🦡 Musang, Garangan, Luwak, Marten, Meerkat
🦦 Berang-berang, Berang-berang laut
🐱 Kucing, Kucing hutan, Lynx
🦅 Elang, Elang ular, Alap-alap, Elang kelelawar, Elang jawa, Elang papua, Elang bondol, Elang laut, Elang emas, Elang martial
🦉 Burung hantu, Burung hantu salju
🐦 Burung pipit, Burung jalak, Burung cekakak, Burung prenjak, Burung kirik-kirik, Burung gagak, Burung kutilang, Burung gereja, Burung kedasih, Burung paok, Burung madu, Burung raja udang, Burung pecuk, Burung kipasan, Burung cikalang, Burung camar, Burung dara laut, Burung puffin, Burung skua, Burung roadrunner, Burung mandar
🕊️ Burung punai, Burung albatros
🦢 Kuntul, Bangau
🐔 Ayam
🦆 Bebek, Itik liar
🐧 Penguin
🐗 Babi hutan, Babi kutil
🦌 Rusa sambar, Kijang, Kancil, Rusa timor, Impala, Gazel, Rusa kutub, Rusa besar
🐂 Banteng, Wildebeest, Lembu kesturi
🐃 Kerbau, Kerbau rawa, Bison
🐐 Kambing gunung
🦓 Zebra
🦒 Jerapah
🦘 Kanguru, Kanguru tanah
🐵 Bekantan, Lutung, Monyet ekor panjang, Tarsius
🐅 Harimau sumatra
🐆 Macan dahan, Macan tutul, Citah, Macan tutul salju
🦁 Singa
🐺 Ajag, Dingo, Serigala, Koyote, Hyena tutul, Anjing liar afrika
🦊 Rubah, Rubah arktik, Rubah fennec
🐻 Beruang madu, Beruang kutub, Beruang cokelat
🐼 Panda merah
🦠 Zooplankton
🦐 Udang air tawar, Udang galah, Udang rebon, Udang kecil, Krill
🦞 Lobster
🦀 Kepiting wideng, Kepiting biola, Kepiting bakau, Kepiting karang
🐚 Kerang, Kerang air tawar, Kerang darah
✴️ Bulu babi
🧽 Spons
⭐ Bintang laut, Bintang laut berduri
🎐 Ubur-ubur
🏵️ Karang
🦑 Cumi-cumi, Sotong
🐙 Gurita
🐡 Ikan lepu ayam
🐠 Ikan seribu, Ikan cupang, Ikan badut, Ikan kepe-kepe, Ikan butana, Ikan kakatua, Ikan baronang, Ikan pelatuk, Ikan ekor kuning, Kuda laut
🐟 Ikan nila, Ikan gurame, Ikan seluang, Ikan wader, Ikan tawes, Ikan koan, Ikan sepat, Ikan bilih, Ikan arwana, Ikan gelodok, Ikan bandeng, Ikan belanak, Ikan gobi, Ikan teri, Ikan lemuru, Ikan terbang, Ikan layang, Ikan kembung, Ikan lentera, Ikan kod arktik, Ikan kapelin, Ikan perak antarktika, Ikan salmon, Ikan gabus, Ikan toman, Ikan lele, Ikan baung, Ikan tapah, Ikan betok, Ikan belida, Ikan kakap, Ikan kerapu, Ikan kuwe, Ikan barakuda, Ikan moray, Ikan tongkol, Ikan tuna, Ikan tenggiri, Ikan lemadang, Ikan marlin, Ikan layur, Ikan pari, Pari manta
🦈 Hiu, Hiu macan, Hiu karang, Hiu paus, Hiu martil
🐋 Paus biru, Paus sperma, Paus bungkuk, Pesut mahakam, Dugong
🐬 Lumba-lumba, Paus pembunuh, Narwhal
🦭 Anjing laut cincin, Anjing laut macan tutul, Walrus`.split('\n').forEach(b => { const p = b.indexOf(' '); b.slice(p + 1).split(', ').forEach(n => { MAKHLUK[n] = b.slice(0, p); }); });

const TEMPAT_RANTAI = [
  { id: 'sawah', nama: 'Sawah', di: 'di sawah', ikon: '🌾', racun: 'sisa pestisida', isi: `
Padi>Belalang>Katak sawah>Ular tikus>Elang ular|Warga menangkapi hampir semua katak sawah untuk dijual. Apa akibatnya bagi padi?|Lebih banyak dimakan belalang|Tumbuh lebih subur|Lebih jarang diserang hama|Tanpa katak, belalang bertambah banyak dan memakan lebih banyak padi.
Padi>Tikus sawah>Ular tikus>Elang ular|Mengapa membunuh semua ular di sawah justru merugikan petani?|Tikus bertambah banyak|Padi kekurangan air|Elang memakan padi|Ular adalah pemangsa tikus. Tanpa ular, tikus berkembang biak dan merusak padi.
Padi>Tikus sawah>Burung hantu|Petani memasang rumah burung hantu di tepi sawah. Cara mengendalikan hama ini disebut …|Pengendalian hayati|Rotasi tanaman|Pemupukan organik|Pengendalian hayati memakai musuh alami, yaitu burung hantu, untuk menekan jumlah tikus.
Padi>Walang sangit>Laba-laba>Katak sawah>Ular tikus|Walang sangit merugikan petani karena mengisap bagian padi yang mana?|Bulir yang masih muda|Akar|Batang yang sudah kering|Walang sangit mengisap cairan bulir padi muda, sehingga bulirnya hampa atau rusak.
Padi>Wereng>Laba-laba>Kadal>Elang|Setelah insektisida disemprotkan, wereng malah meledak beberapa minggu kemudian. Penyebab yang paling mungkin adalah …|Laba-laba pemangsanya ikut mati|Padi berubah menjadi konsumen|Elang ikut memakan padi|Insektisida juga membunuh musuh alami wereng, sehingga wereng yang selamat berkembang biak tanpa pemangsa.
Padi>Wereng>Kumbang koksi>Katak sawah>Kuntul|Mengapa petani sebaiknya tidak membasmi kumbang koksi pemangsa di sawah ini?|Kumbang itu memakan wereng|Kumbang itu menyuburkan tanah|Kumbang itu menyerbuki padi|Kumbang koksi pemangsa adalah musuh alami wereng.
Padi>Burung pipit>Alap-alap|Burung pipit datang bergerombol saat padi menguning. Hubungan pipit dan padi adalah …|Pipit memakan padi|Pipit menyerbuki padi|Pipit melindungi padi|Pipit adalah pemakan biji, jadi berperan sebagai konsumen tingkat I.
Padi>Keong mas>Bebek>Biawak|Petani menggembalakan bebek di sawah sebelum tanam. Selain memberi pupuk dari kotorannya, bebek membantu karena …|Memakan keong mas|Memakan biawak|Membuat makanan bagi padi|Bebek memangsa keong mas yang biasa merusak padi muda.
Padi>Ulat grayak>Burung jalak>Alap-alap|Burung jalak di sekitar sawah habis ditangkap pemburu. Hama yang akan bertambah adalah …|Ulat grayak|Alap-alap|Padi|Jalak memangsa ulat. Tanpa jalak, ulat grayak tidak lagi terkendali.
Alga>Berudu>Ikan gabus>Bangau|Berudu dalam rantai ini memakan alga. Setelah menjadi katak dewasa, makanannya berubah menjadi …|Serangga|Alga saja|Daun padi|Berudu umumnya memakan alga, sedangkan katak dewasa adalah pemangsa serangga. Tingkat trofiknya ikut berubah.
Fitoplankton>Zooplankton>Ikan seribu>Ikan gabus>Bangau|Mengapa jumlah bangau di sawah jauh lebih sedikit daripada ikan seribu?|Energi berkurang di tiap tingkat|Bangau tidak membutuhkan energi|Ikan seribu memakan bangau|Sebagian besar energi hilang sebagai panas di setiap tingkat, sehingga hanya sedikit konsumen puncak yang bisa hidup.
Alga>Jentik nyamuk>Ikan seribu>Burung raja udang|Memelihara ikan seribu di genangan sawah membantu mencegah demam berdarah karena ikan itu …|Memakan jentik nyamuk|Memakan nyamuk dewasa yang terbang|Mengusir burung|Jentik yang dimakan ikan tidak sempat menjadi nyamuk dewasa.
Rumput>Belalang>Kadal>Alap-alap|Pematang sawah dibiarkan ditumbuhi rumput. Keuntungannya bagi kadal adalah …|Ada belalang untuk dimakan|Ada alap-alap untuk dimakan|Kadal bisa memakan padi|Rumput menjadi makanan belalang, dan belalang menjadi makanan kadal.
Rumput>Jangkrik>Katak sawah>Biawak|Jangkrik dan katak sama-sama aktif pada malam hari. Keuntungan bagi katak adalah …|Mudah bertemu mangsanya|Tidak perlu makan|Bisa memakan biawak|Pemangsa yang aktif pada waktu yang sama dengan mangsanya lebih mudah menemukan makanan.
Padi>Tikus sawah>Ular kobra>Garangan|Garangan mampu memangsa ular kobra. Jika garangan hilang, tikus sawah mula-mula akan …|Lebih banyak dimangsa kobra|Tidak dimangsa lagi|Berubah menjadi pemangsa|Tanpa garangan, kobra bertambah sehingga tikus lebih banyak dimangsa.
Padi>Belalang>Belalang sembah>Burung cekakak|Belalang sembah bukan hama padi karena …|Memangsa serangga lain|Membuat makanannya sendiri|Hanya memakan akar|Belalang sembah adalah karnivor, bukan pemakan padi.
Padi>Kepik hijau>Laba-laba>Burung prenjak|Laba-laba menangkap mangsa dengan jaring. Dalam ekosistem sawah, laba-laba membantu petani sebagai …|Musuh alami hama|Penyerbuk padi|Pengurai jerami|Laba-laba memangsa serangga hama seperti kepik hijau.
Alga>Keong sawah>Bangau|Sawah dikeringkan sampai alganya mati. Urutan makhluk yang kekurangan makanan adalah …|Keong sawah, lalu bangau|Bangau, lalu keong sawah|Hanya bangau|Keong memakan alga secara langsung, sedangkan bangau memakan keong.
Azolla>Ikan nila>Berang-berang|Azolla juga dipakai sebagai pupuk hijau padi karena bekerja sama dengan bakteri yang dapat mengikat …|Nitrogen|Oksigen|Besi|Azolla bersimbiosis dengan sianobakteri Anabaena yang mengikat nitrogen dari udara.
Padi>Orong-orong>Kuntul|Saat sawah dibajak, kuntul ramai mengikuti traktor. Tujuannya adalah …|Memakan serangga yang muncul dari tanah|Memakan benih padi|Mencari tempat bertelur|Bajakan mengangkat orong-orong dan serangga tanah lain ke permukaan.` },
  { id: 'kebun', nama: 'Kebun dan ladang', di: 'di kebun', ikon: '🌽', racun: 'sisa pestisida', isi: `
Jagung>Belalang>Bunglon>Ular>Elang ular|Bunglon di kebun berubah warna. Selain untuk mengatur suhu dan berkomunikasi, warna yang mirip lingkungan membuatnya …|Sulit terlihat pemangsa|Bisa berfotosintesis|Tidak perlu makan|Penyamaran membantu bunglon terhindar dari ular dan mendekati mangsanya.
Kubis>Ulat kubis>Burung prenjak>Alap-alap|Ulat kubis adalah tahap larva dari hewan apa?|Ngengat|Lalat|Belalang|Ulat adalah larva ngengat atau kupu-kupu yang rakus memakan daun.
Jagung>Babi hutan>Ular sanca|Hutan di sebelah ladang ditebang, lalu babi hutan lebih sering masuk ladang jagung. Penyebab utamanya adalah …|Makanan di hutan berkurang|Ular sanca mengajaknya|Jagung memangsa hutan|Hilangnya habitat memaksa hewan mencari makanan di lahan pertanian.
Singkong>Tikus ladang>Kucing hutan|Singkong menyimpan hasil fotosintesis terutama di bagian …|Akar|Bunga|Kulit batang|Umbi singkong adalah akar yang membesar karena menyimpan pati.
Pohon mangga>Ulat daun>Semut rangrang>Bunglon>Ular|Semut rangrang di pohon mangga menguntungkan petani karena …|Memangsa ulat dan hama lain|Membuat buah menjadi matang|Memakan bunglon|Semut rangrang adalah pemangsa hama yang sudah lama dipakai sebagai pengendali hayati.
Cabai>Kutu daun>Kumbang koksi>Laba-laba>Burung prenjak|Kutu daun merugikan tanaman cabai karena mengisap cairan dan juga dapat …|Menularkan virus tanaman|Memakan kumbang koksi|Menyerap sinar matahari|Kutu daun adalah pembawa (vektor) berbagai virus tanaman.
Cabai>Lalat buah>Capung>Katak|Lalat buah bertelur di dalam cabai. Yang memakan daging buah dan membuatnya busuk adalah …|Larvanya|Capung|Telurnya|Telur menetas menjadi larva yang makan di dalam buah.
Kacang tanah>Tikus ladang>Burung hantu|Burung hantu berburu tikus dalam gelap terutama dengan mengandalkan …|Pendengaran yang tajam|Lidah yang panjang|Bau racun|Telinga burung hantu sangat peka sehingga ia dapat menentukan letak tikus dari bunyinya.
Bunga matahari>Lebah madu>Burung kirik-kirik>Alap-alap|Selain sebagai konsumen, lebah madu menguntungkan bunga matahari karena membantu …|Penyerbukan|Penguapan|Pembusukan|Saat mengambil nektar, lebah memindahkan serbuk sari antarbunga.
Bunga sepatu>Kupu-kupu>Belalang sembah>Bunglon>Alap-alap|Kupu-kupu dewasa mendapat energi dari bunga dengan cara …|Mengisap nektar|Mengunyah kelopak|Memakan akar|Kupu-kupu memiliki belalai (probosis) untuk mengisap nektar.
Kopi>Luwak>Ular sanca|Luwak memakan buah kopi dan bijinya keluar utuh bersama kotoran. Bagi tanaman, hal ini membantu …|Penyebaran biji|Fotosintesis|Penyerapan air|Biji yang terbawa jauh dari induknya dapat tumbuh di tempat baru.
Kelapa sawit>Tikus ladang>Ular kobra>Elang ular|Perkebunan sawit hanya berisi satu jenis tanaman. Dibandingkan hutan, ekosistemnya …|Lebih mudah diserang ledakan hama|Lebih kaya jenis hewan|Tidak memiliki produsen|Kebun satu jenis (monokultur) punya sedikit variasi makanan dan musuh alami.
Kelapa sawit>Ulat api>Kepik pemangsa>Bunglon|Ulat api memakan daun sawit. Mengapa buah sawit ikut berkurang?|Fotosintesisnya berkurang|Akarnya dimakan ulat|Kepik memakan buahnya|Daun yang rusak menghasilkan lebih sedikit gula untuk membentuk buah.
Pohon pepaya>Kelelawar buah>Ular sanca|Kelelawar buah dan burung sama-sama bisa terbang, tetapi kelelawar termasuk …|Mamalia|Aves|Reptil|Kelelawar berambut dan menyusui anaknya.
Bayam>Siput>Larva kunang-kunang>Katak|Kunang-kunang makin jarang karena kebun disemprot racun siput. Mengapa?|Larvanya kehilangan makanan|Lampunya padam oleh hujan|Kunang-kunang memakan bayam|Larva kunang-kunang memangsa siput. Tanpa siput, larvanya kekurangan makanan.
Wortel>Kelinci>Elang|Kelinci dapat mencerna serat tumbuhan yang sulit dicerna karena dibantu oleh …|Mikroba di sekumnya|Cakar yang tajam|Racun di giginya|Mikroba di sekum kelinci membantu menguraikan selulosa.
Kelapa>Bajing kelapa>Ular|Bajing kelapa melubangi buah kelapa dengan …|Gigi seri yang terus tumbuh|Gigi taring yang panjang|Paruh yang kuat|Hewan pengerat memiliki gigi seri yang tajam dan tumbuh sepanjang hidupnya.
Kelapa>Kumbang tanduk>Burung gagak|Kumbang tanduk bertelur di tumpukan batang kelapa busuk. Cara mencegahnya tanpa racun adalah …|Membersihkan sisa batang busuk|Menangkapi burung gagak|Menambah tumpukan batang|Tanpa tempat bertelur, jumlah kumbang tanduk akan turun.
Tebu>Tikus ladang>Garangan>Ular sanca|Garangan pernah dilepas ke pulau lain untuk membasmi tikus tebu, tetapi malah memangsa burung asli. Pelajarannya adalah …|Spesies asing dapat merusak ekosistem|Tikus adalah konsumen puncak|Garangan tidak bisa berburu|Spesies pendatang dapat memangsa hewan asli yang tidak terbiasa menghadapinya.
Tomat>Ulat grayak>Tawon>Burung kirik-kirik|Tawon menangkap ulat grayak terutama untuk diberikan kepada …|Larvanya di sarang|Tanaman tomat|Burung kirik-kirik|Tawon dewasa membawa daging ulat ke sarang sebagai makanan larvanya.` },
  { id: 'rumah', nama: 'Pekarangan rumah', di: 'di pekarangan', ikon: '🏡', racun: 'racun serangga yang sukar terurai', isi: `
Pohon mangga>Ulat daun>Ayam>Musang|Musang sering mencuri ayam pada malam hari. Hubungan musang dan ayam disebut …|Predasi|Mutualisme|Komensalisme|Predasi adalah hubungan antara pemangsa dan mangsanya.
Rumput>Jangkrik>Ayam>Ular sanca|Setelah menelan ayam utuh, ular sanca bisa tidak makan berminggu-minggu karena …|Kebutuhan energinya rendah|Ular berfotosintesis|Ayam terus tumbuh di perutnya|Ular tidak memakai energi untuk menghangatkan tubuh, jadi kebutuhannya jauh lebih kecil daripada mamalia.
Padi>Tikus rumah>Kucing|Semua kucing di kampung dipindahkan, lalu lumbung padi cepat berkurang. Penyebabnya adalah …|Tikus bertambah banyak|Kucing dulu memakan padi|Padi berhenti berfotosintesis|Kucing menekan jumlah tikus. Tanpa kucing, tikus lebih banyak memakan padi.
Jagung>Ayam>Musang|Ayam yang kita beri makan jagung termasuk omnivor. Artinya ayam …|Memakan tumbuhan dan hewan|Hanya memakan biji|Hanya memakan cacing|Selain biji, ayam juga memakan cacing dan serangga.
Alga>Jentik nyamuk>Ikan cupang>Burung raja udang|Bak mandi diberi ikan cupang agar jentik habis. Cara ini lebih ramah lingkungan karena …|Tidak memakai racun|Membuat air lebih panas|Menambah jumlah nyamuk|Ikan cupang memangsa jentik tanpa meninggalkan bahan kimia di air.
Bunga melati>Nyamuk>Cicak>Tokek>Ular|Nyamuk jantan dan betina sama-sama mengisap nektar. Yang mengisap darah hanya nyamuk betina, yaitu untuk …|Mematangkan telurnya|Mencari pasangan|Membuat sarang|Protein darah dibutuhkan nyamuk betina untuk membentuk telur.
Bunga melati>Kupu-kupu>Laba-laba>Cicak>Kucing|Cicak memutuskan ekornya saat diterkam kucing. Kemampuan ini disebut …|Autotomi|Hibernasi|Metamorfosis|Ekor yang putus masih bergerak dan mengalihkan perhatian pemangsa.
Bunga sepatu>Semut>Cicak>Ular|Semut kecil dimakan cicak satu per satu, dan cicak perlu makan banyak semut. Alasannya adalah …|Tiap semut mengandung sedikit energi|Semut tidak mengandung energi|Cicak tidak bisa mencerna semut|Mangsa yang kecil hanya memberi sedikit energi, sehingga dibutuhkan dalam jumlah banyak.
Pohon mangga>Lalat buah>Cicak>Tokek|Buah mangga dibungkus sejak muda. Tujuannya mencegah lalat buah …|Bertelur di buah|Memakan daun|Memangsa cicak|Jika lalat tidak bisa bertelur di buah, tidak ada larva yang merusaknya.
Pohon jambu biji>Kelelawar buah>Burung hantu|Kelelawar buah memakan jambu lalu membuang bijinya jauh dari pohon. Bagi pohon jambu, kelelawar berperan sebagai …|Penyebar biji|Pengurai|Parasit akar|Biji yang tersebar jauh dari induknya tidak perlu bersaing dengan induknya.
Pohon pisang>Ulat pisang>Burung kutilang>Kucing|Ulat pisang menggulung daun pisang. Gulungan itu berguna untuk …|Melindunginya dari pemangsa|Membuat makanan sendiri|Menangkap burung|Di dalam gulungan daun, ulat lebih sulit ditemukan burung.
Pohon pisang>Burung kutilang>Ular|Burung kutilang memakan buah pisang dan juga serangga. Dalam jaring-jaring makanan, kutilang dapat menempati …|Lebih dari satu tingkat trofik|Tingkat produsen|Hanya tingkat puncak|Saat memakan buah ia konsumen I, saat memakan serangga ia konsumen II.
Rumput>Belalang>Ayam>Elang|Induk ayam memanggil anaknya bersembunyi saat elang melintas. Perilaku ini berguna untuk …|Menghindari pemangsa|Mencari pasangan|Menghemat rumput|Anak ayam adalah mangsa elang, jadi bersembunyi meningkatkan peluang hidupnya.
Pohon jeruk>Ulat jeruk>Tawon>Bunglon|Ulat jeruk muda berwarna mirip kotoran burung. Keuntungannya adalah …|Tidak menarik bagi pemangsa|Membuat jeruk lebih manis|Menarik tawon mendekat|Pemangsa mengira ulat itu kotoran burung sehingga tidak memakannya.
Bayam>Bekicot>Bebek>Biawak|Bekicot berasal dari Afrika dan menjadi hama di Indonesia. Hewan seperti ini disebut …|Spesies invasif|Spesies endemik|Spesies langka|Spesies invasif adalah pendatang yang berkembang cepat dan merugikan.
Bayam>Bekicot>Tikus rumah>Burung hantu|Burung hantu memuntahkan gumpalan berisi tulang dan rambut. Dari gumpalan itu peneliti dapat mengetahui …|Jenis mangsanya|Umur pohon di sekitarnya|Jumlah telurnya|Tulang yang tidak tercerna menunjukkan hewan apa saja yang dimakan.
Rumput>Belalang>Kadal>Kucing|Kadal suka berjemur pada pagi hari karena suhu tubuhnya …|Bergantung pada lingkungan|Selalu tetap 37 °C|Tidak pernah berubah|Kadal adalah hewan ektoterm, jadi perlu panas matahari agar bisa aktif berburu.
Lumut>Siput>Kodok>Ular|Lumut sering tumbuh di tembok yang lembap. Lumut disebut produsen karena …|Memiliki klorofil|Memakan semen|Menyerap makanan dari siput|Dengan klorofil, lumut membuat makanannya sendiri melalui fotosintesis.
Kangkung>Ikan gurame>Berang-berang|Kolam gurame diberi daun kangkung segar. Dibandingkan ikan pemakan ikan, memelihara gurame lebih hemat energi karena …|Rantai makanannya lebih pendek|Gurame membuat makanannya sendiri|Gurame tidak bernapas|Makin sedikit tingkat trofik, makin sedikit energi yang hilang.
Bunga mawar>Kutu daun>Kumbang koksi>Burung gereja>Kucing|Semut sering menjaga kutu daun di tanaman mawar. Imbalan yang diperoleh semut adalah …|Cairan manis dari kutu daun|Darah kumbang koksi|Kelopak bunga|Kutu daun mengeluarkan embun madu yang dimakan semut. Ini contoh mutualisme.` },
  { id: 'hutan', nama: 'Hutan hujan', di: 'di hutan', ikon: '🌳', racun: 'merkuri dari limbah tambang', isi: `
Rumput>Rusa sambar>Harimau sumatra|Rusa sambar habis diburu, lalu harimau masuk ke kampung memangsa ternak. Penyebabnya adalah …|Mangsa alaminya berkurang|Harimau berubah menjadi herbivor|Rumput menjadi beracun|Harimau mencari pengganti rusa yang sudah sulit ditemukan.
Semak hutan>Kijang>Macan dahan|Macan dahan pandai memanjat dan tubuhnya bertutul seperti awan. Corak itu membantunya …|Menyamar di antara dedaunan|Berfotosintesis|Berenang lebih cepat|Corak awan membuat tubuhnya samar di tajuk pohon yang gelap terang.
Pohon ara>Burung punai>Elang|Pohon ara berbuah hampir sepanjang tahun sehingga disebut spesies kunci. Artinya, jika pohon ara hilang …|Banyak hewan ikut terdampak|Hanya rumput yang mati|Tidak ada yang berubah|Banyak burung dan mamalia bergantung pada buah ara, terutama saat buah lain tidak ada.
Talas hutan>Babi hutan>Harimau sumatra|Babi hutan menggali tanah untuk mencari umbi. Dampak baiknya bagi hutan adalah …|Tanah menjadi lebih gembur|Harimau menjadi herbivor|Pohon berhenti tumbuh|Tanah yang teraduk menjadi gembur dan serasah lebih cepat terurai.
Pohon ara>Kancil>Ular sanca|Kancil bertubuh kecil dan aktif di lantai hutan. Buah ara yang dimakannya berasal dari …|Buah yang jatuh dari tajuk|Buah yang ia petik di puncak|Buah di dalam tanah|Kancil tidak memanjat, jadi ia memakan buah yang jatuh ke lantai hutan.
Pohon meranti>Ulat bulu>Burung kedasih>Elang|Kebanyakan burung menghindari ulat bulu, tetapi burung kedasih memakannya. Keuntungan bagi kedasih adalah …|Sedikit pesaing makanan|Tidak perlu terbang|Kebal terhadap elang|Makanan yang dihindari burung lain membuat kedasih tidak perlu banyak bersaing.
Pohon meranti>Belalang daun>Tarsius>Burung hantu|Mata tarsius sangat besar. Hal ini sesuai dengan kebiasaannya …|Berburu serangga pada malam hari|Memakan daun pada siang hari|Berenang di sungai|Mata besar menangkap lebih banyak cahaya saat gelap.
Pohon ara>Kelelawar buah>Elang kelelawar|Elang kelelawar berburu saat senja. Mengapa waktu itu paling tepat?|Kelelawar mulai keluar mencari makan|Pohon ara berbunga saat senja|Matahari paling panas|Kelelawar buah meninggalkan tempat bertenggernya saat hari mulai gelap.
Talas hutan>Landak>Macan tutul|Duri landak sebenarnya adalah rambut yang mengeras. Fungsinya adalah …|Melindungi diri dari pemangsa|Menyerap air hujan|Menangkap serangga|Duri membuat macan tutul berhati-hati saat menyerang landak.
Semak hutan>Lutung>Macan tutul|Lutung memakan daun dan punya lambung yang bersekat. Lambung itu membantu mencerna …|Selulosa|Tulang|Darah|Mikroba di lambung lutung memfermentasi serat daun.
Pohon ara>Monyet ekor panjang>Ular sanca|Monyet ekor panjang hidup berkelompok. Keuntungannya saat ular sanca mendekat adalah …|Ada yang memberi tanda bahaya|Ular menjadi herbivor|Buah ara bertambah manis|Makin banyak mata yang mengawasi, makin cepat pemangsa diketahui.
Pohon pinus>Bajing>Elang jawa|Elang jawa hanya hidup di Pulau Jawa. Hewan dengan sebaran seperti ini disebut …|Endemik|Kosmopolitan|Invasif|Spesies endemik hanya ditemukan alami di satu wilayah tertentu.
Bunga hutan>Semut>Trenggiling>Ular sanca|Trenggiling terus diburu untuk diambil sisiknya. Akibat langsung di hutan adalah …|Semut dan rayap bertambah|Bunga hutan memakan semut|Ular sanca bertambah|Trenggiling memakan semut dan rayap dalam jumlah besar setiap hari.
Bunga hutan>Lebah madu>Beruang madu|Beruang madu adalah maskot Balikpapan. Alat utamanya untuk mengambil madu di celah pohon adalah …|Lidah yang panjang|Ekor yang kuat|Sirip dada|Lidah beruang madu dapat menjulur panjang ke dalam sarang lebah.
Rumput>Banteng>Ajag|Ajag bertubuh lebih kecil daripada banteng tetapi dapat memangsanya. Caranya adalah …|Berburu berkelompok|Menyemprotkan racun|Menunggu di dalam air|Ajag (anjing hutan) bekerja sama mengejar mangsa yang besar.
Semak hutan>Kanguru tanah>Elang papua|Kanguru tanah Papua membawa anaknya di dalam kantong. Hewan ini termasuk …|Marsupialia|Rodentia|Primata|Mamalia berkantong (marsupialia) termasuk fauna Australis.
Lumut>Siput hutan>Burung paok>Ular|Burung paok memukulkan siput ke batu. Tujuannya adalah …|Memecah cangkangnya|Menandai wilayah|Memanggil pasangan|Setelah cangkang pecah, burung dapat memakan tubuh siput yang lunak.
Pohon meranti>Belalang daun>Katak pohon>Ular pucuk>Elang ular|Kulit katak pohon tipis dan lembap. Jika hutan ditebang dan menjadi panas, katak pohon …|Mudah kekeringan|Berubah menjadi kadal|Tumbuh lebih besar|Katak bernapas juga lewat kulit yang harus tetap lembap.
Bunga hutan>Burung madu>Ular pucuk>Elang ular|Paruh burung madu panjang dan melengkung. Bentuk itu sesuai untuk …|Mengisap nektar bunga|Merobek daging|Memecah biji keras|Bentuk paruh menyesuaikan jenis makanannya.
Pohon durian>Tikus hutan>Kucing hutan|Hutan terbelah oleh jalan besar sehingga kucing hutan sulit menyeberang. Masalah ini disebut …|Fragmentasi habitat|Suksesi primer|Eutrofikasi|Habitat yang terpotong membuat hewan sulit mencari mangsa dan pasangan.` },
  { id: 'sungai', nama: 'Sungai dan danau', di: 'di sungai', ikon: '🏞️', racun: 'merkuri dari tambang emas', isi: `
Fitoplankton>Zooplankton>Ikan seluang>Ikan toman>Buaya|Ikan seluang hidup bergerombol di sungai Kalimantan. Keuntungan bergerombol adalah …|Peluang dimangsa lebih kecil|Bisa berfotosintesis bersama|Tidak membutuhkan plankton|Pemangsa sulit memilih satu ikan di tengah gerombolan yang bergerak.
Fitoplankton>Zooplankton>Ikan wader>Ikan gabus>Burung pecuk|Sungai keruh oleh lumpur sehingga cahaya tidak masuk. Yang pertama terganggu adalah …|Fitoplankton|Burung pecuk|Ikan gabus|Fitoplankton membutuhkan cahaya untuk berfotosintesis.
Alga>Berudu>Ikan gabus>Berang-berang|Ikan gabus dapat bertahan di air yang miskin oksigen karena …|Bisa mengambil oksigen dari udara|Tidak perlu bernapas|Membuat oksigen sendiri|Gabus memiliki alat pernapasan tambahan untuk menghirup udara.
Alga>Nimfa lalat sehari>Ikan wader>Burung raja udang|Nimfa lalat sehari hanya banyak ditemukan di air yang bersih. Karena itu hewan ini dipakai sebagai …|Bioindikator|Biopestisida|Bahan bakar|Keberadaannya menandakan air sungai masih bersih dan kaya oksigen.
Alga>Siput sungai>Kura-kura>Buaya|Bagian tubuh kura-kura yang melindunginya dari pemangsa adalah …|Tempurung|Insang|Sirip ekor|Tempurung keras membuat banyak pemangsa sulit melukainya, tetapi buaya besar mampu memecahkannya.
Hydrilla>Ikan tawes>Ikan tapah|Hydrilla di akuarium tampak mengeluarkan gelembung saat terkena cahaya. Gelembung itu berisi …|Oksigen|Karbon dioksida|Nitrogen|Oksigen dihasilkan dari fotosintesis tumbuhan air.
Eceng gondok>Ikan koan>Berang-berang|Eceng gondok menutupi seluruh permukaan danau. Akibatnya bagi makhluk di dalam air adalah …|Cahaya dan oksigen berkurang|Air menjadi asin|Plankton bertambah subur|Cahaya terhalang sehingga fotosintesis di dalam air menurun dan oksigen berkurang.
Fitoplankton>Kerang air tawar>Berang-berang|Kerang air tawar makan dengan cara …|Menyaring plankton dari air|Mengejar ikan kecil|Mengunyah daun|Kerang adalah penyaring, sehingga air yang dilaluinya menjadi lebih jernih.
Fitoplankton>Zooplankton>Udang galah>Ikan baung>Berang-berang|Warga menangkap udang dengan racun. Mengapa cara ini merusak seluruh rantai makanan?|Makhluk lain ikut mati|Udang menjadi produsen|Air sungai berhenti mengalir|Racun tidak memilih sasaran, jadi plankton, ikan kecil, dan telur ikan ikut mati.
Alga>Udang air tawar>Ikan betok>Ular air|Ikan betok terkenal bisa berpindah melewati daratan yang basah. Kemampuan ini berguna saat …|Kolamnya mengering|Alganya terlalu banyak|Ular air tidak ada|Betok dapat mencari perairan baru pada musim kemarau.
Alga>Jentik nyamuk>Ikan sepat>Ikan gabus>Bangau|Bangau berdiri lama tanpa bergerak di air dangkal. Kaki dan paruhnya yang panjang sesuai untuk …|Menangkap ikan|Memetik buah|Memanjat pohon|Bangau menunggu ikan mendekat, lalu mematuknya dengan cepat.
Alga>Jentik nyamuk>Nimfa capung>Ikan betok>Burung pecuk|Nimfa capung hidup di air, sedangkan capung dewasa terbang. Keduanya sama-sama …|Pemangsa hewan kecil|Pemakan alga|Produsen|Nimfa memangsa jentik di air, capung dewasa memangsa serangga di udara.
Rumput>Rusa sambar>Buaya|Buaya menyergap rusa di tepi sungai. Mata dan lubang hidungnya terletak di atas kepala sehingga buaya …|Bisa mengintai sambil terendam|Bisa bernapas dengan insang|Tidak perlu melihat mangsa|Hanya mata dan hidung yang muncul, tubuhnya tetap tersembunyi di dalam air.
Fitoplankton>Ikan nila>Elang bondol|Ikan nila asing dilepas ke danau dan ikan asli berkurang. Penyebab yang paling mungkin adalah …|Persaingan makanan dan tempat|Nila berubah menjadi alga|Elang berhenti makan|Nila berkembang cepat dan bersaing dengan ikan asli.
Fitoplankton>Zooplankton>Ikan bilih>Burung raja udang|Ikan bilih asli Danau Singkarak ditangkap memakai jaring yang sangat rapat. Akibat jangka panjangnya adalah …|Ikan muda habis sebelum bertelur|Ikan bilih makin besar|Plankton ikut tertangkap semua|Ikan yang belum sempat berkembang biak ikut terjaring, jadi jumlahnya terus turun.
Fitoplankton>Zooplankton>Ikan seluang>Pesut mahakam|Pesut mahakam naik ke permukaan secara berkala. Tujuannya adalah …|Mengambil napas|Berfotosintesis|Bertelur|Pesut adalah mamalia yang bernapas dengan paru-paru.
Rumput>Belalang>Ikan arwana>Buaya senyulong|Belalang hidup di darat, ikan arwana hidup di air. Rantai ini menunjukkan bahwa …|Ekosistem darat dan air terhubung|Belalang bernapas dengan insang|Arwana adalah herbivor|Arwana melompat menangkap serangga di tepi sungai, sehingga energi berpindah dari darat ke air.
Teratai>Siput sungai>Ikan lele>Biawak|Ikan lele mencari makan di air keruh dan gelap dengan bantuan …|Sungut|Sirip ekor|Sisik|Sungut lele peka terhadap sentuhan dan rasa.
Alga>Udang air tawar>Ikan belida>Buaya|Ikan belida kini dilindungi dan makin langka. Tindakan yang paling membantu adalah …|Menjaga sungai dan tidak menangkapnya|Memindahkan semua udang|Menebang pohon di tepi sungai|Spesies langka pulih jika habitatnya terjaga dan penangkapannya dihentikan.
Pohon rambai>Bekantan>Buaya senyulong|Bekantan sering menyeberangi sungai. Jari kakinya yang berselaput membantunya …|Berenang|Memetik bunga|Menggali tanah|Selaput di jari membuat bekantan menjadi perenang yang baik.` },
  { id: 'mangrove', nama: 'Rawa dan mangrove', di: 'di rawa mangrove', lain: ['di rawa', ['Purun', 'Rumput kumpai', 'Kangkung']], ikon: '🦀', racun: 'logam berat dari limbah pabrik', isi: `
Pohon bakau>Kepiting wideng>Monyet ekor panjang>Buaya muara|Kepiting wideng membuat lubang di lumpur mangrove. Manfaatnya bagi pohon bakau adalah …|Udara masuk ke dalam lumpur|Air laut menjadi tawar|Daun bakau berhenti gugur|Lubang kepiting membawa oksigen ke lumpur yang miskin udara.
Alga>Ikan gelodok>Kuntul|Ikan gelodok bisa merayap di lumpur saat air surut. Ia bernapas di darat melalui …|Kulit dan mulut yang lembap|Paru-paru seperti burung|Trakea seperti serangga|Selama kulit dan rongga mulutnya basah, gelodok dapat menyerap oksigen dari udara.
Alga>Kepiting biola>Burung raja udang|Kepiting biola jantan memiliki satu capit yang sangat besar. Capit itu dipakai untuk …|Menarik betina dan mengusir pesaing|Mengunyah alga|Bernapas di air|Capit dilambaikan untuk menarik betina, sedangkan capit kecil dipakai untuk makan.
Alga>Kepiting biola>Biawak>Buaya muara|Mangrove ditebang untuk tambak, lalu kepiting biola hilang. Hewan yang berikutnya kesulitan makan adalah …|Biawak|Alga|Fitoplankton|Biawak memangsa kepiting biola dalam rantai ini.
Fitoplankton>Zooplankton>Udang rebon>Ikan kakap>Buaya muara|Akar mangrove disebut tempat asuhan (nursery) karena anak ikan dan udang di sana …|Terlindung dari pemangsa besar|Tidak perlu makan|Hidup tanpa oksigen|Akar yang rapat sulit dimasuki ikan besar, dan makanannya berlimpah.
Fitoplankton>Ikan bandeng>Ikan kakap>Elang laut|Petani tambak memupuk air sebelum menebar bandeng. Tujuannya menumbuhkan …|Plankton dan alga|Ikan kakap|Elang laut|Bandeng memakan plankton dan alga, jadi airnya disuburkan lebih dahulu.
Alga>Ikan belanak>Elang bondol|Elang bondol adalah maskot Jakarta tetapi kini jarang terlihat di sana. Penyebab utamanya adalah …|Habitat rusak dan perburuan|Terlalu banyak ikan|Alga terlalu sedikit di gunung|Hilangnya hutan pantai dan penangkapan membuat jumlahnya turun.
Alga>Ikan belanak>Ikan barakuda>Buaya muara|Buaya muara dapat hidup di air payau dan laut. Kelebihan garam di tubuhnya dikeluarkan lewat …|Kelenjar garam di lidah|Insang|Sisik punggung|Kelenjar garam membantu buaya muara menjaga keseimbangan cairan tubuh.
Pohon bakau>Ulat daun>Burung kipasan>Ular cincin emas|Pohon bakau memiliki akar tunjang yang menancap di lumpur. Fungsi utamanya adalah …|Menopang pohon dan mengambil udara|Menangkap ulat|Menghasilkan biji|Akar tunjang membuat pohon tegak di lumpur lunak dan punya lubang untuk pertukaran gas.
Pohon pidada>Bekantan>Buaya muara|Pohon pidada ditebang habis di tepi sungai. Bekantan ikut terancam karena kehilangan …|Makanan dan tempat tidur|Air laut|Pemangsanya|Bekantan memakan daun muda dan buah, serta tidur di pohon tepi sungai.
Pohon pidada>Kelelawar buah>Ular cincin emas|Bunga pidada mekar pada malam hari. Waktu ini sesuai karena penyerbuknya adalah …|Kelelawar|Kupu-kupu siang|Buaya|Kelelawar aktif pada malam hari dan membawa serbuk sari dari bunga ke bunga.
Alga>Siput bakau>Kepiting bakau>Berang-berang|Aturan melarang menangkap kepiting bakau betina yang bertelur. Tujuannya adalah …|Menjaga jumlah anak kepiting|Mengurangi alga|Menambah siput bakau|Satu betina membawa sangat banyak telur, jadi melindunginya menjaga populasi.
Fitoplankton>Kerang darah>Kepiting bakau>Biawak|Kerang darah berwarna merah karena darahnya mengandung …|Hemoglobin|Klorofil|Melanin|Hemoglobin membantu kerang mengikat oksigen di lumpur yang miskin oksigen.
Fitoplankton>Kerang darah>Ikan pari>Hiu|Kerang dari perairan tercemar berbahaya dimakan karena kerang …|Menimbun logam berat|Menghasilkan pestisida|Memangsa manusia|Kerang menyaring banyak air, sehingga zat pencemar tertimbun di tubuhnya.
Purun>Belalang>Katak>Ular air>Elang ular|Purun di rawa gambut dianyam menjadi tikar. Agar rantai makanannya tetap terjaga, purun sebaiknya …|Dipanen bergantian|Dibakar habis|Dicabut sampai akarnya|Panen bergantian memberi waktu purun tumbuh lagi dan hewan tetap punya makanan.
Rumput kumpai>Kerbau rawa>Buaya muara|Kerbau rawa di Kalimantan Selatan berenang mencari rumput kumpai. Kerbau dapat mencerna rumput karena bantuan mikroba di …|Rumen|Paru-paru|Ginjal|Rumen adalah bagian lambung tempat mikroba menguraikan selulosa.
Fitoplankton>Zooplankton>Ikan sepat>Ikan toman>Bangau|Ikan toman menjaga anak-anaknya yang berenang bergerombol. Perilaku ini menguntungkan karena …|Lebih banyak anak yang hidup|Anaknya tidak perlu makan|Bangau menjadi mangsa toman|Penjagaan induk mengurangi jumlah anak yang dimangsa.
Alga>Berudu>Nimfa capung>Ikan betok>Kuntul|Lahan gambut dikeringkan dan terbakar. Rawa sulit pulih karena gambut terbentuk dari …|Tumbuhan yang menumpuk ribuan tahun|Pasir yang dibawa angin|Cangkang kerang|Gambut adalah sisa tumbuhan yang terurai sangat lambat di tempat basah.
Kangkung>Keong rawa>Burung mandar>Ular sanca|Air rawa menyusut pada musim kemarau dan keong rawa mengubur diri di lumpur. Perilaku ini berguna untuk …|Mencegah kekeringan|Mencari pemangsa|Membuat makanan|Di dalam lumpur keong tetap lembap sampai air datang kembali.
Rumput kumpai>Itik liar>Biawak|Biawak suka mencuri telur itik. Jika semua telur dimakan, yang terjadi pada populasi itik adalah …|Menurun karena tidak ada itik muda|Meningkat karena induknya kenyang|Tidak pernah berubah|Tanpa anak yang menetas, itik yang mati tidak tergantikan.` },
  { id: 'karang', nama: 'Terumbu karang dan lamun', di: 'di terumbu karang', lain: ['di padang lamun', ['Lamun']], ikon: '🐠', racun: 'merkuri', isi: `
Lamun>Penyu hijau>Hiu macan|Penyu hijau memakan lamun seperti memangkas rumput. Bagi padang lamun, hal ini membuat …|Tumbuh daun baru yang sehat|Lamun berubah menjadi alga|Hiu memakan lamun|Pemangkasan yang wajar membuang daun tua dan merangsang pertumbuhan daun baru.
Lamun>Dugong>Hiu macan|Lamun berbeda dari rumput laut karena lamun …|Memiliki akar, bunga, dan biji|Tidak memiliki klorofil|Termasuk hewan|Lamun adalah tumbuhan berbunga, sedangkan rumput laut adalah alga.
Lamun>Bulu babi>Ikan pelatuk|Ikan pelatuk ditangkap berlebihan, lalu padang lamun gundul. Penyebabnya adalah …|Bulu babi bertambah banyak|Ikan pelatuk memakan lamun|Bulu babi berhenti makan|Tanpa pemangsa, bulu babi bertambah dan menghabiskan lamun.
Lamun>Ikan baronang>Ikan kerapu>Hiu karang|Kerapu ditangkap dengan racun sianida. Selain ikan, yang ikut mati adalah …|Hewan karang|Burung camar|Pohon kelapa|Sianida meracuni hewan karang di sekitarnya sehingga terumbu rusak.
Alga>Ikan kakatua>Ikan kerapu>Hiu karang|Ikan kakatua menggerus alga di permukaan karang. Jika ikan ini habis ditangkap …|Alga menutupi karang|Karang tumbuh lebih cepat|Kerapu bertambah banyak|Alga tumbuh tanpa kendali dan menghalangi cahaya bagi karang.
Alga>Siput laut>Gurita>Ikan moray|Saat didekati ikan moray, gurita menyemprotkan tinta. Fungsinya adalah …|Mengaburkan pandangan pemangsa|Menyuburkan alga|Memanggil siput|Awan tinta memberi gurita waktu untuk melarikan diri.
Fitoplankton>Zooplankton>Ikan badut>Ikan kerapu|Ikan badut berlindung di anemon yang menyengat, dan anemon dijaga oleh ikan badut. Hubungan ini disebut …|Mutualisme|Parasitisme|Predasi|Kedua makhluk sama-sama memperoleh keuntungan.
Fitoplankton>Zooplankton>Karang>Bintang laut berduri>Siput triton|Siput triton banyak diambil untuk hiasan. Dampaknya bagi terumbu karang adalah …|Karang lebih banyak dimakan|Karang lebih cepat pulih|Zooplankton memakan karang|Tanpa triton, bintang laut berduri bertambah dan menghabiskan karang.
Fitoplankton>Spons>Penyu sisik>Hiu macan|Penyu sisik memakan spons yang bersaing tempat dengan karang. Jika penyu sisik habis diburu …|Spons mendesak karang|Karang makin luas|Hiu macan memakan spons|Spons yang tidak terkendali mengambil ruang tumbuh karang.
Fitoplankton>Kerang>Bintang laut|Bintang laut yang kehilangan satu lengan dapat menumbuhkannya lagi. Kemampuan ini disebut …|Regenerasi|Fotosintesis|Transpirasi|Regenerasi adalah pembentukan kembali bagian tubuh yang hilang.
Fitoplankton>Zooplankton>Kuda laut>Ikan pari|Pada kuda laut, telur dierami di dalam kantong milik …|Induk jantan|Induk betina|Ikan pari|Betina memindahkan telurnya ke kantong jantan sampai menetas.
Alga>Ikan butana>Ikan kuwe>Hiu karang|Suhu laut naik dan karang memutih. Karang memutih karena kehilangan …|Alga di dalam tubuhnya|Darahnya|Hiu di sekitarnya|Karang yang stres melepaskan alga zooxanthellae, padahal alga itu sumber utama energinya.
Fitoplankton>Zooplankton>Ikan ekor kuning>Ikan kuwe>Hiu karang|Mengapa hiu penting bagi terumbu karang yang sehat?|Menjaga jumlah ikan pemangsa di bawahnya|Membuat makanan bagi plankton|Membersihkan pasir pantai|Konsumen puncak menjaga keseimbangan jumlah hewan di tingkat bawahnya.
Fitoplankton>Zooplankton>Karang>Ikan kepe-kepe>Ikan kerapu|Karang mati akibat bom ikan. Ikan kepe-kepe cepat berkurang karena …|Makanannya adalah hewan karang|Ia memakan bom|Ia hanya hidup di darat|Banyak jenis kepe-kepe hanya memakan polip karang.
Alga>Udang kecil>Ikan lepu ayam>Ikan kerapu|Ikan lepu ayam berwarna mencolok dan siripnya berbisa. Warna mencolok itu berguna sebagai …|Tanda peringatan bagi pemangsa|Alat berfotosintesis|Penunjuk arah pulang|Warna peringatan memberi tahu pemangsa bahwa hewan itu berbahaya.
Alga>Kepiting karang>Gurita>Hiu karang|Kepiting harus berganti kulit saat tumbuh. Saat itu ia paling mudah dimangsa gurita karena …|Cangkang barunya masih lunak|Ia menjadi produsen|Ia tidak punya mata|Cangkang yang baru terbentuk membutuhkan waktu untuk mengeras.
Alga>Bulu babi>Lobster>Gurita|Lobster ditangkap berlebihan di suatu teluk. Alga di teluk itu akan …|Berkurang karena bulu babi bertambah|Bertambah karena bulu babi bertambah|Hilang karena dimakan gurita|Lobster memangsa bulu babi. Tanpa lobster, bulu babi bertambah dan memakan lebih banyak alga.
Alga>Udang kecil>Sotong>Lumba-lumba|Sotong mengubah warna kulitnya dengan cepat berkat sel khusus yang disebut …|Kromatofor|Kloroplas|Trombosit|Kromatofor adalah sel berisi pigmen yang dapat membesar dan mengecil.
Alga>Ikan gobi>Ular laut>Elang laut|Ular laut harus naik ke permukaan secara berkala karena …|Bernapas dengan paru-paru|Bernapas dengan insang|Hanya makan di udara|Ular laut adalah reptil, jadi tetap membutuhkan udara.
Lamun>Ikan baronang>Ikan barakuda|Padang lamun juga membantu mengurangi pemanasan global karena …|Menyerap dan menyimpan karbon|Mendinginkan matahari|Menghasilkan es|Lamun menyimpan karbon di jaringan dan di dasar laut, dikenal sebagai karbon biru.` },
  { id: 'laut', nama: 'Laut lepas', di: 'di laut', ikon: '🌊', racun: 'merkuri', isi: `
Fitoplankton>Zooplankton>Ikan teri>Ikan tongkol>Hiu|Hiu banyak diburu untuk diambil siripnya. Populasi hiu sulit pulih karena hiu …|Lambat dewasa dan sedikit anaknya|Bertelur jutaan setiap hari|Hanya hidup satu tahun|Hewan yang lambat berkembang biak mudah habis jika ditangkap berlebihan.
Fitoplankton>Zooplankton>Ikan lemuru>Ikan tuna>Paus pembunuh|Paus pembunuh (orca) sebenarnya masih satu keluarga dengan …|Lumba-lumba|Hiu|Ikan tuna|Orca adalah anggota terbesar keluarga lumba-lumba, dan termasuk mamalia.
Fitoplankton>Zooplankton>Ubur-ubur>Penyu belimbing|Kantong plastik di laut berbahaya bagi penyu belimbing karena …|Tampak seperti ubur-ubur|Membuat air menjadi tawar|Menarik zooplankton menjauh|Penyu menelan plastik yang disangka makanannya, lalu pencernaannya tersumbat.
Fitoplankton>Krill>Paus biru|Paus biru yang raksasa memakan krill yang kecil. Keuntungan rantai yang pendek ini adalah …|Energi yang hilang lebih sedikit|Paus tidak perlu bernapas|Krill bertambah besar|Makin dekat ke produsen, makin banyak energi yang tersedia.
Fitoplankton>Zooplankton>Hiu paus|Meskipun bernama hiu paus, hewan ini termasuk …|Ikan|Mamalia|Reptil|Hiu paus adalah ikan terbesar di dunia dan bernapas dengan insang.
Fitoplankton>Zooplankton>Pari manta|Pari manta membuka mulut lebar sambil berenang. Tujuannya adalah …|Menyaring plankton|Mengusir hiu|Mengambil udara|Air masuk lewat mulut, plankton tersaring, lalu air keluar lewat insang.
Fitoplankton>Zooplankton>Ikan teri>Cumi-cumi>Lumba-lumba|Lumba-lumba menemukan cumi-cumi di air gelap dengan …|Gema suara (ekolokasi)|Cahaya dari tubuhnya|Penciuman lewat ekor|Lumba-lumba mengeluarkan bunyi dan mendengar pantulannya dari mangsa.
Fitoplankton>Zooplankton>Ikan lentera>Cumi-cumi>Paus sperma|Ikan lentera naik ke permukaan pada malam hari dan turun pada siang hari. Keuntungannya adalah …|Makan plankton saat pemangsa sulit melihat|Terkena sinar matahari lebih banyak|Dekat dengan paus sperma|Gerakan naik turun ini mengurangi risiko dimangsa saat terang.
Fitoplankton>Zooplankton>Ikan terbang>Ikan lemadang>Ikan marlin|Ikan terbang melompat dan melayang di atas air terutama untuk …|Lolos dari pemangsa|Bernapas dengan paru-paru|Memakan burung|Sirip dada yang lebar membuatnya melayang menjauh dari ikan pemangsa.
Fitoplankton>Zooplankton>Ikan terbang>Burung cikalang|Ikan terbang yang lolos dari ikan pemangsa masih bisa ditangkap burung cikalang. Ini menunjukkan bahwa satu mangsa …|Dapat memiliki beberapa pemangsa|Hanya punya satu pemangsa|Tidak mungkin dimangsa burung|Karena itu rantai makanan saling terhubung menjadi jaring-jaring makanan.
Fitoplankton>Zooplankton>Ikan layang>Ikan tenggiri>Hiu|Rantai makanan jarang lebih dari lima tingkat. Alasan utamanya adalah …|Energinya makin sedikit|Lautnya kurang luas|Ikan besar tidak perlu makan|Hanya sekitar 10% energi yang berpindah, sehingga tingkat keenam hampir tidak kebagian.
Fitoplankton>Zooplankton>Ikan kembung>Lumba-lumba>Paus pembunuh|Kapal penangkap ikan mengambil hampir semua ikan kembung. Hewan yang langsung kekurangan makanan adalah …|Lumba-lumba|Fitoplankton|Zooplankton|Ikan kembung adalah makanan lumba-lumba dalam rantai ini.
Fitoplankton>Ikan lemuru>Ikan tongkol>Ikan marlin|Di Selat Bali, air dingin yang kaya zat hara naik ke permukaan dan lemuru melimpah. Mengapa?|Fitoplankton tumbuh subur|Ikan tongkol menghilang|Lemuru memakan zat hara langsung|Zat hara menyuburkan fitoplankton yang menjadi dasar rantai makanan.
Fitoplankton>Zooplankton>Ikan teri>Burung camar>Elang laut|Nelayan mencari kumpulan burung camar di laut lepas karena di bawahnya biasanya ada …|Gerombolan ikan kecil|Terumbu karang mati|Elang yang bersarang|Camar berkumpul di tempat ikan teri naik ke permukaan.
Fitoplankton>Zooplankton>Ikan teri>Ikan layur>Ikan tuna|Kandungan merkuri ikan tuna biasanya lebih tinggi daripada ikan teri karena tuna …|Berada di tingkat trofik lebih tinggi|Hidup di air tawar|Memakan fitoplankton langsung|Zat yang sukar terurai menumpuk dari mangsa ke pemangsa (biomagnifikasi).
Rumput laut>Abalon>Gurita>Hiu|Rumput laut termasuk produsen meskipun warnanya cokelat atau merah. Alasannya, rumput laut tetap memiliki …|Klorofil|Hemoglobin|Bunga|Warna hijau klorofil tertutup oleh pigmen lain.
Rumput laut>Bulu babi>Berang-berang laut>Paus pembunuh|Berang-berang laut pernah diburu sampai hampir habis, lalu hutan rumput laut rusak. Berang-berang laut disebut …|Spesies kunci|Spesies pionir|Spesies asing|Satu jenis hewan ini sangat menentukan kelangsungan seluruh ekosistem.
Fitoplankton>Krill>Ikan kembung>Ikan tuna|Fitoplankton laut penting juga bagi manusia di darat karena menghasilkan sekitar setengah … bumi.|Oksigen|Air tawar|Minyak goreng|Fotosintesis fitoplankton memasok sekitar separuh oksigen yang dihasilkan di bumi.
Fitoplankton>Zooplankton>Ikan layang>Burung dara laut|Fitoplankton hanya hidup di lapisan atas laut karena di sana ada …|Cahaya matahari|Lebih banyak pemangsa|Air yang lebih asin|Di laut dalam tidak ada cahaya untuk fotosintesis.
Fitoplankton>Zooplankton>Cumi-cumi>Hiu martil|Kepala hiu martil yang lebar memiliki banyak indra khusus untuk menangkap …|Medan listrik mangsa|Cahaya bulan|Rasa manis|Indra listrik (ampula Lorenzini) membantu hiu menemukan mangsa yang bersembunyi.` },
  { id: 'savana', nama: 'Savana dan gurun', di: 'di savana', lain: ['di gurun', ['Kaktus', 'Semak gurun']], ikon: '🦁', racun: 'sisa pestisida', isi: `
Rumput>Zebra>Singa|Saat zebra berkumpul, garis-garis tubuhnya tampak menyatu. Menurut salah satu dugaan, hal ini membuat singa …|Sulit memilih satu sasaran|Tidak lapar lagi|Memakan rumput|Pola yang menyatu dapat membingungkan pemangsa.
Rumput>Impala>Citah|Citah adalah pelari tercepat di darat, tetapi hanya untuk jarak pendek karena …|Tubuhnya cepat kepanasan dan lelah|Kakinya hanya dua|Ia tidak bernapas saat berlari|Berlari cepat memakai energi sangat besar dan menaikkan suhu tubuh.
Rumput>Wildebeest>Buaya nil|Setiap tahun wildebeest bermigrasi menyeberangi sungai berbahaya. Tujuannya mencari …|Rumput dan air|Buaya untuk dimangsa|Tempat yang bersalju|Wildebeest mengikuti hujan yang menumbuhkan rumput baru.
Pohon akasia>Jerapah>Singa|Jerapah dan zebra dapat hidup di savana yang sama tanpa banyak bersaing karena …|Sumber makanannya berbeda|Jerapah memakan zebra|Keduanya produsen|Jerapah memakan daun yang tinggi, zebra memakan rumput. Relungnya berbeda.
Rumput>Terwelu>Rubah>Elang emas|Telinga terwelu yang panjang penuh pembuluh darah. Selain untuk mendengar, telinga itu berguna untuk …|Melepaskan panas tubuh|Menyimpan rumput|Berfotosintesis|Darah yang mengalir di telinga lebar melepaskan panas ke udara.
Rumput>Belalang>Meerkat>Elang martial|Saat kelompoknya makan, satu meerkat berdiri mengawasi langit. Perilaku ini membantu kelompok …|Mengetahui datangnya elang|Memanggil belalang|Menumbuhkan rumput|Penjaga memberi tanda bahaya sehingga yang lain sempat masuk ke lubang.
Rumput>Rayap>Aardvark>Singa|Aardvark memakan ribuan rayap semalam. Alat yang sesuai untuk itu adalah …|Lidah yang panjang dan lengket|Paruh yang tajam|Tanduk yang bercabang|Lidahnya masuk ke lorong sarang dan rayap menempel di sana.
Rumput>Rusa timor>Komodo|Rusa timor di Pulau Komodo diburu manusia. Akibatnya bagi komodo adalah …|Kekurangan mangsa|Menjadi herbivor|Bertambah banyak|Rusa adalah mangsa utama komodo dewasa.
Rumput>Kerbau>Komodo|Komodo menggigit kerbau lalu mengikutinya sampai lemah. Mangsanya melemah karena luka dan …|Bisa komodo|Sinar matahari|Racun rumput|Komodo memiliki kelenjar bisa yang antara lain menghambat pembekuan darah.
Rumput>Babi kutil>Macan tutul|Macan tutul menyeret mangsanya ke atas pohon. Tujuannya agar mangsa …|Tidak direbut singa dan hyena|Cepat tumbuh kembali|Terkena air hujan|Di atas pohon, hasil buruannya aman dari pesaing.
Rumput>Kanguru>Dingo|Petani Australia memasang pagar panjang untuk menghalau dingo. Di daerah tanpa dingo, kanguru …|Bertambah dan rumput cepat habis|Punah karena dimakan rumput|Berubah menjadi pemangsa|Tanpa pemangsa, herbivor bertambah dan tekanan pada rumput meningkat.
Kaktus>Tikus kanguru>Ular derik>Burung roadrunner|Tikus kanguru hampir tidak pernah minum. Air di tubuhnya terutama diperoleh dari …|Pengolahan makanan di tubuhnya|Darah ular derik|Pasir gurun|Air terbentuk saat makanan dipecah dalam respirasi sel, dan urinenya sangat pekat.
Kaktus>Kura-kura gurun>Koyote|Daun kaktus berbentuk duri. Keuntungannya di gurun adalah …|Mengurangi penguapan|Menambah penguapan|Menangkap serangga|Permukaan yang kecil mengurangi hilangnya air. Fotosintesis dilakukan oleh batangnya.
Semak gurun>Belalang gurun>Kalajengking>Meerkat|Kebanyakan hewan gurun seperti kalajengking aktif pada malam hari. Alasannya adalah …|Menghindari panas siang hari|Matahari terbit pada malam hari|Meerkat hanya tidur siang|Aktif saat dingin menghemat air di dalam tubuh.
Semak gurun>Belalang gurun>Kadal gurun>Rubah fennec|Belalang gurun dapat membentuk kawanan raksasa. Akibat langsungnya adalah …|Tumbuhan dan tanaman pangan habis|Hujan turun lebih sering|Kadal gurun punah|Kawanan belalang memakan tumbuhan dalam jumlah sangat besar.
Semak gurun>Tikus gurun>Rubah fennec|Rubah fennec bertelinga besar, rubah arktik bertelinga kecil. Perbedaan ini adalah hasil penyesuaian terhadap …|Suhu lingkungan|Warna makanan|Jumlah anak|Telinga besar melepaskan panas di gurun, telinga kecil menahan panas di kutub.
Rumput>Gazel>Anjing liar afrika|Anjing liar afrika berhasil dalam sebagian besar perburuannya karena …|Bekerja sama dalam kelompok|Bersayap|Menunggu di dalam air|Mereka bergantian mengejar sampai mangsanya lelah.
Rumput>Wildebeest>Hyena tutul|Selain berburu, hyena juga memakan bangkai. Peran ini membantu savana karena …|Bangkai cepat dibersihkan|Rumput berhenti tumbuh|Wildebeest hidup kembali|Pemakan bangkai mempercepat kembalinya zat ke lingkungan dan mengurangi sumber penyakit.
Rumput>Bison>Serigala|Bison pernah diburu sampai hampir punah di Amerika Utara. Upaya yang paling tepat memulihkannya adalah …|Melindungi bison dan padang rumputnya|Menambah pemburu|Mengganti rumput dengan aspal|Perlindungan spesies harus disertai perlindungan habitat dan makanannya.
Rumput>Anjing prairie>Elang emas|Anjing prairie menggali lorong yang juga dipakai burung hantu dan ular. Jika anjing prairie habis, hewan-hewan itu …|Kehilangan tempat tinggal|Menjadi produsen|Mendapat lebih banyak lorong|Lorongnya menjadi tempat berlindung bagi banyak hewan lain.` },
  { id: 'kutub', nama: 'Kutub dan pegunungan', di: 'di daerah dingin', ikon: '❄️', racun: 'DDT yang terbawa angin dan arus', isi: `
Fitoplankton>Krill>Penguin>Anjing laut macan tutul>Paus pembunuh|Penguin tidak pernah dimangsa beruang kutub di alam karena keduanya …|Hidup di kutub yang berbeda|Sama-sama herbivor|Hidup pada kedalaman sama|Penguin hidup di belahan bumi selatan, beruang kutub di Arktik (utara).
Fitoplankton>Krill>Paus bungkuk|Beberapa paus bungkuk membuat lingkaran gelembung di sekitar mangsa. Tujuannya adalah …|Mengumpulkan mangsa agar mudah ditelan|Memberi oksigen kepada krill|Mencairkan es|Mangsa terkurung oleh tirai gelembung sehingga dapat ditelan sekaligus.
Alga es>Zooplankton>Ikan kod arktik>Anjing laut cincin>Beruang kutub|Es laut Arktik makin cepat mencair. Beruang kutub makin sulit makan karena es adalah tempatnya …|Berburu anjing laut|Memakan alga|Berhibernasi sepanjang tahun|Beruang kutub menunggu anjing laut muncul di lubang es.
Lumut kerak>Rusa kutub>Serigala|Lumut kerak adalah gabungan dua makhluk, yaitu jamur dan …|Alga atau sianobakteri|Akar pohon|Serangga|Alga atau sianobakteri membuat makanan, jamur memberi tempat dan air.
Rumput tundra>Lemming>Burung hantu salju|Pada tahun ketika lemming melimpah, burung hantu salju biasanya …|Bertelur lebih banyak|Berhenti bertelur|Memakan rumput|Makanan yang cukup membuat lebih banyak anak burung dapat dibesarkan.
Rumput tundra>Lemming>Rubah arktik>Elang emas|Bulu rubah arktik putih pada musim dingin dan cokelat pada musim panas. Gunanya adalah …|Menyamar sesuai musim|Menarik elang emas|Mengumpulkan cahaya|Warna yang menyerupai sekitarnya membantu berburu dan bersembunyi.
Dedalu kutub>Kelinci arktik>Serigala|Dedalu kutub tumbuh sangat pendek dan merapat ke tanah. Keuntungannya adalah …|Terlindung dari angin dingin|Lebih mudah dimakan|Tidak memerlukan cahaya|Di dekat tanah, angin lebih lemah dan suhu sedikit lebih hangat.
Rumput tundra>Lembu kesturi>Serigala|Saat serigala datang, lembu kesturi membentuk lingkaran dengan anaknya di tengah. Ini contoh …|Pertahanan kelompok|Persaingan makanan|Suksesi|Tanduk induk menghadap ke luar untuk melindungi anak-anaknya.
Fitoplankton>Kerang>Walrus>Beruang kutub|Walrus mencari kerang di dasar laut yang gelap dengan bantuan …|Kumis yang peka|Sirip yang bercahaya|Telinga yang lebar|Kumis walrus dapat meraba kerang di dalam lumpur.
Fitoplankton>Zooplankton>Ikan kapelin>Burung puffin>Burung skua|Ikan kapelin pindah ke utara karena laut menghangat. Anak burung puffin menjadi …|Kekurangan makanan|Lebih gemuk|Pemakan plankton|Induknya harus terbang lebih jauh dan membawa lebih sedikit ikan.
Fitoplankton>Krill>Ikan perak antarktika>Penguin>Paus pembunuh|Penguin memiliki lapisan lemak yang tebal. Fungsi utamanya adalah …|Menahan panas tubuh|Membuat makanan|Bernapas di dalam air|Lemak menghambat hilangnya panas di air yang sangat dingin.
Fitoplankton>Krill>Cumi-cumi>Burung albatros|Banyak albatros mati tersangkut pancing kapal ikan. Albatros sulit pulih karena …|Anaknya hanya satu setiap bertelur|Bertelur ratusan setiap hari|Tidak memiliki pemangsa|Albatros berkembang biak sangat lambat, hanya satu telur dalam sekali bertelur.
Fitoplankton>Zooplankton>Ikan kod arktik>Narwhal>Paus pembunuh|Tanduk panjang narwhal sebenarnya adalah …|Gigi yang memanjang|Tulang hidung|Rambut yang mengeras|Gading narwhal adalah gigi yang tumbuh menembus bibir atas.
Rumput alpen>Marmot>Elang emas|Marmot tidur panjang selama musim dingin. Saat hibernasi, denyut jantung dan suhu tubuhnya …|Menurun|Meningkat|Tetap sama|Metabolisme yang rendah menghemat cadangan lemak saat rumput tertutup salju.
Rumput alpen>Kambing gunung>Macan tutul salju|Penggembala membawa terlalu banyak ternak ke pegunungan. Macan tutul salju ikut terancam karena …|Rumput untuk mangsanya berkurang|Ternak memakan macan|Salju menjadi beracun|Ternak menghabiskan rumput, kambing gunung berkurang, lalu macan kekurangan mangsa.
Pohon pinus>Bajing merah>Marten|Bajing merah mengubur biji pinus dan lupa sebagian. Akibat baiknya adalah …|Biji itu tumbuh menjadi pohon baru|Marten memakan biji itu|Tanah menjadi tandus|Bajing ikut menyebarkan dan menanam biji pohon.
Pohon cemara>Terwelu salju>Lynx|Jumlah terwelu salju dan lynx naik turun bergantian setiap sekitar 10 tahun. Puncak jumlah lynx biasanya terjadi …|Sesudah puncak terwelu|Sebelum puncak terwelu|Saat terwelu punah|Lynx bertambah setelah makanannya melimpah, lalu turun setelah terwelu berkurang.
Semak willow>Rusa besar>Serigala|Rusa besar memakan ranting willow. Jika serigala kembali ke suatu taman nasional, willow dapat tumbuh lagi karena …|Rusa berkurang dan lebih waspada|Serigala menyiram willow|Rusa menjadi karnivor|Pemangsa mengurangi tekanan herbivor terhadap tumbuhan.
Bambu>Panda merah>Macan tutul salju|Panda merah menghabiskan banyak waktu untuk makan bambu karena bambu …|Sedikit mengandung energi yang tercerna|Terlalu manis|Mengandung daging|Serat bambu sulit dicerna, sehingga panda harus makan dalam jumlah banyak.
Alga>Serangga air>Ikan salmon>Beruang cokelat|Beruang membawa salmon ke hutan dan meninggalkan sisanya. Bagi pohon di hutan, sisa ikan itu menjadi …|Sumber zat hara|Pemangsa baru|Penghalang cahaya|Pengurai mengubah sisa ikan menjadi zat hara, terutama nitrogen, yang diserap akar.` }
];

/* Jumlah tumbuhan ini tidak ditanyakan pada soal dampak: pohon dan tanaman kebun tidak langsung bertambah atau berkurang,
   dan sebagian pemakannya justru membantu penyerbukan atau penyebaran biji. */
const TANPA_DAMPAK_ = /^(Pohon|Bunga|Kelapa|Kopi)/;
const TINGKAT_ = ['Produsen', 'Konsumen I', 'Konsumen II', 'Konsumen III', 'Konsumen IV'];
/** lima soal untuk satu rantai: [pertanyaan, benar, salah, salah, penjelasan]. r = nama makhluk dari produsen, n = nomor rantai (0-199) */
function soalRantai_(r, n, T, khusus){
  const p = r.map(x => x.toLowerCase()), akhir = r.length - 1, mod = (a, b) => ((a % b) + b) % b, babak = Math.floor(n / 5), rb = x => String(x).replace(/\B(?=(\d{3})+$)/g, '.');
  const di = T.lain && T.lain[1].indexOf(r[0]) >= 0 ? T.lain[0] : T.di, dasar = TANPA_DAMPAK_.test(r[0]) ? 1 : 0; // dasar = makhluk terendah yang jumlahnya boleh ditanyakan
  const naik = 'Bertambah', turun = 'Berkurang', tetap = 'Tetap sama';
  const lain = (i, geser) => { const a = r.filter((_, j) => j !== i); return [a[mod(geser, a.length)], a[mod(geser + 1, a.length)]]; };
  const soal = [];
  // 1. dampak langsung bila satu makhluk hilang
  const x = 1 + mod(n + babak, akhir), atas = x < akhir && (n % 2 === 0 || x - 1 < dasar), kena = atas ? x + 1 : x - 1;
  soal.push([[`Jika semua ${p[x]} ${di} punah, jumlah ${p[kena]} mula-mula akan …`, `Bagaimana jumlah ${p[kena]} mula-mula berubah jika ${p[x]} tidak ada lagi ${di}?`, `Seandainya tidak ada ${p[x]} ${di}, apa yang mula-mula terjadi pada jumlah ${p[kena]}?`][n % 3],
    atas ? turun : naik, atas ? naik : turun, tetap, atas ? `${r[kena]} kehilangan ${p[x]} sebagai makanannya.` : `Tidak ada lagi ${p[x]} yang memakan ${p[kena]}.`]);
  // 2. peran dan tingkat trofik
  const k = 1 + mod(n * 2 + babak, akhir), jenis = n % 5;
  if (jenis === 0) soal.push([`Pada rantai makanan ini, yang berperan sebagai ${TINGKAT_[k].replace('Konsumen', 'konsumen tingkat')} adalah …`, r[k], ...lain(k, n), `${r[k]} memakan ${p[k - 1]}, sehingga menjadi ${TINGKAT_[k].replace('Konsumen', 'konsumen tingkat')}.`]);
  else if (jenis === 1) soal.push([`${r[k]} pada rantai ini menempati tingkat trofik ke berapa?`, 'Tingkat trofik ' + (k + 1), 'Tingkat trofik ' + k, 'Tingkat trofik ' + (k + 2), `Produsen adalah tingkat trofik 1, jadi ${TINGKAT_[k].replace('Konsumen', 'konsumen tingkat')} berada di tingkat trofik ${k + 1}.`]);
  else if (jenis === 2) soal.push([`Tanda panah dari ${p[k - 1]} ke ${p[k]} pada rantai ini berarti …`, `Energi berpindah ke ${p[k]}`, `Energi berpindah ke ${p[k - 1]}`, `${r[k - 1]} memakan ${p[k]}`, `Panah menunjukkan arah aliran energi: ${p[k - 1]} dimakan oleh ${p[k]}.`]);
  else if (jenis === 3) soal.push([`Mengapa ${p[0]} disebut produsen pada rantai ini?`, 'Membuat makanannya sendiri', `Memakan ${p[1]}`, 'Menguraikan sisa makhluk hidup', `${r[0]} membuat makanannya sendiri melalui fotosintesis.`]);
  else soal.push([`Apa peran ${p[akhir]} pada rantai makanan ini?`, 'Konsumen puncak', TINGKAT_[1], 'Produsen', `Pada rantai ini tidak ada lagi makhluk yang memakan ${p[akhir]}.`]);
  // 3. dampak tidak langsung atau ledakan populasi
  const y = 2 + dasar + mod(n + babak, Math.max(1, akhir - 1 - dasar)), z = 1 + dasar + mod(n + babak * 2, akhir - dasar), genap = babak % 2 === 0;
  if (n % 3 === 0 && y <= akhir) soal.push(genap
    ? [`${r[y]} ${di} habis diburu. Setelah ${p[y - 1]} berubah jumlahnya, apa yang terjadi pada ${p[y - 2]}?`, turun, naik, tetap, `Tanpa ${p[y]}, ${p[y - 1]} bertambah dan memakan lebih banyak ${p[y - 2]}.`]
    : [`${r[y]} ${di} dilindungi sehingga jumlahnya naik. Setelah ${p[y - 1]} berubah jumlahnya, apa yang terjadi pada ${p[y - 2]}?`, naik, turun, tetap, `Makin banyak ${p[y]}, makin sedikit ${p[y - 1]}, sehingga lebih sedikit ${p[y - 2]} yang dimakan.`]);
  else if (n % 3 === 1) soal.push(genap || z === akhir
    ? [`Jumlah ${p[z]} ${di} tiba-tiba meningkat pesat. Jumlah ${p[z - 1]} mula-mula akan …`, turun, naik, tetap, `Makin banyak ${p[z]}, makin banyak ${p[z - 1]} yang dimakan.`]
    : [`Jumlah ${p[z]} ${di} tiba-tiba meningkat pesat. Jumlah ${p[z + 1]} mula-mula akan …`, naik, turun, tetap, `Makanan bagi ${p[z + 1]} menjadi lebih banyak.`]);
  else soal.push([`Jika ${p[0]} ${di} banyak yang mati, makhluk pada rantai ini yang paling dulu kekurangan makanan adalah …`, r[1], r[akhir], akhir > 2 ? r[2 + mod(n, akhir - 2)] : r[0], `${r[1]} memakan ${p[0]} secara langsung.`]);
  // 4. energi, zat pencemar, dan pengurai
  const e = mod(n + babak, 5);
  if (e < 2) {
    const awal = [10000, 20000, 50000, 80000, 100000, 30000, 40000, 60000][mod(n * 3 + babak, 8)], d = 1 + mod(n, Math.min(3, akhir)), hasil = awal / Math.pow(10, d);
    soal.push([`${r[0]} pada rantai ini menyimpan ${rb(awal)} kkal energi. Jika 10% energi berpindah di setiap tingkat, berapa yang sampai ke ${p[d]}?`, rb(hasil) + ' kkal', rb(hasil * 10) + ' kkal', rb(hasil / 10) + ' kkal', `Energinya berpindah ${d} kali, setiap kali tersisa 10%: ${rb(awal)}${' × 10%'.repeat(d)} = ${rb(hasil)} kkal.`]);
  } else if (e === 2) soal.push([`Kelompok makhluk manakah pada rantai ini yang menyimpan energi paling ${n % 2 ? 'besar' : 'kecil'}?`, r[n % 2 ? 0 : akhir], ...lain(n % 2 ? 0 : akhir, n), n % 2 ? `${r[0]} adalah produsen, dasar piramida energi.` : `Sebagian besar energi hilang di setiap tingkat, jadi ${p[akhir]} di puncak menerima paling sedikit.`]);
  else if (e === 3) soal.push([`Lingkungan tercemar ${T.racun}. Kadar zat itu paling tinggi akan ditemukan di tubuh …`, r[akhir], ...lain(akhir, n), `Zat yang sukar terurai makin pekat di tingkat trofik yang lebih tinggi (biomagnifikasi), jadi tertinggi pada ${p[akhir]}.`]);
  else soal.push([`Seekor ${p[akhir]} mati ${di}. Yang mengubah bangkainya menjadi zat hara adalah …`, 'Bakteri dan jamur', r[0], r[1], `Pengurai mengembalikan zat hara ke lingkungan sehingga dapat diserap lagi oleh ${p[0]}.`]);
  soal.push(khusus);
  return soal;
}
/** daftar semua rantai: { id, tempat, r: [[nama, gambar]], soal } */
const SEMUA_RANTAI = [];
TEMPAT_RANTAI.forEach(T => T.isi.trim().split('\n').forEach((b, i) => {
  const [urut, ...khusus] = b.split('|'), r = urut.split('>');
  SEMUA_RANTAI.push({ id: T.id + (i + 1), tempat: T, r: r.map(x => [x, MAKHLUK[x]]), soal: soalRantai_(r, SEMUA_RANTAI.length, T, khusus) });
}));
