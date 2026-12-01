"use server";

import { revalidatePath } from "next/cache";
import { ambilSumberAksi } from "@/lib/admin/sumber";
import type { HasilTambahAdmin } from "@/lib/admin/tipe";

/**
 * Dipanggil halaman Tambah Admin saat panitia menambahkan email admin baru.
 *
 * Pemeriksaan akses WAJIB lewat `ambilSumberAksi()` di server, bukan hanya di tampilan.
 */
export async function tambahAdmin(email: string, nama?: string): Promise<HasilTambahAdmin> {
  const akses = await ambilSumberAksi();
  if (!akses.ok) throw new Error(akses.pesan);
  if (!akses.sumber.tambahAdmin) {
    throw new Error("Fitur tambah admin belum tersedia di mode ini");
  }

  const hasil = await akses.sumber.tambahAdmin(email, nama);
  if (hasil.status === "berhasil") {
    revalidatePath("/admin/kelola-admin");
  }
  return hasil;
}
