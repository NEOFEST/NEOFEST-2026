"use client";

import { useEffect } from "react";

export function SinematikAgenda() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const elemenGulir = Array.from(
      document.querySelectorAll<HTMLElement>("[data-gulir]"),
    );
    if (elemenGulir.length === 0) return;

    const kurangiGerak = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (kurangiGerak) {
      elemenGulir.forEach((el) => {
        el.dataset.terlihat = "true";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.dataset.terlihat = "true";
          } else {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.92) {
              el.dataset.terlihat = "false";
            }
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );

    elemenGulir.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
