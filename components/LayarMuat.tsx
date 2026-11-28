"use client";

import { useEffect, useRef, useState } from "react";
import "./layar-muat.css";

// Layar muat saat website pertama kali dibuka (muat penuh / refresh).
// Progres = gabungan waktu dan sumber daya nyata (gambar + font yang sudah
// termuat); mencapai 100% tepat saat halaman selesai dimuat, lalu memudar.
// Selalu tampil saat buka/refresh (minimal ±1,2 detik), lebih lama bila
// internet lambat.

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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Mode pratinjau (hanya saat development): ?pratinjau=muat → layar muat
    // tidak pernah ditutup dan bar terus mengulang dari kosong ke penuh.
    const pratinjau =
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).get("pratinjau") === "muat";

    // Loading baru selesai setelah halaman siap dan animasi video selesai penuh.
    const video = videoRef.current;
    let nilai = 0;
    let mulai = performance.now();
    let siap = false; // halaman sudah selesai dimuat
    let animasiSelesai = false; // video sudah mencapai frame terakhir
    let selesai = false;
    let raf = 0;
    const timer: number[] = [];

    const tutup = () => {
      if (selesai) return;
      selesai = true;
      cancelAnimationFrame(raf);
      setPersen(100);
      // Mulai memudar tepat setelah frame terakhir (kilap) selesai diputar.
      timer.push(window.setTimeout(() => setTahap("selesai"), 0));
      timer.push(window.setTimeout(() => setTahap("hilang"), 100));
    };

    const langkah = () => {
      if (selesai) return;
      const sekarang = performance.now();
      const detik = (sekarang - mulai) / 1000;
      let target: number;
      if (siap && animasiSelesai && sekarang >= MIN_MS) {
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
      if (!pratinjau && animasiSelesai && performance.now() - mulai >= MIN_MS) tutup();
    };
    const tandaiAnimasiSelesai = () => {
      animasiSelesai = true;
      if (!pratinjau && siap && performance.now() - mulai >= MIN_MS) tutup();
    };
    video?.addEventListener("ended", tandaiAnimasiSelesai);
    if (pratinjau) timer.push(window.setTimeout(tandaiSiap, 3500));
    else {
      if (document.readyState === "complete") tandaiSiap();
      else window.addEventListener("load", tandaiSiap, { once: true });
      timer.push(window.setTimeout(tutup, BATAS_MS));
    }

    return () => {
      cancelAnimationFrame(raf);
      timer.forEach(clearTimeout);
      video?.removeEventListener("ended", tandaiAnimasiSelesai);
      window.removeEventListener("load", tandaiSiap);
    };
  }, []);

  if (tahap === "hilang") return null;

  return (
    <div className={`lm${tahap === "selesai" ? " lm--selesai" : ""}`}>
      <video
        ref={videoRef}
        className="lm-video"
        src="/presensi/Neofest_Logo_Motion_TRANSPARAN.webm"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-label="Memuat NEOFEST 2026"
      />
    </div>
  );
}
