import { program } from "@/content/program";
import {
  ACCENT_STYLES,
  PROGRAM_HERO_CONTAINER,
  PROGRAM_TEXT_STYLES,
  WaveDivider,
} from "./ProgramDecorations";
import revealStyles from "./ProgramFloatReveal.module.css";
import styles from "./ProgramHero.module.css";

const WORD_SPLASH_DELAYS = [
  0.64, 0.42, 0.85, 0.51, 0.94, 0.46, 0.74, 0.58, 0.44, 0.81, 0.61, 0.9, 0.54,
  0.7, 0.98, 0.48, 0.77,
] as const;

const MINI_SPLASH_WORD_INDICES = new Set([1, 4, 7, 10, 12, 14]);

function heroClass(name: string): string {
  return styles?.[name] ?? name;
}

function LandingSplash() {
  const dropBase = heroClass("programHeroSplashDrop");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 90"
      fill="none"
      className={`${heroClass("programHeroSplash")} pointer-events-none absolute -bottom-10 -left-4 w-72 sm:w-80 md:-bottom-12 md:w-[26rem] lg:w-[30rem]`}
    >
      <ellipse
        cx="176"
        cy="70"
        rx="142"
        ry="8"
        fill="rgba(255,255,255,0.42)"
        className={heroClass("programHeroSplashRippleOuter")}
      />
      <ellipse
        cx="176"
        cy="70"
        rx="110"
        ry="6"
        fill="rgba(255,255,255,0.68)"
        className={heroClass("programHeroSplashRippleMid")}
      />
      <ellipse
        cx="176"
        cy="70"
        rx="78"
        ry="4.5"
        fill="rgba(255,255,255,0.9)"
        className={heroClass("programHeroSplashRippleInner")}
      />
      <path
        d="M44 58 Q32 44 50 46 Q60 48 56 60 Z"
        fill="#ef4827"
        className={`${dropBase} ${heroClass("programHeroSplashDrop1")}`}
      />
      <ellipse
        cx="82"
        cy="54"
        rx="9"
        ry="5.2"
        transform="rotate(-24 82 54)"
        fill="#084973"
        className={`${dropBase} ${heroClass("programHeroSplashDrop2")}`}
      />
      <circle
        cx="116"
        cy="50"
        r="5.5"
        fill="#ffbd12"
        className={`${dropBase} ${heroClass("programHeroSplashDrop3")}`}
      />
      <path
        d="M150 50 Q156 34 164 50 Q157 56 150 50 Z"
        fill="rgba(255,255,255,0.9)"
        className={`${dropBase} ${heroClass("programHeroSplashDrop4")}`}
      />
      <circle
        cx="192"
        cy="48"
        r="4.5"
        fill="#ef4827"
        className={`${dropBase} ${heroClass("programHeroSplashDrop5")}`}
      />
      <ellipse
        cx="228"
        cy="52"
        rx="8.5"
        ry="4.8"
        transform="rotate(20 228 52)"
        fill="#084973"
        className={`${dropBase} ${heroClass("programHeroSplashDrop6")}`}
      />
      <path
        d="M262 56 Q274 40 278 56 Q270 62 262 56 Z"
        fill="#ffbd12"
        className={`${dropBase} ${heroClass("programHeroSplashDrop7")}`}
      />
      <ellipse
        cx="296"
        cy="58"
        rx="7.5"
        ry="4.2"
        transform="rotate(28 296 58)"
        fill="#ef4827"
        className={`${dropBase} ${heroClass("programHeroSplashDrop8")}`}
      />
      <circle
        cx="62"
        cy="66"
        r="3.4"
        fill="#ffbd12"
        className={`${dropBase} ${heroClass("programHeroSplashDrop9")}`}
      />
      <circle
        cx="292"
        cy="66"
        r="3.4"
        fill="rgba(255,255,255,0.9)"
        className={`${dropBase} ${heroClass("programHeroSplashDrop10")}`}
      />
      <circle
        cx="102"
        cy="60"
        r="3.8"
        fill="#ef4827"
        className={`${dropBase} ${heroClass("programHeroSplashDrop11")}`}
      />
      <ellipse
        cx="176"
        cy="56"
        rx="6"
        ry="3.4"
        fill="#084973"
        className={`${dropBase} ${heroClass("programHeroSplashDrop12")}`}
      />
      <circle
        cx="246"
        cy="60"
        r="4"
        fill="#ffbd12"
        className={`${dropBase} ${heroClass("programHeroSplashDrop13")}`}
      />
      <circle
        cx="32"
        cy="62"
        r="3"
        fill="#084973"
        className={`${dropBase} ${heroClass("programHeroSplashDrop14")}`}
      />
      <path
        d="M316 58 Q326 46 328 58 Q322 64 316 58 Z"
        fill="#084973"
        className={`${dropBase} ${heroClass("programHeroSplashDrop15")}`}
      />
    </svg>
  );
}

function ArcSplashToDesc() {
  const arcDropBase = heroClass("programHeroArcDrop");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 36"
      fill="none"
      className={`${heroClass("programHeroArcSplash")} pointer-events-none absolute -bottom-2 -right-4 hidden h-9 w-14 md:block`}
    >
      <ellipse
        cx="14"
        cy="18"
        rx="7.5"
        ry="4"
        fill="#084973"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop1")}`}
      />
      <circle
        cx="24"
        cy="12"
        r="4.5"
        fill="#ef4827"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop2")}`}
      />
      <ellipse
        cx="10"
        cy="24"
        rx="5"
        ry="3"
        fill="#084973"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop3")}`}
      />
      <circle
        cx="30"
        cy="16"
        r="4"
        fill="#ffbd12"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop4")}`}
      />
      <ellipse
        cx="20"
        cy="10"
        rx="6"
        ry="3.2"
        fill="#084973"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop5")}`}
      />
      <circle
        cx="16"
        cy="26"
        r="3.4"
        fill="#ef4827"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop6")}`}
      />
      <ellipse
        cx="28"
        cy="22"
        rx="5.5"
        ry="3"
        fill="#084973"
        className={`${arcDropBase} ${heroClass("programHeroArcDrop7")}`}
      />
    </svg>
  );
}

function WordMiniSplash({
  delay,
  className,
}: {
  delay: string;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      fill="none"
      className={`${className} pointer-events-none absolute -top-3 left-1/2 h-5 w-6 -translate-x-1/2`}
      style={{ animationDelay: delay }}
    >
      <ellipse
        cx="14"
        cy="11"
        rx="4"
        ry="2.2"
        transform="rotate(-14 14 11)"
        fill="#084973"
      />
      <circle cx="6" cy="7" r="2.2" fill="#ef4827" />
      <circle cx="22" cy="8" r="2" fill="#ffbd12" />
      <circle cx="15" cy="4" r="1.6" fill="#084973" />
    </svg>
  );
}

export function ProgramHero() {
  const { hero, intro } = program;
  const dropTopClass = heroClass("programHeroDropTop");
  const dropMiddleClass = heroClass("programHeroDropMiddle");
  const dropBottomClass = heroClass("programHeroDropBottom");
  const jumpCharClass = heroClass("programHeroJumpChar");
  const wordInkHitClass = heroClass("programHeroWordInkHit");
  const wordMiniSplashClass = heroClass("programHeroWordMiniSplash");
  const descriptionWords = hero.description.split(" ");

  return (
    <>
      <header
        aria-labelledby="program-hero-heading"
        className="flex flex-col justify-between pb-2 pt-14 md:min-h-[calc(100svh-4.8rem)] md:pt-24 lg:pt-32 xl:pt-36"
      >
        <div
          className={`${PROGRAM_HERO_CONTAINER} flex flex-1 flex-col justify-between pb-4 md:pb-8`}
        >
          <div className="max-w-4xl">
            <div className={revealStyles?.heroLine1 ?? "heroLine1"}>
              <p
                className={`${dropTopClass} font-[Pagkaki,serif] text-2xl uppercase leading-tight tracking-[0.06em] sm:text-3xl md:text-[2.6rem] lg:text-[3.1rem] xl:text-[3.5rem] ${ACCENT_STYLES.navy.text}`}
              >
                {hero.eyebrow}
              </p>
            </div>
            <h1
              id="program-hero-heading"
              className="font-[Pagkaki,serif] uppercase"
            >
              <span className={`block ${revealStyles?.heroLine2 ?? "heroLine2"}`}>
                <span
                  className={`${dropMiddleClass} block text-6xl leading-[0.84] sm:text-7xl md:text-[6.75rem] lg:text-[8.25rem] xl:text-[9.5rem] ${ACCENT_STYLES.navy.text}`}
                >
                  {hero.titleMain}
                </span>
              </span>
              <span className={`-mt-1 block md:-mt-2 ${revealStyles?.heroLine3 ?? "heroLine3"}`}>
                <span className="relative inline-block">
                  <span
                    aria-label={hero.titleAccent}
                    className={`${dropBottomClass} block text-5xl leading-[0.92] sm:text-6xl md:text-[5.5rem] lg:text-[6.75rem] xl:text-[7.75rem] ${ACCENT_STYLES.orange.text}`}
                  >
                    {Array.from(hero.titleAccent).map((char, index) => (
                      <span
                        key={`${char}-${index}`}
                        aria-hidden="true"
                        className={jumpCharClass}
                        style={{
                          animationDelay: `${(1.25 + index * 0.07).toFixed(2)}s`,
                        }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </span>
                  <LandingSplash />
                  <ArcSplashToDesc />
                </span>
              </span>
            </h1>
          </div>

          <div
            className={`max-md:mt-6 max-w-xl md:ml-auto md:mt-auto lg:max-w-[660px] ${revealStyles?.heroDesc ?? "heroDesc"}`}
          >
            <div className={heroClass("programHeroDescSwing")}>
              <p className="text-left font-[Averia_Libre,serif] text-base font-bold leading-snug sm:text-lg md:text-right lg:text-[1.35rem] xl:text-[1.45rem]">
                <span className="sr-only">{hero.description}</span>
                <span aria-hidden="true">
                  {descriptionWords.map((word, index) => {
                    const delay =
                      WORD_SPLASH_DELAYS[index % WORD_SPLASH_DELAYS.length];

                    return (
                      <span key={`${word}-${index}`}>
                        {index > 0 ? " " : null}
                        <span className="relative inline-block">
                          <span className="text-[#084973]/22">{word}</span>
                          <span
                            className={`pointer-events-none absolute inset-0 select-none ${PROGRAM_TEXT_STYLES.body} ${wordInkHitClass}`}
                            style={{ animationDelay: `${delay}s` }}
                          >
                            {word}
                          </span>
                          {MINI_SPLASH_WORD_INDICES.has(index) ? (
                            <WordMiniSplash
                              delay={`${Math.max(0.35, delay - 0.05).toFixed(2)}s`}
                              className={wordMiniSplashClass}
                            />
                          ) : null}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mb-2 mt-4 max-md:mb-4 max-md:mt-8">
          <WaveDivider variant="hero" />
        </div>
      </header>

      <section
        id="empat-pilar"
        aria-labelledby="program-intro-heading"
        className="scroll-mt-24 pb-4 pt-10 text-center max-md:pb-14 md:pb-6 md:pt-14"
      >
        <div className={PROGRAM_HERO_CONTAINER}>
          <div className={revealStyles?.heroIntro ?? "heroIntro"}>
            <h2
              id="program-intro-heading"
              className={`font-[Pagkaki,serif] text-4xl uppercase leading-tight sm:text-5xl md:text-6xl lg:text-[4.5rem] ${ACCENT_STYLES.navy.text}`}
            >
              {intro.heading}
            </h2>

            <p
              className={`mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-[Averia_Libre,serif] text-sm font-bold uppercase tracking-[0.18em] max-md:flex-col max-md:gap-1.5 sm:text-base md:text-lg ${PROGRAM_TEXT_STYLES.tagline}`}
            >
              {intro.taglines.map((tagline, index) => (
                <span
                  key={tagline}
                  className="inline-flex items-center md:gap-3"
                >
                  {index > 0 ? (
                    <span aria-hidden="true" className="hidden md:inline">
                      •
                    </span>
                  ) : null}
                  <span>{tagline}</span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
