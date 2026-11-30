"use server";

import { revalidatePath } from "next/cache";
import { ambilSumberAksi } from "@/lib/admin/sumber";
import { normalisasiKodeTiket } from "@/lib/admin/tiket";
import type { HasilScan } from "@/lib/admin/tipe";

/**
 * Dipanggil halaman Scan QR setiap kali QR tiket peserta terbaca.
 *
 * Server Function bisa dipanggil langsung lewat POST, jadi pemeriksaan akses
 * WAJIB lewat `ambilSumberAksi()` di sini, bukan hanya di tampilan.
 */
export async function catatScan(kode: string): Promise<HasilScan> {
  const akses = await ambilSumberAksi();
  if (!akses.ok) throw new Error(akses.pesan);

  const bersih = normalisasiKodeTiket(kode);
  if (!bersih) return { status: "tidak-valid" };

  const hasil = await akses.sumber.catatScan(bersih);
  if (hasil.status === "berhasil") {
    revalidatePath("/admin");
    revalidatePath("/admin/pengunjung");
  }
  return hasil;
}
