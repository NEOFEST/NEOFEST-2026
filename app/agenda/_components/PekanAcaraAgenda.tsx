import Image from "next/image";
import type { CSSProperties } from "react";
import { TAHAP_PEKAN_ACARA } from "@/content/agenda";
import { KartuTahapAwan } from "./DekorasiAgenda";

const POSISI_MOBILE_POS = [
  "max-md:mt-5 max-md:-mb-5", // 1: PRA EVENT
  "max-md:mt-12 max-md:-mb-9", // 2: PEMBUKAAN
  "max-md:mt-5 max-md:-mb-5", // 3: IIBFE
  "max-md:mt-11 max-md:-mb-8 max-md:translate-x-1.5", // 4: ITGT
  "max-md:col-start-2 max-md:row-start-3 max-md:mt-3 max-md:mb-0 max-md:-translate-x-7", // 5: WORKSHOP 
  "max-md:col-start-1 max-md:row-start-3 max-md:mt-13 max-md:-mb-13 max-md:-translate-x-1.5", // 6: BOOTH INTERAKTIF
  "max-md:col-span-2 max-md:mx-auto max-md:w-[54%]", // 7: PENUTUPAN
] as const;

const POSISI_KANVAS_MD = [
  "md:left-[182px] md:top-[724px]", // 1: PRA EVENT
  "md:left-[441px] md:top-[764px]", // 2: PEMBUKAAN
  "md:left-[696px] md:top-[796px]", // 3: IIBFE
  "md:left-[912px] md:top-[907px]", // 4: ITGT
  "md:left-[641px] md:top-[977px]", // 5: WORKSHOP
  "md:left-[394px] md:top-[1013px]", // 6: BOOTH INTERAKTIF
  "md:left-[195px] md:top-[1131px]", // 7: PENUTUPAN
] as const;

export function PekanAcaraAgenda() {
  return (
    <section
      id="pekan-acara"
      aria-labelledby="judul-pekan-acara"
      className="relative z-10 pt-2 pb-3 md:mt-0 md:p-0"
    >
      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center md:static md:px-0">
        <div
          data-bird-cloud="pekan-acara"
          className="relative mx-auto flex h-[74px] w-full max-w-[290px] items-center justify-center sm:h-[96px] sm:max-w-[400px] md:absolute md:top-[547px] md:left-[389px] md:h-[112px] md:w-[501px] md:max-w-none"
        >
          <Image
            src="/agenda/awan-pekan-acara.svg"
            alt=""
            width={501}
            height={112}
            unoptimized
            data-gulir="skala"
            className="ag-awan-ambang pointer-events-none absolute inset-0 h-full w-full select-none"
          />
          <h2
            id="judul-pekan-acara"
            data-gulir="skala"
            style={{ "--tunda": "90ms" } as CSSProperties}
            className="ag-font-pagkaki relative z-10 flex items-center justify-center gap-2 text-[28px] leading-none uppercase sm:gap-3 sm:text-[40px] md:absolute md:top-0 md:left-0 md:h-[104px] md:w-[501px] md:text-[50px]"
          >
            <span className="text-[#F3620F]">PEKAN</span>
            <span className="text-[#084973]">ACARA</span>
          </h2>
        </div>

        <p
          data-gulir="naik"
          style={{ "--tunda": "180ms" } as CSSProperties}
          className="ag-font-averia mx-auto mt-1.5 max-w-[535px] text-[13px] leading-[1.26] font-bold whitespace-pre-line text-[#084973] sm:mt-2 sm:text-[16px] md:absolute md:top-[662px] md:left-[373px] md:mt-0 md:h-[49px] md:w-[535px] md:text-[20px]"
        >
          {"Rangkaian agenda utama NEOFEST selama dua pekan,\ndari pembukaan hingga penutupan"}
        </p>
      </div>

      <div className="relative mx-auto mt-4 max-w-4xl md:static md:mt-0 md:max-w-none">
        <ol className="relative z-10 max-md:grid max-md:grid-cols-2 max-md:items-start max-md:gap-x-2.5 max-md:gap-y-3 max-md:px-3 max-md:pb-16 md:static md:block">
          {TAHAP_PEKAN_ACARA.map((tahap, idx) => (
            <li
              key={tahap.nomor}
              data-bird-cloud={String(tahap.nomor)}
              data-gulir={idx < 4 ? "kiri" : "kanan"}
              style={{ "--tunda": `${(idx % 4) * 110}ms` } as CSSProperties}
              className={`${POSISI_MOBILE_POS[idx] ?? ""} md:absolute ${POSISI_KANVAS_MD[idx] ?? tahap.posisi}`}
            >
              <KartuTahapAwan tahap={tahap} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
