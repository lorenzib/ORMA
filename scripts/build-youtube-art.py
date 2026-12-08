#!/usr/bin/env python3
"""Draw the ORMA YouTube channel art from the same clean source as the app
icons (the paw cut-out on the flat logo green), with no white border:

  images/brand/youtube/orma-youtube-profile-800.png   profile picture; YouTube
      shows it as a circle, so the paw sits well inside the round crop
  images/brand/youtube/orma-youtube-banner-2560x1440.png   channel banner;
      paw, wordmark and tagline inside the 1546×423 area every device shows

Run from the repository root:  python3 scripts/build-youtube-art.py
Needs Pillow and numpy.
"""
import importlib.util
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'images/brand/youtube')
WORDMARK = os.path.join(ROOT, 'images/brand/merch/orma-wordmark-light.png')
INTER = os.path.join(ROOT, 'images/brand/fonts/Inter-SemiBold.ttf')
TAGLINE = 'Trails that fit your dog'
CREAM = (242, 238, 226)

spec = importlib.util.spec_from_file_location('icons', os.path.join(ROOT, 'scripts/build-app-icons.py'))
icons = importlib.util.module_from_spec(spec)
spec.loader.exec_module(icons)

BANNER = (2560, 1440)
SAFE = (1546, 423)            # the middle of the banner every device shows


def profile(paw, reach_px):
    # The round crop has radius 0.5; the paw reaches 0.38, so its toes keep
    # a clear green ring even where YouTube draws the circle smaller.
    return icons.drawn(paw, reach_px, 800, 0.38)


def banner(paw):
    w, h = BANNER
    canvas = Image.new('RGBA', BANNER, icons.GREEN + (255,))
    safe_left = (w - SAFE[0]) // 2
    safe_top = (h - SAFE[1]) // 2

    # Paw at 82% of the safe height, wordmark and tagline beside it.
    paw_h = round(SAFE[1] * 0.82)
    paw_w = round(paw.width * paw_h / paw.height)
    paw_img = paw.resize((paw_w, paw_h), Image.LANCZOS)

    mark = Image.open(WORDMARK).convert('RGBA')
    mark = mark.crop(mark.getchannel('A').getbbox())
    mark_h = round(SAFE[1] * 0.42)
    mark = mark.resize((round(mark.width * mark_h / mark.height), mark_h), Image.LANCZOS)

    # The tagline spans exactly the width of ORMA: drawn large, cropped to
    # its ink, then scaled so its first and last letters line up with the
    # wordmark's edges.
    font = ImageFont.truetype(INTER, 400)
    box = ImageDraw.Draw(canvas).textbbox((0, 0), TAGLINE, font=font)
    big = Image.new('RGBA', (box[2] + 20, box[3] + 20), (0, 0, 0, 0))
    ImageDraw.Draw(big).text((10, 10), TAGLINE, font=font, fill=CREAM + (215,))
    big = big.crop(big.getchannel('A').getbbox())
    tag_w = mark.width
    tag_h = round(big.height * tag_w / big.width)
    tag = big.resize((tag_w, tag_h), Image.LANCZOS)

    gap = round(SAFE[1] * 0.16)
    text_w = mark.width
    total_w = paw_w + gap + text_w
    x = safe_left + (SAFE[0] - total_w) // 2
    canvas.alpha_composite(paw_img, (x, safe_top + (SAFE[1] - paw_h) // 2))

    line_gap = round(SAFE[1] * 0.08)
    text_h = mark_h + line_gap + tag_h
    tx = x + paw_w + gap
    ty = safe_top + (SAFE[1] - text_h) // 2
    canvas.alpha_composite(mark, (tx, ty))
    canvas.alpha_composite(tag, (tx, ty + mark_h + line_gap))

    assert x >= safe_left and tx + text_w <= safe_left + SAFE[0], 'banner art leaves the safe area'
    return canvas.convert('RGB')


def main():
    os.makedirs(OUT, exist_ok=True)
    paw = icons.load_paw()
    reach_px = icons.reach_of(paw)
    profile(paw, reach_px).save(os.path.join(OUT, 'orma-youtube-profile-800.png'), optimize=True)
    banner(paw).save(os.path.join(OUT, 'orma-youtube-banner-2560x1440.png'), optimize=True)


if __name__ == '__main__':
    main()
