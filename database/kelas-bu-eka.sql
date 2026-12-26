-- =====================================================================
--  KELAS BU EKA: seluruh database dalam satu file
--
--  Cara pakai: Supabase > SQL Editor > New query > tempel SEMUA isi file
--  ini > Run. Aman dijalankan ulang kapan saja: siswa, nilai, presensi,
--  kata sandi, dan data lain yang sudah ada tidak dihapus atau diubah.
--
--  File ini menggantikan schema.sql, siswa-online.sql, wali-kelas.sql,
--  tanya-bu-eka.sql, laporan-tukin.sql, dan perbaikan-5-10.sql. Jangan
--  jalankan lagi keenam file lama itu sesudah file ini.
-- =====================================================================
begin;

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
--  Tabel
-- ---------------------------------------------------------------------
create table if not exists public.guru (
  id             uuid primary key default gen_random_uuid(),
  username       text not null unique,
  nama           text not null,
  email          text not null default '',
  hash           text not null,
  komentar_cepat jsonb
);

create table if not exists public.kelas (
  id       uuid primary key default gen_random_uuid(),
  nama     text not null,
  id_guru  uuid not null references public.guru(id) on delete cascade,
  mapel    text not null default '',
  kkm      numeric not null default 75,
  bobot    jsonb not null default '{}'::jsonb
);

create table if not exists public.siswa (
  id        uuid primary key default gen_random_uuid(),
  nis       text not null unique,
  nama      text not null,
  id_kelas  uuid not null references public.kelas(id) on delete restrict,
  hash      text not null
);

create table if not exists public.tugas (
  id             uuid primary key default gen_random_uuid(),
  id_kelas       uuid not null references public.kelas(id) on delete cascade,
  judul          text not null,
  deskripsi      text not null default '',
  tenggat        timestamptz not null,
  dibuat         timestamptz not null default now(),
  jenis          text not null default 'unggah' check (jenis in ('unggah', 'kelas')),
  kategori       text not null default 'Tugas' check (kategori in ('Tugas', 'UH', 'PTS', 'PAS')),
  lampiran_path  text not null default '',
  lampiran_nama  text not null default '',
  tautan         text not null default ''
);

create table if not exists public.kumpul (
  id         uuid primary key default gen_random_uuid(),
  id_tugas   uuid not null references public.tugas(id) on delete cascade,
  id_siswa   uuid not null references public.siswa(id) on delete cascade,
  file_path  text not null default '',
  nama_file  text not null default '',
  waktu      timestamptz not null default now(),
  nilai      numeric check (nilai between 0 and 100),
  komentar   text not null default '',
  remedial   numeric check (remedial between 0 and 100),
  unique (id_tugas, id_siswa)
);

create table if not exists public.pertemuan (
  id        uuid primary key default gen_random_uuid(),
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  tanggal   date not null,
  jam_ke    text not null default '',
  materi    text not null default '',
  catatan   text not null default '',
  unique (id_kelas, tanggal)
);

-- Hanya Izin/Sakit/Alpa yang disimpan; siswa tanpa catatan = Hadir
create table if not exists public.absen (
  id        uuid primary key default gen_random_uuid(),
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  tanggal   date not null,
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  status    text not null check (status in ('I', 'S', 'A')),
  ket       text not null default '',
  unique (id_kelas, tanggal, id_siswa)
);

create table if not exists public.jadwal (
  id        uuid primary key default gen_random_uuid(),
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  hari      smallint not null check (hari between 1 and 7),   -- 1 = Senin ... 7 = Minggu
  mulai     time not null,
  selesai   time not null,
  jam_ke    text not null default '',
  ruang     text not null default '',
  catatan   text not null default '',
  check (selesai > mulai)
);

create table if not exists public.pengumuman (
  id        uuid primary key default gen_random_uuid(),
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  judul     text not null,
  isi       text not null default '',
  dibuat    timestamptz not null default now(),
  sematkan  boolean not null default false
);

-- Soal kuis pilihan ganda (kunci = indeks pilihan yang benar, mulai 0)
create table if not exists public.soal (
  id          uuid primary key default gen_random_uuid(),
  id_tugas    uuid not null references public.tugas(id) on delete cascade,
  nomor       int not null,
  pertanyaan  text not null,
  pilihan     jsonb not null,
  kunci       int not null
);

create table if not exists public.materi (
  id         uuid primary key default gen_random_uuid(),
  id_guru    uuid not null references public.guru(id) on delete cascade,
  judul      text not null,
  deskripsi  text not null default '',
  kelas      uuid[] not null default '{}',
  file_path  text not null default '',
  file_nama  text not null default '',
  tautan     text not null default '',
  dibuat     timestamptz not null default now()
);

create table if not exists public.sikap (
  id        uuid primary key default gen_random_uuid(),
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  tanggal   date not null,
  jenis     text not null check (jenis in ('positif', 'perlu')),
  aspek     text not null default '',
  catatan   text not null default ''
);

create table if not exists public.gagal_login (
  kunci   text primary key,
  jumlah  int not null default 0,
  sampai  timestamptz
);

create table if not exists public.sesi (
  token       text primary key,
  peran       text not null,
  id_user     uuid not null,
  kadaluarsa  timestamptz not null
);

create index if not exists kelas_guru_idx     on public.kelas(id_guru);
create index if not exists siswa_kelas_idx    on public.siswa(id_kelas);
create index if not exists tugas_kelas_idx    on public.tugas(id_kelas);
create index if not exists kumpul_siswa_idx   on public.kumpul(id_siswa);
create index if not exists absen_siswa_idx    on public.absen(id_siswa);
create index if not exists sesi_user_idx      on public.sesi(id_user);
create index if not exists jadwal_kelas_idx    on public.jadwal(id_kelas);
create index if not exists pengumuman_kelas_idx on public.pengumuman(id_kelas);
create index if not exists soal_tugas_idx      on public.soal(id_tugas);
create index if not exists materi_guru_idx     on public.materi(id_guru);
create index if not exists sikap_kelas_idx     on public.sikap(id_kelas);

-- ---------------------------------------------------------------------
--  Keamanan: tabel TIDAK bisa dibaca/diubah langsung lewat API.
--  Semua akses lewat fungsi di bawah yang memeriksa token login.
-- ---------------------------------------------------------------------
alter table public.guru      enable row level security;
alter table public.kelas     enable row level security;
alter table public.siswa     enable row level security;
alter table public.tugas     enable row level security;
alter table public.kumpul    enable row level security;
alter table public.pertemuan enable row level security;
alter table public.absen     enable row level security;
alter table public.sesi      enable row level security;
alter table public.jadwal    enable row level security;
alter table public.pengumuman enable row level security;
alter table public.soal      enable row level security;
alter table public.materi    enable row level security;
alter table public.sikap     enable row level security;
alter table public.gagal_login enable row level security;

-- game biologi: skor terbaik per siswa, dan soal game buatan guru per kelas
create table if not exists public.skor_game (
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  game      text not null,
  terbaik   int not null default 0,
  kali      int not null default 0,
  terakhir  timestamptz not null default now(),
  primary key (id_siswa, game)
);
create table if not exists public.soal_game (
  id_kelas  uuid primary key references public.kelas(id) on delete cascade,
  soal      jsonb not null default '[]'::jsonb
);
alter table public.kelas add column if not exists papan_skor boolean not null default true;
alter table public.skor_game enable row level security;
alter table public.soal_game enable row level security;
-- pekerjaan Lab Virtual (data, jawaban, kesimpulan) per siswa; ubah = waktu simpan terakhir dalam milidetik
create table if not exists public.lab_kerja (
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  praktikum text not null,
  isi       jsonb not null,
  ubah      bigint not null,
  primary key (id_siswa, praktikum)
);
alter table public.lab_kerja enable row level security;
-- praktikum Lab Virtual yang tampil bagi siswa kelas ini: null = semua, [] = tidak ada, selain itu daftar kodenya
alter table public.kelas add column if not exists lab jsonb;
revoke all on public.skor_game, public.soal_game from public, anon, authenticated;
revoke all on public.guru, public.kelas, public.siswa, public.tugas, public.kumpul,
              public.pertemuan, public.absen, public.sesi, public.jadwal, public.pengumuman,
              public.soal, public.materi, public.sikap, public.gagal_login from anon, authenticated;

-- ---------------------------------------------------------------------
--  Penyimpanan file (batas 10 MB per file)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('tugas', 'tugas', false, 10485760),
       ('lampiran', 'lampiran', true, 10485760)
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit;

-- ---------------------------------------------------------------------
--  Fungsi bantu (internal)
-- ---------------------------------------------------------------------
create or replace function public._sesi(p_token text, p_peran text default null)
returns public.sesi language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi;
begin
  select * into s from public.sesi where token = coalesce(p_token, '') and kadaluarsa > now();
  if not found then raise exception 'SESI_HABIS'; end if;
  if p_peran is not null and s.peran <> p_peran then raise exception 'Akses ditolak.'; end if;
  return s;
end $$;

alter table public.guru   add column if not exists demo boolean not null default false;
-- akun demo: guru dengan guru.demo = true, dan siswa di kelas milik guru demo
create or replace function public._demo(s public.sesi)
returns boolean language sql stable security definer set search_path = public as $$
  select case when s.peran = 'guru' then exists (select 1 from public.guru g where g.id = s.id_user and g.demo)
    else exists (select 1 from public.siswa x join public.kelas k on k.id = x.id_kelas join public.guru g on g.id = k.id_guru
                  where x.id = s.id_user and g.demo) end
$$;
create or replace function public._tolak_demo(s public.sesi)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public._demo(s) then raise exception 'Fitur ini dinonaktifkan di akun demo.'; end if;
end $$;

create or replace function public._cek_kelas(p_guru uuid, p_kelas uuid)
returns public.kelas language plpgsql security definer set search_path = public, extensions as $$
declare k public.kelas;
begin
  select * into k from public.kelas where id = p_kelas and id_guru = p_guru;
  if not found then raise exception 'Kelas tidak ditemukan.'; end if;
  return k;
end $$;

create or replace function public._cek_tugas(p_guru uuid, p_tugas uuid)
returns public.tugas language plpgsql security definer set search_path = public, extensions as $$
declare t public.tugas;
begin
  select tg.* into t from public.tugas tg join public.kelas k on k.id = tg.id_kelas
   where tg.id = p_tugas and k.id_guru = p_guru;
  if not found then raise exception 'Tugas tidak ditemukan.'; end if;
  return t;
end $$;

create or replace function public._nilai(p text)
returns numeric language plpgsql immutable as $$
declare v text := replace(trim(coalesce(p, '')), ',', '.');
begin
  if v = '' then return null; end if;
  if v !~ '^\d+(\.\d+)?$' or v::numeric > 100 then raise exception 'Nilai harus angka 0–100.'; end if;
  return v::numeric;
end $$;

create or replace function public._iso(t timestamptz)
returns text language sql immutable as $$
  select to_char(t at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
$$;

create or replace function public._num(n numeric)
returns text language sql immutable as $$ select coalesce(trim_scale(n)::text, '') $$;

create or replace function public._hash(p text)
returns text language sql volatile set search_path = public, extensions as $$
  select extensions.crypt(p, extensions.gen_salt('bf'))
$$;

create or replace function public._cocok(p text, h text)
returns boolean language sql stable set search_path = public, extensions as $$
  select h is not null and extensions.crypt(coalesce(p, ''), h) = h
$$;

-- Semester: Ganjil = Juli–Desember (kode "2026-1"), Genap = Januari–Juni (kode "2026-2" untuk 2026/2027)
create or replace function public._semester_dari(d date)
returns text language sql immutable as $$
  select case when extract(month from d) >= 7 then extract(year from d)::int || '-1'
              else (extract(year from d)::int - 1) || '-2' end
$$;
create or replace function public._semester_kini()
returns text language sql stable as $$ select public._semester_dari((now() at time zone 'Asia/Jakarta')::date) $$;

-- Riwayat kelas: siswa berada di id_kelas sampai dengan semester "sampai", lalu pindah.
create table if not exists public.riwayat_kelas (
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  sampai    text not null check (sampai ~ '^\d{4}-[12]$'),
  primary key (id_siswa, sampai)
);
create index if not exists riwayat_kelas_idx on public.riwayat_kelas(id_kelas);
alter table public.riwayat_kelas enable row level security;

-- Dua mapel atau lebih di kelas yang sama: tiap mapel tambahan adalah baris kelas sendiri yang menunjuk kelas utamanya (induk).
-- Siswa, pengumuman, sikap, game, dan wali kelas selalu di kelas utama; tugas, presensi, jadwal, KKM, dan bobot per mapel.
alter table public.kelas add column if not exists induk uuid references public.kelas(id) on delete cascade;
create index if not exists kelas_induk_idx on public.kelas(induk);
create or replace function public._induk(p_kelas uuid)
returns uuid language sql stable security definer set search_path = public as $$
  select coalesce(induk, id) from public.kelas where id = p_kelas
$$;

-- kelas siswa pada satu semester: catatan pertama yang mencakup semester itu, atau kelasnya sekarang
create or replace function public._kelas_pada(p_siswa uuid, p_semester text)
returns uuid language sql stable security definer set search_path = public as $$
  select coalesce((select r.id_kelas from public.riwayat_kelas r where r.id_siswa = p_siswa and r.sampai >= p_semester order by r.sampai limit 1),
                  (select x.id_kelas from public.siswa x where x.id = p_siswa))
$$;
-- siswa yang sekarang atau pernah di kelas ini
create or replace function public._siswa_di(p_kelas uuid, p_siswa uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.siswa where id = p_siswa and id_kelas = public._induk(p_kelas))
      or exists (select 1 from public.riwayat_kelas where id_siswa = p_siswa and id_kelas = public._induk(p_kelas))
$$;

-- _skor ada di bagian Kuis, sesudah kolom jenis soal dibuat


-- ---------------------------------------------------------------------
--  Kolom tambahan (aman dijalankan ulang)
-- ---------------------------------------------------------------------
alter table public.siswa  add column if not exists wajib_ganti boolean not null default true;
alter table public.kumpul add column if not exists jawaban jsonb;
alter table public.absen  add column if not exists bukti text not null default '';
alter table public.jadwal add column if not exists semester text not null default '';
update public.jadwal set semester = public._semester_kini() where semester = '';
alter table public.materi add column if not exists kartu jsonb not null default '[]'::jsonb;
alter table public.siswa  add column if not exists avatar text not null default '';
alter table public.siswa  add column if not exists foto text not null default '';
alter table public.guru   add column if not exists avatar text not null default '';
alter table public.guru   add column if not exists foto text not null default '';
alter table public.tugas drop constraint if exists tugas_jenis_check;
alter table public.tugas add constraint tugas_jenis_check check (jenis in ('unggah', 'kelas', 'kuis', 'latihan'));
-- [baru: kolom]
-- mode ujian: durasi = batas waktu pengerjaan dalam menit (0 = tanpa batas), pantau = catat siswa yang keluar dari halaman kuis
alter table public.tugas add column if not exists durasi int not null default 0;
alter table public.tugas add column if not exists pantau boolean not null default false;
-- kuis remedial: hanya untuk siswa yang nilainya di bawah KKM pada tugas asal
alter table public.tugas add column if not exists remedial_dari uuid references public.tugas(id) on delete cascade;
create index if not exists tugas_remedial_idx on public.tugas(remedial_dari) where remedial_dari is not null;
-- jenis soal: pg (pilihan ganda), bs (benar/salah), ganda (jawaban lebih dari satu), isian, jodoh (menjodohkan), esai (dinilai guru).
-- kunci dipakai pg dan bs, selain itu -1. jawab: ganda = [indeks benar], isian = [jawaban yang diterima], jodoh = pasangan tiap baris pilihan.
alter table public.soal add column if not exists jenis text not null default 'pg';
alter table public.soal add column if not exists gambar text not null default '';
alter table public.soal add column if not exists jawab jsonb not null default '[]'::jsonb;

create table if not exists public.bank_soal (
  id          uuid primary key default gen_random_uuid(),
  id_guru     uuid not null references public.guru(id) on delete cascade,
  topik       text not null default '',
  jenis       text not null default 'pg',
  pertanyaan  text not null,
  pilihan     jsonb not null,
  kunci       int not null,
  jawab       jsonb not null default '[]'::jsonb,
  gambar      text not null default '',
  tanda       text not null,
  dibuat      timestamptz not null default now(),
  unique (id_guru, tanda)
);
-- gambar kecil (data URL) dengan nama = sidik isinya, dimuat terpisah supaya data utama tetap ringan
create table if not exists public.gambar_soal (
  id_guru  uuid not null references public.guru(id) on delete cascade,
  id       text not null,
  data     text not null,
  dibuat   timestamptz not null default now(),
  primary key (id_guru, id)
);
-- izin mengerjakan kuis sesudah tenggat
create table if not exists public.kuis_susulan (
  id_tugas  uuid not null references public.tugas(id) on delete cascade,
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  sampai    timestamptz not null,
  primary key (id_tugas, id_siswa)
);
alter table public.kuis_susulan enable row level security;
revoke all on public.kuis_susulan from public, anon, authenticated;
-- pengerjaan kuis mode ujian: waktu mulai, jawaban sementara, dan catatan keluar halaman
create table if not exists public.kuis_mulai (
  id_tugas  uuid not null references public.tugas(id) on delete cascade,
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  mulai     timestamptz not null default now(),
  jawaban   jsonb,
  keluar    int not null default 0,
  detik     int not null default 0,
  primary key (id_tugas, id_siswa)
);
alter table public.bank_soal   enable row level security;
alter table public.gambar_soal enable row level security;
alter table public.kuis_mulai  enable row level security;
revoke all on public.bank_soal, public.gambar_soal, public.kuis_mulai from public, anon, authenticated;
-- tugas kelompok: [{"nama": "Kelompok 1", "anggota": ["<id siswa>"]}]. kumpul.oleh = siswa yang mengirim file untuk kelompoknya
alter table public.tugas  add column if not exists kelompok jsonb;
alter table public.kumpul add column if not exists oleh uuid references public.siswa(id) on delete set null;
-- rubrik: [{"id": "a", "nama": "Ketelitian", "bobot": 2}]. kumpul.rubrik = {"a": 3}, skor 1 sampai 4 tiap kriteria
alter table public.tugas  add column if not exists rubrik jsonb;
alter table public.kumpul add column if not exists rubrik jsonb;
-- kirim ulang tugas yang sudah dinilai. minta = menunggu guru, izin = siswa boleh mengirim file baru, tolak = ditolak,
-- terkirim = file baru belum dinilai (nilai lama masih berlaku), selesai = file baru sudah dinilai
create table if not exists public.kirim_ulang (
  id_tugas  uuid not null references public.tugas(id) on delete cascade,
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  status    text not null check (status in ('minta', 'izin', 'tolak', 'terkirim', 'selesai')),
  alasan    text not null default '',
  dibuat    timestamptz not null default now(),
  catatan   text not null default '',
  dijawab   timestamptz,
  dikirim   timestamptz,
  primary key (id_tugas, id_siswa)
);
alter table public.kirim_ulang enable row level security;
revoke all on public.kirim_ulang from public, anon, authenticated;
-- rekap kehadiran satu semester yang diketik guru: isi = {"<id siswa>": {"I": 1, "S": 2, "A": 0}}
create table if not exists public.rekap_manual (
  id_kelas   uuid not null references public.kelas(id) on delete cascade,
  semester   text not null check (semester ~ '^\d{4}-[12]$'),
  pertemuan  int not null check (pertemuan between 1 and 999),
  isi        jsonb not null default '{}'::jsonb,
  primary key (id_kelas, semester)
);
alter table public.rekap_manual enable row level security;
revoke all on public.rekap_manual from public, anon, authenticated;
-- kunci ujian: siswa yang keluar halaman sebanyak batas_keluar kali tidak bisa melanjutkan sampai dibuka guru (0 = hanya dicatat).
-- dibuka = jumlah keluar saat terakhir kali dibuka guru, jadi hitungannya mulai lagi dari situ
alter table public.tugas add column if not exists batas_keluar int not null default 0;
-- kategori nilai: Harian dan Kuis menyusul Tugas, UH, PTS, PAS
alter table public.tugas drop constraint if exists tugas_kategori_check;
alter table public.tugas add constraint tugas_kategori_check check (kategori in ('Harian', 'Tugas', 'Kuis', 'UH', 'PTS', 'PAS'));
alter table public.kuis_mulai add column if not exists terkunci boolean not null default false;
alter table public.kuis_mulai add column if not exists dibuka int not null default 0;
alter table public.kuis_mulai add column if not exists terakhir_keluar timestamptz;
-- soal esai (soal.jenis = 'esai', jawab = [contoh jawaban atau pedoman]) dinilai guru: {"<id soal>": 0 sampai 100}
alter table public.kumpul add column if not exists skor_esai jsonb;
-- [akhir: kolom]

-- ---------------------------------------------------------------------
--  Login & akun
-- ---------------------------------------------------------------------
-- Perangkat yang pernah berhasil masuk punya hitungan salah sandi sendiri, jadi tidak
-- ikut terkunci oleh percobaan dari perangkat lain.
create table if not exists public.perangkat (
  id_user   uuid not null,
  sidik     text not null,
  terakhir  timestamptz not null default now(),
  primary key (id_user, sidik)
);
alter table public.perangkat enable row level security;
revoke all on public.perangkat from public, anon, authenticated;

create or replace function public._sidik(p text)
returns text language sql immutable as $$
  select case when p ~ '^[0-9a-f]{32}$' then encode(sha256(convert_to(p, 'UTF8')), 'hex') end
$$;
create or replace function public._catat_perangkat(p_user uuid, p_sidik text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_sidik is null then return; end if;
  insert into public.perangkat values (p_user, p_sidik, now()) on conflict (id_user, sidik) do update set terakhir = now();
  -- cukup 10 perangkat terakhir per akun
  delete from public.perangkat p where p.id_user = p_user and p.sidik not in
    (select x.sidik from public.perangkat x where x.id_user = p_user order by x.terakhir desc limit 10);
end $$;

-- dipanggil sekali oleh perangkat yang sudah masuk sebelum perbaikan ini
create or replace function public.kenali_perangkat(p_token text, p_perangkat text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  perform public._catat_perangkat(s.id_user, public._sidik(p_perangkat));
  return true;
end $$;

drop function if exists public.login(text, text, text);
create or replace function public.login(p_peran text, p_user text, p_sandi text, p_perangkat text default '')
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare g public.guru; s public.siswa; k public.kelas; t text; ok boolean := false; gl public.gagal_login; v_id uuid;
        v_sidik text := public._sidik(p_perangkat);
        v_kunci text := coalesce(p_peran, '') || ':' || lower(trim(coalesce(p_user, '')));
begin
  delete from public.sesi where kadaluarsa < now();
  if p_peran = 'guru' then
    -- huruf besar dan kecil dianggap sama; ejaan yang persis didahulukan bila ada dua akun yang mirip
    select * into g from public.guru where lower(username) = lower(trim(coalesce(p_user, '')))
     order by username = trim(p_user) desc, username limit 1;
    v_id := g.id;
  else
    select * into s from public.siswa where nis = trim(coalesce(p_user, '')); v_id := s.id;
  end if;
  if exists (select 1 from public.perangkat where id_user = v_id and sidik = v_sidik) then
    v_kunci := v_kunci || ':' || v_sidik;
  end if;
  select * into gl from public.gagal_login where kunci = v_kunci;
  if found and gl.sampai is not null and gl.sampai > now() then
    return jsonb_build_object('error', 'Terlalu banyak percobaan masuk. Coba lagi dalam '
      || greatest(1, ceil(extract(epoch from gl.sampai - now()) / 60))::int || ' menit.');
  end if;
  ok := v_id is not null and public._cocok(p_sandi, case when p_peran = 'guru' then g.hash else s.hash end);
  if not ok then
    -- dicatat tanpa exception supaya hitungan percobaan tersimpan
    insert into public.gagal_login as g2 (kunci, jumlah, sampai) values (v_kunci, 1, null)
    on conflict (kunci) do update
       set jumlah = case when g2.sampai is not null and g2.sampai <= now() then 1 else g2.jumlah + 1 end, sampai = null
    returning * into gl;
    if gl.jumlah >= 5 then
      update public.gagal_login set sampai = now() + interval '10 minutes' where kunci = v_kunci;
      return jsonb_build_object('error', 'Kata sandi salah 5 kali. Login dikunci sementara selama 10 menit.');
    end if;
    return jsonb_build_object('error', case when p_peran = 'guru' then 'Username atau kata sandi salah.'
      else 'NISN atau kata sandi salah.' end || ' Sisa ' || (5 - gl.jumlah) || ' kali percobaan.');
  end if;
  delete from public.gagal_login where kunci = v_kunci;
  perform public._catat_perangkat(v_id, v_sidik);
  t := encode(extensions.gen_random_bytes(24), 'hex');
  if p_peran = 'guru' then
    insert into public.sesi values (t, 'guru', g.id, now() + interval '30 days');
    return jsonb_build_object('token', t, 'role', 'guru', 'id', g.id, 'nama', g.nama, 'avatar', g.avatar, 'foto', g.foto, 'demo', g.demo);
  end if;
  select * into k from public.kelas where id = s.id_kelas;
  insert into public.sesi values (t, 'siswa', s.id, now() + interval '30 days');
  return jsonb_build_object('token', t, 'role', 'siswa', 'id', s.id, 'nama', s.nama, 'nis', s.nis,
                            'idKelas', s.id_kelas, 'kelas', coalesce(k.nama, ''), 'wajibGanti', s.wajib_ganti,
                            'avatar', s.avatar, 'foto', s.foto,
                            'demo', exists (select 1 from public.guru gd where gd.id = k.id_guru and gd.demo));
end $$;

create or replace function public.logout(p_token text)
returns boolean language sql security definer set search_path = public as $$
  delete from public.sesi where token = p_token; select true
$$;

create or replace function public.ganti_sandi(p_token text, p_lama text, p_baru text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token); h text;
begin
  perform public._tolak_demo(s);
  if length(coalesce(p_baru, '')) < 6 then raise exception 'Sandi baru minimal 6 karakter.'; end if;
  if s.peran = 'guru' then select hash into h from public.guru where id = s.id_user;
  else select hash into h from public.siswa where id = s.id_user; end if;
  if not public._cocok(p_lama, h) then raise exception 'Sandi lama salah.'; end if;
  if s.peran = 'siswa' and exists (select 1 from public.siswa where id = s.id_user and nis = p_baru) then
    raise exception 'Sandi baru tidak boleh sama dengan NISN.';
  end if;
  if s.peran = 'guru' then update public.guru set hash = public._hash(p_baru) where id = s.id_user;
  else update public.siswa set hash = public._hash(p_baru), wajib_ganti = false where id = s.id_user; end if;
  delete from public.sesi where id_user = s.id_user and token <> p_token;
  return true;
end $$;

create or replace function public.tambah_guru(p_token text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
        v_user text := trim(coalesce(p_data->>'username', ''));
        v_nama text := trim(coalesce(p_data->>'nama', ''));
begin
  perform public._tolak_demo(s);
  if v_user = '' or v_nama = '' then raise exception 'Username dan nama wajib diisi.'; end if;
  if length(coalesce(p_data->>'sandi', '')) < 6 then raise exception 'Sandi minimal 6 karakter.'; end if;
  if exists (select 1 from public.guru where lower(username) = lower(v_user)) then raise exception 'Username sudah dipakai.'; end if;
  insert into public.guru (username, nama, email, hash)
  values (v_user, v_nama, trim(coalesce(p_data->>'email', '')), public._hash(p_data->>'sandi'));
  return true;
end $$;

-- Guru lupa kata sandi: hanya bisa dijalankan dari SQL Editor (lihat database/pulihkan-sandi-guru.sql)
create or replace function public._pulihkan_guru(p_username text, p_sandi text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare g public.guru; v_user text := trim(coalesce(p_username, ''));
begin
  if length(coalesce(p_sandi, '')) < 6 or p_sandi = 'SANDI-BARU' then raise exception 'Tulis dulu kata sandi baru, minimal 6 karakter.'; end if;
  select * into g from public.guru where lower(username) = lower(v_user) order by username = v_user desc, username limit 1;
  if g.id is null then
    raise exception 'Username "%" tidak ada. Yang terdaftar: %', v_user, (select string_agg(username, ', ' order by username) from public.guru where not demo);
  end if;
  update public.guru set hash = public._hash(p_sandi) where id = g.id;
  delete from public.sesi where id_user = g.id;
  delete from public.gagal_login where left(kunci || ':', length(g.username) + 6) = 'guru:' || lower(g.username) || ':';
  return 'Selesai. Masuk dengan username ' || g.username || ' dan kata sandi yang baru.';
end $$;

create or replace function public.simpan_komentar(p_token text, p_list jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v jsonb;
begin
  select coalesce(jsonb_agg(x), '[]'::jsonb) into v
    from (select trim(e) x from jsonb_array_elements_text(coalesce(p_list, '[]'::jsonb)) e
           where trim(e) <> '' limit 30) q;
  update public.guru set komentar_cepat = v where id = s.id_user;
  return v;
end $$;

-- ---------------------------------------------------------------------
--  Membaca data (satu panggilan berisi semua data yang boleh dilihat)
-- ---------------------------------------------------------------------
create or replace function public._data_guru(p_guru uuid, p_semester text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare v_a timestamptz := '-infinity'; v_b timestamptz := 'infinity'; y int;
begin
  -- dilebihkan sehari di kedua ujung; aplikasi menyaring tepat sesuai zona waktu perangkat
  if p_semester <> '' then
    y := left(p_semester, 4)::int;
    v_a := (case right(p_semester, 1) when '1' then make_date(y, 7, 1) else make_date(y + 1, 1, 1) end)::timestamp at time zone 'Asia/Jakarta';
    v_b := v_a + interval '6 months 1 day';
    v_a := v_a - interval '1 day';
  end if;
  return jsonb_build_object(
    'Guru', (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'username', g.username, 'nama', g.nama,
              'email', g.email, 'komentarCepat', coalesce(g.komentar_cepat::text, ''), 'avatar', g.avatar, 'foto', g.foto)), '[]'::jsonb)
             from public.guru g where g.id = p_guru),
    'Kelas', (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'nama', k.nama, 'idGuru', k.id_guru,
              'mapel', k.mapel, 'kkm', public._num(k.kkm), 'bobot', k.bobot::text, 'induk', coalesce(k.induk::text, '')) order by k.nama, k.induk nulls first, k.mapel), '[]'::jsonb)
             from public.kelas k where k.id_guru = p_guru),
    'Siswa', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'nis', x.nis, 'nama', x.nama,
              'idKelas', x.id_kelas, 'avatar', x.avatar, 'adaFoto', (x.foto <> '')::text) order by x.nama), '[]'::jsonb)
             from public.siswa x join public.kelas k on k.id = x.id_kelas where k.id_guru = p_guru),
    'Tugas', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'idKelas', t.id_kelas, 'judul', t.judul,
              'deskripsi', t.deskripsi, 'tenggat', public._iso(t.tenggat), 'dibuat', public._iso(t.dibuat),
              'jenis', t.jenis, 'kategori', t.kategori, 'lampiranId', t.lampiran_path,
              'lampiranNama', t.lampiran_nama, 'tautan', t.tautan, 'durasi', t.durasi::text, 'pantau', t.pantau::text, 'batasKeluar', t.batas_keluar::text,
              'remedialDari', coalesce(t.remedial_dari::text, ''), 'kelompok', coalesce(t.kelompok::text, ''), 'rubrik', coalesce(t.rubrik::text, ''))), '[]'::jsonb)
             from public.tugas t join public.kelas k on k.id = t.id_kelas where k.id_guru = p_guru and t.tenggat between v_a and v_b),
    'Kumpul', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'idTugas', c.id_tugas, 'idSiswa', c.id_siswa,
              'fileId', c.file_path, 'namaFile', c.nama_file, 'waktu', public._iso(c.waktu),
              'nilai', public._num(c.nilai), 'komentar', c.komentar, 'remedial', public._num(c.remedial),
              'jawaban', coalesce(c.jawaban::text, ''), 'skorEsai', coalesce(c.skor_esai::text, ''), 'rubrik', coalesce(c.rubrik::text, ''),
              'oleh', coalesce((select o.nama from public.siswa o where o.id = c.oleh), ''))), '[]'::jsonb)
             from public.kumpul c join public.tugas t on t.id = c.id_tugas
             join public.kelas k on k.id = t.id_kelas where k.id_guru = p_guru and t.tenggat between v_a and v_b),
    'Pertemuan', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'idKelas', p.id_kelas,
              'tanggal', p.tanggal::text, 'jamKe', p.jam_ke, 'materi', p.materi, 'catatan', p.catatan)), '[]'::jsonb)
             from public.pertemuan p join public.kelas k on k.id = p.id_kelas where k.id_guru = p_guru and p.tanggal between v_a::date and v_b::date),
    'Jadwal', (select coalesce(jsonb_agg(jsonb_build_object('id', j.id, 'idKelas', j.id_kelas, 'hari', j.hari::text,
              'mulai', to_char(j.mulai, 'HH24:MI'), 'selesai', to_char(j.selesai, 'HH24:MI'), 'jamKe', j.jam_ke,
              'ruang', j.ruang, 'catatan', j.catatan, 'semester', j.semester)), '[]'::jsonb)
             from public.jadwal j join public.kelas k on k.id = j.id_kelas where k.id_guru = p_guru),
    'Pengumuman', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'idKelas', p.id_kelas, 'judul', p.judul,
              'isi', p.isi, 'dibuat', public._iso(p.dibuat), 'sematkan', p.sematkan::text)), '[]'::jsonb)
             from public.pengumuman p join public.kelas k on k.id = p.id_kelas where k.id_guru = p_guru and p.dibuat between v_a and v_b),
    'Soal', (select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'idTugas', q.id_tugas, 'nomor', q.nomor::text,
              'pertanyaan', q.pertanyaan, 'pilihan', q.pilihan::text, 'kunci', q.kunci::text,
              'jenis', q.jenis, 'gambar', q.gambar, 'jawab', q.jawab::text) order by q.nomor), '[]'::jsonb)
             from public.soal q join public.tugas t on t.id = q.id_tugas join public.kelas k on k.id = t.id_kelas
             where k.id_guru = p_guru and t.tenggat between v_a and v_b),
    'Ujian', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id_tugas || '|' || m.id_siswa, 'idTugas', m.id_tugas, 'idSiswa', m.id_siswa,
              'mulai', public._iso(m.mulai), 'keluar', m.keluar::text, 'detik', m.detik::text, 'terkunci', m.terkunci::text, 'dibuka', m.dibuka::text) order by m.mulai), '[]'::jsonb)
             from public.kuis_mulai m join public.tugas t on t.id = m.id_tugas join public.kelas k on k.id = t.id_kelas
             where k.id_guru = p_guru and t.tenggat between v_a and v_b),
    'Ulang', (select coalesce(jsonb_agg(jsonb_build_object('id', r.id_tugas || '|' || r.id_siswa, 'idTugas', r.id_tugas, 'idSiswa', r.id_siswa,
              'status', r.status, 'alasan', r.alasan, 'dibuat', public._iso(r.dibuat), 'catatan', r.catatan,
              'dijawab', coalesce(public._iso(r.dijawab), ''), 'dikirim', coalesce(public._iso(r.dikirim), '')) order by r.dibuat), '[]'::jsonb)
             from public.kirim_ulang r join public.tugas t on t.id = r.id_tugas join public.kelas k on k.id = t.id_kelas
             where k.id_guru = p_guru and t.tenggat between v_a and v_b),
    'Versi', 4, -- kemampuan database, dibaca aplikasi
    'Materi', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'idGuru', m.id_guru, 'judul', m.judul,
              'deskripsi', m.deskripsi, 'kelas', to_jsonb(m.kelas)::text, 'fileId', m.file_path, 'fileNama', m.file_nama,
              'tautan', m.tautan, 'dibuat', public._iso(m.dibuat), 'kartu', m.kartu::text)), '[]'::jsonb)
             from public.materi m where m.id_guru = p_guru),
    'Sikap', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'idKelas', c.id_kelas, 'idSiswa', c.id_siswa,
              'tanggal', c.tanggal::text, 'jenis', c.jenis, 'aspek', c.aspek, 'catatan', c.catatan)), '[]'::jsonb)
             from public.sikap c join public.kelas k on k.id = c.id_kelas where k.id_guru = p_guru and c.tanggal between v_a::date and v_b::date),
    'Absen', (select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'idKelas', a.id_kelas, 'tanggal', a.tanggal::text,
              'idSiswa', a.id_siswa, 'status', a.status, 'ket', a.ket, 'bukti', a.bukti)), '[]'::jsonb)
             from public.absen a join public.kelas k on k.id = a.id_kelas where k.id_guru = p_guru and a.tanggal between v_a::date and v_b::date),
    'Riwayat', (select coalesce(jsonb_agg(jsonb_build_object('idSiswa', r.id_siswa, 'idKelas', r.id_kelas, 'sampai', r.sampai) order by r.id_siswa, r.sampai), '[]'::jsonb)
             from public.riwayat_kelas r join public.kelas k on k.id = r.id_kelas where k.id_guru = p_guru),
    -- semester yang punya data, untuk daftar arsip
    'Semester', (select coalesce(jsonb_agg(z.sem order by z.sem), '[]'::jsonb) from (
               select public._semester_dari((t.tenggat at time zone 'Asia/Jakarta')::date) sem from public.tugas t join public.kelas k on k.id = t.id_kelas where k.id_guru = p_guru
               union select public._semester_dari(p.tanggal) from public.pertemuan p join public.kelas k on k.id = p.id_kelas where k.id_guru = p_guru
               union select j.semester from public.jadwal j join public.kelas k on k.id = j.id_kelas where k.id_guru = p_guru and j.semester <> '') z)
  );
end $$;

-- semua semester sekaligus (dipakai cadangan dan aplikasi versi lama)
create or replace function public.data_guru(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return public._data_guru(s.id_user, '');
end $$;

-- Satu semester saja ('' = semua). p_tanda = tanda dari pengambilan sebelumnya:
-- bila isinya belum berubah, datanya tidak dikirim ulang.
create or replace function public.data_guru_semester(p_token text, p_semester text, p_tanda text default '')
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v jsonb; t text;
begin
  if coalesce(p_semester, '') !~ '^(\d{4}-[12])?$' then raise exception 'Semester tidak valid.'; end if;
  v := public._data_guru(s.id_user, coalesce(p_semester, ''));
  t := md5(v::text);
  if t = p_tanda then return jsonb_build_object('sama', true, 'tanda', t); end if;
  return jsonb_build_object('tanda', t, 'data', v);
end $$;

create or replace function public.data_siswa(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); v_kelas uuid; v_pindah boolean; v_grup uuid[]; v_semua uuid[];
begin
  select id_kelas into v_kelas from public.siswa where id = s.id_user;
  if v_kelas is null then raise exception 'SESI_HABIS'; end if;
  if exists (select 1 from public.siswa where id = s.id_user and wajib_ganti) then raise exception 'WAJIB_GANTI_SANDI'; end if;
  -- siswa yang pernah pindah: semester lama tetap memakai kelas lamanya
  v_pindah := exists (select 1 from public.riwayat_kelas where id_siswa = s.id_user);
  -- v_grup = kelasnya sekarang beserta mapel tambahannya, v_semua = ditambah kelas-kelas lamanya
  v_grup := array(select k.id from public.kelas k where k.id = v_kelas or k.induk = v_kelas);
  v_semua := array(select k.id from public.kelas k where k.id = any(v_grup)
                      or coalesce(k.induk, k.id) in (select r.id_kelas from public.riwayat_kelas r where r.id_siswa = s.id_user));
  return jsonb_build_object(
    'Kelas', (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'nama', k.nama, 'idGuru', k.id_guru,
              'mapel', k.mapel, 'kkm', public._num(k.kkm), 'bobot', k.bobot::text, 'induk', coalesce(k.induk::text, '')) order by k.induk nulls first, k.mapel), '[]'::jsonb)
             from public.kelas k where k.id = any(v_semua)),
    'Siswa', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'nis', x.nis, 'nama', x.nama,
              'idKelas', x.id_kelas, 'avatar', x.avatar, 'foto', x.foto)), '[]'::jsonb) from public.siswa x where x.id = s.id_user),
    'Tugas', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'idKelas', t.id_kelas, 'judul', t.judul,
              'deskripsi', t.deskripsi, 'tenggat', public._iso(t.tenggat), 'dibuat', public._iso(t.dibuat),
              'jenis', t.jenis, 'kategori', t.kategori, 'lampiranId', t.lampiran_path,
              'lampiranNama', t.lampiran_nama, 'tautan', t.tautan, 'durasi', t.durasi::text, 'pantau', t.pantau::text, 'batasKeluar', t.batas_keluar::text,
              'remedialDari', coalesce(t.remedial_dari::text, ''), 'rubrik', coalesce(t.rubrik::text, ''),
              -- hanya kelompoknya sendiri, dengan nama anggota
              'kelompok', coalesce((select jsonb_build_object('nama', e->>'nama', 'anggota', (select jsonb_agg(x.nama order by x.nama) from public.siswa x where e->'anggota' ? x.id::text))::text
                from jsonb_array_elements(t.kelompok) e where e->'anggota' ? s.id_user::text limit 1), ''),
              'jumlahSoal', (select count(*) from public.soal q where q.id_tugas = t.id)::text)), '[]'::jsonb)
             from public.tugas t where (t.jenis = 'latihan' and t.id_kelas = any(v_grup) or case when v_pindah then t.id_kelas = any(v_semua) and public._induk(t.id_kelas) = public._kelas_pada(s.id_user, public._semester_dari((t.tenggat at time zone 'Asia/Jakarta')::date)) else t.id_kelas = any(v_grup) end)
               and (t.remedial_dari is null or exists (select 1 from public.kumpul c where c.id_tugas = t.id and c.id_siswa = s.id_user and c.jawaban is not null)
                    or public._ikut_remedial(s.id_user, t))),
    'Kumpul', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'idTugas', c.id_tugas, 'idSiswa', c.id_siswa,
              'fileId', c.file_path, 'namaFile', c.nama_file, 'waktu', public._iso(c.waktu),
              'nilai', public._num(c.nilai), 'komentar', c.komentar, 'remedial', public._num(c.remedial),
              'jawaban', coalesce(c.jawaban::text, ''), 'skorEsai', coalesce(c.skor_esai::text, ''), 'rubrik', coalesce(c.rubrik::text, ''),
              'oleh', coalesce((select o.nama from public.siswa o where o.id = c.oleh), ''))), '[]'::jsonb)
             from public.kumpul c where c.id_siswa = s.id_user),
    'Pertemuan', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'idKelas', p.id_kelas,
              'tanggal', p.tanggal::text, 'jamKe', p.jam_ke, 'materi', p.materi, 'catatan', '')), '[]'::jsonb)
             from public.pertemuan p where case when v_pindah then p.id_kelas = any(v_semua) and public._induk(p.id_kelas) = public._kelas_pada(s.id_user, public._semester_dari(p.tanggal)) else p.id_kelas = any(v_grup) end),
    'Jadwal', (select coalesce(jsonb_agg(jsonb_build_object('id', j.id, 'idKelas', j.id_kelas, 'hari', j.hari::text,
              'mulai', to_char(j.mulai, 'HH24:MI'), 'selesai', to_char(j.selesai, 'HH24:MI'), 'jamKe', j.jam_ke,
              'ruang', j.ruang, 'catatan', j.catatan, 'semester', j.semester)), '[]'::jsonb)
             from public.jadwal j where case when v_pindah then j.id_kelas = any(v_semua) and public._induk(j.id_kelas) = public._kelas_pada(s.id_user, coalesce(nullif(j.semester, ''), public._semester_kini())) else j.id_kelas = any(v_grup) end),
    'Pengumuman', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'idKelas', p.id_kelas, 'judul', p.judul,
              'isi', p.isi, 'dibuat', public._iso(p.dibuat), 'sematkan', p.sematkan::text)), '[]'::jsonb)
             from public.pengumuman p where case when v_pindah then p.id_kelas = any(v_semua) and public._induk(p.id_kelas) = public._kelas_pada(s.id_user, public._semester_dari((p.dibuat at time zone 'Asia/Jakarta')::date)) else p.id_kelas = any(v_grup) end),
    -- kunci jawaban baru terlihat setelah siswa mengerjakan, tenggat lewat, DAN tidak ada kuis remedial yang masih harus ia kerjakan.
    -- soal mode ujian baru dikirim setelah siswa menekan Mulai.
    'Soal', (select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'idTugas', q.id_tugas, 'nomor', q.nomor::text,
              'pertanyaan', q.pertanyaan, 'pilihan', q.pilihan::text, 'jenis', q.jenis, 'gambar', q.gambar,
              'pasangan', case when q.jenis = 'jodoh' then (select jsonb_agg(z.p order by md5(q.id || z.p)) from (select distinct p from jsonb_array_elements_text(q.jawab) p) z)::text else '' end,
              'jawab', case when b.buka then q.jawab::text else '' end,
              'kunci', case when b.buka then q.kunci::text else '' end) order by q.nomor), '[]'::jsonb)
             from (select t.id, t.jenis = 'latihan' or now() > t.tenggat + interval '2 minutes' and exists (select 1 from public.kumpul c where c.id_tugas = t.id
                      and c.id_siswa = s.id_user and c.jawaban is not null)
                      and not exists (select 1 from public.tugas r where r.remedial_dari = t.id and now() <= public._batas_kuis(r, s.id_user) + interval '2 minutes'
                        and public._ikut_remedial(s.id_user, r)
                        and not exists (select 1 from public.kumpul c where c.id_tugas = r.id and c.id_siswa = s.id_user and c.jawaban is not null)) as buka
                     from public.tugas t
                    where (t.jenis = 'latihan' and t.id_kelas = any(v_grup) or case when v_pindah then t.id_kelas = any(v_semua) and public._induk(t.id_kelas) = public._kelas_pada(s.id_user, public._semester_dari((t.tenggat at time zone 'Asia/Jakarta')::date)) else t.id_kelas = any(v_grup) end)
                      and (t.remedial_dari is null or exists (select 1 from public.kumpul c where c.id_tugas = t.id and c.id_siswa = s.id_user and c.jawaban is not null)
                           or public._ikut_remedial(s.id_user, t))
                      and (t.jenis <> 'kuis' or not (t.durasi > 0 or t.pantau) or exists (select 1 from public.kuis_mulai m where m.id_tugas = t.id and m.id_siswa = s.id_user)
                           or exists (select 1 from public.kumpul c where c.id_tugas = t.id and c.id_siswa = s.id_user and c.jawaban is not null))
                   offset 0) b join public.soal q on q.id_tugas = b.id),
    'Ujian', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id_tugas || '|' || m.id_siswa, 'idTugas', m.id_tugas, 'idSiswa', m.id_siswa,
              'mulai', public._iso(m.mulai), 'keluar', m.keluar::text, 'detik', m.detik::text, 'terkunci', m.terkunci::text, 'dibuka', m.dibuka::text)), '[]'::jsonb)
             from public.kuis_mulai m where m.id_siswa = s.id_user),
    'Ulang', (select coalesce(jsonb_agg(jsonb_build_object('id', r.id_tugas || '|' || r.id_siswa, 'idTugas', r.id_tugas, 'idSiswa', r.id_siswa,
              'status', r.status, 'alasan', r.alasan, 'dibuat', public._iso(r.dibuat), 'catatan', r.catatan,
              'dijawab', coalesce(public._iso(r.dijawab), ''), 'dikirim', coalesce(public._iso(r.dikirim), ''))), '[]'::jsonb)
             from public.kirim_ulang r where r.id_siswa = s.id_user),
    'Versi', 4,
    'Materi', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'idGuru', m.id_guru, 'judul', m.judul,
              'deskripsi', m.deskripsi, 'kelas', to_jsonb(m.kelas)::text, 'fileId', m.file_path, 'fileNama', m.file_nama,
              'tautan', m.tautan, 'dibuat', public._iso(m.dibuat), 'kartu', m.kartu::text)), '[]'::jsonb)
             from public.materi m where m.kelas && v_grup),
    'Absen', (select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'idKelas', a.id_kelas, 'tanggal', a.tanggal::text,
              'idSiswa', a.id_siswa, 'status', a.status, 'ket', a.ket, 'bukti', a.bukti)), '[]'::jsonb)
             from public.absen a where a.id_siswa = s.id_user),
    'Riwayat', (select coalesce(jsonb_agg(jsonb_build_object('idSiswa', r.id_siswa, 'idKelas', r.id_kelas, 'sampai', r.sampai) order by r.sampai), '[]'::jsonb)
             from public.riwayat_kelas r where r.id_siswa = s.id_user),
    -- tugas yang sudah dinilai guru: yang tidak dikumpulkan dihitung 0, sama seperti di layar guru
    'Dinilai', (select coalesce(jsonb_agg(t.id), '[]'::jsonb) from public.tugas t
             where t.id_kelas = any(v_semua)
               and exists (select 1 from public.kumpul c where c.id_tugas = t.id and c.nilai is not null))
  );
end $$;

-- ---------------------------------------------------------------------
--  Kelas & siswa
-- ---------------------------------------------------------------------
create or replace function public.tambah_kelas(p_token text, p_nama text, p_mapel text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v uuid;
begin
  if trim(coalesce(p_nama, '')) = '' then raise exception 'Nama kelas wajib diisi.'; end if;
  insert into public.kelas (nama, id_guru, mapel) values (trim(p_nama), s.id_user, trim(coalesce(p_mapel, '')))
  returning id into v;
  return v;
end $$;

-- mapel lain di kelas yang sama: siswanya tetap satu daftar, KKM dan bobot awalnya mengikuti kelas utama
create or replace function public.tambah_mapel(p_token text, p_kelas uuid, p_mapel text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k public.kelas; v text := trim(coalesce(p_mapel, '')); v_id uuid;
begin
  k := public._cek_kelas(s.id_user, p_kelas);
  if k.induk is not null then k := public._cek_kelas(s.id_user, k.induk); end if;
  if v = '' then raise exception 'Mata pelajaran wajib diisi.'; end if;
  if length(v) > 80 then raise exception 'Mata pelajaran maksimal 80 huruf.'; end if;
  if k.mapel = '' then raise exception 'Isi dulu mata pelajaran yang sekarang di kelas ini.'; end if;
  if exists (select 1 from public.kelas x where (x.id = k.id or x.induk = k.id) and lower(trim(x.mapel)) = lower(v)) then
    raise exception 'Mapel % sudah ada di kelas ini.', v;
  end if;
  insert into public.kelas (nama, id_guru, mapel, kkm, bobot, induk) values (k.nama, s.id_user, v, k.kkm, k.bobot, k.id) returning id into v_id;
  return v_id;
end $$;

create or replace function public.simpan_setelan(p_token text, p_kelas uuid, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_kkm numeric; b jsonb := '{}'::jsonb; c text; v text; ada boolean := false;
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  v_kkm := public._nilai(p_data->>'kkm');
  if v_kkm is null then raise exception 'KKM wajib diisi.'; end if;
  foreach c in array array['Harian', 'Tugas', 'Kuis', 'UH', 'PTS', 'PAS'] loop
    v := trim(coalesce(p_data->'bobot'->>c, ''));
    continue when v = '' and c in ('Harian', 'Kuis'); -- aplikasi versi lama tidak mengirimnya
    if v !~ '^\d+(\.\d+)?$' then
      raise exception 'Bobot % tidak valid.', case c when 'UH' then 'Ulangan Harian' when 'Harian' then 'Nilai Harian' else c end;
    end if;
    b := b || jsonb_build_object(c, v::numeric);
    if v::numeric > 0 then ada := true; end if;
  end loop;
  if not ada then raise exception 'Minimal satu bobot harus lebih dari 0.'; end if;
  update public.kelas
     set mapel = trim(coalesce(p_data->>'mapel', '')), kkm = v_kkm,
         bobot = jsonb_build_object('bobot', b, 'kosongNol', coalesce((p_data->>'kosongNol')::boolean, false))
   where id = p_kelas;
  return true;
end $$;

create or replace function public.hapus_kelas(p_token text, p_kelas uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  if exists (select 1 from public.kelas where induk = p_kelas) then raise exception 'Hapus dulu mapel tambahan di kelas ini.'; end if;
  if exists (select 1 from public.siswa where id_kelas = p_kelas) or exists (select 1 from public.tugas where id_kelas = p_kelas) then
    raise exception 'Kosongkan dulu siswa dan tugas di kelas ini.';
  end if;
  delete from public.kelas where id = p_kelas;
  return true;
end $$;

create or replace function public.tambah_siswa(p_token text, p_kelas uuid, p_teks text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); baris text; m text[]; v_nis text; v_nama text;
        n int := 0; lewat jsonb := '[]'::jsonb;
begin
  perform public._tolak_demo(s);
  perform public._cek_kelas(s.id_user, p_kelas);
  p_kelas := public._induk(p_kelas);
  for baris in select trim(x) from regexp_split_to_table(coalesce(p_teks, ''), '\r?\n') x loop
    continue when baris = '';
    m := regexp_match(baris, '^([^\t;,]+)[\t;,]+(.+)$');
    if m is null then lewat := lewat || to_jsonb(baris || ' (format salah)'); continue; end if;
    v_nis := trim(m[1]);
    v_nama := trim(regexp_replace(m[2], '[\t;]+', ' ', 'g'));
    if exists (select 1 from public.siswa where nis = v_nis) then
      lewat := lewat || to_jsonb(v_nis || ' (NISN sudah terdaftar)'); continue;
    end if;
    insert into public.siswa (nis, nama, id_kelas, hash) values (v_nis, v_nama, p_kelas, public._hash(v_nis));
    n := n + 1;
  end loop;
  return jsonb_build_object('ditambah', n, 'dilewati', lewat);
end $$;

create or replace function public.hapus_siswa(p_token text, p_siswa uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_kelas uuid;
begin
  select id_kelas into v_kelas from public.siswa where id = p_siswa;
  if v_kelas is null then raise exception 'Siswa tidak ditemukan.'; end if;
  perform public._cek_kelas(s.id_user, v_kelas);
  delete from public.sesi where id_user = p_siswa;
  delete from public.siswa where id = p_siswa;
  return true;
end $$;

create or replace function public.hapus_semua_siswa(p_token text, p_kelas uuid)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); n int;
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  delete from public.sesi where id_user in (select id from public.siswa where id_kelas = p_kelas);
  delete from public.siswa where id_kelas = p_kelas;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.reset_sandi(p_token text, p_siswa uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); x public.siswa;
begin
  perform public._tolak_demo(s);
  select * into x from public.siswa where id = p_siswa;
  if not found then raise exception 'Siswa tidak ditemukan.'; end if;
  perform public._cek_kelas(s.id_user, x.id_kelas);
  update public.siswa set hash = public._hash(x.nis), wajib_ganti = true where id = p_siswa;
  delete from public.sesi where id_user = p_siswa;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Memperbaiki data siswa dan kelas, pindah kelas, dan kenaikan kelas
-- ---------------------------------------------------------------------
create or replace function public.ubah_kelas(p_token text, p_kelas uuid, p_nama text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := trim(coalesce(p_nama, ''));
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  if v = '' then raise exception 'Nama kelas wajib diisi.'; end if;
  if length(v) > 60 then raise exception 'Nama kelas terlalu panjang.'; end if;
  p_kelas := public._induk(p_kelas);
  update public.kelas set nama = v where id = p_kelas or induk = p_kelas;
  return true;
end $$;

-- hasil true = kata sandi ikut menjadi NISN baru, karena siswa belum pernah mengganti sandi awalnya
create or replace function public.ubah_siswa(p_token text, p_siswa uuid, p_nama text, p_nis text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); x public.siswa; v_nama text := trim(coalesce(p_nama, '')); v_nis text := trim(coalesce(p_nis, ''));
begin
  perform public._tolak_demo(s);
  select * into x from public.siswa where id = p_siswa for update;
  if not found then raise exception 'Siswa tidak ditemukan.'; end if;
  perform public._cek_kelas(s.id_user, x.id_kelas);
  if v_nama = '' or v_nis = '' then raise exception 'Nama dan NISN wajib diisi.'; end if;
  if v_nis ~ '[\s;,]' or length(v_nis) > 30 then raise exception 'NISN tidak valid.'; end if;
  if exists (select 1 from public.siswa where nis = v_nis and id <> p_siswa) then raise exception 'NISN sudah dipakai siswa lain.'; end if;
  update public.siswa set nama = v_nama, nis = v_nis,
         hash = case when wajib_ganti and v_nis <> x.nis then public._hash(v_nis) else hash end where id = p_siswa;
  return x.wajib_ganti and v_nis <> x.nis;
end $$;

-- p_mulai: 'ini' = semester berjalan ikut kelas baru, 'depan' = semester berjalan tetap di kelas lama (kenaikan kelas)
create or replace function public.pindah_siswa(p_token text, p_siswa jsonb, p_kelas uuid, p_mulai text)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); x public.siswa; i uuid; n int := 0; v_lama uuid; v_asal uuid;
        v_kini text := public._semester_kini(); v_sampai text;
begin
  perform public._tolak_demo(s);
  perform public._cek_kelas(s.id_user, p_kelas);
  p_kelas := public._induk(p_kelas);
  if coalesce(p_mulai, '') not in ('ini', 'depan') then raise exception 'Pilih semester mulai.'; end if;
  if jsonb_typeof(p_siswa) is distinct from 'array' or jsonb_array_length(p_siswa) = 0 then raise exception 'Pilih minimal satu siswa.'; end if;
  v_sampai := case when p_mulai = 'depan' then v_kini
                   when right(v_kini, 1) = '2' then left(v_kini, 4) || '-1' else (left(v_kini, 4)::int - 1) || '-2' end;
  for i in select distinct e::uuid from jsonb_array_elements_text(p_siswa) e loop
    select * into x from public.siswa where id = i for update;
    if not found then raise exception 'Siswa tidak ditemukan.'; end if;
    perform public._cek_kelas(s.id_user, x.id_kelas);
    continue when x.id_kelas = p_kelas;
    v_lama := public._kelas_pada(i, v_sampai);
    v_asal := public._kelas_pada(i, v_kini);
    delete from public.riwayat_kelas where id_siswa = i and sampai >= v_sampai;
    if v_lama <> p_kelas then insert into public.riwayat_kelas values (i, v_lama, v_sampai); end if;
    update public.siswa set id_kelas = p_kelas where id = i;
    n := n + 1;
    continue when p_mulai = 'depan' or v_asal = p_kelas;
    -- catatan tentang siswa di semester ini ikut ke kelas baru
    update public.sikap set id_kelas = p_kelas where id_siswa = i and id_kelas = v_asal and public._semester_dari(tanggal) = v_kini;
    update public.wali_catatan set id_kelas = p_kelas where id_siswa = i and id_kelas = v_asal and public._semester_dari(tanggal) = v_kini;
    -- nilai disalin untuk tugas yang sama (judul, kategori, jenis, dan mapelnya) di kelas baru; nilai lama tetap ada
    insert into public.kumpul (id_tugas, id_siswa, file_path, nama_file, waktu, nilai, komentar, remedial, jawaban)
    select distinct on (b.id) b.id, i, c.file_path, c.nama_file, c.waktu, c.nilai, c.komentar, c.remedial,
           case when c.jawaban is not null then (select coalesce(jsonb_object_agg(qb.id::text, c.jawaban->(qa.id::text)), '{}'::jsonb)
             from public.soal qa join public.soal qb on qb.id_tugas = b.id and qb.nomor = qa.nomor and qb.pertanyaan = qa.pertanyaan
            where qa.id_tugas = a.id and c.jawaban ? (qa.id::text)) end
      from public.kumpul c join public.tugas a on a.id = c.id_tugas
      join public.kelas ka on ka.id = a.id_kelas and coalesce(ka.induk, ka.id) = v_asal
      join public.tugas b on b.judul = a.judul and b.kategori = a.kategori and b.jenis = a.jenis
      join public.kelas kb on kb.id = b.id_kelas and coalesce(kb.induk, kb.id) = p_kelas
     where c.id_siswa = i
       -- kelas yang sama-sama satu mapel tidak perlu menulis nama mapel yang persis sama
       and (lower(trim(ka.mapel)) = lower(trim(kb.mapel)) or not exists (select 1 from public.kelas z where z.induk in (v_asal, p_kelas)))
       and public._semester_dari((a.tenggat at time zone 'Asia/Jakarta')::date) = v_kini
       and public._semester_dari((b.tenggat at time zone 'Asia/Jakarta')::date) = v_kini
     order by b.id, c.waktu desc
    on conflict (id_tugas, id_siswa) do nothing;
  end loop;
  return n;
end $$;

-- ---------------------------------------------------------------------
--  Tugas & nilai
-- ---------------------------------------------------------------------
-- berapa kali keluar halaman sampai ujian terkunci. Hanya berlaku bila keluar halaman dicatat (pantau).
create or replace function public._batas_keluar(p_data jsonb)
returns int language sql immutable as $$
  select case when coalesce((p_data->>'pantau')::boolean, false) and coalesce(p_data->>'batasKeluar', '') ~ '^[0-9]$' then (p_data->>'batasKeluar')::int else 0 end
$$;

-- hasil: id tugas yang dibuat, satu per kelas
create or replace function public._buat_tugas(p_token text, p_data jsonb)
returns uuid[] language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
        v_judul text := trim(coalesce(p_data->>'judul', ''));
        v_tautan text := trim(coalesce(p_data->>'tautan', ''));
        v_lamp text := coalesce(p_data->>'lampiranPath', '');
        v_tenggat timestamptz; v_ids uuid[]; i uuid;
begin
  if v_judul = '' then raise exception 'Judul tugas wajib diisi.'; end if;
  begin v_tenggat := nullif(p_data->>'tenggat', '')::timestamptz;
  exception when others then v_tenggat := null; end;
  if v_tenggat is null then raise exception 'Tanggal/tenggat belum diisi.'; end if;
  select coalesce(array_agg(distinct x::uuid), '{}') into v_ids
    from jsonb_array_elements_text(coalesce(p_data->'idKelasList', '[]'::jsonb)) x;
  if cardinality(v_ids) = 0 then raise exception 'Pilih minimal satu kelas.'; end if;
  foreach i in array v_ids loop perform public._cek_kelas(s.id_user, i); end loop;
  if v_tautan <> '' and v_tautan !~* '^https?://' then raise exception 'Tautan harus diawali http:// atau https://'; end if;
  if v_lamp <> '' and v_lamp not like s.id_user::text || '/%' and v_lamp !~ '^drive:[A-Za-z0-9_-]{10,}$' then
    raise exception 'Lampiran tidak valid.';
  end if;
  with x as (insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori, lampiran_path, lampiran_nama, tautan, durasi, pantau, batas_keluar)
  select k, v_judul, trim(coalesce(p_data->>'deskripsi', '')), v_tenggat,
         case when p_data->>'jenis' in ('kelas', 'kuis', 'latihan') then p_data->>'jenis' else 'unggah' end,
         case when p_data->>'kategori' in ('Harian', 'Tugas', 'Kuis', 'UH', 'PTS', 'PAS') then p_data->>'kategori' else 'Tugas' end,
         v_lamp, case when v_lamp = '' then '' else left(coalesce(nullif(p_data->>'lampiranNama', ''), 'lampiran'), 120) end,
         v_tautan, case when p_data->>'jenis' = 'kuis' then public._durasi(p_data) else 0 end,
         coalesce(p_data->>'jenis' = 'kuis' and (p_data->>'pantau')::boolean, false),
         case when p_data->>'jenis' = 'kuis' then public._batas_keluar(p_data) else 0 end
    from unnest(v_ids) k returning id)
  select array_agg(id) into v_ids from x;
  return v_ids;
end $$;

create or replace function public.buat_tugas(p_token text, p_data jsonb)
returns int language sql security definer set search_path = public, extensions as $$
  select cardinality(public._buat_tugas(p_token, p_data))
$$;

create or replace function public.salin_tugas(p_token text, p_tugas uuid, p_kelas jsonb)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; v_ids uuid[]; i uuid; v_baru uuid;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.remedial_dari is not null then raise exception 'Kuis remedial tidak bisa disalin ke kelas lain. Buat dari tugas asal di kelas itu.'; end if;
  select coalesce(array_agg(distinct x::uuid), '{}') into v_ids
    from jsonb_array_elements_text(coalesce(p_kelas, '[]'::jsonb)) x where x::uuid <> t.id_kelas;
  if cardinality(v_ids) = 0 then raise exception 'Pilih minimal satu kelas tujuan.'; end if;
  foreach i in array v_ids loop perform public._cek_kelas(s.id_user, i); end loop;
  foreach i in array v_ids loop
    insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori, lampiran_path, lampiran_nama, tautan, durasi, pantau, batas_keluar, rubrik)
    values (i, t.judul, t.deskripsi, t.tenggat, t.jenis, t.kategori, t.lampiran_path, t.lampiran_nama, t.tautan, t.durasi, t.pantau, t.batas_keluar, t.rubrik)
    returning id into v_baru;
    insert into public.soal (id_tugas, nomor, pertanyaan, pilihan, kunci, jenis, gambar, jawab)
    select v_baru, nomor, pertanyaan, pilihan, kunci, jenis, gambar, jawab from public.soal where id_tugas = t.id;
  end loop;
  return cardinality(v_ids);
end $$;

create or replace function public.ubah_tugas(p_token text, p_tugas uuid, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas;
        v_judul text := trim(coalesce(p_data->>'judul', ''));
        v_tautan text := trim(coalesce(p_data->>'tautan', ''));
        v_jenis text := case when p_data->>'jenis' in ('kelas', 'kuis', 'latihan') then p_data->>'jenis' else 'unggah' end;
        v_lamp text; v_lamp_nama text; v_tenggat timestamptz;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if v_judul = '' then raise exception 'Judul tugas wajib diisi.'; end if;
  begin v_tenggat := nullif(p_data->>'tenggat', '')::timestamptz;
  exception when others then v_tenggat := null; end;
  if v_tenggat is null then raise exception 'Tanggal/tenggat belum diisi.'; end if;
  if v_tautan <> '' and v_tautan !~* '^https?://' then raise exception 'Tautan harus diawali http:// atau https://'; end if;
  if v_jenis <> t.jenis and exists (select 1 from public.kumpul where id_tugas = p_tugas) then
    raise exception 'Sudah ada pengumpulan atau nilai, jadi cara pengerjaan tugas ini tidak bisa diubah.';
  end if;
  if t.remedial_dari is not null then
    if v_jenis <> 'kuis' then raise exception 'Kuis remedial harus tetap berupa kuis online.'; end if;
    perform public._cek_semester_remedial(t.remedial_dari, v_tenggat);
  end if;
  if public._semester_dari((v_tenggat at time zone 'Asia/Jakarta')::date) <> public._semester_dari((t.tenggat at time zone 'Asia/Jakarta')::date)
     and exists (select 1 from public.tugas where remedial_dari = p_tugas) then
    raise exception 'Tugas ini punya kuis remedial, jadi tenggatnya harus tetap di semester yang sama.';
  end if;
  v_lamp := t.lampiran_path; v_lamp_nama := t.lampiran_nama;
  if coalesce((p_data->>'hapusLampiran')::boolean, false) then v_lamp := ''; v_lamp_nama := ''; end if;
  if coalesce(p_data->>'lampiranPath', '') <> '' then
    if p_data->>'lampiranPath' not like s.id_user::text || '/%' and p_data->>'lampiranPath' !~ '^drive:[A-Za-z0-9_-]{10,}$' then
      raise exception 'Lampiran tidak valid.';
    end if;
    v_lamp := p_data->>'lampiranPath';
    v_lamp_nama := left(coalesce(nullif(p_data->>'lampiranNama', ''), 'lampiran'), 120);
  end if;
  update public.tugas
     set judul = v_judul, deskripsi = trim(coalesce(p_data->>'deskripsi', '')), tenggat = v_tenggat, jenis = v_jenis,
         kategori = case when p_data->>'kategori' in ('Harian', 'Tugas', 'Kuis', 'UH', 'PTS', 'PAS') then p_data->>'kategori' else t.kategori end,
         tautan = v_tautan, lampiran_path = v_lamp, lampiran_nama = v_lamp_nama,
         durasi = case when v_jenis <> 'kuis' then 0 when p_data ? 'durasi' then public._durasi(p_data) else t.durasi end,
         pantau = case when v_jenis <> 'kuis' then false when p_data ? 'pantau' then coalesce((p_data->>'pantau')::boolean, false) else t.pantau end,
         batas_keluar = case when v_jenis <> 'kuis' then 0 when p_data ? 'batasKeluar' then public._batas_keluar(p_data) when p_data ? 'pantau' and not coalesce((p_data->>'pantau')::boolean, false) then 0 else t.batas_keluar end
   where id = p_tugas;
  return true;
end $$;

create or replace function public.hapus_tugas(p_token text, p_tugas uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_tugas(s.id_user, p_tugas);
  delete from public.tugas where id = p_tugas;
  return true;
end $$;

create or replace function public.simpan_nilai(p_token text, p_tugas uuid, p_daftar jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; d jsonb; c public.kumpul;
        v_sis uuid; v_n numeric; v_k text; v_ulang boolean;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  for d in select * from jsonb_array_elements(coalesce(p_daftar, '[]'::jsonb)) loop
    v_sis := (d->>'idSiswa')::uuid;
    continue when not public._siswa_di(t.id_kelas, v_sis);
    v_n := public._nilai(d->>'nilai');
    v_k := trim(coalesce(d->>'komentar', ''));
    select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = v_sis;
    if found then
      -- nilai kuis dikosongkan = siswa boleh mengerjakan ulang. Kuis yang esainya belum dinilai memang belum bernilai,
      -- jadi jawabannya baru dihapus bila guru memintanya (ulang)
      v_ulang := c.jawaban is not null and v_n is null and (c.nilai is not null or coalesce((d->>'ulang')::boolean, false));
      if v_ulang then delete from public.kuis_mulai where id_tugas = p_tugas and id_siswa = v_sis; end if;
      if c.file_path = '' and v_n is null and v_k = '' and c.remedial is null and (c.jawaban is null or v_ulang) then
        delete from public.kumpul where id = c.id;
      elsif v_ulang then
        update public.kumpul set nilai = null, komentar = v_k, jawaban = null, skor_esai = null, nama_file = '' where id = c.id;
      else
        -- nilai yang diketik langsung menghapus rincian rubriknya, karena tidak cocok lagi
        update public.kumpul set nilai = v_n, komentar = v_k,
               rubrik = case when jsonb_typeof(d->'rubrik') = 'object' then d->'rubrik' when v_n is not distinct from c.nilai then c.rubrik end where id = c.id;
      end if;
    elsif v_n is not null or v_k <> '' then
      insert into public.kumpul (id_tugas, id_siswa, nilai, komentar, rubrik)
      values (p_tugas, v_sis, v_n, v_k, case when jsonb_typeof(d->'rubrik') = 'object' then d->'rubrik' end);
    end if;
    -- nilai dikosongkan = kiriman terbuka seperti biasa; nilai disimpan = file kirim ulang sudah dinilai
    if v_n is null and (c.jawaban is null or v_ulang) then delete from public.kirim_ulang where id_tugas = p_tugas and id_siswa = v_sis;
    else update public.kirim_ulang set status = 'selesai' where id_tugas = p_tugas and id_siswa = v_sis and status = 'terkirim'; end if;
  end loop;
  return true;
end $$;

create or replace function public.simpan_remedial(p_token text, p_tugas uuid, p_daftar jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; d jsonb; c public.kumpul;
        v_sis uuid; v_r numeric;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  for d in select * from jsonb_array_elements(coalesce(p_daftar, '[]'::jsonb)) loop
    v_sis := (d->>'idSiswa')::uuid;
    continue when not public._siswa_di(t.id_kelas, v_sis);
    v_r := public._nilai(d->>'remedial');
    select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = v_sis;
    if found then
      if c.file_path = '' and c.nilai is null and c.komentar = '' and v_r is null then
        delete from public.kumpul where id = c.id;
      else
        update public.kumpul set remedial = v_r where id = c.id;
      end if;
    elsif v_r is not null then
      insert into public.kumpul (id_tugas, id_siswa, remedial) values (p_tugas, v_sis, v_r);
    end if;
  end loop;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Tugas kelompok dan rubrik penilaian
-- ---------------------------------------------------------------------
-- file yang dikirim satu anggota tercatat untuk semua anggota kelompoknya yang belum dinilai
create or replace function public._bagi_kelompok(p_tugas uuid, p_siswa uuid)
returns void language plpgsql security definer set search_path = public as $$
declare c public.kumpul;
begin
  select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = p_siswa;
  if c.id is null or c.file_path = '' then return; end if;
  insert into public.kumpul as k (id_tugas, id_siswa, file_path, nama_file, waktu, oleh)
  select p_tugas, x.id, c.file_path, c.nama_file, c.waktu, coalesce(c.oleh, p_siswa)
    from public.tugas t cross join lateral jsonb_array_elements(t.kelompok) e join public.siswa x on e->'anggota' ? x.id::text
   where t.id = p_tugas and jsonb_typeof(t.kelompok) = 'array' and e->'anggota' ? p_siswa::text and x.id <> p_siswa
  on conflict (id_tugas, id_siswa) do update set file_path = excluded.file_path, nama_file = excluded.nama_file, waktu = excluded.waktu, oleh = excluded.oleh
   where k.nilai is null;
end $$;

-- p_kelompok = [] berarti kembali menjadi tugas perorangan
create or replace function public.atur_kelompok(p_token text, p_tugas uuid, p_kelompok jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; v jsonb; r record;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.jenis not in ('unggah', 'kelas') then raise exception 'Kelompok hanya untuk tugas unggah file atau tugas di kelas.'; end if;
  if jsonb_typeof(coalesce(p_kelompok, '[]'::jsonb)) <> 'array' then raise exception 'Data kelompok tidak valid.'; end if;
  if exists (select 1 from jsonb_array_elements(p_kelompok) e cross join lateral jsonb_array_elements_text(e->'anggota') a group by a having count(*) > 1) then
    raise exception 'Ada siswa yang masuk di dua kelompok.';
  end if;
  select jsonb_agg(jsonb_build_object('nama', left(trim(e->>'nama'), 60), 'anggota', z.a) order by o) into v
    from jsonb_array_elements(p_kelompok) with ordinality q(e, o)
    cross join lateral (select jsonb_agg(a) a from jsonb_array_elements_text(e->'anggota') a
                         where a ~ '^[0-9a-f-]{36}$' and public._siswa_di(t.id_kelas, a::uuid)) z
   where z.a is not null and trim(coalesce(e->>'nama', '')) <> '';
  update public.tugas set kelompok = v where id = p_tugas;
  -- salinan dari teman yang sekarang tidak sekelompok lagi dibuang, lalu file dibagikan menurut kelompok yang baru
  delete from public.kumpul c where c.id_tugas = p_tugas and c.oleh is not null and c.oleh <> c.id_siswa and c.nilai is null and c.remedial is null
     and not exists (select 1 from jsonb_array_elements(v) e where e->'anggota' ? c.id_siswa::text and e->'anggota' ? c.oleh::text);
  for r in select id_siswa from public.kumpul where id_tugas = p_tugas and file_path <> '' and (oleh is null or oleh = id_siswa) order by waktu loop
    perform public._bagi_kelompok(p_tugas, r.id_siswa);
  end loop;
  return true;
end $$;

create or replace function public.atur_rubrik(p_token text, p_tugas uuid, p_rubrik jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; e jsonb; v jsonb := '[]'::jsonb;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.jenis not in ('unggah', 'kelas') then raise exception 'Rubrik hanya untuk tugas unggah file atau tugas di kelas.'; end if;
  if jsonb_typeof(coalesce(p_rubrik, '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_rubrik, '[]'::jsonb)) > 12 then raise exception 'Rubrik paling banyak berisi 12 kriteria.'; end if;
  for e in select * from jsonb_array_elements(coalesce(p_rubrik, '[]'::jsonb)) loop
    if trim(coalesce(e->>'nama', '')) = '' then raise exception 'Nama kriteria wajib diisi.'; end if;
    if coalesce(e->>'bobot', '') !~ '^\d{1,3}$' or (e->>'bobot')::int = 0 then raise exception 'Bobot kriteria harus angka 1 sampai 999.'; end if;
    if coalesce(e->>'id', '') !~ '^[a-z0-9]{1,12}$' then raise exception 'Data rubrik tidak valid.'; end if;
    v := v || jsonb_build_object('id', e->>'id', 'nama', left(trim(e->>'nama'), 120), 'bobot', (e->>'bobot')::int);
  end loop;
  update public.tugas set rubrik = nullif(v, '[]'::jsonb) where id = p_tugas;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Presensi & jurnal mengajar
-- ---------------------------------------------------------------------
create or replace function public.simpan_presensi(p_token text, p_kelas uuid, p_tanggal date, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  if p_tanggal is null then raise exception 'Tanggal tidak valid.'; end if;
  -- catatan siswa yang sudah pindah kelas tidak ikut diganti
  delete from public.absen where id_kelas = p_kelas and tanggal = p_tanggal and public._kelas_pada(id_siswa, public._semester_dari(p_tanggal)) = public._induk(p_kelas);
  insert into public.absen (id_kelas, tanggal, id_siswa, status, ket, bukti)
  select p_kelas, p_tanggal, x.id, a->>'status', trim(coalesce(a->>'ket', '')),
         case when coalesce(a->>'bukti', '') ~ '^drive:[A-Za-z0-9_-]{10,}$' then a->>'bukti' else '' end
    from jsonb_array_elements(coalesce(p_data->'absen', '[]'::jsonb)) a
    join public.siswa x on x.id::text = a->>'idSiswa' and public._kelas_pada(x.id, public._semester_dari(p_tanggal)) = public._induk(p_kelas)
   where a->>'status' in ('I', 'S', 'A');
  insert into public.pertemuan (id_kelas, tanggal, jam_ke, materi, catatan)
  values (p_kelas, p_tanggal, trim(coalesce(p_data#>>'{jurnal,jamKe}', '')),
          trim(coalesce(p_data#>>'{jurnal,materi}', '')), trim(coalesce(p_data#>>'{jurnal,catatan}', '')))
  on conflict (id_kelas, tanggal) do update
     set jam_ke = excluded.jam_ke, materi = excluded.materi, catatan = excluded.catatan;
  return true;
end $$;

create or replace function public.hapus_presensi(p_token text, p_kelas uuid, p_tanggal date)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  delete from public.absen where id_kelas = p_kelas and tanggal = p_tanggal;
  delete from public.pertemuan where id_kelas = p_kelas and tanggal = p_tanggal;
  return true;
end $$;

-- Rekap semester yang diketik guru menggantikan hitungan presensi harian. Siswa hanya menerima angkanya sendiri.
create or replace function public.data_rekap_manual(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'guru' then
    return (select coalesce(jsonb_agg(jsonb_build_object('idKelas', r.id_kelas, 'semester', r.semester, 'pertemuan', r.pertemuan::text, 'isi', r.isi::text)), '[]'::jsonb)
              from public.rekap_manual r join public.kelas k on k.id = r.id_kelas where k.id_guru = s.id_user);
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('idKelas', r.id_kelas, 'semester', r.semester, 'pertemuan', r.pertemuan::text,
                   'isi', jsonb_build_object(s.id_user::text, r.isi->(s.id_user::text))::text)), '[]'::jsonb)
            from public.rekap_manual r
           where r.isi ? s.id_user::text and public._induk(r.id_kelas) = public._kelas_pada(s.id_user, r.semester));
end $$;

-- p_data = {"pertemuan": 32, "isi": {...}}; null = hapus isian manual
create or replace function public.simpan_rekap_manual(p_token text, p_kelas uuid, p_semester text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); e record; n int; v jsonb := '{}'::jsonb;
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  if coalesce(p_semester, '') !~ '^\d{4}-[12]$' then raise exception 'Semester tidak valid.'; end if;
  if p_data is null or jsonb_typeof(p_data) = 'null' then
    delete from public.rekap_manual where id_kelas = p_kelas and semester = p_semester;
    return true;
  end if;
  if coalesce(p_data->>'pertemuan', '') !~ '^[0-9]{1,3}$' or (p_data->>'pertemuan')::int < 1 then raise exception 'Jumlah pertemuan harus angka 1 sampai 999.'; end if;
  n := (p_data->>'pertemuan')::int;
  for e in select x.id, x.nama, coalesce(j.value->>'I', '0') i, coalesce(j.value->>'S', '0') sk, coalesce(j.value->>'A', '0') a
             from jsonb_each(coalesce(p_data->'isi', '{}'::jsonb)) j join public.siswa x on x.id::text = j.key
            where public._kelas_pada(x.id, p_semester) = public._induk(p_kelas) loop
    if e.i !~ '^[0-9]{1,3}$' or e.sk !~ '^[0-9]{1,3}$' or e.a !~ '^[0-9]{1,3}$' then raise exception '%: izin, sakit, dan alpa harus berupa angka.', e.nama; end if;
    if e.i::int + e.sk::int + e.a::int > n then raise exception '%: jumlah tidak hadir melebihi jumlah pertemuan.', e.nama; end if;
    v := v || jsonb_build_object(e.id::text, jsonb_build_object('I', e.i::int, 'S', e.sk::int, 'A', e.a::int));
  end loop;
  insert into public.rekap_manual values (p_kelas, p_semester, n, v)
  on conflict (id_kelas, semester) do update set pertemuan = excluded.pertemuan, isi = excluded.isi;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Jadwal mengajar
-- ---------------------------------------------------------------------
create or replace function public.simpan_jadwal(p_token text, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_id uuid; v_kelas uuid; v_hari int;
        v_mulai time; v_selesai time; b record;
        v_sem text := coalesce(nullif(p_data->>'semester', ''), public._semester_kini());
begin
  if v_sem !~ '^\d{4}-[12]$' then raise exception 'Semester tidak valid.'; end if;
  v_kelas := nullif(p_data->>'idKelas', '')::uuid;
  if v_kelas is null then raise exception 'Pilih kelas.'; end if;
  perform public._cek_kelas(s.id_user, v_kelas);
  v_hari := nullif(p_data->>'hari', '')::int;
  if v_hari is null or v_hari not between 1 and 7 then raise exception 'Pilih hari.'; end if;
  begin
    v_mulai := nullif(p_data->>'mulai', '')::time;
    v_selesai := nullif(p_data->>'selesai', '')::time;
  exception when others then raise exception 'Jam mulai/selesai tidak valid.';
  end;
  if v_mulai is null or v_selesai is null then raise exception 'Jam mulai dan jam selesai wajib diisi.'; end if;
  if v_selesai <= v_mulai then raise exception 'Jam selesai harus setelah jam mulai.'; end if;
  v_id := nullif(p_data->>'id', '')::uuid;
  if v_id is not null then
    perform 1 from public.jadwal j join public.kelas k on k.id = j.id_kelas where j.id = v_id and k.id_guru = s.id_user;
    if not found then raise exception 'Jadwal tidak ditemukan.'; end if;
  end if;
  select k.nama, to_char(j.mulai, 'HH24:MI') as m, to_char(j.selesai, 'HH24:MI') as sl into b
    from public.jadwal j join public.kelas k on k.id = j.id_kelas
   where k.id_guru = s.id_user and j.hari = v_hari and j.semester = v_sem and j.id is distinct from v_id
     and j.mulai < v_selesai and j.selesai > v_mulai
   limit 1;
  if found then raise exception 'Bentrok dengan jadwal %, pukul % – %.', b.nama, b.m, b.sl; end if;
  if v_id is null then
    insert into public.jadwal (id_kelas, hari, mulai, selesai, jam_ke, ruang, catatan, semester)
    values (v_kelas, v_hari, v_mulai, v_selesai, trim(coalesce(p_data->>'jamKe', '')),
            trim(coalesce(p_data->>'ruang', '')), trim(coalesce(p_data->>'catatan', '')), v_sem)
    returning id into v_id;
  else
    update public.jadwal
       set id_kelas = v_kelas, hari = v_hari, mulai = v_mulai, selesai = v_selesai,
           jam_ke = trim(coalesce(p_data->>'jamKe', '')), ruang = trim(coalesce(p_data->>'ruang', '')),
           catatan = trim(coalesce(p_data->>'catatan', ''))
     where id = v_id;
  end if;
  return v_id;
end $$;

create or replace function public.hapus_jadwal(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  delete from public.jadwal j using public.kelas k
   where j.id = p_id and k.id = j.id_kelas and k.id_guru = s.id_user;
  if not found then raise exception 'Jadwal tidak ditemukan.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Kuis online: jenis soal, bank soal, mode ujian, dan remedial
-- ---------------------------------------------------------------------
create or replace function public._durasi(p_data jsonb)
returns int language plpgsql immutable as $$
declare v text := trim(coalesce(p_data->>'durasi', ''));
begin
  if v = '' then return 0; end if;
  if v !~ '^\d{1,3}$' or v::int > 600 then raise exception 'Batas waktu pengerjaan harus 1 sampai 600 menit.'; end if;
  return v::int;
end $$;

-- isian singkat: huruf besar/kecil, spasi ganda, tanda hubung, dan tanda baca di ujung tidak dibedakan. Sama dengan rapi_ di aplikasi.
create or replace function public._rapi(p text)
returns text language sql immutable as $$
  select regexp_replace(replace(regexp_replace(lower(coalesce(p, '')), '[\s_-]+', ' ', 'g'), ',', '.'), '^[ ."''“”]+|[ ."''“”!?;:]+$', '', 'g')
$$;

-- nilai satu soal antara 0 dan 1. ganda dan jodoh bisa mendapat sebagian.
create or replace function public._poin(q public.soal, x jsonb)
returns numeric language sql immutable set search_path = public as $$
  select coalesce(case
    when x is null then 0
    when q.jenis in ('pg', 'bs') then case when (x #>> '{}') ~ '^\d{1,3}$' and (x #>> '{}')::int = q.kunci then 1 else 0 end
    when q.jenis = 'isian' then case when public._rapi(x #>> '{}') <> '' and exists (select 1 from jsonb_array_elements_text(q.jawab) e where public._rapi(e) = public._rapi(x #>> '{}')) then 1 else 0 end
    when jsonb_typeof(x) <> 'array' or jsonb_array_length(q.jawab) = 0 then 0
    when q.jenis = 'ganda' then greatest(0, (select sum(case when q.jawab @> e then 1 else -1 end) from jsonb_array_elements(x) e)::numeric / jsonb_array_length(q.jawab))
    when q.jenis = 'jodoh' then (select count(*) filter (where e.v = x ->> (e.n::int - 1)) from jsonb_array_elements_text(q.jawab) with ordinality e(v, n))::numeric / jsonb_array_length(q.jawab)
    else 0 end, 0)
$$;

-- benar dan total hanya menghitung soal yang dinilai otomatis; nilai juga menghitung yang benar sebagian.
-- esai = jumlah soal esai. Esai yang dijawab tetapi belum diberi skor membuat nilai kosong (menunggu guru); yang tidak dijawab bernilai 0.
drop function if exists public._skor(uuid, jsonb);
create or replace function public._skor(p_tugas uuid, p_jwb jsonb, p_esai jsonb, out benar int, out total int, out nilai numeric, out esai int)
language sql stable set search_path = public as $$
  select (count(*) filter (where z.p = 1 and not z.e))::int, (count(*) filter (where not z.e))::int,
         case when count(*) > 0 and count(*) = count(z.p) then round(sum(z.p) * 100 / count(*), 1) end, (count(*) filter (where z.e))::int
    from (select q.jenis = 'esai' e, case when q.jenis <> 'esai' then public._poin(q, p_jwb -> (q.id::text))
                 when trim(coalesce(p_jwb ->> (q.id::text), '')) = '' then 0
                 else (p_esai ->> (q.id::text))::numeric / 100 end p
            from public.soal q where q.id_tugas = p_tugas) z
$$;
create or replace function public._ket_kuis(p_benar int, p_total int, p_esai int)
returns text language sql immutable as $$
  select 'Kuis online · ' || concat_ws(', ', case when p_total > 0 then p_benar || '/' || p_total || ' benar' end, case when p_esai > 0 then p_esai || ' esai' end)
$$;

create or replace function public._tanda_soal(q public.soal)
returns text language sql immutable as $$
  select md5(q.jenis || '|' || lower(q.pertanyaan) || '|' || q.pilihan::text || '|' || q.gambar)
$$;

-- setiap soal yang disimpan guru ikut masuk bank soalnya. p_lama = tanda sebelum soal diperbaiki.
create or replace function public._ke_bank(p_guru uuid, p_topik text, q public.soal, p_lama text)
returns void language plpgsql set search_path = public as $$
declare v text := public._tanda_soal(q);
begin
  if p_lama <> '' and p_lama <> v then
    if exists (select 1 from public.bank_soal where id_guru = p_guru and tanda = v) then
      delete from public.bank_soal where id_guru = p_guru and tanda = p_lama;
    else
      update public.bank_soal set jenis = q.jenis, pertanyaan = q.pertanyaan, pilihan = q.pilihan, kunci = q.kunci, jawab = q.jawab, gambar = q.gambar, tanda = v
       where id_guru = p_guru and tanda = p_lama;
    end if;
  end if;
  insert into public.bank_soal (id_guru, topik, jenis, pertanyaan, pilihan, kunci, jawab, gambar, tanda)
  values (p_guru, p_topik, q.jenis, q.pertanyaan, q.pilihan, q.kunci, q.jawab, q.gambar, v)
  on conflict (id_guru, tanda) do update set kunci = excluded.kunci, jawab = excluded.jawab;
end $$;

-- soal yang sudah ada dimasukkan sekali, saat bank soal masih kosong
insert into public.bank_soal (id_guru, topik, jenis, pertanyaan, pilihan, kunci, jawab, gambar, tanda, dibuat)
select k.id_guru, t.judul, q.jenis, q.pertanyaan, q.pilihan, q.kunci, q.jawab, q.gambar, public._tanda_soal(q), t.dibuat
  from public.soal q join public.tugas t on t.id = q.id_tugas join public.kelas k on k.id = t.id_kelas
 where not exists (select 1 from public.bank_soal)
 order by t.dibuat desc, q.nomor
on conflict (id_guru, tanda) do nothing;

create or replace function public.data_bank(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return (select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'topik', b.topik, 'jenis', b.jenis, 'pertanyaan', b.pertanyaan, 'pilihan', b.pilihan,
            'kunci', b.kunci, 'jawab', b.jawab, 'gambar', b.gambar) order by b.dibuat desc, b.topik, b.id), '[]'::jsonb) from public.bank_soal b where b.id_guru = s.id_user);
end $$;

create or replace function public.ubah_bank(p_token text, p_ids jsonb, p_topik text)
returns int language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); n int;
begin
  if trim(coalesce(p_topik, '')) = '' then raise exception 'Nama topik wajib diisi.'; end if;
  update public.bank_soal set topik = left(trim(p_topik), 120) where id_guru = s.id_user and id::text in (select jsonb_array_elements_text(p_ids));
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.hapus_bank(p_token text, p_ids jsonb)
returns int language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); n int;
begin
  delete from public.bank_soal where id_guru = s.id_user and id::text in (select jsonb_array_elements_text(p_ids));
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.simpan_gambar(p_token text, p_data text)
returns text language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := md5(coalesce(p_data, ''));
begin
  perform public._tolak_demo(s);
  if coalesce(p_data, '') !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then raise exception 'Gambar tidak valid.'; end if;
  if length(p_data) > 200000 then raise exception 'Gambar terlalu besar.'; end if;
  insert into public.gambar_soal (id_guru, id, data) values (s.id_user, v, p_data) on conflict (id_guru, id) do update set dibuat = now();
  return v;
end $$;

-- hasil: { id gambar: data }. siswa hanya bisa mengambil gambar dari soal di kelasnya
create or replace function public.ambil_gambar(p_token text, p_ids jsonb)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'guru' then
    return (select coalesce(jsonb_object_agg(g.id, g.data), '{}'::jsonb) from public.gambar_soal g where g.id_guru = s.id_user and p_ids ? g.id);
  end if;
  return (select coalesce(jsonb_object_agg(g.id, g.data), '{}'::jsonb) from public.gambar_soal g where p_ids ? g.id and exists (
            select 1 from public.soal q join public.tugas t on t.id = q.id_tugas join public.kelas k on k.id = t.id_kelas
             where q.gambar = g.id and k.id_guru = g.id_guru and public._siswa_di(t.id_kelas, s.id_user)));
end $$;

create or replace function public.simpan_soal(p_token text, p_tugas uuid, p_soal jsonb)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; q jsonb; i int := 0; n int;
        c public.kumpul; sk record; b public.soal; lama public.soal; v_lama text;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.jenis not in ('kuis', 'latihan') then raise exception 'Tugas ini bukan kuis.'; end if;
  if jsonb_typeof(coalesce(p_soal, '[]'::jsonb)) <> 'array' then raise exception 'Data soal tidak valid.'; end if;
  delete from public.soal where id_tugas = p_tugas
     and id::text not in (select coalesce(e->>'id', '') from jsonb_array_elements(coalesce(p_soal, '[]'::jsonb)) e);
  for q in select * from jsonb_array_elements(coalesce(p_soal, '[]'::jsonb)) loop
    i := i + 1; lama := null; b := null;
    if coalesce(q->>'id', '') ~ '^[0-9a-f-]{36}$' then select * into lama from public.soal where id = (q->>'id')::uuid and id_tugas = p_tugas; end if;
    b.id := coalesce(lama.id, gen_random_uuid()); b.id_tugas := p_tugas; b.nomor := i;
    b.pertanyaan := trim(coalesce(q->>'pertanyaan', ''));
    b.jenis := coalesce(q->>'jenis', 'pg'); b.jawab := '[]'::jsonb; b.kunci := -1;
    b.gambar := coalesce(q->>'gambar', lama.gambar, ''); -- aplikasi versi lama tidak mengirim gambar
    b.pilihan := case when jsonb_typeof(q->'pilihan') = 'array' then q->'pilihan' else '[]'::jsonb end;
    if b.pertanyaan = '' then raise exception 'Soal nomor % belum berisi pertanyaan.', i; end if;
    if b.jenis not in ('pg', 'bs', 'ganda', 'isian', 'jodoh', 'esai') then raise exception 'Jenis soal nomor % tidak dikenal.', i; end if;
    if b.gambar <> '' and b.gambar is distinct from lama.gambar and not exists (select 1 from public.gambar_soal where id_guru = s.id_user and id = b.gambar) then
      raise exception 'Gambar soal nomor % belum terunggah. Pilih ulang gambarnya.', i;
    end if;
    if b.jenis = 'bs' then b.pilihan := '["Benar","Salah"]'::jsonb; elsif b.jenis in ('isian', 'esai') then b.pilihan := '[]'::jsonb; end if;
    n := jsonb_array_length(b.pilihan);
    if b.jenis in ('pg', 'ganda') and (n < 2 or n > 6) then raise exception 'Soal nomor % harus punya 2–6 pilihan jawaban.', i; end if;
    if b.jenis = 'jodoh' and (n < 2 or n > 8) then raise exception 'Soal nomor % harus punya 2–8 pasangan.', i; end if;
    if exists (select 1 from jsonb_array_elements_text(b.pilihan) x where trim(x) = '') then
      raise exception 'Ada % yang kosong pada soal nomor %.', case when b.jenis = 'jodoh' then 'pasangan' else 'pilihan jawaban' end, i;
    end if;
    if b.jenis in ('pg', 'bs') then
      if coalesce(q->>'kunci', '') !~ '^\d{1,2}$' or (q->>'kunci')::int >= n then raise exception 'Kunci jawaban soal nomor % belum dipilih.', i; end if;
      b.kunci := (q->>'kunci')::int;
    elsif b.jenis = 'ganda' then
      select coalesce(jsonb_agg(z.v order by z.v), '[]'::jsonb) into b.jawab
        from (select distinct x::int v from jsonb_array_elements_text(coalesce(q->'jawab', '[]'::jsonb)) x where x ~ '^\d{1,2}$' and x::int < n) z;
      if b.jawab = '[]'::jsonb then raise exception 'Kunci jawaban soal nomor % belum dipilih.', i; end if;
    elsif b.jenis = 'isian' then
      select coalesce(jsonb_agg(left(trim(z.x), 200) order by z.o), '[]'::jsonb) into b.jawab
        from jsonb_array_elements_text(coalesce(q->'jawab', '[]'::jsonb)) with ordinality z(x, o) where public._rapi(z.x) <> '';
      if b.jawab = '[]'::jsonb then raise exception 'Jawaban yang diterima untuk soal nomor % belum diisi.', i; end if;
    elsif b.jenis = 'esai' then
      if trim(coalesce(q->'jawab'->>0, '')) <> '' then b.jawab := jsonb_build_array(left(trim(q->'jawab'->>0), 3000)); end if;
    else
      select coalesce(jsonb_agg(trim(z.x) order by z.o), '[]'::jsonb) into b.jawab
        from jsonb_array_elements_text(coalesce(q->'jawab', '[]'::jsonb)) with ordinality z(x, o) where trim(z.x) <> '';
      if jsonb_array_length(b.jawab) <> n then raise exception 'Ada pasangan yang kosong pada soal nomor %.', i; end if;
    end if;
    v_lama := case when lama.id is null then '' else public._tanda_soal(lama) end;
    insert into public.soal (id, id_tugas, nomor, pertanyaan, pilihan, kunci, jenis, gambar, jawab)
    values (b.id, b.id_tugas, b.nomor, b.pertanyaan, b.pilihan, b.kunci, b.jenis, b.gambar, b.jawab)
    on conflict (id) do update set nomor = excluded.nomor, pertanyaan = excluded.pertanyaan, pilihan = excluded.pilihan, kunci = excluded.kunci,
      jenis = excluded.jenis, gambar = excluded.gambar, jawab = excluded.jawab;
    -- soal yang tidak diubah tidak dimasukkan lagi, supaya yang sudah dihapus dari bank tidak muncul kembali
    if lama.id is null or v_lama <> public._tanda_soal(b) or lama.kunci <> b.kunci or lama.jawab <> b.jawab then
      perform public._ke_bank(s.id_user, t.judul, b, v_lama);
    end if;
  end loop;
  -- gambar yang tidak dipakai lagi di soal mana pun
  delete from public.gambar_soal g where g.id_guru = s.id_user and g.dibuat < now() - interval '1 day'
     and not exists (select 1 from public.bank_soal x where x.id_guru = s.id_user and x.gambar = g.id)
     and not exists (select 1 from public.soal x join public.tugas y on y.id = x.id_tugas join public.kelas k on k.id = y.id_kelas where k.id_guru = s.id_user and x.gambar = g.id);
  -- hitung ulang nilai siswa yang sudah mengerjakan
  for c in select * from public.kumpul where id_tugas = p_tugas and jawaban is not null loop
    select * into sk from public._skor(p_tugas, c.jawaban, c.skor_esai);
    update public.kumpul
       set nilai = sk.nilai, nama_file = public._ket_kuis(sk.benar, sk.total, sk.esai)
     where id = c.id;
  end loop;
  return i;
end $$;

-- batas waktu satu siswa: tenggat, atau izin susulannya bila lebih lama
create or replace function public._batas_kuis(t public.tugas, p_siswa uuid)
returns timestamptz language sql stable security definer set search_path = public as $$
  select greatest(t.tenggat, max(i.sampai)) from public.kuis_susulan i where i.id_tugas = t.id and i.id_siswa = p_siswa
$$;

-- Kuis remedial berlaku untuk siswa yang nilai tugas asalnya di bawah KKM, atau yang tidak mengerjakannya sampai batas waktu.
create or replace function public._ikut_remedial(p_siswa uuid, t public.tugas)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.tugas o join public.kelas k on k.id = o.id_kelas left join public.kumpul c on c.id_tugas = o.id and c.id_siswa = p_siswa
     where o.id = t.remedial_dari and coalesce(c.remedial, 0) < k.kkm and exists (select 1 from public.soal q where q.id_tugas = t.id)
       and case when c.nilai is not null then c.nilai < k.kkm
                else o.jenis <> 'kelas' and coalesce(c.nama_file, '') = '' and now() > public._batas_kuis(o, p_siswa) + interval '2 minutes' end)
$$;

create or replace function public._cek_semester_remedial(p_asal uuid, p_tenggat timestamptz)
returns void language plpgsql stable security definer set search_path = public as $$
begin
  if (select public._semester_dari((tenggat at time zone 'Asia/Jakarta')::date) from public.tugas where id = p_asal)
     <> public._semester_dari((p_tenggat at time zone 'Asia/Jakarta')::date) then
    raise exception 'Tenggat remedial harus di semester yang sama dengan tugas asalnya.';
  end if;
end $$;

-- nilai kuis remedial masuk ke kolom remedial tugas asal (yang tertinggi bila lebih dari satu)
create or replace function public._sinkron_remedial()
returns trigger language plpgsql security definer set search_path = public as $$
declare r public.kumpul; v_asal uuid; m numeric;
begin
  if tg_op = 'DELETE' then r := old; else r := new; end if;
  if tg_op = 'UPDATE' and new.nilai is not distinct from old.nilai then return null; end if;
  if tg_op = 'INSERT' and new.nilai is null then return null; end if;
  select remedial_dari into v_asal from public.tugas where id = r.id_tugas;
  if v_asal is null then return null; end if;
  select max(c.nilai) into m from public.kumpul c join public.tugas t on t.id = c.id_tugas where t.remedial_dari = v_asal and c.id_siswa = r.id_siswa;
  update public.kumpul set remedial = m where id_tugas = v_asal and id_siswa = r.id_siswa;
  if not found and m is not null and tg_op <> 'DELETE' then
    insert into public.kumpul (id_tugas, id_siswa, remedial) values (v_asal, r.id_siswa, m);
  end if;
  return null;
end $$;
drop trigger if exists sinkron_remedial on public.kumpul;
create trigger sinkron_remedial after insert or delete or update of nilai on public.kumpul for each row execute function public._sinkron_remedial();

-- p_data: judul, tenggat, durasi, pantau, salin (true = mulai dari soal kuis asal). Hasil: id kuis remedial
create or replace function public.buat_remedial(p_token text, p_tugas uuid, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas; v_tenggat timestamptz; v_id uuid;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.jenis = 'latihan' or t.remedial_dari is not null then raise exception 'Tugas ini tidak bisa diberi remedial.'; end if;
  if trim(coalesce(p_data->>'judul', '')) = '' then raise exception 'Judul tugas wajib diisi.'; end if;
  begin v_tenggat := nullif(p_data->>'tenggat', '')::timestamptz;
  exception when others then v_tenggat := null; end;
  if v_tenggat is null then raise exception 'Tanggal/tenggat belum diisi.'; end if;
  perform public._cek_semester_remedial(p_tugas, v_tenggat);
  insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori, durasi, pantau, batas_keluar, remedial_dari)
  values (t.id_kelas, trim(p_data->>'judul'), 'Kerjakan untuk memperbaiki nilai ' || t.judul || '.', v_tenggat, 'kuis', t.kategori, public._durasi(p_data), coalesce((p_data->>'pantau')::boolean, false), public._batas_keluar(p_data), t.id)
  returning id into v_id;
  if coalesce((p_data->>'salin')::boolean, false) then
    insert into public.soal (id_tugas, nomor, pertanyaan, pilihan, kunci, jenis, gambar, jawab)
    select v_id, nomor, pertanyaan, pilihan, kunci, jenis, gambar, jawab from public.soal where id_tugas = t.id;
  end if;
  return v_id;
end $$;

-- kuis yang boleh dikerjakan siswa yang sedang masuk
create or replace function public._kuis_siswa(p_siswa uuid, p_tugas uuid)
returns public.tugas language plpgsql stable security definer set search_path = public as $$
declare t public.tugas;
begin
  select tg.* into t from public.tugas tg join public.siswa sw on public._kelas_pada(sw.id, public._semester_dari((tg.tenggat at time zone 'Asia/Jakarta')::date)) = public._induk(tg.id_kelas)
   where tg.id = p_tugas and sw.id = p_siswa;
  if not found then raise exception 'Tugas tidak ditemukan.'; end if;
  if t.jenis <> 'kuis' then raise exception 'Tugas ini bukan kuis.'; end if;
  if not exists (select 1 from public.soal where id_tugas = p_tugas) then raise exception 'Soal kuis belum tersedia.'; end if;
  return t;
end $$;

-- akhir waktu ujian seorang siswa: yang lebih dulu antara batas pengerjaan dan penutupan kuis
create or replace function public._akhir_ujian(t public.tugas, m public.kuis_mulai)
returns timestamptz language sql stable security definer set search_path = public as $$
  select case when t.durasi > 0 then least(public._batas_kuis(t, m.id_siswa), m.mulai + make_interval(mins => t.durasi)) else public._batas_kuis(t, m.id_siswa) end
$$;

-- menyaring jawaban, menghitung nilai, dan menyimpannya
create or replace function public._simpan_kuis(t public.tugas, p_siswa uuid, p_jawaban jsonb, p_waktu timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$
declare q public.soal; v jsonb := '{}'::jsonb; x jsonb; n int; sk record;
begin
  for q in select * from public.soal where id_tugas = t.id loop
    x := coalesce(p_jawaban, '{}'::jsonb) -> (q.id::text); n := jsonb_array_length(q.pilihan);
    if x is null then continue; end if;
    if q.jenis in ('pg', 'bs') then
      if (x #>> '{}') ~ '^\d{1,3}$' and (x #>> '{}')::int < n then v := v || jsonb_build_object(q.id::text, (x #>> '{}')::int); end if;
    elsif q.jenis = 'isian' then
      if trim(x #>> '{}') <> '' then v := v || jsonb_build_object(q.id::text, left(trim(x #>> '{}'), 200)); end if;
    elsif q.jenis = 'esai' then
      if trim(x #>> '{}') <> '' then v := v || jsonb_build_object(q.id::text, left(trim(x #>> '{}'), 5000)); end if;
    elsif jsonb_typeof(x) <> 'array' then continue;
    elsif q.jenis = 'ganda' then
      select jsonb_agg(z.e order by z.e) into x from (select distinct e::int e from jsonb_array_elements_text(x) e where e ~ '^\d{1,3}$' and e::int < n) z;
      if x is not null then v := v || jsonb_build_object(q.id::text, x); end if;
    else
      select jsonb_agg(left(coalesce(x ->> g, ''), 500) order by g) into x from generate_series(0, n - 1) g;
      if exists (select 1 from jsonb_array_elements_text(x) e where e <> '') then v := v || jsonb_build_object(q.id::text, x); end if;
    end if;
  end loop;
  select * into sk from public._skor(t.id, v, null);
  insert into public.kumpul as c (id_tugas, id_siswa, jawaban, nilai, waktu, nama_file)
  values (t.id, p_siswa, v, sk.nilai, p_waktu, public._ket_kuis(sk.benar, sk.total, sk.esai))
  on conflict (id_tugas, id_siswa) do update set jawaban = excluded.jawaban, nilai = excluded.nilai, waktu = excluded.waktu, nama_file = excluded.nama_file, skor_esai = null;
  return jsonb_build_object('nilai', public._num(sk.nilai), 'benar', sk.benar, 'total', sk.total, 'esai', sk.esai, 'waktu', public._iso(p_waktu),
    'status', case when p_waktu > t.tenggat then 'Terlambat' else 'Tepat waktu' end);
end $$;

create or replace function public._cek_belum_kuis(t public.tugas, p_siswa uuid)
returns void language plpgsql security definer set search_path = public as $$
declare c public.kumpul;
begin
  select * into c from public.kumpul where id_tugas = t.id and id_siswa = p_siswa for update;
  if c.jawaban is not null then raise exception 'Kuis ini sudah kamu kerjakan.'; end if;
  if c.nilai is not null then raise exception 'Tugas sudah dinilai.'; end if;
end $$;

-- hasil: sisa waktu dalam detik, supaya jam HP siswa yang salah tidak berpengaruh
create or replace function public.mulai_kuis(p_token text, p_tugas uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); t public.tugas := public._kuis_siswa(s.id_user, p_tugas); m public.kuis_mulai;
begin
  perform public._cek_belum_kuis(t, s.id_user);
  select * into m from public.kuis_mulai where id_tugas = p_tugas and id_siswa = s.id_user;
  if not found then
    if t.remedial_dari is not null and not public._ikut_remedial(s.id_user, t) then raise exception 'Kuis remedial ini bukan untukmu.'; end if;
    if now() > public._batas_kuis(t, s.id_user) then raise exception 'Kuis sudah ditutup. Minta izin susulan ke gurumu.'; end if;
    insert into public.kuis_mulai (id_tugas, id_siswa) values (p_tugas, s.id_user) on conflict do nothing;
    select * into m from public.kuis_mulai where id_tugas = p_tugas and id_siswa = s.id_user;
  end if;
  return jsonb_build_object('mulai', public._iso(m.mulai), 'sisa', greatest(0, extract(epoch from public._akhir_ujian(t, m) - now()))::int,
    'keluar', m.keluar, 'detik', m.detik, 'terkunci', m.terkunci, 'dibuka', m.dibuka, 'jawaban', coalesce(m.jawaban, '{}'::jsonb));
end $$;

-- jawaban sementara dan catatan keluar halaman. keluar dan detik = jumlah seluruhnya, jadi kiriman yang terulang tidak dihitung dua kali
create or replace function public.catat_kuis(p_token text, p_tugas uuid, p_jawaban jsonb, p_keluar int, p_detik int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); t public.tugas; m public.kuis_mulai; v_akhir timestamptz;
begin
  select * into m from public.kuis_mulai where id_tugas = p_tugas and id_siswa = s.id_user for update;
  if not found then raise exception 'Kuis belum dimulai.'; end if;
  if exists (select 1 from public.kumpul where id_tugas = p_tugas and id_siswa = s.id_user and jawaban is not null) then return jsonb_build_object('selesai', true); end if;
  select * into t from public.tugas where id = p_tugas;
  v_akhir := public._akhir_ujian(t, m);
  if length(coalesce(p_jawaban, '{}'::jsonb)::text) > 100000 then raise exception 'Jawaban terlalu panjang.'; end if;
  update public.kuis_mulai set keluar = greatest(keluar, least(coalesce(p_keluar, 0), 9999)), detik = greatest(detik, least(coalesce(p_detik, 0), 999999)),
         terakhir_keluar = case when coalesce(p_keluar, 0) > keluar then now() else terakhir_keluar end,
         terkunci = terkunci or t.pantau and t.batas_keluar > 0 and greatest(keluar, least(coalesce(p_keluar, 0), 9999)) - dibuka >= t.batas_keluar,
         -- selama terkunci jawaban tidak bisa diubah
         jawaban = case when p_jawaban is not null and not terkunci and now() <= v_akhir + interval '2 minutes' then p_jawaban else jawaban end
   where id_tugas = p_tugas and id_siswa = s.id_user returning * into m;
  return jsonb_build_object('sisa', greatest(0, extract(epoch from v_akhir - now()))::int, 'terkunci', m.terkunci, 'dibuka', m.dibuka);
end $$;

create or replace function public.kirim_kuis(p_token text, p_tugas uuid, p_jawaban jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); t public.tugas := public._kuis_siswa(s.id_user, p_tugas); m public.kuis_mulai; v_akhir timestamptz;
begin
  perform public._cek_belum_kuis(t, s.id_user);
  if t.durasi > 0 or t.pantau then
    select * into m from public.kuis_mulai where id_tugas = p_tugas and id_siswa = s.id_user for update;
    if not found then raise exception 'Kuis ini harus dimulai dari tombol Mulai kuis. Tutup lalu buka lagi aplikasinya.'; end if;
    v_akhir := public._akhir_ujian(t, m);
    if m.terkunci then
      if now() < v_akhir then raise exception 'Pekerjaanmu terkunci karena keluar dari halaman ujian. Minta gurumu membukanya.'; end if;
      return public._simpan_kuis(t, s.id_user, m.jawaban, v_akhir);
    end if;
    -- waktunya sudah habis: yang dinilai adalah jawaban yang tersimpan sebelum waktu habis
    if now() > v_akhir + interval '2 minutes' then
      return public._simpan_kuis(t, s.id_user, m.jawaban, v_akhir) || '{"telat": true}'::jsonb;
    end if;
    return public._simpan_kuis(t, s.id_user, p_jawaban, least(now(), v_akhir));
  end if;
  if t.remedial_dari is not null and not public._ikut_remedial(s.id_user, t) then raise exception 'Kuis remedial ini bukan untukmu.'; end if;
  -- kelonggaran 2 menit untuk sinyal yang lambat
  if now() > public._batas_kuis(t, s.id_user) + interval '2 minutes' then
    raise exception 'Kuis sudah ditutup. Jawabanmu masih tersimpan di perangkat ini. Minta izin susulan ke gurumu.';
  end if;
  return public._simpan_kuis(t, s.id_user, p_jawaban, now());
end $$;

-- guru membuka halaman pantau: ujian yang waktunya habis tetapi belum terkirim dinilai dari jawaban yang tersimpan
create or replace function public.selesaikan_kuis(p_token text, p_tugas uuid)
returns int language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas := public._cek_tugas(s.id_user, p_tugas); m public.kuis_mulai; n int := 0;
begin
  if t.jenis <> 'kuis' or not (t.durasi > 0 or t.pantau) or not exists (select 1 from public.soal where id_tugas = p_tugas) then return 0; end if;
  for m in select x.* from public.kuis_mulai x where x.id_tugas = p_tugas for update loop
    continue when now() <= public._akhir_ujian(t, m) + interval '2 minutes';
    continue when exists (select 1 from public.kumpul where id_tugas = p_tugas and id_siswa = m.id_siswa and (jawaban is not null or nilai is not null));
    perform public._simpan_kuis(t, m.id_siswa, m.jawaban, public._akhir_ujian(t, m));
    n := n + 1;
  end loop;
  return n;
end $$;

-- siswa yang keluar dari halaman ujian dalam 12 jam terakhir, untuk peringatan di tempat guru
create or replace function public.pantau_ujian(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return (select coalesce(jsonb_agg(z.o order by z.w desc), '[]'::jsonb) from (
    select m.terakhir_keluar w, jsonb_build_object('idTugas', t.id, 'judul', t.judul, 'kelas', k.nama, 'idSiswa', x.id, 'nama', x.nama, 'keluar', m.keluar, 'dibuka', m.dibuka,
             'terkunci', m.terkunci, 'waktu', public._iso(m.terakhir_keluar),
             'selesai', now() > public._akhir_ujian(t, m) or exists (select 1 from public.kumpul c where c.id_tugas = t.id and c.id_siswa = x.id and (c.jawaban is not null or c.nilai is not null))) o
      from public.kuis_mulai m join public.tugas t on t.id = m.id_tugas join public.kelas k on k.id = t.id_kelas join public.siswa x on x.id = m.id_siswa
     where k.id_guru = s.id_user and t.pantau and m.terakhir_keluar > now() - interval '12 hours'
     order by m.terakhir_keluar desc limit 100) z);
end $$;

create or replace function public.buka_kunci(p_token text, p_tugas uuid, p_siswa uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_tugas(s.id_user, p_tugas);
  update public.kuis_mulai set terkunci = false, dibuka = keluar where id_tugas = p_tugas and id_siswa = p_siswa;
  return found;
end $$;

-- p_skor: {"<id soal esai>": 0 sampai 100}. Nilai kuis keluar setelah semua esai yang dijawab diberi skor.
create or replace function public.nilai_esai(p_token text, p_tugas uuid, p_siswa uuid, p_skor jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); c public.kumpul; q public.soal; v jsonb; x text; sk record;
begin
  perform public._cek_tugas(s.id_user, p_tugas);
  select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = p_siswa and jawaban is not null for update;
  if not found then raise exception 'Siswa ini belum mengerjakan.'; end if;
  v := coalesce(c.skor_esai, '{}'::jsonb);
  for q in select * from public.soal where id_tugas = p_tugas and jenis = 'esai' loop
    x := trim(coalesce(p_skor->>(q.id::text), ''));
    continue when x = '';
    if x !~ '^\d{1,3}(\.\d+)?$' or x::numeric > 100 then raise exception 'Skor esai harus antara 0 dan 100.'; end if;
    v := v || jsonb_build_object(q.id::text, x::numeric);
  end loop;
  select * into sk from public._skor(p_tugas, c.jawaban, v);
  update public.kumpul set skor_esai = v, nilai = sk.nilai, nama_file = public._ket_kuis(sk.benar, sk.total, sk.esai) where id = c.id;
  return true;
end $$;

-- halaman Buat soal: tugas dan soalnya dibuat sekaligus, jadi tidak ada kuis kosong bila salah satunya gagal. Hasil: jumlah kelas
create or replace function public.buat_kuis(p_token text, p_data jsonb, p_soal jsonb)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare v_ids uuid[]; i uuid;
begin
  if coalesce(p_data->>'jenis', '') not in ('kuis', 'latihan') then raise exception 'Pilih kuis atau latihan.'; end if;
  if jsonb_typeof(coalesce(p_soal, 'null'::jsonb)) <> 'array' or jsonb_array_length(p_soal) = 0 then raise exception 'Belum ada soal.'; end if;
  v_ids := public._buat_tugas(p_token, p_data);
  foreach i in array v_ids loop perform public.simpan_soal(p_token, i, p_soal); end loop;
  return cardinality(v_ids);
end $$;

-- ---------------------------------------------------------------------
--  Pengumuman kelas
-- ---------------------------------------------------------------------
create or replace function public.simpan_pengumuman(p_token text, p_data jsonb)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_ids uuid[]; i uuid;
        v_judul text := trim(coalesce(p_data->>'judul', '')); v_isi text := trim(coalesce(p_data->>'isi', ''));
        v_pin boolean := coalesce((p_data->>'sematkan')::boolean, false);
begin
  if v_judul = '' then raise exception 'Judul pengumuman wajib diisi.'; end if;
  if coalesce(p_data->>'id', '') <> '' then
    update public.pengumuman p set judul = v_judul, isi = v_isi, sematkan = v_pin
      from public.kelas k where p.id = (p_data->>'id')::uuid and k.id = p.id_kelas and k.id_guru = s.id_user;
    if not found then raise exception 'Pengumuman tidak ditemukan.'; end if;
    return 1;
  end if;
  select coalesce(array_agg(distinct x::uuid), '{}') into v_ids
    from jsonb_array_elements_text(coalesce(p_data->'idKelasList', '[]'::jsonb)) x;
  if cardinality(v_ids) = 0 then raise exception 'Pilih minimal satu kelas.'; end if;
  foreach i in array v_ids loop perform public._cek_kelas(s.id_user, i); end loop;
  insert into public.pengumuman (id_kelas, judul, isi, sematkan) select k, v_judul, v_isi, v_pin from unnest(v_ids) k;
  return cardinality(v_ids);
end $$;

create or replace function public.hapus_pengumuman(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  delete from public.pengumuman p using public.kelas k where p.id = p_id and k.id = p.id_kelas and k.id_guru = s.id_user;
  if not found then raise exception 'Pengumuman tidak ditemukan.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Bank materi
-- ---------------------------------------------------------------------
create or replace function public.simpan_materi(p_token text, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_ids uuid[]; i uuid; v_id uuid; m public.materi;
        v_judul text := trim(coalesce(p_data->>'judul', '')); v_tautan text := trim(coalesce(p_data->>'tautan', ''));
        v_file text := coalesce(p_data->>'filePath', ''); v_kartu jsonb := '[]'::jsonb;
begin
  if v_judul = '' then raise exception 'Judul materi wajib diisi.'; end if;
  -- kartu belajar: [{"d":"istilah","b":"arti"}, ...]
  select coalesce(jsonb_agg(jsonb_build_object('d', left(trim(e->>'d'), 300), 'b', left(trim(e->>'b'), 600))), '[]'::jsonb)
    into v_kartu
    from jsonb_array_elements(case when jsonb_typeof(p_data->'kartu') = 'array' then p_data->'kartu' else '[]'::jsonb end) e
   where trim(coalesce(e->>'d', '')) <> '' and trim(coalesce(e->>'b', '')) <> '';
  if jsonb_array_length(v_kartu) > 300 then raise exception 'Kartu belajar maksimal 300 kartu per materi.'; end if;
  if v_tautan <> '' and v_tautan !~* '^https?://' then raise exception 'Tautan harus diawali http:// atau https://'; end if;
  if v_file <> '' and v_file !~ '^drive:[A-Za-z0-9_-]{10,}$' and v_file not like s.id_user::text || '/%' then
    raise exception 'Berkas materi tidak valid.';
  end if;
  select coalesce(array_agg(distinct x::uuid), '{}') into v_ids
    from jsonb_array_elements_text(coalesce(p_data->'kelas', '[]'::jsonb)) x;
  foreach i in array v_ids loop perform public._cek_kelas(s.id_user, i); end loop;
  if coalesce(p_data->>'id', '') <> '' then
    select * into m from public.materi where id = (p_data->>'id')::uuid and id_guru = s.id_user;
    if not found then raise exception 'Materi tidak ditemukan.'; end if;
    update public.materi set judul = v_judul, deskripsi = trim(coalesce(p_data->>'deskripsi', '')), kelas = v_ids,
           tautan = v_tautan, kartu = v_kartu,
           file_path = case when coalesce((p_data->>'hapusFile')::boolean, false) then '' when v_file <> '' then v_file else file_path end,
           file_nama = case when coalesce((p_data->>'hapusFile')::boolean, false) then '' when v_file <> '' then left(coalesce(p_data->>'fileNama', 'materi'), 120) else file_nama end
     where id = m.id;
    return m.id;
  end if;
  if v_file = '' and v_tautan = '' and trim(coalesce(p_data->>'deskripsi', '')) = '' and jsonb_array_length(v_kartu) = 0 then
    raise exception 'Isi materi: lampirkan file, tautan, deskripsi, atau kartu belajar.';
  end if;
  insert into public.materi (id_guru, judul, deskripsi, kelas, file_path, file_nama, tautan, kartu)
  values (s.id_user, v_judul, trim(coalesce(p_data->>'deskripsi', '')), v_ids, v_file,
          case when v_file = '' then '' else left(coalesce(p_data->>'fileNama', 'materi'), 120) end, v_tautan, v_kartu)
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.hapus_materi(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  delete from public.materi where id = p_id and id_guru = s.id_user;
  if not found then raise exception 'Materi tidak ditemukan.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Catatan sikap siswa
-- ---------------------------------------------------------------------
create or replace function public.simpan_sikap(p_token text, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_kelas uuid; v_id uuid; v_tgl date;
begin
  select x.id_kelas into v_kelas from public.siswa x where x.id = (p_data->>'idSiswa')::uuid;
  if v_kelas is null then raise exception 'Siswa tidak ditemukan.'; end if;
  perform public._cek_kelas(s.id_user, v_kelas);
  begin v_tgl := (p_data->>'tanggal')::date; exception when others then v_tgl := null; end;
  if v_tgl is null then raise exception 'Tanggal tidak valid.'; end if;
  if coalesce(p_data->>'jenis', '') not in ('positif', 'perlu') then raise exception 'Pilih jenis catatan.'; end if;
  if trim(coalesce(p_data->>'catatan', '')) = '' then raise exception 'Isi catatan wajib diisi.'; end if;
  if coalesce(p_data->>'id', '') <> '' then
    update public.sikap c set tanggal = v_tgl, jenis = p_data->>'jenis', aspek = trim(coalesce(p_data->>'aspek', '')),
           catatan = trim(p_data->>'catatan')
      from public.kelas k where c.id = (p_data->>'id')::uuid and k.id = c.id_kelas and k.id_guru = s.id_user
    returning c.id into v_id;
    if v_id is null then raise exception 'Catatan tidak ditemukan.'; end if;
    return v_id;
  end if;
  insert into public.sikap (id_kelas, id_siswa, tanggal, jenis, aspek, catatan)
  values (v_kelas, (p_data->>'idSiswa')::uuid, v_tgl, p_data->>'jenis', trim(coalesce(p_data->>'aspek', '')), trim(p_data->>'catatan'))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.hapus_sikap(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  delete from public.sikap c using public.kelas k where c.id = p_id and k.id = c.id_kelas and k.id_guru = s.id_user;
  if not found then raise exception 'Catatan tidak ditemukan.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Jadwal: salin dari semester lain
-- ---------------------------------------------------------------------
create or replace function public.salin_jadwal(p_token text, p_dari text, p_ke text)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); n int;
begin
  if coalesce(p_dari, '') !~ '^\d{4}-[12]$' or coalesce(p_ke, '') !~ '^\d{4}-[12]$' or p_dari = p_ke then
    raise exception 'Semester tidak valid.';
  end if;
  if exists (select 1 from public.jadwal j join public.kelas k on k.id = j.id_kelas where k.id_guru = s.id_user and j.semester = p_ke) then
    raise exception 'Semester tujuan sudah punya jadwal. Hapus dulu jadwalnya jika ingin menyalin ulang.';
  end if;
  insert into public.jadwal (id_kelas, hari, mulai, selesai, jam_ke, ruang, catatan, semester)
  select j.id_kelas, j.hari, j.mulai, j.selesai, j.jam_ke, j.ruang, j.catatan, p_ke
    from public.jadwal j join public.kelas k on k.id = j.id_kelas where k.id_guru = s.id_user and j.semester = p_dari;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'Semester asal tidak punya jadwal.'; end if;
  return n;
end $$;

-- ---------------------------------------------------------------------
--  Cadangan (backup): dipanggil Apps Script dengan kunci rahasia
-- ---------------------------------------------------------------------
-- pelanggaran dan pelanggaran_jenis hanya ada bila filenya pernah dijalankan
create or replace function public.ekspor_semua()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v jsonb := '{}'::jsonb; isi jsonb; n text;
begin
  foreach n in array array['guru', 'kelas', 'siswa', 'tugas', 'soal', 'kumpul', 'pertemuan', 'absen',
    'jadwal', 'pengumuman', 'materi', 'sikap', 'skor_game', 'soal_game', 'wali_kelas', 'wali_biodata',
    'wali_harian', 'wali_catatan', 'tanya', 'tanya_balas', 'tukin', 'deskripsi_rapor', 'kuis_susulan', 'riwayat_kelas', 'lab_kerja', 'bank_soal', 'kuis_mulai', 'kirim_ulang', 'rekap_manual', 'kisi', 'pelanggaran',
    'pelanggaran_jenis'] loop
    continue when to_regclass('public.' || n) is null;
    execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb) from public.%I x', n) into isi;
    v := v || jsonb_build_object(n, isi);
  end loop;
  -- satu sel Google Sheet memuat paling banyak 50.000 huruf, jadi isi gambar dibagi ke beberapa kolom
  select coalesce(jsonb_agg(jsonb_build_object('id_guru', x.id_guru, 'id', x.id, 'dibuat', x.dibuat, 'data1', substr(x.data, 1, 45000), 'data2', substr(x.data, 45001, 45000),
    'data3', substr(x.data, 90001, 45000), 'data4', substr(x.data, 135001, 45000), 'data5', substr(x.data, 180001, 45000))), '[]'::jsonb) into isi from public.gambar_soal x;
  v := v || jsonb_build_object('gambar_soal', isi);
  if to_regclass('public.materi_isi') is not null then
    select coalesce(jsonb_agg(jsonb_build_object('id_guru', x.id_guru, 'id', x.id, 'dibuat', x.dibuat, 'data1', substr(x.data, 1, 45000), 'data2', substr(x.data, 45001, 45000),
      'data3', substr(x.data, 90001, 45000), 'data4', substr(x.data, 135001, 45000), 'data5', substr(x.data, 180001, 45000))), '[]'::jsonb) into isi from public.materi_gambar x;
    v := v || jsonb_build_object('materi_gambar', isi);
    select coalesce(jsonb_agg(jsonb_build_object('id_materi', x.id_materi, 'bagian', b, 'isi', substr(x.isi, (b - 1) * 45000 + 1, 45000), 'info', x.info, 'gambar', x.gambar, 'diubah', x.diubah) order by x.id_materi, b), '[]'::jsonb)
      into isi from public.materi_isi x cross join lateral generate_series(1, (length(x.isi) + 44999) / 45000) b;
    v := v || jsonb_build_object('materi_isi', isi);
  end if;
  return v;
end $$;
-- pembungkus dari file SQL terpisah yang lama, sudah tidak dipakai
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like '\_ekspor\_%' loop
    execute format('drop function %s', f.sig);
  end loop;
end $$;

-- ---------------------------------------------------------------------
--  Kirim ulang tugas yang sudah dinilai
-- ---------------------------------------------------------------------
create or replace function public._boleh_ulang(p_tugas uuid, p_siswa uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.kirim_ulang where id_tugas = p_tugas and id_siswa = p_siswa and status in ('izin', 'terkirim'))
$$;

-- File baru sudah tercatat pada p_siswa. Teman sekelompok yang sudah dinilai dan memakai file lama yang sama ikut mendapat file baru.
create or replace function public._catat_ulang(p_tugas uuid, p_siswa uuid, p_lama text)
returns void language plpgsql security definer set search_path = public as $$
declare v_ids uuid[];
begin
  with ubah as (
    update public.kumpul k set file_path = c.file_path, nama_file = c.nama_file, oleh = c.oleh
      from public.kumpul c join public.tugas t on t.id = c.id_tugas
     where c.id_tugas = p_tugas and c.id_siswa = p_siswa and k.id_tugas = p_tugas and k.id_siswa <> p_siswa
       and k.nilai is not null and k.file_path = p_lama and p_lama <> '' and jsonb_typeof(t.kelompok) = 'array'
       and exists (select 1 from jsonb_array_elements(t.kelompok) e where e->'anggota' ? p_siswa::text and e->'anggota' ? k.id_siswa::text)
    returning k.id_siswa)
  select array_agg(id_siswa) into v_ids from ubah;
  insert into public.kirim_ulang (id_tugas, id_siswa, status, dikirim)
  select p_tugas, x, 'terkirim', now() from unnest(array_append(v_ids, p_siswa)) x
  on conflict (id_tugas, id_siswa) do update set status = 'terkirim', dikirim = now();
end $$;

create or replace function public.minta_kirim_ulang(p_token text, p_tugas uuid, p_alasan text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); v text := trim(coalesce(p_alasan, ''));
begin
  if v = '' then raise exception 'Tulis alasannya dulu.'; end if;
  if length(v) > 500 then raise exception 'Alasan maksimal 500 huruf.'; end if;
  if not exists (select 1 from public.kumpul c join public.tugas t on t.id = c.id_tugas
                  where c.id_tugas = p_tugas and c.id_siswa = s.id_user and t.jenis = 'unggah' and c.file_path <> '' and c.nilai is not null) then
    raise exception 'Kirim ulang hanya untuk file tugas yang sudah dinilai.';
  end if;
  insert into public.kirim_ulang as r (id_tugas, id_siswa, status, alasan) values (p_tugas, s.id_user, 'minta', v)
  on conflict (id_tugas, id_siswa) do update set status = 'minta', alasan = excluded.alasan, dibuat = now(), catatan = '', dijawab = null, dikirim = null
   where r.status = 'selesai';
  if not found then raise exception 'Kamu sudah pernah meminta kirim ulang untuk tugas ini.'; end if;
  return true;
end $$;

-- p_status: izin (juga bisa tanpa permintaan siswa), tolak, atau kosong = izin dibatalkan
create or replace function public.atur_kirim_ulang(p_token text, p_tugas uuid, p_siswa uuid, p_status text, p_catatan text default '')
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas := public._cek_tugas(s.id_user, p_tugas);
begin
  if p_status = 'izin' then
    if t.jenis <> 'unggah' or not exists (select 1 from public.kumpul where id_tugas = p_tugas and id_siswa = p_siswa and file_path <> '' and nilai is not null) then
      raise exception 'Kirim ulang hanya untuk file tugas yang sudah dinilai.';
    end if;
    insert into public.kirim_ulang as r (id_tugas, id_siswa, status, dijawab) values (p_tugas, p_siswa, 'izin', now())
    on conflict (id_tugas, id_siswa) do update set status = 'izin', catatan = '', dijawab = now(), dikirim = null where r.status <> 'terkirim';
  elsif p_status = 'tolak' then
    update public.kirim_ulang set status = 'tolak', catatan = left(trim(coalesce(p_catatan, '')), 300), dijawab = now()
     where id_tugas = p_tugas and id_siswa = p_siswa and status = 'minta';
  elsif coalesce(p_status, '') = '' then
    delete from public.kirim_ulang where id_tugas = p_tugas and id_siswa = p_siswa and status = 'izin';
  else
    raise exception 'Pilihan tidak dikenal.';
  end if;
  if not found then raise exception 'Permintaan ini sudah berubah. Buka lagi halaman tugasnya.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  File: hanya dipanggil oleh edge function "berkas" (kunci service role)
-- ---------------------------------------------------------------------
create or replace function public.izin_berkas(p_token text, p_aksi text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token); t public.tugas; c public.kumpul;
        v_nama text := left(regexp_replace(coalesce(nullif(p_data->>'nama', ''), 'berkas'), '[^A-Za-z0-9._-]+', '_', 'g'), 80);
        v_acak text := encode(extensions.gen_random_bytes(5), 'hex');
begin
  perform public._tolak_demo(s);
  if p_aksi = 'unggah_tugas' then
    if s.peran <> 'siswa' then raise exception 'Akses ditolak.'; end if;
    select tg.* into t from public.tugas tg join public.siswa x on public._kelas_pada(x.id, public._semester_dari((tg.tenggat at time zone 'Asia/Jakarta')::date)) = public._induk(tg.id_kelas)
     where tg.id = (p_data->>'idTugas')::uuid and x.id = s.id_user;
    if not found then raise exception 'Tugas tidak ditemukan.'; end if;
    if t.jenis <> 'unggah' then raise exception 'Tugas ini tidak memerlukan unggah file.'; end if;
    if exists (select 1 from public.kumpul where id_tugas = t.id and id_siswa = s.id_user and nilai is not null) and not public._boleh_ulang(t.id, s.id_user) then
      raise exception 'Tugas sudah dinilai, tidak bisa dikirim ulang.';
    end if;
    return jsonb_build_object('bucket', 'tugas',
      'path', t.id_kelas || '/' || t.id || '/' || s.id_user || '/' || v_acak || '-' || v_nama,
      'info', (select jsonb_build_object('kelas', k.nama || coalesce((select ' ' || m.mapel from public.kelas m where m.id = t.id_kelas and m.induk is not null), ''), 'tugas', t.judul, 'nis', x.nis, 'nama', x.nama)
                 from public.siswa x join public.kelas k on k.id = x.id_kelas where x.id = s.id_user));
  elsif p_aksi = 'unggah_bukti' then
    if s.peran <> 'guru' then raise exception 'Akses ditolak.'; end if;
    perform public._cek_kelas(s.id_user, (p_data->>'idKelas')::uuid);
    return jsonb_build_object('bucket', 'tugas', 'path', '',
      'info', (select jsonb_build_object('kelas', k.nama, 'nis', x.nis, 'nama', x.nama, 'tanggal', coalesce(p_data->>'tanggal', ''))
                 from public.siswa x cross join public.kelas k
                where x.id = (p_data->>'idSiswa')::uuid and k.id = (p_data->>'idKelas')::uuid and public._siswa_di(k.id, x.id)));
  elsif p_aksi in ('unggah_lampiran', 'unggah_materi') then
    if s.peran <> 'guru' then raise exception 'Akses ditolak.'; end if;
    return jsonb_build_object('bucket', 'lampiran', 'path', s.id_user || '/' || v_acak || '-' || v_nama);
  elsif p_aksi = 'lihat' then
    select * into c from public.kumpul where id = (p_data->>'idKumpul')::uuid;
    if not found or c.file_path = '' then raise exception 'File tidak ditemukan.'; end if;
    if s.peran = 'guru' then perform public._cek_tugas(s.id_user, c.id_tugas);
    elsif c.id_siswa <> s.id_user then raise exception 'Akses ditolak.'; end if;
    return jsonb_build_object('bucket', 'tugas', 'path', c.file_path);
  end if;
  raise exception 'Aksi tidak dikenal.';
end $$;

create or replace function public.kumpul_file(p_token text, p_tugas uuid, p_path text, p_nama text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); t public.tugas; c public.kumpul; v_lama text := ''; v_ulang boolean := false;
begin
  select tg.* into t from public.tugas tg join public.siswa x on public._kelas_pada(x.id, public._semester_dari((tg.tenggat at time zone 'Asia/Jakarta')::date)) = public._induk(tg.id_kelas)
   where tg.id = p_tugas and x.id = s.id_user;
  if not found then raise exception 'Tugas tidak ditemukan.'; end if;
  if t.jenis <> 'unggah' then raise exception 'Tugas ini tidak memerlukan unggah file.'; end if;
  if coalesce(p_path, '') not like t.id_kelas || '/' || t.id || '/' || s.id_user || '/%' then
    raise exception 'Berkas tidak valid.';
  end if;
  if not exists (select 1 from storage.objects where bucket_id = 'tugas' and name = p_path) then
    raise exception 'File belum terunggah, silakan kirim ulang.';
  end if;
  select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = s.id_user for update;
  if found then
    v_ulang := c.nilai is not null;
    if v_ulang and not public._boleh_ulang(p_tugas, s.id_user) then raise exception 'Tugas sudah dinilai, tidak bisa dikirim ulang.'; end if;
    v_lama := c.file_path;
    update public.kumpul set file_path = p_path, nama_file = left(coalesce(nullif(p_nama, ''), 'tugas'), 120), oleh = s.id_user,
           waktu = case when v_ulang then waktu else now() end -- kirim ulang seizin guru tidak dihitung terlambat
     where id = c.id;
  else
    insert into public.kumpul (id_tugas, id_siswa, file_path, nama_file, oleh)
    values (p_tugas, s.id_user, p_path, left(coalesce(nullif(p_nama, ''), 'tugas'), 120), s.id_user);
  end if;
  if v_ulang then perform public._catat_ulang(p_tugas, s.id_user, v_lama); end if;
  perform public._bagi_kelompok(p_tugas, s.id_user);
  -- file lama tidak dihapus bila masih tercatat pada anggota lain yang sudah dinilai
  if exists (select 1 from public.kumpul where id_tugas = p_tugas and file_path = v_lama) then v_lama := ''; end if;
  return jsonb_build_object('waktu', public._iso(now()),
    'status', case when (case when v_ulang then c.waktu else now() end) > t.tenggat then 'Terlambat' else 'Tepat waktu' end, 'lama', v_lama);
end $$;

-- Siswa selesai mengunggah ke Google Drive (dipanggil oleh Apps Script penyimpanan Drive)
create or replace function public.kumpul_drive(p_token text, p_tugas uuid, p_file text, p_nama text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); t public.tugas; c public.kumpul; v_lama text := ''; v_ulang boolean := false;
begin
  if coalesce(p_file, '') !~ '^[A-Za-z0-9_-]{10,}$' then raise exception 'Berkas tidak valid.'; end if;
  select tg.* into t from public.tugas tg join public.siswa x on public._kelas_pada(x.id, public._semester_dari((tg.tenggat at time zone 'Asia/Jakarta')::date)) = public._induk(tg.id_kelas)
   where tg.id = p_tugas and x.id = s.id_user;
  if not found then raise exception 'Tugas tidak ditemukan.'; end if;
  if t.jenis <> 'unggah' then raise exception 'Tugas ini tidak memerlukan unggah file.'; end if;
  select * into c from public.kumpul where id_tugas = p_tugas and id_siswa = s.id_user for update;
  if found then
    v_ulang := c.nilai is not null;
    if v_ulang and not public._boleh_ulang(p_tugas, s.id_user) then raise exception 'Tugas sudah dinilai, tidak bisa dikirim ulang.'; end if;
    v_lama := c.file_path;
    update public.kumpul set file_path = 'drive:' || p_file, nama_file = left(coalesce(nullif(p_nama, ''), 'tugas'), 120), oleh = s.id_user,
           waktu = case when v_ulang then waktu else now() end -- kirim ulang seizin guru tidak dihitung terlambat
     where id = c.id;
  else
    insert into public.kumpul (id_tugas, id_siswa, file_path, nama_file, oleh)
    values (p_tugas, s.id_user, 'drive:' || p_file, left(coalesce(nullif(p_nama, ''), 'tugas'), 120), s.id_user);
  end if;
  if v_ulang then perform public._catat_ulang(p_tugas, s.id_user, v_lama); end if;
  perform public._bagi_kelompok(p_tugas, s.id_user);
  -- file lama tidak dihapus bila masih tercatat pada anggota lain yang sudah dinilai
  if exists (select 1 from public.kumpul where id_tugas = p_tugas and file_path = v_lama) then v_lama := ''; end if;
  return jsonb_build_object('waktu', public._iso(now()),
    'status', case when (case when v_ulang then c.waktu else now() end) > t.tenggat then 'Terlambat' else 'Tepat waktu' end, 'lama', v_lama);
end $$;

-- ---------------------------------------------------------------------
--  Profil: avatar & foto (foto kecil disimpan sebagai data URL JPEG/WebP)
-- ---------------------------------------------------------------------
create or replace function public.simpan_profil(p_token text, p_avatar text, p_foto text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token); v_av text := coalesce(p_avatar, ''); v_foto text := coalesce(p_foto, '');
begin
  perform public._tolak_demo(s);
  if v_av !~ '^[a-z0-9:#-]{0,40}$' then raise exception 'Avatar tidak valid.'; end if;
  if v_foto <> '' and (length(v_foto) > 60000 or v_foto !~ '^data:image/(jpeg|webp);base64,[A-Za-z0-9+/=]+$') then
    raise exception 'Foto tidak valid atau terlalu besar.';
  end if;
  if s.peran = 'guru' then update public.guru set avatar = v_av, foto = v_foto where id = s.id_user;
  else update public.siswa set avatar = v_av, foto = v_foto where id = s.id_user; end if;
  return jsonb_build_object('avatar', v_av, 'foto', v_foto);
end $$;

-- Data guru: nama, username (perlu kata sandi), dan mata pelajaran tiap kelas. p_data.mapel = { id kelas: mapel }
create or replace function public.ubah_profil_guru(p_token text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); g public.guru; m record;
        v_nama text := trim(coalesce(p_data->>'nama', '')); v_user text := trim(coalesce(p_data->>'username', ''));
begin
  perform public._tolak_demo(s);
  if v_nama = '' then raise exception 'Nama lengkap wajib diisi.'; end if;
  if length(v_nama) > 100 then raise exception 'Nama lengkap maksimal 100 huruf.'; end if;
  select * into g from public.guru where id = s.id_user for update;
  if v_user <> g.username then
    if v_user !~ '^\S{3,40}$' then raise exception 'Username harus 3 sampai 40 karakter, tanpa spasi.'; end if;
    if not public._cocok(coalesce(p_data->>'sandi', ''), g.hash) then raise exception 'Kata sandi salah. Username belum diubah.'; end if;
    if exists (select 1 from public.guru where lower(username) = lower(v_user) and id <> s.id_user) then raise exception 'Username sudah dipakai.'; end if;
  end if;
  for m in select key::uuid as id, trim(value) as mapel from jsonb_each_text(coalesce(p_data->'mapel', '{}'::jsonb)) loop
    perform public._cek_kelas(s.id_user, m.id);
    if length(m.mapel) > 80 then raise exception 'Mata pelajaran maksimal 80 huruf.'; end if;
    update public.kelas set mapel = m.mapel where id = m.id;
  end loop;
  update public.guru set nama = v_nama, username = v_user where id = s.id_user;
  return jsonb_build_object('nama', v_nama, 'username', v_user);
end $$;

-- Nomor WhatsApp guru untuk tombol chat di aplikasi siswa
alter table public.guru add column if not exists wa text not null default '';

-- guru: nomornya sendiri. siswa: nomor guru di kelasnya.
create or replace function public.wa_guru(p_token text)
returns text language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'guru' then return (select g.wa from public.guru g where g.id = s.id_user); end if;
  return (select g.wa from public.siswa x join public.kelas k on k.id = x.id_kelas join public.guru g on g.id = k.id_guru where x.id = s.id_user);
end $$;

create or replace function public.simpan_wa_guru(p_token text, p_wa text)
returns text language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := regexp_replace(coalesce(p_wa, ''), '[[:space:]().-]', '', 'g');
begin
  perform public._tolak_demo(s);
  if v <> '' and v !~ '^(\+?62|0)?8[0-9]{7,12}$' then raise exception 'Nomor WA belum benar. Contoh: 081234567890.'; end if;
  update public.guru set wa = v where id = s.id_user;
  return v;
end $$;

-- foto siswa satu kelas (dimuat terpisah agar data utama tetap ringan)
create or replace function public.foto_kelas(p_token text, p_kelas uuid)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  return (select coalesce(jsonb_object_agg(x.id, x.foto), '{}'::jsonb) from public.siswa x
           where x.id_kelas = public._induk(p_kelas) and x.foto <> '');
end $$;

-- ---------------------------------------------------------------------
--  Game biologi: skor, papan skor kelas, soal dari guru
-- ---------------------------------------------------------------------
create or replace function public.kirim_skor(p_token text, p_game text, p_skor int)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); v_maks int;
begin
  -- nama game bebas (game baru tidak perlu mengubah database), tetapi jumlahnya dibatasi
  if coalesce(p_game, '') !~ '^[a-z]{2,12}$' or (select count(*) from public.skor_game where id_siswa = s.id_user and game <> p_game) >= 40 then
    raise exception 'Game tidak dikenal.';
  end if;
  -- nilai tertinggi yang mungkin dicapai; permainan tanpa akhir diberi batas longgar
  v_maks := case when p_game like 'pk%' then 100 else coalesce((jsonb_build_object('tts', 100, 'tebak', 100, 'memori', 100, 'rantai', 150,
    'organ', 300, 'imun', 1500, 'kebun', 2000, 'kilat', 2500, 'lari', 30000, 'pilah', 30000, 'labirin', 30000) ->> p_game)::int, 99999) end;
  if p_skor is null or p_skor < 0 or p_skor > v_maks then raise exception 'Skor tidak valid.'; end if;
  insert into public.skor_game as g (id_siswa, game, terbaik, kali, terakhir) values (s.id_user, p_game, p_skor, 1, now())
  on conflict (id_siswa, game) do update set terbaik = greatest(g.terbaik, excluded.terbaik), kali = g.kali + 1, terakhir = now();
  return true;
end $$;

-- siswa: kelasnya sendiri (hanya teman yang sudah bermain, tanpa nilai praktikumnya); guru: kelas miliknya (semua siswa)
create or replace function public.data_game(p_token text, p_kelas uuid default null)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token); v uuid := p_kelas; k public.kelas;
begin
  if s.peran = 'siswa' then select id_kelas into v from public.siswa where id = s.id_user;
  else perform public._cek_kelas(s.id_user, v); v := public._induk(v); end if;
  select * into k from public.kelas where id = v;
  return jsonb_build_object('papan', k.papan_skor,
    'soal', coalesce((select g.soal from public.soal_game g where g.id_kelas = v), '[]'::jsonb),
    'siswa', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'nama', x.nama, 'avatar', x.avatar,
        'skor', (select coalesce(jsonb_object_agg(g.game, jsonb_build_object('terbaik', g.terbaik, 'kali', g.kali, 'terakhir', public._iso(g.terakhir))), '{}'::jsonb)
                   from public.skor_game g where g.id_siswa = x.id
                    and (s.peran = 'guru' or x.id = s.id_user or g.game not like 'pk%'))) order by x.nama), '[]'::jsonb)
      from public.siswa x where x.id_kelas = v
       and (s.peran = 'guru' or x.id = s.id_user
            or (k.papan_skor and exists (select 1 from public.skor_game g where g.id_siswa = x.id and g.game not like 'pk%')))));
end $$;

-- Lab Virtual: pekerjaan milik siswa yang sedang masuk, supaya bisa dilanjutkan di perangkat lain
create or replace function public.data_lab(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa');
begin
  return jsonb_build_object(
    'kerja', (select coalesce(jsonb_object_agg(l.praktikum, jsonb_build_object('isi', l.isi, 'ubah', l.ubah)), '{}'::jsonb) from public.lab_kerja l where l.id_siswa = s.id_user),
    'skor', (select coalesce(jsonb_object_agg(substr(g.game, 3), g.terbaik), '{}'::jsonb) from public.skor_game g where g.id_siswa = s.id_user and g.game like 'pk%'));
end $$;

-- p_srv = nilai ubah yang terakhir dilihat perangkat. Bila server sudah lebih baru, tidak ditimpa dan isi server dikembalikan.
create or replace function public.simpan_lab(p_token text, p_id text, p_isi jsonb, p_srv bigint)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); v_ubah bigint := floor(extract(epoch from clock_timestamp()) * 1000); l public.lab_kerja;
begin
  if coalesce(p_id, '') !~ '^[a-z]{2,10}$' or jsonb_typeof(p_isi) is distinct from 'object'
     or (select count(*) from public.lab_kerja where id_siswa = s.id_user and praktikum <> p_id) >= 40 then
    raise exception 'Data praktikum tidak valid.';
  end if;
  if length(p_isi::text) > 60000 then raise exception 'Data praktikum terlalu banyak.'; end if;
  insert into public.lab_kerja as k (id_siswa, praktikum, isi, ubah) values (s.id_user, p_id, p_isi, v_ubah)
  on conflict (id_siswa, praktikum) do update set isi = excluded.isi, ubah = greatest(excluded.ubah, k.ubah + 1)
   where k.ubah <= coalesce(p_srv, 0)
  returning * into l;
  if l.id_siswa is not null then return jsonb_build_object('ubah', l.ubah); end if;
  select * into l from public.lab_kerja where id_siswa = s.id_user and praktikum = p_id;
  return jsonb_build_object('beda', true, 'isi', l.isi, 'ubah', l.ubah);
end $$;

-- Lab Virtual per kelas: guru menerima pengaturan semua kelasnya, siswa hanya milik kelasnya
create or replace function public.data_lab_kelas(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'siswa' then
    return jsonb_build_object('lab', (select k.lab from public.siswa x join public.kelas k on k.id = public._induk(x.id_kelas) where x.id = s.id_user));
  end if;
  return jsonb_build_object('kelas', (select coalesce(jsonb_object_agg(k.id, k.lab), '{}'::jsonb) from public.kelas k where k.id_guru = s.id_user and k.induk is null));
end $$;

create or replace function public.atur_lab(p_token text, p_kelas jsonb, p_lab jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); i uuid; v jsonb := nullif(p_lab, 'null'::jsonb);
begin
  if jsonb_typeof(coalesce(p_kelas, 'null'::jsonb)) <> 'array' or jsonb_array_length(p_kelas) = 0 then raise exception 'Pilih minimal satu kelas.'; end if;
  if v is not null then
    if jsonb_typeof(v) <> 'array' or jsonb_array_length(v) > 100 then raise exception 'Daftar praktikum tidak valid.'; end if;
    if exists (select 1 from jsonb_array_elements(v) e where jsonb_typeof(e) <> 'string' or e #>> '{}' !~ '^[a-z]{2,10}$') then raise exception 'Daftar praktikum tidak valid.'; end if;
  end if;
  for i in select x::uuid from jsonb_array_elements_text(p_kelas) x loop
    perform public._cek_kelas(s.id_user, i);
    update public.kelas set lab = v where id = public._induk(i);
  end loop;
  return true;
end $$;

create or replace function public.simpan_soal_game(p_token text, p_kelas jsonb, p_soal jsonb)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru'); i uuid; q jsonb; n int := 0;
begin
  if jsonb_typeof(coalesce(p_kelas, 'null'::jsonb)) <> 'array' or jsonb_array_length(p_kelas) = 0 then raise exception 'Pilih minimal satu kelas.'; end if;
  if jsonb_typeof(coalesce(p_soal, 'null'::jsonb)) <> 'array' or jsonb_array_length(p_soal) > 200 then
    raise exception 'Soal tidak valid atau lebih dari 200.';
  end if;
  for q in select * from jsonb_array_elements(p_soal) loop
    n := n + 1;
    if jsonb_typeof(q) <> 'array' or jsonb_array_length(q) <> 4
       or exists (select 1 from jsonb_array_elements(q) with ordinality e(v, o)
                   where jsonb_typeof(v) <> 'string' or trim(v #>> '{}') = '' or length(v #>> '{}') > case when o = 1 then 120 else 30 end)
       or (select count(distinct lower(v)) from jsonb_array_elements_text(q) with ordinality e(v, o) where o > 1) <> 3 then
      raise exception 'Soal nomor % belum benar: isi pertanyaan, 1 jawaban benar, dan 2 jawaban salah yang berbeda.', n;
    end if;
  end loop;
  for i in select x::uuid from jsonb_array_elements_text(p_kelas) x loop
    perform public._cek_kelas(s.id_user, i);
    insert into public.soal_game (id_kelas, soal) values (i, p_soal) on conflict (id_kelas) do update set soal = excluded.soal;
  end loop;
  return n;
end $$;

create or replace function public.atur_papan_skor(p_token text, p_kelas uuid, p_aktif boolean)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._cek_kelas(s.id_user, p_kelas);
  update public.kelas set papan_skor = coalesce(p_aktif, true) where id = p_kelas;
  return coalesce(p_aktif, true);
end $$;


-- =====================================================================
--  Deskripsi rapor per semester
-- =====================================================================
create table if not exists public.deskripsi_rapor (
  id_siswa  uuid not null references public.siswa(id) on delete cascade,
  semester  text not null check (semester ~ '^\d{4}-[12]$'),
  teks      text not null,
  diubah    timestamptz not null default now(),
  primary key (id_siswa, semester)
);
-- id_mapel kosong = mapel utama kelas, terisi = mapel tambahan
alter table public.deskripsi_rapor add column if not exists id_mapel uuid references public.kelas(id) on delete cascade;
alter table public.deskripsi_rapor drop constraint if exists deskripsi_rapor_pkey;
create unique index if not exists deskripsi_rapor_kunci on public.deskripsi_rapor (id_siswa, semester, coalesce(id_mapel, '00000000-0000-0000-0000-000000000000'::uuid));
alter table public.deskripsi_rapor enable row level security;
revoke all on public.deskripsi_rapor from public, anon, authenticated;

create or replace function public.data_deskripsi(p_token text, p_kelas uuid, p_semester text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k public.kelas;
begin
  k := public._cek_kelas(s.id_user, p_kelas);
  return (select coalesce(jsonb_object_agg(d.id_siswa, d.teks), '{}'::jsonb)
            from public.deskripsi_rapor d where d.semester = p_semester and d.id_mapel is not distinct from (case when k.induk is not null then k.id end)
             and public._kelas_pada(d.id_siswa, p_semester) = coalesce(k.induk, k.id));
end $$;

-- p_data = {"<id siswa>": "teks"}; teks kosong = kembali ke teks otomatis
create or replace function public.simpan_deskripsi(p_token text, p_kelas uuid, p_semester text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); d record; k public.kelas; v_mapel uuid;
begin
  k := public._cek_kelas(s.id_user, p_kelas);
  v_mapel := case when k.induk is not null then k.id end;
  if coalesce(p_semester, '') !~ '^\d{4}-[12]$' or jsonb_typeof(p_data) is distinct from 'object' then raise exception 'Data tidak valid.'; end if;
  for d in select x.id, trim(e.value) teks from jsonb_each_text(p_data) e join public.siswa x on x.id::text = e.key where public._kelas_pada(x.id, p_semester) = coalesce(k.induk, k.id) loop
    if length(d.teks) > 3000 then raise exception 'Deskripsi terlalu panjang (maksimal 3000 huruf).'; end if;
    if coalesce(d.teks, '') = '' then
      delete from public.deskripsi_rapor where id_siswa = d.id and semester = p_semester and id_mapel is not distinct from v_mapel;
    else
      insert into public.deskripsi_rapor (id_siswa, semester, teks, id_mapel) values (d.id, p_semester, d.teks, v_mapel)
      on conflict (id_siswa, semester, coalesce(id_mapel, '00000000-0000-0000-0000-000000000000'::uuid)) do update set teks = excluded.teks, diubah = now();
    end if;
  end loop;
  return true;
end $$;

-- =====================================================================
--  Izin susulan kuis
-- =====================================================================
-- tabel kuis_susulan dibuat di bagian Kolom tambahan


create or replace function public.data_susulan(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  return (select coalesce(jsonb_agg(jsonb_build_object('idTugas', i.id_tugas, 'idSiswa', i.id_siswa, 'sampai', public._iso(i.sampai))), '[]'::jsonb)
            from public.kuis_susulan i join public.tugas t on t.id = i.id_tugas join public.kelas k on k.id = t.id_kelas
           where case when s.peran = 'guru' then k.id_guru = s.id_user else i.id_siswa = s.id_user end);
end $$;

-- p_sampai kosong = izin dicabut
create or replace function public.atur_susulan(p_token text, p_tugas uuid, p_siswa uuid, p_sampai timestamptz)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); t public.tugas;
begin
  t := public._cek_tugas(s.id_user, p_tugas);
  if t.jenis <> 'kuis' then raise exception 'Tugas ini bukan kuis.'; end if;
  if not exists (select 1 from public.siswa where id = p_siswa and id_kelas = public._induk(t.id_kelas)) then raise exception 'Siswa tidak ditemukan.'; end if;
  if p_sampai is null then
    delete from public.kuis_susulan where id_tugas = p_tugas and id_siswa = p_siswa;
    return true;
  end if;
  if p_sampai <= now() then raise exception 'Pilih waktu yang belum lewat.'; end if;
  -- waktu ujiannya sudah habis tetapi belum pernah terkirim: mulai lagi dari awal
  delete from public.kuis_mulai m where m.id_tugas = p_tugas and m.id_siswa = p_siswa and t.durasi > 0 and m.mulai + make_interval(mins => t.durasi) < now()
    and not exists (select 1 from public.kumpul c where c.id_tugas = p_tugas and c.id_siswa = p_siswa and c.jawaban is not null);
  insert into public.kuis_susulan values (p_tugas, p_siswa, p_sampai)
  on conflict (id_tugas, id_siswa) do update set sampai = excluded.sampai;
  return true;
end $$;

-- =====================================================================
--  Wali Kelas
-- =====================================================================
create table if not exists public.wali_kelas (
  id_kelas  uuid primary key references public.kelas(id) on delete cascade,
  aktif     boolean not null default true,
  info      jsonb not null default '{}'::jsonb
);
create table if not exists public.wali_biodata (
  id_siswa  uuid primary key references public.siswa(id) on delete cascade,
  data      jsonb not null default '{}'::jsonb
);
-- absen = {"<id siswa>": {"s": "I|S|A", "k": "keterangan"}}; yang tidak tercatat = Hadir
create table if not exists public.wali_harian (
  id_kelas  uuid not null references public.kelas(id) on delete cascade,
  tanggal   date not null,
  absen     jsonb not null default '{}'::jsonb,
  primary key (id_kelas, tanggal)
);
create table if not exists public.wali_catatan (
  id             uuid primary key default gen_random_uuid(),
  id_kelas       uuid not null references public.kelas(id) on delete cascade,
  id_siswa       uuid not null references public.siswa(id) on delete cascade,
  tanggal        date not null,
  jenis          text not null,
  uraian         text not null,
  tindak_lanjut  text not null default '',
  selesai        boolean not null default false
);
create index if not exists wali_catatan_kelas_idx on public.wali_catatan(id_kelas);
alter table public.wali_kelas   enable row level security;
alter table public.wali_biodata enable row level security;
alter table public.wali_harian  enable row level security;
alter table public.wali_catatan enable row level security;
revoke all on public.wali_kelas, public.wali_biodata, public.wali_harian, public.wali_catatan from public, anon, authenticated;

-- ---------------------------------------------------------------------
--  Fungsi bantu (internal)
-- ---------------------------------------------------------------------
-- kelas perwalian guru yang sedang masuk
create or replace function public._wali(s public.sesi)
returns uuid language plpgsql stable security definer set search_path = public as $$
declare v uuid;
begin
  select w.id_kelas into v from public.wali_kelas w join public.kelas k on k.id = w.id_kelas
   where k.id_guru = s.id_user and w.aktif limit 1;
  if v is null then raise exception 'Pilih dulu kelas perwalian Anda.'; end if;
  return v;
end $$;

create or replace function public._tgl_wali(p text)
returns date language plpgsql immutable as $$
begin
  if coalesce(p, '') !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Tanggal tidak valid.'; end if;
  return p::date;
exception when others then raise exception 'Tanggal tidak valid.';
end $$;

create or replace function public._siswa_wali(p_kelas uuid, p_siswa text)
returns uuid language plpgsql stable security definer set search_path = public as $$
declare v uuid;
begin
  select id into v from public.siswa where id::text = p_siswa and public._siswa_di(p_kelas, id);
  if v is null then raise exception 'Siswa tidak ditemukan.'; end if;
  return v;
end $$;

-- ---------------------------------------------------------------------
--  Fungsi yang dipanggil aplikasi (semuanya memeriksa token guru)
-- ---------------------------------------------------------------------
create or replace function public.data_wali(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid; v_info jsonb;
begin
  select w.id_kelas, w.info into k, v_info from public.wali_kelas w join public.kelas x on x.id = w.id_kelas
   where x.id_guru = s.id_user and w.aktif limit 1;
  if k is null then return jsonb_build_object('idKelas', ''); end if;
  return jsonb_build_object('idKelas', k, 'info', v_info,
    'biodata', (select coalesce(jsonb_object_agg(b.id_siswa, b.data), '{}'::jsonb)
                from public.wali_biodata b where public._siswa_di(k, b.id_siswa)),
    'harian', (select coalesce(jsonb_object_agg(h.tanggal::text, h.absen), '{}'::jsonb) from public.wali_harian h where h.id_kelas = k),
    'catatan', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'idSiswa', c.id_siswa, 'tanggal', c.tanggal::text,
                 'jenis', c.jenis, 'uraian', c.uraian, 'tindakLanjut', c.tindak_lanjut, 'selesai', c.selesai)
                 order by c.tanggal desc, c.id), '[]'::jsonb) from public.wali_catatan c where c.id_kelas = k));
end $$;

-- p_kelas null = berhenti menjadi wali; catatan kelas lama tetap tersimpan
create or replace function public.atur_wali(p_token text, p_kelas uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  if p_kelas is not null then perform public._cek_kelas(s.id_user, p_kelas); p_kelas := public._induk(p_kelas); end if;
  update public.wali_kelas w set aktif = false from public.kelas k where k.id = w.id_kelas and k.id_guru = s.id_user;
  if p_kelas is not null then
    insert into public.wali_kelas (id_kelas, aktif) values (p_kelas, true) on conflict (id_kelas) do update set aktif = true;
  end if;
  return true;
end $$;

create or replace function public.simpan_info_wali(p_token text, p_info jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s);
begin
  if jsonb_typeof(p_info) is distinct from 'object' or length(p_info::text) > 50000 then raise exception 'Data tidak valid.'; end if;
  update public.wali_kelas set info = info || p_info where id_kelas = k;
  return true;
end $$;

-- isian yang hanya ditulis siswa di menu Akun
create or replace function public._kunci_siswa()
returns text[] language sql immutable as $$ select array['panggilan', 'hobi', 'citaCita', 'makanan', 'minuman', 'warna', 'pelajaran', 'moto'] $$;
-- data diri yang boleh dibaca dan diubah siswa; data orang tua dan catatan wali tidak termasuk
create or replace function public._kunci_diri()
returns text[] language sql immutable set search_path = public as $$ select array['jk', 'tempatLahir', 'tglLahir', 'hp', 'alamat'] || public._kunci_siswa() $$;

-- wali kelas: mengganti biodata; isian siswa yang tidak ada di formulir wali tetap tersimpan
create or replace function public.simpan_biodata(p_token text, p_siswa uuid, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s);
begin
  perform public._tolak_demo(s);
  perform public._siswa_wali(k, p_siswa::text);
  if jsonb_typeof(p_data) is distinct from 'object' or length(p_data::text) > 8000 then raise exception 'Biodata tidak valid atau terlalu panjang.'; end if;
  insert into public.wali_biodata as b (id_siswa, data) values (p_siswa, p_data)
  on conflict (id_siswa) do update set data =
    (select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb) from jsonb_each(b.data) e where e.key = any(public._kunci_siswa())) || excluded.data;
  return true;
end $$;

-- siswa: data dirinya sendiri (p_siswa diabaikan). guru: siswa di kelasnya.
create or replace function public.data_diri(p_token text, p_siswa uuid default null)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token); v uuid := p_siswa;
begin
  if s.peran = 'siswa' then v := s.id_user;
  elsif not exists (select 1 from public.siswa x join public.kelas k on k.id = x.id_kelas where x.id = v and k.id_guru = s.id_user) then
    raise exception 'Siswa tidak ditemukan.';
  end if;
  return (select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb)
            from public.wali_biodata b cross join lateral jsonb_each(b.data) e where b.id_siswa = v and e.key = any(public._kunci_diri()));
end $$;

-- guru: nomor WA siswa di semua kelasnya, untuk menghubungi yang belum mengumpulkan tugas. Hasil: {"<id siswa>": "0812..."}
create or replace function public.nomor_siswa(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return (select coalesce(jsonb_object_agg(b.id_siswa, trim(b.data->>'hp')), '{}'::jsonb)
            from public.wali_biodata b join public.siswa x on x.id = b.id_siswa join public.kelas k on k.id = x.id_kelas
           where k.id_guru = s.id_user and trim(coalesce(b.data->>'hp', '')) <> '');
end $$;

create or replace function public.simpan_diri(p_token text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); lama jsonb; baru jsonb := '{}'::jsonb; n text; v text;
begin
  perform public._tolak_demo(s);
  if jsonb_typeof(p_data) is distinct from 'object' then raise exception 'Data diri tidak valid.'; end if;
  insert into public.wali_biodata (id_siswa) values (s.id_user) on conflict do nothing;
  select data into lama from public.wali_biodata where id_siswa = s.id_user for update;
  foreach n in array public._kunci_diri() loop
    v := case when p_data ? n then trim(coalesce(p_data->>n, '')) else coalesce(lama->>n, '') end;
    continue when v = '';
    -- isian lama dari wali kelas yang tidak diubah tidak diperiksa ulang
    if v is distinct from lama->>n then
      if length(v) > (case when n = 'alamat' then 500 else 200 end) then raise exception 'Isian terlalu panjang.'; end if;
      if n = 'jk' and v not in ('L', 'P') then raise exception 'Jenis kelamin tidak valid.'; end if;
      if n = 'hp' and v !~ '^\+?[0-9]{9,15}$' then raise exception 'Nomor WA belum benar. Contoh: 081234567890.'; end if;
      if n = 'tglLahir' and public._tgl_wali(v) not between date '1950-01-01' and current_date + 1 then raise exception 'Tanggal lahir tidak valid.'; end if;
    end if;
    baru := baru || jsonb_build_object(n, v);
  end loop;
  update public.wali_biodata set data = (data - public._kunci_diri()) || baru where id_siswa = s.id_user;
  return baru;
end $$;

create or replace function public.simpan_harian_wali(p_token text, p_tanggal text, p_absen jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s); v date := public._tgl_wali(p_tanggal); a jsonb;
begin
  select coalesce(jsonb_object_agg(e.key, jsonb_build_object('s', e.value->>'s', 'k', left(trim(coalesce(e.value->>'k', '')), 200))), '{}'::jsonb) into a
    from jsonb_each(coalesce(p_absen, '{}'::jsonb)) e join public.siswa x on x.id::text = e.key and public._kelas_pada(x.id, public._semester_dari(v)) = k
   where e.value->>'s' in ('I', 'S', 'A');
  -- catatan siswa yang sudah pindah kelas tidak ikut diganti
  select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb) || a into a
    from public.wali_harian h cross join lateral jsonb_each(h.absen) e join public.siswa x on x.id::text = e.key
   where h.id_kelas = k and h.tanggal = v and public._kelas_pada(x.id, public._semester_dari(v)) <> k;
  insert into public.wali_harian values (k, v, a) on conflict (id_kelas, tanggal) do update set absen = excluded.absen;
  return true;
end $$;

create or replace function public.hapus_harian_wali(p_token text, p_tanggal text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s);
begin
  delete from public.wali_harian where id_kelas = k and tanggal = public._tgl_wali(p_tanggal);
  return true;
end $$;

create or replace function public.simpan_catatan_wali(p_token text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s);
        v_siswa uuid := public._siswa_wali(k, p_data->>'idSiswa'); v_tgl date := public._tgl_wali(p_data->>'tanggal');
        v_uraian text := left(trim(coalesce(p_data->>'uraian', '')), 3000); v_tl text := left(trim(coalesce(p_data->>'tindakLanjut', '')), 3000);
        v_jenis text := left(trim(coalesce(p_data->>'jenis', '')), 60); v_selesai boolean := coalesce((p_data->>'selesai')::boolean, false);
begin
  if v_uraian = '' or v_jenis = '' then raise exception 'Uraian wajib diisi.'; end if;
  if coalesce(p_data->>'id', '') <> '' then
    update public.wali_catatan set id_siswa = v_siswa, tanggal = v_tgl, jenis = v_jenis, uraian = v_uraian, tindak_lanjut = v_tl, selesai = v_selesai
     where id::text = p_data->>'id' and id_kelas = k;
    if not found then raise exception 'Catatan tidak ditemukan.'; end if;
  else
    insert into public.wali_catatan (id_kelas, id_siswa, tanggal, jenis, uraian, tindak_lanjut, selesai)
    values (k, v_siswa, v_tgl, v_jenis, v_uraian, v_tl, v_selesai);
  end if;
  return true;
end $$;

create or replace function public.hapus_catatan_wali(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); k uuid := public._wali(s);
begin
  delete from public.wali_catatan where id = p_id and id_kelas = k;
  if not found then raise exception 'Catatan tidak ditemukan.'; end if;
  return true;
end $$;

-- =====================================================================
--  Tanya Bu Eka
-- =====================================================================
create table if not exists public.tanya (
  id         uuid primary key default gen_random_uuid(),
  id_kelas   uuid not null references public.kelas(id) on delete cascade,
  id_siswa   uuid not null references public.siswa(id) on delete cascade,
  id_materi  uuid references public.materi(id) on delete cascade,
  id_tugas   uuid references public.tugas(id) on delete cascade,
  isi        text not null,
  dibuat     timestamptz not null default now(),
  jawaban    text not null default '',
  dijawab    timestamptz,
  check (num_nonnulls(id_materi, id_tugas) = 1)
);
create index if not exists tanya_kelas_idx  on public.tanya(id_kelas);
create index if not exists tanya_siswa_idx  on public.tanya(id_siswa);
create index if not exists tanya_materi_idx on public.tanya(id_materi);
create index if not exists tanya_tugas_idx  on public.tanya(id_tugas);
alter table public.tanya enable row level security;
revoke all on public.tanya from public, anon, authenticated;

-- balasan lanjutan di bawah jawaban pertama; dari_guru = false berarti ditulis siswa yang bertanya
create table if not exists public.tanya_balas (
  id         uuid primary key default gen_random_uuid(),
  id_tanya   uuid not null references public.tanya(id) on delete cascade,
  dari_guru  boolean not null,
  isi        text not null,
  dibuat     timestamptz not null default clock_timestamp()
);
create index if not exists tanya_balas_idx on public.tanya_balas(id_tanya);
alter table public.tanya_balas enable row level security;
revoke all on public.tanya_balas from public, anon, authenticated;

-- kelas siswa yang sedang masuk (sandi awal harus sudah diganti)
create or replace function public._kelas_penanya(s public.sesi)
returns uuid language plpgsql stable security definer set search_path = public as $$
declare x public.siswa;
begin
  select * into x from public.siswa where id = s.id_user;
  if not found then raise exception 'SESI_HABIS'; end if;
  if x.wajib_ganti then raise exception 'WAJIB_GANTI_SANDI'; end if;
  return x.id_kelas;
end $$;

-- guru: semua pertanyaan di kelas miliknya.
-- siswa: pertanyaannya sendiri, dan pertanyaan teman sekelas yang SUDAH dijawab.
-- balasan siswa yang belum ditanggapi guru juga hanya terlihat oleh penulisnya dan guru.
create or replace function public.data_tanya(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token); v_kelas uuid;
begin
  if s.peran = 'siswa' then v_kelas := public._kelas_penanya(s); end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', q.id,
            'sumber', case when q.id_materi is null then 'tugas' else 'materi' end,
            'idSumber', coalesce(q.id_materi, q.id_tugas), 'judul', coalesce(m.judul, t.judul),
            'idKelas', k.id, 'kelas', k.nama, 'nama', x.nama, 'avatar', x.avatar,
            'milik', s.peran = 'siswa' and q.id_siswa = s.id_user,
            'isi', q.isi, 'dibuat', public._iso(q.dibuat), 'jawaban', q.jawaban,
            'dijawab', coalesce(public._iso(q.dijawab), ''),
            'balasan', (select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'guru', b.dari_guru, 'isi', b.isi, 'dibuat', public._iso(b.dibuat))
                order by b.dibuat, b.id), '[]'::jsonb)
              from public.tanya_balas b where b.id_tanya = q.id
               and (s.peran = 'guru' or q.id_siswa = s.id_user
                    or b.dibuat <= (select max(g.dibuat) from public.tanya_balas g where g.id_tanya = q.id and g.dari_guru)))
            ) order by q.dibuat, q.id), '[]'::jsonb)
          from public.tanya q
          join public.kelas k on k.id = q.id_kelas
          join public.siswa x on x.id = q.id_siswa
          left join public.materi m on m.id = q.id_materi
          left join public.tugas t on t.id = q.id_tugas
         where case when s.peran = 'guru' then k.id_guru = s.id_user
                    else v_kelas in (k.id, k.induk) and (q.id_siswa = s.id_user or q.jawaban <> '') end);
end $$;

create or replace function public.kirim_tanya(p_token text, p_sumber text, p_id uuid, p_isi text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'siswa'); v_kelas uuid := public._kelas_penanya(s); v_id uuid;
        v_isi text := trim(coalesce(p_isi, ''));
begin
  if v_isi = '' then raise exception 'Tulis pertanyaanmu dulu.'; end if;
  if length(v_isi) > 1000 then raise exception 'Pertanyaan maksimal 1000 huruf.'; end if;
  if (select count(*) from public.tanya where id_siswa = s.id_user and jawaban = '') >= 10 then
    raise exception 'Kamu punya 10 pertanyaan yang belum dijawab. Tunggu jawaban Bu Eka dulu, ya.';
  end if;
  -- pertanyaan dicatat pada mapelnya, supaya guru tahu soal pelajaran apa
  if p_sumber = 'materi' then
    select k.id into v_id from public.materi m join public.kelas k on k.id = any(m.kelas)
     where m.id = p_id and v_kelas in (k.id, k.induk) order by k.induk nulls first, k.mapel limit 1;
    if v_id is not null then insert into public.tanya (id_kelas, id_siswa, id_materi, isi) values (v_id, s.id_user, p_id, v_isi); end if;
  elsif p_sumber = 'tugas' then
    select k.id into v_id from public.tugas t join public.kelas k on k.id = t.id_kelas where t.id = p_id and v_kelas in (k.id, k.induk);
    if v_id is not null then insert into public.tanya (id_kelas, id_siswa, id_tugas, isi) values (v_id, s.id_user, p_id, v_isi); end if;
  end if;
  if v_id is null then raise exception 'Materi atau tugas tidak ditemukan.'; end if;
  return true;
end $$;

-- memperbaiki jawaban tidak mengubah waktu jawaban pertama
create or replace function public.jawab_tanya(p_token text, p_id uuid, p_jawaban text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := trim(coalesce(p_jawaban, ''));
begin
  if v = '' then raise exception 'Tulis jawabannya dulu.'; end if;
  if length(v) > 3000 then raise exception 'Jawaban maksimal 3000 huruf.'; end if;
  update public.tanya q set jawaban = v, dijawab = coalesce(q.dijawab, now())
    from public.kelas k where q.id = p_id and k.id = q.id_kelas and k.id_guru = s.id_user;
  if not found then raise exception 'Pertanyaan tidak ditemukan.'; end if;
  return true;
end $$;

-- guru: pertanyaan mana pun di kelasnya. siswa: pertanyaannya sendiri yang belum dijawab.
create or replace function public.hapus_tanya(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'guru' then
    delete from public.tanya q using public.kelas k where q.id = p_id and k.id = q.id_kelas and k.id_guru = s.id_user;
  else
    delete from public.tanya where id = p_id and id_siswa = s.id_user and jawaban = '';
  end if;
  if not found then raise exception 'Pertanyaan tidak ditemukan atau sudah dijawab.'; end if;
  return true;
end $$;

-- guru: di pertanyaan mana pun di kelasnya. siswa: hanya di pertanyaannya sendiri. Keduanya setelah ada jawaban pertama.
create or replace function public.balas_tanya(p_token text, p_id uuid, p_isi text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token); v text := trim(coalesce(p_isi, '')); v_guru boolean := s.peran = 'guru';
        v_kelas uuid; q public.tanya;
begin
  if v = '' then raise exception 'Tulis balasannya dulu.'; end if;
  if length(v) > (case when v_guru then 3000 else 1000 end) then raise exception 'Balasan terlalu panjang.'; end if;
  if v_guru then
    select x.* into q from public.tanya x join public.kelas k on k.id = x.id_kelas where x.id = p_id and k.id_guru = s.id_user for update of x;
  else
    v_kelas := public._kelas_penanya(s);
    select x.* into q from public.tanya x where x.id = p_id and x.id_siswa = s.id_user and public._induk(x.id_kelas) = v_kelas for update;
  end if;
  if q.id is null then raise exception 'Pertanyaan tidak ditemukan.'; end if;
  if q.jawaban = '' then raise exception 'Pertanyaan ini belum dijawab.'; end if;
  if not v_guru and (select count(*) from public.tanya_balas b where b.id_tanya = q.id and not b.dari_guru
       and b.dibuat > coalesce((select max(g.dibuat) from public.tanya_balas g where g.id_tanya = q.id and g.dari_guru), '-infinity')) >= 5 then
    raise exception 'Kamu sudah mengirim 5 balasan. Tunggu tanggapan Bu Eka dulu, ya.';
  end if;
  insert into public.tanya_balas (id_tanya, dari_guru, isi) values (q.id, v_guru, v);
  return true;
end $$;

-- guru memperbaiki balasannya sendiri
create or replace function public.ubah_balasan(p_token text, p_id uuid, p_isi text)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := trim(coalesce(p_isi, ''));
begin
  if v = '' then raise exception 'Tulis balasannya dulu.'; end if;
  if length(v) > 3000 then raise exception 'Balasan terlalu panjang.'; end if;
  update public.tanya_balas b set isi = v from public.tanya q join public.kelas k on k.id = q.id_kelas
   where b.id = p_id and b.dari_guru and q.id = b.id_tanya and k.id_guru = s.id_user;
  if not found then raise exception 'Balasan tidak ditemukan.'; end if;
  return true;
end $$;

-- guru: balasan mana pun di kelasnya. siswa: balasannya sendiri yang belum ditanggapi.
create or replace function public.hapus_balasan(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  if s.peran = 'guru' then
    delete from public.tanya_balas b using public.tanya q, public.kelas k
     where b.id = p_id and q.id = b.id_tanya and k.id = q.id_kelas and k.id_guru = s.id_user;
  else
    delete from public.tanya_balas b using public.tanya q
     where b.id = p_id and q.id = b.id_tanya and q.id_siswa = s.id_user and not b.dari_guru
       and not exists (select 1 from public.tanya_balas g where g.id_tanya = q.id and g.dari_guru and g.dibuat > b.dibuat);
  end if;
  if not found then raise exception 'Balasan tidak ditemukan atau sudah ditanggapi.'; end if;
  return true;
end $$;

-- =====================================================================
--  Siswa online
-- =====================================================================
create table if not exists public.aktif_siswa (
  id_siswa  uuid primary key references public.siswa(id) on delete cascade,
  terakhir  timestamptz not null default now()
);
alter table public.aktif_siswa enable row level security;
revoke all on public.aktif_siswa from public, anon, authenticated;

-- dipanggil aplikasi siswa selama aplikasinya terbuka di layar
create or replace function public.detak_siswa(p_token text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'siswa');
begin
  insert into public.aktif_siswa (id_siswa, terakhir) values (s.id_user, now())
  on conflict (id_siswa) do update set terakhir = now();
  return true;
end $$;

-- guru: siswa di kelas miliknya yang pernah membuka aplikasi.
-- online = ada tanda aktif dalam 2 menit terakhir dan belum keluar
create or replace function public.siswa_online(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'nama', x.nama, 'avatar', x.avatar,
            'idKelas', k.id, 'kelas', k.nama,
            'detik', greatest(0, floor(extract(epoch from now() - a.terakhir)))::bigint,
            'online', a.terakhir > now() - interval '2 minutes'
                      and exists (select 1 from public.sesi z where z.id_user = x.id and z.peran = 'siswa' and z.kadaluarsa > now()))
            order by k.nama, x.nama), '[]'::jsonb)
          from public.aktif_siswa a join public.siswa x on x.id = a.id_siswa
          join public.kelas k on k.id = x.id_kelas where k.id_guru = s.id_user);
end $$;

-- =====================================================================
--  Laporan Tukin
-- =====================================================================
-- bagian = 'atur' (identitas dan kegiatan rutin) atau bulan 'YYYY-MM' (perubahan kegiatan bulan itu)
create table if not exists public.tukin (
  id_guru  uuid not null references public.guru(id) on delete cascade,
  bagian   text not null check (bagian = 'atur' or bagian ~ '^\d{4}-\d{2}$'),
  data     jsonb not null default '{}'::jsonb,
  primary key (id_guru, bagian)
);
alter table public.tukin enable row level security;
revoke all on public.tukin from public, anon, authenticated;

create or replace function public.data_tukin(p_token text, p_bulan text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  return (select coalesce(jsonb_object_agg(case when t.bagian = 'atur' then 'atur' else 'bulan' end, t.data), '{}'::jsonb)
            from public.tukin t where t.id_guru = s.id_user and t.bagian in ('atur', p_bulan));
end $$;

create or replace function public.simpan_tukin(p_token text, p_bagian text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  perform public._tolak_demo(s);
  if coalesce(p_bagian, '') !~ '^(atur|\d{4}-\d{2})$' or jsonb_typeof(p_data) is distinct from 'object' then raise exception 'Data tidak valid.'; end if;
  if length(p_data::text) > 50000 then raise exception 'Isi laporan terlalu panjang.'; end if;
  insert into public.tukin values (s.id_user, p_bagian, p_data) on conflict (id_guru, bagian) do update set data = excluded.data;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Kisi-kisi per bab
-- ---------------------------------------------------------------------
-- butir = [{"id": "b1", "teks": "Menjelaskan ciri virus"}]. topik = materi soal bawaan aplikasi untuk latihan ('' = otomatis dari judul)
create table if not exists public.kisi (
  id       uuid primary key default gen_random_uuid(),
  id_guru  uuid not null references public.guru(id) on delete cascade,
  bab      int not null check (bab between 1 and 99),
  judul    text not null,
  kelas    uuid[] not null default '{}',
  butir    jsonb not null default '[]'::jsonb,
  catatan  text not null default '',
  topik    text not null default '',
  dibuat   timestamptz not null default now()
);
create index if not exists kisi_guru_idx on public.kisi(id_guru);
alter table public.kisi enable row level security;
revoke all on public.kisi from public, anon, authenticated;
-- guru: semua kisi-kisi miliknya. siswa: yang dibagikan ke kelasnya, dengan nama mapelnya.
create or replace function public.data_kisi(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token); v_kelas uuid;
begin
  if s.peran = 'siswa' then v_kelas := public._kelas_penanya(s); end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'bab', x.bab, 'judul', x.judul, 'butir', x.butir, 'catatan', x.catatan, 'topik', x.topik,
             'kelas', case when s.peran = 'guru' then to_jsonb(x.kelas) else '[]'::jsonb end,
             'mapel', case when s.peran = 'guru' then '' else (select coalesce(string_agg(k.mapel, ', ' order by k.mapel), '') from public.kelas k
                        where k.id = any(x.kelas) and v_kelas in (k.id, k.induk)) end)
             order by x.bab, x.judul), '[]'::jsonb)
            from public.kisi x
           where case when s.peran = 'guru' then x.id_guru = s.id_user
                      else exists (select 1 from public.kelas k where k.id = any(x.kelas) and v_kelas in (k.id, k.induk)) end);
end $$;

create or replace function public.simpan_kisi(p_token text, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_judul text := left(trim(coalesce(p_data->>'judul', '')), 150); v_butir jsonb; v_ids uuid[]; i uuid; v_id uuid;
begin
  if coalesce(p_data->>'bab', '') !~ '^[1-9][0-9]?$' then raise exception 'Nomor bab harus angka 1 sampai 99.'; end if;
  if v_judul = '' then raise exception 'Judul materi wajib diisi.'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', left(e.x->>'id', 20), 'teks', left(trim(e.x->>'teks'), 500)) order by e.n), '[]'::jsonb) into v_butir
    from jsonb_array_elements(case when jsonb_typeof(p_data->'butir') = 'array' then p_data->'butir' else '[]'::jsonb end) with ordinality e(x, n)
   where trim(coalesce(e.x->>'teks', '')) <> '' and coalesce(e.x->>'id', '') ~ '^b[0-9]+$';
  if jsonb_array_length(v_butir) = 0 then raise exception 'Tulis minimal satu kisi-kisi.'; end if;
  if jsonb_array_length(v_butir) > 100 then raise exception 'Kisi-kisi maksimal 100 baris per bab.'; end if;
  select coalesce(array_agg(distinct x::uuid), '{}') into v_ids from jsonb_array_elements_text(coalesce(p_data->'kelas', '[]'::jsonb)) x;
  foreach i in array v_ids loop perform public._cek_kelas(s.id_user, i); end loop;
  if coalesce(p_data->>'id', '') <> '' then
    update public.kisi set bab = (p_data->>'bab')::int, judul = v_judul, kelas = v_ids, butir = v_butir,
           catatan = left(trim(coalesce(p_data->>'catatan', '')), 2000), topik = left(coalesce(p_data->>'topik', ''), 20)
     where id = (p_data->>'id')::uuid and id_guru = s.id_user returning id into v_id;
    if v_id is null then raise exception 'Kisi-kisi tidak ditemukan.'; end if;
    return v_id;
  end if;
  insert into public.kisi (id_guru, bab, judul, kelas, butir, catatan, topik)
  values (s.id_user, (p_data->>'bab')::int, v_judul, v_ids, v_butir, left(trim(coalesce(p_data->>'catatan', '')), 2000), left(coalesce(p_data->>'topik', ''), 20))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.hapus_kisi(p_token text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  delete from public.kisi where id = p_id and id_guru = s.id_user;
  if not found then raise exception 'Kisi-kisi tidak ditemukan.'; end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
--  Materi yang diketik guru: teks panjang dengan gambar dan video YouTube
-- ---------------------------------------------------------------------
-- Dipisah dari tabel materi supaya data utama tetap ringan: isinya baru diambil saat materinya dibuka.
-- isi = HTML sederhana yang disaring aplikasi. info = ringkasan untuk daftar {"kata", "gambar", "video", "ringkas"}. gambar = id gambar di dalam isi.
create table if not exists public.materi_isi (
  id_materi  uuid primary key references public.materi(id) on delete cascade,
  isi        text not null,
  info       jsonb not null default '{}'::jsonb,
  gambar     text[] not null default '{}',
  diubah     timestamptz not null default now()
);
create table if not exists public.materi_gambar (
  id_guru  uuid not null references public.guru(id) on delete cascade,
  id       text not null,
  data     text not null,
  dibuat   timestamptz not null default now(),
  primary key (id_guru, id)
);
alter table public.materi_isi enable row level security;
alter table public.materi_gambar enable row level security;
revoke all on public.materi_isi, public.materi_gambar from public, anon, authenticated;

-- guru: materi miliknya. siswa: yang dibagikan ke kelasnya
create or replace function public._materi_terlihat(s public.sesi)
returns setof uuid language plpgsql stable security definer set search_path = public as $$
declare v_kelas uuid;
begin
  if s.peran = 'guru' then return query select m.id from public.materi m where m.id_guru = s.id_user; return; end if;
  v_kelas := public._kelas_penanya(s);
  return query select m.id from public.materi m where exists (select 1 from public.kelas k where k.id = any(m.kelas) and v_kelas in (k.id, k.induk));
end $$;

-- daftar materi yang punya isi ketikan: { id materi: { kata, gambar, video, ringkas, diubah } }
create or replace function public.data_ketik(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  return (select coalesce(jsonb_object_agg(i.id_materi, i.info || jsonb_build_object('diubah', public._iso(i.diubah))), '{}'::jsonb)
            from public.materi_isi i where i.id_materi in (select public._materi_terlihat(s)));
end $$;

create or replace function public.data_ketik_isi(p_token text, p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token); v jsonb;
begin
  if p_id not in (select public._materi_terlihat(s)) then raise exception 'Materi tidak ditemukan.'; end if;
  select jsonb_build_object('isi', i.isi, 'diubah', public._iso(i.diubah)) into v from public.materi_isi i where i.id_materi = p_id;
  return coalesce(v, jsonb_build_object('isi', '', 'diubah', ''));
end $$;

-- menyimpan materi beserta ketikannya sekaligus. Bagian lain diperiksa oleh simpan_materi
create or replace function public.simpan_ketik(p_token text, p_data jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v_id uuid; v_isi text := coalesce(p_data->>'isi', ''); v_gbr text[];
        v_data jsonb := p_data - 'isi' - 'info'; n jsonb := coalesce(p_data->'info', '{}'::jsonb);
begin
  if length(v_isi) > 2000000 then raise exception 'Materi terlalu panjang. Bagi menjadi beberapa materi.'; end if;
  if coalesce(p_data->>'id', '') = '' and v_isi <> '' then
    insert into public.materi (id_guru, judul) values (s.id_user, '-') returning id into v_id;
    v_data := v_data || jsonb_build_object('id', v_id);
  end if;
  v_id := public.simpan_materi(p_token, v_data);
  if v_isi = '' then
    delete from public.materi_isi where id_materi = v_id;
  else
    select coalesce(array_agg(distinct x[1]), '{}') into v_gbr from regexp_matches(v_isi, 'data-g="([0-9a-f]{32})"', 'g') x;
    if exists (select 1 from unnest(v_gbr) g where not exists (select 1 from public.materi_gambar b where b.id_guru = s.id_user and b.id = g)) then
      raise exception 'Ada gambar yang sudah tidak tersimpan. Hapus lalu masukkan lagi gambarnya.';
    end if;
    insert into public.materi_isi as i (id_materi, isi, gambar, info) values (v_id, v_isi, v_gbr, jsonb_build_object(
      'kata', coalesce(substring(n->>'kata' from '^\d{1,7}$')::int, 0), 'gambar', coalesce(substring(n->>'gambar' from '^\d{1,5}$')::int, 0),
      'video', coalesce(substring(n->>'video' from '^\d{1,5}$')::int, 0), 'ringkas', left(coalesce(n->>'ringkas', ''), 200)))
    on conflict (id_materi) do update set isi = excluded.isi, gambar = excluded.gambar, info = excluded.info, diubah = now();
  end if;
  -- gambar yang tidak dipakai lagi; yang masih baru dibiarkan karena bisa ada di draf yang belum disimpan
  delete from public.materi_gambar b where b.id_guru = s.id_user and b.dibuat < now() - interval '90 days'
    and not exists (select 1 from public.materi_isi i join public.materi m on m.id = i.id_materi where m.id_guru = s.id_user and b.id = any(i.gambar));
  return v_id;
end $$;

create or replace function public.simpan_gambar_materi(p_token text, p_data text)
returns text language plpgsql security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); v text := md5(coalesce(p_data, ''));
begin
  perform public._tolak_demo(s);
  if coalesce(p_data, '') !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then raise exception 'Gambar tidak valid.'; end if;
  if length(p_data) > 200000 then raise exception 'Gambar terlalu besar.'; end if;
  insert into public.materi_gambar (id_guru, id, data) values (s.id_user, v, p_data) on conflict (id_guru, id) do update set dibuat = now();
  return v;
end $$;

-- hasil: { id gambar: data }. siswa hanya bisa mengambil gambar dari materi yang dibagikan ke kelasnya
create or replace function public.ambil_gambar_materi(p_token text, p_ids jsonb)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token);
begin
  return (select coalesce(jsonb_object_agg(g.id, g.data), '{}'::jsonb) from public.materi_gambar g
           where p_ids ? g.id and ((s.peran = 'guru' and g.id_guru = s.id_user) or (s.peran <> 'guru' and exists (
             select 1 from public.materi_isi i join public.materi m on m.id = i.id_materi
              where g.id = any(i.gambar) and m.id_guru = g.id_guru and m.id in (select public._materi_terlihat(s))))));
end $$;

-- Data tambahan untuk "Unduh semua data" milik guru yang sedang masuk. Kunci = nama lembar Excel.
create or replace function public.cadangan_guru(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.sesi := public._sesi(p_token, 'guru'); g uuid := s.id_user;
begin
  return jsonb_build_object(
    'Wali Kelas', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'aktif', w.aktif, 'bagian', e.key, 'isi', e.value) order by k.nama, e.key), '[]'::jsonb)
      from public.wali_kelas w join public.kelas k on k.id = w.id_kelas cross join lateral jsonb_each(w.info) e where k.id_guru = g),
    'Data Orang Tua', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'nis', x.nis, 'nama', x.nama) || b.data order by k.nama, x.nama), '[]'::jsonb)
      from public.wali_biodata b join public.siswa x on x.id = b.id_siswa join public.kelas k on k.id = x.id_kelas where k.id_guru = g),
    'Presensi Wali', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'tanggal', h.tanggal, 'nis', x.nis, 'nama', x.nama,
        'status', coalesce(e.value->>'s', 'semua hadir'), 'ket', e.value->>'k') order by h.tanggal, k.nama, x.nama), '[]'::jsonb)
      from public.wali_harian h join public.kelas k on k.id = h.id_kelas left join lateral jsonb_each(h.absen) e on true
      left join public.siswa x on x.id::text = e.key where k.id_guru = g),
    'Pembinaan', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'tanggal', c.tanggal, 'nis', x.nis, 'nama', x.nama, 'jenis', c.jenis,
        'uraian', c.uraian, 'tindakLanjut', c.tindak_lanjut, 'selesai', c.selesai) order by c.tanggal, x.nama), '[]'::jsonb)
      from public.wali_catatan c join public.siswa x on x.id = c.id_siswa join public.kelas k on k.id = c.id_kelas where k.id_guru = g),
    'Skor Game', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'nis', x.nis, 'nama', x.nama, 'game', z.game, 'terbaik', z.terbaik,
        'kali', z.kali, 'terakhir', public._iso(z.terakhir)) order by k.nama, x.nama, z.game), '[]'::jsonb)
      from public.skor_game z join public.siswa x on x.id = z.id_siswa join public.kelas k on k.id = x.id_kelas where k.id_guru = g),
    'Lab Virtual', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'nis', x.nis, 'nama', x.nama, 'praktikum', l.praktikum, 'selesai', l.isi->>'selesai',
        'kesimpulan', l.isi->>'simpul', 'jawaban', l.isi->'jwb', 'data', l.isi->'data', 'diubah', public._iso(to_timestamp(l.ubah / 1000.0))) order by k.nama, x.nama, l.praktikum), '[]'::jsonb)
      from public.lab_kerja l join public.siswa x on x.id = l.id_siswa join public.kelas k on k.id = x.id_kelas where k.id_guru = g),
    'Soal Game', (select coalesce(jsonb_agg(jsonb_build_object('kelas', k.nama, 'pertanyaan', e->>0, 'benar', e->>1, 'salah1', e->>2, 'salah2', e->>3) order by k.nama), '[]'::jsonb)
      from public.soal_game z join public.kelas k on k.id = z.id_kelas cross join lateral jsonb_array_elements(z.soal) e where k.id_guru = g),
    'Deskripsi Rapor', (select coalesce(jsonb_agg(jsonb_build_object('semester', d.semester, 'mapel', (select m.mapel from public.kelas m where m.id = coalesce(d.id_mapel, k.id)), 'nis', x.nis, 'nama', x.nama, 'teks', d.teks) order by d.semester, x.nama), '[]'::jsonb)
      from public.deskripsi_rapor d join public.siswa x on x.id = d.id_siswa join public.kelas k on k.id = x.id_kelas where k.id_guru = g),
    'Izin Susulan', (select coalesce(jsonb_agg(jsonb_build_object('tugas', t.judul, 'nis', x.nis, 'nama', x.nama, 'sampai', public._iso(i.sampai)) order by i.sampai), '[]'::jsonb)
      from public.kuis_susulan i join public.tugas t on t.id = i.id_tugas join public.siswa x on x.id = i.id_siswa join public.kelas k on k.id = t.id_kelas where k.id_guru = g),
    'Bank Soal', (select coalesce(jsonb_agg(jsonb_build_object('topik', b.topik, 'jenis', b.jenis, 'pertanyaan', b.pertanyaan, 'pilihan', b.pilihan, 'kunci', b.kunci,
        'jawab', b.jawab, 'gambar', b.gambar) order by b.topik, b.dibuat), '[]'::jsonb) from public.bank_soal b where b.id_guru = g),
    'Kisi-kisi', (select coalesce(jsonb_agg(jsonb_build_object('bab', z.bab, 'judul', z.judul, 'nomor', e.n, 'kisi', e.b->>'teks', 'catatan', z.catatan) order by z.bab, z.judul, e.n), '[]'::jsonb)
      from public.kisi z cross join lateral jsonb_array_elements(z.butir) with ordinality e(b, n) where z.id_guru = g),
    'Materi Ketik', (select coalesce(jsonb_agg(jsonb_build_object('judul', z.judul, 'bagian', b, 'teks', substr(z.teks, (b - 1) * 30000 + 1, 30000)) order by z.judul, z.id, b), '[]'::jsonb)
      from (select m.id, m.judul, trim(regexp_replace(replace(replace(replace(replace(regexp_replace(regexp_replace(i.isi, '<br>|</(p|h2|h3|li|tr|figure)>', chr(10), 'g'), '<[^>]+>', ' ', 'g'),
              '&nbsp;', ' '), '&lt;', '<'), '&gt;', '>'), '&amp;', '&'), ' +', ' ', 'g')) as teks from public.materi_isi i join public.materi m on m.id = i.id_materi where m.id_guru = g) z
      cross join lateral generate_series(1, greatest(1, (length(z.teks) + 29999) / 30000)) b),
    'Riwayat Kelas', (select coalesce(jsonb_agg(jsonb_build_object('nis', x.nis, 'nama', x.nama, 'kelasLama', k.nama, 'sampaiSemester', r.sampai) order by x.nama, r.sampai), '[]'::jsonb)
      from public.riwayat_kelas r join public.siswa x on x.id = r.id_siswa join public.kelas k on k.id = r.id_kelas where k.id_guru = g),
    'Laporan Tukin', (select coalesce(jsonb_agg(jsonb_build_object('bagian', t.bagian, 'isi', t.data) order by t.bagian), '[]'::jsonb) from public.tukin t where t.id_guru = g));
end $$;

-- ---------------------------------------------------------------------
--  Akun guru pertama, hanya di database yang belum punya guru sama sekali.
--  Sandinya acak dan ditampilkan sekali di hasil paling bawah.
-- ---------------------------------------------------------------------
create temp table if not exists _hasil (pesan text);
truncate _hasil;
do $$
declare v text := encode(extensions.gen_random_bytes(5), 'hex');
begin
  if not exists (select 1 from public.guru where not demo) then
    insert into public.guru (username, nama, hash) values ('guru', 'Guru', public._hash(v));
    insert into _hasil values ('Akun guru dibuat. Username: guru, kata sandi: ' || v || '. Catat sekarang dan segera ganti di Pengaturan.');
  end if;
end $$;

-- ---------------------------------------------------------------------
--  Akun demo (terpisah dari kelas asli, semua datanya contoh).
--  Guru: demo / demo123   ·   Siswa: demo1 sampai demo5, sandi demo123
-- ---------------------------------------------------------------------
create or replace function public.reset_demo()
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare g uuid; k uuid; t1 uuid; t2 uuid; t3 uuid; t4 uuid; h text := public._hash('demo123');
        v_nama text[] := array['Ahmad Fauzi (demo)', 'Bella Safitri (demo)', 'Candra Wijaya (demo)', 'Dewi Lestari (demo)', 'Eko Prasetyo (demo)'];
        ids uuid[] := '{}'; i int; x uuid; now_ timestamptz := now();
begin
  -- jangan pernah menyentuh akun guru asli yang kebetulan bernama "demo"
  if exists (select 1 from public.guru where username = 'demo' and not demo) then
    raise notice 'Username demo sudah dipakai guru lain, akun demo dilewati.'; return false;
  end if;
  insert into public.guru (username, nama, hash, demo) values ('demo', 'Guru Demo', h, true)
  on conflict (username) do update set demo = true, hash = excluded.hash, nama = 'Guru Demo', avatar = '', foto = ''
  returning id into g;
  delete from public.sesi where id_user in (select x2.id from public.siswa x2 join public.kelas k2 on k2.id = x2.id_kelas where k2.id_guru = g);
  delete from public.siswa where id_kelas in (select id from public.kelas where id_guru = g);
  delete from public.kelas where id_guru = g;
  delete from public.materi where id_guru = g;
  delete from public.bank_soal where id_guru = g;
  update public.guru set komentar_cepat = null where id = g;
  insert into public.kelas (nama, id_guru, mapel) values ('X Demo', g, 'Biologi') returning id into k;
  for i in 1..5 loop
    insert into public.siswa (nis, nama, id_kelas, hash, wajib_ganti)
    values ('demo' || i, v_nama[i], k, h, false) returning id into x;
    ids := ids || x;
  end loop;
  -- tugas
  insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori)
  values (k, 'Laporan Pengamatan Sel Bawang', 'Tulis hasil pengamatan sel bawang merah. (Di akun demo, unggah file dinonaktifkan.)', now_ + interval '5 days', 'unggah', 'Tugas') returning id into t1;
  insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori)
  values (k, 'Kuis Online — Organel Sel', 'Kerjakan 4 soal pilihan ganda.', now_ + interval '3 days', 'kuis', 'UH') returning id into t2;
  insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori)
  values (k, 'Kuis Lisan Struktur Sel', 'Tanya jawab di kelas.', now_ - interval '2 days', 'kelas', 'Tugas') returning id into t3;
  insert into public.tugas (id_kelas, judul, deskripsi, tenggat, jenis, kategori)
  values (k, 'Latihan Persiapan Ulangan — Sel', 'Latihan tidak dinilai, kerjakan berulang kali.', now_, 'latihan', 'Tugas') returning id into t4;
  insert into public.soal (id_tugas, nomor, pertanyaan, pilihan, kunci) values
    (t2, 1, 'Organel tempat terjadinya respirasi sel adalah…', '["Ribosom","Mitokondria","Lisosom","Vakuola"]', 1),
    (t2, 2, 'Organel yang hanya dimiliki sel tumbuhan adalah…', '["Kloroplas","Mitokondria","Ribosom","Badan Golgi"]', 0),
    (t2, 3, 'Fungsi utama ribosom adalah…', '["Menyimpan makanan","Mencerna zat asing","Sintesis protein","Fotosintesis"]', 2),
    (t2, 4, 'Dinding sel tumbuhan tersusun terutama oleh…', '["Kitin","Selulosa","Peptidoglikan","Lipid"]', 1),
    (t4, 1, 'Pusat pengendali kegiatan sel adalah…', '["Nukleus","Ribosom","Membran sel","Sitoplasma"]', 0),
    (t4, 2, 'Organel yang mengandung klorofil adalah…', '["Mitokondria","Badan Golgi","Kloroplas","Nukleus"]', 2),
    (t4, 3, 'Organel pencerna zat dan organel rusak adalah…', '["Lisosom","Ribosom","Sentriol","Vakuola"]', 0);
  -- nilai di kelas & satu kuis sudah dikerjakan
  insert into public.kumpul (id_tugas, id_siswa, nama_file, file_path, waktu, nilai, komentar) values
    (t3, ids[1], '', '', now_ - interval '2 days', 90, 'Aktif menjawab'), (t3, ids[2], '', '', now_ - interval '2 days', 80, ''),
    (t3, ids[3], '', '', now_ - interval '2 days', 70, 'Perlu belajar lagi');
  insert into public.kumpul (id_tugas, id_siswa, nama_file, file_path, waktu, nilai, jawaban) values
    (t2, ids[2], 'Kuis online · 3/4 benar', '', now_ - interval '3 hours', 75, '{}'::jsonb);
  update public.kumpul c set jawaban = (select jsonb_object_agg(q.id::text, case when q.nomor = 4 then 0 else q.kunci end) from public.soal q where q.id_tugas = t2)
   where c.id_tugas = t2;
  -- presensi minggu ini
  insert into public.pertemuan (id_kelas, tanggal, jam_ke, materi) values
    (k, current_date - 7, '3–4', 'Pengenalan sel'), (k, current_date - 2, '3–4', 'Struktur sel tumbuhan');
  insert into public.absen (id_kelas, tanggal, id_siswa, status, ket) values (k, current_date - 2, ids[5], 'S', 'Demam');
  -- pengumuman, materi, jadwal
  insert into public.pengumuman (id_kelas, judul, isi, sematkan) values
    (k, 'Selamat datang di kelas demo', 'Ini akun demo. Silakan coba semua fitur. Data demo bisa direset kapan saja.', true);
  insert into public.materi (id_guru, judul, deskripsi, kelas, tautan, kartu) values
    (g, 'Kartu Belajar — Organel Sel', 'Hafalkan fungsi organel dengan kartu belajar.', array[k], 'https://id.wikipedia.org/wiki/Sel_(biologi)',
     '[{"d":"Mitokondria","b":"Tempat respirasi sel, menghasilkan energi"},{"d":"Ribosom","b":"Tempat sintesis protein"},{"d":"Kloroplas","b":"Tempat fotosintesis"},{"d":"Lisosom","b":"Mencerna zat dan organel rusak"}]');
  insert into public.skor_game (id_siswa, game, terbaik, kali) values
    (ids[2], 'tts', 90, 3), (ids[2], 'lari', 410, 6), (ids[2], 'memori', 85, 2), (ids[3], 'lari', 720, 9), (ids[3], 'kilat', 130, 4),
    (ids[4], 'tebak', 78, 2), (ids[4], 'organ', 210, 2), (ids[4], 'tts', 100, 1);
  insert into public.soal_game (id_kelas, soal) values (k, '[["Bagian bunga yang menarik serangga?","Mahkota","Kelopak","Tangkai"],["Bahan fotosintesis selain air?","CO₂","O₂","N₂"],["Tempat fotosintesis?","Kloroplas","Vakuola","Nukleus"]]');
  insert into public.jadwal (id_kelas, hari, mulai, selesai, jam_ke, ruang, semester)
  values (k, extract(isodow from current_date)::int, '07:30', '09:00', '1–2', 'Lab Biologi', public._semester_kini());
  return true;
end $$;

-- guru demo bisa mengembalikan data demo dari aplikasi
create or replace function public.reset_data_demo(p_token text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare s public.sesi := public._sesi(p_token, 'guru');
begin
  if not public._demo(s) then raise exception 'Hanya untuk akun demo.'; end if;
  delete from public.kisi where id_guru = s.id_user;
  return public.reset_demo();
end $$;
revoke all on function public.reset_demo() from public, anon, authenticated;
revoke all on function public.reset_data_demo(text) from public, anon, authenticated;
grant execute on function public.reset_data_demo(text) to anon, authenticated, service_role;
revoke all on function public._demo(public.sesi) from public, anon, authenticated;
revoke all on function public._tolak_demo(public.sesi) from public, anon, authenticated;

-- akun demo dibuat bila belum ada; yang sudah ada tidak disentuh
select public.reset_demo() where not exists (select 1 from public.guru where username = 'demo');

-- =====================================================================
--  Hak akses. Semua tabel tertutup; semua fungsi yang namanya diawali "_"
--  hanya untuk dipakai di dalam database.
-- =====================================================================
do $$
declare f record;
begin
  for f in select format('public.%I', c.relname) t from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and c.relkind = 'r' and c.relname in (
      'guru', 'kelas', 'siswa', 'tugas', 'soal', 'kumpul', 'pertemuan', 'absen', 'jadwal', 'pengumuman', 'materi', 'sikap', 'sesi', 'gagal_login', 'perangkat',
      'skor_game', 'soal_game', 'lab_kerja', 'wali_kelas', 'wali_biodata', 'wali_harian', 'wali_catatan', 'tanya', 'tanya_balas', 'tukin', 'deskripsi_rapor', 'kuis_susulan', 'riwayat_kelas', 'aktif_siswa',
      'bank_soal', 'gambar_soal', 'kuis_mulai', 'kirim_ulang', 'rekap_manual', 'kisi', 'materi_isi', 'materi_gambar') loop
    execute format('alter table %s enable row level security', f.t);
    execute format('revoke all on %s from public, anon, authenticated', f.t);
  end loop;
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and (left(p.proname, 1) = '_' or p.proname in (
              'login', 'kenali_perangkat', 'logout', 'ganti_sandi', 'tambah_guru', 'simpan_komentar', 'data_guru', 'data_guru_semester', 'data_siswa',
              'tambah_kelas', 'tambah_mapel', 'ubah_kelas', 'simpan_setelan', 'hapus_kelas', 'tambah_siswa', 'ubah_siswa', 'pindah_siswa', 'hapus_siswa', 'hapus_semua_siswa', 'reset_sandi',
              'buat_tugas', 'ubah_tugas', 'salin_tugas', 'hapus_tugas', 'simpan_nilai', 'simpan_remedial', 'atur_kelompok', 'atur_rubrik',
              'simpan_presensi', 'hapus_presensi', 'data_rekap_manual', 'simpan_rekap_manual', 'simpan_jadwal', 'hapus_jadwal', 'salin_jadwal', 'simpan_soal', 'kirim_kuis', 'data_susulan', 'atur_susulan',
              'mulai_kuis', 'catat_kuis', 'selesaikan_kuis', 'pantau_ujian', 'buka_kunci', 'nilai_esai', 'buat_kuis', 'buat_remedial', 'data_bank', 'ubah_bank', 'hapus_bank', 'simpan_gambar', 'ambil_gambar',
              'simpan_pengumuman', 'hapus_pengumuman', 'simpan_materi', 'hapus_materi', 'simpan_sikap', 'hapus_sikap',
              'simpan_profil', 'data_diri', 'nomor_siswa', 'simpan_diri', 'ubah_profil_guru', 'wa_guru', 'simpan_wa_guru', 'foto_kelas', 'kirim_skor', 'data_game', 'data_lab', 'simpan_lab', 'data_lab_kelas', 'atur_lab', 'simpan_soal_game', 'atur_papan_skor',
              'data_deskripsi', 'simpan_deskripsi', 'data_wali', 'atur_wali', 'simpan_info_wali', 'simpan_biodata', 'simpan_harian_wali', 'hapus_harian_wali',
              'simpan_catatan_wali', 'hapus_catatan_wali', 'data_tanya', 'kirim_tanya', 'jawab_tanya', 'hapus_tanya', 'balas_tanya', 'ubah_balasan', 'hapus_balasan', 'minta_kirim_ulang', 'atur_kirim_ulang', 'detak_siswa', 'siswa_online',
              'data_tukin', 'simpan_tukin', 'data_kisi', 'simpan_kisi', 'hapus_kisi', 'data_ketik', 'data_ketik_isi', 'simpan_ketik', 'simpan_gambar_materi', 'ambil_gambar_materi', 'cadangan_guru', 'reset_data_demo', 'reset_demo',
              'ekspor_semua', 'izin_berkas', 'kumpul_file', 'kumpul_drive')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.proname in ('izin_berkas', 'kumpul_file', 'kumpul_drive', 'ekspor_semua') then
      execute format('grant execute on function %s to service_role', f.sig);
    elsif left(f.proname, 1) <> '_' and f.proname <> 'reset_demo' then
      execute format('grant execute on function %s to anon, authenticated, service_role', f.sig);
    end if;
  end loop;
end $$;

commit;

-- supaya aplikasi langsung mengenali fungsi baru
notify pgrst, 'reload schema';

select coalesce((select pesan from _hasil limit 1), 'Selesai. Database Kelas Bu Eka sudah versi terbaru.') as hasil;
