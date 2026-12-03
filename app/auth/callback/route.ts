// Google mengarahkan balik ke sini setelah login. Kode sekali pakai
// ditukar menjadi sesi (cookie), lalu pengguna diarahkan ke `next`.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { asalRequest, supabaseTerkonfigurasi, tujuanAman } from "@/lib/supabase/konfigurasi";

function urlGalat(origin: string, tujuan: string): string {
  // Kalau login dimulai dari /presensi, kembalikan ke /presensi dengan tanda galat.
  if (tujuan === "/presensi" || tujuan.startsWith("/presensi?")) {
    const url = new URL(tujuan, origin);
    url.searchParams.set("galat", "1");
    return url.toString();
  }

  const url = new URL("/login", origin);
  url.searchParams.set("galat", "1");
  if (tujuan !== "/akun") {
    url.searchParams.set("next", tujuan);
  }
  return url.toString();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = asalRequest(request);
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const oauthErrorDesc = searchParams.get("error_description");
  const tujuan = tujuanAman(searchParams.get("next"), "/akun");

  if (oauthError) {
    console.error("Galat OAuth callback:", oauthError, oauthErrorDesc ?? "");
    return NextResponse.redirect(urlGalat(origin, tujuan));
  }

  if (code && supabaseTerkonfigurasi()) {
    const cookieStore = await cookies();
    const cookiesBaru: Array<{
      name: string;
      value: string;
      options?: Parameters<NextResponse["cookies"]["set"]>[2];
    }> = [];

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll(daftar) {
            daftar.forEach(({ name, value, options }) => {
              cookiesBaru.push({ name, value, options });
              try {
                cookieStore.set(name, value, options);
              } catch {
                // Tetap ditulis ke NextResponse.redirect di bawah.
              }
            });
          },
        },
      },
    );

    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const response = NextResponse.redirect(`${origin}${tujuan}`);
      cookiesBaru.forEach(({ name, value, options }) => {
        response.cookies.set(name, value, options);
      });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
    console.error("Galat menukar kode OAuth menjadi sesi:", error);
  }

  return NextResponse.redirect(urlGalat(origin, tujuan));
}
