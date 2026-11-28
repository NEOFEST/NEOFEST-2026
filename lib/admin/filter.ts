import { adalahHariFestival } from "./festival";
import type { FilterPresensi, KategoriAdmin } from "./tipe";

export type ParamUrl = Record<string, string | string[] | undefined>;

function satu(nilai: string | string[] | undefined): string | undefined {
  const v = Array.isArray(nilai) ? nilai[0] : nilai;
  return v?.trim() || undefined;
}

function kategoriDariParam(v: string | undefined): KategoriAdmin | undefined {
  return v === "mahasiswa" || v === "dosen" || v === "umum" ? v : undefined;
}

/** searchParams halaman/URL -> filter. Nilai yang tidak dikenal diabaikan. */
export function filterDariParam(param: ParamUrl): FilterPresensi {
  const tanggal = satu(param.tanggal);
  const hasil: FilterPresensi = {
    tanggal: adalahHariFestival(tanggal) ? tanggal : undefined,
    gerbangId: satu(param.gerbang),
    kategori: kategoriDariParam(satu(param.kategori)),
    cari: satu(param.cari)?.slice(0, 100),
  };
  return hasil;
}

export function filterKeParam(filter: FilterPresensi): URLSearchParams {
  const q = new URLSearchParams();
  if (filter.tanggal) q.set("tanggal", filter.tanggal);
  if (filter.gerbangId) q.set("gerbang", filter.gerbangId);
  if (filter.kategori) q.set("kategori", filter.kategori);
  if (filter.cari) q.set("cari", filter.cari);
  return q;
}

export function halamanDariParam(param: ParamUrl): number {
  const n = Number(satu(param.halaman));
  return Number.isInteger(n) && n > 0 ? n : 1;
}
