import Image from "next/image";
import Link from "next/link";

import { AgendaScrollBird } from "@/app/agenda/_components/AgendaScrollBird";
import { lapisanRegistrasi } from "@/content/registrasi-lapis";
import { teksRegistrasi } from "@/content/registrasi-teks";
import { SkyFloatCopy, SkyFloatTitle } from "@/components/SkyFloatText";
import {
  DewBubbleCardArt,
  DewBubbleStepArt,
  RegistrasiWindTrack,
} from "./RegistrasiDewAndWind";
import {
  RegistrasiFallingLeaves,
  RegistrasiLanternLighting,
  RegistrasiMobileLanternDecor,
} from "./RegistrasiForestAmbient";
import { RegistrasiHeroInteractive } from "./RegistrasiHeroInteractive";
import "./registrasi.css";

// Frame Figma: 1161:1309 "Desktop - Halaman Registrasi" (Fix UI/UX).
// Kanvas 1280x3840, di desktop dipotong navbar atas (66px) dan footer bawah (212px)
// sehingga menyatu mulus dengan Chrome Navbar & Footer.

const KARTU = [
  { slug: "expo-program-studi", x: 116, y: 970, w: 500, h: 222, node: "1161:3308", ids: ["I1161:3308;1048:1166", "I1161:3308;1048:1167", "I1161:3308;1048:1168"] },
  { slug: "expo-ukm", x: 664, y: 970, w: 500, h: 222, node: "1161:3309", ids: ["I1161:3309;1048:1166", "I1161:3309;1048:1167", "I1161:3309;1048:1168"] },
  { slug: "expo-komunitas", x: 116, y: 1235, w: 500, h: 222, node: "1161:3310", ids: ["I1161:3310;1048:1166", "I1161:3310;1048:1167", "I1161:3310;1048:1168"] },
  { slug: "tenant-iibfe", x: 664, y: 1235, w: 500, h: 222, node: "1161:3311", ids: ["I1161:3311;1048:1166", "I1161:3311;1048:1167", "I1161:3311;1048:1168"] },
  { slug: "itgt", x: 116, y: 1970, w: 500, h: 222, node: "1161:3319", ids: ["I1161:3319;1048:1166", "I1161:3319;1048:1167", "I1161:3319;1048:1168"] },
  { slug: "small-stage", x: 664, y: 1970, w: 500, h: 222, node: "1161:3320", ids: ["I1161:3320;1048:1166", "I1161:3320;1048:1167", "I1161:3320;1048:1168"] },
  { slug: "mimbar-seni", x: 116, y: 2235, w: 500, h: 222, node: "1161:3321", ids: ["I1161:3321;1048:1166", "I1161:3321;1048:1167", "I1161:3321;1048:1168"] },
  { slug: "workshop", x: 664, y: 2235, w: 500, h: 222, node: "1161:3322", ids: ["I1161:3322;1048:1166", "I1161:3322;1048:1167", "I1161:3322;1048:1168"] },
] as const;

const LANGKAH_IDS = [
  { numId: "I1161:3326;1049:1340", titleId: "I1161:3326;1049:1341" },
  { numId: "I1161:3327;1049:1340", titleId: "I1161:3327;1049:1341" },
  { numId: "I1161:3328;1049:1340", titleId: "I1161:3328;1049:1341" },
] as const;

const HURUF_IDS = [
  "1161:3268",
  "1161:3269",
  "1161:3270",
  "1161:3271",
  "1161:3272",
  "1161:3273",
  "1161:3274",
] as const;

export const categorySlugs = new Set<string>(KARTU.map((card) => card.slug));

type TeksEntri = (typeof teksRegistrasi)[number];

function entriDari(id: string): TeksEntri {
  const found = teksRegistrasi.find((e) => e.id === id);
  if (!found) throw new Error(`Missing registrasi-teks node: ${id}`);
  return found;
}

function posVars(
  e: TeksEntri,
  extra?: { h?: number; lh?: number },
): React.CSSProperties {
  return {
    "--dx": `${(e.x / 1280) * 100}%`,
    "--dy": `${(e.y / 3840) * 100}%`,
    "--dw": `${(e.w / 1280) * 100}%`,
    "--dh": `${((extra?.h ?? e.h) / 3840) * 100}%`,
    "--dfs": `${(e.fs / 1280) * 100}vw`,
    ...(extra?.lh ? { "--dlh": String(extra.lh) } : {}),
  } as React.CSSProperties;
}

function cardChildVars(
  e: TeksEntri,
  k: (typeof KARTU)[number],
  lh: number,
  extra?: { w?: number; h?: number },
): React.CSSProperties {
  return {
    "--cx": `${((e.x - k.x) / k.w) * 100}%`,
    "--cy": `${((e.y - k.y) / k.h) * 100}%`,
    "--cw": `${((extra?.w ?? e.w) / k.w) * 100}%`,
    "--ch": `${((extra?.h ?? e.h) / k.h) * 100}%`,
    "--cfs": `${(e.fs / 1280) * 100}vw`,
    "--clh": String(lh),
  } as React.CSSProperties;
}

function GoogleGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="registrasi-google-icon h-6 w-6 shrink-0 drop-shadow-[0_0_5px_rgba(0,0,0,0.28)]"
    >
      <path
        fill="#EA4335"
        d="M12 5.04c1.66 0 3.16.57 4.34 1.7l3.24-3.24C17.6 1.66 15.02.6 12 .6 7.36.6 3.35 3.26 1.4 7.13l3.77 2.93C6.06 7.18 8.79 5.04 12 5.04Z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.44a5.51 5.51 0 0 1-2.39 3.62l3.69 2.86c2.16-1.99 3.75-4.92 3.75-8.67Z"
      />
      <path
        fill="#FBBC05"
        d="M5.17 14.94A6.97 6.97 0 0 1 4.8 12c0-1.02.18-2.01.37-2.94L1.4 6.13A11.39 11.39 0 0 0 .2 12c0 1.84.44 3.58 1.2 5.13l3.77-2.19Z"
      />
      <path
        fill="#34A853"
        d="M12 23.4c3.02 0 5.56-1 7.41-2.71l-3.69-2.86c-1.01.68-2.3 1.09-3.72 1.09-3.21 0-5.94-2.14-6.83-5.02L1.4 16.09C3.35 19.96 7.36 23.4 12 23.4Z"
      />
    </svg>
  );
}

export default function DesainRegistrasi({ activeKategori }: { activeKategori?: string } = {}) {
  const judulHero = entriDari("1161:3266");
  const hurufNeofest = HURUF_IDS.map(entriDari);
  const subHero = entriDari("1161:3265");

  const judulEkosistem = entriDari("1161:3302");
  const subEkosistem = entriDari("1161:3303");

  const judulBakat = entriDari("1161:3313");
  const subBakat = entriDari("1161:3314");

  const judulCara = entriDari("1161:3324");
  const subCara = entriDari("1161:3325");
  const ajakanGoogle = entriDari("1161:3332");
  const google = entriDari("I1161:3333;1163:1095");

  const activeCard = KARTU.find((k) => k.slug === activeKategori);
  const activeCardTitle = activeCard ? entriDari(activeCard.ids[0]).teks : null;

  const renderKartu = (k: (typeof KARTU)[number], index: number) => {
    const isActive = activeKategori !== undefined && activeKategori === k.slug;
    const title = entriDari(k.ids[0]);
    const desc = entriDari(k.ids[1]);
    const cta = entriDari(k.ids[2]);
    return (
      <a
        key={k.slug}
        href={`/registrasi?kategori=${k.slug}`}
        aria-current={isActive ? "page" : undefined}
        data-bird-cloud={`registrasi-${k.slug}`}
        data-figma-node={k.node}
        className={`registrasi-card group rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] ${
          isActive ? "registrasi-card--active" : ""
        }`}
        style={{
          "--dx": `${(k.x / 1280) * 100}%`,
          "--dy": `${(k.y / 3840) * 100}%`,
          "--dw": `${(k.w / 1280) * 100}%`,
          "--dh": `${(k.h / 3840) * 100}%`,
        } as React.CSSProperties}
      >
        <DewBubbleCardArt slug={k.slug} index={index} />
        <span
          data-figma-node={title.id}
          className="registrasi-card-title group-hover:text-[#F3620F]"
          style={cardChildVars(title, k, 1.3)}
        >
          {title.teks}
        </span>
        <span
          data-figma-node={desc.id}
          className="registrasi-card-desc"
          style={cardChildVars(desc, k, 1.25)}
        >
          {desc.teks}
        </span>
        <span
          data-figma-node={cta.id}
          className="registrasi-card-cta group-hover:text-[#F3620F]"
          style={cardChildVars(cta, k, 1.3, { w: 150, h: 30 })}
        >
          {isActive ? "TERPILIH" : cta.teks}
        </span>
      </a>
    );
  };

  return (
    <section aria-label="Portal Registrasi NEOFEST">
      <AgendaScrollBird />
      <div className="registrasi-canvas relative z-0 isolate mb-[-18px] lg:mb-0">
        <span
          aria-hidden="true"
          className="registrasi-bird-anchor"
          data-bird-cloud="registrasi-hero"
        />
        <div className="registrasi-inner">
          {lapisanRegistrasi.map((l) => {
            const desktopLayerStyle: React.CSSProperties = {
              position: "absolute",
              left: `${(l.x / 1280) * 100}%`,
              top: `${(l.y / 3840) * 100}%`,
              width: `${(l.w / 1280) * 100}%`,
              height: `${(l.h / 3840) * 100}%`,
              zIndex: l.z,
            };
            if (l.id === "vine-1" || l.id === "vine-2") {
              return (
                <RegistrasiWindTrack
                  key={l.id}
                  id={l.id}
                  variant="vine"
                  phaseOffsetSec={l.id === "vine-2" ? -2.3 : 0}
                  dataFigmaNode={`layer:${l.id}`}
                  className="registrasi-desktop-layer"
                  style={desktopLayerStyle}
                />
              );
            }
            if (l.id === "trails") {
              return (
                <RegistrasiWindTrack
                  key={l.id}
                  id={l.id}
                  variant="trails"
                  phaseOffsetSec={-1.1}
                  dataFigmaNode={`layer:${l.id}`}
                  className="registrasi-desktop-layer"
                  style={desktopLayerStyle}
                />
              );
            }
            return (
              <Image
                unoptimized
                key={l.id}
                data-figma-node={`layer:${l.id}`}
                src={l.src}
                alt=""
                width={l.w}
                height={l.h}
                aria-hidden="true"
                preload={l.id === "latar"}
                className={`registrasi-desktop-layer ${l.id === "latar" ? "registrasi-background-layer" : ""}`}
                style={desktopLayerStyle}
              />
            );
          })}

          <RegistrasiLanternLighting />
          <RegistrasiFallingLeaves />

          <div className="relative z-20 lg:absolute lg:inset-0">
            {/* Hero */}
            <div className="registrasi-band registrasi-band-hero">
              <RegistrasiMobileLanternDecor />
              <RegistrasiHeroInteractive
                judulHero={judulHero}
                hurufNeofest={hurufNeofest}
                subHero={subHero}
                judulStyle={posVars(judulHero, { lh: 0.96 })}
                subStyle={posVars(subHero, { lh: 1.3 })}
              />
            </div>

            {/* RG-01: Ekosistem Kampus */}
            <div className="registrasi-band">
              <h2
                data-figma-node={judulEkosistem.id}
                className="registrasi-sec-title registrasi-pos"
                style={posVars(judulEkosistem, { lh: 1.25 })}
              >
                <SkyFloatTitle text={judulEkosistem.teks} />
              </h2>
              <p
                data-figma-node={subEkosistem.id}
                className="registrasi-sec-sub registrasi-pos text-[#3B6328]"
                style={posVars(subEkosistem, { lh: 1.3 })}
              >
                <SkyFloatCopy text={subEkosistem.teks} />
              </p>
              <RegistrasiWindTrack
                id="mobile-vine-1"
                variant="vine"
                className="registrasi-mobile-wind-track lg:hidden"
              />
              <div className="registrasi-cards-grid">
                {KARTU.slice(0, 4).map((k, idx) => renderKartu(k, idx))}
              </div>
            </div>

            {/* RG-02: Bakat & Kreasimu */}
            <div className="registrasi-band">
              <h2
                data-figma-node={judulBakat.id}
                className="registrasi-sec-title registrasi-pos"
                style={posVars(judulBakat, { lh: 1.25 })}
              >
                <SkyFloatTitle text={judulBakat.teks} startIndex={3} />
              </h2>
              <p
                data-figma-node={subBakat.id}
                className="registrasi-sec-sub registrasi-pos text-[#F3620F]"
                style={posVars(subBakat, { lh: 1.3 })}
              >
                <SkyFloatCopy text={subBakat.teks} />
              </p>
              <RegistrasiWindTrack
                id="mobile-vine-2"
                variant="vine"
                phaseOffsetSec={-2.3}
                className="registrasi-mobile-wind-track lg:hidden"
              />
              <div className="registrasi-cards-grid">
                {KARTU.slice(4, 8).map((k, idx) => renderKartu(k, idx + 4))}
              </div>
            </div>

            {/* RG-03: Cara Mendaftar & Masuk Google */}
            <div id="cara-mendaftar" className="registrasi-band registrasi-band-cara">
              <h2
                data-figma-node={judulCara.id}
                className="registrasi-sec-title registrasi-pos"
                style={posVars(judulCara, { lh: 1.25 })}
              >
                <SkyFloatTitle text={judulCara.teks} startIndex={2} />
              </h2>
              <p
                data-figma-node={subCara.id}
                className="registrasi-sec-sub registrasi-pos text-[#173521]"
                style={posVars(subCara, { lh: 1.3 })}
              >
                <SkyFloatCopy text={subCara.teks} />
              </p>

              <div className="registrasi-steps-grid">
                {LANGKAH_IDS.map((step, idx) => {
                  const num = entriDari(step.numId);
                  const title = entriDari(step.titleId);
                  const stepX = 143 + idx * 347;
                  return (
                    <div
                      key={step.numId}
                      className="registrasi-step-card"
                    >
                      <div
                        aria-hidden="true"
                        className="registrasi-step-daun pointer-events-none"
                        data-bird-cloud={`registrasi-step-${idx + 1}`}
                        style={{
                          "--sx": `${(stepX / 1280) * 100}%`,
                        } as React.CSSProperties}
                      >
                        <DewBubbleStepArt index={idx} />
                        <span className="registrasi-step-badge-circle" />
                      </div>
                      <span
                        data-figma-node={num.id}
                        className="registrasi-step-num"
                        style={posVars(num, { h: 28, lh: 1.3 })}
                      >
                        {num.teks}
                      </span>
                      <span
                        data-figma-node={title.id}
                        className="registrasi-step-title"
                        style={posVars(title, { lh: 1.3 })}
                      >
                        {title.teks}
                      </span>
                    </div>
                  );
                })}
              </div>

              {activeCardTitle ? (
                <p role="status" className="registrasi-active-banner">
                  Kategori dipilih: {activeCardTitle}. Lanjutkan masuk dengan Google.
                </p>
              ) : null}

              <p
                data-figma-node={ajakanGoogle.id}
                className="registrasi-google-prompt registrasi-pos"
                style={posVars(ajakanGoogle, { lh: 1.3 })}
              >
                <SkyFloatCopy text={ajakanGoogle.teks} withShadow={false} />
              </p>

              <Link
                href="/login"
                data-figma-node={google.id}
                aria-label="Masuk dengan Google"
                className="registrasi-google-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
              >
                <GoogleGlyph />
                <span className="registrasi-google-text">{google.teks}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
