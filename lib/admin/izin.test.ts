import { describe, expect, it } from "vitest";
import { bolehAdmin } from "./izin";

describe("bolehAdmin", () => {
  const daftar = ["aulia.125140204@student.itera.ac.id", "guritasayangrere@gmail.com"];

  it("menerima email di daftar, tanpa peduli huruf besar/kecil dan spasi", () => {
    expect(bolehAdmin("aulia.125140204@student.itera.ac.id", daftar)).toBe(true);
    expect(bolehAdmin("  GuritaSayangRere@Gmail.com ", daftar)).toBe(true);
  });

  it("menolak email lain, termasuk akun ITERA yang belum didaftarkan", () => {
    expect(bolehAdmin("rey.126135400@student.itera.ac.id", daftar)).toBe(false);
    expect(bolehAdmin("aulia.125140204@student.itera.ac.id.evil.com", daftar)).toBe(false);
    expect(bolehAdmin("", daftar)).toBe(false);
    expect(bolehAdmin(undefined, daftar)).toBe(false);
  });

  it("daftar bawaan berisi akun admin yang diberikan panitia", () => {
    expect(bolehAdmin("aulia.125140204@student.itera.ac.id")).toBe(true);
  });
});
