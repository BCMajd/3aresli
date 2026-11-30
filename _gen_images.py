# -*- coding: utf-8 -*-
"""Generate distinct provider covers and optimise oversized photos."""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter
import io, sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
ROOT = Path(".")
IMG = ROOT / "images"
OUT = IMG / "providers"
OUT.mkdir(exist_ok=True)

CATEGORIES = [
    "salles-de-mariage", "traiteurs", "musique-dj", "photographes",
    "decoration", "maquillage-beaute", "videastes", "voitures-de-mariage",
    "patisseries-gateaux", "robes-de-mariee", "coiffeurs", "autres-services",
]


def save_under(path, image, max_bytes=99_000, start_quality=82):
    quality = start_quality
    while True:
        image.save(path, "JPEG", quality=quality, optimize=True, progressive=True)
        if path.stat().st_size <= max_bytes or quality <= 58:
            return path.stat().st_size
        quality -= 4


def zoom_crop(image, zoom, cx, cy):
    width, height = image.size
    new_w, new_h = int(width / zoom), int(height / zoom)
    left = int((width - new_w) * cx)
    top = int((height - new_h) * cy)
    return image.crop((left, top, left + new_w, top + new_h)).resize(
        (800, 600), Image.LANCZOS
    )


def grade(image, saturation, contrast, brightness):
    image = ImageEnhance.Color(image).enhance(saturation)
    image = ImageEnhance.Contrast(image).enhance(contrast)
    image = ImageEnhance.Brightness(image).enhance(brightness)
    return image


VARIANTS = [
    (1.00, 0.50, 0.50, 1.08, 1.03, 1.02),
    (1.18, 0.35, 0.50, 1.00, 1.05, 1.05),
    (1.36, 0.65, 0.55, 0.90, 1.07, 0.96),
]

for slug in CATEGORIES:
    source = Image.open(IMG / ("cat-" + slug + ".jpg")).convert("RGB")
    for index, (zoom, cx, cy, sat, con, bri) in enumerate(VARIANTS, start=1):
        image = zoom_crop(source, zoom, cx, cy)
        image = grade(image, sat, con, bri)
        target = OUT / (slug + "-" + str(index) + ".jpg")
        size = save_under(target, image, start_quality=80)
        print(f"{target}  {size // 1024} KB")

# Full-bleed hero background from the reception room photo.
hero_source = Image.open(IMG / "gallery-reception-lights.jpg").convert("RGB")
width, height = hero_source.size
crop_height = int(width * 10 / 16)
top = max(0, (height - crop_height) // 2)
hero = hero_source.crop((0, top, width, top + crop_height)).resize(
    (1600, 1000), Image.LANCZOS
)
hero = hero.filter(ImageFilter.UnsharpMask(radius=1.4, percent=70, threshold=3))
hero = grade(hero, 1.02, 1.04, 0.98)
hero_path = IMG / "hero-background.jpg"
print("hero", hero_path, save_under(hero_path, hero, start_quality=76) // 1024, "KB")

# Recompress the three photos flagged by the audit.
for name, max_bytes in [
    ("cat-photographes.jpg", 96_000),
    ("landing-destinations.jpg", 96_000),
    ("og-3aresli.jpg", 96_000),
]:
    path = IMG / name
    image = Image.open(path).convert("RGB")
    print(name, save_under(path, image, max_bytes=max_bytes, start_quality=80) // 1024, "KB")
