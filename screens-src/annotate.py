#!/usr/bin/env python3
"""Puts the arrows and the labels on the screenshots of a page.

    python3 screens-src/annotate.py missionplanner

Reads screens-src/<page>/labels.json and the clean screenshots next to it, writes
src/content/gcs/assets/<page>/<name>.svg: one file, the screenshot is inside it (webp as a
data URI), so it opens the same on the site, on GitHub and in an editor. The labels are
SVG text on a rounded box sized for the text: the site shows the SVG inline, so the
browser can translate them. Needs Pillow only.
To change a label, edit labels.json and run it again.

A label: "text", "at" [x, y] - the center of the label, "to" - one or several points the
arrows go to. All in pixels of the clean screenshot. "size" of a picture - height of the text.
Optional for a picture: "crop" [left, top, right, bottom] - the part to show, the labels are then
counted from its corner; "pad" [left, top, right, bottom] - empty margins for the labels around
it; "zoom" - enlarge a small part.
"""
import base64, io, json, math, sys
from html import escape
from pathlib import Path
from PIL import Image, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / 'screens-src/label-font.ttf'  # Archivo SemiBold, the font of the site: measures the labels
PAPER = '#e8eef4'
NAVY, WHITE = '#0f2a44', '#fff'
K = 2   # the screenshot is kept twice as large, so that it stays sharp
MAX = 1600  # px, the text column is 800 px wide: enough for a sharp screen too


def f(v):
    return f'{v:.1f}'.rstrip('0').rstrip('.')


def arrow(a, b, w, color, grow=0):
    """The same arrow the old raster pictures had: a line and a head."""
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    head = w * 4.2
    end = (b[0] - math.cos(ang) * head * .8, b[1] - math.sin(ang) * head * .8)
    tip = (b[0] + math.cos(ang) * grow * 1.8, b[1] + math.sin(ang) * grow * 1.8)
    pts = [tip]
    for s in (-1, 1):
        r = head + grow * 2.4
        pts.append((b[0] - math.cos(ang + s * .45) * r, b[1] - math.sin(ang + s * .45) * r))
    return (f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(end[0])}" y2="{f(end[1])}" '
            f'stroke="{color}" stroke-width="{f(w + 2 * grow)}"/>'
            f'<polygon points="{" ".join(f(x) + "," + f(y) for x, y in pts)}" fill="{color}"/>')


def main(page):
    src = ROOT / 'screens-src' / page
    out = ROOT / 'src/content/gcs/assets' / page
    out.mkdir(parents=True, exist_ok=True)
    for name, pic in json.loads((src / 'labels.json').read_text()).items():
        img = Image.open(src / f'{name}.png').convert('RGB')
        if 'crop' in pic:
            img = img.crop(pic['crop'])
        pad = pic.get('pad', [0, 0, 0, 0])
        zoom = pic.get('zoom', 1)
        cw, ch = img.size
        W, H = cw + pad[0] + pad[2], ch + pad[1] + pad[3]
        # the shown width: the old raster picture had (W * K * zoom), no more than MAX
        shown = min(W * K * zoom, MAX)
        k = shown / W
        base = img.resize((round(cw * k), round(ch * k)), Image.LANCZOS)
        buf = io.BytesIO()
        base.save(buf, 'WEBP', quality=84, method=6)
        data = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
        (out / f'{name}.base.webp').unlink(missing_ok=True)

        size = pic.get('size', 18)
        w = size * .16
        lines, outline, labels = [], [], []
        for l in pic['labels']:
            x, y = l['at'][0] + pad[0], l['at'][1] + pad[1]
            to = l.get('to', [])
            for t in (to if to and isinstance(to[0], list) else [to] if to else []):
                b = (t[0] + pad[0], t[1] + pad[1])
                outline.append(arrow((x, y), b, w, NAVY, grow=w * .55))
                lines.append(arrow((x, y), b, w, WHITE))
            font = ImageFont.truetype(str(FONT), 100)
            tw = font.getlength(l['text']) * size / 100
            bw, bh = tw + size * 1.2, size * 1.7
            labels.append(
                f'<g><rect x="{f(x - bw / 2)}" y="{f(y - bh / 2)}" width="{f(bw)}" height="{f(bh)}" '
                f'rx="{f(size * .3)}" fill="{NAVY}" stroke="{WHITE}" stroke-width="{f(size * .09)}"/>'
                f'<text x="{f(x)}" y="{f(y + size * .36)}">{escape(l["text"])}</text></g>')
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{round(shown)}" '
               f'height="{round(H * k)}">\n'
               f'<rect width="{W}" height="{H}" fill="{PAPER}"/>\n'
               f'<image href="{data}" x="{pad[0]}" y="{pad[1]}" width="{cw}" height="{ch}"/>\n'
               f'<g style="filter:drop-shadow(0 0 {f(size * .2)}px rgba(0,0,0,.45))">{"".join(outline)}</g>\n'
               f'<g>{"".join(lines)}</g>\n'
               f'<g style="filter:drop-shadow(0 0 {f(size * .25)}px rgba(0,0,0,.45))" font-family="Archivo, Helvetica, Arial, sans-serif" '
               f'font-weight="600" font-size="{f(size)}" fill="{WHITE}" text-anchor="middle">\n'
               + '\n'.join(labels) + '\n</g>\n</svg>\n')
        (out / f'{name}.svg').write_text(svg)
        print(name, (W, H), base.size)


main(sys.argv[1])
