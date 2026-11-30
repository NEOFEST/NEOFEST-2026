// Hari festival untuk label tiket presensi.
// Jadwal dari kasub: Day 1 Jumat 4 Des, Day 2 Sabtu 5 Des, Day 3 Jumat 11 Des 2026.
//
// PERLU DICEK: pembagian pekan. Desain Beranda punya dua pekan (Eksplorasi,
// Perayaan); di sini 4-5 Des dianggap Pekan Eksplorasi dan 11 Des Pekan Perayaan.
// Kalau salah, ubah kolom `pekan` saja.
export type HariFestival = {
  /** YYYY-MM-DD (WIB) */
  tanggal: string;
  hariKe: number;
  hari: "Jumat" | "Sabtu";
  pekan: "Eksplorasi" | "Perayaan";
};

export const HARI_FESTIVAL: HariFestival[] = [
  { tanggal: "2026-12-04", hariKe: 1, hari: "Jumat", pekan: "Eksplorasi" },
  { tanggal: "2026-12-05", hariKe: 2, hari: "Sabtu", pekan: "Eksplorasi" },
  { tanggal: "2026-12-11", hariKe: 3, hari: "Jumat", pekan: "Perayaan" },
];
