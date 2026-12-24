"""Run the ``Examples`` sections of the public docstrings as doctests."""

from __future__ import annotations

import ast
import doctest
import importlib
import inspect
import re
from collections.abc import Iterator
from importlib.util import find_spec
from pathlib import Path

import pytest

from pycatdap.measures import _registry

PUBLIC_MODULES = (
    "pycatdap",
    "pycatdap.datasets",
    "pycatdap.error",
    "pycatdap.measures",
    "pycatdap.plot",
    "pycatdap.suite",
)

# Type aliases: there is nothing to run. Every other public name must be a
# module, a dunder, a function or a class.
EXEMPT = {
    ("pycatdap.measures", "Measure"),
    ("pycatdap.plot", "Backend"),
    ("pycatdap.suite", "Severity"),
}

# Importing this name needs pysubgroup, so it is also checked from source.
PYSUBGROUP_NAME = ("pycatdap.measures", "AICMeasure")

# Functions that draw with matplotlib unless ``backend="plotly"`` is passed.
_PLOTTERS = re.compile(
    r"\b(aic_comparison_plot|aic_heatmap|association_plot|barplot_twoway|"
    r"calibration_curve|mosaic_plot|multiclass_calibration_curve|plot_\w+|"
    r"regression_calibration_curve|residual_by_category|residual_plot|"
    r"residual_pool_plot)\("
)
_PLOTLY = re.compile(r"backend=.plotly|pycatdap\.plot\.plotly|import plotly")


def _missing_dependency(source: str) -> str | None:
    """Return the first uninstalled optional dependency ``source`` needs."""
    plotly = bool(_PLOTLY.search(source))
    needed = {
        "plotly": plotly,
        "jinja2": ".to_html(" in source,
        "statsmodels": "mosaic_plot(" in source and not plotly,
        "matplotlib": "matplotlib" in source
        or (bool(_PLOTTERS.search(source)) and not plotly),
    }
    return next(
        (name for name, used in needed.items() if used and not find_spec(name)),
        None,
    )


def _public_objects() -> Iterator[tuple[str, str, object]]:
    """Yield ``(module, name, obj)`` for every public function and class."""
    for module_name in PUBLIC_MODULES:
        module = importlib.import_module(module_name)
        for name in module.__all__:
            if (module_name, name) == PYSUBGROUP_NAME and not find_spec("pysubgroup"):
                continue
            if (module_name, name) in EXEMPT or name.startswith("__"):
                continue
            obj = getattr(module, name)
            if inspect.ismodule(obj):
                continue
            assert inspect.isfunction(obj) or inspect.isclass(obj), (
                f"{module_name}.{name}: classify this public name"
            )
            yield module_name, name, obj


def _collect() -> list[doctest.DocTest]:
    """Collect doctests, each with empty globals so imports must be explicit."""
    tests: dict[str, doctest.DocTest] = {}
    module_finder = doctest.DocTestFinder(recurse=False)
    for module_name in PUBLIC_MODULES:
        module = importlib.import_module(module_name)
        for test in module_finder.find(module, globs={}):
            tests[test.name] = test
    finder = doctest.DocTestFinder()
    for _, _, obj in _public_objects():
        name = f"{obj.__module__}.{obj.__qualname__}"  # type: ignore[attr-defined]
        for test in finder.find(obj, name=name, globs={}):
            tests[test.name] = test
    return [tests[key] for key in sorted(tests) if tests[key].examples]


DOCTESTS = _collect()


def test_doctests_are_collected() -> None:
    assert len(DOCTESTS) > 50


@pytest.mark.parametrize("test", DOCTESTS, ids=lambda t: t.name)
def test_docstring_example(test: doctest.DocTest) -> None:
    if all(example.options.get(doctest.SKIP) for example in test.examples):
        pytest.skip("every line is marked +SKIP")
    source = "".join(example.source for example in test.examples)
    missing = _missing_dependency(source)
    if missing:
        pytest.skip(f"{missing} is not installed")

    has_matplotlib = find_spec("matplotlib") is not None
    if has_matplotlib:
        import matplotlib

        matplotlib.use("Agg")

    # The ``register`` example must not leak a measure into later tests.
    registry = dict(_registry._REGISTRY)
    report: list[str] = []
    globs = dict(test.globs)
    try:
        # Run a copy so the collected test keeps its empty globals.
        copy = doctest.DocTest(
            test.examples,
            globs,
            test.name,
            test.filename,
            test.lineno,
            test.docstring,
        )
        result = doctest.DocTestRunner().run(copy, out=report.append)
    finally:
        _registry._REGISTRY.clear()
        _registry._REGISTRY.update(registry)
        if has_matplotlib:
            import matplotlib.pyplot as plt

            plt.close("all")
    assert result.failed == 0, "".join(report)


def _docstring(module_name: str, name: str) -> str:
    if (module_name, name) == PYSUBGROUP_NAME:
        source = Path(__file__).parents[1] / "src/pycatdap/measures/_pysubgroup.py"
        for node in ast.parse(source.read_text(encoding="utf-8")).body:
            if isinstance(node, ast.ClassDef) and node.name == name:
                return ast.get_docstring(node) or ""
    return getattr(importlib.import_module(module_name), name).__doc__ or ""


def _names_needing_examples() -> list[tuple[str, str]]:
    names = {(module, name) for module, name, _ in _public_objects()}
    names.add(PYSUBGROUP_NAME)
    return sorted(names)


@pytest.mark.parametrize(("module_name", "name"), _names_needing_examples())
def test_public_object_has_an_example(module_name: str, name: str) -> None:
    assert ">>>" in _docstring(module_name, name), f"{module_name}.{name}"
