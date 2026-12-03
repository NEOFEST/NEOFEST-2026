import "server-only";
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import { buatClientServer } from "../../supabase/server";
import type { SumberData } from "../tipe";
import { sumberContoh, sumberKosong } from "./contoh";
import { sumberSupabase } from "./supabase";

/**
 * Mode dashboard:
 * - "contoh": data buatan. Aktif jika `DASHBOARD_DATA_CONTOH=1`, atau saat
 *   `npm run dev` tanpa konfigurasi Supabase.
 * - "supabase": data asli dari Supabase + verifikasi login & RPC `is_admin()`.
 * - "tertutup": /admin menjadi 404. Default produksi tanpa Supabase maupun
 *   `DASHBOARD_DATA_CONTOH=1`.
 */
export function modeDashboard(): "contoh" | "supabase" | "tertutup" {
  if (process.env.DASHBOARD_DATA_CONTOH === "1") {
    return "contoh";
  }
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    return "supabase";
  }
  if (process.env.NODE_ENV === "development") {
    return "contoh";
  }
  return "tertutup";
}

/** Sumber data sesuai mode, atau null kalau dashboard tertutup. */
export function pilihSumber(): SumberData | null {
  const mode = modeDashboard();
  if (mode === "contoh") return sumberContoh;
  if (mode === "supabase") return sumberSupabase;
  return null;
}

export type HasilSumberAksi =
  | { ok: true; sumber: SumberData }
  | { ok: false; status: 401 | 403 | 404 | 500; pesan: string };

/**
 * Gerbang tunggal untuk Server Actions (/admin/scan, /admin/kelola-admin) dan
 * Route Handlers (/admin/pengunjung/unduh). Memverifikasi sesi login & RPC
 * `is_admin()` di server saat mode Supabase aktif.
 */
export async function ambilSumberAksi(): Promise<HasilSumberAksi> {
  const mode = modeDashboard();
  if (mode === "tertutup") {
    return { ok: false, status: 404, pesan: "Dashboard tertutup" };
  }

  if (mode === "supabase") {
    const supabase = await buatClientServer();
    const { data, error: galatSesi } = await supabase.auth.getClaims();
    if (galatSesi || !data?.claims) {
      return { ok: false, status: 401, pesan: "Silakan masuk terlebih dahulu" };
    }

    const { data: isAdmin, error: galatAdmin } = await supabase.rpc("is_admin");
    if (galatAdmin) {
      console.error("Galat memverifikasi akses admin via RPC is_admin:", galatAdmin);
      return { ok: false, status: 500, pesan: "Gagal memverifikasi akses admin" };
    }
    if (!isAdmin) {
      return { ok: false, status: 403, pesan: "Hanya admin yang berhak mengakses" };
    }

    return { ok: true, sumber: sumberSupabase };
  }

  return { ok: true, sumber: sumberContoh };
}

/**
 * Untuk halaman: dibaca saat request (bukan saat build); 404 kalau tertutup
 * atau bukan admin, redirect ke /login kalau belum masuk di mode Supabase.
 *
 * `pratinjau` (dari ?pratinjau=..., HANYA saat `npm run dev` mode contoh)
 * untuk melihat tampilan khusus: "kosong" (belum ada presensi), "memuat"
 * (kerangka memuat selama 4 detik), "galat" (data gagal dimuat).
 */
export async function ambilSumber(
  pratinjau?: string | string[],
  tujuan = "/admin",
): Promise<SumberData> {
  await connection();
  const mode = modeDashboard();
  const sumber = pilihSumber() ?? notFound();

  if (mode === "supabase") {
    const supabase = await buatClientServer();
    const { data } = await supabase.auth.getClaims();
    if (!data?.claims) {
      redirect(`/login?next=${encodeURIComponent(tujuan)}`);
    }

    const { data: isAdmin, error } = await supabase.rpc("is_admin");
    if (error) {
      console.error("Galat memverifikasi akses admin via RPC is_admin:", error);
      throw error;
    }
    if (!isAdmin) {
      notFound();
    }
    return sumber;
  }

  if (process.env.NODE_ENV === "development") {
    const p = Array.isArray(pratinjau) ? pratinjau[0] : pratinjau;
    if (p === "galat") throw new Error("Pratinjau: data dashboard gagal dimuat");
    if (p === "memuat") await new Promise((selesai) => setTimeout(selesai, 4000));
    if (p === "kosong") return sumberKosong;
  }
  return sumber;
}
