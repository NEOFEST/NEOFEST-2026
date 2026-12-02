import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import DesainRegistrasi from "../../components/registrasi/DesainRegistrasi";
import { programPillars } from "../../content/program";

describe("registrasi", () => {
  it("hanya menerima program yang terverifikasi dari content/program.ts, bukan tebakan", () => {
    const terverifikasi = new Set(
      programPillars
        .map((p) => {
          const m = p.cta.href.match(/program=([^&]+)/);
          return m ? m[1] : null;
        })
        .filter((v): v is string => Boolean(v)),
    );
    expect(terverifikasi).toEqual(new Set(["booth", "tenant-iibfe", "itgt", "workshop"]));
  });

  it("merender CTA Google dengan target login asli, teks terlihat, dan tidak ada pranala palsu", () => {
    const html = renderToString(<DesainRegistrasi activeKategori="workshop" />);
    expect(html).toContain('href="/login"');
    expect(html).toContain("MASUK DENGAN GOOGLE");
    expect(html).not.toContain("instagram.com");
    expect(html).not.toContain("mailto:");
    expect(html).not.toContain("tel:");
  });

  it("menandai hanya satu kartu yang cocok activeKategori, tidak ada undefined===undefined false positif", () => {
    const html = renderToString(<DesainRegistrasi activeKategori="itgt" />);
    const idxItgt = html.indexOf('href="/registrasi?kategori=itgt"');
    expect(idxItgt).toBeGreaterThanOrEqual(0);
    const awalItgt = html.lastIndexOf("<a", idxItgt);
    expect(html.slice(awalItgt, idxItgt + 240)).toContain('aria-current="page"');

    // Lainnya tidak aktif
    const otherSlugs = [
      "expo-program-studi",
      "expo-ukm",
      "expo-komunitas",
      "tenant-iibfe",
      "small-stage",
      "mimbar-seni",
      "workshop",
    ];
    for (const slug of otherSlugs) {
      const idx = html.indexOf(`href="/registrasi?kategori=${slug}"`);
      expect(idx).toBeGreaterThanOrEqual(0);
      const awal = html.lastIndexOf("<a", idx);
      expect(html.slice(awal, idx + 240)).not.toContain('aria-current="page"');
    }

    // Total exactly one aria-current="page"
    const count = (html.match(/aria-current="page"/g) ?? []).length;
    expect(count).toBe(1);
  });

  it("tidak menandai kartu saat activeKategori tidak terdefinisi (no false positive)", () => {
    const html = renderToString(<DesainRegistrasi />);
    expect(html).not.toContain('aria-current="page"');
  });

  it("tidak menandai kartu saat activeKategori invalid (slug tidak dikenal)", () => {
    const html = renderToString(<DesainRegistrasi activeKategori="slug-yang-tidak-ada" />);
    expect(html).not.toContain('aria-current="page"');
  });

  it("tidak menandai kartu saat activeKategori string kosong", () => {
    const html = renderToString(<DesainRegistrasi activeKategori="" />);
    expect(html).not.toContain('aria-current="page"');
  });

  it("kartu pakai plain <a href> untuk kategori controls", () => {
    const html = renderToString(<DesainRegistrasi activeKategori="workshop" />);
    for (const slug of [
      "expo-program-studi",
      "expo-ukm",
      "expo-komunitas",
      "tenant-iibfe",
      "itgt",
      "small-stage",
      "mimbar-seni",
      "workshop",
    ]) {
      expect(html).toContain(`href="/registrasi?kategori=${slug}"`);
    }
  });

  it("menjaga semantik judul asli dan menyeluruhkan 8 kartu kategori", () => {
    const html = renderToString(<DesainRegistrasi />);
    expect(html).toContain("PORTAL REGIsTRASI");
    for (const slug of [
      "expo-program-studi",
      "expo-ukm",
      "expo-komunitas",
      "tenant-iibfe",
      "itgt",
      "small-stage",
      "mimbar-seni",
      "workshop",
    ]) {
      expect(html).toContain(`href="/registrasi?kategori=${slug}"`);
    }
  });

  it("merender lighting lentera, daun jatuh menumpuk, embun gelembung berdaun mengambang, dan track angin", () => {
    const html = renderToString(<DesainRegistrasi />);
    expect(html).toContain("registrasi-lantern-lighting");
    expect(html).toContain("registrasi-leaves-stage");
    expect(html).toContain("registrasi-dew-blob-svg");
    expect(html).toContain("registrasi-dew-leaves-svg");
    expect(html).toContain("registrasi-wind-track");
    expect(html).toContain("registrasi-hero-splash");
  });
});
