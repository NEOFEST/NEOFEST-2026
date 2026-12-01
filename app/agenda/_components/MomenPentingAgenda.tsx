import Image from "next/image";
import type { CSSProperties } from "react";
import { MOMEN_PENTING } from "@/content/agenda";
import { KartuMomenPenting } from "./DekorasiAgenda";

export function MomenPentingAgenda() {
  return (
    <section
      id="momen-penting"
      aria-labelledby="judul-momen-penting"
      className="relative z-10 mt-0 max-md:px-4 max-md:pt-4 max-md:pb-16 md:mt-10 md:px-2 md:pt-0 md:pb-8 lg:mt-16 lg:px-0 lg:pb-0 xl:top-[70px] xl:mt-0"
    >
      <div className="relative z-10 text-center xl:static">
        <h2
          id="judul-momen-penting"
          className="ag-font-pagkaki flex flex-wrap items-center justify-center gap-4 text-center text-[44px] leading-none tracking-[0.04em] uppercase max-md:gap-2.5 max-md:text-[26px] max-md:leading-tight sm:gap-7 sm:text-[62px] md:text-[50px] lg:text-[62px] xl:absolute xl:top-[1772px] xl:left-0 xl:w-[1280px] xl:gap-8"
        >
          <span data-gulir="kiri" className="inline-block text-[#084973]">
            MOMEN
          </span>
          <span
            data-gulir="kanan"
            style={{ "--tunda": "110ms" } as CSSProperties}
            className="inline-block text-[#F3620F]"
          >
            PENTING
          </span>
        </h2>

        <div className="relative mx-auto mt-4 flex h-[59px] w-full max-w-[595px] items-center justify-center max-md:mx-auto max-md:mt-2.5 max-md:mb-5 max-md:h-[38px] max-md:max-w-[280px] xl:static xl:mt-0">
          <Image
            src="/agenda/pita-momen.svg"
            alt=""
            width={595}
            height={59}
            unoptimized
            data-gulir="pita"
            style={{ "--tunda": "160ms" } as CSSProperties}
            className="pointer-events-none absolute inset-0 h-full w-full select-none xl:top-[1846px] xl:left-[342.5px] xl:h-[59px] xl:w-[595px]"
          />
          <p
            data-gulir="naik"
            style={{ "--tunda": "230ms" } as CSSProperties}
            className="ag-font-averia relative z-10 flex items-center justify-center text-center text-[16px] font-bold text-[#084973] max-md:px-4 max-md:py-1.5 max-md:text-[12px] sm:text-[18px] xl:absolute xl:top-[1846px] xl:left-[342.5px] xl:h-[59px] xl:w-[595px]"
          >
            Jangan lewatkan hari-hari spesial berikut!
          </p>
        </div>
      </div>

      <ul className="relative z-10 mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 max-md:mt-0 max-md:gap-4 md:mt-6 md:grid-cols-3 md:gap-4 lg:mt-10 lg:gap-6 xl:static xl:mt-0 xl:block xl:max-w-none">
        {MOMEN_PENTING.map((item, idx) => (
          <li
            key={item.judul.join(" ")}
            data-bird-cloud={`momen-${idx + 1}`}
            data-gulir="skala"
            style={{ "--tunda": `${140 + idx * 150}ms` } as CSSProperties}
            className={`xl:absolute ${item.posisi}`}
          >
            <KartuMomenPenting item={item} indeks={idx} />
          </li>
        ))}
      </ul>
    </section>
  );
}
