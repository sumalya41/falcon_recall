#!/usr/bin/env python3
"""Runs the Python code of every formula in src/use.js and compares it with the saved output. Needs numpy."""
import json, subprocess, sys
from pathlib import Path

text = (Path(__file__).resolve().parent / "src" / "use.js").read_text()
start = text.index("const USE=") + len("const USE=")
cards = json.JSONDecoder().raw_decode(text[start:].lstrip())[0]
bad = 0
for card, (example, code, output) in cards.items():
    run = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True, timeout=120)
    if run.returncode or run.stdout.rstrip() != output:
        bad += 1
        print(card, "differs:", run.stdout.rstrip() or run.stderr[-300:])
print(f"{len(cards)} snippets run, {bad} problems")
sys.exit(bool(bad))
