// Antarmuka data presensi untuk tampilan. Tampilan hanya mengenal tipe di sini,
// jadi tim backend tinggal membuat implementasi "supabase" (login Google asli,
// tabel users/attendances) tanpa mengubah komponen.
//
// Tampilan login, form, dan tiket sudah jadi; tinggal disambungkan lewat
// `sumberPresensi` di bawah.
import type { HariFestival } from "../../content/festival";
import { supabaseTerkonfigurasi } from "../supabase/konfigurasi";
import type { Kategori } from "./kategori";
import { sumberSupabase } from "./layanan";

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
  /** Login dengan akun Google. null bila pengguna membatalkan atau dialihkan via OAuth. */
  masukGoogle(): Promise<Akun | null>;
  /** Mengambil akun yang sedang login di sesi aktif. */
  ambilAkunAktif?(): Promise<Akun | null>;
  /** Keluar dari sesi login aktif. */
  keluar?(): Promise<void>;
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
 * Sumber data yang dipakai halaman. Menggunakan Supabase jika env terisi.
 */
export const sumberPresensi: SumberPresensi | null = supabaseTerkonfigurasi()
  ? sumberSupabase
  : null;
