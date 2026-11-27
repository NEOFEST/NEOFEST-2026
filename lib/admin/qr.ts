import QRCode from "qrcode";

/**
 * URL yang dikodekan di QR presensi (satu titik scan, satu QR per hari). Halaman /presensi belum dibuat;
 * kalau nama parameternya berubah, ubah di sini saja.
 */
export function urlPresensi(token: string): string {
  const asal = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const url = new URL("/presensi", asal);
  url.searchParams.set("k", token);
  return url.toString();
}

export function svgQr(isi: string): Promise<string> {
  return QRCode.toString(isi, {
    type: "svg",
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#000000", light: "#ffffff" },
  });
}
