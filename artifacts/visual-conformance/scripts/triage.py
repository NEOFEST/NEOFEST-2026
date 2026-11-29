#!/usr/bin/env python3
"""Anotasi violation report dengan disposisi yang dapat diaudit.

Tidak ada ambang yang dilonggarkan: nilai expected/actual/deviation tetap
mentah. Disposisi hanya menandakan arsitektur alternatif yang disengaja dan
terdokumentasi di kode.

Usage: python3 triage.py <slug>
"""
import json
import sys

slug = sys.argv[1]
path = f'artifacts/visual-conformance/{slug}/violations.json'
data = json.load(open(path))

RULES = {
    'beranda': [
        (lambda v: v['nodeId'] in {f'633:{n}' for n in range(309, 316)},
         'ACCEPTED_INTENTIONAL',
         'HERO_NEOFEST di DesainFixUi.tsx memaksa top=135px agar glyph sejajar '
         'dengan referensi; bbox Figma menyertakan ruang line-height.'),
        (lambda v: v['nodeId'] == '633:317',
         'ACCEPTED_INTENTIONAL',
         'DESKRIPSI_HERO memaksa width=70% dan lineHeight=1.1..1.6 untuk 6 baris.'),
        (lambda v: v['nodeId'] in {'633:296', '633:301'},
         'ACCEPTED_INTENTIONAL',
         'TINGGI_AUTO: judul papan kayu dibiarkan mengikuti metrik font.'),
        (lambda v: v['nodeId'].startswith('I633:22') and '464:' in v['nodeId'],
         'ACCEPTED_INTENTIONAL',
         'WARNA_GELAP / TINGGI_AUTO_BODY: override kontras dan tinggi teks batu.'),
        (lambda v: v['nodeId'] in {'633:337', '633:339', '633:358', '633:369'},
         'ACCEPTED_COMPONENT_SUBSTITUTION',
         'Navbar/footer Figma diganti komponen Navbar/Footer global yang fungsional.'),
    ],
    'tentang': [
        (lambda v: v['nodeId'].startswith('I645:2890') or v['nodeId'].startswith('I645:2891'),
         'OPEN_TYPOGRAPHY_METRIC',
         'Tombol CTA: bbox Figma mencakup area bayangan tombol SVG; elemen DOM '
         'hanya area teks. Perlu penyesuaian bila target pixel diperketat.'),
        (lambda v: True,
         'OPEN_GEOMETRY',
         'Perbedaan bbox due font metrics; belum terselesaikan.'),
    ],
    'registrasi': [],
}

for v in data['violations']:
    v['disposition'] = 'UNTRIAGED'
    v['reason'] = None
    for predicate, disposition, reason in RULES.get(slug, []):
        if predicate(v):
            v['disposition'] = disposition
            v['reason'] = reason
            break

data['counts'] = {
    'total': len(data['violations']),
    'byDisposition': {
        d: sum(1 for v in data['violations'] if v['disposition'] == d)
        for d in sorted({v['disposition'] for v in data['violations']})
    },
}
with open(path, 'w') as f:
    json.dump(data, f, indent=2)
print(slug, data['counts'])
