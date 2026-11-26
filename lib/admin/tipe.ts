import type { Kategori } from "../presensi/kategori";

// Bentuk data dashboard admin. Nanti dipetakan dari tabel Supabase
// (gerbang, kode_qr, presensi + profil); komponen hanya mengenal tipe ini.

/** Tanggal kalender WIB, format YYYY-MM-DD. */
export type Tanggal = string;

export type Gerbang = {
  id: string;
  nama: string;
};

export type KodeQr = {
  id: string;
  gerbangId: string;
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
  gerbangId: string;
  /** Waktu tercatat, ISO 8601 */
  waktu: string;
};

export type FilterPresensi = {
  tanggal?: Tanggal;
  /** Dihitung dari email (lib/presensi/kategori), bukan kolom tersimpan. */
  kategori?: Kategori;
  gerbangId?: string;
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
  daftarGerbang(): Promise<Gerbang[]>;
  /** Semua presensi yang cocok dengan filter, urut terbaru dulu. */
  daftarPresensi(filter?: FilterPresensi): Promise<Presensi[]>;
  daftarKodeQr(): Promise<KodeQr[]>;
  daftarKeterlibatan(): Promise<Keterlibatan[]>;
}
