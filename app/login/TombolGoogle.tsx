"use client";

import { useEffect, useState } from "react";
import { buatClientBrowser } from "@/lib/supabase/client";
import { supabaseTerkonfigurasi, tujuanAman } from "@/lib/supabase/konfigurasi";

export default function TombolGoogle({ next }: { next?: string }) {
  const [memuat, setMemuat] = useState(false);
  const [sudahMasuk, setSudahMasuk] = useState(false);
  const [galat, setGalat] = useState("");

  useEffect(() => {
    if (!supabaseTerkonfigurasi()) return;

    let aktif = true;
    const supabase = buatClientBrowser();
    const tujuan = tujuanAman(next, "/akun");

    async function cekSesi() {
      const { data } = await supabase.auth.getUser();
      if (aktif && data.user) {
        setSudahMasuk(true);
        window.location.replace(tujuan);
      }
    }

    void cekSesi();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (aktif && session?.user) {
        setSudahMasuk(true);
        window.location.replace(tujuan);
      }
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
  }, [next]);

  async function masuk() {
    if (!supabaseTerkonfigurasi()) {
      setGalat("Login Google belum dikonfigurasi.");
      return;
    }

    setMemuat(true);
    setGalat("");

    try {
      const callback = new URL("/auth/callback", window.location.origin);
      const tujuan = tujuanAman(next, "");
      if (tujuan) callback.searchParams.set("next", tujuan);

      const { error } = await buatClientBrowser().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: callback.toString() },
      });

      if (error) {
        console.error("Galat memulai login Google:", error);
        setGalat("Login Google gagal. Coba lagi.");
        setMemuat(false);
      }
    } catch (error) {
      console.error("Galat memulai login Google:", error);
      setGalat("Login Google gagal. Coba lagi.");
      setMemuat(false);
    }
  }

  if (sudahMasuk) {
    return (
      <p role="status" className="font-bold">
        Sudah masuk. Mengalihkan…
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={masuk}
        disabled={memuat}
        className="rounded border border-garis px-4 py-3 font-bold disabled:opacity-60"
      >
        {memuat ? "Mengalihkan…" : "Masuk dengan Google"}
      </button>
      {galat && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {galat}
        </p>
      )}
    </div>
  );
}
