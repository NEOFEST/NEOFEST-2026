import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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

const HERO_NEOFEST = new Set([
  "633:309", "633:310", "633:311", "633:312", "633:313", "633:314", "633:315",
]);

const BATU_PILAR = [
  { id: "pameran-ekosistem", node: "633:2215", label: "Pameran Ekosistem Kampus", x: 49, y: 2273, w: 240, h: 240, shadow: "-20px 20px 30px rgba(42,20,6,0.28)" },
  { id: "pameran-inovasi", node: "633:2216", label: "Pameran Inovasi & Bisnis", x: 344, y: 2247, w: 250, h: 240, shadow: "-15px 25px 30px rgba(42,20,6,0.28)" },
  { id: "panggung-karya", node: "633:2217", label: "Panggung Karya & Perayaan", x: 641, y: 2273, w: 270, h: 240, shadow: "15px 25px 30px rgba(42,20,6,0.28)" },
  { id: "wahana-interaktif", node: "633:2218", label: "Wahana Interaktif", x: 966, y: 2217, w: 250, h: 240, shadow: "15px 25px 30px rgba(42,20,6,0.28)" },
];

const TOMBOL = new Set(["I633:2213;471:183", "I633:2212;451:70", "I633:2214;460:75"]);

// "MEDIA" sudah tertanam sebagai outline vektor di lapisan sponsor — jangan duplikat.
// Navigasi & kontak lama juga di-SKIP: kini diganti oleh komponen Navbar / Footer dari branch dev.
const SKIP = new Set([
  "633:2203",
  // navbar & footer lama — kini diganti komponen dari dev
  "633:353", "633:355", "633:358", "633:360", "633:362", "633:364", "633:366", "633:369",
  "633:337", "633:339", "633:340", "633:326", "633:329",
  "I633:330;253:174", "I633:331;253:188",
]);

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

// Pemetaan kelas tombol per node Figma (nama kunci tetap).
const TOMBOL_WARNA: Record<string, string> = {
  "I633:2213;471:183":
    "bg-[#FFC20A] text-[#084973] hover:-translate-y-2", // LIHAT PROGRAM: warna tetap saat hover
  "I633:2212;451:70":
    "bg-[#FDECCF] text-[#084973] hover:-translate-y-2 hover:bg-[#084973] hover:text-[#FDECCF]", // REGISTRASI: invert saat hover
  "I633:2214;460:75":
    "bg-[linear-gradient(180deg,#999999_0%,#B3B3B3_100%)] text-[#FFC20A] hover:-translate-y-2 hover:bg-[linear-gradient(180deg,#676767_0%,#8D8A8A_100%)] hover:[&>span]:opacity-0", // SELENGKAPNYA: abu gelap + teks hilang
};
const BAYANGAN_TOMBOL =
  "shadow-[0_4px_4px_rgba(0,0,0,0.25),2px_0_4px_rgba(0,0,0,0.25),-2px_0_4px_rgba(0,0,0,0.25)]";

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
const H2 = new Set(["633:378", "633:2210"]);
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
    fontSize: `${(e.fs / 1280) * 100}vw`,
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

  if (HERO_NEOFEST.has(e.id)) {
    gaya.top = `${(135 / 3595) * 100}%`;
  }

  if (e.id === "633:307") {
    gaya.fontWeight = 400;
    gaya.color = "#084973";
  }

  return gaya;
}

export default function DesainFixUi() {
  return (
    <section aria-label="Beranda NEOFEST — ilustrasi langit senja, gunung, dan gua">
      <div className="relative mx-[calc(50%-50vw)] w-screen aspect-[1280/3595] overflow-hidden">
        {/* Kartu foto hero: latar lebih solid sesuai acuan visual. */}
        <div
          aria-hidden
          className="absolute rounded-[40px] bg-[#bfe4ee]"
          style={{
            left: `${(348 / 1280) * 100}%`,
            top: `${(373 / 3595) * 100}%`,
            width: `${(583 / 1280) * 100}%`,
            height: `${(240 / 3595) * 100}%`,
            zIndex: 2,
          }}
        />
        {lapisanFixUi.map((l) => (
          <Image
            key={l.id}
            data-figma-node={`layer:${l.id}`}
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
              ...(l.id === "papan" && {
                filter: "drop-shadow(0 14px 10px rgba(42, 20, 6, 0.35))",
              }),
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
          {teksFixUi.map((e) => {
            if (SKIP.has(e.id)) {
              return null;
            }

            if (HURUF_NEOFEST.has(e.id)) {
              return (
                <span
                  key={e.id}
                  data-figma-node={e.id}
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
                  data-figma-node={e.id}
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
                  data-figma-node={e.id}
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
              const gayaTombol = { ...styleEntri(e) };
              gayaTombol.color = undefined;
              return (
                <Link
                  key={e.id}
                  data-figma-node={e.id}
                  href={hrefTombol(e.id)}
                  aria-label={e.teks}
                  className={`absolute inline-flex items-center justify-center rounded-full border-0 px-6 py-2 font-bold ${BAYANGAN_TOMBOL} transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${warna ?? ""}`}
                  style={{ ...gayaTombol, whiteSpace: "nowrap" }}
                >
                  <span>{e.teks}</span>
                </Link>
              );
            }

            const Tag = H2.has(e.id) ? "h2" : H3.has(e.id) ? "h3" : "p";
            return (
              <Tag
                key={e.id}
                data-figma-node={e.id}
                className={`absolute text-center ${
                  H2.has(e.id) || H3.has(e.id) ? "font-bold" : ""
                } leading-relaxed`}
                style={styleEntri(e)}
              >
                {WARNA_PAPAN_KAYU.has(e.id) ? (
                  <>
                    <span aria-hidden className="mr-2 text-[#5A2E0F]">✦</span>
                    {e.teks}
                  </>
                ) : (
                  e.teks
                )}
              </Tag>
            );
          })}
          {BATU_PILAR.map((b) => (
            <Link
              key={b.id}
              data-figma-node={b.node}
              href="/program"
              aria-label={b.label}
              title={b.label}
              className="absolute rounded-[45%] transition-shadow duration-200 hover:shadow-[0_26px_40px_rgba(42,20,6,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
              style={{
                left: `${(b.x / 1280) * 100}%`,
                top: `${(b.y / 3595) * 100}%`,
                width: `${(b.w / 1280) * 100}%`,
                height: `${(b.h / 3595) * 100}%`,
                boxShadow: b.shadow,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
