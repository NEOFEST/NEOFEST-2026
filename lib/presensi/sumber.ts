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

/**
 * Tiket harian peserta (PS-04): satu akun satu tiket per hari festival.
 * Kehadiran baru TERCATAT saat panitia memindai QR tiket ini di /admin/scan.
 */
export type Kehadiran = {
  /**
   * Isi kode QR di tiket. Dibuat backend: acak/sulit ditebak, unik, dan hanya
   * berlaku untuk `hari` itu (QR berbeda tiap hari).
   */
  kode: string;
  /** Waktu tiket dibuat, ISO 8601. */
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
   * Tiket hari ini: dibuat bila belum ada, atau kembalikan yang sudah ada.
   * Peserta tidak memindai QR apa pun; panitia yang memindai QR tiket peserta.
   * Lempar GalatPresensi("bukan-hari-festival") di luar hari festival (WIB).
   */
  tiketHariIni(akun: Akun): Promise<Kehadiran>;
}

/**
 * Sumber data yang dipakai halaman. BELUM ADA: diisi tim backend dengan
 * implementasi Supabase (login Google + tabel users/attendances). Selama null,
 * tombol login hanya menampilkan pesan "belum aktif".
 */
export const sumberPresensi: SumberPresensi | null = null;
