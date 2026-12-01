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

const AGENDA_CONFIG: CloudLogoCompanionProps = {
  mode: "handoff",
  originSelector: "#ag-ujung-jalan",
  triggerRatio: 0.78,
  groupHopIntervalMs: 3000,
  anchorOffset: { rightRatio: 0.16, rightMaxPx: 28, bottomOffsetPx: -6 },
  perchFocusZone: { center: 0.48, min: 0.15, max: 0.82 },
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

export function AgendaCloudLogo() {
  const shouldRender = useSyncExternalStore(
    subscribeDesktopMotion,
    getDesktopMotionSnapshot,
    getServerSnapshot,
  );

  return shouldRender ? <CloudLogoCompanion {...AGENDA_CONFIG} /> : null;
}
