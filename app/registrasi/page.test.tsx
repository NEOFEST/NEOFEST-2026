import { describe, expect, it } from "vitest";
import Registrasi from "./page";

type HalamanEl = Awaited<ReturnType<typeof Registrasi>>;

async function activeKategori(searchParams: Record<string, string>) {
  const el = (await Registrasi({
    searchParams: Promise.resolve(searchParams),
  })) as unknown as HalamanEl;
  return el?.props?.activeKategori;
}

describe("registrasi page ?program → satu kartu aktif", () => {
  it.each([
    ["booth", "expo-program-studi"],
    ["tenant-iibfe", "tenant-iibfe"],
    ["itgt", "itgt"],
    ["workshop", "workshop"],
  ])("?program=%s memilih kartu %s", async (program, slug) => {
    expect(await activeKategori({ program })).toBe(slug);
  });

  it("?kategori eksplisit valid menang atas ?program", async () => {
    expect(await activeKategori({ kategori: "itgt", program: "booth" })).toBe(
      "itgt",
    );
  });

  it("?kategori invalid jatuh ke ?program (satu pilihan, tidak ada kartu aktif saat tidak ada yang cocok)", async () => {
    expect(await activeKategori({ kategori: "tidak-valid", program: "booth" })).toBe(
      "expo-program-studi",
    );
    expect(await activeKategori({ program: "tidak-ada" })).toBeUndefined();
    expect(await activeKategori({})).toBeUndefined();
  });
});
