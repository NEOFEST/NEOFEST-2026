import type { Kategori } from "../presensi/kategori";

export const PANJANG_MAKS_KODE_QR = 200;

/**
 * Membersihkan input mentah hasil scan kamera / scanner USB / ketikan manual.
 * Mengembalikan null bila kosong atau bukan string.
 */
export function normalisasiKodeTiket(mentah: unknown): string | null {
  if (typeof mentah !== "string") return null;
  const bersih = mentah
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, PANJANG_MAKS_KODE_QR);
  return bersih.length > 0 ? bersih : null;
}

/**
 * Menentukan kategori peserta untuk kode uji coba mode contoh:
 * - `CONTOH-MHS-...` -> mahasiswa
 * - `CONTOH-DOSEN-...` -> dosen
 * - selain itu (`CONTOH-...`, `PRATINJAU-...`) -> umum
 */
export function kategoriKodeContoh(kodeAtas: string): Kategori {
  if (kodeAtas.startsWith("CONTOH-MHS-")) return "mahasiswa";
  if (kodeAtas.startsWith("CONTOH-DOSEN-")) return "dosen";
  return "umum";
}
