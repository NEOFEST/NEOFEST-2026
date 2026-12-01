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
      <div className="relative z-0 mx-auto overflow-hidden md:h-[2204px] md:w-[1280px] md:[zoom:tan(atan2(100vw,1280px))]">
        {/* Latar ilustrasi tunggal untuk seluruh tablet, laptop kecil, & desktop (>= 768px) */}
        <Image
          src="/agenda/latar-agenda.webp"
          alt=""
          width={948}
          height={1659}
          priority
          unoptimized
          className="pointer-events-none absolute top-[-115px] left-0 hidden h-[2320px] w-[1280px] max-w-none object-cover object-top select-none md:block"
        />

        <div className="relative z-10 md:absolute md:top-[-60px] md:left-0 md:h-[2240px] md:w-[1280px] md:p-0">
          <AmbientAgenda />
          <SinematikAgenda />

          {/* Zona Atas: Mobile (< 768px) pakai bg-mobile-atas-utuh; >= 768px pakai kanvas proporsional 1280×2240 */}
          <div className="relative overflow-hidden bg-[#fee7c0] md:contents">
            {/* Mobile (< 768px): 1 ilustrasi utuh dari Bg-AgendaMobile */}
            <Image
              src="/agenda/bg-mobile-atas-utuh.webp"
              alt=""
              width={780}
              height={1219}
              unoptimized
              className="pointer-events-none absolute inset-0 z-0 h-full w-full max-w-none object-cover object-top [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)] select-none md:hidden"
            />
            <HeroAgenda />
            <PekanAcaraAgenda />
          </div>

          {/* Zona Tengah & Bawah: Mobile (< 768px) pakai bg-mobile-bawah-utuh; >= 768px pakai kanvas proporsional 1280×2240 */}
          <div className="relative overflow-hidden bg-[#fee7c0] md:contents">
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
            <RundownAgenda />
            <MomenPentingAgenda />
          </div>
        </div>
      </div>
    </div>
  );
}
