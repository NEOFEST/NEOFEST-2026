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
      viewBox="0 0 24 24"
      fill="none"
      className="beranda-board-leaf"
    >
      <path
        d="M14.5 3.5c3.5-.3 5.7 1.9 5.4 5.4-.3 3.2-2.2 6.4-5.7 8.4l-2.8-2.8L7.2 18.7l-1.9-1.9 4.2-4.2-2.8-2.8c2-3.5 5.2-5.4 7.8-6.3Z"
        fill="#180B02"
      />
      <path d="M5.5 19.2c-1 .4-2 .4-2.5-.1-.5-.5-.5-1.5-.1-2.5l2.6 2.6Z" fill="#7C2D12" />
      <circle cx="14.7" cy="9.3" r="1.9" fill="#FDE4B4" />
    </svg>
  );
}

function PerayaanPartyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="beranda-board-leaf"
    >
      <path d="M4 20 8.5 7.5l8 8L4 20Z" fill="#180B02" />
      <path d="M7.5 11.2 12.8 16.5" stroke="#FDE4B4" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12.5 4.2c1.1 1.6.9 3-.3 4.2M17.8 6.5c1.6.5 2.5 1.7 2.2 3.3M15.4 10.6h3.4" stroke="#180B02" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="4" r="1.3" fill="#7C2D12" />
      <circle cx="20.5" cy="13.5" r="1.3" fill="#180B02" />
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
        className="relative z-10 w-full object-fill"
        style={{ height: `${(349.3 / 364) * 100}%` }}
      />
      {/* Panel cahaya hangat dalam bingkai kayu agar tinta ukir memenuhi kontras WCAG AA di seluruh serat kayu */}
      <div className="beranda-papan-inner-wash" />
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

          {/* Dua papan kayu resolusi penuh + bayangan elips bawah + panel kontras WCAG AA */}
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
                className="beranda-tagline beranda-pos text-center font-bold"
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
                        <span className="relative inline-block">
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
                className="beranda-hero-desc beranda-pos sky-dew-surface sky-dew-surface--card text-center"
                style={{
                  ...posVars(deskripsiHero, { x: 139, y: 676, w: 1002, h: 196, lh: 1.38 }),
                  fontFamily: "var(--font-kreon), serif",
                  fontWeight: 500,
                  color: "#06385A",
                }}
              >
                <SkyFloatCopy text={deskripsiHero.teks} dewAccents />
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
                  ...posVars(badgePekan, { x: 462, y: 1133, w: 355, h: 93, fs: 21, lh: 1.15 }),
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
                  <span>
                    <span className="text-[#06385A]">Pekan </span>
                    <span className="text-[#8F5B00]">Perayaan</span>
                  </span>
                  <span className="block text-[#B83B05]">NEOFEST</span>
                </p>
              </div>

              <div className="beranda-boards-grid">
                <div className="beranda-board">
                  <h3
                    data-figma-node={papanEksplorasiJudul.id}
                    className="beranda-board-title"
                    style={posVars(papanEksplorasiJudul, { x: 275, y: 1380, w: 282, fs: 22 })}
                  >
                    <EksplorasiRocketIcon />
                    <span>{papanEksplorasiJudul.teks}</span>
                  </h3>
                  <p
                    data-figma-node={papanEksplorasiIsi.id}
                    className="beranda-board-body"
                    style={posVars(papanEksplorasiIsi, { y: 1413 })}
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
                    style={posVars(papanPerayaanIsi, { y: 1418 })}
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
                  <span className="beranda-selengkapnya-label">{ctaSelengkapnya.teks}</span>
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
                {BATU.map((b) => {
                  const title = entriDari(b.titleNode);
                  const body = entriDari(b.bodyNode);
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
                            "--tx": `${((title.x - b.x) / b.w) * 100}%`,
                            "--ty": `${((title.y - b.y) / b.h) * 100}%`,
                            "--tw": `${(title.w / b.w) * 100}%`,
                          } as React.CSSProperties}
                        >
                          {title.teks}
                        </h3>
                        <p
                          className="beranda-batu-body"
                          style={{
                            "--px": `${((body.x - b.x) / b.w) * 100}%`,
                            "--py": `${((body.y - b.y) / b.h) * 100}%`,
                            "--pw": `${(body.w / b.w) * 100}%`,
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
