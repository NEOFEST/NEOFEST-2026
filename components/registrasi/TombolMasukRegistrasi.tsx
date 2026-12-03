"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buatClientBrowser } from "@/lib/supabase/client";
import { supabaseTerkonfigurasi } from "@/lib/supabase/konfigurasi";

function GoogleGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="registrasi-google-icon h-6 w-6 shrink-0 drop-shadow-[0_0_5px_rgba(0,0,0,0.28)]"
    >
      <path
        fill="#EA4335"
        d="M12 5.04c1.66 0 3.16.57 4.34 1.7l3.24-3.24C17.6 1.66 15.02.6 12 .6 7.36.6 3.35 3.26 1.4 7.13l3.77 2.93C6.06 7.18 8.79 5.04 12 5.04Z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.44a5.51 5.51 0 0 1-2.39 3.62l3.69 2.86c2.16-1.99 3.75-4.92 3.75-8.67Z"
      />
      <path
        fill="#FBBC05"
        d="M5.17 14.94A6.97 6.97 0 0 1 4.8 12c0-1.02.18-2.01.37-2.94L1.4 6.13A11.39 11.39 0 0 0 .2 12c0 1.84.44 3.58 1.2 5.13l3.77-2.19Z"
      />
      <path
        fill="#34A853"
        d="M12 23.4c3.02 0 5.56-1 7.41-2.71l-3.69-2.86c-1.01.68-2.3 1.09-3.72 1.09-3.21 0-5.94-2.14-6.83-5.02L1.4 16.09C3.35 19.96 7.36 23.4 12 23.4Z"
      />
    </svg>
  );
}

export default function TombolMasukRegistrasi({
  figmaNodeId,
  teksDefault,
}: {
  figmaNodeId: string;
  teksDefault: string;
}) {
  const [sudahMasuk, setSudahMasuk] = useState(false);

  useEffect(() => {
    if (!supabaseTerkonfigurasi()) return;

    let aktif = true;
    const supabase = buatClientBrowser();

    async function cekSesi() {
      const { data } = await supabase.auth.getUser();
      if (aktif) setSudahMasuk(Boolean(data.user));
    }

    void cekSesi();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (aktif) setSudahMasuk(Boolean(session?.user));
    });

    function saatTampilKembali(event: PageTransitionEvent) {
      if (event.persisted) {
        void cekSesi();
      }
    }
    window.addEventListener("pageshow", saatTampilKembali);

    return () => {
      aktif = false;
      subscription.unsubscribe();
      window.removeEventListener("pageshow", saatTampilKembali);
    };
  }, []);

  if (sudahMasuk) {
    return (
      <Link
        href="/akun"
        data-figma-node={figmaNodeId}
        aria-label="Buka Akun"
        className="registrasi-google-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
      >
        <span className="registrasi-google-text">BUKA AKUN</span>
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      data-figma-node={figmaNodeId}
      aria-label="Masuk dengan Google"
      className="registrasi-google-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084973] focus-visible:ring-offset-2"
    >
      <GoogleGlyph />
      <span className="registrasi-google-text">{teksDefault}</span>
    </Link>
  );
}
