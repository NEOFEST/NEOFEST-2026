"use client";

import { useEffect, useRef } from "react";
import styles from "./AgendaScrollBird.module.css";

function birdClass(name: string): string {
  return styles?.[name] ?? name;
}

type CloudZone = "hero" | "pekan" | "rundown" | "momen";

interface CloudTarget {
  id: string;
  zone: CloudZone;
  el: HTMLElement;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  perch1X: number;
  perch1Y: number;
  perch2X: number;
  perch2Y: number;
  top: number;
  bottom: number;
}

function getCloudZone(id: string): CloudZone {
  if (id === "hero") return "hero";
  if (id.startsWith("rundown-")) return "rundown";
  if (id.startsWith("momen-")) return "momen";
  return "pekan";
}

interface BirdState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: number;
  pitch: number;
}

type BirdVisualMode = "orbiting" | "flying" | "perched";
type IdleBehavior = "orbit" | "figure8" | "perching";

const MAX_FLY_SPEED = 520;
const MAX_CHASE_SPEED = 570;
const MAX_IDLE_LEAD_SPEED = 165;
const MAX_IDLE_CHASER_SPEED = 185;
const IDLE_STEER_RATE = 7.0;
const IDLE_POS_GAIN = 2.0;
const FLY_POS_GAIN = 4.2;
const TARGET_ORBIT_LINEAR_SPEED = 130;
const TARGET_FIG8_LINEAR_SPEED = 120;
const SCROLL_STOP_MS = 180;
const ORBIT_DURATION = 7.5;
const FIGURE8_DURATION = 6.5;
const PERCH_DURATION = 5.0;
const BOTTOM_ORBIT_DURATION = 4.5;
const BOTTOM_FIGURE8_DURATION = 3.5;
const BOTTOM_PERCH_DURATION = 3.0;
const BOTTOM_TOUR_ORDER = [
  "rundown-1",
  "rundown-2",
  "momen-3",
  "momen-2",
  "momen-1",
] as const;
const POINTER_DODGE_RADIUS = 85;
const POINTER_DODGE_FLAP_SEC = 0.45;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getOrbitPoint(
  cloud: CloudTarget,
  angle: number,
  radiusScale = 1,
): { x: number; y: number } {
  return {
    x: cloud.cx + Math.cos(angle) * cloud.rx * radiusScale,
    y: cloud.cy + Math.sin(angle) * cloud.ry * radiusScale,
  };
}

function getFigure8Point(cloud: CloudTarget, t: number): { x: number; y: number } {
  return {
    x: cloud.cx + Math.sin(t) * (cloud.rx * 1.18),
    y: cloud.cy + Math.sin(t * 2) * (cloud.ry * 0.42),
  };
}

export default function AgendaScrollBirdCanvas() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const leadWrapRef = useRef<HTMLDivElement>(null);
  const chaserWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const leadWrap = leadWrapRef.current;
    const chaserWrap = chaserWrapRef.current;
    if (!overlay || !leadWrap || !chaserWrap) return;

    const cloudEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-bird-cloud]"),
    );
    if (cloudEls.length === 0) return;

    const tahapNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-tahap]"),
    );

    const flyCls = birdClass("agBirdFlying");
    const orbitCls = birdClass("agBirdOrbiting");
    const perchedCls = birdClass("agBirdPerched");

    let clouds: CloudTarget[] = [];
    let activeCloudIdx = 0;
    let lastTahap = -1;
    let mode: "orbiting" | "flying" = "orbiting";
    let idleBehavior: IdleBehavior = "orbit";
    let behaviorElapsed = 0;
    let swapRoles = false;
    let fig8Phase = 0;
    let lastFig8SinSign = 0;
    let leadPerched = false;
    let chaserPerched = false;
    let leadDodgeTimer = 0;
    let chaserDodgeTimer = 0;
    let leadVisualMode: BirdVisualMode = "orbiting";
    let chaserVisualMode: BirdVisualMode = "orbiting";

    let inBounds = true;
    let currentOpacity = 0;
    let scrollDir = 1;
    let lastScrollY = window.scrollY;
    let orbitAngle = 0.25;
    let elapsed = 0;
    let rafId: number | null = null;
    let lastTime = 0;
    let stopTimer: number | undefined;
    let settleTimer: number | undefined;
    let touchPointerTimer: number | undefined;
    let birdScale = window.innerWidth < 768 ? 0.82 : 1;

    const pointer = { x: 0, y: 0, active: false };
    const lead: BirdState = { x: 0, y: 0, vx: 60, vy: 0, facing: 1, pitch: 0 };
    const chaser: BirdState = { x: 0, y: 0, vx: 60, vy: 0, facing: 1, pitch: 0 };

    const setBirdVisualMode = (
      el: HTMLDivElement,
      current: BirdVisualMode,
      next: BirdVisualMode,
    ): BirdVisualMode => {
      if (current === next) return current;
      el.classList.remove(flyCls, orbitCls, perchedCls);
      if (next === "flying") el.classList.add(flyCls);
      else if (next === "perched") el.classList.add(perchedCls);
      else el.classList.add(orbitCls);
      return next;
    };

    const syncVisualModes = (leadNext: BirdVisualMode, chaserNext: BirdVisualMode) => {
      leadVisualMode = setBirdVisualMode(leadWrap, leadVisualMode, leadNext);
      chaserVisualMode = setBirdVisualMode(chaserWrap, chaserVisualMode, chaserNext);
    };

    const syncTahapHighlight = (cloudId: string) => {
      const zone = getCloudZone(cloudId);
      const tahapNum =
        zone === "rundown" || zone === "momen"
          ? 8
          : zone === "hero" || cloudId === "pekan-acara"
            ? 0
            : Number(cloudId) || 0;
      if (tahapNum === lastTahap) return;
      lastTahap = tahapNum;

      for (const node of tahapNodes) {
        const nomor = Number(node.dataset.tahap);
        node.dataset.aktif = tahapNum > 0 && nomor <= tahapNum ? "true" : "false";
        node.dataset.sorot = tahapNum >= 1 && tahapNum <= 7 && nomor === tahapNum ? "true" : "false";
      }
    };

    const measureClouds = (preserveActive = false) => {
      const vw = window.innerWidth || 375;
      const vh = window.innerHeight || 1;
      birdScale = vw < 768 ? 0.82 : 1;
      const maxRx = vw * 0.4;
      const focusY = vh * 0.44;
      let bestIdx = 0;
      let bestDist = Infinity;

      clouds = cloudEls.map((el, idx) => {
        const r = el.getBoundingClientRect();
        const id = el.dataset.birdCloud ?? String(idx);
        const zone = getCloudZone(id);
        const isPosCard = zone === "pekan" && id !== "pekan-acara";
        const cx = r.left + r.width / 2;

        let cy = r.top + r.height * 0.5 - r.height * 0.12;
        let rx = Math.max(r.width * 0.54, 110);
        let ry = Math.max(r.height * 0.44, 48);
        let perch1Y = r.top + r.height * 0.12;
        let perch2Y = r.top + r.height * 0.15;

        if (isPosCard) {
          cy = r.top + r.height * 0.32;
          rx = Math.max(r.width * 0.62, 145);
          ry = Math.max(r.height * 0.36, 46);
          perch1Y = r.top + r.height * 0.08;
          perch2Y = r.top + r.height * 0.1;
        } else if (zone === "rundown") {
          cy = r.top + r.height * 0.44;
          rx = Math.max(r.width * 0.54, 160);
          ry = Math.max(r.height * 0.52, 48);
          perch1Y = r.top + r.height * 0.12;
          perch2Y = r.top + r.height * 0.14;
        } else if (zone === "momen") {
          cy = r.top + r.height * 0.36;
          rx = Math.max(r.width * 0.56, 165);
          ry = Math.max(r.height * 0.36, 56);
          perch1Y = r.top + r.height * 0.08;
          perch2Y = r.top + r.height * 0.1;
        }

        // Pastikan orbit & figure-8 (rx * 1.18) tidak keluar tepi layar mobile
        rx = Math.min(rx, maxRx);

        const dist = Math.abs(cy - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
        return {
          id,
          zone,
          el,
          cx,
          cy,
          rx,
          ry,
          perch1X: cx - r.width * 0.22,
          perch1Y,
          perch2X: cx + r.width * 0.2,
          perch2Y,
          top: r.top,
          bottom: r.bottom,
        };
      });

      if (!preserveActive) {
        const prevIdx = activeCloudIdx;
        activeCloudIdx = bestIdx;
        if (prevIdx !== activeCloudIdx && mode === "orbiting") {
          resetIdleState();
        }
      }
      const lastCloud = clouds[clouds.length - 1];
      inBounds = lastCloud ? lastCloud.bottom > 60 : true;

      if (inBounds && clouds[activeCloudIdx]) {
        syncTahapHighlight(clouds[activeCloudIdx].id);
      }
    };

    const applyTransforms = () => {
      leadWrap.style.transform = `translate3d(${(lead.x - 22).toFixed(1)}px, ${(lead.y - 14).toFixed(1)}px, 0) scale(${(birdScale * lead.facing).toFixed(2)}, ${birdScale.toFixed(2)}) rotate(${lead.pitch.toFixed(1)}deg)`;
      chaserWrap.style.transform = `translate3d(${(chaser.x - 18).toFixed(1)}px, ${(chaser.y - 11.5).toFixed(1)}px, 0) scale(${(birdScale * chaser.facing).toFixed(2)}, ${birdScale.toFixed(2)}) rotate(${chaser.pitch.toFixed(1)}deg)`;
    };

    const steerBird = (
      bird: BirdState,
      targetX: number,
      targetY: number,
      maxSpeed: number,
      steerRate: number,
      dt: number,
      posGain = IDLE_POS_GAIN,
    ) => {
      const dx = targetX - bird.x;
      const dy = targetY - bird.y;
      const dist = Math.hypot(dx, dy);

      let desiredVx = 0;
      let desiredVy = 0;
      if (dist > 0.2) {
        const speed = Math.min(dist * posGain, maxSpeed);
        desiredVx = (dx / dist) * speed;
        desiredVy = (dy / dist) * speed;
      }

      const blend = 1 - Math.exp(-steerRate * dt);
      bird.vx += (desiredVx - bird.vx) * blend;
      bird.vy += (desiredVy - bird.vy) * blend;

      const curSpeed = Math.hypot(bird.vx, bird.vy);
      if (curSpeed > maxSpeed) {
        const s = maxSpeed / curSpeed;
        bird.vx *= s;
        bird.vy *= s;
      }

      bird.x += bird.vx * dt;
      bird.y += bird.vy * dt;

      if (Math.abs(bird.vx) > 8) {
        bird.facing = bird.vx >= 0 ? 1 : -1;
      }
      const rawPitch = clamp((bird.vy / Math.max(Math.abs(bird.vx), 90)) * 22, -26, 26);
      bird.pitch += (rawPitch - bird.pitch) * Math.min(1, dt * 10);
    };

    const applyPointerRepulsion = (
      bird: BirdState,
      dt: number,
    ): boolean => {
      const dx = bird.x - pointer.x;
      const dy = bird.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist >= POINTER_DODGE_RADIUS) return false;

      const inv = dist > 0.01 ? 1 / dist : 1;
      const awayX = dist > 0.01 ? dx * inv : 0.7;
      const awayY = dist > 0.01 ? dy * inv : -0.7;
      const strength = Math.max(0, (1 - dist / 90) * 260);

      bird.vx += awayX * strength * dt * 4.8;
      bird.vy += awayY * strength * dt * 4.8;
      const curSpeed = Math.hypot(bird.vx, bird.vy);
      if (curSpeed > MAX_IDLE_CHASER_SPEED * 1.45) {
        const s = (MAX_IDLE_CHASER_SPEED * 1.45) / curSpeed;
        bird.vx *= s;
        bird.vy *= s;
      }
      return true;
    };

    const resetIdleState = () => {
      idleBehavior = "orbit";
      behaviorElapsed = 0;
      swapRoles = false;
      fig8Phase = 0;
      lastFig8SinSign = 0;
      leadPerched = false;
      chaserPerched = false;
      leadDodgeTimer = 0;
      chaserDodgeTimer = 0;
    };

    const syncOrbitAngleFromLead = (cloud: CloudTarget) => {
      orbitAngle = Math.atan2(
        (lead.y - cloud.cy) / Math.max(cloud.ry, 1),
        (lead.x - cloud.cx) / Math.max(cloud.rx, 1),
      );
    };

    const tick = (now: number) => {
      rafId = null;
      if (document.hidden) return;

      const dt = lastTime > 0 ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      elapsed += dt;

      const targetOpacity = inBounds ? 1 : 0;
      currentOpacity += (targetOpacity - currentOpacity) * Math.min(1, dt * 8);
      if (Math.abs(targetOpacity - currentOpacity) < 0.01) {
        currentOpacity = targetOpacity;
      }
      overlay.style.opacity = currentOpacity.toFixed(2);

      if (!inBounds && currentOpacity <= 0.01) {
        return;
      }

      const cloud = clouds[activeCloudIdx];
      if (cloud) {
        if (mode === "orbiting") {
          behaviorElapsed += dt;
          if (leadDodgeTimer > 0) leadDodgeTimer = Math.max(0, leadDodgeTimer - dt);
          if (chaserDodgeTimer > 0) chaserDodgeTimer = Math.max(0, chaserDodgeTimer - dt);

          // Cek kursor mendekat saat sedang perching -> kaget lepas landas
          if (idleBehavior === "perching" && pointer.active) {
            const dLead = Math.hypot(lead.x - pointer.x, lead.y - pointer.y);
            const dChaser = Math.hypot(chaser.x - pointer.x, chaser.y - pointer.y);
            if (dLead < POINTER_DODGE_RADIUS || dChaser < POINTER_DODGE_RADIUS) {
              idleBehavior = "orbit";
              behaviorElapsed = 0;
              swapRoles = false;
              leadPerched = false;
              chaserPerched = false;
              leadDodgeTimer = POINTER_DODGE_FLAP_SEC;
              chaserDodgeTimer = POINTER_DODGE_FLAP_SEC;

              for (const b of [lead, chaser]) {
                const dx = b.x - pointer.x;
                const dy = b.y - pointer.y;
                const dist = Math.hypot(dx, dy) || 1;
                b.vx = (dx / dist) * 210;
                b.vy = (dy / dist) * 160 - 85;
              }
              syncOrbitAngleFromLead(cloud);
            }
          }

          const effRadius = Math.max(Math.hypot(cloud.rx, cloud.ry) * 0.7071, 90);
          const orbitOmega = clamp(TARGET_ORBIT_LINEAR_SPEED / effRadius, 0.38, 0.95);
          const fig8Omega = clamp(TARGET_FIG8_LINEAR_SPEED / effRadius, 0.32, 0.78);
          const baseLagAngle = clamp(95 / effRadius, 0.42, 0.78);
          const isBottomZone = cloud.zone === "rundown" || cloud.zone === "momen";
          const orbitDur = isBottomZone ? BOTTOM_ORBIT_DURATION : ORBIT_DURATION;
          const fig8Dur = isBottomZone ? BOTTOM_FIGURE8_DURATION : FIGURE8_DURATION;
          const perchDur = isBottomZone ? BOTTOM_PERCH_DURATION : PERCH_DURATION;

          if (idleBehavior === "orbit") {
            orbitAngle += orbitOmega * dt;
            const leadPt = getOrbitPoint(cloud, orbitAngle);
            const leadTransitDist = Math.hypot(leadPt.x - lead.x, leadPt.y - lead.y);
            const leadTransiting = leadTransitDist > 110;
            steerBird(
              lead,
              leadPt.x,
              leadPt.y,
              leadTransiting ? 260 : MAX_IDLE_LEAD_SPEED,
              leadTransiting ? 5.2 : IDLE_STEER_RATE,
              dt,
            );

            const lagAngle = baseLagAngle + Math.sin(elapsed * 0.45) * 0.1;
            const chaserPt = getOrbitPoint(cloud, orbitAngle - lagAngle, 0.96);
            const chaserTransitDist = Math.hypot(
              chaserPt.x - chaser.x,
              chaserPt.y - chaser.y,
            );
            const chaserTransiting = chaserTransitDist > 110;
            steerBird(
              chaser,
              chaserPt.x,
              chaserPt.y,
              chaserTransiting ? 285 : MAX_IDLE_CHASER_SPEED,
              chaserTransiting ? 4.8 : IDLE_STEER_RATE,
              dt,
            );

            if (pointer.active) {
              if (applyPointerRepulsion(lead, dt)) leadDodgeTimer = POINTER_DODGE_FLAP_SEC;
              if (applyPointerRepulsion(chaser, dt)) chaserDodgeTimer = POINTER_DODGE_FLAP_SEC;
            }

            syncVisualModes(
              leadDodgeTimer > 0 || leadTransiting ? "flying" : "orbiting",
              chaserDodgeTimer > 0 || chaserTransiting ? "flying" : "orbiting",
            );

            if (behaviorElapsed >= orbitDur) {
              idleBehavior = "figure8";
              behaviorElapsed = 0;
              fig8Phase = 0;
              lastFig8SinSign = 0;
            }
          } else if (idleBehavior === "figure8") {
            fig8Phase += fig8Omega * dt;
            const curSign = Math.sin(fig8Phase) >= 0 ? 1 : -1;
            if (lastFig8SinSign !== 0 && curSign !== lastFig8SinSign) {
              swapRoles = !swapRoles;
            }
            lastFig8SinSign = curSign;

            const frontPt = getFigure8Point(cloud, fig8Phase);
            const backPt = getFigure8Point(cloud, fig8Phase - baseLagAngle);

            if (!swapRoles) {
              steerBird(lead, frontPt.x, frontPt.y, MAX_IDLE_LEAD_SPEED, IDLE_STEER_RATE, dt);
              steerBird(chaser, backPt.x, backPt.y, MAX_IDLE_CHASER_SPEED, IDLE_STEER_RATE, dt);
            } else {
              steerBird(chaser, frontPt.x, frontPt.y, MAX_IDLE_CHASER_SPEED, IDLE_STEER_RATE, dt);
              steerBird(lead, backPt.x, backPt.y, MAX_IDLE_LEAD_SPEED, IDLE_STEER_RATE, dt);
            }

            if (pointer.active) {
              if (applyPointerRepulsion(lead, dt)) leadDodgeTimer = POINTER_DODGE_FLAP_SEC;
              if (applyPointerRepulsion(chaser, dt)) chaserDodgeTimer = POINTER_DODGE_FLAP_SEC;
            }

            syncVisualModes(
              leadDodgeTimer > 0 ? "flying" : "orbiting",
              chaserDodgeTimer > 0 ? "flying" : "orbiting",
            );

            if (behaviorElapsed >= fig8Dur) {
              idleBehavior = "perching";
              behaviorElapsed = 0;
              leadPerched = false;
              chaserPerched = false;
            }
          } else {
            // Fase "perching": hinggap tenang di bahu atas awan aktif
            const { perch1X, perch1Y, perch2X, perch2Y } = cloud;

            const d1 = Math.hypot(perch1X - lead.x, perch1Y - lead.y);
            if (leadPerched || d1 < 6) {
              leadPerched = true;
              lead.vx *= 0.8;
              lead.vy *= 0.8;
              lead.x += (perch1X - lead.x) * Math.min(1, dt * 10);
              lead.y += (perch1Y - lead.y) * Math.min(1, dt * 10);
              lead.pitch += (0 - lead.pitch) * Math.min(1, dt * 10);
              lead.facing = 1;
            } else {
              steerBird(
                lead,
                perch1X,
                perch1Y,
                clamp(d1 * 2.4, 38, MAX_IDLE_LEAD_SPEED),
                IDLE_STEER_RATE,
                dt,
              );
            }

            const d2 = Math.hypot(perch2X - chaser.x, perch2Y - chaser.y);
            if (chaserPerched || d2 < 6) {
              chaserPerched = true;
              chaser.vx *= 0.8;
              chaser.vy *= 0.8;
              chaser.x += (perch2X - chaser.x) * Math.min(1, dt * 10);
              chaser.y += (perch2Y - chaser.y) * Math.min(1, dt * 10);
              chaser.pitch += (0 - chaser.pitch) * Math.min(1, dt * 10);
              chaser.facing = -1;
            } else {
              steerBird(
                chaser,
                perch2X,
                perch2Y,
                clamp(d2 * 2.4, 38, MAX_IDLE_CHASER_SPEED),
                IDLE_STEER_RATE,
                dt,
              );
            }

            syncVisualModes(
              leadPerched ? "perched" : "orbiting",
              chaserPerched ? "perched" : "orbiting",
            );

            if (behaviorElapsed >= perchDur) {
              idleBehavior = "orbit";
              behaviorElapsed = 0;
              swapRoles = false;
              leadPerched = false;
              chaserPerched = false;
              lead.vx = 95;
              lead.vy = -120;
              chaser.vx = -95;
              chaser.vy = -120;
              syncVisualModes("orbiting", "orbiting");

              const vh = window.innerHeight || 1;
              if (isBottomZone) {
                // Patroli melingkar searah jarum jam: Pekan 1 -> Pekan 2 -> Momen 3 -> Momen 2 -> Momen 1
                const visibleBottom = BOTTOM_TOUR_ORDER.map((tourId) => {
                  const idx = clouds.findIndex((c) => c.id === tourId);
                  return idx >= 0 ? { c: clouds[idx], idx } : null;
                }).filter(
                  (item): item is { c: CloudTarget; idx: number } =>
                    item !== null && item.c.bottom > 40 && item.c.top < vh + 40,
                );
                if (visibleBottom.length > 1) {
                  const pos = visibleBottom.findIndex(
                    ({ idx }) => idx === activeCloudIdx,
                  );
                  const next =
                    visibleBottom[(pos + 1) % visibleBottom.length];
                  activeCloudIdx = next.idx;
                  syncTahapHighlight(next.c.id);
                }
              } else if (cloud.zone !== "hero") {
                const visibleInZone = clouds
                  .map((c, idx) => ({ c, idx }))
                  .filter(
                    ({ c }) =>
                      c.zone === cloud.zone && c.bottom > 80 && c.top < vh - 40,
                  );
                if (visibleInZone.length > 1) {
                  const pos = visibleInZone.findIndex(
                    ({ idx }) => idx === activeCloudIdx,
                  );
                  const next =
                    visibleInZone[(pos + 1) % visibleInZone.length];
                  activeCloudIdx = next.idx;
                  syncTahapHighlight(next.c.id);
                }
              }

              const nextCloud = clouds[activeCloudIdx] ?? cloud;
              syncOrbitAngleFromLead(nextCloud);
            }
          }
        } else {
          // Mode "flying" (prioritas scroll mutlak)
          const arcBiasX = Math.sin(elapsed * 4.2) * 32 * scrollDir;
          const flyPt = {
            x: cloud.cx + arcBiasX,
            y: cloud.cy + scrollDir * 18,
          };
          steerBird(lead, flyPt.x, flyPt.y, MAX_FLY_SPEED, 5.5, dt, FLY_POS_GAIN);

          const leadSpeed = Math.hypot(lead.vx, lead.vy) || 1;
          const nx = lead.vx / leadSpeed;
          const ny = lead.vy / leadSpeed;
          const weave = Math.sin(elapsed * 3.4) * 14;
          const chaserTargetX = lead.x - nx * 44 - ny * weave;
          const chaserTargetY = lead.y - ny * 44 + nx * weave;
          steerBird(
            chaser,
            chaserTargetX,
            chaserTargetY,
            MAX_CHASE_SPEED,
            4.6,
            dt,
            FLY_POS_GAIN,
          );

          syncVisualModes("flying", "flying");
        }

        applyTransforms();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden && (inBounds || currentOpacity > 0.01)) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY) > 1) {
        scrollDir = y >= lastScrollY ? 1 : -1;
        lastScrollY = y;
      }

      measureClouds();
      resetIdleState();

      if (mode !== "flying") {
        mode = "flying";
      }
      syncVisualModes("flying", "flying");

      if (stopTimer !== undefined) window.clearTimeout(stopTimer);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      stopTimer = window.setTimeout(() => {
        mode = "orbiting";
        measureClouds();
        resetIdleState();
        syncVisualModes("orbiting", "orbiting");
        const cloud = clouds[activeCloudIdx];
        if (cloud) {
          syncOrbitAngleFromLead(cloud);
        }
        // Re-measure sekali setelah transisi reveal [data-gulir] selesai
        settleTimer = window.setTimeout(() => {
          measureClouds(true);
        }, 650);
      }, SCROLL_STOP_MS);

      startLoop();
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (e.pointerType !== "mouse") {
        if (touchPointerTimer !== undefined) window.clearTimeout(touchPointerTimer);
        touchPointerTimer = window.setTimeout(() => {
          pointer.active = false;
        }, 650);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleResize = () => {
      measureClouds();
      startLoop();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    };

    measureClouds();
    const initialCloud = clouds[activeCloudIdx];
    if (initialCloud) {
      const p1 = getOrbitPoint(initialCloud, orbitAngle);
      const p2 = getOrbitPoint(initialCloud, orbitAngle - 0.72, 0.96);
      lead.x = p1.x;
      lead.y = p1.y;
      chaser.x = p2.x;
      chaser.y = p2.y;
    }

    currentOpacity = inBounds ? 1 : 0;
    overlay.style.opacity = String(currentOpacity);
    syncVisualModes("orbiting", "orbiting");
    applyTransforms();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    startLoop();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (stopTimer !== undefined) window.clearTimeout(stopTimer);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      if (touchPointerTimer !== undefined) window.clearTimeout(touchPointerTimer);
    };
  }, []);

  return (
    <div ref={overlayRef} aria-hidden="true" className={birdClass("agBirdOverlay")}>
      {/* Walet 1 (Leader, ~44×28px) */}
      <div
        ref={leadWrapRef}
        className={`${birdClass("agBirdWrap")} ${birdClass("agBirdOrbiting")}`}
      >
        <svg
          width="44"
          height="28"
          viewBox="0 0 44 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sayap belakang */}
          <path
            className={birdClass("agBirdWingBack")}
            d="M21 13C17 7 11 3 5 4C10 7 14 11 17 15Z"
            fill="#063757"
          />
          {/* Ekor bercabang */}
          <path d="M12 16L2 12L8 17L1 21L13 19Z" fill="#063757" />
          {/* Tubuh & dada putih-krem */}
          <path
            d="M12 16C17 12 27 11 35 14C31 19 21 21 12 19Z"
            fill="#FFFDF7"
          />
          {/* Punggung navy */}
          <path
            d="M12 15C18 11 28 10 36 13C32 14 23 14 14 17Z"
            fill="#084973"
          />
          {/* Tenggorokan & paruh aksen oranye */}
          <path
            d="M32 13.5C35 13.5 38 14.5 41 15C38 16 35 16.5 32 16Z"
            fill="#E85026"
          />
          {/* Sayap sabit depan */}
          <path
            className={birdClass("agBirdWingFront")}
            d="M24 14C20 5 12 1 4 2C11 6 15 11 19 16Z"
            fill="#0E5A8A"
          />
          <circle cx="34.5" cy="13.8" r="1.1" fill="#063757" />
        </svg>
      </div>

      {/* Walet 2 (Chaser, ~36×23px) */}
      <div
        ref={chaserWrapRef}
        className={`${birdClass("agBirdWrap")} ${birdClass("agBirdOrbiting")} ${birdClass("agBirdChaser")}`}
      >
        <svg
          width="36"
          height="23"
          viewBox="0 0 44 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sayap belakang */}
          <path
            className={birdClass("agBirdWingBack")}
            d="M21 13C17 7 11 3 5 4C10 7 14 11 17 15Z"
            fill="#0B4F7A"
          />
          {/* Ekor bercabang */}
          <path d="M12 16L2 12L8 17L1 21L13 19Z" fill="#0B4F7A" />
          {/* Tubuh & dada putih-krem */}
          <path
            d="M12 16C17 12 27 11 35 14C31 19 21 21 12 19Z"
            fill="#FFFDF7"
          />
          {/* Punggung biru lebih cerah */}
          <path
            d="M12 15C18 11 28 10 36 13C32 14 23 14 14 17Z"
            fill="#146DA3"
          />
          {/* Tenggorokan & paruh aksen kuning-emas */}
          <path
            d="M32 13.5C35 13.5 38 14.5 41 15C38 16 35 16.5 32 16Z"
            fill="#F4A926"
          />
          {/* Sayap sabit depan */}
          <path
            className={birdClass("agBirdWingFront")}
            d="M24 14C20 5 12 1 4 2C11 6 15 11 19 16Z"
            fill="#146DA3"
          />
          <circle cx="34.5" cy="13.8" r="1.1" fill="#0B4F7A" />
        </svg>
      </div>
    </div>
  );
}
