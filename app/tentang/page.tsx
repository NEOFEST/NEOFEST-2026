import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import "./animasi.css";
import { fontTentang } from "./fonts";

export const metadata: Metadata = { title: "Tentang" };

/*
 * Desain Figma "Desktop - Halaman Tentang" (lebar 1280px).
 * Kelas xl:* memakai koordinat persis dari Figma (posisi absolut di kanvas 1280px,
 * dihitung dari bawah navbar). Di bawah xl, elemen yang sama mengalir bertumpuk
 * supaya nyaman di HP/tablet.
 */

// Pola teks Figma "kotak tinggi tetap, teks di tengah vertikal".
const TENGAH_V = "xl:flex xl:flex-col xl:justify-center";
// Teks yang dipusatkan horizontal di kanvas/section.
const TENGAH_H = "xl:absolute xl:left-1/2 xl:-translate-x-1/2";

const NILAI = [
  {
    judul: "Eksplorasi",
    isi: "Semangat tanpa batas dalam membedah rasa ingin tahu. Mendorong keterbukaan untuk menguji hipotesis, menembus batas laboratorium, dan menyuguhkan keilmuan sains-teknologi dalam bentuk aplikasi nyata.",
    gambar: "/tentang/batu-eksplorasi.svg",
    warna: "text-[#ffc20a]",
    judulX: "53.98%",
    judulY: "23.5%",
    posisi: "xl:left-[125px] xl:top-[263px]",
  },
  {
    judul: "Kreasi",
    isi: "Kemampuan mengubah konsep abstrak menjadi karya yang terstruktur. Mengapresiasi keberanian berwirausaha secara orisinal, fabrikasi purwarupa mandiri, dan solusi produk kreatif yang dapat dipasarkan.",
    gambar: "/tentang/batu-kreasi.svg",
    warna: "text-[#084973]",
    judulX: "49.93%",
    judulY: "23.33%",
    posisi: "xl:left-[519px] xl:top-[261px]",
  },
  {
    judul: "Perayaan",
    isi: "Pesta kebersamaan yang merangkul keberagaman talenta. Menumbuhkan rasa bangga kolektif sebagai insan ITERA lewat kesenian, apresiasi pencapaian mahasiswa, serta atmosfer pesta yang bersahabat bagi siapa saja.",
    gambar: "/tentang/batu-perayaan.svg",
    warna: "text-[#084973]",
    judulX: "50.13%",
    judulY: "23.33%",
    posisi: "xl:left-[913px] xl:top-[259px]",
  },
];

// lebarIsi: baris teks terpenggal di kata yang sama dengan Figma.
const MISI = [
  {
    isi: "Mewadahi mahasiswa ITERA untuk mengeksplorasi dan menampilkan potensi, karya, inovasi, bakat, serta kreativitas melalui Neo Festival",
    posisi: "xl:left-[74px] xl:top-[513px] xl:h-[170px] xl:w-[350px]",
    lebarIsi: "xl:w-[300px]",
  },
  {
    isi: "Membangun kolaborasi antara mahasiswa, program studi, UKM, komunitas, dan berbagai elemen kampus",
    posisi: "xl:left-[466px] xl:top-[513px] xl:h-[170px] xl:w-[350px]",
    lebarIsi: "xl:w-[316px]",
  },
  {
    isi: "Mengapresiasi karya, prestasi, dan bakat mahasiswa melalui pameran, kompetisi, pertunjukan, serta penghargaan",
    posisi: "xl:left-[879px] xl:top-[513px] xl:h-[170px] xl:w-[350px]",
    lebarIsi: "xl:w-[326px]",
  },
  {
    isi: "Mempererat kebersamaan dan membangun rasa memiliki terhadap lingkungan serta ekosistem kemahasiswaan ITERA",
    posisi: "xl:left-[251px] xl:top-[667px] xl:h-[170px] xl:w-[350px]",
    lebarIsi: "xl:w-[300px]",
  },
  {
    isi: "Mendorong semangat berkarya dan berinovasi agar Neo Festival dapat menjadi representasi kreativitas mahasiswa ITERA serta berkembang sebagai festival tahunan yang berkelanjutan",
    posisi: "xl:left-[705px] xl:top-[667px] xl:h-[212px] xl:w-[370px]",
    lebarIsi: "xl:w-[300px]",
  },
];

const TUJUAN = [
  {
    judul: "MENUNJUKKAN",
    isi: "Karya dan gagasan mahasiswa melalui ruang inovasi serta kreativitas.",
    warna: "text-[#f3620f]",
    posisi: "xl:left-[156px] xl:top-[282px] xl:w-[310px]",
    // di Figma teks kartu ini terpotong lebar kartunya, jadi 3 baris
    lebarIsi: "xl:w-[260px]",
  },
  {
    judul: "MENAMPILKAN",
    isi: "Ragam program, pertunjukan, dan pengalaman festival untuk pengunjung.",
    warna: "text-[#084973]",
    posisi: "xl:left-[466px] xl:top-[280px] xl:w-[347px]",
    lebarIsi: "xl:w-[303px]",
  },
  {
    judul: "MERAYAKAN",
    isi: "Kolaborasi, talenta, dan pencapaian bersama komunitas ITERA.",
    warna: "text-[#ffc20a]",
    posisi: "xl:left-[813px] xl:top-[279px] xl:w-[313px]",
    lebarIsi: "xl:w-[303px]",
  },
];

const DAFTAR = [
  {
    judul: "SASARAN PENGUNJUNG",
    butir: [
      "Mahasiswa Institut Teknologi Sumatera (ITERA)",
      "Dosen dan tenaga kependidikan ITERA",
      "Masyarakat Lampung dan Indonesia",
    ],
    kotak:
      "xl:left-[126px] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)]",
    judulKelas:
      "text-shadow-[0px_2px_2px_rgba(0,0,0,0.4)] xl:h-[43px] xl:w-[494px]",
    isiKelas: "sm:text-[21px] xl:top-[79px] xl:w-[488px]",
  },
  {
    judul: "OUTPUT KEGIATAN",
    butir: [
      "Dokumentasi karya dan aktivitas festival",
      "Apresiasi inovasi, kreativitas, dan talenta",
      "Jejaring kolaborasi dan kemitraan",
    ],
    kotak: "xl:left-[673px]",
    judulKelas:
      "text-shadow-[0px_2px_2px_rgba(0,0,0,0.25)] xl:h-[42px] xl:w-[493px]",
    isiKelas: "sm:text-[20px] xl:top-[70px] xl:w-[489px]",
  },
];

const TOMBOL = [
  {
    href: "/program",
    label: "Lihat Program",
    gambar: "/tentang/tombol-program.svg",
    teksTop: "top-[25px]",
    posisi: "xl:left-[412px] xl:top-[168px]",
    hover: "hover:-translate-y-[6px] focus-visible:-translate-y-[6px]",
  },
  {
    href: "/presensi",
    label: "Presensi Sekarang",
    gambar: "/tentang/tombol-presensi.svg",
    teksTop: "top-[29px]",
    posisi: "xl:left-[692px] xl:top-[166px]",
    hover: "hover:-translate-y-[5px] focus-visible:-translate-y-[5px]",
  },
];

export default function Halaman() {
  // Font judul (PAGKAKI) diunduh lebih awal agar tidak sempat tampil font cadangan.
  preload("/fonts/pagkaki.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    // Keluar dari <main> (max-w-5xl, py-8) supaya latar gua penuh selebar layar.
    <div className={`${fontTentang} -mt-[3px] -mb-8 xl:ml-[-16px] xl:w-[1280px] bg-[#2a1f24]`}>
      {/*
        Mulai xl, kanvas Figma 1280px diperbesar proporsional sampai selebar layar
        (1600px = 125%), jadi sisi kiri-kanan gua tidak terpotong.
        tan(atan2(a, b)) = a ÷ b tanpa satuan, karena zoom butuh angka.
      */}
      <div className="relative mx-auto overflow-hidden xl:h-[3321px] xl:w-[1280px] xl:[zoom:tan(atan2(100vw,1280px))]">
        {/*
          Latar gua 1280×3464: 74px teratas tertutup navbar dan 69px terbawah
          tertutup footer di Figma, jadi yang tampil hanya 3321px di tengah.
          Di bawah xl bagian itu direntangkan (persen = px ÷ 3321).
        */}
        <Image
          src="/tentang/latar-gua.svg"
          alt=""
          width={1280}
          height={3464}
          priority
          className="pointer-events-none absolute top-[-2.228%] left-0 h-[104.306%] w-full max-w-none select-none xl:top-[-74px] xl:left-0 xl:h-[3464px] xl:w-[1280px]"
        />

        {/* Kunang-kunang kecil melayang di dalam gua (hiasan, animasi CSS). */}
        <div className="ta-kunang" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} />
          ))}
        </div>

        <div className="relative xl:absolute xl:inset-0">
          {/* TT-01 • Hero */}
          <section className="px-4 pt-20 pb-16 text-center xl:absolute xl:top-0 xl:left-0 xl:h-[688px] xl:w-full xl:p-0">
            <p
              className={`ta-turun font-pagkaki text-[18px] tracking-[1.61px] text-[#ffc20a] sm:text-[23px] ${TENGAH_H} xl:left-[calc(50%+0.5px)] xl:top-[150px] xl:h-[34px] xl:w-[489px] xl:whitespace-nowrap`}
            >
              KENALI CERITA DI BALIK FESTIVAL
            </p>
            <h1
              className={`mt-3 font-pagkaki text-[40px] leading-none tracking-[3px] text-white text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] sm:text-[56px] xl:mt-0 xl:text-[70px] xl:leading-[67px] ${TENGAH_H} ${TENGAH_V} xl:top-[209px] xl:h-[56px] xl:w-[790px]`}
            >
              <span>
                <span className="ta-huruf text-[#f3620f]" style={{ "--i": 0 } as React.CSSProperties}>TE</span>
                <span className="ta-huruf text-[#084973]" style={{ "--i": 1 } as React.CSSProperties}>NTAN</span>
                <span className="ta-huruf text-[#ffc20a]" style={{ "--i": 2 } as React.CSSProperties}>G</span>{" "}
                <span className="ta-huruf text-[#ffc20a]" style={{ "--i": 3 } as React.CSSProperties}>NE</span>
                <span className="ta-huruf text-[#084973]" style={{ "--i": 4 } as React.CSSProperties}>OFE</span>
                <span className="ta-huruf text-[#f3620f]" style={{ "--i": 5 } as React.CSSProperties}>ST</span>
              </span>
            </h1>
            <p
              className={`ta-naik ta-tunda-1 mt-3 font-averia leading-[1.15] text-[16px] font-bold tracking-[2px] whitespace-pre-wrap text-[#084973] sm:text-[20px] xl:mt-0 ${TENGAH_H} xl:left-[calc(50%+0.5px)] xl:top-[260px] xl:h-[26px] xl:w-[423px]`}
            >
              {"Explore  •  Create  •  Celebrate"}
            </p>
            <p
              className={`ta-naik ta-tunda-2 mx-auto mt-10 max-w-[841px] font-kreon text-[16px] leading-[26px] font-medium tracking-[1px] text-[#fff7e4] text-shadow-[0px_4px_4px_rgba(0,0,0,0.3)] sm:text-[20px] sm:leading-[30px] sm:tracking-[2px] xl:mt-0 ${TENGAH_H} xl:left-[calc(50%+0.5px)] xl:top-[362px] xl:h-[136px] xl:w-[841px]`}
            >
              NEOFEST adalah festival puncak Kabinet KM ITERA yang menjadi ruang
              kolaborasi, apresiasi, serta pengembangan kreativitas mahasiswa.
              Mengusung semangat Jelajahi, Ciptakan, dan Rayakan, NEOFEST
              mempertemukan inovasi, kewirausahaan, karya seni, dan pengalaman
              bersama.
            </p>
          </section>

          {/* TT-01 • Tiga Nilai Fondasi (di Figma section ini bergeser 52px ke kiri) */}
          <section className="px-4 py-16 text-center xl:absolute xl:top-[717px] xl:left-[-52px] xl:h-[644px] xl:w-[1280px] xl:p-0">
            <h2
              className={`ta-gulir font-pagkaki text-[40px] leading-none tracking-[3px] text-[#ffc20a] text-shadow-[0px_4px_4px_rgba(0,0,0,0.4),2px_2px_4px_rgba(0,0,0,0.25)] sm:text-[56px] sm:tracking-[6px] xl:text-[70px] xl:leading-[56px] ${TENGAH_H} ${TENGAH_V} xl:top-[96px] xl:h-[79px] xl:w-[1040px]`}
            >
              TIGA NILAI FONDASI
            </h2>
            <p
              className={`mt-3 font-averia leading-[1.15] text-[16px] text-[#084973] sm:text-[18px] xl:mt-0 ${TENGAH_H} xl:top-[156px] xl:h-[23px] xl:w-[562px]`}
            >
              Semangat yang menyatukan setiap langkah
            </p>

            <ul className="mt-12 flex flex-col items-center gap-8 md:flex-row md:flex-wrap md:justify-center md:items-start xl:mt-0 xl:block">
              {NILAI.map((n, i) => (
                <li
                  key={n.judul}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`ta-gulir ta-batu group relative aspect-[376.53/282.87] w-full max-w-[376.53px] text-left [container-type:inline-size] md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] xl:absolute xl:w-[376.53px] ${n.posisi} ${n.warna}`}
                >
                  {/*
                    Siluet bayangan: salinan batu yang digelapkan dan diburamkan, jatuh
                    di bawah-kanan. Bayangan tidak ikut terangkat saat hover, jadi
                    batu terlihat melayang (Figma: "Hover Lift + Shadow").
                  */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-x-[1.6cqw] translate-y-[3.2cqw] opacity-45 blur-[1.2cqw] brightness-0 transition-[translate,opacity,filter] duration-300 group-hover:translate-x-[2.4cqw] group-hover:translate-y-[6.4cqw] group-hover:opacity-30 group-hover:blur-[2.4cqw] motion-reduce:transition-none"
                  >
                    <Image src={n.gambar} alt="" fill sizes="377px" />
                  </div>
                  <div className="ta-batu-isi absolute inset-0 drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] transition-[transform,filter] duration-300 group-hover:-translate-y-2 group-hover:[filter:drop-shadow(-20px_20px_30px_rgba(42,20,6,0.45))_drop-shadow(0px_26px_40px_rgba(42,20,6,0.4))] motion-reduce:transition-none">
                    <Image src={n.gambar} alt="" fill sizes="377px" />
                    {/* Ukuran dalam cqw = px Figma ÷ 376.53, jadi ikut mengecil di HP. */}
                    <h3
                      className="absolute -translate-x-1/2 -translate-y-1/2 font-averia leading-[1.15] text-[5.312cqw] leading-[7.436cqw] font-bold whitespace-nowrap"
                      style={{ left: n.judulX, top: n.judulY }}
                    >
                      {n.judul}
                    </h3>
                    <p className="absolute top-[32.69%] left-[11.48%] flex h-[43.13%] w-[77.28%] flex-col justify-center font-texturina text-[3.187cqw] leading-[5.312cqw] text-justify">
                      {n.isi}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* TT-02 • Visi dan Lima Misi */}
          <section className="mx-auto max-w-5xl px-4 py-16 xl:absolute xl:top-[1386px] xl:left-0 xl:h-[905px] xl:w-full xl:max-w-none xl:p-0">
            <h2
              className={`ta-gulir text-center font-pagkaki text-[48px] leading-none tracking-[4px] text-[#084973] text-shadow-[0px_2px_2px_#b78b6b] sm:text-[64px] xl:text-[80px] xl:leading-[58px] xl:tracking-[7px] ${TENGAH_H} ${TENGAH_V} xl:left-[calc(50%+1px)] xl:top-[160px] xl:h-[64px] xl:w-[1060px]`}
            >
              VISI &amp; MISI
            </h2>
            <p
              className={`mt-3 text-center font-averia leading-[1.15] text-[16px] text-[#fff8e7] xl:mt-0 ${TENGAH_H} xl:left-[calc(50%+0.5px)] xl:top-[210px] xl:h-[36px] xl:w-[383px]`}
            >
              Menjadi ruang kolaborasi yang berkelanjutan
            </p>

            <div className="ta-gulir mt-10 rounded-[23px] bg-black/25 p-6 xl:absolute xl:top-[300px] xl:left-[111px] xl:mt-0 xl:h-[137px] xl:w-[1114px] xl:bg-transparent xl:p-0">
              <h3
                className={`font-pagkaki text-[26px] leading-[34px] tracking-[3px] text-[#ffc20a] sm:text-[33px] xl:absolute xl:top-[33px] xl:left-[37px] xl:h-[41px] xl:w-[211px] xl:whitespace-nowrap ${TENGAH_V}`}
              >
                VISI NEOFEST
              </h3>
              <p className="mt-3 font-averia leading-[1.15] text-[17px] text-white sm:text-[20px] xl:absolute xl:top-[74px] xl:left-[37px] xl:mt-0 xl:w-[1033px]">
                Menjadikan NEOFEST sebagai festival mahasiswa ITERA yang
                inklusif, kolaboratif, dan inspiratif dalam mengeksplorasi
                potensi serta merayakan kreativitas, inovasi, bakat, dan
                prestasi mahasiswa
              </p>
            </div>

            <h3
              className={`mt-12 text-center font-pagkaki text-[26px] leading-[32px] tracking-[3px] text-[#ffc20a] sm:text-[33px] xl:absolute xl:top-[469px] xl:left-[825px] xl:mt-0 xl:h-[37px] xl:w-[379px] xl:whitespace-nowrap ${TENGAH_V}`}
            >
              5 MISI UTAMA NEOFEST
            </h3>
            <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:mt-0 xl:block">
              {MISI.map((m, i) => (
                <li
                  key={m.isi}
                  className={`ta-gulir ta-kartu rounded-[20px] bg-black/25 p-5 drop-shadow-[0px_12px_12px_rgba(0,28,38,0.35)] xl:absolute xl:bg-transparent xl:p-0 ${m.posisi}`}
                >
                  <h4
                    className={`font-pagkaki text-[22px] leading-[25px] tracking-[0.35px] text-[#f3620f] xl:absolute xl:top-[27px] xl:left-[25px] xl:h-[34px] xl:w-[302px] ${TENGAH_V}`}
                  >
                    MISI {String(i + 1).padStart(2, "0")}
                  </h4>
                  <p className={`mt-2 font-averia leading-[1.15] text-[16px] text-white sm:text-[17px] xl:absolute xl:top-[69px] xl:left-[15px] xl:mt-0 ${m.lebarIsi}`}>
                    {m.isi}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* TT-03 • Tujuan, Sasaran Pengunjung dan Output Kegiatan */}
          <section className="mx-auto max-w-5xl px-4 py-16 xl:absolute xl:top-[2276px] xl:left-0 xl:h-[740px] xl:w-full xl:max-w-none xl:p-0">
            <h2
              className={`ta-gulir text-center font-pagkaki text-[34px] leading-[1.05] tracking-[2px] text-[#f3620f] text-shadow-[0px_4px_4px_rgba(0,0,0,0.4)] sm:text-[48px] xl:text-[60px] xl:leading-[53px] xl:tracking-[3px] ${TENGAH_H} ${TENGAH_V} xl:top-[150px] xl:h-[74px] xl:w-[1180px]`}
            >
              TUJUAN, SASARAN &amp; OUTPUT
            </h2>
            <p
              className={`mt-3 text-center font-averia leading-[1.15] text-[16px] text-[#f8dfbd] xl:mt-0 ${TENGAH_H} xl:top-[206px] xl:h-[20px] xl:w-[614px]`}
            >
              NEOFEST bergerak dari karya mahasiswa menuju pengalaman bersama
              masyarakat.
            </p>

            <ul className="mt-10 grid gap-4 md:grid-cols-3 xl:mt-0 xl:block">
              {TUJUAN.map((t) => (
                <li
                  key={t.judul}
                  className={`ta-gulir ta-kartu rounded-[22px] bg-[#fdecd0]/10 p-5 drop-shadow-[0px_2px_1px_rgba(64,31,18,0.4)] xl:absolute xl:h-[180px] xl:bg-transparent xl:p-0 ${t.posisi} ${t.warna}`}
                >
                  <h3
                    className={`font-pagkaki text-[24px] leading-[32px] tracking-[0.35px] sm:text-[29px] xl:absolute xl:top-[30px] xl:left-[21px] xl:h-[47px] xl:w-[305px] ${TENGAH_V}`}
                  >
                    {t.judul}
                  </h3>
                  <p className={`mt-2 font-averia leading-[1.15] text-[16px] sm:text-[18px] xl:absolute xl:top-[92px] xl:left-[21px] xl:mt-0 ${t.lebarIsi}`}>
                    {t.isi}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:mt-0 xl:block">
              {DAFTAR.map((d) => (
                <div
                  key={d.judul}
                  className={`ta-gulir rounded-[21px] bg-[#fdecd0]/10 p-5 xl:absolute xl:top-[470px] xl:h-[240px] xl:w-[547px] xl:overflow-clip xl:bg-transparent xl:p-0 ${d.kotak}`}
                >
                  <h3
                    className={`font-pagkaki text-[24px] leading-[31px] tracking-[0.35px] text-[#084973] sm:text-[28px] xl:absolute xl:top-[20px] xl:left-[26px] ${TENGAH_V} ${d.judulKelas}`}
                  >
                    {d.judul}
                  </h3>
                  <ul
                    className={`mt-3 font-averia leading-[1.15] text-[17px] text-[#5c4434] xl:absolute xl:left-[28px] xl:mt-0 ${d.isiKelas}`}
                  >
                    {d.butir.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Final • Pintu Keluar Gua */}
          <section className="px-4 pt-8 pb-20 text-center xl:absolute xl:top-[3036px] xl:left-0 xl:h-[278px] xl:w-full xl:p-0">
            <p
              className={`font-pagkaki text-[18px] text-[#ffc20a] text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] sm:text-[23px] ${TENGAH_H} xl:left-[calc(50%+0.5px)] xl:top-[8px] xl:h-[32px] xl:w-[329px] xl:whitespace-nowrap`}
            >
              PERJALANANNYA BELUM BERAKHIR
            </p>
            <h2
              className={`ta-gulir mt-3 font-pagkaki text-[34px] leading-[1.05] tracking-[2px] text-[#084973] text-shadow-[0px_4px_4px_rgba(0,0,0,0.3)] sm:text-[44px] xl:mt-0 xl:text-[55px] xl:leading-[44px] xl:tracking-[3px] ${TENGAH_H} ${TENGAH_V} xl:top-[56px] xl:h-[57px] xl:w-[1112px]`}
            >
              JELAJAHI NEOFEST LEBIH JAUH
            </h2>
            <p
              className={`mx-auto mt-3 max-w-[650px] font-averia leading-[1.15] text-[16px] text-[#593a2e] text-shadow-[0px_4px_2px_rgba(0,0,0,0.2)] sm:text-[18px] xl:mt-0 ${TENGAH_H} xl:top-[107px] xl:h-[39px] xl:w-[650px]`}
            >
              Temukan kegiatan yang sesuai denganmu dan bergabunglah pada hari
              festival.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2 xl:mt-0 xl:block">
              {TOMBOL.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`ta-tombol ${t.href === "/presensi" ? "ta-colek" : ""} relative block h-[78px] w-[188px] transition-transform duration-200 xl:absolute ${t.hover} ${t.posisi}`}
                >
                  <Image src={t.gambar} alt="" fill sizes="188px" />
                  <span
                    className={`absolute inset-x-0 ${t.teksTop} font-averia text-[16px] leading-5 font-bold text-[#084973]`}
                  >
                    {t.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
