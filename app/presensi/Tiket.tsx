"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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
        <article className={`ps-tiket ps-tiket--${w.nama}`} aria-labelledby="ps-tiket-judul">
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
    </div>
  );
}
