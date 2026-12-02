"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./ProgramFloatReveal.module.css";

export type ProgramRevealVariant =
  | "drift"
  | "pop"
  | "tilt-left"
  | "tilt-right"
  | "cta";

type ProgramFloatRevealProps = {
  children: ReactNode;
  variant?: ProgramRevealVariant;
  delay?: number;
  className?: string;
};

export function ProgramFloatReveal({
  children,
  variant = "drift",
  delay = 0,
  className = "",
}: ProgramFloatRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{
    visible: boolean;
    dir: "down" | "up";
  }>({ visible: false, dir: "down" });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      const raf = window.requestAnimationFrame(() =>
        setState({ visible: true, dir: "down" }),
      );
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;

        if (entry.isIntersecting) {
          setState((prev) =>
            prev.visible ? prev : { ...prev, visible: true },
          );
          return;
        }

        if (entry.boundingClientRect.bottom < 0) {
          setState({ visible: false, dir: "up" });
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setState({ visible: false, dir: "down" });
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = styles?.programReveal ?? "programReveal";
  const appliedDelay = state.dir === "down" ? delay : 0;

  return (
    <div
      ref={ref}
      data-visible={state.visible ? "true" : "false"}
      data-dir={state.dir}
      data-variant={variant}
      style={appliedDelay ? { transitionDelay: `${appliedDelay}ms` } : undefined}
      className={`${revealClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
