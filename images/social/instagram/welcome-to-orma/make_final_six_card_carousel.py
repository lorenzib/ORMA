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
        "ORMA started in the Italian Dolomites, on the trails we grew up hiking. The three peaks in our logo are the Tre Cime.",
        body(38), 50,
    )
    return image


def card_three() -> Image.Image:
    image = slide(3)
    eyebrow(image, 180, "THE DOG BEHIND ORMA")
    photo_in(image, IMAGES / "about" / "freddy.jpg", (LEFT, TOP, RIGHT, 740), anchor=0.7)
    y = write(
        image, 786,
        "Freddy, our terrier cross, went from a whirlwind puppy to an old dog who picked every step with care.",
        body(41), 55,
    )
    write(
        image, y + 30,
        "He taught us that the right walk changes as your dog does.",
        heading(60), 67,
    )
    return image


def card_four() -> Image.Image:
    image = slide(4)
    eyebrow(image, 330, "HOW WE SEE IT")
    y = write(image, 400, "Plan the walk around your dog", heading(82), 88)
    write(
        image, y + 36,
        "A route that’s easy at three can be too much at twelve. Check the distance, the climb and the ground before you set out, and you’ll both enjoy it more.",
        body(42), 57,
    )
    return image


def card_five() -> Image.Image:
    image = slide(5)
    eyebrow(image, 330, "THE MEANING OF ORMA")
    y = write(image, 400, "Orma means footprint", heading(82), 88)
    y = write(image, y + 36, "It’s the Italian word for the print your dog leaves on the trail.", body(42), 57)
    write(
        image, y + 34,
        "For us, it’s also the mark they leave on your life.",
        heading(54), 62,
    )
    return image


def card_six() -> Image.Image:
    image = slide(6)
    eyebrow(image, 180, "START EXPLORING")
    photo_in(image, IMAGES / "lago-di-carezza.webp", (600, TOP, RIGHT, 770), anchor=0.2)
    # The count is in ../SOURCES.md: 4,659 verified walks on 25 December 2026.
    write(
        image, TOP + 100,
        "More than 5,000 verified dog walks in Italy, France, Switzerland, Austria and Germany.",
        body(39), 54, width=460,
    )
    y = write(
        image, 822,
        "Find walks that fit your dog, not just your destination.",
        heading(76), 82,
    )
    write_right(image, y + 30, "Find your walk at app-orma.com  →")
    return image


def main() -> None:
    cover = cover_slide(
        "WELCOME TO ORMA",
        "The trail guide for you and your dog",
        "Mountain walks matched to your dog’s fitness, age, health and build.",
    )
    slides = [cover, card_two(), card_three(), card_four(), card_five(), card_six()]
    save_carousel(slides, ROOT / "final-six-card" / "export", "orma-welcome", "orma-welcome-final-sequence.png")


if __name__ == "__main__":
    main()
