import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent))
from orma_slides import (  # noqa: E402
    ACCENT, INFO_SOFT, INK, INK_SOFT, LEFT, LINE, RIGHT, SAFE, SAFE_SOFT, SAGE_DIM, TOP,
    body, cover_slide, eyebrow, heading, panel, pill, rounded_mask, save_carousel, slide, write, write_right,
)


def paste_capture(image: Image.Image, name: str) -> int:
    """Frame a picture of the site at full width and return the frame's bottom edge."""
    capture = Image.open(ROOT / "ui-captures" / name).convert("RGB")
    border, width = 3, RIGHT - LEFT - 6
    size = (width, round(capture.height * width / capture.width))
    bottom = TOP + size[1] + border * 2
    panel(image, (LEFT, TOP, RIGHT, bottom), LINE, None, 24)
    fitted = capture.resize(size, Image.Resampling.LANCZOS)
    image.paste(fitted, (LEFT + border, TOP + border), rounded_mask(size, 21))
    return bottom


def picture_slide(number: int, label: str, bottom_of, title: str, text: str, closing: str) -> Image.Image:
    image = slide(number)
    eyebrow(image, 180, label)
    y = write(image, bottom_of(image) + 54, title, heading(70), 76)
    y = write(image, y + 22, text, body(39), 52)
    write(image, y + 30, closing, heading(50), 57)
    return image


def draw_labels_panel(image: Image.Image) -> int:
    """The three trust labels, drawn here because the site's own wording for
    Verified ("official sources") does not hold for every verified walk."""
    rows = [
        ("VERIFIED BY ORMA", SAFE_SOFT, SAFE, "Checked against recorded sources."),
        ("REVIEWED BY ORMA", SAGE_DIM, INK_SOFT, "Checked, with something still missing."),
        ("IMPORTED", INFO_SOFT, ACCENT, "From OpenStreetMap. Not checked by us yet."),
    ]
    bottom = TOP + 28 + len(rows) * 116
    panel(image, (LEFT, TOP, RIGHT, bottom))
    y = TOP + 26
    for label, fill, ink, meaning in rows:
        pill(image, (128, y), label, fill, ink)
        ImageDraw.Draw(image).text((128, y + 56), meaning, font=body(31), fill=INK)
        y += 116
    return bottom


def card_six() -> Image.Image:
    image = slide(6)
    eyebrow(image, 180, "WHAT WE KNOW, WE LABEL")
    y = write(
        image, draw_labels_panel(image) + 48,
        "Verified means we’ve checked the walk against recorded sources, such as a tourist board, a park or a waymarked route. It doesn’t mean we’ve walked it.",
        body(38), 51,
    )
    y = write(image, y + 34, "The score is a guide, not a guarantee. When in doubt, choose the gentler trail.", heading(54), 61)
    write_right(image, y + 32, "See how we score at app-orma.com  →", 30)
    return image


def main() -> None:
    slides = [
        cover_slide(
            "HOW ORMA ASSESSES A TRAIL",
            "How we score a trail for your dog",
            "The ground, the conditions and your dog. Here’s what counts.",
        ),
        picture_slide(
            2, "STEP ONE · THE MOUNTAIN", lambda image: paste_capture(image, "trail-facts.png"),
            "We start with the trail",
            "Distance, climb and descent. Surface, drops and recorded hazards. The facts you’d want before any mountain walk.",
            "Then the facts your dog needs: shade, water, heat and local dog rules.",
        ),
        picture_slide(
            3, "TWO SCORES ON EVERY TRAIL", lambda image: paste_capture(image, "two-scores.png"),
            "Easy, Moderate or Demanding",
            "The trail level comes from the ground: how steep it is, how rough it is, and whether there are drops beside the path.",
            "It’s the same for every dog. The match is personal.",
        ),
        picture_slide(
            4, "STEP TWO · THE MATCH", lambda image: paste_capture(image, "dog-limits.png"),
            "Then we add your dog",
            "In our scoring, high fitness means up to 18 km and 1,200 m of climb. Low fitness means 5 km and 250 m.",
            "Age, health and build can lower those limits.",
        ),
        picture_slide(
            5, "STEP THREE · OUR CONFIDENCE", lambda image: paste_capture(image, "held-at-80.png"),
            "Missing a check? We cap the score.",
            "If we haven’t checked the path, drops, ground or dog rules, the match stays at 80% or below.",
            "The missing points are our homework, not your dog’s.",
        ),
        card_six(),
    ]
    save_carousel(slides, ROOT / "export", "orma-assessment", "orma-assessment-sequence.png")


if __name__ == "__main__":
    main()
