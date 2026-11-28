import { EMAIL_ADMIN } from "../../content/admin";
import { normalisasiEmail } from "../presensi/kategori";

/**
 * Apakah email ini boleh membuka /admin. Dipanggil di server setelah login
 * Google (belum ada: dikerjakan tim backend di ambilSumber()).
 */
export function bolehAdmin(
  email: string | null | undefined,
  daftar: readonly string[] = EMAIL_ADMIN,
): boolean {
  if (!email) return false;
  const bersih = normalisasiEmail(email);
  return daftar.some((e) => normalisasiEmail(e) === bersih);
}
