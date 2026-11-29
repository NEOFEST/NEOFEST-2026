// Tiket terakhir disimpan di perangkat (localStorage) supaya pengunjung yang
// menutup tab bisa membuka tiketnya lagi tanpa scan ulang. Hanya berlaku di
// hari yang sama (WIB); besoknya harus presensi lagi. Tidak ada data rahasia:
// isinya sama dengan yang tampil di tiket.
import { tanggalWib } from "./hari";
import type { Akun, Kehadiran, Profil } from "./sumber";

const KUNCI = "neofest-presensi-tiket";

export type TiketTersimpan = { akun: Akun; profil: Profil; kehadiran: Kehadiran };

/** Isi simpanan yang masih berlaku hari ini, atau null. */
export function bacaTiket(teks: string | null, sekarang = new Date()): TiketTersimpan | null {
  if (!teks) return null;
  try {
    const t = JSON.parse(teks) as Partial<TiketTersimpan>;
    const ok =
      typeof t?.akun?.email === "string" &&
      typeof t.akun.nama === "string" &&
      typeof t.profil?.kategori === "string" &&
      typeof t.kehadiran?.kode === "string" &&
      typeof t.kehadiran.hari?.tanggal === "string";
    if (!ok) return null;
    return t.kehadiran!.hari.tanggal === tanggalWib(sekarang) ? (t as TiketTersimpan) : null;
  } catch {
    return null;
  }
}

// localStorage bisa melempar (mode privat, penyimpanan diblokir): abaikan saja.
export function ambilTiket(): TiketTersimpan | null {
  try {
    return bacaTiket(localStorage.getItem(KUNCI));
  } catch {
    return null;
  }
}

export function simpanTiket(t: TiketTersimpan) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(t));
  } catch {}
}

export function hapusTiket() {
  try {
    localStorage.removeItem(KUNCI);
  } catch {}
}
