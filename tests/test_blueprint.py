"""The specification describes the package that exists (H-0034).

``BLUEPRINT.md`` lists the files of the package, the signature of each function
and the fields of each result. These tests compare all three with the code.
"""

from __future__ import annotations

import ast
import dataclasses
import importlib
import inspect
import math
import re
from collections.abc import Callable
from pathlib import Path
from types import FunctionType, ModuleType
from typing import Literal

import pandas as pd
import pytest

import pycatdap

ROOT = Path(__file__).parents[1]
PACKAGE = ROOT / "src" / "pycatdap"
TEXT = (ROOT / "BLUEPRINT.md").read_text(encoding="utf-8")
#: Written by the build, or read by the import system and type checkers only.
NOT_IN_THE_TREE = {"_version.py", "py.typed"}


def _package_tree() -> set[str]:
    """Return the files in the tree of section 3.1, relative to the package."""
    block = re.search(r"^```\npycatdap/\n(.*?)^```", TEXT, re.M | re.S)
    assert block is not None
    folders: list[str] = []
    files = set()
    for line in block[1].splitlines():
        entry = re.fullmatch(r"((?:[│ ]   )*)[├└]── (\S+)(?: +#.*)?", line)
        assert entry is not None, line
        depth, name = len(entry[1]) // 4, entry[2]
        folders = folders[:depth]
        if name.endswith("/"):
            folders.append(name)
        else:
            files.add("".join(folders) + name)
    return files


def test_package_tree_lists_every_file() -> None:
    """Section 3.1 lists the modules, templates and data files, and no others."""
    existing = {
        path.relative_to(PACKAGE).as_posix()
        for path in PACKAGE.rglob("*")
        if path.is_file() and "__pycache__" not in path.parts
    }
    assert _package_tree() == {
        name for name in existing if Path(name).name not in NOT_IN_THE_TREE
    }


def _python_blocks() -> list[tuple[str, str]]:
    """Return each Python block with the heading above it."""
    blocks, heading = [], ""
    for part in re.finditer(
        r"^(#{2,4} [^\n]*)$|^```python\n(.*?)^```", TEXT, re.M | re.S
    ):
        if part[1]:
            heading = part[1]
        else:
            blocks.append((heading, part[2]))
    return blocks


def _module_of(heading: str) -> ModuleType:
    """Return the module that a heading such as ``### 5.1 `_aic.py` `` names."""
    name = re.search(r"`(\w+)(?:\.py|/)`", heading)
    return importlib.import_module(f"pycatdap.{name[1]}") if name else pycatdap


def _parameters(node: ast.FunctionDef) -> list[tuple[str, str, str]]:
    """Return name, kind and default of each parameter of a definition."""
    spec = node.args
    positional = spec.posonlyargs + spec.args
    required = len(positional) - len(spec.defaults)
    defaults = [None] * required + list(spec.defaults)
    found = [
        (arg.arg, "positional", ast.unparse(default) if default else "")
        for arg, default in zip(positional, defaults, strict=True)
    ]
    found += [
        (arg.arg, "keyword", ast.unparse(default) if default else "")
        for arg, default in zip(spec.kwonlyargs, spec.kw_defaults, strict=True)
    ]
    if spec.kwarg:
        found.append((spec.kwarg.arg, "kwargs", ""))
    return found


def _real_parameters(function: object) -> list[tuple[str, str, str]]:
    assert callable(function)
    kinds = {
        "POSITIONAL_OR_KEYWORD": "positional",
        "KEYWORD_ONLY": "keyword",
        "VAR_KEYWORD": "kwargs",
    }
    return [
        (
            p.name,
            kinds[p.kind.name],
            "" if p.default is inspect.Parameter.empty else repr(p.default),
        )
        for p in inspect.signature(function).parameters.values()
    ]


def _definitions() -> dict[str, tuple[ModuleType, ast.stmt]]:
    """Return the functions and classes that the Python blocks define."""
    found: dict[str, tuple[ModuleType, ast.stmt]] = {}
    for heading, code in _python_blocks():
        # A block parses only when it is Python, so a typing error fails here.
        for node in ast.parse(code).body:
            if isinstance(node, ast.FunctionDef | ast.ClassDef):
                module = _module_of(heading)
                found[f"{module.__name__}.{node.name}"] = (module, node)
    return found


DEFINITIONS = _definitions()


@pytest.mark.parametrize("name", DEFINITIONS)
def test_definition_matches_the_code(name: str) -> None:
    """Parameters and fields have the names, order and defaults of the code."""
    module, node = DEFINITIONS[name]
    real = getattr(module, name.rpartition(".")[2])
    if isinstance(node, ast.FunctionDef):
        assert _parameters(node) == _real_parameters(real)
        return
    assert isinstance(node, ast.ClassDef)
    assert dataclasses.is_dataclass(real)
    fields = [
        item.target.id
        for item in node.body
        if isinstance(item, ast.AnnAssign) and isinstance(item.target, ast.Name)
    ]
    assert fields == [field.name for field in dataclasses.fields(real)]
    methods = {
        item.name: _parameters(item)
        for item in node.body
        if isinstance(item, ast.FunctionDef)
    }
    assert methods == {
        key: _real_parameters(
            value.__func__
            if isinstance(value, classmethod)
            else value.fget
            if isinstance(value, property)
            else value
        )
        for key, value in vars(real).items()
        if not key.startswith("_")
        and isinstance(value, FunctionType | classmethod | property)
    }


@pytest.mark.parametrize("module_name", ["pycatdap", "pycatdap.error", "pycatdap.plot"])
def test_every_public_function_and_result_is_specified(module_name: str) -> None:
    """Each public function and dataclass appears in the specification."""
    module = importlib.import_module(module_name)
    specified = [
        getattr(module, node.name)
        for module, node in DEFINITIONS.values()
        if isinstance(node, ast.FunctionDef | ast.ClassDef)
    ]
    public = {name: getattr(module, name) for name in module.__all__}
    assert [
        name
        for name, value in public.items()
        if inspect.isfunction(value) or dataclasses.is_dataclass(value)
        if value not in specified
    ] == []


def test_names_in_the_text_exist() -> None:
    """Every ``pycatdap.…`` name in the text can be looked up."""
    names = set(re.findall(r"\bpycatdap(?:\.[A-Za-z_]\w*)+", TEXT))
    assert names
    for name in names:
        found: object = pycatdap
        for part in name.split(".")[1:]:
            if isinstance(found, ModuleType) and not hasattr(found, part):
                found = importlib.import_module(f"{found.__name__}.{part}")
            else:
                found = getattr(found, part)


@pytest.mark.parametrize("criterion", ["bic", "aic", "aicc"])
def test_formula_of_a_numeric_response(
    criterion: Literal["bic", "aic", "aicc"],
) -> None:
    """The formulas of section 2.4 give the ΔAIC of ``target_summary``."""
    penalties: dict[str, Callable[[int, int], float]] = {
        "bic": lambda m, n: m * math.log(n),
        "aic": lambda m, n: 2 * m,
        "aicc": lambda m, n: 2 * m + 2 * m * (m + 1) / (n - m - 1),
    }
    penalty = penalties[criterion]
    groups = {"a": [1.0, 2.0, 4.0], "b": [3.0, 5.0], "c": [9.0, 7.0, 8.0, 10.0]}
    y = [value for values in groups.values() for value in values]
    n, k = len(y), len(groups)
    rss = sum(
        (value - sum(values) / len(values)) ** 2
        for values in groups.values()
        for value in values
    )
    tss = sum((value - sum(y) / n) ** 2 for value in y)
    expected = n * math.log(rss / n) + penalty(k + 1, n)
    expected -= n * math.log(tss / n) + penalty(2, n)

    df = pd.DataFrame({"y": y, "x": [key for key in groups for _ in groups[key]]})
    result = pycatdap.target_summary(
        df, target="y", explanatory="x", criterion=criterion
    )
    assert result.delta_aic == pytest.approx(expected)
