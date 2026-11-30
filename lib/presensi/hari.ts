import { HARI_FESTIVAL, type HariFestival } from "../../content/festival";

/** Tanggal WIB (YYYY-MM-DD) dari sebuah waktu. */
export function tanggalWib(waktu: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(waktu);
}

/** Hari festival untuk tanggal itu, atau undefined bila bukan hari festival. */
export function cariHariFestival(
  tanggal: string,
  daftar: readonly HariFestival[] = HARI_FESTIVAL,
): HariFestival | undefined {
  return daftar.find((h) => h.tanggal !== "" && h.tanggal === tanggal);
}

const FORMAT_TANGGAL = new Intl.DateTimeFormat("id-ID", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function labelPekan(h: HariFestival) {
  return {
    /** "Pekan Eksplorasi" (judul sobekan tiket) */
    pekan: `Pekan ${h.pekan}`,
    /** "Day 1 - Jumat" (label kecil di sobekan) */
    hariKe: `Day ${h.hariKe} - ${h.hari}`,
    /** "Jumat, 4 Desember 2026" (kotak merah di tiket) */
    lengkap: FORMAT_TANGGAL.format(new Date(`${h.tanggal}T00:00:00Z`)),
  };
}
