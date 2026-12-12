import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'node:path';

import { storybookPort } from './systems.mjs';

/**
 * Vitest config for one design system's stories. Each system runs this from its
 * own `vitest.config.ts`, so it is the only browser project in the run.
 */
export function systemVitestConfig(systemDir) {
  const system = path.basename(systemDir);
  return {
    plugins: [
      storybookTest({
        configDir: path.join(systemDir, '.storybook'),
        storybookScript: `pnpm --filter @nexus-next/${system} storybook --no-open`,
        storybookUrl: `http://localhost:${storybookPort(system)}`,
      }),
    ],
    root: systemDir,
    test: {
      name: system,
      browser: {
        enabled: true,
        provider: playwright(),
        headless: true,
        instances: [{ browser: 'chromium' }],
      },
      setupFiles: [path.join(systemDir, '.storybook/vitest.setup.ts')],
      reporters: ['default'],
      testTimeout: 10000,
      passWithNoTests: false,
    },
  };
}
