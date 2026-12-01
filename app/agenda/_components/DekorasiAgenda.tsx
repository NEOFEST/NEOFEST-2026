import Image from "next/image";
import type { MomenPenting, TahapPekanAcara } from "@/content/agenda";

/**
 * Kartu titik Pekan Acara (1–7) dengan aset SVG asli Figma (`/agenda/awan-tahap.svg`),
 * efek mengambang lembut (`ag-melayang`), sorot aktif + cincin radar saat jejak scroll
 * lewat (`data-tahap`), serta hover angkat ringan murni CSS (compositor-only).
 */
export function KartuTahapAwan({ tahap }: { tahap: TahapPekanAcara }) {
  return (
    <div
      data-tahap={tahap.nomor}
      data-aktif="false"
      data-sorot="false"
      style={{ "--i": tahap.nomor } as React.CSSProperties}
      className="ag-tahap-kartu ag-melayang group relative mx-auto select-none max-md:w-full md:h-[164px] md:w-[234px] lg:h-[175px] lg:w-[260px]"
    >
      <div className="relative h-full w-full transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:transform-none">
        <div className="relative max-md:flex max-md:min-h-[88px] max-md:w-full max-md:flex-col max-md:items-center max-md:justify-center max-md:px-3 max-md:pt-4 max-md:pb-3 md:contents">
          <Image
            src="/agenda/awan-tahap.svg"
            alt=""
            width={255}
            height={125}
            unoptimized
            className="pointer-events-none absolute top-0 left-0 max-md:h-full max-md:w-full max-md:object-fill md:h-[114px] md:w-[230px] lg:h-[125px] lg:w-[255px]"
          />

          {/* Teks judul & deskripsi terpusat rapi di dalam awan */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center md:absolute md:top-[14px] md:left-[24px] md:h-[88px] md:w-[184px] lg:top-[16px] lg:left-[35px] lg:h-[96px] lg:w-[190px]">
            <h3
              className={`ag-font-pagkaki ${tahap.ukuranJudul ?? "text-[22px]"} leading-[1.05] tracking-[0.02em] text-[#084973] uppercase max-md:text-[13px] max-md:leading-tight md:whitespace-nowrap`}
            >
              {tahap.judul}
            </h3>
            <p className="ag-font-averia mt-1 text-center font-bold text-[#084973] max-md:max-w-[140px] max-md:text-[10.5px] max-md:leading-[1.28] md:mt-1.5 md:max-w-[164px] md:text-[11.5px] md:leading-[1.22] lg:max-w-[174px] lg:text-[12.5px]">
              {tahap.deskripsi}
            </p>
          </div>
        </div>

        {/* Lencana oval nomor (1–7) + cincin riak cahaya */}
        <div className="max-md:relative max-md:mx-auto max-md:mt-1 max-md:h-7 max-md:w-11 md:contents">
          {/* Cincin riak cahaya saat titik ini sedang disorot oleh scroll */}
          <div
            aria-hidden="true"
            className="ag-cincin-batu absolute rounded-[50%] border-2 border-[#FFC20A] max-md:inset-0 max-md:h-7 max-md:w-11 md:top-[114px] md:left-[88px] md:h-[46px] md:w-[60px] lg:top-[124px] lg:left-[100px] lg:h-[51px] lg:w-[67px]"
          />

          {/* Batu nomor cokelat (#916037) yang menyala saat jejak scroll melewatinya */}
          <div
            aria-hidden="true"
            className="ag-batu-nomor absolute rounded-[50%] bg-[#916037] shadow-[0px_5px_3px_0px_rgba(135,89,41,0.22)] max-md:inset-0 max-md:h-7 max-md:w-11 md:top-[114px] md:left-[88px] md:h-[46px] md:w-[60px] lg:top-[124px] lg:left-[100px] lg:h-[51px] lg:w-[67px]"
          />
          <span className="ag-font-pagkaki absolute flex items-center justify-center pt-0.5 text-center leading-none text-white max-md:inset-0 max-md:h-7 max-md:w-11 max-md:text-xs md:top-[114px] md:left-[88px] md:h-[46px] md:w-[60px] md:text-[24px] lg:top-[124px] lg:left-[100px] lg:h-[51px] lg:w-[67px] lg:text-[28px]">
            {tahap.nomor}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Kartu Momen Penting (328×231) dengan aset SVG asli Figma,
 * efek mengambang (`ag-momen-melayang`), serta hover angkat ringan murni CSS (compositor-only).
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
      style={{ "--i": indeks } as React.CSSProperties}
      className="ag-momen-melayang group relative mx-auto aspect-[328/231] w-full max-w-[328px] rounded-[28px] select-none max-md:mx-auto max-md:aspect-auto max-md:min-h-[146px] max-md:w-full max-md:max-w-[260px] xl:h-[231px] xl:w-[328px]"
    >
      <div className="relative h-full w-full rounded-[28px] transition-transform duration-200 ease-out hover:-translate-y-2 hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:transform-none max-md:flex max-md:min-h-[146px] max-md:flex-col max-md:items-center max-md:justify-center max-md:px-5 max-md:py-5">
        <Image
          src={item.gambar}
          alt=""
          width={328}
          height={231}
          unoptimized
          className="pointer-events-none absolute top-0 left-0 h-full w-full max-md:object-fill"
        />

        {/* Teks judul & deskripsi sejajar konsisten di ketiga kartu (328×231) */}
        <div className="absolute inset-x-0 top-[24%] bottom-[10%] flex flex-col items-center justify-start px-6 text-center max-md:relative max-md:inset-auto max-md:z-10 max-md:px-1 max-md:pt-2 md:px-4 lg:px-9 xl:top-[56px] xl:bottom-[24px] xl:px-9">
          <h3
            className={`ag-font-pagkaki flex min-h-[52px] flex-col items-center justify-center text-[22px] leading-[1.08] tracking-[0.02em] uppercase max-md:min-h-0 max-md:text-[16px] max-md:leading-tight md:min-h-[44px] md:text-[20px] lg:min-h-[58px] lg:text-[26px] xl:text-[27px] ${item.warnaJudul}`}
          >
            <span className="block">{item.judul[0]}</span>
            <span className="block">{item.judul[1]}</span>
          </h3>

          <p className="ag-font-averia mt-2 max-w-[224px] text-center text-[13.5px] leading-[1.28] font-bold whitespace-pre-line text-[#084973] max-md:mt-1.5 max-md:max-w-[195px] max-md:text-[12px] max-md:leading-[1.35] md:mt-1.5 md:text-[12px] lg:mt-3 lg:text-[14.5px]">
            {item.deskripsi}
          </p>
        </div>
      </div>
    </div>
  );
}
