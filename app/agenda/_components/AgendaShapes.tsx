import styles from "./AgendaPage.module.css";

export const AGENDA_CONTAINER =
  "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export function agendaClass(name: string): string {
  return styles?.[name] ?? name;
}

type CloudBackdropSvgProps = {
  fill: string;
  stroke?: string;
  variant?: "hero" | "pill" | "week" | "card";
  className?: string;
};

export function CloudBackdropSvg({
  fill,
  stroke = "none",
  variant = "card",
  className = "",
}: CloudBackdropSvgProps) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 540 190"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
      >
        <path
          d="M 48 176 C 18 176 8 156 14 132 C 18 114 34 102 48 98 C 44 68 62 42 94 42 C 110 42 122 48 130 56 C 148 22 188 8 228 18 C 246 22 260 32 270 44 C 288 18 326 10 358 24 C 378 32 392 48 398 66 C 424 58 456 64 476 82 C 504 86 524 110 526 138 C 528 162 510 176 482 176 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke === "none" ? 0 : 2}
        />
      </svg>
    );
  }

  if (variant === "pill") {
    return (
      <svg
        viewBox="0 0 460 128"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
      >
        <path
          d="M 42 118 C 16 118 8 102 12 84 C 14 70 26 60 40 58 C 44 36 66 24 94 30 C 114 10 156 6 188 20 C 216 6 266 6 294 22 C 324 12 362 18 380 40 C 406 38 432 48 442 68 C 452 88 444 118 414 118 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke === "none" ? 0 : 2}
        />
      </svg>
    );
  }

  if (variant === "week") {
    return (
      <svg
        viewBox="0 0 360 112"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
      >
        <path
          d="M 6 56 C 24 22, 68 8, 108 24 C 134 4, 226 4, 252 24 C 292 8, 336 22, 354 56 C 336 90, 292 104, 252 88 C 226 108, 134 108, 108 88 C 68 104, 24 90, 6 56 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke === "none" ? 0 : 2}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    >
      <path
        d="M 56 196 C 24 196 8 172 12 140 C 14 114 32 96 54 92 C 58 54 92 28 134 34 C 156 14 204 12 232 32 C 272 24 308 48 314 86 C 338 92 352 114 348 144 C 344 174 324 196 294 196 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke === "none" ? 0 : 2.5}
      />
    </svg>
  );
}

export function RoadmapCloudSvg({
  mirrored = false,
  className = "",
}: {
  mirrored?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 116"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${
        mirrored ? "-scale-x-100" : ""
      } ${className}`.trim()}
    >
      <path
        d="M 26 112 C 10 112, 2 98, 6 82 C 9 70, 17 64, 24 60 C 20 44, 34 28, 54 30 C 62 31, 69 34, 74 38 C 84 22, 106 16, 126 22 C 134 24, 140 28, 145 32 C 156 14, 184 8, 206 20 C 220 28, 228 40, 230 52 C 246 56, 256 70, 254 86 C 252 102, 242 112, 228 112 Z"
        fill="rgba(255, 250, 236, 0.80)"
      />
    </svg>
  );
}

const MOMENT_CLOUD_PATH =
  "M 62 194 C 36 188, 28 164, 34 140 C 37 128, 38 118, 34 106 C 24 78, 40 42, 76 34 C 98 29, 116 34, 128 42 C 148 26, 196 22, 232 38 C 262 51, 274 82, 266 110 C 262 122, 263 132, 268 144 C 274 166, 262 190, 236 195 C 190 203, 108 203, 62 194 Z";

export function MomentCloudSvg({
  variantId,
  glowStroke,
  gradTop,
  gradTopOpacity,
  gradBottom,
  gradBottomOpacity,
  bottomStroke,
  glowGroupClassName = "",
  sheenClassName = "",
  className = "",
}: {
  variantId: string;
  glowStroke: string;
  gradTop: string;
  gradTopOpacity: number;
  gradBottom: string;
  gradBottomOpacity: number;
  bottomStroke: string;
  glowGroupClassName?: string;
  sheenClassName?: string;
  className?: string;
}) {
  const gradId = `moment-grad-${variantId}`;

  return (
    <svg
      viewBox="0 0 300 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ overflow: "visible" }}
      className={`pointer-events-none absolute inset-0 z-[1] h-full w-full ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={gradTop}
            stopOpacity={gradTopOpacity}
          />
          <stop
            offset="100%"
            stopColor={gradBottom}
            stopOpacity={gradBottomOpacity}
          />
        </linearGradient>
      </defs>

      <g className={glowGroupClassName}>
        <path
          d={MOMENT_CLOUD_PATH}
          fill="none"
          stroke={glowStroke}
          strokeWidth={32}
          strokeOpacity="0.06"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={MOMENT_CLOUD_PATH}
          fill="none"
          stroke={glowStroke}
          strokeWidth={20}
          strokeOpacity="0.14"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={MOMENT_CLOUD_PATH}
          fill="none"
          stroke={glowStroke}
          strokeWidth={10}
          strokeOpacity="0.26"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>

      <path d={MOMENT_CLOUD_PATH} fill={`url(#${gradId})`} />

      <path
        d="M 54 62 C 68 46, 94 42, 114 48"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.38"
        strokeWidth={6}
        strokeLinecap="round"
        className={sheenClassName}
      />
      <path
        d="M 206 46 C 224 44, 240 50, 250 61"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.38"
        strokeWidth={6}
        strokeLinecap="round"
        className={sheenClassName}
      />

      <path
        d="M 54 156 C 60 176, 76 184, 96 185"
        fill="none"
        stroke={bottomStroke}
        strokeOpacity="0.36"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path
        d="M 264 158 C 258 176, 244 184, 224 185"
        fill="none"
        stroke={bottomStroke}
        strokeOpacity="0.36"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BannerRibbonSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    >
      <path
        d="M 14 10 Q 145 2, 280 12 Q 415 2, 546 11 L 556 54 Q 418 62, 280 52 Q 142 62, 4 54 Z"
        fill="rgba(252, 214, 104, 0.94)"
      />
    </svg>
  );
}
