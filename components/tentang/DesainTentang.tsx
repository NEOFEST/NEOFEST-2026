import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

import { lapisanTentang } from "@/content/tentang-lapis";
import { teksTentang } from "@/content/tentang-teks";

const NAVBAR_TAUTAN: Record<string, string> = {
  "645:2837": "/",
  "645:2839": "/program",
  "645:2841": "/agenda",
  "645:2843": "/tentang",
  "645:2845": "/registrasi",
  "645:2848": "/presensi",
};

const CTA_TAUTAN: Record<string, string> = {
  "I645:2890;514:227": "/program",
  "I645:2891;514:237": "/presensi",
};

// Navbar & footer lama kini diganti komponen dari branch dev.
const SKIP = new Set([
  "645:2832", "645:2834", "645:2837", "645:2839", "645:2841", "645:2843", "645:2845", "645:2848",
  "645:2809", "645:2812", "I645:2813;253:174", "I645:2814;253:188",
  "645:2820", "645:2822", "645:2823",
]);

const H1 = new Set(["645:2854"]);
const H2 = new Set(["645:2859", "645:2862", "645:2874", "645:2888"]);

function styleEntri(e: (typeof teksTentang)[number]): React.CSSProperties {
  const FONT_FAMILI: Record<string, string> = {
    PAGKAKI: "var(--font-pagkaki), sans-serif",
    "Averia Libre": "var(--font-averia), sans-serif",
    Kreon: "var(--font-kreon), serif",
    "Cinzel Decorative": "var(--font-cinzel), serif",
    "JetBrains Mono": "var(--font-jetbrains), monospace",
    Texturina: "var(--font-texturina), serif",
  };

  const gaya: React.CSSProperties = {
    left: `${(e.x / 1280) * 100}%`,
    top: `${(e.y / 3595) * 100}%`,
    width: `${(e.w / 1280) * 100}%`,
    height: `${(e.h / 3595) * 100}%`,
    fontSize: `min(${(e.fs / 1280) * 100}vw, ${e.fs}px)`,
    color: e.color,
    ...(e.teks.includes("\n") ? { whiteSpace: "pre-line" } : {}),
  };

  if (FONT_FAMILI[e.ff]) {
    gaya.fontFamily = FONT_FAMILI[e.ff];
  }

  return gaya;
}

export default function DesainTentang() {
  return (
    <section aria-label="Tentang NEOFEST — gua eksplorasi, kreasi, dan perayaan">
      <div className="relative mx-auto w-full max-w-[1280px] aspect-[1280/3595] overflow-hidden">
        {lapisanTentang.map((l) => (
          <Image
            key={l.id}
            data-figma-node={`layer:${l.id}`}
            src={l.src}
            alt=""
            width={l.w}
            height={l.h}
            aria-hidden
            sizes="100vw"
            {...(l.id === "gua" && { priority: true })}
            style={{
              position: "absolute",
              left: `${(l.x / 1280) * 100}%`,
              top: `${(l.y / 3595) * 100}%`,
              width: `${(l.w / 1280) * 100}%`,
              height: `${(l.h / 3595) * 100}%`,
              zIndex: l.z,
            }}
          />
        ))}
        <div className="absolute inset-x-0 top-0 z-40">
          <Navbar />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-40">
          <Footer />
        </div>
        <div className="absolute inset-0" style={{ zIndex: 20 }}>
          {teksTentang.map((e) => {
            if (SKIP.has(e.id)) {
              return null;
            }

            if (NAVBAR_TAUTAN[e.id]) {
              return (
                <Link
                  key={e.id}
                  data-figma-node={e.id}
                  href={NAVBAR_TAUTAN[e.id]}
                  className="absolute inline-flex items-center justify-center text-center leading-none transition-colors hover:opacity-80"
                  style={styleEntri(e)}
                >
                  {e.teks}
                </Link>
              );
            }

            if (CTA_TAUTAN[e.id]) {
              return (
                <Link
                  key={e.id}
                  data-figma-node={e.id}
                  href={CTA_TAUTAN[e.id]}
                  className="absolute inline-flex items-center justify-center rounded-full border-0 px-6 py-2 text-center font-bold transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2"
                  style={styleEntri(e)}
                >
                  {e.teks}
                </Link>
              );
            }

            const Tag = H1.has(e.id) ? "h1" : H2.has(e.id) ? "h2" : "p";
            return (
              <Tag
                key={e.id}
                data-figma-node={e.id}
                className={`absolute text-center leading-relaxed ${
                  H1.has(e.id) || H2.has(e.id) ? "font-bold" : ""
                }`}
                style={styleEntri(e)}
              >
                {e.teks}
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
