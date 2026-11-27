// Antarmuka data presensi untuk tampilan. Tampilan hanya mengenal tipe di sini,
// jadi tim backend tinggal membuat implementasi "supabase" (login Google asli,
// tabel users/attendances) tanpa mengubah komponen.
//
// Tampilan login, form, dan tiket sudah jadi; tinggal disambungkan lewat
// `sumberPresensi` di bawah.
import type { HariFestival } from "../../content/festival";
import type { Kategori } from "./kategori";

export type Akun = {
  email: string;
  /** Nama dari akun Google. */
  nama: string;
};

export type Profil = {
  email: string;
  kategori: Kategori;
  /** Diisi civitas ITERA (mahasiswa dan dosen/tendik). */
  prodi?: string;
  /** Diisi pengunjung umum. */
  asal?: string;
};

/** Satu presensi = satu akun per hari festival (PS-04). */
export type Kehadiran = {
  /** Isi kode QR di tiket. Nanti dibuat backend (mis. id baris attendances). */
  kode: string;
  /** Waktu tercatat, ISO 8601. */
  waktu: string;
  hari: HariFestival;
};

export interface SumberPresensi {
  /** Login dengan akun Google. null bila pengguna membatalkan. */
  masukGoogle(): Promise<Akun | null>;
  /** Profil yang sudah pernah diisi, atau null untuk pengguna baru. */
  ambilProfil(email: string): Promise<Profil | null>;
  simpanProfil(profil: Profil): Promise<void>;
  /**
   * Catat kehadiran hari ini; bila sudah tercatat, kembalikan yang lama (PS-04).
   * `kodeQr` = token dari QR presensi (`/presensi?k=...`, lib/admin/qr.ts di
   * branch dashboard). Presensi hanya di satu titik scan dengan satu QR per hari;
   * backend wajib memeriksa token itu (milik hari ini dan masih berlaku) supaya
   * presensi hanya bisa dilakukan di lokasi. null bila halaman dibuka tanpa
   * memindai QR.
   */
  catatKehadiran(akun: Akun, kodeQr: string | null): Promise<Kehadiran>;
}

/**
 * Sumber data yang dipakai halaman. BELUM ADA: diisi tim backend dengan
 * implementasi Supabase (login Google + tabel users/attendances). Selama null,
 * tombol login hanya menampilkan pesan "belum aktif".
 */
export const sumberPresensi: SumberPresensi | null = null;
