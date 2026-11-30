# -*- coding: utf-8 -*-
from pathlib import Path
import re, os

print("=== TITLES ===")
for f in sorted(Path('.').glob('*.html')):
    t = f.read_text(encoding='utf-8')
    m = re.search(r'<title>(.*?)</title>', t, re.S)
    title = re.sub(r'\s+', ' ', m.group(1)).strip() if m else ''
    flag = 'LONG' if len(title) > 60 else 'ok'
    print(f'{len(title):3} {flag:4} {f.name}: {title}')

print("\n=== META DESCRIPTIONS ===")
for f in sorted(Path('.').glob('*.html')):
    t = f.read_text(encoding='utf-8')
    m = re.search(r'<meta name="description" content="(.*?)"', t, re.S)
    desc = re.sub(r'\s+', ' ', m.group(1)).strip() if m else ''
    if not desc:
        print(f'--- MISSING {f.name}')
        continue
    flag = 'LONG' if len(desc) > 155 else 'ok'
    print(f'{len(desc):3} {flag:4} {f.name}: {desc[:90]}...')

print("\n=== IMAGES > 100KB ===")
for f in sorted(Path('images').glob('*')):
    if f.is_file() and f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp', '.svg'):
        size = f.stat().st_size
        if size > 100_000:
            print(f'{size//1024:5} KB  {f}')

print("\n=== IMAGES WITHOUT title= ===")
count = 0
for f in sorted(Path('.').glob('*.html')):
    t = f.read_text(encoding='utf-8')
    for m in re.finditer(r'<img\b[^>]*>', t):
        tag = m.group(0)
        if 'title=' not in tag:
            count += 1
            src = re.search(r'src="([^"]*)"', tag)
            print(f'{f.name}: {src.group(1) if src else "?"}')
print('total', count)

print("\n=== UPPERCASE / NON-ASCII LINKS ===")
for f in sorted(Path('.').glob('*.html')):
    t = f.read_text(encoding='utf-8')
    for m in re.finditer(r'(?:href|src)="([^"]+)"', t):
        url = m.group(1)
        if url.startswith(('http', 'mailto:', 'tel:', '#', 'data:')):
            continue
        if re.search(r'[A-Z]', url) or re.search(r'[^\x00-\x7F]', url):
            print(f'{f.name}: {url}')

print("\n=== NOINDEX ===")
for f in sorted(Path('.').glob('*.html')):
    t = f.read_text(encoding='utf-8')
    if 'noindex' in t:
        print(f.name)
