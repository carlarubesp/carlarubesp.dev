# carlarubesp.dev

My personal website, in Spanish and English. My projects are stops along a river
that runs from a mountain down to the sea, and each one has its own drawing.

![A river leaves a stepped mountain and passes a greenhouse, with a small boat on the water](site/img/share.png)

It is finished but not online yet. It will live at `carlarubesp.dev`.

## The landscape

The browser draws the whole landscape on a canvas, and some of it comes from real
data.

- The contour lines behind *About me* are the terrain around L'Aquila, Italy,
  where I spent my Erasmus year.
- The car in the parking scene repeats one of the simulations of my
  [fuzzy logic project](https://github.com/carlarubesp/xfuzzy-control-vehiculo).
- The boat that follows you down the river is the surface drone of my
  [final-year project](https://github.com/carlarubesp/gemelo-digital-asv).

You can move along the river by scrolling, dragging, clicking the water at either
side or using the arrow keys. If your system asks for less motion, the animations
stay still.

## How it is made

Plain HTML, CSS and JavaScript, with no framework and no build step: the files in
`site/` are the website. It asks nothing of other websites, so the font and the
terrain data are in this repository too.

| What | Where |
| --- | --- |
| The texts of every screen, in both languages | `site/js/texts.js` |
| River, terrain and trees | `site/js/landscape.js` |
| The drawing of each project | `site/js/scenes.js` |
| Navigation, camera and animations | `site/js/page.js` |
| Terrain heights | `site/js/relief.js` |
| My CV, one PDF per language | `site/cv/` |
| The link that opens it in English, `/en` | `site/en/index.html` |
| How Cloudflare serves it | `wrangler.jsonc` |

The comments in the code are in Spanish.

## Run it

```bash
python3 -m http.server --directory site
```

Then open <http://localhost:8000>.

## Tests

They open the site in a real browser and check what a visitor would notice: every
screen opens in both languages, the links lead where they say, and nothing
overflows on a phone. They also fail on any console error or any request to
another website. They run on GitHub for every pull request.

To run them here, with [uv](https://docs.astral.sh/uv/):

```bash
uv sync
uv run playwright install chromium-headless-shell
uv run pytest
```

## Licence

The code is under the [MIT licence](LICENSE). The texts, photographs and CV are
not: see [CREDITS.md](CREDITS.md), which also lists the font and the terrain data.
