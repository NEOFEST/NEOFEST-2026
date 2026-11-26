import { describe, expect, it } from "vitest";
import { presensiKeCsv, selCsv } from "./csv";
import { jamWib, labelHari, labelHariKe, tanggalWib } from "./festival";
import { filterDariParam, filterKeParam, halamanDariParam } from "./filter";
import {
  hitungPerJam,
  hitungPerJamKategori,
  hitungRingkasan,
  kategoriPresensi,
  persenKeterlibatan,
  rentangJam,
  saringPresensi,
  skalaRapi,
} from "./ringkasan";
import { sumberContoh } from "./sumber/contoh";
import type { Gerbang, Presensi } from "./tipe";

const gerbang: Gerbang[] = [
  { id: "a", nama: "A" },
  { id: "b", nama: "B" },
];

function p(id: string, tanggal: string, jam: string, gerbangId = "a", email = `${id}@x.id`): Presensi {
  return {
    id,
    nama: `Orang ${id}`,
    email,
    tanggal,
    gerbangId,
    waktu: new Date(`${tanggal}T${jam}:00+07:00`).toISOString(),
  };
}

describe("waktu WIB", () => {
  it("memakai tanggal dan jam WIB, bukan UTC", () => {
    // 17.30 UTC tanggal 4 = 00.30 WIB tanggal 5
    const w = new Date("2026-12-04T17:30:00Z");
    expect(tanggalWib(w)).toBe("2026-12-05");
    expect(jamWib(w)).toBe(0);
  });
});

describe("hitungRingkasan", () => {
  const data = [
    p("1", "2026-12-04", "09:10"),
    p("2", "2026-12-04", "09:50", "b"),
    p("3", "2026-12-05", "14:00", "b", "1@X.id"), // orang yang sama dengan "1"
  ];

  it("menghitung total, unik per email, per hari, dan per gerbang", () => {
    const r = hitungRingkasan(data, gerbang);
    expect(r.total).toBe(3);
    expect(r.pengunjungUnik).toBe(2);
    expect(r.perHari.map(({ tanggal, jumlah }) => ({ tanggal, jumlah }))).toEqual([
      { tanggal: "2026-12-04", jumlah: 2 },
      { tanggal: "2026-12-05", jumlah: 1 },
      { tanggal: "2026-12-11", jumlah: 0 },
    ]);
    expect(r.perGerbang.map((g) => g.jumlah)).toEqual([1, 2]);
  });

  it("menghitung per jam pada satu tanggal", () => {
    const jam = hitungPerJam(data, "2026-12-04");
    expect(jam[9]).toBe(2);
    expect(jam.reduce((a, b) => a + b)).toBe(2);
  });
});

describe("rentangJam dan skalaRapi", () => {
  it("minimal 08-21, melebar kalau ada data di luar itu", () => {
    const jam = Array(24).fill(0);
    expect(rentangJam(jam)).toEqual([8, 21]);
    jam[6] = 1;
    jam[23] = 2;
    expect(rentangJam(jam)).toEqual([6, 23]);
  });

  it("membulatkan sumbu ke kelipatan 1/2/5", () => {
    expect(skalaRapi(0)).toEqual({ atas: 4, garis: [0, 1, 2, 3, 4] });
    expect(skalaRapi(37)).toEqual({ atas: 40, garis: [0, 10, 20, 30, 40] });
    expect(skalaRapi(73).atas).toBe(80);
  });
});

describe("saringPresensi", () => {
  const data = [p("1", "2026-12-04", "09:00"), p("2", "2026-12-05", "10:00", "b")];
  it("menyaring tanggal, gerbang, dan teks", () => {
    expect(saringPresensi(data, { tanggal: "2026-12-05" }).map((x) => x.id)).toEqual(["2"]);
    expect(saringPresensi(data, { gerbangId: "a" }).map((x) => x.id)).toEqual(["1"]);
    expect(saringPresensi(data, { cari: "  ORANG 2 " }).map((x) => x.id)).toEqual(["2"]);
  });
});

describe("filter URL", () => {
  it("mengabaikan tanggal di luar hari festival dan halaman tidak valid", () => {
    expect(filterDariParam({ tanggal: "2026-12-06", gerbang: "a", cari: " " })).toEqual({
      tanggal: undefined,
      gerbangId: "a",
      cari: undefined,
    });
    expect(halamanDariParam({ halaman: "-2" })).toBe(1);
    expect(halamanDariParam({ halaman: "3" })).toBe(3);
  });

  it("bolak-balik filter <-> param", () => {
    const f = { tanggal: "2026-12-11", gerbangId: "b", cari: "ani" };
    expect(filterDariParam(Object.fromEntries(filterKeParam(f)))).toEqual(f);
  });
});

describe("CSV", () => {
  it("mengutip koma/kutip dan menetralkan rumus", () => {
    expect(selCsv("biasa")).toBe("biasa");
    expect(selCsv('a,"b"')).toBe('"a,""b"""');
    expect(selCsv("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(selCsv("-1")).toBe("'-1");
  });

  it("menulis header, BOM, dan jam WIB", () => {
    const csv = presensiKeCsv([p("1", "2026-12-04", "13:05")], gerbang);
    expect(csv.startsWith("﻿Tanggal,Jam (WIB),Nama,Email,Kategori,Gerbang\r\n")).toBe(true);
    expect(csv).toContain("2026-12-04,13.05,Orang 1,1@x.id,Umum,A\r\n");
    const mhs = presensiKeCsv([p("2", "2026-12-04", "13:05", "a", "rey.126135400@student.itera.ac.id")], gerbang);
    expect(mhs).toContain(",rey.126135400@student.itera.ac.id,Mahasiswa ITERA,A\r\n");
    const dsn = presensiKeCsv([p("3", "2026-12-04", "13:05", "b", "dr.sari@itera.ac.id")], gerbang);
    expect(dsn).toContain(",dr.sari@itera.ac.id,Dosen/Tendik ITERA,B\r\n");
  });
});

describe("sumber contoh", () => {
  it("satu presensi per orang per hari dan hanya data buatan", async () => {
    const semua = await sumberContoh.daftarPresensi();
    const kunci = new Set(semua.map((x) => `${x.tanggal}|${x.email}`));
    expect(kunci.size).toBe(semua.length);
    expect(
      semua.every(
        (x) =>
          x.email.endsWith("@example.com") ||
          /^contoh\.999\d{6}@student\.itera\.ac\.id$/.test(x.email) ||
          /^contoh\.dosen\d{3}@itera\.ac\.id$/.test(x.email),
      ),
    ).toBe(true);
    // ketiga kategori ada supaya kartu dan grafik per kategori bisa dicoba
    expect(new Set(semua.map(kategoriPresensi)).size).toBe(3);
    const qr = await sumberContoh.daftarKodeQr();
    expect(qr.every((k) => k.token.startsWith("contoh-"))).toBe(true);
  });
});

describe("kategori pengunjung", () => {
  const data = [
    p("1", "2026-12-04", "09:10", "a", "rey.126135400@student.itera.ac.id"),
    p("2", "2026-12-04", "09:40", "a", "budi@gmail.com"),
    p("4", "2026-12-04", "09:45", "b", "dr.sari@itera.ac.id"),
    p("3", "2026-12-05", "10:00", "b", "Rey.126135400@student.itera.ac.id"), // orang yang sama dengan "1"
  ];

  it("menghitung pengunjung unik per kategori dan presensi per kategori per hari", () => {
    const r = hitungRingkasan(data, gerbang);
    expect(r.perKategori).toEqual({ mahasiswa: 1, dosen: 1, umum: 1 });
    expect(r.perHari[0]).toEqual({ tanggal: "2026-12-04", jumlah: 3, mahasiswa: 1, dosen: 1, umum: 1 });
    expect(r.perHari[1]).toEqual({ tanggal: "2026-12-05", jumlah: 1, mahasiswa: 1, dosen: 0, umum: 0 });
  });

  it("memisah grafik per jam per kategori", () => {
    const j = hitungPerJamKategori(data, "2026-12-04");
    expect(j.mahasiswa[9]).toBe(1);
    expect(j.umum[9]).toBe(1);
    expect(j.dosen[9]).toBe(1);
  });

  it("menyaring per kategori dan membacanya dari URL", () => {
    expect(saringPresensi(data, { kategori: "umum" }).map((x) => x.id)).toEqual(["2"]);
    expect(filterDariParam({ kategori: "mahasiswa" }).kategori).toBe("mahasiswa");
    expect(filterDariParam({ kategori: "dosen" }).kategori).toBe("dosen");
    expect(saringPresensi(data, { kategori: "dosen" }).map((x) => x.id)).toEqual(["4"]);
    expect(filterDariParam({ kategori: "tamu" }).kategori).toBeUndefined();
    expect(filterKeParam({ kategori: "umum" }).toString()).toBe("kategori=umum");
  });
});

describe("label hari", () => {
  it("tanpa nama hari: tanggal dan nama bulan saja, plus Day ke-berapa", () => {
    expect(labelHari("2026-12-04")).toBe("4 Desember");
    expect(labelHari("2026-12-11")).toBe("11 Desember");
    expect(labelHariKe("2026-12-05")).toBe("Day 2");
  });
});

describe("keterlibatan Prodi/UKM/Komunitas", () => {
  it("menghitung persen dan membulatkan ke bawah agar tidak terlihat tercapai sebelum waktunya", () => {
    expect(persenKeterlibatan(32, 40)).toBe(80);
    expect(persenKeterlibatan(319, 400)).toBe(79); // 79,75%
    expect(persenKeterlibatan(5, 0)).toBe(0);
    expect(persenKeterlibatan(50, 40)).toBe(100);
  });

  it("sumber contoh punya ketiga jenis", async () => {
    const k = await sumberContoh.daftarKeterlibatan();
    expect(k.map((x) => x.jenis)).toEqual(["prodi", "ukm", "komunitas"]);
  });
});
