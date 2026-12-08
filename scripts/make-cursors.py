"""Generates the cat-paw cursors in public/cursors/.

Run:  python scripts/make-cursors.py   (only needed if you change the colors below)

Three versions of the same paw, so the hotspot never moves:
  paw.svg        default            black paw, white outline, pink beans
  paw-hover.svg  links and buttons  black paw, white outline, violet beans
  paw-press.svg  while clicking     inverted: white paw, black outline, black beans

The click point (hotspot) is the tip of the second toe: (13, 3).
Keep it in sync with the cursor rules in src/app/globals.css.
"""
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "cursors")

INK = "#0b0910"
WHITE = "#ffffff"
PINK = "#f2a7c3"
VIOLET = "#a77bff"

# Paw print in a 32 x 32 box: four toes and a main pad.
TOES = [(7.4, 12.6), (12.9, 7.2), (19.6, 7.2), (25.0, 12.6)]
TOE_R = 3.9
PAD = (16.2, 22.0, 8.6, 7.4)  # cx, cy, rx, ry


def paw(fill: str, outline: str, bean: str) -> str:
    def shapes(attrs: str) -> str:
        toes = "".join(f'<circle cx="{x}" cy="{y}" r="{TOE_R}" {attrs}/>' for x, y in TOES)
        cx, cy, rx, ry = PAD
        return toes + f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" {attrs}/>'

    beans = "".join(f'<circle cx="{x}" cy="{y + 0.4}" r="1.7" fill="{bean}"/>' for x, y in TOES)
    cx, cy, _, _ = PAD
    beans += f'<ellipse cx="{cx}" cy="{cy + 1}" rx="4.4" ry="3.4" fill="{bean}"/>'

    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">'
        # outline layer first, fill layer on top, so each piece gets a clean border
        + shapes(f'fill="{outline}" stroke="{outline}" stroke-width="3.4"')
        + shapes(f'fill="{fill}"')
        + beans
        + "</svg>"
    )


VERSIONS = {
    "paw.svg": paw(INK, WHITE, PINK),
    "paw-hover.svg": paw(INK, WHITE, VIOLET),
    "paw-press.svg": paw(WHITE, INK, INK),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, svg in VERSIONS.items():
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(svg)
    print("cursors written:", ", ".join(VERSIONS))
