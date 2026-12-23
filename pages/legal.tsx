import type {NextPage} from 'next';
import {Box, Container, Link, List, ListItem, Typography} from '@mui/material';
import React from 'react';
import TopBar from '../components/TopBar';
import BottomBar from '../components/BottomBar';
import Seo from '../components/Seo';
import {COLOR_MODE_STORAGE_KEY} from '../utils/colorMode';
import {
    COPYRIGHT_HOLDER,
    LICENSE_NAME,
    LICENSE_SHORT_NAME,
    LICENSE_URL,
    formatCopyright,
} from '../utils/copyright';
import {pageStyle, sectionHeaderStyle, sectionDividerStyle} from '../styles/styles';
import {SitePrivacyChoices} from '../components/SiteFootfall';

// pull the displayed version from package.json so the footer stays in sync
const version = require('../package.json').version;

const REPO_URL = 'https://github.com/Preponderous-Software/preponderous-dot-org';

// Where page views go (middleware.ts). Not imported from utils/usage-reporting.ts,
// which is kept out of the browser bundle.
const TRACE_URL = 'https://trace.danielstephenson.dev';
const USAGE_REPORTING_DETAILS_URL = 'https://danielstephenson.dev/usage-reporting';

const LegalSection: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
    <Box component="section" sx={{mb: 5}}>
        <Typography variant="h5" component="h2" gutterBottom sx={(theme) => sectionHeaderStyle(theme)}>
            {title}
        </Typography>
        {children}
    </Box>
);

const Paragraph: React.FC<{children: React.ReactNode}> = ({children}) => (
    <Typography variant="body1" color="text.secondary" sx={{mb: 2}}>
        {children}
    </Typography>
);

// Third-party components this site is built on. Listed here rather than
// generated from package.json so the notice stays a deliberate, reviewed
// statement about the runtime dependencies visitors actually receive.
const THIRD_PARTY = [
    {name: 'Next.js', license: 'MIT', href: 'https://github.com/vercel/next.js/blob/canary/license.md'},
    {name: 'React', license: 'MIT', href: 'https://github.com/facebook/react/blob/main/LICENSE'},
    {name: 'Material UI', license: 'MIT', href: 'https://github.com/mui/material-ui/blob/master/LICENSE'},
    {name: 'Emotion', license: 'MIT', href: 'https://github.com/emotion-js/emotion/blob/main/LICENSE'},
    {name: 'community-site-kit', license: 'MIT', href: 'https://github.com/kingdom-community/community-site-kit'},
    {name: 'Inter', license: 'SIL Open Font', href: 'https://github.com/rsms/inter'},
    {name: 'Space Grotesk', license: 'SIL Open Font', href: 'https://github.com/floriankarsten/space-grotesk'},
];

const LegalPage: NextPage = () => (
    <Box sx={(theme) => pageStyle(theme)}>
        <Seo
            title="Legal"
            description="Licensing, copyright, and privacy information for Preponderous Software."
            path="/legal"
        />
        <TopBar/>
        <Container component="main" id="main" maxWidth="md" sx={{py: 4, flexGrow: 1}}>
            <Typography variant="h3" component="h1" gutterBottom sx={{fontWeight: 700, letterSpacing: '-0.01em'}}>
                Legal
            </Typography>
            <Paragraph>
                Licensing, copyright, and privacy information for this website and the projects
                showcased on it.
            </Paragraph>
            <Box sx={(theme) => sectionDividerStyle(theme)}/>

            <LegalSection title="License">
                <Paragraph>
                    This website and the projects published by Preponderous Software are released
                    under the {LICENSE_NAME}. It is a source-available license: the work is free to
                    use, modify, and self-host for <strong>non-commercial</strong> purposes, and
                    commercial use requires a separate license.
                </Paragraph>
                <Paragraph>
                    The canonical license text is the authoritative version — the summary above is
                    for orientation only and does not replace it.
                </Paragraph>
                <List dense disablePadding>
                    <ListItem disableGutters>
                        <Link href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
                            Full {LICENSE_SHORT_NAME} license text
                        </Link>
                    </ListItem>
                    <ListItem disableGutters>
                        <Link href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
                            License as distributed with this website
                        </Link>
                    </ListItem>
                </List>
            </LegalSection>

            <LegalSection title="Copyright">
                <Paragraph>
                    {formatCopyright()}. All rights reserved, except as granted by
                    the {LICENSE_SHORT_NAME} license.
                </Paragraph>
                <Paragraph>
                    Individual projects may carry their own notices; where a project&apos;s
                    repository states otherwise, that repository governs.
                </Paragraph>
            </LegalSection>

            <LegalSection title="Disclaimer">
                <Paragraph>
                    Preponderous Software is not a legal entity. All rights to works published under
                    this name are reserved by the copyright holder, {COPYRIGHT_HOLDER}.
                </Paragraph>
                <Paragraph>
                    The projects showcased here are provided &quot;as is&quot;, without warranty of
                    any kind, to the extent permitted by applicable law.
                </Paragraph>
            </LegalSection>

            <LegalSection title="Privacy">
                <Paragraph>
                    This website has no accounts, no advertising and no third-party trackers, and sets no
                    cookies. It keeps its own statistics about how it is used, described under{' '}
                    <Link href="#visit-statistics">Visit statistics</Link>.
                </Paragraph>
                <Paragraph>
                    When usage reporting is switched on, the server counts page views: for each page
                    it serves, that count records the page&apos;s path, the site&apos;s version and a random
                    ID for the server itself (the same for every visitor, so it says nothing about
                    you), and nothing else — no IP address, browser details, cookies, referrer, query
                    string, or identity. The count is sent from the server to{' '}
                    <Link href={TRACE_URL} target="_blank" rel="noopener noreferrer">trace</Link>;
                    no script in the browser is needed for it, and crawlers are not counted.{' '}
                    <Link href={USAGE_REPORTING_DETAILS_URL} target="_blank" rel="noopener noreferrer">
                        What is and is not sent
                    </Link>.
                </Paragraph>
                <Paragraph>
                    Two named actions are counted there too, when visit statistics are kept: filtering
                    the projects and jumping to a category. For each, trace receives the action&apos;s
                    name, the page, the site&apos;s version and the same server ID. Neither is sent for
                    a browser with Do Not Track or Global Privacy Control turned on.
                </Paragraph>
                <Paragraph>
                    Your browser stores your light/dark mode preference in local storage under the
                    key <code>{COLOR_MODE_STORAGE_KEY}</code>. If the question about recognising a
                    returning visitor is answered, the answer is stored there too and, after a yes, a
                    random ID. Clearing your browser&apos;s site data removes them.
                </Paragraph>
                <Paragraph>
                    The site&apos;s fonts (Inter and Space Grotesk) are served from this site itself,
                    so your browser does not contact Google or any other font service to load them.
                </Paragraph>
                <Paragraph>
                    Following a link away from this site — for example to GitHub — hands you over to
                    that service&apos;s own privacy policy.
                </Paragraph>
                <Box id="visit-statistics" sx={{scrollMarginTop: '80px'}}/>
                <Typography variant="h6" component="h3" gutterBottom>What is recorded</Typography>
                <Paragraph>
                    {"The pages opened and the moves between them, the host name of the site that linked here (never the full address), how long a page was on screen and how far it was scrolled (both as ranges), and whether the device is a phone, tablet or desktop."}
                </Paragraph>
                <Paragraph>
                    {"Links followed to other sites (host name only), files downloaded, and a few named actions, such as filtering the projects."}
                </Paragraph>
                <Paragraph>
                    {"Problems: a page that was not found, a script error (its type, file and line, never its message) and a slow load. For a page that was not found, only the section of the site and the page that linked there are recorded, not the address typed."}
                </Paragraph>
                <Typography variant="h6" component="h3" gutterBottom>Telling visits apart</Typography>
                <Paragraph>
                    {"To group one browser’s pages over a day, the server makes codes from the IP address and browser details, to tell visits apart and to limit floods. The codes are held in memory only, are thrown away at midnight UTC and are never written down; what is recorded is a random number. The address and browser details are not stored in these statistics."}
                </Paragraph>
                <Typography variant="h6" component="h3" gutterBottom>Recognising a returning visitor</Typography>
                <Paragraph>
                    {"A lasting ID is used only if Yes is pressed when the site asks. It is random, is kept in this browser for up to 12 months from that yes, and is sent with the statistics. Saying No is just as easy, and is remembered. Changing a Yes to No stops the ID being used at once, and deletes it from this browser as soon as the site has confirmed the request to forget it. It is removed from the reports and from the private copy within about a day. The server’s own daily files keep it until they are deleted, after at most 60 days."}
                </Paragraph>
                <SitePrivacyChoices/>
                <Typography variant="h6" component="h3" gutterBottom>Do Not Track</Typography>
                <Paragraph>
                    {"With Do Not Track or Global Privacy Control turned on, nothing is sent for these statistics, except a request to forget an earlier yes, and no question is asked."}
                </Paragraph>
                <Typography variant="h6" component="h3" gutterBottom>Never in these statistics</Typography>
                <Paragraph>
                    {"IP addresses, browser identification strings, usernames, account IDs, email addresses, query strings, anything typed into the site and error messages are not kept in these statistics."}
                </Paragraph>
                <Typography variant="h6" component="h3" gutterBottom>Where it is kept, and for how long</Typography>
                <Paragraph>
                    {"Records are held on the site’s own server for 60 days. A private copy is kept off that server for 12 months. Totals, which hold no visit or browser number, are kept for good."}
                </Paragraph>
                <Typography variant="h6" component="h3" gutterBottom>The web server’s own log</Typography>
                <Paragraph>
                    {"The web server in front of this site also keeps a technical log of requests: the time, the page or file asked for, and the answer. It holds no visitor addresses and no browser details. It is separate from these statistics and is used to run and protect the server."}
                </Paragraph>
            </LegalSection>

            <LegalSection title="Third-Party Software">
                <Paragraph>
                    This website is built with open-source components, each under its own license:
                </Paragraph>
                <List dense disablePadding>
                    {THIRD_PARTY.map(({name, license, href}) => (
                        <ListItem disableGutters key={name}>
                            <Typography variant="body2" color="text.secondary">
                                <Link href={href} target="_blank" rel="noopener noreferrer">
                                    {name}
                                </Link>
                                {` — ${license} License`}
                            </Typography>
                        </ListItem>
                    ))}
                </List>
            </LegalSection>

            <LegalSection title="Questions">
                <Paragraph>
                    For licensing questions, or to report something on this page that looks wrong,
                    open an issue on the{' '}
                    <Link href={`${REPO_URL}/issues/new`} target="_blank" rel="noopener noreferrer">
                        website repository
                    </Link>
                    .
                </Paragraph>
            </LegalSection>
        </Container>
        <BottomBar version={version}/>
    </Box>
);

export default LegalPage;
