import "server-only";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { SumberData } from "../tipe";
import { sumberContoh, sumberKosong } from "./contoh";

/**
 * Mode dashboard:
 * - "contoh": data buatan. Otomatis di `npm run dev`; di deploy (mis. preview
 *   Vercel) hanya kalau DASHBOARD_DATA_CONTOH=1.
 * - "tertutup": /admin menjadi 404. Default produksi sampai login admin dan
 *   database terpasang.
 *
 * BELUM: mode "supabase" (data asli) + cek admin. Daftar email panitia tidak
 * disimpan di repo/env; isinya lewat tabel `admins` di Supabase (SQL Editor)
 * dan dicek lewat RPC `is_admin()` setelah login Google. Saat login dipasang,
 * pemeriksaan itu masuk ke ambilSumber() di bawah.
 */
export function modeDashboard(): "contoh" | "tertutup" {
  if (
    process.env.NODE_ENV === "development" ||
    process.env.DASHBOARD_DATA_CONTOH === "1"
  ) {
    return "contoh";
  }
  return "tertutup";
}

/** Sumber data sesuai mode, atau null kalau dashboard tertutup. */
export function pilihSumber(): SumberData | null {
  return modeDashboard() === "contoh" ? sumberContoh : null;
}

export type HasilSumberAksi =
  | { ok: true; sumber: SumberData }
  | { ok: false; status: 401 | 403 | 404; pesan: string };

/**
 * Gerbang tunggal untuk Server Actions (/admin/scan) dan Route Handlers
 * (/admin/pengunjung/unduh). Saat login Google + Supabase dipasang nanti,
 * pemeriksaan sesi & RPC `is_admin()` cukup ditambahkan di fungsi ini.
 */
export async function ambilSumberAksi(): Promise<HasilSumberAksi> {
  const sumber = pilihSumber();
  if (!sumber) {
    return { ok: false, status: 404, pesan: "Dashboard tertutup" };
  }
  return { ok: true, sumber };
}

/**
 * Untuk halaman: dibaca saat request (bukan saat build); 404 kalau tertutup.
 *
 * `pratinjau` (dari ?pratinjau=..., HANYA saat `npm run dev`) untuk melihat
 * tampilan khusus: "kosong" (belum ada presensi), "memuat" (kerangka memuat
 * selama 4 detik), "galat" (data gagal dimuat). Di /admin/scan juga "hasil"
 * (contoh keempat jenis hasil scan, diatur di app/admin/scan/page.tsx).
 */
export async function ambilSumber(pratinjau?: string | string[]): Promise<SumberData> {
  await connection();
  const sumber = pilihSumber() ?? notFound();
  if (process.env.NODE_ENV === "development") {
    const p = Array.isArray(pratinjau) ? pratinjau[0] : pratinjau;
    if (p === "galat") throw new Error("Pratinjau: data dashboard gagal dimuat");
    if (p === "memuat") await new Promise((selesai) => setTimeout(selesai, 4000));
    if (p === "kosong") return sumberKosong;
  }
  return sumber;
}
