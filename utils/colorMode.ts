import {
    colorModeBootstrapScript,
    readStoredColorMode as kitReadStoredColorMode,
    storeColorMode as kitStoreColorMode,
    type ColorMode,
} from '@kingdom-community/community-site-kit';

/**
 * The colour-mode helpers are community-site-kit's (#104), given this site's
 * storage key. The kit took over the fixes first made here: an unreachable
 * localStorage never throws (#73), and the script that runs before the first
 * paint follows the operating system when storage is blocked (#82).
 */
export {applyColorModeToDocument, resolveInitialColorMode, type ColorMode} from '@kingdom-community/community-site-kit';

export const COLOR_MODE_STORAGE_KEY = 'preponderous-color-mode';

export const readStoredColorMode = (): string | null =>
    kitReadStoredColorMode(COLOR_MODE_STORAGE_KEY);

export const storeColorMode = (mode: ColorMode): void =>
    kitStoreColorMode(mode, COLOR_MODE_STORAGE_KEY);

/**
 * Run by pages/_document.tsx before the body is parsed, so the page is painted
 * in the visitor's own mode from the start.
 */
export const COLOR_MODE_BOOTSTRAP_SCRIPT = colorModeBootstrapScript({storageKey: COLOR_MODE_STORAGE_KEY});
