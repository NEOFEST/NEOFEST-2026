"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import styles from "./ProgramFloatReveal.module.css";

type FloatSubscriber = {
  el: HTMLDivElement;
  depth: number;
  lastLiftY: number;
};

const subscribers = new Set<FloatSubscriber>();

let listening = false;
let rafId: number | null = null;

function updateAll() {
  rafId = null;
  if (typeof window === "undefined") return;

  const vh = window.innerHeight || 1;
  const startY = vh * 0.24;
  const rangeY = vh * 0.58;

  for (const sub of subscribers) {
    const rect = sub.el.getBoundingClientRect();
    const naturalTop = rect.top - sub.lastLiftY;

    if (naturalTop >= startY) {
      if (sub.lastLiftY !== 0) {
        sub.lastLiftY = 0;
        sub.el.style.transform = "translate3d(0, 0, 0)";
        sub.el.style.opacity = "1";
      }
      continue;
    }

    const raw = Math.min(Math.max((startY - naturalTop) / rangeY, 0), 1);
    const eased = raw * raw;
    const liftY = -eased * 34 * sub.depth;
    const scale = 1 - eased * 0.03;
    const opacity = 1 - eased * 0.52;

    sub.lastLiftY = liftY;
    sub.el.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    sub.el.style.opacity = opacity.toFixed(3);
  }
}

function scheduleUpdate() {
  if (rafId !== null || typeof window === "undefined") return;
  rafId = window.requestAnimationFrame(updateAll);
}

function subscribe(sub: FloatSubscriber) {
  subscribers.add(sub);
  if (!listening && typeof window !== "undefined") {
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    listening = true;
  }
  updateAll();
}

function unsubscribe(sub: FloatSubscriber) {
  subscribers.delete(sub);
  sub.lastLiftY = 0;
  sub.el.style.transform = "translate3d(0, 0, 0)";
  sub.el.style.opacity = "1";

  if (subscribers.size === 0 && listening && typeof window !== "undefined") {
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    listening = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }
}

type ProgramFloatRevealProps = {
  children: ReactNode;
  delayMs?: number;
  distancePx?: number;
  depth?: number;
  className?: string;
};

export function ProgramFloatReveal({
  children,
  delayMs = 0,
  depth,
  className = "",
}: ProgramFloatRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const computedDepth = depth ?? (delayMs > 0 ? 1.22 : 1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const sub: FloatSubscriber = { el, depth: computedDepth, lastLiftY: 0 };
    subscribe(sub);

    return () => {
      unsubscribe(sub);
    };
  }, [computedDepth]);

  const layerClass = styles?.programFloatLayer ?? "programFloatLayer";

  return (
    <div ref={ref} className={`${layerClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
