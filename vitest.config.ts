import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'path';
import { defineConfig } from 'vitest/config';

// The nxds packages resolve from source. System projects take none of these.
const packageAliases = [
  {
    find: /^@nxds\/core$/,
    replacement: path.resolve(__dirname, './packages/core/src/index.ts'),
  },
  {
    find: /^@\//,
    replacement: `${path.resolve(__dirname, './packages/react/src')}/`,
  },
];

export default defineConfig({
  test: {
    // Use projects feature (Vitest 4)
    projects: [
      // Unit checks: each system's color, value and style tests, plus the
      // retained core, class-merging and ESLint rule suites.
      {
        extends: true,
        resolve: { alias: packageAliases },
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: [
            'packages/core/src/lib/*.test.ts',
            'packages/react/src/lib/utils.test.ts',
            'packages/eslint-plugin/__tests__/*.test.js',
            'systems/*/**/*.test.ts',
          ],
        },
      },
      // Story tests - real browser via Playwright
      {
        extends: true,
        resolve: { alias: packageAliases },
        optimizeDeps: {
          include: [
            'react',
            'react-dom',
            'react/jsx-dev-runtime',
            '@storybook/addon-a11y/preview',
            '@storybook/react',
          ],
        },
        plugins: [
          storybookTest({
            configDir: path.resolve(__dirname, 'packages/react/.storybook'),
            // Auto-start Storybook in watch mode for debugging links
            storybookScript: 'pnpm storybook --no-open',
          }),
        ],
        root: path.resolve(__dirname, 'packages/react'),
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: [
            path.resolve(
              __dirname,
              'packages/react/.storybook/vitest.setup.ts'
            ),
          ],
        },
      },
    ],

    // Reporter configuration
    reporters: ['default'],

    // Timeout
    testTimeout: 10000,

    // Fail loudly if a project collects zero tests. A 0-collection in the
    // storybook project was silently green for months (root/path mismatch);
    // both projects now collect (unit, storybook), so a future 0 is a real bug.
    // Each design system runs its stories with its own Vitest config (see
    // scripts/system-vitest.mjs): Vitest's browser mode scans one browser
    // project's files, so each system must be the only browser project.
    passWithNoTests: false,
  },
});
