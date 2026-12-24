"""The code examples in README and docs/ run and print what the page shows."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path
from types import ModuleType

import matplotlib
import pytest

SCRIPT = Path(__file__).resolve().parent.parent / "scripts" / "doc_snippets.py"


def _load() -> ModuleType:
    spec = importlib.util.spec_from_file_location("doc_snippets", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


doc_snippets = _load()
PAGES = [
    p for p in doc_snippets.pages() if doc_snippets.parse(p.read_text(encoding="utf-8"))
]


@pytest.mark.parametrize(
    "path", PAGES, ids=lambda p: str(p.relative_to(doc_snippets.ROOT))
)
def test_page_examples(path: Path) -> None:
    matplotlib.use("Agg")
    missing = doc_snippets.missing_requirements(path.read_text(encoding="utf-8"))
    if missing:
        pytest.skip(f"needs {', '.join(missing)}")
    problems = doc_snippets.check_page(path)
    assert not problems, "\n\n".join(problems)


def test_required_pages_are_collected() -> None:
    names = {p.name for p in PAGES}
    assert {"README.md", "index.md", "quickstart.md", "faq.md"} <= names
    assert sum("how-to" in p.parts for p in PAGES) >= 7


def test_stale_output_is_reported(tmp_path: Path) -> None:
    page = tmp_path / "page.md"
    page.write_text(
        '```python\nprint(1 + 1)\n```\n\n```text title="Output"\n3\n```\n',
        encoding="utf-8",
    )
    assert len(doc_snippets.check_page(page)) == 1
    assert doc_snippets.write_page(page)
    assert doc_snippets.check_page(page) == []


def test_failing_example_is_an_error_and_skip_is_honoured(tmp_path: Path) -> None:
    page = tmp_path / "page.md"
    page.write_text("```python\n1 / 0\n```\n", encoding="utf-8")
    with pytest.raises(AssertionError, match="ZeroDivisionError"):
        doc_snippets.check_page(page)
    page.write_text("<!-- snippet: skip -->\n```python\n1 / 0\n```\n", encoding="utf-8")
    assert doc_snippets.check_page(page) == []
