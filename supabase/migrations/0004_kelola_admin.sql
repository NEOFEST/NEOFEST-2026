-- NEOFEST 2026: pengelolaan daftar admin dari halaman /admin/kelola-admin.
-- Jalankan di Supabase Dashboard > SQL Editor setelah 0001, 0002, dan 0003.
-- Tabel public.admins tetap tertutup untuk akses langsung dari klien; semua
-- pembacaan dan penambahan lewat RPC security definer yang memverifikasi is_admin().

-- Tambah kolom nama (opsional) dan sumber ('bawaan' untuk input SQL Editor,
-- 'tambahan' untuk input lewat dashboard admin).
alter table public.admins
  add column if not exists nama text,
  add column if not exists sumber text not null default 'bawaan'
    check (sumber in ('bawaan', 'tambahan'));

-- Cegah duplikat email beda huruf besar/kecil (mis. Admin@... vs admin@...).
create unique index if not exists admins_email_lower_idx
  on public.admins (lower(email));

-- Izinkan akun yang terdaftar di public.admins membaca profil dan presensi
-- di dashboard admin (selain profil.peran = 'panitia' dari 0001).
drop policy if exists "profil: baca oleh admin" on public.profil;
create policy "profil: baca oleh admin"
  on public.profil for select to authenticated
  using ((select public.is_admin()));

drop policy if exists "presensi: baca oleh admin" on public.presensi;
create policy "presensi: baca oleh admin"
  on public.presensi for select to authenticated
  using ((select public.is_admin()));

-- Ambil semua admin terdaftar, urut terbaru ditambahkan lebih dulu.
create or replace function public.daftar_admin()
returns table (
  email text,
  nama text,
  sumber text,
  dibuat_pada timestamptz
)
language plpgsql
stable
security definer set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Akses ditolak: hanya admin yang diizinkan'
      using errcode = '42501';
  end if;

  return query
  select a.email, a.nama, a.sumber, a.dibuat_pada
  from public.admins as a
  order by a.dibuat_pada desc, a.email asc;
end;
$$;

revoke all on function public.daftar_admin() from public, anon;
grant execute on function public.daftar_admin() to authenticated;

-- Tambahkan email admin baru ke tabel public.admins.
create or replace function public.tambah_admin(
  p_email text,
  p_nama text default null
)
returns jsonb
language plpgsql
security definer set search_path = ''
as $$
declare
  v_email text;
  v_nama text;
  v_ada record;
  v_baru record;
begin
  if not public.is_admin() then
    raise exception 'Akses ditolak: hanya admin yang diizinkan'
      using errcode = '42501';
  end if;

  v_email := lower(btrim(coalesce(p_email, '')));
  v_nama := nullif(btrim(coalesce(p_nama, '')), '');

  if v_email = '' or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    return jsonb_build_object('status', 'email-tidak-valid');
  end if;

  select a.email, a.nama, a.sumber, a.dibuat_pada
    into v_ada
  from public.admins as a
  where lower(a.email) = v_email
  limit 1;

  if found then
    return jsonb_build_object(
      'status', 'sudah-ada',
      'email', v_ada.email,
      'nama', v_ada.nama,
      'sumber', v_ada.sumber,
      'dibuat_pada', v_ada.dibuat_pada
    );
  end if;

  begin
    insert into public.admins (email, nama, sumber)
    values (v_email, v_nama, 'tambahan')
    returning email, nama, sumber, dibuat_pada
    into v_baru;
  exception
    when unique_violation then
      select a.email, a.nama, a.sumber, a.dibuat_pada
        into v_ada
      from public.admins as a
      where lower(a.email) = v_email
      limit 1;

      return jsonb_build_object(
        'status', 'sudah-ada',
        'email', v_ada.email,
        'nama', v_ada.nama,
        'sumber', v_ada.sumber,
        'dibuat_pada', v_ada.dibuat_pada
      );
  end;

  return jsonb_build_object(
    'status', 'berhasil',
    'email', v_baru.email,
    'nama', v_baru.nama,
    'sumber', v_baru.sumber,
    'dibuat_pada', v_baru.dibuat_pada
  );
end;
$$;

revoke all on function public.tambah_admin(text, text) from public, anon;
grant execute on function public.tambah_admin(text, text) to authenticated;
