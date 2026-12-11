import type { Meta } from '@storybook/react';
import { fn } from 'storybook/test';

import { bareLook } from '../../looks/bare';

import { Button } from './button';
import * as behavior from './Button.stories';
import { ButtonVisualContext } from './button-visual-context';

const meta: Meta<typeof Button> = {
  title: 'Behavior/Button bare',
  component: Button,
  parameters: { authoredLook: true },
  args: { onClick: fn() },
  decorators: [
    (Story) => (
      <ButtonVisualContext value={bareLook.button}>
        <Story />
      </ButtonVisualContext>
    ),
  ],
};
export default meta;

export const Disabled = { ...behavior.Disabled };
export const Loading = { ...behavior.Loading };
export const ClickInteraction = { ...behavior.ClickInteraction };
export const KeyboardInteraction = { ...behavior.KeyboardInteraction };
export const WithDataAttributes = { ...behavior.WithDataAttributes };
export const RefForwarding = { ...behavior.RefForwarding };
export const AsLink = { ...behavior.AsLink };
export const DisabledAsLink = { ...behavior.DisabledAsLink };
export const StartIconSlot = { ...behavior.StartIconSlot, tags: [] };
export const EndIconSlot = { ...behavior.EndIconSlot, tags: [] };
export const IconOnlySizes = { ...behavior.IconOnlySizes, tags: [] };
export const FormSubmission = { ...behavior.FormSubmission };
export const PendingTransition = { ...behavior.PendingTransition };
export const DisabledChildHandler = { ...behavior.DisabledChildHandler };
