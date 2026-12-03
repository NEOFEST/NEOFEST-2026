// Dipanggil dari proxy.ts: memperbarui token sesi yang kedaluwarsa
// supaya Server Component selalu melihat sesi yang valid.
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseTerkonfigurasi } from "./konfigurasi";

export async function perbaruiSesi(request: NextRequest) {
  let response = NextResponse.next({ request });

  // .env.local belum diisi: biarkan situs tetap jalan tanpa fitur login.
  if (!supabaseTerkonfigurasi()) return response;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(daftar) {
          daftar.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          daftar.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Jangan taruh kode lain di antara createServerClient dan getClaims().
  await supabase.auth.getClaims();

  // Cegah bfcache / cache browser menampilkan halaman login/akun lama saat klik Back.
  const path = request.nextUrl.pathname;
  if (path === "/login" || path.startsWith("/login/") || path === "/akun" || path.startsWith("/akun/")) {
    response.headers.set("Cache-Control", "no-store");
  }

  return response;
}
