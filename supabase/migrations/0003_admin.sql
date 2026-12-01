-- NEOFEST 2026: daftar email panitia dan pemeriksaan admin.
-- Jalankan di Supabase Dashboard > SQL Editor setelah 0001 dan 0002.
-- SESUAI ATURAN: baris email panitia sengaja TIDAK ditulis di sini. Isinya
-- dimasukkan manual lewat SQL Editor. Jangan pernah menyimpan email tersebut
-- di repo, seed, atau contoh.

create table public.admins (
  email text primary key,
  dibuat_pada timestamptz not null default now()
);

-- Sengaja tanpa policy: tabel ini tidak boleh terbaca oleh klien.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

-- Cek admin dipanggil dari server atas nama pengguna yang sedang login.
-- security definer dipakai supaya tidak memicu RLS rekursif dan tidak perlu
-- memberi izin baca tabel admins ke peran API.
create function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.admins as a
    where lower(a.email) = lower((
      select u.email
      from auth.users as u
      where u.id = (select auth.uid())
    ))
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
