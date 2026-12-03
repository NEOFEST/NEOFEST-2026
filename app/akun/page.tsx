import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { buatClientServer } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Akun" };

export default function Akun() {
  return (
    <LatarAkun>
      <Suspense fallback={<KerangkaAkun />}>
        <DataAkun />
      </Suspense>
    </LatarAkun>
  );
}

function LatarAkun({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative isolate left-1/2 -mt-8 min-h-[calc(100svh-77px-2rem)] w-screen -translate-x-1/2 overflow-hidden bg-[#b6e7f8] bg-center bg-no-repeat px-4 py-10 sm:px-8 sm:py-12"
      style={{
        backgroundImage:
          "radial-gradient(circle at 10% 18%, rgba(255,194,10,.42) 0 8px, transparent 9px), radial-gradient(circle at 88% 28%, rgba(243,98,15,.2) 0 6px, transparent 7px), radial-gradient(circle at 17% 78%, rgba(8,73,115,.13) 0 10px, transparent 11px), linear-gradient(145deg, #b6e7f8 0%, #e7f5f0 52%, #ffe2c5 100%)",
      }}
    >
      {children}
    </div>
  );
}

function KerangkaAkun() {
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-[28px] border-2 border-[#f3620f]/35 bg-[#fff8e9]/95 shadow-[0_18px_50px_rgba(8,73,115,0.16)] sm:rounded-[36px]">
      <div className="h-24 bg-[#ffc20a] bg-[url('/agenda/awan-hero.svg')] bg-[length:420px_auto] bg-right-top bg-no-repeat sm:h-28" />
      <div className="animate-pulse px-5 pb-7 pt-0 sm:px-10 sm:pb-10">
        <div className="mx-auto -mt-12 h-24 w-24 rounded-full border-[5px] border-[#fff8e9] bg-[#dceefa] sm:h-28 sm:w-28" />
        <div className="mx-auto mt-5 h-7 w-48 rounded-full bg-[#084973]/10" />
        <div className="mx-auto mt-3 h-4 w-56 max-w-full rounded-full bg-[#084973]/10" />
        <div className="mx-auto mt-4 h-8 w-28 rounded-full bg-[#dceefa]" />
        <div className="mt-8 grid gap-3 border-t-2 border-dashed border-[#f3620f]/30 pt-6 sm:grid-cols-2">
          <div className="h-[72px] rounded-2xl border-l-4 border-[#ffc20a] bg-[#fffdf7]" />
          <div className="h-[72px] rounded-2xl border-l-4 border-[#ffc20a] bg-[#fffdf7]" />
        </div>
      </div>
    </div>
  );
}

async function DataAkun() {
  const supabase = await buatClientServer();
  // getClaims verifies the session; no profile data is shown without a login.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login?next=/akun");

  const [hasilProfil, hasilPengguna] = await Promise.all([
    supabase
      .from("profil")
      .select("nama, email, peran")
      .eq("id", data.claims.sub)
      .single(),
    supabase.auth.getUser(),
  ]);
  const profil = hasilProfil.data;
  const metadata = hasilPengguna.data.user?.user_metadata ?? {};
  const nama = profil?.nama || metadata.full_name || metadata.name || "Pengunjung NEOFEST";
  const email = profil?.email || data.claims.email || "";
  const avatar = typeof metadata.avatar_url === "string" ? metadata.avatar_url :
    typeof metadata.picture === "string" ? metadata.picture : null;
  const peran = profil?.peran === "panitia" ? "Admin" : "Pengunjung";

  return (
      <section className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] border-2 border-[#f3620f]/35 bg-[#fff8e9]/95 shadow-[0_18px_50px_rgba(8,73,115,0.16)] sm:rounded-[36px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 overflow-hidden border-b-2 border-[#f3620f]/30 bg-[#ffc20a] bg-[url('/agenda/awan-hero.svg')] bg-[length:420px_auto] bg-right-top bg-no-repeat sm:h-56">
        <span className="akun-orbit absolute -right-8 -top-16 h-48 w-48 rounded-full border-2 border-white/35 sm:h-64 sm:w-64" />
        <span className="akun-orbit akun-orbit-lambat absolute right-24 top-12 h-24 w-24 rounded-full border border-[#f3620f]/30 sm:right-40 sm:h-32 sm:w-32" />
        <span className="absolute left-[12%] top-9 rotate-12 text-xl text-[#f3620f]">✦</span>
        <span className="absolute right-[28%] top-24 text-sm text-[#084973]">✦</span>
        <span className="absolute bottom-5 left-[42%] text-sm text-[#f3620f]">✦</span>
      </div>

      <div className="relative px-5 pb-7 pt-7 sm:px-10 sm:pb-10 sm:pt-9">
        <div className="flex items-center justify-end gap-3">
          <Image src="/images/Logo-Neofest.png" alt="" width={42} height={42} className="h-9 w-9 object-contain sm:h-11 sm:w-11" />
        </div>

        <div className="mt-12 flex flex-col items-center text-center sm:mt-14">
          <div className="relative rounded-full border-[3px] border-[#f3620f] bg-[#fff8e9] p-1.5 shadow-[0_8px_22px_rgba(8,73,115,0.16)] sm:p-2">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#dceefa] text-3xl font-bold text-[#084973] sm:h-28 sm:w-28">
              {avatar ? (
                // Google profile pictures are hosted externally and vary per user.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt={`Foto profil ${nama}`} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                <span aria-hidden="true">{nama.trim().charAt(0).toUpperCase()}</span>
              )}
            </div>
            <span aria-label="Akun aktif" title="Akun aktif" className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-[3px] border-white bg-[#46a978] sm:bottom-2 sm:right-2" />
          </div>
          <h1 className="mt-5 break-words font-[Averia_Libre,serif] text-2xl font-bold text-[#084973] sm:text-3xl">{nama}</h1>
          <p className="mt-1 max-w-full break-all text-sm text-slate-500">{email}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#084973]/15 bg-[#dceefa] px-4 py-2 text-xs font-bold tracking-wide text-[#084973]">
            <span className="h-2 w-2 rounded-full bg-[#f3620f]" />{peran}
          </span>
        </div>

        <div className="mt-8 border-t-2 border-dashed border-[#f3620f]/30 pt-6 sm:mt-9 sm:pt-7">
          <div className="mb-4 flex items-center gap-2">
            <span aria-hidden="true" className="text-lg text-[#f3620f]">✦</span>
            <h2 className="font-[Averia_Libre,serif] text-lg font-bold text-[#084973]">Informasi pengunjung</h2>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            <Info label="Tipe pengunjung" value={nilaiMetadata(metadata, ["tipe_pengunjung", "jenis_pengunjung", "kategori"], "Belum diisi")} />
            <Info label="Instansi" value={nilaiMetadata(metadata, ["instansi", "institution", "asal_instansi"], "Belum diisi")} />
          </dl>
        </div>

        <form action="/auth/keluar" method="post" className="mt-7">
          <button type="submit" className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#f3620f] bg-[#ffc20a] px-5 py-3 font-[Averia_Libre,serif] font-bold text-[#084973] shadow-[0_4px_0_#d84c0b] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffd34d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#084973] motion-reduce:transform-none motion-reduce:transition-none">
            <svg aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>
            Keluar dari akun
          </button>
        </form>
      </div>
      <style>{`@keyframes akun-orbit { 0%,100% { transform: translate(0,0) } 50% { transform: translate(-8px,7px) } } .akun-orbit { animation: akun-orbit 7s ease-in-out infinite } .akun-orbit-lambat { animation-duration: 10s } @media (prefers-reduced-motion: reduce) { .akun-orbit { animation: none } }`}</style>
      </section>
  );
}

function nilaiMetadata(metadata: Record<string, unknown>, keys: string[], fallback: string) {
  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return fallback;
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#084973]/15 border-l-4 border-l-[#ffc20a] bg-[#fffdf7] px-4 py-4 shadow-[0_3px_0_rgba(8,73,115,0.04)] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none">
      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#084973]/55">{label}</dt>
      <dd className="mt-1 break-words font-[Averia_Libre,serif] text-base font-bold text-[#084973]">{value}</dd>
    </div>
  );
}
