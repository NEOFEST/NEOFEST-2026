type LeafSpec = {
  id: string;
  startX: number;
  startY: number;
  groundY: number;
  driftA: number;
  driftB: number;
  landX: number;
  gustX: number;
  r0: number;
  landRot: number;
  sizePx: number;
  dur: number;
  delay: number;
  variant: 0 | 1 | 2;
  color: string;
  veinColor: string;
};

// 22 daun kurasi terbagi 2 aliran (kanopi atas & gerbang bawah) diarahkan menuju 3 zona tumpukan tanah
// (~24%, ~51%, ~76% lebar kanvas) agar tampak jatuh, bertumpuk rapat di tanah, lalu tersapu angin ke kanan.
const FALLING_LEAVES: readonly LeafSpec[] = [
  // Aliran kanopi atas kiri, tengah & kanan -> jatuh sampai zona tumpukan tanah
  { id: "lf-01", startX: 11, startY: 2.5, groundY: 96.8, driftA: 48, driftB: 18, landX: 115, gustX: 175, r0: -18, landRot: 14, sizePx: 30, dur: 19.5, delay: -1.4, variant: 0, color: "#7FA64F", veinColor: "#446D3A" },
  { id: "lf-02", startX: 19, startY: 5.0, groundY: 97.6, driftA: 34, driftB: 12, landX: 52, gustX: 185, r0: 24, landRot: -22, sizePx: 27, dur: 20.4, delay: -6.2, variant: 1, color: "#A4BF66", veinColor: "#5C8343" },
  { id: "lf-03", startX: 78, startY: 4.0, groundY: 96.4, driftA: -28, driftB: 16, landX: -34, gustX: 165, r0: -32, landRot: 18, sizePx: 29, dur: 18.4, delay: -3.5, variant: 2, color: "#E9A93B", veinColor: "#B87314" },
  { id: "lf-04", startX: 89, startY: 6.5, groundY: 97.3, driftA: -46, driftB: -16, landX: -120, gustX: 170, r0: 16, landRot: -14, sizePx: 33, dur: 20.6, delay: -9.8, variant: 0, color: "#67944B", veinColor: "#3D612E" },
  { id: "lf-05", startX: 16, startY: 7.5, groundY: 95.9, driftA: 56, driftB: 28, landX: 98, gustX: 180, r0: 40, landRot: 26, sizePx: 26, dur: 17.6, delay: -12.9, variant: 2, color: "#F29D26", veinColor: "#B86209" },
  { id: "lf-06", startX: 83, startY: 3.0, groundY: 98.1, driftA: -30, driftB: -18, landX: -78, gustX: 190, r0: -12, landRot: 8, sizePx: 30, dur: 21.8, delay: -15.6, variant: 1, color: "#7EB25D", veinColor: "#466E36" },
  { id: "lf-07", startX: 7, startY: 11.0, groundY: 97.1, driftA: 72, driftB: 42, landX: 158, gustX: 175, r0: -25, landRot: -19, sizePx: 28, dur: 20.2, delay: -17.8, variant: 1, color: "#6EA354", veinColor: "#3E6831" },
  { id: "lf-08", startX: 72, startY: 7.0, groundY: 96.5, driftA: -22, driftB: 18, landX: 20, gustX: 160, r0: 12, landRot: 11, sizePx: 27, dur: 18.8, delay: -8.1, variant: 0, color: "#A4BF66", veinColor: "#5C8343" },
  { id: "lf-09", startX: 28, startY: 16.0, groundY: 97.8, driftA: 24, driftB: -12, landX: -18, gustX: 175, r0: 28, landRot: -28, sizePx: 30, dur: 19.2, delay: -4.8, variant: 0, color: "#7FA64F", veinColor: "#446D3A" },
  { id: "lf-10", startX: 91, startY: 14.0, groundY: 96.0, driftA: -54, driftB: -26, landX: -135, gustX: 160, r0: -40, landRot: 22, sizePx: 28, dur: 21.4, delay: -11.5, variant: 2, color: "#EBB844", veinColor: "#B67D14" },
  { id: "lf-11", startX: 21, startY: 22.0, groundY: 96.7, driftA: 42, driftB: 14, landX: 46, gustX: 180, r0: 10, landRot: 6, sizePx: 31, dur: 17.8, delay: -14.1, variant: 1, color: "#67944B", veinColor: "#3D612E" },
  { id: "lf-12", startX: 84, startY: 25.0, groundY: 97.4, driftA: -40, driftB: -12, landX: -84, gustX: 170, r0: -16, landRot: -12, sizePx: 29, dur: 18.6, delay: -16.5, variant: 0, color: "#A4BF66", veinColor: "#5C8343" },

  // Aliran pohon tengah -> menumpuk rapat ke 3 kelompok tumpukan di atas tanah (24%, 51%, 76%)
  { id: "lf-13", startX: 22, startY: 60.0, groundY: 96.2, driftA: 28, driftB: 8, landX: 22, gustX: 185, r0: -20, landRot: 16, sizePx: 32, dur: 11.4, delay: -8.1, variant: 0, color: "#7FA64F", veinColor: "#446D3A" },
  { id: "lf-14", startX: 27, startY: 63.0, groundY: 96.9, driftA: -14, driftB: -6, landX: -18, gustX: 195, r0: 22, landRot: -15, sizePx: 28, dur: 12.2, delay: -9.3, variant: 1, color: "#A4BF66", veinColor: "#5C8343" },
  { id: "lf-15", startX: 49, startY: 61.5, groundY: 96.6, driftA: 18, driftB: -10, landX: 16, gustX: 190, r0: -10, landRot: 9, sizePx: 31, dur: 11.0, delay: -7.5, variant: 2, color: "#ECA938", veinColor: "#B46F0F" },
  { id: "lf-16", startX: 54, startY: 62.5, groundY: 97.4, driftA: -18, driftB: 10, landX: -22, gustX: 180, r0: 30, landRot: -21, sizePx: 32, dur: 12.6, delay: -9.8, variant: 0, color: "#6EA354", veinColor: "#3E6831" },
  { id: "lf-17", startX: 74, startY: 64.0, groundY: 96.3, driftA: 16, driftB: -8, landX: 14, gustX: 175, r0: -34, landRot: 24, sizePx: 27, dur: 11.8, delay: -8.9, variant: 2, color: "#F29D26", veinColor: "#B86209" },
  { id: "lf-18", startX: 79, startY: 66.0, groundY: 97.1, driftA: -22, driftB: 6, landX: -28, gustX: 180, r0: 14, landRot: -9, sizePx: 30, dur: 12.4, delay: -10.4, variant: 1, color: "#67944B", veinColor: "#3D612E" },
  { id: "lf-19", startX: 47, startY: 59.5, groundY: 97.9, driftA: 24, driftB: 12, landX: 34, gustX: 185, r0: -8, landRot: 12, sizePx: 29, dur: 13.0, delay: -5.2, variant: 0, color: "#7EB25D", veinColor: "#466E36" },
  { id: "lf-20", startX: 25, startY: 65.0, groundY: 97.5, driftA: 12, driftB: -8, landX: -6, gustX: 175, r0: 18, landRot: -18, sizePx: 29, dur: 12.8, delay: -2.8, variant: 1, color: "#A4BF66", veinColor: "#5C8343" },
  { id: "lf-21", startX: 52, startY: 64.5, groundY: 96.0, driftA: -14, driftB: 8, landX: -8, gustX: 195, r0: 26, landRot: -11, sizePx: 28, dur: 11.6, delay: -6.1, variant: 2, color: "#E9A93B", veinColor: "#B87314" },
  { id: "lf-22", startX: 76, startY: 62.0, groundY: 97.7, driftA: -12, driftB: 10, landX: -12, gustX: 170, r0: -22, landRot: 17, sizePx: 31, dur: 12.0, delay: -4.4, variant: 0, color: "#7FA64F", veinColor: "#446D3A" },
] as const;

const LANTERN_SPARKS = [
  { id: "sp-1", left: "67.8%", top: "6.4%", size: 4.5, dur: "3.2s", delay: "0s" },
  { id: "sp-2", left: "70.6%", top: "7.5%", size: 3.5, dur: "3.9s", delay: "-1.1s" },
  { id: "sp-3", left: "69.1%", top: "5.7%", size: 3.8, dur: "4.4s", delay: "-2.3s" },
  { id: "sp-4", left: "82.4%", top: "8.2%", size: 5.5, dur: "3.6s", delay: "-0.5s" },
  { id: "sp-5", left: "86.1%", top: "9.4%", size: 4.5, dur: "4.1s", delay: "-1.7s" },
  { id: "sp-6", left: "83.6%", top: "10.3%", size: 4.0, dur: "3.4s", delay: "-2.8s" },
  { id: "sp-7", left: "85.2%", top: "7.4%", size: 3.6, dur: "4.6s", delay: "-0.9s" },
] as const;

function FallingLeafSvg({
  variant,
  color,
  veinColor,
}: {
  variant: 0 | 1 | 2;
  color: string;
  veinColor: string;
}) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 36 26" fill="none" className="h-full w-full overflow-visible">
        <path
          d="M4 18C9 6 20 2 33 6C30 18 19 23 4 18Z"
          fill={color}
        />
        <path
          d="M6 17C14 12 22 9 31 7"
          stroke={veinColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 32 28" fill="none" className="h-full w-full overflow-visible">
        <path
          d="M5 14C10 4 21 3 29 11C25 22 14 24 5 14Z"
          fill={color}
        />
        <path
          d="M7 14C13 11 20 11 27 11.5"
          stroke={veinColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 38 24" fill="none" className="h-full w-full overflow-visible">
      <path
        d="M3 16C11 4 23 1 36 8C29 19 16 22 3 16Z"
        fill={color}
      />
      <path
        d="M4 15.5C14 11 24 9 34 8.5"
        stroke={veinColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RegistrasiLanternLighting() {
  return (
    <>
      {/* Efek pencahayaan lentera pada pohon kanan kanvas desktop */}
      <div
        aria-hidden="true"
        data-figma-node="layer:lantern-lighting"
        className="registrasi-lantern-lighting registrasi-desktop-layer pointer-events-none select-none"
      >
        <div className="registrasi-lantern-aura registrasi-lantern-aura--left" />
        <div className="registrasi-lantern-beam registrasi-lantern-beam--left" />
        <div className="registrasi-lantern-aura registrasi-lantern-aura--right" />
        <div className="registrasi-lantern-beam registrasi-lantern-beam--right" />
      </div>

      {/* Pijar inti cahaya & partikel cahaya hangat di atas lentera (tanpa mengganggu keterbacaan teks) */}
      <div
        aria-hidden="true"
        data-figma-node="layer:lantern-bloom"
        className="registrasi-lantern-bloom registrasi-desktop-layer pointer-events-none select-none"
      >
        <div className="registrasi-lantern-core registrasi-lantern-core--left" />
        <div className="registrasi-lantern-core registrasi-lantern-core--right" />
        {LANTERN_SPARKS.map((sp) => (
          <span
            key={sp.id}
            className="registrasi-lantern-spark"
            style={{
              left: sp.left,
              top: sp.top,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              animationDuration: sp.dur,
              animationDelay: sp.delay,
            }}
          />
        ))}
      </div>
    </>
  );
}

export function RegistrasiMobileLanternDecor() {
  return (
    <div
      aria-hidden="true"
      className="registrasi-mobile-lantern pointer-events-none select-none lg:hidden"
    >
      <div className="registrasi-mobile-lantern-glow" />
      <svg viewBox="0 0 110 120" fill="none" className="relative h-full w-full">
        <path d="M58 0 Q64 20 62 30" stroke="#6F4C24" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="44" y="28" width="36" height="8" rx="4" fill="#8A511D" />
        <path
          d="M42 36 C34 50 35 72 44 86 L80 86 C89 72 90 50 82 36 Z"
          fill="#F59E28"
        />
        <ellipse cx="62" cy="61" rx="16" ry="20" fill="#FFF7A8" />
        <circle cx="62" cy="61" r="8" fill="#FFFDF2" />
        <rect x="46" y="84" width="32" height="6" rx="3" fill="#8A511D" />
        <path d="M60 90 Q57 104 51 114 M64 90 Q66 105 72 113" stroke="#E87D1E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function RegistrasiFallingLeaves() {
  return (
    <div
      aria-hidden="true"
      data-figma-node="layer:falling-leaves"
      className="registrasi-leaves-stage pointer-events-none select-none"
    >
      {FALLING_LEAVES.map((leaf) => (
        <span
          key={leaf.id}
          className="registrasi-leaf-carrier"
          style={
            {
              left: `${leaf.startX}%`,
              width: `${leaf.sizePx}px`,
              height: `${Math.round(leaf.sizePx * 0.72)}px`,
              "--leaf-start": `${leaf.startY}%`,
              "--leaf-ground": `${leaf.groundY}%`,
              "--drift-a": `${leaf.driftA}px`,
              "--drift-b": `${leaf.driftB}px`,
              "--land-x": `${leaf.landX}px`,
              "--gust-x": `${leaf.gustX}px`,
              "--r0": `${leaf.r0}deg`,
              "--land-rot": `${leaf.landRot}deg`,
              animationDuration: `${leaf.dur}s`,
              animationDelay: `${leaf.delay}s`,
            } as React.CSSProperties
          }
        >
          <span
            className="registrasi-leaf-flutter"
            style={{ animationDuration: `${(2.6 + (leaf.variant * 0.7)).toFixed(1)}s` }}
          >
            <FallingLeafSvg
              variant={leaf.variant}
              color={leaf.color}
              veinColor={leaf.veinColor}
            />
          </span>
        </span>
      ))}
    </div>
  );
}
