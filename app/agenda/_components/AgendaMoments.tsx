import type { AgendaContent, AgendaMomentTone } from "@/content/agenda";
import {
  AgendaMomentCard,
  type AgendaMomentPalette,
} from "./AgendaMomentCard";
import { AGENDA_CONTAINER, BannerRibbonSvg } from "./AgendaShapes";

const MOMENT_CLOUD_STYLES: Record<AgendaMomentTone, AgendaMomentPalette> = {
  warm: {
    glowStroke: "#FCD35B",
    gradTop: "#FCD663",
    gradTopOpacity: 0.82,
    gradBottom: "#F0B932",
    gradBottomOpacity: 0.62,
    bottomStroke: "#C98B12",
    glowColor: "rgba(252, 211, 91, 0.58)",
  },
  peach: {
    glowStroke: "#F4A26B",
    gradTop: "#F49D61",
    gradTopOpacity: 0.82,
    gradBottom: "#DF7F46",
    gradBottomOpacity: 0.64,
    bottomStroke: "#B85826",
    glowColor: "rgba(244, 162, 107, 0.56)",
  },
  sky: {
    glowStroke: "#95AAB8",
    gradTop: "#8FA4B2",
    gradTopOpacity: 0.8,
    gradBottom: "#698192",
    gradBottomOpacity: 0.64,
    bottomStroke: "#435A6B",
    glowColor: "rgba(149, 170, 184, 0.58)",
  },
};

type AgendaMomentsProps = {
  moments: AgendaContent["moments"];
};

export function AgendaMoments({ moments }: AgendaMomentsProps) {
  return (
    <section
      aria-labelledby="agenda-moments-heading"
      className="pt-8 pb-20 sm:pt-10 sm:pb-24 lg:py-0"
    >
      <div className={AGENDA_CONTAINER}>
        <div className="text-center">
          <h2
            id="agenda-moments-heading"
            className="flex flex-wrap items-center justify-center gap-x-5 font-[Pagkaki,serif] text-[clamp(2.2rem,4.1vw,3.8rem)] leading-none uppercase tracking-[0.04em] sm:gap-x-8 lg:gap-x-10"
          >
            <span className="text-[#084973]">{moments.titleFirst}</span>
            <span className="text-[#E85026]">{moments.titleSecond}</span>
          </h2>

          <div className="relative mx-auto mt-3 inline-flex w-fit max-w-full items-center justify-center px-10 py-3 sm:mt-3.5 sm:min-w-[440px] sm:px-16 sm:py-3.5 lg:mt-4 lg:min-w-[clamp(480px,44vw,640px)] lg:-translate-y-2 lg:py-3.5">
            <BannerRibbonSvg />
            <p className="relative z-10 font-[Averia_Libre,serif] text-[clamp(0.92rem,1.25vw,1.2rem)] font-bold text-[#084973]">
              {moments.banner}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:mt-[clamp(1rem,1.8vw,2rem)] lg:-translate-y-6 lg:gap-8">
          {moments.items.map((item, index) => (
            <AgendaMomentCard
              key={item.id}
              item={item}
              index={index}
              palette={MOMENT_CLOUD_STYLES[item.tone]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
