-- =====================================================================
--  Guru lupa kata sandi
--  1. Ganti guru dengan username yang lupa sandinya.
--  2. Ganti SANDI-BARU dengan kata sandi baru, minimal 6 karakter.
--  3. Salin ke Supabase > SQL Editor > New query > Run.
--  Sesudah berhasil, hapus query ini dari SQL Editor supaya sandinya tidak tersimpan di sana.
-- =====================================================================
select public._pulihkan_guru('guru', 'SANDI-BARU') as hasil;
