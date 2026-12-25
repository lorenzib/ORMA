import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent))
from orma_slides import (  # noqa: E402
    IMAGES, LEFT, RIGHT, TOP,
    body, cover_slide, eyebrow, heading, photo_in, save_carousel, slide, write, write_right,
)


def card_two() -> Image.Image:
    image = slide(2)
    eyebrow(image, 180, "WHERE IT BEGAN")
    photo_in(image, ROOT / "source" / "IMG_5252.jpg", (LEFT, TOP, RIGHT, 830))
    y = write(image, 872, "Born in the Dolomites", heading(76), 82)
    write(
        image, y + 22,
        "The Tre Cime in our logo stand for the mountains that shaped us. Up here you learn to start slow, watch the sky and wait for your partner.",
        body(38), 50,
    )
    return image


def card_three() -> Image.Image:
    image = slide(3)
    eyebrow(image, 180, "THE DOG BEHIND ORMA")
    photo_in(image, IMAGES / "about" / "freddy.jpg", (LEFT, TOP, RIGHT, 740), anchor=0.7)
    y = write(
        image, 786,
        "Freddy, a terrier cross, started out as a whirlwind on four paws. Years later, he chose every step with quiet care.",
        body(41), 55,
    )
    write(
        image, y + 30,
        "So we slowed down, and learned to walk at his pace.",
        heading(62), 69,
    )
    return image


def card_four() -> Image.Image:
    image = slide(4)
    eyebrow(image, 330, "OUR FOUNDING PRINCIPLE")
    y = write(image, 400, "The mountain won’t change for your dog. The route can.", heading(82), 88)
    write(
        image, y + 36,
        "A sunny scree slope that is fun at three can be hard work at twelve. Knowing the ground before you lace up keeps the joy in the walk.",
        body(42), 57,
    )
    return image


def card_five() -> Image.Image:
    image = slide(5)
    eyebrow(image, 330, "THE MEANING OF ORMA")
    y = write(image, 400, "A footprint left behind", heading(82), 88)
    y = write(image, y + 36, "In Italian, an orma is a footprint, a trace.", body(42), 57)
    write(
        image, y + 34,
        "One on the trail, gone with the next rain. One on your life, there for good.",
        heading(54), 62,
    )
    return image


def card_six() -> Image.Image:
    image = slide(6)
    eyebrow(image, 180, "THE JOURNEY AHEAD")
    photo_in(image, IMAGES / "lago-di-carezza.webp", (600, TOP, RIGHT, 770), anchor=0.2)
    # The count is in ../SOURCES.md: 4,659 verified walks on 25 December 2026.
    write(
        image, TOP + 100,
        "More than 4,600 verified dog walks, across the Alps and beyond. For each one, we show what it asks of your dog.",
        body(39), 54, width=460,
    )
    y = write(
        image, 822,
        "Find walks that fit your dog, not just your destination.",
        heading(76), 82,
    )
    write_right(image, y + 30, "Freddy’s human")
    return image


def main() -> None:
    cover = cover_slide(
        "WELCOME TO ORMA",
        "He set the pace.\nWe followed.",
        "The dog who taught us to read a mountain, and the trail guide that came from it.",
    )
    slides = [cover, card_two(), card_three(), card_four(), card_five(), card_six()]
    save_carousel(slides, ROOT / "final-six-card" / "export", "orma-welcome", "orma-welcome-final-sequence.png")


if __name__ == "__main__":
    main()
