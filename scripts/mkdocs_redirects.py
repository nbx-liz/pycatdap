"""MkDocs hook: write a redirect page for every address in ``extra.redirects``.

Each entry of ``extra.redirects`` in ``mkdocs.yml`` maps an old page address to
the page that replaces it, both relative to the root of the site.
"""

from __future__ import annotations

import posixpath
from pathlib import Path
from typing import Any

_PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Page moved</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url={target}">
</head>
<body><p>This page has moved to <a href="{target}">a new address</a>.</p></body>
</html>
"""


def on_post_build(config: Any, **_: Any) -> None:
    """Write the pages after the site is built."""
    site = Path(config["site_dir"])
    for old, new in config["extra"].get("redirects", {}).items():
        page = site / old / "index.html"
        if page.exists():
            msg = f"redirect {old!r}: the site still has a page at this address"
            raise ValueError(msg)
        page.parent.mkdir(parents=True, exist_ok=True)
        target = posixpath.relpath(new, old) + "/"
        page.write_text(_PAGE.format(target=target), encoding="utf-8")
