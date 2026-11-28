import type { CSSProperties } from "react";
import type { AgendaContent } from "@/content/agenda";
import {
  AGENDA_CONTAINER,
  CloudBackdropSvg,
  RoadmapCloudSvg,
  agendaClass,
} from "./AgendaShapes";

type AgendaRoadmapProps = {
  roadmap: AgendaContent["roadmap"];
};

export function AgendaRoadmap({ roadmap }: AgendaRoadmapProps) {
  return (
    <section
      aria-labelledby="agenda-roadmap-heading"
      className={`py-10 sm:py-14 lg:py-0 ${agendaClass("agendaZoneRoadmap")}`}
    >
      <div className={`${AGENDA_CONTAINER} text-center`}>
        <div className="mx-auto max-w-2xl lg:translate-y-9">
          <div className="relative inline-flex min-w-[290px] items-center justify-center px-12 pt-10 pb-4 sm:min-w-[420px] sm:px-16 sm:pt-12 sm:pb-4 lg:min-w-[clamp(360px,36vw,540px)] lg:px-[clamp(2.8rem,4.5vw,4.5rem)] lg:pt-[clamp(1.8rem,2.75vw,2.85rem)] lg:pb-[clamp(0.55rem,0.85vw,0.95rem)]">
            <CloudBackdropSvg
              variant="pill"
              fill="rgba(255, 246, 224, 0.84)"
            />
            <h2
              id="agenda-roadmap-heading"
              className="relative z-10 translate-y-1.5 font-[Pagkaki,serif] text-[clamp(2.2rem,4.1vw,3.8rem)] leading-none uppercase tracking-[0.04em] lg:translate-y-2"
            >
              <span className="text-[#E85026]">{roadmap.titleFirst}</span>{" "}
              <span className="text-[#084973]">{roadmap.titleSecond}</span>
            </h2>
          </div>
          <p className="mx-auto mt-2.5 max-w-2xl font-[Averia_Libre,serif] text-[clamp(0.9rem,1.25vw,1.2rem)] font-bold leading-snug text-[#084973] lg:mt-[clamp(0.35rem,0.7vw,0.75rem)]">
            {roadmap.subtitle}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1440px] px-5 sm:px-8 lg:mt-0 lg:flex lg:flex-1 lg:px-0">
        <ol
          className={`space-y-4 lg:space-y-0 ${agendaClass("agendaMobileList")} ${agendaClass("agendaDesktopTrack")}`}
        >
          {roadmap.stops.map((stop) => {
            const stopStyle = {
              "--stop-left": `${stop.desktopPos.left}%`,
              "--stop-top": `${stop.desktopPos.top}%`,
            } as CSSProperties;

            return (
              <li
                key={stop.id}
                style={stopStyle}
                className={`relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-1.5 ${agendaClass("agendaDesktopStop")}`}
              >
                <span
                  className={`relative z-10 mt-3 flex shrink-0 items-center justify-center font-[Pagkaki,serif] text-xl font-bold leading-none lg:order-2 lg:mt-0 lg:text-[clamp(1.25rem,1.8vw,1.7rem)] ${agendaClass("agendaStopBadge")}`}
                >
                  {stop.number}
                </span>

                <div
                  className={`w-full px-7 pt-8 pb-5 text-left lg:order-1 lg:px-[clamp(1.35rem,2vw,2.15rem)] lg:pt-[clamp(1.85rem,2.65vw,2.75rem)] lg:pb-[clamp(0.75rem,1.05vw,1.15rem)] lg:text-center ${agendaClass("agendaStopCard")}`}
                >
                  <RoadmapCloudSvg mirrored={stop.number === 1} />
                  <div className="relative z-10">
                    <h3 className="font-[Pagkaki,serif] text-[clamp(1.1rem,1.6vw,1.55rem)] leading-tight uppercase tracking-[0.03em] text-[#084973]">
                      {stop.title}
                    </h3>
                    <p className="mt-1 font-[Averia_Libre,serif] text-[clamp(0.75rem,0.96vw,0.95rem)] font-bold leading-[1.3] text-[#0B4368]">
                      {stop.desc}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
