// Helper konfigurasi & pengalihan aman untuk alur autentikasi Supabase.

export function supabaseTerkonfigurasi(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

/**
 * Validasi path pengalihan internal agar aman dari open redirect.
 * Mengembalikan `fallback` bila kosong, bukan string, atau mengarah ke host lain.
 */
export function tujuanAman(next?: string | string[] | null, fallback = "/akun"): string {
  const nilai = Array.isArray(next) ? next[0] : next;
  if (!nilai) return fallback;
  const bersih = nilai.trim();
  if (
    !bersih.startsWith("/") ||
    bersih.startsWith("//") ||
    bersih.startsWith("/\\") ||
    /[\r\n]/.test(bersih)
  ) {
    return fallback;
  }
  return bersih;
}

/**
 * Menentukan origin publik dari request (mendukung reverse proxy / Vercel lewat
 * header `x-forwarded-host` saat bukan environment development).
 */
export function asalRequest(request: Request): string {
  const { origin } = new URL(request.url);
  if (process.env.NODE_ENV === "development") return origin;

  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  if (!forwardedHost) return origin;

  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto = forwardedProto === "http" || forwardedProto === "https" ? forwardedProto : "https";
  return `${proto}://${forwardedHost}`;
}
