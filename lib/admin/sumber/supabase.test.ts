import { describe, expect, it, vi } from "vitest";
import {
  buatSumberSupabase,
  petakanBarisAdmin,
  petakanHasilTambahAdmin,
  type ClientSupabaseAdmin,
} from "./supabase";

function buatMockClient(opsi: {
  rpc?: (nama: string, parameter?: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }>;
  presensi?: { data: unknown; error: unknown };
}): ClientSupabaseAdmin {
  return {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(async () => opsi.presensi ?? { data: [], error: null }),
      })),
    })),
    rpc: vi.fn(async (nama, parameter) => {
      if (opsi.rpc) return opsi.rpc(nama, parameter);
      return { data: null, error: null };
    }),
  };
}

describe("sumberSupabase (kelola admin)", () => {
  it("memetakan baris admin dari RPC daftar_admin", async () => {
    const client = buatMockClient({
      rpc: async (nama) => {
        expect(nama).toBe("daftar_admin");
        return {
          data: [
            {
              email: "panitia.baru@student.itera.ac.id",
              nama: "Rere (Acara)",
              sumber: "tambahan",
              dibuat_pada: "2026-12-01T10:00:00Z",
            },
            {
              email: "ketua@itera.ac.id",
              nama: null,
              sumber: "bawaan",
              dibuat_pada: "2026-11-30T08:00:00Z",
            },
          ],
          error: null,
        };
      },
    });

    const sumber = buatSumberSupabase(async () => client);
    const daftar = await sumber.daftarAdmin?.();

    expect(daftar).toEqual([
      {
        email: "panitia.baru@student.itera.ac.id",
        nama: "Rere (Acara)",
        sumber: "tambahan",
        ditambahkanPada: "2026-12-01T10:00:00Z",
      },
      {
        email: "ketua@itera.ac.id",
        nama: undefined,
        sumber: "bawaan",
        ditambahkanPada: "2026-11-30T08:00:00Z",
      },
    ]);
  });

  it("menolak email tidak valid sebelum memanggil RPC tambah_admin", async () => {
    const rpcSpy = vi.fn();
    const client = buatMockClient({ rpc: rpcSpy });
    const sumber = buatSumberSupabase(async () => client);

    const hasil = await sumber.tambahAdmin?.("bukan-email", "Budi");

    expect(hasil).toEqual({ status: "email-tidak-valid" });
    expect(rpcSpy).not.toHaveBeenCalled();
  });

  it("menormalisasi email & nama saat memanggil RPC tambah_admin dan mengembalikan berhasil", async () => {
    const panggilan: Array<{ nama: string; parameter?: Record<string, unknown> }> = [];
    const client = buatMockClient({
      rpc: async (nama, parameter) => {
        panggilan.push({ nama, parameter });
        return {
          data: {
            status: "berhasil",
            email: "panitia.baru@student.itera.ac.id",
            nama: "Budi",
            sumber: "tambahan",
            dibuat_pada: "2026-12-02T12:00:00Z",
          },
          error: null,
        };
      },
    });

    const sumber = buatSumberSupabase(async () => client);
    const hasil = await sumber.tambahAdmin?.("  Panitia.Baru@Student.ITERA.ac.id ", "  Budi  ");

    expect(panggilan).toEqual([
      {
        nama: "tambah_admin",
        parameter: {
          p_email: "panitia.baru@student.itera.ac.id",
          p_nama: "Budi",
        },
      },
    ]);
    expect(hasil).toEqual({
      status: "berhasil",
      admin: {
        email: "panitia.baru@student.itera.ac.id",
        nama: "Budi",
        sumber: "tambahan",
        ditambahkanPada: "2026-12-02T12:00:00Z",
      },
    });
  });

  it("mengirim p_nama null bila nama kosong dan menangani status sudah-ada", async () => {
    const panggilan: Array<Record<string, unknown> | undefined> = [];
    const client = buatMockClient({
      rpc: async (_nama, parameter) => {
        panggilan.push(parameter);
        return {
          data: {
            status: "sudah-ada",
            email: "ketua@itera.ac.id",
            nama: null,
            sumber: "bawaan",
            dibuat_pada: "2026-11-30T08:00:00Z",
          },
          error: null,
        };
      },
    });

    const sumber = buatSumberSupabase(async () => client);
    const hasil = await sumber.tambahAdmin?.("ketua@itera.ac.id", "   ");

    expect(panggilan[0]).toEqual({
      p_email: "ketua@itera.ac.id",
      p_nama: null,
    });
    expect(hasil).toEqual({
      status: "sudah-ada",
      admin: {
        email: "ketua@itera.ac.id",
        nama: undefined,
        sumber: "bawaan",
        ditambahkanPada: "2026-11-30T08:00:00Z",
      },
    });
  });

  it("melempar galat bila RPC Supabase gagal", async () => {
    const galat = new Error("Akses ditolak");
    const client = buatMockClient({
      rpc: async () => ({ data: null, error: galat }),
    });
    const sumber = buatSumberSupabase(async () => client);

    await expect(sumber.daftarAdmin?.()).rejects.toThrow("Akses ditolak");
    await expect(sumber.tambahAdmin?.("a@b.id")).rejects.toThrow("Akses ditolak");
  });

  it("memetakan presensi beserta join profil dan menerapkan filter", async () => {
    const client = buatMockClient({
      presensi: {
        data: [
          {
            id: 1,
            hari: "2026-12-04",
            waktu: "2026-12-04T03:00:00Z",
            profil: { nama: "Ani", email: "ani.123@student.itera.ac.id" },
          },
          {
            id: 2,
            hari: "2026-12-05",
            waktu: "2026-12-05T04:00:00Z",
            profil: [{ nama: null, email: "tamu@gmail.com" }],
          },
        ],
        error: null,
      },
    });

    const sumber = buatSumberSupabase(async () => client);
    const semua = await sumber.daftarPresensi();
    expect(semua).toHaveLength(2);
    expect(semua[1].nama).toBe("tamu@gmail.com");

    const day1 = await sumber.daftarPresensi({ tanggal: "2026-12-04" });
    expect(day1.map((p) => p.id)).toEqual(["1"]);
  });

  it("memetakan helper baris & respons dengan aman", () => {
    expect(petakanBarisAdmin({ email: "x@y.id", nama: "  " })).toEqual({
      email: "x@y.id",
      nama: undefined,
      sumber: "tambahan",
      ditambahkanPada: undefined,
    });
    expect(petakanHasilTambahAdmin({ status: "email-tidak-valid" })).toEqual({
      status: "email-tidak-valid",
    });
    expect(() => petakanHasilTambahAdmin({ status: "aneh" })).toThrow();
  });
});
