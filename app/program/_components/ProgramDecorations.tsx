import Link from "next/link";
import type { ProgramAccent } from "@/content/program";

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
  underline = false,
  className = "",
}: CtaLinkProps) {
  const { text, stroke } = ACCENT_STYLES[accent];

  return (
    <Link
      href={href}
      className={`group inline-flex flex-col items-start font-[Pagkaki,serif] text-2xl uppercase tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-3xl md:text-[2.25rem] lg:text-[2.5rem] ${text} ${className}`.trim()}
    >
      <span>{label}</span>
      {underline ? (
        <svg
          viewBox="0 0 220 14"
          preserveAspectRatio="none"
          aria-hidden="true"
          fill="none"
          className="mt-1 h-4 w-[124%] self-center transition-transform duration-200 group-hover:scale-x-105"
        >
          <path
            d="M 4 10 Q 110 2, 216 9"
            stroke={stroke}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </Link>
  );
}
