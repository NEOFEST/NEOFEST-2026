import Image from "next/image";
import Link from "next/link";

import { acara } from "@/content/acara";
import { lapisanFixUi } from "@/content/fixui-lapis";
import { teksFixUi } from "@/content/fixui-teks";

const HURUF_NEOFEST = new Set([
  "633:309",
  "633:310",
  "633:311",
  "633:312",
  "633:313",
  "633:314",
  "633:315",
]);

const TOMBOL = new Set(["I633:2213;471:183", "I633:2212;451:70", "I633:2214;460:75"]);

// "MEDIA" sudah tertanam sebagai outline vektor di lapisan sponsor — jangan duplikat.
const SKIP = new Set(["633:2203"]);

const NAVBAR_TAUTAN: Record<string, string> = {
  "633:358": "/",          // Beranda
  "633:360": "/program",   // Program
  "633:362": "/agenda",    // Agenda
  "633:364": "/tentang",   // Tentang
  "633:366": "/registrasi",// Registrasi
  "633:369": "/presensi",  // [Presensi]
};

const KONTAK_FOOTER: Record<string, string> = {
  "633:326": "mailto:example@mail.com",
  "I633:330;253:174": "https://instagram.com/",
  "I633:331;253:188": "tel:+628123456789",
};

// Warna latar pill tombol dari Figma (hex langsung, presiden sama warna huruf).
const TOMBOL_WARNA: Record<string, { bg: string; color: string }> = {
  "I633:2213;471:183": { bg: "#FFC20A", color: "#0A4A74" }, // LIHAT PROGRAM
  "I633:2212;451:70": { bg: "#FFF3D6", color: "#0A4A74" }, // REGISTRASI
  "I633:2214;460:75": { bg: "#C9CAD0", color: "#0A4A74" }, // SELENGKAPNYA
};

// Warna #D8B697 terlalu pucat di atas batu.beige; paksa gelap.
const WARNA_GELAP = new Set([
  "I633:2218;464:271",
  "I633:2216;464:159",
  "I633:2217;464:216",
  "I633:2215;464:102",
]);

// Judul papan kayu terpotong; biarkan tinggi menyesuaikan teks.
const TINGGI_AUTO = new Set(["633:296", "633:301"]);

// Teks 4 batu pilar: jangan overlap judul batu.
const TINGGI_AUTO_BODY = new Set([
  "I633:2218;464:270",
  "I633:2216;464:158",
  "I633:2215;464:101",
  "I633:2217;464:215",
]);

// Warna judul papan kayu sudah ada di e.color (#C56F29); paksa inline agar menang.
const WARNA_PAPAN_KAYU = new Set(["633:296", "633:301"]);

// Deskripsi hero NEOFEST (id Figma 633:317, Kreon 20px): paksa 6 baris seperti Figma.
const DESKRIPSI_HERO = new Set(["633:317"]);

// Judul bernomor heading; sisanya paragraf.
const H2 = new Set(["633:307", "633:378", "633:2210"]);
const H3 = new Set([
  "633:296",
  "633:301",
  "I633:2218;464:271",
  "I633:2216;464:159",
  "I633:2217;464:216",
  "I633:2215;464:102",
]);

function hrefTombol(id: string) {
  if (id === "I633:2213;471:183") {
    return acara.fase === "pre-event" ? "/program" : "/presensi";
  }
  if (id === "I633:2212;451:70") {
    return "/registrasi";
  }
  return "/program";
}

function styleEntri(e: (typeof teksFixUi)[number]): React.CSSProperties {
  const FONT_FAMILI: Record<string, string> = {
    PAGKAKI: "var(--font-pagkaki), sans-serif",
    "Averia Libre": "var(--font-averia), sans-serif",
    Kreon: "var(--font-kreon), serif",
    "Cinzel Decorative": "var(--font-cinzel), serif",
    "JetBrains Mono": "var(--font-jetbrains), monospace",
  };

  const gaya: React.CSSProperties = {
    left: `${(e.x / 1280) * 100}%`,
    top: `${(e.y / 3595) * 100}%`,
    width: `${(e.w / 1280) * 100}%`,
    height: `${(e.h / 3595) * 100}%`,
    fontSize: `min(${(e.fs / 1280) * 100}vw, ${e.fs}px)`,
    color: WARNA_GELAP.has(e.id) ? "#84654F" : e.color,
    ...(e.teks.includes("\n") ? { whiteSpace: "pre-line" } : {}),
  };

  if (TINGGI_AUTO.has(e.id)) {
    gaya.height = "auto";
    gaya.lineHeight = 1.1;
  }

  if (TINGGI_AUTO_BODY.has(e.id)) {
    gaya.height = "auto";
    gaya.lineHeight = 1.2;
  }

  if (WARNA_PAPAN_KAYU.has(e.id)) {
    gaya.color = "#C56F29";
    gaya.fontWeight = 600;
    gaya.WebkitTextStroke = "0.7px #5A2E0F";
    gaya.textShadow = "0 1px 1px rgba(42, 20, 6, 0.55)";
  }

  if (DESKRIPSI_HERO.has(e.id)) {
    Object.assign(gaya, { width: "70%", lineHeight: 1.6 });
  }

  if (e.ff && FONT_FAMILI[e.ff]) {
    gaya.fontFamily = FONT_FAMILI[e.ff];
  }

  return gaya;
}

export default function DesainFixUi() {
  return (
    <section aria-label="Beranda NEOFEST — ilustrasi langit senja, gunung, dan gua">
      <div className="relative mx-auto w-full max-w-[1280px] aspect-[1280/3595] overflow-hidden">
        {lapisanFixUi.map((l) => (
          <Image
            key={l.id}
            src={l.src}
            alt=""
            width={l.w}
            height={l.h}
            aria-hidden
            sizes="100vw"
            {...(l.id === "langit" && { priority: true })}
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
        <div className="absolute inset-0" style={{ zIndex: 20 }}>
          {teksFixUi.map((e) => {
            if (SKIP.has(e.id)) {
              return null;
            }

            if (HURUF_NEOFEST.has(e.id)) {
              return (
                <span
                  key={e.id}
                  className="absolute text-center font-bold leading-none"
                  style={styleEntri(e)}
                >
                  {e.teks}
                </span>
              );
            }

            if (NAVBAR_TAUTAN[e.id]) {
              return (
                <Link
                  key={e.id}
                  href={NAVBAR_TAUTAN[e.id]}
                  className="absolute inline-flex items-center justify-center text-center leading-none transition-colors hover:opacity-80"
                  style={styleEntri(e)}
                >
                  {e.teks}
                </Link>
              );
            }

            if (KONTAK_FOOTER[e.id]) {
              return (
                <a
                  key={e.id}
                  href={KONTAK_FOOTER[e.id]}
                  className="absolute text-center leading-tight hover:underline"
                  {...(KONTAK_FOOTER[e.id].startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  style={styleEntri(e)}
                >
                  {e.teks}
                </a>
              );
            }

            if (TOMBOL.has(e.id)) {
              const warna = TOMBOL_WARNA[e.id];
              return (
                <Link
                  key={e.id}
                  href={hrefTombol(e.id)}
                  aria-label={e.teks}
                  className="absolute inline-flex items-center justify-center rounded-full border-0 px-6 py-2 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    ...styleEntri(e),
                    whiteSpace: "nowrap",
                    ...(warna ? { backgroundColor: warna.bg, color: warna.color } : {}),
                  }}
                >
                  {e.teks}
                </Link>
              );
            }

            const Tag = H2.has(e.id) ? "h2" : H3.has(e.id) ? "h3" : "p";
            return (
              <Tag
                key={e.id}
                className={`absolute text-center ${
                  H2.has(e.id) || H3.has(e.id) ? "font-bold" : ""
                } leading-relaxed`}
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
