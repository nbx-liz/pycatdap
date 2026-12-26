#!/usr/bin/env python3
"""Fail when a link or an old address of the built site leads to no page.

``mkdocs build --strict`` does not check the links inside notebooks. The second
argument names a file with one page address per line; each needs a page, which
may be a redirect.

Usage:
    python scripts/check_site_links.py site [addresses.txt]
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


def missing_pages(site: Path, addresses: Path) -> list[str]:
    """Return one message for every listed address without a page."""
    lines = addresses.read_text(encoding="utf-8").splitlines()
    listed = [line for line in lines if line and not line.startswith("#")]
    if not listed:
        return [f"{addresses}: no addresses found"]
    return [
        f"{address}: this old address has no page"
        for address in listed
        if not (site / address / "index.html").is_file()
    ]


def main() -> None:
    """Check the site directory given on the command line."""
    site = Path(sys.argv[1])
    found = problems(site)
    for addresses in sys.argv[2:]:
        found += missing_pages(site, Path(addresses))
    if found:
        print("\n".join(found))
        sys.exit(1)
    print("Every internal link and listed address leads to a file")


if __name__ == "__main__":
    main()
