import { type ReactNode, StrictMode, useState } from 'react';
import { createPortal } from 'react-dom';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Input } from '../components/input/input.tsx';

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
      className="nx:[background:var(--nx-color-container)] nx:[padding:12px]"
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
        className="nx:[transition:color_var(--nx-motion-duration-state)] nx:before:content-[''] nx:before:[transition:opacity_var(--nx-motion-duration-state)]"
      >
        Explicit motion preference
      </span>
      <button type="button">Scoped action</button>
      <PortalProbe>
        <p>Portal text</p>
        <span
          data-probe="portal-motion"
          className="nx:[transition:color_var(--nx-motion-duration-state)] nx:before:content-[''] nx:before:[transition:opacity_var(--nx-motion-duration-state)]"
        >
          Portal motion
        </span>
      </PortalProbe>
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

export const Default: Story = {};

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
    await expect(token(probe, '--nx-color-container')).toBe(
      token(dark, '--nx-color-container')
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
    await expect(token(text, '--nx-color-container')).toBe(
      token(scope, '--nx-color-container')
    );
  },
};

export const Preferences: Story = {
  args: {
    preferences: {
      uiFontSize: 28,
      codeFontSize: 28,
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
    await expect(getComputedStyle(text).fontFamily).toContain('Inter');
    await expect(getComputedStyle(text).fontSize).toBe('28px');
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
    await expect(getComputedStyle(portalText).fontSize).toBe('28px');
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
        uiFontSize: 28,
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
    await expect(getComputedStyle(text).fontSize).toBe('14px');
    await expect(token(text, '--nx-color-background')).toBe(
      token(inner, '--nx-color-background')
    );
    await expect(token(text, '--nx-color-background')).not.toBe(
      token(outer, '--nx-color-background')
    );
    const motion = canvasElement.querySelector(
      '[data-probe="motion"]'
    ) as Element;
    await expect(getComputedStyle(motion).transitionDuration).toBe('0.12s');
    await expect(getComputedStyle(motion, '::before').transitionDuration).toBe(
      '0.12s'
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
    await expect(getComputedStyle(portalText).fontSize).toBe('14px');
    const portalMotion = document.querySelector(
      '[data-probe="portal-motion"]'
    ) as Element;
    await expect(getComputedStyle(portalMotion).transitionDuration).toBe(
      '0.12s'
    );
    await expect(
      getComputedStyle(portalMotion, '::before').transitionDuration
    ).toBe('0.12s');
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
  args: { mode: 'dark', preferences: { reduceMotion: true, uiFontSize: 28 } },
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

export const FieldPreferences: Story = {
  args: {
    preferences: { uiFontSize: 28, reduceMotion: true },
  },
  render: (args) => (
    <SystemScope {...args}>
      <Input aria-label="Scoped field" defaultValue="analytics.events" />
      <Input
        variant="mono"
        aria-label="Scoped mono field"
        defaultValue="a1b2c3d"
      />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scoped field' });
    await expect(getComputedStyle(field).fontFamily).toContain('Inter');
    await expect(getComputedStyle(field).fontSize).toBe('32px');
    // The field grows with its text and keeps 4px above and below the line.
    await expect(field.getBoundingClientRect().height).toBe(56);
    await expect(getComputedStyle(field).transitionDuration).toBe('0s');

    const mono = canvas.getByRole('textbox', { name: 'Scoped mono field' });
    await expect(getComputedStyle(mono).fontSize).toBe('32px');
    await expect(getComputedStyle(mono).lineHeight).toBe('48px');
  },
};

export const NestedFieldPreferenceIsolation: Story = {
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 28, reduceMotion: true }}
    >
      <SystemScope mode="light">
        <Input aria-label="Inner field" defaultValue="Persist this edit" />
        <Input
          variant="mono"
          aria-label="Inner mono field"
          defaultValue="a1b2c3d"
        />
      </SystemScope>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Inner field' });
    await expect(getComputedStyle(field).fontSize).toBe('16px');
    await expect(getComputedStyle(field).transitionDuration).toBe('0.12s');
    const mono = canvas.getByRole('textbox', { name: 'Inner mono field' });
    await expect(getComputedStyle(mono).fontSize).toBe('16px');
  },
};

export const FixedGeometry: Story = {
  render: () => (
    <>
      {[
        'tight',
        'compact',
        'default',
        'comfortable',
        'relaxed',
        'spacious',
      ].map((density) => (
        <div
          key={density}
          data-density={density}
          data-radius="round"
          data-shadow="strong"
          data-borderwidth="strong"
        >
          <SystemScope mode="light">
            <Input size="sm" aria-label={`${density} small`} />
            <Input aria-label={`${density} default`} />
            <Input size="lg" aria-label={`${density} large`} />
          </SystemScope>
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const fields = canvasElement.querySelectorAll('input');
    await expect(fields).toHaveLength(18);
    for (const [index, field] of [...fields].entries()) {
      await expect(field.getBoundingClientRect().height).toBe(
        [36, 40, 48][index % 3]
      );
      await expect(getComputedStyle(field).borderRadius).toBe('4px');
      await expect(getComputedStyle(field).borderTopWidth).toBe('1px');
    }
  },
};
