import { EMAIL_ADMIN } from "../../content/admin";
import { normalisasiEmail } from "../presensi/kategori";

export type HasilAksesAdmin =
  | { diizinkan: true; email: string }
  | { diizinkan: false; alasan: "belum-masuk" | "bukan-admin" };

/**
 * Gabungan daftar email admin bawaan (`content/admin.ts`) dengan tambahan
 * opsional dari environment variable `ADMIN_EMAILS` (dipisahkan koma),
 * supaya panitia bisa menambah akun staf tanpa mengubah kode.
 */
export function ambilDaftarEmailAdmin(tambahanEnv = process.env.ADMIN_EMAILS): string[] {
  const ekstra = (tambahanEnv ?? "")
    .split(",")
    .map((e) => normalisasiEmail(e))
    .filter(Boolean);
  return [...new Set([...EMAIL_ADMIN.map(normalisasiEmail), ...ekstra])];
}

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Normalisasi dan validasi format email admin; mengembalikan `null` bila tidak valid. */
export function validasiEmailAdmin(email: string | null | undefined): string | null {
  if (!email) return null;
  const bersih = normalisasiEmail(email);
  if (!bersih || !POLA_EMAIL.test(bersih)) return null;
  return bersih;
}

/**
 * Apakah email ini boleh membuka /admin. Dipanggil di server setelah login
 * Google (belum aktif: dipersiapkan untuk `ambilSumber()` & `ambilSumberAksi()`).
 */
export function bolehAdmin(
  email: string | null | undefined,
  daftar: readonly string[] = ambilDaftarEmailAdmin(),
): boolean {
  if (!email) return false;
  const bersih = normalisasiEmail(email);
  if (!bersih) return false;
  return daftar.some((e) => normalisasiEmail(e) === bersih);
}

/**
 * Evaluasi akses admin yang memberi alasan penolakan jelas untuk HTTP 401 vs 403.
 */
export function cekAksesAdmin(
  email: string | null | undefined,
  daftar: readonly string[] = ambilDaftarEmailAdmin(),
): HasilAksesAdmin {
  const bersih = email ? normalisasiEmail(email) : "";
  if (!bersih) return { diizinkan: false, alasan: "belum-masuk" };
  if (!bolehAdmin(bersih, daftar)) return { diizinkan: false, alasan: "bukan-admin" };
  return { diizinkan: true, email: bersih };
}
