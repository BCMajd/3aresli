# -*- coding: utf-8 -*-
"""Collecte des candidats photo depuis Wikimedia Commons (sans clé API)."""
from pathlib import Path
import json, re, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "3aresli-demo/1.0 (educational wedding site; contact: none)"}

QUERIES = {
    "salles": ["wedding reception", "banquet hall wedding"],
    "traiteurs": ["wedding buffet", "catering food buffet"],
    "musique": ["wedding band", "dj console"],
    "photographes": ["wedding photographer", "photographer camera"],
    "decoration": ["wedding decoration", "wedding flowers arch"],
    "maquillage": ["bridal makeup", "makeup artist"],
    "videastes": ["video camera", "camcorder"],
    "voitures": ["wedding car", "vintage car wedding"],
    "patisseries": ["wedding cake", "cupcakes"],
    "robes": ["wedding dress", "bridal gown"],
    "coiffeurs": ["bride hairstyle", "hairdresser"],
    "autres": ["wedding invitation", "henna"],
}

ALLOWED = re.compile(r"^(cc0|public domain|pd|cc by( |-sa)? ?\d(\.\d)?|cc-by)", re.I)
BAD_TITLE = re.compile(r"(painting|museum|drawing|engraving|poster|logo|map|scan|manuscript|1[6-9]\d\d)", re.I)


def api(params, tries=5):
    params = dict(params)
    params.update({"action": "query", "format": "json", "formatversion": "2"})
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < tries - 1:
                wait = 8 + attempt * 6
                print("   429, attente", wait, "s")
                time.sleep(wait)
                continue
            raise
    return {}


def search(term, limit=20):
    data = api({
        "generator": "search",
        "gsrsearch": term + " filetype:bitmap",
        "gsrnamespace": "6",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "480",
    })
    pages = (data.get("query") or {}).get("pages") or []
    out = []
    for page in pages:
        info = (page.get("imageinfo") or [{}])[0]
        meta = info.get("extmetadata") or {}
        width, height = info.get("width") or 0, info.get("height") or 0
        if info.get("mime") != "image/jpeg":
            continue
        if width < 1200 or height < 800:
            continue
        ratio = width / height if height else 0
        if ratio < 1.25 or ratio > 1.95:
            continue
        title = re.sub(r"^File:", "", page.get("title", ""))
        if BAD_TITLE.search(title):
            continue
        license_name = re.sub(r"<[^>]+>", "", (meta.get("LicenseShortName") or {}).get("value", "")).strip()
        if not ALLOWED.match(license_name):
            continue
        out.append({
            "title": title,
            "width": width,
            "height": height,
            "thumb": info.get("thumburl"),
            "url": info.get("url"),
            "license": license_name,
            "artist": re.sub(r"<[^>]+>", "", (meta.get("Artist") or {}).get("value", "")).strip(),
            "page": info.get("descriptionurl"),
            "term": term,
        })
    return out


def main():
    root = Path("_photo_candidates")
    root.mkdir(exist_ok=True)
    manifest_path = root / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}
    seen_urls = {item["url"] for items in manifest.values() for item in items}

    for slug, terms in QUERIES.items():
        items = manifest.get(slug, [])
        if len(items) >= 10:
            print("skip", slug, len(items))
            continue
        for term in terms:
            if len(items) >= 14:
                break
            try:
                found = search(term)
                for item in found:
                    if item["url"] in seen_urls:
                        continue
                    seen_urls.add(item["url"])
                    items.append(item)
                print(slug, "+", term, len(found), "->", len(items))
            except Exception as exc:
                print("ERR", slug, term, exc)
            time.sleep(3.5)
        manifest[slug] = items
        print(slug, "total", len(items))

    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
