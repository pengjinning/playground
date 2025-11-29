#!/usr/bin/env python3
"""Generate branded extension icons."""
from __future__ import annotations

from pathlib import Path
from typing import Iterable

try:
    from PIL import Image, ImageDraw
except ImportError as exc:  # pragma: no cover
    raise SystemExit("Pillow is required. Install with `python3 -m pip install pillow`." ) from exc

SIZES: Iterable[int] = (16, 32, 48, 128)
GRADIENT_START = (20, 28, 46)   # #141C2E
GRADIENT_END = (58, 107, 197)   # #3A6BC5
WINDOW_FILL = (245, 248, 255, 235)
WINDOW_OUTLINE = (255, 255, 255, 180)
HEADER_FILL = (255, 255, 255, 50)
ACCENT = (91, 219, 255)
CONTENT_BLOCK = (64, 112, 244, 255)
TEXT_MUTED = (200, 207, 227)

ROOT = Path(__file__).resolve().parents[2]
ICON_DIR = ROOT / "public" / "assets" / "icons"
ICON_DIR.mkdir(parents=True, exist_ok=True)


def lerp(a: int, b: int, t: float) -> int:
    return int(a + (b - a) * t)


def gradient_color(t: float) -> tuple[int, int, int]:
    return tuple(lerp(s, e, t) for s, e in zip(GRADIENT_START, GRADIENT_END))


def draw_icon(size: int) -> None:
    img = Image.new("RGBA", (size, size))
    draw = ImageDraw.Draw(img)

    for y in range(size):
        color = gradient_color(y / (size - 1))
        draw.line([(0, y), (size, y)], fill=color)

    padding = size * 0.18
    corner = size * 0.12
    rect = [padding, padding, size - padding, size - padding]
    draw.rounded_rectangle(rect, radius=corner, fill=WINDOW_FILL, outline=WINDOW_OUTLINE, width=max(1, size // 32))

    header_height = size * 0.18
    header_rect = [rect[0] + size * 0.02, rect[1] + size * 0.02, rect[2] - size * 0.02, rect[1] + header_height]
    draw.rounded_rectangle(header_rect, radius=corner * 0.6, fill=HEADER_FILL)

    dot_r = max(1, round(size * 0.035))
    spacing = dot_r * 2.5
    for i, color in enumerate(((255, 96, 92), (255, 189, 68), (40, 201, 64))):
        cx = header_rect[0] + spacing * (i + 1)
        cy = header_rect[1] + header_height / 2
        draw.ellipse([cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r], fill=color)

    sidebar_width = size * 0.16
    sidebar_rect = [rect[0] + size * 0.03, header_rect[3] + size * 0.04, rect[0] + sidebar_width, rect[3] - size * 0.04]
    draw.rounded_rectangle(sidebar_rect, radius=size * 0.04, fill=CONTENT_BLOCK)

    content_padding = size * 0.06
    grid_top = header_rect[3] + content_padding
    grid_left = sidebar_rect[2] + content_padding
    grid_right = rect[2] - content_padding
    grid_bottom = rect[3] - content_padding

    dash_height = (grid_bottom - grid_top) / 3
    for i in range(3):
        top = grid_top + i * dash_height + dash_height * 0.15
        bottom = top + dash_height * 0.55
        draw.rounded_rectangle([grid_left, top, grid_right, bottom], radius=size * 0.03, fill=TEXT_MUTED)
        accent_len = (grid_right - grid_left) * 0.4
        draw.rounded_rectangle([grid_left, top, grid_left + accent_len, top + dash_height * 0.35], radius=size * 0.02, fill=ACCENT)

    output_path = ICON_DIR / f"icon{size}.png"
    img.save(output_path, format="PNG")
    print(f"Generated {output_path}")


def main() -> None:
    for size in SIZES:
        draw_icon(size)


if __name__ == "__main__":
    main()
