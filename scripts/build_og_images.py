"""Build 5 Open Graph images (1200x630 JPG) for RSINC site pages.

Une seule mise en page, partagee par les cinq images : fond vert plat,
texte blanc, filet blanc, bandeau bas vert fonce. Seule la page d'accueil
porte le logo. Chaque image vise < 100 KB (quality 85, progressive).
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_OG = ROOT / "public" / "og"
PUBLIC_OG.mkdir(parents=True, exist_ok=True)
PUBLIC_LOGOS = ROOT / "public" / "logos"

# Charte
PRIMARY = (30, 143, 42)        # #1E8F2A
BAND = (16, 96, 28)            # #10601C
WHITE = (255, 255, 255)

W, H = 1200, 630
MARGIN = 80
RIGHT_LIMIT = W - MARGIN       # le texte ne depasse jamais x=1120
BAND_TOP = H - 90
BAND_RIGHT = "ABIDJAN  /  CÔTE D'IVOIRE"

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


def save(img: Image.Image, name: str) -> tuple[str, int]:
    out = PUBLIC_OG / name
    img.save(out, "JPEG", quality=85, optimize=True, progressive=True)
    return str(out), out.stat().st_size


def paste_logo(img: Image.Image, x: int, y: int, size: int) -> None:
    """Logo reel, carre a coins arrondis."""
    logo = Image.open(PUBLIC_LOGOS / "rsinc-light.jpg").convert("RGB")
    logo = logo.resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, size - 1, size - 1], radius=size // 5, fill=255
    )
    img.paste(logo, (x, y), mask)


def render(
    name: str,
    title_lines: list[str],
    subtitle_lines: list[str],
    band_left: str,
    *,
    logo: bool = False,
    title_y: int | None = None,
    rule_y: int | None = None,
    sub_y: int | None = None,
    sub_step: int = 65,
) -> tuple[str, int]:
    """Compose une image de partage.

    Titre : 1 ligne a 160 px, ou 2 lignes a 120 px (interligne 130).
    """
    two = len(title_lines) > 1
    size, step = (120, 130) if two else (160, 0)
    if title_y is None:
        title_y = 70 if two else 100
    if rule_y is None:
        rule_y = 345 if two else 280
    if sub_y is None:
        sub_y = 385 if two else 330

    img = Image.new("RGB", (W, H), PRIMARY)
    draw = ImageDraw.Draw(img)
    title_font = get_font(size, bold=True)
    sub_font = get_font(38, bold=False)
    tag_font = get_font(28, bold=True)

    if logo:
        paste_logo(img, MARGIN, 60, 96)

    for i, line in enumerate(title_lines):
        draw.text((MARGIN, title_y + i * step), line, font=title_font, fill=WHITE)
        assert MARGIN + draw.textlength(line, font=title_font) <= RIGHT_LIMIT, line

    draw.rectangle([MARGIN, rule_y, MARGIN + 140, rule_y + 10], fill=WHITE)

    for i, line in enumerate(subtitle_lines):
        draw.text((MARGIN, sub_y + i * sub_step), line, font=sub_font, fill=WHITE)
        assert MARGIN + draw.textlength(line, font=sub_font) <= RIGHT_LIMIT, line

    # Bandeau bas : phrase a gauche, lieu a droite, sans collision
    draw.rectangle([0, BAND_TOP, W, H], fill=BAND)
    draw.text((MARGIN, H - 50), band_left, font=tag_font, fill=WHITE)
    draw.text(
        (RIGHT_LIMIT, H - 50), BAND_RIGHT, font=tag_font, fill=WHITE, anchor="rm"
    )
    left_end = MARGIN + draw.textlength(band_left, font=tag_font)
    right_start = RIGHT_LIMIT - draw.textlength(BAND_RIGHT, font=tag_font)
    assert left_end + 40 <= right_start, band_left
    return save(img, name)


def build_home() -> tuple[str, int]:
    return render(
        "home.jpg",
        ["RSINC", "Digital"],
        ["Pour les commerçants et PME de Côte d'Ivoire."],
        "Application · site · paiement",
        logo=True,
        title_y=160,
        rule_y=435,
        sub_y=475,
    )


def build_about() -> tuple[str, int]:
    return render(
        "about.jpg",
        ["J'ai construit", "RSINC+."],
        ["Je l'exploite chaque jour. Fondateur, à Abidjan."],
        "À propos de RSINC Digital",
    )


def build_services() -> tuple[str, int]:
    return render(
        "services.jpg",
        ["Ce que j'ai", "déjà construit"],
        ["Et ce que je peux faire pour vous."],
        "Construire, encaisser, faire tourner",
    )


def build_portfolio() -> tuple[str, int]:
    return render(
        "portfolio.jpg",
        ["Réalisations"],
        ["Une application en service, des outils en ligne."],
        "RSINC+ et quatre autres projets",
    )


def build_contact() -> tuple[str, int]:
    return render(
        "contact.jpg",
        ["Contact"],
        ["Devis gratuit. Réponse sous 24 h.", "E-mail : contact@rsincdigital.online"],
        "Discutons de votre projet",
    )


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
