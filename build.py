#!/usr/bin/env python3
"""Builds the one-file GitHub version: docs/index.html. Needs Python 3 only.

Run from anywhere:  python3 build.py
"""
import base64, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, KATEX = ROOT / "src", ROOT / "vendor" / "katex"
CDN = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/"
SCRIPTS = ["cards.js", "gen.js", "fin.js", "sol.js", "code.js", "exam.js", "use.js", "explain.js", "run.js", "logic.js", "app.js"]  # order matters: app.js reads the cards


def b64(path):
    return base64.b64encode(path.read_bytes()).decode()


def swap(page, old, new):
    if page.count(old) != 1:
        raise SystemExit(f"Expected exactly one {old!r} in index.html, found {page.count(old)}")
    return page.replace(old, new)


def katex_css():
    css = (KATEX / "katex.min.css").read_text()
    # keep only the woff2 fonts, stored inside the page
    return re.sub(r"src:url\(fonts/([\w-]+)\.woff2\) format\(\"woff2\"\)[^}]*",
                  lambda m: f'src:url(data:font/woff2;base64,{b64(KATEX / "fonts" / (m[1] + ".woff2"))}) format("woff2")', css)


def script(text):
    if "</script" in text.lower():
        raise SystemExit("A script contains </script, which would end the tag early")
    return f"<script>\n{text.strip()}\n</script>"


page = (SRC / "index.html").read_text()
icon = "data:image/png;base64," + b64(SRC / "icon.png")
head = (f'<link rel="icon" href="{icon}"><link rel="apple-touch-icon" href="{icon}"><meta name="theme-color" content="#4a1238">'
        '<meta name="apple-mobile-web-app-title" content="Falcon recall">'
        '<meta name="description" content="Spaced repetition game for maths, Python, machine learning and quant finance practice.">')
page = swap(page, "<title>", head + "\n<title>")
page = swap(page, f'<link rel="stylesheet" href="{CDN}katex.min.css">',
            "<style>/* KaTeX 0.16.9, MIT License, Khan Academy and contributors */" + katex_css() + "</style>")
page = swap(page, f'<script src="{CDN}katex.min.js"></script>', script((KATEX / "katex.min.js").read_text()))
for name in SCRIPTS:
    page = swap(page, f'<script src="{name}"></script>', script((SRC / name).read_text()))

out = ROOT / "docs" / "index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(f"Wrote {out} ({out.stat().st_size / 1024:.0f} KB)")
