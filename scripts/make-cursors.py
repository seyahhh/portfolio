"""Generates the pixel cursors in public/cursors/ from character grids.
Run: python3 scripts/make-cursors.py   (only needed if you edit the grids)"""
import os
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "cursors")
COLORS = {"X": "#09070d", "W": "#c9b8ff", "V": "#8b5cf6", "H": "#ffffff", "P": "#f2a7c3"}

ARROW = [
    "X...............",
    "XX..............",
    "XHX.............",
    "XWWX............",
    "XWWWX...........",
    "XWWWWX..........",
    "XWWWWWX.........",
    "XWWWWWWX........",
    "XWWWWWWWX.......",
    "XWWWWWXXXX......",
    "XWWXWWX.........",
    "XWX.XWWX........",
    "XX..XWWX........",
    "X....XWWX.......",
    ".....XWWX.......",
    "......XX........",
]

PAW = [
    "................",
    ".....XX..XX.....",
    "....XPPXXPPX....",
    ".XX.XPPXXPPX.XX.",
    "XPPX.XX..XX.XPPX",
    "XPPX........XPPX",
    ".XX...XXXX...XX.",
    ".....XWWWWX.....",
    "....XWHWWWWX....",
    "...XWHWWWWWWX...",
    "...XWWWWWWWWX...",
    "...XWWWWWWWWX...",
    "....XWWXXWWX....",
    ".....XX..XX.....",
    "................",
    "................",
]

def svg(grid):
    rects = []
    for y, row in enumerate(grid):
        for x, c in enumerate(row):
            if c in COLORS:
                rects.append(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{COLORS[c]}"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" '
            'shape-rendering="crispEdges">' + "".join(rects) + "</svg>")

for name, grid in [("arrow", ARROW), ("paw", PAW)]:
    assert all(len(r) == 16 for r in grid), name
    open(os.path.join(OUT, f"{name}.svg"), "w").write(svg(grid))
print("cursors written")
