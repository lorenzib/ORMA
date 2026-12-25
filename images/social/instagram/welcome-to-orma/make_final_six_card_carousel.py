import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
PREVIOUS = ROOT / "revised-six-card" / "export"
OUTPUT = ROOT / "final-six-card" / "export"
# `--without-founder` draws the version with no picture of the founder.
OUTPUT_WITHOUT_FOUNDER = ROOT / "final-six-card" / "export-without-founder"
BACKGROUND = ROOT / "orma-bg.png"
SITE_IMAGES = ROOT.parents[2]

BRICOLAGE = ROOT / "fonts" / "BricolageGrotesque.ttf"
INTER = ROOT / "fonts" / "Inter.ttf"

CREAM = "#F4EFE4"
FRAME = "#8FA898"
SAGE = "#B9CABC"
NUMBER = "#C4CEC7"


def font(path: Path, size: int, variation: str = "Regular") -> ImageFont.FreeTypeFont:
    loaded = ImageFont.truetype(str(path), size=size)
    loaded.set_variation_by_name(variation.encode())
    return loaded


def wrap_lines(draw: ImageDraw.ImageDraw, text: str, selected_font: ImageFont.FreeTypeFont, width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if draw.textbbox((0, 0), candidate, font=selected_font)[2] <= width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_wrapped(
    draw: ImageDraw.ImageDraw,
    text: str,
    xy: tuple[int, int],
    selected_font: ImageFont.FreeTypeFont,
    width: int,
    line_height: int,
    fill: str = CREAM,
) -> int:
    x, y = xy
    for line in wrap_lines(draw, text, selected_font, width):
        draw.text((x, y), line, font=selected_font, fill=fill)
        y += line_height
    return y


def draw_spaced(
    draw: ImageDraw.ImageDraw,
    text: str,
    xy: tuple[int, int],
    selected_font: ImageFont.FreeTypeFont,
    spacing: int,
    fill: str,
) -> None:
    x, y = xy
    for character in text:
        draw.text((x, y), character, font=selected_font, fill=fill)
        x += draw.textlength(character, font=selected_font) + spacing


def draw_number(draw: ImageDraw.ImageDraw, current: int) -> None:
    selected_font = font(INTER, 38, "Bold")
    label = f"{current} / 6"
    width = draw.textbbox((0, 0), label, font=selected_font)[2]
    draw.text((1010 - width, 58), label, font=selected_font, fill=NUMBER)


def draw_initialism_line(draw: ImageDraw.ImageDraw, xy: tuple[int, int]) -> None:
    regular = font(INTER, 38, "Regular")
    bold = font(INTER, 38, "Bold")
    segments = [
        ("O", bold), ("ptimised ", regular),
        ("R", bold), ("oute ", regular),
        ("M", bold), ("apping for ", regular),
        ("A", bold), ("ll dogs", regular),
    ]
    x, y = xy
    for text, selected_font in segments:
        draw.text((x, y), text, font=selected_font, fill=CREAM)
        x += draw.textlength(text, font=selected_font)


def paste_framed(canvas: Image.Image, path: Path, box: tuple[int, int, int, int], anchor: float = 0.5) -> None:
    """Fill the frame `box` with a photo, cropped to fit; `anchor` 0 keeps the top."""
    border = 5
    width, height = box[2] - box[0] - border * 2, box[3] - box[1] - border * 2
    photo = Image.open(path).convert("RGB")
    scale = max(width / photo.width, height / photo.height)
    photo = photo.resize((round(photo.width * scale), round(photo.height * scale)), Image.Resampling.LANCZOS)
    left, top = (photo.width - width) // 2, round((photo.height - height) * anchor)
    ImageDraw.Draw(canvas).rectangle((box[0], box[1], box[2] - 1, box[3] - 1), fill=FRAME)
    canvas.paste(photo.crop((left, top, left + width, top + height)), (box[0] + border, box[1] + border))


def card_one(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 1)
    draw_spaced(draw, "OUR STORY", (105, 436), font(INTER, 29, "Bold"), 6, SAGE)
    y = draw_wrapped(draw, "Welcome to ORMA", (105, 508), font(BRICOLAGE, 90, "SemiBold"), 620, 94)
    y += 44
    draw_wrapped(
        draw,
        "The personalised trail guide for dogs and their humans.",
        (105, y),
        font(INTER, 43, "Regular"),
        820,
        62,
    )
    return image


def card_two(background: Image.Image) -> Image.Image:
    previous = Image.open(PREVIOUS / "orma-welcome-02.png").convert("RGB")
    image = background.copy()
    draw = ImageDraw.Draw(image)

    framed_photo = (133, 177, 947, 791)
    image.paste(previous.crop(framed_photo), framed_photo[:2])

    draw_number(draw, 2)
    draw_spaced(draw, "WHERE IT BEGAN", (105, 124), font(INTER, 29, "Bold"), 6, SAGE)
    y = draw_wrapped(draw, "Born in the Italian Dolomites", (105, 825), font(BRICOLAGE, 76, "SemiBold"), 850, 79)
    y += 35
    draw_wrapped(
        draw,
        "The Dolomites and the Tre Cime ridge represent the mountains that shaped my life and inspired our mission.",
        (105, y),
        font(INTER, 40, "Regular"),
        850,
        52,
    )
    return image


def card_three(background: Image.Image, founder: bool = True) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)

    framed_photo = (95, 177, 985, 666)
    if founder:
        previous = Image.open(PREVIOUS / "orma-welcome-03.png").convert("RGB")
        image.paste(previous.crop(framed_photo), framed_photo[:2])
    else:
        paste_framed(image, SITE_IMAGES / "about" / "freddy.jpg", framed_photo, anchor=0.7)

    draw_number(draw, 3)
    draw_spaced(draw, "THE DOG BEHIND ORMA", (105, 124), font(INTER, 29, "Bold"), 6, SAGE)

    y = draw_wrapped(
        draw,
        "I grew up hiking these trails with my best friend, Freddy, a terrier cross who went from a whirlwind of puppy energy to an old dog choosing every step with quiet care.",
        (105, 726),
        font(INTER, 40, "Regular"),
        860,
        49,
    )
    y += 35
    draw_wrapped(
        draw,
        "Walking beside him through every stage of his life shaped everything ORMA is today.",
        (105, y),
        font(BRICOLAGE, 52, "SemiBold"),
        860,
        57,
    )
    return image


def card_four(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 4)
    draw_spaced(draw, "OUR FOUNDING PRINCIPLE", (105, 320), font(INTER, 29, "Bold"), 6, SAGE)
    y = draw_wrapped(
        draw,
        "The route must adapt to the dog, never the other way around.",
        (105, 398),
        font(BRICOLAGE, 78, "SemiBold"),
        800,
        84,
    )
    y += 42
    draw_wrapped(
        draw,
        "Knowing the terrain before setting out protects more than their safety. It preserves the joy of the walk.",
        (105, y),
        font(INTER, 42, "Regular"),
        850,
        58,
    )
    return image


def card_five(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)

    draw_number(draw, 5)
    draw_spaced(draw, "THE MEANING OF ORMA", (105, 320), font(INTER, 29, "Bold"), 6, SAGE)

    y = draw_wrapped(draw, "A footprint and a promise", (105, 398), font(BRICOLAGE, 74, "SemiBold"), 850, 78)
    y += 42
    y = draw_wrapped(
        draw,
        "In Italian, orma means a footprint or trace left behind.",
        (105, y),
        font(INTER, 38, "Regular"),
        850,
        49,
    )
    y += 25
    y = draw_wrapped(
        draw,
        "For us, it is the mark a dog leaves on a trail, and the one they leave on your life.",
        (105, y),
        font(INTER, 38, "Regular"),
        850,
        49,
    )
    y += 28
    draw.text((105, y), "It is also our promise:", font=font(INTER, 38, "Regular"), fill=CREAM)
    y += 49
    draw_initialism_line(draw, (105, y))
    y += 49
    draw.text((105, y), "(and their humans),", font=font(INTER, 38, "Regular"), fill=CREAM)
    y += 70
    draw_wrapped(
        draw,
        "so every adventure can begin with confidence.",
        (105, y),
        font(INTER, 38, "Regular"),
        850,
        49,
    )
    return image


def card_six(background: Image.Image, founder: bool = True) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)

    framed_photo = (640, 199, 1015, 695)
    if founder:
        previous = Image.open(PREVIOUS / "orma-welcome-06.png").convert("RGB")
        image.paste(previous.crop(framed_photo), framed_photo[:2])
    else:
        paste_framed(image, SITE_IMAGES / "lago-di-carezza.webp", framed_photo, anchor=0.2)

    draw_number(draw, 6)
    draw_spaced(draw, "THE JOURNEY AHEAD", (105, 124), font(INTER, 29, "Bold"), 6, SAGE)
    # The count is in ../SOURCES.md: 4,659 verified walks on 25 December 2026.
    draw_wrapped(
        draw,
        "As we launch, ORMA features more than 4,600 verified dog walks, and as we expand, our purpose remains simple. We map these routes because",
        (105, 392),
        font(INTER, 36, "Regular"),
        500,
        49,
    )
    y = draw_wrapped(
        draw,
        "a walk is never just a walk when shared with a dog. It is an act of partnership, curiosity, and joy.",
        (105, 730),
        font(BRICOLAGE, 66, "SemiBold"),
        880,
        72,
    )

    selected_font = font(INTER, 34, "Bold")
    credit = "Benedetta, Founder of ORMA"
    width = draw.textbbox((0, 0), credit, font=selected_font)[2]
    draw.text((975 - width, y + 40), credit, font=selected_font, fill=CREAM)
    return image


def build_preview(paths: list[Path], output: Path) -> None:
    thumb_size = (324, 405)
    gap = 18
    margin = 24
    preview = Image.new("RGB", (margin * 2 + thumb_size[0] * 3 + gap * 2, margin * 2 + thumb_size[1] * 2 + gap), "#F3F1EC")
    for index, path in enumerate(paths):
        card = Image.open(path).convert("RGB")
        card.thumbnail(thumb_size, Image.Resampling.LANCZOS)
        x = margin + (index % 3) * (thumb_size[0] + gap)
        y = margin + (index // 3) * (thumb_size[1] + gap)
        preview.paste(card, (x, y))
    preview.save(output / "orma-welcome-final-sequence.png", quality=95)


def main() -> None:
    founder = "--without-founder" not in sys.argv[1:]
    output = OUTPUT if founder else OUTPUT_WITHOUT_FOUNDER
    output.mkdir(parents=True, exist_ok=True)
    background = Image.open(BACKGROUND).convert("RGB")
    output_paths: list[Path] = []

    builders = [
        card_one,
        card_two,
        lambda image: card_three(image, founder),
        card_four,
        card_five,
        lambda image: card_six(image, founder),
    ]
    for number, builder in enumerate(builders, start=1):
        output_path = output / f"orma-welcome-{number:02d}.png"
        builder(background).save(output_path, quality=95)
        output_paths.append(output_path)

    build_preview(output_paths, output)


if __name__ == "__main__":
    main()
