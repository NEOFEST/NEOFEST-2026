import Image from "next/image";
import type { CSSProperties } from "react";
import { MOMEN_PENTING } from "@/content/agenda";
import { KartuMomenPenting } from "./DekorasiAgenda";

const POSISI_MOMEN_MD = [
  "md:left-[124px] md:top-[1916px]", // Pembukaan NEOFEST
  "md:left-[476px] md:top-[1916px]", // Puncak IIBFE & ITGT
  "md:left-[828px] md:top-[1916px]", // Penutupan & Apresiasi
] as const;

export function MomenPentingAgenda() {
  return (
    <section
      id="momen-penting"
      aria-labelledby="judul-momen-penting"
      className="relative z-10 mt-0 max-md:px-4 max-md:pt-4 max-md:pb-16 md:top-[70px] md:mt-0 md:p-0"
    >
      <div className="relative z-10 text-center md:static">
        <h2
          id="judul-momen-penting"
          className="ag-font-pagkaki flex flex-wrap items-center justify-center gap-4 text-center text-[44px] leading-none tracking-[0.04em] uppercase max-md:gap-2.5 max-md:text-[26px] max-md:leading-tight sm:gap-7 sm:text-[62px] md:absolute md:top-[1772px] md:left-0 md:w-[1280px] md:gap-8 md:text-[62px]"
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

        <div className="relative mx-auto mt-4 flex h-[59px] w-full max-w-[595px] items-center justify-center max-md:mx-auto max-md:mt-2.5 max-md:mb-5 max-md:h-[38px] max-md:max-w-[280px] md:static md:mt-0">
          <Image
            src="/agenda/pita-momen.svg"
            alt=""
            width={595}
            height={59}
            unoptimized
            data-gulir="pita"
            style={{ "--tunda": "160ms" } as CSSProperties}
            className="pointer-events-none absolute inset-0 h-full w-full select-none md:top-[1846px] md:left-[342.5px] md:h-[59px] md:w-[595px]"
          />
          <p
            data-gulir="naik"
            style={{ "--tunda": "230ms" } as CSSProperties}
            className="ag-font-averia relative z-10 flex items-center justify-center text-center text-[16px] font-bold text-[#084973] max-md:px-4 max-md:py-1.5 max-md:text-[12px] sm:text-[18px] md:absolute md:top-[1846px] md:left-[342.5px] md:h-[59px] md:w-[595px]"
          >
            Jangan lewatkan hari-hari spesial berikut!
          </p>
        </div>
      </div>

      <ul className="relative z-10 mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 max-md:mt-0 max-md:gap-4 md:static md:mt-0 md:block md:max-w-none">
        {MOMEN_PENTING.map((item, idx) => (
          <li
            key={item.judul.join(" ")}
            data-bird-cloud={`momen-${idx + 1}`}
            data-gulir="skala"
            style={{ "--tunda": `${140 + idx * 150}ms` } as CSSProperties}
            className={`md:absolute ${POSISI_MOMEN_MD[idx] ?? item.posisi}`}
          >
            <KartuMomenPenting item={item} indeks={idx} />
          </li>
        ))}
      </ul>
    </section>
  );
}
