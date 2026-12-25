/* Soal latihan kisi-kisi untuk materi yang tidak ada di lari-soal.js.
   Satu baris = satu soal: pertanyaan|jawaban benar|salah|salah.
   Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_KISI (index.html) dan di sw.js. */
const SOAL_KISI = [
  { id: 'virus', nama: 'Virus', ikon: '🦠', soal: `
Bagian virus yang tersusun dari protein dan melindungi materi genetik|Kapsid|Dinding sel|Sitoplasma
Subunit protein penyusun kapsid|Kapsomer|Ribosom|Plasmid
Partikel virus yang lengkap dan berada di luar sel inang|Virion|Prion|Viroid
Lapisan lipid yang membungkus kapsid pada sebagian virus|Selubung|Kapsula|Pektin
Ukuran virus umumnya dinyatakan dalam satuan|Nanometer|Milimeter|Sentimeter
Mikroskop yang diperlukan untuk melihat bentuk virus|Elektron|Cahaya|Stereo
Materi genetik pada satu virus berupa|DNA atau RNA|DNA dan RNA sekaligus|Protein saja
Virus dapat dikristalkan. Ciri ini menunjukkan sifat virus sebagai|Benda mati|Makhluk hidup|Sel prokariotik
Virus dapat berkembang biak di dalam sel inang. Ciri ini menunjukkan sifat virus sebagai|Makhluk hidup|Benda mati|Mineral
Virus tidak dimasukkan ke kelompok prokariotik maupun eukariotik karena tidak memiliki struktur|Sel|Protein|Asam nukleat
Virus hanya bisa bereplikasi di dalam sel hidup, sehingga disebut parasit|Obligat|Fakultatif|Saprofit
Virus yang menyerang bakteri disebut|Bakteriofag|Retrovirus|Viroid
Bagian bakteriofag yang menempel pada permukaan bakteri|Serabut ekor|Kepala|Asam nukleat
Bagian bakteriofag yang berisi materi genetik|Kepala|Ekor|Serabut ekor
Ilmuwan yang pada 1892 menemukan bahwa penyebab mosaik tembakau lolos saringan bakteri|Dmitri Ivanovsky|Louis Pasteur|Robert Koch
Ilmuwan yang berhasil mengkristalkan virus mosaik tembakau pada 1935|Wendell Stanley|Edward Jenner|Alexander Fleming
Ilmuwan yang menyebut penyebab mosaik tembakau sebagai cairan hidup yang menular|Martinus Beijerinck|Gregor Mendel|Robert Hooke
Tumbuhan yang daunnya bercak kuning karena serangan TMV|Tembakau|Padi|Jagung
Tahap replikasi virus saat virus menempel pada sel inang|Adsorpsi|Sintesis|Lisis
Tahap replikasi virus saat materi genetik masuk ke dalam sel inang|Penetrasi|Perakitan|Lisis
Tahap replikasi virus saat komponen virus disusun menjadi virus baru|Perakitan|Adsorpsi|Penetrasi
Tahap replikasi virus saat sel inang pecah dan virus baru keluar|Lisis|Adsorpsi|Sintesis
Daur replikasi virus yang diakhiri dengan pecahnya sel inang|Litik|Lisogenik|Krebs
Daur replikasi virus saat DNA virus menyatu dengan DNA inang|Lisogenik|Litik|Calvin
DNA bakteriofag yang menyatu dengan kromosom bakteri disebut|Profag|Kapsid|Plasmid
Sifat sel inang selama daur lisogenik berlangsung|Tetap hidup dan membelah|Langsung pecah|Kehilangan dinding sel
Enzim retrovirus yang membentuk DNA dari cetakan RNA|Transkriptase balik|Amilase|Lipase
Enzim yang membantu bakteriofag menembus dinding sel bakteri|Lisozim|Pepsin|Katalase
Kelompok virus yang memiliki enzim transkriptase balik, contohnya HIV|Retrovirus|Bakteriofag|Adenovirus
Virus penyebab AIDS|HIV|HPV|TMV
Sel darah putih yang terutama diserang HIV|Limfosit T|Eritrosit|Trombosit
Penyakit yang disebabkan virus dengue|Demam berdarah|Tifus|Malaria
Hewan yang menularkan virus dengue|Nyamuk Aedes aegypti|Nyamuk Anopheles|Lalat rumah
Penyakit yang disebabkan virus SARS-CoV-2|Covid-19|Tuberkulosis|Kolera
Penyakit virus yang menyerang saraf dan menular lewat gigitan anjing|Rabies|Tetanus|Antraks
Virus yang dapat menyebabkan kanker leher rahim|HPV|HIV|TMV
Organ yang diserang virus hepatitis|Hati|Ginjal|Jantung
Penyakit virus yang dapat menyebabkan kelumpuhan pada anak|Polio|Panu|Disentri
Kelenjar yang membengkak pada penyakit gondongan akibat virus|Parotis|Tiroid|Adrenal
Penyakit virus dengan bintik berisi cairan, disebabkan virus Varicella zoster|Cacar air|Kurap|Kusta
Virus tungro menyerang tanaman|Padi|Tembakau|Jeruk
Serangga yang menularkan virus tungro|Wereng hijau|Belalang|Lebah
Penyakit virus pada unggas yang dikenal sebagai tetelo|Newcastle disease|Antraks|Mastitis
Penyakit flu burung disebabkan virus influenza tipe|A|B|C
Pencegahan penyakit virus dengan memasukkan antigen agar tubuh membentuk antibodi|Vaksinasi|Sterilisasi|Fermentasi
Ilmuwan yang mengembangkan vaksin cacar pertama|Edward Jenner|Wendell Stanley|Dmitri Ivanovsky
Obat yang tidak dapat membunuh virus karena bekerja pada bakteri|Antibiotik|Antivirus|Interferon
Protein yang dihasilkan sel terinfeksi untuk menghambat perbanyakan virus|Interferon|Hemoglobin|Insulin
Peran virus yang menguntungkan dalam terapi gen adalah sebagai|Vektor|Katalis|Pengurai
Terapi yang memakai bakteriofag untuk membunuh bakteri penyebab penyakit|Terapi fag|Kemoterapi|Fisioterapi
Upaya mencegah demam berdarah dengan menguras, menutup, dan mengubur|3M|5R|P3K
Cara penularan HIV|Jarum suntik bekas penderita|Berjabat tangan|Gigitan nyamuk` }
].map(m => Object.assign(m, { soal: m.soal.trim().split('\n').map(b => b.trim().split('|')) }));
