/* Grafik game biologi: alat gambar kanvas, sel dan kuman, gambar Lari Sel dan Labirin Sel, latar tiap game, sampul, dan efek.
   Dimuat saat halaman Game dibuka. Setiap berkas ini berubah, naikkan nomor ?v= di BERKAS_GRAFIS (index.html) dan di sw.js. */

/* ================= Warna ================= */
const kanal_ = w => [1, 3, 5].map(i => parseInt(w.slice(i, i + 2), 16));
const campur_ = (a, b, t) => { const p = kanal_(a), q = kanal_(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const terang_ = (w, t) => campur_(w, '#ffffff', t), gelap_ = (w, t) => campur_(w, '#14060f', t);
const bening_ = (w, a) => `rgba(${kanal_(w).join()},${a})`;

/* ================= Alat gambar kanvas ================= */
/** isian bergradasi supaya bentuk tampak bulat; cahaya datang dari kiri atas */
function isiBulat_(c, x, y, r, w){
  const g = c.createRadialGradient(x - r * .35, y - r * .45, r * .05, x, y, r * 1.12);
  g.addColorStop(0, terang_(w, .62)); g.addColorStop(.45, w); g.addColorStop(1, gelap_(w, .42)); return g;
}
/** bentuk apa pun (jalur = fungsi yang menyusun path) dengan bayangan dalam, tepi, dan kilap */
function bentuk_(c, jalur, x, y, r, w, o){
  o = o || {}; c.save(); c.lineJoin = 'round';
  c.fillStyle = isiBulat_(c, x, y, r, w); c.beginPath(); jalur(c); c.fill();
  if (o.tepi !== 0) { c.strokeStyle = o.warnaTepi || gelap_(w, .5); c.lineWidth = r * (o.tepi || .07); c.stroke(); }
  c.clip();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x - r * .36, y - r * .56, r * .32, r * .14, -.5, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = r * .12; c.beginPath(); c.arc(x, y, r * .8, .35, 1.5); c.stroke();
  c.restore();
}
const bola_ = (c, x, y, r, w, o) => bentuk_(c, k => k.arc(x, y, r, 0, 7), x, y, r, w, o);
/** o: t = waktu (untuk berkedip), f = selisih tiap makhluk, lihat = [dx, dy], marah, senang, tinta */
function wajah_(c, x, y, r, o){
  o = o || {}; const [dx, dy] = o.lihat || [0, 0], tinta = o.tinta || '#1a1024', kedip = ((o.t || 1) + (o.f || 0) * 2) % 3.1 < .13;
  c.save(); c.lineCap = 'round';
  [-1, 1].forEach(k => {
    const ex = x + k * r * .32, ey = y;
    if (kedip) { c.strokeStyle = tinta; c.lineWidth = r * .08; c.beginPath(); c.moveTo(ex - r * .16, ey); c.lineTo(ex + r * .16, ey); c.stroke(); return; }
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, ey, r * .23, r * .28, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(20,6,15,.35)'; c.lineWidth = r * .03; c.stroke();
    const px = ex + dx * r * .08 + (o.lihat ? 0 : k * -r * .02), py = ey + dy * r * .09 + r * .03;
    c.fillStyle = tinta; c.beginPath(); c.arc(px, py, r * .155, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(px - r * .05, py - r * .07, r * .055, 0, 7); c.arc(px + r * .06, py + r * .06, r * .028, 0, 7); c.fill();
    if (o.marah) { c.strokeStyle = tinta; c.lineWidth = r * .1; c.beginPath(); c.moveTo(ex + k * r * .24, ey - r * .38); c.lineTo(ex - k * r * .16, ey - r * .22); c.stroke(); }
  });
  c.strokeStyle = tinta; c.lineWidth = r * .07; c.beginPath();
  if (o.marah) { c.arc(x, y + r * .56, r * .17, Math.PI + .3, -.3); c.stroke(); }
  else {
    c.arc(x, y + r * .3, r * .17, .15, Math.PI - .15);
    if (o.senang) { c.closePath(); c.fillStyle = '#7f1d3a'; c.fill(); } c.stroke();
    c.fillStyle = 'rgba(255,90,120,.32)'; [-1, 1].forEach(k => { c.beginPath(); c.ellipse(x + k * r * .58, y + r * .28, r * .13, r * .08, 0, 0, 7); c.fill(); });
  }
  c.restore();
}
/* Badan makhluk digambar sekali ke kanvas kecil lalu ditempel, supaya gradasinya tetap ringan di HP. */
const CAP_ = {};
function cap_(c, kunci, x, y, r, gambar, putar, luas){
  if (r < .5) return;
  luas = luas || 1.7; const px = r * (c.getTransform().a || 1), R = px > 60 ? 128 : px > 26 ? 64 : 32, k = kunci + R;
  if (!CAP_[k]) { const v = CAP_[k] = document.createElement('canvas'); v.width = v.height = Math.ceil(R * luas * 2); const q = v.getContext('2d'); gambar(q, R * luas, R * luas, R); }
  const l = r * luas; if (!putar) return c.drawImage(CAP_[k], x - l, y - l, l * 2, l * 2);
  c.save(); c.translate(x, y); c.rotate(putar); c.drawImage(CAP_[k], -l, -l, l * 2, l * 2); c.restore();
}
/** cahaya lembut di sekitar benda */
const pijar_ = (c, x, y, r, w, a) => { if (HEMAT) return; c.save(); c.globalAlpha *= a === undefined ? 1 : a; cap_(c, 'pijar' + w, x, y, r, (q, X, Y, R) => { const g = q.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, bening_(w, .85)); g.addColorStop(.4, bening_(w, .3)); g.addColorStop(1, bening_(w, 0)); q.fillStyle = g; q.fillRect(X - R, Y - R, R * 2, R * 2); }, 0, 1); c.restore(); };
const bayang_ = (c, x, y, r) => { c.fillStyle = 'rgba(10,0,8,.32)'; c.beginPath(); c.ellipse(x, y, r, r * .26, 0, 0, 7); c.fill(); };

/* ---------- Percikan di kanvas ---------- */
/** G.fx = butir yang beterbangan. n butir warna w dari (x, y); k = kekuatan dalam piksel per detik */
function percik_(G, x, y, w, n, k){
  if (TENANG && TENANG.matches) return;
  G.fx = G.fx || []; if (G.fx.length > 160) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = k * (.35 + Math.random() * .8); G.fx.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - k * .3, u: 0, l: .4 + Math.random() * .45, w: Array.isArray(w) ? w[i % w.length] : w, r: k * (.014 + Math.random() * .022) }); }
}
function gambarPercik_(c, G){
  const dt = Math.min(.05, Math.max(0, G.t - (G.tFx || G.t))); G.tFx = G.t; if (!G.fx) return;
  G.fx = G.fx.filter(p => (p.u += dt) < p.l);
  G.fx.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; const s = 1 - p.u / p.l; c.globalAlpha = Math.min(1, s * 1.6); c.fillStyle = p.w; c.beginPath(); c.arc(p.x, p.y, Math.max(1, p.r * (.4 + s)), 0, 7); c.fill(); });
  c.globalAlpha = 1;
}
/** tulisan bergaris tepi, tetap di dalam kanvas selebar W */
function tulisan_(c, teks, x, y, besar, w, W){
  c.font = `800 ${besar}px "Baloo 2",Nunito,system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const l = c.measureText(teks).width / 2 + 5; if (W) x = Math.max(l, Math.min(W - l, x));
  c.lineWidth = besar * .28; c.strokeStyle = 'rgba(20,6,25,.8)'; c.strokeText(teks, x, y); c.fillStyle = w; c.fillText(teks, x, y);
}

/* ================= Kuman (dipakai Labirin Sel dan Pertahanan Tubuh) ================= */
/** o: t, f, lihat, sakit (berkedip putih), w = warna, jejak = [[x, y]] untuk tubuh cacing, arah = sudut */
function kuman_(c, j, x, y, r, o){
  const t = o.t || 0, f = o.f || 0, w = o.sakit ? '#ffffff' : o.w, k = j + w;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  if (j === 'virus') {
    cap_(c, k, x, y, r, (q, X, Y, R) => {
      q.lineCap = 'round';
      for (let i = 0; i < 11; i++) { const a = i * Math.PI * 2 / 11, ux = X + Math.cos(a) * R * 1.32, uy = Y + Math.sin(a) * R * 1.32; q.strokeStyle = gelap_(w, .3); q.lineWidth = R * .13; q.beginPath(); q.moveTo(X, Y); q.lineTo(ux, uy); q.stroke(); bola_(q, ux, uy, R * .17, terang_(w, .25), { tepi: .12 }); }
      bola_(q, X, Y, R * .95, w);
      q.fillStyle = gelap_(w, .25); [[-.62, .3, .1], [.2, .66, .13], [.66, .1, .09], [.05, -.72, .09]].forEach(p => { q.beginPath(); q.arc(X + p[0] * R, Y + p[1] * R, p[2] * R, 0, 7); q.fill(); });
    }, t * .8 + f);
  } else if (j === 'bakteri' || j === 'raja') {
    const raja = j === 'raja', z = raja ? 1.35 : 1;
    c.strokeStyle = gelap_(w, .15); c.lineWidth = r * .1;
    [-1, 0, 1].forEach(i => { c.beginPath(); c.moveTo(x + r * 1.05 * z, y + i * r * .3 * z); c.bezierCurveTo(x + r * 1.4 * z, y + (i * .4 + Math.sin(t * 9 + f + i) * .45) * r, x + r * 1.6 * z, y + (i * .5 - Math.sin(t * 9 + f + i) * .45) * r, x + r * 2 * z, y + i * r * .55 * z); c.stroke(); });
    cap_(c, k, x, y, r * z, (q, X, Y, R) => {
      q.strokeStyle = gelap_(w, .3); q.lineWidth = R * .07; q.lineCap = 'round';
      for (let i = 0; i < 18; i++) { const a = i * .349, bx = X + Math.cos(a) * R * 1.2, by = Y + Math.sin(a) * R * .82; q.beginPath(); q.moveTo(bx, by); q.lineTo(bx + Math.cos(a) * R * .2, by + Math.sin(a) * R * .2); q.stroke(); }
      bentuk_(q, p => kotakBulat_(p, X - R * 1.22, Y - R * .84, R * 2.44, R * 1.68, R * .8), X, Y, R * 1.15, w, { tepi: .08 });
      q.fillStyle = bening_(gelap_(w, .4), .5); [[-.75, .35, .1], [.55, .45, .13], [.85, -.1, .09], [-.2, .58, .08]].forEach(p => { q.beginPath(); q.arc(X + p[0] * R, Y + p[1] * R, p[2] * R, 0, 7); q.fill(); });
      if (raja) { q.fillStyle = '#facc15'; q.strokeStyle = '#a16207'; q.lineWidth = R * .06; q.lineJoin = 'round'; q.beginPath(); [[-.55, -.72], [-.68, -1.35], [-.28, -1.02], [0, -1.5], [.28, -1.02], [.68, -1.35], [.55, -.72]].forEach(p => q.lineTo(X + p[0] * R, Y + p[1] * R)); q.closePath(); q.fill(); q.stroke(); bola_(q, X, Y - R * .93, R * .1, '#ef4444'); }
    });
  } else if (j === 'cacing') {
    const jalur = () => { c.beginPath(); if (o.jejak) { c.moveTo(x, y); o.jejak.forEach(z => c.lineTo(z[0], z[1])); } else for (let i = 0; i <= 14; i++) c.lineTo(x + i * r * .17, y + Math.sin(t * 5 + f + i * .5) * r * .28 * (i / 14 + .2)); };
    [[gelap_(w, .5), 1.5, 0], [w, 1.28, 0], [terang_(w, .35), .55, -.22]].forEach(([s, l, g]) => { c.save(); c.translate(0, g * r); c.strokeStyle = s; c.lineWidth = r * l; jalur(); c.stroke(); c.restore(); });
    if (!o.sakit) { c.strokeStyle = bening_(gelap_(w, .45), .55); c.lineWidth = r * 1.2; c.lineCap = 'butt'; c.setLineDash([r * .09, r * .42]); jalur(); c.stroke(); c.setLineDash([]); }
    cap_(c, k, x, y, r, (q, X, Y, R) => bola_(q, X, Y, R * .95, w));
  } else if (j === 'amoeba') {
    bentuk_(c, q => { for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, z = r * (1.14 + .24 * Math.sin(a * 4 + t * 2.2 + f) + .1 * Math.sin(a * 7 - t * 3)); q.lineTo(x + Math.cos(a) * z, y + Math.sin(a) * z); } q.closePath(); }, x, y, r * 1.2, w);
    c.fillStyle = bening_(gelap_(w, .5), .75); c.beginPath(); c.arc(x + r * .1, y + r * .72, r * .26, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(x - r * .6, y + r * .45, r * .16, 0, 7); c.fill();
  } else if (j === 'plasmodium') {
    const a = o.arah || 0; c.save(); c.translate(x, y); c.rotate(a);
    [[gelap_(w, .5), .95], [w, .72], [terang_(w, .4), .25]].forEach(([s, l]) => { c.strokeStyle = s; c.lineWidth = r * l; c.beginPath(); c.moveTo(r * .3, 0); c.quadraticCurveTo(-r * .5, Math.sin(t * 12 + f) * r * .7, -r * 1.5, Math.sin(t * 12 + f + 1) * r * .3); c.stroke(); }); c.restore();
    cap_(c, k, x, y, r, (q, X, Y, R) => bola_(q, X, Y, R * .86, w));
  } else if (j === 'jamur') {
    cap_(c, k, x, y, r, (q, X, Y, R) => {
      bentuk_(q, p => kotakBulat_(p, X - R * .46, Y - R * .1, R * .92, R * 1.2, R * .3), X, Y + R * .4, R * .8, '#fdf0cf');
      bentuk_(q, p => { p.moveTo(X - R * 1.22, Y + R * .1); p.bezierCurveTo(X - R * 1.2, Y - R * 1.5, X + R * 1.2, Y - R * 1.5, X + R * 1.22, Y + R * .1); p.quadraticCurveTo(X, Y + R * .34, X - R * 1.22, Y + R * .1); }, X, Y - R * .3, R * 1.1, w);
      [[-.65, -.22, .17], [.6, -.26, .19], [0, -.72, .17], [.05, -.12, .1]].forEach(p => { q.fillStyle = '#fff3cf'; q.beginPath(); q.ellipse(X + p[0] * R, Y + p[1] * R, p[2] * R, p[2] * R * .85, 0, 0, 7); q.fill(); });
    });
    wajah_(c, x, y + r * .42, r * .72, { t: t, f: f, marah: true, lihat: [-1, 0] }); c.restore(); return;
  } else { // sel terinfeksi: sel tubuh berisi virus
    cap_(c, k, x, y, r, (q, X, Y, R) => {
      bentuk_(q, p => { for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, z = R * (1.2 + .05 * Math.sin(a * 7)); p.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z); } }, X, Y, R * 1.2, '#f9a8d4', { warnaTepi: '#9d174d' });
      [[-.62, .5], [.05, .82], [.66, .45], [.72, -.35], [-.1, -.86]].forEach(p => { for (let i = 0; i < 7; i++) { const a = i * .9; q.strokeStyle = '#6b21a8'; q.lineWidth = R * .05; q.beginPath(); q.moveTo(X + p[0] * R, Y + p[1] * R); q.lineTo(X + p[0] * R + Math.cos(a) * R * .27, Y + p[1] * R + Math.sin(a) * R * .27); q.stroke(); } bola_(q, X + p[0] * R, Y + p[1] * R, R * .18, '#a855f7'); });
    });
  }
  wajah_(c, x, y - r * .08, r * (j === 'raja' ? 1.05 : .85), { t: t, f: f, lihat: o.lihat || [-1, 0], marah: true });
  c.restore();
}

/* ================= Lari Sel ================= */
const cincinTeks_ = (c, x, y, r, w, isi, besar) => cap_(c, 'koin' + w + isi, x, y, r, (q, X, Y, R) => {
  bola_(q, X, Y, R, w, { tepi: .1, warnaTepi: '#ffffff' }); q.strokeStyle = bening_(gelap_(w, .3), .5); q.lineWidth = R * .06; q.beginPath(); q.arc(X, Y, R * .76, 0, 7); q.stroke();
  q.fillStyle = gelap_(w, .78); q.font = `800 ${R * besar}px "Baloo 2",system-ui,sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(isi, X, Y + R * .06);
});
function gambarMakanan_(c, A, x, dasar, r, t, rupa){
  const y = dasar - r * 1.6 - Math.sin(t * 4 + rupa) * r * .16;
  pijar_(c, x, y, r * 1.5, { eritrosit: '#7dd3fc', leukosit: '#f9a8d4', saraf: '#fde68a', epitel: '#fdba74', daun: '#bef264' }[A.id], .55); bayang_(c, x, dasar, r * .55);
  if (A.id === 'eritrosit') return cap_(c, 'o2', x, y, r, (q, X, Y, R) => {
    bola_(q, X + R * .38, Y + R * .06, R * .6, '#38bdf8'); bola_(q, X - R * .34, Y - R * .04, R * .62, '#7dd3fc');
    q.fillStyle = '#0c4a6e'; q.font = `800 ${R * .62}px "Baloo 2",system-ui,sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('O₂', X, Y + R * .06);
  });
  if (A.id === 'leukosit') return cap_(c, 'basil', x, y, r, (q, X, Y, R) => {
    q.strokeStyle = '#f9a8d4'; q.lineWidth = R * .1; q.lineCap = 'round'; q.beginPath(); q.moveTo(X + R * .6, Y); q.bezierCurveTo(X + R, Y - R * .5, X + R * 1.1, Y + R * .5, X + R * 1.5, Y); q.stroke();
    bentuk_(q, p => kotakBulat_(p, X - R * .95, Y - R * .46, R * 1.75, R * .92, R * .45), X, Y, R * .8, '#ec4899'); wajah_(q, X - R * .1, Y - R * .05, R * .55, { senang: true });
  }, rupa % 2 ? .4 : -.4);
  const s = A.santapan[rupa % A.santapan.length];
  if (typeof s !== 'string') return cincinTeks_(c, x, y, r * .85, s[1], s[0], s[0].length > 2 ? .68 : .92);
  c.font = `${r * 1.5}px system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function gambarLompat_(c, A, x, y, r, t){
  const [a, b] = A.genangan;
  cap_(c, 'genang' + A.id, x, y - r * .32, r * 1.3, (q, X, Y, R) => {
    q.save(); q.translate(X, Y); q.scale(1, .5); q.translate(-X, -Y);
    q.fillStyle = 'rgba(0,0,0,.3)'; q.beginPath(); q.arc(X, Y + R * .2, R * 1.06, 0, 7); q.fill();
    bentuk_(q, p => { for (let i = 0; i <= 40; i++) { const h = i / 40 * Math.PI * 2, z = R * (.94 + .1 * Math.sin(h * 5 + 1)); p.lineTo(X + Math.cos(h) * z, Y + Math.sin(h) * z); } }, X, Y, R, a, { tepi: .1 });
    if (A.id === 'epitel') { bola_(q, X, Y, R * .62, b); } q.restore();
    if (A.id !== 'epitel') [[-.45, -.18, .3], [.38, -.22, .36], [0, .04, .22]].forEach(p => bola_(q, X + p[0] * R, Y + p[1] * R, p[2] * R, b));
  });
  const u = (t * .9 + x * .01) % 1; c.globalAlpha = 1 - u; c.strokeStyle = terang_(a, .5); c.lineWidth = Math.max(1, r * .06); c.beginPath(); c.arc(x + r * .3, y - r * (.6 + u), r * (.08 + u * .1), 0, 7); c.stroke(); c.globalAlpha = 1;
}
function gambarHindar_(c, A, x, dasar, r, t){
  const y = dasar - r * 1.5; bayang_(c, x, dasar, r * 1.05);
  if (A.id === 'daun') { // ulat
    for (let k = 4; k >= 0; k--) { const g = Math.sin(t * 8 + k) * r * .14; cap_(c, 'ulat' + k % 2, x + (k - 2) * r * .52, y + r * .72 + g, r * .52, (q, X, Y, R) => { q.fillStyle = '#7c2d12'; [-.4, .4].forEach(z => { q.beginPath(); q.ellipse(X + z * R, Y + R * .95, R * .18, R * .28, 0, 0, 7); q.fill(); }); bola_(q, X, Y, R, k % 2 ? '#facc15' : '#f97316'); }); }
    const kx = x - r * 1.05, ky = y + r * .28 + Math.sin(t * 8) * r * .12;
    c.strokeStyle = '#431407'; c.lineWidth = r * .1; c.lineCap = 'round'; [-1, 1].forEach(k => { c.beginPath(); c.moveTo(kx + k * r * .2, ky - r * .4); c.quadraticCurveTo(kx + k * r * .3, ky - r * .9, kx + k * r * .5, ky - r); c.stroke(); });
    cap_(c, 'ulatKepala', kx, ky, r * .68, (q, X, Y, R) => bola_(q, X, Y, R, '#c2410c')); wajah_(c, kx, ky - r * .06, r * .62, { t: t, marah: true }); return;
  }
  if (A.id === 'saraf') { // racun
    pijar_(c, x, y, r * 2, '#4ade80', .5 + Math.sin(t * 6) * .15);
    return cap_(c, 'racun', x, y, r, (q, X, Y, R) => {
      bola_(q, X, Y, R * 1.2, '#1f2937', { warnaTepi: '#4ade80', tepi: .12 });
      bola_(q, X, Y - R * .14, R * .7, '#f1f5f9', { tepi: .04 }); q.fillStyle = '#e2e8f0'; kotakBulat_(q, X - R * .38, Y + R * .3, R * .76, R * .46, R * .12); q.fill();
      q.fillStyle = '#111827'; [-1, 1].forEach(k => { q.beginPath(); q.ellipse(X + k * R * .28, Y - R * .1, R * .2, R * .23, 0, 0, 7); q.fill(); q.fillRect(X + k * R * .13 - R * .03, Y + R * .46, R * .06, R * .3); });
      q.fillStyle = '#4ade80'; [-1, 1].forEach(k => { q.beginPath(); q.arc(X + k * R * .28, Y - R * .08, R * .08, 0, 7); q.fill(); });
    });
  }
  kuman_(c, 'virus', x, y, r, { t: t, w: A.musuh[1], lihat: [0, .5] });
}
const BADAN_SEL = {
  eritrosit(q, X, Y, R){
    bentuk_(q, p => p.ellipse(X, Y, R, R * .82, 0, 0, 7), X, Y, R, '#f43f5e');
    const g = q.createLinearGradient(0, Y - R * .55, 0, Y); g.addColorStop(0, '#9f1239'); g.addColorStop(1, '#fb7185'); q.fillStyle = g; q.beginPath(); q.ellipse(X, Y - R * .32, R * .52, R * .22, 0, 0, 7); q.fill();
  },
  leukosit(q, X, Y, R){
    bentuk_(q, p => { for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, z = R * (.93 + .07 * Math.sin(a * 9)); p.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z * .94); } }, X, Y, R, '#dbe7f7', { warnaTepi: '#7c93b8' });
    [[-.36, -.36, .23], [0, -.5, .25], [.36, -.36, .23]].forEach(p => bola_(q, X + p[0] * R, Y + p[1] * R, p[2] * R, '#8b5cf6', { tepi: .05 }));
  },
  saraf(q, X, Y, R){
    q.lineCap = 'round'; [['#92400e', .2], ['#fbbf24', .13]].forEach(([w, l]) => { q.strokeStyle = w; q.lineWidth = R * l; [-2.75, -2.1, -1.57, -1.04, -.4].forEach(a => { const ux = X + Math.cos(a) * R * 1.14, uy = Y + Math.sin(a) * R * 1.14; q.beginPath(); q.moveTo(X, Y); q.lineTo(ux, uy); [-.55, .55].forEach(d => { q.moveTo(ux, uy); q.lineTo(ux + Math.cos(a + d) * R * .3, uy + Math.sin(a + d) * R * .3); }); q.stroke(); }); });
    q.strokeStyle = '#92400e'; q.lineWidth = R * .16; q.beginPath(); q.moveTo(X + R * .5, Y + R * .3); q.quadraticCurveTo(X + R * 1.1, Y + R * .3, X + R * 1.35, Y + R * .8); q.stroke();
    [[.86, .36], [1.13, .5], [1.3, .75]].forEach(p => bola_(q, X + p[0] * R, Y + p[1] * R, R * .16, '#fde9b8'));
    bola_(q, X, Y + R * .05, R * .78, '#fbbf24'); bola_(q, X, Y - R * .38, R * .19, '#ea580c');
  },
  epitel(q, X, Y, R){
    q.lineCap = 'round'; [['#9a3412', .19], ['#fdc9a0', .12]].forEach(([w, l]) => { q.strokeStyle = w; q.lineWidth = R * l; q.beginPath(); for (let i = -3; i <= 3; i++) { q.moveTo(X + i * R * .21, Y - R * .75); q.lineTo(X + i * R * .21, Y - R * 1.14); } q.stroke(); });
    bentuk_(q, p => kotakBulat_(p, X - R * .76, Y - R * .9, R * 1.52, R * 1.72, R * .28), X, Y, R, '#fb923c'); bentuk_(q, p => p.ellipse(X, Y - R * .46, R * .34, R * .2, 0, 0, 7), X, Y - R * .46, R * .34, '#b93a10');
  },
  daun(q, X, Y, R){
    bentuk_(q, p => kotakBulat_(p, X - R * .86, Y - R * .88, R * 1.72, R * 1.68, R * .32), X, Y, R * 1.1, '#a3e635', { tepi: .14, warnaTepi: '#3f6212' });
    [[-.42, -.52, .5], [.04, -.6, -.2], [.46, -.46, -.6], [-.56, .5, -.4], [.56, .5, .4]].forEach(k => { q.save(); q.translate(X + k[0] * R, Y + k[1] * R); q.rotate(k[2]); bentuk_(q, p => p.ellipse(0, 0, R * .22, R * .13, 0, 0, 7), 0, 0, R * .2, '#16a34a'); q.strokeStyle = '#bbf7d0'; q.lineWidth = R * .025; q.beginPath(); [-.09, 0, .09].forEach(d => { q.moveTo(d * R, -R * .06); q.lineTo(d * R, R * .06); }); q.stroke(); q.restore(); });
  }
};
/** menggambar avatar; (x, y) pusat badan, r jari-jarinya */
function gambarSel_(c, id, x, y, r, t, lompat, miring){
  const kaki = { eritrosit: '#be123c', leukosit: '#7c93b8', saraf: '#b45309', epitel: '#9a3412', daun: '#3f6212' }[id];
  c.save(); c.translate(x, y); c.rotate((miring || 0) * .22); c.lineCap = 'round';
  [-1, 1].forEach(k => { // kaki dan tangan
    const l = lompat ? .3 : Math.sin(t * 14) * k * .3, kx = k * r * (.36 + (lompat ? .12 : 0)), ky = r * (1.02 - Math.max(0, l) * .9);
    c.strokeStyle = kaki; c.lineWidth = r * .16; c.beginPath(); c.moveTo(k * r * .32, r * .6); c.lineTo(kx, ky); c.stroke();
    c.fillStyle = '#fff'; c.strokeStyle = gelap_(kaki, .3); c.lineWidth = r * .04; c.beginPath(); c.ellipse(kx + k * r * .04, ky + r * .04, r * .19, r * .12, 0, 0, 7); c.fill(); c.stroke();
    const ty = lompat ? -r * .55 : Math.sin(t * 14) * -k * r * .22 + r * .15; c.strokeStyle = kaki; c.lineWidth = r * .13; c.beginPath(); c.moveTo(k * r * .76, r * .12); c.quadraticCurveTo(k * r * 1.1, r * .3, k * r * 1.12, ty); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(k * r * 1.12, ty, r * .11, 0, 7); c.fill();
  });
  const s = lompat ? 1.06 : 1 + Math.sin(t * 28) * .025; c.scale(2 - s, s);
  cap_(c, 'sel' + id, 0, 0, r, BADAN_SEL[id]);
  wajah_(c, 0, r * .1, r * .86, { t: t, senang: true, lihat: [miring || 0, 0] });
  c.restore();
}
/** benda yang melayang di dinding saluran */
function hiasLari_(c, A, x, y, r, i, t){
  if (A.id === 'eritrosit') cap_(c, 'hsEri', x, y, r, (q, X, Y, R) => BADAN_SEL.eritrosit(q, X, Y, R), i + t * .4);
  else if (A.id === 'leukosit') cap_(c, 'hsLim', x, y, r, (q, X, Y, R) => { bola_(q, X, Y, R, '#67e8f9'); bola_(q, X + R * .1, Y + R * .1, R * .55, '#0e7490'); });
  else if (A.id === 'saraf') cap_(c, 'hsSaraf', x, y, r, (q, X, Y, R) => { q.strokeStyle = '#c4b5fd'; q.lineWidth = R * .12; q.lineCap = 'round'; for (let k = 0; k < 7; k++) { const a = k * .9; q.beginPath(); q.moveTo(X, Y); q.quadraticCurveTo(X + Math.cos(a + .3) * R * .8, Y + Math.sin(a + .3) * R * .8, X + Math.cos(a) * R * 1.4, Y + Math.sin(a) * R * 1.4); q.stroke(); } bola_(q, X, Y, R * .5, '#a78bfa'); }, i);
  else if (A.id === 'epitel') cap_(c, 'hsVili', x, y, r, (q, X, Y, R) => bentuk_(q, p => kotakBulat_(p, X - R * .5, Y - R * 1.2, R, R * 2.4, R * .48), X, Y, R, '#fb923c'), (i % 7) * .4 - 1.2);
  else cap_(c, 'hsKloro', x, y, r, (q, X, Y, R) => { bentuk_(q, p => p.ellipse(X, Y, R * 1.2, R * .7, 0, 0, 7), X, Y, R, '#4ade80'); q.fillStyle = '#15803d'; [-.6, -.1, .4].forEach(d => { kotakBulat_(q, X + d * R, Y - R * .28, R * .26, R * .56, R * .08); q.fill(); }); }, i);
}
function gambarLari_(){
  const G = S.game, A = G.avatar, c = G.c, W = G.W, H = G.H, hz = H * .2, dasar = H * .86, lj = Math.min(W * .29, H * .34, 230), [w0, w1, w2, w3] = A.warna;
  const pr = (j, z, y) => { const s = 9 / (9 + Math.max(-4, z)); return { s: s, x: W / 2 + j * lj * s, y: hz + (dasar - hz) * s - (y || 0) * lj * .42 * s }; };
  const guncang = Math.max(0, (G.guncang || 0) - G.t), lebar = Math.max(lj * 2.5, W * .56);
  c.save(); if (guncang) c.translate(Math.sin(G.t * 70) * guncang * 22, Math.cos(G.t * 60) * guncang * 14);
  c.fillStyle = w1; c.fillRect(-20, -20, W + 40, H + 40);
  // dinding saluran: ruas demi ruas, makin jauh makin gelap
  const ruas = Math.floor(G.jarak / 9), geser = G.jarak % 9;
  for (let i = 0; i < 15; i++) {
    const p = pr(0, i * 9 - geser), d = Math.min(1, i / 13), genap = (i + ruas) % 2;
    c.fillStyle = campur_(genap ? w1 : campur_(w1, w2, .45), w0, d * .8); c.beginPath(); c.ellipse(W / 2, p.y - lj * 1.1 * p.s, lebar * p.s, lj * 1.85 * p.s, 0, 0, 7); c.fill();
    c.strokeStyle = bening_(w3, .28 * (1 - d)); c.lineWidth = Math.max(1, 5 * p.s); c.stroke();
  }
  pijar_(c, W / 2, hz - lj * .08, lj * .95, w3, .75);
  if (!G.hias) G.hias = Array.from({ length: 18 }, (_, i) => ({ a: -2.95 + 2.75 * ((i * .618) % 1), z: i * 7, r: .16 + (i * .37 % 1) * .16 }));
  if (HEMAT < 2) G.hias.map((h, i) => ({ h: h, i: i, z: ((h.z - G.jarak * .8) % 126 + 126) % 126 })).sort((a, b) => b.z - a.z).forEach(({ h, i, z }) => {
    const p = pr(0, z); c.globalAlpha = Math.min(1, (126 - z) / 40) * .9;
    hiasLari_(c, A, W / 2 + Math.cos(h.a) * lebar * .86 * p.s, p.y - lj * 1.1 * p.s + Math.sin(h.a) * lj * 1.5 * p.s, lj * h.r * p.s, i, G.t); c.globalAlpha = 1;
  });
  // lintasan
  const jauh = pr(1.55, 130), dekat = pr(1.55, -4), jx = jauh.x - W / 2, dx = dekat.x - W / 2;
  const lat = c.createLinearGradient(0, hz, 0, H); lat.addColorStop(0, campur_(w2, w0, .55)); lat.addColorStop(.3, w2); lat.addColorStop(1, terang_(w2, .14));
  const trapes = (a, b, y0, y1) => { c.beginPath(); c.moveTo(W / 2 - a, y0); c.lineTo(W / 2 + a, y0); c.lineTo(W / 2 + b, y1); c.lineTo(W / 2 - b, y1); c.closePath(); c.fill(); };
  c.fillStyle = gelap_(w2, .55); trapes(jx * 1.06, dx * 1.06, jauh.y, dekat.y + lj * .2);
  c.fillStyle = lat; trapes(jx, dx, jauh.y, dekat.y);
  c.fillStyle = 'rgba(255,255,255,.10)';
  for (let i = 14; i >= 0; i--) { const z = i * 10 - (G.jarak % 10), a = pr(1.55, z + 5), b = pr(1.55, z); trapes(a.x - W / 2, b.x - W / 2, a.y, b.y); }
  [-.5, .5].forEach(j => { for (let i = 16; i >= 0; i--) { const z = i * 8 - (G.jarak % 8), a = pr(j, z + 4), b = pr(j, z), l = lj * .028; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(a.x - l * a.s, a.y); c.lineTo(a.x + l * a.s, a.y); c.lineTo(b.x + l * b.s, b.y); c.lineTo(b.x - l * b.s, b.y); c.fill(); } });
  [-1, 1].forEach(k => { const g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, bening_(w3, .3)); g.addColorStop(1, w3); c.fillStyle = g; const l = lj * .07; c.beginPath(); c.moveTo(W / 2 + k * (jx - l * jauh.s), jauh.y); c.lineTo(W / 2 + k * (jx + l * jauh.s), jauh.y); c.lineTo(W / 2 + k * (dx + l * dekat.s), dekat.y); c.lineTo(W / 2 + k * (dx - l * dekat.s), dekat.y); c.fill(); });
  // gerbang jawaban
  const g = G.gerbang;
  const gbGerbang = () => [-1, 0, 1].forEach((j, i) => {
    const p = pr(j, g.z), w = lj * .94 * p.s, h = lj * 1.2 * p.s, x = p.x - w / 2, y = p.y - h, wr = WARNA_GERBANG[i], pilih = G.jalur === j, tb = Math.max(1.5, w * .07);
    pijar_(c, p.x, p.y, w * .8, terang_(wr, .4), pilih ? .9 : .45);
    c.globalAlpha = .93; const is = c.createLinearGradient(0, y, 0, p.y); is.addColorStop(0, terang_(wr, .28)); is.addColorStop(.5, wr); is.addColorStop(1, gelap_(wr, .35)); c.fillStyle = is; kotakBulat_(c, x, y, w, h, w * .16); c.fill(); c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(x + w * .1, y + h * .08); c.lineTo(x + w * .45, y + h * .08); c.lineTo(x + w * .2, y + h * .9); c.lineTo(x + w * .1, y + h * .9); c.fill();
    c.strokeStyle = gelap_(wr, .5); c.lineWidth = tb * 1.7; kotakBulat_(c, x, y, w, h, w * .16); c.stroke(); c.strokeStyle = pilih ? '#fde047' : '#fff'; c.lineWidth = tb; c.stroke();
    const baris = barisGerbang_(g.pilihan[i]); let f = Math.max(6, 25 * p.s * Math.max(1, lj / 110)); const huruf = () => c.font = `800 ${f}px Nunito,system-ui,sans-serif`; huruf();
    const tw = Math.max(...baris.map(t => c.measureText(t).width)); if (tw > w * .84) { f *= w * .84 / tw; huruf(); }
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; baris.forEach((t, k) => c.fillText(t, p.x, p.y - h / 2 + (k - (baris.length - 1) / 2) * f * 1.15));
  });
  let sudah = !g;
  G.benda.slice().sort((a, b) => b.z - a.z).forEach(b => {
    if (!sudah && g.z > b.z) { gbGerbang(); sudah = true; }
    if (b.z < -3) return;
    const p = pr(b.jalur, b.z), r = lj * .3 * p.s; c.globalAlpha = Math.min(1, (106 - b.z) / 12);
    (b.jenis === 'makan' ? gambarMakanan_ : b.jenis === 'lompat' ? gambarLompat_ : gambarHindar_)(c, A, p.x, p.y, r, G.t, b.rupa || 0); c.globalAlpha = 1;
  });
  if (!sudah) gbGerbang();
  // garis kecepatan
  if (G.mulai && !G.jeda && G.v > 24) { c.strokeStyle = `rgba(255,255,255,${Math.min(.3, (G.v - 24) / 60)})`; c.lineWidth = 2; for (let i = 0; i < 9; i++) { const a = -3 + i * .36, q = (G.t * 2.2 + i * .37) % 1, d = H * (.25 + q * .8); c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * d, hz + Math.sin(a) * d * .8); c.lineTo(W / 2 + Math.cos(a) * d * 1.16, hz + Math.sin(a) * d * .93); c.stroke(); } }
  // pemain
  const p = pr(G.x, 0, G.y), b = pr(G.x, 0), r = lj * .36, ay = G.y ? 0 : Math.abs(Math.sin(G.t * 14)) * -r * .08;
  bayang_(c, b.x, b.y + 4, r * Math.max(.5, .95 - G.y * .12));
  if (!(G.kebal && Math.floor(G.t * 12) % 2)) gambarSel_(c, A.id, p.x, p.y - r * 1.08 + ay, r, G.t, G.y > 0, Math.max(-1, Math.min(1, (G.jalur - G.x) * 1.6)));
  // kejadian sejak gambar terakhir
  (G.acara || []).forEach(e => {
    if (e.j === 'makan') percik_(G, p.x, p.y - r, [w3, '#ffffff', '#fde047'], 8, lj * 2);
    else if (e.j === 'benar') { percik_(G, p.x, p.y - r, ['#fde047', '#86efac', '#ffffff', '#7dd3fc'], 34, lj * 4); G.teks = { isi: '+50', sampai: G.t + 1.1 }; }
    else { percik_(G, p.x, p.y - r, ['#fecaca', '#ef4444'], 18, lj * 3); G.guncang = G.t + .35; }
  }); G.acara = [];
  gambarPercik_(c, G); c.restore();
  if (G.teks && G.teks.sampai > G.t) { const s = G.teks.sampai - G.t; c.globalAlpha = Math.min(1, s * 2); tulisan_(c, G.teks.isi, W / 2, H * .42 - (1.1 - s) * 50, Math.min(72, W * .16), '#fde047', W); c.globalAlpha = 1; }
  if (guncang) { c.fillStyle = `rgba(220,20,40,${guncang * .8})`; c.fillRect(0, 0, W, H); }
}

/* ================= Labirin Sel ================= */
/* warna jaringan bergantian tiap labirin: [lantai, tepi, dinding, terang] */
const JARINGAN_LAB = [['#2b0716', '#6d0f2f', '#e11d48', '#fda4af'], ['#0a1836', '#1e3a8a', '#3b82f6', '#bfdbfe'], ['#1c0a33', '#4c1d95', '#8b5cf6', '#ddd6fe'], ['#042a22', '#065f46', '#10b981', '#a7f3d0'], ['#2a1303', '#7c2d12', '#ea7a1a', '#fed7aa']];
function gambarDinding_(G){
  const k = document.createElement('canvas'), u = G.u, c = k.getContext('2d'), [lt, tp, dd, tr] = JARINGAN_LAB[(G.level - 1) % JARINGAN_LAB.length];
  k.width = G.W * G.dpr; k.height = G.H * G.dpr; c.setTransform(G.dpr, 0, 0, G.dpr, 0, 0); c.lineCap = c.lineJoin = 'round';
  const l = c.createRadialGradient(G.W / 2, G.H / 2, 0, G.W / 2, G.H / 2, G.H * .7); l.addColorStop(0, terang_(lt, .1)); l.addColorStop(1, lt); c.fillStyle = l; c.fillRect(0, 0, G.W, G.H);
  for (let r = 0; r < LB.B; r++) for (let x = 0; x < LB.K; x++) if (!G.g[r][x]) { // sel-sel lantai
    c.fillStyle = bening_(dd, .13); kotakBulat_(c, x * u + u * .06, r * u + u * .06, u * .88, u * .88, u * .32); c.fill();
    c.fillStyle = bening_(tr, .1); c.beginPath(); c.arc((x + .35 + (r * 7 + x * 3) % 4 * .1) * u, (r + .4 + (r + x * 5) % 3 * .1) * u, u * .13, 0, 7); c.fill();
  }
  const serabut = (w, t, dx, dy) => {
    c.strokeStyle = w; c.lineWidth = u * t; c.save(); c.translate((dx || 0) * u, (dy || 0) * u); c.beginPath();
    for (let r = 0; r < LB.B; r++) for (let x = 0; x < LB.K; x++) {
      if (!G.g[r][x]) continue; const X = (x + .5) * u, Y = (r + .5) * u; c.moveTo(X, Y); c.lineTo(X + .01, Y);
      if (x + 1 < LB.K && G.g[r][x + 1]) { c.moveTo(X, Y); c.lineTo(X + u, Y); }
      if (r + 1 < LB.B && G.g[r + 1][x]) { c.moveTo(X, Y); c.lineTo(X, Y + u); }
    }
    c.stroke(); c.restore();
  };
  const isi = c.createLinearGradient(0, 0, G.W, G.H); isi.addColorStop(0, terang_(dd, .22)); isi.addColorStop(.5, dd); isi.addColorStop(1, gelap_(dd, .2));
  serabut('rgba(0,0,0,.42)', .7, .05, .16); serabut(tp, .72); serabut(isi, .56); serabut(terang_(dd, .22), .3, -.04, -.07); serabut(bening_(tr, .85), .09, -.07, -.13);
  for (let r = 0; r < LB.B; r++) for (let x = 0; x < LB.K; x++) if (G.g[r][x] && (r * 5 + x * 3) % 4 === 0) { c.fillStyle = bening_(tp, .5); c.beginPath(); c.arc((x + .56) * u, (r + .6) * u, u * .07, 0, 7); c.fill(); }
  return k;
}
function gambarLabirin_(G){
  const c = G.c, u = G.u, t = G.t, P = v => (v + .5) * u;
  c.drawImage(G.dinding, 0, 0, G.W, G.H);
  G.makan.forEach(f => {
    const x = P(f.c), y = P(f.r), n = Math.sin(t * 3 + f.i) * u * .06; pijar_(c, x, y, u * .72, '#fde68a', .4 + Math.sin(t * 4 + f.i) * .14); bayang_(c, x, y + u * .36, u * .24);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = u * .76 + 'px system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.fillText(MAKANAN[f.i][1], x, y + n);
  });
  G.musuh.forEach(m => {
    if (m.mati) return; const q = posLab_(m), x = P(q[1]), y = P(q[0]);
    c.globalAlpha = Math.min(1, .2 + m.muncul); pijar_(c, x, y, u * .8, PARASIT[m.j].w, .35);
    kuman_(c, m.j, x, y, u * .34, { t: t, f: m.f, w: PARASIT[m.j].w, sakit: m.sakit, lihat: [m.dc, m.dr], arah: Math.atan2(m.dr, m.dc), jejak: m.j === 'cacing' ? m.jejak.map(z => [P(z[1]), P(z[0])]) : null }); c.globalAlpha = 1;
  });
  // antibodi berbentuk Y
  c.lineCap = 'round';
  G.peluru.forEach(b => { const x = P(b.x), y = P(b.y); pijar_(c, x - b.dx * u * .3, y - b.dy * u * .3, u * .7, '#fde047', .8); c.save(); c.translate(x, y); c.rotate(Math.atan2(b.dy, b.dx)); [['#a16207', .17], ['#fef08a', .1]].forEach(([w, l]) => { c.strokeStyle = w; c.lineWidth = Math.max(2, u * l); c.beginPath(); c.moveTo(-u * .25, 0); c.lineTo(0, 0); c.lineTo(u * .2, -u * .18); c.moveTo(0, 0); c.lineTo(u * .2, u * .18); c.stroke(); }); c.restore(); });
  // pemain
  const p = G.p, [py, px] = posLab_(p), x = P(px), y = P(py), r = u * .4;
  pijar_(c, x, y, u * 1.5, '#7dd3fc', .5); bayang_(c, x, y + r * .95, r * .8);
  if (!(p.kebal && Math.floor(t * 9) % 3 === 0)) {
    bentuk_(c, q => { for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, z = r * (1 + .05 * Math.sin(a * 6 + t * 6)); q.lineTo(x + Math.cos(a) * z, y + Math.sin(a) * z); } }, x, y, r, '#38bdf8', { warnaTepi: '#e0f2fe', tepi: .12 });
    cap_(c, 'intiLab', x + r * .1, y + r * .55, r * .28, (q, X, Y, R) => bola_(q, X, Y, R, '#7c3aed')); wajah_(c, x, y - r * .14, r * .86, { t: t, lihat: [p.hadap[1], p.hadap[0]], senang: true });
  }
  if (p.kebal) { c.strokeStyle = `rgba(186,230,253,${.5 + Math.sin(t * 10) * .3})`; c.lineWidth = Math.max(2, u * .06); c.beginPath(); c.arc(x, y, r * 1.4, 0, 7); c.stroke(); }
  // tepi layar meredup supaya mata tertuju ke pemain
  if (!HEMAT) { const g = c.createRadialGradient(x, y, u * 3.2, x, y, u * 11); g.addColorStop(0, 'rgba(4,0,12,0)'); g.addColorStop(1, 'rgba(4,0,12,.38)'); c.fillStyle = g; c.fillRect(0, 0, G.W, G.H); }
  G.efek.forEach(e => { if (!e.percik) { e.percik = 1; percik_(G, P(e.x), P(e.y), e.w === '#fecaca' ? ['#ef4444', '#fecaca'] : ['#fde047', '#86efac', '#ffffff'], 14, u * 5); } });
  gambarPercik_(c, G);
  G.efek.forEach(e => { c.globalAlpha = 1 - e.t * .7; tulisan_(c, e.teks, P(e.x), Math.max(14, P(e.y) - (.7 + e.t) * u), Math.max(13, u * .52), e.w, G.W); }); c.globalAlpha = 1;
}

/* ================= Gambar SVG bersama =================
   Gradasi dan simbol dipasang sekali di halaman, lalu dipakai latar, sampul, dan tanaman lewat url(#gf-…) dan <use>. */
const pusaran_ = (id, a, b, d) => `<radialGradient id="gf-${id}" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient>`;
const lurus_ = (id, a, b, x) => `<linearGradient id="gf-${id}" x1="0" y1="0" x2="${x ? 1 : 0}" y2="${x ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const muka_ = (x, y, s, marah) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-7" rx="5" ry="6" fill="#fff"/><ellipse cx="7" rx="5" ry="6" fill="#fff"/><circle cx="-6.500" cy="1" r="3.200" fill="#1a1024"/><circle cx="7.500" cy="1" r="3.200" fill="#1a1024"/><circle cx="-7.500" cy="-.8" r="1.200" fill="#fff"/><circle cx="6.500" cy="-.8" r="1.200" fill="#fff"/>${marah ? '<path d="M-13-9l9 4M13-9l-9 4M-4 11q4-4 8 0" stroke="#1a1024" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M-4 7q4 5 8 0z" fill="#7f1d3a" stroke="#1a1024" stroke-width="1.400" stroke-linejoin="round"/>'}</g>`;
const SIMBOL_ = {
  eri: '<ellipse cx="40" cy="40" rx="37" ry="31" fill="url(#gf-merah)"/><ellipse cx="40" cy="31" rx="20" ry="9" fill="#9f1239" opacity=".55"/><ellipse cx="26" cy="19" rx="11" ry="4" fill="#fff" opacity=".45" transform="rotate(-24 26 19)"/>',
  virus: Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36} 40 40)"><path d="M40 20V7" stroke="#581c87" stroke-width="4"/><circle cx="40" cy="6" r="5" fill="url(#gf-ungu)"/></g>`).join('') + '<circle cx="40" cy="40" r="25" fill="url(#gf-ungu)"/><ellipse cx="31" cy="24" rx="9" ry="4" fill="#fff" opacity=".45" transform="rotate(-28 31 24)"/>',
  bakteri: '<path d="M70 40q8-10 14 0t14 0M70 47q8-8 14 3t14 1" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="6" y="20" width="68" height="40" rx="20" fill="url(#gf-hijau)"/><ellipse cx="26" cy="28" rx="12" ry="4" fill="#fff" opacity=".5" transform="rotate(-10 26 28)"/><circle cx="60" cy="48" r="4" fill="#14532d" opacity=".4"/><circle cx="22" cy="50" r="3" fill="#14532d" opacity=".4"/>',
  sel: '<circle cx="40" cy="40" r="36" fill="url(#gf-biru)" opacity=".92"/><circle cx="46" cy="46" r="14" fill="url(#gf-ungu)"/><ellipse cx="28" cy="20" rx="12" ry="5" fill="#fff" opacity=".5" transform="rotate(-28 28 20)"/>',
  gelembung: '<circle cx="40" cy="40" r="36" fill="#fff" opacity=".13"/><circle cx="40" cy="40" r="35" fill="none" stroke="#fff" stroke-width="2.500" opacity=".5"/><ellipse cx="27" cy="22" rx="10" ry="5" fill="#fff" opacity=".6" transform="rotate(-35 27 22)"/>',
  dna: Array.from({ length: 9 }, (_, i) => { const y = 5 + i * 9, a = Math.cos(i * .8) * 22; return `<path d="M${40 - a} ${y}H${40 + a}" stroke="${['#fde047', '#86efac', '#f9a8d4', '#7dd3fc'][i % 4]}" stroke-width="4"/>`; }).join('') + [1, -1].map(s => `<path d="M${Array.from({ length: 25 }, (_, i) => `${(40 + s * Math.cos(i * .8 / 3) * 22).toFixed(1)} ${5 + i * 3}`).join('L')}" fill="none" stroke="${s > 0 ? '#f472b6' : '#38bdf8'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join(''),
  daun: '<path d="M8 72C6 30 34 6 74 8c0 42-24 68-66 64z" fill="url(#gf-daun)"/><path d="M8 72C26 48 44 30 66 16M26 52l-2-18M40 38l0-18M30 48l20 2M44 34l18 2" stroke="#14532d" stroke-width="2.500" fill="none" opacity=".55" stroke-linecap="round"/>',
  awan: '<path d="M20 60a17 17 0 0 1 2-34 24 24 0 0 1 45-4 19 19 0 0 1 9 38z" fill="url(#gf-awan)"/>',
  bunga: [0, 72, 144, 216, 288].map(r => `<ellipse cx="40" cy="19" rx="13" ry="17" fill="url(#gf-pink)" transform="rotate(${r} 40 40)"/>`).join('') + '<circle cx="40" cy="40" r="11" fill="url(#gf-kuning)"/>',
  kupu: '<g><path d="M38 42C24 6 2 10 6 30c2 12 16 16 32 12zM38 42C20 44 12 56 20 66c8 6 16-6 18-24z" fill="url(#gf-jingga)"/><path d="M42 42C56 6 78 10 74 30c-2 12-16 16-32 12zM42 42c18 2 26 14 18 24-8 6-16-6-18-24z" fill="url(#gf-kuning)"/></g><path d="M40 30v34M40 32q-6-10-12-12M40 32q6-10 12-12" stroke="#3b1d06" stroke-width="3.500" stroke-linecap="round" fill="none"/>',
  bintang: '<path d="M40 6l10 22 24 3-18 17 5 25-21-12-21 12 5-25L6 31l24-3z" fill="url(#gf-kuning)" stroke="#fff7cc" stroke-width="2" stroke-linejoin="round"/>',
  petir: '<path d="M46 4L14 46h20l-6 30 38-44H44z" fill="url(#gf-kuning)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>',
  perisai: '<path d="M40 5l30 10v24c0 20-14 31-30 37C24 70 10 59 10 39V15z" fill="url(#gf-biru)" stroke="#e0f2fe" stroke-width="4" stroke-linejoin="round"/><path d="M40 24v28M26 38h28" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
  hati: '<path d="M40 70C10 50 6 34 10 23c5-13 23-13 30 1 7-14 25-14 30-1 4 11 0 27-30 47z" fill="url(#gf-merah)"/><ellipse cx="23" cy="26" rx="8" ry="5" fill="#fff" opacity=".5" transform="rotate(-35 23 26)"/>',
  pohon: '<rect x="34" y="48" width="12" height="28" rx="3" fill="#7c4a1e"/><circle cx="24" cy="38" r="18" fill="url(#gf-daun)"/><circle cx="56" cy="38" r="18" fill="url(#gf-daun)"/><circle cx="40" cy="24" r="21" fill="url(#gf-hijau)"/>',
  cemara: '<rect x="35" y="60" width="10" height="16" fill="#7c4a1e"/><path d="M40 2l20 26H20zM40 18l25 28H15zM40 36l30 28H10z" fill="url(#gf-daun)"/>'
};
const simbol_ = (id, x, y, l, lain) => `<use href="#gf-${id}" x="${x}" y="${y}" width="${l}" height="${l}" ${lain || ''}/>`;
(() => {
  const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = `<svg width="0" height="0"><defs>${pusaran_('merah', '#ffb3c0', '#f43f5e', '#9f1239')}${pusaran_('ungu', '#ecd5ff', '#a855f7', '#581c87')}${pusaran_('hijau', '#d9fbb0', '#4ade80', '#15803d')}${pusaran_('biru', '#e0f6ff', '#38bdf8', '#075985')}${pusaran_('pink', '#ffe0ef', '#f472b6', '#be185d')}${pusaran_('kuning', '#fffbd0', '#fcd021', '#d97706')}${pusaran_('jingga', '#ffe3c2', '#fb923c', '#c2410c')}${pusaran_('daun', '#a6e86f', '#3fae4a', '#17692f')}
    ${lurus_('awan', '#ffffff', '#d5e6f7')}${lurus_('pot', '#f58a4b', '#a8380d', 1)}${lurus_('bibir', '#ffa56b', '#c74e17', 1)}${lurus_('batang', '#5fc152', '#1f7a33', 1)}${pusaran_('tanah', '#a8683a', '#6f3f1c', '#43230c')}
    ${Object.keys(SIMBOL_).map(k => `<symbol id="gf-${k}" viewBox="0 0 ${k === 'bakteri' ? 100 : 80} 80">${SIMBOL_[k]}</symbol>`).join('')}</defs></svg>`;
  document.body.append(d);
})();

/* ================= Latar tiap game ================= */
/** benda melayang: [simbol, kiri %, atas %, ukuran px, gerak a/b/c, tundaan, kejernihan] */
const layang_ = list => list.map(([s, x, y, u, g, d, o]) => `<svg class="ly ly-${g}" style="left:${x}%;top:${y}%;width:${u}px;height:${u}px;animation-delay:-${d}s;opacity:${o || 1}" viewBox="0 0 80 80">${simbol_(s, 0, 0, 80)}</svg>`).join('');
const bentang_ = isi => `<svg class="lg-bawah" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${isi}</svg>`;
const deret_ = (s, list) => list.map(p => simbol_(s, p[0], p[1], p[2], p[3] ? `opacity="${p[3]}"` : '')).join('');
const bukitHijau_ = (a, b, d) => `<path d="M0 210Q180 90 400 190T820 160 1200 200V420H0z" fill="${a}"/><path d="M0 290Q240 200 520 280T1200 260V420H0z" fill="${b}"/><path d="M0 360Q300 300 640 350T1200 340V420H0z" fill="${d}"/>`;
const rumput_ = w => `<path d="M0 420V395${Array.from({ length: 60 }, (_, i) => `l${i % 3 ? 7 : 10}-${14 + i * 7 % 16} ${i % 3 ? 13 : 10} ${14 + i * 7 % 16}`).join('')}V420z" fill="${w}"/>`;
const DASAR_LAUT = '<path d="M0 340Q200 280 460 330T900 310 1200 340V420H0z" fill="#e8cf93"/><g stroke-width="16" stroke-linecap="round" fill="none"><path d="M160 350q-20-50 0-90t0-90M210 350q20-40 0-80" stroke="#1f9d6b"/><path d="M960 340v-70m0 20l-36-30m36 40l34-34m-34 0l-14-50" stroke="#ff6f7d"/><path d="M640 340v-50m0 14l-24-22m24 28l24-26" stroke="#c77dff"/></g>';
const LATAR_GAME = {
  labirin: { w: ['#0e5a72', '#04202f'], isi: () => layang_([['sel', 6, 12, 90, 'a', 2, .5], ['eri', 82, 22, 70, 'b', 5, .55], ['gelembung', 70, 70, 120, 'c', 1, .5], ['virus', 4, 66, 70, 'b', 8, .5], ['eri', 88, 82, 60, 'a', 3, .5], ['gelembung', 20, 40, 46, 'c', 6, .6]]) },
  tts: { w: ['#14918a', '#073b43'], isi: () => layang_([['dna', 3, 14, 120, 'b', 2, .55], ['daun', 86, 8, 70, 'a', 4, .5], ['gelembung', 90, 46, 90, 'c', 3, .5], ['sel', 5, 76, 80, 'a', 6, .5], ['dna', 86, 74, 110, 'b', 7, .5]]) },
  lari: { w: ['#c01346', '#3b0416'], isi: () => layang_([['eri', 4, 10, 100, 'b', 1, .75], ['eri', 84, 30, 80, 'a', 4, .65], ['eri', 10, 58, 60, 'c', 7, .6], ['eri', 78, 78, 120, 'b', 3, .7], ['eri', 44, 90, 70, 'a', 9, .5], ['gelembung', 60, 12, 40, 'c', 2, .5]]) },
  kata: { w: ['#6d3bd8', '#f59ac0'], isi: () => layang_([['bintang', 12, 8, 22, 'c', 2, .8], ['bintang', 78, 14, 16, 'c', 4, .8], ['bintang', 40, 5, 14, 'c', 6, .8], ['kupu', 84, 34, 44, 'a', 3], ['kupu', 5, 48, 34, 'b', 6]])
    + bentang_(bukitHijau_('#7b4bd0', '#5a9e4b', '#3b7f3a') + deret_('bunga', [[60, 300, 46], [190, 330, 60], [330, 316, 40], [470, 345, 54], [600, 322, 42], [720, 350, 58], [860, 318, 46], [990, 340, 60], [1110, 310, 44]]) + rumput_('#256b2c')) },
  organ: { w: ['#1580c4', '#0a2f58'], isi: () => '<div class="lg-kotak"></div>' + layang_([['dna', 2, 10, 130, 'b', 2, .5], ['hati', 86, 16, 70, 'a', 4, .55], ['sel', 88, 66, 90, 'c', 3, .45], ['hati', 6, 74, 54, 'a', 7, .45]]) },
  ekosistem: { w: ['#58c3ee', '#d6f3c8'], isi: () => '<div class="lg-surya"></div>' + layang_([['awan', 8, 9, 110, 'b', 2, .95], ['awan', 66, 16, 90, 'b', 9, .9], ['kupu', 80, 42, 36, 'a', 3]])
    + bentang_('<path d="M100 240L300 60 470 220 640 90 860 240z" fill="#8db8cf"/><path d="M300 60l52 48-30-6-22 14-26-16-22 6zM640 90l44 34-26-4-18 12-20-14-20 4z" fill="#fff"/>' + bukitHijau_('#8fcb6a', '#5fae4c', '#3c8a3b') + deret_('cemara', [[80, 170, 80], [160, 190, 60], [930, 150, 90], [1030, 180, 70]]) + deret_('pohon', [[250, 230, 90], [820, 230, 80], [560, 260, 60]]) + rumput_('#2d7431')) },
  memori: { w: ['#d4317f', '#4c0d3c'], isi: () => '<div class="lg-titik"></div>' + layang_([['bunga', 4, 10, 80, 'a', 2, .6], ['dna', 84, 12, 110, 'b', 4, .5], ['kupu', 86, 60, 60, 'c', 3, .6], ['daun', 3, 66, 80, 'b', 6, .5]]) },
  kilat: { w: ['#ff9a3d', '#b52a06'], isi: () => '<div class="lg-sinar"></div>' + layang_([['petir', 5, 14, 70, 'a', 2, .75], ['petir', 84, 24, 56, 'c', 4, .65], ['bintang', 88, 72, 50, 'b', 3, .6], ['petir', 8, 76, 50, 'b', 6, .6]]) },
  pilah: { w: ['#4db5ee', '#e6f8d2'], isi: () => '<div class="lg-surya"></div>' + layang_([['awan', 5, 12, 120, 'b', 3, .95], ['awan', 70, 22, 90, 'b', 10, .9], ['kupu', 12, 44, 34, 'a', 4]]) + bentang_(bukitHijau_('#a6d96f', '#74bf4e', '#4b9a3b') + deret_('pohon', [[70, 200, 110], [980, 190, 120], [840, 230, 70]]) + deret_('bunga', [[280, 340, 34], [420, 356, 28], [700, 350, 32], [860, 344, 30]]) + rumput_('#347f30')) },
  kebun: { w: ['#6fc8f2', '#fdf3cf'], isi: () => '<div class="lg-surya"></div>' + layang_([['awan', 58, 8, 110, 'b', 3, .95], ['awan', 4, 20, 80, 'b', 9, .9], ['kupu', 84, 40, 40, 'a', 4], ['kupu', 6, 56, 30, 'c', 2]])
    + bentang_(bukitHijau_('#a9da79', '#7cc255', '#58a340') + `<g fill="#fff" stroke="#d9c9a8" stroke-width="2">${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 60} 262l16-16 16 16v98h-32z"/>`).join('')}<path d="M0 282h1200v12H0zM0 326h1200v12H0z"/></g>` + deret_('bunga', [[40, 330, 50], [200, 345, 42], [380, 335, 52], [560, 350, 40], [740, 336, 50], [920, 348, 44], [1080, 334, 52]]) + rumput_('#3d8a35')) },
  pertahanan: { w: ['#2a62e6', '#0a1748'], isi: () => '<div class="lg-kotak"></div>' + layang_([['perisai', 4, 10, 80, 'a', 2, .55], ['virus', 84, 14, 90, 'b', 4, .6], ['bakteri', 80, 70, 90, 'c', 3, .5], ['virus', 6, 72, 60, 'b', 7, .5], ['eri', 48, 88, 60, 'a', 5, .4]]) },
  ikan: { w: ['#2ab8e0', '#07386b'], isi: () => layang_([['gelembung', 8, 14, 70, 'c', 2, .6], ['gelembung', 84, 26, 100, 'c', 5, .5], ['gelembung', 22, 52, 40, 'c', 8, .6], ['gelembung', 74, 70, 54, 'c', 3, .5]]) + bentang_(DASAR_LAUT) }
};
/* Rantai Makanan: warna langit dan lanskap mengikuti tempat yang dijelajahi */
const LATAR_TEMPAT = {
  laut: ['#2aa7dc', '#062a5a'], terumbu: ['#2ab8d8', '#075a7a'], sungai: ['#5bc4e8', '#b9ecd8'], kutub: ['#a8d8f5', '#f3fbff'], sabana: ['#ffb35c', '#ffe9a8'], sawah: ['#74cdf4', '#fdf6b8'], hutan: ['#4aa06a', '#c9efb0'], kebun: ['#7ccff2', '#fff1c4'], rumah: ['#8ad3f5', '#ffeccc']
};
function latarGame_(id, tempat){
  const L = LATAR_GAME[id], w = LATAR_TEMPAT[tempat] || L.w, air = /laut|terumbu|karang|lamun/.test(tempat || '');
  const isi = air ? layang_([['gelembung', 10, 20, 60, 'c', 2, .7], ['gelembung', 82, 40, 90, 'c', 5, .6], ['gelembung', 24, 74, 40, 'c', 8, .7], ['gelembung', 70, 84, 54, 'c', 3, .6]]) + bentang_(DASAR_LAUT) : L.isi();
  return `<div class="lg" style="background:linear-gradient(180deg,${w[0]},${w[1]})">${isi}</div>`;
}

/* ================= Sampul di halaman pilih game ================= */
const ubin_ = (x, y, h, w) => `<g transform="translate(${x} ${y})"><rect y="3" width="26" height="26" rx="6" fill="#000" opacity=".25"/><rect width="26" height="26" rx="6" fill="${w || '#fff'}"/><rect x="2" y="2" width="22" height="9" rx="4.500" fill="#fff" opacity=".55"/><text x="13" y="20" text-anchor="middle" font-size="18" font-weight="800" fill="#134e4a">${h}</text></g>`;
const emoji_ = (x, y, u, e) => `<text x="${x}" y="${y}" font-size="${u}" text-anchor="middle">${e}</text>`;
const SAMPUL_ = {
  labirin: '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + [['#6d0f2f', 13], ['#f43f5e', 9], ['#fecdd3', 2]].map(([w, l]) => `<path d="M-5 18H60V52M94-5V40H150M-5 84H40V125M150 125V78H94V96M205 18H180V52M205 100H184" stroke="${w}" stroke-width="${l}"/>`).join('') + '</g>' + simbol_('sel', 60, 50, 38) + muka_(79, 66, .8) + simbol_('virus', 152, 40, 36) + muka_(170, 57, .62, 1) + emoji_(122, 70, 22, '🥕') + emoji_(20, 60, 19, '🍎') + emoji_(170, 108, 19, '🥦'),
  tts: [['S', 35, 44], ['E', 63, 44], ['L', 91, 44], ['A', 119, 44, '#fde68a'], ['M', 147, 44], ['G', 63, 16], ['N', 63, 72], ['R', 119, 16, '#fde68a'], ['K', 119, 72, '#fde68a'], ['A', 119, 100, '#fde68a']].map(k => ubin_(k[1], k[2] - 8, k[0], k[3])).join('') + simbol_('dna', 160, 58, 46, 'opacity=".8"') + simbol_('daun', 4, 80, 34),
  lari: '<path d="M88 28L10 125H190L112 28z" fill="#fb7185"/><path d="M88 28L10 125M112 28L190 125" stroke="#fecdd3" stroke-width="4"/><path d="M97 28L74 125M103 28l23 97" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".8"/>' + simbol_('eri', 6, 8, 36, 'opacity=".8"') + simbol_('eri', 156, 14, 32, 'opacity=".8"') + '<path d="M88 98l-7 14M112 98l7 14" stroke="#9f1239" stroke-width="6" stroke-linecap="round"/><ellipse cx="80" cy="113" rx="8" ry="4.500" fill="#fff"/><ellipse cx="120" cy="113" rx="8" ry="4.500" fill="#fff"/>' + simbol_('eri', 68, 44, 64) + muka_(100, 80, 1.15) + '<g transform="translate(142 74)"><circle r="11" fill="url(#gf-biru)"/><text y="4" font-size="11" font-weight="800" text-anchor="middle" fill="#0c4a6e">O₂</text></g>',
  kata: '<path d="M100 70v55" stroke="url(#gf-batang) #22c55e" stroke-width="8" stroke-linecap="round"/>' + simbol_('daun', 100, 80, 32) + [0, 60, 120, 180, 240].map(r => `<ellipse cx="100" cy="24" rx="15" ry="22" fill="url(#gf-kuning)" transform="rotate(${r} 100 50)"/>`).join('') + '<circle cx="100" cy="50" r="17" fill="url(#gf-jingga)"/>' + muka_(100, 48, .85) + '<ellipse cx="54" cy="104" rx="15" ry="9" fill="url(#gf-kuning)" transform="rotate(-24 54 104)"/>' + ubin_(12, 20, 'D') + ubin_(20, 56, 'N') + ubin_(158, 26, 'A') + simbol_('bintang', 150, 74, 26),
  organ: '<path d="M62 125c0-40 0-54 24-60V52a22 22 0 1 1 28 0v13c24 6 24 20 24 60z" fill="#f9cfa6"/><path d="M62 125c0-40 0-54 24-60l3 60z" fill="#fff" opacity=".18"/><path d="M84 76c-10 8-13 26-10 36 10 2 18-2 20-8V78zM116 76c10 8 13 26 10 36-10 2-18-2-20-8V78z" fill="url(#gf-pink)"/>' + simbol_('hati', 90, 84, 28) + '<path d="M116 98h34M80 26H46" stroke="#fff" stroke-width="3"/><circle cx="116" cy="98" r="4" fill="#0f172a" stroke="#fff" stroke-width="2"/><path d="M88 34c-4-12 6-18 12-15 8-4 17 4 13 14-2 5-22 7-25 1z" fill="url(#gf-pink)"/><rect x="146" y="86" width="48" height="24" rx="12" fill="#fff"/><path d="M157 98h26" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/><rect x="6" y="14" width="44" height="24" rx="12" fill="#fff"/><path d="M16 26h24" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
  ekosistem: '<circle cx="168" cy="24" r="15" fill="url(#gf-kuning)"/><path d="M0 76Q50 40 110 70T200 62V125H0z" fill="#6fbf4f"/><path d="M0 100Q70 76 200 96V125H0z" fill="#3c8a3b"/>' + simbol_('cemara', 4, 36, 46) + simbol_('pohon', 150, 40, 48) + '<g fill="#fff"><circle cx="40" cy="92" r="21" opacity=".92"/><circle cx="100" cy="74" r="21" opacity=".92"/><circle cx="160" cy="96" r="21" opacity=".92"/></g>' + emoji_(40, 102, 28, '🌾') + emoji_(100, 84, 28, '🐸') + emoji_(160, 106, 28, '🦅') + '<path d="M63 86l12-5m-6-3l6 3-4 6M124 80l12 6m-2-6l2 6-7 1" stroke="#7c2d12" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  memori: [[24, 30, -10, 0], [74, 18, 4, 1], [126, 26, 12, 0]].map(([x, y, r, b]) => `<g transform="rotate(${r} ${x + 25} ${y + 36})"><rect x="${x}" y="${y + 4}" width="52" height="74" rx="9" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="52" height="74" rx="9" fill="${b ? '#fff' : '#f9a8d4'}"/>${b ? emoji_(x + 26, y + 48, 30, '🧬') : `<rect x="${x + 5}" y="${y + 5}" width="42" height="64" rx="6" fill="#be185d"/>${simbol_('bunga', x + 10, y + 21, 32)}`}</g>`).join('') + simbol_('bintang', 62, 88, 22) + simbol_('bintang', 118, 92, 16),
  kilat: '<g transform="rotate(-9 78 62)"><rect x="42" y="24" width="66" height="80" rx="12" fill="#fecaca"/></g><g transform="rotate(7 112 60)"><rect x="80" y="24" width="68" height="82" rx="12" fill="#000" opacity=".2"/><rect x="80" y="19" width="68" height="82" rx="12" fill="#fff"/><circle cx="114" cy="60" r="23" fill="#16a34a"/><path d="m103 61 8 8 15-18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="46" cy="64" r="18" fill="#dc2626"/><path d="m39 57 14 14m0-14L39 71" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' + simbol_('petir', 152, 34, 46),
  pilah: '<path d="M0 84Q60 60 120 80T200 74V125H0z" fill="#7cc255"/>' + simbol_('awan', 8, 4, 44) + simbol_('awan', 146, 12, 36) + '<circle cx="100" cy="36" r="27" fill="#fff" opacity=".35"/><circle cx="100" cy="36" r="27" fill="none" stroke="#fff" stroke-width="2.500"/>' + emoji_(100, 48, 34, '🦎') + [16, 74, 132].map((x, i) => `<path d="M${x} 86h52l-7 34H${x + 7}z" fill="${['#f59e0b', '#ef4444', '#3b82f6'][i]}"/><path d="M${x + 4} 98h44M${x + 6} 109h40M${x + 17} 88v31M${x + 35} 88v31" stroke="#fff" stroke-width="2" opacity=".4"/><rect x="${x - 3}" y="80" width="58" height="10" rx="5" fill="${['#fcd34d', '#fca5a5', '#93c5fd'][i]}"/>`).join(''),
  kebun: '<path d="M0 88Q70 66 200 84V125H0z" fill="#58a340"/><circle cx="26" cy="26" r="15" fill="url(#gf-kuning)"/>' + simbol_('awan', 136, 6, 46) + '<path d="M100 88V44" stroke="url(#gf-batang) #22c55e" stroke-width="7" stroke-linecap="round"/>' + simbol_('daun', 101, 52, 30) + `<g transform="translate(200 0) scale(-1 1)">${simbol_('daun', 101, 60, 26)}</g>` + Array.from({ length: 12 }, (_, i) => `<ellipse cx="100" cy="17" rx="6" ry="13" fill="url(#gf-kuning)" transform="rotate(${i * 30} 100 38)"/>`).join('') + '<circle cx="100" cy="38" r="13" fill="#78350f"/><path d="M76 88h48l-7 32H83z" fill="url(#gf-pot)"/><rect x="71" y="80" width="58" height="12" rx="5" fill="url(#gf-bibir)"/>' + simbol_('kupu', 146, 54, 30) + '<path d="M50 60q7 10 0 14-7-4 0-14zM38 80q6 8 0 12-6-4 0-12z" fill="#38bdf8"/>',
  pertahanan: '<g opacity=".25" fill="none" stroke="#fff" stroke-width="2">' + [[20, 20], [60, 90], [140, 20], [180, 100]].map(p => `<path d="M${p[0]} ${p[1] - 18}l16 9v18l-16 9-16-9v-18z"/>`).join('') + '</g>' + simbol_('perisai', 22, 24, 76) + '<path d="M104 58h16m8 0h8" stroke="#fde047" stroke-width="5" stroke-linecap="round"/><path d="M138 58l9-8m-9 8l9 8" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>' + simbol_('virus', 138, 28, 58) + muka_(167, 55, .95, 1) + simbol_('bakteri', 112, 84, 42),
  ikan: '<path d="M0 104Q50 88 110 102T200 98V125H0z" fill="#ecd59a"/><path d="M20 106q-8-14 0-26t0-24M34 108q8-12 0-24" stroke="#22b573" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M178 106V84m0 8l-11-10m11 12l11-12" stroke="#ff6f91" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<g stroke="#5a1c0c" stroke-width="3" stroke-linejoin="round"><path d="M44 56L12 32q6 24 0 48z" fill="#c94720"/><path d="M66 32q20-22 40-12l-6 16z" fill="#c94720"/><path d="M134 34C112 10 62 18 38 56c24 38 74 46 92 24q-14-8-22-22 12-14 26-24z" fill="#f0683a"/></g><path d="M44 62c24 28 66 32 82 17-6-3-11-8-15-14-20 6-46 6-67-3z" fill="#ffd9b0"/><g fill="#ffe3c2"><circle cx="66" cy="44" r="4"/><circle cx="80" cy="34" r="3"/><circle cx="82" cy="54" r="4"/><circle cx="60" cy="58" r="3"/></g><circle cx="108" cy="36" r="9" fill="#fff" stroke="#5a1c0c" stroke-width="2"/><circle cx="110" cy="37" r="5" fill="#180f22"/><circle cx="108" cy="34" r="2" fill="#fff"/>'
    + [[146, 44, 1], [170, 60, .8], [152, 76, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#7a3300" stroke-width="2" stroke-linejoin="round"><path d="M4 0L-8-8v16z" fill="#e06a10"/><ellipse cx="14" rx="14" ry="9" fill="#ffb52e"/><path d="M12-8q4 8 0 16" stroke="#fff" stroke-width="4" fill="none"/><circle cx="22" cy="-2" r="2" fill="#180f22" stroke="none"/></g>`).join('') + '<g fill="none" stroke="#fff" stroke-width="2" opacity=".8"><circle cx="140" cy="18" r="5"/><circle cx="154" cy="8" r="3"/></g>'
};
const sampul_ = id => `<svg viewBox="0 0 200 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SAMPUL_[id]}</svg>`;

/* ================= Efek di halaman ================= */
const tenang_ = () => !!(TENANG && TENANG.matches);
const zumLayar_ = () => +document.body.style.zoom || 1;
/** percikan dan tulisan melayang dari tengah elemen el (atau titik {x, y}) */
function letup_(el, teks, warna){
  if (!el || tenang_()) return;
  const k = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: el.x, top: el.y, width: 0, height: 0 }, z = zumLayar_(), x = (k.left + k.width / 2) / z, y = (k.top + k.height / 2) / z;
  const w = document.createElement('div'); w.className = 'fx-game'; w.style.left = x + 'px'; w.style.top = y + 'px'; w.setAttribute('aria-hidden', 'true');
  (warna ? [warna, '#ffffff'] : ['#fde047', '#4ade80', '#f472b6', '#38bdf8', '#ffffff']).concat(Array(11).fill(0)).forEach((_, i, a) => {
    const b = document.createElement('i'), h = i / a.length * 6.28 + Math.random() * .5, j = 46 + Math.random() * 60; b.style.background = warna ? (i % 2 ? warna : '#fff') : a[i % 5]; if (i % 3 === 0) b.style.borderRadius = '3px'; w.append(b);
    b.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(h) * j}px,${Math.sin(h) * j - 14}px) scale(1) rotate(200deg)`, opacity: 1, offset: .6 }, { transform: `translate(${Math.cos(h) * j * 1.15}px,${Math.sin(h) * j + 34}px) scale(.2) rotate(360deg)`, opacity: 0 }], { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' });
  });
  if (teks) { const b = document.createElement('b'); b.textContent = teks; w.append(b); b.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 }, { transform: 'translate(-50%,-110%) scale(1.15)', opacity: 1, offset: .25 }, { transform: 'translate(-50%,-240%) scale(1)', opacity: 0 }], { duration: 1100, fill: 'forwards', easing: 'ease-out' }); }
  document.body.append(w); setTimeout(() => w.remove(), 1150);
}
/** layar bergetar sebentar saat salah */
function getar_(el){ if (el && !tenang_()) el.animate([0, -8, 7, -5, 3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320 }); }
/** kartu yang baru dijawab meluncur keluar layar */
function lempar_(el, kanan, tepat){
  if (!el || tenang_()) return; const k = el.getBoundingClientRect(), z = zumLayar_(), g = el.cloneNode(true); g.removeAttribute('id'); g.setAttribute('aria-hidden', 'true'); g.classList.add('lempar', tepat ? 'ok' : 'no');
  g.style.cssText = `position:fixed;left:${k.left / z}px;top:${k.top / z}px;width:${k.width / z}px;height:${k.height / z}px;margin:0;z-index:60;pointer-events:none`; document.body.append(g);
  g.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${kanan ? 90 : -90}%,-6%) rotate(${kanan ? 18 : -18}deg)`, opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => g.remove(), 390);
}
