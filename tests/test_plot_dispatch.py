"""Tests for the pycatdap.plot backend dispatcher (v0.3+)."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import matplotlib
import pandas as pd
import pytest

matplotlib.use("Agg")  # Non-interactive backend for testing

from pycatdap import plot
from pycatdap.catdap1 import catdap1


@pytest.fixture()
def tway_table() -> pd.DataFrame:
    return pd.DataFrame(
        {"p": [20, 5], "q": [10, 15]},
        index=pd.Index(["a", "b"], name="Y"),
    )


@pytest.fixture()
def catdap1_result() -> object:
    df = pd.DataFrame(
        {
            "Y": ["a"] * 30 + ["b"] * 20,
            "X1": ["p"] * 20 + ["q"] * 10 + ["p"] * 5 + ["q"] * 15,
            "X2": ["m"] * 25 + ["n"] * 25,
        }
    )
    return catdap1(df, response_names=["Y"])


class TestBackendDispatch:
    """The plot.* dispatchers route to the requested backend."""

    def test_default_backend_is_matplotlib(self, tway_table: pd.DataFrame) -> None:
        from matplotlib.axes import Axes

        ax = plot.mosaic_plot(tway_table)
        assert isinstance(ax, Axes)

    def test_explicit_matplotlib_backend(self, tway_table: pd.DataFrame) -> None:
        from matplotlib.axes import Axes

        ax = plot.barplot_twoway(tway_table, backend="matplotlib")
        assert isinstance(ax, Axes)

    def test_unknown_backend_raises(self, tway_table: pd.DataFrame) -> None:
        with pytest.raises(ValueError, match="Unknown plot backend"):
            plot.mosaic_plot(tway_table, backend="seaborn")  # type: ignore[arg-type]

    def test_plotly_backend_raises_clear_error_without_install(
        self, tway_table: pd.DataFrame, monkeypatch: pytest.MonkeyPatch
    ) -> None:
        """When plotly is not installed, ImportError points to the extras."""
        monkeypatch.setitem(__import__("sys").modules, "plotly", None)
        monkeypatch.setitem(__import__("sys").modules, "plotly.graph_objects", None)
        with pytest.raises(ImportError, match="pycatdap\\[plotly\\]"):
            plot.mosaic_plot(tway_table, backend="plotly")


class TestBackwardCompatibilityShim:
    """The legacy pycatdap.plotting path still works."""

    def test_legacy_import_path_works(self, tway_table: pd.DataFrame) -> None:
        from matplotlib.axes import Axes

        from pycatdap.plotting import mosaic_plot

        ax = mosaic_plot(tway_table)
        assert isinstance(ax, Axes)

    def test_legacy_and_canonical_share_implementation(
        self, tway_table: pd.DataFrame
    ) -> None:
        from pycatdap.plot.matplotlib import mosaic_plot as canonical
        from pycatdap.plotting import mosaic_plot as legacy

        assert canonical is legacy


class TestLegacyPathDeprecation:
    """Importing pycatdap.plotting warns once per process (H-0026).

    Each case runs in a fresh interpreter, because the warning is emitted when
    the module is first imported and the test process may have it cached.
    ``-W always`` disables Python's own de-duplication, so a second emission
    would be counted.
    """

    MESSAGE = "pycatdap.plotting is deprecated"

    @staticmethod
    def _run(script: Path) -> subprocess.CompletedProcess[str]:
        return subprocess.run(
            [sys.executable, "-W", "always::DeprecationWarning", str(script)],
            capture_output=True,
            text=True,
            check=True,
        )

    def test_warns_once_and_points_at_the_importer(self, tmp_path: Path) -> None:
        (tmp_path / "second_user.py").write_text(
            "from pycatdap.plotting import barplot_twoway\n"
        )
        script = tmp_path / "first_user.py"
        script.write_text(
            "from pycatdap.plotting import mosaic_plot\n"
            "from pycatdap.plotting import aic_comparison_plot\n"
            "import second_user\n"
        )

        stderr = self._run(script).stderr

        assert stderr.count(self.MESSAGE) == 1
        assert f"{script}:1: DeprecationWarning" in stderr
        assert "pycatdap.plot.matplotlib" in stderr

    def test_canonical_path_does_not_load_the_shim(self, tmp_path: Path) -> None:
        script = tmp_path / "canonical_user.py"
        script.write_text(
            "import sys\n"
            "import pycatdap\n"
            "from pycatdap.plot import mosaic_plot\n"
            "from pycatdap.plot.matplotlib import mosaic_plot\n"
            "print('pycatdap.plotting' in sys.modules)\n"
        )

        result = self._run(script)

        assert result.stdout.strip() == "False"
        assert self.MESSAGE not in result.stderr


class TestToPlotlyJson:
    """Result objects expose .to_plotly_json() for web frontend consumption."""

    def test_catdap1_to_plotly_json_structure(self, catdap1_result: object) -> None:
        spec = catdap1_result.to_plotly_json()  # type: ignore[attr-defined]
        assert isinstance(spec, dict)
        assert "data" in spec
        assert "layout" in spec
        assert isinstance(spec["data"], list)
        assert spec["data"][0]["type"] == "bar"
        assert spec["data"][0]["orientation"] == "h"

    def test_catdap1_to_plotly_json_colors(self, catdap1_result: object) -> None:
        """Informative variables (negative ΔAIC) should be green, others red."""
        spec = catdap1_result.to_plotly_json()  # type: ignore[attr-defined]
        colors = spec["data"][0]["marker"]["color"]
        values = spec["data"][0]["x"]
        for value, color in zip(values, colors, strict=True):
            if value < 0:
                assert color == "#2ca02c", f"Expected green for {value}"
            else:
                assert color == "#d62728", f"Expected red for {value}"

    def test_catdap2_to_plotly_json_structure(self) -> None:
        from pycatdap.catdap2 import catdap2

        df = pd.DataFrame(
            {
                "Y": ["a"] * 30 + ["b"] * 20,
                "X1": ["p"] * 20 + ["q"] * 10 + ["p"] * 5 + ["q"] * 15,
                "X2": ["m"] * 25 + ["n"] * 25,
            }
        )
        result = catdap2(df, pool=[2, 2, 2], response_name="Y")
        spec = result.to_plotly_json()
        assert isinstance(spec, dict)
        assert "data" in spec
        assert "layout" in spec
        assert "base=" in str(spec["layout"]["title"])
