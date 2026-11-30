import { describe, expect, it } from "vitest";
import { program, programClosing, programPillars } from "../../content/program";

describe("content/program", () => {
  it("menyediakan 4 pilar dengan id unik dan kolom valid", () => {
    expect(programPillars).toHaveLength(4);
    expect(program.pillars).toBe(programPillars);

    const ids = new Set(programPillars.map((pillar) => pillar.id));
    expect(ids.size).toBe(4);

    for (const pillar of programPillars) {
      expect(pillar.titleLines.length).toBeGreaterThan(0);
      expect(pillar.desc.length).toBeGreaterThan(0);
      expect(pillar.columns.length).toBeGreaterThan(0);
      expect(pillar.cta.href.startsWith("/registrasi")).toBe(true);
      for (const column of pillar.columns) {
        expect(column.heading.length).toBeGreaterThan(0);
        expect(column.items.length).toBeGreaterThan(0);
      }
    }
  });

  it("menyediakan data hero, intro, dan closing yang lengkap", () => {
    expect(program.hero.eyebrow).toBe("Saatnya Jelajahi");
    expect(program.hero.titleMain).toBe("Program");
    expect(program.hero.titleAccent).toBe("Neofest");
    expect(program.intro.taglines).toHaveLength(3);
    expect(programClosing.primaryCta.href).toBe("/registrasi");
    expect(programClosing.secondaryCta.href).toBe("#empat-pilar");
  });
});
