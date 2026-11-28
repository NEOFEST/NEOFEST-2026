import { describe, expect, it } from "vitest";
import { MOMEN_PENTING, RUNDOWN_PEKAN, TAHAP_PEKAN_ACARA } from "../../content/agenda";

describe("content/agenda", () => {
  it("menyediakan 7 tahap Pekan Acara secara berurutan (1 s.d. 7)", () => {
    expect(TAHAP_PEKAN_ACARA).toHaveLength(7);
    expect(TAHAP_PEKAN_ACARA.map((t) => t.nomor)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const tahap of TAHAP_PEKAN_ACARA) {
      expect(tahap.judul.length).toBeGreaterThan(0);
      expect(tahap.deskripsi.length).toBeGreaterThan(0);
    }
  });

  it("menyediakan Rundown Pekan 1 dan Pekan 2 beserta daftar agendanya", () => {
    expect(RUNDOWN_PEKAN).toHaveLength(2);
    expect(RUNDOWN_PEKAN[0].judul).toBe("Pekan 1");
    expect(RUNDOWN_PEKAN[0].agenda).toHaveLength(4);
    expect(RUNDOWN_PEKAN[1].judul).toBe("Pekan 2");
    expect(RUNDOWN_PEKAN[1].agenda).toHaveLength(5);
  });

  it("menyediakan 3 kartu Momen Penting dengan aset SVG valid", () => {
    expect(MOMEN_PENTING).toHaveLength(3);
    for (const momen of MOMEN_PENTING) {
      expect(momen.judul).toHaveLength(2);
      expect(momen.deskripsi.length).toBeGreaterThan(0);
      expect(momen.gambar.startsWith("/agenda/")).toBe(true);
    }
  });
});
