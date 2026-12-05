"""Build 5 Open Graph images (1200x630 JPG) for RSINC site pages.

Composition typographique simple, palette issue de la charte.
Chaque image vise < 100 KB (quality 85, progressive).
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

PUBLIC_OG = Path(__file__).resolve().parent.parent / "public" / "og"
PUBLIC_OG.mkdir(parents=True, exist_ok=True)
PUBLIC_LOGOS = Path(__file__).resolve().parent.parent / "public" / "logos"
PUBLIC_TEAM = Path(__file__).resolve().parent.parent / "public" / "team"

# Charte
PRIMARY = (30, 143, 42)        # #1E8F2A
PRIMARY_RGB = "#1E8F2A"
SECONDARY = (79, 70, 229)      # indigo
SLATE_DARK = (2, 6, 23)        # #020617
WHITE = (255, 255, 255)
MUTED = (203, 213, 225)        # slate-300

W, H = 1200, 630

# Polices Windows dispo, fallback DejaVu
FONT_CANDIDATES_BOLD = [
    "/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf",
    r"C:\Windows\Fonts\Montserrat-Bold.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
]
FONT_CANDIDATES_REG = [
    "/usr/share/fonts/truetype/msttcorefonts/Arial.ttf",
    r"C:\Windows\Fonts\Montserrat-Regular.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\segoeui.ttf",
]


def get_font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    candidates = FONT_CANDIDATES_BOLD if bold else FONT_CANDIDATES_REG
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def make_gradient(width: int, height: int, top: tuple, bottom: tuple) -> Image.Image:
    base = Image.new("RGB", (width, height), top)
    top_r, top_g, top_b = top
    bot_r, bot_g, bot_b = bottom
    draw = ImageDraw.Draw(base)
    for y in range(height):
        t = y / max(1, height - 1)
        r = int(top_r + (bot_r - top_r) * t)
        g = int(top_g + (bot_g - top_g) * t)
        b = int(top_b + (bot_b - top_b) * t)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    return base


def draw_logo_mark(draw: ImageDraw.ImageDraw, x: int, y: int, size: int) -> None:
    """Carré vert + R blanc stylise (mark de substitution)."""
    draw.rounded_rectangle(
        [x, y, x + size, y + size], radius=int(size * 0.18), fill=WHITE
    )
    draw.rounded_rectangle(
        [x + 8, y + 8, x + size - 8, y + size - 8],
        radius=int(size * 0.14),
        fill=PRIMARY,
    )
    font = get_font(int(size * 0.55), bold=True)
    draw.text(
        (x + size // 2, y + size // 2),
        "R",
        font=font,
        fill=WHITE,
        anchor="mm",
    )


def save(img: Image.Image, name: str) -> tuple[str, int]:
    out = PUBLIC_OG / name
    img.save(out, "JPEG", quality=85, optimize=True, progressive=True)
    return str(out), out.stat().st_size


def build_home() -> tuple[str, int]:
    img = make_gradient(W, H, PRIMARY, (16, 96, 28))
    draw = ImageDraw.Draw(img)
    title_font = get_font(170, bold=True)
    sub_font = get_font(40, bold=False)
    tag_font = get_font(28, bold=True)
    # Logo mark
    draw_logo_mark(draw, 70, 70, 130)
    draw.text((230, 130), "RSINC", font=title_font, fill=WHITE)
    # Tagline
    draw.text(
        (80, 250),
        "Sites, applications, Mobile Money.",
        font=sub_font,
        fill=WHITE,
    )
    draw.text(
        (80, 300),
        "Depuis Abidjan, pour la Cote d'Ivoire.",
        font=sub_font,
        fill=WHITE,
    )
    # Footer
    draw.rectangle([0, H - 6, W, H], fill=WHITE)
    draw.text(
        (80, H - 60),
        "RSINCDIGITAL.ONLINE",
        font=tag_font,
        fill=WHITE,
    )
    draw.text(
        (W - 80, H - 60),
        "Agence digitale premium",
        font=tag_font,
        fill=WHITE,
        anchor="rm",
    )
    return save(img, "home.jpg")


def build_about() -> tuple[str, int]:
    img = Image.new("RGB", (W, H), SLATE_DARK)
    draw = ImageDraw.Draw(img)
    title_font = get_font(150, bold=True)
    sub_font = get_font(36, bold=False)
    tag_font = get_font(26, bold=True)
    # Title
    draw.text((80, 110), "A propos", font=title_font, fill=WHITE)
    # Accent bar
    draw.rectangle([80, 280, 220, 290], fill=PRIMARY)
    # Subtitle
    draw.text(
        (80, 320),
        "Rehoboth Sther Inc.",
        font=sub_font,
        fill=WHITE,
    )
    draw.text(
        (80, 370),
        "N'douba Assemien Martial, fondateur.",
        font=sub_font,
        fill=MUTED,
    )
    draw.text(
        (80, 420),
        "Solo, base a Abidjan. Code, design, livraison.",
        font=sub_font,
        fill=MUTED,
    )
    # CEO medallion
    ceo_src = PUBLIC_TEAM / "ceo.jpg"
    if ceo_src.exists():
        ceo = Image.open(ceo_src).convert("RGB")
        ceo.thumbnail((360, 360), Image.LANCZOS)
        # Circular mask
        mask = Image.new("L", ceo.size, 0)
        ImageDraw.Draw(mask).ellipse([0, 0, ceo.size[0], ceo.size[1]], fill=255)
        cx, cy = W - 80 - ceo.size[0] // 2, H // 2
        img.paste(ceo, (cx - ceo.size[0] // 2, cy - ceo.size[1] // 2), mask)
        # Ring
        ring_draw = ImageDraw.Draw(img)
        ring_w = max(ceo.size)
        ring_draw.ellipse(
            [
                cx - ring_w // 2 - 8,
                cy - ring_w // 2 - 8,
                cx + ring_w // 2 + 8,
                cy + ring_w // 2 + 8,
            ],
            outline=PRIMARY,
            width=8,
        )
    # Footer
    draw.rectangle([0, H - 6, W, H], fill=PRIMARY)
    draw.text((80, H - 55), "RSINC", font=tag_font, fill=WHITE)
    draw.text(
        (W - 80, H - 55),
        "Notre histoire",
        font=tag_font,
        fill=WHITE,
        anchor="rm",
    )
    return save(img, "about.jpg")


def build_services() -> tuple[str, int]:
    img = make_gradient(W, H, PRIMARY, SECONDARY)
    draw = ImageDraw.Draw(img)
    title_font = get_font(140, bold=True)
    sub_font = get_font(38, bold=False)
    item_font = get_font(32, bold=True)
    draw.text((80, 100), "Nos services", font=title_font, fill=WHITE)
    draw.rectangle([80, 260, 240, 270], fill=WHITE)
    items = [
        "- Sites web performants",
        "- Applications mobiles (Flutter)",
        "- Integration Mobile Money",
        "- Automatisations & bots",
    ]
    y = 320
    for it in items:
        draw.text((80, y), it, font=item_font, fill=WHITE)
        y += 60
    draw.text(
        (80, H - 80),
        "RSINCDIGITAL.ONLINE",
        font=get_font(26, bold=True),
        fill=WHITE,
    )
    return save(img, "services.jpg")


def build_portfolio() -> tuple[str, int]:
    img = Image.new("RGB", (W, H), SLATE_DARK)
    draw = ImageDraw.Draw(img)
    title_font = get_font(140, bold=True)
    sub_font = get_font(36, bold=False)
    tag_font = get_font(26, bold=True)
    draw.text((80, 100), "Realisations", font=title_font, fill=WHITE)
    draw.rectangle([80, 260, 220, 270], fill=PRIMARY)
    draw.text(
        (80, 310),
        "Projets internes, open source,",
        font=sub_font,
        fill=WHITE,
    )
    draw.text(
        (80, 360),
        "et un projet en production.",
        font=sub_font,
        fill=MUTED,
    )
    # Decorative project cards
    cards = [
        ("RSINC+", PRIMARY),
        ("Grahik", SECONDARY),
        ("VibeShop", (220, 38, 38)),
        ("PostFlow", (234, 179, 8)),
    ]
    cx0, cy0 = 80, 440
    cw, ch, gap = 240, 110, 20
    for i, (label, color) in enumerate(cards):
        x = cx0 + i * (cw + gap)
        draw.rounded_rectangle(
            [x, cy0, x + cw, cy0 + ch], radius=14, fill=(15, 23, 42)
        )
        draw.rounded_rectangle(
            [x, cy0, x + 10, cy0 + ch], radius=4, fill=color
        )
        draw.text(
            (x + 30, cy0 + ch // 2),
            label,
            font=get_font(30, bold=True),
            fill=WHITE,
            anchor="lm",
        )
    return save(img, "portfolio.jpg")


def build_contact() -> tuple[str, int]:
    img = Image.new("RGB", (W, H), PRIMARY)
    draw = ImageDraw.Draw(img)
    title_font = get_font(160, bold=True)
    sub_font = get_font(38, bold=False)
    tag_font = get_font(28, bold=True)
    draw.text((80, 100), "Contact", font=title_font, fill=WHITE)
    draw.rectangle([80, 280, 220, 290], fill=WHITE)
    draw.text(
        (80, 330),
        "Devis gratuit. Réponse sous 24 h.",
        font=sub_font,
        fill=WHITE,
    )
    draw.text(
        (80, 395),
        "E-mail : contact@rsincdigital.online",
        font=sub_font,
        fill=WHITE,
    )
    # Bottom CTA bar
    draw.rectangle([0, H - 90, W, H], fill=(16, 96, 28))
    draw.text(
        (80, H - 50),
        "Discutons de votre projet",
        font=tag_font,
        fill=WHITE,
    )
    draw.text(
        (W - 80, H - 50),
        "ABIDJAN  /  CÔTE D'IVOIRE",
        font=tag_font,
        fill=WHITE,
        anchor="rm",
    )
    return save(img, "contact.jpg")


def main() -> None:
    builders = [
        ("home", build_home),
        ("about", build_about),
        ("services", build_services),
        ("portfolio", build_portfolio),
        ("contact", build_contact),
    ]
    print("Building OG images...")
    for label, fn in builders:
        path, size = fn()
        print(f"  {label:10s} -> {path}  ({size / 1024:.1f} KB)")
    print("Done.")


if __name__ == "__main__":
    main()
