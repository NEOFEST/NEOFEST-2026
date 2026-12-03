// Sumber data dashboard admin yang terhubung ke Supabase.
import { buatClientServer } from "../../supabase/server";
import { tanggalWib } from "../festival";
import { validasiEmailAdmin } from "../izin";
import { saringPresensi } from "../ringkasan";
import type {
  Admin,
  FilterPresensi,
  HasilScan,
  HasilTambahAdmin,
  Keterlibatan,
  Presensi,
  SumberData,
} from "../tipe";

const KETERLIBATAN_DEFAULT: Keterlibatan[] = [
  { jenis: "prodi", terlibat: 34, total: 40 },
  { jenis: "ukm", terlibat: 21, total: 30 },
  { jenis: "komunitas", terlibat: 9, total: 15 },
];

type BarisAdminRpc = {
  email: string;
  nama?: string | null;
  sumber?: string | null;
  dibuat_pada?: string | null;
};

type ResponsTambahAdminRpc = {
  status?: string;
  email?: string | null;
  nama?: string | null;
  sumber?: string | null;
  dibuat_pada?: string | null;
};

type BarisProfilJoin = {
  nama: string | null;
  email: string;
};

type BarisPresensiDb = {
  id: number | string;
  hari: string;
  waktu: string;
  profil: BarisProfilJoin | BarisProfilJoin[] | null;
};

type HasilQuery = PromiseLike<{ data: unknown; error: unknown }>;

export interface ClientSupabaseAdmin {
  from(tabel: string): {
    select(kolom: string): {
      order(kolom: string, opsi: { ascending: boolean }): HasilQuery;
    };
  };
  rpc(nama: string, parameter?: Record<string, unknown>): HasilQuery;
}

export function petakanBarisAdmin(baris: BarisAdminRpc): Admin {
  const namaBersih = baris.nama?.trim();
  return {
    email: baris.email,
    nama: namaBersih ? namaBersih : undefined,
    sumber: baris.sumber === "bawaan" ? "bawaan" : "tambahan",
    ditambahkanPada: baris.dibuat_pada ?? undefined,
  };
}

export function petakanHasilTambahAdmin(data: unknown): HasilTambahAdmin {
  const hasil = (data ?? {}) as ResponsTambahAdminRpc;
  if (hasil.status === "email-tidak-valid") {
    return { status: "email-tidak-valid" };
  }
  if ((hasil.status === "berhasil" || hasil.status === "sudah-ada") && typeof hasil.email === "string") {
    return {
      status: hasil.status,
      admin: petakanBarisAdmin({
        email: hasil.email,
        nama: hasil.nama,
        sumber: hasil.sumber,
        dibuat_pada: hasil.dibuat_pada,
      }),
    };
  }
  throw new Error("Respons RPC tambah_admin tidak dikenal");
}

export function buatSumberSupabase(
  buatClient: () => Promise<ClientSupabaseAdmin>,
): SumberData {
  return {
    jenis: "supabase",

    async daftarPresensi(filter?: FilterPresensi): Promise<Presensi[]> {
      const supabase = await buatClient();
      const { data, error } = await supabase
        .from("presensi")
        .select("id, hari, waktu, profil ( nama, email )")
        .order("waktu", { ascending: false });

      if (error) {
        console.error("Galat mengambil daftar presensi dari Supabase:", error);
        throw error;
      }

      const gabungan: Presensi[] = ((data as BarisPresensiDb[] | null) ?? []).map((b) => {
        const profil = Array.isArray(b.profil) ? b.profil[0] : b.profil;
        return {
          id: String(b.id),
          nama: profil?.nama ?? profil?.email ?? "Pengunjung",
          email: profil?.email ?? "",
          tanggal: b.hari,
          waktu: b.waktu,
        };
      });

      return saringPresensi(gabungan, filter);
    },

    async catatScan(kode: string): Promise<HasilScan> {
      const supabase = await buatClient();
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

    async daftarKeterlibatan(): Promise<Keterlibatan[]> {
      return KETERLIBATAN_DEFAULT;
    },

    async daftarAdmin(): Promise<Admin[]> {
      const supabase = await buatClient();
      const { data, error } = await supabase.rpc("daftar_admin");

      if (error) {
        console.error("Galat mengambil daftar admin dari Supabase:", error);
        throw error;
      }

      return ((data as BarisAdminRpc[] | null) ?? []).map(petakanBarisAdmin);
    },

    async tambahAdmin(email: string, nama?: string): Promise<HasilTambahAdmin> {
      const bersih = validasiEmailAdmin(email);
      if (!bersih) return { status: "email-tidak-valid" };

      const namaBersih = nama?.trim() || null;
      const supabase = await buatClient();
      const { data, error } = await supabase.rpc("tambah_admin", {
        p_email: bersih,
        p_nama: namaBersih,
      });

      if (error) {
        console.error("Galat menambahkan admin ke Supabase:", error);
        throw error;
      }

      return petakanHasilTambahAdmin(data);
    },
  };
}

export const sumberSupabase: SumberData = buatSumberSupabase(
  buatClientServer as unknown as () => Promise<ClientSupabaseAdmin>,
);
