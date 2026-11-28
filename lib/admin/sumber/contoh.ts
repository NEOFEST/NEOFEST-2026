// DATA CONTOH untuk mengembangkan dashboard sebelum database siap.
// Semua nama, email, gerbang, dan token di sini buatan: bukan data pengunjung
// dan bukan kode QR asli. Dibuat dari seed tetap supaya hasilnya selalu sama.
import { HARI_FESTIVAL, tanggalWib } from "../festival";
import { saringPresensi } from "../ringkasan";
import type { Gerbang, HasilScan, Keterlibatan, KodeQr, Presensi, SumberData } from "../tipe";

function acak(seed: number) {
  // mulberry32
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GERBANG: Gerbang[] = [
  { id: "contoh-a", nama: "Gerbang Contoh A" },
  { id: "contoh-b", nama: "Gerbang Contoh B" },
  { id: "contoh-c", nama: "Gerbang Contoh C" },
];

// Bobot kedatangan per jam (08-21 WIB): ramai pagi menjelang siang dan sore.
const BOBOT_JAM = [3, 6, 9, 8, 5, 4, 5, 7, 9, 8, 6, 4, 3, 2];

function buatData() {
  const r = acak(2026);
  const pilihJam = () => {
    const total = BOBOT_JAM.reduce((a, b) => a + b, 0);
    let x = r() * total;
    for (let i = 0; i < BOBOT_JAM.length; i++) {
      x -= BOBOT_JAM[i];
      if (x < 0) return 8 + i;
    }
    return 21;
  };
  const dua = (n: number) => String(n).padStart(2, "0");

  const jumlahOrang = 900;
  const presensi: Presensi[] = [];
  const jumlahPerHari = [320, 410, 540];

  HARI_FESTIVAL.forEach((tanggal, h) => {
    const sudah = new Set<number>();
    while (sudah.size < jumlahPerHari[h]) {
      const orang = Math.floor(r() * jumlahOrang) + 1;
      if (sudah.has(orang)) continue; // satu presensi per orang per hari
      sudah.add(orang);
      const kode = String(orang).padStart(3, "0");
      const waktu = new Date(
        `${tanggal}T${dua(pilihJam())}:${dua(Math.floor(r() * 60))}:${dua(Math.floor(r() * 60))}+07:00`,
      );
      // ±2/3 mahasiswa ITERA, sebagian kecil dosen/tendik, sisanya umum.
      const jenis = orang <= 600 ? "mahasiswa" : orang <= 680 ? "dosen" : "umum";
      presensi.push({
        id: `${tanggal}-${kode}`,
        nama: `${{ mahasiswa: "Mahasiswa", dosen: "Dosen", umum: "Pengunjung" }[jenis]} Contoh ${kode}`,
        email: {
          mahasiswa: `contoh.999${kode}000@student.itera.ac.id`,
          dosen: `contoh.dosen${kode}@itera.ac.id`,
          umum: `contoh${kode}@example.com`,
        }[jenis],
        tanggal,
        gerbangId: GERBANG[r() < 0.5 ? 0 : r() < 0.6 ? 1 : 2].id,
        waktu: waktu.toISOString(),
      });
    }
  });
  presensi.sort((a, b) => b.waktu.localeCompare(a.waktu));

  const kodeQr: KodeQr[] = HARI_FESTIVAL.flatMap((tanggal) =>
    GERBANG.map((g) => ({
      id: `${tanggal}-${g.id}`,
      gerbangId: g.id,
      tanggal,
      token: `contoh-${Math.floor(r() * 2 ** 32).toString(16).padStart(8, "0")}`,
      berlakuMulai: new Date(`${tanggal}T07:00:00+07:00`).toISOString(),
      berlakuSampai: new Date(`${tanggal}T22:00:00+07:00`).toISOString(),
      aktif: true,
    })),
  );

  return { presensi, kodeQr };
}

// Angka buatan (termasuk jumlah total). Jumlah prodi, UKM, dan komunitas yang
// sebenarnya diisi panitia/backend dari data pendaftaran booth.
const KETERLIBATAN: Keterlibatan[] = [
  { jenis: "prodi", terlibat: 34, total: 40 },
  { jenis: "ukm", terlibat: 21, total: 30 },
  { jenis: "komunitas", terlibat: 9, total: 15 },
];

// Scan mode contoh: kode berawalan CONTOH- atau PRATINJAU- dianggap tiket hari ini;
// CONTOH-HARILAIN = tiket hari lain; selain itu tidak valid.
const terpindai = new Map<string, Presensi>();

export function scanContoh(kode: string, sekarang = new Date()): HasilScan {
  const k = kode.trim().toUpperCase();
  const tanggal = tanggalWib(sekarang);
  if (k === "CONTOH-HARILAIN") return { status: "hari-lain", tanggal: HARI_FESTIVAL[0] };
  if (!/^(CONTOH|PRATINJAU)-[A-Z0-9-]{1,60}$/.test(k)) return { status: "tidak-valid" };
  const kunci = `${tanggal}|${k}`;
  const lama = terpindai.get(kunci);
  if (lama) return { status: "sudah", presensi: lama };
  const n = terpindai.size + 1;
  const presensi: Presensi = {
    id: kunci,
    nama: `Peserta Contoh ${n}`,
    email: `peserta.contoh${n}@example.com`,
    tanggal,
    gerbangId: GERBANG[0].id,
    waktu: sekarang.toISOString(),
  };
  terpindai.set(kunci, presensi);
  return { status: "berhasil", presensi };
}

let cache: ReturnType<typeof buatData> | undefined;
const data = () => (cache ??= buatData());

export const sumberContoh: SumberData = {
  jenis: "contoh",
  async daftarGerbang() {
    return GERBANG;
  },
  async daftarPresensi(filter) {
    return saringPresensi(data().presensi, filter);
  },
  async daftarKodeQr() {
    return data().kodeQr;
  },
  async catatScan(kode) {
    return scanContoh(kode);
  },
  async daftarKeterlibatan() {
    return KETERLIBATAN;
  },
};

/** Pratinjau "belum ada presensi" (sebelum festival / database baru). */
export const sumberKosong: SumberData = {
  jenis: "contoh",
  async daftarGerbang() {
    return GERBANG;
  },
  async daftarPresensi() {
    return [];
  },
  async daftarKodeQr() {
    return [];
  },
  async catatScan(kode) {
    return scanContoh(kode);
  },
  async daftarKeterlibatan() {
    return KETERLIBATAN.map((k) => ({ ...k, terlibat: 0 }));
  },
};
