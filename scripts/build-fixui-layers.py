#!/usr/bin/env python3
"""Export lapisan PNG transparan dari Figma node 633:214 dan tulis manifest.

Hanya VECTOR/RECTANGLE/ELLIPSE visible yang diekspor (mode "daun"), teks
diabaikan agar tidak ada teks terbaca di lapisan. Mode "utuh" mengekspor node
apa adanya (gunung 633:285, papan kayu 286/290 yang bebas teks).

Setiap lapisan digabung di kanvas = union bbox anggotanya (export scale),
lalu opsi retained skala asli (keep_res=True) atau dikembalikan ke skala 1
untuk koordinat manifest 1280x3595. Tidak ada upscale; resolusi asli
pertahankan jika keep_res=True.
pekan-bg: gunung (633:285) kemudian area mask (286,290,294,299,304)
diset alpha=0 agar gunung tidak tampil di balik papan/teks/badge.

Output: public/images/beranda-fixui/layers/<nama>.png (PNG, transparan)
dan content/fixui-lapis.ts manifest. Aset SVG text-free ada di
public/images/beranda-fixui/assets/ (diekspor terpisah via MCP).
"""

import io
import json
import os
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.request import Request, urlopen

from PIL import Image

FILE_KEY = "M3uHjnNa8EHBtVehLF5sXd"
NODE_ID = "633:214"
FRAME_X, FRAME_Y = -629, 95
OUT_DIR = "public/images/beranda-fixui/layers"
MANIFEST = "content/fixui-lapis.ts"
BATCH = 100
DEFAULT_SCALE = 2

# (nama, mode, ids, mask_ids, scale, keep_res)
# mode "daun": kumpulkan daun VECTOR/RECTANGLE/ELLIPSE visible di bawah id
# mode "utuh":  ekspor node itu sendiri apa adanya
# keep_res=True: simpan PNG di resolusi export asli (tidak downsample ke skala 1)
LAYER_DEFS = [
    ("langit", "daun", [240, 241, 242, 243, 245, 246, 248, 249, 252, 253, 256,
                        260, 261, 262, 264, 273, 274, 275], [], DEFAULT_SCALE, False),
    # 265-268 dipindah ke sini saja (tidak ada duplikasi dengan langit).
    # Hero sky/island diekspor resolusi asli (scale 3, keep_res) tanpa upscale.
    ("pulau", "daun", [265, 266, 267, 268, 316, 373], [], 3, True),
    ("badge", "daun", [306], [], DEFAULT_SCALE, False),
    ("tombol", "daun", [2211, 2214], [], DEFAULT_SCALE, False),
    # Lapisan background tombol/link (text-free cloud shapes, SVG asli).
    ("tombol-bg", "daun", [2212, 2213], [], DEFAULT_SCALE, False),
    ("pekan-bg", "utuh", [285], [], DEFAULT_SCALE, False),
    ("cave-ribbon", "utuh", [216, 218, 219], [], DEFAULT_SCALE, False),
    ("papan", "utuh", [286, 290], [], DEFAULT_SCALE, False),
    # Group 12 (221-234) menyimpan pita coklat dan gua. 221 adalah langit biru
    # dan sudah ada di lapisan `langit`, jadi sengaja dikecualikan.
    ("gua", "daun", [215, 216, 217, 218, 219,
                     222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
                     235, 236, 237, 238, 239, 276, 284], [], DEFAULT_SCALE, False),
    ("batu", "daun", [2215, 2216, 2217, 2218], [], DEFAULT_SCALE, False),
    ("sponsor", "daun", [379, 2209, 2204], [], DEFAULT_SCALE, False),
    ("footer", "daun", [318], [], DEFAULT_SCALE, False),
]

Z_ORDER = {
    "langit": 1, "pulau": 2, "pekan-bg": 3, "badge": 4, "papan": 5,
    "gua": 5, "cave-ribbon": 6, "batu": 7, "sponsor": 8, "footer": 9,
    "tombol-bg": 9, "tombol": 10,
}


def read_token():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(root, ".figma-api-key")) as f:
        return f.read().strip()


def figma_get(path, token):
    url = f"https://api.figma.com/v1{path}"
    req = Request(url, headers={"X-Figma-Token": token})
    with urlopen(req, timeout=60) as resp:
        return resp.read()


def fetch_images(ids, token):
    urls = {}
    for i in range(0, len(ids), BATCH):
        batch = ids[i:i + BATCH]
        data = json.loads(
            figma_get(
                f"/images/{FILE_KEY}?ids={','.join(batch)}&format=png&scale={SCALE}",
                token,
            )
        )
        if data.get("err"):
            raise RuntimeError(f"figma images error: {data['err']}")
        urls.update(data.get("images") or {})
    return urls


def download(url):
    with urlopen(url, timeout=60) as resp:
        return resp.read()


def walk(node, by_id):
    by_id[node["id"]] = node
    for child in node.get("children") or []:
        walk(child, by_id)


def kumpulkan_daun(node, out):
    t = node.get("type")
    if t in ("VECTOR", "RECTANGLE", "ELLIPSE") and node.get("visible", True):
        bb = node.get("absoluteBoundingBox")
        if bb:
            out.append({"id": node["id"], "bbox": bb})
        return
    for child in node.get("children") or []:
        kumpulkan_daun(child, out)


def main():
    token = read_token()
    data = json.loads(
        figma_get(f"/files/{FILE_KEY}/nodes?ids={NODE_ID}&depth=6", token)
    )
    node_data = data["nodes"][NODE_ID]
    if "error" in node_data or "document" not in node_data:
        raise RuntimeError(f"figma nodes error: {node_data}")
    document = node_data["document"]

    by_id = {}
    walk(document, by_id)

    layers = []
    seen_ids = set()
    all_ids = []
    for nama, mode, ids, masks, scale, keep_res in LAYER_DEFS:
        info = {"nama": nama, "items": [], "masks": [], "scale": scale,
                "keep_res": keep_res}
        for nid in ids:
            key = f"633:{nid}"
            node = by_id.get(key)
            if node is None:
                print(f"SKIP (node tidak ditemukan): {key}")
                continue
            if mode == "daun":
                kumpulkan_daun(node, info["items"])
            else:
                bb = node.get("absoluteBoundingBox")
                if bb:
                    info["items"].append({"id": key, "bbox": bb})
        for nid in masks:
            key = f"633:{nid}"
            node = by_id.get(key)
            if node is None:
                print(f"SKIP mask (node tidak ditemukan): {key}")
                continue
            bb = node.get("absoluteBoundingBox")
            if bb:
                info["masks"].append({"id": key, "bbox": bb, "solid": True})
        layers.append(info)
        for it in info["items"] + info["masks"]:
            if it["id"] not in seen_ids:
                seen_ids.add(it["id"])
                all_ids.append(it["id"])

    print(f"Total id untuk diekspor: {len(all_ids)}")
    image_urls = fetch_images(all_ids, token)

    blobs = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        fut_map = {}
        for nid in all_ids:
            url = image_urls.get(nid)
            if not url:
                print(f"SKIP (no image url): {nid}")
                continue
            fut_map[pool.submit(download, url)] = nid
        for fut in as_completed(fut_map):
            blobs[fut_map[fut]] = fut.result()
    print(f"Downloaded: {len(blobs)}/{len(all_ids)}")

    os.makedirs(OUT_DIR, exist_ok=True)
    manifest_entries = []
    for info in layers:
        items = info["items"]
        if not items:
            print(f"SKIP (kosong): {info['nama']}")
            continue
        xs = [it["bbox"]["x"] for it in items]
        ys = [it["bbox"]["y"] for it in items]
        x2s = [it["bbox"]["x"] + it["bbox"]["width"] for it in items]
        y2s = [it["bbox"]["y"] + it["bbox"]["height"] for it in items]
        ox, oy = min(xs), min(ys)
        w1 = int(round(max(x2s) - ox))
        h1 = int(round(max(y2s) - oy))
        scale = info["scale"]
        w2, h2 = w1 * scale, h1 * scale

        canvas = Image.new("RGBA", (w2, h2), (0, 0, 0, 0))
        for it in items:
            blob = blobs.get(it["id"])
            if blob is None:
                continue
            layer = Image.open(io.BytesIO(blob)).convert("RGBA")
            bb = it["bbox"]
            dx = int(round((bb["x"] - ox) * scale))
            dy = int(round((bb["y"] - oy) * scale))
            canvas.alpha_composite(layer, (dx, dy))

        # pekan-bg: potong area mask agar transparan
        if info["masks"]:
            alpha = canvas.split()[3]
            zero = Image.new("L", (w2, h2), 0)
            holes = Image.new("L", (w2, h2), 0)
            for it in info["masks"]:
                bb = it["bbox"]
                dx = int(round((bb["x"] - ox) * scale))
                dy = int(round((bb["y"] - oy) * scale))
                rw = int(round(bb["width"] * scale))
                rh = int(round(bb["height"] * scale))
                if it.get("solid"):
                    holes.paste(255, (dx, dy, dx + rw, dy + rh))
                else:
                    blob = blobs.get(it["id"])
                    if blob is None:
                        continue
                    m = Image.open(io.BytesIO(blob)).convert("RGBA").split()[3]
                    holes.paste(m, (dx, dy))
            holes = holes.point(lambda p: 255 if p > 0 else 0)
            alpha = Image.composite(zero, alpha, holes)
            canvas.putalpha(alpha)

        # Downsample ke skala 1 hanya jika keep_res False; skip jika upscale.
        if not info["keep_res"] and (w2, h2) != (w1, h1):
            canvas = canvas.resize((w1, h1), Image.LANCZOS)

        out_path = os.path.join(OUT_DIR, f"{info['nama']}.png")
        canvas.save(out_path, "PNG")
        print(f"Saved {out_path} {canvas.size} {canvas.mode}")

        manifest_entries.append(
            {
                "id": info["nama"],
                "src": f"/images/beranda-fixui/layers/{info['nama']}.png",
                "x": int(round(ox - FRAME_X)),
                "y": int(round(oy - FRAME_Y)),
                "w": w1 if not info["keep_res"] else w2,
                "h": h1 if not info["keep_res"] else h2,
                "w_px": canvas.size[0],
                "h_px": canvas.size[1],
                "z": Z_ORDER[info["nama"]],
                "scale": scale,
                "keep_res": info["keep_res"],
            }
        )

    manifest_entries.sort(key=lambda e: e["z"])
    lines = [
        "// Lapisan gambar dari Figma frame 633:214 (kanvas 1280x3595, origin -629,95).",
        "// Setiap PNG di public/images/beranda-fixui/layers/ transparan dan siap",
        "// disusun sebagai lapisan absolute; z menentukan tumpang-tindib.",
        "// Koordinat x,y,w,h relatif kanvas (skala 1 kecuali keep_res=True).",
        "// w_px/h_px = dimensi aktual PNG (untuk keep_res, beda dengan w/h skala 1).",
        "// Aset SVG text-free (tombol-bg) ada di public/images/beranda-fixui/assets/.",
        "",
        "export type Lapisan = {",
        "  id: string;",
        "  src: string;",
        "  x: number;",
        "  y: number;",
        "  w: number;",
        "  h: number;",
        "  w_px: number;",
        "  h_px: number;",
        "  z: number;",
        "  scale: number;",
        "  keep_res: boolean;",
        "};",
        "",
        "export const lapisanFixUi: Lapisan[] = [",
    ]
    for e in manifest_entries:
        lines.append(
            f"  {{ id: \"{e['id']}\", src: \"{e['src']}\", x: {e['x']}, y: {e['y']}, "
            f"w: {e['w']}, h: {e['h']}, w_px: {e['w_px']}, h_px: {e['h_px']}, "
            f"z: {e['z']}, scale: {e['scale']}, keep_res: {e['keep_res']} }},"
        )
    lines.append("];")
    lines.append("")
    with open(MANIFEST, "w") as f:
        f.write("\n".join(lines))
    print(f"Wrote {MANIFEST} ({len(manifest_entries)} entri)")


if __name__ == "__main__":
    main()
