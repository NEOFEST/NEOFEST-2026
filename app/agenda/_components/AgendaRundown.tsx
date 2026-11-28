import type { AgendaContent } from "@/content/agenda";
import { AGENDA_CONTAINER, CloudBackdropSvg } from "./AgendaShapes";

type AgendaRundownProps = {
  rundown: AgendaContent["rundown"];
};

export function AgendaRundown({ rundown }: AgendaRundownProps) {
  return (
    <section
      aria-labelledby="agenda-rundown-heading"
      className="mb-10 pt-14 pb-10 sm:pt-20 sm:pb-14 lg:mb-10 lg:py-0"
    >
      <div className={AGENDA_CONTAINER}>
        <h2
          id="agenda-rundown-heading"
          className="flex flex-wrap items-center justify-center gap-x-8 text-center font-[Pagkaki,serif] text-[clamp(2.2rem,4.1vw,3.8rem)] leading-none uppercase tracking-[0.04em] sm:gap-x-14 lg:gap-x-24"
        >
          <span className="text-[#084973]">{rundown.titleFirst}</span>
          <span className="text-[#E85026]">{rundown.titleSecond}</span>
        </h2>

        <div className="mx-auto mt-7 grid max-w-[1080px] grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:mt-[clamp(1rem,1.7vw,1.9rem)] lg:gap-20">
          {rundown.weeks.map((week) => (
            <div key={week.id} className="flex flex-col items-center">
              <div className="relative flex w-full max-w-[380px] flex-col items-center justify-center px-10 py-5 text-center sm:px-12 sm:py-6 lg:max-w-[clamp(330px,31vw,440px)] lg:px-12 lg:py-6">
                <CloudBackdropSvg
                  variant="week"
                  fill="rgba(253, 227, 150, 0.84)"
                />
                <div className="relative z-10">
                  <h3 className="font-[Averia_Libre,serif] text-[clamp(1.1rem,1.5vw,1.42rem)] font-bold leading-snug text-[#084973]">
                    {week.label}
                  </h3>
                  <p className="font-[Averia_Libre,serif] text-[clamp(1rem,1.4vw,1.32rem)] font-bold leading-snug text-[#084973]">
                    {week.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-4 w-full max-w-[360px] space-y-2.5 px-2 sm:mt-5 lg:mt-[clamp(0.85rem,1.3vw,1.35rem)] lg:max-w-[390px] lg:space-y-2.5">
                {week.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-[Averia_Libre,serif] text-[clamp(0.95rem,1.22vw,1.18rem)] font-bold leading-snug text-[#084973]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.38em] h-3.5 w-3.5 shrink-0 rounded-full bg-[#F6C33B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
