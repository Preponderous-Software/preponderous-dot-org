# Configuration Guide

This document describes the configuration options for the Preponderous Software website.

## Environment Variables

The site requires **no environment variables** to build or run. The optional ones below are read by the server at runtime only: all but the last control [usage reporting](README.md#usage-reporting) of the site's own page views, and the last, `TRACE_PUBLIC_URL`, sets where the projects' usage figures are read from:

| Variable | Default | Purpose |
|---|---|---|
| `USAGE_REPORTING_KEY` | unset — nothing is reported | The [trace](https://trace.danielstephenson.dev) write key for the `preponderous-dot-org` program. Read by `middleware.ts` only: never inlined into the browser bundle and never committed; keep it in the deployment's environment. |
| `USAGE_REPORTING_ENABLED` | `true` | Set to `false` to stop reporting page views even when a key is set. Unset, or `true`, `on`, `yes` or `1` (case and surrounding space do not matter), leaves reporting on; **any other value**, empty included (`false`, `0`, `no`, `off`, `disabled`, a typo), turns it off. `TRACE_USAGE_REPORTING=off` and `DO_NOT_TRACK=1` do the same and win over it. |
| `TRACE_USAGE_REPORTING` | unset — no effect | Set to `off` to stop reporting page views even when a key is set; any value but empty, `true`, `on`, `yes` or `1` (case and surrounding space do not matter) does the same. Shared by every program that reports to trace. |
| `DO_NOT_TRACK` | unset — no effect | Set to `1` to stop reporting page views even when a key is set; any value but empty, `0`, `false`, `off` or `no` (case and surrounding space do not matter) does the same. See [consoledonottrack.com](https://consoledonottrack.com). |
| `USAGE_REPORTING_ENDPOINT` | `https://trace.danielstephenson.dev` | The trace server page views are sent to. |
| `TRACE_INSTALL_ID` | unset — a random ID per server process | The installation ID every page view carries as the tag `install`, so trace can count installations rather than events. Unset, the trace client is pointed at `$XDG_DATA_HOME/preponderous-dot-org/trace-install-id` (or `$HOME/.local/share/...`), but the report runs in the Edge runtime, which has no file system, so the client makes a random ID that lasts until the server restarts. Set it to keep one ID across restarts and redeploys. Ignored when reporting is off. |
| `TRACE_PUBLIC_URL` | `https://trace.danielstephenson.dev` | The trace server project usage is read from, server side, for `/usage` and `/api/usage` (the home grid's usage lines) — `utils/traceUsage.ts`. Only trace's public, unauthenticated endpoints are read, so no key is needed; point it at a local stub to try the pages against made-up figures. When trace can't be reached, or has no figures for a project, the usage line is left out and `/usage` says the figures are unavailable; no page fails. |

Which project reports to trace as which program, and whether its starts are worded as launches or starts, is the map in `utils/traceNames.ts`, keyed by the `id` in `pages/data/projects.json` (a test fails if a key is not a project).

A new page under `pages/` must also be added to `PAGE_ROUTES` in [`utils/page-view-policy.ts`](utils/page-view-policy.ts) to be counted; a test fails until it is.

If other configurable values are added in the future, create a `.env.local` file in the project root (it is excluded from version control) and document the variables here.

One value is injected automatically by `next.config.js` and does not need to be set by hand:

| Variable | Set by | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BUILD_YEAR` | `next.config.js`, at build time | The year the site was built, used for the copyright range in the footer and on `/legal`. Baked in at build time so the pre-rendered HTML and the client hydration pass always agree; reading the clock during render would disagree across a New Year boundary. If it is ever missing, `utils/copyright.ts` falls back to the current year. |
| `NEXT_PUBLIC_SITE_URL` | `next.config.js`, at build time | The site's canonical origin (`https://preponderous.org`), used by `components/Seo.tsx` to build the `<link rel="canonical">`/`og:url` links and the absolute `og:image`/`twitter:image` URLs. If it is ever missing (e.g. under Vitest, which does not load `next.config.js`), `Seo.tsx` falls back to the same value. |

## Project Showcase Data

The list of projects shown on the home page and the `/projects` page is data-driven, not hard-coded. It lives in:

```
pages/data/projects.json
```

The file contains a single `projects` array. Each entry supports these fields:

| Field | Required | Description |
|---|---|---|
| `id` | yes | Unique identifier for the project (used as the React key). Use a URL-safe slug. |
| `title` | yes | Project name shown on the card. |
| `description` | yes | Short description. Clamped to three lines on the card. |
| `githubLink` | yes | URL to the project's source repository (opens in a new tab). |
| `technology` | yes | Primary language/technology, shown as a chip (e.g. `Python`, `Java`, `C++`). |
| `websiteLink` | no | URL to a live/hosted version of the project. When set, the card shows a "Visit Site" button as its primary action, opening in a new tab. |
| `category` | no | Grouping shown as a section heading on the `/projects` page (e.g. `Games`, `Simulations`, `Libraries`, `Developer Tools`, `Tools`, `Websites`). Entries with no `category` are filed under "Other" (see `groupProjectsByCategory` in `utils/projects.ts`); they still appear on the home page either way. |
| `status` | no | Maintenance state shown as a colour-coded chip on the card (e.g. `Active`, `Maintenance`). Any other value renders as a plain outlined chip. Omit it to show no status chip. |
| `icon` | no | Path under `public/` to the project's own artwork (e.g. `/icons/roam.png`), shown as its icon on the home grid and on its `/projects` card. Takes precedence over `glyph`. |
| `glyph` | no | Name of a Material icon (e.g. `Castle`, `Terminal`) drawn on the project's title colour when it has no `icon`. Only the names mapped in `PROJECT_GLYPHS` in `utils/projectGlyphs.ts` are available; add a new one there first. A project with neither field, or with a name missing from that map, shows its initial instead (see `components/ProjectIcon.tsx`). |
| `preview` | no | A 3D preview at the top of the project's details on the home grid (hover panel and phone bottom sheet alike): `{"poster": "/previews/<id>/poster.jpg", "clip": {"webm": "/previews/<id>/clip.webm", "mp4": "/previews/<id>/clip.mp4"}, "alt": "what it shows", "madeWith": {"name": "replay-player", "url": "https://github.com/..."}, "more": "https://...", "moreLabel": "Play the replay in 3D"}`. The 16:10 still loads only when the details open; the muted looping clip plays in its place unless the visitor asks for reduced motion, with a pause button. `clip` is optional: a preview with only a `poster` shows the still alone, with no pause button. `madeWith` credits the tool that drew it; `more` is an optional further link. Files live in `public/previews/<id>/` with a `PROVENANCE.json` (source repo, commit, tool, commands); `__tests__/ProjectPreview.test.tsx` holds them to 16:10, poster ≤ 100 KB, WebM ≤ 320 KB, MP4 ≤ 420 KB. |
| `tier` | no | The home-page tier the project is listed under: `complete` (*Most complete*), `growing` (*Active and growing*) or `small` (*Small projects & early work*). When set, it wins over the derived tier; the games carry the tier they have on [danielstephenson.dev/play](https://danielstephenson.dev/play). Without it, the tier is derived from `status` and the project's entry in `pages/data/releases.json`: `Maintenance` or no releases is `small`, otherwise 3 or more releases is `complete` and fewer is `growing` (see `utils/projectTiers.ts`). |

Entries may be listed in any order. The home page shows every project as an icon, grouped into tiers (most complete first; see `tier` above) and sorted alphabetically by title within each tier by default, with search, filter chips (category, technology and status), and an optional *By category* sort (see `projectFacets` and `projectSortOptions` in `utils/projects.ts`). Search, filters and sort span every tier; a sort orders projects within each tier. A `technology` value such as `TypeScript / Next.js` is split on ` / `, so each part is its own filter chip. `/projects` groups the same data by `category`, each category's projects sorted alphabetically within it.

`pages/data/releases.json` maps a project `id` to `{"releases": <count of published releases>, "latestStable": "<tag>" | null}`. It is written by `node scripts/refresh-releases.mjs`, which reads each project's releases from GitHub with the `gh` CLI. Drafts and the rolling `dev` prerelease are not counted, and `latestStable` is the newest release that is not a prerelease (`scripts/release-facts.mjs`). Run it by hand when releases have moved. A project missing from it counts as never released.

**Example entry:**

```json
{
  "id": "roam",
  "title": "Roam",
  "description": "Explore a procedurally-generated 2D world and interact with your surroundings.",
  "githubLink": "https://github.com/Preponderous-Software/Roam",
  "technology": "Python",
  "websiteLink": "https://roam.preponderous.org",
  "category": "Games",
  "status": "Active"
}
```

To add, remove, or edit a showcased project, change this file — no code changes are required.

## Icon and Open Graph Image Assets

The site's "P" mark is authored once, as `public/favicon.svg`, and rendered as
three PNG fallbacks for surfaces that can't use an SVG icon:

| File | Size | Used by |
|---|---|---|
| `public/favicon.png` | 32×32 | Safari, which ignores the SVG `<link rel="icon">` and falls back to a raster icon (`pages/_document.tsx`). |
| `public/apple-touch-icon.png` | 180×180 | iOS "Add to Home Screen" and Safari's tab/bookmark icon. |
| `public/og-image.png` | 1200×630 | `og:image`/`twitter:image` in `components/Seo.tsx`, shown by link unfurlers (Discord, social) that don't render SVG. |

`og-image.png` is not drawn from the favicon. It is a picture of planets on their orbits, rendered in 3D with [Strata](https://github.com/Preponderous-Software/strata), with the name, tagline and address over it. It is drawn from `og-card/card.json` by community-site-kit's `tools/og-card`, and [`og-card/README.md`](og-card/README.md) says how to redraw it. `OG_IMAGE_ALT` in `components/Seo.tsx` must match the spec's `alt`, and a test checks that it does.

The two icons use the light-theme blue (`#4263eb`) unconditionally — a static PNG
can't follow `prefers-color-scheme` the way the SVG does. If `favicon.svg`'s
mark ever changes, regenerate these with an SVG rasterizer (e.g. `sharp`,
`resvg`, or ImageMagick); there is no rasterization step in this repo's own
build.

## Crawler Files

Two static files under `public/` tell search engines what to crawl and index:

| File | Purpose |
|---|---|
| `public/robots.txt` | Allows every crawler the whole site and points at the sitemap's absolute URL. |
| `public/sitemap.xml` | Lists every indexable route (`/`, `/about`, `/contact`, `/legal`, `/projects`, `/usage`) as an absolute URL, matching the canonical links `components/Seo.tsx` emits. The shared `404`/`500` error pages are deliberately excluded — they have no canonical URL of their own, and `components/ErrorPage.tsx` marks them `noindex`. |

Both are hand-written and hard-code the origin, because a file served straight
out of `public/` is not templated at build time and so cannot read
`NEXT_PUBLIC_SITE_URL`. `__tests__/sitemap.test.ts` is the guard against that
duplication drifting: it fails if the sitemap's routes stop matching the pages
under `pages/`, or if either file's origin stops matching `next.config.js`. When
adding a page, add it to `public/sitemap.xml` in the same change.

## next.config.js

Additional Next.js configuration lives in `next.config.js` in the project root. Refer to the [Next.js documentation](https://nextjs.org/docs/api-reference/next.config.js/introduction) for all available options.

## Visit records (footfall)

`FOOTFALL_DIR` (server, read at run time): the folder visit records are written to. Unset, nothing is recorded and
no question is asked. See the README.
