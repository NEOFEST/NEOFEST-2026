#!/usr/bin/env python3
"""Export lapisan PNG transparan dari Figma node 1161:1309 dan tulis manifest.

Walk pohon dalam urutan dokumen (parent sebelum children). Kumpulkan items:
- VECTOR/RECTANGLE/ELLIPSE visible + absoluteBoundingBox -> diekspor via API images.
- FRAME/GROUP/INSTANCE visible + fill SOLID visible -> gambar persegi solid langsung
  di kanvas via PIL.ImageDraw (tidak diekspor via API, mencegah teks anak terbake).
- TEXT tidak pernah dikumpulkan (item maupun turunan).

Output: public/images/registrasi-fixui/layers/latar.png (PNG transparan 1280x3840)
dan content/registrasi-lapis.ts manifest. Region navbar (y<66) & footer (y>3640)
alpha=0.
"""

import io
import json
import os
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.request import Request, urlopen

from PIL import Image, ImageDraw

FILE_KEY = "M3uHjnNa8EHBtVehLF5sXd"
NODE_ID = "1161:1309"
FRAME_X, FRAME_Y = 5493, 95
W, H = 1280, 3840
SCALE = 2
OUT = "public/images/registrasi-fixui/layers"
MANIFEST = "content/registrasi-lapis.ts"
BATCH = 100


def read_token():
    env_key = os.environ.get("FIGMA_API_KEY", "").strip()
    if env_key:
        return env_key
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


def solid_fill(node):
    for f in node.get("fills") or []:
        if f.get("type") == "SOLID" and f.get("visible", True):
            return f
    return None


SKIP_IDS = {"1161:3333"}


def walk(node, items):
    if node.get("id") in SKIP_IDS:
        return
    t = node.get("type")
    if t == "TEXT":
        return
    bb = node.get("absoluteBoundingBox")
    if node.get("visible", True) and bb:
        if t in ("VECTOR", "RECTANGLE", "ELLIPSE"):
            items.append({"kind": "vector", "id": node["id"], "bbox": bb})
        elif t in ("FRAME", "GROUP", "INSTANCE"):
            f = solid_fill(node)
            if f:
                items.append({
                    "kind": "solid",
                    "fill": f,
                    "bbox": bb,
                    "radius": float(node.get("cornerRadius") or 0),
                })
    for child in node.get("children") or []:
        walk(child, items)


def main():
    token = read_token()
    data = json.loads(
        figma_get(f"/files/{FILE_KEY}/nodes?ids={NODE_ID}&depth=10", token)
    )
    node_data = data["nodes"][NODE_ID]
    if "error" in node_data or "document" not in node_data:
        raise RuntimeError(f"figma nodes error: {node_data}")
    document = node_data["document"]

    items = []
    walk(document, items)

    vector_ids = [it["id"] for it in items if it["kind"] == "vector"]
    solid_count = len(items) - len(vector_ids)
    print(f"Total item: {len(items)} (vektor {len(vector_ids)}, solid {solid_count})")
    print(f"Total id untuk diekspor: {len(vector_ids)}")

    image_urls = fetch_images(vector_ids, token)

    blobs = {}
    if vector_ids:
        with ThreadPoolExecutor(max_workers=8) as pool:
            fut_map = {}
            for nid in vector_ids:
                url = image_urls.get(nid)
                if not url:
                    print(f"SKIP (no image url): {nid}")
                    continue
                fut_map[pool.submit(download, url)] = nid
            for fut in as_completed(fut_map):
                blobs[fut_map[fut]] = fut.result()
        print(f"Downloaded: {len(blobs)}/{len(vector_ids)}")

    os.makedirs(OUT, exist_ok=True)
    W2, H2 = W * SCALE, H * SCALE
    canvas = Image.new("RGBA", (W2, H2), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)

    for it in items:
        bb = it["bbox"]
        dx = round((bb["x"] - FRAME_X) * SCALE)
        dy = round((bb["y"] - FRAME_Y) * SCALE)
        rw = round(bb["width"] * SCALE)
        rh = round(bb["height"] * SCALE)
        if rw <= 0 or rh <= 0:
            print(f"SKIP (zero ukuran): {it['id']}")
            continue
        if it["kind"] == "vector":
            blob = blobs.get(it["id"])
            if blob is None:
                continue
            layer = Image.open(io.BytesIO(blob)).convert("RGBA")
            if layer.size != (rw, rh):
                layer = layer.resize((rw, rh), Image.LANCZOS)
            canvas.alpha_composite(layer, (dx, dy))
        else:
            f = it["fill"]
            c = f["color"]
            r = round(c["r"] * 255)
            g = round(c["g"] * 255)
            b = round(c["b"] * 255)
            a = round(f.get("opacity", 1) * 255)
            rad = round(it.get("radius", 0) * SCALE)
            if rad > 0:
                draw.rounded_rectangle([dx, dy, dx + rw, dy + rh], radius=rad, fill=(r, g, b, a))
            else:
                draw.rectangle([dx, dy, dx + rw, dy + rh], fill=(r, g, b, a))

    # Region navbar (y < 66) & footer (y >= 3640) diset alpha=0 agar
    # tidak ada navbar/footer palsu yang terbake; halaman memakai
    # komponen resmi Navbar dan Footer dari project.
    import numpy as np
    arr = np.array(canvas)
    arr[0:int(round(66 * SCALE)), :, 3] = 0
    arr[int(round(3640 * SCALE)):, :, 3] = 0
    canvas = Image.fromarray(arr)

    canvas = canvas.resize((W, H), Image.LANCZOS)
    out_path = os.path.join(OUT, "latar.png")
    canvas.save(out_path, "PNG")
    print(f"Saved {out_path} {canvas.size} {canvas.mode}")

    lines = [
        "// Lapisan visual dari Figma frame 1161:1309 (kanvas 1280x3840, origin 5493,95).",
        "// PNG transparan tanpa teks; navbar dan footer termasuk lapisan, teks jadi HTML overlay.",
        "",
        "export type LapisanRegistrasi = {",
        "  id: string;",
        "  src: string;",
        "  x: number;",
        "  y: number;",
        "  w: number;",
        "  h: number;",
        "  z: number;",
        "};",
        "",
        "export const lapisanRegistrasi: LapisanRegistrasi[] = [",
        '  { id: "latar", src: "/images/registrasi-fixui/layers/latar.png", x: 0, y: 0, w: 1280, h: 3840, z: 1 },',
        "];",
        "",
    ]
    with open(MANIFEST, "w") as f:
        f.write("\n".join(lines))
    print(f"Wrote {MANIFEST}")


if __name__ == "__main__":
    main()
