import Image from "next/image";
import Link from "next/link";

import { lapisanRegistrasi } from "@/content/registrasi-lapis";
import { teksRegistrasi } from "@/content/registrasi-teks";

// Frame Figma terbaru: 1161:1309 "Desktop - Halaman Registrasi" (Fix UI/UX).
const KARTU = [
  { slug: "expo-program-studi", x: 116, y: 970, w: 500, h: 222, node: "1161:3308", ids: ["I1161:3308;1048:1166", "I1161:3308;1048:1167", "I1161:3308;1048:1168"] },
  { slug: "expo-ukm", x: 664, y: 970, w: 500, h: 222, node: "1161:3309", ids: ["I1161:3309;1048:1166", "I1161:3309;1048:1167", "I1161:3309;1048:1168"] },
  { slug: "expo-komunitas", x: 116, y: 1235, w: 500, h: 222, node: "1161:3310", ids: ["I1161:3310;1048:1166", "I1161:3310;1048:1167", "I1161:3310;1048:1168"] },
  { slug: "tenant-iibfe", x: 664, y: 1235, w: 500, h: 222, node: "1161:3311", ids: ["I1161:3311;1048:1166", "I1161:3311;1048:1167", "I1161:3311;1048:1168"] },
  { slug: "itgt", x: 116, y: 1970, w: 500, h: 222, node: "1161:3319", ids: ["I1161:3319;1048:1166", "I1161:3319;1048:1167", "I1161:3319;1048:1168"] },
  { slug: "small-stage", x: 664, y: 1970, w: 500, h: 222, node: "1161:3320", ids: ["I1161:3320;1048:1166", "I1161:3320;1048:1167", "I1161:3320;1048:1168"] },
  { slug: "mimbar-seni", x: 116, y: 2235, w: 500, h: 222, node: "1161:3321", ids: ["I1161:3321;1048:1166", "I1161:3321;1048:1167", "I1161:3321;1048:1168"] },
  { slug: "workshop", x: 664, y: 2235, w: 500, h: 222, node: "1161:3322", ids: ["I1161:3322;1048:1166", "I1161:3322;1048:1167", "I1161:3322;1048:1168"] },
];

const SKIP = new Set(KARTU.flatMap((k) => k.ids));

const BOLD = new Set([
  "1161:3265", "1161:3302", "1161:3303", "1161:3313", "1161:3314",
  "1161:3324", "1161:3325", "1161:3332",
  ...KARTU.flatMap((k) => [k.ids[0], k.ids[2]]),
]);

const JUDUL = "1161:3266";

// Navbar dan footer di dalam frame Figma dirender sebagai tautan nyata.
const CHROME_TEKS = [
  { id: "1161:3281", href: "/" },
  { id: "1161:3283", href: "/" },
  { id: "1161:3286", href: "/" },
  { id: "1161:3288", href: "/program" },
  { id: "1161:3290", href: "/agenda" },
  { id: "1161:3292", href: "/tentang" },
  { id: "1161:3294", href: "/registrasi" },
  { id: "1161:3297", href: "/presensi" },
  { id: "1161:3353", href: "/" },
  { id: "1161:3355", href: "/" },
  { id: "1161:3356", href: "/" },
  { id: "1161:3342", href: "mailto:example@mail.com" },
  { id: "I1161:3346;253:174", href: "https://instagram.com/" },
  { id: "1161:3345", href: "/" },
  { id: "I1161:3347;253:188", href: "tel:+628123456789" },
] as const;

const FONT_FAMILI: Record<string, string> = {
  PAGKAKI: "var(--font-pagkaki), sans-serif",
  "Averia Libre": "var(--font-averia), sans-serif",
  Cinzel: "var(--font-cinzel), serif",
  "Cinzel Decorative": "var(--font-cinzel), serif",
  "JetBrains Mono": "var(--font-jetbrains), monospace",
  "Luckiest Guy": '"Luckiest Guy", cursive',
};

function fontFamili(ff: string) {
  return FONT_FAMILI[ff] ?? FONT_FAMILI["Averia Libre"];
}

// vw murni: pada viewport 1280px nilainya persis fs px Figma; lebih lebar
// maka teks ikut naik bersama kanvas penuh viewport.
function fontSize(fs: number) {
  return `${(fs / 1280) * 100}vw`;
}

function styleEntri(e: (typeof teksRegistrasi)[number]): React.CSSProperties {
  return {
    left: `${(e.x / 1280) * 100}%`,
    top: `${(e.y / 3840) * 100}%`,
    width: `${(e.w / 1280) * 100}%`,
    height: `${(e.h / 3840) * 100}%`,
    fontSize: fontSize(e.fs),
    color: e.color,
    fontFamily: fontFamili(e.ff),
    ...(e.teks.includes("\n") ? { whiteSpace: "pre-line" } : {}),
    ...(BOLD.has(e.id) ? { fontWeight: 700 } : {}),
  };
}

function styleKartu(e: (typeof teksRegistrasi)[number], k: (typeof KARTU)[number]): React.CSSProperties {
  return {
    left: `${((e.x - k.x) / k.w) * 100}%`,
    top: `${((e.y - k.y) / k.h) * 100}%`,
    width: `${(e.w / k.w) * 100}%`,
    height: `${(e.h / k.h) * 100}%`,
    fontSize: fontSize(e.fs),
    color: e.color,
    fontFamily: fontFamili(e.ff),
    ...(e.teks.includes("\n") ? { whiteSpace: "pre-line" } : {}),
    ...(BOLD.has(e.id) ? { fontWeight: 700 } : {}),
  };
}

export default function DesainRegistrasi() {
  const chrome = CHROME_TEKS.map((c) => ({ ...c, e: teksRegistrasi.find((t) => t.id === c.id) }))
    .filter((c) => c.e) as Array<(typeof CHROME_TEKS)[number] & { e: (typeof teksRegistrasi)[number] }>;

  return (
    <section aria-label="Portal Registrasi NEOFEST">
      <div className="relative mx-[calc(50%-50vw)] w-screen aspect-[1280/3840] overflow-hidden">
        {lapisanRegistrasi.map((l) => (
          <Image
            key={l.id}
            data-figma-node={`layer:${l.id}`}
            src={l.src}
            alt=""
            width={l.w}
            height={l.h}
            aria-hidden
            sizes="100vw"
            style={{
              position: "absolute",
              left: `${(l.x / 1280) * 100}%`,
              top: `${(l.y / 3840) * 100}%`,
              width: `${(l.w / 1280) * 100}%`,
              height: `${(l.h / 3840) * 100}%`,
              zIndex: l.z,
            }}
          />
        ))}
        <div className="absolute inset-0" style={{ zIndex: 20 }}>
          {chrome.map(({ id, href, e }) => (
            <Link
              key={id}
              href={href}
              data-figma-node={id}
              className="absolute flex items-center text-center transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                left: `${(e.x / 1280) * 100}%`,
                top: `${(e.y / 3840) * 100}%`,
                width: `${(e.w / 1280) * 100}%`,
                height: `${(e.h / 3840) * 100}%`,
                fontSize: fontSize(e.fs),
                lineHeight: 1,
                fontFamily: fontFamili(e.ff),
                color: e.color,
                fontWeight: BOLD.has(e.id) ? 700 : undefined,
              }}
            >
              {e.teks}
            </Link>
          ))}
          {teksRegistrasi.map((e) => {
            if (SKIP.has(e.id) || chrome.some((c) => c.id === e.id)) return null;
            if (e.id === JUDUL) {
              return (
                <span key={e.id} data-figma-node={e.id} className="absolute whitespace-nowrap" style={styleEntri(e)}>
                  <span className="text-[#F3620F]">PO</span>
                  <span className="text-[#084973]">RTAL</span>{" "}
                  <span className="text-[#FFC20A]">REGI</span>
                  <span className="text-[#084973]">ST</span>
                  <span className="text-[#F3620F]">RASI</span>
                </span>
              );
            }
            return (
              <span key={e.id} data-figma-node={e.id} className="absolute" style={styleEntri(e)}>
                {e.teks}
              </span>
            );
          })}
          {KARTU.map((k) => (
            <Link
              key={k.slug}
              data-figma-node={k.node}
              href={`/registrasi?kategori=${k.slug}#cara-mendaftar`}
              className="group absolute block rounded-[24px] transition-transform duration-200 hover:-translate-y-[7px] focus-visible:-translate-y-[7px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973]"
              style={{
                left: `${(k.x / 1280) * 100}%`,
                top: `${(k.y / 3840) * 100}%`,
                width: `${(k.w / 1280) * 100}%`,
                height: `${(k.h / 3840) * 100}%`,
              }}
            >
              {k.ids.map((id, i) => {
                const e = teksRegistrasi.find((t) => t.id === id);
                if (!e) return null;
                return (
                  <span
                    key={id}
                    data-figma-node={id}
                    className={`absolute flex items-center ${i === 0 ? "group-hover:bg-[#F3620F] group-hover:text-white" : ""} ${i === 2 ? "group-hover:text-[#F3620F]" : ""}`}
                    style={styleKartu(e, k)}
                  >
                    {e.teks}
                  </span>
                );
              })}
            </Link>
          ))}
          <Link
            href="/presensi"
            data-figma-node="1161:3333"
            aria-label="Masuk dengan Google"
            className="absolute block transition-transform duration-200 hover:-translate-y-2 focus-visible:-translate-y-2"
            style={{
              left: `${(424 / 1280) * 100}%`,
              top: `${(3143 / 3840) * 100}%`,
              width: `${(432 / 1280) * 100}%`,
              height: `${(71 / 3840) * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
