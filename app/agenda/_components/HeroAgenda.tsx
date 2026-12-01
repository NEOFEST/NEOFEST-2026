import Image from "next/image";
import type { CSSProperties } from "react";

const HURUF_AGENDA = [
  { huruf: "A", warna: "text-[#084973]" },
  { huruf: "G", warna: "text-[#F3620F]" },
  { huruf: "E", warna: "text-[#084973]" },
  { huruf: "N", warna: "text-[#FFC20A]" },
  { huruf: "D", warna: "text-[#F3620F]" },
  { huruf: "A", warna: "text-[#084973]" },
] as const;

export function HeroAgenda() {
  return (
    <header
      id="hero-agenda"
      className="relative z-10 mx-auto max-w-3xl px-4 pt-6 pb-11 text-center md:absolute md:top-[85px] md:left-0 md:h-[486px] md:w-[1280px] md:max-w-none md:p-0"
    >
      <div
        data-bird-cloud="hero"
        className="relative z-10 mx-auto flex h-[112px] w-full max-w-[330px] items-center justify-center sm:h-[145px] sm:max-w-[460px] md:absolute md:top-[58px] md:left-[340px] md:h-[185px] md:w-[600px] md:max-w-none"
      >
        <Image
          src="/agenda/awan-hero.svg"
          alt=""
          width={600}
          height={185}
          priority
          unoptimized
          className="ag-awan-ambang pointer-events-none absolute inset-0 h-full w-full select-none"
        />
        <h1
          aria-label="AGENDA"
          className="ag-font-pagkaki relative z-10 flex items-center justify-center text-[40px] leading-none tracking-[0.06em] uppercase sm:text-[52px] md:absolute md:top-[37px] md:left-0 md:h-[110px] md:w-[600px] md:text-[65px]"
        >
          {HURUF_AGENDA.map((item, idx) => (
            <span
              key={idx}
              style={{ "--i": idx } as CSSProperties}
              className={`ag-huruf ${item.warna}`}
            >
              {item.huruf}
            </span>
          ))}
        </h1>
      </div>

      <p className="ag-font-averia ag-hero-subjudul relative z-10 mx-auto mt-1.5 max-w-[320px] text-[13px] leading-[1.35] font-bold whitespace-pre-line text-[#084973] sm:mt-2 sm:max-w-[520px] sm:text-[17px] md:absolute md:top-[228px] md:left-[216px] md:mt-0 md:h-[79px] md:w-[848px] md:max-w-none md:text-[23px] md:leading-[1.3]">
        {"Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi,\ndan perayaan inovasi di NEOFEST!"}
      </p>
    </header>
  );
}
