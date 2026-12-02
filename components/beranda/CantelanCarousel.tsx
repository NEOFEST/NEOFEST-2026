"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const HERO_SLIDES = [
  {
    src: "/images/beranda-fixui/assets/hero-photo.png",
    alt: "Sorotan visual festival NEOFEST KM ITERA 2026",
    posClass: "object-center",
  },
  {
    src: "/images/beranda-fixui/assets/pekan-bg.png",
    alt: "Lanskap pegunungan Pekan Perayaan NEOFEST",
    posClass: "object-center",
  },
  {
    src: "/agenda/latar-agenda.png",
    alt: "Jalur petualangan dua pekan Agenda NEOFEST",
    posClass: "object-[50%_22%]",
  },
] as const;

const AUTO_SCROLL_INTERVAL_MS = 4200;

export function CantelanCarousel() {
  const swayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);
  const velocityBoostRef = useRef(0);
  const reduceMotionRef = useRef(false);
  const [, setSlideTick] = useState(0);

  const nudgePendulum = useCallback((impulse: number) => {
    velocityBoostRef.current = Math.max(-24, Math.min(24, velocityBoostRef.current + impulse));
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number, dirImpulse = 0) => {
      const track = trackRef.current;
      if (!track) return;
      const wrapped = ((nextIndex % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
      activeIdxRef.current = wrapped;
      const slideWidth = track.clientWidth || 1;
      track.scrollTo({
        left: wrapped * slideWidth,
        behavior: reduceMotionRef.current ? "auto" : "smooth",
      });
      if (!reduceMotionRef.current && dirImpulse !== 0) {
        nudgePendulum(dirImpulse);
      }
      setSlideTick((n) => n + 1);
    },
    [nudgePendulum],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = reduceQuery.matches;

    const el = swayRef.current;
    if (!el || reduceQuery.matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    let angle = 0;
    let angVel = 0;
    let elapsed = 0;

    // Model fisika bandul angin tidak simetris agar ayunan tampak alami
    const step = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      if (!document.hidden) {
        elapsed += dt;
        const windTargetDeg =
          1.12 * Math.sin(elapsed * 0.85) +
          0.62 * Math.sin(elapsed * 1.48 + 1.1) +
          0.34 * Math.cos(elapsed * 2.25 + 0.5);

        angVel += velocityBoostRef.current;
        velocityBoostRef.current = 0;

        const springK = 14;
        const dampingC = 3.6;
        const accel = springK * (windTargetDeg - angle) - dampingC * angVel;
        angVel += accel * dt;
        angle += angVel * dt;

        el.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceQuery.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden || pausedRef.current || draggingRef.current) return;
      goToSlide(activeIdxRef.current + 1, 1.4);
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [goToSlide]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth <= 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== activeIdxRef.current) {
      activeIdxRef.current = Math.max(0, Math.min(HERO_SLIDES.length - 1, idx));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = track.scrollLeft;
    track.style.scrollSnapType = "none";
    track.style.scrollBehavior = "auto";
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 4) dragMovedRef.current = true;
    track.scrollLeft = dragStartScrollRef.current - dx;
  };

  const endMouseDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragStartXRef.current;
    track.style.scrollSnapType = "";
    track.style.scrollBehavior = "";
    if (dragMovedRef.current && Math.abs(dx) > 28) {
      const targetIdx = activeIdxRef.current + (dx < 0 ? 1 : -1);
      const clamped = Math.max(0, Math.min(HERO_SLIDES.length - 1, targetIdx));
      goToSlide(clamped, dx < 0 ? 2.4 : -2.4);
    } else {
      goToSlide(activeIdxRef.current);
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(activeIdxRef.current - 1, -2.2);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(activeIdxRef.current + 1, 2.2);
    }
  };

  return (
    <div
      ref={swayRef}
      data-figma-node="633:373"
      className="beranda-cantelan"
      onMouseEnter={() => {
        pausedRef.current = true;
        nudgePendulum(1.8);
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        nudgePendulum(-1.5);
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
    >
      <Image
        unoptimized
        src="/images/beranda-fixui/assets/cantelan-arch.svg"
        alt=""
        width={638}
        height={352}
        aria-hidden="true"
        preload
        className="beranda-cantelan-arch pointer-events-none select-none"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Sorotan visual festival NEOFEST"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="beranda-cantelan-photo-frame group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endMouseDrag}
          onPointerCancel={endMouseDrag}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
          className="beranda-cantelan-track"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.src} className="beranda-cantelan-slide">
              <Image
                unoptimized
                src={slide.src}
                alt={slide.alt}
                width={738}
                height={414}
                preload={idx === 0}
                draggable={false}
                className={`h-full w-full select-none object-cover ${slide.posClass}`}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Slide sebelumnya"
          onClick={() => goToSlide(activeIdxRef.current - 1, -2.5)}
          className="beranda-carousel-nav beranda-carousel-nav--prev focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Slide berikutnya"
          onClick={() => goToSlide(activeIdxRef.current + 1, 2.5)}
          className="beranda-carousel-nav beranda-carousel-nav--next focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <Image
        unoptimized
        src="/images/Logo-Neofest.png"
        alt=""
        width={1440}
        height={1440}
        aria-hidden="true"
        preload
        className="beranda-cantelan-logo pointer-events-none select-none"
      />
    </div>
  );
}
