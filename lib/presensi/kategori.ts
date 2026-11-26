// Menentukan kategori pengunjung dari email akun Google.
//
// Aturan PRD PS-02:
// - Mahasiswa ITERA: @student.itera.ac.id, contoh `rey.126135400@student.itera.ac.id`
//   (nama depan, titik, NIM 9 digit). Mengisi Program Studi.
// - Dosen/Tendik ITERA: @itera.ac.id. Termasuk civitas ITERA, jadi memakai form
//   dan tiket civitas (oranye) seperti mahasiswa.
// - Umum: akun Gmail dan akun lain di luar domain ITERA. Mengisi Asal Domisili/Instansi.

export type Kategori = "mahasiswa" | "dosen" | "umum";

/** Mahasiswa dan dosen/tendik = civitas akademika ITERA. */
export function adalahCivitas(kategori: Kategori): boolean {
  return kategori !== "umum";
}

export type HasilKategori = {
  kategori: Kategori;
  /** NIM dari email mahasiswa bila formatnya `nama.nim@...`. */
  nim?: string;
};

const DOMAIN_MAHASISWA = "student.itera.ac.id";
const DOMAIN_DOSEN = "itera.ac.id";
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
  if (domain === DOMAIN_DOSEN) return { kategori: "dosen" };
  if (domain !== DOMAIN_MAHASISWA) return { kategori: "umum" };

  // Semua akun @student.itera.ac.id dianggap mahasiswa; NIM diambil bila
  // mengikuti format `nama.nim`.
  const cocok = POLA_MAHASISWA.exec(lokal);
  return cocok ? { kategori: "mahasiswa", nim: cocok[1] } : { kategori: "mahasiswa" };
}
