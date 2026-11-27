import { describe, expect, it } from "vitest";
import { GalatPresensi, PESAN_GALAT, adalahKodeGalat, jenisGalat } from "./galat";
import { bacaTiket } from "./simpanan";

describe("jenisGalat", () => {
  it("memakai kode dari backend", () => {
    expect(jenisGalat(new GalatPresensi("bukan-hari-festival"), true)).toBe("bukan-hari-festival");
  });

  it("mengenali internet putus", () => {
    expect(jenisGalat(new Error("apa saja"), false)).toBe("jaringan");
    expect(jenisGalat(new TypeError("Failed to fetch"), true)).toBe("jaringan");
    expect(jenisGalat(new TypeError("Load failed"), true)).toBe("jaringan");
  });

  it("selain itu umum", () => {
    expect(jenisGalat(new Error("500"), true)).toBe("umum");
    expect(jenisGalat("aneh", true)).toBe("umum");
  });

  it("setiap kode punya teks, dan hanya kode yang dikenal yang diterima", () => {
    expect(Object.keys(PESAN_GALAT).every(adalahKodeGalat)).toBe(true);
    expect(adalahKodeGalat("bukan-kode")).toBe(false);
    expect(PESAN_GALAT["bukan-hari-festival"].pesan).toContain("Day 3 (Jumat, 11 Desember)");
  });
});

describe("tiket tersimpan", () => {
  const tiket = {
    akun: { email: "a@gmail.com", nama: "A" },
    profil: { email: "a@gmail.com", kategori: "umum", asal: "Lampung" },
    kehadiran: {
      kode: "K1",
      waktu: "2026-12-04T03:00:00.000Z",
      hari: { tanggal: "2026-12-04", hariKe: 1, hari: "Jumat", pekan: "Eksplorasi" },
    },
  };
  const teks = JSON.stringify(tiket);

  it("berlaku hanya di hari yang sama (WIB)", () => {
    expect(bacaTiket(teks, new Date("2026-12-04T16:59:00Z"))).toEqual(tiket); // 23.59 WIB
    expect(bacaTiket(teks, new Date("2026-12-04T17:00:00Z"))).toBeNull(); // 00.00 WIB tgl 5
  });

  it("mengabaikan isi rusak", () => {
    expect(bacaTiket(null)).toBeNull();
    expect(bacaTiket("{rusak")).toBeNull();
    expect(bacaTiket(JSON.stringify({ akun: { email: "x" } }))).toBeNull();
  });
});
