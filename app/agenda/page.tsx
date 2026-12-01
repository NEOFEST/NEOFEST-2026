import type { Metadata } from "next";
import Image from "next/image";
import { preload } from "react-dom";
import { MOMEN_PENTING, RUNDOWN_PEKAN, TAHAP_PEKAN_ACARA } from "@/content/agenda";
import { SkyFloatCopy, SkyFloatTitle } from "@/components/SkyFloatText";
import { AgendaCloudLogo } from "./_components/AgendaCloudLogo";
import { KartuMomenPenting, KartuTahapAwan } from "./_components/DekorasiAgenda";
import { SinematikAgenda } from "./_components/SinematikAgenda";
import "./agenda.css";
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
 * Menggunakan proporsi kanvas 1280x2180 (top -60px offset navbar) di >= 1024px dan pita vertikal di < 1024px.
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
    <div className="agenda-canvas ag-font-averia relative z-0 isolate mb-[-18px] text-[#084973] lg:mb-0">
      <AgendaCloudLogo />
      <div className="agenda-inner">
        {/* Latar ilustrasi penuh asli dari Figma (1280×2240) hanya untuk kanvas proporsional desktop */}
        <Image
          unoptimized
          src="/agenda/latar-agenda.png"
          alt=""
          width={948}
          height={1659}
          preload
          aria-hidden="true"
          className="agenda-desktop-only agenda-desktop-bg pointer-events-none select-none"
        />

        <div className="agenda-layer-2240">
          <SinematikAgenda />

          {/* =============================================================== */}
          {/* HERO AGENDA (#999:1003)                                         */}
          {/* =============================================================== */}
          <section
            id="hero-agenda"
            aria-labelledby="judul-halaman-agenda"
            className="agenda-band agenda-band-hero agenda-band-hero-pos"
          >
            <div className="agenda-awan-hero-wrap">
              <Image
                src="/agenda/awan-hero.svg"
                alt=""
                width={600}
                height={185}
                preload
                unoptimized
                aria-hidden="true"
                className="agenda-awan-hero-img ag-awan-ambang pointer-events-none select-none"
              />
              <h1
                id="judul-halaman-agenda"
                aria-label="AGENDA"
                className="agenda-h1 ag-font-pagkaki"
              >
                <span className="sr-only">AGENDA</span>
                {HURUF_AGENDA.map((item, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    style={{ "--i": idx } as React.CSSProperties}
                    className={`ag-huruf ${item.warna}`}
                  >
                    {item.huruf}
                  </span>
                ))}
              </h1>
            </div>

            <p className="agenda-hero-sub ag-font-averia ag-hero-subjudul">
              <span className="sky-dew-surface sky-dew-surface--card inline-block px-5 py-2 md:px-6 md:py-2.5">
                <SkyFloatCopy
                  text={
                    "Ikuti perjalanan dua pekan penuh kreativitas, kolaborasi,\ndan perayaan inovasi di NEOFEST!"
                  }
                  dewAccents
                />
              </span>
            </p>
          </section>

          {/* =============================================================== */}
          {/* PEKAN ACARA & 7 TITIK AGENDA (#999:1008 .. #999:1075)           */}
          {/* =============================================================== */}
          <section
            id="pekan-acara"
            aria-labelledby="judul-pekan-acara"
            className="agenda-band agenda-band-pekan"
          >
            <div className="agenda-pekan-header">
              <Image
                src="/agenda/awan-pekan-acara.svg"
                alt=""
                width={501}
                height={112}
                unoptimized
                aria-hidden="true"
                data-gulir="skala"
                className="agenda-pekan-cloud-img ag-awan-ambang pointer-events-none select-none"
              />
              <h2
                id="judul-pekan-acara"
                data-gulir="skala"
                style={{ "--tunda": "90ms" } as React.CSSProperties}
                className="agenda-pekan-h2 ag-font-pagkaki"
              >
                <span className="text-[#B83B05]">
                  <SkyFloatTitle text="PEKAN" />
                </span>
                <span className="text-[#084973]">
                  <SkyFloatTitle text="ACARA" startIndex={5} />
                </span>
              </h2>
            </div>

            <p
              data-gulir="naik"
              style={{ "--tunda": "180ms" } as React.CSSProperties}
              className="agenda-pekan-sub ag-font-averia"
            >
              <span className="sky-dew-surface sky-dew-surface--card inline-block px-5 py-1.5 md:px-6 md:py-2">
                <SkyFloatCopy
                  text={
                    "Rangkaian agenda utama NEOFEST selama dua pekan,\ndari pembukaan hingga penutupan"
                  }
                  dewAccents
                />
              </span>
            </p>

            <ol className="agenda-milestones-list">
              {TAHAP_PEKAN_ACARA.map((tahap, idx) => (
                <li
                  key={tahap.nomor}
                  data-gulir={idx < 4 ? "kiri" : "kanan"}
                  style={
                    {
                      "--tunda": `${(idx % 4) * 110}ms`,
                      "--ax": `${(tahap.x / 1280) * 100}%`,
                      "--ay": `${(tahap.y / 2240) * 100}%`,
                    } as React.CSSProperties
                  }
                  className="agenda-milestone-item"
                >
                  <KartuTahapAwan tahap={tahap} />
                </li>
              ))}
            </ol>

            {/* Titik ujung jalan untuk serah-terima logo ke tali awan */}
            <span
              id="ag-ujung-jalan"
              aria-hidden="true"
              className="agenda-road-end pointer-events-none h-1 w-1"
            />
          </section>

          {/* =============================================================== */}
          {/* RUNDOWN PEKAN (#999:1012 .. #999:1036)                          */}
          {/* =============================================================== */}
          <section
            id="rundown-pekan"
            aria-labelledby="judul-rundown-pekan"
            className="agenda-band agenda-band-rundown"
          >
            <h2
              id="judul-rundown-pekan"
              className="agenda-rundown-h2 ag-font-pagkaki"
            >
              <span data-gulir="kiri" className="inline-block text-[#084973]">
                <SkyFloatTitle text="RUNDOWN" />
              </span>
              <span
                data-gulir="kanan"
                style={{ "--tunda": "110ms" } as React.CSSProperties}
                className="inline-block text-[#B83B05]"
              >
                <SkyFloatTitle text="PEKAN" startIndex={7} />
              </span>
            </h2>

            <div className="agenda-rundown-grid">
              {RUNDOWN_PEKAN.map((pekan, pIdx) => (
                <div
                  key={pekan.judul}
                  data-gulir={pIdx === 0 ? "kiri" : "kanan"}
                  style={
                    {
                      "--tunda": `${pIdx * 140}ms`,
                      "--rx": `${(pekan.x / 1280) * 100}%`,
                      "--ry": `${(pekan.y / 2240) * 100}%`,
                      "--rw": `${(pekan.w / 1280) * 100}%`,
                    } as React.CSSProperties
                  }
                  className="agenda-rundown-col"
                >
                  {/* Header awan kuning (#FFE49B) terpusat di atas kolom */}
                  <div
                    data-logo-perch={`rundown-pekan-${pIdx + 1}`}
                    data-logo-perch-group="rundown"
                    className="agenda-rundown-cloud-wrap ag-awan-ambang"
                  >
                    <Image
                      src="/agenda/awan-rundown.svg"
                      alt=""
                      width={416}
                      height={97}
                      unoptimized
                      aria-hidden="true"
                      className="agenda-rundown-cloud-img pointer-events-none select-none"
                    />
                    <h3 className="agenda-rundown-col-title ag-font-averia">
                      <SkyFloatCopy
                        text={`${pekan.judul}\n${pekan.subjudul}`}
                        startIndex={pIdx * 3}
                      />
                    </h3>
                  </div>

                  {/* Daftar butir rundown sejajar rapi di bawah awan kuning */}
                  <ul className="agenda-rundown-list">
                    {pekan.agenda.map((teks, bIdx) => (
                      <li
                        key={teks}
                        data-gulir="naik"
                        style={{ "--tunda": `${180 + bIdx * 85}ms` } as React.CSSProperties}
                        className="group flex items-center gap-3.5 transition-transform duration-200 ease-out hover:translate-x-[13px] motion-reduce:transition-none"
                      >
                        <span aria-hidden="true" className="agenda-rundown-dot" />
                        <span
                          className="agenda-rundown-item-text ag-font-averia sky-dew-surface inline-block"
                          style={
                            {
                              "--sd-dur": `${5.4 + (bIdx % 3) * 0.6}s`,
                              "--sd-delay": `${-(bIdx * 1.1)}s`,
                            } as React.CSSProperties
                          }
                        >
                          <SkyFloatCopy text={teks} startIndex={bIdx} />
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
            className="agenda-band agenda-band-momen"
          >
            <h2
              id="judul-momen-penting"
              className="agenda-momen-h2 ag-font-pagkaki"
            >
              <span data-gulir="kiri" className="inline-block text-[#084973]">
                <SkyFloatTitle text="MOMEN" />
              </span>
              <span
                data-gulir="kanan"
                style={{ "--tunda": "110ms" } as React.CSSProperties}
                className="inline-block text-[#B83B05]"
              >
                <SkyFloatTitle text="PENTING" startIndex={5} />
              </span>
            </h2>

            <div className="agenda-pita-wrap">
              <Image
                src="/agenda/pita-momen.svg"
                alt=""
                width={595}
                height={59}
                unoptimized
                aria-hidden="true"
                data-gulir="pita"
                style={{ "--tunda": "160ms" } as React.CSSProperties}
                className="agenda-pita-img pointer-events-none select-none"
              />
              <p
                data-gulir="naik"
                style={{ "--tunda": "230ms" } as React.CSSProperties}
                className="agenda-pita-text ag-font-averia"
              >
                <SkyFloatCopy text="Jangan lewatkan hari-hari spesial berikut!" />
              </p>
            </div>

            <ul className="agenda-momen-grid">
              {MOMEN_PENTING.map((item, idx) => (
                <li
                  key={item.judul.join(" ")}
                  data-gulir="skala"
                  style={
                    {
                      "--tunda": `${140 + idx * 150}ms`,
                      "--mx": `${(item.x / 1280) * 100}%`,
                      "--my": `${(item.y / 2240) * 100}%`,
                    } as React.CSSProperties
                  }
                  className="agenda-momen-item"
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
