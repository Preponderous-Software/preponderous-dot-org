import {createSeo} from '@kingdom-community/community-site-kit';
import React from 'react';

// Shared per-page document metadata: title, description, canonical URL, and
// Open Graph / Twitter card tags so browser tabs, search engines, and shared
// links (Discord, social) all show meaningful information. Render once near
// the top of each page.
export const SITE_NAME = 'Preponderous Software';
export const DEFAULT_DESCRIPTION =
    'Free, source-available games and assets — built in the open and free to use.';

// Injected at build time by next.config.js, same as NEXT_PUBLIC_BUILD_YEAR; the
// fallback here only matters under Vitest, which does not load next.config.js.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://preponderous.org';
// The share card: public/og-image.png, a 1200x630 PNG drawn from
// og-card/card.json (planets on their orbits rendered with Strata, the name over
// it; see og-card/README.md). OG_IMAGE_ALT is the card spec's alt text, word for
// word; __tests__/Seo.test.tsx fails if the two drift apart.
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
    'A star lighting its planets on traced orbits under a field of stars, rendered in 3D with Strata. ' +
    'Over it: the name Preponderous Software, the tagline “Free, source-available games and assets”, and ' +
    'the address preponderous.org.';

interface SeoProps {
    // Page-specific title; the site name is appended automatically. Omit on the
    // home page to use the site name alone.
    title?: string;
    description?: string;
    // This page's canonical path (e.g. "/legal"). Omit for pages with no single
    // canonical URL, such as the shared 404/500 error page, which then skip the
    // canonical link and og:url tag rather than pointing at a URL of their own.
    path?: string;
    // Keeps the page out of search results (<meta name="robots"
    // content="noindex">). Set by the shared 404/500 error page, which is
    // served at whatever URL failed and so must never be indexed under it.
    noindex?: boolean;
    // schema.org structured data, emitted as one application/ld+json script.
    // Build it with utils/structuredData.ts, which also serializes it safely.
    jsonLd?: string;
}

// community-site-kit's metadata tags (#104), with this site's name and card.
const KitSeo = createSeo({
    siteName: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    baseUrl: SITE_URL,
    socialImage: OG_IMAGE_PATH,
    socialImageWidth: OG_IMAGE_WIDTH,
    socialImageHeight: OG_IMAGE_HEIGHT,
    socialImageAlt: OG_IMAGE_ALT,
});

// A page that gives no path (the error pages) gets no canonical address; the kit
// would otherwise use the current one.
const Seo: React.FC<SeoProps> = ({title, description, path, noindex, jsonLd}) => (
    <KitSeo title={title} description={description} path={path ?? null}>
        {noindex && <meta name="robots" content="noindex"/>}
        <meta property="og:image:type" content="image/png"/>
        {jsonLd && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd}}/>
        )}
    </KitSeo>
);

export default Seo;
