#!/usr/bin/env python3
"""Export non-text leaf layers (VECTOR/RECTANGLE/ELLIPSE) from Figma node 633:214
and composite into one background 1280x3595 JPEG. TEXT/GROUP/FRAME/INSTANCE are
treated as containers and never exported, so embedded text never reaches the bg."""

import io
import json
import os
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.request import Request, urlopen

from PIL import Image

FILE_KEY = "M3uHjnNa8EHBtVehLF5sXd"
NODE_ID = "633:214"
FRAME_X, FRAME_Y = -629, 95
CANVAS_W, CANVAS_H = 1280, 3595
OUT_PATH = "public/images/beranda-fixui/bg.jpg"
OUT_QUALITY = 88
BATCH = 100


def read_token():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(root, ".figma-api-key")) as f:
        return f.read().strip()


def figma_get(path, token):
    url = f"https://api.figma.com/v1{path}"
    req = Request(url, headers={"X-Figma-Token": token})
    with urlopen(req, timeout=60) as resp:
        return resp.read()


def collect_leaves(node, out):
    t = node.get("type")
    if t in ("VECTOR", "RECTANGLE", "ELLIPSE"):
        out.append(node)
        return
    for child in node.get("children", []) or []:
        collect_leaves(child, out)


def fetch_images(ids, token):
    """Return dict id -> image url in batches of max BATCH."""
    urls = {}
    for i in range(0, len(ids), BATCH):
        batch = ids[i:i + BATCH]
        qs = ",".join(batch)
        data = json.loads(
            figma_get(
                f"/images/{FILE_KEY}?ids={qs}&format=png&scale=1", token
            )
        )
        if data.get("err"):
            raise RuntimeError(f"figma images error: {data['err']}")
        urls.update(data.get("images", {}) or {})
    return urls


def download(url):
    with urlopen(url, timeout=60) as resp:
        return resp.read()


def main():
    token = read_token()

    data = json.loads(
        figma_get(f"/files/{FILE_KEY}/nodes?ids={NODE_ID}&depth=6", token)
    )
    document = data["nodes"][NODE_ID]["document"]

    leaves = []
    collect_leaves(document, leaves)
    print(f"Leaves exported: {len(leaves)}")

    ids = [leaf["id"] for leaf in leaves]
    image_urls = fetch_images(ids, token)

    # Download in parallel, keep results aligned to traversal order.
    layers = [None] * len(leaves)
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = {}
        for idx, leaf in enumerate(leaves):
            url = image_urls.get(leaf["id"])
            if not url:
                print(f"SKIP (no image url): {leaf['id']} {leaf.get('name')}")
                continue
            futures[pool.submit(download, url)] = idx
        for fut in as_completed(futures):
            layers[futures[fut]] = fut.result()

    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    for leaf, blob in zip(leaves, layers):
        if blob is None:
            continue
        layer = Image.open(io.BytesIO(blob)).convert("RGBA")
        bbox = leaf.get("absoluteBoundingBox") or {}
        dx = int(round(bbox.get("x", FRAME_X) - FRAME_X))
        dy = int(round(bbox.get("y", FRAME_Y) - FRAME_Y))
        canvas.alpha_composite(layer, (dx, dy))

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    canvas.convert("RGB").save(OUT_PATH, "JPEG", quality=OUT_QUALITY)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
