import type { Metadata } from "next";
import Image from "next/image";
import { preload } from "react-dom";
import { MOMEN_PENTING, RUNDOWN_PEKAN, TAHAP_PEKAN_ACARA } from "@/content/agenda";
import { AgendaCloudLogo } from "./_components/AgendaCloudLogo";
import { KartuMomenPenting, KartuTahapAwan } from "./_components/DekorasiAgenda";
import { SinematikAgenda } from "./_components/SinematikAgenda";
import "./animasi.css";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi, dan perayaan inovasi di NEOFEST KM ITERA 2026.",
};

const HURUF_AGENDA = [
  { huruf: "A", warna: "text-[#084973]" },
  { huruf: "G", warna: "text-[#F3620F]" },
  { huruf: "E", warna: "text-[#084973]" },
  { huruf: "N", warna: "text-[#FFC20A]" },
  { huruf: "D", warna: "text-[#F3620F]" },
  { huruf: "A", warna: "text-[#084973]" },
] as const;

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
    <div className="ag-font-averia -mt-8 -mb-2 mx-[calc(50%-50vw)] overflow-x-clip bg-[#fdf0d5] text-[#084973]">
      <AgendaCloudLogo />
      <div className="relative mx-auto overflow-hidden xl:h-[2180px] xl:w-[1280px] xl:[zoom:tan(atan2(100vw,1280px))]">
        {/* Latar ilustrasi penuh asli dari Figma (1280×2240) */}
        <Image
          src="/agenda/latar-agenda.png"
          alt=""
          width={1280}
          height={2240}
          priority
          className="pointer-events-none absolute top-[-2.941%] left-0 h-[102.941%] w-full max-w-none object-cover select-none xl:top-[-60px] xl:left-0 xl:h-[2240px] xl:w-[1280px]"
        />

        <div className="relative z-10 px-4 pt-12 pb-24 xl:absolute xl:top-[-60px] xl:left-0 xl:h-[2240px] xl:w-[1280px] xl:p-0">
          <SinematikAgenda />

          {/* =============================================================== */}
          {/* HERO AGENDA (#999:1003)                                         */}
          {/* =============================================================== */}
          <header
            id="hero-agenda"
            className="relative z-10 mx-auto max-w-3xl text-center xl:absolute xl:top-[85px] xl:left-0 xl:h-[486px] xl:w-[1280px] xl:max-w-none"
          >
            <div className="relative mx-auto flex h-[150px] w-full max-w-[600px] items-center justify-center sm:h-[185px] xl:static">
              <Image
                src="/agenda/awan-hero.svg"
                alt=""
                width={600}
                height={185}
                priority
                unoptimized
                className="ag-awan-ambang pointer-events-none absolute inset-0 h-full w-full select-none xl:top-[58px] xl:left-[340px] xl:h-[185px] xl:w-[600px]"
              />
              <h1
                aria-label="AGENDA"
                className="ag-font-pagkaki relative z-10 flex items-center justify-center text-[52px] leading-none tracking-[0.06em] uppercase sm:text-[65px] xl:absolute xl:top-[95px] xl:left-[340px] xl:h-[110px] xl:w-[600px]"
              >
                {HURUF_AGENDA.map((item, idx) => (
                  <span
                    key={idx}
                    style={{ "--i": idx } as React.CSSProperties}
                    className={`ag-huruf ${item.warna}`}
                  >
                    {item.huruf}
                  </span>
                ))}
              </h1>
            </div>

            <p className="ag-font-averia ag-hero-subjudul mx-auto mt-2 max-w-[848px] text-[18px] leading-[1.3] font-bold whitespace-pre-line text-[#084973] sm:text-[23px] xl:absolute xl:top-[228px] xl:left-[216px] xl:mt-0 xl:h-[79px] xl:w-[848px]">
              {"Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi,\ndan perayaan inovasi di NEOFEST!"}
            </p>
          </header>

          {/* =============================================================== */}
          {/* PEKAN ACARA & 7 TITIK AGENDA (#999:1008 .. #999:1075)           */}
          {/* =============================================================== */}
          <section
            id="pekan-acara"
            aria-labelledby="judul-pekan-acara"
            className="relative z-10 mt-12 xl:mt-0"
          >
            <div className="mx-auto max-w-2xl text-center xl:static">
              <div className="relative mx-auto flex h-[100px] w-full max-w-[501px] items-center justify-center sm:h-[112px] xl:static">
                <Image
                  src="/agenda/awan-pekan-acara.svg"
                  alt=""
                  width={501}
                  height={112}
                  unoptimized
                  data-gulir="skala"
                  className="ag-awan-ambang pointer-events-none absolute inset-0 h-full w-full select-none xl:top-[547px] xl:left-[389px] xl:h-[112px] xl:w-[501px]"
                />
                <h2
                  id="judul-pekan-acara"
                  data-gulir="skala"
                  style={{ "--tunda": "90ms" } as React.CSSProperties}
                  className="ag-font-pagkaki relative z-10 flex items-center justify-center gap-3 text-[40px] leading-none uppercase sm:text-[50px] xl:absolute xl:top-[547px] xl:left-[389px] xl:h-[104px] xl:w-[501px]"
                >
                  <span className="text-[#F3620F]">PEKAN</span>
                  <span className="text-[#084973]">ACARA</span>
                </h2>
              </div>

              <p
                data-gulir="naik"
                style={{ "--tunda": "180ms" } as React.CSSProperties}
                className="ag-font-averia mx-auto mt-2 max-w-[535px] text-[16px] leading-[1.28] font-bold whitespace-pre-line text-[#084973] sm:text-[20px] xl:absolute xl:top-[662px] xl:left-[373px] xl:mt-0 xl:h-[49px] xl:w-[535px]"
              >
                {"Rangkaian agenda utama NEOFEST selama dua pekan,\ndari pembukaan hingga penutupan"}
              </p>
            </div>

            <ol className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:static xl:mt-0 xl:block xl:max-w-none">
              {TAHAP_PEKAN_ACARA.map((tahap, idx) => (
                <li
                  key={tahap.nomor}
                  data-gulir={idx < 4 ? "kiri" : "kanan"}
                  style={{ "--tunda": `${(idx % 4) * 110}ms` } as React.CSSProperties}
                  className={`xl:absolute ${tahap.posisi}`}
                >
                  <KartuTahapAwan tahap={tahap} />
                </li>
              ))}
            </ol>
            {/* Titik ujung jalan untuk serah-terima logo ke tali awan */}
            <span
              id="ag-ujung-jalan"
              aria-hidden="true"
              className="pointer-events-none absolute top-[1355px] left-[604px] h-1 w-1"
            />
          </section>

          {/* =============================================================== */}
          {/* RUNDOWN PEKAN (#999:1012 .. #999:1036)                          */}
          {/* =============================================================== */}
          <section
            id="rundown-pekan"
            aria-labelledby="judul-rundown-pekan"
            className="relative z-10 mt-16 xl:mt-0"
          >
            <h2
              id="judul-rundown-pekan"
              className="ag-font-pagkaki flex flex-wrap items-center justify-center gap-4 text-center text-[44px] leading-none tracking-[0.04em] uppercase sm:gap-10 sm:text-[60px] xl:absolute xl:top-[1394px] xl:left-0 xl:w-[1280px] xl:gap-14 xl:text-[62px]"
            >
              <span data-gulir="kiri" className="inline-block text-[#084973]">
                RUNDOWN
              </span>
              <span
                data-gulir="kanan"
                style={{ "--tunda": "110ms" } as React.CSSProperties}
                className="inline-block text-[#F3620F]"
              >
                PEKAN
              </span>
            </h2>

            <div className="mx-auto mt-8 grid max-w-5xl gap-10 md:grid-cols-2 xl:static xl:mt-0 xl:block xl:max-w-none">
              {RUNDOWN_PEKAN.map((pekan, pIdx) => (
                <div
                  key={pekan.judul}
                  data-gulir={pIdx === 0 ? "kiri" : "kanan"}
                  style={{ "--tunda": `${pIdx * 140}ms` } as React.CSSProperties}
                  className={`relative mx-auto flex w-full max-w-[440px] flex-col items-center rounded-[22px] xl:absolute ${pekan.posisiFrame}`}
                >
                  {/* Header awan kuning (#FFE49B) terpusat di atas kolom */}
                  <div
                    data-logo-perch={`rundown-pekan-${pIdx + 1}`}
                    data-logo-perch-group="rundown"
                    className="ag-awan-ambang relative mx-auto flex h-[104px] w-full max-w-[416px] items-center justify-center"
                  >
                    <Image
                      src="/agenda/awan-rundown.svg"
                      alt=""
                      width={416}
                      height={97}
                      unoptimized
                      className="pointer-events-none absolute inset-0 m-auto h-[97px] w-[416px] opacity-92 select-none"
                    />
                    <h3 className="ag-font-averia relative z-10 flex flex-col items-center justify-center text-center text-[20px] leading-[1.22] font-bold whitespace-pre-line text-[#084973] sm:text-[22px]">
                      {`${pekan.judul}\n${pekan.subjudul}`}
                    </h3>
                  </div>

                  {/* Daftar butir rundown sejajar rapi di bawah awan kuning */}
                  <ul className="mt-3 w-full max-w-[380px] space-y-2 px-4 xl:px-2">
                    {pekan.agenda.map((teks, bIdx) => (
                      <li
                        key={teks}
                        data-gulir="naik"
                        style={{ "--tunda": `${180 + bIdx * 85}ms` } as React.CSSProperties}
                        className="group flex items-center gap-3.5 transition-transform duration-200 ease-out hover:translate-x-[13px] motion-reduce:transition-none"
                      >
                        <span
                          aria-hidden="true"
                          className="h-[13px] w-[13px] shrink-0 rounded-full bg-[#FFC20A]"
                        />
                        <span className="ag-font-averia text-[16px] leading-[1.35] font-bold text-[#084973] sm:text-[18px]">
                          {teks}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* =============================================================== */}
          {/* MOMEN PENTING (#999:1037 .. #999:1078)                          */}
          {/* =============================================================== */}
          <section
            id="momen-penting"
            aria-labelledby="judul-momen-penting"
            className="relative z-10 mt-16 xl:mt-0"
          >
            <div className="text-center xl:static">
              <h2
                id="judul-momen-penting"
                className="ag-font-pagkaki flex flex-wrap items-center justify-center gap-4 text-center text-[44px] leading-none tracking-[0.04em] uppercase sm:gap-7 sm:text-[62px] xl:absolute xl:top-[1772px] xl:left-0 xl:w-[1280px] xl:gap-8"
              >
                <span data-gulir="kiri" className="inline-block text-[#084973]">
                  MOMEN
                </span>
                <span
                  data-gulir="kanan"
                  style={{ "--tunda": "110ms" } as React.CSSProperties}
                  className="inline-block text-[#F3620F]"
                >
                  PENTING
                </span>
              </h2>

              <div className="relative mx-auto mt-4 flex h-[59px] w-full max-w-[595px] items-center justify-center xl:static xl:mt-0">
                <Image
                  src="/agenda/pita-momen.svg"
                  alt=""
                  width={595}
                  height={59}
                  unoptimized
                  data-gulir="pita"
                  style={{ "--tunda": "160ms" } as React.CSSProperties}
                  className="pointer-events-none absolute inset-0 h-full w-full select-none xl:top-[1846px] xl:left-[342.5px] xl:h-[59px] xl:w-[595px]"
                />
                <p
                  data-gulir="naik"
                  style={{ "--tunda": "230ms" } as React.CSSProperties}
                  className="ag-font-averia relative z-10 flex items-center justify-center text-center text-[16px] font-bold text-[#084973] sm:text-[18px] xl:absolute xl:top-[1846px] xl:left-[342.5px] xl:h-[59px] xl:w-[595px]"
                >
                  Jangan lewatkan hari-hari spesial berikut!
                </p>
              </div>
            </div>

            <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 xl:static xl:mt-0 xl:block xl:max-w-none">
              {MOMEN_PENTING.map((item, idx) => (
                <li
                  key={item.judul.join(" ")}
                  data-gulir="skala"
                  style={{ "--tunda": `${140 + idx * 150}ms` } as React.CSSProperties}
                  className={`xl:absolute ${item.posisi}`}
                >
                  <KartuMomenPenting item={item} indeks={idx} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
