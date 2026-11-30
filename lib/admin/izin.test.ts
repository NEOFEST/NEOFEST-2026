import { describe, expect, it } from "vitest";
import { bolehAdmin, cekAksesAdmin, daftarEmailAdminBawaan } from "./izin";

describe("bolehAdmin", () => {
  // Email buatan untuk menguji logika; bukan daftar panitia yang sebenarnya.
  const daftar = ["admin.contoh@itera.ac.id", "panitia.contoh@gmail.com"];

  it("menerima email di daftar, tanpa peduli huruf besar/kecil dan spasi", () => {
    expect(bolehAdmin("admin.contoh@itera.ac.id", daftar)).toBe(true);
    expect(bolehAdmin("  Panitia.Contoh@Gmail.com ", daftar)).toBe(true);
  });

  it("menolak email lain, termasuk akun ITERA yang belum didaftarkan", () => {
    expect(bolehAdmin("staf.contoh@student.itera.ac.id", daftar)).toBe(false);
    expect(bolehAdmin("admin.contoh@itera.ac.id.evil.com", daftar)).toBe(false);
    expect(bolehAdmin("", daftar)).toBe(false);
    expect(bolehAdmin(undefined, daftar)).toBe(false);
  });

  it("tidak menyimpan email panitia di repo", () => {
    expect(daftarEmailAdminBawaan()).toEqual([]);
    expect(bolehAdmin("admin.contoh@itera.ac.id")).toBe(false);
    expect(cekAksesAdmin("admin.contoh@itera.ac.id")).toEqual({
      diizinkan: false,
      alasan: "bukan-admin",
    });
  });

  it("membedakan belum-masuk vs bukan-admin lewat cekAksesAdmin", () => {
    expect(cekAksesAdmin(undefined, daftar)).toEqual({ diizinkan: false, alasan: "belum-masuk" });
    expect(cekAksesAdmin("  ", daftar)).toEqual({ diizinkan: false, alasan: "belum-masuk" });
    expect(cekAksesAdmin("bukan.contoh@itera.ac.id", daftar)).toEqual({
      diizinkan: false,
      alasan: "bukan-admin",
    });
    expect(cekAksesAdmin(" Admin.Contoh@ITERA.ac.id ", daftar)).toEqual({
      diizinkan: true,
      email: "admin.contoh@itera.ac.id",
    });
  });
});
