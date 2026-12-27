"""Shared look of the ORMA Instagram slides: the app's colours, type and logo.

The colours are the ones in `:root` of styles.css and the logo is the current
one in images/brand, so a slide looks like a screen of the app.
"""
from pathlib import Path

from PIL import Image, ImageCms, ImageDraw, ImageFont, ImageOps
from io import BytesIO

HERE = Path(__file__).resolve().parent
IMAGES = HERE.parents[1]
FONTS = HERE / "welcome-to-orma" / "fonts"
BRICOLAGE = FONTS / "BricolageGrotesque.ttf"
INTER = FONTS / "Inter.ttf"
LOGO = IMAGES / "brand" / "orma-icon-1024.png"
PAW = IMAGES / "brand" / "orma-paw-mountain.png"

BG = "#F5F2E8"
CARD = "#FFFFFF"
INK = "#2E4034"
INK_SOFT = "#59695D"
FOREST = "#3D5445"
ACCENT = "#3E7A91"
SAGE_DIM = "#E4EADF"
SAFE, SAFE_SOFT = "#2C5C34", "#DCEBDD"
INFO_SOFT = "#EAF3F6"
LINE = "#DEDDD0"

WIDTH, HEIGHT = 1080, 1350
LEFT, RIGHT = 90, 990
BAR = 128
TOP = 250  # where a picture or card starts, under the eyebrow
SLIDES = 6

Box = tuple[int, int, int, int]


def font(path: Path, size: int, variation: str) -> ImageFont.FreeTypeFont:
    loaded = ImageFont.truetype(str(path), size=size)
    loaded.set_variation_by_name(variation.encode())
    return loaded


def heading(size: int) -> ImageFont.FreeTypeFont:
    return font(BRICOLAGE, size, "SemiBold")


def body(size: int) -> ImageFont.FreeTypeFont:
    return font(INTER, size, "Regular")


def bold(size: int) -> ImageFont.FreeTypeFont:
    return font(INTER, size, "Bold")


def rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    scale = 4
    mask = Image.new("L", (size[0] * scale, size[1] * scale), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] * scale - 1, size[1] * scale - 1), radius * scale, fill=255)
    return mask.resize(size, Image.Resampling.LANCZOS)


def panel(image: Image.Image, box: Box, fill: str = CARD, outline: str | None = LINE, radius: int = 28) -> None:
    """A card as the app draws it: a flat fill, a hairline and soft corners."""
    size = (box[2] - box[0], box[3] - box[1])
    if outline:
        image.paste(outline, box, rounded_mask(size, radius))
        box = (box[0] + 2, box[1] + 2, box[2] - 2, box[3] - 2)
        size, radius = (size[0] - 4, size[1] - 4), radius - 2
    image.paste(fill, box, rounded_mask(size, radius))


def pill(image: Image.Image, xy: tuple[int, int], label: str, fill: str, ink: str, size: int = 23) -> int:
    """Draw a label pill and return its right edge."""
    draw = ImageDraw.Draw(image)
    selected = bold(size)
    height = size + 22
    right = xy[0] + round(draw.textlength(label, font=selected)) + 36
    panel(image, (xy[0], xy[1], right, xy[1] + height), fill, None, height // 2)
    draw.text((xy[0] + 18, xy[1] + height // 2), label, font=selected, fill=ink, anchor="lm")
    return right


def open_photo(path: Path) -> Image.Image:
    photo = ImageOps.exif_transpose(Image.open(path))
    profile = photo.info.get("icc_profile")
    photo = photo.convert("RGB")
    if profile:
        photo = ImageCms.profileToProfile(photo, ImageCms.ImageCmsProfile(BytesIO(profile)), ImageCms.createProfile("sRGB"))
    return photo


def photo_in(image: Image.Image, path: Path, box: Box, anchor: float = 0.5, radius: int = 28) -> None:
    """Fill `box` with a photo, cropped to fit; `anchor` 0 keeps its top, 1 its bottom."""
    size = (box[2] - box[0], box[3] - box[1])
    fitted = ImageOps.fit(open_photo(path), size, Image.Resampling.LANCZOS, centering=(0.5, anchor))
    image.paste(fitted, box[:2], rounded_mask(size, radius))


def write(image: Image.Image, y: int, text: str, selected: ImageFont.FreeTypeFont, leading: int,
          fill: str = INK, x: int = LEFT, width: int = RIGHT - LEFT) -> int:
    """Wrap and draw text, and return the y just under it. A newline starts a new line."""
    for part in text.split("\n"):
        y = write_line(image, y, part, selected, leading, fill, x, width)
    return y


def write_line(image: Image.Image, y: int, text: str, selected: ImageFont.FreeTypeFont, leading: int,
               fill: str, x: int, width: int) -> int:
    draw = ImageDraw.Draw(image)
    lines: list[list[str]] = [[]]
    for word in text.split():
        if lines[-1] and draw.textlength(" ".join(lines[-1] + [word]), font=selected) > width:
            lines.append([])
        lines[-1].append(word)
    # No word is left alone on the last line.
    if len(lines) > 1 and len(lines[-1]) == 1 and len(lines[-2]) > 2:
        lines[-1].insert(0, lines[-2].pop())
    for line in lines:
        draw.text((x, y), " ".join(line), font=selected, fill=fill)
        y += leading
    return y


def write_right(image: Image.Image, y: int, text: str, size: int = 32, fill: str = ACCENT) -> None:
    ImageDraw.Draw(image).text((RIGHT, y), text, font=bold(size), fill=fill, anchor="ra")


def eyebrow(image: Image.Image, y: int, text: str, fill: str = ACCENT) -> None:
    draw = ImageDraw.Draw(image)
    selected = bold(27)
    x = float(LEFT)
    for character in text:
        draw.text((x, y), character, font=selected, fill=fill)
        x += draw.textlength(character, font=selected) + 4


def paw_watermark(image: Image.Image, colour: str, strength: float) -> None:
    """The logo's paw, large and faint in the lower right corner, as in the site's footer."""
    paw = Image.open(PAW).convert("RGBA")
    width = 640
    alpha = paw.getchannel("A").resize((width, round(width * paw.height / paw.width)), Image.Resampling.LANCZOS)
    image.paste(colour, (WIDTH - 500, HEIGHT - 470), alpha.point(lambda value: round(value * strength)))


def slide(number: int, cover: bool = False, total: int = SLIDES) -> Image.Image:
    """An empty slide: the app's green bar with the logo, on cream, or a full green cover."""
    image = Image.new("RGB", (WIDTH, HEIGHT), FOREST if cover else BG)
    paw_watermark(image, BG if cover else FOREST, 0.12 if cover else 0.07)
    draw = ImageDraw.Draw(image)
    if not cover:
        draw.rectangle((0, 0, WIDTH, BAR), fill=FOREST)
    logo = Image.open(LOGO).convert("RGBA").resize((84, 84), Image.Resampling.LANCZOS)
    image.paste(logo, (LEFT, 22), logo)
    draw.text((LEFT + 104, 64), "ORMA", font=heading(48), fill=BG, anchor="lm")
    draw.text((RIGHT, 64), f"{number} / {total}", font=bold(34), fill=SAGE_DIM, anchor="rm")
    return image


def cover_slide(label: str, title: str, text: str, total: int = SLIDES) -> Image.Image:
    image = slide(1, cover=True, total=total)
    eyebrow(image, 400, label, SAGE_DIM)
    y = write(image, 470, title, heading(92), 98, BG)
    write(image, y + 36, text, body(43), 58, BG, width=840)
    return image


def save_carousel(slides: list[Image.Image], folder: Path, stem: str, preview_name: str) -> None:
    """Save the slides, and one picture of them all for checking the sequence."""
    folder.mkdir(parents=True, exist_ok=True)
    thumb, gap, margin = (540, 675), 24, 32
    preview = Image.new("RGB", (margin * 2 + thumb[0] * 3 + gap * 2, margin * 2 + thumb[1] * 2 + gap), "#D9D6CA")
    for index, image in enumerate(slides):
        image.save(folder / f"{stem}-{index + 1:02d}.png")
        position = (margin + index % 3 * (thumb[0] + gap), margin + index // 3 * (thumb[1] + gap))
        preview.paste(image.resize(thumb, Image.Resampling.LANCZOS), position)
    preview.save(folder / preview_name)
