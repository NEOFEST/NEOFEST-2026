import { HARI_FESTIVAL, jamWib } from "./festival";
import type { FilterPresensi, Gerbang, Presensi, Tanggal } from "./tipe";

export type Ringkasan = {
  total: number;
  pengunjungUnik: number;
  perHari: { tanggal: Tanggal; jumlah: number }[];
  perGerbang: { gerbang: Gerbang; jumlah: number }[];
};

/**
 * Agregasi di memori. Cukup untuk ribuan baris; kalau data membesar,
 * pindahkan ke view/RPC Supabase dengan bentuk keluaran yang sama.
 */
export function hitungRingkasan(
  presensi: Presensi[],
  gerbang: Gerbang[],
): Ringkasan {
  const perHari = new Map<Tanggal, number>(HARI_FESTIVAL.map((t) => [t, 0]));
  const perGerbang = new Map<string, number>(gerbang.map((g) => [g.id, 0]));
  const unik = new Set<string>();

  for (const p of presensi) {
    unik.add(p.email.toLowerCase());
    if (perHari.has(p.tanggal)) perHari.set(p.tanggal, perHari.get(p.tanggal)! + 1);
    if (perGerbang.has(p.gerbangId)) {
      perGerbang.set(p.gerbangId, perGerbang.get(p.gerbangId)! + 1);
    }
  }

  return {
    total: presensi.length,
    pengunjungUnik: unik.size,
    perHari: [...perHari].map(([tanggal, jumlah]) => ({ tanggal, jumlah })),
    perGerbang: gerbang.map((g) => ({ gerbang: g, jumlah: perGerbang.get(g.id)! })),
  };
}

/** Jumlah presensi per jam WIB (0-23) pada satu tanggal. */
export function hitungPerJam(presensi: Presensi[], tanggal: Tanggal): number[] {
  const jam = Array<number>(24).fill(0);
  for (const p of presensi) {
    if (p.tanggal === tanggal) jam[jamWib(new Date(p.waktu))] += 1;
  }
  return jam;
}

/** Rentang jam yang ditampilkan: jam aktif pertama s.d. terakhir, minimal 08-21. */
export function rentangJam(perJam: number[]): [number, number] {
  let awal = 8;
  let akhir = 21;
  perJam.forEach((n, j) => {
    if (n > 0) {
      awal = Math.min(awal, j);
      akhir = Math.max(akhir, j);
    }
  });
  return [awal, akhir];
}

/** Batas atas sumbu dan garis bantu yang rapi (kelipatan 1/2/5), sekitar 4 garis. */
export function skalaRapi(maks: number): { atas: number; garis: number[] } {
  if (maks <= 0) return { atas: 4, garis: [0, 1, 2, 3, 4] };
  const kasar = maks / 4;
  const pangkat = 10 ** Math.floor(Math.log10(kasar));
  const langkah =
    [1, 2, 5, 10].map((k) => k * pangkat).find((l) => l >= kasar) ?? 10 * pangkat;
  const atas = Math.ceil(maks / langkah) * langkah;
  const garis: number[] = [];
  for (let v = 0; v <= atas; v += langkah) garis.push(v);
  return { atas, garis };
}

export function saringPresensi(
  presensi: Presensi[],
  filter: FilterPresensi = {},
): Presensi[] {
  const cari = filter.cari?.trim().toLowerCase();
  return presensi.filter(
    (p) =>
      (!filter.tanggal || p.tanggal === filter.tanggal) &&
      (!filter.gerbangId || p.gerbangId === filter.gerbangId) &&
      (!cari ||
        p.nama.toLowerCase().includes(cari) ||
        p.email.toLowerCase().includes(cari)),
  );
}
