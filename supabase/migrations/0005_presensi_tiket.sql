-- NEOFEST 2026: Skema Tiket & Pembaruan Profil Presensi
-- Jalankan di Supabase Dashboard > SQL Editor setelah 0001, 0002, 0003, dan 0004.

-- ============ 1. PEMBARUAN TABEL PROFIL ============
-- Tambahkan kolom kategori, prodi, dan asal ke tabel profil jika belum ada.
alter table public.profil
  add column if not exists kategori text check (kategori in ('mahasiswa', 'dosen', 'umum')),
  add column if not exists prodi text,
  add column if not exists asal text;

-- RPC untuk menyimpan data form satu kali (aman, hanya update milik user yang sedang login)
create or replace function public.simpan_profil_pengunjung(
  p_kategori text,
  p_prodi text default null,
  p_asal text default null
)
returns void
language plpgsql
security definer set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Belum terautentikasi';
  end if;

  if p_kategori not in ('mahasiswa', 'dosen', 'umum') then
    raise exception 'Kategori pengunjung tidak valid';
  end if;

  update public.profil
  set kategori = p_kategori,
      prodi = p_prodi,
      asal = p_asal
  where id = v_user_id;
end;
$$;

revoke all on function public.simpan_profil_pengunjung(text, text, text) from public, anon;
grant execute on function public.simpan_profil_pengunjung(text, text, text) to authenticated;


-- ============ 2. TABEL TIKET ============
-- Satu akun satu tiket per hari festival. Tiket memuat kode QR unik.
create table if not exists public.tiket (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profil (id) on delete cascade,
  hari        date not null check (hari in ('2026-12-04', '2026-12-05', '2026-12-11')),
  kode        text not null unique,
  dibuat_pada timestamptz not null default now(),
  unique (user_id, hari)
);

create index if not exists tiket_user_hari_idx on public.tiket (user_id, hari);
create index if not exists tiket_kode_idx on public.tiket (kode);

-- RLS pada tabel tiket
alter table public.tiket enable row level security;

-- Pengunjung bisa membaca tiketnya sendiri; panitia/admin bisa membaca semua tiket.
drop policy if exists "tiket: baca milik sendiri atau panitia" on public.tiket;
create policy "tiket: baca milik sendiri atau panitia"
  on public.tiket for select to authenticated
  using (
    user_id = (select auth.uid()) or
    (select public.adalah_panitia()) or
    (select public.is_admin())
  );

grant select on public.tiket to authenticated;

-- ============ 3. RPC AMBIL ATAU BUAT TIKET ============
-- Pengunjung memanggil fungsi ini saat membuka halaman presensi di hari festival.
create or replace function public.ambil_atau_buat_tiket(
  p_hari date,
  p_kode_baru text
)
returns table (
  kode text,
  dibuat_pada timestamptz,
  hari date
)
language plpgsql
security definer set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Belum terautentikasi';
  end if;

  if p_hari not in ('2026-12-04', '2026-12-05', '2026-12-11') then
    raise exception 'Bukan hari festival';
  end if;

  -- Jika belum ada untuk hari tersebut, buat baru (idempotent)
  insert into public.tiket (user_id, hari, kode)
  values (v_user_id, p_hari, p_kode_baru)
  on conflict (user_id, hari) do nothing;

  -- Kembalikan tiket hari tersebut
  return query
  select t.kode, t.dibuat_pada, t.hari
  from public.tiket as t
  where t.user_id = v_user_id and t.hari = p_hari;
end;
$$;

revoke all on function public.ambil_atau_buat_tiket(date, text) from public, anon;
grant execute on function public.ambil_atau_buat_tiket(date, text) to authenticated;


-- ============ 4. RPC SCAN TIKET MASUK OLEH PANITIA ============
-- Dipanggil dari /admin/scan setiap kali kamera memindai kode QR tiket.
create or replace function public.scan_tiket_masuk(
  p_kode text,
  p_hari_sekarang date,
  p_gerbang text default 'Gerbang Utama'
)
returns jsonb
language plpgsql
security definer set search_path = ''
as $$
declare
  v_tiket record;
  v_pengunjung record;
  v_presensi record;
  v_id_baru bigint;
  v_waktu_sekarang timestamptz := now();
begin
  -- 1. Cek hak akses panitia / admin
  if not ((select public.adalah_panitia()) or (select public.is_admin())) then
    raise exception 'Hanya panitia yang berhak memindai tiket';
  end if;

  -- 2. Cari tiket berdasarkan kode QR
  select t.id, t.user_id, t.hari, t.dibuat_pada
  into v_tiket
  from public.tiket as t
  where t.kode = p_kode;

  if not found then
    return jsonb_build_object('status', 'tidak-valid');
  end if;

  -- Ambil data profil pengunjung
  select p.id, p.nama, p.email, p.kategori, p.prodi, p.asal
  into v_pengunjung
  from public.profil as p
  where p.id = v_tiket.user_id;

  -- 3. Cek apakah tiket ini untuk hari ini
  if v_tiket.hari <> p_hari_sekarang then
    return jsonb_build_object(
      'status', 'hari-lain',
      'tanggal', to_char(v_tiket.hari, 'YYYY-MM-DD')
    );
  end if;

  -- 4. Cek apakah sudah pernah presensi hari ini
  select pr.id, pr.waktu, pr.gerbang
  into v_presensi
  from public.presensi as pr
  where pr.user_id = v_tiket.user_id and pr.hari = v_tiket.hari;

  if found then
    return jsonb_build_object(
      'status', 'sudah',
      'presensi', jsonb_build_object(
        'id', v_presensi.id::text,
        'nama', coalesce(v_pengunjung.nama, 'Pengunjung'),
        'email', v_pengunjung.email,
        'tanggal', to_char(v_tiket.hari, 'YYYY-MM-DD'),
        'waktu', to_char(v_presensi.waktu at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
      )
    );
  end if;

  -- 5. Belum presensi: catat presensi baru
  insert into public.presensi (user_id, hari, gerbang, waktu)
  values (v_tiket.user_id, v_tiket.hari, p_gerbang, v_waktu_sekarang)
  returning id into v_id_baru;

  return jsonb_build_object(
    'status', 'berhasil',
    'presensi', jsonb_build_object(
      'id', v_id_baru::text,
      'nama', coalesce(v_pengunjung.nama, 'Pengunjung'),
      'email', v_pengunjung.email,
      'tanggal', to_char(v_tiket.hari, 'YYYY-MM-DD'),
      'waktu', to_char(v_waktu_sekarang at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
    )
  );
end;
$$;

revoke all on function public.scan_tiket_masuk(text, date, text) from public, anon;
grant execute on function public.scan_tiket_masuk(text, date, text) to authenticated;
