// Layanan backend presensi dan tiket terhubung ke Supabase.
import { buatClientBrowser } from "../supabase/client";
import { GalatPresensi } from "./galat";
import { cariHariFestival, tanggalWib } from "./hari";
import { normalisasiEmail, tentukanKategori } from "./kategori";
import type { Akun, Kehadiran, Profil, SumberPresensi } from "./sumber";

/**
 * Menghasilkan string acak alfanumerik untuk kode tiket unik.
 * Menggunakan Web Crypto API yang aman.
 */
export function acakHex(panjang = 16): string {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(Math.ceil(panjang / 2));
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, panjang)
      .toUpperCase();
  }
  // Fallback cadangan bila Web Crypto tidak tersedia
  return Math.random().toString(36).slice(2, 2 + panjang).toUpperCase();
}

/**
 * Membuat format kode QR tiket harian yang unik dan sulit ditebak:
 * Format: `NF26-<YYYYMMDD>-<TOKEN_ACAK_16>`
 * Contoh: `NF26-20261204-7F8A1B2C3D4E5F6A`
 */
export function buatKodeTiket(tanggal: string, tokenAcak?: string): string {
  const tglRingkas = tanggal.replace(/-/g, "");
  const token = tokenAcak ?? acakHex(16);
  return `NF26-${tglRingkas}-${token}`;
}

/**
 * Mengambil profil pengunjung dari database Supabase.
 * Mengembalikan null jika pengunjung baru (belum memilih kategori/prodi/asal).
 */
export async function ambilProfilSupabase(email: string): Promise<Profil | null> {
  const supabase = buatClientBrowser();
  const {
    data: { user },
    error: galatUser,
  } = await supabase.auth.getUser();

  if (galatUser) {
    console.error("Galat membaca sesi pengguna Supabase:", galatUser);
    throw galatUser;
  }

  const emailBersih = normalisasiEmail(email);
  const query = supabase.from("profil").select("email, kategori, prodi, asal");
  const { data, error } = user
    ? await query.eq("id", user.id).maybeSingle()
    : await query.ilike("email", emailBersih).maybeSingle();

  if (error) {
    console.error("Galat saat mengambil profil Supabase:", error);
    throw error;
  }

  if (!data || !data.kategori) {
    return null;
  }

  return {
    email: normalisasiEmail(data.email ?? emailBersih),
    kategori: data.kategori,
    prodi: data.prodi ?? undefined,
    asal: data.asal ?? undefined,
  };
}

/**
 * Menyimpan profil pengunjung (kategori, prodi, atau asal) ke database.
 * Memanggil fungsi RPC `simpan_profil_pengunjung` yang aman.
 */
export async function simpanProfilSupabase(profil: Profil): Promise<void> {
  const { kategori: kategoriValid } = tentukanKategori(profil.email);
  const supabase = buatClientBrowser();
  const { error } = await supabase.rpc("simpan_profil_pengunjung", {
    p_kategori: kategoriValid,
    p_prodi: profil.prodi ?? null,
    p_asal: profil.asal ?? null,
  });

  if (error) {
    console.error("Galat saat menyimpan profil Supabase:", error);
    throw error;
  }
}

/**
 * Mengambil tiket hari ini jika sudah pernah dibuat, atau membuat baru secara atomik.
 * Melempar GalatPresensi("bukan-hari-festival") jika sekarang di luar hari festival (WIB).
 */
export async function ambilAtauBuatTiketSupabase(
  _akun: Akun,
  sekarang = new Date(),
): Promise<Kehadiran> {
  const tanggal = tanggalWib(sekarang);
  const hariFestival = cariHariFestival(tanggal);

  if (!hariFestival) {
    throw new GalatPresensi("bukan-hari-festival");
  }

  const supabase = buatClientBrowser();
  const kodeBaru = buatKodeTiket(hariFestival.tanggal);

  const { data, error } = await supabase.rpc("ambil_atau_buat_tiket", {
    p_hari: hariFestival.tanggal,
    p_kode_baru: kodeBaru,
  });

  if (error) {
    console.error("Galat saat membuat/mengambil tiket Supabase:", error);
    throw error;
  }

  const tiket = Array.isArray(data) ? data[0] : data;
  if (!tiket || !tiket.kode) {
    throw new Error("Gagal menerima tiket dari server");
  }

  return {
    kode: tiket.kode,
    waktu: tiket.dibuat_pada,
    hari: hariFestival,
  };
}

/**
 * Mengambil akun yang sedang login di Supabase (jika ada).
 */
export async function ambilAkunAktifSupabase(): Promise<Akun | null> {
  const supabase = buatClientBrowser();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user || !user.email) return null;

  const nama =
    (user.user_metadata?.full_name as string) ??
    (user.user_metadata?.name as string) ??
    user.email.split("@")[0];

  return {
    email: normalisasiEmail(user.email),
    nama,
  };
}

/**
 * Keluar dari sesi Supabase yang aktif.
 */
export async function keluarSupabase(): Promise<void> {
  const supabase = buatClientBrowser();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Galat saat keluar dari sesi Supabase:", error);
  }
}

/**
 * Implementasi SumberPresensi berbasis Supabase untuk frontend.
 */
export const sumberSupabase: SumberPresensi = {
  async masukGoogle() {
    const supabase = buatClientBrowser();
    const callback = new URL("/auth/callback", window.location.origin);
    callback.searchParams.set("next", "/presensi");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callback.toString(),
      },
    });

    if (error) {
      console.error("Galat login Google Supabase:", error);
      throw error;
    }

    // Browser akan diarahkan ke halaman login Google oleh Supabase.
    return null;
  },

  async ambilAkunAktif() {
    return ambilAkunAktifSupabase();
  },

  async keluar() {
    return keluarSupabase();
  },

  async ambilProfil(email: string) {
    return ambilProfilSupabase(email);
  },

  async simpanProfil(profil: Profil) {
    return simpanProfilSupabase(profil);
  },

  async tiketHariIni(akun: Akun) {
    return ambilAtauBuatTiketSupabase(akun);
  },
};
