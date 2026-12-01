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
      className="relative z-10 mx-auto max-w-3xl px-4 pt-6 pb-11 text-center md:px-0 md:pt-2 md:pb-4 lg:pt-0 lg:pb-0 xl:absolute xl:top-[85px] xl:left-0 xl:h-[486px] xl:w-[1280px] xl:max-w-none"
    >
      <div
        data-bird-cloud="hero"
        className="relative z-10 mx-auto flex h-[112px] w-full max-w-[330px] items-center justify-center sm:h-[145px] sm:max-w-[460px] md:h-[155px] md:max-w-[490px] lg:h-[185px] lg:max-w-[600px] xl:absolute xl:top-[58px] xl:left-[340px] xl:h-[185px] xl:w-[600px]"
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
          className="ag-font-pagkaki relative z-10 flex items-center justify-center text-[40px] leading-none tracking-[0.06em] uppercase sm:text-[52px] md:text-[56px] lg:text-[65px] xl:absolute xl:top-[37px] xl:left-0 xl:h-[110px] xl:w-[600px]"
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

      <p className="ag-font-averia ag-hero-subjudul relative z-10 mx-auto mt-1.5 max-w-[320px] text-[13px] leading-[1.35] font-bold whitespace-pre-line text-[#084973] sm:mt-2 sm:max-w-[520px] sm:text-[17px] md:max-w-[640px] md:text-[19px] md:leading-[1.3] lg:max-w-[848px] lg:text-[23px] xl:absolute xl:top-[228px] xl:left-[216px] xl:mt-0 xl:h-[79px] xl:w-[848px]">
        {"Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi,\ndan perayaan inovasi di NEOFEST!"}
      </p>
    </header>
  );
}
