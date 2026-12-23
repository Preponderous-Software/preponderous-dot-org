// Registers @testing-library/jest-dom's custom matchers (toBeInTheDocument,
// toHaveAttribute, …) with Vitest's expect, and cleans up the rendered DOM
// between tests.
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
    cleanup();
});

// The kit's Seo asks for the current route, which Next only provides inside a
// running app. Outside one, "no route" instead of an error; a test that needs a
// route still gives its own.
vi.mock('next/router', async (importOriginal) => {
    const original = await importOriginal<typeof import('next/router')>();
    return {
        ...original,
        useRouter: () => {
            try {
                return original.useRouter();
            } catch {
                return null;
            }
        },
    };
});
