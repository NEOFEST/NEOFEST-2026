// Client Supabase untuk Server Component, Route Handler, dan Server Action.
// Sesi login disimpan di cookie, jadi client ini membaca cookie request.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";

export async function buatClientServer() {
  // Paksa render saat request: Supabase memakai Date.now() untuk cek token
  // kedaluwarsa, yang dilarang saat prerender (cacheComponents + partialPrefetching).
  await connection();
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(daftar) {
          try {
            daftar.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Component tidak boleh menulis cookie. Aman diabaikan:
            // proxy.ts yang memperbarui sesi di setiap request.
          }
        },
      },
    },
  );
}
