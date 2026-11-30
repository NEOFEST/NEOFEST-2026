import type { Metadata } from "next";
import Image from "next/image";
import { preload } from "react-dom";
import { AgendaScrollBird } from "./_components/AgendaScrollBird";
import { AmbientAgenda } from "./_components/AmbientAgenda";
import { HeroAgenda } from "./_components/HeroAgenda";
import { MomenPentingAgenda } from "./_components/MomenPentingAgenda";
import { PekanAcaraAgenda } from "./_components/PekanAcaraAgenda";
import { RundownAgenda } from "./_components/RundownAgenda";
import { SinematikAgenda } from "./_components/SinematikAgenda";
import "./animasi.css";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi, dan perayaan inovasi di NEOFEST KM ITERA 2026.",
};

/*
 * Desain Figma "Desktop - Halaman Agenda" (#999:1000 / #999:1001, ukuran 1280×2240).
 * Menggunakan font self-hosted Pagkaki (/fonts/pagkaki.woff2) dan Averia Libre
 * (/fonts/averia-libre-700.woff2) yang sudah dideklarasikan di app/globals.css.
 */
export default function Halaman() {
  preload("/fonts/pagkaki.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  preload("/fonts/averia-libre-700.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <div className="ag-font-averia -mt-8 -mb-14 mx-[calc(50%-50vw)] overflow-x-clip bg-[#fee7c0] text-[#084973] md:bg-[#fdf0d5]">
      <AgendaScrollBird />
      <div className="relative z-0 mx-auto overflow-hidden xl:h-[2204px] xl:w-[1280px] xl:[zoom:tan(atan2(100vw,1280px))]">
        {/* Latar ilustrasi penuh khusus desktop (>= 1280px) */}
        <Image
          src="/images/Bg-AgendaDekstop.webp"
          alt=""
          width={1536}
          height={2752}
          unoptimized
          className="pointer-events-none absolute top-[-115px] left-0 hidden h-[2320px] w-[1280px] max-w-none object-cover object-top select-none xl:block"
        />

        <div className="relative z-10 xl:absolute xl:top-[-60px] xl:left-0 xl:h-[2240px] xl:w-[1280px] xl:p-0">
          <AmbientAgenda />
          <SinematikAgenda />

          {/* Zona Atas: Mobile (< 768px) pakai bg-mobile-atas-utuh; Tablet & Small-Desktop (768–1279px) pakai bg-tablet-atas */}
          <div className="relative overflow-hidden bg-[#fee7c0] md:px-4 md:pt-8 md:pb-14 lg:pt-12 lg:pb-16 xl:contents">
            {/* Mobile (< 768px): 1 ilustrasi utuh dari Bg-AgendaMobile */}
            <Image
              src="/agenda/bg-mobile-atas-utuh.webp"
              alt=""
              width={780}
              height={1219}
              unoptimized
              className="pointer-events-none absolute inset-0 z-0 h-full w-full max-w-none object-cover object-top [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)] select-none md:hidden"
            />

            {/* Tablet & Small-Desktop (768–1279px): potongan atas utuh Bg-AgendaTablet */}
            <Image
              src="/agenda/bg-tablet-atas.webp"
              alt=""
              width={1120}
              height={1327}
              unoptimized
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full max-w-none object-cover object-top [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)] select-none md:block xl:hidden"
            />
            <HeroAgenda />
            <PekanAcaraAgenda />
          </div>

          {/* Zona Tengah & Bawah: Mobile (< 768px) pakai bg-mobile-bawah-utuh; Tablet & Small-Desktop (768–1279px) pakai bg-tablet-bawah */}
          <div className="relative overflow-hidden bg-[#fee7c0] md:px-4 md:pt-2 md:pb-16 lg:pb-28 xl:contents">
            {/* Mobile (< 768px): 1 ilustrasi utuh zona bawah dari Bg-AgendaMobile */}
            <Image
              src="/agenda/bg-mobile-bawah-utuh.webp"
              alt=""
              width={780}
              height={655}
              loading="lazy"
              unoptimized
              className="pointer-events-none absolute inset-0 z-0 h-full w-full max-w-none object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_100%)] select-none md:hidden"
            />
            {/* Tablet & Small-Desktop (768–1279px): potongan bawah utuh Bg-AgendaTablet */}
            <Image
              src="/agenda/bg-tablet-bawah.webp"
              alt=""
              width={1120}
              height={716}
              loading="lazy"
              unoptimized
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full max-w-none object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_100%)] select-none md:block xl:hidden"
            />
            <RundownAgenda />
            <MomenPentingAgenda />
          </div>
        </div>
      </div>
    </div>
  );
}
