import type { Meta } from '@storybook/react';
import { fn } from 'storybook/test';

import { bareLook } from '../../looks/bare';

import { Input } from './input';
import * as behavior from './Input.stories';
import { InputVisualContext } from './input-visual-context';

const meta: Meta<typeof Input> = {
  title: 'Behavior/Input bare',
  component: Input,
  parameters: { authoredLook: true },
  args: { onChange: fn(), onFocus: fn(), onBlur: fn(), onClick: fn() },
  decorators: [
    (Story) => (
      <InputVisualContext value={bareLook.input}>
        <Story />
      </InputVisualContext>
    ),
  ],
};
export default meta;
export const Disabled = { ...behavior.Disabled, tags: [] };
export const Invalid = { ...behavior.Invalid, tags: [] };
export const ReadOnlyVsDisabled = { ...behavior.ReadOnlyVsDisabled, tags: [] };
export const WarningVsError = { ...behavior.WarningVsError, tags: [] };
export const TypeInteraction = { ...behavior.TypeInteraction, tags: [] };
export const FocusBlurInteraction = {
  ...behavior.FocusBlurInteraction,
  tags: [],
};
export const StaticValue = { ...behavior.StaticValue, tags: [] };
export const WithDataAttributes = { ...behavior.WithDataAttributes, tags: [] };
export const NativeFormAndRef = { ...behavior.NativeFormAndRef, tags: [] };
