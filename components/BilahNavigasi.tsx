"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import KupuKecil from "./KupuKecil";
import "./layar-muat.css";

// Bilah progres tipis di atas layar saat pindah halaman: mulai ketika tautan
// internal diklik, merayap mendekati 90%, lalu penuh begitu halaman baru tampil.

const BATAS_MS = 8000;

export default function BilahNavigasi() {
  const pathname = usePathname();
  const cari = useSearchParams();
  const kunci = `${pathname}?${cari.toString()}`;

  const [persen, setPersen] = useState<number | null>(null);
  const [pudar, setPudar] = useState(false);
  const aktif = useRef(false);
  const rayap = useRef(0);
  const timer = useRef<number[]>([]);

  const bersihkan = useCallback(() => {
    clearInterval(rayap.current);
    timer.current.forEach(clearTimeout);
    timer.current = [];
  }, []);

  const tuntas = useCallback(() => {
    if (!aktif.current) return;
    aktif.current = false;
    bersihkan();
    setPersen(100);
    timer.current.push(window.setTimeout(() => setPudar(true), 250));
    timer.current.push(
      window.setTimeout(() => {
        setPersen(null);
        setPudar(false);
      }, 550),
    );
  }, [bersihkan]);

  const mulai = useCallback(() => {
    bersihkan();
    aktif.current = true;
    setPudar(false);
    setPersen(8);
    rayap.current = window.setInterval(() => {
      setPersen((p) => (p === null ? p : p + (90 - p) * 0.12));
    }, 200);
    timer.current.push(window.setTimeout(tuntas, BATAS_MS));
  }, [bersihkan, tuntas]);

  // Klik tautan internal → mulai.
  useEffect(() => {
    const klik = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      const tujuan = new URL(a.href, location.href);
      if (tujuan.origin !== location.origin) return;
      if (tujuan.pathname === location.pathname && tujuan.search === location.search) return;
      mulai();
    };
    document.addEventListener("click", klik, true);
    return () => {
      document.removeEventListener("click", klik, true);
      bersihkan();
    };
  }, [mulai, bersihkan]);

  // Halaman baru sudah tampil → penuh.
  useEffect(() => {
    tuntas();
  }, [kunci, tuntas]);

  if (persen === null) return null;

  return (
    <div className={`bn${pudar ? " bn--selesai" : ""}`} aria-hidden="true">
      <div className="bn-isi" style={{ width: `${persen}%` }}>
        <KupuKecil className="bn-kupu" />
      </div>
    </div>
  );
}
