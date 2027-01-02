"""The "coming soon" Instagram Story: three full-screen frames, 1080 x 1920.

Instagram covers the top and bottom of a story with its own buttons, so all
text stays between SAFE_TOP and SAFE_BOTTOM. The copy says "coming soon", never
"opening", and names no date (owner, 27 December 2026).
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent))
from orma_slides import (  # noqa: E402
    BG, FOREST, IMAGES, LEFT, LOGO, PAW, RIGHT,
    body, bold, heading, open_photo, pill, write,
)

SIZE = (1080, 1920)
SAFE_TOP, SAFE_BOTTOM = 270, 1540


def brand(image: Image.Image) -> None:
    logo = Image.open(LOGO).convert("RGBA").resize((104, 104), Image.Resampling.LANCZOS)
    image.paste(logo, (LEFT, SAFE_TOP), logo)
    ImageDraw.Draw(image).text((LEFT + 128, SAFE_TOP + 52), "ORMA", font=heading(60), fill=BG, anchor="lm")


def photo_frame(photo: Path, across: float) -> Image.Image:
    """A photo that fills the screen, under ORMA green towards the top so the text reads."""
    image = ImageOps.fit(open_photo(photo), SIZE, Image.Resampling.LANCZOS, centering=(across, 0.5))
    shade = Image.new("L", (1, SIZE[1]))
    for y in range(SIZE[1]):
        shade.putpixel((0, y), round(236 * min(1, max(0, (1330 - y) / 520))))
    image.paste(FOREST, (0, 0), shade.resize(SIZE))
    brand(image)
    return image


def frame_one() -> Image.Image:
    image = photo_frame(IMAGES / "trails" / "osm-19974725-siogytmasfv00ms7pglt.jpg", 0.6)
    pill(image, (LEFT, 440), "Coming soon", BG, FOREST, 44)
    write(image, 540, "The trail guide for you and your dog", heading(112), 118, BG)
    return image


def frame_two() -> Image.Image:
    image = photo_frame(IMAGES / "trails" / "prato-piazza-vfbeafqdaiwz5aswuwlh.jpg", 0.5)
    y = write(image, 470, "Find walks that fit your dog, not just your destination.", heading(92), 100, BG)
    write(image, y + 34, "Matched to their fitness, age, health and build.", body(46), 62, BG)
    return image


def frame_three() -> Image.Image:
    image = Image.new("RGB", SIZE, FOREST)
    paw = Image.open(PAW).convert("RGBA")
    width = 460
    paw = paw.resize((width, round(width * paw.height / paw.width)), Image.Resampling.LANCZOS)
    image.paste(BG, ((SIZE[0] - width) // 2, 330), paw.getchannel("A"))
    draw = ImageDraw.Draw(image)
    centre, y = SIZE[0] // 2, 330 + paw.height + 70
    draw.text((centre, y), "Coming soon", font=heading(132), fill=BG, anchor="ma")
    # The count is in ../SOURCES.md: 5,183 verified walks on 27 December 2026.
    for index, line in enumerate(["More than 5,000 verified dog walks", "in Italy, France, Switzerland,", "Austria and Germany."]):
        draw.text((centre, y + 200 + index * 64), line, font=body(46), fill=BG, anchor="ma")
    label, selected = "Follow @app.orma for updates", bold(40)
    half = round(draw.textlength(label, font=selected) / 2) + 44
    top = y + 460
    draw.rounded_rectangle((centre - half, top, centre + half, top + 104), 52, fill=BG)
    draw.text((centre, top + 52), label, font=selected, fill=FOREST, anchor="mm")
    assert top + 104 <= SAFE_BOTTOM and centre + half <= RIGHT
    return image


def main() -> None:
    folder = ROOT / "export"
    folder.mkdir(exist_ok=True)
    frames = [frame_one(), frame_two(), frame_three()]
    preview = Image.new("RGB", (32 * 2 + 540 * 3 + 24 * 2, 32 * 2 + 960), "#D9D6CA")
    for index, image in enumerate(frames):
        image.save(folder / f"orma-coming-soon-{index + 1:02d}.png")
        preview.paste(image.resize((540, 960), Image.Resampling.LANCZOS), (32 + index * 564, 32))
    preview.save(folder / "orma-coming-soon-sequence.png")


if __name__ == "__main__":
    main()
