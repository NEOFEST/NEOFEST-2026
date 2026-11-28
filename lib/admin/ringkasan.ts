import { normalisasiEmail } from "../presensi/kategori";
import { HARI_FESTIVAL, jamWib } from "./festival";
import type { FilterPresensi, Gerbang, KategoriAdmin, Presensi, Tanggal } from "./tipe";

const DOMAIN_MAHASISWA = "student.itera.ac.id";
const DOMAIN_DOSEN = "itera.ac.id";

/**
 * Kategori pengunjung dari email akun Google sesuai PRD PS-02:
 * - @student.itera.ac.id -> "mahasiswa"
 * - @itera.ac.id -> "dosen"
 * - lainnya -> "umum"
 */
export function kategoriPresensi(p: Pick<Presensi, "email">): KategoriAdmin {
  const bersih = normalisasiEmail(p.email);
  const at = bersih.lastIndexOf("@");
  if (at < 1) return "umum";
  const domain = bersih.slice(at + 1);
  if (domain === DOMAIN_MAHASISWA) return "mahasiswa";
  if (domain === DOMAIN_DOSEN) return "dosen";
  return "umum";
}

export type Ringkasan = {
  total: number;
  pengunjungUnik: number;
  /** Pengunjung unik (per email) per kategori, semua hari. */
  perKategori: Record<KategoriAdmin, number>;
  perHari: {
    tanggal: Tanggal;
    jumlah: number;
    mahasiswa: number;
    dosen: number;
    umum: number;
  }[];
  perGerbang: { gerbang: Gerbang; jumlah: number }[];
};

/**
 * Agregasi di memori. Cukup untuk ribuan baris; kalau data membesar,
 * pindahkan ke view/RPC Supabase dengan bentuk keluaran yang sama.
 */
export function hitungRingkasan(
  presensi: Presensi[],
  gerbang: Gerbang[] = [],
): Ringkasan {
  const perHari = new Map(
    HARI_FESTIVAL.map((t) => [t, { jumlah: 0, mahasiswa: 0, dosen: 0, umum: 0 }]),
  );
  const perGerbang = new Map<string, number>(gerbang.map((g) => [g.id, 0]));
  const unik = new Map<string, KategoriAdmin>();

  for (const p of presensi) {
    const kategori = kategoriPresensi(p);
    unik.set(p.email.toLowerCase(), kategori);
    const hari = perHari.get(p.tanggal);
    if (hari) {
      hari.jumlah += 1;
      hari[kategori] += 1;
    }
    if (perGerbang.has(p.gerbangId)) {
      perGerbang.set(p.gerbangId, perGerbang.get(p.gerbangId)! + 1);
    }
  }

  return {
    total: presensi.length,
    pengunjungUnik: unik.size,
    perKategori: {
      mahasiswa: [...unik.values()].filter((k) => k === "mahasiswa").length,
      dosen: [...unik.values()].filter((k) => k === "dosen").length,
      umum: [...unik.values()].filter((k) => k === "umum").length,
    },
    perHari: [...perHari].map(([tanggal, h]) => ({ tanggal, ...h })),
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

/** Seperti hitungPerJam, dipisah per kategori (untuk grafik bertumpuk). */
export function hitungPerJamKategori(
  presensi: Presensi[],
  tanggal: Tanggal,
): Record<KategoriAdmin, number[]> {
  const hasil: Record<KategoriAdmin, number[]> = {
    mahasiswa: Array<number>(24).fill(0),
    dosen: Array<number>(24).fill(0),
    umum: Array<number>(24).fill(0),
  };
  for (const p of presensi) {
    if (p.tanggal === tanggal) {
      hasil[kategoriPresensi(p)][jamWib(new Date(p.waktu))] += 1;
    }
  }
  return hasil;
}

/** Persen keterlibatan dibulatkan ke bawah, supaya 79,9% tidak tampil "80%" lalu dianggap tercapai. */
export function persenKeterlibatan(terlibat: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.floor((terlibat / total) * 100));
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
      (!filter.kategori || kategoriPresensi(p) === filter.kategori) &&
      (!cari ||
        p.nama.toLowerCase().includes(cari) ||
        p.email.toLowerCase().includes(cari)),
  );
}
