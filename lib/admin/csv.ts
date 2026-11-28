import { labelJam } from "./festival";
import { kategoriPresensi } from "./ringkasan";
import type { FilterPresensi, Presensi, SumberData } from "./tipe";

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

export function presensiKeCsv(presensi: Presensi[]): string {
  const baris = [
    ["Tanggal", "Jam (WIB)", "Nama", "Email", "Kategori"],
    ...presensi.map((p) => [
      p.tanggal,
      labelJam(p.waktu),
      p.nama,
      p.email,
      LABEL_KATEGORI[kategoriPresensi(p)],
    ]),
  ];
  // BOM supaya Excel membaca UTF-8; CRLF sesuai RFC 4180.
  return "﻿" + baris.map((b) => b.map(selCsv).join(",")).join("\r\n") + "\r\n";
}

/** Nama berkas unduhan CSV yang aman dan mencerminkan filter aktif. */
export function namaBerkasCsv(jenis: SumberData["jenis"], filter: FilterPresensi): string {
  const bagian = [
    "presensi-neofest",
    jenis === "contoh" ? "CONTOH" : null,
    filter.tanggal ?? "semua-hari",
    filter.kategori ?? null,
  ]
    .filter((v): v is string => Boolean(v))
    .map((v) => v.replace(/[^a-zA-Z0-9-]/g, ""));
  return `${bagian.join("-")}.csv`;
}
