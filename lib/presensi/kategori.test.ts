import { describe, expect, it } from "vitest";
import { adalahCivitas, emailValid, tentukanKategori } from "./kategori";

describe("tentukanKategori", () => {
  it("mengenali mahasiswa ITERA dan mengambil NIM", () => {
    expect(tentukanKategori("rey.126135400@student.itera.ac.id")).toEqual({
      kategori: "mahasiswa",
      nim: "126135400",
    });
  });

  it("tidak peka huruf besar/kecil dan spasi", () => {
    expect(tentukanKategori("  Rey.126135400@Student.ITERA.ac.id ")).toEqual({
      kategori: "mahasiswa",
      nim: "126135400",
    });
  });

  it("akun student.itera.ac.id tanpa format nama.nim tetap mahasiswa", () => {
    expect(tentukanKategori("rey@student.itera.ac.id")).toEqual({
      kategori: "mahasiswa",
    });
  });

  it("gmail biasa termasuk umum", () => {
    expect(tentukanKategori("rey.126135400@gmail.com")).toEqual({
      kategori: "umum",
    });
  });

  it("domain yang hanya mirip tidak dianggap mahasiswa", () => {
    expect(tentukanKategori("a.126135400@student.itera.ac.id.evil.com").kategori).toBe("umum");
    expect(tentukanKategori("a.126135400@fakestudent.itera.ac.id").kategori).toBe("umum");
  });

  it("dosen/tendik (@itera.ac.id) punya kategori sendiri dan termasuk civitas", () => {
    expect(tentukanKategori("budi.santoso@itera.ac.id")).toEqual({ kategori: "dosen" });
    expect(tentukanKategori("  Budi@ITERA.ac.id ").kategori).toBe("dosen");
    expect(adalahCivitas("dosen")).toBe(true);
    expect(adalahCivitas("mahasiswa")).toBe(true);
    expect(adalahCivitas("umum")).toBe(false);
  });

  it("subdomain lain atau domain mirip bukan dosen", () => {
    expect(tentukanKategori("x@mail.itera.ac.id").kategori).toBe("umum");
    expect(tentukanKategori("x@itera.ac.id.evil.com").kategori).toBe("umum");
    expect(tentukanKategori("x@notitera.ac.id").kategori).toBe("umum");
  });
});

describe("emailValid", () => {
  it("menerima email wajar dan menolak yang rusak", () => {
    expect(emailValid("rey.126135400@student.itera.ac.id")).toBe(true);
    expect(emailValid("rey@gmail")).toBe(false);
    expect(emailValid("bukan email")).toBe(false);
  });
});
