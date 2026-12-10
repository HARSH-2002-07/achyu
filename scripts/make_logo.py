"""Turn the white-background JPEG logo into transparent PNG brand assets.

Usage (from the repo root):  python scripts/make_logo.py assets/brand/achyu-logo-original.jpeg .
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

src, root = Path(sys.argv[1]), Path(sys.argv[2])
brand = root / "public" / "brand"
brand.mkdir(parents=True, exist_ok=True)
app = root / "src" / "app"

rgb = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)

# Alpha from distance to white: near-white JPEG noise -> 0, anything clearly inked -> 1.
NOISE = 10.0
dist = 255.0 - rgb.min(axis=2)
alpha = np.clip((dist - NOISE) / 70.0, 0.0, 1.0)

# Un-blend the white so anti-aliased edges keep their true colour.
a = np.maximum(alpha, 1e-3)[..., None]
col = np.clip((rgb - 255.0 * (1.0 - a)) / a, 0, 255)


def save(colour, al, path, pad=12):
    out = np.dstack([colour, al * 255.0]).astype(np.uint8)
    im = Image.fromarray(out, "RGBA")
    bbox = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    im = im.crop((max(bbox[0] - pad, 0), max(bbox[1] - pad, 0), bbox[2] + pad, bbox[3] + pad))
    im.save(path, optimize=True)
    return im


# 1. Full lockup, original colours (for light backgrounds)
full = save(col, alpha, brand / "logo-full.png")

# 2. Light version: neutral dark pixels (the black text) -> warm paper white
mx, mn = col.max(axis=2), col.min(axis=2)
neutral_dark = ((mx - mn) < 45) & (mx < 140)
light = col.copy()
light[neutral_dark] = [250, 247, 242]
save(light, alpha, brand / "logo-full-light.png")

# 3. The gold "A" mark only (top part of the artwork)
h = rgb.shape[0]
mark_alpha = alpha.copy()
mark_alpha[int(h * 0.50):, :] = 0  # drop everything from the "ACHYU" word down
mark = save(col, mark_alpha, brand / "logo-mark.png", pad=6)

# 3b. Wordmark only ("ACHYU / EVENT COMPANY / ACHYU GROUP"), dark and light text
word_alpha = alpha.copy()
word_alpha[: int(h * 0.50), :] = 0  # drop the "A" mark above the word
save(col, word_alpha, brand / "wordmark.png", pad=4)
save(light, word_alpha, brand / "wordmark-light.png", pad=4)

# 4. Favicon (transparent square) and Apple touch icon (solid paper background)
def square(im, size, bg=None, scale=0.86):
    canvas = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
    m = im.copy()
    m.thumbnail((int(size * scale), int(size * scale)), Image.LANCZOS)
    canvas.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return canvas

square(mark, 512).save(app / "icon.png", optimize=True)
square(mark, 180, bg=(250, 247, 242, 255), scale=0.78).convert("RGB").save(app / "apple-icon.png", optimize=True)

# 5. Social share image 1200x630: full logo on warm paper
og = Image.new("RGBA", (1200, 630), (250, 247, 242, 255))
f = full.copy()
f.thumbnail((900, 500), Image.LANCZOS)
og.alpha_composite(f, ((1200 - f.width) // 2, (630 - f.height) // 2))
og.convert("RGB").save(app / "opengraph-image.png", optimize=True)

for p in sorted(list(brand.glob("*.png")) + [app / "icon.png", app / "apple-icon.png", app / "opengraph-image.png"]):
    with Image.open(p) as im:
        print(p.relative_to(root), im.size, f"{p.stat().st_size // 1024} KB")
