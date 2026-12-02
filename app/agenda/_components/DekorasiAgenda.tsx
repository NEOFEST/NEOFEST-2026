"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import type { MomenPenting, TahapPekanAcara } from "@/content/agenda";

function aturTiltKursor(
  e: MouseEvent<HTMLDivElement>,
  angkatPx: number,
  maksDerajat = 8,
) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const persenX = (x / Math.max(rect.width, 1) - 0.5) * 2;
  const persenY = (y / Math.max(rect.height, 1) - 0.5) * 2;

  el.style.setProperty("--angkat-y", `${-angkatPx}px`);
  el.style.setProperty("--putar-x", `${(-persenY * maksDerajat).toFixed(2)}deg`);
  el.style.setProperty("--putar-y", `${(persenX * maksDerajat).toFixed(2)}deg`);
  el.style.setProperty("--skala-kartu", "1.03");
  el.style.setProperty("--kursor-x", `${x.toFixed(0)}px`);
  el.style.setProperty("--kursor-y", `${y.toFixed(0)}px`);
}

function resetTiltKursor(e: MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--angkat-y", "0px");
  el.style.setProperty("--putar-x", "0deg");
  el.style.setProperty("--putar-y", "0deg");
  el.style.setProperty("--skala-kartu", "1");
}

/**
 * Kartu titik Pekan Acara (1–7) dengan aset SVG asli Figma (`/agenda/awan-tahap.svg`),
 * efek mengambang lembut (`ag-melayang`), sorot aktif + cincin radar saat jejak scroll
 * lewat (`data-tahap`), serta efek 3D tilt + "Hover angkat 9px".
 */
export function KartuTahapAwan({ tahap }: { tahap: TahapPekanAcara }) {
  return (
    <div
      data-tahap={tahap.nomor}
      data-aktif="false"
      data-sorot="false"
      style={{ "--i": tahap.nomor } as React.CSSProperties}
      className="ag-tahap-kartu ag-melayang ag-tilt-wadah group relative mx-auto h-[175px] w-[260px] select-none"
    >
      <div
        onMouseMove={(e) => aturTiltKursor(e, 9, 7)}
        onMouseLeave={resetTiltKursor}
        className="ag-tilt-isi relative h-full w-full"
      >
        <Image
          src="/agenda/awan-tahap.svg"
          alt=""
          width={255}
          height={125}
          unoptimized
          className="pointer-events-none absolute top-0 left-0 h-[125px] w-[255px]"
        />

        {/* Pantulan kilau kursor di atas awan */}
        <div aria-hidden="true" className="ag-kilau-kursor rounded-[40px]" />

        {/* Teks judul & deskripsi terpusat rapi di dalam awan (255×125) */}
        <div className="absolute top-[16px] left-[35px] flex h-[96px] w-[190px] flex-col items-center justify-center text-center">
          <h3
            className={`ag-font-pagkaki ${tahap.ukuranJudul ?? "text-[22px]"} leading-[1.05] tracking-[0.02em] whitespace-nowrap text-[#084973] uppercase`}
          >
            {tahap.judul}
          </h3>
          <p className="ag-font-averia mt-1.5 max-w-[174px] text-center text-[12.5px] leading-[1.22] font-bold text-[#084973]">
            {tahap.deskripsi}
          </p>
        </div>

        {/* Cincin riak cahaya saat titik ini sedang disorot oleh scroll */}
        <div
          aria-hidden="true"
          className="ag-cincin-batu absolute top-[124px] left-[100px] h-[51px] w-[67px] rounded-[50%] border-2 border-[#FFC20A]"
        />

        {/* Batu nomor cokelat (#916037) yang menyala saat jejak scroll melewatinya */}
        <div
          aria-hidden="true"
          className="ag-batu-nomor absolute top-[124px] left-[100px] h-[51px] w-[67px] rounded-[50%] bg-[#916037] shadow-[0px_5px_3px_0px_rgba(135,89,41,0.22)]"
        />
        <span className="ag-font-pagkaki absolute top-[124px] left-[100px] flex h-[51px] w-[67px] items-center justify-center pt-0.5 text-center text-[28px] leading-none text-white">
          {tahap.nomor}
        </span>
      </div>
    </div>
  );
}

/**
 * Kartu Momen Penting (328×231) dengan aset SVG asli Figma,
 * efek mengambang (`ag-momen-melayang`), serta efek 3D tilt + "Hover 14px".
 */
export function KartuMomenPenting({
  item,
  indeks = 0,
}: {
  item: MomenPenting;
  indeks?: number;
}) {
  return (
    <div
      data-logo-perch={`momen-${indeks + 1}`}
      data-logo-perch-group="momen"
      style={{ "--i": indeks } as React.CSSProperties}
      className="ag-momen-melayang ag-tilt-wadah group relative mx-auto h-[231px] w-[328px] rounded-[28px] select-none"
    >
      <div
        onMouseMove={(e) => aturTiltKursor(e, 14, 9)}
        onMouseLeave={resetTiltKursor}
        className="ag-tilt-isi relative h-full w-full rounded-[28px] group-hover:drop-shadow-[0_18px_28px_rgba(8,73,115,0.28)]"
      >
        <Image
          src={item.gambar}
          alt=""
          width={328}
          height={231}
          unoptimized
          className="pointer-events-none absolute top-0 left-0 h-[231px] w-[328px]"
        />

        {/* Pantulan kilau kursor */}
        <div aria-hidden="true" className="ag-kilau-kursor rounded-[28px]" />

        {/* Teks judul & deskripsi sejajar konsisten di ketiga kartu (328×231) */}
        <div className="absolute inset-x-0 top-[56px] bottom-[24px] flex flex-col items-center justify-start px-9 text-center">
          <h3
            className={`ag-font-pagkaki flex min-h-[58px] flex-col items-center justify-center text-[26px] leading-[1.08] tracking-[0.02em] uppercase xl:text-[27px] ${item.warnaJudul}`}
          >
            <span className="block">{item.judul[0]}</span>
            <span className="block">{item.judul[1]}</span>
          </h3>

          <p className="ag-font-averia mt-3 max-w-[224px] text-center text-[14.5px] leading-[1.28] font-bold whitespace-pre-line text-[#084973]">
            {item.deskripsi}
          </p>
        </div>
      </div>
    </div>
  );
}
