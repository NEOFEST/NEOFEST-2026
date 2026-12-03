import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DesainFixUi from "./DesainFixUi";

describe("DesainFixUi (Beranda)", () => {
  it("merender h1 semantik NEOFEST tanpa salah ketik NEOFAST", () => {
    const html = renderToString(<DesainFixUi />);
    expect(html).toContain('aria-label="NEOFEST"');
    expect(html).toContain("NEOFEST");
    expect(html).not.toContain("NEOFAST");
  });

  it("merender seluruh tautan CTA utama dan empat batu pilar", () => {
    const html = renderToString(<DesainFixUi />);
    expect(html).toContain('href="/program"');
    expect(html).toContain('href="/registrasi"');
    expect(html).toContain('href="/agenda"');
    expect(html).toContain("Pameran Ekosistem Kampus");
    expect(html).toContain("Pameran Inovasi &amp; Bisnis");
    expect(html).toContain("Panggung Karya &amp; Perayaan");
    expect(html).toContain("Wahana Interaktif");
  });

  it("menghapus angin gulir vertikal & kunang-kunang serta merender efek neon gua dan carousel logo Figma", () => {
    const html = renderToString(<DesainFixUi />);
    expect(html).not.toContain("beranda-scroll-wind");
    expect(html).not.toContain("beranda-firefly");
    expect(html).not.toContain("beranda-cave-shroud");
    expect(html).not.toContain("beranda-neon-spill");
    expect(html).toContain("beranda-neon-sign--gold");
    expect(html).toContain("beranda-neon-sign--orange");
    expect(html).toContain("grab-logo.png");
    expect(html).toContain("media-partner-logo.png");
    expect(html).toContain('aria-label="Carousel Sponsor"');
    expect(html).toContain('aria-label="Carousel Media Partner"');
  });
});
