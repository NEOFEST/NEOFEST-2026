import { describe, expect, it } from "vitest";
import { GalatPresensi } from "./galat";
import { acakHex, ambilAtauBuatTiketSupabase, buatKodeTiket } from "./layanan";

describe("layanan presensi & tiket", () => {
  it("acakHex menghasilkan string alfanumerik kapital sesuai panjang yang diminta", () => {
    const hex16 = acakHex(16);
    expect(hex16).toHaveLength(16);
    expect(hex16).toMatch(/^[0-9A-Z]{16}$/);

    const hex8 = acakHex(8);
    expect(hex8).toHaveLength(8);
    expect(hex8).toMatch(/^[0-9A-Z]{8}$/);
  });

  it("buatKodeTiket memformat kode tiket dengan benar", () => {
    const kode = buatKodeTiket("2026-12-04", "ABCDEF1234567890");
    expect(kode).toBe("NF26-20261204-ABCDEF1234567890");
  });

  it("buatKodeTiket menghasilkan kode acak jika token tidak disediakan", () => {
    const kode1 = buatKodeTiket("2026-12-05");
    const kode2 = buatKodeTiket("2026-12-05");
    expect(kode1).toMatch(/^NF26-20261205-[0-9A-Z]{16}$/);
    expect(kode2).toMatch(/^NF26-20261205-[0-9A-Z]{16}$/);
    expect(kode1).not.toBe(kode2);
  });

  it("tiketHariIni melempar GalatPresensi('bukan-hari-festival') jika bukan hari festival", async () => {
    const akun = { email: "mhs@student.itera.ac.id", nama: "Mahasiswa Contoh" };
    // Tanggal bukan hari festival: 2026-12-01
    const bukanHariFestival = new Date("2026-12-01T10:00:00+07:00");

    await expect(ambilAtauBuatTiketSupabase(akun, bukanHariFestival)).rejects.toThrow(GalatPresensi);
    await expect(ambilAtauBuatTiketSupabase(akun, bukanHariFestival)).rejects.toMatchObject({
      kode: "bukan-hari-festival",
    });
  });
});
