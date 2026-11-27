// PRATINJAU, HANYA saat `npm run dev` (mati otomatis di build produksi karena
// process.env.NODE_ENV dikunci saat build). Tidak menyimpan apa pun.
//
//   /presensi?pratinjau=mahasiswa | dosen | umum
//       alur penuh: tekan "Login Dengan Google" → form → tiket, tanpa backend
//   /presensi?pratinjau=form-mahasiswa | form-dosen | form-umum
//       langsung ke form data satu kali (tombol Simpan lanjut ke tiket)
//   /presensi?pratinjau=tiket-mahasiswa | tiket-dosen | tiket-umum | tiket-panjang
//       langsung ke tiket (+ petunjuk & tombol Keluar); "panjang" = nama/email panjang
//   /presensi?pratinjau=galat-bukan-hari-festival | galat-jaringan | galat-umum
//       layar galat
import { HARI_FESTIVAL } from "../../content/festival";
import { PRODI_ITERA, UNIT_NON_PRODI } from "../../content/prodi";
import { adalahKodeGalat, type KodeGalat } from "./galat";
import { cariHariFestival, tanggalWib } from "./hari";
import type { Akun, Kehadiran, Profil, SumberPresensi } from "./sumber";

const AKUN = {
  mahasiswa: { email: "rey.126135400@student.itera.ac.id", nama: "Rey Pratinjau" },
  dosen: { email: "budi.pratinjau@itera.ac.id", nama: "Budi Pratinjau" },
  umum: { email: "pengunjung.pratinjau@gmail.com", nama: "Pengunjung Pratinjau" },
  panjang: {
    email: "muhammad.rizky.ananda.122140999@student.itera.ac.id",
    nama: "Muhammad Rizky Ananda Pratama Saputra Wijaya",
  },
} as const;

type Jenis = keyof typeof AKUN;

const PROFIL: Record<Jenis, Omit<Profil, "email">> = {
  mahasiswa: { kategori: "mahasiswa", prodi: PRODI_ITERA[0] },
  dosen: { kategori: "dosen", prodi: UNIT_NON_PRODI },
  umum: { kategori: "umum", asal: "Bandar Lampung" },
  panjang: { kategori: "mahasiswa", prodi: PRODI_ITERA[0] },
};

function param(): string | null {
  if (process.env.NODE_ENV !== "development") return null;
  return new URLSearchParams(window.location.search).get("pratinjau");
}

function kehadiranContoh(): Kehadiran {
  const sekarang = new Date();
  return {
    kode: `PRATINJAU-${sekarang.getTime()}`,
    waktu: sekarang.toISOString(),
    hari: cariHariFestival(tanggalWib(sekarang)) ?? HARI_FESTIVAL[0],
  };
}

/** Sumber data tiruan untuk ?pratinjau=mahasiswa|dosen|umum dan form-*. */
export function sumberPratinjau(): SumberPresensi | null {
  const jenis = param()?.replace(/^form-/, "");
  if (jenis !== "mahasiswa" && jenis !== "dosen" && jenis !== "umum") return null;
  return {
    async masukGoogle() {
      return AKUN[jenis];
    },
    async ambilProfil() {
      return null; // selalu tampilkan form supaya terlihat
    },
    async simpanProfil() {},
    async tiketHariIni() {
      return kehadiranContoh();
    },
  };
}

export type LayarPratinjau =
  | { layar: "form"; akun: Akun }
  | { layar: "tiket"; akun: Akun; profil: Profil; kehadiran: Kehadiran }
  | { layar: "galat"; kode: KodeGalat };

/** Layar yang langsung dibuka dari ?pratinjau=form-*, tiket-*, galat-*. */
export function layarPratinjau(): LayarPratinjau | null {
  const m = param()?.match(/^(form|tiket|galat)-(.+)$/);
  if (!m) return null;
  const [, layar, isi] = m;
  if (layar === "galat") return adalahKodeGalat(isi) ? { layar, kode: isi } : null;
  if (!(isi in AKUN) || (layar === "form" && isi === "panjang")) return null;
  const akun = AKUN[isi as Jenis];
  if (layar === "form") return { layar, akun };
  return { layar: "tiket", akun, profil: { email: akun.email, ...PROFIL[isi as Jenis] }, kehadiran: kehadiranContoh() };
}
