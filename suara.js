/* Musik dan efek suara. Semua bunyi dibuat di perangkat (Web Audio), tanpa berkas rekaman, jadi ringan dan tetap jalan tanpa sinyal.
   Dimuat setelah halaman tampil. Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_SUARA (index.html) dan di sw.js.

   Dipakai dari luar: SUARA.efek(nama, pilihan) lewat bunyi() di index.html, dan SUARA.atur() setelah pengaturan berubah.
   Musik dipilih sendiri oleh detak_() dari keadaan aplikasi: tema di luar game, lagu khas di tiap game, hening saat kuis.

   Cara menulis lagu (LAGU):
     bpm = ketukan per menit, k = ketukan per birama, dasar = nada dasar (nomor MIDI, 60 = C), skala = nama di SKALA
     bag = bagian lagu: a = akor tiap birama (angka = tingkat nada; ':7' tambah nada ketujuh, ':s' sus4, ':M' terts dinaikkan)
                        m = melodi, birama dipisah '|'. Angka = tingkat nada, ' naik satu oktaf, , turun satu oktaf, # dan b setengah nada,
                            '-' nada ditahan, '.' diam. Panjang tiap tanda = birama dibagi banyaknya tanda.
     urut = urutan bagian, alat = alat musik melodi, om = oktaf melodi, vm = keras melodi
     iring = pengiring: [alat, pola, oktaf, keras, berapa kali lebih lama ditahan (boleh kosong)]; angka di pola = nada akor ke-n, 'x' = seluruh akor. bas = [alat, pola, keras]
     tabuh = [alat, pola, keras]: x keras, o pelan
     alam = suara alam acak: [nama, jeda terpendek, jeda terpanjang, keras, detik pertama kali terdengar (boleh kosong)]; latar = suara alam yang terus terdengar: [nama, keras]; gema = banyaknya gaung; vol = penyeimbang keras antarlagu */
const SUARA = (() => {
  const SR = 22050, SKALA = { mayor: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], lidia: [0, 2, 4, 6, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10] };

  /* ---------- Lagu tema: menemani belajar ----------
     Permintaan Maulana: pelan, lembut, dan tenang untuk belajar, tetapi tidak membuat mengantuk; suasana alam tiap tema terdengar jelas
     dan musiknya menyatu dengannya. Melodinya jarang, tabuhannya sedikit, dan satu dari empat bagian hanya berisi pengiring (J). */
  const JEDA_MELODI = '.|.|.|.|.|.|.|.';
  const LAGU = {
    // alunan sape' Dayak yang pelan di tengah rimba: burung, enggang, kelempiau (owa), tonggeret, katak
    hutan: { bpm: 78, k: 4, dasar: 62, skala: 'mayor', gema: .34, vol: 1.2, alat: ['sape'], om: 0, vm: .3, urut: 'ABAJ',
      bag: {
        A: { a: '1 1 6 1 4 1 5 1', m: "5 - - - 6 1' 6 5 3 - - - . . . .|5 - 6 5 3 - 2 1|6, - 1 2 3 - . .|3 . 2 1 1 - . .|6 - - - 1' 2' 1' 6 5 - - - . . . .|3 - 5 3 1 - . .|2 - 3 5 2 3 1 2|1 - . . . . . ." },
        B: { a: '4 1 5 6 4 1 5 1', m: "1' - . 6 5 - . .|5 - . 3 5 - . .|2 - 3 5 6 - . .|6 - 5 3 6 - . .|1' - . 2' 1' - 6 .|5 - 3 5 3 - . .|5 . 3 . 2 . 3 .|1 - - - . . . ." },
        J: { a: '1 1 6 1 4 1 5 1', m: JEDA_MELODI }
      },
      iring: [['sape', '0 . 1 . 2 . 1 .', -1, .17, 2], ['kelentang', '0 . . . 2 . . .', 0, .04, 2]], bas: ['gong', '0 - - - - - - -', .2], tabuh: [['gendang', 'x.....o.', .09]],
      latar: ['rimba', .2],
      alam: [['kicau', 7, 16, .09], ['owa', 24, 48, .1, 9], ['enggang', 26, 55, .09, 18], ['tonggeret', 16, 34, .035, 5], ['jangkrik', 8, 20, .016], ['katak', 18, 40, .05]] },
    // piano lembut di pagi yang cerah: kicau dan kepak burung, perkutut, kupu-kupu, lebah
    taman: { bpm: 84, k: 4, dasar: 67, skala: 'mayor', gema: .28, vol: 1.05, alat: ['piano'], om: 0, vm: .27, urut: 'ABAJ',
      bag: {
        A: { a: '1 5 6 4 1 5 4 5', m: "5 - . 3 5 - . .|5 - . 4 2 - . .|3 - . 5 6 - 5 .|4 - - - . . . .|5 - . 3 1' - . .|7 - . 5 2 - . .|4 - 6 - 1' - 6 .|5 - - - . . . ." },
        B: { a: '4 1 5 6 4 5 1 1', m: "6 - 5 4 6 - . .|5 - 4 3 5 - . .|2 - 3 4 5 - 7 .|6 - - - . . . .|1' - 6 4 6 - . .|7 - 5 - 2' - . .|1' - . 5 3 - 5 .|1' - - - . . . ." },
        J: { a: '1 5 6 4 1 5 4 5', m: JEDA_MELODI }
      },
      iring: [['piano', '0 2 1 2 3 2 1 2', -1, .12, 3]], bas: ['piano', '0 - - - - - - -', .2],
      latar: ['angin', .13],
      alam: [['kicau', 3, 8, .18, 1], ['perkutut', 14, 30, .16, 6], ['kepak', 12, 26, .2, 4], ['kupu', 9, 22, .1], ['lebah', 18, 38, .07, 10], ['belalang', 10, 24, .035]] },
    // di bawah laut: desir ombak, gelembung, paus, lumba-lumba, dan udang
    laut: { bpm: 84, k: 4, dasar: 64, skala: 'mayor', gema: .36, vol: 1.05, alat: ['vibra'], om: 0, vm: .2, urut: 'ABAJ',
      bag: {
        A: { a: '1 4 6 5 1 4 2 5', m: "3 - . 5 3 - . .|6 - . 4 6 - . .|6 - . 1' 3' - . .|2' - - - . . . .|5 - . 3 5 - 1' .|6 - . 4 1' - . .|6 - 4 - 2 - 4 .|5 - - - . . . ." },
        B: { a: '4 5 3 6 2 5 1 1', m: "1' - . 6 4 - . .|7 - . 5 2' - . .|7 - . 5 3 - 5 .|6 - - - . . . .|4 - . 6 1' - . .|7 - . 5 2 - . .|3 - . 5 1' - 5 .|3 - - - . . . ." },
        J: { a: '1 4 6 5 1 4 2 5', m: JEDA_MELODI }
      },
      iring: [['gelembung', '0 . 2 . 1 . 3 .', 0, .11], ['pad', 'x - - -', -1, .035]], bas: ['bas', '0 - - - 1 - - .', .2],
      latar: ['ombak', .3],
      alam: [['gelembung', 2, 5, .13, 1], ['paus', 20, 42, .1, 8], ['lumba', 18, 40, .05, 14], ['udang', 6, 15, .06]] },
    // denyut sel dengan piano listrik di atas aliran sitoplasma
    sel: { bpm: 100, k: 4, dasar: 65, skala: 'lidia', gema: .28, vol: 1, alat: ['epiano', 'celesta'], om: 0, vm: .28, urut: 'ABAJ',
      bag: {
        A: { a: '1 2 7 6 1 2 6 2', m: "5 - . 3 7 - . .|6 - . 4 2' - . .|7 - . 4 2 - 4 .|3 - - - . . . .|5 - . 7 1' - 7 .|6 - . 4 6 - . .|1' - . 6 3 - 6 .|4 - - - . . . ." },
        B: { a: '6 2 3 7 6 2 1 1', m: "3 - . 6 1' - . .|2' - . 6 4 - . .|5 - . 7 3' - 7 .|2' - - - . . . .|1' - . 6 3' - . .|2' - . 1' 6 - 4 .|5 - . 3 5 - 7 .|5 - - - . . . ." },
        J: { a: '1 2 7 6 1 2 6 2', m: JEDA_MELODI }
      },
      iring: [['kalimba', '0 1 2 . 3 2 1 .', 0, .14], ['pad', 'x - - -', -1, .05]], bas: ['bas', '0 - - . 0 - 1 -', .3], tabuh: [['jantung', 'x...o...', .17], ['desah', '..x...x.', .04]],
      latar: ['sitoplasma', .22],
      alam: [['aliran', 7, 14, .13, 2], ['gelembung', 4, 9, .08]] },
    // piano listrik dan vibrafon yang tenang
    lab: { bpm: 80, k: 4, dasar: 60, skala: 'mayor', gema: .32, vol: 1.1, alat: ['vibra', 'epiano'], om: 0, vm: .22, urut: 'ABAJ',
      bag: {
        A: { a: '2:7 5 1:7 6 2:7 5 1:7 6', m: "4 - . 6 1' - . .|7 - . 5 2 - . .|5 - . 3 7 - 5 .|6 - - - . . . .|1' - . 6 4 - 6 .|7 - . 2' 5 - . .|3 - . 5 7 - 5 .|6 - - - . . . ." },
        B: { a: '4 5 3 6 2 5 1 1', m: "6 - . 4 1' - . .|7 - . 5 2' - . .|7 - . 5 3 - 5 .|6 - - - . . . .|6 - . 4 2 - 4 .|5 - . 7 2' - 7 .|1' - . 5 3 - . .|5 - - - . . . ." },
        J: { a: '2:7 5 1:7 6 2:7 5 1:7 6', m: JEDA_MELODI }
      },
      iring: [['epiano', '0 . 2 . 1 . 3 .', 0, .11, 2], ['pad', 'x - - -', -1, .04]], bas: ['bas', '0 - - - 1 - - .', .2],
      latar: ['angin', .05],
      alam: [['denting', 10, 20, .025]] },
    // syahdu: gerimis yang datang sesekali, percik air, katak, jangkrik, ulat mengunyah daun, langkah semut
    terarium: { bpm: 76, k: 4, dasar: 69, skala: 'mayor', gema: .34, vol: 1.1, alat: ['kalimba', 'piano'], om: 0, vm: .23, urut: 'ABAJ',
      bag: {
        A: { a: '1 4 1 5 1 4 5 1', m: "5 - . 3 5 - . .|6 - . 4 1' - . .|5 - 3 - 1 - 3 .|2 - - - . . . .|3 - . 5 1' - . .|6 - . 1' 4 - 6 .|5 - . 7 2' - 7 .|1' - - - . . . ." },
        B: { a: '4 1 2 5 6 4 5 1', m: "6 - . 1' 6 - 4 .|5 - . 3 5 - . .|4 - 2 - 6 - 4 .|5 - - - . . . .|1' - . 6 3 - . .|4 - . 6 1' - 6 .|7 - 5 - 2 - 5 .|1' - - - . . . ." },
        J: { a: '1 4 1 5 1 4 5 1', m: JEDA_MELODI }
      },
      iring: [['petik', '0 . 2 . 1 . 2 .', -1, .12, 3], ['pad', 'x - - -', -1, .03]], bas: ['bas', '0 - - - - - . .', .2],
      latar: ['malam', .07],
      alam: [['hujan', 38, 60, .3, 5], ['tetes', 3, 8, .13], ['percik', 12, 26, .16, 8], ['katak', 9, 20, .15, 4], ['jangkrik', 6, 14, .035, 2], ['ulat', 16, 34, .1, 12], ['semut', 14, 30, .09], ['belalang', 15, 32, .028]] },

    /* ---------- Lagu game ---------- */
    // mengendap-endap di lorong: petikan pendek bernada kromatis
    labirin: { bpm: 112, k: 4, dasar: 62, skala: 'minor', gema: .25, vol: 1.15, alat: ['pizz', 'vibra', 'marimba'], om: 0, urut: 'AABA',
      bag: {
        A: { a: '1 1 6 5:M 1 4 5:M 1', m: "1 . 3 . 5 . b5 .|4 . 3 . 1 - . .|6 . 5 . 6 . 1' .|#7 - - . 5 . . .|1' . #7 . 1' . 5 .|6 . 4 . 1 - . .|2 . 4 . 5 . #7, .|1 - - . . . . ." },
        B: { a: '4 1 4 5:M 6 3 5:M 1', m: "4 - 6 - 1' - - 6|5 - 3 - 1 - - .|4 - 6 - 4' - 3' 1'|2' - - - #7 - - .|1' - 6 - 3 - 6 -|5 - 3 - 7 - - .|5 - 4 - 2 - #7, -|1 - - . 1 . . ." }
      },
      iring: [['pizz', '. 1 . 2 . 1 . 2', -1, .22]], bas: ['bas', '0 . 1 . 0 . 1 .', .42], tabuh: [['balok', 'x.o.x.oo', .13], ['jantung', 'x.......', .3], ['kerincing', '..o...o.', .09]] },
    // jaz santai untuk berpikir
    tts: { bpm: 82, k: 4, ayun: .16, dasar: 65, skala: 'mayor', gema: .3, vol: 1, alat: ['vibra', 'epiano', 'petik'], om: 0, urut: 'ABAB',
      bag: {
        A: { a: '1:7 6:7 2:7 5:7 3:7 6:7 2:7 5:7', m: "5 - - 3 - 5 - 7|1' - - 6 - - - .|4 - - 6 - 4 3 2|2 - - - . . . .|5 - - 7 - 5 - .|6 - 5 3 - 1 - .|2 - 4 - 6 - 1' -|7 - 5 - - . . ." },
        B: { a: '4:7 5 3:7 6:7 2:7 5:7 1:7 1:7', m: "3' - - 1' - 6 - .|2' - - 7 - 5 - .|7 - - 5 - 3 - .|1' - 6 - 5 - 3 -|4 - - 6 - - 1' -|7 - 6 - 5 - 4 -|3 - - - 5 - - -|7, - 1 - - . . ." }
      },
      iring: [['epiano', 'x - - . . x - .', -1, .13]], bas: ['bas', '0 - . 1 0 - 1 -', .4], tabuh: [['tendang', 'x....o..', .22], ['sikat', '..x...x.', .12], ['desah', 'x.xox.xo', .05]] },
    // berlari di aliran darah: cepat, dengan degup jantung
    lari: { bpm: 150, k: 4, dasar: 57, skala: 'minor', gema: .12, vol: .8, alat: ['kotak', 'kuningan', 'vibra'], om: 1, urut: 'AABB',
      bag: {
        A: { a: '1 6 3 7 1 6 4 5:M', m: "1 . 1 3 5 . 3 5|6 . 5 6 1' - 6 .|5 . 3 5 7 . 5 7|4 - 3 2 7, - . .|1 . 1 3 5 . 1' 5|6 - 1' - 6 5 3 .|4 . 6 . 1' . 6 4|5 - 5 5 #7 - . ." },
        B: { a: '6 7 1 1 6 7 3 5:M', m: "3' - 1' . 6 . 1' .|2' - 7 . 4 . 7 .|1' - 5 . 3 . 5 .|1' 5 3 5 1' - . .|3' - 1' . 6 . 1' .|2' - 4' - 2' - 7 .|5' - 3' - 7 - 5 .|#7 - 5 - 2' - #7 ." }
      },
      iring: [['kotak', '0 1 2 3 2 1 2 1 0 1 2 3 2 1 2 1', 0, .07], ['petik', '. x . x . x . x', 0, .1]], bas: ['bas', '0 0 2 0 0 0 2 0', .4],
      tabuh: [['jantung', 'x...x...', .42], ['senar', '..x...x.', .16], ['desah', 'xoxoxoxo', .06]] },
    // kotak musik bertempo wals, seperti kelopak yang berputar
    kata: { bpm: 126, k: 3, dasar: 72, skala: 'mayor', gema: .3, vol: 1.1, alat: ['celesta', 'kalimba', 'vibra'], om: 0, urut: 'ABAB',
      bag: {
        A: { a: '1 5 1 4 2 5 1 5', m: "3 - 5 - 1' -|7 - 5 - 2 -|3 - 4 - 5 -|6 - - - . .|4 - 6 - 2' -|1' - 7 - 5 -|5 - 3 - 1 -|2 - - - . ." },
        B: { a: '6 3 4 1 6 3 2 5', m: "1' - 6 - 3 -|7 - 5 - 3 -|6 - 5 - 4 -|5 - - - 3 -|1' - 2' - 3' -|2' - 7 - 5 -|4 - 6 - 1' -|7 - - - 5 -" }
      },
      iring: [['pizz', '. x x', -1, .2]], bas: ['bas', '0 - .', .36], tabuh: [['denting', 'o..', .05], ['desah', '.oo', .05]] },
    // memeriksa tubuh: marimba yang ingin tahu di atas detak jantung
    organ: { bpm: 96, k: 4, dasar: 58, skala: 'mayor', gema: .22, vol: 1.1, alat: ['kalimba', 'epiano', 'vibra'], om: 1, urut: 'ABAB',
      bag: {
        A: { a: '1 4 1 5 6 4 2 5', m: "5 . 3 5 1' - . .|6 . 4 6 1' - . .|5 . 3 1 3 - 5 .|2 - - - . . . .|3 . 6 . 1' . 6 .|4 . 6 . 1' - 6 .|4 . 2 . 6 . 4 .|5 - 2 - 7, - . ." },
        B: { a: '4 5 3 6 4 5 1 1', m: "1' - 6 . 4 . 6 .|2' - 7 . 5 . 7 .|7 - 5 . 3 . 5 .|1' - 6 . 3 - . .|6 5 4 5 6 - 1' .|7 6 5 6 7 - 2' .|1' . 5 . 3 . 5 .|1 - - . . . . ." }
      },
      iring: [['marimba', '0 2 1 2 3 2 1 2', 0, .2]], bas: ['bas', '0 - . . 1 - . .', .36], tabuh: [['jantung', 'x...x...', .34], ['kerincing', '..o...o.', .08], ['balok', '...o....', .08]] },
    // suling dan gendang di alam terbuka
    ekosistem: { bpm: 104, k: 4, dasar: 57, skala: 'minor', gema: .35, vol: 1, alat: ['suling', 'sape', 'kalimba'], om: 1, urut: 'ABAB',
      bag: {
        A: { a: '1 1 7 1 3 7 4 1', m: "5 - 4 3 4 - 5 -|1 - - . 3 4 5 7|7 - 5 4 7 - 4 -|3 - 1 - - . . .|5 - 7 5 3 - 5 -|4 - 7 - 4 - 3 4|4 - 1' - 7 - 4 -|5 - 3 - 1 - . ." },
        B: { a: '6 7 1 1 6 7 1 1', m: "1' - - 7 5 - 7 -|2' - - 1' 7 - 4 -|5 - 7 - 1' - 3' -|1' - - - - . . .|3' - 1' - 7 5 4 5|7 - - 5 4 - 2 -|3 4 5 4 3 - 1 -|1 - - - . . . ." }
      },
      iring: [['kalimba', '0 . 2 1 . 2 1 2', 0, .16]], bas: ['bas', '0 - . 0 . . 1 .', .36], tabuh: [['gendang', 'x..x..x.', .34], ['gendangt', '..o..o.x', .22], ['kerincing', 'xoxoxoxo', .08]],
      alam: [['burung', 6, 14, .08]] },
    // nada naik turun seperti tangga DNA di punggung kartu
    memori: { bpm: 88, k: 4, dasar: 63, skala: 'mayor', gema: .42, vol: 1.1, alat: ['kalimba', 'vibra', 'celesta'], om: 0, urut: 'ABAB',
      bag: {
        A: { a: '1:7 3:7 4:7 4:7 6 3 4 5:s', m: "5 - - - 3 - 5 -|7 - - - 5 - - .|6 - - - 3 - 6 -|1' - - - - . . .|1' - 7 - 6 - 3 -|5 - - - 7 - - .|6 - 5 - 4 - 1 -|2 - - - 5 - - ." },
        B: { a: '2 5 1 6 2 5 1 1', m: "4 - 6 - 2' - - -|7 - - 5 2 - - .|3 - 5 - 1' - - -|6 - - 3 1 - - .|6 - 4 - 2 - 4 -|5 - 7 - 2' - - -|1' - - 5 3 - - -|1 - - - . . . ." }
      },
      iring: [['celesta', '0 1 2 3 4 5 4 3 2 3 4 3 2 1 2 1', 0, .11], ['pad', 'x - - -', -1, .09]], bas: ['bas', '0 - - -', .32], tabuh: [['kerincing', '..o...o.', .05]] },
    // kuis berpacu dengan waktu: detik jam dan bas yang mendesak
    kilat: { bpm: 134, k: 4, dasar: 64, skala: 'minor', gema: .12, vol: 1, alat: ['pizz', 'kotak', 'marimba'], om: 0, urut: 'AABB',
      bag: {
        A: { a: '1 1 6 7 1 1 4 5:M', m: "1 1 . 1 3 . 1 .|5 5 . 5 3 . 1 .|6 6 . 6 1' . 6 .|7 7 . 7 2' . 7 .|1' 1' . 5 3 . 5 .|1' . 5 . 3 . 1 .|4 4 . 6 1' . 6 .|5 . #7 . 2' - #7 ." },
        B: { a: '6 7 1 5:M 6 7 4 5:M', m: "3' - 1' 6 - 1' 3' .|2' - 7 4 - 7 2' .|1' - 5 3 - 5 1' .|#7 - 5 2 - 5 #7 .|3' - 1' 6 - 1' 3' .|2' - 7 4 - 7 2' .|4 . 6 . 1' . 4' .|#7 . 2' . 5' - . ." }
      },
      iring: [['petik', 'x . . x . . x .', -1, .17]], bas: ['bas', '0 0 0 0 0 0 0 0', .36], tabuh: [['detak', 'x.o.x.o.', .15], ['tendang', 'x...x...', .32], ['tepuk', '..x...x.', .13]] },
    // siulan riang bersama para hewan
    pilah: { bpm: 118, k: 4, ayun: .1, dasar: 67, skala: 'mayor', gema: .18, vol: 1, alat: ['siul', 'marimba', 'kalimba'], om: 0, urut: 'AABA',
      bag: {
        A: { a: '1 1 4 5 1 6 2 5', m: "5 . 3 . 5 . 6 5|3 - 1 . . . . .|4 . 6 . 1' . 6 4|5 - 2 . . . . .|5 . 3 . 5 . 1' 7|6 - 3 . . . 1 .|2 . 4 . 6 . 5 4|5 - 7 . 5 . . ." },
        B: { a: '4 1 4 1 2 5 1 1', m: "6 . 6 5 4 . 6 .|5 . 5 4 3 . 5 .|6 . 6 5 4 . 1' .|5 - - . 3 . . .|2 . 3 . 4 . 6 .|7 . 6 . 5 . 2 .|3 . 5 . 3 . 2 .|1 - . . 1' . . ." }
      },
      iring: [['petik', '. x . x . x . x', 0, .17]], bas: ['bas', '0 - . . 1 - . .', .42], tabuh: [['tendang', 'x...x...', .26], ['tepuk', '..x...x.', .1], ['balok', 'o..o..o.', .09]] },
    // gitar berayun pelan di kebun
    kebun: { bpm: 104, k: 3, dasar: 62, skala: 'mayor', gema: .28, vol: 1, alat: ['suling', 'kalimba', 'petik'], om: 0, urut: 'ABAB',
      bag: {
        A: { a: '1 4 1 5 6 4 5 1', m: "3 - 5 1' - 5|6 - 5 4 - .|3 - 2 1 - 3|2 - - - . .|1' - 6 3 - 6|6 - 4 1' - 6|5 - 4 2 - 7,|1 - - - . ." },
        B: { a: '4 1 2 6 4 1 5 1', m: "4 - 6 1' - 6|5 - 3 1 - .|4 - 2 6 - 4|3 - - 1 - .|6 - 1' 2' - 1'|5 - 3 5 - 1'|7 - 5 4 - 2|1 - - - - ." }
      },
      iring: [['petik', '0 1 2 3 2 1', -1, .26]], bas: ['bas', '0 - - 1 - -', .32], tabuh: [['kerincing', 'o..o..', .08]],
      alam: [['burung', 4, 10, .09]] },
    // barisan sel imun: mars dengan tiupan dan genderang
    pertahanan: { bpm: 118, k: 4, dasar: 50, skala: 'minor', gema: .22, vol: .8, alat: ['kuningan', 'kotak', 'kuningan'], om: 0, urut: 'AABB',
      bag: {
        A: { a: '1 1 6 7 1 4 5:M 5:M', m: "1 - . 1 5 - - .|1' - 7 5 3 - - .|6 - . 5 6 - 1' -|7 - - 4 2 - - .|1 - . 1 5 - - .|6 - 4 - 1' - 6 -|5 - - #7 2' - #7 -|5 - - - . . . ." },
        B: { a: '6 7 1 1 6 7 1 1', m: "3' - - 1' 6 - 1' -|2' - - 7 4 - 7 -|1' - - 5 3 - 5 -|1' - - - . . . .|6 - 1' - 3' - - -|7 - 2' - 4' - - -|3' - 1' - 5 - 3 -|1 - - . 1 . . ." }
      },
      iring: [['pizz', '0 2 1 2 0 2 1 2', 1, .2], ['pad', 'x - - -', 0, .1]], bas: ['bas', '0 . 0 0 0 . 1 .', .42], tabuh: [['senar', 'x..ox.ooo..ox.o.', .13], ['gendang', 'x...x...', .34]] },
    // kalipso dari drum baja, di bawah permukaan air
    ikan: { bpm: 110, k: 4, dasar: 65, skala: 'mayor', gema: .25, vol: 1.15, alat: ['baja', 'marimba', 'vibra'], om: 0, urut: 'ABAB',
      bag: {
        A: { a: '1 4 5 1 1 4 5 1', m: "5 . 5 3 . 5 1' .|6 . 6 4 . 6 1' .|7 . 7 5 . 2' 7 .|1' . 5 . 3 - . .|3 . 5 1' . 7 1' .|6 - 4 . 1' - 6 .|5 . 4 2 . 7, 2 .|1 - . . . . . ." },
        B: { a: '6 3 4 1 6 3 4 5', m: "1' - 6 3 - 6 . .|7 - 5 3 - 5 . .|6 - 4 1 - 4 . .|5 - - 3 - . . .|1' - 6 3 - 6 1' .|7 - 5 3 - 5 7 .|6 . 1' . 2' . 1' 6|5 - 7 - 2' - . ." }
      },
      iring: [['petik', '. x . x . x . x', -1, .16]], bas: ['bas', '0 - . 1 . . 2 .', .42], tabuh: [['tendang', 'x...x...', .24], ['gendangt', '..o..xo.', .17], ['kerincing', 'xoxoxoxo', .08]],
      alam: [['gelembung', 2, 6, .09]] }
  };

  /* ---------- Alat musik: contoh bunyi dihitung sekali, lalu diputar ulang ---------- */
  /* n = nada harmonik [kelipatan, keras, kecepatan redam]; d = panjang (detik); a = waktu serang; tahan = nada panjang; getar = vibrato */
  const ALAT = {
    kalimba: { d: 1.8, a: .003, n: [[1, 1, 2.6], [2, .16, 5], [5.4, .16, 14], [8.2, .06, 26]] },
    marimba: { d: 1.1, a: .002, n: [[1, 1, 5.5], [3.93, .3, 13], [9.2, .08, 28]] },
    celesta: { d: 2, a: .002, n: [[1, 1, 2.2], [2, .12, 3], [4, .26, 5], [8, .05, 11]] },
    vibra: { d: 2.8, a: .004, n: [[1, 1, 1.3], [4, .2, 4], [10, .03, 14]], alun: [4.6, .16] },
    piano: { d: 3.2, a: .007, n: [[1, 1, 1.1], [2.001, .36, 1.7], [3.004, .15, 2.6], [4.01, .07, 3.8], [5.02, .03, 6]] },
    epiano: { d: 2.4, a: .004, n: [[1, 1, 1.5], [2, .28, 2.4], [3, .1, 4], [7, .05, 9], [14, .03, 20]], alun: [3.8, .1] },
    baja: { d: 1.5, a: .004, n: [[1, 1, 3], [2, .62, 4], [2.98, .2, 6], [4.03, .16, 8], [6.1, .06, 14]] },
    kelentang: { d: 1.5, a: .002, n: [[1, 1, 3.2], [2.71, .3, 6], [5.15, .1, 14]] }, gong: { d: 3.6, a: .006, n: [[1, 1, 1.1], [1.5, .22, 1.8], [2, .4, 1.6], [2.9, .14, 3]] },
    gelembung: { d: .5, plop: 1 },
    bas: { d: 1.7, a: .008, n: [[1, 1, 1.7], [2, .5, 2.4], [3, .22, 4], [4, .08, 6]] },
    petik: { d: 1.9, senar: .996, terang: .55 },
    sape: { d: 2.3, senar: .9975, terang: .85 },
    pizz: { d: .6, senar: .975, terang: .5 },
    suling: { d: 3.4, a: .07, tahan: 1, getar: [5, .006], n: [[1, 1], [2, .22], [3, .07], [4, .02]], nafas: .05 },
    siul: { d: 2.4, a: .04, tahan: 1, getar: [5.8, .009], n: [[1, 1], [2, .06]], nafas: .03 },
    kotak: { d: 2, a: .004, tahan: 1, n: [[1, 1], [3, .3], [5, .15], [7, .08], [9, .04]], turun: 1.6 },
    kuningan: { d: 3, a: .05, tahan: 1, getar: [5, .003], n: [[1, .8], [2, .7], [3, .5], [4, .32], [5, .18], [6, .1], [7, .05]] },
    pad: { d: 6.5, a: .7, tahan: 1, n: [[1, 1], [1.004, .9], [2, .32], [2.008, .28], [3, .12], [.5, .3]] }
  };
  const TABUH = {
    tendang: { d: .3, f: [130, 46], redam: 13 }, gendang: { d: .42, f: [168, 92], redam: 9, bising: .12 }, gendangt: { d: .28, f: [330, 215], redam: 14, bising: .15 },
    jantung: { d: .5, dua: 1 }, senar: { d: .2, f: [210, 170], redam: 22, bising: 1.3, saring: .75 }, tepuk: { d: .18, bising: 1, redam: 24, saring: .5 },
    sikat: { d: .22, bising: 1, redam: 16, saring: .6 }, desah: { d: .07, bising: 1, redam: 60, saring: .95 }, kerincing: { d: .1, bising: 1, redam: 34, saring: .9, a: .012 },
    balok: { d: .1, f: [860, 820], redam: 45 }, detak: { d: .05, f: [2100, 1900], redam: 90, bising: .3, saring: .9 }, denting: { d: .8, f: [2637, 2637], redam: 5 }
  };
  const acak = (a, b) => a + Math.random() * (b - a), hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const simpan = {};
  /** meratakan keras contoh bunyi dan menghaluskan ujungnya supaya tidak meletup */
  function rapi(x){
    let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); const n = Math.min(400, x.length >> 1);
    for (let i = 0; i < x.length; i++) x[i] = x[i] / (p || 1) * Math.min(1, (x.length - 1 - i) / n);
    return x;
  }
  function keBuffer(x, sambung){ const b = ctx.createBuffer(1, x.length, SR); b.getChannelData(0).set(sambung ? x : rapi(x)); return b; }
  /** contoh bunyi satu alat, satu untuk tiap lima setengah nada; w = laju putar yang membuat nadanya tepat */
  function contoh(alat, midi){
    const z = Math.round(midi / 5) * 5, k = alat + z;
    if (!simpan[k]) {
      const A = ALAT[alat], f = hz(z), n = Math.floor(A.d * SR), x = new Float32Array(n); let asli = f;
      if (A.senar) { // senar dipetik (Karplus-Strong)
        const N = Math.max(2, Math.round(SR / f + .5)), r = new Float32Array(N); let h = 0; asli = SR / (N - .5);
        for (let i = 0; i < N; i++) { h += (acak(-1, 1) - h) * A.terang; r[i] = h; }
        let rata = 0; for (const v of r) rata += v / N; for (let i = 0; i < N; i++) r[i] -= rata;
        const redam = Math.pow(A.senar, Math.max(.4, 220 / f)); // nada tinggi tidak terlalu cepat hilang
        for (let i = 0, p = 0; i < n; i++) { const q = (p + 1) % N; x[i] = r[p]; r[p] = (r[p] + r[q]) * .5 * redam; p = q; }
      } else if (A.plop) { // gelembung: nadanya naik cepat lalu tepat di f
        for (let i = 0, g = 0; i < n; i++) { const t = i / SR; g += 2 * Math.PI * f * (1 - .5 * Math.exp(-t * 42)) / SR; x[i] = Math.sin(g) * Math.exp(-t * 9) * Math.min(1, t * 220); }
      } else if (A.tahan) {
        let h = 0;
        A.n.forEach(([m, v]) => { if (f * m > SR * .45) return; let g = Math.random() * 6; const w = 2 * Math.PI * f * m / SR;
          for (let i = 0; i < n; i++) { g += A.getar ? w * (1 + A.getar[1] * Math.min(1, i / SR * 2) * Math.sin(2 * Math.PI * A.getar[0] * i / SR)) : w; x[i] += Math.sin(g) * v; } });
        for (let i = 0; i < n; i++) { const t = i / SR; if (A.nafas) { h += (acak(-1, 1) - h) * .25; x[i] += h * A.nafas * 3; } x[i] *= Math.min(1, t / A.a) * (A.turun ? Math.exp(-t * A.turun) : 1); }
      } else {
        A.n.forEach(([m, v, s]) => { // sinus teredam dihitung berantai, jauh lebih ringan daripada Math.sin
          if (f * m > SR * .45) return; const w = 2 * Math.PI * f * m / SR, r = Math.exp(-s / SR), c = 2 * r * Math.cos(w); let a = 0, b = Math.sin(w) * r * v;
          for (let i = 0; i < n; i++) { x[i] += a; const y = c * b - r * r * a; a = b; b = y; } });
        for (let i = 0; i < n; i++) { const t = i / SR; if (t < A.a) x[i] *= t / A.a; if (A.alun) x[i] *= 1 - A.alun[1] * (.5 + .5 * Math.sin(2 * Math.PI * A.alun[0] * t)); }
      }
      simpan[k] = { b: keBuffer(x), f: asli };
    }
    return { b: simpan[k].b, w: hz(midi) / simpan[k].f };
  }
  function contohTabuh(nama){
    if (!simpan[nama]) {
      const A = TABUH[nama], n = Math.floor(A.d * SR), x = new Float32Array(n);
      if (A.dua) [[0, 1, 74], [.17, .7, 88]].forEach(([mulai, v, f]) => { for (let i = Math.floor(mulai * SR), g = 0, t = 0; i < n; i++, t += 1 / SR) { g += 2 * Math.PI * (f * (1 + Math.exp(-t * 40) * .9)) / SR; x[i] += (Math.sin(g) + .3 * Math.sin(2 * g)) * v * Math.exp(-t * 17) * Math.min(1, t * 300); } });
      else {
        let g = 0, h = 0;
        for (let i = 0; i < n; i++) {
          const t = i / SR; let y = 0;
          if (A.f) { g += 2 * Math.PI * (A.f[1] + (A.f[0] - A.f[1]) * Math.exp(-t * 28)) / SR; y += Math.sin(g) * Math.exp(-t * A.redam); }
          if (A.bising) { const r = acak(-1, 1); h += (r - h) * (1 - (A.saring || .3)); y += (A.saring ? r - h : h) * A.bising * .6 * Math.exp(-t * (A.f ? A.redam * 1.6 : A.redam)); }
          x[i] = y * Math.min(1, t / (A.a || .001));
        }
      }
      simpan[nama] = { b: keBuffer(x) };
    }
    return simpan[nama].b;
  }

  /* ---------- Suara alam ---------- */
  /** menulis satu suku suara hewan ke x: mulai t0, lamanya d, tinggi nada mengikuti titik-titik f; h = keras nada kelipatannya, am = [getar per detik, dalamnya] */
  function suku(x, t0, d, f, v, h, am){
    const a = Math.floor(t0 * SR), n = Math.min(Math.floor(d * SR), x.length - a); let g = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n, p = u * (f.length - 1), k = Math.floor(p), w = p - k, z = w * w * (3 - 2 * w); g += 2 * Math.PI * (f[k] + ((f[k + 1] || f[k]) - f[k]) * z) / SR;
      let y = Math.sin(g); if (h) for (let m = 0; m < h.length; m++) y += h[m] * Math.sin(g * (m + 2));
      x[a + i] += y * v * Math.pow(Math.sin(Math.PI * u), .7) * (am ? 1 - am[1] * (.5 + .5 * Math.cos(2 * Math.PI * am[0] * i / SR)) : 1);
    }
  }
  /** bising pendek: kunyahan, langkah, kepak; saring 0..1, makin besar makin nyaring */
  function serpih(x, t0, d, v, saring){
    const a = Math.floor(t0 * SR), n = Math.min(Math.floor(d * SR), x.length - a); let h = 0, l = 0;
    for (let i = 0; i < n; i++) { const r = acak(-1, 1); h += (r - h) * saring; l += (h - l) * saring * .3; x[a + i] += (h - l) * v * Math.pow(Math.sin(Math.PI * i / n), 1.5); }
  }
  const kosong = d => new Float32Array(Math.floor(d * SR)), ulang = (n, f) => { for (let i = 0; i < n; i++) f(i, i / n); };
  const HEWAN = {
    // kelempiau (owa Kalimantan): sahutan yang makin tinggi lalu melengkung turun
    owa(){ const x = kosong(5.4); suku(x, 0, .6, [480, 680], .5, [.1]); suku(x, .95, .65, [500, 760], .65, [.1]); suku(x, 1.9, .75, [510, 850], .8, [.1]); suku(x, 2.95, 2.2, [540, 960, 1120, 900, 600], 1, [.12]); return x; },
    enggang(){ const x = kosong(2.8); ulang(5, i => suku(x, i * (.55 - i * .03), .26, [430, 540, 410], .6 + i * .1, [.55, .35, .15])); return x; },
    tonggeret(){ const x = kosong(5); suku(x, 0, 5, [3900, 4150, 4100, 3900], 1, null, [43, .85]); return x; },
    kicauA(){ const x = kosong(1.5); [[2500, 3100], [3000, 2600], [2700, 3300], [3400, 2900], [2600, 2900, 2400]].forEach((f, i) => suku(x, i * .24, i > 3 ? .3 : .15, f, .8, [.06])); return x; },
    kicauB(){ const x = kosong(1.5); suku(x, 0, .25, [2300, 2800], .7); ulang(9, (i, u) => suku(x, .34 + i * .085, .07, [3500 - u * 500, 3000 - u * 400], .9 - u * .5)); return x; },
    kicauC(){ const x = kosong(1.3); suku(x, 0, .34, [3300, 2700, 3100], .8); suku(x, .5, .5, [2500, 2900, 2200], 1, [.05]); return x; },
    perkutut(){ const x = kosong(2.3); suku(x, 0, .3, [600, 680, 620], .8, [.12]); suku(x, .45, .12, [660, 700], .6, [.1]); suku(x, .64, .12, [660, 700], .6, [.1]); suku(x, .85, .55, [640, 740, 600], 1, [.12]); return x; },
    kepak(){ const x = kosong(1.7); ulang(17, (i, u) => serpih(x, i * .092, .085, Math.sin(Math.PI * (u + .06)), .3)); return x; },
    kupu(){ const x = kosong(1.6); ulang(10, (i, u) => serpih(x, i * .15 + acak(0, .02), .06, Math.sin(Math.PI * (u + .1)), .75)); return x; },
    lebah(){ const x = kosong(3.4); suku(x, 0, 3.4, [205, 228, 215, 240, 198], 1, [.7, .5, .38, .26, .16], [23, .25]); return x; },
    belalang(){ const x = kosong(1.5); ulang(4, i => suku(x, i * .36, .26, [5200, 5100], .9, null, [62, 1])); return x; },
    paus(){ const x = kosong(6); suku(x, 0, 2.6, [240, 340, 310, 460], .9, [.35, .12], [6, .12]); suku(x, 2.9, 2.9, [520, 430, 460, 270], 1, [.3, .1], [5, .15]); return x; },
    lumba(){ const x = kosong(2.4); suku(x, 0, .55, [2600, 4300, 3300], .8); suku(x, .7, .5, [3000, 4900, 3700], .7); ulang(16, (i, u) => serpih(x, 1.35 + i * (.062 - u * .025), .012, .9 - u * .5, .9)); return x; },
    udang(){ const x = kosong(1.4); ulang(22, () => serpih(x, acak(0, 1.35), .007, acak(.2, 1), .95)); return x; },
    katak(){ const x = kosong(1.7); ulang(3, i => suku(x, i * .52, .32, [620, 760, 700], 1 - i * .15, [.6, .35, .2], [46, .95])); return x; },
    ulat(){ const x = kosong(2.6); ulang(9, i => { const t = i * .27 + acak(0, .05); serpih(x, t, .07, acak(.6, 1), .6); serpih(x, t + .08, .04, acak(.3, .6), .8); }); return x; },
    semut(){ const x = kosong(2.2); ulang(30, (i, u) => serpih(x, i * .068 + acak(0, .018), .014, Math.sin(Math.PI * (u + .02)) * acak(.6, 1), .8)); return x; }
  };
  /* Suara latar yang disambung berulang. Tiap fungsi memberi nilai pada detik t; geraknya berulang tepat tiap LATAR_D detik supaya sambungannya tidak terdengar. */
  const LATAR_D = 12, putaran = (t, n, g) => .5 - .5 * Math.cos(2 * Math.PI * (t * n / LATAR_D + (g || 0)));
  /** saringan yang bisa digeser: hanya meloloskan suara di sekitar f */
  const saringan = q => { let l = 0, b = 0; return (x, f) => { const k = 2 * Math.sin(Math.PI * f / SR); l += k * b; b += k * (x - l - q * b); return b * q; }; };
  const LATAR = {
    rimba(){ const a = saringan(1.2), b = saringan(.9), c = saringan(.12); return t => { const n = acak(-1, 1); return a(n, 480 + 250 * putaran(t, 2)) * (.5 + .7 * putaran(t, 3)) + b(n, 1900) * .22 * (.4 + putaran(t, 1, .3)) + c(n, 4300) * .16 * (.3 + putaran(t, 2, .6)); }; },
    angin(){ const a = saringan(1.1); return t => a(acak(-1, 1), 420 + 380 * putaran(t, 2)) * (.35 + .8 * putaran(t, 2, .05)); },
    ombak(){ const a = saringan(1), b = saringan(1.1); return t => { const n = acak(-1, 1), p = Math.pow(putaran(t, 2), 1.8), q = Math.pow(putaran(t, 1, .35), 2); return a(n, 330 + 500 * p) * (.35 + p) + b(n, 1500 + 900 * q) * .4 * q; }; },
    sitoplasma(){ const a = saringan(.28), b = saringan(.35), c = saringan(1); return t => { const n = acak(-1, 1); return a(n, 300 + 260 * putaran(t, 5)) * (.6 + .5 * putaran(t, 3)) + b(n, 620 + 420 * putaran(t, 7, .4)) * .55 * putaran(t, 4, .2) + c(n, 260) * .4; }; },
    malam(){ const a = saringan(1), b = saringan(.1); return t => { const n = acak(-1, 1); return a(n, 500) * .6 + b(n, 4600) * .35 * (.4 + putaran(t, 2)); }; },
    gerimis(){ // desis halus ditambah banyak rintik kecil
      const a = saringan(1.3), b = saringan(1.2); let sisa = []; return t => {
        const n = acak(-1, 1); let y = a(n, 2600) * .34 * (.8 + .3 * putaran(t, 3)) + b(n, 900) * .16;
        if (Math.random() < 34 / SR) sisa.push([0, acak(1500, 4200), acak(.06, .24), acak(60, 130)]); if (Math.random() < 2.5 / SR) sisa.push([0, acak(700, 1300), acak(.2, .34), 26]);
        for (const r of sisa) { y += Math.sin(2 * Math.PI * r[1] * r[0] * (1 + r[0] * 3)) * r[2] * Math.exp(-r[0] * r[3]); r[0] += 1 / SR; } if (sisa.length && sisa[0][0] > .2) sisa.shift();
        return y; }; }
  };
  const cicil = {}; // suara latar yang belum selesai dibuat
  /** membuat sebagian (sekitar sedetik) suara alam; true bila sudah jadi. Suara latar dicicil supaya layar tidak tersendat di HP yang lambat. */
  function siapkanAlam(nama){
    const k = 'alam ' + nama; if (simpan[k]) return true;
    if (HEWAN[nama]) { simpan[k] = { b: keBuffer(HEWAN[nama]()) }; return true; }
    const n = LATAR_D * SR, m = SR, C = cicil[nama] || (cicil[nama] = { f: LATAR[nama](), y: new Float32Array(n + m), i: -m }), y = C.y, akhir = Math.min(n + m, C.i + SR);
    for (; C.i < akhir; C.i++) { const v = C.f(C.i / SR); if (C.i >= 0) y[C.i] = v; } // detik pertama (i < 0) hanya pemanasan saringan
    if (C.i < n + m) return false;
    let p = 0; for (let i = 0; i < n; i++) { const u = i / m; if (u < 1) y[i] = y[i] * Math.sqrt(u) + y[n + i] * Math.sqrt(1 - u); p += y[i] * y[i]; } // ujungnya dilebur ke awal
    p = .25 / Math.sqrt(p / n); const x = y.subarray(0, n); for (let i = 0; i < n; i++) x[i] = Math.max(-1, Math.min(1, x[i] * p));
    simpan[k] = { b: keBuffer(x, true) }; delete cicil[nama]; return true;
  }
  function contohAlam(nama){ while (!siapkanAlam(nama)); return simpan['alam ' + nama].b; }

  /* ---------- Rangkaian suara ---------- */
  let ctx = null, utama, busM, busE, gema, desis;
  function nyalakan(){
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {} // iPhone: ikut tombol senyap dan tidak menghentikan musik lain
    ctx = new AC({ latencyHint: 'interactive' });
    const pers = ctx.createDynamicsCompressor(); pers.threshold.value = -10; pers.ratio.value = 6; pers.release.value = .2;
    utama = ctx.createGain(); utama.connect(pers); pers.connect(ctx.destination);
    busM = ctx.createGain(); busE = ctx.createGain(); busM.gain.value = 0; busM.connect(utama); busE.connect(utama);
    // gaung ruangan: bising yang meredup
    const n = Math.floor(ctx.sampleRate * 1.7), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let h = 0; for (let i = 0; i < n; i++) { h += (acak(-1, 1) - h) * .45; d[i] = h * Math.pow(1 - i / n, 2.6); } }
    gema = ctx.createConvolver(); gema.buffer = ir; gema.connect(busM);
    desis = ctx.createBuffer(1, SR * 2, SR); const d = desis.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = acak(-1, 1);
    keras();
  }
  /** memutar satu contoh bunyi; dur = lama nada ditahan (detik); pan = kiri (-) atau kanan (+) */
  function putar(b, ke, t, v, laju, dur, pan){
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = laju || 1; s.connect(g);
    g.gain.value = v;
    if (dur) { g.gain.setValueAtTime(v, t + dur); g.gain.setTargetAtTime(0, t + dur, .07); }
    g.connect(pan && ke.sisi ? ke.sisi[pan < 0 ? 0 : 1] : ke); s.start(t); if (dur) s.stop(t + dur + .35);
  }
  const nada = (alat, midi, ke, t, v, dur, pan) => { const c = contoh(alat, midi); putar(c.b, ke, t, v, c.w, dur, pan); };

  /* ---------- Menyusun lagu ---------- */
  /** kejadian satu putaran lagu: [ketukan, alat, midi (null = tabuh), lama dalam ketukan, keras, posisi kiri-kanan] */
  function susun(L, naik, ragam){
    const sk = SKALA[L.skala], akar = L.dasar + naik, out = [], jarak = d => sk[((d - 1) % 7 + 7) % 7] + 12 * Math.floor((d - 1) / 7);
    const geser = b => { if (!L.ayun) return b; const p = b % 1; return Math.abs(p - .5) < .01 ? b + L.ayun : b; };
    let bir = 0;
    L.urut.split('').forEach(h => {
      const B = L.bag[h], akor = B.a.split(' '), mel = B.m.split('|').map(x => x.trim().split(/\s+/)), lead = L.alat[((h === 'B' ? 1 : 0) + ragam) % L.alat.length];
      akor.forEach((a, i) => {
        const awal = bir * L.k, [d, ubah] = a.split(':'), D = +d, nd = [jarak(D), jarak(D + (ubah === 's' ? 3 : 2)) + (ubah === 'M' ? 1 : 0), jarak(D + 4)]; if (ubah === '7') nd.push(jarak(D + 6));
        // akor dilipat ke dalam satu oktaf supaya perpindahannya halus
        const lipat = nd.map(x => ((x + 5) % 12 + 12) % 12 - 5).sort((x, y) => x - y), nadaKe = q => lipat[q % lipat.length] + 12 * Math.floor(q / lipat.length);
        const pola = (p, f) => { const u = p.trim().split(/\s+/), l = L.k / u.length; u.forEach((c, j) => { if (c === '.' || c === '-') return; let n = 1; while (u[j + n] === '-') n++; f(c, awal + j * l, n * l); }); };
        (L.iring || []).forEach(([alat, p, okt, v, tahan], n) => pola(p, (c, b, l) => {
          (c === 'x' ? lipat : [nadaKe(+c)]).forEach((x, j) => out.push([geser(b) + j * .012, alat, akar + x + okt * 12, l * (tahan || 1), v, alat === 'pad' ? 0 : n % 2 ? -.3 : .3]));
        }));
        if (L.bas) { let r = ((akar + nd[0]) % 12 + 12) % 12 + 36; if (r < 40) r += 12; const isi = [r, r + (nd[2] - nd[0]) - (r > 45 ? 12 : 0), r + (r > 45 ? 0 : 12)]; pola(L.bas[1], (c, b, l) => out.push([geser(b), L.bas[0], isi[+c], l * .92, L.bas[2], 0])); }
        (L.tabuh || []).forEach(([alat, p, v]) => p.split('').forEach((c, j) => { if (c !== '.') out.push([geser(awal + j * L.k / p.length), alat, null, 0, v * (c === 'x' ? 1 : .55), alat === 'kerincing' || alat === 'desah' ? .25 : 0]); }));
        pola(mel[i].join(' '), (c, b, l) => {
          const m = c.match(/^([#b]?)(\d)([',]*)$/), x = jarak(+m[2]) + (m[1] === '#' ? 1 : m[1] ? -1 : 0) + 12 * ((m[3].match(/'/g) || []).length - (m[3].match(/,/g) || []).length);
          out.push([geser(b), lead, akar + x + 12 * L.om, l * .95, (L.vm || .42) * (b % L.k ? .88 : 1), 0]);
        });
        bir++;
      });
    });
    out.sort((a, b) => a[0] - b[0]); out.panjang = bir * L.k; return out;
  }

  /* ---------- Pemutar musik ---------- */
  let kini = null; // lagu yang sedang main
  const hash = t => { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  /** materi atau tempat yang berbeda memakai nada dasar dan alat melodi yang berbeda */
  const NAIK = [0, 2, -2, 3, -3, 5, -1, 4];
  function mainkan(id, bahan){
    const L = LAGU[id], h = bahan ? hash(bahan) : 0, P = { id: id, bahan: bahan, L: L, naik: bahan ? NAIK[h % 8] : 0, ragam: bahan ? (h >>> 4) % 3 : 0, i: 0, siap: false, laju: 1, alam: {} };
    hentikan(); kini = P; P.ev = susun(L, P.naik, P.ragam);
    P.g = ctx.createGain(); P.g.gain.value = 0; P.g.connect(busM);
    if (ctx.createStereoPanner) P.g.sisi = [-.3, .3].map(x => { const n = ctx.createStereoPanner(); n.pan.value = x; n.connect(P.g); return n; });
    if (!(typeof HEMAT !== 'undefined' && HEMAT > 1)) { P.r = ctx.createGain(); P.r.gain.value = L.gema; P.g.connect(P.r); P.r.connect(gema); }
    // contoh bunyi disiapkan sedikit demi sedikit supaya layar tidak tersendat
    const perlu = {}; P.ev.forEach(e => { perlu[e[2] === null ? e[1] : e[1] + Math.round(e[2] / 5) * 5] = e; });
    const antre = Object.keys(perlu).filter(k => !simpan[k]).map(k => perlu[k]);
    // suara alam menyusul setelah lagunya mulai, supaya lagunya tidak terlambat
    const alam = [].concat(...(L.alam || []).map(a => BAHAN_ALAM[a[0]] || (HEWAN[a[0]] ? [a[0]] : [])), L.latar ? [L.latar[0]] : []).filter(k => !simpan['alam ' + k]);
    const susul = () => { if (kini !== P) return; if (alam.length) { if (siapkanAlam(alam[0])) alam.shift(); return SUARA.depan > 5 ? susul() : setTimeout(susul, 30); } if (L.latar) P.latar = lamakan(L.latar[0], P.g, ctx.currentTime + .1, L.latar[1], 3); P.alamSiap = true; jadwal(); };
    const lanjut = () => {
      if (kini !== P) return;
      const e = antre.shift(); if (e) { if (e[2] === null) contohTabuh(e[1]); else contoh(e[1], e[2]); return SUARA.depan > 5 ? lanjut() : setTimeout(lanjut, 12); }
      P.t = ctx.currentTime + .1; P.b = 0; P.siap = true;
      P.g.gain.setValueAtTime(0, P.t); P.g.gain.linearRampToValueAtTime(L.vol, P.t + .5); jadwal(); susul();
    };
    lanjut();
  }
  function hentikan(){
    const P = kini; kini = null; if (!P || !ctx) return;
    const t = ctx.currentTime; P.g.gain.cancelScheduledValues(t); P.g.gain.setTargetAtTime(0, t, .25);
    setTimeout(() => { if (P.latar) P.latar.stop(); P.g.disconnect(); if (P.r) P.r.disconnect(); }, 2500);
  }
  /** menjadwalkan nada untuk waktu dekat; dipanggil berkala oleh detak_() */
  function jadwal(){
    const P = kini; if (!P || !P.siap) return;
    const kini_ = ctx.currentTime, batas = kini_ + SUARA.depan, sb = () => 60 / (P.L.bpm * P.laju);
    if (P.t < kini_ - .3) P.t = kini_ + .05; // halaman sempat macet: lanjutkan dari sini
    while (true) {
      const e = P.ev[P.i];
      if (!e) { const sisa = P.ev.panjang - P.b; P.t += sisa * sb(); P.b = 0; P.i = 0; P.ev = susun(P.L, P.naik, P.ragam); if (P.t > batas) break; continue; }
      const t = P.t + (e[0] - P.b) * sb(); if (t > batas) break;
      P.t = t; P.b = e[0]; P.i++;
      const w = Math.max(kini_, t + acak(0, .008)), v = e[4] * acak(.88, 1);
      if (e[2] === null) putar(contohTabuh(e[1]), P.g, w, v, acak(.98, 1.02), 0, e[5]); else nada(e[1], e[2], P.g, w, v, e[3] * sb(), e[5]);
    }
    if (P.alamSiap) (P.L.alam || []).forEach(([nama, a, b, v, awal]) => {
      if (P.alam[nama] === undefined) P.alam[nama] = kini_ + (awal ? awal * acak(.8, 1.2) : acak(1, b));
      while (P.alam[nama] < batas) { (ALAM[nama] || hewan(nama))(P.g, Math.max(kini_, P.alam[nama]), v); P.alam[nama] += acak(a, b); }
    });
  }

  /* ---------- Bahan efek ---------- */
  /** nada meluncur dari f ke g */
  function luncur(ke, t, f, g, d, v, jenis){
    const o = ctx.createOscillator(), a = ctx.createGain(); o.type = jenis || 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(g, t + d);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + Math.min(.012, d / 4)); a.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(a); a.connect(ke); o.start(t); o.stop(t + d + .02);
  }
  /** bising tersaring dari f ke g: angin, air, gesekan */
  function hembus(ke, t, f, g, d, v, q, serang){
    const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = desis; s.loop = true; k.type = 'bandpass'; k.Q.value = q || 1;
    k.frequency.setValueAtTime(f, t); k.frequency.exponentialRampToValueAtTime(g, t + d); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * 1.8, t + (serang || .01)); a.gain.exponentialRampToValueAtTime(.0008, t + d);
    s.connect(k); k.connect(a); a.connect(ke); s.start(t, Math.random()); s.stop(t + d + .02);
  }
  const letus = (ke, t, f, v) => luncur(ke, t, f, f * 2.2, .09, v); // gelembung
  /** suara latar yang terus diulang; pudar = lama munculnya */
  function lamakan(nama, ke, t, v, pudar){
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = contohAlam(nama); s.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + pudar);
    s.connect(g); g.connect(ke); s.start(t, Math.random() * LATAR_D); s.g = g; return s;
  }
  /** suara hewan, setiap kali sedikit berbeda tinggi, keras, dan arahnya */
  const hewan = (nama, a, b) => (ke, t, v) => putar(contohAlam(nama), ke, t, v * acak(.6, 1), acak(a || .93, b || 1.07), 0, acak(-1, 1));
  const BAHAN_ALAM = { kicau: ['kicauA', 'kicauB', 'kicauC'], hujan: ['gerimis'] };
  const ALAM = {
    kicau(ke, t, v){ const b = BAHAN_ALAM.kicau; hewan(b[Math.floor(Math.random() * 3)], .82, 1.12)(ke, t, v); if (Math.random() < .35) hewan(b[Math.floor(Math.random() * 3)], .8, 1.1)(ke, t + acak(1.4, 2.2), v * .5); }, // kadang dibalas dari jauh
    hujan(ke, t, v){ const d = acak(16, 24), s = lamakan('gerimis', ke, t, v, 5); s.g.gain.setValueAtTime(v, t + d); s.g.gain.linearRampToValueAtTime(0, t + d + 7); s.stop(t + d + 7.1); },
    percik(ke, t, v){ hembus(ke, t, 900, 2200, .28, v * .5, .7, .02); for (let i = 0; i < 5; i++) { const f = acak(700, 1500); luncur(ke, t + .06 + i * acak(.05, .09), f, f * 1.8, .06, v * acak(.4, .9)); } },
    aliran(ke, t, v){ hembus(ke, t, 260, acak(520, 760), 5, v, 2.2, 2.2); for (let i = 0; i < 4; i++) letus(ke, t + 1.2 + i * acak(.35, .6), acak(240, 420), v * .5); },
    burung(ke, t, v){ const f = acak(2300, 3600), n = Math.floor(acak(2, 6)); for (let i = 0; i < n; i++) luncur(ke, t + i * acak(.1, .16), f * acak(.9, 1.1), f * acak(1.05, 1.4), .08, v * acak(.5, 1)); },
    jangkrik(ke, t, v){ for (let i = 0; i < 9; i++) luncur(ke, t + i * .055 + (i > 4 ? .12 : 0), 4300, 4250, .035, v); },
    tetes(ke, t, v){ const f = acak(700, 1300); luncur(ke, t, f, f * 1.9, .07, v); luncur(ke, t + .1, f * 1.3, f * 2.2, .05, v * .4); },
    gelembung(ke, t, v){ const n = Math.floor(acak(2, 6)); for (let i = 0; i < n; i++) letus(ke, t + i * acak(.07, .15), acak(300, 800), v * acak(.5, 1)); },
    ombak(ke, t, v){ hembus(ke, t, 320, 620, 6.5, v * .6, .5, 2.6); },
    denting(ke, t, v){ luncur(ke, t, 2093, 2090, .7, v); luncur(ke, t + .12, 3136, 3130, .6, v * .6); }
  };

  /* ---------- Efek ---------- */
  /** alat dan nada dasar lagu yang sedang (atau akan) main, supaya bunyi benar dan salah serasi dengan musiknya */
  function warna(){ const id = kini ? kini.id : pilihLagu()[0] || 'hutan', L = LAGU[id]; let r = L.dasar + (kini ? kini.naik : 0); while (r < 66) r += 12; while (r > 77) r -= 12; return { alat: { suling: 'kalimba', kuningan: 'baja', siul: 'marimba' }[L.alat[0]] || L.alat[0], r: r, minor: L.skala === 'minor' }; }
  const barisan = (list, jeda, v, dur) => (e, t) => { const w = warna(); list.forEach((n, i) => nada(w.alat, w.r + (n === 4 && w.minor ? 3 : n), e, t + i * jeda, v || .5, dur || .5)); };
  /* bunyi tombol mengikuti tema tampilan */
  const KETUK = {
    hutan: (e, t, n) => putar(contohTabuh('balok'), e, t, .5, .72 * n), taman: (e, t, n) => nada('kalimba', 79 + (n > 1 ? 5 : 0), e, t, .24, .2), laut: (e, t, n) => letus(e, t, 420 * n, .24),
    sel: (e, t, n) => { letus(e, t, 560 * n, .17); nada('celesta', 77, e, t, .1, .15); }, lab: (e, t, n) => nada('marimba', 84 + (n > 1 ? 3 : 0), e, t, .24, .15), terarium: (e, t, n) => luncur(e, t, 760 * n, 1350 * n, .07, .22)
  };
  const ketuk = n => (e, t) => (KETUK[document.body.dataset.tema || 'taman'] || KETUK.taman)(e, t, n);
  const EFEK = {
    /* tampilan web */
    ketuk: ketuk(1), pindah(e, t){ ketuk(1)(e, t); ketuk(1.33)(e, t + .07); },
    berhasil(e, t){ nada('celesta', 76, e, t, .26, .4); nada('celesta', 83, e, t + .1, .3, .6); }, gagal(e, t){ nada('marimba', 60, e, t, .4, .3); nada('marimba', 56, e, t + .14, .4, .4); },
    /* jawaban dan akhir permainan */
    benar: barisan([0, 4, 7, 12], .07), salah(e, t){ const w = warna(); nada('marimba', w.r - 9, e, t, .5, .25); nada('marimba', w.r - 13, e, t + .15, .55, .4); luncur(e, t, 170, 95, .32, .16, 'triangle'); },
    kecil: barisan([7, 12], .06, .36, .3), menang(e, t){ barisan([0, 4, 7, 12, 7, 12, 16], .11, .5, .7)(e, t); for (let i = 0; i < 6; i++) luncur(e, t + .75 + i * .07, 1900 + i * 260, 2100 + i * 280, .25, .05); hembus(e, t + .7, 2500, 6000, .7, .07, .7, .1); },
    selesai: barisan([12, 7, 4, 0], .15, .42, .7), kalah(e, t){ const w = warna(); [0, -1, -3, -7].forEach((n, i) => nada('epiano', w.r - 5 + n, e, t + i * .2, .38, i === 3 ? 1 : .3)); },
    /* gerak umum */
    lompat(e, t){ luncur(e, t, 260, 640, .19, .25, 'triangle'); hembus(e, t, 500, 1600, .16, .09); }, geser(e, t){ hembus(e, t, 900, 2200, .13, .17, 1.4); },
    langkah(e, t, o){ putar(contohTabuh('gendangt'), e, t, .13, (o && o.kiri ? .86 : .98) * acak(.97, 1.03)); }, mendarat(e, t){ putar(contohTabuh('tendang'), e, t, .3, 1.3); },
    makan(e, t, o){ const n = Math.min(12, (o && o.n) || 0); luncur(e, t, 520 * Math.pow(1.06, n), 1000 * Math.pow(1.06, n), .08, .2, 'triangle'); }, luka(e, t){ luncur(e, t, 330, 80, .32, .3, 'sawtooth'); putar(contohTabuh('tendang'), e, t, .55, 1); },
    soal(e, t){ const w = warna(); nada('vibra', w.r + 7, e, t, .32, .4); nada('vibra', w.r + 12, e, t + .13, .32, .6); }, detik(e, t){ putar(contohTabuh('detak'), e, t, .5, 1); },
    kunci(e, t){ putar(contohTabuh('detak'), e, t, .2, acak(.55, .62)); }, hapus(e, t){ putar(contohTabuh('detak'), e, t, .2, .42); }, bantuan(e, t){ luncur(e, t, 1200, 2400, .25, .1); nada('celesta', 84, e, t + .08, .2, .5); },
    /* menembak dan bertarung */
    tembak(e, t){ luncur(e, t, 1250, 260, .15, .32, 'square'); hembus(e, t, 3200, 900, .09, .12); }, antibodi(e, t, o){ const f = o && o.f || 900; luncur(e, t, f, f * .45, .1, .11, 'triangle'); },
    pukul(e, t){ hembus(e, t, 900, 300, .08, .13); }, pecah(e, t){ luncur(e, t, 420, 90, .14, .17, 'triangle'); hembus(e, t, 1500, 400, .14, .15); }, ledak(e, t){ putar(contohTabuh('tendang'), e, t, .7, .7); hembus(e, t, 1400, 120, .5, .4, .6); },
    tolak(e, t){ luncur(e, t, 180, 150, .13, .18, 'square'); }, pasang(e, t){ luncur(e, t, 300, 700, .1, .22); putar(contohTabuh('gendangt'), e, t + .05, .2, 1.1); }, cabut(e, t){ luncur(e, t, 700, 280, .12, .2); },
    lolos(e, t){ luncur(e, t, 420, 300, .2, .24, 'square'); luncur(e, t + .22, 320, 200, .28, .24, 'square'); }, serangan(e, t){ [0, .13, .26].forEach((d, i) => putar(contohTabuh('senar'), e, t + d, .2 + i * .06, 1)); nada('kuningan', 62, e, t + .4, .3, .35); nada('kuningan', 69, e, t + .4, .3, .35); },
    dewasa: barisan([0, 7, 12], .08, .4, .4), energi(e, t){ luncur(e, t, 880, 1320, .12, .07); },
    /* air dan ikan */
    kunyah(e, t, o){ const n = Math.min(10, (o && o.n) || 0), k = Math.pow(1.07, n); hembus(e, t, 1300, 500, .06, .3, 1.5); luncur(e, t, 330 * k, 680 * k, .09, .26); if (n > 3) luncur(e, t + .07, 660 * k, 1100 * k, .09, .1); },
    lesat(e, t){ hembus(e, t, 400, 1900, .3, .32, 1); letus(e, t + .1, 500, .1); letus(e, t + .17, 640, .08); }, renang(e, t){ hembus(e, t, 260, 420, .26, .09, 1.6, .09); },
    tumbuh(e, t){ barisan([0, 4, 7, 12, 16], .06, .42, .5)(e, t); luncur(e, t, 200, 800, .4, .13); }, sengat(e, t){ for (let i = 0; i < 5; i++) luncur(e, t + i * .05, i % 2 ? 1400 : 900, 500, .05, .13, 'sawtooth'); },
    mutiara(e, t){ [0, .07, .14, .21].forEach((d, i) => nada('celesta', 79 + i * 3, e, t + d, .26, .5)); }, perisai(e, t){ luncur(e, t, 1800, 600, .3, .16, 'triangle'); hembus(e, t, 5000, 2500, .25, .16); },
    plastik(e, t){ for (let i = 0; i < 5; i++) hembus(e, t + i * .045, 3000, 4500, .04, .18, 2); luncur(e, t + .1, 220, 120, .25, .2, 'triangle'); },
    /* kartu, organ, dan kebun */
    kartu(e, t){ hembus(e, t, 1500, 3200, .09, .22, 1.2); putar(contohTabuh('balok'), e, t + .07, .14, .8); }, tutup(e, t){ hembus(e, t, 2600, 1200, .1, .14, 1.2); }, ambil(e, t){ luncur(e, t, 480, 720, .07, .18); },
    gugur(e, t){ hembus(e, t, 1800, 500, .4, .13, 1.2, .05); nada('marimba', 62, e, t, .34, .3); }, pop(e, t){ letus(e, t, 480, .3); },
    air(e, t){ for (let i = 0; i < 9; i++) luncur(e, t + i * .06, acak(700, 1400), acak(1500, 2300), .05, .2); hembus(e, t, 2200, 1500, .6, .09, .7, .05); }, cahaya(e, t){ [0, 4, 7, 11, 14].forEach((n, i) => nada('celesta', 76 + n, e, t + i * .07, .2, .6)); },
    pupuk(e, t){ [0, .12, .22].forEach(d => hembus(e, t + d, 700, 400, .12, .25, .9)); }, panen(e, t){ barisan([0, 4, 7, 12, 16, 19], .08, .45, .7)(e, t); }
  };
  const JEDA = { langkah: 90, antibodi: 70, pukul: 80, pecah: 50, energi: 150, renang: 260, makan: 40 };
  const lalu = {}; let akhirEfek = 0, bangunDi = 0;
  function efek(nama, o){
    const kini_ = performance.now(); if (o && o.sepi && kini_ - akhirEfek < 150) return; // sudah ada bunyi lain untuk kejadian yang sama
    if (nama !== 'langkah' && nama !== 'renang') akhirEfek = kini_;
    if (!pakai.efek || document.hidden || !EFEK[nama] || kini_ - (lalu[nama] || -999) < (JEDA[nama] || 30)) return;
    nyalakan(); if (!ctx) return;
    if (ctx.state !== 'running') { bangun(); if (ctx.state === 'closed') return; }
    lalu[nama] = kini_; bangunDi = kini_;
    EFEK[nama](busE, ctx.currentTime + ((o && o.tunda) || 0) + .005, o);
  }

  /* ---------- Pengaturan dan keadaan aplikasi ---------- */
  const KERAS_M = { pelan: .22, sedang: .42, keras: .75 }, KERAS_E = { pelan: .32, sedang: .65, keras: 1.1 };
  let pakai = aturSuara_(), redup = 1;
  function keras(){
    if (!ctx) return; const t = ctx.currentTime;
    busM.gain.setTargetAtTime(pakai.musik ? KERAS_M[pakai.kerasMusik] * redup : 0, t, .25); busE.gain.setTargetAtTime(KERAS_E[pakai.kerasEfek], t, .02);
  }
  const jalan = () => pakai.musik || pakai.efek;
  function bangun(){ if (ctx && ctx.state !== 'running' && ctx.state !== 'closed' && !document.hidden && jalan()) ctx.resume().catch(() => {}); }
  let bahanLama = ['', ''];
  /** [lagu, bahan]: bahan = materi, tempat, atau tingkat yang sedang dimainkan */
  function pilihLagu(){
    if (!S.user || $('#kuisIsi')) return [];
    const g = document.body.classList.contains('layar-game') && document.body.dataset.game;
    if (!g || !LAGU[g]) return [document.body.dataset.tema || 'taman'];
    const G = S.game;
    if (G) { // halaman hasil tidak punya S.game: lagunya diteruskan
      const b = G.jenis === 'lari' ? G.materi : G.jenis === 'tts' ? G.topik : G.jenis === 'rantai' ? $('#latarGame').dataset.isi : G.jenis === 'imun' ? G.L.T.nama : G.jenis === 'ikan' ? G.T.nama
        : G.jenis === 'organ' ? G.P.tingkat : G.jenis === 'pilah' ? '' : G.jenis === 'kebun' ? 'k' + G.k.jenis : G.jenis === 'labirin' ? 'l' + G.level : G.m ? G.m.id : '';
      bahanLama = [g, String(b)];
    }
    return [g, bahanLama[0] === g ? bahanLama[1] : ''];
  }
  /** makin mendesak keadaannya, makin cepat lagunya */
  function lajuLagu(){
    const G = S.game; if (!G) return 1;
    if (G.jenis === 'kilat') return G.akhir - Date.now() < 12000 ? 1.2 : 1;
    if (G.jenis === 'lari') return 1 + Math.min(.14, Math.max(0, G.v - G.laju.awal) / G.laju.maks * .3);
    if (G.jenis === 'imun') return G.gel >= G.L.serangan ? 1.08 : 1;
    return 1;
  }
  function detak_(){
    if (!ctx || document.hidden) return;
    if (ctx.state === 'running') {
      const [id, bahan] = pakai.musik ? pilihLagu() : [];
      if (!id) hentikan(); else if (!kini || kini.id !== id || kini.bahan !== bahan) mainkan(id, bahan);
      const G = S.game, r = G && G.jeda && G.jenis !== 'pilah' ? .5 : 1; if (r !== redup) { redup = r; keras(); }
      if (kini) { kini.laju = lajuLagu(); jadwal(); }
      else if (performance.now() - bangunDi > 8000) ctx.suspend().catch(() => {}); // tidak ada yang berbunyi: hemat baterai
    } else if (pakai.musik && pilihLagu()[0]) bangun();
  }
  /* Browser baru mengizinkan suara setelah layar disentuh */
  const sentuh = () => { if (!jalan()) return; nyalakan(); bangunDi = performance.now(); bangun(); }; // juga di halaman masuk, supaya musik langsung mulai setelah masuk
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(j => document.addEventListener(j, sentuh, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else bangun(); });
  setInterval(detak_, 200);
  /* Tombol yang tidak punya bunyi sendiri. Dijalankan setelah aksi tombolnya, jadi tidak menumpuk dengan bunyi aksi itu. */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button,a,summary,select,label,[onclick]');
    if (!b || b.closest('.lb-kendali,.lr-tombol,.mi-lesat') || !S.user || performance.now() - akhirEfek < 90 || $('#kuisIsi')) return;
    efek(b.dataset.tab ? 'pindah' : 'ketuk');
  });
  return { depan: .9, efek: efek, atur(){ pakai = aturSuara_(); if (jalan()) { nyalakan(); bangun(); } keras(); detak_(); }, lagu: LAGU, efekAda: EFEK, sentuh: sentuh };
})();
if (navigator.userActivation && navigator.userActivation.hasBeenActive) SUARA.sentuh();
