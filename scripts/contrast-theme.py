#!/usr/bin/env python3
"""Kontras WCAG untuk pasangan warna tema portofolio (oklch -> sRGB -> rasio).
Format input: 'oklch(0.62 0.02 170)' atau '#rrggbb', opsi alpha 'a=0.6'."""
import sys, re, math

def oklch_to_srgb(l, c, h_deg):
    h = math.radians(h_deg)
    a = c * math.cos(h); b = c * math.sin(h)
    l_ = l + 0.3963377774 * a + 0.2158037573 * b
    m_ = l - 0.1055613458 * a - 0.0638541728 * b
    s_ = l - 0.0894841775 * a - 1.2914855480 * b
    l3, m3, s3 = l_**3, m_**3, s_**3
    r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
    g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
    bch = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3
    def gam(x):
        x = max(0.0, min(1.0, x))
        return x / 12.92 if x <= 0.0031308 else 1.055 * (x ** (1/2.4)) - 0.055
    return gam(r), gam(g), gam(bch)

def hex_to_rgb(hx):
    hx = hx.lstrip('#')
    return tuple(int(hx[i:i+2], 16) / 255 for i in (0, 2, 4))

def parse(color):
    m = re.match(r'oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)', color.strip())
    if m:
        return oklch_to_srgb(*[float(m.group(i)) for i in (1, 2, 3)]), 1.0
    a = 1.0
    ma = re.search(r'a=([\d.]+)', color)
    if ma: a = float(ma.group(1))
    hexpart = re.search(r'#[0-9a-fA-F]{6}', color)
    if not hexpart: raise ValueError(color)
    return hex_to_rgb(hexpart.group(0)), a

def composite(fg, alpha, bg):
    return tuple(f * alpha + b * (1 - alpha) for f, b in zip(fg, bg))

def luminance(rgb):
    def lin(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = [lin(c) for c in rgb]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(c1, c2):
    l1, l2 = sorted([luminance(c1), luminance(c2)], reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)

CASES = [
    # (deskripsi, fg, alpha_fg, bg)
    ("foreground pada background",        "oklch(0.93 0.005 170)",  1,   "oklch(0.155 0.014 170)"),
    ("muted-foreground pada background",  "oklch(0.62 0.02 170)",   1,   "oklch(0.155 0.014 170)"),
    ("muted-foreground pada card",        "oklch(0.62 0.02 170)",   1,   "oklch(0.195 0.016 170)"),
    ("muted/60 pada card (teks 0x01)",    "oklch(0.62 0.02 170)",   0.6, "oklch(0.195 0.016 170)"),
    ("muted/50 pada card (kontak)",       "oklch(0.62 0.02 170)",   0.5, "oklch(0.195 0.016 170)"),
    ("emerald-400 pada background",       "#34d399",                1,   "oklch(0.155 0.014 170)"),
    ("emerald-400 pada card",             "#34d399",                1,   "oklch(0.195 0.016 170)"),
    ("emerald-300 pada chip emerald/15",  "#6ee7b7",                1,   None),
    ("emerald-950 pada tombol emerald-500","#064e3b",               1,   "#10b981"),
    ("amber-300 pada chip amber/10",      "#fcd34d",                1,   None),
    ("muted-fg pada bg-card/30*bg",       "oklch(0.62 0.02 170)",   1,   None),
    ("foreground pada muted chip (secondary)", "oklch(0.93 0.005 170)", 1, "oklch(0.24 0.018 170)"),
    ("muted-fg pada chip secondary",      "oklch(0.62 0.02 170)",   1,   "oklch(0.24 0.018 170)"),
]

CHIP_EMERALD = composite(parse("#10b981")[0], 0.15, parse("oklch(0.195 0.016 170)")[0])  # emerald/15 di atas card
CHIP_AMBER   = composite(parse("#f59e0b")[0], 0.10, parse("oklch(0.195 0.016 170)")[0])
CARD30       = composite(parse("oklch(0.195 0.016 170)")[0], 0.30, parse("oklch(0.155 0.014 170)")[0])
for desc, fg, a, bg in CASES:
    fgc, _ = parse(fg)
    fa = a
    if bg is None:
        bgc = {"chip emerald/15": CHIP_EMERALD, "chip amber/10": CHIP_AMBER, "bg-card/30*bg": CARD30}[
            next(k for k in ("chip emerald/15", "chip amber/10", "bg-card/30*bg") if k in desc)]
    else:
        bgc, _ = parse(bg)
    fgc = composite(fgc, fa, bgc)
    r = ratio(fgc, bgc)
    print(f"{desc:42s} {r:6.2f}:1  normal {'PASS' if r >= 4.5 else 'FAIL'}  large {'PASS' if r >= 3.0 else 'FAIL'}")
