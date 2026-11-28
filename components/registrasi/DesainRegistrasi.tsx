import Image from "next/image";
import Link from "next/link";

import { lapisanRegistrasi } from "@/content/registrasi-lapis";
import { teksRegistrasi } from "@/content/registrasi-teks";

const KARTU = [
  { slug: "expo-program-studi", x: 116, y: 970, w: 500, h: 222, ids: ["I1049:1195;1048:1165", "I1049:1195;1048:1166", "I1049:1195;1048:1167", "I1049:1195;1048:1168"] },
  { slug: "expo-ukm", x: 664, y: 970, w: 500, h: 222, ids: ["I1049:1211;1048:1165", "I1049:1211;1048:1166", "I1049:1211;1048:1167", "I1049:1211;1048:1168"] },
  { slug: "expo-komunitas", x: 116, y: 1235, w: 500, h: 222, ids: ["I1049:1227;1048:1165", "I1049:1227;1048:1166", "I1049:1227;1048:1167", "I1049:1227;1048:1168"] },
  { slug: "tenant-iibfe", x: 664, y: 1235, w: 500, h: 222, ids: ["I1049:1243;1048:1165", "I1049:1243;1048:1166", "I1049:1243;1048:1167", "I1049:1243;1048:1168"] },
  { slug: "itgt", x: 116, y: 1970, w: 500, h: 222, ids: ["I1049:1269;1048:1165", "I1049:1269;1048:1166", "I1049:1269;1048:1167", "I1049:1269;1048:1168"] },
  { slug: "small-stage", x: 664, y: 1970, w: 500, h: 222, ids: ["I1049:1285;1048:1165", "I1049:1285;1048:1166", "I1049:1285;1048:1167", "I1049:1285;1048:1168"] },
  { slug: "mimbar-seni", x: 116, y: 2235, w: 500, h: 222, ids: ["I1049:1301;1048:1165", "I1049:1301;1048:1166", "I1049:1301;1048:1167", "I1049:1301;1048:1168"] },
  { slug: "workshop", x: 664, y: 2235, w: 500, h: 222, ids: ["I1049:1317;1048:1165", "I1049:1317;1048:1166", "I1049:1317;1048:1167", "I1049:1317;1048:1168"] },
];

// 32 teks kartu (4 × 8) dirender di dalam <Link> kartu, jadi dilewati overlay global.
const SKIP = new Set(KARTU.flatMap((k) => k.ids));

const BOLD = new Set([
  "1048:1115", "1049:1189",
  "I1049:1195;1048:1167", "I1049:1211;1048:1167", "I1049:1227;1048:1167", "I1049:1243;1048:1167",
  "1049:1259", "1049:1261", "1049:1263",
  "I1049:1269;1048:1167", "I1049:1285;1048:1167", "I1049:1301;1048:1167", "I1049:1317;1048:1167",
  "1049:1333", "1049:1345",
  "I1049:1346;1049:1342", "I1049:1355;1049:1342", "I1049:1364;1049:1342",
  "1049:1376", "1049:1380",
]);

const JUDUL = "1048:1117";

const FONT_FAMILI: Record<string, string> = {
  PAGKAKI: "var(--font-pagkaki), sans-serif",
  "Averia Libre": "var(--font-averia), sans-serif",
  "Luckiest Guy": '"Luckiest Guy", cursive',
};

function fontFamili(ff: string) {
  return FONT_FAMILI[ff] ?? FONT_FAMILI["Averia Libre"];
}

function styleEntri(e: (typeof teksRegistrasi)[number]): React.CSSProperties {
  return {
    left: `${(e.x / 1280) * 100}%`,
    top: `${(e.y / 3840) * 100}%`,
    width: `${(e.w / 1280) * 100}%`,
    height: `${(e.h / 3840) * 100}%`,
    fontSize: `min(${(e.fs / 1280) * 100}vw, ${e.fs}px)`,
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
    fontSize: `min(${(e.fs / 1280) * 100}vw, ${e.fs}px)`,
    color: e.color,
    fontFamily: fontFamili(e.ff),
    ...(e.teks.includes("\n") ? { whiteSpace: "pre-line" } : {}),
    ...(BOLD.has(e.id) ? { fontWeight: 700 } : {}),
  };
}

export default function DesainRegistrasi() {
  return (
    <section aria-label="Portal Registrasi NEOFEST">
      <div className="relative mx-auto -mt-[66px] w-full max-w-[1280px] aspect-[1280/3840] overflow-hidden">
        {lapisanRegistrasi.map((l) => (
          <Image
            key={l.id}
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
          {teksRegistrasi.map((e) => {
            if (e.id === JUDUL) {
              return (
                <span key={e.id} className="absolute whitespace-nowrap" style={styleEntri(e)}>
                  <span className="text-[#F3620F]">PORT</span>
                  <span className="text-[#084973]">AL</span>{" "}
                  <span className="text-[#FFC20A]">REGI</span>
                  <span className="text-[#084973]">sTR</span>
                  <span className="text-[#F3620F]">ASI</span>
                </span>
              );
            }
            if (SKIP.has(e.id)) return null;
            return (
              <span key={e.id} className="absolute" style={styleEntri(e)}>
                {e.teks}
              </span>
            );
          })}
          {KARTU.map((k) => (
            <Link
              key={k.slug}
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
                    className={`absolute flex items-center ${i === 0 ? "group-hover:bg-[#F3620F] group-hover:text-white" : ""} ${i === 3 ? "group-hover:text-[#F3620F]" : ""}`}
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
            aria-label="Masuk dengan Google"
            className="absolute block transition-transform duration-200 hover:-translate-y-2 focus-visible:-translate-y-2"
            style={{ left: "33.125%", top: "81.85%", width: "33.75%", height: "2.21%" }}
          />
        </div>
      </div>
    </section>
  );
}
