import { describe, expect, it } from "vitest";
import {
  agenda,
  agendaHero,
  agendaMomentItems,
  agendaRoadmapStops,
  agendaRundownWeeks,
} from "../../content/agenda";

describe("content/agenda", () => {
  it("menyediakan 7 pos roadmap bernomor 1-7 dengan id unik", () => {
    expect(agendaRoadmapStops).toHaveLength(7);
    expect(agenda.roadmap.stops).toBe(agendaRoadmapStops);

    const ids = new Set(agendaRoadmapStops.map((stop) => stop.id));
    expect(ids.size).toBe(7);

    agendaRoadmapStops.forEach((stop, index) => {
      expect(stop.number).toBe(index + 1);
      expect(stop.title.length).toBeGreaterThan(0);
      expect(stop.desc.length).toBeGreaterThan(0);
      expect(stop.desktopPos.left).toBeGreaterThan(0);
      expect(stop.desktopPos.left).toBeLessThan(100);
      expect(stop.desktopPos.top).toBeGreaterThan(0);
      expect(stop.desktopPos.top).toBeLessThan(100);
    });
  });

  it("menyediakan data hero, rundown 2 pekan, dan 3 momen penting yang lengkap", () => {
    expect(agendaHero.letters.map((item) => item.char).join("")).toBe("AGENDA");
    expect(agendaHero.subtitle.length).toBeGreaterThan(0);

    expect(agendaRundownWeeks).toHaveLength(2);
    expect(agendaRundownWeeks[0].items).toHaveLength(4);
    expect(agendaRundownWeeks[1].items).toHaveLength(5);

    expect(agendaMomentItems).toHaveLength(3);
    const momentIds = new Set(agendaMomentItems.map((item) => item.id));
    expect(momentIds.size).toBe(3);
  });
});
