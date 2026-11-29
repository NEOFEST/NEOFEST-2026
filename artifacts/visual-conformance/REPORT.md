# Laporan Deterministic Visual Conformance (DVC)

Tanggal: 2026-11-29
Status akhir: **FAIL** (bukan PASS; lihat Acceptance di bawah).

## Ruang lingkup dan sumber

- Sumber Figma: `M3uHjnNa8EHBtVehLF5sXd`, halaman target `17:2` “Fix UI/UX”.
- Beranda: frame `633:214`, 1280×3595.
- Tentang: frame `645:2592`, 1280×3595.
- Registrasi: frame `1161:1309`, 1280×3840.
- Pembaruan sumber: saat ekstraksi awal tidak ada frame registrasi di `17:2`; frame lama `1042:3295` dipakai sementara. Setelah frame `1161:1309` tersedia di `17:2`, semua aset, referensi, dan data teks Registrasi diregenerasi dari frame baru ini. Angka “initial” Registrasi di bawah berasal dari frame lama dan tidak sejajar langsung dengan angka final.

Ekstraksi machine-readable tersimpan di `source/figma-file.json` dan `source/{beranda,tentang,registrasi}.json` (node hierarchy, bbox relatif, layout, fill, stroke, efek, gaya teks, visibility). Referensi visual: `expected.png` per halaman, hasil render REST API Figma scale=2 yang dipotong tepat ke batas frame. Export mentah disimpan di `source/*-expected-raw.png`.

## Environment normalization

- Chromium/Helium 155, headless, `deviceScaleFactor: 2`, locale `en-US`, timezone UTC, `reducedMotion: reduce`, service workers diblokir.
- Viewport CSS 1280×3595 (Beranda/Tentang) dan 1280×3840 (Registrasi).
- Menunggu `document.fonts.ready`, decode semua gambar, dan 300ms settle sebelum screenshot.
- Animasi/transisi dinonaktifkan saat capture.
- Tidak ada resize screenshot: PNG aktual dan referensi keduanya 2560×7190 / 2560×7680.

## Root cause dan koreksi

### Beranda
- **Root cause dominan**: `scripts/build-fixui-layers.py` membangun lapisan `gua` dari daftar ID yang tidak lengkap. Node `633:222` (bidang coklat datar) ada, tetapi saudara-saudaranya `633:223`–`633:234` (pita coklat, bukit, mulut gua) tidak ikut terekspor. Ini menghasilkan area coklat polos di band y≈1900–2800 CSS.
- **Koreksi**: daftar ID `gua` diperluas ke seluruh Group 12 dan node pendukung; lapisan diregenerasi. MAE turun 5.66 → 4.37, tol2 mismatch 53.4% → 35.1%.
- **Perbaikan susulan**: urutan komposit `pulau` diubah mengikuti document order Figma (`265–268`, `316`, `373`). Sebelumnya vektor `633:265` (coretan `#FDECCF`) dan bayangan kartu foto ditumpuk di atas foto, sehingga muncul coretan putih serta potongan awan/bayangan yang tidak ada di Figma. Setelah regenerasi, keduanya hilang.
- Perbaikan lain: atribut `data-figma-node` ditambahkan ke overlay teks, tombol, batu pilar, dan lapisan gambar. Kanvas kini memakai `mx-[calc(50%-50vw)] + w-screen` dan font `vw`, penuh pada viewport lebar (terverifikasi 1758px) tanpa mengubah hasil pada 1280px.

### Tentang
- Halaman ini tidak memakai `components/tentang/DesainTentang.tsx`; implementasinya ada langsung di `app/tentang/page.tsx`. Chrome global sengaja tetap aktif di halaman ini.
- **Root cause dominan**: kanvas `3321px` adalah crop dari frame `3595px` dengan 74px teratas berada di balik navbar. Margin root `-my-8` membuat kanvas mulai di y=45, seharusnya y=74.
- **Koreksi**: `-my-8` → `-mt-[3px] -mb-8`. MAE turun 7.21 → 2.69, raw mismatch 91.3% → 83.8%.
- 10 violation terbuka tersisa pada node tombol CTA (`I645:2890;514:227`, `I645:2891;514:237`), node teks batu (`I645:2894;647:390/391`), dan satu node description. Bbox Figma mencakup area bayangan SVG/line-height; belum diselesaikan tanpa bukti geometri tambahan.

### Registrasi
- **Root cause 1**: `Chrome.tsx` menambahkan Navbar 77px dan Footer 225px di luar kanvas, sehingga tinggi dokumen 4052 CSS px, bukan 3840. Navbar/footer Figma sebenarnya berada di dalam frame.
- **Root cause 2**: data teks lama memakai node-id dan geometri frame `1042:3295` yang sudah usang, termasuk badge nomor prototipe dan font `Luckiest Guy` pada CTA.
- **Root cause 3**: lapisan `latar.png` lama menyembunyikan region footer, sehingga footer kuning Figma tidak tampil.
- **Koreksi akhir**: frame `1161:1309` dipakai sebagai source of truth. Semua lapisan, referensi `expected.png`, dan data teks digenerasi ulang dari frame ini. Chrome global disembunyikan di `/registrasi`; navbar/footer Figma dirender sebagai tautan HTML di dalam kanvas; `latar.png` diregenerasi tanpa mask; `footer-bg.png` yang sudah tidak relevan dihapus; delapan kartu kategori dan tombol Google memakai node-id baru. Violation properti 89 → 0, MAE (terhadap frame baru) 4.02. Kanvas juga dibuat penuh viewport seperti Beranda.

## Hasil per halaman

| Halaman | Frame | Raw mismatch awal | Raw mismatch akhir | MAE awal → akhir | Node mapping | Violation awal → akhir |
|---|---|---|---|---|---|---|
| Beranda | `633:214` | 97.98% | 96.18% | 5.66 → 4.33 | 47 elemen (32/43 teks, 74.4%) | 38 → 38 (20 substitusi komponen, 18 override disengaja) |
| Tentang | `645:2592` | 91.35% | 83.77% | 7.21 → 2.69 | 20 elemen (20/59 teks, 33.9%) | 35 → 10 (semua OPEN) |
| Registrasi | `1161:1309` | frame lama: SIZE_MISMATCH; diagnostic crop 98.18% | 96.22% | 14.15 → 4.02 | 72 elemen (62/62 teks, 100%) | 89 → 0 |

Angka “final” diambil dari screenshot produksi (`next start` port 3200), bukan dev server.

`diff-before.png` Registrasi dibuat dari crop aktual ke batas frame **hanya sebagai diagnostik**; baseline Figma tidak diubah dan ukuran aslinya tetap tercatat di `pixels-before.json` sebagai `SIZE_MISMATCH`.

## Pixel mismatch mentah vs adjusted

Raw mismatch dihitung dengan toleransi 0 (semua kanal RGB harus identik). Adjusted mismatch memakai `max(|ΔR|,|ΔG|,|ΔB|) > toleransi` dan hanya untuk dokumentasi perbedaan rasterisasi/hinting; threshold tidak dilonggarkan untuk menyatakan lulus.

| Halaman | tol=0 | tol=2 | tol=4 | tol=8 | tol=12 |
|---|---|---|---|---|---|
| Beranda | 96.19% | 35.07% | 25.90% | 19.02% | 16.03% |
| Tentang | 83.77% | 18.01% | 14.96% | 12.13% | 10.85% |
| Registrasi | 96.22% | 32.55% | 21.33% | 13.47% | 10.16% |

Bahkan adjusted mismatch terbaik (tol=12) masih jauh di atas target 0.1%. Selisih ini tidak diabaikan dan tidak dinyatakan sebagai kebetulan; ia menjadi alasan status FAIL.

## Verifikasi fungsional dan build

- `npm run typecheck` — PASS.
- `npm run lint` — PASS.
- `npm test` — PASS (3 file, 13 test).
- `npm run build` — PASS (8 route).
- `scripts/functional-check.mjs` dijalankan terhadap production server (`next start`, port 3200) dan menghasilkan `functional-regression.json`: klik `Tentang` → `/tentang`, klik `Registrasi` → `/registrasi`, 8 kartu kategori dengan href sah dan klik kartu → `?kategori=expo-program-studi#cara-mendaftar`, 0 dead link, 0 overflow horizontal, 0 console error, 0 failed response. 404 favicon yang sebelumnya muncul dihilangkan dengan `app/icon.png`.
- Catatan: `imagesComplete` lebih kecil dari `imagesTotal` karena gambar lazy/offscreen tidak langsung di-decode pada viewport 900px; tidak ada gambar rusak yang terdeteksi dalam capture DPR 2 pada `capture.mjs`.

## Acceptance

| Kriteria | Hasil |
|---|---|
| Page coverage | 3/3 |
| Visual node mapping coverage | Tidak penuh: 74.4% / 33.9% / 100% |
| Geometry deviation ≤ 1px | Tidak terpenuhi: 10 violation Tentang terbuka |
| Baseline mutation | 0 |
| Pixel mismatch ≤ 0.1% | Tidak terpenuhi |
| Functional regressions 0 | 0 pada production server |
| Unresolved violations 0 | Tidak terpenuhi |

Status: **FAIL**. Tidak ada klaim keberhasilan yang dibuat tanpa evidence.

## Cara Reproduksi

```bash
# 1. Server (pastikan tidak bentrok dengan port lain)
npm run dev -- -p 3100

# 2. Ekstraksi sumber Figma (membutuhkan token di .figma-api-key)
python3 artifacts/visual-conformance/scripts/extract_source.py

# 3. Regenerasi aset lapisan yang diperbaiki
python3 scripts/build-fixui-layers.py
python3 scripts/build-registrasi-layers.py
python3 scripts/regen-registrasi-teks.py
# Hapus cache image Next sebelum memverifikasi:
rm -rf .next/dev/cache/images .next/cache/images

# 4. Build + production server (angka final diambil dari sini)
npm run build
npm run start -- -p 3200

# 5. Capture + inspeksi + komparasi
node artifacts/visual-conformance/scripts/capture.mjs beranda http://localhost:3200/ artifacts/visual-conformance/beranda/after.png
node artifacts/visual-conformance/scripts/capture.mjs tentang http://localhost:3200/tentang artifacts/visual-conformance/tentang/after.png
node artifacts/visual-conformance/scripts/capture.mjs registrasi http://localhost:3200/registrasi artifacts/visual-conformance/registrasi/after.png
node artifacts/visual-conformance/scripts/inspect_props.mjs beranda http://localhost:3100/ artifacts/visual-conformance/beranda/violations.json
node artifacts/visual-conformance/scripts/inspect_props.mjs tentang http://localhost:3100/tentang artifacts/visual-conformance/tentang/violations.json
node artifacts/visual-conformance/scripts/inspect_props.mjs registrasi http://localhost:3100/registrasi artifacts/visual-conformance/registrasi/violations.json
for p in beranda tentang registrasi; do python3 artifacts/visual-conformance/scripts/triage.py $p; done
for p in beranda tentang registrasi; do python3 artifacts/visual-conformance/scripts/compare.py artifacts/visual-conformance/$p/expected.png artifacts/visual-conformance/$p/after.png artifacts/visual-conformance/$p/diff-after.png artifacts/visual-conformance/$p/pixels-after.json 0; done

# 6. Functional regression + verifikasi kode
node artifacts/visual-conformance/scripts/functional-check.mjs http://localhost:3200
npm run typecheck && npm run lint && npm test
```

## Keterbatasan

- Pixel comparison memakai PIL/ImageChops, bukan Pixelmatch, karena PIL sudah tersedia; metode ini ekuivalen untuk per-bandingan per-piksel RGB.
- Tidak ada frame Figma registrasi di halaman target `fix ui/ux`.
- Font hinting dan rasterisasi Chromium vs Figma tidak dapat dibuat identik hanya dengan CSS; adjusted metrics dilaporkan terpisah.
- Sisa violation Tentang belum terselesaikan; status tidak diubah menjadi PASS.
