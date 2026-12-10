#!/usr/bin/env python3
"""Draw every ORMA app icon from one clean source: the 4096 paw cut-out
(images/brand/merch/orma-paw-4096.png), redrawn as a warm-grey paw on a green
thin paw-shaped outline (scripts/paw_mountain.py), on the logo green, which
glows a little like an app icon.

The old source, images/brand/orma-icon-2048.png, is a rounded tile with a
transparent margin and JPEG noise in its green; icons cut from it showed a
faint tile edge and, on the web icons, white corners. Here the green is drawn
flat and full-bleed, and each icon places the paw for its own mask.

Writes:
  images/brand/orma-icon-square-2048.png   the full-bleed square master
  images/brand/merch/orma-logo-4096.png    the rounded tile, for print
  iPhone   AppIcon 1024 (opaque, square: iOS rounds it) + launch screen
  Android  legacy + round launcher icons, adaptive foreground (transparent
           paw inside the 66 dp safe circle), monochrome layer for themed
           icons, launch screens
  Web      apple-touch-icon (opaque, square), favicons, manifest icons
           ("any" with rounded corners, "maskable" full-bleed), and logo.svg,
           the rounded tile in the site's top bar and, faded, in its footer

Run from the repository root after changing the logo:
    python3 scripts/build-app-icons.py
Needs Pillow and numpy. The outputs are committed, so app builds never run it.
"""
import base64
import io
import os
import sys
import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paw_mountain

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAW = os.path.join(ROOT, 'images/brand/merch/orma-paw-4096.png')
MASTER = os.path.join(ROOT, 'images/brand/orma-icon-square-2048.png')
PAW_OUT = os.path.join(ROOT, 'images/brand/orma-paw-mountain.png')
# The same paw for the site itself (footer corner, 404 page, loading):
# images/brand is not published, so the site needs its own smaller copy.
PAW_SITE = os.path.join(ROOT, 'images/orma-paw-mark.png')
GREEN = (52, 74, 59)          # the logo tile's green, #344A3B: one shade darker than the site's --forest
LIGHT_TOP = 0.14              # the square's glow: this much lighter at the top,
LIGHT_BOTTOM = -0.10          # this much darker at the bottom,
GLOW = 0.10                   # and this much brighter behind the top of the paw
IOS = os.path.join(ROOT, 'ios/App/App/Assets.xcassets')
RES = os.path.join(ROOT, 'android/app/src/main/res')

# Android densities: launcher icon 48dp, adaptive layers 108dp.
DENSITIES = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}

# How big the paw is: its farthest point from the middle, over the icon's
# side. A square icon (iPhone, apple-touch) is rounded only a little at the
# corners, so the paw can be large; a circle or adaptive mask needs it
# inside the circle.
SQUARE_REACH = 0.44          # paw about 80% of the side
ADAPTIVE_REACH = 30 / 108     # inside Android's 33 dp safe circle, 3 dp spare
MASKABLE_REACH = 0.37         # inside the web's 40% maskable safe circle
ROUND_REACH = 0.41            # a circular icon (ic_launcher_round)


def load_paw():
    """The redrawn paw, saved as a brand file for other uses."""
    paw = paw_mountain.mountain_paw(PAW)
    paw.save(PAW_OUT, optimize=True)
    site = paw.resize((round(paw.width * 1000 / paw.height), 1000), Image.LANCZOS)
    site.save(PAW_SITE, optimize=True)
    return paw


def reach_of(paw):
    """Farthest opaque point from the paw's middle, in paw pixels."""
    alpha = np.asarray(paw.getchannel('A'))
    ys, xs = np.nonzero(alpha > 32)
    cx, cy = paw.width / 2, paw.height / 2
    return float(np.sqrt((xs - cx) ** 2 + (ys - cy) ** 2).max())


def place(paw, reach_px, size, reach):
    """The paw on a transparent size×size square, scaled so its farthest
    point sits `reach` of the side from the middle."""
    k = (reach * size) / reach_px
    w, h = round(paw.width * k), round(paw.height * k)
    layer = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    layer.alpha_composite(paw.resize((w, h), Image.LANCZOS), ((size - w) // 2, (size - h) // 2))
    return layer


def green_square(size, lit):
    """The icon's green. Lit, it glows a little: lighter at the top, darker at
    the bottom, and brighter behind the top of the paw, like an app icon."""
    if not lit:
        return Image.new('RGBA', (size, size), GREEN + (255,))
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32) / size
    shade = 1 + LIGHT_TOP * (1 - yy) + LIGHT_BOTTOM * yy
    shade *= 1 + GLOW * np.clip(1 - np.hypot(xx - 0.5, yy - 0.32) / 0.75, 0, 1)
    rgb = np.array(GREEN, np.float32) * shade[..., None]
    rgba = np.dstack([rgb, np.full((size, size), 255, np.float32)])
    return Image.fromarray(rgba.clip(0, 255).round().astype(np.uint8), 'RGBA')


def on_green(layer, lit=True):
    square = green_square(layer.size[0], lit)
    square.alpha_composite(layer)
    return square.convert('RGB')


def drawn(paw, reach_px, size, reach, sample=4, lit=True):
    """An opaque icon, drawn large and then reduced so edges stay clean."""
    big = on_green(place(paw, reach_px, size * sample, reach), lit)
    return big.resize((size, size), Image.LANCZOS)


def rounded(img, radius_ratio):
    """img with rounded corners (0.5 = a circle) and a transparent outside."""
    size = img.size[0]
    mask = Image.new('L', (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, size * 4 - 1, size * 4 - 1), radius=round(size * 4 * radius_ratio), fill=255)
    out = img.convert('RGBA')
    out.putalpha(mask.resize((size, size), Image.LANCZOS))
    return out


def monochrome(layer):
    """Android 13 themed icon: the paw's shape in one colour, with the pale
    pad and toes more solid than the green behind them, so the mountain still shows."""
    rgba = np.asarray(layer).astype(np.float32)
    light = rgba[..., :3].mean(axis=2)
    ink = np.clip((light - 60) / 120, 0.5, 1) * (rgba[..., 3] / 255)
    out = np.zeros(rgba.shape, dtype=np.uint8)
    out[..., :3] = 255
    out[..., 3] = (ink * 255).round().astype(np.uint8)
    return Image.fromarray(out, 'RGBA')


def splash(master, width, height, share):
    """A green screen with the paw icon in the middle, `share` of the short side."""
    canvas = Image.new('RGB', (width, height), GREEN)
    side = round(min(width, height) * share)
    canvas.paste(master.resize((side, side), Image.LANCZOS), ((width - side) // 2, (height - side) // 2))
    return canvas


def logo_svg(master):
    """logo.svg: the square master in a rounded tile. The picture is embedded,
    so the file stays one request and scripts/render-brand-logos.js can lift
    it out for the marketing files."""
    png = io.BytesIO()
    master.resize((1024, 1024), Image.LANCZOS).save(png, 'PNG', optimize=True)
    data = base64.b64encode(png.getvalue()).decode('ascii')
    return (
        '<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ORMA paw logo">\n'
        '  <defs>\n'
        '    <clipPath id="orma-tile"><rect x="6" y="6" width="500" height="500" rx="88"/></clipPath>\n'
        '    <linearGradient id="orma-edge" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="#fff" stop-opacity=".24"/>'
        '<stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>\n'
        '  </defs>\n'
        f'  <image href="data:image/png;base64,{data}" width="512" height="512" '
        'clip-path="url(#orma-tile)" preserveAspectRatio="xMidYMid slice"/>\n'
        '  <rect x="8" y="8" width="496" height="496" rx="86" fill="none" stroke="url(#orma-edge)" stroke-width="4"/>\n'
        '</svg>\n')


def save(img, name):
    img.save(os.path.join(ROOT, name), optimize=True)


def main():
    paw = load_paw()
    reach_px = reach_of(paw)

    master = drawn(paw, reach_px, 2048, SQUARE_REACH, sample=2)
    master.save(MASTER, optimize=True)
    # Launch screens are one flat green, so their paw sits on the flat square.
    flat = drawn(paw, reach_px, 2048, SQUARE_REACH, sample=2, lit=False)

    # iPhone: one opaque 1024 square; iOS rounds the corners itself, and an
    # icon with transparency is refused by the App Store.
    master.resize((1024, 1024), Image.LANCZOS).save(
        os.path.join(IOS, 'AppIcon.appiconset/AppIcon-512@2x.png'), optimize=True)
    # The launch screen is a 2732 square drawn aspect-fill, so a phone shows
    # about its middle third across.
    ios_splash = splash(flat, 2732, 2732, 0.17)
    for name in ('splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'):
        ios_splash.save(os.path.join(IOS, 'Splash.imageset', name), optimize=True)

    # Android launcher icons. Android 8+ uses the adaptive icon (foreground
    # over the green background colour, masked by the launcher); older
    # phones use the legacy square and round PNGs.
    for density, k in DENSITIES.items():
        folder = os.path.join(RES, 'mipmap-' + density)
        legacy = round(48 * k)
        rounded(drawn(paw, reach_px, legacy, SQUARE_REACH), 0.18).save(
            os.path.join(folder, 'ic_launcher.png'), optimize=True)
        rounded(drawn(paw, reach_px, legacy, ROUND_REACH), 0.5).save(
            os.path.join(folder, 'ic_launcher_round.png'), optimize=True)
        layer_size = round(108 * k)
        big = place(paw, reach_px, layer_size * 4, ADAPTIVE_REACH)
        big.resize((layer_size,) * 2, Image.LANCZOS).save(
            os.path.join(folder, 'ic_launcher_foreground.png'), optimize=True)
        monochrome(big).resize((layer_size,) * 2, Image.LANCZOS).save(
            os.path.join(folder, 'ic_launcher_monochrome.png'), optimize=True)

    # Android launch screens (before Android 12, which draws the app icon).
    for folder in os.listdir(RES):
        path = os.path.join(RES, folder, 'splash.png')
        if folder.startswith('drawable') and os.path.isfile(path):
            with Image.open(path) as old:
                width, height = old.size
            splash(flat, width, height, 0.3).save(path, optimize=True)

    # Web. Safari's Add to Home Screen rounds apple-touch-icon itself, so it
    # is an opaque square. Favicons and "any" manifest icons carry their own
    # rounded corners on transparency; "maskable" icons are full-bleed with
    # the paw inside the safe circle, for Android's installed web app.
    save(master.resize((180, 180), Image.LANCZOS), 'apple-touch-icon.png')
    with open(os.path.join(ROOT, 'logo.svg'), 'w') as f:
        f.write(logo_svg(master))
    # The rounded tile at print size, drawn straight from the cut-out.
    rounded(drawn(paw, reach_px, 4096, SQUARE_REACH, sample=1), 96 / 472).save(
        os.path.join(ROOT, 'images/brand/merch/orma-logo-4096.png'), optimize=True)
    for size in (16, 32):
        save(rounded(master.resize((size, size), Image.LANCZOS), 0.22), f'favicon-{size}.png')
    for size in (192, 512):
        save(rounded(master.resize((size, size), Image.LANCZOS), 0.22), f'icon-{size}.png')
        save(drawn(paw, reach_px, size, MASKABLE_REACH), f'icon-maskable-{size}.png')


if __name__ == '__main__':
    main()
