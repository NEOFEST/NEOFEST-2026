"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { labelPekan } from "@/lib/presensi/hari";
import type { Akun, Kehadiran, Profil } from "@/lib/presensi/sumber";
import LatarHutan from "./LatarHutan";

// Figma: "Neofest Presence Page - Tiket/Pass Digital" (Mahasiswa ITERA / Umum),
// desktop dan HP. Ditunjukkan ke panitia di titik presensi (PS-04).

const WARNA = {
  mahasiswa: { nama: "oranye", qr: "#F3620F", tag: "Civitas ITERA", kategori: "Civitas Akademika ITERA" },
  // Dosen/tendik juga civitas ITERA: desain oranye yang sama, label kategori sendiri.
  dosen: { nama: "oranye", qr: "#F3620F", tag: "Civitas ITERA", kategori: "Dosen/Tendik ITERA" },
  umum: { nama: "biru", qr: "#084973", tag: "Umum", kategori: "Umum" },
} as const;

/** Konfeti sekali saat tiket muncul. Posisi/warna dari indeks (tanpa acak) supaya stabil. */
const KONFETI = Array.from({ length: 22 }, (_, i) => ({
  kiri: (i * 41 + 7) % 100,
  tunda: ((i * 13) % 9) * 0.07,
  durasi: 1.6 + ((i * 7) % 5) * 0.18,
  geser: ((i * 29) % 60) - 30,
  putar: ((i * 53) % 4) * 180 + 200,
  warna: ["#ffc20a", "#f3620f", "#084973", "#3086ff", "#ffffff"][i % 5],
  bulat: i % 3 === 0,
}));

/** Kecilkan teks panjang (mis. email kampus) agar tetap satu baris seperti Figma. */
function skalaTeks(teks: string, muat: number) {
  return Math.min(1, muat / Math.max(teks.length, 1));
}

export default function Tiket({
  akun,
  profil,
  kehadiran,
}: {
  akun: Akun;
  profil: Profil;
  kehadiran: Kehadiran;
}) {
  const w = WARNA[profil.kategori];
  const label = labelPekan(kehadiran.hari);
  const [qr, setQr] = useState("");
  const [konfeti, setKonfeti] = useState(true);
  const tiket = useRef<HTMLElement>(null);

  // Konfeti hanya sekali, lalu dibuang dari halaman.
  useEffect(() => {
    const t = setTimeout(() => setKonfeti(false), 3200);
    return () => clearTimeout(t);
  }, []);

  // Desktop: karcis sedikit miring mengikuti mouse (hanya transform, ringan).
  function miring(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ps-miring-x", `${(-y * 8).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ps-miring-y", `${(x * 10).toFixed(2)}deg`);
  }
  function lurus(e: React.PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty("--ps-miring-x", "0deg");
    e.currentTarget.style.setProperty("--ps-miring-y", "0deg");
  }
  // HP: diketuk = karcis bergoyang gembira.
  function goyang(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === "mouse") return;
    const el = tiket.current;
    if (!el) return;
    el.classList.remove("ps-tiket--goyang");
    void el.offsetWidth;
    el.classList.add("ps-tiket--goyang");
  }

  useEffect(() => {
    let batal = false;
    // Dimuat hanya di layar tiket supaya halaman login tetap ringan.
    import("qrcode").then(({ default: QRCode }) =>
      QRCode.toString(kehadiran.kode, {
        type: "svg",
        margin: 0,
        errorCorrectionLevel: "M",
        color: { dark: w.qr, light: "#0000" },
      }).then((svg) => {
        if (!batal) setQr(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
      }),
    );
    return () => {
      batal = true;
    };
  }, [kehadiran.kode, w.qr]);

  return (
    <div className="ps-layar ps-layar--tiket">
      <LatarHutan />
      <main className="ps-tiket-isi">
        <article
          ref={tiket}
          className={`ps-tiket ps-tiket--${w.nama}`}
          aria-labelledby="ps-tiket-judul"
          onPointerMove={miring}
          onPointerLeave={lurus}
          onPointerUp={goyang}
        >
          <h1 id="ps-tiket-judul" className="ps-sr">
            Tiket presensi NEOFEST 2026, {label.lengkap}
          </h1>
          <Image className="ps-tiket-latar ps-desktop" src={`/presensi/tiket-desktop-${w.nama}.svg`} alt="" width={504} height={527} priority />
          <Image className="ps-tiket-latar ps-hp" src={`/presensi/tiket-hp-${w.nama}.svg`} alt="" width={330} height={589} priority />

          {/* Potongan sobekan, terbalik 180° seperti di Figma. Isinya sama dengan bawah. */}
          <div className="ps-sobekan" aria-hidden="true">
            <p className="ps-sobekan-pekan">{label.pekan}</p>
            <div className="ps-sobekan-tag">
              <span>{label.hariKe}</span>
              <span>{w.tag}</span>
            </div>
          </div>

          <Image className="ps-garis ps-desktop" src={`/presensi/garis-desktop-${w.nama}.svg`} alt="" width={385} height={4} />
          <Image className="ps-garis ps-hp" src={`/presensi/garis-hp-${w.nama}.svg`} alt="" width={259} height={4} />

          <div className="ps-qr">
            {qr && (
              // QR dibuat di browser sebagai data URL; next/image tidak perlu mengoptimasinya.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt="Kode QR tiket presensi" width={138} height={138} />
            )}
          </div>

          <div className="ps-tiket-logo" aria-hidden="true">
            <Image src="/presensi/logo-neofest.webp" alt="" width={64} height={64} />
            <span>
              <span className="ps-tiket-logo-nama">NEOFEST</span>
              <span className="ps-tiket-logo-sub">KM ITERA 2026</span>
            </span>
          </div>

          <p className="ps-kotak-hari">{label.lengkap}</p>

          <dl className="ps-data">
            <div>
              <dt>Nama</dt>
              <dd className="ps-data-nama" style={{ "--ps-skala": skalaTeks(akun.nama, 22) } as React.CSSProperties}>
                {akun.nama}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd style={{ "--ps-skala": skalaTeks(akun.email, 26) } as React.CSSProperties}>{akun.email}</dd>
            </div>
            <div>
              <dt>Kategori</dt>
              <dd className="ps-data-kategori">{w.kategori}</dd>
            </div>
          </dl>
        </article>
      </main>

      {konfeti && (
        <div className="ps-konfeti" aria-hidden="true">
          {KONFETI.map((k, i) => (
            <span
              key={i}
              className={k.bulat ? "ps-konfeti-bulat" : undefined}
              style={
                {
                  left: `${k.kiri}%`,
                  background: k.warna,
                  animationDelay: `${0.35 + k.tunda}s`,
                  animationDuration: `${k.durasi}s`,
                  "--ps-geser": `${k.geser}vw`,
                  "--ps-putar": `${k.putar}deg`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
