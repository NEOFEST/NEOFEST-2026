"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { PRODI_ITERA, UNIT_NON_PRODI } from "@/content/prodi";
import { jenisGalat, type KodeGalat } from "@/lib/presensi/galat";
import { adalahCivitas, normalisasiEmail, tentukanKategori } from "@/lib/presensi/kategori";
import { layarPratinjau, sumberPratinjau } from "@/lib/presensi/pratinjau";
import { ambilTiket, hapusTiket, simpanTiket } from "@/lib/presensi/simpanan";
import { sumberPresensi, type Akun, type Kehadiran, type Profil, type SumberPresensi } from "@/lib/presensi/sumber";
import LatarHutan from "./LatarHutan";
import LayarGalat from "./LayarGalat";
import Tiket from "./Tiket";

// Alur: Login → (pengguna baru) Form data satu kali → Tiket/pass digital berisi
// QR harian. Peserta tidak memindai apa pun: panitia memindai QR tiket ini di
// /admin/scan, dan saat itulah kehadiran tercatat.
// Pengguna yang profilnya sudah ada langsung ke tiket. Tiket hari ini disimpan
// di perangkat, jadi membuka /presensi lagi langsung menampilkan tiketnya.
// Kalau ada yang gagal (bukan hari festival, internet putus, ...) tampil LayarGalat.
type Tahap =
  | { nama: "login" }
  | { nama: "form"; akun: Akun }
  | { nama: "tiket"; akun: Akun; profil: Profil; kehadiran: Kehadiran; dariSimpanan?: boolean }
  | { nama: "galat"; kode: KodeGalat; ulang: () => void };


export default function Presensi() {
  const [tahap, setTahap] = useState<Tahap>({ nama: "login" });
  const [akunAktif, setAkunAktif] = useState<Akun | null>(null);
  const [memeriksaSesi, setMemeriksaSesi] = useState(() => Boolean(sumberPresensi));
  const [pesanLogin, setPesanLogin] = useState("");

  // Halaman menutup layar penuh: kunci scroll halaman di belakangnya.
  useEffect(() => {
    const html = document.documentElement;
    const semula = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = semula;
    };
  }, []);

  // Tiket hari ini yang tersimpan di perangkat, sesi login aktif setelah OAuth,
  // atau (hanya `npm run dev`) layar pratinjau: ?pratinjau=form-*, tiket-*, galat-*.
  useEffect(() => {
    let aktif = true;
    const p = layarPratinjau();
    const tersimpan = ambilTiket();
    const awal: Tahap | null =
      p?.layar === "galat"
        ? { nama: "galat", kode: p.kode, ulang: () => setTahap({ nama: "login" }) }
        : p?.layar === "form"
          ? { nama: "form", akun: p.akun }
          : p?.layar === "tiket"
            ? { nama: "tiket", akun: p.akun, profil: p.profil, kehadiran: p.kehadiran, dariSimpanan: true }
            : tersimpan && { nama: "tiket", ...tersimpan, dariSimpanan: true };

    if (awal) {
      const id = requestAnimationFrame(() => {
        if (!aktif) return;
        if (tersimpan && !p) setAkunAktif(tersimpan.akun);
        setMemeriksaSesi(false);
        setTahap(awal);
      });
      return () => {
        aktif = false;
        cancelAnimationFrame(id);
      };
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("galat")) {
      const id = requestAnimationFrame(() => {
        if (!aktif) return;
        setMemeriksaSesi(false);
        setPesanLogin("Login Google gagal. Coba lagi.");
      });
      params.delete("galat");
      const query = params.toString();
      window.history.replaceState(null, "", query ? `${window.location.pathname}?${query}` : window.location.pathname);
      return () => {
        aktif = false;
        cancelAnimationFrame(id);
      };
    }

    const sumber = sumberAktif();
    async function cekSesi(lanjutkanOtomatis: boolean) {
      if (!sumber?.ambilAkunAktif) {
        if (aktif) setMemeriksaSesi(false);
        return;
      }
      try {
        const akun = await sumber.ambilAkunAktif();
        if (!aktif) return;
        if (akun) {
          const akunBersih = { ...akun, email: normalisasiEmail(akun.email) };
          setAkunAktif(akunBersih);
          if (lanjutkanOtomatis) {
            await masuk(sumber, akunBersih);
          }
        } else {
          setAkunAktif(null);
        }
      } catch {
        // Biarkan tetap di layar login jika pengecekan sesi gagal.
      } finally {
        if (aktif) setMemeriksaSesi(false);
      }
    }

    void cekSesi(true);

    function saatTampilKembali(event: PageTransitionEvent) {
      if (event.persisted) {
        void cekSesi(false);
      }
    }
    window.addEventListener("pageshow", saatTampilKembali);

    return () => {
      aktif = false;
      window.removeEventListener("pageshow", saatTampilKembali);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Jalankan satu langkah; kalau gagal tampilkan LayarGalat dengan tombol ulang. */
  async function jalankan(langkah: () => Promise<void>) {
    try {
      await langkah();
    } catch (e) {
      setTahap({ nama: "galat", kode: jenisGalat(e), ulang: () => jalankan(langkah) });
    }
  }

  async function keTiket(sumber: SumberPresensi, akun: Akun, profil: Profil) {
    const kehadiran = await sumber.tiketHariIni(akun);
    simpanTiket({ akun, profil, kehadiran });
    setTahap({ nama: "tiket", akun, profil, kehadiran });
  }

  function masuk(sumber: SumberPresensi, akun: Akun) {
    setAkunAktif(akun);
    return jalankan(async () => {
      const profil = await sumber.ambilProfil(akun.email);
      if (profil) await keTiket(sumber, akun, profil);
      else setTahap({ nama: "form", akun });
    });
  }

  async function keluarAkun() {
    hapusTiket();
    await sumberAktif()?.keluar?.();
    setAkunAktif(null);
    setPesanLogin("");
    setTahap({ nama: "login" });
  }

  if (tahap.nama === "login") {
    return (
      <Login
        onMasuk={masuk}
        akunAktif={akunAktif}
        memeriksaSesi={memeriksaSesi}
        onKeluar={keluarAkun}
        pesanAwal={pesanLogin}
        onBersihPesan={() => setPesanLogin("")}
      />
    );
  }
  if (tahap.nama === "galat")
    return <LayarGalat kode={tahap.kode} onUlang={tahap.ulang} onKembali={() => setTahap({ nama: "login" })} />;
  if (tahap.nama === "form") {
    const { akun } = tahap;
    return (
      <FormDataSekali
        akun={akun}
        onSelesai={(profil) => {
          const sumber = sumberAktif();
          if (sumber)
            jalankan(async () => {
              await sumber.simpanProfil(profil);
              await keTiket(sumber, akun, profil);
            });
        }}
      />
    );
  }
  return (
    <>
      <Tiket
        akun={tahap.akun}
        profil={tahap.profil}
        kehadiran={tahap.kehadiran}
      />
      <div className="ps-bawah">
        <p className="ps-petunjuk">Tunjukkan QR ini ke panitia</p>
        {(tahap.dariSimpanan || Boolean(sumberAktif()?.keluar)) && (
          <button
            type="button"
            className="ps-keluar"
            onClick={keluarAkun}
          >
            Bukan akunmu? Keluar
          </button>
        )}
      </div>
    </>
  );
}

/** Sumber data asli; saat `npm run dev` bisa diganti pratinjau (?pratinjau=...). */
function sumberAktif(): SumberPresensi | null {
  return sumberPresensi ?? sumberPratinjau();
}

/**
 * Ulang animasi CSS pada elemen (hapus kelas, paksa reflow, pasang lagi).
 * `hapusSetelahnya`: lepas kelas saat selesai supaya animasi bawaan (mis. kepak
 * kupu-kupu) berjalan lagi.
 */
function ulangAnimasi(el: Element | null, kelas: string, hapusSetelahnya = false) {
  if (!el) return;
  el.classList.remove(kelas);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(kelas);
  if (hapusSetelahnya) el.addEventListener("animationend", () => el.classList.remove(kelas), { once: true });
}

/** Percikan bintang lucu dari tengah tombol saat ditekan. Elemen dihapus setelah selesai. */
function percikBintang(tombol: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const warna = ["#ffc20a", "#f3620f", "#ffffff", "#084973"];
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.className = "ps-percik";
    s.textContent = i % 3 === 0 ? "✦" : "●";
    s.style.setProperty("--sudut", `${i * 36 + (i % 2) * 12}deg`);
    s.style.setProperty("--jarak", `${52 + (i % 3) * 20}`);
    s.style.color = warna[i % warna.length];
    s.addEventListener("animationend", () => s.remove());
    tombol.appendChild(s);
  }
}

/* ---------------------------------- Login --------------------------------- */

function Login({
  onMasuk,
  akunAktif,
  memeriksaSesi,
  onKeluar,
  pesanAwal = "",
  onBersihPesan,
}: {
  onMasuk: (sumber: SumberPresensi, akun: Akun) => void;
  akunAktif: Akun | null;
  memeriksaSesi: boolean;
  onKeluar: () => Promise<void>;
  pesanAwal?: string;
  onBersihPesan?: () => void;
}) {
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);

  async function klikLogin(e: React.MouseEvent<HTMLButtonElement>) {
    percikBintang(e.currentTarget);
    setPesan("");
    onBersihPesan?.();
    const sumber = sumberAktif();
    // Backend belum ada: tampilkan pesan, jangan pura-pura berhasil.
    if (!sumber) {
      setPesan("Login Google belum aktif. Fitur presensi sedang disiapkan panitia.");
      return;
    }

    if (akunAktif) {
      setMemuat(true);
      try {
        await onMasuk(sumber, akunAktif);
      } finally {
        setMemuat(false);
      }
      return;
    }

    setMemuat(true);
    try {
      const akun = await sumber.masukGoogle();
      if (akun) onMasuk(sumber, { ...akun, email: normalisasiEmail(akun.email) });
    } catch {
      setPesan("Login Google gagal. Coba lagi.");
    } finally {
      setMemuat(false);
    }
  }

  return (
    <div className="ps-layar ps-layar--login">
      <main className="ps-login">
        <Image className="ps-langit ps-desktop" src="/presensi/langit-desktop.svg" alt="" width={1280} height={385} priority />
        <Image className="ps-gerbang ps-desktop" src="/presensi/gerbang-desktop.svg" alt="" width={826} height={551} priority />
        <Image className="ps-pagar ps-desktop" src="/presensi/pagar-desktop.svg" alt="" width={1279} height={450} priority />
        <Image className="ps-langit-hp ps-hp" src="/presensi/langit-hp.svg" alt="" width={401} height={444} priority />
        <Image className="ps-gerbang-hp ps-hp" src="/presensi/gerbang-hp.svg" alt="" width={401} height={370} priority />
        <Image className="ps-awan-kanan ps-desktop" src="/presensi/awan-kanan.svg" alt="" width={361} height={241} />

        {/* Bintang kecil berkelip di langit (hiasan). */}
        <div className="ps-kilau" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="ps-judul">
          <h1>
            <span>
              Tinggal <span className="ps-oranye">Satu Langkah</span> lagi!
            </span>
          </h1>
          <p>Cetak tiket kamu dan mulai petualanganmu di Neofest sekarang juga!</p>
        </div>

        <button
          type="button"
          className="ps-tombol-google"
          onClick={klikLogin}
          disabled={memuat || memeriksaSesi}
        >
          {!akunAktif && !memeriksaSesi && (
            <Image className="ps-logo-google" src="/presensi/google.svg" alt="" width={31} height={32} />
          )}
          <span>
            {memeriksaSesi
              ? "Memeriksa Sesi..."
              : akunAktif
                ? "Lanjutkan Presensi"
                : "Login Dengan Google"}
          </span>
        </button>

        <Image className="ps-awan-kiri ps-desktop" src="/presensi/awan-kiri.svg" alt="" width={354} height={240} />

        {(pesan || pesanAwal) ? (
          <p key={pesan || pesanAwal} className="ps-pesan" role="status">
            {pesan || pesanAwal}
          </p>
        ) : akunAktif ? (
          <div className="ps-pesan ps-akun-bar" role="status">
            <span>
              Sudah masuk sebagai <strong>{akunAktif.nama}</strong> ({akunAktif.email})
            </span>
            <button type="button" className="ps-akun-keluar" onClick={onKeluar}>
              Keluar
            </button>
          </div>
        ) : null}
      </main>

    </div>
  );
}

/* --------------------------- Form data satu kali --------------------------- */

function FormDataSekali({ akun, onSelesai }: { akun: Akun; onSelesai: (p: Profil) => void }) {
  const { kategori } = tentukanKategori(akun.email);
  // Mahasiswa dan dosen/tendik (civitas ITERA) memakai form oranye "Program Studi";
  // umum memakai form biru "Asal Domisili/Instansi".
  const mahasiswa = adalahCivitas(kategori);
  const dosen = kategori === "dosen";
  const idKontrol = useId();
  const idGalat = useId();
  const [nilai, setNilai] = useState("");
  const [galat, setGalat] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);
  const kartu = useRef<HTMLFormElement>(null);

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    const isi = nilai.trim();
    if (!isi) {
      // Kartu menggeleng lucu: "isi dulu ya".
      ulangAnimasi(kartu.current, "ps-geleng");
      setGalat(
        dosen ? "Pilih program studi atau unit kerjamu dulu." : mahasiswa ? "Pilih program studimu dulu." : "Isi asal domisili atau instansimu dulu.",
      );
      return;
    }
    setMenyimpan(true);
    const profil: Profil = mahasiswa
      ? { email: akun.email, kategori, prodi: isi }
      : { email: akun.email, kategori, asal: isi };
    onSelesai(profil); // menyimpan profil + mencatat kehadiran (galat ditangani induk)
  }

  return (
    <div className="ps-layar ps-layar--form">
      <LatarHutan redup />
      <main className="ps-form-isi">
        <form
          ref={kartu}
          className={`ps-kartu ${mahasiswa ? "ps-kartu--mahasiswa" : "ps-kartu--umum"}`}
          onSubmit={simpan}
          noValidate
        >
          <Kupu warna={mahasiswa ? "oranye" : "biru"} />
          <h1>Where are you from?</h1>

          <div className="ps-field">
            <label htmlFor={idKontrol} className={dosen ? "ps-label-panjang" : undefined}>
              {dosen ? (
                "Pilih Program Studi / Unit Kerja:"
              ) : mahasiswa ? (
                "Pilih Program Studi:"
              ) : (
                <>
                  Masukkan Asal Domisili/
                  <wbr />
                  Instansi:
                </>
              )}
            </label>
            {mahasiswa ? (
              <div className="ps-pilihan">
                <select
                  id={idKontrol}
                  className="ps-kontrol"
                  required
                  value={nilai}
                  aria-invalid={!!galat}
                  aria-describedby={galat ? idGalat : undefined}
                  onChange={(e) => {
                    setNilai(e.target.value);
                    setGalat("");
                  }}
                >
                  <option value="" disabled hidden>
                    {dosen ? "Pilih prodi / unit" : "Pilih prodi"}
                  </option>
                  {PRODI_ITERA.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                  {dosen && <option value={UNIT_NON_PRODI}>{UNIT_NON_PRODI}</option>}
                </select>
                <Image className="ps-panah" src="/presensi/panah-dropdown.svg" alt="" width={15} height={13} />
              </div>
            ) : (
              <input
                id={idKontrol}
                className="ps-kontrol"
                type="text"
                required
                maxLength={120}
                autoComplete="address-level2"
                placeholder="Contoh: Bandar Lampung"
                value={nilai}
                aria-invalid={!!galat}
                aria-describedby={galat ? idGalat : undefined}
                onChange={(e) => {
                  setNilai(e.target.value);
                  setGalat("");
                }}
              />
            )}
            {galat && (
              <p id={idGalat} className="ps-galat" role="alert">
                {galat}
              </p>
            )}
          </div>

          <button type="submit" className="ps-tombol" disabled={menyimpan}>
            {menyimpan ? (
              <>
                Menyimpan
                <span className="ps-titik" aria-hidden="true">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              </>
            ) : (
              "Simpan dan Masuk"
            )}
          </button>
        </form>
      </main>
    </div>
  );
}

/** Kupu-kupu mengepak; diketuk/diklik = terbang berputar sebentar lalu kembali. */
function Kupu({ warna }: { warna: "oranye" | "biru" }) {
  const src = `/presensi/kupu-${warna}.svg`;
  const terbang = (e: React.MouseEvent<HTMLImageElement>) => ulangAnimasi(e.currentTarget, "ps-kupu--terbang", true);
  return (
    <>
      <Image className="ps-kupu ps-kupu--kiri" src={src} alt="" width={60} height={69} onClick={terbang} />
      <Image className="ps-kupu ps-kupu--kanan" src={src} alt="" width={60} height={69} onClick={terbang} />
    </>
  );
}
