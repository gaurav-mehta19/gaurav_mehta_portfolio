# gauravmehta.online

The personal site of Gaurav Mehta, a backend-focused software engineer in
Gurugram, India. It is one hand-written HTML file. There is no framework, no
bundler, no build step and no dependency to install: `index.html` carries the
markup, the stylesheet and the script, and every piece of content lives in a
separate, typed data file. Deploying it is copying the directory to a static
host. A portfolio is read once, by someone with a tab open and a shortlist to
get through; a page that is only ever going to be a page does not need a runtime
to become one.

## How it is built

Content and presentation are split. `data.js` sets `window.PORTFOLIO`, a plain
object holding the identity, the headline, the experience entries with their
metric-first impact rows, the projects, the stack topology and the counters.
`data.d.ts` declares the shape of that object, so an editor autocompletes it and
a type checker rejects a malformed entry. The inline script at the bottom of
`index.html` reads `window.PORTFOLIO` and builds the DOM from it. Nothing in
`data.js` affects styling.

Type is self-hosted. Fraunces ships as a subsetted `woff2` in `public/fonts/`,
which keeps the site's largest text off a third-party origin and lets it be
cached immutably. Behind it sits a metric-matched fallback face whose
`size-adjust` is tuned to the same advance widths, so the headline holds its
line count when the real font swaps in rather than reflowing under the reader.

Scrolling is one pass. Every scroll-driven effect — the progress bar, the nav
state, the section spine, the panel reveals — registers a job in a single
array. One passive `scroll` listener sets a flag and schedules one
`requestAnimationFrame`; that frame runs every job. Layout offsets are measured
once and cached, so the frame reads no geometry and forces no reflow.

Motion has a reduced-motion counterpart rather than an off switch. Under
`prefers-reduced-motion: reduce` the reveals resolve to their finished state,
the cursor lamp parks at a fixed position, the spine is drawn, and in-page
navigation jumps instead of smooth-scrolling. The page reaches the same place;
it just does not travel there.

Measured on 2026-09-02: 14 requests, roughly 187 KB transferred for a full load,
desktop Lighthouse between 93 and 98, first contentful paint 0.4–0.5 s.

## Editing content

Edit `data.js`. That is the only file that needs to change to update the
résumé content, the projects, the numbers or the availability line. Then run
the type check:

    npx -y typescript@5 tsc --allowJs --checkJs --noEmit --strict --target es2020 --lib es2020,dom --moduleResolution bundler --module esnext data.js

It must exit 0. There is no other test suite, and no build output to regenerate.

## Running locally

    npx serve .

Then open the printed URL. A plain static file server is enough; the page has no
API, no environment variables and no server-side rendering.

## Deploying

The site deploys to Vercel as a static directory — `vercel.json` sets the
framework to none and the output directory to the repository root, so nothing is
compiled. That file also owns every response header: the security headers, and
the caching policy, which pins HTML and `data.js` to revalidate on each request,
caches `public/` for a week, and caches the font for a year as immutable.

Two root files are served directly: `404.html`, which Vercel picks up
automatically as the not-found page, and `Gaurav_Mehta_Resume.pdf`, the résumé
the site links to, served inline rather than as a download.
