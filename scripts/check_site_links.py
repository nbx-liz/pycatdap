#!/usr/bin/env python3
"""Fail when a link of the built site leads to a page that does not exist.

``mkdocs build --strict`` does not check the links inside notebooks.

Usage:
    python scripts/check_site_links.py site
"""

from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit


class _Links(HTMLParser):
    """Collect the target of every ``<a href>``."""

    def __init__(self) -> None:
        super().__init__()
        self.found: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "a":
            self.found += [value for name, value in attrs if name == "href" and value]


def problems(site: Path) -> list[str]:
    """Return one message for every internal link without a target file."""
    # The links of 404.html start at the root of the published site.
    pages = [p for p in sorted(site.rglob("*.html")) if p != site / "404.html"]
    if not pages:
        return [f"{site}: no pages found"]
    found = []
    root = "/site/"
    for page in pages:
        address = root + quote(page.relative_to(site).as_posix())
        links = _Links()
        links.feed(page.read_text(encoding="utf-8"))
        for link in sorted(set(links.found)):
            url = urlsplit(link)
            if url.scheme or url.netloc or not url.path:
                continue
            path = urljoin(address, url.path)  # resolves ".." as a browser does
            target = site / unquote(path.removeprefix(root))
            if path.endswith("/") or target.is_dir():
                target /= "index.html"
            if not path.startswith(root) or not target.is_file():
                found.append(f"{page.relative_to(site)}: {link}")
    return found


def main() -> None:
    """Check the site directory given on the command line."""
    found = problems(Path(sys.argv[1]))
    if found:
        print("\n".join(found))
        sys.exit(1)
    print("Every internal link leads to a file")


if __name__ == "__main__":
    main()
