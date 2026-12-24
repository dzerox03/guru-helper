/* Service worker Kelas Bu Eka: aplikasi bisa dipasang, dibuka saat sinyal lemah,
   dan memeriksa tugas/nilai baru secara berkala (jika browser mengizinkan). */
const VERSI = 'kbe-v4';
const INTI = ['./', './index.html', './lab.js?v=3', './lab-sma.js?v=2', './logo-bu-eka.jpg', './ikon-bu-eka.png', './bu-eka.webp', './bu-eka-stiker.webp', './ikon-192.png', './manifest.webmanifest'];
const CDN = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const CFG = 'kbe-cfg';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI && k !== CFG).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Data (Supabase, Google) tidak pernah disimpan di cache
  if (u.origin === self.location.origin) {
    if (r.mode === 'navigate') {
      // halaman: coba jaringan dulu, jika gagal pakai salinan terakhir
      e.respondWith(fetch(r).then(res => {
        const c = res.clone(); caches.open(VERSI).then(x => x.put('./index.html', c)); return res;
      }).catch(() => caches.match('./index.html')));
      return;
    }
    e.respondWith(caches.match(r).then(hit => {
      const baru = fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(VERSI).then(x => x.put(r, c)); } return res; });
      return hit || baru;
    }));
    return;
  }
  if (CDN.indexOf(u.hostname) >= 0) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
      const c = res.clone(); caches.open(VERSI).then(x => x.put(r, c)); return res;
    })));
  }
});

/* ---------- Notifikasi ---------- */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const tujuan = (e.notification.data && e.notification.data.tab) || 'beranda';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { c.postMessage({ buka: tujuan }); return c.focus(); }
    return self.clients.openWindow('./#' + tujuan);
  }));
});

async function bacaCfg(k) {
  const c = await caches.open(CFG); const r = await c.match('./__' + k);
  return r ? r.json() : null;
}
async function tulisCfg(k, v) {
  const c = await caches.open(CFG);
  await c.put('./__' + k, new Response(JSON.stringify(v), { headers: { 'Content-Type': 'application/json' } }));
}

// Sama dengan itemNotif_() di aplikasi: tugas baru, tenggat < 24 jam, nilai baru, pengumuman baru, jawaban Bu Eka
function hitung(d) {
  const kumpul = {}; (d.Kumpul || []).forEach(k => { kumpul[k.idTugas] = k; });
  const out = [], kini = Date.now();
  (d.Tugas || []).forEach(t => {
    if (t.jenis === 'latihan') { out.push({ key: 'lb:' + t.id, judul: 'Latihan baru', isi: t.judul, tab: 'materi' }); return; }
    out.push({ key: 'tb:' + t.id, judul: 'Tugas baru', isi: t.judul, tab: 'tugas' });
    const k = kumpul[t.id], sisa = new Date(t.tenggat) - kini;
    if (t.jenis !== 'kelas' && !k && sisa > 0 && sisa < 864e5)
      out.push({ key: 'tg:' + t.id, judul: 'Tenggat kurang dari 24 jam', isi: t.judul, tab: 'tugas' });
    if (k && (k.nilai !== '' && k.nilai != null)) out.push({ key: 'nl:' + t.id + ':' + k.nilai, judul: 'Nilai keluar: ' + k.nilai, isi: t.judul, tab: 'nilai' });
  });
  (d.Pengumuman || []).forEach(p => out.push({ key: 'pg:' + p.id, judul: 'Pengumuman', isi: p.judul, tab: 'beranda' }));
  (d.Tanya || []).filter(q => q.milik && q.jawaban).forEach(q => out.push({ key: 'tj:' + q.id, judul: 'Bu Eka menjawab pertanyaanmu', isi: q.isi, tab: q.sumber }));
  return out;
}

async function cekBaru() {
  const cfg = await bacaCfg('akun');
  if (!cfg || !cfg.token) return;
  const ambil = fn => fetch(cfg.url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: cfg.key, Authorization: 'Bearer ' + cfg.key },
    body: JSON.stringify({ p_token: cfg.token })
  });
  const [res, tj] = await Promise.all([ambil('data_siswa'), ambil('data_tanya').catch(() => null)]);
  if (!res.ok) return;
  const data = await res.json();
  data.Tanya = tj && tj.ok ? await tj.json() : []; // fungsi data_tanya mungkin belum ada di database
  const items = hitung(data);
  const kirim = await bacaCfg('terkirim');
  const sudah = new Set(kirim || []);
  const baru = kirim ? items.filter(i => !sudah.has(i.key)) : []; // pertama kali: tandai saja, jangan banjiri
  items.forEach(i => sudah.add(i.key));
  await tulisCfg('terkirim', Array.from(sudah).slice(-600));
  for (const i of baru.slice(0, 4))
    await self.registration.showNotification(i.judul, { body: i.isi, tag: i.key, icon: 'ikon-192.png', badge: 'ikon-192.png', data: { tab: i.tab } });
}
self.addEventListener('periodicsync', e => { if (e.tag === 'cek-tugas') e.waitUntil(cekBaru().catch(() => {})); });
self.addEventListener('message', e => { if (e.data === 'cek') e.waitUntil(cekBaru().catch(() => {})); });
