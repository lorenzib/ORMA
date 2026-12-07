"""The ORMA paw with its pad drawn as a mountain, in the site's own colours.

The pad of the paw (images/brand/merch/orma-paw-4096.png) is layered like an
elevation map: valley at the bottom, then meadow, sand, rock, and cream snow on
the three peaks at the top. The toes become glacier lakes. The original contour
lines stay on top as hairlines. Dark contour lines that ran over the green
background are dropped, so the paw reads as one shape at small sizes.

Colours come from styles.css: --success, --accent, --accent-light and the
teal / sand / slate used by the site's icons. The snow is the wordmark cream.

Used by scripts/build-app-icons.py; mountain_paw() returns an RGBA image.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

# (position bottom -> top, colour)
BANDS = [
    (0.00, (40, 115, 107)),    # #28736B teal valley
    (0.26, (110, 154, 128)),   # sage meadow (--success lightened)
    (0.50, (232, 201, 160)),   # #E8C9A0 sand
    (0.70, (124, 149, 173)),   # slate rock (#5B7A99 lightened)
    (0.80, (245, 242, 232)),   # #F5F2E8 snow
    (1.00, (245, 242, 232)),
]
BAND_COUNT = 7
CONTOUR = (30, 56, 60)         # the hairlines laid over the pad
TOE_DARK = (62, 122, 145)      # #3E7A91 deep glacier
TOE_LIGHT = (190, 222, 234)    # pale glacier highlight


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


def mountain_paw(path):
    src = Image.open(path).convert('RGBA')
    src = src.crop(src.getchannel('A').getbbox())
    a = np.asarray(src).astype(np.float32)
    h, w = a.shape[:2]
    scale = w / 1663.0
    shape = _light_shape(src)
    alpha = a[..., 3] / 255 * shape
    lum = a[..., :3].mean(2)
    blue = a[..., 2] > a[..., 0] + 15
    pad = (~blue) & (alpha > 0.3)
    lines = np.clip((225 - lum) / 120, 0, 1) * pad

    yy, xx = np.mgrid[0:h, 0:w]
    ys = np.where(pad)[0]
    yn = np.clip((yy - ys.min()) / (ys.max() - ys.min()), 0, 1)
    height = ((1 - yn)
              + 0.035 * np.sin(xx / (70.0 * scale) + yy / (110.0 * scale))
              + 0.021 * np.sin(xx / (37.0 * scale) - yy / (53.0 * scale)))
    height = np.clip((height - height[pad].min()) / (height[pad].max() - height[pad].min()), 0, 1)
    q = np.minimum((height * BAND_COUNT).astype(int), BAND_COUNT - 1)
    pos = [p for p, _ in BANDS]
    cols = np.array([[np.interp((i + 0.5) / BAND_COUNT, pos, [c[k] for _, c in BANDS])
                      for k in range(3)] for i in range(BAND_COUNT)])
    rgb = cols[q]

    edge = np.zeros(pad.shape, bool)
    edge[:, 1:] |= q[:, 1:] != q[:, :-1]
    edge[1:, :] |= q[1:, :] != q[:-1, :]
    edge = np.asarray(Image.fromarray((edge * 255).astype(np.uint8))
                      .filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5 * scale))
                      ).astype(np.float32) / 255
    rgb = rgb * (1 - 0.3 * edge[..., None])
    line = (lines * 0.3)[..., None]
    rgb = rgb * (1 - line) + np.array(CONTOUR, np.float32) * line

    # Toes: the original blue shading re-mapped onto the site's glacier blues.
    t = np.clip((lum - 110) / 105, 0, 1)[..., None]
    toes = np.array(TOE_DARK, np.float32) * (1 - t) + np.array(TOE_LIGHT, np.float32) * t
    out = np.where(pad[..., None], rgb, np.where(blue[..., None], toes, a[..., :3]))
    img = Image.fromarray(np.dstack([out, alpha * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    return img.crop(img.getchannel('A').getbbox())
