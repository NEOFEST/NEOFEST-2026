// DATA CONTOH untuk mengembangkan dashboard sebelum database siap.
// Semua nama dan email di sini buatan: bukan data pengunjung
// asli. Dibuat dari seed tetap supaya hasilnya selalu sama.
import { HARI_FESTIVAL, tanggalWib } from "../festival";
import { daftarEmailAdminBawaan, validasiEmailAdmin } from "../izin";
import { saringPresensi } from "../ringkasan";
import { kategoriKodeContoh, normalisasiKodeTiket } from "../tiket";
import type { Admin, HasilScan, HasilTambahAdmin, Keterlibatan, Presensi, SumberData } from "../tipe";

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
      // ±2/3 mahasiswa ITERA, sebagian kecil dosen/tendik, sisanya umum. NIM
      // berawalan 999 dan nama "contoh.dosen" supaya tidak sama dengan akun asli.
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
        waktu: waktu.toISOString(),
      });
    }
  });
  presensi.sort((a, b) => b.waktu.localeCompare(a.waktu));

  return { presensi };
}

// Angka buatan (termasuk jumlah total). Jumlah prodi, UKM, dan komunitas yang
// sebenarnya diisi panitia/backend dari data pendaftaran booth.
const KETERLIBATAN: Keterlibatan[] = [
  { jenis: "prodi", terlibat: 34, total: 40 },
  { jenis: "ukm", terlibat: 21, total: 30 },
  { jenis: "komunitas", terlibat: 9, total: 15 },
];

// Scan mode contoh: kode berawalan CONTOH- atau PRATINJAU- (tiket pratinjau
// halaman presensi) dianggap tiket hari ini; CONTOH-MHS- dan CONTOH-DOSEN-
// mensimulasikan tiket mahasiswa/dosen ITERA; CONTOH-HARILAIN = tiket hari lain;
// selain itu tidak valid. Tersimpan sementara di memori server dan langsung
// tampil di daftar presensi selama sesi pengembangan berjalan.
const terpindai = new Map<string, Presensi>();

/** Reset hasil scan di memori (dipakai pengujian). */
export function resetScanContoh(): void {
  terpindai.clear();
}

export function scanContoh(kode: string, sekarang = new Date()): HasilScan {
  const bersih = normalisasiKodeTiket(kode);
  if (!bersih) return { status: "tidak-valid" };
  const k = bersih.toUpperCase();
  const tanggal = tanggalWib(sekarang);
  if (k === "CONTOH-HARILAIN") {
    const hariLain = tanggal === HARI_FESTIVAL[0] ? HARI_FESTIVAL[1] : HARI_FESTIVAL[0];
    return { status: "hari-lain", tanggal: hariLain };
  }
  if (!/^(CONTOH|PRATINJAU)-[A-Z0-9-]{1,60}$/.test(k)) return { status: "tidak-valid" };
  const kunci = `${tanggal}|${k}`;
  const lama = terpindai.get(kunci);
  if (lama) return { status: "sudah", presensi: lama };
  const n = terpindai.size + 1;
  const kategori = kategoriKodeContoh(k);
  const presensi: Presensi = {
    id: kunci,
    nama: `${{ mahasiswa: "Mahasiswa", dosen: "Dosen", umum: "Peserta" }[kategori]} Contoh ${n}`,
    email: {
      mahasiswa: `contoh.999${String(900 + n).padStart(6, "0")}@student.itera.ac.id`,
      dosen: `contoh.dosen${String(800 + n).padStart(3, "0")}@itera.ac.id`,
      umum: `peserta.contoh${n}@example.com`,
    }[kategori],
    tanggal,
    waktu: sekarang.toISOString(),
  };
  terpindai.set(kunci, presensi);
  return { status: "berhasil", presensi };
}

const adminTambahan = new Map<string, Admin>();

/** Reset daftar admin tambahan di memori (dipakai pengujian). */
export function resetAdminContoh(): void {
  adminTambahan.clear();
}

export function daftarAdminContoh(): Admin[] {
  const bawaan: Admin[] = daftarEmailAdminBawaan().map((email) => ({
    email,
    sumber: "bawaan",
  }));
  return [...[...adminTambahan.values()].reverse(), ...bawaan];
}

export function tambahAdminContoh(
  email: string,
  nama?: string,
  sekarang = new Date(),
): HasilTambahAdmin {
  const bersih = validasiEmailAdmin(email);
  if (!bersih) return { status: "email-tidak-valid" };

  const bawaan = daftarEmailAdminBawaan();
  if (bawaan.includes(bersih)) {
    return { status: "sudah-ada", admin: { email: bersih, sumber: "bawaan" } };
  }

  const lama = adminTambahan.get(bersih);
  if (lama) return { status: "sudah-ada", admin: lama };

  const namaBersih = nama?.trim();
  const admin: Admin = {
    email: bersih,
    nama: namaBersih ? namaBersih : undefined,
    sumber: "tambahan",
    ditambahkanPada: sekarang.toISOString(),
  };
  adminTambahan.set(bersih, admin);
  return { status: "berhasil", admin };
}

let cache: ReturnType<typeof buatData> | undefined;
const data = () => (cache ??= buatData());

export const sumberContoh: SumberData = {
  jenis: "contoh",
  async daftarPresensi(filter) {
    // Hasil scan sesi ini ditaruh di urutan teratas (terbaru dulu) supaya
    // langsung terlihat di /admin/pengunjung bahkan saat uji coba sebelum
    // tanggal festival (Desember 2026).
    const gabungan =
      terpindai.size === 0
        ? data().presensi
        : [...[...terpindai.values()].reverse(), ...data().presensi];
    return saringPresensi(gabungan, filter);
  },
  async catatScan(kode) {
    return scanContoh(kode);
  },
  async daftarKeterlibatan() {
    return KETERLIBATAN;
  },
  async daftarAdmin() {
    return daftarAdminContoh();
  },
  async tambahAdmin(email, nama) {
    return tambahAdminContoh(email, nama);
  },
};

/** Pratinjau "belum ada presensi" (sebelum festival / database baru). */
export const sumberKosong: SumberData = {
  jenis: "contoh",
  async daftarPresensi() {
    return [];
  },
  async catatScan(kode) {
    return scanContoh(kode);
  },
  async daftarKeterlibatan() {
    return KETERLIBATAN.map((k) => ({ ...k, terlibat: 0 }));
  },
  async daftarAdmin() {
    return [];
  },
  async tambahAdmin(email, nama) {
    return tambahAdminContoh(email, nama);
  },
};
