"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./CloudLogoCompanion.module.css";

const LOGO_SRC = "/images/Logo-Neofest.png";
const TETHER_REST_LENGTH = 38;
const LOGO_SIZE = 54;
const FLOOR_PADDING = 6;

const ANCHOR_LEAD_SPEED = 14;
const RUBBER_STIFFNESS = 42;
const RUBBER_DAMPING = 9.2;
const BASE_TETHER_WIDTH = 4;
const MIN_TETHER_WIDTH = 2.2;

const SWING_STIFFNESS = 52;
const SWING_DAMPING = 3.2;
const GROUP_HOP_DURATION_MS = 820;
const GROUP_HOP_ARC_PX = 56;
const MAX_FOLLOW_PULL = 170;
const FOLLOW_RELEASE_RADIUS = 240;

export type CloudLogoCompanionProps = {
  /** Mode transisi awal: pre-stretch dari Navbar (/program) atau handoff dari elemen (/agenda) */
  mode?: "navbar-prestretch" | "handoff";
  /** Selector elemen asal logo sebelum aktif */
  originSelector?: string;
  /** Rasio tinggi viewport saat perch pertama mulai memicu logo aktif */
  triggerRatio?: number;
  /** Interval lompat otomatis antar perch dalam 1 grup (ms) */
  groupHopIntervalMs?: number;
  /** Offset posisi jangkar awan relatif terhadap kotak perch */
  anchorOffset?: {
    readonly rightRatio: number;
    readonly rightMaxPx: number;
    readonly bottomOffsetPx: number;
  };
  /** Zona fokus vertikal untuk memilih perch aktif (rasio tinggi viewport) */
  perchFocusZone?: {
    readonly center: number;
    readonly min: number;
    readonly max: number;
  };
  /** Opsional: izinkan aktif di layar mobile (< 768px) */
  allowMobile?: boolean;
  /** Opsional: tahan logo di holdPerchId sampai tertutup batas atas layar sebelum pindah ke nextPerchId */
  holdUntilOffscreenRule?: {
    readonly nextPerchId: string;
    readonly holdPerchId: string;
  };
};

type ActiveHop = {
  startTime: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  fromAngle: number;
  toAngle: number;
  targetPerch: HTMLElement;
  dir: number;
};

const DEFAULT_ANCHOR_OFFSET = {
  rightRatio: 0.14,
  rightMaxPx: 24,
  bottomOffsetPx: 4,
} as const;

const DEFAULT_FOCUS_ZONE = {
  center: 0.42,
  min: 0.18,
  max: 0.72,
} as const;

function cloudClass(name: string): string {
  return styles?.[name] ?? name;
}

function applyRubberBand(dx: number, dy: number): { x: number; y: number } {
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return { x: 0, y: 0 };
  const clamped = MAX_FOLLOW_PULL * Math.tanh(dist / MAX_FOLLOW_PULL);
  const ratio = clamped / dist;
  return { x: dx * ratio, y: dy * ratio };
}

function computeHangTargets(
  el: HTMLElement,
  vw: number,
  vh: number,
  floorY: number,
  offset: {
    readonly rightRatio: number;
    readonly rightMaxPx: number;
    readonly bottomOffsetPx: number;
  },
): { anchorX: number; anchorY: number; hangX: number; hangY: number } {
  const rect = el.getBoundingClientRect();
  const anchorX = Math.min(
    vw - 44,
    rect.right - Math.min(rect.width * offset.rightRatio, offset.rightMaxPx),
  );
  const anchorY = Math.min(
    vh - 10,
    Math.max(12, rect.bottom + offset.bottomOffsetPx),
  );
  const naturalHangY = anchorY + TETHER_REST_LENGTH;
  const hangX = anchorX - LOGO_SIZE / 2;
  const hangY = Math.min(floorY, naturalHangY);
  return { anchorX, anchorY, hangX, hangY };
}

function findActivePerch(
  perches: HTMLElement[],
  vh: number,
  zone: { readonly center: number; readonly min: number; readonly max: number },
): HTMLElement | null {
  if (perches.length === 0) return null;

  const focusCenter = vh * zone.center;
  const minZone = vh * zone.min;
  const maxZone = vh * zone.max;

  let bestInZone: HTMLElement | null = null;
  let bestDist = Number.POSITIVE_INFINITY;

  for (const el of perches) {
    const top = el.getBoundingClientRect().top;
    if (top >= minZone && top <= maxZone) {
      const dist = Math.abs(top - focusCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestInZone = el;
      }
    }
  }

  if (bestInZone) return bestInZone;

  const firstTop = perches[0].getBoundingClientRect().top;
  if (firstTop > maxZone) return perches[0];

  const lastTop = perches[perches.length - 1].getBoundingClientRect().top;
  if (lastTop < minZone) return perches[perches.length - 1];

  let closest = perches[0];
  let closestDist = Math.abs(firstTop - focusCenter);
  for (const el of perches) {
    const dist = Math.abs(el.getBoundingClientRect().top - focusCenter);
    if (dist < closestDist) {
      closestDist = dist;
      closest = el;
    }
  }
  return closest;
}

export default function CloudLogoCompanion({
  mode = "navbar-prestretch",
  originSelector = "header img",
  triggerRatio = 0.82,
  groupHopIntervalMs = 3200,
  anchorOffset = DEFAULT_ANCHOR_OFFSET,
  perchFocusZone = DEFAULT_FOCUS_ZONE,
  allowMobile = false,
  holdUntilOffscreenRule,
}: CloudLogoCompanionProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tetherGroupRef = useRef<SVGGElement>(null);
  const tetherShadowRef = useRef<SVGPathElement>(null);
  const tetherPathRef = useRef<SVGPathElement>(null);
  const anchorCloudRef = useRef<SVGGElement>(null);
  const snapPuffRef = useRef<SVGGElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const swingPivotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!allowMobile && window.innerWidth < 768) return;

    const svgEl = svgRef.current;
    const tetherGroup = tetherGroupRef.current;
    const tetherShadow = tetherShadowRef.current;
    const tetherPath = tetherPathRef.current;
    const anchorCloud = anchorCloudRef.current;
    const snapPuff = snapPuffRef.current;
    const logoWrap = logoWrapRef.current;
    const swingPivot = swingPivotRef.current;

    if (
      !svgEl ||
      !tetherGroup ||
      !tetherShadow ||
      !tetherPath ||
      !anchorCloud ||
      !snapPuff ||
      !logoWrap ||
      !swingPivot
    ) {
      return;
    }

    const cutCls = cloudClass("cloudCompanionTetherCut");
    const connectedCls = cloudClass("cloudCompanionTetherConnected");
    const puffActiveCls = cloudClass("cloudCompanionSnapPuffActive");
    const pushedCls = cloudClass("cloudCompanionLogoPushed");
    const landedCls = cloudClass("cloudCompanionLogoLanded");
    const hangingCls = cloudClass("cloudCompanionLogoHanging");
    const restingCls = cloudClass("cloudCompanionLogoResting");
    const draggingCls = cloudClass("cloudCompanionLogoDragging");

    const originEl = document.querySelector<HTMLElement>(originSelector);
    const perches = Array.from(
      document.querySelectorAll<HTMLElement>("[data-logo-perch]"),
    );

    let cachedFloorY = window.innerHeight - LOGO_SIZE - FLOOR_PADDING;

    const initialRect = originEl?.getBoundingClientRect();
    let currentX = initialRect
      ? initialRect.left
      : mode === "handoff"
        ? window.innerWidth * 0.45
        : 48;
    let currentY = initialRect
      ? mode === "handoff"
        ? initialRect.top
        : Math.max(4, initialRect.top)
      : mode === "handoff"
        ? window.innerHeight * 0.4
        : 20;
    let targetX = currentX;
    let targetY = currentY;
    let logoVelX = 0;
    let logoVelY = 0;

    let currentAnchorX = currentX + LOGO_SIZE / 2;
    let currentAnchorY = mode === "handoff" ? currentY : 0;
    let targetAnchorX = currentAnchorX;
    let targetAnchorY = currentAnchorY;

    let currentSvgOpacity = 0;
    let targetSvgOpacity = 0;
    let currentLogoOpacity = 0;
    let targetLogoOpacity = 0;

    let isDetached = false;
    let isPreStretching = false;
    let preStretchLogoX = initialRect ? initialRect.left : 48;
    let preStretchLogoY = initialRect ? initialRect.top : -44;
    let currentAngle = 0;
    let targetAngle = 0;
    let pushBoostY = 0;
    let swingAngle = 0;
    let swingVelocity = 0;
    let lastScrollY = window.scrollY;

    let isFollowingCursor = false;
    let followOffsetX = 0;
    let followOffsetY = 0;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let followVelX = 0;

    let activePerchEl: HTMLElement | null = null;
    let activePerchId: string | null = null;
    let isScrolling = false;
    let isSnapping = false;
    let isHoveringLogo = false;
    let activeHop: ActiveHop | null = null;

    let lastLogoTransform = "";
    let lastLogoOpacity = "";
    let lastSvgOpacity = "";
    let lastPivotTransform = "";
    let lastAnchorTransform = "";
    let lastTetherPath = "";
    let lastTetherWidth = "";
    let lastShadowWidth = "";

    let rafId: number | null = null;
    let lastTime = 0;
    let idleTimer: number | null = null;
    let snapTimer: number | null = null;
    let groupHopTimer: number | null = null;
    let puffRafId: number | null = null;
    let animRafId: number | null = null;

    const getPerchGroupMembers = (el: HTMLElement | null): HTMLElement[] => {
      if (!el) return [];
      const group = el.dataset.logoPerchGroup;
      if (!group) return [];
      return perches.filter((item) => item.dataset.logoPerchGroup === group);
    };

    const clearGroupHop = () => {
      if (groupHopTimer !== null) {
        window.clearTimeout(groupHopTimer);
        groupHopTimer = null;
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const cutTetherWithPuff = (midX: number, midY: number) => {
      isSnapping = true;
      snapPuff.setAttribute(
        "transform",
        `translate(${midX.toFixed(1)}, ${midY.toFixed(1)})`,
      );
      snapPuff.classList.remove(puffActiveCls);
      if (puffRafId !== null) window.cancelAnimationFrame(puffRafId);
      puffRafId = window.requestAnimationFrame(() => {
        snapPuff.classList.add(puffActiveCls);
        puffRafId = null;
      });

      tetherGroup.classList.remove(connectedCls);
      tetherGroup.classList.add(cutCls);
      tetherGroup.style.opacity = "0";
    };

    const reconnectTether = () => {
      tetherGroup.classList.remove(cutCls);
      tetherGroup.classList.add(connectedCls);
      tetherGroup.style.opacity = "1";
      isSnapping = false;
    };

    const triggerSnap = (midX: number, midY: number) => {
      cutTetherWithPuff(midX, midY);

      if (snapTimer !== null) window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => {
        reconnectTether();
        snapTimer = null;
        ensureLoop();
      }, 140);
    };

    const triggerLogoClass = (cls: string) => {
      logoWrap.classList.remove(pushedCls, landedCls, hangingCls, restingCls);
      if (animRafId !== null) window.cancelAnimationFrame(animRafId);
      animRafId = window.requestAnimationFrame(() => {
        logoWrap.classList.add(cls);
        animRafId = null;
      });
    };

    const scheduleGroupHop = () => {
      clearGroupHop();
      if (!isDetached || isPreStretching || targetLogoOpacity <= 0.5) return;

      const members = getPerchGroupMembers(activePerchEl);
      if (members.length < 2) return;

      groupHopTimer = window.setTimeout(() => {
        groupHopTimer = null;

        if (!isDetached || isPreStretching || targetLogoOpacity <= 0.5) return;
        if (
          document.hidden ||
          isHoveringLogo ||
          isScrolling ||
          isFollowingCursor
        ) {
          scheduleGroupHop();
          return;
        }

        const currentMembers = getPerchGroupMembers(activePerchEl);
        if (currentMembers.length < 2 || !activePerchEl) return;

        const idx = currentMembers.indexOf(activePerchEl);
        const nextPerch =
          currentMembers[(idx + 1) % currentMembers.length] ?? currentMembers[0];

        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 1;
        const nextHang = computeHangTargets(
          nextPerch,
          vw,
          vh,
          cachedFloorY,
          anchorOffset,
        );
        const dir = nextHang.hangX >= currentX ? 1 : -1;

        logoWrap.classList.remove(hangingCls, restingCls);
        if (snapTimer !== null) {
          window.clearTimeout(snapTimer);
          snapTimer = null;
        }
        const midX = (currentAnchorX + currentX + LOGO_SIZE / 2) * 0.5;
        const midY = (currentAnchorY + currentY + 3) * 0.5;
        cutTetherWithPuff(midX, midY);

        activePerchEl = nextPerch;
        activePerchId = nextPerch.dataset.logoPerch ?? null;

        const baseAngle = Math.round(currentAngle / 360) * 360;
        activeHop = {
          startTime: performance.now(),
          fromX: currentX,
          fromY: currentY,
          toX: nextHang.hangX,
          toY: nextHang.hangY,
          fromAngle: currentAngle,
          toAngle: baseAngle + dir * 360,
          targetPerch: nextPerch,
          dir,
        };

        logoVelX = 0;
        logoVelY = 0;
        targetX = nextHang.hangX;
        targetY = nextHang.hangY;
        targetAnchorX = nextHang.anchorX;
        targetAnchorY = nextHang.anchorY;
        targetAngle = activeHop.toAngle;

        ensureLoop();
      }, groupHopIntervalMs);
    };

    const applySwingImpulse = (clientX: number, strength: number) => {
      if (!isDetached) return;
      const rect = logoWrap.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const dir = clientX <= centerX ? -1 : 1;
      swingVelocity = Math.max(
        -680,
        Math.min(680, swingVelocity + dir * strength),
      );
      ensureLoop();
    };

    const releaseFollow = (withMomentum: boolean) => {
      if (!isFollowingCursor) return;
      isFollowingCursor = false;
      logoWrap.classList.remove(draggingCls);
      window.removeEventListener("pointermove", handleWindowPointerMove);

      if (withMomentum) {
        const releaseImpulse = Math.max(
          -520,
          Math.min(520, -followVelX * 0.35 - followOffsetX * 3.2),
        );
        swingVelocity = Math.max(
          -680,
          Math.min(680, swingVelocity + releaseImpulse),
        );
      }

      followOffsetX = 0;
      followOffsetY = 0;
      followVelX = 0;
      scheduleGroupHop();
      ensureLoop();
    };

    const handleWindowPointerMove = (event: PointerEvent) => {
      if (!isFollowingCursor || !isDetached) return;

      const homeCenterX = targetX + LOGO_SIZE / 2;
      const homeCenterY = targetY + LOGO_SIZE / 2;
      const rawDx = event.clientX - homeCenterX;
      const rawDy = event.clientY - homeCenterY;
      const rawDist = Math.hypot(rawDx, rawDy);

      if (rawDist > FOLLOW_RELEASE_RADIUS) {
        isHoveringLogo = false;
        releaseFollow(true);
        return;
      }

      const now = performance.now();
      const dtMs = Math.max(8, now - lastPointerTime);
      followVelX = ((event.clientX - lastPointerX) / dtMs) * 1000;
      lastPointerX = event.clientX;
      lastPointerTime = now;

      const pulled = applyRubberBand(rawDx, rawDy);
      followOffsetX = pulled.x;
      followOffsetY = pulled.y;
      ensureLoop();
    };

    const handlePointerEnter = (event: PointerEvent) => {
      isHoveringLogo = true;
      clearGroupHop();

      if (!isDetached || activeHop !== null || isFollowingCursor) return;

      isFollowingCursor = true;
      lastPointerX = event.clientX;
      lastPointerTime = performance.now();
      followVelX = 0;
      logoWrap.classList.remove(hangingCls, restingCls);
      logoWrap.classList.add(draggingCls);
      window.addEventListener("pointermove", handleWindowPointerMove, {
        passive: true,
      });
      ensureLoop();
    };

    const handlePointerLeave = () => {
      isHoveringLogo = false;
      if (!isFollowingCursor) {
        scheduleGroupHop();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isDetached || activeHop !== null) return;
      event.preventDefault();
      releaseFollow(false);
      applySwingImpulse(event.clientX, 460);
    };

    const updateTargets = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (!allowMobile && window.innerWidth < 768) {
        targetSvgOpacity = 0;
        targetLogoOpacity = 0;
        isDetached = false;
        isPreStretching = false;
        activePerchEl = null;
        activePerchId = null;
        releaseFollow(false);
        clearGroupHop();
        logoWrap.style.pointerEvents = "none";
        logoWrap.classList.remove(hangingCls, restingCls, draggingCls);
        return;
      }

      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 1;
      const originRect = originEl?.getBoundingClientRect();
      const firstPerch = perches[0];
      const firstPerchRect = firstPerch?.getBoundingClientRect();

      if (mode === "handoff") {
        const beforeTrigger =
          !firstPerchRect || firstPerchRect.top > vh * triggerRatio;

        if (beforeTrigger) {
          isDetached = false;
          isPreStretching = false;
          activePerchEl = null;
          activePerchId = null;
          pushBoostY = 0;
          releaseFollow(false);
          clearGroupHop();
          logoWrap.style.pointerEvents = "none";
          logoWrap.classList.remove(hangingCls, restingCls, draggingCls);
          targetX = originRect ? originRect.left - LOGO_SIZE / 2 : vw * 0.45;
          targetY = originRect ? originRect.top - LOGO_SIZE / 2 : vh * 0.45;
          targetAnchorX = targetX + LOGO_SIZE / 2;
          targetAnchorY = targetY;
          targetSvgOpacity = 0;
          targetLogoOpacity = 0;
          targetAngle = Math.round(currentAngle / 360) * 360;
          return;
        }

        targetSvgOpacity = 1;
        targetLogoOpacity = 1;

        if (!isDetached) {
          isDetached = true;
          const startX = originRect
            ? originRect.left - LOGO_SIZE / 2
            : vw * 0.45;
          const startY = originRect
            ? originRect.top - LOGO_SIZE / 2
            : vh * 0.35;
          currentX = startX;
          currentY = startY;
          currentAnchorX = startX + LOGO_SIZE / 2;
          currentAnchorY = startY;
          logoVelX = 0;
          logoVelY = 240;
          pushBoostY = 24;
          targetAngle = Math.round(currentAngle / 360) * 360 + 360;
          triggerLogoClass(pushedCls);
        }
      } else {
        const hasScrolled = currentScrollY > 12;

        if (!hasScrolled) {
          isDetached = false;
          isPreStretching = false;
          activePerchEl = null;
          activePerchId = null;
          pushBoostY = 0;
          releaseFollow(false);
          clearGroupHop();
          logoWrap.style.pointerEvents = "none";
          logoWrap.classList.remove(hangingCls, restingCls, draggingCls);
          targetX = originRect ? originRect.left : 48;
          targetY = originRect ? originRect.top : 20;
          targetAnchorX = targetX + LOGO_SIZE / 2;
          targetAnchorY = originRect ? originRect.bottom : 0;
          targetSvgOpacity = 0;
          targetLogoOpacity = 0;
          targetAngle = Math.round(currentAngle / 360) * 360;
          return;
        }

        const shouldPreStretch =
          hasScrolled &&
          Boolean(firstPerchRect && firstPerchRect.top > vh * triggerRatio);

        if (shouldPreStretch && firstPerchRect) {
          const wasHidden = !isDetached;
          isDetached = true;
          isPreStretching = true;
          activePerchEl = null;
          activePerchId = null;
          pushBoostY = 0;
          releaseFollow(false);
          clearGroupHop();
          logoWrap.style.pointerEvents = "none";
          logoWrap.classList.remove(hangingCls, restingCls, draggingCls);

          const distLeft = firstPerchRect.top - vh * triggerRatio;
          const progress = Math.max(
            0.08,
            Math.min(1, 1 - distLeft / Math.max(240, vh * 0.55)),
          );

          preStretchLogoX = originRect ? originRect.left : 48;
          preStretchLogoY = originRect ? originRect.top : -44;

          if (wasHidden) {
            currentX = preStretchLogoX;
            currentY = preStretchLogoY;
            currentAnchorX = preStretchLogoX + LOGO_SIZE / 2;
            currentAnchorY = Math.max(12, originRect ? originRect.bottom : 0);
            logoVelX = 0;
            logoVelY = 0;
          }

          targetX = preStretchLogoX;
          targetY = preStretchLogoY;
          targetAnchorX = preStretchLogoX + LOGO_SIZE / 2 + progress * 18;
          targetAnchorY = Math.max(
            24,
            (originRect ? originRect.bottom : 0) +
              28 +
              progress * Math.min(280, vh * 0.42),
          );
          targetSvgOpacity = 1;
          targetLogoOpacity = 0;
          targetAngle = Math.round(currentAngle / 360) * 360;
          return;
        }

        const wasPreStretching = isPreStretching;
        isPreStretching = false;
        targetSvgOpacity = 1;
        targetLogoOpacity = 1;

        if (!isDetached) {
          isDetached = true;
          currentX = originRect ? originRect.left : 48;
          currentY = Math.max(-56, originRect ? originRect.top : -48);
          currentAnchorX = currentX + LOGO_SIZE / 2;
          currentAnchorY = 0;
          logoVelX = 0;
          logoVelY = 220;
          pushBoostY = 26;
          targetAngle += 75;
          triggerLogoClass(pushedCls);
        } else if (wasPreStretching) {
          currentX = preStretchLogoX;
          currentY = Math.max(-56, preStretchLogoY);
          logoVelX = 0;
          logoVelY = 260;
          pushBoostY = 20;
          targetAngle = Math.round(currentAngle / 360) * 360 + 360;
          triggerLogoClass(pushedCls);
        }
      }

      logoWrap.style.pointerEvents =
        targetLogoOpacity > 0.5 && !isPreStretching ? "auto" : "none";

      if (!isFollowingCursor) {
        targetAngle += scrollDelta * 0.45;
      }

      const detectedEl = findActivePerch(perches, vh, perchFocusZone);
      if (!detectedEl) return;

      let resolvedEl = detectedEl;
      if (
        holdUntilOffscreenRule &&
        detectedEl.dataset.logoPerch === holdUntilOffscreenRule.nextPerchId
      ) {
        const holdPerch = perches.find(
          (el) => el.dataset.logoPerch === holdUntilOffscreenRule.holdPerchId,
        );
        if (holdPerch) {
          const holdRect = holdPerch.getBoundingClientRect();
          if (holdRect.bottom > 0 && holdRect.top < vh) {
            resolvedEl = holdPerch;
          }
        }
      }

      const detectedGroup = resolvedEl.dataset.logoPerchGroup;
      const activeEl =
        detectedGroup &&
        activePerchEl &&
        activePerchEl.dataset.logoPerchGroup === detectedGroup
          ? activePerchEl
          : resolvedEl;

      const nextId = activeEl.dataset.logoPerch ?? null;
      const hang = computeHangTargets(
        activeEl,
        vw,
        vh,
        cachedFloorY,
        anchorOffset,
      );
      targetX = hang.hangX;
      targetY = hang.hangY;
      targetAnchorX = hang.anchorX;
      targetAnchorY = hang.anchorY;

      if (activePerchId !== null && nextId !== activePerchId) {
        const midX = (currentAnchorX + currentX + LOGO_SIZE / 2) * 0.5;
        const midY = (currentAnchorY + currentY + 3) * 0.5;
        triggerSnap(midX, midY);
      }

      activePerchEl = activeEl;
      activePerchId = nextId;
    };

    const writeDom = (
      logoTransform: string,
      logoOpacity: string,
      svgOpacity: string,
      pivotTransform: string,
      anchorTransform: string,
      tetherD: string,
      tetherWidth: string,
      shadowWidth: string,
    ) => {
      if (logoTransform !== lastLogoTransform) {
        logoWrap.style.transform = logoTransform;
        lastLogoTransform = logoTransform;
      }
      if (logoOpacity !== lastLogoOpacity) {
        logoWrap.style.opacity = logoOpacity;
        lastLogoOpacity = logoOpacity;
      }
      if (svgOpacity !== lastSvgOpacity) {
        svgEl.style.opacity = svgOpacity;
        lastSvgOpacity = svgOpacity;
      }
      if (pivotTransform !== lastPivotTransform) {
        swingPivot.style.transform = pivotTransform;
        lastPivotTransform = pivotTransform;
      }
      if (anchorTransform !== lastAnchorTransform) {
        anchorCloud.setAttribute("transform", anchorTransform);
        lastAnchorTransform = anchorTransform;
      }
      if (tetherD !== lastTetherPath) {
        tetherPath.setAttribute("d", tetherD);
        tetherShadow.setAttribute("d", tetherD);
        lastTetherPath = tetherD;
      }
      if (tetherWidth !== lastTetherWidth) {
        tetherPath.setAttribute("stroke-width", tetherWidth);
        lastTetherWidth = tetherWidth;
      }
      if (shadowWidth !== lastShadowWidth) {
        tetherShadow.setAttribute("stroke-width", shadowWidth);
        lastShadowWidth = shadowWidth;
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        stopLoop();
        return;
      }

      const dt =
        lastTime === 0
          ? 0.016
          : Math.min(Math.max((now - lastTime) / 1000, 0), 0.033);
      lastTime = now;

      pushBoostY *= Math.exp(-8 * dt);
      if (Math.abs(pushBoostY) < 0.05) {
        pushBoostY = 0;
      }

      const anchorFactor = 1 - Math.exp(-ANCHOR_LEAD_SPEED * dt);
      currentAnchorX += (targetAnchorX - currentAnchorX) * anchorFactor;
      currentAnchorY += (targetAnchorY - currentAnchorY) * anchorFactor;

      const opacityFactor = 1 - Math.exp(-14 * dt);
      currentSvgOpacity += (targetSvgOpacity - currentSvgOpacity) * opacityFactor;
      currentLogoOpacity +=
        (targetLogoOpacity - currentLogoOpacity) * opacityFactor;

      const followTargetX = isPreStretching
        ? preStretchLogoX
        : isDetached
          ? currentAnchorX - LOGO_SIZE / 2
          : targetX;
      const followTargetY = isPreStretching
        ? preStretchLogoY
        : isDetached
          ? Math.min(
              cachedFloorY,
              currentAnchorY + TETHER_REST_LENGTH + pushBoostY,
            )
          : targetY;

      if (isPreStretching) {
        currentX = preStretchLogoX;
        currentY = preStretchLogoY;
        logoVelX = 0;
        logoVelY = 0;
        swingAngle = 0;
        swingVelocity = 0;
        const angleFactor = 1 - Math.exp(-11 * dt);
        currentAngle += (targetAngle - currentAngle) * angleFactor;
      } else if (isFollowingCursor) {
        const desiredX = targetX + followOffsetX;
        const desiredY = Math.min(targetY + followOffsetY, cachedFloorY);
        const followFactor = 1 - Math.exp(-22 * dt);

        currentX += (desiredX - currentX) * followFactor;
        currentY += (desiredY - currentY) * followFactor;
        logoVelX = 0;
        logoVelY = 0;

        const toAnchorX = currentAnchorX - (currentX + LOGO_SIZE / 2);
        const toAnchorY = Math.max(12, currentY + 4 - currentAnchorY);
        const pullAngle = Math.max(
          -52,
          Math.min(52, (Math.atan2(toAnchorX, toAnchorY) * 180) / Math.PI),
        );
        swingAngle += (pullAngle - swingAngle) * (1 - Math.exp(-16 * dt));
        swingVelocity = 0;
      } else {
        if (swingAngle !== 0 || swingVelocity !== 0) {
          const swingAccel =
            -SWING_STIFFNESS * swingAngle - SWING_DAMPING * swingVelocity;
          swingVelocity += swingAccel * dt;
          swingAngle = Math.max(
            -48,
            Math.min(48, swingAngle + swingVelocity * dt),
          );

          if (Math.abs(swingAngle) < 0.08 && Math.abs(swingVelocity) < 0.08) {
            swingAngle = 0;
            swingVelocity = 0;
          }
        }

        if (activeHop !== null) {
          const t = Math.min(
            1,
            Math.max(0, (now - activeHop.startTime) / GROUP_HOP_DURATION_MS),
          );
          const eased =
            t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

          currentX =
            activeHop.fromX + (activeHop.toX - activeHop.fromX) * eased;
          currentY =
            activeHop.fromY +
            (activeHop.toY - activeHop.fromY) * eased -
            Math.sin(t * Math.PI) * GROUP_HOP_ARC_PX;
          currentAngle =
            activeHop.fromAngle +
            (activeHop.toAngle - activeHop.fromAngle) * eased;

          if (t >= 1) {
            const hopDir = activeHop.dir;
            currentX = activeHop.toX;
            currentY = activeHop.toY;
            currentAngle = activeHop.toAngle;
            targetAngle = activeHop.toAngle;
            logoVelX = 0;
            logoVelY = 0;
            activeHop = null;

            reconnectTether();
            triggerLogoClass(hangingCls);
            swingVelocity = Math.max(
              -420,
              Math.min(420, swingVelocity - hopDir * 220),
            );
            scheduleGroupHop();
          }
        } else {
          const ax =
            (followTargetX - currentX) * RUBBER_STIFFNESS -
            logoVelX * RUBBER_DAMPING;
          const ay =
            (followTargetY - currentY) * RUBBER_STIFFNESS -
            logoVelY * RUBBER_DAMPING;
          logoVelX += ax * dt;
          logoVelY += ay * dt;
          currentX += logoVelX * dt;
          currentY += logoVelY * dt;

          if (isDetached && currentY > cachedFloorY) {
            currentY = cachedFloorY;
            if (logoVelY > 0) logoVelY = 0;
          }

          if (Math.abs(logoVelX) > 25) {
            swingVelocity = Math.max(
              -680,
              Math.min(680, swingVelocity - logoVelX * 0.14 * dt),
            );
          }

          const angleFactor = 1 - Math.exp(-(isScrolling ? 9 : 11) * dt);
          currentAngle += (targetAngle - currentAngle) * angleFactor;
        }
      }

      const swayOffsetX = -Math.sin((swingAngle * Math.PI) / 180) * 14;
      const startX = isPreStretching
        ? preStretchLogoX + LOGO_SIZE / 2
        : currentAnchorX;
      const startY = isPreStretching
        ? Math.max(-16, preStretchLogoY + LOGO_SIZE - 4)
        : currentAnchorY;
      const endX = isPreStretching
        ? currentAnchorX
        : isFollowingCursor
          ? currentX + LOGO_SIZE / 2
          : currentX + LOGO_SIZE / 2 + swayOffsetX * 0.4;
      const endY = isPreStretching
        ? currentAnchorY
        : isFollowingCursor
          ? currentY + 4
          : currentY + 3;
      const actualGap = endY - startY;
      const stretchDist = Math.hypot(endX - startX, endY - startY);
      const slack =
        isPreStretching || isFollowingCursor
          ? 0
          : Math.max(0, TETHER_REST_LENGTH - actualGap);

      let ctrlX: number;
      let ctrlY: number;
      let strokeWNum = BASE_TETHER_WIDTH;

      if (
        isPreStretching ||
        isFollowingCursor ||
        stretchDist > TETHER_REST_LENGTH + 2
      ) {
        const stretchRatio = Math.min(
          1,
          Math.max(0, (stretchDist - TETHER_REST_LENGTH) / 140),
        );
        strokeWNum =
          BASE_TETHER_WIDTH -
          stretchRatio * (BASE_TETHER_WIDTH - MIN_TETHER_WIDTH);
        ctrlX = (startX + endX) * 0.5 + swayOffsetX * 0.35;
        ctrlY = (startY + endY) * 0.5 + 4;
      } else if (slack > 1) {
        const clampedGap = Math.max(0, actualGap);
        const bendX =
          Math.sqrt(
            Math.max(
              0,
              TETHER_REST_LENGTH * TETHER_REST_LENGTH - clampedGap * clampedGap,
            ),
          ) * 0.85;
        ctrlX = (startX + endX) * 0.5 + bendX + swayOffsetX;
        ctrlY =
          (startY + endY) * 0.5 + slack * 0.22 + (actualGap <= 2 ? 8 : 0);
      } else {
        ctrlX = (startX + endX) * 0.5 + swayOffsetX;
        ctrlY = (startY + endY) * 0.5 + (isScrolling ? 8 : 4);
      }

      if (
        !isPreStretching &&
        !isFollowingCursor &&
        !isScrolling &&
        activeHop === null &&
        isDetached &&
        targetLogoOpacity > 0.5
      ) {
        if (slack > 2) {
          logoWrap.classList.remove(hangingCls);
          logoWrap.classList.add(restingCls);
        } else {
          logoWrap.classList.remove(restingCls);
          if (!logoWrap.classList.contains(hangingCls)) {
            logoWrap.classList.add(hangingCls);
          }
        }
      }

      const logoTransform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentAngle.toFixed(1)}deg)`;
      const logoOpacity = currentLogoOpacity.toFixed(3);
      const svgOpacity = currentSvgOpacity.toFixed(3);
      const pivotTransform = `rotate(${swingAngle.toFixed(2)}deg)`;
      const anchorTransform = `translate(${currentAnchorX.toFixed(1)}, ${currentAnchorY.toFixed(1)})`;
      const tetherD = `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      const tetherWidth = strokeWNum.toFixed(2);
      const shadowWidth = (strokeWNum + 2).toFixed(2);

      writeDom(
        logoTransform,
        logoOpacity,
        svgOpacity,
        pivotTransform,
        anchorTransform,
        tetherD,
        tetherWidth,
        shadowWidth,
      );

      if (!isSnapping && tetherGroup.style.opacity !== "1") {
        tetherGroup.style.opacity = "1";
      }

      const settled =
        !isFollowingCursor &&
        activeHop === null &&
        !isSnapping &&
        Math.abs(targetAnchorX - currentAnchorX) < 0.15 &&
        Math.abs(targetAnchorY - currentAnchorY) < 0.15 &&
        Math.abs(followTargetX - currentX) < 0.15 &&
        Math.abs(followTargetY - currentY) < 0.15 &&
        Math.abs(logoVelX) < 0.2 &&
        Math.abs(logoVelY) < 0.2 &&
        Math.abs(targetSvgOpacity - currentSvgOpacity) < 0.01 &&
        Math.abs(targetLogoOpacity - currentLogoOpacity) < 0.01 &&
        Math.abs(targetAngle - currentAngle) < 0.15 &&
        Math.abs(pushBoostY) < 0.15 &&
        swingAngle === 0 &&
        swingVelocity === 0;

      if (settled) {
        currentAnchorX = targetAnchorX;
        currentAnchorY = targetAnchorY;
        currentX = followTargetX;
        currentY = followTargetY;
        currentSvgOpacity = targetSvgOpacity;
        currentLogoOpacity = targetLogoOpacity;
        currentAngle = targetAngle;
        logoVelX = 0;
        logoVelY = 0;
        pushBoostY = 0;

        writeDom(
          `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentAngle.toFixed(1)}deg)`,
          currentLogoOpacity.toFixed(3),
          currentSvgOpacity.toFixed(3),
          "rotate(0deg)",
          `translate(${currentAnchorX.toFixed(1)}, ${currentAnchorY.toFixed(1)})`,
          tetherD,
          tetherWidth,
          shadowWidth,
        );

        stopLoop();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      isScrolling = true;
      clearGroupHop();
      releaseFollow(false);
      if (activeHop !== null) {
        activeHop = null;
        targetAngle = currentAngle;
        reconnectTether();
      }
      logoWrap.classList.remove(hangingCls, restingCls);
      updateTargets();
      ensureLoop();

      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        isScrolling = false;
        idleTimer = null;
        targetAngle = Math.round(targetAngle / 360) * 360;
        if (isDetached && !isPreStretching && targetLogoOpacity > 0.5) {
          triggerLogoClass(hangingCls);
          scheduleGroupHop();
        }
        ensureLoop();
      }, 140);
    };

    const handleResize = () => {
      cachedFloorY = window.innerHeight - LOGO_SIZE - FLOOR_PADDING;
      handleScroll();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isDetached || targetSvgOpacity > 0 || currentSvgOpacity > 0.01) {
        ensureLoop();
      }
    };

    const resetToOriginDom = () => {
      const originRect = originEl?.getBoundingClientRect();
      currentX = originRect
        ? originRect.left
        : mode === "handoff"
          ? window.innerWidth * 0.45
          : 48;
      currentY = originRect
        ? mode === "handoff"
          ? originRect.top
          : Math.max(4, originRect.top)
        : mode === "handoff"
          ? window.innerHeight * 0.4
          : 20;
      targetX = currentX;
      targetY = currentY;
      currentAnchorX = currentX + LOGO_SIZE / 2;
      currentAnchorY = mode === "handoff" ? currentY : originRect ? originRect.bottom : 0;
      targetAnchorX = currentAnchorX;
      targetAnchorY = currentAnchorY;
      currentSvgOpacity = 0;
      targetSvgOpacity = 0;
      currentLogoOpacity = 0;
      targetLogoOpacity = 0;
      logoVelX = 0;
      logoVelY = 0;
      swingAngle = 0;
      swingVelocity = 0;
      logoWrap.style.pointerEvents = "none";
      logoWrap.classList.remove(
        hangingCls,
        restingCls,
        draggingCls,
        pushedCls,
        landedCls,
      );
      writeDom(
        `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(0deg)`,
        "0",
        "0",
        "rotate(0deg)",
        `translate(${currentAnchorX.toFixed(1)}, ${currentAnchorY.toFixed(1)})`,
        "",
        "4",
        "6",
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    logoWrap.addEventListener("pointerenter", handlePointerEnter);
    logoWrap.addEventListener("pointerleave", handlePointerLeave);
    logoWrap.addEventListener("pointerdown", handlePointerDown);

    resetToOriginDom();
    updateTargets();
    if (isDetached) {
      ensureLoop();
      if (!isPreStretching) {
        scheduleGroupHop();
      }
    }

    // Sinkronkan ulang 1 frame setelah mount (antisipasi scroll-to-top asinkron saat pindah rute)
    const mountSyncRafId = window.requestAnimationFrame(() => {
      updateTargets();
      if (!isDetached) {
        stopLoop();
        resetToOriginDom();
      } else {
        ensureLoop();
      }
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleWindowPointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      logoWrap.removeEventListener("pointerenter", handlePointerEnter);
      logoWrap.removeEventListener("pointerleave", handlePointerLeave);
      logoWrap.removeEventListener("pointerdown", handlePointerDown);
      clearGroupHop();
      stopLoop();
      window.cancelAnimationFrame(mountSyncRafId);
      if (puffRafId !== null) window.cancelAnimationFrame(puffRafId);
      if (animRafId !== null) window.cancelAnimationFrame(animRafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      if (snapTimer !== null) window.clearTimeout(snapTimer);
      resetToOriginDom();
    };
  }, [
    mode,
    originSelector,
    triggerRatio,
    groupHopIntervalMs,
    anchorOffset,
    perchFocusZone,
    allowMobile,
    holdUntilOffscreenRule,
  ]);

  return (
    <div
      aria-hidden="true"
      className={`${cloudClass("cloudCompanionOverlay")} ${allowMobile ? "block" : "hidden md:block"}`}
    >
      <svg
        ref={svgRef}
        className={cloudClass("cloudCompanionSvg")}
        style={{ opacity: 0 }}
      >
        <g
          ref={tetherGroupRef}
          className={cloudClass("cloudCompanionTetherConnected")}
          style={{ opacity: 1 }}
        >
          <path
            ref={tetherShadowRef}
            d=""
            fill="none"
            stroke="rgba(8, 73, 115, 0.14)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="10 6"
          />
          <path
            ref={tetherPathRef}
            d=""
            fill="none"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="10 6"
          />
          <g ref={anchorCloudRef}>
            <g className={cloudClass("cloudCompanionAnchorCloud")}>
              <ellipse
                cx="0"
                cy="2"
                rx="22"
                ry="8.5"
                fill="rgba(255, 255, 255, 0.95)"
              />
              <circle cx="-11" cy="-2" r="9.5" fill="rgba(255, 255, 255, 0.97)" />
              <circle cx="0" cy="-6" r="11.5" fill="rgba(255, 255, 255, 0.99)" />
              <circle cx="12" cy="-2" r="9" fill="rgba(255, 255, 255, 0.96)" />
            </g>
          </g>
        </g>

        <g ref={snapPuffRef} className={cloudClass("cloudCompanionSnapPuff")}>
          <circle cx="-11" cy="-3" r="8" fill="rgba(255, 255, 255, 0.95)" />
          <circle cx="9" cy="-4" r="9" fill="rgba(255, 255, 255, 0.95)" />
          <circle cx="0" cy="7" r="7" fill="rgba(255, 255, 255, 0.9)" />
        </g>
      </svg>

      <div ref={logoWrapRef} className={cloudClass("cloudCompanionLogoWrap")}>
        <div
          ref={swingPivotRef}
          className={cloudClass("cloudCompanionSwingPivot")}
        >
          <Image
            src={LOGO_SRC}
            alt=""
            width={54}
            height={54}
            unoptimized
            draggable={false}
            className={cloudClass("cloudCompanionLogoImg")}
          />
        </div>
      </div>
    </div>
  );
}
