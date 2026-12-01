"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type LogoSlide = {
  id: string;
  src: string;
  w: number;
  h: number;
  alt: string;
};

const SPONSOR_PLACEHOLDERS: readonly LogoSlide[] = [
  {
    id: "sp-1",
    src: "/images/beranda-fixui/assets/grab-logo.png",
    w: 738,
    h: 261,
    alt: "Placeholder sponsor NEOFEST 1 (Figma)",
  },
  {
    id: "sp-2",
    src: "/images/beranda-fixui/assets/grab-logo.png",
    w: 738,
    h: 261,
    alt: "Placeholder sponsor NEOFEST 2 (Figma)",
  },
  {
    id: "sp-3",
    src: "/images/beranda-fixui/assets/grab-logo.png",
    w: 738,
    h: 261,
    alt: "Placeholder sponsor NEOFEST 3 (Figma)",
  },
] as const;

const MEDIA_PLACEHOLDERS: readonly LogoSlide[] = [
  {
    id: "mp-1",
    src: "/images/beranda-fixui/assets/media-partner-logo.png",
    w: 512,
    h: 512,
    alt: "Placeholder media partner NEOFEST 1 (Figma)",
  },
  {
    id: "mp-2",
    src: "/images/beranda-fixui/assets/media-partner-logo.png",
    w: 512,
    h: 512,
    alt: "Placeholder media partner NEOFEST 2 (Figma)",
  },
  {
    id: "mp-3",
    src: "/images/beranda-fixui/assets/media-partner-logo.png",
    w: 512,
    h: 512,
    alt: "Placeholder media partner NEOFEST 3 (Figma)",
  },
] as const;

type SponsorMitraCarouselProps = {
  kind: "sponsor" | "media";
  intervalMs?: number;
};

export function SponsorMitraCarousel({
  kind,
  intervalMs = 4300,
}: SponsorMitraCarouselProps) {
  const slides = kind === "sponsor" ? SPONSOR_PLACEHOLDERS : MEDIA_PLACEHOLDERS;
  const labelHeading = kind === "sponsor" ? "Carousel Sponsor" : "Carousel Media Partner";
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const reduceMotionRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const goTo = useCallback(
    (nextIndex: number) => {
      const track = trackRef.current;
      const wrapped = ((nextIndex % slides.length) + slides.length) % slides.length;
      setActiveIdx(wrapped);
      if (!track) return;
      const w = track.clientWidth || 1;
      track.scrollTo({
        left: wrapped * w,
        behavior: reduceMotionRef.current ? "auto" : "smooth",
      });
    },
    [slides.length],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const rq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = rq.matches;
    if (rq.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden || pausedRef.current || draggingRef.current) return;
      setActiveIdx((prev) => {
        const next = (prev + 1) % slides.length;
        const track = trackRef.current;
        if (track) {
          track.scrollTo({
            left: next * (track.clientWidth || 1),
            behavior: "smooth",
          });
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, slides.length]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth <= 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    if (clamped !== activeIdx) setActiveIdx(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    draggingRef.current = true;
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
    track.scrollLeft = dragStartScrollRef.current - (e.clientX - dragStartXRef.current);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragStartXRef.current;
    track.style.scrollSnapType = "";
    track.style.scrollBehavior = "";
    if (Math.abs(dx) > 24) {
      goTo(activeIdx + (dx < 0 ? 1 : -1));
    } else {
      goTo(activeIdx);
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIdx - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIdx + 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labelHeading}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
      className="beranda-sponsor-portal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20A]"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="beranda-sponsor-track"
      >
        {slides.map((s) => (
          <div key={s.id} className="beranda-sponsor-slide">
            <Image
              unoptimized
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              className="beranda-sponsor-logo-img"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label={`${labelHeading}: sebelumnya`}
        onClick={(e) => {
          e.stopPropagation();
          goTo(activeIdx - 1);
        }}
        className="beranda-sponsor-nav beranda-sponsor-nav--prev focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20A]"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.5 4.5 7 10l5.5 5.5" />
        </svg>
      </button>

      <button
        type="button"
        aria-label={`${labelHeading}: berikutnya`}
        onClick={(e) => {
          e.stopPropagation();
          goTo(activeIdx + 1);
        }}
        className="beranda-sponsor-nav beranda-sponsor-nav--next focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20A]"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.5 4.5 13 10l-5.5 5.5" />
        </svg>
      </button>

      <div className="beranda-sponsor-dots-row" role="tablist" aria-label={`Indikator ${labelHeading}`}>
        {slides.map((s, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`${labelHeading} slide ${idx + 1}: ${s.alt}`}
              onClick={(e) => {
                e.stopPropagation();
                goTo(idx);
              }}
              className="beranda-sponsor-dot-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20A]"
            >
              <span
                aria-hidden="true"
                className={`beranda-sponsor-dot-pill ${active ? "beranda-sponsor-dot-pill--active" : ""}`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
