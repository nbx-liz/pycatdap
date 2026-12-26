#!/usr/bin/env python3
"""Fail when a table of extras in the built site differs from ``pyproject.toml``.

The check reads the built pages, because only they show what a reader sees.

Usage:
    python scripts/check_extras_tables.py site pyproject.toml
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

if sys.version_info >= (3, 11):
    import tomllib
else:  # pytest installs it on Python 3.10
    import tomli as tomllib

INSTALLATION = ("getting-started/installation/index.html", "optional-extras")
FAQ = ("faq/index.html", "which-extras-do-i-need")


class _Section(HTMLParser):
    """Collect the first cell of every body row of the tables in one section."""

    def __init__(self, heading: str) -> None:
        super().__init__()
        self._heading = heading
        self._inside = False
        self._part = ""
        self._cells = 0
        self._reading = False
        self.tables: list[list[str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if re.fullmatch("h[1-6]", tag):
            self._inside = dict(attrs).get("id") == self._heading
        if not self._inside:
            return
        if tag == "table":
            self.tables.append([])
        elif tag in ("thead", "tbody"):
            self._part = tag
        elif tag == "tr":
            self._cells = 0
        elif tag in ("td", "th"):
            self._cells += 1
            self._reading = self._part == "tbody" and self._cells == 1
            if self._reading:
                self.tables[-1].append("")

    def handle_endtag(self, tag: str) -> None:
        if tag in ("td", "th"):
            self._reading = False
        elif tag == "table":
            self._part = ""

    def handle_data(self, data: str) -> None:
        if self._reading:
            self.tables[-1][-1] += data


def problems(site: Path, project: Path) -> list[str]:
    """Return one message for every table that differs from the project file."""
    data = tomllib.loads(project.read_text(encoding="utf-8"))
    extras = list(data["project"]["optional-dependencies"])
    commands = [f'pip install "pycatdap[{extra}]"' for extra in extras]
    found = []
    for (page, heading), expected in (
        (INSTALLATION, commands),
        (FAQ, ["none", *extras]),
    ):
        path = site / page
        if not path.is_file():
            found.append(f"{page}: no page was built")
            continue
        section = _Section(heading)
        section.feed(path.read_text(encoding="utf-8"))
        section.close()
        if len(section.tables) != 1:
            found.append(f"{page}#{heading}: {len(section.tables)} tables, not 1")
            continue
        shown = [cell.strip() for cell in section.tables[0]]
        if sorted(shown) != sorted(expected):
            found.append(f"{page}#{heading}: shows {shown}, expected {expected}")
    return found


def main() -> None:
    """Check the site and the project file given on the command line."""
    found = problems(Path(sys.argv[1]), Path(sys.argv[2]))
    if found:
        print("\n".join(found))
        sys.exit(1)
    print("Both tables of extras agree with the project file")


if __name__ == "__main__":
    main()
