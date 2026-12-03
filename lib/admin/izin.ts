import { EMAIL_ADMIN } from "../../content/admin";
import { normalisasiEmail } from "../presensi/kategori";

export type HasilAksesAdmin =
  | { diizinkan: true; email: string }
  | { diizinkan: false; alasan: "belum-masuk" | "bukan-admin" };

/**
 * Daftar email panitia tidak ada di repo dan tidak di-environment variable.
 * Sumber kebenarannya adalah tabel `admins` di Supabase yang diisi lewat SQL
 * Editor, lalu dibaca lewat RPC `is_admin()` setelah login Google.
 *
 * Fungsi di sini hanya pembantu murni untuk membandingkan daftar email yang
 * sudah diperoleh server. Bawaan sengaja kosong supaya tidak ada akun yang
 * tidak sengaja terverifikasi hanya karena ada di source code.
 */
export function daftarEmailAdminBawaan(): string[] {
  return EMAIL_ADMIN.map(normalisasiEmail).filter(Boolean);
}

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Normalisasi dan validasi format email admin; mengembalikan `null` bila tidak valid. */
export function validasiEmailAdmin(email: string | null | undefined): string | null {
  if (!email) return null;
  const bersih = normalisasiEmail(email);
  if (!bersih || !POLA_EMAIL.test(bersih)) return null;
  return bersih;
}

export function bolehAdmin(
  email: string | null | undefined,
  daftar: readonly string[] = daftarEmailAdminBawaan(),
): boolean {
  if (!email) return false;
  const bersih = normalisasiEmail(email);
  if (!bersih) return false;
  return daftar.some((e) => normalisasiEmail(e) === bersih);
}

/** Evaluasi akses admin yang memberi alasan penolakan jelas untuk HTTP 401 vs 403. */
export function cekAksesAdmin(
  email: string | null | undefined,
  daftar: readonly string[] = daftarEmailAdminBawaan(),
): HasilAksesAdmin {
  const bersih = email ? normalisasiEmail(email) : "";
  if (!bersih) return { diizinkan: false, alasan: "belum-masuk" };
  if (!bolehAdmin(bersih, daftar)) return { diizinkan: false, alasan: "bukan-admin" };
  return { diizinkan: true, email: bersih };
}
