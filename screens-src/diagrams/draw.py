#!/usr/bin/env python3
"""Draws the diagrams of the site: python3 screens-src/diagrams/draw.py

Writes src/content/gcs/assets/diagrams/<name>.svg. Needs Pillow, to measure the text.
To change a diagram edit its function below and run the script again.
"""
from pathlib import Path
from PIL import ImageFont

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / 'src/content/gcs/assets/diagrams'
TTF = str(ROOT / 'screens-src/label-font.ttf')
NAVY, BLUE, GREY, PAPER, LINE = '#0f2a44', '#2b6cb0', '#5b6b7b', '#f3f6fa', '#c5d0dc'
W = 900


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def width(s, size):
    return ImageFont.truetype(TTF, size).getlength(s) * 1.08


class D:
    def __init__(self, name, h, alt):
        self.name, self.h, self.alt, self.back, self.front = name, h, alt, [], []

    def text(self, x, y, s, size=17, color=NAVY, weight=400, anchor='middle', mono=False):
        fam = 'ui-monospace, Menlo, Consolas, monospace' if mono else 'Archivo, Helvetica, Arial, sans-serif'
        self.front.append(f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" font-weight="{weight}" '
                          f'fill="{color}" text-anchor="{anchor}">{esc(s)}</text>')

    def zone(self, x, y, w, h, title):
        self.back.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{PAPER}" stroke="{LINE}" '
                         f'stroke-width="1.5" stroke-dasharray="6 5"/>')
        self.text(x + 18, y + 28, title, 16, GREY, 600, 'start')

    def box(self, x, y, w, h, title, sub='', dark=False):
        """x, y - the corner; the text is checked to fit in"""
        for s, z in ((title, 18), (sub, 14)):
            assert width(s, z) < w - 10, f'{self.name}: "{s}" is wider than its box'
        self.front.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{NAVY if dark else "#fff"}" '
                          f'stroke="{NAVY if dark else BLUE}" stroke-width="2"/>')
        cx, cy = x + w / 2, y + h / 2
        self.text(cx, cy + (-3 if sub else 6), title, 18, '#fff' if dark else NAVY, 600)
        if sub:
            self.text(cx, cy + 19, sub, 14, '#c9d8e8' if dark else GREY)

    def arrow(self, a, b, label='', both=False, dash=False, dy=-10, color=BLUE):
        s = ' marker-start="url(#h)"' if both else ''
        d = ' stroke-dasharray="7 6"' if dash else ''
        self.back.append(f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="{color}" '
                         f'stroke-width="2.5"{d}{s} marker-end="url(#h)"/>')
        if label:
            self.text((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy, label, 14, GREY)

    def save(self):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {self.h}" width="{W}" height="{self.h}" '
                f'role="img"><title>{esc(self.alt)}</title><defs><marker id="h" viewBox="0 0 10 10" refX="9" refY="5" '
                f'markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" '
                f'fill="{BLUE}"/></marker></defs><rect width="{W}" height="{self.h}" fill="#fff"/>')
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / f'{self.name}.svg').write_text(head + '\n' + '\n'.join(self.back + self.front) + '\n</svg>\n')
        print(self.name)


def chain(d, y, items, h=72, gap=None, both=False, labels=()):
    """Boxes in a row with arrows between them, over the whole width"""
    n = len(items)
    gap = gap or 44
    w = (W - 20 - gap * (n - 1)) / n
    for i, it in enumerate(items):
        x = 10 + i * (w + gap)
        d.box(x, y, w, h, *it)
        if i < n - 1:
            d.arrow((x + w + 4, y + h / 2), (x + w + gap - 4, y + h / 2), labels[i] if i < len(labels) else '', both)


def install():
    d = D('install', 92, 'Download the file, allow it to run, start it, install it from the menu')
    chain(d, 10, [('1. Download', 'AppImage file'), ('2. Allow to run', 'file properties'),
                  ('3. Start', 'double click'), ('4. Install', 'from the program', True)])
    d.save()


def data_exchange():
    d = D('data-exchange', 270, 'Your device, the autopilot, Ground Control and your program exchange data')
    d.zone(10, 10, 385, 250, 'On board')
    d.zone(505, 10, 385, 250, 'On the ground')
    d.box(35, 100, 140, 72, 'Your device', 'camera, sensor')
    d.box(235, 100, 140, 72, 'Autopilot', '', True)
    d.box(525, 100, 150, 72, 'Ground Control', '', True)
    d.box(735, 55, 140, 72, 'Your program', 'or a browser')
    d.box(735, 165, 140, 72, 'Second', 'ground station')
    d.arrow((179, 136), (231, 136), both=True)
    d.arrow((379, 136), (521, 136), 'radio', True, True)
    d.arrow((679, 124), (731, 98), both=True)
    d.arrow((679, 150), (731, 192), both=True)
    d.save()


def http():
    d = D('http', 130, 'A program asks Ground Control for a value and gets the answer; a command goes to the vehicle')
    d.box(10, 25, 180, 80, 'Your program', 'browser, script')
    d.box(400, 25, 200, 80, 'Ground Control', 'port 9280', True)
    d.box(730, 25, 160, 80, 'Vehicle')
    d.arrow((194, 48), (396, 48), 'what is the roll?')
    d.arrow((396, 84), (194, 84), '-7.2 deg', dy=20)
    d.arrow((604, 48), (726, 48), 'commands', dash=True)
    d.arrow((726, 84), (604, 84), 'values', dash=True, dy=20)
    d.save()


def nmea():
    d = D('nmea', 170, 'The parts of the message $APD2,1.2,3.4,0.1*66')
    parts = [('$', 'start', 1, NAVY), ('AP', 'sender', 2, BLUE), ('D2', 'type', 2, '#2f855a'),
             (',1.2,3.4,0.1,0.4', 'data', 16, '#9c5410'), ('*66', 'checksum', 3, GREY)]
    size, cw, gap = 40, 24.1, 16
    x = (W - sum(p[2] * cw for p in parts) - gap * 4) / 2
    for s, name, n, c in parts:
        w = n * cw
        cx = x + w / 2
        # every part has its own length, so that it looks the same with any monospaced font
        d.front.append(f'<text x="{x}" y="70" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="{size}" '
                       f'font-weight="600" fill="{c}" textLength="{w}" lengthAdjust="spacingAndGlyphs">{s}</text>')
        d.back.append(f'<path d="M{x} 86v8H{x + w}v-8" fill="none" stroke="{c}" stroke-width="2.5"/>')
        d.text(cx, 122 if name not in ('sender',) else 146, name, 17, c, 600)
        if name == 'sender':
            d.back.append(f'<path d="M{cx} 94v34" stroke="{c}" stroke-width="2"/>')
        x += w + gap
    d.save()


def altnav():
    d = D('altnav', 290, 'The navigation device talks to a script on board, the script to the flight control')
    d.zone(10, 10, 590, 270, 'Vehicle')
    d.zone(690, 10, 200, 270, 'Ground')
    d.box(30, 60, 170, 80, 'Navigation device', 'finds the position')
    d.box(290, 60, 130, 80, 'Script', 'yours')
    d.box(450, 60, 135, 80, 'Flight control', 'checks, flies', True)
    d.box(290, 185, 295, 70, 'Radio of the autopilot')
    d.box(705, 60, 170, 80, 'Payload operator', '')
    d.box(705, 185, 170, 70, 'Ground Control', 'with a plugin', True)
    d.arrow((204, 100), (286, 100), 'serial port', True)
    d.arrow((424, 100), (446, 100), both=True)
    d.arrow((355, 144), (355, 181), both=True)
    d.arrow((589, 220), (701, 220), both=True, dash=True)
    d.arrow((790, 181), (790, 144), both=True)
    d.save()


def script():
    d = D('script', 92, 'The text of the script is compiled in Ground Control and uploaded to the autopilot')
    chain(d, 10, [('Your text', 'C++'), ('Compiler', 'on the computer'), ('Unit Parameters', 'press Upload'),
                  ('Autopilot', 'runs the script', True)])
    d.save()


def architecture():
    d = D('architecture', 92, 'Vehicle, datalink, protocol, Mandala, plugins')
    chain(d, 10, [('Vehicle', '', True), ('Datalink', 'bytes'), ('Protocol', 'packets'), ('Mandala', 'values'),
                  ('Plugins', 'the screen')], both=True)
    d.save()


def plugin():
    d = D('plugin', 200, 'A QML file goes to the Plugins folder at once, a C++ plugin is built first')
    d.box(10, 10, 160, 72, 'QML', 'a text file')
    d.box(10, 118, 160, 72, 'C++', 'source code')
    d.box(235, 118, 130, 72, 'Build', '')
    d.box(430, 64, 200, 72, 'Plugins folder', 'Documents/UAVOS')
    d.box(710, 64, 180, 72, 'Ground Control', 'loads at the start', True)
    d.arrow((174, 46), (426, 88))
    d.arrow((174, 154), (231, 154))
    d.arrow((369, 154), (426, 114))
    d.arrow((634, 100), (706, 100))
    d.save()


def swarm():
    d = D('swarm', 210, 'The master sends its flight data to Ground Control, which passes it to the other vehicles')
    d.box(10, 69, 180, 72, 'Master', 'you control it', True)
    d.box(350, 69, 200, 72, 'Ground Control', 'Swarm is on')
    for i, y in enumerate((10, 78, 146)):
        d.box(720, y, 170, 54, f'Vehicle {i + 2}')
        d.arrow((554, 105), (716, y + 27), dash=True)
    d.arrow((194, 105), (346, 105), 'speed, altitude', dash=True)
    d.save()


def vcp():
    d = D('vcp', 130, 'The device on board is connected to its program through the autopilot and Ground Control')
    chain(d, 32, [('Device', 'on board'), ('Autopilot', 'VCP port', True), ('Ground Control', 'forwarding is on', True),
                  ('Its program', 'on your computer')], gap=76, both=True, labels=('cable', 'radio', 'port'))
    d.save()


def ats():
    d = D('ats', 130, 'The vehicle sends its position, Ground Control passes it to the antenna, which turns after the vehicle')
    chain(d, 32, [('Vehicle', '', True), ('Ground Control', 'ATS is on'), ('Antenna', 'turns after it')],
          gap=150, labels=('position', 'where to look'))
    d.save()


def checklist():
    global W
    W = 640  # stands beside the text, so it is narrower than the others
    d = D('checklist', 250, 'A step reads the values of the vehicle, checks the condition and passes; everything goes to the record')
    chain(d, 30, [('Step', 'reads the values'), ('Condition', 'is it met?', True), ('Next step', 'opens by itself')],
          labels=('', 'yes'))
    d.box(231, 165, 178, 60, 'Record', 'time and result')
    d.arrow((320, 106), (320, 161))
    d.save()
    W = 900


for f in (install, data_exchange, http, nmea, altnav, script, architecture, plugin, swarm, vcp, ats, checklist):
    f()
