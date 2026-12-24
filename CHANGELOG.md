# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

## [0.6.1] – 2026-12-24

### Added

- A content security policy, in report-only form: it lists what a page may load and blocks nothing yet. No reports are sent.

## [0.6.0] – 2026-12-23

### Added

- The site keeps its own visit statistics (footfall): no cookies, no third party, and a lasting browser ID only after a yes. The privacy text says what is and is not recorded.

### Changed

- The page metadata, colour-mode switch, skip link and more of the shared styles come from community-site-kit instead of local copies. Nothing changes on the page. (#104)

## [0.5.0] – 2026-12-22

### Changed

- The footer links the sister sites (Portfolio, Arcade, Preponderous, Dan's Plugins, Dan's Server Hosting, Kingdom: First Era and Viridian Gulf) with the current one marked, shows the version small and muted, and no longer repeats the dark-mode switch.

## [0.4.1] – 2026-12-05

### Added

- **Tally** in the Libraries list: a dependency-free Java library for running votes and elections, extracted from the Democracy plugin, with a `Ballot` glyph and the *Small projects & early work* tier.

## [0.4.0] – 2026-11-27

### Added

- **Ponderosa and streetkit are listed**: Ponderosa, the walkable 3D map of Fort Collins, under Simulations, and streetkit, the open-data town toolkit it is built on, under Libraries, each with a preview still from Ponderosa's README renders (`public/previews/<id>/`, with `PROVENANCE.json`). A `LocationCity` glyph is added for Ponderosa.

### Changed

- **The Daniel Stephenson card links the live site only.** Its GitHub link pointed at a private repository, so visitors got a 404. `githubLink` is now optional in `projects.json`: a project without one shows only "Visit Site" on its card and details, and `/usage` links its website instead.
- **Project tile colours are darker.** The teal, cyan, amber and orange tiles had white glyphs at 2.1–3.6:1 contrast; they now reach at least 4.5:1 (`#0b7285`, `#b35900`, `#c2410c`, `#087f5b`), checked by a test.
- **The top bar fits one row at 320px.** Below 360px the wordmark is a step smaller and the bar's side padding a little narrower, so the wordmark, colour-mode switch and menu button no longer wrap onto two rows on the narrowest phones.
- **Faster first load.** The fonts (Inter, Space Grotesk) are self-hosted under `public/fonts/` with `@font-face` in `styles/globals.css`, preloaded from `pages/_document.tsx`, and carry their SIL Open Font License text alongside. The Google Fonts stylesheet that Next inlined also pulled a 139 KiB `.woff` copy of Inter on every visit; without it a mobile Lighthouse run of `/` transfers 317 KiB instead of 456 KiB and its Largest Contentful Paint drops from about 2.8 s to 0.8 s. Visitors' browsers no longer contact Google to load the fonts, and `/legal` and `USER_GUIDE.md` say so. Files under `public/` are now cached by browsers (`next.config.js`): `/fonts/` for a year as immutable (a new font version gets a new file name), previews, icons and the favicons for a day with a week of stale-while-revalidate, since they are replaced in place. A `browserslist` in `package.json` targets current evergreen browsers (Chrome/Edge/Firefox 111, Safari 16.4), so less of the site's own code is down-levelled (about 9 KB smaller before compression). Before/after numbers: `docs/screenshots/speed/lighthouse-before-after.png`.

### Fixed

- Accessibility follow-ups, in both colour modes (before/after: `docs/screenshots/a11y-2/`). In the phone menu drawer, a keyboard-focused link now shows a ring in the drawer's text colour, drawn inside the row (the site's primary ring was blue on the blue light-mode panel, and in dark mode the panel's edge clipped it to two lines), and the current page is bold and underlined as in the top bar, where before only a tint marked it, invisible on the light-mode panel. The footer's danielstephenson.dev links are underlined, since they are the same colour as the sentence around them and nothing else set them apart. The preview clip's pause button no longer carries `aria-pressed` beside a name that already changes ("Pause the clip" / "Play the clip"), which screen readers read as "Play the clip, pressed". If the browser throws when asked for the reduced-motion setting, a preview now keeps its still instead of playing the clip, as its code comment always said (`components/ProjectPreview.tsx`).

## [0.3.9] – 2026-11-25

### Added

- A theme colour for light and dark mode (`<meta name="theme-color">` in `pages/_document.tsx`), matching the top bar, so a phone's address bar takes on the site's colours.
- The home page carries schema.org structured data (JSON-LD): an `Organization` (name, address, logo, GitHub organization) and the `WebSite` it publishes, built by `utils/structuredData.ts` from facts the site already states.
- **Eight more projects are listed**, so every public Preponderous project is on the site: the games Casework, Coastline, Forward Two, Frozen Star and Tangle, the developer tools darkroom and Museum, and the Roam website. Each links its repository and, where it is live, the page to play or use it. Five new glyphs (`Kayaking`, `Loop`, `Museum`, `PhotoCamera`, `RocketLaunch`) are added to `utils/projectGlyphs.ts` for them, matching danielstephenson.dev's symbols for the same projects. Casework, Coastline, Frozen Star, Museum, Tangle and the Roam website also get a preview still, a screenshot of the live build under `public/previews/<id>/` with its `PROVENANCE.json`. `pages/data/releases.json` is refreshed, which also moves several existing projects' release counts up to date.

### Changed

- **Project links and names are brought up to date.** GitHub links for Apex, Beyond Nations, Ophidian, Roam and Viron now use each repository's current name instead of relying on GitHub's rename redirects, and Apex and Beyond Nations are titled by their current names ("Apex", "Beyond Nations"). Apex, Beyond Nations, Ophidian and env-lib-cpp now link to their live browser builds on danielstephenson.dev's arcade. The descriptions of Beyond Nations, Roam and Viron now match their READMEs: Beyond Nations runs on the Strata engine and in the browser, Roam is about gathering, farming and building, and Viron is a REST spatial simulation service.
- **Phone layout.** On a touch screen (a coarse pointer) buttons, icon buttons and the sort toggle are at least 44px tall, and clickable chips (the home page's filters, the `/projects` category links) are 36px with an invisible hit area reaching 44px; a mouse keeps the compact sizes (`pages/_app.tsx`). The top bar's wordmark is a step smaller below the `sm` breakpoint, so the wordmark, the colour-mode switch and the menu button fit one row on a 360px phone instead of wrapping onto two. Below `lg`, where the footer does not fit one row, its rows are centred, so the colour-mode switch no longer sits stranded under the links. A project card's technology and status chips wrap onto a second line instead of being cut off at the card edge (on `/projects`, the status chip of usd-asset-gate and usd-synth-data was hidden at 1280px).

### Fixed

- The colour-mode switch is a 44px-tall tap area on a touch screen (it was 34px with a 32px input), and it looks the same: the thumb and track stay centred, and a mouse keeps the 62×34 switch (`components/ColorModeToggleSwitch.tsx`, mirroring dansplugins.com#618).
- In a project's details (the hover panel and the phone's bottom sheet), a status chip that wraps under a long technology chip is no longer indented by the spacing meant for its neighbour: the chip row spaces with CSS `gap` (`useFlexGap`).
- On a phone, the top bar no longer jumps from two rows to one when the web fonts finish loading. Inter and Space Grotesk now fall back to metric-matched stand-ins (`Inter Fallback`, `Space Grotesk Fallback` in `styles/globals.css`: local Arial or Liberation Sans resized to each font's measurements, as next/font would generate), named in the theme's font stacks in `utils/fonts.ts`. Lighthouse's mobile Cumulative Layout Shift on `/` and `/projects` drops from 0.32 to 0.
- The shared 404/500 error page is marked `noindex`, so a search engine that follows a broken link no longer indexes the error under that URL.
- Accessibility (WCAG 2.2 AA) in both colour modes. Every keyboard-focused button, icon button, chip and catalogue control now shows a 2px focus ring (the primary colour on page surfaces, the bar's text colour in the top and bottom bars); the colour-mode switch had no visible focus at all. Text on filled surfaces now reaches 4.5:1: dark-mode contained buttons (Visit Site, GitHub, Browse Projects, Back to home) switch to dark text, and the light-mode Maintenance chip likewise. The footer's copyright line and danielstephenson.dev links are no longer dimmed below 4.5:1 on the light-mode blue bar. The colour-mode switch is announced as a switch rather than a checkbox, the phone menu button says it opens (and, while open, controls) a dialog and the drawer is named "Navigation menu", with its text kept light on the dark-mode drawer, and the home page's tagline is a paragraph instead of an out-of-order `h6`.
- The home page's heading outline starts with its `h1`. The icon grid comes first on the page, so the `h1` ("Preponderous Software") is now a visually hidden heading at the top of `<main>`, ahead of the grid's `h2`s, and the Blurb's matching title further down becomes an `h2` with the same look.

## [0.3.8] – 2026-11-24

### Removed

- **Patchwork** is no longer listed: its repository has been archived. Its project card and release entry are gone, `/usage` no longer has a row for it, and the `ViewQuilt` glyph, which only Patchwork used, is dropped from `utils/projectGlyphs.ts` (#203).

## [0.3.7] – 2026-11-19

### Fixed

- Usage reporting stays off once it is turned off. `USAGE_REPORTING_ENABLED` now keeps page-view reporting on only when unset or an on-value (`true`, `on`, `yes`, `1`); any other value, such as empty, `disabled` or a typo, turns it off, where only `false`, `0`, `no` and `off` did before. The vendored trace client (`utils/trace-client.ts`) moves from 0.4.1 to 0.5.0, which does the same for `TRACE_USAGE_REPORTING` (anything but empty or an on-value is off) and `DO_NOT_TRACK` (anything but empty, `0`, `false`, `off` or `no` is off), and treats an environment it cannot read as an opt-out.

## [0.3.6] – 2026-11-18

### Added

- Test coverage for `pages/api/usage.ts`, the endpoint the home grid asks for trace's figures, which had no spec of its own while its sibling `/api/version` did: the usage map is answered with 200 for `GET` and `HEAD`, an empty map is still a 200, the answer carries `Cache-Control: public, max-age=60`, and any other method gets a 405 with `Allow: GET, HEAD` without trace being asked.
- An advisory **visual diff** on every pull request (`.github/workflows/visual-diff.yml`, community-site-kit's `tools/visual-diff`, RFC 0038): the base and head are built and served, the pages listed in `visual-diff.json` (`/`, `/about`, `/projects`, `/contact` and `/legal`) are shot at desktop and phone width in light and dark, and changed shots are listed in the job summary without failing the check (#192). `/usage` is left out, because its live trace figures would differ on every run. `__tests__/visualDiff.test.ts` fails when a page under `pages/` is neither shot nor deliberately left out.

### Changed

- `scripts/refresh-releases.mjs` keeps its counting rules in `scripts/release-facts.mjs` (drafts and the rolling `dev` prerelease are not releases; the latest stable tag is the first non-prerelease), so `__tests__/release-facts.test.ts` can cover them without calling GitHub. What the script writes is unchanged.
- The `Dockerfile` installs dependencies from copies of `package.json` and `package-lock.json` whose root `version` is set to `0.0.0`, then copies the real manifests in before `npm run build`. A version-only change, such as a release or `-SNAPSHOT` bump, no longer invalidates the cached `npm ci` layer, so the production host skips a full dependency install when no dependency changed (#188).

### Fixed

- `USER_GUIDE.md`'s examples of the home grid's filter count and the `/projects` category links no longer quote real totals ("of 36 projects", "Games (14)"), which had gone stale again when the catalogue grew to 37 projects and 15 games; they show placeholders instead, so a new project no longer makes them wrong.
- `CHANGELOG.md` has a section for each release from 0.2.0 to 0.3.5. Every entry had stayed under *Unreleased* because the release PRs bump only `package.json`. Each entry is now filed under the first tag that contains the change it describes, with its wording unchanged. 0.3.2 has no entries.

## [0.3.5] – 2026-11-07

### Added

- **Second Helping** in the Games list: a walkable 3D harvest fair on the Strata engine that teaches ranked choice voting, played at [second-helping.play.danielstephenson.dev](https://second-helping.play.danielstephenson.dev).

### Fixed

- `CONFIG.md`'s environment-variable table now has rows for `TRACE_USAGE_REPORTING` and `DO_NOT_TRACK`, which the server reads but the guide's count of five left out, and no longer states a count. The README now says what the startup log line reports: the kind of switch that turned reporting off, and nothing when the key is simply unset. It also says that `.dockerignore` keeps out the Markdown docs, since `docs/images/` stays in the build context.
- The privacy copy now matches what the site does. `/about` no longer says the site has "no analytics", which contradicted the page-view counting `/legal` discloses; `/legal` now says that the fonts are fetched from Google Fonts on every page, so Google receives the visitor's IP address and browser details; and its Third-Party Software list gains community-site-kit, Inter and Space Grotesk. `USER_GUIDE.md` is updated to match (#183).

## [0.3.4] – 2026-11-04

### Added

- Test coverage for the `/usage` page and its wording: `getServerSideProps` (a row per reporting project in page order, trace being down, and props Next.js can serialize), the sentence saying how the list is ordered, *No use reported yet* as distinct from having no figures, when a row draws its sparkline, and `TraceAttribution`, which had no spec of its own and was only checked through the page, without its link's `target` and `rel`. `utils/usageDisplay.ts` gains `startsCount` directly, an unparseable `lastSeen`, `rankUsage`'s tie-breaks and its leaving the input unsorted, `percentLabel` either side of *<1%*, and `versionShares` at exactly five versions, with zero-count versions, with tied counts and with no install figure for a version.

## [0.3.3] – 2026-10-31

### Added

- **Cauldron** in the Games list: a cozy Halloween potion-brewing game on the Strata engine (follow a recipe card, drop ingredients into the cauldron and stir; mistakes turn out silly), played at [cauldron.play.danielstephenson.dev](https://cauldron.play.danielstephenson.dev), with a `Fireplace` glyph and the *Small projects & early work* tier.
- **Haunted Hayride** in the Games list: a gentle Halloween game on the Strata engine (ride a hay wagon through a night-time cornfield and catch friendly spooks with a flashlight), played at [haunted-hayride.play.danielstephenson.dev](https://haunted-hayride.play.danielstephenson.dev), with a `Yard` glyph and the *Small projects & early work* tier.
- **Ghost Lights** in the Games list: a Halloween game on the Strata engine (lead lost ghosts home across a foggy marsh by lantern light), played at [ghost-lights.play.danielstephenson.dev](https://ghost-lights.play.danielstephenson.dev), with a `WbTwilight` glyph and the *Small projects & early work* tier.
- **Belfry Bats** in the Games list: a small Halloween game on the Strata engine (guide a flock of bats home to the bell tower before dawn), playable at belfry-bats.play.danielstephenson.dev.
- **Pumpkin** in the project grid: a jack-o'-lantern carving toy on the Strata engine (freehand cuts and face stamps, a candle-lit dark mode, share links and a porch of pumpkins), played at [pumpkin.play.danielstephenson.dev](https://pumpkin.play.danielstephenson.dev), with a `ContentCut` glyph and the *Active and growing* tier.

## [0.3.2] – 2026-10-29

No entries were recorded for this release. It carried #166 (documentation) and #168 (README screenshots, and the rolling `dev` prerelease no longer counted as a release; no project changed tier).

## [0.3.1] – 2026-10-28

### Added

- 18 Preponderous-Software projects that were missing from the site are listed: acsf-usd-env, asn1-viz, Atman, Familiar, Kindling, Orrery, Playtester, replay-player, roam-usd, Sisyphus, steading, Strata, usd-asset-gate, usd-recorder, usd-synth-data, usd-web, viron-strata and viron-usd. Each uses the wording, technology, category and glyph it has on danielstephenson.dev, and `utils/projectGlyphs.ts` gains the 16 Material icons they name (#162).

### Removed

- FishE, Overwinter, Tidewater and `tak` are taken off the site, with their trace mappings, their `pages/data/releases.json` entries and FishE's preview files. They are Stephenson-Software projects, already listed on danielstephenson.dev; preponderous.org keeps to Preponderous-Software projects plus its two sister-site links (#163).

## [0.3.0] – 2026-10-28

### Added

- **Project tiers on the home page:** the grid is split into *Most complete*, *Active and growing*, and *Small projects & early work*, so the most complete projects come first. A project's tier is the optional `tier` field in `pages/data/projects.json` (set on the games, matching danielstephenson.dev/play), otherwise derived from its status and its release count in `pages/data/releases.json`, which `scripts/refresh-releases.mjs` refreshes from GitHub (`utils/projectTiers.ts`). Search, filters and sort still span every tier; a sort orders projects within each tier. community-site-kit is pinned to `d5945ac` for its `TieredCatalogueGrid`.

## [0.2.6] – 2026-10-28

### Added

- **A 3D link-preview card:** `public/og-image.png` is now planets on their orbits, rendered in 3D with [Strata](https://github.com/Preponderous-Software/strata), with the name, tagline and address over it, in place of the flat "P" card. `components/Seo.tsx` also emits `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt` and `twitter:image:alt`. The card is drawn from `og-card/card.json` by community-site-kit's `tools/og-card` and is pre-rendered, so nothing 3D runs on the site.

## [0.2.5] – 2026-10-24

### Added

- **FishE's places in 3D:** FishE's details carry a preview of the five location stills the game now shows above each place's menu, rendered from its own scene files by Strata's [strata-golden](https://github.com/Preponderous-Software/strata/tree/main/tools/strata-golden), with a link to play it in the browser.

## [0.2.4] – 2026-10-24

### Added

- **3D previews in the project details:** Beyond Nations and Microbiome show replay clips drawn by [replay-player](https://github.com/Preponderous-Software/replay-player), env-lib-cpp its meadow drawn by its own Strata demo, the Artificial Consciousness Simulation Framework its Echo run drawn by acsf-usd-env's viewer, and Viron a live environment drawn by viron-strata. Each is a muted 16:10 loop that loads only when the details open (the still alone for a visitor who asks for reduced motion), with a pause button, a credit for the tool and, where there is one, a link to the interactive version on danielstephenson.dev. Documented as the `preview` field in `CONFIG.md`.
- Test coverage for `UsageLine` and `ProjectDetails`, the details a home-grid tile reveals: which usage figure leads (active installs, otherwise when the project was last used), the caption beneath it per project kind, when the line is left out (no public use yet, the clock not yet read, a project that does not report to trace), the status and technology chips, and how the Visit Site and GitHub actions are ranked.
- Test coverage for `utils/useNow.ts` (null in the server render, the visitor's clock once mounted, read once rather than on every render) and `utils/projectGlyphs.ts` (the Material icons it maps, and `glyphFor` returning nothing for a missing, empty, unknown or wrongly-cased name), two utilities that had no spec of their own.
- Test coverage for `pagePath` and `isBot`, the two helpers `utils/page-view-policy.ts` takes from the vendored `utils/trace-client.ts`: the path a page view records (full URLs, query strings and fragments, slashes, the 200-character cut, unparseable and non-string input) and which user agents count as bots (blank ones, crawlers, link previews, headless browsers and HTTP libraries, but not ordinary desktop and phone browsers, in any case).
- Test coverage for `projectFacets` and `projectSortOptions` in `utils/projects.ts`, the home page's search-and-filter configuration, which had only been exercised through the page against the live project list: each facet's value for a project (category and status, or none when unset; technology split on ` / ` and trimmed, but not on a bare `/`), the order of the facets and sort options, and the *By category* sort's case-insensitive category order, title tie-break and treatment of an uncategorised project as "Other".
- Test coverage for `traceBaseUrl` and `parseSummary` in `utils/traceUsage.ts`, which had only been exercised through `getUsageSummary` and the fetch tests, plus the rest of `parseProgramUsage`'s rules: the default trace server when `TRACE_PUBLIC_URL` is empty and every trailing slash stripped from one that is set; the summary's non-array and malformed rows rejected, and an unusable `lastSeen` kept as null; a per-program payload's omitted `lastSeen`, window and version fields filled in, undocumented fields dropped, and an unparseable date, a non-string version or day, a non-object row or a non-finite count rejected. `activeInstallsLabel` in `utils/usageDisplay.ts` gains its singular, plural and thousands-separator cases.

### Changed

- `USER_GUIDE.md` now covers the footer's **Source Code** link and its danielstephenson.dev and browser-arcade links, which had shipped undocumented, and the README's description names the tools and websites the site showcases alongside its games, simulations and libraries.

### Fixed

- `glyphFor` in `utils/projectGlyphs.ts` now only answers the names mapped in `PROJECT_GLYPHS`, so a `glyph` that happens to name an inherited object property (`constructor`, `toString`, …) falls back to the project's initial, as `CONFIG.md` describes, instead of being rendered as the icon (#143).

## [0.2.3] – 2026-10-16

### Added

- Test coverage for `StartsSparkline`, the 30-day line on `/usage`: its accessible summary and visible labels per project kind, the plotted path's scaling and height, labels turned off as `/usage` draws it, and edge cases (an empty window, a window of zeros, a single day, an unparseable day).

## [0.2.2] – 2026-10-13

### Added

- Test coverage for `utils/relativeTime.ts` (the "3 days ago" wording behind the usage line, including its rounding at unit boundaries, future timestamps and unparseable input) and `utils/projectColors.ts` (the title-hashed avatar colour and the case-insensitive status-chip colour), the two pure utilities that had no spec of their own.

### Fixed

- The docs now cover the project usage figures: `USER_GUIDE.md` describes the usage line in a project's details and the `/usage` page it links to; `CONFIG.md` counts all five optional environment variables (it said three) and lists `/usage` among the sitemap's routes; and the README no longer calls the site a static showcase with no back end, naming the server-side parts that run inside the Next.js server instead.

## [0.2.1] – 2026-10-07

### Changed

- The usage-reporting "Details"/"how it works" links (legal page, `/usage`, the README and code comments) now point at https://danielstephenson.dev/usage-reporting, a public page, instead of a link into a private repository that answered 404.

## [0.2.0] – 2026-10-04

### Added

- `GET /version.json` answers `{"version": "<version>"}` with the `version` field of `package.json` as it stood when the site was built (`pages/api/version.ts`, bundled at build time and reached through a rewrite in `next.config.js`), sent with `Cache-Control: no-store`, so a deploy can be verified by the version it reports. It needs no login and is outside the page-view middleware's matcher.
- **Project usage from trace:** each reporting project's details on the home grid (hover panel and phone bottom sheet alike) carry one usage line — "Last used 2 days ago", then "23 launches in the last 30 days, reported by trace" — and a new `/usage` page lists the 7 reporting projects, ranked by active installs, then by how recently they were used, never by raw starts. Figures come from trace's public endpoints (`utils/traceUsage.ts`: server side only, 3 s timeout, 10-minute cache including misses, last good answer kept through an outage) and reach the static home page through `GET /api/usage`. A game's starts are worded as launches, anything else's as starts (`utils/traceNames.ts`); "active installs" appears only once trace counts distinct installs (`utils/usageDisplay.ts`). Barony, Viron, the websites and the libraries are not mapped. The same files as danielstephenson.dev's, ported from dansplugins.com (Dans-Plugins/dansplugins-dot-com#353).
- The footer carries a small "More by Daniel Stephenson → danielstephenson.dev" backlink, as dansplugins.com's does, plus a "Play his games in your browser" link to the browser-game arcade at [danielstephenson.dev/play](https://danielstephenson.dev/play).
- The home page's project grid has a folded **Search & filter** panel: free-text search over each project's name, description, category, technology and status; filter chips for category, technology (split on ` / `) and status; an *A–Z* (default) or *By category* sort; a "Showing N of M projects" count while filtering; and a **Clear filters** way back from an empty result (#118).
- On touch screens, tapping a project on the home grid opens its details in a bottom sheet rather than the hover panel, closed by its button, the backdrop or Escape, with focus returned to the tile. Below the `md` breakpoint the top bar's links fold behind a menu button that opens a drawer (#114).
- `/projects` has a row of category jump links with counts (e.g. **Games (9)**) under its heading; the 404 page gains a **Browse projects** button and the 500 page a **Report the problem** button (#115).
- Projects can name their own artwork (`icon`) or a Material symbol (`glyph`) in `pages/data/projects.json`, and every showcased project now has one or the other; the initial is only a last fallback. Both fields are documented in `CONFIG.md` (#113, #116).
- `Games` gains FishE, Tidewater and Overwinter, the text games built on `tak`, each with a live link to its in-browser build on danielstephenson.dev, and `Libraries` gains `tak` itself.
- Page views are reported to [trace](https://trace.danielstephenson.dev) as the program
  `preponderous-dot-org`: one `page-view` event per HTML page served, tagged with the path and the site version
  only, sent server-side from `middleware.ts` (trace decision 0002). Crawlers, monitors,
  prefetches, assets and 404s are skipped; nothing about the visitor is sent. The key is read from
  `USAGE_REPORTING_KEY` only, and reporting is off without it, with `USAGE_REPORTING_ENABLED=false`,
  `TRACE_USAGE_REPORTING=off` or `DO_NOT_TRACK=1`. The client is `trace-client.ts` 0.1.0 vendored
  unmodified from `Stephenson-Software/trace-client-js`.
- `public/robots.txt` and `public/sitemap.xml`, listing every indexable route so search engines can discover all of them, documented in `CONFIG.md` (#83).
- Test coverage for `ColorModeToggleSwitch`, the last component without a test file, including a guard that the `public/colormode/*.svg` icons its styles reference still exist (#94).
- Test coverage for `pages/_document.tsx`, pinning down the parts that would regress silently: the color-mode bootstrap script stays inline, render-blocking, and ahead of the page content; the icon links keep pointing at the assets shipped under `public/`; and the document keeps declaring `lang="en"` (#90).

### Changed

- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js` 0.4.1 (tag `0.4.1`, commit 0bb9eb7). Its doc comment's usage-reporting link now points at the public https://danielstephenson.dev/usage-reporting instead of a private repository; apart from the version string, nothing else in the client changed, so what a page view sends is unchanged.
- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js` 0.4.0 (tag `0.4.0`, commit 1b4d0fb). Every page view now carries a random installation ID for the server as the tag `install`, so trace can count installations rather than events: `TRACE_INSTALL_ID` when set, otherwise the client's `installIdFile` option pointed at `$XDG_DATA_HOME/preponderous-dot-org/trace-install-id` (or `~/.local/share/...`). The report runs in the Edge runtime, which has no `node:fs`, so without `TRACE_INSTALL_ID` the ID lasts for the server process. The opt-outs stop it: a disabled client never makes, reads or writes one. `next build` now prints the client's expected "Node.js API is used (process.getBuiltinModule)" Edge warning; the client guards the call.
- The home page now opens with every project as a captioned icon, its details shown in a panel on hover, focus or click; the introduction and *Get involved* cards move below the grid, and **Browse Projects** goes to `/projects`. `/projects` keeps its categorized cards (#113, #114). The grid and its search and filters come from `@kingdom-community/community-site-kit`, shared with dansplugins.com and danielstephenson.dev (#118).
- The *Get involved* cards now lead somewhere distinct: **Contribute** opens every open issue across the organization, **Explore the Code** its repository list, and **Source Available** the license on `/legal` (#115).
- Next.js is upgraded from 12.2.2 to 14.2.35 (React 18.3.1, TypeScript 5.4), raising the minimum Node.js version to 18.17 (`engines` in `package.json`) (#117). `README.md`, `CONTRIBUTING.md`, `CONFIG.md` and `USER_GUIDE.md` are brought up to date with this and the home-page changes above.
- `utils/trace-client.ts` is re-vendored from trace-client-js 0.3.0, which tags every event with the program version itself; what a `page-view` sends (`page` and `version`) is unchanged (#119).
- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js`
  0.2.0 (tag `0.2.0`, commit 69b494b), which checks `TRACE_USAGE_REPORTING` / `DO_NOT_TRACK` itself
  and exposes `disabledReason`. `utils/usage-reporting.ts` now uses the client's
  `TraceClient.environmentOptsOut` for that check instead of its own copy, and hands the client the
  same two values explicitly so it never falls back to `process.env`; the switches, their order and
  the logged reasons are unchanged.
- The Privacy section of `/legal` now discloses page-view reporting: what the server records (path
  and site version), what it does not, that it is sent server-side to trace with no script in the
  browser, and a link to trace's details. It previously described the colour preference as the
  only data involved; `USER_GUIDE.md` is updated to match (#108).
- The project-card grid shown on the home page and on `/projects` is now a single `ProjectGrid` component rather than a copy in each page, so a field added to a project card is wired up once and appears on both pages instead of having to be threaded through two identical call sites. What renders is unchanged (#101).
- `README.md` now has a Development section, mirroring `dansplugins-dot-com`'s, covering every way the repository can be run: the hot-reloading dev server, the production build under Docker Compose (`compose.yaml`/`Dockerfile`), and the dev container under `.devcontainer/` — the latter two had shipped since #40 without being documented. `CONTRIBUTING.md` points at it.

### Fixed

- The home page no longer scrolls sideways on a 390px phone: the hero title's fixed 3.75rem size rendered "Preponderous" wider than the content column, so it steps down to 2.5rem on xs. Project cards take a minimum rather than a fixed height, so a card whose title wraps (Artificial Consciousness Simulation Framework at 1280px) grows with its row instead of clipping its GitHub button.
- `README.md` and `CONFIG.md` now list every value `USAGE_REPORTING_ENABLED` accepts to turn reporting off (`false`, `0`, `no`, `off`), not just `false`; `CONTRIBUTING.md` now asks contributors to run `npm run build` as well as lint and tests, matching the three steps CI runs on every pull request.
- `.gitignore` now excludes `.env*.local` as well as `.env`, so the `.env.local` file that `CONFIG.md` has always described as "excluded from version control" actually is.
- The site's hover and focus animations now honour the operating system's "reduce motion" setting: the lift on navigation buttons and project cards, the zoom on the color-mode toggle and version badge, and the transitions MUI supplies of its own are all suppressed for visitors who have asked for less motion. The hover colour and shadow changes are kept, so the feedback those effects give is unchanged (#99).
- Switching the color mode now updates `<html data-color-mode>` and its `color-scheme` as well as the theme, so the document background, the scrollbars, and the overscroll area follow the switch instead of staying on the mode the page was loaded with until the next reload (#96).
- The footer's **Home** and **Legal** links now carry `aria-current="page"` when they point at the page being viewed, matching the top bar, so a screen reader announces which of them leads nowhere new (#97).
- Each project card's **GitHub** and **Visit Site** buttons are now named after their project for assistive technology, so a page of cards no longer presents a dozen links called only "GitHub"; the **GitHub** button also carries the external-link icon the rest of the site uses for off-site links. The visible button text is unchanged (#92).
- Category sections on `/projects` now derive their heading id from a slug of the category name, so a category containing a space (or punctuation) keeps its accessible name instead of pointing `aria-labelledby` at ids that do not exist (#93).
- The top bar's link group is now a named `navigation` landmark ("Primary"), matching the footer's, so assistive technology can list the site's primary navigation and the skip link has a landmark to skip past (#89).
- The color-mode bootstrap script no longer stamps `dark` on every visitor whose browser blocks site data: the stored-choice and `prefers-color-scheme` lookups are now guarded separately, so a light-preferring visitor with blocked storage gets a light page instead of MUI's light theme on a permanently dark background (#82).

## [0.2.0-SNAPSHOT-8-8-2026] – 2026-08-08

### Changed
- preponderous-dot-org is now developed AI-first. Day-to-day feature work, grooming, review and maintenance run through AI agents working directly against this repository, with the maintainers setting direction and approving what lands. The version bump marks that change in how the project is built — it is not a break in behaviour, configuration or stored data, and existing installations can upgrade in place. Released as `0.2.0-SNAPSHOT-8-8-2026`: the AI-first line has not yet been verified in live operation, and the dated snapshot designation stays until it has.

The site has been redesigned from Spring Boot + Thymeleaf to Next.js + React + MUI, mirroring [dansplugins-dot-com](https://github.com/Dans-Plugins/dansplugins-dot-com) (epic #31, static first pass).

### Added

- Next.js + React + Material UI + Emotion project scaffold, alongside the existing app (#32).
- Shared layout chrome: `TopBar` and `BottomBar`, with an accessible "skip to main content" link (#33).
- Top-bar navigation cues: a brand wordmark linking home, an active-page ("you are here") indicator carrying `aria-current="page"`, and an external-link icon on off-site links (#33).
- Persisted light/dark color-mode toggle that follows the OS preference until the visitor chooses (#34).
- Home page with a data-driven project showcase: `ProjectCard`, intro `Blurb`, and a grid seeded from `pages/data/projects.json` (#35).
- `Seo` component emitting title, description, and Open Graph / Twitter card metadata (#36).
- Friendly themed `404` and `500` error pages within the standard chrome (#37).
- GitHub Actions CI: lint, test, and build on pull requests and `main` (#27, #53).
- Documentation set: `README`, `CONFIG.md`, `USER_GUIDE.md`, `CONTRIBUTING.md`, and this changelog (#39).
- Component-render test coverage for `ProjectCard` and `Blurb` using React Testing Library + jsdom (#38), extended to the shared chrome — `TopBar`, `BottomBar`, `Seo`, and `ErrorPage` (#58) — to the color-mode wiring in `_app` (#62), and to the home page's card ordering and `#projects` anchor (#64).
- Node-based `Dockerfile`, `compose.yaml`, and dev container; CI switched to npm (#40).
- `/legal` page covering the license, copyright, disclaimer, privacy (what is stored on the visitor's device), and third-party component notices (#21).
- Footer copyright notice with a license link, plus **Home** and **Legal** navigation links; the copyright year is baked in at build time via `NEXT_PUBLIC_BUILD_YEAR` (#20).
- Optional `websiteLink` field on a project, rendered as a **Visit Site** button beside the project card's GitHub button, and documented in `CONFIG.md` (#51, #56).
- Live-site links for Barony, Roam, and microbiome, plus project cards for the sibling sites [danielstephenson.dev](https://danielstephenson.dev) and [dansplugins.com](https://dansplugins.com) (#51, #54).
- A favicon: an SVG "P" mark in the brand blue that follows the OS light/dark preference (#67).
- A PNG favicon and apple-touch-icon fallback (rendered from the SVG mark) so Safari and "Add to Home Screen" no longer show a placeholder (#69).
- `Seo` now emits a canonical `<link>`, `og:url`, and an `og:image`/`twitter:image` (with `twitter:card` upgraded to `summary_large_image`), documented in `CONFIG.md` (#65).
- `/about` page covering the mission, values, and who runs Preponderous Software, and `/contact` page covering how to reach out (report a bug, or a project's own repository); both linked from the top navigation bar (#18, #19).
- `/projects` page listing every showcased project grouped by category, plus an optional `status` chip (e.g. `Active`, `Maintenance`) on `ProjectCard`; both driven by new optional `category`/`status` fields on `pages/data/projects.json` entries, documented in `CONFIG.md` (#17).
- Test coverage for the `404`/`500` error pages and `BottomBar`'s color-mode toggle (#79).
- A project card for Artificial-Consciousness-Simulation-Framework, including its `category`/`status` fields (#80, #81).

### Changed

- The site now describes its projects as "source-available" rather than "open source", both in the home-page blurb and in the default page description (#49).
- The home page's **Contribute** and **Explore the Code** cards are now real links rather than clickable panels, so they support open-in-new-tab, middle-click, and "copy link address", and they carry the same external-link icon as the site's other off-site links (#66).

### Fixed

- The light/dark toggle no longer stops working in browsers that block site data: reading and writing the saved preference is now guarded, so the mode still switches when it cannot be persisted (#61).
- Internal navigation (Home, brand wordmark, footer **Home**/**Legal**, error page "Back to home") now does a client-side route transition via `next/link` instead of a full document reload (#71).
- The heading outline is now contiguous on every page: the **Projects** section, "Get involved", and each card title use the correct heading level, and each error page's `<h1>` is its human-readable title rather than the status code (#72).
- Light-mode visitors no longer see a dark theme flash before hydration: a blocking script resolves the color mode before first paint and stamps it onto `<html data-color-mode>`, which `styles/globals.css` uses to paint the right background immediately (#73).
- `LICENSE`'s copyright range is now open-ended (`2022–present`) instead of a fixed end year, so it no longer drifts behind the footer/`/legal` page's build-time-computed range (#84).

### Removed

- The legacy Spring Boot + Thymeleaf application (`src/`, Gradle build, and wrapper) — the site is now served entirely by the Next.js app (#40).
