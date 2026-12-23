import {AppBar, Box, Button, Link, Toolbar, Typography} from '@mui/material';
import {useRouter} from 'next/router';
import NextLink from 'next/link';
import React from 'react';
import {SiteFamily} from '@kingdom-community/community-site-kit';
import {FAMILY_LABEL, SITE_FAMILY, THIS_SITE} from '../utils/siteFamily';
import {isActiveNavLink} from '@kingdom-community/community-site-kit';
import CodeIcon from '@mui/icons-material/Code';
import BugReportIcon from '@mui/icons-material/BugReport';
import GavelIcon from '@mui/icons-material/Gavel';
import HomeIcon from '@mui/icons-material/Home';
import {formatCopyright, LICENSE_SHORT_NAME} from '../utils/copyright';

import {
    toolbarStyle,
    bottomAppBarStyle,
    footerButtonStyle,
    flexContainerStyle
} from '../styles/styles';

// Internal routes (e.g. /legal) navigate in the same tab; off-site links open in
// a new tab with rel="noopener noreferrer", matching TopBar's NavButton.
const FooterButton: React.FC<{ href: string; icon: React.ReactNode; active?: boolean; children: React.ReactNode }> = ({
    href,
    icon,
    active = false,
    children,
}) => {
    const isExternal = href.startsWith('http');
    const button = (
        <Button
            color="inherit"
            href={href}
            // Internal routes render through next/link, so navigation is a
            // client-side transition rather than a full document reload;
            // external links stay plain anchors (they leave the app anyway).
            LinkComponent={isExternal ? undefined : NextLink}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            startIcon={icon}
            // Tells assistive technology which of these links refers to the
            // page already being read, the same cue TopBar's NavButton gives.
            aria-current={active ? 'page' : undefined}
            sx={(theme) => footerButtonStyle(theme)}
        >
            {children}
        </Button>
    );

    return button;
};

// Small and plain: useful when reporting a problem, not something to read first.
const VersionNumber: React.FC<{ version: string }> = ({version}) => (
    <Typography variant="caption" color="inherit" component="div">
        v{version}
    </Typography>
);

// Copyright holder plus the license the site is published under, with the
// license name linking to the fuller explanation on /legal.
const CopyrightNotice: React.FC = () => (
    // Full-strength white: dimmed to 85% it fell to 4.1:1 on the light-mode
    // blue bar, under WCAG AA's 4.5:1 for text this size.
    <Typography variant="body2" color="inherit" component="div" sx={{textAlign: {xs: 'center', lg: 'left'}}}>
        {formatCopyright()}
        {' · '}
        <Link component={NextLink} href="/legal" color="inherit" underline="always">
            {LICENSE_SHORT_NAME}
        </Link>
    </Typography>
);

interface BottomBarProps {
    version: string;
}

const BottomBar: React.FC<BottomBarProps> = ({version}) => {
    const {pathname} = useRouter();

    return (
        <AppBar position="static" component="footer" sx={(theme) => bottomAppBarStyle(theme)}>
            {/* Below lg the rows wrap, and left-aligned they left the
                colour-mode switch stranded under the links while the credit
                line beneath sat centred; there every row is centred instead.
                From lg up the switch keeps to the right of the row. */}
            <Toolbar sx={(theme) => ({...toolbarStyle(theme), justifyContent: {xs: 'center', lg: 'space-between'}, flexWrap: {xs: 'wrap', lg: 'nowrap'}, rowGap: 1})}>
                <Box sx={(theme) => ({...flexContainerStyle(theme), justifyContent: {xs: 'center', lg: 'flex-start'}})}>
                    <Box sx={(theme) => ({...flexContainerStyle(theme, {gap: 2}), justifyContent: 'center'})}>
                        <VersionNumber version={version}/>
                        <CopyrightNotice/>
                    </Box>

                    <Box component="nav" aria-label="Footer" sx={(theme) => ({...flexContainerStyle(theme, {gap: 1}), justifyContent: 'center'})}>
                        <FooterButton href="/" icon={<HomeIcon/>} active={isActiveNavLink(pathname, '/')}>
                            Home
                        </FooterButton>
                        <FooterButton href="/legal" icon={<GavelIcon/>} active={isActiveNavLink(pathname, '/legal')}>
                            Legal
                        </FooterButton>
                        <FooterButton
                            href="https://github.com/Preponderous-Software/preponderous-dot-org"
                            icon={<CodeIcon/>}
                        >
                            Source Code
                        </FooterButton>
                        <FooterButton
                            href="https://github.com/Preponderous-Software/preponderous-dot-org/issues/new"
                            icon={<BugReportIcon/>}
                        >
                            Report a Bug
                        </FooterButton>
                    </Box>
                </Box>

            </Toolbar>
            <SiteFamily sites={SITE_FAMILY} current={THIS_SITE} label={FAMILY_LABEL}/>
        </AppBar>
    );
}

export default BottomBar;
