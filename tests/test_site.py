"""What the approved design does, seen from the outside, as a visitor would."""

import re

import pytest
from playwright.sync_api import Page, expect

# address, tab it belongs to, heading in Spanish, heading in English
SCREENS = [
    ("#sobre", 0, "Hola, soy Carla", "Hi, I’m Carla"),
    ("#proyectos", 1, "Invernadero autónomo", "Autonomous greenhouse"),
    (
        "#proyectos/aparcar",
        1,
        "Aparcamiento con lógica fuzzy",
        "Parking with fuzzy logic",
    ),
    ("#proyectos/barco", 1, "Gemelo digital ASV", "ASV digital twin"),
    (
        "#proyectos/discriminacion",
        1,
        "Discriminación y legislación de la IA",
        "AI discrimination and legislation",
    ),
    ("#proyectos/otros", 1, "Otros trabajos", "Other work"),
    ("#contacto", 2, "Contacto", "Contact"),
]
STOPS = [address for address, *_ in SCREENS[1:]]
TABS = {
    "es": ["Sobre mí", "Proyectos", "Contacto"],
    "en": ["About me", "Projects", "Contact"],
}
SIZES = [(375, 812), (823, 937), (1366, 768), (1920, 1000)]
GITHUB = "https://github.com/carlarubesp"
LINKEDIN = "https://www.linkedin.com/in/carlarubesp/"
MAIL = "mailto:carlarubesp@gmail.com"


def open_screen(page: Page, address: str, language: str = "es") -> None:
    page.goto(f"/{address}")
    if language == "en":
        page.get_by_role("button", name="English").click()
    expect(page.locator("html")).to_have_attribute("lang", language)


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


def settle(page: Page) -> None:
    """Wait for the river to stop moving between two stops."""
    page.wait_for_timeout(1500)


def test_opens_on_about_me(page: Page) -> None:
    page.goto("/")
    expect(heading(page, "#sobre")).to_have_text("Hola, soy Carla")


@pytest.mark.parametrize("language", ["es", "en"])
@pytest.mark.parametrize(
    ("address", "tab", "spanish", "english"), SCREENS, ids=[s[0] for s in SCREENS]
)
def test_every_screen_shows_its_heading_and_tab(
    page: Page, address: str, tab: int, spanish: str, english: str, language: str
) -> None:
    open_screen(page, address, language)
    expected = spanish if language == "es" else english
    expect(heading(page, address)).to_have_text(expected)
    expect(heading(page, address)).to_be_visible()
    expect(page.locator("#pestanas a")).to_have_text(TABS[language])
    expect(page.locator("#pestanas a[aria-current]")).to_have_text(TABS[language][tab])


def test_tabs_lead_to_their_screen(page: Page) -> None:
    page.goto("/")
    for name, address in [("Proyectos", "#proyectos"), ("Contacto", "#contacto")]:
        page.locator("#pestanas").get_by_role("link", name=name).click()
        expect(page).to_have_url(address_is(address))
        expect(heading(page, address)).to_be_visible()


def test_the_list_on_the_left_leads_to_each_project(page: Page) -> None:
    open_screen(page, "#proyectos")
    links = page.locator("#puntos a")
    expect(links).to_have_count(5)
    for i, address in enumerate(STOPS[:5]):
        links.nth(i).click()
        expect(page).to_have_url(address_is(address))
        expect(page.locator("#puntos a[aria-current]")).to_have_count(1)
        expect(links.nth(i)).to_have_attribute("aria-current", "true")


def test_clicking_the_water_moves_one_stop(page: Page) -> None:
    page.set_viewport_size({"width": 1366, "height": 768})
    open_screen(page, STOPS[0])
    settle(page)
    assert find_water(page, "izq") is None, "nothing comes before the first stop"

    page.mouse.click(*find_water(page, "der"))
    expect(page).to_have_url(address_is(STOPS[1]))
    settle(page)
    page.mouse.click(*find_water(page, "izq"))
    expect(page).to_have_url(address_is(STOPS[0]))


def test_nothing_comes_after_the_last_stop(page: Page) -> None:
    page.set_viewport_size({"width": 1366, "height": 768})
    open_screen(page, STOPS[-1])
    settle(page)
    assert find_water(page, "der") is None
    assert find_water(page, "izq") is not None


def test_arrow_keys_move_one_stop(page: Page) -> None:
    open_screen(page, STOPS[0])
    page.keyboard.press("ArrowRight")
    expect(page).to_have_url(address_is(STOPS[1]))
    page.keyboard.press("ArrowLeft")
    expect(page).to_have_url(address_is(STOPS[0]))


def test_scrolling_down_follows_the_river(page: Page) -> None:
    open_screen(page, STOPS[0])
    page.evaluate("scrollTo(0, document.documentElement.scrollHeight)")
    expect(page).to_have_url(address_is(STOPS[-1]))


def test_the_language_is_remembered(page: Page) -> None:
    open_screen(page, "#sobre", "en")
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", "en")
    expect(heading(page, "#sobre")).to_have_text("Hi, I’m Carla")
    page.get_by_role("button", name="Español").click()
    expect(heading(page, "#sobre")).to_have_text("Hola, soy Carla")


@pytest.mark.parametrize("language", ["es", "en"])
@pytest.mark.parametrize("size", SIZES, ids=lambda s: f"{s[0]}x{s[1]}")
def test_nothing_overflows_sideways(
    page: Page, size: tuple[int, int], language: str
) -> None:
    page.set_viewport_size({"width": size[0], "height": size[1]})
    open_screen(page, "#sobre", language)
    for address, *_ in SCREENS:
        page.evaluate("address => { location.hash = address }", address)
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
        assert page.evaluate(
            "document.documentElement.scrollWidth"
            " <= document.documentElement.clientWidth"
        ), f"{address} scrolls sideways"


def test_on_a_phone_the_list_slides_to_its_last_entry(page: Page) -> None:
    page.set_viewport_size({"width": 375, "height": 812})
    open_screen(page, "#sobre")
    last = page.locator("#puntos a").last
    expect(last).not_to_be_in_viewport()
    page.locator("#puntos").hover()
    page.mouse.wheel(1000, 0)
    expect(last).to_be_in_viewport(ratio=1)


def test_contact_links(page: Page) -> None:
    open_screen(page, "#contacto")
    contact = page.locator(".parada.va")
    mail = contact.get_by_role("link", name="carlarubesp@gmail.com")
    expect(mail).to_have_attribute("href", MAIL)
    links = contact.get_by_role("link", name="carlarubesp", exact=True)
    expect(links.nth(0)).to_have_attribute("href", LINKEDIN)
    expect(links.nth(1)).to_have_attribute("href", GITHUB)


@pytest.mark.parametrize("address", ["#sobre", "#proyectos"])
def test_footer_links(page: Page, address: str) -> None:
    open_screen(page, address)
    footer = page.locator(".pie" if address == "#sobre" else ".pista")
    for name, url in [("Gmail", MAIL), ("LinkedIn", LINKEDIN), ("GitHub", GITHUB)]:
        expect(footer.get_by_role("link", name=name)).to_have_attribute("href", url)


def test_each_project_links_to_its_repository(page: Page) -> None:
    open_screen(page, "#proyectos")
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
    assert links.evaluate_all(
        "all => all.every(a => a.target === '_blank' && a.rel === 'noopener')"
    )


def test_with_reduced_motion_all_the_text_is_there_at_once(page: Page) -> None:
    page.emulate_media(reduced_motion="reduce")
    open_screen(page, "#sobre")
    expect(page.locator("main .calla")).to_have_count(0)
    expect(page.locator("main .llega")).to_have_count(0)
