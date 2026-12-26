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
from pycatdap.plot._colors import parse_color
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


@pytest.fixture
def default_template() -> Iterator[Callable[[Any], None]]:
    """Return a function that makes a template the default one for a test."""
    import plotly.io as pio

    before = pio.templates.default

    def use(template: Any) -> None:
        pio.templates["custom"] = template
        pio.templates.default = "custom"

    yield use
    pio.templates.default = before
    if "custom" in pio.templates:
        del pio.templates["custom"]


_DARK_FIRST = [[0, "#000"], [1, "#fff"]]
_LIGHT_FIRST = [[0, "#fff"], [1, "#000"]]
_CLEAR_FIRST = [[0, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,1)"]]


@pytest.mark.parametrize(
    ("heatmap", "layout", "scale", "larger_is_light"),
    [
        ({"colorscale": _DARK_FIRST}, _LIGHT_FIRST, None, True),
        ({"colorscale": _DARK_FIRST}, _DARK_FIRST, _LIGHT_FIRST, False),
        ({"autocolorscale": True}, _DARK_FIRST, _LIGHT_FIRST, True),
        ({"autocolorscale": True}, None, _DARK_FIRST, False),
        ({"reversescale": True}, _LIGHT_FIRST, _LIGHT_FIRST, True),
    ],
    ids=[
        "heatmap scale",
        "scale of the caller",
        "automatic scale",
        "automatic without a scale",
        "reversed",
    ],
)
@needs_plotly
def test_plotly_scale_of_a_template(
    default_template: Callable[[Any], None],
    heatmap: dict[str, Any],
    layout: list[list[Any]] | None,
    scale: Any,
    larger_is_light: bool,
) -> None:
    """The expected colours are those that plotly.js draws in a browser."""
    import plotly.graph_objects as go

    template = go.layout.Template(
        data={"heatmap": [heatmap]}, layout={"colorscale": {"sequential": layout}}
    )
    default_template(template)
    truth, guess = _labels([[60, 40], [40, 60]])

    larger, smaller = (BLACK, WHITE) if larger_is_light else (WHITE, BLACK)
    assert _plotly_colors(truth, guess, scale) == [larger, smaller, smaller, larger]


@needs_plotly
def test_plotly_scale_without_a_template(monkeypatch: pytest.MonkeyPatch) -> None:
    import plotly.io as pio

    monkeypatch.setattr(pio.templates, "default", "none")
    truth, guess = _labels([[60, 50], [40, 60]])

    # plotly.js goes from dark blue over grey to dark red.
    assert _plotly_colors(truth, guess, None) == [WHITE, BLACK, WHITE, WHITE]


@needs_plotly
@pytest.mark.parametrize(
    ("layout", "is_dark"),
    [
        ({"plot_bgcolor": "black"}, True),
        ({"paper_bgcolor": "black", "plot_bgcolor": "rgba(0,0,0,0)"}, True),
        ({"paper_bgcolor": "black"}, False),
    ],
    ids=["plot", "paper behind a clear plot", "paper behind the white plot"],
)
def test_plotly_background_given_by_name(
    default_template: Callable[[Any], None], layout: dict[str, str], is_dark: bool
) -> None:
    import plotly.graph_objects as go

    template = go.layout.Template(layout=layout)
    default_template(template)
    truth, guess = _labels([[60, 40], [40, 60]])

    smaller = WHITE if is_dark else BLACK
    colors = _plotly_colors(truth, guess, _CLEAR_FIRST)

    assert colors == [BLACK, smaller, smaller, BLACK]


@pytest.mark.parametrize(
    ("first", "last"),
    [
        ("rgb(0%, 0%, 0%)", "rgb(100%, 100%, 100%)"),
        ("black", "white"),
        ("black", "rgb(1.0, 1.0, 1.0)"),
        ("hsl(0, 0%, 0%)", "hsl(0, 0%, 100%)"),
    ],
)
@needs_plotly
def test_plotly_dark_to_light_in_each_notation(first: str, last: str) -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    colors = _plotly_colors(truth, guess, [[0, first], [1, last]])

    assert colors == [BLACK, WHITE, WHITE, BLACK]


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("RoyalBlue", [65, 105, 225, 1]),
        ("#0aF", [0, 170, 255, 1]),
        ("rgb(300, 51, 0)", [255, 51, 0, 1]),
        ("rgb(10%, .5%, 100%)", [25.5, 1.275, 255, 1]),
        ("rgb(1, 2, 3, 0.5)", [1, 2, 3, 1]),
        ("rgb(1.0, 1, 1.5)", [255, 1, 1.5, 1]),
        ("rgba(1, 2, 3, .25)", [1, 2, 3, 0.25]),
        ("hsl(120, 100%, 25%)", [0, 127.5, 0, 1]),
        ("hsla(120, 1, 0.25, 0.5)", [0, 127.5, 0, 0.5]),
        ("hsl(480, 100%, 25%)", [127.5, 0, 0, 1]),
        ("hsv(240, 50, 100)", [127.5, 127.5, 255, 1]),
    ],
)
def test_parse_color(text: str, expected: list[float]) -> None:
    *channels, alpha = expected
    assert parse_color(text) == pytest.approx([c / 255 for c in channels] + [alpha])


@pytest.mark.parametrize(
    "text",
    [None, "", "blackish", "#1234", "rgba(1,2,3)", "rgb(1,2)", "rgb(-1,2,3)"]
    + ["rgb(1.2.3,4,5)", "xrgb(1,2,3)", "rgb(1,2,3)x", "var(--dark)"],
)
def test_parse_color_refuses_other_text(text: str | None) -> None:
    assert parse_color(text) is None


@needs_plotly
def test_every_color_name_of_plotly_is_known() -> None:
    from _plotly_utils.basevalidators import ColorValidator

    unknown = [n for n in ColorValidator.named_colors if parse_color(n) is None]
    assert unknown == []


@needs_plotly
def test_other_colors_use_the_position_in_the_scale() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    colors = _plotly_colors(truth, guess, [[0, "var(--light)"], [1, "var(--dark)"]])

    assert colors == [WHITE, BLACK, BLACK, WHITE]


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


@pytest.mark.parametrize("case", ["no frame", "no axis", "hidden patch", "subfigure"])
@needs_matplotlib
def test_matplotlib_background_without_the_patch_of_the_axes(case: str) -> None:
    import matplotlib.pyplot as plt
    from matplotlib.colors import ListedColormap

    truth, guess = _labels([[60, 40], [40, 60]])
    figure = plt.figure(facecolor="black")
    if case == "subfigure":
        ax = figure.subfigures(facecolor="none").subplots()
        ax.set_facecolor("none")
    else:
        ax = figure.subplots()
    if case == "no frame":
        ax.set_frame_on(False)
    elif case == "no axis":
        ax.set_axis_off()
    elif case == "hidden patch":
        ax.patch.set_visible(False)

    mpl.plot_confusion(
        truth, guess, ax=ax, cmap=ListedColormap([(1, 1, 1, 0), (1, 1, 1, 1)])
    )

    assert [t.get_color() for t in ax.texts] == [BLACK, WHITE, WHITE, BLACK]
    plt.close(figure)


@needs_matplotlib
def test_matplotlib_translucent_figure_is_drawn_once() -> None:
    import matplotlib.pyplot as plt
    from matplotlib.colors import ListedColormap

    truth, guess = _labels([[60, 40], [40, 60]])
    # One layer of 20 % black on a white page is a pale grey.
    ax = plt.figure(facecolor=(0, 0, 0, 0.2)).subplots()
    ax.set_frame_on(False)

    mpl.plot_confusion(
        truth, guess, ax=ax, cmap=ListedColormap([(1, 1, 1, 0), (1, 1, 1, 1)])
    )

    assert [t.get_color() for t in ax.texts] == [BLACK] * 4


@needs_matplotlib
def test_matplotlib_background_of_the_outer_subfigure() -> None:
    import matplotlib.pyplot as plt
    from matplotlib.colors import ListedColormap

    truth, guess = _labels([[60, 40], [40, 60]])
    outer = plt.figure().subfigures(facecolor="black")
    ax = outer.subfigures(facecolor="none").subplots()
    ax.set_frame_on(False)

    mpl.plot_confusion(
        truth, guess, ax=ax, cmap=ListedColormap([(1, 1, 1, 0), (1, 1, 1, 1)])
    )

    assert [t.get_color() for t in ax.texts] == [BLACK, WHITE, WHITE, BLACK]


@needs_matplotlib
def test_matplotlib_opacity_given_by_the_caller() -> None:
    truth, guess = _labels([[60, 40], [40, 60]])

    # The dark cells look pale on the white axes.
    ax = mpl.plot_confusion(truth, guess, alpha=0.2)

    assert [t.get_color() for t in ax.texts] == [BLACK] * 4


def test_relative_luminance() -> None:
    assert relative_luminance([0.0, 0.0, 0.0]) == 0.0
    assert relative_luminance([1.0, 1.0, 1.0]) == pytest.approx(1.0)
    assert relative_luminance([0.0, 1.0, 0.0]) == pytest.approx(0.7152)


def test_text_color_is_black_on_a_light_cell_of_a_light_scale() -> None:
    # 0.7 grey is darker than the white middle but too light for white text.
    assert text_color([0.7, 0.7, 0.7], [1.0, 1.0, 1.0]) == BLACK
