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
    y = write(image, 872, "Born in the Italian Dolomites", heading(72), 76)
    write(
        image, y + 22,
        "The Dolomites and the Tre Cime ridge represent the mountains that shaped my life and inspired our mission.",
        body(38), 50,
    )
    return image


def card_three() -> Image.Image:
    image = slide(3)
    eyebrow(image, 180, "THE DOG BEHIND ORMA")
    photo_in(image, IMAGES / "about" / "freddy.jpg", (LEFT, TOP, RIGHT, 740), anchor=0.7)
    y = write(
        image, 786,
        "I grew up hiking these trails with my best friend, Freddy, a terrier cross who went from a whirlwind of puppy energy to an old dog choosing every step with quiet care.",
        body(38), 50,
    )
    write(
        image, y + 28,
        "Walking beside him through every stage of his life shaped everything ORMA is today.",
        heading(50), 57,
    )
    return image


def card_four() -> Image.Image:
    image = slide(4)
    eyebrow(image, 330, "OUR FOUNDING PRINCIPLE")
    y = write(image, 400, "The route must adapt to the dog, never the other way around.", heading(82), 88)
    write(
        image, y + 36,
        "Knowing the terrain before setting out protects more than their safety. It preserves the joy of the walk.",
        body(42), 57,
    )
    return image


def card_five() -> Image.Image:
    image = slide(5)
    eyebrow(image, 330, "THE MEANING OF ORMA")
    y = write(image, 400, "A footprint left behind", heading(82), 88)
    y = write(image, y + 36, "In Italian, orma means a footprint, a track, a trace.", body(42), 57)
    write(
        image, y + 34,
        "For us, it is the mark a dog leaves on a trail, and the one they leave on your life.",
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
        "As we launch, ORMA features more than 4,600 verified dog walks, and as we expand, our purpose remains simple. We map these routes because",
        body(37), 51, width=470,
    )
    y = write(
        image, 822,
        "a walk is never just a walk when shared with a dog. It is an act of partnership, curiosity, and joy.",
        heading(66), 72,
    )
    write_right(image, y + 30, "Freddy’s human")
    return image


def main() -> None:
    cover = cover_slide("OUR STORY", "Welcome to ORMA", "The personalised trail guide for dogs and their humans.")
    slides = [cover, card_two(), card_three(), card_four(), card_five(), card_six()]
    save_carousel(slides, ROOT / "final-six-card" / "export", "orma-welcome", "orma-welcome-final-sequence.png")


if __name__ == "__main__":
    main()
