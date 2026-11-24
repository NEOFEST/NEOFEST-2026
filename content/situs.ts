// Data footer. Diisi tim konten; tampilan di components/Footer.tsx tidak perlu diubah.
// Teks deskripsi, lokasi, kontak, media teks, badge, hak cipta, dan tautan bawah
// berasal dari desain Figma node 17:5251. Jangan mengarang isinya.
// Field lama (alamat, narahubung, medsos) dipertahankan untuk kompatibilitas.

type Tautan = { label: string; url: string };

export const situs: {
  penyelenggara: string;
  alamat: string;
  narahubung: Tautan[]; // url: "https://wa.me/62..." atau "tel:+62..."
  medsos: Tautan[]; // url: "https://instagram.com/..."
  deskripsi: string;
  lokasi: string[];
  kontak: string[];
  mediaTeks: string[];
  kontakTautan: { label: string; href: string }[];
  medosTautan: { label: string; href: string }[];
  badge: string;
  hakCipta: string;
  tautanBawah: string[];
} = {
  penyelenggara: "KM ITERA",
  alamat: "",
  narahubung: [],
  medsos: [],
  deskripsi:
    "Pesta karya, kompetisi dan parade seni tahunan mahasiswa Institut Teknologi Sumatera persembahan resmi Kabinet KM ITERA.",
  lokasi: [
    "(Gedung Labtek / Sekretariat KM ITERA)",
    "Jl. Terusan Ryacudu, Way Hui, Kec. Jati Agung, Kab. Lampung Selatan, Lampung 35365",
    "[KAMPUS ITERA MANDIRI]",
  ],
  kontak: [
    "Surel: neofest@itera.ac.id",
    "Narahubung: +62 812-3456-7890 (Humas)",
    "Sekretariat: km@itera.ac.id",
  ],
  mediaTeks: [
    "IG: @neofest.itera",
    "TikTok: @neofest.itera",
    "Kanal: KM ITERA Official",
  ],
  kontakTautan: [
    { label: "Surel: neofest@itera.ac.id", href: "mailto:neofest@itera.ac.id" },
    { label: "Narahubung: +62 812-3456-7890 (Humas)", href: "tel:+6281234567890" },
    { label: "Sekretariat: km@itera.ac.id", href: "mailto:km@itera.ac.id" },
  ],
  medosTautan: [
    { label: "IG: @neofest.itera", href: "https://instagram.com/neofest.itera" },
    { label: "TikTok: @neofest.itera", href: "https://www.tiktok.com/@neofest.itera" },
  ],
  badge: "[ KABINET KM ITERA 2024/2025 ]",
  hakCipta:
    "© 2025 NEOFEST KM ITERA. Hak Cipta Dilindungi Undang-Undang. [Wireframe Build]",
  tautanBawah: ["Pemberitahuan Privasi", "Panduan Festival", "Integrasi Kampus"],
};
