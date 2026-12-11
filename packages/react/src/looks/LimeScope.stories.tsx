import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../components/button/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogTrigger,
} from '../components/dialog/dialog';
import { Input } from '../components/input/input';

import { LookScope } from './look-scope';

const meta = {
  title: 'Foundations/LimeScope',
  component: LookScope,
  parameters: { authoredLook: true },
} satisfies Meta<typeof LookScope>;
export default meta;
type Story = StoryObj<typeof meta>;

function ScopeFixture({
  large = false,
  nested = false,
}: {
  large?: boolean;
  nested?: boolean;
}) {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');
  const content = (
    <LookScope
      mode={mode}
      preferences={{ uiFontSize: large ? 28 : 14, reduceMotion: large }}
    >
      <Input aria-label="Outside field" defaultValue="analytics.events" />
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open scoped dialog</Button>
        </DialogTrigger>
        <DialogContent
          title="Scope proof"
          description="The portal keeps the mode and preferences."
        >
          <DialogBody>
            <Input aria-label="Inside field" defaultValue="Persist this edit" />
            <Button
              variant="secondary"
              onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
            >
              Switch mode
            </Button>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </LookScope>
  );
  return nested ? (
    <LookScope
      mode="light"
      preferences={{ uiFontSize: 28, reduceMotion: true }}
    >
      {content}
    </LookScope>
  ) : (
    content
  );
}
export const IsolationAndPortal: Story = {
  args: { mode: 'light', children: null },
  render: () => <ScopeFixture />,
  play: async ({ canvasElement }) => {
    const html = document.documentElement.outerHTML.split('>')[0];
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open scoped dialog',
    });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await within(document.body).findByRole('dialog');
    const host = dialog.closest('[data-look-portal]');
    await expect(host?.parentElement).toBe(document.body);
    await expect(getComputedStyle(dialog).backgroundColor).toBe(
      'rgb(31, 31, 28)'
    );
    const field = within(dialog).getByRole('textbox');
    await userEvent.clear(field);
    await userEvent.type(field, 'Retained value');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Switch mode' })
    );
    await expect(dialog.closest('[data-look-portal]')).toBe(host);
    await expect(field).toHaveValue('Retained value');
    await expect(getComputedStyle(dialog).backgroundColor).toBe(
      'rgb(255, 255, 255)'
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await expect(document.documentElement.outerHTML.split('>')[0]).toBe(html);
  },
};
export const Preferences: Story = {
  args: { mode: 'light', children: null },
  render: () => <ScopeFixture large />,
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    await expect(getComputedStyle(field).fontFamily).toContain(
      'Hanken Grotesk'
    );
    await expect(getComputedStyle(field).fontSize).toBe('28px');
    await expect(field.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      48
    );
    await userEvent.click(within(canvasElement).getByRole('button'));
    const dialog = await within(document.body).findByRole('dialog');
    await expect(
      getComputedStyle(within(dialog).getByRole('textbox')).fontSize
    ).toBe('28px');
    await expect(getComputedStyle(dialog).animationDuration).toBe('0s');
    await userEvent.keyboard('{Escape}');
  },
};
export const NestedPreferenceIsolation: Story = {
  args: { mode: 'light', children: null },
  render: () => <ScopeFixture nested />,
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    await expect(getComputedStyle(field).fontSize).toBe('14px');
    await expect(getComputedStyle(field).transitionDuration).toContain('0.08s');
  },
};
export const GeometryIndependentOfEngine: Story = {
  args: { mode: 'light', children: null },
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
        >
          <LookScope mode="light">
            <Input size="sm" aria-label={`${density} small`} />
            <Input aria-label={`${density} default`} />
            <Input size="lg" aria-label={`${density} large`} />
          </LookScope>
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-look]')) {
      for (const [index, field] of [
        ...scope.querySelectorAll('input'),
      ].entries()) {
        await expect(field.getBoundingClientRect().height).toBe(
          [32, 40, 48][index]
        );
        await expect(getComputedStyle(field).borderRadius).toBe('12px');
      }
    }
  },
};
function RemovableScope() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <LookScope mode="dark">
      <Dialog defaultOpen>
        <DialogContent
          title="Remove scope"
          description="Clean up an open portal."
          body={<Button onClick={() => setVisible(false)}>Remove scope</Button>}
        />
      </Dialog>
    </LookScope>
  ) : (
    <p>Scope removed</p>
  );
}
export const OpenScopeCleanup: Story = {
  args: { mode: 'light', children: null },
  render: () => <RemovableScope />,
  play: async ({ canvasElement }) => {
    const dialog = await within(document.body).findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove scope' })
    );
    await expect(
      within(canvasElement).getByText('Scope removed')
    ).toBeVisible();
    await expect(document.querySelector('[data-look-portal]')).toBeNull();
    await expect(document.body.style.pointerEvents).not.toBe('none');
  },
};
