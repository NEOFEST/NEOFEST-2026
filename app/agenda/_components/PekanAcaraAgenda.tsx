import Image from "next/image";
import type { CSSProperties } from "react";
import { TAHAP_PEKAN_ACARA } from "@/content/agenda";
import { KartuTahapAwan } from "./DekorasiAgenda";

const POSISI_MOBILE_POS = [
  "max-md:mt-5 max-md:-mb-5", // 1: PRA EVENT
  "max-md:mt-12 max-md:-mb-9", // 2: PEMBUKAAN
  "max-md:mt-5 max-md:-mb-5", // 3: IIBFE
  "max-md:mt-8 max-md:-mb-5", // 4: ITGT
  "max-md:col-start-2 max-md:row-start-3 max-md:mt-2 max-md:mb-1", // 5: WORKSHOP (tukar ke kanan)
  "max-md:col-start-1 max-md:row-start-3 max-md:mt-11 max-md:-mb-11", // 6: BOOTH INTERAKTIF (tukar ke kiri)
  "max-md:col-span-2 max-md:mx-auto max-md:w-[54%]", // 7: PENUTUPAN
] as const;

export function PekanAcaraAgenda() {
  return (
    <section
      id="pekan-acara"
      aria-labelledby="judul-pekan-acara"
      className="relative z-10 pt-2 pb-3 md:mt-5 md:pt-0 md:pb-0 lg:mt-12 xl:mt-0"
    >
      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center md:px-0 xl:static">
        <div
          data-bird-cloud="pekan-acara"
          className="relative mx-auto flex h-[74px] w-full max-w-[290px] items-center justify-center sm:h-[96px] sm:max-w-[400px] md:h-[94px] md:max-w-[420px] lg:h-[112px] lg:max-w-[501px] xl:absolute xl:top-[547px] xl:left-[389px] xl:h-[112px] xl:w-[501px]"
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
            className="ag-font-pagkaki relative z-10 flex items-center justify-center gap-2 text-[28px] leading-none uppercase sm:gap-3 sm:text-[40px] md:text-[42px] lg:text-[50px] xl:absolute xl:top-0 xl:left-0 xl:h-[104px] xl:w-[501px]"
          >
            <span className="text-[#F3620F]">PEKAN</span>
            <span className="text-[#084973]">ACARA</span>
          </h2>
        </div>

        <p
          data-gulir="naik"
          style={{ "--tunda": "180ms" } as CSSProperties}
          className="ag-font-averia mx-auto mt-1.5 max-w-[535px] text-[13px] leading-[1.26] font-bold whitespace-pre-line text-[#084973] sm:mt-2 sm:text-[16px] md:text-[17px] lg:text-[20px] xl:absolute xl:top-[662px] xl:left-[373px] xl:mt-0 xl:h-[49px] xl:w-[535px]"
        >
          {"Rangkaian agenda utama NEOFEST selama dua pekan,\ndari pembukaan hingga penutupan"}
        </p>
      </div>

      <div className="relative mx-auto mt-4 max-w-4xl md:mt-6 lg:mt-10 xl:static xl:mt-0 xl:max-w-none">
        <ol className="relative z-10 max-md:grid max-md:grid-cols-2 max-md:items-start max-md:gap-x-2.5 max-md:gap-y-3 max-md:px-3 max-md:pb-16 md:grid md:grid-cols-3 md:gap-x-3 md:gap-y-5 md:px-2 md:pb-8 lg:gap-7 lg:px-0 lg:pb-0 xl:static xl:block">
          {TAHAP_PEKAN_ACARA.map((tahap, idx) => (
            <li
              key={tahap.nomor}
              data-bird-cloud={String(tahap.nomor)}
              data-gulir={idx < 4 ? "kiri" : "kanan"}
              style={{ "--tunda": `${(idx % 4) * 110}ms` } as CSSProperties}
              className={`${POSISI_MOBILE_POS[idx] ?? ""} ${
                idx === 6
                  ? "md:col-start-2 lg:col-start-auto"
                  : idx === 1 || idx === 4
                    ? "md:mt-4 lg:mt-0"
                    : ""
              } xl:absolute ${tahap.posisi}`}
            >
              <KartuTahapAwan tahap={tahap} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
