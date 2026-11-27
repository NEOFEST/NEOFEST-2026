import Image from "next/image";
import { PESAN_GALAT, type KodeGalat } from "@/lib/presensi/galat";
import LatarHutan from "./LatarHutan";
import "./galat.css";

/**
 * Layar saat presensi gagal (QR salah/kedaluwarsa, bukan hari festival,
 * internet putus, dll.). Memakai kartu form presensi (oranye) supaya senada.
 * `onUlang` mengulang langkah terakhir; `onKembali` kembali ke layar login.
 */
export default function LayarGalat({
  kode,
  onUlang,
  onKembali,
}: {
  kode: KodeGalat;
  onUlang: () => void;
  onKembali: () => void;
}) {
  const { judul, pesan, ulang } = PESAN_GALAT[kode];
  return (
    <div className="ps-layar ps-layar--form">
      <LatarHutan redup />
      <main className="ps-form-isi">
        <section className="ps-kartu ps-kartu--mahasiswa ps-galat-kartu" role="alert" aria-labelledby="ps-galat-judul">
          <Image className="ps-kupu ps-kupu--kiri" src="/presensi/kupu-oranye.svg" alt="" width={60} height={69} />
          <Image className="ps-kupu ps-kupu--kanan" src="/presensi/kupu-oranye.svg" alt="" width={60} height={69} />
          <h1 id="ps-galat-judul">{judul}</h1>
          <p className="ps-galat-pesan">{pesan}</p>
          <div className="ps-galat-aksi">
            {ulang ? (
              <>
                <button type="button" className="ps-tombol" onClick={onUlang}>
                  Coba Lagi
                </button>
                <button type="button" className="ps-galat-tautan" onClick={onKembali}>
                  Kembali ke awal
                </button>
              </>
            ) : (
              <button type="button" className="ps-tombol" onClick={onKembali}>
                Kembali
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
