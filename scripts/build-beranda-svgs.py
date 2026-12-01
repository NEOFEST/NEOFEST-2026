#!/usr/bin/env python3
"""Ekstrak aset SVG murni (tanpa teks dan tanpa rasterisasi) dari Figma node 633:214."""

import json
import os
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.request import Request, urlopen

FILE_KEY = "M3uHjnNa8EHBtVehLF5sXd"
NODE_ID = "633:214"
OUT_DIR = "public/images/beranda-fixui/assets"
BATCH = 80


def read_token() -> str:
    env_key = os.environ.get("FIGMA_API_KEY", "").strip()
    if env_key:
        return env_key
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    key_path = os.path.join(root, ".figma-api-key")
    if os.path.exists(key_path):
        with open(key_path, encoding="utf-8") as f:
            return f.read().strip()
    raise RuntimeError("FIGMA_API_KEY atau .figma-api-key tidak ditemukan")


def figma_get(path: str, token: str) -> bytes:
    req = Request(f"https://api.figma.com/v1{path}", headers={"X-Figma-Token": token})
    with urlopen(req, timeout=60) as resp:
        return resp.read()


def fetch_svgs(ids: list[str], token: str) -> dict[str, str]:
    urls: dict[str, str] = {}
    for i in range(0, len(ids), BATCH):
        batch = ids[i : i + BATCH]
        data = json.loads(
            figma_get(
                f"/images/{FILE_KEY}?ids={','.join(batch)}&format=svg&use_absolute_bounds=true",
                token,
            )
        )
        if data.get("err"):
            raise RuntimeError(f"figma svg error: {data['err']}")
        for k, u in (data.get("images") or {}).items():
            if u:
                urls[k] = u
    out: dict[str, str] = {}

    def dl(item: tuple[str, str]) -> tuple[str, str]:
        k, u = item
        with urlopen(u, timeout=60) as resp:
            return k, resp.read().decode("utf-8", errors="replace")

    with ThreadPoolExecutor(max_workers=12) as pool:
        futs = [pool.submit(dl, item) for item in urls.items()]
        for fut in as_completed(futs):
            k, text = fut.result()
            out[k] = text
    return out


def extract_inner_and_namespace(svg: str, prefix: str) -> tuple[str, str]:
    """Ambil isi dalam <svg>...</svg> dan beri prefiks semua id lokal agar bebas tabrakan."""
    # Tangkap seluruh id="..." di dalam defs/elements
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f"{prefix}_{old_id}"
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f"url(#{old_id})", f"url(#{new_id})")
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    vb_m = re.search(r'viewBox="([^"]+)"', svg)
    vb = vb_m.group(1) if vb_m else "0 0 0 0"
    inner_m = re.search(r"<svg[^>]*>([\s\S]*)</svg>", svg)
    inner = inner_m.group(1).strip() if inner_m else ""
    return vb, inner


def pad_svg_viewbox(svg: str, x: float, y: float, w: float, h: float) -> str:
    """Perluas viewBox SVG berfilter drop-shadow/inner-shadow agar tidak terpotong sambil menjaga width/height."""
    svg = re.sub(
        r'width="[^"]+"\s+height="[^"]+"\s+viewBox="[^"]+"',
        f'width="{w}" height="{h}" viewBox="{x} {y} {w} {h}"',
        svg,
        count=1,
    )
    return svg


def main() -> None:
    token = read_token()
    data = json.loads(figma_get(f"/files/{FILE_KEY}/nodes?ids={NODE_ID}&depth=5", token))
    doc = data["nodes"][NODE_ID]["document"]
    fx, fy = doc["absoluteBoundingBox"]["x"], doc["absoluteBoundingBox"]["y"]

    # 1. Kumpulkan node latar vektor index 0..55 (633:215..284 dalam urutan paint Figma)
    bg_nodes = []
    rock_groups = {}
    extra_nodes = {}
    for idx, child in enumerate(doc.get("children") or []):
        cid = child["id"]
        if cid in {"633:215", "633:216", "633:217", "633:218", "633:219", "633:220", "633:235", "633:236", "633:237", "633:238", "633:239"} or (
            240 <= int(cid.split(":")[1]) <= 284 if cid.startswith("633:") else False
        ):
            if child.get("visible", True) and child.get("absoluteBoundingBox"):
                bg_nodes.append(child)
        elif cid in {"633:2215", "633:2216", "633:2217", "633:2218"}:
            # Ambil hanya vektor faset batu (anak langsung Group artwork, abaikan group teks 464:100/157/214/269)
            art = (child.get("children") or [None])[0]
            if art:
                facets = [
                    ch
                    for ch in (art.get("children") or [])
                    if ch.get("type") in ("VECTOR", "RECTANGLE", "ELLIPSE") and ch.get("visible", True)
                ]
                rock_groups[cid] = {"bbox": child["absoluteBoundingBox"], "facets": facets}
        elif cid == "633:379":
            def walk_extra(n: dict) -> None:
                if n.get("id") in {"633:1287", "633:2201"}:
                    extra_nodes[n["id"]] = n
                for ch in n.get("children") or []:
                    walk_extra(ch)
            walk_extra(child)

    all_ids = [n["id"] for n in bg_nodes]
    for rg in rock_groups.values():
        all_ids.extend(f["id"] for f in rg["facets"])
    all_ids.extend(["I633:2214;460:71", "633:1287", "633:2201"])

    print(f"Mengunduh {len(all_ids)} SVG vektor dari Figma...")
    svgs = fetch_svgs(all_ids, token)
    os.makedirs(OUT_DIR, exist_ok=True)

    # 2. Gabung background langit + bukit + gua menjadi latar-vektor.svg
    bg_parts = []
    for i, node in enumerate(bg_nodes):
        nid = node["id"]
        svg = svgs.get(nid)
        if not svg:
            continue
        bb = node["absoluteBoundingBox"]
        dx = bb["x"] - fx
        dy = bb["y"] - fy
        _, inner = extract_inner_and_namespace(svg, f"bg{i}")
        bg_parts.append(f'<g transform="translate({dx:.3f},{dy:.3f})">\n{inner}\n</g>')

    latar_svg = (
        '<svg width="1280" height="3595" viewBox="0 0 1280 3595" preserveAspectRatio="none" fill="none" '
        'xmlns="http://www.w3.org/2000/svg">\n'
        + "\n".join(bg_parts)
        + "\n</svg>\n"
    )
    latar_path = os.path.join(OUT_DIR, "latar-vektor.svg")
    with open(latar_path, "w", encoding="utf-8") as f:
        f.write(latar_svg)
    print(f"Saved {latar_path} ({os.path.getsize(latar_path) // 1024} KB)")

    # 3. Gabung batu-1..4.svg murni (bebas teks)
    rock_names = {
        "633:2215": "batu-1.svg",
        "633:2216": "batu-2.svg",
        "633:2217": "batu-3.svg",
        "633:2218": "batu-4.svg",
    }
    for cid, fname in rock_names.items():
        rg = rock_groups[cid]
        rbb = rg["bbox"]
        rx, ry, rw, rh = rbb["x"], rbb["y"], rbb["width"], rbb["height"]
        parts = []
        for idx, fc in enumerate(rg["facets"]):
            svg = svgs.get(fc["id"])
            if not svg:
                continue
            fbb = fc["absoluteBoundingBox"]
            dx = fbb["x"] - rx
            dy = fbb["y"] - ry
            _, inner = extract_inner_and_namespace(svg, f"{fname[:-4]}_{idx}")
            parts.append(f'<g transform="translate({dx:.3f},{dy:.3f})">{inner}</g>')
        rsvg = (
            f'<svg width="{rw:.0f}" height="{rh:.0f}" viewBox="0 0 {rw:.2f} {rh:.2f}" fill="none" xmlns="http://www.w3.org/2000/svg">\n'
            + "\n".join(parts)
            + "\n</svg>\n"
        )
        rpath = os.path.join(OUT_DIR, fname)
        with open(rpath, "w", encoding="utf-8") as f:
            f.write(rsvg)
        print(f"Saved {rpath} ({os.path.getsize(rpath) // 1024} KB)")

    # 4. Selengkapnya SVG dengan viewBox anti-clipping
    sel_svg = pad_svg_viewbox(svgs["I633:2214;460:71"], -10, -2, 217, 78)
    with open(os.path.join(OUT_DIR, "btn-selengkapnya-bg.svg"), "w", encoding="utf-8") as f:
        f.write(sel_svg)
    print("Saved btn-selengkapnya-bg.svg")

    # 5. Arc Sponsor & Media SVG dengan padding shadow
    sp_bb = extra_nodes["633:1287"]["absoluteBoundingBox"]
    sp_svg = pad_svg_viewbox(svgs["633:1287"], -6, -3, round(sp_bb["width"] + 12, 2), round(sp_bb["height"] + 10, 2))
    with open(os.path.join(OUT_DIR, "sponsor-arc.svg"), "w", encoding="utf-8") as f:
        f.write(sp_svg)
    print("Saved sponsor-arc.svg", sp_bb["width"], sp_bb["height"])

    md_bb = extra_nodes["633:2201"]["absoluteBoundingBox"]
    md_svg = pad_svg_viewbox(svgs["633:2201"], -6, -3, round(md_bb["width"] + 12, 2), round(md_bb["height"] + 10, 2))
    with open(os.path.join(OUT_DIR, "media-arc.svg"), "w", encoding="utf-8") as f:
        f.write(md_svg)
    print("Saved media-arc.svg", md_bb["width"], md_bb["height"])


if __name__ == "__main__":
    main()
