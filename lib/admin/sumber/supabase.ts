// Sumber data dashboard admin dan scan presensi terhubung ke Supabase.
import { buatClientServer } from "@/lib/supabase/server";
import { tanggalWib } from "../festival";
import { saringPresensi } from "../ringkasan";
import type { HasilScan, Keterlibatan, Presensi, SumberData } from "../tipe";

const KETERLIBATAN_DEFAULT: Keterlibatan[] = [
  { jenis: "prodi", terlibat: 34, total: 40 },
  { jenis: "ukm", terlibat: 21, total: 30 },
  { jenis: "komunitas", terlibat: 9, total: 15 },
];

export const sumberSupabaseAdmin: SumberData = {
  jenis: "supabase",

  async daftarPresensi(filter) {
    const supabase = await buatClientServer();
    const { data, error } = await supabase
      .from("presensi")
      .select(`
        id,
        hari,
        waktu,
        profil (
          nama,
          email
        )
      `)
      .order("waktu", { ascending: false });

    if (error) {
      console.error("Galat mengambil daftar presensi dari Supabase:", error);
      throw error;
    }

    type BarisPresensi = {
      id: number | string;
      hari: string;
      waktu: string;
      profil: { nama: string | null; email: string } | null;
    };

    const gabungan: Presensi[] = ((data as unknown as BarisPresensi[]) ?? []).map((b) => ({
      id: String(b.id),
      nama: b.profil?.nama ?? "Pengunjung",
      email: b.profil?.email ?? "",
      tanggal: b.hari,
      waktu: b.waktu,
    }));

    return saringPresensi(gabungan, filter);
  },

  async catatScan(kode: string): Promise<HasilScan> {
    const supabase = await buatClientServer();
    const hariSekarang = tanggalWib(new Date());

    const { data, error } = await supabase.rpc("scan_tiket_masuk", {
      p_kode: kode,
      p_hari_sekarang: hariSekarang,
      p_gerbang: "Gerbang Utama",
    });

    if (error) {
      console.error("Galat saat memindai tiket via Supabase:", error);
      throw error;
    }

    return data as HasilScan;
  },

  async daftarKeterlibatan() {
    return KETERLIBATAN_DEFAULT;
  },
};
