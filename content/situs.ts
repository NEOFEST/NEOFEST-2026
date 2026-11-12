// Data footer. Diisi tim konten; tampilan di components/Footer.tsx tidak perlu diubah.
// BELUM DIISI: alamat, narahubung, dan media sosial menunggu data dari panitia.
// Jangan mengarang isinya. Selama kosong, footer menampilkan "belum diisi".

type Tautan = { label: string; url: string };

export const situs: {
  penyelenggara: string;
  alamat: string;
  narahubung: Tautan[]; // url: "https://wa.me/62..." atau "tel:+62..."
  medsos: Tautan[]; // url: "https://instagram.com/..."
} = {
  penyelenggara: "KM ITERA",
  alamat: "",
  narahubung: [],
  medsos: [],
};
