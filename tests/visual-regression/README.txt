Visual regression comparison - NEOFEST beranda
==============================================

File artefak di folder ini:
  figma-fixui-hires.png    referensi desain Figma (scale=2)
  local-layers-final2.png  hasil render lokal terbaru (layered)
  final-b2.png, final-b5.png banding lapisan (band 2 dan band 5)

Cara menjalankan perbandingan:

1. Export Figma (REST API)
   Figma REST API, scale=2, ambil node frame beranda, crop alpha bbox
   (0,1,2578,7193), resize ke 2560x7190. Simpan sebagai
   figma-fixui-hires.png.

2. Screenshot Chromium headless
   headless Chrome dengan --force-device-scale-factor=2, ambil screenshot
   halaman beranda, crop (0,132,2560,7322). Simpan sebagai
   local-layers-final2.png.

3. Hitung MAE dengan PIL
   Buka kedua gambar dengan PIL, konversi ke RGB/ grayscale, pastikan ukuran
   sama, hitung mean absolute error per piksel. Bandingkan hasil dengan
   metrics.json (mae.baseline_flat_bg dan mae.layered_current, serta
   bands_current).

   Contoh perhitungan MAE (Python + PIL):
     from PIL import Image, ImageChops
     import numpy as np

     a = np.asarray(Image.open("figma-fixui-hires.png").convert("L")).astype(float)
     b = np.asarray(Image.open("local-layers-final2.png").convert("L")).astype(float)
     mae = float(np.mean(np.abs(a - b)))
     print("MAE:", mae)

4. Band kritis
   Band 30-40: sebelum 27.9, sesudah 7.97 (lihat metrics.json).

Catatan: Gunung restored via node 633:285 utuh; residual: gua ribbon,
font/line-break.
