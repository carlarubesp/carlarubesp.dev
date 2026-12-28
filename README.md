# carlarubesp.dev

My personal website: who I am and what I have built, told as stops along a river
that runs from the mountains to the sea. It is in Spanish and English.

The site is plain HTML, CSS and JavaScript, with no framework and no build step.
The landscape is drawn on a canvas, and the background of the *About me* page is
the real terrain around L'Aquila, Italy, where I spent my Erasmus year.

## Status

Work in progress. The design is finished; the texts, the photograph and the
publication are still to come.

## Where things are

| What | Where |
| --- | --- |
| The texts of every screen, in both languages | `site/js/texts.js` |
| My CV, one PDF per language | `site/cv/` |
| River, terrain and trees | `site/js/landscape.js` |
| The drawing of each project | `site/js/scenes.js` |
| Navigation, camera and animations | `site/js/page.js` |
| Terrain heights | `site/js/relief.js` |
| The link that opens it in English, `/en` | `site/en/index.html` |
| How Cloudflare serves it | `wrangler.jsonc` |

To see it, run `python3 -m http.server --directory site` and open
<http://localhost:8000>. The tests in `tests/` run on GitHub for every pull
request.

## Licence

The code is under the [MIT licence](LICENSE). The texts, photographs and CV are
not: see [CREDITS.md](CREDITS.md), which also lists the font and the terrain data.
