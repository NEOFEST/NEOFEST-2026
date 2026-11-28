import type { AgendaAccent, AgendaContent } from "@/content/agenda";
import {
  AGENDA_CONTAINER,
  CloudBackdropSvg,
  agendaClass,
} from "./AgendaShapes";

const HERO_LETTER_COLORS: Record<AgendaAccent, string> = {
  navy: "text-[#084973]",
  gold: "text-[#F0B418]",
  orange: "text-[#E85026]",
};

type AgendaHeroProps = {
  hero: AgendaContent["hero"];
};

export function AgendaHero({ hero }: AgendaHeroProps) {
  return (
    <section
      aria-labelledby="agenda-hero-heading"
      className={`pt-10 pb-16 sm:pt-14 sm:pb-24 lg:py-0 ${agendaClass("agendaZoneHero")}`}
    >
      <div className={`${AGENDA_CONTAINER} text-center lg:translate-y-9`}>
        <div className="relative mx-auto inline-flex min-w-[280px] items-center justify-center px-12 pt-13 pb-6 sm:min-w-[390px] sm:px-20 sm:pt-16 sm:pb-7 lg:min-w-[clamp(330px,32vw,500px)] lg:px-[clamp(3rem,5vw,5rem)] lg:pt-[clamp(3.1rem,4.6vw,4.8rem)] lg:pb-[clamp(1.1rem,1.6vw,1.7rem)]">
          <CloudBackdropSvg
            variant="hero"
            fill="rgba(235, 249, 252, 0.86)"
          />
          <h1
            id="agenda-hero-heading"
            aria-label={hero.titleText}
            className="relative z-10 font-[Pagkaki,serif] text-[clamp(2.5rem,4.6vw,4.5rem)] leading-none uppercase tracking-[0.06em]"
          >
            {hero.letters.map((letter, index) => (
              <span
                key={`${letter.char}-${index}`}
                aria-hidden="true"
                className={HERO_LETTER_COLORS[letter.accent]}
              >
                {letter.char}
              </span>
            ))}
          </h1>
        </div>

        <p className="mx-auto mt-4 max-w-2xl font-[Averia_Libre,serif] text-[clamp(1rem,1.45vw,1.35rem)] font-bold leading-snug text-[#084973] sm:mt-5 lg:mt-[clamp(0.75rem,1.3vw,1.35rem)]">
          {hero.subtitle}
        </p>
      </div>
    </section>
  );
}
