/* Soal game Ikan Lapar: soal pendek dan mudah tentang ikan, laut, sungai, dan rantai makanan.
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_IKAN (index.html) dan di sw.js. */
const SOAL_IKAN = `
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
