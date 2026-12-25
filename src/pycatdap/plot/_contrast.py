"""Text colour that stays readable on a coloured heatmap cell."""

from __future__ import annotations

from collections.abc import Sequence
from typing import Literal

# White text on a lighter cell than this is hard to read, whatever the colour
# in the middle of the scale is (the middle of a diverging scale is white).
_LIGHTEST_FOR_WHITE = 0.4


def relative_luminance(rgb: Sequence[float]) -> float:
    """WCAG relative luminance of an sRGB colour with channels from 0 to 1."""
    linear = [
        c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb[:3]
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def text_color(
    cell: Sequence[float], middle: Sequence[float]
) -> Literal["white", "black"]:
    """Choose the text colour for ``cell``.

    Parameters
    ----------
    cell : sequence of float
        RGB colour of the cell, channels from 0 to 1.
    middle : sequence of float
        RGB colour in the middle of the colour scale. Cells that are darker
        than it get white text.

    Returns
    -------
    {"white", "black"}
    """
    limit = min(relative_luminance(middle), _LIGHTEST_FOR_WHITE)
    return "white" if relative_luminance(cell) < limit else "black"
