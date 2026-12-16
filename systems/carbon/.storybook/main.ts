import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../components/**/*.stories.@(ts|tsx)',
    '../scope/**/*.stories.@(ts|tsx)',
    '../lab/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    const { mergeConfig } = await import('vite');
    const react = (await import('@vitejs/plugin-react')).default;
    const tailwindcss = (await import('@tailwindcss/vite')).default;
    return mergeConfig(config, {
      plugins: [react(), tailwindcss()],
      // Pre-bundled at startup, so a run never re-optimizes and reloads mid-test.
      optimizeDeps: {
        include: [
          '@radix-ui/react-dialog',
          '@radix-ui/react-slot',
          'class-variance-authority',
          'clsx',
          'tailwind-merge',
          'vitest/browser',
        ],
      },
    });
  },
};

export default config;
