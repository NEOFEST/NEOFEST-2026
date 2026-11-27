import { KARTU } from "./gaya";

// Kerangka "sedang memuat" (skeleton) seukuran isi halaman, supaya tata letak
// tidak meloncat saat data datang. Denyut dimatikan bila pengguna memilih
// kurangi gerak.

const BALOK = "rounded-[8px] bg-[#fbe7c4] motion-safe:animate-pulse";

function Balok({ className = "" }: { className?: string }) {
  return <span className={`block ${BALOK} ${className}`} />;
}

function KartuKerangka({ className = "", baris = 2 }: { className?: string; baris?: number }) {
  return (
    <div className={`${KARTU} space-y-3 p-4 sm:p-5 ${className}`}>
      <Balok className="h-4 w-2/5" />
      <Balok className="h-8 w-1/3" />
      {Array.from({ length: baris - 1 }, (_, i) => (
        <Balok key={i} className="h-3 w-3/4" />
      ))}
    </div>
  );
}

export default function Kerangka({ jenis, label }: { jenis: "ringkasan" | "daftar" | "qr"; label: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <span className="sr-only">{label}</span>

      {jenis === "ringkasan" && (
        <>
          <Balok className="h-7 w-40" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <KartuKerangka className="sm:col-span-2 lg:col-span-1" baris={3} />
            <KartuKerangka />
            <KartuKerangka />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <KartuKerangka key={i} className={i === 4 ? "hidden lg:block" : ""} />
            ))}
          </div>
          <div className={`${KARTU} p-4 sm:p-5`}>
            <Balok className="mb-4 h-4 w-1/4" />
            <div className="flex h-48 items-end gap-2" aria-hidden="true">
              {[40, 65, 50, 80, 35, 60, 90, 55, 70, 45, 30, 20].map((t, i) => (
                <span key={i} className={`flex-1 ${BALOK}`} style={{ height: `${t}%` }} />
              ))}
            </div>
          </div>
        </>
      )}

      {jenis === "daftar" && (
        <>
          <div className={`${KARTU} grid gap-3 p-4 sm:grid-cols-3 sm:p-5`}>
            <Balok className="h-10" />
            <Balok className="h-10" />
            <Balok className="h-10" />
          </div>
          <Balok className="h-6 w-32" />
          <div className={`${KARTU} divide-y divide-[#f6e6cc]`}>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-3">
                <Balok className="h-4 flex-1" />
                <Balok className="hidden h-4 flex-1 sm:block" />
                <Balok className="h-5 w-20 rounded-full" />
              </div>
            ))}
          </div>
        </>
      )}

      {jenis === "qr" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className={`${KARTU} flex flex-col items-center gap-3 p-5 ${i > 0 ? "hidden sm:flex" : ""}`}>
              <Balok className="h-7 w-24" />
              <Balok className="h-4 w-40" />
              <Balok className="size-48" />
              <Balok className="h-4 w-44" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
