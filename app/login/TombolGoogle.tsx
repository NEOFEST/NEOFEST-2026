"use client";

import { useState } from "react";
import { buatClientBrowser } from "@/lib/supabase/client";

export default function TombolGoogle({ next }: { next?: string }) {
  const [memuat, setMemuat] = useState(false);

  async function masuk() {
    setMemuat(true);
    const callback = new URL("/auth/callback", window.location.origin);
    if (next) callback.searchParams.set("next", next);

    await buatClientBrowser().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback.toString() },
    });
  }

  return (
    <button
      type="button"
      onClick={masuk}
      disabled={memuat}
      className="rounded border border-garis px-4 py-3 font-bold disabled:opacity-60"
    >
      {memuat ? "Mengalihkan…" : "Masuk dengan Google"}
    </button>
  );
}
