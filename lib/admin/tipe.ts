import type { Kategori } from "../presensi/kategori";

// Bentuk data dashboard admin. Nanti dipetakan dari tabel Supabase
// (kode_qr, presensi + profil); komponen hanya mengenal tipe ini.
// Presensi hanya di satu titik scan (tanpa gerbang): satu kode QR per hari festival.

/** Tanggal kalender WIB, format YYYY-MM-DD. */
export type Tanggal = string;

export type KodeQr = {
  id: string;
  tanggal: Tanggal;
  /** Rahasia: jangan ditampilkan di luar halaman admin. */
  token: string;
  /** ISO 8601 */
  berlakuMulai: string;
  /** ISO 8601 */
  berlakuSampai: string;
  aktif: boolean;
};

export type Presensi = {
  id: string;
  nama: string;
  email: string;
  tanggal: Tanggal;
  /** Waktu tercatat, ISO 8601 */
  waktu: string;
};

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

export interface SumberData {
  /** "contoh" = data buatan untuk pengembangan, bukan data pengunjung. */
  readonly jenis: "contoh" | "supabase";
  /** Semua presensi yang cocok dengan filter, urut terbaru dulu. */
  daftarPresensi(filter?: FilterPresensi): Promise<Presensi[]>;
  /** Satu kode QR per hari festival (satu titik scan). */
  daftarKodeQr(): Promise<KodeQr[]>;
  daftarKeterlibatan(): Promise<Keterlibatan[]>;
}
