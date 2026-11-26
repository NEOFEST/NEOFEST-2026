import { describe, expect, it } from "vitest";
import { HARI_FESTIVAL } from "../../content/festival";
import { cariHariFestival, labelPekan, tanggalWib } from "./hari";

describe("hari festival", () => {
  it("memakai tanggal WIB, bukan UTC", () => {
    // 17.30 UTC tanggal 3 = 00.30 WIB tanggal 4
    expect(tanggalWib(new Date("2026-12-03T17:30:00Z"))).toBe("2026-12-04");
  });

  it("label tiket sesuai jadwal kasub", () => {
    expect(HARI_FESTIVAL.map((h) => [labelPekan(h).hariKe, labelPekan(h).lengkap])).toEqual([
      ["Day 1 - Jumat", "Jumat, 4 Desember 2026"],
      ["Day 2 - Sabtu", "Sabtu, 5 Desember 2026"],
      ["Day 3 - Jumat", "Jumat, 11 Desember 2026"],
    ]);
  });

  it("nama hari cocok dengan tanggalnya", () => {
    for (const h of HARI_FESTIVAL) {
      expect(labelPekan(h).lengkap.startsWith(h.hari)).toBe(true);
    }
  });

  it("menemukan hari festival; tanggal lain tidak cocok", () => {
    expect(cariHariFestival("2026-12-11")?.hariKe).toBe(3);
    expect(cariHariFestival("2026-12-06")).toBeUndefined();
    expect(cariHariFestival("")).toBeUndefined();
  });
});
