-- NEOFEST 2026: skema awal (profil pengguna + presensi).
-- Jalankan sekali di Supabase Dashboard > SQL Editor.

-- ============ PROFIL ============
-- Satu baris per akun yang pernah login. id = auth.users.id.
create type public.peran as enum ('pengunjung', 'panitia');

create table public.profil (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  nama       text,
  peran      public.peran not null default 'pengunjung',
  dibuat_pada timestamptz not null default now()
);

-- Otomatis buat profil saat seseorang login pertama kali.
create function public.buat_profil_baru()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profil (id, email, nama)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  );
  return new;
end;
$$;

create trigger saat_user_baru
  after insert on auth.users
  for each row execute function public.buat_profil_baru();

-- Cek apakah user yang sedang login adalah panitia.
-- security definer supaya tidak memicu RLS rekursif di tabel profil.
create function public.adalah_panitia()
returns boolean
language sql
stable
security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profil
    where id = (select auth.uid()) and peran = 'panitia'
  );
$$;

-- ============ PRESENSI ============
-- Satu kali presensi per orang per hari festival.
create table public.presensi (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profil (id) on delete cascade,
  hari        date not null check (hari in ('2026-12-04', '2026-12-05', '2026-12-11')),
  gerbang     text not null,
  waktu       timestamptz not null default now(),
  unique (user_id, hari)
);

create index presensi_hari_idx on public.presensi (hari);

-- ============ RLS (Row Level Security) ============
-- Tanpa policy, tabel tertutup total untuk publishable key.
alter table public.profil   enable row level security;
alter table public.presensi enable row level security;

-- Profil: lihat milik sendiri; panitia lihat semua.
-- Sengaja TIDAK ada policy update/insert: peran tidak bisa diubah sendiri.
create policy "profil: baca milik sendiri atau panitia"
  on public.profil for select to authenticated
  using (id = (select auth.uid()) or (select public.adalah_panitia()));

-- Presensi: lihat milik sendiri; panitia lihat semua.
-- Insert BELUM dibuka: nanti lewat fungsi server yang memvalidasi QR gerbang.
create policy "presensi: baca milik sendiri atau panitia"
  on public.presensi for select to authenticated
  using (user_id = (select auth.uid()) or (select public.adalah_panitia()));
