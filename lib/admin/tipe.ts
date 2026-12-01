import type { Kategori } from "../presensi/kategori";

// Bentuk data dashboard admin. Nanti dipetakan dari tabel Supabase
// (tiket harian + presensi + profil); komponen hanya mengenal tipe ini.
// Satu titik presensi: peserta membuat QR tiket harian di /presensi, panitia
// memindainya di /admin/scan, dan saat itulah satu baris Presensi tercatat.

/** Tanggal kalender WIB, format YYYY-MM-DD. */
export type Tanggal = string;

export type Presensi = {
  id: string;
  nama: string;
  email: string;
  tanggal: Tanggal;
  /** Waktu tercatat, ISO 8601 */
  waktu: string;
};

/** Hasil memindai QR tiket peserta di /admin/scan. */
export type HasilScan =
  /** Tercatat sekarang. */
  | { status: "berhasil"; presensi: Presensi }
  /** Tiket ini sudah dipindai hari ini; `presensi` = catatan pertama. */
  | { status: "sudah"; presensi: Presensi }
  /** Tiket milik hari festival lain (QR berbeda tiap hari). */
  | { status: "hari-lain"; tanggal: Tanggal }
  /** Bukan QR tiket NEOFEST / tidak dikenal. */
  | { status: "tidak-valid" };

export type FilterPresensi = {
  tanggal?: Tanggal;
  /** Dihitung dari email (lib/presensi/kategori), bukan kolom tersimpan. */
  kategori?: Kategori;
  /** Dicocokkan ke nama atau email, tanpa beda huruf besar/kecil. */
  cari?: string;
};

/**
 * PRD AD-01: keterlibatan elemen kampus di Pameran Ekosistem Kampus (Expo Prodi,
 * Expo UKM, Expo Komunitas), target 80% masing-masing. Datanya dari pendaftaran
 * booth (halaman Registrasi), bukan dari presensi pengunjung.
 */
export type Keterlibatan = {
  jenis: "prodi" | "ukm" | "komunitas";
  /** Jumlah yang ikut terlibat (mis. mendaftarkan booth). */
  terlibat: number;
  /** Jumlah seluruhnya di ITERA. */
  total: number;
};

export type Admin = {
  email: string;
  nama?: string;
  /** "bawaan" = dari konfigurasi bawaan, "tambahan" = ditambahkan lewat dashboard. */
  sumber: "bawaan" | "tambahan";
  /** Waktu ditambahkan, ISO 8601. */
  ditambahkanPada?: string;
};

/** Hasil menambah akun admin di /admin/kelola-admin. */
export type HasilTambahAdmin =
  | { status: "berhasil"; admin: Admin }
  | { status: "sudah-ada"; admin: Admin }
  | { status: "email-tidak-valid" };

export interface SumberData {
  /** "contoh" = data buatan untuk pengembangan, bukan data pengunjung. */
  readonly jenis: "contoh" | "supabase";
  /** Semua presensi yang cocok dengan filter, urut terbaru dulu. */
  daftarPresensi(filter?: FilterPresensi): Promise<Presensi[]>;
  /** Catat kehadiran dari isi QR tiket peserta (satu kali per peserta per hari). */
  catatScan(kode: string): Promise<HasilScan>;
  daftarKeterlibatan(): Promise<Keterlibatan[]>;
  /** Daftar email admin yang diizinkan mengakses dashboard. */
  daftarAdmin?(): Promise<Admin[]>;
  /** Tambah akun admin baru lewat dashboard. */
  tambahAdmin?(email: string, nama?: string): Promise<HasilTambahAdmin>;
}
