import { type ReactNode, StrictMode, useState } from 'react';
import { createPortal } from 'react-dom';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { usePortalContainer } from './portal-context.ts';
import { SystemScope } from './scope.tsx';

const meta = {
  title: 'Foundations/Scope',
  component: SystemScope,
  // These stories render their own scopes, so the preview's scope stays out.
  parameters: { systemScope: false },
  args: { mode: 'light', children: <p>Scoped content</p> },
} satisfies Meta<typeof SystemScope>;
export default meta;
type Story = StoryObj<typeof meta>;

const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

/** Renders into the scope's portal element, as a scoped overlay does. */
function PortalProbe({ children }: { children: ReactNode }) {
  const container = usePortalContainer();
  if (!container) return null;
  return createPortal(
    <div
      data-probe="portal"
      className="nx:[background:var(--nx-color-popover)] nx:[padding:12px]"
    >
      {children}
    </div>,
    container
  );
}

/** Text, motion and an action inside the scope, plus text in its portal. */
function ScopeSamples() {
  return (
    <>
      <p data-probe="text">Scoped text</p>
      <span
        data-probe="motion"
        className="nx:[transition:color_var(--nx-motion-duration-fast)] nx:before:content-[attr(data-probe)] nx:before:[transition:opacity_var(--nx-motion-duration-fast)]"
      >
        Explicit motion preference
      </span>
      <button type="button">Scoped action</button>
      <PortalProbe>
        <p>Portal text</p>
        <span
          data-probe="portal-motion"
          className="nx:[transition:color_var(--nx-motion-duration-fast)] nx:before:content-[attr(data-probe)] nx:before:[transition:opacity_var(--nx-motion-duration-fast)]"
        >
          Portal motion
        </span>
      </PortalProbe>
    </>
  );
}

/** One line of text in each type role, named by its role. */
const typeRoleClasses = {
  body: 'nx:m-0 nx:[font:var(--nx-typography-font-body)]',
  caption: 'nx:m-0 nx:[font:var(--nx-typography-font-caption)]',
  title: 'nx:m-0 nx:[font:var(--nx-typography-font-title)]',
  heading: 'nx:m-0 nx:[font:var(--nx-typography-font-heading)]',
};
type TypeRole = keyof typeof typeRoleClasses;

function TypeRoles() {
  return (
    <>
      {(Object.keys(typeRoleClasses) as TypeRole[]).map((role) => (
        <p key={role} data-role={role} className={typeRoleClasses[role]}>
          {role}
        </p>
      ))}
    </>
  );
}

function ModeFixture({ initialMode }: { initialMode: 'light' | 'dark' }) {
  const [mode, setMode] = useState(initialMode);
  const toggleMode = () =>
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
  return (
    <SystemScope mode={mode} className="nx:[padding:24px]">
      <p>{initialMode} scope</p>
      <PortalProbe>
        <input
          aria-label={`${initialMode} portal field`}
          defaultValue="Keep this draft"
        />
        <button type="button" onClick={toggleMode}>
          Switch {initialMode} scope
        </button>
      </PortalProbe>
    </SystemScope>
  );
}

export const Default: Story = {
  render: (args) => (
    <SystemScope {...args}>
      <ScopeSamples />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    await expect(token(scope, '--nx-ui-scale')).toBe('1');
    const text = canvasElement.querySelector('[data-probe="text"]') as Element;
    await expect(getComputedStyle(text).fontFamily).toContain('DM Sans');
    await expect(getComputedStyle(text).fontSize).toBe('16px');
    await expect(getComputedStyle(text).color).toBe(
      getComputedStyle(scope).color
    );
  },
};

export const IsolationAndPortal: Story = {
  render: () => (
    <>
      <ModeFixture initialMode="light" />
      <ModeFixture initialMode="dark" />
    </>
  ),
  play: async ({ canvasElement }) => {
    const before = document.documentElement.outerHTML.split('>')[0];
    const [light, dark] = canvasElement.querySelectorAll('[data-nx-scope]');
    if (!light || !dark) throw new Error('Expected two scopes');
    await expect(light).not.toHaveClass('dark');
    await expect(dark).toHaveClass('dark');
    await expect(getComputedStyle(light).colorScheme).toBe('light');
    await expect(getComputedStyle(dark).colorScheme).toBe('dark');
    const lightBackground = token(light, '--nx-color-background');
    await expect(token(dark, '--nx-color-background')).not.toBe(
      lightBackground
    );

    const body = within(document.body);
    const lightProbe = body
      .getByRole('textbox', { name: 'light portal field' })
      .closest('[data-probe]') as Element;
    const field = body.getByRole('textbox', { name: 'dark portal field' });
    const probe = field.closest('[data-probe]') as Element;
    const host = field.closest('[data-nx-portal]');
    await expect(document.querySelectorAll('[data-nx-portal]')).toHaveLength(2);
    await expect(lightProbe.closest('[data-nx-portal]')).not.toBe(host);
    await expect(host?.parentElement).toBe(document.body);
    await expect(host).toHaveClass('dark');
    await expect(token(probe, '--nx-color-popover')).toBe(
      token(dark, '--nx-color-popover')
    );
    await expect(getComputedStyle(probe).backgroundColor).not.toBe(
      getComputedStyle(lightProbe).backgroundColor
    );

    await userEvent.clear(field);
    await userEvent.type(field, 'Retained value');
    await userEvent.click(
      body.getByRole('button', { name: 'Switch dark scope' })
    );
    await expect(field.closest('[data-nx-portal]')).toBe(host);
    await expect(field).toHaveValue('Retained value');
    await expect(host).not.toHaveClass('dark');
    await expect(getComputedStyle(probe).backgroundColor).toBe(
      getComputedStyle(lightProbe).backgroundColor
    );
    await expect(token(light, '--nx-color-background')).toBe(lightBackground);
    await expect(document.documentElement.outerHTML.split('>')[0]).toBe(before);
  },
};

export const InitialOpen: Story = {
  render: () => (
    <StrictMode>
      <SystemScope mode="dark">
        <PortalProbe>
          <p>Mounted in the portal</p>
        </PortalProbe>
      </SystemScope>
    </StrictMode>
  ),
  play: async ({ canvasElement }) => {
    const text = await within(document.body).findByText(
      'Mounted in the portal'
    );
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    await expect(text.closest('[data-nx-portal]')).not.toBeNull();
    await expect(document.querySelectorAll('[data-nx-portal]')).toHaveLength(1);
    await expect(token(text, '--nx-color-popover')).toBe(
      token(scope, '--nx-color-popover')
    );
  },
};

export const Preferences: Story = {
  args: {
    preferences: {
      uiFontSize: 32,
      codeFontSize: 32,
      reduceMotion: true,
      pointerCursors: true,
      fontSmoothing: true,
    },
  },
  render: (args) => (
    <SystemScope {...args}>
      <ScopeSamples />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    await expect(scope).toHaveAttribute('data-reduce-motion', 'true');
    await expect(scope).toHaveAttribute('data-pointer-cursors', 'true');
    await expect(scope).toHaveAttribute('data-font-smoothing', 'true');
    await expect(token(scope, '--nx-ui-scale')).toBe('2');
    await expect(token(scope, '--nx-code-scale')).toBe('2');

    const text = canvasElement.querySelector('[data-probe="text"]') as Element;
    await expect(getComputedStyle(text).fontFamily).toContain('DM Sans');
    await expect(getComputedStyle(text).fontSize).toBe('32px');
    const motion = canvasElement.querySelector(
      '[data-probe="motion"]'
    ) as Element;
    await expect(getComputedStyle(motion).transitionDuration).toBe('0s');
    await expect(getComputedStyle(motion, '::before').transitionDuration).toBe(
      '0s'
    );
    const action = within(canvasElement).getByRole('button', {
      name: 'Scoped action',
    });
    await expect(getComputedStyle(action).cursor).toBe('pointer');
    await expect(
      getComputedStyle(action).getPropertyValue('-webkit-font-smoothing')
    ).toBe('antialiased');

    const portalText = await within(document.body).findByText('Portal text');
    await expect(getComputedStyle(portalText).fontSize).toBe('32px');
    await expect(token(portalText, '--nx-ui-scale')).toBe('2');
    const portalMotion = document.querySelector(
      '[data-probe="portal-motion"]'
    ) as Element;
    await expect(getComputedStyle(portalMotion).transitionDuration).toBe('0s');
    await expect(
      getComputedStyle(portalMotion, '::before').transitionDuration
    ).toBe('0s');
    await expect(
      token(portalText, '--nx-preference-animation-play-state')
    ).toBe('paused');
  },
};

export const NestedPreferenceIsolation: Story = {
  render: () => (
    <SystemScope
      mode="dark"
      preferences={{
        uiFontSize: 32,
        reduceMotion: true,
        pointerCursors: true,
        fontSmoothing: true,
      }}
    >
      <SystemScope mode="light">
        <ScopeSamples />
      </SystemScope>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const [outer, inner] = canvasElement.querySelectorAll('[data-nx-scope]');
    if (!outer || !inner) throw new Error('Expected two scopes');
    const text = canvasElement.querySelector('[data-probe="text"]') as Element;
    await expect(getComputedStyle(text).fontSize).toBe('16px');
    await expect(token(text, '--nx-color-background')).toBe(
      token(inner, '--nx-color-background')
    );
    await expect(token(text, '--nx-color-background')).not.toBe(
      token(outer, '--nx-color-background')
    );
    const motion = canvasElement.querySelector(
      '[data-probe="motion"]'
    ) as Element;
    await expect(getComputedStyle(motion).transitionDuration).toBe('0.16s');
    await expect(getComputedStyle(motion, '::before').transitionDuration).toBe(
      '0.16s'
    );
    const action = within(canvasElement).getByRole('button', {
      name: 'Scoped action',
    });
    await expect(getComputedStyle(action).cursor).not.toBe('pointer');
    await expect(
      getComputedStyle(action).getPropertyValue('-webkit-font-smoothing')
    ).toBe('auto');

    const portalText = await within(document.body).findByText('Portal text');
    const host = portalText.closest('[data-nx-portal]');
    await expect(host).not.toHaveClass('dark');
    await expect(host).toHaveAttribute('data-reduce-motion', 'false');
    await expect(getComputedStyle(portalText).fontSize).toBe('16px');
    const portalMotion = document.querySelector(
      '[data-probe="portal-motion"]'
    ) as Element;
    await expect(getComputedStyle(portalMotion).transitionDuration).toBe(
      '0.16s'
    );
    await expect(
      getComputedStyle(portalMotion, '::before').transitionDuration
    ).toBe('0.16s');
    await expect(token(portalText, '--nx-color-background')).toBe(
      token(inner, '--nx-color-background')
    );
  },
};

function RemovableScope() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setVisible((shown) => !shown)}>
        Toggle scope
      </button>
      {visible && (
        <SystemScope mode="dark">
          <p>Removable scope</p>
        </SystemScope>
      )}
    </>
  );
}
export const Cleanup: Story = {
  render: () => <RemovableScope />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', {
      name: 'Toggle scope',
    });
    await waitFor(() =>
      expect(document.querySelector('[data-nx-portal]')).not.toBeNull()
    );
    await userEvent.click(toggle);
    await expect(document.querySelector('[data-nx-portal]')).toBeNull();
    await userEvent.click(toggle);
    await expect(document.querySelectorAll('[data-nx-portal]')).toHaveLength(1);
  },
};

export const PortalContainerCopiesScope: Story = {
  args: { mode: 'dark', preferences: { reduceMotion: true, uiFontSize: 32 } },
  play: async () => {
    const portals = document.querySelectorAll('[data-nx-portal]');
    await expect(portals).toHaveLength(1);
    const portal = portals[0];
    await expect(portal).toHaveClass('dark');
    await expect(portal).toHaveAttribute('data-reduce-motion', 'true');
    await expect(
      getComputedStyle(portal as Element)
        .getPropertyValue('--nx-ui-scale')
        .trim()
    ).toBe('2');
  },
};

export const DarkReducedMotion: Story = {
  args: { mode: 'dark', preferences: { reduceMotion: true } },
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    const portal = document.querySelector('[data-nx-portal]') as Element;
    for (const element of [scope, portal]) {
      await expect(element).toHaveClass('dark');
      await expect(element).toHaveAttribute('data-reduce-motion', 'true');
    }
  },
};

/**
 * Current bundles DM Sans at 400 and 600, upright only, so no italic, bold or
 * small capitals is faked inside a scope or its portal. A missing face shows
 * as the face it falls back to.
 */
export const NoSynthesizedFaces: Story = {
  render: () => (
    <SystemScope mode="dark" className="nx:[padding:24px]">
      <ScopeSamples />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector('[data-probe="text"]') as Element;
    const portalText = await within(document.body).findByText('Portal text');
    for (const element of [text, portalText]) {
      await expect(getComputedStyle(element).fontSynthesis).toBe('none');
    }
  },
};

/**
 * iOS enlarges text when a phone turns to landscape. The scope and its portal
 * element keep text at the size the text-size preference sets.
 */
export const TextKeepsItsSizeOnRotation: Story = {
  render: () => (
    <SystemScope mode="dark" className="nx:[padding:24px]">
      <ScopeSamples />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector('[data-probe="text"]') as Element;
    const portalText = await within(document.body).findByText('Portal text');
    for (const element of [text, portalText]) {
      await expect(
        getComputedStyle(element).getPropertyValue('-webkit-text-size-adjust')
      ).toBe('100%');
    }
  },
};

/** A blocked target's own cursor, as `button-state` gives a blocked Button. */
const busyClasses = 'nx:[cursor:progress]';
const disabledClasses = 'nx:[cursor:not-allowed]';

/**
 * With pointer cursors on, every target the preference names shows the
 * pointer: a link, a role="button", a radio, a tab and a summary. The same
 * target disabled, aria-disabled or busy keeps its own cursor.
 */
export const PointerCursorSkipsBusyTargets: Story = {
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ pointerCursors: true }}
      className="nx:[padding:24px]"
    >
      <a href="#notes">Lesson notes</a>
      <a href="#sync" aria-busy="true" className={busyClasses}>
        Syncing notes
      </a>
      <span role="button" tabIndex={0}>
        Retry lesson
      </span>
      <span role="button" tabIndex={0} aria-busy="true" className={busyClasses}>
        Retrying lesson
      </span>
      <div role="radiogroup" aria-label="Lessons">
        <button type="button" role="radio" aria-checked="true">
          Lesson 3
        </button>
        <button
          type="button"
          role="radio"
          aria-checked="false"
          aria-busy="true"
          className={busyClasses}
        >
          Lesson 4
        </button>
        <span
          role="radio"
          aria-checked="false"
          aria-disabled="true"
          className={disabledClasses}
        >
          Lesson 5
        </span>
      </div>
      <div role="tablist" aria-label="Lesson parts">
        <button type="button" role="tab" aria-selected="true">
          Notes
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          disabled
          className={disabledClasses}
        >
          Quiz
        </button>
      </div>
      <details>
        <summary>Answers</summary>
        <p>Shade the far side first.</p>
      </details>
      <details>
        <summary aria-busy="true" className={busyClasses}>
          Hints
        </summary>
        <p>Start from the lamp.</p>
      </details>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cursorOf = (element: Element) => getComputedStyle(element).cursor;
    const summary = (name: string) =>
      [...canvasElement.querySelectorAll('summary')].find(
        (element) => element.textContent === name
      ) as Element;
    const ready = [
      canvas.getByRole('link', { name: 'Lesson notes' }),
      canvas.getByRole('button', { name: 'Retry lesson' }),
      canvas.getByRole('radio', { name: 'Lesson 3' }),
      canvas.getByRole('tab', { name: 'Notes' }),
      summary('Answers'),
    ];
    const blocked: [Element, string][] = [
      [canvas.getByRole('link', { name: 'Syncing notes' }), 'progress'],
      [canvas.getByRole('button', { name: 'Retrying lesson' }), 'progress'],
      [canvas.getByRole('radio', { name: 'Lesson 4' }), 'progress'],
      [canvas.getByRole('radio', { name: 'Lesson 5' }), 'not-allowed'],
      [canvas.getByRole('tab', { name: 'Quiz' }), 'not-allowed'],
      [summary('Hints'), 'progress'],
    ];
    await expect(ready).toHaveLength(5);
    await expect(blocked).toHaveLength(6);
    for (const element of ready) {
      await expect(cursorOf(element), element.textContent ?? '').toBe(
        'pointer'
      );
    }
    for (const [element, own] of blocked) {
      await expect(cursorOf(element), element.textContent ?? '').toBe(own);
    }
  },
};

// Storybook's own runner has no browser settings to change. Vitest's drives
// the browser over CDP, so this story runs only in the test runner.
const testOnlyTags = ['!dev', '!autodocs'];

/** Each role's px size and line height at the recipe's 16px default. */
const recipeType: Record<TypeRole, [size: number, line: number]> = {
  body: [16, 24],
  caption: [14, 20],
  title: [20, 26],
  heading: [32, 38],
};

/** Sets the browser's default font size, as a reader's text-size setting does. */
async function browserFontSize(px: number) {
  const { cdp } = await import('vitest/browser');
  await cdp().send('Page.setFontSizes', { fontSizes: { standard: px } });
  await waitFor(() =>
    expect(getComputedStyle(document.documentElement).fontSize).toBe(`${px}px`)
  );
}

/**
 * Text sizes are rem, so they follow the reader's browser font size: at a
 * 24px default every role is 1.5 times the recipe's px, and the scope's 200%
 * preference doubles that.
 */
export const FollowsBrowserFontSize: Story = {
  tags: testOnlyTags,
  render: () => (
    <>
      <SystemScope mode="light">
        <TypeRoles />
      </SystemScope>
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <TypeRoles />
      </SystemScope>
    </>
  ),
  play: async ({ canvasElement }) => {
    const scopes = [...canvasElement.querySelectorAll('[data-nx-scope]')];
    await expect(scopes).toHaveLength(2);
    const roles = Object.entries(recipeType) as [TypeRole, [number, number]][];
    await expect(roles).toHaveLength(4);
    try {
      await browserFontSize(24);
      for (const [index, scope] of scopes.entries()) {
        const factor = 1.5 * (index + 1);
        for (const [role, [size, line]] of roles) {
          const style = getComputedStyle(
            scope.querySelector(`[data-role="${role}"]`) as Element
          );
          await expect(style.fontSize, `${role} at ${factor}x`).toBe(
            `${size * factor}px`
          );
          await expect(style.lineHeight, `${role} at ${factor}x`).toBe(
            `${line * factor}px`
          );
        }
      }
    } finally {
      await browserFontSize(16);
    }
  },
};
