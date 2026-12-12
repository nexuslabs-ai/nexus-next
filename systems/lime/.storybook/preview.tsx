import type { Decorator, Preview } from '@storybook/react-vite';

import { SystemScope } from '../scope/scope.tsx';

import './preview.css';

/** Wraps each story in a scope that follows the toolbar's mode. */
const withSystemScope: Decorator = (Story, context) => {
  if (context.parameters.systemScope === false) return <Story />;
  const mode = context.globals.mode === 'dark' ? 'dark' : 'light';
  const height = context.viewMode === 'docs' ? 'nx:py-12' : 'nx:min-h-svh';
  return (
    <SystemScope
      mode={mode}
      className={`nx:flex nx:items-center nx:justify-center nx:p-6 ${height}`}
    >
      <Story />
    </SystemScope>
  );
};

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    // A11y violations fail tests. Contrast is checked by Lime's color engine
    // (APCA tiers and WCAG edge ratios), not axe's WCAG 2 text ratios.
    // Rules live in `options` as an id-keyed object: Storybook deep-merges
    // parameter objects but replaces arrays, so a story's own rules would
    // otherwise drop these global disables.
    a11y: {
      test: 'error',
      options: {
        rules: {
          'color-contrast': { enabled: false },
          'color-contrast-enhanced': { enabled: false },
        },
      },
    },
    backgrounds: { disable: true },
    layout: 'fullscreen',
  },
  initialGlobals: { mode: 'light' },
  globalTypes: {
    mode: {
      name: 'Mode',
      description: 'Light or dark scope',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [withSystemScope],
};

export default preview;
