// Bentuk data dashboard admin. Nanti dipetakan dari tabel Supabase
// (gerbang/tiket harian, kode_qr, presensi + profil); komponen hanya mengenal tipe ini.

/** Tanggal kalender WIB, format YYYY-MM-DD. */
export type Tanggal = string;

/** Kategori pengunjung sesuai PRD PS-02. */
export type KategoriAdmin = "mahasiswa" | "dosen" | "umum";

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
  gerbangId?: string;
  /** Dihitung dari email (mahasiswa/dosen/umum), bukan kolom tersimpan. */
  kategori?: KategoriAdmin;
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
  /** Catat kehadiran dari isi QR tiket peserta (satu kali per peserta per hari). */
  catatScan(kode: string): Promise<HasilScan>;
  daftarKeterlibatan(): Promise<Keterlibatan[]>;
}
