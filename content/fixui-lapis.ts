// Lapisan gambar dari Figma frame 633:214 (kanvas 1280x3595, origin -629,95).
// Setiap PNG di public/images/beranda-fixui/layers/ transparan dan siap
// disusun sebagai lapisan absolute; z menentukan tumpang-tindib.
// Koordinat x,y,w,h relatif kanvas (skala 1; export Figma pakai scale 2).

export type Lapisan = {
  id: string;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
};

export const lapisanFixUi: Lapisan[] = [
  { id: "langit", src: "/images/beranda-fixui/layers/langit.png", x: 0, y: 0, w: 1280, h: 1293, z: 1 },
  { id: "pulau", src: "/images/beranda-fixui/layers/pulau.png", x: 0, y: 295, w: 1259, h: 678, z: 2 },
  { id: "pekan-bg", src: "/images/beranda-fixui/layers/pekan-bg.png", x: 0, y: 1060, w: 1280, h: 644, z: 3 },
  { id: "badge", src: "/images/beranda-fixui/layers/badge.png", x: 462, y: 1133, w: 355, h: 93, z: 4 },
  { id: "papan", src: "/images/beranda-fixui/layers/papan.png", x: 239, y: 1314, w: 802, h: 369, z: 5 },
  { id: "cave-ribbon", src: "/images/beranda-fixui/layers/cave-ribbon.png", x: 0, y: 2061, w: 1280, h: 1068, z: 6 },
  { id: "gua", src: "/images/beranda-fixui/layers/gua.png", x: 0, y: 1629, w: 1281, h: 1962, z: 5 },
  { id: "batu", src: "/images/beranda-fixui/layers/batu.png", x: 49, y: 2217, w: 1167, h: 296, z: 7 },
  { id: "sponsor", src: "/images/beranda-fixui/layers/sponsor.png", x: 0, y: 2787, w: 1279, h: 476, z: 8 },
  { id: "footer", src: "/images/beranda-fixui/layers/footer.png", x: -2, y: 3395, w: 1286, h: 200, z: 9 },
  { id: "tombol", src: "/images/beranda-fixui/layers/tombol.png", x: 420, y: 910, w: 440, h: 867, z: 10 },
];
