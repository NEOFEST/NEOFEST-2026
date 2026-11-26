// Menentukan kategori pengunjung dari email akun Google.
//
// Aturan dari tim (PJ presensi):
// - Mahasiswa ITERA: akun kampus, contoh `rey.126135400@student.itera.ac.id`
//   (nama depan, titik, NIM 9 digit). Mereka mengisi Program Studi.
// - Umum: akun Gmail biasa (dan akun lain di luar domain mahasiswa ITERA).
//   Mereka mengisi Asal Domisili/Instansi.
//
// BELUM DIPUTUSKAN: dosen/tendik (@itera.ac.id). Tabel tugas menyebutnya
// kategori sendiri; selama belum ada keputusan, mereka diperlakukan sebagai umum.

export type Kategori = "mahasiswa" | "umum";

export type HasilKategori = {
  kategori: Kategori;
  /** NIM dari email mahasiswa bila formatnya `nama.nim@...`. */
  nim?: string;
};

const DOMAIN_MAHASISWA = "student.itera.ac.id";
const POLA_MAHASISWA = /^[a-z][a-z0-9_-]*\.(\d{9})$/;

export function normalisasiEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function emailValid(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalisasiEmail(email));
}

export function tentukanKategori(email: string): HasilKategori {
  const bersih = normalisasiEmail(email);
  const at = bersih.lastIndexOf("@");
  if (at < 1) return { kategori: "umum" };

  const lokal = bersih.slice(0, at);
  const domain = bersih.slice(at + 1);
  if (domain !== DOMAIN_MAHASISWA) return { kategori: "umum" };

  // Semua akun @student.itera.ac.id dianggap mahasiswa; NIM diambil bila
  // mengikuti format `nama.nim`.
  const cocok = POLA_MAHASISWA.exec(lokal);
  return cocok ? { kategori: "mahasiswa", nim: cocok[1] } : { kategori: "mahasiswa" };
}
