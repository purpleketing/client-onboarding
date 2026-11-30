"""
Slices design/icons/purple-icon-sheet.png (4 x 4 grid, made with Gemini) into
one transparent PNG per icon in public/icons/.

- The white background around each icon becomes transparent (flood fill from
  the edges of the cell), and the anti-aliased rim of the strokes is unmixed
  from white, so the icons sit cleanly on white, beige or lilac.
- The lilac fills inside the icons stay opaque.
- Every icon goes on the same square canvas, centred on its own artwork, so the
  relative sizes the designer drew are kept.

Run from the project root:  python -I design/icons/slice-icons.py
"""
import os

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHEET = os.path.join(ROOT, "design", "icons", "purple-icon-sheet.png")
OUT = os.path.join(ROOT, "public", "icons")

# Row by row, as the prompt asked for them.
NAMES = [
    "briefcase", "book", "calendar", "chat",
    "heart", "chart", "clock", "invoice",
    "repeat", "sun", "bell", "user",
    "shield", "check", "link", "gift",
]
GRID = 4
PAD = 14  # px of empty space around the largest icon

rgb = np.asarray(Image.open(SHEET).convert("RGB")).astype(np.float32)
cell = rgb.shape[0] // GRID

crops = []
for i, name in enumerate(NAMES):
    r, c = divmod(i, GRID)
    sub = rgb[r * cell:(r + 1) * cell, c * cell:(c + 1) * cell]

    near_white = sub.min(axis=2) >= 246
    labels, _ = ndimage.label(near_white)
    edge_ids = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    outside = np.isin(labels, edge_ids[edge_ids > 0])

    ink = ~outside
    ys, xs = np.nonzero(ink)
    box = (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1)
    crops.append((name, sub, outside, box))

side = max(max(b[1] - b[0], b[3] - b[2]) for _, _, _, b in crops) + 2 * PAD

os.makedirs(OUT, exist_ok=True)
for name, sub, outside, (y0, y1, x0, x1) in crops:
    # Alpha: 0 outside, 1 inside, unmixed from white on the 2 px rim.
    rim = ndimage.binary_dilation(outside, iterations=2) & ~outside
    alpha = np.ones(sub.shape[:2], np.float32)
    alpha[outside] = 0
    deficit = (255 - sub).max(axis=2) / 255
    alpha[rim] = np.clip(deficit[rim], 0, 1)

    color = sub.copy()
    a = np.maximum(alpha[..., None], 1e-3)
    unmixed = (sub - (1 - a) * 255) / a
    color[rim] = np.clip(unmixed[rim], 0, 255)

    rgba = np.dstack([color, alpha * 255]).round().astype(np.uint8)

    cy, cx = (y0 + y1) // 2, (x0 + x1) // 2
    canvas = np.zeros((side, side, 4), np.uint8)
    top, left = cy - side // 2, cx - side // 2
    sy0, sx0 = max(top, 0), max(left, 0)
    sy1, sx1 = min(top + side, sub.shape[0]), min(left + side, sub.shape[1])
    canvas[sy0 - top:sy1 - top, sx0 - left:sx1 - left] = rgba[sy0:sy1, sx0:sx1]

    Image.fromarray(canvas, "RGBA").save(os.path.join(OUT, f"{name}.png"), optimize=True)
    print(f"{name:10s} artwork {x1 - x0}x{y1 - y0}px -> {side}x{side}px")
