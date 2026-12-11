import { StrictMode, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Dialog, DialogContent } from '../components/dialog/dialog';

import { FoundationProof } from './foundation-proof';
import { LookScope } from './look-scope';

const meta = {
  title: 'Foundations/LookScope',
  component: FoundationProof,
  parameters: { authoredLook: true },
} satisfies Meta<typeof FoundationProof>;
export default meta;
type Story = StoryObj<typeof meta>;
const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

export const IsolationAndPortal: Story = {
  render: () => (
    <>
      <FoundationProof initialMode="light" />
      <FoundationProof initialMode="dark" />
    </>
  ),
  play: async ({ canvasElement }) => {
    const before = document.documentElement.outerHTML.split('>')[0];
    const scopes = canvasElement.querySelectorAll('[data-look]');
    const light = scopes[0] as HTMLElement;
    const dark = scopes[1] as HTMLElement;
    await expect(token(light, '--nx-color-background')).toBe('#ffffff');
    await expect(token(dark, '--nx-color-background')).toBe('#141412');
    const trigger = within(dark).getByRole('button', {
      name: 'Open scoped dialog',
    });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await within(document.body).findByRole('dialog');
    const host = dialog.parentElement;
    await expect(host?.parentElement).toBe(document.body);
    await expect(token(dialog, '--nx-color-popover')).toBe('#1c1b19');
    await expect(getComputedStyle(dialog).backgroundColor).toBe(
      'rgb(28, 27, 25)'
    );
    const overlay = host?.querySelector('[data-proof="overlay"]');
    await expect(overlay).not.toBeNull();
    await expect(getComputedStyle(overlay as Element).backgroundColor).toBe(
      'rgba(0, 0, 0, 0.64)'
    );
    const field = within(dialog).getByRole('textbox');
    await userEvent.clear(field);
    await userEvent.type(field, 'Persist this edit');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Switch dialog mode' })
    );
    await expect(dialog.parentElement).toBe(host);
    await expect(field).toHaveValue('Persist this edit');
    await expect(token(dialog, '--nx-color-popover')).toBe('#fafaf7');
    await expect(token(light, '--nx-color-background')).toBe('#ffffff');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await expect(document.documentElement.outerHTML.split('>')[0]).toBe(before);
  },
};

export const InitialOpen: Story = {
  render: () => (
    <StrictMode>
      <FoundationProof initialOpen />
    </StrictMode>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog.closest('[data-look-portal]')).not.toBeNull();
    await expect(token(dialog, '--nx-color-popover')).toBe('#1c1b19');
    await userEvent.keyboard('{Escape}');
  },
};

export const PreferencesWithoutEngine: Story = {
  args: {
    preferences: {
      uiFontSize: 28,
      codeFontSize: 24,
      reduceMotion: true,
      pointerCursors: true,
      fontSmoothing: true,
      uiFont: 'serif',
      codeFont: 'serif',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');
    await expect(getComputedStyle(field).fontFamily).toContain('Inter Display');
    await expect(getComputedStyle(field).fontSize).toBe('28px');
    await expect(field.getBoundingClientRect().height).toBe(48);
    const code = canvasElement.querySelector(
      '[data-proof="code"]'
    ) as HTMLElement;
    await expect(getComputedStyle(code).fontFamily).toContain('Commit Mono');
    await expect(getComputedStyle(code).fontSize).toBe('26px');
    const motion = canvasElement.querySelector(
      '[data-proof="motion"]'
    ) as HTMLElement;
    await expect(getComputedStyle(motion).transitionDuration).toBe('0s');
    await expect(getComputedStyle(motion, '::before').transitionDuration).toBe(
      '0s'
    );
    const trigger = canvas.getByRole('button', { name: 'Open scoped dialog' });
    await expect(getComputedStyle(trigger).cursor).toBe('pointer');
    await expect(
      getComputedStyle(trigger).getPropertyValue('-webkit-font-smoothing')
    ).toBe('antialiased');
    await userEvent.click(trigger);
    const dialog = await within(document.body).findByRole('dialog');
    await expect(
      getComputedStyle(within(dialog).getByRole('textbox')).fontSize
    ).toBe('28px');
    await expect(token(dialog, '--nx-ui-scale')).toBe('2');
    await userEvent.keyboard('{Escape}');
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
          <FoundationProof />
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-look]')) {
      for (const [size, pixels] of [
        ['sm', 26],
        ['default', 32],
        ['lg', 36],
      ] as const) {
        const control = scope.querySelector(
          `[data-proof="control-${size}"]`
        ) as HTMLElement;
        await expect(control.getBoundingClientRect().height).toBe(pixels);
      }
      await expect(token(scope, '--nx-sodium-radius')).toBe('0px');
      await expect(token(scope, '--nx-sodium-line-width')).toBe('1px');
    }
  },
};

function RemovableScope() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setVisible(!visible)}>
        Toggle scope
      </button>
      {visible && <FoundationProof />}
    </>
  );
}
export const Cleanup: Story = {
  render: () => <RemovableScope />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(document.querySelector('[data-look-portal]')).not.toBeNull()
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle scope' }));
    await expect(document.querySelector('[data-look-portal]')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle scope' }));
    await expect(document.querySelectorAll('[data-look-portal]')).toHaveLength(
      1
    );
  },
};

export const ExistingDialogUsesScope: Story = {
  render: () => (
    <LookScope mode="dark">
      <Dialog defaultOpen>
        <DialogContent
          title="Inherited Dialog"
          description="Scope plumbing only; existing Nexus geometry."
        />
      </Dialog>
    </LookScope>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog.closest('[data-look-portal]')).not.toBeNull();
    await expect(token(dialog, '--nx-color-popover')).toBe('#1c1b19');
    await expect(
      token(
        dialog.parentElement?.querySelector(
          '[data-slot="dialog-overlay"]'
        ) as Element,
        '--nx-color-overlay'
      )
    ).toBe('rgb(0 0 0 / 0.64)');
    await userEvent.keyboard('{Escape}');
  },
};

export const NestedPreferenceIsolation: Story = {
  render: () => (
    <LookScope
      mode="dark"
      preferences={{
        uiFontSize: 28,
        reduceMotion: true,
        pointerCursors: true,
        fontSmoothing: true,
      }}
    >
      <FoundationProof initialMode="light" />
    </LookScope>
  ),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    await expect(getComputedStyle(field).fontSize).toBe('14px');
    await expect(token(field, '--nx-color-background')).toBe('#ffffff');
    const motion = canvasElement.querySelector(
      '[data-proof="motion"]'
    ) as HTMLElement;
    await expect(getComputedStyle(motion).transitionDuration).toBe('0.12s');
    await expect(getComputedStyle(motion, '::before').transitionDuration).toBe(
      '0.12s'
    );
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open scoped dialog',
    });
    await expect(getComputedStyle(trigger).cursor).not.toBe('pointer');
    await expect(
      getComputedStyle(trigger).getPropertyValue('-webkit-font-smoothing')
    ).toBe('auto');
    await userEvent.click(trigger);
    const dialog = await within(document.body).findByRole('dialog');
    await expect(token(dialog, '--nx-color-background')).toBe('#ffffff');
    await expect(
      getComputedStyle(within(dialog).getByRole('textbox')).fontSize
    ).toBe('14px');
    await userEvent.keyboard('{Escape}');
  },
};

function UnmountOpenScope() {
  const [visible, setVisible] = useState(true);
  if (!visible) return <p>Scope removed</p>;
  return (
    <LookScope mode="dark">
      <Dialog defaultOpen>
        <DialogContent
          title="Remove scope"
          description="Cleanup while a modal is open."
          body={
            <button type="button" onClick={() => setVisible(false)}>
              Remove open scope
            </button>
          }
        />
      </Dialog>
    </LookScope>
  );
}
export const OpenScopeCleanup: Story = {
  render: () => <UnmountOpenScope />,
  play: async ({ canvasElement }) => {
    const dialog = await within(document.body).findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove open scope' })
    );
    await expect(
      within(canvasElement).getByText('Scope removed')
    ).toBeVisible();
    await expect(document.querySelector('[data-look-portal]')).toBeNull();
    await expect(document.body.style.pointerEvents).not.toBe('none');
  },
};
