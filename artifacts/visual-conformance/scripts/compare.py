#!/usr/bin/env python3
"""Deterministic pixel comparator for DVC evidence (no LLM judgement).

Usage: python3 compare.py <expected.png> <actual.png> <diff.png> <report.json> [tolerance]

Computes exact per-pixel mismatch (any RGB channel difference > tolerance),
mean absolute error, and per-tile mismatch regions. Tolerance is exponentiated
only for the adjusted metric; raw mismatch is always reported at tolerance 0.
"""
import json
import sys
from PIL import Image, ImageChops

def main():
    expected_path, actual_path, diff_path, report_path = sys.argv[1:5]
    tolerance = int(sys.argv[5]) if len(sys.argv) > 5 else 0

    a = Image.open(expected_path).convert('RGB')
    b = Image.open(actual_path).convert('RGB')
    if a.size != b.size:
        print(json.dumps({
            'status': 'SIZE_MISMATCH',
            'expected_size': list(a.size),
            'actual_size': list(b.size),
        }, indent=2))
        with open(report_path, 'w') as f:
            json.dump({'status': 'SIZE_MISMATCH', 'expected_size': list(a.size),
                       'actual_size': list(b.size)}, f, indent=2)
        return 2

    diff = ImageChops.difference(a, b)
    r, g, bl = diff.split()
    peak = ImageChops.lighter(ImageChops.lighter(r, g), bl)

    hist = peak.histogram()
    total = a.size[0] * a.size[1]
    raw_mismatch = total - hist[0]
    mae = sum(i * n for i, n in enumerate(hist)) / (total * 3)

    adj_mask = peak.point(lambda v: 255 if v > tolerance else 0)
    adj_mismatch = adj_mask.histogram()[255]
    heat = adj_mask.convert('RGB')
    zeros = Image.new('L', a.size, 0)
    red = Image.merge('RGB', (adj_mask, zeros, zeros))
    highlight = Image.blend(heat, red, 0.35)
    highlight.save(diff_path)

    TILE = 256
    tiles = []
    for ty in range(0, a.size[1], TILE):
        for tx in range(0, a.size[0], TILE):
            box = (tx, ty, min(tx + TILE, a.size[0]), min(ty + TILE, a.size[1]))
            th = adj_mask.crop(box).histogram()[255]
            if th:
                area = (box[2] - box[0]) * (box[3] - box[1])
                tiles.append({
                    'box': list(box),
                    'mismatched': th,
                    'ratio': round(th / area, 6),
                })
    tiles.sort(key=lambda t: -t['mismatched'])

    report = {
        'expected': expected_path,
        'actual': actual_path,
        'size': list(a.size),
        'total_pixels': total,
        'raw_mismatched_pixels': raw_mismatch,
        'raw_mismatch_ratio': round(raw_mismatch / total, 8),
        'tolerance': tolerance,
        'adjusted_mismatched_pixels': adj_mismatch,
        'adjusted_mismatch_ratio': round(adj_mismatch / total, 8),
        'mean_absolute_error_rgb': round(mae, 6),
        'diff_regions_top': tiles[:40],
        'diff_region_count': len(tiles),
    }
    with open(report_path, 'w') as f:
        json.dump(report, f, indent=2)
    print(json.dumps({k: v for k, v in report.items() if k != 'diff_regions_top'}, indent=2))

if __name__ == '__main__':
    sys.exit(main() or 0)
