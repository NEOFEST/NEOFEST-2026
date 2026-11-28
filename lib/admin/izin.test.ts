import { describe, expect, it } from "vitest";
import { ambilDaftarEmailAdmin, bolehAdmin, cekAksesAdmin } from "./izin";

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

  it("menggabungkan email tambahan dari env ADMIN_EMAILS tanpa duplikat", () => {
    const gabungan = ambilDaftarEmailAdmin(
      " panitia.baru@itera.ac.id , AULIA.125140204@student.itera.ac.id ",
    );
    expect(gabungan).toContain("panitia.baru@itera.ac.id");
    expect(gabungan.filter((e) => e === "aulia.125140204@student.itera.ac.id")).toHaveLength(1);
  });

  it("membedakan belum-masuk vs bukan-admin lewat cekAksesAdmin", () => {
    expect(cekAksesAdmin(undefined, daftar)).toEqual({ diizinkan: false, alasan: "belum-masuk" });
    expect(cekAksesAdmin("  ", daftar)).toEqual({ diizinkan: false, alasan: "belum-masuk" });
    expect(cekAksesAdmin("bukan@itera.ac.id", daftar)).toEqual({
      diizinkan: false,
      alasan: "bukan-admin",
    });
    expect(cekAksesAdmin(" Aulia.125140204@student.itera.ac.id ", daftar)).toEqual({
      diizinkan: true,
      email: "aulia.125140204@student.itera.ac.id",
    });
  });
});
