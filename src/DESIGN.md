# The design, and how to make more of it

Every colour, size, shadow and movement on the site has a name in `src/css/tokens.css`. Open `/made.html` to see them all, live. The build redraws that page from the tokens, so it is never out of date.

## The idea

White paper, with coloured light pooling under each product. The products bring the colour. The page itself stays quiet.

## Rules

- **Type.** Inter Tight at weight 480 for text, 500 for headings. The page itself never goes bolder, and never uses uppercase labels. Newsreader Italic appears only for a few words inside a heading, twice on the whole site.
- **Three greys.** `--ink` for what you read first, `--soft` for body text and captions, `--faint` for decoration. One line can use two, never three.
- **Light.** A product sits on a pale tile, in its own five colours, with a fine grain over it so it never bands. Never put a dark gradient over a card, and never let the light follow the pointer. On Khiladipro, the light takes its colour from the screen that is showing. Its strength is set once, at the top of `src/js/light.js`: `VIVID` and `DEPTH` for every light, and `INSIDE` for the bigger panels in a case study. 
- **Shadow says what a thing is.** `--sh-phone` for phones, `--sh-window` for browser windows, `--sh-panel` for crops, `--sh-object` for the My own things cards, `--sh-sheet` for the end of a page.
- **Ground.** White is content. When the ground changes, the page has ended and something else begins. Under the home page it is the sky over Bengaluru at that minute (`SKY` in `src/js/light.js`). Under a case study it is grey, and the next one is waiting.
- **Motion.** Anything that moves uses `--sp`. Anything you press can use `--spb`. Colour and opacity use `--d-1` to `--d-3`. Everything stops for people who ask for less motion.
- **Back.** One rule: from any case study, Back goes to the portfolio, whether you came from a card, Next or a picture. So do Esc, the browser's Back and pulling down. The landing page of YouTube Summary isn't a case study, so its button names where it goes.
- **Opening things.** Whatever you press turns into what it opens. A card grows into its study (`fly()` in `src/js/q.js`). The picture at the end of a study grows into the page it shows (`grow()`). Closing a card can be turned around halfway, and both become a short fade for people who ask for less motion.
- **Things come from somewhere.** A case study grows out of its card and goes back into it. A new screen slides in the way the real app would do it. Nothing just appears.
- **Pressing.** Cards give a little under a finger or a click. Nothing tilts towards the pointer.
- **Space.** The home page is mostly room. `--edge` is its left and right edge, `--gap-sec` sits above each part, `--gap-x` and `--gap-y` go between cards, and `--gap-cap` between a card and its name. A phone takes up about 70% of its card and no more, so there is always paper around it. Everywhere else the page edge is `--pad`. Inside a card, use `--s-1` to `--s-6`.
- **Before and after.** Old screens are grey and tagged Before, so nobody mistakes them for my work.
- **Phones.** One breakpoint at 760px. Cards go to one column, or two for small ones. A heading sits above its picture, never over it. Anything that sticks while you scroll has to fit a short screen, words included. `turn` doesn't stick on a phone: its steps play by themselves, and a tap moves on.
- **Class names.** `q.css` reaches every page, so give anything new in it a name no app uses. A short one like `.pv` broke a button in two of them.
- **Films from a video.** Save its first frame as a WebP of the same name. It shows until the video plays.
- **Words.** Short sentences, no dashes, no numbers I can't back up.

## Add a case study

1. **Pictures.** Save them as WebP in `assets/site/img/`. Phones about 540 wide, browser windows about 1500.
2. **The card.** Add a line to `W` in `src/js/data.js`: id, name, year, role, title, one-line summary, and the address (`u`). Add its platform under `plat`, and its film to `F`. Each step of a film is a picture, how long it stays, where the finger taps, and how the next screen arrives: `'sheet'` slides up, `'push'` comes from the right, nothing means a cut.
3. **The light.** Add its colours to `PAL` in `src/js/light.js`: a pale ground, then five colours taken from the product. Give it a seed in `SD` in `src/js/s.js`.
4. **The story.** Add it to `D` in `src/js/study.js`, using the pieces below.
5. **The link preview.** Save a 1200 by 630 JPG as `assets/site/og/<id>.jpg`.
6. **The first glimpse.** Run `python3 src/tools/tiny.py` (needs Pillow). It makes the tiny blurred pictures that show while the real ones load.
7. **Pictures of other pages.** The CEDA studies and YouTube Summary end with a photo of a real page. If the top of one of those pages changes, retake the photos: serve the site, run `node src/tools/ends.mjs http://localhost:8901`, then `python3 src/tools/tiny.py`, then build.
8. Run `node src/build.mjs`. The page, its address, its tab icon, its list of contents and the Next links are made for you.

## Small things that are easy to miss

- **Contents.** The title at the top of a case study opens a list made from the `sc` headings, so keep those short.
- **Keys.** `?` opens the card. `C` copies the email, the arrows move between case studies, `Esc` goes back. The list is `KEYS` in `src/js/q.js`.
- **Closing on a phone.** Pull down from the top of a case study.
- **Tab icons.** Drawn by the build from each project's own colours.
- **Resume.** `/resume.html` is made from `JOBS`, `W` and `apps` in `src/js/data.js`, with a few lines of its own in `src/pages.mjs`. It must print on one sheet, on both A4 and Letter.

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
