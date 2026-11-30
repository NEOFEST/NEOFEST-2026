import type { Tanggal } from "./tipe";

export const ZONA_WAKTU = "Asia/Jakarta";

/** Hari festival NEOFEST 2026 (README: 4, 5, dan 11 Desember 2026). */
export const HARI_FESTIVAL: readonly Tanggal[] = [
  "2026-12-04",
  "2026-12-05",
  "2026-12-11",
];

/** PRD AD-01: target kehadiran mahasiswa ITERA (pengunjung unik). */
export const TARGET_MAHASISWA = 1000;

/** PRD AD-01: target keterlibatan Prodi, UKM, dan Komunitas (persen). */
export const TARGET_KETERLIBATAN = 80;

/** "Day 1" untuk 4 Des, "Day 2" untuk 5 Des, dst. (sama dengan tiket presensi). */
export function labelHariKe(tanggal: Tanggal): string {
  const idx = HARI_FESTIVAL.indexOf(tanggal);
  return idx >= 0 ? `Day ${idx + 1}` : "Di luar jadwal";
}

export function adalahHariFestival(nilai: string | undefined): nilai is Tanggal {
  return nilai !== undefined && HARI_FESTIVAL.includes(nilai);
}

/** Tanggal WIB (YYYY-MM-DD) dari sebuah waktu. */
export function tanggalWib(waktu: Date): Tanggal {
  // en-CA memformat sebagai YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_WAKTU,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(waktu);
}

/** Jam WIB (0-23) dari sebuah waktu. */
export function jamWib(waktu: Date): number {
  const jam = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONA_WAKTU,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(waktu);
  return Number(jam);
}

// Tanpa nama hari (revisi): cukup tanggal dan nama bulan, mis. "4 Desember".
const FORMAT_HARI = new Intl.DateTimeFormat("id-ID", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
});

/** "4 Desember" */
export function labelHari(tanggal: Tanggal): string {
  const waktu = new Date(`${tanggal}T00:00:00Z`);
  if (Number.isNaN(waktu.getTime())) return tanggal;
  return FORMAT_HARI.format(waktu);
}

const FORMAT_WAKTU = new Intl.DateTimeFormat("id-ID", {
  timeZone: ZONA_WAKTU,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** "13.05" (WIB) */
export function labelJam(iso: string): string {
  const waktu = new Date(iso);
  if (Number.isNaN(waktu.getTime())) return "--.--";
  return FORMAT_WAKTU.format(waktu);
}
