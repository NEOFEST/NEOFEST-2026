# NEOFEST 2026

Website resmi NEOFEST KM ITERA 2026 (*Explore, Create and Celebrate*): informasi festival dan pendataan presensi pengunjung lewat scan QR di satu titik presensi.

Festival berlangsung 4, 5, dan 11 Desember 2026.

## Status

Tahap awal. Baru kerangka situs (layout, navbar, footer) dan halaman `/`, `/program`, `/agenda`, `/tentang`, `/ormawa` yang masih berisi judul. Login Google, presensi, dan dashboard admin belum dibuat.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Supabase (Postgres + login Google), belum terpasang
- Vercel untuk hosting
- Vitest untuk tes

## Menjalankan di lokal

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm run lint` | Cek gaya kode |
| `npm run typecheck` | Cek tipe TypeScript |
| `npm run test` | Jalankan tes (Vitest) |

## Environment variable

Salin `.env.example` menjadi `.env.local`, lalu isi nilainya. `.env.local` tidak boleh di-commit.

| Nama | Isi |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key Supabase |
| `NEXT_PUBLIC_SITE_URL` | Origin situs, mis. `http://localhost:3000` |
| `DASHBOARD_DATA_CONTOH` | Isi `1` untuk membuka `/admin` dengan data contoh di deploy (mis. preview). Di `npm run dev` otomatis terbuka; di produksi tanpa ini `/admin` 404. |

## Struktur

```
app/          halaman dan layout
components/   Navbar, Footer
content/      data yang diedit tim konten (mis. situs.ts untuk footer)
lib/admin/    data dashboard admin (/admin): tipe, agregasi, CSV, sumber data
```

## Alur kerja

- Kerja di branch sendiri, lalu buka pull request. Jangan push langsung ke `main`: `main` otomatis menjadi deploy produksi.
- Jangan commit rahasia, kode QR, daftar email panitia, atau data pengunjung.
