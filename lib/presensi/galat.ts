// Kegagalan presensi yang punya tampilan sendiri (LayarGalat.tsx).
// Backend melempar `new GalatPresensi("bukan-hari-festival")`; galat lain
// (mis. fetch gagal) dipetakan lewat jenisGalat().
import { HARI_FESTIVAL } from "../../content/festival";

export type KodeGalat =
  /** Hari ini bukan hari festival (tiket hanya dibuat di hari festival). */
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

const KODE: readonly KodeGalat[] = ["bukan-hari-festival", "jaringan", "umum"];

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
  "bukan-hari-festival": {
    judul: "Belum waktunya",
    pesan: `Tiket presensi bisa dibuat saat hari festival: ${DAFTAR_HARI} 2026. Sampai jumpa di sana!`,
    ulang: false,
  },
  jaringan: {
    judul: "Internet putus",
    pesan: "Koneksi internetmu terputus. Periksa sinyal atau Wi-Fi, lalu coba lagi.",
    ulang: true,
  },
  umum: {
    judul: "Ada kendala",
    pesan: "Tiket belum berhasil dibuat. Coba lagi sebentar lagi; kalau masih gagal, minta bantuan panitia di meja presensi.",
    ulang: true,
  },
};
