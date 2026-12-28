# The design, and how to make more of it

Every colour, size, shadow and movement on the site has a name in `src/css/tokens.css`. Open `src/styles.html` in a browser to see them all. The build redraws that page from the tokens, so it is never out of date.

## The idea

White paper, with coloured light pooling under each product. The products bring the colour. The page itself stays quiet.

## Rules

- **Type.** Inter Tight at weight 480 for text, 500 for headings. The page itself never goes bolder, and never uses uppercase labels. Newsreader Italic appears only for a few words inside a heading, twice on the whole site.
- **Three greys.** `--ink` for what you read first, `--soft` for body text and captions, `--faint` for decoration. One line can use two, never three.
- **Light.** A product sits on a pale tile, in its own five colours. Never put a dark gradient over a card, and never let the light follow the pointer.
- **Shadow says what a thing is.** `--sh-phone` for phones, `--sh-window` for browser windows, `--sh-panel` for crops, `--sh-object` for the My own things cards, `--sh-sheet` for the end of a page.
- **Ground.** White is content. When the ground turns grey, the page has ended and something else begins: the footer, or the next case study.
- **Motion.** Anything that moves uses `--sp`. Anything you press can use `--spb`. Colour and opacity use `--d-1` to `--d-3`. Everything stops for people who ask for less motion.
- **Space.** `--pad` at the page edge, `--gap-x` and `--gap-y` between cards. Inside a card, use `--s-1` to `--s-6`.
- **Before and after.** Old screens are grey and tagged Before, so nobody mistakes them for my work.
- **Phones.** One breakpoint at 760px. Cards go to one column, or two for small ones.
- **Words.** Short sentences, no dashes, no numbers I can't back up.

## Add a case study

1. **Pictures.** Save them as WebP in `assets/site/img/`. Phones about 540 wide, browser windows about 1500.
2. **The card.** Add a line to `W` in `src/js/data.js`: id, name, year, role, title, one-line summary, and the address (`u`). Add its platform under `plat`, and its film to `F`.
3. **The light.** Add its colours to `PAL` in `src/js/light.js`: a pale ground, then five colours taken from the product. Give it a seed in `SD` in `src/js/s.js`.
4. **The story.** Add it to `D` in `src/js/study.js`, using the pieces below.
5. **The link preview.** Save a 1200 by 630 JPG as `assets/site/og/<id>.jpg`.
6. Run `node src/build.mjs`. The page, its address and the Next links are made for you.

## The pieces of a case study

All of them live at the top of `src/js/study.js`.

| Piece | Use it for |
|---|---|
| `sc` | A heading and a paragraph or two |
| `phones` | Two or three phones side by side |
| `said` | One line set large, next to one screen |
| `trio` | Three phones, each with a label |
| `steps` | A sequence that plays by itself, or on click |
| `strip` | A long row of screens that moves sideways as you scroll |
| `turn` | One window whose screen changes as you scroll |
| `room` | Several states of one phone, changing as you scroll |
| `ba` | A before and after slider, with a small table under it |
| `flip` | A switch between two screens |
| `win` | One browser window under a line of text |
| `bits` | Small crops of details |
| `share` | One picture made for social posts |
| `cards` | Every state of one component |
| `model` | A small table |
| `saw` | What I saw, next to what I proposed |
| `agn` | What I'd do differently now |

Don't use the same piece twice in a row, and use at most three that move with scroll in one study.
