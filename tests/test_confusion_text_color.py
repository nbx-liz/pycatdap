"""The values in a confusion matrix are readable on their cells (#235)."""

from __future__ import annotations

from collections.abc import Callable, Iterator
from importlib.util import find_spec
from typing import Any

import numpy as np
import numpy.typing as npt
import pandas as pd
import pytest

from pycatdap.plot import matplotlib as mpl
from pycatdap.plot import plotly as ply
from pycatdap.plot._contrast import relative_luminance, text_color

needs_matplotlib = pytest.mark.skipif(
    find_spec("matplotlib") is None, reason="needs matplotlib"
)
needs_plotly = pytest.mark.skipif(find_spec("plotly") is None, reason="needs Plotly")

Labels = npt.NDArray[Any]
Colors = Callable[..., list[str]]

WHITE, BLACK = "white", "black"


@pytest.fixture(autouse=True)
def _close_figures() -> Iterator[None]:
    yield
    if find_spec("matplotlib"):
        import matplotlib.pyplot as plt

        plt.close("all")


def _labels(counts: list[list[int]]) -> tuple[Labels, Labels]:
    """Label arrays whose confusion matrix is ``counts``."""
    pairs = [
        (i, j)
        for i, row in enumerate(counts)
        for j, count in enumerate(row)
        for _ in range(count)
    ]
    truth, guess = np.array(pairs).T
    return truth, guess


def _matplotlib_colors(truth: Labels, guess: Labels, scale: Any, **kw: Any) -> Any:
    return [t.get_color() for t in mpl.plot_confusion(truth, guess, cmap=scale).texts]


def _plotly_colors(truth: Labels, guess: Labels, scale: Any) -> Any:
    fig = ply.plot_confusion(truth, guess, colorscale=scale)
    return [a.font.color for a in fig.layout.annotations]


both_backends = pytest.mark.parametrize(
    "colors",
    [
        pytest.param(_matplotlib_colors, marks=needs_matplotlib, id="matplotlib"),
        pytest.param(_plotly_colors, marks=needs_plotly, id="plotly"),
    ],
)


@both_backends
def test_smallest_value_above_half_of_the_largest(colors: Colors) -> None:
    # The scale runs from 40 to 60, so 40 has the palest colour.
    truth, guess = _labels([[60, 40], [40, 60]])

    assert colors(truth, guess, "Blues") == [WHITE, BLACK, BLACK, WHITE]


@both_backends
def test_scale_from_dark_to_light(colors: Colors) -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    assert colors(truth, guess, "Blues_r") == [BLACK, WHITE, WHITE, BLACK]


@both_backends
def test_equal_values_are_black(colors: Colors) -> None:
    truth, guess = _labels([[5, 5], [5, 5]])

    assert colors(truth, guess, "Blues") == [BLACK] * 4


@both_backends
def test_pale_middle_of_a_diverging_scale(colors: Colors) -> None:
    truth, guess = _labels([[100, 55], [45, 0]])

    assert colors(truth, guess, "RdBu") == [WHITE, BLACK, BLACK, WHITE]


@both_backends
def test_matrix_with_an_empty_cell_keeps_its_colors(colors: Colors) -> None:
    counts = [[90, 7, 0], [30, 47, 12], [2, 21, 60]]
    truth, guess = _labels(counts)

    expected = [WHITE if v > 45 else BLACK for row in counts for v in row]
    assert colors(truth, guess, "Blues") == expected


@needs_matplotlib
def test_each_panel_of_the_slices() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])
    df = pd.DataFrame({"g": ["x"] * len(truth)})

    fig = mpl.plot_confusion_by_slice(df, truth, guess, "g")

    colors = [t.get_color() for t in fig.axes[0].texts]
    assert colors == [WHITE, BLACK, BLACK, WHITE]


@needs_matplotlib
def test_matplotlib_limits_given_by_the_caller() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    ax = mpl.plot_confusion(truth, guess, vmin=0, vmax=200)

    assert [t.get_color() for t in ax.texts] == [BLACK] * 4


@needs_matplotlib
def test_matplotlib_value_without_a_color() -> None:
    from matplotlib.colors import LogNorm

    # The scale has no colour for 0: the cell shows the white background.
    truth, guess = _labels([[100, 1], [0, 100]])

    ax = mpl.plot_confusion(truth, guess, norm=LogNorm(vmin=1, vmax=100))

    assert [t.get_color() for t in ax.texts] == [WHITE, BLACK, BLACK, WHITE]


@pytest.mark.parametrize(
    "scale",
    [
        [[0, "rgb(255, 255, 255)"], [1, "rgb(0, 0, 0)"]],
        [[0, "rgba(0, 0, 0, 0)"], [1, "rgba(0, 0, 0, 1)"]],
        [[0, "#ffffff"], [1, "#000000"]],
        [[0, "#fff"], [1, "#000"]],
        [[0, "white"], [1, "black"]],
    ],
    ids=["rgb", "rgba", "hex", "short hex", "names"],
)
@needs_plotly
def test_plotly_scale_given_as_a_list(scale: list[list[Any]]) -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    assert _plotly_colors(truth, guess, scale) == [WHITE, BLACK, BLACK, WHITE]


@needs_plotly
def test_plotly_short_hex_from_dark_to_light() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    colors = _plotly_colors(truth, guess, [[0, "#000"], [1, "#fff"]])

    assert colors == [BLACK, WHITE, WHITE, BLACK]


@needs_plotly
def test_plotly_mixes_transparent_colors_before_it_draws_them() -> None:
    # 86 lies at 0.52: a grey of 122 at 52 % opacity, which looks pale.
    truth, guess = _labels([[110, 86], [60, 110]])
    scale = [[0, "rgba(255, 255, 255, 0)"], [1, "rgba(0, 0, 0, 1)"]]

    assert _plotly_colors(truth, guess, scale) == [WHITE, BLACK, BLACK, WHITE]


@needs_plotly
def test_black_middle_in_plotly() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])
    scale = [[0, "#ffffff"], [0.5, "#000000"], [1, "#000000"]]

    assert _plotly_colors(truth, guess, scale) == [WHITE, BLACK, BLACK, WHITE]


@needs_matplotlib
def test_black_middle_in_matplotlib() -> None:
    from matplotlib.colors import ListedColormap

    truth, guess = _labels([[60, 40], [40, 60]])

    colors = _matplotlib_colors(
        truth, guess, ListedColormap(["white", "black", "black"])
    )

    assert colors == [WHITE, BLACK, BLACK, WHITE]


@needs_plotly
def test_plotly_scale_left_to_the_template() -> None:
    # The default template goes from dark blue to yellow.
    truth, guess = _labels([[60, 40], [40, 60]])

    assert _plotly_colors(truth, guess, None) == [BLACK, WHITE, WHITE, BLACK]


@needs_plotly
def test_plotly_background_of_the_template(monkeypatch: pytest.MonkeyPatch) -> None:
    import plotly.io as pio

    truth, guess = _labels([[60, 40], [40, 60]])
    scale = [[0, "rgba(255, 255, 255, 0)"], [1, "rgba(255, 255, 255, 1)"]]

    monkeypatch.setattr(pio.templates, "default", "plotly_dark")

    assert _plotly_colors(truth, guess, scale) == [BLACK, WHITE, WHITE, BLACK]


@needs_matplotlib
def test_matplotlib_background_of_the_axes() -> None:
    import matplotlib.pyplot as plt
    from matplotlib.colors import ListedColormap

    truth, guess = _labels([[60, 40], [40, 60]])
    _, ax = plt.subplots()
    ax.set_facecolor("black")

    mpl.plot_confusion(
        truth, guess, ax=ax, cmap=ListedColormap([(1, 1, 1, 0), (1, 1, 1, 1)])
    )

    assert [t.get_color() for t in ax.texts] == [BLACK, WHITE, WHITE, BLACK]


def test_relative_luminance() -> None:
    assert relative_luminance([0.0, 0.0, 0.0]) == 0.0
    assert relative_luminance([1.0, 1.0, 1.0]) == pytest.approx(1.0)
    assert relative_luminance([0.0, 1.0, 0.0]) == pytest.approx(0.7152)


def test_text_color_is_black_on_a_light_cell_of_a_light_scale() -> None:
    # 0.7 grey is darker than the white middle but too light for white text.
    assert text_color([0.7, 0.7, 0.7], [1.0, 1.0, 1.0]) == BLACK
