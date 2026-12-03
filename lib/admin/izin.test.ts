import { beforeEach, describe, expect, it } from "vitest";
import { bolehAdmin, cekAksesAdmin, daftarEmailAdminBawaan, validasiEmailAdmin } from "./izin";
import { daftarAdminContoh, resetAdminContoh, tambahAdminContoh } from "./sumber/contoh";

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

describe("validasiEmailAdmin & tambahAdminContoh", () => {
  beforeEach(() => {
    resetAdminContoh();
  });

  it("menormalisasi dan memvalidasi format email admin", () => {
    expect(validasiEmailAdmin("  Staff.Baru@Student.ITERA.ac.id ")).toBe("staff.baru@student.itera.ac.id");
    expect(validasiEmailAdmin("bukan-email")).toBeNull();
    expect(validasiEmailAdmin("   ")).toBeNull();
  });

  it("menambahkan admin baru ke daftar contoh dan menolak duplikat", () => {
    const gagal = tambahAdminContoh("tidak-valid");
    expect(gagal).toEqual({ status: "email-tidak-valid" });

    const berhasil = tambahAdminContoh("  panitia.baru@student.itera.ac.id ", "Budi");
    expect(berhasil.status).toBe("berhasil");
    if (berhasil.status === "berhasil") {
      expect(berhasil.admin.email).toBe("panitia.baru@student.itera.ac.id");
      expect(berhasil.admin.nama).toBe("Budi");
      expect(berhasil.admin.sumber).toBe("tambahan");
    }

    const duplikatTambahan = tambahAdminContoh("panitia.baru@student.itera.ac.id");
    expect(duplikatTambahan.status).toBe("sudah-ada");

    const daftar = daftarAdminContoh();
    expect(daftar[0]?.email).toBe("panitia.baru@student.itera.ac.id");
  });
});
