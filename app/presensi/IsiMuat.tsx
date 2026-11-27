"use client";

import { Fragment, useLayoutEffect, useRef } from "react";

const SKALA_MIN = 0.6;

const kapital = (t: string) => t.replace(/(^|\s)\S/g, (h) => h.toUpperCase());

/**
 * Isi data tiket (nama/email) yang dikecilkan SECUKUPNYA agar muat satu baris
 * seperti Figma, diukur dari lebar sebenarnya (bukan perkiraan jumlah huruf).
 * Kalau di 60% ukuran pun belum muat (teks ekstrem panjang), teks boleh turun
 * ke baris berikutnya daripada makin kecil dan tidak terbaca.
 */
export default function IsiMuat({ teks, className }: { teks: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const kanvas = document.createElement("canvas").getContext("2d");
    if (!el || !kanvas) return;
    const ukur = () => {
      el.classList.remove("ps-data-bungkus");
      el.style.setProperty("--ps-skala", "1");
      const lebar = el.clientWidth;
      // Lebar alami teks satu baris di ukuran penuh, diukur dengan canvas
      // (tidak terpengaruh titik potong <wbr>). +2% untuk huruf kapital/kerning.
      const gaya = getComputedStyle(el);
      kanvas.font = `${gaya.fontWeight} ${gaya.fontSize} ${gaya.fontFamily}`;
      const isi = kanvas.measureText(gaya.textTransform === "capitalize" ? kapital(teks) : teks).width * 1.02;
      if (!lebar || isi <= lebar) return;
      const skala = Math.max(SKALA_MIN, lebar / isi);
      el.style.setProperty("--ps-skala", skala.toFixed(3));
      if (isi * skala > lebar) el.classList.add("ps-data-bungkus");
    };
    ukur();
    // Ukur ulang saat font selesai dimuat dan saat ukuran tiket berubah.
    document.fonts?.ready.then(ukur);
    const ro = new ResizeObserver(ukur);
    // Pantau kartu tiket (ukurannya hanya berubah saat layar berubah), bukan
    // induk langsung yang tingginya ikut berubah saat teks turun baris.
    ro.observe(el.closest(".ps-tiket") ?? document.documentElement);
    return () => ro.disconnect();
  }, [teks]);

  return (
    <dd ref={ref} className={className}>
      {/* Titik potong baris yang wajar untuk email: setelah "@" dan ".". */}
      {(teks.includes("@") ? teks.split(/(?<=[@.])/) : [teks]).map((bagian, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {bagian}
        </Fragment>
      ))}
    </dd>
  );
}
