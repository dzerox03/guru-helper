/* Service worker Kelas Bu Eka: aplikasi bisa dipasang, dibuka saat sinyal lemah,
   dan memeriksa tugas/nilai baru secara berkala (jika browser mengizinkan). */
const VERSI = 'kbe-v32';
const INTI = ['./', './index.html', './lab.js?v=5', './lab-sma.js?v=2', './tts-soal.js?v=2', './lari-soal.js?v=2', './kisi-soal.js?v=1', './rantai-soal.js?v=1', './imun-soal.js?v=1', './imun.js?v=4', './ikan-soal.js?v=2', './ikan.js?v=4', './grafis.js?v=2', './suara.js?v=2', './kebun-soal.js?v=1', './organ.js?v=4', './logo-bu-eka.jpg', './ikon-bu-eka.png', './bu-eka.webp', './bu-eka-stiker.webp', './ikon-192.png', './manifest.webmanifest'];
const CDN = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const CDN_INTI = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js']; // sama dengan di index.html
const CFG = 'kbe-cfg';
const GAMBAR = 'kbe-gambar'; // gambar Pasang Organ: disimpan sekali, tidak ikut terhapus saat VERSI naik (ganti ?v= bila gambarnya berubah)
const TUNGGU = 4000; // milidetik menunggu halaman terbaru sebelum memakai salinan di perangkat

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI).then(() => Promise.allSettled(CDN_INTI.map(u => c.add(u))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI && k !== CFG && k !== GAMBAR).map(k => pindahCDN(k).catch(() => {}).then(() => caches.delete(k)))))
    .then(() => self.clients.claim()));
});
// huruf dan pustaka dari simpanan lama tetap dipakai, supaya aplikasi bisa dibuka tanpa sinyal sesudah pembaruan
async function pindahCDN(k) {
  const lama = await caches.open(k), baru = await caches.open(VERSI);
  for (const r of await lama.keys())
    if (CDN.indexOf(new URL(r.url).hostname) >= 0 && !await baru.match(r)) await baru.put(r, await lama.match(r));
}
// halaman utama: yang terbaru bila cepat sampai, salinan di perangkat bila sinyal lambat atau putus
async function halaman(baru) {
  const lama = await caches.match('./index.html');
  if (!lama) return baru;
  return Promise.race([
    baru.then(res => res.status >= 500 ? lama : res, () => lama),
    new Promise(ok => setTimeout(() => ok(lama), TUNGGU))
  ]);
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Data (Supabase, Google) tidak pernah disimpan di cache
  if (u.origin === self.location.origin) {
    if (r.mode === 'navigate') {
      const akar = new URL('./', self.registration.scope).pathname;
      if (u.pathname !== akar && u.pathname !== akar + 'index.html') return;
      // salinan disimpan utuh dulu, baru halamannya diserahkan
      const baru = fetch(r).then(async res => {
        if (res.ok && !res.redirected) { const c = res.clone(); await caches.open(VERSI).then(x => x.put('./index.html', c)).catch(() => {}); }
        return res;
      });
      e.waitUntil(baru.catch(() => {}));
      e.respondWith(halaman(baru));
      return;
    }
    if (u.pathname.indexOf('/organ/') >= 0) {
      e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
        if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(GAMBAR).then(x => x.put(r, c)).catch(() => {})); } return res;
      })));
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
  (d.Tanya || []).filter(q => q.milik && q.jawaban).forEach(q => {
    out.push({ key: 'tj:' + q.id, judul: 'Bu Eka menjawab pertanyaanmu', isi: q.isi, tab: q.sumber });
    (q.balasan || []).filter(b => b.guru).forEach(b => out.push({ key: 'tr:' + b.id, judul: 'Bu Eka membalasmu', isi: b.isi, tab: q.sumber }));
  });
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
