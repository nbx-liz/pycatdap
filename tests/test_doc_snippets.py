"""The code examples in README and docs/ run and print what the page shows."""

from __future__ import annotations

import importlib.util
import os
import sys
from importlib import metadata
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


def test_page_shows_that_automatic_bins_fit_random_data() -> None:
    """The caution on automatic bins rests on this example (H-0034)."""
    text = (doc_snippets.ROOT / "docs/how-to/interpret-delta-aic.md").read_text("utf-8")
    # A page with a requirement is skipped where the package is not installed.
    assert "snippet: requires" not in text
    (example,) = [s for s in doc_snippets.parse(text) if "rng.normal" in s.code]
    lines = (example.expected or "").splitlines()
    assert [line.split(":")[0] for line in lines] == [
        "0 decimals",
        "1 decimals",
        "2 decimals",
    ]
    assert all(line.endswith("negative 20 of 20") for line in lines)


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


def test_versioned_example_runs_only_with_that_version(tmp_path: Path) -> None:
    page = tmp_path / "page.md"
    major = int(metadata.version("numpy").split(".")[0])
    block = "<!-- snippet: if={} -->\n```python\n1 / 0\n```\n"
    for other in (f"numpy<{major}", f"numpy>={major + 1}", "no-such-package>=1"):
        page.write_text(block.format(other), encoding="utf-8")
        assert doc_snippets.check_page(page) == []
    page.write_text(block.format(f"numpy>={major}"), encoding="utf-8")
    with pytest.raises(AssertionError, match="ZeroDivisionError"):
        doc_snippets.check_page(page)


def test_unreadable_version_condition_is_an_error(tmp_path: Path) -> None:
    page = tmp_path / "page.md"
    block = "<!-- snippet: if=numpy is 2 -->\n```python\n1\n```\n"
    page.write_text(block, encoding="utf-8")
    with pytest.raises(ValueError, match="numpy is 2"):
        doc_snippets.check_page(page)


def test_unreadable_condition_is_an_error_on_a_page_that_is_skipped(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    page = tmp_path / "page.md"
    text = "<!-- snippet: requires=no_such_package -->\n\n<!-- snippet: if={} -->\n"
    text += "```python\n1 / 0\n```\n"
    monkeypatch.setattr(sys, "argv", ["doc_snippets.py", str(page)])

    page.write_text(text.format("numpy is 2"), encoding="utf-8")
    with pytest.raises(ValueError, match="numpy is 2"):
        doc_snippets.main()

    page.write_text(text.format("numpy>=1"), encoding="utf-8")
    assert doc_snippets.main() == 0
    assert "skip page.md: needs no_such_package" in capsys.readouterr().out


@pytest.mark.parametrize(
    "line",
    [
        "A note <!-- snippet: if=no-such-package>=1 -->",
        "<!-- snippet: if=no-such-package>=1 --> A note",
        "<!-- snippet: if=no-such-package>=1 --> A note <!-- end of note -->",
        "<!-- snippet: if=no-such-package>=1 --> <!-- end of note -->",
    ],
)
def test_condition_that_shares_its_line_is_not_a_condition(
    tmp_path: Path, line: str
) -> None:
    page = tmp_path / "page.md"
    page.write_text(f"{line}\n```python\n1 / 0\n```\n", encoding="utf-8")
    with pytest.raises(AssertionError, match="ZeroDivisionError"):
        doc_snippets.check_page(page)


def test_pysubgroup_page_runs_the_example_of_the_installed_version() -> None:
    """The search example exists once per version, and exactly one of them runs."""
    text = (doc_snippets.ROOT / "docs/how-to/pysubgroup.md").read_text("utf-8")
    searches = [s for s in doc_snippets.parse(text) if "AICMeasure()" in s.code]
    if doc_snippets.missing_requirements(text):
        assert not os.environ.get("PYCATDAP_PYSUBGROUP_MAJOR")
        assert searches == []
        return
    major = int(metadata.version("pysubgroup").split(".")[0])
    assert len(searches) == 1
    assert ("EqualitySelector" in searches[0].code) == (major == 0)
    assert searches[0].expected
