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
  const st = dataImun_(), kini = levelBuka_(st);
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
    ${st.imunTamat ? `<p class="small muted" style="text-align:center">Semua soal sudah dijawab benar ${st.imunTamat}×</p>` : ''}</div>`;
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
  main.innerHTML = `<div class="g-tebak g-imun bermain">${kepalaGame_(`Level ${n}`, '', '#1d4ed8', '<span class="g-skor" id="imEnergi"></span><button id="imJeda" aria-label="Jeda" onclick="act.imunJeda()">❚❚</button>', "act.mainGame('pertahanan')")}
    <div class="im-pasukan" id="imPas">${G.punya.map(j => `<button data-sel="${j}" onclick="act.imunPilih('${j}')"><canvas data-im="${j}" width="80" height="80" aria-hidden="true"></canvas><b>${SEL_IMUN[j].nama}</b><small>${SEL_IMUN[j].biaya}</small></button>`).join('')}</div>
    <div class="g-ruang" id="imRuang"><div class="lr-wadah"><canvas id="imKanvas" aria-label="Jaringan tubuh, ${IB} baris ${IK} kolom"></canvas></div><div class="lr-tutup im" id="imTutup"></div></div>
    <p class="small muted im-ket" id="imKet" aria-live="polite"></p>
    <div class="im-alat"><button id="imCabut" onclick="act.imunPilih('cabut')">Cabut sel</button><button id="imLaju" onclick="act.imunLaju()">Kecepatan 1×</button></div></div>`;
  const cv = $('#imKanvas');
  G.ukur = () => { // arena mengisi sisa layar di antara kartu sel dan tombol
    const el = $('#imRuang'); if (!el || !cv.isConnected) return;
    G.u = Math.max(32, Math.min(el.clientWidth / IK, el.clientHeight / IB)); G.W = G.u * IK; G.H = G.u * IB; G.x0 = 0;
    G.c = siapKanvas_(cv, G.W, G.H); G.fx = []; G.latar = latarImun_(G); gambarImun_(G);
  };
  cv.onclick = e => { const k = cv.getBoundingClientRect(), s = G.W / k.width; act.imunTaruh(Math.floor((e.clientY - k.top) * s / G.u), Math.floor(((e.clientX - k.left) * s - G.x0) / G.u)); };
  cv.style.touchAction = 'manipulation';
  const baru = L.selBaru.map(j => `<div class="im-baru"><canvas data-im="${j}" width="112" height="112" aria-hidden="true"></canvas><span><b>${n > 1 ? 'Sel baru: ' : ''}${SEL_IMUN[j].nama}</b><small>${SEL_IMUN[j].ket}</small></span></div>`)
    .concat(L.baru.filter(() => n > 1).map(j => `<div class="im-baru"><canvas data-km="${j}" width="112" height="112" aria-hidden="true"></canvas><span><b>Musuh baru: ${KUMAN[j].nama}</b><small>${KUMAN[j].ket}</small></span></div>`)).join('');
  tutupImun_(`<b>Level ${n} · ${L.T.nama}</b><p>${n === 1 ? 'Pilih sel, lalu ketuk petak. Jangan biarkan 3 kuman lolos ke kiri!' : L.T.ket + '. Ada ' + L.serangan + ' serangan.' + (L.raja ? ' Awas, Superbakteri datang!' : '')}</p>${baru}<button class="btn im-mulai" onclick="act.imunSoal()">Mulai</button>`);
  ikonImun_(); pasukanImun_(); G.ukur();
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
  bunyi('serangan', { tunda: .8 });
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
    if (SEL_IMUN[s.j].dewasa && !s.dewasa && s.umur >= SEL_IMUN[s.j].dewasa) { s.dewasa = true; s.hp = s.maks = MAKROFAG.hp; bunyi('dewasa'); G.efek.push({ b: b, x: kol + .5, t: 1.4, teks: 'Makrofag!' }); }
    if (s.cd > 0) continue;
    if (A.energi) { G.energi = Math.min(500, G.energi + A.energi); s.cd = A.cd; s.kedip = .3; bunyi('energi'); G.efek.push({ b: b, x: kol + .5, t: 1.1, teks: '+' + A.energi }); continue; }
    if (A.ledak) {
      if (!G.kuman.some(m => Math.abs(m.b - b) <= 1 && Math.abs(m.x - kol - .5) < 1.6)) continue; // menunggu kuman mendekat
      G.kuman.forEach(m => { if (Math.abs(m.b - b) <= 1 && Math.abs(m.x - kol - .5) < 2) lukaiKuman_(m, s.j, A.ledak); });
      G.efek.push({ b: b, x: kol + .5, t: .5, ledak: true }); bunyi('ledak'); delete G.sel[k]; continue;
    }
    if (!A.pukul && !A.tembak) continue;
    let depan = null; G.kuman.forEach(m => { if (m.b === b && m.hp > 0 && m.x > kol - .2 && m.x - kol < A.jangkau && m.x < IK && (!depan || m.x < depan.x)) depan = m; });
    if (!depan) continue;
    if (A.tembak) { G.peluru.push({ b: b, x: kol + .8, j: s.j }); bunyi('antibodi', { f: { limfositb: 980, limfosit: 740 }[s.j] || 560 }); } else { bunyi('pukul'); lukaiKuman_(depan, s.j, A.pukul); depan.kena = G.t + .12; s.kedip = .25; }
    s.cd = A.cd;
  }
  G.peluru.forEach(p => { p.x += 5.5 * dt; const m = G.kuman.find(m => m.b === p.b && Math.abs(m.x - p.x) < .3 && m.hp > 0); if (m) { lukaiKuman_(m, p.j, SEL_IMUN[p.j].tembak); m.kena = G.t + .1; p.x = 99; } });
  G.peluru = G.peluru.filter(p => p.x < IK + .5);
  const keluar = [];
  G.kuman.forEach(m => {
    if (m.hp <= 0) { bunyi('pecah'); G.efek.push({ b: m.b, x: m.x, t: .3, pecah: KUMAN[m.j].w }); if (m.j === 'terinfeksi' && m.oleh !== 'limfosit' && m.oleh !== 'nk') keluar.push(m); return; }
    const kol = Math.floor(m.x - .15), k = m.b + ',' + kol, s = G.sel[k];
    if (s) { s.hp -= KUMAN[m.j].gigit * dt; if (s.hp <= 0) { delete G.sel[k]; bunyi('gugur'); } } else m.x -= KUMAN[m.j].v * dt;
    if (m.x < -.1) { m.hp = 0; G.nyawa--; bunyi('lolos'); G.guncang = G.t + .4; }
  });
  G.kuman = G.kuman.filter(m => m.hp > 0);
  keluar.forEach(m => { kumanImun_(G, 'virus', m.b, m.x); G.efek.push({ b: m.b, x: m.x, t: 1, teks: 'Virus keluar!' }); });
  G.efek.forEach(e => e.t -= dt); G.efek = G.efek.filter(e => e.t > 0);
}
function jalankanImun_(G){ G.jeda = false; G.w = 0; const id = ++G.putar; $('#imTutup').hidden = true; requestAnimationFrame(w => putarImun_(G, w, id)); }
function putarImun_(G, w, id){
  if (S.game !== G || G.jeda || id !== G.putar || !$('#imKanvas')) return;
  const dt = Math.min(.05, (w - (G.w || w)) / 1000); G.w = w; awasLaju_(G, dt);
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
  const total = totalImun_(st), naik = total - semula; catatGame_('pertahanan', total); bunyi(menang ? 'menang' : 'kalah');
  const baru = menang ? levelImun_(n + 1).selBaru.map(j => SEL_IMUN[j].nama) : [];
  window.scrollTo(0, 0); if (menang) rayakan_();
  main.innerHTML = `<div class="selesai"><div class="card">${bintangBesar_(menang ? G.nyawa : 0)}<h2 style="font-size:24px">${menang ? `Level ${n} selesai!` : 'Kuman berhasil menyerang'}</h2>
      ${menang ? `<div>${G.nyawa === 3 ? 'Tidak ada kuman yang lolos' : 3 - G.nyawa + ' kuman lolos'} · ${G.benar} soal benar</div>` : `<div>Bertahan sampai serangan ke-${G.gel} dari ${G.L.serangan}. Coba susunan sel yang lain!</div>`}
      <div class="small muted" style="margin-top:6px">${naik ? `<b style="color:var(--ok)">+${naik} poin</b> · ` : ''}Skor totalmu ${total}</div>
      ${baru.length ? `<p style="margin:10px 0 0"><b>${baru.join(' dan ')}</b> terbuka di level berikutnya!</p>` : ''}</div>
    ${daftarIstilah_('Pelajari lagi', G.gagal)}
    ${menang ? `<button class="btn" style="width:100%;min-height:52px;border-radius:14px" onclick="act.imunLevel(${n + 1})">Lanjut ke Level ${n + 1}</button>` : ''}
    <button class="btn ${menang ? 'sec' : ''}" style="width:100%;min-height:48px;border-radius:14px;margin-top:10px" onclick="act.imunLevel(${n})">${menang ? 'Ulangi' : 'Coba lagi'} Level ${n}</button>
    <button class="btn sec" style="width:100%;min-height:48px;border-radius:14px;margin-top:10px" onclick="act.mainGame('pertahanan')">Pilih level</button></div>`;
}

/* ---------- Gambar (alat gambarnya ada di grafis.js) ---------- */
/** badan sel imun mengikuti ciri aslinya: bentuk inti dan warna butir (granula) */
function badanSelImun_(c, j, x, y, r){
  const inti = (w, list) => list.forEach(p => bola_(c, x + p[0] * r, y + p[1] * r, p[2] * r, w, { tepi: .05 }));
  const butir = (w, z) => { c.fillStyle = w; for (let i = 0; i < 17; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / 17) * r * .8; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * z, 0, 7); c.fill(); } };
  const kerut = (w, tepi, n, dalam) => bentuk_(c, q => { for (let a = 0; a <= 60; a++) { const h = a / 60 * Math.PI * 2, z = r * (.94 + dalam * Math.sin(h * n)); q.lineTo(x + Math.cos(h) * z, y + Math.sin(h) * z); } q.closePath(); }, x, y, r, w, { warnaTepi: tepi });
  c.lineCap = 'round';
  if (j === 'neutrofil') { kerut('#f6cfe4', '#a8628f', 7, .05); butir('#e58fbd', .05); inti('#8b45f0', [[-.42, .38, .25], [0, .54, .25], [.42, .38, .25]]); }
  else if (j === 'limfositb') { for (let i = 0; i < 9; i++) { const a = i * .698 + .35, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; [['#1e3a8a', .15], ['#60a5fa', .07]].forEach(([w, l]) => { c.strokeStyle = w; c.lineWidth = r * l; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7); c.lineTo(X, Y); c.lineTo(X + Math.cos(a + .7) * r * .2, Y + Math.sin(a + .7) * r * .2); c.moveTo(X, Y); c.lineTo(X + Math.cos(a - .7) * r * .2, Y + Math.sin(a - .7) * r * .2); c.stroke(); }); } bola_(c, x, y, r * .82, '#93c5fd', { warnaTepi: '#1d4ed8' }); inti('#2f6fe6', [[0, .2, .52]]); }
  else if (j === 'limfosit') { for (let i = 0; i < 9; i++) { const a = i * .698; bola_(c, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, r * .15, '#0d9488'); } bola_(c, x, y, r * .82, '#8ff0df', { warnaTepi: '#0f766e' }); inti('#0fa392', [[0, .2, .52]]); }
  else if (j === 'trombosit') [[-.5, -.46], [.5, -.46], [-.5, .5], [.5, .5], [0, .04]].forEach(p => bentuk_(c, q => q.ellipse(x + p[0] * r, y + p[1] * r, r * .58, r * .43, p[0] * p[1], 0, 7), x + p[0] * r, y + p[1] * r, r * .55, p[0] ? '#f59e0b' : '#fbbf24', { warnaTepi: '#7f2d0d', tepi: .12 }));
  else if (j === 'basofil') { bola_(c, x, y, r * .94, '#b9c4ff', { warnaTepi: '#3730a3' }); inti('#8f9bf5', [[-.28, .32, .34], [.3, .32, .34]]); butir('#3f38b8', .1); }
  else if (j === 'eosinofil') { bola_(c, x, y, r * .94, '#ffd0a1', { warnaTepi: '#c2410c' }); inti('#8b5cf6', [[-.36, .38, .32], [.36, .38, .32]]); butir('#ea580c', .09); }
  else if (j === 'monosit') { bola_(c, x, y, r, '#c5d3e6', { warnaTepi: '#5b6b84' }); inti('#8b5cf6', [[-.42, .26, .3], [0, .52, .32], [.42, .26, .3]]); }
  else if (j === 'makrofag') { kerut('#fcdc86', '#b45309', 8, .12); inti('#8b5cf6', [[-.3, .4, .26], [.02, .52, .28]]); inti('#4ade80', [[.5, .36, .14], [.4, -.54, .11]]); }
  else { for (let i = 0; i < 12; i++) { const a = i * .5236; c.fillStyle = '#7f1d1d'; c.beginPath(); c.moveTo(x + Math.cos(a - .16) * r * .85, y + Math.sin(a - .16) * r * .85); c.lineTo(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15); c.lineTo(x + Math.cos(a + .16) * r * .85, y + Math.sin(a + .16) * r * .85); c.fill(); } bola_(c, x, y, r * .92, '#fca5a5', { warnaTepi: '#b91c1c' }); inti('#e23c3c', [[0, .24, .46]]); butir('#7f1d1d', .05); }
}
function gambarSelImun_(c, j, x, y, r, t, serang){
  cap_(c, 'im' + j, x, y, r, (q, X, Y, R) => badanSelImun_(q, j, X, Y, R), j === 'trombosit' ? 0 : Math.sin(t * 1.6 + x) * .06);
  wajah_(c, x, y - r * .2, r * .82, { t: t || 1, f: x * .01, lihat: [1, 0], marah: !!serang, senang: !serang && j === 'makrofag' });
}
const gambarKuman_ = (c, j, x, y, r, t, f, sakit) => kuman_(c, j, x, y, r, { t: t, f: f, w: KUMAN[j].w, sakit: sakit });
/** jaringan tubuh tempat bertarung: petak berupa sel, sisi kanan luka tempat kuman masuk */
function latarImun_(G){
  const k = document.createElement('canvas'), dpr = dprGame_(), u = G.u, [ge, te, tp] = G.L.T.warna; k.width = G.W * dpr; k.height = G.H * dpr;
  const c = k.getContext('2d'); c.scale(dpr, dpr); c.fillStyle = gelap_(ge, .22); c.fillRect(0, 0, G.W, G.H);
  for (let b = 0; b < IB; b++) for (let i = 0; i < IK; i++) {
    const x = i * u, y = b * u, w = (b + i) % 2 ? ge : te, l = c.createLinearGradient(x, y, x, y + u); l.addColorStop(0, terang_(w, .22)); l.addColorStop(1, gelap_(w, .06));
    c.fillStyle = l; kotakBulat_(c, x + u * .025, y + u * .025, u * .95, u * .95, u * .2); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = Math.max(1, u * .02); c.stroke();
    c.fillStyle = bening_(tp, .1); c.beginPath(); c.arc(x + u * (.3 + (b * 3 + i) % 4 * .13), y + u * (.32 + (b + i * 5) % 4 * .12), u * .13, 0, 7); c.fill();
    c.beginPath(); c.arc(x + u * (.72 - (b + i) % 3 * .1), y + u * .78, u * .05, 0, 7); c.fill();
  }
  const l = c.createLinearGradient(G.W - u * .7, 0, G.W, 0); l.addColorStop(0, bening_(tp, 0)); l.addColorStop(1, bening_(tp, .85)); c.fillStyle = l; c.fillRect(G.W - u * .7, 0, u * .7, G.H);
  c.fillStyle = gelap_(tp, .5); c.beginPath(); c.moveTo(G.W, 0); for (let i = 0; i <= 20; i++) c.lineTo(G.W - u * (i % 2 ? .05 : .15), i / 20 * G.H); c.lineTo(G.W, G.H); c.fill();
  const m = c.createLinearGradient(0, 0, u * .4, 0); m.addColorStop(0, 'rgba(37,99,235,.55)'); m.addColorStop(1, 'rgba(37,99,235,0)'); c.fillStyle = m; c.fillRect(0, 0, u * .4, G.H);
  return k;
}
function gambarImun_(G){
  const c = G.c, u = G.u, guncang = Math.max(0, (G.guncang || 0) - G.t); c.save(); if (guncang) c.translate(Math.sin(G.t * 70) * guncang * 16, 0);
  c.drawImage(G.latar, 0, 0, G.W, G.H);
  const darah = (x, y, p) => { if (p >= 1) return; c.fillStyle = 'rgba(20,6,25,.65)'; kotakBulat_(c, x - u * .33, y, u * .66, u * .1, u * .05); c.fill(); c.fillStyle = p > .4 ? '#4ade80' : '#f87171'; kotakBulat_(c, x - u * .31, y + u * .02, Math.max(u * .06, u * .62 * Math.max(0, p)), u * .06, u * .03); c.fill(); };
  for (const k in G.sel) {
    const s = G.sel[k], [b, kol] = k.split(',').map(Number), pop = Math.min(1, .4 + s.umur * 4), x = G.x0 + (kol + .5 + (s.kedip && SEL_IMUN[s.j].pukul ? .16 : 0)) * u, y = (b + .53) * u + Math.sin(G.t * 2.4 + kol + b) * u * .02;
    bayang_(c, x, (b + .9) * u, u * .3); if (SEL_IMUN[s.j].energi) pijar_(c, x, y, u * .6, '#fde047', .35 + Math.sin(G.t * 3) * .15);
    gambarSelImun_(c, s.dewasa ? 'makrofag' : s.j, x, y, u * (s.dewasa ? .44 : .37) * pop * (s.kedip ? 1.12 : 1), G.t, s.kedip); darah(x, b * u + 3, s.hp / s.maks);
  }
  G.kuman.forEach(m => { const x = G.x0 + m.x * u, y = (m.b + .53) * u + Math.abs(Math.sin(G.t * 4 + m.f)) * -u * .05; bayang_(c, x, (m.b + .9) * u, u * .28); gambarKuman_(c, m.j, x, y, u * .25, G.t, m.f, m.kena > G.t); darah(x, m.b * u + 3, m.hp / m.maks); });
  c.lineCap = 'round';
  G.peluru.forEach(p => {
    const x = G.x0 + p.x * u, y = (p.b + .45) * u, w = { limfositb: '#3b82f6', limfosit: '#14b8a6' }[p.j] || '#f97316'; pijar_(c, x - u * .12, y, u * .34, w, .9);
    if (p.j === 'limfositb') [['#1e3a8a', .09], ['#dbeafe', .04]].forEach(([s, l]) => { c.strokeStyle = s; c.lineWidth = u * l; c.beginPath(); c.moveTo(x - u * .12, y); c.lineTo(x, y); c.lineTo(x + u * .1, y - u * .1); c.moveTo(x, y); c.lineTo(x + u * .1, y + u * .1); c.stroke(); });
    else cap_(c, 'pel' + p.j, x, y, u * .1, (q, X, Y, R) => bola_(q, X, Y, R, w));
  });
  G.efek.forEach(e => {
    const x = G.x0 + e.x * u, y = (e.b + .5) * u;
    if (e.pecah) { if (!e.sudah) { e.sudah = 1; percik_(G, x, y, [e.pecah, terang_(e.pecah, .5), '#ffffff'], 14, u * 3); } return; }
    if (e.ledak) { if (!e.sudah) { e.sudah = 1; percik_(G, x, y, ['#fca5a5', '#fde047', '#ffffff'], 30, u * 5); } pijar_(c, x, y, u * (2.6 - e.t * 2.4), '#fb7185', Math.min(1, e.t * 2)); return; }
    tulisan_(c, e.teks, x, Math.max(12, y - u * .3 - (1.2 - e.t) * u * .25), Math.max(14, u * .2), '#fde047', G.W);
  });
  gambarPercik_(c, G); c.restore(); if (guncang) { c.fillStyle = `rgba(220,20,40,${guncang * .7})`; c.fillRect(0, 0, G.W, G.H); }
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
    if (G.gel) bunyi('soal'); const q = G.soal.pop(), p = acak_(q.slice(1)); G.q = { t: q[0], p: p, b: p.indexOf(q[1]) };
    tutupImun_(`<small>Serangan ${G.gel + 1} · benar = +${HADIAH_SOAL} energi</small><b class="im-tanya">${esc(q[0])}</b>${p.map((x, i) => `<button class="btn im-jawab" onclick="act.imunJawab(${i})">${esc(x)}</button>`).join('')}`);
  },
  imunJawab(i){
    const G = S.game, q = G && G.q; if (!q) return; G.q = null;
    const ok = i === q.b; bunyi(ok ? 'benar' : 'salah'); if (ok) { G.energi += HADIAH_SOAL; G.benar++; catatSoalImun_(q.t); } else G.gagal.push([q.p[q.b], q.t]);
    gelombangImun_(G); pasukanImun_();
    tutupImun_(`<b>${ok ? `Benar! +${HADIAH_SOAL} energi` : 'Belum tepat'}</b>${ok ? '' : `<p>Jawabannya: ${esc(q.p[q.b])}</p>`}`);
    setTimeout(() => { if (S.game === G) jalankanImun_(G); }, ok ? 800 : 1700);
  },
  imunTaruh(b, k){
    const G = S.game; if (!G || G.jenis !== 'imun' || G.jeda || b < 0 || b >= IB || k < 0 || k >= IK) return;
    const key = b + ',' + k, ada = G.sel[key];
    if (G.pilih === 'cabut') { if (ada) { G.energi = Math.min(500, G.energi + SEL_IMUN[ada.j].biaya / 2); delete G.sel[key]; bunyi('cabut'); pasukanImun_(); } return; }
    if (ada) return;
    const A = SEL_IMUN[G.pilih];
    if (G.energi < A.biaya) { toast('Energi belum cukup untuk ' + A.nama, true); return; }
    G.energi -= A.biaya; G.sel[key] = { j: G.pilih, hp: A.hp, maks: A.hp, cd: A.energi ? A.cd : .4, umur: 0, kedip: 0 }; bunyi('pasang'); pasukanImun_();
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) act.imunJeda(); });
