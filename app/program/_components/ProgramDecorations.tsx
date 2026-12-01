import Link from "next/link";
import type { ProgramAccent } from "@/content/program";
import ctaStyles from "./ProgramCtaButton.module.css";

export const PROGRAM_CONTAINER =
  "mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16";
export const PROGRAM_HERO_CONTAINER =
  "mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16";

export const ACCENT_STYLES: Record<
  ProgramAccent,
  { readonly text: string; readonly stroke: string }
> = {
  navy: {
    text: "text-[#084973]",
    stroke: "#084973",
  },
  orange: {
    text: "text-[#ef4827]",
    stroke: "#ef4827",
  },
  green: {
    text: "text-[#648e42]",
    stroke: "#648e42",
  },
  teal: {
    text: "text-[#17919c]",
    stroke: "#17919c",
  },
};

export const PROGRAM_TEXT_STYLES = {
  body: ACCENT_STYLES.navy.text,
  tagline: "text-[#a67400]",
} as const;

export type WaveVariant = "hero" | "gentle" | "stage" | "interactive";

const WAVE_PATHS: Record<WaveVariant, string> = {
  hero: "M 30 78 Q 220 38, 450 66 T 920 34 Q 1060 22, 1170 46",
  gentle: "M 40 58 Q 400 25, 760 46 T 1160 25",
  stage: "M 40 70 Q 260 12, 620 38 T 1160 25",
  interactive: "M 20 72 Q 190 36, 360 66 T 740 34 Q 950 18, 1180 44",
};

type WaveDividerProps = {
  variant: WaveVariant;
  className?: string;
};

export function WaveDivider({ variant, className = "" }: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      className={`block h-14 w-full px-4 md:h-20 md:px-10 ${className}`.trim()}
    >
      <path
        d={WAVE_PATHS[variant]}
        stroke="rgba(255,255,255,0.92)"
        strokeWidth={8}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const CTA_BADGE_BG: Record<ProgramAccent, string> = {
  green: "bg-[#648e42]",
  navy: "bg-[#084973]",
  teal: "bg-[#17919c]",
  orange: "bg-[#ef4827]",
};

type CtaLinkProps = {
  href: string;
  label: string;
  accent: ProgramAccent;
  underline?: boolean;
  className?: string;
};

export function CtaLink({
  href,
  label,
  accent,
  className = "",
}: CtaLinkProps) {
  const { text, stroke } = ACCENT_STYLES[accent];
  const ctaLinkClass = ctaStyles?.ctaLink ?? "ctaLink";
  const ctaBadgeClass = ctaStyles?.ctaBadge ?? "ctaBadge";
  const ctaArrowClass = ctaStyles?.ctaArrow ?? "ctaArrow";
  const ctaCurveClass = ctaStyles?.ctaCurve ?? "ctaCurve";

  return (
    <Link
      href={href}
      className={`group relative inline-flex min-h-[44px] select-none flex-col items-center justify-center rounded-lg px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2 ${ctaLinkClass} ${text} ${className}`.trim()}
    >
      <span className="inline-flex items-center gap-2.5 md:gap-3">
        <span className="font-[Pagkaki,serif] text-[18px] uppercase leading-none tracking-[0.04em] sm:text-[20px] md:text-[24px]">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#fffdf7] md:h-8 md:w-8 ${CTA_BADGE_BG[accent]} ${ctaBadgeClass}`}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className={`h-3.5 w-3.5 md:h-4 md:w-4 ${ctaArrowClass}`}
          >
            <path
              d="M4 10H16M16 10L11 5M16 10L11 15"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>

      <svg
        viewBox="0 0 220 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        className={`mt-1.5 h-3 w-full self-center ${ctaCurveClass}`}
      >
        <path
          d="M 4 10 Q 110 2, 216 9"
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      </svg>
    </Link>
  );
}
