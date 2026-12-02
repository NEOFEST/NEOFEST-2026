"use client";

const SUNSET_CLOUDS = [
  { id: "c1", cls: "beranda-sky-cloud--1", fill: "rgba(255, 249, 232, 0.72)", widthClass: "w-48 sm:w-64 lg:w-[22vw]" },
  { id: "c2", cls: "beranda-sky-cloud--2", fill: "rgba(255, 228, 184, 0.56)", widthClass: "w-40 sm:w-56 lg:w-[18vw]" },
  { id: "c3", cls: "beranda-sky-cloud--3", fill: "rgba(255, 245, 214, 0.65)", widthClass: "w-52 sm:w-72 lg:w-[24vw]" },
  { id: "c4", cls: "beranda-sky-cloud--4", fill: "rgba(255, 236, 198, 0.54)", widthClass: "w-36 sm:w-52 lg:w-[16vw]" },
] as const;

const BREEZE_RIBBONS = [
  { id: "b1", cls: "beranda-wind-ribbon--1", color: "rgba(255, 252, 238, 0.72)" },
  { id: "b2", cls: "beranda-wind-ribbon--2", color: "rgba(255, 212, 102, 0.58)" },
  { id: "b3", cls: "beranda-wind-ribbon--3", color: "rgba(255, 249, 228, 0.64)" },
] as const;

function SunsetCloudSvg({ fill, className }: { fill: string; className: string }) {
  return (
    <svg viewBox="0 0 260 92" fill="none" aria-hidden="true" className={`h-auto ${className}`}>
      <ellipse cx="132" cy="64" rx="96" ry="20" fill={fill} />
      <ellipse cx="78" cy="52" rx="46" ry="24" fill={fill} />
      <ellipse cx="144" cy="40" rx="58" ry="28" fill={fill} />
      <ellipse cx="198" cy="54" rx="40" ry="20" fill={fill} />
    </svg>
  );
}

function WindGustSvg({ color, className }: { color: string; className: string }) {
  return (
    <svg viewBox="0 0 340 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 38 C76 16, 148 54, 232 28 C272 16, 306 18, 320 30 C328 38, 316 48, 304 42 C295 37, 301 26, 310 27"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        className="beranda-wind-path"
      />
      <path
        d="M42 50 C108 38, 174 58, 252 44"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.72"
        className="beranda-wind-path beranda-wind-path--sub"
      />
    </svg>
  );
}

export function BerandaSkyAmbient() {
  return (
    <div
      aria-hidden="true"
      className="beranda-sky-ambient pointer-events-none select-none"
    >
      <div className="beranda-sky-sunbeam" />

      {SUNSET_CLOUDS.map((cloud) => (
        <div key={cloud.id} className={`beranda-sky-cloud ${cloud.cls}`}>
          <SunsetCloudSvg fill={cloud.fill} className={cloud.widthClass} />
        </div>
      ))}

      {BREEZE_RIBBONS.map((ribbon) => (
        <div key={ribbon.id} className={`beranda-wind-ribbon ${ribbon.cls}`}>
          <WindGustSvg color={ribbon.color} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
