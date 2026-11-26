// PRATINJAU, HANYA saat `npm run dev`: buka /presensi?pratinjau=mahasiswa
// (atau dosen / umum), lalu tekan "Login Dengan Google" untuk melihat form dan
// tiket beserta animasinya tanpa backend. Tidak menyimpan apa pun dan tidak
// aktif di build produksi (process.env.NODE_ENV dikunci saat build).
import { HARI_FESTIVAL } from "../../content/festival";
import { cariHariFestival, tanggalWib } from "./hari";
import type { SumberPresensi } from "./sumber";

const AKUN = {
  mahasiswa: { email: "rey.126135400@student.itera.ac.id", nama: "Rey Pratinjau" },
  dosen: { email: "budi.pratinjau@itera.ac.id", nama: "Budi Pratinjau" },
  umum: { email: "pengunjung.pratinjau@gmail.com", nama: "Pengunjung Pratinjau" },
} as const;

export function sumberPratinjau(): SumberPresensi | null {
  if (process.env.NODE_ENV !== "development") return null;
  const jenis = new URLSearchParams(window.location.search).get("pratinjau");
  if (jenis !== "mahasiswa" && jenis !== "dosen" && jenis !== "umum") return null;
  return {
    async masukGoogle() {
      return AKUN[jenis];
    },
    async ambilProfil() {
      return null; // selalu tampilkan form supaya animasinya terlihat
    },
    async simpanProfil() {},
    async catatKehadiran() {
      const sekarang = new Date();
      return {
        kode: `PRATINJAU-${sekarang.getTime()}`,
        waktu: sekarang.toISOString(),
        hari: cariHariFestival(tanggalWib(sekarang)) ?? HARI_FESTIVAL[0],
      };
    },
  };
}
