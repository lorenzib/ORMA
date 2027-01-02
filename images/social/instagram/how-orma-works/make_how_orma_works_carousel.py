import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent))
from orma_slides import (  # noqa: E402
    FOREST, IMAGES, INK, INK_SOFT, LEFT, LINE, RIGHT, SAFE, SAFE_SOFT, SAGE_DIM, TOP,
    body, bold, cover_slide, eyebrow, heading, panel, photo_in, pill, save_carousel, slide, write, write_right,
)


def draw_profile_panel(image: Image.Image) -> None:
    panel(image, (LEFT, TOP, RIGHT, 700))
    draw = ImageDraw.Draw(image)
    draw.ellipse((134, 296, 274, 436), fill=FOREST)
    paw = Image.open(IMAGES / "brand" / "orma-paw-mountain.png").convert("RGBA")
    paw = paw.resize((92, round(92 * paw.height / paw.width)), Image.Resampling.LANCZOS)
    image.paste(paw, (158, 318), paw)
    draw.text((312, 312), "YOUR DOG", font=bold(23), fill=INK_SOFT)
    draw.text((312, 350), "One profile, used across ORMA", font=heading(41), fill=INK)
    x = 134
    for label in ("Fitness", "Age", "Health", "Build"):
        x = pill(image, (x, 492), label, SAGE_DIM, INK, size=27) + 14
    draw.line((134, 582, 946, 582), fill=LINE, width=2)
    draw.text((134, 612), "Saved once. Reflected in every match.", font=body(30), fill=INK_SOFT)


def card_two() -> Image.Image:
    image = slide(2)
    eyebrow(image, 180, "STEP ONE · YOUR DOG")
    draw_profile_panel(image)
    y = write(image, 756, "Tell us about your dog", heading(74), 80)
    y = write(image, y + 22, "Add their fitness, age, health and build. A young collie and a senior Labrador need different days out.", body(39), 52)
    write(image, y + 28, "Set it up once. We use it for every match.", heading(50), 57)
    return image


def card_three() -> Image.Image:
    image = slide(3)
    eyebrow(image, 180, "STEP TWO · THE MOUNTAIN")
    # Mittlerer Rundweg am Karer See (osm-19974724), which trail-level.js rates Moderate.
    photo_in(image, IMAGES / "trails" / "osm-19974724-ewxarw0prqxi8gcwumxt.jpg", (LEFT, TOP, RIGHT, 700), anchor=0.85)
    pill(image, (118, 628), "Trail level: Moderate", SAGE_DIM, INK, size=26)
    y = write(image, 756, "Get to know the trail", heading(74), 80)
    y = write(
        image, y + 22,
        "Every trail is Easy, Moderate or Demanding. You’ll also see the distance, climb, shade, water and heat.",
        body(38), 50,
    )
    write(image, y + 28, "The level comes from the ground, so it’s the same for every dog.", heading(50), 57)
    return image


def card_four() -> Image.Image:
    image = slide(4)
    eyebrow(image, 300, "STEP THREE · THE MATCH")
    y = write(image, 370, "See how well it fits your dog", heading(82), 88)
    y = write(
        image, y + 36,
        "Your dog gets a match percentage for each trail, with the cautions listed. 85% or more is a strong option.",
        body(41), 55,
    )
    write(image, y + 44, "You can see what lowered the score, and by how much.", heading(56), 63)
    return image


def card_five() -> Image.Image:
    image = slide(5)
    eyebrow(image, 290, "WHAT THE SCORE MEANS")
    y = write(image, 360, "We tell you what we haven’t checked", heading(74), 80)
    y = write(
        image, y + 34,
        "If a route is missing a key check, its match can’t go above 80%.",
        body(40), 53,
    )
    y = write(image, y + 26, "If you skip a question about your dog, it won’t count for or against a trail.", body(40), 53)
    write(image, y + 44, "The score is a guide, not a guarantee. When in doubt, choose the gentler trail.", heading(54), 61)
    return image


def draw_trail_card(image: Image.Image) -> None:
    panel(image, (600, TOP, RIGHT, 790))
    photo_in(image, IMAGES / "lago-di-carezza.webp", (616, TOP + 16, RIGHT - 16, 500), anchor=0.3, radius=18)
    pill(image, (626, 522), "Match for your dog", SAFE_SOFT, SAFE, size=21)
    draw = ImageDraw.Draw(image)
    draw.text((626, 582), "Lago di Carezza Loop", font=heading(33), fill=INK)
    draw.text((626, 630), "1.5 km · 21 m climb", font=bold(23), fill=INK_SOFT)
    draw.line((626, 676, 964, 676), fill=LINE, width=2)
    for y, label, value in ((692, "Shade", "60%"), (734, "Water", "Mapped")):
        draw.text((626, y), label, font=body(23), fill=INK_SOFT)
        draw.text((964, y), value, font=bold(23), fill=INK, anchor="ra")


def card_six() -> Image.Image:
    image = slide(6)
    eyebrow(image, 180, "FROM PROFILE TO TRAIL")
    draw_trail_card(image)
    write(
        image, TOP + 50,
        "Search by valley. Compare distance, climb, shade, water and your dog’s match.",
        body(39), 54, width=460,
    )
    y = write(
        image, 840,
        "Pack the water. Grab the lead. Enjoy the trail together.",
        heading(70), 77,
    )
    write_right(image, y + 32, "Find your walk at app-orma.com  →")
    return image


def main() -> None:
    cover = cover_slide(
        "HOW ORMA WORKS",
        "How to find the right walk for your dog",
        "Three steps, from your dog’s profile to your next trail.",
    )
    slides = [cover, card_two(), card_three(), card_four(), card_five(), card_six()]
    save_carousel(slides, ROOT / "export", "orma-how-it-works", "orma-how-it-works-sequence.png")


if __name__ == "__main__":
    main()
