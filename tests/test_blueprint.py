"""The specification describes the package that exists (H-0034).

``BLUEPRINT.md`` lists the files of the package, the signature of each function
and the fields of each result. These tests compare all three with the code.
"""

from __future__ import annotations

import ast
import dataclasses
import importlib
import inspect
import re
from pathlib import Path
from types import FunctionType, ModuleType
from typing import Any, Literal

import pandas as pd
import pytest
from markdown_it import MarkdownIt
from markdown_it.token import Token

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


def _section(number: str) -> list[tuple[str, Token]]:
    """Return the tokens of a section, each with the heading above it.

    The section ends at the next heading of its level or higher.
    """
    found: list[tuple[str, Token]] = []
    heading, depth, starts = "", 0, 0
    tokens = MarkdownIt().parse(TEXT)
    for i, token in enumerate(tokens):
        if token.type == "heading_open":
            heading, level = tokens[i + 1].content, int(token.tag[1:])
            if heading.split()[0].rstrip(".") == number:
                depth, starts = level, starts + 1
            elif level <= depth:
                depth = 0
        elif depth:
            found.append((heading, token))
    assert starts == 1, f"section {number} starts {starts} times"
    return found


def _python_blocks(section: str) -> list[tuple[str, str]]:
    """Return each Python block of a section with the heading above it."""
    return [
        (heading, token.content)
        for heading, token in _section(section)
        if token.type == "fence" and token.info.strip() == "python"
    ]


def _module_of(heading: str) -> ModuleType:
    """Return the module that a heading such as ``### 5.1 `_aic.py` `` names."""
    name = re.search(r"`(\w+)(?:\.py|/)`", heading)
    return importlib.import_module(f"pycatdap.{name[1]}") if name else pycatdap


def _parameters(node: ast.FunctionDef) -> list[tuple[str, str, str]]:
    """Return name, kind and default of each parameter of a definition."""
    spec = node.args
    positional = spec.posonlyargs + spec.args
    kinds = ["positional only"] * len(spec.posonlyargs)
    kinds += ["positional"] * len(spec.args)
    required = len(positional) - len(spec.defaults)
    defaults = [None] * required + list(spec.defaults)
    found = [
        (arg.arg, kind, ast.unparse(default) if default else "")
        for arg, kind, default in zip(positional, kinds, defaults, strict=True)
    ]
    if spec.vararg:
        found.append((spec.vararg.arg, "args", ""))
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
        "POSITIONAL_ONLY": "positional only",
        "POSITIONAL_OR_KEYWORD": "positional",
        "VAR_POSITIONAL": "args",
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
    """Return the functions and classes that section 5 defines, each once."""
    found: dict[str, tuple[ModuleType, ast.stmt]] = {}
    for heading, code in _python_blocks("5"):
        # A block parses only when it is Python, so a typing error fails here.
        for node in ast.parse(code).body:
            if isinstance(node, ast.FunctionDef | ast.ClassDef):
                module = _module_of(heading)
                name = f"{module.__name__}.{node.name}"
                assert name not in found, f"{name} is defined twice"
                found[name] = (module, node)
    return found


def _real_method(value: object) -> tuple[list[str], list[tuple[str, str, str]]]:
    """Return the decorator that binds a method, and its parameters."""
    if isinstance(value, property):
        return ["property"], _real_parameters(value.fget)
    if isinstance(value, classmethod | staticmethod):
        return [type(value).__name__], _real_parameters(value.__func__)
    return [], _real_parameters(value)


DEFINITIONS = _definitions()


@pytest.mark.parametrize("name", DEFINITIONS)
def test_definition_matches_the_code(name: str) -> None:
    """Parameters and fields have the names, order and defaults of the code."""
    module, node = DEFINITIONS[name]
    real = getattr(module, name.rpartition(".")[2])
    if isinstance(node, ast.FunctionDef):
        assert inspect.isfunction(real)
        assert _parameters(node) == _real_parameters(real)
        return
    assert isinstance(node, ast.ClassDef)
    assert isinstance(real, type) and dataclasses.is_dataclass(real)
    fields = [
        (item.target.id, ast.unparse(item.value) if item.value else "")
        for item in node.body
        if isinstance(item, ast.AnnAssign) and isinstance(item.target, ast.Name)
    ]
    assert fields == [
        (f.name, "" if f.default is dataclasses.MISSING else repr(f.default))
        for f in dataclasses.fields(real)
    ]
    assert all(
        f.default_factory is dataclasses.MISSING for f in dataclasses.fields(real)
    ), "a default factory is not compared"
    functions = [item for item in node.body if isinstance(item, ast.FunctionDef)]
    names = [item.name for item in functions]
    assert len(names) == len(set(names)), "a method is defined twice"
    others = [
        ast.unparse(item)
        for item in node.body
        if not isinstance(item, ast.FunctionDef | ast.AnnAssign | ast.Expr)
    ]
    assert others == [], "only fields and methods are compared"
    methods = {
        item.name: ([ast.unparse(d) for d in item.decorator_list], _parameters(item))
        for item in functions
    }
    assert methods == {
        key: _real_method(value)
        for key, value in vars(real).items()
        if not key.startswith("_")
        and isinstance(value, FunctionType | classmethod | staticmethod | property)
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


def _scaled(factor: float, groups: list[list[float]]) -> list[list[float]]:
    return [[value * factor for value in group] for group in groups]


NOISY = [[1.0, 2.0, 4.0], [3.0, 5.0], [9.0, 7.0, 8.0, 10.0]]
PERFECT = [[0.0, 0.0], [1.0, 1.0], [2.0, 2.0]]
#: The squares of the residuals are subnormal numbers, which have few digits.
SUBNORMAL_SQUARES = [
    [0.0, 2.659560613e-158],
    [2e-153] * 3,
    *[[2e-153]] * 5,
    *[[-2e-153]] * 5,
]

RESPONSES: dict[str, list[list[float]]] = {
    "ordinary": NOISY,
    "perfect fit": PERFECT,
    "few rows": [[0.0, 1.0], [2.0], [3.0]],
    "three rows": [[0.0, 1.0], [2.0]],
    "high level": [[1e8, 1e8 + 1], [1e8 + 2, 1e8 + 3], [1e8 + 4, 1e8 + 5]],
    "integers beyond 2^53": [[2**53] * 3, [2**53 + 1, 2**53 + 2, 2**53 + 4]],
    "neighbouring floats": [[-1e12] * 3, [-1e12, -1e12 + 2**-12, -1e12 + 2**-11]],
    "small values": [[1e-6, 2e-6, 4e-6], [3e-6, 5e-6], [9e-6, 7e-6, 8e-6]],
    "perfect fit, small values": [[0.0] * 2, [1e-6] * 2, [2e-6] * 2],
    "perfect fit, large values": [[0.0] * 2, [1e6] * 2, [2e6] * 2],
    "subnormal squares": SUBNORMAL_SQUARES,
    "subnormal squares, larger unit": _scaled(1e9, SUBNORMAL_SQUARES),
    "tiny values": _scaled(1e-300, NOISY),
    "perfect fit, tiny values": _scaled(1e-300, PERFECT),
    "huge values": _scaled(1e300, NOISY),
    "perfect fit, huge values": _scaled(1e300, PERFECT),
    "smallest floats": _scaled(5e-324, NOISY),
    "largest floats": [[-1.7e308, 1.7e308], [1.7e308, 1.6e308], [-1.7e308] * 2],
    "tiny spread beside huge values": [[0.0, 1e-300], [1e300] * 2, [-1e300] * 2],
}


@pytest.mark.parametrize("criterion", ["bic", "aic", "aicc"])
@pytest.mark.parametrize("case", RESPONSES)
def test_calculation_for_a_numeric_response(
    case: str, criterion: Literal["bic", "aic", "aicc"]
) -> None:
    """The function printed in section 2.4 gives the ΔAIC of ``target_summary``."""
    ((_, code),) = _python_blocks("2.4")
    printed: dict[str, Any] = {}
    exec(code, printed)
    groups = RESPONSES[case]
    # A row without a response does not count.
    rows = [(value, f"g{i}") for i, group in enumerate(groups) for value in group]
    df = pd.DataFrame([*rows, (float("nan"), "g0")], columns=["y", "x"])
    result = pycatdap.target_summary(
        df, target="y", explanatory="x", target_bins=None, criterion=criterion
    )
    assert isinstance(result, pycatdap.RegressionTargetSummary)
    expected = printed["delta_aic"](groups, criterion)
    assert result.delta_aic == pytest.approx(expected, nan_ok=True)


def test_public_modules_are_those_of_the_versioning_policy() -> None:
    """Section 6 names the same modules as ``docs/project/versioning.md``."""
    policy = (ROOT / "docs/project/versioning.md").read_text(encoding="utf-8")
    line = re.search(r"^`pycatdap`, .*$", policy, re.M)
    (paragraph,) = [
        token
        for _, token in _section("6")
        if token.type == "inline" and token.content.startswith("公開する名前は")
    ]
    # The whole sentence has one form, so no name in it can be overlooked.
    declared = re.match(
        r"公開する名前は、`(\w+)` と、その公開モジュール"
        r"（(`[\w.]+`(?:\s*/\s*`[\w.]+`)*)）の `__all__` にあるものである。",
        paragraph.content,
    )
    assert line is not None and declared is not None
    root, modules = declared[1], re.findall(r"`([\w.]+)`", declared[2])
    listed = {root, *(f"{root}.{name}" for name in modules)}
    assert listed == set(re.findall(r"`([\w.]+)`", line[0]))
