#!/usr/bin/env python3
"""Draws the arrows and the labels on the screenshots of a page.

    python3 screens-src/annotate.py missionplanner

Reads screens-src/<page>/labels.json and the clean screenshots next to it, writes
src/content/gcs/assets/<page>/<name>.webp. Needs Pillow only. To change a label, edit
labels.json and run it again.

A label: "text", "at" [x, y] - the center of the label, "to" - one or several points the
arrows go to. All in pixels of the clean screenshot. "size" of a picture - height of the text.
Optional for a picture: "crop" [left, top, right, bottom] - the part to show, the labels are then
counted from its corner; "pad" [left, top, right, bottom] - empty margins for the labels around
it; "zoom" - enlarge a small part.
"""
import json, math, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / 'screens-src/label-font.ttf'
PAPER = (232, 238, 244, 255)
NAVY, WHITE = (15, 42, 68, 255), (255, 255, 255, 255)
K = 2   # the result is twice as large, so that the labels stay sharp
MAX = 1600  # px, the text column is 800 px wide: enough for a sharp screen too
SS = 2  # the overlay is drawn larger and reduced, for smooth edges


def arrow(d, a, b, w, color, grow=0):
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    head = w * 4.2
    end = (b[0] - math.cos(ang) * head * .8, b[1] - math.sin(ang) * head * .8)
    d.line([a, end], fill=color, width=round(w + 2 * grow))
    tip = (b[0] + math.cos(ang) * grow * 1.8, b[1] + math.sin(ang) * grow * 1.8)
    pts = [tip]
    for s in (-1, 1):
        r = head + grow * 2.4
        pts.append((b[0] - math.cos(ang + s * .45) * r, b[1] - math.sin(ang + s * .45) * r))
    d.polygon(pts, fill=color)


def main(page):
    src = ROOT / 'screens-src' / page
    out = ROOT / 'src/content/gcs/assets' / page
    out.mkdir(parents=True, exist_ok=True)
    for name, pic in json.loads((src / 'labels.json').read_text()).items():
        img = Image.open(src / f'{name}.png').convert('RGBA')
        if 'crop' in pic:
            img = img.crop(pic['crop'])
        pad = pic.get('pad', [0, 0, 0, 0])
        k = K * pic.get('zoom', 1)
        part = img.resize((img.width * k, img.height * k), Image.LANCZOS)
        img = Image.new('RGBA', (part.width + (pad[0] + pad[2]) * k, part.height + (pad[1] + pad[3]) * k), PAPER)
        img.paste(part, (pad[0] * k, pad[1] * k))
        z = k * SS
        size = pic.get('size', 18)
        font = ImageFont.truetype(str(FONT), size * z)
        try:
            font.set_variation_by_axes([600, 100])
        except OSError:
            pass
        over = Image.new('RGBA', (img.width * SS, img.height * SS), (0, 0, 0, 0))
        d = ImageDraw.Draw(over)
        boxes, arrows = [], []
        for l in pic['labels']:
            x, y = ((v + p) * z for v, p in zip(l['at'], pad))
            tw = font.getlength(l['text'])
            bw, bh = tw / 2 + size * z * .6, size * z * .85
            boxes.append((l['text'], x, y, (x - bw, y - bh, x + bw, y + bh)))
            to = l.get('to', [])
            for t in (to if to and isinstance(to[0], list) else [to] if to else []):
                arrows.append(((x, y), ((t[0] + pad[0]) * z, (t[1] + pad[1]) * z)))
        w = size * z * .16
        for a, b in arrows:
            arrow(d, a, b, w, NAVY, grow=w * .55)
        for a, b in arrows:
            arrow(d, a, b, w, WHITE)
        for text, x, y, box in boxes:
            d.rounded_rectangle(box, radius=size * z * .3, fill=NAVY, outline=WHITE, width=round(size * z * .09))
            d.text((x, y), text, font=font, fill=WHITE, anchor='mm')
        over = over.resize(img.size, Image.LANCZOS)
        shadow = Image.new('RGBA', img.size, (0, 0, 0, 0))
        shadow.putalpha(over.getchannel('A').filter(ImageFilter.GaussianBlur(size * k * .25)).point(lambda v: v * 0.5))
        img = Image.alpha_composite(Image.alpha_composite(img, shadow), over).convert('RGB')
        if img.width > MAX:
            img = img.resize((MAX, round(img.height * MAX / img.width)), Image.LANCZOS)
        img.save(out / f'{name}.webp', quality=84, method=6)
        print(name, img.size)


main(sys.argv[1])
