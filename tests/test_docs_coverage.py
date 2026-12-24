"""Every public name has an entry in the API reference (H-0027)."""

from __future__ import annotations

import importlib
import json
import re
from pathlib import Path
from types import ModuleType

import pytest

from tests.test_public_api import PUBLIC_API

REFERENCE = Path(__file__).resolve().parent.parent / "docs" / "reference"
DIRECTIVES = {
    match
    for page in REFERENCE.glob("*.md")
    for match in re.findall(r"^::: (\S+)$", page.read_text(encoding="utf-8"), re.M)
}


def _documented_paths(module_name: str, name: str) -> set[str]:
    """Return the dotted paths under which a public name may be documented."""
    paths = {f"{module_name}.{name}"}
    if name == "AICMeasure":  # resolving it needs pysubgroup
        return paths | {"pycatdap.measures._pysubgroup.AICMeasure"}
    obj = getattr(importlib.import_module(module_name), name)
    defined_in = getattr(obj, "__module__", None)
    if defined_in and defined_in.startswith("pycatdap"):
        paths.add(f"{defined_in}.{name}")
    for other, names in PUBLIC_API.items():
        if name in names and getattr(importlib.import_module(other), name) is obj:
            paths.add(f"{other}.{name}")
    return paths


@pytest.mark.parametrize("module_name", sorted(PUBLIC_API))
def test_public_names_are_documented(module_name: str) -> None:
    module = importlib.import_module(module_name)
    missing = [
        name
        for name in sorted(PUBLIC_API[module_name])
        if not name.startswith("__")
        and not isinstance(module.__dict__.get(name), ModuleType)
        and not _documented_paths(module_name, name) & DIRECTIVES
    ]
    assert not missing, f"no reference entry in docs/reference for {missing}"


def test_tutorials_store_no_outputs() -> None:
    """The site build runs the notebooks; stored outputs would go stale."""
    tutorials = Path(__file__).parents[1] / "docs" / "tutorials"
    notebooks = sorted(tutorials.glob("*.ipynb"))
    assert notebooks
    stored = [
        path.name
        for path in notebooks
        for cell in json.loads(path.read_text(encoding="utf-8"))["cells"]
        if cell.get("outputs")
    ]
    assert stored == []
