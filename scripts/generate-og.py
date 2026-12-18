#!/usr/bin/env python3
"""Render scripts/og-image.svg menjadi public/og-image.png (1200x630).
Dijalankan otomatis oleh GitHub Actions saat SVG berubah;
bisa juga dijalankan manual: python3 scripts/generate-og.py
"""
from pathlib import Path

import cairosvg

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "og-image.svg"
OUT = ROOT / "public" / "og-image.png"

cairosvg.svg2png(url=str(SRC), write_to=str(OUT), output_width=1200, output_height=630)
print(f"OG image generated: {OUT}")
