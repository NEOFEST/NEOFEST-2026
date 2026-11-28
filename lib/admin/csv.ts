import { labelJam } from "./festival";
import { kategoriPresensi } from "./ringkasan";
import type { Gerbang, Presensi } from "./tipe";

/**
 * Satu sel CSV. Nilai yang diawali = + - @ (atau tab/CR) diberi tanda kutip
 * tunggal supaya tidak dijalankan sebagai rumus saat dibuka di Excel/Sheets:
 * nama berasal dari akun Google pengunjung, jadi tidak bisa dipercaya.
 */
export function selCsv(nilai: string): string {
  const aman = /^[=+\-@\t\r]/.test(nilai) ? `'${nilai}` : nilai;
  return /[",\n\r]/.test(aman) ? `"${aman.replaceAll('"', '""')}"` : aman;
}

export const LABEL_KATEGORI = {
  mahasiswa: "Mahasiswa ITERA",
  dosen: "Dosen/Tendik ITERA",
  umum: "Umum",
} as const;

/** Urutan tampil kategori di kartu, grafik, filter, dan legenda. */
export const URUTAN_KATEGORI = ["mahasiswa", "dosen", "umum"] as const;

export function presensiKeCsv(presensi: Presensi[], gerbang?: Gerbang[]): string {
  const pakaiGerbang = gerbang !== undefined;
  const namaGerbang = new Map((gerbang ?? []).map((g) => [g.id, g.nama]));
  const header = pakaiGerbang
    ? ["Tanggal", "Jam (WIB)", "Nama", "Email", "Kategori", "Gerbang"]
    : ["Tanggal", "Jam (WIB)", "Nama", "Email", "Kategori"];

  const baris = [
    header,
    ...presensi.map((p) => {
      const dasar = [
        p.tanggal,
        labelJam(p.waktu),
        p.nama,
        p.email,
        LABEL_KATEGORI[kategoriPresensi(p)],
      ];
      return pakaiGerbang
        ? [...dasar, namaGerbang.get(p.gerbangId) ?? p.gerbangId]
        : dasar;
    }),
  ];
  // BOM supaya Excel membaca UTF-8; CRLF sesuai RFC 4180.
  return "\uFEFF" + baris.map((b) => b.map(selCsv).join(",")).join("\r\n") + "\r\n";
}
