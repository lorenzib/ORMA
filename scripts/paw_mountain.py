"""The ORMA paw in one flat colour: a warm-grey paw whose pad is the
Tre Cime skyline, inside a thin outline that follows the paw's shape.

Drawn from the paw cut-out (images/brand/merch/orma-paw-4096.png):
  - the pad keeps its three peaks, with the small notches smoothed away;
  - the four toes are plain egg shapes, a little narrower at the tip and
    a little smaller than in the cut-out;
  - the contour lines and shading are dropped;
  - one green shape sits behind pad and toes and ties them into a paw,
    dipping in a little between the toes.

The paw is --paper-line from styles.css. The shape behind it is not filled:
only its thin rim is drawn, an outline in the paw's colour, and the icon's
green shows through inside it.

Used by scripts/build-app-icons.py; mountain_paw() returns an RGBA image.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

PAW_COLOUR = (222, 221, 208)   # #DEDDD0 --paper-line
RIM_COLOUR = PAW_COLOUR         # the rim matches the pad and toes
RIM_WIDTH = 0.02               # the rim around the green, over the paw's height
TOE_SCALE = 0.78               # toes, against the cut-out's
TOE_TAPER = 0.3                # 0 = oval toes; higher narrows each toe towards its tip
PAD_SMOOTH = 0.009             # how far the pad's outline is smoothed, over the paw's height
TOE_SMOOTH = 0.004
BACK_CLOSE = 0.052            # how far the green shape bridges the gaps between toes and pad
BACK_MARGIN = 0.09             # how far it reaches beyond them
TOP_NOTCH = 0.03               # how far the green dips in between the two top toes, over the paw's height
WORK = 4                       # masks are smoothed at 1/4 size


def _light_shape(rgba):
    """Mask of the paw's light shapes (pad and toes) with holes filled, so the
    dark contour lines outside them are dropped. Computed at half size."""
    a = np.asarray(rgba).astype(np.float32)
    lum = a[..., :3].mean(2)
    light = ((lum > 105) & (a[..., 3] > 128)).astype(np.uint8) * 255
    m = Image.fromarray(light, 'L')
    half = (m.width // 2, m.height // 2)
    m = m.resize(half, Image.BILINEAR).point(lambda v: 255 if v > 127 else 0)
    m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    pad = Image.new('L', (m.width + 2, m.height + 2), 0)
    pad.paste(m, (1, 1))
    ImageDraw.floodfill(pad, (0, 0), 128)
    filled = (np.asarray(pad)[1:-1, 1:-1] != 128).astype(np.uint8) * 255
    full = Image.fromarray(filled, 'L').resize(rgba.size, Image.BICUBIC)
    return np.asarray(full.filter(ImageFilter.GaussianBlur(2.4))).astype(np.float32) / 255


def _small(mask):
    img = Image.fromarray((np.clip(mask, 0, 1) * 255).astype(np.uint8), 'L')
    return img.resize((img.width // WORK, img.height // WORK), Image.BILINEAR)


def _threshold(img, level):
    return img.point(lambda v: 255 if v > level * 255 else 0)


def _crisp(small, size):
    """A small mask back at full size, with a clean one-pixel edge."""
    f = np.asarray(small.resize(size, Image.BICUBIC)).astype(np.float32) / 255
    return np.clip((f - 0.5) / 0.03 + 0.5, 0, 1)


def _smooth(mask, radius):
    """mask with its outline smoothed by `radius` pixels: small notches and
    specks go, the larger shape stays."""
    small = _small(mask).filter(ImageFilter.GaussianBlur(radius / WORK))
    return _crisp(small, (mask.shape[1], mask.shape[0]))


def _toes(mask):
    """The separate blobs of a mask, largest four, as boolean masks."""
    small = Image.fromarray((mask * 255).astype(np.uint8), 'L')
    small = small.resize((mask.shape[1] // 8, mask.shape[0] // 8), Image.NEAREST).filter(ImageFilter.MinFilter(3))
    blobs = []
    label = 0
    while True:
        arr = np.asarray(small)
        left = np.argwhere(arr == 255)
        if len(left) == 0 or label >= 250:
            break
        label += 1
        ImageDraw.floodfill(small, (int(left[0][1]), int(left[0][0])), label)
        blobs.append((int((np.asarray(small) == label).sum()), label))
    arr = np.asarray(small)
    out = []
    for _, label in sorted(blobs, reverse=True)[:4]:
        blob = Image.fromarray(((arr == label) * 255).astype(np.uint8), 'L')
        for _ in range(4):
            blob = blob.filter(ImageFilter.MaxFilter(3))
        full = np.asarray(blob.resize((mask.shape[1], mask.shape[0]), Image.NEAREST)) > 127
        out.append(full & mask)
    return out


def _tapered_toe(dx, dy, outward, tw, th):
    """A toe as an egg: as long and wide as the cut-out's oval, lying the same
    way, wide at the pad end and narrowing by TOE_TAPER towards the tip."""
    cov = np.cov(np.vstack([dx, dy]))
    values, vectors = np.linalg.eigh(cov)
    axis = vectors[:, 1]
    if axis @ np.array(outward) < 0:
        axis = -axis
    side = np.array([-axis[1], axis[0]])
    a, b = 2 * np.sqrt(values[1]) * TOE_SCALE, 2 * np.sqrt(values[0]) * TOE_SCALE
    b *= 1 + 0.35 * TOE_TAPER        # keep the toe about as heavy as the oval
    u = np.cos(np.linspace(0, np.pi, 200))
    half = b * np.sqrt(1 - u ** 2) * (1 - TOE_TAPER * u) / (1 + 0.25 * TOE_TAPER)
    shift = 0.12 * TOE_TAPER * a     # the wide end would otherwise pull the toe towards the pad
    one = np.outer(u * a + shift, axis)
    points = np.vstack([one + np.outer(half, side), (one - np.outer(half, side))[::-1]])
    k = 4
    img = Image.new('L', (tw * k, th * k), 0)
    ImageDraw.Draw(img).polygon([(float((x + tw / 2) * k), float((y + th / 2) * k)) for x, y in points], fill=255)
    return img.resize((tw, th), Image.LANCZOS)


def mountain_paw(path):
    src = Image.open(path).convert('RGBA')
    src = src.crop(src.getchannel('A').getbbox())
    a = np.asarray(src).astype(np.float32)
    h, w = a.shape[:2]
    alpha = a[..., 3] / 255 * _light_shape(src)
    blue = a[..., 2] > a[..., 0] + 15
    solid = alpha > 0.3

    # Work on a canvas with room around the paw for the green shape.
    room = round(0.25 * h)
    size = (w + 2 * room, h + 2 * room)
    paw = np.zeros((size[1], size[0]), np.float32)
    paw[room:room + h, room:room + w] = _smooth(alpha * (~blue & solid), PAD_SMOOTH * h)

    centres = []
    pad_ys, pad_xs = np.nonzero(~blue & solid)
    pad_x, pad_y = pad_xs.mean(), pad_ys.mean()
    for toe in _toes(blue & solid):
        clean = _smooth(toe.astype(np.float32), TOE_SMOOTH * h)
        ys, xs = np.nonzero(clean > 0.5)
        cx, cy = xs.mean(), ys.mean()
        x0, x1, y0, y1 = max(xs.min() - 4, 0), xs.max() + 5, max(ys.min() - 4, 0), ys.max() + 5
        crop = Image.fromarray((clean[y0:y1, x0:x1] * 255).astype(np.uint8), 'L')
        tw, th = round(crop.width * TOE_SCALE), round(crop.height * TOE_SCALE)
        if TOE_TAPER:
            side = round(max(tw, th) * 1.6)
            crop = _tapered_toe(xs - cx, ys - cy, (cx - pad_x, cy - pad_y), side, side)
            tw = th = side
        else:
            crop = crop.resize((tw, th), Image.LANCZOS)
        crop = np.asarray(crop).astype(np.float32) / 255
        left, top = round(cx - tw / 2) + room, round(cy - th / 2) + room
        centres.append((cx + room, cy + room))
        paw[top:top + th, left:left + tw] = np.maximum(paw[top:top + th, left:left + tw], crop)

    # The green shape: the paw's outline closed over its gaps, then widened.
    reach = h / WORK
    small = _small(paw)
    closed = _threshold(small.filter(ImageFilter.GaussianBlur(BACK_CLOSE * reach)), 0.08)
    closed = _threshold(closed.filter(ImageFilter.GaussianBlur(BACK_CLOSE * reach)), 0.88)
    wide = _threshold(closed.filter(ImageFilter.GaussianBlur(BACK_MARGIN * reach * 0.7)), 0.18)
    if TOP_NOTCH:
        (ax, _), (bx, _) = sorted(centres, key=lambda c: c[1])[:2]
        mx = round((ax + bx) / 2 / WORK)
        column = np.asarray(wide)[:, mx]
        edge = int(np.argmax(column > 127))
        rx, ry = abs(ax - bx) * 0.2 / WORK, TOP_NOTCH * reach
        ImageDraw.Draw(wide).ellipse((mx - rx, edge - ry, mx + rx, edge + ry), fill=0)
        wide = _threshold(wide.filter(ImageFilter.GaussianBlur(reach * 0.015)), 0.5)
    back = _crisp(wide.filter(ImageFilter.GaussianBlur(reach * 0.012)), size)
    back = np.maximum(back, paw)

    # The rim: the green shape grown by RIM_WIDTH, drawn behind it.
    # (a blurred edge crosses 4% about 1.75 blur radii out, which keeps the rim evenly wide and round)
    grown = _threshold(_threshold(_small(back), 0.5).filter(ImageFilter.GaussianBlur(RIM_WIDTH * reach / 1.75)), 0.04)
    rim = _crisp(grown.filter(ImageFilter.GaussianBlur(reach * 0.006)), size)
    rim = np.maximum(rim, back)

    # Only the rim and the paw are drawn: inside the rim the icon's own green
    # shows through, so the square behind can be shaded.
    rgb = (np.array(RIM_COLOUR, np.float32) * (1 - paw[..., None])
           + np.array(PAW_COLOUR, np.float32) * paw[..., None])
    rim = np.clip(rim - back + paw, 0, 1)
    img = Image.fromarray(np.dstack([rgb, rim * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    return img.crop(img.getchannel('A').getbbox())
