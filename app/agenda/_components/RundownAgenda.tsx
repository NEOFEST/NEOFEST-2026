import Image from "next/image";
import type { CSSProperties } from "react";
import { RUNDOWN_PEKAN } from "@/content/agenda";

export function RundownAgenda() {
  return (
    <section
      id="rundown-pekan"
      aria-labelledby="judul-rundown-pekan"
      className="relative z-10 mt-0 max-md:px-4 max-md:pt-5 max-md:pb-6 md:mt-12 md:px-4 md:py-2 lg:mt-16 lg:px-0 lg:py-0 xl:top-[70px] xl:mt-0"
    >
      <h2
        id="judul-rundown-pekan"
        className="ag-font-pagkaki flex flex-wrap items-center justify-center gap-4 text-center text-[44px] leading-none tracking-[0.04em] uppercase max-md:mb-4 max-md:gap-2.5 max-md:text-[26px] max-md:leading-tight sm:gap-10 sm:text-[60px] md:text-[50px] lg:text-[60px] xl:absolute xl:top-[1394px] xl:left-0 xl:w-[1280px] xl:gap-14 xl:text-[62px]"
      >
        <span data-gulir="kiri" className="inline-block text-[#084973]">
          RUNDOWN
        </span>
        <span
          data-gulir="kanan"
          style={{ "--tunda": "110ms" } as CSSProperties}
          className="inline-block text-[#F3620F]"
        >
          PEKAN
        </span>
      </h2>

      <div className="mx-auto mt-8 grid max-w-5xl gap-10 max-md:mt-0 max-md:gap-5 md:mt-6 md:grid-cols-2 md:gap-6 lg:mt-8 lg:gap-10 xl:static xl:mt-0 xl:block xl:max-w-none">
        {RUNDOWN_PEKAN.map((pekan, pIdx) => (
          <div
            key={pekan.judul}
            data-gulir={pIdx === 0 ? "kiri" : "kanan"}
            style={{ "--tunda": `${pIdx * 140}ms` } as CSSProperties}
            className={`relative mx-auto flex w-full max-w-[440px] flex-col items-center rounded-[22px] xl:absolute ${pekan.posisiFrame}`}
          >
            {/* Header awan kuning (#FFE49B) terpusat di atas kolom */}
            <div
              data-bird-cloud={`rundown-${pIdx + 1}`}
              className="ag-awan-ambang relative mx-auto flex h-[104px] w-full max-w-[416px] items-center justify-center max-md:h-[68px] max-md:max-w-[265px] max-md:px-5 max-md:py-2.5"
            >
              <Image
                src="/agenda/awan-rundown.svg"
                alt=""
                width={416}
                height={97}
                unoptimized
                className="pointer-events-none absolute inset-0 m-auto h-auto w-full max-w-[416px] opacity-92 select-none max-md:h-full max-md:object-fill xl:h-[97px] xl:w-[416px]"
              />
              <h3 className="ag-font-averia relative z-10 flex flex-col items-center justify-center text-center text-[20px] leading-[1.22] font-bold whitespace-pre-line text-[#084973] max-md:text-[14.5px] max-md:leading-snug sm:text-[22px]">
                {`${pekan.judul}\n${pekan.subjudul}`}
              </h3>
            </div>

            {/* Daftar butir rundown sejajar rapi di bawah awan kuning */}
            <ul className="mt-3 w-full max-w-[380px] space-y-2 px-4 max-md:mx-auto max-md:mt-3 max-md:max-w-[290px] max-md:space-y-2 max-md:px-1 xl:px-2">
              {pekan.agenda.map((teks, bIdx) => (
                <li
                  key={teks}
                  data-gulir="naik"
                  style={{ "--tunda": `${180 + bIdx * 85}ms` } as CSSProperties}
                  className="group flex items-start gap-3 text-left transition-transform duration-200 ease-out hover:translate-x-[13px] motion-reduce:transition-none max-md:gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-[13px] w-[13px] shrink-0 rounded-full bg-[#FFC20A] max-md:mt-1.5 max-md:h-2.5 max-md:w-2.5"
                  />
                  <span className="ag-font-averia text-[16px] leading-[1.35] font-bold text-[#084973] max-md:text-[13px] max-md:leading-[1.38] sm:text-[18px]">
                    {teks}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
