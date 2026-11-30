# -*- coding: utf-8 -*-
from pathlib import Path
import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

files = [
    "autres-services.html", "coiffeurs.html", "destinations-mariage.html",
    "devenir-prestataire.html", "organiser-mariage.html", "photographes.html",
    "traiteurs.html", "videastes.html", "voitures-mariage.html",
    "categories.html", "index.html", "inscription.html",
]
for name in files:
    print("###", name)
    for line in Path(name).read_text(encoding="utf-8").splitlines()[:14]:
        if "<title>" in line or 'name="description"' in line:
            print(line)
