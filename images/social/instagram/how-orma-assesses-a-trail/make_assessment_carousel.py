from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "export"
CAPTURES = ROOT / "ui-captures"
WELCOME = ROOT.parent / "welcome-to-orma"
BACKGROUND = WELCOME / "orma-bg.png"
BRICOLAGE = WELCOME / "fonts" / "BricolageGrotesque.ttf"
INTER = WELCOME / "fonts" / "Inter.ttf"

CREAM = "#F4EFE4"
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
            if current:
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
    spacing: int = 6,
    fill: str = SAGE,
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


def paste_capture(canvas: Image.Image, name: str, top: int = 174, frame_width: int = 7) -> int:
    """Frame a whole capture at full slide width and return the frame's bottom edge."""
    capture = Image.open(CAPTURES / name).convert("RGB")
    left, right = 105, 975
    inner_w = right - left - frame_width * 2
    inner_h = round(capture.height * inner_w / capture.width)
    bottom = top + inner_h + frame_width * 2
    ImageDraw.Draw(canvas).rounded_rectangle((left, top, right, bottom), radius=10, fill=SAGE)
    fitted = capture.resize((inner_w, inner_h), Image.Resampling.LANCZOS)
    canvas.paste(fitted, (left + frame_width, top + frame_width))
    return bottom


def draw_labels_panel(canvas: Image.Image) -> int:
    """The three trust labels, drawn here because the site's own wording for
    Verified ("official sources") does not hold for every verified walk."""
    draw = ImageDraw.Draw(canvas)
    box = (105, 174, 975, 552)
    draw.rounded_rectangle(box, radius=24, fill="#E9E5D9", outline=SAGE, width=4)
    label_font = font(INTER, 23, "Bold")
    rows = [
        ("VERIFIED BY ORMA", "#D3E6D6", "#24583A", "Checked against recorded sources."),
        ("REVIEWED BY ORMA", "#D9DDD2", "#52665B", "Checked, with something still missing."),
        ("IMPORTED", "#D3E8E6", "#1F6A66", "From OpenStreetMap. Not checked by us yet."),
    ]
    y = 202
    for label, fill, ink, meaning in rows:
        width = draw.textlength(label, font=label_font)
        draw.rounded_rectangle((143, y, 143 + width + 36, y + 42), radius=21, fill=fill)
        draw.text((161, y + 6), label, font=label_font, fill=ink)
        draw.text((143, y + 52), meaning, font=font(INTER, 29, "Regular"), fill="#20372C")
        y += 112
    return box[3]


def card_one(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 1)
    draw_spaced(draw, "HOW ORMA ASSESSES A TRAIL", (105, 322), font(INTER, 27, "Bold"), spacing=5)
    y = draw_wrapped(
        draw,
        "Before a trail earns an ORMA score",
        (105, 410),
        font(BRICOLAGE, 78, "SemiBold"),
        850,
        82,
    )
    y += 44
    draw_wrapped(
        draw,
        "We look beyond distance and difficulty to understand what the route asks of a dog.",
        (105, y),
        font(INTER, 42, "Regular"),
        820,
        55,
    )
    return image


def card_two(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 2)
    draw_spaced(draw, "STEP ONE · THE MOUNTAIN", (105, 104), font(INTER, 28, "Bold"))
    bottom = paste_capture(image, "trail-facts.png")

    y = draw_wrapped(draw, "We assess the trail itself", (105, bottom + 58), font(BRICOLAGE, 70, "SemiBold"), 850, 74)
    y += 26
    y = draw_wrapped(
        draw,
        "Distance, ascent, terrain, exposure and recorded hazards establish the route's physical demands.",
        (105, y),
        font(INTER, 38, "Regular"),
        850,
        50,
    )
    y += 32
    draw_wrapped(
        draw,
        "Shade, water, heat risk and dog-access rules add what matters to a dog.",
        (105, y),
        font(BRICOLAGE, 48, "SemiBold"),
        850,
        55,
    )
    return image


def card_three(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 3)
    draw_spaced(draw, "TWO SCORES ON EVERY TRAIL", (105, 104), font(INTER, 28, "Bold"))
    bottom = paste_capture(image, "two-scores.png")

    y = draw_wrapped(draw, "One level for the mountain", (105, bottom + 58), font(BRICOLAGE, 68, "SemiBold"), 850, 72)
    y += 24
    y = draw_wrapped(
        draw,
        "Every trail is Easy, Moderate or Demanding. The ground alone sets that level, and it stays the same for every dog.",
        (105, y),
        font(INTER, 37, "Regular"),
        850,
        49,
    )
    y += 30
    draw.text((105, y), "The personalised match comes next.", font=font(BRICOLAGE, 47, "SemiBold"), fill=CREAM)
    return image


def card_four(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 4)
    draw_spaced(draw, "STEP TWO · THE MATCH", (105, 104), font(INTER, 28, "Bold"))
    bottom = paste_capture(image, "dog-limits.png")

    y = draw_wrapped(draw, "Then we ask who is walking", (105, bottom + 58), font(BRICOLAGE, 67, "SemiBold"), 850, 71)
    y += 25
    y = draw_wrapped(
        draw,
        "We compare the route with a dog's fitness, age, health and build.",
        (105, y),
        font(INTER, 39, "Regular"),
        850,
        51,
    )
    y += 30
    draw_wrapped(
        draw,
        "ORMA shows what each demand takes off the score, and the cautions behind it.",
        (105, y),
        font(BRICOLAGE, 47, "SemiBold"),
        850,
        54,
    )
    return image


def card_five(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 5)
    draw_spaced(draw, "STEP THREE · OUR CONFIDENCE", (105, 104), font(INTER, 27, "Bold"), spacing=5)
    bottom = paste_capture(image, "held-at-80.png")

    y = draw_wrapped(
        draw,
        "A score is only as good as its evidence",
        (105, bottom + 58),
        font(BRICOLAGE, 66, "SemiBold"),
        850,
        70,
    )
    y += 25
    y = draw_wrapped(
        draw,
        "Until we have checked the path, drops, ground and dog rules, a match is held at 80%, no matter how perfect it looks.",
        (105, y),
        font(INTER, 38, "Regular"),
        850,
        50,
    )
    y += 32
    draw_wrapped(
        draw,
        "The missing points are our homework, not your dog's.",
        (105, y),
        font(BRICOLAGE, 48, "SemiBold"),
        850,
        55,
    )
    return image


def card_six(background: Image.Image) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_number(draw, 6)
    draw_spaced(draw, "WHAT WE KNOW, WE LABEL", (105, 104), font(INTER, 28, "Bold"))
    bottom = draw_labels_panel(image)

    y = draw_wrapped(
        draw,
        "Verified trails are checked against recorded sources, such as a tourist board, a park or a waymarked route. Imported routes stay clearly labelled until we have checked them.",
        (105, bottom + 58),
        font(INTER, 37, "Regular"),
        850,
        49,
    )
    y += 44
    y = draw_wrapped(
        draw,
        "The score surfaces risks early. The decision is always yours.",
        (105, y),
        font(BRICOLAGE, 56, "SemiBold"),
        850,
        62,
    )
    cta = "Read the methodology at app-orma.com  →"
    cta_font = font(INTER, 28, "Bold")
    width = draw.textbbox((0, 0), cta, font=cta_font)[2]
    draw.text((975 - width, min(y + 50, 1225)), cta, font=cta_font, fill=SAGE)
    return image


def build_preview(paths: list[Path]) -> None:
    thumb_size = (324, 405)
    gap = 18
    margin = 24
    preview = Image.new(
        "RGB",
        (margin * 2 + thumb_size[0] * 3 + gap * 2, margin * 2 + thumb_size[1] * 2 + gap),
        "#F3F1EC",
    )
    for index, path in enumerate(paths):
        card = Image.open(path).convert("RGB")
        card.thumbnail(thumb_size, Image.Resampling.LANCZOS)
        x = margin + (index % 3) * (thumb_size[0] + gap)
        y = margin + (index // 3) * (thumb_size[1] + gap)
        preview.paste(card, (x, y))
    preview.save(OUTPUT / "orma-assessment-sequence.png", quality=95)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    background = Image.open(BACKGROUND).convert("RGB")
    builders = [
        lambda: card_one(background),
        lambda: card_two(background),
        lambda: card_three(background),
        lambda: card_four(background),
        lambda: card_five(background),
        lambda: card_six(background),
    ]
    paths: list[Path] = []
    for number, builder in enumerate(builders, start=1):
        output_path = OUTPUT / f"orma-assessment-{number:02d}.png"
        builder().save(output_path, quality=95)
        paths.append(output_path)
    build_preview(paths)


if __name__ == "__main__":
    main()
