import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'path';
import { defineConfig } from 'vitest/config';

// The nxds packages resolve from source. Lime's project takes none of these.
const packageAliases = [
  {
    find: '@nxds/core/preferences',
    replacement: path.resolve(__dirname, './packages/core/src/preferences.ts'),
  },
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
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react/jsx-dev-runtime',
      '@storybook/addon-a11y/preview',
      '@storybook/react',
      '@radix-ui/react-dialog',
      '@radix-ui/react-slot',
      'class-variance-authority',
    ],
  },
  test: {
    // Use projects feature (Vitest 4)
    projects: [
      // Active pilot unit checks: core, class merging and ESLint rules.
      {
        extends: true,
        resolve: { alias: packageAliases },
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: [
            'packages/core/src/lib/*.test.ts',
            'packages/core/src/looks/**/*.test.ts',
            'packages/react/src/looks/*.test.ts',
            'packages/react/src/lib/utils.test.ts',
            'packages/eslint-plugin/__tests__/*.test.js',
            'systems/lime/**/*.test.ts',
            'systems/sodium/**/*.test.ts',
          ],
        },
      },
      // Story tests - real browser via Playwright
      {
        extends: true,
        resolve: { alias: packageAliases },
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
      // Lime's stories - its own Storybook, real browser via Playwright
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.resolve(__dirname, 'systems/lime/.storybook'),
            storybookScript:
              'pnpm --filter @nexus-next/lime storybook --no-open',
            storybookUrl: 'http://localhost:6007',
          }),
        ],
        root: path.resolve(__dirname, 'systems/lime'),
        test: {
          name: 'lime',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: [
            path.resolve(__dirname, 'systems/lime/.storybook/vitest.setup.ts'),
          ],
        },
      },
      // Sodium's stories - its own Storybook, real browser via Playwright
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.resolve(__dirname, 'systems/sodium/.storybook'),
            storybookScript:
              'pnpm --filter @nexus-next/sodium storybook --no-open',
            storybookUrl: 'http://localhost:6008',
          }),
        ],
        root: path.resolve(__dirname, 'systems/sodium'),
        test: {
          name: 'sodium',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: [
            path.resolve(
              __dirname,
              'systems/sodium/.storybook/vitest.setup.ts'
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
    // every project now collects (unit, storybook, lime, sodium), so a future 0 is a
    // real bug.
    passWithNoTests: false,
  },
});
