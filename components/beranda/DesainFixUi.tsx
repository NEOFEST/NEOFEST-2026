import Image from "next/image";
import Link from "next/link";

import { SkyFloatCopy } from "@/components/SkyFloatText";
import { acara } from "@/content/acara";
import { teksFixUi } from "@/content/fixui-teks";
import { BerandaSkyAmbient } from "./BerandaSkyAmbient";
import { CantelanCarousel } from "./CantelanCarousel";
import { SponsorMitraCarousel } from "./SponsorMitraCarousel";
import "./beranda.css";

const HURUF_IDS = [
  "633:309",
  "633:310",
  "633:311",
  "633:312",
  "633:313",
  "633:314",
  "633:315",
] as const;

const BATU = [
  {
    id: "batu-1",
    node: "633:2215",
    image: "/images/beranda-fixui/assets/batu-1.svg",
    label: "Pameran Ekosistem Kampus",
    titleNode: "I633:2215;464:102",
    bodyNode: "I633:2215;464:101",
    x: 49,
    y: 2273,
    w: 240,
    h: 240,
  },
  {
    id: "batu-2",
    node: "633:2216",
    image: "/images/beranda-fixui/assets/batu-2.svg",
    label: "Pameran Inovasi & Bisnis",
    titleNode: "I633:2216;464:159",
    bodyNode: "I633:2216;464:158",
    x: 344,
    y: 2247,
    w: 250,
    h: 240,
  },
  {
    id: "batu-3",
    node: "633:2217",
    image: "/images/beranda-fixui/assets/batu-3.svg",
    label: "Panggung Karya & Perayaan",
    titleNode: "I633:2217;464:216",
    bodyNode: "I633:2217;464:215",
    x: 641,
    y: 2273,
    w: 270,
    h: 240,
  },
  {
    id: "batu-4",
    node: "633:2218",
    image: "/images/beranda-fixui/assets/batu-4.svg",
    label: "Wahana Interaktif",
    titleNode: "I633:2218;464:271",
    bodyNode: "I633:2218;464:270",
    x: 966,
    y: 2217,
    w: 250,
    h: 240,
  },
] as const;

type TeksEntri = (typeof teksFixUi)[number];

function entriDari(id: string): TeksEntri {
  const found = teksFixUi.find((e) => e.id === id);
  if (!found) throw new Error(`Missing fixui-teks node: ${id}`);
  return found;
}

function posVars(
  e: TeksEntri,
  extra?: { x?: number; y?: number; w?: number; h?: number; fs?: number; lh?: number },
): React.CSSProperties {
  const x = extra?.x ?? e.x;
  const y = extra?.y ?? e.y;
  const w = extra?.w ?? e.w;
  const h = extra?.h ?? e.h;
  const fs = extra?.fs ?? e.fs;
  return {
    "--dx": `${(x / 1280) * 100}%`,
    "--dy": `${(y / 3595) * 100}%`,
    "--dw": `${(w / 1280) * 100}%`,
    "--dh": `${(h / 3595) * 100}%`,
    "--dfs": `${(fs / 1280) * 100}vw`,
    ...(extra?.lh ? { "--dlh": String(extra.lh) } : {}),
  } as React.CSSProperties;
}

function hrefProgram(): string {
  return acara.fase === "pre-event" ? "/program" : "/presensi";
}

function EksplorasiRocketIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 19 18"
      fill="none"
      className="beranda-board-leaf"
    >
      <path
        d="M4.08049 14.9685C3.72021 15.6611 3.49246 16.1231 1.48629 16.1904C1.54366 14.401 1.91311 14.209 2.65144 13.8685C2.96123 13.7253 3.34732 13.5476 3.76496 13.2511L3.06621 12.4264C2.73635 12.6608 2.43287 12.7839 2.13971 12.9186C0.909163 13.4861 0.329168 14.0446 0.329168 16.7081L0.338921 17.2501L0.902852 17.2384C3.94395 17.2384 4.51247 16.6031 5.08214 15.5094C5.20663 15.2697 5.27605 15.1074 5.48659 14.7844L4.63581 14.07C4.3811 14.3919 4.22161 14.6974 4.08049 14.9674V14.9685ZM12.9594 3.45626C11.6904 3.45626 10.6583 4.4104 10.6583 5.58305C10.6583 6.75569 11.691 7.71036 12.9594 7.71036C14.2278 7.71036 15.2604 6.75569 15.2604 5.58305C15.2604 4.4104 14.2278 3.45626 12.9594 3.45626ZM12.9594 6.64538C12.326 6.64538 11.8103 6.16857 11.8103 5.58358C11.8103 4.99858 12.3255 4.52178 12.9594 4.52178C13.5933 4.52178 14.1085 4.99858 14.1085 5.58358C14.1085 6.1691 13.5933 6.64538 12.9594 6.64538ZM18.675 0.815026C18.6578 0.550372 18.4306 0.338224 18.1444 0.3186C18.1444 0.3186 14.934 0.10221 11.8453 1.16878C10.7169 1.5586 9.78807 2.17542 8.92123 3.11046C8.19839 3.89011 7.48014 5.29877 6.84622 6.46876C6.60126 6.92011 6.36719 7.35236 6.1687 7.68225H2.97729C2.81322 7.68225 2.65718 7.74748 2.54818 7.86045L0.445052 9.96761C0.31081 10.1082 0.266063 10.3033 0.328021 10.4815C0.389978 10.6597 0.548889 10.7955 0.746236 10.8369L4.16941 11.5603C4.4029 11.8266 4.79128 12.2249 5.41316 12.8629L6.71026 14.192L7.40843 16.9223C7.45432 17.1021 7.59832 17.2475 7.78878 17.3042C7.84672 17.3212 7.90696 17.3302 7.96605 17.3302C8.10144 17.3302 8.23396 17.2862 8.33952 17.2024L10.465 15.2474C10.5918 15.1472 10.6652 14.9998 10.6652 14.8449V12.1082C10.9509 11.9443 11.4575 11.6913 11.9342 11.4447C13.233 10.7738 15.1727 9.93791 15.9764 9.27707C17.1089 8.3468 17.5208 7.66475 17.9258 6.65651C18.8884 4.25871 18.6848 0.954513 18.675 0.815026ZM16.8507 6.28685C16.4973 7.16673 16.1772 7.69285 15.2145 8.48364C14.5038 9.06757 12.559 9.90609 11.3743 10.5187C10.4903 10.9753 9.96075 11.2421 9.72841 11.4176C9.59474 11.5179 9.51729 11.669 9.51729 11.8281V14.6004L8.30682 15.8303L7.79108 13.8149C7.7687 13.7285 7.72338 13.6484 7.65856 13.5821C6.60355 12.5012 5.00986 10.8671 4.88766 10.7372C4.80792 10.6475 4.6972 10.5839 4.57271 10.5574L1.94466 10.0016L3.23373 8.74193H6.49742C6.69706 8.74193 6.88236 8.64593 6.9862 8.48947C7.23862 8.10972 7.5312 7.56875 7.87082 6.94344C8.44565 5.88376 9.16046 4.48147 9.79151 3.80047C10.5373 2.99643 11.294 2.49099 12.2457 2.16216C14.3632 1.43078 16.5478 1.35388 17.5466 1.36078C17.5649 2.33878 17.5253 4.60611 16.8501 6.28738L16.8507 6.28685Z"
        fill="#210E03"
        stroke="#160902"
        strokeWidth="0.35"
      />
    </svg>
  );
}

function PerayaanPartyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 16"
      fill="none"
      className="beranda-board-leaf"
    >
      <path
        d="M10.8547 5.21666C10.3134 4.66113 9.74928 4.17778 9.16239 3.76666C8.57549 3.35556 8.02565 3.04722 7.51281 2.84167C7.00001 2.63611 6.52992 2.5375 6.10258 2.54583C5.67521 2.55417 5.34189 2.68333 5.10255 2.93333C5.04559 2.98889 4.99715 3.05139 4.95726 3.12083C4.91737 3.19028 4.8889 3.24444 4.8718 3.28334C4.8547 3.32222 4.83191 3.39166 4.80343 3.49166C4.77492 3.59166 4.75499 3.65556 4.74358 3.68334L1.5641 13.8833L1.76068 14.0833C1.53846 14.2333 1.34046 14.4083 1.16667 14.6083C0.992877 14.8083 0.840455 14.9722 0.709403 15.1C0.578346 15.2278 0.421653 15.3167 0.239316 15.3667C0.19943 15.3778 0.149574 15.4153 0.0897428 15.4792C0.0299154 15.5431 0 15.6 0 15.65C0 15.75 0.0512807 15.8333 0.153845 15.9C0.25641 15.9667 0.370369 16 0.495726 16C0.655271 16 0.809116 15.9375 0.957266 15.8125C1.10541 15.6875 1.25499 15.5278 1.40598 15.3333C1.55698 15.1389 1.66667 15.0111 1.73504 14.95C1.88319 14.8222 2.04843 14.7 2.23077 14.5833L2.45299 14.7917L12.5555 11.45C12.7778 11.3833 12.9487 11.2833 13.0684 11.15C13.3077 10.9 13.4316 10.5542 13.4402 10.1125C13.4487 9.67084 13.3533 9.18472 13.1539 8.65416C12.9544 8.12363 12.6567 7.55694 12.2607 6.95416C11.8647 6.35138 11.396 5.77222 10.8547 5.21666ZM9.93163 6.125C10.8034 6.99166 11.4658 7.82084 11.9188 8.6125C12.3718 9.40416 12.4815 9.925 12.2479 10.175C12.0143 10.425 11.5043 10.3333 10.7179 9.9C9.93163 9.46666 9.10543 8.81944 8.23931 7.95834C7.36184 7.09166 6.69658 6.26388 6.24359 5.475C5.7906 4.68612 5.6809 4.16387 5.91454 3.90834C6.14816 3.65834 6.65955 3.75 7.44872 4.18334C8.23789 4.61666 9.06554 5.26388 9.93163 6.125ZM8.05982 9.575C8.47578 9.93612 8.88888 10.2528 9.29915 10.525C9.30484 10.5361 9.4473 10.7972 9.72649 11.3083L9.00855 11.55C8.66668 10.9222 8.35042 10.2639 8.05982 9.575ZM5.1453 5.75834C5.27066 6.03056 5.44445 6.36112 5.66666 6.75C5.849 7.55 6.13533 8.41666 6.52564 9.35C6.91595 10.2833 7.34188 11.1583 7.80342 11.975L7.09403 12.2083C6.5584 11.2417 6.09117 10.2292 5.69231 9.17084C5.29345 8.1125 5.04842 7.17778 4.95726 6.36666L5.1453 5.75834ZM4.15385 8.80834C4.55271 10.0528 5.11396 11.3306 5.83759 12.6417L5.13675 12.8833C4.57264 11.8278 4.1282 10.8361 3.80343 9.90834L4.15385 8.80834ZM3.17092 11.85C3.39316 12.3611 3.62964 12.8472 3.88035 13.3083L3.17948 13.55C3.09973 13.4 2.98575 13.1694 2.8376 12.8583L3.17092 11.85ZM9.45299 0L9.88033 1.25833L8.77776 2.04167H10.1368L10.5556 3.3L10.9743 2.04167H12.3248L11.2308 1.25833L11.6581 0.00833225L10.5556 0.783334L9.45299 0ZM7.05982 0L6.82907 1.14167L8 1.36667L8.23076 0.224999L7.05982 0ZM14.7607 3.43334L15.7009 2.475L16.9231 3.05833L16.2906 1.89167L17.2393 0.95L15.8974 1.175L15.265 0L15.0769 1.31667L13.735 1.54167L14.9573 2.11667L14.7607 3.43334ZM14.4445 5.48334L15.5812 6.21666L15.2222 7.5L16.2821 6.66666L17.4102 7.4L16.9402 6.15L18 5.33334L16.641 5.39166L16.1624 4.15L15.812 5.425L14.4445 5.48334ZM13.9573 2.39167L11.4103 4.425L11.7265 4.8L14.2735 2.76667L13.9573 2.39167ZM14.8461 6.325L12.8547 6.15L12.8034 6.63334L14.8034 6.80834L14.8461 6.325ZM15.0427 8.65834L14.6752 9.775L15.812 10.1333L16.188 9.025L15.0427 8.65834Z"
        fill="#210E03"
        stroke="#160902"
        strokeWidth="0.32"
      />
    </svg>
  );
}

function PapanKayuDesktop({ x, y }: { x: number; y: number }) {
  return (
    <div
      aria-hidden="true"
      className="beranda-desktop-only pointer-events-none absolute"
      style={{
        left: `${(x / 1280) * 100}%`,
        top: `${(y / 3595) * 100}%`,
        width: `${(354.52 / 1280) * 100}%`,
        height: `${(364 / 3595) * 100}%`,
        zIndex: 7,
      }}
    >
      <div
        className="absolute rounded-full bg-black/30 blur-[2.5px]"
        style={{
          left: `${(11 / 354.52) * 100}%`,
          top: `${(323 / 364) * 100}%`,
          width: `${(95 / 354.52) * 100}%`,
          height: `${(41 / 364) * 100}%`,
        }}
      />
      <div
        className="absolute rounded-full bg-black/30 blur-[2.5px]"
        style={{
          left: `${(244 / 354.52) * 100}%`,
          top: `${(323 / 364) * 100}%`,
          width: `${(95 / 354.52) * 100}%`,
          height: `${(41 / 364) * 100}%`,
        }}
      />
      <Image
        unoptimized
        src="/images/beranda-fixui/assets/wooden-sign.png"
        alt=""
        width={679}
        height={669}
        className="beranda-papan-img relative z-10 w-full object-fill"
        style={{ height: `${(349.3 / 364) * 100}%` }}
      />
    </div>
  );
}

const TAGLINE_WORD_DELAYS = [0.42, 0.56, 0.72, 0.88] as const;

function BerandaLandingSplash() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 80"
      fill="none"
      className="beranda-h1-splash pointer-events-none select-none"
    >
      <ellipse cx="180" cy="56" rx="136" ry="7" fill="rgba(255,255,255,0.48)" className="beranda-splash-ripple beranda-splash-ripple--outer" />
      <ellipse cx="180" cy="56" rx="94" ry="5" fill="rgba(255,255,255,0.72)" className="beranda-splash-ripple beranda-splash-ripple--inner" />
      <path d="M52 46 Q42 32 58 34 Q66 36 62 48 Z" fill="#ef4827" className="beranda-splash-drop beranda-splash-drop--1" />
      <ellipse cx="96" cy="40" rx="8" ry="4.5" transform="rotate(-22 96 40)" fill="#084973" className="beranda-splash-drop beranda-splash-drop--2" />
      <circle cx="140" cy="36" r="5" fill="#ffbd12" className="beranda-splash-drop beranda-splash-drop--3" />
      <circle cx="220" cy="36" r="4.8" fill="#084973" className="beranda-splash-drop beranda-splash-drop--4" />
      <ellipse cx="264" cy="40" rx="8" ry="4.5" transform="rotate(22 264 40)" fill="#ffbd12" className="beranda-splash-drop beranda-splash-drop--5" />
      <path d="M300 46 Q310 34 314 48 Q306 54 300 46 Z" fill="#ef4827" className="beranda-splash-drop beranda-splash-drop--6" />
    </svg>
  );
}

function BerandaMiniSplash({ delay }: { delay: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      fill="none"
      className="beranda-word-mini-splash pointer-events-none"
      style={{ animationDelay: delay }}
    >
      <ellipse cx="14" cy="11" rx="4" ry="2.2" transform="rotate(-14 14 11)" fill="#084973" />
      <circle cx="6" cy="7" r="2.2" fill="#ef4827" />
      <circle cx="22" cy="8" r="2" fill="#ffbd12" />
      <circle cx="15" cy="4" r="1.6" fill="#084973" />
    </svg>
  );
}

export default function DesainFixUi() {
  const huruf = HURUF_IDS.map(entriDari);
  const tagline = entriDari("633:377");
  const taglineWords = tagline.teks.split(" ");
  const deskripsiHero = entriDari("633:317");
  const ctaProgram = entriDari("I633:2213;471:183");
  const ctaRegistrasi = entriDari("I633:2212;451:70");
  const badgePekan = entriDari("633:307");
  const papanEksplorasiJudul = entriDari("633:296");
  const papanEksplorasiIsi = entriDari("633:298");
  const papanPerayaanJudul = entriDari("633:301");
  const papanPerayaanIsi = entriDari("633:303");
  const ctaSelengkapnya = entriDari("I633:2214;460:75");
  const judulEmpatPilar = entriDari("633:378");
  const judulSponsor = entriDari("633:2210");
  const labelPartner = entriDari("633:2200");

  return (
    <section aria-label="Beranda NEOFEST: ilustrasi langit senja, gunung, dan gua">
      <div className="beranda-canvas relative z-0 isolate mb-[-18px] lg:mb-0">
        <div className="beranda-inner">
          {/* Lapisan latar vektor SVG murni dari Figma 633:214 (sky, clouds, hills, cavern) */}
          <Image
            unoptimized
            data-figma-node="layer:latar-vektor"
            src="/images/beranda-fixui/assets/latar-vektor.svg"
            alt=""
            width={1280}
            height={3595}
            aria-hidden="true"
            preload
            className="beranda-desktop-only pointer-events-none"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 1,
            }}
          />

          {/* Lapisan pegunungan Pekan Perayaan resolusi native 2752x1385 */}
          <Image
            unoptimized
            data-figma-node="layer:pekan-bg"
            src="/images/beranda-fixui/assets/pekan-bg.png"
            alt=""
            width={2752}
            height={1385}
            aria-hidden="true"
            className="beranda-desktop-only pointer-events-none"
            style={{
              position: "absolute",
              left: 0,
              top: `${(1060 / 3595) * 100}%`,
              width: "100%",
              height: `${(644 / 3595) * 100}%`,
              zIndex: 3,
              objectFit: "fill",
            }}
          />

          {/* Lapisan pulau melayang resolusi native 3184x1732 di belakang cantelan & paragraf hero */}
          <Image
            unoptimized
            data-figma-node="layer:pulau-ilustrasi"
            src="/images/beranda-fixui/assets/pulau-ilustrasi.png"
            alt=""
            width={3184}
            height={1732}
            aria-hidden="true"
            preload
            className="beranda-desktop-only pointer-events-none"
            style={{
              position: "absolute",
              left: `${(203 / 1280) * 100}%`,
              top: `${(498 / 3595) * 100}%`,
              width: `${(874 / 1280) * 100}%`,
              height: `${(475 / 3595) * 100}%`,
              opacity: 0.42,
              zIndex: 5,
            }}
          />

          {/* Dua papan kayu resolusi penuh dengan bayangan elips bawah */}
          <PapanKayuDesktop x={239} y={1314} />
          <PapanKayuDesktop x={686} y={1319} />

          {/* Garis transisi tanah gua sponsor (SVG murni) */}
          <Image
            unoptimized
            data-figma-node="layer:sponsor-ridge"
            src="/images/beranda-fixui/assets/sponsor-ridge.svg"
            alt=""
            width={1279}
            height={164}
            aria-hidden="true"
            className="beranda-desktop-only pointer-events-none"
            style={{
              position: "absolute",
              left: 0,
              top: `${(2787 / 3595) * 100}%`,
              width: `${(1279 / 1280) * 100}%`,
              height: `${(163.84 / 3595) * 100}%`,
              zIndex: 7,
            }}
          />

          <div className="relative z-20 lg:absolute lg:inset-0">
            {/* 1. Hero Section */}
            <div className="beranda-band beranda-band-hero">
              {/* Variasi animasi awan bergerak dan hembusan angin horizontal langit senja */}
              <BerandaSkyAmbient />

              <div className="beranda-h1-wrap">
                <h1 id="beranda-judul" aria-label="NEOFEST" className="beranda-h1">
                  <span className="sr-only">NEOFEST</span>
                  {huruf.map((e, idx) => (
                    <span
                      key={e.id}
                      aria-hidden="true"
                      data-figma-node={e.id}
                      className="beranda-h1-letter font-bold"
                      style={{
                        color: e.color,
                        "--lx": `${(e.x / 1280) * 100}%`,
                        "--lw": `${(e.w / 1280) * 100}%`,
                      } as React.CSSProperties}
                    >
                      <span className="beranda-h1-drop">
                        <span
                          className="beranda-h1-char"
                          style={{ animationDelay: `${(1.25 + idx * 0.07).toFixed(2)}s` }}
                        >
                          {e.teks}
                        </span>
                      </span>
                    </span>
                  ))}
                </h1>
                <BerandaLandingSplash />
              </div>

              <p
                data-figma-node={tagline.id}
                className="beranda-tagline beranda-pos sky-float-shadow-copy text-center font-bold"
                style={{
                  ...posVars(tagline, { x: 360, y: 230, w: 560, h: 52, lh: 1.25 }),
                  fontFamily: "var(--font-averia), serif",
                  color: "#084973",
                }}
              >
                <span className="sr-only">{tagline.teks}</span>
                <span aria-hidden="true" className="beranda-tagline-swing inline-block">
                  {taglineWords.map((word, index) => {
                    const delay = TAGLINE_WORD_DELAYS[index % TAGLINE_WORD_DELAYS.length];
                    return (
                      <span key={`${word}-${index}`}>
                        {index > 0 ? " " : null}
                        <span
                          className="sky-float-token relative inline-block"
                          style={{ "--sfi": index } as React.CSSProperties}
                        >
                          <span className="text-[#084973]/22">{word}</span>
                          <span
                            className="beranda-word-ink-hit pointer-events-none absolute inset-0 select-none text-[#084973]"
                            style={{ animationDelay: `${delay}s` }}
                          >
                            {word}
                          </span>
                          {index === 1 || index === 3 ? (
                            <BerandaMiniSplash delay={`${Math.max(0.32, delay - 0.05).toFixed(2)}s`} />
                          ) : null}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </p>

              {/* Gantungan bergoyang fisik ditiup angin + carousel interaktif (tanpa titik indikator) */}
              <div className="beranda-hero-stage">
                <CantelanCarousel />

                {/* Pulau melayang pendamping di viewport mobile/tablet */}
                <Image
                  unoptimized
                  src="/images/beranda-fixui/assets/pulau-ilustrasi.png"
                  alt=""
                  width={3184}
                  height={1732}
                  aria-hidden="true"
                  className="beranda-mobile-only beranda-pulau-mobile pointer-events-none"
                />
              </div>

              <p
                data-figma-node={deskripsiHero.id}
                className="beranda-hero-desc beranda-pos text-center"
                style={{
                  ...posVars(deskripsiHero, { x: 139, y: 676, w: 1002, h: 196, lh: 1.32 }),
                  fontFamily: "var(--font-kreon), serif",
                  fontWeight: 500,
                  color: "#06385A",
                }}
              >
                <SkyFloatCopy text={deskripsiHero.teks} />
              </p>

              <div className="beranda-cta-row">
                <Link
                  data-figma-node={ctaProgram.id}
                  href={hrefProgram()}
                  className="beranda-cta-btn beranda-cta-btn--program group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
                  style={{
                    ...posVars(ctaProgram, { x: 420, y: 910, w: 176, h: 66 }),
                    fontFamily: "var(--font-pagkaki), sans-serif",
                  }}
                >
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/cloud-lihat-program-hover-bg.svg"
                    alt=""
                    width={196}
                    height={86}
                    aria-hidden="true"
                    className="beranda-cta-cloud pointer-events-none"
                  />
                  <span className="beranda-cta-label">{ctaProgram.teks}</span>
                </Link>
                <Link
                  data-figma-node={ctaRegistrasi.id}
                  href="/registrasi"
                  className="beranda-cta-btn beranda-cta-btn--registrasi group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
                  style={{
                    ...posVars(ctaRegistrasi, { x: 684, y: 910, w: 176, h: 66 }),
                    fontFamily: "var(--font-pagkaki), sans-serif",
                  }}
                >
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/cloud-registrasi-hover-bg.svg"
                    alt=""
                    width={196}
                    height={86}
                    aria-hidden="true"
                    className="beranda-cta-cloud pointer-events-none"
                  />
                  <span className="beranda-cta-label">{ctaRegistrasi.teks}</span>
                </Link>
              </div>
            </div>

            {/* 2. Pekan Perayaan Section */}
            <div className="beranda-band beranda-band-pekan">
              <div
                data-figma-node={badgePekan.id}
                className="beranda-pekan-badge"
                style={{
                  ...posVars(badgePekan, { x: 462, y: 1133, w: 355, h: 93, fs: 27, lh: 1.11 }),
                  fontFamily: "var(--font-pagkaki), sans-serif",
                }}
              >
                <Image
                  unoptimized
                  src="/images/beranda-fixui/assets/badge-awan.svg"
                  alt=""
                  width={355}
                  height={93}
                  aria-hidden="true"
                  className="beranda-pekan-badge-cloud pointer-events-none"
                />
                <p className="beranda-pekan-badge-text">
                  <span className="beranda-pekan-badge-line">
                    <span className="text-[#084973]">PEKAN </span>
                    <span className="text-[#FFC20A]">PERAYAAN</span>
                  </span>
                  <span className="beranda-pekan-badge-line beranda-pekan-badge-line--brand block text-[#F3620F]">
                    NEOFEST
                  </span>
                </p>
              </div>

              <div className="beranda-boards-grid">
                <div className="beranda-board">
                  <h3
                    data-figma-node={papanEksplorasiJudul.id}
                    className="beranda-board-title"
                    style={posVars(papanEksplorasiJudul, { x: 275, y: 1380, w: 282, fs: 23 })}
                  >
                    <EksplorasiRocketIcon />
                    <span>{papanEksplorasiJudul.teks}</span>
                  </h3>
                  <p
                    data-figma-node={papanEksplorasiIsi.id}
                    className="beranda-board-body"
                    style={posVars(papanEksplorasiIsi, { y: 1411 })}
                  >
                    {papanEksplorasiIsi.teks}
                  </p>
                </div>

                <div className="beranda-board">
                  <h3
                    data-figma-node={papanPerayaanJudul.id}
                    className="beranda-board-title"
                    style={posVars(papanPerayaanJudul, { x: 723, y: 1385, w: 282, fs: 22 })}
                  >
                    <PerayaanPartyIcon />
                    <span>{papanPerayaanJudul.teks}</span>
                  </h3>
                  <p
                    data-figma-node={papanPerayaanIsi.id}
                    className="beranda-board-body"
                    style={posVars(papanPerayaanIsi, { y: 1417 })}
                  >
                    {papanPerayaanIsi.teks}
                  </p>
                </div>
              </div>

              <div className="beranda-selengkapnya-wrap">
                <Link
                  data-figma-node={ctaSelengkapnya.id}
                  href="/agenda"
                  className="beranda-selengkapnya-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
                  style={{
                    ...posVars(ctaSelengkapnya, { x: 542, y: 1712, w: 197, h: 65 }),
                    fontFamily: "var(--font-pagkaki), sans-serif",
                  }}
                >
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/btn-selengkapnya-bg.svg"
                    alt=""
                    width={217}
                    height={78}
                    aria-hidden="true"
                    className="beranda-selengkapnya-bg pointer-events-none"
                  />
                  <span className="sr-only">{ctaSelengkapnya.teks}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 197 65"
                    className="beranda-selengkapnya-svg pointer-events-none"
                  >
                    <defs>
                      <filter id="selengkapnya-text-shadow" x="-15%" y="-25%" width="130%" height="160%">
                        <feDropShadow dx="0" dy="3" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.5" />
                      </filter>
                    </defs>
                    <path id="selengkapnya-stone-arc" d="M 22 35 Q 98 43 173 41" fill="none" />
                    <text
                      fill="#FFC20A"
                      stroke="#084973"
                      strokeWidth="2.1"
                      strokeLinejoin="round"
                      paintOrder="stroke fill"
                      filter="url(#selengkapnya-text-shadow)"
                      className="beranda-selengkapnya-svg-text"
                    >
                      <textPath href="#selengkapnya-stone-arc" startOffset="49.5%" textAnchor="middle">
                        {ctaSelengkapnya.teks}
                      </textPath>
                    </text>
                  </svg>
                </Link>
              </div>
            </div>

            {/* 3. Empat Pilar Section */}
            <div className="beranda-band beranda-band-pilar">
              <h2
                data-figma-node={judulEmpatPilar.id}
                className="beranda-section-heading beranda-neon-sign beranda-neon-sign--gold"
                style={posVars(judulEmpatPilar, { lh: 1.25 })}
              >
                {judulEmpatPilar.teks}
              </h2>

              <div className="beranda-batu-grid">
                {BATU.map((b, idx) => {
                  const title = entriDari(b.titleNode);
                  const body = entriDari(b.bodyNode);
                  const isBatu1 = b.id === "batu-1";
                  const titleBoxW = isBatu1 ? b.w * 0.86 : Math.max(title.w, 168);
                  const titleBoxX = b.x + (b.w - titleBoxW) / 2;
                  const titleTopY = isBatu1 ? title.y - 2 : title.y;
                  const titleSize = isBatu1 ? 17.5 : title.fs;
                  const displayTitle = isBatu1 ? "PAMERAN\nEKOSISTEM KAMPUS" : title.teks;
                  return (
                    <Link
                      key={b.id}
                      data-figma-node={b.node}
                      href="/program"
                      aria-label={b.label}
                      className="beranda-batu-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20A] focus-visible:ring-offset-2"
                      style={{
                        "--bx": `${((b.x - 49) / 1167) * 100}%`,
                        "--by": `${((b.y - 2217) / 296) * 100}%`,
                        "--bw": `${(b.w / 1167) * 100}%`,
                        "--bh": `${(b.h / 296) * 100}%`,
                        "--stone-delay": `${(-idx * 1.15).toFixed(2)}s`,
                      } as React.CSSProperties}
                    >
                      <Image
                        unoptimized
                        src={b.image}
                        alt=""
                        width={b.w}
                        height={b.h}
                        className="beranda-batu-img"
                      />
                      <div className="beranda-batu-content">
                        <h3
                          className="beranda-batu-title"
                          style={{
                            "--tx": `${((titleBoxX - b.x) / b.w) * 100}%`,
                            "--ty": `${((titleTopY - b.y) / b.h) * 100}%`,
                            "--tw": `${(titleBoxW / b.w) * 100}%`,
                            "--tfs": `${(titleSize / 1280) * 100}vw`,
                          } as React.CSSProperties}
                        >
                          {displayTitle}
                        </h3>
                        <p
                          className="beranda-batu-body"
                          style={{
                            "--px": `${((body.x - b.x) / b.w) * 100}%`,
                            "--py": `${((body.y - b.y) / b.h) * 100}%`,
                            "--pw": `${(body.w / b.w) * 100}%`,
                            "--bfs": `${((body.fs > 10 ? 11 : 10.4) / 1280) * 100}vw`,
                          } as React.CSSProperties}
                        >
                          {body.teks}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* 4. Aktivasi Sponsor & Mitra Section */}
            <div className="beranda-band beranda-band-sponsor">
              <h2
                data-figma-node={judulSponsor.id}
                className="beranda-section-heading beranda-neon-sign beranda-neon-sign--orange"
                style={posVars(judulSponsor, { lh: 1.2 })}
              >
                {judulSponsor.teks}
              </h2>

              <div className="beranda-sponsor-grid">
                {/* Bingkai Sponsor Utama (kiri) dengan carousel logo placeholder */}
                <div className="beranda-sponsor-card beranda-sponsor-card--left">
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/sponsor-cave-left.png"
                    alt=""
                    width={1885}
                    height={1600}
                    aria-hidden="true"
                    className="beranda-sponsor-cave-img"
                  />
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/sponsor-arc.svg"
                    alt="Sponsor"
                    width={101}
                    height={39}
                    className="beranda-sponsor-arc"
                  />
                  <SponsorMitraCarousel kind="sponsor" intervalMs={4300} />
                </div>

                {/* Bingkai Media Partner (kanan) dengan carousel logo placeholder */}
                <div className="beranda-sponsor-card beranda-sponsor-card--right">
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/sponsor-cave-right.png"
                    alt=""
                    width={1885}
                    height={1600}
                    aria-hidden="true"
                    className="beranda-sponsor-cave-img"
                  />
                  <Image
                    unoptimized
                    src="/images/beranda-fixui/assets/media-arc.svg"
                    alt="Media"
                    width={89}
                    height={31}
                    className="beranda-media-arc"
                  />
                  <span
                    data-figma-node={labelPartner.id}
                    className="beranda-partner-label"
                  >
                    {labelPartner.teks}
                  </span>
                  <SponsorMitraCarousel kind="media" intervalMs={5100} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
