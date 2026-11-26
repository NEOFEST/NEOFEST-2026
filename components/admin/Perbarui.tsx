"use client";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { TOMBOL_GARIS } from "./gaya";

/** Memuat ulang data server tiap `detik` detik dan lewat tombol. */
export default function Perbarui({ detik = 60 }: { detik?: number }) {
  const router = useRouter();
  const [memuat, mulai] = useTransition();

  useEffect(() => {
    const id = setInterval(() => mulai(() => router.refresh()), detik * 1000);
    return () => clearInterval(id);
  }, [router, detik]);

  return (
    <button
      type="button"
      onClick={() => mulai(() => router.refresh())}
      disabled={memuat}
      className={`${TOMBOL_GARIS} print:hidden`}
    >
      <span aria-hidden="true" className={memuat ? "inline-block animate-spin motion-reduce:animate-none" : ""}>
        ↻
      </span>
      {memuat ? "Memperbarui…" : "Perbarui"}
    </button>
  );
}
