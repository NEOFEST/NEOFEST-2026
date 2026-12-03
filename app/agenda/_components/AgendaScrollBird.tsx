"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const AgendaScrollBirdCanvas = dynamic(
  () => import("./AgendaScrollBirdCanvas"),
  { ssr: false },
);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotionPreference(onStoreChange: () => void): () => void {
  const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
  reducedMq.addEventListener("change", onStoreChange);
  return () => {
    reducedMq.removeEventListener("change", onStoreChange);
  };
}

function getMotionSnapshot(): boolean {
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function AgendaScrollBird() {
  const shouldRender = useSyncExternalStore(
    subscribeMotionPreference,
    getMotionSnapshot,
    getServerSnapshot,
  );

  return shouldRender ? <AgendaScrollBirdCanvas /> : null;
}
