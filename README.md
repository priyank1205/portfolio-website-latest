# Priyank Agarwal, portfolio

Live at https://priyank.design (GitHub Pages, from the `master` branch).

Plain HTML, CSS and JavaScript with no dependencies.

## Change something

1. Edit the files in `src/`.
   - `src/js/data.js`: project names, years, one-line summaries and the product films
   - `src/js/study.js`: the shared case study layout and client work
   - `src/apps/`: individual demos and styles for My own things. The `apps` list in `src/js/data.js` sets their grid and Next order. PortWatch and WizBar share the utility files.
   - `src/js/about.js`: the rabbit hole and the four small games
   - `src/body.html`: the home page text
   - `src/pages.mjs`: the resume and the How this site is made page
   - `src/css/tokens.css`: every colour, size, shadow and movement
   - `src/css/`: the rest of the styles
2. Run `node src/build.mjs`. It writes `index.html`, `resume.html`, `made.html`, the case study pages in `projects/`, the tab icons in `assets/icon/`, and the scripts in `assets/site/`.
3. Run `node src/check-seo.mjs` to verify the sitemap, metadata and readable project content. The build generates `sitemap.xml` from the public projects.
4. Commit both the source and the built files, then push to `master`.

How the design works, and how to add a case study, is in `src/DESIGN.md`. Open `/made.html` to see the tokens.

Pictures live in `assets/site/img/` as WebP. The build reads their sizes, so nothing jumps while a page loads. After adding pictures, run `python3 src/tools/tiny.py` (needs Pillow) to make their blurred previews in `src/tiny.json`.

## Look at it locally

```sh
python3 -m http.server 4173
# open http://localhost:4173
```

## What loads when

The home page needs one HTML file, two fonts, one script and the pictures near the top of the screen. Case studies, the About games and the sound engine load once the page is quiet. Direct visits to a case study skip homepage downloads. The browser preloads the opening artwork, then fetches and decodes screenshots ahead of the viewport. A small background queue prioritizes visible slides over hidden alternatives and respects the browser’s Save-Data preference.

On GitHub Pages, `404.html` forwards old About and KhiladiPro redesign links. The build serves the current Mega Poker study at its retired long-form address too. It updates the address bar without a second request and keeps only the current URL in the sitemap.
