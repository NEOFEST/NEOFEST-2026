import "server-only";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { SumberData } from "../tipe";
import { sumberContoh, sumberKosong } from "./contoh";
import { sumberSupabaseAdmin } from "./supabase";

/**
 * Mode dashboard:
 * - "contoh": data buatan. Otomatis jika DASHBOARD_DATA_CONTOH=1 atau dev tanpa Supabase.
 * - "supabase": data asli dari Supabase.
 * - "tertutup": /admin menjadi 404.
 */
export function modeDashboard(): "contoh" | "supabase" | "tertutup" {
  if (process.env.DASHBOARD_DATA_CONTOH === "1") {
    return "contoh";
  }
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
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
  if (mode === "supabase") return sumberSupabaseAdmin;
  return null;
}

export type HasilSumberAksi =
  | { ok: true; sumber: SumberData }
  | { ok: false; status: 401 | 403 | 404; pesan: string };

/**
 * Gerbang tunggal untuk Server Actions (/admin/scan) dan Route Handlers
 * (/admin/pengunjung/unduh).
 */
export async function ambilSumberAksi(): Promise<HasilSumberAksi> {
  const mode = modeDashboard();
  if (mode === "tertutup") {
    return { ok: false, status: 404, pesan: "Dashboard tertutup" };
  }
  if (mode === "supabase") {
    try {
      const { buatClientServer } = await import("@/lib/supabase/server");
      const supabase = await buatClientServer();
      const { data: isAdmin, error } = await supabase.rpc("is_admin");
      if (error || !isAdmin) {
        return { ok: false, status: 403, pesan: "Hanya panitia yang berhak mengakses" };
      }
    } catch {
      return { ok: false, status: 401, pesan: "Sesi panitia tidak valid" };
    }
    return { ok: true, sumber: sumberSupabaseAdmin };
  }
  return { ok: true, sumber: sumberContoh };
}

/**
 * Untuk halaman: dibaca saat request (bukan saat build); 404 kalau tertutup.
 */
export async function ambilSumber(pratinjau?: string | string[]): Promise<SumberData> {
  await connection();
  const mode = modeDashboard();
  const sumber = pilihSumber() ?? notFound();

  if (mode === "supabase") {
    const { buatClientServer } = await import("@/lib/supabase/server");
    const supabase = await buatClientServer();
    const { data: isAdmin } = await supabase.rpc("is_admin");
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
