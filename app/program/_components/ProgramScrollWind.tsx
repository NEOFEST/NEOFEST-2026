"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import styles from "./ProgramScrollWind.module.css";

type StreakStyle = CSSProperties & {
  "--dur": string;
};

type WindStreakTone = "light" | "navy";

type WindStreakConfig = {
  readonly id: string;
  readonly left: string;
  readonly width: string;
  readonly height: string;
  readonly duration: string;
  readonly delay: string;
  readonly tone: WindStreakTone;
};

const WIND_STREAKS: readonly WindStreakConfig[] = [
  { id: "w1", left: "1%", width: "4.5px", height: "340px", duration: "0.26s", delay: "-0.08s", tone: "light" },
  { id: "w2", left: "2.2%", width: "2.5px", height: "230px", duration: "0.38s", delay: "-0.28s", tone: "navy" },
  { id: "w3", left: "3.4%", width: "3.5px", height: "290px", duration: "0.3s", delay: "-0.16s", tone: "light" },
  { id: "w4", left: "4.5%", width: "2.5px", height: "190px", duration: "0.44s", delay: "-0.39s", tone: "navy" },
  { id: "w5", left: "5.5%", width: "3px", height: "250px", duration: "0.34s", delay: "-0.22s", tone: "light" },
  { id: "w6", left: "94.5%", width: "3px", height: "255px", duration: "0.35s", delay: "-0.14s", tone: "navy" },
  { id: "w7", left: "95.5%", width: "2.5px", height: "195px", duration: "0.43s", delay: "-0.36s", tone: "light" },
  { id: "w8", left: "96.6%", width: "3.5px", height: "300px", duration: "0.29s", delay: "-0.21s", tone: "navy" },
  { id: "w9", left: "97.8%", width: "2.5px", height: "225px", duration: "0.4s", delay: "-0.06s", tone: "light" },
  { id: "w10", left: "99%", width: "4.5px", height: "350px", duration: "0.27s", delay: "-0.31s", tone: "light" },
];

function windClass(name: string): string {
  return styles?.[name] ?? name;
}

export function ProgramScrollWind() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let lastY = window.scrollY;
    let idleTimer: number | undefined;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      lastY = currentY;

      if (delta > 1) {
        container.dataset.wind = "down";
      } else if (delta < -1 && window.innerWidth < 768) {
        container.dataset.wind = "idle";
      }

      if (idleTimer !== undefined) {
        window.clearTimeout(idleTimer);
      }

      idleTimer = window.setTimeout(() => {
        container.dataset.wind = "idle";
        idleTimer = undefined;
      }, 320);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (idleTimer !== undefined) {
        window.clearTimeout(idleTimer);
      }
    };
  }, []);

  const streakBase = windClass("programWindStreak");
  const streakLight = windClass("programWindStreakLight");
  const streakNavy = windClass("programWindStreakNavy");

  return (
    <div
      ref={containerRef}
      data-wind="idle"
      aria-hidden="true"
      className={windClass("programWindOverlay")}
    >
      {WIND_STREAKS.map((streak) => {
        const style: StreakStyle = {
          left: streak.left,
          width: streak.width,
          height: streak.height,
          animationDelay: streak.delay,
          "--dur": streak.duration,
        };
        const toneClass = streak.tone === "light" ? streakLight : streakNavy;

        return (
          <span
            key={streak.id}
            className={`${streakBase} ${toneClass}`}
            style={style}
          />
        );
      })}
    </div>
  );
}
