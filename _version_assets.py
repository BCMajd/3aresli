# -*- coding: utf-8 -*-
"""Add a build query to local CSS/JS references so browsers refresh after updates."""
from pathlib import Path
import io, re, sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
VERSION = "20261202"
ASSETS = [
    "style.css", "data.js", "store.js", "app.js", "site-content.js", "script.js",
    "admin.js", "supabase-client.js", "supabase-3aresli.js", "3aresli-config.js",
]
changed = 0
for path in sorted(Path(".").glob("*.html")):
    text = path.read_text(encoding="utf-8")
    original = text
    for asset in ASSETS:
        text = re.sub(
            rf'(?P<attr>src|href)="(?:\./)?{re.escape(asset)}(?:\?[^"]*)?"',
            lambda m: f'{m.group("attr")}="{asset}?v={VERSION}"',
            text,
        )
    if text != original:
        path.write_text(text, encoding="utf-8")
        changed += 1
        print("updated", path.name)
print("files changed:", changed)
