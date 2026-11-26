import "server-only";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { SumberData } from "../tipe";
import { sumberContoh } from "./contoh";

/**
 * Mode dashboard:
 * - "contoh": data buatan. Otomatis di `npm run dev`; di deploy (mis. preview
 *   Vercel) hanya kalau DASHBOARD_DATA_CONTOH=1.
 * - "tertutup": /admin menjadi 404. Default produksi sampai login admin dan
 *   database terpasang.
 *
 * BELUM: mode "supabase" (data asli) + cek email admin. Daftar emailnya
 * sudah ada di content/admin.ts dan dicek dengan bolehAdmin() (lib/admin/izin.ts);
 * saat login dipasang, pemeriksaan itu masuk ke ambilSumber() di bawah.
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

/** Untuk halaman: dibaca saat request (bukan saat build); 404 kalau tertutup. */
export async function ambilSumber(): Promise<SumberData> {
  await connection();
  return pilihSumber() ?? notFound();
}
