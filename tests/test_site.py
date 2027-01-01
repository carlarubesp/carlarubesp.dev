"""What must not break, checked from the outside, as a visitor would.

Every test also fails on a console error or a request to another website:
see conftest.py.
"""

import re

import pytest
from playwright.sync_api import Page, expect

# address, heading in Spanish, heading in English
SCREENS = [
    ("#sobre", "Hola, soy Carla", "Hi, I’m Carla"),
    ("#proyectos", "Invernadero autónomo", "Autonomous greenhouse"),
    ("#proyectos/aparcar", "Aparcamiento con lógica fuzzy", "Parking with fuzzy logic"),
    ("#proyectos/barco", "Gemelo digital ASV", "ASV digital twin"),
    (
        "#proyectos/discriminacion",
        "Discriminación y legislación de la IA",
        "AI discrimination and legislation",
    ),
    ("#proyectos/otros", "Otros trabajos", "Other work"),
    ("#contacto", "Contacto", "Contact"),
]
GITHUB = "https://github.com/carlarubesp"


def heading(page: Page, address: str):
    """The heading a visitor sees: on the river, only one stop is active."""
    selector = "main h1" if address == "#sobre" else ".parada.va h2"
    return page.locator(selector).first


def address_is(address: str) -> re.Pattern[str]:
    return re.compile(re.escape(address) + "$")


def find_water(page: Page, side: str) -> tuple[int, int] | None:
    """Look for a point of the river that reacts, near one edge of the screen."""
    width, height = page.viewport_size["width"], page.viewport_size["height"]
    x = 40 if side == "izq" else width - 60
    for y in range(height // 3, height - 40, 8):
        page.mouse.move(x, y)
        if page.evaluate("document.body.dataset.voy") == side:
            return x, y
    return None


def test_every_screen_opens(page: Page) -> None:
    for address, spanish, _ in SCREENS:
        page.goto(f"/{address}")
        expect(heading(page, address)).to_have_text(spanish)
        expect(heading(page, address)).to_be_visible()


def test_the_language_changes_and_is_remembered(page: Page) -> None:
    page.goto("/")
    page.get_by_role("button", name="English").click()
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", "en")
    for address, _, english in SCREENS:
        page.goto(f"/{address}")
        expect(heading(page, address)).to_have_text(english)


def test_the_english_link_opens_in_english(page: Page) -> None:
    page.goto("/en/#contacto")
    expect(heading(page, "#contacto")).to_have_text("Contact")
    page.get_by_role("button", name="Español").click()
    page.reload()
    expect(heading(page, "#contacto")).to_have_text("Contacto")


def test_clicking_the_water_moves_one_stop(page: Page) -> None:
    page.set_viewport_size({"width": 1366, "height": 768})
    page.goto("/#proyectos")
    page.wait_for_timeout(1500)  # the river stops moving
    assert find_water(page, "izq") is None, "nothing comes before the first stop"

    page.mouse.click(*find_water(page, "der"))
    expect(page).to_have_url(address_is("#proyectos/aparcar"))
    page.wait_for_timeout(1500)
    page.mouse.click(*find_water(page, "izq"))
    expect(page).to_have_url(address_is("#proyectos"))


def test_links_lead_where_they_say(page: Page) -> None:
    page.goto("/#proyectos")
    links = page.locator(".parada a[href^='https://github.com/']")
    assert links.evaluate_all("all => all.map(a => a.getAttribute('href'))") == [
        f"{GITHUB}/autonomous-greenhouse",
        f"{GITHUB}/xfuzzy-control-vehiculo",
        f"{GITHUB}/gemelo-digital-asv",
        f"{GITHUB}/eu-algorithmic-discrimination",
        f"{GITHUB}/patrimonio-digital-videojuegos",
        f"{GITHUB}/scrim-discord-bot",
        GITHUB,
        GITHUB,
    ]
    footer = page.locator(".pista")
    for name, url in [
        ("Gmail", "mailto:carlarubesp@gmail.com"),
        ("LinkedIn", "https://www.linkedin.com/in/carlarubesp/"),
        ("GitHub", GITHUB),
    ]:
        expect(footer.get_by_role("link", name=name)).to_have_attribute("href", url)


@pytest.mark.parametrize("width", [375, 1366])
def test_nothing_overflows_sideways(page: Page, width: int) -> None:
    page.set_viewport_size({"width": width, "height": 768})
    for address, *_ in SCREENS:
        page.goto(f"/{address}")
        expect(heading(page, address)).to_be_visible()
        outside = page.evaluate(
            """() => {
              const width = document.documentElement.clientWidth;
              const seen = 'header a, header button, #puntos, main img, main span,'
                + 'main :is(h1, h2, p, a, li):not(.oculto)';
              return [...document.querySelectorAll(seen)]
                .filter(e => !e.closest('[inert]') && e.checkVisibility())
                .filter(e => {
                  const { left, right } = e.getBoundingClientRect();
                  return left < -1 || right > width + 1;
                })
                .map(e => e.textContent.trim().slice(0, 40) || e.tagName);
            }"""
        )
        assert outside == [], f"outside the screen on {address}"


@pytest.mark.parametrize(
    ("language", "name", "file"),
    [
        ("es", "Ver mi CV", "cv/carla-rubio-cv-es.pdf"),
        ("en", "View my CV", "cv/carla-rubio-cv-en.pdf"),
    ],
)
def test_the_cv_opens_in_the_language_of_the_page(
    page: Page, language: str, name: str, file: str
) -> None:
    page.goto(f"/?lang={language}#contacto")
    expect(page.get_by_role("link", name=name)).to_have_attribute("href", file)
    assert page.request.get(f"/{file}").body().startswith(b"%PDF")
