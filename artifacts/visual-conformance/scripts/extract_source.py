#!/usr/bin/env python3
"""Extract deterministic node data for the three target Figma frames.

Usage: python3 extract_source.py
Input:  artifacts/visual-conformance/source/figma-file.json
Output: artifacts/visual-conformance/source/{beranda,tentang,registrasi}.json
"""
import json
import os

ROOT = 'artifacts/visual-conformance/source'
FILE = os.path.join(ROOT, 'figma-file.json')
FRAMES = {
    'beranda': '633:214',
    'tentang': '645:2592',
    'registrasi': '1161:1309',
}


def find_node(root, node_id):
    stack = [root]
    while stack:
        n = stack.pop()
        if n.get('id') == node_id:
            return n
        stack.extend(n.get('children') or [])
    return None


def color(c):
    if not isinstance(c, dict):
        return None
    keys = ('r', 'g', 'b')
    if all(k in c for k in keys):
        rgba = [round(c[k], 6) for k in keys] + [round(c.get('a', 1), 6)]
        return {
            'rgba': rgba,
            'hex': '#' + ''.join(f'{round(v * 255):02X}' for v in rgba[:3]),
        }
    return {k: c[k] for k in c if k not in ('imageRef',)}


def paint(p):
    if not isinstance(p, dict) or not p.get('visible', True):
        return None
    out = {'type': p.get('type')}
    if 'color' in p:
        out['color'] = color(p['color'])
    if 'opacity' in p:
        out['opacity'] = p['opacity']
    if 'gradientHandlePositions' in p:
        out['gradient'] = {
            'handles': p['gradientHandlePositions'],
            'stops': [{'position': s.get('position'), 'color': color(s.get('color', {}))} for s in p.get('gradientStops', [])],
        }
    if p.get('type') == 'IMAGE':
        out['imageRef'] = p.get('imageRef')
        out['scaleMode'] = p.get('scaleMode')
        out['cropTransform'] = p.get('imageTransform') or p.get('cropTransform')
    return out


def effects(node):
    out = []
    for e in node.get('effects') or []:
        if not e.get('visible', True):
            continue
        out.append({
            'type': e.get('type'),
            'radius': e.get('radius'),
            'offset': e.get('offset'),
            'color': color(e['color']) if 'color' in e else None,
            'spread': e.get('spreadRadius'),
        })
    return out


def layout(node):
    keys = ('mode', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'primaryAxisSizingMode',
            'counterAxisSizingMode', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
            'itemSpacing', 'layoutWrap', 'clipsContent')
    return {k: node[k] for k in keys if k in node}


def text_style(node):
    out = {k: node[k] for k in (
        'fontFamily', 'fontPostScriptName', 'fontWeight', 'fontSize', 'lineHeightPx',
        'lineHeightPercent', 'lineHeightUnit', 'letterSpacing', 'textAlignHorizontal',
        'textAlignVertical', 'textCase', 'textDecoration', 'hyperlink'
    ) if k in node}
    if 'style' in node:
        s = node['style']
        for k in ('fontFamily', 'fontWeight', 'fontSize', 'lineHeightPx', 'letterSpacing', 'textCase', 'textAlignHorizontal'):
            if k in s and k not in out:
                out[k] = s[k]
    return out


def extract(node, parent_abs=None, path='$'):
    frame_abs = parent_abs or node.get('absoluteBoundingBox') or {}
    abs_bb = node.get('absoluteBoundingBox') or {}
    rel = None
    if abs_bb and frame_abs:
        rel = {
            'x': round(abs_bb['x'] - frame_abs['x'], 3),
            'y': round(abs_bb['y'] - frame_abs['y'], 3),
            'w': round(abs_bb['width'], 3),
            'h': round(abs_bb['height'], 3),
        }
    out = {
        'id': node.get('id'),
        'name': node.get('name'),
        'type': node.get('type'),
        'visible': node.get('visible', True),
        'path': path,
        'absoluteBoundingBox': abs_bb or None,
        'relativeBoundingBox': rel,
        'layout': layout(node),
        'fills': [p for p in (paint(x) for x in node.get('fills') or []) if p],
        'strokes': [p for p in (paint(x) for x in node.get('strokes') or []) if p],
        'strokeWeight': node.get('strokeWeight'),
        'effects': effects(node),
        'opacity': node.get('opacity'),
        'blendMode': node.get('blendMode'),
        'cornerRadius': node.get('cornerRadius'),
        'cornerRadii': {k: node[k] for k in ('topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius') if k in node} or None,
        'constraints': node.get('constraints'),
        'children': [],
    }
    if node.get('type') == 'TEXT':
        out['text'] = node.get('characters')
        out['textStyle'] = text_style(node)
    if node.get('type') == 'INSTANCE':
        out['componentId'] = node.get('componentId')
    if node.get('type') in ('COMPONENT', 'COMPONENT_SET'):
        out['componentKey'] = node.get('key')
    for i, c in enumerate(node.get('children') or []):
        out['children'].append(extract(c, frame_abs, f'{path}/children[{i}]'))
    return out


def main():
    with open(FILE) as f:
        data = json.load(f)
    for slug, frame_id in FRAMES.items():
        node = find_node(data['document'], frame_id)
        if node is None:
            raise SystemExit(f'frame not found: {frame_id}')
        result = extract(node)
        result['source'] = {
            'fileKey': 'M3uHjnNa8EHBtVehLF5sXd',
            'pageId': '17:2',
            'pageName': 'Fix UI/UX',
            'frameId': frame_id,
            'note': None,
        }
        out_path = os.path.join(ROOT, f'{slug}.json')
        with open(out_path, 'w') as f:
            json.dump(result, f, indent=2)
        count = 0
        def cnt(n):
            nonlocal count
            count += 1
            for c in n['children']:
                cnt(c)
        cnt(result)
        print(slug, frame_id, 'nodes:', count, '->', out_path)


if __name__ == '__main__':
    main()
