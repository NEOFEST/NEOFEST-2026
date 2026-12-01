"use client";

import { useState } from "react";
import { SkyDewAccents } from "@/components/SkyFloatText";

type TeksEntri = {
  id: string;
  teks: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fs: number;
  color: string;
  ff: string;
};

type RegistrasiHeroInteractiveProps = {
  judulHero: TeksEntri;
  hurufNeofest: TeksEntri[];
  subHero: TeksEntri;
  judulStyle: React.CSSProperties;
  subStyle: React.CSSProperties;
};

const PORTAL_SEGMENTS = [
  { teks: "POR", className: "text-[#F3620F]", burstColor: "#F3620F" },
  { teks: "TAL", className: "text-[#084973]", burstColor: "#084973" },
  { teks: " ", className: "", burstColor: "#FFC20A" },
  { teks: "REGI", className: "text-[#FFC20A]", burstColor: "#FFC20A" },
  { teks: "sTR", className: "text-[#084973]", burstColor: "#084973" },
  { teks: "ASI", className: "text-[#F3620F]", burstColor: "#F3620F" },
] as const;

const SUB_WORD_DELAYS = [0.4, 0.5, 0.62, 0.74, 0.86, 0.96, 1.06, 1.18] as const;
const SUB_MINI_SPLASH_INDICES = new Set([2, 7]);

function RegistrasiLandingSplash() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 80"
      fill="none"
      className="registrasi-hero-splash pointer-events-none select-none"
    >
      <ellipse
        cx="180"
        cy="56"
        rx="136"
        ry="7"
        fill="rgba(255,255,255,0.48)"
        className="registrasi-splash-ripple registrasi-splash-ripple--outer"
      />
      <ellipse
        cx="180"
        cy="56"
        rx="94"
        ry="5"
        fill="rgba(255,255,255,0.72)"
        className="registrasi-splash-ripple registrasi-splash-ripple--inner"
      />
      <path d="M52 46 Q42 32 58 34 Q66 36 62 48 Z" fill="#078D8C" className="registrasi-splash-drop registrasi-splash-drop--1" />
      <ellipse cx="96" cy="40" rx="8" ry="4.5" transform="rotate(-22 96 40)" fill="#084973" className="registrasi-splash-drop registrasi-splash-drop--2" />
      <circle cx="140" cy="36" r="5" fill="#67944B" className="registrasi-splash-drop registrasi-splash-drop--3" />
      <circle cx="220" cy="36" r="4.8" fill="#DA0D1E" className="registrasi-splash-drop registrasi-splash-drop--4" />
      <ellipse cx="264" cy="40" rx="8" ry="4.5" transform="rotate(20 264 40)" fill="#F3620F" className="registrasi-splash-drop registrasi-splash-drop--5" />
      <path d="M306 46 Q316 32 320 46 Q312 52 306 46 Z" fill="#FFCC00" className="registrasi-splash-drop registrasi-splash-drop--6" />
      <circle cx="180" cy="34" r="4.4" fill="rgba(255,255,255,0.92)" className="registrasi-splash-drop registrasi-splash-drop--7" />
      <circle cx="72" cy="54" r="3.4" fill="#FFC20A" className="registrasi-splash-drop registrasi-splash-drop--8" />
      <circle cx="288" cy="54" r="3.4" fill="#67944B" className="registrasi-splash-drop registrasi-splash-drop--9" />
    </svg>
  );
}

function RegistrasiMiniSplash({ delay }: { delay: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      fill="none"
      className="registrasi-word-mini-splash pointer-events-none select-none"
      style={{ animationDelay: delay }}
    >
      <ellipse cx="14" cy="11" rx="4" ry="2.2" transform="rotate(-14 14 11)" fill="#084973" />
      <circle cx="6" cy="7" r="2.2" fill="#F3620F" />
      <circle cx="22" cy="8" r="2" fill="#FFC20A" />
      <circle cx="15" cy="4" r="1.6" fill="#67944B" />
    </svg>
  );
}

function CharClickSparkle({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      fill="none"
      className="registrasi-char-sparkle pointer-events-none select-none"
    >
      <circle cx="20" cy="16" r="10" stroke={color} strokeWidth="2.2" strokeOpacity="0.65" />
      <circle cx="8" cy="9" r="2.4" fill="#FFC20A" />
      <circle cx="32" cy="9" r="2.2" fill={color} />
      <circle cx="20" cy="4" r="2" fill="#67944B" />
    </svg>
  );
}

export function RegistrasiHeroInteractive({
  judulHero,
  hurufNeofest,
  subHero,
  judulStyle,
  subStyle,
}: RegistrasiHeroInteractiveProps) {
  const [splashKey, setSplashKey] = useState(0);
  const [portalPulses, setPortalPulses] = useState<Record<number, number>>({});
  const [neofestPulses, setNeofestPulses] = useState<Record<number, number>>({});
  const [subPulses, setSubPulses] = useState<Record<number, number>>({});

  const portalChars = PORTAL_SEGMENTS.flatMap((seg) =>
    Array.from(seg.teks).map((ch) => ({
      ch,
      className: seg.className,
      burstColor: seg.burstColor,
    })),
  );

  const subWords = subHero.teks.split(" ");

  const triggerPortalChar = (index: number) => {
    setPortalPulses((prev) => ({ ...prev, [index]: (prev[index] ?? 0) + 1 }));
  };

  const triggerNeofestChar = (index: number) => {
    setNeofestPulses((prev) => ({ ...prev, [index]: (prev[index] ?? 0) + 1 }));
    setSplashKey((prev) => prev + 1);
  };

  const triggerSubWord = (index: number) => {
    setSubPulses((prev) => ({ ...prev, [index]: (prev[index] ?? 0) + 1 }));
  };

  return (
    <>
      <h1
        data-figma-node={judulHero.id}
        className="registrasi-h1"
        style={judulStyle}
      >
        <span className="sr-only">{judulHero.teks}</span>
        <span aria-hidden="true" className="registrasi-h1-drop-top inline-flex flex-wrap items-center justify-center">
          {portalChars.map((item, idx) => {
            if (item.ch === " ") {
              return (
                <span key={`space-${idx}`} className="inline-block w-[0.26em]">
                  {"\u00A0"}
                </span>
              );
            }
            const pulseCount = portalPulses[idx] ?? 0;
            return (
              <span
                key={`portal-${idx}-${pulseCount}`}
                onClick={() => triggerPortalChar(idx)}
                style={{ "--sfi": idx } as React.CSSProperties}
                className={`registrasi-interactive-glyph sky-float-glyph sky-float-shadow-display ${item.className} ${
                  pulseCount > 0 ? "registrasi-interactive-glyph--pop" : ""
                }`}
              >
                {item.ch}
                {pulseCount > 0 ? <CharClickSparkle color={item.burstColor} /> : null}
              </span>
            );
          })}
        </span>
      </h1>

      <div className="registrasi-neofest-stage">
        <p aria-label="NEOFEST" className="registrasi-neofest-row">
          <span className="sr-only">NEOFEST</span>
          {hurufNeofest.map((e, idx) => {
            const pulseCount = neofestPulses[idx] ?? 0;
            return (
              <span
                key={e.id}
                aria-hidden="true"
                data-figma-node={e.id}
                onClick={() => triggerNeofestChar(idx)}
                className="registrasi-neofest-letter font-bold"
                style={{
                  color: e.color,
                  "--lx": `${(e.x / 1280) * 100}%`,
                  "--lw": `${(e.w / 1280) * 100}%`,
                } as React.CSSProperties}
              >
                <span
                  className="registrasi-neofest-drop"
                  style={{ animationDelay: `${(0.08 + idx * 0.035).toFixed(3)}s` }}
                >
                  <span
                    key={`char-${idx}-${pulseCount}`}
                    className={`registrasi-neofest-char ${
                      pulseCount > 0 ? "registrasi-neofest-char--pop" : ""
                    }`}
                    style={{ animationDelay: pulseCount > 0 ? "0s" : `${(1.25 + idx * 0.075).toFixed(2)}s` }}
                  >
                    {e.teks}
                  </span>
                </span>
                {pulseCount > 0 ? (
                  <CharClickSparkle key={`spark-${idx}-${pulseCount}`} color={e.color} />
                ) : null}
              </span>
            );
          })}
        </p>

        <div key={`splash-${splashKey}`} aria-hidden="true" className="registrasi-neofest-splash-wrap">
          <RegistrasiLandingSplash />
        </div>
      </div>

      <p
        data-figma-node={subHero.id}
        className="registrasi-hero-sub registrasi-pos text-center font-bold"
        style={subStyle}
      >
        <span className="sr-only">{subHero.teks}</span>
        <span aria-hidden="true" className="registrasi-sub-swing inline-block">
          <span className="sky-dew-surface sky-dew-surface--card sky-float-shadow-copy relative inline-block px-5 py-1.5">
            <SkyDewAccents />
            {subWords.map((word, index) => {
              const delay = SUB_WORD_DELAYS[index % SUB_WORD_DELAYS.length];
              const pulseCount = subPulses[index] ?? 0;
              return (
                <span key={`${word}-${index}`}>
                  {index > 0 ? " " : null}
                  <span
                    onClick={() => triggerSubWord(index)}
                    style={{ "--sfi": index } as React.CSSProperties}
                    className={`registrasi-sub-word sky-float-token relative inline-block ${
                      pulseCount > 0 ? "registrasi-sub-word--pop" : ""
                    }`}
                  >
                    <span className="text-[#084973]/22">{word}</span>
                    <span
                      className="registrasi-word-ink-hit pointer-events-none absolute inset-0 select-none text-[#084973] transition-colors duration-200"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      {word}
                    </span>
                    {SUB_MINI_SPLASH_INDICES.has(index) ? (
                      <RegistrasiMiniSplash delay={`${Math.max(0.32, delay - 0.05).toFixed(2)}s`} />
                    ) : null}
                    {pulseCount > 0 ? (
                      <CharClickSparkle key={`wspark-${index}-${pulseCount}`} color="#F3620F" />
                    ) : null}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
      </p>
    </>
  );
}
