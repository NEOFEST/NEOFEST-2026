"use server";

import { pilihSumber } from "@/lib/admin/sumber";
import type { HasilScan } from "@/lib/admin/tipe";

/**
 * Dipanggil halaman Scan QR setiap kali QR tiket peserta terbaca.
 *
 * Server Function bisa dipanggil langsung lewat POST, jadi pemeriksaan akses
 * WAJIB di sini, bukan hanya di tampilan. Sekarang: dashboard tertutup di
 * produksi (pilihSumber() null).
 * BELUM (tim backend): setelah login admin dipasang, cek juga bolehAdmin(email)
 * dari lib/admin/izin.ts sebelum mencatat.
 */
export async function catatScan(kode: string): Promise<HasilScan> {
  const sumber = pilihSumber();
  if (!sumber) throw new Error("Dashboard tertutup");
  const bersih = typeof kode === "string" ? kode.trim().slice(0, 200) : "";
  if (!bersih) return { status: "tidak-valid" };
  return sumber.catatScan(bersih);
}
