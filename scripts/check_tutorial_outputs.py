#!/usr/bin/env python3
"""Fail when a built tutorial page shows no cell output or contains an error.

Usage:
    python scripts/check_tutorial_outputs.py site
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

_OUTPUT = re.compile(r"<div[^>]*\bjp-OutputArea-output\b")
_ERROR = 'data-mime-type="application/vnd.jupyter.error"'
_SOURCES = Path(__file__).parents[1] / "docs" / "tutorials"


def problems(site: Path) -> list[str]:
    """Return one message for every tutorial page that is not usable."""
    found = []
    for notebook in sorted(_SOURCES.glob("*.ipynb")):
        page = site / "tutorials" / notebook.stem / "index.html"
        if not page.is_file():
            found.append(f"{notebook.name}: no page was built")
            continue
        html = page.read_text(encoding="utf-8")
        if len(_OUTPUT.findall(html)) < 3:
            found.append(f"{notebook.name}: the page shows no outputs")
        if _ERROR in html:
            found.append(f"{notebook.name}: a cell failed")
    return found


def main() -> None:
    """Check the site directory given on the command line."""
    found = problems(Path(sys.argv[1]))
    if found:
        print("\n".join(found))
        sys.exit(1)
    print("Every tutorial shows its outputs")


if __name__ == "__main__":
    main()
