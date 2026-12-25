#!/usr/bin/env python3
"""Run the Python examples in the documentation and check their output.

Each page is executed top to bottom in one namespace, so a block may use names
from an earlier block of the same page. A fenced block opened with
``text title="Output"`` directly after a Python block holds the expected
standard output of that block.

A page can opt out of parts with an HTML comment on the line above a fence:

* ``<!-- snippet: skip -->`` skips the next Python block.
* ``<!-- snippet: if=pysubgroup<2 -->`` runs the next Python block only when
  that version of the package is installed.
* ``<!-- snippet: requires=sklearn -->`` anywhere in the page names a package
  the page needs. The page is skipped when it is missing.

Usage:
    python scripts/doc_snippets.py            # check every page
    python scripts/doc_snippets.py --write    # rewrite the output blocks
"""

from __future__ import annotations

import argparse
import contextlib
import importlib.metadata
import importlib.util
import io
import os
import re
import sys
import tempfile
import textwrap
import types
import warnings
from dataclasses import dataclass
from pathlib import Path

from packaging.requirements import Requirement

ROOT = Path(__file__).resolve().parent.parent
SKIP = "<!-- snippet: skip -->"
_FENCE = re.compile(
    r"^(?P<indent>[ ]*)```(?P<info>[^\n`]*)\n(?P<body>.*?)^(?P=indent)```[ ]*$",
    re.MULTILINE | re.DOTALL,
)
_CONDITION = re.compile(r"^[ ]*<!-- snippet: if=((?:(?!-->).)*) -->\s*\Z", re.MULTILINE)
_REQUIRES = re.compile(r"<!-- snippet: requires=([\w,]+) -->")


@dataclass(frozen=True)
class Snippet:
    """One Python block and, when present, its expected output."""

    line: int
    code: str
    expected: str | None
    output_span: tuple[int, int] | None
    indent: str


def pages() -> list[Path]:
    """Return the Markdown files whose Python blocks must run."""
    docs = [p for p in (ROOT / "docs").rglob("*.md") if "research" not in p.parts]
    return [ROOT / "README.md", *sorted(docs)]


def requirements(text: str) -> list[str]:
    """Return the packages a page declares as required."""
    return [name for m in _REQUIRES.finditer(text) for name in m.group(1).split(",")]


def missing_requirements(text: str) -> list[str]:
    """Return the declared packages that are not installed."""
    return [n for n in requirements(text) if importlib.util.find_spec(n) is None]


def _is_installed(condition: str) -> bool:
    """Return whether a package is installed in the version asked for."""
    # An unreadable condition raises InvalidRequirement, a ValueError.
    wanted = Requirement(condition)
    try:
        installed = importlib.metadata.version(wanted.name)
    except importlib.metadata.PackageNotFoundError:
        return False
    return wanted.specifier.contains(installed, prereleases=True)


def parse(text: str) -> list[Snippet]:
    """Extract the runnable Python blocks of a page."""
    fences = list(_FENCE.finditer(text))
    snippets = []
    for i, fence in enumerate(fences):
        if fence["info"].strip().split(" ")[0] != "python":
            continue
        if text[: fence.start()].rstrip().endswith(SKIP):
            continue
        condition = _CONDITION.search(text, 0, fence.start())
        if condition and not _is_installed(condition[1]):
            continue
        expected, span = None, None
        if i + 1 < len(fences):
            nxt = fences[i + 1]
            adjacent = not text[fence.end() : nxt.start()].strip()
            if adjacent and nxt["info"].strip() == 'text title="Output"':
                expected = textwrap.dedent(nxt["body"])
                span = nxt.span("body")
        snippets.append(
            Snippet(
                line=text.count("\n", 0, fence.start()) + 1,
                code=textwrap.dedent(fence["body"]),
                expected=expected,
                output_span=span,
                indent=fence["indent"],
            )
        )
    return snippets


def _normalise(output: str) -> str:
    return "\n".join(line.rstrip() for line in output.strip("\n").splitlines())


def run_page(path: Path) -> list[tuple[Snippet, str]]:
    """Execute a page in a temporary directory and return each block's output."""
    results = []
    # Dataclasses look their module up in sys.modules, so use a real one.
    module = types.ModuleType("__doc_snippet__")
    sys.modules[module.__name__] = module
    cwd = Path.cwd()
    with tempfile.TemporaryDirectory() as tmp:
        os.chdir(tmp)
        try:
            for snippet in parse(path.read_text(encoding="utf-8")):
                name = f"{path.name}:{snippet.line}"
                stdout = io.StringIO()
                with contextlib.redirect_stdout(stdout), warnings.catch_warnings():
                    warnings.simplefilter("ignore", UserWarning)
                    try:
                        exec(compile(snippet.code, name, "exec"), module.__dict__)
                    except Exception as exc:
                        msg = f"{name}: {type(exc).__name__}: {exc}"
                        raise AssertionError(msg) from exc
                results.append((snippet, _normalise(stdout.getvalue())))
        finally:
            os.chdir(cwd)
            del sys.modules[module.__name__]
    return results


def check_page(path: Path) -> list[str]:
    """Return one message per block whose output differs from the page."""
    problems = []
    for snippet, actual in run_page(path):
        if snippet.expected is None:
            continue
        expected = _normalise(snippet.expected)
        if actual != expected:
            problems.append(
                f"{path.name}:{snippet.line}: output differs\n"
                f"--- expected\n{expected}\n--- actual\n{actual}"
            )
    return problems


def write_page(path: Path) -> bool:
    """Rewrite the output blocks of a page. Return whether it changed."""
    text = original = path.read_text(encoding="utf-8")
    for snippet, actual in reversed(run_page(path)):
        if snippet.output_span is not None:
            start, end = snippet.output_span
            body = textwrap.indent(actual + "\n", snippet.indent)
            text = text[:start] + body + text[end:]
    if text != original:
        path.write_text(text, encoding="utf-8")
    return text != original


def main() -> int:
    """Check or rewrite the pages named on the command line (default: all)."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", nargs="*", type=Path)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    os.environ.setdefault("MPLBACKEND", "Agg")
    failures = []
    for path in [p.resolve() for p in args.paths] or pages():
        text = path.read_text(encoding="utf-8")
        parse(text)  # an unreadable condition is an error on a skipped page too
        missing = missing_requirements(text)
        if missing:
            print(f"skip {path.name}: needs {', '.join(missing)}")
        elif args.write:
            print(f"{'wrote' if write_page(path) else 'same '} {path.name}")
        else:
            failures += check_page(path)
    print("\n\n".join(failures))
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
