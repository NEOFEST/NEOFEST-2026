#!/usr/bin/env python3
"""Tulis content/registrasi-teks.ts dari ekstraksi node Figma 1161:1309.

Menghilangkan data teks usang (badge nomor prototipe, kalimat lama) dan
memakai koordinat, ukuran, warna, serta font persis dari Figma. Teks navbar
dan footer dirender terpisah sebagai tautan di dalam komponen.
"""
import json

SRC = 'artifacts/visual-conformance/source/registrasi.json'
OUT = 'content/registrasi-teks.ts'
# Semua teks Figma ditulis ke content; komponen yang memilih mana yang
# dirender sebagai tautan navbar/footer.
CHROME = set()

data = json.load(open(SRC))
entries = []
def walk(n):
    if n.get('type') == 'TEXT' and n.get('visible', True) and n.get('text') and n['id'] not in CHROME:
        b = n['relativeBoundingBox']
        st = n['textStyle']
        color = next((f['color']['hex'] for f in n['fills'] if f.get('color')), '#000000')
        entries.append({
            'id': n['id'], 'teks': n['text'],
            'x': round(b['x'], 2), 'y': round(b['y'], 2),
            'w': round(b['w'], 2), 'h': round(b['h'], 2),
            'fs': st.get('fontSize', 16), 'color': color,
            'ff': st.get('fontFamily', 'Averia Libre'),
        })
    for c in n['children'] or []:
        walk(c)
walk(data)

def ts(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n') + '"'

lines = [
    '// Teks statis dari Figma frame 1161:1309 (page Fix UI/UX).',
    '// Dihasilkan oleh scripts/regen-registrasi-teks.py dari source/registrasi.json.',
    '// Koordinat relatif origin frame (14703,-86), kanvas 1280x3840.',
    '// Teks navbar (8) dan footer (2) dirender terpisah sebagai tautan.',
    'export const teksRegistrasi: {',
    '  id: string;', '  teks: string;', '  x: number;', '  y: number;',
    '  w: number;', '  h: number;', '  fs: number;', '  color: string;',
    '  ff: string;', '}[] = [',
]
for e in entries:
    lines.append('  { id: %s, teks: %s, x: %s, y: %s, w: %s, h: %s, fs: %s, color: %s, ff: %s },' % (
        ts(e['id']), ts(e['teks']), e['x'], e['y'], e['w'], e['h'], e['fs'], ts(e['color']), ts(e['ff'])))
lines.append('];')
lines.append('')
open(OUT, 'w').write('\n'.join(lines))
print(f'Wrote {OUT} ({len(entries)} entri)')
