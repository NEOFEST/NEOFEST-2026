"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import KupuKecil from "./KupuKecil";
import "./layar-muat.css";

// Layar muat saat website pertama kali dibuka (muat penuh / refresh).
// Progres = gabungan waktu dan sumber daya nyata (gambar + font yang sudah
// termuat); mencapai 100% tepat saat halaman selesai dimuat, lalu memudar.
// Selalu tampil saat buka/refresh (minimal ±1,2 detik), lebih lama bila
// internet lambat.

const HURUF = "NEOFEST".split("");
const WARNA = ["#f3620f", "#084973", "#ffc20a", "#f3620f", "#084973", "#ffc20a", "#f3620f"];
const BATAS_MS = 8000; // jaga-jaga: jangan pernah menutupi halaman lebih lama dari ini
const MIN_MS = 1200; // tampil minimal ±1,2 detik setiap buka/refresh supaya animasinya terlihat

type Tahap = "muat" | "selesai" | "hilang";

/** Perbandingan gambar (yang tidak lazy) dan font yang sudah selesai dimuat, 0..1. */
function sumberSiap(): number {
  const gambar = [...document.images].filter((g) => g.loading !== "lazy");
  const siap = gambar.filter((g) => g.complete).length + (document.fonts?.status === "loaded" ? 1 : 0);
  return siap / (gambar.length + 1);
}

export default function LayarMuat() {
  // null = sebelum JavaScript siap: bar merayap lewat animasi CSS saja.
  const [persen, setPersen] = useState<number | null>(null);
  const [tahap, setTahap] = useState<Tahap>("muat");
  const isiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mode pratinjau (hanya saat development): ?pratinjau=muat → layar muat
    // tidak pernah ditutup dan bar terus mengulang dari kosong ke penuh.
    const pratinjau =
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).get("pratinjau") === "muat";

    // Lanjutkan dari posisi rayapan CSS saat ini supaya bar tidak mundur.
    const isi = isiRef.current;
    const lebarJalur = isi?.parentElement?.clientWidth || 1;
    let nilai = isi ? Math.min(90, (isi.getBoundingClientRect().width / lebarJalur) * 100) : 0;
    let mulai = performance.now();
    let siap = false; // halaman sudah selesai dimuat
    let selesai = false;
    let raf = 0;
    const timer: number[] = [];

    const tutup = () => {
      if (selesai) return;
      selesai = true;
      cancelAnimationFrame(raf);
      setPersen(100);
      timer.push(window.setTimeout(() => setTahap("selesai"), 300));
      timer.push(window.setTimeout(() => setTahap("hilang"), 300 + 450));
    };

    const langkah = () => {
      if (selesai) return;
      const sekarang = performance.now();
      const detik = (sekarang - mulai) / 1000;
      let target: number;
      if (siap && sekarang >= MIN_MS) {
        target = 100; // halaman siap: isi sampai penuh dengan mulus
      } else {
        const merayap = 92 * (1 - Math.exp(-detik / (pratinjau ? 1.2 : 2.5)));
        const nyata = pratinjau ? 0 : 10 + 85 * sumberSiap();
        target = Math.min(95, Math.max(merayap, Math.min(nyata, merayap + 30)));
      }
      nilai = Math.max(nilai, nilai + (target - nilai) * (target === 100 ? 0.15 : 0.12));
      if (target === 100 && nilai > 99.4) nilai = 100;
      setPersen((lama) => (lama === Math.round(nilai) ? lama : Math.round(nilai)));

      if (nilai >= 100) {
        if (!pratinjau) return tutup();
        // Pratinjau: tahan sebentar di 100%, lalu ulang dari kosong.
        timer.push(
          window.setTimeout(() => {
            nilai = 0;
            mulai = performance.now();
            siap = false;
            timer.push(window.setTimeout(() => (siap = true), 3500));
            raf = requestAnimationFrame(langkah);
          }, 900),
        );
        return;
      }
      raf = requestAnimationFrame(langkah);
    };
    raf = requestAnimationFrame(langkah);

    const tandaiSiap = () => {
      siap = true;
    };
    if (pratinjau) timer.push(window.setTimeout(tandaiSiap, 3500));
    else {
      if (document.readyState === "complete") tandaiSiap();
      else window.addEventListener("load", tandaiSiap, { once: true });
      timer.push(window.setTimeout(tutup, BATAS_MS));
    }

    return () => {
      cancelAnimationFrame(raf);
      timer.forEach(clearTimeout);
      window.removeEventListener("load", tandaiSiap);
    };
  }, []);

  if (tahap === "hilang") return null;

  return (
    <div className={`lm${tahap === "selesai" ? " lm--selesai" : ""}`}>
      <div className="lm-awan lm-awan--1" aria-hidden="true" />
      <div className="lm-awan lm-awan--2" aria-hidden="true" />
      <div className="lm-awan lm-awan--3" aria-hidden="true" />
      <div className="lm-kilau" aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>

      <div className="lm-tengah">
        <div className="lm-logo" aria-hidden="true">
          <Image src="/presensi/logo-neofest.webp" alt="" width={104} height={104} priority />
          <span className="lm-bayang" />
        </div>
        <p className="lm-nama" aria-hidden="true">
          {HURUF.map((h, i) => (
            <span key={i} style={{ color: WARNA[i], "--i": i } as React.CSSProperties}>
              {h}
            </span>
          ))}
        </p>
        <p className="lm-tagline">Explore • Create • Celebrate</p>

        <div
          className="lm-bar"
          role="progressbar"
          aria-label="Memuat NEOFEST 2026"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={persen ?? 0}
        >
          <div
            ref={isiRef}
            className={`lm-bar-isi${persen === null ? " lm-bar-isi--awal" : ""}`}
            style={persen === null ? undefined : { width: `${persen}%` }}
          >
            <KupuKecil className="lm-kupu" />
          </div>
        </div>
        <p className="lm-persen" aria-hidden="true">
          {persen === null ? "Memuat" : `${persen}%`}
          <span className="lm-ket"> · Menyiapkan petualangan</span>
          <span className="lm-titik">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </div>
  );
}
