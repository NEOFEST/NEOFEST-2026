// Client Supabase untuk komponen yang jalan di browser ("use client").
import { createBrowserClient } from "@supabase/ssr";

export function buatClientBrowser() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
