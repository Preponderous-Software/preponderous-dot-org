import {AppBar, Box, Button, Drawer, IconButton, Link, List, ListItemButton, ListItemText, Toolbar, Typography, useTheme} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import {useRouter} from 'next/router';
import NextLink from 'next/link';
import React, {useContext, useState} from 'react';
import {ColorModeToggleSwitch} from './ColorModeToggleSwitch';
import {ColorModeContext} from '../utils/ColorModeContext';
import {isActiveNavLink} from '@kingdom-community/community-site-kit';

import {
    appBarStyle,
    navButtonStyle,
    brandNameStyle,
    toolbarStyle,
    toggleSwitchBoxStyle,
    flexContainerStyle,
    navDrawerPaperStyle,
    activeDrawerLinkStyle,
} from '../styles/styles';

// Id of the phone drawer's panel, for the menu button's aria-controls.
const NAV_DRAWER_ID = 'nav-drawer';

// The primary navigation, shared by the inline bar and the phone drawer.
const NAV_LINKS = [
    {href: '/', label: 'Home'},
    {href: '/projects', label: 'Projects'},
    {href: '/about', label: 'About'},
    {href: '/contact', label: 'Contact'},
    {href: 'https://github.com/Preponderous-Software', label: 'GitHub'},
];

// Internal routes navigate in the same tab; off-site links open in a new tab
// (with rel="noopener noreferrer") and carry an external-link icon so they are
// visually distinguishable from the in-site navigation they sit beside.
const NavButton: React.FC<{ href: string; active?: boolean; children: React.ReactNode }> = ({href, active = false, children}) => {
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
            endIcon={isExternal ? <OpenInNewIcon fontSize="small"/> : undefined}
            aria-current={active ? 'page' : undefined}
            sx={(theme) => ({
                ...navButtonStyle(theme),
                // "You are here": highlight the link for the current page so the
                // user can tell where they are within the site.
                ...(active && {
                    fontWeight: 'bold',
                    textDecoration: 'underline',
                    textUnderlineOffset: '6px',
                }),
            })}
        >
            {children}
        </Button>
    );

    return button;
};

const BrandName: React.FC = () => (
    // The wordmark links home — the near-universal "click the logo to return to
    // the home page" convention.
    <Link
        component={NextLink}
        href="/"
        underline="none"
        color="inherit"
        sx={(theme) => ({...brandNameStyle(theme), display: 'inline-block'})}
    >
        <Typography variant="h6" color="inherit" component="span">
            Preponderous Software
        </Typography>
    </Link>
);

// Below the `md` breakpoint the inline links wrapped onto two more rows and
// took a quarter of a phone's first screen, so there they collapse behind a
// hamburger that opens this drawer — the same pattern as dansplugins.com.
const NavDrawer: React.FC<{open: boolean; onClose: () => void; pathname: string}> = ({open, onClose, pathname}) => (
    <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        // MUI's modal Drawer traps focus like a dialog but does not say so;
        // naming the panel as one tells assistive technology what opened.
        PaperProps={{id: NAV_DRAWER_ID, role: 'dialog', 'aria-label': 'Navigation menu', sx: (theme) => navDrawerPaperStyle(theme)}}
    >
        <Box component="nav" aria-label="Primary">
            <List sx={{width: 240}} onClick={onClose}>
                {NAV_LINKS.map((link) => {
                    const isExternal = link.href.startsWith('http');
                    return isExternal ? (
                        <ListItemButton key={link.href} component="a" href={link.href} target="_blank" rel="noopener noreferrer">
                            <ListItemText primary={link.label}/>
                            <OpenInNewIcon fontSize="small"/>
                        </ListItemButton>
                    ) : (
                        <ListItemButton
                            key={link.href}
                            component={NextLink}
                            href={link.href}
                            selected={isActiveNavLink(pathname, link.href)}
                            aria-current={isActiveNavLink(pathname, link.href) ? 'page' : undefined}
                            sx={isActiveNavLink(pathname, link.href) ? activeDrawerLinkStyle : undefined}
                        >
                            <ListItemText primary={link.label}/>
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
    </Drawer>
);

const TopBar: React.FC = () => {
    const colorMode = useContext(ColorModeContext);
    const theme = useTheme();
    const {pathname} = useRouter();
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <AppBar
            position="static"
            sx={(theme) => appBarStyle(theme)}
        >
            <Toolbar sx={(theme) => toolbarStyle(theme)}>
                <Box sx={(theme) => flexContainerStyle(theme, {flexWrap: 'wrap'})}>
                    <BrandName/>

                    {/* A named landmark, matching BottomBar's "Footer" nav, so
                        assistive technology can list the site's primary
                        navigation — and so the skip link in pages/_app.tsx has
                        an actual landmark to skip past. */}
                    <Box
                        component="nav"
                        aria-label="Primary"
                        sx={(theme) => ({...flexContainerStyle(theme, {gap: 1}), display: {xs: 'none', md: 'flex'}})}
                    >
                        {NAV_LINKS.map((link) => (
                            <NavButton key={link.href} href={link.href} active={isActiveNavLink(pathname, link.href)}>
                                {link.label}
                            </NavButton>
                        ))}
                    </Box>
                </Box>

                <Box sx={(theme) => flexContainerStyle(theme, {gap: 1, flexWrap: 'nowrap'})}>
                    <Box sx={toggleSwitchBoxStyle}>
                        <ColorModeToggleSwitch
                            checked={theme.palette.mode === 'dark'}
                            onChange={colorMode.toggleColorMode}
                            // role="switch" so it is announced as an on/off control
                            // rather than a checkbox.
                            inputProps={{'aria-label': 'Toggle dark mode', role: 'switch'}}
                        />
                    </Box>
                    <IconButton
                        color="inherit"
                        aria-label="Open navigation menu"
                        aria-haspopup="dialog"
                        aria-expanded={drawerOpen}
                        // The drawer is only mounted while open, so point at
                        // it only then rather than at an id that is not there.
                        aria-controls={drawerOpen ? NAV_DRAWER_ID : undefined}
                        onClick={() => setDrawerOpen(true)}
                        sx={{display: {xs: 'inline-flex', md: 'none'}}}
                    >
                        <MenuIcon/>
                    </IconButton>
                </Box>
            </Toolbar>

            <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} pathname={pathname}/>
        </AppBar>
    );
}

export default TopBar;
