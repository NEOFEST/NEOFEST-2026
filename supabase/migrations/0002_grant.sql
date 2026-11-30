-- Project Supabase baru tidak otomatis memberi izin tabel ke role API.
-- Izin ini hanya membuka "pintu"; baris mana yang boleh dilihat tetap diatur RLS (0001).
-- Sengaja tidak ada grant ke anon: tamu yang belum login tidak bisa membaca apa pun.

grant usage on schema public to authenticated;

grant select on public.profil   to authenticated;
grant select on public.presensi to authenticated;

grant execute on function public.adalah_panitia() to authenticated;
-- Fungsi trigger hanya boleh dipanggil oleh trigger, bukan lewat API.
revoke execute on function public.buat_profil_baru() from public, anon, authenticated;
