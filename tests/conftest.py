"""Serves the site on this computer and watches every page the tests open."""

import threading
from collections.abc import Iterator
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import pytest
from playwright.sync_api import Page

SITE = Path(__file__).parent.parent / "site"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args: object) -> None:
        pass


@pytest.fixture(scope="session")
def base_url() -> Iterator[str]:
    handler = partial(QuietHandler, directory=SITE)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{server.server_port}"
    server.shutdown()


@pytest.fixture(autouse=True)
def no_errors_or_outside_requests(page: Page, base_url: str) -> Iterator[None]:
    """Every test also fails on a console error or a request to another address."""
    problems: list[str] = []

    def on_request(url: str) -> None:
        if url.startswith("http") and not url.startswith(base_url):
            problems.append(f"request to {url}")

    page.on("request", lambda request: on_request(request.url))
    page.on("pageerror", lambda error: problems.append(f"page error: {error}"))
    page.on(
        "console",
        lambda message: (
            problems.append(f"console: {message.text}")
            if message.type == "error"
            else None
        ),
    )
    yield
    assert problems == []
