import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // jsdom so component tests can render and query the DOM; the pure
        // util tests are environment-agnostic and pass here too.
        environment: 'jsdom',
        include: ['__tests__/**/*.test.{ts,tsx}'],
        setupFiles: ['./vitest.setup.ts'],
        // Run the shared kit through Vite like the site's own source, so a test
        // that stands in for next/head or next/router reaches the kit's use too.
        server: {deps: {inline: [/@kingdom-community\/community-site-kit/]}},
        // No test ever reports to trace: the ones that exercise reporting build
        // their own client against a stub.
        env: { USAGE_REPORTING_ENABLED: 'false' },
    },
});
