import styles from "./ProgramSkyAmbient.module.css";

function skyClass(name: string): string {
  return styles?.[name] ?? name;
}

const CLOUDS = [
  { id: "cloud-1", className: "programSkyCloud1", sizeClass: "w-56 md:w-80" },
  { id: "cloud-2", className: "programSkyCloud2", sizeClass: "w-44 md:w-72" },
  { id: "cloud-3", className: "programSkyCloud3", sizeClass: "w-60 md:w-96" },
  { id: "cloud-4", className: "programSkyCloud4", sizeClass: "w-52 md:w-80" },
] as const;

const BIRDS = [
  {
    id: "bird-1",
    className: "programSkyBird1",
    sizeClass: "w-8",
    wingOffset: "",
  },
  {
    id: "bird-2",
    className: "programSkyBird2",
    sizeClass: "w-6",
    wingOffset: "programSkyBirdWingsOffset1",
  },
  {
    id: "bird-3",
    className: "programSkyBird3",
    sizeClass: "w-7",
    wingOffset: "programSkyBirdWingsOffset2",
  },
] as const;

function SoftCloudSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      aria-hidden="true"
      className={`h-auto ${className}`}
    >
      <ellipse cx="120" cy="64" rx="92" ry="22" fill="rgba(255,255,255,0.45)" />
      <ellipse cx="84" cy="50" rx="48" ry="26" fill="rgba(255,255,255,0.58)" />
      <ellipse cx="140" cy="46" rx="54" ry="28" fill="rgba(255,255,255,0.62)" />
      <ellipse cx="112" cy="58" rx="68" ry="22" fill="rgba(255,255,255,0.65)" />
    </svg>
  );
}

function BirdSilhouetteSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 18"
      fill="none"
      aria-hidden="true"
      className={`h-auto ${className}`}
    >
      <path
        d="M2 12 C9 3, 15 4, 20 11 C25 4, 31 3, 38 12 C32 8, 26 9, 20 14 C14 9, 8 8, 2 12 Z"
        fill="#084973"
      />
    </svg>
  );
}

export function ProgramSkyAmbient() {
  const cloudBase = skyClass("programSkyCloud");
  const birdBase = skyClass("programSkyBird");
  const wingBase = skyClass("programSkyBirdWings");

  return (
    <div
      className={`${skyClass("programSkyLayer")} pointer-events-none absolute inset-0 z-0 overflow-hidden`}
      aria-hidden="true"
    >
      {CLOUDS.map((cloud) => (
        <div
          key={cloud.id}
          className={`${cloudBase} ${skyClass(cloud.className)}`}
        >
          <SoftCloudSvg className={cloud.sizeClass} />
        </div>
      ))}

      {BIRDS.map((bird) => (
        <div
          key={bird.id}
          className={`${birdBase} ${skyClass(bird.className)}`}
        >
          <BirdSilhouetteSvg
            className={`${wingBase} ${bird.wingOffset ? skyClass(bird.wingOffset) : ""} ${bird.sizeClass}`.trim()}
          />
        </div>
      ))}
    </div>
  );
}
