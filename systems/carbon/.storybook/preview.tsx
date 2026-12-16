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
    // A11y violations fail tests. The generated palette is checked for
    // contrast instead of axe: APCA tiers, WCAG 4.5:1 text and 3:1 edges.
    // Rules live in `options` as an id-keyed object. Storybook deep-merges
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
  initialGlobals: { mode: 'dark' },
  globalTypes: {
    mode: {
      name: 'Mode',
      description: 'Light or dark scope',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'light', title: 'Light', icon: 'sun' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [withSystemScope],
};

export default preview;
