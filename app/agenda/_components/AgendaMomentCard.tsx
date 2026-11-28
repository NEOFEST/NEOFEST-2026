import type { CSSProperties } from "react";
import type { AgendaMoment } from "@/content/agenda";
import styles from "./AgendaMomentCard.module.css";
import { MomentCloudSvg } from "./AgendaShapes";

export type AgendaMomentPalette = {
  readonly glowStroke: string;
  readonly gradTop: string;
  readonly gradTopOpacity: number;
  readonly gradBottom: string;
  readonly gradBottomOpacity: number;
  readonly bottomStroke: string;
  readonly glowColor: string;
};

const FLOAT_TIMINGS: readonly {
  readonly duration: string;
  readonly delay: string;
}[] = [
  { duration: "4.2s", delay: "0s" },
  { duration: "4.8s", delay: "-1.5s" },
  { duration: "4.5s", delay: "-2.8s" },
];

function momentClass(name: string): string {
  return styles?.[name] ?? name;
}

type AgendaMomentCardProps = {
  item: AgendaMoment;
  index: number;
  palette: AgendaMomentPalette;
};

export function AgendaMomentCard({
  item,
  index,
  palette,
}: AgendaMomentCardProps) {
  const timing = FLOAT_TIMINGS[index % FLOAT_TIMINGS.length];
  const titleColor =
    item.titleAccent === "orange" ? "text-[#E85026]" : "text-[#084973]";

  const floatStyle = {
    "--float-duration": timing.duration,
    "--float-delay": timing.delay,
    "--moment-glow": palette.glowColor,
  } as CSSProperties;

  return (
    <div
      style={floatStyle}
      className={`mx-auto w-full max-w-[340px] md:max-w-none ${momentClass("agendaMomentFloatWrap")}`}
    >
      <article
        tabIndex={0}
        className={`flex aspect-[300/220] w-full flex-col items-center justify-center px-9 py-9 text-center lg:px-[clamp(1.75rem,2.6vw,2.6rem)] lg:py-[clamp(1.6rem,2.3vw,2.5rem)] ${momentClass("agendaMomentCardBody")}`}
      >
        <span
          aria-hidden="true"
          className={momentClass("agendaMomentGlowHalo")}
        />
        <MomentCloudSvg
          variantId={item.tone}
          glowStroke={palette.glowStroke}
          gradTop={palette.gradTop}
          gradTopOpacity={palette.gradTopOpacity}
          gradBottom={palette.gradBottom}
          gradBottomOpacity={palette.gradBottomOpacity}
          bottomStroke={palette.bottomStroke}
          glowGroupClassName={momentClass("agendaMomentGlowGroup")}
          sheenClassName={momentClass("agendaMomentCloudSheen")}
        />
        <div className="relative z-10 w-full">
          <h3
            className={`mx-auto max-w-[14ch] font-[Pagkaki,serif] text-[clamp(1.15rem,1.7vw,1.55rem)] uppercase leading-[1.15] tracking-[0.03em] ${titleColor}`}
          >
            {item.title}
          </h3>
          <p className="mx-auto mt-2.5 max-w-[26ch] font-[Averia_Libre,serif] text-[clamp(0.82rem,1.05vw,0.98rem)] font-semibold leading-[1.35] text-[#0B4368] lg:mt-3">
            {item.desc}
          </p>
        </div>
      </article>
    </div>
  );
}
