"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { CloudLogoCompanionProps } from "@/components/CloudLogoCompanion";

const CloudLogoCompanion = dynamic(
  () => import("@/components/CloudLogoCompanion"),
  { ssr: false },
);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 767px)";

const PROGRAM_DESKTOP_CONFIG: CloudLogoCompanionProps = {
  mode: "handoff",
  originSelector: "#empat-pilar",
  triggerRatio: 0.82,
  groupHopIntervalMs: 3200,
  allowMobile: true,
  anchorOffset: { rightRatio: 0.14, rightMaxPx: 24, bottomOffsetPx: 4 },
  perchFocusZone: { center: 0.42, min: 0.18, max: 0.72 },
  holdUntilOffscreenRule: {
    nextPerchId: "iibfe-subtitle",
    holdPerchId: "ekosistem-kampus",
  },
};

const PROGRAM_MOBILE_CONFIG: CloudLogoCompanionProps = {
  mode: "handoff",
  originSelector: "#empat-pilar",
  triggerRatio: 0.78,
  groupHopIntervalMs: 3200,
  allowMobile: true,
  anchorOffset: { rightRatio: 0.12, rightMaxPx: 18, bottomOffsetPx: 4 },
  perchFocusZone: { center: 0.42, min: 0.18, max: 0.72 },
  holdUntilOffscreenRule: {
    nextPerchId: "iibfe-subtitle",
    holdPerchId: "ekosistem-kampus",
  },
};

type CompanionViewportMode = "off" | "mobile" | "desktop";

function subscribeViewportMode(onStoreChange: () => void): () => void {
  const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
  const mobileMq = window.matchMedia(MOBILE_QUERY);
  reducedMq.addEventListener("change", onStoreChange);
  mobileMq.addEventListener("change", onStoreChange);
  return () => {
    reducedMq.removeEventListener("change", onStoreChange);
    mobileMq.removeEventListener("change", onStoreChange);
  };
}

function getViewportModeSnapshot(): CompanionViewportMode {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return "off";
  return window.matchMedia(MOBILE_QUERY).matches ? "mobile" : "desktop";
}

function getServerSnapshot(): CompanionViewportMode {
  return "off";
}

export function ProgramCloudLogo() {
  const viewportMode = useSyncExternalStore(
    subscribeViewportMode,
    getViewportModeSnapshot,
    getServerSnapshot,
  );

  if (viewportMode === "off") return null;

  return (
    <CloudLogoCompanion
      {...(viewportMode === "mobile"
        ? PROGRAM_MOBILE_CONFIG
        : PROGRAM_DESKTOP_CONFIG)}
    />
  );
}
