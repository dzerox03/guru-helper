/* Game Pertahanan Tubuh: level demi level, delapan sel imun, enam jenis kuman.
   Dimuat saat game dibuka, bersama imun-soal.js. Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_IMUN (index.html) dan di sw.js.
   Tersimpan di perangkat: imunLevel[level] = { b: bintang, p: poin terbaik }, imunSudah = sidik soal yang sudah dijawab benar,
   imunTamat = berapa kali semua soal habis. Skor yang dikirim = jumlah poin semua level. */
const IB = 5, IK = 6;
/* buka: level saat sel mulai bisa dipakai. pukul = serangan jarak dekat, tembak = serangan jarak jauh, jangkau dalam petak.
   kali = pengali serangan untuk kuman tertentu */
const SEL_IMUN = {
  neutrofil: { nama: 'Neutrofil', buka: 1, biaya: 40, hp: 120, cd: .6, pukul: 24, jangkau: 1.6, kali: { bakteri: 1.5, jamur: 1.5 }, ket: 'Fagosit yang datang paling cepat, menelan kuman di dekatnya' },
  limfositb: { nama: 'Limfosit B', buka: 1, biaya: 70, hp: 60, cd: 1.15, tembak: 15, jangkau: 9, kali: { terinfeksi: .5 }, ket: 'Menembakkan antibodi dari jauh' },
  trombosit: { nama: 'Trombosit', buka: 2, biaya: 40, hp: 340, ket: 'Keping darah yang menutup luka dan menahan kuman' },
  basofil: { nama: 'Basofil', buka: 3, biaya: 50, hp: 60, cd: 5, energi: 15, ket: 'Melepas histamin agar bantuan cepat datang: energi terus bertambah' },
  monosit: { nama: 'Monosit', buka: 4, biaya: 60, hp: 130, cd: .9, pukul: 18, jangkau: 1.4, dewasa: 12, ket: 'Setelah 12 detik berubah menjadi makrofag, fagosit besar yang kuat' },
  limfosit: { nama: 'Limfosit T', buka: 6, biaya: 80, hp: 80, cd: 1.1, tembak: 18, jangkau: 3.4, kali: { virus: 2.5, terinfeksi: 3 }, ket: 'Ahli menghancurkan virus dan sel yang terinfeksi' },
  eosinofil: { nama: 'Eosinofil', buka: 8, biaya: 80, hp: 90, cd: 1.1, tembak: 14, jangkau: 9, kali: { cacing: 4 }, ket: 'Ahli melawan cacing parasit' },
  nk: { nama: 'Sel NK', buka: 10, biaya: 100, hp: 200, cd: .8, ledak: 180, kali: { virus: 2, terinfeksi: 2 }, ket: 'Sel pembunuh alami: menyerang semua kuman di sekitarnya, lalu pergi' }
};
const MAKROFAG = { hp: 320, cd: .9, pukul: 58, jangkau: 1.8 };
const KUMAN = {
  bakteri: { nama: 'Bakteri', hp: 60, v: .3, gigit: 24, w: '#16a34a', buka: 1, ket: 'Kuman bersel satu.' },
  virus: { nama: 'Virus', hp: 40, v: .5, gigit: 20, w: '#9333ea', buka: 2, ket: 'Kecil dan cepat.' },
  jamur: { nama: 'Jamur', hp: 135, v: .22, gigit: 24, w: '#a16207', buka: 5, ket: 'Lambat tetapi tahan serangan.' },
  terinfeksi: { nama: 'Sel terinfeksi', hp: 110, v: .25, gigit: 20, w: '#be185d', buka: 6, ket: 'Berisi virus. Bila hancur bukan oleh Limfosit T atau Sel NK, virusnya keluar.' },
  cacing: { nama: 'Cacing', hp: 230, v: .19, gigit: 34, w: '#d97706', buka: 8, ket: 'Parasit besar. Eosinofil paling ampuh melawannya.' },
  raja: { nama: 'Superbakteri', hp: 620, v: .14, gigit: 70, w: '#dc2626', buka: 8, ket: 'Bakteri kebal antibiotik. Sangat kuat!' }
};
/* isi = peluang munculnya tiap kuman; warna petak: [gelap, terang, tepi] */
const TEMPAT_IMUN = [
  { nama: 'Kulit', ikon: '🖐️', ket: 'Kuman masuk lewat luka', isi: { bakteri: 5, virus: 2, jamur: 2, cacing: 1 }, warna: ['#fbbf9a', '#fcd0b1', '#9a3412'] },
  { nama: 'Saluran napas', ikon: '🫁', ket: 'Kuman terhirup bersama udara', isi: { virus: 5, bakteri: 3, terinfeksi: 3 }, warna: ['#a5d8f3', '#bfe5f8', '#075985'] },
  { nama: 'Usus', ikon: '🍽️', ket: 'Kuman masuk bersama makanan', isi: { cacing: 3, bakteri: 5, virus: 2, jamur: 1 }, warna: ['#fcd34d', '#fde28a', '#92400e'] },
  { nama: 'Pembuluh darah', ikon: '🩸', ket: 'Kuman ikut aliran darah', isi: { bakteri: 4, virus: 3, terinfeksi: 3, cacing: 1 }, warna: ['#fda4af', '#fbb6c0', '#991b1b'] },
  { nama: 'Kelenjar getah bening', ikon: '🛡️', ket: 'Markas sel imun diserang', isi: { bakteri: 3, virus: 3, jamur: 2, terinfeksi: 2, cacing: 2 }, warna: ['#a7e3bd', '#c0eccf', '#166534'] }
];
const PER_TEMPAT = 8, HADIAH_SOAL = 60;
const tempatImun_ = n => TEMPAT_IMUN[Math.floor((n - 1) / PER_TEMPAT) % TEMPAT_IMUN.length];
/** aturan satu level; setelah level 40 tempatnya berulang dan kumannya makin banyak sampai batas tertentu */
function levelImun_(n){
  const T = tempatImun_(n), p = (n - 1) % PER_TEMPAT, m = Math.min(n, 40), isi = [];
  Object.keys(T.isi).forEach(j => { if (KUMAN[j].buka <= n) for (let i = 0; i < T.isi[j]; i++) isi.push(j); });
  return { n: n, T: T, isi: isi, serangan: p < 4 ? 3 : 4, raja: p === PER_TEMPAT - 1,
    baru: Object.keys(KUMAN).filter(j => KUMAN[j].buka === n), selBaru: Object.keys(SEL_IMUN).filter(j => SEL_IMUN[j].buka === n),
    banyak: g => Math.round(2 + g * (1.5 + m * .05) + m * .06), jarak: g => Math.max(1, 3.1 - g * .3 - m * .02), hp: 1 + (m - 1) * .018 };
}

/* ---------- Kemajuan dan soal ---------- */
const dataImun_ = () => { const st = load(kunciGame_()) || {}; st.imunLevel = st.imunLevel || {}; st.imunSudah = st.imunSudah || []; return st; };
const totalImun_ = st => Math.min(99999, Object.values(st.imunLevel).reduce((a, x) => a + x.p, 0));
const levelBuka_ = st => { let n = 1; while (st.imunLevel[n]) n++; return n; };
const bankImun_ = topik => topik === 'guru' && soalGuru_().length >= 3 ? soalGuru_() : SOAL_IMUN[topik] || soalGuru_().concat(...Object.values(SOAL_IMUN));
/** soal diacak; yang belum pernah dijawab benar didahulukan (diambil dari belakang) */
function antreImun_(){
  const s = new Set(dataImun_().imunSudah), sudah = q => s.has(sidikSoal_(q[0])), bank = bankImun_(S.topikGame);
  return acak_(bank.filter(sudah)).concat(acak_(bank.filter(q => !sudah(q))));
}
function catatSoalImun_(tanya){
  const st = dataImun_(), id = sidikSoal_(tanya); if (st.imunSudah.includes(id)) return;
  st.imunSudah.push(id);
  const s = new Set(st.imunSudah);
  if (bankImun_('semua').every(q => s.has(sidikSoal_(q[0])))) { st.imunSudah = []; st.imunTamat = (st.imunTamat || 0) + 1; }
  store(kunciGame_(), st);
}

/* ---------- Pilih level ---------- */
function pilihImun(){
  S.game = null;
  const st = dataImun_(), kini = levelBuka_(st), bank = bankImun_('semua'), s = new Set(st.imunSudah), n = bank.filter(q => s.has(sidikSoal_(q[0]))).length;
  const tempat = Math.max(TEMPAT_IMUN.length, Math.ceil(kini / PER_TEMPAT)), bab = [];
  for (let d = 0; d < tempat; d++) {
    const awal = d * PER_TEMPAT + 1, T = tempatImun_(awal);
    bab.push(`<section class="im-bab" style="--im:${T.warna[2]}"><h3><span aria-hidden="true">${T.ikon}</span> ${T.nama}</h3><p class="small muted">${T.ket}</p>
      <div class="im-level">${Array.from({ length: PER_TEMPAT }, (_, i) => {
        const k = awal + i, x = st.imunLevel[k], buka = k <= kini;
        return `<button ${buka ? '' : 'disabled'} class="${k === kini ? 'kini' : x ? 'usai' : ''}" aria-label="Level ${k}${x ? ', ' + x.b + ' dari 3 bintang' : buka ? '' : ', terkunci'}" onclick="act.imunLevel(${k})"><b>${buka ? k : '🔒'}</b>${x ? `<small aria-hidden="true">${'★'.repeat(x.b)}<i>${'★'.repeat(3 - x.b)}</i></small>` : `<small>${buka ? 'Main' : k}</small>`}</button>`;
      }).join('')}</div></section>`);
  }
  main.innerHTML = `<div class="g-tebak">${kepalaGame_('Pertahanan Tubuh', `Skor ${totalImun_(st)}`, '#1d4ed8')}
    <button class="btn" style="width:100%;min-height:54px;border-radius:14px;margin-bottom:12px" onclick="act.imunLevel(${kini})">${kini > 1 ? 'Lanjut ke' : 'Mulai dari'} Level ${kini}</button>
    <div class="card">${bab.join('')}<p class="small muted" style="margin:14px 0 0">Setelah Level ${tempat * PER_TEMPAT}, level berikutnya terus bertambah.</p></div>
    <div class="card"><h2>Pasukan sel imun</h2><div class="im-buku">${Object.keys(SEL_IMUN).map(j => { const A = SEL_IMUN[j]; return `<div class="${A.buka <= kini ? '' : 'kunci'}"><canvas data-im="${j}" width="112" height="112" aria-hidden="true"></canvas><span><b>${A.nama}</b><small>${A.buka <= kini ? A.ket : 'Terbuka di Level ' + A.buka}</small></span></div>`; }).join('')}</div></div>
    <p class="small muted" style="text-align:center">${n} dari ${bank.length} soal sudah dijawab benar${st.imunTamat ? ' · tamat ' + st.imunTamat + '×' : ''}</p></div>`;
  ikonImun_();
}
/** menggambar semua kanvas kecil bertanda data-im (sel) atau data-km (kuman) */
function ikonImun_(){
  $$('canvas[data-im],canvas[data-km]').forEach(cv => {
    const c = cv.getContext('2d'), n = cv.width; c.clearRect(0, 0, n, n);
    if (cv.dataset.im) gambarSelImun_(c, cv.dataset.im, n / 2, n / 2, n * .4, 0); else gambarKuman_(c, cv.dataset.km, n * .45, n / 2, n * .28, 0, 0);
  });
}

/* ---------- Bermain ---------- */
function mulaiImun(n){
  const L = levelImun_(n), G = S.game = { jenis: 'imun', L: L, t: 0, energi: 130 + Math.min(n, 30) * 3, nyawa: 3, benar: 0, gel: 0, sel: {}, kuman: [], peluru: [], efek: [], antre: [], pilih: 'neutrofil', jeda: true, laju: 1, putar: 0, w: 0, soal: antreImun_(), gagal: [] };
  G.punya = Object.keys(SEL_IMUN).filter(j => SEL_IMUN[j].buka <= n);
  main.innerHTML = `<div class="g-tebak">${kepalaGame_(`Level ${n}`, '', '#1d4ed8', '<span class="g-skor" id="imEnergi"></span><button id="imJeda" aria-label="Jeda" onclick="act.imunJeda()">❚❚</button>', "act.mainGame('pertahanan')")}
    <div class="im-pasukan" id="imPas">${G.punya.map(j => `<button data-sel="${j}" onclick="act.imunPilih('${j}')"><canvas data-im="${j}" width="80" height="80" aria-hidden="true"></canvas><b>${SEL_IMUN[j].nama}</b><small>${SEL_IMUN[j].biaya}</small></button>`).join('')}</div>
    <div class="lr-wadah"><canvas id="imKanvas" aria-label="Jaringan tubuh, ${IB} baris ${IK} kolom"></canvas><div class="lr-tutup im" id="imTutup"></div></div>
    <p class="small muted im-ket" id="imKet" aria-live="polite"></p>
    <div class="im-alat"><button id="imCabut" onclick="act.imunPilih('cabut')">Cabut sel</button><button id="imLaju" onclick="act.imunLaju()">Kecepatan 1×</button></div></div>`;
  const cv = $('#imKanvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.style.height = 0; // arena mengisi sisa layar di antara kartu sel dan tombol
  const sisa = window.innerHeight - cv.closest('.g-tebak').getBoundingClientRect().bottom - window.scrollY - 14;
  G.W = cv.parentNode.clientWidth; G.u = Math.max(48, Math.min(G.W / IK, sisa / IB, 84)); G.H = G.u * IB; G.x0 = (G.W - G.u * IK) / 2;
  cv.width = G.W * dpr; cv.height = G.H * dpr; cv.style.height = G.H + 'px'; G.c = cv.getContext('2d'); G.c.setTransform(dpr, 0, 0, dpr, 0, 0);
  cv.onclick = e => { const k = cv.getBoundingClientRect(), s = G.W / k.width; act.imunTaruh(Math.floor((e.clientY - k.top) * s / G.u), Math.floor(((e.clientX - k.left) * s - G.x0) / G.u)); };
  cv.style.touchAction = 'manipulation';
  const baru = L.selBaru.map(j => `<div class="im-baru"><canvas data-im="${j}" width="112" height="112" aria-hidden="true"></canvas><span><b>${n > 1 ? 'Sel baru: ' : ''}${SEL_IMUN[j].nama}</b><small>${SEL_IMUN[j].ket}</small></span></div>`)
    .concat(L.baru.filter(() => n > 1).map(j => `<div class="im-baru"><canvas data-km="${j}" width="112" height="112" aria-hidden="true"></canvas><span><b>Musuh baru: ${KUMAN[j].nama}</b><small>${KUMAN[j].ket}</small></span></div>`)).join('');
  tutupImun_(`<b>Level ${n} · ${L.T.nama}</b><p>${n === 1 ? 'Pilih sel, lalu ketuk petak. Jangan biarkan 3 kuman lolos ke kiri!' : L.T.ket + '. Ada ' + L.serangan + ' serangan.' + (L.raja ? ' Awas, Superbakteri datang!' : '')}</p>${baru}<button class="btn im-mulai" onclick="act.imunSoal()">Mulai</button>`);
  ikonImun_(); pasukanImun_(); gambarImun_(G);
}
function tutupImun_(isi){ const t = $('#imTutup'); t.hidden = false; t.innerHTML = `<div>${isi}</div>`; t.scrollTop = 0; }
function pasukanImun_(){
  const G = S.game, cap = [G.pilih, Math.floor(G.energi), G.nyawa, G.gel, G.laju].join();
  if (G.cap === cap) return; G.cap = cap;
  $$('#imPas button').forEach(b => { const on = b.dataset.sel === G.pilih; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.classList.toggle('kurang', G.energi < SEL_IMUN[b.dataset.sel].biaya); });
  $('#imCabut').classList.toggle('on', G.pilih === 'cabut'); $('#imCabut').setAttribute('aria-pressed', G.pilih === 'cabut');
  $('#imLaju').textContent = `Kecepatan ${G.laju}×`;
  $('#imEnergi').textContent = '⚡' + Math.floor(G.energi);
  const h = Math.max(0, G.nyawa);
  $('#gKet').innerHTML = `<span role="img" aria-label="Sisa nyawa ${h}">${'♥'.repeat(h)}<span style="opacity:.35">${'♥'.repeat(3 - h)}</span></span> <span style="white-space:nowrap">serangan ${Math.max(1, G.gel)}/${G.L.serangan}</span>`;
  const ket = G.pilih === 'cabut' ? 'Ketuk sel yang ingin dicabut. Setengah energinya kembali.' : SEL_IMUN[G.pilih].nama + ': ' + SEL_IMUN[G.pilih].ket;
  if ($('#imKet').textContent !== ket) $('#imKet').textContent = ket;
}
function kumanImun_(G, j, b, x){ const hp = KUMAN[j].hp * G.L.hp; G.kuman.push({ j: j, b: b, x: x, hp: hp, maks: hp, f: Math.random() * 6 }); }
function gelombangImun_(G){
  const L = G.L, g = ++G.gel, akhir = g === L.serangan, n = L.banyak(g), jenis = [];
  for (let k = 0; k < n; k++) jenis.push(L.isi[Math.floor(Math.random() * L.isi.length)]);
  // kuman yang baru dikenal pasti muncul sejak serangan kedua
  if (g > 1) L.baru.filter(j => j !== 'raja').forEach((j, i) => { jenis[Math.min(n - 1, 1 + i)] = j; });
  if (L.raja && akhir) jenis.push('raja');
  let t = G.t + (g === 1 ? 7 : 2.5), lalu = -1;
  jenis.forEach(j => { let b = Math.floor(Math.random() * IB); if (b === lalu) b = Math.floor(Math.random() * IB); lalu = b; G.antre.push({ t: t, b: b, j: j }); t += L.jarak(g) * (.7 + Math.random() * .6); });
}
function lukaiKuman_(m, sel, dmg){
  const kali = (SEL_IMUN[sel].kali || {})[m.j] || 1;
  m.hp -= dmg * kali; m.oleh = sel;
}
/** satu langkah permainan; tidak menyentuh layar */
function langkahImun_(G, dt){
  G.t += dt; G.energi = Math.min(500, G.energi + 4.5 * dt);
  while (G.antre.length && G.antre[0].t <= G.t) { const a = G.antre.shift(); kumanImun_(G, a.j, a.b, IK + .3); }
  for (const k in G.sel) {
    const s = G.sel[k], A = s.dewasa ? MAKROFAG : SEL_IMUN[s.j], [b, kol] = k.split(',').map(Number);
    s.umur += dt; s.cd -= dt; s.kedip = Math.max(0, s.kedip - dt);
    if (SEL_IMUN[s.j].dewasa && !s.dewasa && s.umur >= SEL_IMUN[s.j].dewasa) { s.dewasa = true; s.hp = s.maks = MAKROFAG.hp; G.efek.push({ b: b, x: kol + .5, t: 1.4, teks: 'Makrofag!' }); }
    if (s.cd > 0) continue;
    if (A.energi) { G.energi = Math.min(500, G.energi + A.energi); s.cd = A.cd; s.kedip = .3; G.efek.push({ b: b, x: kol + .5, t: 1.1, teks: '+' + A.energi }); continue; }
    if (A.ledak) {
      if (!G.kuman.some(m => Math.abs(m.b - b) <= 1 && Math.abs(m.x - kol - .5) < 1.6)) continue; // menunggu kuman mendekat
      G.kuman.forEach(m => { if (Math.abs(m.b - b) <= 1 && Math.abs(m.x - kol - .5) < 2) lukaiKuman_(m, s.j, A.ledak); });
      G.efek.push({ b: b, x: kol + .5, t: .5, ledak: true }); delete G.sel[k]; continue;
    }
    if (!A.pukul && !A.tembak) continue;
    let depan = null; G.kuman.forEach(m => { if (m.b === b && m.hp > 0 && m.x > kol - .2 && m.x - kol < A.jangkau && m.x < IK && (!depan || m.x < depan.x)) depan = m; });
    if (!depan) continue;
    if (A.tembak) G.peluru.push({ b: b, x: kol + .8, j: s.j }); else { lukaiKuman_(depan, s.j, A.pukul); s.kedip = .25; }
    s.cd = A.cd;
  }
  G.peluru.forEach(p => { p.x += 5.5 * dt; const m = G.kuman.find(m => m.b === p.b && Math.abs(m.x - p.x) < .3 && m.hp > 0); if (m) { lukaiKuman_(m, p.j, SEL_IMUN[p.j].tembak); p.x = 99; } });
  G.peluru = G.peluru.filter(p => p.x < IK + .5);
  const keluar = [];
  G.kuman.forEach(m => {
    if (m.hp <= 0) { if (m.j === 'terinfeksi' && m.oleh !== 'limfosit' && m.oleh !== 'nk') keluar.push(m); return; }
    const kol = Math.floor(m.x - .15), k = m.b + ',' + kol, s = G.sel[k];
    if (s) { s.hp -= KUMAN[m.j].gigit * dt; if (s.hp <= 0) delete G.sel[k]; } else m.x -= KUMAN[m.j].v * dt;
    if (m.x < -.1) { m.hp = 0; G.nyawa--; }
  });
  G.kuman = G.kuman.filter(m => m.hp > 0);
  keluar.forEach(m => { kumanImun_(G, 'virus', m.b, m.x); G.efek.push({ b: m.b, x: m.x, t: 1, teks: 'Virus keluar!' }); });
  G.efek.forEach(e => e.t -= dt); G.efek = G.efek.filter(e => e.t > 0);
}
function jalankanImun_(G){ G.jeda = false; G.w = 0; const id = ++G.putar; $('#imTutup').hidden = true; requestAnimationFrame(w => putarImun_(G, w, id)); }
function putarImun_(G, w, id){
  if (S.game !== G || G.jeda || id !== G.putar || !$('#imKanvas')) return;
  const dt = Math.min(.05, (w - (G.w || w)) / 1000); G.w = w;
  if ($('#dlg').hidden) for (let i = 0; i < G.laju; i++) langkahImun_(G, dt);
  gambarImun_(G); pasukanImun_();
  if (G.nyawa <= 0) return selesaiImun_(false);
  if (!G.antre.length && !G.kuman.length) { if (G.gel >= G.L.serangan) return selesaiImun_(true); G.jeda = true; return act.imunSoal(); }
  requestAnimationFrame(x => putarImun_(G, x, id));
}
function selesaiImun_(menang){
  const G = S.game, n = G.L.n, st = dataImun_(), lama = st.imunLevel[n], semula = totalImun_(st); S.game = null;
  if (menang) {
    const poin = 20 + G.nyawa * 20 + G.benar * 10;
    st.imunLevel[n] = { b: Math.max(G.nyawa, lama ? lama.b : 0), p: Math.max(poin, lama ? lama.p : 0) };
    store(kunciGame_(), st);
  }
  const total = totalImun_(st), naik = total - semula; catatGame_('pertahanan', total);
  const baru = menang ? levelImun_(n + 1).selBaru.map(j => SEL_IMUN[j].nama) : [];
  document.body.classList.remove('main-game'); window.scrollTo(0, 0);
  main.innerHTML = `<div class="selesai"><div class="card"><h2 style="font-size:24px">${menang ? `Level ${n} selesai!` : 'Kuman berhasil menyerang'}</h2>
      ${menang ? `<div style="font-size:40px">${gambarBintang_(G.nyawa)}</div><div>${G.nyawa === 3 ? 'Tidak ada kuman yang lolos' : 3 - G.nyawa + ' kuman lolos'} · ${G.benar} dari ${G.L.serangan} soal benar</div>` : `<div>Bertahan sampai serangan ke-${G.gel} dari ${G.L.serangan}. Coba susunan sel yang lain!</div>`}
      <div class="small muted" style="margin-top:6px">${naik ? `<b style="color:var(--ok)">+${naik} poin</b> · ` : ''}Skor totalmu ${total}</div>
      ${baru.length ? `<p style="margin:10px 0 0"><b>${baru.join(' dan ')}</b> terbuka di level berikutnya!</p>` : ''}</div>
    ${daftarIstilah_('Pelajari lagi', G.gagal)}
    ${menang ? `<button class="btn" style="width:100%;min-height:52px;border-radius:14px" onclick="act.imunLevel(${n + 1})">Lanjut ke Level ${n + 1}</button>` : ''}
    <button class="btn ${menang ? 'sec' : ''}" style="width:100%;min-height:48px;border-radius:14px;margin-top:10px" onclick="act.imunLevel(${n})">${menang ? 'Ulangi' : 'Coba lagi'} Level ${n}</button>
    <button class="btn sec" style="width:100%;min-height:48px;border-radius:14px;margin-top:10px" onclick="act.mainGame('pertahanan')">Pilih level</button></div>`;
}

/* ---------- Gambar ---------- */
const mataImun_ = (c, x, y, r) => { [['#fff', .24, .35], ['#111827', .12, .33]].forEach(([w, z, d]) => { c.fillStyle = w; c.beginPath(); c.arc(x - r * d, y, r * z, 0, 7); c.arc(x + r * d, y, r * z, 0, 7); c.fill(); }); };
/** sel imun mengikuti ciri aslinya: bentuk inti dan warna butir (granula) */
function gambarSelImun_(c, j, x, y, r, t){
  const bulat = (w, tepi, z) => { c.fillStyle = w; c.strokeStyle = tepi; c.lineWidth = Math.max(1.5, r * .08); c.beginPath(); c.arc(x, y, r * (z || .92), 0, 7); c.fill(); c.stroke(); };
  const inti = (w, list) => { c.fillStyle = w; list.forEach(p => { c.beginPath(); c.arc(x + p[0] * r, y + p[1] * r, p[2] * r, 0, 7); c.fill(); }); };
  const butir = (w, z) => { c.fillStyle = w; for (let i = 0; i < 15; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / 15) * r * .8; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * z, 0, 7); c.fill(); } };
  const kerut = (w, tepi, n, dalam) => { c.fillStyle = w; c.strokeStyle = tepi; c.lineWidth = Math.max(1.5, r * .08); c.beginPath(); for (let a = 0; a <= 40; a++) { const q = a / 40 * Math.PI * 2, z = r * (.94 + dalam * Math.sin(q * n + t * 3)); c.lineTo(x + Math.cos(q) * z, y + Math.sin(q) * z); } c.closePath(); c.fill(); c.stroke(); };
  if (j === 'neutrofil') { kerut('#fdf2f8', '#be8bb0', 6, .05); butir('#f5c6de', .06); inti('#7c3aed', [[-.42, .36, .25], [0, .52, .25], [.42, .36, .25]]); }
  else if (j === 'limfositb') { for (let i = 0; i < 8; i++) { const a = i * .785 + .39, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; c.strokeStyle = '#1d4ed8'; c.lineWidth = Math.max(1.5, r * .09); c.beginPath(); c.moveTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); c.lineTo(X, Y); c.lineTo(X + Math.cos(a + .7) * r * .18, Y + Math.sin(a + .7) * r * .18); c.moveTo(X, Y); c.lineTo(X + Math.cos(a - .7) * r * .18, Y + Math.sin(a - .7) * r * .18); c.stroke(); } bulat('#dbeafe', '#1d4ed8', .82); inti('#3b82f6', [[0, .06, .62]]); }
  else if (j === 'limfosit') { for (let i = 0; i < 8; i++) { const a = i * .785; c.fillStyle = '#0f766e'; c.beginPath(); c.arc(x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, r * .13, 0, 7); c.fill(); } bulat('#ccfbf1', '#0f766e', .82); inti('#14b8a6', [[0, .06, .62]]); }
  else if (j === 'trombosit') { c.strokeStyle = '#7f1d1d'; c.lineWidth = Math.max(1.5, r * .07); [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5], [0, 0]].forEach(p => { c.fillStyle = p[0] ? '#f59e0b' : '#fbbf24'; c.beginPath(); c.ellipse(x + p[0] * r, y + p[1] * r, r * .56, r * .42, p[0] * p[1], 0, 7); c.fill(); c.stroke(); }); }
  else if (j === 'basofil') { bulat('#e0e7ff', '#3730a3'); inti('#a5b4fc', [[-.28, .3, .34], [.3, .3, .34]]); butir('#3730a3', .11); }
  else if (j === 'eosinofil') { bulat('#ffedd5', '#c2410c'); inti('#8b5cf6', [[-.36, .36, .32], [.36, .36, .32]]); butir('#ea580c', .1); }
  else if (j === 'monosit') { bulat('#e2e8f0', '#64748b', 1); inti('#8b5cf6', [[-.42, .2, .3], [0, .48, .32], [.42, .2, .3]]); }
  else if (j === 'makrofag') { kerut('#fef3c7', '#b45309', 7, .13); inti('#8b5cf6', [[-.3, .36, .26], [.02, .48, .28]]); inti('#4ade80', [[.5, .3, .13], [.38, -.5, .1]]); }
  else { bulat('#fee2e2', '#b91c1c'); inti('#ef4444', [[0, .14, .5]]); butir('#7f1d1d', .06); }
  mataImun_(c, x, y - r * .16, r * .85);
}
function gambarKuman_(c, j, x, y, r, t, f){
  c.fillStyle = c.strokeStyle = KUMAN[j].w; c.lineWidth = Math.max(2, r * .18);
  const bakteri = z => { for (const d of j === 'raja' ? [-.5, 0, .5] : [0]) { c.beginPath(); c.moveTo(x + z * 1.2, y + d * z); c.quadraticCurveTo(x + z * 1.6, y + d * z + Math.sin(t * 8 + f) * z * .8, x + z * 2, y + d * z); c.stroke(); } c.beginPath(); c.ellipse(x, y, z * 1.25, z * .85, 0, 0, 7); c.fill(); };
  if (j === 'virus') { for (let k = 0; k < 9; k++) { const a = k * .7 + t; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35); c.stroke(); c.beginPath(); c.arc(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35, r * .15, 0, 7); c.fill(); } c.beginPath(); c.arc(x, y, r * .95, 0, 7); c.fill(); }
  else if (j === 'bakteri') bakteri(r);
  else if (j === 'raja') { bakteri(r * 1.3); c.fillStyle = '#facc15'; c.beginPath(); [[-.7, -.95], [-.8, -1.7], [-.35, -1.25], [0, -1.8], [.35, -1.25], [.8, -1.7], [.7, -.95]].forEach(p => c.lineTo(x + p[0] * r, y + p[1] * r)); c.fill(); }
  else if (j === 'jamur') { c.fillStyle = '#fef3c7'; c.fillRect(x - r * .42, y, r * .84, r * 1.05); c.fillStyle = KUMAN.jamur.w; c.beginPath(); c.arc(x, y + r * .15, r * 1.15, Math.PI, 0); c.fill(); c.fillStyle = '#fde68a'; [[-.6, -.2], [.55, -.25], [0, -.72]].forEach(p => { c.beginPath(); c.arc(x + p[0] * r, y + p[1] * r, r * .16, 0, 7); c.fill(); }); mataImun_(c, x, y + r * .4, r * .8); return; }
  else if (j === 'terinfeksi') { c.fillStyle = '#fbcfe8'; c.beginPath(); c.arc(x, y, r * 1.2, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9333ea'; [[-.6, .45], [.05, .72], [.62, .4], [0, -.8]].forEach((p, i) => { c.beginPath(); c.arc(x + p[0] * r + Math.sin(t * 4 + i) * r * .06, y + p[1] * r, r * .2, 0, 7); c.fill(); }); }
  else { for (let k = 3; k >= 0; k--) { c.beginPath(); c.arc(x + k * r * .7, y + Math.sin(t * 5 + k) * r * .3, r * .85, 0, 7); c.fill(); } }
  mataImun_(c, x, y - r * .1, r);
}
function gambarImun_(G){
  const c = G.c, u = G.u, T = G.L.T; c.fillStyle = T.warna[1]; c.fillRect(0, 0, G.W, G.H);
  for (let b = 0; b < IB; b++) for (let k = 0; k < IK; k++) { c.fillStyle = (b + k) % 2 ? T.warna[0] : T.warna[1]; c.fillRect(G.x0 + k * u, b * u, u, u); }
  c.fillStyle = T.warna[2]; c.fillRect(G.x0 + IK * u - 4, 0, 4, G.H);
  const darah = (x, y, p) => { if (p >= 1) return; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x - u * .3, y, u * .6, 4); c.fillStyle = p > .4 ? '#15803d' : '#dc2626'; c.fillRect(x - u * .3, y, u * .6 * Math.max(0, p), 4); };
  for (const k in G.sel) {
    const s = G.sel[k], [b, kol] = k.split(',').map(Number), x = G.x0 + (kol + .5) * u, y = (b + .53) * u;
    gambarSelImun_(c, s.dewasa ? 'makrofag' : s.j, x, y, u * (s.dewasa ? .44 : .38) * (s.kedip ? 1.15 : 1), G.t); darah(x, b * u + 3, s.hp / s.maks);
  }
  G.kuman.forEach(m => { const x = G.x0 + m.x * u; gambarKuman_(c, m.j, x, (m.b + .53) * u, u * .26, G.t, m.f); darah(x, m.b * u + 3, m.hp / m.maks); });
  G.peluru.forEach(p => {
    const x = G.x0 + p.x * u, y = (p.b + .45) * u;
    if (p.j === 'limfositb') { c.lineWidth = 2.5; c.strokeStyle = '#1d4ed8'; c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x, y); c.lineTo(x + 6, y - 6); c.moveTo(x, y); c.lineTo(x + 6, y + 6); c.stroke(); }
    else { c.fillStyle = p.j === 'limfosit' ? '#0f766e' : '#ea580c'; c.beginPath(); c.arc(x, y, u * .09, 0, 7); c.fill(); }
  });
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 13px system-ui,sans-serif'; c.lineWidth = 3;
  G.efek.forEach(e => {
    const x = G.x0 + e.x * u, y = (e.b + .5) * u;
    if (e.ledak) { c.globalAlpha = e.t * 1.4; c.fillStyle = '#fca5a5'; c.beginPath(); c.arc(x, y, u * (2 - e.t * 2.4), 0, 7); c.fill(); c.globalAlpha = 1; return; }
    const lx = Math.min(G.W - 44, Math.max(44, x)), ly = Math.max(10, y - u * .3 - (1.2 - e.t) * 14); c.strokeStyle = '#fff'; c.fillStyle = '#1e3a8a'; c.strokeText(e.teks, lx, ly); c.fillText(e.teks, lx, ly);
  });
}

/* ---------- Kendali ---------- */
Object.assign(act, {
  imunLevel(n){ if (n > levelBuka_(dataImun_())) return; setCrumb('Game'); document.body.classList.add('main-game'); window.scrollTo(0, 0); mulaiImun(n); },
  imunPilih(j){ const G = S.game; if (!G || G.jenis !== 'imun') return; G.pilih = j; pasukanImun_(); },
  imunLaju(){ const G = S.game; if (!G || G.jenis !== 'imun') return; G.laju = G.laju === 1 ? 2 : 1; pasukanImun_(); },
  imunJeda(){ const G = S.game; if (!G || G.jenis !== 'imun' || G.jeda) return; G.jeda = true; tutupImun_('<b>Jeda</b><p>Permainan dihentikan sementara.</p><button class="btn" onclick="act.imunLanjut()">Lanjutkan</button>'); },
  imunLanjut(){ const G = S.game; if (G && G.jenis === 'imun' && G.jeda) jalankanImun_(G); },
  imunSoal(){
    const G = S.game; if (!G.soal.length) G.soal = antreImun_();
    const q = G.soal.pop(), p = acak_(q.slice(1)); G.q = { t: q[0], p: p, b: p.indexOf(q[1]) };
    tutupImun_(`<small>Serangan ${G.gel + 1} dari ${G.L.serangan} · benar = +${HADIAH_SOAL} energi</small><b class="im-tanya">${esc(q[0])}</b>${p.map((x, i) => `<button class="btn im-jawab" onclick="act.imunJawab(${i})">${esc(x)}</button>`).join('')}`);
  },
  imunJawab(i){
    const G = S.game, q = G && G.q; if (!q) return; G.q = null;
    const ok = i === q.b; if (ok) { G.energi += HADIAH_SOAL; G.benar++; catatSoalImun_(q.t); } else G.gagal.push([q.p[q.b], q.t]);
    gelombangImun_(G); pasukanImun_();
    tutupImun_(`<b>${ok ? `Benar! +${HADIAH_SOAL} energi` : 'Belum tepat'}</b>${ok ? '' : `<p>Jawabannya: ${esc(q.p[q.b])}</p>`}`);
    setTimeout(() => { if (S.game === G) jalankanImun_(G); }, ok ? 800 : 1700);
  },
  imunTaruh(b, k){
    const G = S.game; if (!G || G.jenis !== 'imun' || G.jeda || b < 0 || b >= IB || k < 0 || k >= IK) return;
    const key = b + ',' + k, ada = G.sel[key];
    if (G.pilih === 'cabut') { if (ada) { G.energi = Math.min(500, G.energi + SEL_IMUN[ada.j].biaya / 2); delete G.sel[key]; pasukanImun_(); } return; }
    if (ada) return;
    const A = SEL_IMUN[G.pilih];
    if (G.energi < A.biaya) { toast('Energi belum cukup untuk ' + A.nama, true); return; }
    G.energi -= A.biaya; G.sel[key] = { j: G.pilih, hp: A.hp, maks: A.hp, cd: A.energi ? A.cd : .4, umur: 0, kedip: 0 }; pasukanImun_();
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) act.imunJeda(); });
