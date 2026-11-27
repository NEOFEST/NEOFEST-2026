"use client";

import { useEffect, useRef, useState } from "react";
import { catatScan } from "@/app/admin/scan/aksi";
import { labelHari, labelHariKe, labelJam } from "@/lib/admin/festival";
import { kategoriPresensi } from "@/lib/admin/ringkasan";
import type { HasilScan } from "@/lib/admin/tipe";
import LencanaKategori from "./LencanaKategori";
import { JUDUL_KARTU, KARTU, KOLOM_ISIAN, LABEL_ISIAN, TEKS_REDUP, TOMBOL_GARIS, TOMBOL_KUNING, TOMBOL_UTAMA } from "./gaya";

// Pemindai QR tiket peserta untuk laptop/HP panitia.
// Pembaca: BarcodeDetector bawaan browser bila ada (Chrome Android, macOS);
// selain itu pustaka jsQR yang hanya diunduh saat kamera dinyalakan.
// Kolom kode manual juga menerima alat scanner USB (bekerja seperti keyboard).

type Catatan = { id: number; kode: string; hasil: HasilScan | "galat"; waktu: Date };
type Pembaca = (sumber: HTMLVideoElement, kanvas: HTMLCanvasElement) => Promise<string | null>;

// QR yang sama diabaikan selama masih terlihat kamera; baru diproses ulang
// setelah hilang dari kamera minimal 2 detik (supaya "Berhasil" tidak berubah
// jadi "Sudah presensi" saat peserta menahan HP-nya lama).
const JEDA_HILANG_MS = 2000;
const SELANG_MS = 200; // seberapa sering bingkai kamera dibaca

type Status = HasilScan["status"] | "galat";

const GAYA: Record<Status, { kotak: string; ikon: string; judul: string }> = {
  berhasil: { kotak: "border-[#0f7a3a] bg-[#e9f7ee] text-[#0b5c2c]", ikon: "✓", judul: "Berhasil tercatat" },
  sudah: { kotak: "border-[#b88a00] bg-[#fff6d6] text-[#6b4f00]", ikon: "!", judul: "Sudah presensi hari ini" },
  "hari-lain": { kotak: "border-[#b42318] bg-[#fdecea] text-[#8f1c13]", ikon: "✕", judul: "Tiket untuk hari lain" },
  "tidak-valid": { kotak: "border-[#b42318] bg-[#fdecea] text-[#8f1c13]", ikon: "✕", judul: "QR tidak dikenal" },
  galat: { kotak: "border-[#b42318] bg-[#fdecea] text-[#8f1c13]", ikon: "✕", judul: "Gagal menghubungi server" },
};

function statusDari(h: Catatan["hasil"]): Status {
  return h === "galat" ? "galat" : h.status;
}

/** Bunyi pendek + getar (HP) supaya panitia tahu hasilnya tanpa melihat layar. */
function beri(berhasil: boolean) {
  try {
    navigator.vibrate?.(berhasil ? 80 : [60, 60, 60]);
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = berhasil ? 880 : 220;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (berhasil ? 0.15 : 0.35));
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
    osc.onended = () => ctx.close();
  } catch {}
}

async function buatPembaca(): Promise<Pembaca> {
  type Detektor = { detect(s: CanvasImageSource): Promise<{ rawValue: string }[]> };
  const BD = (window as unknown as { BarcodeDetector?: { new (o: { formats: string[] }): Detektor; getSupportedFormats(): Promise<string[]> } }).BarcodeDetector;
  if (BD && (await BD.getSupportedFormats().catch((): string[] => [])).includes("qr_code")) {
    const det = new BD({ formats: ["qr_code"] });
    return async (video) => (await det.detect(video))[0]?.rawValue ?? null;
  }
  const { default: jsQR } = await import("jsqr");
  return async (video, kanvas) => {
    // Perkecil bingkai supaya ringan di laptop/HP lama.
    const skala = Math.min(1, 640 / (video.videoWidth || 640));
    const w = Math.round(video.videoWidth * skala);
    const h = Math.round(video.videoHeight * skala);
    if (!w || !h) return null;
    kanvas.width = w;
    kanvas.height = h;
    const ctx = kanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, w, h);
    return jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" })?.data ?? null;
  };
}

/** Pratinjau (?pratinjau=hasil, hanya npm run dev): keempat jenis hasil scan sekaligus. */
function riwayatContoh(): Catatan[] {
  // Waktu tetap (Day 1, WIB) supaya render server dan browser sama.
  const jam = (hhmm: string) => new Date(`2026-12-04T${hhmm}:00+07:00`);
  const orang = (nama: string, email: string, hhmm: string) => ({ id: email, nama, email, tanggal: "2026-12-04", waktu: jam(hhmm).toISOString() });
  return [
    { id: 4, kode: "CONTOH-1", waktu: jam("10:15"), hasil: { status: "berhasil", presensi: orang("Rey Pratinjau", "rey.126135400@student.itera.ac.id", "10:15") } },
    { id: 3, kode: "CONTOH-2", waktu: jam("10:14"), hasil: { status: "sudah", presensi: orang("Budi Pratinjau", "budi.pratinjau@itera.ac.id", "09:32") } },
    { id: 2, kode: "CONTOH-HARILAIN", waktu: jam("10:13"), hasil: { status: "hari-lain", tanggal: "2026-12-05" } },
    { id: 1, kode: "https://bukan-tiket.example", waktu: jam("10:12"), hasil: { status: "tidak-valid" } },
  ];
}

export default function PemindaiQr({ contoh, pratinjauHasil = false }: { contoh: boolean; pratinjauHasil?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const kanvasRef = useRef<HTMLCanvasElement | null>(null);
  const aliranRef = useRef<MediaStream | null>(null);
  const terakhirRef = useRef<{ kode: string; dilihat: number }>({ kode: "", dilihat: 0 });
  const prosesRef = useRef<(kode: string) => void>(() => {});
  const hasilRef = useRef<HTMLDivElement>(null);
  const [kamera, setKamera] = useState<"mati" | "menyiapkan" | "menyala" | "ditolak" | "tidak-ada">("mati");
  const [riwayat, setRiwayat] = useState<Catatan[]>(() => (pratinjauHasil ? riwayatContoh() : []));
  const [memproses, setMemproses] = useState(false);
  const [manual, setManual] = useState("");

  async function proses(kode: string) {
    const sekarang = Date.now();
    const t = terakhirRef.current;
    const masihTerlihat = kode === t.kode && sekarang - t.dilihat < JEDA_HILANG_MS;
    terakhirRef.current = { kode, dilihat: sekarang };
    if (masihTerlihat) return;
    setMemproses(true);
    let hasil: Catatan["hasil"];
    try {
      hasil = await catatScan(kode);
    } catch {
      hasil = "galat";
    }
    setMemproses(false);
    beri(hasil !== "galat" && hasil.status === "berhasil");
    setRiwayat((r) => [{ id: sekarang, kode, hasil, waktu: new Date() }, ...r].slice(0, 8));
  }
  useEffect(() => {
    prosesRef.current = proses;
  });

  function matikan() {
    aliranRef.current?.getTracks().forEach((t) => t.stop());
    aliranRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setKamera("mati");
  }

  async function nyalakan() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setKamera("tidak-ada");
      return;
    }
    setKamera("menyiapkan");
    try {
      const aliran = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      aliranRef.current = aliran;
      const video = videoRef.current!;
      video.srcObject = aliran;
      await video.play();
      setKamera("menyala");
    } catch (e) {
      setKamera(e instanceof DOMException && e.name === "NotAllowedError" ? "ditolak" : "tidak-ada");
    }
  }

  // Baca bingkai kamera berkala selama kamera menyala.
  useEffect(() => {
    if (kamera !== "menyala") return;
    let jalan = true;
    let timer = 0;
    kanvasRef.current ??= document.createElement("canvas");
    buatPembaca().then((baca) => {
      const putaran = async () => {
        if (!jalan) return;
        const video = videoRef.current;
        if (video && video.readyState >= 2) {
          const isi = await baca(video, kanvasRef.current!).catch(() => null);
          if (isi && jalan) prosesRef.current(isi);
        }
        if (jalan) timer = window.setTimeout(putaran, SELANG_MS);
      };
      putaran();
    });
    return () => {
      jalan = false;
      clearTimeout(timer);
    };
  }, [kamera]);

  // Matikan kamera saat meninggalkan halaman.
  useEffect(() => () => aliranRef.current?.getTracks().forEach((t) => t.stop()), []);

  const terbaru = riwayat[0];

  // HP: setelah hasil baru tampil, gulir supaya kartunya terlihat utuh.
  useEffect(() => {
    if (!terbaru) return;
    const kartu = hasilRef.current?.querySelector("[aria-live]");
    kartu?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [terbaru]);

  return (
    // HP: kamera → hasil → kode manual. Desktop: kamera + kode manual di kiri, hasil di kanan.
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <section aria-labelledby="judul-kamera" className={`${KARTU} space-y-4 p-4 sm:p-5 lg:col-start-1 lg:row-start-1`}>
        <h2 id="judul-kamera" className={JUDUL_KARTU}>
          Kamera
        </h2>
        <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden sm:max-w-[420px] rounded-[14px] bg-[#0d2414]">
          <video ref={videoRef} muted playsInline aria-label="Tampilan kamera pemindai" className={`h-full w-full object-cover ${kamera === "menyala" ? "" : "invisible"}`} />
          {kamera === "menyala" ? (
            // Bingkai bidik
            <div aria-hidden="true" className="pointer-events-none absolute inset-[14%] rounded-[18px] border-4 border-dashed border-[#ffc20a]/90" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-[#fff3d6]">
              <p className="text-sm">
                {kamera === "ditolak"
                  ? "Izin kamera ditolak. Izinkan kamera di pengaturan browser (ikon gembok di samping alamat), lalu coba lagi."
                  : kamera === "tidak-ada"
                    ? "Kamera tidak ditemukan atau tidak bisa dibuka. Pakai kolom kode di bawah."
                    : kamera === "menyiapkan"
                      ? "Menyalakan kamera…"
                      : "Arahkan kamera ke QR di tiket peserta."}
              </p>
              {kamera !== "menyiapkan" && (
                <button type="button" onClick={nyalakan} className={TOMBOL_KUNING}>
                  Nyalakan kamera
                </button>
              )}
            </div>
          )}
        </div>
        {kamera === "menyala" && (
          <div className="flex justify-center">
            <button type="button" onClick={matikan} className={TOMBOL_GARIS}>
              Matikan kamera
            </button>
          </div>
        )}
      </section>

      <section aria-labelledby="judul-hasil" ref={hasilRef} className="scroll-mb-4 space-y-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <h2 id="judul-hasil" className="sr-only">
          Hasil scan
        </h2>
        <div aria-live="polite" aria-atomic="true">
          {memproses ? (
            <div className={`${KARTU} p-6 text-center ${TEKS_REDUP}`}>Memeriksa tiket…</div>
          ) : terbaru ? (
            <HasilBesar catatan={terbaru} />
          ) : (
            <div className={`${KARTU} p-6 text-center text-sm ${TEKS_REDUP}`}>
              Belum ada scan. Hasilnya tampil di sini, disertai bunyi bip.
            </div>
          )}
        </div>

        {riwayat.length > 1 && (
          <div className={`${KARTU} p-4 sm:p-5`}>
            <h3 className={`mb-2 ${JUDUL_KARTU}`}>Riwayat scan</h3>
            <ul className="divide-y divide-[#f6e6cc] text-sm">
              {riwayat.slice(1).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 truncate">
                    {c.hasil !== "galat" && "presensi" in c.hasil ? c.hasil.presensi.nama : <code className="font-[JetBrains_Mono,monospace]">{c.kode.slice(0, 24)}</code>}
                  </span>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-bold ${GAYA[statusDari(c.hasil)].kotak}`}>
                    {GAYA[statusDari(c.hasil)].judul}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section aria-label="Kode manual" className={`${KARTU} p-4 sm:p-5 lg:col-start-1 lg:row-start-2`}>
        <form
          className="flex flex-col gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            const k = manual.trim();
            if (!k) return;
            terakhirRef.current = { kode: "", dilihat: 0 }; // input manual selalu diproses
            proses(k);
            setManual("");
          }}
        >
          <label htmlFor="kode-manual" className={LABEL_ISIAN}>
            Atau ketik kode tiket / pakai scanner USB
          </label>
          <div className="flex gap-2">
            <input
              id="kode-manual"
              value={manual}
              onChange={(e) => setManual(e.target.value)}
              maxLength={200}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder={contoh ? "mis. CONTOH-1" : "Isi QR tiket"}
              className={`${KOLOM_ISIAN} font-[JetBrains_Mono,monospace]`}
            />
            <button type="submit" disabled={memproses || !manual.trim()} className={TOMBOL_UTAMA}>
              Catat
            </button>
          </div>
          {contoh && (
            <p className={`text-xs ${TEKS_REDUP}`}>
              Mode contoh: <code>CONTOH-1</code> berhasil (ulangi = sudah presensi), <code>CONTOH-HARILAIN</code> tiket
              hari lain, kode lain tidak dikenal. QR tiket pratinjau halaman presensi juga bisa dipindai.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

function HasilBesar({ catatan }: { catatan: Catatan }) {
  const { hasil } = catatan;
  const g = GAYA[statusDari(hasil)];
  return (
    <div className={`rounded-[18px] border-2 p-5 shadow-[0_4px_0_rgb(0_0_0/0.08)] ${g.kotak}`}>
      <p className="flex items-center gap-3 text-lg font-bold">
        <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/70 text-xl">
          {g.ikon}
        </span>
        {g.judul}
      </p>
      {hasil !== "galat" && "presensi" in hasil && (
        <div className="mt-4 space-y-1.5 rounded-[12px] bg-white/80 p-4 text-[#1c1917]">
          <p className="text-xl font-bold break-words">{hasil.presensi.nama}</p>
          <p className={`text-sm break-all ${TEKS_REDUP}`}>{hasil.presensi.email}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <LencanaKategori kategori={kategoriPresensi(hasil.presensi)} />
            <span className="text-sm tabular-nums">
              {hasil.status === "sudah" ? "Pertama tercatat" : "Tercatat"} {labelJam(hasil.presensi.waktu)} WIB
            </span>
          </div>
        </div>
      )}
      <p className="mt-3 text-sm">
        {hasil === "galat"
          ? "Periksa internet laptop/HP ini, lalu pindai ulang."
          : hasil.status === "berhasil"
            ? "Peserta boleh masuk."
            : hasil.status === "sudah"
              ? "Tiket ini sudah dipakai hari ini. Pastikan orangnya sama."
              : hasil.status === "hari-lain"
                ? `Tiket ini untuk ${labelHariKe(hasil.tanggal)} (${labelHari(hasil.tanggal)}). Minta peserta membuka tiket hari ini di /presensi.`
                : "Bukan QR tiket NEOFEST. Minta peserta membuka tiketnya di halaman presensi."}
      </p>
    </div>
  );
}
