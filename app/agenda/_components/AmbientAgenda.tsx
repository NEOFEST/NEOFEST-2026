import Image from "next/image";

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

/**
 * Lapisan atmosfer statis (awan melintas, burung jauh, kupu-kupu) berbasis CSS @keyframes murni.
 * 100% Server Component (0 KB Client JS).
 */
export function AmbientAgenda() {
  return (
    <div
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
      <div className="ag-kupu-1 absolute top-[24%] left-[3%] xl:top-[690px] xl:left-[95px]">
        <Image
          src="/presensi/kupu-oranye.svg"
          alt=""
          width={42}
          height={48}
          className="h-auto w-8 sm:w-9 xl:w-[42px]"
        />
      </div>
      <div className="ag-kupu-2 absolute top-[38%] right-[3%] xl:top-[860px] xl:right-auto xl:left-[1135px]">
        <Image
          src="/presensi/kupu-biru.svg"
          alt=""
          width={38}
          height={44}
          className="h-auto w-7 sm:w-8 xl:w-[38px]"
        />
      </div>
    </div>
  );
}
