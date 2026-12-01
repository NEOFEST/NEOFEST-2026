"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
 * Koordinat pusat ketujuh batu nomor Pekan Acara di kanvas 1280×2240:
 * 1: (315, 893), 2: (574, 938), 3: (829, 966), 4: (1035, 1072),
 * 5: (774, 1131), 6: (527, 1173), 7: (336, 1288)
 */
const TITIK_BATU = [
  { nomor: 1, x: 315, y: 893 },
  { nomor: 2, x: 574, y: 938 },
  { nomor: 3, x: 829, y: 966 },
  { nomor: 4, x: 1035, y: 1072 },
  { nomor: 5, x: 774, y: 1131 },
  { nomor: 6, x: 527, y: 1173 },
  { nomor: 7, x: 336, y: 1288 },
] as const;

/*
 * Titik-titik jalan pasir dari bawah subjudul Pekan Acara (y=720) melewati
 * ketujuh batu nomor (1..7) sampai ujung jalan di tebing (y=1355).
 */
const TITIK_JALAN: readonly [number, number][] = [
  [965, 720],
  [976, 740],
  [953, 755],
  [900, 770],
  [824, 785],
  [719, 800],
  [616, 820],
  [535, 840],
  [445, 856],
  [335, 872],
  [260, 888],
  [315, 898], // 1: PRA EVENT
  [436, 920],
  [574, 938], // 2: PEMBUKAAN
  [709, 950],
  [829, 966], // 3: IIBFE
  [916, 980],
  [990, 995],
  [1039, 1010],
  [1067, 1025],
  [1078, 1040],
  [1072, 1055],
  [1035, 1072], // 4: ITGT
  [1002, 1085],
  [943, 1100],
  [869, 1115],
  [774, 1131], // 5: WORKSHOP
  [692, 1145],
  [587, 1160],
  [527, 1173], // 6: BOOTH INTERAKTIF
  [428, 1190],
  [372, 1205],
  [324, 1220],
  [293, 1235],
  [277, 1250],
  [274, 1265],
  [288, 1280],
  [336, 1295], // 7: PENUTUPAN
  [375, 1312],
  [430, 1326],
  [505, 1340],
  [604, 1355],
];

function buatJalurHalus(pts: readonly [number, number][]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const JALUR_S_CURVE = buatJalurHalus(TITIK_JALAN);

const GARIS_ANGIN = [
  { left: "2%", width: "3.5px", height: "270px", dur: "0.3s", delay: "-0.1s" },
  { left: "5.5%", width: "2px", height: "200px", dur: "0.4s", delay: "-0.25s" },
  { left: "94.5%", width: "2.5px", height: "220px", dur: "0.37s", delay: "-0.18s" },
  { left: "98%", width: "3.5px", height: "290px", dur: "0.29s", delay: "-0.06s" },
] as const;

export function SinematikAgenda() {
  const wadahRef = useRef<HTMLDivElement>(null);
  const jalurRef = useRef<SVGPathElement>(null);
  const kilauRef = useRef<SVGPathElement>(null);
  const kursorRef = useRef<SVGGElement>(null);
  const anginRef = useRef<HTMLDivElement>(null);
  const [tahapSorot, setTahapSorot] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const elemenGulir = Array.from(document.querySelectorAll<HTMLElement>("[data-gulir]"));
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

    const jalur = jalurRef.current;
    const kilau = kilauRef.current;
    const kursor = kursorRef.current;
    const panjangJalur = jalur ? jalur.getTotalLength() : 0;

    if (jalur && kilau && panjangJalur > 0) {
      jalur.style.strokeDasharray = `${panjangJalur}`;
      jalur.style.strokeDashoffset = `${panjangJalur}`;
      kilau.style.strokeDasharray = `${panjangJalur}`;
      kilau.style.strokeDashoffset = `${panjangJalur}`;
    }

    let rafId: number | null = null;
    let lastScrollY = window.scrollY;
    let timerAngin: number | undefined;

    const perbaruiScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const delta = Math.abs(scrollY - lastScrollY);
      lastScrollY = scrollY;

      if (anginRef.current && delta > 16) {
        anginRef.current.dataset.angin = "aktif";
        if (timerAngin !== undefined) window.clearTimeout(timerAngin);
        timerAngin = window.setTimeout(() => {
          if (anginRef.current) anginRef.current.dataset.angin = "diam";
        }, 280);
      }

      const wadah = wadahRef.current;
      const tinggiLayar = window.innerHeight || 1;

      if (wadah && jalur && kilau && panjangJalur > 0) {
        const rect = wadah.getBoundingClientRect();
        const titikPandang = tinggiLayar * 0.58;
        const posisiDiKanvas = (titikPandang - rect.top) / Math.max(rect.height, 1);
        const progresJalur = Math.min(
          Math.max((posisiDiKanvas - 0.31) / 0.3, 0),
          1,
        );

        const offset = panjangJalur * (1 - progresJalur);
        jalur.style.strokeDashoffset = `${offset.toFixed(1)}`;
        kilau.style.strokeDashoffset = `${offset.toFixed(1)}`;

        const titik = jalur.getPointAtLength(panjangJalur * progresJalur);
        if (kursor) {
          kursor.setAttribute(
            "transform",
            `translate(${titik.x.toFixed(1)}, ${titik.y.toFixed(1)})`,
          );
          kursor.style.opacity =
            progresJalur > 0.005 && progresJalur < 0.995 ? "1" : "0";
        }

        let tahapMaks = 0;
        for (const b of TITIK_BATU) {
          if (progresJalur > 0.02 && titik.y >= b.y - 10) {
            tahapMaks = b.nomor;
          }
        }
        setTahapSorot(tahapMaks);

        const kartuTahap = document.querySelectorAll<HTMLElement>("[data-tahap]");
        kartuTahap.forEach((kartu) => {
          const nomor = Number(kartu.dataset.tahap);
          kartu.dataset.aktif = nomor <= tahapMaks ? "true" : "false";
          kartu.dataset.sorot = nomor === tahapMaks ? "true" : "false";
        });
      }
    };

    const jadwalkanScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(perbaruiScroll);
      }
    };

    window.addEventListener("scroll", jadwalkanScroll, { passive: true });
    window.addEventListener("resize", jadwalkanScroll, { passive: true });
    perbaruiScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", jadwalkanScroll);
      window.removeEventListener("resize", jadwalkanScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerAngin !== undefined) window.clearTimeout(timerAngin);
    };
  }, []);

  return (
    <>
      {/* Hembusan angin sinematik di tepi kiri-kanan layar saat di-scroll */}
      <div
        ref={anginRef}
        data-angin="diam"
        aria-hidden="true"
        className="ag-angin-layar"
      >
        {GARIS_ANGIN.map((g, i) => (
          <span
            key={i}
            className="ag-angin-garis"
            style={
              {
                left: g.left,
                width: g.width,
                height: g.height,
                animationDelay: g.delay,
                "--dur": g.dur,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Lapisan atmosfer hidup & jejak cahaya di kanvas 1280×2240 */}
      <div
        ref={wadahRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden select-none"
      >
        {/* Awan lembut yang melintas perlahan di langit */}
        <div className="ag-awan-lintas-1 absolute top-[72px] left-0 opacity-60">
          <AwanLangitLembut className="w-56" />
        </div>
        <div className="ag-awan-lintas-2 absolute top-[170px] left-0 opacity-45">
          <AwanLangitLembut className="w-44" />
        </div>
        <div className="ag-awan-lintas-3 absolute top-[120px] left-0 opacity-40">
          <AwanLangitLembut className="w-64" />
        </div>

        {/* Burung terbang melintasi lembah */}
        <div className="ag-burung-1 absolute top-[135px] left-0">
          <SiluetBurung className="ag-kepak w-7 opacity-75" />
        </div>
        <div className="ag-burung-2 absolute top-[205px] left-0">
          <SiluetBurung className="ag-kepak w-5 opacity-60" />
        </div>

        {/* Kupu-kupu NEOFEST beterbangan di bukit hijau Pekan Acara */}
        <div
          className="ag-kupu-1 absolute hidden lg:block"
          style={{
            top: `${(690 / 2240) * 100}%`,
            left: `${(95 / 1280) * 100}%`,
            width: `${(42 / 1280) * 100}%`,
          }}
        >
          <Image unoptimized src="/presensi/kupu-oranye.svg" alt="" width={42} height={48} className="h-auto w-full" />
        </div>
        <div
          className="ag-kupu-2 absolute hidden lg:block"
          style={{
            top: `${(860 / 2240) * 100}%`,
            left: `${(1135 / 1280) * 100}%`,
            width: `${(38 / 1280) * 100}%`,
          }}
        >
          <Image unoptimized src="/presensi/kupu-biru.svg" alt="" width={38} height={44} className="h-auto w-full" />
        </div>

        {/* Jejak cahaya emas di sepanjang jalan Pekan Acara (1 -> 7) */}
        <svg
          viewBox="0 0 1280 2240"
          fill="none"
          className="hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="ag-jejak-emas" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF8C9" />
              <stop offset="45%" stopColor="#FFC20A" />
              <stop offset="100%" stopColor="#F3620F" />
            </linearGradient>
            <filter id="ag-pendar-emas" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Pendar luar jejak emas */}
          <path
            ref={kilauRef}
            d={JALUR_S_CURVE}
            stroke="url(#ag-jejak-emas)"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.48"
            filter="url(#ag-pendar-emas)"
          />

          {/* Inti garis jejak cahaya */}
          <path
            ref={jalurRef}
            d={JALUR_S_CURVE}
            stroke="url(#ag-jejak-emas)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Cincin penanda di 7 titik batu nomor yang menyala saat dilewati */}
          {TITIK_BATU.map((t) => {
            const sudahLewat = tahapSorot >= t.nomor;
            const sedangSorot = tahapSorot === t.nomor;
            return (
              <g key={t.nomor} transform={`translate(${t.x}, ${t.y})`}>
                {sudahLewat && (
                  <ellipse
                    rx={sedangSorot ? 44 : 37}
                    ry={sedangSorot ? 34 : 28}
                    fill="none"
                    stroke={sedangSorot ? "#FFC20A" : "rgba(255, 194, 10, 0.55)"}
                    strokeWidth={sedangSorot ? 3 : 2}
                    strokeDasharray={sedangSorot ? "8 6" : undefined}
                    filter="url(#ag-pendar-emas)"
                  />
                )}
              </g>
            );
          })}

          {/* Logo NEOFEST di ujung jejak cahaya scroll (tanpa background) */}
          <g ref={kursorRef} opacity="0">
            <image
              href="/images/Logo-Neofest.png"
              x="-22"
              y="-22"
              width="44"
              height="44"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </svg>
      </div>
    </>
  );
}

function AwanLangitLembut({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 240 96" fill="none" className={`h-auto ${className}`}>
      <ellipse cx="120" cy="64" rx="92" ry="22" fill="rgba(255,255,255,0.45)" />
      <ellipse cx="84" cy="50" rx="48" ry="26" fill="rgba(255,255,255,0.58)" />
      <ellipse cx="140" cy="46" rx="54" ry="28" fill="rgba(255,255,255,0.62)" />
      <ellipse cx="112" cy="58" rx="68" ry="22" fill="rgba(255,255,255,0.65)" />
    </svg>
  );
}

function SiluetBurung({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 18" fill="none" className={`h-auto ${className}`}>
      <path
        d="M2 12 C9 3, 15 4, 20 11 C25 4, 31 3, 38 12 C32 8, 26 9, 20 14 C14 9, 8 8, 2 12 Z"
        fill="#084973"
      />
    </svg>
  );
}
