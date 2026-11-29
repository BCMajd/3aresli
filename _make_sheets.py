# -*- coding: utf-8 -*-
"""Télécharge les vignettes candidates et fabrique des planches-contacts."""
from pathlib import Path
import io, json, urllib.request
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("_photo_candidates")
UA = {"User-Agent": "3aresli-demo/1.0 (educational wedding site)"}
COLS, CELL_W, CELL_H = 4, 380, 300
THUMB = (360, 230)


def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def font(size):
    for name in ("arial.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            continue
    return ImageFont.load_default()


def main():
    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    small = font(13)
    for slug, items in manifest.items():
        thumbs = []
        for index, item in enumerate(items):
            cache = ROOT / "thumbs" / f"{slug}-{index}.jpg"
            cache.parent.mkdir(parents=True, exist_ok=True)
            if not cache.exists():
                try:
                    cache.write_bytes(fetch(item["thumb"]))
                except Exception as exc:
                    print("ERR download", slug, index, exc)
                    continue
            try:
                image = Image.open(cache).convert("RGB")
            except Exception:
                continue
            image.thumbnail(THUMB)
            thumbs.append((index, image, item["title"]))
        if not thumbs:
            continue
        rows = (len(thumbs) + COLS - 1) // COLS
        sheet = Image.new("RGB", (COLS * CELL_W, rows * CELL_H), "#ffffff")
        draw = ImageDraw.Draw(sheet)
        for slot, (index, image, title) in enumerate(thumbs):
            x = (slot % COLS) * CELL_W
            y = (slot // COLS) * CELL_H
            sheet.paste(image, (x + (CELL_W - image.width) // 2, y + 8))
            label = f"{index}. " + title[:46]
            draw.text((x + 8, y + THUMB[1] + 16), label, fill="#222222", font=small)
        out = ROOT / f"sheet-{slug}.jpg"
        sheet.save(out, quality=82)
        print(out, len(thumbs))


if __name__ == "__main__":
    main()
