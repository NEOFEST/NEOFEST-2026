// Kegagalan presensi yang punya tampilan sendiri (LayarGalat.tsx).
// Backend melempar `new GalatPresensi("qr-kedaluwarsa")` dst.; galat lain
// (mis. fetch gagal) dipetakan lewat jenisGalat().
import { HARI_FESTIVAL } from "../../content/festival";

export type KodeGalat =
  /** Halaman dibuka tanpa scan QR dan belum ada presensi hari ini. */
  | "tanpa-qr"
  /** Token QR tidak dikenal (bukan QR resmi / salah ketik). */
  | "qr-tidak-valid"
  /** Token QR milik hari lain atau di luar jam berlakunya. */
  | "qr-kedaluwarsa"
  /** Hari ini bukan hari festival. */
  | "bukan-hari-festival"
  /** Internet putus / server tidak terjangkau. */
  | "jaringan"
  /** Selain di atas. */
  | "umum";

export class GalatPresensi extends Error {
  constructor(public readonly kode: KodeGalat) {
    super(kode);
    this.name = "GalatPresensi";
  }
}

const KODE: readonly KodeGalat[] = ["tanpa-qr", "qr-tidak-valid", "qr-kedaluwarsa", "bukan-hari-festival", "jaringan", "umum"];

export function adalahKodeGalat(v: unknown): v is KodeGalat {
  return typeof v === "string" && (KODE as readonly string[]).includes(v);
}

/** Jenis galat dari apa pun yang dilempar saat login/simpan/catat kehadiran. */
export function jenisGalat(e: unknown, online = typeof navigator === "undefined" || navigator.onLine): KodeGalat {
  if (e instanceof GalatPresensi) return e.kode;
  if (!online) return "jaringan";
  // fetch() yang gagal karena jaringan melempar TypeError ("Failed to fetch", "NetworkError ...", "Load failed").
  if (e instanceof TypeError && /fetch|network|load failed/i.test(e.message)) return "jaringan";
  return "umum";
}

const DAFTAR_HARI = HARI_FESTIVAL.map((h) => `Day ${h.hariKe} (${h.hari}, ${Number(h.tanggal.slice(8))} Desember)`).join(", ");

/** Teks layar galat. `ulang` = tombolnya mengulang langkah terakhir (bukan kembali ke awal). */
export const PESAN_GALAT: Record<KodeGalat, { judul: string; pesan: string; ulang: boolean }> = {
  "tanpa-qr": {
    judul: "Scan QR dulu!",
    pesan: "Presensi hanya bisa di lokasi. Pindai kode QR di meja presensi NEOFEST pakai kamera HP, lalu login lagi.",
    ulang: false,
  },
  "qr-tidak-valid": {
    judul: "QR tidak dikenal",
    pesan: "Kode QR ini bukan QR presensi NEOFEST. Pastikan kamu memindai QR yang ada di meja presensi.",
    ulang: false,
  },
  "qr-kedaluwarsa": {
    judul: "QR sudah lewat",
    pesan: "Kode QR ini untuk hari lain atau jam berlakunya sudah habis. Pindai QR hari ini di meja presensi.",
    ulang: false,
  },
  "bukan-hari-festival": {
    judul: "Belum waktunya",
    pesan: `Presensi dibuka saat hari festival: ${DAFTAR_HARI} 2026. Sampai jumpa di sana!`,
    ulang: false,
  },
  jaringan: {
    judul: "Internet putus",
    pesan: "Koneksi internetmu terputus. Periksa sinyal atau Wi-Fi, lalu coba lagi.",
    ulang: true,
  },
  umum: {
    judul: "Ada kendala",
    pesan: "Presensi belum berhasil. Coba lagi sebentar lagi; kalau masih gagal, minta bantuan panitia di meja presensi.",
    ulang: true,
  },
};
