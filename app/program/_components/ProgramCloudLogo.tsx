"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { CloudLogoCompanionProps } from "@/components/CloudLogoCompanion";

const CloudLogoCompanion = dynamic(
  () => import("@/components/CloudLogoCompanion"),
  { ssr: false },
);

const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const PROGRAM_CONFIG: CloudLogoCompanionProps = {
  mode: "navbar-prestretch",
  originSelector: "header img",
  triggerRatio: 0.82,
  groupHopIntervalMs: 3200,
  anchorOffset: { rightRatio: 0.14, rightMaxPx: 24, bottomOffsetPx: 4 },
  perchFocusZone: { center: 0.42, min: 0.18, max: 0.72 },
  holdUntilOffscreenRule: {
    nextPerchId: "iibfe-subtitle",
    holdPerchId: "ekosistem-kampus",
  },
};

function subscribeDesktopMotion(onStoreChange: () => void): () => void {
  const desktopMq = window.matchMedia(DESKTOP_QUERY);
  const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
  desktopMq.addEventListener("change", onStoreChange);
  reducedMq.addEventListener("change", onStoreChange);
  return () => {
    desktopMq.removeEventListener("change", onStoreChange);
    reducedMq.removeEventListener("change", onStoreChange);
  };
}

function getDesktopMotionSnapshot(): boolean {
  return (
    window.matchMedia(DESKTOP_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function getServerSnapshot(): boolean {
  return false;
}

export function ProgramCloudLogo() {
  const shouldRender = useSyncExternalStore(
    subscribeDesktopMotion,
    getDesktopMotionSnapshot,
    getServerSnapshot,
  );

  return shouldRender ? <CloudLogoCompanion {...PROGRAM_CONFIG} /> : null;
}
